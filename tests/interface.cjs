'use strict';
// node tests/interface.cjs public/pilot   (Node 18+, aucune dépendance)
// Test du rendu et des actions. Le DOM minimal ne simule pas la mise en page.
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { resolve, join } = require('node:path');
const vm = require('node:vm');
const root = process.argv[2] ? resolve(process.argv[2]) : __dirname;
const store = new Map(), art = new Set();
const localStorage = { getItem: k => store.get(k) ?? null, setItem: (k,v) => store.set(k,String(v)) };
let draws = 0;
const noop = () => {};
function boot() {
  const events = {};
  const app = { querySelector: () => ({scrollIntoView:noop}) };
  const modal = { addEventListener:noop, showModal(){ this.open=true }, close(){ this.open=false } };
  const notice = { classList:{add:noop,remove:noop} };
  const document = {
    querySelector: key => ({'#app':app,'#modal':modal,'#notice':notice})[key],
    documentElement: {classList:{toggle:noop}},
    addEventListener: (key,fn) => {events[key] = fn}
  };
  const env = vm.createContext({document, localStorage, window:{innerWidth:390,scrollTo:noop},
    crypto:{getRandomValues: arr => { draws++; return arr.fill(6) }},
    setTimeout:noop, clearTimeout:noop});
  const run = script => vm.runInContext(script,env);
  for (const file of ['eleanor','arthur','influence','dracula','cecilia','dantes','heathcliff','casanova','game','season','ui']) run(readFileSync(join(root,file+'.js'),'utf8'));
  function screen(){
    const html = modal.open ? modal.innerHTML : app.innerHTML;
    assert.ok(html, 'Écran vide');
    for (const [,src] of html.matchAll(/<img[^>]* src="([^"]+)"/g)) {
      if (!art.has(src)) assert.ok(existsSync(join(root,src)), 'Illustration absente '+src);
      art.add(src);
    }
    return html;
  }
  screen();
  return {
    click(...actions) {
      for (const action of actions) {
        const button = screen().match(/<button\b[^>]*>/g)?.find(b=>b.includes('data-do="'+action+'"'));
        assert.ok(button && !/\bdisabled\b/.test(button),'Commande inaccessible '+action);
        env.action = action;
        run('act(action)');
        screen();
      }
    },
    create(name){
      this.click('begin','house:Ravenshade','faces');
      events.input({target:{id:'name',value:name}});
      if(name!=='Claude')this.click('gallery:classic');this.click(name==='Claude'?'face:23':'face:0','talents','profile:4','sign','seal');
      assert.equal(run('data.p.name'),name);
      assert.equal(run('data.p.coins'),100);
    },
    run
  };
}
let ui = boot();
ui.create('Camille');
ui.click('shelf:hearts');assert.ok(ui.run('app.innerHTML.includes("0 / 10")'));ui=boot();assert.equal(ui.run('libraryTab'),'hearts');ui.click('shelf:books');
ui.click('shop','tab:wear','item:blue','buy:blue:f');
assert.equal(ui.run('data.p.wear'),'blue');
assert.equal(ui.run('data.p.coins'),45);
ui.click('cut:m','item:blue','equip:blue:m');
assert.equal(ui.run('data.p.wornCut'),'m');
assert.equal(ui.run('data.p.wear'),'blue');
assert.equal(ui.run('data.p.coins'),45);
ui.click('boudoir','wardrobe:blue','viewcut:blue:f','equip:blue:f');
assert.equal(ui.run('data.p.wornCut'),'f');
assert.equal(ui.run('data.p.coins'),45);
ui.click('shop','tab:pearls','pack:0');
assert.equal(ui.run('data.p.coins'),45);
ui.click('packYes:0','library','invite:E','start:E','pick:D','reveal');
assert.equal(ui.run('data.p.coins'),85);
assert.equal(ui.run('data.p.runs.E.draw.value'),3);
ui = boot();
assert.equal(ui.run('data.p.runs.E.draw.revealed'),true);
ui.click('settle:accept','continue','library','invite:B','start:B','pick:A','continue','journal');
assert.equal(draws,1);
assert.equal(ui.run('data.p.runs.E.scene'),'E01');
assert.equal(ui.run('data.p.runs.B.scene'),'B01');
assert.ok(ui.run('data.p.notes.E.length && data.p.notes.B.length'));
for (const [i,name] of [[2,'Alex'],[3,'Claude']]) {
  ui.click('settings','slot:'+i);
  ui.create(name);
}
ui = boot();
assert.equal(ui.run('data.p.name'),'Claude');
assert.equal(ui.run('data.p.face'),23);
ui.click('shop','filter:emp','item:lilac','buy:lilac:f','cut:m','item:lilac','equip:lilac:m','tab:access','item:fan','buy:fan:m');
ui=boot();assert.equal(ui.run('data.p.coins'),15);assert.equal(ui.run('data.p.wornCut'),'m');assert.equal(ui.run('data.p.access'),'fan');assert.equal(ui.run('skill(data.p,null,"emp").total-data.p.base.emp'),3);
ui.click('settings','slot:1','library','resume:E');
assert.equal(ui.run('data.p.name'),'Camille');
assert.equal(ui.run('data.p.coins'),85);
assert.equal(ui.run('data.p.wear'),'blue');
assert.equal(ui.run('data.story'),'E');
assert.ok(art.size >= 24);
console.log('OK interface · 3 profils, 2 aventures, boutique, reprise, '+art.size+' illustrations vérifiées');
ui.click('library','shelf:forbidden','invite:D','start:D','pick:A','continue','pick:A','continue');
ui=boot();assert.equal(ui.run('data.p.runs.D.scene'),'D02');
for(const c of 'BAABAC')ui.click('pick:'+c,'continue');
ui.click('pick:D','private','epilogue','album');
assert.ok(ui.run('data.p.earned.Dheart && data.p.owned.includes("cameo")'));
ui.click('season:home');
assert.ok(ui.run('data.p.season.mail.D'));
console.log('OK Dracula · reprise, amour éternel, portrait et courrier');
ui.click('library','shelf:books','invite:C','start:C');
for(const c of 'ABBABA')ui.click('pick:'+c,'continue');
ui=boot();assert.equal(ui.run('data.p.runs.C.scene'),'C07');
for(const c of 'AAAAA')ui.click('pick:'+c,'continue');
ui.click('pick:D','private','epilogue','album');
assert.ok(ui.run('data.p.earned.Cheart && data.p.owned.includes("nightingale") && data.p.owned.includes("cameo") && data.p.season.mail.C'));
assert.equal(ui.run('data.p.runs.C.end.end'),5);
console.log('OK Cécilia · succession, reprise, sept serrures, souvenir et courrier');
