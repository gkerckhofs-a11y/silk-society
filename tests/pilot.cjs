'use strict';
// Exécuter avec Node.js 18+ : node check.cjs [dossier-des-sources]
// Aucun navigateur, réseau, compte, ni tirage forcé dans l'application.
const { readFileSync, existsSync } = require('node:fs');
const { join, resolve: absolute } = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');
const root = process.argv[2] ? absolute(process.argv[2]) :
  [__dirname, join(__dirname, '..'), join(__dirname, '../pilot'), join(__dirname, '../public/pilot')].find(d => existsSync(join(d, 'game.js')));
assert.ok(root, 'Indiquer le répertoire où se trouvent les trois sources.');
const context = vm.createContext({ crypto: webcrypto });
for (const name of ['influence.js','game.js','eleanor.js','arthur.js']) {
  vm.runInContext(readFileSync(join(root, name), 'utf8'), context, {filename: name});
}
const g = vm.runInContext(`({profile, profiles, houses, startRun, buy, equip, improve, skill, odds,
  card, available, scene, choose, settle, remedies, rank, pay, packs})`, context);
const copy = obj => JSON.parse(JSON.stringify(obj));
const draft = (house='Ravenshade', i=4) => ({
  house, name: 'Camille', face: 0, points: copy(g.profiles[i][2])
});
const make = (...args) => g.profile(draft(...args));
const describe = (r,id) => r.scene + ' / ' + id;
const own = (p, ...ids) => ids.forEach(id => g.buy(p,id));
function step(p,r,id,value,how='accept') {
  const src = describe(r,id);
  const choice = g.scene(r,p).choices.find(q => q.id===id);
  assert.ok(choice && g.available(r,choice), 'Choix indisponible ' + src);
  g.choose(p,r,id,() => {
    assert.ok(Number.isInteger(value) && value>=-3 && value<=4, 'Tirage attendu ' + src);
    return value;
  });
  if (r.draw) {
    r.draw.revealed=true;
    if(how!=='accept') g.settle(p,r,how);
    g.settle(p,r,'accept');
  }
  assert.ok(r.feedback?.text, 'Retour absent ' + src);
  delete r.feedback;
  assert.ok(!r.draw && (r.end || r.scene !== src.split(' / ')[0]), 'Choix non résolu ' + src);
  assert.ok(r.a>=0 && r.a<=100 && r.c>=0 && r.c<=100);
  assert.ok(r.time===null || r.time>=0);
  assert.equal(new Set(r.locks).size,r.locks.length);
  assert.ok(p.coins>=0);
}
function route(p,r,codes,rolls=[]) {
  for (const id of codes.replace(/ /g,'')) {
    const q = g.scene(r,p).choices.find(c=>c.id===id);
    step(p,r,id,q?.stat ? rolls.shift() : undefined);
  }
  assert.equal(rolls.length,0);
}
function ended(p,r,n) {
  assert.equal(r.end?.end,n,r.id+' : dénouement incorrect');
  assert.equal(r.locks.includes(7),n>=4);
  assert.ok(r.end.endTitle && r.end.epilogue && p.archive[r.id][n]);
  if(n>=3) assert.ok(r.end.privateText);
}

