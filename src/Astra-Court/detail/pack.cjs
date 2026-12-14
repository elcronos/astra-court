const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict')
const dir=__dirname, native=process.argv[2]==='--native'
if(native&&process.argv.length!==3)throw Error('Use --native alone to rebuild frames 367 and 667')
const dest=path.join(dir,native?'../../../lab/detail-hq':'../site/detail')
const source=process.env.ASTRA_HQ_INPUT||path.join(dir,'../../world/frames-hq')
// The native path copies each supported camera pixel at its original coordinates.
// Use a higher quality WebP encode on the two test frames only.
const [tile,q,m]=native?['160','94','6']:[process.env.TILE||'120',process.env.Q||'82',process.env.M||'3']
function src(n){
 const [_,mesh,,pr,,jpg]=fs.readFileSync(path.join(source,n+'.js'),'utf8').split('"')
 const data=Buffer.from(mesh,'base64'),projections=Buffer.from(pr,'base64').subarray(0,4320)
 const vis=Buffer.alloc(600020)
 let p=0,s=0
 for(let k=0;k<10;k++){
  let count=data.readUInt16LE(p+12)
  assert(count>=1000&&count<30000)
  p+=14
  vis.writeUInt16LE(count,s);s+=2
  for(let j=0;j<count;j++){
   while(data[p++]&128);
   let mask=data.readUInt16LE(p+4)
   assert(mask<=4095)
   vis.writeUInt16LE(mask,s);s+=2
   p+=6
  }
 }
 const header=zlib.gzipSync(Buffer.concat([projections,vis.subarray(0,s)]),{level:5})
 const image=Buffer.from(jpg,'base64')
 const lens=Buffer.alloc(8)
 lens.writeUInt32LE(p);lens.writeUInt32LE(image.length,4)
 return {header,input:Buffer.concat([lens,projections,data.subarray(0,p),image])}
}
let used=0,i=0,t=Date.now()
const tests=native?[]:process.argv.slice(2).map(Number)
const ids=native?[367,667]:tests.length?tests.slice():Array.from({length:700},(_,n)=>n).filter(n=>n!==170&&n!==475)
if(native)fs.mkdirSync(dest,{recursive:true})
async function batch(){
 while(ids.length){
  const n=ids.shift(),{header,input}=src(n)
  const compressed=await new Promise((res,rej)=>{
   const child=cp.execFile(path.join(dir,'pack'),[tile,q,m],{maxBuffer:3e6,encoding:'buffer'},(e,out)=>e?rej(e):res(out))
   child.stdin.end(input)
  })
  assert.equal(compressed.toString('ascii',0,4),'RIFF')
  const prefix=Buffer.alloc(4)
  prefix.writeUInt32LE(header.length)
  const result=Buffer.concat([prefix,header,compressed])
  const file=(tests.length?dir:dest)+'/'+n+'.bin'
  fs.writeFileSync(file+'.temp',result)
  fs.renameSync(file+'.temp',file)
  used+=result.length;i++
  if(native)console.log('Native camera detail',n,result.length,'bytes')
  else if(tests.length||i%25===0||i===698)console.log(i,n,header.length,compressed.length,result.length,Math.round(used/i),Math.round(698*used/i/1e6)+'MB',Math.round((Date.now()-t)/100)/10+'s')
 }
}
Promise.all(Array.from({length:Number(process.env.THREADS||5)},batch)).catch(e=>{console.error(e);process.exit(1)})
