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
