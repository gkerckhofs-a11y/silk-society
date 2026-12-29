'use strict';
// Node.js sans réseau. Les cartes des itinéraires de référence sont favorables.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../public/pilot'));
const ctx=vm.createContext({}),reference=fs.readFileSync(path.join(__dirname,'portraits.cjs'),'utf8');
const read=name=>vm.runInContext('('+reference.match(new RegExp('const '+name+'=(.+);'))[1]+')',ctx);
const routes=read('paths');
for(const k of read('files'))vm.runInContext(fs.readFileSync(path.join(root,k+'.js'),'utf8'),ctx,{filename:k+'.js'});
const g=vm.runInContext(`({profile,profiles,storyIds,startRun,scene,choose,settle,conseils34,acheterConseil34,fiche34,
 aide34,retour34,reprendre34,secrets35,notice35,obtenir35,historique35,moment35,variantes35})`,ctx);
const copy=o=>JSON.parse(JSON.stringify(o));
const seen={C:new Set(),R:new Set(),L:new Set()};
function fresh(id){
 const p=g.profile({name:'Camille',face:0,house:'Ravenshade',points:g.profiles[4][2]});
 if(id==='C'){p.earned.Eheart=true;p.owned.push('ribbon')}
 if(id)g.aide34(g.startRun(p,id));
 return p;
}
function step(p,r,code,keep=false){
 const src=r.scene;
 g.choose(p,r,code,()=>4);
 if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
 assert.ok(r.feedback,src+' '+code);
 if(!keep)delete r.feedback;
}
function refuse(p,k){
 const before=JSON.stringify(p);
 assert.equal(g.obtenir35(p,k),false,String(k));
 assert.equal(JSON.stringify(p),before,'État modifié sur refus pour '+String(k));
}
// Contrôler chaque objet aux deux limites du prix, puis dans le profil suivi durant le récit.
function purchase(p,k){
 const kind=k[0],s=k.slice(1),item=g.notice35(p,k),price={C:20,R:30,L:50}[kind];
 assert.ok(item,k);assert(!item.owned,k);assert.equal(item.price,price,k);
 assert.ok(item.title.trim()&&item.body.trim(),k);
 assert.equal(item.id,s[0]);assert.equal(item.kind,kind);
 const reduced=copy(p);reduced.coins=price-1;refuse(reduced,k);
 reduced.coins=price;assert.equal(g.obtenir35(reduced,k),true,k);assert.equal(reduced.coins,0);
 assert.equal(reduced.ledger[0][1],-price);refuse(reduced,k);
 const balance=p.coins;
 assert.equal(g.obtenir35(p,k),true,k);assert.equal(p.coins,balance-price,k);
 assert(g.notice35(p,k).owned);refuse(p,k);
 assert.equal(g.notice35(copy(p),k).body,item.body);
 seen[kind].add(k);
 return item;
}
function keys(o){return Object.keys(o).sort()}
assert.deepEqual(keys(g.secrets35),[...g.storyIds].sort());
for(const [id,path] of Object.entries(routes)){
 const pages=g.secrets35[id],srcs=keys(pages.scenes);
 assert.deepEqual(srcs,keys(g.conseils34[id]));
 assert.equal(pages.lettre.trim().split(/\n\s*\n/).length,2,id);
 let p=fresh(id);const r=p.runs[id],untouched=fresh(id),v=untouched.runs[id];
 // Crédit fictif uniquement pour ce test d'achat intégral.
 p.coins=untouched.coins=1000;
 assert.equal(purchase(p,'L'+id).body,pages.lettre);
 assert(!g.notice35(untouched,'L'+id).owned);
 for(const src of srcs){
  assert(!g.notice35(p,'C'+src));assert(!g.notice35(p,'R'+src));refuse(p,'C'+src);refuse(p,'R'+src);
 }
 // Le détour par la cabane permet de tester aussi H07 et H09.
 const route=id==='H'?path.slice(0,6)+'BAAA'+path.slice(7):path;
 for(const code of route){
  const src=r.scene,info=g.fiche34(p,r);
  if(info){
   assert(info.canBuy,src);assert(!info.known);
   const item=purchase(p,'C'+src);
   assert.equal(item.free,info.pair[0]);assert.equal(item.body,info.pair[1]);
   assert.equal(item.title,g.scene(r,p).title);
   assert(g.fiche34(p,r).known);assert(!g.acheterConseil34(p,r,src));
   assert(!g.notice35(p,'R'+src));
  }
  step(p,r,code,true);step(untouched,v,code,true);
  assert.equal(JSON.stringify(r),JSON.stringify(v),'Achat influant sur le récit '+src);
  g.historique35(p,r);
  assert(!p.souvenirs35,src);
  if(r.end){
   delete r.feedback;r.private=true;g.historique35(p,r);assert(!p.souvenirs35);delete r.private;
  }
  delete r.feedback;delete v.feedback;
 }
 assert.equal(r.end.end,5,id);
 assert.deepEqual(keys(p.conseils34),srcs,id);
 assert.deepEqual(copy(p.archive),copy(untouched.archive));
 assert.deepEqual(copy(p.earned),copy(untouched.earned));
 assert.equal(p.xp,untouched.xp);assert.equal(p.level,untouched.level);
 g.historique35(p,r);assert.deepEqual(keys(p.souvenirs35),srcs);
 const trace=JSON.stringify(p.souvenirs35);g.historique35(p,r);assert.equal(JSON.stringify(p.souvenirs35),trace);
 for(const src of srcs){
  const h=r.history.find(h=>h.src===src),item=purchase(p,'R'+src);
  assert.equal(item.title,pages.scenes[src][0]);assert.equal(item.body,pages.scenes[src][1]);
  assert.equal(item.at,h.title);assert.equal(item.quote,h.label);
  assert.notEqual(item.body,g.notice35(p,'C'+src).body);
  assert.equal(g.moment35(p,r,{source:src}),src);
 }
 assert.equal(p.coins,untouched.coins-50-srcs.length*50);
 p=copy(p);const balance=p.coins;g.aide34(g.startRun(p,id));
 for(const k of ['L'+id,...srcs.flatMap(s=>['C'+s,'R'+s])]){
  assert(g.notice35(p,k).owned,k);refuse(p,k);
  assert(!g.notice35(untouched,k)?.owned);assert(!g.notice35(fresh(),k));
 }
 assert.equal(p.coins,balance);
}
assert.deepEqual([seen.L.size,seen.C.size,seen.R.size],[21,100,100]);
console.log('21 lettres, 100 confidences, 100 révélations. Prix, soldes, doubles clics, citations, profils, sauvegarde et fins vérifiés.');
// Le choix de la danse n'influe pas sur le prix, le texte ou la présence de la confidence suivante.
{
 const path=routes.Y,good=fresh('Y'),bad=fresh('Y'),r=good.runs.Y,s=bad.runs.Y;
 for(const c of path.slice(0,12)){
  step(good,r,c);step(bad,s,s.scene==='Y10'?'B':c);
 }
 assert.equal(s.scene,'Y12');assert(r.flags.DANCE);assert(!s.flags.DANCE);
 assert.deepEqual(copy(g.fiche34(good,r)),copy(g.fiche34(bad,s)));
 assert.deepEqual(copy(g.notice35(good,'CY12')),copy(g.notice35(bad,'CY12')));
 assert(g.acheterConseil34(bad,s,'Y12'));assert(!g.acheterConseil34(bad,s,'Y12'));
 assert(g.obtenir35(bad,'CY10'));assert(!g.notice35(bad,'RY10'));
 for(const code of path.slice(12)){step(good,r,code);step(bad,s,code)}
 assert.equal(r.end.end,5);assert.equal(s.end.end,2);g.historique35(bad,s);
 const point=g.retour34(bad,s);assert.equal(point.source,'Y10');
 const src=g.moment35(bad,s,point);assert.equal(src,'Y10');
 const old=purchase(bad,'RY10');assert.equal(old.quote,'Lui montrer comment compter sur ses doigts.');
 assert(g.reprendre34(bad,s,src));assert(g.fiche34(bad,s).known);
 for(const c of path.slice(10))step(bad,s,c);
 assert.equal(s.end.end,4);g.historique35(bad,s);
 assert.notEqual(s.history.find(h=>h.src===src).label,old.quote);
 assert.equal(g.notice35(bad,'RY10').quote,old.quote);refuse(bad,'RY10');
}
console.log('Lazare · même offre en Y12 après deux danses différentes, souvenir de la première décision préservé après reprise.');
// Profil tel que sauvegardé en V0.34, avec la première confidence et le marquage de l'ancienne limite.
{
 const p=fresh('Y'),r=p.runs.Y;
 for(const c of routes.Y.slice(0,4))step(p,r,c);
 p.conseils34={Y04:true};r.aid34.purchase='Y04';p.coins-=20;p.ledger.unshift(['Confidence · Lazare · Un cœur à crédit',-20]);
 const q=copy(p),s=q.runs.Y;
 assert(g.fiche34(q,s).known);assert(g.notice35(q,'CY04').owned);refuse(q,'CY04');
 for(const c of routes.Y.slice(4,7))step(q,s,c);
 assert(g.acheterConseil34(q,s,'Y07'));assert(!g.acheterConseil34(q,s,'Y07'));
 assert.equal(q.ledger.filter(k=>k[1]===-20).length,2);
 for(const k of ['',null,false,'RY7','CY14','CY99','LZ','LL','LG','C','RY04','L__proto__','CY07x'])refuse(q,k);
}
// Les variantes d'amitié réutilisent la même acquisition, sans changer l'orientation du récit.
for(const [src,bifurcation,choice] of [['Y12','Y07','C'],['F12','F11','D'],['L13','L08','C']]){
 const id=src[0],p=fresh(id),r=p.runs[id],route=routes[id];
 for(const c of route.slice(0,Number(src.slice(1))))step(p,r,r.scene===bifurcation?choice:c);
 assert.equal(r.scene,src);const item=g.notice35(p,'C'+src);
 assert.equal(item.body,g.variantes35[src][1]);assert.equal(item.free,g.variantes35[src][0]);
 assert(g.acheterConseil34(p,r,src));
 const s=g.startRun(p,id);g.aide34(s);
 for(const c of route.slice(0,Number(src.slice(1))))step(p,s,c);
 const balance=p.coins,again=g.notice35(p,'C'+src);assert(again.owned);assert.notEqual(again.body,item.body);refuse(p,'C'+src);
 assert.equal(p.coins,balance);assert.equal(p.ledger.filter(k=>k[1]===-20).length,1);
}
console.log('V0.34 · anciennes confidences reprises, achats multiples distincts, clés invalides et trois variantes d’amitié vérifiés.');
