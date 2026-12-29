#!/usr/bin/env python3
"""Construction déterministe du pilote. Aucun accès réseau, aucune donnée joueur."""
import argparse, hashlib, json, re, shutil
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'public/pilot'
VERSION='0.42'
CONFIG=ROOT/'config/environments.json'
ALLOWED=re.compile(r'(?:[\w-]+\.(?:html|css|js)|assets/[\w.-]+\.(?:webp|woff|txt)|vendor/[\w.-]+\.(?:js|txt))\Z')
def configs():
    data=json.loads(CONFIG.read_text())
    assert set(data)=={'local','pilot','staging','production'}
    domain=json.loads((ROOT/'config/domain.json').read_text())
    assert domain['target']=='pilot' and domain['host']=='silksociety.app'
    for k,v in data.items():
        if k!=domain['target']:
            assert not any(h==domain['host'] or h.endswith('.'+domain['host']) for h in v['hosts']), 'Domaine réservé à Silk Society'
    assert domain['host'] in data['pilot']['hosts']
    active=[v['projectId'] for v in data.values() if v['projectId']]
    assert len(set(active))==len(active),'Projets Firebase réutilisés'
    hosts=[h for v in data.values() for h in v['hosts']]
    assert len(hosts)==len(set(hosts)),'Domaines partagés entre environnements'
    assert data['local']['projectId']=='demo-silk-society' and data['local']['status']=='emulator'
    assert data['pilot']['projectId']=='silk-society'
    for k,v in data.items():
        assert v['payments'] is False, 'Paiements non implémentés'
        if v['status']=='planned':
            assert not v['projectId'] and not v['hostingSite'] and not v['hosts'] and not v['study']
        elif k!='local':
            assert v['status'] in ('existing','configured')
            assert v['projectId'] and v['hostingSite'] and v['hosts']
            assert not v['projectId'].startswith('demo-')
            assert all(re.fullmatch(r'[a-z0-9.-]+',h) for h in v['hosts'])
            assert v['hostingSite']+'.web.app' in v['hosts']
            if k=='production': assert not v['study']
    return data
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def build(env,out):
    config=configs()[env]
    out=Path(out).resolve()
    assert not out.exists(),f'Sortie déjà présente : {out}'
    site=out/'site';site.mkdir(parents=True)
    for p in sorted(SOURCE.rglob('*')):
        assert not p.is_symlink(),p
        if not p.is_file():continue
        rel=p.relative_to(SOURCE).as_posix()
        assert ALLOWED.fullmatch(rel),f'Fichier hors manifeste : {rel}'
        target=site/rel;target.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(p,target)
    (site/'environment-config.js').write_text('window.SilkEnvConfig = Object.freeze('+json.dumps({'environment':env,**config},separators=(',',':'),sort_keys=True)+');\n')
    files={p.relative_to(site).as_posix():digest(p) for p in sorted(site.rglob('*')) if p.is_file()}
    manifest={'version':VERSION,'environment':env,'projectId':config['projectId'],'hostingSite':config['hostingSite'],'status':config['status'],'files':files}
    (out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2,sort_keys=True)+'\n')
    print(f'{env} : {len(files)} fichiers, statut {config["status"]}, manifeste {digest(out/"manifest.json")}')
    return manifest
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--env',choices=('local','pilot','staging','production'),required=True)
    parser.add_argument('--out',required=True,type=Path)
    a=parser.parse_args();build(a.env,a.out)
