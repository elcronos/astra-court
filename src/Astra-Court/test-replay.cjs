const {chromium}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
const assert=require('node:assert/strict'),path=require('node:path')
const project=path.resolve(__dirname,'../output/playwright/replay')
const url=process.argv[2]||'http://127.0.0.1:54784/'
;(async()=>{
const b=await chromium.launch({headless:true,channel:'chrome'})
try{
 const context=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1})
 const p=await context.newPage()
 const errs=[]
 p.setDefaultTimeout(10000)
 p.on('pageerror',e=>{console.log(e);errs.push(e)})
 p.on('response',r=>{if(r.status()>=400){console.log('bad response',r.url(),r.status());errs.push(r.url())}})
 p.on('console',m=>{if(['error','warning'].includes(m.type())){if(m.type()==='error')errs.push(m.text());console.log(m.text().slice(0,400))}})
 await p.goto(url,{waitUntil:'domcontentloaded'})
 const snap=async name=>{
  await p.locator('#status').waitFor({state:'hidden',timeout:18000})
  await p.waitForTimeout(420)
  await p.locator('#busy').waitFor({state:'hidden'})
  await p.screenshot({path:project+'/'+(process.env.TAG||'')+name+'.png'})
  console.log(name,...await p.evaluate(()=>[document.querySelector('#badge').innerText,document.querySelector('#clock').innerText,Math.round(document.querySelector('video').currentTime*25),document.body.scrollWidth,document.body.scrollHeight]))
  assert.equal(await p.evaluate(()=>document.body.scrollWidth>innerWidth+1||document.body.scrollHeight>innerHeight+1),false)
 }
 const click=async name=>p.getByRole('button',{name,exact:true}).tap()
 const set=async (id,num)=>p.locator('#'+id).evaluate((el,x)=>{el.value=x;el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))},num)
 await snap('phone')
 if(process.env.TOUR){
   await click('Play tour')
   for(let j=0;j<25;j++){await p.waitForTimeout(450);await snap('tour'+j);if(j>1&&await p.locator('#tour').textContent().then(t=>t.includes('Play tour')))break}
   console.log('Tour ended at',await p.locator('#clock').innerText())
   assert.equal(await p.locator('#clock').innerText(),'09.88')
 }else{
   await click('Video');await p.waitForTimeout(1600);await snap('video')
   await click('Play');await p.waitForTimeout(940);await click('Pause');await snap('pause')
   await set('time',195);await snap('play')
   for(const i of [8,21,52,81,100]){await set('mix',i);await snap('blend'+i)}
   await click('Overhead');await snap('overhead')
   await click('Play');await p.waitForTimeout(1300);await click('Pause')
   await snap('mid')
   await click('Highlights');await snap('highlights')
   await p.locator('#choices button').nth(5).tap()
   await click('Navy #20');await snap('isolate')
   await click('Follow');await snap('follow');await click('POV');await snap('pov')
   await click('Zoom in');await p.mouse.move(148,266);await p.mouse.down();await p.mouse.move(215,292,{steps:6});await p.mouse.up()
   await snap('custom');await click('Share this view')
   const link=await p.locator('#link').inputValue()
   console.log('link',link);await snap('share')
   await p.goto(link,{waitUntil:'domcontentloaded'});await snap('restored')
   assert.equal(await p.locator('#badge').textContent(),'Est. POV · Navy #20')
   await click('Court');await snap('drive')
   for(const [width,height] of [[320,568],[844,390],[768,1024],[1360,844],[1200,740]]){
     await p.setViewportSize({width,height});await snap('size'+width)
   }
   await click('Highlights');await p.locator('#choices button').nth(1).tap()
   await snap('desktop')
   await click('About and model downloads');await snap('about');await click('Close')
   await click('Expand replay');await snap('expanded');await click('Restore layout')
   await set('time',699);await snap('last')
   await click('Play');await p.waitForTimeout(900);await click('Pause')
   await snap('restart')
 }
 assert.equal(errs.length,0)
 console.log('PASS',url)
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
