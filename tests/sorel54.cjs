// Exercise both packaged engines offline. No network, player account or real currency.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||'android/build/bundled';
const stub={addEventListener(){},showModal(){},close(){}};
const ctx=vm.createContext({document:{...stub,querySelector(){return stub}},localStorage:{getItem(){return null}},console,assert,crypto:require('crypto').webcrypto,...stub,SilkLanguage:{current:()=>'fr'},Shelf44:{source:id=>'assets/'+id+'.webp',patch:(r,s)=>s}});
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
const mk=()=>profile({name:'Sam',house:'Clairval',points:{cha:3,int:3},face:0});
const port='BACDADCBCADBCAB',sea='BACAABCBACABABABCA';
const route=(src,options)=>Object.assign([...src],options);
const hasHavana=p=>eligible52(p,2,'indocile'),hasCartagena=p=>eligible52(p,3,'indocile');
function book(p,key,choices,roll=-3){
 const start=p.coins,r=startRun(p,key);
 assert.equal(p.coins,start);aide34(r);
 for(let i=0;i<choices.length;i++){
  const sc=scene(r,p);
  assert.equal(+r.scene.slice(1),i);
  assert(sc.choices.some(q=>q.id===choices[i]&&available(r,q)),r.scene+choices[i]);
  choose(p,r,choices[i],()=>roll);
  if(r.draw){r.draw.revealed=true;settle(p,r,'accept')}
  assert(r.feedback,r.scene);
  if(!r.end)delete r.feedback
 }
 assert(r.end);assert.equal(r.end.end>=4,r.locks.includes(7));
 assert.equal(!!r.end.privateText,r.end.end>=3);
 if(key==='I'){assert.equal(r.won,r.end.caseWon);assert.equal(r.end.epilogue.includes('mariage'),r.won)}
 return r
}
function closeBook(p,r){
 delete r.feedback;delete r.private;remember54(p,r);historique35(p,r);
 assert(!pending28(r))
}
function admission(p){
 const before=p.coins;assert(before>=150);assert(buyPass52(p,'I'));assert(buyPass52(p,'I'));
 assert.equal(p.coins,before-150);assert(hasPass52(p,stories.I));assert(!hasPass52(p,stories.U))
}
function client(){
 const p=mk();pay(p,300,'Test');assert.throws(()=>startRun(p,'I'));assert(!buyPass52(p,'I'));
 assert(!prior54(p));assert(!hasHavana(p));assert.equal(p.coins,380);return p
}
const firsts=['D','C','E','A','B'],seconds=['C','E','D','B','A'];
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 const p=client();let r=book(p,'P',route(port,{14:firsts[a-1]}));assert.equal(r.end.end,a);assert(r.won);
 assert(!hasHavana(p));assert(!buyPass52(p,'I'));
 closeBook(p,r);assert(hasHavana(p));assert(!hasCartagena(p));assert(!eligible52(p,2));admission(p);
 const path=route(sea,{17:seconds[b-1]});
 const next=book(p,'I',path);assert.equal(next.prior54.ending,a);
 assert(next.won);assert.equal(next.end.end,b);assert(!hasCartagena(p));
 assert.equal(costume32(next,'I15',false),'I15soir');assert.equal(costume32(next,'I15',true),'I15');
 assert.equal(costume32(next,'I16',false),'I16soir');
 closeBook(p,next);assert(hasCartagena(p));assert(!eligible52(p,4,'indocile'));
 assert.equal(p.solved52.indocile[2].departure.ending,a);
 assert.equal(p.solved52.indocile[2].ending,b);
 const heart=a>=4||b>=4;assert.equal(!!p.earned.Pheart,heart);assert(!p.earned.Iheart);
 assert.equal(p.ledger.filter(v=>v[0]==='Cœur de Gabriel').length,heart?1:0);
 assert.equal(p.owned.filter(v=>v==='seaglass').length,heart?1:0);
 const save=Vault.decode(Vault.snapshot({...initial(),story:'I',p}));
 assert.equal(save.story,'I');assert.equal(save.p.runs.I.prior54.ending,a);
 assert.equal(save.p.archive.P[a].end,a);assert.equal(save.p.archive.I[b].end,b);
 assert(hasCartagena(save.p));const before=save.p.coins;
 const other=book(save.p,'I',path);closeBook(save.p,other);
 assert.equal(save.p.coins,before)
}
const p=client(),lost=book(p,'P',route(port,{11:'A',14:'A'}));
assert(!lost.won);closeBook(p,lost);assert(!hasHavana(p));assert(!buyPass52(p,'I'));
const won=book(p,'P',port);closeBook(p,won);admission(p);
const missed=book(p,'I',route(sea,{13:'A',17:'B'}));
assert.equal(missed.end.end,4);assert(!missed.won);closeBook(p,missed);assert(!hasCartagena(p));
const pals=book(p,'I',route(sea,{8:'B'}));assert.equal(pals.end.end,2);closeBook(p,pals);assert(hasCartagena(p));
assert.equal(costume32(pals,'I15',false),'I15');
const again=book(p,'I',route(sea,{17:'C'}));closeBook(p,again);
const before=book(p,'P',route(port,{14:'C'}));closeBook(p,before);
assert.equal(prior54(p).ending,2);assert.equal(again.prior54.ending,5);
assert(reprendre34(p,again,'I17'));assert.equal(again.prior54.ending,5);
choose(p,again,'A');assert.equal(again.end.end,4);closeBook(p,again);
const failure=book(p,'I',route(sea,{13:'A'}));closeBook(p,failure);
assert(hasCartagena(p));assert.equal(failure.prior54.ending,2);
assert.equal(p.solved52.indocile[2].ending,4);
const failedP=book(p,'P',route(port,{11:'A',14:'D'}));closeBook(p,failedP);assert.equal(prior54(p).ending,2);
pay(p,1500,'Test');
for(const key of ['LI',...Object.keys(conseils34.I).flatMap(k=>['C'+k,'R'+k])]){
 assert(notice35(p,key),key);assert(obtenir35(p,key));assert(!obtenir35(p,key));assert(notice35(p,key).owned);
}
// A pre-saga save: no explicit chapter marker. Never infer a love story from a win.
const old=client(),s=book(old,'P',route(port,{14:'C'}));delete s.edition54;
assert(!hasHavana(old));delete s.feedback;assert(hasHavana(old));assert.equal(prior54(old).ending,2);
startRun(old,'P');assert(hasHavana(old));admission(old);assert.equal(startRun(old,'I').prior54.ending,2);
const archive=client();archive.earned.Pwin=true;assert(!hasHavana(archive));
archive.archive.P={3:{end:3}};assert.equal(prior54(archive).ending,0);
admission(archive);assert(scene(startRun(archive,'I'),archive).body.includes('Sainte-Luce'));
assert(!eligible52(archive,7,'indocile')&&!eligible52(archive,1,'unknown'));
console.log('Sorel I & II · 25 pairs of endings, legacy progression, friendship, two separate series, retries, one heart, archives, unlocks and secrets OK')
})()
`,ctx)
