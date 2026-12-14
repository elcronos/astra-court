import os, sys, numpy as np, torch, subprocess,json
os.environ['YOLO_CONFIG_DIR']=os.getcwd()
os.environ['MPLCONFIGDIR']=os.getcwd()
from ultralytics import YOLO
torch.set_num_threads(6)
model=YOLO('yolo11m-seg.pt');params=json.load(open('map.json'))
for nres in (640,960):
 for n in [170,475]:
    pred={}
    for batch in range(0,12,4):
        cams=range(batch*3,(batch+4)*3,3)
        def im(c):
            key=f'{n}-{c}';s=params[key][3]
            return np.fromfile('frame'+key+'.bgr',dtype='uint8').reshape(s,s,3)
        results=model.predict(source=[im(c) for c in cams],device='cpu',verbose=False,conf=.065,classes=[0],imgsz=nres,retina_masks=True,rect=False)
        for cam,r in zip(cams,results):
            if r.masks is None:continue
            x,y,sc,side=params[f'{n}-{cam}']
            scores=r.boxes.conf.cpu().numpy()
            yy=np.rint((np.arange(768)*.5-.25-168)*sc+y).astype(int);xx=np.rint((np.arange(320)*.5-.25-80)*sc+x).astype(int)
            masks=r.masks.data.cpu().numpy().astype('uint8')
            aligned=masks[:,yy[:,None],xx[None,:]]
            pred[str(cam)+'_score']=scores
            pred[str(cam)+'_mask']=aligned
            print(n,cam,[(round(s.item(),2),int(m.sum()),int(m[306:446,114:210].mean()*100),int(m[:188].sum()),int(m[500:710].sum())) for s,m in zip(scores,aligned) if m[306:446,114:210].mean()>.05],flush=True)
    np.savez_compressed(f'pred{n}-native{nres}.npz',**pred)
