"""Reproject the four Long360 stands onto a measured stepped bowl."""
from pathlib import Path
import sys
import numpy as np
import cv2 as cv
from functools import lru_cache

D=Path(__file__).resolve().parent
sys.path.insert(0,str(D.parent/'depth'))
import geometry as g
g.load_long()
scratch=Path('/tmp/worldgallery')
scratch.mkdir(parents=True,exist_ok=True)
src=Path('/tmp/long-inspect')
cv.setNumThreads(3)
# Each distance is measured outward from a painted court boundary.
# Profiles approximated from triangulated static features across neighboring cameras.
PROFILES=[
 [[1.5,0],[2.1,.5],[3.28,1.1],[6.6,.97],[7.1,.96],[13,3.04],[17.5,4.29],[19,4.93]],
 [[2.045,0],[2.16,1.06],[3.45,1.26],[5.95,.94],[7.48,1.14],[13,3.04],[17.5,4.29],[19,4.93]],
 [[1.99,0],[2.21,.96],[3.28,1.1],[5.65,1.18],[10.2,1.53],[14,2.97],[17.5,3.96],[19,4.43]],
]
def shape(side,u,v):
 prof=np.array(PROFILES[min(side,2)])
 d=np.interp(v, np.r_[0,np.linalg.norm(np.diff(prof,axis=0),axis=1).cumsum()]/np.linalg.norm(np.diff(prof,axis=0),axis=1).sum(), prof[:,0])
 y=np.interp(d,prof[:,0],prof[:,1])
 # Join adjacent terraces with a common corner profile.
 corner=np.clip((abs(2*u-1)-.7)/.3,0,1)
 d+=corner*np.maximum(0,(1-d/6))*(2.-prof[0,0])/(1-prof[0,0]/6)
 y+=(np.interp(d,[2,3,7,11,17.5,19],[0,1.07,1,2.1,4.29,4.93])-y)*corner
 if side<2:
  x=(7.5+d)*(1-2*side)
  z=(2*u-1)*(14+d)
 else:
  x=(2*u-1)*(7.5+d)
  z=(14+d)*(5-2*side)
  y*=np.maximum(np.clip((abs(x)-.95)/.4,0,1),np.clip((d-5.4)/1.4,0,1))
 return np.stack((x,y,14+z),axis=-1)

@lru_cache(8)
def read(i,n=0):
 f=scratch/f'{i}_{n}.png'
 if f.exists():return cv.imread(str(f))
 cap=cv.VideoCapture(str(src/f'view_{i:03}.mp4'))
 if n:cap.set(1,n)
 ok,im=cap.read()
 assert ok
 cap.release()
 cv.imwrite(str(f),im,[cv.IMWRITE_PNG_COMPRESSION,1])
 return im

def sample(side,i,w,h,n=0):
 # Sample lens coordinates on a grid, then upsample the smooth displacement.
 u,v=np.meshgrid(np.linspace(0,1,513),np.linspace(1,0,321))
 points=shape(side,u,v)
 xy=g.pin(i,points.reshape(-1,3)).reshape(*u.shape,2).astype(np.float32)
 uv=np.stack(np.meshgrid(np.linspace(0,512,w,dtype=np.float32),np.linspace(0,320,h,dtype=np.float32)),axis=-1)
 m=cv.remap(xy,uv,None,cv.INTER_LINEAR,borderMode=cv.BORDER_REPLICATE)
 img=read(i,n)
 return cv.remap(img,m,None,cv.INTER_LINEAR,borderMode=cv.BORDER_REPLICATE),m

