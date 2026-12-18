import worker from "../src/index";
import {merkleProof,verifyMerkleProof,merkleRoot} from "../src/merkle_canonical";
import {auditCapsule,verifyCapsule,redactDeep} from "../src/audit_capsule";
import {reconcile} from "../src/sync_engine";
import {entropyScan} from "../src/entropy";
import {MockSupabaseSsot} from "../src/supabase_ssot";
let n=0;const ok=(c:boolean)=>{if(!c)throw new Error("assert "+n);n++;};
// Merkle proof O(log n)：5 筆 proof 長度 3、驗證通過、竄改失敗
const recs=[1,2,3,4,5].map(i=>({id:String(i),v:i}));
const {root,proof}=await merkleProof(recs,2);
ok(root===await merkleRoot(recs)&&proof.length===3);
ok(await verifyMerkleProof(recs[2],proof,root));
ok(!(await verifyMerkleProof({id:"3",v:99},proof,root)));
let threw=false;try{await merkleProof(recs,9);}catch{threw=true;}ok(threw);
// Capsule：遮蔽密鑰、chain_ok、verify 通過、竄改失敗
const ssot=new MockSupabaseSsot();
await ssot.insert({id:"1",kind:"evidence",title:"a",payload:{evidence:"x",api_key:"SHOULD_NOT_LEAK"},version:1,created_at:"2026-12-18"});
await ssot.insert({id:"2",kind:"evidence",title:"b",payload:{evidence:"y"},version:1,created_at:"2026-12-18"});
const cap=await auditCapsule(await ssot.list(),"2026-12-18T00:00:00Z");
ok(cap.count===2&&cap.chain_ok&&!JSON.stringify(cap).includes("SHOULD_NOT_LEAK"));
ok((await verifyCapsule(cap)).ok);
ok(!(await verifyCapsule({...cap,count:3})).ok);
ok((redactDeep({a:{token:"x",keep:1}}) as any).a.token==="[redacted]");
// Reconcile：一致/only/conflict dry-run
const same=await reconcile([{id:"1",hash_lock:"h"}],[{id:"1",hash_lock:"h"}]);
ok(same.consistent&&same.mode==="dry-run");
const diff=await reconcile([{id:"1",hash_lock:"h"},{id:"2",hash_lock:"x"}],
 [{id:"1",hash_lock:"DIFF"},{id:"3",hash_lock:"y"}]);
ok(!diff.consistent&&diff.conflicts[0]==="1"&&diff.only_local[0]==="2"&&diff.only_remote[0]==="3");
// Entropy 分項：竄改+缺佐證+過期+鏈
const ent=await entropyScan([{id:"old",payload:{},created_at:"2026-01-01",hash_lock:"bad"}],
 {now:"2026-12-18T00:00:00Z"});
ok(ent.breakdown.hash_mismatch===10&&ent.breakdown.missing_evidence===1&&ent.stale[0]==="old");
const clean=await entropyScan((await ssot.list()) as unknown as Record<string,unknown>[],
 {now:"2026-12-18T00:00:00Z"});
ok(clean.entropy_score===0&&clean.dispatch==="none"&&clean.chain_errors.length===0);
// Endpoints
const call=(p:string,b:unknown)=>worker.fetch(new Request("http://x"+p,
 {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(b)}),{});
const capRes=await call("/api/audit/capsule",{records:await ssot.list()});
ok(capRes.status===201);
const capJson=await capRes.json() as any;
ok((await (await call("/api/audit/capsule/verify",capJson)).json() as any).ok);
ok((await (await call("/api/sync/merge",{local:[],remote:[]})).json() as any).consistent);
const oa=await (await worker.fetch(new Request("http://x/api/openapi.json"),{})).json() as any;
ok(!!oa.paths["/api/audit/capsule"]&&!!oa.paths["/api/5t/canon"]);
console.log(`p0_deep ${n} assertions PASS`);
