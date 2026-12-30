"""Construit la copie Android à partir des sources, sans modifier Hosting."""
from build import ROOT, build
import shutil, tempfile
dest=ROOT/'android/build/bundled'
with tempfile.TemporaryDirectory() as td:
    src=ROOT/'android/web'
    stage=ROOT/'android/build'
    stage.mkdir(exist_ok=True,parents=True)
    package=build('pilot',td+'/pilot')
    assert package['projectId']=='silk-society'
    shutil.rmtree(dest,ignore_errors=True)
    shutil.copytree(td+'/pilot/site',dest)
    for name in ('resultats.html','results.js','results-source.js','results.css'):
        (dest/name).unlink()
    def change(file,a,b,minimum=1):
        p=dest/file
        t=p.read_text()
        assert t.count(a)>=minimum,(file,a)
        p.write_text(t.replace(a,b))
    # Les pages distantes, cadres, formulaires et scripts externes sont exclus.
    change('index.html','<meta charset="utf-8">',"""<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://www.googleapis.com https://firebaseinstallations.googleapis.com https://europe-west1-silk-society.cloudfunctions.net; base-uri 'none'; form-action 'none'; frame-src 'none'">""")
    change('index.html','<script src="language.js">','<script src="mobile43.js"></script><script src="language.js">')
    change('ui.js',"case 'notices':","case 'reminder43':return SilkDevice.reminders(SilkLanguage.current());\n  case 'notices':")
    change('ui.js',"pop('Préférences',","pop('Préférences',small('reminder43','Mes rappels de lecture')+")
    change('ui.js','V0.42','V0.47')
    change('cloud.js','const url=URL.createObjectURL','if(window.SilkDevice)return SilkDevice.exportCopy(JSON.stringify(file,null,2));\n  const url=URL.createObjectURL')
    change('wallet.js',"if(!window.SilkEnvironment?.emulator||location.protocol!=='http:'||location.port!=='8080')return;","if(!window.SilkDevice?.laboratory())return;")
    change('wallet.js',"if(!w.revision)h+=main('economy:welcome','Recevoir 130 perles de test · Gratuit');\n  else h+=", "if(w.account)h+=window.Mobile43.shop(w.account);\n  h+=")
    change('wallet.js',"if(k==='welcome')body.action='welcome';","if(k==='play')return window.Mobile43.order(u,sku);")
    change('wallet.js',"http://127.0.0.1:8081/wallet41","https://europe-west1-silk-society.cloudfunctions.net/wallet43")
    change('wallet.js','Recette locale · Aucun paiement réel.', 'Laboratoire Google Play · Carte de test uniquement.')
    change('wallet.js','if(!active())return;\n   if(!response.ok)',"if(!active())return;\n   if(response.ok&&w.account)window.Mobile43.bind(u,w.account);\n   if(!response.ok)")
    shutil.copyfile(src/'mobile43.js',dest/'mobile43.js')
    for name in ('schema44.js','cache44.js','shelf44.js'):
        shutil.copyfile(src/name,dest/name)
    change('index.html','<script src="ui.js">','<script src="schema44.js"></script><script src="cache44.js"></script><script src="shelf44.js"></script><script src="ui.js">')
    def ui(a,b):change('ui.js',a,b)
    # Les filtres indiquent l’échelle. Les fiches donnent un conseil adapté à la rencontre.
    old_note=next(line for line in (dest/'ui.js').read_text().splitlines() if line.startswith('const difficultyNote34='))
    ui(old_note, '')
    ui("difficulties34)+difficultyNote34+", "difficulties34)+Mobile43.difficultyGuide()+")
    change('ui.js', '+difficultyNote34+', '+Mobile43.difficultyGuide(s)+', 2)
    change('game.js','function scene(r,p){','function scene(r,p){return Shelf44.patch(r,originalScene44(r,p))}\nfunction originalScene44(r,p){')
    change('game.js',"['nacre','deck','report']","['nacre','deck','report','edition44']")
    change('game.js',"const canMeetC=p=>!!p.runs.C||","const canMeetC=p=>!!p.runs.C||Object.keys(p.serial44||{}).some(k=>Shelf44.serial(k)&&p.earned[k+'heart'])||")
    ui('src="assets/\'+esc(id)+\'.webp"', 'src="\'+Shelf44.source(id)+\'"')
    ui("Vingt et un cœurs à conquérir.", "'+(Shelf44.list().length===21?'Vingt et un cœurs à conquérir.':Shelf44.list().length+Shelf44.translate(' cœurs à conquérir.',' hearts to win.'))+'")
    ui("'Découvrir les 21 cœurs'", "Shelf44.translate('Découvrir les '+Shelf44.list().length+' cœurs','Meet all '+Shelf44.list().length+' characters')")
    ui("'Découvrir les '+storyIds.length+' cœurs'", "Shelf44.translate('Découvrir les '+Shelf44.list().length+' cœurs','Meet all '+Shelf44.list().length+' characters')")
    ui("const list=order28.filter", "const list=Shelf44.list().filter")
    ui('  switch(progress){','  if(Shelf44.serial(id))return Shelf44.progress(p,id,progress);\n  switch(progress){')
    ui('function browse28(id){','function browse28(id){\n if(Shelf44.serial(id))return Shelf44.invite(id);')
    ui("art(stories[k].portrait)+'<span><b>'","art(stories[k].portrait)+'<span>'+Shelf44.badge(k)+'<b>'")
    ui("function coverAction28(p,id){","function coverAction28(p,id){\n if(Shelf44.serial(id))return Shelf44.record(id)?'open44:'+id:'invite:'+id;")
    ui("const status=locked?", "const saved=Shelf44.record(id,p);\n const status=saved?(won?'Cœur conquis':saved.finished?'À retenter':'En cours'):locked?")
    ui("return btn(action,art(s.portrait)+\n", "return btn(action,art(s.portrait)+Shelf44.badge(id)+\n")
    ui("function invitations30(day=daily()){","function invitations30(day=daily()){\n const custom=Shelf44.month(day);if(custom)return custom;")
    ui("const action=pending28(r)?", "const action=Shelf44.record(id)?(Shelf44.record(id).finished?'Relire la fin':'Reprendre'):pending28(r)?")
    ui("const matches=visible29(p,{gender,group:'all'}),","const all44=visible29(p,{gender,group:'all'}),matches=all44.filter(x=>!Shelf44.serial(x)),")
    ui("const row=matches.filter", "const row=all44.filter")
    ui("const rank=k=>pending28", "const rank=k=>Shelf44.serial(k)?6:pending28")
    ui("'+hero28(p,id)+firstHearts34", "'+Shelf44.resume(p)+hero28(p,id)+firstHearts34")
    ui("album?window.Season.collection(p):kept", "album?Shelf44.archives(p,true)+window.Season.collection(p):kept")
    ui("'<p>'+info+'</p>'+(r?", """'<p>'+info+'</p>'+(Shelf44.record(id)?btn('restart44:'+id,ico('repeat')+'Rejouer','again28'):r?""")
    ui('function invitation(id){','function invitation(id){\n if(Shelf44.serial(id))return Shelf44.invite(id);')
    ui("if(k&&k!=='C'&&storyIds.includes(k))","if(k&&k!=='C'&&(storyIds.includes(k)||Shelf44.serial(k)))")
    ui("if(storyIds.includes(first))invitation(first)","if(storyIds.includes(first)||Shelf44.serial(first))invitation(first)")
    ui("pop('Préférences',small('reminder43'", "pop('Préférences',Shelf44.status()+small('sync44',Shelf44.translate('Actualiser la bibliothèque','Refresh library'))+small('reminder43'")
    ui("pop('Archives','<div class=\"picker38\">'+search+", "pop('Archives','<div class=\"picker38\">'+search+Shelf44.archives(p)+")
    ui("(!mine.length?'<p>Vos histoires", "(!mine.length&&!Shelf44.archives(p)?'<p>Vos histoires")
    ui("const has=books38(p).length;", "const has=books38(p).length||Shelf44.archives(p);")
    ui("function journal(p){", "function journal(p){\n if(p.read44&&Shelf44.record(p.read44))return Shelf44.notebook(p);")
    ui("function render(stay=false){","function render(stay=false){\n Shelf44.setup();")
    ui("(page==='read'&&r?storyView(p,r):","(page==='serial44'?Shelf44.reader(p):page==='read'&&r?(Shelf44.ready(r)?storyView(p,r):Shelf44.waiting()):")
    ui("page!=='read'&&reading","page!=='read'&&page!=='serial44'&&reading")
    ui("pg==='read'?'shelf:all'","pg==='read'||pg==='serial44'?'shelf:all'")
    ui("case 'book':if(!storyIds", "case 'book':delete p.read44;if(!storyIds")
    ui("case 'resume':if(!p.runs[k])return;", "case 'resume':if(!p.runs[k]||Shelf44.classicAction(a,k))return;delete p.read44;")
    ui("case 'start':data.story=k;startRun(p,k);", """case 'sync44':modal.close();return Shelf44.refresh(true);
  case 'new44':return Shelf44.open(k,true);
  case 'open44':return Shelf44.open(k,false);
  case 'restart44':return Shelf44.restart(k);
  case 'move44':return Shelf44.move(k,n,stamp);
  case 'start':if(!storyIds.includes(k)||Shelf44.classicAction(a,k))return;
   delete p.read44;data.story=k;startRun(p,k);
   if(Shelf44.cards.has(k))p.runs[k].edition44=Shelf44.cards.get(k);""")
    with (dest/'ui.js').open('a') as f:f.write('\nShelf44.restore();Shelf44.boot();\n')
    with (dest/'style.css').open('a') as f:f.write("""
.fresh44{display:block;color:#ffdda0;font-size:.73rem;font-weight:700;letter-spacing:.04em}
.jacket28 .fresh44{position:absolute;left:8px;top:44px;background:#501c39;color:#fff4db;z-index:2;padding:4px 8px;border-radius:4px}
.front28>.quick28{margin:8px auto;width:100%;max-width:38rem}
""")
    ui("slot=+k;data=readSlot(slot)||initial();", "slot=+k;data=readSlot(slot)||initial();Shelf44.restore();")
    # La version Android ne contribue pas aux études du pilote web.
    change('environment-config.js','"study":true','"study":false')
    shutil.copyfile(src/'privacy45.js',dest/'privacy45.js')
    change('index.html','<script src="mentions.js">','<script src="privacy45.js"></script><script src="mentions.js">')
    change('mentions.js',"const version = '2026-12-29.2'", "const version = '2026-12-29.3'")
    change('mentions.js',"return blocks.join('');", "return window.SilkPrivacy45(lang)+blocks.join('');")
    for name in ['mentions.js','cloud.js']:
        change(name,'"suppression.html"','"https://silksociety.app/suppression.html"')
    # Android referral codes reuse the historical parent and the existing scoring rules.
    shutil.copyfile(src/'referral47.js',dest/'referral47.js')
    change('index.html','<script src="society.js">','<script src="referral47.js"></script><script src="society.js">')
    ui('characterGender38(d)+main(', 'characterGender38(d)+Referral47.field()+main(')
    ui('if(page===\'shop\'&&storeTab', "if(page==='court')Referral47.paint(p);\n if(page==='shop'&&storeTab")
    def court(a,b):change('society.js',a,b)
    court("main('soc:join'", "Referral47.field()+main('soc:join'")
    court("main('circle:open'", "Referral47.panel(p)+main('circle:open'")
    court("if(k==='open'||k==='vote')", "if(['seen47','copy47'].includes(k))return Referral47.action(k,p);\n if(k==='open'||k==='vote')")
    court("const done=Math.min", """if(p!==data.p)return;
 if(!old&&!join)return;
 if(!old&&join&&data.code47?.trim()){
  const raw=data.code47;
  parent=await Referral47.resolve(rows,id,raw);
  if(p!==data.p||raw!==data.code47)return;
  if(!parent)return toast(Referral47.t('Code invalide. Vérifiez-le ou effacez-le pour entrer sans parrain.','Invalid code. Check it or clear it to join without a sponsor.'));
 }
 const done=Math.min""")
    court('const combined=[', """if(!old){p.member=id;delete data.code47;delete data.sponsor;data.seen47={member:id,children:[]};persist()}
 const combined=[""")
    court("persist();if(data.page==='court')", """Referral47.notice(id,combined,Math.max(0,p.influence-prev),!old);
 persist();if(data.page==='court')""")
    court("if(p.influence>prev)toast('Influence +'+(p.influence-prev)+' · '+rank(p));","")
    court('function letter(p,heart,style=0)', 'async function letter(p,heart,style=0)')
    court('const url=address({cour:p.member,...(heart?{heart}:{lettre:String(style),mois:month})});',
          'const url=Referral47.invitation(await Referral47.code(p.member));')
    court("text+' '+url)+'\" target=\"_blank\"","text+' '+url)+'\"")
    with (dest/'style.css').open('a') as f:f.write("""
.ref47{display:grid;gap:10px;margin:16px 0;text-align:left}
.ref47 input{width:100%;min-width:0;box-sizing:border-box;font:inherit;letter-spacing:.08em;text-transform:uppercase;padding:12px;border:1px solid var(--line);border-radius:8px;color:inherit;background:#21121e}
.ref47 output{font-size:1.35rem;letter-spacing:.1em;color:var(--gold);user-select:text}
.ref47 small{line-height:1.45}
""")
