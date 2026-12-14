// Camera 01 is not an input to the estimator. This process reads only its
// calibration, predefined frame and crop list, and predicted pose projections.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const {chromium}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules'))+'/playwright')
process.chdir(__dirname)
const site='../../Astra-Court/site/lab/'
const lens=JSON.parse(fs.readFileSync('../validation/cache/lens.json'))
const hash=buf=>crypto.createHash('sha256').update(buf).digest('hex')
const url=process.argv[2]||'http://127.0.0.1:54797/lab/'
const manifest=JSON.parse(fs.readFileSync(site+'fusion/manifest.json'))
assert(lens.camera===1&&!manifest.cameras.includes(1))
assert.deepEqual(lens.samples.map(s=>s.n),[50,150,170,250,350,450,475,550,650])
const appHash=hash(fs.readFileSync(site+'app.js'))
const projection=`
   {
     vec3 observed=lensBasis*((modelMatrix*vec4(OBJECT_POS,1.)).xyz-cameraPosition);
     vec2 radial=observed.xy/observed.z;
     float q=dot(radial,radial);
     vec2 tangentShift=lensDist.zw*2.*radial.x*radial.y+lensDist.wz*(q+2.*radial*radial);
     vec2 pixel=lensIntr.xy*(radial*(1.+lensDist.x*q+lensDist.y*q*q)+tangentShift)+lensIntr.zw;
     vec2 clip=2.*(pixel-lensCrop.xy+.5)/lensCrop.zw-1.;
     gl_Position=vec4(clip.x*observed.z,-clip.y*observed.z,observed.z-1.,observed.z);
   }
`
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:true})
 const results=[]
 try{
  const page=await browser.newPage({viewport:{width:400,height:640}})
  const errors=[]
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,1500))})
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    window.astraAuthor=ctx=>{
     window.lab=ctx
     const original=ctx.scene.onBeforeRender
     ctx.scene.onBeforeRender=function(renderer,scene,camera,...args){
       window.authorCamera=camera
       return original.apply(this,[renderer,scene,camera,...args])
     }
    }
  })
  await page.route('**/*',route=>{
   const req=new URL(route.request().url())
   if(req.pathname.includes('/validation/')||req.pathname.includes('/bench/')||req.origin!==new URL(url).origin)
     return route.abort()
   return route.continue()
  })
  for(const sample of lens.samples){
    const {n}=sample
    const appPromise=page.waitForResponse(r=>new URL(r.url()).pathname.endsWith('/lab/app.js'))
    await page.goto(url+'?view=player&player=9&layer=fusion&t='+(n/25).toFixed(2),{waitUntil:'domcontentloaded'})
    assert.equal(hash(await (await appPromise).body()),appHash,'Running bundle differs from site/lab/app.js')
    await page.waitForFunction(n=>{
       if(!window.authorCamera||!window.lab)return false
       const u=lab.models[0].material.uniforms
       return u.usePhoto.value===1&&u.fusionReady.value===1&&u.fusionAtlas.value.image?.width===2048&&
         u.frames.value.image.width===([170,475].includes(n)?1280:1800)
    },n,{timeout:20000})
    await page.evaluate(async()=>{
      const a=lab.loadModel(0)
      await a.ready
      document.querySelector('#rigged').click()
    })
    await page.waitForFunction(n=>lab.loadModel(0).frame===n&&lab.loadModel(0).group.visible,n)
    const result=await page.evaluate(({sample,lens,projection})=>{
     const {scene,models,loadModel,data,rig,renderer}=window.lab
     const {w,h,x,y,n}=sample
     const cam=window.authorCamera.clone(),mesh=models[0],athlete=loadModel(0)
     if(!athlete.body?.isSkinnedMesh)throw Error('Skinned athlete missing')
     const r=new renderer.constructor({alpha:true,antialias:true,preserveDrawingBuffer:true})
     r.setSize(w,h);r.setClearColor(0,0)
     const K=lens.intrinsic
     cam.position.fromArray(lens.origin)
     cam.lookAt(athlete.body.position.clone().fromArray(sample.q[0]))
     cam.updateMatrixWorld(true)
     const basis=cam.normalMatrix.clone().set(...lens.basis.flat())
     const vec4=(x,y,z,w)=>({x,y,z,w})
     const dist=vec4(...lens.dist),intr=vec4(K[0][0],K[1][1],K[0][2],K[1][2])
     const uniforms={lensBasis:{value:basis},lensDist:{value:dist},lensCrop:{value:vec4(x,y,w,h)},lensIntr:{value:intr}}
     const declarations='uniform mat3 lensBasis;uniform vec4 lensDist,lensIntr,lensCrop;\n'
     let projectionError=0,poseError=0
     const pose=data.pose(n,0)
     for(const [i,xyz] of sample.q.entries()){
       const a=cam.position.clone().fromArray(xyz)
       poseError=Math.max(poseError,pose[i].distanceTo(a))
       a.sub(cam.position).applyMatrix3(basis)
       const tx=a.x/a.z,ty=a.y/a.z,v=tx*tx+ty*ty,d=1+dist.x*v+dist.y*v*v
       const px=intr.x*(tx*d+2*dist.z*tx*ty+dist.w*(v+2*tx*tx))+intr.z-x
       const py=intr.y*(ty*d+2*dist.w*tx*ty+dist.z*(v+2*ty*ty))+intr.w-y
       projectionError=Math.max(projectionError,Math.hypot(px-sample.joints[i][0],py-sample.joints[i][1]))
     }
     // Keep the real user's rig state, material lights and pose. Exclude the
     // ball, environment, shadows, floor plate and all non-target subjects.
     const group=athlete.group
     for(const object of scene.children)if(!object.isLight)object.visible=object===group
     scene.background=null
     let skinned=0,patched=0
     const materials=new Set()
     group.traverse(o=>{
       if(!o.isMesh)return
       if(o.isSkinnedMesh)skinned++
       o.frustumCulled=false
       for(const mat of [o.material].flat()){
         if(materials.has(mat))continue
         materials.add(mat)
         const original=mat.onBeforeCompile
         mat.onBeforeCompile=function(shader,renderer){
           original.call(this,shader,renderer)
           Object.assign(shader.uniforms,uniforms)
           const needle='#include <project_vertex>'
           if(!shader.vertexShader.includes(needle))throw Error('Unknown vertex transform '+mat.type)
           // transformed is the position AFTER morphing and skinning.
           shader.vertexShader=declarations+shader.vertexShader.replace(needle,needle+'\n'+projection.replace('OBJECT_POS','transformed'))
           patched++
         }
         mat.needsUpdate=true
       }
     })
     const render=()=>{
       r.render(scene,cam)
       const status=r.getContext().getError()
       if(status!==0)throw Error('WebGL error '+status)
       return r.domElement.toDataURL('image/png').split(',')[1]
     }
     const rigged=render()
     if(skinned!==1||patched<2)throw Error('Rig materials not evaluated')
     group.visible=false
     mesh.visible=true;mesh.frustumCulled=false
     const mat=mesh.material,u=mat.uniforms
     if(!mat.fragmentShader.includes('fusedSample(')||u.coverage.value||!u.usePhoto.value||!u.fusionReady.value)throw Error('Fusion state mismatch')
     Object.assign(u,uniforms)
     const needle='gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);'
     if(!mat.vertexShader.includes(needle))throw Error('Expected captured vertex shader')
     mat.vertexShader=declarations+mat.vertexShader.replace(needle,projection.replace('OBJECT_POS','position'))
     mat.needsUpdate=true
     const fused=render()
     u.fusionReady.value=0
     const without=render()
     r.dispose()
     return {rigged,fused,without,projectionError,poseError,patched}
    },{sample,lens,projection})
    assert.equal(errors.length,0,errors.join('\n'))
    assert(result.projectionError<.001&&result.poseError<.00001)
    const {projectionError,poseError,patched}=result
    results.push({frame:n,projectionError,poseError,patched})
    for(const tag of ['rigged','fused','without'])fs.writeFileSync('cache/'+tag+'-'+n+'.png',Buffer.from(result[tag],'base64'))
    console.log('Rendered',n,patched,'material programs, max joint reprojection discrepancy',projectionError.toFixed(5),'px')
  }
  assert.equal(appHash,hash(fs.readFileSync(site+'app.js')),'Lab bundle changed during run, restart')
  fs.writeFileSync('cache/render.json',JSON.stringify({appHash,results},null,2))
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
