"""Scénario hors ligne sur les fichiers exacts embarqués avec le pont Android simulé."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import shutil
root=Path(__file__).resolve().parents[1]/'android/build/bundled'
assert len(list((root/'assets').glob('*.webp')))==585
origin='https://silk-society.web.app'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for device in ('fr-BE','en-US'):
  p=b.new_page(locale=device,viewport={'width':360,'height':800})
  p.set_default_timeout(6000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
  def serve(route):
   url=route.request.url
   path=root/urlparse(url).path.lstrip('/')
   if path.name=="index.json":route.fulfill(path=Path(__file__).resolve().parents[1]/"editions/firebase/v1/index.json");return
   if url.startswith(origin+'/') and path.is_file():route.fulfill(path=path)
   else:errors.append(url);route.abort()
  p.route('**/*',serve)
  p.add_init_script('window.SilkDevice={laboratory:()=>false,reminders:l=>window.reminded=l}')
  p.goto(origin+'/index.html')
  assert not errors,errors
  assert 'V0.45' in p.inner_text('.fine')
  assert p.evaluate("!SilkEnvironment.study && !window.SilkStudy && SilkNotices.html(SilkLanguage.current(),'firebase').includes('https://silksociety.app/suppression.html')")
  assert p.evaluate("!window.Wallet41 && SilkEnvironment.enabled && !Mobile43.backPress()")
  def pick(action):p.locator('[data-do="'+action+'"]').first.click()
  pick('browse')
  assert p.locator('#modal').is_visible()
  pick('browse:F')
  hint='carnet' if device=='fr-BE' else 'journal'
  assert hint in p.inner_text('#modal .difficultyNote34')
  assert not p.locator('#modal details').count()
  assert p.evaluate('Mobile43.backPress()')
  pick('begin');pick('house:Ravenshade');pick('faces')
  p.locator('#name').fill('Rose')
  for a in ('face:23','talents','profile:4','sign','seal','vault:later'):pick(a)
  p.evaluate("invitation('R')")
  assert hint in p.inner_text('#modal .difficultyNote34')
  p.locator('#modal details summary').click()
  assert ('Charme' if device=='fr-BE' else 'Charm') in p.inner_text('#modal details')
  assert p.evaluate('modal.scrollWidth<=modal.clientWidth+1')
  pick('start:R');pick('pick:B')
  p.reload()
  assert p.evaluate("data.p.name==='Rose' && data.p.runs.R.history.length===1")
  pick('settings');pick('reminder43')
  assert p.evaluate('window.reminded')==device[:2]
  assert p.evaluate('Mobile43.backPress() && Mobile43.backPress() && data.page==="library"')
  assert not errors,errors
  print('Paquet Android',device,'· démarrage, 21 invitations, sauvegarde hors ligne, rappels et retour')
  p.close()
 b.close()
