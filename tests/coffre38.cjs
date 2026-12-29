'use strict';
// Parcours UI avec Firebase simulé en mémoire. Aucun compte réel, aucun accès réseau, aucun e-mail envoyé.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'public/pilot'),file=name=>fs.readFileSync(path.join(root,name),'utf8');
const scripts=Array.from(file('index.html').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g),([,opts,text])=>{
 const src=opts.match(/src="(.*?\.js)"/)?.[1];return new vm.Script(src?file(src):text,{filename:src||'inline'})
});
const noop=()=>{},testAddress='test@example.invalid',testValue='Démonstration-vide',db=new Map();
let calls=0,counter=0,failWrite=false,failReset=false;
function boot(){
 const events={},store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
 const app={querySelector:s=>s==='.rail24'?null:{scrollIntoView:noop},querySelectorAll:()=>[]};
 const modal={addEventListener:noop,showModal(){this.open=true},close(){this.open=false},querySelector:()=>null};
 let fields={};
 Object.defineProperty(modal,'innerHTML',{set(s){
  this.text=s;fields={};
  for(const [html,id] of s.matchAll(/<[^<>]+\bid="([^"]+)"[^<>]*>/g)){
    fields[id]={value:html.match(/\bvalue="([^"]*)"/)?.[1]||'',checked:false,open:false,type:html.match(/type="(.*?)"/)?.[1],lang:'fr',focus:noop,setAttribute(k,v){this[k]=v}}
  }
 },get(){return this.text}});
 const notice={classList:{add:noop,remove:noop}},document={querySelector:s=>({'#app':app,'#modal':modal,'#notice':notice})[s]||fields[s.slice(1)],querySelectorAll:()=>[],documentElement:{classList:{toggle:noop}},addEventListener:(k,fn)=>events[k]=fn};
 const auth={
  currentUser:null,setPersistence:async p=>assert.equal(p,'none'),onAuthStateChanged:f=>{queueMicrotask(()=>f(auth.currentUser));return noop},
  async createUserWithEmailAndPassword(email,pass){
   calls++;assert.equal(email,testAddress);assert.equal(pass,testValue);
   if(db.has('user'))throw {code:'auth/email-already-in-use'};
   const user={email,uid:'privateSlot',async reauthenticateWithCredential(credential){assert.equal(credential,'credential')},async delete(){db.delete('user');auth.currentUser=null}};
   db.set('user',user);this.currentUser=user
  },
  async signInWithEmailAndPassword(email,pass){
   assert.equal(email,testAddress);assert.equal(pass,testValue);assert(db.has('user'));this.currentUser=db.get('user')
  },
  async signOut(){this.currentUser=null},
  async sendPasswordResetEmail(email){assert.equal(email,testAddress);assert.equal(auth.languageCode,'fr');calls++;if(failReset)throw {code:'auth/user-not-found'}}
 };
 const doc={async get(){return {data:()=>db.get('copy')}}},fsdb={collection(name){assert.equal(name,'vault21');return {doc(uid){assert.equal(uid,auth.currentUser.uid);return doc}}},
  async runTransaction(work){
   if(failWrite)throw Error('offline');
   await work({get:async d=>d.get(),set(d,content){assert.equal(d,doc);db.set('copy',content)},delete(d){assert.equal(d,doc);db.delete('copy')}})
  }
 };
 const firebase={apps:[],auth:{Auth:{Persistence:{NONE:'none'}},EmailAuthProvider:{credential(e,p){assert.equal(e,testAddress);assert.equal(p,testValue);return 'credential'}}},
   firestore:{FieldValue:{serverTimestamp(){return {seconds:++counter,nanoseconds:0,toDate:()=>new Date(0)}}}},
   initializeApp(cfg,name){assert.equal(name,'vault21');assert.equal(cfg.projectId,'silk-society');const client={auth:()=>auth,firestore:()=>fsdb,name};this.apps.push(client);return client}
 };
 const window={firebase,innerWidth:390,scrollTo:noop,addEventListener:noop};
 const ctx=vm.createContext({document,window,Blob,URL:{createObjectURL:b=>{window.exported=b;return "blob:test"},revokeObjectURL:noop},localStorage:storage,crypto:{getRandomValues:a=>a.fill(2)},location:{protocol:'https:',hash:'',hostname:'silk-society.web.app',href:'https://silk-society.web.app/'},setTimeout:noop,clearTimeout:noop,TextEncoder,AbortSignal,URLSearchParams,firebase,fetch:async url=>{
   assert.equal(url,'/__/firebase/init.json');return {ok:true,json:async()=>({projectId:'silk-society',apiKey:'demo',appId:'demo'})}
 }});
 for(const script of scripts)script.runInContext(ctx);
 const run=expr=>vm.runInContext(expr,ctx),act=run('act'),html=()=>modal.open?modal.innerHTML:app.innerHTML;
 async function click(...list){
   for(const k of list){
     assert(html().includes('data-do="'+k+'"'),k+' inaccessible');
     await act(k)
   }
 }
 async function start(pre=false){
  if(pre)await click('browse','browse:R','begin:R');else await click('begin');
  await click('house:Ravenshade','faces');
  events.input({target:{id:'name',value:'Camille'}});
  await click('face:23','characterGender:men','talents','profile:4','sign','seal');
  assert.match(html(),/Le registre est signé/)
 }
 const field=id=>fields[id];
 const fill=()=>{fields.mail21.value=testAddress;fields.pass21.value=testValue;if(fields.passConfirm38)fields.passConfirm38.value=testValue};
 const agree=async()=>{fields.policy38.open=true;await click('vault:read');fields.adult38.checked=fields.agree38.checked=true};
 return {click,run,html,start,field,fill,agree,auth,store,window,document,events}
}
(async()=>{
 let a=boot();
 await a.click('notices:fr');assert.match(a.html(),/0652.591.452/);await a.click('notices:en');assert.match(a.html(),/Legal notice/);await a.click('close');
 await a.start(true);await a.click('vault:later');assert.match(a.html(),/La lettre de trop/);assert.equal(calls,0);
 a=boot();await a.start(true);await a.click('vault:register');
 assert.equal(a.field('pass21').type,'password');assert(!a.field('adult38').checked&&!a.field('agree38').checked);
 await a.click('vault:reveal');assert.equal(a.field('pass21').type,'text');assert.equal(a.field('passConfirm38').type,'text');
 a.document.hidden=true;a.events.visibilitychange();assert.equal(a.field('pass21').type,'password');
 a.fill();a.field('passConfirm38').value='x';await a.click('vault:create');assert.match(a.field('status38').textContent,/différents/);
 a.fill();await a.click('vault:create');assert.equal(calls,0);assert(a.field('policy38').open);
 await a.click('vault:en');assert.match(a.field('copy38').innerHTML,/Legal notice/);
 await a.click('vault:read','vault:create');assert.equal(calls,0);a.field('adult38').checked=true;
 await a.click('vault:create');assert.equal(calls,0);a.field('agree38').checked=true;
 await a.click('vault:create');assert.equal(calls,1);assert.match(a.html(),/Personnage sauvegardé/);
 const copy=db.get('copy'),v=JSON.parse(copy.payload);assert.equal(copy.rev,1);assert.equal(v.p.name,'Camille');assert.equal(v.p.gender,'men');
 assert.equal(v.receipt.version,a.window.SilkNotices.version);assert(v.receipt.adult&&v.receipt.save&&v.receipt.at);assert.equal(v.receipt.lang,'en');
 for(const s of [copy.payload,...a.store.values()]){assert(!s.includes(testAddress));assert(!s.includes(testValue))}
 await a.click('vault:later');assert.match(a.html(),/La lettre de trop/);
 let b=boot();await b.click('vault:open','vault:forgot');b.field('mail21').value=testAddress;await b.click('vault:reset');
 const answer=b.field('status38').textContent;assert.match(answer,/Si cette adresse/);failReset=true;
 await b.click('vault:forgot','vault:reset');assert.equal(answer,b.field('status38').textContent);assert.equal(calls,3);
 b.fill();await b.click('vault:login','vault:load');assert.equal(b.run('data.p.name'),'Camille');assert.equal(b.run('data.p.gender'),'men');
 await b.click('settings','vault:open','vault:confirm','vault:save');assert.equal(db.get('copy').rev,2);
 await b.click('vault:open','vault:confirm');db.set('copy',{...db.get('copy'),updated:{...db.get('copy').updated,seconds:99}});await b.click('vault:save');assert.match(b.html(),/Copie modifiée/);
 await b.click('vault:open','vault:eraseAsk','vault:erase');assert(!db.has('copy'));assert(db.has('user'));
 await b.click('vault:deleteAsk');b.field('pass21').value=testValue;db.set('copy',copy);await b.click('vault:delete');
 assert.match(b.html(),/Copie modifiée/);assert(db.has('user')&&db.has('copy'));
 await b.click('vault:open','vault:deleteAsk');b.field('pass21').value=testValue;await b.click('vault:delete');assert.equal(db.size,0);assert.equal(b.run('data.p.name'),'Camille');
 const c=boot();await c.start();await c.click('vault:register');c.fill();await c.agree();failWrite=true;
 await c.click('vault:create');assert.match(c.html(),/première sauvegarde n’a pas été confirmée/);assert(!db.has('copy'));
 failWrite=false;await c.click('vault:open','vault:confirm');await c.agree();await c.click('vault:save');assert(db.has('copy'));
 await c.click('vault:later','settings','slot:2');assert(!c.auth.currentUser);
 // Recette V0.40, sessions séparées, aucune identité persistée.
 db.clear();const d=boot();await d.start();await d.click('vault:register');
 d.fill();await d.agree();assert.equal(d.field('auto40').checked,false);
 d.field('auto40').checked=true;await d.click('vault:create','vault:later');
 const vault=d.window.Vault;
 d.run("data.p.coins=74;persist()");await vault.flush();
 assert.equal(db.get('copy').rev,2);assert.equal(JSON.parse(db.get('copy').payload).p.coins,74);
 d.run("persist()");await vault.flush();assert.equal(db.get('copy').rev,2);
 await d.click('settings','vault:open');assert.match(d.html(),/automatique à jour/);
 const u=d.auth.currentUser;let sent=0;
 u.sendEmailVerification=async()=>{sent++};u.reload=async()=>{u.emailVerified=true};u.getIdToken=async force=>assert.equal(force,true);
 await d.click('vault:verify');assert.equal(sent,1);await d.click('vault:refreshEmail');assert.match(d.html(),/Adresse vérifiée/);
 await d.click('vault:exportAsk');assert.match(d.html(),/lisible en clair/);
 let blob,download;
 d.document.body={append:noop};d.document.createElement=()=>({click(){download=this.download},remove:noop});
 await d.click('vault:export');assert.equal(download,'Silk-Society-coffre.json');
 const file=JSON.parse(await d.window.exported.text());assert.equal(file.revision,2);assert.equal(file.email,testAddress);
 assert(!JSON.stringify(file).includes(testValue));
 await d.click('close');
 const copy2=db.get('copy');db.set('copy',{...copy2,rev:3});
 d.run('data.p.coins=56;persist()');await vault.flush();
 assert.match(vault.indicator(),/autre appareil/);assert.equal(JSON.parse(db.get('copy').payload).p.coins,74);assert.equal(d.run('data.p.coins'),56);
 await d.click('settings','vault:open');db.set('copy',{...copy2,rev:4});
 await d.click('vault:load');assert.match(d.html(),/Copie modifiée/);assert.equal(d.run('slot'),1);
 await d.click('vault:open','vault:confirm');d.field('auto40').checked=true;await d.click('vault:save','vault:later');
 failWrite=true;d.run('data.p.coins=43;persist()');await vault.flush();assert.match(vault.indicator(),/suspendue/);
 failWrite=false;assert.equal(db.get('copy').rev,5);
 await d.click('settings','vault:open','vault:confirm');d.field('auto40').checked=true;await d.click('vault:save','vault:later');
 await d.click('settings','slot:2');await vault.flush();assert(!d.auth.currentUser);assert.equal(db.get('copy').rev,6);assert.equal(vault.indicator(),'');
 for(const patch of [{coins:-1},{level:'1'},{runs:{bad:{}}},{owned:['invalid']}])assert.throws(()=>vault.decode(JSON.stringify({...v,p:{...v.p,...patch}})));
 assert.throws(()=>vault.decode('{"__proto__":{}}'));
 assert.match(fileNotice(),/index.html#suppression/);
 function fileNotice(){return fs.readFileSync(path.join(root,'suppression.html'),'utf8')}
 console.log('OK · session automatique, stabilité des révisions, vérification, export, conflit distant, hors ligne et changement de profil');
 console.log('OK · inscription et report, lecture, majorité, accord, copie, reprise, conflit, affichage, récupération, déconnexion, retrait et suppression sur service simulé');
})().catch(err=>{console.error(err.stack?.slice(0,550)||'Échec');process.exitCode=1});
