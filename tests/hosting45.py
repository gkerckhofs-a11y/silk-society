"""Contrôle du paquet réel sans compte Google, avec inventaire Hosting simulé."""
import gzip, hashlib, json, pathlib, sys, tempfile
from unittest.mock import patch
ROOT=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
import hosting45 as h
from release import prepare
with tempfile.TemporaryDirectory() as tmp:
    out=pathlib.Path(tmp)/'pilot'
    r,c=prepare(h.REQUEST,out)
    assert c['projectId']=='silk-society'
    site=out/'site'
    assert r['catalogRevision']==json.loads((site/h.INDEX).read_text())['revision']
    html=(site/h.NOTICE).read_text()
    assert all(x in html for x in ('Politique de confidentialité','Privacy policy','https://silksociety.app/suppression.html'))
    assert '<script' not in html.lower()
    src=(ROOT/'android/src/main/java/app/silksociety/game/Source44.java').read_text()
    assert 'https://silk-society.web.app/editions/v1/' in src and 'githubusercontent' not in src
    files={p.relative_to(site).as_posix():hashlib.sha256(gzip.compress(p.read_bytes(),mtime=0,compresslevel=9)).hexdigest()
           for p in site.rglob('*') if p.is_file()}
    with patch.object(h,'public',lambda f:(site/f).read_bytes()):
        assert h.compare(site,files)
        del files[h.INDEX],files[h.NOTICE]
        assert not h.compare(site,files)
        files['.well-known/extra.json']='a'*64
        assert not h.compare(site,files)
        try:h.compare(site,dict(files,unexpected='x'))
        except AssertionError:pass
        else:raise AssertionError('Écrasement possible')
    class Mock(h.CatalogHosting):
        previous='sites/silk-society/versions/initial'
        original=files
        draft='sites/silk-society/versions/draft'
        config={'headers':[{'glob':'**','headers':{'Cache-Control':'no-cache'}}]}
        wrong=False
        def api(self,url,method='GET',data=None,retry=False):
            if url in (self.base+self.previous,self.base+self.draft):
                return {'status':'FINALIZED','config':self.config}
            if url==self.endpoint+'/versions' and method=='POST':
                assert data['config']==self.config
                self.content={}
                return {'name':self.draft}
            if url.endswith(':populateFiles'):
                assert len(data['files'])<=1000
                self.content.update(data['files'])
                return {}
            if method=='PATCH':return {}
            assert '/files?' in url
            return {'files':[{'path':k,'hash':v} for k,v in self.content.items()
                             if not (self.wrong and k=='/.well-known/extra.json')]}
    service=Mock(h.PROJECT,h.PROJECT,'test')
    manifest=json.loads((out/'manifest.json').read_text())
    assert service.upload(site,manifest)==service.draft
    assert len(service.content)==len(files)+2
    assert all(service.content['/'+k]==v for k,v in files.items())
    service.wrong=True
    try:service.upload(site,manifest)
    except AssertionError as e:assert 'brouillon' in str(e)
    else:raise AssertionError('Suppression non détectée')
    with patch.object(h,'public',lambda f:b'{"revision":999999}'):
        try:h.compare(site,{**files,h.INDEX:'b'*64})
        except AssertionError:pass
        else:raise AssertionError('Retour en arrière possible')
print('OK · vérification du catalogue Firebase, du site existant et de la notice')
