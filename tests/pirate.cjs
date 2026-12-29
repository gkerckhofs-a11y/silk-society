'use strict';
// node tests/pirate.cjs [public/pilot] — moteur commun, parcours reproductibles et sauvegardes locales.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../public/pilot'));
const ctx=vm.createContext({});
for(const file of ['influence','game','pirate'])vm.runInContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),ctx,{filename:file+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,stories,goods})',ctx);
assert.equal(g.stories.P.gift,'seaglass');assert(g.goods.seaglass);assert.equal(g.stories.P.difficulty,'2/5');
if(!process.argv.includes('--skip-art'))for(const asset of [...Array.from({length:15},(_,i)=>'P'+String(i).padStart(2,'0')),'Ptendre','seaglass']){
 const image=fs.readFileSync(path.join(root,'assets',asset+'.webp'));
 assert.equal(image.toString('ascii',8,12),'WEBP',asset);
}
const gold='BACDADCBCADBCAB';
const change=(i,value)=>gold.slice(0,i)+value+gold.slice(i+1);
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:'Camille'});
const possible=(p,r,q)=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0);
const visits=new Set(),answers=new Set(),draws=new Set(),blocked=new Set();
let seed=389;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function play(p,route,mode='never',reload=false){
 let r=g.startRun(p,'P');
 for(let i=0;i<15;i++){
  const s=g.scene(r,p);visits.add(r.scene);
  assert.equal(s.art,'P'+String(i).padStart(2,'0'));
  assert.equal(!!r.flags.FREE,i>4,'Libération automatique à quai');
  if(i<14)assert(!r.end);
  if(i===14&&(r.flags.STOP||r.flags.WAIT||r.flags.WALK))assert(!s.choices.some(q=>q.id==='E'));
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
   const before=JSON.stringify(p);Object.assign(p,JSON.parse(before));r=p.runs.P;
   g.choose(p,r,opt.id,()=>assert.fail('Tirage répété au rechargement'));
   assert.equal(JSON.stringify(p),before);
  }
  delete r.feedback;
 }
 assert.equal(r.history.length,15);assert.ok(r.end?.end>0&&r.end.end<=5);
 assert.ok(r.end.endTitle&&r.end.epilogue);assert.equal(!!r.end.privateText,r.end.end>=3);
 assert.equal(r.locks.includes(7),r.end.end>=4);assert.equal(new Set(r.locks).size,r.locks.length);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.P[r.end.end]),JSON.stringify(r.end));
 if(r.flags.STOP||r.flags.WAIT||r.flags.WALK)assert(r.end.end<=2&&!r.end.privateText);
 if(r.end.end>=3)assert(r.flags.AGAIN||r.flags.KISS);
 if(r.end.end===5){
  assert(r.won&&r.locks.length===7);
  assert(r.flags.BLUE&&r.flags.LESSON&&r.flags.AGAIN&&r.flags.PAINT&&r.flags.OPEN&&r.flags.FLOWERS);
 }
 return r;
}
for(let h=0;h<6;h++){
 for(const [choice,end] of Object.entries({A:4,B:5,C:2,D:1,E:3})){
  const p=make(h),r=play(p,gold.slice(0,-1)+choice,'never',true);
  assert.equal(r.end.end,end);assert(r.won);
  assert.equal(g.canMeetC(p),end>=4);assert.equal(p.owned.includes('seaglass'),end>=4);
  assert.equal(!!p.earned.Pheart,end>=4);
 }
 const p=make(h);play(p,gold);
 const earned=()=>JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);
 const first=earned();play(p,gold);assert.equal(earned(),first);
 const alternate=play(p,gold.slice(0,-1)+'C');
 assert.equal(alternate.end.end,2);assert(p.earned.Pheart&&p.owned.includes('seaglass'));
 assert.equal(p.owned.filter(item=>item==='seaglass').length,1);
 assert.deepEqual(Object.keys(p.archive.P),['2','5']);
}
for(let t=0;t<6;t++)assert.equal(play(make(0,t),gold).end.end,5);
// Les deux mises en scène donnent accès au meilleur dénouement.
const deck=play(make(),gold),pier=play(make(),change(7,'D'),'never',true);
assert(deck.flags.DECK&&!deck.flags.PIER);assert(pier.flags.PIER&&!pier.flags.DECK);
assert.equal(deck.end.end,5);assert.equal(pier.end.end,5);
assert.notEqual(deck.history.find(x=>x.src==='P07').text,pier.history.find(x=>x.src==='P07').text);
// Un premier échec au tarot ne ferme pas la route de la romance.
const strong=play(make(),change(0,'C'),'success',true),weak=play(make(),change(0,'C'),'fail',true);
assert.equal(strong.end.end,5);assert.equal(weak.end.end,4);
assert(strong.locks.includes(1)&&!weak.locks.includes(1));
// Le sort du navire et celui de la romance ne se confondent pas.
const missed=play(make(),change(10,'A'));assert(!missed.won&&missed.end.end===4);
const uncovered=play(make(),change(8,'A'));assert(!uncovered.won&&uncovered.end.end===4);
const noKiss=play(make(),change(11,'E'));assert(noKiss.won&&noKiss.end.end===5);
const noStage=play(make(),change(7,'A'));assert(noStage.won&&noStage.flags.DOLL);
const stopped=play(make(),change(13,'D'));assert(stopped.won&&stopped.end.end===2);
const delayed=play(make(),change(13,'C'));assert(delayed.won&&delayed.end.end===2);
const couple=play(make(),change(13,'B'));assert(couple.won&&couple.end.end===4);
const hist=[0,0,0,0,0,0];
for(let i=0;i<1800;i++){
 const p=make(i%6,Math.floor(rand()*6)),r=play(p,null,'random');
 hist[r.end.end]++;
}
assert.equal(visits.size,15);assert.equal(answers.size,62);assert.equal(draws.size,26);assert(blocked.size>=5);
for(const key of draws)assert(draws.has(key.slice(0,-1)+(key.endsWith('✓')?'×':'✓')));
console.log('OK Gabriel · 15 scènes, 5 fins sans tirage, 6 Maisons, débarquement, initiative à quai ou à bord, refus, reprise et récompense unique.');
console.log('1 800 parcours aléatoires · choix',answers.size,'· épreuves gagnées et perdues',draws.size/2,'· commandes verrouillées',blocked.size,'· fins 1–5',hist.slice(1));
