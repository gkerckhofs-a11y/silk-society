'use strict';
// Private pilot. No money or redeemable inventory. All clocks and social awards server-side.
const DAY=86400000, thresholds=[0,200,600,900,1200,1500,1800],need=[50,80,120,180,250,350,500];
const prices=[3,8,15,25,40,100,250], boosts=[8,10,12,14,15,20,20];
const check=(x,code='invalid')=>{if(!x)throw Object.assign(Error(code),{reason:code})};
const fresh=(id,house,root,parent)=>({id,house,root,parent,points:0,fiction:0,hearts:0,highest:-1,
 tales:[0,0,0,0,0,0],laurels:0,visible:false,links:{},gifts:[],blocked:[],last:0,count:0,log:[],bonus:0});
function score(m,list){
 const kids=list.filter(k=>k.parent===m.id&&k.fiction>=5);
 m.bonus=Math.max(m.bonus,kids.reduce((s,k)=>s+30+(k.barony?20:0),0));
 m.hearts=(m.readers||0)+m.tales.filter(x=>x===3).length;
 m.total=m.points+m.fiction+m.bonus+m.laurels;
 let tier=0;
 for(let i=1;i<=6;i++){
  if(m.total<thresholds[i]||m.hearts<[0,1,5,7,10,12,15][i])break;
  if(i>=2&&m.highest<i&&m.hearts<[0,1,8,12,15,18,22][i])break;
  tier=i
 }
 m.tier=tier;if(tier)m.barony=true;
}
function ranks(list,now=Date.now()){
 const month=new Date(now).toISOString().slice(0,7);
 for(const m of list)if(m.month!==month){m.month=month;m.baseline=m.total||0}
 for(let pass=0;pass<list.length+1;pass++){
  const n=list.filter(m=>m.barony).length;
  list.forEach(m=>score(m,list));if(list.filter(m=>m.barony).length===n)break;
 }
 let crowned=new Set(),princes={},winner;
 const sorted=[...list].sort((a,b)=>b.total-a.total||a.id.localeCompare(b.id));
 for(const m of sorted){
  m.sovereign=false;
  if(!m.visible){m.tier=Math.min(4,m.tier);continue}
  if(m.tier===6&&!crowned.has(m.house)){
   crowned.add(m.house);
   if(!winner||m.total-m.baseline>winner.total-winner.baseline)winner=m
  }else if(m.tier>=5){
   princes[m.house]=(princes[m.house]||0)+1;m.tier=princes[m.house]<=3?5:4
  }
 }
 if(winner)winner.sovereign=true;
}
function refresh(m,v){
 const valid='WFVLKGHODPNTMREBJSXCYA';
 const books=new Set(),won=new Set(),rare=new Set();
 check(Array.isArray(v)&&v.length<=38);
 for(const a of v){
  check(typeof a==='string'&&/^[A-Z][12][1-5]$/.test(a)&&valid.includes(a[0])&&(a[1]==='1'||'WFVLKGHODPNTMREB'.includes(a[0])));
  books.add(a.slice(0,2));if(+a[2]>=3)won.add(a[0]);if(a[2]==='5')rare.add(a[0])
 }
 m.readers=Math.max(m.readers||0,won.size);
 m.fiction=Math.max(m.fiction,books.size*5+won.size*20+rare.size*20)
}
function state(r,now){
 if(!r)return {value:0,status:'open'};
 const lost=Math.max(0,Math.floor((now-r.touch)/DAY)-7)*2;
 return {value:r.won||r.status==="ask"?100:Math.min(100,Math.floor(Math.max(0,r.score-lost)*100/r.need)),
 history:r.history||[],needed:r.need,status:r.status,won:!!r.won,cool:r.won&&lost>0,offer:r.offer||null,seq:r.seq}
}
function change(m,b,x,now){
 const k=x.action;
 if(k==='story'){
  const i=x.npc,answers=['010','101','110','001','100','011'];
  check(Number.isInteger(i)&&i>=0&&i<6&&[0,1].includes(x.pick));
  check(m.tales[i]===x.step&&x.step<3,'stale');
  check(i===0||m.tier>=i||m.tales[i-1]===3,'locked');
  if(+answers[i][x.step]===x.pick){
   m.tales[i]++;
   if(m.tales[i]===3){
    m.laurels+=[80,120,160,200,260,320][i];
    m.highest=Math.max(m.highest,i+1)
   }
  }
  return
 }
 if(k==='profile'){
  check(Number.isInteger(x.face)&&x.face>=0&&x.face<24&&['f','m','x'].includes(x.style)&&Number.isInteger(x.taste)&&x.taste>=0&&x.taste<7);
  Object.assign(m,{visible:true,personal:x.personal===true,available:x.available===true,face:x.face,style:x.style,taste:x.taste});return
 }
 if(k==='hide'){m.visible=false;m.available=false;return}
 if(k==='view')return;
 check(b&&b!==m,'target');
 if(k==='block'||k==='report'){
  if(!m.blocked.includes(b.id))m.blocked.push(b.id);
  for(const [a,z] of [[m,b],[b,m]])if(a.links[z.id]){a.links[z.id].status='closed';a.links[z.id].offer=null}
  return
 }
 if(k==='unblock'){m.blocked=m.blocked.filter(id=>id!==b.id);return}
 check(m.visible&&b.visible&&m.root!==b.root&&!m.blocked.includes(b.id)&&!b.blocked.includes(m.id),'private');
 if(k==='send'){
  check(b.available&&m.available,'private');
  check(b.links[m.id]?.status!=='closed','closed');
  const text=x.text??'';
  check(typeof text==='string'&&text.length<=240&&!/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/u.test(text),'invalid');
  if(text)check(text.trim()&&m.personal&&b.personal,'private');
  const r=m.links[b.id]||{score:0,seq:0,status:'open',touch:now,need:need[b.tier]};
  check(!r.offer&&r.status==='open'&&!r.won,'closed');
  check(Number.isInteger(x.item)&&x.item>=0&&x.item<(x.gift?7:4)&&typeof x.gift==='boolean');
  const today=Math.floor(now/DAY);
  if(m.day!==today){m.day=today;m.count=0}
  if(r.day!==today){r.day=today;r.count=0}
  check(r.count<3&&m.count<12,'limit');r.count++;m.count++;
  m.links[b.id]=r;r.offer={gift:x.gift,item:x.item,at:now,seq:++r.seq,text:text.trim()};return
 }
 const r=b.links[m.id];check(r&&r.seq===x.seq,'stale');
 if(k==='respond'){
  const o=r.offer;check(o&&['no','stop','like','charm','love'].includes(x.reply),'stale');
  r.history=[{...o,reply:x.reply},...(r.history||[])].slice(0,6);
  r.offer=null;r.seq++;
  if(x.reply==='stop'){
   r.status='closed';
   if(m.links[b.id]){m.links[b.id].offer=null;m.links[b.id].status='closed'}
   return
  }
  if(x.reply==='no')return;
  check(m.available&&b.available,'private');
  const points=o.gift?Math.round(boosts[o.item]*(m.taste===o.item?1.5:1)):
    ({like:3,charm:6,love:10})[x.reply];
  if(o.gift){m.gifts.unshift({item:o.item,from:b.id});m.gifts.length=Math.min(30,m.gifts.length)}
  r.score=Math.max(0,r.score-Math.max(0,Math.floor((now-r.touch)/DAY)-7)*2)+points;
  r.touch=now;if(r.score>=r.need)r.status='ask';return
 }
 check(k==='heart'&&r.status==='ask'&&!r.won&&['yes','wait','friend','stop'].includes(x.reply),'stale');
 r.seq++;r.touch=now;
 if(x.reply==='yes'){
  check(m.available&&b.available,'private');r.won=true;r.status='won';
  b.points+=m.tier<b.tier?15:m.tier===b.tier?30:m.tier===b.tier+1?80:150;
  b.highest=Math.max(b.highest,m.tier)
 }else if(x.reply==='wait'){r.status='open';r.score=Math.floor(r.need*.85)}
 else r.status=x.reply==='friend'?'friend':'closed'
}
function view(m,list,now){
 const people=list.filter(b=>b.visible&&b!==m&&!m.blocked.includes(b.id)&&!b.blocked.includes(m.id));
 const card=({id,house,face,style,taste,total,tier,available,sovereign,hearts})=>({id,house,face,style,taste,total,tier,available,sovereign,hearts});
 return {me:{...card(m),personal:!!m.personal,visible:m.visible,tales:m.tales,laurels:m.laurels,bonus:m.bonus,points:m.points,fiction:m.fiction,highest:m.highest,gifts:m.gifts.map(g=>g.item),blocked:m.blocked},
 people:m.visible?people.map(b=>({...card(b),personal:!!(m.personal&&b.personal),branch:m.root===b.root,direct:b.parent===m.id,
 out:state(m.links[b.id],now),incoming:state(b.links[m.id],now)})):[]}
}
module.exports={fresh,ranks,refresh,change,view,state,check,prices,need,DAY};
