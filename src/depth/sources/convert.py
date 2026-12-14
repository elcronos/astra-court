import numpy as np
from scipy.spatial.transform import Rotation
import struct,json
cams={}
with open("cameras.bin","rb") as f:
 for j in range(struct.unpack('<Q',f.read(8))[0]):
  i,model,w,h,fx,fy,cx,cy,*dist=struct.unpack('<iiQQ8d',f.read(88))
  assert model==4 and w==3840 and h==2160
  cams[i]=(np.array([[fx,0,cx],[0,fy,cy],[0,0,1]]),dist)
out=[]
with open("images.bin","rb") as f:
 for j in range(struct.unpack('<Q',f.read(8))[0]):
  i,qw,qx,qy,qz,x,y,z,c=struct.unpack('<i7di',f.read(64))
  name=b''
  while (b:=f.read(1)) and b!=b'\0':name+=b
  n=struct.unpack('<Q',f.read(8))[0];f.seek(24*n,1)
  K,d=cams[c]
  R=Rotation.from_quat([qx,qy,qz,qw]).as_matrix()
  t=np.array([x,y,z])
  P=K@np.column_stack((R,t))
  out.append(dict(name=name.decode(),K=K.tolist(),dist=d,R=R.tolist(),t=t.tolist(),P=P.tolist(),C=(-R.T@t).tolist()))
out.sort(key=lambda a:a["name"])
print(len(out),out[0],out[-1]["name"])
json.dump(out,open("poses.json","w"))
