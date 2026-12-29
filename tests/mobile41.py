"""Parcours réel dans Chrome contre Auth, le serveur local et Firestore émulés."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
assert os.environ['FIREBASE_AUTH_EMULATOR_HOST']=='127.0.0.1:9099'
os.chdir(Path(__file__).resolve().parents[1]/'public/pilot')
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8080),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for width in (320,390,1280):
  page=b.new_page(locale='fr-BE',viewport={'width':width,'height':800})
  page.set_default_timeout(12000)
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto('http://127.0.0.1:8080/')
  def action(k):
   page.locator('[data-do="'+k+'"]').first.click()
  def check():
   assert page.locator('dialog').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   assert not errors,errors
  action('vault:open')
  page.locator('#mail21').fill(os.environ['TEST_EMAIL'])
  page.locator('#pass21').fill(os.environ['TEST_PASS'])
  action('vault:login')
  action('economy:restore')
  if width==320:
   action('economy:welcome')
   action('economy:quote:item.sage')
   page.get_by_text('Solde après achat · 105').wait_for()
   check()
   action('economy:confirm:item.sage')
   action('economy:quote:secret.LE')
   page.get_by_text('Solde après achat · 55').wait_for()
   action('economy:confirm:secret.LE')
  page.get_by_text('55 perles de test',exact=True).wait_for()
  check()
  action('economy:read:secret.LE')
  page.locator('#modal .narration').wait_for()
  check()
  action('economy:restore')
  action('economy:read:item.sage')
  page.locator('#modal img').first.wait_for()
  check()
  print('OK · registre, objet et lettre sur',width,'px')
  page.close()
 b.close()
server.shutdown()
