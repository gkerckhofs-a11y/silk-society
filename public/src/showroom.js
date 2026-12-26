// Isolated fitting room. No Firebase SDK or game credentials are loaded.
const fittingDemo=(()=>{
 const p=location.hash.slice(1).split(',').map(Number)
 const limits=p.length===9&&p[8]===1?[3,5,3,2,5,4,3,4,1]:[5,5,5,3,5,4,3,4]
 const look=p.length===limits.length&&p.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=limits[i])?p:[0,2,0,0,0,0,0,0]
 const key='silk.try.07.'+titleOf(look)
 let data={}
 try{data=JSON.parse(sessionStorage.getItem(key))||{}}catch{}
 const profile={fav:[],owned:[],sent:[],look:'Broche de saphir',base:[2,2,2,2],...data,personal:look,name:isLord(look)?'Julian':'Victoria'}
 window.silkCloud={profile,queue:()=>{try{sessionStorage.setItem(key,JSON.stringify(profile))}catch{}}}
 return {key,look}
})()
function resetTry(){sessionStorage.removeItem(fittingDemo.key);location.reload()}
function demoNav(){
 nav.innerHTML=btn('Boutique','go(4)')+btn('Ma tenue','go(1)')+'<a href="portrait.html#entree">Changer de modèle</a>'
}
addEventListener('DOMContentLoaded',()=>{avatar();go(4)})
addEventListener('hashchange',()=>location.reload())
