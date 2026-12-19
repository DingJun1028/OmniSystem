// Omniesggo 萬能永續系統 Worker：24 組 OmniApiMatrix 全路由 + P0/商情子端點。
// 邊界：無真金鑰時全 mock 不外送；部署/production migration/寄送逐項核准。
import {OmniApiMatrix} from "./typebox_matrix";
import {openApi} from "./openapi_matrix";
import {badgeSvg} from "./esg_badge";
import {scoreIntel} from "./intel_radar";
import {fetchHotIntel} from "./intel_sources";
import {lookupCompany} from "./company_lookup";
import {runIntelCron} from "./intel_cron";
import {cleanRecord,IntelSchema,type OmniRecord} from "./schema";
import {hashLock} from "./crypto";
import {NoCodeBackend,type Env} from "./nocodebackend";
import {BlueCc,BLUECC_LISTS} from "./bluecc";
import {routeToBoard} from "./bluecc_automation";
import {entropyScan} from "./entropy";
import {tuneEntropyThreshold} from "./entropy_tuner";
import {reportBlueprint,reportDraft} from "./report_generator";
import {FIVE_T_CANON,FOUR_CAN_ONE_CANNOT,fiveTCheck} from "./five_t_canon";
import {griReport,type GriRecord} from "./gri_engine";
import {reportTrial30k,reportTrialFirstChapter,reportTrialSecondChapter,reportTrialChapter,reportTrialAllChapters} from "./report_trial_30k";
import {reportExemplarLayout} from "./exemplar_layout";
import {verifySsotChain,type SsotRecord} from "./supabase_ssot";
import {auditCapsule,verifyCapsule,type AuditCapsule} from "./audit_capsule";
import {reconcile,type SyncRecord} from "./sync_engine";
import {ocrExtract} from "./ocr";
import {iotIngest} from "./iot_gateway";
import {skillbookSearch} from "./skillbook";
import {lineageMermaid} from "./lineage_mermaid";
import {graphExport} from "./graph_export";
import {greenwashingCheck} from "./greenwashing_shield";
import {multisigFreeze} from "./multisig_freeze";
import {redactDeep} from "./field_redactor";
import {factorTimeMachine} from "./factor_time_machine";
import {regDiff} from "./reg_diff_watcher";
import {coldStartCheck} from "./cold_start_wizard";
import {shufflekitExport} from "./shufflekit_export";
import {supplierNudge} from "./supplier_nudge";
import {quarterlyPulse} from "./quarterly_pulse";
import {roiScenarios} from "./roi_deck_battle";
import {Value} from "@sinclair/typebox/value";
const cors={"access-control-allow-origin":"*","access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"content-type,authorization"};
const json=(b:unknown,s=200)=>new Response(JSON.stringify(b),{status:s,headers:{"content-type":"application/json",...cors}});
// mock 記憶店（Worker 實例生命週期內；live SSOT 待裁決/核准後接 Supabase）
const store=new Map<string,OmniRecord>();
let oidcLast=0; // OIDC 試點限流：同 isolate 60 秒最多 1 次，429 硬停不重試
async function body(req:Request):Promise<any>{try{return await req.json();}catch{return{};}}
export default{
 async fetch(req:Request,env:Env):Promise<Response>{
  const u=new URL(req.url);const p=u.pathname;const m=req.method;
  try{
   if(m==="OPTIONS")return new Response(null,{headers:cors});
   if(p==="/health")return json({status:"ok",system:"Omniesggo 萬能永續系統",version:"1.0.0",
    mode:env.NOCODEBACKEND_API_KEY?"live-capable":"mock",matrix:OmniApiMatrix.length,records:store.size});
   if(p==="/api/oidc/gcp-check"&&m==="GET"){
     if(!env.GCP_OIDC)return json({error:"GCP_OIDC binding not configured",mode:"not-deployed"},503);
     const now=Date.now(); if(now-oidcLast<60000)return json({error:"rate-limited: 60s cooldown, stop",mode:"stopped"},429);
     oidcLast=now;
     const r=await env.GCP_OIDC.fetch("https://cloudresourcemanager.googleapis.com/v1/projects/esg-sunshine");
     if(r.status===429)return json({error:"upstream 429: hard stop, no retry",status:429},429);
     const d:any=await r.json().catch(()=>({}));
     return json({status:r.status,ok:r.ok,projectId:d.projectId??null,name:d.name??null,billing:"free-read-only, no new resources"},r.ok?200:502);}
   if(p==="/api/sync/matrix")return json({count:OmniApiMatrix.length,matrix:OmniApiMatrix});
   if(p==="/api/openapi.json")return json(openApi());
   if(p==="/api/badge.svg")return new Response(badgeSvg(Number(u.searchParams.get("score")??0),u.searchParams.get("root")??""),
    {headers:{"content-type":"image/svg+xml",...cors}});
   if(p==="/api/5t/canon")return json({canon:FIVE_T_CANON,four_can_one_cannot:FOUR_CAN_ONE_CANNOT});
   if(p==="/api/5t/check"&&m==="POST")return json(fiveTCheck(await body(req)));
   if(p==="/api/report/blueprint")return json(m==="POST"?reportDraft((await body(req)).records??[]):reportBlueprint());
   if(p==="/api/report/gri"&&m==="POST")return json(griReport((await body(req)).records??[] as GriRecord[]));
   if(p==="/api/report/trial")return json(reportTrial30k(m==="POST"?(await body(req)).records??[]:[]));
   if(p==="/api/report/trial/first-chapter")return json(reportTrialFirstChapter(m==="POST"?(await body(req)).records??[]:[]));
   if(p==="/api/report/trial/second-chapter")return json(reportTrialSecondChapter(m==="POST"?(await body(req)).records??[]:[]));
   if(p==="/api/report/trial/exemplar-layout")return json({...reportExemplarLayout(),deployment:"deployed_prototype",endpoint:"/api/report/trial/exemplar-layout"});
   if(p==="/api/report/trial/chapters")return json(reportTrialAllChapters(m==="POST"?(await body(req)).records??[]:[]));
   const chm=p.match(/^\/api\/report\/trial\/chapter\/([1-8])$/);if(chm)return json(reportTrialChapter(Number(chm[1])-1,m==="POST"?(await body(req)).records??[]:[]));
   if(p==="/api/ssot/verify"&&m==="POST")return json(await verifySsotChain((await body(req)).records??[] as SsotRecord[]));
   if(p==="/api/audit/capsule"&&(m==="POST"||m==="GET")){
     const recs=m==="POST"?((await body(req)).records??[...store.values()]):[...store.values()];
     return json(await auditCapsule(recs),m==="POST"?201:200);}
   if(p==="/api/audit/capsule/verify"&&m==="POST")return json(await verifyCapsule(await body(req) as AuditCapsule));
   if(p==="/api/sync/merge"&&m==="POST"){const b=await body(req);
     return json(await reconcile(b.local??[],b.remote??[]));}
   if(p==="/api/core/records"&&m==="GET")return json({count:store.size,records:[...store.values()]});
   if(p==="/api/core/records"&&m==="POST"){
     const rec=await hashLock(cleanRecord(await body(req)));store.set(rec.id,rec as OmniRecord);
     return json({record:rec,saved:await new NoCodeBackend(env).upsert(rec as OmniRecord),
      board:routeToBoard({kind:rec.kind})},201);}
   if(p==="/api/peak/board")return json({lists:BLUECC_LISTS,
     counts:Object.fromEntries(BLUECC_LISTS.map(l=>[l,[...store.values()].filter(r=>routeToBoard({kind:r.kind}).list===l).length])),
     mode:new BlueCc(env).live?"live":"mock",note:"Blue 欄位 ROOT/CORE/PEAK/ENTROPY"});
   if(p==="/api/peak/push"&&m==="POST"){const b=await body(req);
     const route=b.list?{list:b.list,reason:"指定欄位"}:routeToBoard(b);
     return json({...route,card:await new BlueCc(env).pushCard(route.list,String(b.title??"未命名"))},201);}
   if(p==="/api/entropy/run"){const b=m==="POST"?await body(req):{};
     return json(await entropyScan(b.records??[...store.values()],
      {stale_days:Number(env.STALE_DAYS_THRESHOLD??30),threshold:b.threshold}));}
   if(p==="/api/entropy/tune"&&m==="POST"){const b=await body(req);
     return json(tuneEntropyThreshold(b.history??[],b.current??30));}
   if(p==="/api/ocr"){const b=m==="POST"?await body(req):{};
     return json(ocrExtract(String(b.text??u.searchParams.get("text")??"")));}
   if(p==="/api/iot"&&m==="POST")return json(iotIngest(await body(req)),201);
   if(p==="/api/skillbook")return json(skillbookSearch(u.searchParams.get("q")??""));
   if(p==="/api/lineage"&&m==="POST"){const b=await body(req);const recs=b.records??[...store.values()];
     return json({...lineageMermaid(recs),graph:graphExport(recs)});}
   if(p==="/api/greenwashing/check"){const b=m==="POST"?await body(req):{};
     return json(greenwashingCheck(String(b.text??u.searchParams.get("text")??""),b.evidence));}
   if(p==="/api/multisig/freeze"&&m==="POST")return json(await multisigFreeze(await body(req)));
   if(p==="/api/redact"){const b=m==="POST"?await body(req):{note:"POST JSON 進行遮蔽"};
     return json({redacted:redactDeep(b)});}
   if(p==="/api/factor/time-machine"&&m==="POST")return json(factorTimeMachine(await body(req)));
   if(p==="/api/reg/diff"){const b=m==="POST"?await body(req):{};
     return json(regDiff(b.before??[],b.after??[]));}
   if(p==="/api/cold-start")return json(coldStartCheck(env));
   if(p==="/api/export/shufflekit"){const fmt=u.searchParams.get("format")==="csv"?"csv":"json";
     const out=shufflekitExport([...store.values()] as unknown as Record<string,unknown>[],fmt);
     return fmt==="csv"?new Response(out.content,{headers:{"content-type":"text/csv",...cors}}):json(out);}
   if(p==="/api/supplier/nudge"&&m==="POST")return json(supplierNudge(await body(req)));
   if(p==="/api/quarterly/pulse"){const b=m==="POST"?await body(req):{};
     return json(quarterlyPulse(b.records??[...store.values()]));}
   if(p==="/api/roi/scenarios"&&m==="POST")return json(roiScenarios(await body(req)));
   if(p==="/api/intel/hot"&&m==="GET")return json(await fetchHotIntel(env,
     {category:u.searchParams.get("category")??undefined,limit:Number(u.searchParams.get("limit")??20)}));
   if(p==="/api/intel/company"&&(m==="GET"||m==="POST")){
     const q=u.searchParams.get("q")??(m==="POST"?(await body(req)).q??"":"");
     if(!String(q).trim())return json({error:"q required: 公司名稱或官方網址"},400);
     return json(await lookupCompany(String(q)));}
   if(p==="/api/intel/scan"&&m==="POST"){
     const b=await body(req);if(!Value.Check(IntelSchema,b))return json({error:"invalid intel"},400);
     const item=b.item;const scored=scoreIntel(item);
     const rec=await hashLock({id:"intel-"+Date.now(),kind:"intel",title:item.title,
      payload:{...item,...scored},created_at:new Date().toISOString()});
     store.set(rec.id,rec as OmniRecord);
     const saved=await new NoCodeBackend(env).upsert(rec as OmniRecord);
     const route=routeToBoard({risk:scored.risk,kind:item.category==="REGULATION"?"regulation":"intel"});
     const card=await new BlueCc(env).pushCard(route.list,item.title);
     return json({record:rec,saved,route,card},201);}
   return json({error:"not found",path:p,matrix:"GET /api/sync/matrix"},404);
  }catch(e){return json({error:e instanceof Error?e.message:String(e)},500);}
 },
 async scheduled(_e:unknown,env:Env){
  const r=await runIntelCron(env);
  // Cron 推卡預設停用（DingJun 2026-12-18 裁決）：僅 BLUECC_CRON_PUSH="on" 明示啟用才自動建卡
  if(env.BLUECC_CRON_PUSH!=="on")return;
  for(const i of r.high.slice(0,10))await new BlueCc(env).pushCard("CORE",i.title);
 }
};
