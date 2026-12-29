"""Publication limitée au catalogue et à la notice du pilote existant."""
import gzip, hashlib, importlib.util, json, sys, re, shutil, subprocess, tempfile, time
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import build_opener
from urllib.error import HTTPError, URLError
from concurrent.futures import ThreadPoolExecutor
from build import ROOT, build, digest

PROJECT='silk-society'
PILOT='31270224cef715a57156880b05c6f4b1350b0a52833d82c626afa6ed213110be'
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
            'catalogRevision':json.loads((site/INDEX).read_bytes())['revision']}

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

def compare(site,files):
    local={p.relative_to(site).as_posix() for p in site.rglob('*') if p.is_file()}
    assert set(files)<=local,'Des fichiers en ligne seraient supprimés'
    assert all(f in files for f in local if f!=NOTICE and not f.startswith('editions/'))
    def check(f):
        if f in (NOTICE,INDEX):return
        raw=(site/f).read_bytes()
        z=gzip.compress(raw,compresslevel=9,mtime=0)
        # Python utilise 3 ou 255 pour le champ OS selon sa version.
        hashes={hashlib.sha256(z[:9]+bytes([i])+z[10:]).hexdigest() for i in [3,255]}
        if files[f] not in hashes:assert public(f)==raw,'Écart sur '+f
    with ThreadPoolExecutor(5) as pool:list(pool.map(check,files))
    if INDEX in files:
        old=public(INDEX)
        if old!=(site/INDEX).read_bytes():
            assert json.loads(old)['revision']<json.loads((site/INDEX).read_bytes())['revision'],'Révision en ligne plus récente ou concurrente'
        else:
            assert NOTICE in files and public(NOTICE)==(site/NOTICE).read_bytes(),'Notice modifiée'
            return True
    else:
        assert NOTICE not in files,'Notice déjà présente sans catalogue'
    return False

def verify(site):
    for attempt in range(8):
        try:
            if all(public(f,host)==(site/f).read_bytes() for host in (PROJECT+'.web.app','silksociety.app')
                   for f in (INDEX,NOTICE,'suppression.html')):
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
    assert h.verify_public(site),'Pilote différent'
    if not compare(site,listing(h,previous)):
        req=out/'activation.json'
        req.write_text(json.dumps({'target':'pilot','expectedVersion':previous,'manifestSha256':r['manifestSha256']}))
        hosting.deploy(out,req,token)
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
