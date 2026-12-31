// Exercise both packaged engines offline. No network, player account or real currency.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||'android/build/bundled';
const stub={addEventListener(){},showModal(){},close(){}};
const ctx=vm.createContext({document:{...stub,querySelector(){return stub}},localStorage:{getItem(){return null}},console,assert,crypto:require('crypto').webcrypto,...stub,SilkLanguage:{current:()=>process.argv[3]||'fr',locale:()=>process.argv[3]||'fr'},Shelf44:{source:id=>'assets/'+id+'.webp',patch:(r,s)=>s}});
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
const bombay='CADBCABDCAABCCA',lagoon='CBACBABCACBACBACBA';
const route=(src,options)=>Object.assign([...src],options);
const hasMaldives=p=>eligible52(p,2,'nautilus'),hasZanzibar=p=>eligible52(p,3,'nautilus');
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
 if(key==='Z'){assert.equal(r.won,r.end.caseWon);assert.equal(r.end.epilogue.includes('Zanzibar'),r.won)}
 return r
}
function closeBook(p,r){
 delete r.feedback;delete r.private;remember54(p,r);historique35(p,r);
 assert(!pending28(r))
}
function admission(p){
 const before=p.coins;assert(before>=150);assert(buyPass52(p,'Z'));assert(buyPass52(p,'Z'));
 assert.equal(p.coins,before-150);assert(hasPass52(p,stories.Z));assert(!hasPass52(p,stories.U));assert(!hasPass52(p,stories.I));assert(!hasPass52(p,stories.Q))
}
function client(){
 const p=mk();pay(p,300,'Test');assert.throws(()=>startRun(p,'Z'));assert(!buyPass52(p,'Z'));
 assert(!prior56(p));assert(!hasMaldives(p));assert.equal(p.coins,380);return p
}
const firsts=['C','E','D','B','A'],seconds=['C','E','D','B','A'];
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 const p=client();let r=book(p,'T',route(bombay,{14:firsts[a-1]}));assert.equal(r.end.end,a);assert(r.won);
 assert(!hasMaldives(p));assert(!buyPass52(p,'Z'));
 closeBook(p,r);assert(hasMaldives(p));assert(!hasZanzibar(p));assert(!eligible52(p,2));admission(p);
 const path=route(lagoon,{17:seconds[b-1]});
 const next=book(p,'Z',path);assert.equal(next.prior56.ending,a);
 assert(next.won);assert.equal(next.end.end,b);assert(!hasZanzibar(p));
 assert.equal(costume32(next,'Z15',false),'Z15soir');assert.equal(costume32(next,'Z15',true),'Z15');
 assert.equal(costume32(next,'Z16',false),'Z16soir');
 closeBook(p,next);assert(hasZanzibar(p));assert(!eligible52(p,4,'nautilus'));
 assert.equal(p.solved52.nautilus[2].departure.ending,a);
 assert.equal(p.solved52.nautilus[2].ending,b);
 const heart=a>=4||b>=4;assert.equal(!!p.earned.Theart,heart);assert(!p.earned.Zheart);
 assert.equal(p.ledger.filter(v=>v[0]==='Cœur de Nemo').length,heart?1:0);
 assert.equal(p.owned.filter(v=>v==='sextant').length,heart?1:0);
 const save=Vault.decode(Vault.snapshot({...initial(),story:'Z',p}));
 assert.equal(save.story,'Z');assert.equal(save.p.runs.Z.prior56.ending,a);
 assert.equal(save.p.archive.T[a].end,a);assert.equal(save.p.archive.Z[b].end,b);
 assert(hasZanzibar(save.p));const before=save.p.coins;
 const other=book(save.p,'Z',path);closeBook(save.p,other);
 assert.equal(save.p.coins,before)
}
const p=client(),lost=book(p,'T',route(bombay,{11:'A',14:'B'}));
assert(!lost.won);closeBook(p,lost);assert(!hasMaldives(p));assert(!buyPass52(p,'Z'));
const won=book(p,'T',bombay);closeBook(p,won);admission(p);
const missed=book(p,'Z',route(lagoon,{13:'A',17:'B'}));
assert.equal(missed.end.end,4);assert(!missed.won);closeBook(p,missed);assert(!hasZanzibar(p));
const pals=book(p,'Z',route(lagoon,{9:'A'}));assert.equal(pals.end.end,2);closeBook(p,pals);assert(hasZanzibar(p));
assert.equal(costume32(pals,'Z15',false),'Z15');
const again=book(p,'Z',route(lagoon,{17:'C'}));closeBook(p,again);
const before=book(p,'T',route(bombay,{14:'E'}));closeBook(p,before);
assert.equal(prior56(p).ending,2);assert.equal(again.prior56.ending,5);
assert(reprendre34(p,again,'Z17'));assert.equal(again.prior56.ending,5);
choose(p,again,'A');assert.equal(again.end.end,4);closeBook(p,again);
const failure=book(p,'Z',route(lagoon,{13:'A'}));closeBook(p,failure);
assert(hasZanzibar(p));assert.equal(failure.prior56.ending,2);
assert.equal(p.solved52.nautilus[2].ending,4);
const failedT=book(p,'T',route(bombay,{11:'A',14:'C'}));closeBook(p,failedT);assert.equal(prior56(p).ending,2);
pay(p,1500,'Test');
for(const key of ['LZ',...Object.keys(conseils34.Z).flatMap(k=>['C'+k,'R'+k])]){
 assert(notice35(p,key),key);assert(obtenir35(p,key));assert(!obtenir35(p,key));assert(notice35(p,key).owned);
}
// A pre-saga save: no explicit chapter marker. Never infer a love story from a win.
const old=client(),s=book(old,'T',route(bombay,{14:'E'}));delete s.edition56;
assert(!hasMaldives(old));delete s.feedback;assert(hasMaldives(old));assert.equal(prior56(old).ending,2);
startRun(old,'T');assert(hasMaldives(old));admission(old);assert.equal(startRun(old,'Z').prior56.ending,2);
const young=client(),letter=book(young,'T',bombay);closeBook(young,letter);
pay(young,149-young.coins,'Test');assert(!buyPass52(young,'Z'));assert.equal(young.coins,149);
pay(young,1,'Test');admission(young);
const wrong=book(young,'Z',route(lagoon,{10:'C',11:'C'}));assert(!wrong.won);
closeBook(young,wrong);assert(!hasZanzibar(young));
const fixed=book(young,'Z',route(lagoon,{11:'C'}));assert(fixed.won);closeBook(young,fixed);
const detour=book(young,'Z',route(lagoon,{10:'C',11:'B',13:'C'}),4);assert(detour.won);closeBook(young,detour);
assert.equal(young.solved52.nautilus[2].invitation,'sky');
assert(!hasPass52(young,stories.I));assert(!eligible52(young,2,'indocile'));assert(!eligible52(young,2,'orimara'));
const second=client(),ret=book(second,'T',bombay);closeBook(second,ret);admission(second);
const alternate=book(second,'Z',route(lagoon,{9:'B',16:'A',17:'B'}));
assert(alternate.end.end<3&&!alternate.end.privateText);
const secondWay=book(second,'Z',route(lagoon,{16:'A'}));
assert(secondWay.won&&secondWay.end.end===5);closeBook(second,secondWay);
const noEcho=book(second,'Z',route(lagoon,{8:'B'}));
assert(noEcho.won&&noEcho.end.end===4);closeBook(second,noEcho);
const archive=client();archive.earned.Twin=true;assert(!hasMaldives(archive));
archive.archive.T={3:{end:3}};assert.equal(prior56(archive).ending,0);
admission(archive);assert(scene(startRun(archive,'Z'),archive).body.includes('Bombay'));
assert(!eligible52(archive,7,'nautilus')&&!eligible52(archive,1,'unknown'));
// A prior confidence changes the reunion. Check the rendered reader and its three optical settings.
for (const shawl of [true,false]){
 const p=client(),v=book(p,'T',route(bombay,{10:shawl?'A':'B',14:'C'}));closeBook(p,v);admission(p);
 const r=startRun(p,'Z');assert.equal(r.prior56.shawl,shawl);data.p=p;data.story='Z';aide34(r);
 const screen=()=>{const html=storyView(p,r);assert(!html.includes('undefined'));return html};
 for(let i=0;i<18;i++){
  const h=screen();
  if(i===7){assert.equal((h.match(/name="lens56"/g)||[]).length,3);assert(h.includes(lang48('Le projecteur de Zahra','Zahra’s projector')))}
  if(i===14)assert.equal(scene(r,p).body.includes('vous m’avez dit'),shawl);
  choose(p,r,lagoon[i]);assert(!r.draw);screen();delete r.feedback
 }
 closeBook(p,r);const finale=screen();assert(finale.includes('Zsecret'));
 assert.equal(r.won,true);assert.equal(r.end.end,5)
}
console.log('Nemo I & II · 25 pairs of endings, legacy progression, friendship, four independent series, retries, one heart, archives, unlocks and secrets OK')
})()
`,ctx)
