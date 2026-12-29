const {tally,courtRanks}=require('./public/pilot/influence.js');
let seed=20261228;const rand=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
const N=1000;
const output={};
for(const [name,p,n,q,f,retry] of [['Prudent',.1,3,.2,.5,0],['Central',.25,4,.3,.6,0],['Relance',.25,4,.3,.6,.35],['Fort',.4,6,.4,.7,.35],['Seuil',.5,8,.4,.7,0]]){
const m=Array.from({length:12},()=>[0,0,0,0,0]),dist=[],ranks=[Array(8).fill(0),Array(8).fill(0)],chance=[0,0];
for(let t=0;t<N;t++){
 let rows=[],reg=200,active=0;
 function add(month,parent=-1){rows.push({id:rows.length,parent,born:month,done:1,back:false,champ:rand()<.2})}
 for(let i=0;i<200;i++)add(0);
 for(let month=1;month<=12;month++){
  let count=rows.length,invites=0;active=0;
  for(let i=0;i<count;i++){
   let x=rows[i],age=month-x.born;
   let here=rand()<[0,.25,.15,.1,.08,.07,.06,.055,.05,.045,.04,.035,.03][age];
   if(here){active++;x.back=true;if(rand()<.5)x.done=2}
   if(rand()>=(age===1?p:here?retry:0))continue;
   let num=age===1?n*(x.champ?3:.5):3;
   num=Math.floor(num)+(rand()<num%1);
   invites+=num;
   for(let j=0;j<num;j++)if(rand()<q){reg++;if(rand()<f)add(month,i)}
  }
  let fresh=rows.length-count;
  ;[invites,reg,fresh,rows.length,active+fresh].forEach((a,i)=>m[month-1][i]+=a/N)
 }
 dist.push(rows.length);let highest=[0,0];
 for(const x of tally(rows).values())for(let j of [0,1]){let k=j?x.tier:x.old;ranks[j][k]+=1/N;highest[j]=Math.max(highest[j],k)}
 highest.forEach((v,i)=>chance[i]+=Number(v>=2)/N);
}
dist.sort((a,b)=>a-b);output[name]={p,n,q,f,retry,m,ranks,chance,range:[dist[49],dist[949]]};
}
require('fs').writeFileSync('simulation.json',JSON.stringify(output,(k,v)=>typeof v==='number'?+v.toFixed(3):v,2));
