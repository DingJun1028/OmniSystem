
import {BlueCc,BLUECC_LISTS} from "../src/bluecc";
let n=0;const ok=(c:boolean,m:string)=>{if(!c)throw new Error(m);n++};
ok(BLUECC_LISTS.join()==="ROOT,CORE,PEAK,ENTROPY","lists");
const r=await new BlueCc({}).pushCard("CORE","t"); ok(r.mode==="mock","mock no token");
let threw=false;try{await new BlueCc({}).pushCard("NOPE","t")}catch{threw=true} ok(threw,"reject list");
// database engine: live env + stubbed fetch, assert mutation shape (no network, no real secret)
const env={BLUECC_TOKEN_ID:"tid",BLUECC_TOKEN_SECRET:"test-secret",BLUECC_COMPANY_ID:"org",
 BLUECC_WORKSPACE_ID:"ws",BLUECC_DATABASE_ID:"db",BLUECC_ROOT_OPTION_ID:"o-root",
 BLUECC_CORE_OPTION_ID:"o-core",BLUECC_PEAK_OPTION_ID:"o-peak",BLUECC_ENTROPY_OPTION_ID:"o-ent"};
ok(new BlueCc(env).live,"live when all vars set");
ok(!new BlueCc({...env,BLUECC_PEAK_OPTION_ID:undefined}).live,"mock when option missing");
let seen:any;const realFetch=globalThis.fetch;
globalThis.fetch=async(_u:any,init:any)=>{seen={headers:init.headers,body:JSON.parse(init.body)};
 return new Response(JSON.stringify({data:{createRecordInDatabase:{recordId:"rec1",created:true}}}),{status:200});};
try{
 const live=await new BlueCc(env).pushCard("ENTROPY","card");
 ok(live.mode==="live"&&live.id==="rec1","live record id");
 ok(seen.body.query.includes("createRecordInDatabase"),"database mutation");
 ok(seen.body.variables.input.groupOptionId==="o-ent","groupOptionId per column");
 ok(seen.body.variables.input.workspaceId==="ws"&&seen.body.variables.input.databaseId==="db","ws/db ids");
 ok(seen.headers["blue-workspace-id"]==="ws"&&seen.headers["blue-org-id"]==="org","headers");
 globalThis.fetch=async()=>new Response("{}",{status:429});
 threw=false;try{await new BlueCc(env).pushCard("CORE","t")}catch(e:any){threw=/rate limited/.test(e.message)}
 ok(threw,"429 hard stop");
}finally{globalThis.fetch=realFetch}
console.log(`bluecc_mock PASS ${n} assertions`);
