'use strict';
// node tests/othello.cjs public/pilot
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv.slice(2).find(a=>a!=='--skip-art')||path.join(__dirname,'..','public','pilot'));
const ctx=vm.createContext({});
for(const name of ['influence','game','othello'])vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,stories,goods,equip,costume32,piste34,conseils34,secrets35,fiche34,obtenir35,aide34,retour34,reprendre34})',ctx);
const story=g.stories.O;
assert.equal(story.gift,'leone');
assert.equal(story.gender,'men');assert.equal(story.difficulty,'3/5');assert.equal(story.grade,'Intermédiaire');
assert(g.goods[story.gift]);
const id=i=>'O'+String(i).padStart(2,'0');
if(!process.argv.includes('--skip-art')){
 for(const name of [...Array.from({length:15},(_,i)=>id(i)),'O12soir','O13soir','Otendre','Opassion','Oamour','leone']){
  const image=fs.readFileSync(path.join(root,'assets',name+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',name);
 }
}
const gold='CADCBADBACBDCAA';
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
 let r=g.startRun(p,'O');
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
   Object.assign(p,JSON.parse(saved));r=p.runs.O;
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
 assert.equal(r.won,!!r.flags.REGATTA);
 if(r.end.end===5)assert(r.won&&r.locks.length===7);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.O[r.end.end]),JSON.stringify(r.end));
 return r;
}
const endings={A:5,B:4,C:1,D:3,E:2};

assert.equal(Array.from(gold,(_,j)=>g.piste34[id(j)]).join(''),gold);
for(let h=0;h<6;h++)for(let t=0;t<6;t++){
 for(const after of 'ACD')for(const [last,end] of Object.entries(endings)){
  const p=make(h,t),r=play(p,swap(14,last,swap(13,after)),true);
  assert.equal(r.end.end,end);
  assert.equal(!!r.flags.LINEN,after==='C');
  assert.equal(p.owned.includes('leone'),end>=4);
  if(after==='C'&&end>=3)assert(!/baiser|embrass|lèvres/.test(r.end.privateText));
  if(end===5){
   assert.equal(p.coins,325);
   assert.equal(r.locks.length,7);
   play(p,gold);
   assert.equal(p.coins,325);
   assert.equal(p.owned.filter(v=>v==='leone').length,1);
  }
 }
 for(const i of [8,13]){
  const r=play(make(h,t),swap(i,i===8?'C':'B'));
  assert.equal(r.end.end,2);assert(r.won&&r.flags.PALS&&!r.end.privateText&&!r.flags.SILK);
 }
 const failedMystery=play(make(h,t),swap(11,'A'));
 assert(!failedMystery.won);assert.equal(failedMystery.end.end,4);
 assert.equal(play(make(h,t),swap(10,'A')).end.end,2);
 assert.equal(play(make(h,t),swap(8,'B',swap(13,'C'))).end.end,5);
 assert.equal(play(make(h,t),swap(8,'D',swap(13,'C'))).end.end,5);
 assert.equal(play(make(h,t),swap(4,'A')).end.end,5);
 assert.equal(play(make(h,t),swap(4,'A',swap(6,'C'))).end.end,2);
 assert.equal(play(make(h,t),swap(3,'D')).end.end,4);
 assert.equal(play(make(h,t),swap(5,'B')).end.end,4);
 assert.equal(play(make(h,t),swap(12,'B')).end.end,2);
}
const stats=[0,0,0,0,0];
for(let i=0;i<1800;i++)stats[play(make(i%6,Math.floor(i/6)%6),null).end.end-1]++;
assert.equal(choices.size,61);assert.equal(answers.size,61);assert.equal(draws.size,checks.size*2);
const tips=Object.keys(g.conseils34.O);
assert.deepEqual(tips,Object.keys(g.secrets35.O.scenes));
assert.equal(tips.length,6);
// L’offre ne dépend ni de la réussite de la tirade ni de l’orientation romantique.
for(const [mistake,expect] of [[10,2],[8,2],[-1,5]]){
 const p=make(),r=g.startRun(p,'O');p.coins=600;g.aide34(r);
 const move=c=>{g.choose(p,r,c,()=>assert.fail('Pas de tirage sur la route testée'));delete r.feedback};
 for(const [j,key] of Array.from(gold).entries()){
  if(tips.includes(r.scene)){
   const price=p.coins;
   assert(g.fiche34(p,r).canBuy);assert(g.obtenir35(p,'C'+r.scene));assert(!g.obtenir35(p,'C'+r.scene));
   assert.equal(p.coins,price-20);
  }
  move(j===mistake?(j===8?'C':'A'):key);
 }
 assert.equal(r.end.end,expect);
 if(mistake===10){
  const pt=g.retour34(p,r);assert.equal(pt.source,'O10');
  assert(g.reprendre34(p,r,pt.source));assert(g.fiche34(p,r).known);
  for(const key of gold.slice(10))move(key);
  assert.equal(r.end.end,4);
 }else assert(!g.retour34(p,r));
}
console.log('OK Othello · 6 Maisons, 6 profils, voie sans baiser, amitié, cinq fins, seconde chance, lion unique et secrets.');
console.log('1 800 parcours aléatoires',stats,'épreuves',checks.size);
