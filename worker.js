// Recreate a surface net from scan-line intervals in a 128 × 160 × 128 lattice.
// Occupancy is packed into 32-bit lanes. Only rows touched by a boundary are traversed.
function expandSurface(crossings,emit,occupied=new Uint32Array(4*160*128)){
 let lo=1e9,hi=0,row=0
 for(let j=0;j<crossings.length;){
   let v=crossings[j++]
   row+=v&127
   if(v&128)row+=128*crossings[j++]
   lo=Math.min(lo,row)
   hi=row
   const first=crossings[j++]+1,last=crossings[j++]+1
   const x0=first>>5,x1=last>>5
   occupied[4*row+x0]^=-1<<(first&31)
   for(let i=x0+1;i<=x1;i++)occupied[4*row+i]^=-1
   occupied[4*row+x1]^=-1<<(last&31)
 }
 for(let row=lo-161;row<=hi;row++){
  const i=row*4
  for(let lane=0;lane<4;lane++){
   const p=i+lane
   const a=occupied[p],b=occupied[p+4],c=occupied[p+640],d=occupied[p+644]
   const ax=a>>>1|occupied[p+1]<<31,bx=b>>>1|occupied[p+5]<<31,cx=c>>>1|occupied[p+641]<<31,dx=d>>>1|occupied[p+645]<<31
   let mixed=(a|b|c|d|ax|bx|cx|dx)^(a&b&c&d&ax&bx&cx&dx)
   while(mixed){
     const bit=31-Math.clz32(mixed&-mixed)
     const pattern=(a>>bit&1)|(ax>>bit&1)<<1|(b>>bit&1)<<2|(bx>>bit&1)<<3|(c>>bit&1)<<4|(cx>>bit&1)<<5|(d>>bit&1)<<6|(dx>>bit&1)<<7
     const flags=((a>>bit&1)<<3)|((a^ax)>>bit&1)|((a^b)>>bit&1)<<1|((a^c)>>bit&1)<<2
     emit((p<<5)+bit,pattern,flags)
     mixed&=mixed-1
   }
  }
 }
 occupied.fill(0,lo*4,hi*4+4)
}

// A packet covers 400 ms and is independently seekable. Untagged HTTP gzip
// encodings can reach this function either inflated or still compressed.
async function unpackMotion(raw){
 let bytes=raw instanceof Uint8Array?raw:new Uint8Array(raw)
 if(bytes[0]===31&&bytes[1]===139){
   const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
   bytes=new Uint8Array(await new Response(stream).arrayBuffer())
 }
 const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.length)
 if(data.getUint32(0,true)!==0x31434d41)throw Error('Invalid motion packet')
 const table=new Uint16Array(2304)
 for(let i=0;i<table.length;i++)table[i]=data.getUint16(4+i*2,true)
 let start=4+table.byteLength
 const occupied=new Uint32Array(4*160*128)
 const frames=[]
 for(let f=0;f<10;f++){
   const frame=new Uint8Array(data.getUint32(start,true));start+=4
   let out=0
   for(let k=0;k<10;k++){
    frame.set(bytes.subarray(start,start+14),out);out+=14
    const count=data.getUint16(start+12,true)
    const span=data.getUint16(start+14,true)
    start+=16
    const shape=start+span,color=shape+count
    const palette=k<5?2048:2176
    let previous=0,j=0
    expandSurface(bytes.subarray(start,shape),(cell,pattern,flags)=>{
     let delta=cell-previous
     previous=cell
     while(delta>=128){frame[out++]=(delta&127)|128;delta>>>=7}
     frame[out++]=delta
     const code=flags|table[pattern*8+bytes[shape+j]]<<4
     const rgb=table[palette+bytes[color+j]]
     frame[out++]=code;frame[out++]=code>>8
     frame[out++]=rgb;frame[out++]=rgb>>8
     frame[out++]=255;frame[out++]=15
     j++
    },occupied)
    if(j!==count)throw Error('Incomplete surface')
    start=color+count
   }
   if(out!==frame.length)throw Error('Invalid surface size')
   frames.push(frame)
 }
 if(start!==bytes.length)throw Error('Truncated motion packet')
 return frames
}

self.onmessage=async event=>{
 const {id,bytes}=event.data
 try{
   const frames=await unpackMotion(bytes)
   self.postMessage({id,frames},frames.map(frame=>frame.buffer))
 }catch(err){self.postMessage({id,error:String(err)})}
}
