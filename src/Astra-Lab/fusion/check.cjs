const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules')
const {chromium,webkit,devices}=require(deps+'/playwright'),esbuild=require(deps+'/esbuild')
process.chdir(__dirname)
const read=p=>fs.readFileSync(p,'utf8')
const base='../../Astra-Court/site/',manifest=JSON.parse(read(base+'lab/fusion/manifest.json'))
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname
 if(p==='/lab/'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><link rel="icon" href="/mark.svg"><body>');return}
 const item=p==='/lab/fusion/'?'index.html':p==='/mark.svg'?'../../mark.svg':p.slice('/lab/fusion/'.length)
 if(!['index.html','../../mark.svg','atlas.webp','manifest.json'].includes(item)){res.writeHead(404);res.end();return}
 const mime={'.svg':'image/svg+xml','.webp':'image/webp','.html':'text/html','.json':'application/json'}
 res.setHeader('Content-Type',mime[path.extname(item)])
 res.end(fs.readFileSync(base+'lab/fusion/'+item))
})
const tiles=manifest.players.flatMap(p=>p.tiles)
assert.equal(tiles.length,160)
assert.equal(manifest.frames,700)
const sources=tiles.flatMap(t=>t.sources)
for(const t of tiles){
 assert(t.visibleFrames<=700&&t.visibleFrames>=t.sources.length&&t.coverage>=0&&t.coverage<=1&&t.meanSupport>.05&&t.meanSupport<=1)
 assert.equal(new Set(t.sources.map(a=>a[0])).size,t.sources.length)
 assert(new Set(t.sources.map(a=>a[1])).size>=2)
 for(const [n,c,x,y] of t.sources)assert(n>=0&&n<700&&manifest.cameras.includes(c)&&Math.abs(x)<=11&&Math.abs(y)<=11)
}
console.log('samples',sources.length,'unique timestamps',new Set(sources.map(x=>x[0])).size,'cameras',new Set(sources.map(x=>x[1])).size)
const helper=read('lookup.js').replace('__FUSION_GLSL__',()=>read('lookup.glsl'))
const code=esbuild.buildSync({stdin:{contents:[
'import * as T from "three"',helper,
read('../../world/volume.js'),
`window.check=async function(){
 const ready=new Promise(resolve=>window.addEventListener('fusionready',resolve,{once:true}))
 const scene=new T.Scene(),renderer=new T.WebGLRenderer({preserveDrawingBuffer:true})
 renderer.setSize(48,48)
 const cam=new T.OrthographicCamera(-1,1,1,-1,.01,10);cam.position.z=2
 const un=new T.ShaderMaterial({vertexShader:'void main(){gl_Position=vec4(position,1.);}',fragmentShader:'uniform vec3 center;void main(){gl_FragColor=fusedSample(center,vec3(0.,0.,1.));}',uniforms:{center:{value:new T.Vector3(0,1.2,.11)}}})
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2),un);scene.add(mesh)
 const update=registerFusion(T,un,0)
 const pts=Array.from({length:17},()=>new T.Vector3())
 pts[3].set(.06,1.7,0);pts[4].set(-.06,1.7,0)
 pts[5].set(.22,1.5,0);pts[6].set(-.22,1.5,0);pts[11].set(.12,.95,0);pts[12].set(-.12,.95,0)
 pts[7].set(.23,1.2,0);pts[8].set(-.23,1.2,0);pts[9].set(.23,.94,0);pts[10].set(-.23,.94,0)
 update(pts)
 await ready
 const ctx=renderer.getContext(),pix=new Uint8Array(4)
 function sample(){
  renderer.render(scene,cam)
  ctx.readPixels(24,24,1,1,ctx.RGBA,ctx.UNSIGNED_BYTE,pix)
  return [...pix]
 }
 const valid=sample()
 update(null);const empty=sample()
 update(Array.from({length:17},()=>new T.Vector3()))
 const missing=sample()
 const copy=new T.Scene()
 volumes(T,copy,[])
 const mat=copy.children[0].material
 mat.fragmentShader=mat.fragmentShader.replace('vec3 n=normalize(norm);','vec3 n=normalize(norm);').replace('color*=.992+', 'color+=.15*fusedSample(cameraPosition-vEye,n).rgb; color*=.992+')
 registerFusion(T,mat,0)(pts)
 renderer.compile(copy,cam)
 return {valid,empty,missing,error:ctx.getError()}
}`].join('\n'),resolveDir:__dirname},nodePaths:[deps],write:false,bundle:true,target:'es2020'}).outputFiles[0].text
async function serve(browserType){
 const browser=await browserType.launch(browserType===chromium?{channel:'chrome',args:['--enable-webgl','--enable-unsafe-swiftshader']}:{})
 try{
 const url='http://127.0.0.1:'+server.address().port+'/lab/'
 const page=await browser.newPage({...devices['iPhone 13'],deviceScaleFactor:1})
 const errors=[]
 page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon'))errors.push(m.text())})
 page.on('pageerror',e=>errors.push(String(e)))
 await page.goto(url+'fusion/?k=9')
 await page.waitForFunction(()=>document.querySelector('#player').options.length===10)
 assert.equal(await page.locator('#player').inputValue(),'9')
 for(let viewport of [{width:320,height:650},{width:390,height:844},{width:1140,height:930}]){
   await page.setViewportSize(viewport)
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),viewport.width)
 }
 for(let i=0;i<10;i++){
   await page.locator('#player').selectOption(String(i))
   await page.locator('#part').selectOption(String(i%8))
 }
 await page.getByRole('button',{name:'Support'}).tap()
 assert.equal(await page.locator('#mask').getAttribute('aria-pressed'),'true')
 await page.locator('summary').first().tap()
 assert.equal(await page.locator('tbody').first().locator('tr').count(),24)
 await page.goto(url)
 await page.addScriptTag({content:code})
 const result=await page.evaluate(()=>window.check())
 console.log(browserType.name(),result,errors)
 assert.equal(result.error,0)
 assert(result.valid[3]>15)
 assert.equal(result.empty[3],0)
 assert.equal(result.missing[3],0)
 assert.equal(errors.length,0)
 }finally{await browser.close()}
}
server.listen(0,'127.0.0.1',async()=>{
 try{await serve(chromium);await serve(webkit)}catch(e){console.error(e);process.exitCode=1}finally{server.close()}
})
