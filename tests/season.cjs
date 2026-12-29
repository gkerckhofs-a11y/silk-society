const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
const noop=()=>{};
function boot(id,hash=''){
 storage.setItem('silk.selected',String(id));
 const modal={addEventListener:noop,showModal(){this.open=true},close(){this.open=false}},app={querySelector:()=>null};
 const c=vm.createContext({window:{addEventListener:noop,scrollTo:noop},location:{hash,href:'file:///test.html'+hash,protocol:'file:'},URLSearchParams,crypto:require('crypto').webcrypto,localStorage:storage,setTimeout:noop,clearTimeout:noop,document:{querySelector:k=>k==='#app'?app:k==='#modal'?modal:{classList:{add:noop}},documentElement:{classList:{toggle:noop}},addEventListener:noop}});
 const run=s=>vm.runInContext(s,c);
 for(const name of ['eleanor','arthur','influence','dracula','game','society','season','ui'])run(fs.readFileSync('public/pilot/'+name+'.js','utf8'));
 return run
}

let run=boot(1);
const today=d=>run("daily=()=> '"+d+"'");
const start=d=>{
 today(d);
 run("data.draft={name:'Camille',face:1,house:'Vesper',points:profiles[0][2]};act('seal')");
};
const act=(...codes)=>codes.forEach(k=>run("act('season:"+k+"')"));
const coins=()=>run('data.p.coins');
const screen=()=>run('app.innerHTML'),dialog=()=>run('modal.innerHTML');
const overview=()=>JSON.parse(run("JSON.stringify(window.Season.overview(data.p))"));
const press=key=>run("act("+JSON.stringify(key)+")");
const options=()=>dialog().match(/season:dance:\d+:[0-9-]+/g)||[];
function play(route){
 for(const ch of route){
  assert.ok(options()[+ch],'Action manquante '+ch+' dans '+dialog().slice(0,200));
  press(options()[+ch]);
  assert.doesNotMatch(dialog(),/undefined/);
 }
}
const solve=route=>{act('date');play(route);assert.match(dialog(),/Énigme résolue/)};
const paths=['10102','01011','10100'];
start('2027-01-03');
run("data.p.earned.Eheart=true;data.p.earned.Bheart=true;act('season:home')");
act('draw','draw');assert.equal(coins(),102);
act('E:0');assert.equal(run('data.p.season.mail.E.answers.length'),0);
solve(paths[0]);act('date');assert.equal(coins(),122);
act('week','answer:0');const n=coins();act('answer:1');assert.equal(coins(),n);
today('2027-01-06');act('read:E','E:0','B:1','draw');
assert.equal(coins(),n+2);
const orig=run('JSON.stringify(data.p)');
act('lab','skip:3','E:1','skip:7','draw');
solve(paths[0]);act('next','cup','exit');
assert.equal(run('JSON.stringify(data.p)'),orig);
run=boot(1);today('2027-01-10');act('E:1','B:0');
today('2027-01-17');act('E:0','B:0','E:0');assert.equal(run('data.p.tokens'),2);
today('2027-02-01');solve(paths[1]);
today('2027-03-01');solve(paths[2]);
assert.equal(run('Object.values(data.p.season.balls).filter(x=>x.won).length'),3);
assert.equal(run('Object.keys(data.p.season.dates).length'),0);
act('lab','skip:3','B:0','next','cup');assert.match(dialog(),/lauréats/);
console.log('OK · Oracle, Gazette, 3 bals, 6 échanges, sauvegarde, répétition, cérémonie');
act('exit');
press('album');
assert.match(screen(),/2 \/ 21/);
assert.match(screen(),/Souvenirs des bals/);
assert.equal((screen().match(/season:keepsake:/g)||[]).length,3);
assert.doesNotMatch(screen(),/Souvenirs des anciennes saisons/);
const before=coins();
act('keepsake:'+(2027*12));assert.match(dialog(),/violette/);
press('close');today('2027-04-03');solve(paths[0]);
assert.equal(coins(),before+20);
assert.match(screen(),/2 \/ 21/);
assert.ok(run('bilan({id:"B",end:{end:2},a:75,c:42,locks:[3,5]}).includes("Vulnérabilité")'));
assert.ok(run('bilan({id:"E",end:{end:5},a:96,c:80,locks:[1,2,3,4,5,6,7]}).includes("sept serrures")'));
console.log('OK · album, rotation, souvenirs et bilan');
today('2027-05-31');act('date');
const stale=options()[0];
today('2027-06-01');press(stale);
assert.equal(run('Object.hasOwn(data.p.season.balls,2027*12+5)'),false);
act('date');play('1');
assert.equal(overview().ballStep,1);
console.log('OK · changement de mois');
today('2027-07-01');
const correspondents=['S','R','N','J','K','L','P','V','F','X','Y','T','O','A'];
for(const id of correspondents)run("data.p.earned."+id+"heart=true");
act('home');
const tokens=run('data.p.tokens');
const points=()=>run('data.p.season.points[Math.floor((2027*12+6)/3)]||0');
const initialScore=points();
assert.equal(run('window.Season.overview(data.p).due'),0);
act('read:K');
assert.equal(run('data.p.season.mail.K.answers.length'),0);

