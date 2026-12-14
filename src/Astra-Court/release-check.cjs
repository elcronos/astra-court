const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto'),{execFileSync}=require('node:child_process')
const site=path.join(__dirname,'site')
const host='https://elcronos.github.io/astra-court/'
const files=['index.html','app.js','design.css','worker.js','media/replay.mp4','media/poster.jpg','media/astra-court.mp4','cover.jpg','README.md','data/scene.json','data/170.bin','data/475.bin','data/170.glb','data/475.glb','data/tracks.bin','motion/0.bin','motion/17.bin','motion/69.bin','detail/0.bin','detail/195.bin','detail/699.bin']
const sha=data=>createHash('sha256').update(Buffer.from(data)).digest('hex')
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function verify(){
 const html=fs.readFileSync(site+'/index.html')
 for(let i=0;i<40;i++){
   const check=await fetch(host+'?release=1ff5e52',{cache:'no-store'})
   if(check.ok&&sha(Buffer.from(await check.arrayBuffer()))===sha(html))break
   if(i===39)throw Error('New HTML not live')
   await sleep(4000)
 }
 console.log('Live, validating')
 for(let i=0;i<files.length;i+=5)await Promise.all(files.slice(i,i+5).map(async p=>{
   const ref=fs.readFileSync(path.join(site,p))
   const url=host+(p==='index.html'?'':p)
   const r=await fetch(url)
   if(!r.ok)throw Error(p+' HTTP '+r.status)
   if(sha(await r.arrayBuffer())!==sha(ref)){
     console.warn('Non-versioned file stale',p)
     const fresh=await fetch(url+'?v=2')
     if(sha(await fresh.arrayBuffer())!==sha(ref))throw Error('Digest mismatch '+p)
   }
   console.log('matched',p,ref.length)
 }))
 const sample=await fetch(host+'media/replay.mp4',{headers:{Range:'bytes=1000-2000'}})
 console.log('Range',sample.status,sample.headers.get('content-range'))
}
verify().catch(e=>{console.error(e);process.exitCode=1})
