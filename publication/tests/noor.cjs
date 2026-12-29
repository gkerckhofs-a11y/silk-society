'use strict';
// node tests/noor.cjs [public/pilot] — moteur réel et profils neufs, sans achats.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../public/pilot'));
const ctx=vm.createContext({});
for(const file of ['influence','game','noor'])vm.runInContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),ctx,{filename:file+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,skill,odds,settle,canMeetC,stories,goods})',ctx);
assert.equal(g.stories.N.gift,'pocketcompass');
assert(g.goods.pocketcompass);assert.equal(g.stories.N.difficulty,'2/5');
for(const asset of [...Array.from({length:15},(_,i)=>'N'+String(i).padStart(2,'0')),'Ntendre','pocketcompass']){
 const image=fs.readFileSync(path.join(root,'assets',asset+'.webp'));
 assert.equal(image.toString('ascii',8,12),'WEBP',asset);
}
const gold='BCADBADCBADCABC';
const make=(h=0,t=5)=>g.profile({house:Object.keys(g.houses)[h],points:g.profiles[t][2],face:2,name:'Camille'});
const possible=(p,r,q)=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0);
const visits=new Set(),answers=new Set(),draws=new Set();
let seed=731;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function play(p,route,mode='never'){
 const r=g.startRun(p,'N');
 for(let i=0;i<15;i++){
  const s=g.scene(r,p);visits.add(r.scene);
  assert.equal(s.art,'N'+String(i).padStart(2,'0'));
  assert.ok(s.title&&s.timeLabel&&s.body&&!/undefined|null|\[object |\b18\d\d\b/.test(s.body+s.timeLabel));
  assert.equal(new Set(s.choices.map(o=>o.id)).size,s.choices.length);
  const a=s.choices.filter(q=>possible(p,r,q));assert.ok(a.some(q=>!q.stat));
  if(i===14&&!a.some(x=>x.id==='C')){
   // Une option verrouillée n’avance ni la scène ni l’état de la partie.
   const before=JSON.stringify(p);
   g.choose(p,r,'C');assert.equal(JSON.stringify(p),before);
  }
  const opt=route?a.find(x=>x.id===route[i]):a[Math.floor(rand()*a.length)];
  assert.ok(opt,i+' '+route);
  if(mode==='never')assert(!opt.stat);
  const roll=()=>mode==='success'?4:mode==='fail'?-3:Math.floor(rand()*8)-3;
  answers.add(r.scene+opt.id);g.choose(p,r,opt.id,roll);
  if(r.draw){
   assert(r.draw.chance>0&&r.draw.chance<100);
   const name=r.scene+opt.id, ok=r.draw.total+r.draw.value>=opt.dc;
   draws.add(name+(ok?'✓':'×'));
   const state=JSON.stringify(r.draw);
   g.choose(p,r,opt.id,()=>assert.fail('Nouveau tirage intempestif'));
   assert.equal(JSON.stringify(r.draw),state);
   r.draw=JSON.parse(state);r.draw.revealed=true;g.settle(p,r,'accept');
   assert.equal(r.feedback.ok,ok);
  }
  assert(r.feedback?.text&&!/undefined|\[object /.test(r.feedback.text));delete r.feedback;
 }
 assert.equal(r.history.length,15);assert.ok(r.end?.end>0&&r.end.end<=5);
 assert.ok(r.end.endTitle&&r.end.epilogue);assert.equal(!!r.end.privateText,r.end.end>=3);
 assert.equal(r.locks.includes(7),r.end.end>=4);assert.equal(new Set(r.locks).size,r.locks.length);
 assert.equal(r.spent,0);assert.equal(r.won,!!(r.flags.PROOF&&r.flags.NAME&&r.flags.PRINT));
 if(r.end.end===5){
  assert(r.won&&r.locks.length===7&&r.flags.LETTER&&r.flags.POST&&r.flags.WHISPER);
  assert(r.clues.some(x=>x.includes('O-ri-ma-ra')));
 }
 return r;
}
for(let h=0;h<6;h++){
 for(const [choice,end] of Object.entries({A:3,B:2,C:5,D:4,E:1})){
  const p=make(h),r=play(p,gold.slice(0,-1)+choice);
  assert.equal(r.end.end,end);assert(r.won);
  assert.equal(g.canMeetC(p),end>=4);assert.equal(p.owned.includes('pocketcompass'),end>=4);
  assert.equal(!!p.earned.Nheart,end>=4);
 }
 const p=make(h);play(p,gold);
 const earned=()=>JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);
 const first=earned();play(p,gold);assert.equal(earned(),first);
 const noProof=play(make(h),gold.slice(0,10)+'A'+gold.slice(11));
 assert(!noProof.won&&noProof.end.end===4);
 const betrayed=play(make(h),gold.slice(0,11)+'A'+gold.slice(12));
 assert(!betrayed.won&&betrayed.end.end===1);
}
for(let t=0;t<6;t++)assert.equal(play(make(0,t),gold).end.end,5);
const testPath=gold.slice(0,10)+'B'+gold.slice(11);
assert.equal(play(make(),testPath,'success').end.end,5);
assert.equal(play(make(),testPath,'fail').end.end,4);
const hist=[0,0,0,0,0,0];
for(let i=0;i<1800;i++){
 const p=make(i%6,Math.floor(rand()*6)),r=play(p,null,'random');
 hist[r.end.end]++;
}
assert.equal(visits.size,15);assert.equal(answers.size,61);assert.equal(draws.size,28);
for(const key of draws)assert(draws.has(key.slice(0,-1)+(key.endsWith('✓')?'×':'✓')));
console.log('OK Noor · 15 scènes, 5 fins sans tirage, 6 Maisons, épreuve signée, intrigue et amour séparés, récompense unique.');
console.log('1 800 parcours aléatoires · choix',answers.size,'· épreuves gagnées et perdues',draws.size/2,'· fins 1–5',hist.slice(1));
