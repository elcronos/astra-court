const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url')
const {chromium}=require('playwright')
const esbuild=require('esbuild'),D=__dirname
const tmp=fs.mkdtempSync(require('os').tmpdir()+'/astra-movie-')
async function run(){
 const src=['../figures.js','../arena.js','view.js','preview.js'].map(f=>fs.readFileSync(path.join(D,f),'utf8')).join('\n')
 const code=esbuild.buildSync({stdin:{contents:src,resolveDir:D},nodePaths:[path.dirname(path.dirname(require.resolve('three'))).split('/three')[0]],write:false,bundle:true,minify:true}).outputFiles[0].text
 const html=fs.readFileSync(path.join(D,'../Astra-3D.html'),'utf8').split('<script>')[0]+'<script>'+code+'</script>'
 const file=path.join(tmp,'index.html');fs.writeFileSync(file,html)
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-webgl','--ignore-gpu-blocklist']})
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1340,height:990}})
  page.on('pageerror',console.error)
  await page.goto(pathToFileURL(file).href)
  await page.waitForSelector('#loading',{state:'hidden'})
  const range=process.argv.includes('--check')?[0,90,107,120,150,177,206,239,248,257,296,316,349,365,415,448,470,490,523,565]:Array.from({length:600},(_,i)=>i)
  const dest=process.argv[2];fs.mkdirSync(dest,{recursive:true})
  for(const i of range){
   const jpg=await page.evaluate(n=>window.paintFrame(n),i)
   fs.writeFileSync(path.join(dest,i+'.jpg'),Buffer.from(jpg,'base64'))
   if(i%25===0)console.log(i)
  }
 }finally{await browser.close();fs.unlinkSync(file);fs.rmdirSync(tmp)}
}
run().catch(e=>{console.error(e);process.exitCode=1})
