const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules')
const {chromium}=require(deps+'/playwright')
const fs=require('node:fs'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const volume=read('../../world/volume.js').replace('length:13','length:10').replace('k<13','k<10')
  .replace('mod(slot,16.),floor(slot/16.)','mod(slot,15.),floor(slot/15.)')
  .replace('vec2(2560.,3840.);','vec2(2400.,3072.);')
  .replace('vec3 obs=texture2D(frames,uv).rgb;', 'vec4 rgba=texture2D(frames,uv);if(rgba.a<.18)continue;vec3 obs=rgba.rgb;')
  .replace('weighted+=score*obs;', 'score*=smoothstep(.18,.93,rgba.a);weighted+=score*obs;')
const code=[volume,read('../motion/unpack.js'),read('decode.js'),"import * as T from 'three';Object.assign(window,{T,unpackMotion,unpackDetail,volumes})"].join('\n')
const app=require(deps+'/esbuild').buildSync({stdin:{contents:code,resolveDir:__dirname},nodePaths:[deps],write:false,bundle:true,minify:true,target:'es2020'}).outputFiles[0].text
const stations=JSON.parse(read('../site/data/scene.json')).stations
const enc=file=>fs.readFileSync(path.join(__dirname,'../site',file)).toString('base64')
;(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:1200,height:500}})
  await p.setContent('<style>body{margin:0}</style>')
  const errs=[]
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})
  await p.addScriptTag({content:app})
  for(const n of [0,192,380,699]){
   const ok=await p.evaluate(async({n,m,d,stations})=>{
    const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(17,.6,.05,100)
    const r=window.r||(window.r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}))
    r.setSize(1200,500);r.setClearColor(0x223341);document.body.appendChild(r.domElement)
    const objs=volumes(T,scene,stations)
    const frames=await unpackMotion(bin(m))
    objs.decode(frames[n%10])
    const {projections,witnesses,texture}=await unpackDetail(T,bin(d))
    for(const [k,obj] of objs.models.entries()){
      const u=obj.material.uniforms
      const vis=obj.geometry.attributes.witnesses
      vis.array.set(witnesses[k]);vis.needsUpdate=true
      u.frames.value=texture;u.projections.value.set(projections.subarray(k*108,k*108+108))
    }
    r.setScissorTest(true)
    for(let i=0;i<4;i++){
      const who=i<2?0:8,model=objs.models[who]
      objs.models.forEach((m,k)=>m.visible=k===who)
      const lens=i<2?1:9,dir=new T.Vector3(...stations[lens]).sub(model.position).normalize()
      const pivot=model.position.clone().setY(1.06)
      cam.position.copy(pivot).addScaledVector(dir,8.4)
      cam.lookAt(pivot)
      model.material.uniforms.usePhoto.value=i%2
      r.setViewport(i*300,0,300,500);r.setScissor(i*300,0,300,500)
      r.render(scene,cam)
    }
    texture.dispose();texture.image.close?.()
    objs.models.forEach(m=>{m.geometry.dispose();m.material.dispose()})
    return r.getContext().getError()
   },{n,m:enc('motion/'+Math.floor(n/10)+'.bin'),d:enc('detail/'+n+'.bin'),stations})
   if(ok)throw Error('WebGL code '+ok)
   await p.screenshot({path:'/tmp/astra-detail-render'+n+'.png'})
   console.log('PASS',n)
  }
  if(errs.length)throw Error(errs.join('\n'))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
