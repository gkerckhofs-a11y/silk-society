'use strict';
// Audit local reproductible. Les joueurs simulés connaissent une partie du chemin.
// Chaque scénario reprend les mêmes aléas indexés par récit, profil et scène.
// node tests/difficulte.cjs > difficultes.json
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=path.resolve(__dirname,'../public/pilot'),m=vm.createContext({});
const reference=fs.readFileSync(path.join(__dirname,'portraits.cjs'),'utf8');
const read=k=>vm.runInContext(reference.match(new RegExp('const '+k+'=(.+);'))[1].replace(/^(.+)$/,'($1)'),m);
const paths=read('paths');
for (const name of read('files'))vm.runInContext(fs.readFileSync(path.join(src,name+'.js'),'utf8'),m);
const g=vm.runInContext('({profile,profiles,houses,storyIds,stories,goods,buy,requiredLevel,scene,choose,available,skill,odds,remedies,settle,startRun})',m);
const keys=Object.keys(g.houses),stats={},N=1800;
const CODES=['none','reserve','pack','equip','one','pure','outfit','hint'];
const init=()=>({heart:0,exception:0,passion:0,rolls:0,failedRolls:0,rescuedRuns:0,paid:0,coins:0,failWithoutFailedRoll:0,nonRomance:0,intrigueOnly:0,noFinal:0});
function player(id,j){
 const p=g.profile({name:'Camille',face:1,house:keys[j%6],points:g.profiles[Math.floor(j/6)%6][2]});
 // Cécilia isolée après le don d’Eleanor, statistiques et budget ramenés à ceux du départ.
 if(id==='C'){p.earned.Eheart=true;p.owned.push('ribbon')}
 return p;
}
function opts(p,r){return g.scene(r,p).choices.filter(q=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0))}
function planned(id){
 const p=player(id,29),r=g.startRun(p,id),local=new Map(),route=paths[id];
 for(const c of route){
  local.set(r.scene,c);g.choose(p,r,c,()=>4);
  if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
  if(!r.feedback)throw Error(id+' '+r.scene+' '+c);
  delete r.feedback;
 }
 if(r.end?.end!==5)throw Error(id+' final');return local;
}
function rand(seed,scene,index){
 let x=(seed+Math.imul(index+3,0x9E3779B9))|0;
 for(let i=0;i<scene.length;i++)x=Math.imul(x^scene.charCodeAt(i),16777619);
 x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
 return ((x^(x>>>16))>>>0)/4294967296;
}
const refusal=new Set(['FRIEND','PALS','DISTANCE','STOP','WALK']);
function play(id,j,mode,plan,counts){
 const p=player(id,j);
 if(mode==='pack'||mode==='equip')p.coins+=130;
 if(mode==='equip'||mode==='outfit')for(const k of ['blue','compass'])g.buy(p,k);
 const r=g.startRun(p,id);
 let draws=0,miss=0,aid=0,paid=0,spent=0,end=0,hintUsed=false;
 const seed=363391+j*7919+id.charCodeAt(0)*10000019;
 const deviation=Math.floor(rand(seed,'one',0)*(plan.size-1));
 for(let step=0;step<40&&!r.end;step++){
  const sn=r.scene,valid=opts(p,r),want=plan.get(sn);
  const candidates=valid.filter(q=>q.id!=='Z'&&!q.ok.flags?.some(f=>refusal.has(f)));
  const set=candidates.length?candidates:valid;
  let q=set.find(q=>q.id===want);
  // Mesurer la possibilité d’obtenir le cœur, même si on peut aussi prendre congé.
  if(set.every(v=>v.ok.end))q=set.slice().sort((a,b)=>b.ok.end-a.ok.end)[0];
  else {
   const other=set.filter(t=>t.id!==want);
   const preferred=q;
   if(other.length&&(!q||(mode==='one'?step===deviation:mode!=='pure'&&rand(seed,sn,1)<.25)))q=other[Math.floor(rand(seed,sn,2)*other.length)];
   if(mode==='hint'&&!hintUsed&&preferred&&q!==preferred&&!q.stat&&!preferred.stat){
    q=preferred;hintUsed=true;
   }
  }
  if(!q)throw Error('Choix manquant '+id+' '+sn);
  const roll=n=>Math.floor(8*rand(seed,sn,n))-3;
  g.choose(p,r,q.id,()=>roll(3));
  if(r.draw){
   draws++;r.draw.revealed=true;
   if(r.draw.total+r.draw.value<r.draw.q.dc){
    miss++;
    if(['reserve','pack','equip','outfit','hint'].includes(mode)){
     const options=g.remedies(p,r).filter(v=>v[2]<=p.coins);
     const o=['correct','nacre','token','reroll'].map(k=>options.find(v=>v[0]===k)).find(Boolean);
     if(o){
      aid++;if(o[2]){paid++;spent+=o[2]}
      g.settle(p,r,o[0],()=>roll(4));r.draw.revealed=true;
     }
    }
   }
   g.settle(p,r,'accept');
  }
  if(!r.feedback)throw Error('Choix ignoré '+sn);
  delete r.feedback;
 }
 end=r.end?.end||0;
 counts.heart+=+(end>=4);counts.exception+=+(end===5);counts.passion+=+(end===3);
 counts.rolls+=draws;counts.failedRolls+=miss;counts.rescuedRuns+=+(aid>0);counts.paid+=paid;counts.coins+=spent;
 counts.failWithoutFailedRoll+=+(end<4&&!miss);counts.nonRomance+=+(end===1||end===2);
 counts.intrigueOnly+=+(end<4&&r.won);counts.noFinal+=+!end;
 return end;
}
for(const id of g.storyIds){
 const plan=planned(id),d=stats[id]={name:g.stories[id].name,n:N};for(const k of CODES)d[k]=init();
 d.equipPlus=0;d.equipMinus=0;d.diff=0;d.freeplus=0;d.extraplus=0;d.extraminus=0;
 for(let j=0;j<N;j++){
  const [none,reserve,pack,equip,one,pure,outfit,hint]=CODES.map(mode=>play(id,j,mode,plan,d[mode]));
  d.equipPlus+=+(equip>=4&&outfit<4);d.equipMinus+=+(equip<4&&outfit>=4);
  if(none<4&&reserve>=4)d.freeplus++;
  d.diff+=+(reserve!==pack);d.extraplus+=+(reserve<4&&pack>=4);d.extraminus+=+(reserve>=4&&pack<4);
 }
 console.error(id,...CODES.map(k=>d[k].heart),d.diff);
}
console.log(JSON.stringify(stats,null,1));
