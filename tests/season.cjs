const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
const noop=()=>{};
function boot(id,hash=''){
 storage.setItem('silk.selected',String(id));
 const modal={addEventListener:noop,showModal(){this.open=true},close(){this.open=false}},app={querySelector:()=>null};
 const c=vm.createContext({window:{addEventListener:noop,scrollTo:noop},location:{hash,href:'file:///test.html'+hash,protocol:'file:'},URLSearchParams,crypto:require('crypto').webcrypto,localStorage:storage,setTimeout:noop,clearTimeout:noop,document:{querySelector:k=>k==='#app'?app:k==='#modal'?modal:{classList:{add:noop}},documentElement:{classList:{toggle:noop}},addEventListener:noop}});
 const run=s=>vm.runInContext(s,c);
 for(const name of ['eleanor','arthur','influence','game','society','season','ui'])run(fs.readFileSync('public/pilot/'+name+'.js','utf8'));
 return run
}

let run=boot(1);
run("daily=()=> '2027-01-03'; data.draft={name:'Camille',face:1,house:'Vesper',points:profiles[0][2]};act('seal');data.p.earned.Eheart=true;data.p.earned.Bheart=true;act('season:home')");
const act=(...codes)=>codes.forEach(k=>run("act('season:"+k+"')"));
const coins=()=>run('data.p.coins');
act('draw','draw');assert.equal(coins(),102);
act('E:0');assert.equal(run('data.p.season.mail.E.answers.length'),0);
act('date','court:1','court:0','court:0');assert.equal(coins(),122);
act('week','answer:0');const n=coins();act('answer:1');assert.equal(coins(),n);
run("daily=()=> '2027-01-06'");act('read:E','E:0','B:1','draw');
assert.equal(coins(),n+2);
const orig=run('JSON.stringify(data.p)');
act('lab','skip:3','E:1','skip:7','draw','date','next','cup','exit');
assert.equal(run('JSON.stringify(data.p)'),orig);
run=boot(1);run("daily=()=> '2027-01-10'");act('E:1','B:0');
run("daily=()=> '2027-01-17'");act('E:0','B:0','E:0');assert.equal(run('data.p.tokens'),2);
run("daily=()=> '2027-02-01'");act('date','court:0','court:1');
run("daily=()=> '2027-03-01'");act('date','court:1','court:0');
assert.equal(run('Object.values(data.p.season.dates).filter(x=>x.won).length'),3);
act('lab','skip:3','B:0','next','cup');assert.ok(run('modal.innerHTML.includes("lauréats")'));
console.log('OK · Oracle, Gazette, 3 romances, 6 échanges, sauvegarde, répétition, cérémonie');
