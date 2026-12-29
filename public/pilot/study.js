'use strict';
// Une tentative = un résultat. Le joueur accepte avant toute connexion distante.
// La sauvegarde du récit et les noms restent dans le navigateur.
window.SilkStudy=(()=>{
 if(window.SilkEnvironment&&!window.SilkEnvironment.study)return null;
 let invite=new URLSearchParams(location.hash.slice(1)).get('test');
 if(!/^[a-f0-9]{32}$/.test(invite||''))return null;
 const prefix='silk.trial.'+invite+'.', buffer=prefix+'out.';
 const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
 const pending=new Map();
 let sending=false,failed=false,then=Date.now(),memoryOnly=false;
 function save(id,row,acknowledged){
   if(row)pending.set(id,row);else pending.delete(id);
   try{
     if(row)localStorage.setItem(buffer+id,JSON.stringify(row));
     else {
       const old=JSON.parse(localStorage.getItem(buffer+id));
       if(old&&old.rev>acknowledged)pending.set(id,old);
       else localStorage.removeItem(buffer+id);
     }
   }catch{memoryOnly=true}
 }
 function status(){
   document.querySelectorAll('[data-sync]').forEach(node=>{
     const waiting=Array.from(pending.values()).some(x=>x.player===data.participant);
     node.classList.toggle('wait',waiting);
     node.textContent=!waiting?'Résultats transmis à la régie.':failed?'Envoi en attente. Revenez en ligne et réessayez.':memoryOnly?'Envoi en cours. Gardez cette page ouverte.':'Transmission des résultats en cours…';
   })
 }
 async function flush(){
   status();
   if(sending||!pending.size)return;
   sending=true;failed=false;
   try{
     const s=await window.SilkSession();
     for(const id of Array.from(pending.keys())){
       const row=pending.get(id);
       if(!row)continue;
       try{
         await s.db.collection('silkResults').doc(id).set({...row,invite,uid:s.uid,updated:s.ts()});
         if(pending.get(id)===row)save(id,null,row.rev);
       }catch(e){if(location.hostname==='127.0.0.1')console.error(e.message);failed=true}
     }
   }catch(e){if(location.hostname==='127.0.0.1')console.error(e.message);failed=true}
   finally{sending=false;status();if(!failed&&pending.size)setTimeout(flush,150)}
 }
 const sent=new Map();
 async function visit(d,pack=false){
   if(!d.studyChoice||!d.participant||document.hidden)return;
   const day=daily(),id=d.participant+'_'+day;
   if(pack)d.visitPacks={day,count:(d.visitPacks?.day===day?d.visitPacks.count:0)+1};
   const packs=d.visitPacks?.day===day?d.visitPacks.count:0;
   if(sent.get(id)>=packs)return;
   sent.set(id,packs);
   try{
    const s=await window.SilkSession();
    if(!d.studyChoice)return;
    await s.db.collection('visits21').doc(s.uid+'_'+id).set({uid:s.uid,invite,player:d.participant,day,packs,at:s.ts()})
   }catch{sent.delete(id)}
 }
 function init(){
   visit(data);
   window.addEventListener('online',()=>visit(data));
   try{
     for(let i=0;i<localStorage.length;i++){
       const k=localStorage.key(i);
       if(k?.startsWith(buffer)){
         const record=JSON.parse(localStorage.getItem(k));
         if(record)pending.set(k.slice(buffer.length),record);
       }
     }
   }catch{memoryOnly=true}
   flush();
   window.addEventListener('online',flush);
   // Temps de lecture visible, avec une limite de 90 secondes entre deux gestes.
   document.addEventListener('visibilitychange',()=>{
     tick(data);then=document.hidden?0:Date.now();
     if(!document.hidden){flush();visit(data)}
   });
   window.addEventListener('pageshow',()=>{then=Date.now();flush()});
 }
 function ask(d){
   if(d.studyChoice!==undefined)return false;
   pop('Participer au test ?','<p>Cette invitation est réservée aux adultes. Aidez le Ludificateur à améliorer les aventures.</p><p>Si vous acceptez, Firebase associe un identifiant aléatoire à vos choix de jeu, votre Maison, votre progression, vos tirages, vos dépenses fictives, votre temps actif et votre avis facultatif. La régie voit les dates de visite, les packs simulés et les parties interrompues.</p><p>Votre prénom et votre portrait ne sont pas transmis à la régie. Vous pouvez arrêter les envois dans les réglages. Le jeu reste identique si vous refusez.</p>'+main('join:yes','J’ai 18 ans ou plus · Participer')+small('join:no','J’ai 18 ans ou plus · Jouer sans transmettre')+back('close','Revenir'));
   return true;
 }
 function tick(d){
   const now=Date.now(),run=d.p?.runs[d.story];
   if(then&&d.studyChoice&&run?.report&&!run.end&&d.page==='read')run.report.ms+=Math.min(90000,Math.max(0,now-then));
   then=document.hidden?0:now;
 }
 function before(d,a,k){
   tick(d);visit(d);
   if(!d.studyChoice||!d.p)return;
   const r=d.p.runs[d.story];
   return {eligible:canMeetC(d.p),coins:d.p.coins,feedback:r?.feedback,attempt:r?.report?.id,choice:r?.draw?.q.id||k};
 }
 function record(d,r){
   const p=d.p,m=r.report;
   save(m.id,{
     rev:++m.rev,player:d.participant,story:r.id,house:p.house,scene:r.scene,
     steps:r.history.length,locks:r.locks.length,attraction:r.a,trust:r.c,
     win:r.won,end:r.end?.end||0,level:p.level,seconds:Math.min(2592000,Math.floor(m.ms/1000)),
     draws:m.draws,failures:m.failures,rerolls:m.rerolls,corrections:m.corrections,
     spent:m.spent,packs:m.packs,coins:p.coins,route:m.route.join(' '),
     rating:m.rating,replay:m.replay,...(m.first25?{first25:true}:{})
   });flush()
 }
 function after(d,a,k,b){
   if(a==='packYes'||a==='slot')visit(d,a==='packYes');
   if(!d.studyChoice||!d.p||!b||a==='slot'||a==='wipe')return;
   const r=d.p.runs[d.story];
   if(a==='start'){
     r.report={id:hex(16),rev:0,ms:0,draws:0,failures:0,rerolls:0,corrections:0,
       spent:d.unassignedSpent||0,packs:d.unassignedPacks||0,route:[],rating:0,replay:0};
     d.unassignedSpent=0;d.unassignedPacks=0;then=Date.now();
     record(d,r);return
   }
   const diff=Math.max(0,b.coins-d.p.coins);
   if(!r?.report||r.end&&b.feedback===r.feedback&&a!=='confirmSecret'){
     if(a==='buy')d.unassignedSpent=(d.unassignedSpent||0)+diff;
     if(a==='packYes')d.unassignedPacks=(d.unassignedPacks||0)+1;
     return
   }
   const m=r.report;
   if(m.id!==b.attempt)return;
   m.spent+=diff;
   if(a==='packYes')m.packs++;
   if(a==='reveal'&&r.draw){
     m.draws++;
     if(r.draw.total+r.draw.value<r.draw.q.dc)m.failures++;
   }
   if(a==='settle'&&k!=='accept'){
     if(k==='correct')m.corrections++;else m.rerolls++;
   }
   if(r.feedback&&!b.feedback){
     if(!b.eligible&&r.id!=='C'&&r.end?.end>=4)m.first25=true;
     const f=r.feedback;
     m.route.push(f.src+':'+b.choice+(f.test?f.ok?'+':'-':''));
   }
   if((r.feedback&&!b.feedback)||['packYes','buy','reveal','settle','confirmTip','confirmSecret','retryNow'].includes(a))record(d,r);
 }
 const indicator='<span class="sync" data-sync role="status"></span>';
 function settings(d){
   return d.studyChoice?'<h3>Test · '+esc(d.participant)+'</h3>'+indicator+small('sendNow','Vérifier l’envoi')+back('stopStudy','Arrêter les envois'):'<p>Partie sans transmission de résultats.</p>';
 }
 function feedback(d,r){
   if(!d.studyChoice||!r.report)return '';
   const m=r.report;
   const scores=(a,items,v)=>'<div class="scores">'+items.map((s,i)=>btn(a+':'+(i+1),s,i+1===v?'chosen':'',false,'aria-pressed="'+(i+1===v)+'"')).join('')+'</div>';
   return '<div class="box"><div class="kicker">Votre avis · facultatif</div><p>Cette aventure vous a plu ?</p>'+scores('rating',['1','2','3','4','5'],m.rating)+'<small>De 1, pas du tout, à 5, beaucoup.</small><p>Envie de rejouer ?</p>'+scores('replay',['Oui','Non'],m.replay)+indicator+back('sendNow','Vérifier l’envoi')+'</div>';
 }
 function handle(d,a,k){
   if(a==='join'){
     d.studyChoice=k==='yes';if(d.studyChoice)d.participant=hex(5);
     visit(d);d.page=d.p?'library':'houses';modal.close();persist();render();return true;
   }
   if(a==='sendNow'){flush();status();return true}
   if(a==='stopStudy'){
     pop('Arrêter la transmission ?','<p>Les résultats déjà transmis resteront disponibles pour la régie. Les prochaines décisions resteront sur cet appareil. Notez votre référence pour demander la suppression de vos résultats au responsable du test.</p><p>'+esc(d.participant)+'</p>'+main('stopConfirmed','Jouer sans transmettre')+back('close','Annuler'));return true;
   }
   if(a==='stopConfirmed'){
     d.studyChoice=false;
     for(const [id,item] of pending)if(item.player===d.participant)save(id,null,Infinity);
     persist();modal.close();render();return true;
   }
   if(a==='rating'||a==='replay'){
     const r=d.p.runs[d.story];
     if(d.studyChoice&&r?.end&&r.report){r.report[a]=Number(k);record(d,r);persist();render(true)}
     return true
   }
   return false;
 }
 return {init,status,ask,settings,handle,before,after,feedback,suffix:'.'+invite};
})();
