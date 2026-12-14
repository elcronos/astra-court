// Low basketball trainers. All channels are estimated from the replay.
// No manufacturer mark, model or exact footwear size is asserted.
const {sin,cos,PI,abs,min,max}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
const mix=(a,b,t)=>a+(b-a)*t
const paints=[
 [0xea502f,0x331e26,0xcde439,0xd84627,0xff7251],
 [0xf3f3f4,0xdedecf,0xf3f3ef,0xdedfe2,0xf4f3f1],
 [0xd3c5c2,0xaaa4b3,0xf7ede6,0xeee9ed,0xcbc5d1],
 [0xe2e3db,0x9bb1c1,0xf2f2f5,0xe8e8e2,0xbec4c9],
 [0xdcd8d3,0xb1acaf,0xf3f3f1,0xd8d8dd,0xe6e3dd],
 [0xeeeef1,0x2a2730,0x26232b,0xf6f6f4,0xd6d0cb],
 [0xd6cccb,0xaaa2a7,0xeae9e9,0xeae8ed,0xc6b2b2],
 [0xf4f3f1,0xc2c7cf,0xebf1f1,0xf1f1eb,0xdde5ee],
 [0x211e24,0x17151c,0x312d32,0xc5986c,0xc6955e],
 [0xdf4436,0x503132,0xeda33e,0xb2262a,0xdf5135]
]
export function courtShoes(T,group,k,material,normalMap){
 const [upper,accent,lace,sole,rubber]=paints[k]
 const V=T.Vector3
 const mat=material('Mesh, rubber and laces',{normalMap,normalScale:new T.Vector2(.20,.20),vertexColors:true,roughness:.68})
 const worldUp=new V(0,1,0)
 const shade=new Map()
 return [1,-1].map(dir=>{
  const pts=[],colors=[],tex=[],indices=[]
  function vertex(x,y,z,u,v,hex){
   pts.push(x,y,z);tex.push(u,v)
   if(!shade.has(hex))shade.set(hex,new T.Color(hex).toArray())
   colors.push(...shade.get(hex))
  }
  function grid(n,m,fn){
   const start=pts.length/3
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const id=start+i+j*(n+1)
    fn(i,j,i/n,j/m)
    if(i<n&&j<m)indices.push(id,id+1,id+n+1,id+n+1,id+1,id+n+2)
   }
  }
  // Tailor a footprint along the inner arch, ball and toe box. The high
  // top rows progressively converge onto a padded opening round the ankle.
  const outline=[
   // lateral radius, height, front length, rear length, surface
   [.003,.003,.070,-.060,rubber],
   [.059,0,.212,.080,rubber],
   [.063,.006,.221,.086,rubber],
   [.065,.012,.224,.087,sole],
   [.066,.025,.225,.087,sole],
   [.066,.030,.224,.086,sole],
   [.064,.032,.221,.084,accent],
   [.063,.037,.222,.084,upper],
   [.062,.049,.213,.082,upper],
   [.060,.063,.199,.080,upper],
   [.057,.081,.160,.078,upper],
   [.054,.104,.115,.075,upper],
   [.053,.123,.078,.073,upper],
   [.053,.135,.051,.069,accent],
   [.044,.137,.044,.058,accent],
   [.040,.103,.037,.050,accent]
  ]
  const power=(q,n)=>Math.sign(q)*abs(q)**n
  function profile(row,t){
   const [r,h,tip,heel]=outline[row]
   const z=mix(-heel,tip,.5+.5*power(cos(t),.87))
   const toe=clamp((z-.092)/.127,0,1)
   const x=r*power(sin(t),row<11?.73:.91)*(1-.14*clamp((.10-z)/.12,0,1))-.005*toe*dir
   const rise=.018*toe*toe
   const y=h+rise+(row>7?clamp((row-7)/6,0,1)*(.007*cos(t)-.012*sin(t)**2):0)
   return new V(x,y,z)
  }
  grid(24,outline.length-1,(i,j,u,v)=>{
   const p=profile(j,u*2*PI)
   vertex(p.x,p.y,p.z,u*.6,v*.22,outline[j][4])
  })
  // Split the quarter and heel counter from the mesh upper.
  for(const sign of [-1,1]){
   const inset=[.046,.042,.038,.020,.010,0,-.003]
   grid(6,2,(i,j,u,v)=>{
    const row=7+(j===0?0:j===1?2:5),a=sign*(PI*(.34+.66*u)+v*inset[i]*7)
    const p=profile(row,a)
    const y=p.y-.015*v*v*(1-u)
    vertex(p.x+.0012*sign,y,p.z-.0015*u,u*.38,v*.18,accent)
   })
  }
  function tube(start,end,r,hex){
   const d=end.clone().sub(start).normalize()
   const x=d.clone().cross(worldUp).normalize(),y=d.clone().cross(x).normalize()
   grid(5,1,(i,j,u,v)=>{
    const p=start.clone().lerp(end,v).addScaledVector(x,r*cos(u*2*PI)).addScaledVector(y,r*sin(u*2*PI))
    vertex(p.x,p.y,p.z,u,v,hex)
   })
  }
  function tongue(z){return .169-.49*z-.003*z*z}
  grid(4,6,(i,j,u,v)=>{
   const z=.028+.147*v
   vertex((u-.5)*(.091-.019*v),tongue(z)-.007*(u-.5)**2*4,z,u*.13,v*.22,accent)
  })
  for(let i=0;i<6;i++){
   const z=.050+i*.019
   for(const sign of [-1,1]){
    const r=.036-i*.001
    const a=new V(-r*sign,tongue(z)-.004,z)
    const b=new V(0,tongue(z+.0095)+.005+.001*sign,z+.0095)
    const c=new V(r*sign,tongue(z+.019)-.004,z+.019)
    tube(a,b,.0032,lace);tube(b,c,.0032,lace)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
  geo.setIndex(indices);geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,mat)
  mesh.name=(dir>0?'Left':'Right')+' low-top shoe'
  mesh.receiveShadow=mesh.castShadow=true
  group.add(mesh)
  const frame=new T.Matrix4()
  function pose(hip,knee,ankle,pelvis,forward,width){
   const f=pelvis.clone();f.y=0
   if(f.lengthSq()<.002)f.copy(forward||new V(0,0,1))
   f.normalize()
   const axis=worldUp.clone().cross(f).normalize()
   const out=knee.clone().sub(hip).dot(axis)
   f.addScaledVector(axis,clamp(1.6*out+.081*dir,-.61,.61)).normalize()
   const scale=.96+.55*(width-.93)
   const clearance=max(0,ankle.y-.108*scale)
   const pitch=-clamp(clearance/.214,0,.89)*.95
   const z=f.clone().multiplyScalar(cos(pitch)).addScaledVector(worldUp,sin(pitch))
   const x=worldUp.clone().cross(z).normalize(),y=z.clone().cross(x).normalize()
   mesh.position.copy(ankle).addScaledVector(y,-.108*scale)
   mesh.position.y=max(.001,mesh.position.y)
   mesh.scale.setScalar(scale)
   mesh.quaternion.setFromRotationMatrix(frame.makeBasis(x,y,z))
   return f
  }
  return {mesh,pose}
 })
}
