// The player and vertex order matches the motion packet. A texture is shared
// across all ten meshes. Its 120 tiles run camera first, then player.
async function unpackDetail(T,arrayBuffer){
  const bytes=arrayBuffer instanceof Uint8Array?arrayBuffer:new Uint8Array(arrayBuffer)
  const end=4+new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true)
  if(end<14||end>=bytes.length)throw Error('Invalid detail header')
  const stream=new Blob([bytes.subarray(4,end)]).stream().pipeThrough(new DecompressionStream('gzip'))
  const data=await new Response(stream).arrayBuffer()
  const projections=new Float32Array(data,0,1080)
  const words=new Uint16Array(data,projections.byteLength)
  const witnesses=[]
  let pos=0
  for(let k=0;k<10;k++){
    const count=words[pos++]
    if(!count||count>30000||pos+count>words.length)throw Error('Invalid detail mesh')
    witnesses.push(words.subarray(pos,pos+count))
    pos+=count
  }
  if(pos!==words.length)throw Error('Mismatched camera data')
  const image=new Blob([bytes.subarray(end)],{type:'image/webp'})
  let bitmap
  try{
    bitmap=await createImageBitmap(image,{colorSpaceConversion:'none',premultiplyAlpha:'none'})
  }catch{
    const url=URL.createObjectURL(image)
    try{
      bitmap=new Image()
      bitmap.src=url
      await bitmap.decode()
    }finally{URL.revokeObjectURL(url)}
  }
  const texture=new T.Texture(bitmap)
  texture.flipY=false
  texture.generateMipmaps=false
  texture.minFilter=T.LinearFilter
  texture.needsUpdate=true
  return {texture,projections,witnesses}
}
