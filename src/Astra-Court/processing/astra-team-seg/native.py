import os,sys,numpy as np,torch,subprocess,time,json
from ultralytics import YOLO
torch.set_num_threads(4)
model=YOLO('/tmp/astra-mask-yolo/yolo11m-seg.pt')
start=time.time()
params=json.load(open('map.json'))
for nres in [640,896]:
 for n in [170,475]:
  frames=[np.memmap(f'frame{n}-{c}.bgr',mode='r',dtype='uint8',shape=(2160,3840,3)) for c in range(0,36,3)]
  for k in range(1,10):
   pred={}
   for batch in range(0,12,4):
    tiles=[];mapxy=[]
    for j in range(batch,batch+4):
     x,y,s=params[f'{n}-{j*3}'][k]
     size=round(420*s)
     u,v=round(x-.5*size),round(y+22*s-.5*size)
     u,v=max(0,min(u,3840-size)),max(0,min(v,2160-size))
     yy=np.rint((np.arange(768)*.5-.25-168)*s+y-v).astype(int)
     xx=np.rint((np.arange(320)*.5-.25-80)*s+x-u).astype(int)
     mapxy.append((yy,xx))
     tiles.append(np.ascontiguousarray(frames[j][v:v+size,u:u+size]))
    results=model.predict(source=tiles,device='cpu',verbose=False,conf=.05,classes=[0],imgsz=nres,retina_masks=True,rect=False)
    for i,r in enumerate(results):
     cam=3*(batch+i)
     if r.masks is None:continue
     yy,xx=mapxy[i]
     m=r.masks.data.cpu().numpy().astype('uint8')
     high=m[:,yy[:,None].clip(0,m.shape[1]-1),xx[None,:].clip(0,m.shape[2]-1)]
     high[:,(yy<0)|(yy>=m.shape[1])]=0
     high[:,:,(xx<0)|(xx>=m.shape[2])]=0
     aligned=high.reshape(-1,384,2,160,2).mean((2,4))
     ids=aligned.sum((1,2))>1100
     pred[f'{cam}_mask']=np.rint(255*aligned[ids]).astype(np.uint8)
     pred[f'{cam}_score']=r.boxes.conf.cpu().numpy()[ids]
   np.savez_compressed(f'pred{n}-{k}-raw{nres}.npz',**pred)
   print(nres,n,k,len(pred)//2,round(time.time()-start,2),flush=True)
