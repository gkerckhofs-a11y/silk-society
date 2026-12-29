'use strict';
// Lecture des sources versionnées sur le serveur. Aucune valeur reçue du navigateur.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const context=vm.createContext({});
for(const file of ['influence','game']){
 const js=fs.readFileSync(path.join(__dirname,'../public/pilot',file+'.js'),'utf8');
 vm.runInContext(js,context,{filename:file+'.js'});
}
const {goods,requiredLevel,conseils34,secrets35,prix35,packs}=vm.runInContext(
 '({goods,requiredLevel,conseils34,secrets35,prix35,packs})',context);
const articles=new Map(),credits=new Map();
function add(sku,price,level=1){
 if(articles.has(sku)||!Number.isSafeInteger(price)||price<=0||!Number.isSafeInteger(level)||level<1)
  throw Error('Catalogue incorrect : '+sku);
 articles.set(sku,{price,level});
}
for(const [key,[,price]] of Object.entries(goods))if(price>0)add('item.'+key,price,requiredLevel(key));
for(const [id,scenes] of Object.entries(conseils34)){
 if(!secrets35[id]?.lettre)throw Error(id);
 add('secret.L'+id,prix35.L);
 for(const src of Object.keys(scenes)){
  if(!secrets35[id].scenes[src])throw Error(src);
  for(const kind of ['C','R'])add('secret.'+kind+src,prix35[kind]);
 }
}
for(const [,amount] of packs)credits.set('pearls.'+amount,amount);
module.exports={articles,credits};
