from pathlib import Path
import sys,json,subprocess,numpy as np, concurrent.futures
import os
sys.path.insert(0, os.environ.get('ASTRA_WORLD') or str(Path(__file__).resolve().parents[3]/'world'))
import detail as d
def run(c):
   uv,r,_=d.calibrate(c)
   out={}
   for n in [170,475]:
     side=int(r[n,0]*450//2*2)
     x,y=(uv[n,0]-side/2+[0,38*r[n,0]]).astype(int)//2*2
     x,y=min(max(0,x),3840-side),min(max(0,y),2160-side)
     out[f'{n}-{c}']=[float(uv[n,0,0]-x),float(uv[n,0,1]-y),float(r[n,0]),side]
     subprocess.check_call(['ffmpeg','-loglevel','error','-threads','1','-ss',str(n/25),'-i',f'/tmp/long-inspect/view_{c:03d}.mp4','-vf',f'crop={side}:{side}:{x}:{y}','-frames:v','1','-f','rawvideo','-pix_fmt','bgr24','-y',f'frame{n}-{c}.bgr'])
   return out
with concurrent.futures.ThreadPoolExecutor(4) as ex:
 vals={k:v for d in ex.map(run,range(0,36,3)) for k,v in d.items()}
 Path('map.json').write_text(json.dumps(vals))
