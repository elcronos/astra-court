const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const sharp=require(process.env.SHARP||'sharp')
const {chromium,webkit,devices}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules'))+'/playwright')
process.chdir(__dirname)
const dst='../../Astra-Court/site/lab/bench/',report=JSON.parse(fs.readFileSync(dst+'metrics.json'))
const url=new URL('bench/',process.argv[2]||'http://127.0.0.1:54797/lab/').href
const rgb=file=>sharp(dst+file+'.png').ensureAlpha().raw().toBuffer()
const close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' != '+b)
async function numeric(){
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(dst+'../app.js')).digest('hex'),report.appSha256,'Bundle changed. Rebuild measurements.')
 assert.equal(report.samples.length,9)
 assert.equal(report.camera,1)
 assert(!report.sourceCameras.includes(1))
 for(const row of report.samples){
  const n=row.frame,methods=['without','fused','rigged']
  const [cut,...candidates]=await Promise.all(['../validation/cut-','../validation/detail-','fused-','rigged-'].map(s=>rgb(s+n)))
  for(let k=0;k<3;k++){
   const prediction=candidates[k],actual=row[methods[k]]
   let all=0,both=0,count=0,total=0,shared=0,squared=0
   for(let a=3;a<cut.length;a+=4){
    if(cut[a]||prediction[a]>=128)all++
    if(!cut[a]||prediction[a]<128)continue
    both++
    const same=candidates.every(v=>v[a]>=128)
    if(same)count++
    for(const j of [a-3,a-2,a-1]){
     const err=Math.abs(prediction[j]-cut[j])
     total+=err;squared+=err*err;if(same)shared+=err
    }
   }
   close(both/all,actual.iou)
   close(total/(both*3),actual.mae)
   close(shared/(count*3),actual.sharedMae)
   close(10*Math.log10(255*255*3*both/squared),actual.psnr)
  }
 }
 console.log('All 27 predictions match published masks and RGB values')
}
async function browserTest(browser,device){
 const page=await browser.newPage(device)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>399)errors.push(r.url())})
 page.setDefaultTimeout(6500)
 await page.goto(url)
 await page.waitForSelector('#time option',{state:'attached'})
 const click=selector=>device.hasTouch?page.locator(selector).tap():page.locator(selector).click()
 const wait=async()=>{
  await page.waitForFunction(()=>[...document.querySelectorAll('figure img')].every(i=>i.complete&&i.naturalWidth>0))
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),device.viewport.width)
 }
 await wait()
 await click('#prev');await click('#next')
 for(const [i,row] of report.samples.entries()){
  await page.locator('#time').selectOption(String(i));await wait()
  assert.equal(await page.locator('#moment tbody tr:nth-child(3) td:nth-child(2)').textContent(),(100*row.rigged.iou).toFixed(1)+'%')
  assert.equal(await page.locator('#return').getAttribute('href'),'../?view=court&t='+row.seconds.toFixed(2)+'&layer=fusion')
 }
 await click('#mask');await click('#without');await wait()
 assert((await page.locator('#return').getAttribute('href')).includes('layer=capture'))
 await click('#fused');await wait();await click('figure:nth-child(3) .photo')
 assert(await page.locator('dialog').isVisible())
 await click('dialog button');await click('summary');await wait()
 assert.deepEqual(errors,[])
 console.log('Comparison verified at',device.viewport.width)
 await page.close()
}
;(async()=>{
 await numeric()
 const a=await chromium.launch({headless:true,channel:'chrome'}),b=await webkit.launch()
 try{
 await Promise.all([
   browserTest(a,{viewport:{width:1320,height:900}}),
   browserTest(a,{viewport:{width:320,height:770},isMobile:true,hasTouch:true}),
   browserTest(b,{...devices['iPhone 13'],deviceScaleFactor:1})
 ])
 }finally{await a.close();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
