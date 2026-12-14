const fs=require('fs'),path=require('path'),assert=require('assert/strict')
const {webkit,devices}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
const host='https://elcronos.github.io/astra-court/'
const site=path.resolve(__dirname,'../Astra-Court/site')
async function match(file,query=''){
 const ref=fs.readFileSync(path.join(site,file))
 const url=host+file.replace(/index\.html$/,'')+query
 const r=await fetch(url,{signal:AbortSignal.timeout(40000)})
 if(!r.ok)throw Error(r.status+' '+url)
 const bytes=Buffer.from(await r.arrayBuffer())
 assert(ref.equals(bytes),'Different data from '+url)
 return true
}
async function main(){
 for(let i=0;i<=40;i++){
  try{if(await match('lab/index.html','?check='+i))break}
  catch(e){if(i===40)throw e;console.log('Waiting for Pages',e.message);await new Promise(r=>setTimeout(r,5500))}
 }
 const checks=['index.html','white-9/index.html',...fs.readdirSync(site+'/lab',{recursive:true}).map(s=>'lab/'+s).filter(s=>fs.statSync(path.join(site,s)).isFile())]
 for(let i=0;i<checks.length;i+=6)await Promise.all(checks.slice(i,i+6).map(async file=>{
   try{await match(file)}
   catch(e){console.warn('Retry',e.message);await match(file)}
 }))
 console.log('Matched',checks.length,'public files')
 const b=await webkit.launch()
 try{
  const p=await b.newPage({...devices['iPhone 13'],deviceScaleFactor:1})
  const problems=[]
  p.on('pageerror',e=>problems.push(String(e)))
  p.on('response',r=>{if(r.status()>=400)problems.push(r.url()+' '+r.status())})
  p.setDefaultTimeout(40000)
  const wait=async f=>p.waitForFunction(f)
  const touch=async id=>p.locator(id).tap()
  await p.goto(host+'lab/?t=6.80&player=9&layer=rigged',{waitUntil:'domcontentloaded'})
  await p.locator('#status').waitFor({state:'hidden'})
  await wait(()=>document.querySelector('#evidence').textContent.includes('Fitted'))
  await p.waitForTimeout(1400)
  const snapshot=async name=>{
    const state=await p.evaluate(()=>[document.title,document.querySelector('#badge')?.textContent,document.querySelector('#evidence')?.innerText,innerWidth,document.documentElement.scrollWidth])
    console.log(name,state)
    assert.equal(state[3],state[4])
    await p.screenshot({path:path.join(__dirname,'../output/playwright/lab-wk/live-'+name+'.png')})
  }
  await snapshot('player')
  await touch('#hands');await wait(()=>document.querySelector('#evidence').textContent.includes('estimated fingers'));await snapshot('hands')
  await touch('#modes button:first-child');await touch('#fusion')
  await wait(()=>document.querySelector('#evidence').textContent.includes('fusion'))
  await snapshot('fusion')
  await touch('#coverage');await wait(()=>document.querySelector('#evidence').textContent.includes('Strong'))
  await snapshot('coverage')
  await touch('#capture');await touch('#modes button:last-child')
  await wait(()=>document.querySelector('#evidence').textContent.includes('views'))
  await snapshot('pov')
  await touch('#original')
  await wait(()=>{const film=document.querySelector('#film');return document.querySelector('main').classList.contains('video')&&film.readyState>=2&&!film.seeking&&Math.abs(film.currentTime-6.8)<.05})
  await snapshot('video')
  await p.goto(host+'lab/bench/');await p.waitForTimeout(700)
  await snapshot('test')
  assert.deepEqual(problems,[])
  console.log('Live mobile WebKit passed')
 }finally{await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
