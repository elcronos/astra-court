const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict')
const dir=__dirname,dest=path.join(dir,'../site/detail')
const files=fs.readdirSync(dest)
assert.equal(files.length,698)
let total=0,max=0,min=1e6,vertices=0
for(let n=0;n<700;n++)if(n!==170&&n!==475){
 const [_,mesh,,pr]=fs.readFileSync(path.join(dir,'../../world/frames-hq/'+n+'.js'),'utf8').split('"')
 const data=Buffer.from(mesh,'base64'),projections=Buffer.from(pr,'base64').subarray(0,4320)
 const packet=fs.readFileSync(path.join(dest,n+'.bin')),end=4+packet.readUInt32LE()
 const meta=zlib.gunzipSync(packet.subarray(4,end))
 assert.equal(meta.compare(projections,0,4320,0,4320),0)
 let p=0,s=4320
 for(let k=0;k<10;k++){
  let count=data.readUInt16LE(p+12)
  assert.equal(count,meta.readUInt16LE(s))
  vertices+=count;p+=14;s+=2
  for(let j=0;j<count;j++){
   while(data[p++]&128);
   assert.equal(data.readUInt16LE(p+4),meta.readUInt16LE(s))
   p+=6;s+=2
  }
 }
 assert.equal(s,meta.length)
 const webp=packet.subarray(end)
 assert.equal(webp.readUInt32LE(4)+8,webp.length)
 assert.equal(webp.toString('ascii',0,4),'RIFF')
 assert.equal(webp.toString('ascii',8,16),'WEBPVP8X')
 assert(webp[20]&16)
 assert.equal(webp.readUIntLE(24,3)+1,1800)
 assert.equal(webp.readUIntLE(27,3)+1,2304)
 total+=packet.length
 max=Math.max(max,packet.length);min=Math.min(min,packet.length)
}
console.log({count:files.length,total,max,min,mean:Math.round(total/files.length),vertices})
