import runpy, os
from urllib.parse import urlencode
ctx = runpy.run_path('deploy-pilot.py')
api = ctx['api']
api.__globals__['TOKEN'] = os.environ.pop('HOSTING_TOKEN')
site = ctx['SITE']
before = ctx['live_version']()
if not before:
    raise SystemExit('Première publication administrateur requise.')
version = ctx['upload'](*ctx['files']())
if ctx['live_version']()!=before:
    raise SystemExit('Version modifiée pendant le transfert.')
api(site+'/channels/live/releases?'+urlencode({'versionName':version}),'POST',{'message':ctx['MARK']})
if not ctx['check_live']():
    raise SystemExit('Publication non vérifiée.')
print(ctx['HOME'])
