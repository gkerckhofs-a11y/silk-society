"""Langue du navigateur, choix local et indépendance du récit."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,shutil,threading
os.chdir(Path(__file__).resolve().parents[1]/'public/pilot')
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for device,width,lang in [('fr-BE',320,'fr'),('fr-FR',390,'fr'),('en-US',390,'en'),('nl-BE',320,'en'),('de-DE',1280,'en')]:
  p=b.new_page(locale=device,viewport={'width':width,'height':844})
  p.set_default_timeout(6000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(url)
  def pick(action):p.locator('[data-do="'+action+'"]').first.click()
  def choose(code):p.locator('[data-language42="'+code+'"]:visible').first.click()
  def check(code):
   assert p.locator('html').get_attribute('lang')==code
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   assert not errors,errors
  check(lang)
  assert p.locator('[data-do="begin"]').inner_text().strip().lower()==('créer mon personnage' if lang=='fr' else 'create my character')
  choose('en' if lang=='fr' else 'fr')
  p.reload();check('en' if lang=='fr' else 'fr')
  choose('auto');check(lang)
  assert p.evaluate("localStorage.getItem('silk.language42')")==None
  p.goto(url+'suppression.html');check(lang)
  assert p.locator('h1:visible').inner_text().lower()==('supprimer mon compte' if lang=='fr' else 'delete my account')
  choose('en');p.goto(url);check('en')
  pick('begin');pick('house:Ravenshade');pick('faces')
  p.locator('#name').fill('Rose')
  for a in ('face:23','talents','profile:4','sign','seal','vault:register'):pick(a)
  assert p.locator('#copy38').get_attribute('lang')=='en'
  p.locator('#summary38').click()
  assert 'Legal notice' in p.locator('#copy38').inner_text()
  pick('vault:read')
  assert 'confirmed' in p.locator('#ack38').inner_text().lower()
  pick('vault:later')
  p.evaluate("invitation('R')")
  assert 'forgery' in p.locator('#modal').inner_text()
  pick('privacy42:R')
  assert p.evaluate("data.quiet===true")
  assert 'Private scenes are hidden.' in p.locator('#modal').inner_text()
  pick('privacy42:R')
  pick('start:R')
  assert 'ten louis' in p.locator('.narration').inner_text().lower()
  pick('pick:B')
  before=p.evaluate("JSON.stringify(data.p)")
  pick('settings');choose('fr');check('fr')
  assert 'Préférences' in p.locator('#modalName').text_content()
  choose('en');pick('close');check('en')
  assert before==p.evaluate("JSON.stringify(data.p)")
  assert p.evaluate("data.p.name==='Rose'&&data.p.runs.R.history.length===1")
  p.reload();check('en')
  assert p.evaluate("data.p.runs.R.history.length===1")
  p.evaluate("Object.defineProperty(navigator,'languages',{value:['fr-CA']});dispatchEvent(new Event('languagechange'))")
  check('en')
  pick('settings');choose('auto');check('fr')
  p.evaluate("Object.defineProperty(navigator,'language',{value:'fr-CH'})")
  assert p.evaluate("SilkLanguage.detect({language:'fr_CH'})==='fr'&&SilkLanguage.detect({languages:['nl-BE','fr-BE']})==='en'")
  print('OK',device,width,'langue, profil, coffre, Merteuil, changement et reprise')
  p.close()
 b.close()
server.shutdown()
