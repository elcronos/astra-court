// Fast geometry for playback. The renderer upgrades a settled frame on demand.
function createStream(T,models,decode,moments,refresh){
 const motion=createMotion(),pinned=new Map(),loading=new Map()
 const special=n=>n===170||n===475
 let active=-1,extra=null,hd=null,epoch=0,refining=-1,detailKey='',cancel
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
 function show(n){
   if(n===active)return true
   const bytes=cached(n);if(!bytes)return false
   epoch++;cancel?.abort()
   freePacket(extra);extra=null;dispose(hd?.tex);hd=null
   detailKey='';refining=-1
   decode(bytes)
   for(const model of models){
     const u=model.material.uniforms
     u.usePhoto.value=0;u.frames.value=null
   }
   active=n
   return true
 }
 async function sharpen(n,focus){
   if(active!==n)return
   if(!extra){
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
         const response=await fetch('detail/'+n+'.bin',{signal:cancel.signal})
         if(!response.ok)throw Error('Missing detail '+n)
         result=await unpackDetail(T,await response.arrayBuffer())
       }
       if(active!==n||token!==epoch){freePacket(result);return}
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
   const key=n+'-'+focus
   if(detailKey===key)return
   detailKey=key
   try{
     const tex=await texture(key+'-hd',true)
     if(active!==n||detailKey!==key||!extra?.maps){dispose(tex);return}
     if(hd){
       models[hd.k].material.uniforms.frames.value=extra.maps[hd.k]
       dispose(hd.tex)
     }
     hd={k:focus,tex}
     models[focus].material.uniforms.frames.value=tex
     refresh()
   }catch{if(detailKey===key)detailKey=''}
 }
 return {show,request,sharpen,warm(n){
   motion.warm(n)
   if(special(n)&&!motion.get(n))motion.load(n).catch(()=>{})
   for(const marker of [170,475])if(n<marker&&marker-n<=12)request(marker).catch(()=>{})
 },get frame(){return active},get detailed(){return !!extra}}
}
