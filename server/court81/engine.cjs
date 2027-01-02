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
// One pending proposition per direction. Never expose an unrevealed hand.
const catalogue84={"sage":25,"amethyst":110,"regalia":160,"ivy":55,"lilac":60,"bronze":55,"frost":60,"ruby":25,"fan":25,"sapphire":45,"compass":45,"domino":45,"amber":45,"opera":45,"silk":45,"blue":55,"velvet":60,"ivory":60,"scarlet":60,"monocle":25,"gloves":25,"watch":25,"scarf":25,"map":15,"roses":10,"print":15,"paper":5,"tarot":35,"line0x0":25,"line0x1":25,"line0x2":25,"line0x3":25,"line0x4":70,"line0x5":70,"line0x6":70,"line0x7":70,"line1x0":105,"line1x1":105,"line1x2":130,"line1x3":130,"line1x4":165,"line1x5":200,"line1x6":250,"line1x7":320,"line2x0":20,"line2x1":35,"line2x2":55,"line2x3":75,"line2x4":115,"line2x5":20,"line2x6":35,"line2x7":75,"line2x8":115,"line2x9":185,"line2x10":20,"line2x11":20,"line2x12":35,"line2x13":55,"line2x14":95,"line3x0":35,"line3x1":55,"line3x2":35,"line3x3":75,"line3x4":20,"line3x5":20,"line3x6":35,"line3x7":55,"line3x8":115,"line3x9":95,"line4x0":20,"line4x1":20,"line4x2":20,"line4x3":20,"line4x4":35,"line4x5":35,"line4x6":35,"line4x7":35,"line4x8":55,"line4x9":55,"line4x10":75,"line4x11":75,"line4x12":95,"line4x13":115,"line4x14":145,"line4x15":185};
const item84=k=>typeof k==='string'&&Object.hasOwn(catalogue84,k);
const link84=(b,t)=>({score:0,seq:0,status:'open',touch:t,need:need[b.tier]});
function delivery84(m,key,refund=0){
 m.serial84=(m.serial84||0)+1;
 (m.parcels84??=[]).push({n:m.serial84,key,refund})
}
function end84(m,r,reply){
 const o=r.offer;
 if(!o)return;
 if(o.stock&&reply!=='like')delivery84(m,o.stock,o.donate?0:catalogue84[o.stock]);
 const {hand, ...entry}=o;
 r.history=[{...entry,reply},...(r.history||[])].slice(0,6);
 r.offer=null;r.seq++
}
function expire84(m,now){
 for(const r of Object.values(m.links))if(r.offer&&now-r.offer.at>=2*DAY)end84(m,r,'expired')
}
function hand84(x,m,b,now,count){
 check(Array.isArray(x.hand)&&x.hand.length===count&&new Set(x.hand.map(a=>a?.k)).size===count);
 return x.hand.map(a=>{
  check(Number.isInteger(a?.k)&&a.k>=0&&a.k<6&&Number.isInteger(a.base)&&a.base>=0&&a.base<=10&&Number.isInteger(a.gear)&&a.gear>=0&&a.gear<=10);
  const k=a.k,h=m.house;
  const bonus=Number(h==='Valrose'&&k===0||h==='Montclair'&&b.tier>m.tier||h==='Ravenshade'&&k===5&&Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Europe/Brussels'}).format(now))<6);
  return {k,base:a.base,gear:a.gear,bonus}
 })
}
function show84(o,house){
 if(!o?.duel)return o||null;
 const {hand,...shown}=o;
 return {...shown,hint:house==='Bellamy'?hand[0].k:-1}
}
const draw84=()=>crypto.getRandomValues(new Uint8Array(1))[0]%8-3;
function progress84(r,delta,now){
 const old=Math.max(0,r.score-Math.max(0,Math.floor((now-r.touch)/DAY)-7)*2);
 r.score=Math.max(0,old+delta);r.touch=now;
 if(r.score>=r.need)r.status='ask'
}
function settle84(a,b,r,now){
 const d=r.table84;
 const total=c=>Math.min(10,c.base+c.gear)+c.bonus+c.card+(c.extra||0);
 let balance=0;
 for(const row of d.rounds){
  row.a.total=total(row.a);row.b.total=total(row.b);
  const diff=row.a.total-row.b.total;
  balance+=d.final?Math.sign(diff):diff
 }
 const delta=d.final?0:balance>=5?25:balance>0?15:balance===0?5:balance<=-5?-5:0;
 if(d.final){
  r.final84=true;
  if(balance!==0)(balance>0?a:b).points+=30
 }else{
  progress84(r,delta,now);
  if(!balance){
   const other=b.links[a.id]??=link84(a,now);
   if(other.status==='open'&&!other.won)progress84(other,5,now)
  }
 }
 if(balance!==0){
  const winner=balance>0?a:b;
  winner.wins84=(winner.wins84||0)+1;
  if(balance<0)b.parries84=(b.parries84||0)+1;
  if(d.final)winner.finals84=(winner.finals84||0)+1
 }
 r.result84={rounds:d.rounds,final:d.final,balance,delta,at:now,scene:false};
 r.table84=null;r.seq++
}
function update84(list,now){
 for(const m of list){
  expire84(m,now);
  for(const [id,r] of Object.entries(m.links)){
   if(r.table84&&r.table84.until<=now){
    const b=list.find(v=>v.id===id);
    if(b)settle84(m,b,r,now)
   }
  }
 }
}
function duel84(m,b,r,x,now,rng){
 const o=r.offer;
 check(o?.duel&&m.available&&b.available&&now<o.at+2*DAY,'stale');
 const defense=hand84(x,m,b,now,o.final?3:1);
 const replay=o.replay&&x.replay===true;
 const rounds=o.hand.map((c,i)=>{
  const v=defense[i];
  const counter=[1,3,5,2,0,4][c.k]===v.k;
  return {a:{...c,card:rng(),extra:i===0?o.extra:0},b:{...v,card:rng(),extra:counter?1:0}}
 });
 end84(b,r,'duel');
 r.table84={rounds,until:now+2*DAY,final:o.final,a:false,b:false};
 if(!replay)settle84(b,m,r,now)
}
function reputation84(m){
 return {wins:m.wins84||0,parries:m.parries84||0,finals:m.finals84||0,hearts:Object.values(m.links).filter(v=>v.won).length}
}

function state(r,now,house){
 if(!r)return {value:0,status:'open'};
 const lost=Math.max(0,Math.floor((now-r.touch)/DAY)-7)*2;
 return {value:r.won||r.status==="ask"?100:Math.min(100,Math.floor(Math.max(0,r.score-lost)*100/r.need)),
 history:r.history||[],needed:r.need,status:r.status,won:!!r.won,cool:r.won&&lost>0,offer:show84(r.offer,house),table:r.table84||null,result:r.result84||null,bonus:r.gift84||0,finalPlayed:!!r.final84,seq:r.seq}
}
function change(m,b,x,now,rng=draw84){
 expire84(m,now);if(b)expire84(b,now);
 if(x.action==='wishlist'){
  check(Array.isArray(x.wishes)&&x.wishes.length<=5&&x.wishes.every(item84));
  m.wishes=[...new Set(x.wishes)];return
 }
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
  for(const [a,z] of [[m,b],[b,m]])if(a.links[z.id]){const l=a.links[z.id];end84(a,l,'stop');l.status='closed';l.table84=null}
  return
 }
 if(k==='unblock'){m.blocked=m.blocked.filter(id=>id!==b.id);return}
 check(m.visible&&b.visible&&m.root!==b.root&&!m.blocked.includes(b.id)&&!b.blocked.includes(m.id),'private');
 if(k==='redraw'||k==='scene'){
  const [a,z]=x.outgoing?[m,b]:[b,m],l=a.links[z.id],side=x.outgoing?'a':'b';
  check(l&&l.seq===x.seq&&m.available&&b.available&&l.status!=='closed','stale');
  if(k==='scene'){
   const f=l.result84;check(f?.final&&l.won,'closed');
   f[side]=true;f.scene=!!(f.a&&f.b);return
  }
  const d=l.table84;
  check(d&&!d[side]&&now<d.until&&Number.isInteger(x.index)&&x.index>=-1&&x.index<d.rounds.length,'stale');
  if(x.index!==-1){
   const c=d.rounds[x.index][side];c.first=c.card;c.card=rng()
  }
  d[side]=true;if(d.a&&d.b)settle84(a,z,l,now);
  return
 }
 if(k==='send'){
  check(b.available&&m.available,'private');
  check(b.links[m.id]?.status!=='closed','closed');
  const text=x.text??'';
  check(typeof text==='string'&&text.length<=240&&!/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/u.test(text),'invalid');
  if(text)check(text.trim()&&m.personal&&b.personal,'private');
  const r=m.links[b.id]||{score:0,seq:0,status:'open',touch:now,need:need[b.tier]};
  const duel=x.duel===true,final=duel&&r.status==='ask';
  check(!r.offer&&!r.table84&&!r.won&&(r.status==='open'||final&&!r.final84),'closed');
  const more={};
  if(duel){
   check(!x.gift&&!text&&!b.links[m.id]?.offer&&!b.links[m.id]?.table84,'closed');
   const hand=hand84(x,m,b,now,final?3:1);
   const bluff=m.house==='Vesper'&&Number.isInteger(x.bluff)&&x.bluff>=0&&x.bluff<6;
   Object.assign(more,{duel,final,hand,replay:x.replay===true,shown:bluff?x.bluff:hand[0].k,extra:r.gift84||0})
  }
  if(x.stock!==undefined){
   check(x.gift&&item84(x.stock)&&typeof x.donate==='boolean'&&x.owned===true);
   Object.assign(more,{stock:x.stock,donate:x.donate,wanted:!!b.wishes?.includes(x.stock)})
  }
  check(Number.isInteger(x.item)&&x.item>=0&&x.item<(x.gift?7:4)&&typeof x.gift==='boolean');
  const today=Math.floor(now/DAY);
  if(m.day!==today){m.day=today;m.count=0}
  if(r.day!==today){r.day=today;r.count=0}
  check(r.count<3&&m.count<12,'limit');r.count++;m.count++;
  if(duel)r.gift84=0;
  m.links[b.id]=r;r.offer={...more,gift:x.gift,item:x.item,at:now,seq:++r.seq,text:text.trim()};return
 }
 const r=b.links[m.id];check(r&&r.seq===x.seq,'stale');
 if(k==='parry')return duel84(m,b,r,x,now,rng);
 if(k==='respond'){
  const o=r.offer;check(o&&['no','stop','like','charm','love'].includes(x.reply),'stale');
  if(o.duel||o.stock)check(['like','no','stop'].includes(x.reply));
  if(o.final)check(x.reply!=='like');
  if(x.reply==='like'&&o.stock)check(x.canReceive===true,'duplicate');
  if(!['no','stop'].includes(x.reply))check(m.available&&b.available,'private');
  end84(b,r,x.reply);
  if(x.reply==='stop'){
   r.status='closed';
   if(m.links[b.id]){end84(m,m.links[b.id],'stop');m.links[b.id].table84=null;m.links[b.id].status='closed'}
   return
  }
  if(x.reply==='no')return;
  check(m.available&&b.available,'private');
  const points=o.stock?(o.wanted?15:10):o.duel?10:o.gift?Math.round(boosts[o.item]*(m.taste===o.item?1.5:1)):
    ({like:3,charm:6,love:10})[x.reply];
  if(o.gift)r.gift84=o.stock?(o.wanted?2:1):(m.taste===o.item?2:1);
  if(o.stock){
   delivery84(m,o.stock);m.wishes=(m.wishes||[]).filter(k=>k!==o.stock)
  }else if(o.gift){m.gifts.unshift({item:o.item,from:b.id});m.gifts.length=Math.min(30,m.gifts.length)}
  r.score=Math.max(0,r.score-Math.max(0,Math.floor((now-r.touch)/DAY)-7)*2)+points;
  r.touch=now;if(r.score>=r.need)r.status='ask';return
 }
 check(k==='heart'&&!r.offer&&!r.table84&&r.status==='ask'&&!r.won&&['yes','wait','friend','stop'].includes(x.reply),'stale');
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
 const card=z=>{const {id,house,face,style,taste,total,tier,available,sovereign,hearts}=z;
  return {id,house,face,style,taste,total,tier,available,sovereign,hearts,wishes:z.wishes||[],rep84:reputation84(z)}};
 return {me:{...card(m),parcels:m.parcels84||[],personal:!!m.personal,visible:m.visible,tales:m.tales,laurels:m.laurels,bonus:m.bonus,points:m.points,fiction:m.fiction,highest:m.highest,gifts:m.gifts.map(g=>g.item),blocked:m.blocked},
 people:m.visible?people.map(b=>({...card(b),personal:!!(m.personal&&b.personal),branch:m.root===b.root,direct:b.parent===m.id,
 out:state(m.links[b.id],now,b.house),incoming:state(b.links[m.id],now,m.house)})):[]}
}
module.exports={update84,catalogue84,fresh,ranks,refresh,change,view,state,check,prices,need,DAY};
