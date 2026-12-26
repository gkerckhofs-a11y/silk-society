"""Parcours local uniquement, avec les émulateurs Firebase déjà lancés."""
import os
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from uuid import uuid4
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='public'))
Thread(target=server.serve_forever,daemon=True).start()
email = str(uuid4()) + '@example.test'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('TEST_CHROMIUM'))
    for first in [True,False]:
        page = browser.new_page(viewport={'width':390,'height':844})
        page.set_default_timeout(9000)
        page.on('pageerror',lambda err: print('Erreur',err))
        page.on('console',lambda msg: print('console',msg.text[:140]) if msg.type=='error' else None)
        page.goto('http://127.0.0.1:'+str(server.server_port)+'/#blackwood')
        def click(text):
            page.get_by_role('button',name=text,exact=True).click()
        if first:
            click('Créer mon compte')
        page.locator('[name=email]').fill(email)
        page.locator('[name=password]').fill('fiction-test')
        page.locator('#access button').click()
        if first:
            page.locator('#first').fill('Élodie')
            click('Coiffure')
            click('Chignon')
            click('Choisir mes talents ›')
            click('Diminuer Audace')
            click('Augmenter Charme')
            click('Vérifier ma fiche ›')
            click('Créer définitivement Lady Élodie')
            page.locator('main h1').first.wait_for(state='attached')
            page.get_by_role('button',name='Lui écrire').click()
        page.get_by_text('Une main étrangère',exact=True).wait_for()
        assert 'Élodie' in page.locator('main').inner_text()
        page.get_by_text('Enregistré · Mon compte',exact=True).wait_for()
        page.get_by_text('Enregistré · Mon compte',exact=True).click()
        click('Se déconnecter')
        page.locator('[name=email]').wait_for()
        page.close()
    print('OK · inscription, création définitive, sauvegarde et reprise dans un second navigateur')
    browser.close()
server.shutdown()
