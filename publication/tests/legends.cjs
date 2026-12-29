'use strict';
// node tests/legends.cjs — contrôles de parcours sans achat et sans hasard
const {readFileSync,existsSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname+'/../public/pilot/',ctx=vm.createContext({});
for(const file of ['influence','game','dantes','heathcliff','casanova','cecilia'])vm.runInContext(readFileSync(root+file+'.js','utf8'),ctx);
const g=vm.runInContext('({houses,profiles,profile,startRun,scene,choose,canMeetC,settle,skill,odds,available})',ctx);
const make=house=>g.profile({house,face:2,points:g.profiles[5][2],name:'Test'});
const gold={M:'ACABBBBBABBBAE',H:'BAABCAABBBAD',G:'CBDABCABDABCADC'};
function play(p,id,path){
 const r=g.startRun(p,id);
 for(const a of path){
 const s=g.scene(r,p),choice=s.choices.find(q=>q.id===a);
 assert.ok(choice&&!choice.locked,r.scene+' '+a);
 g.choose(p,r,a,()=>{assert.equal(id,'M');return 4});
 if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}assert.ok(r.feedback);delete r.feedback;
 }
 return r;
}
let runs=0;
for(const house of Object.keys(g.houses)){
 for(const id of Object.keys(gold)){
 const p=make(house),r=play(p,id,gold[id]);
 assert.equal(r.end.end,5);assert.equal(r.locks.length,7);assert.ok(r.won&&g.canMeetC(p));
 assert.equal(p.owned.length,1);const first=p.coins;
 play(p,id,gold[id]);assert.equal(first,p.coins);
 const item=g.startRun(p,'C');item.scene='C03';assert.ok(!g.scene(item,p).choices[0].locked);
 const ends=new Set();
 for(const a of id==='M'?'ABCDE':id==='H'?'ABCDE':'ABCDEF'){
 const alt=play(make(house),id,gold[id].slice(0,-1)+a);
 ends.add(alt.end.end);runs++;
 }
 if(id==='H'){ends.add(play(make(house),id,gold.H.slice(0,-2)+'CC').end.end);runs++}
 assert.equal(ends.size,5,id);
 }
}
const p=make('Vesper');
for(const id of Object.keys(gold))play(p,id,gold[id]);
assert.deepEqual([...p.owned],['skiff','heather','die']);
assert.ok(play(make('Clairval'),'G',gold.G.replace('ABCADC','ABCBDC')).end.end<4);
console.log('OK · '+runs+' fins jouées dans les six Maisons, sept serrures sans achat, gains uniques, prêt à Cécilia.');
let seed=8867;
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(const id of ['M','H','G']){
 const visited=new Set(),ends=[0,0,0,0,0,0];
 for(let z=0;z<1000;z++){
 const p=make(Object.keys(g.houses)[z%6]),r=g.startRun(p,id);
 while(!r.end){
 assert.ok(r.history.length<17);const s=g.scene(r,p);
 visited.add(r.scene);assert.ok(existsSync(root+'assets/'+s.art+'.webp'));
 assert.ok(s.body&&!s.body.includes('undefined'));
 const a=s.choices.filter(q=>g.available(r,q)&&(!q.stat||g.odds(g.skill(p,r,q.stat,q).total,q.dc)>0));
 assert.ok(a.length);
 g.choose(p,r,a[Math.floor(rand()*a.length)].id,()=>Math.floor(8*rand())-3);
 if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
 assert.ok(r.feedback&&r.feedback.text);delete r.feedback;
 }
 ends[r.end.end]++;
 }
 assert.equal(visited.size,15);console.log(id+' · 1 000 itinéraires aléatoires, fins 1–5',ends.slice(1));
}
