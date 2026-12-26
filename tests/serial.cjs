const core=require('../public/src/story-core'),assert=require('node:assert/strict')
for(const id of ['maree','cygne']){
 const b=require('../public/stories/'+id+'.json')
 assert.equal(core.check(b),17)
 const endings=new Set(), visited=new Set(),actions=new Set()
 let low=Infinity,high=0,count=0
 const wc=s=>s.trim().split(/\s+/).length
 function walk(p,len){
  const n=b.scenes[p.id]
  visited.add(p.id)
  len+=wc(core.prose(n,p))
  if(n.end){
   const r=core.relation(b,p)
   endings.add(p.id+r.won)
   len+=wc(r.won?n.together:n.apart)
   low=Math.min(low,len);high=Math.max(high,len);count++
   return
  }
  let choices=n.choices.filter(c=>core.visible(c,p))
  len+=choices.reduce((a,c)=>a+wc(c.label),0)
  assert(choices.some(c=>core.allowed(c,p,[])))
  n.choices.forEach((c,i)=>{
   if(!core.allowed(c,p,[]))return
   actions.add(p.id+i)
   for(let r of c.skill!=null?[1,100]:[1]){
    let q={...p,items:[...p.items],trail:[...p.trail]}
    core.choose(b,q,i,[],()=>50,()=>r)
    if(q.roll)core.settleRoll(b,q)
    walk(q,len+wc((r===1?c.beat||c.winText:c.miss)||''))
   }
  })
 }
 const locked={...core.start(b),id:'b'}
 const choice=b.scenes.b.choices[2]
 assert(!core.allowed(choice,locked,[]))
 for(let path of [0,1])walk({...core.start(b),path,keepsakes:path?[choice.keepsake]:[]},0)
 assert.equal(visited.size,17)
 assert.equal(endings.size,6)
 assert.equal(actions.size,Object.values(b.scenes).reduce((a,c)=>a+(c.choices?.length||0),0))
 console.log(id,{count,low,high,actions:actions.size})
}