function creation() {
  const homes=Object.keys(g.houses);
  assert.equal(homes.length,6); assert.equal(g.profiles.length,6);
  for (const house of homes) for (const i of g.profiles.keys()) {
    const p=make(house,i);
    assert.equal(Object.values(p.base).reduce((a,v)=>a+v,0),27);
    assert.equal(p.coins,100); assert.equal(g.rank(p),'Chevalier');
  }
  for(const points of [{cha:4,emp:2},{cha:1.5,emp:2.5,aud:2},{cha:3},{emp:-1,mys:3,cha:3,aud:1}])
    assert.throws(()=>g.profile({...draft(),points}));
  const p=make();
  assert.deepEqual(copy(p.base),{cha:5,int:3,aud:6,rus:3,emp:3,mys:7});
  g.improve(p,'mys'); assert.equal(p.base.mys,7);
  for (const total of [3,5,8,10]) for (let gap=-4;gap<=6;gap++) {
    const dc=total+gap;
    const good=[-3,-2,-1,0,1,2,3,4].filter(x=>total+x>=dc);
    assert.equal(g.odds(total,dc),100*good.length/8);
  }
  for(let i=0;i<512;i++){
    const c=g.card(); assert.ok(Number.isInteger(c) && c>=-3 && c<=4);
  }
}
function shop() {
  const p=make(), e=g.startRun(p,'E'), b=g.startRun(p,'B');
  own(p,'blue','monocle','map','map');
  assert.equal(p.coins,5); assert.deepEqual(copy(e.bag),['map']); assert.deepEqual(copy(b.bag),[]);
  assert.equal(g.skill(p,e,'cha').total,6); assert.equal(g.skill(p,e,'int').total,4);
  assert.equal(g.skill(p,e,'emp').total,4);
  assert.equal(p.wear,'blue'); assert.equal(p.access,'monocle');
  const snapshot=JSON.stringify(p);
  assert.throws(()=>g.buy(p,'tarot'));
  g.equip(p,'scarf'); own(p,'register','ribbon','renard');
  assert.equal(JSON.stringify(p),snapshot);
  g.equip(p,'monocle'); assert.equal(g.skill(p,e,'int').total,3);
  own(p,'paper'); assert.deepEqual(copy(b.bag),['paper']); assert.equal(p.coins,0);
  for(const [name,n] of g.packs) g.pay(p,n,name);
  assert.equal(p.ledger.reduce((a,v)=>a+v[1],0),p.coins);
  assert.equal(g.skill(p,{id:'B',scene:'B07'},'mys').total,8);
  assert.equal(g.skill(p,{id:'B',scene:'B06'},'mys').total,7);
}
function destiny() {
  for(const gap of [1,2,3,4]) {
    const p=make(),r=g.startRun(p,'E');
    g.choose(p,r,'D',()=>1-gap);
    assert.equal(g.remedies(p,r).length,0);
    g.settle(p,r,'correct'); assert.equal(p.coins,100);
    r.draw.revealed=true;
    const fix=g.remedies(p,r).find(x=>x[0]==='correct');
    if(gap===4){ assert.equal(fix,undefined); continue; }
    assert.equal(fix[2],10+gap*20);
    const resumed=copy(p); const active=resumed.runs.E;
    assert.equal(active.draw.value,1-gap);
    g.choose(resumed,active,'A',()=>assert.fail('Un choix a modifié la carte en cours'));
    g.settle(resumed,active,'correct');
    g.settle(resumed,active,'correct'); g.settle(resumed,active,'reroll');
    assert.equal(resumed.coins,100-fix[2]); assert.equal(active.spent,1);
    assert.equal(active.draw.adjust,gap);
    g.settle(resumed,active,'accept');g.settle(resumed,active,'accept');
    assert.equal(active.scene,'E01'); assert.ok(active.flags.CIEL);assert.equal(resumed.scandal,2);
    const serialized=JSON.stringify(resumed);
    g.choose(resumed,active,'A');assert.equal(JSON.stringify(resumed),serialized);
  }
  const p=make(),r=g.startRun(p,'E');
  for(const id of ['D','C']) {
    g.choose(p,r,id,()=>-1);r.draw.revealed=true;
    g.settle(p,r,'reroll',()=>-3);assert.equal(r.draw.revealed,false);
    r.draw.revealed=true;assert.equal(g.remedies(p,r).length,0);
    g.settle(p,r,'accept'); assert.equal(r.feedback.ok,false);delete r.feedback;
  }
  assert.equal(r.spent,2);assert.equal(p.coins,60);
  g.choose(p,r,'B',()=>-3);r.draw.revealed=true;assert.equal(g.remedies(p,r).length,0);
  own(p,'tarot');
  assert.ok(g.remedies(p,r).some(x=>x[0]==='deck'));
  g.settle(p,r,'deck',()=>4);r.draw.revealed=true;g.settle(p,r,'accept');
  assert.ok(r.deck);assert.equal(r.spent,2);assert.equal(p.coins,25);
}
function ravenshade() {
  let p=make(),r=g.startRun(p,'E');
  step(p,r,'D',1);own(p,'blue','monocle','map');
  route(p,r,'C F F E F',[2,3]);
  assert.ok(!r.bag.includes('map')); assert.equal(p.coins,50);assert.equal(p.level,2);
  g.improve(p,'mys');assert.equal(p.base.mys,8);
  step(p,r,'C',-1,'correct'); assert.equal(p.coins,25);
  assert.equal(r.time,35);
  route(p,r,'D A C A',[2]);assert.equal(r.time,22);
  step(p,r,'C',-2);assert.equal(r.scene,'E10r');assert.equal(r.time,16);
  p=copy(p);r=p.runs.E;route(p,r,'R A E',[2]);
  ended(p,r,5);assert.equal(r.a,90);assert.equal(r.c,80);
  assert.equal(r.time,null);assert.ok(r.won);
  assert.equal(p.coins,200);assert.equal(p.level,4);assert.equal(p.xp,0);
  assert.equal(p.rep,45);assert.equal(g.rank(p),'Chevalier');
  assert.ok(p.owned.includes('register') && p.owned.includes('ribbon'));
  const replay=g.startRun(p,'E');
  assert.ok(replay.bag.includes('map'));
  assert.ok(!replay.flags.CIEL && !replay.clues.length && p.notes.E.length);
  route(p,replay,'E A A A B A A A A A A A A E',[1,1]);
  ended(p,replay,5);assert.equal(p.coins,200);assert.equal(p.rep,45);assert.equal(p.xp,0);
}
function freeRoutes(){
  for(const [i,last] of [...'ADBCE'].entries()){
    const p=make(),r=g.startRun(p,'E');
    route(p,r,'E A A A B A A A A A A A A '+last,[1,1]);ended(p,r,i+1);
    assert.equal(r.a,90);assert.equal(r.c,95);assert.ok(r.won);
  }
  for(const [i,last] of [...'ADCB'].entries()){
    const p=make(),r=g.startRun(p,'B');
    route(p,r,'B A C A B D C B B B B '+last);ended(p,r,i+2);
    assert.equal(r.a,90);assert.equal(r.c,85);assert.ok(r.won);
  }
  const p=make(),r=g.startRun(p,'B');
  route(p,r,'B A C C C D B C A B C D'); ended(p,r,1); assert.ok(!r.won);
  for(const order of ['EB','BE']){
    const player=make();
    for(const id of order) {
      const current=g.startRun(player,id);
      if(id==='E')route(player,current,'E A A A B A A A A A A A A E',[1,1]);
      else route(player,current,'B A C A B D C B B B A B');
      ended(player,current,5);
    }
    assert.equal(player.level,5);assert.equal(player.xp,200);assert.equal(player.coins,500);
    assert.equal(player.rep,80);assert.ok(player.owned.includes('renard'));
  }
}
function walk() {
  // Graine fixe et choix uniformes parmi les actions accessibles. Test de couverture, pas de comportement humain.
  let seed=2175;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const chooseIndex=n=>Math.floor(random()*n);
  const hit=new Set();
  for(let trial=0;trial<720;trial++){
    const p=make(Object.keys(g.houses)[trial%6],chooseIndex(6));
    if(random()<.5)own(p,'monocle','map','roses','paper','print');
    const r=g.startRun(p,random()<.5?'E':'B');
    for(let n=0;n<20&&!r.end;n++){
      const sc=g.scene(r,p);
      hit.add(r.scene);
      assert.ok(existsSync(join(root, 'assets', (sc.art || r.scene)+'.webp')), 'Illustration absente '+r.scene);
      assert.ok(sc.title && sc.body && !JSON.stringify(sc).includes('undefined'));
      const qs=sc.choices.filter(q=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0));
      assert.ok(qs.length,'Impasse '+r.scene);
      step(p,r,qs[chooseIndex(qs.length)].id,chooseIndex(8)-3);
    }
    assert.ok(r.end && r.end.end>=1 && r.end.end<=5);
  }
  console.log('720 parties simulées sans impasse, '+hit.size+' nœuds explorés.');
}
for(const fn of [creation,shop,destiny,ravenshade,freeRoutes,walk]){fn();console.log('OK', fn.name);}
