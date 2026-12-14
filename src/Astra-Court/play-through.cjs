const {chromium}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
const assert=require('node:assert/strict')
const target=new URL(process.argv[2]||'http://127.0.0.1:54784/')
target.searchParams.set('t',0)
;(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:400,height:850},hasTouch:true,isMobile:true,deviceScaleFactor:2})
 const packets=new Set(),issues=[]
 page.on('pageerror',e=>issues.push(e.message))
 page.on('response',r=>{
  if(r.status()>=400)issues.push([r.url(),r.status()])
  if(r.url().includes('/motion/'))packets.add(r.url())
 })
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text())})
 await page.goto(target.href)
 await page.locator('#status').waitFor({state:'hidden'})
 await page.locator('#speed').selectOption('0.5')
 assert.equal(await page.locator('#speed').inputValue(),'0.5')
 await page.locator('#speed').selectOption('1')
 const start=Date.now()
 await page.locator('#play').tap()
 for(const at of [150,350,550,699]){
  await page.waitForFunction(n=>Number(document.querySelector('#time').value)>=n,at,{timeout:85000})
  console.log('passed',at,'packets',packets.size,'elapsed',(Date.now()-start)/1000)
 }
 await page.locator('#busy').waitFor({state:'hidden'})
 await page.waitForTimeout(750)
 assert.equal(await page.locator('#clock').textContent(),'27.96')
 assert.equal(await page.locator('#play').getAttribute('aria-label'),'Play')
 assert.equal(packets.size,70)
 assert.deepEqual(issues,[])
 console.log('Entire replay passed')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
