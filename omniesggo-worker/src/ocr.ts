// OCR 文字後處理：不外送影像；接受已辨識文字（或前端貼上），萃取日期/金額/用電/碳排欄位。
export function ocrExtract(text:string){
 const num=(re:RegExp)=>{const m=text.match(re);return m?Number(m[1].replace(/,/g,"")):null;};
 const date=text.match(/(20\d{2})[-\/](\d{1,2})[-\/](\d{1,2})/);
 return{mode:"text-only-no-upload",chars:text.length,
  date:date?`${date[1]}-${date[2].padStart(2,"0")}-${date[3].padStart(2,"0")}`:null,
  amount_twd:num(/(?:NT\$|TWD|金額)[:：\s]*([\d,]+(?:\.\d+)?)/i),
  kwh:num(/([\d,]+(?:\.\d+)?)\s*kWh/i),
  co2e_kg:num(/([\d,]+(?:\.\d+)?)\s*(?:kg\s*CO2e|公斤碳)/i),
  lines:text.split(/\n+/).map(s=>s.trim()).filter(Boolean).slice(0,50),
  note:"影像 OCR 引擎未接雲端；此為文字萃取，欄位須人工核對"};}
export const ocr={mode:"text-only-no-upload",ocrExtract};
