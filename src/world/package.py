"""Collect the exact offline runtime and check it for transport errors."""
from pathlib import Path
import zipfile
root=Path(__file__).resolve().parent.parent
dest=root/'Astra-World.zip'
files=['Astra-World.html','Astra-World-Guide.txt','Astra-World-Phone.command']
files.extend(f'world/frames-hq/{n}.js' for n in range(700))
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=2) as archive:
 for item in files:
  archive.write(root/item,item)
with zipfile.ZipFile(dest) as archive:
 assert archive.namelist()==files
 for item in files:
  if archive.read(item)!=(root/item).read_bytes():
   raise ValueError(item)
print('Verified',len(files),'files in',dest,dest.stat().st_size)
