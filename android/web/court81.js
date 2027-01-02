// The social profile is distinct from the private save and the legacy referral title.
const Court81=(()=>{
 const T=(fr,en)=>lang48(fr,en),cmd=(a,l)=>small('salon81:'+a,l),big=(a,l)=>main('salon81:'+a,l);
 const ranks=()=>T(['Chevalière','Baronne','Comtesse','Marquise','Duchesse','Princesse','Reine'],['Knight','Baroness','Countess','Marchioness','Duchess','Princess','Queen']);
 const male=()=>T(['Chevalier','Baron','Comte','Marquis','Duc','Prince','Roi'],['Knight','Baron','Count','Marquess','Duke','Prince','King']);
 const titles=m=>m.style==='m'?male()[m.tier]:m.style==='f'?ranks()[m.tier]:T('Rang ','Rank ')+(m.tier+1);
 const gifts=()=>T(['Rose rouge','Chocolats','Bouquet','Éventail','Parfum','Diamants','Voyage à Venise'],['Red rose','Chocolates','Bouquet','Fan','Perfume','Diamonds','Trip to Venice']);
 const letters=()=>T(['Le bal vient à peine de commencer et je cherche déjà votre regard.','On prétend que vous aimez les secrets. Dois-je vous confier le mien ?','J’avais préparé un compliment. Vous m’avez fait perdre le fil.','Une danse, un tour de jardin, ou le plaisir d’une autre lettre ?'],['The ball has barely begun and I am already looking for you.','I hear you like secrets. Shall I tell you mine?','I had a compliment ready. You made me forget it.','A dance, a walk in the garden, or the pleasure of another letter?']);
 const costs=[3,8,15,25,40,100,250],levels=[0,200,600,900,1200,1500,1800],need=[50,80,120,180,250,350,500];
 const box=h=>'<section class="silk81" translate="no">'+h+'</section>';
 const line=h=>'<p>'+h+'</p>',head=h=>'<h3>'+h+'</h3>';
 const name=m=>'Nº '+esc(m.id.slice(-5))+' · '+esc(m.house);
 const badge=m=>'<div class="person81">'+art('face'+m.face)+'<span><b>'+name(m)+'</b><br>'+titles(m)+' · '+m.total+' '+T('pts','pts')+(m.sovereign?' ♛':'')+'</span></div>';
 let state,owner,working=false,filters={},choosing=false;
 const matches82=z=>!wanted82()||z.style===wanted82();
 const members82=()=>state.people.filter(matches82);
 const current=()=>owner===data.p&&state?.me;
 const popup=h=>pop(T('La Cour','The Court'),box(h));
 const back81=()=>cmd('home',T('Retour à la pyramide','Back to the pyramid'));
 function books(p){
  const result=[];
  for(const [id,ends] of Object.entries(p.archive||{})){
   const h=Salon52.heart(id),best=Math.max(0,...Object.keys(ends).map(Number));
   if(best>=1&&best<=5)result.push(h+(id===h?'1':'2')+best)
  }
  for(const [id,r] of Object.entries(p.books69||{}))if(r.end)result.push(id+'2'+r.end);
  return result
 }
 function banner(p,shop=false){
  if(!p?.member)return '';
  const count=current()?.visible?members82().filter(a=>a.incoming.offer||a.incoming.status==='ask').length:0;
  return box(big(shop?'shop':'open',shop?T('Offrir un présent à la Cour','Send a Court gift'):T('La pyramide · Prestige et missives','Pyramid · Prestige and letters')+(count?' ('+count+')':''))+
   (shop?'':line(T('Le Prestige mesure vos conquêtes. Votre influence de parrainage reste distincte.','Prestige rewards courtship. Referral influence stays separate.'))))
 }
 function select(id,title,list,key){
  return '<label>'+title+'<select id="court81'+id+'">'+Object.entries(list).map(([v,s])=>'<option value="'+esc(v)+'" '+(String(key)===v?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>'
 }
 const value=id=>document.getElementById('court81'+id).value;
 const styles=()=>({f:T('Féminin','Feminine'),m:T('Masculin','Masculine'),x:T('Neutre','Neutral')});
 function profile(m){
  popup(head(T('Votre portrait mondain','Your public portrait'))+art('face'+data.p.face,'','portrait81')+
   line(T('Facultatif · 18 ans et plus. Les membres inscrits verront votre numéro, votre portrait, votre Maison, votre titre, vos points, le nombre de cœurs et votre goût préféré. Votre nom de jeu reste privé.','Optional · Adults only. Members see your number, portrait, House, title, points, heart count and favourite gift. Your character name stays private.'))+
   select('style',T('Présentation','Style'),styles(),m.style||'x')+select('taste',T('Présent préféré','Favourite gift'),gifts(),m.taste||0)+
   select('available',T('Correspondance','Courtship'),{off:T('En pause','Paused'),on:T('Ouverte','Open')},m.available?'on':'off')+
   select('personal',T('Mots personnels · six derniers envois conservés par sens et par membre','Personal notes · last six completed gestures kept each way per member'),{off:T('Missives proposées uniquement','Preset letters only'),on:T('Autoriser aussi le texte libre','Allow custom notes too')},m.personal?'on':'off')+
   big('publish',m.visible?T('Mettre à jour','Update'):T('Publier mon profil à la Cour','Publish my profile at Court'))+
   (m.visible?cmd('hide',T('Masquer mon profil et suspendre les échanges','Hide profile and pause exchanges'))+back81():''))
 }
 function progress(m){
  const i=m.tier+1;if(i===7)return line(T('Sommet de la Maison','Head of your House'));
  const k=[0,1,5,7,10,12,15][i],alt=[0,1,8,12,15,18,22][i];
  return head(T('Prochain rang · ','Next rank · ')+(m.style==='m'?male():ranks())[i])+
   line(Math.min(m.total,levels[i])+' / '+levels[i]+' pts · '+Math.min(k,m.hearts)+' / '+k+T(' cœurs de récit',' story hearts'))+
   (i>=2&&m.highest<i&&m.hearts<alt?line(T('Séduisez un membre du rang ','Win a heart at rank ')+(i+1)+T(' ou supérieur, ou atteignez ',' or above, or reach ')+alt+T(' cœurs de récit.',' story hearts.')):'')+
   (i>=5?line(T('Par Maison, trois places princières et une couronne, attribuées au Prestige.','Per House, three princely seats and one crown, by Prestige.')):'')
 }
 const portrait=i=>'<span class="portraitN81 ' + (alt82(i)?'other82 ':'')+'pos'+i+'" aria-hidden="true"></span>';
 const nobleTitle=i=>(style82(i)==='m'?male():ranks())[i+1];
 function gallery(m){
  return head(T('Les six invitations','Six invitations'))+line(T('Correspondances scénarisées · trois billets par rencontre. Votre propre profil peut rester masqué.','Story encounters · three notes each. You can keep your profile hidden.'))+
   nobles81().map(([n,title],i)=>filters.tier!=null&&filters.tier!==i+1||!wanted82()&&filters.style&&filters.style!==style82(i)||filters.house&&filters.house!==houses82[i]?'':cmd('noble:'+i,'<div class="person81">'+portrait(i)+'<span>'+nobleTitle(i)+' · '+n+'<br>'+T('Maison ','House ')+houses82[i]+'<br>'+title+' · '+(m.tales[i]===3?'♥':m.tales[i]+'/3')+'</span></div>')).join('')
 }
 function noble(i,miss=false){
  const m=current(),v=nobles81()[i],step=m.tales[i];
  const locked=i>0&&m.tier<i&&m.tales[i-1]!==3;
  popup(portrait(i)+head(nobleTitle(i)+' · '+v[0])+art(houses82[i],'','detail')+line(T('Maison ','House ')+houses82[i]+' · '+v[1])+
    line(v[2])+'<progress max="3" value="'+step+'"></progress>'+
    (locked?line(T('Conquérez d’abord le cœur de ','First win the heart of ')+nobles81()[i-1][0])+cmd('noble:'+(i-1),nobles81()[i-1][0]):
     step===3?line(v[6])+head('♥ · '+[80,120,160,200,260,320][i]+' pts')+(i<5?cmd('noble:'+(i+1),nobles81()[i+1][0]):''):
     (miss?line('« '+v[3+step][3]+' »'):'')+line(v[3+step][0])+[0,1].map(n=>cmd('story:'+i+':'+step+':'+n,v[3+step][1+n])).join(''))+back81())
 }
 function home(){
  const m=current();if(!m)return;
  if(!m.visible)return popup(head(T('Votre salon privé','Your private salon'))+line('Prestige · '+m.total+' · '+titles({...m,style:'x'}))+progress(m)+(state.privateOnly?line(T('Les six invitations restent jouables sur cet appareil. Les échanges entre membres sont indisponibles pour le moment.','Play the six invitations on this device. Member exchanges are currently unavailable.'))+cmd('open',T('Actualiser','Refresh')):big('edit',T('Participer aux échanges','Join social play')))+gallery(m)+cmd('reset',T('Tout afficher','Show all')));
  const a=members82(),inbox=a.filter(z=>z.incoming.offer||z.incoming.status==='ask');
  const rooms=a.filter(z=>(!filters.house||z.house===filters.house)&&(wanted82()||!filters.style||z.style===filters.style)&&(!filters.free||z.available)&&
    (filters.tier==null||z.tier===filters.tier)&&(!choosing||(!z.branch&&z.available)));
  const houses=Object.fromEntries([...new Set([...houses82,...a.map(z=>z.house)])].map(h=>[h,h]));
  const all=T('Tous','All');
  popup(badge(m)+line('Prestige · '+m.total+' ('+T('Romans ','Stories ')+m.fiction+' · '+T('Billets ','Notes ')+m.laurels+' · '+T('Cour ','Court ')+m.points+' · '+T('Branche ','Branch ')+m.bonus+')')+
   (!m.available?line(T('Correspondance en pause. Ouvrez-la dans votre profil.','Courtship paused. Open it in your profile.')):'')+
   cmd('edit',T('Mon profil','My profile'))+cmd('open',T('Actualiser','Refresh'))+
   '<details><summary>'+T('Comment progresser ?','How to progress?')+'</summary>'+progress(m)+
   line(T('Chaque épisode terminé vaut 5 points. Un cœur de roman vaut 20 points, 40 pour un amour exceptionnel. Un cœur offert vaut 15, 30, 80 ou 150 selon l’écart de rang. Une recrue directe active dans cette pyramide rapporte 30 points après une aventure, puis 20 au rang de baron.','Each completed episode earns 5 points. Story hearts earn 20 or 40 for exceptional love. A freely given heart earns 15, 30, 80 or 150 according to rank. Direct recruits in this pyramid earn you 30 after a story and 20 more at baron rank.'))+
   line(T('Invitez depuis Mon arbre. Les membres issus de la même branche ne peuvent pas se courtiser. La couronne générale revient au souverain ayant gagné le plus de Prestige ce mois-ci.','Invite via My tree. Members of the same branch cannot court each other. The House ruler with the most Prestige earned this month holds the overall crown.'))+'</details>'+
   big('box:in',T('Mes missives et cadeaux','My letters and gifts'))+
   head(T('Votre courrier','Your mail')+' · '+inbox.length)+inbox.map(z=>cmd('person:'+z.id,(z.incoming.offer?T('Ouvrir · ','Open · '):T('Votre décision · ','Your decision · '))+name(z))).join('')+
   '<details><summary>'+T('Mes souvenirs et mes cœurs','Keepsakes and hearts')+'</summary>'+line(m.gifts.map(i=>gifts()[i]).join(' · ')||'—')+
   a.filter(z=>z.out.won).map(z=>cmd('person:'+z.id,'♥ '+name(z))).join('')+'</details>'+
   head(choosing?T('À qui offrir un présent ?','Who should receive a gift?'):T('La pyramide','The pyramid'))+
   '<div class="tiers81">'+ranks().map((v,i)=>btn('salon81:tier:'+i,(i+1)+' · '+v+' / '+male()[i]+' · '+a.filter(z=>z.tier===i).length,i===filters.tier?'primary':'secondary')).reverse().join('')+'</div>'+
   select('house',T('Maison','House'),{'':all,...houses},filters.house)+(wanted82()?line(T('Sexe opposé uniquement','Opposite sex only')):select('gender',T('Présentation','Style'),{'':all,...styles()},filters.style))+
   select('free',T('Correspondance','Courtship'),{'':all,on:T('Ouverte','Open')},filters.free)+cmd('filter',T('Filtrer','Filter'))+cmd('reset',T('Tout afficher','Show all'))+
   (choosing?'':gallery(m))+head(T('Membres de la Cour','Court members'))+(rooms.length?rooms.sort((a,b)=>b.total-a.total).map(z=>cmd('person:'+z.id,badge(z)+(z.direct?T('Votre protégé','Your recruit'):z.branch?T('Même branche','Same branch'):z.available?'♡ '+z.out.value+' %':T('En pause','Paused')))).join(''):line(T('Aucun autre profil ne correspond.','No other matching profiles.')))+
   m.blocked.map(id=>cmd('unblock:'+id,T('Débloquer nº ','Unblock #')+esc(id.slice(-5)))).join(''))
 }
 const status83=v=>({like:T('Accepté','Accepted'),charm:T('Sous le charme','Charmed'),love:T('Coup de cœur','Delighted'),no:T('Décliné','Declined'),stop:T('Cour terminée','Closed')})[v]||T('En attente','Pending');
 const content83=o=>esc(o.gift?gifts()[o.item]:o.text||letters()[o.item])+(o.gift&&o.text?'<br>« '+esc(o.text)+' »':'');
 function thread83(z){
  return [z.out,z.incoming].flatMap((r,i)=>[...(r.history||[]),...(r.offer?[r.offer]:[])].map(o=>({...o,received:!!i}))).sort((a,b)=>b.at-a.at)
 }
 function box83(tab){
  const tabs={in:T('Reçus','Received'),sent:T('Envoyés','Sent'),gifts:T('Cadeaux reçus','Gifts received')};
  const cards=members82().flatMap(z=>thread83(z).filter(o=>tab==='sent'?!o.received:o.received&&(tab!=='gifts'||o.gift)).map(o=>({o,z}))).sort((a,b)=>b.o.at-a.o.at);
  popup(head(T('Mes missives','My letters'))+Object.keys(tabs).map(k=>cmd('box:'+k,(tab===k?'♥ ':'')+tabs[k])).join('')+
   (cards.length?cards.map(({o,z})=>'<article class="card83"><small>'+name(z)+' · '+new Date(o.at).toLocaleString()+'</small><p>'+content83(o)+'</p><b>'+status83(o.reply)+'</b>'+cmd('person:'+z.id,T('Ouvrir la conversation','Open conversation'))+'</article>').join(''):line(T('Aucun envoi dans cette rubrique.','No mail in this folder.')))+back81())
 }
 let draft83;
 function writing83(z,gift,i){
  popup(badge(z)+head(gift?gifts()[i]:T('Votre missive','Your letter'))+
   '<label>'+T('Votre mot · 240 caractères, sans coordonnées personnelles','Your note · 240 characters, no contact details')+'<textarea id="court81note" rows="4" maxlength="240"></textarea></label>'+
   line(T('En cas de signalement, la dernière attention reçue est transmise à la modération.','If reported, the last received gesture is shared with moderators.'))+
   cmd('preview:'+z.id+':'+(gift?'gift':'letter')+':'+i,T('Relire avant envoi','Preview before sending'))+cmd('person:'+z.id,T('Annuler','Cancel')))
 }
 function person(z){
  const r=z.out,i=z.incoming,id=z.id,offer=i.offer,reply=(a,v)=>cmd('reply:'+id+':'+i.seq+':'+a,v);
  let h=badge(z)+line(z.hearts+T(' cœurs de récit · Aime ',' story hearts · Likes ')+gifts()[z.taste]);
  if(z.branch)h+=line(T('Votre branche · correspondance amoureuse indisponible.','Same branch · courtship unavailable.'));
  else {
   const open=z.available&&current().available&&i.status!=='closed';
   if(offer)h+=head(T('Reçu','Received'))+line(content83(offer))+
    (open?(offer.gift?reply('like',T('Accepter le présent','Accept gift')):reply('like',T('Apprécier','Like'))+reply('charm',T('Sous le charme','Charmed'))+reply('love',T('Bouleversée','Deeply moved'))):'')+
    reply('no',T('Décliner','Decline'))+reply('stop',T('Mettre fin à cette cour','Stop this courtship'));
   if(i.status==='ask')h+=head(T('Souhaitez-vous offrir votre cœur ?','Would you like to give your heart?'))+
    (open?reply('yes',T('Offrir mon cœur','Give my heart')):'')+reply('wait',T('Entretenir le mystère','Keep the mystery'))+reply('friend',T('Proposer mon amitié','Offer friendship'))+reply('stop',T('Mettre fin à cette cour','Stop courtship'));
   h+=head(T('Votre cour','Your courtship')+' · '+r.value+' %')+'<progress max="100" value="'+r.value+'"></progress>'+
    line(r.won?(r.cool?T('Souvenir d’un amour passé','Memory of a past love'):T('Cœur offert ♥','Heart given ♥')):r.status==='friend'?T('Amitié','Friendship'):r.status==='closed'?T('Cour terminée','Courtship closed'):r.status==='ask'?T('Décision en attente','Awaiting a decision'):r.offer?T('Envoi en attente','Waiting for a reply'):!open?T('Correspondance en pause','Courtship paused'):T('Chaque attention acceptée vous rapproche.','Each accepted gesture brings you closer.'));
   if(!r.won&&r.status==='open')h+=line(T('Objectif fixé au premier envoi · ','Goal set at first contact · ')+(r.needed||need[z.tier])+' pts');
   if(open&&!r.offer&&r.status==='open'&&!r.won)h+=cmd('letters:'+id,T('Écrire une missive','Write a letter'))+cmd('gifts:'+id,T('Offrir un présent','Give a gift'))+
    line(T('3 envois par jour et par cœur, 12 au total (UTC). Après sept jours sans réponse favorable, la jauge baisse. Le dernier mot appartient toujours au destinataire.','3 gestures per heart daily, 12 total (UTC). After seven days without a positive response, interest cools. The recipient always has the final say.'))
  }
  const past=thread83(z).filter(o=>o.reply);
  if(past.length)h+='<details><summary>'+T('Notre correspondance','Our correspondence')+'</summary>'+past.map(o=>'<article class="card83"><small>'+(o.received?T('Reçu','Received'):T('Envoyé','Sent'))+' · '+new Date(o.at).toLocaleString()+'</small><p>'+content83(o)+'</p>'+status83(o.reply)+'</article>').join('')+'</details>';
  popup(h+cmd('safety:'+id,T('Bloquer ou signaler','Block or report'))+back81())
 }
 function compose(z,gift){
  popup(badge(z)+head(gift?T('Présents de Bond Street','Bond Street gifts'):T('Choisissez votre missive','Choose your letter'))+
   (gift?line(T('Solde · ','Balance · ')+coin(data.p.coins)):'')+
   (!gift&&z.personal?big('write:'+z.id+':letter:0',T('Écrire mes propres mots','Write my own letter')):'')+
   (gift?gifts():letters()).map((v,i)=>cmd('confirm:'+z.id+':'+(gift?'gift':'letter')+':'+i,esc(v)+(gift?' · '+coin(costs[i])+(z.taste===i?T(' · Favori ♥',' · Favourite ♥'):''):''))).join('')+back81())
 }
 function confirm(z,gift,i,text=''){
  draft83={id:z.id,gift,i,text};
  const price=gift?costs[i]:0;
  popup(badge(z)+line(content83({gift,item:i,text}))+(gift&&z.personal?cmd('write:'+z.id+':gift:'+i,T('Joindre un mot','Add a note')):'')+(gift?line(coin(price)+T(' perles fictives. Dépense définitive à l’envoi, même en cas de refus. Présent non revendable, sans obligation de réponse.',' test pearls. Spent on sending even if declined. No resale or obligation to respond.')):'')+
   (data.p.coins>=price?big('send:'+z.id+':'+(gift?'gift':'letter')+':'+i,T('Confirmer l’envoi','Confirm and send')):line(T('Solde insuffisant','Not enough pearls')))+back81())
 }
 function offline(p,x){
  const e=engine81,now=Date.now(),list=JSON.parse(localStorage.getItem('court81-demo')||'[]');
  let m=list.find(z=>z.id===p.member);
  if(!m){

   const family=JSON.parse(localStorage.getItem('ss17-world')||'{}').members||{};
   let root=p.member;for(let i=0;i<100&&family[root]?.parent;i++)root=family[root].parent;
   m=e.fresh(p.member,p.house,root,family[p.member]?.parent||'');list.push(m)
  }
  e.refresh(m,x.books);e.ranks(list);
  let error='';
  try{
   if(!x.order||!m.log.includes(x.order))e.change(m,list.find(b=>b.id===x.target),x,now);
   if(x.order)m.log.push(x.order)
  }catch(err){error=err.reason||'unavailable'}
  e.ranks(list);localStorage.setItem('court81-demo',JSON.stringify(list));return {...e.view(m,list,now),error}
 }
 function solo(p,x){
  const m=engine81.fresh(p.member,p.house,p.member,'');
  engine81.refresh(m,x.books);engine81.ranks([m]);
  const trail=data.trail81?.member===p.member?data.trail81.moves:[];
  for(const a of trail){
   engine81.change(m,null,a,Date.now());engine81.ranks([m])
  }
  if(x.action==='story'){
   engine81.change(m,null,x,Date.now());engine81.ranks([m]);
   if(m.tales[x.npc]>x.step){
    const {npc,step,pick}=x;
    data.trail81={member:p.member,moves:[...trail,{action:'story',npc,step,pick}]};persist()
   }
  }
  return {...engine81.view(m,[m],Date.now()),privateOnly:true}
 }
 async function request(p,x){
  if(x.action==='story'&&state?.privateOnly)return solo(p,x);
  if(x.action!=='view')return online(p,x);
  const d=data;
  let result;
  try{result=await online(p,x)}catch(err){
   if(data!==d||data.p!==p||d.connected81===p.member||window.localCourt)throw err;
   return solo(p,x)
  }
  if(data!==d||data.p!==p)throw Error('session');
  if(d.trail81?.member===p.member){
   for(const a of d.trail81.moves){
    if(result.me.tales[a.npc]>a.step)continue;
    result=await online(p,{...a,books:x.books});
    if(data!==d||data.p!==p||result.me.tales[a.npc]<=a.step)throw Error('sync')
   }
   delete d.trail81
  }
  if(d.connected81!==p.member){d.connected81=p.member;persist()}
  return result
 }
 async function online(p,x){
  if(window.localCourt)return offline(p,x);
  const s=await window.SilkSession();if(s.uid!==p.member)throw Error('session');
  const user=firebase.auth().currentUser;if(user?.uid!==p.member)throw Error('session');
  const token=await user.getIdToken();
  const response=await fetch('https://europe-west1-silk-society.cloudfunctions.net/court81',{
   method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:JSON.stringify(x),signal:AbortSignal.timeout(18000),credentials:'omit',redirect:'error'
  });
  const result=await response.json();if(!response.ok||!result.me)throw Error('unavailable');return result
 }
 async function handle(action,id,v,j){
  if(working)return;
  const p=data.p;if(!p?.member)return;
  if(owner!==p){owner=p;state=null;filters={}}
  const z=state?.people.find(a=>a.id===id);
  if(z&&!matches82(z)&&['person','letters','gifts','confirm','send','reply'].includes(action))return home();
  if((action==='open'||action==='shop')&&!data.social81){
   return popup(head(T('Le registre des invitations','Invitation register'))+
    line(T('Le registre associe à votre identifiant de Cour votre branche, votre Prestige, vos échanges et votre progression. Les résultats des romans servent au calcul des points. Votre profil reste masqué tant que vous ne le publiez pas.','The register links your Court ID to your branch, Prestige, correspondence and progress. Story results determine points. Your profile stays hidden unless you publish it.'))+
    big('enter:'+action,T('Ouvrir mon registre','Open my register')))
  }
  if(action==='enter'){data.social81=true;persist();action=id}
  if(action==='noble')return noble(+id);
  if(action==='home')return home();
  if(action==='box'&&current()?.visible)return box83(id);
  if(action==='write'&&z?.personal&&matches82(z))return writing83(z,v==='gift',+j);
  if(action==='preview'&&z?.personal&&matches82(z)){
   const text=value('note').replace(/[\r\n\t]+/g,' ').trim();
   if(!text)return toast(T('Écrivez un mot pour continuer.','Please write something.'));
   return confirm(z,v==='gift',+j,text)
  }
  if(action==='edit')return profile(current());
  if(action==='reset'){filters={};choosing=false;return home()}
  if(action==='filter'){Object.assign(filters,{house:value('house'),style:wanted82()?'':value('gender'),free:value('free')});return home()}
  if(action==='tier'){filters.tier=filters.tier===+id?null:+id;return home()}
  if(action==='person'&&z)return person(z);
  if(action==='safety'&&z)return popup(badge(z)+line(T('Un signalement transmet la dernière attention reçue à la modération et bloque les deux sens de la relation.','Reporting shares the last received gesture with moderators and blocks contact both ways.'))+cmd('block:'+id,T('Bloquer','Block'))+
    cmd('report:'+id+':pressure',T('Signaler une pression','Report pressure'))+cmd('report:'+id+':spam',T('Signaler un abus','Report spam'))+back81());
  if(['letters','gifts'].includes(action)&&z)return compose(z,action==='gifts');
  if(action==='confirm'&&z)return confirm(z,v==='gift',+j);
  let x={action:'view'};
  if(action==='story')x={action,npc:+id,step:+v,pick:+j};
  if(action==='open'||action==='shop'){choosing=action==='shop';filters={}}
  if(action==='publish')x={action:'profile',face:p.face,style:value('style'),taste:+value('taste'),available:value('available')==='on',personal:value('personal')==='on'};
  if(action==='hide'){filters={};x={action}}
  if(['report','block','unblock'].includes(action))x={action,target:id,kind:v};
  if(action==='reply'&&z)x={action:['yes','friend','wait'].includes(j)||z.incoming.status==='ask'?'heart':'respond',target:id,seq:+v,reply:j};
  if(action==='send'&&z){
   const gift=v==='gift',cost=gift?costs[+j]:0;
   if(!draft83||draft83.id!==id||draft83.gift!==gift||draft83.i!==+j)return;
   const text=draft83.text;draft83=null;
   if(cost>p.coins)return;
   x={action:'send',gift,text,item:+j,target:id,order:Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')};
   if(!data.order81){
    if(cost)pay(p,-cost,T('Présent de la Cour','Court gift'));
    data.order81={member:p.member,cost,x};persist()
   }
  }
  const d=data,pending=d.order81;
  if(pending&&pending.member===p.member)x=pending.x;
  working=true;
  popup(line(T('Ouverture du registre…','Opening the register…')));
  try{
   const result=await request(p,{...x,books:books(p)});
   if(d!==data||p!==data.p)return;
   if(pending&&x===pending.x){
    if(result.error&&pending.cost)pay(p,pending.cost,T('Envoi impossible · restitution','Unsent gift · refund'));
    delete d.order81;persist()
   }
   state=result;
   if(data.page==='court')render(true);
   if(!modal.open)return;
   if(x.action==='story')return noble(x.npc,state.me.tales[x.npc]===x.step);
   home();
   if(result.error)toast(result.error==='limit'?T('Limite quotidienne atteinte','Daily limit reached'):T('Action refusée. Consultez le profil actualisé.','Action declined. Check the refreshed profile.'));
   else if(x.action==='send')toast(T('Votre attention est en chemin','Your gesture is on its way'))
  }catch{
   if(data===d&&modal.open)popup(line(pending?T('Envoi à vérifier. Les éventuelles perles restent réservées jusqu’à la vérification.','Pending delivery. Any pearls are reserved until verification.'):T('Cour indisponible. Vérifiez la connexion et réessayez.','Court unavailable. Check your connection and retry.'))+cmd('open',T('Réessayer','Retry')))
  }finally{working=false}
 }
 return {handle,banner,books,solo,content83}
})();
