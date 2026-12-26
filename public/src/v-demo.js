const lordDemo=document.body.dataset.model==='julian'
const demoModel=lordDemo?'julian':'victoria'
const vKey='silk.'+demoModel+'.demo.1'
function resetVictoria(){sessionStorage.removeItem(vKey);location.reload()}
window.silkCloud={
 profile:JSON.parse(sessionStorage.getItem(vKey)||'null')||{
  name:lordDemo?'Julian':'Victoria',personal:lordDemo?[0,0,0,0,0,0,0,0,1]:[0,0,0,0,0,0,0,0],base:[2,2,2,2],owned:lordDemo?['L’Épingle de rubis','La Chevalière au lion']:['Le Rubis de la reine','La Bague de la comtesse'],sent:[],fav:[],
  [demoModel]:{active:true,gown:0,slots:[0,1,2,3]}
 },
 queue:p=>sessionStorage.setItem(vKey,JSON.stringify(p))
}
