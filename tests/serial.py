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
        p.evaluate("save.books={[vStory]: {id:gentleman?'trial':'public',trail:[],items:[],edition:2,won:true}};persist()")
        click('Lire l’extrait gratuit')
        click('Débloquer · 250 perles')
        click('Annuler')
        assert p.evaluate('!hasSerial() && !save.books?.[serialId]')
        click('Lire l’extrait gratuit')
        click('Débloquer · 250 perles')
        click('Voir les packs')
        p.locator('.pOffer').first.click()
        click('Simuler l’achat · 1,99 €')
        click('Revoir mon article')
        click('Confirmer · 250 perles')
        p.locator('.story .risk').first.wait_for()
        assert p.evaluate('hasSerial() && reading.id==="a" && study.fields().achat_suite===1')
        balance(3)
        assert p.evaluate("reading.history.won && storyCore.relation(volume,reading).spark===1")
        p.reload()
        click('Reprendre l’épisode II')
        p.locator('.story .risk').first.wait_for()
        assert p.evaluate('document.documentElement.scrollWidth<=360')
        p.evaluate('Math.random=()=>0')
        def choose(i):
            p.locator(f'[onclick="actBook({i})"]').click()
        choose(0); choose(0); choose(0); choose(2); choose(1 if model=='Lady Victoria' else 0)
        click('Accepter le tirage')
        choose(0); choose(1 if model=='Lady Victoria' else 0)
        p.locator('[onclick="trainSerial(0)"]').click()
        assert p.evaluate('reading.path===0 && gained(pathways[0][0])===1')
        choose(0); choose(0); choose(0); choose(0); choose(0)
        p.locator('.loveEnd').wait_for()
        assert p.evaluate('reading.won && reading.id===(gentleman?"o":"n")')
        balance(83 if model=='Lord Julian' else 68)
        assert p.evaluate('study.fields().suites_perles===250 && study.fields().suite_fin===1 && study.fields().refus_suite===1')
        click('Relire cette nouvelle')
        p.locator('.story .risk').first.wait_for()
        assert p.evaluate('reading.path===0 && reading.id==="a" && hasSerial() && !reading.items.length')
        click('Bilan ›')
        click('Voir mon bilan')
        with p.expect_download() as downloaded: click('Exporter le CSV')
        raw=Path(downloaded.value.path()).read_bytes()
        if not offline:
            p.goto(url.replace('essai.html','resultats.html'))
            p.set_input_files('#files',[dict(name='suite.csv',mimeType='text/csv',buffer=raw)])
            p.get_by_text('1 séance(s) en mémoire',exact=False).wait_for()
            assert '250 perles' in p.locator('#serials').inner_text()
            assert '1,99 €' in p.locator('#metrics').inner_text()
        assert not errors,errors
        print('OK',model,'offline' if offline else 'hosted',flush=True)
        p.close()
    browser.close()
server.shutdown()
