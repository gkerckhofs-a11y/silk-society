const el=id=>document.getElementById(id)
const sessions=new Map()
const prices={'Bouton de rose':199,'Camélia':399,'Orchidée':799}
const money=n=>(n/100).toFixed(2).replace('.',',')+' €'
function parseStudy(text){
 const lines=text.trim().split(/\r?\n/)
 if(lines.length!==2)throw Error()
 const [keys,values]=lines.map(line=>{
  if(!/^"[^"]*"(;"[^"]*")*$/.test(line))throw Error()
  return line.slice(1,-1).split('";"')
 })
 if(keys.length!==values.length)throw Error()
 const r=Object.fromEntries(keys.map((k,i)=>[k,values[i]]))
 if(!/^[a-z0-9]{1,12}$/.test(r.essai)||!['0.11','0.12','0.13','0.14','0.15'].includes(r.version)||!['victoria','julian'].includes(r.personnage))throw Error()
 for(const k of ['secondes','visites_boutique','essayages','soldes_insuffisants','ouvertures_packs','packs_consultes','packs_confirmes','annulations','centimes_simules','perles_achetees','perles_depensees','solde','fins']){
  if(!/^\d{1,9}$/.test(r[k]))throw Error()
  r[k]=Number(r[k])
 }
 const current=r.version==='0.15'
 if(current&&(!['100','150'].includes(r.depart)||!['gains','visites','defis','reventes'].every(k=>/^\d{1,9}$/.test(r[k]))))throw Error()
 const free=current?Number(r.depart)+Number(r.gains)+Number(r.reventes):150+120*r.fins
 r.orders=r.packs?r.packs.split(' | '):[]
 if(r.orders.length!==r.packs_confirmes||r.orders.reduce((a,name)=>a+prices[name],0)!==r.centimes_simules||free+r.perles_achetees-r.perles_depensees!==r.solde)throw Error()
 for(const k of ['extraits','offres_suite','refus_suite','achat_suite','suite_centimes','suite_fin','suite_secondes']){
  if(!['0.13','0.14','0.15'].includes(r.version))r[k]='0'
  if(!/^\d{1,9}$/.test(r[k]))throw Error()
  r[k]=Number(r[k])
 }
 if(r.achat_suite>1||r.suite_fin>r.achat_suite||(['0.14','0.15'].includes(r.version)?![0,299].includes(r.suite_centimes):r.suite_centimes!==299*r.achat_suite))throw Error()
 if(['0.14','0.15'].includes(r.version)&&(!['0','1'].includes(r.second_personnage)||!['0','250','500'].includes(r.suites_perles)))throw Error()
 return r
}
function table(id,head,rows){
 const t=el(id);t.replaceChildren()
 for(const cells of [head,...rows]){
  const tr=t.insertRow()
  for(const text of cells){
   const cell=document.createElement(cells===head?'th':'td')
   cell.textContent=text
   tr.append(cell)
  }
 }
}
function refresh(){
 const all=[...sessions.values()].filter(r=>!el('model').value||(r.premier_personnage||r.personnage)===el('model').value)
 const n=all.length, count=k=>all.filter(r=>r[k]>0).length
 const rate=x=>n?Math.round(100*x/n)+' %':'—'
 const total=all.reduce((a,r)=>a+r.centimes_simules+r.suite_centimes,0)
 const cards=[['Séances',n],['Avec pack',rate(count('packs_confirmes'))],['Total simulé',money(total)],['Par séance',n?money(total/n):'—']]
 el('metrics').replaceChildren()
 for(const [name,value] of cards){
  const card=document.createElement('div'),num=document.createElement('strong')
  num.textContent=value;card.append(name,num);el('metrics').append(card)
 }
 const eligible=all.filter(r=>['0.13','0.14','0.15'].includes(r.version))
 const done=eligible.filter(r=>r.suite_fin&&r.suite_secondes).map(r=>r.suite_secondes).sort((a,b)=>a-b)
 const median=done.length?(done[Math.floor(done.length/2)]+done[Math.floor((done.length-1)/2)])/120:0
 const yes=eligible.filter(r=>r.achat_suite).length
 const afterPreview=eligible.filter(r=>r.achat_suite&&r.extraits).length
 const copies=eligible.reduce((n,r)=>n+Number(r.suites_perles||0)/250+r.suite_centimes/299,0)
 const samples=eligible.filter(r=>r.extraits).length
 el('serials').textContent='Épisode II · '+eligible.length+' essais compatibles · '+samples+' essais avec extrait · '+yes+' acheteurs · '+copies+' suites ('+eligible.reduce((a,r)=>a+Number(r.suites_perles||0),0)+' perles · '+money(eligible.reduce((a,r)=>a+r.suite_centimes,0))+') · '+(samples?Math.round(100*afterPreview/samples)+' % des essais avec extrait ont un achat':'—')+' · '+eligible.filter(r=>r.suite_fin).length+' lectures terminées · Durée médiane '+(median?median.toFixed(1)+' min':'—')
 const fields=[['Revente','reventes'],['Défi hebdomadaire réussi','defis'],['Second personnage', 'second_personnage'],['Essayage','essayages'],['Solde insuffisant','soldes_insuffisants'],['Packs affichés','ouvertures_packs'],['Pack consulté','packs_consultes'],['Annulation','annulations'],['Pack confirmé','packs_confirmes'],['Article acheté','perles_depensees'],['Récit terminé','fins']]
 table('flow',['Action','Séances','Part'],fields.map(([name,k])=>[name,count(k),rate(count(k))]))
 const orders=all.flatMap(r=>r.orders)
 table('packs',['Pack','Unités','Simulé'],Object.entries(prices).map(([name,price])=>{
  const q=orders.filter(p=>p===name).length
  return [name,q,money(q*price)]
 }))
 for(const [id,k] of [['intent','intention'],['reason','frein']]){
  const values=all.map(r=>r[k]||'sans réponse')
  table(id,['Réponse','Séances','Part'],[...new Set(values)].map(v=>{
   const times=values.filter(x=>x===v).length
   return [v,times,rate(times)]
  }))
 }
}
el('files').onchange=async e=>{
 let invalid=0,repeat=0
 const files=[...e.target.files]
 el('clear').disabled=e.target.disabled=true
 for(const file of files){
  try{
   if(file.size>50000)throw Error()
   const row=parseStudy(await file.text()),pre=sessions.get(row.essai)
   if(pre)repeat++
   if(!pre||pre.secondes<=row.secondes)sessions.set(row.essai,row)
  }catch{invalid++}
 }
 el('status').textContent=sessions.size+' séance(s) en mémoire · Dernier import · '+repeat+' doublon(s), '+invalid+' rejet(s). La séance la plus longue est conservée.'
 el('clear').disabled=e.target.disabled=false
 e.target.value=''
 refresh()
}
el('model').onchange=refresh
el('clear').onclick=()=>{sessions.clear();el('status').textContent='Sélection effacée.';refresh()}
refresh()
