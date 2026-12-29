'use strict';
// Parcours en mémoire. Lancer depuis la racine, avec le dossier du jeu ou le fichier HTML autonome.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'public/pilot'),standalone=fs.statSync(root).isFile();
const read=f=>fs.readFileSync(f,'utf8');
const contents=read(standalone?root:path.join(root,'index.html'));
const scripts=Array.from(contents.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g),([,opts,text])=>{
 const src=opts.match(/src="(.*?\.js)"/)?.[1];
 return new vm.Script(src?read(path.join(root,src)):text,{filename:src||'edition-locale'});
});
const store=new Map(),noop=()=>{};
const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
function mount(){
 const modal={addEventListener:noop,showModal(){this.open=true},close(){this.open=false}};
 const app={querySelector:s=>s==='.rail24'?null:{scrollIntoView:noop},querySelectorAll:()=>[]};
 const events={},notice={classList:{add:noop,remove:noop}};
 const document={querySelector:s=>({'#app':app,'#modal':modal,'#notice':notice})[s],querySelectorAll:()=>[],documentElement:{classList:{toggle:noop}},addEventListener:(k,fn)=>events[k]=fn};
 const ctx=vm.createContext({document,window:{innerWidth:390,scrollTo:noop,addEventListener:noop},localStorage:storage,crypto:{getRandomValues:a=>a.fill(6)},location:{protocol:'file:',hash:'',hostname:'',href:'file:///index.html'},setTimeout:noop,clearTimeout:noop,URLSearchParams});
 for(const s of scripts)s.runInContext(ctx);
 const api=vm.runInContext('({act,data,scene,stories,storyIds,persist,render})',ctx);
 const html=()=>modal.open?modal.innerHTML:app.innerHTML;
 function click(...list){
   for(const k of list){
     assert(html().includes('data-do="'+k+'"'),k);
     api.act(k);
   }
 }
 return {...api,click,html,events};
}
const words={
 E:['Lady Eleanor','fleuriste','antiquaire'],B:['Arthur Blackwood','fenêtre','suivre'],C:['une heure','sous le nom d’un autre'],D:['à l’aube','le château vous prendra un souvenir'],
 M:['grand-mère','montre de mon père','Cent mille francs'],H:['prisonnier','avant l’aube'],G:['paris','rester avant la fin du bal'],S:['Rouen','nom','lettres en buis'],
 R:['copie','jamais écrites sur le même billet','acheté vos faveurs pour dix louis','l’imprimeur','je la désire toujours'],
 N:['navire','Sa Majesté'],J:['nom sur le programme','manuscrit avant les enchères'],K:['dernier bac','les gens du port'],L:['pluie en flacon','minuit'],
 P:['captive','au port','une heure'],V:['gantées','vous aborder'],F:['sonnettes','visite à domicile'],X:['répliques','plume de rubis'],Y:['une minute par an','C’est ce soir'],
 T:['phare','chemin du large','plonger avec moi'],O:['Murano avant minuit','dix ans'],A:['places de nos couturières','coulisses']
};
let ui=mount(),total=0;
assert.deepEqual([...ui.storyIds].sort(),Object.keys(words).sort());
ui.click('browse');
for(const k of ui.storyIds){
 ui.click('browse:'+k);assert(ui.html().includes(ui.stories[k].hint),k);ui.click('browse');
}
ui.click('close','begin','house:Ravenshade','faces');
ui.events.input({target:{id:'name',value:'Camille'}});
ui.click('face:23','talents','profile:4','sign','seal');
if(ui.html().includes('data-do="vault:later"'))ui.click('vault:later');
ui.click('shelf:all');
// Préparer une partie où la loge de Cécilia est déjà accessible.
ui.data.p.earned.Eheart=true;ui.data.p.owned.push('ribbon');
ui.persist();ui.render();
for(const k of ui.storyIds){
 ui.click('invite:'+k);
 for(const tag of ['quote','note'])assert(ui.html().includes(ui.stories[k][tag]),k+' '+tag);
 ui.click('start:'+k);
 const r=ui.data.p.runs[k],s=ui.scene(r,ui.data.p),h=ui.html();
 assert.equal(r.history.length,0);
 const first=h.indexOf('data-do="pick:');assert(first>0,k);
 const before=h.slice(0,first);
 assert(before.includes(s.title),k);
 for(const line of s.body.split(/\n+/).filter(Boolean))assert(before.includes(line.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll("'",'&#39;')),k+' '+line);
 for(const text of words[k])assert(before.includes(text),k+' '+text);
 assert(!/\b18\d\d\b|\bundefined\b|\[object Object\]/.test(before.replace(/<[^>]*>/g,'')),k);
 if(k==='R')assert(!/quittance|Vassy|collage|actrice/.test(before));
 for(const q of s.choices){assert(h.includes('data-do="pick:'+q.id+'"'),k);total++}
 ui.click('shelf:all');
}
assert.equal(total,80);
const old=JSON.stringify(ui.data.p.runs);
ui=mount();assert.equal(JSON.stringify(ui.data.p.runs),old);
ui.click('resume:R');assert(ui.html().includes('acheté vos faveurs pour dix louis'));
ui.click('pick:B','continue');assert(ui.html().includes('Les douze'));
console.log('OK · 21 portraits, invitations et ouvertures affichés avant les 80 choix · sauvegarde, reprise et second tableau de Merteuil');
