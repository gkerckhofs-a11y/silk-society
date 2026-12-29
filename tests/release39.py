"""Contrôle du chemin de publication sans identifiants ni serveur externe."""
import sys, tempfile, pathlib, json, importlib.util
ROOT=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
from build import build,digest
from release import prepare
spec=importlib.util.spec_from_file_location('hosting',ROOT/'tools/deploy-hosting.py')
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class Mock:
    changed=False
    def __init__(self,project,site,token):
        assert project==site=='silk-society' and token=='simulation'
        self.endpoint='hosting/site';self.version='sites/silk-society/versions/old';self.release={}
        self.calls=0
    def api(self,url,method='GET',data=None):
        assert url.startswith(self.endpoint)
        if method=='GET':return {'name':'projects/silk-society/sites/silk-society'}
        assert method=='POST' and '/channels/live/releases?' in url and data=={'message':'silk-society-pilot16'}
        self.version='sites/silk-society/versions/new'
    def current(self):
        self.calls+=1
        if self.changed and self.calls==2:return {'message':'silk-society-pilot16'},'sites/silk-society/versions/other'
        return {'message':'silk-society-pilot16'},self.version
    def upload(self,root,m):
        assert len(m['files'])>600
        return 'sites/silk-society/versions/new'
    def verify_public(self,root):return True

with tempfile.TemporaryDirectory() as d:
 d=pathlib.Path(d);build('pilot',d/'pilot')
 request=d/'request.json'
 r={'target':'pilot','manifestSha256':digest(d/'pilot/manifest.json'),'expectedVersion':'sites/silk-society/versions/old'}
 request.write_text(json.dumps(r))
 prepare(request,d/'prepared')
 mod.deploy(d/'prepared',request,'simulation',Mock)
 Mock.changed=True
 try:mod.deploy(d/'prepared',request,'simulation',Mock)
 except AssertionError as e:assert 'concurrente' in str(e)
 else:raise AssertionError('Concurrence non détectée')
 r['target']='production';request.write_text(json.dumps(r))
 try:prepare(request,d/'planned')
 except AssertionError as e:assert 'non activé' in str(e)
 else:raise AssertionError('Projet non configuré accepté')
print('OK publication simulée, concurrence et refus de production non configurée')
