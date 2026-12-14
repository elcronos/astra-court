// Original vector artwork. Coordinates on a 1000 x 1000 flat pattern, seen
// from outside. All colour choices are estimates, not manufacturer values.
const N=1024
const violet='#503771', dark='#382551', gold='#e5b643', ochre='#ca8b34', teal='#19485a', white='#eaebee'
function canvas(size=N){
  const paper=document.createElement('canvas')
  paper.width=paper.height=size
  return paper.getContext('2d',{willReadFrequently:true})
}
function art(back){
  const c=canvas()
  c.scale(N/1000,N/1000)
  c.fillStyle=white
  c.fillRect(0,0,1000,1000)
  function path(d,fill,stroke,width=1){
    const p=new Path2D(d)
    if(fill){c.fillStyle=fill;c.fill(p,'evenodd')}
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  }
  function text(s,x,y,w,h,colour,family='Arial',weight='900'){
    c.save()
    c.font=weight+' 100px "'+family+'", sans-serif'
    c.fillStyle=colour
    const m=c.measureText(s)
    c.translate(x,y)
    c.scale(w/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
    c.fillText(s,(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)
    c.restore()
  }
  function pair(draw,width=1000){
    for(const dir of [1,-1]){
      c.save(); if(dir<0){c.translate(width,0);c.scale(-1,1)}
      draw();c.restore()
    }
  }
  function nine(y,h){
    c.save();c.translate(500,y);c.scale(h/200,h/200)
    // White counter, rounded shoulders, squared terminal and gold keyline.
    const figure='M -53 48 L -21 48 L -21 55 Q -21 71 0 71 Q 21 71 21 51 L 21 8 Q 11 17 -11 17 Q -54 17 -54 -26 L -54 -53 Q -54 -98 0 -98 Q 54 -98 54 -53 L 54 51 Q 54 98 0 98 Q -53 98 -53 57 Z M -21 -53 L -21 -28 Q -21 -12 0 -12 Q 21 -12 21 -28 L 21 -53 Q 21 -70 0 -70 Q -21 -70 -21 -53 Z'
    c.lineJoin='round'
    path(figure,violet,gold,8)
    path(figure,violet,dark,1.4)
    c.restore()
  }
  function emblem(){
    // Crossed, abstract purple and gold strokes behind an arched scroll.
    c.save()
    c.translate(500,733)
    pair(()=>{
      path('M-197 -199 L-159 -193 L105 81 L87 96 L-178 -162 Z',violet,white,6)
      path('M-197 -199 L-159 -193 L-146 -178 L-172 -157 Z',gold)
      path('M-162 -165 L78 77',null,'#baadd7',4)
      path('M-167 77 Q-143 63 -133 54 L-115 74 L-153 110 L-167 110Z',violet,gold,3)
      path('M-147 50 Q-124 55 -98 79 L-85 70 Q-109 46 -145 39Z',dark,gold,3)
      path('M-96 18 L-25 -23 L-11 -13 L-73 34 L-148 29 L-117 22 L-123 14Z',violet,white,2)
      path('M-197 -78 L-232 -42 L-192 -7 L-166 -36Z',ochre,white,4)
      path('M-206 -76 L-194 -39 L-166 -39Z',dark)
    },0)
    path('M-208 -103 Q0 -188 208 -103 L175 -37 Q0 -112 -175 -37 Z',gold,white,6)
    path('M-195 -97 Q0 -177 195 -97 M-172 -48 Q0 -119 172 -48',null,ochre,2.5)
    const letters='ROYAL FIGHTERS'
    for(let i=0;i<letters.length;i++){
      const x=(i-(letters.length-1)*.5)*24
      if(letters[i]==' ')continue
      c.save(); c.translate(x,-108+.00117*x*x);c.rotate(Math.atan(.00234*x))
      text(letters[i],0,0,letters[i]==='I'?7:18,42,dark,'Helvetica Neue',800)
      c.restore()
    }
    c.translate(0,61)
    c.beginPath(); c.arc(0,0,58,0,Math.PI*2);c.fillStyle=gold;c.fill()
    c.strokeStyle=white;c.lineWidth=5;c.stroke()
    path('M-4 -52 L-4 -6 L-51 -6 Q-45 -45 -4 -52 M4 -52 Q47 -45 51 -6 L4 -6 Z M-52 3 L-4 3 L-4 51 Q-48 44 -52 3 M4 3 L52 3 Q46 46 4 51Z',violet)
    path('M-36 -42 Q4 -3 -35 42 M36 -42 Q-3 -3 35 42',null,gold,6)
    c.restore()
  }
  // Topstitching. The physical rolled edges are separate geometry.
  c.strokeStyle='#c7cbd0';c.lineWidth=1.5;c.setLineDash([4,2])
  for(const y of [975,982]){
    c.beginPath(); c.moveTo(0,y);c.lineTo(1000,y);c.stroke()
  }
  c.setLineDash([])
  if(back){
    path('M457 98 L472 106 Q500 86 528 106 L543 98 L534 134 Q524 151 500 165 Q476 151 466 134Z',violet,gold,4)
    path('M470 112 L500 122 L530 112 L516 127 L510 124 L500 151 L490 124 L484 127Z',gold)
    ;[...'北控集团'].forEach((v,i)=>text(v,500+(i-1.5)*153,288,130,100,teal,'PingFang SC'))
    nine(593,348)
    ;[...'里勒'].forEach((v,i)=>text(v,500+(i-.5)*249,868,118,98,teal,'PingFang SC'))
  }else{
    // Small chest marks are simplified silhouettes.
    path('M431 324 Q478 268 508 284 L575 308 Q522 298 501 300 Q478 300 459 316 L439 327Z',violet)
    path('M432 330 Q480 300 499 301 Q463 315 458 326Z',dark)
    path('M662 302 Q646 277 680 260 Q715 275 699 313 L685 305 L691 283Z','#833654')
    path('M665 295 Q704 264 699 309 Q679 284 665 303 L690 315 Q669 323 657 309Z',violet)
    text('CBA',679,337,56,18,dark,'Arial',900)
    nine(445,166)
    c.fillStyle=violet;c.fillRect(0,656,1000,43)
    for(let i=0;i<1000;i+=76)c.fillRect(6+i,632,48,26)
    c.fillStyle=gold;c.fillRect(0,757,1000,59)
    path('M258 622 Q305 715 293 828 L707 828 Q695 715 742 622Z',white)
    emblem()
    pair(()=>{
      path('M0 361 L21 361 L21 1000 L0 1000Z',gold)
      path('M21 361 L31 361 L31 1000 L21 1000Z',white)
      path('M31 361 L51 361 L51 1000 L31 1000Z',violet)
    })
  }
  // A regular two-course micro-knit plus subtle sub-dye variation at each
  // opening. Repeating tiles allow mip filtering without shimmer.
  const buf=c.getImageData(0,0,N,N)
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=4*(x+y*N),a=knit(x,y)
    const tint=(a-.28)*9
    for(let k=0;k<3;k++)buf.data[i+k]+=tint
  }
  c.putImageData(buf,0,0)
  return c.canvas
}
function knit(x,y){
  const u=x*Math.PI/2+.85*Math.sin(y*Math.PI/2)
  const v=y*Math.PI/4
  const pit=(.5+.5*Math.cos(x*Math.PI/4+Math.PI*(Math.floor((y+2)/4)%2)))*(.5+.5*Math.cos(v*2))
  return .44+.12*Math.cos(u)+.12*Math.cos(v*2)-.72*pit**4
}
function normals(){
  const c=canvas(),im=c.createImageData(N,N)
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    // Tangent Y points up on this garment. Small gradients keep it matte.
    const i=4*(x+y*N),a=knit(x-1,y)-knit(x+1,y),b=knit(x,y+1)-knit(x,y-1)
    const d=127.5/Math.hypot(a,b,1)
    im.data.set([128+a*d,128+b*d,128+d,255],i)
  }
  c.putImageData(im,0,0)
  return c.canvas
}
