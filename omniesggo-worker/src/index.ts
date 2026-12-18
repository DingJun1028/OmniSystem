import {OmniApiMatrix} from "./typebox_matrix";
import {openApi} from "./openapi_matrix";
import {badgeSvg} from "./esg_badge";
import {scoreIntel} from "./intel_radar";
import {cleanRecord,IntelSchema} from "./schema";
import {hashLock} from "./crypto";
import {NoCodeBackend,type Env} from "./nocodebackend";
import {BlueCc} from "./bluecc";
import {entropyScan} from "./entropy";
import {reportBlueprint} from "./report_generator";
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
 async scheduled(_e:unknown,_env:Env){/* intel cron: proposal-only, no external fetch without configured feeds */}
};
