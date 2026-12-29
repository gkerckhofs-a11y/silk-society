"""Déploiement Hosting seul. Le compte GitHub ne reçoit aucun accès à la base."""
import importlib.util
import os, sys
from pathlib import Path
from urllib.parse import urlencode

p=Path(sys.argv[1]).resolve()/'deploy-pilot.py'
spec=importlib.util.spec_from_file_location('pilote',p)
d=importlib.util.module_from_spec(spec)
spec.loader.exec_module(d)
assert d.PROJECT == 'silk-society' and d.MARK == 'silk-society-pilot16'
assert d.ROOT == p.parent
d.TOKEN=os.environ.pop('FIREBASE_RELEASE_TOKEN')
assert d.TOKEN
paths, blobs=d.files()
assert len(paths)>600
site=d.api(d.SITE)
assert site.get('name','').split('/')[-1]=='silk-society', 'Site Firebase inattendu'
expected=d.live_version()
assert expected, 'Le site pilote actuel est introuvable'
print('Version existante confirmée. Chargement de',len(paths),'fichiers.',flush=True)
version=d.upload(paths,blobs)
assert d.live_version()==expected, 'Publication concurrente détectée'
d.api(d.SITE+'/channels/live/releases?'+urlencode({'versionName':version}),'POST',{'message':d.MARK})
assert d.check_live(), 'Firebase a accepté la version, mais le contrôle public doit être terminé'
print('Publication vérifiée sur '+d.HOME)
