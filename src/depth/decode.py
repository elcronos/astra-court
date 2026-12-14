import cv2, glob
from concurrent.futures import ThreadPoolExecutor
def each(i):
 path=glob.glob('/tmp/astra-gz/videos/*/'+str(i)+'.mp4')[0]
 cap=cv2.VideoCapture(path)
 for n in range(250):
  ok,a=cap.read()
  assert ok
  if not 155<=n<205:
   assert cv2.imwrite(f'/tmp/astra-gz/stills/{i}/{n}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,96])
 print(i,flush=True)
with ThreadPoolExecutor(5) as p:list(p.map(each,[0,33,19,7,27,11,24,4,30,16,2,22,32,9,29,14,25,6]))
