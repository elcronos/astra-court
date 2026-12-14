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
  float priorWeight=(label==1?.12f:label==0?.085f:.07f);
  priorWeight*=bias;
  float limit=label==4?.215f:label==2?.155f:label==1?.116f:.135f;
  score=d+priorWeight*clamp(prior,-.095f,.058f)-.0023f;
  score=min(score,prior+limit);
 }
 score=min(score,p.y+1.3895f);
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
