"""Collection Victoria, emplacements et tarot."""
import sys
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
    page.set_default_timeout(4000)
    lord='--lord' in sys.argv
    page.goto(root+('julian.html' if lord else 'victoria.html'))
    page.wait_for_load_state('networkidle')
    assert not errors,errors
    assert page.evaluate('traits.map((_,k)=>total(k))')==[4,3,4,4]
    assert page.evaluate('document.documentElement.scrollWidth<=360')
    def hit(label):
        page.get_by_role('button',name=label,exact=True).click()
    hit('Boutique')
    for i,price in enumerate([149,299,399],1):
        page.locator('.vRow button').nth(i).click()
        hit('Acheter · '+str(price)+' perles')
        hit('Confirmer · '+str(price)+' perles')
    page.locator('.vRack button').nth(5).click()
    hit('200 perles · Choisir un remplacement')
    page.locator('.vReplace').first.click()
    hit('Confirmer · 200 perles')
    page.reload()
    assert page.evaluate('[pearls(),vState.gown,vState.slots]')==[753,3,[5,1,2,3]]
    assert page.evaluate('traits.map((_,k)=>total(k))')==[6,3,3,2]
    page.locator('.vRack button').nth(1).click()
    hit('Retirer de l’écrin')
    page.locator('.vRack button').nth(0).click()
    hit('Équiper')
    assert page.evaluate('pearls()===753 && vState.slots.length===4')
    hit('Tester le tarot')
    page.evaluate('Math.random=()=>.999')
    page.locator('.risk').first.click()
    page.locator('.back').click()
    hit('Relancer · Montre des heures perdues' if lord else 'Relancer · Lune de Blackwood')
    assert not page.locator('[onclick="vRetryTarot()"]').count()
    assert page.evaluate('favor && trialRoll.moonUsed')
    hit('Boudoir')
    page.locator('.vStory').click()
    page.locator('[onclick="pickOrigin(1)"]').click()
    choice=page.locator('.story .risk')
    assert choice.nth(0 if lord else 1).is_disabled()
    hit('‹ Boudoir')
    page.locator('.vRack button').nth(1).click()
    hit('Choisir un remplacement')
    page.locator('.vReplace').last.click()
    page.locator('.vStory').click()
    choice.nth(0 if lord else 1).click()
    choice.first.click()
    def choose(i):
        page.locator(f'button[onclick="actBook({i})"]').click()
    if lord:
        choose(0)
        choose(1)
        original=page.evaluate("reading.roll")
        page.locator('.draw button[onclick="equipForDraw()"]').click()
        hit("‹ Reprendre le tirage")
        assert page.evaluate("reading.roll")==original
        hit('Relancer · Montre des heures perdues')
        hit('Accepter le tirage')
        sequence=[3,0,0,0,0,1,0,1,0,0,1]
    else:
        sequence=[0,0,1,0,0,0,1,0,0,2]
    page.reload()
    page.locator('.vStory').click()
    for i in sequence:
        choose(i)
    assert page.evaluate('reading.id')==('dublin' if lord else 'desk')
    page.locator('.points').wait_for()
    assert page.evaluate("reading.won")
    page.locator('[onclick="bookJournal()"]').click()
    hit("Toutes mes aventures")
    page.locator(".memoryRow").first.click()
    hit("Revoir la fin")
    hit("Relire cette nouvelle")
    page.locator(".story .risk").first.wait_for()
    assert page.evaluate("save.memories[vStory][0].notes.length && !reading.items.length")
    assert page.evaluate('pearls()===873')
    page.goto(root+('victoria.html' if lord else 'julian.html'))
    assert page.evaluate('pearls()===1800')
    page.goto(root+('julian.html' if lord else 'victoria.html'))
    assert page.evaluate('pearls()===873')
    page.evaluate("save.books[vStory]={id:'start',items:[],trail:[]};persist()")
    page.reload()
    page.locator('.vStory').click()
    hit('Version courte · Découvrir la version longue')
    hit('Commencer la version longue')
    page.locator('.story .risk').first.wait_for()
    assert page.evaluate('reading.edition===2 && pearls()===873')
    assert not errors,errors
    print('OK · quatre tenues, quatre places, remplacement, relance et solde')
    browser.close()
server.shutdown()
