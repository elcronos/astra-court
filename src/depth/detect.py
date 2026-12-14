import os
from pathlib import Path
os.environ['YOLO_CONFIG_DIR']='/tmp/astra-3d/yolo'
import numpy as np,cv2,torch,time
from ultralytics import YOLO
root=Path('/tmp/astra-3d')
model=YOLO(str(root/'yolo11s-pose.pt'))
torch.set_num_threads(6)
print('mps',torch.backends.mps.is_available())
device='mps' if torch.backends.mps.is_available() else 'cpu'
start=time.time()
for i in [0,33,19,7,27,11,24,4,30,16,2,22,32,9,29,14,25,6]:
 dest=root/f'all{i}.npz'
 if dest.exists():continue
 def pred(ns):
  pics=[cv2.imread(f'/tmp/astra-gz/stills/{i}/{n}.jpg') for n in ns]
  answers=model.predict(pics,device=device,conf=.32,imgsz=1248,verbose=False)
  return {str(n):np.concatenate([s.boxes.xyxy.cpu().numpy(),s.keypoints.data.cpu().numpy().reshape(len(s.boxes),51)],axis=1) for n,s in zip(ns,answers)}
 out=pred([178])
 np.save(root/f'test{i}.npy',out['178'])
 print('test',i,out['178'].shape,time.time()-start,flush=True)
 for first in range(0,250,5):out.update(pred(range(first,first+5)))
 np.savez(dest,**out)
 print('complete',i,time.time()-start,flush=True)
