// The same calendar and award engine run in the study and in the monthly simulation.
const rewards=(()=>{
 const zone=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels',year:'numeric',month:'2-digit',day:'2-digit'})
 const prices={daily:3,month:15,week:15,first:30,alternate:10,love:20,secrets:15,level:10}
 const labels={daily:'Visite du jour',month:'Sept jours de visite',week:'Défi de la semaine',first:'Première fin',alternate:'Fin inédite',love:'Première conquête',secrets:'Tous les secrets',level:'Niveau supérieur'}
 const tasks=['La collectionneuse','Le cœur à prendre','La seconde chance','Le destin contrarié']
 const goals=['Trouver trois secrets distincts cette semaine','Réussir une séduction','Découvrir une fin alternative inédite','Finir avec deux tirages ratés dans la même lecture']
 function calendar(date=new Date()){
  const day=zone.format(date),d=new Date(day+'T12:00Z')
  d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7)
  return {day,month:day.slice(0,7),week:d.toISOString().slice(0,10)}
 }
 const fresh=(base=100)=>({base,earned:0,log:[],paid:{},facts:{},weeks:{},months:{},levels:{},counts:{}})
 function update(r,ev={},date=new Date()){
  const {day,month,week}=calendar(date)
  const days=r.months[month]??=[]
  const w=r.weeks[week]??={facts:[],wins:[false,false,false,false]}
  const awards=[]
  function credit(kind,key,detail=''){
   const unique=kind+'|'+key
   if(r.paid[unique])return
   r.paid[unique]=true
   const value=prices[kind]
   r.earned+=value
   r.counts[kind]=(r.counts[kind]||0)+1
   const item={kind,day,value,detail}
   awards.push(item);r.log.unshift(item);r.log.length=Math.min(30,r.log.length)
  }
  if(!days.includes(day)){days.push(day);credit('daily',day)}
  if(days.length>=7)credit('month',month)
  if(ev.model){
   const old=r.levels[ev.model]??ev.level
   for(let i=old+1;i<=ev.level;i++)credit('level',ev.model+i,'Niveau '+i)
   r.levels[ev.model]=Math.max(old,ev.level)
  }
  if(ev.book){
   const id=ev.book
   const seen=r.facts[id]??=[]
   if(ev.fact){
    if(!seen.includes(ev.fact))seen.push(ev.fact)
    const clue=id+'/'+ev.fact
    if(!w.facts.includes(clue))w.facts.push(clue)
    if(ev.total>0&&seen.length===ev.total)credit('secrets',id,ev.title)
   }
   if(ev.end){
    if(ev.fresh)credit(ev.first?'first':'alternate',id+'/'+ev.end,ev.title)
    if(ev.won)credit('love',ev.model+'/'+ev.love,ev.love)
    if(ev.won)w.wins[1]=true
    if(ev.fresh&&!ev.first)w.wins[2]=true
    if(ev.misses>=2)w.wins[3]=true
   }
   if(w.facts.length>=3)w.wins[0]=true
   const completed=w.wins.indexOf(true)
   if(completed>=0&&w.winner==null){w.winner=completed;credit('week',week,tasks[completed])}
  }
  return awards
 }
 function event(b,p,model,level,arrival){
  const n=b.scenes[p.id]
  return {model,level,book:b.id,title:b.title,love:b.love,
   fact:arrival&&n.fact?p.id:null,total:Object.values(b.scenes).filter(x=>x.fact).length,
   end:n.end?p.id:null,first:p.first,fresh:p.fresh,won:p.won,misses:p.trail.filter(t=>!t.ok).length}
 }
 return {calendar,fresh,update,event,prices,labels,tasks,goals}
})()
if(typeof module!=='undefined')module.exports=rewards
