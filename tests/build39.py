import importlib.util, tempfile, pathlib, hashlib, json
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('build',ROOT/'tools/build.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
with tempfile.TemporaryDirectory() as d:
 d=pathlib.Path(d)
 builds={name:m.build(name,d/name) for name in ('local','pilot','staging','production')}
 a=m.build('pilot',d/'pilot-again')
 assert a==builds['pilot']
 assert (d/'pilot/manifest.json').read_bytes()==(d/'pilot-again/manifest.json').read_bytes()
 for env,data in builds.items():
  site=d/env/'site'
  for f,h in data['files'].items():assert hashlib.sha256((site/f).read_bytes()).hexdigest()==h
  assert len(data['files'])==sum(f.is_file() for f in (ROOT/'public/pilot').rglob('*'))
  assert not any(x.startswith('tests/') or x.startswith('config/') for x in data['files'])
  source=(site/'ui.js').read_text();assert "silk.season16.v1" in source and "V0.42" in source
  if env in ('staging','production'):assert data['projectId'] is None and data['status']=='planned'
 for env,data in builds.items():
  diffs={k for k in data['files'] if data['files'][k]!=builds['pilot']['files'][k]}
  assert diffs <= {'environment-config.js'}
rules=(ROOT/'config/firestore.rules').read_text()
assert (ROOT/'pilot-additions.rules').read_text() in rules
assert 'match /vault21/{uid}' in rules
print('OK quatre paquets déterministes, séparation des projets et sauvegarde compatible pilote')
