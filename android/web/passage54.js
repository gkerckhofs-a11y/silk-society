// The original Sainte-Luce adventure stays free and keeps its historic P save key.
// A win at the bridge alone is not an ending. New playthroughs record proof when
// the epilogue opens, before a replay can replace the run.
function departure54(r){
 const f=r.flags||{};
 return {episode:1,ending:r.end.end,exposed:!!r.won,paint:!!f.PAINT,promise:!!f.LESSON,
  chair:!!f.BLUE,flowers:!!f.FLOWERS,mask:!!f.DOLL,friendship:r.end.end===2};
}
function prior54(p){
 if(!p)return null;
 const stored=p.solved52?.indocile?.[1];
 if(stored?.exposed===true)return stored;
 const r=p.runs?.P;
 if(r?.edition54)return null;
 if(r?.won&&r.end&&!r.feedback&&!r.private)return departure54(r);
 // Old versions kept one ending per slot and Pwin, without linking the two.
 // Un fauteuil pour deux always required the ship's rescue. Otherwise an
 // earlier archived win can be carried forward without presuming a romance.
 const archive=p.archive?.P||{};
 if(archive[5]?.end===5&&r?.end?.end!==5)return {episode:1,ending:5,exposed:true,chair:true,promise:true};
 if(p.earned?.Pwin===true&&!r?.won&&Object.values(archive).some(e=>e?.end>=1&&e.end<=5))
  return {episode:1,ending:0,exposed:true};
 return null
}
function keepPassage54(p){
 const prior=prior54(p);
 if(prior){
  const cases=p.solved52??={};
  (cases.indocile??={})[1]={...prior}
 }
}
function remember54(p,r){
 if(!r||!['P','I'].includes(r.id)||p?.runs?.[r.id]!==r||!r.end||r.closed54)return;
 if(r.id==='P'&&!r.edition54)keepPassage54(p);
 const f=r.flags;
 const record=r.id==='P'?departure54(r):{
  episode:2,ending:r.end.end,exposed:!!r.won,departure:r.prior54,
  evidence:!!f.PROOF,companion:!!f.PALS||r.end.end===2,
  crossing:f.CREW?'crew':f.PASSAGE?'passage':'undecided',
  painting:f.SHARE?'shared':f.GIVE?'gabriel':'studio',
  trust:r.c,desire:r.a
 };
 (p.continuity52??={}).indocile=record;
 if(r.won){
  const cases=p.solved52??={};
  (cases.indocile??={})[record.episode]={...record}
 }
 r.closed54=true
}
