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
for (const name of ['influence.js','game.js','eleanor.js','arthur.js','dracula.js']) {
  vm.runInContext(readFileSync(join(root, name), 'utf8'), context, {filename: name});
}
const g=vm.runInContext('({goods,profile,profiles,requiredLevel,buy,equip,skill,startRun,resolve})',context);
const make=()=>g.profile({house:'Ravenshade',name:'Camille',face:0,points:g.profiles[4][2]});
const counts={};
for(const [k,[name,cost,type]] of Object.entries(g.goods)){
 if(!cost&&k!=='city')continue;
 counts[type]=(counts[type]||0)+1;
 const art=id=>assert.ok(existsSync(join(root,'assets',id+'.webp')),id);
 art(k);
 if(type==='wear')art(k+(['scarlet','velvet'].includes(k)?'-f':'-m'));
 if(!cost)continue;
 const p=make(),level=g.requiredLevel(k);
 p.coins=cost;
 if(level>1){p.level=level-1;assert.throws(()=>g.buy(p,k),/Niveau/);assert.equal(p.coins,cost)}
 p.level=level;g.buy(p,k);g.buy(p,k);
 assert.equal(p.coins,0);assert.equal(p.owned.length,1);
 if(type!=='bag'){assert.equal(p[type],k);g.equip(p,k);assert.equal(p[type],null)}
}
assert.deepEqual(counts,{wear:28,access:22,bag:5,scent:16,jewel:15});
const p=make();
for(const k of ['sage','fan','line2x10','line4x2'])g.buy(p,k);
assert.equal(g.skill(p,null,'emp').total,Math.min(10,p.base.emp+4));
for(const id of ['E','B','D']){
 for(const end of [1,2,3,4,5,5]){
 const r=g.startRun(p,id),before=p.xp;
 const repeated=!!p.archive[id][end];
 g.resolve(p,r,{label:'Test',ok:{locks:[1,2,3,4,5,6],win:true,end,text:'Fin'}},true);
 if(repeated)assert.equal(p.xp,before);
 }
}
assert.equal(p.level,8);
console.log('OK Bond Street',counts);
const old=make();delete old.archive24;
old.archive.E={1:{},3:{},4:{}};
const migrate=vm.runInContext('creditArchive',context);
assert.equal(migrate(old),100);
assert.equal(migrate(old),0);
assert.equal(old.level,2);
