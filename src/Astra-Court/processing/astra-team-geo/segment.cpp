// Surface nets from time-matched silhouettes. All positions are court metres.
#include <cmath>
#include <cstdio>
#include <cstdlib>
float trim=.10f, bias=1.f;
int frame=0;
#include <vector>
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstring>
using namespace std;
using U=unsigned char;
struct V{
 float x,y,z;
 V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}
 V operator*(float s)const{return{x*s,y*s,z*s};}
 float dot(V a)const{return x*a.x+y*a.y+z*a.z;}
 float norm2()const{return dot(*this);}
 V unit()const{return *this*(1.f/sqrtf(max(.000001f,norm2())));}
};
struct Projection{V a,b,c;};
constexpr float h=.0195f;
constexpr int N=128,Y=160,L=N*Y,D=N*Y*N;
constexpr int W=160,H=384,Q=W*H;
constexpr int stride[]={1,N,L};
constexpr int delta[]={0,1,N,N+1,L,L+1,L+N,L+N+1};
constexpr V base[]={ {1,0,0},{0,1,0},{0,0,1} };
float sat(float f){return max(0.f,min(1.f,f));}
struct Lens{
 Projection matrix;
 U *im;const U *mask;
 float sd[Q],reliable[Q]; bool enabled;
 V dir;
 float depth[Q];
 int pixel(V p)const{
  float f=1/(1+matrix.c.dot(p));
  int x=int(80.5f+matrix.a.dot(p)*f),y=int(168.5f+matrix.b.dot(p)*f);
  return unsigned(x)<W&&unsigned(y)<H?x+W*y:0;
 }
};
struct Vertex{int cell,code;V p,n;};
struct Work{
 Lens lenses[12];
 float sdf[D],phi[D],smooth[D];
 int labels[D];
 vector<int> active;
 vector<Vertex> v;
 Work(){fill(sdf,sdf+D,-10);fill(phi,phi+D,-.1f);}
};
V at(int x,int y,int z){return V{float(x-N/2),float(y-73),float(z-N/2)}*h;}
void fillCapsule(Work& w,V a,V b,float ra,float rb,int label){
 V u=b-a;float m=1/max(.00001f,u.norm2());
 float r=max(ra,rb)+.267f;
 int x0=max(2,int((min(a.x,b.x)-r)/h+N/2)),x1=min(N-3,int((max(a.x,b.x)+r)/h+N/2));
 int y0=max(2,int((min(a.y,b.y)-r)/h+73)),y1=min(Y-3,int((max(a.y,b.y)+r)/h+73));
 int z0=max(2,int((min(a.z,b.z)-r)/h+N/2)),z1=min(N-3,int((max(a.z,b.z)+r)/h+N/2));
 for(int z=z0;z<=z1;z++)for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
  int i=z*L+y*N+x;
  V p=at(x,y,z)-a;
  float t=sat(p.dot(u)*m),s=ra+(rb-ra)*t-sqrtf((p-u*t).norm2());
  if(s<-.260f||s<=w.sdf[i])continue;
  if(w.sdf[i]<-1)w.active.push_back(i);
  w.sdf[i]=s;w.labels[i]=label;
 }
}
// Fit limb centres to the multiview distance field. Samples that fall
// behind another player, the ball, or outside a crop give no evidence.
struct Fit{V ankle[2],toe[2],heel[2],tip[2];};
void proxy(Work& w,V* b,const Fit& fit){
 V s=(b[5]+b[6])*.5f,hips=(b[11]+b[12])*.5f,head=(b[3]+b[4])*.5f;
 // head, neck, chest and shorts
 V front=(b[0]-head).unit();
 fillCapsule(w,head+V{0,-.041,0},head+V{0,.025,0},.087,.098,0);
 fillCapsule(w,head+front*.044f,head+front*.069f,.077f,.053f,0);
 fillCapsule(w,head,s,.066,.086,0);
 fillCapsule(w,hips,s,.151,.152,1);
 for(int k=0;k<2;k++){
  fillCapsule(w,hips+(b[k+11]-hips)*.72,s+(b[k+5]-s)*.48,.117,.122,1);
  fillCapsule(w,b[5+k],b[7+k],.067,.055,2);
  fillCapsule(w,b[7+k],b[9+k],.057,.038,2);
  V hand=b[9+k],reach=(fit.tip[k]-hand).unit();
  fillCapsule(w,hand,hand+reach*.10f,.043,.051,2);
  fillCapsule(w,hand+reach*.095f,fit.tip[k],.05,.029,2);
  V leg=b[13+k]-b[11+k];
  fillCapsule(w,b[11+k],b[11+k]+leg*.68,.118,.111,1);
  fillCapsule(w,b[11+k]+leg*.45,b[13+k],.088,.06,3);
  V knee=b[13+k],shin=b[15+k]-knee;
  fillCapsule(w,knee,knee+shin*.31f,.063,.069,3);
  fillCapsule(w,knee+shin*.31f,b[15+k],.069,.042,3);
  fillCapsule(w,fit.ankle[k],fit.heel[k],.046,.055,4);
  fillCapsule(w,fit.heel[k],fit.toe[k],.058,.050,4);
 }
}
// Distances are in native crop pixels. Pixel centres use the same origin
// as Lens::pixel. The 50% crossing is interpolated on soft matte edges.
void distances(Lens& c){
 const U* m=c.mask;
 int area=0;
 for(int q=0;q<Q;q++){
  bool inside=m[q]>=128;
  area+=inside;
  float d=64;
  if(q>=W&&q<Q-W&&q%W&&q%W<W-1){
   for(int s:{-1,1,-W,W})if((m[q+s]>=128)!=inside){
    float t=(127.5f-m[q])/(m[q+s]-m[q]);
    d=min(d,t);
   }
  }
  c.sd[q]=d;
 }
 for(int s:{1,-1}){
  int lo=s==1?W:Q-W-1,hi=s==1?Q-W:-1+W;
  for(int q=lo;q!=hi;q+=s){
   float d=c.sd[q];
   if(q%W&&q%W<W-1){
    d=min(d,c.sd[q-s]+1.f);
    d=min(d,min(c.sd[q-s*W-s],c.sd[q-s*W+s])+1.41421356f);
   }
   c.sd[q]=min(d,c.sd[q-s*W]+1.f);
  }
 }
 for(int q=0;q<Q;q++)if(m[q]<128)c.sd[q]*=-1;
 c.enabled=area>1500 && area<24000;
}
float distanceAt(const Lens& c,float x,float y){
 int a=int(x),b=int(y),q=a+b*W;
 float u=x-a,v=y-b;
 return (1-v)*((1-u)*c.sd[q]+u*c.sd[q+1])+v*((1-u)*c.sd[q+W]+u*c.sd[q+W+1]);
}
// A bounded cost per view prevents a single poor outline pulling a joint
// from its anatomical position. Positive inscribed radius saturates so
// that a wrist does not snap to the centre of a nearby torso.
float evidence(Work& w,V p,float radius){
 float cost=0,valid=0;
 for(auto& c:w.lenses){
  if(!c.enabled)continue;
  float f=1.f/(1+c.matrix.c.dot(p));
  float x=80+c.matrix.a.dot(p)*f,y=168+c.matrix.b.dot(p)*f;
  if(x<1||x>W-2||y<1||y>H-2)continue;
  int q=int(x+.5f)+W*int(y+.5f);
  if(c.depth[q]-c.dir.dot(p)>.03f)continue;
  float d=distanceAt(c,x,y)/(136.f*f);
  cost+=clamp((radius-d)/.096f,0.f,1.4f);
  valid++;
 }
 return (cost+.34f*max(0.f,6.f-valid))/max(6.f,valid);
}
template<class F> V optimize(V p,F cost,float radius){
 V best=p;
 float value=cost(best);
 for(int l=0;l<3;l++){
  V center=best;
  for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++)for(int z=-2;z<=2;z++){
   V q=center+V{float(x),float(y),float(z)}*(.5f*radius);
   float c=cost(q);
   if(c<value){value=c;best=q;}
  }
  radius*=.40f;
 }
 return best;
}
float sq(float a){return a*a;}
Fit refine(Work& w,V *b){
 Fit fit;
 for(int k=0;k<2;k++){
  V hip=b[11+k],knee=b[13+k],ankle=b[15+k],wrist=b[9+k],elbow=b[7+k];
  V side=b[11]-b[12],dir=V{-side.z,0,side.x}.unit();
  V stance=knee-hip;stance.y=0;
  dir=(dir*.55f+stance.unit()*.45f).unit();
  V knee0=knee,ankle0=ankle;
  for(int pass=0;pass<2;pass++){
   knee=optimize(knee,[&](V p){
    return evidence(w,p,.056f)+.40f*evidence(w,p*.58f+hip*.42f,.072f)
      +.35f*evidence(w,p*.71f+ankle*.29f,.053f)
      +8.f*(p-knee0).norm2()+5.f*sq(sqrtf((p-hip).norm2())-.455f);
   },pass?.045f:.12f);
   ankle=optimize(ankle,[&](V p){
    return evidence(w,p,.035f)+.58f*evidence(w,p*.63f+knee*.37f,.045f)
      +.55f*evidence(w,p+V{0,-.045f,0},.039f)
      +2.8f*(p-ankle0).norm2()+16.f*sq(sqrtf((p-knee).norm2())-.455f)
      +85.f*sq(min(0.f,p.y+1.28f));
   },pass?.074f:.175f);
  }
  if(getenv("TRACE"))fprintf(stderr,"knee:(%6.3f %6.3f %6.3f) -> (%6.3f %6.3f %6.3f) ankle: (%6.3f %6.3f %6.3f) -> (%6.3f %6.3f %6.3f) ",knee0.x,knee0.y,knee0.z,knee.x,knee.y,knee.z,ankle0.x,ankle0.y,ankle0.z,ankle.x,ankle.y,ankle.z);
  b[13+k]=knee;b[15+k]=ankle;fit.ankle[k]=ankle;
  V heel=ankle-dir*.019f+V{0,-.051f,0};
  heel.y=max(-1.333f,heel.y);
  heel=optimize(heel,[&](V p){
   return evidence(w,p,.049f)+21.f*(p-heel).norm2()+120.f*sq(min(0.f,p.y+1.333f));
  },.042f);
  fit.heel[k]=heel;
  // Search the hemisphere about the shoe, accounting for strides with
  // lifted heels, toe-off and a planted foot pointing outwards.
  float best=100;
  for(int step=-12;step<=12;step++)for(int slope=-12;slope<=1;slope++){
   float yaw=step*.154f,tilt=slope*.15f;
   V along=dir*cosf(yaw)+V{-dir.z,0,dir.x}*sinf(yaw);
   V d=(along*cosf(tilt)+V{0,sinf(tilt),0})*.187f;
   V toe=heel+d;
   if(toe.y< -1.355f)continue;
   // Penalize shoe axes turning back toward the shin. Without this,
   // a visible calf can attract the toe of an obscured, trailing foot.
   float bend=d.unit().dot((knee-heel).unit());
   float cost=.77f*evidence(w,toe,.037f)+.49f*evidence(w,heel+d*.56f,.043f)
    +1.35f*sq(max(0.f,bend-.15f))+.055f*sq(max(0.f,1.29f+toe.y)*5.f)
    +.026f*sq(yaw)+.022f*sq(tilt+.2f)+.035f*max(0.f,toe.y+1.34f);
   if(cost<best){best=cost;fit.toe[k]=toe;}
  }
  if(getenv("TRACE"))fprintf(stderr,"toe:(%6.3f %6.3f %6.3f)\n",fit.toe[k].x,fit.toe[k].y,fit.toe[k].z);
  elbow=optimize(elbow,[&](V p){
   return evidence(w,p,.050f)+.55f*evidence(w,(p+b[5+k])*.5f,.048f)+.5f*evidence(w,(p+wrist)*.5f,.043f)
    +13.f*(p-elbow).norm2();
  },.072f);
  wrist=optimize(wrist,[&](V p){
   return evidence(w,p,.032f)+.67f*evidence(w,(p+elbow)*.5f,.043f)+.47f*evidence(w,p+(p-elbow).unit()*.062f,.030f)
    +8.f*(p-wrist).norm2()+9.f*sq(sqrtf((p-elbow).norm2())-.29f);
  },.106f);
  b[7+k]=elbow;b[9+k]=wrist;
  V tip=wrist+(wrist-elbow).unit()*.146f;
  fit.tip[k]=optimize(tip,[&](V p){
   return evidence(w,p,.026f)+.8f*evidence(w,(p+wrist)*.5f,.036f)
    +3.8f*(p-tip).norm2()+32.f*sq(sqrtf((p-wrist).norm2())-.143f);
  },.084f);
 }
 return fit;
}
struct Evidence{float d,w;};
int field(Work& w,int i,V p,V ball,bool white){
 Evidence e[12];int count=0;
 const int label=w.labels[i];
 float total=0;
 for(auto& c:w.lenses){
  if(!c.enabled)continue;
  float f=1.f/(1+c.matrix.c.dot(p));
  float x=80+c.matrix.a.dot(p)*f,y=168+c.matrix.b.dot(p)*f;
  if(x<1||x>W-2||y<1||y>H-2)continue;
  const int q=int(x+.5f)+W*int(y+.5f);
  // A masked region behind another player or the ball is unobserved.
  float weight=1;
  if(c.depth[q]-c.dir.dot(p)>.03f)weight=.04f;
  V delta=ball-p;
  float ds=c.dir.dot(delta);
  if(ds>.00f && delta.norm2()-ds*ds<.0169f)weight*=.04f;
  float sd=distanceAt(c,x,y);
  weight*=c.reliable[q];
  if(weight<.01f)continue;
  // Use derivatives of each camera calibration so the distance has
  // the same physical scale across every crop.
  e[count++]={sd/(136.f*f),weight};
  total+=weight;
 }
 float prior=w.sdf[i];
 float score=prior;
 if(total>2.5f){
  sort(e,e+count,[](const Evidence& a,const Evidence& b){return a.d<b.d;});
  // A trimmed lower quantile gives a tight visual hull while tolerating
  // occluded or poorly segmented regions in a few views.
  const float start=trim*total, stop=start+1.50f;
  float a=0,sum=0,weight=0;
  for(int j=0;j<count&&a<stop;j++){
   float b=a+e[j].w;
   float u=max(0.f,min(b,stop)-max(a,start));
   sum+=u*clamp(e[j].d,-.065f,.065f);weight+=u;
   a=b;
  }
  float d=sum/max(.01f,weight);
  // Reduce influence of the anatomical prior when views agree. Hands
  // and shoes can depart considerably from pose-derived limb axes.
  float priorWeight=(label==1?.12f:label==0?.085f:.11f);
  priorWeight*=bias;
  float limit=label==4?.215f:label==2?.155f:label==1?.116f:.135f;
  score=d+priorWeight*clamp(prior,-.095f,.058f)-.0023f;
  score=min(score,prior+limit);
  score=max(score,prior-(label==0?.043f:label==1?.056f:label==2?.023f:label==3?.021f:.011f));
 }
 // Keep the outer voxel ring negative so the sole closes above the floor.
 score=min(score,p.y+1.379f);
 score=min(score,sqrtf((p-ball).norm2())-.109f);
 w.phi[i]=clamp(score,-.08f,.08f);
 return 0;
}

