// 建置完成驗收：24 矩陣路由全通 + stub 模組實作 + 前端資產存在。
import worker from "../src/index";
import {OmniApiMatrix} from "../src/typebox_matrix";
import {routeToBoard} from "../src/bluecc_automation";
import {ocrExtract} from "../src/ocr";
import {greenwashingCheck} from "../src/greenwashing_shield";
import {factorTimeMachine} from "../src/factor_time_machine";
import {regDiff} from "../src/reg_diff_watcher";
import {roiScenarios} from "../src/roi_deck_battle";
let n=0;const ok=(c:unknown,m:string)=>{if(!c)throw new Error(m);n++;};
const env={INTEL_MODE:"mock"} as any;
const call=async(path:string,method="GET",body?:unknown)=>{
 const r=await worker.fetch(new Request("http://x"+path,{method,
  headers:{"content-type":"application/json"},body:body&&method!=="GET"?JSON.stringify(body):undefined}),env);
 return{status:r.status,json:await r.json().catch(()=>null) as any};};
// 模組
ok(routeToBoard({entropy_score:99}).list==="ENTROPY","entropy route");
ok(routeToBoard({risk:"HIGH"}).list==="CORE","high route");
ok(ocrExtract("2026-12-18 NT$ 12,000 3400 kWh").kwh===3400,"ocr kwh");
ok(greenwashingCheck("我們已達成零碳").flagged,"shield flag");
ok(!greenwashingCheck("零碳，附 ISO 14064 查驗佐證").flagged,"shield evidence");
ok(factorTimeMachine({points:[{year:2024,factor:0.5},{year:2026,factor:0.4}],year:2025,activity:100}).emission===45,"factor interp");
ok(regDiff([{id:"a",title:"A"}], [{id:"b",title:"B"}]).summary==="+1 -1 ~0","reg diff");
ok(roiScenarios({investment:100,annual_saving:50}).scenarios[1].payback_years===2,"roi payback");
// 先建一筆紀錄供匯出/看板/脈搏
const created=await call("/api/core/records","POST",{id:"r1",kind:"report",title:"佐證一",
 payload:{evidence:"doc-1",api_key:"should-redact"},created_at:"2026-12-18T00:00:00Z"});
ok(created.status===201&&created.json.record.hash_lock,"record create");
// 24 矩陣全路由
const bodies:Record<string,unknown>={
 "/api/sync/merge":{local:[],remote:[]},"/api/core/records":{id:"r2",kind:"intel",title:"二",payload:{},created_at:"2026-12-18T00:00:00Z"},
 "/api/peak/push":{title:"卡",risk:"HIGH"},"/api/entropy/tune":{history:[10,20,40]},
 "/api/iot":{device_id:"d1",metric:"kwh",value:12},"/api/report/blueprint":{records:[]},
 "/api/lineage":{records:[{id:"a",title:"A"},{id:"b",title:"B",parent_id:"a"}]},
 "/api/multisig/freeze":{subject:"s",approvals:["a","b"]},
 "/api/factor/time-machine":{points:[{year:2026,factor:0.5}],year:2026,activity:10},
 "/api/reg/diff":{before:[],after:[{id:"x",title:"X"}]},
 "/api/supplier/nudge":{supplier:"S",missing:["盤查表"]},
 "/api/intel/scan":{item:{source_name:"t",source_url:"https://example.com",category:"REGULATION",
  title:"CBAM",summary:"強制碳申報",published_at:"2026-12-18T00:00:00Z",related_standards:["CBAM"]}}};
for(const e of OmniApiMatrix){
 const r=await call(e.path,e.method,bodies[e.path]);
 ok(r.status<400,`${e.code} ${e.method} ${e.path} -> ${r.status}`);}
ok(OmniApiMatrix.length===24,"matrix 24");
// 額外端點與遮蔽
const exp=await call("/api/export/shufflekit?format=json");
ok(!JSON.stringify(exp.json).includes("should-redact"),"export redacted");
const cold=await call("/api/cold-start");ok(cold.json.mode==="mock","cold mock");
const roi=await call("/api/roi/scenarios","POST",{investment:100,annual_saving:50});
ok(roi.json.scenarios.length===3,"roi endpoint");
console.log(`complete PASS ${n} assertions`);
