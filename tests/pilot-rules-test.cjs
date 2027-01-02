'use strict';
// Emulateurs Firebase exclusivement. Utiliser une instance locale de recette
// isolée. Les adresses, le projet démo et les ports sont volontairement fixes.
const assert = require('node:assert/strict');
const {randomBytes} = require('node:crypto');
const project = 'demo-silk-society';
const database = 'projects/' + project + '/databases/(default)';
const api = 'http://127.0.0.1:8787/v1/' + database + '/documents';
const auth = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:';
const hex = n => randomBytes(n).toString('hex');
let checks = 0;
async function request(url, token, method='GET', body) {
  const headers = {'Content-Type':'application/json'};
  if(token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch(url, {method, headers, body: body && JSON.stringify(body),redirect:'error'});
  const data = await r.json();
  return {status:r.status,data};
}
function expect(response, status, label) {
  assert.equal(response.status,status, label+' ('+response.status+', '+(response.data.error?.status || 'réponse reçue')+')');
  checks++;
  return response.data;
}
async function account(email=false) {
  const body = email ? {email:hex(6)+'@example.test', password:hex(20)} : {};
  const user = expect(await request(auth+'signUp?key=demo-key',null,'POST',{...body,returnSecureToken:true}),200,'Inscription de test');
  assert.ok(user.localId && user.idToken);
  return {uid:user.localId, token:user.idToken};
}
function fields(data) {
  const names = {boolean:'booleanValue', string:'stringValue', number:'integerValue'};
  return Object.fromEntries(Object.entries(data).map(([k,v])=>[k,{[names[typeof v]]:v}]));
}
const put = (path, token, data) => request(api+'/'+path,token,'PATCH',{fields:fields(data)});
const get = (path, token) => request(api+'/'+path,token);
const remove = (path, token) => request(api+'/'+path,token,'DELETE');
const list = (token,limit) => request(api+':runQuery',token,'POST',{structuredQuery:{
  from:[{collectionId:'silkResults'}],orderBy:[{field:{fieldPath:'updated'},direction:'DESCENDING'}],limit
}});
const commit = (path,token,data,withTime=true) => request(api+':commit',token,'POST',{writes:[{
  update:{name:database+'/documents/'+path,fields:fields(data)},
  updateTransforms:withTime ? [{fieldPath:'updated',setToServerValue:'REQUEST_TIME'}] : []
}]});
async function main(){
  const cfg = 'silkConfig/pilot16';
  const original = await get(cfg,'owner');
  const existing = original.status===200;
  if(!existing) expect(original,404,'Configuration locale initiale');
  const setup = existing ? Object.fromEntries(Object.entries(original.data.fields).map(([k,v])=>[k,Object.values(v)[0]])) :
    {active:true,invite:hex(16),readerKey:hex(16)};
  assert.ok(setup.active && setup.readerKey && setup.invite && setup.readerKey!==setup.invite,'Configuration de test absente ou fermée');
  const users = await Promise.all([account(),account(),account(),account(true)]);
  const [a,b,organizer,password] = users;
  await beta80(a,b,password);
  const esm='silkResults/'+hex(16),drac='silkResults/'+hex(16),result = 'silkResults/'+hex(16), other = 'silkResults/'+hex(16);
  const grant = 'silkReaders/'+organizer.uid, reader = {key:setup.readerKey};
  // Conserver toutes les références créées, y compris les parcours ajoutés.
  // La recette d’intégration qui suit exige un émulateur sans résultats résiduels.
  const created = [result,other,drac,esm,grant];
  const data = {uid:a.uid,invite:setup.invite,rev:1,player:hex(5),story:'E',house:'Clairval',
    scene:'E00',steps:0,locks:0,attraction:0,trust:0,win:false,end:0,level:1,seconds:0,draws:0,
    failures:0,rerolls:0,corrections:0,spent:0,packs:0,coins:100,route:'',rating:0,replay:0};
  try {
    if(!existing) expect(await put(cfg,'owner',setup),200,'Initialisation locale');
    expect(await get(cfg,a.token),403,'Configuration privée');
    expect(await put(cfg,a.token,setup),403,'Configuration réservée');
    expect(await list(null,200),403,'Liste non authentifiée');
    expect(await commit(result,null,data),403,'Création sans authentification');
    expect(await commit(result,password.token,{...data,uid:password.uid}),403,'Identité non anonyme');
    expect(await commit(result,b.token,data),403,'Usurpation à la création');
    expect(await commit(result,a.token,{...data,invite:hex(16)}),403,'Invitation incorrecte');
    expect(await commit(result,a.token,{...data,profileName:'Texte'}),403,'Champ supplémentaire');
    expect(await commit(result,a.token,data,false),403,'Date serveur requise');
    expect(await commit(result,a.token,data),200,'Première étape');
    const next = {...data,steps:3,scene:'E09b',route:'E00:D+ E01:A E02:C-',rev:4};
    expect(await commit(result,a.token,next),200,'Mise à jour et reprise hors ligne');
    expect(await commit(result,a.token,next),200,'Renvoi identique après une interruption');
    expect(await commit(result,a.token,{...next,steps:4}),403,'Révision identique avec des données différentes');
    expect(await commit(result,a.token,data),403,'Révision périmée');
    expect(await commit(result,b.token,{...next,uid:b.uid,rev:5}),403,'Changement de propriétaire');
    expect(await commit(result,a.token,{...next,uid:b.uid,rev:5}),403,'Transfert de partie');
    for(const [k,v] of Object.entries({story:'B',player:hex(5),house:'Bellamy',scene:'B00',coins:-1,
      win:'true',route:'E00:A '.repeat(103),rating:6,extra:'Inattendu',locks:8,level:9999999999})){
      expect(await commit(result,a.token,{...next,rev:5,[k]:v}),403,'Mise à jour invalide '+k);
    }
    const missing = {...next,rev:5};
    delete missing.win;
    expect(await commit(result,a.token,missing),403,'Champ requis manquant');
    expect(await commit(other,b.token,{...data,uid:b.uid,story:'B',scene:'B08r',route:'B00:A B01:B+ B08r:A'}),200,'Route Arthur');
    expect(await commit(drac,b.token,{...data,uid:b.uid,story:'D',scene:'D04b',route:'D00:A D02:B+ D04b:A'}),200,'Route Dracula');
    const paris = {...data,story:'S',scene:'S14',route:'S00:A S02:B+ S14:D',steps:3,end:5,locks:7,first25:true};
    expect(await commit(esm,a.token,{...paris,scene:'S15'}),403,'Hors des 15 scènes d’Esmeralda');
    expect(await commit(esm,a.token,{...paris,scene:'G14'}),403,'Incohérence de scène à Paris');
    expect(await commit(esm,a.token,{...paris,nameTiles:'Profil'}),403,'Le prénom ne figure pas dans les résultats');
    expect(await commit(esm,a.token,paris),200,'Route Esmeralda');
    for(const story of ['R','N','J','K','L','P','V','F','X','Y','T','O','A']){
      const ref='silkResults/'+hex(16),trial={...paris,story,scene:story+'14',route:story+'00:A '+story+'07:B+ '+story+'14:D'};
      created.push(ref);
      expect(await commit(ref,a.token,{...trial,scene:story+'15'}),403,'Scène hors récit '+story);
      expect(await commit(ref,a.token,{...trial,scene:'S14'}),403,'Scène incorrecte '+story);
      expect(await commit(ref,a.token,trial),200,'Parcours '+story)
    }
    expect(await get(result,a.token),403,'Lecture par le joueur');
    expect(await get(result,b.token),403,'Lecture entre joueurs');
    expect(await list(a.token,10),403,'Liste par le joueur');
    expect(await remove(result,a.token),403,'Suppression par le joueur');
    expect(await put(grant,a.token,reader),403,'Inscription pour un autre lecteur');
    expect(await put(grant,organizer.token,{key:data.invite}),403,'Invitation distincte de la clé de lecture');
    expect(await put(grant,organizer.token,{...reader,admin:true}),403,'Champ de rôle arbitraire');
    expect(await put(grant,organizer.token,reader),200,'Activation de la lecture');
    expect(await put(grant,organizer.token,{key:hex(16)}),403,'Changement invalide de clé');
    expect(await get(grant,organizer.token),403,'Clé non relisible');
    expect(await get(cfg,organizer.token),403,'Configuration non relisible');
    expect(await list(organizer.token,201),403,'Plafond de consultation');
    expect(await list(organizer.token),403,'Limite requise');
    const rows = expect(await list(organizer.token,200),200,'Tableau de bord');
    assert.ok(rows.some(x=>x.document?.name.endsWith('/'+result)));
    expect(await get(result,organizer.token),200,'Lecture de détail');
    expect(await remove(result,organizer.token),403,'Suppression par un lecteur');
    expect(await remove(grant,a.token),403,'Révocation pour un autre lecteur');
    if(!existing){
      expect(await put(cfg,'owner',{...setup,active:false,readerKey:hex(16)}),200,'Fermeture de la campagne');
      expect(await commit(result,a.token,{...next,rev:6}),403,'Campagne fermée');
      expect(await list(organizer.token,100),403,'Clé de lecture révoquée');
    }
    expect(await remove(grant,organizer.token),200,'Déconnexion');
    expect(await list(organizer.token,200),403,'Lecture après déconnexion');
    console.log('OK · règles du pilote · '+checks+' assertions HTTP');
  } finally {
    await Promise.all([...created,...(existing?[]:[cfg])].map(async path=>{
      const deleted=await remove(path,'owner');
      assert.ok([200,404].includes(deleted.status),'Nettoyage incomplet de l’émulateur : '+path);
    }));
    await Promise.all(users.map(user=>request(auth+'delete?key=demo-key',null,'POST',{idToken:user.token})));
  }
}
main().catch(e=>{ console.error(e.message); process.exitCode=1; });
async function beta80(a,b,password){
 const path='beta80/'+hex(16), role='betaAdmins80/';
 const issue=token=>write(token,{owner:''},['created']);
 function write(token,data,times){
  return request(api+':commit',token,'POST',{writes:[{
   update:{name:database+'/documents/'+path,fields:fields(data)},
   updateMask:{fieldPaths:Object.keys(data)},
   updateTransforms:times.map(fieldPath=>({fieldPath,setToServerValue:'REQUEST_TIME'}))
  }]})
 }
 const accept=u=>write(u.token,{owner:u.uid,consent:'80.1',seq:1,state:'{}'},['since','at']);
 const update=(u,seq,extra={})=>write(u.token,{seq,state:'{}',...extra},['at']);
 expect(await put(role+a.uid,a.token,{admin:true}),403,'Auto-attribution refusée');
 expect(await issue(a.token),403,'Invitation anonyme refusée');
 expect(await issue(password.token),403,'Compte non habilité');
 const mail=hex(6)+'@example.test',pass=hex(15);
 const make=async op=>expect(await request(auth+op+'?key=demo-key',null,'POST',{email:mail,password:pass,returnSecureToken:true}),200,'Compte de recette');
 const u=await make('signUp');
 expect(await put(role+u.localId,'owner',{active:true}),200,'Désignation hors client');
 expect(await issue(u.idToken),403,'Adresse non vérifiée');
 expect(await request(auth+'update?key=demo-key','owner','POST',{localId:u.localId,emailVerified:true}),200,'Vérification locale');
 const admin=(await make('signInWithPassword')).idToken;
 expect(await issue(admin),200,'Invitation habilitée');
 expect(await get(path,a.token),403,'Code sans lecture préalable');
 expect(await accept(a),200,'Première participation');
 expect(await accept(b),403,'Code déjà utilisé');
 expect(await get(path,b.token),403,'Autre participante');
 expect(await get(path,a.token),200,'Propriétaire');
 expect(await request(api+'/beta80',a.token),403,'Tableau privé');
 expect(await request(api+'/beta80',admin),200,'Tableau habilité');
 expect(await update(a,2),200,'Envoi');
 expect(await update(a,2),403,'Régression');
 expect(await update(a,3,{name:'x'}),403,'Champ imprévu');
 expect(await update(b,3),403,'Écriture tierce');
 expect(await remove(path,b.token),403,'Effacement tiers');
 expect(await remove(path,a.token),200,'Retrait');
 expect(await accept(a),403,'Réutilisation après retrait');
 expect(await put(role+u.localId,'owner',{active:false}),200,'Suspension du rôle');
 expect(await request(api+'/beta80',admin),403,'Accès retiré immédiatement');
 await remove(role+u.localId,'owner')
}
