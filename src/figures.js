// Anonymous, articulated tracking models. Joint coordinates are metres, Y up.
function createAthlete(THREE, scene, number, isWhite) {
  const T=THREE, V=T.Vector3, X=new V(1,0,0), Y=new V(0,1,0), Z=new V(0,0,1);
  const node=p=>{const b=new T.Group();p.add(b);return b};
  const group=node(scene), head=node(group), torso=node(group);
  const mesh=(p,g,m)=>{const b=new T.Mesh(g,m);p.add(b);return b};
  const material=color=>new T.MeshStandardMaterial({color,roughness:.81});
  const sphere=new T.SphereGeometry(1,16,12);
  const oval=(p,m,x,y,z,w,h,d)=>{
    const b=mesh(p,sphere,m);b.position.set(x,y,z);b.scale.set(w,h,d);return b
  };
  const kit=isWhite?'#f4f4f2':'#12203c', trim=isWhite?'#ca2940':'#f4f7ff';
  const idx=Math.abs(parseInt(number)||0);
  const skin=material([0x985f46,0x6b4132,0xaa6951,0xc68b65,0x7e4b38][idx%5]);
  const dark=material(0x211d23), cloth=material(kit), stripe=material(trim), white=material(0xededeb);
  const sole=material(isWhite?0xb92c3d:0x2d405e);
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=kit;ctx.fillRect(0,0,1024,512);
  for (const x of [256,768]) {
    ctx.fillStyle='#c92e43';ctx.fillRect(x-17,0,34,512);
    ctx.fillStyle=trim;ctx.fillRect(x-7,0,14,512);
  }
  ctx.fillStyle=trim;ctx.textAlign='center';
  for(const x of [0,512,1024]){
    ctx.font='bold 47px Arial';ctx.fillText('ASTRA',x,155,213);
    ctx.font='bold 221px Arial';ctx.fillText(String(number),x,368,233);
  }
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const jersey=new T.MeshStandardMaterial({map:tex,roughness:.9});
  // Variable elliptical cross sections, all joint spans are scaled independently.
  function shape(parent,m,rows) {
    const pos=[],uv=[],ind=[],count=20;
    rows.forEach(([y,w,d=w],j)=>{
      for(let i=0;i<=count;i++){
        const u=i/count,a=2*Math.PI*(u-.5);
        pos.push(Math.sin(a)*w,y,Math.cos(a)*d);uv.push(u,y);
        const k=j*(count+1)+i;
        if(i<count&&j<rows.length-1)ind.push(k,k+1,k+count+1,k+1,k+count+2,k+count+1);
      }
    });
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geom.setIndex(ind);geom.computeVertexNormals();
    return mesh(parent,geom,m);
  }
  shape(torso,jersey,[[-.10,0],[-.06,.18,.13],[.16,.168,.123],[.35,.166,.123],
    [.70,.204,.14],[.89,.218,.128],[1.01,.19,.106],[1.07,.095,.082],[1.08,0]]);
  shape(torso,cloth,[[-.22,0],[-.16,.174,.124],[.01,.184,.137],[.12,.176,.128],[.13,0]]);
  shape(torso,stripe,[[.068,.181,.134],[.088,.181,.134]]);
  oval(torso,stripe,0,1.027,0,.111,.054,.099);
  const neck=oval(group,skin,0,0,0,.068,.10,.068);
  oval(head,skin,0,.012,0,.096,.118,.108);
  oval(head,skin,0,-.043,.024,.082,.083,.084);
  oval(head,skin,0,-.017,.102,.021,.03,.022);
  oval(head,dark,0,.082,-.011,.101,.063+.009*(idx%3),.11);
  oval(head,dark,0,.034,-.066,.092,.085,.054);
  for(const sign of [-1,1]){
    oval(head,skin,sign*.091,-.006,-.004,.017,.032,.021);
    oval(head,dark,sign*.04,.011,.098,.018,.005,.006);
  }
  if(idx%4===0)oval(head,stripe,0,.049,0,.105,.019,.113);
  const shadowMat=new T.MeshBasicMaterial({color:0x061129,transparent:true,opacity:.14,depthWrite:false});
  const shadow=oval(group,shadowMat,0,.005,0,.45,.002,.29);
  const sides=[0,1].map(i=>{
    const arm=node(group),fore=node(group),thigh=node(group),calf=node(group),shoe=node(group);
    oval(arm,skin,0,.05,0,.084,.258,.084);
    shape(arm,skin,[[0,.077],[.38,.072],[.56,.073],[.93,.05],[1,.047]]);
    oval(fore,skin,0,0,0,.051,.156,.051);
    shape(fore,skin,[[0,.05],[.21,.059],[.53,.05],[.91,.033],[1,.034]]);
    if(i===idx%2)shape(fore,stripe,[[.79,.043],[.91,.038]]);
    oval(fore,skin,0,1.16,0,.045,.28,.031);
    oval(fore,skin,.036,1.12,0,.022,.139,.021);
    shape(thigh,skin,[[0,.1],[.50,.094],[.88,.066],[1,.063]]);
    shape(thigh,cloth,[[-.21,0],[-.12,.103],[.2,.114],[.64,.112],[.66,0]]);
    shape(thigh,stripe,[[.575,.114],[.616,.114]]);
    oval(calf,skin,0,0,0,.068,.154,.068);
    shape(calf,skin,[[0,.06],[.29,.071],[.46,.066],[.74,.045],[1,.036]]);
    shape(calf,white,[[.69,.052],[.9,.048],[1.1,.052]]);
    oval(shoe,white,0,-.014,.025,.07,.073,.105);
    oval(shoe,white,0,-.052,.09,.072,.049,.152);
    oval(shoe,sole,0,-.084,.077,.077,.026,.174);
    oval(shoe,sole,0,-.035,.042,.074,.016,.086);
    return {arm,fore,thigh,calf,shoe};
  });
  const sub=(a,b)=>a.clone().sub(b), mid=(a,b)=>a.clone().lerp(b,.5);
  const orient=(o,x,y)=>{
    let z=x.clone().cross(y);
    if(z.lengthSq()<.000001)return;
    y=y.clone().normalize();z.normalize();
    o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(z),y,z));
  };
  const span=(o,a,b)=>{
    const d=sub(b,a);o.position.copy(a);o.scale.y=Math.max(.01,d.length());
    o.quaternion.setFromUnitVectors(Y,d.lengthSq()<1e-8?Y:d.normalize());
  };
  function update(points){
    const p=points.map(a=>new V(...a));
    const shoulders=mid(p[5],p[6]),hips=mid(p[11],p[12]);
    const left=sub(p[5],p[6]).normalize().addScaledVector(sub(p[11],p[12]).normalize(),.37);
    const up=sub(shoulders,hips);
    torso.position.copy(hips);torso.scale.y=Math.max(.25,up.length());orient(torso,left,up);
    const face=mid(p[3],p[4]),headAxis=sub(p[3],p[4]);
    if(face.distanceTo(shoulders)>.48||face.distanceTo(shoulders)<.11)face.copy(shoulders).addScaledVector(up.clone().normalize(),.255);
    head.position.copy(face);
    orient(head,headAxis.length()<.05?left:headAxis,Y.clone().addScaledVector(up,.32));
    span(neck,shoulders,face);neck.position.lerp(face,.5);neck.scale.y*=.61;
    shadow.position.set(hips.x,.006,hips.z);
    for(let i=0;i<2;i++){
      const {arm,fore,thigh,calf,shoe}=sides[i];
      span(arm,p[5+i],p[7+i]);span(fore,p[7+i],p[9+i]);
      span(thigh,p[11+i],p[13+i]);span(calf,p[13+i],p[15+i]);
      shoe.position.copy(p[15+i]);shoe.position.y=Math.max(.108,shoe.position.y);
      orient(shoe,sub(p[11],p[12]),Y);shoe.rotateY(i?-.16:.16);
    }
  }
  return {update,group,head};
}

function createBall(THREE,scene){
  const T=THREE,ball=new T.Group();
  scene.add(ball);
  const leather=new T.MeshStandardMaterial({color:0xe96a21,roughness:.73});
  ball.add(new T.Mesh(new T.SphereGeometry(.1195,44,28),leather));
  const rubber=new T.MeshStandardMaterial({color:0x291914});
  for (let j=0;j<4;j++){
    const pts=[];
    for(let i=0;i<96;i++){
      const a=i*Math.PI/48,c=Math.cos(a),s=Math.sin(a);
      const phi=(j===2?1:-1)*(.83-.49*c*c);
      const v=j===0?[c,s,0]:j===1?[0,c,s]:[Math.cos(phi)*c,Math.cos(phi)*s,Math.sin(phi)];
      pts.push(new T.Vector3(...v).multiplyScalar(.119));
    }
    ball.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),96,.0026,6,true),rubber));
  }
  return ball;
}
