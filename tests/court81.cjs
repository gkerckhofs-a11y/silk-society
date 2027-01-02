'use strict';
const assert=require('node:assert/strict');
const e=require('../server/court81/engine.cjs');
const member=(id,root=id,parent='')=>({...e.fresh(id,'Clairval',root,parent),visible:true,available:true,taste:0});
const a=member('a'),b=member('b'),k=member('k','a','a'),all=[a,b,k];
e.refresh(k,['F11']);e.ranks(all);assert.equal(a.bonus,30);
const send={action:'send',item:0,gift:false};
assert.throws(()=>e.change(a,k,send,0));
e.change(a,b,send,0);
assert.throws(()=>e.change(a,b,send,1));
assert.equal(e.view(a,all,1).people[0].out.value,0);
const react=(reply,t=0)=>e.change(b,a,{action:'respond',reply,seq:a.links.b.seq},t);
react('no');assert.equal(a.links.b.score,0);
e.change(a,b,{...send,gift:true},0);react('like');assert.equal(a.links.b.score,12);assert.equal(b.gifts.length,1);
assert(e.state(a.links.b,10*e.DAY).value<24);
e.change(a,b,send,0);react('love');
assert.throws(()=>e.change(a,b,send,0));
for(let i=0;i<3;i++){e.change(a,b,send,e.DAY);react('love',e.DAY)}
assert.equal(a.links.b.status,'ask');assert.equal(a.points,0);
const answer={action:'heart',reply:'yes',seq:a.links.b.seq};
e.change(b,a,answer,e.DAY);assert.equal(a.points,30);
assert.throws(()=>e.change(b,a,answer,e.DAY));assert.throws(()=>e.change(a,b,send,e.DAY));
assert(!b.links.a);e.change(b,a,send,e.DAY);
e.change(a,b,{action:'report'},e.DAY);
assert(!e.view(b,all,e.DAY).people.some(z=>z.id==='a'));assert.throws(()=>e.change(b,a,send,2*e.DAY));
const n=member('n');e.ranks([n]);
const choose=(npc,step,pick)=>e.change(n,null,{action:'story',npc,step,pick},0);
assert.throws(()=>choose(5,0,0));choose(0,0,1);assert.equal(n.tales[0],0);
['010','101','110','001','100','011'].forEach((seq,i)=>{[...seq].forEach((v,j)=>choose(i,j,+v));assert.throws(()=>choose(i,2,+seq[2]))});
assert.equal(n.laurels,1140);assert.equal(n.highest,6);
e.refresh(n,[...'WFVLKGHODPNTMREBJSXCYA'].map(v=>v+'15'));e.ranks([n]);assert(n.sovereign);
const rivals=[n,...Array.from({length:5},(_,i)=>({...n,id:'r'+i}))];e.ranks(rivals);
assert.equal(rivals.filter(r=>r.tier===5).length,3);assert.equal(rivals.filter(r=>r.tier===6).length,1);
console.log('Court 81 · prestige, gifts, cooldown, consent, branches, limits, rivals, six fictional hearts OK');
const vm=require('node:vm'),fs=require('node:fs');
const sandbox={data:{},persist(){},engine81:e};
const runtime=vm.runInNewContext(fs.readFileSync('android/web/court81.js','utf8')+';Court81',sandbox);
const person={member:'samplemember',house:'Clairval'};
function solo(action='view',step=0,pick=0){return runtime.solo(person,{action,npc:0,step,pick,books:[]})}
assert(solo().privateOnly);
assert.equal(solo('story',0,1).me.tales[0],0);
for(const [i,pick] of [0,1,0].entries())solo('story',i,pick);
assert.equal(solo().me.laurels,80);
assert.equal(sandbox.data.trail81.moves.length,3);
const syncTarget=e.fresh(person.member,person.house,person.member,'');
for(const op of sandbox.data.trail81.moves)e.change(syncTarget,null,op,Date.now());
assert.equal(syncTarget.laurels,80);
assert.equal(runtime.solo({...person,member:'othermember'},{action:'view',books:[]}).me.laurels,0);
console.log('Salon privé · reprise et séparation des profils OK');
const pref={data:{p:{}},firstGender38:p=>p.gender==='women'?'men':p.gender==='men'?'women':'all'};
const deck=vm.runInNewContext(fs.readFileSync('android/web/nobles81.js','utf8')+';({nobles81,style82,houses82,target82})',pref);
assert.equal(new Set(deck.houses82).size,6);
for(const english of [false,true]){
 pref.lang48=(fr,en)=>english?en:fr;
 for(const gender of ['women','men',undefined]){
  pref.data.p.gender=gender;
  pref.data.opposite82=true;
  const rows=deck.nobles81();
  assert.equal(rows.length,6);
  rows.forEach((v,i)=>{
   assert.equal(deck.style82(i),gender==='men'?'f':gender==='women'?'m':i%2?'f':'m');
   assert.equal(v.length,7);
   assert(v.slice(3,6).every(a=>a.length===4));
  });
  assert.equal(rows[0][0],gender==='men'?'Garance de Bréval':'Tristan de Bréval');
  assert.equal(rows[5][0],gender==='women'?'Amaury de Varenne':'Héloïse de Varenne');
  pref.data.opposite82=false;
  assert.equal(deck.target82(),'all');
 }
}
console.log('Choix privé, six Maisons et variantes FR/EN OK');
const left=member('left'),right=member('right');
left.personal=right.personal=true;
const msg={...send,text:'Bonjour'};
assert.throws(()=>e.change(left,right,{...msg,text:'x'.repeat(241)},0));
for(let day=0;day<8;day++){
 e.change(left,right,msg,day*e.DAY);
 e.change(right,left,{action:'respond',seq:left.links.right.seq,reply:'no'},day*e.DAY)
}
assert.equal(left.links.right.history.length,6);
assert.equal(left.links.right.score,0);
e.change(left,right,{...msg,gift:true},9*e.DAY);
assert.equal(left.links.right.offer.text,'Bonjour');
e.change(right,left,{action:'respond',seq:left.links.right.seq,reply:'stop'},9*e.DAY);
assert.throws(()=>e.change(right,left,msg,10*e.DAY));
console.log('Missives, dédicaces, historique, refus et arrêt réciproque OK');
{
 const u=member('duelist'),v=member('guest'),pair=[u,v];
 u.house='Vesper';v.house='Bellamy';e.ranks(pair);
 const hand=(...ids)=>ids.map(k=>({k,base:6,gear:2}));
 const invite={...send,hand:hand(2),bluff:3,duel:true,replay:true};
 const defend={action:'parry',hand:hand(5),seq:1,replay:true};
 const own=()=>u.links.guest;
 e.change(u,v,invite,0);
 const seen=e.view(v,pair,1).people[0].incoming.offer;
 assert.equal(seen.shown,3);assert.equal(seen.hint,2);assert(!seen.hand);
 assert.throws(()=>e.change(v,u,{...defend,hand:hand(6)},1));
 e.change(v,u,defend,1,()=>0);
 assert.equal(own().table84.rounds[0].b.extra,1);
 const roll={action:'redraw',index:0,seq:2,outgoing:true};
 e.change(u,v,roll,2,()=>4);
 assert.throws(()=>e.change(u,v,roll,2));
 e.change(v,u,{...roll,outgoing:false,index:-1},3);
 assert.equal(own().score,15);assert.equal(own().result84.balance,3);
 e.change(u,v,invite,4);e.update84(pair,4+2*e.DAY);
 assert(!own().offer);assert.equal(own().score,15);
 e.change(v,null,{action:'wishlist',wishes:['sage']},5+2*e.DAY);
 const parcel={...send,gift:true,stock:'sage',owned:true,donate:true};
 const day=3*e.DAY;
 assert.throws(()=>e.change(u,v,{...parcel,stock:'ribbon'},day));
 e.change(u,v,parcel,day);
 const accept={action:'respond',reply:'like',seq:own().seq,canReceive:true};
 e.change(v,u,accept,day);
 assert.throws(()=>e.change(v,u,accept,day));
 assert.equal(v.parcels84.length,1);assert.equal(own().gift84,2);assert.equal(own().score,30);
 e.change(u,v,invite,day);
 const cards=[4,-3];
 e.change(v,u,{...defend,replay:false,seq:own().seq},day,()=>cards.shift());
 assert.equal(own().score,55);assert.equal(own().status,'ask');
 assert.throws(()=>e.change(u,v,{...invite,hand:hand(1,1,1)},day));
 e.change(u,v,{...invite,hand:hand(1,3,5)},day);
 const final=[4,-2,3,-2,-1,2];
 e.change(v,u,{...defend,replay:false,seq:own().seq,hand:hand(0,1,2)},day,()=>final.shift());
 assert.equal(u.points,30);assert(!own().won);assert(own().final84);
 assert.throws(()=>e.change(u,v,{...invite,hand:hand(0,2,4)},day+e.DAY));
 e.change(v,u,{action:'heart',seq:own().seq,reply:'yes'},day);
 const consent={action:'scene',outgoing:true,seq:own().seq};
 e.change(u,v,consent,day);assert(!own().result84.scene);
 e.change(v,u,{...consent,outgoing:false},day);assert(own().result84.scene);
 e.change(v,u,parcel,day);e.update84(pair,day+2*e.DAY);
 assert.equal(v.parcels84[1].key,'sage');
 e.change(v,u,{...parcel,donate:false},day+3*e.DAY);
 e.change(u,v,{action:'block'},day+3*e.DAY);
 assert.equal(v.parcels84[2].refund,25);
 assert.equal(Object.keys(e.catalogue84).length,85);
 console.log('Duel, bluff, parade, délai, relance, cadeau, finale et double accord OK')
}
