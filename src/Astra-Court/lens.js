// The camera and frame are registered in court coordinates by optics/clip.cjs.
// All focal lengths refer to the undistorted image, before cropping the display.
function createLens(T,renderer,video){
 const V=T.Vector3,Q=T.Quaternion,clamp=T.MathUtils.clamp
 const lens=new T.PerspectiveCamera(23.99197854661246,2,.16,180)
 lens.position.set(40.6119632342,14.8125525949,19.7853735272)
 lens.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(
   new V(.14462096656,-.00847265089,-.98945085286),
   new V(-.34670844830,.93613487296,-.05869200547),
   new V(.92675672531,.35153906442,.13244719052)
 )).normalize()
 lens.updateMatrixWorld()
 const up=new V(0,1,0),tan0=Math.tan(lens.fov*Math.PI/360)
 const ease=x=>x*x*(3-2*x)
 const smooth=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1))
 function crop(pivot,aspect){
   const c=pivot.clone().project(lens)
   const w=Math.min(1,aspect/lens.aspect),h=Math.min(1,lens.aspect/aspect)
   // Shift the crop, never the calibrated optical centre of the recording.
   // Snap the crop to physical output pixels. Video compositors round
   // object-position to this grid when rasterising the DOM layer.
   const dpi=window.devicePixelRatio||1
   const snap=(u,f,extent)=>{
     const span=Math.max(0,(1/f-1)*extent*dpi)
     if(span<1)return 0
     const edge=clamp((u+1-f)*extent*dpi/(2*f),0,span)
     return 2*f*clamp(Math.round(edge),0,span)/(extent*dpi)+f-1
   }
   const x=snap(c.x,w,renderer.domElement.clientWidth)
   const y=-snap(-c.y,h,renderer.domElement.clientHeight)
   return {w,h,x,y}
 }
 function cover(pivot,aspect){
   const {x,y,w,h}=crop(pivot,aspect)
   const left=w===1?50:50+50*x/(1-w),top=h===1?50:50-50*y/(1-h)
   video.style.objectFit='cover'
   video.style.objectPosition=left.toFixed(4)+'% '+top.toFixed(4)+'%'
 }
 let progress=0
 function camera(value,dest,pivot,out){
   if(dest===out)dest=dest.clone()
   progress=clamp(value,0,1)
   if(progress>=1){out.copy(dest);out.updateMatrixWorld();return out}
   const {w,h,x,y}=crop(pivot,dest.aspect)
   // Orbit from the camera's position to the user's destination, rotating
   // around the play. A linear chord would pass through the athletes.
   const start=new T.Spherical().setFromVector3(lens.position.clone().sub(pivot))
   const axis=new V(0,0,1).applyQuaternion(dest.quaternion)
   const depth=clamp(dest.position.clone().sub(pivot).dot(axis),2,65)
   const endAim=dest.position.clone().addScaledVector(axis,-depth)
   const end=new T.Spherical().setFromVector3(axis)
   const s=progress**1.35
   const theta=Math.atan2(Math.sin(end.theta-start.theta),Math.cos(end.theta-start.theta))
   const r=start.radius*(depth/start.radius)**s
   const phi=clamp(start.phi+(end.phi-start.phi)*s-.065*Math.sin(Math.PI*s),.00001,Math.PI-.00001)
   const target=pivot.clone().lerp(endAim,ease(s))
   out.position.setFromSphericalCoords(r,phi,start.theta+theta*s).add(target)
   out.position.y=Math.max(.075,out.position.y)
   const at=(pos,look)=>new Q().setFromRotationMatrix(new T.Matrix4().lookAt(pos,look,up))
   const residual=at(lens.position,pivot).invert().multiply(lens.quaternion)
   const roll=at(dest.position,endAim).invert().multiply(dest.quaternion)
   const fade=smooth(0,.60,progress)
   out.quaternion.copy(at(out.position,target)).multiply(residual.slerp(new Q(),fade))
   out.quaternion.multiply(new Q().slerp(roll,smooth(.55,1,progress)))
   // Use the same crop as object-fit:cover. Ease its principal-point offset
   // away together with the lens rotation, accounting for magnification.
   const endTan=Math.tan(dest.getEffectiveFOV()*Math.PI/360)
   const tan=tan0*h*(endTan/(tan0*h))**s
   out.aspect=dest.aspect;out.fov=Math.atan(tan)*360/Math.PI;out.zoom=1
   out.near=dest.near;out.far=dest.far
   out.updateProjectionMatrix()
   const weight=(1-fade)*tan0*h/tan
   out.projectionMatrix.elements[8]=x/w*weight
   out.projectionMatrix.elements[9]=y/h*weight
   out.projectionMatrixInverse.copy(out.projectionMatrix).invert()
   out.updateMatrixWorld()
   return out
 }
 // Cache the registered depth image for paused orbits. The reconstruction
 // has to be visible from both the original camera and the virtual one
 // before its colour may be borrowed from the recording.
 const depth=(w,h)=>new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)})
 const reference=depth(960,480),view=depth(4,4)
 const film=new T.VideoTexture(video)
 const quad=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const u={
  photo:{value:film},originalDepth:{value:reference.depthTexture},
  rgb:{value:view.texture},zMap:{value:view.depthTexture},
  unproject:{value:new T.Matrix4()},
  project:{value:new T.Matrix4().multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse)},
  origin:{value:lens.position},eye:{value:new V()},amount:{value:0},offset:{value:0}
 }
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:u,depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 uv0;
   uniform sampler2D photo,rgb,zMap,originalDepth;
   uniform mat4 unproject,project;
   uniform float offset,amount;
   uniform vec3 eye,origin;
   void main(){
     vec3 base=texture2D(rgb,uv0).rgb;
     vec4 hit=unproject*vec4(2.*uv0-1.,2.*texture2D(zMap,uv0).r-1.,1.);
     vec3 p=hit.xyz/hit.w;
     vec4 source=project*hit;
     vec3 sampleAt=source.xyz/source.w*.5+.5;
     vec2 q=sampleAt.xy;
     vec3 seen=sRGBTransferEOTF(texture2D(photo,q)).rgb;
     float corner=min(min(q.x,q.y),min(1.-q.x,1.-q.y));
     float visibility=1.-smoothstep(.000018,.00009,sampleAt.z-texture2D(originalDepth,q).r);
     // Guard the edge of the occluded region so a shoe or arm will not
     // reappear on the hardwood as the virtual eye moves away.
     float nearZ=1.;
     for(int i=0;i<6;i++){
       float a=float(i)*1.047198;
       vec2 edge=vec2(cos(a),sin(a))*vec2(.0024,.0048);
       nearZ=min(nearZ,texture2D(originalDepth,q+edge).r);
     }
     visibility*=1.-smoothstep(.000085,.0002,sampleAt.z-nearZ)*smoothstep(.04,.38,offset);
     float parallax=length(normalize(origin-p)-normalize(eye-p));
     float colour=1.-smoothstep(.20,.68,distance(seen,base));
     float ground=(1.-smoothstep(.07,.37,parallax))*(1.-smoothstep(.20,1.15,offset));
     ground*=mix(1.,.25+.75*colour,smoothstep(.08,.58,offset));
     float wall=(1.-smoothstep(.12,.5,parallax))*(1.-smoothstep(.70,1.55,offset));
     float stand=smoothstep(-.4,.25,max(abs(p.x)-9.2,abs(p.z-14.)-16.))*smoothstep(.04,.44,p.y);
     float painted=mix(ground,wall,stand)*visibility*smoothstep(.0,.014,corner)*step(0.,source.w);
     // Match the DOM video exactly at the calibrated lens including
     // reflective surfaces whose geometry is not present in the depth map.
     painted=mix(1.,painted,smoothstep(0.,.10,offset))*amount;
     gl_FragColor=vec4(mix(base,seen,painted),1.);
     #include <colorspace_fragment>
   }`
 })))
 const pixels=new T.Vector2()
 let saved=-1,lastTime=-1
 const invalidate=()=>{saved=lastTime=-1}
 renderer.domElement.addEventListener('webglcontextrestored',invalidate)
 function render(scene,cam,n,arena){
   const offset=cam.position.distanceTo(lens.position)/33+cam.quaternion.angleTo(lens.quaternion)/1.1
   arena.prepare(cam)
   renderer.setClearColor(0x09131d,1)
   const amount=1-smooth(.32,.70,progress)
   if(video.readyState<2||!amount||offset>=1.55){
     renderer.setRenderTarget(null);renderer.render(scene,cam);return
   }
   // A seek can finish before the next requestVideoFrameCallback, especially
   // for a paused clip. Force one texture refresh on each changed time.
   if(lastTime!==video.currentTime&&!video.seeking){
     film.needsUpdate=true;lastTime=video.currentTime
   }
   if(saved!==n){
     renderer.setRenderTarget(reference);renderer.render(scene,lens);saved=n
   }
   renderer.getDrawingBufferSize(pixels)
   const scale=Math.min(1,Math.sqrt(2000000/(pixels.x*pixels.y)))
   view.setSize(Math.round(pixels.x*scale),Math.round(pixels.y*scale))
   renderer.setRenderTarget(view);renderer.render(scene,cam)
   u.unproject.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse)
   u.eye.value.copy(cam.position);u.offset.value=offset;u.amount.value=amount
   renderer.setRenderTarget(null);renderer.render(quad,flat)
 }
 function dispose(){
   renderer.domElement.removeEventListener('webglcontextrestored',invalidate)
   view.dispose();reference.dispose();film.dispose()
   const screen=quad.children[0]
   screen.geometry.dispose();screen.material.dispose()
 }
 return {camera,cover,render,dispose,invalidate}
}