for(const [date,number] of [['04',0],['08',1],['15',2]]){
 today('2027-07-'+date);
 assert.equal(overview().due,correspondents.length);
 for(const id of correspondents){
  act('read:'+id);
  assert.match(dialog(),new RegExp("season:"+id+":"));
  if(id==='Y'){
   assert.match(dialog(),/Y00.webp/);
   assert.ok(dialog().includes(['Une panne singulière','Le bouton de magnolia','La clef de la rue Royale'][number]));
  }
  if(id==='K'){
   assert.match(dialog(),/K00.webp/);
   assert.ok(dialog().includes(['La pendule des jardins','Le défi du port','La lanterne d’opaline'][number]));
  }
  assert.doesNotMatch(dialog(),/undefined/);
  const option=id+':'+(number%2)+':'+number;
  act(option,option);
  assert.equal(run('data.p.season.mail.'+id+'.answers.length'),number+1);
 }
 assert.equal(overview().due,0);
}
assert.equal(run('data.p.tokens'),tokens+correspondents.length);
assert.equal(points(),initialScore+15*correspondents.length);
assert.match(screen(),/Le balancier dépasse de sa poche/);
assert.match(screen(),/deux moitiés sont pour vous/);
for(const label of ['Le dernier morceau','Le revers du sceau','Par temps couvert','La dernière portée','La lanterne d’opaline','Une éclaircie','Le fauteuil bleu','La bonne main','La suite du ciel','Une page à deux','La clef de la rue Royale'])assert.ok(screen().includes('Souvenir · '+label));
assert.doesNotMatch(screen(),/undefined/);
run=boot(1);
for(const id of correspondents)assert.deepEqual(JSON.parse(run('JSON.stringify(data.p.season.mail.'+id+'.answers)')),[0,1,0]);
console.log('OK · trois lettres pour Esmeralda, Merteuil, Noor, Julian, Nadir, Leyla, Gabriel, Adrien, Louise, le marquis et Lazare, jetons et reprise');

