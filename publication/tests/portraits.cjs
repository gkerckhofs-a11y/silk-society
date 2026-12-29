'use strict';
// Parcours reproductibles pour contrôler les images et les fins, sans modifier les tirages dans le jeu.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../public/pilot'));
const ctx=vm.createContext({});
const files=['influence','game','eleanor','arthur','cecilia','dracula','dantes','heathcliff','casanova','esmeralda','merteuil','noor','julian','sultan','leyla','pirate','officier','louise','sade','lazare','nemo','othello','adele'];
for(const name of files)vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const source=fs.readFileSync(path.join(root,'ui.js'),'utf8');
for(const fn of ['privatePortrait','portraits32']){
 const i=source.indexOf('function '+fn+'(');assert.ok(i>=0);
 vm.runInContext(source.slice(i,source.indexOf('\n}',i)+2),ctx);
}
vm.runInContext("const data={quiet:false,story:'X'},esc=x=>x,art=x=>'<'+x+'>',btn=(k,s)=>s,ico=()=>'';",ctx);
const g=vm.runInContext('({data,profile,profiles,storyIds,scene,choose,available,settle,startRun,privatePortrait,costume32,portraits32})',ctx);
const paths={E:'EAAABAAAAAAAAE',B:'BACABDCBBBBB',D:'AABAABACD',C:'ABBABAAAAAAD',M:'ACABBBBBABBBAE',H:'BAABCAABBBAD',G:'CBDABCABDABCADC',S:'BCADBACBDACBADC',R:'BDCACDABCADCADB',N:'BCADBADCBADCABC',J:'CBDABDCABCADBAE',K:'CDBACADBCDABDCB',L:'BACDBDACBDACDBA',P:'BACDADCBCADBCAB',V:'BACDBDACBDACDBA',F:'BACDBDACBDACDBA',X:'CDABDACBDACBDCA',Y:'BDCABCDBACDBACA',T:'CADBCABDCBABCDA',O:'CADCBADBACBDCAA',A:'BCDACBDABCDBADA'};
assert.equal(Object.keys(paths).length,g.storyIds.length);
const seen=new Set(),assets=new Set(),archive={};
function play(id,route){
 const p=g.profile({name:'Camille',face:0,house:'Ravenshade',points:g.profiles[4][2]});
 if(id==='C'){p.earned.Eheart=true;p.owned.push('ribbon')}
 const r=g.startRun(p,id);
 const check=art=>{
  const out=g.costume32(r,art,false);
  assert.equal(g.costume32(r,art,true),art);
  assert.equal(g.costume32({...r,locks:[]},art,false),art);
  assert.equal(g.costume32({...r,flags:{...r.flags,FRIEND:true}},art,false),art);
  if(out!==art){seen.add(id);assets.add(out)}
 };
 for(const code of route){
  const sc=g.scene(r,p);check(sc.art||r.scene.slice(0,3));
  if(!sc.choices.some(q=>q.id===code&&g.available(r,q)))return;
  g.choose(p,r,code,()=>4);
  if(r.draw){r.draw.revealed=true;g.settle(p,r,'accept')}
  if(!r.feedback)return;
  check(r.feedback.art);delete r.feedback;
  if(r.end)return r.end;
 }
}
for(const [id,route] of Object.entries(paths)){
 assert.equal(play(id,route)?.end,5,id);
 const endings=archive[id]={};
 for(const c of 'ABCDEF'){
  const e=play(id,route.slice(0,-1)+c);
  if(e?.end>=3)endings[e.end]=e;
 }
 
 for(const [n,suffix] of [[3,'passion'],[4,'amour'],[5,'tendre']]){
  const e=endings[n];assert.ok(e?.privateText,id+n);
  const k=g.privatePortrait(id,e);assert.equal(k,id+suffix);assets.add(k);
 }
 assert.equal(new Set(Object.values(endings).map(e=>e.privateText)).size,3,id);
}
assert.equal(seen.size,g.storyIds.length,'Tenue absente '+g.storyIds.filter(id=>!seen.has(id)).join(', '));
const album=g.portraits32({archive});g.data.quiet=true;
const quiet=g.portraits32({archive});
assert.ok(album.includes('63 / 63'));assert.ok(!/(passion|amour|tendre)>/.test(quiet));
const contents=new Set();
for(const name of assets){
 if(!name.endsWith('soir'))assert.ok(album.includes('<'+name+'>'),name);
 const buffer=fs.readFileSync(path.join(root,'assets',name+'.webp'));
 assert.equal(buffer.toString('ascii',8,12),'WEBP');contents.add(buffer.toString('base64'));
}
assert.equal(contents.size,assets.size);
assert.equal(assets.size,91);
console.log('OK · 21 conquêtes, 63 dénouements intimes distincts, 28 portraits de soirée, collection et mode discret.');
