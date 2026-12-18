// ShuffleKit 匯出：紀錄轉 CSV/JSON（欄位遮蔽後），供匯入比對。
import {redactDeep} from "./field_redactor";
const cell=(v:unknown)=>`"${String(v??"").replace(/"/g,'""')}"`;
export function shufflekitExport(records:Record<string,unknown>[],format:"csv"|"json"="json"){
 const safe=redactDeep(records) as Record<string,unknown>[];
 if(format==="json")return{format,content:JSON.stringify(safe,null,2),count:safe.length};
 const cols=["id","kind","title","created_at","hash_lock"];
 return{format,count:safe.length,content:[cols.join(","),...safe.map(r=>cols.map(c=>cell(r[c])).join(","))].join("\n")};}
