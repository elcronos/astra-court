// Decode a sparse surface-net mesh. A directed crossing connects four
// neighbouring cell vertices. Colour is fused from the contributing views.
function volumes(T,scene,stations){
 const field=new Int32Array(128*160*128),max=30000, stride=[1,128,20480]
 const linear=new Float32Array(256)
 for(let j=0;j<256;j++)linear[j]=(Math.max(0,j/255+.055)/1.055)**2.4
 const gray=new T.DataTexture(new Uint8Array([80,85,90,255]),1,1);gray.needsUpdate=true
 const shared={value:gray}
 const material=k=>new T.ShaderMaterial({
  uniforms:{surface:{value:k},frames:shared,lensDirection:{value:Array.from({length:12},()=>new T.Vector3())},projections:{value:new Float32Array(108)},usePhoto:{value:0}},
  side:T.DoubleSide,vertexColors:true,
  vertexShader:`
   attribute float witnesses;
   varying vec3 localPos,vColor,vEye,norm;
   varying vec4 mask[3];
   varying float height;
   void main(){
    localPos=position;
    vColor=color;
    norm=normal;
    vEye=cameraPosition-modelMatrix[3].xyz-position;
    height=(modelMatrix*vec4(position,1.)).y;
    for(int c=0;c<3;c++){
      float block=floor(witnesses/exp2(4.*float(c)));
      mask[c]=mod(floor(block*vec4(1.,.5,.25,.125)),2.);
    }
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
  uniform float surface,usePhoto;
  uniform mat3 projections[12];
  uniform vec3 lensDirection[12];
  uniform sampler2D frames;
  varying vec3 localPos,vColor,vEye,norm;
  varying vec4 mask[3];
  varying float height;
  void main(){
    vec3 n=normalize(norm);
    vec3 eye=normalize(vEye),color=vColor;
    if(usePhoto>.5&&height>-.001){
     vec3 weighted=vec3(0.);
     float w=0.;
     vec3 p=localPos-n*.005;
     for(int c=0;c<12;c++){
      float valid=mask[c/4][c%4];
      vec3 dir=lensDirection[c];
      float face=dot(n,dir);
      float angle=dot(eye,dir);
      if(valid<.02||face<-.04||angle<.43)continue;
      mat3 m=projections[c];
      vec2 pixel=vec2(dot(p,m[0]),dot(p,m[1]))/(1.+dot(p,m[2]));
      vec2 local=pixel+vec2(80.5,168.5);
      if(min(local.x,local.y)<1.||local.x>159.||local.y>383.)continue;
      float slot=surface*12.+float(c);
      vec2 uv=(vec2(mod(slot,16.),floor(slot/16.))*vec2(160.,384.)+local)/vec2(2560.,3840.);
      vec3 obs=texture2D(frames,uv).rgb;
      vec3 diff=obs-sqrt(vColor);
      float err=dot(diff,diff);
      float quality=exp(-err*6.);
      // Near the requested angle, favour a single detailed view while
      // keeping a continuous handoff as the user moves around a player.
      float score=exp2(63.*(angle-1.))*smoothstep(-.04,.52,face)*valid*valid;
      score*=.12+.88*quality;
      float paint=max(smoothstep(.16,.27,obs.g-obs.b),smoothstep(.24,.39,obs.r-obs.g));
      score*=1.-.99*paint*smoothstep(.12,.23,height);
      weighted+=score*obs;w+=score;
     }
     float trust=smoothstep(.0001,.018,w);
     vec3 detail=weighted/max(.00001,w);
     vec3 base=sRGBTransferOETF(vec4(vColor,1.)).rgb;
     float facing=smoothstep(.04,.54,dot(eye,n));
     float limit=mix(.093,.52,facing);
     detail=clamp(detail,base-limit,base+limit);
     float k=.64+.34*facing;
     color=mix(vColor,sRGBTransferEOTF(vec4(detail,1.)).rgb,trust*k);
    }
    // Keep recorded shading. A small overhead contribution gives clothing
    // contours definition as the camera moves past the measured angles.
    float sky=clamp(dot(n,normalize(vec3(.20,1.,.13))),-1.,1.);
    color*=.992+.103*sky;
    color*=mix(.46,1.,smoothstep(0.,.080,height));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 })
 function photo(texture,projection){
  shared.value=texture||gray
  for(let k=0;k<13;k++){
   const u=models[k].material.uniforms
   u.usePhoto.value=texture?1:0
   if(texture)u.projections.value.set(projection.subarray(k*108,(k+1)*108))
  }
 }
 const models=Array.from({length:13},(_,k)=>{
  const geo=new T.BufferGeometry()
  for(const name of ['position','color','normal'])geo.setAttribute(name,new T.BufferAttribute(new Float32Array(max*3),3).setUsage(T.DynamicDrawUsage))
  geo.setAttribute('witnesses',new T.BufferAttribute(new Uint16Array(max),1).setUsage(T.DynamicDrawUsage))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(max*14),1).setUsage(T.DynamicDrawUsage))
  const mesh=new T.Mesh(geo,material(k))
  mesh.frustumCulled=false
  scene.add(mesh)
  return mesh
 })
 const cells=new Int32Array(max),flags=new Uint8Array(max)
 const adj=new Float32Array(4*max)
 const decode=(bytes,step=.0195)=>{
  const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  let at=0
  for(let k=0;k<models.length;k++){
   if(at>=bytes.byteLength){models[k].geometry.setDrawRange(0,0);continue}
   const mesh=models[k],geom=mesh.geometry, pos=geom.attributes.position.array, rgb=geom.attributes.color.array
   mesh.position.set(data.getFloat32(at,true),data.getFloat32(at+4,true),data.getFloat32(at+8,true))
   for(let j=0;j<12;j++)mesh.material.uniforms.lensDirection.value[j].fromArray(stations[j]).sub(mesh.position).normalize()
   const vis=geom.attributes.witnesses.array,nrm=geom.attributes.normal.array
   at+=12
   const count=data.getUint16(at,true);at+=2
   if(count>max)throw Error('oversized surface')
   let code=0
   for(let j=0;j<count;j++){
    let v=bytes[at++];code+=v&127
    if(v&128){v=bytes[at++];code+=(v&127)*128
     if(v&128){v=bytes[at++];code+=(v&127)*16384;if(v&128)code+=bytes[at++]*2097152}}
    cells[j]=code;field[code]=j+1
    const x=data.getUint16(at,true),col=data.getUint16(at+2,true)
    flags[j]=x&15;vis[j]=data.getUint16(at+4,true);at+=6
    const i=j*3
    pos[i]=(code%128-64+((x>>4)&15)/15)*step
    pos[i+1]=(((code/128)|0)%160-73+((x>>8)&15)/15)*step
    pos[i+2]=(((code/20480)|0)-64+(x>>12)/15)*step
    rgb[i]=linear[(col>>11)*8+4]
    rgb[i+1]=linear[((col>>5)&63)*4+2]
    rgb[i+2]=linear[(col&31)*8+4]
   }
   let length=0
   const faces=geom.index.array
   for(let j=0;j<count;j++){
    const c=cells[j],mask=flags[j]
    for(let bit=0;bit<3;bit++)if(mask&(1<<bit)){
     let dx=stride[(bit+1)%3],dy=stride[(bit+2)%3]
     if(!(mask&8)){let q=dx;dx=dy;dy=q}
     const a=field[c-dx]-1,b=field[c-dx-dy]-1,d=field[c-dy]-1
     if(a<0||b<0||d<0)continue
     faces[length++]=j;faces[length++]=a;faces[length++]=b
     faces[length++]=j;faces[length++]=b;faces[length++]=d
    }
   }
   for(let j=0;j<count;j++)field[cells[j]]=0
   // Smooth the small fluctuations of the sampled silhouette.
   for(let pass=0;pass<2;pass++){
    adj.fill(0,0,count*4)
    for(let r=0;r<length;r+=3){
     for(let t=0;t<3;t++){
      const a=faces[r+t]*4,b=faces[r+(t+1)%3]*3
      adj[a]+=pos[b];adj[a+1]+=pos[b+1];adj[a+2]+=pos[b+2];adj[a+3]++
     }
    }
    for(let j=0;j<count;j++){
     const n=adj[j*4+3]
     if(n)for(let r=0;r<3;r++)pos[j*3+r]=pos[j*3+r]*.43+.57*adj[j*4+r]/n
    }
   }
   // Surface smoothing rounds off the soles. Recover a flat contact
   // patch within a single cell of the floor, leaving jumps untouched.
   for(let i=1;i<count*3;i+=3){
    const height=1.39+pos[i]
    if(height<.095){
     const t=Math.max(0,Math.min(1,(height-.026)/.069))
     pos[i]=Math.max(-1.389,pos[i]-.019*(1-t*t*(3-2*t)))
    }
   }
   geom.setDrawRange(0,length)
   // Smooth normals and interpolated visibility give continuous photographic
   // coverage inside a triangle, including where a second player intervenes.
   nrm.fill(0,0,count*3)
   for(let i=0;i<length;i+=3){
    const a=faces[i]*3,b=faces[i+1]*3,c=faces[i+2]*3
    const u=pos[b]-pos[a],v=pos[b+1]-pos[a+1],w=pos[b+2]-pos[a+2]
    const x=pos[c]-pos[a],y=pos[c+1]-pos[a+1],z=pos[c+2]-pos[a+2]
    const dx=v*z-w*y,dy=w*x-u*z,dz=u*y-v*x
    nrm[a]+=dx;nrm[a+1]+=dy;nrm[a+2]+=dz
    nrm[b]+=dx;nrm[b+1]+=dy;nrm[b+2]+=dz
    nrm[c]+=dx;nrm[c+1]+=dy;nrm[c+2]+=dz
   }
   for(const attribute of [...Object.values(geom.attributes),geom.index]){
    attribute.clearUpdateRanges()
    attribute.addUpdateRange(0,attribute===geom.index?length:count*attribute.itemSize)
    attribute.needsUpdate=true
   }
  }
 }
 return {models,decode,photo}
}
