const el=id=>document.getElementById(id)
const key='silk.writer.1'
let book,current
function setBook(b){
 if(!b.scenes || !Object.hasOwn(b.scenes,b.start))throw Error('Départ introuvable')
 book=b
 el('bookId').value=b.id;el('bookTitle').value=b.title;el('reward').selectedIndex=b.reward
 display(b.start)
}
function display(id){
 current=id
 const n=book.scenes[id]
 el('picker').replaceChildren(...Object.keys(book.scenes).map(k=>new Option(k+' · '+book.scenes[k].title,k)))
 el('picker').value=id;el('sceneTitle').value=n.title;el('prose').value=n.text
 el('actions').value=JSON.stringify(n.choices||[],null,2)
 preview()
}
function storeDraft(){
 try{
  const choices=JSON.parse(el('actions').value)
  if(!Array.isArray(choices)||choices.some(c=>!c||typeof c.label!=='string'))throw Error('Liste de choix attendue')
  book.id=el('bookId').value;book.title=el('bookTitle').value;book.reward=el('reward').selectedIndex
  book.scenes[current]={title:el('sceneTitle').value,text:el('prose').value,...(choices.length?{choices}:{end:true})}
  localStorage.setItem(key,JSON.stringify(book))
  el('report').textContent='Brouillon local enregistré'
  return true
 }catch(e){el('report').textContent=e.message;return false}
}
function selectNode(id){
 if(!storeDraft()||!Object.hasOwn(book.scenes,id)){el('picker').value=current;el('report').textContent='Vérifiez les choix et la destination '+id;return}
 display(id)
}
function preview(){
 const n=book.scenes[current],root=el('preview')
 root.replaceChildren()
 function append(type,text){const e=document.createElement(type);e.textContent=text;root.append(e);return e}
 append('h2',n.title);append('p',n.text.replaceAll('{name}','Victoria'))
 if(n.end)append('small','FIN')
 for(const c of n.choices||[]){
  append('button',c.label+' → '+c.to).onclick=()=>selectNode(c.to)
  if(c.skill!=null)append('button','Échec → '+c.fail).onclick=()=>selectNode(c.fail)
 }
}
function verify(){
 if(!storeDraft())return false
 try{el('report').textContent=storyCore.check(book)+' scènes reliées · '+Object.values(book.scenes).filter(n=>n.end).length+' fins';return true}
 catch(e){el('report').textContent=e.message;return false}
}
function addNode(){
 if(!storeDraft())return
 const id=prompt('Identifiant unique de la scène')
 if(!id)return
 if(!/^[a-z][a-z0-9-]*$/.test(id)||id in book.scenes){el('report').textContent='Identifiant invalide ou utilisé';return}
 book.scenes[id]={title:'Nouvelle scène',text:'',end:true};display(id);storeDraft()
}
function removeNode(){
 if(current===book.start||!storeDraft())return
 if(confirm('Supprimer cette scène du brouillon ?')){delete book.scenes[current];display(book.start);storeDraft()}
}
function fresh(){
 if(confirm('Remplacer le brouillon local ? Exportez-le avant de continuer si vous voulez le garder.')){
 setBook({id:'nouvelle',title:'Sans titre',reward:0,start:'debut',scenes:{debut:{title:'La rencontre',text:'Chère {name},',choices:[{label:'Ouvrir la lettre',to:'fin'}]},fin:{title:'Le secret',text:'Une ligne à peine.',end:true}}});storeDraft()
 }}
async function example(){
 if(book&&!confirm('Remplacer le brouillon par la nouvelle publiée ?'))return
 setBook(await (await fetch('stories/roses.json')).json());verify()
}
function downloadBook(){
 if(!verify())return
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(book,null,2)],{type:'application/json'}));a.download=book.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
el('picker').onchange=e=>selectNode(e.target.value)
el('fileInput').onchange=async e=>{
 try{const b=JSON.parse(await e.target.files[0].text());storyCore.check(b);if(confirm('Remplacer le brouillon par ce livre ?')){setBook(b);verify()}}
 catch(err){el('report').textContent=err.message}
}
for(const id of ['bookTitle','bookId','reward','sceneTitle','prose','actions'])el(id).oninput=()=>{if(storeDraft())preview()}
if(localStorage.getItem(key))setBook(JSON.parse(localStorage.getItem(key)))
else example()