void connectMain(Work& w){
 // Preserve the main subject, remove disconnected background fragments.
 vector<unsigned char> seen(D,0);
 vector<int> queue,main;
 for(int i:w.active)if(w.phi[i]>0&&!seen[i]){
  queue.clear();queue.push_back(i);seen[i]=1;
  for(size_t j=0;j<queue.size();j++)for(int d:stride)for(int k:{queue[j]-d,queue[j]+d}){
   if(w.phi[k]>0&&!seen[k]){seen[k]=1;queue.push_back(k);}
  }
  if(queue.size()>main.size())main=queue;
 }
 for(int i:main)seen[i]=2;
 for(int i:w.active)if(seen[i]==1)w.phi[i]=min(-.004f,-w.phi[i]);
}

void surface(Work& w){
 auto f=w.phi;
 for(int i:w.active){
  // One dual vertex for every boundary cell.
  bool in=f[i]>0;
  int n=0;
  for(int d:delta)n+=f[i+d]>0;
  if(n==0||n==8)continue;
  V avg={},g={};int count=0,code=in?8:0;
  for(int j=0;j<8;j++){
   float a=f[i+delta[j]];
   for(int k=0;k<3;k++)if(!(j&(1<<k))){
    float b=f[i+delta[j]+stride[k]];
    g=g+base[k]*(a-b);
    if((a>0)!=(b>0)){
     if(!j)code|=1<<k;
     float u=a/(a-b);
     V p={float(j&1),float((j>>1)&1),float((j>>2)&1)};
     avg=avg+p+base[k]*u;count++;
    }
   }
  }
  V p=at(i%N,i/N%Y,i/L)+avg*(h/count);
  g=g.unit();
  w.v.push_back({i,code,p,g});
  for(auto &c:w.lenses){
   int q=c.pixel(p);
   if(q>W&&q<Q-W-1){
    float depth=c.dir.dot(p);
    for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++)c.depth[q+j*W+k]=max(depth,c.depth[q+j*W+k]);
   }
  }
 }
}
// Project other players into each lens before deciding which observations
// are trustworthy. The depth comparison is in court metres.
void excludeOthers(Work& w,int player,V* all){
 for(int k=0;k<13;k++)if(k!=player){
  V *b=all+17*k;
  for(auto &c:w.lenses){
   V torso=(b[5]+b[6]+b[11]+b[12])*.25f;
   float depth=c.dir.dot(torso);
   if(depth<-.85f||depth>32.f)continue;
   float f=1/(1+c.matrix.c.dot(torso));
   if(fabsf(f*c.matrix.a.dot(torso))>302.f)continue;
   auto block=[&](V a,V b,float r){
    int n=int(sqrtf((a-b).norm2())/.066f)+1;
    for(int j=0;j<=n;j++){
     V p=a+(b-a)*(float(j)/n);
     float m=1/(1+c.matrix.c.dot(p));
     int x=int(80.5f+c.matrix.a.dot(p)*m),y=int(168.5f+c.matrix.b.dot(p)*m);
     int rad=int(r*136.f*m);
     float front=c.dir.dot(p)+r*.68f;
     if(x+rad<0||x-rad>=W||y+rad<0||y-rad>=H)continue;
     for(int yy=max(0,y-rad);yy<=min(y+rad,H-1);yy++){
      int dx=int(sqrtf(float(max(0,rad*rad-(y-yy)*(y-yy)))));
      for(int xx=max(0,x-dx);xx<=min(x+dx,W-1);xx++){
       float& z=c.depth[xx+yy*W];z=max(z,front);
      }
     }
    }
   };
   block((b[3]+b[4])*.5f,(b[5]+b[6])*.5f,.111f);
   block((b[5]+b[6])*.5f,(b[11]+b[12])*.5f,.217f);
   for(int j=0;j<2;j++){
    block(b[5+j],b[7+j],.075);block(b[7+j],b[9+j],.06);
    block(b[11+j],b[13+j],.105);block(b[13+j],b[15+j],.073);
   }
  }
 }
}
// Account for partial occluders unmodelled by other player tracks, such
// as basket hardware. Only use this to relax silhouette constraints.
// It never increases texture confidence.
void reliability(Lens& c, V* joints){
 fill(c.reliable,c.reliable+Q,1.f);
 if(!c.enabled)return;
 int support=0;
 for(int k:{0,3,4,5,6,7,8,9,10,11,12,13,14,15,16}){
  int q=c.pixel(joints[k]);
  if(q&&c.sd[q]>-5){support++;continue;}
  if(!q)continue;
  int cx=q%W,cy=q/W;
  for(int y=max(0,cy-40);y<min(H,cy+41);y++)for(int x=max(0,cx-40);x<min(W,cx+41);x++){
   float t=hypotf(float(x-cx),float(y-cy));
   c.reliable[x+y*W]=min(c.reliable[x+y*W],.08f+.92f*sat((t-20)/20));
  }
 }
 if(support<4)c.enabled=false;
 if(support<8)for(float& a:c.reliable)a*=.33f;
}

