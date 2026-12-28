'use strict';
const courtRanks=['Chevalier','Baron','Vicomte','Comte','Marquis','Duc','Prince','Roi'];
const thresholds=[0,200,500,1000,2000,4000,8000,20000];
function tally(rows){
 const map=new Map(rows.map(x=>[x.id,{...x,kids:[],score:0,depth:[0,0,0],old:0,tier:0}]));
 for(const v of map.values())if(v.done)map.get(v.parent)?.kids.push(v);
 function count(v){
  if(v.seen)return;v.seen=true;
  const bins=Array(8).fill(0);
  for(const k of v.kids){
   count(k);for(let i=0;i<=k.old;i++)bins[i]++;
   v.depth[0]++;v.depth[1]+=k.depth[0];v.depth[2]+=k.depth[1];
   v.score+=100+25*(k.done===2)+25*Number(!!k.back)+30*k.depth[0]+10*k.depth[1]+50*(k.tier>=1)+100*(k.tier>=2);
  }
  while(bins[v.old]>=3)v.old++;
  v.tier=thresholds.findLastIndex(n=>v.score>=n);
 }
 for(const v of map.values())count(v);return map
}
if(typeof module!=='undefined')module.exports={tally,courtRanks,thresholds};
