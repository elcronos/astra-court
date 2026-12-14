from pathlib import Path
import sys
from concurrent.futures import ThreadPoolExecutor
import cv2 as cv
import numpy as np
root=Path('/tmp/astra-gz')
cv.setNumThreads(1)
files={int(f.stem):f for f in (root/'videos').glob('*/*.mp4')}
def frames(i,start,stop):
    src=cv.VideoCapture(str(files[i]))
    src.set(cv.CAP_PROP_POS_FRAMES,start)
    for n in range(start,stop):
        ok,fr=src.read()
        assert ok,(i,n)
        yield n,fr
    src.release()

def extract(i):
    dst=root/'stills'/str(i)
    dst.mkdir(parents=True,exist_ok=True)
    for n,fr in frames(i,155,205):
        cv.imwrite(str(dst/f'{n}.jpg'),fr,[cv.IMWRITE_JPEG_QUALITY,97])

if __name__=='__main__' and 'extract' in sys.argv:
    assert len(files)==34,files
    with ThreadPoolExecutor(5) as pool:
        list(pool.map(extract,files))

# Ball at frame 178. Middle two anchors are estimated behind the shot clock.
centers=np.array([[796,169],[780,174],[811,184],[835,166],[871,173],[884,168],[944,165],[940,163],[965,167],[1013,174],[1043,184],[1049,188],[1090,202],[1105,217],[1180,208],[1220,222],[1171,248],[1328,231],[1217,236],[1325,245],[1333,260],[1331,287],[1370,277],[1433,273],[1390,305],[1470,276],[1392,309],[1496,322],[1458,305],[1451,302],[1460,311],[1458,310],[1492,325],[1490,317]],np.float32)
scale=np.array([261,261,260,254,257,257,256,261,261,262,263,263,260,260,260,260,264,268,270,274,276,279,278,282,289,293,297,302,306,310,315,316,318,318],np.float32)/280
def still(i,n):
    a=cv.imread(str(root/'stills'/str(i)/f'{n}.jpg'))
    if a is None: raise FileNotFoundError((i,n))
    return a
def crop(a,cx,cy,wide,wh):
    w,h=wh
    s=wide/w
    cx=np.clip(cx,wide/2,a.shape[1]-wide/2)
    cy=np.clip(cy,s*h/2,a.shape[0]-s*h/2)
    return cv.warpAffine(a,np.float32([[s,0,cx-wide*.5],[0,s,cy-h*s*.5]]),wh,flags=cv.INTER_LINEAR|cv.WARP_INVERSE_MAP)
def player(i):
    dst=root/'player'/str(i)
    dst.mkdir(exist_ok=True,parents=True)
    x,y=centers[i]
    for n in range(155,205):
        z=scale[i]
        a=crop(still(i,n),x+z*(i-16)*-4,y+z*168,610*z,(640,800))
        cv.imwrite(str(dst/f'{n}.jpg'),cv.convertScaleAbs(a,alpha=1.12,beta=-3),[cv.IMWRITE_JPEG_QUALITY,82])
if __name__=='__main__' and 'player' in sys.argv:
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(player,range(34)))
