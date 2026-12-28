'use strict';
const STATS={cha:'Charme',int:'Intelligence',aud:'Audace',rus:'Ruse',emp:'Empathie',mys:'Mystère'};
const keys=Object.keys(STATS);
const houses={
 Valrose:['Tout commence par un regard.',{cha:2,emp:1},'Parfum de rose de Damas','+1 en tête-à-tête intime'],
 Vesper:['Chaque secret a son prix.',{rus:2,int:1},'Clé d’or','Ouvre certains coffres et tiroirs'],
 Montclair:['La fortune aime ceux qui osent.',{aud:2,cha:1},'Chevalière du lion','+1 en Audace face à un rang supérieur'],
 Bellamy:['L’esprit précède le désir.',{int:2,rus:1},'Lunette de cristal','Examinez les indices comme avec un monocle'],
 Clairval:['Les cœurs s’ouvrent à qui sait écouter.',{emp:2,mys:1},'Médaillon de nacre','Une relance gratuite pour une confidence'],
 Ravenshade:['La vertu a ses secrets.',{mys:2,aud:1},'Perle noire de Venise','+1 en Mystère après minuit']
};
const profiles=[
 ['Libertin','Je faisais rire la table d’honneur.',{cha:3,aud:2,mys:1}],
 ['Énigmatique','J’attendais qu’on vienne à moi.',{mys:3,rus:2,int:1}],
 ['Romantique','Je tenais compagnie à qui restait seul.',{emp:3,cha:2,int:1}],
 ['Stratège','Je cherchais qui avait placé les invités.',{int:3,rus:2,emp:1}],
 ['Tentateur','J’invitais la personne qu’on m’interdisait.',{cha:2,mys:2,aud:2}],
 ['Équilibré','Je changeais de tactique à chaque danse.',{cha:1,int:1,aud:1,rus:1,emp:1,mys:1}]
];
const locks=['Curiosité','Passion','Confiance','Secret','Désir','Vulnérabilité','Abandon'];
const arcana=['La Tour','Le Diable','La Lune','La Justice','L’Étoile','L’Impératrice','Le Soleil','Le Monde'];
const endings=['','Séparation','Complicité','Nuit de passion','Amour','Amour exceptionnel'];
const forbiddenEnds=['','La fuite','La morsure fatale','Une nuit au château','L’amour d’un immortel','L’éternité à ses côtés'];
const labelsFor=id=>id==='D'?forbiddenEnds:endings;
const canMeetC=p=>!!p.runs.C||storyIds.some(id=>p.earned[id+'heart']);
const storyIds=['E','B','D','C','M','H','G'];
const stories={
 M:{name:'Edmond Dantès',short:'Edmond',date:'Marseille, 1838',portrait:'M00',shelf:'legends',gift:'skiff',title:'Le Prix d’un dimanche',
  hint:'Il vous offre cent mille francs pour une montre qui ne marche plus. Vous avez jusqu’à l’aube pour découvrir ce qu’elle vaut vraiment.',
  quote:'J’aimerais recevoir à souper la personne qui a mis en vente la montre de mon père. Je vous prie d’apporter la montre. Je fournirai le reste.',
  note:'Une aventure originale librement inspirée du Comte de Monte-Cristo d’Alexandre Dumas. Captivité, deuil et vengeance.'},
 H:{name:'Heathcliff',short:'Heathcliff',date:'Yorkshire, automne 1801',portrait:'H00',shelf:'legends',gift:'heather',title:'La Chambre au levant',
  hint:'Une lettre signée Catherine vous invite à passer la nuit aux Hauts de Hurlevent. Catherine est morte depuis dix-sept ans.',
  quote:'À qui dormira après moi dans la chambre au levant. Je vous invite à passer une nuit dans mon lit. Si vous entendez frapper deux coups, je vous en prie, rendez sa liberté au prisonnier avant le lever du soleil.',
  note:'Fiction librement inspirée des Hauts de Hurlevent d’Emily Brontë. Deuil et phénomènes troublants.'},
 G:{name:'Giacomo Casanova',short:'Casanova',date:'Venise, carnaval de 1776',portrait:'G00',shelf:'legends',gift:'die',title:'Le Pari de Venise',expert:true,
  hint:'Saurez-vous séduire le plus grand séducteur de tous les temps ?',
  quote:'Venez jouer chez moi ce soir. Giacomo Casanova prétend n’avoir jamais perdu. J’aimerais beaucoup vous voir lui donner tort. — La comtesse Ottavia',
  note:'Fiction originale mettant en scène une figure historique. Réussir vos tirages ne garantit pas la conquête de Casanova. Les indices du carnet peuvent vous aider à comprendre ce qui lui plaît.'},
 C:{name:'Lady Cécilia Vale',short:'Cécilia',date:'Soir de première',portrait:'C00',title:'La Cinquième Note',hint:'Elle vous a réservé une loge pour la première de son opéra. Votre mission ? Empêcher le spectacle.',quote:'Il paraît que vous savez écouter. Ce bruit court depuis votre dernière conquête. Ce soir, j’ai besoin que vous entendiez un silence. Venez sans fleurs.',note:'Deuil et secret de famille. Sept serrures, cinq fins. Invitation gratuite.'},
 D:{shelf:'forbidden',name:'Le comte Dracula',short:'Dracula',date:'Nuit du solstice',portrait:'D00',title:'Le Livre des absents',hint:'À chaque aube, son château dévore un souvenir. Briserez-vous le pacte avant que le comte ne succombe à la soif ?',quote:'Je vous prie de venir avant le jour. Apportez le livre. Et surtout, ne lui donnez rien à lire de vous.',note:'Librement inspiré du roman de Bram Stoker. Sang, deuil et danger mortel. À 75 de soif, un dernier rapprochement peut être fatal.'},
 E:{name:'Lady Eleanor Ravenscroft',short:'Eleanor',title:'La Veuve de minuit · Notre étoile',date:'14 novembre',portrait:'E01',hint:'Une lettre venue d’outre-tombe, un observatoire interdit et une comtesse qui en sait trop sur vous.',quote:'J’ai entendu parler de vous. Suffisamment pour être intriguée. Peut-être regretterai-je de vous avoir convié à ma réception de vendredi prochain. J’espère sincèrement que ce sera le cas.',note:'Deuil, manipulation et danger armé.'},
 B:{name:'Lord Arthur Blackwood',short:'Arthur',title:'Les Nuits de Blackwood · La seconde épreuve',date:'20 novembre',portrait:'B01',hint:'Une vente masquée, une gravure convoitée et un vicomte qui préfère dessiner les autres.',quote:'On me dit que vous avez l’œil pour les détails. Venez jeudi à neuf heures. Je porterai un masque de renard. Si nous nous ennuyons, je vous montrerai par quelle fenêtre sortir.',note:'Chantage, blessure et imposture.'}
};
const storyShelf=id=>stories[id]?.shelf||'books';
const packs=[['La Tentation',40,'0,99'],['Le Caprice',130,'2,99'],['Le Désir',250,'4,99'],['La Passion',550,'9,99'],['La Déraison',1200,'19,99'],['La Fortune',3500,'49,99']];
const fashion={
 city:['Ville',1],sage:['Promenade',1],blue:['Réception',1],bronze:['Réception',1],ivy:['Réception',1],
 ivory:['Bal',1],velvet:['Bal',1],lilac:['Bal',1],scarlet:['Bal',1],frost:['Bal',1],
 amethyst:['Grande cour',3],regalia:['Sacre',5]
};
const goods={
 skiff:['Le bateau d’argent',0,'access',{emp:1,mys:1},'Le petit bateau d’Edmond. Il peut aussi vous servir aux Hauts de Hurlevent.'],
 heather:['La branche de bruyère',0,'access',{aud:1,emp:1},'Un brin des landes du Yorkshire à emporter jusqu’à Venise.'],
 die:['Le dé de nacre',0,'access',{cha:1,rus:1},'Un souvenir du carnaval de Venise.'],
 nightingale:['Rossignol de Cécilia',0,'access',{cha:1,emp:1},'Le petit oiseau qui attend votre réponse.'],
 city:['Gris de Londres',0,'wear',{},'Laine grise et lin blanc. Votre première tenue, offerte par votre Maison.'],
 sage:['Sauge de Hyde Park',25,'wear',{emp:1},'Un ruban vert tendre, pour les longues conversations à l’ombre des ormes.'],
 amethyst:['Améthyste de la Cour',110,'wear',{mys:2,cha:1},'Des pierres violettes et des rinceaux d’or sur une soie couleur de vin.'],
 regalia:['Le Sacre de soie',160,'wear',{cha:2,aud:1,emp:1},'L’hermine encadre des roses en fil d’or. Chaque perle honore une promesse tenue.'],
 cameo:['Portrait du comte',0,'access',{mys:1,emp:1},'Deux regards peints sur ivoire. Le second n’apparaît que la nuit.'],
 ivy:['Le Lierre d’émeraude',55,'wear',{rus:1,int:1},'Dans les feuilles brodées, un fil d’or dessine le plan des couloirs de service.'],
 lilac:['Violettes de Bath',60,'wear',{emp:2},'Des perles cousues à la main par les sœurs de la maison Bell. Chaque cliente leur confie un secret.'],
 bronze:['Braise de minuit',55,'wear',{aud:1,rus:1},'Le cuivre ne se révèle qu’à la lueur des bougies. De loin, on vous croit en deuil.'],
 frost:['Le Givre de Greenwich',60,'wear',{int:2},'Le ciel du solstice est brodé au fil d’argent. Une étoile manque volontairement à l’appel.'],
 ruby:['Bague du défi',25,'access',{aud:1},'On tourne le rubis vers la paume pour accepter un défi.'],
 fan:['Éventail de confidence',25,'access',{emp:1},'Derrière les plis d’ivoire, deux personnes peuvent se parler à l’abri des regards.'],
 sapphire:['Saphir de la marquise',45,'access',{cha:1,int:1},'La marquise portait cette broche lors de ses célèbres joutes verbales.'],
 compass:['Boussole du fugitif',45,'access',{rus:1,aud:1},'Une gravure au dos indique le chemin du débarcadère privé.'],
 domino:['Loup d’améthyste',45,'access',{mys:1,rus:1},'Un masque de soie couleur d’orage, porté au dernier bal clandestin de Soho.'],
 amber:['Ambre et tabac',45,'access',{cha:1,mys:1},'Une goutte au poignet laisse un sillage de miel sombre et de fumée.'],
 opera:['Jumelles de Drury Lane',45,'access',{int:1,emp:1},'Le meilleur spectacle se joue parfois dans les loges d’en face.'],
 silk:['Mouchoir de Grenat',45,'access',{aud:1,emp:1},'Un carré de soie marqué de deux initiales. À qui oserez-vous le rendre ?'],
 blue:['Bleu nuit brodé d’argent',55,'wear',{cha:1,emp:1}],velvet:['Velours noir',60,'wear',{mys:2}],ivory:['Soie ivoire',60,'wear',{cha:2}],scarlet:['Écarlate de Saint-James',60,'wear',{aud:2}],
 monocle:['Monocle d’écaille',25,'access',{int:1},'Permet un examen minutieux.'],gloves:['Gants en cuir',25,'access',{cha:1}],watch:['Montre à secret',25,'access',{rus:1}],scarf:['Foulard au santal',25,'access',{mys:1}],
 map:['Carte céleste de 1784',15,'bag',{},'Une carte annotée. +1 à son examen astronomique.','E'],roses:['Douze roses rouges',10,'bag',{},'À offrir, si le moment s’y prête.','E'],
 print:['Le Pont sous la neige',15,'bag',{},'Une épreuve d’artiste, vendue sans signature.','B'],paper:['Papier de Chine',5,'bag',{},'Assez fin pour relever une empreinte dans les récits d’Arthur et de Dracula.'],
 tarot:['Tarot vénitien',35,'bag',{},'Une relance gratuite par aventure.'],
 register:['Registre des Ombres',0,'proof',{},'Une preuve conservée pour les prochaines aventures.'],
 ribbon:['Ruban d’Eleanor',0,'access',{cha:1},'+1 Empathie lors d’une confidence.'],renard:['Renard d’argent',0,'access',{},'+1 Intelligence pour examiner une image.']
};
// Nom, niveau, prix et talents du catalogue de Bond Street.
const collections24=[
 ['wear','Brume de Brighton|Équipage de Windsor|Églantine|Deuil de Whitby|Pêche de mai|Paon des Indes|Lune de Bristol|Rose de sang',
 [1,1,1,1,2,2,2,2],['int','aud','cha','mys','cha emp','rus cha','int mys','mys aud']],
 ['wear','Soleil de cuivre|Cerf de Sherwood|Psyché|Corbeaux de la Tour|Reine des roses|Palais de glace|Dragon de l’Est|Apothéose',
 [3,3,4,4,5,6,7,8],['aud aud cha','rus rus emp','emp emp int','mys mys rus','cha cha emp mys','int int mys rus','aud aud rus rus mys','cha cha emp emp int aud']],
 ['jewel','Croissant de lune|Rivière d’émeraudes|Collier de rubis|Corbeau d’onyx|Étoile du matin|Laurier d’argent|Perles de la duchesse|Diadème d’azur|Couronne de minuit|Joyaux du sacre|Perles de pluie|Quartz rose|Sceau du lion|Scarabée du Nil|Solitaire bleu',
 [1,2,3,4,6,1,2,4,6,8,1,1,2,3,5],['mys','emp','aud cha','mys int','cha cha int','int','cha','int emp','mys mys rus','cha emp aud int','emp','cha','aud','rus int','int int cha']],
 ['access','Masque de l’oiseau noir|Bal de Venise|Éventail de jade|Dentelle écarlate|Gants de la mariée|Bottes du relais|Haut-de-forme|Capeline de violettes|Canne du lion|Ombrelle de nuit',
 [2,3,2,4,1,1,2,3,6,5],['mys','rus mys','emp','aud cha','emp','aud','int','cha mys','aud int rus','mys emp int']],
 ['scent','Rosée de juin|Cédrat de Sicile|Lavande du soir|Menthe sauvage|Écume salée|Poivre de Java|Iris poudré|Encre nocturne|Miel impérial|Grenade interdite|Jardin de jade|Encens noir|Givre blanc|Bleu abyssal|Orchidée de soie|Sillage solaire',
 [1,1,1,1,2,2,2,2,3,3,4,4,5,6,7,8],['cha','int','emp','rus','aud','aud','cha','mys','cha emp','aud mys','int emp','mys rus','int int','rus rus','mys cha emp','aud cha int']]
];
const levels24={};
collections24.forEach(([type,names,levels,stats],group)=>{
 names.split('|').forEach((name,i)=>{
  const k='line'+group+'x'+i,level=levels[i],bonus={};
  for(const key of stats[i].split(' '))bonus[key]=(bonus[key]||0)+1;
  const price=(type==='wear'?[0,25,70,105,130,165,200,250,320]:[0,20,35,55,75,95,115,145,185])[level];
  levels24[k]=level;
  if(type==='wear')fashion[k]=[['','Ville','Soirée','Grande cour','Gala','Sacre','Royauté','Empire','Légende'][level],level];
  goods[k]=[name,price,type,bonus,{wear:'Une seule acquisition pour les deux coupes.',access:'À porter avec un bijou et un parfum.',jewel:'Une pièce de joaillerie à porter en plus de votre accessoire.',scent:'Flacon permanent. Un seul parfum porté à la fois.'}[type]]
 })
});
const requiredLevel=k=>fashion[k]?.[1]||levels24[k]||1;

