'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
// Lancer depuis la racine du dossier.
const canonical=vm.createContext({});
for(const file of ['influence','game'])vm.runInContext(fs.readFileSync('public/pilot/'+file+'.js','utf8'),canonical);
const origin=vm.runInContext('({stories,piste34,conseils34,secrets35})',canonical);
const slots=new Set(),roles={T:['Capitaine-Nemo','nemo',9,'D'],O:['Othello','othello',8,'C'],A:['Adele-Baptiste','adele',7,'B']};
for(const [id,[filename,key,friendAt,friendPick]] of Object.entries(roles)){
 const file=fs.readFileSync('Lectures/'+filename+'.html','utf8'),code=file.split('<script>')[1].split('</script>')[0];
 const meta={story:origin.stories[id],conseils:origin.conseils34[id],secret:origin.secrets35[id],piste:Object.fromEntries(Object.entries(origin.piste34).filter(([k])=>k[0]===id))};
 const path=Object.values(meta.piste).join(''),read=n=>String(fs.readFileSync('public/pilot/'+n+'.js'));
 assert(code.includes(read(key)));
 const sim=new Map(),storage={getItem:k=>sim.get(k),setItem:(k,v)=>sim.set(k,v)};
 const fakeElement=()=>({value:'Camille',open:false,addEventListener(){},showModal(){this.open=true},close(){this.open=false},querySelector(){return null},focus(){},setCustomValidity(){},innerHTML:''});
 const body={classList:{toggle(){}}},root=fakeElement(),modal=fakeElement(),firstName=fakeElement();
 function mount(){
  const cx=vm.createContext({document:{body,getElementById:k=>({root,modal,firstName})[k]},localStorage:storage,window:{scrollY:0,scrollTo(){}},crypto:globalThis.crypto});
  return vm.runInContext(code+'\n;({click:x=>dispatch({target:{closest:()=>({dataset:{do:x}})}}),get r(){return r},get p(){return p},slot,stories,pics,locks,notice35,retour34,scene,view,quiet:x=>{state.quiet=x;view()}})',cx);
 }
 let app=mount();
 const click=x=>{app.click(x);assert(!root.innerHTML.includes('undefined'));assert(!modal.innerHTML.includes('undefined'))};
 const assertPic=x=>assert(root.innerHTML.includes(app.pics[x]),x);
 const buy=(k,n)=>{
  const was=app.p.coins;
  click('secret:'+k);assert(modal.innerHTML.includes('confirmSecret:'+k));click('confirmSecret:'+k);
  assert.equal(app.p.coins,was-n);
  click('confirmSecret:'+k);assert.equal(app.p.coins,was-n);click('close');
 };
 slots.add(app.slot);
 assert(app.slot==='silk.'+key+'.reader.1');
 assert.equal(JSON.stringify(app.stories[id]),JSON.stringify(meta.story));
 assert.equal(Object.keys(app.pics).length,39);
 assert.equal(new Set(Object.values(app.pics)).size,39);
 for(const [k,v] of Object.entries(app.pics)){
  assert.equal(v,'data:image/webp;base64,'+fs.readFileSync('public/pilot/assets/'+k+'.webp').toString('base64'));
 }
 assert(root.innerHTML.includes(meta.story.name)&&root.innerHTML.includes(meta.story.hint)&&root.innerHTML.includes(meta.story.title));
 assert(root.innerHTML.includes('aria-label="'+meta.story.difficulty[0]+' sur 5"'));assert(file.includes('i:nth-child(n+'+(1+Number(meta.story.difficulty[0]))+')'));
 assertPic(id+'00');click('setup');assert(modal.innerHTML.includes(meta.story.note));
 click('start');assert.equal(app.r.scene,id+'00');click('keys');for(const word of app.locks)assert(modal.innerHTML.includes(word));click('close');
 click('help');assert(modal.innerHTML.includes('Pour séduire '+meta.story.short));click('close');
 const first=Object.keys(meta.conseils)[0];
 buy('L'+id,50);
 function play(route,expected,fresh=false){
  const pals=route[friendAt]===friendPick;
  const from=+app.r.scene.slice(1);
  for(let i=from;i<route.length;i++){
   const where=id+String(i).padStart(2,'0');
   assert.equal(app.r.scene,where);
   if([12,13].includes(i)){
    assertPic(where+(pals?'':'soir'));
    app.quiet(true);assertPic(where);app.quiet(false);
   }else assertPic(where);
   if(meta.conseils[where]){
    assert(root.innerHTML.includes('insight:'+where));click('insight:'+where);
    assert(modal.innerHTML.includes(meta.conseils[where][0]));click('close');
    if(fresh&&where===first){assert(!app.notice35(app.p,'R'+where));buy('C'+where,20)}
   }
   click('pick:'+route[i]);assert(!app.r.draw&&app.r.feedback);
   if(i===5&&fresh){const snap=JSON.stringify(app.r);app=mount();click('resume');assert.equal(JSON.stringify(app.r),snap)}
   if(i<14)click('continue');
  }
  assert.equal(app.r.end.end,expected);
  if(expected>=3){
   assert(root.innerHTML.includes('data-do="intimate"'));
   app.quiet(true);assert(!root.innerHTML.includes('data-do="intimate"'));app.quiet(false);
   click('intimate');assertPic(id+({3:'passion',4:'amour',5:'tendre'}[expected]));
   assert(root.innerHTML.includes('Scène intime'));
  }else assert(!root.innerHTML.includes('data-do="intimate"'));
  click('epilogue');assert(!app.r.feedback);assertPic(id+'14');
  assert.equal(app.r.locks.includes(7),expected>=4);
  click('tab:3');assert(modal.innerHTML.includes(meta.secret.titre));click('close');
  if(fresh)buy('R'+first,30);
 }
 play(path.slice(0,14)+'C',1,true);
 assert.equal(app.retour34(app.p,app.r).source,id+'14');
 click('retryInfo:'+id+'14');click('retryNow:'+id+'14');play(path,4);
 assert(app.p.owned.includes(meta.story.gift));assert.equal(app.r.locks.length,7);
 for(const [suffix,expect] of [['D',3],['E',2],['A',5]]){click('start');play(path.slice(0,14)+suffix,expect)}
 assert.equal(Object.keys(app.p.archive[id]).length,5);
 click('start');play(path.slice(0,friendAt)+friendPick+path.slice(friendAt+1),2);
 assert(!app.retour34(app.p,app.r));assert(app.r.flags.PALS);
 for(const k of ['L'+id,'C'+first,'R'+first])assert(app.notice35(app.p,k).owned);
 console.log('OK '+filename+' · '+app.slot+' · 39 images identiques · reprise et rechargement · 5 fins · amitié · 7 serrures · secrets · mode discret');
}
assert.equal(slots.size,3);
