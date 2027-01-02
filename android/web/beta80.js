// One invitation = one browser profile and one save slot. No narrative or account data.
const Beta80=(()=>{
 const T=(fr,en)=>lang48(fr,en), day=86400000, store='silk.beta80', ttl=30*day;
 const codeOK=x=>/^[a-f0-9]{32}$/.test(x);
 const n=x=>Number.isSafeInteger(x)&&x>0&&x<1e8?x:0;
 const label=id=>character28[id]||stories[id]?.short||id;
 const q=id=>document.getElementById('b80'+id);
 let local,writing=false,busy=false,failed=false,timer,rows=[],invites=[],adminUser,removed=false;
 const active=()=>!!local&&!removed&&local.slot===slot&&Date.now()<local.until;
 const button=(k,title)=>small('beta80:'+k,title);
 const title=()=>T('Bêta privée','Private beta');
 const show=(h,name=title())=>pop(name,'<section class="b80" translate="no">'+h+'</section>');
 const field=(id,text,type='text')=>'<label><input id="b80'+id+'" type="'+type+'" maxlength="32" autocomplete="off"> '+text+'</label>';
 function fresh(existing,now){
  return {start:Math.floor(now/day),days:[0],existing,profile:existing,books:{},spent:0,opened:{},confirmed:{},notes:[],answers:[],platform:window.SilkDevice?'Android':'Web'};
 }
 function sceneNow(d){
  const p=d.p;if(!p)return;
  const modern=d.page==='read69';
  if(!modern&&d.page!=='read')return;
  const id=modern?p.current69:d.story,r=modern?p.books69?.[id]:p.runs?.[id];
  if(!r||r.preview)return;
  const heart=Salon52.heart(id),episode=modern||id!==heart?2:1;
  if(!Object.hasOwn(stories,heart))return;
  const key=heart+episode,scene=modern?'S'+(r.i+1):String(r.scene||'').slice(0,12);
  return {key,scene,done:!!r.end&&!(!modern&&pending28(r))};
 }
 function record(s,d,now){
  const delta=Math.floor(now/day)-s.start;
  if(delta>=0&&delta<=30&&!s.days.includes(delta))s.days.push(delta);
  if(d.p)s.profile=true;
  const a=sceneNow(d);if(!a)return;
  s.first??=a.key;
  const b=s.books[a.key]??={seen:[],done:false};
  if(!b.seen.includes(a.scene)&&b.seen.length<50)b.seen.push(a.scene);
  if(b.last!==a.scene||!b.time)b.time=now;
  b.last=a.scene;b.done||=a.done;
 }
 function debit(p,amount){
  if(active()&&data.p===p){local.s.spent+=amount;changed()}
 }
 function money(s,a,k,delta){
  if(!packs[k]||!/^\d$/.test(k))return;
  if(a==='pack')s.opened[k]=(s.opened[k]||0)+1;
  if(a==='packYes'&&delta===packs[k][1])s.confirmed[k]=(s.confirmed[k]||0)+1;
 }
 function cache(){localStorage.setItem(store,JSON.stringify(local))}
 function changed(){
  if(!active())return;
  local.seq++;try{cache()}catch{failed=true}
  clearTimeout(timer);timer=setTimeout(sync,900);
 }
 function tick(){
  if(!active())return;
  const s=local.s,before=JSON.stringify(s);
  record(s,data,Date.now());if(before!==JSON.stringify(s))changed()
 }
 function action(raw,run){
  if(raw==='wipe'&&local?.slot===slot){removed=true;local.stopped=true;try{cache()}catch{}}
  if(!active())return run();
  const p=data.p,coins=p?.coins,[a,k]=raw.split(':');
  const result=run();
  if(active()&&p&&data.p===p){
   const delta=p.coins-coins;
   if(a==='pack'||a==='packYes'){money(local.s,a,k,delta);changed()}
  }
  tick();return result
 }
 async function session(){
  const s=await window.SilkSession();
  if(local&&s.uid!==local.uid)throw Error('session');
  return s
 }
 async function sync(){
  if(!active()||writing||local.sent===local.seq)return;
  writing=true;const item=local,seq=item.seq,state=JSON.stringify(item.s);
  try{
   const s=await session();if(item!==local||removed)return;
   await s.db.collection('beta80').doc(item.code).update({at:s.ts(),state,seq});
   if(item===local&&!removed){item.sent=seq;cache();failed=false}
  }catch{failed=true}finally{
   writing=false;if(active()&&item.seq!==seq)sync()
  }
 }
 function init(){
  if(study)return;
  try{const x=JSON.parse(localStorage.getItem(store));
   if(x&&codeOK(x.code)&&x.uid&&x.s?.books&&Array.isArray(x.s.days)&&x.until>Date.now())local=x;
   else if(x)localStorage.removeItem(store)
  }catch{}
  if(local){
   removed=!!local.stopped;
   window.addEventListener?.('online',sync);
   tick();sync()
  }
 }
 function bar(){
  if(study)return '';
  if(!active())return data.page==='intro'?'<div class="b80">'+button('menu',title())+'</div>':'';
  const survey=Object.values(local.s.books).filter(b=>b.done).length>=2&&!local.s.answers.length;
  return '<div class="b80 strip80">'+button('menu',title())+button('note',T('Avis ou bug','Feedback or bug'))+
   (survey?button('survey',T('Votre bilan · 1 min','Survey · 1 min')):'')+'</div>'
 }
 const questions=()=>[
  T('J’ai compris comment progresser','I understood how to progress'),
  T('Je me suis sentie dans l’histoire','I felt part of the story'),
  T('Je me suis attachée à un personnage','I grew attached to a character'),
  T('La tension romantique m’a plu','I liked the romantic tension'),
  T('Après un échec, j’ai voulu réessayer','After failing, I wanted to try again'),
  T('Je veux connaître la suite','I want to read the next episode'),
  T('J’envisagerais d’acheter des perles à ces prix','I would consider buying pearls at these prices')];
 function menu(){
  let h='';
  if(local){
   h+='<p>'+T('Bêta associée au profil ','Beta linked to profile ')+local.slot+' · '+(active()?T('active','active'):T('en pause','paused'))+'</p>';
   if(removed)h+='<p>'+T('Suivi arrêté. Confirmez le retrait pour supprimer les données en ligne.','Tracking stopped. Confirm withdrawal to delete the online data.')+'</p>';
   if(active()){
    h+='<p>'+(failed?T('Envoi à réessayer','Retry needed'):local.seq===local.sent?T('Données synchronisées','Data synced'):T('En attente d’envoi','Pending sync'))+'</p>'+
    button('retry',T('Synchroniser','Sync'))+button('note',T('Donner un avis ou signaler un problème','Send feedback or report a problem'));
    if(Object.values(local.s.books).filter(b=>b.done).length>=2)h+=local.s.answers.length?'<p>'+T('Merci pour vos réponses.','Thanks for responding.')+'</p>':button('survey',T('Répondre au questionnaire','Take the survey'));
   }
   h+=button('leave',T('Quitter la bêta et effacer mes réponses','Leave and delete my responses'))
  }else{
   h+='<p>'+T('Dès 18 ans. Après validation, revenez sur cet appareil pour activer le test. La candidature transmet votre identifiant de jeu et sa date. Vous pouvez jouer sans participer.','18+. Apply with your game ID and date. Return on this device after approval to activate. You can play without joining.')+'</p>'+
    button('status83',T('Voir ma demande','Check status'))+'<p id="b80status" role="status"></p>'+
    '<p>'+T('Pour améliorer le jeu, l’équipe Silk Society reçoit sur Firebase un identifiant pseudonyme, les jours de visite, le support, la création du personnage, les cœurs, scènes et fins atteints, les dépenses de perles, simulations et avis. Ces lectures peuvent révéler vos goûts intimes. Aucun nom de personnage, texte de choix ou paiement réel.','To improve the game, the Silk Society team receives a pseudonymous ID, visit days, device type, character creation, hearts, scenes and endings reached, pearl spending, simulations and feedback on Firebase. Reading patterns may reveal intimate preferences. No name, choice text or real payment.')+'</p>'+
    '<p>'+T('Participation de 30 jours sur ce profil et cet appareil. Copie locale pour les envois hors ligne. Retrait dans Bêta privée, sans perdre la partie. Les données expirées sont retirées des statistiques et purgées manuellement par l’équipe.','30 days on this profile and device. Local copy for offline syncing. Withdraw under Private beta without losing your game. Expired data is excluded from reports and cleared manually by the team.')+'</p>'+
    field('ok',T('J’ai 18 ans ou plus et j’accepte explicitement cette collecte facultative.','I am 18+ and explicitly agree to this optional collection.'),'checkbox')+
    button('apply83',T('Devenir bêta-testeuse ou bêta-testeur','Apply to test'))+field('code',T('Code personnel si vous en avez un','Personal code if available'))+
    button('join',T('Rejoindre le test','Join beta'))+button('close',T('Continuer sans participer','Continue without joining'))
  }
  show(h+'<hr>'+button('admin',T('Tableau de bord · équipe','Team dashboard')))
 }
 async function join(){
  const code=q('code')?.value.trim().toLowerCase();
  if(local||study||!q('ok')?.checked||!codeOK(code)||unavailable)return toast(T('Vérifiez le code, le stockage et votre accord.','Check code, storage and consent.'));
  const current=slot,now=Date.now(),state=fresh(!!data.p,now);
  localStorage.setItem(store+'.check','1');localStorage.removeItem(store+'.check');
  const s=await session();if(slot!==current||!q('ok')?.checked)return;
  await s.db.collection('beta80').doc(code).update({owner:s.uid,since:s.ts(),at:s.ts(),seq:1,state:JSON.stringify(state),consent:'80.1'});
  removed=false;local={code,uid:s.uid,slot:current,s:state,until:now+ttl,sent:1,seq:1};
  cache();window.addEventListener?.('online',sync);
  modal.close();render(true);toast(T('Bienvenue dans la bêta','Welcome to the beta'))
 }
 function feedback(){
  if(local.s.notes.length>=12)return toast(T('Limite de 12 retours atteinte.','Limit of 12 reports reached.'));
  show('<label>'+T('Type de retour','Feedback type')+'<select id="b80type"><option>Bug</option><option>'+T('Avis','Feedback')+'</option></select></label>'+
   '<label>'+T('Votre retour, sans donnée personnelle. L’écran et la scène seront joints.','No personal information. Screen and scene included.')+'<textarea id="b80text" maxlength="300" rows="5"></textarea></label>'+button('send',T('Enregistrer mon retour','Save feedback')))
 }
 function survey(){
  show('<p>'+T('1 · Pas du tout → 5 · Tout à fait. Vous pouvez passer une question.','1 · Strongly disagree → 5 · Strongly agree. You can skip questions.')+'</p>'+questions().map((v,i)=>'<label>'+v+'<select id="b80a'+i+'"><option value="0">—</option>'+[1,2,3,4,5].map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+button('submit',T('Enregistrer mon bilan','Save responses')))
 }
 function aggregate(list,now){
  const today=Math.floor(now/day),trend=Array(7).fill(0),stats={},hearts={},scenes={},notes=[],responses=questions().map(()=>[]),packs80=packs.map(()=>[0,0]);
  const count=(key,yes)=>{stats[key]??=[0,0];stats[key][1]++;if(yes)stats[key][0]++};
  let spent=0,total=0;
  for(const s of list){
   if(!s||!Array.isArray(s.days)||!Number.isInteger(s.start)||!s.books||typeof s.books!=='object')continue;
   total++;const age=today-s.start;
   if(!s.existing)count('creation',s.profile);
   for(const i of [1,7])if(age>i)count('d'+i,s.days.includes(i));
   count('week',s.days.some(x=>Number.isInteger(x)&&age>=x&&age-x<7));
   count('today',s.days.includes(age));
   for(let i=0;i<7;i++)if(age>=i&&s.days.includes(age-i))trend[i]++;
   const seen=new Set();let done=0,read=0;
   for(const [key,b] of Object.entries(s.books)){
    if(!/^[A-Z][12]$/.test(key)||!b||!Array.isArray(b.seen))continue;
    const id=key[0];read++;if(b.done)done++;
    const h=hearts[id]??=[0,0,0];if(!seen.has(id))h[0]++;seen.add(id);
    if(key[1]==='2')h[1]++;if(b.done)h[2]++;
    for(const sc of new Set(b.seen)){
     if(typeof sc!=='string'||!/^\w{1,12}$/.test(sc))continue;
     const a=scenes[key+' · '+sc]??=[0,0];a[1]++;
     if(!b.done&&sc===b.last&&Number.isFinite(b.time)&&now-b.time>=day)a[0]++
    }
   }
   count('first',read>0);if(read)count('finish',!!s.books[s.first]?.done);count('more',read>=2);
   spent+=n(s.spent);let buyer=false;
   packs80.forEach((v,i)=>{v[0]+=n(s.opened?.[i]);v[1]+=n(s.confirmed?.[i]);buyer||=n(s.confirmed?.[i])>0});
   count('buyer',buyer);
   responses.forEach((v,i)=>{const a=n(s.answers?.[i]);if(a&&a<=5)v.push(a)});
   if(Array.isArray(s.notes))for(const m of s.notes.slice(-12))if(typeof m?.text==='string')notes.push(m)
  }
  return {total,stats,trend,today,spent,hearts,scenes,packs80,notes,responses}
 }
 function report(a){
  const pct=([x,y]=[])=>y?Math.round(100*x/y)+' % · '+x+'/'+y:'—';
  const table=(headers,body)=>'<div class="scroll80"><table><thead><tr>'+headers.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+body.map(r=>'<tr>'+r.map(c=>'<td>'+esc(String(c))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const labels=T({today:'Actives aujourd’hui',week:'Actives sur 7 jours',creation:'Personnage créé · nouvelles',first:'Une aventure commencée',finish:'Première aventure terminée · lectrices',more:'Deux aventures commencées',d1:'Retour J+1',d7:'Retour J+7',buyer:'Achat simulé confirmé'},
   {today:'Active today',week:'Active in 7 days',creation:'Character created · new',first:'Started a story',finish:'First story finished · readers',more:'Started two stories',d1:'Day 1 return',d7:'Day 7 return',buyer:'Confirmed simulation'});
  const top=(m)=>Object.entries(m).sort((a,b)=>b[1][0]-a[1][0]);
  const h=t=>'<h3>'+t+'</h3>';
  return '<p class="lead80">'+a.total+T(' participations · ',' participants · ')+a.spent+T(' perles dépensées',' pearls spent')+'</p>'+
   table(T(['Parcours','Taux · effectifs'],['Journey','Rate · counts']),Object.entries(labels).map(([k,v])=>[v,pct(a.stats[k])]))+
   '<p>'+T('Jours UTC depuis l’inscription à la bêta. J+1 et J+7 portent sur les journées révolues. Une aventure correspond à un épisode distinct ouvert pendant le test.','UTC days since joining. D1 and D7 include completed days only. Stories count distinct episodes opened during testing.')+'</p>'+
   h(T('Fréquentation · 7 jours UTC','Visits · 7 UTC days'))+
   table(T(['Jour','Participantes actives'],['Day','Active participants']),a.trend.map((v,i)=>[new Date((a.today-i)*day).toISOString().slice(0,10),v]))+
   h(T('Cœurs à prendre','Hearts'))+table(T(['Personnage','Lectrices','Ép. 2','Épisodes finis'],['Character','Readers','Ep. 2','Episodes finished']),top(a.hearts).map(([id,v])=>[label(id),...v]))+
   h(T('Dernières scènes sans progression depuis 24 h','No progress for 24 hours'))+
   '<p>'+T('Pauses possibles, rapportées aux lectrices de la scène.','Possible pauses among readers who reached the scene.')+'</p>'+
   table(T(['Cœur · épisode · scène','Pauses'],['Heart · episode · scene','Pauses']),top(a.scenes).filter(([,v])=>v[0]).map(([k,v])=>[label(k[0])+' '+k.slice(1),pct(v)]))+
   h(T('Achats fictifs · aucun débit','Simulations · no charge'))+
   table(T(['Perles','Prix','Ouvertures','Confirmations'],['Pearls','Price','Opens','Confirmations']),packs.map(([,v,c],i)=>[v,c+' €',...a.packs80[i]]))+
   h(T('Questionnaire','Survey'))+table(T(['Question','Notes 4 ou 5'],['Question','Rated 4 or 5']),questions().map((t,i)=>[t,pct([a.responses[i].filter(x=>x>=4).length,a.responses[i].length])]))+
   h(T('Retours et bugs','Reports')+' · '+a.notes.length)+a.notes.map(m=>'<article><b>'+esc(m.bug?'Bug':T('Avis','Feedback'))+' · '+esc(typeof m.where==='string'?m.where.slice(0,40):'')+'</b><p>'+esc(m.text.slice(0,300))+'</p></article>').join('')
 }
 function admin(){
  const app=window.firebase?.apps?.find(a=>a.name==='vault21'),user=app?.auth().currentUser;
  if(!user?.emailVerified||user.isAnonymous)throw Error('account');
  return {user,db:app.firestore().collection('beta80')}
 }
 async function board(newCode=''){
  const {user,db}=admin();rows=[];invites=[];
  const snap=await db.get({source:'server'});if(admin().user!==user)return;
  adminUser=user;let expired=0,invalid=0;
  snap.forEach(doc=>{
   const r=doc.data();
   if(Date.now()>=(r.since||r.created).toMillis()+(r.owner?ttl:14*day)){expired++;return}
   if(!r.owner){invites.push(doc.id);return}
   try{rows.push(JSON.parse(r.state))}catch{invalid++}
  });
  const a=aggregate(rows,Date.now());rows=[];
  show(button('queue83',T('Candidatures et modération','Applications and moderation'))+button('admin',T('Actualiser','Refresh'))+button('issue',T('Créer une invitation','Create invitation'))+
   '<details '+(newCode?'open':'')+'><summary>'+T('Codes disponibles · ','Available codes · ')+invites.length+'</summary><p>'+T('Un code par personne, valable 14 jours. Accueil → Bêta privée.','One code per person, valid for 14 days. Home → Private beta.')+'</p>'+
   invites.sort((a,b)=>Number(b===newCode)-Number(a===newCode)).map(c=>'<p><code>'+esc(c)+'</code> '+button('cancel:'+c,T('Révoquer','Revoke'))+'</p>').join('')+'</details>'+
   (expired?button('purge',T('Nettoyer les expirations · ','Clear expired · ')+expired):'')+
   (invalid?'<p>'+invalid+T(' entrées illisibles',' unreadable entries')+'</p>':'')+report(a),T('Observatoire de la bêta','Beta dashboard'))
 }
 async function request83(action,id,staff=false){
  if(!staff)await session();
  const user=staff?admin().user:firebase.auth().currentUser;
  const token=await user.getIdToken();
  const response=await fetch('https://europe-west1-silk-society.cloudfunctions.net/court81',{
   method:'POST',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(18000),
   headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:JSON.stringify({action,id,consent:action==='apply83'&&!!q('ok')?.checked})
  });
  if(!response.ok||staff&&admin().user!==user)throw Error('offline');
  return response.json()
 }
 async function applications83(k){
  if(local||study||unavailable)return;
  if(k==='apply83'&&!q('ok')?.checked)return toast(T('Confirmez votre âge et votre accord ci-dessous.','Confirm your age and consent below.'));
  const current=slot,field=q('code'),r=await request83(k);
  if(current!==slot||!field||field!==q('code')||!modal.open)return;
  if(r.status==='approved'&&codeOK(r.code)){
   field.value=r.code;
   q('status').textContent=T('Candidature acceptée. Vérifiez votre accord, puis appuyez sur Rejoindre le test.','Application approved. Confirm consent and tap Join beta.');
   return
  }
  q('status').textContent=({
   pending:T('Demande enregistrée. Revenez ici sur cet appareil et choisissez Voir ma demande.','Application received. Return here on this device and choose Check status.'),
   declined:T('Candidature refusée. Vous pouvez continuer à jouer.','Application declined. You can keep playing.'),
   expired:T('Invitation expirée. Demandez un nouveau code à l’équipe.','Invitation expired. Ask the team for a new code.'),
   used:T('Invitation déjà utilisée.','Invitation already used.'),
   none:T('Aucune candidature sur cet appareil.','No application on this device.')
  })[r.status]||'—'
 }
 async function queue83(){
  const {waiting,reports,holds}=await request83('queue83',null,true);
  const number=id=>'Nº '+esc(id.slice(-6));
  const decide=(k,r,l)=>button(k+':'+r.id,l);
  const date=r=>new Date(r.at).toLocaleString();
  const group=(title,list,draw)=>'<h3>'+title+' · '+list.length+'</h3>'+list.map(r=>'<article class="card83">'+draw(r)+'</article>').join('');
  show(button('queue83',T('Actualiser','Refresh'))+button('admin',T('Statistiques','Statistics'))+
   group(T('Signalements de la Cour','Court reports'),reports,r=>
    '<b>'+number(r.target)+'</b> · '+esc(({pressure:T('Pression','Pressure'),spam:T('Abus','Abuse')})[r.kind]||T('Autre','Other'))+
    '<p>'+date(r)+' · '+T('Par ','By ')+number(r.by)+'</p>'+
    (r.evidence?'<blockquote>'+Court81.content83(r.evidence)+'</blockquote>':'')+
    decide('review83',r,T('Examiner la suspension','Review suspension'))+decide('close83',r,T('Classer sans suite','Dismiss')))+
   group(T('Candidatures','Applications'),waiting,r=>number(r.id)+' · '+date(r)+
    decide('approve83',r,T('Accepter','Approve'))+decide('deny83',r,T('Décliner','Decline')))+
   group(T('Suspensions de la Cour','Court suspensions'),holds,r=>number(r.id)+' · '+date(r)+decide('resume83',r,T('Réactiver','Reinstate'))),
   T('Candidatures et modération','Applications and moderation'))
 }
 async function manage(k,code){
  const {user,db}=admin();if(user!==adminUser)return;
  if(k==='issue'){
   const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
   await db.doc(id).set({owner:'',created:firebase.firestore.FieldValue.serverTimestamp()});return board(id)
  }
  const clean=async doc=>doc.firestore.runTransaction(async tx=>{
   const r=(await tx.get(doc)).data();if(!r)return;
   if(k==='cancel'?!r.owner:Date.now()>=(r.since||r.created).toMillis()+(r.owner?ttl:14*day))tx.delete(doc)
  });
  if(k==='cancel'&&invites.includes(code))await clean(db.doc(code));
  if(k==='purge')for(const doc of (await db.get({source:'server'})).docs)await clean(doc.ref);
  return board()
 }
 async function handle(k,arg){
  if(busy)return;
  busy=true;
  try{
   if(k==='close')return modal.close();
   if(k==='menu')return menu();
   if(k==='admin')return await board();
   if(['apply83','status83'].includes(k))return await applications83(k);
   if(k==='review83')return show('<p>'+T('Suspendre les échanges de ce membre à la Cour jusqu’à réactivation ?','Suspend this member at Court until reinstatement?')+'</p>'+button('hold83:'+arg,T('Confirmer la suspension','Confirm suspension'))+button('queue83',T('Annuler','Cancel')));
   if(k==='queue83')return await queue83();
   if(['approve83','deny83','close83','hold83','resume83'].includes(k)){await request83(k,arg,true);return await queue83()}
   if(['issue','cancel','purge'].includes(k))return await manage(k,arg);
   if(k==='join')return await join();
   if(!local)return;
   if(k==='leave')return show('<p>'+T('Les données de test seront supprimées et le code invalidé. La partie reste intacte.','Test data and code will be deleted. Your game stays intact.')+'</p>'+button('delete',T('Confirmer le retrait','Confirm withdrawal'))+button('menu',T('Annuler','Cancel')));
   if(k==='delete'){
    removed=true;clearTimeout(timer);local.stopped=true;try{cache()}catch{}
    const s=await session();await s.db.collection('beta80').doc(local.code).delete();
    local=undefined;failed=false;localStorage.removeItem(store);modal.close();render(true);return toast(T('Données de test supprimées','Test data deleted'))
   }
   if(!active())return;
   if(k==='retry'){await sync();return menu()}
   if(k==='note')return feedback();
   if((k==='survey'||k==='submit')&&(local.s.answers.length||Object.values(local.s.books).filter(b=>b.done).length<2))return;
   if(k==='survey')return survey();
   if(k==='send'){
    const text=q('text')?.value.trim().slice(0,300);if(!text||local.s.notes.length>=12)return;
    const a=sceneNow(data);
    local.s.notes.push({text,bug:q('type').selectedIndex===0,where:a?a.key+' · '+a.scene:data.page})
   }else if(k==='submit'){
    const answers=questions().map((_,i)=>Number(q('a'+i).value));
    if(!answers.some(Boolean))return toast(T('Choisissez au moins une note','Choose at least one rating'));
    local.s.answers=answers
   }else return;
   changed();modal.close();render(true);toast(T('Merci · réponse enregistrée sur cet appareil','Thank you · saved on this device'));sync()
  }catch{
   if(k==='admin')return show('<p>'+T('Connectez-vous au coffre avec un compte administrateur vérifié. Vérifiez aussi votre connexion.','Sign in to the vault with a verified administrator account. Check your connection.')+'</p>'+small('vault:open',T('Mon compte','My account')));
   toast(k==='join'?T('Code refusé ou connexion impossible. Vérifiez que le code est valide et inutilisé.','Unable to join. Check your connection and unused code.'):T('Opération non confirmée. Vérifiez la connexion et réessayez.','Unconfirmed. Check connection and retry.'))
  }finally{busy=false}
 }
 return {debit,init,action,handle,bar,tick,button,menu,aggregate,report,fresh,record,money}
})();
