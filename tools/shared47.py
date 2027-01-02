"""Common invitation UI and Court integration. Android and Hosting both use this step."""
from pathlib import Path
from build import ROOT
import re
WEB_FILES={'index.html','ui.js','style.css','society.js','cloud.js','game.js','season.js'}

def apply_shared(dest):
    def change(file,a,b,minimum=1):
        p=dest/file
        t=p.read_text()
        assert t.count(a)>=minimum,(file,a)
        p.write_text(t.replace(a,b))
    def ui(a,b):change('ui.js',a,b)
    # Les filtres indiquent l’échelle. Les fiches donnent un conseil adapté à la rencontre.
    old_note=next(line for line in (dest/'ui.js').read_text().splitlines() if line.startswith('const difficultyNote34='))
    ui(old_note, '')
    ui("difficulties34)+difficultyNote34+", "difficulties34)+Mobile43.difficultyGuide()+")
    change('ui.js', '+difficultyNote34+', '+Mobile43.difficultyGuide(s)+', 2)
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

    from onboarding48 import apply
    apply(dest,change)
    from gallery49 import apply as portraits
    portraits(dest,change)
    from wardrobe50 import apply as wardrobe
    wardrobe(change)
    # The Android edition layer still has the last word on downloaded chapters.
    original='originalScene44' if 'function originalScene44(r,p){' in (dest/'game.js').read_text() else 'scene'
    signature='function '+original+'(r,p){'
    change('game.js',signature,(ROOT/'android/web/stories51.js').read_text()+'\n'+signature+'return edit51(r,source51(r,p))}\nfunction source51(r,p){')
    ui("return '<div class=\"list\">'+sc.choices.map(q=>{", "const ordered=readingOrder51(r,sc.choices);return '<div class=\"list\">'+ordered.map((q,pos)=>{")
    ui("'<span class=\"circle\">'+q.id+'</span><span>'+esc(q.label)", "'<span class=\"circle\">'+(ordered===sc.choices?q.id:String.fromCharCode(65+pos))+'</span><span>'+esc(q.label)")
    ui('function promenade(p){',(ROOT/'android/web/outfits51.js').read_text()+'\nfunction promenade(p){')
    ui('function goodsInfo(p,k,fromWardrobe=false){',"""function goodsInfo(p,k,fromWardrobe=false){
 if(goods[k][2]==='wear')return outfit51(p,k,fromWardrobe);""")
    ui("case 'buy':buy(p,k);", "case 'buy':if(p.owned.includes(k))return;buy(p,k);")
    with (dest/'style.css').open('a') as f:f.write('\n'+(ROOT/'android/web/outfits51.css').read_text())
    reader=ROOT/'android/web'
    ui('function render(stay=false){',(reader/'reader50.js').read_text()+'\nfunction render(stay=false){')
    ui("if(page==='court')Referral47.paint(p);","if(page==='read')reader50(app.querySelector('.reader .stage img.cover'));\n if(page==='court')Referral47.paint(p);")
    with (dest/'style.css').open('a') as f:f.write('\n'+(reader/'reader50.css').read_text())

    from saga52 import apply as saga
    saga(change)
    source=ROOT/'android/web'
    generated=(dest/'ui.js').read_text()
    def block(start,end,new):
        i=generated.index(start)
        ui(generated[i:generated.index(end,i)],new+'\n')
    block('function card51(', 'function outfit51(', '')
    block('function promenade(p){','function price42(price){',(source/'boutique75.js').read_text())
    block(' const listing=Object.entries(goods)', ' const packsHTML=', '')
    block("  case 'step':{const rail=", "  case 'city':", '')
    ui("if(page==='shop'&&storeTab==='wear')initLooks();","")
    ui("case 'item':if(goods[k][2]==='wear')data.look=k;goodsInfo(p,k);", "case 'item':goodsInfo(p,k);")
    ui("if(a==='shop'){storeTab='wear';", "if(a==='shop'){focusStat='all';storeTab='wear';")
    ui("r.shopping=true;storeTab='wear'", "r.shopping=true;focusStat='all';storeTab='wear'")
    ui(next(x for x in generated.splitlines() if x.startswith(" chips('tab',tabs,storeTab)")), """ chips('tab',tabs,storeTab)+'<div class="controls24">'+(storeTab==='wear'?styleChoice(p):'')+filters+'</div>'+(pack?packsHTML:promenade(p,storeTab))+'</section>'""")
    ui("case 'filter':focusStat=k;", """case 'talentShop75':if(!p||!keys.includes(k))return;data.page='shop';storeTab='wear';focusStat=k;delete data.return52;break;
  case 'filter':focusStat=k;""")
    with (dest/'style.css').open('a') as f:f.write('\n'+(source/'boutique75.css').read_text())
    block('function home28(p){','function initStories28()', (source/'hearts72.js').read_text()+"\nfunction home28(p){return Hearts72.home(p)}")
    block('function pair30(p,ids){','function month28(p){','')
    ui(next(x for x in generated.splitlines() if "case 'pairInfo':" in x),"  case 'turn72':return Hearts72.turn(k,n);\n  case 'available74':if(p)return Hearts72.available(p);return;\n  case 'legend73':return Hearts72.preview(p,k);")
    ui("legends:'Cœurs de légende'","legends:lang48('Figures littéraires','Literary figures')")
    ui("back('difficulty:all','Toutes les difficultés'))+'</div>')","back('difficulty:all','Toutes les difficultés'))+'</div>'+(f.difficulty==='all'?Hearts72.legends(null,f.gender):''))")
    ui("ico(k==='C'?'lock':'next')","ico(Hearts72.gate(null,k)?'lock':'next')")
    ui("return id==='C'&&!canMeetC(p)?'unlock':","return Hearts72.gate(p,id)?'invite:'+id:")
    ui("locked=id==='C'&&!canMeetC(p),won=","locked=!!Hearts72.gate(p,id),won=")
    ui("locked?'Après un cœur':","locked?lang48('À débloquer','Locked'):")
    ui("stats(p,r,true)+'<details><summary>Que change mon niveau ?", "stats(p,null,true)+'<div translate=\"no\">'+Hearts72.experience(p)+'</div><details><summary>Que change mon niveau ?")
    # Share the shop's pack selector, prices and confirmation with the rewards dialog.
    ui("function shop(p){", """function pearlPacks78(){
 return '<div class="list">'+packs.map(([name,value,cost],i)=>btn('pack:'+i,coin(value)+'<b>'+name+'</b><span>'+price42(cost)+'</span>','pack')).join('')+'</div>'
}
function earnOffer78(p){
 const t=lang48;
 return '<section class="offer78"><div class="split"><span translate="no">'+t('Mon solde','My balance')+'</span>'+coin(p.coins)+'</div>'+
 '<details><summary class="primary" translate="no">'+t('Acheter des perles','Buy pearls')+'<small>'+t('Simulation · Aucun débit réel','Simulation · No real charge')+'</small></summary>'+
 pearlPacks78()+'</details><h3 translate="no">'+t('Mes récompenses','My rewards')+'</h3></section>'
}
function shop(p){""")
    ui("""<div class="list">'+packs.map(([n,v,c],i)=>btn('pack:'+i,coin(v)+'<b>'+n+'</b><span>'+price42(c)+'</span>','pack')).join('')+'</div>'""","'+pearlPacks78()")
    ui("function showEarnings(p,saga=false){pop('Gagner des perles',","function showEarnings(p,saga=false){pop('Gagner des perles', earnOffer78(p)+(saga?'':'<p translate=\"no\">'+lang48('Ouvrez une nouvelle serrure parmi les six premières pour gagner 3 perles. Un nouveau cœur rapporte 25 perles et chaque niveau gagné en rapporte 10.','Each new lock from 1 to 6 earns 3 pearls. A new heart earns 25 pearls and each level earns 10.')+'</p>')+")
    ui("const list=visible29(null,f);","const list=Hearts72.sorted(visible29(null,f));")
    ui("case 'available':return !p.earned[id+'heart']", "case 'available':return !Hearts72.gate(p,id)&&!p.earned[id+'heart']")
    ui("function invitation(id){","function invitation(id){\n if(data.p&&Hearts72.gate(data.p,id))return Hearts72.locked(data.p,id);")
    ui("if(p&&Books69.price(p,k))", "if(p&&Hearts72.gate(p,k))return Hearts72.locked(p,k);\n   if(p&&Books69.price(p,k))")
    ui("sagas:'Sagas'","sagas:lang48('Plusieurs épisodes','Multiple episodes')")
    ui("Cœurs à conquérir","Cœurs à prendre")
    ui("Saga · ", "")
    ui("k==='C'?'Après un cœur':Books69.label(null,k)","Books69.label(null,k)")
    ui("if(Salon52.isSaga(id))return Salon52.invite(guide52,true,id);","if(Hearts72.gate(null,id))return Hearts72.publicInfo(id,guide52);\n if(Salon52.isSaga(id))return Salon52.invite(guide52,true,id);")
    ui("const s=stories[id],guide52=Mobile43.difficultyGuide(s);","const s=stories[id];let guide52=Mobile43.difficultyGuide(s);")
    change('style.css','.reader .stage{justify-content:center}',(source/'hearts72.css').read_text()+'\n.reader .stage{justify-content:center}')

    # All debits pass here, including purchases confirmed outside act().
    change('game.js','p.coins+=n;p.ledger.unshift', 'p.coins+=n;if(n<0&&typeof Beta80!=="undefined")Beta80.debit(p,-n);p.ledger.unshift')
    # Session privée commune, indépendante des études historiques.
    ui("function act(action){", (source/'beta80.js').read_text()+"""
function act(action){
 if(action.startsWith('beta80:'))return Beta80.handle(...action.split(':').slice(1));
 return Beta80.action(action,()=>play80(action))
}
function play80(action){""")
    ui("legalLink38()+'</div>'","Beta80.bar()+legalLink38()+'</div>'")
    ui("pop('Préférences',","pop('Préférences',(study?'':Beta80.button('menu',lang48('Bêta privée','Private beta')))+")
    ui("app.innerHTML=(unavailable?", "Beta80.tick();app.innerHTML=(page==='intro'?'':Beta80.bar())+(unavailable?")
    ui("libraryTab=data.shelf||'books';if(data.p&&window.Season)", "Beta80.init();libraryTab=data.shelf||'books';if(data.p&&window.Season)")
    with (dest/'style.css').open('a') as f:
        f.write('\n'+(source/'beta80.css').read_text())

    # Reuse the same transition rules in the isolated browser test harness.
    engine=(ROOT/'server/court81/engine.cjs').read_text().replace('module.exports=', 'return ')
    ui('const Beta80=(()=>{',"const engine81=(()=>{\n"+engine+"\n})();\n"+(source/'nobles81.js').read_text()+'\n'+(source/'court81.js').read_text()+'\nconst Beta80=(()=>{')
    ui("if(action.startsWith('beta80:'))","if(action.startsWith('salon81:'))return Court81.handle(...action.split(':').slice(1));\n if(action.startsWith('beta80:'))")
    court("let h=head+'<div class=\"identity\">'", """let h=head+Court81.banner(p)+'<section class="courtLegacy"><h2 translate="no">'+lang48('Ma Maison et mes protégés','My House and protégés')+'</h2><p translate="no">'+lang48('Le parrainage fait grandir votre influence. Votre rang à la Cour dépend du Prestige.','Sponsorship increases influence. Your Court rank depends on Prestige.')+'</p><div class="identity">'""")
    court("Faites entrer vos proches à la Cour. Votre premier titre exige 200 points d’influence.","""<span translate="no">'+lang48('Six invitations vous attendent. Entrez sans parrain si vous le souhaitez. Vous pourrez choisir plus tard de publier votre profil de rencontre.','Six invitations await. You can enter without a sponsor and decide later whether to publish a social profile.')+'</span>""")
    court("main('circle:open','Mon cercle privé · Salon et missives')","small('circle:open',lang48('Salon de mon cercle privé','My private circle'))")
    court("small('soc:refresh','Actualiser la Cour')","small('soc:refresh',lang48('Actualiser ma Maison','Refresh my House'))")
    court("return '<section class=\"inner narrow\">'+h+'</section>';", "return '<section class=\"inner narrow\">'+h+'</section></section>';")
    ui("chips('tab',tabs,storeTab)","Court81.banner(p,true)+chips('tab',tabs,storeTab)")
    with (dest/'style.css').open('a') as f:
        f.write('\n'+(source/'court81.css').read_text().replace('SPRITE82',(source/'court82.b64').read_text().strip()).replace('SPRITE81',(source/'court81.b64').read_text().strip()))

    ui("const note=first==='all'?", "const note=target82(p)!=='all'?lang48('Rencontres limitées au sexe opposé.','Only opposite-sex encounters.'):first==='all'?")
    # The private choice overrides temporary filters, including after resetting the catalogue.
    ui("gender:valid(genres29,saved.gender)", "gender:target82()==='all'?valid(genres29,saved.gender):target82()")
    ui("function genderBar29(p,selection){","function genderBar29(p,selection){if(target82()!=='all')return small('settings',lang48('Sexe opposé uniquement · Modifier','Opposite sex only · Edit'));")
    ui("characterGender38(d)+Referral47.field()", "characterGender38(d)+preference82(d)+Referral47.field()")
    ui("pop('Préférences',", "pop('Préférences',preference82(data.p,true)+")
    ui("case 'characterGender':", """case 'choice82':{
   if(!p&&!d)return;
   if(p&&(k==='woman'||k==='man')){p.gender=k==='woman'?'women':'men';data.opposite82=true}
   else if(firstGender38(p||d)!=='all')data.opposite82=!data.opposite82;
   data.discovery={...preferences29(),gender:'all'};
   persist();render(true);if(k!=='creation')settings();return
  }
  case 'characterGender':
   if(k==='none')data.opposite82=false;""")
    ui("if(pending28(p.runs[data.story]))","if((target82()==='all'||stories[data.story]?.gender===target82())&&pending28(p.runs[data.story]))")
    ui("find(id=>pending28(p.runs[id]))","find(id=>(target82()==='all'||stories[id]?.gender===target82())&&pending28(p.runs[id]))")
    ui("function invitation(id){","function invitation(id){if(data.p&&target82()!=='all'&&stories[id]?.gender!==target82())return settings();")
    ui("function act(action){","""function act(action){
 const [op82,id82]=action.split(':');
 if(data.p&&target82()!=='all'&&['invite','start','resume','restart','read69'].includes(op82)&&stories[id82]&&stories[id82].gender!==target82())return settings();""")

