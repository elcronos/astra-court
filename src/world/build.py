"""Build the viewer with embedded reference video and a relative world/frames/ cache."""
import base64,json,os,sys,subprocess
from pathlib import Path
D=Path(__file__).resolve().parent
root=D.parent
deps=Path(os.environ.get('ASTRA_MODULES',D/'node_modules'))
if not deps.exists():deps=D.parents[1]/'node_modules'
parts='ball gallery baskets roof volume scene reader projection view'.split()
source='\n'.join((D/(name+'.js')).read_text() for name in parts)
bundle=subprocess.run([str(deps/'.bin/esbuild'),'--bundle','--minify','--target=es2020','--legal-comments=none'],input=source,cwd=D,capture_output=True,text=True,env={**os.environ,'NODE_PATH':str(deps)})
if bundle.returncode:sys.exit(bundle.stderr)
media=root/'depth'/'media'
def encoded(path):
 return base64.b64encode(path.read_bytes()).decode()
rec=json.loads((root/'depth'/'long-replay.json').read_text())
# Centres of all twelve calibrated cameras in the common court coordinate frame.
def camera_origins():
 poses=json.loads((root/'depth'/'longposes.json').read_text())
 transform=json.loads((root/'depth'/'longcourt.json').read_text())
 return [[sum(x*y for x,y in zip(row,p['C']))+d for row,d in zip(transform['M'],transform['T'])] for p in poses[::3]]
rec['stations']=camera_origins()
rec['textures']={f.name:encoded(f) for f in D.glob('*.jpg')}
rec['cameras']=[]
for i in [0,18]:
 cam=json.loads((media/f'long{i}.json').read_text())
 cam['video']=encoded(media/f'long{i}-small.mp4')
 rec['cameras'].append(cam)
data=[rec]
license=(deps/'three/LICENSE').read_text()
code='/*! '+license+' */\n'+bundle.stdout
html=(D/'studio.html').read_text().replace('__CODE__',code.replace('</script','<\\/script')).replace('__DATA__',json.dumps(data,separators=(',',':')))
(root/'Astra-World.html').write_text(html)
print('Built Astra-World.html, %.1f MB'%(len(html)/1e6))
