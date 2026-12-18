// 血緣圖匯出：紀錄 id/parent/evidence 轉 nodes+edges JSON，供前端繪圖。
export interface GraphRecord{id:string;kind?:string;title?:string;parent_id?:string;payload?:Record<string,unknown>}
export function graphExport(records:GraphRecord[]){
 const ids=new Set(records.map(r=>r.id));const edges:{from:string;to:string;rel:string}[]=[];
 for(const r of records){const p=r.parent_id??(r.payload?.parent_id as string|undefined);
  if(p&&ids.has(p))edges.push({from:p,to:r.id,rel:"parent"});
  const ev=r.payload?.evidence;if(typeof ev==="string"&&ids.has(ev))edges.push({from:ev,to:r.id,rel:"evidence"});}
 return{nodes:records.map(r=>({id:r.id,kind:r.kind??"record",label:r.title??r.id})),edges,
  orphan:records.filter(r=>!edges.some(e=>e.to===r.id)).map(r=>r.id)};}
