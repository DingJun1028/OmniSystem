// 楷模對照版型萃取（2026-12-18）：台灣前10＋美國前5+2（Apple/NVIDIA 指定增列）共17家。
// 僅萃取版型/結構/欄位設計，layout_only=true、data_transfer=false：
// 楷模企業之數值、目標、年份、排名、占比一律不得移入試產；所有槽位維持，待試產企業佐證入帳。
export const EXEMPLAR_LAYOUT_GUARDRAIL="僅版型對照：不得移入楷模企業數值/目標/年份/排名/占比；槽位以試產企業佐證填入，缺佐證維持待補";
export interface ExemplarPattern{exemplar:string;region:"TW"|"US";pattern:string;slots:string[];guardrail:string}
const PENDING_OPEN="\u3010\u5f85\u88dc\uff1a";
const p=(exemplar:string,region:"TW"|"US",pattern:string,slots:string[]):ExemplarPattern=>({exemplar,region,pattern,slots:slots.map(x=>PENDING_OPEN+x+"\u3011"),guardrail:EXEMPLAR_LAYOUT_GUARDRAIL});
// 依試產8章索引對照（章序同 report_trial_30k：一般揭露/重大主題/經濟/能源/排放/職安/訓練/隱私）
export const EXEMPLAR_LAYOUTS:readonly (readonly ExemplarPattern[])[]=[
[// 第1章 一般揭露
p("Nasdaq","US","治理—風險—法規三欄對照表：每項治理機制並列對應風險與法規依據",["治理機制","對應風險","法規依據"]),
p("國泰金控","TW","主軸導覽頁：章首以主軸卡片串連全書章節與對應揭露",["主軸名稱","主軸目標","對應章節"]),
p("台積公司","TW","決策制度化流程圖：議題由專責單位、委員會至最高治理單位之審議路徑",["專責單位","委員會","核定紀錄"])],
[// 第2章 重大主題
p("Dow","US","雙重重大性矩陣＋目標儀表板：衝擊重大性與財務重大性雙軸定位，目標以儀表板總覽",["主題定位","評估方法","目標與進度"]),
p("HP Inc.","US","支柱覆蓋缺口檢核表：逐支柱標示揭露狀態與缺口，作完整度自檢",["支柱","揭露狀態","缺口與補齊計畫"]),
p("信義房屋","TW","利害關係人溝通表：對象、關切議題、溝通方式與回應逐列對照",["利害關係人","關切議題","回應與追蹤"])],
[// 第3章 經濟績效
p("台達電子","TW","脫鉤雙軸趨勢圖版型：營運成長指標與排放指標同圖對照，敘事與數據分離",["成長指標","排放指標","基準與期間"]),
p("玉山金控","TW","量化分配表版型：價值產生與分配對象逐列量化，附計算邊界註記",["價值項目","分配對象","計算邊界"]),
p("中鼎工程","TW","綠色專案量化卡：每專案一卡，列類型、量化效益欄位與佐證連結",["專案類型","量化效益","佐證連結"])],
[// 第4章 能源
p("台達電子","TW","目標進度條版型：基準、目標、現況三槽並列，進度以比例條呈現",["基準","目標","現況"]),
p("Apple","US","供應商清潔能源參與版型：參與範圍、能源來源組成與查證方式分欄揭露",["參與範圍","能源組成","查證方式"]),
p("元太科技","TW","產品節能效益換算卡：產品特性、比較基準與效益換算方法透明揭露",["產品特性","比較基準","換算方法"])],
[// 第5章 排放
p("Ecolab","US","雙主題量化儀表板：兩環境主題並列目標、現況與趨勢，口徑註記齊全",["主題指標","現況與趨勢","口徑註記"]),
p("Dow","US","價值鏈排放類別表：範疇三逐類別列鑑別結果、估算方法與數據品質",["類別鑑別","估算方法","數據品質"]),
p("Apple","US","供應鏈與回收占比堆疊圖版型：逐材質占比與供應商措施分開呈現",["材質占比","供應商措施","查證附錄"]),
p("NVIDIA","US","產品碳足跡摘要卡＋絕對量並列：強度指標必須與絕對排放同頁揭露，避免僅報強度",["產品足跡","強度指標","絕對排放"]),
p("日月光投控","TW","供應商低碳聯盟分級表：供應商分級、輔導措施與進展逐列追蹤",["供應商分級","輔導措施","進展追蹤"]),
p("聯發科技","TW","供應鏈延伸揭露版型：一級與二級供應商覆蓋範圍分層標示",["一級覆蓋","二級覆蓋","延伸方法"])],
[// 第6章 職業安全衛生
p("中華電信","TW","韌性風險情境表：情境、影響範圍、應變與復原措施逐列對照",["風險情境","影響範圍","應變措施"]),
p("Hilton","US","指標並列＋確信聲明版型：多框架指標對照表附確信範圍與意見欄位",["指標對照","確信範圍","確信意見"]),
p("HP Inc.","US","完整度覆蓋表：管理系統涵蓋對象與據點逐項標示，缺口明列",["涵蓋對象","涵蓋據點","缺口說明"])],
[// 第7章 訓練與教育
p("國泰金控","TW","培力課程地圖版型：依對象分層列課程路徑、時數槽與成效評估方式",["對象分層","課程路徑","成效評估"]),
p("聯發科技","TW","社會參與觸及量化版型：觸及範圍與受益對象量化欄位，附統計方法",["觸及範圍","受益對象","統計方法"]),
p("玉山金控","TW","諮詢服務流程版型：服務對象、流程步驟與成果追蹤分段揭露",["服務對象","流程步驟","成果追蹤"])],
[// 第8章 客戶隱私
p("Nasdaq","US","風險—法規—控制對照表：隱私風險逐項對應法規要求與控制措施",["隱私風險","法規要求","控制措施"]),
p("NVIDIA","US","可信科技治理章版型：原則、治理組織、風險評估與申訴管道分節",["治理原則","治理組織","申訴管道"]),
p("Hilton","US","申訴統計表版型：申訴類型、件數槽與處理結果逐列，附確信註記",["申訴類型","件數","處理結果"])],
] as const;
export const EXEMPLAR_NAMES=[...new Set(EXEMPLAR_LAYOUTS.flat().map(x=>x.exemplar))];
export function exemplarLayoutForChapter(idx:number){
const patterns=EXEMPLAR_LAYOUTS[idx];
if(!patterns)throw new Error("chapter index out of range 0-7");
return{layout_only:true,data_transfer:false,guardrail:EXEMPLAR_LAYOUT_GUARDRAIL,patterns};
}
export function reportExemplarLayout(){
const patterns=EXEMPLAR_LAYOUTS.flat();
// 防移數據檢核：版型文字與槽位不得含數字或百分比（楷模數值/年份/排名不得滲入）
const numeric=/[0-9%％]/;
const checks=[
{id:"chapters_8",ok:EXEMPLAR_LAYOUTS.length===8&&EXEMPLAR_LAYOUTS.every(c=>c.length>=3),detail:"8章皆有版型對照"},
{id:"exemplars_17",ok:EXEMPLAR_NAMES.length===17,detail:`楷模涵蓋=${EXEMPLAR_NAMES.length}家`},
{id:"layout_only",ok:patterns.every(x=>x.guardrail===EXEMPLAR_LAYOUT_GUARDRAIL),detail:"每版型附僅版型護欄"},
{id:"no_data_transfer",ok:patterns.every(x=>!numeric.test(x.pattern)&&x.slots.every(s=>!numeric.test(s)&&s.includes("【待補"))),detail:"版型文字無數值、槽位全待補"},
{id:"regions_both",ok:patterns.some(x=>x.region==="TW")&&patterns.some(x=>x.region==="US"),detail:"台灣與美國楷模皆入"}];
return{status:"exemplar_layout_skeleton",layout_only:true,data_transfer:false,
exemplar_count:EXEMPLAR_NAMES.length,exemplars:EXEMPLAR_NAMES,pattern_count:patterns.length,
note:"楷模僅作版型對照，數據不移入試產；槽位待試產企業佐證入帳",
chapters:EXEMPLAR_LAYOUTS.map((c,i)=>({chapter:i+1,patterns:c})),
checks,validation_pass:checks.every(c=>c.ok)};
}
