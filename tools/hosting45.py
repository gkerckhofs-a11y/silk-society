"""Publication limitée au catalogue et à la notice du pilote existant."""
import gzip, hashlib, importlib.util, json, sys, re, shutil, subprocess, tempfile, time
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import build_opener
from urllib.error import HTTPError, URLError
from build import ROOT, build, digest, SOURCE
from shared47 import web, WEB_FILES
from art52 import SAGA_ART, stage_illustrations

PROJECT='silk-society'
PILOT='31270224cef715a57156880b05c6f4b1350b0a52833d82c626afa6ed213110be'
from gallery49 import ATLASES
PREVIOUS_51={
    "index.html": "d729f4997306d8787506fab08753c90bb927af9712e391e7e61185b90007d678",
    "ui.js": "834a3f9db0602a0c41d7d7c285325c33f320cf9249adbeb43b5311ea95f49bd8",
    "style.css": "2dc60f0e8d043c7bf05857cf4a02bbfa632342a0a554334480ec09f1ba94c99e",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "6b0e4a9a4c4b9014a9f1e4ba79cf5254af04b70b5184af48bf202af07a39e792",
    "game.js": "1e87cb660bcc91f524caaa2e78e36a6efa655708cb52060759946a9dcb3eab7b",
    "season.js": "6990d2a6f577ddc2dc6961fe38223eb0fe8eff5ec2324eb850ef65191d2f4938"
}
PREVIOUS_52={
    "index.html": "119eb43a0f19fd8defa94fde57a1f4ebf702257d267877a8af34287ef3b7b878",
    "ui.js": "b8061e4d492a3ea4b280900780db38412e62062517690b0348f3797e334bd706",
    "style.css": "f4f43434cd7898c1545df2320c495ec2283c22de0a02724334fee5e0182e72ad",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "6b0e4a9a4c4b9014a9f1e4ba79cf5254af04b70b5184af48bf202af07a39e792",
    "game.js": "4e8f6b3a41993fa4cbe8e6970af430d89d7bf761304b283c610d877a36aa95cd",
    "season.js": "15fd78a092b201e60fd9dbcf6fc86b1ea0072fcfcc944a48861c37d060a4b12e"
}
PREVIOUS_53={
    "index.html": "0780e4f54daddf74b216ed91f5ff7aea10b2fba8cf2096a17e1b6e4c13ee9559",
    "ui.js": "d960978c49f73e5b1af849424612e266ce615a2fef0e300f07852ec4b8ac4211",
    "style.css": "8c07ea4361a89483598a9b4baced2230b63641c229a025c3f8424df1729be91b",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "a68e05dde80aff42b1d1a6cca147caa7bfd567d286800211548e8d9672f1b138",
    "game.js": "d433f8bd16d70419141f40f397276086ab03f9e3923b72f1a0f4dc168bc39595",
    "season.js": "bc62e362aad970b2f72807ce63ac3c1a905cd9edd142efcbce234755f1288e5b"
}
PREVIOUS_54={
    "index.html": "ee851fa8f23a901f475b2ee38bf34d25a24c7b4f4357bdc3adcd1545dcf2e783",
    "ui.js": "a982cfa21d1844eccf5a2aa54c119800351edd3990cb23fc19f478d20d677333",
    "style.css": "7e3b5bfc89ed61b81ad1ab2ef1b2f726dba047caf62af5d152878ffeb0054284",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "c3253740291f10e7597f574b5d84c7c28c036fb74b20374c49ced20da40177ff",
    "game.js": "933e855c637b83f383eecc2d1d29323bf3b8bb6d259695e7242cc6c47e749ca6",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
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
    stage_illustrations(site)
    m['files'].update({name:digest(site/name) for name in WEB_FILES|ATLASES|SAGA_ART})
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
    missing={f for f in local-set(files) if f not in ATLASES|SAGA_ART|{NOTICE} and not f.startswith('editions/')}
    assert not missing,('Fichiers du pilote manquants',len(missing),sorted(missing)[:3],sorted(extra)[:3])
    for n in (ATLASES|SAGA_ART)&files.keys():
        assert public(n)==(site/n).read_bytes(),('Illustration distante différente',n)
    if INDEX in files:
        old=public(INDEX)
        if old!=(site/INDEX).read_bytes():
            assert json.loads(old)['revision']<json.loads((site/INDEX).read_bytes())['revision'],'Révision en ligne plus récente ou concurrente'
        else:
            assert NOTICE in files and public(NOTICE)==(site/NOTICE).read_bytes(),'Notice modifiée'
            assert additions(site,files)=={INDEX,NOTICE},'Édition publique incomplète'
            return (ATLASES|SAGA_ART)<=files.keys()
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
        # Add new illustrations only. Preserve existing hashes, including old atlases.
        new_images=(ATLASES|SAGA_ART)-files.keys()
        for name in sorted(additions(root,files)|WEB_FILES|new_images):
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
                   for f in [INDEX,NOTICE,'suppression.html',*sorted(WEB_FILES|ATLASES|SAGA_ART)]):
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
        fingerprints={n:hashlib.sha256(current[n]).hexdigest() for n in WEB_FILES}
        assert fingerprints in (PREVIOUS_51,PREVIOUS_52,PREVIOUS_53,PREVIOUS_54),'Interface concurrente'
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
