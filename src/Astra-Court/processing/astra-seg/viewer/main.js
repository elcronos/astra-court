import * as T from 'three'
const $=id=>document.getElementById(id)
const canvas=document.querySelector('canvas')
async function start(){
 const {stations,frames}=JSON.parse($('data').textContent)
 $('data').remove()
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.autoClear=false
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(10,1,.01,80)
 const scenes=[scene,new T.Scene()], pair=scenes.map(item=>volumes(T,item,stations))
 const unpack=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0))
 const load=async function(src,type="jpeg"){
   const img=new Image();img.src='data:image/'+type+';base64,'+src
   await img.decode()
   const map=new T.Texture(img)
   map.flipY=false;map.generateMipmaps=false;map.minFilter=T.LinearFilter;map.needsUpdate=true
   return map
 }
 await Promise.all(frames.map(async f=>{
   f.bin=unpack(f.bytes);f.proj=new Float32Array(unpack(f.params).buffer)
   f.data=unpack(f.refined);[f.enh,f.hy,f.gate,f.mask]=await Promise.all([load(f.sr),load(f.hybrid),load(f.guard,'png'),load(f.alpha,'png')])
 }))
 let hybrid=false, frame, mode=0,preset=0,userZoom=1,az=0,alt=0,target,span,wid
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 function mark(id,k){Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',k===i))}
 function draw(){
   if(!target)return;const w=canvas.width,h=canvas.height,n=mode===0?2:1
   const aspect=w/(h*n)
   const visible=Math.max(span,wid/aspect)/userZoom
   const rad=7.8
   camera.aspect=aspect;camera.fov=2*Math.atan(visible/(2*rad))*180/Math.PI
   camera.updateProjectionMatrix()
   camera.position.setFromSphericalCoords(rad,Math.PI/2-alt,az).add(target)
   camera.lookAt(target)
   renderer.setScissorTest(false);renderer.clear();renderer.setScissorTest(true)
   for(let j=0;j<n;j++){
     const sr=mode?mode===2:j===1
     const left=Math.floor(j*w/n),right=Math.floor((j+1)*w/n)
     renderer.setViewport(left,0,right-left,h);renderer.setScissor(left,0,right-left,h)
     const vol=pair[+sr];vol.photo(hybrid?frame.hy:frame.enh,frame.proj)
     const u=vol.models[0].material.uniforms;u.segmented.value=+sr;u.guard.value=frame.gate
     renderer.render(scenes[+sr],camera)
   }
 }
 function resize(){
   if(!canvas.clientWidth||!canvas.clientHeight)return;const ratio=Math.min(2,window.devicePixelRatio||1)
   renderer.setSize(2*Math.round(canvas.clientWidth*ratio/2),Math.round(canvas.clientHeight*ratio),false)
   draw()
 }
 function setPreset(k){
   preset=k;mark('focus',k);userZoom=1
   const mid=(i,j)=>new T.Vector3().fromArray(frame.pts[i]).lerp(new T.Vector3().fromArray(frame.pts[j]),.5)
   const upper=mid(5,6),hips=mid(11,12),head=mid(3,4),ankles=mid(15,16)
   target=[hips.clone().setY(.985),upper.clone().lerp(hips,.36),head.clone().add(new T.Vector3(0,.025,0)),ankles.clone().setY(.15)][k]
   const station=k===2?(frame.n===170?7:8):k===3?0:1
   const v=new T.Vector3().fromArray(stations[station]).sub(target)
   az=Math.atan2(v.x,v.z)-(k===2&&frame.n===475?.42:0);alt=Math.atan2(v.y,Math.hypot(v.x,v.z))
   span=[2.27,1.31,.76,.87][k];wid=[1.26,.90,.52,1.0][k]
   draw()
 }
 function setFrame(i){
   frame=frames[1-i];mark('moments',i)
   pair[0].decode(frame.bin);pair[1].decode(frame.data);displayMask()
   setPreset(preset)
 }
 function setMode(i){
   mode=i;mark('mode',i)
   $('before').hidden=i===2;$('after').hidden=i===1
   draw()
 }
 $('method').onchange=()=>{
   hybrid=$('method').value==='hybrid'
   displayMask()
   if(mode===1)setMode(0);else draw()
 }
 function zoom(z){userZoom=clamp(userZoom*z,.44,3.45);draw()}
 function rotate(x,y){az-=x;alt=clamp(alt+y,-1.48,1.48);draw()}
 for(const [name,handler] of [['focus',setPreset],['mode',setMode],['moments',setFrame]]){
   Array.from($(name).children).forEach((b,i)=>b.onclick=()=>handler(i))
 }
 $('reset').onclick=()=>setPreset(preset)
 $('plus').onclick=()=>zoom(1.2)
 $('minus').onclick=()=>zoom(1/1.2)
 const pts=new Map()
 const dist=()=>{const [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,e)}
 canvas.onpointermove=e=>{
   const prev=pts.get(e.pointerId)
   if(!prev)return
   const old=pts.size===2?dist():0
   pts.set(e.pointerId,e)
   if(pts.size===1)rotate((e.x-prev.x)*.009,(e.y-prev.y)*.008)
   else if(old>1&&dist()>1)zoom(dist()/old)
 }
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>pts.delete(e.pointerId)
 canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?14:1),-155,155)*.0015))}
 canvas.onkeydown=e=>{
   const moves={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}
   if(moves[e.key])rotate(...moves[e.key].map(v=>v*.14))
   else if(e.key==='+'||e.key==='=')zoom(1.2)
   else if(e.key==='-')zoom(1/1.2)
   else if(e.key==='r'||e.key==='Home')setPreset(preset)
   else return
   e.preventDefault()
 }
 const cam=$('cam'), overlay=$('overlay')
 for(let i=0;i<12;i++)cam.add(new Option('Camera '+String(3*i).padStart(2,'0'),i))
 cam.value=1
 function displayMask(){
   const idx=+cam.value, x=idx%4*320,y=Math.floor(idx/4)*768
   const sheet=(hybrid?frame.hy:frame.enh).image
   const ct=overlay.getContext('2d',{willReadFrequently:true})
   ct.clearRect(0,0,overlay.width,overlay.height)
   const tile=(img,k)=>ct.drawImage(img,x,y+192,320,556,320*k,0,320,556)
   tile(sheet,0);tile(frame.mask.image,1);tile(sheet,2)
   const px=ct.getImageData(320,0,640,556),buf=px.data
   for(let i=0;i<556;i++)for(let j=0;j<320;j++){const p=(i*640+j)*4;buf[p+1283]=buf[p]}
   ct.putImageData(px,320,0)
   const blocked=(frame.n===170&&idx===6)||(frame.n===475&&idx===2)
   $('status').textContent=blocked?'This obstructed view was excluded.':'The ball and other players are excluded where possible.'
 }
 cam.onchange=displayMask
 $('prev').onclick=()=>{cam.value=(+cam.value+11)%12;displayMask()}
 $('next').onclick=()=>{cam.value=(+cam.value+1)%12;displayMask()}
 $('inspect').onclick=()=>{
  const on=$('masks').hidden
  $('masks').hidden=!on;$('view').hidden=on
  $('inspect').textContent=on?'Return to 3D':'Inspect masks'
  if(!on)resize()
 }
 setFrame(0);resize()
 new ResizeObserver(resize).observe($('stage'))
 $('message').hidden=true
}
start().catch(err=>{$('message').textContent='Unable to load the 3D textures. Open this file in a browser with WebGL 2 enabled.';console.error(err)})
