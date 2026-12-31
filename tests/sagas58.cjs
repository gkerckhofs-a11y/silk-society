// Exercise both packaged engines offline. No network, player account or real currency.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||'android/build/bundled';
const stub={addEventListener(){},showModal(){},close(){}};
const ctx=vm.createContext({document:{...stub,querySelector(){return stub}},localStorage:{getItem(){return null}},console,assert,crypto:require('crypto').webcrypto,...stub,SilkLanguage:{current:()=>process.argv[3]||'fr',locale:()=>process.argv[3]||'fr'},Shelf44:{serial:id=>false,source:id=>'assets/'+id+'.webp',patch:(r,s)=>s}});
ctx.window=ctx;
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
for(const [,f] of read('index.html').matchAll(/src="(.*?)"/g)){
 const file=f.split('?')[0];
 if(file==='eleanor.js')ctx.on=true;
 if(ctx.on||file.startsWith('en42-'))vm.runInContext(read(file),ctx);
 if(file==='game.js')break
}
vm.runInContext(read('cloud.js'),ctx);
vm.runInContext(read('ui.js').split('\nrestoreJournal38();')[0],ctx);
vm.runInContext(`(()=>{

const lang=lang48('fr','en');
const mk=()=>profile({name:'Sam',house:'Bellamy',points:{cha:3,int:3},face:0});
const configs=[
 ['M','7','montecristo',57,'ACABBACBABBBAE','ABCDE','BAACBCACBABACBABCA'],
 ['R','8','merteuil',58,'BDCACDABCADCADB','CDAEB','BCABACBACBACBBACBA'],
 ['E','9','minuit',59,'EAAABAAAAAAAAE','ADBCE','BCABCABCBACBABCABA'],
 ['B','6','blackwood',60,'BACABDCBBBBB','AADCB','ACBBCABCBACBACBCAA']
];
const ending=(s,last)=>s.slice(0,-1)+last;
const swap=(s,at,c)=>s.slice(0,at)+c+s.slice(at+1);
const status=lang48('Épisode 3 · À venir','Episode 3 · Coming soon');
function readBook(p,id,path,roll=id==='E'?3:-3){
 const start=p.coins,r=startRun(p,id);
 assert.equal(p.coins,start);aide34(r);data.p=p;data.story=id;
 for(const l of path){
  assert(!r.end);
  const sc=scene(r,p),choice=sc.choices.find(q=>q.id===l);
  assert(choice&&available(r,choice),id+' '+r.scene+' '+l);
  assert(sc.title&&sc.body&&(sc.art||id==='E'||id==='B'));
  assert(!storyView(p,r).includes('undefined'),r.scene);
  choose(p,r,l,()=>roll);
  if(r.draw){r.draw.revealed=true;settle(p,r,'accept')}
  assert(r.feedback);assert(!storyView(p,r).includes('undefined'));
  if(!r.end)delete r.feedback
 }
 assert(r.end);return r
}
function done(p,r){
 delete r.feedback;delete r.private;remember54(p,r);historique35(p,r);
 assert(!pending28(r))
}
assert.equal(storyIds.length,22);
assert.equal(Salon52.sequels.length,8);
assert.equal(new Set(Salon52.sequels).size,8);
assert.equal(Object.keys(stories).length,30);
assert.equal(Object.values(stories).filter(s=>s.episode===3).length,0);
for(const id of Salon52.sequels){
 assert(!opening58(id));assert(!opening58(id,{episode:1,exposed:true}));
 assert(!opening58(id,{episode:2,exposed:false}));
 const variants=new Set();
 for(let n=1;n<=5;n++){
  const h=opening58(id,{episode:2,ending:n,exposed:true});
  assert(h.includes(status));assert(h.includes('<summary>'));assert(!h.includes('data-do='));
  assert(h.includes(departures58[id].art));assert(!h.includes('undefined'));
  assert(!h.includes('150'));assert(!h.includes('<button'));variants.add(h)
 }
 assert.equal(variants.size,5,id)
}
assert(!opening58('__proto__',{episode:2,exposed:true}));
for(const [first,id,series,v,route,last,sequence] of configs){
 const create=()=>{const p=mk();pay(p,350,'Test');
   assert(!eligible52(p,2,series));assert(!eligible52(p,3,series));
   assert.throws(()=>startRun(p,id));assert(!buyPass52(p,id));
   assert.equal(Salon52.heart(id),first);assert.equal(Salon52.heart(first),first);
   assert.equal(stories[id].gift,stories[first].gift);
   assert(!storyIds.includes(id));return p};
 const beforePass=p=>{let bal=p.coins;p.coins=149;assert(!buyPass52(p,id));assert.equal(p.coins,149);
  p.coins=bal;assert(buyPass52(p,id));assert(buyPass52(p,id));assert.equal(p.coins,bal-150)};
 for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
  const p=create(),one=readBook(p,first,first==='B'&&a===1?'BACABDBBAAABA':ending(route,last[a-1]));
  assert(one.won);assert.equal(one.end.end,a);assert(!eligible52(p,2,series));assert(!buyPass52(p,id));
  done(p,one);assert(eligible52(p,2,series));assert(!eligible52(p,3,series));beforePass(p);
  assert(!buyPass52(p,id==='7'?'8':'7'));
  const two=readBook(p,id,ending(sequence,'CEDBA'[b-1]));assert.equal(two['prior'+v].ending,a);
  assert(two.won);assert.equal(two.end.end,b);assert.equal(two.end.caseWon,true);assert(!eligible52(p,3,series));
  assert.equal(!!two.end.privateText,b>=3);assert.equal(two.locks.includes(7),b>=4);
  assert.equal(costume32(two,id+'15',true),id+'15');assert.equal(costume32(two,id+'15',false),id+'15soir');
  assert(!Salon52.onward(p,true,id,two.end).includes('opening58'));
  done(p,two);assert(eligible52(p,3,series));assert(!eligible52(p,4,series));
  const result=storyView(p,two);assert(result.includes('opening58'));assert(result.includes(status));
  if(id==='6'){
   const parcel=result.indexOf('6secret.webp'),station=result.indexOf('6flight.webp');
   assert(parcel>0&&station>parcel&&result.indexOf('6suite.webp')>station);
   assert.equal(result.split('6secret.webp').length,2);
  }
  const out=Salon52.onward(p,true,id,two.end);
  assert(out.includes('opening58')&&out.includes(status)&&!out.includes('offerPass52'));
  const record=p.solved52[series][2];assert.equal(record.ending,b);assert.equal(record.departure.ending,a);
  const save=Vault.decode(Vault.snapshot({...initial(),story:id,p}));assert.equal(save.story,id);assert(hasPass52(save.p,stories[id]));
  assert.equal(save.p.runs[id]['prior'+v].ending,a);assert.equal(save.p.archive[id][b].end,b);assert.equal(save.p.archive[first][a].end,a);
  assert.equal(!!save.p.earned[first+'heart'],a>=4||b>=4);assert(!save.p.earned[id+'heart']);
  assert.equal(save.p.owned.filter(item=>item===stories[id].gift).length,a>=4||b>=4?1:0);
  assert.equal(save.p.ledger.filter(v=>v[0].startsWith('Cœur ')).length,a>=4||b>=4?1:0);
  const bal=save.p.coins;assert(buyPass52(save.p,id));startRun(save.p,id);assert.equal(save.p.coins,bal)
 }
 const p=create(),one=readBook(p,first,route);done(p,one);beforePass(p);
 const loss=readBook(p,id,swap(sequence,13,'A'));assert(!loss.won);done(p,loss);
 assert(!eligible52(p,3,series));assert(!Salon52.onward(p,false,id).includes('opening58'));
 const ally=readBook(p,id,swap(sequence,['9','6'].includes(id)?8:9,id==='7'?'B':'A'));assert.equal(ally.end.end,2);assert(ally.won);done(p,ally);
 assert(eligible52(p,3,series));assert.equal(costume32(ally,id+'15',false),id+'15');
 pay(p,1700,'Test');assert.equal(Object.keys(conseils34[id]).length,7);
 for(const key of ['L'+id,...Object.keys(conseils34[id]).flatMap(k=>['C'+k,'R'+k])]){
  assert(notice35(p,key),key);assert(obtenir35(p,key));assert(!obtenir35(p,key));assert(notice35(p,key).owned);
 }
 const failed=readBook(p,id,swap(swap(sequence,['9','6'].includes(id)?8:9,id==='7'?'B':'A'),13,'A'));done(p,failed);assert(!failed.won);
 assert(eligible52(p,3,series));assert(!Salon52.onward(p,false,id).includes('opening58'));
 assert(Salon52.card(p,true,first).includes(status));
 const old=create(),legacy=readBook(old,first,ending(route,last[1]));
 delete legacy['edition'+v];assert(!eligible52(old,2,series));delete legacy.feedback;
 assert(eligible52(old,2,series));startRun(old,first);assert(eligible52(old,2,series));beforePass(old);
 assert.equal(startRun(old,id)['prior'+v].ending,2);
 if(first==='B'){
  assert.equal(prior60(old).known,false);assert.equal(prior60(old).gesture,true);
  const former=create();former.archive.B={5:{end:5}};
  assert.equal(prior60(former).ending,5);assert.equal(prior60(former).known,undefined);
  const archiveOnly=create();archiveOnly.archive.B={4:{end:4}};
  assert(!prior60(archiveOnly));archiveOnly.earned.Bwin=true;
  assert.equal(prior60(archiveOnly).ending,0);
  // A missed rescue at the sale can still be resolved at the quay.
  const quay=create(),miss=readBook(quay,'B','BACABDBBABBBB');
  assert(!miss.won);done(quay,miss);assert(!eligible52(quay,2,series));assert(!buyPass52(quay,'6'));
  const late=readBook(quay,'B','BACABDBBAABBB');assert(late.won);
  done(quay,late);assert(prior60(quay).late);assert(!prior60(quay).agreement);
  beforePass(quay);const saved=startRun(quay,'6');assert(saved.prior60.late);
  // The register from Eleanor and evidence collected at the auction affect different lines.
  quay.owned.push('register');
  const revoked=readBook(quay,'B','BACABBCCBBBB');done(quay,revoked);
  const prev=prior60(quay);assert(prev.quay&&prev.known&&prev.agreement&&prev.torn&&!prev.late);
  assert(!saved.prior60.quay&&!saved.prior60.known&&saved.prior60.late);
  const vault=Vault.decode(Vault.snapshot({...initial(),story:'6',p:quay}));
  assert.equal(vault.p.runs['6'].prior60.known,false);
  assert.equal(startRun(vault.p,'6').prior60.known,true);
  const stopped=readBook(quay,'B','BACABDCBBBD');done(quay,stopped);assert.equal(stopped.end.end,2);
  assert(!press60({scene:'609'}));assert(!press60({scene:'611'}));
  assert.equal((press60({scene:'610'}).match(/type="radio"/g)||[]).length,2);
  // The challenge can expose the double even after choosing the wrong box.
  const other=swap(sequence,10,'A'),challenge=swap(other,13,'B');
  const thief=readBook(quay,'6',other);assert(!thief.won);done(quay,thief);
  const low=readBook(quay,'6',challenge,-3);assert(!low.won);done(quay,low);
  const high=readBook(quay,'6',challenge,4);assert(high.won);done(quay,high);
  assert(eligible52(quay,3,series));assert(!eligible52(quay,4,series));
 }
 if(first==='E'){
  assert.equal(legacy.flags.SAUVE,true);
  assert.equal(prior59(old).saved,true);
  assert.equal(prior59(old).drawing,true);
  assert.equal(prior59(old).kiss,true);
  const oldStar=mk();oldStar.archive.E={5:{end:5}};
  assert.equal(prior59(oldStar).ending,5);
  assert.equal(prior59(oldStar).saved,true);
  const oldFriend=mk();oldFriend.archive.E={2:{end:2}};
  assert(!prior59(oldFriend));oldFriend.earned.Ewin=true;
  assert.equal(prior59(oldFriend).ending,0);
  const failedLondon=create(),debt=readBook(failedLondon,'E','EAAABAAAABDTAC',-3);
  assert(!debt.won);assert(debt.flags.DETTE);done(failedLondon,debt);
  assert(!prior59(failedLondon));assert(!buyPass52(failedLondon,'9'));
  const twoLives=create();done(twoLives,readBook(twoLives,'E',route));beforePass(twoLives);
  const abroad=startRun(twoLives,'9');
  assert.equal(abroad.prior59.ending,5);
  done(twoLives,readBook(twoLives,'E',ending(route,'D')));
  assert.equal(prior59(twoLives).ending,2);assert.equal(abroad.prior59.ending,5);
  assert.equal(startRun(twoLives,'9').prior59.ending,2);
  // A short pin or a swapped bird cannot open the drawer. An audacious challenge
  // is a real second route even after choosing the wrong bird.
  const unready=swap(sequence,11,'A'),tricked=swap(sequence,10,'A');
  for(const path of [unready,tricked]){
   const x=create();done(x,readBook(x,'E',route));beforePass(x);
   const mishap=readBook(x,'9',path);
   assert(!mishap.won);done(x,mishap);
   assert(!eligible52(x,3,'minuit'));assert(!Salon52.onward(x,false,'9').includes('opening58'));
   const dare=swap(path,13,'C'),miss=readBook(x,'9',dare,-3);
   assert(!miss.won);done(x,miss);assert(!eligible52(x,3,'minuit'));
   const recovered=readBook(x,'9',dare,4);
   assert(recovered.won);done(x,recovered);assert(eligible52(x,3,'minuit'))
  }
  const westward=swap(swap(sequence,6,'A'),16,'A');
  const west=readBook(twoLives,'9',westward);
  assert(west.flags.WEST&&west.flags.KEPT);assert.equal(west.end.end,5);done(twoLives,west);
  const mistake=readBook(twoLives,'9',swap(westward,16,'B'));
  assert(mistake.flags.MISSED);assert(mistake.end.end<5);done(twoLives,mistake);
  assert(!loupe59({scene:'909'}));assert(!loupe59({scene:'911'}));
  assert.equal((loupe59({scene:'910'}).match(/type="radio"/g)||[]).length,3);
 }
 if(first==='R'){
  const betrayed=create(),bad=readBook(betrayed,'R',swap(route,11,'A'));done(betrayed,bad);assert(bad.won);
  beforePass(betrayed);assert.equal(startRun(betrayed,'8').prior58.sold,true);
 }
}
console.log(lang,'Edmond / Merteuil / Eleanor / Arthur · 100 pairs, legacy saves, friendship, paid once, all confidences, eight read-only openings OK');
})()
`,ctx)
