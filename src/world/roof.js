// Illustrative roof above the camera ring. No extra scene lighting.
function createRoof(THREE,scene){
  const T=THREE,V=T.Vector3,pi=Math.PI,Y=new V(0,1,0)
  const roof=new T.Group()
  roof.name='Steel roof and lighting gantries'
  scene.add(roof)
  const jobs=[],halos=[]
  let seed=73
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  // Batch all repeated extrusions and fixtures. Colors approximate the
  // reflected light above the recorded grandstand, away from the lamps.
  function parts(geo,mat){
    const items=[]
    jobs.push(()=>{
      const m=new T.InstancedMesh(geo,mat,items.length)
      for(let i=0;i<items.length;i++){
        m.setMatrixAt(i,items[i][0]);m.setColorAt(i,items[i][1])
      }
      roof.add(m)
    })
    return (p,q,w,h,d,c)=>items.push([new T.Matrix4().compose(p,q,new V(w,h,d)),new T.Color(c)])
  }
  const steel=new T.MeshLambertMaterial()
  const cuboid=parts(new T.BoxGeometry(),steel)
  const tube=parts(new T.CylinderGeometry(.5,.5,1,12),steel)
  const bulb=parts(new T.BoxGeometry(),new T.MeshBasicMaterial())
  const q0=new T.Quaternion()
  function box(x,y,z,w,h,d,c){cuboid(new V(x,y,z),q0,w,h,d,c)}
  function link(a,b,width,c,pipe=false,depth=width){
    const dir=new V().subVectors(b,a)
    const p=a.clone().lerp(b,.5),h=dir.length()
    const q=new T.Quaternion().setFromUnitVectors(Y,dir.normalize())
    if(pipe)tube(p,q,width,h,depth,c)
    else cuboid(p,q,width,h,depth,c)
  }
  const navy=0x101721,steelA=0x263443,steelB=0x384659,steelC=0x506070
  const ridge=x=>22.8-.00375*x*x
  // The parapet overlaps the unobserved upper rows to avoid bright seams.
  for(const side of [-1,1]){
    box(side*35.55,16.1,14,.23,8.2,84.3,0x10151f)
    box(0,17.8,14+side*42.02,71.25,11.9,.19,0x0e161e)
    for(let k=0;k<5;k++){
      box(side*35.2,13.2+.42*k,14,.56,.13,84,steelA)
      box(0,13.2+.42*k,14+side*41.73,70,.13,.56,steelA)
    }
    for(let i=-6;i<=6;i++){
      const z=14+i*6.38
      box(35.2*side,15.2,z,.57,5.8,.58,steelA)
      box(35.14*side,15.3,z,.65,.125,1.18,steelC)
      box(i*5.5,15.8,14+side*41.5,.43,7.1,.72,steelA)
    }
  }
  // Shallow vaulted acoustic deck and longitudinal battens.
  const span=71/24
  for(let i=0;i<24;i++){
    const x=-35.5+span*i,x2=x+span
    const q=new T.Quaternion().setFromAxisAngle(new V(0,0,1),Math.atan2(ridge(x2)-ridge(x),span))
    cuboid(new V((x+x2)/2,(ridge(x2)+ridge(x))/2,14),q,Math.hypot(span,ridge(x2)-ridge(x))+.07,.3,84.4,i%2?0x121a24:0x151d29)
    for(let t=0;t<4;t++){
      const u=x+t*.25*span
      box(u,ridge(u)-.305,14,t? .056:.21,t?.21:.39,84.06,t?0x1e2936:0x273648)
    }
  }
  // Back-to-back arched steel trusses, with diagonals and lower bracing.
  for(let i=-6;i<=6;i++){
    const z=14+6.38*i
    for(let j=0;j<24;j++){
      const x=-35.5+span*j,x2=x+span
      const a=ridge(x)-.54,b=ridge(x2)-.54
      for(const dz of [-.31,.31]){
        const l=z+dz
        link(new V(x,a,l),new V(x2,b,l),.115,steelB,true)
        link(new V(x,a-2.26,l),new V(x2,b-2.26,l),.143,steelA,true)
        link(new V(x,j%2?a:a-2.26,l),new V(x2,j%2?b-2.26:b,l),.081,steelB,true)
      }
      box(x,a-2.26,z,.21,.225,.83,steelB)
      link(new V(x,a,z-.31),new V(x,a-2.26,z+.31),.07,steelB,true)
      if(i<6&&(j===2||j===8||j===15||j===21)){
        link(new V(x,a-2.23,z),new V(x2,b-2.23,z+6.38),.064,steelA,true)
        link(new V(x,a-2.23,z+6.38),new V(x2,b-2.23,z),.064,steelA,true)
      }
    }
  }
  // Ducts above the upper aisles, hanging rods and intake louvres.
  for(const s of [-1,1]){
    const x=27.94*s
    link(new V(x,15.24,-27.4),new V(x,15.24,55.4),.93,0x3e4c5b,true)
    for(let i=-6;i<=6;i++){
      const z=14+i*6.38
      link(new V(x,15.24,z-.052),new V(x,15.24,z+.052),1.025,0x1e293a,true)
      box(x,16.11,z,.042,2.23,.052,steelB)
      const u=x-s*.422
      box(u,15.24,z+1.57,.205,.463,1.59,0x131d26)
      for(let j=-2;j<=2;j++)box(u-.102*s,15.26+j*.085,z+1.57,.071,.027,1.54,steelC)
      if(i%2===0){
        const a=new V(25*s,14.61,z-1.23),b=new V(25*s,14.61,z+1.23)
        link(a,b,.122,steelA)
        box(25*s,15.8,z,.031,2.46,.031,steelB)
        for(let j=-2;j<=2;j++){
          box(25*s,14.46,z+j*.46,.53,.3,.438,0x252f39)
          bulb(new V(24.73*s,14.44,z+j*.46),q0,.07,.147,.354,0xbdd5e9)
        }
      }
    }
  }
  // Flood luminaires. Each housing has a reflector, separate lens panes
  // and a narrow shadow line at the edge. Orient their faces at the court.
  function flood(p,aim){
    const rot=new T.Quaternion().setFromUnitVectors(new V(0,-1,0),aim.clone().sub(p).normalize())
    const local=(x,y,z)=>new V(x,y,z).applyQuaternion(rot).add(p)
    cuboid(local(0,0,0),rot,2.65,.29,1.24,0x222f3d)
    cuboid(local(0,-.15,0),rot,2.69,.05,1.28,0x637080)
    cuboid(local(0,-.19,0),rot,2.62,.043,1.21,0x202b35)
    for(let i=-2;i<=2;i++)for(const j of [-1,1]){
      const x=i*.513,z=j*.291
      const color=rand()>.2?0xf4fbff:0xd7ebff
      cuboid(local(x,-.215,z),rot,.49,.047,.539,0x8195aa)
      bulb(local(x,-.247,z),rot,.448,.026,.501,color)
      cuboid(local(x,-.262,z),rot,.48,.015,.012,0x526b84)
    }
    for(const s of [-1,1]){
      const a=local(s*1.24,0,0)
      link(a,new V(a.x,18.96,a.z),.049,steelC)
    }
    halos.push(...local(0,-.38,0).toArray())
  }
  for(const side of [-1,1]){
    const x=14.9*side
    for(const [h,dx,c] of [[16.55,-.37,steelB],[16.55,.37,steelB],[17.32,-.37,steelA],[17.32,.37,steelA]]){
      link(new V(x+dx,h,-18),new V(x+dx,h,46),.105,c,true)
    }
    for(let i=0;i<32;i++){
      const z=-18+i*2
      for(const dx of [-.37,.37]){
        link(new V(x+dx,16.55,z),new V(x+dx,17.32,z+1),.045,steelC,true)
        link(new V(x+dx,17.32,z+1),new V(x+dx,16.55,z+2),.045,steelC,true)
      }
    }
    for(let i=-4;i<=4;i++){
      const z=14+6.38*i
      box(x,17.69,z,.24,2.12,.31,steelA)
      flood(new V(x,15.69,z),new V(2.53*side,0,14+i*3.1))
    }
    for(const x of [-8.5,0,8.5]){
      flood(new V(x,16.51,14+side*22.33),new V(x*.55,0,14+side*8))
    }
    // Curved speaker arrays tucked between banks.
    for(const z of [1.3,26.7]){
      const u=10.45*side
      for(const dx of [-.39,.39])box(u+dx,17.29,z,.022,3.88,.021,steelA)
      box(u,15.57,z,1.05,.109,.79,steelC)
      for(let i=0;i<7;i++){
        const angle=.26+i*.123
        const q=new T.Quaternion().setFromAxisAngle(new V(0,0,1),side*angle)
        const p=new V(u+side*1.6*(Math.cos(angle)-1),15.59-1.75*Math.sin(angle),z)
        cuboid(p,q,.684,.228,.974,0x10141b)
        cuboid(p.clone().add(new V(-side*.35,0,0).applyQuaternion(q)),q,.035,.194,.962,0x272e35)
      }
    }
  }
  // Per-fixture bloom without a full-screen postprocessing pass.
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d'),grad=c.createRadialGradient(64,64,0,64,64,64)
  for(const [stop,alpha] of [[0,.46],[.14,.31],[.31,.106],[.6,.033],[1,0]])grad.addColorStop(stop,'rgba(169,204,255,'+alpha+')')
  c.fillStyle=grad;c.fillRect(0,0,128,128)
  const lens=new T.CanvasTexture(canvas)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(halos,3))
  roof.add(new T.Points(geo,new T.PointsMaterial({size:7.7,transparent:true,depthWrite:false,blending:T.AdditiveBlending,map:lens})))
  jobs.forEach(fn=>fn())
  return {group:roof,update(pos){roof.visible=pos.y<=12.5}}
}
