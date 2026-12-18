// 3 萬字試產骨架（DingJun 裁決 2026-12-18：先 3 萬字試產再擴至 28 萬）。
// 僅配額/大綱/佐證需求/驗收骨架，produced_words=0，非已產出全文，不捏造企業數據。
import {GRI_DISCLOSURES,griReport,type GriRecord} from "./gri_engine";
import {exemplarLayoutForChapter} from "./exemplar_layout";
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
  exemplar_layout:exemplarLayoutForChapter(i),
 }));
 return{status:"skeleton",quota_words:TRIAL_QUOTA_WORDS,produced_words:0,
  note:"3 萬字試產骨架，非已產出；驗收後再擴至 28 萬字藍圖",deployment:"deployed_prototype",endpoint:"/api/report/trial",
  sections,quota_total:sections.reduce((a,s)=>a+s.quota_words,0),
  gri_readiness:gri.readiness,gri_coverage:gri.coverage,priority_gaps:gri.priority_gaps,
  pipeline:["佐證入帳（SSOT hash chain）","GRI 缺口補齊","逐節生成草稿","5T+漂綠檢核","人工複核定版"]};
}

// 首章產出骨架：GRI 2 一般揭露（治理章，試產配額 14% = 4,200 字）。
// 僅骨架佔位，企業事實一律【待補】，不捏造；驗收通過後才逐節以佐證生成。
export const FIRST_CHAPTER_SUBSECTIONS=[
 {code:"GRI 2-1~2-5",title:"組織概況",weight:20,evidence_needed:"組織名稱/型態/總部/營運據點/所有權登記佐證",
  prompts:["組織基本資料與報告邊界","報告期間與聯絡窗口"]},
 {code:"GRI 2-6~2-8",title:"活動、價值鏈與工作者",weight:20,evidence_needed:"主要活動/價值鏈圖/員工與非員工工作者統計",
  prompts:["活動與價值鏈上下游","工作者組成（待佐證填入）"]},
 {code:"GRI 2-9~2-21",title:"治理",weight:30,evidence_needed:"最高治理單位組成/提名/主席/利益衝突/薪酬政策紀錄",
  prompts:["治理結構與職責","永續治理監督與盡職調查","薪酬政策與流程"]},
 {code:"GRI 2-22~2-26",title:"策略、政策與實務",weight:20,evidence_needed:"永續發展策略聲明/政策承諾/申訴與諮詢機制文件",
  prompts:["策略聲明與政策承諾","申訴機制與法規遵循"]},
 {code:"GRI 2-27~2-30",title:"利害關係人議合",weight:10,evidence_needed:"利害關係人鑑別/議合紀錄/團體協約覆蓋資料",
  prompts:["議合對象與方式","議合結果回應"]},
] as const;
const countWords=(s:string)=>s.replace(/\s/g,"").length;
export function reportTrialFirstChapter(records:GriRecord[]=[]){
 const trial=reportTrial30k(records);
 const chapter=trial.sections[0]; // GRI 2
 const quotas=allocate(chapter.quota_words,FIRST_CHAPTER_SUBSECTIONS.map(s=>s.weight));
 const subsections=FIRST_CHAPTER_SUBSECTIONS.map((s,i)=>({
  code:s.code,title:s.title,quota_words:quotas[i],evidence_needed:s.evidence_needed,
  draft_skeleton:s.prompts.map(p=>`### ${p}\n【待補：以佐證紀錄填入，來源附連結；缺佐證不得生成事實敘述】`).join("\n\n"),
  acceptance:"字數達配額±10%、每項事實附來源、5T 檢核通過、漂綠檢核無高風險",
 }));
 const skeleton_words=subsections.reduce((a,s)=>a+countWords(s.draft_skeleton),0);
 const checks=[
  {id:"quota_sum",ok:subsections.reduce((a,s)=>a+s.quota_words,0)===chapter.quota_words,detail:`小節配額加總=${chapter.quota_words}`},
  {id:"trial_quota",ok:trial.quota_total===TRIAL_QUOTA_WORDS,detail:"試產總配額=30000"},
  {id:"placeholders_marked",ok:subsections.every(s=>s.draft_skeleton.includes("【待補")),detail:"每小節明標待補"},
  {id:"evidence_slots",ok:subsections.every(s=>!!s.evidence_needed),detail:"每小節佐證需求齊"},
  {id:"no_fabrication",ok:trial.produced_words===0,detail:"produced_words=0，骨架非已產出全文"},
 ];
 return{status:"first_chapter_skeleton",code:chapter.code,title:chapter.title,chapter:chapter.chapter,
  quota_words:chapter.quota_words,produced_words:0,skeleton_words,
  note:"首章骨架驗證用；佐證入帳後逐節生成，缺佐證處維持待補",deployment:"deployed_prototype",endpoint:"/api/report/trial/first-chapter",
  subsections,checks,validation_pass:checks.every(c=>c.ok),exemplar_layout:exemplarLayoutForChapter(0),
  gri_readiness:trial.gri_readiness,priority_gaps:trial.priority_gaps};
}

