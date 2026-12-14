const fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync(path.join(__dirname,'unpack.js'),'utf8')
fs.writeFileSync(path.join(__dirname,'../site/worker.js'),source+`
self.onmessage=async event=>{
 const {id,bytes}=event.data
 try{
   const frames=await unpackMotion(bytes)
   self.postMessage({id,frames},frames.map(frame=>frame.buffer))
 }catch(err){self.postMessage({id,error:String(err)})}
}
`)
