"""Cross-tab bookmark, one visit per Brussels day and opt-out."""
from playwright.sync_api import sync_playwright
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
from threading import Thread
import os
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='public'))
Thread(target=srv.serve_forever,daemon=True).start()
url='http://127.0.0.1:%s/essai.html'%srv.server_port
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('TEST_CHROMIUM'))
 ctx=b.new_context(viewport={'width':360,'height':750})
 for i in [1,1,2,3,4,5,6,7]:
  p=ctx.new_page()
  p.set_default_timeout(7000)
  p.add_init_script('const Old=Date;window.Date=class extends Old{constructor(...a){super(...(a.length?a:[Date.UTC(2027,0,'+str(i)+',12)]))}}')
  p.goto(url)
  if p.locator('#rememberDevice').is_checked():
   p.get_by_text('Reprendre · Julian').click()
   p.locator('.continueBook').click()
   p.locator('.draw').wait_for()
   assert p.evaluate('reading.roll')==roll
  else:
   p.locator('#rememberDevice').check()
   p.get_by_text('Lord Julian').click()
   p.locator('.startStory').click()
   p.locator('[onclick="pickOrigin(0)"]').click()
   p.locator('[onclick="actBook(1)"]').click()
   p.locator('.draw').wait_for()
   roll=p.evaluate('reading.roll')
  assert p.evaluate('pearls()')==100+3*i+(15 if i>=7 else 0)
  p.get_by_text('‹ Bibliothèque').click()
  if i==7:
   p.screenshot(path='/tmp/mark15.jpg')
   p.get_by_text('Gagner des perles').click()
   p.get_by_text('Garder seulement dans cet onglet').click()
   assert p.evaluate('!localStorage.getItem(deviceKey) && !!sessionStorage.getItem(studyKey)')
  p.close()
 b.close()
srv.shutdown()
print('OK · marque-page, sept visites, reprise du tirage et suppression de la sauvegarde locale')
