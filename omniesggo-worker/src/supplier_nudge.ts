// 供應商催辦：只產提案文案，不寄送（寄送逐項核准）。
export function supplierNudge(i:{supplier:string;missing:string[];due?:string}){
 if(!i.supplier||!i.missing?.length)throw new Error("supplier/missing required");
 return{mode:"proposal-only",supplier:i.supplier,missing:i.missing,due:i.due??null,
  subject:`【ESG 佐證補齊】${i.supplier} 待補 ${i.missing.length} 項`,
  body:`您好，貴司尚缺以下佐證：${i.missing.join("、")}。${i.due?`請於 ${i.due} 前補齊。`:""}如已提供請忽略，並回覆佐證連結供查驗。`,
  note:"未寄送；寄送前逐項核准"};}
