const vKey='silk.victoria.demo.1'
function resetVictoria(){sessionStorage.removeItem(vKey);location.reload()}
window.silkCloud={
 profile:JSON.parse(sessionStorage.getItem(vKey)||'null')||{
  name:'Victoria',personal:[0,0,0,0,0,0,0,0],base:[2,2,2,2],owned:['Le Rubis de la reine','La Bague de la comtesse'],sent:[],fav:[],
  victoria:{active:true,gown:0,slots:[0,1,2,3]}
 },
 queue:p=>sessionStorage.setItem(vKey,JSON.stringify(p))
}
