'use strict';
// Content is immutable by digest. Commit the catalogue only after all covers are readable.
const Cache44=(()=>{
 const {ok,hash}=Schema44,urls=new Map(),books=new Map(),requests=new Map();
 let database;
 function db(){
  return database??=new Promise((resolve,reject)=>{
   const open=indexedDB.open('silk-public-editions-44',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('files');
   open.onsuccess=()=>resolve(open.result);
   open.onerror=open.onblocked=()=>reject(Error('storage'))
  })
 }
 async function store(key,value){
  const d=await db();
  return new Promise((resolve,reject)=>{
   const t=d.transaction('files',value===undefined?'readonly':'readwrite');
   const f=t.objectStore('files');
   const r=value===undefined?f.get(key):f.put(value,key);
   t.oncomplete=()=>resolve(r.result);
   t.onabort=t.onerror=()=>reject(Error('storage'))
  })
 }
 const json=b=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b),(k,v)=>{
  ok(!['__proto__','prototype','constructor'].includes(k));return v
 });
 async function request(name){
  const control=new AbortController(),timeout=setTimeout(()=>control.abort(),18000);
  try{
   const r=await fetch('/editions/'+name,{cache:'no-store',credentials:'omit',redirect:'error',signal:control.signal});
   ok(r.ok);
   const b=await r.arrayBuffer();
   ok(b.byteLength<=(name.endsWith('.json')?524288:2097152));return b
  }finally{clearTimeout(timeout)}
 }
 async function digest(b){
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('')
 }
 async function file(key,check){
  if(requests.has(key))return requests.get(key);
  const task=(async()=>{
   let b=await store(key);
   const valid=async()=>b instanceof ArrayBuffer&&await digest(b)===key.slice(0,64);
   const cached=await valid();
   if(!cached){b=await request(key);ok(await valid())}
   const value=await check(b);
   if(!cached)await store(key,b);
   return value
  })();
  requests.set(key,task);
  try{return await task}finally{requests.delete(key)}
 }
 async function image(id){
  if(!hash(id)||urls.has(id))return;
  const blob=await file(id+'.webp',async b=>{
   const buf=new Uint8Array(b),tag=i=>String.fromCharCode(...buf.slice(i,i+4));
   ok(tag(0)==='RIFF'&&tag(8)==='WEBP');
   const blob=new Blob([b],{type:'image/webp'});
   const pic=await createImageBitmap(blob);
   const size=pic.width*pic.height;pic.close();ok(size>0&&size<=8000000);
   return blob
  });
  if(!urls.has(id))urls.set(id,URL.createObjectURL(blob))
 }
 async function prepare(list){
  const queue=[...new Set(list.filter(Boolean))];
  await Promise.all(Array.from({length:Math.min(3,queue.length)},async()=>{
   while(queue.length)await image(queue.shift())
  }))
 }
 async function read(c){
  Schema44.card(c);
  if(!books.has(c.file)){
   const x=await file(c.file+'.json',b=>Schema44.book(json(b),c.id));
   ok(x.id===c.id);
   await prepare([c.cover,...Schema44.images(x)]);
   books.set(c.file,x)
  }
  ok(books.get(c.file).id===c.id);
  return books.get(c.file)
 }
 async function catalogue(previous,remote){
  const x=remote?json(await request('index.json')):await store('index');
  if(!remote&&!x)return;
  Schema44.index(x);
  if(previous&&x.revision<=previous.revision)return;
  await prepare(x.cards.map(c=>c.cover));
  if(remote)await store('index',x);
  return x
 }
 return {catalogue,read,books,urls}
})();
