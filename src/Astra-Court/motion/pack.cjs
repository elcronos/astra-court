const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict')
const source=require('./source.cjs')
const table=fs.readFileSync(path.join(__dirname,'codebook.bin'))
const head=table.subarray(0,4608),plut=table.subarray(4608,4608+4096*256),clut=table.subarray(4608+4096*256)
const output=process.env.MOTION_OUT||path.join(__dirname,'../site/motion')
fs.mkdirSync(output,{recursive:true})
function pack(id){
 const list=[Buffer.from('AMC1'),head]
 for(let n=id*10;n<id*10+10;n++){
   const models=source(n),frameSize=Buffer.alloc(4)
   frameSize.writeUInt32LE(models.reduce((s,m)=>s+m.size,0))
   list.push(frameSize)
   for(let k=0;k<10;k++){
     const {header,count,patterns,crossing,colors,codes}=models[k]
     const shape=Buffer.alloc(count),rgb=Buffer.alloc(count),len=Buffer.alloc(2)
     len.writeUInt16LE(crossing.length)
     for(let i=0;i<count;i++){
       shape[i]=plut[patterns[i]*4096+(codes[i]>>4)]
       rgb[i]=clut[(k<5?0:65536)+colors[i]]
     }
     list.push(header,len,crossing,shape,rgb)
   }
 }
 const buffer=Buffer.concat(list)
 const file=path.join(output,id+'.bin')
 const compressed=zlib.gzipSync(buffer,{level:6})
 assert(compressed.length<3000000)
 fs.writeFileSync(file+'.tmp',compressed)
 fs.renameSync(file+'.tmp',file)
 console.log(id,buffer.length,compressed.length)
}
for(let n=Number(process.argv[2]||0);n<Number(process.argv[3]||70);n+=Number(process.argv[4]||1))pack(n)
