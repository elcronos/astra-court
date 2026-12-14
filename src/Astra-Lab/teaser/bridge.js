 const comp=document.createElement('canvas')
 comp.width=1440;comp.height=1080
 const ctx=comp.getContext('2d',{alpha:false})
 const waitUntil=async fn=>{
   const deadline=performance.now()+8000
   while(!fn()){
     if(performance.now()>deadline)throw Error('decoder timed out '+film.currentTime+' '+n+' '+film.readyState)
     await new Promise(r=>setTimeout(r,9))
   }
 }
 window.renderCapture=async state=>{
  const {i}=state
  quality();clearTimeout(detailTimer)
  n=state.n;mode=state.mode;mix=state.mix;who=state.who;layer=state.layer;hands=state.hands
  if(layer==='rigged'){await loadModel(0).ready;if(hands)pickHand()}
  offset=framing();offset.yaw=state.yaw;offset.pitch=state.pitch;offset.zoom=state.zoom
  if(mode===4)offset.yaw=base().yaw+.38*(state.i-250)/48
  if(mix<1){
    if(film.readyState<1){filmStarted=true;film.preload='auto';film.load();await waitUntil(()=>film.readyState>=1)}
    const t=(n+.18)/25
    if(Math.abs(film.currentTime-t)>.015){film.currentTime=t;await waitUntil(()=>!film.seeking&&film.readyState>=2&&Math.abs(film.currentTime-t)<.025)}
  }
  if(i===0){await waitUntil(()=>film.readyState>=2&&!film.seeking);await new Promise(r=>setTimeout(r,220))}
  if(mix>0){
    if(n!==stream.frame){
      await stream.request(n)
      if(!stream.show(n))throw Error('Missing mesh')
      ball.position.copy(rig.ball(n));ball.rotation.set(1.24,n*.27,2.7)
      arena.update(n/25);optics.invalidate()
    }
    await stream.sharpen(n,who)
    await waitUntil(()=>stream.detailed)
  }
  draw()
  if(mix===0){
    const position=film.style.objectPosition.split(' ').map(parseFloat); if(position.length===1)position.push(50)
    const w=film.videoWidth,h=film.videoHeight,scale=Math.max(comp.width/w,comp.height/h)
    if(i<4)console.log('capture',i,w,h,film.currentTime,position.join(','));ctx.drawImage(film,(comp.width-scale*w)*position[0]/100,(comp.height-scale*h)*position[1]/100,w*scale,h*scale)
  }else {
    const backdrop=ctx.createRadialGradient(720,472,15,720,472,853)
    backdrop.addColorStop(0,'#3c596f')
    backdrop.addColorStop(.6,'#1b3144')
    backdrop.addColorStop(1,'#0a1522')
    ctx.fillStyle=backdrop
    ctx.fillRect(0,0,1440,1080)
    ctx.drawImage(canvas,0,0,1440,1080)
  }
  const green='#79f4d0',white='#f8fcff',tone='#09131d'
  const cubic=(a,b)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(i-a)/(b-a))))
  const fade=cubic(502,521)
  const scrim=ctx.createLinearGradient(0,0,0,1080)
  scrim.addColorStop(0,'#071322b5');scrim.addColorStop(.17,'#07132200');scrim.addColorStop(.75,'#07132200');scrim.addColorStop(1,'#071322df')
  ctx.fillStyle=scrim;ctx.fillRect(0,0,1440,1080)
  function label(t,x,y,font,color=white,align='left'){
    ctx.textAlign=align;ctx.fillStyle=color;ctx.font=font;ctx.fillText(t,x,y)
  }
  function mark(x,y,s){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s)
    ctx.fillStyle=green;ctx.fill(new Path2D('M0 23 10 1h7L7 23zm11 0L21 1h7L18 23zm11 0L32 1h7L29 23z'))
    label('ASTRA',49,24,'italic 1000 32px Arial')
    label('R E P L A Y   L A B',176,22,'bold 17px Menlo','#d8e5ef')
    ctx.restore()
  }
  ctx.globalAlpha=1-fade
  mark(54,53,1.23)
  const playing=i<50||i>=441&&i<502
  const name=i<50?'Game footage':i<65?'Freeze the play':i<115?'Enter 3D':i<171?'Orbit the play':i<216?'Above the court':i<269?'White #9  ·  Estimated POV':i<338?'Articulated model':i<396?'Estimated grip':i<438?'Camera coverage':i<494?'Back in motion':'Game footage'
  label(name,54,1001,'bold 47px Arial')
  label((n/25).toFixed(2).padStart(5,'0')+' s',1383,82,'bold 30px Menlo',white,'right')
  ctx.fillStyle=green
  if(playing)ctx.fill(new Path2D('M1216 58 1237 70 1216 82Z'))
  else {ctx.fillRect(1218,58,6,23);ctx.fillRect(1230,58,6,23)}
  if(layer==='coverage'){
    label('Sparse',918,999,'bold 27px Arial','#FF9B75')
    const grad=ctx.createLinearGradient(1033,0,1250,0)
    grad.addColorStop(0,'#f55132');grad.addColorStop(.5,'#ffc33d');grad.addColorStop(1,'#47efb3')
    ctx.fillStyle=grad;ctx.fillRect(1033,982,217,10)
    label('Strong',1384,999,'bold 27px Arial',green,'right')
  }else{
  label('VIDEO',947,995,'bold 24px Menlo',mix===0?green:white)
  label('3D',1385,995,'bold 24px Menlo',mix===1?green:white,'right')
  ctx.lineCap='round';ctx.lineWidth=7;ctx.beginPath();ctx.strokeStyle='#d5e5ee90';ctx.moveTo(1045,987);ctx.lineTo(1324,987);ctx.stroke()
  ctx.beginPath();ctx.strokeStyle=green;ctx.moveTo(1045,987);ctx.lineTo(1045+279*mix,987);ctx.stroke()
  ctx.fillStyle=green;ctx.beginPath();ctx.arc(1045+279*mix,987,13,0,Math.PI*2);ctx.fill()
  }
  ctx.globalAlpha=fade
  ctx.fillStyle='rgba(5,15,24,.94)';ctx.fillRect(0,0,1440,1080)
  mark(369,329,2.08)
  label('Explore the replay',720,541,'bold 81px Arial',white,'center')
  label('elcronos.github.io/astra-court/lab/',720,631,'bold 40px Menlo',green,'center')
  label('Adapted from AVS-VRU Basketball · Long360 · Wu et al. · CC BY 4.0',720,980,'28px Arial','#c4d1da','center')
  ctx.globalAlpha=1
  return comp.toDataURL('image/jpeg',.969).split(',')[1]
 }
