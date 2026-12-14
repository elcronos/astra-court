const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),expandSurface=new Function(fs.readFileSync(path.join(__dirname,'unpack.js'),'utf8')+';return expandSurface')()
const sourceFrame=n=>{
 const bytes=Buffer.from(fs.readFileSync(path.resolve(__dirname,'../../world/frames-hq/'+n+'.js'),'utf8').split('"',2)[1],'base64')
 let at=0
 return Array.from({length:10},(_,k)=>{
   const start=at,header=bytes.subarray(at,at+14),count=bytes.readUInt16LE(at+12);at+=14
   const cells=new Uint32Array(count),codes=new Uint16Array(count),colors=new Uint16Array(count),patterns=new Uint8Array(count)
   let cell=0,row=0,open=-1
   const crossing=[]
   for(let j=0;j<count;j++){
    let v=bytes[at++];cell+=v&127
    if(v&128){v=bytes[at++];cell+=(v&127)*128
      if(v&128){v=bytes[at++];cell+=(v&127)*16384
      if(v&128)cell+=bytes[at++]*2097152}}
    const code=bytes.readUInt16LE(at)
    cells[j]=cell;codes[j]=code;colors[j]=bytes.readUInt16LE(at+2);at+=6
    if(code&1){
      if(open===-1){
        const next=cell>>7,delta=next-row
        if(delta>127)crossing.push(delta&127|128,delta>>7)
        else crossing.push(delta)
        row=next
        open=cell&127
      }else{
        if(row!==(cell>>7))throw Error('unpaired scan crossings')
        crossing.push(open,cell&127);open=-1
      }
    }
   }
   assert.equal(open,-1)
   let check=0
   expandSurface(crossing,(cell,pattern,flags)=>{
     if(cell!==cells[check]||flags!==(codes[check]&15))throw Error('surface mismatch '+[n,k,check,cell,cells[check],flags,codes[check]&15])
     patterns[check++]=pattern
   })
   assert.equal(check,count)
   return {header,count,cells,codes,colors,patterns,crossing:Buffer.from(crossing),size:at-start}
 })
}
module.exports=sourceFrame
