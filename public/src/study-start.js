// An isolated study profile. Never load the account SDK or the demo balances.
window.studyMode=true
const studyKey='silk.economy.11'
const studyModel=location.hash.slice(1)
let studyMemory=false
const deviceKey='silk.trial.device.15'
let keepLocal=false
try{keepLocal=!!localStorage.getItem(deviceKey)}catch{}
function forgetStudy(){
 try{localStorage.removeItem(deviceKey)}catch{}
 try{sessionStorage.removeItem(studyKey)}catch{}
 keepLocal=false
}
function holdStudy(enabled,p){
 try{
  if(enabled){
   localStorage.setItem(deviceKey,JSON.stringify(p))
   sessionStorage.removeItem(studyKey)
  }else{
   sessionStorage.setItem(studyKey,JSON.stringify(p))
   localStorage.removeItem(deviceKey)
  }
  keepLocal=enabled
  studyMemory=false
  return true
 }catch{return false}
}
addEventListener('storage',e=>{
 if(e.key===deviceKey&&(keepLocal||e.newValue)){
  // Do not let a stale tab overwrite changes made in another one.
  window.studyStale=true
  document.body.innerHTML='<main><h1>Partie ouverte ailleurs</h1><p>Votre sauvegarde a changé dans un autre onglet.</p><button class="cta" onclick="location.reload()">Recharger</button></main>'
 }
})
function studyRead(){
 try{return JSON.parse(keepLocal?localStorage.getItem(deviceKey):sessionStorage.getItem(studyKey))}catch{return null}
}
function studyWrite(p){
 if(window.studyStale)return false
 try{if(keepLocal)localStorage.setItem(deviceKey,JSON.stringify(p));else sessionStorage.setItem(studyKey,JSON.stringify(p));return true}catch{studyMemory=true;return false}
}
const priorStudy=studyRead()
const freshStudy=model=>({
 name:model==='julian'?'Julian':'Victoria',
 personal:model==='julian'?[0,0,0,0,0,0,0,0,1]:[0,0,0,0,0,0,0,0],
 base:[2,2,2,2],owned:[],sent:[],fav:[],
 [model]:{active:true,gown:0,slots:[1,2]},
 study:{model,newRates:true,start:Date.now(),id:Math.random().toString(36).slice(2,10),counts:{},byPack:{pack_consulte:{},annulation:{}}}
})
const inTrial=['victoria','julian'].includes(studyModel)
// A stale fragment never overwrites an existing two-character session.
if(inTrial&&priorStudy&&studyModel!==priorStudy.study.model)history.replaceState(null,'','#'+priorStudy.study.model)
const profileStudy=priorStudy||freshStudy(studyModel==='julian'?'julian':'victoria')
window.silkCloud={profile:profileStudy,queue:studyWrite}
addEventListener('hashchange',()=>location.reload())
