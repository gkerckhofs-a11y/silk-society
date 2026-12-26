const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = file => fs.readFileSync('public/'+file,'utf8')
const scripts = JSON.parse(read('src/account.js').split('\n')[0].split(' = ')[1].replaceAll("'",'"'))
const code = scripts.map(name => new vm.Script(read(name),{filename:name}))
const memory = new Map([['silkDemo','{"fav":[1]}']])
const context = vm.createContext({
  window:{},
  localStorage: {getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},
  assert, console, exists:file=>fs.existsSync('public/'+file+'.webp'),
  review:process.argv.includes('--review'),
  write:(id,body)=>fs.writeFileSync('docs/fin-'+id+'.md',body)
})
for (const name of ['src/storage.js','rpg.js','tarot.js','stories/blackwood.js','src/engine.js','src/reader.js']) {
  if(name==='rpg.js')vm.runInContext('let save=loadProfile(),worn=[0,0,0,0]',context)
  vm.runInContext(read(name).split('if(!window.silkCloud || window.silkCloud.ready)')[0],context)
}
vm.runInContext(`
assert.equal(save.fav[0],1)
showNight=()=>{}
let seed=20261226
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const scenes=new Set(),ends=new Set(),secrets=new Set(),lengths=new Set(),grades=new Set()
let reward, retries=0
for(let test=0;test<4000;test++){
 night=freshNight()
 worn[2]=test%3
 save.base=[2,2,2,2]
 const pages=[]
 while(night.end==null){
   assert.ok(night.turn<20,'Boucle dans le récit')
   const n=novel()
   assert.ok(n && exists(n.art),night.id)
   scenes.add(night.id)
   const options=[]
   n.choices.forEach((c,i)=>{
     assert.ok(!c.req||conditions[c.req]||objects[c.req],c.req)
     assert.ok(!choiceButton(c,i).includes('undefined'))
     if(available(c))options.push(i)
   })
   assert.ok(options.length,night.id)
   const i=options[Math.floor(Math.random()*options.length)]
   const c=n.choices[i]
   pickNight(i)
   let detail=''
   if(night.roll){
     nightDraw()
     const r=night.roll.r
     night=loadProfile().blackwood
     nightDraw()
     assert.equal(night.roll.r,r)
     if(test%2 && r>night.roll.p && night.luck){
       const left=night.luck
       nightDraw(true)
       assert.equal(night.luck,left-1)
       retries++
     }
     grades.add(resultOf(night.roll.r,night.roll.p))
     detail=' · '+traits[c.k]+' · '+night.roll.r+' / seuil '+night.roll.p
     settle()
   }
   if(review)pages.push('## '+n.time+' · '+n.title+'\\n\\n'+n.text+'\\n\\n> '+c.label+detail+'\\n\\n'+night.log.at(-1).text)
 }
 assert.ok(finale())
 if(review&&!ends.has(night.end))write(night.end+1,['# '+endingNames[night.end],...pages,'## Épilogue',finale()].join('\\n\\n')+'\\n')
 ends.add(night.end)
 lengths.add(night.turn)
 night.secrets.forEach(s=>secrets.add(s))
 reward??=save.nightSkill
 assert.equal(save.nightSkill,reward)
}
assert.deepEqual([scenes.size,ends.size,secrets.size,grades.size],[16,4,5,4])
assert.ok(retries>0)
console.log('4 000 parties', {scenes:scenes.size,fins:ends.size,secrets:secrets.size,longueurs:[...lengths],relances:retries})
`,context)
memory.set('silk.profile.v1','{')
vm.runInContext('loadProfile();assert.ok(storageError);persist()',context)
assert.equal(memory.get('silk.profile.v1'),'{')
const main = {}
const ui = vm.createContext({
  Image:class {}, // Le test de démarrage ne peint pas le portrait.
  localStorage: {getItem:()=>null,setItem(){}},
  location:{hash:'#blackwood'},scrollTo(){},
  document:{querySelector:s=>s==='main'?main:{close(){},style:{}}}
})
ui.window=ui
for(const script of code)script.runInContext(ui)
assert.match(main.innerHTML,/Le coffret/)
