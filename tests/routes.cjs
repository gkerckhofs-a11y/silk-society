const assert=require('node:assert/strict')
const core=require('../public/src/story-core')
let book=require('../public/stories/roses.json')
assert.equal(core.check(book),12)
const ends=new Set(),visited=new Set()
let paths=0
function walk(p,outfit){
 const n=book.scenes[p.id]
 visited.add(p.id)
 if(n.end){ends.add(p.id);paths++;return}
 for(const [i,c] of n.choices.entries()){
  if(!core.allowed(c,p,outfit)){
   assert.throws(()=>core.choose(book,p,i,outfit))
   continue
  }
  for(const roll of c.skill!=null?[1,100]:[1]){
   let next=structuredClone(p)
   core.choose(book,next,i,outfit,()=>50,()=>roll)
   if(next.roll){
     next=JSON.parse(JSON.stringify(next))
     assert.throws(()=>core.choose(book,next,i,outfit))
     core.settleRoll(book,next)
   }
   walk(next,outfit)
  }
 }
}
walk(core.start(book),[0,0,0,0])
assert.equal(ends.size,3)
walk(core.start(book),[0,0,1,0])
assert.equal(visited.size,12)
for(const to of ['dawn','missing']){
 const invalid=structuredClone(book)
 invalid.scenes.dawn.choices[0].to=to
 assert.throws(()=>core.check(invalid))
}
console.log('Lady Whitmore', {paths,ends:[...ends],scenes:visited.size})
for(const id of ['adrian','ashford']){
 book=require('../public/stories/'+id+'.json')
 const size=core.check(book)
 ends.clear();visited.clear();paths=0
 for(const d of [0,1,2])walk(core.start(book),[d,0,0,0])
 assert.equal(ends.size,3)
 assert.equal(visited.size,size)
 console.log(book.title,{paths,ends:[...ends],scenes:size})
}
for(const id of ['lot','loge']){
 const b=require('../public/stories/'+id+'.json')
 const classic=require('../public/stories/classic/'+id+'.json')
 core.check(classic)
 for(const [k,n] of Object.entries(classic.scenes))if(n.end)assert(b.scenes[k]?.end)
 const size=core.check(b),seen=new Set(),actions=new Set(),echoes=new Set()
 const all=Object.values(b.scenes)
 assert.equal(new Set(all.map(n=>n.art)).size,size)
 const outcomes=new Set(),words=[]
 const endings=Object.keys(b.scenes).filter(k=>b.scenes[k].end)
 assert.equal(endings.length,5)
 const finals=new Set(),lengths=[],first=new Map()
 function explore(s,slots){
  const n=b.scenes[s.id]
  seen.add(s.id)
  assert(core.prose(n,s))
  n.echoes?.forEach((e,i)=>{if(core.visible(e,s))echoes.add(s.id+i)})
  if(n.end){
   const rel=core.relation(b,s)
   outcomes.add(s.id+":"+rel.won)
   assert(rel.won?n.together:n.apart)
   words.push([...s.trail.map(t=>t.id),s.id].reduce((a,k)=>a+b.scenes[k].text.split(" ").length,0))
   finals.add(s.id)
   lengths.push(s.trail.length)
   if(!first.has(s.id))first.set(s.id,s.trail.map(x=>x.id+':'+x.i+(x.ok?'':'!')).join(' '))
   return
  }
  let free=false
  for(const [i,c] of n.choices.entries()){
   if(!core.allowed(c,s,[],slots))continue
   if(c.relic==null)free=true
   actions.add(s.id+i)
   for(const r of c.skill!=null?[1,100]:[1]){
    const next=structuredClone(s)
    core.choose(b,next,i,[],()=>50,()=>r,slots)
    if(next.roll)core.settleRoll(b,next)
    explore(next,slots)
   }
  }
  assert(free,s.id)
 }
 explore(core.start(b),[])
 assert.equal(outcomes.size,9)
 console.log(words.length,Math.min(...words.slice(0,100000)),Math.max(...words.slice(0,100000)),words.reduce((a,b)=>a+b) / words.length)
 console.log(b.title,first)
 assert.equal(finals.size,5)
 explore(core.start(b),[0,1,3,4])
 assert.equal(seen.size,size)
 assert.equal(actions.size,all.reduce((a,n)=>a+(n.choices?.length||0),0))
 assert.equal(echoes.size,all.reduce((a,n)=>a+(n.echoes?.length||0),0))
 console.log({scenes:size,actions:actions.size,echoes:echoes.size,min:lengths.reduce((a,b)=>Math.min(a,b)),max:lengths.reduce((a,b)=>Math.max(a,b))})
}
