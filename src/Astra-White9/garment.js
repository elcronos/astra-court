// A sleeveless basketball jersey, in metres. Each pattern piece has its
// own outward-readable UVs. v is the height above the hem on the flat pattern.
// The corresponding canvas coordinate is 1-v. The wearer faces +Z.
function createGarment(T, frontMat, backMat, trimMat) {
  const V=T.Vector3, {sin,cos,exp,abs,sqrt,PI}=Math
  const mix=(a,b,t)=>a+(b-a)*t
  const clamp=t=>Math.min(1,Math.max(0,t))
  const ease=t=>clamp(t)**2*(3-2*clamp(t))
  const bell=x=>exp(-x*x)
  const W=48,H=50,A=20,B=14,neckWidth=1/3
  const index=(i,j)=>i+j*(W+1)
  const group=new T.Group()
  group.name='White 9 — game jersey'
  const lining={points:[],tex:[],colors:[],faces:[]}
  const trim={points:[],tex:[],colors:[],faces:[]}
  const shades=new Map()
  function color(code){
    if(!shades.has(code))shades.set(code,new T.Color(code).toArray())
    return shades.get(code)
  }
  function add(g,mat,name){
    const mesh=new T.Mesh(g,mat)
    mesh.name=name
    group.add(mesh)
  }
  function geometry(data){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(data.points,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(data.tex,2))
    if(data.colors)geo.setAttribute('color',new T.Float32BufferAttribute(data.colors,3))
    geo.setIndex(data.faces)
    geo.computeVertexNormals()
    return geo
  }
  // First draft each panel flat. The centre columns start on a rounded neck
  // edge. Each wing starts on a shoulder and sweeps under the arm to the seam.
  function pattern(i,j,face){
    const d=2*i/W-1
    if(j>=A){
      const f=Math.min(i,W-i)
      const seam=Math.sign(d)*(f<=B?mix(1,neckWidth,f/B):neckWidth*(W/2-f)/(W/2-B))
      return [mix(seam,d,ease((j-A)/11)),.37+.63*(j-A)/(H-A)]
    }
    const q=j/A,s=.62*ease(q)+.38*q*q
    let u,t
    if(i>=B&&i<=W-B){
      const a=(i-W/2)/(W/2-B)
      u=neckWidth*mix(sin(a*PI/2),a,s)
      t=mix((face>0?.223:.056)*cos(a*PI/2)**2*(1+.62*sin(a*PI/2)**2),.37,s)
    }else{
      const w=(B-Math.min(i,W-i))/B
      const edge=.61-.055*sin(PI*q)+.39*q*q*q
      u=Math.sign(d)*mix(neckWidth,edge,w)
      t=mix(.042*w*w,.37,s)
    }
    return [u,t]
  }
  // Cross sections meet continuously at the side and shoulder seams.
  // Folds are fields on the fabric perimeter so highlights move as one
  // around the sides instead of showing a seam in the simulated drape.
  const shoulderHeight=d=>.042*clamp((abs(d)-neckWidth)/(.61-neckWidth))**2
  function sew(d,t,side){
    const angle=(side>0?d:2+d)*PI/2
    const depth=side*cos(PI*d/2)
    const shoulder=shoulderHeight(d)
    const foldOver=sqrt(Math.max(0,1-exp(-Math.max(0,t-shoulder)*12)))
    const fullness=bell((t-.34)/.235)
    const radius=.232+.023*fullness+.020*ease((t-.72)/.27)
    const thick=.136+.022*fullness+.018*ease((t-.76)/.24)
    const x=side*radius*d*(1.23+.04*d*d-.27*d**4)
    const z=thick*depth*foldOver
    const a=angle,flank=sin(a)**2
    const sag=t+.025*cos(4*a+.7)+.022*sin(a-.4)
    const flow=a+.09*cos(2*a+4*t)-.10*t+.042*sin(5*a-3*t)
    let r=(.0014+.0035*flank+.0028*t)*(
         sin(11*flow+2*t)+.51*sin(17*a-4*t+.55*cos(3*a))
        +.32*sin(23*a+5*t))
    // Local waves radiating from the armholes and gathering near the waist.
    r+=flank*bell((t-.45)/.19)*.0055*sin(41*t+6*abs(cos(a))+.7*sin(a))
    r+=.005*bell((sag-.81)/.15)*sin(48*sag+1.1*sin(4*a))
    r+=.003*bell((sag-.91)/.09)*sin(63*sag+3*sin(a))
    r+=.0027*sin(7*a+17*t)*bell((t-.69)/.22)
    r*=ease((t-shoulder)/.09)*(.24+.76*ease(t/.21))
    const X=x+r*sin(a)+.003*sin(6*t)
    const Z=z+r*depth*foldOver+.008*sin(t*4-.5)+.013*fullness
    const hem=.0047*sin(5*a+.7)+.007*cos(2*a+.4)+.0027*sin(13*a)
    const Y=.75*(1-t)+hem*ease((t-.62)/.38)+.0026*sin(3*a+12*t)*ease((t-shoulder)/.20)*ease((1-t)/.13)
    return new V(X,Y,Z)
  }
  function panel(face){
    const data={points:[],tex:[],faces:[]}
    const verts=[]
    for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
      const [d,t]=pattern(i,j,face)
      const pos=sew(d,t,face)
      // Follow the surface derivatives rather than the triangular grid.
      // This keeps the varying row density below the armhole invisible.
      const step=.00012,h=t-shoulderHeight(d)
      const dX=sew(d+step,h+shoulderHeight(d+step),face)
        .sub(sew(d-step,h+shoulderHeight(d-step),face))
      const dY=sew(d,t+step,face).sub(sew(d,t-Math.min(h,step),face))
      verts.push({pos,n:dY.cross(dX).normalize()})
      data.points.push(...pos.toArray())
      data.tex.push(.5*(1+d),1-t)
    }
    // Pick the least skewed diagonal at the shoulder curves, where
    // the constant-height grid fans away from the collar.
    function score(a,b,c){
      const p=verts[a],q=verts[b],r=verts[c]
      const ab=q.pos.clone().sub(p.pos),ac=r.pos.clone().sub(p.pos)
      const lengths=ab.lengthSq()+ac.lengthSq()+r.pos.distanceToSquared(q.pos)
      const norm=p.n.clone().add(q.n).add(r.n).normalize()
      return ab.cross(ac).dot(norm)/lengths
    }
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const p=index(i,j),q=p+W+1
      const forward=Math.min(score(p,q,q+1),score(p,q+1,p+1))
      const reverse=Math.min(score(p,q,p+1),score(p+1,q,q+1))
      if(forward>=reverse)data.faces.push(p,q,q+1,p,q+1,p+1)
      else data.faces.push(p,q,p+1,p+1,q,q+1)
    }
    const geo=geometry(data)
    return {geo,verts,at:(i,j)=>verts[index(i,j)]}
  }
  const front=panel(1),back=panel(-1)
  function join(i,j){
    const a=front.at(i,j),b=back.at(W-i,j)
    const n=a.n.clone().add(b.n).normalize()
    a.n.copy(n);b.n.copy(n)
  }
  for(let i=0;i<=B;i++){join(i,0);join(W-i,0)}
  for(let j=A;j<=H;j++){join(0,j);join(W,j)}
  // The interior is unprinted cloth. Reverse the winding and inset the
  // surface by one fabric thickness so the graphics never show through.
  const liningColor=color(0xd6d8df)
  for(const panel of [front,back]){
    const start=lining.points.length/3,geo=panel.geo
    const normals=geo.getAttribute('normal')
    panel.verts.forEach(({pos,n},i)=>{
      normals.setXYZ(i,n.x,n.y,n.z)
      lining.points.push(...pos.clone().addScaledVector(n,-.0012).toArray())
      lining.colors.push(...liningColor)
    })
    lining.tex.push(...geo.getAttribute('uv').array)
    const ids=geo.index.array
    for(let j=0;j<ids.length;j+=3)lining.faces.push(start+ids[j],start+ids[j+2],start+ids[j+1])
  }
  // Each path follows the edge with the printed side out and fabric to its
  // left. Roll the binding over the exposed edge onto the inside surface.
  const white=0xf6f5f2,purple=0x58416c,gold=0xc49d5d
  function tape(loop,kind){
    const len=loop.length
    const ring=i=>loop[(i+len)%len]
    const w=kind==='neck'?1:kind==='arm'?.74:.85
    const edges=loop.map(({n,pos},i)=>{
      const tangent=ring(i+1).pos.clone().sub(ring(i-1).pos).normalize()
      return {n,pos,inner:new V().crossVectors(n,tangent).normalize()}
    })
    const profile=kind==='hem'?
      [[.004,-.0016,white],[0,-.0016,white],[-.0006,.0004,white],[.006,.0009,white],[.007,-.0002,white]]:
      [[.004,-.0018,white],[0,-.0017,white],[-.00075,.0006,white],
       [.002,.0013,white],[.0046,.0016,purple],[.0064,.0014,white],
       [.0086,.0016,gold],[.0115,.0012,white],[.012,-.0004,white]]
    for(let k=1;k<profile.length;k++){
      const tint=color(profile[k][2])
      const start=trim.points.length/3
      for(let i=0;i<=len;i++){
        const {pos,n,inner}=edges[i%len]
        for(let h=k-1;h<=k;h++){
          const [d,z]=profile[h]
          trim.points.push(...pos.clone().addScaledVector(inner,w*d).addScaledVector(n,z).toArray())
          trim.tex.push(i/len,h/(profile.length-1))
          trim.colors.push(...tint)
        }
        const j=start+2*i
        if(i<len)trim.faces.push(j,j+2,j+3,j,j+3,j+1)
      }
    }
  }
  const neck=[],hem=[]
  for(const sheet of [front,back]){
    for(let i=W-B;i>B;i--)neck.push(sheet.at(i,0))
    for(let i=0;i<W;i++)hem.push(sheet.at(i,H))
  }
  tape(neck,'neck');tape(hem,'hem')
  for(const sheet of [front,back]){
    const other=sheet===front?back:front,arm=[]
    for(let j=0;j<A;j++)arm.push(sheet.at(0,j))
    for(let j=A;j>0;j--)arm.push(other.at(W,j))
    tape(arm,'arm')
  }
  const binding=trimMat.clone()
  binding.vertexColors=true
  binding.side=T.DoubleSide
  binding.name='Bound edges and jersey interior'
  add(front.geo,frontMat,'Front panel')
  add(back.geo,backMat,'Back panel')
  const inner=geometry(lining)
  for(const [i,v] of [...front.verts,...back.verts].entries()){
    inner.attributes.normal.setXYZ(i,-v.n.x,-v.n.y,-v.n.z)
  }
  add(inner,binding,'Inner knit')
  add(geometry(trim),binding,'Collar, armholes and hem')
  let floor=Infinity
  for(const part of group.children){
    part.geometry.computeBoundingBox()
    floor=Math.min(floor,part.geometry.boundingBox.min.y)
  }
  for(const part of group.children)part.geometry.translate(0,-floor,0)
  return group
}
