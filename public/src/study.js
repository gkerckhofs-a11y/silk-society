const study=(()=>{
 const s=save.study
 function start(model){
  if(priorStudy&&!confirm('Commencer un nouvel essai efface la partie précédente. Avez-vous conservé le bilan souhaité ?'))return
  const next=freshStudy(model)
  if(!holdStudy(document.getElementById('rememberDevice').checked,next)){
   if(!keepLocal&&!document.getElementById('rememberDevice').checked&&studyWrite(next))location.hash=model
   else alert('Impossible de sauvegarder dans ce navigateur. Vérifiez le stockage local.')
   return
  }
  location.hash=model
 }
 function intro(){
  document.body.classList.add('welcomeStudy')
  const link=(m,n)=>'<button onclick="study.start(\''+m+'\')"><img src="'+(window.testArt?.[m+'-art/d2.webp']||m+'-art/d2.webp')+'" alt=""><b>'+n+'</b></button>'
  main.innerHTML='<div class="studyIntro"><small>Silk Society &nbsp; ✦ &nbsp; Essai 18+</small><h1>Votre première soirée</h1><p>Choisissez votre personnage. Un premier récit offert, une suite à découvrir et un destin à écrire.</p>'+
    (priorStudy?btn('Reprendre · '+escapeHtml(priorStudy.name),'location.hash=priorStudy.study.model','pill'):'')+
    '<label class="saveDevice"><input id="rememberDevice" type="checkbox" '+(keepLocal?'checked':'')+'> Conserver ma partie sur cet appareil</label>'+
    '<div class="studyModels">'+link('victoria','Lady Victoria')+link('julian','Lord Julian')+'</div>'+
    '<strong>100 perles offertes · Aucun débit réel</strong><p>Le premier personnage est offert. Débloquez le second dans la boutique avec vos perles. Tous les prix sont fictifs.</p><p class="pSmall">Par défaut, fermer l’onglet efface la partie. Avec la sauvegarde, ce navigateur conserve vos choix d’achat de récits et de boutique, le temps de lecture, la séduction, le nombre de fins et vos réponses facultatives. Aucun envoi automatique. Utilisez « Bilan » avant de fermer la page pour partager vos résultats.</p></div>'
 }
 const cents=()=>pearlShop.sum('cents')
 const count=k=>s.counts[k]||0
 const fields=()=>({
  essai:s.id,personnage:s.model,version:'0.15',reventes:pearlShop.sum('resale'),gains:s.rewards.earned,visites:s.rewards.counts.daily||0,defis:s.rewards.counts.week||0,second_personnage:Number(!!save.companion),premier_personnage:s.first||s.model,suites_perles:[save,save.companion].filter(p=>p&&Object.values(p.episodes||{}).includes('pearls')).length*collection.episodePrice,extraits:count('extrait'),offres_suite:count('suite_offre'),refus_suite:count('suite_refus'),achat_suite:Number(hasSerial()||Object.keys(save.companion?.episodes||{}).length>0),suite_centimes:[save,save.companion].filter(p=>p&&Object.values(p.episodes||{}).includes(299)).length*299,suite_fin:Number(!!save.collections?.[serialId]?.length||!!save.companion?.collections?.[gentleman?'cygne':'maree']?.length),suite_secondes:save.completionTimes?.[serialId]??save.companion?.completionTimes?.[gentleman?'cygne':'maree']??save.books?.[serialId]?.seconds??0,specialite:pathways[save.paths?.[serialId]]?.[1]||'—',lecture_secondes:save.books?.[vStory]?.seconds||0,seduction:save.books?.[vStory]?.won==null?'en cours':save.books[vStory].won?'réussie':'manquée',depart:startingPearls(),secondes:Math.max(0,Math.floor(((s.finish||Date.now())-s.start)/1000)),
  visites_boutique:count('boutique'),essayages:count('essayage'),objets_consultes:count('objet'),
  soldes_insuffisants:count('solde_insuffisant'),ouvertures_packs:count('comptoir')+count('solde_insuffisant'),
  packs_consultes:count('pack_consulte'),annulations:count('annulation'),
  consultations_par_pack:JSON.stringify(s.byPack?.pack_consulte||{}).replaceAll('"',''),annulations_par_pack:JSON.stringify(s.byPack?.annulation||{}).replaceAll('"',''),
  packs_confirmes:count('pack_confirme'),packs:pearlShop.rows().filter(o=>o.qty).map(o=>o.name).join(' | '),
  centimes_simules:cents(),perles_achetees:pearlShop.credit(),perles_depensees:save.spent||0,
  articles:[...save.owned,...(save.companion?.owned||[])].join(' | '),solde:pearls(),fins:dance.stats(save).endings+(save.companion?dance.stats(save.companion).endings:0),
  intention:s.intent||'sans réponse',frein:s.reason||'sans réponse'
 })
 function select(id,title,list,value){
  return '<label>'+title+'<select id="'+id+'">'+['sans réponse',...list].map(v=>'<option '+(value===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 }
 function survey(){
  box('Essai · '+modelName,'Votre avis',
   '<div class="studyForm">'+select('intent','Si ces prix étaient réels, achèteriez-vous un pack ?',['oui','peut-être','non'],s.intent)+
   select('reason','Quel serait votre principal frein ?',['aucun','prix élevé','pas assez de choix','bonus peu utiles','perles gratuites suffisantes','achat difficile à comprendre','autre'],s.reason)+'</div><p class="pSmall">Réponses facultatives. Le bilan reste dans ce navigateur.</p>',
   btn('Voir mon bilan','study.finish()','cta')+btn('Continuer à jouer','dlg.close()','pill'))
 }
 function finish(){
  s.intent=$('#intent').value;s.reason=$('#reason').value;s.finish=Date.now();persist()
  const f=fields()
  box('Essai '+s.id+' · '+modelName,'Bilan de la séance',
   '<p class="pNote">Simulation · Montant débité 0,00 €</p><div class="pBill">'+
   [['Packs consultés',f.packs_consultes],['Confirmés',f.packs_confirmes],['Annulations',f.annulations],['Packs simulés',pearlShop.euro(cents())],['Suites',f.suites_perles+' perles'],['Second personnage',f.second_personnage?'350 perles':'Non'],['Lecture II',f.suite_secondes+' s'],['Total simulé',pearlShop.euro(cents()+f.suite_centimes)],['Articles',save.owned.length+(save.companion?.owned.length||0)],['Reventes',f.reventes+' perles'],['Gains',f.gains+' perles'],['Défis récompensés',f.defis],['Solde',pearls()+' perles'],['Fins',f.fins],['Lecture en cours ou dernière partie',f.lecture_secondes+' s'],['Séduction',f.seduction],['Intention',f.intention],['Frein',f.frein]].map(([k,v])=>'<p>'+k+'<b>'+escapeHtml(v)+'</b></p>').join('')+
   '</div><p class="pSmall">Pour transmettre le bilan à l’organisateur, partagez le CSV ou une capture. Aucun envoi automatique.</p>',
   btn('Exporter le CSV','study.download()','cta')+btn('Nouvel essai','study.reset()','pill')+btn('Retour au jeu','dlg.close()','pill'))
 }
 function download(){
  const f=fields()
  const line=values=>values.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')
  const csv='\uFEFF'+line(Object.keys(f))+'\r\n'+line(Object.values(f))+'\r\n'
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
  a.download='Silk-'+s.model+'-'+s.id+'.csv'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 function reset(){
  if(!confirm('Effacer la partie et son bilan pour le prochain essai ?'))return
  forgetStudy()
  location.hash=''
 }
 if(inTrial){
  rewardsUI.init();studyWrite(save);avatar();go(0)
  if(studyMemory)document.querySelector('.tryBar').prepend('Sans sauvegarde · ')
 }else intro()
 return {start,survey,finish,download,reset,fields}
})()
