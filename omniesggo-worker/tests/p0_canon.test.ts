import {FIVE_T_CANON,fiveTCheck} from "../src/five_t_canon";
import {MockSupabaseSsot,RLS_MIGRATION_DRAFT,verifySsotChain} from "../src/supabase_ssot";
import {griReport} from "../src/gri_engine";
let n=0;const ok=(c:boolean)=>{if(!c)throw new Error("assert "+n);n++;};
ok(FIVE_T_CANON.map(x=>x.zh).join("")==="真善美信通");
ok(fiveTCheck({source_url:"https://x",evidence:[1],metrics:{co2:1},hash_lock:"h",version:1}).pass);
ok(fiveTCheck({}).score===0);
const ssot=new MockSupabaseSsot();
await ssot.insert({id:"1",kind:"evidence",title:"t",payload:{},version:1,created_at:"2026-12-18"});
ok((await ssot.list("evidence")).length===1&&ssot.mode==="mock");
ok(RLS_MIGRATION_DRAFT.includes("enable row level security")&&RLS_MIGRATION_DRAFT.includes("DRAFT ONLY"));
const g=griReport([{kind:"evidence",title:"碳盤查",gri_code:"GRI 305",source_url:"https://x",evidence:[1],metrics:{t:1},hash_lock:"h",version:1}]);
ok(g.coverage==="1/8"&&g.gaps.includes("GRI 2")&&g.quota_words===280000);
// SSOT 深化：hash chain、冪等、append-only 拒覆寫、竄改偵測
const a=await ssot.insert({id:"2",kind:"evidence",title:"u",payload:{x:1},version:1,created_at:"2026-12-18"});
ok(!!a.hash_lock&&a.prev_hash!==undefined);
ok((await ssot.insert({id:"2",kind:"evidence",title:"u",payload:{x:1},version:1,created_at:"2026-12-18",prev_hash:a.prev_hash,hash_lock:a.hash_lock})).id==="2");
let rejected=false;try{await ssot.insert({id:"2",kind:"evidence",title:"改",payload:{},version:2,created_at:"2026-12-18"});}catch{rejected=true;}
ok(rejected);
const chain=await ssot.verifyChain();ok(chain.ok&&chain.count===2&&chain.head===a.hash_lock);
const tampered=(await ssot.list()).map((r,i)=>i===1?{...r,title:"竄改"}:r);
ok(!(await verifySsotChain(tampered)).ok);
// GRI 深化：配額加總、readiness、優先缺口、未映射
const g2=griReport([{kind:"e",title:"碳",gri_code:"GRI 305",source_url:"https://x",evidence:[1],metrics:{t:1},hash_lock:"h",version:1},{kind:"e",title:"x",gri_code:"GRI 999"}]);
ok(Math.abs(g2.chapters.reduce((x,c)=>x+c.quota_words,0)-280000)<=8&&g2.unmapped_records===1);
ok(g2.sections.find(s=>s.code==="GRI 305")!.readiness===100&&g2.priority_gaps[0].code==="GRI 3");
console.log(`p0_canon ${n} assertions PASS`);
