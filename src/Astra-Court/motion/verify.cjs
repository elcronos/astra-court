const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),source=require('./source.cjs')
const unpack=new Function(fs.readFileSync(path.join(__dirname,'unpack.js'),'utf8')+';return unpackMotion')()
;(async()=>{
 let total=0,size=0,packed=0,max=0,errP=0,errC=0,ms=0,faces=0
 let worstSpatial=0,worstColor=0,miss=0
 const pHist=new Uint32Array(256),cHist=new Uint32Array(50000)
 for(let id=0;id<70;id++){
   const packet=fs.readFileSync(path.join(__dirname,'../site/motion',id+'.bin'))
   const start=performance.now()
   const frames=await unpack(packet)
   ms+=performance.now()-start
   assert.equal(frames.length,10)
   packed+=packet.length;max=Math.max(max,packet.length)
   for(let f=0;f<10;f++){
     const n=id*10+f,bytes=frames[f],data=new DataView(bytes.buffer,bytes.byteOffset,bytes.length)
     size+=bytes.length
     let at=0
     const models=source(n)
     for(const m of models){
       assert(m.header.equals(bytes.subarray(at,at+14)));at+=14
       let cell=0
       for(let i=0;i<m.count;i++){
         let v=bytes[at++];cell+=v&127
         if(v&128){v=bytes[at++];cell+=(v&127)*128
          if(v&128){v=bytes[at++];cell+=(v&127)*16384;if(v&128)cell+=bytes[at++]*2097152}}
         const code=data.getUint16(at,true),rgb=data.getUint16(at+2,true),vis=data.getUint16(at+4,true)
         if(cell!==m.cells[i]||((code^m.codes[i])&15)||vis!==4095)throw Error('Mismatch in '+n)
         const flag=code&7
         faces+=2*((flag&1)+((flag>>1)&1)+(flag>>2))
         const a=m.codes[i],b=m.colors[i]
         const dx=(code>>4&15)-(a>>4&15),dy=(code>>8&15)-(a>>8&15),dz=(code>>12)-(a>>12)
         const dr=((rgb>>11)-(b>>11))*8,dg=((rgb>>5&63)-(b>>5&63))*4,db=((rgb&31)-(b&31))*8
         const dp=dx*dx+dy*dy+dz*dz,dc=dr*dr+dg*dg+db*db
         errP+=dp;errC+=dc
         if(dp>worstSpatial)worstSpatial=dp
         if(dc>worstColor)worstColor=dc
         if(dc>3*25*25)miss++
         pHist[dp]++;cHist[dc>>4]++
         at+=6;total++
       }
     }
     assert.equal(at,bytes.length)
   }
 }
 function quantile(hist,thresh){let i=0,s=0;for(let x of hist){s+=x;if(s>=thresh*total)return i;i++}}
 const result={frames:700,players:7000,vertices:total,triangles:faces,packedBytes:packed,unpackedBytes:size,maxPacket:max,averageUnpackMs:ms/70,
   positionRmsMM:1.3*Math.sqrt(errP/total),positionP99MM:1.3*Math.sqrt(quantile(pHist,.99)),positionMaxMM:1.3*Math.sqrt(worstSpatial),
   channelRms:Math.sqrt(errC/(3*total)),channelP99:4*Math.sqrt(quantile(cHist,.99)/3),worstColor:Math.sqrt(worstColor/3),over25Fraction:miss/total}
 console.log(result)
 fs.writeFileSync(path.join(__dirname,'quality.json'),JSON.stringify(result,null,2)+'\n')
})().catch(e=>{console.error(e);process.exitCode=1})
