from pathlib import Path
import ctypes as ct,time,sys
from concurrent.futures import ThreadPoolExecutor
import cv2 as cv,numpy as np
base=Path('/tmp/world')
officials='--officials' in sys.argv
root=base/'officials' if officials else base
rows,cols=(1,3) if officials else (2,5)
count=rows*cols
out=root/'hulls'
out.mkdir(exist_ok=True)
lib=ct.CDLL(str(base/'carve.dylib'))
lib.hull.argtypes=[ct.c_int]+[ct.c_void_p]*8
lib.hull.restype=ct.c_int
def read(f,shape):return np.fromfile(root/(f+'.f32'),'f').reshape(shape)
a=read('centers',(700,count,3));b=read('ball',(700,count,3));p=read('pose',(700,count,17,3));cams=read('cams',(12,3))
proj=np.ascontiguousarray(np.stack([read(f'v{i}/local',(700,count,3,3)) for i in range(0,36,3)],axis=2))
cv.setNumThreads(1)
def frame(n):
 start=time.time();result=bytearray()
 rgb=np.empty((count,12,256,192,3),np.uint8)
 mask=np.empty((count,12,256,192),np.uint8)
 for j in range(12):
  d=root/f'v{3*j}'
  rgb[:,j]=cv.imread(str(d/f'{n}.jpg')).reshape(rows,256,cols,192,3).transpose(0,2,1,3,4).reshape(count,256,192,3)
  mask[:,j]=cv.imread(str(d/f'm{n}.jpg'),0).reshape(rows,256,cols,192).transpose(0,2,1,3).reshape(count,256,192)
 buf=np.empty(1000000,np.uint8)
 counts=[]
 for k in range(count):
  size=lib.hull(k+10 if officials else k,*[arg.ctypes.data for arg in [p[n,k],a[n,k],b[n,k],cams,proj[n,k],rgb[k],mask[k],buf]])
  counts.append(int(buf[0])+int(buf[1])*256)
  result.extend(a[n,k].tobytes()); result.extend(buf[:size].tobytes())
 (out/f'{n}.bin').write_bytes(result)
 return n,counts,round(time.time()-start,3)
if __name__=='__main__':
 start=time.time()
 ids=[int(x) for x in sys.argv[1:] if x!='--officials'] or list(range(700))
 with ThreadPoolExecutor(max_workers=6) as pool:
  for n,c,t in pool.map(frame,ids):
   if n%25==0 or len(ids)<30: print(n,c,t,round(time.time()-start,3),flush=True)
