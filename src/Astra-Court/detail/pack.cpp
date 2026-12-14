#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <iostream>
#include <vector>
#include <turbojpeg.h>
#include <webp/encode.h>

using U=unsigned char;
constexpr int W=160,H=384,Q=W*H,aw=16*W,ah=10*H;
struct Item{float x,y,z;float dot(const Item &p)const{return p.x*x+p.y*y+p.z*z;}};
struct Lens{Item a,b,c;};
static int readU16(const U*p){return p[0]+256*p[1];}

int main(int argc,char**argv){
  const int tile=std::atoi(argv[1]),high=tile*12/5,pixels=tile*high,cols=15;
  const int quality=std::atoi(argv[2]),method=std::atoi(argv[3]);
  const int nx=cols*tile,ny=8*high;
  uint32_t lens[2];
  if(!std::cin.read((char*)lens,sizeof(lens)))return 1;
  Lens projections[120];
  if(!std::cin.read((char*)projections,sizeof(projections)))return 1;
  std::vector<U> bytes(lens[0]),jpg(lens[1]);
  if(!std::cin.read((char*)bytes.data(),bytes.size())||!std::cin.read((char*)jpg.data(),jpg.size()))return 1;
  // Keep the sharpened, foreground-extended photo samples from the existing
  // HQ reconstruction. Only pixels supported by a visible vertex survive.
  tjhandle reader=tjInitDecompress();
  std::vector<U> rgb(aw*ah*3),rgba(nx*ny*4);
  if(!reader||tjDecompress2(reader,jpg.data(),jpg.size(),rgb.data(),aw,aw*3,ah,TJPF_RGB,TJFLAG_FASTDCT)!=0)return 2;
  tjDestroy(reader);
  std::vector<U> valid(12*Q);
  constexpr int bw=W/8,bh=H/8,span=bw*bh;
  std::vector<int> agreement(12*span);
  const U *p=bytes.data();
  for(int k=0;k<10;k++){
    std::fill(valid.begin(),valid.end(),0);
    std::fill(agreement.begin(),agreement.end(),0);
    int n=readU16(p+12);p+=14;
    int cell=0;
    for(int j=0;j<n;j++){
      int s=0;
      while(*p&128){cell+=(*p++&127)<<s;s+=7;}
      cell+=(*p++)<<s;
      int sub=readU16(p),bits=readU16(p+4),color=readU16(p+2);p+=6;
      Item pos{(cell%128-64+((sub>>4)&15)/15.f)*.0195f,
               (cell/128%160-73+((sub>>8)&15)/15.f)*.0195f,
               (cell/20480-64+(sub>>12)/15.f)*.0195f};
      while(bits){
        int c=__builtin_ctz(bits);
        bits&=bits-1;
        auto&m=projections[k*12+c];
        float z=1.f/(1+m.c.dot(pos));
        int x=int(80.5f+z*m.a.dot(pos)),y=int(168.5f+z*m.b.dot(pos));
        if(x<2||x>=W-2||y<2||y>=H-2)continue;
        // Reject broad occluders by comparing projected samples with the
        // robust multiview colour estimate. A single outlier is insufficient:
        // lettering and high-contrast uniform edges must remain visible.
        const int t=k*12+c;
        const U* px=&rgb[3*(t%16*W+x+(t/16*H+y)*aw)];
        int dr=px[0]-((color>>11)*8+4),dg=px[1]-(((color>>5)&63)*4+2),db=px[2]-((color&31)*8+4);
        int vote=dr*dr+dg*dg+db*db>132*132?1:-2;
        int center=c*span+x/8+(y/8)*bw;
        for(int j=-1;j<=1;j++)if(unsigned(y/8+j)<bh)
          for(int i=-1;i<=1;i++)if(unsigned(x/8+i)<bw)
            agreement[center+i+j*bw]+=vote;
        U *u=&valid[c*Q+x+y*W];
        for(int i=-2;i<=2;i++)std::memset(u+i*W-2,255,5);
      }
    }
    for(int c=0;c<12;c++){
      int t=k*12+c;
      const U* photo=&rgb[3*(t%16*W+t/16*H*aw)];
      const U* support=&valid[c*Q];
      U* dst=&rgba[4*(t%cols*tile+t/cols*high*nx)];
      for(int y=0;y<high;y++)for(int x=0;x<tile;x++){
        float u=(x+.5f)*W/tile-.5f,v=(y+.5f)*H/high-.5f;
        int ix=int(u),iy=int(v);
        int q=int(v+.5f)*W+int(u+.5f);
        if(!support[q]||ix<1||iy<1||ix>=W-2||iy>=H-2)continue;
        if(agreement[c*span+ix/8+(iy/8)*bw]>5)continue;
        U* dstpx=dst+4*(y*nx+x);
        float dx=u-ix,dy=v-iy;
        const U* src=photo+3*(ix+iy*aw);
        for(int a=0;a<3;a++)dstpx[a]=U(.5f+(1-dy)*((1-dx)*src[a]+dx*src[a+3])+dy*((1-dx)*src[a+3*aw]+dx*src[a+3*aw+3]));
        dstpx[3]=255;
      }
    }
  }
  WebPConfig cfg;
  WebPPicture pic;
  WebPMemoryWriter writer;
  if(!WebPConfigInit(&cfg)||!WebPPictureInit(&pic))return 3;
  cfg.quality=quality;cfg.method=method;
  cfg.alpha_filtering=0;
  if(!WebPValidateConfig(&cfg))return 3;
  WebPMemoryWriterInit(&writer);
  pic.width=nx;pic.height=ny;pic.writer=WebPMemoryWrite;pic.custom_ptr=&writer;
  if(!WebPPictureImportRGBA(&pic,rgba.data(),nx*4)||!WebPEncode(&cfg,&pic))return 4;
  std::cout.write((const char*)writer.mem,writer.size);
  WebPPictureFree(&pic);
  WebPMemoryWriterClear(&writer);
}
