"""One heart, independent episode records and the same journey on both clients."""
import json
from build import ROOT
from salon52 import apply as salon
from courrier52 import apply as letters
from collections53 import apply as collections


def apply(change):
    assets = ROOT / 'android/web'
    def read(name):
        return (assets / name).read_text()
    def game(old,new):
        change('game.js',old,new)
    def js(obj):
        return json.dumps(obj,ensure_ascii=False,indent=1)
    pairs = {}
    for part in ('52a','52b','53a','53b'):
        pairs.update(json.loads(read('milady'+part+'.json')))
    for part in ('a','b'):
        for chapter in ('sorel54','noor55','nemo56','dantes57','merteuil58','eleanor59','arthur60'):
            pairs.update(json.loads(read(chapter+part+'.json')))
    pairs['1 point, 1 jeton et 10 perles']='1 point, 1 token and 10 pearls'
    pairs['Chaque niveau vous donne un point à attribuer, un jeton et 10 perles. Réussir cinq épreuves différentes avec le même talent le fait aussi progresser. Chaque talent, équipement inclus, est plafonné à 10.']='Each level grants one skill point, one token and 10 pearls. Pass five different tests with the same skill to improve it. Each skill is capped at 10 including equipment.'
    tips={}
    reveals={}
    def translate(pair):
        fr,en=pair
        pairs[fr]=en
        fr_lines,en_lines=fr.split('\n\n'),en.split('\n\n')
        assert len(fr_lines)==len(en_lines)
        pairs.update(zip(fr_lines,en_lines))
        return fr
    for version,key in [('52','W'),('53','U'),('54','I'),('55','Q'),('56','Z'),('57','7'),('58','8'),('59','9'),('60','6')]:
        secret=json.loads(read('confidences'+version+'.json'))
        heading,body=map(translate,secret.pop('letter'))
        tips[key]={}
        reveals[key]={'titre':heading,'lettre':body,'scenes':{}}
        for src,row in secret.items():
            a,b,c,d=map(translate,row)
            tips[key][src]=[a,b]
            reveals[key]['scenes'][src]=[c,d]
    game("const stories={",read('milady52.js')+'\n'+read('milady53.js')+'\n'+read('passage54.js')+'\n'+read('sorel54.js')+'\n'+read('noor55.js')+'\n'+read('nemo56.js')+'\n'+read('dantes57.js')+'\n'+read('merteuil58.js')+'\n'+read('eleanor59.js')+'\n'+read('arthur60.js')+'\nObject.assign(window.SilkEnglish??=Object.create(null),'+js(pairs)+');\nconst stories={\n W:episode52,U:episode53,I:episode54,Q:episode55,Z:episode56,7:episode57,8:episode58,9:episode59,6:episode60,')
    game("'T','O','A'];","'T','O','A','W'];")
    game("const goods={","const goods={\n Wlys:gift52,")
    game("case 'A':return adeleScene(r,p);","case 'W':return miladyScene(r,p);\n  case 'U':return bal53(r,p);\n  case 'I':return havane54(r,p);\n  case 'Q':return madere55(r,p);\n  case 'Z':return lagon56(r,p);\n  case '7':return ile57(r,p);\n  case '8':return versailles58(r,p);\n  case '9':return venise59(r,p);\n  case '6':return venetie60(r,p);\n  case 'A':return adeleScene(r,p);")
    game("function startRun(p,id){","function startRun(p,id){\n if(stories[id]?.shelf==='sagas'&&!hasPass52(p,stories[id]))throw Error('Débloquez d’abord cet épisode.');")
    game("E:{name:'Lady Eleanor Ravenscroft'", "E:{gift:'ribbon',name:'Lady Eleanor Ravenscroft'")
    game("B:{name:'Lord Arthur Blackwood'", "B:{gift:'renard',name:'Lord Arthur Blackwood'")
    # Freeze the last successful crossing for this playthrough, even across a rewind.
    game("if(id==='D')r.thirst=20;", """if(id==='D')r.thirst=20;
 embark56(p,r);
 if(id==='U')r.prior53={...p.solved52.lys[1]};""")
    game("if(thirst!==null)s.thirst=thirst;", """if(thirst!==null)s.thirst=thirst;
 if(r.edition60)s.edition60=true;
 if(r.prior60)s.prior60={...r.prior60};
 if(r.edition59)s.edition59=true;
 if(r.prior59)s.prior59={...r.prior59};
 if(r.edition58)s.edition58=true;
 if(r.prior58)s.prior58={...r.prior58};
 if(r.edition57)s.edition57=true;
 if(r.prior57)s.prior57={...r.prior57};
 if(r.edition56)s.edition56=true;
 if(r.prior56)s.prior56={...r.prior56};
 if(r.edition55)s.edition55=true;
 if(r.prior55)s.prior55={...r.prior55};
 if(r.edition54)s.edition54=true;
 if(r.prior54)s.prior54={...r.prior54};
 if(r.prior53)s.prior53={...r.prior53};""")
    game("p.earned[r.id+tag]", "p.earned[(tag==='heart'?({U:'W',I:'P',Q:'N',Z:'T',7:'M',8:'R',9:'E',6:'B'})[r.id]||r.id:r.id)+tag]")
    game("if(/^[VFXYTOA]", "if(/^[WUIQZ6789]1[56]$/.test(artwork))return artwork+'soir';\n if(/^[VFXYTOA]")
    for key in ('id','v.story'):
        change('cloud.js','storyIds.includes('+key+')',"(storyIds.includes("+key+")||['U','I','Q','Z','7','8','9','6'].includes("+key+"))")
    game(r'^([CR][A-Z]\d\d|L[A-Z])$',r'^([CR][A-Z6789]\d\d|L[A-Z6789])$')
    # Preselect a deterministic no-draw route for second-chance search. It must
    # still satisfy the engine's exact state checks after a missed encounter.
    route={'W%02d'%i:letter for i,letter in enumerate('ABCBCABAACABDBABBA')}
    route.update({'U%02d'%i:letter for i,letter in enumerate('ABABABABABBAAABABA')})
    route.update({'I%02d'%i:letter for i,letter in enumerate('BACAABCBACABABABCA')})
    route.update({'Q%02d'%i:letter for i,letter in enumerate('BCABACABCBACABABCA')})
    route.update({'Z%02d'%i:letter for i,letter in enumerate('CBACBABCACBACBACBA')})
    route.update({'7%02d'%i:letter for i,letter in enumerate('BAACBCACBABACBABCA')})
    route.update({'8%02d'%i:letter for i,letter in enumerate('BCABACBACBACBBACBA')})
    route.update({'9%02d'%i:letter for i,letter in enumerate('BCABCABCBACBABCABA')})
    route.update({'6%02d'%i:letter for i,letter in enumerate('ACBBCABCBACBACBCAA')})
    game('const piste34={','const piste34={'+js(route)[1:-1]+',')
    game('const secrets35={','const secrets35={'+js(reveals)[1:-1]+',')
    game('const conseils34={','const conseils34={'+js(tips)[1:-1]+',')
    salon(change)
    change('ui.js','function intro(){',read('openings58.js')+'\nfunction intro(){')
    change('style.css','.reader .stage{justify-content:center}',read('openings58.css')+'\n.reader .stage{justify-content:center}')
    change('ui.js',"function options(p,r,sc){",read('linen55.js')+'\n'+read('optics56.js')+'\n'+read('loupe59.js')+'\n'+read('press60.js')+'\nfunction options(p,r,sc){')
    change('ui.js','txt(sc.body)+flower+question34(p,r)','txt(sc.body)+linen55(r)+optics56(r)+loupe59(r)+press60(r)+flower+question34(p,r)')
    change('style.css','.reader .stage{justify-content:center}',read('linen55.css')+'\n'+read('optics56.css')+'\n'+read('loupe59.css')+'\n'+read('press60.css')+'\n.reader .stage{justify-content:center}')
    letters(change)
    change('ui.js','function intro(){',read('traversee52.js')+'\nfunction intro(){')
    change('ui.js',"epilogueText(end)+(r.id==='W'?Salon52.next():'')","(r.id==='6'?farewell60(end,txt,art,lang48):epilogueText(end))+(r.id==='W'?crossing52.panel(end,false,p):'')")
    change('ui.js',"epilogueText(e)+(id==='W'?Salon52.next():'')","(id==='6'?farewell60(e,txt,art,lang48):epilogueText(e))+(id==='W'?crossing52.panel(e,true,p):'')")
    change('ui.js',"case 'epilogue':","case 'relay52':if(!crossing52.send(p,r,k))return;break;\n  case 'epilogue':remember53(p,r);remember54(p,r);")
    change('ui.js',"function pending28(r){return !!r&&(","function pending28(r){return !!r&&(r.id==='W'&&!r.end?.contact||r.id==='U'&&!r.closed53||r.id==='I'&&!r.closed54||r.id==='Q'&&!r.closed55||r.id==='Z'&&!r.closed56||r.id==='7'&&!r.closed57||r.id==='8'&&!r.closed58||r.id==='9'&&!r.closed59||r.id==='6'&&!r.closed60||")
    change('ui.js',"for(const run of Object.values(p.runs))delete run.private;", "for(const run of Object.values(p.runs)){if(run.private){remember53(p,run);remember54(p,run)}delete run.private;}")
    change('ui.js',"if(data.quiet&&r)delete r.private;", "if(data.quiet&&r){if(r.private){remember53(p,r);remember54(p,r)}delete r.private;}")
    change('ui.js',"artwork=r.feedback.art;panel=outcome(p,r)", "artwork=r.id==='6'?reaction60(r,r.feedback.art):r.id==='9'?reaction59(r,r.feedback.art):r.id==='7'?reaction57(r,r.feedback.art):r.id==='8'?reaction58(r,r.feedback.art):r.id==='U'&&r.feedback.src==='U13'&&r.won&&r.flags.BOAT?'Ubarque':r.id==='Z'?reaction56(r,r.feedback.art):r.id==='Q'?reaction55(r,r.feedback.art):reaction54(r,r.feedback.art);panel=outcome(p,r)")
    change('ui.js',"return p.earned[id+'heart']?'Cœur conquis'", "return p.earned[Salon52.heart(id)+'heart']?'Cœur conquis'")
    collections(change)
    change('style.css','.reader .stage{justify-content:center}',""".reader .stage{justify-content:center}
.cross52{margin:1rem 0;padding:1rem;border:1px solid var(--line);border-radius:1rem;text-align:left;background:#21121e}
.cross52 .wide{display:block;width:100%;height:auto;max-height:none;aspect-ratio:1/1;border-radius:.65rem}
.cross52 blockquote{margin:1rem 0;text-align:center;letter-spacing:.1em;color:var(--gold)}
.cross52 button{min-height:44px;width:100%;white-space:normal;margin:.35rem 0;line-height:1.35}
""")
    # Shared interface, after the older episode adapters.
    def patch(a,b):change('ui.js',a,b)
    library='\n'.join(read('book69'+lead+'.js') for lead in 'FVLKG')+'\n'+read('library69.js')
    patch('function pending28(r){',library+'\nfunction pending28(r){')
    change('style.css','.reader .stage{justify-content:center}',read('library69.css')+'\n.reader .stage{justify-content:center}')
    patch("case 'start':if(Salon52.paid(k)", """case 'earn69':return showEarnings(p);
  case 'read69':
   if(!p||!Books69.extra(k))return;
   if(!p.books69?.[k])return Books69.ask(p,k,true);
   p.current69=k;data.page='read69';break;
  case 'reset69':
   if(!p?.books69?.[k])return;
   return pop(lang48('Relire la suite ?','Replay this sequel?'),'<p>'+lang48('Le marque-page de cet épisode sera remplacé. Aucun débit.','This replaces the bookmark for this episode. No charge.')+'</p>'+main('again69:'+k,lang48('Recommencer','Restart'))+back('close',lang48('Annuler','Cancel')));
  case 'again69':
   if(!p?.books69?.[k]||!modal.open)return;
   p.books69[k]=Books69.fresh(p,k);p.current69=k;data.page='read69';break;
  case 'preview69':
   if(!p?.books69?.[k]?.end)return;
   p.current69=k;p.books69[k].preview=true;data.page='read69';break;
  case 'move69':
   if(!p||p.current69!==k||data.page!=='read69'||!Books69.move(k,p.books69?.[k],n,stamp))return;
   break;
  case 'start':
   if(p&&Books69.price(p,k))return Books69.ask(p,k,false);
   if(p)Books69.keep(p,k);
   if(Salon52.paid(k)""")
    patch("page==='season'?window.Season.view(p):page==='circle'","page==='read69'?Books69.read(p,p.current69):page==='season'?window.Season.view(p):page==='circle'")
    patch("page!=='season'&&page!=='read'","page!=='season'&&page!=='read69'&&page!=='read'")
    patch("group==='sagas'&&Salon52.isSaga(id)","group==='sagas'&&(Salon52.isSaga(id)||Books69.extra(id))")
    patch("Salon52.shelf(p,list)","Books69.shelf(p,list)")
    patch("Salon52.isSaga(n)?Salon52.heart(n):null","Books69.extra(n)?n:Salon52.isSaga(n)?Salon52.heart(n):null")
    patch("Salon52.isSaga(heart)?back('shelf:sagas:'","(Salon52.isSaga(heart)||Books69.extra(heart))?back('shelf:sagas:'")
    patch("Salon52.onward(p,false,r.id)","Salon52.onward(p,false,r.id)+Books69.onward(p,r.id)")
    patch("hero28(p,id)+firstHearts34","Books69.home(p)+hero28(p,id)+firstHearts34")
    patch("Salon52.isSaga(id)?Salon52.badge(p,id):s.place","storyIds.includes(id)||Salon52.isSaga(id)?Books69.label(p,id):s.place")
    patch("btn(go,label+ico('right')","btn(go,label+(r?'':' · '+Books69.label(p,id))+ico('right')")
    patch("main('start:'+id,'Séduire '+s.short)","main('start:'+id,'Séduire '+s.short+' · '+Books69.label(data.p,id))")
    patch("if(!paid(id)){\n   const r=p?.runs[id]", """if(!paid(id)){
   if(Books69.price(p,id))return '<div class="pass52" translate="no">'+para(locked(id))+
    main((p?'start:':'begin:')+id,t('Épisode 1 · ','Episode 1 · ')+price51(80))+'</div>';
   const r=p?.runs[id]""")
    patch("function firstFree(p,id){","""function firstFree(p,id){
  if(Books69.price(p,id))return t('Épisode 1 · 80 perles. Épisode 2 · 150 perles après résolution. Relectures offertes.','Episode 1 · 80 pearls. Episode 2 · 150 pearls after solving the case. Free replays.');""")
    patch("!paid(id)?t('Jouer gratuitement','Play for free')","!paid(id)?Books69.label(p,id)")
    patch("!paid(id)?t('Gratuit','Free'):p&&hasPass52","!paid(id)?Books69.label(p,id):p&&hasPass52")
    patch("!open?ico('lock')+locked(id)","!open?ico('lock')+locked(id)+' · '+price51(s.price)")
    patch("return '<section class=\"front28 shelves28 gallery29\">'+head+controls29(p,f)+firstHearts34(p,f)","""return '<section class="front28 shelves28 gallery29">'+head+controls29(p,f)+(f.group==='sagas'?'<p translate="no">'+lang48('Une ligne par épisode. Les achats restent sur ce profil. Les suites marquées FR sont en français.','One row per episode. Purchases stay on this profile. Sequels marked FR are in French.')+'</p>':firstHearts34(p,f))""")
    patch("case 'ongoing':return pending28(p.runs[Salon52.current(p,id)])","case 'ongoing':return (p.books69?.[id]&&!p.books69[id].end)||pending28(p.runs[Salon52.current(p,id)])")
    patch("k==='C'?'Après un cœur':stories[k].place","k==='C'?'Après un cœur':Books69.label(null,k)")
    patch("main('begin:'+id,'Séduire '+s.short)","main('begin:'+id,'Séduire '+s.short+' · '+Books69.label(null,id))")
    patch("s.grade==='Facile'?'<p class=\"muted\">Pour bien débuter","s.grade==='Facile'&&!Books69.price(data.p,id)?'<p class=\"muted\">Pour bien débuter")
    # Future grants only. Saved balances and purchased passes are authoritative.
    game("coins:100,ledger:[['Testament',100]]","coins:80,ledger:[['Testament',80]]")
    game("grant('lock'+k,25,5,0","grant('lock'+k,25,3,0")
    game("grant('heart',250,120,25","grant('heart',250,25,25")
    game("pay(p,25,'Niveau '","pay(p,10,'Niveau '")
    game('1 jeton et 25 perles','1 jeton et 10 perles')
    game('price:120,','price:150,')
    game('episode:1,count:10,price:150','episode:1,count:10,price:80')
    game('...episode52,episode:2,place:', '...episode52,episode:2,price:150,place:')
    patch('coin(100)','coin(80)')
    patch('un jeton et 25 perles','un jeton et 10 perles')
    patch('rapporte 5 perles à sa première ouverture. Chaque nouvelle conquête en rapporte 120.', 'rapporte 3 perles à sa première ouverture. Chaque nouvelle conquête en rapporte 25.')
    patch('earns 5 pearls. Winning a heart for the first time earns 120.', 'earns 3 pearls. Winning a heart for the first time earns 25.')
    patch("case 'begin':","case 'free70':return act('begin:'+k);\n  case 'begin':")
    patch("function intro(){","""function welcome70(){
 const t=lang48;
 return '<div class="welcome70" translate="no"><strong>'+t('Trois premières aventures gratuites','Three free first adventures')+'</strong><div>'+
 ['F','V','L'].map(id=>btn('free70:'+id,art(stories[id].portrait)+'<span>'+esc(stories[id].short)+'</span>','')).join('')+
 '</div><small>'+t('Choisissez votre première rencontre avant de créer votre personnage.','Pick your first encounter before creating your character.')+'</small></div>'
}
function intro(){""")
    patch("<br>Qui séduirez-vous en premier ?</p>'+","</p>'+welcome70()+")
    patch("html=title('Le testament d’Agatha'", """html=('<div class="start70" translate="no">'+
    (['F','V','L'].includes(d.firstStory)?lang48('Votre première rencontre gratuite · ','Your free first encounter · ')+esc(stories[d.firstStory].short):
    lang48('Louise, Adrien et Leyla · Trois aventures gratuites','Louise, Adrien and Leyla · Three free adventures'))+'</div>')+title('Le testament d’Agatha'""")
