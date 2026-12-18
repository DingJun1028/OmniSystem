// P0：GRI 報告引擎——揭露覆蓋、佐證品質、重大性、章節配額與缺口行動；28萬字為配額藍圖，非已產出。
import {fiveTCheck,type FiveTInput} from "./five_t_canon";
export const GRI_DISCLOSURES=[
 {code:"GRI 2",title:"一般揭露",chapter:"治理",weight:14,action:"補組織概況、治理結構與政策承諾佐證"},
 {code:"GRI 3",title:"重大主題",chapter:"策略",weight:16,action:"補重大性評估流程與利害關係人議合紀錄"},
 {code:"GRI 201",title:"經濟績效",chapter:"指標與目標",weight:10,action:"補財務績效與氣候財務影響數據"},
 {code:"GRI 302",title:"能源",chapter:"指標與目標",weight:12,action:"補能源耗用盤查表與節能措施"},
 {code:"GRI 305",title:"排放",chapter:"指標與目標",weight:18,action:"補溫室氣體盤查（範疇一/二）與減量目標"},
 {code:"GRI 403",title:"職業安全衛生",chapter:"風險管理",weight:12,action:"補職安管理系統與事故統計"},
 {code:"GRI 404",title:"訓練與教育",chapter:"指標與目標",weight:8,action:"補訓練時數與職涯發展紀錄"},
 {code:"GRI 418",title:"客戶隱私",chapter:"風險管理",weight:10,action:"補隱私政策、申訴與資料外洩紀錄"},
] as const;
export interface GriRecord extends FiveTInput{kind:string;title:string;gri_code?:string}
export function griReport(records:GriRecord[]){
 const totalWeight=GRI_DISCLOSURES.reduce((a,d)=>a+d.weight,0);
 const sections=GRI_DISCLOSURES.map(d=>{
  const rows=records.filter(r=>r.gri_code===d.code);
  const scores=rows.map(r=>fiveTCheck(r).score);
  const avg=scores.length?scores.reduce((a,b)=>a+b,0)/scores.length*20:0; // fiveT score 0-5 → %
  // readiness：有佐證 40 + 5T 品質 60；materiality：權重×(1-品質) 排序缺口優先序
  const readiness=Math.round((rows.length?40:0)+avg*0.6);
  return{code:d.code,title:d.title,chapter:d.chapter,records:rows.length,five_t:scores,
   five_t_avg:Math.round(avg),readiness,quota_words:Math.round(280000*d.weight/totalWeight),
   materiality_gap:Math.round(d.weight*(100-readiness)/100*10)/10,
   status:rows.length?(readiness>=80?"ready":"draft"):"missing_evidence",
   next_action:readiness>=80?"查驗前複核佐證鏈":d.action};
 });
 const covered=sections.filter(s=>s.records>0).length;
 const chapters=[...new Set(sections.map(s=>s.chapter))].map(ch=>{
  const ss=sections.filter(s=>s.chapter===ch);
  return{chapter:ch,quota_words:ss.reduce((a,s)=>a+s.quota_words,0),
   readiness:Math.round(ss.reduce((a,s)=>a+s.readiness,0)/ss.length)};});
 return{standard:"GRI",quota_words:280000,note:"配額藍圖，非已產出28萬字",
  coverage:`${covered}/${sections.length}`,
  readiness:Math.round(sections.reduce((a,s)=>a+s.readiness,0)/sections.length),
  unmapped_records:records.filter(r=>!GRI_DISCLOSURES.some(d=>d.code===r.gri_code)).length,
  chapters,sections,
  gaps:sections.filter(s=>s.status==="missing_evidence").map(s=>s.code),
  priority_gaps:[...sections].sort((a,b)=>b.materiality_gap-a.materiality_gap)
   .filter(s=>s.readiness<80).map(s=>({code:s.code,materiality_gap:s.materiality_gap,next_action:s.next_action}))};
}
