// Local classic scripts also work from file://. Decode the atlas on a
// background thread and keep just a few frames ahead of the playhead.
function createReader(T,notify){
 const loaded=new Map(),pending=new Set()
 let desired=195
 function release(){
  for(const [n,v] of loaded)if(n<desired-2||n>desired+7){
   v.photo?.map.dispose()
   v.photo?.map.image.close?.()
   loaded.delete(n)
  }
 }
 function decode(s){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s)
  const b=atob(s),out=new Uint8Array(b.length)
  for(let k=0;k<b.length;k++)out[k]=b.charCodeAt(k)
  return out
 }
 function atlasWorker(unpack){
  self.onmessage=async e=>{
   const {n,source}=e.data
   const blob=new Blob([unpack(source)],{type:'image/jpeg'})
   const result=await createImageBitmap(blob,{colorSpaceConversion:'none',premultiplyAlpha:'none'})
   self.postMessage({n,result},[result])
  }
 }
 const apply=(n,img)=>{
  const v=loaded.get(n)
  if(!v||v.photo){img.close?.();return}
  const map=new T.Texture(img)
  map.flipY=false;map.generateMipmaps=false;map.minFilter=T.LinearFilter
  map.needsUpdate=true
  v.photo={map,mat:v.mat}
  if(n===desired)notify()
 }
 let workers=[]
 function startWorker(){
  const body='('+atlasWorker.toString()+')('+decode.toString()+')'
  const url=URL.createObjectURL(new Blob([body],{type:'text/javascript'}))
  const worker=new Worker(url)
  URL.revokeObjectURL(url)
  worker.onmessage=e=>apply(e.data.n,e.data.result)
  worker.onerror=()=>{
   workers.forEach(w=>w.terminate());workers=[]
   for(const [key,val] of loaded)if(!val.photo)loaded.delete(key)
   notify()
  }
  return worker
 }
 if(window.Worker&&window.createImageBitmap){
  try{workers=[startWorker(),startWorker()]}catch(e){workers=[]}
 }
 window.astraFrame=(n,s,params,source)=>{
  pending.delete(n)
  if(n<desired-2||n>desired+7)return
  if(workers.length)workers[n%workers.length].postMessage({n,source})
  else{
   const img=new Image()
   img.onload=()=>apply(n,img)
   img.src='data:image/jpeg;base64,'+source
  }
  loaded.set(n,{bytes:decode(s),mat:new Float32Array(decode(params).buffer)})
  if(n===desired)notify()
 }
 function queue(n){
  if(n<0||n>=700||loaded.has(n)||pending.has(n))return
  pending.add(n)
  const el=document.createElement('script')
  el.src='world/frames-hq/'+n+'.js'
  el.onload=()=>el.remove()
  el.onerror=()=>{
   el.remove()
   if(n===desired){
    const info=document.getElementById('loading')
    info.hidden=false
    info.textContent='Keep Astra-World.html next to the world folder. Open both from the extracted ZIP.'
   }
  }
  document.head.append(el)
 }
 return (n,play)=>{
  desired=n;release()
  queue(n)
  if(play)for(let i=1;i<=5;i++)queue(n+i)
  else if(loaded.has(n)){queue(n+1);queue(n-1)}
  return [loaded.get(n),loaded.get(n)?.photo]
 }
}
