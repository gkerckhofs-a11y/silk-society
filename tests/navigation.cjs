'use strict';
// node tests/navigation.cjs [public/pilot] — Node 18+, sans réseau.
// DOM minimal comme dans interface.cjs. Les clics passent par les commandes affichées.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve,join} = require('node:path');
const vm = require('node:vm');
const root = process.argv[2] ? resolve(process.argv[2]) : resolve(__dirname,'../public/pilot');
const read = file => readFileSync(join(root,file),'utf8');
const scripts = [...read('index.html').matchAll(/<script\b[^>]*\bsrc=["']([^"']+\.js)(?:\?[^"']*)?["']/g)]
  .map(([,file])=>new vm.Script(read(file),{filename:file}));
const store = new Map(), noop = () => {};
const localStorage = {getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
let draws = 0;
function boot(){
  const events = {};
  const app = {querySelector:s=>s==='.rail24'?null:{scrollIntoView:noop},querySelectorAll:()=>[]};
  const modal = {addEventListener:noop,showModal(){this.open=true},close(){this.open=false}};
  const notice = {classList:{add:noop,remove:noop}};
  const document = {
    querySelector:k=>({'#app':app,'#modal':modal,'#notice':notice})[k],
    querySelectorAll:()=>[], documentElement:{classList:{toggle:noop}},
    addEventListener:(key,fn)=>{events[key]=fn}
  };
  const env = vm.createContext({
    document,localStorage,URLSearchParams,window:{innerWidth:390,scrollTo:noop,addEventListener:noop},
    location:{protocol:'file:',hash:'',hostname:'',href:'file:///index.html'},
    // Première carte à -3, seconde à +3. Un rechargement ne doit jamais relancer le dé.
    crypto:{getRandomValues:arr=>arr.fill(draws++===0?0:6)},setTimeout:noop,clearTimeout:noop
  });
  for(const script of scripts)script.runInContext(env);
  const run = code => vm.runInContext(code,env);
  function actions(){
    const html = modal.open ? modal.innerHTML : app.innerHTML;
    assert.ok(html,'Écran vide');
    return [...html.matchAll(/<button\b[^>]*>/g)]
      .filter(([tag])=>!/(?:\sdisabled\b|\saria-disabled="true")/.test(tag))
      .map(([tag])=>tag.match(/\bdata-do="([^"]+)"/)?.[1]).filter(Boolean);
  }
  function click(...list){
    for(const action of list){
      assert.ok(actions().includes(action), 'Commande inaccessible '+action+' sur '+run('data.page')+' · '+actions().join(' '));
      run('act('+JSON.stringify(action)+')');
    }
  }
  function create(name){
    click('begin','house:Ravenshade','faces');
    events.input({target:{id:'name',value:name}});
    click('face:23','talents','profile:4','sign','seal');
  if(actions().includes('vault:later'))click('vault:later');
    assert.equal(run('data.p.name'),name);
    assert.equal(run('data.page'),'library');
  }
  return {run,actions,click,create};
}

let ui=boot();
const click=(...actions)=>ui.click(...actions);
const run=code=>ui.run(code);
const has=action=>ui.actions().includes(action);
const runs=()=>run('JSON.stringify(data.p.runs)');
function shelf(name){
  assert.equal(run('data.page'),'library');
  assert.equal(run('data.shelf || "books"'),name);
}
function resume(id){
  const before=runs();
  click('resume:'+id);
  assert.equal(run('data.page'),'read');
  assert.equal(run('data.story'),id);
  assert.equal(runs(),before,'Une reprise a modifié la lecture '+id);
}
function home(id){
  const before=runs();
  click('library');
  shelf('books');
  assert.equal(runs(),before,'Ouvrir l’accueil a modifié une lecture');
  if(id){
    assert.equal(run('data.story'),id);
    assert.equal(ui.actions().find(a=>a.startsWith('resume:')),'resume:'+id,'Mauvaise reprise principale');
  }
}
function reload(){
  const before=runs(),name=run('data.p.name');
  ui=boot();
  assert.equal(run('data.p.name'),name);
  assert.equal(runs(),before,'Lecture altérée au rechargement');
}
function all(){
  click('shelf:all');
  shelf('all');
}

// La difficulté du cœur reste distincte du niveau et des données de la personne.
const levels=['VF','NLPA','BCHKSO','EDMJXYT','GR'];
const names=['Facile','Accessible','Intermédiaire','Difficile','Expert'];
function listed(action,expected){
 const ids=ui.actions().flatMap(a=>a==='unlock'?['C']:a.startsWith(action+':')?[a.slice(-1)]:[]);
 assert.deepEqual(ids.sort(),[...expected].sort());
}
click('browse');
for(let i=0;i<levels.length;i++){
 const number=(i+1)+'/5';
 click('difficulty:'+number);
 listed('browse',levels[i]);
 for(const id of levels[i]){
  assert.equal(run('stories.'+id+'.difficulty'),number);
  assert.equal(run('stories.'+id+'.grade'),names[i]);
  assert.equal(run('!!stories.'+id+'.expert'),i===4);
  click('browse:'+id);
  assert.ok(run('modal.innerHTML').includes(names[i]+' · '+number));
  click('browse');
 }
}
click('difficulty:all','close');
ui.create('Camille');
home();
click('gender:women','difficulty:1/5');
listed('invite','F');
click('gender:men');
listed('invite','V');
click('clearFilters');
for(let i=0;i<levels.length;i++){
 click('collections','difficulty:'+(i+1)+'/5');
 listed('invite',levels[i]);
}
click('gender:women','collections','shelf:legends','collections','shelf:available');
listed('invite','R');
reload();
listed('invite','R');
click('gender:men');
listed('invite','G');
click('removeFilter:difficulty');
listed('invite','MHGKPVTO');
click('clearFilters');
assert.equal(runs(),'{}');
home();
for(const [action,page] of [['journal','journal'],['shop','shop'],['boudoir','boudoir'],['soc:enter','court'],['season:home','season']]){
  click(action);
  assert.equal(run('data.page'),page);
  home();
}
all();
reload();
shelf('all');
for(const id of run('storyIds')){
  if(id==='C'&&!has('invite:C'))continue;
  click('invite:'+id);
  assert.equal(has('start:'+id),id!=='C','Accès prématuré ou invitation inaccessible · '+id);
  click('close');
}
assert.equal(runs(),'{}','La simple consultation ne doit pas démarrer de lecture');

// Détour par les vêtements en cours de tirage. Le score engagé reste celui du choix.
click('invite:E','start:E','pick:D');
assert.equal(draws,1);
assert.ok(has('reveal'));
const first=run('JSON.stringify(data.p.runs.E.draw)');
home('E');
reload();
resume('E');
assert.ok(has('reveal'));
click('shop','item:velvet','buy:velvet:f');
assert.equal(run('data.p.wear'),'velvet');
assert.equal(run('JSON.stringify(data.p.runs.E.draw)'),first);
resume('E');
click('reveal');
assert.ok(has('remedy:reroll'));
home('E');
reload();
resume('E');
assert.ok(has('settle:accept')&&!has('reveal'));
assert.equal(draws,1);
click('remedy:reroll','settle:reroll');
assert.ok(has('reveal'));
assert.equal(draws,2);
click('wallet');
assert.ok(has('pack:0'));
resume('E');
reload();
click('reveal','settle:accept');
assert.equal(draws,2);
assert.equal(run('data.p.runs.E.feedback.src'),'E00');
assert.equal(run('data.p.runs.E.scene'),'E01');
home('E');
resume('E');
assert.ok(has('continue')&&has('street'));
click('street');
assert.equal(run('data.page'),'shop');
assert.ok(!run('data.p.runs.E.feedback'));
click('resume:E');
assert.equal(run('data.p.runs.E.scene'),'E01');
assert.ok(!run('data.p.runs.E.shopping'));
const savedE=run('JSON.stringify(data.p.runs.E)');

// Plusieurs lectures en parallèle. Consulter le carnet d’une autre ne la rend pas active.
all();
click('invite:B','start:B','pick:A','continue','journal','bookPicker','book:E');
home('B');
reload();
resume('B');
all();
resume('E');
home('E');
const savedProfile=runs();
click('settings','slot:2');
ui.create('Alex');
all();
click('invite:G','start:G');
home('G');
const savedG=runs();
reload();
click('settings','slot:1');
assert.equal(run('data.p.name'),'Camille');
assert.equal(runs(),savedProfile);
home('E');
all();
resume('B');
home('B');

// La dernière décision inscrit la fin avant d’avoir affiché son résultat et la scène privée.
all();
click('invite:S','start:S');
for(const answer of 'BCADBACBDACBADC'){
  click('pick:'+answer);
  if(!run('data.p.runs.S.end'))click('continue');
}
assert.equal(run('data.p.runs.S.end.end'),5);
assert.ok(run('data.p.runs.S.feedback'));
assert.equal(run('data.p.runs.S.end.nameTiles'),'Camille');
const rewards=()=>run('JSON.stringify([data.p.owned,data.p.earned,data.p.coins,data.p.xp,data.p.level])');
const earned=rewards();
home('S');
reload();
resume('S');
assert.ok(has('private')&&has('epilogue'));
click('private');
assert.equal(run('data.p.runs.S.private'),true);
home('S');
reload();
resume('S');
assert.ok(has('epilogue')&&!has('private'));
click('epilogue');
assert.ok(!run('data.p.runs.S.private || data.p.runs.S.feedback'));
assert.ok(has('restart:S'));
all();
for(const id of run('storyIds'))assert.ok(has((run('!!data.p.runs.'+id)?'resume:':'invite:')+id),id);
click('invite:C');
assert.ok(has('start:C'));
click('close');
resume('S');
assert.ok(has('restart:S')&&!has('epilogue'));
click('restart:S','close');
assert.equal(run('data.p.runs.S.end.end'),5);
all();
click('shelf:hearts');
shelf('hearts');
reload();
shelf('hearts');
if(!has('shelf:after'))all();
click('shelf:after','kept:S:5','close');
assert.equal(rewards(),earned,'La simple consultation ne doit pas attribuer de nouveau les gains');
assert.equal(run('JSON.stringify(data.p.runs.E)'),savedE);
const finalProfile=runs();
click('settings','slot:2');
assert.equal(runs(),savedG);
home('G');
click('settings','slot:1');
reload();
assert.equal(runs(),finalProfile);
assert.equal(draws,2,'Tirage superflu');
console.log('OK navigation · accueil, histoires, boutique, tarot et relance, 2 profils, lectures simultanées, fin et scène privée.');
