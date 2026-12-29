'use strict';
// Exécuter avec Node.js, sans réseau ni dépendance.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const src=path.join(__dirname,'../public/pilot'),m=vm.createContext({});
const reference=fs.readFileSync(path.join(__dirname,'portraits.cjs'),'utf8');
const read=k=>vm.runInContext('('+reference.match(new RegExp('const '+k+'=(.+);'))[1]+')',m);
const paths=read('paths');
for (const name of read('files'))vm.runInContext(fs.readFileSync(path.join(src,name+'.js'),'utf8'),m);
const g=vm.runInContext('({profile,profiles,stories,storyIds,houses,scene,choose,available,skill,odds,remedies,settle,startRun,acheterConseil34,aide34,fiche34,conseils34,retour34,reprendre34,chemin34,alerte34})',m);
function init(id){
 const p=g.profile({name:'Camille',face:0,house:'Ravenshade',points:g.profiles[4][2]});
 if(id==='C'){p.earned.Eheart=true;p.owned.push('ribbon')}
 const r=g.startRun(p,id);g.aide34(r);return [p,r];
}
const copy=o=>JSON.parse(JSON.stringify(o));
function step(p,r,code,n=4){
 const src=r.scene;
 g.choose(p,r,code,()=>n);
 if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
 assert.ok(r.feedback,src+' '+code);
 const a=g.alerte34(r);delete r.feedback;return a;
}
let checked=0;
for(const [id,route] of Object.entries(paths)){
 const [p,r]=init(id);let count=0;
 for(const letter of route){
  const before=JSON.stringify(p),info=g.fiche34(p,r);
  if(info){
   assert.equal(JSON.stringify(p),before);assert(info.canBuy,r.scene);count++;
   const test=copy(p),run=test.runs[id],cash=test.coins;
   assert(!g.acheterConseil34(test,run,'xx'));test.coins=19;assert(!g.acheterConseil34(test,run,r.scene));test.coins=cash;
   assert(g.acheterConseil34(test,run,r.scene));assert.equal(test.coins,cash-20);assert(!g.acheterConseil34(test,run,r.scene));
   assert(g.fiche34(test,run).known);assert.equal(test.coins,cash-20);
   assert.equal(test.ledger[0][1],-20);
  }
  if(r.scene===id+'00')assert(!g.reprendre34(p,r,r.scene));
  step(p,r,letter);
 }
 assert(count>=2,id);assert.equal(r.end.end,5,id);assert(!g.retour34(p,r));checked+=count;
 // Fin différente. La reprise peut donner le cœur, jamais le cinquième dénouement.
 const [u,v]=init(id);
 for(const c of route.slice(0,-1))step(u,v,c);
 const fin=g.scene(v,u).choices.find(q=>q.ok.end===3&&g.available(v,q))||g.scene(v,u).choices.find(q=>q.ok.end<=2&&g.available(v,q));
 step(u,v,fin.id);
 const first=v.end.end,point=g.retour34(u,v);assert(point,id);
 const funds=u.coins;
 assert(!g.reprendre34(u,v,'autre'));
 assert(g.reprendre34(u,v,point.source));assert.equal(u.coins,funds);
 step(u,v,route.at(-1));assert.equal(v.end.end,4,id);
 assert(u.archive[id][first]&&u.archive[id][4]&&!u.archive[id][5]);assert(!g.retour34(u,v));
}
console.log('21 personnages, '+checked+' paires sur les itinéraires de référence, achat et plafonnement des fins testés.');
const cases=fs.readFileSync(path.join(__dirname,'../Audit/acces.txt'),'utf8');
let corrected=0;
for(const [,src,key] of cases.matchAll(/Impasse sentimentale ([A-Z]\d\d) ([A-Z]) /g)){
 const id=src[0],route=paths[id];let [p,r]=init(id);
 for(const c of route.slice(0,-1))step(p,r,r.scene===src?key:c);
 const q=g.scene(r,p).choices.find(a=>g.available(r,a)&&a.ok.end===2);
 step(p,r,(q||g.scene(r,p).choices[0]).id);
 p=copy(p);r=p.runs[id];const point=g.retour34(p,r);
 assert(point,src+' '+key);
 assert.equal(point.source,(src==='R04'&&key==='B')?'R10':src,src+key);
 const coins=p.coins,prior=p.level;
 assert(g.reprendre34(p,r,point.source));assert.equal(p.coins,coins);
 assert.deepEqual(Object.keys(p.archive[id]).length,1);
 for(const c of route.slice(r.history.length))step(p,r,r.scene==='R10'&&r.flags.DARE?'B':c);
 assert.equal(r.end.end,4,src+key);assert.equal(r.locks.length,7);
 assert.equal(p.ledger.filter(([k,v])=>v===120).length,1);
 assert(p.level>=prior);assert(!g.retour34(p,r));corrected++;
}
assert.equal(corrected,19);console.log('19 cas de la V0.33 rejoués, cœur récupérable dans les 19 cas.');
{
 let [p,r]=init('Y');const route=paths.Y;
 for(const c of route.slice(0,4))step(p,r,c);
 assert(g.acheterConseil34(p,r,'Y04'));const cash=p.coins;
 for(const c of route.slice(4,7))step(p,r,c);
 assert(g.acheterConseil34(p,r,'Y07'));assert(p.coins>=cash-20);
 step(p,r,'C');assert(!g.fiche34(p,r));
 for(const c of route.slice(8,-1)){
  if(r.end)break;if(g.conseils34.Y[r.scene])assert(g.fiche34(p,r));
  const q=g.scene(r,p).choices.filter(q=>g.available(r,q)&&!q.stat);
  step(p,r,(q.find(q=>q.id===c)||q[0]).id);
 }
 step(p,r,'A');assert(!g.retour34(p,r));assert.equal(p.ledger.filter(a=>a[1]===-20).length,2);
 r=g.startRun(p,'Y');g.aide34(r);for(const c of route.slice(0,4))step(p,r,c);
 assert(g.fiche34(p,r).known);assert(!g.acheterConseil34(p,r,r.scene));
 for(const c of route.slice(4,10))step(p,r,c);
 assert(step(p,r,'B').includes('suivre'));step(p,r,'B');
 assert(g.fiche34(p,r).canBuy);assert(g.acheterConseil34(p,r,'Y12'));
}
{
 const [p,r]=init('Y');
 for(const c of paths.Y.slice(0,10))step(p,r,c);
 g.choose(p,r,'C',()=>-3);assert(r.draw);r.draw.revealed=true;
 g.settle(p,r,'reroll',()=>-2);r.draw.revealed=true;g.settle(p,r,'accept');assert(!r.feedback.ok);delete r.feedback;
 for(const c of paths.Y.slice(11))step(p,r,c);
 assert(g.reprendre34(p,r,'Y10'));assert.equal(r.spent,1);
 g.choose(p,r,'C',()=>assert.fail('Nouveau tirage'));assert.equal(r.draw.value,-2);assert(r.draw.revealed);assert.equal(g.remedies(p,r).length,0);
 g.settle(p,r,'accept');delete r.feedback;for(const c of paths.Y.slice(11))step(p,r,c);
 assert(!g.retour34(p,r));
}
for(const id of g.storyIds.filter(id=>id!=='C')){
 const [p,r]=init('C');p.owned=[g.stories[id].gift||({E:'ribbon',B:'renard',D:'cameo'})[id]];
 for(const c of 'ABB')step(p,r,c);
 assert(!g.scene(r,p).choices.find(q=>q.id==='A').locked);
}
console.log('Amitié, accès aux indices pour la relecture, solde, relecture gratuite, carte et relance, 20 souvenirs de Cécilia vérifiés.');
