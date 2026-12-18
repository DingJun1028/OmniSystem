import {OmniApiMatrix} from "./typebox_matrix";
export function openApi(){const paths:Record<string,unknown>={};
 for(const e of OmniApiMatrix){(paths[e.path]??={}) as Record<string,unknown>;
  (paths[e.path] as Record<string,unknown>)[e.method.toLowerCase()]={operationId:e.code,responses:{"200":{description:"OK"}}}; }
 // API-INT-23 子端點（商情自動抓取與公司查詢）
 (paths["/api/intel/hot"]={get:{operationId:"API-INT-23-hot",summary:"自動抓取熱門 ESG 新聞/法規（公開 RSS）",
  parameters:[{name:"category",in:"query",schema:{type:"string",enum:["NEWS","REGULATION"]}},
   {name:"limit",in:"query",schema:{type:"integer",maximum:50}}],responses:{"200":{description:"OK"}}}});
 (paths["/api/intel/company"]={get:{operationId:"API-INT-23-company",summary:"公司名稱/官方網址查詢：公司資料、過往事件、重要活動",
  parameters:[{name:"q",in:"query",required:true,schema:{type:"string"}}],responses:{"200":{description:"OK"},"400":{description:"q required"}}}});
 for(const [path,op,sum] of [["/api/5t/canon","P0-5T-canon","5T 正典真善美信通"],
  ["/api/report/gri","P0-GRI","GRI 覆蓋/readiness/優先缺口"],["/api/ssot/verify","P0-SSOT-verify","SSOT hash chain 驗證"],
  ["/api/audit/capsule","P0-capsule","離線稽核膠囊匯出（遮蔽密鑰）"],["/api/sync/merge","P0-sync-reconcile","Merkle 雙向對帳 dry-run"]] as const)
  paths[path]={post:{operationId:op,summary:sum,responses:{"200":{description:"OK"}}}};
 for(const [path,op,sum] of [["/health","health","健康檢查"],["/api/badge.svg","badge","ESG 徽章"],
  ["/api/intel/scan","API-INT-23-scan","商情評分封裝"],["/api/roi/scenarios","roi","ROI 情境試算"],
  ["/api/audit/capsule/verify","capsule-verify","膠囊驗證"]] as const)
  paths[path]={get:{operationId:op,summary:sum,responses:{"200":{description:"OK"}}}};
 return{openapi:"3.1.0",info:{title:"Omniesggo Worker",version:"1.0.0"},paths};}
