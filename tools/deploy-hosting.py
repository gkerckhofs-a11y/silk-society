#!/usr/bin/env python3
"""Publication d'un paquet vérifié. Aucun accès Auth, Firestore ou facturation."""
import argparse, gzip, hashlib, json, os, re, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request
from build import configs, digest
class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args):return None
class Hosting:
    def __init__(self,project,site,token):
        self.project=project;self.site=site;self.token=token
        self.base='https://firebasehosting.googleapis.com/v1beta1/'
        self.endpoint=self.base+'projects/'+project+'/sites/'+site
    def api(self,url,method='GET',data=None,retry=False):
        parsed=urlsplit(url)
        assert parsed.scheme=='https' and parsed.hostname in ('firebasehosting.googleapis.com','upload-firebasehosting.googleapis.com')
        raw=isinstance(data,bytes)
        body=data if raw else (None if data is None else json.dumps(data).encode())
        headers={'Authorization':'Bearer '+self.token,'X-Goog-User-Project':self.project,'Content-Type':'application/octet-stream' if raw else 'application/json'}
        for i in range(4):
            try:
                with build_opener(NoRedirect).open(Request(url,body,headers,method=method),timeout=60) as res:
                    return {} if raw else json.loads(res.read() or b'{}')
            except HTTPError as e:
                if i<3 and (retry or method=='GET') and e.code in (429,500,502,503,504):time.sleep(2**i);continue
                raise RuntimeError(f'{method} {parsed.hostname}{parsed.path} · HTTP {e.code}') from None
    def current(self):
        live=self.api(self.endpoint+'/channels/live')
        release=live.get('release') or {}
        return release, (release.get('version') or {}).get('name')
    def upload(self,root,manifest):
        paths={};blobs={}
        for name,h in manifest['files'].items():
            f=root/name
            assert digest(f)==h
            b=gzip.compress(f.read_bytes(),compresslevel=9,mtime=0)
            sha=hashlib.sha256(b).hexdigest();paths['/'+name]=sha;blobs[sha]=b
        opts={'config':{'headers':[{'glob':'**','headers':{'Cache-Control':'no-cache','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}}]},'labels':{'silk':'v042'}}
        return self.upload_paths(opts,paths,blobs)
    def upload_paths(self,opts,paths,blobs):
        version=self.api(self.endpoint+'/versions','POST',opts)['name']
        assert re.fullmatch(r'(?:projects/[\w-]+/)?sites/'+re.escape(self.site)+r'/versions/[\w-]+',version)
        items=sorted(paths.items())
        for start in range(0,len(items),1000):
            group=dict(items[start:start+1000])
            todo=self.api(self.base+version+':populateFiles','POST',{'files':group})
            needed=todo.get('uploadRequiredHashes',[])
            assert all(h in blobs for h in needed),'Contenu à conserver indisponible sur Hosting'
            with ThreadPoolExecutor(max_workers=6) as pool:list(pool.map(lambda h:self.api(todo['uploadUrl'].rstrip('/')+'/'+h,'POST',blobs[h],retry=True),needed))
        self.api(self.base+version+'?updateMask=status','PATCH',{'status':'FINALIZED'})
        return version
    def before_release(self):
        pass
    def verify_public(self,root):
        url='https://'+self.site+'.web.app/'
        checks=['index.html','environment-config.js','environment.js','game.js','ui.js','style.css','cloud.js','firebase-session.js','assets/nemo36.webp','language.js','en42-00.js','en42-15.js','suppression.html']
        for _ in range(8):
            try:
                for p in checks:
                    with build_opener(NoRedirect).open(url+p,timeout=15) as res:
                        b=res.read()
                        if res.headers.get('Content-Encoding')=='gzip':b=gzip.decompress(b)
                        assert b==(root/p).read_bytes()
                with build_opener(NoRedirect).open(url+'__/firebase/init.json',timeout=15) as res:
                    assert json.load(res)['projectId']==self.project
                return True
            except (HTTPError,URLError,OSError,AssertionError,ValueError,KeyError):time.sleep(3)
        return False

def deploy(out,request,token,client=Hosting):
    root=Path(out)/'site';manifest_file=Path(out)/'manifest.json'
    r=json.loads(Path(request).read_text());m=json.loads(manifest_file.read_text())
    assert set(r)=={'target','manifestSha256','expectedVersion'}
    target=r['target'];assert target in ('pilot','staging','production')
    c=configs()[target]
    assert c['status'] in ('existing','configured') and c['payments'] is False
    assert (m['environment'],m['projectId'],m['hostingSite'])==(target,c['projectId'],c['hostingSite'])
    assert digest(manifest_file)==r['manifestSha256']
    actual={p.relative_to(root).as_posix():digest(p) for p in root.rglob('*') if p.is_file()}
    assert actual==m['files'],'Paquet altéré'
    h=client(c['projectId'],c['hostingSite'],token)
    site=h.api(h.endpoint);assert site['name'].split('/')[-1]==c['hostingSite']
    release,previous=h.current()
    assert previous==r['expectedVersion'],'La version distante a changé depuis la demande'
    if target=='pilot':assert previous and release.get('message')=='silk-society-pilot16','Pilote non reconnu'
    print('Version actuelle vérifiée ; transfert de',len(actual),'fichiers',flush=True)
    v=h.upload(root,m)
    assert h.current()[1]==previous,'Publication concurrente détectée'
    if isinstance(h,Hosting):
        h.before_release()
        assert h.current()[1]==previous,'Publication concurrente détectée'
    marker='silk-society-pilot16' if target=='pilot' else 'silk-society-'+target
    h.api(h.endpoint+'/channels/live/releases?'+urlencode({'versionName':v}),'POST',{'message':marker})
    assert h.current()[1]==v,'Activation de version non confirmée'
    assert h.verify_public(root),'Version activée ; contrôle public incomplet'
    print('Publication vérifiée sur https://'+c['hostingSite']+'.web.app/')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--out',type=Path,required=True);p.add_argument('--request',type=Path,required=True);a=p.parse_args()
    if not __debug__:raise SystemExit('Relancer sans optimisation.')
    r=json.loads(a.request.read_text())
    if 'catalogRevision' in r:
        from hosting45 import publish
        publish(a.out,r,os.environ.pop('FIREBASE_RELEASE_TOKEN'))
    else:deploy(a.out,a.request,os.environ.pop('FIREBASE_RELEASE_TOKEN'))
