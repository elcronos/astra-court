const views=['Court','Overhead','Player','Follow','POV']
const ease=t=>.5-.5*Math.cos(Math.PI*clamp(t,0,1))
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
const vector=(at,buf)=>new V().fromArray(buf,at).multiplyScalar(.001)
function cameraRig(buffer,stations){
 const tracks=new Int16Array(buffer)
 const ball=n=>vector(63*n,tracks)
 const eye=(n,k)=>vector(63*n+3+6*k,tracks).add(new V(0,.036,0))
 const hips=(n,k)=>vector(63*n+6+6*k,tracks)
 function smooth(n,fn,r){
   const v=new V()
   for(let i=-r;i<=r;i++)v.addScaledVector(fn(clamp(i+n,0,699)),(r+1-Math.abs(i))/((r+1)*(r+1)))
   return v
 }
 const targets=Array.from({length:700},(_,n)=>{
   const p=smooth(n,ball,8)
   p.y=clamp(.68*p.y+.3,1.08,2.63);p.z=clamp(p.z,1.95,26.05)
   return p
 })
 const bearing=(n,k)=>{
   const e=eye(n,k),b=ball(n).sub(e)
   const attackingFar=n<237||n>445
   const rim=new V(0,3.05,attackingFar?26.425:1.575).sub(e).normalize()
   const near=clamp((b.length()-.75)/2.3,0,1)
   if(attackingFar===(k<5))return rim.lerp(b.normalize(),.94*near).normalize()
   return b.normalize()
 }
 const profile=[
 // time, azimuth, elevation, vertical span, horizontal shift
 [0,.6,.31,5.8,0],[40,1.14,.49,7.3,0],[85,1.34,.41,6.3,0],[130,2.1,.37,6.1,0],
 [170,2.89,.21,3.06,-.52],[195,2.25,.39,5.7,-.52],[221,1.38,.51,5.9,0],
 [277,1.86,.42,6.6,0],[330,1.52,.52,7,0],[376,1.18,.44,5.7,0],[398,.92,.4,5.6,0],
 [445,.68,.31,5.1,0],[475,.39,.21,3.06,-.17],[520,.83,.42,5.9,0],[577,1.27,.4,6.6,0],
 [625,1.99,.37,5.7,0],[658,2.18,.34,5.9,0],[699,1.95,.41,6.55,0]]
 function track(n){
   const j=profile.findIndex(a=>n<=a[0])
   if(j<=0)return profile[0]
   const a=profile[j-1],b=profile[j],t=ease((n-a[0])/(b[0]-a[0]))
   return a.map((x,i)=>x+(b[i]-x)*t)
 }
 // A tour and a free camera both use this same metric pose in the scene.
 function pose(n,mode,k,aspect){
   const wide=clamp((aspect-.68)/1.12,0,1)
   let aim=targets[n].clone(),yaw=0,pitch=.22,fov=34,radius
   const fit=(span,width)=>Math.max(span,width/aspect)/(2*Math.tan(fov*Math.PI/360))
   if(mode===0){
     const [,a,p,h,dx]=track(n)
     yaw=a;pitch=p
     aim.x+=dx-aim.x*wide*.19
     const close=Math.min(1,Math.min(Math.abs(n-170),Math.abs(n-475))/14)
     aim.y=.98+(aim.y-.98)*ease(close)
     radius=fit(h+wide*.97,h*.68)
   }else if(mode===1){
     const points=Array.from({length:10},(_,i)=>smooth(n,j=>hips(j,i),5))
     const box=new T.Box3().setFromPoints(points.concat(ball(n)))
     const extent=box.getSize(new V())
     box.getCenter(aim);aim.y=.9
     const turn=aspect>1.1
     yaw=turn?Math.PI/2:0;pitch=1.5695;fov=45
     radius=fit((turn?extent.x:extent.z)+3.9,(turn?extent.z:extent.x)+3.9)+1
   }else if(mode===2){
     aim=hips(n,k);aim.y=1.005+Math.max(0,aim.y-1.05)*.67
     // The two hand-picked inspection views are keyframes. Move along
     // the shorter arc between them so advancing a frame cannot flip the player.
     const a=new V(...stations[[1,8,6,0,1,1,1,0,2,0][k]]).sub(aim).normalize()
     const b=new V(...stations[[8,7,7,10,8,1,2,2,2,10][k]]).sub(aim).normalize()
     const t=ease((n-170)/305)
     yaw=Math.atan2(a.x,a.z);yaw+=wrap(Math.atan2(b.x,b.z)-yaw)*t
     pitch=Math.asin(a.y*(1-t)+b.y*t);fov=18
     radius=fit(2.7,1.85)
   }else{
     aim=smooth(n,j=>eye(j,k),mode===4?2:4)
     const d=smooth(n,j=>bearing(j,k),8).normalize()
     if(mode===4){
       aim.addScaledVector(d,.06)
       yaw=Math.atan2(d.x,d.z);pitch=clamp(Math.asin(d.y),-.38,.27)
       radius=0;fov=aspect<1?87:68
     }else{
       aim.y-=.3;aim.addScaledVector(d,.55)
       yaw=Math.atan2(-d.x,-d.z)+.22;pitch=.32;fov=48;radius=Math.max(5.2,3.1/aspect)
     }
   }
   return {aim,yaw,pitch,fov,radius}
 }
 function apply(cam,p,offset){
   const pov=p.radius===0
   const aim=p.aim.clone().add(offset.pan)
   const yaw=offset.yaw??p.yaw,pitch=offset.pitch??p.pitch
   const dir=new V().setFromSphericalCoords(1,Math.PI/2-pitch,yaw)
   if(pov){
     cam.position.copy(aim)
     cam.lookAt(aim.clone().add(dir))
     cam.fov=clamp(p.fov/offset.zoom,22,110)
   }else{
     cam.position.copy(aim).addScaledVector(dir,p.radius/offset.zoom)
     cam.position.y=Math.max(.085,cam.position.y)
     cam.lookAt(aim)
     cam.fov=p.fov
   }
   cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
 return {pose,apply,ball,hips,pivot:n=>targets[n]}
}
function framing(){return {yaw:null,pitch:null,zoom:1,pan:new V()}}
