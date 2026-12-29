"""Construit un dossier de publication isolé sans site, secrets ni code de don local."""
from pathlib import Path
import json,shutil
root=Path(__file__).resolve().parents[1]
out=root/'dist/functions43'
if out.exists():shutil.rmtree(out)
dest=out/'functions'
for name in ['server','public/pilot']:
    (dest/name).mkdir(parents=True)
for file in ['ledger','catalog','stores','wallet43','function43']:
    shutil.copyfile(root/f'server/{file}.cjs',dest/f'server/{file}.cjs')
for file in ['influence.js','game.js']:
    shutil.copyfile(root/'public/pilot'/file,dest/'public/pilot'/file)
for file in ['package.json','package-lock.json']:
    shutil.copyfile(root/'server/runtime43'/file,dest/file)
(out/'firebase.json').write_text(json.dumps({'functions':[
 {'source':'functions','codebase':'silk43','runtime':'nodejs22','ignore':['node_modules','.git','*.log']}
]},indent=2)+'\n')
