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
  if(c.enabled&&q&&occ<.65f&&sd>-.9f&&a>-.30f)visible|=1<<j;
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
  if(label==1)return {202,202,212};
  if(label==4)return {184,72,44};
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
