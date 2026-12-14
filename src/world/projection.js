// Reconstruct the surface point from the live depth buffer. Project the
// synchronized source lens onto the surface, checking visibility in that
// lens and tapering its contribution as the virtual viewpoint diverges.
function projector(T,renderer,video){
 const movie=new T.VideoTexture(video)
 movie.colorSpace=T.SRGBColorSpace
 const target=new T.WebGLRenderTarget(16,16,{depthTexture:new T.DepthTexture(16,16,T.UnsignedIntType)})
 target.samples=4
 const ref=new T.WebGLRenderTarget(1280,720,{depthTexture:new T.DepthTexture(1280,720,T.UnsignedIntType)})
 const source=new T.PerspectiveCamera(20,16/9,.14,180)
 const post=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const u={film:{value:movie},viewColor:{value:target.texture},zBuffer:{value:target.depthTexture},
  refZ:{value:ref.depthTexture},unproject:{value:new T.Matrix4()},project:{value:new T.Matrix4()},offset:{value:0},origin:{value:new T.Vector3()},eye:{value:new T.Vector3()}}
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:u,depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 st;
   uniform sampler2D viewColor,zBuffer,film,refZ;
   uniform mat4 unproject,project;
   uniform float offset;
   uniform vec3 origin,eye;
   void main(){
    vec3 model=texture2D(viewColor,st).rgb;
    float d=texture2D(zBuffer,st).r;
    vec4 hit=unproject*vec4(st*2.-1.,2.*d-1.,1.);
    // Give the high rows and courtside seats a softer depth of field.
    // Keep the court, players and the two goals at full resolution.
    vec3 world=hit.xyz/hit.w;
    vec2 extent=abs(world.xz-vec2(0.,14.));
    float stand=max(extent.x-9.35,extent.y-16.25);
    float seats=smoothstep(-.2,1.35,stand)*(1.-smoothstep(10.,14.,world.y));
    float apron=1.-smoothstep(1.,1.5,extent.x);
    seats*=1.-apron*(1.-smoothstep(18.9,19.8,extent.y));
    if(seats>.001){
     vec2 stepUV=seats*vec2(.00184,.00328);
     vec3 accum=model*1.8;
     for(int i=0;i<16;i++){
      float fi=float(i)+.5;
      vec2 ray=vec2(cos(fi*2.39996),sin(fi*2.39996));
      accum+=texture2D(viewColor,st+ray*stepUV*sqrt(fi/16.)).rgb;
     }
     model=mix(model,accum/17.8,seats);
    }
    // Match the softness and black level of the recorded lens.
    model=max(vec3(0.),(model-.075)*1.044+.074);
    vec2 center=st-.5;
    model*=1.-.23*dot(center,center);
    vec4 proj=project*hit;
    vec3 ref=.5*proj.xyz/proj.w+.5;
    vec2 q=ref.xy;
    vec3 orig=offset<2.?sRGBTransferEOTF(texture2D(film,q)).rgb:vec3(0.);
    float edge=min(min(q.x,q.y),min(1.-q.x,1.-q.y));
    float vis=1.-smoothstep(.000014,.000085,ref.z-texture2D(refZ,q).r);
    // A small occlusion margin covers hair, net cords and the glass.
    // Without it their colour stretches over the floor behind the player.
    if(offset>.05&&offset<1.86&&edge>0.){
     float surround=1.;
     vec2 dUV=vec2(.0027,.0048);
     for(int i=0;i<8;i++){
      vec2 shift=dUV*vec2(cos(float(i)*.785398),sin(float(i)*.785398));
      surround=min(surround,texture2D(refZ,q+shift).r);
     }
     float hide=smoothstep(.000105,.00023,ref.z-surround)*smoothstep(.05,.54,offset);
     vis*=1.-hide;
    }
    float matchColor=1.-smoothstep(.17,.72,distance(orig,model));
    // Reuse the source for longer on rigid surfaces which have barely
    // changed direction. In particular keep the seated crowd in the
    // video until the moving lens sees the other side of that bank.
    vec3 observed=normalize(origin-world),ray=normalize(eye-world);
    float parallax=length(observed-ray);
    float court=(1.-smoothstep(.3,1.25,offset))*(1.-smoothstep(.08,.41,parallax));
    court*=mix(1.,.37+.63*matchColor,smoothstep(.31,.98,offset));
    float bowl=(1.-smoothstep(.16,.59,parallax))*(1.-smoothstep(1.03,1.85,offset));
    float raised=smoothstep(.04,.44,world.y);
    // On the near side the low bank faces away from the source.
    // Trim its contribution sooner near the edge of the hardwood.
    float back=step(0.,(origin.x-world.x)*sign(world.x))*step(9.,extent.x);
    float limit=smoothstep(.5,1.03,offset)*back;
    bowl*=1.-limit;
    float a=mix(court,bowl,smoothstep(-.55,.16,stand)*raised);
    a*=smoothstep(0.,.018,edge)*vis*step(0.,proj.w);
    // Exactly coincide at the registered camera, even at glass edges.
    a=mix(1.,a,smoothstep(0.,.035,offset));
    gl_FragColor=vec4(mix(model,orig,a),1.);
    #include <colorspace_fragment>
   }`
 })))
 const buffer=new T.Vector2()
 let oldFrame=-1,oldLens=null
 return (scene,cam,lens,n,arena)=>{
  const baseline=cam.position.distanceTo(lens.p)
  const delta=baseline/33+cam.quaternion.angleTo(lens.q)/1.1
  arena.prepare(cam)
  if(delta<2&&video.readyState>=2&&(oldLens!==lens||n!==oldFrame)){
   oldLens=lens;oldFrame=n
   source.position.copy(lens.p);source.quaternion.copy(lens.q);source.fov=lens.fov;source.updateProjectionMatrix()
   renderer.setRenderTarget(ref);renderer.render(scene,source)
   u.project.value.multiplyMatrices(source.projectionMatrix,source.matrixWorldInverse)
  }
  renderer.getDrawingBufferSize(buffer)
  target.setSize(buffer.x,buffer.y)
  renderer.setRenderTarget(target);renderer.render(scene,cam)
  u.unproject.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse)
  u.origin.value.copy(lens.p)
  u.eye.value.copy(cam.position)
  u.offset.value=video.readyState<2?2:delta
  renderer.setRenderTarget(null);renderer.render(post,flat)
 }
}
