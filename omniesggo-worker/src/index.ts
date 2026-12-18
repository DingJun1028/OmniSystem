import {OmniApiMatrix} from "./typebox_matrix";
import {openApi} from "./openapi_matrix";
import {badgeSvg} from "./esg_badge";
import {scoreIntel} from "./intel_radar";
import {fetchHotIntel} from "./intel_sources";
import {lookupCompany} from "./company_lookup";
import {runIntelCron} from "./intel_cron";
import {cleanRecord,IntelSchema} from "./schema";
import {hashLock} from "./crypto";
import {NoCodeBackend,type Env} from "./nocodebackend";
import {BlueCc} from "./bluecc";
import {entropyScan} from "./entropy";
import {reportBlueprint} from "./report_generator";
import {FIVE_T_CANON,FOUR_CAN_ONE_CANNOT,fiveTCheck} from "./five_t_canon";
import {griReport,type GriRecord} from "./gri_engine";
import {verifySsotChain,type SsotRecord} from "./supabase_ssot";
import {auditCapsule,verifyCapsule,type AuditCapsule} from "./audit_capsule";
import {reconcile,type SyncRecord} from "./sync_engine";
import {Value} from "@sinclair/typebox/value";
const cors={"access-control-allow-origin":"*","access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"content-type,authorization"};
const json=(b:unknown,s=200)=>new Response(JSON.stringify(b),{status:s,headers:{"content-type":"application/json",...cors}});
export default{
 async fetch(req:Request,env:Env):Promise<Response>{
  const u=new URL(req.url);
  try{
   if(req.method==="OPTIONS") return new Response(null,{headers:cors});
   if(u.pathname==="/health") return json({status:"ok"});
   if(u.pathname==="/api/sync/matrix") return json({count:OmniApiMatrix.length,matrix:OmniApiMatrix});
   if(u.pathname==="/api/openapi.json") return json(openApi());
   if(u.pathname==="/api/badge.svg") return new Response(badgeSvg(Number(u.searchParams.get("score")??0),u.searchParams.get("root")??""),{headers:{"content-type":"image/svg+xml",...cors}});
   if(u.pathname==="/api/report/blueprint") return json(reportBlueprint());
   if(u.pathname==="/api/5t/canon") return json({canon:FIVE_T_CANON,four_can_one_cannot:FOUR_CAN_ONE_CANNOT});
   if(u.pathname==="/api/5t/check"&&req.method==="POST") return json(fiveTCheck(await req.json()));
   if(u.pathname==="/api/report/gri"&&req.method==="POST"){
     const b=await req.json() as {records?:GriRecord[]}; return json(griReport(b.records??[]));}
   if(u.pathname==="/api/ssot/verify"&&req.method==="POST"){
     const b=await req.json() as {records?:SsotRecord[]}; return json(await verifySsotChain(b.records??[]));}
   if(u.pathname==="/api/audit/capsule"&&req.method==="POST"){
     const b=await req.json() as {records?:SsotRecord[]}; return json(await auditCapsule(b.records??[]),201);}
   if(u.pathname==="/api/audit/capsule/verify"&&req.method==="POST"){
     return json(await verifyCapsule(await req.json() as AuditCapsule));}
   if(u.pathname==="/api/sync/merge"&&req.method==="POST"){
     const b=await req.json() as {local?:SyncRecord[];remote?:SyncRecord[]};
     return json(await reconcile(b.local??[],b.remote??[]));}
   // API-INT-23 子端點：自動抓取熱門 ESG 新聞/法規（公開 RSS，live/mock 明標）
   if(u.pathname==="/api/intel/hot"&&req.method==="GET")
     return json(await fetchHotIntel(env,{category:u.searchParams.get("category")??undefined,
      limit:Number(u.searchParams.get("limit")??20)}));
   // API-INT-23 子端點：公司名稱/官方網址 → 公司資料、過往事件、重要活動
   if(u.pathname==="/api/intel/company"&&(req.method==="GET"||req.method==="POST")){
     const q=u.searchParams.get("q")??(req.method==="POST"?((await req.json()) as {q?:string}).q??"":"");
     if(!q.trim())return json({error:"q required: 公司名稱或官方網址"},400);
     return json(await lookupCompany(q));}
   if(u.pathname==="/api/intel/scan"&&req.method==="POST"){
     const body=await req.json(); if(!Value.Check(IntelSchema,body)) return json({error:"invalid intel"},400);
     const item=(body as {item:Parameters<typeof scoreIntel>[0]&{title:string}}).item;
     const scored=scoreIntel(item);
     const rec=await hashLock({id:"intel-"+Date.now(),kind:"intel",title:item.title,payload:{...item,...scored},created_at:new Date().toISOString()});
     const saved=await new NoCodeBackend(env).upsert(rec);
     const card=await new BlueCc(env).pushCard(scored.risk==="HIGH"?"CORE":"ROOT",item.title);
     return json({record:rec,saved,card},201);}
   if(u.pathname==="/api/core/records"&&req.method==="POST"){
     const rec=await hashLock(cleanRecord(await req.json()));
     return json({record:rec,saved:await new NoCodeBackend(env).upsert(rec)},201);}
   if(u.pathname==="/api/entropy/run"&&req.method==="POST"){
     const body=await req.json() as {records?:Record<string,unknown>[]};
     return json(await entropyScan(body.records??[]));}
   return json({error:"not found",path:u.pathname},404);
  }catch(e){return json({error:e instanceof Error?e.message:String(e)},500);}
 },
 async scheduled(_e:unknown,env:Env){
  // 每 6 小時自動抓熱門 ESG 新聞/法規；HIGH 派 CORE 看板（無金鑰時 mock，不外送）
  const r=await runIntelCron(env);
  for(const i of r.high.slice(0,10))await new BlueCc(env).pushCard("CORE",i.title);
 }
};
