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
    ui('const character28={',"const character28={W:'Milady',")
    ui("const order28=[","const order28=['W',")
    ui("class=\"mini28\">'+['T','A','O']", "class=\"mini28\">'+['W','T','A']")
    ui('const groups29={',"const groups29={sagas:'Sagas',")
    ui("const roles={","""const roles={
 W:['Vous tenez un atelier de photographie à Paris. Sur votre méridienne, Milady de Winter fait la morte. À minuit, un messager viendra chercher une photographie truquée qui accuse votre apprentie Rose de meurtre.',
    'You run a photography studio in Paris. Milady de Winter is playing dead. At midnight, a messenger will collect a photograph that could get your apprentice Rose accused of murder.'],""")
    # Keep one shared difficulty guide per invitation, even before a profile exists.
    ui('+Mobile43.difficultyGuide(s)+','+guide52+')
    def guide(prefix,preview):
        old=' const s=stories[id];\n pop(character28[id],art(s.portrait,\'\',\'wide storyPic28\')+\'<div class="kicker">\'+settingOf(id)+\'</div><p class="letter">'+prefix
        ui(old,old.replace(' const s=stories[id];',""" const s=stories[id],guide52=Mobile43.difficultyGuide(s);
 if(id==='W')return Salon52.invite(guide52,"""+preview+");"))
    guide("'+s.hint", 'true')
    guide("« '+s.quote", 'false')
    ui("k==='C'?'Après un cœur':stories[k].place",
       "k==='W'?Salon52.badge():k==='C'?'Après un cœur':stories[k].place")

    # Home keeps the active reading first. A saga has its own area, outside the free pair.
    ui("available=k=>k!=='C'||canMeetC(p);","available=k=>k!=='W'&&(k!=='C'||canMeetC(p));")
    ui("filter(k=>k!==id&&!pair.includes(k))","filter(k=>k!==id&&k!=='W'&&!pair.includes(k))")
    ui("+pair30(p,pair)+","+(id!=='W'&&gender!=='men'?Salon52.card(p):'')+pair30(p,pair)+")
    ui("const lead=running?","const lead=id==='W'?'Saga · '+Salon52.sceneLabel():running?")
    ui("r?count+' / 5 fins':s.place","r?count+' / 5 fins':id==='W'?Salon52.badge(p):s.place")
    ui("const info=r?esc(subtitle28(r,p)):","const info=(id==='W'?'<b>Saga · '+Salon52.sceneLabel()+'</b><br>':'')+(r?esc(subtitle28(r,p)):")
    ui("ouvrira sa loge à l’opéra.':s.hint;", "ouvrira sa loge à l’opéra.':s.hint);")
    ui("(list.length?'<div class=\"catalog28\">'","(f.group==='sagas'&&list.length===1&&list[0]==='W'?Salon52.card(p,true):list.length?'<div class=\"catalog28\">'")
    ui("case 'shelf':\n   data.page='library';","""case 'shelf':
   if(k==='sagas'&&libraryTab==='books')resetDiscovery29();
   data.page='library';""")

    # No shortcut (including a manual start or restart) may charge the player.
    ui("case 'invite':invitation(k);return;","""case 'invite':invitation(k);return;
  case 'offerPass52':return Salon52.confirm(p);
  case 'earnSaga52':if(p)showEarnings(p,true);return;
  case 'easySaga52':
   if(!p)return;
   resetDiscovery29();data.discovery.difficulty='1/5';
   data.page='library';data.shelf=libraryTab='all';break;""")
    ui("case 'start':","case 'start':if(k==='W'&&(!p||!hasPass52(p)))return p?invitation(k):browse28(k);")
    ui("case 'restart':pop(","case 'restart':if(k==='W'&&(!p||!hasPass52(p)))return p?invitation(k):browse28(k);pop(")
    ui("case 'wallet':data.page='shop';","case 'wallet':data.page='shop';if(k==='W')data.return52=true;else delete data.return52;")
    ui("if(a==='shop')storeTab='wear';","if(a==='shop'){storeTab='wear';delete data.return52}")
    ui("const packsHTML=","const packsHTML=(data.return52?small('invite:W',lang48('Retour à Milady','Back to Milady')):'')+")
    ui("function showEarnings(p){pop('Gagner des perles',","""function showEarnings(p,saga=false){pop('Gagner des perles',
 (saga?'<div class="earn52" translate="no">'+small('invite:W',lang48('Retour à Milady','Back to Milady'))+
 '<p>'+lang48('Chacune des six premières serrures rapporte 5 perles à sa première ouverture. Chaque nouvelle conquête en rapporte 120.',
 'Each new lock from 1 to 6 earns 5 pearls. Winning a heart for the first time earns 120.')+'</p>'+
 small('easySaga52',lang48('Choisir une aventure facile','Choose an easy adventure'))+'</div>':'')+""")
    ui("render(true);showEarnings(p)}return","render(true);showEarnings(p,!!modal.querySelector('.earn52'))}return")

    # Keep the story identifiable in the journal and archived endings.
    ui("const label=character28[id],details=", "const label=character28[id]+(id==='W'?' · '+Salon52.sceneLabel():''),details=")
    ui("'+esc(s.title)+'</div></div>'+","'+(book==='W'?Salon52.sceneLabel()+' · ':'')+esc(s.title)+'</div></div>'+")
    ui("function bilan(r){","function bilan(r){\n if(r.id==='W')return Salon52.review(r);")
    ui("storyShelf(r.id)==='legends'&&stories[r.id].grade", "(r.id==='W'||storyShelf(r.id)==='legends')&&stories[r.id].grade")
    ui("['S','V','F','X','Y','T','O','A'].includes(","['W','S','V','F','X','Y','T','O','A'].includes(")
    ui("else{artwork=storyShelf(r.id)","else{artwork=r.id==='W'?'W17':storyShelf(r.id)")
    ui("epilogueText(end)+","epilogueText(end)+(r.id==='W'?Salon52.next():'')+")
    ui("epilogueText(e)+back(","epilogueText(e)+(id==='W'?Salon52.next():'')+back(")
    ui("shown.endsWith('soir')||","r.id==='W'||shown.endsWith('soir')||")
