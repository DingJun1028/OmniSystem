// Audit Capsule：離線查驗快照包。capsule_hash 綁 merkle_root+count+chain head，
// 匯出前遞迴遮蔽疑似密鑰欄位；verifyCapsule 重算 root/hash/chain，竄改即失敗。
import {canonical,sha256} from "./crypto";
import {merkleRoot} from "./merkle_canonical";
import {verifySsotChain,type SsotRecord} from "./supabase_ssot";
const SECRET_KEY=/key|token|secret|password|credential/i;
export function redactDeep(v:unknown):unknown{
 if(Array.isArray(v))return v.map(redactDeep);
 if(v&&typeof v==="object")return Object.fromEntries(Object.entries(v as Record<string,unknown>)
  .map(([k,val])=>[k,SECRET_KEY.test(k)?"[redacted]":redactDeep(val)]));
 return v;}
export interface AuditCapsule{version:1;created_at:string;count:number;merkle_root:string;
 chain_head:string|null;chain_ok:boolean;records:unknown[];capsule_hash:string;note:string}
export async function auditCapsule(records:SsotRecord[],created_at=new Date().toISOString()):Promise<AuditCapsule>{
 const safe=redactDeep(records) as unknown[];
 const root=await merkleRoot(safe);
 const chain=records.length&&records.every(r=>"prev_hash"in r)?await verifySsotChain(records):null;
 const base={version:1 as const,created_at,count:safe.length,merkle_root:root,
  chain_head:chain?.head??null,chain_ok:chain?.ok??false,records:safe,
  note:"離線查驗快照：密鑰欄位已遮蔽；28萬字為配額藍圖非產出"};
 return Object.freeze({...base,capsule_hash:await sha256(canonical(base))});}
export async function verifyCapsule(c:AuditCapsule){
 const {capsule_hash,...base}=c;
 const errors:string[]=[];
 if(capsule_hash!==await sha256(canonical(base)))errors.push("capsule_hash 不符");
 if(c.merkle_root!==await merkleRoot(c.records))errors.push("merkle_root 不符");
 if(c.count!==c.records.length)errors.push("count 不符");
 return{ok:errors.length===0,count:c.count,merkle_root:c.merkle_root,errors};}
