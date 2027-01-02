"""Both shipping builds must explain the same rules and resolve the same invitation."""
import json, tempfile,sys,subprocess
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
 for name in hosting.SAGA_ART:
  assert (out/'site'/name).read_bytes()==(root/'android/build/bundled'/name).read_bytes()
 for edition in (out/'site',root/'android/build/bundled'):
  for test in ('milady52.cjs','milady53.cjs','sorel54.cjs','noor55.cjs','nemo56.cjs','sagas58.cjs','library69.cjs'):
   subprocess.run(['node',str(root/'tests'/test),str(edition)],check=True)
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
   entry=p.locator('[data-do="beta80:menu"]')
   assert entry.inner_text().lower()==('bêta privée' if lang=='fr-BE' else 'private beta')
   entry.click()
   assert not p.locator('#b80ok').is_checked()
   assert p.evaluate("!localStorage.getItem('silk.beta80')")
   p.locator('[data-do="beta80:close"]').click()
   assert not p.locator('#modal').is_visible()
   if lang=='fr-BE':
    p.evaluate("""async paths=>{
     for(const src of paths){
      const pic=new Image();pic.src=src;await pic.decode();
      if(!pic.naturalWidth||!pic.naturalHeight)throw Error(src)
     }
    }""",sorted(hosting.SAGA_ART))
   assert p.evaluate("""()=>{
    const old=data;
    try{
     for(const house of Object.keys(houses)){
      for(const [gender,face,cut] of [['men',0,'m'],['women',1,'f'],[null,1,'m'],[null,0,'f'],[null,360,'m'],[null,344,'f']]){
       const p=profile({house,gender,face,points:{cha:3,int:3},name:'Rose'});
       data={...initial(),p};
       const image=cut==='m'?'city-m.webp':'city.webp';
       const has=(html,selector)=>{
        const root=document.createElement('div');root.innerHTML=html;
        return root.querySelector(selector)?.getAttribute('src')?.endsWith(image)
       };
       if(!has(boudoir(p),'[data-do="wardrobe:city"] img')||!has(promenade(p),'[data-do="item:city"] img'))return false;
       goodsInfo(p,'city',true);
       if(!modal.querySelector('[data-do="city:'+cut+'"]'))return false;
       modal.close();
       const other=cut==='m'?'f':'m';
       data.cut=other;
       if(previewCut50(p)!==other||wornCut50(p)!==cut)return false;
       p.wornCut=other;
       if(wornCut50(Vault.decode(Vault.snapshot(data)).p)!==other)return false;
      }
     }
     const p=profile({house:'Ravenshade',gender:'men',face:1,name:'Gilles',points:{cha:3,int:3}});
     data={...initial(),p};
     const shelf=document.createElement('div');
     shelf.innerHTML=promenade(p);
     if(shelf.querySelectorAll('[data-stock="ready"] .piece75').length!==13)return false;
     if(shelf.querySelectorAll('.piece75').length!==Object.keys(fashion).length)return false;
     if(shelf.querySelector('.rail24,.pins24'))return false;
     for(const category of ['access','scent','jewel','bag']){
      shelf.innerHTML=promenade(p,category);
      if(shelf.querySelectorAll('.piece75').length!==Object.values(goods).filter(v=>v[1]&&v[2]===category).length)return false
     }
     for(const k of Object.keys(fashion)){
      if(k==='city')continue;
      const price=goods[k][1],level=requiredLevel(k);
      const buyer={...p,level,coins:price,owned:[],ledger:[]};
      for(const cut of ['f','m']){
       data.cut=cut;
       goodsInfo({...buyer,coins:price-1},k);
       if(!modal.querySelector('[data-do="earn"]')||modal.querySelector('[data-do^="buy:"]'))return false;
       if(level>1){
        goodsInfo({...buyer,level:level-1},k);
        if(!modal.querySelector('[data-do="library"]')||modal.querySelector('[data-do^="buy:"]'))return false;
       }
       goodsInfo(buyer,k);
       const b=modal.querySelector('[data-do="buy:'+k+':'+cut+'"]');
       if(!b||b.getBoundingClientRect().bottom>innerHeight)return false
      }
      buy(buyer,k);buy(buyer,k);
      if(buyer.coins!==0||buyer.owned.length!==1||buyer.wear!==k)return false
     }
     for(const row of [...Object.values(beats51),...Object.values(tests51),...Object.values(extra51)])
      if(window.SilkEnglish[row.at(-2)]!==row.at(-1))return false;
     for(const RED of [false,true])for(const HUSH of [false,true]){
      const r=startRun(p,'X');r.scene='X11';r.flags={RED,HUSH};
      const q=scene(r,p).choices.find(q=>q.id==='D');
      if(q.ok.text===q.fail.text||!!q.ok.win!==(RED&&HUSH))return false
     }
     const paths=new Set();
     for(const id of ['F','V','L']){
      const r=startRun(p,id),answers=[];
      for(const c of 'BACDBDACBDACDBA'){
       const opts=readingOrder51(r,scene(r,p).choices);
       answers.push(opts.findIndex(o=>o.id===c));
       choose(p,r,c,()=>-3);
       if(r.draw){r.draw.revealed=true;settle(p,r,'accept')}
       delete r.feedback
      }
      if(r.end?.end!==5)return false;
      paths.add(answers.join(','))
     }
     if(paths.size!==3)return false;
     return true
    }finally{data=old;modal.close()}
   }""")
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
   assert p.locator('.welcome70 button').count()==3
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
   click('browse')
   assert p.evaluate("!!modal.querySelector('.sample28 + .legends73')")
   click('browse:K')
   assert p.locator('#modal .path74 li').count()==2
   assert not p.locator('#modal [data-do="begin:K"]').count()
   p.evaluate('modal.close()')
   click('meet72:F')
   assert p.evaluate("data.draft.firstStory==='F'")
   click('house:Clairval')
   click('faces')
   assert p.evaluate("""async()=>{
    if(new Set(Gallery49.list({})).size!==332)return false;
    for(const g of ['m','f'])if(Gallery49.list({filters49:[g]}).length!==(g==='f'?164:168))return false;
    for(let i=0;i<4;i++){const img=new Image();img.src='portraits49/'+i+'.webp';await img.decode();if(img.width!==1254)return false}
    for(let i=0;i<9;i++){const img=new Image();img.src='portraits50/'+i+'.webp';await img.decode()}
    for(const g of 'fm')for(const h of 'slcatu')for(const c of 'kdbrg')for(const t of '1234')
      if(!Gallery49.list({filters49:[g,h,c,t]}).length)return false;
    for(const t of '1234')if(!Gallery49.list({filters49:['m','x','n',t]}).length)return false;
    if(Gallery49.paint(280)!==Gallery49.paint(24)||Gallery49.list({filters49:['f','x']}).length)return false;
    for(let i=0;i<652;i++){
      const saved=profile({house:'Clairval',points:{cha:3,int:3},name:'Rose',face:i});
      if(Vault.decode(Vault.snapshot({...data,p:saved})).p.face!==i)return false;
      if(i>=24&&/NaN|undefined/.test(Gallery49.paint(i)))return false
    }
    return document.documentElement.scrollWidth<=innerWidth+1
   }""")
   click('type49:m')
   click('page49:1')
   p.locator('[data-filter49="1"]').select_option('x')
   assert p.locator('.atelier49 .faces button').count()==8
   click('type49:f')
   assert p.locator('.filters49 option[value="x"],.filters49 option[value="n"]').count()==0
   assert p.locator('.atelier49 .faces button').count()==12
   click('reset49')
   click('type49:f')
   for i,v in enumerate('sk1',1):p.locator(f'[data-filter49="{i}"]').select_option(v)
   click('face:408')
   assert p.locator('.preview49 .paint49').count()==1
   assert p.locator('.eyes49,.preview49 .paint49 i').count()==0
   p.reload()
   assert p.evaluate('data.draft.face===408')
   p.locator('#name').fill('Rose')
   for k in ('talents','profile:4','sign','seal','vault:register'):click(k)
   assert p.locator('#modal input[type=checkbox]').count()==1
   assert not p.locator('#adult38').is_checked()
   assert p.locator('#modal input[type=password]').count()==1
   assert p.evaluate("modal.scrollWidth<=modal.clientWidth+1")
   p.evaluate("""()=>{
    window.attempts48=0;
    window.silkSdk38=async()=>({projectId:'demo-48'});
    const auth={setPersistence:async()=>{},onAuthStateChanged:f=>{queueMicrotask(f);return ()=>{}},
      createUserWithEmailAndPassword:async()=>{attempts48++;auth.currentUser={uid:'demo'}}};
    const doc={get:async()=>({data:()=>window.copy48})};
    const db={collection:()=>({doc:()=>doc}),runTransaction:async f=>f({
      get:doc.get,set:(_,copy)=>{window.copy48=copy}
    })};
    window.firebase={apps:[{name:'vault21',auth:()=>auth,firestore:()=>db}],
      auth:{Auth:{Persistence:{NONE:'none'}}},firestore:{FieldValue:{serverTimestamp:()=>1}}};
   }""")
   p.locator('#mail21').fill('rose@example.invalid')
   p.locator('#pass21').fill('demo-password-48')
   p.locator('#pass21').press('Enter')
   assert p.evaluate('!attempts48&&!document.getElementById("adult38").checked')
   click('vault:accept48')
   assert p.evaluate('!attempts48&&document.getElementById("policy38").open')
   click('vault:read')
   click('vault:accept48')
   assert p.evaluate('!attempts48')
   p.locator('#adult38').check()
   click('vault:accept48')
   p.locator('[data-view38="saved"]').wait_for()
   assert p.evaluate("""()=>{
    const {p,receipt}=JSON.parse(copy48.payload);
    return attempts48===1&&p.name==='Rose'&&p.face===408&&receipt.save&&receipt.adult&&
      receipt.lang===SilkLanguage.current()&&!Vault.indicator()&&!copy48.payload.includes('demo-password')
   }""")
   click('vault:later')
   click('start:F')
   assert p.evaluate("data.p.coins===80")
   click('buy69')
   assert p.evaluate("data.p.coins===65")
   assert ('boutique de réparation' if lang=='fr-BE' else 'repair shop') in p.inner_text('.reader .role48')
   assert p.evaluate("data.p.house==='Clairval'&&data.p.name==='Rose'")
   p.wait_for_selector('.reader .stage canvas.enhanced50',state='visible')
   assert p.evaluate('''()=>{
    const img=document.querySelector('.reader .stage img'), canvas=img.nextElementSibling;
    return canvas.width>=img.naturalWidth*2&&canvas.height>=img.naturalHeight*2&&
      getComputedStyle(canvas).objectFit==='contain'&&canvas.clientWidth<=innerWidth&&
      canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some((x,i)=>i%4!==3&&x>80)
   }''')
   result=p.evaluate("""async()=>{
    data.p=profile({house:'Clairval',points:{cha:3,int:3},name:'Rose',face:0});data.p.level=9;data.p.rep=200;for(const k of Object.keys(STATS))data.p.base[k]=9;for(const id of 'FVLA')data.p.earned[id+'heart']=true;
    const hints=[];
    for(const id of storyIds)for(const show of [browse28,invitation]){
      show(id);SilkLanguage.localize(modal);
      const el=modal.querySelector('.difficultyNote34'),more=modal.querySelector('details');
      if(!el||!!more===['F','V'].includes(id))throw Error(id);
      if(more)more.open=true;
      if(modal.scrollWidth>modal.clientWidth+1)throw Error('overflow '+id);
      hints.push([el.textContent,more?.textContent||''])
    }
    const price=stories.W.price;
    if(price!==80||storyShelf('W')!=='sagas'||hasPass52(data.p))throw Error('Saga setup');
    if(storyIds.includes('U')||order28.includes('U')||stories.U.episode!==2||stories.U.price!==150)
     throw Error('A sequel is a separate episode of the same heart');
    const balance=data.p.coins=250;
    let locked=false;
    try{startRun(data.p,'U')}catch{locked=true}
    if(!locked||buyPass52(data.p,'U')||data.p.coins!==balance||data.p.runs.U)throw Error('London before Paris');
    if(storyIds.includes('I')||order28.includes('I')||stories.I.episode!==2||stories.I.price!==150)
     throw Error('Havana must share Gabriel’s heart');
    locked=false;
    try{startRun(data.p,'I')}catch{locked=true}
    if(!locked||buyPass52(data.p,'I')||data.p.coins!==balance||data.p.runs.I)throw Error('Havana before Sainte-Luce');
    if(storyIds.includes('Q')||order28.includes('Q')||stories.Q.episode!==2||stories.Q.price!==150)
     throw Error('Madeira must share Noor’s heart');
    locked=false;
    try{startRun(data.p,'Q')}catch{locked=true}
    if(!locked||buyPass52(data.p,'Q')||data.p.coins!==balance||data.p.runs.Q)throw Error('Madeira before London');
    if(storyIds.includes('Z')||order28.includes('Z')||stories.Z.episode!==2||stories.Z.price!==150)
     throw Error('The Maldives must share Nemo’s heart');
    locked=false;
    try{startRun(data.p,'Z')}catch{locked=true}
    if(!locked||buyPass52(data.p,'Z')||data.p.coins!==balance||data.p.runs.Z)throw Error('Maldives before Bombay');
    data.p.coins=79;
    let blocked=false;
    try{startRun(data.p,'W')}catch{blocked=true}
    if(!blocked||buyPass52(data.p)||hasPass52(data.p)||data.p.runs.W||data.p.coins!==79)throw Error('Saga gate');
    data.p.coins=price;
    if(!buyPass52(data.p)||!hasPass52(data.p)||data.p.coins!==0)throw Error('First reading');
    const roles=storyIds.map(id=>{
      const r=startRun(data.p,id);
      const html=storyView(data.p,r);
      if(!html.includes('class="role48"')||!context48(id))throw Error(id);
      return context48(id)
    });
    if(new Set(roles).size!==22)throw Error('Missing context');
    const saved=Vault.decode(Vault.snapshot({...data,story:'W'})).p;
    if(!hasPass52(saved)||saved.runs.W.scene!=='W00')throw Error('Saga restore');
    saved.coins=price;
    buyPass52(saved);startRun(saved,'W');
    if(saved.coins!==price)throw Error('Double debit');
    return [hints,roles,await Referral47.code('parity-tester-47')]
   }""")
   assert len(result[0])==44 and all(('carnet' if lang=='fr-BE' else 'journal') in x[0] for x in result[0])
   # Isolated local profile. No real purchase, no network or connected account.
   p.evaluate("""()=>{
    modal.close();
    data.p=profile({house:'Ravenshade',gender:'men',face:1,name:'Gilles',points:{cha:3,int:3}});
    data.story='E';delete data.cut;act('shop')
   }""")
   for width in (320,390,900):
    p.set_viewport_size({'width':width,'height':785})
    for category in ('wear','access','jewel','scent','bag'):
     click('tab:'+category)
     assert p.locator('.piece75').count()>0
     assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.piece75')].every(b=>b.scrollWidth<=b.clientWidth+1)")
   p.set_viewport_size({'width':360,'height':785})
   p.evaluate("act('talentShop75:mys')")
   assert p.evaluate("focusStat==='mys'&&[...document.querySelectorAll('.piece75')].every(b=>goods[b.dataset.do.split(':')[1]][3].mys)")
   p.evaluate("act('filter:all')")
   p.locator('[data-stock="ready"] [data-do="item:line0x0"]').click()
   purchase=p.locator('#modal [data-do="buy:line0x0:m"]')
   assert ('Acheter et équiper' if lang=='fr-BE' else 'Buy & wear') in purchase.inner_text()
   assert p.evaluate("data.p.coins===80&&!data.p.wear")
   purchase.click()
   assert p.evaluate("data.p.coins===55&&data.p.wear==='line0x0'&&data.p.wornCut==='m'")
   p.reload()
   assert p.evaluate("""()=>{
    const saved=Vault.decode(Vault.snapshot(data)).p;
    return saved.wear==='line0x0'&&saved.coins===55&&saved.wornCut==='m'&&saved.owned.filter(k=>k==='line0x0').length===1
   }""")
   p.evaluate("act('boudoir')")
   click('wardrobe:line0x0')
   click('viewcut:line0x0:f')
   click('equip:line0x0:f')
   assert p.evaluate("data.p.coins===55&&data.p.wornCut==='f'&&data.p.wear==='line0x0'")
   # The second profile must not inherit the previous reader's entitlement.
   p.evaluate("act('library')")
   assert p.locator('.heart72').count()==22
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   assert p.locator('.cameo73').count()==2
   assert p.evaluate("!!document.querySelector('.tier72 + .legends73')")
   for width in (320,390):
    p.set_viewport_size({'width':width,'height':785})
    p.locator('[data-heart="K"] .need74').click()
    assert p.locator('#modal .step74').count()>=1
    assert p.evaluate("data.p.coins===55&&modal.scrollWidth<=modal.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1")
    p.locator('#modal [data-do="available74"]').click()
    assert p.locator('#modal .choice74').count()==6
    p.evaluate('modal.close()')
   p.set_viewport_size({'width':360,'height':785})
   click('legend73:prince73')
   assert p.locator('.legend73 li').count()==5
   assert p.evaluate("data.p.coins===55&&modal.scrollWidth<=modal.clientWidth+1")
   p.evaluate('modal.close()')
   p.evaluate("window.originalGender82=data.p.gender;data.p.gender='women';act('settings')")
   p.locator('#modal [data-do="choice82:settings"]').click()
   p.evaluate("modal.close()")
   assert p.locator('.heart72').count()==13
   p.evaluate("data.p.gender='men';render(true)")
   assert p.locator('.heart72').count()==9
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
   p.evaluate("act('settings')")
   p.locator('#modal [data-do="choice82:settings"]').click()
   p.evaluate("modal.close();data.p.gender=window.originalGender82;render(true)")
   assert p.locator('.heart72').count()==22
   click('gender:men')
   assert p.locator('.cameo73').count()==1
   assert p.locator('.heart72').count()==13
   click('gender:women')
   assert p.locator('.cameo73').count()==1
   assert p.locator('.heart72').count()==9
   click('gender:all')
   p.evaluate("act('start:W')")
   assert p.evaluate("!data.p.runs.W&&data.p.coins===55&&!modal.querySelector('[data-do=offerPass52]')")
   p.evaluate("modal.close();data.p.level=9;data.p.rep=50;data.p.base.rus=8;act('start:W')")
   assert p.locator('#modal [data-do="earnSaga52"]').is_visible()
   assert p.locator('#modal [data-do="wallet:W"]').is_visible()
   assert not p.locator('#modal [data-do="offerPass52"]').count()
   assert p.evaluate("!data.p.runs.W&&!hasPass52(data.p)&&data.p.coins===55")
   for entry in ['earnSaga52','earn','earn69']:
    if entry=='earnSaga52':
     p.locator('#modal [data-do="earnSaga52"]').click()
    else:
     p.evaluate("entry=>act(entry)",entry)
    offer=p.locator('#modal .offer78')
    assert offer.locator('summary').inner_text().startswith('Acheter des perles' if lang=='fr-BE' else 'Buy pearls')
    assert p.locator('#modal [data-do^="claim:"]').count()>0
    assert not offer.locator('.pack').first.is_visible()
    offer.locator('summary').click()
    assert offer.locator('.pack').count()==6
    assert offer.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
    offer.locator('.pack').first.click()
    assert p.evaluate("data.p.coins===55&&!data.p.runs.W")
    assert p.locator('#modal [data-do="packYes:0"]').is_visible()
    p.locator('#modal [data-do="close"]').last.click()
    assert p.evaluate("data.p.coins===55&&!data.p.runs.W")
   p.evaluate("modal.close();pay(data.p,35,'Test');invitation('W')")
   p.locator('#modal [data-do="offerPass52"]').click()
   p.locator('#modal .pass52 [data-do="close"]').click()
   assert p.evaluate("data.p.coins===90&&!hasPass52(data.p)")
   p.evaluate("invitation('W')")
   p.locator('#modal [data-do="offerPass52"]').click()
   p.locator('#modal [data-do="confirmPass52"]').click()
   assert p.evaluate("data.story==='W'&&data.p.runs.W.scene==='W00'&&hasPass52(data.p)&&data.p.coins===10")
   p.reload()
   assert p.evaluate("data.p.runs.W.scene==='W00'&&hasPass52(data.p)&&data.p.coins===10")
   for width in (320,390):
    p.set_viewport_size({'width':width,'height':785})
    assert p.evaluate("""()=>{
     data.large=innerWidth===320;render();
     return document.documentElement.scrollWidth<=innerWidth+1&&!!document.querySelector('.reader .role48')
    }""")
   p.evaluate("""()=>{
    const r=data.p.runs.W;
    for(const l of 'ABCBCABAACABDBABBA'){
     choose(data.p,r,l);
     if(r.draw)throw Error('Unexpected draw');
     delete r.feedback
    }
    historique35(data.p,r);render()
   }""")
   p.locator('[data-do="relay52:rose"]').click()
   assert p.evaluate("eligible52(data.p,2)&&data.p.solved52.lys[1].contact==='rose'&&data.p.runs.W.end.end===5")
   p.reload()
   assert 'Kitty' in p.inner_text('.next52')
   assert not p.locator('[data-do^="relay52:"]').count()
   # The second purchase is optional, independent and retained after a reload.
   p.evaluate("pay(data.p,240,'Test')")
   before=p.evaluate('data.p.coins')
   p.locator('.next52 [data-do="invite:U"]').click()
   assert p.evaluate("modal.scrollWidth<=modal.clientWidth+1&&!hasPass52(data.p,stories.U)")
   p.locator('#modal [data-do="offerPass52:U"]').click()
   p.locator('#modal [data-do="confirmPass52"]').click()
   assert p.evaluate("data.page==='read'&&data.story==='U'&&data.p.runs.U.scene==='U00'&&hasPass52(data.p,stories.U)")
   assert p.evaluate("data.p.coins") == before-150
   p.reload()
   assert p.evaluate("""()=>{
    const saved=Vault.decode(Vault.snapshot(data));
    return data.story==='U'&&saved.story==='U'&&saved.p.runs.W.end.contact==='rose'&&
     saved.p.runs.U.scene==='U00'&&hasPass52(saved.p,stories.U)&&hasPass52(saved.p)&&
     !!document.querySelector('.reader .role48')&&document.documentElement.scrollWidth<=innerWidth+1
   }""")
   result.append(p.inner_text('.reader .role48'))
   p.evaluate("act('start:U')")
   assert p.evaluate("data.p.coins") == before-150
   p.evaluate("resetDiscovery29();act('shelf:all')")
   p.locator('.voyages53 > summary').click()
   assert p.locator('.voyages53 details summary b').all_text_contents()==['6','8','8']
   p.locator('.voyages53 details summary').last.click()
   assert p.locator('[data-do="journey53:W"]').is_visible()
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
   p.locator('[data-do="journey53:W"]').click()
   for lead in 'WPNTMREBFVLKGHOD':
    assert p.locator(f'.serial52[data-saga="{lead}"] .chapter52').count()==2
   assert p.locator('.serial52 .soon58').count()==16
   for soon in p.locator('.serial52 .soon58').all():
    assert ('À venir' if lang=='fr-BE' else 'Coming soon').lower() in soon.text_content().lower()
    assert soon.locator('[data-do^="invite:"],[data-do^="offerPass52:"]').count()==0
   for sequel in ('I','Q','Z','7','8','9','6'):
    assert p.locator(f'.serial52 [data-do="invite:{sequel}"]').is_disabled()
   p.locator('.serial52 [data-do="resume:U"]').click()
   assert p.evaluate("data.story==='U'&&data.page==='read'&&data.p.coins") == before-150
   # Check rotating invitations and paid introductions. A successful ending unlocks only
   # its own sequel and preserves every earlier invitation across a reload.
   acquired=['U','W']
   for lead,sequel,series,route in (
    ('P','I','indocile','BACDADCBCADBCAB'),
    ('N','Q','orimara','BCADBADCBADCABC'),
    ('T','Z','nautilus','CADBCABDCAABCCA'),
    ('M','7','montecristo','ACABBACBABBBAE'),
    ('R','8','merteuil','BDCACDABCADCADB'),
    ('E','9','minuit','EAAABAAAAAAAAE'),
    ('B','6','blackwood','BACABDCBBBBB')):
    if lead=='T':p.evaluate("data.p.base.int=8")
    if lead=='B':p.evaluate("pay(data.p,120,'Test')")
    if lead=='E':
     p.evaluate("()=>{pay(data.p,120,'Test');data.p.house='Bellamy';data.p.base.cha=6}")
    if lead=='M':
     p.evaluate("()=>{pay(data.p,240,'Test');data.p.owned.push('monocle');equip(data.p,'monocle')}")
    if lead=='R':
     p.evaluate("()=>{data.p.access=null;data.p.base.rus=9}")
    assert not p.evaluate("lead=>Hearts72.gate(data.p,lead)",lead),lead
    cost=p.evaluate("lead=>Books69.price(data.p,lead)",lead)
    if cost:
     assert cost in (15,25,45,80)
     p.evaluate("pay(data.p,80,'Test')")
    before=p.evaluate('data.p.coins')
    p.evaluate("lead=>act('start:'+lead)",lead)
    if cost:
     assert p.evaluate('data.p.coins')==before
     p.locator('#modal [data-do="buy69"]').click()
     before-=cost
    assert p.evaluate("lead=>data.story===lead&&data.p.runs[lead].scene===lead+'00'&&data.p.coins",lead)==before
    p.evaluate("""([lead,route])=>{
     const r=data.p.runs[lead];
     for(const choice of route){
      choose(data.p,r,choice,()=>3);
      if(lead==='E'&&r.draw){r.draw.revealed=true;settle(data.p,r,'accept')}
      if(!r.feedback||r.draw)throw Error(r.scene);
      if(!r.end)delete r.feedback
     }
     if(!r.won||r.end?.end!==5)throw Error('Missing finale for '+lead);
     act('epilogue')
    }""",[lead,route])
    assert p.evaluate("([s,k])=>eligible52(data.p,2,s)&&!hasPass52(data.p,stories[k])",[series,sequel])
    if lead in ('P','N'):
     assert p.evaluate("!eligible52(data.p,2,'nautilus')&&!buyPass52(data.p,'Z')")
    if lead=='P':
     assert p.evaluate("!eligible52(data.p,2,'orimara')&&!buyPass52(data.p,'Q')")
    p.evaluate("pay(data.p,150,'Test sequel')")
    before=p.evaluate('data.p.coins')
    p.evaluate("resetDiscovery29();act('shelf:all')")
    p.locator('.voyages53 > summary').click()
    if lead in ('E','B'):p.locator('.voyages53 details summary').nth(1).click()
    else:p.locator('.voyages53 details summary').last.click()
    p.locator(f'[data-do="journey53:{lead}"]').click()
    p.locator(f'.serial52 [data-do="invite:{sequel}"]').click()
    assert p.evaluate("modal.scrollWidth<=modal.clientWidth+1")
    p.locator(f'#modal [data-do="offerPass52:{sequel}"]').click()
    p.locator('#modal [data-do="confirmPass52"]').click()
    assert p.evaluate("k=>data.story===k&&data.p.runs[k].scene===k+'00'&&data.p.coins",sequel)==before-150
    p.reload()
    acquired.append(sequel)
    assert p.evaluate("""([lead,k,books])=>{
     const saved=Vault.decode(Vault.snapshot(data));
     return data.story===k&&saved.story===k&&saved.p.runs[lead].end.end===5&&
      saved.p.runs[k].scene===k+'00'&&books.every(id=>hasPass52(saved.p,stories[id]))&&
      !!document.querySelector('.reader .role48')&&document.documentElement.scrollWidth<=innerWidth+1
    }""",[lead,sequel,acquired])
    result.append(p.inner_text('.reader .role48'))
    p.evaluate("k=>act('start:'+k)",sequel)
    assert p.evaluate('data.p.coins')==before-150
    if sequel=='9':
     p.evaluate("""()=>{
      const r=data.p.runs['9'];
      for(const choice of 'BCABCABCBA'){
       choose(data.p,r,choice);
       if(!r.feedback||r.draw)throw Error(r.scene);
       delete r.feedback
      }
      render();
     }""")
     beforeLoupe=p.evaluate("JSON.stringify(data.p)")
     for i in [2,0,1]:
      p.locator(f'.loupe59 label[for="swan59-{i}"]').click()
      assert p.locator('.loupe59 fieldset > div > span:visible').count()==1
      assert p.locator('.loupe59 svg .dent59:visible').count()==(2 if i==1 else 0)
      assert p.locator('.loupe59 svg .thread59:visible').count()==(1 if i==0 else 0)
      assert p.evaluate("JSON.stringify(data.p)")==beforeLoupe
      assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
      result.append(p.locator('.loupe59 fieldset > div > span:visible').inner_text())
    if sequel=='6':
     # A combined eyebrow may otherwise be split at the middle dot before translation.
     assert p.evaluate("""()=>{
      const r=data.p.runs['6'];
      return Array.from({length:18},(_,i)=>{
       const sc=scene({...r,scene:'6'+String(i).padStart(2,'0')},data.p);
       const label='Arthur · '+sc.timeLabel;
       const en=window.SilkEnglish[sc.timeLabel];
       return en && SilkLanguage.text(label)===(SilkLanguage.current()==='en'?'Arthur · '+en:label)
      }).every(Boolean)
     }""")
     p.evaluate("""()=>{
      const r=data.p.runs['6'];
      for(const choice of 'ACBBCABCBA'){
       choose(data.p,r,choice);
       if(!r.feedback||r.draw)throw Error(r.scene);
       delete r.feedback
      }
      render();
     }""")
     beforePrint=p.evaluate("JSON.stringify(data.p)")
     info=p.locator('.press60 fieldset > div > span:visible')
     facade=p.locator('.press60 .boxes60').bounding_box()
     for i in [1,0,1]:
      p.locator(f'.press60 label[for="print60-{i}"]').click()
      assert info.count()==1
      assert ('droite' if i else 'gauche') in info.inner_text() if lang=='fr-BE' else ('right' if i else 'left') in info.inner_text()
      assert p.locator('.press60 .matrix60').evaluate('el=>new DOMMatrix(getComputedStyle(el).transform).a')==(-1 if i else 1)
      assert p.locator('.press60 .boxes60').bounding_box()['x']==facade['x']
      assert p.evaluate("JSON.stringify(data.p)")==beforePrint
      assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
      result.append(info.inner_text())
    if sequel in ('7','8','9','6'):
     script={'7':'BAACBCACBABACBABCA','8':'BCABACBACBACBBACBA','9':'CBABCABA','6':'CBACBCAA'}[sequel]
     p.evaluate("""([k,script])=>{
      const r=data.p.runs[k];
      for(const choice of script){
       choose(data.p,r,choice);
       if(!r.feedback||r.draw)throw Error(r.scene);
       if(!r.end)delete r.feedback
      }
      if(!r.end?.caseWon)throw Error(k);
      act('epilogue')
     }""",[sequel,script])
     teaser=p.locator('.reader .opening58')
     assert teaser.count()==1 and teaser.locator('button').count()==0
     teaser.locator('summary').click()
     assert teaser.locator('details p').first.is_visible()
     assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
     result.append(teaser.inner_text())
    if sequel=='Z':
     # Rotating the glass must neither consume a choice nor spend any pearls.
     assert p.evaluate("""()=>{
      const r=data.p.runs.Z;
      for(const choice of 'CBACBAB'){
       choose(data.p,r,choice);
       if(!r.feedback||r.draw)throw Error(r.scene);
       delete r.feedback
      }
      render();
      return r.scene==='Z07'
     }""")
     # The seven preceding choices may earn a level reward. Isolate the lens itself.
     atLens=p.evaluate("JSON.stringify(data.p)")
     for position in (1,0,2):
      p.locator(f'.optics56 label[for="lens56-{position}"]').click()
      assert p.evaluate("""async i=>{
       for(let frame=0;frame<120;frame++){
       await new Promise(resolve=>requestAnimationFrame(resolve));
       const style=getComputedStyle(document.querySelector('.optics56 .image56'));
       const flip=style.transform==='none'?1:new DOMMatrix(style.transform).a;
       if(i===0 ? +style.opacity===0 : +style.opacity===1 && (i===1?flip<-.99:flip>.99))return true
       }
       return false
      }""",arg=position)
      detail=p.locator('.optics56 fieldset > div > span:visible')
      assert detail.count()==1
      assert p.evaluate("data.p.runs.Z.scene==='Z07'&&data.p.runs.Z.history.length===7&&document.documentElement.scrollWidth<=innerWidth+1")
      assert p.evaluate('JSON.stringify(data.p)')==atLens
      result.append(detail.inner_text())
    if sequel!='Q':continue
    # The two positions of Rosa's embroidery can be compared without committing a choice.
    assert p.evaluate("""()=>{
     const r=data.p.runs.Q;
     for(const choice of 'BCABACAB'){
      choose(data.p,r,choice);
      if(!r.feedback||r.draw)throw Error(r.scene);
      delete r.feedback
     }
     render();
     return r.scene==='Q08'
    }""")
    p.locator('.linen55 summary').click()
    assert not p.locator('.linen55 .needle55').is_visible()
    for position in (1,2):
     p.locator(f'.linen55 label[for="linen55-{position}"]').click()
     assert p.locator('.linen55 .needle55').is_visible()
     assert p.locator('.linen55 fieldset > div > span:visible').count()==1
     assert p.evaluate("data.p.runs.Q.scene==='Q08'&&data.p.runs.Q.history.length===8&&document.documentElement.scrollWidth<=innerWidth+1")
     result.append(p.locator('.linen55 fieldset > div > span:visible').inner_text())
   p.evaluate('''()=>{
    const r=startRun(data.p,'F');
    for(const c of 'BACDBDACBDACDBA'){
     choose(data.p,r,c,()=>-3);
     if(r.draw){r.draw.revealed=true;settle(data.p,r,'accept')}
     delete r.feedback
    }
    pay(data.p,150,'Test');act('library')
   }''')
   before=p.evaluate('data.p.coins')
   p.locator('[data-heart="F"] .identity72').click()
   p.locator('.serial52 [data-do="read69:F"]').click()
   p.locator('#modal [data-do="close"]').first.click()
   assert p.evaluate('data.p.coins')==before
   p.locator('.serial52 [data-do="read69:F"]').click()
   p.locator('#modal [data-do="buy69"]').click()
   p.locator('.read69 .choice69').first.click()
   p.reload()
   assert p.evaluate('data.p.coins')==before-150
   assert p.evaluate("!!Vault.decode(Vault.snapshot(data)).p.books69.F.reply")
   p.locator('.read69 .choice69').first.click()
   assert p.evaluate("data.p.books69.F.i===1&&!data.p.books69.F.reply")
   assert not errors,errors
   p.evaluate("()=>{(data.p.tomorrow69??={}).H=4;pay(data.p,150,'Test');act('library')}")
   before=p.evaluate('data.p.coins')
   p.locator('[data-heart="H"] [data-do="read69:H"]').click()
   p.locator('#modal [data-do="buy69"]').click()
   assert p.locator('.read69 h2').inner_text()==('La grise se souvient' if lang=='fr-BE' else 'The grey remembers')
   p.locator('.read69 .choice69').nth(1).click()
   p.reload()
   assert p.evaluate("data.p.books69.H.f.mare&&data.p.books69.H.origin===4&&data.p.books69.H.locks[0]===1")
   assert p.evaluate('data.p.coins')==before-150
   assert not errors,errors
   p.evaluate("()=>{(data.p.tomorrow69??={}).O=4;pay(data.p,150,'Test');act('library')}")
   before=p.evaluate('data.p.coins')
   p.locator('[data-heart="O"] [data-do="read69:O"]').click()
   p.locator('#modal [data-do="buy69"]').click()
   assert p.locator('.read69 h2').inner_text()==('Le quai des oranges' if lang=='fr-BE' else 'The orange quay')
   p.locator('.read69 .choice69').first.click()
   p.reload()
   assert p.evaluate("data.p.books69.O.origin===4&&data.p.books69.O.locks[0]===1")
   assert p.evaluate('data.p.coins')==before-150
   assert not errors,errors
   p.evaluate("()=>{(data.p.tomorrow69??={}).D=4;pay(data.p,150,'Test');act('library')}")
   before=p.evaluate('data.p.coins')
   p.locator('[data-heart="D"] [data-do="read69:D"]').click()
   p.locator('#modal [data-do="buy69"]').click()
   assert p.locator('.read69 h2').inner_text()==('Une minute de neige' if lang=='fr-BE' else 'A minute of snow')
   p.locator('.read69 .choice69').first.click()
   p.reload()
   assert p.evaluate("data.p.books69.D.origin===4&&data.p.books69.D.locks[0]===1")
   assert p.evaluate('data.p.coins')==before-150
   assert not errors,errors
   p.evaluate("""()=>{
    window.original81=data;slot=3;data=initial();data.p=profile({house:'Clairval',points:{cha:3,int:3},name:'Rose',face:0});
    data.p.member='tester00000001';data.page='court';render()
   }""")
   def salon81(a):
    surface=p.locator('#modal') if p.locator('#modal').is_visible() else p.locator('#app')
    surface.locator('[data-do="salon81:'+a+'"]').first.click(timeout=6000)
   assert p.locator('.launchCourt .tileCourt').count()==4
   salon81('open');salon81('enter:open')
   for width in (320,390):
    p.set_viewport_size({'width':width,'height':785})
    assert p.locator('.tabsCourt button').count()==4
    assert p.evaluate("modal.scrollWidth<=modal.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1")
    assert p.evaluate("Array.from(modal.querySelectorAll('.tabsCourt button')).every(b=>b.getBoundingClientRect().height>=44)")
   p.set_viewport_size({'width':360,'height':785})
   assert p.locator('.portraitN81').count()==6
   assert p.evaluate("getComputedStyle(document.querySelector('.portraitN81')).backgroundImage.includes('webp')")
   assert all(h in p.inner_text('#modal') for h in ('Bellamy','Clairval','Vesper','Montclair','Ravenshade','Valrose'))
   p.evaluate("data.p.gender='men';data.opposite82=true;act('salon81:home')")
   assert p.locator('.portraitN81.other82').count()==3
   assert 'Garance' in p.inner_text('#modal') and 'Tristan' not in p.inner_text('#modal')
   p.evaluate("data.p.gender='women';act('salon81:home')")
   assert 'Amaury' in p.inner_text('#modal') and 'Héloïse' not in p.inner_text('#modal')
   p.evaluate("delete data.p.gender;data.opposite82=false;act('salon81:home')")
   salon81('noble:0')
   salon81('story:0:0:1')
   for i,x in enumerate('010'):salon81('story:0:'+str(i)+':'+x)
   assert '80 pts' in p.inner_text('#modal')
   salon81('home');salon81('jump:members');salon81('edit')
   p.locator('#court81available').select_option('on')
   p.locator('#court81personal').select_option('on')
   salon81('publish')
   salon81('jump:rank')
   assert p.locator('.tiers81 button').count()==7
   salon81('level:2')
   assert p.locator('[data-do="salon81:reset"]').is_visible()
   salon81('reset')
   p.evaluate('''()=>{
    const list=JSON.parse(localStorage.getItem('court81-demo'));
    const id='tester00000002';
    list.push({...engine81.fresh(id,'Valrose',id,''),visible:true,available:true,personal:true,taste:0,face:2,style:'f'});
    localStorage.setItem('court81-demo',JSON.stringify(list))
   }''')
   salon81('jump:members');salon81('refresh')
   before81=p.evaluate('data.p.coins')
   for step81 in ['person:tester00000002','gifts:tester00000002','confirm:tester00000002:gift:0','send:tester00000002:gift:0']:
    salon81(step81)
   assert p.evaluate('data.p.coins')==before81-3
   assert p.evaluate("JSON.parse(localStorage.getItem('court81-demo'))[0].links.tester00000002.score===0")
   p.evaluate("()=>{modal.close();data.p.member='tester00000002';render()}")
   salon81('door:mail')
   assert p.locator('.pendingCourt').count()>=1
   salon81('person:tester00000001');salon81('home')
   assert p.locator('.foldersCourt').is_visible()
   salon81('person:tester00000001');salon81('reply:tester00000001:1:like')
   assert p.evaluate("JSON.parse(localStorage.getItem('court81-demo'))[0].links.tester00000002.score===12")
   salon81('box:in');salon81('box:gifts')
   assert 'Nº 00001' in p.inner_text('#modal')
   salon81('person:tester00000001');salon81('letters:tester00000001');salon81('write:tester00000001:letter:0')
   p.locator('#court81note').fill('Au bal <b>demain</b> ?')
   salon81('preview:tester00000001:letter:0')
   assert '<b>demain</b>' in p.inner_text('#modal')
   salon81('send:tester00000001:letter:0')
   salon81('box:in');salon81('box:sent')
   assert '<b>demain</b>' in p.inner_text('#modal')
   assert p.evaluate("modal.scrollWidth<=modal.clientWidth+1")
   assert not errors,errors
   assert p.evaluate("Object.entries(goods).filter(([k,v])=>v[1]>0).every(([k,v])=>engine81.catalogue84[k]===v[1])")
   def switch84(i):
    p.evaluate("i=>{modal.close();data.p.member='tester0000000'+i;render()}",i)
    salon81('door:members')
   switch84(1)
   salon81('person:tester00000002');salon81('reply:tester00000002:1:like')
   salon81('person:tester00000002');salon81('plan84:tester00000002:attack')
   salon81('attack84:tester00000002')
   switch84(2)
   salon81('person:tester00000001');salon81('plan84:tester00000001:defend')
   salon81('defend84:tester00000001')
   assert p.locator('.table84').count()==1
   assert p.evaluate("modal.scrollWidth<=modal.clientWidth+1")
   salon81('home');salon81('jump:rank');salon81('wish84')
   p.locator('#court81wish0').select_option('sage');salon81('save84')
   switch84(1);salon81('person:tester00000002');salon81('gifts:tester00000002');salon81('store84:tester00000002')
   salon81('item84:tester00000002:sage');salon81('give84:tester00000002:sage:buy')
   switch84(2);salon81('person:tester00000001')
   p.locator('#modal [data-do^="salon81:reply:"][data-do$=":like"]').click()
   assert p.evaluate("data.p.owned.includes('sage')")
   assert not errors,errors
   samples.append(result)
   p.close()
  assert samples[0]==samples[1],lang
  print(lang,'22 cœurs, seize sagas à deux épisodes, la presse d’Arthur, la loupe d’Eleanor et le code de parrainage identiques sur les deux supports')
 browser.close()
