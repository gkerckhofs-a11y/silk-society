'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const lang of ['fr','en']){
 const ctx=vm.createContext({window:{},lang48:(fr,en)=>lang==='fr'?fr:en,stories:{W:{},F:{}},character28:{F:'Louise',W:'Milady'},
 Salon52:{heart:id=>id==='U'?'W':id},packs:[['Test',40,'0,99']],esc:x=>String(x).replaceAll('<','&lt;'),pending28:r=>!r.end});
 const b=vm.runInContext(fs.readFileSync('android/web/beta80.js','utf8')+';Beta80',ctx);
 const day=86400000,t=21000*day,one=b.fresh(false,t),two=b.fresh(true,t+7*day);
 const d={page:'read',story:'F',p:{runs:{F:{scene:'F01'}}}};
 b.record(one,d,t);
 b.record(one,d,t+day);
 d.p.runs.F.end=true;b.record(one,d,t+day);
 d.story='U';d.p.runs.U={scene:'U01'};b.record(one,d,t+day);
 d.page='read69';d.p.current69='F';d.p.books69={F:{i:4,end:3}};b.record(one,d,t+7*day);
 b.money(one,'pack','0',0);b.money(one,'packYes','0',40);one.spent=15;
 one.answers=[5,4,0,3];one.notes=[{text:'<script>',where:'<svg>'}];
 const a=b.aggregate([one,two],t+8*day);
 assert.equal(a.stats.d1.join(), '1,1');assert.equal(a.stats.d7.join(),'1,1');
 assert.equal(a.stats.creation.join(),'1,1');assert.equal(a.stats.more.join(),'1,2');
 assert.equal(a.hearts.F.join(),'1,1,2');assert.equal(a.scenes['W2 · U01'].join(),'1,1');
 assert.equal(a.trend[1],2);assert.equal(a.stats.finish.join(),'1,1');assert.equal(a.spent,15);assert.equal(a.packs80[0].join(),'1,1');assert.equal(a.responses[2].length,0);
 assert(!b.report(a).includes('<script>'));assert(!b.report(a).includes('<svg>'));
 assert(!b.report(b.aggregate([],t)).includes('NaN'));
}
console.log('Bêta · cohortes, scènes, épisodes, packs, questionnaire et retours FR/EN OK')
