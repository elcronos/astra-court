import os, sys, numpy as np, torch, subprocess
os.environ['YOLO_CONFIG_DIR']=os.getcwd()
os.environ['MPLCONFIGDIR']=os.getcwd()
from ultralytics import YOLO
torch.set_num_threads(5)
model=YOLO(sys.argv[1])
nres=int(sys.argv[2]);device=sys.argv[3];key=sys.argv[4]
for n in [170,475]:
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i','/tmp/astra-sr-v1/atlas%d.jpg'%n,'-pix_fmt','bgr24','-f','rawvideo','pipe:1'])
    tiles=np.frombuffer(raw,dtype=np.uint8).reshape(3,768,4,320,3).transpose(0,2,1,3,4).reshape(12,768,320,3)
    pred={}
    for batch in range(0,12,4):
        results=model.predict(source=list(tiles[batch:batch+4]),device=device,verbose=False,conf=.045,classes=[0],imgsz=nres,retina_masks=True,rect=True)
        for idx,r in enumerate(results):
            cam=3*(batch+idx)
            if r.masks is None:continue
            scores=r.boxes.conf.cpu().numpy()
            masks=r.masks.data.cpu().numpy().astype('uint8')
            pred[str(cam)+'_score']=scores
            pred[str(cam)+'_mask']=masks
            print(n,cam,[(round(s.item(),2),int(m.sum()),int(m[306:446,114:210].mean()*100),int(m[230:300,120:195].mean()*100),int(m[500:710].sum())) for s,m in zip(scores,masks)], flush=True)
    np.savez_compressed(f'pred{n}-{key}.npz',**pred)
