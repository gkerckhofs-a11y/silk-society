'use strict';
// node tests/carnet38.cjs [public/pilot] — Node 18+, sans réseau.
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
function create(name){
  click('begin','house:Ravenshade','faces');
  ui.events.input({target:{id:'name',value:name}});
  click('face:23','talents','profile:4','sign','seal');
  if(actions().includes('vault:later'))click('vault:later');
  assert.equal(value('data.p.name'),name);
}
function reload(){
  ui=boot();
  value("daily=()=> '2026-12-29';render()");
}
const resume=()=>actions().filter(k=>k.startsWith('resume:'));
const saved=()=>value('JSON.stringify([data.story,data.p.runs,data.p.coins])');
const normalize=s=>s.replace(/\s+/g,' ').trim();
const contains=s=>assert.ok(normalize(visible()).includes(normalize(s)),'Texte absent du carnet « '+s+' »');
function empty(){
  assert.equal(value('data.page'),'journal');
  assert.doesNotMatch(html(),/data-journal38="[A-Z]"/,'Ne pas ouvrir le carnet d’Eleanor par défaut');
  assert.deepEqual(resume(),[]);
  assert(!actions().some(k=>k.startsWith('invite:')),'Aucune invitation présélectionnée');
  assert.match(html(),/<main\b[^>]*>[\s\S]*?data-do="shelf:all"[\s\S]*?<\/main>/,'Lien de découverte dans le carnet vide');
}
function journal(id,tab){
  assert(!ui.modal.open);
  assert.equal(value('data.page'),'journal');
  assert(html().includes('data-journal38="'+id+'"'),'Mauvais carnet affiché, attendu '+id);
  contains(value('character28.'+id));
  contains(value('stories.'+id+'.title'));
  contains(value('subtitle28(data.p.runs.'+id+',data.p)'));
  assert.deepEqual(resume(),['resume:'+id],'La seule reprise doit viser le carnet affiché');
  const tags=[...html().matchAll(/<button\b[^>]*>/g)].map(m=>m[0]);
  for(const key of ['clues','secrets','log','ends']){
    const tag=tags.find(t=>t.includes('data-do="journalTab:'+key+'"'));
    assert(tag&&tag.includes('aria-pressed="'+(key===tab)+'"'),'État de l’onglet '+key+' pour '+id);
  }
  assert(actions().includes('bookPicker'));
}
function books(expected){
  assert(ui.modal.open,'Le choix du carnet ouvre une fenêtre');
  const shown=actions().filter(k=>/^book:[A-Z]$/.test(k)).map(k=>k.slice(-1));
  assert.deepEqual(shown.sort(),[...expected].sort(),'Contenu du sélecteur de carnets');
}
// Une place sans lecture ne doit pas présenter une fausse reprise.
create('Camille');
click('journal');empty();
// Une fin atteinte reste dans le sélecteur, en plus de deux lectures en cours.
click('shelf:all','invite:S','start:S');
for(const key of 'BCADBACBDACBADC'){
  click('pick:'+key);
  if(!value('data.p.runs.S.end'))click('continue');
}
click('epilogue','journal');empty();
contains('Ouvrir les archives');click('bookPicker');books('S');click('book:S');journal('S','clues');
click('journalTab:ends');journal('S','ends');
click('shelf:all','invite:J','start:J','shelf:all','invite:R','start:R');
assert(value('!!data.p.runs.S.end'));
click('pick:B','continue');
assert.equal(value('data.p.runs.R.scene'),'R01');
const before=saved();
click('journal');journal('R','clues');
assert(!actions().some(k=>k.startsWith('book:')),'Un seul carnet visible');
click('bookBonds:R');contains(value('stories.R.title'));click('close');
click('journalTab:log');journal('R','log');
contains(value('data.p.runs.R.history[0].label'));
click('journalTab:ends');journal('R','ends');
click('journalTab:secrets');journal('R','secrets');
click('secret:LR');
assert(ui.modal.open);
contains(value('stories.R.title'));
click('close');journal('R','secrets');
assert.equal(saved(),before,'Consulter un secret ne le fait pas acheter');
// Le changement de livre est une consultation, jamais une reprise.
click('bookPicker');books('RJS');
assert(!actions().some(k=>k.startsWith('bookScope:')));
contains('En pause');contains('Terminées');
click('book:J');journal('J','secrets');
contains('Retour au carnet actif');
click('book:R');journal('R','secrets');
click('journal');journal('R','secrets');
click('bookPicker');books('RJS');
click('book:J');journal('J','secrets');
assert(actions().includes('secret:LJ')&&!actions().includes('secret:LR'));
assert.equal(saved(),before);
reload();journal('J','secrets');
assert.equal(saved(),before,'Le rechargement a modifié la progression');
// Deux profils peuvent consulter deux carnets et deux rubriques différentes.
click('settings','slot:2');create('Alex');
click('journal');empty();
click('shelf:all','invite:N','start:N','journal','journalTab:ends');
journal('N','ends');
const second=saved();
click('settings','slot:1');
journal('J','secrets');
assert.equal(saved(),before);
click('settings','slot:2');journal('N','ends');
assert.equal(saved(),second);
click('settings','slot:1');
journal('J','secrets');
assert.equal(saved(),before);
click('resume:J');
assert.equal(value('data.page'),'read');
assert.equal(value('data.story'),'J');
assert.equal(value('JSON.stringify(data.p.runs)'),JSON.stringify(JSON.parse(before)[1]));
console.log('OK carnet · débutant, contexte, quatre rubriques, secret, archives 1 puis 3 histoires sur 21, retour à la partie active, reprise ciblée, rechargement et deux profils indépendants.');
