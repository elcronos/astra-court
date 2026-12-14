const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto'),{execFileSync}=require('node:child_process')
const site=path.join(__dirname,'site')
const host='https://elcronos.github.io/astra-court/'
const files=execFileSync('git',['ls-files'],{cwd:site}).toString().trim().split('\n').filter(f=>f!=='.nojekyll')
const sha=data=>createHash('sha256').update(data).digest('hex')
let checked=0,size=0
async function batch(){
 while(files.length){
   const f=files.shift(),reference=fs.readFileSync(path.join(site,f))
   let lastError
   for(let retry=0;retry<3;retry++){
     try{
       const r=await fetch(host+(f==='index.html'?'':f),{signal:AbortSignal.timeout(25000)})
       if(!r.ok)throw Error(f+' '+r.status)
       const bytes=Buffer.from(await r.arrayBuffer())
       if(sha(bytes)!==sha(reference))throw Error('hash mismatch '+f)
       size+=bytes.length;checked++;lastError=null
       if(f.endsWith('.glb')||f.endsWith('.html'))console.log(f,bytes.length,'SHA-256 matched')
       break
     }catch(e){lastError=e;await new Promise(resolve=>setTimeout(resolve,1500))}
   }
   if(lastError){console.error(lastError);process.exitCode=1}
 }
}
Promise.all(Array.from({length:5},batch)).then(()=>console.log('Verified',checked,'files',size,'bytes'))
