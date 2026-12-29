'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'public/pilot');
const defs=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../config/environments.json'),'utf8'));
const envCode=fs.readFileSync(path.join(root,'environment.js'),'utf8'),sessionCode=fs.readFileSync(path.join(root,'firebase-session.js'),'utf8');
function setup(name,hostname,protocol='https:',project='silk-society'){
 let calls=0;
 const authEndpoints=[],dbEndpoints=[],apps=[];
 const auth=function(){return {useEmulator:url=>authEndpoints.push(url),onAuthStateChanged:f=>{queueMicrotask(()=>f({uid:'mock',isAnonymous:true}));return ()=>{}}}};
 const db=function(){return {useEmulator:(host,port)=>dbEndpoints.push([host,port])}};
 const firebase={apps,auth:Object.assign(()=>{},{}),firestore:{FieldValue:{serverTimestamp(){}}},initializeApp(cfg){const a={name:'[DEFAULT]',options:cfg,auth,firestore:db};apps.push(a);return a}};
 const window={SilkEnvConfig:{environment:name,...defs[name]},firebase};
 const ctx=vm.createContext({window,location:{hostname,protocol},fetch:async(url)=>{calls++;assert.equal(url,'/__/firebase/init.json');return {ok:true,json:async()=>({projectId:project,apiKey:'mock',appId:'mock'})}},firebase,AbortSignal,queueMicrotask});
 vm.runInContext(envCode,ctx);vm.runInContext(sessionCode,ctx);
 return {window,apps,authEndpoints,dbEndpoints,fetches:()=>calls}
}
(async()=>{
 const wrong=setup('pilot','example.invalid');
 await assert.rejects(wrong.window.silkSdk38(),/non configuré/);assert.equal(wrong.fetches(),0);
 const file=setup('local','','file:');
 await assert.rejects(file.window.silkSdk38(),/non configuré/);assert.equal(file.fetches(),0);
 for(const name of ['staging','production']){
  const e=setup(name,'silk-society.web.app');assert.equal(e.window.SilkEnvironment.enabled,false);
  await assert.rejects(e.window.silkSdk38(),/non configuré/);assert.equal(e.fetches(),0);
 }
 for(const env of Object.keys(defs))for(const host of ['silksociety.app','www.silksociety.app']){
  if(env==='pilot'&&host==='silksociety.app'){
   const site=setup(env,host);await site.window.SilkSession();
   assert.equal(site.apps[0].options.projectId,'silk-society');
   assert.equal(setup(env,host,'http:').window.SilkEnvironment.enabled,false);
   continue
  }
  const test=setup(env,host);
  assert.equal(test.window.SilkEnvironment.enabled,false);
  await assert.rejects(test.window.silkSdk38(),/non configuré/);assert.equal(test.fetches(),0);
 }
 const insecure=setup('pilot','silk-society.web.app','http:');
 await assert.rejects(insecure.window.silkSdk38(),/non configuré/);assert.equal(insecure.fetches(),0);
 const cross=setup('pilot','silk-society.web.app','https:','different-project');
 await assert.rejects(cross.window.silkSdk38(),/Projet Firebase différent/);assert.equal(cross.apps.length,0);
 const local=setup('local','127.0.0.1','http:');await local.window.SilkSession();
 assert.equal(local.fetches(),0);assert.equal(local.apps[0].options.projectId,'demo-silk-society');
 assert.deepEqual(local.authEndpoints,['http://127.0.0.1:9099']);assert.deepEqual(local.dbEndpoints,[['127.0.0.1',8787]]);
 const actual=setup('pilot','silk-society.web.app');await actual.window.SilkSession();
 assert.equal(actual.fetches(),1);assert.equal(actual.apps[0].options.projectId,'silk-society');
 assert.deepEqual(actual.authEndpoints,[]);assert.deepEqual(actual.dbEndpoints,[]);
 console.log('OK environnements · origine, protocole, projet, absence de réseau des environnements planifiés et émulateurs locaux');
})().catch(e=>{console.error(e);process.exit(1)});
