"""Regression du miroir d'essai, sans aucune connexion à Firebase."""
import os
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='public'))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('TEST_CHROMIUM'))
    page=browser.new_page(viewport={'width':390,'height':844})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_default_timeout(5000)
    page.goto(f'http://127.0.0.1:{server.server_port}/portrait.html')
    def click(name):
        page.get_by_role('button',name=name,exact=True).click()
    def capture(name):
        page.wait_for_function("document.querySelector('.pMirror canvas').width!==300")
        if os.getenv('STUDIO_SHOTS'):
            page.screenshot(path='/tmp/'+name+'.jpg',quality=91,full_page=True)
    page.wait_for_load_state('networkidle')
    capture('first')
    click('Silhouette')
    click('Sablier')
    click('Nuit noire')
    page.wait_for_load_state('networkidle')
    capture('shape')
    click('Visage')
    click('Iris')
    click('Mémoriser')
    click('Coiffure')
    click('Chignon')
    click('Coloration')
    click('Cuivre')
    click('Yeux')
    click('Jade')
    click('Détails')
    click('Constellation')
    page.wait_for_load_state('networkidle')
    capture('details')
    click('Comparer')
    click('Adopter')
    assert 'Iris, Ambre, Boucles' in page.locator('.pMirror canvas').get_attribute('aria-label')
    click('↶ Annuler')
    assert 'Jade, Constellation' in page.locator('.pMirror canvas').get_attribute('aria-label')
    click('En pied')
    capture('full')
    click('Coiffure')
    click('Afro')
    page.set_viewport_size({'width':1100,'height':800})
    page.wait_for_function("document.querySelector('.pMirror canvas').width>410")
    capture('desktop')
    for w in [320,375,430,768,1200]:
        page.set_viewport_size({'width':w,'height':740})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),w
    assert not errors,errors
    browser.close()
server.shutdown()
