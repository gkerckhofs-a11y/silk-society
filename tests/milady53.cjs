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
vm.runInContext(`
const mk=()=>profile({name:'Sam',house:'Clairval',points:{cha:3,int:3},face:0});
function buy(){
 const p=mk();assert.equal(p.coins,80);pay(p,-20,'test');assert(!buyPass52(p));assert.throws(()=>startRun(p,'W'));
 pay(p,20,'test');assert(buyPass52(p));assert(hasPass52(p));
 assert(!hasPass52(p,{series:'lys',episode:2}));assert.equal(p.coins,0);
 pay(p,160,'test');assert(buyPass52(p));assert.equal(p.coins,160);
 return p
}
function run(p,path,roll=-3){
 let r=startRun(p,'W');
 const seen=new Set();aide34(r);
 while(!r.end){
  assert(!seen.has(r.scene));seen.add(r.scene);
  const i=+r.scene.slice(1),key=r.scene,q=path[i];
  assert(scene(r,p).choices.some(x=>x.id===q));
  choose(p,r,q,()=>roll);
  if(r.draw){r.draw.revealed=true;settle(p,r,'accept')}
  assert(r.feedback,key);delete r.feedback
 }
 assert.equal(seen.size,18);
 assert.equal(r.locks.includes(7),r.end.end>=4);
 assert.equal(Boolean(r.end.privateText),r.end.end>=3);
 historique35(p,r);
 return r
}
const route='ABCBCABAACABDBABBA'.split('');
// W07 is a private wager. No purchased secret, skill roll or accessory needed.

const variations=(override={})=>Object.assign([...route],override);
const london='ABABABABABBAAABABA';
function openBall(p,contact,ending='A'){
 const paris=run(p,variations({17:ending}));
 assert(!buyPass52(p,'U'));assert.throws(()=>startRun(p,'U'));
 assert(crossing52.send(p,paris,contact));
 pay(p,300,'Test');const before=p.coins;
 assert(buyPass52(p,'U')&&buyPass52(p,'U'));
 assert.equal(p.coins,before-150);assert.equal(storyIds.length,22);
 assert(hasPass52(p,stories.U));return p
}
const route53=changes=>Object.assign([...london],changes);
function readBall(p,choices,roll=-3){
 const old=p.coins,r=startRun(p,'U');assert.equal(p.coins,old);
 aide34(r);
 for(let i=0;i<18;i++){
  const sc=scene(r,p);
  assert.equal(+r.scene.slice(1),i);
  if(i===1)assert.equal(sc.art,{rose:'U01r',athos:'U01',winter:'U01w'}[r.prior53.contact]);
  assert(sc.choices.some(x=>x.id===choices[i]),r.scene);
  choose(p,r,choices[i],()=>roll);
  if(r.draw){r.draw.revealed=true;settle(p,r,'accept')}
  assert(r.feedback,r.scene);delete r.feedback
 }
 assert(r.end);assert.equal(r.end.caseWon,r.won);
 assert.equal(!!r.end.privateText,r.end.end>=3);
 assert.equal(r.locks.includes(7),r.end.end>=4);
 assert.equal(r.end.epilogue.includes('entracte'),r.won);
 return r
}
for(const relay of ['athos','rose','winter']){
 for(const [key,n] of Object.entries({A:5,B:4,C:1,D:3,E:2})){
  const p=openBall(buy(),relay,key);
  const r=readBall(p,route53({17:key}));assert.equal(r.end.end,n);assert(r.won);
  assert(!eligible52(p,3));assert(pending28(r));remember53(p,r);
  assert(eligible52(p,3));assert(!pending28(r));assert(!eligible52(p,4));
  assert.equal(p.solved52.lys[2].jeanne,'truth');
  assert.equal(p.solved52.lys[2].paris.ending,n);
  assert.equal(p.solved52.lys[2].contact,relay);
  assert.equal(!!p.earned.Wheart,n>=4);assert(!p.earned.Uheart);
  assert.equal(p.ledger.filter(row=>row[0]==='Cœur de Milady').length,n>=4?1:0);
  assert.equal(p.owned.filter(v=>v==='Wlys').length,n>=4?1:0);
  const save=Vault.decode(Vault.snapshot({...initial(),story:'U',p}));
  assert.equal(save.story,'U');assert.equal(save.p.runs.U.prior53.contact,relay);
  assert.equal(save.p.archive.U[n].end,n);assert.equal(save.p.archive.W[n].end,n);
  assert(hasPass52(save.p,stories.U)&&eligible52(save.p,3));
  assert.equal(costume32(r,'U15',false),'U15soir');assert.equal(costume32(r,'U15',true),'U15');
  const balance=p.coins;
  const replay=readBall(p,route53({17:key}));remember53(p,replay);
  assert.equal(balance,p.coins)
 }
}
const p=openBall(buy(),'rose','E');
const miss=readBall(p,route53({7:'A',12:'C',13:'A',14:'A'}));
remember53(p,miss);assert(!miss.won);assert(!eligible52(p,3));assert.equal(miss.end.end,2);assert.equal(p.continuity52.lys.jeanne,'sea');
const alt=readBall(p,route53({7:'C',12:'B'}));remember53(p,alt);
assert.equal(alt.end.end,4);assert.equal(p.solved52.lys[2].jeanne,'silence');
assert(p.earned.Wheart&&eligible52(p,3));assert(!p.earned.Uheart);
const failed=readBall(p,route53({12:'C',13:'A'}));remember53(p,failed);
assert(!failed.won&&eligible52(p,3));assert.equal(p.solved52.lys[2].jeanne,'silence');
const again=readBall(p,route53({17:'C'}));remember53(p,again);
const other=run(p,route);assert(crossing52.send(p,other,'winter'));
assert.equal(again.prior53.contact,'rose');
assert(reprendre34(p,again,'U17'));assert.equal(again.prior53.contact,'rose');
choose(p,again,'A');assert.equal(again.end.end,4);assert(!again.closed53);
assert.equal(startRun(p,'U').prior53.contact,'winter');
pay(p,2000,'Test');
for(const key of ['LU',...Object.keys(conseils34.U).flatMap(k=>['C'+k,'R'+k])]){
 assert(notice35(p,key),key);assert(obtenir35(p,key));assert(!obtenir35(p,key))
}
console.log('Milady II · 3 London routes, 5 endings, choice of confidence, one heart, independent saves, unlock and replay, 7 permanent secrets OK')
`,ctx);
