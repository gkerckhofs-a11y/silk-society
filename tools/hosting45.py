"""Publication limitée au catalogue et à la notice du pilote existant."""
import gzip, hashlib, importlib.util, json, sys, re, shutil, subprocess, tempfile, time
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import build_opener
from urllib.error import HTTPError, URLError
from build import ROOT, build, digest, SOURCE
from shared47 import web, WEB_FILES

PROJECT='silk-society'
PILOT='31270224cef715a57156880b05c6f4b1350b0a52833d82c626afa6ed213110be'
from gallery49 import ATLASES
PREVIOUS_49={'index.html': 'ae13a893b56ee41df8f44e317ebf23cf9aa325f1a18476f3e29f974a67ba3dc4',
    'ui.js': 'c67ab141ca8849c2b03c1b07733a1d46daa3a48a2dd8350c7fe3c5fe2b671036',
    'style.css': 'd4492fbaa8a1479bdc6c5625d0662aec459a51d7544e3e4c281bca55b00c2819',
    'society.js': 'f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb',
    'cloud.js': '4c479d7cb45ea1c29af7e55ce361be35fd634187bd03a1810f14733f2a4282c0',
    'game.js': '95c9e7d3266965e5fd65bda0c9d3509dd5c10c504ed0a8022b761de6cd160077'}
REQUEST=ROOT/'releases/request.json'
INDEX='editions/v1/index.json'
NOTICE='confidentialite.html'
SPEC=importlib.util.spec_from_file_location('hosting',ROOT/'tools/deploy-hosting.py')
hosting=importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(hosting)

def package(out):
    m=build('pilot',out)
    assert digest(out/'manifest.json')==PILOT,'Version web différente du pilote vérifié'
    site=out/'site'
    m['version']=web(site)
    m['files'].update({name:digest(site/name) for name in WEB_FILES|ATLASES})
    subprocess.run(['node',str(ROOT/'tools/catalog44.cjs')],check=True)
    (site/NOTICE).write_bytes(subprocess.check_output(['node',str(ROOT/'tools/privacy45.cjs')]))
    directory=ROOT/'editions/firebase/v1'
    dest=(site/INDEX).parent
    dest.mkdir(parents=True)
    for f in directory.iterdir():
        assert not f.is_symlink() and f.is_file()
        if f.name!='index.json':
            assert re.fullmatch('[a-f0-9]{64}[.](webp|json)',f.name) and digest(f)==f.stem
        shutil.copyfile(f,dest/f.name)
    m['files'].update({f.relative_to(site).as_posix():digest(f) for f in [site/NOTICE,*dest.iterdir()]})
    (out/'manifest.json').write_text(json.dumps(m,sort_keys=True,indent=2)+'\n')
    return {'target':'pilot','expectedPilot':PILOT,'manifestSha256':digest(out/'manifest.json'),
            'hostingMode':'preserve-live-v2','webVersion':m['version'],'catalogRevision':json.loads((site/INDEX).read_bytes())['revision']}

def public(path,host=PROJECT+'.web.app'):
    with build_opener(hosting.NoRedirect).open('https://'+host+'/'+path,timeout=25) as r:
        content=r.read()
        return gzip.decompress(content) if r.headers.get('Content-Encoding')=='gzip' else content

def listing(client,version):
    assert re.fullmatch(r'(?:projects/(?:silk-society|563266151591)/)?sites/silk-society/versions/[\w-]+',version)
    files={}
    query={'pageSize':1000}
    while True:
        page=client.api(client.base+version+'/files?'+urlencode(query))
        for f in page['files']:
            assert f['path'].startswith('/') and f['path'][1:] not in files
            files[f['path'][1:]]=f['hash']
        if not page.get('nextPageToken'):return files
        query['pageToken']=page['nextPageToken']

def additions(site,files):
    """Préserver chaque fichier hors interface, catalogue et notice."""
    allowed={NOTICE,INDEX}
    for path in (site/INDEX).parent.iterdir():
        if path.name=='index.json':continue
        assert re.fullmatch('[a-f0-9]{64}[.](webp|json)',path.name) and digest(path)==path.stem
        name=path.relative_to(site).as_posix()
        if name in files:
            assert public(name)==path.read_bytes(),'Édition existante différente'
        else:allowed.add(name)
    return allowed

