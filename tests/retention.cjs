const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('public/pilot/results.js','utf8');
const retention=Function(src.slice(src.indexOf('function retention('),src.indexOf('let visits='))+';return retention')();
const rows=[['a','2026-03-28'],['a','2026-03-29'],['a','2026-03-29'],['a','2026-04-04'],['a','2026-04-27'],['b','2026-04-20'],['c','2026-04-27']].map(([player,day])=>({player,day}));
assert.deepEqual(retention(rows,'2026-04-28'),[{delay:1,eligible:2,back:1},{delay:7,eligible:2,back:1},{delay:30,eligible:1,back:1}]);
assert.equal(retention(rows,'2026-04-27')[2].eligible,0);
console.log('OK · J+1, 7, 30, dédoublonnage, jour incomplet et changement d’heure');
