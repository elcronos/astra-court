const $=id=>document.getElementById(id)
const note={
  50:"The back number and head align closely. Compare the outlines of the two shoes.",
  150:"An official blocks the left leg in this camera. The isolated mesh includes the hidden leg and an extra shape above the head.",
  170:"The back print is legible from the unseen angle. The left hand near the ball is incomplete. The ball is a separate object and excluded from this test.",
  250:"The rear foot and the arm in front of the body shift in the render. This frame has the largest colour error with photo detail.",
  350:"The trailing foot breaks away from the lower leg. A low colour error inside the shared region can hide this kind of geometry failure.",
  450:"Look at the hands and shoes. The capture preserves more detail in the fingers and laces than the reconstructed surface.",
  475:"This separately refined frame has the strongest silhouette overlap in the sample. The jersey number and the crossed legs line up closely.",
  550:"The ball leaves the player’s outline. Inspect the feet and left hand for missing detail.",
  650:"The hands overlap the ball and the defender partly merges with the head. The visible mask is uncertain around both hands."
}
const dialog=document.querySelector('dialog')
const pct=x=>(100*x).toFixed(1)+'%'
const num=x=>x.toFixed(2)
async function load(){
 const response=await fetch('metrics.json')
 if(!response.ok)throw Error('Scores unavailable')
 const {samples,mean}=await response.json()
 $('mean').textContent=pct(mean.iou)
 $('old').textContent=num(mean.baseMae)
 $('new').textContent=num(mean.mae)
 const query=new URL(location.href).searchParams
 let ix=samples.findIndex(s=>s.frame===Number(query.get('frame')))
 if(ix<0)ix=samples.findIndex(s=>s.frame===170)
 let base=false,mask=false
 const plot=samples.map((s,j)=>{
   const o=document.createElement('option')
   o.textContent=num(s.seconds)+'s';o.value=String(j);$('time').append(o)
   const b=document.createElement('button')
   b.title=pct(s.iou)+' at '+num(s.seconds)+' seconds'
   b.setAttribute('aria-label',b.title)
   const i=document.createElement('i'),bar=document.createElement('span')
   bar.style.height=pct(s.iou);i.append(bar)
   b.append(i,String(s.seconds))
   b.onclick=()=>draw(j)
   $('plot').append(b)
   return b
 })
 function draw(j){
   ix=(j+samples.length)%samples.length
   const s=samples[ix]
   $('time').value=String(ix)
   const source=mask?'cut':'sensor',type=base?'base':'detail'
   $('original').src=source+'-'+s.frame+'.png'
   $('prediction').src=type+'-'+s.frame+'.png'
   $('error').src=(base?'baseerror':'error')+'-'+s.frame+'.png'
   $('original').alt=mask?'Visible player mask':'Original view from camera 01'
   $('prediction').alt=base?'Vertex colour':'Photographic detail'
   $('mask').textContent=mask?'Raw':'Mask'
   $('mask').setAttribute('aria-pressed',String(mask))
   $('base').setAttribute('aria-pressed',String(base))
   $('detail').setAttribute('aria-pressed',String(!base))
   $('mae').textContent=num(base?s.baseMae:s.mae)
   $('psnr').textContent=num(base?s.basePsnr:s.psnr)
   $('iou').textContent=pct(s.iou)
   $('frameNote').textContent=note[s.frame]
   $('return').href='../?t='+s.seconds+'&view=court'
   $('return').textContent='← Replay at '+num(s.seconds)+'s'
   plot.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===ix)))
   if(location.protocol.startsWith('http'))history.replaceState(null,'','?frame='+s.frame)
 }
 $('time').onchange=e=>draw(Number(e.target.value))
 $('prev').onclick=()=>draw(ix-1)
 $('next').onclick=()=>draw(ix+1)
 $('mask').onclick=()=>{mask=!mask;draw(ix)}
 $('base').onclick=()=>{base=true;draw(ix)}
 $('detail').onclick=()=>{base=false;draw(ix)}
 for(const b of document.querySelectorAll('.photo')){
   b.onclick=()=>{
     const im=b.querySelector('img')
     dialog.querySelector('b').textContent=num(samples[ix].seconds)+'s · '+(b.id==='difference'?'Error map':b.id==='reference'?(mask?'Camera mask':'Camera 01'):(base?'Vertex colour':'Photo detail'))
     const target=dialog.querySelector('img')
     target.src=im.src;target.alt=im.alt
     dialog.showModal()
   }
 }
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 draw(ix)
}
load().catch(e=>{$('frameNote').textContent='The comparison could not load. Check your connection and refresh this page.';console.error(e)})
