'use strict';
window.Society=(()=>{
const args=new URLSearchParams(location.hash.slice(1)),ref=args.get('cour'),poll=args.get('avis');
const valid=s=>/^[\w-]{10,128}$/.test(s||'');
window.addEventListener('hashchange',()=>location.reload());
const local=window.localCourt||location.protocol==='file:'||location.hostname.endsWith('chatgpt.site');
const key='ss17-world';
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
let world=new Map(),tab='tree',busy=false,guest=null;
function nickname(x){return 'Nº '+x.id.slice(-5)+' de '+x.house}
function address(params){return location.href.split('#')[0]+'#'+new URLSearchParams(params)}
function dbLocal(){return JSON.parse(localStorage.getItem(key)||'{"members":{},"polls":{},"votes":{}}')}
function setLocal(v){localStorage.setItem(key,JSON.stringify(v))}
async function session(){return local?null:await window.SilkSession()}
async function getall(s){
 if(!s)return Object.values(dbLocal().members);
 const a=[];let page;
 do{
 let q=s.db.collection('court17').orderBy(firebase.firestore.FieldPath.documentId()).limit(200);
 if(page)q=q.startAfter(page);
 page=await q.get({source:'server'});a.push(...page.docs.map(d=>({...d.data(),id:d.id})));
 page=page.size===200?page.docs.at(-1):null;
 }while(page);return a;
}
async function sync(join=false){
 const p=data.p;if(!p||busy)return;busy=true;
 try{
 const s=await session(),id=s?s.uid:p.member||uid();
 if(s&&p.member&&p.member!==id)throw Error('session');
 let rows=await getall(s),old=rows.find(x=>x.id===id);
 if(old&&!p.member)throw Error('duplicate');
 let parent=old?.parent||'';
 if(!old&&join&&valid(data.sponsor)&&data.sponsor!==id&&rows.some(x=>x.id===data.sponsor))parent=data.sponsor;
 const done=Math.min(2,Object.values(p.archive).filter(x=>Object.keys(x).length).length);
 const started=old?.since?.toMillis?.()||old?.since||Date.now();
 const item={house:p.house,parent,done:Math.max(done,old?.done||0),back:!!old?.back||Date.now()-started>=2592000000,since:old?.since||(s?s.ts():started)};
 if(old&&old.house!==p.house)throw Error('duplicate');
 if(!old||old.done!==item.done||old.back!==item.back){
 if(s)await s.db.collection('court17').doc(id).set(item);
 else{let w=dbLocal();w.members[id]={...item,id};setLocal(w)}
 }
 if(p!==data.p)return;
 const combined=[...rows.filter(x=>x.id!==id),{...item,id}];
 const linked=window.Circles?window.Circles.links(combined,await window.Circles.roster(s)):combined;
 if(p!==data.p)return;world=tally(linked);
 const prev=p.influence||0;p.member=id;p.influence=world.get(id).score;
 persist();if(data.page==='court')render(true);
 if(p.influence>prev)toast('Influence +'+(p.influence-prev)+' · '+rank(p));
 }catch(e){toast(e.message==='duplicate'?'Un seul membre de la Cour par session Firebase.':'Cour indisponible. Réessayez en ligne.')}finally{busy=false}
}
function page(p){
 let head=title('Saison I · Londres','La Cour');
 if(!p.member)return '<section class="inner narrow">'+head+art(p.house,'','detail')+'<p>Faites entrer vos proches à la Cour. Votre premier titre exige 200 points d’influence.</p><p>'+(local?'Essai local entre les profils de ce navigateur.':'Sur invitation ou librement, la Cour utilise une connexion Firebase anonyme. Votre identifiant, Maison, parrain, date d’entrée, nombre de récits terminés et retour à 30 jours sont visibles par les participants. Un membre par navigateur.')+'</p>'+(valid(data.sponsor)?'<p>Votre lettre d’introduction sera prise en compte à l’entrée.</p>':'')+main('soc:join','Rejoindre la Cour')+back('library','Continuer en solo')+'</section>';
 let me=world.get(p.member),tier=courtRanks.indexOf(rank(p)),n=p.influence||0,next=thresholds[tier+1];
 let h=head+'<div class="identity">'+art(p.house)+'<div><b>'+rank(p)+' · '+n+' pts</b><p>'+esc(nickname({id:p.member,house:p.house}))+'</p></div></div>'+(next?'<p>Encore '+(next-n)+' points pour devenir '+courtRanks[tier+1]+'.</p><div class="meter"><div style="width:'+100*n/next+'%"></div></div>':'')+main('circle:open','Mon cercle privé · Salon et missives')+small('soc:letter','Écrire une lettre d’introduction')+(window.SilkStudy&&data.studyChoice?small('soc:pilot','Parrainer un testeur adulte'):'')+small('soc:refresh','Actualiser la Cour')+chips('soc',{tree:'Mon arbre',league:'Maisons',mail:'Conseils'},tab);
 if(tab==='tree'&&me){
 if(!me.kids.length)h+='<p>Chaque protégé qui termine sa première aventure vous rapporte 100 points.</p>';
 if(local)h+='<div class="box">Essai local · '+small('soc:demo','Prévisualiser un réseau fictif')+'</div>';
 for(const id of storyIds)if(p.earned[id+'heart'])h+=small('soc:heart:'+id,'Carte '+storyOwner(id));
 const branch=(x,d)=>d>3?'':x.kids.map(k=>'<details open><summary>'+esc(nickname(k))+' · '+courtRanks[k.tier]+'</summary>'+branch(k,d+1)+'</details>').join('');
 h+='<p>'+me.depth.join(' · ')+' protégés sur trois générations</p>'+ (branch(me,1)||'<p>Vos protégés apparaissent après leur première aventure terminée.</p>');
 }
 if(local&&me&&tab==='tree')h+=small('settings','Changer de profil pour tester');
 if(tab==='league'){
 const list=Object.keys(houses).map(k=>[k,[...world.values()].filter(x=>x.house===k).reduce((a,x)=>a+x.score,0)]).sort((a,b)=>b[1]-a[1]);
 h+=list.map(([k,v])=>'<div class="identity">'+art(k)+'<b>'+k+'</b><span>'+v+' pts</span></div>').join('');
 }
 if(tab==='mail')h+=(p.polls||[]).map((x,i)=>small('soc:show:'+i,esc(x.title))).join('')||'<p>Demandez conseil avant de choisir une réplique dans une aventure.</p>';
 h+='<details><summary>Comment gagner de l’influence ?</summary><p>Un protégé termine son premier récit, +100. Un second récit distinct, +25. Un retour à la Cour après 30 jours, +25. Les générations suivantes rapportent +30 puis +10. Votre protégé devient baron, +50, puis vicomte, +100.</p>'+courtRanks.map((s,i)=>'<p class="split">'+s+'<b>'+thresholds[i]+'</b></p>').join('')+'</details>';
 return '<section class="inner narrow">'+h+'</section>';
}
function link(text,url){
 return '<textarea readonly style="width:100%;height:90px" id="letterText">'+esc(text+' '+url)+'</textarea>'+small('soc:copy','Copier le message')+(local?'<p>Démo locale · Ouvrir comme…</p>'+[1,2,3].filter(i=>i!==slot).map(i=>small('soc:as:'+i,'Profil '+i)).join(''):'<a class="link" href="https://wa.me/?text='+encodeURIComponent(text+' '+url)+'" target="_blank" rel="noopener noreferrer">Partager sur WhatsApp</a>');
}
function letter(p,heart,style=0){
 const month=new Intl.DateTimeFormat(window.SilkLanguage?.locale()||'fr-BE',{month:'long',year:'numeric'}).format(new Date());
 const templates=['J’ai réservé une place à votre nom au prochain bal. Me ferez-vous l’honneur de venir ?', 'Minuit, sous la verrière. Venez sans escorte. Je vous présenterai à la personne dont toute la ville parle.', 'On vous dit capable de percer tous les secrets. J’ai parié sur vous. Ne me faites pas perdre.'];
 const s=heart?stories[heart]:null;
 const en=window.SilkLanguage?.current()==='en';
 const messages=['I’ve saved you a place at the next ball. Will you do me the honour of joining me?', 'Midnight under the glass roof. Come alone. I’ll introduce you to the talk of the town.', 'They say no secret is safe from you. I’ve wagered on you. Don’t let me lose.'];
 const msg=en?(s?'I’ve won the heart of '+window.SilkLanguage.text(s.name)+'. Your turn?':messages[style]):s?'J’ai conquis le cœur '+storyOwner(heart,true)+'. À votre tour ?':templates[style];
 const url=address({cour:p.member,...(heart?{heart}:{lettre:String(style),mois:month})});
 pop(s?'Un cœur conquis':'Lettre de '+month,(s?'':chips('socstyle',{0:'Le bal',1:'Minuit',2:'Le pari'},String(style)))+art(s?s.portrait:p.house,'',s?'wide':'detail')+'<p class="letter">'+msg+'</p><p>'+rank(p)+' · '+esc(nickname({house:p.house,id:p.member}))+'</p>'+link(msg+' — '+(en?window.SilkLanguage.text(rank(p))+' of ':rank(p)+' de ')+p.house+' · 18+',url)+(s?small('soc:png:'+heart,'Partager ou enregistrer la carte'):''));
}
async function png(p,k){
 const c=document.createElement('canvas');c.width=900;c.height=1200;
 const g=c.getContext('2d'),img=new Image();img.src='assets/'+stories[k].portrait+'.webp';await img.decode();
 g.fillStyle='#160f1a';g.fillRect(0,0,900,1200);const side=Math.min(img.width,img.height);g.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,40,40,820,820);
 g.textAlign='center';g.fillStyle='#ebcc97';g.strokeStyle=g.fillStyle;g.strokeRect(22,22,856,1156);
 for(const [t,y,size] of [['SILK SOCIETY',930,33],['Cœur conquis',997,34],[stories[k].name,1063,53],[rank(p)+' de '+p.house,1130,30]]){g.font=size+'px Silk,serif';g.fillText(window.SilkLanguage?.text(t)||t,450,y,810)}
 if(navigator.canShare&&typeof File!=='undefined'){
 const file=new File([await new Promise(ok=>c.toBlob(ok))],'Silk-Society.png',{type:'image/png'});
 if(navigator.canShare({files:[file]})){
 try{await navigator.share({files:[file],text:(window.SilkLanguage?.current()==='en'?'Your turn! ':'À votre tour ! ')+address({cour:p.member,heart:k})});return}catch(e){if(e.name==='AbortError')return}
 }}
 const a=document.createElement('a');a.download='Silk-Society-'+k+'.png';a.href=c.toDataURL();a.click()
}
async function advice(p,r){
 const sc=scene(r,p),choices=sc.choices.filter(q=>available(r,q)&&(!q.stat||odds(skill(p,r,q.stat,q).total,q.dc)>0)).slice(0,3);
 if(choices.length<2)return toast('Une seule action disponible.');
 const id=uid(),payload={owner:p.member,story:r.id,title:sc.title,body:sc.body.slice(-900),options:choices.map(x=>x.id+' · '+x.label)};
 const s=await session();
 if(s)await s.db.collection('advice17').doc(id).set(payload);
 else{let w=dbLocal();w.polls[id]=payload;setLocal(w)}
 (p.polls??=[]).unshift({id,title:sc.title});persist();await show(p,0)
}
async function show(p,i){
 const {id}=p.polls[i],s=await session(),w=s?null:dbLocal(),doc=s?.db.collection('advice17').doc(id);
 const info=s?(await doc.get()).data():w.polls[id],votes=s?(await doc.collection('votes').limit(100).get()).docs.map(x=>x.data().choice):Object.values(w.votes[id]||{});
 pop(info.title,info.options.map((x,j)=>'<p>'+esc(x)+' · <b>'+votes.filter(v=>v===j).length+' voix</b></p>').join('')+small('soc:show:'+i,'Actualiser les votes')+link('Quel choix feriez-vous à ma place ? · 18+',address({cour:p.member,avis:id})))
}
async function guestAction(action,n){
 if(action==='open'){
 const s=await session();guest=s?(await s.db.collection('advice17').doc(poll).get()).data():dbLocal().polls[poll];
 pop(guest.title,art(stories[guest.story].portrait,'','wide')+txt(guest.body)+guest.options.map((x,j)=>small('soc:vote:'+j,esc(x))).join(''));return
 }
 const s=await session();
 if(!s&&guest.owner===data.p?.member)return toast('Choisissez un autre profil pour voter.');if(s)await s.db.collection('advice17').doc(poll).collection('votes').doc(s.uid).set({choice:+n});
 else{let w=dbLocal();if(w.votes[poll]?.[slot]!=null)return toast('Vote déjà enregistré.');(w.votes[poll]??={})[slot]=+n;setLocal(w)}
 pop('Merci pour votre conseil','<p>Votre vote a été enregistré. La décision appartient à votre ami.</p>'+main('close','Découvrir Silk Society'))
}
async function handle(k,n){
 const p=data.p,r=p?.runs[data.story];
 if(k==='open'||k==='vote')return guestAction(k,n);
 if(k==='as'&&local){
 const url=document.querySelector('#letterText').value.split(' ').pop();
 localStorage.setItem('silk.selected',n);if(url===location.href)location.reload();else location.href=url;return
 }
 if(k==='pilot'&&p?.member&&window.SilkStudy&&data.studyChoice)return pop('Invitation au test privé','<p>Réservez ce lien aux personnes adultes invitées au test. Elles pourront refuser le suivi et choisir de rejoindre votre Cour.</p>'+link('Je vous invite au bal de Silk Society · 18+',address({cour:p.member,test:args.get('test')})));
 if(k==='copy'){const box=document.querySelector('#letterText');box.select();await navigator.clipboard.writeText(box.value);return toast('Message copié')}
 if(k==='demo'){
 const demo=tally(Array.from({length:13},(_,i)=>({id:i,parent:Math.floor((i-1)/3),done:1}))).get(0);
 pop('Exemple fictif · '+courtRanks[demo.tier],'<p>Trois protégés directs ont chacun introduit trois personnes. Voici votre arbre si tous ont terminé un récit.</p>'+demo.kids.map((x,i)=>'<details open><summary>'+['Camille','James','Adèle'][i]+' · Baron · 300 pts</summary><p>'+['Rose · Émile · Henry','Léon · Eva · Paul','Jane · Jules · Marie'][i]+'</p></details>').join('')+'<p>300 points directs + 270 indirects + 150 de promotions = '+demo.score+' points. Cet aperçu ne change pas votre profil.</p>');return
 }
 if(k==='join'||k==='refresh')return sync(true);
 if(k==='letter'||k==='heart')return letter(p,n);if(k==='style')return letter(p,null,+n);
 if(k==='png')return png(p,n);
 if(k==='ask')return advice(p,r);
 if(k==='show')return show(p,+n);
 if(k==='enter'){data.page='court';tab='tree';persist();render();if(p.member)await sync();return}
 tab=k;render(true)
}
function init(){
 if(valid(ref)&&!data.p?.member&&!data.sponsor){data.sponsor=ref;persist()}
 if(valid(poll))pop('Un conseil pour le bal','<p>Une personne sollicite votre avis sur une scène de romance. Un vote sans inscription, avec un identifiant anonyme.</p>'+main('soc:open','18 ans ou plus · Lire la scène')+back('close','Décliner'));
 else if(valid(ref))pop('Une place vous attend','<p class="letter">'+(stories[args.get('heart')]?.name||'La Cour de Londres')+' vous attend. Rejoignez la Cour après création pour accepter le parrainage.</p>'+main('close','Découvrir la saison'));
 if(data.p?.member)sync()
}
async function cup(p,q,points){
 const id=p.member,item={id,house:p.house,points},out={};
 if(local){
 let w=dbLocal();w.cups??={};w.cups[q]??={};w.cups[q][id]=item;setLocal(w);
 return {[q]:w.cups[q],[q-1]:w.cups[q-1]||{}}
 }
 const s=await session();if(id!==s.uid)throw Error('session');
 for(const k of [q,q-1]){
 const ref=s.db.collection('season18').doc(String(k)).collection('scores');
 if(k===q&&points)await ref.doc(id).set(item);
 out[k]={};let last;
 do{let query=ref.orderBy(firebase.firestore.FieldPath.documentId()).limit(200);
 if(last)query=query.startAfter(last);
 const rows=await query.get({source:'server'});rows.forEach(x=>out[k][x.id]=x.data());last=rows.size===200?rows.docs.at(-1):null}while(last)
 }
 return out
}
return {cup,page,init,sync,act:(a,k)=>handle(a,k).catch(()=>toast('Action indisponible ou vote déjà enregistré.'))};
})();
