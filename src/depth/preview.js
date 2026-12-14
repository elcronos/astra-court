// Render a separate flat preview using exactly the viewer's 3D assets and pose tracks.
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
const W=1280,H=720,accent='#74f6ca'
canvas.width=W;canvas.height=H
const towards=(a,b,f)=>a+(b-a)*f
const stepAt=(t,a,b)=>ease(unit(t,a,b))
function overlay(t,title,amount){
 ctx.globalAlpha=1
 const grad=ctx.createLinearGradient(0,0,0,H)
 for(const [f,a] of [[0,.63],[.24,0],[.7,0],[1,.8]])grad.addColorStop(f,'rgba(3,10,21,'+a+')')
 ctx.fillStyle=grad;ctx.fillRect(0,0,W,H)
 ctx.textAlign='left'
 ctx.fillStyle=accent
 for(let j=0;j<3;j++){const x=43+11*j;ctx.beginPath();ctx.moveTo(x,61);ctx.lineTo(x+10,37);ctx.lineTo(x+17,37);ctx.lineTo(x+7,61);ctx.fill()}
 ctx.fillStyle='white';ctx.font='italic 900 31px Arial';ctx.fillText('ASTRA',93,60)
 ctx.font='bold 18px Menlo';ctx.fillStyle='#ddedef';ctx.fillText('R E P L A Y',212,59)
 ctx.font='bold 18px Menlo';ctx.fillStyle=accent;ctx.textAlign='right'
 ctx.fillText((frame/25).toFixed(2).padStart(5,'0')+' s   /   28.00 s',W-45,58)
 ctx.textAlign='left';ctx.font='bold 33px Arial';ctx.fillStyle='white'
 ctx.fillText(title,46,H-62)
 ctx.font='bold 17px Menlo'
 if(t<4.85||t>19.5){
  ctx.fillStyle='white';ctx.fillText('VIDEO',W-389,H-64);ctx.fillText('3D',W-74,H-64)
  ctx.fillStyle='#819099';ctx.fillRect(W-316,H-72,220,4)
  ctx.fillStyle=accent;ctx.fillRect(W-316,H-72,220*amount,4)
  ctx.beginPath();ctx.arc(W-316+220*amount,H-70,9,0,2*Math.PI);ctx.fill()
 }else{
  ctx.fillStyle=accent;ctx.textAlign='right'
  ctx.fillText(t<9.9?'FROZEN AT RELEASE':t<14.6?'ESTIMATED POV':'3D REPLAY',W-45,H-65)
 }
 ctx.fillStyle='#ffffff60';ctx.fillRect(46,H-35,W-92,3)
 ctx.fillStyle=accent;ctx.fillRect(46,H-35,(W-92)*frame/700,3)
 if(t>21){
  ctx.globalAlpha=stepAt(t,21,21.6)
  ctx.fillStyle='#06111deb';ctx.fillRect(0,0,W,H)
  ctx.fillStyle=accent;ctx.textAlign='center';ctx.font='bold 23px Menlo'
  ctx.fillText('A S T R A    /    R E P L A Y',W/2,265)
  ctx.fillStyle='white';ctx.font='bold 68px Arial'
  ctx.fillText('One play. Ten perspectives.',W/2,366)
  ctx.fillStyle='#bbc9d5';ctx.font='23px Arial'
  ctx.fillText('Interactive 3D reconstruction from 12 synchronized cameras',W/2,433)
  ctx.font='17px Arial';ctx.fillText('Research preview   ·   AVS-VRU Basketball, Wu et al.   ·   Adapted footage, CC BY 4.0',W/2,657)
  ctx.globalAlpha=1
 }
}
window.paintFrame=async function(i){
 const t=i/25
 let f=195,title='Pause at release',amount=1
 mode='source';person=0
 if(t<3.6){f=105+i;title='Freeze the play';amount=0}
 else if(t<4.8){amount=stepAt(t,3.6,4.8);title='From video to 3D'}
 else if(t<9.9)title='Move around the shot'
 else if(t<12.6){person=0;mode='pov';f=195+unit(t,9.9,12.6)*29;title='Shooter   /   White #9'}
 else if(t<14.6){person=7;mode='pov';f=173+unit(t,12.6,14.6)*24;title='Defender   /   Navy #20'}
 else if(t<17.8){f=197+unit(t,14.6,17.8)*23;title='Track the flight'}
 else{f=220+Math.max(0,t-19.55)*25;title=t<19.5?'Find the opposite angle':'Back to the recording';amount=1-stepAt(t,19.55,20.85)}
 if(t>=19.56&&+$('source').value===0){
  $('source').value=1;loadLens(1,false)
  await new Promise(resolve=>{const tick=()=>loaded&&video.readyState>=2?resolve():requestAnimationFrame(tick);tick()})
 }
 frame=f;updateScene()
 if(amount<1&&t<21.6){
  const target=(Math.round(f)+.02)/25
  if(Math.abs(video.currentTime-target)>.003||video.seeking){
   await new Promise(resolve=>{video.onseeked=()=>resolve();video.currentTime=target})
  }
 }
 let cam=lens
 if(t>=4.8&&t<9.9){
  const u=stepAt(t,4.8,9.9)
  const target=new V(4.6,1.95,26.27)
  const offset=lens.p.clone().sub(target)
  const angle=towards(Math.atan2(offset.x,offset.z),1.50,u*u)
  const d=offset.length()*(4.82/offset.length())**u
  const elev=towards(Math.asin(offset.y/offset.length()),.02,u)+.13*Math.sin(Math.PI*u)
  const pos=new V().setFromSpherical(new THREE.Spherical(d,Math.PI/2-elev,angle)).add(target)
  const aim=lens.p.clone().addScaledVector(direction(lens.q),offset.length()).lerp(target,stepAt(u,0,.65))
  cam=view(pos,aim,towards(lens.fov,43,u))
  cam.q=lens.q.clone().slerp(cam.q,stepAt(t,4.8,5.6))
 }else if(mode==='pov')cam=playerPose()
 else if(t>=14.6&&t<19.55){
  const u=unit(t,14.6,17.8),v=stepAt(t,17.8,19.55)
  const target=ball.position.clone().lerp(new V(2.6,2.7,26.35),.38)
  const pos=new V(6-8*u,3.25+2.4*u,19.3+u*1.45)
  const out=registered(1)
  cam=view(pos,target,45)
  const drift=out.p.clone().addScaledVector(direction(out.q),out.p.distanceTo(new V(0,1,14)))
  pos.lerp(out.p,v)
  const aim=target.lerp(drift,v)
  cam=view(pos,aim,towards(45,out.fov,v))
  cam.q.slerp(out.q,stepAt(v,.85,1))
 }
 if(amount>0){
  applyPose(cam)
  for(const model of players)model.group.visible=camera.position.distanceTo(model.head.position)>.29
  arena.setVantage(camera.position)
  renderer.setSize(W,H,false)
  renderer.render(scene,camera)
  ctx.drawImage(renderer.domElement,0,0,W,H)
 }
 if(amount<1){ctx.globalAlpha=1-amount;ctx.drawImage(video,0,0,W,H)}
 overlay(t,title,amount)
 return canvas.toDataURL('image/jpeg',.95).split(',')[1]
}
