"""Filter pose tracks, blend short occlusions, and package compact court-space frames."""
from pathlib import Path
import json,sys,numpy as np
import geometry as g
from scipy.ndimage import median_filter,gaussian_filter1d
name=sys.argv[1]
long=name=='long'
if long:g.load_long()
root=Path('/tmp/astra-3d')
N=700 if long else 250
a=np.load(root/f'{name}track.npz')
s=a['skeleton'];strength=a['strength']
ball=g.court(json.loads((g.D/('longball.json' if long else 'ball.json')).read_text()))
def smooth(x,k):return gaussian_filter1d(x,k,axis=0,mode='nearest')
def unit(x,fallback=None):
 n=np.linalg.norm(x,axis=-1,keepdims=True)
 if fallback is not None:x=np.where(n<.04,fallback,x)
 return x/np.maximum(.0001,np.linalg.norm(x,axis=-1,keepdims=True))
def fit(j):
 raw=s[:,j].copy()
 frames=np.flatnonzero(strength[:,j])
 pts=np.stack([np.interp(np.arange(N),frames,z[frames]) for z in raw.reshape(N,-1).T],axis=1).reshape(raw.shape)
 if not long:
  # Initial positions measured separately where distant players are occluded.
  first={0:[-2.02,17.8],1:[1.28,18.93],2:[2.20,21.82],3:[-6.06,19.69],4:[-5.6,7.2]}
  if j in first and frames[0]>0:
   delta=first[j]-pts[0,[5,6,11,12]].mean(0)[[0,2]]
   pts[:frames[0],:,:][:,:,[0,2]]+=np.linspace(1,0,frames[0],endpoint=False)[:,None,None]*delta[None,None,:]
  if j==3:
   for n in range(min(108,N)):
    if strength[n,j]:continue
    p=pts[n,[5,6,11,12]].mean(0);diff=ball[n,[0,2]]-p[[0,2]]
    if np.linalg.norm(diff)>.68:pts[n,:,[0,2]]+=(diff*(1-.68/np.linalg.norm(diff)))[:,None]
 # Odd reflection preserves a running athlete's velocity at the clip edges.
 padded=np.pad(pts,((8,8),(0,0),(0,0)),mode='reflect',reflect_type='odd')
 pts=smooth(median_filter(padded,size=(3,1,1),mode='nearest'),1.55 if long else 1.27)[8:-8]
 hips=(pts[:,11]+pts[:,12])*.5;shoulders=(pts[:,5]+pts[:,6])*.5
 up=unit(shoulders-hips)
 height=np.clip(np.median(np.linalg.norm(shoulders-hips,axis=-1)),.52,.64)
 shoulders=hips+height*up
 left=unit(smooth(pts[:,5]-pts[:,6]+.5*(pts[:,11]-pts[:,12]),1.15))
 forward=unit(np.cross(left,up));left=unit(np.cross(up,forward))
 for i in [0,1]:
  side=1-2*i
  pts[:,5+i]=shoulders+side*.21*left
  pts[:,11+i]=hips+side*.104*unit(pts[:,11]-pts[:,12],left)
  for src,dest,l in [(5,7,.323),(7,9,.292),(11,13,.455),(13,15,.446)]:
   vec=pts[:,dest+i]-pts[:,src+i]
   length=np.clip(np.linalg.norm(vec,axis=-1,keepdims=True),l*.84,l*1.16)
   pts[:,dest+i]=pts[:,src+i]+unit(vec,-up)*length
  pts[:,15+i,1]=np.maximum(pts[:,15+i,1],.108)
 # COCO places the ankle joint above the sole. Preserve the aerial phase of jumps.
 ankle=pts[:,15:17,1]
 lower=ankle.min(1)
 bias=np.clip(np.median(lower)-.108,.025,.08)
 grounded=1-np.clip((lower-.245)/.11,0,1)
 shift=np.minimum(lower-.108,bias+.028)*grounded
 pts[:,13:15,1]-=shift[:,None]*.44
 ankle[:]=np.maximum(.108,ankle-shift[:,None]-.02)
 ear=(pts[:,3]+pts[:,4])*.5
 axis=unit(smooth(pts[:,3]-pts[:,4],1.45),left)
 axis=unit(axis+.28*left)
 ear=shoulders+unit(ear-shoulders,up)*.236
 pts[:,3]=ear+.075*axis;pts[:,4]=ear-.075*axis
 return pts
p=np.stack([fit(j) for j in range(10)],axis=1)
assert np.isfinite(p).all() and ball.shape==(N,3)
print('max movement, m/frame',np.linalg.norm(np.diff(p[:,:,11],axis=0),axis=-1).max())
# Preserve sampled camera support separately from interpolated poses.
support=median_filter(strength,size=(5,1),mode='nearest')
if long:
 support[1:698:2]=np.minimum(strength[0:698:2],strength[2:700:2])
 support[::2]=strength[::2];support[-1]=strength[-1]
result=dict(name=name,frames=N,numbers=a['roster'].tolist(),ball=ball.round(4).tolist(),pose=np.rint(p*1000).astype(int).tolist(),support=support.astype(int).tolist())
(g.D/f'{name}-replay.json').write_text(json.dumps(result,separators=(',',':')))
