// 欄位遮蔽：遞迴遮蔽疑似密鑰/PII 欄位，匯出與膠囊共用。
const SECRET=/key|token|secret|password|credential|authorization/i;
const PII=/^(id_number|passport|phone|mobile|email|address)$/i;
export function redactDeep(v:unknown):unknown{
 if(Array.isArray(v))return v.map(redactDeep);
 if(v&&typeof v==="object")return Object.fromEntries(Object.entries(v as Record<string,unknown>)
  .map(([k,val])=>[k,SECRET.test(k)||PII.test(k)?"[redacted]":redactDeep(val)]));
 return v;}
export const redact=(o:Record<string,unknown>)=>redactDeep(o) as Record<string,unknown>;
export const fieldRedactor={redact,redactDeep};
