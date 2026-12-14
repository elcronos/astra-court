// Fast geometry for playback. The renderer upgrades a settled frame on demand.
function createStream(T,models,decode,moments,refresh,nativeTiles=false){
 const motion=createMotion(),pinned=new Map(),loading=new Map()
 const special=n=>n===170||n===475
 let active=-1,requested=-1,extra=null,hd=null,epoch=0,refining=-1,detailKey='',cancel
 const dispose=tex=>{if(tex){tex.dispose();tex.image.close?.()}}
 const freePacket=packet=>{
   if(!packet)return
   if(packet.texture)dispose(packet.texture)
   packet.maps?.forEach(dispose)
 }
 function request(n){
   if(!special(n))return motion.load(n)
   if(pinned.has(n))return Promise.resolve(pinned.get(n))
   if(!loading.has(n)){
     const task=get(n+'.bin','arrayBuffer').then(buf=>{
       const entry={bytes:new Uint8Array(buf,4320),projections:new Float32Array(buf,0,1080)}
       pinned.set(n,entry);return entry
     }).finally(()=>loading.delete(n))
     loading.set(n,task)
   }
   return loading.get(n)
 }
 const cached=n=>special(n)?pinned.get(n)?.bytes:motion.get(n)
 async function detailPacket(n,signal){
   async function read(folder,requestSignal){
     const response=await fetch(folder+'/'+n+'.bin',{signal:requestSignal})
     if(!response.ok)throw Error('Missing detail '+n+' ('+response.status+')')
     return unpackDetail(T,await response.arrayBuffer())
   }
   if(nativeTiles&&(n===367||n===667)){
     // Try the original camera resolution on these two frames only. Fetch a
     // standard packet if the experiment is unavailable or too slow to load.
     const nativeRequest=new AbortController()
     const stop=()=>nativeRequest.abort(),timer=setTimeout(stop,6000)
     signal.addEventListener('abort',stop,{once:true})
     try{
       const result=await read('lab/detail-hq',nativeRequest.signal)
       const {width,height}=result.texture.image
       if(width===2400&&height===3072){
         result.native=true
         return result
       }
       freePacket(result)
     }catch(e){
       if(signal.aborted)throw e
     }finally{
       clearTimeout(timer)
       signal.removeEventListener('abort',stop)
     }
   }
   return read('detail',signal)
 }
 function show(n){
   // A scrub invalidates in-flight work even if the destination geometry
   // is still downloading. Leave the last displayed texture intact meanwhile.
   if(n!==requested){
     requested=n;epoch++;cancel?.abort();cancel=null
     refining=-1;detailKey=''
   }
   if(n===active)return true
   const bytes=cached(n);if(!bytes)return false
   freePacket(extra);extra=null;dispose(hd?.tex);hd=null
   decode(bytes)
   for(const model of models){
     const u=model.material.uniforms
     u.usePhoto.value=0;u.frames.value=null
   }
   active=n
   return true
 }
 async function sharpen(n,focus,replace=false){
   if(active!==n||requested!==n)return
   if(!extra||replace){
     if(refining===n)return
     const token=epoch
     refining=n
     let result
     try{
       if(special(n)){
         const maps=await Promise.all(models.map((_,i)=>texture(n+'-'+i,true)))
         result={maps,projections:pinned.get(n).projections}
       }else{
         cancel=new AbortController()
         result=await detailPacket(n,cancel.signal)
       }
       if(active!==n||token!==epoch){freePacket(result);return}
       // Keep the previous texture visible while switching detail levels.
       freePacket(extra)
       extra=result
       models.forEach((m,k)=>{
         const u=m.material.uniforms
         u.frames.value=extra.maps?extra.maps[k]:extra.texture
         u.surface.value=extra.maps?-1:k
         u.projections.value.set(extra.projections.subarray(108*k,108*k+108))
         u.usePhoto.value=1
         if(extra.witnesses){
           const att=m.geometry.attributes.witnesses
           att.array.set(extra.witnesses[k]);att.needsUpdate=true
         }
       })
       refresh()
     }catch(e){
       if(e.name!=='AbortError')console.warn('Retaining fused colour',e)
       return
     }finally{if(epoch===token)refining=-1}
   }
   if(!extra?.maps||focus<0||active!==n)return
   const key=n+'-'+focus,token=epoch
   if(detailKey===key)return
   detailKey=key
   try{
     const tex=await texture(key+'-hd',true)
     if(token!==epoch||active!==n||detailKey!==key||!extra?.maps){dispose(tex);return}
     if(hd){
       models[hd.k].material.uniforms.frames.value=extra.maps[hd.k]
       dispose(hd.tex)
     }
     hd={k:focus,tex}
     models[focus].material.uniforms.frames.value=tex
     refresh()
   }catch{if(token===epoch&&detailKey===key)detailKey=''}
 }
 async function setNative(value){
   nativeTiles=value
   if((active!==367&&active!==667)||requested!==active)return
   if(!extra||refining===active||!!extra.native===value)return
   await sharpen(active,0,true)
 }
 return {show,request,sharpen,setNative,warm(n){
   motion.warm(n)
   if(special(n)&&!motion.get(n))motion.load(n).catch(()=>{})
   for(const marker of [170,475])if(n<marker&&marker-n<=12)request(marker).catch(()=>{})
 },get frame(){return active},get detailed(){return !!extra},get nativeDetail(){return !!extra?.native}}
}
