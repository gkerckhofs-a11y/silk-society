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
    page=browser.new_page(viewport={'width':390,'height':844})
    errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.set_default_timeout(20000)
    page.goto('http://127.0.0.1:'+str(server.server_port)+'/')
    def click(name):
        page.get_by_role('button',name=name,exact=True).click()
    click('Créer mon compte')
    page.locator('[name=email]').fill(email)
    page.locator('[name=password]').fill('fiction-test')
    page.locator('#access button').click()
    for name in ['Lord','Les Lords','Ren','Silhouette','Athlétique','Habit de minuit','Choisir mes talents ›','Vérifier ma fiche ›','Créer définitivement Lord Julian']:
        click(name)
    page.get_by_text('Le portrait de Lord Adrian',exact=True).first.wait_for()
    assert 'Lady Ashford' not in page.locator('main').inner_text()
    click('Lire la nouvelle')
    for label in ['Entraîner Adrian','Fermer les rideaux']:
        page.get_by_role('button',name=label).click()
    page.get_by_text('La lumière du couloir').wait_for()
    click('‹ Bibliothèque')
    page.locator('nav button').nth(4).click()
    page.get_by_text('Brocade ivoire').first.click()
    page.get_by_role('button',name='Acquérir').click()
    page.get_by_role('button',name='Confirmer ·').click()
    page.locator('nav button').nth(2).click()
    click('Rejoindre le salon')
    page.get_by_role('button',name='The Gentlemen’s Club').click()
    click('Entrer dans ce salon')
    click('Quitter ce cercle')
    click('Grand Salon')
    click('Quitter le salon')
    page.locator('nav button').first.click()
    page.get_by_text('Enregistré · Mon compte',exact=True).click()
    click('Mes préférences')
    page.locator('dialog button').filter(has_text='Les Ladies').click()
    page.get_by_text('Le dernier rappel de Lady Ashford',exact=True).first.wait_for()
    page.get_by_text('Enregistré · Mon compte',exact=True).wait_for()
    page.reload()
    page.get_by_text('Le dernier rappel de Lady Ashford',exact=True).first.wait_for()
    assert 'Adrian' not in page.locator('main').inner_text()
    page.locator("nav button").nth(1).click()
    assert "Brocade ivoire" in page.locator(".figure canvas").get_attribute("aria-label")
    page.locator('.vInvite').click()
    click('Ouvrir la collection')
    page.locator('.vRack button').first.click()
    click('Équiper')
    page.locator('nav button').nth(4).click()
    page.locator('.pBanner').click()
    page.locator('.pOffer').last.click()
    click('Simuler l’achat · 7,99 €')
    click('Retour à la boutique')
    page.get_by_text('Enregistré · Mon compte',exact=True).wait_for()
    page.reload()
    page.locator('nav button').nth(1).click()
    page.locator('.julian .vRack .vSelected').wait_for()
    assert page.evaluate('save.julian.slots[0]===1 && !save.victoria')
    assert page.evaluate('pearlShop.credit()===800 && save.simOrders.length===1')
    click('Revenir à la garde-robe classique')
    assert 'Brocade ivoire' in page.locator('.figure canvas').get_attribute('aria-label')
    assert not errors,errors
    print('OK · Lord, catalogue, nouvelle, achat, cercle privé et préférence après reconnexion')
    browser.close()
server.shutdown()
