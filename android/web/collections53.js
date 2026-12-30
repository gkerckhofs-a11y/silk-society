// The guide is a view of the existing selection, never an entitlement or a new story.
const Voyages53=(()=>{
 const t=lang48;
 const groups=[
  ['book',['Les Rencontres','Encounters'],['Une histoire complète pour une soirée à deux.','A complete romance for an evening together.'],'FVCJHDX'],
  ['heart',['Les mini-sagas','Mini-sagas'],['Le premier épisode vous attend. Une ou deux suites sont prévues.','Play the first episode now. One or two sequels are planned.'],'EBGKLSYAO'],
  ['crown',['Les grandes sagas','Grand sagas'],['Un premier voyage à deux, puis de nouvelles escales au fil des parutions.','Embark together, then discover new destinations as episodes are released.'],'WPNTMR']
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
  E:['Sous les étoiles avec une veuve','Under the stars with a widow','Venise','Venice'],
  B:['Une vente aux enchères sous les masques','A masked auction','Venise','Venice'],
  G:['Le premier qui demande à l’autre de rester a perdu','The first to say “Stay” loses','Vienne','Vienna'],
  K:['Enlever un sultan à sa propre fête','Steal a sultan away from his own ball','Smyrne','Smyrna'],
  L:['Inventer le parfum de la pluie','Capture the scent of rain','Damas','Damascus'],
  S:['Un dernier bal avant le départ','One last dance before you leave','Rouen','Rouen'],
  Y:['Une minute dans le cœur d’un vampire','One minute in a vampire’s heart','Natchez','Natchez'],
  A:['Le premier matin libre d’une diva','A diva’s first morning off','Memphis','Memphis'],
  O:['Un portrait à contre-jour au carnaval','A silhouette at the carnival','Corfou','Corfu'],
  W:['Une espionne à séduire. Deux épisodes disponibles sur dix.','One spy to woo. Two of ten episodes available.','Bruxelles','Brussels'],
  P:['Un capitaine en cavale. Deux épisodes disponibles sur six.','A captain on the run. Two of six episodes available.','Carthagène','Cartagena'],
  N:['Une cartographe en quête de vérité. Deux épisodes disponibles sur six.','A mapmaker in search of the truth. Two of six episodes available.','Lisbonne','Lisbon'],
  T:['Une nuit à bord du Nautilus','A night aboard the Nautilus','Maldives','Maldives'],
  M:['Un dimanche à deux vaut-il une fortune ?','Is a Sunday together worth a fortune?','Monte-Cristo','Monte Cristo'],
  R:['Un scandale à étouffer avant la fin du bal','Quell a scandal before the ball ends','Versailles','Versailles']
 };
 function stop(p,id){
  const [fr,en,port,engPort]=paths[id],s=stories[id];
  const local=value=>esc(t(value,window.SilkEnglish?.[value]||value));
  const locked=id==='C'&&!canMeetC(p);
  const city=({
   W:t('Paris · Calais · Londres','Paris · Calais · London'),
   P:t('Sainte-Luce · La Havane','Sainte-Luce · Havana'),
   N:t('Londres · Madère','London · Madeira')
  })[id]||local(s.place);
  const name=id==='W'?'Milady de Winter':local(character28[id]);
  const title=Salon52.isSaga(id)?Salon52.series(id):local(s.title.split(' · ')[0]);
  const note=locked?t('Après une première conquête','After winning your first heart'):
   port?t('Escale en projet · ','Planned stop · ')+t(port,engPort):'';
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
  return act(Salon52.isSaga(id)?'shelf:sagas:'+id:coverAction28(p,id))
 }
 return {guide,open}
})();
