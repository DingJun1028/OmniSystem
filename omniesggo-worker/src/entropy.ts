// Entropy 熵減掃描：hash 竄改、缺佐證、鏈斷裂、過期未更新分項計分；
// score>threshold(30) 應派 ENTROPY 欄修復。純函式，不寫入。
import {verifyHashLock} from "./crypto";
import {verifySsotChain,type SsotRecord} from "./supabase_ssot";
export async function entropyScan(records:Record<string,unknown>[],
 opts:{stale_days?:number;now?:string;threshold?:number}={}){
 const bad:string[]=[];let missing=0;const stale:string[]=[];
 const now=Date.parse(opts.now??new Date().toISOString());
 const staleMs=(opts.stale_days??30)*86400000;
 for(const r of records){ if(!r.hash_lock||!(await verifyHashLock(r))) bad.push(String(r.id??"?"));
  if(!(r.payload as Record<string,unknown>|undefined)?.evidence) missing++;
  const t=Date.parse(String(r.created_at??"")); if(!Number.isNaN(t)&&now-t>staleMs)stale.push(String(r.id??"?"));}
 const chain=records.length&&records.every(r=>"prev_hash"in r)
  ?await verifySsotChain(records as unknown as SsotRecord[]):null;
 const breakdown={hash_mismatch:bad.length*10,missing_evidence:missing,
  stale:stale.length*2,chain_errors:(chain?.errors.length??0)*10};
 const entropy_score=Object.values(breakdown).reduce((a,b)=>a+b,0);
 const threshold=opts.threshold??30;
 return{entropy_score,threshold,over_threshold:entropy_score>threshold,
  dispatch:entropy_score>threshold?"ENTROPY":"none",breakdown,
  hash_mismatch:bad,missing_evidence:missing,stale,chain_errors:chain?.errors??[]};}
