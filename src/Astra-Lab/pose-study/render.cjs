// Static Camera 01 stills, using the existing generic lab model and measured
// head landmarks. Only the predefined crop rectangles enter from observations.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const {chromium} = require(process.env.ASTRA_MODULES ? process.env.ASTRA_MODULES + '/playwright' : 'playwright')
process.chdir(__dirname)
const read = file => JSON.parse(fs.readFileSync(file))
const {camera,origin,intrinsic,basis,dist} = read('../validation/cache/lens.json')
// The study and the running browser are different experiments. Write the
// latter to its own folder, never over the published reference stills.
const runtime = process.argv.includes('--fitted')
const folder = runtime ? '../fitted/renders' : 'cache'
fs.mkdirSync(folder,{recursive:true})
const fit = runtime ? null : read('cache/fit.json')
const samples = read('observations.json').map(({n,x,y,w,h}) => ({n,x,y,w,h,fit:fit?.[n]}))
assert(camera === 1 && samples.length === 13 && new Set(samples.map(s => s.n)).size === 13)
const url = process.argv.slice(2).find(arg=>!arg.startsWith('--')) || 'http://127.0.0.1:54797/lab/'

// Match the calibration in bench/render.cjs, after skinning.
const projection = `
{
 vec3 eye = lensBasis * ((modelMatrix * vec4(transformed, 1.)).xyz - cameraPosition);
 vec2 r = eye.xy / eye.z;
 float q = dot(r,r);
 vec2 tangent = lensDist.zw*2.*r.x*r.y + lensDist.wz*(q+2.*r*r);
 vec2 pixel = lensIntr.xy*(r*(1.+lensDist.x*q+lensDist.y*q*q)+tangent)+lensIntr.zw;
 vec2 clip = 2.*(pixel-lensCrop.xy+.5)/lensCrop.zw-1.;
 gl_Position = vec4(clip.x*eye.z,-clip.y*eye.z,eye.z-1.,eye.z);
}`

