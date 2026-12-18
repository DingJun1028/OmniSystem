// Skillbook：系統技能目錄與搜尋（對應模組/端點/核准邊界）。
export const SKILLS=[
 {id:"intel-radar",name:"商情偵測",endpoint:"/api/intel/hot",approval:"read"},
 {id:"company-lookup",name:"公司查詢",endpoint:"/api/intel/company",approval:"read"},
 {id:"five-t",name:"5T 正典檢核",endpoint:"/api/5t/check",approval:"read"},
 {id:"gri",name:"GRI 報告書引擎",endpoint:"/api/report/gri",approval:"read"},
 {id:"entropy",name:"熵減掃描",endpoint:"/api/entropy/run",approval:"read"},
 {id:"audit-capsule",name:"稽核膠囊",endpoint:"/api/audit/capsule",approval:"read"},
 {id:"board-dispatch",name:"Blue 看板派工",endpoint:"/api/peak/push",approval:"per-item-write"},
 {id:"supplier-nudge",name:"供應商催辦提案",endpoint:"/api/supplier/nudge",approval:"proposal-only"}] as const;
export function skillbookSearch(q=""){const s=q.trim().toLowerCase();
 return{skills:SKILLS.filter(x=>!s||x.id.includes(s)||x.name.includes(q)),count:SKILLS.length};}
export const skillbook={skills:SKILLS,skillbookSearch};
