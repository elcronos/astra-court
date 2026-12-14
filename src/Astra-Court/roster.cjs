const {chromium}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const project=path.resolve(__dirname,'../output/playwright/court')
const url=process.argv[2]||'http://127.0.0.1:54784/'
;(async()=>{
const b=await chromium.launch({headless:true,channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true,deviceScaleFactor:1})
 const errors=[],textures=new Set()
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url());else if(r.url().endsWith('-hd.webp'))textures.add(r.url())})
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.goto(url)
 let i=0
 const click=name=>p.getByRole('button',{name,exact:true}).tap()
 const shot=async ()=>{await p.waitForTimeout(175);return p.locator('canvas').screenshot()}
 for(let t of ['6.80 seconds','19 seconds']){
  await click("Highlights");await p.locator("#choices button").nth(t.startsWith("6")?1:5).tap()
  await p.locator('#status').waitFor({state:'hidden'})
  await click('Player')
  for(const opt of await p.locator('#roster button').all()){
   const name=await opt.getAttribute('aria-label')
   await opt.tap()
   assert.equal(await p.locator('#badge').textContent(),name)
   fs.writeFileSync(project+'/jersey'+String(i++).padStart(2,'0')+'.png',await shot())
  }
  await click('POV')
  for(const opt of await p.locator('#roster button').all()){
   await opt.tap()
   assert.equal(await p.locator('#badge').textContent(),'Est. POV · '+await opt.getAttribute('aria-label'))
   await p.waitForTimeout(60)
  }
 }
 await click('Court')
 const orig=await shot()
 await p.mouse.move(114,284);await p.mouse.down();await p.mouse.move(243,352,{steps:8});await p.mouse.up()
 const turned=await shot()
 assert(!orig.equals(turned))
 await click('Zoom in')
 assert(!(await shot()).equals(turned))
 await click('Reset camera')
 console.log('All 20 selections, POV, orbit, zoom tested. HD textures',textures.size,'errors',errors)
 assert.equal(errors.length,0);assert.equal(textures.size,20)
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
