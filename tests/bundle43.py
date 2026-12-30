"""Scénario hors ligne sur les fichiers exacts embarqués avec le pont Android simulé."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import shutil
root=Path(__file__).resolve().parents[1]/'android/build/bundled'
assert len(list((root/'assets').glob('*.webp')))==585
origin='https://silk-society.web.app'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for device in ('fr-BE','en-US'):
  p=b.new_page(locale=device,viewport={'width':360,'height':800})
  p.set_default_timeout(6000)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
  def serve(route):
   url=route.request.url
   path=root/urlparse(url).path.lstrip('/')
   if path.name=="index.json":route.fulfill(path=Path(__file__).resolve().parents[1]/"editions/firebase/v1/index.json");return
   if url.startswith(origin+'/') and path.is_file():route.fulfill(path=path)
   else:errors.append(url);route.abort()
  p.route('**/*',serve)
  p.add_init_script('window.SilkDevice={laboratory:()=>false,reminders:l=>window.reminded=l}')
  p.goto(origin+'/index.html')
  assert not errors,errors
  assert 'V0.48' in p.inner_text('.fine')
  assert p.evaluate("!SilkEnvironment.study && !window.SilkStudy && SilkNotices.html(SilkLanguage.current(),'firebase').includes('https://silksociety.app/suppression.html')")
  assert p.evaluate("!window.Wallet41 && SilkEnvironment.enabled && !Mobile43.backPress()")
  def pick(action):p.locator('[data-do="'+action+'"]').first.click()
  pick('browse')
  assert p.locator('#modal').is_visible()
  pick('browse:F')
  hint='carnet' if device=='fr-BE' else 'journal'
  assert hint in p.inner_text('#modal .difficultyNote34')
  assert not p.locator('#modal details').count()
  assert p.evaluate('Mobile43.backPress()')
  pick('begin');pick('house:Ravenshade');pick('faces')
  p.locator('#name').fill('Rose')
  for a in ('face:23','talents','profile:4','sign','seal','vault:later'):pick(a)
  p.evaluate("invitation('R')")
  assert hint in p.inner_text('#modal .difficultyNote34')
  p.locator('#modal details summary').click()
  assert ('Charme' if device=='fr-BE' else 'Charm') in p.inner_text('#modal details')
  assert p.evaluate('modal.scrollWidth<=modal.clientWidth+1')
  pick('start:R');pick('pick:B')
  p.reload()
  assert p.evaluate("data.p.name==='Rose' && data.p.runs.R.history.length===1")
  pick('settings');pick('reminder43')
  assert p.evaluate('window.reminded')==device[:2]
  assert p.evaluate('Mobile43.backPress() && Mobile43.backPress() && data.page==="library"')
  assert not errors,errors
  print('Paquet Android',device,'· démarrage, 21 invitations, sauvegarde hors ligne, rappels et retour')
  # Two independent profiles using the local Court adapter, never production data.
  p.add_init_script('window.localCourt=true')
  p.reload()
  p.evaluate("""async()=>{
    localStorage.removeItem(storeKey+'.1');slot=1;data=initial();data.p=profile({house:'Clairval',points:{cha:3,int:3},name:'Rose',face:0});
    data.page='court';render();await Society.sync(true);
    window.host47=data;
  }""")
  p.wait_for_function("document.querySelector('#wa47')?.href")
  code=p.inner_text('#myCode47')
  assert len(code)==11 and code in p.get_attribute('#wa47','href')
  assert '4700603173371163011' in p.get_attribute('#wa47','href')
  assert p.evaluate("""async()=>await Referral47.resolve([{id:data.p.member}],data.p.member,document.querySelector('#myCode47').textContent)===null""")
  pick('soc:letter')
  assert code in p.locator('#letterText').input_value()
  p.evaluate("modal.close();slot=2;data=initial();data.draft.house='Valrose';data.page='faces';render()")
  p.locator('#ref47').fill('bad-code')
  p.evaluate("""async()=>{
   data.p=profile({house:'Valrose',points:{cha:3,int:3},name:'Iris',face:1});
   data.page='court';render();await Society.sync(true)
  }""")
  assert p.evaluate("!data.p.member && document.querySelector('#ref47').value==='bad-code'")
  p.locator('#ref47').fill(code.lower().replace('-',' '))
  pick('soc:join')
  p.wait_for_function("!!data.p.member")
  assert p.evaluate("JSON.parse(localStorage.getItem('ss17-world')).members[data.p.member].parent===host47.p.member")
  p.evaluate("""async()=>{
   window.guest47=data;slot=1;data=host47;await Society.sync()
  }""")
  assert p.evaluate("data.alert47.count===1 && !data.p.influence")
  pick('soc:seen47')
  p.evaluate("""async()=>{
   slot=2;data=guest47;data.p.archive.E[1]={};await Society.sync();
   slot=1;data=host47;await Society.sync();await Society.sync()
  }""")
  assert p.evaluate("data.p.influence===100 && data.alert47.gain===100 && !data.alert47.count")
  assert not errors,errors
  p.close()
 b.close()
