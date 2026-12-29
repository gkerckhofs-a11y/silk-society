'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.argv[2]||'public/pilot',read=file=>fs.readFileSync(path.join(root,file),'utf8');
const noop=()=>{},document={body:null,documentElement:{},querySelector:noop,querySelectorAll:()=>[],addEventListener:noop};
const window={navigator:{languages:['en-GB']},addEventListener:noop};
const c=vm.createContext({window,document,localStorage:{getItem(){throw Error('disabled')},setItem(){throw Error('disabled')}}});
const index=read('index.html');
for(const [,file] of index.matchAll(/src="(en42-\d\d.js|language.js|game.js|influence.js)"/g))
 vm.runInContext(read(file),c,{filename:file});
const lang=window.SilkLanguage;
assert.equal(lang.current(),'en');
assert.equal(lang.detect({languages:['fr-BE','en-US']}),'fr');
assert.equal(lang.detect({language:'fr_CA'}),'fr');
assert.equal(lang.detect({languages:['nl-BE','fr-BE']}),'en');
assert.equal(lang.detect({languages:[],language:'fr-FR'}),'fr');
const stories=vm.runInContext('stories',c);
let count=0;
for(const story of Object.values(stories)){
 for(const field of ['note','quote','title']){
  const value=story[field],en=lang.text(value);
  assert.notEqual(en,value,story.name+' '+field);
  assert(!/[<>▁]|undefined/.test(en),story.name);
  count++
 }
}
assert.equal(count,63);
lang.select('fr');assert.equal(lang.text('Accueil'),'Accueil');
lang.select('auto');assert.equal(lang.text('Accueil'),'Home');
console.log('OK · langue hors stockage et 63 titres, invitations et introductions');
