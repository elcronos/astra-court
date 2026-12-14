const path=require('node:path'),fs=require('node:fs'), cp=require('node:child_process')
const directory=path.resolve(__dirname,'..'),{chromium}=require('playwright')
function enhance(){
 const build=fs.readFileSync(directory+'/build.cjs','utf8')
 const bridge=fs.readFileSync(__dirname+'/bridge.js','utf8')
 const source=fs.readFileSync(directory+'/viewer.js','utf8')
 const derived=source.replace("if(query.get('tour')==='1')runTour()",bridge)
 if(!derived.includes('window.renderCapture'))throw Error('capture injection failed')
 const intercepted={...fs,readFileSync(p,o){if(p===directory+'/viewer.js')return derived;return fs.readFileSync(p,o)},writeFileSync(p,source){if(!p.endsWith('/app.js'))return;fs.writeFileSync(__dirname+'/bundle.js',source)}}
 new Function('require','__dirname',build)(name=>name==='node:fs'?intercepted:require(name),directory)
}
const ease=(a,b,i)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(i-a)/(b-a))))
function track(i){
 let n=170,mix=ease(53,115,i),mode=0,yaw=2.89,pitch=.21,zoom=1,who=0,layer='capture',hands=false
 if(i<50)n=120+i
 if(i>=115){
  yaw-=1.58*ease(115,213,i);pitch+=.25*ease(115,169,i)+1.03*ease(168,215,i)
  zoom=1-.10*ease(116,170,i)-.59*ease(170,215,i)
 }
 if(i>=216&&i<269){mode=4;yaw=null;pitch=null;zoom=1}
 if(i>=269&&i<338){mode=2;layer='rigged';yaw=.37+.84*ease(269,337,i);pitch=.12;zoom=1.01+.14*ease(269,337,i)}
 if(i>=338&&i<396){mode=2;layer='rigged';hands=true;yaw=2.35-.91*ease(338,395,i);pitch=.055+.3*ease(338,395,i);zoom=1}
 if(i>=396&&i<438){mode=0;layer='coverage';yaw=2.89-.31*ease(396,437,i);pitch=.23;zoom=1.08}
 if(i>=438){mode=0;layer='capture';yaw=null;pitch=null;zoom=1;n=170+Math.max(0,i-440);mix=1-ease(440,494,i)}
 if(i>502){n=232;mix=0}
 return {i,n,mix,mode,yaw,pitch,zoom,who,layer,hands}
}
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--use-angle=metal']})
 try{
  enhance()
  const page=await browser.newPage({viewport:{width:1440,height:1080}})
  page.on('pageerror',e=>console.error(e))
  page.on('console',m=>{if(m.type()==='error'||m.text().startsWith('capture'))console.log(m.text().slice(0,100))})
  await page.route('**/app.js*',route=>route.fulfill({path:__dirname+'/bundle.js',contentType:'application/javascript'}))
  await page.goto('http://127.0.0.1:54797/lab/?t=6.8')
  await page.waitForFunction(()=>window.renderCapture!==undefined)
  await page.addStyleTag({content:'body{display:block;padding:0}main{width:1440px;height:1080px}header,section,footer,.tools,#badge,#hint{display:none}'})
  await page.waitForTimeout(350)
  const sample=[0,49,88,108,130,166,211,232,264,288,321,352,390,401,445,481,510,541]
  let frames=process.argv.includes('--check')?sample:Array.from({length:575},(_,i)=>i)
  if(process.argv.includes('--pov')) frames=[0,1,2,3,4,5,6,7,8,9,240,241,242,243,244,245,246,247,248,249]
  const start=Date.now()
  for(const i of frames){
    const result=await page.evaluate(async state=>await window.renderCapture(state),track(i))
    const bytes=Buffer.from(result,'base64')
    if(bytes.length<11500)throw Error('frame '+i+' is empty')
    fs.writeFileSync(__dirname+'/frames/'+String(i).padStart(3,'0')+'.jpg',bytes)
    if(i%25===0||process.argv.includes('--check'))console.log(i,Date.now()-start)
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
