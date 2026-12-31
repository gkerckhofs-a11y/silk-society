'use strict';
// Shared by the phone, authoring tool and CI. A book contains data only.
const Schema44=(()=>{
 const classic=id=>typeof id==='string'&&/^[EBDCMHGSRNJKLPVFXYTOAWUIQZ6789]$/.test(id);
 const serial=id=>typeof id==='string'&&/^ss[0-9]{4,8}$/.test(id);
 const hash=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x);
 const local=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,48}$/.test(x);
 const picture=x=>local(x)||hash(x);
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const num=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
 function ok(x){if(!x)throw Error('catalogue')}
 function fields(x,keys){
  ok(object(x)&&Object.keys(x).every(k=>keys.split(' ').includes(k)))
 }
 function list(x,max,min=0){ok(Array.isArray(x)&&num(x.length,min,max));return x}
 function words(x,len=180){
  fields(x,'fr en');
  for(const s of [x.fr,x.en])ok(typeof s==='string'&&s.trim()&&s.length<=len&&!/[<>\u0000-\u0009\u000b-\u001f\u202a-\u202e]/.test(s))
 }
 function card(c){
  fields(c,'id file level gender cover name place title hint shelf');
  ok(hash(c.file)&&num(c.level,1,5));
  if(classic(c.id)){
   fields(c,'id file level cover');
   ok(!('cover' in c)||picture(c.cover))
  }else{
   ok(serial(c.id)&&picture(c.cover)&&['women','men'].includes(c.gender)&&['legends','books','forbidden'].includes(c.shelf));
   words(c.name,48);words(c.place,60);words(c.title,90);words(c.hint,360)
  }
  return c
 }
 function index(x){
  fields(x,'schema revision months cards');
  ok(x.schema===1&&num(x.revision,1,2147483647)&&object(x.months));
  const ids=new Map();
  for(const c of list(x.cards,120)){card(c);ok(!ids.has(c.id));ids.set(c.id,c)}
  for(const [month,pair] of Object.entries(x.months)){
   ok(/^20\d\d-(0[1-9]|1[0-2])$/.test(month));
   list(pair,2,2).forEach((id,i)=>{
    const sex=i?'men':'women';
    // Neither a gated heart nor a paid saga can be a free monthly invitation.
    ok(classic(id)?!['C','W','U','I','Q','Z','7','8','9','6'].includes(id)&&('ASLFERN'.includes(id)?'women':'men')===sex:serial(id)&&ids.get(id)?.gender===sex)
   })
  }
  return x
 }
 function book(x,id){
  ok(x?.id===id);
  if(classic(id)){
   fields(x,'id pictures scenes');
   ok(object(x.pictures)&&object(x.scenes));
   for(const [key,pic] of Object.entries(x.pictures))ok(local(key)&&key.startsWith(id)&&picture(pic));
   for(const [key,s] of Object.entries(x.scenes)){
    ok(key.startsWith(id)&&/^[A-Z6789]\d\d$/.test(key));fields(s,'title body choices');
    if('body' in s)words(s.body,6000);
    if('title' in s)words(s.title);
    if('choices' in s){
     ok(object(s.choices));
     for(const [k,q] of Object.entries(s.choices)){
      ok(/^[A-Z]$/.test(k));fields(q,'label success failure dc');
      for(const field of ['label','success','failure'])if(field in q)words(q[field],1800);
      if('dc' in q)ok(num(q.dc,1,20))
     }
    }
   }
  }else{
   fields(x,'id scenes endings');
   ok(serial(id));list(x.scenes,60,1);
   const thresholds=new Set();
   for(const end of list(x.endings,5,2)){
    fields(end,'minimum title body art heart');
    ok(num(end.minimum,0,x.scenes.length*5)&&!thresholds.has(end.minimum)&&typeof end.heart==='boolean');
    thresholds.add(end.minimum);words(end.title);words(end.body,6000);ok(picture(end.art))
   }
   ok(thresholds.has(0)&&x.endings.some(e=>e.heart)&&x.endings.some(e=>!e.heart));
   let scores=new Map([[0,new Set([0])]]);
   x.scenes.forEach((s,i)=>{
    fields(s,'title body art choices');words(s.title);words(s.body,6000);ok(picture(s.art));
    ok(scores.has(i));
    for(const q of list(s.choices,6,2)){
     fields(q,'label reply points next');
     words(q.label,350);words(q.reply,2000);
     ok(num(q.points,0,5)&&num(q.next,i+1,x.scenes.length));
     if(!scores.has(q.next))scores.set(q.next,new Set());
     for(const score of scores.get(i))scores.get(q.next).add(score+q.points)
    }
   });
   const reachable=new Set([...scores.get(x.scenes.length)].map(s=>ending(x,s).minimum));
   ok(reachable.size===thresholds.size)
  }
  ok(images(x).length<=70);
  return x
 }
 function ending(x,score){return x.endings.filter(e=>e.minimum<=score).sort((a,b)=>b.minimum-a.minimum)[0]}
 const images=x=>[...new Set(classic(x.id)?Object.values(x.pictures):[...x.scenes,...x.endings].map(s=>s.art))];
 return {index,card,book,serial,classic,hash,local,images,ending,ok}
})();
if(typeof module!=='undefined')module.exports=Schema44;
