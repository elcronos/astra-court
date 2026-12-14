"""Foreground probability regularization, restricted to calibrated instance masks."""
import numpy as np, cv2 as cv
from functools import lru_cache
# Out-of-sight or ambiguous targets behind rim hardware and other players.
skip={(170,2):{27,30,33},(170,3):{12,15,18,24},(170,5):{18,21},(170,6):{24},(170,7):{18,30},(170,8):{21},(170,9):{15,33},(475,1):{0,27},(475,7):{21},(475,9):{9}}
@lru_cache(maxsize=2)
def crop(n):
 return np.memmap(f'{n}.ordered','uint8','r',shape=(9,12,384,160,3))
def guided(rgb,alpha):
 # Local colour-guided linear regression, regularised for compression noise.
 def box(x):
  return cv.boxFilter(x,-1,(9,9))
 mean=box(alpha)
 cov=np.zeros_like(alpha)
 sums=np.zeros_like(alpha)
 for i in range(3):
  x=rgb[:,:,i].astype('f')
  mu=box(x)
  v=box(x*x)-mu*mu
  c=box(x*alpha)-mu*mean
  a=c/(v+160)
  e=(x*box(a)-box(a*mu))
  w=c*a
  cov+=e*w
  sums+=w
 return mean+cov/(sums+.003)
def refine(n,k,i,m,prior,j):
 if i*3 in skip.get((n,k),{}):return np.zeros_like(m)
 m=m.astype('f')
 # Tiny isolated regions rarely correspond to the tracked player. Keep
 # shoe and hand components when consistent with projection or large.
 nlabels,labels,stats,_=cv.connectedComponentsWithStats((m>.38).astype('uint8'))
 area=stats[:,cv.CC_STAT_AREA]
 dist=cv.distanceTransform((prior==0).astype('uint8'),cv.DIST_L2,3)
 nearby=np.bincount(labels.ravel(),(dist<12).ravel(),minlength=nlabels)
 reject=(area<36)|((area<225)&(nearby<.18*area))
 reject[0]=False
 m[reject[labels]]=0
 # Suppress small extensions far from the calibrated pose, preserving feet.
 if n==170:
  r=np.full_like(dist,16)
  for q in (j[9],j[10],j[15],j[16]):
   cv.circle(r,q,40,33,-1)
  m*=np.clip((r+10.-dist)/10,0,1)
 # Hand-reviewed exclusions for nearby bright signage, stray white cloth,
 # and ball beneath the defender, preserving the target side of the boundary.
 region=(n,k,3*i)
 if region==(170,3,3):
  m[235:310,92:]=0
  m[118:169,:42]=0
 if region==(170,4,9): m[115:177,:40]=0
 if region==(170,6,12): cv.fillPoly(m,[np.array([[74,51],[75,119],[89,129],[100,154],[158,151],[158,40]])],0)
 if region==(170,7,33): m[347:,:119]=0
 if region==(170,8,24): m[:154]=0
 if region==(475,2,30): m[153:176,:42]=0
 if region==(475,4,9): m[105:147,:57]=0
 if region==(475,4,12): m[:134,117:]=0
 if region==(475,7,12): m[120:140,:54]=0
 if region==(475,7,24):
  m[:92]=0
  m[86:120,:75]=0
 # Downweight unsupported tails of single-model detections.
 m[cv.dilate((m>.40).astype('uint8'), np.ones((11,11),'uint8'))==0]=0
 rgb=crop(n)[k-1,i]
 z=guided(rgb,m)
 z=np.clip(.77*z+.23*m,0,1)
 z=cv.GaussianBlur(z,(3,3),.53)
 return np.clip((z-.505)*1.43+.50,0,1)