V shade(Work &w,Vertex v,int& visible,V* bdy,int player){
 V colors[12],mean={};float weights[12],sum=0;
 int label=w.labels[v.cell];
 int j=0;
 for(auto& c:w.lenses){
  V p=v.p-v.n*.007f;
  int q=c.pixel(p);
  float a=c.dir.dot(v.n);
  float occ=sat((c.depth[q]-c.dir.dot(p)-.044f)*13);
  float sd=c.sd[q];
  if(c.enabled&&q&&occ<.52f&&sd>-.8f&&a>-.30f)visible|=1<<j;
  // Use only pixels inside the estimated person. On an uncertain contour,
  // search locally in the mask before sampling a colour for the vertex.
  int best=q;
  if(c.enabled&&sd<2.f&&sd>-6.f&&q>8*W&&q<Q-8*W&&q%W>8&&q%W<W-9){
   float score=-100;
   for(int y=-6;y<=6;y++)for(int x=-6;x<=6;x++){
    int r=q+y*W+x;
    float t=min(c.sd[r],2.25f)-.052f*(x*x+y*y);
    if(t>score){score=t;best=r;}
   }
  }
  auto b=c.im+best*3;
  V rgb{float(b[2]),float(b[1]),float(b[0])};
  float u=0;
  if(c.enabled&&q&&sd>-6.f&&c.sd[best]>.25f){
   u=(.025f+sat(a+.09f)*sat(a+.09f))*(1-.993f*occ);
   u*= (.025f+.975f*sat((sd+1.5f)/3.7f))*sat(c.sd[best]*.65f);
   if(label==1)u*=player<5?.08f+.92f*sat((rgb.y-53.f)/62.f):.05f+.95f*sat((158.f-rgb.y)/85.f);
   float spill=max(sat((rgb.y-rgb.z-41.f)/26.f),sat((rgb.x-rgb.y-67.f)/42.f));
   if(label!=4)u*=1.f-.995f*spill;
   V head=(bdy[3]+bdy[4])*.5f;
   if(label==0&&v.p.y>head.y+.047f&&rgb.y>115.f)u*=.005f;
  }
  mean=mean+rgb*u;sum+=u;
  colors[j]=rgb;weights[j++]=u;
 }
 if(sum<1.e-7f){
  if(label==0)return {44,35,31};
  if(label==1)return player<5?V{202,202,212}:V{35,32,56};
  if(label==4)return {139,137,142};
  return {143,112,88};
 }
 mean=mean*(1/sum);
 for(int k=0;k<3;k++){
  V col={};sum=0;
  for(int l=0;l<12;l++){
   float u=weights[l]/(1.f+(colors[l]-mean).norm2()/1225.f);
   col=col+colors[l]*u;sum+=u;
  }
  mean=col*(1/sum);
 }
 return mean;
}

