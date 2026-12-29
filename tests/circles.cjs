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
 const circle=(r,k,u='')=>r("act('circle:"+k+":"+u+"')");
 const make=async i=>{
  const r=boot(i);
  r("data.draft={name:'Profil',face:1,house:'Vesper',points:profiles[0][2]};act('seal');data.p.archive.E[2]={}");
  await r("window.Society.act('enter')");await r("window.Society.act('join')");
  await circle(r,'open');return r
 };
 const a=await make(1),b=await make(2),c=await make(3);
 const id=r=>r('data.p.member');
 const html=r=>r('app.innerHTML');
 const send=async(r,msg)=>{r('document.querySelector=(()=>{const q=document.querySelector;return k=>k==="#letter22"?{value:'+JSON.stringify(msg)+'}:q(k)})()');await circle(r,'send')};
 await circle(a,'found');await circle(a,'offer',id(b));await circle(b,'manage');
 assert.ok(html(b).includes('Examiner'));
 await circle(b,'accept',id(a));await circle(b,'join',id(a));
 await circle(a,'salon');await send(a,'Bonjour <b>Cour</b>');await circle(b,'salon');
 assert.ok(html(b).includes('Bonjour &lt;b&gt;'));
 assert.ok(html(b).includes('Bloquer cet auteur'));
 await circle(b,'mute',id(a));assert.ok(b('modal.innerHTML').includes('Confirmer le blocage'));
 await circle(b,'block',id(a));await circle(b,'salon');assert.ok(!html(b).includes('Bonjour'));
 await circle(b,'allow',id(a));await circle(b,'salon');assert.ok(html(b).includes('Bonjour'));
 await circle(a,'dm',id(b));await send(a,'Secret');
 await circle(b,'dm',id(a));assert.ok(html(b).includes('Secret'));
 await circle(b,'members');await circle(b,'block',id(a));await circle(a,'refresh');assert.ok(!html(a).includes('Secret'));
 await circle(b,'allow',id(a));await a('window.Society.sync()');assert.equal(a('data.p.influence'),100);
 await circle(c,'found');await circle(c,'offer',id(b));await circle(b,'manage');await circle(b,'join',id(c));await circle(b,'salon');
 assert.ok(!html(b).includes('Bonjour'));await a('window.Society.sync()');assert.equal(a('data.p.influence'),0);
 await c('window.Society.sync()');assert.equal(c('data.p.influence'),100);
 await circle(b,'manage');await circle(b,'quit');assert.ok(html(b).includes('30 jour'));assert.ok(!html(b).includes('Fonder'));
 console.log('OK · trois profils, invitation, Salon, missives, blocage et transfert de 100 points');
}
test().catch(e=>{console.error(e);process.exit(1)})
