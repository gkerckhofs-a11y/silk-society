'use strict';
// Exécuter avec Node.js 18+ : node check.cjs [dossier-des-sources]
// Aucun navigateur, réseau, compte, ni tirage forcé dans l'application.
const { readFileSync, existsSync } = require('node:fs');
const { join, resolve: absolute } = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');
const root = process.argv[2] ? absolute(process.argv[2]) :
  [__dirname, join(__dirname, '..'), join(__dirname, '../pilot'), join(__dirname, '../public/pilot')].find(d => existsSync(join(d, 'game.js')));
assert.ok(root, 'Indiquer le répertoire où se trouvent les trois sources.');
const context = vm.createContext({ crypto: webcrypto });
for (const name of ['influence.js','game.js','eleanor.js','arthur.js','dracula.js','cecilia.js']) {
  vm.runInContext(readFileSync(join(root, name), 'utf8'), context, {filename: name});
}
const g=vm.runInContext('({houses,profiles,profile,startRun,choose,settle,scene})',context);
for(const house of Object.keys(g.houses)){
 for(const [letter,end] of Object.entries({A:2,B:3,C:4,D:5,E:1,X:4,Y:4,Z:2})){
 const p=g.profile({name:'Test',house,face:2,points:g.profiles[5][2]});
 assert.throws(()=>g.startRun(p,'C'));
 p.earned.Eheart=true;p.owned.push('ribbon');
 let r=g.startRun(p,'C');
 const path=letter==='X'?'ABBABBAAAAAD':letter==='Y'?'ABBABAAACAAC':letter==='Z'?'ABBABAAAACAC':'ABBABAAAAAA'+letter;
 for(const id of path){
 const s=g.scene(r,p);
 assert.ok(existsSync(join(root,'assets',s.art+'.webp')));
 assert.ok(!s.body.includes('undefined'));
 g.choose(p,r,id,()=>-3);
 if(r.draw){
 r=p.runs.C=JSON.parse(JSON.stringify(r));r.draw.revealed=true;g.settle(p,r,'accept');
 }
 assert.ok(r.feedback,r.scene+id);delete r.feedback;
 }
 assert.equal(r.end?.end,end,letter+': '+r.scene);
 assert.equal(!!p.earned.Cheart,end>=4);
 assert.equal(r.won,letter!=='Y');
 if(letter==='D')assert.equal(r.locks.length,7);
 if(letter==='X')assert.ok(r.history.some(h=>h.src==='C06'));
 }
}
console.log('OK Cécilia · 6 maisons × 8 parcours · 5 fins, échec au tarot et indépendance du mystère');
const player=g.profile({name:'Lou',house:'Vesper',face:0,points:g.profiles[2][2]});
const body=(scene,flags,locks=[])=>g.scene({...g.startRun(player,scene[0]),scene,flags,locks},player).body;
assert.doesNotMatch(body('E11',{SAUVE:true},[5]),/épingle/);
assert.match(body('E11',{SAUVE:true,BAISER:true},[5]),/épingle/);
assert.match(body('B09',{LATE:true,PLATE:true}),/Nell vous rejoint sur le quai/);
assert.doesNotMatch(body('B09',{}),/rejoint sur le quai/);
assert.match(body('D08',{KEY:true}),/clé de cuivre/);
assert.doesNotMatch(body('D08',{}),/clé de cuivre/);
console.log('OK · épingle, quai et clé selon les décisions');
