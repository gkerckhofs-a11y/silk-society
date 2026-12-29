'use strict';
// V0.33 · vérifier les routes sans achat et l'incidence d'un seul choix.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const src=path.join(__dirname,'../public/pilot'),m=vm.createContext({});
const reference=fs.readFileSync(path.join(__dirname,'portraits.cjs'),'utf8');
const read=k=>vm.runInContext('('+reference.match(new RegExp('const '+k+'=(.+);'))[1]+')',m);
const paths=read('paths');
for (const name of read('files'))vm.runInContext(fs.readFileSync(path.join(src,name+'.js'),'utf8'),m);
const g=vm.runInContext('({profile,profiles,houses,storyIds,stories,goods,buy,requiredLevel,scene,choose,available,skill,odds,remedies,settle,startRun})',m);
const runs={};
function play(id,letters,h,j){
 const p=g.profile({name:'Camille',face:0,house:h,points:g.profiles[j][2]});
 if(id==='C'){assert.throws(()=>g.startRun(p,id));p.earned.Eheart=true;p.owned.push('ribbon')}
 const r=g.startRun(p,id),draws=[];
 for(const a of letters){
  g.choose(p,r,a,()=>4);
  if(r.draw){draws.push(r.draw.chance);r.draw.revealed=true;g.settle(p,r,'accept')}
  assert(r.feedback);delete r.feedback;
 }
 return {id,end:r.end.end,draws,a:r.a,c:r.c,level:p.level,coins:p.coins,locks:r.locks,won:r.won};
}
for(const [id,route] of Object.entries(paths)){
 runs[id]=[];
 for(const house of Object.keys(g.houses))for(let j=0;j<6;j++){
  const out=play(id,route,house,j);
  assert.equal(out.end,5,id);
  if(!['E','M'].includes(id))assert.equal(out.draws.length,0);
  if(id==='M'){const a=play('M','ACABBBABBBBBCD',house,j);assert.equal(a.draws.length,0);assert.equal(a.end,4)}
  runs[id].push(out);
 }
}
console.table(Object.fromEntries(Object.entries(runs).map(([id,trials])=>[id,{fins5:trials.length,sansTirage:trials.filter(t=>!t.draws.length).length}])));
const lev=Array.from({length:8},(_,i)=>Object.keys(g.goods).filter(k=>g.goods[k][1]&&g.requiredLevel(k)<=i+1).length);
console.log('Articles par niveau',lev);
console.log('Y10, réponse B',play('Y','BDCABCDBACBBACA','Valrose',5));
console.log('Y10, réponse D',play('Y',paths.Y,'Valrose',5));
for(const spend of [false,true]){
 const p=g.profile({name:'Camille',face:0,house:'Vesper',points:g.profiles[2][2]});
 const r=g.startRun(p,'Y');
 if(spend){g.buy(p,'scarlet');g.buy(p,'ruby')}
 const q=g.scene(r,p).choices.find(a=>a.id==='D'),skill=g.skill(p,r,q.stat,q);
 console.log('Y00, réponse D',p.coins,skill.total,q.dc,g.odds(skill.total,q.dc));
}
// Une bifurcation sans jet, puis retour au parcours préparé dès la scène suivante.
// Ne pas interpréter une absence de contre-exemple comme une preuve d’absence de risque.
for(const [id,path] of Object.entries(paths)){
 const p=g.profile({name:'Camille',face:0,house:'Ravenshade',points:g.profiles[4][2]});
 if(id==='C'){p.earned.Eheart=true;p.owned.push('ribbon')}
 const r=g.startRun(p,id);
 const step=(p,r,c)=>{
  g.choose(p,r,c,()=>4);
  if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
  if(!r.feedback)return false;
  delete r.feedback;return true;
 };
 for(let i=0;i<path.length-1;i++){
  const candidates=g.scene(r,p).choices.filter(q=>!q.stat&&q.id!==path[i]&&q.id!=='Z'&&g.available(r,q)&&!q.ok.flags?.some(f=>['PALS','DISTANCE','STOP','FRIEND','WALK'].includes(f)));
  for(const q of candidates){
   const t=JSON.parse(JSON.stringify(p)),z=t.runs[id];
   for(const c of q.id+path.slice(i+1,-1))if(z.end||!step(t,z,c))break;
   if(z.end||z.locks.length!==6||!z.won)continue;
   const opts=g.scene(z,t).choices.filter(o=>g.available(z,o));
   if(opts.length&&opts.every(o=>o.ok.end&&o.ok.end<4))console.log('Impasse sentimentale',r.scene,q.id,z.a,z.c,JSON.stringify(q.label));
  }
  assert(step(p,r,path[i]));
 }
}
