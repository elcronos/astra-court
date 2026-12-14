"""Supplement the far end using 1:1 pixels from the original cameras in the opening seconds."""
from pathlib import Path
import os
os.environ['YOLO_CONFIG_DIR']='/tmp/astra-3d/yolo'
import numpy as np,cv2 as cv,torch
from ultralytics import YOLO
import geometry as g
root=Path('/tmp/astra-3d')
model=YOLO(str(root/'yolo11s-pose.pt'))
torch.set_num_threads(4)
device='mps' if torch.backends.mps.is_available() else 'cpu'
for i in [7,9,11,14,16,19,22,24,25,27,4,29]:
 original=np.load(root/f'gz{i}.npz')
 out=dict(original)
 pts=g.pin(i,[[x,y,z] for x in [-7.8,7.8] for y in [0,2.5] for z in [8,24]])
 mask=cv.fillConvexPoly(np.ones((1080,1920),np.uint8),cv.convexHull(pts.astype('int32')),0)
 top=max(0,int(pts[:,1].min())-20); bottom=min(1080,int(pts[:,1].max())+20)
 for start in range(0,115,5):
  ns=list(range(start,start+5))
  pics=[cv.imread(f'/tmp/astra-gz/stills/{i}/{n}.jpg')[top:bottom].copy() for n in ns]
  for pic in pics:pic[mask[top:bottom]>0]=112
  ans=model.predict(pics,device=device,conf=.2,imgsz=1920,verbose=False)
  for n,s,im in zip(ns,ans,pics):
   boxes=s.boxes.xyxy.cpu().numpy().copy()
   keys=s.keypoints.data.cpu().numpy().copy()
   rows=list(out[str(n)])
   for box,p in zip(boxes,keys):
    x,y=p[[5,6,11,12],:2].mean(0).round().astype(int)
    if not x or not y:continue
    if any(np.linalg.norm(row[4:-1].reshape(17,3)[[5,6,11,12],:2].mean(0)-[x,y+top])<30 for row in rows):continue
    light=im[max(y-6,0):y+6,max(x-6,0):x+6].mean()
    p[:,1]+=top;box[1::2]+=top
    rows.append(np.r_[box,p.flatten(),light])
   out[str(n)]=np.array(rows).reshape(-1,56)
 np.savez(root/f'gz{i}.npz',**out)
 print(i,flush=True)
