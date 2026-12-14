#include <vector>
#include <cstdio>
#include <cmath>
#include <cstdlib>
#include <algorithm>
#include <string>
#include <array>
#include <cassert>
#include <future>
using namespace std;
struct V{float x=0,y=0;
 V operator+(V b)const{return {x+b.x,y+b.y};}
 V operator-(V b)const{return {x-b.x,y-b.y};}
 V operator*(float a)const{return {a*x,a*y};}
 float mag()const{return x*x+y*y;}
};
struct F{int w=0,h=0; vector<float> z; F(){} F(int a,int b):w(a),h(b),z(a*b){}
 float& at(int x,int y){return z[w*y+x];}
 float sample(float x,float y)const{
  int i=x,j=y;float u=x-i,v=y-j;auto p=z.data()+j*w+i;
  return ((1-u)*p[0]+u*p[1])*(1-v)+((1-u)*p[w]+u*p[w+1])*v;
 }
 F shrink()const{
   F out(w/2,h/2);for(int y=0;y<out.h;y++) for(int x=0;x<out.w;x++){
   auto p=z.data()+2*(y*w+x);out.at(x,y)=(p[0]+p[1]+p[w]+p[w+1])*.25f;
   }return out;
 }
};
struct Motion{int w,h;vector<V> f;
 Motion(int ww,int hh):w(ww),h(hh),f(w*h){}
 V& at(int x,int y){return f[y*w+x];}
};
Motion align(const F&a,const F&b,int stage=0){
 int w=a.w,h=a.h, step=stage==0?2:1;
 Motion m(w,h);
 if(stage<2){
  Motion c=align(a.shrink(),b.shrink(),stage+1);
  for(int y=6;y<h-6;y+=step)for(int x=6;x<w-6;x+=step)m.at(x,y)=c.at(x/2,y/2)*2;
 }
 for(int pass=0;pass<2;pass++){
 for(int yy=6;yy<h-6;yy+=step)for(int xx=6;xx<w-6;xx+=step){
   int x=pass?(w-1-xx)-((w-1)%step):xx,y=pass?(h-1-yy)-((h-1)%step):yy,sgn=pass?step:-step;
   V flow=m.at(x,y);float best=1e30;
   auto eval=[&](int u,int v){
     if(x+u<5||y+v<5||x+u>=w-5||y+v>=h-5)return;
     float cost=0;
     auto p=a.z.data()+y*w+x,q=b.z.data()+(y+v)*w+x+u;
     for(int j=-3*w;j<=3*w;j+=w){
      for(int i=-3;i<=3;i++)cost+=abs(p[j+i]-q[j+i]);
      if(cost>=best)return;
     }
     cost+=.16f*(abs(u)+abs(v));
     if(cost<best){best=cost;flow={float(u),float(v)};}
   };
   V p=m.at(x,y),q=m.at(x+sgn,y),r=m.at(x,y+sgn);
   eval(0,0);eval(p.x,p.y);eval(q.x,q.y);eval(r.x,r.y);
   int rad=stage==2&&!pass?8:(pass?1:2);
   int dx=rad==8?0:flow.x,dy=rad==8?0:flow.y;
   for(int j=-rad;j<=rad;j++)for(int i=-rad;i<=rad;i++)eval(dx+i,dy+j);
   m.at(x,y)=flow;
 }}
 if(stage)return m;
 // Symmetric gradients reduce interpolation bias.
 for(int y=6;y<h-6;y+=2)for(int x=6;x<w-6;x+=2){
   V uv=m.at(x,y);
   for(int it=0;it<5;it++){
    if(x+uv.x<5||y+uv.y<5||x+uv.x>=w-6||y+uv.y>=h-6)break;
    float aa=100,bb=100,ab=0,ad=0,bd=0;
    for(int dy=-3;dy<=3;dy++)for(int dx=-3;dx<=3;dx++){
     int i=x+dx,j=y+dy;float u=i+uv.x,v=j+uv.y;
     float delta=a.z[j*w+i]-b.sample(u,v);
     float gradx=.25f*(a.z[j*w+i+1]-a.z[j*w+i-1]+b.sample(u+1,v)-b.sample(u-1,v));
     float grady=.25f*(a.z[(j+1)*w+i]-a.z[(j-1)*w+i]+b.sample(u,v+1)-b.sample(u,v-1));
     float s=1.f/((1+.15f*(dx*dx+dy*dy))*(1+.003f*delta*delta));
     aa+=s*gradx*gradx;bb+=s*grady*grady;ab+=s*gradx*grady;ad+=s*delta*gradx;bd+=s*delta*grady;
    }
    V move=V{ad*bb-bd*ab,bd*aa-ad*ab}*(.87f/(aa*bb-ab*ab));
    uv=uv+move*(1.f/max(1.f,sqrt(move.mag())*1.8f));
    if(move.mag()<.0003f)break;
   }
   m.at(x,y)=uv;
 }
 for(int y=8;y<h-8;y++)for(int x=8;x<w-8;x++)if((x|y)&1){
    int u=x&~1,v=y&~1;V a=m.at(u,v),b=m.at(u+2,v),c=m.at(u,v+2),d=m.at(u+2,v+2);
    V f=(x&1)?(a+b)*.5f:a;V g=(x&1)?(c+d)*.5f:c;m.at(x,y)=(y&1)?(f+g)*.5f:f;
 }
 return m;
}
struct Sample{int p;float val,weight;array<float,4> basis;};
static vector<Sample> sampleList(const F&from,const F&to,int dt){
 int w=from.w,h=from.h;
 Motion m(w,h);if(dt)m=align(from,to);
 vector<Sample> result;
 result.reserve(w*h);
 for(int y=12;y<h-12;y++)for(int x=12;x<w-12;x++){
  V d=m.at(x,y);
  float u=x+d.x,v=y+d.y;
  if(u<4||v<4||u>w-5||v>h-5)continue;
  float wt=2.15f;
  if(dt){
   float error=0;
   for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
    float diff=from.z[(y+j)*w+x+i]-to.sample(u+i,v+j);
    error+=min(abs(diff),36.f);
   }
   float dif=from.z[y*w+x]-to.sample(u,v);
   float var=(m.at(x+1,y)-m.at(x-1,y)).mag()+(m.at(x,y+1)-m.at(x,y-1)).mag();
   wt=1.f/((1+abs(dt)*.095f)*(1+error*error/56000.f)*(1+dif*dif/410.f)*(1+var*.58f));
   if(wt<.055f)continue;
  }
  float a=u*2+.5f,b=v*2+.5f;int i=a,j=b;a-=i;b-=j;
  result.push_back({j*2*w+i,from.z[y*w+x],wt,{(1-a)*(1-b),a*(1-b),(1-a)*b,a*b}});
 }
 return result;
}
F blur(const F&f,float sigma){
 F tmp=f,r=f;float kernel[7],sum=0;
 for(int i=-3;i<=3;i++)sum+=kernel[i+3]=exp(-.5f*i*i/(sigma*sigma));
 for(auto &b:kernel)b/=sum;
 for(int j=0;j<f.h;j++)for(int i=3;i<f.w-3;i++){
    int id=j*f.w+i;float a=0;
    for(int k=-3;k<=3;k++)a+=f.z[id+k]*kernel[k+3];
    tmp.z[id]=a;
 }
 for(int j=3;j<f.h-3;j++)for(int i=0;i<f.w;i++){
    int id=j*f.w+i;float a=0;
    for(int k=-3;k<=3;k++)a+=tmp.z[id+k*f.w]*kernel[k+3];
    r.z[id]=a;
 }
 return r;
}
F up(const F&f){
 F r(2*f.w,2*f.h);
 for(int j=1;j<r.h-1;j++)for(int i=1;i<r.w-1;i++)r.at(i,j)=f.sample((i-.5f)*.5f,(j-.5f)*.5f);
 return r;
}
int main(int argc,char**argv){
 int sz=atoi(argv[1]),ht=argc>4?atoi(argv[4]):2*sz,w=sz+96,h=ht+96,W=w*2,H=h*2;
 float psf=argc>2?atof(argv[2]):1.10f;
 int iterations=argc>3?atoi(argv[3]):7;
 vector<F> frame(9,F(w,h)),channels(3,F(w,h));
 vector<unsigned char> raw(w*h*3);
 for(int t=0;t<9;t++){
   if(fread(raw.data(),1,raw.size(),stdin)!=raw.size())return 2;
   for(int i=0;i<w*h;i++){
     auto p=raw.data()+i*3;
     frame[t].z[i]=.299f*p[0]+.587f*p[1]+.114f*p[2];
     if(t==4)for(int k=0;k<3;k++)channels[k].z[i]=p[k];
   }
 }
 vector<future<vector<Sample>>> work;
 for(int t=0;t<9;t++)work.push_back(async(launch::async,[&,t]{return sampleList(frame[t],frame[4],t-4);}));
 vector<vector<Sample>> samples;
 for(auto& item:work)samples.push_back(item.get());
 F base=up(frame[4]),out=base;
 const int offsets[]={0,1,W,W+1};
 F accum(W,H),weight(W,H);
 for(auto &list:samples)for(const auto& s:list)for(int k=0;k<4;k++)weight.z[s.p+offsets[k]]+=s.weight*s.basis[k];
 F norm=blur(weight,psf);
 for(int y=0;y<iterations;y++){
   F test=blur(out,psf);
   fill(accum.z.begin(),accum.z.end(),0.f);
   for(auto& list:samples)for(const auto&s:list){
    float error=s.val;for(int k=0;k<4;k++)error-=test.z[s.p+offsets[k]]*s.basis[k];
    error*=s.weight;
    for(int k=0;k<4;k++)accum.z[s.p+offsets[k]]+=error*s.basis[k];
   }
   auto step=blur(accum,psf);
   for(int i=0;i<W*H;i++){
      float a=out.z[i]-base.z[i];
      out.z[i]+=1.42f*step.z[i]/max(.25f,norm.z[i])-.033f*a;
   }
 }
 vector<unsigned char> buf(sz*2*ht*2*3);
 for(int k=0;k<3;k++){
  F rgb=up(channels[k]);
  for(int j=0;j<2*ht;j++)for(int i=0;i<2*sz;i++){
    int p=(j+96)*W+i+96;
    float delta=out.z[p]-base.z[p],lo=255,hi=0;
    for(int r=-2;r<=2;r++)for(int c=-2;c<=2;c++){
      float s=base.z[p+r*W+c];lo=min(lo,s);hi=max(hi,s);
    }
    float margin=4.f+.12f*(hi-lo);
    delta=clamp(delta,lo-margin-base.z[p],hi+margin-base.z[p]);
    buf[(j*2*sz+i)*3+k]=round(clamp(rgb.z[p]+delta,0.f,255.f));
  }
 }
 fwrite(buf.data(),1,buf.size(),stdout);
}
