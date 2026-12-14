"""Associate multiview skeletons over time and enforce plausible limb lengths."""
import numpy as np,sys,pickle,json
from scipy.optimize import linear_sum_assignment
from scipy.ndimage import gaussian_filter1d,median_filter
from pathlib import Path
from geometry import D
root=Path('/tmp/astra-3d')
name=sys.argv[1]
long=name=='long'
seq=pickle.load(open(root/f'{name}.pkl','rb'))
if long:
 N=700;anchor=0
 roster=[9,2,14,6,23,19,25,20,3,51]
 initial=np.array([[5.77,10.44],[2.09,2.82],[-1.41,1.50],[-3.43,17.77],[.81,14.34],[-1.43,19.36],[3.19,11.59],[-.97,13.31],[3.10,8.82],[-1.40,5.63]])
else:
 N=250;anchor=178
 roster=[44,50,3,1,6,20,9,10,13,3]
 initial=np.array([[-2,8.9],[4,8.6],[6.2,7.4],[-6.7,5.5],[6.6,2.2],[-1.9,6.7],[0,7.1],[3.5,5.3],[1.9,2.2],[-4.5,4.7]])
frames=np.array(sorted(seq))
skeleton=np.full((N,10,17,3),np.nan)
xyz=np.full((N,10,3),np.nan)
strength=np.zeros((N,10))
clrs=np.full((N,10),np.nan)
def associate(ns):
 loc=initial.copy();v=np.zeros_like(loc);last=np.full(10,anchor)
 for n in ns:
  obs=seq[n]
  m,c,num,p,w=map(np.array,zip(*obs))
  dt=np.abs(n-last)[:,None]
  pred=loc+v*np.minimum(dt,7)
  d=np.linalg.norm(pred[:,None]-m[None,:,[0,2]],axis=-1)
  # Team evidence from the median luminance of the detected jerseys.
  isWhite=np.clip((c-(94 if long else 66))/(39 if long else 25),0,1)
  penalty=np.where(np.arange(10)[:,None]<5,1-isWhite,isWhite)
  cost=d+.34*penalty+.13*(num<3)+.3*(abs(m[:,1]-1.32)>.48)
  invalid=(d>.3+.18*dt)|(abs(m[:,0])>(8.59 if long else 7.48))|(m[:,2]<-1.45)|(m[:,2]>29.45)
  cost[invalid]=9
  j,k=linear_sum_assignment(np.hstack((cost,np.tile(.44+.115*np.minimum(dt,12),(1,10)))))
  for a,b in zip(j,k):
   if b>=len(m):continue
   pos=m[b,[0,2]]
   if n!=anchor:v[a]=v[a]*.48+.52*(pos-loc[a])/dt[a]
   loc[a]=pos;last[a]=n
   skeleton[n,a]=p[b];xyz[n,a]=m[b]
   strength[n,a]=num[b];clrs[n,a]=c[b]
associate(frames[frames>=anchor])
if anchor:associate(frames[frames<=anchor][::-1])
for j in range(10):
 valid=np.where(strength[:,j]>0)[0]
 missing=np.diff(np.r_[-1,valid,N])
 print('W' if j<5 else 'B',roster[j],len(valid),'max gap',int(missing.max()-1),'frame',np.r_[-1,valid][np.argmax(missing)],'color',np.nanmedian(clrs[:,j]).round(1),'endpoints',xyz[valid[[0,-1]],j][:,[0,2]].round(1).flatten())
if 'diag' in sys.argv:
 for n in frames[::10]:
  print(n,' '.join(' %2d,%2d/%3d'%(m[0],m[2],c) if np.isfinite(m[0]) else '    ---   ' for m,c in zip(xyz[n],clrs[n])))
np.savez(root/f'{name}track.npz',skeleton=skeleton,xyz=xyz,strength=strength,roster=roster)
