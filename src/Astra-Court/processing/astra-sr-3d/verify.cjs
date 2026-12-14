const {chromium}=require('playwright')
const assert=require('node:assert/strict');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true}); try{
const p=await b.newPage({viewport:{width:1200,height:900},offline:true}); const errs=[];
p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+'/compare-both.html')
await p.locator('#message').waitFor({state:'hidden',timeout:8000});
const tap=async name=>{const el=p.getByRole('button',{name,exact:true});await el.click();if(await el.getAttribute('aria-pressed')!==null)assert.equal(await el.getAttribute('aria-pressed'),'true')};
for(const n of ['19.00 s','6.80 s']){await tap(n);const stage=p.locator('#stage'); const rect=await stage.boundingBox();const capture=async()=>{await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));return p.screenshot({clip:{x:rect.x+rect.width/2+1,y:rect.y+75,width:rect.width/2-3,height:rect.height-80}})};const single=await capture();await p.selectOption('#method','hybrid');const fused=await capture();assert(!fused.equals(single));console.log(n,'neural vs hybrid pass',single.length,fused.length);await p.screenshot({path:n+'.png'});await p.selectOption('#method','single');assert(single.equals(await capture()))};await tap('19.00 s');await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));let a=await p.screenshot({path:'desktop.png'});await p.mouse.move(240,430);await p.mouse.down();await p.mouse.move(460,510,{steps:5});await p.mouse.up();assert(!(await p.screenshot()).equals(a));
await tap('Reset');await tap('Original');let orig=await p.locator('#stage').screenshot();await tap('Enhanced');let sr=await p.locator('#stage').screenshot();assert(!orig.equals(sr));await tap('Both');
await tap('Head');await p.locator('canvas').focus()
for(let i=0;i<1;i++){await p.locator('#stage').screenshot({path:'angle'+i+'.png'});await p.keyboard.press('ArrowRight')}
await tap('Shoes');await tap('Zoom in');await tap('Zoom out');await tap('6.80 s');await tap('Full body');await p.screenshot({path:'early.png'});await tap('Jersey');await p.screenshot({path:'jear.png'});await tap('19.00 s')
await p.setViewportSize({width:390,height:844});await p.screenshot({path:'phone.png'});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=390));assert.equal(errs.length,0,errs.join('\n'));console.log('Passed offline 3D, zoom, orbit, mode toggles, both moments, presets, phone');}finally{await b.close()}})()
