(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const state = byId('state'), report = byId('report'), entries = byId('entries');
  const refresh = byId('refresh'), download = byId('download');
  const book = byId('book'), progress = byId('progress');
  const endings = ['En cours', 'Séparation', 'Complicité', 'Nuit de passion', 'Amour', 'Amour exceptionnel'];
  const date = new Intl.DateTimeFormat('fr-BE', {timeZone:'Europe/Brussels',dateStyle:'short',timeStyle:'short'});
  const number = new Intl.NumberFormat('fr-BE', {maximumFractionDigits:1});
  const dateString = ms => Number.isFinite(ms) && Math.abs(ms) <= 8.64e15 ? date.format(ms) : 'Date inconnue';
  const time = seconds => {
    const n = Math.round(seconds);
    return Math.floor(n / 60) + ' min ' + String(n % 60).padStart(2,'0') + ' s';
  };
  const story = row => row.story==='T'?'Capitaine Nemo':row.story==='O'?'Othello':row.story==='A'?'Adèle Baptiste':row.story==='Y'?'Lazare d’Estang':row.story==='X'?'Marquis de Sade':row.story==='F'?'Louise':row.story==='V'?'Lieutenant Adrien':row.story==='P'?'Capitaine Sorel':row.story==='L'?'Leyla':row.story==='K'?'Sultan Nadir':row.story==='J'?'Lord Julian Ash':row.story==='R'?'Madame de Merteuil':row.story==='N'?'Lady Noor Grey':row.story==='S'?'Esmeralda':row.story==='M'?'Edmond':row.story==='H'?'Heathcliff':row.story==='G'?'Casanova':row.story === 'C' ? 'Cécilia' : row.story === 'D' ? 'Dracula' : row.story === 'E' ? 'Eleanor' : 'Arthur';
  const done = row => row.end > 0;
  const heart = row => row.end >= 4;
  const replay = row => ['Sans réponse','Oui','Non'][row.replay] || 'Sans réponse';
  const sum = (rows,key) => rows.reduce((acc,r) => acc + (Number(r[key]) || 0), 0);
  let rows = [], visible = [], request = 0;
  function element(tag,text,cls) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function metric(label,value,subtitle) {
    const pair = element('div'), content = element('dd',value);
    if (subtitle) content.append(element('small',subtitle));
    pair.append(element('dt',label),content);
    return pair;
  }
  function retention(records,today){
    const groups=new Map(),day=s=>Date.parse(s)/86400000;
    for(const x of records){
      const n=day(x.day);
      if(!Number.isInteger(n)||n>day(today))continue;
      if(!groups.has(x.player))groups.set(x.player,new Set());
      groups.get(x.player).add(n)
    }
    return [1,7,30].map(delay=>{
      let eligible=0,back=0;
      for(const set of groups.values()){
        const target=Math.min(...set)+delay;
        if(target>=day(today))continue;
        eligible++;if(set.has(target))back++
      }
      return {delay,eligible,back}
    })
  }
  let visits=[];
  function summary() {
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'}).format(new Date());
    const profiles=new Set(visible.map(r=>r.player));
    const selected=book.value||progress.value?visits.filter(x=>profiles.has(x.player)):visits;
    const stale=visible.filter(r=>!done(r)&&Date.now()-r.updated>=604800000);
    const finished = visible.filter(done), completed = finished.length;
    const durations = finished.map(r => r.seconds).sort((a,b) => a-b);
    const median = completed ? (durations[Math.floor(completed/2)]+durations[Math.floor((completed-1)/2)])/2 : null;
    const ratings = visible.filter(r => r.rating > 0);
    const replayCount = visible.filter(r => r.replay > 0).length;
    const eligible=new Set(rows.filter(r=>r.first25===true&&heart(r)).map(r=>r.player));
    const follow=rows.filter(r=>r.story==='C'&&eligible.has(r.player));
    const unique=list=>new Set(list.map(r=>r.player)).size;
    byId('totals').replaceChildren(
      metric('Après un cœur · Cécilia',unique(follow)+' / '+eligible.size,'Rencontre commencée / premier cœur gagné depuis la V0.25, hors filtres.'),
      metric('Cécilia · progression',unique(follow.filter(done))+' fins · '+unique(follow.filter(heart))+' cœurs','Profils distincts de cette cohorte, hors filtres.'),
      ...retention(selected,today).map(({delay,eligible,back})=>metric('Retour J+'+delay,eligible?Math.round(100*back/eligible)+' %':'—',back+' / '+eligible+' profils · jours révolus')),
      metric('Packs simulés',sum(selected,'packs'),'Toutes les visites des profils sélectionnés'),
      metric('En pause ≥ 7 jours',stale.length,'Parties sans progression enregistrée'),
      metric('Parties', visible.length, 'Profils distincts · ' + new Set(visible.map(r=>r.player)).size),
      metric('Terminées', completed, 'En cours · ' + (visible.length-completed)),
      metric('Cœurs conquis', finished.filter(heart).length,'Intrigues résolues · '+finished.filter(r=>r.win).length),
      metric('Durée médiane', median == null ? '—' : time(median), 'Parties terminées'),
      metric('Note moyenne', ratings.length ? number.format(sum(ratings,'rating')/ratings.length) + ' / 5' : '—', 'Avis · ' + ratings.length),
      metric('Envie de rejouer', replayCount ? visible.filter(r=>r.replay===1).length+' / '+replayCount : '—', 'Oui sur les réponses reçues'),
      metric('Perles dépensées',number.format(sum(visible,'spent')), 'Sur les parties sélectionnées'),
      metric('Corrections',sum(visible,'corrections'),'Relances · '+sum(visible,'rerolls'))
    );
  }
  function line(text,note,cls) {
    const span = element('span',text,cls);
    span.append(element('small',note));
    return span;
  }
  function entry(r) {
    const item = element('details'), head = element('summary'), portrait = element('img');
    portrait.src = ['M','H','G','S','R','N','J','K','L','P','V','F','X','Y','T','O','A'].includes(r.story)?'assets/'+r.story+'00.webp':r.story==='C'?'assets/C00.webp':r.story === 'D' ? 'assets/D00.webp' : r.story === 'E' ? 'assets/E01.webp' : 'assets/B01.webp';
    portrait.alt = '';
    portrait.loading = 'lazy';
    head.append(portrait,line(story(r),'Scène '+r.scene),line(r.player,r.house),
      line((r.story==='D'&&r.end===2?'Morsure fatale':endings[r.end]),r.locks+' / 7 serrures',heart(r)?'outcome heart':'outcome'),
      line(time(r.seconds),r.steps+' choix'),line('Mise à jour ',dateString(r.updated),'date'));
    const panel = element('div',null,'detail'), values = element('dl');
    [
      ['Intrigue',r.win?'Résolue':done(r)?'Inachevée':'En cours'],
      ['Attirance',r.attraction+' / 100'],['Confiance',r.trust+' / 100'],['Niveau du profil',r.level],
      ['Tirages',r.draws],['Échecs',r.failures],['Relances',r.rerolls],['Corrections',r.corrections],
      ['Perles dépensées',r.spent],['Solde en perles',r.coins],['Packs simulés',r.packs],
      ['Note',r.rating?r.rating+' / 5':'Sans réponse'],['Envie de rejouer',replay(r)]
    ].forEach(([name,val])=>values.append(metric(name,val)));
    const path = element('div',null,'route');
    path.append(element('b','Choix dans l’ordre du récit'),element('code',r.route||'Aucune décision enregistrée.'));
    panel.append(values,path);
    item.append(head,panel);
    return item;
  }
  function filter() {
    visible = rows.filter(r => (!book.value || book.value === r.story) &&
      (progress.value === 'done' ? done(r) : progress.value === 'open' ? !done(r) : progress.value === 'heart' ? heart(r) : true));
    summary();
    download.disabled = !visible.length;
    entries.replaceChildren(...visible.map(entry));
    if (!visible.length) entries.append(element('p',rows.length?'Aucune partie ne correspond à ces filtres.':'Aucune partie reçue pour le moment.'));
  }
  function clear() {
    request++;
    rows = [];visits=[];
    visible = [];
    entries.replaceChildren();
    byId('totals').replaceChildren();
    report.hidden = true;
    download.disabled = true;
    refresh.disabled = false;
    state.textContent = '';
  }
  async function load() {
    clear();
    const current = request;
    refresh.disabled=true;
    state.className = '';
    state.textContent = 'Lecture des parties…';
    try {
      const results = await window.loadResults();
      if (current !== request) return;
      if (!Array.isArray(results.rows)) throw new Error('Résultats indisponibles.');
      visits=results.visits;rows = results.rows.slice().sort((a,b)=>b.updated-a.updated);
      filter();
      report.hidden = false;
      state.textContent = 'Dernière consultation le ' + dateString(Date.now()) + ' · Bruxelles';
    } catch (error) {
      if (current !== request) return;
      clear();
      state.className = 'error';
      state.textContent = error?.message || 'Lecture impossible. Réessayez dans quelques instants.';
    } finally {
      if (current === request) refresh.disabled=false;
    }
  }
  // Quote every field. Guard against spreadsheet formulas even after leading whitespace.
  function cell(input) {
    let v = String(input ?? '').replace(/[\x00-\x1f\x7f]/g,' ');
    if (/^[\s\u200B-\u200F\u2060]*[=+@\-＝＋＠－]/u.test(v)) v = "'" + v;
    return '"' + v.replaceAll('"','""') + '"';
  }
  function exportRows() {
    if (!visible.length) return;
    const columns = ['Partie','Profil','Aventure','Maison','Scène','Choix','Serrures','Attirance','Confiance','Intrigue résolue','Fin','Niveau','Secondes actives','Tirages','Échecs','Relances','Corrections','Perles dépensées','Packs simulés','Solde en perles','Parcours','Dernière mise à jour (Bruxelles)','Note sur 5','Envie de rejouer'];
    const values = visible.map(r=>[r.id,r.player,story(r),r.house,r.scene,r.steps,r.locks,r.attraction,r.trust,r.win?'Oui':'Non',(r.story==='D'&&r.end===2?'Morsure fatale':endings[r.end]),r.level,r.seconds,r.draws,r.failures,r.rerolls,r.corrections,r.spent,r.packs,r.coins,r.route,dateString(r.updated),r.rating||'',replay(r)]);
    const csv = '\uFEFF' + [columns,...values].map(line => line.map(cell).join(';')).join('\r\n') + '\r\n';
    const link = element('a');
    link.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    link.download = 'Silk-Society-parties-'+new Date().toISOString().slice(0,10)+'.csv';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  book.addEventListener('change',filter);
  progress.addEventListener('change',filter);
  refresh.addEventListener('click',load);
  download.addEventListener('click',exportRows);
  window.addEventListener('silk-login',load);
  window.addEventListener('silk-logout',clear);
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow',event=>{ if(event.persisted) load(); });
  load();
})();
