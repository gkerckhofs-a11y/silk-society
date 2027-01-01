// The first stories use their existing run IDs. Extra episodes live in the same profile.
const Books69=(()=>{
 const bilingual=id=>id==='H'||id==='O'||id==='D';
 const t=lang48, catalog={
 F:[book69F,'Le Brin de lilas','La treizième sonnette','Douze chambres, treize sonnettes. Qui a réservé une nuit à votre nom ?',18],
 V:[book69V,'Les Carnets de Valsay','Les fiancés de papier','La fiancée du lieutenant vous demande de lui présenter son futur mari.',19],
 L:[book69L,'Les Secrets de Leyla','L’Encre des trois ombrelles','Une lettre porte son parfum. Leyla jure ne jamais l’avoir écrite.',18],
 K:[book69K,'Les Deux Rives','L’Ombre du sultan','Nadir vous invite au théâtre. À votre arrivée, son ombre prend la parole.',18],
 D:[book69D,t('Les Heures du comte','The Count’s Hours'),t('La Treizième Heure','The Thirteenth Hour'),t('À minuit, Londres se fige. Dracula frappe à votre fenêtre. « Je vous dois une minute. »','At midnight London stands still. Dracula taps on your window. “I owe you a minute.”'),18],
 O:[book69O,t('Les Ombres de Venise','Shadows of Venice'),t('La Voix de la loge sept','The Voice in Box Seven'),t('À Corfou, la cantatrice s’effondre. Sa voix continue de chanter dans la loge d’Othello.','In Corfu the diva collapses. Her voice goes on singing in Othello’s box.'),18],
 H:[book69H,t('Les Hauts de Hurlevent','Wuthering Heights'),t('Le Lot n° 13','Lot No. 13'),t('Ce soir, on vend la première valse de Heathcliff. Il vous supplie de ne pas enchérir.','Heathcliff’s first waltz goes under the hammer tonight. He begs you not to bid.'),18],
 G:[book69G,'Les Nuits de Casanova','La Septième Nuit','Un livre raconte votre nuit avec Giacomo. Elle aura lieu demain.',18]
 };
 const language=id=>bilingual(id)?t('fr','en'):'fr';
 const extra=id=>Object.hasOwn(catalog,id);
 const spent=(p,id)=>!!(p?.runs?.[id]||p?.library69?.[id]===true||Object.keys(p?.archive?.[id]||{}).length);
 const midnight=id=>id==='K'||id==='G';
 const sequelPrice=id=>midnight(id)?180:150;
 const edition=id=>midnight(id)?'After Midnight · ':'';
 function price(p,id){
  if(!storyIds.includes(id)||id==='W'||spent(p,id)||p?.earned?.[id+'heart'])return 0;
  return Hearts72.cost(id)
 }
 function label(p,id){
  if(Salon52.paid(id))return Salon52.badge(p,id);
  if(spent(p,id))return t('Acquis','Owned');
  if(!storyIds.includes(id))return '';
  return price(p,id)?price51(price(p,id)):t('Acquis','Owned')
 }
 const last=(p,id)=>{
  let r=p.runs[id];
  if(r?.end&&!pending28(r))return r.end.end;
  return p.tomorrow69?.[id]||(!r&&Object.values(p.archive?.[id]||{}).find(e=>e?.end)?.end)||0
 };
 function keep(p,id){
  if(!extra(id))return;
  const n=last(p,id);if(n)(p.tomorrow69??={})[id]=n
 }
 function buy(p,id,second,expected){
  if(!p||p.coins!==expected||!Number.isSafeInteger(expected))return false;
  const cost=second?sequelPrice(id):price(p,id);
  if(!cost||expected<cost||(!second&&Hearts72.gate(p,id)))return false;
  if(second&&(!extra(id)||!last(p,id)||p.books69?.[id]))return false;
  pay(p,-cost,stories[id].short+' · '+(second?catalog[id][2]:stories[id].title));
  if(second)(p.books69??={})[id]=fresh(p,id);
  else (p.library69??={})[id]=true;
  return true
 }
 function fresh(p,id){
  const r={origin:last(p,id)||p.books69?.[id]?.origin,i:0,f:{},locks:[],step:0};
  // Keep the third letter as it was when this reading started.
  const reply=p.season?.mail?.D?.answers?.[2];
  if(id==='D'&&(reply===0||reply===1))r.f[reply===0?'rainLetter':'snowLetter']=true;
  return r
 }
 function ask(p,id,second){
  if(!p||second&&(!extra(id)||!last(p,id)))return;
  const balance=p.coins,cost=second?sequelPrice(id):price(p,id);
  if(!cost||second&&p.books69?.[id])return;
  const title=second?catalog[id][2]:stories[id].title;
  pop(title,art(second?id+'15':stories[id].portrait,title,'wide storyPic28')+
   '<div class="pass52" translate="no">'+(second?'<p lang="'+language(id)+'">'+catalog[id][3]+'</p><small>'+edition(id)+t('Épisode 2',bilingual(id)?'Episode 2':'Episode 2 · French text only')+'</small>':'')+
   '<h3>'+price51(cost)+'</h3><p>'+t('Solde actuel','Balance')+' · '+price51(balance)+'</p>'+
   '<p>'+t('Relectures offertes. Aucun paiement en euros.','Unlock on this profile, with free replays. No real payment.')+'</p>'+
   (balance>=cost?'<p>'+t('Après achat','Remaining')+' · '+price51(balance-cost)+'</p>'+main('buy69',t('Confirmer et lire','Confirm and read')+' · '+price51(cost)):
   '<p>'+t('Il vous manque ','You need another ')+price51(cost-balance)+'.</p>'+main('earn69',t('Gagner des perles','Earn pearls')))+back('close',t('Annuler','Cancel'))+'</div>');
  const b=modal.querySelector('[data-do="buy69"]');
  b?.addEventListener('click',e=>{
   e.stopPropagation();
   if(!modal.open||!modal.contains(b)||data.p!==p||!buy(p,id,second,balance))return;
   persist();if(data.p!==p)return;
   act((second?'read69:':'start:')+id)
  },{once:true})
 }
 function section(p,id){
  const [book,name,title,hint,count]=catalog[id],s=stories[id],r=p.books69?.[id],ready=!!last(p,id)||!!r;
  const row=(num,pic,caption,note,cta,action,off=false)=>btn(action,art(pic)+'<span class="copy52"><span class="tag52">'+t('Épisode ','Episode ')+num+'</span><strong>'+esc(caption)+'</strong><em>'+note+'</em></span><span class="go52">'+cta+'</span>','chapter52',off);
  return '<section class="serial52" data-saga="'+id+'" translate="no"><div class="heading53"><span class="tag52">'+s.short+'</span><h2>'+name+'</h2><p>'+hint+'</p></div>'+
   row(1,s.portrait,s.title,s.place+' · '+label(p,id),Hearts72.gate(p,id)?t('Voir les conditions','See requirements'):p.runs[id]?pending28(p.runs[id])?t('Reprendre','Continue'):t('Revoir la fin','Read ending'):t('Découvrir','Explore'),coverAction28(p,id))+
   (p.runs[id]?small('restart:'+id,t('Rejouer le premier épisode','Replay episode one')):'')+
   row(2,id+'15',title,edition(id)+(r?t('Acquis','Owned'):price51(sequelPrice(id)))+' · '+count+t(' scènes',bilingual(id)?' scenes':' scenes · French only'),r?r.end?t('Revoir','Review'):t('Reprendre','Continue'):ready?t('Débloquer','Unlock'):t('Finir le 1','Finish part 1'),'read69:'+id,!ready)+
   (r?small('reset69:'+id,t('Rejouer gratuitement','Free replay')):'')+
   '<div class="soon58"><span class="tag52">'+t('Épisode 3 · À venir','Episode 3 · Coming soon')+'</span>'+book.thirdTitle+
   (r?.end&&r.after?small('preview69:'+id,t('Lire l’extrait','Read preview')):'')+'</div></section>'
 }
 function shelf(p,list){
  const priority=k=>data.sagaFocus54===k?10:p.books69?.[k]&&!p.books69[k].end?8:extra(k)&&last(p,k)?7:['F','V','L'].includes(k)?5:0;
  return [...list].sort((a,b)=>priority(b)-priority(a)).map(k=>extra(k)?section(p,k):Salon52.card(p,true,k)).join('')
 }
 const upcoming={
  J:t(['Les Abricots de novembre','Julian a refusé six concerts à Vienne. Dans le journal, il explique que vous le lui avez interdit.'],['Apricots in November','Julian turned down six concerts in Vienna. He tells the papers you forbade him to go.']),
  S:t(['Le troisième salut','Esmeralda quitte la scène sous les bravos. Une seconde Esmeralda reste en piste. Elle porte votre bague.'],['The Third Bow','Esmeralda leaves the stage to thunderous applause. Another Esmeralda stays behind. She’s wearing your ring.']),
  C:t(['Quatre mesures de silence','Cécilia lève sa baguette. À la place de la première note, quelqu’un dans le noir prononce votre prénom.'],['Four Bars of Silence','Cecilia raises her baton. Instead of the first note, someone in the dark speaks your name.']),
  X:t(['Le spectateur invisible','Le marquis a loué la salle pour vous deux. Du fond de la loge condamnée, une voix réclame le second acte.'],['The Invisible Spectator','The marquis has booked the house for two. From the sealed box a voice demands the second act.']),
  Y:t(['Le dernier carillon','Lazare pose sur votre établi une montre encore tiède. « Elle s’arrêtera la prochaine fois que vous me mentirez. »'],['The Last Chime','Lazare sets a warm watch on your bench. “It will stop the next time you lie to me.”']),
  A:t(['Le portrait du lendemain','Adèle déplie le journal de demain. Votre dessin fait la une. Vous n’avez jamais vu la chambre où elle pose.'],['Tomorrow’s Portrait','Adèle unfolds tomorrow’s paper. Your drawing is on the front page. You’ve never seen the room where she’s posing.'])
 };
 function teaser(id){
  const story=upcoming[id];if(!story)return '';
  return '<aside class="teaser79" translate="no"><small>'+t('Épisode 2','Episode 2')+' · Coming soon</small><b>'+esc(story[0])+'</b><span>'+esc(story[1])+'</span></aside>'
 }
 function onward(p,id){
  if(!extra(id))return teaser(id);
  const row=catalog[id],r=p.books69?.[id];
  return '<aside class="next52" translate="no">'+art(id+'15',row[2],'wide')+'<span class="tag52">'+edition(id)+t('Épisode 2',bilingual(id)?'Episode 2':'Episode 2 · French only')+'</span><h3>'+row[2]+'</h3><p>'+row[3]+'</p>'+
   main('read69:'+id,r?t('Retrouver ma suite','Open my sequel'):t('Découvrir · ','Explore · ')+price51(sequelPrice(id)))+
   small('shelf:sagas:'+id,t('Tous les épisodes','All episodes'))+'</aside>'
 }
 const route=(id,r,cmd)=>'move69:'+id+':'+cmd+':'+r.step;
 function read(p,id){
  const r=p.books69?.[id];if(!r||!extra(id))return home(p);
  const [b,,name,,count]=catalog[id],doit=(c,x)=>btn(route(id,r,c),esc(x),'choice69');
  const end=r.end,scene=!end&&!r.reply&&b.chapter(r),loc=(fr,en)=>bilingual(id)?t(fr,en):fr;
  let img,title,body,options='',sub=loc('Épisode 2 · ','Episode 2 · ')+name;
  if(r.preview){img=b.cover;title=b.thirdTitle;body=b.teaser(r);sub=loc('Épisode 3 · À venir','Episode 3 · Coming soon');options=doit('back',loc('Retour à l’épilogue','Back to the epilogue'))}
  else if(end&&r.private&&!r.after&&!data.quiet){
   const [heading,start,choice,reply]=b.prive(r);
   img=id==='V'?[38,39,42][end-3]:r.suite?42:41;title=heading;body=r.suite?reply:start;sub='After Midnight';
   options=(!r.suite&&choice?doit('deeper',choice):'')+doit('after',loc('Lire l’épilogue','Read the epilogue'))
  }else if(end){
   img=b.cover-6+end;[title,body]=b.epilogue?b.epilogue(r):b.finales[end];sub=loc('Épilogue · ','Epilogue · ')+end+' / 5';
   options=b.letter(r)+(b.prive&&end>=3&&!data.quiet?doit('private',loc('En tête à tête · Scène privée','Alone together · Private scene')):'')+doit('preview',loc('Lire le début du troisième épisode','Read the opening of episode three'))+small('reset69:'+id,loc('Rejouer gratuitement','Replay for free'))
  }else if(r.reply){
   const prior=bilingual(id)?b.chapter({...r,i:r.i-1}):null;
   img=r.pic;title=prior?.title||r.title;body=(prior?.choices[r.lastChoice]?.text||r.reply)+(r.unlock?'\n\n✧ « '+b.secrets[r.unlock-1]+' »':'');options=doit('continue',loc('Continuer','Continue'))
  }else{
   img=scene.pic;title=scene.title;body=scene.body;sub+=' · '+(r.i+1)+' / '+count;
   options=scene.choices.map((c,i)=>doit(String(i),c.label)).join('')+(r.i===count-1?'<small>'+esc(b.rule)+'</small>':'')
  }
  return '<section class="read69" translate="no" lang="'+language(id)+'">'+small('shelf:sagas:'+id,loc('‹ Tous les épisodes','‹ All episodes'))+art(id+img,title)+'<div class="tag52">'+esc(sub)+'</div><h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>'+options+
   '<details><summary>'+loc('Confidences · ','Secrets · ')+r.locks.length+' / 7</summary>'+b.secrets.map((x,i)=>'<p>'+esc(r.locks.includes(i+1)?x:'◇ '+b.hint[i])+'</p>').join('')+'</details>'+small('library',loc('Marquer ma page et quitter','Bookmark and leave'))+'</section>'
 }
 function move(id,r,cmd,stamp){
  if(!r||!extra(id)||String(r.step)!==stamp)return false;
  const b=catalog[id][0];
  if(r.end){
   if(cmd==='private'&&r.end>=3&&b.prive&&!data.quiet){r.private=true;r.after=false;r.suite=false}
   else if(cmd==='deeper'&&r.private)r.suite=true;
   else if(cmd==='after'){r.after=true;r.private=false}
   else if(cmd==='preview')r.preview=true;
   else if(cmd==='back')r.preview=false;
   else return false
  }else if(r.reply){if(cmd!=='continue')return false;delete r.reply}
  else{
   const a=b.chapter(r),e=a.choices[+cmd];if(!e)return false;
   if(e.end){r.end=e.end;r.after=true}
   else{
    const reactions={K:{pals:35},L:{pals:36,read:32},F:{flirt:39,veil:40,pins:41,kiss:42}};
    r.reply=e.text;r.title=a.title;r.unlock=e.lock||0;
    r.pic=reactions[id]?.[e.key]||(e.key==='kiss'?(id==='V'?42:41):a.pic);
    if(bilingual(id)){r.lastChoice=+cmd;r.pic=(id==='D'&&e.key==='rest'?34:0)||({boots:40,under:38,cat:38,lion:40,tiny:38,glass:40,kiss:41})[e.key]||a.pic}
    if(e.key)r.f[e.key]=true;if(e.lock)r.locks.push(e.lock);r.i++
   }
  }
  r.step++;return true
 }
 return {teaser,extra,price,label,keep,ask,buy,section,shelf,catalog,sequelPrice,edition,onward,read,move,fresh,last}
})();
