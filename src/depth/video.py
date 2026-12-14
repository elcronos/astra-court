"""Rectify the recorded lenses and export a matching pinhole camera for Three.js."""
from pathlib import Path
import sys,json,subprocess
import numpy as np,cv2 as cv
import geometry as g
cv.setNumThreads(3)
root=Path('/tmp/astra-3d')
name=sys.argv[1]
if name=='long':g.load_long()
w,h=1408,792
for i in map(int,sys.argv[2:]):
 if name=='long':
  src=Path('/tmp/long-inspect')/f'view_{i:03}.mp4'
 else:src=next(Path('/tmp/astra-gz/videos').glob(f'*/{i}.mp4'))
 dst=root/f'{name}{i}.mp4'
 cap=cv.VideoCapture(str(src))
 assert cap.isOpened(),src
 sw,sh=cap.get(3),cap.get(4)
 f=max(g.K[i,0,0],g.K[i,1,1])*w/sw*(1.026 if name=='long' else 1.005)
 new=np.array([[f,0,w/2],[0,f,h/2],[0,0,1]])
 map1,map2=cv.initUndistortRectifyMap(g.K[i],g.dist[i],None,new,(w,h),cv.CV_16SC2)
 T=g.M/np.cbrt(np.linalg.det(g.M))
 basis=T@g.R[i].T@np.diag([1,-1,-1])
 info=dict(id=i,fov=float(np.degrees(2*np.arctan(h/(2*f)))),origin=g.court(g.C[i]).tolist(),basis=basis.T.tolist())
 dst.with_suffix('.json').write_text(json.dumps(info))
 print(i,info,flush=True)
 ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','25','-i','-','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','fast','-crf','20','-g','12','-movflags','+faststart',str(dst)],stdin=subprocess.PIPE)
 for n in range(700 if name=='long' else 250):
  ok,img=cap.read()
  assert ok
  ff.stdin.write(cv.remap(img,map1,map2,cv.INTER_LINEAR).tobytes())
 cap.release()
 ff.stdin.close();assert ff.wait()==0
