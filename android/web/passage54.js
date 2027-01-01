// The free opening episodes keep their historic save keys. A victory before
// the last scene does not open the next purchase until the epilogue is read.
function departure54(r){
 const f=r.flags||{};
 const first={episode:1,ending:r.end.end,exposed:!!r.won,friendship:r.end.end===2};
 if(r.id==='B')return {...first,known:!!(f.RECEIPT||f.FIBRE||f.WITNESS),quay:!!f.QUAI,
  agreement:!!f.ACCORD,torn:!!f.TORN,gesture:!!f.GESTURE,baron:!!f.BARON,help:!!f.HELP,late:!!f.LATE};
 if(r.id==='E')return {...first,saved:!!f.SAUVE,debt:!!f.DETTE,drawing:!!f.DESSIN,gift:!!f.DON,kiss:!!f.BAISER};
 if(r.id==='M')return {...first,loan:!!f.LOAN,play:!!(f.RACE||f.PLAY||f.BET||f.ROW),letter:!!f.YOURLETTER};
 if(r.id==='R')return {...first,sold:!!f.SOLD,glass:!!f.GLASS,palm:!!f.PALM,kept:!!f.KEPT};
 if(r.id==='T')return {...first,shawl:!!f.SHAWL,pass:!!f.PASS,quay:!!f.QUAY,line:!!(f.CORD||f.DRILL),circle:!!f.CIRCLE,lens:!!f.LENS};
 return r.id==='N'?{...first,whisper:!!f.WHISPER,signal:!!f.SIGN,post:!!f.POST,lamp:!!f.LAMP}:
  {...first,paint:!!f.PAINT,promise:!!f.LESSON,chair:!!f.BLUE,flowers:!!f.FLOWERS,mask:!!f.DOLL};
}
function previous55(p,id,series,edition){
 if(!p)return null;
 const stored=p.solved52?.[series]?.[1];
 if(stored?.exposed===true)return stored;
 const r=p.runs?.[id];
 if(r?.[edition])return null;
 if(r?.won&&r.end&&!r.feedback&&!r.private)return departure54(r);
 // Legacy saves did not link each ending to its mission result. Only the
 // exceptional ending guarantees the mission was won. Otherwise stay neutral.
 const archive=p.archive?.[id]||{};
 // The old Paris salon could award an exceptional romance without clearing the scandal.
 if(id!=='R'&&archive[5]?.end===5&&r?.end?.end!==5)return {episode:1,ending:5,exposed:true,
  ...(id==='B'?{}:id==='E'?{saved:true}:id==='M'?{play:true}:id==='T'?{pass:true,quay:true,line:true,circle:true,lens:true}:id==='N'?{whisper:true,post:true}:{chair:true,promise:true})};
 if(p.earned?.[id+'win']===true&&!r?.won&&Object.values(archive).some(e=>e?.end>=1&&e.end<=5))
  return {episode:1,ending:0,exposed:true};
 return null
}
function prior54(p){return previous55(p,'P','indocile','edition54')}
function prior55(p){return previous55(p,'N','orimara','edition55')}
function prior56(p){return previous55(p,'T','nautilus','edition56')}
function prior57(p){return previous55(p,'M','montecristo','edition57')}
function prior58(p){return previous55(p,'R','merteuil','edition58')}
function prior59(p){return previous55(p,'E','minuit','edition59')}
function prior60(p){return previous55(p,'B','blackwood','edition60')}
// Keep the episode and save-key mappings together. Saved playthroughs retain
// their old markers, including when rewinding or replaying an earlier story.
const voyages56=[
 {first:'P',next:'I',series:'indocile',version:54,prior:prior54},
 {first:'N',next:'Q',series:'orimara',version:55,prior:prior55},
 {first:'T',next:'Z',series:'nautilus',version:56,prior:prior56},
 {first:'M',next:'7',series:'montecristo',version:57,prior:prior57},
 {first:'R',next:'8',series:'merteuil',version:58,prior:prior58},
 {first:'E',next:'9',series:'minuit',version:59,prior:prior59},
 {first:'B',next:'6',series:'blackwood',version:60,prior:prior60}
];
function keepPassage54(p,voyage){
 const prior=voyage.prior(p);
 if(prior){
  const cases=p.solved52??={};
  (cases[voyage.series]??={})[1]={...prior}
 }
 return prior
}
function embark56(p,r){
 const v=voyages56.find(row=>r.id===row.first||r.id===row.next);
 if(!v)return;
 const prior=keepPassage54(p,v);
 if(r.id===v.first)r['edition'+v.version]=true;
 else r['prior'+v.version]={...prior}
}
function remember54(p,r){
 if(!r||p?.runs?.[r.id]!==r||!r.end)return;
 const v=voyages56.find(row=>r.id===row.first||r.id===row.next);
 if(!v||r['closed'+v.version])return;
 const first=v.first===r.id;
 if(first&&!r['edition'+v.version])keepPassage54(p,v);
 const f=r.flags;
 const record=first?departure54(r):{
  episode:2,ending:r.end.end,exposed:!!r.won,departure:r['prior'+v.version],
  companion:!!f.PALS||r.end.end===2,trust:r.c,desire:r.a,
  ...(['7','8','9','6'].includes(r.id)?{
   decisions:Object.keys(f).filter(k=>f[k]===true)
  }:r.id==='Z'?{
   moon:!!f.CIRCLE,rescued:!!f.SAFE,portrait:!!f.MANGO,token:!!f.TOKEN,
   signal:!!f.REPLY,invitation:f.SKY?'sky':f.KEY?'workshop':f.ATLAS?'atlas':f.TEA?'tea':'invoice'
  }:r.id==='Q'?{
   proof:f.WITNESS?'witness':f.FULL?'plan':'delivery',
   address:f.JASMINE?'jasmine':f.HOMEWARD?'together':f.PEN?'chess':f.NIGHT?'room17':'london',
   letter:f.POEM?'poem':f.INK?f.PALS?'drawing':'stay':'dinner',
   map:!!f.MAP
  }:{
   evidence:!!f.PROOF,crossing:f.CREW?'crew':f.PASSAGE?'passage':'undecided',
   painting:f.SHARE?'shared':f.GIVE?'gabriel':'studio'
  })
 };
 (p.continuity52??={})[v.series]=record;
 if(r.won){
  const cases=p.solved52??={};
  (cases[v.series]??={})[record.episode]={...record}
 }
 r['closed'+v.version]=true
}
