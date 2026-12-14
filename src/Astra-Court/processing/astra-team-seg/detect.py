import os,sys,numpy as np,torch,subprocess,time
from ultralytics import YOLO
torch.set_num_threads(4)
model=YOLO('/tmp/astra-mask-yolo/yolo11m-seg.pt')
start=time.time()
for n in [170,475]:
 data=[]
 for cam in range(0,36,3):
  raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'/tmp/worldhd/v{cam}/{n}.jpg','-pix_fmt','bgr24','-f','rawvideo','pipe:1'])
  data.append(np.frombuffer(raw,dtype=np.uint8).reshape(384,13,160,3).transpose(1,0,2,3))
 data=np.stack(data)
 for k in range(1,10):
  pred={}
  for batch in range(0,12,4):
   results=model.predict(source=list(np.ascontiguousarray(data[batch:batch+4,k])),device='cpu',verbose=False,conf=.055,classes=[0],imgsz=512,retina_masks=True,rect=True)
   for i,r in enumerate(results):
    cam=3*(batch+i)
    if r.masks is None: continue
    pred[f'{cam}_mask']=r.masks.data.cpu().numpy().astype('uint8')
    pred[f'{cam}_score']=r.boxes.conf.cpu().numpy()
  np.savez_compressed(f'pred{n}-{k}-base.npz',**pred)
  print(n,k,len(pred)//2,round(time.time()-start,2),flush=True)
