// Orthographic preview of the glTF geometry without crop boundaries. Basic
// vertex colours and overhead lambert shading, without live photo projections.
const fs=require('fs'),cp=require('child_process')
const W=205,H=275,wide=W*5,tall=H*4
for(const n of [170,475]){
 const glb=fs.readFileSync(n+'.glb'),len=glb.readUInt32LE(12),meta=JSON.parse(glb.subarray(20,20+len))
 const read=i=>{
  const a=meta.accessors[i],v=meta.bufferViews[a.bufferView]
  return new (a.componentType===5123?Uint16Array:Float32Array)(glb.buffer,glb.byteOffset+28+len+v.byteOffset+(a.byteOffset||0),a.count*(a.type==='VEC3'?3:1))
 }
 const image=Buffer.alloc(wide*tall*3,31)
 for(const [k,mesh] of meta.meshes.entries()){
  const prim=mesh.primitives[0],idx=read(prim.indices)
  const pos=read(prim.attributes.POSITION),rgb=read(prim.attributes.COLOR_0),norm=read(prim.attributes.NORMAL)
  const edges=new Map()
  for(let i=0;i<idx.length;i+=3)for(let j=0;j<3;j++){
   const a=idx[i+j],b=idx[i+(j+1)%3],key=Math.min(a,b)*65536+Math.max(a,b)
   edges.set(key,(edges.get(key)||0)+1)
  }
  const cnt=[...edges.values()]
  console.log(n,mesh.name||meta.nodes[k].name,'boundary',cnt.filter(x=>x===1).length,'multiple',cnt.filter(x=>x>2).length)
  for(let j=0;j<2;j++){
   const x0=k%5*W,y0=(Math.floor(k/5)*2+j)*H
   const positions=[],zbuf=new Float32Array(W*H).fill(-5),angle=.59+Math.PI*.5*j,co=Math.cos(angle),si=Math.sin(angle)
   for(let i=0;i<pos.length;i+=3){
    const x=W*.5+118*(pos[i]*co-pos[i+2]*si),y=H-5-118*(pos[i+1]+1.39),z=pos[i]*si+pos[i+2]*co
    const l=.89+.17*norm[i+1]+.16*(norm[i]*si+norm[i+2]*co)
    positions.push([x,y,z,...rgb.slice(i,i+3).map(c=>Math.min(255,255*Math.pow(c*l,1/2.2)))])
   }
   for(let i=0;i<idx.length;i+=3){
    const a=positions[idx[i]],b=positions[idx[i+1]],c=positions[idx[i+2]]
    const dx1=b[0]-a[0],dy1=b[1]-a[1],dx2=c[0]-a[0],dy2=c[1]-a[1],d=dx1*dy2-dx2*dy1
    if(!d)continue
    for(let x=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0])));x<=Math.min(W-1,Math.max(a[0],b[0],c[0]));x++)
    for(let y=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1])));y<=Math.min(H-1,Math.max(a[1],b[1],c[1]));y++){
     const u=((x-a[0])*dy2-dx2*(y-a[1]))/d,v=(dx1*(y-a[1])-(x-a[0])*dy1)/d,w=1-u-v
     if(Math.min(u,v,w)<0)continue
     const interp=r=>u*b[r]+v*c[r]+w*a[r]
     const z=interp(2)
     if(z<zbuf[y*W+x])continue
     zbuf[y*W+x]=z
     for(let t=0;t<3;t++)image[3*((y+y0)*wide+x+x0)+t]=interp(t+3)
    }
   }
  }
 }
 const f='preview'+n
 fs.writeFileSync(f+'.rgb',image)
 cp.execFileSync('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',wide+'x'+tall,'-i',f+'.rgb','-y','-frames:v','1',f+'.png'])
}
