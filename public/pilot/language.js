'use strict';
// Langue de présentation uniquement. Aucun identifiant du jeu n’est traduit.
window.SilkLanguage=(()=>{
 const key='silk.language42';
 let choice='auto';
 try{choice=localStorage.getItem(key)||choice}catch{}
 if(!['auto','fr','en'].includes(choice))choice='auto';
 function detect(n){
  const first=n?.languages?.find?.(s=>typeof s==='string'&&s.trim())||n?.language||'fr';
  return /^fr(?:[-_]|$)/i.test(first.trim())?'fr':'en'
 }
 function current(){return choice==='auto'?detect(window.navigator):choice}
 const original=new WeakMap(),dictionary=window.SilkEnglish||Object.create(null),prefix=new Map();
 Object.assign(dictionary,{
  'Masquer les scènes privées':'Hide private scenes','Réactiver les scènes privées':'Show private scenes',
  'Les scènes privées sont masquées.':'Private scenes are hidden.',
  'Les scènes privées restent facultatives.':'Private scenes are optional.',
  'Jeu de pouvoir entre adultes. « Assez » met fin aux ordres.':'Power play between adults. Say “Enough” to end the orders.',
  'Captivité temporaire. Votre liberté ne dépend pas de la séduction.':'Temporary captivity. Your release never depends on romance.',
  'La morsure se choisit séparément du baiser.':'A kiss and a bite are separate choices.',
  'Sang et danger mortel. La morsure peut être fatale.':'Blood and mortal danger. A bite may be fatal.',
  'Les dés font partie du récit. Aucune mise d’argent réel.':'The dice are part of the story. No real money is at stake.'
 });
 const word=/[\p{L}\p{M}]/u;
 const names=new Set(['Valrose','Vesper','Montclair','Bellamy','Clairval','Ravenshade','Silk Society','English','Français']);
 for(const a of Object.keys(dictionary)){
  if(a.length<3||a===dictionary[a]||names.has(a))continue;
  if(!prefix.has(a[0]))prefix.set(a[0],[]);
  prefix.get(a[0]).push(a)
 }
 for(const v of prefix.values())v.sort((a,b)=>b.length-a.length);
 function part(s){
  if(names.has(s))return s;
  if(Object.hasOwn(dictionary,s))return dictionary[s];
  // Les phrases dynamiques peuvent contenir des nombres, un nom ou plusieurs libellés.
  let out='';
  for(let i=0;i<s.length;){
   const match=(!i||!word.test(s[i-1]))&&prefix.get(s[i])?.find(k=>s.startsWith(k,i)&&!word.test(s[i+k.length]||''));
   if(match){out+=dictionary[match];i+=match.length}else out+=s[i++]
  }
  return out
 }
 function english(s){
  if(!s||!s.trim())return s;
  const core=s.trim();
  if(Object.hasOwn(dictionary,core))return s.replace(core,()=>dictionary[core]);
  return s.split(/(\s*·\s*|\n)/).map(piece=>piece.replace(/\S(?:.*\S)?/u,part)).join('')
 }
 function apply(node,attr,lang){
  const value=attr?node.getAttribute(attr):node.nodeValue;
  if(!value?.trim())return;
  let cache=original.get(node);
  if(!cache){cache=new Map();original.set(node,cache)}
  const last=cache.get(attr);
  const source=last?.output===value?last.source:value;
  const output=lang==='fr'?source:english(source);
  cache.set(attr,{source,output});
  if(output!==value){if(attr)node.setAttribute(attr,output);else node.nodeValue=output}
 }
 const skip='script,style,svg,textarea,[translate="no"],[contenteditable],.law38,#copy38';
 function localize(root){
  if(!root||root.parentElement?.closest(skip))return;
  const lang=current();
  function visit(n){
   if(n.nodeType===3){apply(n,null,lang);return}
   if(n.nodeType!==1||n.matches(skip))return;
   for(const a of ['alt','aria-label','placeholder','title'])if(n.hasAttribute(a))apply(n,a,lang);
   for(const child of n.childNodes)visit(child)
  }
  visit(root)
 }
 function refresh(){
  const lang=current();
  document.documentElement.lang=lang;
  if(document.querySelector('.rights40'))document.title=(lang==='en'?'Delete my account':'Supprimer mon compte')+' · Silk Society';
  document.querySelectorAll('[data-locale42]').forEach(n=>{n.hidden=n.dataset.locale42!==lang});
  document.querySelectorAll('[data-language42]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.language42===choice)));

  localize(document.body);
  document.querySelectorAll('.info38[data-do]').forEach(n=>n.dataset.do='notices:'+lang);
  const vault=window.firebase?.apps?.find(a=>a.name==='vault21');
  if(vault)vault.auth().languageCode=lang
 }
 function select(value){
  if(!['auto','fr','en'].includes(value))return;
  choice=value;
  try{if(choice==='auto')localStorage.removeItem(key);else localStorage.setItem(key,choice)}catch{}
  refresh()
 }
 function controls(){
  return '<div class="lang42" translate="no" role="group" aria-label="Langue / Language">'+
   [['auto','Auto'],['fr','Français'],['en','English']].map(([v,label])=>'<button type="button" data-language42="'+v+'" aria-pressed="'+(choice===v)+'">'+label+'</button>').join('')+'</div>'
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest?.('[data-language42]');if(button)select(button.dataset.language42)
 });
 window.addEventListener('languagechange',()=>{if(choice==='auto')refresh()});
 window.addEventListener('storage',e=>{
  if(e.key===key){choice=['en','fr'].includes(e.newValue)?e.newValue:'auto';refresh()}
 });
 refresh();
 if(typeof MutationObserver!=='undefined')new MutationObserver(changes=>{
  if(current()!=='en')return;
  for(const c of changes){
   if(c.type==='childList')for(const el of c.addedNodes)localize(el);
   else localize(c.target)
  }
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','alt','placeholder','title']});
 return {current,select,detect,controls,localize,text:s=>current()==='en'?english(s):s,locale:()=>current()==='fr'?'fr-BE':'en-GB'}
})();
