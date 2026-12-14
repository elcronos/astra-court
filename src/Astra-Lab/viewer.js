import * as T from 'three'
import comparisons from './comparisons.json'
import {makeAthlete, playerData, faceDirection} from './player.js'
const $=id=>document.getElementById(id)
const V=T.Vector3, clamp=T.MathUtils.clamp
const canvas=$('view'), query=new URL(location.href).searchParams
const loader=new T.TextureLoader()
$('retry').onclick=()=>location.reload()
function error(e){
 console.error(e)
 $('status').hidden=false
 $('message').textContent=e.message.includes('WebGL')?'3D needs WebGL 2. Open this page in Safari or Chrome.':'The court could not load. Check your connection and try again.'
 $('retry').hidden=false;$('fallback').hidden=false
 document.querySelector('.loader').hidden=true
}
async function get(path,kind){
 const response=await fetch('data/'+path)
 if(!response.ok)throw Error(path+' '+response.status)
 return response[kind]()
}
async function texture(name,photo=false){
 const tex=await loader.loadAsync('data/'+name+'.webp')
 if(photo){
   tex.flipY=false;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 }else{tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4}
 return tex
}
function rosterButton(number,k,onClick){
 const b=document.createElement('button')
 b.innerHTML='<svg viewBox="0 0 36 36"><path d="M8 4l6-2.1Q18 9 22 1.9L28 4q-2 6 3 10l-1 18H6L5 14Q10 10 8 4Z"/></svg><b>'+number+'</b>'
 b.setAttribute('aria-label',(k<5?'White':'Navy')+' #'+number)
 b.onclick=onClick
 $(k<5?'white':'navy').appendChild(b)
 return b
}
function studio(scene){
 const group=new T.Group()
 const shadow=new T.Mesh(new T.PlaneGeometry(4,4),new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 st;
   void main(){
    vec2 xy=st-.5;
    float r=length(xy);
    float shadow=.68*exp(-r*r*52.);
    float ring=(1.-smoothstep(.0005,.0018,abs(r-.29)))*.37+(1.-smoothstep(.0003,.0016,abs(r-.303)))*.12;
    gl_FragColor=vec4(mix(vec3(.008,.016,.028),vec3(.54,.76,.8),step(.005,ring)),shadow+ring);
   }`
 }))
 shadow.rotation.x=-Math.PI/2
 group.add(shadow);scene.add(group)
 return group
}
async function start(){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.035,170)
 const sun=new T.DirectionalLight(0xffffff,1.65)
 sun.position.set(4,18,6)
 scene.add(new T.HemisphereLight(0xf9fcff,0xcbb7ae,1.63),sun)
 const world=new T.Group(),stage=studio(scene)
 scene.add(world)
 const {stations,numbers,moments}=await get('scene.json','json')
 const {models,decode}=volumes(T,scene,stations)
 const data=await playerData()
 const updateAtlas=models.map((model,k)=>registerFusion(T,model.material,k))
 const athletes=Array(10).fill(null)
 const layers=['capture','fusion','rigged','fitted','coverage']
 let layer=layers.includes(query.get('layer'))?query.get('layer'):'capture'
 const articulated=name=>name==='rigged'||name==='fitted'
 const usingFit=()=>layer==='fitted'&&data.fitReady
 let fitError=false,fitLoading=false
 let hands=query.get('hands')==='1',handIndex=9
 const studioLight=new T.DirectionalLight(0xe4efff,.79)
 studioLight.position.set(-4,5,-2)
 scene.add(studioLight)

 const ball=createBall(T,world)
 const studioBall=ball.clone();stage.add(studioBall)
 const maps={},assets=['floor','basketPrint','gallery0','gallery1','gallery2','gallery3']
 const prepareWorld=Promise.all(assets.map(async name=>maps[name+'.jpg']=await texture(name))).then(()=>capturedCourt(T,world,maps,models,ball,renderer))
 const film=$('film'),main=document.querySelector('main')
 const optics=createLens(T,renderer,film),out=new T.PerspectiveCamera()
 const rig=cameraRig(await get('tracks.bin','arrayBuffer'),stations)
 const nativeCapable=renderer.capabilities.maxTextureSize>=3072
 let native=query.get('detail')!=='standard'&&nativeCapable
 const stream=createStream(T,models,decode,moments,()=>{optics.invalidate();redraw()},native)
 const number=(name,otherwise,min,max)=>{
   const q=query.get(name)
   return q&&Number.isFinite(Number(q))?clamp(Number(q),min,max):otherwise
 }
 const id=numbers.indexOf(Number(query.get('player')))
 const requested=views.map(v=>v.toLowerCase()).indexOf(query.get('view'))
 let who=Math.max(0,id),mode=requested<0?(id<0?0:2):requested
 let n=Math.round(number('t',6.8,0,27.96)*25),mix=number('mix',query.get('view')==='video'?0:100,0,100)/100
 if(hands){mode=2;if(!articulated(layer))layer='rigged';mix=1}
 if(layer==='coverage')mix=1
 let offset=framing()
 offset.yaw=number('yaw',null,-100,100);offset.pitch=number('pitch',null,-1.54,1.57)
 offset.zoom=number('zoom',1,.14,60)
 const pan=(query.get('pan')||'').split(',').map(Number)
 if(pan.length===3&&pan.every(Number.isFinite))offset.pan.fromArray(pan).clampLength(0,18)
 let playing=false,rate=1,clock=n,arena,drawPending=false,dirty=true,last=0
 let tour=0,flight=null,nextTour=0,stopAt=699,grab=false,debounce,fetching=-1
 let tourCamera=null,fadeWearer=false
 let busyTimer,filmStarted=false,seekFilm=true,detailTimer,small=false,lastWarm=-1
 window.addEventListener('fusionready',()=>{optics.invalidate();redraw()})
 const buttons=numbers.map((num,k)=>rosterButton(num,k,()=>selectPlayer(k)))
 const selected=()=>(who<5?'White':'Navy')+' #'+numbers[who]
 const label=()=>mix===0?'Video':mix<.999?'Video · '+Math.round(100*mix)+'% 3D':mode===0?'Courtside':mode===1?'Overhead':mode===2?selected():(mode===3?'Follow · ':'Est. POV · ')+selected()
 // Studio playback only needs the skeleton. Skip the surface stream here.
 const fitStudio=()=>layer==='fitted'&&mode===2&&mix===1
 let poses=[],posed=-1,posedFit=false
 function landmarks(){
   const fixed=usingFit()
   if(posed!==n||posedFit!==fixed){
     posed=n;posedFit=fixed
     poses=Array.from({length:10},(_,i)=>data.pose(n,i,fixed))
   }
   return poses
 }
 function gaze(){
   const direction=new V()
   let agree=0,weight=0
   for(let i=-3;i<=3;i++){
     const m=clamp(n+i,0,699),p=data.pose(m,who),dv=faceDirection(p)
     const ears=p[3].distanceTo(p[4])
     const w=(4-Math.abs(i))*clamp(data.support[m*10+who]/8,.1,1)*clamp(1-Math.abs(ears-.148)/.10,0,1)
     direction.addScaledVector(dv,w);weight+=w
   }
   agree=weight?direction.length()/weight:0
   return {dir:direction.normalize(),weight:clamp(weight/11,0,1)*clamp((agree-.57)/.4,0,1)}
 }
 function base(){
   const q=rig.pose(n,mode,who,camera.aspect),p=landmarks()[who]
   if(mode===4){
     const estimate=gaze()
     const dir=new V().setFromSphericalCoords(1,Math.PI/2-q.pitch,q.yaw)
     dir.lerp(estimate.dir,.91*estimate.weight).normalize()
     q.yaw=Math.atan2(dir.x,dir.z);q.pitch=clamp(Math.asin(dir.y),-.6,.48)
   }
   if(mode===2&&hands){
     const w=p[handIndex],b=rig.ball(n),dist=b.distanceTo(w)
     q.aim=dist<.34?w.clone().lerp(b,.5):w.clone().lerp(p[handIndex-2],-.25)
     const f=p[5].clone().sub(p[6]).cross(new V(0,1,0)).normalize()
     q.yaw=Math.atan2(f.x,f.z)+(handIndex===9?2.12:-2.12);q.pitch=.055
     q.fov=31;q.radius=Math.max(.62,.65/camera.aspect)/(2*Math.tan(q.fov*Math.PI/360))
   }else if(mode===2&&articulated(layer)){
     // Use the same original camera for matched Rigged and Fitted comparisons.
     const recorded=data.pose(n,who)
     const f=recorded[5].clone().sub(recorded[6]).cross(new V(0,1,0)).normalize()
     q.yaw=Math.atan2(f.x,f.z)+.24;q.pitch=.075
     q.aim.y=Math.max(.87,(p[3].y+.15)*.52)
     q.radius=Math.max(2.33,1.61/camera.aspect)/(2*Math.tan(q.fov*Math.PI/360))
   }
   return q
 }
 function pickHand(){
   const p=landmarks()[who],b=rig.ball(n)
   handIndex=p[9].distanceTo(b)<=p[10].distanceTo(b)?9:10
 }
 if(hands)pickHand()
 function loadModel(k){
   if(!athletes[k]){
     const a=athletes[k]=makeAthlete(data,k,scene)
     a.ready.then(()=>{optics.invalidate();redraw()}).catch(error)
   }
   return athletes[k]
 }
 function prepareLayer(solo){
   const current=landmarks(),fixed=usingFit(),useRig=articulated(layer)
   for(let k=0;k<10;k++){
     const visible=solo?k===who:(!(mode===4||fadeWearer)||k!==who)
     const fine=fixed&&solo&&visible
     if(athletes[k]?.detailed&&!fine){
       athletes[k].setDetail(false)
       athletes[k].frame=-1
     }
     const model=models[k]
     model.visible=visible&&!useRig
     model.userData.reflect=visible
     model.material.uniforms.coverage.value=layer==='coverage'?1:0
     if(!useRig)updateAtlas[k](layer==='fusion'?current[k]:null)
     if(useRig&&visible){
       const a=loadModel(k)
       if(fine&&!a.detailed){
         a.setDetail(true)
         a.ready.then(redraw).catch(error)
         a.frame=-1
       }
       if(a.frame!==n||a.fixed!==fixed){
         a.update(current[k],rig.ball(n),fixed)
         a.frame=n;a.fixed=fixed
       }
       a.group.visible=true
     }else if(athletes[k])athletes[k].group.visible=false
   }
   const b=rig.ball(n)
   studioBall.position.copy(b).sub(rig.hips(n,who).setY(0))
   studioBall.rotation.copy(ball.rotation)
   studioBall.visible=solo&&Math.min(b.distanceTo(current[who][9]),b.distanceTo(current[who][10]))<.56
   studioLight.visible=useRig
   // Fitted surfaces need a softer fill than the pre-lit camera textures.
   sun.intensity=useRig?1.32:1.65
   const text=$('evidence')
   let caption=''
   if(layer==='coverage')caption=stream.detailed?'<span>Sparse</span><i></i><span>Strong</span>':'Loading surface observations…'
   else if(layer==='fitted'&&!fixed)caption='Loading fitted poses…'
   else if(layer==='rigged'&&fitError)caption='Fit unavailable · showing original rig'
   else if(hands)caption=(handIndex===9?'Left':'Right')+' hand · estimated fingers'
   else if(layer==='rigged')caption='Original rig · estimated anatomy'
   else if(fixed)caption=solo?'<strong>Fitted</strong> Fixed limb lengths · detailed kit':'Fixed limb lengths · estimated anatomy'

   else if(layer==='fusion')caption='Texture fusion · multiple times'
   // Pose support describes sampled tracking, never inferred gaze. Do not
   // present the ordinary stream's interpolated counts as direct evidence.
   if(fixed&&!playing&&mode>=2&&!hands){
     const count=data.observations(n,who)
     caption=count?'<strong>'+count+'/12 views</strong> Fitted pose':'<strong>Fitted</strong> Interpolated pose'
   }
   if(mode===4){
     const count=data.support[n*10+who],quality=gaze().weight
     const context=fixed?caption:(layer==='coverage'?caption+' · ':'')+'<strong>'+count+'/12 views</strong>'
     caption=context+' · '+(quality>.5?'Head direction':'Fallback direction')
   }
   const toggle=$('detailSwitch')
   toggle.hidden=!(layer==='capture'&&nativeCapable&&(n===367||n===667)&&stream.detailed&&!playing&&mode!==4&&mix===1)
   if(!toggle.hidden){
     press(toggle,stream.nativeDetail)
     toggle.textContent=stream.nativeDetail?'Native detail · On':'Native detail · Off'
   }
   if(text.innerHTML!==caption)text.innerHTML=caption
 }
 function sync(){
   if(layer==='fitted'&&!data.fitReady&&!fitLoading){
     fitError=false;fitLoading=true
     data.loadFit().then(()=>{
       if(layer==='fitted'&&hands)pickHand()
     }).catch(e=>{
       console.warn('Fitted poses unavailable',e)
       if(layer==='fitted'){layer='rigged';fitError=true}
     }).finally(()=>{
       fitLoading=false;optics.invalidate();sync();redraw()
     })
   }
   $('badge').textContent=label()
   for(const name of layers)press($(name),mix>0&&layer===name)
   press($('hands'),hands&&mode===2&&mix>0)
   $('hint').hidden=layer!=='capture'||mode===4
   range($('mix'),Math.round(mix*100),100)
   press($('original'),mix===0);press($('model'),mix===1)
   Array.from($('modes').children).forEach((b,k)=>press(b,mix>0&&mode===k))
   buttons.forEach((b,k)=>press(b,mix>0&&mode>=2&&who===k))
   $('play').classList.toggle('playing',playing)
   $('play').setAttribute('aria-label',playing?'Pause':'Play')
   $('tour').classList.toggle('active',!!tour)
   const tourText=tour?'End tour':'Play tour'
   $('tour').setAttribute('aria-label',tourText);$('tour').querySelector('span').textContent=tourText
   $('hint').textContent=mix===0?'Pause and drag the slider to enter 3D':
    (mode===4?'Drag to look':'Drag to orbit')+' · '+(matchMedia('(pointer:coarse)').matches?'Pinch':'Scroll')+' to zoom'
   $('speed').value=String(rate)
 }
 function timeUI(){
   range($('time'),n,699);$('clock').textContent=timeLabel(n)
   $('time').setAttribute('aria-valuetext',timeLabel(n)+' seconds')
 }
 function busy(on){
   if(!on){clearTimeout(busyTimer);busyTimer=null;$('busy').hidden=true}
   else if(!busyTimer)busyTimer=setTimeout(()=>{$('busy').hidden=false},250)
 }
 function schedule(){
   if(!drawPending){drawPending=true;requestAnimationFrame(tick)}
 }
 function redraw(){dirty=true;schedule()}
 function refreshDetail(){
   clearTimeout(detailTimer)
   if(playing||mix===0||grab||articulated(layer))return
   const frame=n
   detailTimer=setTimeout(()=>{
     if(!playing&&!grab&&n===frame&&mix>0)stream.sharpen(n,mode>=2?who:0)
   },n===170||n===475?0:115)
 }
 function loadFrame(){
   const target=n
   if(fetching===target)return
   fetching=target;busy(true)
   stream.request(target).then(()=>{
     if(fetching===target)fetching=-1
     if(n===target){last=0;redraw()}
   }).catch(e=>{
     if(fetching===target)fetching=-1
     if(n!==target||mix===0||fitStudio())return
     playing=false;cancelTour();sync();busy(false)
     console.warn('Loading interrupted',e)
     $('busy').hidden=false;$('busy').textContent='Connection interrupted · Tap to retry'
     $('busy').style.pointerEvents='auto'
     $('busy').onclick=()=>{$('busy').onclick=null;$('busy').textContent='Loading play…';$('busy').style.pointerEvents='none';redraw()}
   })
 }
 function quality(){
   const w=canvas.clientWidth,h=canvas.clientHeight
   if(!w||!h)return
   const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt((small?980000:2700000)/(w*h)))
   const x=Math.round(w*ratio),y=Math.round(h*ratio)
   if(canvas.width!==x||canvas.height!==y)renderer.setSize(x,y,false)
   camera.aspect=w/h
 }
 function draw(){
   const pivot=rig.pivot(n),asVideo=mix===0
   main.classList.toggle('video',asVideo)
   optics.cover(pivot,camera.aspect)
   if(asVideo){
     if(film.readyState>=2)busy(false)
   }else{
     const solo=mode===2&&mix===1
     world.visible=!solo;stage.visible=solo
     prepareLayer(solo)
     stage.position.copy(rig.hips(n,who)).setY(0)
     if(tourCamera){
       camera.position.copy(tourCamera.position);camera.quaternion.copy(tourCamera.quaternion)
       camera.fov=tourCamera.fov;camera.updateProjectionMatrix();camera.updateMatrixWorld()
     }else rig.apply(camera,base(),offset)
     if(mix<1){
       optics.camera(mix,camera,pivot,out)
       optics.render(scene,out,n,arena)
     }else{
       if(world.visible)arena.prepare(camera)
       renderer.setRenderTarget(null);renderer.setClearColor(0x09131d,solo?0:1)
       renderer.render(scene,camera)
     }
     busy(false)
   }
   $('status').hidden=true;dirty=false
 }
 async function openFilm(){
   filmStarted=true;busy(true)
   // When a static host ignores byte ranges, Chromium silently seeks to 0.
   // Reuse that complete response as a locally seekable media resource.
   try{
     const r=await fetch(film.src,{headers:{Range:'bytes=0-1'}})
     if(r.status===200)film.src=URL.createObjectURL(await r.blob())
   }catch{/* Give the native media loader a chance to recover. */}
   film.preload='auto';film.load()
 }
 function alignVideo(force=false){
   if(mix===1){if(!film.paused)film.pause();return}
   if(!filmStarted)openFilm()
   if(film.readyState===0)return
   const time=(n+.15)/25
   if(force||seekFilm||Math.abs(film.currentTime-time)>(playing?.105:.028)){
     if(Math.abs(film.currentTime-time)>.009)film.currentTime=time
     seekFilm=false
   }
   if(playing&&film.paused&&!film.ended){
     film.playbackRate=rate
     film.play().catch(e=>{
       if(e.name==='NotAllowedError'){pause();cancelTour();sync()}
     })
   }else if(!playing&&!film.paused)film.pause()
 }
 film.addEventListener('loadedmetadata',()=>{alignVideo(true);redraw()})
 for(const evt of ['seeked','loadeddata','canplay'])film.addEventListener(evt,()=>{if(mix<1)redraw()})
 film.addEventListener('ended',()=>{if(mix===0&&playing){setTime(stopAt);pause()}})
 film.addEventListener('error',()=>{
   if(mix<1){
     pause();cancelTour();mix=1;sync();redraw()
     $('hint').textContent='Video unavailable · 3D is ready';$('hint').classList.remove('hide')
   }
 })
 function setTime(frame){
   const value=clamp(Math.round(frame),0,699)
   if(value===n)return
   n=value;dirty=true;timeUI()
   if(hands){
     const p=landmarks()[who],b=rig.ball(n)
     if(!playing||p[handIndex].distanceTo(b)>p[19-handIndex].distanceTo(b)+.1)pickHand()
   }
 }
 let blocked=false
 function tick(now){
   drawPending=false
   if(!arena)return
   const dt=last?Math.min(150,now-last):0
   last=now
   if(flight)flight(now)
   if(playing&&!blocked){
     if(mix===0){
       if(film.readyState>=2&&!seekFilm&&!film.seeking)clock=Math.floor(film.currentTime*25+.005)
     }else clock+=dt*rate*.025
     setTime(Math.min(stopAt,Math.floor(clock)))
     if(n>=stopAt)pause()
   }
   if(fitStudio()){
     ball.rotation.set(1.24,n*.27,2.7)
   }else if(mix>0){
     const prior=stream.frame
     if(!stream.show(n)){
       blocked=true
       if(!film.paused)film.pause()
       if(!grab)loadFrame()
       return
     }
     if(n!==prior){
       ball.position.copy(rig.ball(n));ball.rotation.set(1.24,n*.27,2.7)
       arena.update(n/25);optics.invalidate();dirty=true
       if(!playing)refreshDetail()
     }
     if(playing&&lastWarm!==n){stream.warm(n);lastWarm=n}
   }
   blocked=false
   if(mix<1||!film.paused)alignVideo()
   const low=playing||!!flight||!!tour
   if(low!==small){small=low;quality();dirty=true}
   if(dirty)draw()
   if(playing||flight)schedule()
 }
 function pause(){
   playing=false;clock=n;film.pause();stopAt=699;if(hands)pickHand();sync();refreshDetail();redraw()
 }
 function play(end=699){
   if(layer==='coverage'){layer='capture';optics.invalidate()}
   if(n===699)setTime(0)
   playing=true;clock=n;last=0;stopAt=end;hideHint()
   alignVideo(true);sync();redraw()
 }
 function cancelTour(){
   tour=0;flight=null;tourCamera=null;fadeWearer=false;stopAt=699
 }
 function interrupt(){
   if(tour){cancelTour();pause()}
   flight=null;hideHint()
 }
 function hideHint(){$('hint').classList.add('hide')}
 function toggle(){
   if(tour){interrupt();return}
   interrupt();if(playing)pause();else play()
 }
 function seek(i){
   setTime(i);clock=n;last=0;seekFilm=true;blocked=false
   if(mix<1)alignVideo(true)
   refreshDetail();redraw()
 }
 function jump(i){
   interrupt();pause();offset=framing();seek(i)
 }
 function reset(){
   interrupt();offset=framing();redraw()
 }
 function setMode(i){
   interrupt();hands=false;mode=i;mix=1;offset=framing()
   sync();refreshDetail();redraw()
 }
 function selectPlayer(k){who=k;setMode(mode===3||mode===4?mode:2)}
 function chooseLayer(name){
   interrupt();pause();hands=false
   fitError=false
   const resetView=mode===2&&articulated(layer)!==articulated(name)||mix<1
   layer=name;mix=1;if(resetView)offset=framing();optics.invalidate();sync();refreshDetail();redraw()
 }
 for(const name of layers)$(name).onclick=()=>chooseLayer(name)
 $('hands').onclick=()=>{
   if(hands){hands=false;setMode(2);return}
   chooseLayer(layer==='fitted'?'fitted':'rigged');mode=2;offset=framing();hands=true;pickHand();sync();redraw()
 }
 function blend(value){
   if(value<1&&layer==='coverage'){layer='capture';optics.invalidate()}
   if(value<1)hands=false
   if(value<1&&mode===2){mode=0;offset=framing()}
   if(mix===1&&value<1)seekFilm=true
   mix=clamp(value,0,1)
   sync();redraw()
 }
 function glide(to){
   interrupt();pause()
   const from=mix
   if(from===to)return
   if(from===1){seekFilm=true;blend(.999);alignVideo(true)}
   let startTime=null
   flight=now=>{
     if(to===0&&filmStarted&&!film.error&&film.readyState<2)return
     if(startTime===null)startTime=now
     const t=clamp((now-startTime)/(1200*Math.abs(from-to)),0,1)
     blend(t===1?to:from+(to-from)*ease(t))
     if(t===1){flight=null;refreshDetail()}
   }
   schedule()
 }
 function shareState(){
   const url=new URL(location.pathname,location.origin),q=url.searchParams
   if(!native)q.set('detail','standard')
   q.set('layer',layer);if(hands)q.set('hands','1')
   q.set('t',timeLabel(n));q.set('view',mix===0?'video':views[mode].toLowerCase())
   if(mode>=2)q.set('player',numbers[who])
   if(mix>0&&mix<1)q.set('mix',(mix*100).toFixed(2))
   if(offset.yaw!==null)q.set('yaw',wrap(offset.yaw).toFixed(5))
   if(offset.pitch!==null)q.set('pitch',offset.pitch.toFixed(5))
   if(offset.zoom!==1)q.set('zoom',offset.zoom.toFixed(5))
   if(offset.pan.lengthSq()>.000001)q.set('pan',offset.pan.toArray().map(x=>x.toFixed(4)).join(','))
   return {url:url.href,label:'Astra Court · '+label()+' · '+timeLabel(n)+' s'}
 }
 function manipulate(){
   interrupt()
   if(mix!==1){pause();blend(1);refreshDetail()}
 }
 function scale(s){
   manipulate()
   const r=base().radius
   offset.zoom=clamp(offset.zoom*s,mode===4?.65:Math.max(.17,r/(mode===2?21:44)),mode===4?3:mode===2?5:r/.4)
   redraw()
 }
 function move(x,y){
   manipulate()
   const p=base()
   offset.yaw=wrap((offset.yaw??p.yaw)+(mode===4?x:-x))
   offset.pitch=clamp((offset.pitch??p.pitch)+y,mode===4?-1.44:mode===2?-.07:.006,1.5699)
   redraw()
 }
 function panCamera(x,y){
   if(mode===4)return
   manipulate()
   const p=base(),s=2*p.radius/offset.zoom*Math.tan(p.fov*Math.PI/360)/canvas.clientHeight
   offset.pan.addScaledVector(new V().setFromMatrixColumn(camera.matrixWorld,0),-s*x)
   offset.pan.addScaledVector(new V().setFromMatrixColumn(camera.matrixWorld,1),s*y)
   offset.pan.clampLength(0,mode===2?1.5:17)
   redraw()
 }
 function tap(point){
   if(tour||mix===0){toggle();return}
   if(mode<2&&mix===1&&stream.frame===n){
     const ray=new T.Raycaster()
     ray.setFromCamera(point,camera)
     const hit=ray.intersectObjects(models,false)[0]
     if(hit){selectPlayer(models.indexOf(hit.object));return}
   }
   toggle()
 }
 function expand(){
   const big=document.body.classList.toggle('big')
   $('expand').setAttribute('aria-label',big?'Restore layout':'Expand replay')
   $('expand').title=big?'Restore layout':'Expand replay'
   press($('expand'),big)
   $('expand').querySelector('path').setAttribute('d',big?'M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5':'M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5')
 }
 const step=d=>{interrupt();pause();seek(n+d)}
 gestures(canvas,{move,scale,pan:panCamera,reset,toggle,tap,step,expand})
 $('detailSwitch').onclick=async()=>{
   const button=$('detailSwitch')
   button.disabled=true
   native=!stream.nativeDetail
   try{await stream.setNative(native)}
   finally{button.disabled=false;redraw()}
 }
 // Share camera settings with the regression screenshots. Users can still
 // orbit and scrub from any of these starting views.
 for(const shot of comparisons){
   const button=document.createElement('button'),tag=document.createElement('b')
   tag.textContent=timeLabel(shot.frame)+' · '+(shot.layer==='capture'?'Capture':'Fitted')
   button.append(tag,shot.title)
   button.onclick=()=>{
     $('highlights').close()
     interrupt();pause();hands=false;fitError=false
     mix=1;layer=shot.layer;mode=layer==='fitted'?2:0;who=0
     offset=framing()
     offset.yaw=shot.yaw;offset.pitch=shot.pitch;offset.zoom=shot.zoom;offset.pan.fromArray(shot.pan)
     optics.invalidate();seek(shot.frame);sync()
   }
   $('comparisons').append(button)
 }
 dialogs(jump,()=>{interrupt();pause()},shareState)
 $('reset').onclick=reset;$('expand').onclick=expand
 $('play').onclick=toggle
 $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
 $('plus').onclick=()=>scale(1.25);$('minus').onclick=()=>scale(.8)
 $('original').onclick=()=>glide(0);$('model').onclick=()=>glide(1)
 Array.from($('modes').children).forEach((b,i)=>b.onclick=()=>setMode(i))
 $('mix').oninput=()=>{
   const value=Number($('mix').value)/100
   interrupt();pause();blend(value);refreshDetail()
 }
 $('speed').onchange=()=>{
   const value=Number($('speed').value)
   interrupt();film.playbackRate=rate=value;sync()
 }
 const finishSeek=()=>{clearTimeout(debounce);grab=false;seek(n)}
 $('time').oninput=()=>{
   const v=Number($('time').value)
   interrupt();pause();grab=true;seek(v)
   clearTimeout(debounce);debounce=setTimeout(finishSeek,105)
 }
 $('time').onchange=finishSeek
 document.addEventListener('visibilitychange',()=>{if(document.hidden){interrupt();pause()}})
 new ResizeObserver(()=>{quality();redraw()}).observe(canvas)
 canvas.addEventListener('webglcontextrestored',()=>{arena.update(n/25);redraw()})
 // A guided tour operates the real replay controls. Each stage yields to any user input.
 async function runTour(){
   if(tour){interrupt();return}
   pause();hideHint();offset=framing();hands=false;layer='capture';optics.invalidate()
   const token=tour=++nextTour
   const valid=()=>token===tour
   const wait=async test=>{
     while(valid()&&!test())await new Promise(resolve=>requestAnimationFrame(resolve))
     if(!valid())throw new Error('tour stopped')
   }
   async function animate(ms,update){
     let start
     await wait(()=>{
       if(blocked)return false
       const now=performance.now()
       start??=now
       const t=clamp((now-start)/ms,0,1)
       update(ease(t));redraw()
       return t===1
     })
   }
   // Curve through the empty space above the guard, ease through the
   // camera position, and hide the wearer only during final eye entry.
   async function descend(){
     const from=camera.clone()
     rig.apply(from,base(),offset)
     offset=framing();mode=4;who=0
     const into=from.clone()
     rig.apply(into,base(),offset)
     const rise=new V(0,1,0)
     const behind=new V(0,0,1).applyQuaternion(into.quaternion)
     behind.y=0;behind.normalize()
     const path=new T.CubicBezierCurve3(from.position.clone(),
       from.position.clone().lerp(into.position,.5).addScaledVector(rise,1.5),
       into.position.clone().addScaledVector(behind,1.52).addScaledVector(rise,.8),
       into.position.clone())
     mode=0;sync()
     tourCamera=from.clone()
     await animate(2700,t=>{
       path.getPoint(t,tourCamera.position)
       fadeWearer=tourCamera.position.distanceTo(into.position)<.52
       tourCamera.quaternion.slerpQuaternions(from.quaternion,into.quaternion,t)
       tourCamera.fov=T.MathUtils.lerp(from.fov,into.fov,t)
     })
     tourCamera=null;fadeWearer=false;mode=4;sync()
   }
   const run=async (to,speed)=>{
     rate=speed;play(to);await wait(()=>!playing)
   }
   try{
     mode=0;who=0;blend(0);seek(135)
     stream.request(170).catch(()=>{})
     await run(170,1)
     await wait(()=>film.readyState>=2&&!film.seeking)
     await stream.request(170)
     await wait(()=>true)
     await animate(2600,t=>blend(t))
     await animate(2300,t=>{offset.yaw=2.89+1.02*t;offset.pitch=.21+.24*t;offset.zoom=1-.2*t})
     stream.warm(170)
     await animate(1550,t=>{offset.pitch=.45+.8*t;offset.zoom=.8-.44*t})
     await descend()
     await animate(2050,t=>{offset.yaw=base().yaw+.33*Math.sin(2*Math.PI*t)})
     layer='rigged';mode=2;hands=true;offset=framing();pickHand();sync();redraw()
     await loadModel(0).ready
     if(!valid())return
     await animate(2100,t=>{offset.yaw=base().yaw+.28-.8*t;offset.pitch=.07+.33*t;offset.zoom=1+.13*t})
     const wrist=camera.clone();rig.apply(wrist,base(),offset)
     hands=false;offset=framing();sync()
     const whole=wrist.clone();rig.apply(whole,base(),offset)
     tourCamera=wrist.clone()
     await animate(1500,t=>{
       tourCamera.position.lerpVectors(wrist.position,whole.position,t)
       tourCamera.quaternion.slerpQuaternions(wrist.quaternion,whole.quaternion,t)
       tourCamera.fov=T.MathUtils.lerp(wrist.fov,whole.fov,t)
     })
     tourCamera=null
     await animate(1550,t=>{offset.yaw=base().yaw+.92*t})
     layer='capture';optics.invalidate()
     offset=framing();mode=0;who=0;sync()
     await run(195,.5)
     await animate(2100,t=>{offset.yaw=2.25+.79*t;offset.pitch=.39+.28*t;offset.zoom=1+.08*t})
     await run(224,.5)
     await animate(1900,t=>blend(1-t))
     await run(247,1)
     offset=framing();mode=0;sync()
   }catch(e){if(valid())console.warn(e)}
   finally{if(valid()){cancelTour();rate=1;pause()}}
 }
 $('tour').onclick=runTour
 // The local authoring harness supplies its own callback for static export.
 if(typeof globalThis.astraAuthor==='function')globalThis.astraAuthor({loadModel,data,rig,renderer,scene,models,base,stream,shareState})
 quality();timeUI();sync()
 const opening=mix>0&&!fitStudio()?stream.request(n):Promise.resolve()
 if(mix<1)alignVideo(true)
 arena=await prepareWorld
 await opening
 redraw()
 if(query.get('tour')==='1')runTour()
}
start().catch(error)
