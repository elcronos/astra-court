const path=require('node:path'),fs=require('node:fs'), cp=require('node:child_process')
const directory=path.resolve(__dirname,'..'),{chromium}=require('playwright')
function enhance(){
 const build=fs.readFileSync(directory+'/build.cjs','utf8')
 const bridge=fs.readFileSync(__dirname+'/bridge.js','utf8')
 const source=fs.readFileSync(directory+'/viewer.js','utf8')
 const derived=source.replace("if(query.get('tour')==='1')runTour()",bridge)
 if(!derived.includes('window.renderCapture'))throw Error('capture injection failed')
 const intercepted={...fs,readFileSync(p,o){if(p===directory+'/viewer.js')return derived;return fs.readFileSync(p,o)},writeFileSync(p,source){if(!p.endsWith('/app.js'))throw Error('unexpected');fs.writeFileSync(__dirname+'/bundle.js',source)}}
 new Function('require','__dirname',build)(name=>name==='node:fs'?intercepted:require(name),directory)
}
const ease=(a,b,i)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(i-a)/(b-a))))
function track(i){
 let n=170,mix=ease(54,126,i),mode=0,yaw=2.89,pitch=.21,zoom=1,who=0
 if(i<50)n=120+i
 if(i>=116){
  yaw-=1.54*ease(116,216,i)
  pitch+=.19*ease(117,171,i)+1.125*ease(172,225,i)
  zoom=1-.12*ease(116,170,i)-.59*ease(172,225,i)
 }
 if(i>=226&&i<275){mode=4;who=3;yaw=null;pitch=null;zoom=1}
 if(i>=275&&i<300){mode=0;n=170+i-275;yaw=null;pitch=null;zoom=1}
 if(i>=300&&i<360){mode=0;n=195;yaw=2.25-.39*ease(300,360,i);pitch=.39+.09*ease(300,360,i);zoom=1+.19*ease(300,360,i)}
 if(i>=360&&i<398){n=195+i-360;yaw=1.86;pitch=.48;zoom=1.19}
 if(i>=398){n=233;yaw=1.86+.31*ease(398,474,i);pitch=.48+.2*ease(398,474,i);zoom=1.19-.35*ease(398,474,i)}
 if(process.argv.includes('--pov')&&i>=240)who=i-240
 return {i,n,mix,mode,yaw,pitch,zoom,who}
}
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--use-angle=metal']})
 try{
  enhance()
  const page=await browser.newPage({viewport:{width:1440,height:1080}})
  page.on('pageerror',e=>console.error(e))
  page.on('console',m=>{if(m.type()==='error'||m.text().startsWith('capture'))console.log(m.text().slice(0,100))})
  await page.route('**/app.js*',route=>route.fulfill({path:__dirname+'/bundle.js',contentType:'application/javascript'}))
  await page.goto('http://127.0.0.1:54784/?t=6.8')
  await page.waitForFunction(()=>window.renderCapture!==undefined)
  await page.addStyleTag({content:'body{display:block;padding:0}main{width:1440px;height:1080px}header,section,footer,.tools,#badge,#hint{display:none}'})
  await page.waitForTimeout(350)
  const sample=[0,49,50,88,108,130,166,196,225,226,249,274,283,300,330,359,377,397,445]
  let frames=process.argv.includes('--check')?sample:Array.from({length:475},(_,i)=>i)
  if(process.argv.includes('--pov')) frames=[0,1,2,3,4,5,6,7,8,9,240,241,242,243,244,245,246,247,248,249]
  const start=Date.now()
  for(const i of frames){
    const result=await page.evaluate(async state=>await window.renderCapture(state),track(i))
    const bytes=Buffer.from(result,'base64')
    if(bytes.length<20000)throw Error('frame '+i+' is empty')
    fs.writeFileSync(__dirname+'/frames/'+String(i).padStart(3,'0')+'.jpg',bytes)
    if(i%25===0||process.argv.includes('--check'))console.log(i,Date.now()-start)
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
