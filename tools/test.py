#!/usr/bin/env python3
"""Recette sans connexion réseau ni compte réel."""
from pathlib import Path
import tempfile,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
SUITES='pilot bond-street esmeralda legends cecilia dracula julian lazare leyla louise merteuil noor officier pirate sade sultan navigation conquetes interface secrets35 aides34 portraits retention social-ui season acces nemo othello adele circles lectures36 ouvertures37 galerie38 coffre38 carnet38 environment39 language42'.split()
def run(*args):
 subprocess.run(args,cwd=ROOT,check=True)
if __name__=='__main__':
 run('node','tests/beta80.cjs')
 run('node','tests/court81.cjs')
 run(sys.executable,'tests/build39.py')
 run(sys.executable,'tests/release39.py')
 run(sys.executable,'tests/hosting45.py')
 run(sys.executable,'tests/cloud42.py')
 run(sys.executable,'tools/render-editions.py','--out','.')
 run(sys.executable,'edition-locale.py')
 with tempfile.TemporaryDirectory() as tmp:
  out=Path(tmp)/'pilot'
  run(sys.executable,'tools/build.py','--env','pilot','--out',str(out))
  for t in SUITES:
   run('node','tests/'+t+'.cjs',str(out/'site'))
  run('node','tests/ouvertures37.cjs','Silk-Society.html')
 print(len(SUITES),'suites de jeu + paquet et édition hors ligne vérifiés.')
