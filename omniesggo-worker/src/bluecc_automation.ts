// Blue 看板自動派工規則（純函式）：依風險/熵分/種類決定欄位，不直接寫入。
export type BoardList="ROOT"|"CORE"|"PEAK"|"ENTROPY";
export function routeToBoard(i:{kind?:string;risk?:string;entropy_score?:number;title?:string}):{list:BoardList;reason:string}{
 if((i.entropy_score??0)>30)return{list:"ENTROPY",reason:"entropy>30 熵減待修復"};
 if(i.risk==="HIGH"||i.kind==="regulation")return{list:"CORE",reason:"高風險/法規派工"};
 if(i.kind==="report"||i.kind==="peak")return{list:"PEAK",reason:"報告書/成果"};
 return{list:"ROOT",reason:"佐證/根基歸檔"};}
export const blueccAutomation={lists:["ROOT","CORE","PEAK","ENTROPY"] as const,routeToBoard};