int quant(float a,int n){return int(sat(a)*n+.5f);}
extern "C" int hull(int player,V* pose,V* origin,V* ball,V* cams,Projection* proj,U* rgb,U* mask,U* out,V* all,U* matte){
 static thread_local Work w;
 w.active.clear();w.v.clear();
 for(int j=0;j<12;j++){
  auto &c=w.lenses[j];c.matrix=proj[j];c.im=rgb+j*3*Q;c.mask=mask+j*Q;
  c.dir=(cams[j]-*origin).unit();fill(c.depth,c.depth+Q,-5.f);
 }

 excludeOthers(w,player,all);
 for(auto& c:w.lenses)distances(c);
 Fit fit=refine(w,pose);
 // Sparse extra shoe observations on the first freeze, independently
 // triangulated in anchors.py where paint or another player masks the foot.
 if(frame==170){
  auto anchor=[&](int side,V a,V t){
   V shift=a-fit.ankle[side];
   pose[15+side]=fit.ankle[side]=a;
   fit.heel[side]=fit.heel[side]+shift;
   fit.heel[side].y=clamp(fit.heel[side].y,-1.333f,a.y-.012f);
   fit.toe[side]=t;
  };
  if(player==9)anchor(1,{-.144f,-1.091f,.460f},{-.216f,-1.293f,.526f});
  if(player==3){
   anchor(0,{-.569f,-1.066f,.003f},{-.690f,-1.270f,.036f});
   anchor(1,{-.108f,-1.291f,.229f},{.028f,-1.338f,.183f});
  }
  if(player==7){
   anchor(0,{.210f,-1.242f,-.618f},fit.toe[0]);
   anchor(1,{.281f,-1.270f,.524f},fit.toe[1]);
  }
 }
 for(auto& c:w.lenses)reliability(c,pose);
 proxy(w,pose,fit);
 for(int i:w.active)field(w,i,at(i%N,i/N%Y,i/L),*ball,player<5);
 // Filter isolated disagreements from the silhouette masks in three dimensions.
 for(int i:w.active){
  float sum=0;
  for(int s:stride)sum+=w.phi[i+s]+w.phi[i-s];
  w.smooth[i]=min(w.phi[i]*.33f+sum*.11167f,h*(float(i/N%Y)-73.f)+1.379f);
 }
 for(int i:w.active)w.phi[i]=w.smooth[i];
 connectMain(w);
 surface(w);
 // Retain a narrow collar around the photographed surface only.
 for(int j=0;j<12;j++)for(int i=0;i<Q;i++)matte[j*Q+i]=w.lenses[j].depth[i]>-4.f?255:0;

 sort(w.v.begin(),w.v.end(),[](const auto& a,const auto& b){return a.cell<b.cell;});
 U* q=out;
 *q++=w.v.size()&255;*q++=w.v.size()>>8;
 int last=0;
 // Cross-view colour prior. Filter only the fallback colour field.
 // The shader can still sample the full-frequency source inside a jersey.
 static thread_local vector<V> low,avg;
 static thread_local vector<int> vis;
 low.resize(w.v.size());avg.resize(w.v.size());vis.assign(w.v.size(),0);
 for(int i=0;i<w.v.size();i++){
  low[i]=shade(w,w.v[i],vis[i],pose,player);
 }
 for(int i:w.active)w.labels[i]=-1;
 for(int i=0;i<w.v.size();i++)w.labels[w.v[i].cell]=i;
 for(int pass=0;pass<2;pass++){
  for(int i=0;i<w.v.size();i++){
   V c=low[i]*2.f;
   float wt=2.f;
   for(int z=-L;z<=L;z+=L)for(int y=-N;y<=N;y+=N)for(int x=-1;x<=1;x++){
    int k=w.labels[w.v[i].cell+z+y+x];
    if(k<0||k>=int(w.v.size())||k==i||w.v[k].cell!=w.v[i].cell+z+y+x)continue;
    float u=.43f+.57f*sat(w.v[i].n.dot(w.v[k].n));
    wt+=u;c=c+low[k]*u;
   }
   avg[i]=c*(1.f/wt);
  }
  swap(low,avg);
 }
 for(int j=0;j<w.v.size();j++){
  auto v=w.v[j];int i=v.cell,d=i-last;last=i;
  while(d>=128){*q++=128|(d&127);d>>=7;} *q++=d;
  V p=(v.p-at(i%N,i/N%Y,i/L))*(1.f/h);
  int packed=v.code|(quant(p.x,15)<<4)|(quant(p.y,15)<<8)|(quant(p.z,15)<<12);
  *q++=packed&255;*q++=packed>>8;
  int visible=vis[j];V col=low[j];
  int rgb565=quant(col.x/255,31)*2048+quant(col.y/255,63)*32+quant(col.z/255,31);
  *q++=rgb565&255;*q++=rgb565>>8;
  *q++=visible&255;*q++=(visible>>8);
 }
 for(int i:w.active){w.sdf[i]=-10;w.phi[i]=-.1f;}
 return q-out;
}

