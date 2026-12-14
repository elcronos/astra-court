const {f32,fs}=require('./tools.cjs')
const poses=f32('/tmp/world/pose.f32'), balls=f32('/tmp/world/ball.f32')
function get(n,c) {
 const P=f32('/tmp/worldhd/v'+c+'/local.f32').subarray(n*13*9,n*13*9+9)
 function project([x,y,z]){
  const dot=i=>P[i]*x+P[i+1]*y+P[i+2]*z
  return [80.5+dot(0)/(1+dot(6)),168.5+dot(3)/(1+dot(6))]
 }
 const a=n*10*17*3,j=Array.from({length:17},(_,k)=>project(poses.subarray(a+3*k,a+3*k+3)))
 const ball=project(balls.subarray(n*30,n*30+3))
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
 const head=mid(j[3],j[4]),shoulder=mid(j[5],j[6]),hip=mid(j[11],j[12]),chest=mid(shoulder,hip)
 return {j,head,chest,shoulder,hip,ball}
}
if(require.main===module)for(const n of [170,475])for(let c=0;c<36;c+=3){
 const {j,head,chest,hip,ball}=get(n,c)
 console.log(n,c, [head,chest,hip,j[9],j[10],j[15],j[16],ball].map(a=>a.map(Math.round).join(',')).join(' '))
}
module.exports={get}
