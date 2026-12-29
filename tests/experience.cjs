'use strict';
// V0.36 · Effet de la progression sur les tests de talent et sur la conquête.
// Reproduire depuis la racine du jeu : node tests/experience.cjs > Audit/experience-V036.json
// Le tirage des choix et des cartes reprend le modèle « none » de difficulte.cjs.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const src=path.resolve(__dirname,'../public/pilot'),m=vm.createContext({});
const reference=fs.readFileSync(path.join(__dirname,'portraits.cjs'),'utf8');
const read=k=>vm.runInContext('('+reference.match(new RegExp('const '+k+'=(.+);'))[1]+')',m);
const paths=read('paths');
for (const name of read('files'))vm.runInContext(fs.readFileSync(path.join(src,name+'.js'),'utf8'),m);
const g=vm.runInContext('({profile,profiles,houses,storyIds,stories,goods,buy,improve,requiredLevel,scene,choose,available,skill,odds,settle,startRun})',m);
const houses=Object.keys(g.houses),H=houses.length*g.profiles.length, N=H*50;
assert.equal(H,36);
const route='VFNPBLKHSDJXCYGR', basic=['blue','line3x1','line2x5','line4x4'],
      gala=['line1x7','line3x8','line2x8','line4x15'];
const modes={
 start:{level:1,spent:0,kit:[]},
 lvl8Hold:{level:8,spent:0,kit:[]},
 lvl8:{level:8,spent:7,kit:[]},
 lvl8Kit:{level:8,spent:7,kit:basic},
 lvl15Hold:{level:15,spent:0,kit:[]},
 lvl15:{level:15,spent:14,kit:[]},
 lvl15Kit:{level:15,spent:14,kit:basic},
 lvl15Gala:{level:15,spent:14,kit:gala}
};
const priorCount={1:0,8:4,15:14};
const comparisons=[['start','lvl8Hold'],['lvl8Hold','lvl8'],['lvl8','lvl8Kit'],['start','lvl15Hold'],
 ['lvl15Hold','lvl15'],['lvl15','lvl15Kit'],['lvl15','lvl15Gala'],['start','lvl8'],['start','lvl15']];
function history(id,level){return route.replace(id,'').slice(0,priorCount[level])}
function player(j){
 return g.profile({name:'Camille',face:1,house:houses[j%houses.length],points:g.profiles[Math.floor(j/houses.length)%g.profiles.length][2]});
}
function base(id,j){
 const p=player(j);
 // Dans la seule comparaison de départ de Cécilia, même prérequis que dans difficulte.cjs.
 if(id==='C'){p.earned.Eheart=true;p.owned.push('ribbon')}
 return p;
}
function build(id,j,level){
 if(level===1)return base(id,j);
 const p=player(j);
 // Obtenir les niveaux et les cadeaux par le moteur, sans tirage imposé, ni édition d'XP.
 for(const code of history(id,level)){
  const r=g.startRun(p,code);
  for(const a of paths[code]){
   g.choose(p,r,a,()=>{throw Error('Tirage inattendu en préparation')});
   assert.ok(r.feedback,code+' '+r.scene+' '+a);
   delete r.feedback;
  }
  assert.equal(r.end.end,5);
 }
 assert.equal(p.level,level);
 assert.equal(p.points,level-1);
 assert.equal(p.coins,level===8?875:2550);
 assert.equal(Object.keys(p.master).length,0);
 assert.ok(!p.runs[id]);
 return p;
}
function spend(p,n){
 // Renforcer le talent le plus faible en premier. Égalités dans l'ordre des six talents du moteur.
 for(let i=0;i<n;i++){
  const min=Math.min(...Object.values(p.base));
  const k=Object.keys(p.base).find(x=>p.base[x]===min);
  const old=p.points;
  g.improve(p,k);assert.equal(p.points,old-1);
 }
}
// L'archive des parcours terminés n'est pas réécrite pendant ce test. Chaque scénario a de nouvelles
// copies des valeurs modifiables, mêmes cœurs, mêmes inventaire et rang au même niveau.
function clone(p){
 return {...p,runs:{},notes:{},archive:{},base:{...p.base},master:{...p.master},earned:{...p.earned},
  owned:[...p.owned],ledger:[...p.ledger]};
}
function opts(p,r){return g.scene(r,p).choices.filter(q=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0))}
function planned(id){
 const p=base(id,29),r=g.startRun(p,id),local=new Map(),route=paths[id];
 for(const c of route){
  local.set(r.scene,c);g.choose(p,r,c,()=>4);
  if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
  assert.ok(r.feedback,id+' '+r.scene+' '+c);
  delete r.feedback;
 }
 assert.equal(r.end?.end,5);return local;
}
function rand(seed,scene,index){
 let x=(seed+Math.imul(index+3,0x9E3779B9))|0;
 for(let i=0;i<scene.length;i++)x=Math.imul(x^scene.charCodeAt(i),16777619);
 x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
 return ((x^(x>>>16))>>>0)/4294967296;
}
const refusal=new Set(['FRIEND','PALS','DISTANCE','STOP','WALK']);
function play(id,j,prepared,plan,d){
 const p=clone(prepared),r=g.startRun(p,id);
 let miss=0;
 const seed=363391+j*7919+id.charCodeAt(0)*10000019;
 for(let step=0;step<40&&!r.end;step++){
  const sn=r.scene,valid=opts(p,r),want=plan.get(sn);
  const candidates=valid.filter(q=>q.id!=='Z'&&!q.ok.flags?.some(f=>refusal.has(f)));
  const set=candidates.length?candidates:valid;
  let q=set.find(q=>q.id===want);
  if(set.every(v=>v.ok.end))q=set.slice().sort((a,b)=>b.ok.end-a.ok.end)[0];
  else {
   const other=set.filter(t=>t.id!==want);
   if(other.length&&(!q||rand(seed,sn,1)<.25))q=other[Math.floor(rand(seed,sn,2)*other.length)];
  }
  assert.ok(q,id+' '+sn);
  g.choose(p,r,q.id,()=>Math.floor(8*rand(seed,sn,3))-3);
  if(q.stat){
   d.skillChecks++;
   if(!r.draw)d.automaticSuccess++;
   else{
    d.draws++;r.draw.revealed=true;
    if(r.draw.total+r.draw.value<r.draw.q.dc){miss++;d.failedDraws++}
    g.settle(p,r,'accept');
   }
  }
  assert.ok(r.feedback,'Choix ignoré '+sn);
  delete r.feedback;
 }
 const end=r.end?.end;
 assert.ok(end>=1&&end<=5,id+' fin');
 d.runs++;d.heart+=+(end>=4);d.exception+=+(end===5);
 d.noHeartNoFailedDraw+=+(end<4&&!miss);d.runsWithFailedDraw+=+(miss>0);
 return end;
}
const codes=Object.keys(modes), init=()=>({runs:0,heart:0,exception:0,skillChecks:0,
 automaticSuccess:0,draws:0,failedDraws:0,noHeartNoFailedDraw:0,runsWithFailedDraw:0});
