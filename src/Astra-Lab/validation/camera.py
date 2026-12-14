"""Retrieve and CRC-check one unseen lens from the project's open dataset."""
import os, sys, zipfile, subprocess, struct, pathlib, shutil, hashlib
from pathlib import Path
root=Path(__file__).resolve().parent
cache=root/'cache'
cache.mkdir(exist_ok=True)
name='view_001.mp4'
archive=Path(os.environ.get('INDEX','/tmp/long-inspect/long360.sparse'))
with zipfile.ZipFile(archive) as z: member=z.getinfo('long360/'+name)
assert member.compress_type == 0
a=member.header_offset
b=a+member.file_size+49
src=cache/name
partial=cache/(name+'.part')
url='https://huggingface.co/datasets/BestWJH/VRU_Basketball/resolve/main/Basketball_long360.zip'
def valid():
 if not src.exists() or src.stat().st_size!=member.file_size:return False
 crc=0
 with src.open('rb') as rd:
  for chunk in iter(lambda:rd.read(1024*1024),b''):crc=zipfile.crc32(chunk,crc)
 return crc==member.CRC
if not valid():
 print('Camera 1 byte range',a,b,'expected CRC',hex(member.CRC),flush=True)
 for attempt in range(5):
  start=a+(partial.stat().st_size if partial.exists() else 0)
  if start>b:break
  with partial.open('ab') as dst:
   rv=subprocess.run(['curl','--max-time','210','--speed-limit','5000','--speed-time','25','-fsSL','-r',str(start)+'-'+str(b),'--max-filesize',str(b-start+1),url],stdout=dst)
  if not rv.returncode:break
 assert partial.stat().st_size==member.file_size+50
 with partial.open('rb') as rd,src.open('wb') as wr:
  header=rd.read(50)
  assert sum(struct.unpack_from('<HH',header,26))==20
  assert header[30:]==member.filename.encode()
  shutil.copyfileobj(rd,wr,1024*1024)
 assert valid()
 partial.unlink()
print('Verified',src,'CRC',hex(member.CRC))
