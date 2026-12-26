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
        p.screenshot(path='/tmp/study11.jpg')
        click(model)
        p.locator('.startStory').wait_for()
        balance(103)
        assert not errors,errors
        click('Boutique')
        click('Tenues')
        p.locator('.vRow button').last.click()
        click('Acheter · 399 perles')
        p.locator('.pOffer').first.wait_for()
        p.screenshot(path='/tmp/packs11.jpg')
        p.locator('.pOffer').first.click()
        click('Annuler')
        balance(103)
        p.locator('.pOffer').nth(1).click()
        click('Simuler l’achat · 3,99 €')
        p.evaluate('pearlShop.confirm(2)')
        balance(453)
        click('Revoir mon article')
        click('Confirmer · 399 perles')
        balance(54)
        p.reload()
        p.locator('.startStory').wait_for()
        assert p.evaluate('vState.gown===3 && save.owned.length===1')
        balance(54)
        click('Boutique')
        click('Objets')
        p.locator('.vRack button').nth(5).click()
        click('200 perles · Équiper')
        p.locator('.pOffer').first.click()
        click('Simuler l’achat · 1,99 €')
        click('Revoir mon article')
        click('Confirmer · 200 perles')
        balance(4)
        assert p.evaluate('vState.slots.includes(5)')
        click('Bibliothèque')
        p.locator('.startStory').click()
        p.locator('.risk').first.wait_for()
        click('‹ Bibliothèque')
        click('Bilan ›')
        p.select_option('#intent',label='non')
        click('Voir mon bilan')
        with p.expect_download() as downloaded: click('Exporter le CSV')
        reports.append(Path(downloaded.value.path()).read_bytes())
        with open(downloaded.value.path(),encoding='utf-8-sig') as file:
            row=next(csv.DictReader(file,delimiter=';'))
            assert [row[k] for k in ['packs_confirmes','annulations','centimes_simules','perles_depensees','solde','intention']]==['2','1','598','599','4','non'],row
        p.once('dialog',lambda d:d.accept())
        click('Nouvel essai')
        p.locator('.studyModels').wait_for()
        assert p.evaluate('!sessionStorage.getItem(studyKey)')
        assert not errors,errors
        print('OK',model,'offline' if offline else 'hosted',flush=True)
        p.close()
    if not offline:
        p=browser.new_page(viewport={'width':390,'height':844})
        p.set_default_timeout(5000)
        p.goto(url)
        p.locator('.studyModels button').first.click()
        p.locator('.startStory').wait_for()
        click('Bilan ›')
        click('Voir mon bilan')
        with p.expect_download() as downloaded: click('Exporter le CSV')
        no_buy=Path(downloaded.value.path()).read_bytes()
        p.goto(url.replace('essai.html','resultats.html'))
        def data(i,raw):
            return dict(name=str(i)+'.csv',mimeType='text/csv',buffer=raw)
        p.set_input_files('#files',[data(i,raw) for i,raw in enumerate([*reports,no_buy,no_buy,b'bad'])])
        p.get_by_text('3 séance(s) en mémoire',exact=False).wait_for()
        assert '67 %' in p.locator('#metrics').inner_text()
        assert '11,96 €' in p.locator('#metrics').inner_text()
        assert '1 doublon' in p.locator('#status').inner_text() and '1 rejet' in p.locator('#status').inner_text()
        p.select_option('#model','victoria')
        assert '50 %' in p.locator('#metrics').inner_text()
        assert '5,98 €' in p.locator('#metrics').inner_text()
        p.screenshot(path='/tmp/analytics11.jpg')
        click('Vider la sélection')
        assert '0,00 €' in p.locator('#metrics').inner_text()
        print('OK · synthèse avec refus, doublon, fichier invalide et filtre')
    browser.close()
server.shutdown()
