// IndexedDB 離線佇列：斷網暫存、連線 flush 至 /api/core/records；無 IndexedDB 時記憶 fallback。
const mem=[];const hasIDB=typeof indexedDB!=="undefined";
function db(){return new Promise((res,rej)=>{const r=indexedDB.open("omniesggo",1);
 r.onupgradeneeded=()=>r.result.createObjectStore("queue",{autoIncrement:true});
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function tx(mode,fn){const d=await db();return new Promise((res,rej)=>{
 const t=d.transaction("queue",mode);const s=t.objectStore("queue");const req=fn(s);
 req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);});}
export async function enqueue(item){if(!hasIDB){mem.push(item);return mem.length;}
 await tx("readwrite",s=>s.add({item,queued_at:new Date().toISOString()}));return count();}
export async function pending(){if(!hasIDB)return[...mem];
 const rows=await tx("readonly",s=>s.getAll());return rows.map(r=>r.item);}
export async function count(){return (await pending()).length;}
export async function flush(endpoint="/api/core/records"){
 const items=await pending();let sent=0;
 for(const item of items){const r=await fetch(endpoint,{method:"POST",
  headers:{"content-type":"application/json"},body:JSON.stringify(item)});
  if(!r.ok)break;sent++;}
 if(sent===items.length){if(hasIDB)await tx("readwrite",s=>s.clear());else mem.length=0;}
 return{sent,remaining:items.length-sent};}
if(typeof addEventListener!=="undefined")addEventListener("online",()=>flush().catch(()=>{}));
