'use strict';
// node tests/galerie38.cjs [public/pilot] — Node 18+, sans réseau.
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
const value=code=>ui.run(code);
const readIds=kind=>[...html().matchAll(new RegExp('data-'+kind+'="([A-Z])"','g'))].map(m=>m[1]).join('');
const base=value('order28.join("")');
function create(genre){
  click('begin','house:Ravenshade','faces');
  assert.match(html(),/data-do="characterGender:none" aria-pressed="true"/);
  ui.events.input({target:{id:'name',value:'Camille'}});
  click('face:23');
  if(genre)click('characterGender:'+genre);
  click('talents','profile:4','sign','seal');
  if(actions().includes('vault:later'))click('vault:later');
  assert.equal(value('data.p.gender'),genre);
}
function accueil(hero,invitations){
  assert.equal(readIds('hero'),hero);
  assert.equal(readIds('invitation'),invitations);
}
function catalogue(first){
  const list=readIds('person');
  assert.equal(list.length,21);
  assert.deepEqual([...list].sort(),[...everyone].sort());
  assert.equal(list,first?[...base].filter(x=>first.includes(x)).concat([...base].filter(x=>!first.includes(x))).join(''):base);
}
function reload(){
  ui=boot();
  value("daily=()=> '2026-12-29';render()");
}
// Un même portrait permet les trois choix. Le filtre reste sur Tous.
create('men');
accueil('A','NJ');
assert.match(visible(),/Louise et Adrien/);
assert.equal(value('preferences29().gender'),'all');
click('shelf:all');catalogue(women);
reload();catalogue(women);
if(value('!!(window.Vault?.decode && window.Vault?.snapshot)')){
  assert.equal(value('window.Vault.decode(window.Vault.snapshot(data)).p.gender'),'men');
}
// Le filtre explicite est prioritaire et persiste par emplacement.
click('gender:men','library');
accueil('T','JN');
click('shelf:all');
assert.deepEqual([...readIds('person')].sort(),[...men].sort());
click('gender:all','library');
accueil('A','NJ');
click('settings','slot:2');
create('women');
accueil('T','JN');
assert.match(visible(),/Adrien et Louise/);
click('shelf:all');catalogue(men);
click('collections','difficulty:1/5');
assert.equal(readIds('person'),'VF');
click('gender:women');
assert.equal(readIds('person'),'F');
// Reprise prioritaire même après un changement de filtre ou de genre.
click('invite:F','start:F','shelf:all','gender:men','library');
accueil('F','JN');
const current=value('JSON.stringify(data.p.runs)');
click('boudoir','characterGender:men','library');
accueil('F','JN');
assert.equal(value('JSON.stringify(data.p.runs)'),current);
click('gender:all');accueil('F','NJ');
// Profil sans genre, puis mise à jour et retrait dans le Boudoir.
click('settings','slot:3');create();
accueil('T','NJ');click('shelf:all');catalogue();
click('boudoir','characterGender:men','library');accueil('A','NJ');
click('boudoir','characterGender:women','library');accueil('T','JN');
click('boudoir','characterGender:none','library');reload();accueil('T','NJ');
assert.equal(value('data.p.gender'),undefined);
assert.equal(value('data.draft.gender'),undefined);
click('shelf:all');catalogue();
click('settings','slot:1','shelf:all');catalogue(women);
// Le calendrier conserve une paire distincte et toutes les rencontres restent proposées.
for(let i=0;i<24;i++){
  const day=String(2026+Math.floor(i/12))+'-'+String(1+i%12).padStart(2,'0')+'-09';
  value('daily=()=>'+JSON.stringify(day));
  for(const [gender,first] of [['women',men],['men',women]]){
    click('boudoir','characterGender:'+gender,'library');
    const hero=readIds('hero'),pair=readIds('invitation');
    assert(first.includes(hero)&&first.includes(pair[0])&&!first.includes(pair[1]));
    assert(!pair.includes(hero));
    assert.equal(new Set(actions().filter(k=>k.startsWith('invite:'))).size,20);
    assert(actions().includes('unlock'),'Cécilia conserve sa condition');
  }
}
console.log('OK galerie · 3 profils, 24 mois, ordre stable, 21 cœurs, invitations, filtre, reprise et retrait du genre.');
