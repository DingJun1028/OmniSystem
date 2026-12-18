// 季度脈搏：依 created_at 聚合紀錄數/種類/熵分趨勢。
export function quarterlyPulse(records:{created_at?:string;kind?:string;payload?:Record<string,unknown>}[]){
 const q=new Map<string,{quarter:string;count:number;kinds:Record<string,number>}>();
 for(const r of records){const d=new Date(r.created_at??"");if(Number.isNaN(d.getTime()))continue;
  const key=`${d.getUTCFullYear()}-Q${Math.floor(d.getUTCMonth()/3)+1}`;
  const e=q.get(key)??{quarter:key,count:0,kinds:{}};e.count++;
  const k=r.kind??"record";e.kinds[k]=(e.kinds[k]??0)+1;q.set(key,e);}
 const quarters=[...q.values()].sort((a,b)=>a.quarter.localeCompare(b.quarter));
 const trend=quarters.length>1?quarters[quarters.length-1].count-quarters[quarters.length-2].count:0;
 return{quarters,total:records.length,latest_trend:trend};}
