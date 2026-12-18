import {verifyHashLock} from "./crypto";
export async function entropyScan(records:Record<string,unknown>[]){
 const bad:string[]=[];let missing=0;
 for(const r of records){ if(!r.hash_lock||!(await verifyHashLock(r))) bad.push(String(r.id??"?"));
  if(!(r.payload as Record<string,unknown>|undefined)?.evidence) missing++; }
 return{entropy_score:bad.length*10+missing,hash_mismatch:bad,missing_evidence:missing};
}
