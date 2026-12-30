'use strict';
// The existing Court record remains authoritative. Never write a second parent.
window.Referral47=(()=>{
 const t=(fr,en)=>SilkLanguage.current()==='en'?en:fr;
 const clean=s=>String(s||'').replace(/[\s-]/g,'').toUpperCase();
 const display=s=>s.slice(0,5)+'-'+s.slice(5);
 const cache=new Map();
 function code(id){
  if(!cache.has(id))cache.set(id,crypto.subtle.digest('SHA-256',new TextEncoder().encode('silk-court-v1:'+id))
    .then(buf=>display([...new Uint8Array(buf,0,5)].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase())));
  return cache.get(id)
 }
 function field(){
  return '<div class="ref47" translate="no"><label for="ref47">'+t('Code de parrainage (facultatif)','Invitation code (optional)')+
   '</label><input id="ref47" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="ABCDE-12345" value="'+esc(data.code47||'')+'">'+
   '<small>'+t('Modifiable jusqu’à votre entrée à la Cour. Laissez vide pour entrer sans parrain.','You can edit this until you join the Court. Leave blank to join without a sponsor.')+'</small></div>'
 }
 document.addEventListener('input',e=>{
  if(e.target.id!=='ref47'||data.p?.member)return;
  data.code47=e.target.value;persist()
 });
 async function resolve(rows,id,raw){
  const wanted=clean(raw);
  if(!wanted)return '';
  if(!/^[A-F0-9]{10}$/.test(wanted)||clean(await code(id))===wanted)return null;
  const matches=(await Promise.all(rows.map(async x=>clean(await code(x.id))===wanted?x.id:null))).filter(Boolean);
  return matches.length===1?matches[0]:null
 }
 function panel(p){
  const a=data.alert47;
  const notification=a?.member===p.member?'<div role="status">'+
    (a.count?'<p>'+t('Nouveaux protégés à la Cour','New protégés at Court')+' · '+a.count+'</p>':'')+
    (a.gain?'<p>Influence +'+a.gain+'</p>':'')+small('soc:seen47',t('Marquer comme lu','Mark as read'))+'</div>':'';
  return '<section class="box ref47" translate="no">'+notification+'<strong>'+t('Mon code de parrainage','My invitation code')+'</strong>'+
   '<output id="myCode47" dir="ltr">…</output>'+small('soc:copy47',t('Copier mon code','Copy my code'))+
   '<a id="wa47" class="link">'+t('Inviter sur WhatsApp','Invite via WhatsApp')+'</a>'+
   '<small>'+t('Le code se saisit avant de rejoindre la Cour. Vous gagnez 100 points à la première aventure terminée par votre protégé. Actualisez la Cour pour voir les nouvelles entrées et les gains.','Enter the code before joining the Court. Earn 100 points when your protégé finishes their first adventure. Refresh the Court to see new arrivals and rewards.')+'</small></section>'
 }
 async function paint(p){
  if(!p?.member)return;
  const el=document.getElementById('myCode47');
  if(!el)return;
  const link=document.getElementById('wa47'),value=await code(p.member);
  el.textContent=value;
  link.href='https://wa.me/?text='+encodeURIComponent(invitation(value))
 }
 function notice(id,rows,gain,joining){
  const children=rows.filter(x=>x.parent===id).map(x=>x.id);
  const known=data.seen47?.member===id?new Set(data.seen47.children):null;
  const count=known?children.filter(k=>!known.has(k)).length:0;
  data.seen47={member:id,children};
  if(joining||(!count&&!gain))return;
  const old=data.alert47?.member===id?data.alert47:{count:0,gain:0};
  data.alert47={member:id,count:old.count+count,gain:old.gain+gain};
  toast([count?t('Nouveaux protégés','New protégés')+' +'+count:'',gain?'Influence +'+gain:''].filter(Boolean).join(' · '))
 }
 function invitation(value){
  return t('Rejoignez-moi à la Cour de Silk Society (18+). Test Android réservé aux comptes autorisés. Ouvrez ce lien dans Chrome avec votre compte Google Play, puis entrez mon code avant de rejoindre la Cour.','Join me at the Court of Silk Society (18+). Android test for approved accounts only. Open this link in Chrome with your Google Play account, then enter my code before joining the Court.')+
   '\n'+value+'\nhttps://play.google.com/apps/internaltest/4700603173371163011'
 }
 async function action(k,p){
  if(!p?.member)return;
  if(k==='seen47'){delete data.alert47;persist();render(true);return}
  const value=await code(p.member);
  if(data.p!==p)return;
  if(k==='copy47'){
   try{await navigator.clipboard.writeText(value);toast(t('Code copié','Code copied'));return}
   catch{pop(t('Mon code','My code'),'<input readonly value="'+value+'">');return}
  }

 }
 return {field,resolve,paint,panel,notice,action,code,invitation,t}
})();
