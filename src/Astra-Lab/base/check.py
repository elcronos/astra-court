from pathlib import Path
import numpy as np,json
D=Path(__file__).resolve().parent
lines=(D/'base.obj').read_text().splitlines()
pts=np.array([list(map(float,row.split()[1:]))for row in lines if row.startswith('v ')])
for n in ['african-male-young','asian-male-young','caucasian-male-young','universal-male-young-maxmuscle-averageweight']:
 a=np.loadtxt(D/(n+'.target'));pts[a[:,0].astype(int)]+=a[:,1:]*(.78 if n.startswith('universal') else 1/3)
cfg=json.loads((D/'default.mhskel').read_text())
v=pts[:13380]
scale=1.83515/(v[:,1].max()-v[:,1].min())
pts[:,1]-=v[:,1].min()
pts*=scale
bones={n:[pts[cfg['joints'][b[t]]].mean(0) for t in ('head','tail')] for n,b in cfg['bones'].items()}
if __name__=='__main__':
 for k in bones:
  if k.endswith('.R')or k.startswith(('toe','oris','oculi','tongue','levator','oris','special','orbicular','risorius')):continue
  print(k,*(str(np.round(x,3)) for x in bones[k]))
 print('bounds',v.min(0),v.max(0),cfg['license'])
