/** Mobile regression for the actual local replay. Run node Astra-Lab/test-motion.cjs. */
const {webkit,devices}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
const assert=require('node:assert/strict')
const target=new URL(process.argv[2]||'http://127.0.0.1:54797/lab/')
assert(['localhost','127.0.0.1'].includes(target.hostname),'Use the local test server')
const mode=process.env.LAB_SUITE||'all'
const failures=[],warnings=[]
const say=(...a)=>console.log(new Date().toISOString().slice(11,19),...a)
async function test(browser,layer){
 const p=await browser.newPage({...devices['iPhone 13'],deviceScaleFactor:1})
 p.setDefaultTimeout(15000)
 const packets=new Set()
 p.on('pageerror',e=>{say('JS ERROR',e.stack);failures.push(e.message)})
 p.on('console',m=>{if(m.type()==='error'){say('Console error',m.text());failures.push(m.text())}if(m.type()==='warning'&&/error|shader|fail|texture|interrupted/.test(m.text()))warnings.push(m.text())})
 p.on('response',r=>{if(r.status()>=400)failures.push([r.url(),r.status()]);if(r.url().includes('/motion/'))packets.add(r.url())})
 await p.addInitScript(()=>{
   globalThis.astraAuthor=api=>{
     globalThis.__probe=api
     const previous=api.scene.onBeforeRender
     globalThis.__path=[]
     api.scene.onBeforeRender=function(renderer,scene,camera,...rest){
       if(!renderer.getRenderTarget()&&camera.isPerspectiveCamera&&document.getElementById('tour').classList.contains('active')){
         globalThis.__path.push({v:camera.position.toArray(),frame:Number(document.getElementById('time').value),name:document.getElementById('badge').textContent,stamp:performance.now()})
       }
       return previous.call(this,renderer,scene,camera,...rest)
     }
   }
   window.addEventListener('webglcontextlost',()=>globalThis.__lost=true,true)
 })
 const tap=selector=>p.locator('#'+selector).tap()
 const step=async direction=>{
   // Mobile hides the dedicated frame buttons; trigger the published step keys.
   if(await p.locator('#'+direction).isVisible())return tap(direction)
   await p.locator('#view').focus()
   await p.keyboard.press(direction==='prev'?',':'.')
 }
 const button=name=>p.getByRole('button',{name,exact:true}).tap()
 const time=()=>p.locator('#time').inputValue().then(Number)
 const set=async(id,n)=>p.locator('#'+id).evaluate((el,x)=>{el.value=x;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))},n)
 const wait=(fn,arg,timeout=18000)=>p.waitForFunction(fn,arg,{timeout})
 const state=()=>p.evaluate(()=>{
    const $=id=>document.getElementById(id)
    return {frame:+$('time').value,name:$('badge').textContent,layer:document.querySelector('#layers button[aria-pressed=true]')?.id,extra:$('evidence').innerText,hand:$('hands').getAttribute('aria-pressed')==='true',play:$('play').getAttribute('aria-label'),tour:$('tour').getAttribute('aria-label'),mix:+$('mix').value,spinner:!$('busy').hidden,lost:!!window.__lost}
 })
 const settle=async()=>{await p.waitForTimeout(320);await p.locator('#busy').waitFor({state:'hidden'});assert(!(await state()).lost)}
 const playTo=async frame=>{await wait(f=>+document.getElementById('time').value>=f,frame,75000)}
 const paused=async()=>{const before=await time();await p.waitForTimeout(260);assert.equal(await time(),before,'Pause drift')}
 try{
   const url=new URL(target)
   url.searchParams.set('t','0')
   url.searchParams.set('layer',layer)
   await p.goto(url.href,{waitUntil:'domcontentloaded'})
   await p.locator('#status').waitFor({state:'hidden'})
   assert.equal(await p.evaluate(()=>innerWidth),390)
   assert.equal(await p.evaluate(()=>document.body.scrollWidth),390)
   const init=await state();assert.equal(init.frame,0)
   say('READY',layer,init.name)
   if(mode==='all'||mode===layer){
     assert.equal(init.layer,layer)
     await step('prev');assert.equal(await time(),0)
     await step('next');assert.equal(await time(),1);await step('prev')
     await p.locator('#speed').selectOption('1.5')
     // Independently check the live scene, including frame changes when the
     // on-screen clock is moving. A brief packet wait may leave a previous
     // model in place, so compare joints to the model’s own committed pose.
     const start=Date.now()
     const signatures=new Set()
     await tap('play')
     await playTo(48)
     await tap('play')
     await paused()
     say(layer,'paused at',await time())
     await tap('play')
     for(const n of [170,350,475,600,699]){
       await playTo(n)
       const s=await state()
       say(layer,'passed',n,'actual',s.frame,'packets',packets.size,'elapsed',(Date.now()-start)/1000)
       assert.equal(s.layer,layer)
       assert(!s.lost)
       const scan=await p.evaluate(kind=>{
         const a=globalThis.__probe
         if(!a)return null
         if(kind==='capture'){
           const centres=a.models.filter(x=>x.visible).map(m=>m.position.toArray())
           return {valid:centres.flat().every(Number.isFinite),count:centres.length,signature:centres.flat().join(',')}
         }
         const athletes=Array.from({length:10},(_,i)=>a.loadModel(i))
         const frame=athletes[0].frame
         let worst=0,adjusted=0
         const valid=athletes.every((m,i)=>{
           if(!m.group.visible||m.frame!==frame)return false
           if(kind==='fitted'&&(!m.fixed||m.detailed))return false
           const pose=a.data.pose(frame,i,kind==='fitted')
           for(const [id,key] of [[9,'hand.L'],[10,'hand.R']]){
             const hand=m.bones[key].getWorldPosition(pose[id].clone())
             const ball=a.rig.ball(frame),raw=pose[id].distanceTo(ball),fitted=hand.distanceTo(ball)
             // A wrist inside the ball is pushed to the sphere's exterior.
             // Beyond the contact zone it must stay on the tracked landmark.
             if(kind==='fitted'||raw>=.194)worst=Math.max(worst,hand.distanceTo(pose[id]))
             else{
               if(fitted<.1739||fitted>.195)return false
               adjusted++
             }
           }
           return Object.values(m.bones).every(b=>b.matrixWorld.elements.every(Number.isFinite))
         })
         return {valid:valid&&worst<.005,count:athletes.length,signature:String(frame),worst,adjusted}
       },layer)
       assert(scan&&scan.valid&&scan.count===10,'Visible people or hand tracking failed '+JSON.stringify(scan))
       signatures.add(scan.signature)
     }
     assert.equal(signatures.size,5,'3D scene froze at a sampled point')
     await settle()
     assert.equal((await state()).play,'Play')
     assert.equal(await p.locator('#clock').textContent(),'27.96')
     assert.equal(packets.size,70)
     await step('next');assert.equal(await time(),699)
     await step('prev');assert.equal(await time(),698)
     await step('next');assert.equal(await time(),699)
     await tap('play')
     await wait(()=>+document.getElementById('time').value<100&&+document.getElementById('time').value>4)
     await tap('play');await paused()
     say('PASS timeline',layer,packets.size)
   }
   if((mode==='all'&&layer==='capture')||mode==='controls'){
     await set('time',170);await settle()
     await tap('rigged');await settle()
     await button('White #9')
     await tap('hands');await settle()
     const verifyHand=async()=>{
       const s=await state()
       assert(s.hand&&s.layer==='rigged')
       const info=await p.evaluate(()=>{
         const a=globalThis.__probe
         if(!a)return null
         const n=Number(document.getElementById('time').value)
         const index=[...document.querySelectorAll('#roster button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')
         const model=a.loadModel(index),j=a.data.pose(n,index),ball=a.rig.ball(n)
         const idx=document.getElementById('evidence').textContent.startsWith('Left')?9:10
         const left=j[9].distanceTo(ball),right=j[10].distanceTo(ball)
         const expected=(left<=right?'Left':'Right')
         const hand=j[idx],pos=model.bones[idx===9?'hand.L':'hand.R'].getWorldPosition(hand.clone())
         const dt=hand.distanceTo(pos),raw=hand.distanceTo(ball),fitted=pos.distanceTo(ball)
         const names=Object.keys(a.data.mesh.parents)
         const suffix=idx===9?'.L':'.R'
         let closest=Infinity
         // Test actual deformed vertices rather than only rig origins.
         for(const i of new Set(a.data.mesh.index)){
           const name=names[a.data.mesh.bone[4*i]]
           if(!/^(hand|finger)/.test(name)||!name.endsWith(suffix))continue
           const v=model.body.getVertexPosition(i,hand.clone()).applyMatrix4(model.body.matrixWorld)
           closest=Math.min(closest,v.distanceTo(ball))
         }
         const projected=a.base().aim.distanceTo(hand)
         return {n,index,side:idx,expected,dt,raw,fitted,closest,projected,left,right,frame:model.frame,valid:Object.values(model.bones).every(b=>b.matrixWorld.elements.every(Number.isFinite))}
       })
       assert(info,'Authoring callback unavailable')
       if(info){
         assert(info.valid);assert.equal(info.frame,s.frame)
         assert.equal(info.side,info.expected==='Left'?9:10,'Paused view did not follow the nearer wrist')
         if(info.raw>=.194)assert(info.dt<.005,'Wrist is not aligned with tracked joint')
         else assert(info.fitted>=.1739&&info.fitted<=.195,'Invalid fitted wrist radius')
         assert(Number.isFinite(info.closest))
         if(info.raw<.22)assert(info.closest>.112&&info.closest<.15,'Excessive ball penetration or hovering: '+info.closest)
         assert(info.projected<.18,'Hand camera off-target')
       }
       say('hands',s.name,s.frame,s.extra,'nearest '+info.expected,'raw/fitted/closest mm',[info.raw,info.fitted,info.closest].map(x=>Math.round(x*1000)))
       return info
     }
     const first=await verifyHand()
     assert(first&&first.expected==='Left'&&first.side===9,'White #9 should start on left wrist')
     await set('time',475);await settle()
     const changed=await verifyHand()
     assert.equal(changed.side,10)
     await tap('share')
     const link=await p.locator('#link').inputValue()
     const shared=new URL(link)
     assert.equal(shared.origin,target.origin)
     assert.equal(shared.searchParams.get('hands'),'1')
     assert.equal(shared.searchParams.get('t'),'19.00')
     await p.goto(link,{waitUntil:'domcontentloaded'})
     await p.locator('#status').waitFor({state:'hidden'})
     await settle()
     assert.equal((await verifyHand()).side,changed.side,'Share link selected a different hand')
     await set('time',555);await settle()
     const corrected=await verifyHand()
     assert(corrected.raw<.05&&corrected.fitted>.17,'Near-ball wrist correction did not run')
     await set('time',475);await settle()
     await button('Navy #20');await settle()
     assert.equal((await state()).name,'Navy #20')
     await tap('hands');await settle();await verifyHand()
     await tap('capture');await settle()
     assert.equal((await state()).layer,'capture')
     await button('POV');await settle()
     assert((await state()).name.includes('Navy #20'))
     assert((await state()).extra.includes('/12 views'))
     await button('White #9');await settle()
     await tap('coverage')
     await wait(()=>document.querySelector('#evidence').textContent.includes('Strong'))
     await button('Overhead');await settle()
     await tap('capture');await tap('original')
     await wait(()=>document.querySelector('main').classList.contains('video'))
     await wait(()=>{const v=document.querySelector('#film');return v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-19)<.05})
     await set('mix',43)
     await settle();assert.equal((await state()).mix,43)
     await tap('model');await wait(()=>document.querySelector('#model').getAttribute('aria-pressed')==='true')
     say('PASS layer, hands, POV, coverage and camera transitions')
   }
   if((mode==='all'&&layer==='rigged')||mode==='tour'){
     await tap('tour')
     await wait(()=>document.getElementById('tour').getAttribute('aria-label')==='End tour')
     const start=Date.now(),seen=new Set()
     while(Date.now()-start<65000){
       const s=await state()
       if(s.tour==='Play tour')break
       const key=s.mix===0?'film':s.mix<100?'blend':s.hand?'hand':s.name
       if(!seen.has(key))say('tour',s.frame,key,s.extra)
       seen.add(key)
       assert(!s.lost)
       await p.waitForTimeout(225)
     }
     const path=await p.evaluate(()=>globalThis.__path)
     const at=path.findIndex(pt=>pt.name.includes('POV'))
     assert(at>=1,'POV was never rendered')
     const before=path.slice(0,at).filter(pt=>pt.frame===170&&pt.stamp>path[at].stamp-2650)
     assert(before.length>3,'Descent had too few rendered points')
     const distance=(a,b)=>Math.hypot(...a.v.map((x,i)=>x-b.v[i]))
     const travelled=distance(before[0],path[at]),endStep=distance(before.at(-1),path[at])
     say('Descent',before.length,'views',travelled.toFixed(2),'m, final transition',endStep.toFixed(3),'m')
     assert(travelled>2&&endStep<.5,'Camera failed to ease to POV')
     const done=await state()
     say('Tour end',done)
     assert.equal(done.tour,'Play tour')
     assert.equal(done.play,'Play')
     assert.equal(done.frame,247)
     assert.equal(done.mix,0)
     for(const k of ['film','blend','Courtside','Est. POV · White #9','hand','White #9'])assert(seen.has(k),'Missed phase '+k)
     await tap('tour');await p.waitForTimeout(570);await tap('tour');await paused()
     assert.equal((await state()).tour,'Play tour')
     say('PASS guided sequence and cancellation')
   }
 }catch(e){say('FAIL',layer,e.message,await state().catch(()=>''));failures.push([layer,e.stack])}
 finally{await p.close()}
}
;(async()=>{
 const browser=await webkit.launch({headless:true})
 try{for(const l of mode==='all'?['capture','rigged','fitted']:['rigged','fitted'].includes(mode)?[mode]:['capture'])await test(browser,l)}
 finally{await browser.close()}
 if(warnings.length)say('Warnings',warnings.slice(0,5))
 assert.deepEqual(failures,[])
 say('PASS',mode,'WebKit iPhone 13 DPR 1')
})().catch(e=>{console.error(e);process.exitCode=1})