const empty=()=>Object.fromEntries(codes.map(k=>[k,init()]));
const paired=()=>Object.fromEntries(comparisons.map(([a,b])=>[a+'-'+b,{gained:0,lost:0}]));
const story={},totals=empty(),changes=paired(),example={};
for(const id of g.storyIds){
 const plan=planned(id),d=story[id]={name:g.stories[id].name,prior8:history(id,8),prior15:history(id,15),
   results:empty(),changes:paired()};
 const profiles=Array.from({length:H},(_,j)=>{
  const previous=Object.fromEntries([1,8,15].map(l=>[l,build(id,j,l)]));
  return Object.fromEntries(codes.map(k=>{
   const mode=modes[k],p=clone(previous[mode.level]);spend(p,mode.spent);
   for(const item of mode.kit)g.buy(p,item);
   if(id==='Y'&&p.house==='Vesper'&&Math.floor(j/6)===2){
    const t=clone(p),r=g.startRun(t,id);
    const q=g.scene(r,t).choices.find(a=>a.id==='D');
    const skill=g.skill(t,r,q.stat,q).total;
    example[k]={skill,dc:q.dc,chance:g.odds(skill,q.dc),balance:t.coins};
   }
   return [k,p];
  }));
 });
 for(let j=0;j<N;j++){
  const outcomes={};
  for(const k of codes)outcomes[k]=play(id,j,profiles[j%H][k],plan,d.results[k]);
  for(const [a,b] of comparisons){
   const o=d.changes[a+'-'+b];
   o.gained+=+(outcomes[a]<4&&outcomes[b]>=4);o.lost+=+(outcomes[a]>=4&&outcomes[b]<4);
  }
 }
 for(const k of codes){
  const row=d.results[k];assert.equal(row.runs,N);
  assert.equal(row.skillChecks,row.draws+row.automaticSuccess);
  for(const metric of Object.keys(row))totals[k][metric]+=row[metric];
 }
 for(const [a,b] of comparisons){
  const key=a+'-'+b,o=d.changes[key];
  assert.equal(o.gained-o.lost,d.results[b].heart-d.results[a].heart);
  changes[key].gained+=o.gained;changes[key].lost+=o.lost;
 }
 console.error(id,...codes.map(k=>d.results[k].heart));
}
const kitDetails=kit=>kit.map(k=>({item:k,name:g.goods[k][0],cost:g.goods[k][1],stats:g.goods[k][3]}));
const result={description:'V0.36 · Historiques obtenus par le jeu, sans recours ni aides. Même stratégie de choix à tous les niveaux.',
 nPerStory:N,profiles:H,variants:modes,items:{basic:kitDetails(basic),gala:kitDetails(gala)},
 totals,changes,lazareY00D_VesperRomantique:example,story};
console.log(JSON.stringify(result,null,1));
