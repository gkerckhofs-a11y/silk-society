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
        click('After Midnight')
        assert p.locator('.sBook').count()==1
        click('Mes livres')
        p.locator('.startStory').click()
        p.locator('[onclick="pickOrigin(1)"]').click()
        p.locator('.story .risk:not([disabled])').first.click()
        snapshot=p.evaluate('reading')
        click('Boudoir')
        click('Ma fiche')
        assert 'Équipement porté' in p.locator('.mLayout').inner_text()
        click('Boutique')
        click('Tenues')
        p.locator('.vRow button').nth(1).click()
        click('Acheter · 149 perles')
        p.locator('.pOffer').first.click()
        click('Simuler l’achat · 1,99 €')
        click('Revoir mon article')
        click('Confirmer · 149 perles')
        balance(104)
        click('‹ Tous les rayons')
        click('Personnages')
        click('Débloquer · 350 perles')
        click('Annuler')
        balance(104)
        click('Débloquer · 350 perles')
        click('Voir les packs')
        p.locator('.pOffer').nth(1).click()
        click('Simuler l’achat · 3,99 €')
        click('Revoir mon article')
        click('Confirmer · 350 perles')
        balance(104)
        other='Lord Julian' if model=='Lady Victoria' else 'Lady Victoria'
        p.locator('dialog').get_by_role('button',name='Jouer avec '+other).click()
        p.locator('.sPlayer',has_text=other).wait_for()
        assert p.evaluate('vState.gown===0 && !save.books && !save.owned.length && !hasSerial()')
        balance(104)
        assert p.evaluate('study.fields().second_personnage===1 && study.fields().perles_depensees===499')
        p.locator('.sPlayer').click()
        click('Jouer avec '+model)
        p.locator('.sPlayer',has_text=model).wait_for()
        p.reload()
        p.locator('.continueBook').click()
        p.locator('.story').wait_for()
        assert p.evaluate('vState.gown===1 && save.owned.length===1')
        assert p.evaluate('reading.id')==snapshot['id']
        assert p.evaluate('reading.roll||null')==snapshot.get('roll')
        balance(104)
        click('‹ Bibliothèque')
        click('Gagner des perles')
        assert 'Visite du jour' in p.locator('dialog').inner_text()
        click('Retour')
        click('After Midnight')
        click('Acheter · 250 perles')
        click('Voir les packs')
        p.locator('.pOffer').first.click()
        click('Simuler l’achat · 1,99 €')
        click('Revoir mon article')
        click('Confirmer · 250 perles')
        p.locator('.story').wait_for()
        balance(4)
        click('Bibliothèque')
        p.locator('.sPlayer').click()
        click('Jouer avec '+other)
        p.locator('.sPlayer',has_text=other).wait_for()
        balance(4)
        assert p.evaluate("!hasSerial() && study.fields().fins===0 && study.fields().suites_perles===250")
        assert not errors,errors
        print('OK',model,'offline' if offline else 'hosted',flush=True)
        p.close()
    browser.close()
server.shutdown()