run=boot(2);
start('2026-12-28');
const beforeOverview=run('JSON.stringify(data.p)');
assert.equal(run('window.Season.overview(Object.freeze({})).ballPic'),'masquerade');
assert.equal(overview().ballTitle,'Le bal des deux minuits');
assert.equal(overview().ballStep,0);assert.equal(overview().ballTotal,5);
assert.equal(overview().ballPaid,false);
assert.equal(run('JSON.stringify(data.p)'),beforeOverview);
assert.match(screen(),/data-do="season:date"/);
act('date');
assert.match(dialog(),/Le bal des deux minuits/);
assert.match(dialog(),/1 \/ 5/);
assert.match(dialog(),/\+20 perles et \+20 points/);
assert.equal(options().length,2);
assert.equal(run('data.page'),'library');
press('close');assert.equal(run('modal.open'),false);
assert.equal(run('data.page'),'library');
act('date');
const first=options()[1];
press(first);
const second=dialog();
assert.match(second,/2 \/ 5/);
assert.equal(options().length,2);
press(first);assert.equal(dialog(),second);
assert.equal(run('modal.open'),true);
assert.equal(overview().ballStep,1);
run=boot(2);today('2026-12-28');
act('date');assert.match(dialog(),/2 \/ 5/);
play('1010'); // Un seul indice, même en donnant la bonne réponse.
assert.match(dialog(),/Réessayer gratuitement/);
assert.equal(overview().ballStep,0);
assert.equal(coins(),100);
act('date');press(first);assert.equal(overview().ballStep,0);
play('10102'); // Quatre indices, mauvais dénouement.
assert.match(dialog(),/Réessayer gratuitement/);assert.equal(coins(),100);
act('date');play('1011');assert.equal(options().length,3);
assert.match(dialog(),/3\/4/);
const finalMove=options()[0];
press(finalMove);press(finalMove);
assert.match(dialog(),/Énigme résolue/);
assert.match(dialog(),/Retour à l’accueil/);
assert.equal(overview().ballWon,true);assert.equal(overview().ballPaid,true);
assert.equal(overview().ballStep,5);
assert.equal(run('storyIds.some(id=>!!data.p.earned[id+"heart"])'),false);
assert.equal(run('canMeetC(data.p)'),false);
act('date');assert.match(dialog(),/déjà reçue/);assert.equal(options().length,0);
assert.equal(coins(),120);
assert.equal(run('data.p.season.points[Math.floor((2026*12+11)/3)]'),20);
act('home');
assert.equal(run('data.page'),'season');
assert.match(screen(),/data-do="library"[^>]*>[^<]*<span[^>]*>‹<\/span> Retour à l’accueil/);
assert.equal((screen().match(/data-do="season:date"/g)||[]).length,1);
assert.ok(screen().indexOf('Le bal des deux minuits')<screen().indexOf('Correspondances'));
assert.doesNotMatch(screen(),/class="envelope28"/);
run("data.p.earned.Eheart=true;act('season:home')");
assert.match(screen(),/Prochaine lettre le 31 décembre 2026/);
assert.equal(overview().due,0);
today('2026-12-31');act('home');
assert.equal(overview().due,1);
assert.match(screen(),/1 lettre à ouvrir/);
assert.equal((screen().match(/data-do="season:read:/g)||[]).length,1);
act('read:E','E:0');assert.equal(overview().due,0);
assert.match(screen(),/Relire mes lettres/);
press('close');press('library');
assert.equal(run('data.page'),'library');
for(const [month,asset] of [['01','iris'],['02','print'],['03','masquerade']]){
 today('2027-'+month+'-01');
 assert.equal(overview().ballPic,asset);
 assert.equal(overview().ballWon,false);assert.equal(overview().ballStep,0);
}
console.log('OK · bal depuis l’accueil, cinq choix, reprise, deux types d’échec, récompense unique et courrier compact');

// Une ancienne invitation payée ne peut être rémunérée une deuxième fois.
const passed=run;run=boot(3);start('2026-12-28');
run("delete data.p.season.balls;data.p.season.dates={24321:{i:0,step:2,won:true},24322:{i:1,step:1},24323:{i:2,step:2,won:true}};data.p.season.points[8107]=40;data.p.coins=140;persist()");
run=boot(3);today('2026-12-28');press('album');
assert.match(screen(),/0 \/ 21/);
assert.match(screen(),/Souvenirs des anciennes saisons/);
assert.equal((screen().match(/♥ Cœur de saison/g)||[]).length,2);
assert.equal(run('canMeetC(data.p)'),false);
assert.equal(overview().ballPaid,true);assert.equal(overview().ballWon,false);
act('memory:0');assert.match(dialog(),/violette/);
act('memory:1');assert.match(dialog(),/compositeur/);assert.doesNotMatch(dialog(),/derrière le rideau/);
act('memory:2');assert.match(dialog(),/une cabine pour deux/);
act('date');assert.match(dialog(),/déjà été reçus/);
assert.doesNotMatch(dialog(),/\+20 perles/);
play(paths[2]);
assert.match(dialog(),/Souvenir du bal/);
assert.match(screen(),/0 \/ 21/);assert.match(screen(),/Souvenirs des bals/);
assert.equal(coins(),140);assert.equal(run('data.p.season.points[8107]'),40);
assert.equal(run('!!data.p.earned.Nheart'),false);
today('2027-01-02');solve(paths[0]);assert.equal(coins(),160);
console.log('OK · V0.29, anciens cœurs et premiers rendez-vous conservés, traités séparément, sans second paiement');
run=passed;

// L’ouverture du bal et les quatre premiers choix ne changent pas le score.
(async()=>{
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 run("const calls=[]; let release; data.p.member='camille'; window.Society.cup=(p,q,n)=>{calls.push(n);return new Promise(f=>{release=f})}");
 act('home','sync','sync');
 assert.equal(run('calls.join()'),'0');
 act('date');play('1010');assert.equal(run('calls.join()'),'0');
 play('0');assert.equal(run('calls.join()'),'0');
 run('release({})');await flush();
 assert.equal(run('calls.join()'),'0,20');
 run('release({})');await flush();
 act('date','draw','lab','skip:31');solve(paths[0]);
 assert.equal(run('calls.join()'),'0,20');
 console.log('OK · synchronisation unique des points, sans envoi en répétition');
})().catch(err=>{console.error(err);process.exitCode=1});
