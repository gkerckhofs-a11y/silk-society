"""Both shipping builds must explain the same rules and resolve the same invitation."""
import json, tempfile,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import shutil
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'tools'))
import hosting45 as hosting
from release import prepare
with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
 out=Path(tmp)/'web'
 request,_=prepare(hosting.REQUEST,out)
 browser=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for lang in ('fr-BE','en-US'):
  samples=[]
  for folder,host in [(out/'site','silksociety.app'),(root/'android/build/bundled','silk-society.web.app')]:
   p=browser.new_page(locale=lang,viewport={'width':360,'height':785})
   errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   def serve(route):
    url=urlparse(route.request.url)
    f=folder/url.path.lstrip('/')
    if url.hostname==host and f.is_file():route.fulfill(path=f)
    else:route.abort()
   p.route('**/*',serve)
   p.add_init_script('window.localCourt=true')
   p.goto('https://'+host+'/index.html')
   assert 'V'+request['webVersion'] in p.inner_text('.fine')
   p.set_default_timeout(5000)
   def click(key):p.locator('[data-do="'+key+'"]').first.click()
   assert p.locator('.login48').inner_text().strip()==('Se connecter' if lang=='fr-BE' else 'Sign in')
   click('vault:open')
   assert p.locator('#mail21').is_visible() and p.locator('#pass21').is_visible()
   click('vault:reveal')
   assert p.locator('#pass21').get_attribute('type')=='text'
   click('vault:forgot')
   assert p.locator('#mail21').is_visible()
   p.reload()
   click('browse')
   click('browse:F')
   click('quick48:F')
   assert p.locator('[data-do="seal"]').is_disabled()
   p.locator('#name').fill('Rose')
   click('face:12')
   click('seal')
   assert p.locator('[data-do="vault:register"]').is_visible()
   click('vault:later')
   click('start:F')
   assert ('boutique de réparation' if lang=='fr-BE' else 'repair shop') in p.inner_text('.reader .role48')
   assert p.evaluate("data.p.house==='Clairval'&&data.p.name==='Rose'")
   result=p.evaluate("""async()=>{
    data.p=profile({house:'Clairval',points:{cha:3,int:3},name:'Rose',face:0});data.p.earned.Fheart=true;
    const hints=[];
    for(const id of storyIds)for(const show of [browse28,invitation]){
      show(id);SilkLanguage.localize(modal);
      const el=modal.querySelector('.difficultyNote34'),more=modal.querySelector('details');
      if(!el||!!more===['F','V'].includes(id))throw Error(id);
      if(more)more.open=true;
      if(modal.scrollWidth>modal.clientWidth+1)throw Error('overflow '+id);
      hints.push([el.textContent,more?.textContent||''])
    }
    const roles=storyIds.map(id=>{
      const r=startRun(data.p,id);
      const html=storyView(data.p,r);
      if(!html.includes('class="role48"')||!context48(id))throw Error(id);
      return context48(id)
    });
    if(new Set(roles).size!==21)throw Error('Missing context');
    return [hints,roles,await Referral47.code('parity-tester-47')]
   }""")
   assert len(result[0])==42 and all(('carnet' if lang=='fr-BE' else 'journal') in x[0] for x in result[0])
   assert not errors,errors
   samples.append(result)
   p.close()
  assert samples[0]==samples[1],lang
  print(lang,'21 fiches, 21 invitations et code identiques sur les deux supports')
 browser.close()
