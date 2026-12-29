'use strict';
// node tests/lazare.cjs public/pilot
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv.slice(2).find(a=>a!=='--skip-art')||path.join(__dirname,'..','public','pilot'));
const ctx=vm.createContext({});
for(const name of ['influence','game','lazare'])vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,stories,goods,equip,costume32})',ctx);
const story=g.stories.Y;
assert.equal(story.gift,'hummingbird');
assert.equal(story.gender,'men');assert.equal(story.difficulty,'4/5');assert.equal(story.grade,'Difficile');
assert(g.goods[story.gift]);
const id=i=>'Y'+String(i).padStart(2,'0');
if(!process.argv.includes('--skip-art')){
 for(const name of [...Array.from({length:15},(_,i)=>id(i)),'Y12soir','Y13soir','Ytendre','Ypassion','Yamour','hummingbird','lazare33']){
  const image=fs.readFileSync(path.join(root,'assets',name+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',name);
 }
}
const gold='BDCABCDBACDBACA';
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
 let r=g.startRun(p,'Y');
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
   Object.assign(p,JSON.parse(saved));r=p.runs.Y;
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
 assert.equal(r.won,!!r.flags.HOME);
 if(r.end.end===5)assert(r.won&&r.locks.length===7);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.Y[r.end.end]),JSON.stringify(r.end));
 return r;
}
const endings={A:5,B:4,C:1,D:3,E:2};

for(let h=0;h<6;h++)for(let t=0;t<6;t++){
 for(const intimate of 'ACD')for(const [last,end] of Object.entries(endings)){
  const p=make(h,t),r=play(p,swap(14,last,swap(13,intimate)),true);
  assert.equal(r.end.end,end);
  assert.equal(!!r.flags.BITE,intimate==='A');
  assert.equal(p.owned.includes('hummingbird'),end>=4);
  if(end===5){
   assert.equal(p.coins,325);
   assert.equal(r.locks.length,7);
   play(p,gold);
   assert.equal(p.coins,325);
   assert.equal(p.owned.filter(v=>v==='hummingbird').length,1);
  }
 }
 for(const i of [7,13]){
  const r=play(make(h,t),swap(i,i===7?'C':'B'));assert.equal(r.end.end,2);assert.ok(!r.end.privateText&&!r.flags.BITE)
 }
 assert.equal(play(make(h,t),swap(11,'A')).end.end,4);
 assert.equal(play(make(h,t),swap(10,'B')).end.end,2);
}
const stats=[0,0,0,0,0];
for(let i=0;i<1800;i++)stats[play(make(i%6,Math.floor(i/6)%6),null).end.end-1]++;
assert.equal(choices.size,61);assert.equal(answers.size,61);assert.equal(draws.size,checks.size*2);
console.log('OK Lazare · 6 Maisons, 6 profils, morsure, baiser, étreinte, amitié, cinq fins, reprise et colibri unique.');
console.log('1 800 parcours aléatoires',stats,'épreuves',checks.size);
