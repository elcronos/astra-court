import {shot} from './sequence.cjs'
import * as THREE from 'three'
const capture=new URLSearchParams(location.search).has('capture')
const $=id=>document.getElementById(id), stage=$('stage'),video=$('video')
const records=JSON.parse($('records').textContent)
$('records').remove()
const V=THREE.Vector3,Q=THREE.Quaternion,up=new V(0,1,0),clamp=THREE.MathUtils.clamp
const unit=(x,a,b)=>clamp((x-a)/(b-a),0,1),ease=t=>t*t*(3-2*t)
const camera=new THREE.PerspectiveCamera(45,16/9,.045,180)
let renderer
try{
 renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:capture,alpha:false,powerPreference:'high-performance'})
 renderer.outputColorSpace=THREE.SRGBColorSpace
 stage.prepend(renderer.domElement)
}catch(err){
 $('loading').textContent='3D requires WebGL 2. Open this file in a hardware-accelerated browser.'
 throw err
}
let dirty=true
const outputWidth=clamp(Number(new URLSearchParams(location.search).get('width'))||1280,640,3840)
let motionResolution=false
function size(){
 const native=stage.clientWidth*Math.max(window.devicePixelRatio,1.34)
 const limit=motionResolution?1680:2880
 const width=capture?outputWidth:Math.max(16,Math.min(limit,Math.round(native)))
 if(renderer.domElement.width!==width)renderer.setSize(width,Math.round(width*9/16),false)
 dirty=true
}
new ResizeObserver(size).observe(stage)
size()
const moments=[
 [0,'Opening pass',1],[195,'Corner shot',0],[311,'Outlet pass',9],[387,'Layup',6],[658,'Final drive',0]
]
let rec,scene,players,ball,arena,frame=0,person=0,mode='source',lens,mix=0,opacity=1
let transition,orbit,videoURL,mediaToken=0,playing=false,loaded=false,resume=false,yaw=0,pitch=0,zoom=1
const keys=new Set(),pointers=new Map()
const isPlayer=()=>mode==='pov'||mode==='follow'
const view=(p,t,fov)=>({p,q:new Q().setFromRotationMatrix(new THREE.Matrix4().lookAt(p,t,up)),fov})
const snapshot=()=>({p:camera.position.clone(),q:camera.quaternion.clone(),fov:camera.fov})
const direction=q=>new V(0,0,-1).applyQuaternion(q)
function applyPose({p,q,fov}){
 camera.position.copy(p);camera.quaternion.copy(q)
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
}
let volume,shown=-1,photo=null,flight=null,ready=false,manual=false,opening=false
const read=createReader(THREE,()=>dirty=true),project=projector(THREE,renderer,video)
async function setupWorld(){
 const textures={},loader=new THREE.TextureLoader()
 await Promise.all(Object.entries(rec.textures).map(async ([name,b64])=>{
  const t=await loader.loadAsync('data:image/jpeg;base64,'+b64)
  t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;textures[name]=t
 }))
 delete rec.textures
 scene=new THREE.Scene();scene.background=new THREE.Color(0x0b111d)
 const sun=new THREE.DirectionalLight(0xffffff,1.65)
 sun.position.set(4,18,6);scene.add(new THREE.HemisphereLight(0xf9fcff,0xcbb7ae,1.63),sun)
 volume=volumes(THREE,scene,rec.stations);players=volume.models
 ball=createBall(THREE,scene)
 arena=capturedCourt(THREE,scene,textures,players,ball,renderer)
 if(renderer.compileAsync)renderer.compileAsync(scene,camera).catch(()=>{})
}
function registered(i){
 const c=rec.cameras[i],basis=c.basis.map(row=>new V(...row))
 return {p:new V(...c.origin),q:new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(...basis)),fov:c.fov}
}
function asOrbit(original,focus){
 const dir=direction(original.q),p=original.p
 const distance=clamp((1.25-p.y)/Math.min(-.015,dir.y),1,68)
 const target=focus||p.clone().addScaledVector(dir,distance)
 const sph=new THREE.Spherical().setFromVector3(p.clone().sub(target))
 const residual=view(p,target,45).q.invert().multiply(original.q)
 return {target,sph,fov:original.fov,residual}
}
function orbitPose(){
 const {sph,target,fov,residual}=orbit
 const p=new V().setFromSpherical(sph).add(target)
 p.y=Math.max(.15,p.y)
 const pose=view(p,target,fov)
 pose.q.multiply(residual)
 return pose
}
let towardRecording=false
function setMix(value){
 if(value!==mix)towardRecording=value<mix
 mix=clamp(value,0,100)
 $('blend').value=mix
 $('blend').style.setProperty('--pct',mix+'%')
 $('blend').setAttribute('aria-valuetext',mix+'% 3D')
 dirty=true
}
function changeMode(next,animate=true){
 const start=snapshot(),source=mode==='source'&&mix===0
 flight=null
 if(next==='free')orbit=asOrbit(start,mode==='source'||mode==='wide'?ball.position.clone():null)
 mode=next;yaw=0;pitch=0;zoom=1
 if(next!=='source')setMix(100)
 transition=animate?{start,at:performance.now(),duration:source?1660:850,source}:null
 dirty=true
}
function routeTo(v,duration=0){
 // The slider walks a physical path. Store the actual free viewpoint
 // for the reverse journey so the same point is reachable either way.
 if(mode!=='source'){
  arrival=snapshot()
  mode='source'
 }
 transition=null
 flight=duration?{from:mix,to:v,at:performance.now(),duration}:null
 if(!duration)setMix(v)
 dirty=true
}
let arrival=null
function shotTarget(){
 const q=new V()
 const mid=Math.round(frame)
 for(let k=-11;k<=11;k++)q.addScaledVector(new V(...rec.ball[clamp(mid+k,0,rec.frames-1)]),(12-Math.abs(k))/144)
 q.x*=.76;q.y=clamp(q.y*.66,1.2,2.15)
 q.z=clamp(q.z,2.6,25.4)
 return q
}
function enterPose(progress){
 if(progress<=0)return lens
 const end=arrival||bird()
 if(progress>=1)return end
 const pivot=shotTarget()
 const offset=lens.p.clone().sub(pivot), other=end.p.clone().sub(pivot)
 const a=new THREE.Spherical().setFromVector3(offset), b=new THREE.Spherical().setFromVector3(other)
 const t=progress**1.48,turn=Math.atan2(Math.sin(b.theta-a.theta),Math.cos(b.theta-a.theta))
 const radius=a.radius*(Math.max(.01,b.radius)/a.radius)**t
 const phi=a.phi+(b.phi-a.phi)*Math.pow(t,1.26)-.052*Math.sin(Math.PI*t)
 const p=new V().setFromSpherical(new THREE.Spherical(radius,phi,a.theta+turn*t)).add(pivot)
 // Simultaneous dolly and optical push-in. Control the subject's apparent
 // size separately from the orbit so the distant wide lens never zooms out.
 const scale0=a.radius*Math.tan(lens.fov*Math.PI/360)
 const scale1=b.radius*Math.tan(end.fov*Math.PI/360)
 const scale=scale0*(Math.max(.001,scale1)/scale0)**progress
 const fov=arrival?lens.fov+(end.fov-lens.fov)*t:360/Math.PI*Math.atan(scale/radius)
 const result=view(p,pivot,fov)
 const initial=view(lens.p,pivot,45).q.invert().multiply(lens.q)
 result.q.multiply(initial.slerp(new Q(),ease(unit(progress,0,.63))))
 if(arrival)result.q.slerp(end.q,ease(unit(progress,.38,1)))
 return result
}
function bird(){
 const p=shotTarget()
 return view(p.clone().add(new V(4.6,7.7,4.9-9.8*ease(unit(p.z,8,20)))),p,49)
}
function overhead(){
 return {p:new V(0,23.6,14),q:new Q().setFromRotationMatrix(new THREE.Matrix4().lookAt(new V(0,23.6,14),new V(0,0,14),new V(-1,0,0))),fov:41}
}
function rim(){
 const far=ball.position.z>=14
 const p=new V(far?-1.26:1.26,4.6,far?26.83:1.17)
 return view(p,new V(.32,2.38,far?25.53:2.47),84)
}
function pointAt(n,j){
 const p=rec.pose[clamp(n,0,rec.frames-1)][j]
 return new V(...p[3]).add(new V(...p[4])).multiplyScalar(.0005)
}
// Compute a seek-independent virtual camera track. Unwrap angles before
// filtering so crossing the yaw seam or changing possession never cuts the view.
function playerTrack(j){
 const sample=(a,n)=>a[clamp(n,0,rec.frames-1)]
 const windowed=(a,n,r,fn)=>{
  let v=0
  for(let k=-r;k<=r;k++)v+=fn(sample(a,n+k))*(r+1-Math.abs(k))
  return v/((r+1)**2)
 }
 const raw=rec.pose.map((p,n)=>{
  const eye=pointAt(n,j),b=new V(...rec.ball[n])
  return {eye,b}
 })
 const angles=[]
 for(let n=0;n<rec.frames;n++){
  const {eye,b}=raw[n]
  const far=(n<238||n>444)
  const hoop=new V(0,3.05,far?26.425:1.575)
  const onOffense=far===(j<5)
  const dist=b.distanceTo(eye)
  const ballWeight=onOffense?ease(unit(dist,.82,2.95))*.94:1
  const dir=hoop.sub(eye).normalize().lerp(b.clone().sub(eye).normalize(),ballWeight).normalize()
  const sph=new THREE.Spherical().setFromVector3(dir)
  // Keep the released ball in the upper part of the shooter’s field of view.
  if(onOffense)sph.phi-=.48*ease(unit(b.y-eye.y,.05,.65))*(1-ease(unit(dist,1.1,2.8)))
  const prev=n?angles[n-1].theta:sph.theta
  const diff=sph.theta-prev
  angles.push({theta:prev+Math.atan2(Math.sin(diff),Math.cos(diff)),phi:clamp(sph.phi,.78,2.06)})
 }
 return angles.map((_,n)=>{
  const eye=new V(...['x','y','z'].map(axis=>windowed(raw,n,4,a=>a.eye[axis])))
  eye.y+=.04
  return {eye,theta:windowed(angles,n,12,a=>a.theta),phi:windowed(angles,n,7,a=>a.phi)}
 })
}
function playerPose(){
 rec.paths=rec.paths||[]
 const path=rec.paths[person]||(rec.paths[person]=playerTrack(person))
 const k=Math.floor(frame),f=frame-k,a=path[k],b=path[Math.min(rec.frames-1,k+1)]
 const eye=a.eye.clone().lerp(b.eye,f)
 const theta=a.theta+(b.theta-a.theta)*f-yaw
 const phi=clamp(a.phi+(b.phi-a.phi)*f+pitch,.1,Math.PI-.1)
 const d=new V().setFromSpherical(new THREE.Spherical(1,phi,theta))
 if(mode==='pov'){
  const p=eye.clone().addScaledVector(d,.10)
  return view(p,p.clone().add(d),clamp(78*zoom,32,105))
 }
 const p=eye.clone().addScaledVector(d.setY(0).normalize(),-3.95*zoom)
 p.y=clamp(eye.y+1.48+pitch*3,.45,8)
 const focus=eye.clone().addScaledVector(d,1.55)
 focus.y=1.45
 return view(p,focus,55)
}
function desired(){
 if(journey)return studyPose(journey.options)
 if(mode==='source')return enterPose(mix*.01)
 if(mode==='wide')return overhead()
 if(mode==='rim')return rim()
 if(mode==='bird')return bird()
 if(mode==='free')return orbitPose()
 return playerPose()
}
function updateCamera(now){
 if(flight){
  const a=flight,t=unit(now,a.at,a.at+a.duration)
  setMix(a.from+(a.to-a.from)*ease(t))
  if(t>=1)flight=null
 }
 const end=desired()
 if(transition){
  const a=transition, f=ease(unit(now,a.at,a.at+a.duration))
  if(a.source){
   const previous=arrival
   arrival=end
   applyPose(enterPose(f))
   arrival=previous
  }else{
  const p=a.start.p.clone().lerp(end.p,f)
  p.y+=Math.min(5,a.start.p.distanceTo(end.p)*.145)*Math.sin(Math.PI*f)
  applyPose({p,q:a.start.q.clone().slerp(end.q,f),fov:a.start.fov+(end.fov-a.start.fov)*f})
  }
  if(f>=1)transition=null
 }else applyPose(end)
 opacity=mode==='source'&&mix<.001?1:0
 video.style.opacity=String(opacity)
}
function updateScene(){
 const n=Math.floor(frame),[data,picture]=read(n,playing)
 if(!data)return false
 if(shown!==n){
  volume.decode(data.bytes);shown=n
  ball.position.fromArray(rec.ball[n]);ball.rotation.set(n*.17,n*.06,-n*.11)
  arena.update(n/25,rec.pose[n])
 }
 if(photo!==picture){
  photo=picture
  volume.photo(picture?.map,picture?.mat)
 }
 return true
}
function display(){
 for(let i=0;i<10;i++)players[i].visible=camera.position.distanceTo(pointAt(shown,i))>.295
 project(scene,camera,lens,shown,arena)
}
function label(){
 const names={source:mix===0?'ORIGINAL VIDEO':mix>=99.99?(arrival?'3D · CUSTOM VIEW':'3D · ABOVE THE PLAY'):towardRecording?'3D → VIDEO':'VIDEO → 3D',wide:'OVERHEAD · 23.6 M',bird:'ABOVE THE PLAY',rim:'RIM CAMERA',free:'FREE CAMERA',follow:'FOLLOW',pov:'EST. POV'}
 const tag=(person<5?'White ':'Navy ')+'#'+rec.numbers[person]
 $('status').textContent=(journey?.options.rise===1?names.wide:names[mode])+(isPlayer()?' · '+tag:'')
 const n=rec.support[Math.round(frame)][person]
 $('evidence').textContent=isPlayer()?(n?n+' views · body track':'Interpolated pose'):''
 $('tip').textContent=isPlayer()?'Drag to look around · Scroll to zoom · Select another jersey':mode==='free'?'W A S D to fly · Q / E for height · Right-drag to pan':'Drag to orbit · Scroll or pinch to zoom · Right-drag to pan'
 for(const id of ['free','wide','rim','follow','pov','original','model']){
  const on=id==='original'?mix===0:id==='model'?mix>99.9:id===mode
  $(id).classList.toggle('on',on);$(id).setAttribute('aria-pressed',String(on))
 }
 $('ts').textContent=(Math.round(frame)/25).toFixed(2).padStart(5,'0')
 $('time').value=Math.round(frame)
 $('time').style.setProperty('--pct',100*frame/(rec.frames-1)+'%')
}
function playState(x){
 playing=x
 $('play').setAttribute('aria-label',x?'Pause':'Play')
 $('play').querySelector('path').setAttribute('d',x?'M6 5h4v14H6ZM14 5h4v14h-4Z':'M7 4 20 12 7 20Z')
}
function pause(){video.pause();playState(false);dirty=true}
function play(){
 if(!loaded)return
 if(frame>=rec.frames-1)seek(0)
 $('loading').hidden=true
 const token=mediaToken
 video.playbackRate=+$('speed').value
 playState(true)
 video.play().catch(e=>{if(token===mediaToken&&e.name!=='AbortError'){pause();if(journey)endTour();if(opening){opening=false;seek(195);routeTo(100,5300);return}$('loading').hidden=false;$('loading').textContent='Press Play to resume.'}})
}
function seek(n){
 frame=clamp(n,0,rec.frames-1)
 if(loaded&&Math.abs(video.currentTime-(frame+.025)/25)>.0005)video.currentTime=(frame+.025)/25
 dirty=true
}
// Seeking to the final sample can itself dispatch ended in Chromium.
video.onseeked=()=>{dirty=true}
video.onended=()=>{
 if(video.seeking||!video.ended)return
 playState(false)
 frame=rec.frames-1
 dirty=true
}
function loadLens(i,shouldPlay){
 const token=++mediaToken
 pause();loaded=false;ready=false
 const cam=rec.cameras[i]
 lens=registered(i)
 mode='source';transition=null;arrival=null;flight=null
 applyPose(lens)
 $('loading').hidden=false;$('loading').textContent='Loading replay…'
 if(videoURL)URL.revokeObjectURL(videoURL)
 const b=atob(cam.video),bytes=new Uint8Array(b.length)
 for(let j=0;j<b.length;j++)bytes[j]=b.charCodeAt(j)
 videoURL=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}))
 video.onloadedmetadata=()=>{
  if(token!==mediaToken)return
  loaded=true;seek(frame)
  video.playbackRate=+$('speed').value
 }
 video.oncanplay=()=>{
  if(token!==mediaToken)return
  video.oncanplay=null
  $('loading').hidden=true
  if(shouldPlay)play()
  ready=true
  dirty=true
 }
 video.onerror=()=>{$('loading').hidden=false;$('loading').textContent='This browser could not decode the embedded H.264 video.'}
 video.src=videoURL
 video.load()
 dirty=true
}
async function selectRecording(i){
 rec=records[i];person=0
 await setupWorld()
 frame=capture?195:145
 $('time').max=rec.frames-1;$('end').textContent=(rec.frames/25).toFixed(2)
 $('person').replaceChildren(...rec.numbers.map((n,j)=>new Option((j<5?'White':'Navy')+' #'+n,j)))
 $('source').replaceChildren(...rec.cameras.map((c,j)=>new Option('Camera '+String(c.id).padStart(2,'0'),j)))
 $('moment').replaceChildren(new Option('Highlights',''),...moments.map(([n,s],j)=>new Option(s,j)),new Option('Courtside · 6.80 s','court'))
 $('ticks').replaceChildren(...moments.slice(1).map(([n])=>{const el=document.createElement('i');el.style.left=100*n/(rec.frames-1)+'%';return el}))
 setMix(0);loadLens(0,false);read(frame,false)
}
$('source').onchange=e=>{setMix(0);loadLens(+e.target.value,playing)}
$('person').onchange=e=>{person=+e.target.value;changeMode(isPlayer()?mode:'follow')}
$('moment').onchange=e=>{
 if(!e.target.value)return
 if(e.target.value==='court'){
  pause();seek(170)
  changeMode('free',false)
  orbit=asOrbit(courtside(),new V(3.87978975,.8182206,22.83930077))
  e.target.value=''
  return
 }
 const [n,,j]=moments[+e.target.value]
 pause();seek(n);person=j;$('person').value=j
 yaw=pitch=0;zoom=1;e.target.value=''
}
$('time').onpointerdown=()=>{resume=playing;pause()}
$('time').oninput=e=>{pause();seek(+e.target.value)}
$('time').onchange=()=>{if(resume)play();resume=false}
$('speed').onchange=e=>video.playbackRate=+e.target.value
$('blend').oninput=e=>routeTo(+e.target.value)
$('original').onclick=()=>routeTo(0,1700)
$('model').onclick=()=>{
 if(mode!=='source'||(arrival&&mix>0)){changeMode('bird');arrival=null;return}
 arrival=null;routeTo(100,2400)
}
function startTour(full=false){
 if(!ready)return
 pause();arrival=null;transition=flight=null;mode='source';setMix(0);seek(145)
 opening=!full
 if(full){
  journey={phase:0,i:0,options:shot(0)}
  $('tour').textContent='Take control'
 }
 play()
 // The short opening always runs at real speed, without changing the user's setting.
 video.playbackRate=1
}
$('tour').onclick=()=>journey?endTour():startTour(true)
for(const id of ['wide','rim','follow','pov'])$(id).onclick=()=>changeMode(id)
$('free').onclick=()=>{
 const focus=ball.position.clone()
 focus.y=clamp(focus.y,1.25,2.5)
 const sign=focus.x>0?1:-1,end=focus.z>14?1:-1
 const p=focus.clone().add(new V(sign*2.35,1.5,-end*5.7))
 changeMode('free')
 orbit=asOrbit(view(p,focus,51),focus)
}
$('play').onclick=()=>playing?pause():play()
function step(x){pause();seek(Math.round(frame)+x)}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
$('about').onclick=()=>$('help').showModal();$('close').onclick=()=>$('help').close()
$('expand').onclick=()=>{
 if(document.fullscreenElement)document.exitFullscreen()
 else if(document.fullscreenEnabled)document.documentElement.requestFullscreen().catch(()=>document.body.classList.toggle('expanded'))
 else document.body.classList.toggle('expanded')
}
function enterFree(){
 if(mode!=='free')changeMode('free',false)
 transition=null
 dirty=true
}
function movePan(dx,dy){
 enterFree()
 const factor=2*orbit.sph.radius*Math.tan(orbit.fov*Math.PI/360)/stage.clientHeight
 orbit.target.addScaledVector(new V(1,0,0).applyQuaternion(camera.quaternion),-dx*factor)
 orbit.target.addScaledVector(new V(0,1,0).applyQuaternion(camera.quaternion),dy*factor)
}
function rotate(dx,dy){
 const k=4.1/stage.clientWidth
 if(isPlayer()){
  yaw-=k*dx;pitch=clamp(pitch-k*dy,-1.25,1.25)
 }else{
  enterFree()
  const sensitivity=1-.77*ease(unit(orbit.sph.radius,14,44))
  orbit.sph.theta-=dx*k*sensitivity
  orbit.sph.phi=clamp(orbit.sph.phi-dy*k*sensitivity,.008,Math.PI-.025)
  orbit.residual.slerp(new Q(),Math.min(1,Math.hypot(dx,dy)*.016*sensitivity))
 }
 dirty=true
}
function dolly(factor){
 if(isPlayer())zoom=clamp(zoom*factor,.42,1.65)
 else{
  enterFree()
  orbit.sph.radius=clamp(orbit.sph.radius*factor,.3,80)
  orbit.residual.slerp(new Q(),Math.min(1,Math.abs(Math.log(factor))*(2-1.66*ease(unit(orbit.sph.radius,18,42)))))
 }
 dirty=true
}
stage.addEventListener('contextmenu',e=>e.preventDefault())
stage.addEventListener('pointerdown',e=>{
 stage.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,[e.clientX,e.clientY])
})
stage.addEventListener('pointermove',e=>{
 const was=pointers.get(e.pointerId)
 if(!was)return
 const x=e.clientX,y=e.clientY,dx=x-was[0],dy=y-was[1]
 if(!dx&&!dy)return
 pointers.set(e.pointerId,[x,y])
 if(pointers.size===2){
  const [a,b]=Array.from(pointers.entries()).find(([id])=>id!==e.pointerId)[1]
  if(!isPlayer())movePan(dx*.5,dy*.5)
  dolly(clamp(Math.hypot(was[0]-a,was[1]-b)/Math.max(1,Math.hypot(x-a,y-b)),.7,1.43))
 }else if(e.shiftKey||(e.buttons&6))movePan(dx,dy)
 else rotate(dx,dy)
})
for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,e=>pointers.delete(e.pointerId))
stage.addEventListener('wheel',e=>{
 e.preventDefault();dolly(Math.exp(clamp(e.deltaY*(e.deltaMode?18:1)*.0017,-.36,.36)))
},{passive:false})
document.addEventListener('keydown',e=>{
 if($('help').open||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.target.tagName==='SELECT'&&e.key.startsWith('Arrow'))return
 const k=e.key.toLowerCase()
 if(k===' '){e.preventDefault();if(!e.repeat)$('play').click()}
 else if(['arrowright','arrowleft'].includes(k)&&e.target.type!=='range'){
  e.preventDefault();step(k==='arrowright'?1:-1)
 }else if(['w','a','s','d','q','e'].includes(k)){
  e.preventDefault();enterFree();keys.add(k)
 }
})
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
window.addEventListener('blur',()=>{keys.clear();pointers.clear()})
function fly(dt){
 const p=orbit.target
 const speed=dt*.001*clamp(orbit.sph.radius*.65,3,17)
 p.addScaledVector(direction(camera.quaternion),speed*(keys.has('w')-keys.has('s')))
 p.addScaledVector(new V(1,0,0).applyQuaternion(camera.quaternion),speed*(keys.has('d')-keys.has('a')))
 p.y+=speed*(keys.has('e')-keys.has('q'))
 dirty=true
}
function courtside(){
 return view(new V(6.00992789,3.68108117,13.49764456),new V(3.87978975,.8182206,22.83930077),20.501861077355144)
}
function studyPose(options){
  if(options.camera==='courtside')return courtside()
  let pose=options.camera==='overhead'?overhead():options.camera==='rim'?rim():options.camera==='free'?view(shotTarget().add(new V(4,1.2,-5)),shotTarget(),51):enterPose(options.progress||0)
  if(options.yaw||options.pitch){
   orbit=asOrbit(pose,shotTarget());orbit.sph.theta+=options.yaw||0
   orbit.sph.phi=clamp(orbit.sph.phi+(options.pitch||0),.002,1.564)
   pose=orbitPose()
  }
  if(options.rise){
   const t=options.rise,high=overhead()
   // Spherical orientation, corrected to keep the framing point at center.
   const center=shotTarget().lerp(new V(0,0,14),t)
   pose.p.lerp(high.p,t)
   pose.q.slerp(high.q,t)
   pose.q.premultiply(new Q().setFromUnitVectors(direction(pose.q),center.sub(pose.p).normalize()))
   pose.fov+=(high.fov-pose.fov)*t
  }
  return pose
}

