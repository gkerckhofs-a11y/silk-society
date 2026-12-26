// One random, non-repeating sequence per encounter. All guesses are scored locally.
const dance=(()=>{
 const guests=[
  ['Lady Céleste','Cartographe',3,0,'« En mer, je savais lire le ciel. Ici, je ne vois que des lustres. Vous m’emmenez sous les étoiles ? »','Céleste dessine une constellation dans votre paume. « Voilà comment retrouver mon balcon. Demain, quand les lampes s’éteindront. »'],
  ['Lady Sybil','Éditrice clandestine',1,1,'« Toute la ville a lu mes romans. Un seul être connaît mon nom de plume. Je vous le confierais volontiers… contre un secret. »','Sybil glisse une page entre vos doigts. Vous y reconnaissez la scène que vous venez de vivre. Elle vous tend sa plume. « À vous d’écrire comment nous nous embrassons. »'],
  ['Lord Ravi','Violoniste',2,2,'« Le chef d’orchestre prétend que je précipite le tempo dès que vous entrez. Il faut que vous m’accordiez une valse pour vérifier. »','Ravi oublie de compter les mesures. Les musiciens rangent leurs archets, et vous dansez encore au son de sa voix, tout contre votre joue.'],
  ['Lord Silas','Diplomate',0,3,'« Je parie que vous n’oserez pas traverser cette salle à mon bras sous les yeux de mon ambassadeur. Acceptez-vous le défi ? »','L’ambassadeur toussote. Silas lui abandonne sa coupe et vous ouvre la porte de l’orangerie. « Voilà ma carrière diplomatique en péril. J’espère que vous avez prévu le petit déjeuner. »']
 ]
 const actions=['Étoiles','Secret','Valse','Défi','Orchidée']
 const verbs=['Gagner la terrasse','Faire une confidence','Proposer une danse','Lancer un pari','Offrir une fleur']
 function start(id,random=Math.random){
  const pool=actions.map((_,i)=>i).filter(i=>i!==guests[id][3])
  const draw=()=>pool.splice(Math.floor(random()*pool.length),1)[0]
  const code=[draw(),draw()]
  code.splice(Math.floor(random()*3),0,guests[id][3])
  return {id,code,turns:[],pick:[],hint:false}
 }
 function score(code,row){return row.map((v,i)=>code[i]===v?'hit':code.includes(v)?'move':'miss')}
 function done(b){return b.turns.length===4||won(b)}
 function won(b){return b.turns.some(row=>row.every((v,i)=>b.code[i]===v))}
 function submit(s,b){
  if(done(b)||b.pick.length!==3||new Set(b.pick).size!==3||!b.pick.every(v=>Number.isInteger(v)&&v>=0&&v<5))return false
  b.turns.push(b.pick);b.pick=[]
  if(won(b)){
   s.seals??=[]
   b.fresh=!s.seals.includes(b.id)
   if(b.fresh)s.seals.push(b.id)
  }
  return true
 }
 function stats(s){
  const endings=(s.blackwoodEndings||[]).length+Object.values(s.collections||{}).reduce((sum,list)=>sum+list.length,0)
  const hearts=new Set(s.seals||[]).size
  const fame=hearts*15+endings*10
  const ranks=['Premiers pas','Nom remarqué','Esprit en vogue','Étoile de Bath','Légende des salons']
  const levels=[0,15,30,50,80]
  const index=levels.filter(x=>x<=fame).length-1
  return {hearts,endings,fame,rank:ranks[index],next:levels[index+1],reward:hearts*60}
 }
 return {start,guests,verbs,actions,won,score,done,submit,stats}
})()
if(typeof module!=='undefined')module.exports=dance
