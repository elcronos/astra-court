"""Pack the two-second, independent-angle replay as a standalone local page."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import base64
import cv2 as cv
from replay import root
page="""<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1, viewport-fit=cover"><title>ASTRA Replay · Guangzhou</title>
<style>
*{box-sizing:border-box}body{background:#070e14;color:#f7fafb;margin:0;font:15px system-ui;display:grid;min-height:100svh;align-content:center;justify-items:center;color-scheme:dark;--a:#6cffcf}
main{width:min(100%,calc((100svh - 172px)*.8),740px);min-width:min(405px,100%);padding:0 9px}section{position:relative;aspect-ratio:4/5;background:#111c26;overflow:hidden;isolation:isolate;cursor:ew-resize;touch-action:none;user-select:none;border-radius:12px}canvas{width:100%;height:100%;display:block}header,aside{position:absolute;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:18px;pointer-events:none}header{top:0;background:linear-gradient(#061018e6,transparent);padding-bottom:44px}strong{font:italic 950 19px system-ui;letter-spacing:-1px}strong b{color:var(--a);letter-spacing:-2px;margin-right:7px}small{font:600 11px monospace;letter-spacing:1px;color:var(--a);padding-left:8px}
aside{bottom:0;background:linear-gradient(transparent,#061018fa);padding-top:62px;font-size:13px}#mode{font:bold 12px monospace;letter-spacing:1px}button{font:bold 13px system-ui;border-radius:8px;border:1px solid #30414c;color:#fff;background:#14202c;height:37px;cursor:pointer;padding:0 12px}button:hover{border-color:var(--a)}button:first-child{background:var(--a);color:#0c1620;min-width:76px}nav{margin:9px 0 6px;display:flex;gap:6px;justify-content:space-between}label{display:flex;align-items:center;gap:13px;font:600 12px monospace;letter-spacing:1px;padding:4px 0}label span{width:50px}input{flex:1;min-width:0;margin:0;accent-color:var(--a);cursor:pointer;height:21px}output{color:var(--a);text-align:right;width:68px}details{font-size:12px;color:#a1b4c0;line-height:1.4;margin:7px 0}summary{cursor:pointer}a{color:inherit}button:focus-visible{outline:2px solid var(--a)}@media(max-width:380px){button{font-size:12px;padding:0 7px}}
</style>
<main><section id=stage><canvas width=560 height=700 aria-label="Recorded Guangzhou basketball shot"></canvas><header><strong><b>///</b>ASTRA<small>REPLAY</small></strong><span id=mode>PAUSED</span></header><aside><span>Drag across the court to rotate</span><span id=zoom>1.0×</span></aside></section>
<nav><button id=play>Play</button><button id=back aria-label="Previous frame">−1</button><button id=ahead aria-label="Next frame">+1</button><button id=tour>Orbit</button><button id=reset>Reset</button></nav>
<label><span>ANGLE</span><input type=range id=angle min=0 max=33 value=20><output id=cam></output></label>
<label><span>TIME</span><input type=range id=time min=155 max=204 value=178><output id=sec></output></label>
<details><summary>34 cameras · 25 fps · Controls and sources</summary>
<p>Drag horizontally for angle or vertically for zoom. The mouse wheel zooms too. Space plays and pauses. Left and right step frames, up and down change cameras. The shot clock blocks cameras 14 and 15.</p>
<p>Reframed and synchronised from <a href="https://huggingface.co/datasets/BestWJH/VRU_Basketball">AVS-VRU Guangzhou / Wu et al., Swift4D and LocalDyGS</a>, listed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. This private study uses recorded angles.</p></details></main>
<script id=media type=application/json>__DATA__</script>
<script>
const $=q=>document.getElementById(q),data=JSON.parse($('media').textContent);
$('media').remove();
const stage=$('stage'),canvas=document.querySelector('canvas'),g=canvas.getContext('2d');
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
let n=178,c=20,z=1,run='',first=0,from=0,token=0,drawn=0,playing=0,drag=null;
function paint(){
 const v=++token,img=new Image();
 img.onload=()=>{if(v<drawn)return;drawn=v;const w=560*z,h=700*z;g.drawImage(img,(560-w)/2,(700-h)*.4,w,h)};
 img.src='data:image/webp;base64,'+data[50*c+n-155];
 $('angle').value=c;$('time').value=n;$('cam').textContent='CAM '+String(c).padStart(2,'0');
 $('sec').textContent=(n/25).toFixed(2)+' s';$('zoom').textContent=z.toFixed(1)+'×';
 $('mode').textContent=run||'PAUSED';$('play').textContent=run?'Pause':'Play';
}
function stop(){cancelAnimationFrame(playing);run=''}
function step(v){stop();n=clamp(n+v,155,204);paint()}
function tick(now){
 const dt=now-first;let old=n*34+c;
 if(run==='PLAY'){n=Math.min(204,from+Math.floor(dt/40));if(n===204)stop()}
 else if(run==='ORBIT'){
 const x=Math.min(1,dt/4200);c=Math.round(from+((from<17?33:0)-from)*(.5-.5*Math.cos(Math.PI*x)));
 if(x===1)stop()}
 if(!run||old!==n*34+c)paint();
 if(run)playing=requestAnimationFrame(tick)
}
function start(kind){
 stop();if(kind==='PLAY'&&n===204)n=155;run=kind;first=performance.now();from=kind==='PLAY'?n:c;
 paint();playing=requestAnimationFrame(tick)
}
$('play').onclick=()=>run?step(0):start('PLAY');$('tour').onclick=()=>start('ORBIT');
$('reset').onclick=()=>{stop();n=178;c=20;z=1;paint()};
$('angle').oninput=e=>{stop();c=+e.target.value;paint()};$('time').oninput=e=>{stop();n=+e.target.value;paint()};
$('back').onclick=()=>step(-1);$('ahead').onclick=()=>step(1);
stage.onpointerdown=e=>{stop();stage.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,c,z];paint()};
stage.onpointermove=e=>{if(!drag)return;const [x,y,a,b]=drag;c=clamp(Math.round(a+38*(e.clientX-x)/stage.clientWidth),0,33);z=clamp(b+(y-e.clientY)/250,1,2.5);paint()};
stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=()=>{drag=null};
stage.onwheel=e=>{e.preventDefault();z=clamp(z-e.deltaY*.003,1,2.5);paint()};
window.onkeydown=e=>{
 if(e.target.tagName==='INPUT'||(e.target.tagName==='BUTTON'&&e.key===' '))return;
 if(e.key===' '){e.preventDefault();$('play').click()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')step(e.key==='ArrowLeft'?-1:1);
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();c=clamp(c+(e.key==='ArrowUp'?1:-1),0,33);step(0)}
};paint()
</script></html>"""
def pack(j):
 i,n=divmod(j,50)
 f=cv.imread(str(root/'player'/str(i)/f'{n+155}.jpg'))
 rgb=cv.resize(f,(560,700),interpolation=cv.INTER_AREA)
 return base64.b64encode(cv.imencode('.webp',rgb,[cv.IMWRITE_WEBP_QUALITY,79])[1]).decode()
with ThreadPoolExecutor(7) as pool,open('Astra-Replay.html','w') as out:
 a,b=page.split('__DATA__')
 out.write(a+'[')
 for i,asset in enumerate(pool.map(pack,range(34*50))):
  out.write((',' if i else '')+'"'+asset+'"')
 out.write(']'+b)
