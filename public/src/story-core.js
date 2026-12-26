const storyCore=(()=>{
 function check(book){
  const scenes=book.scenes
  const visit=new Set(),stack=new Set()
  const fail=msg=>{throw Error(msg)}
  if(!/^[a-z][a-z0-9-]{1,39}$/.test(book.id)||!book.title||!Number.isInteger(book.reward)||book.reward<0||book.reward>3)fail('Identité du livre ou récompense incorrecte')
  function walk(id){
   if(stack.has(id))fail('Boucle vers '+id)
   if(visit.has(id))return
   if(!Object.hasOwn(scenes,id))fail('Destination absente · '+id)
   const n=scenes[id]
   if(!n.title||!n.text)fail('Texte manquant · '+id)
   visit.add(id);stack.add(id)
   if(!n.end){
    if(!n.choices?.some(c=>!c.keepsake&&!c.requires&&!c.unless&&!c.need&&!c.wear&&c.relic==null))fail('Prévoir un choix sans objet · '+id)
    for(const c of n.choices){
     if(!c.label)fail('Choix sans libellé · '+id)
     if(c.skill!=null){
      if(![0,1,2,3].includes(c.skill)||![1,2,3,4,5].includes(c.difficulty))fail('Jet incorrect · '+id)
      walk(c.fail)
     }
     walk(c.to)
    }
   }
   stack.delete(id)
  }
  walk(book.start)
  for(const id of Object.keys(scenes))if(!visit.has(id))fail('Scène inaccessible · '+id)
  return visit.size
 }
 const start=b=>({id:b.start,items:[],trail:[],...(b.love?{romance:true}:{}),...(b.edition?{edition:b.edition}:{})})
 const visible=(c,p)=>(c.path==null||p.path===c.path)&&(c.requires||[]).every(k=>p.items.includes(k))&&(!c.unless||!p.items.includes(c.unless))
 const prose=(scene,p)=>[scene.text,...(scene.echoes||[]).filter(e=>visible(e,p)).map(e=>e.text)].join('\n')
 const allowed=(c,p,outfit,slots=[])=>visible(c,p)&&(!c.keepsake||p.keepsakes?.includes(c.keepsake))&&(c.relic==null||slots.includes(c.relic))&&(!c.need||p.items.includes(c.need))&&(!c.wear||outfit[c.wear[0]]===c.wear[1])
 function choose(b,p,i,outfit,chance,draw,slots=[]){
  if(p.roll)throw Error('Tirage en attente')
  const c=b.scenes[p.id].choices[i]
  if(!allowed(c,p,outfit,slots))throw Error('Condition manquante')
  if(c.skill!=null)p.roll={i,r:draw(),p:chance(c.skill,c.difficulty)}
  else advance(b,p,i,true)
 }
 function advance(b,p,i,ok){
  const c=b.scenes[p.id].choices[i]
  p.trail.push({id:p.id,i,ok})
  if(ok&&c.give&&!p.items.includes(c.give))p.items.push(c.give)
  p.id=ok?c.to:c.fail
  delete p.roll
 }
 function settleRoll(b,p){
  const {i,r,p:threshold}=p.roll
  advance(b,p,i,r<=threshold)
 }
 function relation(b,p){
  let trust=0,spark=p.history?.won?1:0,stop=false
  for(const t of p.trail){
   if(!t.ok)continue
   const c=b.scenes[t.id].choices[t.i]
   if(c.affinity){trust+=c.affinity[0];spark+=c.affinity[1]}
   if(c.stop)stop=true
  }
  const betrayal=['trial','ice'].includes(p.id)
  const won=!!b.scenes[p.id].end&&!betrayal&&!stop&&trust>=(b.parent?3:2)&&spark>=(b.parent?3:2)
  return {trust,spark,won,stop,betrayal}
 }
 return {relation,check,start,visible,prose,allowed,choose,settleRoll}
})()
if(typeof module!=='undefined')module.exports=storyCore
