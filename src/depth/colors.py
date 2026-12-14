from pathlib import Path
import numpy as np,cv2 as cv
from concurrent.futures import ThreadPoolExecutor
cv.setNumThreads(1)
def get(file):
 i=int(file.stem[3:]);out={}
 with np.load(file) as data:
  for k in data:
   a=data[k]
   im=cv.imread(f'/tmp/astra-gz/stills/{i}/{k}.jpg',cv.IMREAD_REDUCED_GRAYSCALE_4)
   light=[]
   for p in a[:,4:].reshape(-1,17,3):
    x,y=(p[[5,6,11,12],:2].mean(0)/4).round().astype(int)
    r=max(2,round(np.linalg.norm((p[5,:2]+p[6,:2]-p[11,:2]-p[12,:2])*.5)*.048))
    light.append(np.mean(im[max(0,y-r):y+r,max(0,x-r):x+r]))
   out[k]=np.column_stack((a,light))
 np.savez(file.parent/f'gz{i}.npz',**out)
with ThreadPoolExecutor(5) as pool:list(pool.map(get,Path('/tmp/astra-3d').glob('all*.npz')))
