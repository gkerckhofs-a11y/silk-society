function freshNight(){return {id:'arrival',bag:['cle','masque'],secrets:[],flags:[],trust:2,spark:1,heat:0,luck:2,turn:0,log:[],roll:null,last:'',end:null}}
let night=save.blackwood||null
const has=x=>night.bag.includes(x)||night.flags.includes(x)||night.secrets.includes(x)
function act(label,to,text='',effects='',req=''){return {label,to,text,effects,req}}
function risk(label,k,d,win,lose){return {label,k,d,win,lose}}
function pageOf(ch,time,title,art,text,...choices){return {ch,time,title,art,text,choices}}
function available(x){return !x.req||(conditions[x.req]?conditions[x.req][1]():has(x.req))}
function adjustNight(s){
 for(let f of s.split(' ').filter(Boolean)){
  if(f.startsWith('-'))night.bag=night.bag.filter(v=>v!==f.slice(1))
  else if(['t+','t-','d+','h+'].includes(f)){let key={t:'trust',d:'spark',h:'heat'}[f[0]];night[key]=Math.max(0,Math.min(5,night[key]+(f[1]==='+'?1:-1)))}
  else if(!has(f))night[objects[f]?'bag':facts[f]?'secrets':'flags'].push(f)
 }
}
function finishChoice(choice,roll=null){
 let source=novel(),old=night.secrets.length,itemsBefore=night.bag.slice(),text=choice.text
 if(roll){
 const grade=resultOf(roll.r,roll.p)
 if(grade===0){adjustNight('t+');text+='\nEdward vous adresse un signe de connivence. Confiance +1.'}
 if(grade===3){adjustNight('h+');text+='\nUne oreille indiscrète a tout entendu. Scandale +1.'}
 }
 adjustNight(choice.effects)
 night.id=choice.to;night.turn++;night.roll=null
 onSceneEntry()
 night.last=roll?text.slice(choice.text.length).trim():text
 night.news=[...night.bag.filter(x=>!itemsBefore.includes(x)).map(x=>'Objet reçu · '+objects[x]),...night.secrets.slice(old).map(x=>'Secret · '+facts[x])]
 night.log.push({title:source.title,action:roll?roll.label+' · '+arcana[resultOf(roll.r,roll.p)]:choice.label,text})
 if(night.id==='end'){
 night.end=endingForStory()
 night.fresh=!(save.blackwoodEndings||[]).includes(night.end)
 save.blackwoodEndings=[...new Set([...(save.blackwoodEndings||[]),night.end])]
 if(save.nightSkill==null){save.nightSkill=has('won')?1:has('scandal')?0:2;night.reward=true}
 }
}
