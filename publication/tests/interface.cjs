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
  for (const file of ['eleanor','arthur','influence','dracula','cecilia','dantes','heathcliff','casanova','esmeralda','merteuil','noor','julian','sultan','leyla','pirate','officier','louise','sade','lazare','nemo','othello','adele','game','season','ui']) run(readFileSync(join(root,file+'.js'),'utf8'));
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
ui.click('shelf:hearts');assert.ok(ui.run('app.innerHTML.includes("0 / 21")'));ui=boot();assert.equal(ui.run('libraryTab'),'hearts');ui.click('library');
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
ui.click('library','shelf:all','collections','shelf:forbidden','invite:D','start:D','pick:A','continue','pick:A','continue');
ui=boot();assert.equal(ui.run('data.p.runs.D.scene'),'D02');
for(const c of 'BAABAC')ui.click('pick:'+c,'continue');
ui.click('pick:D','private','epilogue','album');
assert.ok(ui.run('data.p.earned.Dheart && data.p.owned.includes("cameo")'));
ui.click('season:home');
assert.ok(ui.run('data.p.season.mail.D'));
console.log('OK Dracula · reprise, amour éternel, portrait et courrier');
ui.click('library','invite:C','start:C');
for(const c of 'ABBABA')ui.click('pick:'+c,'continue');
ui=boot();assert.equal(ui.run('data.p.runs.C.scene'),'C07');
for(const c of 'AAAAA')ui.click('pick:'+c,'continue');
ui.click('pick:D','private','epilogue','album');
assert.ok(ui.run('data.p.earned.Cheart && data.p.owned.includes("nightingale") && data.p.owned.includes("cameo") && data.p.season.mail.C'));
assert.equal(ui.run('data.p.runs.C.end.end'),5);
console.log('OK Cécilia · succession, reprise, sept serrures, souvenir et courrier');
ui.click('library');
assert.ok(ui.run('storyIds.every(k=>!/\\b18\\d\\d\\b/.test(settingOf(k)))'));
assert.ok(ui.run('app.innerHTML.includes("Paris") && !app.innerHTML.includes("1848")'));
ui.click('shelf:all','collections','shelf:legends','invite:G');
assert.ok(ui.run('modal.innerHTML.includes("Venise · Bal masqué privé") && !modal.innerHTML.includes("XIXᵉ")'));
ui.click('close','library','invite:S');
assert.ok(ui.run('modal.innerHTML.includes("Paris · 24 ans") && modal.innerHTML.includes("bal des Fous")'));
assert.ok(ui.run('modal.innerHTML.includes("Intermédiaire · 3/5")'));
ui.click('close','shelf:all','collections','shelf:legends','invite:S','start:S');
assert.equal(ui.run('data.story'),'S');
for(const [index,c] of [...'BCADBACBDACBADC'].entries()){
 if(index===7){
  ui=boot();assert.equal(ui.run('data.p.runs.S.scene'),'S07');
  ui.click('library','resume:S');
 }
 ui.click('pick:'+c);
 if(index<14)ui.click('continue');
}
ui.click('private','epilogue');
assert.equal(ui.run('data.p.runs.S.end.end'),5);
assert.ok(ui.run('data.p.earned.Sheart&&data.p.owned.includes("tambourine")&&data.p.season.mail.S'));
assert.equal(ui.run('data.p.runs.S.end.nameTiles'),'Camille');
assert.ok(ui.run('app.innerHTML.includes("tiles27")'));
ui.click('journal','bookPicker','book:S','journalTab:ends','kept:S:5');
assert.ok(ui.run('modal.innerHTML.includes("tiles27")'));
ui.click('close','boudoir','wardrobe:tambourine','equip:tambourine:f');
assert.equal(ui.run('data.p.access'),'tambourine');
assert.ok(ui.run('ceciliaScene({...data.p.runs.C,scene:"C03"},data.p).choices[0].label.includes("tambourin")'));
ui.click('library','shelf:after','kept:S:5','preview:S:5');
assert.ok(ui.run('modal.innerHTML.includes("Stendre.webp")'));
ui.click('close','settings','quiet','close','kept:S:5');
assert.ok(!ui.run('modal.innerHTML.includes("preview:S:5")'));
assert.ok(ui.run('modal.innerHTML.includes("tiles27")'));
const markup=ui.run(`epilogueText({nameTiles:'Á<"&👩🏾',epilogue:'Avant\\n\\nÁ<"&👩🏾\\n\\nAprès'})`);
assert.equal((markup.match(/aria-hidden="true"/g)||[]).length,5);
assert.ok(markup.includes('&lt;&quot;&amp;')&&markup.includes('Après'));
console.log('OK Esmeralda · accès direct, bibliothèque, reprise, tuiles, souvenir, mode discret');

// Lazare est directement disponible et conserve son portrait de soirée à la reprise.
ui.click('close','settings','quiet','close','library','shelf:all','invite:Y');
assert.ok(ui.run('modal.innerHTML.includes("Difficile · 4/5") && modal.innerHTML.includes("La minute volée")'));
ui.click('start:Y');
for(const [i,answer] of [...'BDCABCDBACDBACA'].entries()){
 if(i===12){
  ui.click('library','gender:women');
  ui=boot();
  assert.ok(ui.run('app.innerHTML.includes(\'data-hero="Y"\')'));
  ui.click('resume:Y');
  assert.ok(ui.run('app.innerHTML.includes("Y12soir.webp")'));
  ui.click('settings','quiet','close');
  assert.ok(ui.run('app.innerHTML.includes("Y12.webp")&&!app.innerHTML.includes("Y12soir.webp")'));
  ui.click('settings','quiet','close');
 }
 if(i===13)assert.ok(ui.run('app.innerHTML.includes("Y13soir.webp")'));
 ui.click('pick:'+answer);
 if(i<14)ui.click('continue');
}
ui.click('private');
assert.ok(ui.run('app.innerHTML.includes("Ytendre.webp")'));
ui.click('epilogue');
assert.ok(ui.run('data.p.earned.Yheart&&data.p.owned.includes("hummingbird")&&data.p.season.mail.Y'));
assert.equal(ui.run('data.p.runs.Y.end.end'),5);
assert.ok(ui.run('app.innerHTML.includes("Y14.webp")'));
ui.click('shelf:after','kept:Y:5','preview:Y:5');
assert.ok(ui.run('modal.innerHTML.includes("Ytendre.webp")'));
ui.click('close','boudoir','wardrobe:hummingbird','equip:hummingbird:f');
assert.equal(ui.run('data.p.access'),'hummingbird');
console.log('OK Lazare · difficulté, reprise, images de soirée et mode discret, amour exceptionnel, album, courrier et colibri');
