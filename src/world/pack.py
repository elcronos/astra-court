"""Pack self-registering frames, usable with file:// as well as over HTTP."""
from pathlib import Path
import base64,cv2 as cv,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor
root=Path('/tmp/world')
dst=Path(__file__).resolve().parent/'frames';dst.mkdir(exist_ok=True)
cv.setNumThreads(1)
cam=np.fromfile(root/'centers.f32','f').reshape(700,10,3)
poses=np.fromfile(root/'pose.f32','f').reshape(700,10,17,3)
def b64(b):return base64.b64encode(b).decode('ascii')
def frame(n):
 info=(root/'atlas'/f'{n}.f32').read_bytes()
 mat=np.frombuffer(info,'f').reshape(10,12,3,3)
 im=cv.imread(str(root/'atlas'/f'{n}.jpg'))
 uv=np.einsum('ijkl,iml->ijmk',mat,poses[n])
 uv=np.int32(uv[:,:,:,:2]/(uv[:,:,:,2:]+1)+np.float32([48,96]))
 mask=np.zeros(im.shape[:2],np.uint8)
 for j in range(10):
  for i in range(12):
   part=mask[i*192:(i+1)*192,j*96:(j+1)*96]
   cv.fillConvexPoly(part,cv.convexHull(uv[j,i]),255)
 mask=cv.dilate(mask,cv.getStructuringElement(cv.MORPH_RECT,(33,33)))
 im[mask==0]=101
 jpg=cv.imencode('.jpg',im,[cv.IMWRITE_JPEG_QUALITY,80])[1]
 mesh=(root/'hulls'/f'{n}.bin').read_bytes()
 if '--officials' in sys.argv:
  mesh+=(root/'officials'/'hulls'/f'{n}.bin').read_bytes()
 tmp=dst/f'{n}.part'
 tmp.write_text(f'astraFrame({n},"{b64(mesh)}","{b64(info)}","{b64(jpg)}")')
 tmp.replace(dst/f'{n}.js')
with ThreadPoolExecutor(6) as pool:list(pool.map(frame,range(700)))
