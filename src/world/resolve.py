"""Fuse 12 native-resolution views. Build a depth-tested, indexed texture atlas."""
from pathlib import Path
import ctypes as ct, sys, time, base64
from concurrent.futures import ThreadPoolExecutor
from detail import work,base,tracks,cams,W,H,cx,cy,np,cv

lib=ct.CDLL(str(base/'detail.dylib'))
lib.hull.argtypes=[ct.c_int]+[ct.c_void_p]*10
lib.hull.restype=ct.c_int
centers=tracks('centers',(3,))
poses=tracks('pose',(17,3))
ball=tracks('ball',(3,))
stations=np.fromfile(base/'cams.f32','f').reshape(12,3)
maps=np.ascontiguousarray(np.stack([np.fromfile(work/f'v{i}/local.f32','f').reshape(700,13,3,3) for i in cams],axis=2))
out=Path(__file__).resolve().parent/'frames-hq'
out.mkdir(exist_ok=True)
def encode(a):return base64.b64encode(a).decode('ascii')
def frame(n):
 buf=np.empty(1000000,np.uint8)
 rgb=np.empty((13,12,H,W,3),np.uint8)
 masks=np.empty((13,12,H,W),np.uint8)
 for j,i in enumerate(cams):
  src=work/f'v{i}'
  rgb[:,j]=cv.imread(str(src/f'{n}.jpg')).reshape(H,13,W,3).transpose(1,0,2,3)
  masks[:,j]=cv.imread(str(src/f'm{n}.jpg'),0).reshape(H,13,W).transpose(1,0,2)
 mesh=bytearray()
 count=[]
 world=poses[n]+centers[n,:,None,:]
 matte=np.empty((12,H,W),np.uint8)
 atlas=np.full((10*H,16*W,3),86,np.uint8)
 for k in range(13):
  others=np.ascontiguousarray(world-centers[n,k])
  size=lib.hull(k,*[arg.ctypes.data for arg in (poses[n,k],centers[n,k],ball[n,k],stations,maps[n,k],rgb[k],masks[k],buf,others,matte)])
  cnt=int(buf[0])+int(buf[1])*256
  assert 1000<cnt<30000,(n,k,cnt)
  count.append(cnt)
  mesh.extend(centers[n,k].tobytes());mesh.extend(buf[:size].tobytes())
  for j in range(12):
   y,x=divmod(k*12+j,16)
   crop=atlas[y*H:(y+1)*H,x*W:(x+1)*W]
   # Mask only at JPEG block boundaries, so the blank border cannot
   # bleed into a player during encoding.
   valid=cv.dilate(matte[j],np.ones((9,9),np.uint8))
   valid=cv.resize(valid,(W//8,H//8),interpolation=cv.INTER_AREA)
   valid=cv.resize(valid,(W,H),interpolation=cv.INTER_NEAREST)
   source=rgb[k,j]
   blur=cv.GaussianBlur(source,(5,5),1.17)
   # Recover local contrast lost through video compression and reprojection.
   cv.copyTo(cv.addWeighted(source,1.52,blur,-.52,0),valid,crop)
 jpg=cv.imencode('.jpg',atlas,[cv.IMWRITE_JPEG_QUALITY,91])[1]
 text=f'astraFrame({n},"{encode(mesh)}","{encode(maps[n])}","{encode(jpg)}")'
 temp=out/f'{n}.tmp'
 temp.write_text(text)
 temp.replace(out/f'{n}.js')
 return n,len(text),min(count),max(count)
if __name__=='__main__':
 start=time.time()
 ids=list(map(int,sys.argv[1:])) or list(range(700))
 with ThreadPoolExecutor(max_workers=5) as pool:
  for result in pool.map(frame,ids):
   if result[0]%25==0 or len(ids)<50:print(result, round(time.time()-start,1),flush=True)
