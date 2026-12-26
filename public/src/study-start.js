// An isolated study profile. Never load the account SDK or the demo balances.
window.studyMode=true
const studyKey='silk.economy.11'
const studyModel=location.hash.slice(1)
let studyMemory=false
function studyRead(){
 try{return JSON.parse(sessionStorage.getItem(studyKey))}catch{return null}
}
function studyWrite(p){
 try{sessionStorage.setItem(studyKey,JSON.stringify(p));return true}catch{studyMemory=true;return false}
}
const priorStudy=studyRead()
const freshStudy=model=>({
 name:model==='julian'?'Julian':'Victoria',
 personal:model==='julian'?[0,0,0,0,0,0,0,0,1]:[0,0,0,0,0,0,0,0],
 base:[2,2,2,2],owned:[],sent:[],fav:[],
 [model]:{active:true,gown:0,slots:[1,2]},
 study:{model,start:Date.now(),id:Math.random().toString(36).slice(2,10),counts:{},byPack:{pack_consulte:{},annulation:{}}}
})
const inTrial=['victoria','julian'].includes(studyModel)
// A stale fragment never overwrites an existing two-character session.
if(inTrial&&priorStudy&&studyModel!==priorStudy.study.model)history.replaceState(null,'','#'+priorStudy.study.model)
const profileStudy=priorStudy||freshStudy(studyModel==='julian'?'julian':'victoria')
window.silkCloud={profile:profileStudy,queue:studyWrite}
addEventListener('hashchange',()=>location.reload())
