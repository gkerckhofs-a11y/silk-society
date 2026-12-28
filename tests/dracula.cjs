const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.argv[2]||'public/pilot';
const run=vm.createContext({});
const g=vm.runInContext(['influence','game','dracula'].map(k=>fs.readFileSync(root+'/'+k+'.js','utf8')).join('\n;')+'\n;({startRun,scene,choose,settle,profile,profiles,buy,houses})',run);
function route(house,seq,buy=false){
 let p=g.profile({name:'Sam',house,face:4,points:g.profiles[5][2]});
 delete p.notes.D;delete p.archive.D;
 if(buy)g.buy(p,'paper');
 let r=g.startRun(p,'D');
 for(const k of seq){
  const scene=g.scene(r,p);
  assert.ok(fs.existsSync(root+'/assets/'+scene.art+'.webp'));
  g.choose(p,r,k,()=>4);
  if(r.draw){
    p=JSON.parse(JSON.stringify(p));r=p.runs.D;r.draw.revealed=true;g.settle(p,r,'accept')
  }
  assert.ok(r.feedback,r.scene+' '+k);delete r.feedback;
  assert.ok(r.thirst>=0&&r.thirst<=100);
 }
 assert.ok(r.end);assert.equal(Boolean(p.earned.Dheart),r.end.end>=4);
 return r;
}
for(const h of Object.keys(g.houses)){
 for(const [i,s] of ['AABAABACA','BBBABCAAB','AABAABACB','AABAABACC','AABAABACD'].entries())assert.equal(route(h,s).end.end,i+1);
 assert.equal(route(h,'AACA AABACD'.replace(' ',''),true).history.length,10);
 assert.ok(route(h,'AABAACACC').end.end===4);
}
console.log('OK · cinq fins sans achat pour les six Maisons, branche du frottage et romance sans lever le pacte');
