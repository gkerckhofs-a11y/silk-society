'use strict';
// Le navigateur et Firebase utilisent ici un projet démo temporaire uniquement.
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'pilot');
const store=new Map();
const localStorage={get length(){return store.size},key(i){return [...store.keys()][i]},getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
const noop=()=>{},ui={querySelector:()=>({scrollIntoView:noop})},dialog={showModal(){this.open=true},close(){this.open=false},addEventListener:noop};
const dom={querySelector:k=>({'#app':ui,'#modal':dialog,'#notice':{classList:{add:noop,remove:noop}}})[k],querySelectorAll:()=>[],addEventListener:noop,documentElement:{classList:{toggle:noop}}};
const projectId='demo-silk-society';
const cfg='http://127.0.0.1:8787/v1/projects/'+projectId+'/databases/(default)/documents/silkConfig/pilot16';
const invite='a'.repeat(32),readerKey='b'.repeat(32);
const headers={Authorization:'Bearer owner','Content-Type':'application/json'};
const firebase=require('firebase/compat/app').default;
require('firebase/compat/auth');require('firebase/compat/firestore');
const waits=async pred=>{for(let i=0;i<200;i++){if(await pred())return;await new Promise(r=>setTimeout(r,50))}throw Error('Transmission incomplète')};
async function test(){
 const patch=await fetch(cfg,{method:'PATCH',headers,body:JSON.stringify({fields:{active:{booleanValue:true},readerKey:{stringValue:readerKey},invite:{stringValue:invite}}})});
 assert.equal(patch.status,200);
 const window={scrollTo:noop,addEventListener:noop,innerWidth:390,firebase};
 const program=['eleanor','arthur','influence','dracula','cecilia','dantes','heathcliff','casanova','game','firebase-session','study','circles','society','season','cloud','ui'].map(file=>fs.readFileSync(path.join(root,file+'.js'),'utf8')).join('\n;\n');
 const run=Function('document','window','firebase','location','localStorage',program+'\n;return code=>eval(code)')(dom,window,firebase,{hash:'#test='+invite,hostname:'127.0.0.1'},localStorage);
 const click=(...actions)=>actions.forEach(a=>run('act('+JSON.stringify(a)+')'));
 const create=agree=>{
   click('begin','join:'+agree,'house:Valrose','faces','gallery:classic','face:0');
   run('data.draft.name="NomPrive"');
   click('talents','profile:4','sign','seal');
 };
 create('no');click('start:B','pick:A');assert.equal(firebase.apps.length,0);
 click('slot:2');create('yes');click('buy:blue:m','start:B');
 const r=await window.SilkSession();
 const ref=r.db.collection('silkResults');
 await assert.rejects(ref.limit(200).get(),e=>e.code==='permission-denied');
 await r.db.collection('silkReaders').doc(r.uid).set({key:readerKey});
 const items=async()=> (await ref.orderBy(firebase.firestore.FieldPath.documentId()).limit(200).get({source:'server'})).docs.map(d=>d.data());
 await waits(async()=> (await items()).length===1);
 assert.equal((await items())[0].spent,55);
 run('card=()=>4');
 for(const code of 'BACABDCBBBBB'){
   const choice=run('scene(data.p.runs.B,data.p).choices.find(q=>q.id==="'+code+'")');
   click((choice.ok.consume?'give:':'pick:')+code);
   if(run('data.p.runs.B.draw'))click('reveal','settle:accept');
   assert.ok(run('data.p.runs.B.feedback'));
   if(!run('data.p.runs.B.end'))click('continue');
 }
 click('epilogue','rating:5','replay:1');
 await waits(async()=>(await items()).find(d=>d.rating===5&&d.replay===1));
 const last=(await items())[0];
 assert.equal(last.end,5);assert.equal(last.locks,7);assert.equal(last.route.split(' ').length,12);assert.ok(!JSON.stringify(last).includes('NomPrive'));
 click('start:E','pick:D','reveal','settle:accept');
 await waits(async()=>(await items()).find(d=>d.story==='E'&&d.steps===1));
 click('start:B');
 await waits(async()=>(await items()).length===3);
 click('packYes:0');
 const visits=r.db.collection('visits21').limit(200);await waits(async()=> (await visits.get()).docs.some(d=>d.data().packs===1));
 click('start:D');
 for(const c of 'AABAABACD'){click('pick:'+c);if(!run('data.p.runs.D.end'))click('continue')}
 await waits(async()=>(await items()).find(d=>d.story==='D'&&d.end===5&&d.locks===7));
 assert.equal(last.first25,true);
 click('start:C');
 for(const c of 'ABBABAAAAAAD'){click('pick:'+c);if(!run('data.p.runs.C.end'))click('continue')}
 await waits(async()=>(await items()).find(d=>d.story==='C'&&d.end===5&&d.locks===7));
 assert.equal((await items()).filter(d=>d.first25).length,1);
 for(const [id,path] of Object.entries({M:'ACABBBBBABBBAE',H:'BAABCAABBBAD',G:'CBDABCABDABCADC'})){
   click('start:'+id);
   for(const c of path){click('pick:'+c);if(run('data.p.runs.'+id+'.draw'))click('reveal','settle:accept');if(!run('data.p.runs.'+id+'.end'))click('continue')}
   await waits(async()=>(await items()).find(d=>d.story===id&&d.end===5&&d.locks===7));
 }
 assert.equal((await items()).filter(d=>d.first25).length,1);
 click('stopConfirmed','start:E');
 assert.equal(run('data.studyChoice'),false);
 assert.equal((await items()).length,8);
 const vault=window.Vault,app=await vault.connect();
 const email='player'+Date.now()+'@example.com',pass='DemoOnlyAccount!';
 const user=(await app.auth().createUserWithEmailAndPassword(email,pass)).user;
 const doc=app.firestore().collection('vault21').doc(user.uid);
 const payload=run('window.Vault.snapshot(data)');
 assert(!payload.includes('"report"'));
 await doc.set({payload,rev:1,updated:r.ts()});
 await assert.rejects(r.db.collection('vault21').doc(user.uid).get(),e=>e.code==='permission-denied');
 await assert.rejects(doc.set({payload,rev:1,updated:r.ts()}),e=>e.code==='permission-denied');
 await app.auth().signOut();
 await app.auth().signInWithEmailAndPassword(email,pass);
 await vault.action('open');await vault.action('load');
 assert.equal(run('slot'),3);assert.equal(run('data.p.name'),'NomPrive');
 assert.equal(run('data.studyChoice'),undefined);
 assert.equal(run('data.p.runs.E.report'),undefined);
 await vault.action('save');assert.equal((await doc.get()).data().rev,2);
 console.log('OK · coffre, isolation, reprise, visites, packs');
 console.log('OK · session Firebase, refus, anonymat du nom, 7 récits, 7 serrures, avis, achat, relecture et retrait.');
}
test().then(()=>process.exit(0),err=>{console.error(err);process.exit(1)});
