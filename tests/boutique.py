"""Essayage libre et bal, en dehors du compte."""
import os
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='public'))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('TEST_CHROMIUM'))
    root='http://127.0.0.1:'+str(server.server_port)+'/'
    page=browser.new_page(viewport={'width':360,'height':800})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    def purchase(name):
        page.locator('.sku').filter(has_text=name).click()
        page.get_by_role('button',name='Acquérir').click(timeout=10000)
        page.get_by_role('button',name='Confirmer ·').click()
        assert page.evaluate('bill()===0 && save.owned.includes('+repr(name)+')')
        page.locator('nav button').first.click()
    for skin,clothes,accessory,expected in [
        ('5,3,4,1,3,2,1,4','Velours émeraude','Diadème rosé',[3,4,1,0]),
        ('3,3,3,1,2,2,1,4,1','Gilet indigo','Montre argent',[4,0,1,3])]:
        page.goto(root+'boutique.html#0,2,0,0,0,0,0,0'+(',1' if skin.count(',')==8 else ''))
        purchase(clothes)
        purchase(accessory)
        page.goto(root+'portrait.html#entree')
        page.goto(root+'boutique.html#'+skin)
        page.locator('nav button').nth(1).click()
        label=page.locator('.figure canvas').get_attribute('aria-label')
        assert clothes in label and accessory in label
        assert page.evaluate('[worn,bill(),save.spent]')==[expected,0,405 if expected[0]==3 else 355]
        assert page.evaluate('document.documentElement.scrollWidth<=360')
    page.goto(root+'bal.html')
    page.locator('.suitor').first.click()
    for i in page.evaluate('save.dance.code'):
        page.locator(f'button[onclick="dancePick({i})"]').click()
    page.locator('button[onclick="tryDance()"]').click()
    page.get_by_text('Premier cœur',exact=False).first.wait_for()
    assert not errors,errors
    print('OK · essayages, achats par collection, changement de modèle, solde et bal')
    browser.close()
server.shutdown()
