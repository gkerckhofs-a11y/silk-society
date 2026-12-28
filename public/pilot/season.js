'use strict';
window.Season=(()=>{
const day=86400000,now=()=>Math.floor(Date.parse(daily())/day);
const date=d=>new Date(d*day).toLocaleDateString('fr-BE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const letters={
 M:[
 ['Un retard volontaire','« Sur la montre de mon père, j’arrivais toujours à l’heure. Sur toutes les autres, j’avais quatre minutes de retard. J’ai acheté une pendule pour le salon. Bérard, à qui j’ai demandé de la régler, exige votre avis. »','La faire retarder de quatre minutes.','La mettre à l’heure et venir en avance.','« Très bien. Je pourrai enfin vous attendre sans avoir à l’avouer. »','« Je viendrai donc cinq minutes plus tôt. Vous ne gagnerez pas si facilement. »'],
 ['Le bateau sans nom','Un esquif d’argent se cache dans les plis de la lettre. « Je viens de perdre une régate contre la cuisinière. Il me faut un nom terrible pour mon prochain navire. »','L’appeler Le Citron.','Proposer Le Sous-lieutenant du beurre.','« Elle vient de me demander si je le voulais avec mes huîtres. »','« Le nouveau sous-lieutenant a sombré dans la soupière. Il est mort en héros. »'],
 ['Ce dimanche','« La table est mise. Les domestiques ont congé. Je sais encore faire du café, je crois. Qu’apporterez-vous ? »','Du pain encore chaud.','Un autre bateau.','Il ouvre lui-même, les manches roulées. « Cette fois, laissez-moi le temps de beurrer votre pain. »','Dans le bassin, deux bouées jaunes vous attendent. « Toute la journée, s’il le faut. »']
 ],
 H:[
 ['La barrière basse','« J’ai fait réparer le loquet. Vous n’aurez plus à descendre de cheval. Comme vous allez prétendre que j’avais hâte de vous revoir, je tiens à préciser que c’était pour la jument. »','Signer la réponse du nom de la jument.','Demander s’il a réparé le chemin aussi.','« Madame, je vous attendrai près de la barrière avec deux pommes. Vous pouvez amener qui vous voulez. »','« Il reste trois ornières. Je vous en laisse le choix. »'],
 ['Une chose fragile','Un carré de papier brun contient des pétales de bruyère. « Tout s’est écrasé dans ma poche. Les autres sont encore sur la lande. »','Presser les pétales dans un livre.','Lui donner rendez-vous sur la lande.','Il vous envoie le lendemain un volume entier, dont il a coupé toutes les pages. « Vous aurez de la place. »','Vous le trouvez à genoux dans les herbes. « Je les compte. J’en suis à neuf pour vous et une pour moi. »'],
 ['Au lever du jour','« J’ai regardé le soleil entrer par la fenêtre ce matin. Pour une fois, j’ai eu envie de réveiller quelqu’un. »','Lui prêter un peu de votre sommeil.','Proposer une course avant le déjeuner.','Au matin vous trouvez sa main, immobile, à deux doigts de la vôtre. « J’ai attendu que vous ouvriez les yeux. »','Il a sellé les deux chevaux. « Si je gagne, demain on fait la grasse matinée. »']
 ],
 G:[
 ['Un mot de trop','« J’ai écrit trois pages et les ai brûlées. Il me reste un mot. Devinez lequel. » Il y a de la cendre sur le papier.','Proposer « Revenez ».','Lui rendre une feuille blanche.','« C’était “quand”. Mais j’aime assez votre version. »','« Vous me battez d’un mot. J’enrage. »'],
 ['Le masque oublié','« Un masque attend sur ma cheminée. Je n’ai pas encore décidé si je vous le rendrais en personne, ou si j’aurais le plaisir de vous le voir réclamer. »','Lui écrire le nom d’un pont.','Glisser un second masque dans le paquet.','Vous le trouvez sur le pont avant l’heure, sans masque. « Je voulais être certain que vous me reconnaîtriez. »','« Voilà donc deux bonnes raisons de venir me voir. »'],
 ['Le dernier pari','« Jeudi, huit heures, chez moi. Je vous offre le chocolat si vous passez une heure à mes côtés sans parler de séduction. »','Le mettre au défi d’en faire autant.','Mettre la vaisselle en jeu.','Vous passez deux heures à discuter des règles. Sur la nappe, sa main a rejoint la vôtre.','Au fond de l’évier, deux tasses à l’envers. « J’ai triché, dit-il. Je voulais vous revoir jeudi prochain. »']
 ],
 C:[
 ['Le billet plié','« J’ai trouvé votre bouton dans la tirelire de mon neveu. Que donnez-vous pour sa rançon ? »','Une leçon de sifflet.','Mon autre bouton.','« Il siffle depuis cinq heures du matin. »','« Vous avez ruiné mon dernier argument pour vous faire revenir. »'],
 ['Une répétition','« On réclame une nouvelle fin. J’en ai écrit deux. Où vous placer pour guetter votre réaction ? »','À côté du souffleur.','Dans notre loge.','« Le souffleur vous trouve trop bavard. »','« J’y ai laissé les rideaux fermés. »'],
 ['La dédicace','« Il reste une ligne en bas de la page. »','Y dessiner un oiseau.','La laisser vide.','Elle ajoute une main ouverte sous le dessin.','Elle y dépose un baiser en guise de signature.']
 ],
 D:[
 ['Le thé du dimanche','« La théière a survécu. Le tapis, beaucoup moins. Dois-je persévérer ? » Une auréole brune marque la lettre.','Proposer de lui apprendre.','Lui envoyer du chocolat.','« Apportez une deuxième tasse. »','« Vous avez de bien meilleures idées que mon majordome. »'],
 ['Une portée vide','« Je me souviens de la mélodie de ma sœur. Il manque encore une mesure. »','Écrire trois notes nouvelles.','Laisser un silence.','« Voilà donc le son de votre voix lorsque vous écrivez. »','« Si je laisse ce silence, j’entends son rire. »'],
 ['La septième fenêtre','Derrière la vitre, le comte attend que vous choisissiez le lieu du prochain rendez-vous.','Londres, un dimanche de pluie.','Le balcon, à la première neige.','Il arrive avec un parapluie immense et une minuscule théière.','Une seconde empreinte rejoint la vôtre dans la neige.']],

 E:[
 ['L’encre sur les doigts','Voilà trois jours que je me promets de ne pas vous écrire. Comme vous pouvez le constater, ma volonté est déplorable. Ce matin, en ouvrant mon atlas, j’ai trouvé un cheveu entre les pages du Cygne. Je refuse de vérifier s’il est à moi.','Gardez-le. Je viendrai réclamer le livre.','Je vous envoie le mien, pour comparaison.','Elle a souligné le mot « viendrai » deux fois.','Une boucle noire arrive par retour du courrier.'],
 ['La porte de service','Je n’ai jamais eu peur de la nuit. En revanche, j’ai une sainte terreur du petit déjeuner à deux. À minuit, on peut tout promettre. À huit heures, il faut savoir quoi dire au-dessus d’un œuf à la coque. Demain, quelle heure choisiriez-vous ?','Huit heures. J’apporte le café.','Minuit. Apportez deux œufs.','À huit heures, elle vous ouvre en robe de chambre. Son rire chasse la dernière gêne.','Elle a dressé une table sur le toit. Deux coquetiers d’argent vous attendent.'],
 ['Un astre sans nom','Eleanor glisse votre main sous le drap qui protège sa lunette. Dans le bois du trépied, deux initiales viennent d’être gravées. « Pour une fois, j’aimerais que vous décidiez de ce que le monde saura de nous. »','Inviter nos proches à observer le ciel.','Garder nos initiales pour nous.','Le lendemain, une invitation signée de vos deux noms fait le tour de Londres.','Elle tourne la lunette vers le mur et vient vous embrasser. « Enfin quelque chose qui nous appartient. »']
 ],
 B:[
 ['Un portrait impossible','J’ai dessiné votre visage de mémoire. Trois fois. Sur la quatrième feuille je n’ai tracé que la courbe de votre épaule et, pour une raison que je préfère taire, c’est la seule que j’ai gardée. Puis-je vous revoir ?','Je poserai. À vous de choisir la lumière.','À mon tour de tenir le crayon.','Il vous réserve le fauteuil près de la fenêtre.','Un étui de fusains arrive, accompagné de ce mot. « Soyez sans pitié. »'],
 ['La cicatrice','Vous me demandiez pourquoi mes portraits s’arrêtent au poignet. Depuis ma blessure, ma main tremble au repos. Je sais encore mentir avec un pinceau. Avec votre main dans la mienne, ce sera plus difficile.','Lui proposer un dessin à quatre mains.','L’inviter à danser sans gants.','Vos doigts guident les siens. Il dessine une maison penchée et, devant elle, deux silhouettes.','Arthur manque un pas. Vous en manquez deux, exprès. Il se met à rire.'],
 ['Le vernissage','Une toile sous un voile de soie. Deux mains entrelacées, une cicatrice blanche. « La galerie veut connaître le nom de mon modèle. Je leur ai dit que je vous poserais la question. » Son pouce effleure votre paume.','Signer à côté d’Arthur.','Choisir ensemble un pseudonyme.','Sous vos deux signatures encore humides, il inscrit « Notre première œuvre ».','La critique acclame un mystérieux peintre nommé Renard. Vous partagez son premier cachet et le dernier fiacre.']
 ]};
const news=[
 ['Une loge pour deux','Le billet porte la date de demain. Le théâtre a brûlé hier.','Inspecter le filigrane','Accuser le placeur','Le papier vient du théâtre de poche de la reine. Vous trouvez la vraie scène.'],
 ['Les mains bleues','La duchesse accuse son valet d’avoir volé un saphir. Son gant sent la violette et déteint sur le vôtre.','Fouiller le valet','Mouiller le gant','Du sucre teinté. La pierre était une confiserie depuis le début.'],
 ['La septième mesure','Le pianiste répète la même fausse note chaque fois que la porte s’ouvre.','Observer le seuil','Changer la partition','Le groom compte les signaux. Vous interceptez le billet dans sa manche.'],
 ['La cire pâle','Une lettre prétend venir de Rome ce matin. La cire du sceau est encore molle.','Chercher le messager italien','Regarder près du feu','Un cachet romain chauffe dans les braises du salon.'],
 ['La valse des masques','Deux renards identiques. Arthur vous a confié que sa main tremblait au repos.','Regarder leurs pieds','Offrir deux coupes','Un seul verre tinte. Arthur vous fait un clin d’œil.'],
 ['Le miroir voilé','La prétendue veuve recouvre un seul miroir. Derrière le cadre, du vent.','Soulever la tenture','Présenter ses condoléances','Un corridor mène à la chambre du défunt, en excellente santé.'],
 ['Le cygne','Un oiseau en papier flotte dans la fontaine. Ses ailes se couvrent de lettres à mesure qu’il coule.','Le sécher','Humidifier le bec','Une adresse apparaît sous vos yeux.'],
 ['La fausse aube','On prétend avoir vu le soleil par la fenêtre ouest au petit matin.','Vérifier l’orientation','Chercher le cocher','Le témoin a confondu le reflet d’un incendie avec le jour.'],
 ['Le fil rouge','Un bouton manque au manteau du duc. Un fil écarlate dépasse du coffre fermé.','Essayer la clé du duc','Suivre le fil','Le coffre dissimule une sonnette. Vous évitez le piège.'],
 ['Le parfum du mensonge','Lady March prétend revenir du jardin sous une pluie battante. Ses souliers de satin sont secs.','Montrer ses souliers','Chercher un parapluie','Elle avoue avoir passé la soirée au tripot.'],
 ['Le carton blanc','Une invitation vierge se couvre de taches brunes près de la lampe.','L’approcher doucement de la chaleur','La tremper dans l’eau','Un message au citron révèle un rendez-vous.'],
 ['La montre arrêtée','Le témoin jure avoir entendu la montre sonner. Elle n’a aucun mécanisme de sonnerie.','Remonter le ressort','Demander une démonstration','Le témoin se rétracte devant la reine.'],
 ['Le dernier toast','Tous lèvent leur verre. Le serviteur a changé deux fois celui de la reine.','Interrompre le toast','Boire le premier','Le serviteur avoue avoir dissimulé une bague dans la coupe.']];
const dates=[
 ['Lady Iris Vale','Valrose','La botaniste du palais collectionne des fleurs fanées. « Toutes mes préférées ont déjà vécu. »','Offrir la rose de votre boutonnière','Ouvrir votre herbier','Entre deux pages, Iris reconnaît la violette blanche de son enfance. « Je sais où il en reste un pied. Venez ce soir, après le départ des jardiniers. »','Au fond du parc, une serre doit être démolie demain. Iris vous en tend les clés. « Si je vous offre une nuit ici, que sauverez-vous ? »','Des graines pour un autre printemps','Le portrait du propriétaire','Le matin où la première violette blanche fleurit à votre fenêtre, vous trouvez Iris sur le perron. « Vous voyez, murmure-t-elle, j’ai tenu tout un hiver pour vous laisser le plaisir de me l’offrir. »'],
 ['Lord Julian Ash','Bellamy','Ce compositeur sourd pose la paume sur le piano. « Les invités crient pour me parler. Je préfère ce que vous faites de vos mains. »','Battre un rythme sur le bois','Faire venir le ténor','Il répond à votre rythme. Deux notes brèves, une longue. Un code pour vous retrouver au milieu du bal.','Pour la dernière valse, Julian vous cherche des yeux. Le rideau vous sépare, mais, sous le velours, sa main repose encore sur le piano. Quel signal lui adresser ?','Trois coups égaux','Deux coups brefs, un long','Il vous rejoint derrière le rideau et guide vos doigts sur son cœur. Vous reconnaissez le rythme.'],
 ['Lady Noor Grey','Vesper','La cartographe vous montre une île absente des cartes officielles. « Mon père voulait la baptiser de son nom. Je préfère écouter ceux qui y vivent. »','Proposer le nom de la reine','Demander le nom local','Noor écrit quatre syllabes sur votre poignet. « Si je perds mes moyens devant la reine demain, soufflez-les-moi. »','À l’audience, l’éditeur offre de payer le voyage si l’île porte le nom de la reine. « Et ses habitants, comment l’appellent-ils ? » demande la souveraine. Noor vous cherche du regard.','Lire les quatre syllabes à la Cour','Accepter le marché','Sur la première carte imprimée, les quatre syllabes ont trouvé leur place. Au dos, Noor a ajouté de sa main « J’ai retenu une cabine pour deux. »']
];
const paths=[[1,0],[0,1],[1,0]];
let lab=null,offset=0,board={},notice='';
function state(p){return p.season??={start:now(),mail:{},days:{},weeks:{},dates:{},cups:{},points:{}}}
const today=()=>now()+offset;
function period(){
 const d=today(),v=new Date(d*day),m=v.getUTCFullYear()*12+v.getUTCMonth();
 return {d,m,q:Math.floor(m/3),w:Math.floor((d+3)/7)}
}
function track(p){
 const s=state(p);
 for(const id of storyIds)if(p.earned[id+'heart']&&!s.mail[id])s.mail[id]={at:today()+3,answers:[]};
}
function due(p){
 track(p);return Object.values(state(p).mail).filter(x=>x.answers.length<3&&today()>=x.at).length;
}
function banner(p){const n=due(p);return btn('season:home',ico('mail')+' <span><b>Le courrier de la Cour</b><small>'+(n?n+' lettre(s) à ouvrir':'Tarot du jour · Gazette · Rencontres')+'</small></span>','courrier')}
function score(p,v){const q=period().q,s=state(p);s.points[q]=(s.points[q]||0)+v}
function results(p,q){
 const totals=Object.fromEntries(Object.keys(houses).map(k=>[k,0]));
 for(const row of Object.values(board[q]||{}))if(row.id!==p.member&&row.house in totals)totals[row.house]+=row.points;
 totals[p.house]+=state(p).points[q]||0;
 return Object.entries(totals).sort((a,b)=>b[1]-a[1])
}
async function refresh(p){
 if(lab||!p.member)return;
 const q=period().q;
 try{
 const res=await window.Society.cup(p,q,state(p).points[q]||0);
 if(!lab&&p===data.p){board=res;notice='Classement actualisé';if(data.page==='season')render(true)}
 }catch{notice='Synchronisation indisponible. Réessayez en ligne.';if(data.page==='season')render(true)}
}
function summary(p){
 track(p);const s=state(p),{d,m,w,q}=period(),i=m%3,a=dates[i],x=s.dates[m],t=s.days[d],list=results(p,q);
 let html=title(date(d),'Le courrier de la Cour')+(lab?'':back('library','Bibliothèque'));
 if(lab)html+='<div class="box">Répétition · aucune sauvegarde'+[1,3,4,7,31].map(n=>small('season:skip:'+n,'+'+n+' jours')).join('')+small('season:next','Trimestre suivant')+main('season:exit','Retour à ma partie')+'</div>';
 html+='<div class="seasonRow">'+art(t==null?'tarot':'t'+t)+'<div><div class="kicker">Oracle du jour</div>'+(t==null?main('season:draw','Tirer une carte'): '<h3>'+arcana[t]+'</h3><p>'+['Rebâtissez une alliance.','Osez une indiscrétion.','Doutez des apparences.','Écoutez les deux versions.','Suivez une promesse.','Invitez la première personne venue.','Préférez un aveu au silence.','Terminez ce que vous avez commencé.'][t]+' · +2 perles</p>')+'</div></div>';
 html+='<h2>Correspondances</h2>';
 for(const id of storyIds){
 const f=s.mail[id],n=f?.answers.length;
 html+='<article class="note"><h3>'+stories[id].name+'</h3>'+(f?f.answers.map((b,j)=>'<details><summary>'+letters[id][j][0]+'</summary>'+txt(letters[id][j][1])+para(letters[id][j][2+b])+para(letters[id][j][4+b])+'</details>').join('')+(n===3?'<p>Souvenir · '+({D:'Une valse à deux',E:'Les initiales',B:'Notre première œuvre',C:'La dédicace',M:'Le café du dimanche',H:'Au lever du jour',G:'Le souper du pari'})[id]+'</p>':f.at<=d?main('season:read:'+id,letters[id][n][0]):'<p>Prochain courrier le '+date(f.at)+'</p>'):'<p>Une première lettre arrivera trois jours après la conquête de ce cœur.</p>')+'</article>';
 }
 html+='<h2>Gazette du lundi</h2>'+small('season:week',news[w%13][0]+(s.weeks[w]!=null?' · Relire':' · Enquêter'));
 html+='<h2>Invitation du mois</h2>'+art(portraits[i],a[0],'detail')+main('season:date',a[0]+(x?.won?' · Cœur conquis':' · Gratuit'))+'<p>'+[...new Set(Object.values(s.dates).filter(r=>r.won).map(r=>'♥ '+dates[r.i][0]))].join(' · ')+'</p>';
 html+='<details><summary>Archives de la Gazette</summary>'+Object.entries(s.weeks).reverse().map(([key,b])=>{const l=news[key%13];return '<h3>'+l[0]+'</h3>'+para(l[1])+para('Votre choix · '+l[2+b])+para(l[4])}).join('')+'</details>';
 if(!lab&&p.member)html+=small('soc:letter','Inviter une amie à la Cour');
 html+='<h2>Coupe des Maisons</h2><p>Trimestre '+(q%4+1)+' · Votre contribution '+(s.points[q]||0)+' pts</p>'+list.map(([k,v])=>'<div class="split"><span>'+k+'</span><b>'+v+'</b></div>').join('')+'<small>Chronique résolue +5 · Lettre +5 · Cœur mensuel +20</small>';
 if(!lab)html+=p.member?small('season:sync','Actualiser les scores')+'<small>'+notice+'</small>':'<p>Rejoignez la Cour pour partager votre score trimestriel.</p>';
 if(s.points[q-1]&&(lab||p.member))html+=main('season:cup','Cérémonie du trimestre précédent');
 for(const [k,v] of Object.entries(s.cups))html+='<p>✦ '+esc(v)+'</p>';
 if(!lab)html+='<details><summary>Essayer la saison en accéléré</summary><p>Copie temporaire avec deux cœurs conquis. Aucun gain ne sera conservé.</p>'+small('season:lab','Ouvrir la répétition')+'</details>';
 return '<section class="inner narrow">'+html+'</section>'
}
const portraits=['iris','julian','noor'];
function collection(p){
 const {m}=period(),s=state(p);
 const won=new Set(Object.values(s.dates).filter(x=>x.won).map(x=>x.i));
 const count=won.size+storyIds.filter(id=>p.earned[id+'heart']).length;
 const cards=storyIds.map(id=>{
  const r=p.runs[id],heart=p.earned[id+'heart'],mail=s.mail[id],n=mail?.answers.length||0;
  const note=id==='C'&&!canMeetC(p)?'Après un premier cœur dans une grande aventure':heart?(n===3?'Correspondance complète':n+' / 3 lettres · '+(mail&&mail.at<=today()?'Une lettre vous attend':mail?'Prochaine lettre le '+date(mail.at):'Courrier à venir')):r?.end?'Dernière fin · '+labelsFor(id)[r.end.end]:r?r.locks.length+' / 7 serrures':'Sept serrures à découvrir';
  return medal(stories[id].portrait,stories[id].name,heart,note,
   (heart?small('season:home','Voir le courrier'):'')+
   (r?small('resume:'+id,r.end?'Retrouver ma fin':'Poursuivre'):small('invite:'+id,'Voir l’invitation'))+
   (r?.end?small('restart:'+id,'Rejouer'):''))
 }).join('');
 const monthly=dates.map((a,i)=>{
  const delta=(i-m%3+3)%3;
  const next=new Date(Date.UTC(Math.floor((m+delta)/12),(m+delta)%12,1)).toLocaleDateString('fr-BE',{month:'long',year:'numeric',timeZone:'UTC'});
  const note=!delta?s.dates[m]?.won?'Rencontre achevée ce mois-ci':s.dates[m]?.step?'Second rendez-vous':'Invitation du mois · gratuite':'Retour en '+next;
  return medal(portraits[i],a[0],won.has(i),note,
   (!delta?small('season:date',s.dates[m]?.won?'Revoir la fin':'Rendez-vous'):'')+
   (won.has(i)?small('season:memory:'+i,'Relire le souvenir'):''))
 }).join('');
 return '<div class="album"><h2>Mon album · '+count+' / '+(storyIds.length+dates.length)+'</h2><p>Une fin d’amour ouvre la septième serrure. Chaque personne compte une seule fois, même après plusieurs rencontres.</p>'+cards+'<h2>Les rencontres de saison</h2>'+monthly+'</div>'
}
function medal(pic,name,won,note,actions){
 return '<article class="medal '+(won?'won':'')+'">'+art(pic,name)+'<div><small>'+(won?'♥ Cœur conquis':'À conquérir')+'</small><h3>'+name+'</h3><p>'+note+'</p></div><footer>'+actions+'</footer></article>'
}
function action(k,v,stamp){
 const p=lab||data.p,s=state(p),{d,m,w,q}=period(),i=m%3,a=dates[i];
 function commit(){modal.close();if(!lab){persist();refresh(p)}render(true)}
 function finish(name,t){commit();pop(name,txt(t)+main('close','Refermer'))}
 const stampFor=type=>type==='court'?m+'-'+(s.dates[m]?.step||0):type==='answer'?String(w):String(s.mail[type]?.answers.length);
 if(stamp!==undefined&&stamp!==stampFor(k)){
   modal.close();render(true);return toast('Cette invitation a changé. Ouvrez-la à nouveau pour continuer.')
 }
 function choices(type,items){return items.map((x,j)=>small('season:'+type+':'+j+':'+stampFor(type),esc(x))).join('')}
 if(k==='home'){data.page='season';track(p);commit();return}
 if(k==='lab'){lab=JSON.parse(JSON.stringify(p));lab.season=undefined;lab.earned.Eheart=lab.earned.Bheart=true;board={};track(lab);render();return}
 if(k==='skip'&&lab){offset+=+v;render(true);return}
 if(k==='next'&&lab){offset+=Math.floor(Date.UTC(Math.floor((q+1)/4),((q+1)%4)*3,1)/day)-d;render(true);return}
 if(k==='exit'){lab=null;offset=0;render();refresh(data.p);return}
 if(k==='sync'){refresh(p);return}
 if(k==='draw'&&s.days[d]==null){s.days[d]=card()+3;pay(p,2,'Oracle du jour');return commit()}
 if(k==='read'||storyIds.includes(k)){
 const id=k==='read'?v:k,f=s.mail[id];if(!f||f.at>d||f.answers.length>=3)return;
 const n=f.answers.length,L=letters[id][n];
 if(k==='read')return pop(L[0],art(stories[id].portrait,'','wide')+(n?'<em>'+esc(letters[id][n-1][4+f.answers[n-1]])+'</em>':'')+txt(L[1])+choices(id,L.slice(2,4)));
 f.answers.push(+v);f.at=d+[4,7,0][n];score(p,5);
 if(n===2)p.tokens++;
 return finish(stories[id].short,L[4+Number(v)]+(n===2?'\nUn jeton de tarot rejoint votre écrin.':''))
 }
 if(k==='week'||k==='answer'){
 const j=w%13,l=news[j],correct=[0,1,0,1,1,0,1,0,1,0,0,1,0][j];
 if(k==='answer'&&s.weeks[w]==null){s.weeks[w]=+v;if(+v===correct){score(p,5);pay(p,5,'La Gazette')}commit()}
 return pop(l[0],txt(l[1])+(s.weeks[w]==null?choices('answer',l.slice(2,4)):txt((s.weeks[w]===correct?'Résolu · +5 perles':'La piste vous échappe.')+'\n'+l[4])+main('close','Fermer')))
 }
 if(k==='memory'&&Object.values(s.dates).some(x=>x.won&&x.i===+v)){
 const j=+v,t=dates[j];
 return pop(t[0],art(portraits[j],t[0],'detail')+[t[2],t[3+paths[j][0]],t[5],t[6],t[7+paths[j][1]],t[9]].map(x=>txt(x)).join('')+main('close','Refermer'))
 }
 if(k==='date'||k==='court'){
 const x=s.dates[m]??={i,step:0};
 if(k==='court'&&!x.won){
 if(+v!==paths[i][x.step]){x.step=0;return finish('Une révérence polie','Votre hôte rejoint ses amis. Relisez son premier indice avant de retenter votre chance.')}
 if(++x.step===2){x.won=true;score(p,20);pay(p,20,a[0]);return finish(a[0],a[9]+'\nCœur conquis · +20 perles')}
 commit()
 }
 return pop(a[0],art(portraits[i],a[0],'detail')+(x.won?txt(a[9])+main('close','Refermer'):txt(x.step?a[5]+'\n'+a[6]:a[2])+choices('court',x.step?a.slice(7,9):a.slice(3,5))))
 }
 if(k==='cup'&&s.points[q-1]){
 if(!lab&&(!p.member||!board[q-1]))return toast('Rejoignez la Cour et actualisez le classement.');
 const list=results(p,q-1),names=list.filter(r=>r[1]===list[0][1]).map(r=>r[0]),won=names.includes(p.house);
 if(!s.cups[q-1]){s.cups[q-1]=Math.floor((q-1)/4)+' · T'+((q-1)%4+1)+' · '+names.join(' et ')+' · '+list[0][1]+' pts';pay(p,won?30:10,'Cérémonie des Maisons');commit()}
 return pop('Le bal des lauréats',art(names[0],'','detail')+txt('La reine se lève. Les six bannières s’inclinent. La salle acclame '+names.join(' et ')+'.\n'+(won?'Votre Maison remporte la coupe. 30 perles.':'Distinction de participation · 10 perles.'))+main('close','Saluer la Cour'))
 }
}
return {collection,action,track,banner,view:p=>summary(lab||p),testing:()=>!!lab};
})();
