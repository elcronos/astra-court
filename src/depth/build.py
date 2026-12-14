"""Build one offline, portable HTML file with the footage, tracking and WebGL runtime."""
import base64,json,os,sys,subprocess
from pathlib import Path
D=Path(__file__).resolve().parent
root=D.parent
deps=Path(os.environ.get('ASTRA_MODULES',D/'node_modules'))
if not deps.exists():deps=D.parents[1]/'node_modules'
source='\n'.join(f.read_text() for f in (root/'figures.js',root/'arena.js',D/'view.js'))
bundle=subprocess.run([str(deps/'.bin/esbuild'),'--bundle','--minify','--target=es2020','--legal-comments=none'],input=source,cwd=D,capture_output=True,text=True,env={**os.environ,'NODE_PATH':str(deps)})
if bundle.returncode:sys.exit(bundle.stderr)
data=[]
for name,ids in [('long',[0,18]),('gz',[0,33])]:
 rec=json.loads((D/f'{name}-replay.json').read_text())
 rec['cameras']=[]
 for i in ids:
  f=D/'media'/f'{name}{i}'
  cam=json.loads(f.with_suffix('.json').read_text())
  cam['video']=base64.b64encode((D/'media'/f'{name}{i}-small.mp4').read_bytes()).decode()
  rec['cameras'].append(cam)
 data.append(rec)
license=(deps/'three/LICENSE').read_text()
code='/*! '+license+' */\n'+bundle.stdout
html=(D/'studio.html').read_text().replace('__CODE__',code.replace('</script','<\\/script')).replace('__DATA__',json.dumps(data,separators=(',',':')))
(root/'Astra-3D.html').write_text(html)
print('Built Astra-3D.html, %.1f MB'%(len(html)/1e6))
