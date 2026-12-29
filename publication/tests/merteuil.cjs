'use strict';
// Parcours reproductibles gratuits, avec et sans tarot, dans le moteur du pilote.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname+'/../public/pilot/',ctx=vm.createContext({});
for(const file of ['influence','game','merteuil'])vm.runInContext(fs.readFileSync(root+file+'.js','utf8'),ctx);
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,goods,stories})',ctx);
const gold='BDCACDABCADCADB';
const change=(key,values)=>Array.from(key,(v,i)=>values[i]||v).join('');
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:'Sacha'});
const visits=new Set(),answers=new Set(),draws=new Set();
let seed=301;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function play(p,route=gold,mode='never'){
 const r=g.startRun(p,'R');
 for(let i=0;i<15;i++){
  const s=g.scene(r,p);visits.add(r.scene);
  assert.equal(s.art,'R'+('0'+i).slice(-2));
  assert.ok(s.body&&!/undefined|null|\[object |\b18\d\d\b/.test(s.body));
  assert.equal(new Set(s.choices.map(o=>o.id)).size,s.choices.length);
  const a=s.choices.filter(q=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0));
  assert.ok(a.some(q=>!q.stat),'Toujours une sortie sans tirage');
  const opt=route?a.find(x=>x.id===route[i]):a[Math.floor(rand()*a.length)];
  assert.ok(opt,i+' '+route);
  if(mode==='never')assert(!opt.stat);
  const roll=()=>mode==='success'?4:mode==='fail'?-3:Math.floor(rand()*8)-3;
  answers.add(r.scene+opt.id);
  g.choose(p,r,opt.id,roll);
  if(r.draw){
   assert(r.draw.chance>0&&r.draw.chance<100);
   draws.add(r.scene+opt.id+(r.draw.total+r.draw.value>=opt.dc?'✓':'×'));
   r.draw=JSON.parse(JSON.stringify(r.draw));r.draw.revealed=true;g.settle(p,r,'accept');
  }
  assert(r.feedback?.text&&!/undefined|\[object /.test(r.feedback.text));delete r.feedback;
 }
 assert.equal(r.history.length,15);assert.ok(r.end?.end>0&&r.end.end<=5);
 assert.equal(!!r.end.privateText,r.end.end>=3);assert.equal(r.locks.includes(7),r.end.end>=4);
 assert.equal(new Set(r.locks).size,r.locks.length);
 assert.equal(r.spent,0);
 if(r.end.end===5)assert(r.won&&r.locks.length===7&&r.flags.PALM&&r.flags.GLASS);
 if(r.end.end>=4)assert(r.flags.KEPT&&r.flags.TRUE&&!r.flags.LIE&&!r.flags.MASK&&!r.flags.SOLD);
 return r;
}
assert.equal(g.stories.R.gift,'sealring');
for(let h=0;h<6;h++){
 for(const [k,e] of Object.entries({A:3,B:5,C:1,D:2,E:4})){
  const p=make(h),r=play(p,change(gold,{14:k}));
  assert.equal(r.end.end,e);assert.equal(p.owned.includes('sealring'),e>=4);
  assert.equal(g.canMeetC(p),e>=4);assert(r.won);
 }
 const p=make(h);play(p,gold);
 const earned=JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);play(p,gold);
 assert.equal(JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]),earned);
 assert.equal(play(make(h),change(gold,{1:'A',6:'C',4:'B',10:'B'})).end.end,5);
 for(const wrong of [{6:'C'},{10:'B'},{11:'A'}]){
  const r=play(make(h),change(gold,wrong));assert.ok(r.won&&r.end.end<=2);
 }
 const missed=play(make(h),change(gold,{11:'B'}));assert(!missed.won&&missed.end.end===4);
}
const guest=make();guest.owned.push('die');
assert.equal(play(guest,change(gold,{5:'E'})).end.end,5);assert(guest.owned.includes('die'));
const tarot=change(gold,{0:'D',2:'B',3:'D',5:'C',7:'D',8:'B',9:'D',12:'D'});
assert.equal(play(make(),tarot,'success').end.end,5);
const fail=play(make(),change(tarot,{11:'D',13:'C',14:'E'}),'fail');
assert(!fail.won&&fail.end.end<4);
const hist=[0,0,0,0,0,0];
for(let i=0;i<4000;i++){
 const r=play(make(i%6,Math.floor(i/6)%6),null,'random');hist[r.end.end]++;
}
assert.equal(visits.size,15);assert(hist.slice(1,4).every(n=>n>0));
for(const key of draws)assert(draws.has(key.slice(0,-1)+(key.endsWith('✓')?'×':'✓')));
for(const k of [...visits,'Rtendre','sealring'])assert(fs.existsSync(root+'assets/'+k+'.webp'),k);
console.log('OK · Merteuil, 5 fins sans tirage dans les six Maisons, parole tenue ou rompue, énigme et séduction indépendantes, souvenir unique.');
console.log('4 000 parties aléatoires · choix testés',answers.size,'· épreuves gagnées et perdues',draws.size/2,'· fins 1–5',hist.slice(1));
