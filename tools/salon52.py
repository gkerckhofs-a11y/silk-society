"""Shared Saga shelf, episode details, purchase confirmation and replay UI."""
from pathlib import Path


def apply(change):
    def ui(before, after):
        change('ui.js', before, after)

    web=Path(__file__).resolve().parents[1]/'android/web'
    ui('function intro(){',(web/'salon52.js').read_text()+'\nfunction intro(){')
    anchor='.reader .stage{justify-content:center}'
    change('style.css',anchor,anchor+'\n'+(web/'salon52.css').read_text())

    # Android already injects live Shelf44 counts. Only the original web strings remain.
    change('ui.js','Vingt et un cœurs à conquérir.<br>',
           "'+storyIds.length+lang48(' cœurs à conquérir.',' hearts to win.')+'<br>",0)
    change('ui.js',"'Découvrir les 21 cœurs'",
           "lang48('Découvrir les '+storyIds.length+' cœurs','Meet all '+storyIds.length+' characters')",0)
    change('ui.js',"'Découvrir les '+storyIds.length+' cœurs')+'</section>'",
           "lang48('Découvrir les '+storyIds.length+' cœurs','Meet all '+storyIds.length+' characters'))+'</section>'",0)
    ui('const character28={',"const character28={W:'Milady',U:'Milady',I:'Capitaine Sorel',Q:'Lady Noor Grey',Z:'Capitaine Nemo','7':'Edmond Dantès','8':'Madame de Merteuil','9':'Lady Eleanor','6':'Lord Arthur',")
    ui("const order28=[","const order28=['W',")
    ui("class=\"mini28\">'+['T','A','O']", "class=\"mini28\">'+['W','T','A']")
    ui('const groups29={',"const groups29={sagas:'Sagas',")
    ui("const roles={","""const roles={
 '6':['Vous dessinez les costumes du carnaval de Venise pour Nell Reed. Pendant l’ouverture de l’opéra, on lui vole la paie des six graveuses. Avec Arthur, identifiez le voleur avant que le paquebot de Trieste ne lève l’ancre à la fin du spectacle.',
    'You’re sketching the Venice carnival costumes for Nell Reed. During the overture, someone steals the six engravers’ wages from her. Help Arthur identify the thief before the steamer for Trieste sails at the end of the opera.'],
 '9':['À Venise, Giulia et Conti se disputent le prix des verriers de Murano. Le jury a choisi un cygne sans connaître le nom de son auteur. À minuit, la personne qui l’a façonné recevra les clefs de la verrerie.',
    'In Venice, Giulia and Conti are both claiming the Murano glassmakers’ prize. The judges chose a swan without knowing who made it. At midnight its maker will receive the keys to the glassworks.'],
 '7':['À Marseille, vous classez les dossiers de succession. Sur l’île de Monte-Cristo, Lucia et onze autres couturières de voiles vont perdre leur navire aux enchères. Avec Edmond, prouvez avant le coucher du soleil qu’elles ont déjà payé L’Hirondelle.',
    'You organise estate records in Marseille. On Monte Cristo, Lucia and her eleven fellow sailmakers are about to lose their ship at auction. Help Edmond prove before sunset that they have already paid for L’Hirondelle.'],
 '8':['Vous soufflez leurs répliques aux acteurs d’un théâtre parisien. À Versailles, un oiseau mécanique imite la voix de la marquise et accuse l’actrice Louise d’un vol de diamants. Avant minuit, faites entendre au salon les ordres du maître chanteur.',
    'You work as a prompter in a Paris theatre. At Versailles, a mechanical bird mimics the marquise’s voice to accuse Louise, an actress, of stealing diamonds. Make sure the guests hear the blackmailer’s orders before midnight.'],
 Z:['Vous restaurez les lentilles des phares de Bombay. Aux Maldives, Zahra, une astronome, est prisonnière d’un observatoire englouti. À bord du Nautilus, déchiffrez ses signaux avec Nemo et libérez-la avant l’aube.',
    'You restore lighthouse lenses in Bombay. In the Maldives, an astronomer named Zahra is trapped in a sunken observatory. Aboard the Nautilus, read her signals with Nemo and free her before dawn.'],
 Q:['À Madère, vous retrouvez la cartographe Lady Noor Grey. Douze maisons ont disparu de son plan de Funchal. Avant midi, prouvez au juge que la rue du Jasmin existe ou ses habitants perdront leur droit à l’eau de la source.',
    'In Madeira, you meet the mapmaker Lady Noor Grey again. Twelve homes have vanished from her map of Funchal. Prove to the judge that Jasmine Street exists before noon or its residents will lose the right to draw water from their spring.'],
 I:['Vous peignez les décors du théâtre de Sainte-Luce. À La Havane, Gabriel reconnaît sur une vieille toile la maison où il est né. Deux feux trompeurs vont jeter L’Indocile sur les récifs. Avec lui, sauvez Inès et son équipage avant minuit.',
    'You paint scenery for the Sainte-Luce theatre. In Havana, Gabriel spots his birthplace in an old painting. Two false beacons will drive L’Indocile onto the reef. Help him save Inès and her crew before midnight.'],
 U:['Vous êtes photographe. À Londres, une femme porte votre portrait au poignet comme si elle était votre veuve. Avant la dernière valse, retrouvez la Rose, l’agent qu’on veut tuer au bal.',
    'You’re a photographer. In London, a woman wears your portrait on her wrist as though she were your widow. Before the last waltz, find the Rose, the agent marked for death at the ball.'],
 W:['Vous tenez un atelier de photographie à Paris. Sur votre méridienne, Milady de Winter fait la morte. À minuit, un messager viendra chercher une photographie truquée qui accuse votre apprentie Rose de meurtre.',
    'You run a photography studio in Paris. Milady de Winter is playing dead. At midnight, a messenger will collect a photograph that could get your apprentice Rose accused of murder.'],""")
    # Keep one shared difficulty guide per invitation, even before a profile exists.
    ui('+Mobile43.difficultyGuide(s)+','+guide52+')
    def guide(prefix,preview):
        old=' const s=stories[id];\n pop(character28[id],art(s.portrait,\'\',\'wide storyPic28\')+\'<div class="kicker">\'+settingOf(id)+\'</div><p class="letter">'+prefix
        ui(old,old.replace(' const s=stories[id];',""" const s=stories[id],guide52=Mobile43.difficultyGuide(s);
 if(Salon52.isSaga(id))return Salon52.invite(guide52,"""+preview+",id);"))
    guide("'+s.hint", 'true')
    guide("« '+s.quote", 'false')
    ui("k==='C'?'Après un cœur':stories[k].place",
       "Salon52.isSaga(k)?Salon52.badge(null,k):k==='C'?'Après un cœur':stories[k].place")

    # Home keeps the active reading first. A saga has its own area, outside the free pair.
    ui("available=k=>k!=='C'||canMeetC(p);","available=k=>k!=='W'&&(k!=='C'||canMeetC(p));")
    ui("filter(k=>k!==id&&!pair.includes(k))","filter(k=>k!==Salon52.heart(id)&&k!==featured54&&!pair.includes(k))")
    ui("data.story:matches.find(available));",
       "data.story:matches.find(available));\n const featured54=Salon52.featured(p,id,gender,pair);")
    ui("+pair30(p,pair)+","+(featured54?Salon52.card(p,false,featured54):'')+pair30(p,pair)+")
    ui("const lead=running?","const lead=Salon52.isSaga(id)?'Saga · '+Salon52.sceneLabel(id):running?")
    ui("r?count+' / 5 fins':s.place","r?count+' / 5 fins':Salon52.isSaga(id)?Salon52.badge(p,id):s.place")
    ui("const info=r?esc(subtitle28(r,p)):","const info=(Salon52.isSaga(id)?'<b>Saga · '+Salon52.sceneLabel(id)+'</b><br>':'')+(r?esc(subtitle28(r,p)):")
    ui("ouvrira sa loge à l’opéra.':s.hint;", "ouvrira sa loge à l’opéra.':s.hint);")
    # Free first chapters stay in their original collections and in the monthly rotation.
    # Show the chapter even on narrow screens, where the monthly title is hidden.
    ui("""class="pairGrade34">'+ico('gem')+s.difficulty+'</span>""",
       """class="pairGrade34">'+ico('gem')+s.difficulty+(Salon52.isSaga(id)?' · '+Salon52.sceneLabel(id):'')+'</span>""")
    ui("""aria-label="'+action+' · '+character28[id]+' · '+difficulties34[s.difficulty]""",
       """aria-label="'+action+' · '+character28[id]+(Salon52.isSaga(id)?' · '+Salon52.sceneLabel(id):'')+' · '+difficulties34[s.difficulty]""")
    ui("if(group!=='all'&&storyShelf(id)!==","if(group!=='all'&&!(group==='sagas'&&Salon52.isSaga(id))&&storyShelf(id)!==")
    ui("row.map(k=>cover28(p,k))", "row.map(k=>cover28(p,Salon52.current(p,k)))")
    # A single catalogue card follows the most recent unfinished chapter.
    ui("case 'ongoing':return pending28(p.runs[id]);", "case 'ongoing':return pending28(p.runs[Salon52.current(p,id)]);")
    ui("list.map(id=>{\n  const r=p.runs[id],s=stories[id];", "list.map(heart=>{\n  const id=Salon52.current(p,heart);\n  const r=p.runs[id],s=stories[id];")
    ui("data-person=\"'+id+'\"", "data-person=\"'+heart+'\"")
    ui("locked=id==='C'&&!canMeetC(p),won=p.earned[id+'heart'];","locked=id==='C'&&!canMeetC(p),won=p.earned[Salon52.heart(id)+'heart'];")
    ui("btn('restart:'+id,ico('repeat')+'Rejouer','again28'):'')", "btn('restart:'+id,ico('repeat')+'Rejouer','again28'):'')+(Salon52.isSaga(heart)?back('shelf:sagas:'+heart,lang48('Tous les épisodes','All episodes')):'')")
    ui("(list.length?'<div class=\"catalog28\">'","(f.group==='sagas'&&list.length?Salon52.shelf(p,list):list.length?'<div class=\"catalog28\">'")
    ui("case 'shelf':\n   data.page='library';","""case 'shelf':
   if(k==='sagas'&&!(modal.open&&modal.querySelector('.criteria29'))){resetDiscovery29();data.sagaFocus54=Salon52.isSaga(n)?Salon52.heart(n):null}
   data.page='library';""")

    # No shortcut (including a manual start or restart) may charge the player.
    ui("case 'invite':invitation(k);return;","""case 'invite':invitation(k);return;
  case 'offerPass52':return Salon52.confirm(p,k);
  case 'earnSaga52':if(p)showEarnings(p,Salon52.paid(k)?k:'W');return;
  case 'easySaga52':
   if(!p)return;
   resetDiscovery29();data.discovery.difficulty='1/5';
   data.page='library';data.shelf=libraryTab='all';break;""")
    ui("case 'start':","case 'start':if(Salon52.paid(k)&&(!p||!hasPass52(p,stories[k])))return p?invitation(k):browse28(k);")
    ui("case 'restart':pop(","case 'restart':if(Salon52.paid(k)&&(!p||!hasPass52(p,stories[k])))return p?invitation(k):browse28(k);pop(")
    ui("case 'wallet':data.page='shop';","case 'wallet':data.page='shop';if(Salon52.paid(k))data.return52=k;else delete data.return52;")
    ui("if(a==='shop')storeTab='wear';","if(a==='shop'){storeTab='wear';delete data.return52}")
    ui("const packsHTML=","const packsHTML=(data.return52?Salon52.returnLink(data.return52):'')+")
    ui("function showEarnings(p){pop('Gagner des perles',","""function showEarnings(p,saga=false){pop('Gagner des perles',
 (saga?'<div class="earn52" translate="no" data-saga="'+saga+'">'+Salon52.returnLink(saga)+
 '<p>'+lang48('Chacune des six premières serrures rapporte 5 perles à sa première ouverture. Chaque nouvelle conquête en rapporte 120.',
 'Each new lock from 1 to 6 earns 5 pearls. Winning a heart for the first time earns 120.')+'</p>'+
 small('easySaga52',lang48('Choisir une aventure facile','Choose an easy adventure'))+'</div>':'')+""")
    ui("render(true);showEarnings(p)}return","render(true);showEarnings(p,modal.querySelector('.earn52')?.dataset.saga)}return")

    # Keep the story identifiable in the journal and archived endings.
    ui("const label=character28[id],details=", "const label=character28[id]+(Salon52.isSaga(id)?' · '+Salon52.sceneLabel(id):''),details=")
    ui("'+esc(s.title)+'</div></div>'+","'+(Salon52.isSaga(book)?Salon52.sceneLabel(book)+' · ':'')+esc(s.title)+'</div></div>'+")
    ui("function bilan(r){","function bilan(r){\n if(Salon52.paid(r.id))return Salon52.review(r);")
    ui("storyShelf(r.id)==='legends'&&stories[r.id].grade", "(Salon52.isSaga(r.id)||storyShelf(r.id)==='legends')&&stories[r.id].grade")
    ui("['S','V','F','X','Y','T','O','A'].includes(","['W','U','I','P','Q','N','Z','M','R','7','8','E','9','B','6','S','V','F','X','Y','T','O','A'].includes(")
    ui("else{artwork=storyShelf(r.id)","else{artwork=Salon52.paid(r.id)?r.id+'17':storyShelf(r.id)")
    ui("epilogueText(end)+","epilogueText(end)+(r.id==='W'?Salon52.next():'')+Salon52.onward(p,false,r.id)+")
    ui("epilogueText(e)+back(","epilogueText(e)+(id==='W'?Salon52.next():'')+Salon52.onward(p,true,id,e)+back(")
    ui("shown.endsWith('soir')||","Salon52.isSaga(r.id)||shown.endsWith('soir')||")

    ui("if(!storyIds.includes(k)||!p.runs[k])return;book=k;", "if((!storyIds.includes(k)&&!Salon52.isSaga(k))||!p.runs[k])return;book=k;")
    ui("if(!p||!storyIds.includes(k))return;", "if(!p||!storyIds.includes(k)&&!Salon52.isSaga(k))return;")
    ui("const order=[data.story,...storyIds.filter", "const order=[data.story,...[...storyIds,...Salon52.sequels].filter")
    ui("storyIds.length*3+' portraits privés", "(storyIds.length+Salon52.sequels.length)*3+' portraits privés")
    ui("esc(stories[id].name)+'<small>'+n+' / 3", "esc(stories[id].name)+(Salon52.isSaga(id)?' · '+Salon52.sceneLabel(id):'')+'<small>'+n+' / 3")
    ui("main('soc:heart:'+r.id,", "main('soc:heart:'+Salon52.heart(r.id),")
    change('season.js',"(r?small('resume:'+id,r.end?'Retrouver ma fin':'Poursuivre'):small('invite:'+id,'Voir l’invitation'))+",
           "(Salon52.isSaga(id)?small('shelf:sagas:'+id,lang48('Tous les épisodes','All episodes')):r?small('resume:'+id,r.end?'Retrouver ma fin':'Poursuivre'):small('invite:'+id,'Voir l’invitation'))+")
    change('season.js',"(r?.end?small('restart:'+id,'Rejouer'):'')","(!Salon52.isSaga(id)&&r?.end?small('restart:'+id,'Rejouer'):'')")
