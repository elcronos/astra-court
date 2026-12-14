const {webkit,chromium,devices}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
const path=require('path'),fs=require('fs')
const url=process.argv[2]||'http://127.0.0.1:54797/lab/'
const iphone=process.env.WEBKIT==='1'
const out=path.resolve(__dirname,'../output/playwright/lab'+(iphone?'-wk':''))
fs.mkdirSync(out,{recursive:true})
;(async()=>{
const browser=iphone?await webkit.launch():await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage(iphone?{...devices['iPhone 13'],deviceScaleFactor:1}:{viewport:{width:1380,height:925}})
 p.on('pageerror',e=>console.error('ERROR',e.stack?.slice(0,400)))
 p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,650))})
 p.on('response',r=>{if(r.status()>=400)console.log('failed',r.url(),r.status())})
 await p.goto(url)
 p.setDefaultTimeout(18000)
 const sleep=ms=>p.waitForTimeout(ms)
 const grab=async name=>{await sleep(570);await p.screenshot({path:path.join(out,name+'.png')});console.log(name,await p.evaluate(()=>[document.getElementById('clock').textContent,document.getElementById('badge').textContent,document.getElementById('evidence').textContent,innerWidth,document.documentElement.scrollWidth]))}
 const click=async sel=>iphone?p.locator(sel).tap():p.locator(sel).click()
 await p.locator('#status').waitFor({state:'hidden'})
 await grab('opening')
 await click('#white button:first-of-type');await grab('photo')
 await click('#rigged');await sleep(470);await grab('body')
 await click('#hands');await grab('hands')
 await click('#hands');await click('#modes button:first-child');await grab('court')
 await click('#modes button:nth-child(5)');await grab('pov')
 await click('#coverage');await grab('heatpov')
 await click('#modes button:first-child');await grab('heat')
 await click('#capture');await click('#original');await sleep(1660);await grab('film')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
