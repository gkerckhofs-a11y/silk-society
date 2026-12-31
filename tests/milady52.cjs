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
for(const [last,n] of Object.entries({A:5,B:4,C:1,D:3,E:2})){
 for(const relay of ['athos','rose','winter']){
  const p=buy(),r=run(p,variations({17:last}));
  assert.equal(r.end.end,n);assert(r.won);assert(r.end.caseWon);assert(!eligible52(p,2));
  assert.equal(p.owned.includes('Wlys'),n>=4);
  const balance=p.coins;
  assert(crossing52.panel(r.end).includes('relay52:rose'));
  assert(!crossing52.send(p,r,'unknown'));assert(crossing52.send(p,r,relay));
  assert(!crossing52.send(p,r,'athos'));assert.equal(balance,p.coins);assert(eligible52(p,2));assert(!eligible52(p,3));
  const save=Vault.decode(Vault.snapshot({...initial(),story:'W',p})).p;
  assert.equal(save.continuity52.lys.contact,relay);assert.equal(save.archive.W[n].contact,relay);
  assert(crossing52.panel(save.runs.W.end).includes('Wchannel.webp'));
  assert(pending28(save.runs.W)===false);startRun(save,'W');assert.equal(save.coins,balance);
  assert.equal(save.continuity52.lys.contact,relay);
 }
}
let p=buy(),r=run(p,variations({3:'A',14:'B'}));
assert.equal(r.end.end,4);assert(!r.won);assert.equal(r.history.at(-6).src,'W06');
const after=p.coins;run(p,variations({3:'A',14:'B'}));assert.equal(p.coins,after);
p=buy();r=run(p,variations({8:'B'}));assert.equal(r.end.end,2);assert(!retour34(p,r));
assert.equal(costume32(r,'W15',false),'W15');assert(!r.locks.includes(5));
p=buy();r=run(p,variations({17:'C'}));const point=retour34(p,r);assert(point);
assert(reprendre34(p,r,point.source));assert.equal(r.scene,'W17');choose(p,r,'A');
assert.equal(r.end.end,4);assert(r.aid34.used);
p=buy();r=run(p,route);
assert.equal(costume32(r,'W15',true),'W15');
assert.equal(costume32(r,'W15',false),'W15soir');
assert.equal(r.locks.length,7);
pay(p,500,'test');
for(const key of ['LW',...Object.keys(conseils34.W).flatMap(k=>['C'+k,'R'+k])]){
 const deal=notice35(p,key);assert(deal,key);assert(obtenir35(p,key));assert(!obtenir35(p,key));
 assert(notice35(p,key).owned);
}
startRun(p,'W');assert(notice35(p,'CW13').owned&&notice35(p,'RW13').owned&&notice35(p,'LW').owned);
// Simulate registering each future release. Unpublished and locked titles cannot spend.
p=buy();const untouched=p.coins;assert(!buyPass52(p,'Q'));assert.equal(untouched,p.coins);
stories.Q={...episode52,episode:2};
r=run(p,variations({14:'B'}));assert.equal(r.end.end,4);assert(!r.won);
assert(crossing52.send(p,r,'winter'));assert(!eligible52(p,2));assert(!buyPass52(p,'Q'));
assert.throws(()=>startRun(p,'Q'));assert(crossing52.panel(r.end,false,p).includes('restart:W'));
r=run(p,variations({17:'C'}));assert.equal(r.end.end,1);assert(r.won);
assert(!eligible52(p,2));assert(crossing52.send(p,r,'athos'));assert(eligible52(p,2));
r=run(p,variations({14:'B'}));assert(!r.won);assert(crossing52.send(p,r,'rose'));
assert(eligible52(p,2));assert.equal(p.solved52.lys[1].contact,'athos');
pay(p,1500,'test');
for(let n=2;n<=10;n++){
 stories.Q={...episode53,episode:n};
 const before=p.coins;
 assert(eligible52(p,n));assert(!hasPass52(p,stories.Q));
 assert(buyPass52(p,'Q'));assert(buyPass52(p,'Q'));assert.equal(p.coins,before-150);
 assert(!eligible52(p,n+1));p.solved52.lys[n]={exposed:true}
}
delete stories.Q;assert(!eligible52(p,11));assert(!eligible52(p,0));
console.log('Milady · five endings, two orders, three London contacts, restore, retry, no duplicate charge, seven secrets and private letter OK')
`,ctx);
