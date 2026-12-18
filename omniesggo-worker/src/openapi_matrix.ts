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
 return{openapi:"3.1.0",info:{title:"Omniesggo Worker",version:"0.2.0"},paths};}
