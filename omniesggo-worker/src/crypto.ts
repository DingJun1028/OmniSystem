export function canonical(v:unknown):string{
 if(v===null||typeof v!=="object") return JSON.stringify(v)??"null";
 if(Array.isArray(v)) return "["+v.map(canonical).join(",")+"]";
 const o=v as Record<string,unknown>;
 return "{"+Object.keys(o).sort().map(k=>JSON.stringify(k)+":"+canonical(o[k])).join(",")+"}";
}
export async function sha256(s:string):Promise<string>{
 const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));
 return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
export async function hashLock<T extends object>(rec:T):Promise<Readonly<T&{hash_lock:string}>>{
 const h=await sha256(canonical(rec));
 return Object.freeze({...rec,hash_lock:h});
}
export async function verifyHashLock(rec:Record<string,unknown>):Promise<boolean>{
 const {hash_lock,...rest}=rec; return typeof hash_lock==="string" && hash_lock===await sha256(canonical(rest));
}
