'use strict';
// node tests/nemo.cjs public/pilot
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv.slice(2).find(a=>a!=='--skip-art')||path.join(__dirname,'..','public','pilot'));
const ctx=vm.createContext({});
for(const name of ['influence','game','nemo'])vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,stories,goods,costume32,aide34,fiche34,obtenir35,notice35,historique35,retour34,reprendre34,piste34})',ctx);
const story=g.stories.T;
assert.equal(story.gift,'sextant');
assert.equal(story.gender,'men');assert.equal(story.difficulty,'4/5');assert.equal(story.grade,'Difficile');
assert(g.goods[story.gift]);
const id=i=>'T'+String(i).padStart(2,'0');
if(!process.argv.includes('--skip-art')){
 for(const name of [...Array.from({length:15},(_,i)=>id(i)),'T12soir','T13soir','Ttendre','Tpassion','Tamour','sextant']){
  const image=fs.readFileSync(path.join(root,'assets',name+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',name);
 }
}
const gold='CADBCABDCBABCDA';
const swap=(i,key,route=gold)=>route.slice(0,i)+key+route.slice(i+1);
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:'Camille'});
const possible=(p,r,q)=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0);
const choices=new Set(),answers=new Set(),checks=new Set(),draws=new Set(),blocked=new Set();
let seed=897;
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function check(...texts){
 for(const text of texts)assert.ok(text&&!/undefined|null|\[object |\b18\d\d\b|\$\{/.test(text),text);
}
function play(p,route=gold,reload=false){
 let r=g.startRun(p,'T');
 for(let i=0;i<15;){
  const s=g.scene(r,p),key=id(i);
  assert.equal(r.scene,key);assert.equal(s.art,key);check(s.body,s.title,s.timeLabel);

  assert.equal(s.choices.map(q=>q.id).join(''),i===14?'ABCDE':'ABCD',key);
  assert.equal(g.costume32(r,s.art,true),key);
  assert.equal(g.costume32(r,s.art,false),[12,13].includes(i)&&r.locks.includes(5)&&!r.flags.PALS?key+'soir':key);
  const available=s.choices.filter(q=>possible(p,r,q));
  assert(available.some(q=>!q.stat),'Impasse '+key);
  for(const q of s.choices){
   choices.add(key+q.id);
   check(q.label,q.ok.text);
   if(i!==14)assert.equal(q.ok.next,id(i+1));
   if(q.stat){checks.add(key+q.id);check(q.fail.text);assert.equal(q.fail.next,id(i+1))}
   if(!available.includes(q)){
    blocked.add(key+q.id);
    const saved=JSON.stringify(p);
    g.choose(p,r,q.id,()=>assert.fail('Tirage d’un choix verrouillé'));
    assert.equal(JSON.stringify(p),saved);
   }
  }
  const wanted=route?.[i];
  const q=wanted?available.find(q=>q.id===wanted):available[Math.floor(random()*available.length)];
  assert.ok(q,key+' '+wanted+' indisponible sur '+route);
  if(route)assert(!q.stat,'Tirage imposé en '+key);
  answers.add(key+q.id);
  g.choose(p,r,q.id,()=>Math.floor(random()*8)-3);
  if(r.draw){
   const saved=JSON.stringify(r.draw);
   assert(r.draw.chance>0&&r.draw.chance<100);
   const ok=r.draw.total+r.draw.value>=q.dc;
   draws.add(key+q.id+(ok?'✓':'×'));
   g.choose(p,r,q.id,()=>assert.fail('Nouveau tirage intempestif'));
   assert.equal(JSON.stringify(r.draw),saved);
   r.draw=JSON.parse(saved);r.draw.revealed=true;g.settle(p,r,'accept');
   assert.equal(r.feedback.ok,ok);
  }
  check(r.feedback.text);
  i++;
  if(reload){
   const saved=JSON.stringify(p);
   Object.assign(p,JSON.parse(saved));r=p.runs.T;
   g.choose(p,r,q.id,()=>assert.fail('Tirage répété au rechargement'));
   assert.equal(JSON.stringify(p),saved);
  }
  delete r.feedback;
 }

 assert.equal(r.history.length,15);
 assert.ok(r.end.end>=1&&r.end.end<=5);
 check(r.end.endTitle,r.end.epilogue);
 assert.equal(!!r.end.privateText,r.end.end>=3);
 if(r.end.privateText)check(r.end.privateText);
 assert.equal(r.locks.includes(7),r.end.end>=4);
 assert.equal(new Set(r.locks).size,r.locks.length);
 if(r.flags.PALS)assert(r.end.end<=2&&!r.end.privateText);
 assert.equal(r.won,!!r.flags.SEA);
 if(r.end.end===5)assert(r.won&&r.locks.length===7);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.T[r.end.end]),JSON.stringify(r.end));
 return r;
}
const endings={A:5,B:4,C:1,D:3,E:2};

