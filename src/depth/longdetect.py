from pathlib import Path
import os,time
os.environ['YOLO_CONFIG_DIR']='/tmp/astra-3d/yolo'
import numpy as np,cv2 as cv,torch
from ultralytics import YOLO
import geometry as g
g.load_long()
cv.setNumThreads(2)
root=Path('/tmp/astra-3d')
model=YOLO(str(root/'yolo11s-pose.pt'))
torch.set_num_threads(6)
device='mps' if torch.backends.mps.is_available() else 'cpu'
start=time.time()
todo=[0,9,18,27,3,6,12,15,21,24,30,33]
while todo and time.time()-start < 2100:
 for i in todo.copy():
  dest=root/f'court{i}.npz'
  if dest.exists():todo.remove(i);continue
  file=Path('/tmp/long-inspect')/f'view_{i:03}.mp4'
  if not file.exists():continue
  print('start',i,time.time()-start,flush=True)
  v=cv.VideoCapture(str(file))
  out={};pics=[];ns=[]
  pts=g.pin(i,[[x,y,z] for x in [-8,8] for y in [0,2.6] for z in [-1,29]])
  size=(2176,1224)
  mask=cv.fillConvexPoly(np.ones(size[::-1],np.uint8),cv.convexHull((pts*size[0]/3840).astype('int32')),0)
  mask=cv.merge([mask]*3)*112
  for n in range(700):
   assert v.grab()
   if n%2 and n!=699:continue
   img=cv.resize(v.retrieve()[1],size)
   cv.copyTo(mask,mask,img)
   pics.append(img);ns.append(n)
   if len(pics)<5 and n!=699:continue
   answers=model.predict(pics,device=device,conf=.18,imgsz=size[0],verbose=False)
   for k,s,im in zip(ns,answers,pics):
    box=s.boxes.xyxy.cpu().numpy()*(3840/size[0])
    keys=s.keypoints.data.cpu().numpy().copy()
    light=[]
    for p in keys:
     x,y=p[[5,6,11,12],:2].mean(0).round().astype(int)
     r=max(3,round(np.linalg.norm((p[5,:2]+p[6,:2]-p[11,:2]-p[12,:2])*.5)*.19))
     light.append(np.mean(im[max(0,y-r):y+r,max(0,x-r):x+r]))
    keys[:,:,:2]*=3840/size[0]
    out[str(k)]=np.column_stack((box,keys.reshape(len(box),51),light))
   pics=[];ns=[]
   if n==8:print(i,out['0'].shape,time.time()-start,flush=True)
  v.release()
  np.savez(dest,**out);todo.remove(i)
  print('done',i,time.time()-start,flush=True)
 time.sleep(1)
