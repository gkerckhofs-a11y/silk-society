// Exercise both packaged engines offline. No network, player account or real currency.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||'android/build/bundled';
const stub={addEventListener(){},showModal(){},close(){}};
const ctx=vm.createContext({document:{...stub,querySelector(){return stub}},localStorage:{getItem(){return null}},console,assert,crypto:require('crypto').webcrypto,...stub,SilkLanguage:{current:()=>process.argv[3]||'fr',locale:()=>process.argv[3]||'fr'},Shelf44:{serial:id=>false,source:id=>'assets/'+id+'.webp',patch:(r,s)=>s}});
ctx.window=ctx;
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
for(const [,f] of read('index.html').matchAll(/src="(.*?)"/g)){
 const file=f.split('?')[0];
 if(file==='eleanor.js')ctx.on=true;
 if(ctx.on||file.startsWith('en42-'))vm.runInContext(read(file),ctx);
 if(file==='game.js')break
}
vm.runInContext(read('cloud.js'),ctx);
vm.runInContext(read('ui.js').split('\nrestoreJournal38();')[0],ctx);
vm.runInContext(`(()=>{

const lang=lang48('fr','en');
const mk=()=>profile({name:'Sam',house:'Bellamy',points:{cha:3,int:3},face:0});
Object.assign(Shelf44,{badge:()=>'',month:()=>null,list:()=>storyIds,record:()=>null})
if(!String(art).includes('Shelf44')&&!String(invitations30).includes('Shelf44'))delete window.Shelf44;
let p=data.p=mk();assert.equal(p.coins,80);assert.equal(p.ledger[0][1],80);
assert.equal(Books69.price(p,'F'),15);assert.equal(Books69.price(p,'L'),25);
assert.equal(Books69.price(p,'K'),45);assert.equal(Books69.price(p,'R'),80);
assert(Hearts72.gate(p,'R'));assert(!Books69.buy(p,'R',false,80));
const all=Hearts72.home(p);
for(const id of 'JSCXYA'){
 const note=Books69.teaser(id);
 assert(note.includes('Coming soon')&&all.includes(note)&&!note.includes('data-do='));
 assert.equal(Books69.onward(p,id),note);
}
assert.equal(all.split('data-heart=').length,23);assert(!/undefined|NaN|Gratuit|Sagas/.test(all));
assert(all.lastIndexOf('data-heart=')<all.indexOf('class="legends73"'));
assert.equal(all.split('class="need74"').length-1,16);
for(const id of storyIds){
 if(!Hearts72.gate(p,id))continue;
 Hearts72.locked(p,id);assert(!/undefined|NaN|data-do="buy69"/.test(modal.innerHTML));
 assert(modal.innerHTML.includes('available74'));assert(modal.innerHTML.includes('boudoir'));
 Hearts72.publicInfo(id,'');assert(!modal.innerHTML.includes('begin:'+id));
}
p.coins=15;Hearts72.available(p);
assert.equal(modal.innerHTML.split('class="choice74"').length-1,6);
assert(modal.innerHTML.includes(lang==='fr'?'Il manque 10 perles':'Short by 10 pearls'));
p.coins=80;
assert.equal(all.split('class="soon72"').length,17);
assert(Books69.buy(p,'F',false,80));assert.equal(p.coins,65);
const testRun=startRun(p,'F');
for(const c of 'BACDBDACBDACDBA'){choose(p,testRun,c,()=>-3);delete testRun.feedback}
assert.equal(p.coins,138);assert.equal(p.level,4);assert(p.earned.Fheart);
p=data.p=mk();p.coins=500;
const list=visible29(p,{gender:'all',progress:'all',group:'sagas'});
assert.equal(list.length,16);
assert.equal(Books69.shelf(p,list).split('data-saga=').length,17);
for(const id of storyIds)assert(!cover28(p,id).includes('undefined'));
for(const id of storyIds)assert(Hearts72.cost(id)>0);
assert(!Hearts72.gate(p,'F'));assert(Hearts72.gate(p,'K'));assert(Hearts72.gate(p,'W'));
assert.equal(storyIds.filter(id=>!Hearts72.gate(p,id)).length,6);
p.level=4;assert(Hearts72.gate(p,'K'));p.base.mys=4;p.wear='velvet';assert(!Hearts72.gate(p,'K'));assert(Hearts72.gate(p,'W'));
p.level=6;p.base.rus=8;assert(Hearts72.gate(p,'W'));p.rep=50;assert(!Hearts72.gate(p,'W'));assert(Hearts72.gate(p,'G'));
p.level=9;p.base.cha=9;assert(Hearts72.gate(p,'G'));
const elite=JSON.parse(JSON.stringify(p));
for(const id of 'FVAL')elite.earned[id+'heart']=true;
assert(!Hearts72.gate(elite,'G'));elite.base.rus=9;assert(Hearts72.gate(elite,'R'));
elite.rep=100;assert(!Hearts72.gate(elite,'R'));
elite.level=15;elite.wear='line1x7';
for(const id of 'KDPGNE')elite.earned[id+'heart']=true;
assert(Hearts72.goals(elite).every(x=>x[1]));
assert.equal(Hearts72.goals(null).filter(x=>x[1]).length,0);
assert(!storyIds.includes('prince73'));assert(!storyIds.includes('comtesse73'));
p.level=1;p.wear='city';assert(Hearts72.gate(p,'K'));
p.library69={K:true};assert(!Hearts72.gate(p,'K'));delete p.library69.K;
p.earned.Fheart=true;p.earned.Vheart=true;assert(!Hearts72.gate(p,'W'));assert(Hearts72.gate(p,'G'));
const first='L';assert(!Books69.buy(p,first,false,490));assert(Books69.buy(p,first,false,500));assert.equal(p.coins,475);
assert(!Books69.buy(p,first,false,475));
for(const id of 'FVLKGHOD'){
 assert(!Books69.buy(p,id,true,p.coins));
 for(let k=1;k<=5;k++)for(let j=1;j<=5;j++)for(let route=0;route<4;route++){
  const cost='KG'.includes(id)?180:150;
  p.coins=cost-1;p.books69={};p.runs[id]={id,end:{end:k},flags:{}};
  assert(!Books69.buy(p,id,true,cost-1));p.coins=300;
  assert(Books69.buy(p,id,true,300));assert.equal(p.coins,300-cost);
  assert(!Books69.buy(p,id,true,300-cost));
  let r=p.books69[id];
  const move=c=>{assert(!Books69.read(p,id).includes('undefined'),id+r.i);assert(Books69.move(id,r,String(c),String(r.step)),id+r.i+' '+c);r=p.books69[id]=JSON.parse(JSON.stringify(r))};
  const picks=id==='D'?{1:route%2,2:1,4:route>>1,7:1,11:2,16:route%2}:id==='O'?{2:1,4:route%2,5:1,10:1,11:route>>1,14:1,16:route%2}:id==='H'?{4:route%2,11:route>>1,16:route%2}:id==='F'?{4:route%2,15:route>>1,16:j===2?1:0}:id==='V'?{1:1,2:route%2,6:1,12:route>>1,13:route>>1,17:j===2?1:0}:{4:route%2,[id==='K'?10:11]:route>>1,16:j===2?1:0};
  if(id==='G')picks[12]=1;
  if(id==='F')picks[6]=1;
  if(id==='H')picks[0]=1;
  if(id==='L'){picks[2]=1;picks[12]=1}
  if(id==='K'){picks[3]=1;picks[15]=1}
  for(let n=0;n<(id==='V'?18:17);n++){move(picks[n]||0);assert(r.reply);move('continue')}
  assert.equal(r.locks.length,7);move(j-1);assert.equal(r.end,j);
  if(id!=='F'&&j>=3){move('private');if('HOD'.includes(id)){move('deeper');assert(Books69.read(p,id).includes(id+'42.webp'))}move('after')}
  move('preview');move('back');assert.equal(p.coins,300-cost)
 }
}
const leyla=Books69.catalog.L[0];
for(const [cmd,pic] of [[0,41],[1,36],[2,32]]){
 const r={i:16,origin:1,f:{},locks:[],step:0};
 assert(Books69.move('L',r,String(cmd),'0'));
 assert.equal(r.pic,pic);
}
for(const [f,ends] of [
 [{kiss:true},[1,2,3]],
 [{pals:true,consent:true,silence:true},[1,2]],
 [{read:true,consent:true,silence:true},[1,2,4]],
 [{kiss:true,consent:true},[1,2,3]],
 [{kiss:true,silence:true},[1,2,3]],
 [{kiss:true,consent:true,silence:true},[1,2,3,4]]
]){
 const r={i:17,f,origin:1,locks:[],step:0};
 assert.deepEqual(leyla.chapter(r).choices.map(c=>c.end),ends);
}
for(const friend of [true,false]){
 const r={id:'L',scene:'L09',flags:{FRIEND:friend},locks:[],a:0,c:0};
 const scene=()=>edit51(r,leylaScene(r,{owned:['opallamp']}));
 const byId=id=>scene().choices.find(q=>q.id===id);
 assert(!byId('D').ok.flags.includes('LEYLA_LAMP'));
 for(const key of byId('E').ok.flags)r.flags[key]=true;
 assert(r.flags.WIND&&r.flags.LEYLA_LAMP);
 r.scene='L13';
 for(const key of byId('E').ok.flags)r.flags[key]=true;
 r.scene='L14';
 assert(scene().body.includes('J’ai trouvé ma phrase'));
 if(friend)assert.deepEqual(scene().choices.map(q=>q.id),['C','E']);
}
const nadir=Books69.catalog.K[0];
for(const [f,ends] of [
 [{kiss:true},[1,2,3]],
 [{pals:true,window:true,give:true},[1,2]],
 [{dance:true},[1,2]],
 [{dance:true,window:true,give:true},[1,2,4]],
 [{kiss:true,window:true,give:true},[1,2,3,4]]
]){
 const r={i:17,f,origin:1,locks:[],step:0};
 assert.deepEqual(nadir.chapter(r).choices.map(c=>c.end),ends);
}
for(const stop of [false,true]){
 const r={id:'K',scene:'K14',flags:{STOP:stop},locks:[],a:0,c:0};
 const ids=edit51(r,sultanScene(r,{owned:[]})).choices.map(q=>q.id);
 assert.deepEqual(ids,stop?['C','E']:['A','B','C','D','E']);
}
const d=Books69.catalog.D[0];
assert.equal(new Set([1,2,3,4,5].map(origin=>d.chapter({i:0,origin,f:{}}).body)).size,5);
for(const thirst of [74,75,90]){
 const r={id:'D',scene:'D08',flags:{PACT:true},a:90,c:90,thirst,locks:[]};
 const q=edit51(r,draculaScene(r,{})).choices;
 assert.equal(q[1].label.includes('fatale'),thirst>=75);
 assert.equal(q[0].ok.end,1);assert.equal(q[1].ok.end,thirst>=75?2:3);
}
for(const reply of [undefined,0,1]){
 const r=Books69.fresh({runs:{},tomorrow69:{D:1},season:{mail:{D:{answers:[0,1,reply]}}}},'D');
 assert.equal(!!r.f.rainLetter,reply===0);assert.equal(!!r.f.snowLetter,reply===1);
 assert.equal(d.chapter({...r,origin:2}).body,d.chapter({origin:2,i:0,f:{}}).body);
}
for(const [f,ends] of [[{rest:true,bye:true,fear:true},[1,2]],[{kiss:true},[1,2,3]],[{talk:true,space:true,bye:true,fear:true},[1,2,3,4]]]){
 assert.deepEqual(d.chapter({i:17,f,origin:2,locks:[]}).choices.map(q=>q.end),ends);
}
assert.notEqual(d.epilogue({end:5,f:{sing:true}})[1],d.epilogue({end:5,f:{trumpet:true}})[1]);
for(const cord of [0,1,2])for(const count of [6,7]){
 const r={i:11,origin:2,f:{space:true,bye:true,fear:true,talk:true},locks:Array(count),step:0};
 assert(Books69.move('D',r,String(cord),'0'));assert(!Books69.move('D',r,String(cord),'0'));
 assert.equal(!!r.f.sun,cord===2);
 r.i=17;delete r.reply;
 assert.equal(Books69.move('D',r,'4','1'),cord===2&&count===7)
}
data.quiet=true;assert(!Books69.move('D',{step:0,end:3},'private','0'));data.quiet=false;
const o=Books69.catalog.O[0];
assert.equal(new Set([1,2,3,4,5].map(origin=>o.chapter({i:0,origin,f:{}}).body)).size,5);
for(const signal of [false,true])for(const count of [6,7]){
 const r={i:17,f:{signal,sunday:true,hand:true},locks:Array(count),step:0};
 assert.equal(Books69.move('O',r,'4','0'),signal&&count===7)
}
const h=Books69.catalog.H[0];
assert.equal(new Set([1,2,3,4,5].map(origin=>h.chapter({i:0,origin,f:{}}).body)).size,5);
for(const cmd of [0,1,2]){
 const r={i:16,origin:1,f:{time:true,wall:true},locks:[1,2,3,4,5,6],step:0};
 assert(Books69.move('H',r,String(cmd),'0'));assert(!Books69.move('H',r,String(cmd),'0'));
 assert(Books69.move('H',r,'continue','1'));
 assert.equal(h.chapter(r).choices.length,cmd===2?2:5);
 delete r.f.time;assert.equal(h.chapter(r).choices.length,cmd===2?2:4);assert(!Books69.move('H',r,'4','2'));
}
data.quiet=true;const privateRun={step:0,end:5};
assert(!Books69.move('H',privateRun,'private','0'));data.quiet=false;
console.log('16 sagas, 800 routes, achats et relectures OK',lang)
})()
`,ctx)