for(let h=0;h<6;h++)for(let t=0;t<6;t++){
 for(const intimate of 'ACD')for(const [last,end] of Object.entries(endings)){
  const p=make(h,t),r=play(p,swap(14,last,swap(13,intimate)),true);
  assert.equal(r.end.end,end);
  assert.equal(!!r.flags.NEAR,intimate==='A');
  assert.equal(p.owned.includes('sextant'),end>=4);
  if(end===5){
   assert.equal(p.coins,325);
   assert.equal(r.locks.length,7);
   play(p,gold);
   assert.equal(p.coins,325);
   assert.equal(p.owned.filter(v=>v==='sextant').length,1);
  }
 }
 for(const i of [9,13]){
  const r=play(make(h,t),swap(i,i===9?'D':'B'));assert.equal(r.end.end,2);assert.ok(!r.end.privateText&&!r.flags.NEAR)
 }
 assert.equal(play(make(h,t),swap(11,'A')).end.end,4);
 assert.equal(play(make(h,t),swap(7,'B')).end.end,2);
}
for(const i of [2,3,8]){
 const route=swap(11,'A',swap(i,'A'));
 assert.equal(play(make(),route).end.end,4);
}
for(const i of [9,13]){
 const friendly=swap(i,i===9?'D':'B');
 const r=play(make(),friendly);
 assert.ok(r.won&&r.flags.PALS&&r.end.end===2);
 assert.equal(play(make(),swap(14,'C',friendly)).end.end,1);
}
assert.equal(play(make(),swap(12,'B')).end.end,4);
// T07 s’achève sans retour immédiat. La confidence de T08 reste disponible avec le même texte.
{
 let p=make(),r=g.startRun(p,'T');
 g.aide34(r);
 const step=code=>{
  g.choose(p,r,code,()=>assert.fail('Tirage sur la route de référence'));
  assert.ok(r.feedback,r.scene);
  delete r.feedback;
 };
 const offered=()=>{
  const player=make(),run=g.startRun(player,'T');
  for(const code of gold.slice(0,8)){g.choose(player,run,code);delete run.feedback}
  return g.fiche34(player,run);
 };
 const bad=swap(7,'B');
 assert(g.obtenir35(p,'LT'));
 for(let i=0;i<15;i++){
  assert.equal(g.piste34[id(i)],gold[i]);
  if(i===8){
   assert.deepEqual(g.fiche34(p,r),offered());
   assert.equal(g.notice35(p,'RT07'),undefined);
   const coins=p.coins;
   assert(g.obtenir35(p,'CT08'));
   assert(!g.obtenir35(p,'CT08'));
   assert.equal(p.coins,coins-20);
  }
  step(bad[i]);
 }
 assert.equal(r.end.end,2);assert(r.won&&r.locks.length===6);
 g.historique35(p,r);
 assert(g.obtenir35(p,'RT07'));
 const quote=g.notice35(p,'RT07').quote;
 assert.equal(quote,r.history.find(h=>h.src==='T07').label);
 p=JSON.parse(JSON.stringify(p));r=p.runs.T;
 assert.equal(g.retour34(p,r).source,'T07');
 assert(g.reprendre34(p,r,'T07'));
 const savedCoins=p.coins;
 step('D');
 assert(g.fiche34(p,r).known);
 assert(!g.obtenir35(p,'CT08'));
 assert.equal(p.coins,savedCoins);
 for(const code of gold.slice(8))step(code);
 assert.equal(r.end.end,4);
 assert.equal(g.retour34(p,r),undefined);
 assert(g.notice35(p,'LT').owned);
 assert.equal(g.notice35(p,'RT07').quote,quote);
 assert.equal(play(p,gold).end.end,5);
 assert.equal(g.notice35(p,'RT07').quote,quote);
 assert.equal(p.owned.filter(item=>item==='sextant').length,1);
}
const stats=[0,0,0,0,0];
for(let i=0;i<1800;i++)stats[play(make(i%6,Math.floor(i/6)%6),null).end.end-1]++;
assert.equal(choices.size,61);assert.equal(answers.size,61);assert.equal(draws.size,checks.size*2);
console.log('OK Nemo · 6 Maisons, 6 profils, signal de retour, intimité, amitié, cinq fins, intrigue avec ou sans amour, reprise, carnet permanent et sextant unique.');
console.log('1 800 parcours aléatoires',stats,'épreuves',checks.size);
