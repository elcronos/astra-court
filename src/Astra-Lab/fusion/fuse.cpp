// Pose-normalised multiview texture reconstruction. Metres, +Y up.
// Frame byte layout: world/resolve.py and world/detail.cpp.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <thread>
#include <atomic>
#include <vector>
#include <turbojpeg.h>
#include <webp/encode.h>
using namespace std;
using B=unsigned char;
constexpr int NT=700, NP=10, NC=12, NS=16, W=160,H=384, AW=2560,AH=3840;
constexpr int N=124,Q=N*N;
struct V{
 float x=0,y=0,z=0;
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(float m)const{return{x*m,y*m,z*m};}
 float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V cross(V b)const{return{y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 float sq()const{return dot(*this);}
 float len()const{return sqrtf(sq());}
 V unit()const{return *this*(1.f/max(1e-6f,len()));}
 V flat()const{return V{x,0,z}.unit();}
 float luma()const{return x*.26f+y*.60f+z*.14f;}
};
constexpr V up{0,1,0};
float clamp01(float a){return min(1.f,max(0.f,a));}
float sq(float a){return a*a;}
int u16(const B*p){return p[0]+256*p[1];}
V joints[NT][NP][17],stations[NC];
struct Camera{V a,b,c;};
struct Region{
 V center,X,Y,F;
 float w,h;
};
struct Vertex{V p,rgb;int bits;};
struct Section{Region map;vector<Vertex> verts;};
struct Frame{
 vector<B> mesh,jpg;
 Camera lens[13][12];
 Frame(int n,bool pixels){
  ifstream file("../../world/frames-hq/"+to_string(n)+".js",ios::binary|ios::ate);
  if(!file)throw runtime_error("Missing HQ file "+to_string(n));
  string s(size_t(file.tellg()),' ');file.seekg(0);file.read(s.data(),s.size());
  size_t i=0;
  auto read=[&](){
   size_t a=s.find('"',i)+1,b=s.find('"',a);
   static const auto map=[](){array<B,256> q{};string k="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for(size_t x=0;x<k.size();x++)q[k[x]]=x;
    return q;}();
   vector<B> r; r.reserve((b-a)*3/4);
   uint32_t v=0;int bits=0;
   for(size_t j=a;j<b&&s[j]!='=';j++){
    v=v*64+map[B(s[j])]; bits+=6;
    if(bits>=8){bits-=8;r.push_back(v>>bits);}
   }
   i=b+1;return r;
  };
  mesh=read();
  auto m=read();
  if(m.size()!=sizeof(lens)||mesh.size()<10000)throw runtime_error("Bad HQ structure");
  memcpy(lens,m.data(),m.size());
  if(pixels)jpg=read();
 }
};
struct Bone{V a,d;float inv,r0,dr;
 float distance(V p)const{
  V q=p-a;float t=clamp01(q.dot(d)*inv);return (q-d*t).len()-(r0+dr*t);
 }};
struct View{
 float score; int frame,camera;
};
struct Sample{
 V c;float a=0;
};
struct Patch{
 vector<Sample> image;
 View view;float score=0;
 int dx=0,dy=0;
};
struct Tile{
 vector<View> selected;vector<Patch> shots;
 int eligible=0,visible=0;float coverage=0,average=0;
};
Tile tiles[NP][NS];
struct Rank{float score;int coverage;};
Rank ranks[NT][NP][NS][NC];
struct Task{int track,region,camera,index;};
vector<Task> tasks[NT];
struct Body{
 Section sections[NS]; V origin;
 // Use the nearest capsule and orthogonal local surface coordinate.
 void parse(int n,int k,const B*& ptr){
  memcpy(&origin,ptr,sizeof(origin));
  int count=u16(ptr+12);ptr+=14;
  V b[17];for(int j=0;j<17;j++)b[j]=joints[n][k][j]-origin;
  const V e=(b[3]+b[4])*.5f,s=(b[5]+b[6])*.5f,h=(b[11]+b[12])*.5f;
  const V U=(s-h).unit(),F=(b[5]-b[6]).cross(U).unit(),L=U.cross(F);
  const V hipL=(b[11]-b[12]).flat(),hipF=hipL.cross(up),earL=(b[3]-b[4]).flat();
  // Nose height relative to the ears is a coarse pitch cue. Suppress the
  // extremes of the cue, which are more likely to be bad triangulations.
  const float pitch=clamp((b[0].y-e.y+.019f)*8.f,-.48f,.37f);
  const V earF=(earL.cross(up)+up*pitch).unit(),earY=earL.cross(earF);
  const float height=(s-h).len();
  for(int t=0;t<2;t++){
   float m=1.f-2*t;
   sections[t].map={s+U*(.06f-.5f*(height+.105f)),L*m,U*(-1),F*m,.52f,height+.105f};
   sections[2+t].map={e,earL*m,earY,earF*m,.225f,.29f};
   sections[4+t].map={h-up*.085f,hipL*m,up*(-1),hipF*m,.48f,.36f};
  }
  Bone bones[10];
  for(int i=0;i<2;i++){
   auto limb=[&](int slot,V start,V end,float a,float z,float width){
    V d=end-start,Y=d.unit(),axis=slot>=10?hipF:F;
    if(slot==14)axis=up;
    if(abs(axis.dot(Y))>.92f)axis=hipL;
    V x=axis.cross(Y).unit();
    sections[slot+i].map={(start+end)*.5f,x,Y,Y.cross(x).unit(),width,d.len()};
    bones[slot+i-6]={start,d,1/max(1e-6f,d.sq()),a,z-a};
   };
   limb(6,b[5+i],b[7+i],.068,.057,.15);
   limb(8,b[7+i],b[9+i],.056,.042,.13);
   limb(10,b[11+i],b[13+i],.118,.072,.245);
   limb(12,b[13+i],b[15+i],.066,.054,.148);
   V o=b[15+i]-up*.042f;
   limb(14,o-hipF*.044f,o+hipF*.16f,.063,.063,.15);
  }
  int cell=0;
  for(int j=0;j<count;j++){
   int shift=0;
   while(*ptr&128){cell+=(*ptr++&127)<<shift;shift+=7;}
   cell+=(*ptr++)<<shift;
   int sub=u16(ptr),rgb=u16(ptr+2),bits=u16(ptr+4);ptr+=6;
   if(!bits)continue;
   V p=V{cell%128-64+((sub>>4)&15)/15.f,cell/128%160-73+((sub>>8)&15)/15.f,cell/20480-64+(sub>>12)/15.f}*.0195f;
   V q=p-s;
   float ht=-q.dot(U);
   float cost=(q-L*clamp(q.dot(L),-.097f,.097f)+U*clamp(ht,0.f,height)).len()-.146f;
   int slot=q.dot(F)>0?0:1;
   float head=(p-e).len()-.121f;
   if(head<cost){cost=head;slot=2+int((p-e).dot(earF)<0);}
   for(int r=0;r<10;r++){
    float c=bones[r].distance(p);
    if(c<cost){cost=c;slot=r+6;}
   }
   if(cost>.061f)continue;
   Vertex v={p,V{(rgb>>11)*8.f+4,((rgb>>5)&63)*4.f+2,(rgb&31)*8.f+4},bits};
   sections[slot].verts.push_back(v);
   if(slot==10||slot==11||(slot<2&&ht>height-.095f))
    sections[4+int((p-h).dot(hipF)<0)].verts.push_back(v);
  }
 }
 void score(int n,int k){
  V dirs[NC];for(int c=0;c<NC;c++)dirs[c]=(stations[c]-origin).unit();
  for(int s=0;s<NS;s++){
   auto &sec=sections[s];auto m=sec.map;
   int visible[NC]={};
   for(auto &v:sec.verts){
    V q=v.p-m.center;
    if(abs(q.dot(m.X))>m.w*.44f||abs(q.dot(m.Y))>m.h*.48f||q.dot(m.F)<.01f)continue;
    for(int bits=v.bits;bits;bits&=bits-1)visible[__builtin_ctz(bits)]++;
   }
   for(int c=0;c<NC;c++){
    float angle=dirs[c].dot(m.F);
    if(visible[c]<8||angle<(s>=14?.07f:s>=6?.30f:.55f))continue;
    // A facing, observed sample beats a grazing or occluded view.
    float preference=.15f+.85f*sq(angle);
    if(s==2)preference*=sq(sq(sq(angle)));
    ranks[n][k][s][c]={visible[c]*preference,visible[c]};
   }
  }
 }
};
void select(int frames){
 for(int k=0;k<NP;k++)for(int s=0;s<NS;s++){
  auto& t=tiles[k][s];vector<View> candidates;
  for(int n=0;n<frames;n++){
   bool seen=false;
   for(int c=0;c<NC;c++){
    auto r=ranks[n][k][s][c];
    if(!r.coverage)continue;
    candidates.push_back({r.score,n,c});seen=true;
   }
   t.visible+=seen;
  }
  t.eligible=candidates.size();
  sort(candidates.begin(),candidates.end(),[](const View&a,const View&b){return a.score>b.score;});
  const int limit=s<6?24:12;
  int use[NC]={};
  for(int pass=0;pass<3;pass++){
   for(auto& v:candidates){
    if(t.selected.size()>=size_t(limit))break;
    if(!pass&&use[v.camera]>=limit/4)continue;
    bool close=false;
    for(auto& prior:t.selected)if(abs(prior.frame-v.frame)<(pass==2?2:10)){close=true;break;}
    if(close)continue;
    tasks[v.frame].push_back({k,s,v.camera,int(t.selected.size())});
    t.selected.push_back(v);use[v.camera]++;
   }
  }
  t.shots.resize(t.selected.size());
 }
}
struct Bucket{
 float w=0,z=0; V prior;
};
Bucket lerp(Bucket a,Bucket b,float d){
 return {a.w+(b.w-a.w)*d,a.z+(b.z-a.z)*d,a.prior+(b.prior-a.prior)*d};
}
struct Crop{
 const B* rgb; Camera lens;
 V pixel(int x,int y)const{
  auto c=rgb+3*(x+y*AW);return {float(c[0]),float(c[1]),float(c[2])};
 }
 V sample(V p)const{
  float inv=1.f/(1+lens.c.dot(p));
  float x=80+lens.a.dot(p)*inv,y=168+lens.b.dot(p)*inv;
  int ix=int(x),iy=int(y);
  if(ix<1||ix>=W-2||iy<1||iy>=H-2)return {-1000,-1000,-1000};
  float a=x-ix,b=y-iy;
  return (pixel(ix,iy)*(1-a)+pixel(ix+1,iy)*a)*(1-b)+(pixel(ix,iy+1)*(1-a)+pixel(ix+1,iy+1)*a)*b;
 }
};
void reconstruct(Patch& patch,const Section& sec,const Crop& source,int slot,int player){
 // A local kernel extends the measured depth field through sub-cell gaps only.
 // No colour is taken from a view without local vertex visibility.
 const auto& m=sec.map;
 constexpr int R=48;
 Bucket grid[R*R]={};
 int bit=1<<patch.view.camera;
 float sigma=.014f;
 float rx=(R-1)*2.3f*sigma/m.w,ry=(R-1)*2.3f*sigma/m.h;
 for(const auto& v:sec.verts){
  if(!(v.bits&bit))continue;
  V q=v.p-m.center;
  float z=q.dot(m.F);
  if(z<.002f)continue;
  float u=(q.dot(m.X)/m.w+.5f)*(R-1),r=(q.dot(m.Y)/m.h+.5f)*(R-1);
  for(int y=max(0,int(r-ry));y<=min(R-1,int(r+ry));y++){
   for(int x=max(0,int(u-rx));x<=min(R-1,int(u+rx));x++){
    float f=sq((x-u)/rx)+sq((y-r)/ry);
    if(f>=1)continue;
    float w=sq(1-f);auto& cell=grid[x+R*y];
    cell.w+=w;cell.z+=z*w;cell.prior=cell.prior+v.rgb*w;
   }
  }
 }
 auto& result=patch.image;
 result.resize(Q);
 float count=0,sharp=0,kit=0;
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){
  float u=x/float(N-1),v=y/float(N-1);
  float t=u*(R-1),r=v*(R-1);int ix=min(R-2,int(t)),iy=min(R-2,int(r));
  auto g=grid+ix+iy*R;
  auto point=lerp(lerp(g[0],g[1],t-ix),lerp(g[R],g[R+1],t-ix),r-iy);
  if(point.w<.12f)continue;
  V ref=point.prior*(1.f/point.w);
  V p=m.center+m.X*((u-.5f)*m.w)+m.Y*((v-.5f)*m.h)+m.F*(point.z/point.w-.005f);
  V dx=m.X*(m.w*.25f/(N-1)),dy=m.Y*(m.h*.25f/(N-1));
  V rgb=(source.sample(p-dx-dy)+source.sample(p-dx+dy)+source.sample(p+dx-dy)+source.sample(p+dx+dy))*.25f;
  if(rgb.x<0||rgb.y<0||rgb.z<0)continue;
  if(abs(rgb.x-86)<3&&abs(rgb.y-86)<3&&abs(rgb.z-86)<3)continue;
  if(slot<14&&(rgb.y-rgb.z>61||rgb.x-rgb.y>85||rgb.z-rgb.y>91))continue;
  float d=(rgb-ref).sq();
  float support=clamp01((point.w-.12f)*.73f)/(1+d/12500.f);
  if(d>57000.f)continue;
  result[x+y*N]={rgb,support};count+=support;
  if((player<5?rgb.luma()>130:rgb.luma()<115))kit+=support;
 }
 for(int y=4;y<N-4;y+=2)for(int x=4;x<N-4;x+=2){
  auto t=result.data()+x+y*N;
  float a=min({t->a,t[-3].a,t[3].a,t[-3*N].a,t[3*N].a});
  float edge=abs((t->c-(t[-3].c+t[3].c+t[-3*N].c+t[3*N].c)*.25f).luma());
  sharp+=min(24.f,edge)*a;
 }
 float coverage=count/Q;
 float agreement=(slot<2||slot==4||slot==5)?sq(kit/max(1.f,count)):1;
 patch.score=coverage*(.4f+.6f*agreement)*(1+min(.52f,sharp/max(1.f,count)*.25f))*sqrtf(patch.view.score);
}
void projectFrame(int n){
 Frame f(n,true);
 auto decoder=tjInitDecompress(); vector<B> rgb(AW*AH*3);
 if(!decoder||tjDecompress2(decoder,f.jpg.data(),f.jpg.size(),rgb.data(),AW,AW*3,AH,TJPF_RGB,TJFLAG_FASTDCT)!=0)
   throw runtime_error("JPEG decode failed "+to_string(n));
 tjDestroy(decoder);
 const B* ptr=f.mesh.data();
 for(int k=0;k<NP;k++){
  Body body;body.parse(n,k,ptr);
  for(auto& task:tasks[n])if(task.track==k){
   int s=task.region,c=task.camera,offset=k*NC+c;
   auto& tile=tiles[k][s];
   auto& shot=tile.shots[task.index];
   shot.view=tile.selected[task.index];
   Crop crop={rgb.data()+3*(offset%16*W+offset/16*H*AW),f.lens[k][c]};
   reconstruct(shot,body.sections[s],crop,s,k);
  }
 }
}
// Integer translation in the canonical grid. Negative correlation on visible
// contrast is penalised to prevent motion from duplicating thin jersey strokes.
float alignment(const Patch&a,const Patch&b,int x,int y,int stride){
 float sa=0,sb=0,aa=0,bb=0,ab=0,count=0,err=0;
 for(int j=12;j<N-12;j+=stride)for(int i=12;i<N-12;i+=stride){
  Sample u=a.image[i+N*j],v=b.image[i+x+N*(j+y)];
  float w=min(u.a,v.a);
  if(w<.12f)continue;
  float p=u.c.luma(),q=v.c.luma();
  count+=w;sa+=p*w;sb+=q*w;aa+=p*p*w;bb+=q*q*w;ab+=p*q*w;err+=min(abs(p-q),45.f)*w;
 }
 if(count<4)return -2;
 float sig=sqrtf(max(1.f,(aa-sa*sa/count+100*count)*(bb-sb*sb/count+100*count)));
 return (ab-sa*sb/count)/sig-err/(120*count)-.0007f*(x*x+y*y);
}
void align(const Patch& ref,Patch& p){
 float score=-10;
 auto test=[&](int x,int y,int d){
  float z=alignment(ref,p,x,y,d);
  if(z>score){p.dx=x;p.dy=y;score=z;}
 };
 for(int j=-10;j<=10;j+=2)for(int i=-10;i<=10;i+=2)test(i,j,5);
 int x=p.dx,y=p.dy;score=-10;
 for(int j=y-1;j<=y+1;j++)for(int i=x-1;i<=x+1;i++)test(i,j,2);
 p.score*=.52f+.48f*clamp01(score+.15f);
}
array<B,2048*1280*4> pixels;
void fuse(int k,int s){
 auto &tile=tiles[k][s];auto &shots=tile.shots;
 if(shots.empty())return;
 sort(shots.begin(),shots.end(),[](const Patch& a,const Patch& b){return a.score>b.score;});
 const auto& anchor=shots[0];
 if(s<6)for(size_t j=1;j<shots.size();j++)align(anchor,shots[j]);
 vector<Sample> out(Q);
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){
  Sample local[32]; int count=0;
  V avg{};float total=0;
  for(const auto& shot:shots){
   int xx=x+shot.dx,yy=y+shot.dy;
   if(unsigned(xx)>=N||unsigned(yy)>=N)continue;
   auto v=shot.image[xx+N*yy];
   v.a*=shot.score/max(.0001f,anchor.score);
   if(v.a<.022f)continue;
   avg=avg+v.c*v.a;total+=v.a;local[count++]=v;
  }
  if(!count)continue;
  avg=avg*(1/total);
  float agreement=0;
  // Iteratively reweight gross RGB discrepancies in the registered stack.
  for(int t=0;t<3;t++){
   V estimate{};float w=0;
   for(int i=0;i<count;i++){
    float f=local[i].a/(1+(local[i].c-avg).sq()/(t?2050.f:7200.f));
    estimate=estimate+local[i].c*f;w+=f;
   }
   avg=estimate*(1/max(w,1e-6f));agreement=w;
  }
  // Bias the estimate towards the most legible, supported input. This keeps
  // a thin high contrast stroke from disappearing when folds move it slightly.
  const auto& source=anchor.image[x+N*y];
  float w=clamp01(source.a*1.35f)*((s<2)?.77f:s<4?.58f:.27f)/(1+(source.c-avg).sq()/48000.f);
  V color=avg+(source.c-avg)*w;
  float confidence=clamp01(agreement/3.f)*sqrtf(agreement/total)*min(1.f,count/5.f);
  // Suppress anatomical margins most prone to background spill. Do not
  // attempt to complete them by extrapolating unobserved features.
  float u=abs(x/123.f-.5f),v=abs(y/123.f-.5f);
  if(s==2||s==3)confidence*=clamp01((.47f-sqrtf(u*u+.75f*v*v))/.14f);
  else if(s<2)confidence*=clamp01((.44f-u)/.15f);
  else if(s<6)confidence*=clamp01((.49f-u)/.11f);
  else confidence*=clamp01((.49f-u)/.17f);
  out[x+y*N]={color,confidence};
  if(confidence>.1f)tile.coverage+=1.f/Q;
  tile.average+=confidence/Q;
 }
 auto quant=[](float y){return B(clamp(y+.5f,0.f,255.f));};
 for(int y=0;y<128;y++)for(int x=0;x<128;x++){
  int i=clamp(x-2,0,N-1),j=clamp(y-2,0,N-1);
  auto center=out[i+j*N];
  V low{};float sum=0;
  for(int dy=-3;dy<=3;dy++)for(int dx=-3;dx<=3;dx++){
   auto v=out[clamp(i+dx,0,N-1)+clamp(j+dy,0,N-1)*N];
   float ww=v.a*(4-abs(dx))*(4-abs(dy));low=low+v.c*ww;sum+=ww;
  }
  low=low*(1/max(.0001f,sum));
  V diff=center.c-low;
  V finalColor=center.c+diff*min(.53f*center.a,17.f/max(.001f,diff.len()));
  if(center.a<.005f&&sum>.04f)finalColor=low;
  auto p=&pixels[4*((128*k+y)*2048+128*s+x)];
  p[0]=quant(finalColor.x);p[1]=quant(finalColor.y);p[2]=quant(finalColor.z);p[3]=quant(center.a*255);
 }
}
template<class F>void parallel(int n,F cb){
 atomic<int> index{0};
 vector<thread> workers;
 for(int j=0;j<5;j++)workers.emplace_back([&]{
  for(;;){int i=index++;if(i>=n)return;cb(i);}
 });
 for(auto& worker:workers)worker.join();
}
int main(int argc,char**argv){
 string work=argv[1];
 ifstream in(work+"/input.bin",ios::binary);in.read((char*)stations,sizeof(stations));in.read((char*)joints,sizeof(joints));
 if(!in)throw runtime_error("Bad joint file");
 int frames=argc>2?clamp(atoi(argv[2]),1,NT):NT;
 cerr<<"Inspecting "<<frames<<" frames and twelve cameras"<<endl;
 parallel(frames,[](int n){
  Frame f(n,false); const B* ptr=f.mesh.data();
  for(int k=0;k<NP;k++){
   Body b;b.parse(n,k,ptr);b.score(n,k);
  }
 });
 select(frames);
 cerr<<"Projecting time-separated observations into the atlas"<<endl;
 parallel(frames,[](int n){if(tasks[n].size())projectFrame(n);});
 cerr<<"Combining patches"<<endl;
 parallel(NP*NS,[](int i){fuse(i/NS,i%NS);});
 B* binary=nullptr;
 size_t size=WebPEncodeRGBA(pixels.data(),2048,1280,2048*4,96,&binary);
 if(!size)throw runtime_error("WebP encoding failed");
 ofstream out(work+"/atlas.webp",ios::binary);out.write((char*)binary,size);WebPFree(binary);
 ofstream info(work+"/tiles.json");info<<"{\"frames\":"<<frames<<",\"data\":[";
 for(int i=0;i<NP*NS;i++){
  auto& tile=tiles[i/NS][i%NS];
  if(i)info<<",";
  info<<"{\"candidatePairs\":"<<tile.eligible<<",\"visibleFrames\":"<<tile.visible<<",\"coverage\":"<<tile.coverage<<",\"meanSupport\":"<<tile.average<<",\"sources\":[";
  int j=0;
  for(auto& shot:tile.shots){
   if(j++)info<<",";
   info<<"["<<shot.view.frame<<","<<shot.view.camera*3<<","<<shot.dx<<","<<shot.dy<<"]";
  }
  info<<"]}";
 }
 info<<"]}\n";
}
