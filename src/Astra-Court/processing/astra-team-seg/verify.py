from pathlib import Path
import hashlib, json
import numpy as np
from refine import skip
def check(n):
 summary={}
 for k in range(1,10):
  name=Path(f'{n}-{k}.bin')
  raw=name.read_bytes()
  assert len(raw)==737280, name
  planes=np.frombuffer(raw,'uint8').reshape(12,384,160)
  area=(planes>=128).sum((1,2))
  rejected=set((np.where(area==0)[0]*3).tolist())
  assert rejected==skip.get((n,k),set()), (name,rejected)
  assert not np.any(planes[area==0]),name
  assert np.all((area[area>0]>3200)&(area[area>0]<17800)),(name,area)
  assert np.all(((planes>0)&(planes<255)).sum((1,2))[area>0]>30),name
  assert len(list(Path('.').glob(f'pred{n}-{k}-*.npz')))==3,name
  summary[k]=dict(area=area.tolist(),excluded=sorted(rejected),sha256=hashlib.sha256(raw).hexdigest())
 return summary
if __name__=='__main__':
 import sys
 summary={n:check(n) for n in list(map(int,sys.argv[1:])) or [170,475]}
 for n,stats in summary.items():
  included=108-sum(len(r['excluded']) for r in stats.values())
  print(f'Frame {n}: {included}/108 retained')
 Path('audit.json').write_text(json.dumps(summary,indent=2)+'\n')
