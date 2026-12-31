// The guide is a view of the existing selection, never an entitlement or a new story.
const Voyages53=(()=>{
 const t=lang48;
 const groups=[
  ['book',['Les Rencontres','Encounters'],['Une histoire complète pour une soirée à deux.','A complete romance for an evening together.'],'CJHDXSYAO'],
  ['heart',['Les mini-sagas','Mini-sagas'],['Découvrez gratuitement Louise, Adrien ou Leyla. Suites à 150 perles ou 180 pour After Midnight.','Start with Louise, Adrien or Leyla for free. Sequels cost 150 pearls or 180 for After Midnight.'],'EBFVLGK'],
  ['crown',['Les grandes sagas','Grand sagas'],['Deux épisodes par saga. Résolvez la deuxième intrigue et lisez l’épilogue pour découvrir le début de la troisième.','Two episodes per saga. Solve the second case and read the epilogue for a glimpse of the third.'],'WPNTMR']
 ];
 // A planned port is plain text. The invitation always leads to the current adventure.
 const paths={
  F:['Un tête-à-tête sur les toits','A rooftop rendezvous'],
  V:['Un gant de trop au bal des hussards','One glove too many at the hussars’ ball'],
  C:['Un secret dans une loge de l’opéra','A secret in an opera box'],
  J:['Voler une valse au compositeur','Steal a waltz from its composer'],
  H:['Une nuit à deux sur la lande','One night together on the moors'],
  D:['Le prix d’un premier baiser','The price of a first kiss'],
  X:['Inverser les rôles au théâtre privé','Turn the tables in his private theatre'],
  E:['Un cygne de papier dans une vitrine à Londres. Un cygne de verre entre les mains d’un imposteur à Venise.','A paper swan in a London shop window. A glass swan in the hands of an impostor in Venice.'],
  B:['À Londres, on vendait des estampes. À Venise, sous les masques, on vend des alibis. Quelqu’un vient d’acheter votre témoignage.','In London, they sold prints. In Venice, behind masks, they sell alibis. Someone just bought your testimony.'],
  G:['Le premier qui demande à l’autre de rester a perdu','The first to say “Stay” loses','Vienne','Vienna'],
  K:['Enlever un sultan à sa propre fête','Steal a sultan away from his own ball','Smyrne','Smyrna'],
  L:['Inventer le parfum de la pluie','Capture the scent of rain','Damas','Damascus'],
  S:['Un dernier bal avant le départ','One last dance before you leave','Rouen','Rouen'],
  Y:['Une minute dans le cœur d’un vampire','One minute in a vampire’s heart','Natchez','Natchez'],
  A:['Le premier matin libre d’une diva','A diva’s first morning off','Memphis','Memphis'],
  O:['Un portrait à contre-jour au carnaval','A silhouette at the carnival','Corfou','Corfu'],
  W:['Au bras d’une espionne qui a commandé le portrait de sa propre mort.','On the arm of a spy who commissioned a portrait of her own death.'],
  P:['Un pirate en cavale vous demande de peindre le décor de son évasion.','A pirate on the run asks you to paint the scenery for his escape.'],
  N:['Une cartographe à séduire et une île à retrouver.','A mapmaker to woo and an island to find.'],
  T:['Un capitaine à séduire sous les mers.','A captain to woo beneath the waves.'],
  M:['Un dimanche à deux vaut-il une fortune ?','Is a Sunday together worth a fortune?'],
  R:['Deux phrases de sa main, un faux billet. Que vous a-t-elle vraiment écrit ?','Two lines in her hand, one forged note. What did she really write to you?']
 };
 function stop(p,id){
  const [fr,en,port,engPort]=paths[id],s=stories[id];
  const local=value=>esc(t(value,window.SilkEnglish?.[value]||value));
  const locked=id==='C'&&!canMeetC(p);
  const city=({
   W:t('Paris · Calais · Londres','Paris · Calais · London'),
   P:t('Sainte-Luce · La Havane','Sainte-Luce · Havana'),
   N:t('Londres · Madère','London · Madeira'),
   T:'Bombay · Maldives',
   M:t('Marseille · Monte-Cristo','Marseille · Monte Cristo'),
   R:'Paris · Versailles',
   E:t('Londres · Venise · 2 épisodes','London · Venice · 2 episodes'),
   B:t('Londres · Venise · 2 épisodes','London · Venice · 2 episodes')
  })[id]||local(s.place);
  const name=id==='W'?'Milady de Winter':local(character28[id]);
  const title=Salon52.isSaga(id)?Salon52.series(id):local(s.title.split(' · ')[0]);
  const note=locked?t('Après une première conquête','After winning your first heart'):
   Books69.extra(id)?t('Deux épisodes · Suite en français','Two episodes · Sequel in French'):Salon52.isSaga(id)?Salon52.coming():port?t('Escale en projet · ','Planned stop · ')+t(port,engPort):'';
  return btn('journey53:'+id,art(s.portrait)+'<span><small>'+city+'</small><b>'+name+'</b><i>'+title+
   '</i><span>'+t(fr,en)+'</span>'+(note?'<small>'+note+'</small>':'')+'</span>'+ico(locked?'lock':'next'),'port53')
 }
 function guide(p,list){
  const content=groups.map(([icon,name,description,keys])=>{
   const ids=list.filter(id=>keys.includes(id)&&Object.hasOwn(paths,id));
   if(!ids.length)return '';
   return '<details name="collections53"><summary>'+ico(icon)+'<span>'+t(...name)+'</span><b>'+ids.length+'</b></summary>'+
    '<p>'+t(...description)+'</p><div class="ports53">'+ids.map(id=>stop(p,id)).join('')+'</div></details>'
  }).join('');
  return content?'<details class="voyages53" translate="no"><summary>'+ico('star')+'<span>'+
   t('Rencontres et sagas · Où partir ce soir ?','Encounters and sagas · Where to tonight?')+'</span></summary>'+content+'</details>':''
 }
 function open(p,id){
  if(!p||!Object.hasOwn(paths,id))return;
  return act((Salon52.isSaga(id)||Books69.extra(id))?'shelf:sagas:'+id:coverAction28(p,id))
 }
 return {guide,open}
})();
