"""Mobile purchase study on the hosted build or a file:// bundle."""
import os,sys,csv
from functools import partial
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='public'))
Thread(target=server.serve_forever,daemon=True).start()
offline=len(sys.argv)>1
url=Path(sys.argv[1]).resolve().as_uri() if offline else f'http://127.0.0.1:{server.server_port}/essai.html'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('TEST_CHROMIUM'))
    reports=[]
    for model in ['Lady Victoria','Lord Julian']:
        p=browser.new_page(viewport={'width':360,'height':800})
        errors=[]
        p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
        p.on('request',lambda r: errors.append(r.url[:70]) if r.url.startswith('http') and (offline or '127.0.0.1' not in r.url) else None)
        p.set_default_timeout(5000)
        def click(label):
            p.get_by_role('button',name=label,exact=True).click()
        def balance(n):
            assert p.evaluate('pearls()')==n
        p.goto(url)
        click(model)
        p.locator('.startStory').wait_for()
        p.set_default_timeout(10000)
        click('Gagner des perles')
        p.screenshot(path='/tmp/gains15.jpg')
        click('Retour')
        click('Boutique')
        p.screenshot(path='/tmp/market15screen.jpg')
        click('Bijouterie')
        assert p.evaluate('document.documentElement.scrollWidth<=360')
        before=p.evaluate('total(3)')
        p.locator('.mProduct').first.click()
        click('75 perles · Équiper')
        click('Confirmer · 75 perles')
        balance(28)
        assert p.evaluate('total(3)')==before+1
        click('‹ Tous les rayons')
        click('Revente')
        p.locator('.mSell').first.click()
        click('Annuler')
        balance(28)
        p.locator('.mSell').first.click()
        click('Revendre · 30 perles')
        p.evaluate('market.sell()')
        balance(58)
        click('Voir le rayon')
        assert '1 en stock' in p.locator('.mProduct').first.inner_text()
        assert p.evaluate('total(3)')==before
        click('Bibliothèque')
        p.locator('.startStory').click()
        p.locator('[onclick="pickOrigin(0)"]').click()
        p.evaluate('Math.random=()=>0')
        def choose(i):
            p.locator(f'[onclick="actBook({i})"]').click()
        if model=='Lord Julian':
            choose(1)
            click('Accepter le tirage')
        else:
            for i in [1,0,0,0,1,0,0]:choose(i)
        assert p.evaluate('save.keepsakes.length===1')
        click('Boudoir')
        click('Objets d’histoire')
        assert p.evaluate('document.documentElement.scrollWidth<=360')
        p.screenshot(path='/tmp/keepsake15.jpg')
        click('Découvrir la suite')
        click('Débloquer · 250 perles')
        click('Voir les packs')
        p.locator('.pOffer').nth(1).click()
        click('Simuler l’achat · 3,99 €')
        click('Revoir mon article')
        click('Confirmer · 250 perles')
        choose(0)
        choose(2)
        assert p.evaluate("reading.id==='x'")
        click('Bibliothèque')
        p.reload()
        p.locator('.continueBook').click()
        p.locator('.story').wait_for()
        assert p.evaluate("reading.id==='x' && study.fields().reventes===30")
        assert not errors,errors
        print('OK',model,'offline' if offline else 'hosted',flush=True)
        p.close()
    browser.close()
server.shutdown()
