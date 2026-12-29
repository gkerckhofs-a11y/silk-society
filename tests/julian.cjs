'use strict';
// node tests/julian.cjs [public/pilot] — moteur commun, parcours reproductibles et sauvegardes locales.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../public/pilot'));
const ctx=vm.createContext({});
for(const file of ['influence','game','julian'])vm.runInContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),ctx,{filename:file+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,stories,goods})',ctx);
assert.equal(g.stories.J.gift,'tuningkey');assert(g.goods.tuningkey);assert.equal(g.stories.J.difficulty,'4/5');
for(const asset of [...Array.from({length:15},(_,i)=>'J'+String(i).padStart(2,'0')),'Jtendre','tuningkey']){
 const image=fs.readFileSync(path.join(root,'assets',asset+'.webp'));
 assert.equal(image.toString('ascii',8,12),'WEBP',asset);
}
const gold='CBDABDCABCADBAE';
const change=(i,value)=>gold.slice(0,i)+value+gold.slice(i+1);
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:'Camille'});
const possible=(p,r,q)=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0);
const visits=new Set(),answers=new Set(),draws=new Set(),blocked=new Set();
let seed=389;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function play(p,route,mode='never',reload=false){
 let r=g.startRun(p,'J');
 for(let i=0;i<15;i++){
  const s=g.scene(r,p);visits.add(r.scene);
  assert.equal(s.art,'J'+String(i).padStart(2,'0'));
  assert.ok(s.title&&s.timeLabel&&s.body&&!/undefined|null|\[object |\b18\d\d\b|\$\{/.test(s.body+s.timeLabel));
  assert.equal(new Set(s.choices.map(o=>o.id)).size,s.choices.length);
  const a=s.choices.filter(q=>possible(p,r,q));assert.ok(a.some(q=>!q.stat),r.scene+' impasse');
  for(const unavailable of s.choices.filter(q=>!a.includes(q))){
   blocked.add(r.scene+unavailable.id);
   const before=JSON.stringify(p);
   g.choose(p,r,unavailable.id,()=>assert.fail('Tirage d’un choix verrouillé'));assert.equal(JSON.stringify(p),before);
  }
  const opt=route?a.find(x=>x.id===route[i]):a[Math.floor(rand()*a.length)];
  assert.ok(opt,i+' '+route+' parmi '+a.map(x=>x.id));
  if(mode==='never')assert(!opt.stat,'Tarot imposé en '+r.scene+' '+opt.id);
  const roll=()=>mode==='success'?4:mode==='fail'?-3:Math.floor(rand()*8)-3;
  answers.add(r.scene+opt.id);g.choose(p,r,opt.id,roll);
  if(r.draw){
   assert(r.draw.chance>0&&r.draw.chance<100);
   const name=r.scene+opt.id,ok=r.draw.total+r.draw.value>=opt.dc;
   draws.add(name+(ok?'✓':'×'));
   const state=JSON.stringify(r.draw);
   g.choose(p,r,opt.id,()=>assert.fail('Nouveau tirage intempestif'));
   assert.equal(JSON.stringify(r.draw),state);
   r.draw=JSON.parse(state);r.draw.revealed=true;g.settle(p,r,'accept');
   assert.equal(r.feedback.ok,ok);
  }
  assert(r.feedback?.text&&!/undefined|\[object |\$\{/.test(r.feedback.text),s.art+' '+opt.id);
  if(reload){
   const before=JSON.stringify(p);Object.assign(p,JSON.parse(before));r=p.runs.J;
   g.choose(p,r,opt.id,()=>assert.fail('Tirage répété au rechargement'));
   assert.equal(JSON.stringify(p),before);
  }
  delete r.feedback;
 }
 assert.equal(r.history.length,15);assert.ok(r.end?.end>0&&r.end.end<=5);
 assert.ok(r.end.endTitle&&r.end.epilogue);assert.equal(!!r.end.privateText,r.end.end>=3);
 assert.equal(r.locks.includes(7),r.end.end>=4);assert.equal(new Set(r.locks).size,r.locks.length);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.J[r.end.end]),JSON.stringify(r.end));
 if(r.end.end===5){
  assert(r.won&&r.locks.length===7);
  assert(r.flags.SIGN&&r.clues.some(x=>x.includes('Deux coups brefs')));
 }
 return r;
}
for(let h=0;h<6;h++){
 for(const [choice,end] of Object.entries({A:1,B:2,C:4,D:3,E:5})){
  const p=make(h),r=play(p,gold.slice(0,-1)+choice,'never',true);
  assert.equal(r.end.end,end);assert(r.won);
  assert.equal(g.canMeetC(p),end>=4);assert.equal(p.owned.includes('tuningkey'),end>=4);
  assert.equal(!!p.earned.Jheart,end>=4);
 }
 const p=make(h);play(p,gold);
 const earned=()=>JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);
 const first=earned();play(p,gold);assert.equal(earned(),first);
 const alternate=play(p,gold.slice(0,-1)+'B');
 assert.equal(alternate.end.end,2);assert(p.earned.Jheart&&p.owned.includes('tuningkey'));
 assert.equal(p.owned.filter(item=>item==='tuningkey').length,1);
 assert.deepEqual(Object.keys(p.archive.J),['2','5']);
}
for(let t=0;t<6;t++)assert.equal(play(make(0,t),gold).end.end,5);
// Même parcours, deux résultats de tarot pour le devis initial.
const strong=play(make(),change(0,'B'),'success',true),weak=play(make(),change(0,'B'),'fail',true);
assert.equal(strong.end.end,5);assert.equal(weak.end.end,4);
assert(strong.locks.includes(1)&&!weak.locks.includes(1));
// Sauver la représentation ne suffit pas à conquérir Julian, et inversement.
const silent=play(make(),change(11,'B'));assert(silent.won&&silent.end.end===2);
const official=play(make(),change(10,'C'));assert(official.won&&!official.flags.DUO&&official.end.end===4);
const lost=play(make(),change(10,'D'));assert(!lost.won&&lost.end.end===4);
const proof=play(make(),change(6,'A'));assert(!proof.flags.PROOF&&proof.flags.ORDER&&proof.won);
const neither=play(make(),change(6,'A').slice(0,8)+'A'+gold.slice(9));
assert(!neither.flags.PROOF&&!neither.flags.ORDER&&!neither.won);
// Le sceau de la marquise permet de déposer un gage et reste dans l’écrin.
const guest=make();guest.owned.push('sealring');
const borrowed=play(guest,change(8,'E'));
assert(borrowed.flags.ORDER&&borrowed.won&&guest.owned.includes('sealring'));
const hist=[0,0,0,0,0,0];
for(let i=0;i<1800;i++){
 const p=make(i%6,Math.floor(rand()*6)),r=play(p,null,'random');
 hist[r.end.end]++;
}
assert.equal(visits.size,15);assert.equal(answers.size,62);assert.equal(draws.size,26);assert(blocked.size>=3);
for(const key of draws)assert(draws.has(key.slice(0,-1)+(key.endsWith('✓')?'×':'✓')));
console.log('OK Julian · 15 scènes, 5 fins sans tirage, 6 Maisons, double signature, reprise et récompense unique.');
console.log('1 800 parcours aléatoires · choix',answers.size,'· épreuves gagnées et perdues',draws.size/2,'· commandes verrouillées',blocked.size,'· fins 1–5',hist.slice(1));