async function main() {
 const browser = await chromium.launch({channel:process.env.ASTRA_BROWSER_CHANNEL,headless:true})
 try {
  const page = await browser.newPage({viewport:{width:400,height:640}})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', e => {if (e.type() === 'error') errors.push(e.text().slice(0,1000))})
  await page.route('**/*', route => {
   const u = new URL(route.request().url())
   if (u.origin !== new URL(url).origin || /\/(validation|bench|pose-study)\//.test(u.pathname)) return route.abort()
   return route.continue()
  })
  await page.addInitScript(() => {
   window.astraAuthor = ctx => {
    window.lab = ctx
    const before = ctx.scene.onBeforeRender
    ctx.scene.onBeforeRender = function(renderer, scene, camera, ...args) {
     window.lensCamera = camera
     return before.apply(this, [renderer,scene,camera,...args])
    }
   }
  })
  const bundle = page.waitForResponse(r => new URL(r.url()).pathname.endsWith('/lab/app.js'))
  await page.goto(url+'?view=player&player=9&layer='+(runtime?'fitted':'rigged'), {waitUntil:'domcontentloaded'})
  assert((await (await bundle).body()).equals(fs.readFileSync('../../Astra-Court/site/lab/app.js')))
  await page.waitForFunction(() => window.lensCamera && window.lab && lab.loadModel(0).group.visible)
  if(runtime)await page.waitForFunction(() => lab.loadModel(0).fixed && lab.loadModel(0).detailed)
  await page.evaluate(() => lab.loadModel(0).ready.then(() => true))

  const results = await page.evaluate(({samples,origin,intrinsic:K,basis,dist,projection,runtime}) => {
   const {scene,renderer,data,rig,loadModel} = lab
   const athlete = loadModel(0)
   const cam = window.lensCamera.clone()
   cam.position.fromArray(origin)
   for (const obj of scene.children) if (!obj.isLight) obj.visible = obj === athlete.group
   scene.background = null
   const r = new renderer.constructor({alpha:true,antialias:true,preserveDrawingBuffer:true})
   r.setClearColor(0,0)
   const vec4 = (x,y,z,w) => ({x,y,z,w})
   const uniforms = {
    lensBasis:{value:cam.normalMatrix.clone().set(...basis.flat())},
    lensDist:{value:vec4(...dist)},
    lensIntr:{value:vec4(K[0][0],K[1][1],K[0][2],K[1][2])},
    lensCrop:{value:null}
   }
   const materials = new Set()
   let patched = 0
   athlete.group.traverse(o => {
    if (!o.isMesh) return
    o.frustumCulled = false
    for (const mat of [o.material].flat()) {
     if (materials.has(mat)) continue
     materials.add(mat)
     const original = mat.onBeforeCompile
     mat.onBeforeCompile = function(shader,renderer) {
      original.call(this,shader,renderer)
      Object.assign(shader.uniforms,uniforms)
      const needle = '#include <project_vertex>'
      if (!shader.vertexShader.includes(needle)) throw Error('Unrecognized material')
      shader.vertexShader = 'uniform mat3 lensBasis;uniform vec4 lensDist,lensIntr,lensCrop;\n' +
                            shader.vertexShader.replace(needle, needle+'\n'+projection)
      patched++
     }
     mat.needsUpdate = true
    }
   })
   // The production grip remaps wrist centres inside 194 mm. Use a proxy for
   // finger orientation only. The original ball is never rendered or changed.
   function gripTarget(ball, left, right) {
    const radius = .19401
    const shift = wrist => ball.clone().sub(wrist).setLength(radius).add(wrist)
    if (Math.min(ball.distanceTo(left),ball.distanceTo(right)) >= radius) return ball
    const [a,b] = ball.distanceTo(left) <= ball.distanceTo(right) ? [left,right] : [right,left]
    const candidate = shift(a)
    if (candidate.distanceTo(b) >= radius) return candidate
    // Both wrists close. Pick the nearest point on the intersection circle.
    const mid = a.clone().lerp(b,.5), axis = a.clone().sub(b).normalize()
    const radial = ball.clone().sub(mid)
    radial.addScaledVector(axis,-axis.dot(radial))
    return radial.setLength(Math.sqrt(radius**2 - a.distanceToSquared(mid))).add(mid)
   }

   const keys = ['arm','fore','hand','thigh','shin','ankle'].flatMap(k => [k+'.L',k+'.R'])
   const frames = []
   for (const {n,x,y,w,h,fit} of samples) {
    const p = data.pose(n,0,runtime)
    if(!runtime)fit.forEach((point,i) => p[i+5].fromArray(point))
    const ball = rig.ball(n), proxy = runtime ? ball : gripTarget(ball,p[9],p[10])
    athlete.update(p,proxy,runtime)
    athlete.group.updateMatrixWorld(true)
    athlete.body.skeleton.update()
    cam.lookAt(p[0])
    cam.updateMatrixWorld(true)
    uniforms.lensCrop.value = vec4(x,y,w,h)
    r.setSize(w,h)
    r.render(scene,cam)
    if (r.getContext().getError() || patched < 2 || !athlete.body.isSkinnedMesh) throw Error('Rig render failed')
    const points = keys.map(k => athlete.bones[k].getWorldPosition(cam.position.clone()).toArray())
    frames.push({n,points,expected:p.slice(5).map(v=>v.toArray()),offset:ball.distanceTo(proxy),png:r.domElement.toDataURL('image/png').split(',')[1]})
   }
   r.dispose()
   return frames
  },{samples,origin,intrinsic,basis,dist,projection,runtime})

  assert.equal(errors.length,0,errors.join('\n'))
  for (const {n,points,expected,offset,png} of results) {
   const error = Math.max(...points.map((point,i) => Math.hypot(...point.map((v,j) => v-(runtime?expected:fit[n])[i][j]))))
   assert(error < 1e-6, 'Model deviates from fitted pivots at '+n)
   console.log(n,'max pivot error (m)',error,'finger-target offset (mm)',(offset*1000).toFixed(2))
   fs.writeFileSync(folder+'/model-'+n+'.png',Buffer.from(png,'base64'))
  }
  fs.writeFileSync(folder+'/model-poses.json',JSON.stringify(results.map(({n,points}) => ({n,points}))))
 } finally {
  await browser.close()
 }
}
main().catch(e => {console.error(e);process.exitCode = 1})