// 第二章產出骨架：GRI 3 重大主題（策略章，試產配額 16% = 4,800 字）。
// 僅骨架佔位，重大主題清單與評估結果一律，不捏造；端點已部署 prototype（2026-12-18 16:42 台北，DingJun 核准手動部署）。
export const SECOND_CHAPTER_SUBSECTIONS=[
{code:"GRI 3-1",title:"決定重大主題的流程",weight:35,evidence_needed:"重大性評估方法/衝擊鑑別紀錄/利害關係人與專家參與紀錄/門檻設定依據",
prompts:["衝擊鑑別與優先排序流程","利害關係人與專家參與方式","門檻與驗證機制"]},
{code:"GRI 3-2",title:"重大主題清單",weight:25,evidence_needed:"重大主題核定清單/與前一報告期差異說明/核定會議紀錄",
prompts:["重大主題清單（待佐證填入）","與前一報告期之變化"]},
{code:"GRI 3-3",title:"重大主題管理",weight:40,evidence_needed:"各重大主題衝擊說明/政策承諾/管理行動與績效追蹤紀錄/目標與指標",
prompts:["實際與潛在衝擊說明","政策承諾與管理行動","績效追蹤、目標與指標"]},
] as const;
export function reportTrialSecondChapter(records:GriRecord[]=[]){
const trial=reportTrial30k(records);
const chapter=trial.sections[1]; // GRI 3
const quotas=allocate(chapter.quota_words,SECOND_CHAPTER_SUBSECTIONS.map(s=>s.weight));
const subsections=SECOND_CHAPTER_SUBSECTIONS.map((s,i)=>({
code:s.code,title:s.title,quota_words:quotas[i],evidence_needed:s.evidence_needed,
draft_skeleton:s.prompts.map(p=>"### "+p+"\n\u3010\u5f85\u88dc\uff1a\u4ee5\u4f50\u8b49\u7d00\u9304\u586b\u5165\uff0c\u4f86\u6e90\u9644\u9023\u7d50\uff1b\u7f3a\u4f50\u8b49\u4e0d\u5f97\u751f\u6210\u4e8b\u5be6\u6545\u8ff0\u3011").join("\n\n"),
acceptance:"字數達配額±10%、每項事實附來源、5T 檢核通過、漂綠檢核無高風險",
}));
const skeleton_words=subsections.reduce((a,s)=>a+countWords(s.draft_skeleton),0);
const checks=[
{id:"quota_sum",ok:subsections.reduce((a,s)=>a+s.quota_words,0)===chapter.quota_words,detail:`小節配額加總=${chapter.quota_words}`},
{id:"trial_quota",ok:trial.quota_total===TRIAL_QUOTA_WORDS,detail:"試產總配額=30000"},
{id:"placeholders_marked",ok:subsections.every(s=>s.draft_skeleton.includes("【待補")),detail:"每小節明標待補"},
{id:"evidence_slots",ok:subsections.every(s=>!!s.evidence_needed),detail:"每小節佐證需求齊"},
{id:"no_fabrication",ok:trial.produced_words===0,detail:"produced_words=0，骨架非已產出全文"},
];
return{status:"second_chapter_skeleton",code:chapter.code,title:chapter.title,chapter:chapter.chapter,
quota_words:chapter.quota_words,produced_words:0,skeleton_words,
note:"第二章骨架驗證用；端點已部署 prototype，佐證入帳後逐節生成",
deployment:"deployed_prototype",endpoint:"/api/report/trial/second-chapter",
subsections,checks,validation_pass:checks.every(c=>c.ok),exemplar_layout:exemplarLayoutForChapter(1),
gri_readiness:trial.gri_readiness,priority_gaps:trial.priority_gaps};
}

