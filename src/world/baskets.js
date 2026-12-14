// Court coordinates use metres, Y up. Equipment profiles are taken from the
// rectified Long360 side and end views. Front of the first goal faces +Z.
function createBaskets(THREE,scene,textures={}){
  const T=THREE,V=T.Vector3,pi=Math.PI,tau=pi*2,Y=new V(0,1,0)
  // Small reflection probe for the polished brackets, enamel and glass.
  // Only the high-contrast roof lights and broad seating bands resolve here.
  const probe=new T.CubeTexture(Array.from({length:6},(_,side)=>{
    const canvas=Object.assign(document.createElement('canvas'),{width:256,height:256})
    const c=canvas.getContext('2d'),g=c.createLinearGradient(0,0,0,256)
    for(const [p,t] of [[0,'#111c2a'],[.44,'#415064'],[.65,'#17212e'],[.75,'#602c2c'],[1,'#bda98d']])g.addColorStop(p,t)
    c.fillStyle=side===2?'#17212c':side===3?'#b5a791':g;c.fillRect(0,0,256,256)
    if(side!==3)for(let i=0;i<8;i++)for(let j=0;j<(side===2?6:2);j++){
      c.fillStyle='#f7fcff';c.shadowColor='#d3efff';c.shadowBlur=13
      c.fillRect(8+32*i,14+40*j,13,5)
    }
    return canvas
  }))
  probe.colorSpace=T.SRGBColorSpace;probe.needsUpdate=true
  const steel=new T.MeshPhongMaterial({vertexColors:true,specular:0x79808a,shininess:53,envMap:probe,combine:T.MixOperation,reflectivity:.095})
  const vinyl=new T.MeshStandardMaterial({vertexColors:true,roughness:.58})
  const enamel=new T.MeshPhongMaterial({vertexColors:true,specular:0xe8b89b,shininess:52,envMap:probe,combine:T.MixOperation,reflectivity:.115,emissive:0x381103})
  const iron=0x202432, trim=0x444d5b, black=0x11131c, yellow=0xe9e929
  const paper=0xfaf9ee, alloy=0xb8bec2, red=0xed5214
  const clock=new T.CanvasTexture(Object.assign(document.createElement('canvas'),{width:512,height:384}))
  clock.colorSpace=T.SRGBColorSpace
  const digits=new T.MeshBasicMaterial({map:clock})
  const atlas=textures['basketPrint.jpg']
  const panels=atlas?new T.MeshStandardMaterial({map:atlas,roughness:.64,vertexColors:true,emissive:0x0a0905}):null
  // Pixel boundaries in the shared upholstery atlas, see basketgraphics.py.
  const tiles=[[0,0,600,1024],[640,0,1408,432],[640,448,1408,532],
    [0,1040,1536,350],[0,1408,1024,288],[1040,1728,992,320],[0,1728,1024,320],[1040,1408,1008,308]]
  // Subtle grain breaks up highlights when the camera approaches the pads.
  let seed=890193
  const noise=Uint8Array.from({length:128*128},()=>{seed=(seed*1664525+1013904223)>>>0;return 140+(seed>>>26)})
  const grain=new T.DataTexture(noise,128,128,T.RedFormat)
  grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipMapLinearFilter;grain.generateMipmaps=true
  grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(3,3);grain.needsUpdate=true
  vinyl.bumpMap=grain;vinyl.bumpScale=.045
  if(panels){panels.bumpMap=atlas;panels.bumpScale=.055}
  const root=new T.Group()
  root.name='Long360 basket assembly'
  const grouped=new Map()
  // Bake rigid geometry by material once, keeping the draw count low.
  function put(geo,material,color,x,y,z,q,tile=-1){
    const p=new V(x,y,z),matrix=new T.Matrix4().compose(p,q||new T.Quaternion(),new V(1,1,1))
    geo.applyMatrix4(matrix)
    const a=geo.attributes,c=new T.Color(color)
    // Project directly onto the bevelled upholstery. Wrap its edges in
    // matching unprinted vinyl. All faces draw in the same opaque pass.
    const printed=tile>=0&&panels
    if(printed){
      geo.computeBoundingBox()
      material=panels
    }
    if(!grouped.has(material))grouped.set(material,{pos:[],norm:[],col:[],uv:[],idx:[]})
    const b=grouped.get(material),off=b.pos.length/3
    for(let i=0;i<a.position.count;i++){
      b.pos.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i))
      b.norm.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i))
      const px=a.position.getX(i),py=a.position.getY(i),pz=a.position.getZ(i)
      let ao=1-.58*Math.exp(-py*5)
      if(pz<-2.21&&py<1.03)ao*=1-.33*Math.exp(-(Math.abs(pz+2.25)*6))
      if(tile===0)ao*=1-.44*Math.exp(-Math.max(0,2.59-py)*7)
      if(printed){
        const nx=a.normal.getX(i),ny=a.normal.getY(i),nz=a.normal.getZ(i)
        const {min,max}=geo.boundingBox
        let u=(px-min.x)/(max.x-min.x),v=(max.y-py)/(max.y-min.y)
        const main=tile===0?nz>.69:tile===5?ny>.69:Math.abs(nx)>.69
        if(tile===5)v=(max.z-pz)/(max.z-min.z)
        else if(tile!==0)u=nx>0?(max.z-pz)/(max.z-min.z):(pz-min.z)/(max.z-min.z)
        if(tile===3)u=(max.z-pz)/(max.z-min.z)
        const face=tile===1&&nx<0?7:tile
        const [left,top,w,h]=tiles[main?face:6]
        if(!main){
          u=.09+.82*(px-min.x)/(max.x-min.x)
          v=.09+.82*(Math.abs(ny)>.55?(max.z-pz)/(max.z-min.z):(max.y-py)/(max.y-min.y))
        }
        b.uv.push((left+2+u*(w-4))/2048,1-(top+2+v*(h-4))/2048)
        if(main){
          const k=ao*(tile===5?1.01:1.52)
          b.col.push(k,k,k)
          continue
        }
      }else b.uv.push(a.uv.getX(i),a.uv.getY(i))
      b.col.push(c.r*ao,c.g*ao,c.b*ao)
    }
    if(geo.index)for(const i of geo.index.array)b.idx.push(off+i)
    else for(let i=0;i<a.position.count;i++)b.idx.push(off+i)
    geo.dispose()
  }
  function box(x,y,z,w,h,d,c,m=vinyl,tile=-1){put(new T.BoxGeometry(w,h,d),m,c,x,y,z,null,tile)}
  function rod(a,b,r,c,m=steel,n=10){
    const p=new V(...a),dir=new V(...b).sub(p),len=dir.length()
    p.addScaledVector(dir,.5)
    put(new T.CylinderGeometry(r,r,len,n),m,c,p.x,p.y,p.z,new T.Quaternion().setFromUnitVectors(Y,dir.normalize()))
  }
  function plate(x,y,z,w,h,mat,angle=0,tilt=0){
    put(new T.PlaneGeometry(w,h),mat,paper,x,y,z,new T.Quaternion().setFromEuler(new T.Euler(tilt,angle,0,'YXZ')))
  }
  function pad(points,width,x,z,c,side=true,bevel=.012,m=vinyl,tile=-1){
    const shape=new T.Shape(points.map(([a,b])=>new T.Vector2(side?-a:a,b)))
    const geo=new T.ExtrudeGeometry(shape,{depth:width,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,steps:1})
    geo.translate(0,0,-width/2)
    if(side)geo.rotateY(pi/2)
    put(geo,m,c,x,0,z,null,tile)
  }
  const shade=new T.CanvasTexture(Object.assign(document.createElement('canvas'),{width:128,height:128}))
  const ctx=shade.image.getContext('2d'),g=ctx.createRadialGradient(64,64,6,64,64,64)
  for(const [at,a] of [[0,.68],[.49,.44],[.85,.08],[1,0]])g.addColorStop(at,'rgba(0,0,0,'+a+')')
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  const contact=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false})
  plate(0,.008,-3.38,3.25,5.6,contact,0,-pi/2)
  plate(0,.009,-2.58,2.43,2.56,contact,0,-pi/2)
  const soft=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.18})
  plate(.05,.008,1.2,3.45,1.15,soft,0,-pi/2)
  plate(0,.008,-.28,1.19,4.93,soft,0,-pi/2)
  function cable(coords,r,c=black){
    const curve=new T.CatmullRomCurve3(coords.map(p=>new V(...p)))
    put(new T.TubeGeometry(curve,coords.length*4,r,6,false),vinyl,c,0,0,0)
  }
  // Wheels, counterweight, protective skirt and moving hydraulic hardware.
  box(0,.39,-3.66,1.34,.67,2.75,iron)
  box(0,.82,-4.55,1.42,.08,1.12,yellow,vinyl,5)
  box(0,.719,-3.155,1.35,.03,1.69,black)
  for(const s of [-1,1]){
    for(const z of [-4.77,-2.52]){
      rod([s*.51,.14,z],[s*.65,.14,z],.137,black,vinyl,20)
      rod([s*.55,.14,z],[s*.669,.14,z],.059,trim)
    }
    pad([[-5.06,.045],[-5.06,.765],[-4.98,.82],[-3.24,.82],[-2.99,.938],[-2.28,.938],[-2.28,.045]],.105,.67*s,0,trim)
    pad([[-5.02,.073],[-5.02,.743],[-4.95,.783],[-3.25,.783],[-2.99,.894],[-2.29,.894],[-2.29,.073]],.018,.73*s,0,yellow,true,.012,vinyl,1)
    // Piston collars and flexible feed on either side of the telescoping lift.
    box(.15*s,1.39,-3.18,.126,1.41,.16,iron,steel)
    box(.16*s,.772,-3.14,.24,.075,1.14,trim,steel)
    for(const z of [-3.59,-3.38,-2.63]){
      rod([s*.235,.806,z],[s*.235,.835,z],.019,alloy,steel,6)
    }
    cable([[s*.171,.793,-3.37],[s*.287,1.06,-3.41],[s*.273,1.62,-3.35],
      [s*.235,2.07,-3.30],[s*.138,2.38,-3.26]],.009)
    cable([[s*.148,.74,-2.95],[s*.209,.904,-2.56],[s*.241,1.09,-2.6],
      [s*.201,1.25,-2.85]],.012,iron)
    for(let j=0;j<3;j++){
      const y=1.55+j*.07,z=-2.73-(y-.82)*.36
      rod([s*.15,y,z],[s*.15,y+.024,z-.009],.076,j===2?alloy:trim)
    }
    box(.48*s,.793,-4.116,.104,.057,.294,black)
    rod([s*.48,.84,-4.02],[s*.48,.882,-4.02],.025,alloy,steel,6)
    rod([s*.15,.82,-3.11],[s*.15,2.704,-2.16],.059,trim)
    rod([s*.15,.82,-2.73],[s*.15,2.065,-3.18],.043,alloy)
    rod([s*.15,.82,-2.73],[s*.15,1.75,-3.065],.071,black)
    for(const [z,y] of [[-3.15,2.06],[-2.14,2.68],[-3.09,1.75]]){
      rod([s*.095,y,z],[s*.209,y,z],.06,iron)
      rod([s*.18,y,z],[s*.217,y,z],.034,alloy,steel,6)
    }
  }
  const front=[[-.715,.032],[-.715,1.22],[-.478,1.59],[-.478,2.26],[-.337,2.565],[.337,2.565],[.478,2.26],[.478,1.59],[.715,1.22],[.715,.032]]
  pad(front,.275,0,-2.175,iron,false,.028)
  pad(front,.038,0,-1.99,0x24242c,false,.014,vinyl,0)
  // Double-welt seam where the front safety pad meets the rear casing.
  for(const s of [-1,1]){
    const seam=[[.729,.055],[.729,1.22],[.492,1.59],[.492,2.26],[.347,2.574]]
    for(let i=1;i<seam.length;i++){
      const pin=([x,y])=>[s*x,y,-1.983]
      rod(pin(seam[i-1]),pin(seam[i]),.006,trim,vinyl,6)
    }
  }
  // Tapered boom. The two halves have a small black seam above the pad.
  pad([[-3.37,2.03],[-3.37,3.03],[-2.89,3.33],[-1.65,3.33],[-.29,3.078],[1.131,3.078],[1.131,2.821],[-2.31,2.706]],.27,0,0,iron)
  pad([[-3.28,2.95],[-2.86,3.245],[-1.71,3.245],[-.287,3.023],[.08,3.02],[.08,2.918],[-2.91,2.892]],.289,0,0,trim,true,.012,vinyl,2)
  pad([[-3.33,2.028],[-2.33,2.815],[.108,2.945],[.108,2.762],[-2.285,2.661]],.302,0,0,yellow,true,.012,vinyl,3)
  pad([[.119,2.788],[.119,3.025],[1.105,3.055],[1.105,2.801]],.292,0,0,yellow,true,.012,vinyl,4)
  for(const s of [-1,1]){
    for(const [z,y,z2,y2] of [[-2.46,3.32,-2.60,2.54],[-1.528,3.29,-1.074,2.718],[.121,3.073,.008,2.769]]){
      rod([.169*s,y,z],[.169*s,y2,z2],.0155,iron,vinyl)
    }
    rod([s*.093,3.082,.1],[s*.856,3.802,1.067],.022,0x343c47)
    rod([s*.856,3.802,1.067],[s*.85,3.8,1.18],.024,iron)
    rod([s*.848,3.8,1.138],[s*.848,3.8,1.173],.058,0x323943)
  }
  for(const [z,h] of [[-2.45,3.338],[-1.77,3.338],[-.268,3.085]]){
    box(0,h,z,.314,.018,.051,trim,steel)
    for(const s of [-1,1])rod([s*.117,h,z],[s*.117,h+.017,z],.011,alloy,steel,6)
  }
  for(const s of [-1,1]){
    rod([s*.093,3.096,.047],[s*.207,3.108,.155],.015,0x292934)
    rod([s*.207,3.108,.155],[s*.847,3.8,1.069],.0075,0x63666b)
  }
  // Cable channel runs along the upper edge and up the shot-clock mast.
  cable([[.095,3.339,-2.75],[.096,3.358,-2.35],[.096,3.35,-1.64],
    [.096,3.204,-.89],[.096,3.106,-.29],[.087,3.12,.024],
    [.045,3.284,.167],[.04,3.88,.169],[.083,4.06,.091],[.11,4.176,.08]],.012)
  for(const s of [-1,1]){
    box(s*.047,3.676,.233,.018,1.01,.13,trim,steel)
    for(const z of [.151,.319])rod([s*.091,3.165,z],[s*.091,3.189,z],.014,alloy,steel,6)
    for(const y of [3.377,3.957])box(.061*s,y,.234,.009,.028,.134,black)
  }
  // Shot-clock mount and four identical digital faces.
  box(0,3.675,.233,.099,1.272,.106,black,steel)
  box(0,3.134,.233,.244,.081,.286,trim,steel)
  box(0,4.427,.233,.705,.53,.705,black,steel)
  box(0,4.697,.233,.673,.009,.673,0x616269,steel)
  for(let i=0;i<4;i++){
    const a=i*pi/2
    const sn=Math.sin(a),cs=Math.cos(a)
    plate(sn*.354,4.427,.233+cs*.354,.665,.49,digits,a)
    for(const x of [-.341,.341])for(const y of [4.182,4.43,4.67]){
      rod([cs*x+sn*.352,y,.233-sn*x+cs*.352],[cs*x+sn*.356,y,.233-sn*x+cs*.356],.006,trim,steel,6)
    }
  }
  for(const s of [-1,1])for(let i=0;i<9;i++)box(.202*s,4.704,.05+i*.046,.126,.004,.012,iron)
  // Laminated glass with fine frame, painted target, fastening bolts and underside padding.
  const glass=new T.MeshPhongMaterial({color:0xb8ddeb,transparent:true,opacity:.17,depthWrite:false,envMap:probe,combine:T.MixOperation,reflectivity:.81,
    shininess:35,specular:0x6c848d,side:T.DoubleSide})
  plate(0,3.443,1.177,1.784,1.04,glass)
  for(const s of [-1,1]){
    box(0,3.444+s*.515,1.171,1.8,.037,.056,alloy,steel)
    box(.884*s,3.44,1.171,.038,1.05,.057,alloy,steel)
    box(.883*s,3.105,1.17,.071,.46,.11,iron)
    box(.883*s,3.331,1.17,.073,.014,.112,trim)
    box(.852*s,3.447,1.183,.006,1.026,.011,0x59807b,steel)
    box(.884*s,3.666,1.145,.019,.604,.009,trim,steel)
    rod([s*.882,3.335,1.22],[s*.882,2.923,1.22],.007,trim,vinyl)
    box(.881*s,3.666,1.20,.028,.604,.004,paper)
    box(0,3.265+s*.204,1.192,.59,.043,.01,paper)
    box(.274*s,3.266,1.192,.042,.433,.01,paper)
    for(let i=0;i<6;i++){
      rod([s*.88,3.091+.155*i,1.202],[s*.88,3.091+.155*i,1.21],.0071,trim,steel,6)
    }
  }
  box(0,3.933,1.2,1.791,.051,.004,paper)
  box(0,2.923,1.174,1.814,.084,.111,iron)
  box(0,2.89,1.17,1.81,.019,.103,black)
  box(0,3.016,1.206,.214,.151,.026,black)
  plate(0,3.054,1.288,.218,.151,soft,0,-pi/2)
  box(0,3.015,1.234,.174,.131,.067,red,enamel)
  box(0,3.049,1.286,.185,.006,.097,0xf16525,enamel)
  rod([-.097,2.996,1.277],[.097,2.996,1.277],.017,red,enamel,16)
  for(const s of [-1,1]){
    rod([.097*s,2.996,1.277],[.102*s,2.996,1.277],.009,alloy,steel,6)
    for(const z of [1.278,1.312]){
      rod([.066*s,3.051,z],[.066*s,3.055,z],.012,0x823b25,steel)
      rod([.066*s,3.055,z],[.066*s,3.061,z],.008,alloy,steel,6)
    }
  }
  box(0,3.032,1.298,.187,.034,.134,red,enamel)
  for(const s of [-1,1]){
    rod([0,2.988,1.298],[s*.156,3.034,1.404],.0085,red,enamel)
  }
  const hoop=new T.TorusGeometry(.234,.0105,14,80)
  hoop.rotateX(pi/2)
  put(hoop,enamel,red,0,3.0395,1.575)
  for(let i=0;i<12;i++){
    const a=i*tau/12,c=Math.cos(a),s=Math.sin(a)
    const hook=new T.TorusGeometry(.009,.0029,6,16)
    hook.rotateY(-a+pi/2)
    put(hook,enamel,red,c*.234,3.025,1.575+s*.234)
  }
  for(const [mat,b] of grouped){
    const g=new T.BufferGeometry()
    for(const [att,name,n] of [['position','pos',3],['normal','norm',3],['color','col',3],['uv','uv',2]]){
      g.setAttribute(att,new T.Float32BufferAttribute(b[name],n))
    }
    g.setIndex(b.idx)
    root.add(new T.Mesh(g,mat))
  }
  const away=root.clone()
  away.rotation.y=pi;away.position.z=28
  scene.add(root,away)
  // Woven net, braids radiating from the twelve anchors. Animate by contact
  // with the tracked sphere and relax behind it. No frame-to-frame state.
  const cord=new T.MeshLambertMaterial({color:0xeee9dc,side:T.DoubleSide})
  function net(parent){
    const points=[],indices=[],levels=[0,.042,.082,.119,.159,.199,.249,.312,.369,.420]
    const p=(i,j)=>{
      const h=levels[j],t=h/.42
      const a=tau*(i+.5*(j%2))/12+.091*t+.018*t*Math.sin(i*tau/3)
      const r=.236-.112*Math.sin(pi*.5*Math.min(1,h/.29))+.012*Math.max(0,h-.3)/.12+.006*t*Math.sin(3*a)
      return new V(Math.cos(a)*r,3.024-h+.006*t*Math.sin(4*a),1.575+Math.sin(a)*r)
    }
    function link(a,b,r){
      const u=new V().subVectors(b,a).normalize()
      const U=u.clone().cross(Y).normalize(),W=u.clone().cross(U)
      const off=points.length/3,n=5
      for(const pos of [a,b]){
        for(let i=0;i<n;i++){
          const angle=i*tau/n
          const point=pos.clone().addScaledVector(U,r*Math.cos(angle)).addScaledVector(W,r*Math.sin(angle))
          points.push(point.x,point.y,point.z)
        }
      }
      for(let i=0;i<n;i++){
        const j=off+i,k=off+(i+1)%n
        indices.push(j,k,j+n,k,k+n,j+n)
      }
    }
    // A thick wrap at the junctions gives the net its knotted profile.
    for(let i=0;i<12;i++)for(let j=0;j<levels.length;j++){
      const q=p(i,j)
      if(j<levels.length-1){
        for(const k of [i,i+(j%2?1:-1)])link(q,p(k,j+1),.0028)
      }
      if(j===3||j===0)link(q,p(i+1,j),.0018)
      const axis=new V(.002,.0057,.001)
      link(q.clone().sub(axis),q.clone().add(axis),.0048)
    }
    const geo=new T.BufferGeometry()
    const xyz=new T.Float32BufferAttribute(points,3)
    geo.setAttribute('position',xyz);geo.setIndex(indices);geo.computeVertexNormals()
    parent.add(new T.Mesh(geo,cord))
    let moving=false
    return (x,y,z)=>{
      const hit=Math.hypot(x,z)<.315&&y>2.27&&y<3.21
      if(!hit&&!moving)return
      moving=hit
      if(hit)for(let i=0;i<points.length;i+=3){
        const s=(3.024-points[i+1])/.42
        const weight=s*Math.exp(-((y-2.72)**2)/.064)*Math.max(0,1-(x*x+z*z)/.09)
        const px=points[i]+.66*x*weight,py=points[i+1]-.072*weight,pz=points[i+2]+.66*z*weight
        const dx=px-x,dy=py-y,dz=pz-z-1.575
        const b=Math.max(0,.124/Math.max(.014,Math.hypot(dx,dy,dz))-1)*Math.min(1,8*s)
        xyz.setXYZ(i/3,px+b*dx,py+b*dy,pz+b*dz)
      }
      else xyz.array.set(points)
      xyz.needsUpdate=true
    }
  }
  const nearNet=net(root),farNet=net(away)
  const digits2=[0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f]
  function readout(c,text,w,h,y,color){
    const gap=w*.385,total=Array.from(text).reduce((v,ch)=>v+(':.'.includes(ch)?w*.23:w)+gap,0)-gap
    let x=256-total/2-(text.length===2&&text[0]==="1"?w*.33:0)
    c.shadowColor=color;c.shadowBlur=12
    for(const ch of text){
      if(':.'.includes(ch)){
        for(const v of ch===':'?[.31,.73]:[.93]){
          c.fillStyle=color;c.beginPath();c.arc(x+.113*w,y+v*h,w*.08,0,tau);c.fill()
        }
        x+=.23*w+gap
        continue
      }
      const arr=[[.5,0,0],[1,.25,1],[1,.75,1],[.5,1,0],[0,.75,1],[0,.25,1],[.5,.5,0]]
      arr.forEach(([u,v,r],i)=>{
        const on=digits2[+ch]&(1<<i)
        c.save();c.translate(x+u*w,y+v*h)
        if(r)c.rotate(pi/2)
        const a=(r?h*.25:w*.5)-.025*w,b=.087*w
        c.fillStyle=on?color:'#201817'
        if(!on)c.shadowBlur=0
        c.beginPath();c.moveTo(-a,0);c.lineTo(-a+b,-b);c.lineTo(a-b,-b)
        c.lineTo(a,0);c.lineTo(a-b,b);c.lineTo(-a+b,b);c.closePath();c.fill();c.restore()
      })
      x+=w+gap
    }
  }
  let last=''
  function update(seconds,ball){
    if(ball){
      nearNet(ball.x,ball.y,ball.z-1.575)
      farNet(-ball.x,ball.y,26.425-ball.z)
    }
    const ds=Math.round((298.5-seconds)*10)
    const reset=seconds<9.84?23.4:seconds<16.88?35.4:42.24
    const shot=Math.min(24,Math.ceil(reset-seconds))
    const txt=Math.floor(ds/600)+':'+String(Math.floor(ds/10)%60).padStart(2,'0')+'.'+ds%10
    if(last===txt+shot)return
    last=txt+shot
    const c=clock.image.getContext('2d')
    c.shadowBlur=0;c.fillStyle='#0b0c13';c.fillRect(0,0,512,384)
    readout(c,txt,65,104,22,'#fff061')
    readout(c,String(shot).padStart(2,'0'),116,175,178,'#ff4b25')
    c.shadowBlur=0;c.fillStyle='#0506084d'
    for(let i=0;i<384;i+=6)c.fillRect(0,i,512,1.35)
    clock.needsUpdate=true
  }
  update(0)
  return {update}
}
