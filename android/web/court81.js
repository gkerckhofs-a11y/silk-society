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
  const count=current()?.visible?members82().filter(waiting84).length:0;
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
  const a=members82(),inbox=a.filter(waiting84);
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
   renown84(m)+cmd('wish84',T('Ma liste de souhaits','My wish list'))+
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
 const stats84=['cha','int','aud','rus','emp','mys'];
 const names84=()=>T(['Charme','Intelligence','Audace','Ruse','Empathie','Mystère'],['Charm','Intelligence','Daring','Cunning','Empathy','Mystery']);
 const approaches84=()=>T(['Flatter','Impressionner','Provoquer','Surprendre','Attendrir','Intriguer'],['Flatter','Impress','Challenge','Surprise','Move','Intrigue']);
 const tactics84=()=>T(['Détourner la conversation','Déceler la flatterie','Déjouer la manœuvre','Retourner l’argument','Percer les intentions','Rester impénétrable'],['Change the subject','See through flattery','Call their bluff','Turn the argument','Read their intentions','Remain inscrutable']);
 const title84=f=>f?T('La Nuit des Aveux','Night of Confessions'):T('Duel des Cœurs','Duel of Hearts');
 const due84=at=>T('Jusqu’au ','Until ')+new Date(at).toLocaleString();
 const waiting84=z=>z.incoming.offer||z.incoming.status==='ask'||z.incoming.table&&!z.incoming.table.b||z.out.table&&!z.out.table.a;
 function renown84(z){
  const v=z.rep84;if(!v)return '';
  const badges=[v.finals&&T('Étoile des Aveux','Star of Confessions'),v.parries>=3&&T('Cœur de glace','Heart of ice'),v.hearts>=3&&T('Collection de cœurs','Heart collector'),v.wins>=5&&T('As du tarot','Tarot ace')].filter(Boolean);
  return line(T('Duels gagnés · ','Duels won · ')+v.wins+' · '+T('Parades gagnantes · ','Winning parries · ')+v.parries)+(badges.length?'<b>✧ '+badges.join(' · ')+'</b>':'')
 }
 function hand84(k){
  const p=data.p,key=stats84[k],base=p.base[key];
  const gear=[p.wear,p.jewel,p.access,p.scent].reduce((n,id)=>n+(goods[id]?.[3]?.[key]||0),0);
  return {k,base,gear:Math.min(10,gear)}
 }
 function duelPanel84(z,defend){
  const m=current(),o=z.incoming.offer,final=defend?o?.final:z.out.status==='ask',repeat=!defend||o?.replay;
  const house=({
   Montclair:T('+1 face à un rang supérieur','+1 against a higher rank'),
   Valrose:T('+1 en Charme','+1 Charm'),Clairval:T('Relance gratuite si acceptée','Free redraw if agreed'),
   Vesper:T('Bluff possible en attaque','Attackers may bluff'),Bellamy:T('Première approche révélée en défense','See the first approach when defending'),
   Ravenshade:T('+1 en Mystère entre minuit et 6 h à Bruxelles','+1 Mystery from midnight to 6 am in Brussels')
  })[m.house];
  const opts=Object.fromEntries(names84().map((n,k)=>[k,(defend?tactics84():approaches84())[k]+' · '+n+' '+Math.min(10,hand84(k).base+hand84(k).gear)]));
  const suggested=defend?[1,3,5,2,0,4][o.hint>=0?o.hint:o.shown]:0;
  popup(head(title84(final))+badge(z)+line(m.house+' · '+house)+
   (defend?line(content83(o)+(o.hint>=0?' · Bellamy ♥ '+names84()[o.hint]:'')):line(T('Réponse sous 48 h. Sans réponse, aucun point perdu.','48 hours to respond. No penalty for silence.')))+
   line(T('Talent et équipement plafonnés à 10, puis Maison et tarot de −3 à +4. La parade adaptée vaut +1.','Skill plus equipment capped at 10, then House and tarot from −3 to +4. Matching defence earns +1.'))+
   '<details><summary>'+T('Quelle parade choisir ?','Which defence?')+'</summary>'+approaches84().map((a,i)=>line(a+' → '+tactics84()[[1,3,5,2,0,4][i]])).join('')+'</details>'+
   line(final?T('Trois talents différents. La majorité des manches vaut 30 points de Prestige. Le cœur reste libre.','Three different skills. Win more rounds for 30 Prestige. Giving a heart stays optional.'):T('Écart de l’attaquant ≥ 5 / positif / nul / négatif / ≤ −5 → +25 / +15 / +5 chacun / 0 / −5.','Attacker margin ≥ 5 / positive / tied / negative / ≤ −5 → +25 / +15 / +5 each / 0 / −5.'))+
   Array.from({length:final?3:1},(_,i)=>select('round'+i,T('Manche ','Round ')+(i+1),opts,(suggested+i)%6)).join('')+
   (!defend&&m.house==='Vesper'?select('bluff',T('Approche annoncée','Announced approach'),{'':T('Sans bluff','No bluff'),...approaches84()},''):'')+
   (repeat?select('reroll',T('Une relance chacun si les deux acceptent · 3 perles, gratuite pour Clairval','One redraw each if both agree · 3 pearls, free for Clairval'),{no:T('Sans relance','No redraw'),yes:T('Autoriser','Allow')},'no'):'')+
   big((defend?'defend84:':'attack84:')+z.id,defend?T('Accepter et tirer les cartes','Accept and draw'):T('Envoyer le défi','Send challenge'))+cmd('person:'+z.id,T('Annuler','Cancel')))
 }
 function reveal84(z,r,out){
  const t=r.table||r.result;if(!t)return '';
  const side=out?'a':'b',id=z.id+':'+side+':',free=current().house==='Clairval';
  const face=(c,label)=>'<div><small>'+label+' · '+names84()[c.k]+'</small><strong>'+ (c.card>0?'+':'')+c.card+'</strong><small>'+c.base+' + '+c.gear+' → '+Math.min(10,c.base+c.gear)+' · '+T('Bonus ','Bonus ')+(c.bonus+c.extra)+'</small><b>= '+(Math.min(10,c.base+c.gear)+c.bonus+c.extra+c.card)+'</b></div>';
  const won=t.balance*(out?1:-1);
  return '<article class="card83">'+head(title84(t.final)+' · '+(out?T('Attaque','Attack'):T('Défense','Defence')))+
   t.rounds.map(({a,b},i)=>'<div class="table84">'+face(a,T('Attaque','Attack'))+face(b,T('Défense','Defence'))+'</div>'+
    (r.table&&!t[side]&&(free||data.p.coins>=3)?cmd('again84:'+id+i,T('Relancer ma carte · ','Redraw my card · ')+(free?'0':'3')+T(' perles',' pearls')):'')).join('')+
   (r.table?line(due84(t.until))+(t[side]?line(T('Décision adverse en attente','Waiting for the other player')):cmd('again84:'+id+'-1',T('Garder mon tirage','Keep my draw'))):
    line((won===0?T('Égalité','Draw'):won>0?T('Victoire','Victory'):T('Défaite','Defeat'))+' · '+(t.final?(won===0?'0':'30')+T(' Prestige au vainqueur',' Prestige to the winner'):T('Jauge de l’attaquant ','Attacker gauge ')+(t.delta>0?'+':'')+t.delta))+
    (t.final&&r.won?(t.scene?line(T('Sous la verrière déserte, vos mains se rejoignent. « Une dernière danse ? » L’orchestre est parti depuis une heure. Vous dansez quand même.','Under the empty glass roof your hands meet. “One last dance?” The orchestra left an hour ago. You dance anyway.')):t[side]?line(T('Votre accord est donné.','You agreed.')):cmd('scene84:'+z.id+':'+side,T('J’accepte de partager la scène','I agree to share the scene'))):''))+'</article>'
 }
 const shop84=()=>Object.keys(engine81.catalogue84).filter(k=>goods[k]?.[1]>0);
 const label84=k=>esc(goods[k]?.[0]||k);
 function wish84(){
  const wanted=current().wishes;
  popup(head(T('Mes cinq souhaits','My five wishes'))+line(T('Visibles sur votre profil de Cour.','Visible on your Court profile.'))+
   Array.from({length:5},(_,i)=>select('wish'+i,'♥ '+(i+1),{'':T('Aucun','None'),...Object.fromEntries(shop84().filter(k=>!data.p.owned.includes(k)).map(k=>[k,goods[k][0]+' · '+goods[k][1]]))},wanted[i]||'')).join('')+
   big('save84',T('Publier mes souhaits','Publish wishes'))+back81())
 }
 function market84(z){
  const p=data.p;
  const pick=k=>cmd('item84:'+z.id+':'+k,(z.wishes.includes(k)?'♥ ':'')+label84(k)+' · '+coin(goods[k][1])+(p.owned.includes(k)?T(' · Dans mon écrin',' · In my collection'):''));
  popup(head(T('Offrir un objet','Give an item'))+badge(z)+line(coin(p.coins))+
   z.wishes.map(pick).join('')+
   T(['Tenues','Accessoires','Bijoux','Parfums','Objets'],['Outfits','Accessories','Jewels','Fragrances','Items']).map((name,i)=>'<details><summary>'+name+'</summary>'+shop84().filter(k=>goods[k][2]===['wear','access','jewel','scent','bag'][i]).map(pick).join('')+'</details>').join('')+back81())
 }
 function stock84(z,key){
  const p=data.p,v=goods[key],level=requiredLevel(key);
  popup(head(label84(key))+badge(z)+line(T('Accepté, cet objet rejoint son écrin. Refus ou expiration après 48 h, achat remboursé ou objet rendu.','Accepted items join their collection. If declined or unanswered after 48 hours, purchases are refunded and donations returned.'))+
   (z.personal?'<label>'+T('Dédicace facultative','Optional note')+'<textarea id="court81note" maxlength="240"></textarea></label>':'')+
   (p.level>=level&&p.coins>=v[1]?big('give84:'+z.id+':'+key+':buy',T('Acheter et envoyer · ','Buy and send · ')+coin(v[1])):line(T('Achat · niveau ','Purchase · level ')+level+' · '+coin(v[1])))+
   (p.owned.includes(key)?cmd('give84:'+z.id+':'+key+':own',T('Retirer de mon écrin et envoyer','Remove from my collection and send')):'')+cmd('store84:'+z.id,T('Retour','Back')))
 }
 function parcel84(p,k){
  if(!goods[k]||p.owned.includes(k))return;
  p.owned.push(k);
  if(goods[k][2]==='bag')for(const [id,r] of Object.entries(p.runs))if(!r.end&&(!goods[k][5]||id===goods[k][5])&&!r.bag.includes(k))r.bag.push(k)
 }
 function remove84(p,k){
  p.owned=p.owned.filter(v=>v!==k);
  for(const field of ['wear','access','jewel','scent'])if(p[field]===k)p[field]=null;
  for(const r of Object.values(p.runs))if(r.bag)r.bag=r.bag.filter(v=>v!==k)
 }
 const status83=v=>({expired:T('Expiré','Expired'),duel:T('Duel accepté','Duel accepted'),like:T('Accepté','Accepted'),charm:T('Sous le charme','Charmed'),love:T('Coup de cœur','Delighted'),no:T('Décliné','Declined'),stop:T('Cour terminée','Closed')})[v]||T('En attente','Pending');
 const content83=o=>o.duel?title84(o.final)+' · '+approaches84()[o.shown]+(o.extra?' · +'+o.extra:''):o.stock?label84(o.stock)+(o.text?'<br>« '+esc(o.text)+' »':''):esc(o.gift?gifts()[o.item]:o.text||letters()[o.item])+(o.gift&&o.text?'<br>« '+esc(o.text)+' »':'');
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
  h+=renown84(z)+(z.wishes?.length?line('♥ '+z.wishes.map(label84).join(' · ')):'');
  if(z.branch)h+=line(T('Votre branche · correspondance amoureuse indisponible.','Same branch · courtship unavailable.'));
  else {
   const open=z.available&&current().available&&i.status!=='closed';
   h+=reveal84(z,r,true)+reveal84(z,i,false);
   if(r.offer)h+=line(content83(r.offer)+' · '+due84(r.offer.at+2*engine81.DAY));
   if(open&&!r.offer&&!r.table&&!i.offer&&!i.table&&(r.status==='open'||r.status==='ask'&&!r.finalPlayed))
    h+=big('plan84:'+id+':attack',title84(r.status==='ask')+(r.bonus?' · +'+r.bonus:'')); 
   if(offer)h+=head(T('Reçu','Received'))+line(content83(offer))+line(due84(offer.at+2*engine81.DAY))+
    (open?(offer.duel?big('plan84:'+id+':defend',T('Jouer avec le feu','Play with fire'))+(offer.final?'':reply('like',T('Se laisser séduire · +10','Accept freely · +10'))):offer.stock&&data.p.owned.includes(offer.stock)?line(T('Déjà dans votre écrin. Déclinez pour le retourner.','Already owned. Decline to return it.')):offer.gift?reply('like',T('Accepter le présent','Accept gift')):reply('like',T('Apprécier','Like'))+reply('charm',T('Sous le charme','Charmed'))+reply('love',T('Bouleversée','Deeply moved'))):'')+
    reply('no',T('Décliner','Decline'))+reply('stop',T('Mettre fin à cette cour','Stop this courtship'));
   if(i.status==='ask'&&!i.offer&&!i.table)h+=head(T('Souhaitez-vous offrir votre cœur ?','Would you like to give your heart?'))+
    (open?reply('yes',T('Offrir mon cœur','Give my heart')):'')+reply('wait',T('Entretenir le mystère','Keep the mystery'))+reply('friend',T('Proposer mon amitié','Offer friendship'))+reply('stop',T('Mettre fin à cette cour','Stop courtship'));
   h+=head(T('Votre cour','Your courtship')+' · '+r.value+' %')+'<progress max="100" value="'+r.value+'"></progress>'+
    line(r.won?(r.cool?T('Souvenir d’un amour passé','Memory of a past love'):T('Cœur offert ♥','Heart given ♥')):r.status==='friend'?T('Amitié','Friendship'):r.status==='closed'?T('Cour terminée','Courtship closed'):r.status==='ask'?T('Décision en attente','Awaiting a decision'):r.offer?T('Envoi en attente','Waiting for a reply'):!open?T('Correspondance en pause','Courtship paused'):T('Chaque attention acceptée vous rapproche.','Each accepted gesture brings you closer.'));
   if(!r.won&&r.status==='open')h+=line(T('Objectif fixé au premier envoi · ','Goal set at first contact · ')+(r.needed||need[z.tier])+' pts');
   if(open&&!r.offer&&!r.table&&r.status==='open'&&!r.won)h+=cmd('letters:'+id,T('Écrire une missive','Write a letter'))+cmd('gifts:'+id,T('Offrir un présent','Give a gift'))+
    line(T('3 envois par jour et par cœur, 12 au total (UTC). Après sept jours sans réponse favorable, la jauge baisse. Le dernier mot appartient toujours au destinataire.','3 gestures per heart daily, 12 total (UTC). After seven days without a positive response, interest cools. The recipient always has the final say.'))
  }
  const past=thread83(z).filter(o=>o.reply);
  if(past.length)h+='<details><summary>'+T('Notre correspondance','Our correspondence')+'</summary>'+past.map(o=>'<article class="card83"><small>'+(o.received?T('Reçu','Received'):T('Envoyé','Sent'))+' · '+new Date(o.at).toLocaleString()+'</small><p>'+content83(o)+'</p>'+status83(o.reply)+'</article>').join('')+'</details>';
  popup(h+cmd('safety:'+id,T('Bloquer ou signaler','Block or report'))+back81())
 }
 function compose(z,gift){
  popup(badge(z)+head(gift?T('Présents de Bond Street','Bond Street gifts'):T('Choisissez votre missive','Choose your letter'))+
   (gift?big('store84:'+z.id,T('Boutique et écrin','Shop and collection')):'')+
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
  e.update84(list,now);if(m.parcels84)m.parcels84=m.parcels84.filter(o=>o.n>x.ack);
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
  if(action.endsWith('84')&&z&&!matches82(z))return home();
  if(action==='wish84')return wish84();
  if(action==='save84')x={action:'wishlist',wishes:Array.from({length:5},(_,i)=>value('wish'+i)).filter(Boolean)};
  if(z&&action==='store84')return market84(z);
  if(z&&action==='item84'&&shop84().includes(v))return stock84(z,v);
  if(z&&action==='plan84')return duelPanel84(z,v==='defend');
  if(z&&['attack84','defend84'].includes(action)){
   const defense=action==='defend84',final=defense?z.incoming.offer.final:z.out.status==='ask';
   const hand=Array.from({length:final?3:1},(_,i)=>hand84(+value('round'+i)));
   if(new Set(hand.map(a=>a.k)).size!==hand.length)return toast(T('Choisissez trois talents différents.','Choose three different skills.'));
   const bluff=document.getElementById('court81bluff')?.value;
   x={action:defense?'parry':'send',target:id,seq:z.incoming.seq||0,duel:true,hand,bluff:bluff?+bluff:-1,replay:document.getElementById('court81reroll')?.value==='yes',gift:false,item:0};
  }
  if(z&&['again84','scene84'].includes(action)){
   const outgoing=v==='a';
   x={action:action==='again84'?'redraw':'scene',target:id,outgoing,seq:(outgoing?z.out:z.incoming).seq,index:+j||0}
  }
  if(z&&action==='give84'&&shop84().includes(v)){
   const donate=j==='own';
   if(donate?!p.owned.includes(v):p.level<requiredLevel(v)||p.coins<goods[v][1])return;
   const text=(document.getElementById('court81note')?.value||'').replace(/[\r\n\t]+/g,' ').trim();
   x={action:'send',gift:true,item:0,stock:v,donate,owned:true,target:id,text}
  }
  if((x.action==='send'||x.action==='redraw')&&!data.order81){
   const cost=x.stock&&!x.donate?goods[x.stock][1]:x.action==='redraw'&&x.index>=0&&current().house!=='Clairval'?3:0;
   if(p.coins<cost)return;
   x.order=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
   if(x.donate)remove84(p,x.stock);
   if(cost)pay(p,-cost,x.stock?label84(x.stock):T('Relance de tarot','Tarot redraw'));
   data.order81={member:p.member,cost,x};persist()
  }

  if(action==='story')x={action,npc:+id,step:+v,pick:+j};
  if(action==='open'||action==='shop'){choosing=action==='shop';filters={}}
  if(action==='publish')x={action:'profile',face:p.face,style:value('style'),taste:+value('taste'),available:value('available')==='on',personal:value('personal')==='on'};
  if(action==='hide'){filters={};x={action}}
  if(['report','block','unblock'].includes(action))x={action,target:id,kind:v};
  if(action==='reply'&&z)x={action:z.incoming.offer?'respond':'heart',target:id,seq:+v,reply:j,canReceive:!p.owned.includes(z.incoming.offer?.stock)};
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
   const result=await request(p,{...x,books:books(p),ack:p.ack84||0});
   if(d!==data||p!==data.p)return;
   if(pending&&x===pending.x){
    if(result.error&&pending.cost)pay(p,pending.cost,T('Envoi impossible · restitution','Unsent gift · refund'));
    if(result.error&&x.donate)parcel84(p,x.stock);
    delete d.order81;persist()
   }
   for(const parcel of result.me.parcels||[])if(parcel.n>(p.ack84||0)){
    if(parcel.refund)pay(p,parcel.refund,T('Retour de cadeau','Gift refund'));
    else parcel84(p,parcel.key);
    p.ack84=parcel.n;persist()
   }
   state=result;
   if(data.page==='court')render(true);
   if(!modal.open)return;
   if(x.action==='story')return noble(x.npc,state.me.tales[x.npc]===x.step);
   if(!result.error&&['parry','scene','redraw'].includes(x.action)){
    const partner=state.people.find(v=>v.id===x.target);if(partner)return person(partner)
   }
   home();
   if(result.error)toast(result.error==='limit'?T('Limite quotidienne atteinte','Daily limit reached'):T('Action refusée. Consultez le profil actualisé.','Action declined. Check the refreshed profile.'));
   else if(x.action==='send')toast(T('Votre attention est en chemin','Your gesture is on its way'))
  }catch{
   if(data===d&&modal.open)popup(line(pending?T('Envoi à vérifier. Les éventuelles perles restent réservées jusqu’à la vérification.','Pending delivery. Any pearls are reserved until verification.'):T('Cour indisponible. Vérifiez la connexion et réessayez.','Court unavailable. Check your connection and retry.'))+cmd('open',T('Réessayer','Retry')))
  }finally{working=false}
 }
 return {handle,banner,books,solo,content83}
})();
