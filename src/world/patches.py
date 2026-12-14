"""Collect rectified player observations and static background differences."""
from pathlib import Path
import json,sys,time,subprocess,numpy as np,cv2 as cv
from concurrent.futures import ThreadPoolExecutor
D=Path(__file__).resolve().parent
sys.path.insert(0,str(D.parent/'depth'))
import geometry as g
g.load_long()
cv.setNumThreads(1)
base=Path('/tmp/world')
officials='--officials' in sys.argv
cache=base/'officials' if officials else base
rows,cols=(1,3) if officials else (2,5)
count=rows*cols
cache.mkdir(exist_ok=True)
rec=json.loads((D.parent/'depth/long-replay.json').read_text())
p=np.array(rec['pose'],float)*.001
if officials:
 from scipy.ndimage import gaussian_filter1d,median_filter
 p=np.load('/tmp/officials/officials.npz')['poses']
 p=gaussian_filter1d(median_filter(p,(3,1,1,1)),1.12,axis=0)
 p[:,:,15:,1]=np.clip(p[:,:,15:,1],.105,.68)
 # Deflect rare low-support joints into the local tracking volume.
 c=p[:,:,[5,6,11,12]].mean(2,keepdims=True)
 p=np.clip(p,c-[.91,1.50,.91],c+[.91,1.18,.91])
a=p[:,:,[5,6,11,12]].mean(2)
a[:,:,1]=1.39
(a.astype('f')).tofile(cache/'centers.f32')
(p-a[:,:,None,:]).astype('f').tofile(cache/'pose.f32')
b=np.array(rec['ball'])
(b[:,None,:]-a).astype('f').tofile(cache/'ball.f32')
dims=np.array([192,256])
X,Y=dims
def cams(i):
 center=g.court(g.C[i])
 ca=np.linalg.inv(g.M)@np.array([1.,0.,0.])
 forward=g.R[i,2]@np.linalg.inv(g.M)
 z=(a-center)@forward
 u=g.pin(i,a.reshape(-1,3)).reshape(700,count,2)
 dd=np.stack([g.pin(i,(a+delta).reshape(-1,3)).reshape(700,count,2) for delta in np.eye(3)*.025],axis=-1)
 j=(dd-u[:,:,:,None])/.025
 # ratio to metres, 78px per metre.
 fac=np.linalg.norm(j[:,:,0,:],axis=-1)/78.
 j=j/fac[:,:,None,None]
 d=forward[None,None,:]/z[:,:,None]
 mat=np.concatenate([j,d[:,:,None,:]],axis=2)
 return u,fac,mat
t0=time.time()
def process(i):
 root=cache/f'v{i}'
 root.mkdir(exist_ok=True)
 u,fac,mat=cams(i)
 mat.astype('f').tofile(root/'local.f32')
 if (root/'699.jpg').exists():return
 source=f'/tmp/long-inspect/view_{i:03}.mp4'
 v=cv.VideoCapture(source,cv.CAP_FFMPEG,[cv.CAP_PROP_N_THREADS,3])
 assert v.isOpened()
 bgFile=base/f'v{i}'/'ref.png'
 if not bgFile.exists():
  bg=np.empty((12,1080,1920,3),np.uint8)
  for n in range(0,660):
   assert v.grab()
   if n%55==0:bg[n//55]=cv.resize(v.retrieve()[1],(1920,1080))
  gray=np.zeros((1080,1920,3),np.uint8)
  for yy in range(0,1080,90):gray[yy:yy+90]=np.median(bg[:,yy:yy+90],axis=0)
  cv.imwrite(str(bgFile),gray)
  del bg;v.release()
  v=cv.VideoCapture(source,cv.CAP_FFMPEG,[cv.CAP_PROP_N_THREADS,3])
 else:gray=cv.imread(str(bgFile))
 for n in range(700):
  ok,im=v.read()
  assert ok
  img=np.empty((Y*rows,X*cols,3),np.uint8)
  mask=np.empty((Y*rows,X*cols),np.uint8)
  for k in range(count):
   s=fac[n,k]
   x,y=u[n,k]-dims*.5*s
   M=np.float32([[s,0,x],[0,s,y]])
   part=cv.warpAffine(im,M,(X,Y),flags=cv.WARP_INVERSE_MAP|cv.INTER_LINEAR)
   back=cv.warpAffine(gray,M*.5,(X,Y),flags=cv.WARP_INVERSE_MAP|cv.INTER_LINEAR)
   rr,cc=divmod(k,cols)
   sl=np.s_[rr*Y:rr*Y+Y,cc*X:cc*X+X]
   img[sl]=part
   blue,green,red=cv.split(cv.absdiff(part,back))
   dif=cv.max(blue,cv.max(green,red))
   mask[sl]=cv.GaussianBlur(dif,(5,5),1.1)
  cv.imwrite(str(root/f'{n}.jpg'),img,[cv.IMWRITE_JPEG_QUALITY,93])
  cv.imwrite(str(root/f'm{n}.jpg'),mask,[cv.IMWRITE_JPEG_QUALITY,88])
  if n in (0,195,699):print(i,n,round(time.time()-t0,2),flush=True)
 v.release()
if __name__=='__main__':
 np.array([g.court(g.C[i]) for i in range(0,36,3)],'f').tofile(cache/'cams.f32')
 with ThreadPoolExecutor(6 if officials else 4) as ex:list(ex.map(process,[0,9,18,27,3,12,21,30,6,15,24,33]))