def compare(site,files):
    local={p.relative_to(site).as_posix() for p in site.rglob('*') if p.is_file()}
    extra=set(files)-local
    print('Inventaire Hosting',len(files),'fichiers dont',len(extra),'supplémentaires conservés',flush=True)
    assert files and all(re.fullmatch('[a-f0-9]{64}',v) for v in files.values()),'Empreinte invalide'
    missing={f for f in local-set(files) if f not in ATLASES|{NOTICE} and not f.startswith('editions/')}
    assert not missing,('Fichiers du pilote manquants',len(missing),sorted(missing)[:3],sorted(extra)[:3])
    for n in ATLASES&files.keys():
        assert public(n)==(site/n).read_bytes(),'Portrait distant différent'
    if INDEX in files:
        old=public(INDEX)
        if old!=(site/INDEX).read_bytes():
            assert json.loads(old)['revision']<json.loads((site/INDEX).read_bytes())['revision'],'Révision en ligne plus récente ou concurrente'
        else:
            assert NOTICE in files and public(NOTICE)==(site/NOTICE).read_bytes(),'Notice modifiée'
            assert additions(site,files)=={INDEX,NOTICE},'Édition publique incomplète'
            return ATLASES<=files.keys()
    else:
        assert NOTICE not in files,'Notice déjà présente sans catalogue'
    return False

class CatalogHosting(hosting.Hosting):
    def upload(self,root,manifest):
        # Reprendre à l’identique les chemins et empreintes de la version active.
        live=self.api(self.base+self.previous)
        assert live['status']=='FINALIZED' and live.get('config'), 'Configuration Hosting indisponible'
        opts={'config':live['config'],'labels':live.get('labels',{})}
        files=self.original.copy()
        blobs={}
        for name in sorted(additions(root,files)|WEB_FILES|ATLASES):
            path=root/name
            assert digest(path)==manifest['files'][name]
            content=gzip.compress(path.read_bytes(),compresslevel=9,mtime=0)
            sha=hashlib.sha256(content).hexdigest()
            files[name]=sha
            blobs[sha]=content
        assert all(files[k]==v for k,v in self.original.items() if k not in WEB_FILES|{INDEX,NOTICE})
        version=self.upload_paths(opts,{'/'+k:v for k,v in files.items()},blobs)
        assert listing(self,version)==files,'Inventaire du brouillon différent, activation annulée'
        assert self.api(self.base+version)['config']==opts['config'],'Configuration du brouillon différente'
        print('Brouillon vérifié',len(files),'fichiers, configuration identique',flush=True)
        return version

def verify(site):
    for attempt in range(8):
        try:
            if all(public(f,host)==(site/f).read_bytes() for host in (PROJECT+'.web.app','silksociety.app')
                   for f in [INDEX,NOTICE,'suppression.html',*sorted(WEB_FILES|ATLASES)]):
                print('SILK-45-OK · https://silk-society.web.app/'+INDEX,flush=True)
                return
        except (HTTPError,URLError,OSError):pass
        time.sleep(3)
    raise RuntimeError('Contrôle public incomplet. Vérifier la version dans Hosting avant toute autre action.')

def publish(out,r,token):
    assert __debug__ and r==json.loads(REQUEST.read_text()) and digest(out/'manifest.json')==r['manifestSha256']
    h=hosting.Hosting(PROJECT,PROJECT,token)
    release,previous=h.current()
    assert previous and release.get('message')=='silk-society-pilot16'
    print('Version initiale',previous,flush=True)
    site=out/'site'
    # Accept only the known pre-upgrade interface or the exact new one.
    current={name:public(name) for name in WEB_FILES}
    ready=all(current[n]==(site/n).read_bytes() for n in WEB_FILES)
    if not ready:
        assert all(hashlib.sha256(current[n]).hexdigest()==PREVIOUS_49[n] for n in WEB_FILES),'Interface concurrente'
        with tempfile.TemporaryDirectory() as td:
            build('pilot',Path(td)/'baseline')
            for name,body in current.items():
                (Path(td)/'baseline/site'/name).write_bytes(body)
            assert h.verify_public(Path(td)/'baseline/site'),'Pilote différent'
    else:
        assert h.verify_public(site),'Version distante différente'
    original=listing(h,previous)
    if not compare(site,original) or not ready:
        def client(project,name,credential):
            instance=CatalogHosting(project,name,credential)
            instance.previous=previous
            instance.original=original
            return instance
        req=out/'activation.json'
        req.write_text(json.dumps({'target':'pilot','expectedVersion':previous,'manifestSha256':r['manifestSha256']}))
        hosting.deploy(out,req,token,client)
    verify(site)

if __name__=='__main__':
    if not __debug__:raise SystemExit('Relancer sans optimisation.')
    with tempfile.TemporaryDirectory() as tmp:
        out=Path(tmp)/'pilot'
        r=package(out)
        if sys.argv[1:]==["--prepare"]:
            REQUEST.write_text(json.dumps(r,indent=2)+"\n")
            print("Demande préparée hors ligne",r["manifestSha256"])
            sys.exit(0)
        if sys.argv[1:]:raise SystemExit("Option inconnue")
        assert r==json.loads(REQUEST.read_text()),'Paquet non validé'
        token=subprocess.check_output(['gcloud','auth','print-access-token'],text=True).strip()
        assert token
        publish(out,r,token)
