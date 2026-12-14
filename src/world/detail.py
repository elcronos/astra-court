"""Re-sample each calibrated source at replay resolution directly from 4K."""
import sys, time
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import cv2 as cv
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parent.parent/'depth'))
import geometry as g

g.load_long()
cv.setNumThreads(1)
base=Path('/tmp/world')
work=Path('/tmp/worldhd')
work.mkdir(exist_ok=True)
def tracks(name,shape):
 return np.concatenate([np.fromfile(p/(name+'.f32'),'f').reshape(700,-1,*shape) for p in [base,base/'officials']],axis=1)
a=tracks('centers',(3,))
pose=tracks('pose',(17,3))
cams=np.arange(0,36,3)
W,H=160,384
cx,cy=80,168
scale=136.
def calibrate(i):
 u=g.pin(i,a.reshape(-1,3)).reshape(700,13,2)
 center=g.court(g.C[i])
 forward=g.R[i,2]@np.linalg.inv(g.M)
 z=(a-center)@forward
 d=forward[None,None,:]/z[:,:,None]
 j=np.stack([(g.pin(i,(a+t).reshape(-1,3))-g.pin(i,(a-t).reshape(-1,3))).reshape(700,13,2)/.02 for t in np.eye(3)*.01],axis=-1)
 fac=np.linalg.norm(j[:,:,0,:],axis=-1)/scale
 mat=np.concatenate([j/fac[:,:,None,None],d[:,:,None,:]],axis=2).astype('f')
 return u,fac,mat

def process(i):
 d=work/f'v{i}';d.mkdir(exist_ok=True)
 uv,ratio,mats=calibrate(i)
 mats.tofile(d/'local.f32')
 if (d/'699.jpg').exists():return
 v=cv.VideoCapture(f'/tmp/long-inspect/view_{i:03}.mp4',cv.CAP_FFMPEG,[cv.CAP_PROP_N_THREADS,3])
 bg=cv.imread(str(base/f'v{i}/ref.png'))
 # The reference background is a 2:1 area sample. Its first texel centre
 # corresponds to original coordinate .5, not zero.
 for n in range(700):
  ok,im=v.read()
  assert ok
  img=np.empty((H,W*13,3),np.uint8)
  mask=np.empty((H,W*13),np.uint8)
  for k in range(13):
   r=ratio[n,k];x,y=uv[n,k]-np.array([cx,cy])*r
   M=np.float32([[r,0,x],[0,r,y]])
   image=cv.warpAffine(im,M,(W,H),flags=cv.WARP_INVERSE_MAP|cv.INTER_CUBIC)
   M*=.5;M[:,2]-=.25
   ref=cv.warpAffine(bg,M,(W,H),flags=cv.WARP_INVERSE_MAP|cv.INTER_LINEAR)
   diff=cv.absdiff(image,ref)
   b,gc,red=cv.split(diff)
   sl=np.s_[:,k*W:(k+1)*W]
   img[sl]=image
   mask[sl]=cv.GaussianBlur(cv.max(cv.max(b,gc),red),(5,5),1.08)
  cv.imwrite(str(d/f'{n}.jpg'),img,[cv.IMWRITE_JPEG_QUALITY,97,cv.IMWRITE_JPEG_SAMPLING_FACTOR,cv.IMWRITE_JPEG_SAMPLING_FACTOR_444])
  cv.imwrite(str(d/f'm{n}.jpg'),mask,[cv.IMWRITE_JPEG_QUALITY,93])
  if n in [0,195,699]:print(i,n,round(time.time()-start,1),flush=True)
 v.release()
if __name__=='__main__':
 start=time.time()
 with ThreadPoolExecutor(max_workers=5) as pool:list(pool.map(process,cams))
