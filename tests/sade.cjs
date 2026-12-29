'use strict';
// node tests/sade.cjs public/pilot
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv.slice(2).find(a=>a!=='--skip-art')||path.join(__dirname,'..','public','pilot'));
const ctx=vm.createContext({});
for(const name of ['influence','game','sade'])vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,stories,goods,equip,costume32})',ctx);
const story=g.stories.X;
assert.equal(story.gift,'quillruby');
assert.equal(story.gender,'men');assert.equal(story.difficulty,'4/5');assert.equal(story.grade,'Difficile');
assert(g.goods[story.gift]);
const id=i=>'X'+String(i).padStart(2,'0');
if(!process.argv.includes('--skip-art')){
 for(const name of [...Array.from({length:15},(_,i)=>id(i)),'X12soir','X13soir','Xtendre','quillruby','sade32']){
  const image=fs.readFileSync(path.join(root,'assets',name+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',name);
 }
}
const gold='CDABDACBDACBDCA';
const swap=(i,key,route=gold)=>route.slice(0,i)+key+route.slice(i+1);
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:'Camille'});
const possible=(p,r,q)=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0);
const choices=new Set(),answers=new Set(),checks=new Set(),draws=new Set(),blocked=new Set();
let seed=897;
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function check(...texts){
 for(const text of texts)assert.ok(text&&!/undefined|null|\[object |\b18\d\d\b|\$\{/.test(text),text);
}
function play(p,route=gold,stop=-1,reload=false){
 let r=g.startRun(p,'X'),stopped=false;
 for(let i=0;i<15;){
  const s=g.scene(r,p),key=id(i);
  assert.equal(r.scene,key);assert.equal(s.art,key);check(s.body,s.title,s.timeLabel);
  const active=!!(!r.flags.FREE&&(r.flags.FOLLOW||r.flags.DIRECT)&&i>=2&&i<=11);
  assert.equal(s.choices.map(q=>q.id).join(''),i===14?'ABCDE':active?'ABCDZ':'ABCD',key);
  assert.equal(g.costume32(r,s.art,true),key);
  assert.equal(g.costume32(r,s.art,false),[12,13].includes(i)&&r.locks.includes(5)&&!r.flags.DISTANCE?key+'soir':key);
  const available=s.choices.filter(q=>possible(p,r,q));
  assert(available.some(q=>!q.stat&&q.id!=='Z'),'Impasse '+key);
  for(const q of s.choices){
   choices.add(key+q.id);
   check(q.label,q.ok.text);
   if(i!==14)assert.equal(q.ok.next,q.id==='Z'?key:id(i+1));
   if(q.stat){checks.add(key+q.id);check(q.fail.text);assert.equal(q.fail.next,id(i+1))}
   if(!available.includes(q)){
    blocked.add(key+q.id);
    const saved=JSON.stringify(p);
    g.choose(p,r,q.id,()=>assert.fail('Tirage d’un choix verrouillé'));
    assert.equal(JSON.stringify(p),saved);
   }
  }
  const wanted=i===stop&&!stopped?'Z':route?.[i];
  const q=wanted?available.find(q=>q.id===wanted):available[Math.floor(random()*available.length)];
  assert.ok(q,key+' '+wanted+' indisponible sur '+route);
  if(route)assert(!q.stat,'Tirage imposé en '+key);
  answers.add(key+q.id);
  const progress=()=>JSON.stringify([r.a,r.c,r.locks,r.scene,r.won,r.spent,p.ledger,p.coins,p.rep,p.xp,p.earned]);
  const before=q.id==='Z'&&progress();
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
  if(q.id==='Z'){
   assert(!stopped&&r.flags.FREE);assert.equal(progress(),before);
   stopped=true;
  }else i++;
  if(reload||q.id==='Z'){
   const saved=JSON.stringify(p);
   Object.assign(p,JSON.parse(saved));r=p.runs.X;
   g.choose(p,r,q.id,()=>assert.fail('Tirage répété au rechargement'));
   assert.equal(JSON.stringify(p),saved);
  }
  delete r.feedback;
 }
 if(stop!==-1)assert(stopped);
 assert.equal(r.history.length,stopped?16:15);
 assert.ok(r.end.end>=1&&r.end.end<=5);
 check(r.end.endTitle,r.end.epilogue);
 assert.equal(!!r.end.privateText,r.end.end>=3);
 if(r.end.privateText)check(r.end.privateText);
 assert.equal(r.locks.includes(7),r.end.end>=4);
 assert.equal(new Set(r.locks).size,r.locks.length);
 if(r.flags.DISTANCE)assert(r.end.end<=2&&!r.end.privateText);
 assert.equal(r.won,!!r.flags.OFFBOOK);
 if(r.end.end===5)assert(r.won&&r.locks.length===7);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.X[r.end.end]),JSON.stringify(r.end));
 return r;
}
const endings={A:5,B:4,C:1,D:3,E:2};
for(let h=0;h<6;h++){
 for(let t=0;t<6;t++)for(const role of 'ABCD'){
  const route=swap(1,role);
  for(const [key,expected] of Object.entries(endings)){
   const p=make(h,t),r=play(p,swap(14,key,route),-1,t===5);
   assert.equal(r.end.end,expected);
   assert(r.won);assert.equal(g.canMeetC(p),expected>=4);
   assert.equal(p.owned.includes(story.gift),expected>=4);
   assert.equal(!!p.earned.Xheart,expected>=4);
  }
  if(role==='A'||role==='D'){
   for(let stop=2;stop<=11;stop++){
    const r=play(make(h,t),route,stop);
    assert.equal(r.end.end,5);assert(r.flags.FREE);
   }
  }
 }
 const p=make(h);play(p);
 const earned=()=>JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);
 const first=earned();play(p);assert.equal(earned(),first);
 for(const key of 'BCDE')play(p,swap(14,key));
 assert.deepEqual(Object.keys(p.archive.X),['1','2','3','4','5']);
 assert.equal(p.owned.filter(item=>item===story.gift).length,1);assert(p.earned.Xheart);
 const miss=make(h),r=play(miss,swap(11,'A'));
 assert(!r.won&&r.end.end===4&&miss.owned.includes(story.gift));
 for(const key of 'ABCDE'){
  const friend=play(make(h),swap(13,'B',swap(14,key)));
  assert(friend.flags.DISTANCE&&friend.end.end<=2);
 }
}
const hist=[0,0,0,0,0,0];
for(let i=0;i<1800;i++){
 const r=play(make(i%6,Math.floor(random()*6)),null);
 hist[r.end.end]++;
}
console.log('1 800 parcours aléatoires · fins 1–5',hist.slice(1),'· choix couverts',answers.size,'· épreuves gagnées et perdues',draws.size/2);
assert.equal(choices.size,71);
assert.deepEqual(answers,choices);
assert(blocked.has('X09A')&&blocked.has('X11B'));
for(const key of checks)assert(draws.has(key+'✓')&&draws.has(key+'×'),key);
console.log('OK Sade · 15 scènes, 5 fins sans tirage, 6 Maisons, 6 profils, 4 rôles, 720 interruptions sans pénalité, amitié, reprise et récompense unique.');