int main(int argc,char** argv){
 if(argc<3)return 1;
 frame=atoi(argv[1]);
 if(frame!=170 && frame!=475)return 1;
 int player=atoi(argv[2]);if(player<1||player>9)return 1;
 if(argc>3)trim=atof(argv[3]);
 if(argc>4)bias=atof(argv[4]);
 static V body[13*17],origin,ball,cameras[12];
 Projection projections[12];
 static U pixels[12*Q*3],masks[12*Q],bytes[1000000],matte[12*Q];
 auto input=[](void* p,size_t size){
  if(fread(p,1,size,stdin)!=size){fprintf(stderr,"mesh input truncated\n");exit(1);}
 };
 input(&origin,sizeof(origin));input(&ball,sizeof(ball));input(cameras,sizeof(cameras));
 input(body,sizeof(body));input(projections,sizeof(projections));input(pixels,sizeof(pixels));input(masks,sizeof(masks));
 int size=hull(player,body+player*17,&origin,&ball,cameras,projections,pixels,masks,bytes,body,matte);
 int count=bytes[0]+bytes[1]*256;
 if(count<1000||count>30000){fprintf(stderr,"implausible mesh size: %d\n",count);return 1;}
 fwrite(&origin,1,12,stdout);fwrite(bytes,1,size,stdout);
}