// The interactive tour and the offline preview share a shot function.
// Run on the video clock while the game is moving and a continuous clock
// during the two frozen instants. Input releases the rig at its actual pose.
let journey=null
function endTour(){
 if(!journey)return
 const moving=journey.options.progress>0
 journey=null
 pause()
 video.playbackRate=+$('speed').value
 $('tour').textContent='Play full tour'
 if(moving){
  const current=snapshot()
  orbit=asOrbit(current)
  mode='free'
  setMix(100)
 }
}
function advanceTour(now){
 const j=journey
 const time=video.currentTime*25
 if(j.phase===0){
  if(frame<195)return
  pause();seek(195);j.phase=1;j.at=now
 }
 if(j.phase===1){
  j.i=Math.min(225,50+(now-j.at)/40)
  if(j.i>=225){j.phase=2;play();video.playbackRate=.5}
 }else if(j.phase===2){
  j.i=clamp(225+(time-195)*2,225,285)
  if(frame>=225){j.phase=3;video.playbackRate=1}
 }else if(j.phase===3){
  j.i=clamp(285+time-225,285,447)
  if(frame>=387){pause();seek(387);j.phase=4;j.at=now;j.i=447}
 }else if(j.phase===4){
  j.i=Math.min(638,447+(now-j.at)/40)
  if(j.i>=638){j.phase=5;play();video.playbackRate=1}
 }else if(frame>=448){
  endTour();seek(448)
  return
 }
 j.options=shot(j.i)
 setMix(j.options.progress*100)
}
let last=performance.now(),started=false
const interrupt=e=>{
 manual=true
 if(journey&&e.target!==$('tour'))endTour()
 if(opening){opening=false;video.playbackRate=+$('speed').value}
 if(flight){flight=null;dirty=true}
}
for(const k of ['pointerdown','keydown','wheel'])document.addEventListener(k,interrupt,{capture:true,passive:true})
function draw(now){
 if(playing&&!video.seeking&&video.readyState>=2){
  frame=clamp(Math.floor(video.currentTime*25),0,rec.frames-1);dirty=true
 }
 if(journey&&!video.seeking)advanceTour(now)
 if(opening&&frame>=195){
  opening=false;pause();seek(195)
  routeTo(100,5280)
 }
 if(keys.size&&mode==='free')fly(Math.min(64,now-last))
 last=now
 const fast=playing||!!transition||!!flight||!!journey
 if(fast!==motionResolution){motionResolution=fast;size()}
 if(ready&&(dirty||transition||flight)){
  dirty=false
  if(updateScene()){
   updateCamera(now)
   if(opacity<.999||!started)display()
   label()
   if(!started){
    started=true
    if(!manual&&!capture)startTour()
   }
  }
 }
 requestAnimationFrame(draw)
}
selectRecording(0).then(()=>{
 if(!capture){requestAnimationFrame(draw);return}
 window.renderStudy=async options=>{
  const wait=cond=>new Promise(r=>{const check=()=>cond()?r():requestAnimationFrame(check);check()})
  await wait(()=>ready&&loaded)
  const n=clamp(Math.round(options.frame),0,699)
  seek(n)
  await wait(()=>{const ok=updateScene();return ok&&photo&&!video.seeking&&video.readyState>=2})
  const pose=studyPose(options)
  applyPose(pose)
  if(options.camera==='entry'&&!options.progress){
   const c=document.createElement('canvas');c.width=outputWidth;c.height=Math.round(outputWidth*9/16)
   c.getContext('2d').drawImage(video,0,0,c.width,c.height)
   return c.toDataURL('image/jpeg',.96).split(',')[1]
  }
  display()
  return renderer.domElement.toDataURL(options.png?'image/png':'image/jpeg',.975).split(',')[1]
 }
})
