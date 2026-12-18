// P0：Supabase/Postgres 為 SSOT 正典；NoCodeBackend 單表僅並行原型。
// 本 adapter 為介面+mock，未連 production、無真金鑰；live 需 DingJun 核准與安全注入。
import {canonical,sha256,verifyHashLock} from "./crypto";
export interface SsotRecord{id:string;kind:string;title:string;payload:Record<string,unknown>;hash_lock?:string;prev_hash?:string;version:number;created_at:string}
export interface SsotAdapter{mode:"mock"|"live";insert(r:SsotRecord):Promise<SsotRecord>;list(kind?:string):Promise<SsotRecord[]>}
export class MockSupabaseSsot implements SsotAdapter{
 mode="mock" as const; private rows:SsotRecord[]=[];
 // append-only + hash chain：自動 hash_lock、prev_hash 串鏈、同 id 同內容冪等、同 id 異內容拒絕（須以新 id+version 增補，不覆寫）
 async insert(r:SsotRecord){
  const prev_hash=this.rows.length?this.rows[this.rows.length-1].hash_lock:"GENESIS";
  const base={...r,prev_hash:r.prev_hash??prev_hash};
  const {hash_lock:_h,...rest}=base;
  const hash_lock=r.hash_lock??await sha256(canonical(rest));
  if(r.hash_lock&&!(await verifyHashLock({...rest,hash_lock})))throw new Error("hash_lock mismatch: 拒絕入帳");
  const dup=this.rows.find(x=>x.id===r.id);
  if(dup){if(dup.hash_lock===hash_lock)return dup;throw new Error("append-only: id 已存在且內容不同，須新 id 增補");}
  const frozen=Object.freeze({...rest,hash_lock});this.rows.push(frozen);return frozen;}
 async list(kind?:string){return kind?this.rows.filter(r=>r.kind===kind):[...this.rows];}
 async verifyChain(){return verifySsotChain(this.rows);}
}
export async function verifySsotChain(rows:SsotRecord[]){
 const errors:string[]=[];let prev="GENESIS";
 for(const r of rows){
  if(r.prev_hash!==prev)errors.push(`${r.id}: prev_hash 斷鏈`);
  if(!r.hash_lock||!(await verifyHashLock(r as unknown as Record<string,unknown>)))errors.push(`${r.id}: hash_lock 不符`);
  prev=r.hash_lock??prev;}
 return{ok:errors.length===0,count:rows.length,head:rows.length?rows[rows.length-1].hash_lock:null,errors};
}
// RLS 草案（未套用 production）：trust_ledger append-only、authenticated 唯讀自身 org
export const RLS_MIGRATION_DRAFT=`
-- DRAFT ONLY: apply to production requires per-item approval
create table if not exists public.trust_ledger(
 id uuid primary key, org_id uuid not null, kind text not null, title text not null,
 payload jsonb not null default '{}', hash_lock text, version int not null default 1,
 created_at timestamptz not null default now());
alter table public.trust_ledger enable row level security;
create policy ledger_select_own_org on public.trust_ledger for select to authenticated
 using (org_id = (auth.jwt()->>'org_id')::uuid);
create policy ledger_insert_own_org on public.trust_ledger for insert to authenticated
 with check (org_id = (auth.jwt()->>'org_id')::uuid);
-- append-only: no update/delete policies (deny by default)
`;
