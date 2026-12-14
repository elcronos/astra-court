// Floor lighting in court coordinates. Capture the underside of each moving
// mesh once per frame, then reuse that map for every view of the same instant.
function capturedCourt(T, scene, textures, players, ball, renderer) {
 const gallery=createGallery(T,scene,textures), hoops=createBaskets(T,scene,textures)
 const ceiling=typeof createRoof==='function'?createRoof(T,scene):null
 const movers=players.concat(ball),mirror=new T.Scene()
 // The rough reflection doesn't resolve the full photographic detail.
 // Use the mesh's fused colours there and save the live reprojection pass.
 const muted=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const clones=movers.map(obj=>{
  const clone=obj.clone()
  if(obj!==ball)clone.material=muted
  clone.matrixAutoUpdate=false
  mirror.add(clone)
  return clone
 })
 const reflection=new T.WebGLRenderTarget(448,252)
 const reflectionScale=new T.Matrix4().makeScale(1,-1,1)
 const shadow=new T.WebGLRenderTarget(1152,1920,{
  generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
 })
 const below=new T.OrthographicCamera(-9.6,9.6,16,-16,.01,8)
 below.position.set(0,-1,14)
 below.up.set(0,0,-1)
 below.lookAt(0,0,14)
 // The depth test retains the surface closest to the floor. Encode four
 // falloffs before filtering, so a raised arm never darkens a planted sole.
 const underside=new T.ShaderMaterial({
  side:T.DoubleSide,
  vertexShader:`
   varying float height;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    height=max(0.,p.y);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   varying float height;
   void main(){
    gl_FragColor=exp2(-max(0.,height-.016)*vec4(20.,4.6,1.35,.42));
   }`
 })
 const material=new T.ShaderMaterial({
  uniforms:{surface:{value:textures['floor.jpg']},shade:{value:shadow.texture},bounce:{value:reflection.texture},pixels:{value:new T.Vector2()}},
  vertexShader:`
   varying vec2 vUV;
   varying vec3 point;
   void main(){
    vUV=uv;point=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
   }`,
  fragmentShader:`
   varying vec2 vUV;
   varying vec3 point;
   uniform sampler2D surface,shade,bounce;
   uniform vec2 pixels;
   // Off-axis taps reduce the blockiness of the coarse mip levels.
   vec4 diffuseShadow(vec2 uv,float level,float radius){
    vec2 d=radius/vec2(19.2,32.);
    return .25*(textureLod(shade,uv+d*vec2(.32,1.),level)
        +textureLod(shade,uv-d*vec2(.32,1.),level)
        +textureLod(shade,uv+d*vec2(1.,-.32),level)
        +textureLod(shade,uv-d*vec2(1.,-.32),level));
   }
   void main(){
    vec3 wood=texture2D(surface,vUV).rgb;
    vec3 dir=normalize(cameraPosition-point);
    vec2 uv=gl_FragCoord.xy/pixels;
    // Feather the short, faint highlights of the varnish. The clear pixels
    // contain zero RGB, so the filtered reflection is already premultiplied.
    float f=.012+.057*pow(1.-clamp(dir.y,0.,1.),2.);
    vec4 spec=vec4(0.);
    for(int i=-3;i<=3;i++){
     float fi=float(i);
     vec2 tap=vec2(sin(fi*2.4)*.0024,fi*.004);
     spec+=texture2D(bounce,uv+tap)*(4.-abs(fi))/16.;
    }
    wood+=f*(spec.rgb-spec.a*wood);
    // Contact stays narrow, while light from the surrounding roof produces
    // a broad penumbra. A lifted shoe loses the tight components first.
    float lod=max(0.,log2(max(length(dFdx(point)),length(dFdy(point)))*60.));
    vec2 contactUV=vec2(1.-vUV.x,vUV.y);
    float sole=textureLod(shade,contactUV,max(1.17,lod)).r;
    float foot=diffuseShadow(contactUV,max(2.28,lod),.05).g;
    float leg=diffuseShadow(contactUV,max(3.63,lod),.126).b;
    float body=diffuseShadow(contactUV,max(4.98,lod),.28).a;
    float ambient=diffuseShadow(contactUV,max(5.75,lod),.435).a;
    float light=(1.-.80*sole)*(1.-.66*foot)*(1.-.53*leg)*(1.-.90*body)*(1.-.71*ambient);
    // Courtside barriers begin closer to the right sideline than the left.
    float gap=min((point.x>0.?9.:9.54)-abs(point.x),16.-abs(point.z-14.));
    float edge=1.-.27*exp2(-3.7*max(gap,0.));
    gl_FragColor=vec4(wood*edge*light,1.);
    #include <colorspace_fragment>
   }`
 })
 const floor=new T.Mesh(new T.PlaneGeometry(19.2,32),material)
 floor.rotation.x=-Math.PI/2;floor.position.z=14;scene.add(floor)
 function drawPass(target,camera,reflectionPass){
  for(let j=0;j<clones.length;j++){
   const model=movers[j],clone=clones[j]
   model.updateMatrixWorld()
   // The wearer's shoes still cast shadows in first person.
   clone.visible=!reflectionPass||model.visible
   if(reflectionPass)clone.matrix.multiplyMatrices(reflectionScale,model.matrixWorld)
   else clone.matrix.copy(model.matrixWorld)
   clone.matrixWorldNeedsUpdate=true
  }
  mirror.overrideMaterial=reflectionPass?null:underside
  renderer.setRenderTarget(target);renderer.setClearColor(0x000000,0)
  renderer.render(mirror,camera)
  renderer.setRenderTarget(null)
 }
 return {
  update(seconds){
   hoops.update(seconds,ball.position)
   drawPass(shadow,below,false)
  },
  prepare(cam){
   gallery.update(cam.position);ceiling?.update(cam.position)
   renderer.getDrawingBufferSize(material.uniforms.pixels.value)
   drawPass(reflection,cam,true)
  }
 }
}
