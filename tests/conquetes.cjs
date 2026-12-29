'use strict';
// node tests/conquetes.cjs [public/pilot] — Node 18+, sans réseau.
// Les clics empruntent les commandes disponibles sur l’écran ou le dialogue actif.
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
    crypto:{getRandomValues:arr=>arr.fill(6)},setTimeout:noop,clearTimeout:noop
  });
  for(const script of scripts)script.runInContext(env);
  return {run:code=>vm.runInContext(code,env),events,app,modal};
}

const women='SECRNLFA', men='MBHGDJKPVXYTO', everyone=women+men;
let ui=boot();
ui.run("daily=()=> '2026-12-29'");
const html=()=>ui.modal.open?ui.modal.innerHTML:ui.app.innerHTML;
const visible=()=>html().replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
const actions=()=>[...html().matchAll(/<button\b[^>]*>/g)]
  .filter(([tag])=>!/(?:\sdisabled\b|\saria-disabled="true")/.test(tag))
  .map(([tag])=>tag.match(/\bdata-do="([^"]+)"/)?.[1]).filter(Boolean);
function click(...keys){
  for(const key of keys){
    assert.ok(actions().includes(key),'Commande inaccessible '+key+' parmi '+actions().join(' '));
    ui.run('act('+JSON.stringify(key)+')');
  }
}
function create(name){
  click('begin','house:Ravenshade','faces');
  ui.events.input({target:{id:'name',value:name}});
  click('face:23','talents','profile:4','sign','seal');
  if(actions().includes('vault:later'))click('vault:later');
  assert.equal(ui.run('data.p.name'),name);
}
function noYear(){
  assert.doesNotMatch(visible(),/\b18\d{2}\b/,'Année visible sur la présentation');
}
function sample(expected){
  assert.ok(ui.modal.open);
  noYear();
  const ids=actions().filter(x=>/^browse:[A-Z]$/.test(x)).map(x=>x.slice(-1));
  assert.deepEqual(ids.sort(),[...expected].sort(),'Aperçu avant création du personnage');
}
function gallery(expected){
  assert.ok(!ui.modal.open,'Le dialogue devrait être fermé');
  assert.match(visible(),/Cœurs à conquérir/i);
  noYear();
  const ids=[...html().matchAll(/\bdata-person="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids.sort(),[...expected].sort(),'Portraits de la galerie');
}
function filter(key,expected){
  click('collections','shelf:'+key);
  gallery(expected);
}

// La découverte est possible avant de choisir son propre portrait.
noYear();
click('browse');
sample(everyone);
click('gender:women');
sample(women);
click('gender:men');
sample(men);
click('browse:G');
noYear();
assert.ok(actions().includes('begin:G'));
click('browse','gender:all','close');
create('Camille');
noYear();
assert.equal(ui.run('storyIds.length'),21);
assert.equal(ui.run("invitations30('2026-12-28').join('')"),'NJ');
assert.equal(ui.run("invitations30('2027-01-01').join('')"),'SK');
assert.equal(ui.run("invitations30('2027-02-01').join('')"),'LP');
assert.equal(ui.run("invitations30('2027-03-01').join('')"),'FV');
assert.equal(ui.run("stories.V.grade"),'Facile');
assert.equal(ui.run("stories.F.grade"),'Facile');
assert.equal(ui.run("stories.X.grade"),'Difficile');
assert.equal(ui.run("stories.Y.grade"),'Difficile');
assert.equal(ui.run("invitations30('2027-10-01').join('')"),'FY');
assert.match(html(),/data-hero="T"/);
assert.match(html(),/nemo36.webp/);
assert.match(html(),/Océan Indien/);
click('invite:Y');
assert.match(visible(),/Lazare d’Estang/);
assert.match(visible(),/15 scènes · 7 serrures · 5 fins/);
click('close');
for(let m=0;m<36;m++){
 const d=String(2026+Math.floor(m/12))+'-'+String(1+m%12).padStart(2,'0')+'-09';
 const pair=ui.run('invitations30("'+d+'").join("")');
 assert.equal(pair.length,2);
 assert.ok(women.includes(pair[0])&&men.includes(pair[1])&&!pair.includes('C'));
}
assert.match(html(),/Les invitations du mois/);
assert.match(html(),/data-invitation="/);
assert.equal((html().match(/data-invitation=/g)||[]).length,2);
click('pairInfo');assert.match(visible(),/deux invitations/);click('close');
for(const gender of ['women','men','all']){
 click('gender:'+gender);
 assert.match(html(),gender==='women'?/data-hero="A"/:/data-hero="T"/);
 const pair=[...html().matchAll(/data-invitation="([A-Z])"/g)].map(x=>x[1]);
 assert.equal(pair.length,2);assert.ok(pair.some(id=>men.includes(id))&&pair.some(id=>women.includes(id)));
 assert.equal(pair[0],ui.run('invitations30()['+(gender==='men'?1:0)+']'));
}

click('shelf:all');
gallery(everyone);
for(const id of everyone){
  click(id==='C'?'unlock':'invite:'+id);
  noYear();
  assert.equal(actions().includes('start:'+id),id!=='C');
  click('close');
}
assert.equal(ui.run('JSON.stringify(data.p.runs)'),'{}');

// Une collection, un état de progression et le genre se combinent.
click('gender:women');
gallery(women);
filter('available','SERNLFA');
filter('legends','SRLFA');
click('gender:men');
gallery('MHGKPVTO');
filter('forbidden','DXY');
click('gender:women');
gallery('');
click('clearFilters');
gallery(everyone);
filter('london','EBCNJ');
click('gender:men');
gallery('BJ');
click('clearFilters','invite:S','start:S','shelf:all','gender:women');
filter('ongoing','S');
click('gender:men');
gallery('');
click('clearFilters','gender:men','library');
noYear();
assert.match(html(),/data-hero="S"/,'La reprise doit ignorer le filtre de genre');
click('shelf:all');
gallery(men);

// Le genre appartient au profil et survit au rechargement.
ui=boot();
gallery(men);
click('settings','slot:2');
create('Alex');
click('shelf:all');
gallery(everyone);
click('gender:women','settings','slot:1','shelf:all');
gallery(men);

// Une victoire débloque Cécilia, retire Esmeralda des cœurs disponibles
// et la conserve parmi les cœurs gagnés, même après réouverture de la galerie.
click('gender:all','resume:S');
for(const answer of 'BCADBACBDACBADC'){
  click('pick:'+answer);
  if(!ui.run('data.p.runs.S.end'))click('continue');
}
click('epilogue','shelf:all','gender:women');
filter('won','S');
filter('done','S');
filter('available','ECRNLFA');
click('invite:C');
noYear();
assert.ok(actions().includes('start:C'));
click('close','clearFilters');
gallery(everyone);
console.log('OK conquêtes · aperçu, invitations sans année, filtres croisés, réinitialisation, reprise, deux profils et déblocage de Cécilia.');
