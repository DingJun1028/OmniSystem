// 法規差異監看：比對新舊法規清單，輸出新增/移除/變更（依 id+title+effective_date）。
export interface RegItem{id:string;title:string;effective_date?:string;source_url?:string}
export function regDiff(before:RegItem[],after:RegItem[]){
 const B=new Map(before.map(r=>[r.id,r])),A=new Map(after.map(r=>[r.id,r]));
 const added=after.filter(r=>!B.has(r.id));const removed=before.filter(r=>!A.has(r.id));
 const changed=after.filter(r=>{const b=B.get(r.id);return b&&(b.title!==r.title||b.effective_date!==r.effective_date);})
  .map(r=>({id:r.id,before:B.get(r.id),after:r}));
 return{added,removed,changed,summary:`+${added.length} -${removed.length} ~${changed.length}`,
  dispatch:added.length||changed.length?"CORE":"none"};}
export const regDiffWatcher={regDiff};
