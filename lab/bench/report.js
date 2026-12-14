const el=id=>document.getElementById(id)
const format=x=>x.toFixed(2),pct=x=>(100*x).toFixed(1)+'%'
const modes=['without','fused','rigged']
const labels={without:'Baseline',fused:'Fusion',rigged:'Rigged'}
async function run(){
 const response=await fetch('metrics.json')
 if(!response.ok)throw Error('Could not load measurements')
 const {mean,samples,framesWithLowerErrorAfterFusion:count}=await response.json()
 const q=new URLSearchParams(location.search)
 let mode=q.get('mode')==='without'?'without':'fused',masked=true
 let index=samples.findIndex(s=>s.frame===Number(q.get('frame')))
 if(index<0)index=samples.findIndex(s=>s.frame===170)
 function fill(table,metrics){
  table.innerHTML='<thead><tr><th>Method</th><th>Overlap</th><th>RGB error</th><th>Shared</th></tr></thead>'
  const tbody=table.createTBody()
  for(const key of modes){
   const v=metrics[key],tr=tbody.insertRow()
   if(key===mode)tr.className='active'
   for(const text of [labels[key],pct(v.iou),format(v.mae),format(v.sharedMae)])tr.insertCell().textContent=text
  }
 }
 for(const [i,s] of samples.entries())el('time').add(new Option(format(s.seconds)+' s',i))
 const change=mean.fused.mae-mean.without.mae
 el('temporal').textContent='Temporal fusion reduced colour error at '+count+' of '+samples.length+' moments. Across all nine, the mean error '+(change>0?'rose':'fell')+' from '+format(mean.without.mae)+' to '+format(mean.fused.mae)+'. '+(change>=0?'There was no average improvement on this camera.':'This result applies only to these selected moments.')
 function draw(i){
  index=(i+samples.length)%samples.length
  const s=samples[index],n=s.frame
  el('time').value=index
  const m=mode==='fused'
  el('sensor').src='../validation/'+(masked?'cut':'sensor')+'-'+n+'.png'
  el('mask').textContent=masked?'Raw':'Mask'
  el('mask').setAttribute('aria-pressed',String(masked))
  el('capture').src=(m?'fused':'../validation/detail')+'-'+n+'.png'
  el('capture').alt=m?'Captured mesh with temporal fusion':'Baseline capture without temporal fusion'
  el('method').innerHTML='<span>02</span>'+labels[mode]
  el('rigged').src='rigged-'+n+'.png'
  el('sample').textContent='Frame '+n+' · '+format(s.seconds)+'s'
  el('return').textContent='← Replay at '+format(s.seconds)+'s'
  el('return').href='../?view=court&t='+format(s.seconds)+'&layer='+(m?'fusion':'capture')
  el('comparison').textContent=(m?'Optional fusion adds texture information from other moments.':'Baseline uses the paused photographic detail from this instant.')+' Both share the same silhouette. The rig uses joint positions from this frame.'
  el('without').setAttribute('aria-pressed',String(!m));el('fused').setAttribute('aria-pressed',String(m))
  fill(el('moment'),s);fill(el('mean'),mean)
  history.replaceState(null,'','?frame='+n+'&mode='+mode)
 }
 el('prev').onclick=()=>draw(index-1);el('next').onclick=()=>draw(index+1)
 el('time').onchange=()=>draw(Number(el('time').value))
 for(const key of ['without','fused'])el(key).onclick=()=>{mode=key;draw(index)}
 el('mask').onclick=()=>{masked=!masked;draw(index)}
 const big=document.querySelector('dialog')
 for(const b of document.querySelectorAll('.photo'))b.onclick=()=>{
  const img=b.querySelector('img')
  big.querySelector('img').src=img.src
  big.querySelector('img').alt=big.querySelector('b').textContent=img.alt
  big.showModal()
 }
 big.onclick=e=>{if(e.target===big)big.close()}
 big.querySelector('button').onclick=()=>big.close()
 draw(index)
}
run().catch(e=>{console.error(e);el('comparison').textContent='The measurements could not load. Refresh to retry.'})
