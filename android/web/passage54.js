// The free opening episodes keep their historic save keys. A victory before
// the last scene does not open the next purchase until the epilogue is read.
function departure54(r){
 const f=r.flags||{};
 const first={episode:1,ending:r.end.end,exposed:!!r.won,friendship:r.end.end===2};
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
 if(archive[5]?.end===5&&r?.end?.end!==5)return {episode:1,ending:5,exposed:true,
  ...(id==='N'?{whisper:true,post:true}:{chair:true,promise:true})};
 if(p.earned?.[id+'win']===true&&!r?.won&&Object.values(archive).some(e=>e?.end>=1&&e.end<=5))
  return {episode:1,ending:0,exposed:true};
 return null
}
function prior54(p){return previous55(p,'P','indocile','edition54')}
function prior55(p){return previous55(p,'N','orimara','edition55')}
function keepPassage54(p,noor=false){
 const prior=noor?prior55(p):prior54(p);
 if(prior){
  const cases=p.solved52??={};
  (cases[noor?'orimara':'indocile']??={})[1]={...prior}
 }
}
function remember54(p,r){
 if(!r||!['P','I','N','Q'].includes(r.id)||p?.runs?.[r.id]!==r||!r.end)return;
 const noor=r.id==='N'||r.id==='Q',first=noor?r.id==='N':r.id==='P';
 const key=noor?'orimara':'indocile',closed=noor?'closed55':'closed54';
 if(r[closed])return;
 if(first&&!r[noor?'edition55':'edition54'])keepPassage54(p,noor);
 const f=r.flags;
 const record=first?departure54(r):{
  episode:2,ending:r.end.end,exposed:!!r.won,departure:noor?r.prior55:r.prior54,
  companion:!!f.PALS||r.end.end===2,trust:r.c,desire:r.a,
  ...(noor?{
   proof:f.WITNESS?'witness':f.FULL?'plan':'delivery',
   address:f.JASMINE?'jasmine':f.HOMEWARD?'together':f.PEN?'chess':f.NIGHT?'room17':'london',
   letter:f.POEM?'poem':f.INK?f.PALS?'drawing':'stay':'dinner',
   map:!!f.MAP
  }:{
   evidence:!!f.PROOF,crossing:f.CREW?'crew':f.PASSAGE?'passage':'undecided',
   painting:f.SHARE?'shared':f.GIVE?'gabriel':'studio'
  })
 };
 (p.continuity52??={})[key]=record;
 if(r.won){
  const cases=p.solved52??={};
  (cases[key]??={})[record.episode]={...record}
 }
 r[closed]=true
}
