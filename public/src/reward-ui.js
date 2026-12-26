const rewardsUI=(()=>{
 const study=save.study
 function init(){
  if(!study.rewards){
   const r=study.rewards=rewards.fresh(study.newRates?100:150)
   if(!study.newRates){
    // Preserve all credits already received in a 0.14 test, including the other hero.
    for(const p of [save,save.companion].filter(Boolean)){
     r.earned+=dance.stats(p).endings*120
     for(const [id,love] of Object.entries(p.conquests||{}))r.paid['love|'+(['lot','cygne'].includes(id)?'victoria':'julian')+'/'+love]=true
    }
    r.legacy=r.earned
   }
  }
  visit()
 }
 function apply(ev){
  const list=rewards.update(study.rewards,ev)
  if(list.length){
   persist()
   const chip=document.querySelector('.sWallet button')
   if(chip)chip.textContent='◇ '+pearls()+' perles'
   const host=document.getElementById('rewardToast')
   host.textContent=list.map(x=>rewards.labels[x.kind]+' +'+x.value).join(' · ')+' ◇'
   host.hidden=false
   clearTimeout(apply.timeout)
   apply.timeout=setTimeout(()=>host.hidden=true,4200)
  }
  return list
 }
 function visit(){return apply({model:study.model,level:level()})}
 function record(b,p){
  const list=apply(rewards.event(b,p,study.model,level(),!p.roll))
  if(b.scenes[p.id].end)p.finalGain=list.reduce((n,x)=>n+x.value,0)
 }
 function toggle(){
  if(!holdStudy(!keepLocal,save))return alert('Le stockage local est indisponible dans ce navigateur.')
  show()
 }
 function show(){
  visit()
  const r=study.rewards,{month,week}=rewards.calendar()
  const days=r.months[month].length,w=r.weeks[week],e=escapeHtml
  const lines=r.log.map(x=>'<li><span>'+x.day.slice(8)+'/'+x.day.slice(5,7)+' · '+rewards.labels[x.kind]+(x.detail?'<small>'+e(x.detail)+'</small>':'')+'</span><b>+'+x.value+'</b></li>').join('')
  const tasks=rewards.tasks.map((t,i)=>'<li><span>'+t+'<small>'+rewards.goals[i]+'</small></span><b>'+(i===w.winner?'+15 ✓':w.wins[i]?'✓':i===0?Math.min(3,w.facts.length)+'/3':'◇')+'</b></li>').join('')
  const books=[vStory,serialId].map(id=>{
   const n=r.facts[id]?.length||0,total={lot:5,loge:4,cygne:8,maree:6}[id]
   return '<li><span>'+bookNames[id]+'</span><b>'+n+'/'+total+'</b></li>'
  }).join('')
  box('Solde commun · '+pearls()+' perles','Gagner des perles',
   '<div class="gain"><div class="visit"><strong>Visite du jour · +3 ✓</strong><p>'+days+(days>1?' jours':' jour')+' de visite ce mois-ci · '+(days>=7?'Bonus +15 reçu':'Encore '+(7-days)+' pour +15')+'</p><progress max="7" value="'+Math.min(7,days)+'"></progress></div>'+
   '<div class="saveDevice">'+(keepLocal?'Sauvegarde active sur cet appareil.':'Partie temporaire. Fermer cet onglet efface les gains et le marque-page.')+btn(keepLocal?'Garder seulement dans cet onglet':'Conserver sur cet appareil','rewardsUI.toggle()')+'</div>'+
   '<h3>Défis de la semaine</h3><p>'+(w.winner!=null?'Bonus hebdomadaire reçu. Prochain défi lundi.':'Le premier défi réussi rapporte 15 perles. Un seul bonus par semaine, tous personnages confondus.')+'</p><ul>'+tasks+'</ul><small>Remise à zéro le lundi à minuit, heure de Bruxelles. Les secrets peuvent être retrouvés en rejouant.</small>'+
   '<h3>Au fil des aventures</h3><p>Première fin +30 · Autre fin inédite +10 · Première conquête de chaque partenaire +20 · Niveau supérieur +10.</p><p>Tous les secrets d’un livre rapportent 15 perles une seule fois, même sur plusieurs lectures.</p><ul>'+books+'</ul>'+
   '<h3>Derniers gains</h3><ul>'+lines+'</ul><small>Les perles sont créditées automatiquement. Aucune visite consécutive exigée.</small></div>',
   btn('Retour','dlg.close()','cta')+btn('Historique des achats','pearlShop.history()'))
 }
 function bookmark(){
  const id=[vStory,serialId].filter(k=>save.books?.[k]?.mark).sort((a,b)=>save.books[b].mark.time-save.books[a].mark.time)[0]
  if(!id)return ''
  const m=save.books[id].mark
  return btn('<span><small>Marque-page · '+escapeHtml(m.act)+'</small><strong>'+bookNames[id]+'</strong>'+escapeHtml(m.title)+'</span><b>Reprendre ›</b>',"openVolume('"+id+"')",'continueBook')
 }
 function mark(b,p){
  const n=b.scenes[p.id]
  if(n.end){delete p.mark;return}
  const intro=b.origin&&p.origin==null&&!p.trail.length&&!p.roll
  p.mark={time:Date.now(),act:intro?'Prologue':'Acte '+n.act,title:intro?b.origin.title:n.title+(p.roll?' · Tirage en attente':''),y:0}
 }
 function remember(){
  if(typeof reading==='undefined'||!reading?.mark||!main.querySelector('[data-reading]'))return
  reading.mark.y=Math.max(0,Math.round(scrollY))
  persist()
 }
 if(inTrial){
  document.addEventListener('visibilitychange',()=>document.hidden?remember():visit())
  window.addEventListener('pagehide',remember)
  setInterval(()=>{if(!document.hidden&&!study.rewards?.months[rewards.calendar().month]?.includes(rewards.calendar().day))visit()},30000)
 }
 return {init,visit,record,show,toggle,mark,remember,bookmark}
})()
