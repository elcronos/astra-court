import sys,numpy as np,cv2 as cv,os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
root=Path('/tmp/world')
dst=root/'atlas'
dst.mkdir(exist_ok=True)
cv.setNumThreads(1)
views=list(range(0,36,3))
mat=np.ascontiguousarray(np.stack([np.fromfile(root/f'v{i}/local.f32','f').reshape(700,10,3,3) for i in views],2))
def frame(n):
 out=np.empty((12*192,10*96,3),np.uint8)
 for j,i in enumerate(views):
  im=cv.imread(str(root/f'v{i}/{n}.jpg')).reshape(2,256,5,192,3)
  part=im[:,32:224,:,48:144].transpose(1,0,2,3,4).reshape(192,960,3)
  out[j*192:j*192+192]=part
 assert cv.imwrite(str(dst/f'{n}.jpg'),out,[cv.IMWRITE_JPEG_QUALITY,82,cv.IMWRITE_JPEG_OPTIMIZE,0])
 mat[n].tofile(dst/f'{n}.f32')
with ThreadPoolExecutor(5) as pool:list(pool.map(frame,range(700)))
