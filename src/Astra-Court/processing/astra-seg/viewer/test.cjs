const {chromium}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../../../node_modules'))+'/playwright')
const assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1340,height:890},offline:true})
 const errs=[]
 p.on('pageerror',e=>{console.log(e);errs.push(e)})
 p.on('console',m=>{if(m.type()==='error')errs.push(m.text());console.log(m.text().slice(0,400))})
 await p.goto('file://'+__dirname+'/compare.html')
 await p.locator('#message').waitFor({state:'hidden',timeout:5000})
 const click=async name=>p.getByRole('button',{name,exact:true}).click()
 const snap=async name=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await p.screenshot({path:name+'.png',fullPage:true})}
 for(let [n,key] of [[475,'19.00 s'],[170,'6.80 s']]){
  await click(key);await click('Full body');await snap('player'+n)
  await click('Jersey');await snap('shirt'+n)
  await click('Shoes');await snap('shoes'+n)
  await click('Head');await snap('head'+n)
  await click('Inspect masks');await snap('masks'+n)
  await click('Return to 3D')
 }
 await p.setViewportSize({width:390,height:844});await click('Full body')
 await snap('mobile');await click('Inspect masks');await snap('mobilemasks')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=390));assert.equal(errs.length,0)
}finally{await b.close()}
})()
