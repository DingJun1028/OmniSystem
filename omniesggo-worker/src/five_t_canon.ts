// 5T 正典（DingJun 定版）：真善美信通；指南五詞僅作對照，不取代正典。
export const FIVE_T_CANON=[
 {key:"traceable",zh:"真",en:"Traceable",guide:"可溯源",check:"來源與證據鏈可回溯"},
 {key:"transparent",zh:"善",en:"Transparent",guide:"可透明",check:"揭露完整、無漂綠"},
 {key:"tangible",zh:"美",en:"Tangible",guide:"全量一致",check:"指標可量化、口徑一致"},
 {key:"trustworthy",zh:"信",en:"Trustworthy",guide:"不可篡改",check:"hash_lock+freeze，竄改可偵測"},
 {key:"trackable",zh:"通",en:"Trackable",guide:"可追蹤",check:"版本與狀態全程可追蹤"},
] as const;
// 4可1不可：可溯源/可追蹤/可透明/可驗證，1不可＝不可篡改
export const FOUR_CAN_ONE_CANNOT={can:["可溯源","可追蹤","可透明","可驗證"],cannot:"不可篡改"} as const;
export interface FiveTInput{source_url?:string;evidence?:unknown[];metrics?:Record<string,unknown>;hash_lock?:string;version?:number}
export function fiveTCheck(r:FiveTInput){
 const items=[
  {zh:"真",ok:!!r.source_url&&(r.evidence?.length??0)>0},
  {zh:"善",ok:!!r.source_url},
  {zh:"美",ok:!!r.metrics&&Object.keys(r.metrics).length>0},
  {zh:"信",ok:!!r.hash_lock},
  {zh:"通",ok:typeof r.version==="number"},
 ];
 return{canon:"真善美信通",items,score:items.filter(i=>i.ok).length,total:5,pass:items.every(i=>i.ok)};
}
