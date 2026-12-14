// Projective texture atlas of the Long360 galleries. See gallery.py for the
// same court-space parametrization and selection of the observed side views.
function createGallery(THREE,scene,textures){
 const T=THREE, g=new T.Group()
 g.name='Long360 · seating bowl'
 scene.add(g)
 const sideProfiles=[
  [[1.5,0],[2.1,.5],[3.28,1.1],[6.6,.97],[7.1,.96],[13,3.04],[17.5,4.29],[19,4.93]],
  [[2.045,0],[2.16,1.06],[3.45,1.26],[5.95,.94],[7.48,1.14],[13,3.04],[17.5,4.29],[19,4.93]],
  [[1.99,0],[2.21,.96],[3.28,1.1],[5.65,1.18],[10.2,1.53],[14,2.97],[17.5,3.96],[19,4.43]]
 ]
 const common=[[2,0],[3,1.07],[7,1],[11,2.1],[17.5,4.29],[19,4.93]]
 const clip=t=>Math.max(0,Math.min(1,t))
 const mix=(a,b,t)=>a+(b-a)*t
 const lerp=(p,d)=>{
  for(let j=1;j<p.length;j++)if(d<=p[j][0])return mix(p[j-1][1],p[j][1],clip((d-p[j-1][0])/(p[j][0]-p[j-1][0])))
  return p[p.length-1][1]
 }
 const banks=[]
 for(let side=0;side<4;side++){
  const prof=sideProfiles[Math.min(side,2)]
  const mat=new T.MeshBasicMaterial({map:textures['gallery'+side+'.jpg'],side:T.DoubleSide,vertexColors:true})
  const length=[0]
  for(let j=1;j<prof.length;j++){
   length.push(length[j-1]+Math.hypot(prof[j][0]-prof[j-1][0],prof[j][1]-prof[j-1][1]))
  }
  const rows=prof.map(([d,y],k)=>[d,y,length[k]/length[length.length-1],1])
  // Above the last visible row, a shaded repeat of the upper strip extends
  // into the roof. It is illustrative, not observed by the camera ring.
  rows.push([19.05,5.20,.997,.30],[19.08,5.38,.985,.045],[19.07,5.94,.970,.018],
   [19.52,6.03,.965,.19],[20.18,6.19,.55,.26],[24.5,8.68,.749,.33],
   [28,11.45,.958,.08],[28,13,.998,.002])
  const pos=[],uv=[],col=[],ids=[]
  const nx=280
  // Additional rows resolve the corner slope and the cut-outs for the baskets.
  const grid=[]
  for(let j=1;j<rows.length;j++){
   const p=rows[j-1],q=rows[j],n=j<prof.length?Math.max(1,Math.ceil((q[0]-p[0])/.36)):1
   for(let l=0;l<n;l++)grid.push(p.map((a,k)=>mix(a,q[k],l/n)))
  }
  grid.push(rows[rows.length-1])
  grid.forEach(([d0,h,v,light],row)=>{
   for(let i=0;i<=nx;i++){
    const u=i/nx,s=u*2-1,corner=clip((Math.abs(s)-.7)/.3)
    const d=d0+corner*Math.max(0,1-d0/6)*(2-prof[0][0])/(1-prof[0][0]/6)
    let x,z,y=mix(h,lerp(common,d),corner*clip((5.2-h)/.27))
    if(side<2){x=(7.5+d)*(1-2*side); z=(14+d)*s}
    else{
     x=(7.5+d)*s; z=(14+d)*(5-2*side)
     y*=Math.max(clip((Math.abs(x)-.95)/.4),clip((d-5.4)/1.4))
    }
    // Bring the photographed courtside people upright. On the shallow
    // apron a single seated person otherwise spans several metres of floor.
    // Move sample points back along the contributing camera's ray.
    if(side>=2&&d>2.19&&d<8.5){
     const weight=clip((Math.abs(x)-.95)/.84)*clip((.99-Math.abs(s))/.18)
     const depth=lerp([[2.19,2.19],[5.4,2.91],[6.5,4.62],[8.5,8.5]],d)
     const pull=(d-depth)*weight
     const sourceX=side===2?lerp([[-1,23],[-.28,23],[-.01,-2],[.19,-4.5],[.5,-19],[.62,-17],[.81,8]],s)
                           :lerp([[-1,13],[-.39,13],[-.22,-13],[-.03,-13],[.17,13],[.28,13],[.4,-15]],s)
     const t=pull/(65+d)
     x=mix(x,sourceX,t)
     y=mix(y,14.8,t)
     z-=pull*(5-2*side)
    }
    if(side===1&&d>2.16&&d<5.9){
     const pull=Math.min((d-2.16)*.86,(5.9-d)*.82)*(1-corner)
     x+=pull
     y+=(14.75-y)*pull/(48+d)
     z+=(mix(5.8,-21.6,clip((s-.2)/.31))-z)*pull/(48+d)
    }
    if(side===0&&d>1.5&&d<6.3){
     const pull=Math.min((d-1.5)*.67,(6.3-d)*.45)*(1-corner)
     x-=pull
     y+=(14.75-y)*pull/(47.5+d)
     z+=(mix(11,-14,clip((s+.2)/.4))-z)*pull/(47.5+d)
    }
    pos.push(x,y-.004,14+z);uv.push(u,v)
    const shade=light*(1-.28*corner)*(1-.29*clip((d-4)/12))*(1-(side<2 ? .68 : .4)*clip((d-3.7)/1.2)*clip((8.5-d)/1.7))
    col.push(shade,shade,shade)
    const k=row*(nx+1)+i
    if(i<nx&&row<grid.length-1)ids.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)
   }
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setIndex(ids)
  const mesh=new T.Mesh(geo,mat)
  mesh.name='Photographic bank '+side
  // Shadowed balcony edge masks the narrow unobserved lift between tiers.
  const fascia=new T.Group()
  mesh.add(fascia)
  const rail=(radius,base,height,depth,color)=>{
   const long=side<2,sign=side%2?-1:1
   const span=2*((long?14:7.5)+radius)
   const section=new T.BoxGeometry(long?depth:span,height,long?span:depth)
   const edge=new T.Mesh(section,new T.MeshBasicMaterial({color}))
   edge.position.set(long?sign*(7.5+radius):0,base+height*.5,14+(long?0:sign*(14+radius)))
   fascia.add(edge)
  }
  rail(18.98,4.35,1.59,.32,0x17202a)
  rail(18.78,4.41,.16,.16,0x3d4754)
  rail(18.78,4.62,.035,.16,0x8693a0)
  rail(18.78,4.72,.81,.16,0x0d141d)
  rail(18.78,5.55,.12,.16,0x29323c)
  rail(18.78,5.72,.13,.16,0x4b5763)
  g.add(mesh);banks.push(mesh)
 }
 return {
  group:g,
  update(p){
   // Leave the observed rows rigid for in-court views. Beyond the bowl,
   // lower just the foreground bank when it would eclipse the action.
   const run=[p.x-7.5,-p.x-7.5,p.z-28,-p.z]
   for(let i=0;i<4;i++){
    const slope=run[i]>1.8?p.y/run[i]:10
    const scale=clip(slope*1.90)
    banks[i].scale.y=Math.max(.025,scale)
    banks[i].visible=scale>.055
   }
  }
 }
}
