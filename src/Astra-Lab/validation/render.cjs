// Render only White 9. Sensor pixels and masks deliberately never enter this step.
const fs=require('node:fs'),path=require('node:path'), assert=require('node:assert/strict')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules')
const {chromium}=require(deps+'/playwright')
const sharp=require(process.env.SHARP||'sharp')
process.chdir(__dirname)
const source=path.resolve('../../Astra-Court')
const read=s=>fs.readFileSync(path.resolve(source,s),'utf8')
const lens=JSON.parse(fs.readFileSync('cache/lens.json'))
assert.equal(lens.camera,1)
const {stations}=JSON.parse(read('site/data/scene.json'))
assert.equal(stations.length,12)
assert(stations.every(c=>Math.hypot(...c.map((x,k)=>x-lens.origin[k]))>0.2))
// Apply the same atlas layout and alpha rules as Astra-Court/build.cjs.
const volume=read('../world/volume.js')
 .replace('length:13','length:10').replace('k<13','k<10')
 .replace('frames:shared','frames:{value:gray}')
 .replace('float slot=surface*12.+float(c);','float slot=max(surface,0.)*12.+float(c);')
 .replace(/vec2 uv=.*?;/,'float cols=surface<0.?4.:15.;vec2 uv=(vec2(mod(slot,cols),floor(slot/cols))*vec2(160.,384.)+local)/(surface<0.?vec2(640.,1152.):vec2(2400.,3072.));')
 .replace('vec3 obs=texture2D(frames,uv).rgb;',`vec4 sampleColor=texture2D(frames,uv);
      if(sampleColor.a<.18)continue;
      float gate=smoothstep(.18,.93,sampleColor.a);
      vec3 obs=sampleColor.rgb;`)
 .replace('weighted+=score*obs;', 'score*=gate;weighted+=score*obs;')
 .replace('geom.setDrawRange(0,length)', 'geom.setDrawRange(0,length);geom.boundingSphere=null')
const fragment=volume.split('fragmentShader:`')[1].split('`')[0].trim()
assert(read('site/app.js').includes(fragment),'The shader has diverged from the shipped replay')
const code=[volume,read('motion/unpack.js'),read('detail/decode.js'),"import * as T from 'three';Object.assign(window,{T,unpackMotion,unpackDetail,volumes})"].join('\n')
const app=require(deps+'/esbuild').buildSync({stdin:{contents:code,resolveDir:__dirname},nodePaths:[deps],write:false,bundle:true,minify:true,target:'es2020'}).outputFiles[0].text
const encoded=file=>fs.readFileSync(path.join(source,'site',file)).toString('base64')
;(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'})
 try{
  const p=await browser.newPage()
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.setContent('<meta charset=utf8><body></body>')
  await p.addScriptTag({content:app})
  const thumbs=[]
  for(const sample of lens.samples){
   const {n}=sample
   const key=n===170||n===475
   const m=encoded(key?'data/'+n+'.bin':'motion/'+Math.floor(n/10)+'.bin')
   const d=encoded(key?'data/'+n+'-0-hd.webp':'detail/'+n+'.bin')
   const out=await p.evaluate(async({sample,lens,m,d,stations,key})=>{
    const {n,x,y,w,h}=sample
    const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,w/h,.03,140)
    const r=window.r||(window.r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true}))
    r.setSize(w,h);r.setClearColor(0,0)
    const objs=volumes(T,scene,stations),obj=objs.models[0],u=obj.material.uniforms
    if(key){
      const data=bytes(m)
      objs.decode(data.subarray(4320))
      u.projections.value.set(new Float32Array(data.buffer,0,108))
      const tex=await new T.TextureLoader().loadAsync('data:image/webp;base64,'+d)
      tex.flipY=false;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
      u.frames.value=tex;u.surface.value=-1
    }else{
      objs.decode((await unpackMotion(bytes(m)))[n%10])
      const {projections,witnesses,texture}=await unpackDetail(T,bytes(d))
      const vis=obj.geometry.attributes.witnesses
      vis.array.set(witnesses[0]);vis.needsUpdate=true
      u.frames.value=texture;u.projections.value.set(projections.subarray(0,108))
    }
    objs.models.forEach((item,k)=>item.visible=k===0)
    const K=lens.intrinsic
    cam.position.fromArray(lens.origin)
    const basis=new T.Matrix3().set(...lens.basis.flat())
    const dist=new T.Vector4(...lens.dist)
    const intr=new T.Vector4(K[0][0],K[1][1],K[0][2],K[1][2])
    Object.assign(u,{basis:{value:basis},dist:{value:dist},crop:{value:new T.Vector4(x,y,w,h)},intr:{value:intr}})
    // Native distorted camera projection. OpenCV integer pixel centres land
    // at WebGL half-integer pixel centres. No pose or photometric correction.
    obj.material.vertexShader='uniform mat3 basis;uniform vec4 dist,intr,crop;\n'+obj.material.vertexShader.replace('gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);',`
       vec3 view=basis*((modelMatrix*vec4(position,1.)).xyz-cameraPosition);
       vec2 p=view.xy/view.z;
       float q=dot(p,p);
       vec2 tangential=dist.zw*2.*p.x*p.y+dist.wz*(q+2.*p*p);
       vec2 pixel=intr.xy*(p*(1.+dist.x*q+dist.y*q*q)+tangential)+intr.zw;
       vec2 xy=2.*(pixel-crop.xy+.5)/crop.zw-1.;
       gl_Position=vec4(xy.x*view.z,-xy.y*view.z,view.z-1.,view.z);
    `)
    if(!obj.material.vertexShader.includes('vec2 tangential'))throw Error('Shader mismatch')
    let error=0
    for(const [j,xyz] of sample.q.entries()){
      const a=new T.Vector3(...xyz).sub(cam.position).applyMatrix3(basis)
      const tx=a.x/a.z,ty=a.y/a.z,v=tx*tx+ty*ty,d=1+dist.x*v+dist.y*v*v
      const px=intr.x*(tx*d+2*dist.z*tx*ty+dist.w*(v+2*tx*tx))+intr.z-x
      const py=intr.y*(ty*d+2*dist.w*tx*ty+dist.z*(v+2*ty*ty))+intr.w-y
      error=Math.max(error,Math.hypot(px-sample.joints[j][0],py-sample.joints[j][1]))
    }
    const modes=[]
    for(const v of [0,1]){
     u.usePhoto.value=v;r.render(scene,cam)
     modes.push(r.domElement.toDataURL().split(',')[1])
    }
    u.frames.value.dispose();u.frames.value.image.close?.()
    objs.models.forEach(m=>{m.geometry.dispose();m.material.dispose()})
    return {modes,error,gl:r.getContext().getError()}
   },{sample,lens,m,d,stations,key})
   assert(!errors.length,errors.join('\n'))
   assert(out.error<.001,'Projection check failed')
   assert.equal(out.gl,0)
   for(const [i,label] of ['colour','detail'].entries())fs.writeFileSync('cache/'+label+'-'+n+'.png',Buffer.from(out.modes[i],'base64'))
   thumbs.push(await sharp('cache/detail-'+n+'.png').resize(236,354).png().toBuffer())
   console.log(n,'Projection check',out.error.toFixed(5),'px')
  }
  await sharp({create:{width:716,height:1070,channels:3,background:'#16232e'}}).composite(thumbs.map((input,i)=>({input,left:i%3*240,top:Math.floor(i/3)*358}))).png().toFile('cache/predictions.png')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
