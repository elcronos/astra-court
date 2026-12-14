import sys,subprocess,concurrent.futures,zipfile,os,struct
from pathlib import Path
os.chdir(Path(__file__).parent)
def fetch(cam):
 out=Path('view_%03d.mp4'%cam)
 zf=zipfile.ZipFile("long360.sparse")
 v=zf.getinfo("long360/"+out.name)
 if out.exists() and out.stat().st_size==v.file_size:return
 assert v.compress_type==0
 a=v.header_offset;b=a+49+v.file_size
 partial=Path(out.name+".tmp")
 start=a if not partial.exists() else a+partial.stat().st_size
 for attempt in range(8):
  start=a if not partial.exists() else a+partial.stat().st_size
  if start>b:break
  with open(partial,'ab') as dst:
   r=subprocess.run(['curl','--max-time','950','--speed-limit','5000','--speed-time','30','-fsSL','-r',str(start)+'-'+str(b),'--max-filesize',str(b-start+1),'https://huggingface.co/datasets/BestWJH/VRU_Basketball/resolve/main/Basketball_long360.zip'],stdout=dst)
  if not r.returncode:break
 assert partial.stat().st_size==v.file_size+50,(cam,partial.stat().st_size,v.file_size+50)
 with open(partial,'rb') as src:
  header=src.read(50)
  assert sum(struct.unpack_from('<HH',header,26))==20
  crc=0
  with open(out.name+".work","wb") as dst:
   while data:=src.read(1024*1024):
    crc=zipfile.crc32(data,crc);dst.write(data)
  assert crc==v.CRC,(cam,crc,v.CRC)
  os.rename(out.name+".work",out.name)
 print('Verified',cam,flush=True)
 partial.unlink()
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 list(pool.map(fetch,[int(v) for v in sys.argv[1:]]))