def web(site):
    apply_shared(site)
    mobile=ROOT/'android/web'
    version=re.search(r"versionName '([0-9]+[.][0-9]+)[.]0'",(ROOT/'android/build.gradle').read_text()).group(1)
    source=(mobile/'mobile43.js').read_text()
    assert 'V'+version in source
    guide=source[source.index(' function difficultyGuide('):source.index(' function backPress(')]
    ui=site/'ui.js'
    body=ui.read_text().replace('V0.42','V'+version).replace('Mobile43.difficultyGuide','difficultyGuide')
    assert body.count('difficultyGuide(')==3 and 'V'+version in body
    guide=guide.replace('function difficultyGuide(story){',"""function difficultyGuide(story){
  const t=(fr,en)=>SilkLanguage.current()==='fr'?fr:en;""")
    ui.write_text(body+'\n'+guide)
    social=site/'society.js'
    referral=(mobile/'referral47.js').read_text()
    # The web invitation works without Play enrollment.
    offset=referral.index(' function invitation(value)')
    end=referral.index(' async function action',offset)
    referral=referral[:offset]+""" function invitation(value){
  return t('Rejoignez-moi à la Cour de Silk Society (18+). Saisissez mon code avant de rejoindre la Cour.',
           'Join me at the Court of Silk Society (18+). Enter my code before joining the Court.')+
         ' '+value+' https://silksociety.app/'
 }
"""+referral[end:]
    social.write_text(referral+'\n'+social.read_text())
    page=site/'index.html'
    html=page.read_text()
    for name in sorted(WEB_FILES-{'index.html'}):
        assert '"'+name+'"' in html
        html=html.replace('"'+name+'"','"'+name+'?v='+version+'"')
    page.write_text(html)
    return version
