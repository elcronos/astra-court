import * as THREE from 'three'
const $=id=>document.getElementById(id), stage=$('stage'),video=$('video')
const records=JSON.parse($('records').textContent)
$('records').remove()
const V=THREE.Vector3,Q=THREE.Quaternion,up=new V(0,1,0),clamp=THREE.MathUtils.clamp
const unit=(x,a,b)=>clamp((x-a)/(b-a),0,1),ease=t=>t*t*(3-2*t)
const camera=new THREE.PerspectiveCamera(45,16/9,.045,180)
let renderer
try{
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})
 renderer.outputColorSpace=THREE.SRGBColorSpace
 stage.prepend(renderer.domElement)
}catch(err){
 $('loading').textContent='3D requires WebGL 2. Open this file in a hardware-accelerated browser.'
 throw err
}
let dirty=true
function size(){
 const width=Math.max(16,Math.min(2160,Math.round(stage.clientWidth*window.devicePixelRatio)))
 renderer.setSize(width,Math.round(width*9/16),false)
 dirty=true
}
new ResizeObserver(size).observe(stage)
size()
const moments=[
 [[0,'Opening pass',1],[195,'Corner shot',0],[311,'Outlet pass',9],[387,'Layup',6],[658,'Final drive',0]],
 [[0,'Backcourt',3],[145,'Kick-out',3],[178,'Release',0],[196,'Apex',0],[215,'Rebound',8]]
]
let idx=0,rec,scene,players,ball,arena,frame=0,person=0,mode='source',lens,mix=0,opacity=1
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
function setupWorld(){
 if(!rec.world){
  const s=new THREE.Scene()
  s.background=new THREE.Color('#09111e')
  const hemi=new THREE.HemisphereLight(0xf4f8ff,0xd0ac98,1.92)
  const sun=new THREE.DirectionalLight(0xfff8ed,2.08)
  sun.position.set(-6,14,3)
  s.add(hemi,sun)
  rec.world={scene:s,arena:createArena(THREE,s,idx===0),players:rec.numbers.map((n,j)=>createAthlete(THREE,s,n,j<5)),ball:createBall(THREE,s)}
 }
 ;({scene,arena,players,ball}=rec.world)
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
function setMix(value){
 mix=clamp(value,0,100)
 $('blend').value=mix
 $('blend').style.setProperty('--pct',mix+'%')
 $('blend').setAttribute('aria-valuetext',mix+'% 3D')
 dirty=true
}
function changeMode(next,animate=true){
 const start=snapshot()
 if(next==='free')orbit=asOrbit(start,mode==='source'||mode==='wide'?ball.position.clone():null)
 mode=next;yaw=0;pitch=0;zoom=1
 if(next!=='source')setMix(100)
 transition=animate?{start,opacity,at:performance.now(),duration:next==='source'?560:680}:null
 dirty=true
}
function blendTo(v,smooth){
 const moved=mode!=='source'
 if(moved)changeMode('source')
 else if(smooth)transition={start:snapshot(),opacity,at:performance.now(),duration:360}
 setMix(v)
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
  const far=idx===0&&(n<238||n>444)
  const hoop=new V(0,3.05,far?26.425:1.575)
  const onOffense=idx===0?(far===(j<5)):j<5
  const dist=b.distanceTo(eye)
  const ballWeight=onOffense?ease(unit(dist,.82,2.95))*.94:1
  const dir=hoop.sub(eye).normalize().lerp(b.clone().sub(eye).normalize(),ballWeight).normalize()
  const sph=new THREE.Spherical().setFromVector3(dir)
  // Keep the released ball in the upper part of the shooter’s field of view.
  if(onOffense)sph.phi-=.32*ease(unit(b.y-eye.y,.05,.65))*(1-ease(unit(dist,1.1,2.8)))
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
 if(mode==='source')return lens
 if(mode==='wide')return view(new V(21,16,14),new V(0,1,14),45)
 if(mode==='free')return orbitPose()
 return playerPose()
}
function updateCamera(now){
 const end=desired()
 let alpha=mode==='source'?1-mix/100:0
 if(transition){
  const a=transition, t=unit(now,a.at,a.at+a.duration)
  const f=ease(t)
  // Stay aligned while dissolving the footage, then leave the recorded position.
  const leaving=mode!=='source'&&a.opacity>0
  const arriving=mode==='source'&&a.opacity===0&&a.start.p.distanceTo(lens.p)>.01
  const move=leaving?ease(unit(t,.23,1)):arriving?ease(unit(t,0,.76)):f
  const fade=leaving?ease(unit(t,0,.25)):arriving?ease(unit(t,.76,1)):f
  applyPose({p:a.start.p.clone().lerp(end.p,move),q:a.start.q.clone().slerp(end.q,move),fov:a.start.fov+(end.fov-a.start.fov)*move})
  alpha=a.opacity+(alpha-a.opacity)*fade
  if(t>=1)transition=null
 }else applyPose(end)
 opacity=alpha
 video.style.opacity=String(alpha)
}
function updateScene(){
 const k=Math.floor(frame),f=frame-k,l=Math.min(rec.frames-1,k+1)
 players.forEach((model,j)=>{
  const p=rec.pose[k][j],next=rec.pose[l][j]
  model.update(p.map((joint,b)=>joint.map((v,i)=>(v+(next[b][i]-v)*f)*.001)))
 })
 ball.position.fromArray(rec.ball[k]).lerp(new V(...rec.ball[l]),f)
 ball.rotation.set(frame*.17,frame*.06,-frame*.11)
 arena.update(frame/25)
}
function label(){
 const names={source:mix===0?'VIDEO':mix===100?'3D · MATCHED':mix+'% 3D',wide:'FULL COURT',free:'FREE CAMERA',follow:'FOLLOW',pov:'EST. POV'}
 const tag=(person<5?'White ':'Navy ')+'#'+rec.numbers[person]
 $('status').textContent=names[mode]+(isPlayer()?' · '+tag:'')
 const n=rec.support[Math.round(frame)][person]
 $('evidence').textContent=isPlayer()?(n?n+' views · body track':'Interpolated pose'):''
 $('tip').textContent=isPlayer()?'Drag to look around · Scroll to zoom · Select another jersey':mode==='free'?'W A S D to fly · Q / E for height · Right-drag to pan':'Drag to orbit · Scroll or pinch to zoom · Right-drag to pan'
 for(const id of ['free','wide','follow','pov','original','model']){
  const on=id==='original'?mix===0:id==='model'?mix===100:id===mode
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
 video.play().catch(e=>{if(token===mediaToken&&e.name!=='AbortError'){pause();$('loading').hidden=false;$('loading').textContent='Press Play to resume.'}})
}
function seek(n){
 frame=clamp(n,0,rec.frames-1)
 if(loaded&&Math.abs(video.currentTime-(frame+.025)/25)>.0005)video.currentTime=(frame+.025)/25
 dirty=true
}
// Seeking to the final sample can itself dispatch ended in Chromium.
video.onended=()=>{
 if(video.seeking||!video.ended)return
 playState(false)
 frame=rec.frames-1
 dirty=true
}
function loadLens(i,shouldPlay){
 const token=++mediaToken
 pause();loaded=false
 const cam=rec.cameras[i]
 lens=registered(i)
 mode='source';transition=null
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
  // Compile the actual materials while the first recorded frame is visible.
  if(!rec.warmed){
   rec.warmed=true
   requestAnimationFrame(()=>{
    updateScene()
    arena.setVantage(camera.position)
    renderer.render(scene,camera)
   })
  }
 }
 video.onerror=()=>{$('loading').hidden=false;$('loading').textContent='This browser could not decode the embedded H.264 video.'}
 video.src=videoURL
 video.load()
 dirty=true
}
function selectRecording(i){
 idx=i;rec=records[i];person=0
 setupWorld()
 frame=i===0?195:178
 $('time').max=rec.frames-1;$('end').textContent=(rec.frames/25).toFixed(2)
 $('person').replaceChildren(...rec.numbers.map((n,j)=>new Option((j<5?'White':'Navy')+' #'+n,j)))
 $('source').replaceChildren(...rec.cameras.map((c,j)=>new Option('Camera '+String(c.id).padStart(2,'0'),j)))
 $('moment').replaceChildren(new Option('Highlights',''),...moments[i].map(([n,s],j)=>new Option(s,j)))
 $('ticks').replaceChildren(...moments[i].slice(1).map(([n])=>{const el=document.createElement('i');el.style.left=100*n/(rec.frames-1)+'%';return el}))
 setMix(0);loadLens(0,false)
}
$('clip').onchange=e=>selectRecording(+e.target.value)
$('source').onchange=e=>{if(mode!=='source')setMix(0);loadLens(+e.target.value,playing)}
$('person').onchange=e=>{person=+e.target.value;changeMode(isPlayer()?mode:'follow')}
$('moment').onchange=e=>{
 if(!e.target.value)return
 const [n,,j]=moments[idx][+e.target.value]
 pause();seek(n);person=j;$('person').value=j
 yaw=pitch=0;zoom=1;e.target.value=''
}
$('time').onpointerdown=()=>{resume=playing;pause()}
$('time').oninput=e=>{pause();seek(+e.target.value)}
$('time').onchange=()=>{if(resume)play();resume=false}
$('speed').onchange=e=>video.playbackRate=+e.target.value
$('blend').oninput=e=>blendTo(+e.target.value,false)
$('original').onclick=()=>blendTo(0,true)
$('model').onclick=()=>blendTo(100,true)
for(const id of ['wide','follow','pov'])$(id).onclick=()=>changeMode(id)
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
 if(mode!=='free'){
  const was=opacity
  changeMode('free',false)
  if(was>0)transition={start:snapshot(),opacity:was,at:performance.now(),duration:260}
 }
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
  orbit.sph.theta-=dx*k
  orbit.sph.phi=clamp(orbit.sph.phi-dy*k,.008,Math.PI-.025)
  orbit.residual.slerp(new Q(),Math.min(1,Math.hypot(dx,dy)*.016))
 }
 dirty=true
}
function dolly(factor){
 if(isPlayer())zoom=clamp(zoom*factor,.42,1.65)
 else{
  enterFree()
  orbit.sph.radius=clamp(orbit.sph.radius*factor,.3,80)
  orbit.residual.slerp(new Q(),Math.min(1,Math.abs(Math.log(factor))*2))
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
let last=performance.now()
function draw(now){
 if(playing&&!video.seeking&&video.readyState>=2){
  frame=clamp(video.currentTime*25,0,rec.frames-1);dirty=true
 }
 if(keys.size&&mode==='free')fly(Math.min(64,now-last))
 last=now
 if(dirty||transition){
  dirty=false
  updateScene()
  updateCamera(now)
  for(const model of players){
   const distance=camera.position.distanceTo(model.head.position)
   model.head.visible=distance>.30
   model.group.visible=distance>.29
  }
  arena.setVantage(camera.position)
  if(opacity<.999)renderer.render(scene,camera)
  label()
 }
 requestAnimationFrame(draw)
}
selectRecording(0)
requestAnimationFrame(draw)
