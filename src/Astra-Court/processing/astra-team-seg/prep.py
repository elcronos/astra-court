from pathlib import Path
import sys,numpy as np,subprocess,json,concurrent.futures
import os
sys.path.insert(0, os.environ.get('ASTRA_WORLD') or str(Path(__file__).resolve().parents[3]/'world'))
import detail as d
def prepare(cam):
 uv,ratio,_=d.calibrate(cam)
 info={}
 for n in [170,475]:
  info[f'{n}-{cam}']=np.column_stack((uv[n],ratio[n])).tolist()
  subprocess.check_call(['ffmpeg','-loglevel','error','-threads','1','-ss',str(n/25),'-i',f'/tmp/long-inspect/view_{cam:03d}.mp4','-frames:v','1','-f','rawvideo','-pix_fmt','bgr24','-y',f'frame{n}-{cam}.bgr'])
 return info
with concurrent.futures.ThreadPoolExecutor(3) as ex:
 json.dump({k:v for z in ex.map(prepare,range(0,36,3)) for k,v in z.items()},open('map.json','w'))
