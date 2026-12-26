// Fixed seed. Sessions are synthetic, choices drawn uniformly among available actions.
const engine=require('../public/src/story-core'),R=require('../public/src/rewards')
const books=Object.fromEntries(['lot','loge','maree','cygne'].map(id=>[id,require('../public/stories/'+id+'.json')]))
const schedules=[
 ['Rare',4,1],['Régulier',20,5],['Assidu',31,12],['Quotidien sans lecture',31,0]
]
let seed=15027
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const select=a=>a[Math.floor(rand()*a.length)]
function run(model,days,reads,buy,repeat,release=false){
 const keepsakes=[]
 const r=R.fresh(),ends={},a=model==='julian'?'loge':'lot',b=model==='julian'?'maree':'cygne'
 let bought=false,won=false,skills=[],path=Math.floor(rand()*2),purchased=0
 function month(index){
  const first=r.earned
  const visitDates=Array.from({length:days},(_,k)=>Math.floor(k*(index===0?31:28)/days))
  const playDates=Array.from({length:reads},(_,k)=>Math.floor(k*days/reads))
  for(let i=0;i<days;i++){
   const now=new Date(Date.UTC(2027,index,1+visitDates[i],12))
   const level=()=>17+Math.floor(skills.length/3)
   R.update(r,{model,level:level()},now)
   if(buy&&!bought&&r.base+r.earned>=250){bought=true;purchased=250}
   if(!playDates.includes(i))continue
   const source=books[bought?b:a]
   // February proxy uses the same narrative graph with an unpublished book and new love interest.
   const book=index===1&&release?{...source,id:'new-'+a,love:'new-'+model}:source
   const p=engine.start(book)
   p.keepsakes=keepsakes
   const list=ends[book.id]??=[]
   if(bought)p.history={won}
   const chance=(k,d)=>Math.min(95,Math.max(5,50+5*([2,3,4,2][k]+skills.filter(v=>v===k).length-d)))
   while(!book.scenes[p.id].end){
    if(bought&&p.id==='i'){
     p.path=path
     if(!list.length)skills.push(path?3:book.reward)
    }
    const choices=book.scenes[p.id].choices
    const ix=select(choices.map((c,i)=>i).filter(i=>engine.allowed(choices[i],p,[],[1,2])))
    engine.choose(book,p,ix,[],chance,()=>1+Math.floor(rand()*100),[1,2])
    if(p.roll)engine.settleRoll(book,p)
    for(const item of p.items)if(['La clé des cintres','L’agrafe de la robe'].includes(item)&&!keepsakes.includes(item))keepsakes.push(item)
    if(book.scenes[p.id].end){
     p.won=engine.relation(book,p).won
     if(!bought)won=p.won
     p.first=!list.length;p.fresh=!list.includes(p.id)
     if(p.first)skills.push(book.reward)
     if(p.fresh)list.push(p.id)
    }
    R.update(r,R.event(book,p,model,level(),true),now)
   }
   if(buy&&!bought&&r.base+r.earned>=250){bought=true;purchased=250}
  }
  return r.earned-first
 }
 const earned=month(0)
 const open=earned+15*Object.values(r.weeks).reduce((a,w)=>a+Math.max(0,w.wins.filter(Boolean).length-1),0)
 const res={earned,open,eligible:Number(100+earned>=250),balance:100+earned-purchased,week:(r.counts.week||0)*15,read:earned-(r.counts.daily||0)*3-(r.counts.month||0)*15-(r.counts.week||0)*15}
 if(repeat)res.second=month(1)
 return res
}
for(const [type,days,reads,buy] of [...schedules,['Régulier + achat',20,5,true]]){
 seed=15027
 const all=Array.from({length:1000},(_,i)=>run(i%2?'julian':'victoria',days,reads,buy,days===20&&!buy))
 const avg=k=>+(all.reduce((a,r)=>a+r[k],0)/all.length).toFixed(3)
 const sorted=all.map(r=>r.earned).sort((a,b)=>a-b)
 console.log(type,JSON.stringify({days,reads,avg:avg('earned'),p10:sorted[99],p90:sorted[899],week:avg('week'),story:avg('read'),uncapped:avg('open'),eligible:avg('eligible'),balance:avg('balance'),second:avg('second')}))
}

seed=15027
const next=Array.from({length:1000},(_,i)=>run(i%2?'julian':'victoria',20,5,false,true,true))
console.log('Février, livre inédit',next.reduce((n,x)=>n+x.second,0)/next.length)
