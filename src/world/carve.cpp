// Surface nets from time-matched silhouettes. All positions are court metres.
#include <cmath>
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
constexpr float h=.026f;
constexpr int N=96,Y=120,L=N*Y,D=N*Y*N;
constexpr int W=192,H=256,Q=W*H;
constexpr int stride[]={1,N,L};
constexpr int delta[]={0,1,N,N+1,L,L+1,L+N,L+N+1};
constexpr V base[]={ {1,0,0},{0,1,0},{0,0,1} };
float sat(float f){return max(0.f,min(1.f,f));}
struct Lens{
 Projection matrix;
 const U *im,*mask;
 V dir;
 float depth[Q];
 int pixel(V p)const{
  float f=1/(1+matrix.c.dot(p));
  int x=int(96.5f+matrix.a.dot(p)*f),y=int(128.5f+matrix.b.dot(p)*f);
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
V at(int x,int y,int z){return V{float(x-N/2),float(y-55),float(z-N/2)}*h;}
void fillCapsule(Work& w,V a,V b,float ra,float rb,int label){
 V u=b-a;float m=1/max(.00001f,u.norm2());
 float r=max(ra,rb)+.108f;
 int x0=max(2,int((min(a.x,b.x)-r)/h+N/2)),x1=min(N-3,int((max(a.x,b.x)+r)/h+N/2));
 int y0=max(2,int((min(a.y,b.y)-r)/h+55)),y1=min(Y-3,int((max(a.y,b.y)+r)/h+55));
 int z0=max(2,int((min(a.z,b.z)-r)/h+N/2)),z1=min(N-3,int((max(a.z,b.z)+r)/h+N/2));
 for(int z=z0;z<=z1;z++)for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
  int i=z*L+y*N+x;
  V p=at(x,y,z)-a;
  float t=sat(p.dot(u)*m),s=ra+(rb-ra)*t-sqrtf((p-u*t).norm2());
  if(s<-.103f||s<=w.sdf[i])continue;
  if(w.sdf[i]<-1)w.active.push_back(i);
  w.sdf[i]=s;w.labels[i]=label;
 }
}
void proxy(Work& w,V* b){
 V s=(b[5]+b[6])*.5f,hips=(b[11]+b[12])*.5f,head=(b[3]+b[4])*.5f;
 // head, neck, chest and shorts
 fillCapsule(w,head+V{0,-.044,0},head+V{0,.035,0},.098,.109,0);
 fillCapsule(w,head,s,.066,.086,0);
 fillCapsule(w,hips,s,.151,.152,1);
 for(int k=0;k<2;k++){
  fillCapsule(w,hips+(b[k+11]-hips)*.72,s+(b[k+5]-s)*.48,.117,.122,1);
  fillCapsule(w,b[5+k],b[7+k],.076,.058,2);
  fillCapsule(w,b[7+k],b[9+k],.062,.039,2);
  fillCapsule(w,b[9+k],b[9+k]+(b[9+k]-b[7+k]).unit()*.144,.052,.045,2);
  V leg=b[13+k]-b[11+k];
  fillCapsule(w,b[11+k],b[11+k]+leg*.68,.118,.111,1);
  fillCapsule(w,b[11+k]+leg*.45,b[13+k],.088,.06,3);
  fillCapsule(w,b[13+k],b[15+k],.075,.043,3);
  V side=b[11]-b[12],dir=V{-side.z,0,side.x}.unit();
  V shoe=b[15+k]+V{0,-.034,0};
  fillCapsule(w,shoe-dir*.036,shoe+dir*.166,.066,.059,4);
 }
}
int field(Work& w,int i,V p,V ball,bool white){
 float support=0;
 const int label=w.labels[i];
 for(auto &c:w.lenses){
  const int q=c.pixel(p);
  float diff=c.mask[q];
  // Foreground agreement. Red paint, pale maple and LED boards can all
  // be confused with players individually. Test shirt colour as well.
  float alpha=sat((diff-6.f)/20.f);
  if(label==1){
   const U *col=c.im+3*q;
   float kit=white?sat((col[0]-77.f)/58.f):sat((137.f-col[1])/60.f);
   alpha*=.64f+.36f*kit;
  }
  support+=alpha;
 }
 float prior=w.sdf[i];
 float c=(support-8.2f)*.0125f;
 float maxLoss=w.labels[i]==2?.024f:(w.labels[i]==0?.036f:.042f);
 float score=clamp(c,-maxLoss,.033f)+.88f*prior;
 // Strongest silhouette evidence wins near the boundary. Keep a narrow
 // connection through the centre of a bone in an occlusion.
 score=max(score,prior-(label==2?.032f:.056f));
 if(p.y< -1.384f)score=-.035;
 if((p-ball).norm2()<.0132f)score=-.045f;
 w.phi[i]=clamp(score,-.080f,.080f);
 return 0;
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
V shade(Work &w,Vertex v){
 V colors[12],mean={};float weights[12],sum=0;
 int j=0;
 for(auto& c:w.lenses){
  V p=v.p-v.n*.022f;
  int q=c.pixel(p);
  auto b=c.im+q*3;
  V rgb{float(b[2]),float(b[1]),float(b[0])};
  float a=c.dir.dot(v.n);
  float occ=sat((c.depth[q]-c.dir.dot(p)-.047f)*11);
  float support=sat((c.mask[q]-5.f)/25.f);
  float u=(.015f+sat(a+.09f)*sat(a+.09f))*(1-.992f*occ)*(.04f+.96f*support);
  mean=mean+rgb*u;sum+=u;
  colors[j]=rgb;weights[j++]=u;
 }
 mean=mean*(1/sum);
 for(int k=0;k<2;k++){
  V c={};sum=0;
  for(int l=0;l<12;l++){
   float a=weights[l]/(1.f+(colors[l]-mean).norm2()/2600.f);
   c=c+colors[l]*a;sum+=a;
  }
  mean=c*(1/sum);
 }
 return mean;
}
int quant(float a,int n){return int(sat(a)*n+.5f);}
extern "C" int hull(int player,V* pose,V* origin,V* ball,V* cams,Projection* proj,U* rgb,U* mask,U* out){
 static thread_local Work w;
 w.active.clear();w.v.clear();
 for(int j=0;j<12;j++){
  auto &c=w.lenses[j];c.matrix=proj[j];c.im=rgb+j*3*Q;c.mask=mask+j*Q;
  c.dir=(cams[j]-*origin).unit();fill(c.depth,c.depth+Q,-5.f);
 }
 proxy(w,pose);
 for(int i:w.active)field(w,i,at(i%N,i/N%Y,i/L),*ball,player<5);
 // Filter isolated disagreements from the silhouette masks in three dimensions.
 for(int i:w.active){
  float sum=0;
  for(int s:stride)sum+=w.phi[i+s]+w.phi[i-s];
  w.smooth[i]=w.phi[i]*.33f+sum*.11167f;
 }
 for(int i:w.active)w.phi[i]=w.smooth[i];
 surface(w);
 sort(w.v.begin(),w.v.end(),[](const auto& a,const auto& b){return a.cell<b.cell;});
 U* q=out;
 *q++=w.v.size()&255;*q++=w.v.size()>>8;
 int last=0;
 for(auto v:w.v){
  int i=v.cell,d=i-last;last=i;
  while(d>=128){*q++=128|(d&127);d>>=7;} *q++=d;
  V p=(v.p-at(i%N,i/N%Y,i/L))*(1.f/h);
  int packed=v.code|(quant(p.x,15)<<4)|(quant(p.y,15)<<8)|(quant(p.z,15)<<12);
  *q++=packed&255;*q++=packed>>8;
  V col=shade(w,v);
  int rgb565=quant(col.x/255,31)*2048+quant(col.y/255,63)*32+quant(col.z/255,31);
  *q++=rgb565&255;*q++=rgb565>>8;
 }
 for(int i:w.active){w.sdf[i]=-10;w.phi[i]=-.1f;}
 return q-out;
}
