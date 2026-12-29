'use strict';
// node tests/officier.cjs public/pilot   (--skip-art pendant la fabrication des images)
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(process.argv.slice(2).find(a=>a!=='--skip-art')||path.join(__dirname,'..','public','pilot'));
const env=vm.createContext({});
for(const file of ['influence','game','officier'])vm.runInContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),env,{filename:file+'.js'});
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,available,canMeetC,stories,goods,equip})',env);
const story=g.stories.V;
assert.equal(story.gift,'cornflower');assert.equal(g.goods[story.gift][2],'access');
assert.equal(story.difficulty,'1/5');assert.equal(story.gender,'men');assert.equal(story.grade,'Facile');
const id=i=>'V'+String(i).padStart(2,'0');
if(!process.argv.includes('--skip-art')){
 for(const asset of [...Array.from({length:15},(_,i)=>id(i)),'Vtendre','cornflower']){
  const image=fs.readFileSync(path.join(root,'assets',asset+'.webp'));
  assert.equal(image.toString('ascii',8,12),'WEBP',asset);
 }
}
const gold='BACDBDACBDACDBA';
function swap(i,q,route=gold){return route.slice(0,i)+q+route.slice(i+1)}
function make(h=0,t=5){return g.profile({name:'Camille',face:1,points:g.profiles[t][2],house:Object.keys(g.houses)[h]})}
const actions=new Set(),views=new Set(),random=(()=>{let seed=8319;return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)})();
function check(...ss){
 for(const s of ss)assert.ok(s&&!/undefined|null|\[object |\b18\d\d\b|\$\{/.test(s),s)
}
function play(p,route=gold,reload=false){
 let r=g.startRun(p,'V');
 for(let i=0;i<15;i++){
  const s=g.scene(r,p);
  assert.equal(r.scene,id(i));assert.equal(s.art,id(i));check(s.body,s.title,s.timeLabel);
  assert.equal(s.choices.map(x=>x.id).join(''),r.flags.FRIEND&&i>=13?(i===14?'CE':'ABC'):i===14?'ABCDE':'ABCD');
  views.add(r.scene);
  for(const x of s.choices){
   assert(!x.stat&&g.available(r,x));check(x.label,x.ok.text);
   if(i!==14)assert.equal(x.ok.next,id(i+1));
  }
  let answer=route?route[i]:(i===14?'A':s.choices[Math.floor(random()*s.choices.length)].id);
  if(r.flags.FRIEND&&i===14)answer='E';
  actions.add(r.scene+answer);
  g.choose(p,r,answer,()=>assert.fail('Un choix a demandé un tirage.'));
  assert(!r.draw&&!r.spent);check(r.feedback.text);
  if(reload){
   const before=JSON.stringify(p);Object.assign(p,JSON.parse(before));r=p.runs.V;
   g.choose(p,r,answer,()=>assert.fail('Tirage répété'));
   assert.equal(JSON.stringify(p),before);
  }
  delete r.feedback;
 }
 assert.equal(r.history.length,15);
 assert.ok(r.end.end>=1&&r.end.end<=5);
 assert.equal(!!r.end.privateText,r.end.end>=3);
 assert.equal(r.locks.includes(7),r.end.end>=4);
 assert.equal(new Set(r.locks).size,r.locks.length);
 assert.equal(r.won,!!r.flags.PHOTO);
 check(r.end.endTitle,r.end.epilogue);
 if(r.flags.FRIEND)assert.ok(r.end.end<=2&&!r.end.privateText);
 if(r.end.end===5)assert(r.won&&r.flags.PHOTO&&r.locks.length===7);
 assert.equal(JSON.stringify(r.end),JSON.stringify(p.archive.V[r.end.end]));
 assert.equal(r.spent,0);
 return r;
}
for(let h=0;h<6;h++){
 for(let t=0;t<6;t++)assert.equal(play(make(h,t)).end.end,5);
 for(const [key,end] of Object.entries({A:5,B:4,C:1,D:3,E:2})){
  const p=make(h),r=play(p,swap(14,key),true);
  assert.equal(r.end.end,end);assert(r.won);
  assert.equal(g.canMeetC(p),end>=4);assert.equal(p.owned.includes(story.gift),end>=4);
  assert.equal(!!p.earned.Vheart,end>=4);
 }
 const p=make(h);play(p);
 const earned=()=>JSON.stringify([p.ledger,p.coins,p.xp,p.earned,p.owned,p.rep]);
 const first=earned();play(p);assert.equal(earned(),first);
 for(const key of 'BCDE')play(p,swap(14,key));
 assert.deepEqual(Object.keys(p.archive.V),['1','2','3','4','5']);
 assert.equal(p.owned.filter(item=>item==='cornflower').length,1);
 assert(p.earned.Vheart);g.equip(p,'cornflower');assert.equal(p.access,'cornflower');
 // Toute réponse isolée peut être rattrapée. Un choix d’amitié reste acquis.
 for(let i=0;i<14;i++)for(const answer of 'ABCD'){
  const r=play(make(h),swap(i,answer));
  if(i===11&&answer==='D'){assert.equal(r.end.end,2);continue}
  assert(r.end.end>=4,'échec '+i+answer);
 }

 const late=play(make(h),'DDDCCCDDBDACDBA');assert(late.end.end>=4);
}
const second=play(make(),swap(8,'C'));assert(second.won&&!second.flags.SMILE&&second.end.end===5);
const alone=play(make(),swap(8,'C',swap(9,'C')));assert(!alone.won&&alone.end.end===4);
const slow=play(make(),swap(11,'B'));assert(!slow.flags.KISS&&slow.flags.SLOW&&slow.end.end===5);
const smile=play(make(),swap(8,'D'));assert(smile.flags.SMILE&&smile.won);
let yes=0,successful=0,perfect=0;
for(let i=0;i<1800;i++){
 const r=play(make(i%6,Math.floor(random()*6)),null);
 if(r.flags.FRIEND)continue;
 yes++;
 if(r.end.end>=4)successful++;
 if(r.end.end===5)perfect++;
}
console.log('Sur 1 800 parcours aléatoires suivis du choix A, hors amitié demandée, '+successful+' cœurs dont '+perfect+' fins exceptionnelles sur '+yes+'.');
assert.equal(views.size,15);assert.equal(actions.size,61);assert(successful/yes>=0.8);
console.log('OK Adrien · 15 scènes, 61 choix, cinq fins, six Maisons, six profils, rattrapage, amitié, portrait, reprise et récompense unique.');
