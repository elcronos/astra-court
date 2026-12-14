function gestures(canvas,{move,scale,pan,tap,reset,toggle,step,expand}){
 const pointers=new Map()
 let down=null
 const point=e=>new T.Vector2(e.clientX,e.clientY)
 canvas.onpointerdown=e=>{
   canvas.setPointerCapture(e.pointerId)
   pointers.set(e.pointerId,point(e));down=pointers.size===1&&e.button===0?point(e):null
 }
 canvas.onpointermove=e=>{
   const from=pointers.get(e.pointerId)
   if(!from)return
   const p=point(e),diff=p.clone().sub(from)
   if(down&&down.distanceTo(p)>4)down=null
   if(pointers.size===2){
     const other=[...pointers.values()].find(v=>v!==from)
     const before=other.distanceTo(from),after=other.distanceTo(p)
     if(Math.min(before,after)>8)scale(after/before)
     pan(diff.x*.5,diff.y*.5)
   }else if(e.buttons===2||e.shiftKey)pan(diff.x,diff.y)
   else if(!down){
     const unit=4.2/Math.max(380,Math.min(canvas.clientWidth,canvas.clientHeight))
     move(diff.x*unit,diff.y*unit*.75)
   }
   pointers.set(e.pointerId,p)
 }
 canvas.onpointerup=e=>{
   if(down&&point(e).distanceTo(down)<5){
     const r=canvas.getBoundingClientRect()
     tap(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height))
   }
   down=null;pointers.delete(e.pointerId)
 }
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{pointers.delete(e.pointerId);down=null}
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.addEventListener('wheel',e=>{e.preventDefault();scale(Math.exp(-.0015*e.deltaY))},{passive:false})
 document.addEventListener('keydown',e=>{
   if(document.querySelector('dialog[open]'))return
   if(e.key==='Escape'&&document.body.classList.contains('big'))expand()
   if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,button,a'))return
   const turn={ArrowUp:[0,.07],ArrowDown:[0,-.07],ArrowLeft:[-.12,0],ArrowRight:[.12,0]}[e.key]
   if(turn){e.preventDefault();move(...turn)}
   if(e.key==='+'||e.key==='=')scale(1.16)
   if(e.key==='-')scale(1/1.16)
   if(e.key==='Home')reset()
   if(e.key===' '){e.preventDefault();toggle()}
   if(e.key===',')step(-1)
   if(e.key==='.')step(1)
 })
}
const timeLabel=n=>(n/25).toFixed(2).padStart(5,'0')
const press=(b,on)=>b.setAttribute('aria-pressed',String(on))
const range=(input,v,max)=>{input.value=v;input.style.setProperty('--pct',100*v/max+'%')}
const keyMoments=[[0,'Opening pass'],[170,'One on one'],[195,'Corner shot'],[307,'Outlet pass'],[387,'Layup'],[475,'Fast break'],[658,'Final drive']]
function dialogs(jumpTo,onOpen,shareState){
 for(const dialog of document.querySelectorAll('dialog')){
   dialog.onclick=e=>{
     if(e.target!==dialog)return
     const r=dialog.getBoundingClientRect()
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
   }
 }
 for(const [n,title] of keyMoments){
   const tick=document.createElement('i')
   tick.style.left=(100*n/699)+'%';$('ticks').append(tick)
   const button=document.createElement('button')
   button.innerHTML='<b>'+timeLabel(n)+'</b>'+title+([170,475].includes(n)?'<small>Enhanced</small>':'')
   button.onclick=()=>{$('highlights').close();jumpTo(n)}
   $('choices').append(button)
 }
 for(const [id,name] of [['about','info'],['jump','highlights'],['share','sharing']]){
   $(id).onclick=()=>{
     onOpen()
     if(id==='share'){
       const {url,label}=shareState()
       $('link').value=url;$('feedback').textContent='';$('summary').textContent=label
     }
     $(name).showModal()
   }
 }
 $('link').onclick=()=>$('link').select()
 $('native').hidden=!navigator.share
 $('native').onclick=async()=>{
   try{await navigator.share({url:$('link').value,title:'Astra Court',text:$('summary').textContent})}
   catch(e){if(e.name!=='AbortError')$('feedback').textContent='Copy the link to share it instead.'}
 }
 $('copy').onclick=async()=>{
   try{await navigator.clipboard.writeText($('link').value);$('feedback').textContent='Link copied'}
   catch{$('link').select();$('feedback').textContent='Select Copy to save this link.'}
 }
}
