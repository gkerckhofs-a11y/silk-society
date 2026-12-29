'use strict';
// node tests/adele.cjs public/pilot
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv.slice(2).find(a=>a!=='--skip-art')||path.join(__dirname,'..','public','pilot'));
const ctx=vm.createContext({});
for(const name of ['influence','game','adele'])vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,stories,goods,costume32,conseils34,secrets35,piste34,obtenir35,notice35,historique35,fiche34,retour34,aide34,reprendre34})',ctx);
const story=g.stories.A;
assert.equal(story.gift,'gardenia');
assert.equal(story.gender,'women');assert.equal(story.difficulty,'2/5');assert.equal(story.grade,'Accessible');
assert(g.goods[story.gift]);
const id=i=>'A'+String(i).padStart(2,'0');
if(!process.argv.includes('--skip-art')){
 for(const name of [...Array.from({length:15},(_,i)=>id(i)),'A12soir','A13soir','Atendre','Apassion','Aamour','gardenia']){
  const image=fs.readFileSync(path.join(root,'assets',name+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',name);
 }
}
const gold='BCDACBDABCDBADA';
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
 let r=g.startRun(p,'A');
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
   Object.assign(p,JSON.parse(saved));r=p.runs.A;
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
 assert.equal(r.won,!!r.flags.SEATS);
 if(r.end.end===5)assert(r.won&&r.locks.length===7);
 assert.equal(r.spent,0);
 assert.equal(JSON.stringify(p.archive.A[r.end.end]),JSON.stringify(r.end));
 return r;
}
const endings={A:5,B:4,C:1,D:3,E:2};

assert.equal(Array.from({length:15},(_,i)=>g.piste34[id(i)]).join(''),gold);
assert.deepEqual(Object.keys(g.conseils34.A),Object.keys(g.secrets35.A.scenes));
for(let h=0;h<6;h++)for(let t=0;t<6;t++){
 for(const intimate of 'ACD')for(const [last,end] of Object.entries(endings)){
  const p=make(h,t),r=play(p,swap(14,last,swap(13,intimate)),true);
  assert.equal(r.end.end,end);
  assert.equal(!!r.flags.CHAIRS,intimate==='D');
  assert.equal(p.owned.includes('gardenia'),end>=4);
  if(end===5){
   assert.equal(p.coins,325);
   assert.equal(r.locks.length,7);
   play(p,gold);
   assert.equal(p.coins,325);
   assert.equal(p.owned.filter(v=>v==='gardenia').length,1);
  }
 }
 for(const i of [7,13]){
  const r=play(make(h,t),swap(i,'B'));assert.equal(r.end.end,2);assert.ok(r.won&&r.flags.PALS&&!r.end.privateText&&!r.flags.LAMP&&!r.flags.DARK&&!r.flags.CHAIRS);
 }
 // La loge peut rester en litige sans exclure l’amour.
 const pending=play(make(h,t),swap(9,'A'));assert(!pending.won);assert.equal(pending.end.end,4);
 // Attendre avant tout rapprochement ne diminue pas la meilleure fin.
 const shy=play(make(h,t),swap(7,'C'));assert.equal(shy.end.end,5);assert(!shy.flags.STAIR&&!shy.flags.LAMP&&!shy.flags.DARK);
 // Les deux moments d’écoute donnent à Adèle envie de vous revoir, même avec des jauges élevées.
 for(const i of [4,8])assert.equal(play(make(h,t),swap(i,'A')).end.end,2);
 for(const i of [2,6,10,12])assert.equal(play(make(h,t),swap(i,i===2||i===10?'A':'B')).end.end,4);
}
const stats=[0,0,0,0,0];
for(let i=0;i<1800;i++)stats[play(make(i%6,Math.floor(i/6)%6),null).end.end-1]++;
assert.equal(choices.size,61);assert.equal(answers.size,61);assert.equal(draws.size,checks.size*2);
function step(p,r,code){
 g.choose(p,r,code,()=>assert.fail('Un tirage ne doit pas être imposé ici.'));
 assert.ok(r.feedback,r.scene+' '+code);
 delete r.feedback;
}
// Une occasion manquée à chacune des deux scènes clés doit offrir une reprise à la bonne scène.
for(const i of [4,8]){
 const p=make(),r=g.startRun(p,'A');
 g.aide34(r);
 for(const a of swap(i,'A'))step(p,r,a);
 assert.equal(r.end.end,2);assert.equal(g.retour34(p,r)?.source,id(i));
 assert(g.reprendre34(p,r,id(i)));
 for(const a of gold.slice(i))step(p,r,a);
 assert.equal(r.end.end,4);assert(!g.retour34(p,r));
}
for(const friends of [false,true]){
 const p=make(),r=g.startRun(p,'A'),route=swap(14,'C',friends?swap(7,'B'):gold);
 g.aide34(r);
 assert(g.obtenir35(p,'LA'));assert(!g.obtenir35(p,'LA'));
 const paid=[];
 for(const a of route){
  const source=r.scene;
  if(g.conseils34.A[source]){
   const info=g.fiche34(p,r);assert.ok(info.canBuy&&!info.known);
   assert.deepEqual([...info.pair],[...g.conseils34.A[source]]);
   assert(!g.notice35(p,'R'+source));
   if(['A02','A08','A10'].includes(source)){
    assert(g.obtenir35(p,'C'+source));assert(!g.obtenir35(p,'C'+source));
    paid.push(source);
   }
  }
  step(p,r,a);
 }
 assert.equal(r.end.end,1);assert(r.won);
 g.historique35(p,r);const quote=g.notice35(p,'RA08');
 assert(quote);assert(g.obtenir35(p,'RA08'));assert(!g.obtenir35(p,'RA08'));
 const undo=g.retour34(p,r);
 if(friends)assert(!undo);
 else{
  assert(undo);assert(g.reprendre34(p,r,undo.source));assert.equal(r.scene,'A14');
  step(p,r,'A');assert.equal(r.end.end,4);
  assert.equal(g.notice35(p,'RA08').body,quote.body);
 }
 const n=g.startRun(p,'A');
 for(const a of gold){
  if(paid.includes(n.scene))assert(g.fiche34(p,n).known);
  step(p,n,a);
 }
 assert.equal(n.end.end,5);
}
console.log('OK Adèle · 6 Maisons, 6 profils, droits de la loge, amitié, rapprochement en douceur, cinq fins, reprise, secrets et gardénia unique.');
console.log('1 800 parcours aléatoires',stats,'épreuves',checks.size);