// 其餘六章骨架（第3–8章）：同首二章規則，事實全【待補】、produced_words=0、端點已部署 prototype。
export const REMAINING_CHAPTERS=[
{index:2,subsections:[
 {code:"GRI 201-1",title:"直接經濟價值之產生與分配",weight:50,evidence_needed:"經查核財務報表/營收與分配明細/社區投資紀錄",prompts:["直接經濟價值產生","經濟價值分配與留存"]},
 {code:"GRI 201-2",title:"氣候變遷財務影響",weight:30,evidence_needed:"氣候風險與機會評估/財務影響量化或定性分析",prompts:["氣候風險與機會","財務影響與因應成本"]},
 {code:"GRI 201-3~201-4",title:"退休福利與政府補助",weight:20,evidence_needed:"確定給付義務資料/政府補助明細",prompts:["退休福利義務與提撥","政府財務補助"]}]},
{index:3,subsections:[
 {code:"GRI 302-1",title:"組織內能源消耗",weight:45,evidence_needed:"能源盤查表（燃料/電力/蒸汽）/換算係數來源",prompts:["能源消耗組成","再生與非再生能源占比"]},
 {code:"GRI 302-2~302-3",title:"組織外能源與能源強度",weight:25,evidence_needed:"價值鏈能源估算方法/強度分母（產量或營收）佐證",prompts:["組織外能源消耗","能源強度與趨勢"]},
 {code:"GRI 302-4~302-5",title:"能源減量",weight:30,evidence_needed:"節能專案清單/基準年與減量計算紀錄/產品能耗資料",prompts:["節能措施與減量成果","產品與服務能耗降低"]}]},
{index:4,subsections:[
 {code:"GRI 305-1~305-2",title:"範疇一與範疇二排放",weight:45,evidence_needed:"溫室氣體盤查報告（範疇一/二）/排放係數與GWP來源/查證聲明",prompts:["範疇一直接排放","範疇二能源間接排放（地點別/市場別）"]},
 {code:"GRI 305-3~305-4",title:"範疇三與排放強度",weight:25,evidence_needed:"範疇三類別鑑別與估算方法/強度分母佐證",prompts:["範疇三其他間接排放","溫室氣體排放強度"]},
 {code:"GRI 305-5~305-7",title:"減量與其他空氣排放",weight:30,evidence_needed:"減量專案與基準年紀錄/ODS、NOx、SOx監測資料",prompts:["溫室氣體減量成果與目標","臭氧層破壞物質與氮硫氧化物"]}]},
{index:5,subsections:[
 {code:"GRI 403-1~403-4",title:"職安管理系統與參與",weight:35,evidence_needed:"職安管理系統文件/涵蓋範圍/工作者參與與諮詢紀錄",prompts:["管理系統與涵蓋範圍","工作者參與、諮詢與溝通"]},
 {code:"GRI 403-5~403-8",title:"訓練、危害預防與健康服務",weight:25,evidence_needed:"職安訓練紀錄/危害鑑別與風險評估/職業健康服務資料",prompts:["危害鑑別、風險評估與事故調查","訓練、健康促進與預防"]},
 {code:"GRI 403-9~403-10",title:"職業傷害與職業病",weight:40,evidence_needed:"傷害與職業病統計（員工/非員工）/工時分母/改善措施紀錄",prompts:["職業傷害統計與分析","職業病統計與改善"]}]},
{index:6,subsections:[
 {code:"GRI 404-1",title:"每名員工訓練時數",weight:40,evidence_needed:"訓練時數統計（依性別/員工類別）/人數分母佐證",prompts:["平均訓練時數","訓練組成與覆蓋"]},
 {code:"GRI 404-2",title:"員工技能提升方案",weight:35,evidence_needed:"技能提升與轉職協助方案文件/參與人數紀錄",prompts:["技能提升方案","職涯轉換協助"]},
 {code:"GRI 404-3",title:"績效與職涯檢視",weight:25,evidence_needed:"定期績效檢視覆蓋統計（依性別/類別）",prompts:["績效檢視覆蓋率","檢視結果應用"]}]},
{index:7,subsections:[
 {code:"GRI 418-1",title:"隱私政策與治理",weight:35,evidence_needed:"隱私政策/個資管理組織與申訴管道文件",prompts:["隱私政策與治理架構","申訴管道與處理流程"]},
 {code:"GRI 418-1",title:"隱私申訴",weight:40,evidence_needed:"外部申訴與主管機關申訴件數紀錄",prompts:["申訴件數與類型","申訴處理結果"]},
 {code:"GRI 418-1",title:"資料外洩與改善",weight:25,evidence_needed:"資料外洩/遺失/竊盜事件紀錄與改善措施",prompts:["外洩事件揭露","矯正與預防措施"]}]},
] as const;
const ORDINAL=["first","second","third","fourth","fifth","sixth","seventh","eighth"];
export function reportTrialChapter(idx:number,records:GriRecord[]=[]){
 if(idx===0)return reportTrialFirstChapter(records);
 if(idx===1)return reportTrialSecondChapter(records);
 const def=REMAINING_CHAPTERS.find(c=>c.index===idx);
 if(!def)throw new Error("chapter index out of range 0-7");
 const trial=reportTrial30k(records);const chapter=trial.sections[idx];
 const quotas=allocate(chapter.quota_words,def.subsections.map(s=>s.weight));
 const subsections=def.subsections.map((s,i)=>({code:s.code,title:s.title,quota_words:quotas[i],evidence_needed:s.evidence_needed,
  draft_skeleton:s.prompts.map(p=>`### ${p}\n【待補：以佐證紀錄填入，來源附連結；缺佐證不得生成事實敘述】`).join("\n\n"),
  acceptance:"字數達配額±10%、每項事實附來源、5T 檢核通過、漂綠檢核無高風險"}));
 const skeleton_words=subsections.reduce((a,s)=>a+countWords(s.draft_skeleton),0);
 const checks=[
  {id:"quota_sum",ok:subsections.reduce((a,s)=>a+s.quota_words,0)===chapter.quota_words,detail:`小節配額加總=${chapter.quota_words}`},
  {id:"trial_quota",ok:trial.quota_total===TRIAL_QUOTA_WORDS,detail:"試產總配額=30000"},
  {id:"placeholders_marked",ok:subsections.every(s=>s.draft_skeleton.includes("【待補")),detail:"每小節明標待補"},
  {id:"evidence_slots",ok:subsections.every(s=>!!s.evidence_needed),detail:"每小節佐證需求齊"},
  {id:"no_fabrication",ok:trial.produced_words===0,detail:"produced_words=0，骨架非已產出全文"}];
 return{status:`${ORDINAL[idx]}_chapter_skeleton`,code:chapter.code,title:chapter.title,chapter:chapter.chapter,
  quota_words:chapter.quota_words,produced_words:0,skeleton_words,
  note:`第${idx+1}章骨架驗證用；端點已部署 prototype，佐證入帳後逐節生成`,
  deployment:"deployed_prototype",endpoint:`/api/report/trial/chapter/${idx+1}`,
  subsections,checks,validation_pass:checks.every(c=>c.ok),exemplar_layout:exemplarLayoutForChapter(idx),
  gri_readiness:trial.gri_readiness,priority_gaps:trial.priority_gaps};
}
export function reportTrialAllChapters(records:GriRecord[]=[]){
 const chapters=[0,1,2,3,4,5,6,7].map(i=>reportTrialChapter(i,records));
 const quota_total=chapters.reduce((a,c)=>a+c.quota_words,0);
 const checks=[
  {id:"chapters_8",ok:chapters.length===8,detail:"8 章齊"},
  {id:"quota_total_30000",ok:quota_total===TRIAL_QUOTA_WORDS,detail:`8章配額加總=${quota_total}`},
  {id:"all_validation_pass",ok:chapters.every(c=>c.validation_pass),detail:"每章驗收檢核全過"},
  {id:"produced_zero",ok:chapters.every(c=>c.produced_words===0),detail:"produced_words 全 0，骨架非全文"},
  {id:"subsections_marked",ok:chapters.every(c=>c.subsections.every(s=>s.draft_skeleton.includes("【待補"))),detail:"全小節明標待補"},
  {id:"exemplar_layout_only",ok:chapters.every(c=>c.exemplar_layout.layout_only&&!c.exemplar_layout.data_transfer&&c.exemplar_layout.patterns.length>=3),detail:"8章楷模版型對照齊、僅版型不移數據"}];
 return{status:"all_chapters_skeleton",quota_words:TRIAL_QUOTA_WORDS,quota_total,produced_words:0,
  skeleton_words:chapters.reduce((a,c)=>a+c.skeleton_words,0),
  note:"3萬字試產8章骨架補齊；佐證入帳後逐節生成，驗收後再擴28萬",
  deployment:"deployed_prototype",endpoint:"/api/report/trial/chapters",
  chapters:chapters.map(c=>({code:c.code,title:c.title,chapter:c.chapter,quota_words:c.quota_words,
   subsections:c.subsections.map(s=>({code:s.code,title:s.title,quota_words:s.quota_words,evidence_needed:s.evidence_needed})),
   skeleton_words:c.skeleton_words,validation_pass:c.validation_pass,exemplar_layout:c.exemplar_layout})),
  checks,validation_pass:checks.every(c=>c.ok)};
}