const rankList=[['Chevalier',1,0,0],['Baron',4,35,1],['Vicomte',7,70,3],['Comte',10,120,6],['Marquis',15,200,10],['Duc',20,300,15]];
const startStats=(house,pts)=>Object.fromEntries(keys.map(k=>[k,3+(houses[house][1][k]||0)+(pts[k]||0)]));
function profile(d){
 if(!d.name.trim()||d.name.length>24||!Number.isInteger(d.face)||d.face<0||d.face>=24||!houses[d.house]||keys.some(k=>!Number.isInteger(d.points[k]??0)||(d.points[k]||0)<0||(d.points[k]||0)>3)||keys.reduce((a,k)=>a+(d.points[k]||0),0)!==6)throw Error('Profil à compléter.');
 return {name:d.name.trim(),house:d.house,face:d.face,base:startStats(d.house,d.points),master:{},archive24:true,owned:[],wear:null,access:null,earned:{},xp:0,level:1,points:0,tokens:0,rep:10,scandal:0,coins:100,ledger:[['Testament',100]],runs:{},archive:{E:{},B:{},D:{}},notes:{E:[],B:[],D:[]}};
}
function scene(r,p){
 switch(r.id){
  case 'E':return eleanorScene(r,p);
  case 'B':return arthurScene(r,p);
  case 'C':return ceciliaScene(r,p);
  case 'D':return draculaScene(r,p);
  case 'M':return dantesScene(r,p);
  case 'H':return heathcliffScene(r,p);
  case 'G':return casanovaScene(r,p);
  default:throw Error('Rencontre inconnue.');
 }
}
const rank=p=>courtRanks[thresholds.findLastIndex(n=>n<=(p.influence||0))];
const adventureRank=p=>rankList.filter(x=>p.level>=x[1]&&p.rep>=x[2]&&storyIds.filter(id=>p.earned[id+'heart']).length>=x[3]).at(-1)[0];
function startRun(p,id){
 if(id==='C'&&!canMeetC(p))throw Error('Conquérez d’abord un premier cœur.');
 const r={id,scene:id+'00',locks:[],a:0,c:0,time:null,flags:{},bag:p.owned.filter(k=>goods[k][2]==='bag'&&(!goods[k][5]||id===goods[k][5])),clues:[],history:[],spent:0,won:false};
 if(id==='D')r.thirst=20;
 p.archive[id]??={};p.notes[id]??=[];p.runs[id]=r;return r;
}
function pay(p,n,why){
 if(!Number.isInteger(n)||p.coins+n<0)throw Error('Votre solde est insuffisant.');
 p.coins+=n;p.ledger.unshift([why,n]);p.ledger.length=Math.min(120,p.ledger.length);
}
function equip(p,k){
 const slot=goods[k][2];
 if(!p.owned.includes(k)||!['access','wear','jewel','scent'].includes(slot))return;
 p[slot]=p[slot]===k?null:k;
}
function buy(p,k){
 const [title,price,type,,,id]=goods[k];
 if(p.owned.includes(k)||!price)return;
 if(p.level<requiredLevel(k))throw Error('Niveau insuffisant.');
 pay(p,-price,title);p.owned.push(k);
 if(type==='bag'){
  for(const r of Object.values(p.runs))if(!r.end&&(!id||r.id===id))r.bag.push(k);
 }else equip(p,k);
}
function nextXP(p){return 50*(p.level+1)}
function improve(p,k){if(p.points>0&&keys.includes(k)&&p.base[k]<10){p.base[k]++;p.points--}}
function skill(p,r,k,q={}){
 const b=[['Base',p.base[k]]];
 for(const item of [p.wear,p.access,p.jewel,p.scent]){
  if(item&&goods[item][3][k])b.push([goods[item][0],goods[item][3][k]]);
 }
 const mid=r&&(r.scene.slice(1,3)>=(r.id==='E'?'11':'07'));
 if(k==='mys'&&mid&&p.house==='Ravenshade')b.push(['Perle de minuit',1]);
 if(k==='aud'&&q.higher&&p.house==='Montclair'&&rankList.findIndex(a=>a[0]===adventureRank(p))<(r?.id==='E'?3:2))b.push(['Chevalière',1]);
 if(k==='int'&&q.imageTest&&p.access==='renard')b.push(['Renard',1]);
 if(k==='emp'&&q.confidence&&p.access==='ribbon')b.push(['Ruban',1]);
 if(q.bonus)b.push([q.reason||'Circonstances',q.bonus]);
 const sum=b.reduce((s,[,n])=>s+n,0),total=Math.min(10,sum);
 return {total,detail:b.map(([why,n])=>why+' '+n).join(' + ')+(sum>10?' (plafond 10)':'')};
}
function odds(total,dc){return Math.max(0,Math.min(8,5+total-dc))*12.5}
function available(r,q){return !q.locked&&(r.time===null||r.time>=(q.minutes||0))}
function card(){return (crypto.getRandomValues(new Uint8Array(1))[0]%8)-3}
function choose(p,r,id,rng=card){
 if(r.draw||r.end||r.feedback)return;
 const sc=scene(r,p),q=sc.choices.find(x=>x.id===id);
 if(!q||!available(r,q))return;
 if(q.stat){
  const {total,detail}=skill(p,r,q.stat,q),chance=odds(total,q.dc);
  if(!chance)return;
  if(chance!==100){r.draw={q,total,detail,chance,value:rng(),revealed:false};return;}
 }
 resolve(p,r,q,true);
}
function remedies(p,r){
 const d=r.draw;
 if(!d?.revealed||d.used||d.total+d.value>=d.q.dc)return [];
 const miss=d.q.dc-d.value-d.total, list=[];
 if(!r.nacre&&p.house==='Clairval'&&d.q.confidence)list.push(['nacre','Médaillon de nacre',0]);
 if(!r.deck&&p.owned.includes('tarot'))list.push(['deck','Tarot vénitien',0]);
 if(p.tokens)list.push(['token','Utiliser un jeton',0]);
 if(r.spent<2){
  list.push(['reroll','Retirer une carte',20]);
  if(miss<=3)list.push(['correct','Ajouter +'+miss+' · réussite garantie',10+20*miss]);
 }
 return list;
}
function settle(p,r,how,rng=card){
 const d=r.draw;if(!d?.revealed)return;
 if(how!=='accept'){
  const opt=remedies(p,r).find(x=>x[0]===how);
  if(!opt)return;
  if(opt[2]){pay(p,-opt[2],opt[1]);r.spent++}
  if(how==='token')p.tokens--;
  if(how==='deck'||how==='nacre')r[how]=true;
  d.used=how;
  if(how==='correct')d.adjust=d.q.dc-d.total-d.value;
  else{d.value=rng();d.revealed=false;}
  return;
 }
 resolve(p,r,d.q,d.total+d.value+(d.adjust||0)>=d.q.dc);
}
function resolve(p,r,q,ok){
 const e=ok?q.ok:q.fail, msg=[],src=r.scene,story=scene(r,p);
 function grant(tag,xp,coins,rep,desc){
  if(p.earned[r.id+tag])return;
  p.earned[r.id+tag]=true;p.xp+=xp;p.rep+=rep;pay(p,coins,desc);
  msg.push('+'+xp+' XP · +'+coins+' perles'+(rep?' · +'+rep+' réputation':''));
 }
 if(q.stat&&ok&&!p.earned[src+'skill']){
  p.earned[src+'skill']=true;
  const n=(p.master[q.stat]||0)+1;
  p.master[q.stat]=n%5;
  if(n===5&&p.base[q.stat]<10){p.base[q.stat]++;msg.push(STATS[q.stat]+' +1 permanent');}
  else msg.push(STATS[q.stat]+' · maîtrise '+p.master[q.stat]+'/5');
 }
 if(r.time!==null)r.time-=q.minutes||0;
 if('setTime'in e)r.time=e.setTime;
 if(e.consume)r.bag=r.bag.filter(k=>k!==e.consume);
 for(const key of e.flags||[])r.flags[key]=true;
 for(const clue of e.clues||[]){
  if(!r.clues.includes(clue))r.clues.unshift(clue);
  if(!p.notes[r.id].some(x=>x.text===clue))p.notes[r.id].unshift({text:clue,src,title:story.title});
 }
 for(const k of ['a','c'])r[k]=Math.max(0,Math.min(100,r[k]+(e[k]||0)));
 if(r.id==='D'&&e.soif){const old=r.thirst;r.thirst=Math.min(100,Math.max(0,old+e.soif));if(old!==r.thirst)msg.push('Soif '+(old<r.thirst?'+':'')+(r.thirst-old))}
 if(e.scandal&&!p.earned[src+'scandal']){p.earned[src+'scandal']=true;p.scandal+=e.scandal;msg.push('Scandale +'+e.scandal)}
 for(const k of e.locks||[]){
  if(!r.locks.includes(k)){r.locks.push(k);msg.push(locks[k-1]+' · serrure ouverte');grant('lock'+k,25,5,0,locks[k-1]);}
 }
 if(e.win){
  r.won=true;
  grant('win',50,0,10,'Intrigue résolue');
  if(r.id==='E'&&!p.owned.includes('register'))p.owned.push('register');
 }
 r.history.unshift({title:story.title,label:q.label,src,text:e.text});
 delete r.draw;
 if(e.end){
  if(e.end>=4){
   r.locks.push(7);grant('heart',250,120,25,'Cœur de '+stories[r.id].short);
   const item=stories[r.id].gift||({C:'nightingale',D:'cameo',E:'ribbon',B:'renard'})[r.id];
   if(!p.owned.includes(item)){p.owned.push(item);msg.push(goods[item][0]+' rejoint votre écrin.')}
  }
  if(Object.keys(p.archive[r.id]).length&&!p.archive[r.id][e.end])grant('alternate'+e.end,50,0,0,'Nouvelle fin');
  r.end=e; p.archive[r.id][e.end]=e;
 }
 advanceLevels(p,msg);
 if(!e.end)r.scene=e.next;
 r.feedback={src,art:story.art||src,title:story.title,text:e.text,ok,test:!!q.stat,msg,clues:e.clues||[],a:e.a,c:e.c};
}

function advanceLevels(p,msg){
 while(p.xp>=nextXP(p)){
  p.xp-=nextXP(p);p.level++;p.points++;p.tokens++;pay(p,25,'Niveau '+p.level);
  msg.push('Niveau '+p.level+' · 1 point, 1 jeton et 25 perles');
 }
}
// Une seule reprise des fins déjà présentes dans une sauvegarde antérieure.
function creditArchive(p){
 if(p.archive24)return 0;
 p.archive24=true;
 const count=['E','B','D','C'].reduce((n,id)=>n+Math.max(0,Object.keys(p.archive[id]||{}).length-1),0);
 if(count){p.xp+=50*count;advanceLevels(p,[])}
 return count*50;
}
