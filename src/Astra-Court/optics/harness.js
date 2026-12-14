import * as T from 'three'
async function start(){
 const canvas=document.querySelector('canvas'),video=document.querySelector('video')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,preserveDrawingBuffer:true,antialias:true})
 const lens=createLens(T,renderer,video)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.035,170),dest=new T.PerspectiveCamera(33,1,.035,170)
 const sun=new T.DirectionalLight(0xffffff,1.65)
 sun.position.set(4,18,6)
 scene.add(new T.HemisphereLight(0xf9fcff,0xcbb7ae,1.63),sun)
 const world=new T.Group()
 scene.add(world)
 const {stations,numbers,moments}=await fetch('data/scene.json').then(r=>r.json())
 const {models,decode}=volumes(T,scene,stations)
 const ball=createBall(T,world),maps={},loader=new T.TextureLoader()
 const assets=['floor','basketPrint','gallery0','gallery1','gallery2','gallery3']
 await Promise.all(assets.map(async name=>{
  const tex=await loader.loadAsync('data/'+name+'.webp')
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;maps[name+'.jpg']=tex
 }))
 const arena=capturedCourt(T,world,maps,models,ball,renderer),pivot=new T.Vector3()
 window.selectFrame=async idx=>{
  const current=moments[idx]
  const [bytes,photos]=await Promise.all([
    fetch('data/'+current.n+'.bin').then(r=>r.arrayBuffer()),
    Promise.all(numbers.map(async (n,k)=>{
      const t=await loader.loadAsync('data/'+current.n+'-'+k+'.webp')
      t.flipY=false;t.generateMipmaps=false;t.minFilter=T.LinearFilter
      return t
    }))
  ])
  decode(new Uint8Array(bytes,4320))
  models.forEach((m,k)=>{
    const u=m.material.uniforms
    u.frames.value=photos[k];u.surface.value=-1;u.usePhoto.value=1
    u.projections.value.set(new Float32Array(bytes,k*432,108))
  })
  ball.position.fromArray(current.ball);pivot.copy(ball.position);pivot.y=1.3
  dest.position.set(idx?5.1:6.0,2.3,idx?7.25:18.7)
  dest.lookAt(pivot);dest.updateMatrixWorld()
  arena.update(current.n/25)
  await new Promise((resolve,reject)=>{
    video.addEventListener('seeked',resolve,{once:true})
    video.addEventListener('error',()=>reject(Error('video error')),{once:true})
    video.currentTime=(current.n+.25)/25
  })
  window.current=current
 }
 window.showLens=p=>{
   const w=innerWidth,h=innerHeight
   if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
   dest.aspect=w/h;dest.updateProjectionMatrix()
   lens.cover(pivot,w/h)
   video.style.opacity=p<0?1:0
   lens.camera(Math.max(0,p),dest,pivot,cam)
   lens.render(scene,cam,window.current.n,arena)
   return {x:video.style.objectPosition,fov:cam.fov,eye:cam.position.toArray(),pivot:pivot.clone().project(cam).toArray()}
 }
 await window.selectFrame(0)
 window.showLens(-1)
 window.ready=true
}
start().catch(e=>console.error(e))
