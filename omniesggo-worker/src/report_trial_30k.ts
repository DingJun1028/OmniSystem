// 3 萬字試產骨架（DingJun 裁決 2026-12-18：先 3 萬字試產再擴至 28 萬）。
// 僅配額/大綱/佐證需求/驗收骨架，produced_words=0，非已產出全文，不捏造企業數據。
import {GRI_DISCLOSURES,griReport,type GriRecord} from "./gri_engine";
export const TRIAL_QUOTA_WORDS=30000;
// 最大餘數法：依 GRI 權重分配，配額加總精確 = 30000
function allocate(total:number,weights:readonly number[]):number[]{
 const sum=weights.reduce((a,b)=>a+b,0);
 const raw=weights.map(w=>total*w/sum);
 const base=raw.map(Math.floor);
 let rest=total-base.reduce((a,b)=>a+b,0);
 const order=raw.map((r,i)=>({i,frac:r-base[i]})).sort((a,b)=>b.frac-a.frac);
 for(const o of order){if(rest<=0)break;base[o.i]++;rest--;}
 return base;
}
export function reportTrial30k(records:GriRecord[]=[]){
 const quotas=allocate(TRIAL_QUOTA_WORDS,GRI_DISCLOSURES.map(d=>d.weight));
 const gri=griReport(records);
 const sections=GRI_DISCLOSURES.map((d,i)=>({
  code:d.code,title:d.title,chapter:d.chapter,quota_words:quotas[i],
  outline:["現況與政策","管理作法","績效指標（待佐證填入）","目標與展望"],
  evidence_needed:d.action,
  generation:"以佐證紀錄為唯一來源生成，缺佐證處明標「待補」，禁止捏造數據",
  acceptance:"字數達配額±10%、每項數據附來源、5T 檢核通過、漂綠檢核無高風險",
 }));
 return{status:"skeleton",quota_words:TRIAL_QUOTA_WORDS,produced_words:0,
  note:"3 萬字試產骨架，非已產出；驗收後再擴至 28 萬字藍圖",
  sections,quota_total:sections.reduce((a,s)=>a+s.quota_words,0),
  gri_readiness:gri.readiness,gri_coverage:gri.coverage,priority_gaps:gri.priority_gaps,
  pipeline:["佐證入帳（SSOT hash chain）","GRI 缺口補齊","逐節生成草稿","5T+漂綠檢核","人工複核定版"]};
}
