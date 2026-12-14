const fs=require('node:fs')
const read=name=>fs.readFileSync('/tmp/astra-sr-3d/'+name,'utf8')
let s=read('main.js')
.replace('const vol=volumes(T,scene,stations)','const scenes=[scene,new T.Scene()], pair=scenes.map(item=>volumes(T,item,stations))')
.replace('function(src){','function(src,type="jpeg"){')
.replace("img.src='data:image/jpeg;base64,'+src","img.src='data:image/'+type+';base64,'+src")
.replace('f.org=await load(f.photo);f.enh=f.sr?await load(f.sr):f.org;f.hy=f.hybrid?await load(f.hybrid):f.org',`f.data=unpack(f.refined);[f.enh,f.hy,f.gate,f.mask]=await Promise.all([load(f.sr),load(f.hybrid),load(f.guard,'png'),load(f.alpha,'png')])`)
.replace('mode=0,preset=1','mode=0,preset=0')
.replace('vol.photo(sr?(hybrid?frame.hy:frame.enh):frame.org,frame.proj)','const vol=pair[+sr];vol.photo(hybrid?frame.hy:frame.enh,frame.proj)')
.replace('vol.models[0].material.uniforms.enhanced.value=sr&&frame.sr?1:0','const u=vol.models[0].material.uniforms;u.segmented.value=+sr;u.guard.value=frame.gate')
.replace('renderer.render(scene,camera)','renderer.render(scenes[+sr],camera)')
.replace('vol.decode(frame.bin)','pair[0].decode(frame.bin);pair[1].decode(frame.data);displayMask()')
.replace(/   \\$\('modelname'\).textContent=.*\n/,'')
.replace("   $('modelname').textContent=hybrid?'Hybrid · 9 frames':'Super-resolution'","   displayMask()")
.replace('setFrame(1);resize()',`const cam=$('cam'), overlay=$('overlay')
 for(let i=0;i<12;i++)cam.add(new Option('Camera '+String(3*i).padStart(2,'0'),i))
 cam.value=1
 function displayMask(){
   const idx=+cam.value, x=idx%4*320,y=Math.floor(idx/4)*768
   const sheet=(hybrid?frame.hy:frame.enh).image
   const ct=overlay.getContext('2d')
   ct.clearRect(0,0,overlay.width,overlay.height)
   const tile=(img,k)=>ct.drawImage(img,x,y+192,320,556,320*k,0,320,556)
   tile(sheet,0);tile(frame.mask.image,1);tile(sheet,2)
   const px=ct.getImageData(320,0,640,556),buf=px.data
   for(let i=0;i<556;i++)for(let j=0;j<320;j++){const p=(i*640+j)*4;buf[p+1283]=buf[p]}
   ct.putImageData(px,320,0)
   const blocked=(frame.n===170&&idx===6)||(frame.n===475&&idx===2)
   $('status').textContent=blocked?'This obstructed view was excluded.':'The ball and other players are excluded where possible.'
 }
 cam.onchange=displayMask
 $('prev').onclick=()=>{cam.value=(+cam.value+11)%12;displayMask()}
 $('next').onclick=()=>{cam.value=(+cam.value+1)%12;displayMask()}
 $('inspect').onclick=()=>{
  const on=$('masks').hidden
  $('masks').hidden=!on;$('view').hidden=on
  $('inspect').textContent=on?'Return to 3D':'Inspect masks'
  if(!on)resize()
 }
 setFrame(1);resize()`)
.replace('   const ratio=Math.min','   if(!canvas.clientWidth||!canvas.clientHeight)return;const ratio=Math.min')
.replace('   const w=canvas.width','   if(!target)return;const w=canvas.width')
fs.writeFileSync('viewer/main.js',s)
let h=read('index.html').replace('3D texture comparison','Player masks').replace('3D TEXTURE STUDY','PLAYER SEGMENTATION').replace('White #9 in 3D','White #9 · Mask comparison').replace('Same mesh and lighting. Only the player textures change.','Same source textures. Compare the original cutout with the refitted mesh.').replace('<div class="params">','<div class="params"><button id="inspect">Inspect masks</button>')
.replace('<section>','<section id="view">').replace('>Original</span>','>Previous</span>').replace('>Super-resolution</span>','>Segmented</span>').replace('>Original</button>','>Previous</button>').replace('>Enhanced</button>','>Segmented</button>')
.replace('AI can infer fine details.','Two still moments with guided masks and pose corrections.')
.replace('</style>',`#inspect{border:1px solid #395647;color:var(--mint);background:#142b26;white-space:nowrap;min-height:43px}
#inspect:hover{background:#21463e}
#masks{padding:14px 20px 16px;text-align:center}
#overlay{width:100%;height:auto;max-width:min(100%,99vh);display:block;cursor:default;touch-action:auto;background:radial-gradient(#304452,#19232e)}
#inspectgrid{margin:auto;width:min(100%,99vh);overflow:hidden;border-radius:9px}
.columns{display:grid;grid-template-columns:repeat(3,1fr);font-weight:600;font-size:14px;padding:7px 0 12px}
#maskActions{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:12px}
#maskActions button{background:#223341;font-size:17px}
#status{font-size:13px;margin-top:12px}
@media(max-width:1090px){.line{flex-direction:column;align-items:start;gap:14px}}
@media(max-width:600px){.params{flex-wrap:wrap}#inspect{order:3;min-height:32px}#stage{height:clamp(275px,44svh,445px)}#masks{padding:9px 4px}.columns{font-size:12px}#inspect{width:100%}}
</style>`)
.replace('<footer>',`<section id="masks" hidden><div id="inspectgrid"><div class="columns"><span>Source crop</span><span>Player mask</span><span>Cutout</span></div><canvas id="overlay" width="960" height="556" aria-label="Super-resolved camera crop and its player mask"></canvas></div>
<div id="maskActions"><button id="prev" aria-label="Previous camera">‹</button><select aria-label="Camera" id="cam"></select><button id="next" aria-label="Next camera">›</button></div>
<p id="status" role="status"></p></section>
<footer>`)
fs.writeFileSync('viewer/index.html',h)
