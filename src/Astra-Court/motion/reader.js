// Packet I/O is separate from the display loop. Keep only the previous packet,
// the current packet and up to two forward packets (about 30 MB total).
function createMotion(){
 const cache=new Map(),pending=new Map(),jobs=new Map(),queue=[]
 let worker=null,serial=0,active=0,focus=-1,warmed=-1
 function fallback(){
   if(worker)worker.terminate()
   worker=null
   for(const job of jobs.values()){
     clearTimeout(job.timer)
     unpackMotion(job.bytes).then(job.resolve,job.reject)
   }
   jobs.clear()
 }
 if(typeof Worker==='function'){
   try{
     worker=new Worker('worker.js')
     worker.onmessage=event=>{
       const {id,frames,error}=event.data
       const job=jobs.get(id)
       if(!job)return
       clearTimeout(job.timer)
       jobs.delete(id)
       if(error)unpackMotion(job.bytes).then(job.resolve,job.reject)
       else job.resolve(frames)
     }
     worker.onerror=event=>{event.preventDefault();fallback()}
     worker.onmessageerror=fallback
   }catch{fallback()}
 }
 function decode(bytes){
   if(!worker)return unpackMotion(bytes)
   return new Promise((resolve,reject)=>{
     const id=++serial,timer=setTimeout(fallback,10000)
     jobs.set(id,{resolve,reject,timer,bytes})
     // Keep a compressed copy until the worker replies so fallback needs no network.
     try{worker.postMessage({id,bytes})}catch{fallback()}
   })
 }
 function packet(n){
   if(!Number.isInteger(n)||n<0||n>=700)throw RangeError('Frame outside the 28-second replay')
   return Math.floor(n/10)
 }
 function nearby(i){return i>=focus-1&&i<=focus+2}
 function select(i){
   if(i===focus)return
   focus=i;warmed=-1
   for(const key of cache.keys())if(!nearby(key))cache.delete(key)
   for(const task of pending.values()){
     if(task.speculative&&!nearby(task.i)){
       task.controller.abort()
       pending.delete(task.i)
     }
   }
 }
 async function read(task){
   const {i,controller}=task
   const timeout=setTimeout(()=>controller.abort(),30000)
   try{
     const response=await fetch('motion/'+i+'.bin',{signal:controller.signal})
     if(!response.ok)throw Error('Motion packet '+i+' returned '+response.status)
     const bytes=await response.arrayBuffer()
     if(controller.signal.aborted)throw Error('Motion request cancelled')
     const frames=await decode(bytes)
     if(nearby(i)&&!controller.signal.aborted)cache.set(i,frames)
     task.resolve(frames)
   }catch(error){task.reject(error)}
   finally{
     clearTimeout(timeout)
     if(pending.get(i)===task)pending.delete(i)
     active--;pump()
   }
 }
 function pump(){
   while(active<3&&queue.length){
     const task=queue.shift()
     if(task.controller.signal.aborted){task.resolve([]);continue}
     active++
     read(task)
   }
 }
 function request(i,speculative){
   if(cache.has(i))return Promise.resolve(cache.get(i))
   let task=pending.get(i)
   if(task){
     if(!speculative)task.speculative=false
     return task.promise
   }
   task={i,speculative,controller:new AbortController()}
   task.promise=new Promise((resolve,reject)=>{task.resolve=resolve;task.reject=reject})
   pending.set(i,task)
   if(speculative)queue.push(task)
   else queue.unshift(task)
   pump()
   return task.promise
 }
 return {
   get(n){return cache.get(packet(n))?.[n%10]},
   async load(n){
     const i=packet(n)
     select(i)
     return (await request(i,false))[n%10]
   },
   warm(n){
     const i=packet(n)
     select(i)
     if(i===warmed)return
     warmed=i
     for(let j=i+1;j<=i+2&&j<70;j++){
       // The next direct load will retry a failed speculative request.
       request(j,true).catch(()=>{})
     }
   }
 }
}
