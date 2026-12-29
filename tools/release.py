"""Contrôle d'une demande de publication versionnée. Ne contacte aucun service."""
import argparse, json, re
from pathlib import Path
from build import ROOT,configs,build,digest
def prepare(request,out):
    r=json.loads(Path(request).read_text())
    if 'catalogRevision' in r:
        from hosting45 import package
        if not __debug__ or package(Path(out))!=r:raise ValueError('Demande de catalogue non conforme')
        return r,configs()['pilot']
    assert set(r)=={'target','manifestSha256','expectedVersion'},'Demande de publication incomplète'
    target=r['target'];assert target in ('pilot','staging','production')
    c=configs()[target]
    assert c['status'] in ('existing','configured'),'Projet non activé'
    expected=r['expectedVersion']
    assert expected is None or re.fullmatch(r'(?:projects/[\w-]+/)?sites/'+re.escape(c['hostingSite'])+r'/versions/[\w-]+',expected), 'Version précédente invalide'
    if target=='pilot': assert expected is not None, 'Une version du pilote existe déjà'
    build(target,out)
    assert digest(Path(out)/'manifest.json')==r['manifestSha256'],'Manifeste différent de la demande approuvée'
    return r,c
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--request',type=Path,required=True);p.add_argument('--out',type=Path,required=True)
    a=p.parse_args();r,c=prepare(a.request,a.out)
    print('Cible autorisée',r['target'],c['projectId'])
