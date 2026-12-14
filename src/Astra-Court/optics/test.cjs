// Verify frustum matching and real-browser DOM-to-WebGL handoff on mobile and desktop.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),vm=require('node:vm')
const modules=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules')
const {chromium,webkit}=require(modules+'/playwright')
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const out=process.env.LENS_OUT||'/tmp/astra-lens-test'
fs.mkdirSync(out,{recursive:true})
const base=path.resolve(__dirname,'..'),site=path.join(base,'site')
const read=f=>fs.readFileSync(path.resolve(base,f),'utf8')
let build=read('build.cjs').split('const result=esbuild.buildSync')[0]
let code
vm.runInNewContext(build+'\ncb([...parts,volume,read("lens.js"),read("optics/harness.js")].join("\\n"))',{__dirname:base,process,require,cb:s=>code=s})
const js=require(modules+'/esbuild').buildSync({stdin:{contents:code,resolveDir:base},nodePaths:[modules],bundle:true,write:false}).outputFiles[0].text
const html='<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{background:#09131d;margin:0}canvas,video{position:absolute;inset:0;width:100%;height:100%}video{object-fit:cover}</style></head><body><canvas></canvas><video src="media/replay.mp4" muted playsinline preload="auto"></video><script src="check.js"></script></body></html>'
const srv=http.createServer((req,res)=>{
 const url=req.url.slice(1)
 if(url===''){res.setHeader('Content-Type','text/html');res.end(html);return}
 if(url==='check.js'){res.setHeader('Content-Type','text/javascript');res.end(js);return}
 if(!/^(data|media)\/[a-z0-9\-.]+$/i.test(url)){res.writeHead(204);res.end();return}
 const file=path.join(process.env.MEDIAROOT&&url.startsWith('media/')?process.env.MEDIAROOT:site,url)
 const length=fs.statSync(file).size
 const match=/bytes=(\d+)-(\d*)/.exec(req.headers.range||'')
 const start=match?+match[1]:0,end=match&&match[2]?+match[2]:length-1
 if(match)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+length)
 res.setHeader('Accept-Ranges','bytes')
 res.setHeader('Content-Type',url.endsWith('.mp4')?'video/mp4':url.endsWith('.webp')?'image/webp':'application/octet-stream')
 res.setHeader('Content-Length',end-start+1)
 res.writeHead(match?206:200);fs.createReadStream(file,{start,end}).pipe(res)
})
srv.listen(0,'127.0.0.1',async()=>{
 let browser
 try{
   const errors=[]
   browser=process.env.WEBKIT?await webkit.launch():await chromium.launch({channel:'chrome',headless:true})
   const page=await browser.newPage({viewport:{width:390,height:580},isMobile:true,deviceScaleFactor:1})
   page.on('pageerror',e=>{console.log(e);errors.push(e)})
   page.on('console',m=>{if(m.type()==='error'){console.log(m.text());errors.push(m.text())}})
   await page.goto('http://127.0.0.1:'+srv.address().port+'/')
   await page.waitForFunction(()=>window.ready,null,{timeout:17000})
   for(const [width,height] of [[390,580],[1024,512],[900,330]]){
     await page.setViewportSize({width,height})
     for(const idx of [0,1]){
       if(idx||width!==390)await page.evaluate(i=>window.selectFrame(i),idx)
       const root=path.join(out,width+'-'+idx+'-')
       for(const p of [-1,0,.08,.21,.39,.55,.68,1]){
         const stats=await page.evaluate(v=>window.showLens(v),p)
         if(p===0)console.log(width,idx,stats.x,stats.pivot)
         await page.waitForTimeout(85)
         await page.screenshot({path:root+Math.round(p*100)+'.png'})
       }
       const rgb=f=>execFileSync('ffmpeg',['-v','error','-i',f,'-f','rawvideo','-pix_fmt','rgb24','-'],{maxBuffer:6e6})
       const a=rgb(root+'-100.png'),b=rgb(root+'0.png')
       let sum=0
       for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i])
       console.log('MAE',width,idx,(sum/a.length).toFixed(3))
       assert(sum/a.length<3.5)
     }
   }
   assert.equal(errors.length,0);console.log('PASS')
 }catch(e){console.error(e);process.exitCode=1}finally{await browser?.close();srv.close()}
})
