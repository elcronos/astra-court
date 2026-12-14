// Metric court and an original, procedurally dressed arena. No network resources.
function createArena(THREE, scene, isLong=false) {
  const T = THREE, PI = Math.PI, two = 2*PI, arena = new T.Group()
  scene.add(arena)
  arena.name = (isLong?'Long360':'Guangzhou')+' · estimated arena'
  let seed = 178
  function rand(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296 }
  function pick(a){return a[Math.floor(rand()*a.length)]}
  const mint='#6cffcf', dark='#101d31', navy='#1b2e4b', line='#fffaf0'
  function texture(w,h,paint){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    paint(canvas.getContext('2d'),w,h)
    const t=new T.CanvasTexture(canvas)
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
    return t
  }
  function add(geometry,material,x,y,z){
    const m=new T.Mesh(geometry,material)
    m.position.set(x,y,z);arena.add(m);return m
  }
  function basic(map){return new T.MeshBasicMaterial({map})}
  const boxGeom=new T.BoxGeometry(),headGeom=new T.IcosahedronGeometry(.5,0)
  const torsoGeom=new T.CylinderGeometry(.47,.45,1,6,1,false)
  const lit=new T.MeshLambertMaterial(),bright=new T.MeshBasicMaterial()
  const scratch=new T.Object3D(), color=new T.Color(),all=[]
  function batch(geo,mat,parent=arena){
    const transforms=[],colors=[]
    all.push(()=>{
      const m=new T.InstancedMesh(geo,mat,colors.length)
      m.instanceMatrix.array.set(transforms)
      colors.forEach((c,i)=>m.setColorAt(i,c))
      parent.add(m)
    })
    return (x,y,z,w,h,d,c,rot=0,tilt=0)=>{
      scratch.position.set(x,y,z)
      scratch.rotation.set(tilt,rot,0,'YXZ');scratch.scale.set(w,h,d)
      scratch.updateMatrix()
      transforms.push(...scratch.matrix.elements)
      colors.push(color.set(c).clone())
    }
  }
  const box=batch(boxGeom,lit),glow=batch(boxGeom,bright)
  const maple=texture(2048,3584,(c,w,h)=>{
    // The image top is the near baseline. Draw markings in court coordinates.
    c.scale(w/15,h/28)
    c.fillStyle='#c09c74';c.fillRect(0,0,15,28)
    for(let i=0;i<132;i++){
      const x=i*15/132, bw=15/132
      for(let z=-rand()*2;z<28;){
        const len=.86+rand()*1.67
        const l=isLong?71+rand()*5:74+rand()*9
        c.fillStyle='hsl('+(33+rand()*6)+','+(isLong?38:50)+'%,'+l+'%)'
        c.fillRect(x,z,bw-.001,len-.003)
        for(let f=0;f<8;f++){
          c.fillStyle=rand()>.5?'rgba(133,87,43,.058)':'rgba(255,249,213,.105)'
          c.fillRect(x+rand()*(bw-.015),z+rand()*len*.5,.002+rand()*.018,len*.41)
        }
        z+=len
      }
    }
    c.translate(7.5,0)
    function path(fn,fill,stroke){
      c.beginPath();fn()
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.strokeStyle=stroke;c.stroke()}
    }
    function seg(x,y,xx,yy,ink=line){
      path(()=>{c.moveTo(x,y);c.lineTo(xx,yy)},null,ink)
    }
    function text(str,x,y,size,ink){
      c.font='italic 900 '+size*100+'px Arial, sans-serif'
      c.save();c.translate(x,y);c.scale(.01,.01)
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(str,0,0);c.restore()
    }
    const arcInk=isLong?'#98382b':line
    c.lineWidth=.052
    for(const s of [1,-1]){
      c.save();if(s<0){c.translate(0,28);c.rotate(PI)}
      if(isLong){
        // Curved scarlet bands in the paint, matching the two ends in camera 0.
        c.save();c.beginPath();c.rect(-2.45,0,4.9,5.8);c.clip()
        c.fillStyle='rgba(139,27,47,.97)';c.fillRect(-2.45,0,4.9,5.8)
        for(let j=-1;j<7;j++){
          const y=j*.99
          path(()=>{
            c.moveTo(-2.5,y+.19)
            c.bezierCurveTo(-.5,y-.82,.18,y+2.01,2.5,y-.4)
            c.lineTo(2.5,y+.27)
            c.bezierCurveTo(.05,y+2,-.91,y-.04,-2.5,y+.54)
          },j%2?'#c02b2b':'#ce3526')
        }
        c.restore()
      }else{
        c.fillStyle='rgba(17,35,63,.94)';c.fillRect(-2.45,0,4.9,5.8)
      }
      path(()=>c.arc(0,5.8,1.8,0,PI),isLong?null:'rgba(169,43,67,.91)',arcInk)
      c.strokeStyle=line;c.strokeRect(-2.425,0,4.85,5.775)
      seg(-1.25,1.2,-1.25,1.575);seg(1.25,1.2,1.25,1.575)
      path(()=>c.arc(0,1.575,1.25,0,PI),null,line)
      const th=Math.acos(6.6/6.75),zm=1.575+6.75*Math.sin(th)
      path(()=>{c.moveTo(6.6,0);c.lineTo(6.6,zm);c.arc(0,1.575,6.75,th,PI-th);c.lineTo(-6.6,0)},null,arcInk)
      for(const d of [-1,1]) {
        for(const y of [1.75,2.6,3.0,3.85,4.7])seg(2.45*d,y,2.58*d,y)
        seg(7.5*d,8.325,7.35*d,8.325)
      }
      c.save();c.translate(0,6.4);if(isLong)c.rotate(PI)
      text('ASTRA',0,0,.58,isLong?dark:line);c.restore()
      // Inlaid court decal.
      c.save();c.translate(isLong?-4.53:4.53,3.48);c.rotate(-PI/2)
      if(isLong){
        path(()=>c.arc(0,-.2,.66,0,two),'#ffca43','#742717')
        text('360°',0,-.19,.5,'#6a2816');text('R E P L A Y',0,.55,.33,'#9a2224')
      }else{
        path(()=>c.arc(0,0,.62,0,two),'rgba(29,46,68,.82)',line)
        text('GZ',0,0,.46,line)
      }
      c.restore()
      c.restore()
    }
    c.strokeStyle=line;c.strokeRect(.025-7.5,.025,14.95,27.95)
    seg(-7.5,14,7.5,14)
    path(()=>c.arc(0,14,1.8,0,two),isLong?'#dce7eb':dark,isLong?'#65869b':line)
    c.save();c.translate(0,14);c.rotate(-PI/2)
    if(isLong){
      path(()=>c.arc(0,0,1.66,0,two),null,'#65869b')
      path(()=>c.arc(0,-1.28,.9,0,two),'#149d87')
      path(()=>c.arc(0,-1.28,.46,0,two),'#dce7eb')
      text('ASTRA',0,.16,.74,navy);text('R E P L A Y',0,.7,.25,navy)
    }else{
      text('ASTRA',0,-.13,.74,line);text('R E P L A Y',0,.40,.25,mint)
    }
    c.restore()
    // Diffuse pools of arena lighting.
    for(const z of [3,11,17,25])for(const x of [-4,4]){
      const g=c.createRadialGradient(x,z,0,x,z,5)
      g.addColorStop(0,'rgba(255,253,244,.125)');g.addColorStop(1,'rgba(255,253,244,0)')
      c.fillStyle=g;c.fillRect(x-5,z-5,10,10)
    }
  })
  add(new T.PlaneGeometry(15,28),new T.MeshPhongMaterial({map:maple,shininess:90,specular:0x222327}),0,0,14).rotation.x=-PI/2
  const apron=isLong?'#b02326':navy
  box(0,-.118,14,isLong?19.75:23,.218,isLong?33:36,apron)
  box(0,-.174,14,59,.27,70,isLong?0x85909b:0x30394a)
  if(isLong){
    const edge=texture(256,1024,(c,w,h)=>{
      c.scale(w/2.35,h/11)
      c.fillStyle=apron;c.fillRect(0,0,2.35,11)
      c.beginPath();c.moveTo(0,0);c.lineTo(2.35,0);c.lineTo(2.35,.78)
      c.bezierCurveTo(.1,1,3.2,3,.5,6.3)
      c.bezierCurveTo(1.9,5.4,.45,9,0,10.8)
      c.fillStyle='#ffce36';c.fill();c.strokeStyle='#482024';c.lineWidth=.06;c.stroke()
    })
    for(const s of [-1,1]){
      add(new T.PlaneGeometry(2.35,11),basic(edge),-s*8.675,-.005,14-s*10.45).rotation.set(-PI/2,s>0?0:PI,0,'YXZ')
    }
  }
  const logo=texture(1024,128,(c,w,h)=>{
    c.fillStyle=isLong?apron:dark;c.fillRect(0,0,w,h)
    c.font='italic 900 88px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#dcecf7';c.fillText(isLong?'A S T R A    R E P L A Y':'G U A N G Z H O U',512,69)
  })
  const boardMap=texture(1024,128,(c,w,h)=>{
    c.fillStyle=isLong?'#126bad':'#10233b';c.fillRect(0,0,w,h)
    c.textBaseline='middle';c.font='italic 900 92px Arial';c.fillStyle='#eff8ff';c.fillText('ASTRA',62,70)
    c.fillStyle=mint;c.font='bold 63px Arial';c.fillText('R E P L A Y',474,68)
    for(let k=0;k<3;k++){
      const x=896+k*27
      c.beginPath();c.moveTo(x,90);c.lineTo(x+23,33);c.lineTo(x+42,33);c.lineTo(x+19,90);c.fill()
    }
    c.fillStyle='rgba(0,0,0,.25)'
    for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1)
  })
  const led=basic(boardMap),baseline=basic(logo)
  const boardGeo=new T.PlaneGeometry(6.71,.79), logoGeo=new T.PlaneGeometry(6.6,.825)
  const glass=new T.MeshPhongMaterial({color:0xb1dff9,transparent:true,opacity:.105,depthWrite:false,side:T.DoubleSide})
  const rim=new T.MeshPhongMaterial({color:0xff6029,emissive:0x471302})
  const nets=[]
  const clockParts=[]
  const digits=texture(256,256,()=>{})
  const digital=basic(digits)
  let lastRead=''
  arena.update=function(seconds){
    const ds=Math.round(((isLong?298.5:461.02)-seconds)*10)
    // Long360 camera 18 shows two resets and a brief hold on each change.
    const reset=isLong?(seconds<9.84?23.4:seconds<16.88?35.4:42.24):23.5
    const sec=Math.min(24,Math.ceil(reset-seconds))
    const txt=Math.floor(ds/600)+':'+String(Math.floor(ds/10)%60).padStart(2,'0')+'.'+ds%10
    if(lastRead===txt+sec)return
    lastRead=txt+sec
    const c=digits.image.getContext('2d')
    c.fillStyle='#071017';c.fillRect(0,0,256,256)
    c.textAlign='center';c.fillStyle=isLong?'#ffe371':mint;c.font='bold 59px monospace';c.fillText(txt,128,70)
    c.font='bold 152px monospace';c.fillStyle='#ff4839';c.fillText(String(sec).padStart(2,'0'),128,222)
    digits.needsUpdate=true
  }
  arena.update(isLong?0:7.12)
  arena.setClocks=enabled=>clockParts.forEach(m=>m.visible=enabled)
  for(const s of [1,-1]){
    const z=v=>s===1?v:28-v
    const b=add(logoGeo,baseline,0,.003,z(-.665))
    b.rotation.set(-PI/2,s===1?0:PI,0,'YXZ')
    if(!isLong||s===-1)for(const d of [-1,1]){
      box(d*6,.44,z(-2.62),6.8,.88,.18,dark)
      add(boardGeo,led,d*6,.44,z(-2.51)).rotation.y=s===1?0:PI
    }
    if(!isLong||s===-1)for(let j=0;j<5;j++){
      box(s*9.95,.44,.4+j*6.8,.18,.88,6.8,dark)
      add(boardGeo,led,s*9.835,.44,.4+j*6.8).rotation.y=-s*PI/2
    }
    // Padded hydraulic stanchion, glass, rim and braided net.
    box(0,.44,z(-2.50),1.25,.9,2.45,isLong?0xf0cc22:0x101621)
    if(isLong){
      box(0,.11,z(-2.50),1.27,.24,2.47,0x0e1319)
      box(0,.49,z(-2.51),1.28,.038,2.47,0xc39216)
      box(0,.88,z(-2.51),1.27,.07,2.47,0x161e29)
      for(const d of [-1,1]){
        box(.54*d,.27,z(-2.37),.125,.44,1.6,0x161e29)
        box(.24*d,2.86,z(-.58),.06,.06,2.77,0x434852,0,-s*.36)
        box(.24*d,3.31,z(-.48),.064,.065,3.8,0x212735)
        box(.24*d,3.49,z(.73),.056,.056,1.08,0x333a45,0,-s*.52)
      }
    }
    box(0,1.91,z(-2.10),.84,2.85,.85,0x172336,0,s*.22)
    box(0,1.25,z(-1.51),.98,2.45,.35,0x141e2e,0,s*.22)
    box(0,3.23,z(-.46),.25,.23,3.34,isLong?0xd7bd25:0x202931)
    box(0,2.79,z(-.37),.15,.15,3.06,0,-0,-s*.29)
    add(new T.BoxGeometry(1.8,1.05,.034),glass,0,3.425,z(1.2))
    for(const d of [-1,1]){
      box(0,3.425+d*.525,z(1.2),1.83,.045,.067,0x303f52)
      box(d*.897,3.425,z(1.2),.035,1.05,.067,0x303f52)
      box(0,3.275+d*.225,z(1.224),.62,.037,.008,line)
      box(d*.295,3.275,z(1.224),.037,.45,.008,line)
    }
    box(0,2.905,z(1.2),1.84,.084,.095,dark)
    box(0,3.047,z(1.27),.14,.055,.17,0xe14d1b)
    add(new T.TorusGeometry(.235,.012,8,64),rim,0,3.05,z(1.575)).rotation.x=PI*.5
    function knot(i,d){
      const r=.227-.086*Math.min(1,d/4),a=i*two/12
      return [Math.cos(a)*r,3.043-d*.067,z(1.575+Math.sin(a)*r)]
    }
    for(let i=0;i<12;i++)for(let j=0;j<6;j++)for(const a of [-.5,.5]){
      const h=i+(j%2)*.5
      nets.push(...knot(h,j),...knot(h+a,j+1))
    }
    const body=add(boxGeom,new T.MeshLambertMaterial({color:0x0c101a}),0,4.42,z(1.18))
    const depth=isLong?.7:.23
    body.scale.set(.70,.72,depth);clockParts.push(body)
    for(const q of [1,-1]){
      const face=add(new T.PlaneGeometry(.69,.71),digital,0,4.42,z(1.18+(depth/2+.004)*q))
      face.rotation.y=s*q===1?0:PI;clockParts.push(face)
      if(isLong){
        const side=add(face.geometry,digital,q*.354,4.42,z(1.18))
        side.rotation.y=q*PI/2;clockParts.push(side)
      }
    }
    const post=add(boxGeom,lit,0,3.82,z(1.11))
    post.scale.set(.056,.66,.056);clockParts.push(post)
  }
  const netGeo=new T.BufferGeometry()
  netGeo.setAttribute('position',new T.Float32BufferAttribute(nets,3))
  arena.add(new T.LineSegments(netGeo,new T.LineBasicMaterial({color:0xe9eef3,transparent:true,opacity:.83})))
  // Seating bowl. Each stepped band is a rounded rectangular ring.
  const shirts=[0x161e2a,0xb0bbc8,0x2c3242,0x192430,0xa39496,0x586c8c,0x182130,0xc0c9da,0x291f27,0xb94a42,0x8996a4,0x28465a,0x1f2838,0x121924,0xf0e9dc,0x244c96,0x363445]
  const skin=[0x9b6951,0xe3b596,0x996b53,0xd19779,0xd7b29a,0xb08668]
  const hair=[0x17161a,0x0c0f16,0x27232b,0x352424,0x232635]
  const denim=[0x232e41,0x121822,0x506382,0x1d2532,0x293344]
  const steel=0x909ba6
  // Courtside rows are modelled separately so a camera can see the press,
  // folding chairs and team benches in front of the raked seating.
  if(isLong){
    const detail=batch(new T.SphereGeometry(.5,7,5),lit)
    function seated(x,z,a,kind){
      const nx=Math.sin(a),nz=Math.cos(a)
      const point=(d,y,t)=>[x+nx*d+nz*t,y,z+nz*d-nx*t]
      const press=kind===0,team=kind===1
      const chair=press?0x88919c:0x273243
      const shirt=press?pick([0x414959,0x445266,0x344353]):team?pick([0xecf0f4,0xe7ebf4,0x253047]):pick(shirts)
      const face=pick(skin),pants=pick(denim),turn=a+(rand()-.5)*.78
      box(...point(0,.37,0),.46,.053,.39,chair,a)
      box(...point(0,.005,0),.5,.009,.46,0x4d5056,a)
      for(const d of [-1,1]){
        box(...point(0,.176,.193*d),.024,.4,.023,steel,a,.74)
        box(...point(0,.177,.193*d),.024,.43,.024,steel,a,-.74)
      }
      if(!press)box(...point(.182,.575,0),.44,.42,.052,chair,a,.13)
      if(!press&&rand()<.17)return
      const lean=press?-.41:-rand()*.42,h=.93+rand()*.10
      detail(...point(lean*.24,.681,0),.472,.657,.325,shirt,turn,lean)
      detail(...point(lean*.55,h+.087,0),.208,.277,.219,face,turn,lean)
      detail(...point(lean*.55+.03,h+.142,0),.233,.232,.223,pick(hair),turn,lean)
      if(press)for(const k of [0,.049])box(...point(.062,.73+k,0),.19-k,.021,.028,0xb4c0d0,a)
      for(const d of [-1,1]){
        const hip=d*(.092+rand()*.038)
        detail(...point(-.17,.456,hip),.176,.16,.49,pants,a)
        detail(...point(-.373,.266,hip),.14,.444,.128,pants,a,-.14)
        detail(...point(-.43,.068,hip),.143,.119,.257,pick([0x202633,0xd4dae3]),a)
        detail(...point(lean*.365,.707,d*.203),.141,.37,.144,shirt,a,.42)
        detail(...point(-.28,press?.73:.549,d*.169),.102,.105,.31,press?shirt:face,a,press?.92:-.24)
      }
      if(press){
        box(...point(-.372,.881,0),.185,.136,.27,0x0c121a,a)
        torsoLens(...point(-.55,.889,0),.108,.24,.108,0x252730,a,PI/2)
        box(...point(.306,.148,.18),.31,.26,.21,0x242635,a)
      }
    }
    const torsoLens=batch(torsoGeom,lit)
    for(const sign of [-1,1]){
      for(let j=0;j<10;j++)seated(sign*(1.6+j*.635),-1.64-rand()*.23,PI,0)
      for(let j=0;j<10;j++)seated(sign*(1.6+j*.64),29.58+rand()*.22,0,0)
    }
    for(let j=0;j<40;j++){
      if(j===20||j===21)continue
      seated(10.01,1+j*.66,PI/2,2)
      seated(10.83,1+j*.66,PI/2,2)
      if(j<14||j>25)seated(-10.76,1+j*.66,-PI/2,1)
    }
  }
  // Independent sides let distant broadcast cameras see over the near wall
  // while retaining the spectators behind the action and beside the players.
  const stands=[]
  function stand(sx,sz){
    const group=new T.Group()
    group.name='Gallery '+sx+' '+sz;arena.add(group)
    const section={sx,sz,group,pts:[],box:batch(boxGeom,lit,group),glow:batch(boxGeom,bright,group),
      head:batch(headGeom,lit,group),torso:batch(torsoGeom,lit,group)}
    stands.push(section);return section
  }
  const sides=[-1,1].map(s=>({
    s,side:stand(s,0),end:stand(0,s),corners:[-1,1].map(q=>stand(s,q))
  }))
  function section({box,glow,head,torso,pts},x,z,ang,width,y,row,density){
    const nx=Math.sin(ang),nz=Math.cos(ang)
    const step=(d,h,t)=>[x+nz*t+nx*d,y+h,z-nx*t+nz*d]
    box(x,y-.25,z,width+.07,.52,.91,row%2===0?0x515e6c:0x455263,ang)
    if(row===0||row===10){
      for(const h of [.16,.4,.65,.93])box(...step(-.38,h,0),width+.09,.029,.034,steel,ang)
      for(let t=-width/2;t<width/2;t+=1.52)box(...step(-.37,.46,t),.035,.93,.035,steel,ang)
    }
    if(row===9){
      box(...step(.48,1.32,0),width+.2,.56,.23,0x404955,ang)
      glow(...step(.35,1.27,0),width+.04,.44,.03,isLong?0xb82d1b:0x408790,ang)
      glow(...step(.35,1.56,0),width+.07,.038,.03,0xb7efed,ang)
    }
    const n=Math.max(1,Math.floor(width/.55))
    const orange=isLong&&z>32&&Math.abs(x)<7&&row>=6
    const turnout=orange?.985:isLong&&z>31?.57:.68+rand()*.31
    if(n>=6){
      box(...step(0,.021,.42-width/2),.805,.035,.77,0x8c97a3,ang)
      if(row!==9&&row!==19)box(...step(0,.74,.12-width/2),.037,.037,.94,steel,ang,-.43)
    }
    for(let i=0;i<n;i++){
      if(n>=6&&i===0)continue
      const t=width*((i+.5)/n-.5)+(rand()-.5)*.07
      const tall=.41+.20*rand(),lean=.04-rand()*.24
      const rot=ang+(rand()-.5)*.83
      const body=orange?pick([0xf56021,0xd95513,0xe47422]):pick(shirts)
      const tint=col=>new T.Color(col).multiplyScalar(density)
      if(rand()>turnout){
        box(...step(.128,.503,t),.433,.456,.083,tint(0x263446),ang,.18)
        box(...step(-.056,.303,t),.433,.072,.402,tint(0x1b293e),ang)
        continue
      }
      const standing=rand()<.038?.37:0
      const shoulder=standing+.38+tall
      const face=tint(pick(skin)),cloth=tint(body),pants=tint(pick(denim))
      torso(...step(lean*.36,shoulder-.5*tall,t),.374,tall,.293,cloth,rot,lean)
      head(...step(lean,shoulder+.103,t),.218,.274,.231,face,rot)
      head(...step(lean+.039,shoulder+.164,t),.235,.224,.247,tint(pick(hair)),rot)
      head(...step(-.09,.343+standing*.5,t),.423,.287+standing,.492,pants,rot)
      if(row<8){
        const cheer=rand()<.1
        for(const sign of [-1,1]){
          const up=cheer||rand()<.038
          head(...step(lean*.56-.043,shoulder+(up?.104:-.161),t+.18*sign),.161,up?.48:.377,.151,cloth,rot,up?-.2:.42)
          head(...step(lean*.57-(up?.11:.241),shoulder+(up?.29:-.247),t+.157*sign),.119,.123,up?.128:.293,face,rot,rand()-.48)
          if(row<3||standing)torso(...step(-.237,.21+standing*.5,t+.118*sign),.128,.4+standing,.14,pants,rot,.17)
        }
      }
      if(rand()<.019)pts.push(...step(-.25,.75+rand()*.46,t))
    }
  }
  for(let row=0;row<20;row++){
    const r=4.45+row*.78+(row>=10?1.26:0),y=.10+row*.392+(row>=10?1.23:0),v=1.07-row*.022
    for(const {s,side,end,corners} of sides){
      for(let i=0;i<6;i++)section(side,s*(8.25+r),2.25+4.7*i,s*PI/2,4.7,y,row,v)
      for(let i=0;i<4;i++)section(end,(i-1.5)*4.125,14+s*(14.1+r),s===1?0:PI,4.125,y,row,v)
      for(const corner of corners)for(let j=0;j<7;j++){
        const q=corner.sz
        const a=(j+.5)*PI/14
        section(corner,s*(8.25+r*Math.sin(a)),14+q*(14.1+r*Math.cos(a)),Math.atan2(s*Math.sin(a),q*Math.cos(a)),2*r*Math.tan(PI/28),y,row,v)
      }
    }
  }
  const flashMat=new T.PointsMaterial({color:0xc2eaff,size:.06})
  for(const {group,pts} of stands){
    const flashes=new T.BufferGeometry()
    flashes.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    group.add(new T.Points(flashes,flashMat))
  }
  const roof=new T.Group()
  roof.name='Upper gallery and lighting grid'
  arena.add(roof)
  arena.setRoof=on=>{roof.visible=!!on}
  arena.setVantage=({x,y,z})=>{
    const outside=Math.abs(x)>10.4||Math.abs(z-14)>16.3
    arena.setRoof(!outside&&y<=11)
    // A camera outside the bowl can see the near spectators under its
    // sight line to the closest boundary. Lower just that bank on approach.
    for(const {sx,sz,group} of stands){
      const run=Math.max(sx*x-7.5,sz*(z-14)-14)
      const slope=run>0?Math.max(.01,y)/run:1
      const scale=Math.min(1,slope*1.16)
      group.scale.y=Math.max(.55,scale)
      group.position.y=scale<.55?(scale-.55)*16:0
      group.visible=scale>.115
    }
  }
  const beam=batch(boxGeom,lit,roof),lamp=batch(boxGeom,bright,roof)
  const halos=[]
  beam(0,18.35,14,61,.31,73,0x0d131f)
  for(const {s,side,end} of sides){
    beam(0,15.45,14+s*35.30,62,5.3,.24,0x111825)
    beam(s*29.54,15.45,14,.24,5.3,71,0x111825)
    beam(0,6,14+s*35.30,62,14,.24,0x182638)
    beam(s*29.54,6,14,.24,14,71,0x182638)
    for(let i=0;i<8;i++){
      const z=-8.75+i*6.5
      beam(s*19.4,13.92,z,.62,.48,6.49,0x0f1c2d)
      beam(s*19.4,15.65,z,.059,3.5,.059,0x253047)
      for(let j=0;j<5;j++)lamp(s*19.03,13.8,z+(j-2)*1.13,.22,.31,.83,0xd4edff)
      beam(s*23,12.04,z,.2,.65,6.5,0x101c2d)
      beam(s*23,13.86,z,.07,3.9,.07,0x1a2a3e)
    }
  }
  // Welded lattice trusses and suspended floods. Toggle as a single unit
  // when crossing the roofline so aerial navigation remains unobstructed.
  for(let x=-28;x<=28;x+=2){
    beam(x,17.84,14,.12,.39,71,0x202c40)
    if(x%4===0)beam(x+.04,17.61,14,.027,.025,71,0x415167)
  }
  for(let i=-6;i<=6;i++){
    const z=14+5.5*i
    beam(0,17.53,z,59,.18,.4,0x28384b)
    beam(0,15.87,z,59,.20,.36,0x18243a)
    for(let j=-14;j<15;j++){
      beam(j*2,16.7,z,.088,2.56,.088,0x26354c,PI/2,(j%2?1:-1)*.878)
    }
    for(const x of [-15,-7.5,0,7.5,15]){
      beam(x,17.07,z,.08,1.89,.08,0x3b495c)
      if(i%2!==0||Math.abs(i)>4)continue
      beam(x,15.22,z,.058,1.22,.058,0x364156)
      beam(x,14.73,z,2.66,.22,1.02,0x354152)
      for(let l=0;l<6;l++){
        const dx=x+(l%3-1)*.86,dz=z+(l<3?-.235:.235)
        lamp(dx,14.595,dz,.72,.10,.365,0xf0f8ff)
      }
      halos.push(x,14.40,z)
    }
  }
  const haze=texture(128,128,c=>{
    const grad=c.createRadialGradient(64,64,0,64,64,64)
    grad.addColorStop(0,'rgba(204,233,255,0.66)')
    grad.addColorStop(.2,'rgba(150,198,255,0.30)')
    grad.addColorStop(.48,'rgba(108,165,249,0.08)')
    grad.addColorStop(1,'rgba(83,147,238,0)')
    c.fillStyle=grad;c.fillRect(0,0,128,128)
  })
  const glints=new T.BufferGeometry()
  glints.setAttribute('position',new T.Float32BufferAttribute(halos,3))
  roof.add(new T.Points(glints,new T.PointsMaterial({
    size:7,map:haze,blending:T.AdditiveBlending,transparent:true,depthWrite:false
  })))
  all.forEach(f=>f())
  return arena
}