def bake(side,w,h):
    # Seams pass through the empty aisles, around the hardware of each hoop.
    x=np.linspace(0,1200,w,dtype=np.float32)[None,:]
    y=np.linspace(0,284,h,dtype=np.float32)[:,None]
    def seam(points,angle=14):
        pivot=np.interp(y[:,0],*np.array(points).T).astype(np.float32)[:,None]
        edge=np.clip(.5+(x-pivot)/angle,0,1)
        return (edge**2*(3-2*edge))[:,:,None]
    def tile(i):
        a,m=sample(side,i,w,h)
        return a.astype(np.float32)
    def merge(a,b,k):return a+(b-a)*k
    if side==0:
        t=merge(tile(15),tile(12),seam([(0,582),(130,584),(218,598),(284,598)],21))
    elif side==1:
        t=merge(tile(27),tile(30),seam([(0,188),(175,182),(230,147),(284,164)],18))
        t=merge(t,tile(33),seam([(0,773),(185,826),(249,806),(284,825)],25))
    elif side==2:
        a,b,c=tile(0),tile(3),tile(6)
        t=merge(a,b,seam([(0,228),(150,297),(185,333),(214,387),(264,421),(284,421)],23))
        t=merge(t,c,seam([(0,511),(107,491),(187,493),(225,506),(284,571)],20))
        t=merge(t,b,seam([(0,628),(171,636),(198,642),(252,690),(284,719)],17))
        t=merge(t,c,seam([(0,823),(148,814),(234,855),(284,989)],18))
    else:
        a,b,c,d=tile(27),tile(24),tile(21),tile(18)
        t=merge(a,b,seam([(0,146),(150,179),(202,182),(284,140)],17))
        t=merge(t,c,seam([(0,412),(150,428),(193,442),(230,449),(284,515)],21))
        t=merge(t,b,seam([(0,610),(125,601),(174,604),(229,646),(284,672)],16))
        t=merge(t,c,seam([(0,800),(161,810),(227,828),(284,755)],23))
        t=merge(t,d,seam([(0,1020),(133,976),(190,946),(248,992),(284,1080)],23))
    # The horizontal walkway and bench tops are viewed at very shallow
    # angles by the opposing cameras. Prefer the elevated, nearer cameras
    # between the courtside seats and the first steep rake of grandstand.
    def nearer(left,right,split,low,high):
        j0,j1=round(low/284*h),round(high/284*h)
        k=seam([(0,split)],22)[j0:j1]
        patch=np.zeros_like(t[j0:j1])
        total=np.zeros((j1-j0,w,1),dtype=np.float32)
        for cam,weight in [(left,1-k),(right,k)]:
            img,m=sample(side,cam,w,h)
            mx,my=m[j0:j1,:,0],m[j0:j1,:,1]
            quality=np.clip(np.minimum(np.minimum(mx,3839-mx),2159-my)/75,0,1)[:,:,None]
            gain=(.01+.99*weight)*quality
            total+=gain
            patch+=img[j0:j1]*gain
        patch/=np.maximum(.0001,total)
        fade=np.minimum(1,total*2)*np.minimum(1,np.minimum(y[j0:j1]-low,high-y[j0:j1])/4).clip(0,1)[:,:,None]
        t[j0:j1]=merge(t[j0:j1],patch,fade)
    if side==0:nearer(33,30,432,190,250)
    if side==1:nearer(12,15,515,190,248)
    if side>=2:
        # Unseen portions of the service aisle behind the support: continue
        # the concrete and railing from their unobstructed adjacent sections.
        # Do not project the padded support a second time onto the steps.
        stripe=np.interp(y[:,0],[159,184,191,206,218,236,247,267,284],[34,46,71,77,73,63,70,79,79])[:,None]
        start=np.clip((y-156)/8,0,1)
        alpha=(np.clip((stripe-abs(x-600))/8,0,1)*start)[:,:,None]
        # Extend only the unoccupied area, using the adjacent captured wall.
        x0,x1=756,792
        fixed=t[:,round(w*x0/1200):round(w*x1/1200)].copy()
        if side==3:
            fixed=t[:,round(w*846/1200):round(w*870/1200)].copy()
        band=np.median(fixed,axis=1,keepdims=True)
        concrete=np.array([150,132,113],dtype=np.float32)
        pavement=np.clip((y-199)/18,0,1)[:,:,None]
        patch=merge(band,concrete,pavement)
        shadow=.88-.4*np.exp(-((x-600)/42)**2)*np.clip((y-203)/31,0,1)
        t=merge(t,patch*shadow[:,:,None],alpha)
        # Keep the foreground apron below the missing camera region.
        lower=np.clip((y-262)/14,0,1)[:,:,None]*alpha
        t=merge(t,np.array([29,42,119],np.float32),lower)
    img=t.clip(0,255).astype(np.uint8)
    return cv.addWeighted(img,1.18,cv.GaussianBlur(img,(5,5),1),-.18,0)
if __name__=='__main__':
    for side in range(4):
        t=bake(side,4096 if side<2 else 3072,1344)
        cv.imwrite(str(D/f'gallery{side}.jpg'),t,[cv.IMWRITE_JPEG_QUALITY,93])
        cv.imwrite(str(scratch/f'result{side}.jpg'),cv.resize(t,(1240,392),interpolation=cv.INTER_AREA),[cv.IMWRITE_JPEG_QUALITY,96])
        print('baked',side,flush=True)
