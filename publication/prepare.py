"""Reconstitue et contrôle le paquet publié avant tout accès à Google."""
from pathlib import Path, PurePosixPath
import hashlib, json, shutil, sys, zipfile

base = Path(__file__).resolve().parent
manifest = json.loads((base/'release.json').read_text())
target = Path(sys.argv[1]).resolve()
assert not target.exists(), "Le dossier de préparation existe"
target.mkdir(parents=True)
archive=target/'release.zip'
with archive.open('wb') as out:
    for piece in manifest['parts']:
        path=base/'paquet'/piece['name']
        content=path.read_bytes()
        assert len(content)==piece['size'] and hashlib.sha256(content).hexdigest()==piece['sha256'], path.name
        out.write(content)
assert hashlib.sha256(archive.read_bytes()).hexdigest()==manifest['sha256']
if '--publication' in sys.argv:
    assert (base/'PUBLISH').read_text().strip()==manifest['sha256'], "Le paquet n'est pas marqué pour publication"
with zipfile.ZipFile(archive) as z:
    names=z.namelist()
    assert len(names)==manifest['files'] and len(set(names))==len(names)
    assert not z.testzip()
    for name in names:
        path=PurePosixPath(name)
        assert not path.is_absolute() and '..' not in path.parts
        assert name in ('deploy-pilot.py','pilot-additions.rules') or name.startswith('public/pilot/')
    z.extractall(target)
for file in sorted((base/'tests').glob('*.cjs')):
    (target/'tests').mkdir(exist_ok=True)
    shutil.copyfile(file,target/'tests'/file.name)
(target/'Audit').mkdir(exist_ok=True)
shutil.copyfile(base/'Audit'/'acces.txt',target/'Audit'/'acces.txt')
print('Paquet vérifié',manifest['version'],len(names),'fichiers')
