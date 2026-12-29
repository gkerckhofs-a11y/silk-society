"""Contrôles du remplacement du pilote sans réseau ni session Google."""
import importlib.util, pathlib, sys
from unittest.mock import patch
ROOT=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
spec=importlib.util.spec_from_file_location('cloud',ROOT/'tools/cloud-pilot.py')
m=importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

def refuse(fn, *args):
    try: fn(*args)
    except RuntimeError: return
    raise AssertionError('Opération inattendue')

block=(ROOT/'pilot-additions.rules').read_text()
outside='    match /autre/{uid} { allow read: if false; }'
old="""rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // BEGIN silk-society-pilot16
    // ancienne version
    // END silk-society-pilot16
"""+outside+'\n  }\n}\n'
new=m.merge_rules(old,block)
assert new==m.merge_rules(new,block) and block in new and outside in new
for bad in (old.replace(m.END,''),old+old,old.replace('autre','vault21'),old.replace('autre/{uid}','{doc=**}').replace('false','true')):
    refuse(m.merge_rules,bad,block)

domains=['silk-society.firebaseapp.com','autre.example']
conf={'authorizedDomains':domains,'signIn':{'anonymous':{'enabled':True},'email':{'enabled':False}}}
release={'name':m.BASE+'/releases/cloud.firestore','rulesetName':m.BASE+'/rulesets/old'}
writes=[]
def api(url,method='GET',obj=None):
    if method!='GET': writes.append((url,method))
    if url==m.AUTH: return conf
    if url.startswith(m.AUTH+'?'):
        assert method=='PATCH' and obj['signIn']=={'email':{'enabled':True,'passwordRequired':True}}
        conf['signIn'].update(obj['signIn'])
        conf['authorizedDomains']=obj['authorizedDomains']
        return conf
    if url==m.RULES+m.BASE+'/releases': return {'releases':[release.copy()]}
    if url==m.RULES+release['rulesetName']: return {'source':{'files':[{'name':'firestore.rules','content':old}]}}
    if url==m.RULES+m.BASE+':test':
        assert method=='POST' and obj['source']['files'][0]['content']==new
        return {}
    if url==m.RULES+m.BASE+'/rulesets': return {'name':m.BASE+'/rulesets/new'}
    if url==m.RULES+release['name']:
        assert method=='PATCH'
        release.update(obj['release'])
        return {}
    raise AssertionError(url)

with patch.object(m,'api',api):
    expected=m.auth_config()
    m.enable_access(expected)
    assert conf['authorizedDomains']==domains+['silk-society.web.app','silksociety.app']
    refuse(m.enable_access,expected)
    m.enable_access(m.auth_config())
    assert len(writes)==1
    original,payload=m.prepare_rules()
    m.activate_rules(original,payload)
    assert release['rulesetName'].endswith('/new')
    refuse(m.activate_rules,original,payload)
    assert sum(method=='PATCH' for url,method in writes)==2
    conf['signIn']['anonymous']['enabled']=False
    refuse(m.auth_config)
print('OK domaines, mot de passe, fusion, concurrence et confidentialité du pilote')
