'use strict';
// node tools/catalog44.cjs [add path/to/edition.json | months path/to/calendar.json]
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const schema=require('../android/web/schema44.js'),{ok}=schema;
const root=path.resolve(__dirname,'..'),dir=path.join(root,'editions/firebase/v1');
const manifest=path.join(dir,'index.json');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=f=>fs.readFileSync(f),data=b=>JSON.parse(b,(k,v)=>{
 ok(!['constructor','prototype','__proto__'].includes(k));return v
});
const staged=new Map();
function readFile(name){
 const b=staged.get(name)||read(path.join(dir,name));
 ok(digest(b)===name.slice(0,64));
 return b
}
function stage(b,ext){
 const id=digest(b);staged.set(id+'.'+ext,b);return id
}
function verifyImage(id){
 if(!id)return;
 if(schema.local(id)){
  const series={W:'milady52',U:'milady53',I:'sorel54',Q:'noor55',Z:'nemo56','7':'dantes57','8':'merteuil58','9':'eleanor59','6':'arthur60'}[id[0]];
  const folder=series?'android/web/'+series:'public/pilot/assets';
  ok(fs.existsSync(path.join(root,folder,id+'.webp')));return
 }
 const b=readFile(id+'.webp');
 ok(b.length<=2097152&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')
}
function verify(x){
 schema.index(x);
 for(const card of x.cards){
  verifyImage(card.cover);
  const bytes=readFile(card.file+'.json');ok(bytes.length<=524288);
  for(const id of schema.images(schema.book(data(bytes),card.id)))verifyImage(id)
 }
 ok(Buffer.byteLength(JSON.stringify(x,null,2)+'\n')<=524288);
}
const x=data(read(manifest)),[cmd,file]=process.argv.slice(2);
verify(x);
if(cmd){
 const source=data(read(file));
 if(cmd==='add'){
  const {card,book}=source;
  ok(card.id===book.id);
  function img(s){
   if(typeof s!=='string'||!s.startsWith('@'))return s;
   ok(/^@[A-Za-z0-9_-]+[.]webp$/.test(s));
   return stage(read(path.join(path.dirname(file),s.slice(1))),'webp')
  }
  if(card.cover)card.cover=img(card.cover);
  if(schema.classic(card.id)){
   for(const k of Object.keys(book.pictures))book.pictures[k]=img(book.pictures[k])
  }else for(const row of [...book.scenes,...book.endings])row.art=img(row.art)
  card.file=stage(Buffer.from(JSON.stringify(book)),'json');
  x.cards=[card,...x.cards.filter(c=>c.id!==card.id)]
 }else if(cmd==='months')x.months=source;
 else throw Error('add | months');
 x.revision++;
 verify(x);
 for(const [name,bytes] of staged){
  const dest=path.join(dir,name);
  if(fs.existsSync(dest))ok(read(dest).equals(bytes));
  else fs.writeFileSync(dest,bytes,{flag:'wx'})
 }
 fs.writeFileSync(manifest+'.tmp',JSON.stringify(x,null,2)+'\n',{flag:'wx'});
 fs.renameSync(manifest+'.tmp',manifest);
}
console.log('Silk Society · catalogue',x.revision,'· éditions distantes',x.cards.length)
