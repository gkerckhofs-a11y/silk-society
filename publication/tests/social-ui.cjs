const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
const noop=()=>{};
function boot(id,hash=''){
 storage.setItem('silk.selected',String(id));
 const modal={addEventListener:noop,showModal(){this.open=true},close(){this.open=false}},app={querySelector:()=>null};
 const c=vm.createContext({window:{addEventListener:noop,scrollTo:noop},location:{hash,href:'file:///test.html'+hash,protocol:'file:'},URLSearchParams,crypto:require('crypto').webcrypto,localStorage:storage,setTimeout:noop,clearTimeout:noop,document:{querySelector:k=>k==='#app'?app:k==='#modal'?modal:{classList:{add:noop}},documentElement:{classList:{toggle:noop}},addEventListener:noop}});
 const run=s=>vm.runInContext(s,c);
 for(const name of ['eleanor','arthur','influence','game','circles','society','season','ui'])run(fs.readFileSync('public/pilot/'+name+'.js','utf8'));
 return run
}
async function test(){
 const a=boot(1);
 const create=async run=>{run("data.draft={name:'Camille',face:1,house:'Vesper',points:profiles[0][2]};act('seal')");await run("window.Society.act('enter')");await run("window.Society.act('join')");assert.ok(run('data.p.member'))};
 await create(a);await a("window.Society.act('letter')");assert.ok(a("modal.innerHTML.includes('#cour=')"));const id=a('data.p.member');
 a("act('start:E')");await a("window.Society.act('ask')");const poll=a('data.p.polls[0].id');
 for(let i=2;i<=3;i++){
 const b=boot(i,'#cour='+id+'&avis='+poll);await b("window.Society.act('open')");await b("window.Society.act('vote',0)");await create(b);
 b('data.p.archive.E[2]={}');await b('window.Society.sync()')
 }
 await a('window.Society.sync()');assert.equal(a('rank(data.p)'),'Baron');await a("window.Society.act('show',0)");assert.ok(a("modal.innerHTML.includes('2 voix')"));console.log('OK · lettre, conseil, deux votes, deux filleuls, baron')
}
test().catch(e=>{console.error(e);process.exit(1)})
