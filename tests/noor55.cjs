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
const london='BCADBADCBADCABC',island='BCABACABCBACABABCA';
const route=(src,options)=>Object.assign([...src],options);
const hasMadeira=p=>eligible52(p,2,'orimara'),hasLisbon=p=>eligible52(p,3,'orimara');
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
 if(key==='Q'){assert.equal(r.won,r.end.caseWon);assert.equal(r.end.epilogue.includes('minuit'),r.won)}
 return r
}
function closeBook(p,r){
 delete r.feedback;delete r.private;remember54(p,r);historique35(p,r);
 assert(!pending28(r))
}
function admission(p){
 const before=p.coins;assert(before>=120);assert(buyPass52(p,'Q'));assert(buyPass52(p,'Q'));
 assert.equal(p.coins,before-120);assert(hasPass52(p,stories.Q));assert(!hasPass52(p,stories.U));assert(!hasPass52(p,stories.I))
}
function client(){
 const p=mk();pay(p,300,'Test');assert.throws(()=>startRun(p,'Q'));assert(!buyPass52(p,'Q'));
 assert(!prior55(p));assert(!hasMadeira(p));assert.equal(p.coins,400);return p
}
const firsts=['E','B','A','D','C'],seconds=['C','E','D','B','A'];
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 const p=client();let r=book(p,'N',route(london,{14:firsts[a-1]}));assert.equal(r.end.end,a);assert(r.won);
 assert(!hasMadeira(p));assert(!buyPass52(p,'Q'));
 closeBook(p,r);assert(hasMadeira(p));assert(!hasLisbon(p));assert(!eligible52(p,2));admission(p);
 const path=route(island,{17:seconds[b-1]});
 const next=book(p,'Q',path);assert.equal(next.prior55.ending,a);
 assert(next.won);assert.equal(next.end.end,b);assert(!hasLisbon(p));
 assert.equal(costume32(next,'Q15',false),'Q15soir');assert.equal(costume32(next,'Q15',true),'Q15');
 assert.equal(costume32(next,'Q16',false),'Q16soir');
 closeBook(p,next);assert(hasLisbon(p));assert(!eligible52(p,4,'orimara'));
 assert.equal(p.solved52.orimara[2].departure.ending,a);
 assert.equal(p.solved52.orimara[2].ending,b);
 const heart=a>=4||b>=4;assert.equal(!!p.earned.Nheart,heart);assert(!p.earned.Qheart);
 assert.equal(p.ledger.filter(v=>v[0]==='Cœur de Noor').length,heart?1:0);
 assert.equal(p.owned.filter(v=>v==='pocketcompass').length,heart?1:0);
 const save=Vault.decode(Vault.snapshot({...initial(),story:'Q',p}));
 assert.equal(save.story,'Q');assert.equal(save.p.runs.Q.prior55.ending,a);
 assert.equal(save.p.archive.N[a].end,a);assert.equal(save.p.archive.Q[b].end,b);
 assert(hasLisbon(save.p));const before=save.p.coins;
 const other=book(save.p,'Q',path);closeBook(save.p,other);
 assert.equal(save.p.coins,before)
}
const p=client(),lost=book(p,'N',route(london,{12:'B',14:'D'}));
assert(!lost.won);closeBook(p,lost);assert(!hasMadeira(p));assert(!buyPass52(p,'Q'));
const won=book(p,'N',london);closeBook(p,won);admission(p);
const missed=book(p,'Q',route(island,{13:'A',17:'B'}));
assert.equal(missed.end.end,4);assert(!missed.won);closeBook(p,missed);assert(!hasLisbon(p));
const pals=book(p,'Q',route(island,{7:'A'}));assert.equal(pals.end.end,2);closeBook(p,pals);assert(hasLisbon(p));
assert.equal(costume32(pals,'Q15',false),'Q15');
const again=book(p,'Q',route(island,{17:'C'}));closeBook(p,again);
const before=book(p,'N',route(london,{14:'B'}));closeBook(p,before);
assert.equal(prior55(p).ending,2);assert.equal(again.prior55.ending,5);
assert(reprendre34(p,again,'Q17'));assert.equal(again.prior55.ending,5);
choose(p,again,'A');assert.equal(again.end.end,4);closeBook(p,again);
const failure=book(p,'Q',route(island,{13:'A'}));closeBook(p,failure);
assert(hasLisbon(p));assert.equal(failure.prior55.ending,2);
assert.equal(p.solved52.orimara[2].ending,4);
const failedN=book(p,'N',route(london,{12:'B',14:'E'}));closeBook(p,failedN);assert.equal(prior55(p).ending,2);
pay(p,1500,'Test');
for(const key of ['LQ',...Object.keys(conseils34.Q).flatMap(k=>['C'+k,'R'+k])]){
 assert(notice35(p,key),key);assert(obtenir35(p,key));assert(!obtenir35(p,key));assert(notice35(p,key).owned);
}
// A pre-saga save: no explicit chapter marker. Never infer a love story from a win.
const old=client(),s=book(old,'N',route(london,{14:'B'}));delete s.edition55;
assert(!hasMadeira(old));delete s.feedback;assert(hasMadeira(old));assert.equal(prior55(old).ending,2);
startRun(old,'N');assert(hasMadeira(old));admission(old);assert.equal(startRun(old,'Q').prior55.ending,2);
const young=client(),letter=book(young,'N',london);closeBook(young,letter);
pay(young,119-young.coins,'Test');assert(!buyPass52(young,'Q'));assert.equal(young.coins,119);
pay(young,1,'Test');admission(young);
const wrong=book(young,'Q',route(island,{10:'B',11:'A'}));assert(!wrong.won);
closeBook(young,wrong);assert(!hasLisbon(young));
const fixed=book(young,'Q',route(island,{10:'B'}));assert(fixed.won);closeBook(young,fixed);
const detour=book(young,'Q',route(island,{12:'B',13:'C'}),4);assert(detour.won);closeBook(young,detour);
assert.equal(young.solved52.orimara[2].address,'jasmine');
assert(!hasPass52(young,stories.I));assert(!eligible52(young,2,'indocile'));
const lettered=client(),letteredN=book(lettered,'N',london);closeBook(lettered,letteredN);admission(lettered);
const alternate=book(lettered,'Q',route(island,{7:'C',16:'A',17:'B'}));
assert(alternate.end.end<3&&!alternate.end.privateText);
const secondWay=book(lettered,'Q',route(island,{15:'A',16:'A'}));
assert(secondWay.won&&secondWay.end.end===5);closeBook(lettered,secondWay);
const noMap=book(lettered,'Q',route(island,{8:'A'}));
assert(noMap.won&&noMap.end.end===4);closeBook(lettered,noMap);
const archive=client();archive.earned.Nwin=true;assert(!hasMadeira(archive));
archive.archive.N={3:{end:3}};assert.equal(prior55(archive).ending,0);
admission(archive);assert(scene(startRun(archive,'Q'),archive).body.includes('Orimara'));
assert(!eligible52(archive,7,'orimara')&&!eligible52(archive,1,'unknown'));
console.log('Noor I & II · 25 pairs of endings, legacy progression, friendship, three independent series, retries, one heart, archives, unlocks and secrets OK')
})()
`,ctx)
