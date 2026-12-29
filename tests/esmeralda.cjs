'use strict';
// Parcours reproductibles avec le moteur commun, sans achat.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname+'/../public/pilot/',ctx=vm.createContext({});
for(const file of ['influence','game','esmeralda','cecilia'])vm.runInContext(fs.readFileSync(root+file+'.js','utf8'),ctx);
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,equip,goods})',ctx);
const gold='BCADBACBDACBADC', names=['Zoé','Jean-Luc','Léa d’Arc','Éléonore de Saint-Just !','Mélissa','O’Neal'];
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:names[h]});
const stat=(p,r,q)=>g.skill(p,r,q.stat,q).total;
const possible=(p,r,q)=>g.available(r,q)&&(!q.stat||g.odds(stat(p,r,q),q.dc)>0);
const visits=new Set(),answers=new Set(),draws=new Set();
let seed=1848;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function play(p,route,mode='never'){
 const r=g.startRun(p,'S');
 for(let i=0;i<15;i++){
  const s=g.scene(r,p);visits.add(r.scene);
  assert.equal(s.art,'S'+('0'+i).slice(-2));assert(fs.existsSync(root+'assets/'+s.art+'.webp'));
  assert.ok(s.body&&!/undefined|null|\[object /.test(s.body));
  assert.equal(new Set(s.choices.map(o=>o.id)).size,s.choices.length);
  const a=s.choices.filter(q=>possible(p,r,q));assert.ok(a.some(q=>!q.stat));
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
 if(r.end.end===5){
  assert(r.won&&r.locks.length===7);
  assert.equal(r.end.nameTiles,p.name);assert(r.end.epilogue.includes('\n\n'+p.name+'\n\n'));
  assert(r.history.some(x=>x.text.includes('combien de lettres')||x.text.includes('Combien de lettres')));
 }else assert(!r.end.nameTiles);
 return r;
}
for(let h=0;h<6;h++){
 for(const [k,e] of Object.entries({A:3,B:2,C:5,D:4,E:1})){
  const p=make(h),r=play(p,gold.slice(0,-1)+k);
  assert.equal(r.end.end,e);assert.equal(p.owned.includes('tambourine'),e>=4);
  assert.equal(g.canMeetC(p),e>=4);assert(r.won);
 }
 const p=make(h);play(p,gold);
 const earned=JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);play(p,gold);
 assert.equal(JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]),earned);
 const run=g.startRun(p,'C');run.scene='C03';assert(!g.scene(run,p).choices[0].locked);
 const alt=play(make(h),gold.slice(0,13)+'CC');assert(!alt.won&&alt.end.end===4);
 const broke=play(make(h),gold.slice(0,12)+'BDC');assert(broke.won&&broke.end.end===1);
}
const p=make();p.owned.push('die','monocle');g.equip(p,'monocle');
assert.equal(play(p,'DBADDA' +gold.slice(6),'success').end.end,5);
const hist=[0,0,0,0,0,0];
for(let i=0;i<3000;i++){
 const a=make(i%6,Math.floor(i/6)%6);
 if(i%4===0)a.owned.push('monocle','die');
 const r=play(a,null,'random');hist[r.end.end]++;
}
assert.equal(visits.size,15);assert(hist.slice(1,5).every(n=>n>0));
for(const key of draws)assert(draws.has(key.slice(0,-1)+(key.endsWith('✓')?'×':'✓')));
for(const k of ['Stendre','tambourine'])assert(fs.existsSync(root+'assets/'+k+'.webp'));
console.log('OK · cinq fins sans tirage dans les six Maisons, souvenir unique, prêt à Cécilia, victoire narrative indépendante.');
console.log('3 000 parties aléatoires · choix testés',answers.size,'· épreuves gagnées et perdues',draws.size/2,'· fins 1–5',hist.slice(1));
