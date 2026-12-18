// 雙向同步對帳（dry-run，不寫入）：以 id+hash_lock 比對 local/remote，
// 衝突不自動覆寫（append-only：須新 id 增補），Merkle root 相等即已一致。
import {merkleRoot} from "./merkle_canonical";
export interface SyncRecord{id:string;hash_lock?:string}
export async function reconcile(local:SyncRecord[],remote:SyncRecord[]){
 const L=new Map(local.map(r=>[r.id,r.hash_lock??""]));
 const R=new Map(remote.map(r=>[r.id,r.hash_lock??""]));
 const only_local=[...L.keys()].filter(id=>!R.has(id));
 const only_remote=[...R.keys()].filter(id=>!L.has(id));
 const conflicts=[...L.keys()].filter(id=>R.has(id)&&L.get(id)!==R.get(id));
 const [local_root,remote_root]=await Promise.all([merkleRoot(local),merkleRoot(remote)]);
 return{mode:"dry-run" as const,consistent:local_root===remote_root&&!conflicts.length,
  local_root,remote_root,only_local,only_remote,conflicts,
  action:conflicts.length?"衝突須人工裁決，以新 id 增補，不覆寫"
   :only_local.length||only_remote.length?"可依 only_* 清單增補同步":"已一致，無需同步"};}
export const syncEngine={mode:"merkle-reconcile",reconcile};
