// 報告書引擎：28 萬字為配額藍圖（非已產出）；依紀錄產章節大綱與缺口。
import {griReport,type GriRecord} from "./gri_engine";
export const REPORT_QUOTA_WORDS=280000;
export const REPORT_CHAPTERS=["治理","策略","風險管理","指標與目標","附錄佐證"] as const;
export function reportBlueprint(){return{quota_words:REPORT_QUOTA_WORDS,
 chapters:[...REPORT_CHAPTERS],note:"藍圖配額，非已產出 28 萬字"};}
export function reportDraft(records:GriRecord[]=[]){
 const gri=griReport(records);
 return{quota_words:REPORT_QUOTA_WORDS,produced_words:0,note:"大綱與缺口，非 28 萬字全文",
  chapters:REPORT_CHAPTERS.map((c,i)=>({chapter:c,quota_words:Math.round(REPORT_QUOTA_WORDS/[5,4,4,3,10][i]),
   evidence_records:records.filter(r=>((r as any).payload?.chapter as string)===c).length})),
  gri_readiness:(gri as {readiness?:unknown}).readiness??null,gri};}
