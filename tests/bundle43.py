"""Scénario hors ligne sur les fichiers exacts embarqués avec le pont Android simulé."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import shutil,sys
project=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(project/'tools'))
from art52 import ART52, ART53, ART54, ART55, ART56, ART57, ART58, ART59, ART60, SAGA_ART
root=project/'android/build/bundled'
pilot={p.name for p in (project/'public/pilot/assets').glob('*.webp')}
assert len(pilot)==585 and len(ART52)==28 and len(ART53)>=21 and len(ART54)>=24 and len(ART55)>=24 and len(ART56)>=28 and min(len(ART57),len(ART58))>=25 and len(ART59)==len(ART60)==28
assert {p.name for p in (root/'assets').glob('*.webp')}==pilot|{Path(name).name for name in SAGA_ART}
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
  assert 'V0.83' in p.inner_text('.fine')
  assert p.evaluate("""()=>{
   if(storyIds.length!==22||!Schema44.classic('W')||Shelf44.list().filter(k=>k==='W').length!==1)return false;
   if(Shelf44.list().includes('6')||stories['6'].series!=='blackwood'||stories['6'].episode!==2||Shelf44.list().filter(k=>k==='B').length!==1)return false;
   if(Shelf44.list().includes('9')||stories['9'].series!=='minuit'||stories['9'].episode!==2||Shelf44.list().filter(k=>k==='E').length!==1)return false;
   if(Shelf44.list().includes('U')||stories.U.series!==stories.W.series||stories.U.episode!==2)return false;
   if(Shelf44.list().includes('I')||stories.I.series!=='indocile'||stories.I.episode!==2||Shelf44.list().filter(k=>k==='P').length!==1)return false;
   if(Shelf44.list().includes('Q')||stories.Q.series!=='orimara'||stories.Q.episode!==2||Shelf44.list().filter(k=>k==='N').length!==1)return false;
   if(Shelf44.list().includes('Z')||stories.Z.series!=='nautilus'||stories.Z.episode!==2||Shelf44.list().filter(k=>k==='T').length!==1)return false;
   Schema44.index({schema:1,revision:1,months:{'2027-01':['A','P'],'2027-02':['N','P'],'2027-03':['E','T']},cards:[]});
   for(const [lead,id] of [['M','7'],['R','8'],['E','9'],['B','6']]){
    if(!Schema44.classic(id)||Shelf44.list().includes(id)||stories[id].episode!==2||Shelf44.list().filter(k=>k===lead).length!==1)return false;
   }
   for(const id of ['W','U','I','Q','Z','7','8','9','6']){
    const cover=id+'00';
    const card=Schema44.card({id,level:id==='6'?3:['I','Q'].includes(id)?2:4,file:'d'.repeat(64),cover});
    for (const pair of [[id,'J'],['A',id]]){
     try{Schema44.index({schema:1,revision:1,months:{'2027-01':pair},cards:[card]});return false}catch{}
    }
    const edition=Schema44.book({id,pictures:{[cover]:cover},scenes:{[cover]:{title:{fr:'Essai',en:'Preview'}}}},id);
    Shelf44.books.set(card.file,edition);
    try{
     const r={id,scene:cover,edition44:card};
     if(Shelf44.source(cover)!=='assets/'+cover+'.webp'||
        Shelf44.patch(r,{title:'',choices:[]}).title!==Shelf44.translate('Essai','Preview')||
        Shelf44.patch({...r,edition44:null},{title:'original'}).title!=='original')return false
    }finally{Shelf44.books.delete(card.file)}
   }
   return true
  }""")
  assert p.evaluate("!SilkEnvironment.study && !window.SilkStudy && SilkNotices.html(SilkLanguage.current(),'firebase').includes('https://silksociety.app/suppression.html')")
  assert p.evaluate("!window.Wallet41 && SilkEnvironment.enabled && !Mobile43.backPress()")
  def pick(action):p.locator('[data-do="'+action+'"]').first.click()
  # No real network. Exercise consent and withdrawal through the installed UI.
  p.evaluate("""()=>{
   window.original80=window.SilkSession;
   window.events80=[];
   window.SilkSession=async()=>({uid:'test',ts:()=>0,db:{collection:name=>({doc:id=>({
    update:async v=>events80.push(v), delete:async()=>events80.push('delete')
   })})}})
  }""")
  pick('beta80:menu')
  p.locator('#b80code').fill('d'*32)
  pick('beta80:join')
  assert p.evaluate("!events80.length && !localStorage.getItem('silk.beta80')")
  p.locator('#b80ok').check()
  pick('beta80:join')
  assert p.evaluate('''()=>{
   const before=data.p;
   try{
    const p=data.p={coins:80,ledger:[]};
    pay(p,-15,'test');pay(p,3,'bonus');
    return JSON.parse(localStorage.getItem('silk.beta80')).s.spent===15
   }finally{data.p=before}
  }''')
  pick('beta80:note')
  p.locator('#b80text').fill('<img src=x onerror=alert(1)>')
  pick('beta80:send')
  assert p.evaluate("""()=>{
   const state=JSON.parse(events80.at(-1).state);
   return state.notes.length===1 && !Beta80.report(Beta80.aggregate([state],Date.now())).includes('<img') && !state.profile
  }""")
  pick('beta80:menu')
  pick('beta80:leave')
  pick('beta80:delete')
  assert p.evaluate("events80.at(-1)==='delete' && !localStorage.getItem('silk.beta80')")
  p.evaluate("""()=>{
   window.SilkSession=original80;
   window.previousFirebase80=window.firebase;
   const user={emailVerified:true,isAnonymous:false};
   const records=new Map();
   const collection={get:async()=>({forEach:fn=>records.forEach((v,id)=>fn({data:()=>v,id}))}),
    doc:id=>({set:async d=>records.set(id,d)})};
   window.firebase={apps:[{name:'vault21',auth:()=>({currentUser:user}),firestore:()=>({collection:()=>collection})}],
    firestore:{FieldValue:{serverTimestamp:()=>({toMillis:()=>Date.now()})}}};
  }""")
  pick('beta80:menu')
  pick('beta80:admin')
  pick('beta80:issue')
  assert len(p.locator('#modal .b80 code').inner_text())==32
  assert p.locator('#modal .b80 table').count()>=5
  assert p.evaluate('modal.scrollWidth<=modal.clientWidth+1')
  p.locator('#modal [data-do="close"]').click()
  p.evaluate("()=>{window.firebase=previousFirebase80}")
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
  p.evaluate("data.p.level=9;data.p.rep=200;for(const k of Object.keys(STATS))data.p.base[k]=9;for(const id of 'FVLA')data.p.earned[id+'heart']=true;invitation('R')")
  assert hint in p.inner_text('#modal .difficultyNote34')
  p.locator('#modal details summary').click()
  assert ('Charme' if device=='fr-BE' else 'Charm') in p.inner_text('#modal details')
  assert p.evaluate('modal.scrollWidth<=modal.clientWidth+1')
  cost=p.evaluate("Books69.price(data.p,'R')")
  pick('start:R')
  if cost:
   assert cost==80 and p.evaluate('data.p.coins')==80
   pick('buy69')
  assert p.evaluate('data.p.coins')==80-cost
  pick('pick:B')
  p.reload()
  assert p.evaluate("data.p.name==='Rose' && data.p.runs.R.history.length===1")
  pick('settings');pick('reminder43')
  assert p.evaluate('window.reminded')==device[:2]
  assert p.evaluate('Mobile43.backPress() && Mobile43.backPress() && data.page==="library"')
  assert not errors,errors
  print('Paquet Android',device,'· démarrage, 22 invitations, éditions de Milady, de Sorel, de Noor et de Nemo, sauvegarde hors ligne, rappels et retour')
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
