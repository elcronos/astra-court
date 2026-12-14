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
 U confidence[Q];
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
 float r=max(ra,rb)+.108f;
 int x0=max(2,int((min(a.x,b.x)-r)/h+N/2)),x1=min(N-3,int((max(a.x,b.x)+r)/h+N/2));
 int y0=max(2,int((min(a.y,b.y)-r)/h+73)),y1=min(Y-3,int((max(a.y,b.y)+r)/h+73));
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
void proxy(Work& w,V* b,bool official){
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
  V hand=b[9+k],reach=(hand-b[7+k]).unit();
  fillCapsule(w,hand,hand+reach*.10f,.043,.051,2);
  fillCapsule(w,hand+reach*.095f,hand+reach*.161f,.05,.029,2);
  V leg=b[13+k]-b[11+k];
  fillCapsule(w,b[11+k],b[11+k]+leg*.68,.118,.111,1);
  fillCapsule(w,b[11+k]+leg*.45,b[13+k],.088,.06,3);
  V knee=b[13+k],shin=b[15+k]-knee;
  fillCapsule(w,knee,knee+shin*.31f,.063,.069,3);
  fillCapsule(w,knee+shin*.31f,b[15+k],.069,official?.067:.043,3);
  V side=b[11]-b[12],dir=V{-side.z,0,side.x}.unit();
  V shoe=b[15+k]+V{0,-.04f,0};
  V toe=dir*.159f;
  toe.y=-min(.098f,max(.013f,shoe.y-.044f));
  fillCapsule(w,shoe-dir*.041f,shoe+dir*.036f,.061,.065,4);
  fillCapsule(w,shoe+dir*.036f,shoe+toe,.065,.052,4);
  fillCapsule(w,shoe+toe*.85f,shoe+toe+dir*.026f,.049,.041,4);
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
  float alpha=sat((diff-5.f)/17.f);
  if(label==1){
   const U *col=c.im+3*q;
   float kit=white?sat((col[0]-77.f)/58.f):sat((137.f-col[1])/60.f);
   alpha*=.64f+.36f*kit;
  }
  support+=alpha;
 }
 float prior=w.sdf[i];
 float c=(support-8.55f)*.015f;
 float maxLoss=label==2?.019f:(label==0?.022f:(label==4?.015f:.032f));
 float score=clamp(c,-maxLoss,label==4?.014f:label==0?.02f:.038f)+.83f*prior;
 // Strongest silhouette evidence wins near the boundary. Keep a narrow
 // connection through the centre of a bone in an occlusion.
 score=max(score,prior-(label==2?.032f:.056f));
 score=min(score,p.y+1.389f);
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
// Extend foreground colours past the observed boundary. At the contour,
// a small uncertainty in the mesh must not pull a logo into an ankle.
// Work in the source image to preserve high-frequency lettering inside it.
void bleed(Lens& c, V* b,int player){
 static thread_local int nearest[Q];
 static thread_local unsigned char level[Q],cost[Q];
 const V head=(b[3]+b[4])*.5f;
 int top=c.pixel(head)/W;
 int ankle=min(c.pixel(b[15])/W,c.pixel(b[16])/W);
 int mid=c.pixel((b[11]+b[12])*.5f)/W;
 for(int i=0;i<Q;i++){
  int y=i/W;
  const U* p=c.im+3*i;
  int blue=p[0],green=p[1],red=p[2];
  bool shoe=(y>=ankle-9);
  bool paint=green>blue+57||green>red+52||red>green+76||blue>green+78;
  bool orange=red>green+46&&green<145&&player<5;
  bool invalid=paint&&!(shoe&&orange);
  bool hair=y<top-5 && abs(i%W-c.pixel(head)%W)<26;
  if(hair && (green>108 || red>155))invalid=true;
  bool foreground=c.mask[i]>(y>mid?17:10);
  // Preserve recorded detail in the interior, even when a letter
  // happens to match a colour in the median background.
  if(!hair&&y<mid+28&&!invalid)foreground=true;
  level[i]=invalid?0:(foreground?255:42);
 }
 for(int i=0;i<Q;i++){
  int status=level[i];
  if(i>W&&i<Q-W-1&&status==255){
   if(level[i+1]<100||level[i-1]<100||level[i+W]<100||level[i-W]<100)status=82;
  }
  bool safe=status==255;
  cost[i]=safe?0:39;
  nearest[i]=safe?i:-1;
  c.confidence[i]=status;
 }
 auto trial=[](int i,int j,int step){
  if(cost[i]>cost[j]+step){cost[i]=cost[j]+step;nearest[i]=nearest[j];}
 };
 for(int i=W+1;i<Q-1;i++)if(cost[i]){
  trial(i,i-1,3);trial(i,i-W,3);trial(i,i-W-1,4);trial(i,i-W+1,4);
 }
 for(int i=Q-W-2;i>0;i--)if(cost[i]){
  trial(i,i+1,3);trial(i,i+W,3);trial(i,i+W+1,4);trial(i,i+W-1,4);
 }
 for(int i=0;i<Q;i++)if(cost[i]){
  if(nearest[i]<0){c.confidence[i]=0;continue;}
  if(c.confidence[i]==82)c.confidence[i]=129;
  if(i/W>top-5&&i/W<mid+28&&c.confidence[i]>0)continue;
  U* p=c.im+3*i;
  U* src=c.im+3*nearest[i];
  for(int j=0;j<3;j++)p[j]=src[j];
  c.confidence[i]=max(4,188-int(cost[i])*7);
 }
}
V shade(Work &w,Vertex v,int& visible,V* bdy,int player){
 V colors[12],mean={};float weights[12],sum=0;
 int j=0;
 for(auto& c:w.lenses){
  V p=v.p-v.n*.013f;
  int q=c.pixel(p);
  auto b=c.im+q*3;
  V rgb{float(b[2]),float(b[1]),float(b[0])};
  float a=c.dir.dot(v.n);
  float occ=sat((c.depth[q]-c.dir.dot(p)-.047f)*11);
  float support=c.confidence[q]/255.f;
  int label=w.labels[v.cell];
  support*=.10f+.90f*sat((c.mask[q]-6.f)/24.f);
  // Discard saturated floor paint on skin and fabric, but retain shoe colour.
  float spill=max(sat((rgb.y-rgb.z-40.f)/26.f),sat((rgb.x-rgb.y-71.f)/42.f));
  if(label!=4)support*=1.f-spill;
  V head=(bdy[3]+bdy[4])*.5f;
  if(label==0 && v.p.y>head.y+.037f && rgb.y>115.f)support*=.005f;

  if(occ<.53f && support>.10f && a>-.29f)visible|=1<<j;
  float u=(.015f+sat(a+.09f)*sat(a+.09f))*(1-.992f*occ)*(.003f+.997f*support);
  mean=mean+rgb*u;sum+=u;
  colors[j]=rgb;weights[j++]=u;
 }
 mean=mean*(1/sum);
 for(int k=0;k<3;k++){
  V c={};sum=0;
  for(int l=0;l<12;l++){
   float a=weights[l]/(1.f+(colors[l]-mean).norm2()/1225.f);
   c=c+colors[l]*a;sum+=a;
  }
  mean=c*(1/sum);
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
 proxy(w,pose,player>=10);
 for(int i:w.active)field(w,i,at(i%N,i/N%Y,i/L),*ball,player<5);
 // Filter isolated disagreements from the silhouette masks in three dimensions.
 for(int i:w.active){
  float sum=0;
  for(int s:stride)sum+=w.phi[i+s]+w.phi[i-s];
  w.smooth[i]=w.phi[i]*.33f+sum*.11167f;
 }
 for(int i:w.active)w.phi[i]=w.smooth[i];
 surface(w);
 // Retain a narrow collar around the photographed surface only.
 for(int j=0;j<12;j++)for(int i=0;i<Q;i++)matte[j*Q+i]=w.lenses[j].depth[i]>-4.f?255:0;
 excludeOthers(w,player,all);
 for(auto& c:w.lenses)bleed(c,pose,player);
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
