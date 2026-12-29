from playwright.sync_api import sync_playwright
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import threading,os,shutil
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1]/"public/pilot")
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for width,height in [(320,640),(390,844),(1280,800)]:
  p=b.new_page(locale='fr-BE',viewport={'width':width,'height':height})
  p.set_default_timeout(7000);errors=[]
  p.on('pageerror',lambda err:errors.append(str(err)))
  p.goto(base+'/suppression.html')
  assert p.locator('h1:visible').inner_text()=='Supprimer mon compte'
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  assert p.locator('a[href^="mailto:"]').count()>=2
  p.locator('a.primary:visible').click()
  p.locator('#mail21').wait_for()
  assert p.locator('dialog').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
  p.locator('[data-do="vault:forgot"]').click()
  assert p.locator('[data-do="vault:reset"]').is_visible()
  p.locator('#modal [data-do="close"]').click()
  def do(a):p.locator('[data-do="'+a+'"]').first.click()
  for a in ('begin','house:Ravenshade','faces'):do(a)
  p.locator('#name').fill('Camille')
  for a in ('face:23','talents','profile:4','sign','seal','vault:register'):do(a)
  assert not p.locator('#auto40').is_checked()
  assert p.locator('dialog').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
  do('vault:reveal');assert p.locator('#pass21').get_attribute('type')=='text'
  p.locator('#summary38').click();do('vault:en');do('vault:read')
  assert p.locator('#ack38').inner_text().endswith('Lecture confirmée')
  assert not errors,errors
  print('OK',width,'suppression, connexion, récupération, inscription, contrôles et mise en page')
  p.close()
 b.close()
server.shutdown()
