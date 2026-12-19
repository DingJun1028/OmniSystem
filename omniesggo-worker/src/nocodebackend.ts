import type {OmniRecord} from "./schema";
export interface Env{NOCODEBACKEND_API_URL?:string;NOCODEBACKEND_TABLE_NAME?:string;NOCODEBACKEND_API_KEY?:string;
 BLUECC_GRAPHQL_URL?:string;BLUECC_TOKEN_ID?:string;BLUECC_TOKEN_SECRET?:string;BLUECC_COMPANY_ID?:string;BLUECC_WORKSPACE_ID?:string;BLUECC_DATABASE_ID?:string;BLUECC_ROOT_OPTION_ID?:string;BLUECC_CORE_OPTION_ID?:string;BLUECC_PEAK_OPTION_ID?:string;BLUECC_ENTROPY_OPTION_ID?:string;BLUECC_CRON_PUSH?:string;
 ENV?:string;GCP_OIDC?:{fetch:(input:string,init?:RequestInit)=>Promise<Response>};STALE_DAYS_THRESHOLD?:string;INTEL_MODE?:string;INTEL_RSS_URLS?:string}
/** Single-table adapter. Without credentials it is an in-memory mock — never calls production. */
export class NoCodeBackend{
 private mem=new Map<string,OmniRecord>();
 constructor(private env:Env){}
 get table(){return this.env.NOCODEBACKEND_TABLE_NAME??"omniesggo_master"}
 get live(){return Boolean(this.env.NOCODEBACKEND_API_URL&&this.env.NOCODEBACKEND_API_KEY&&!this.env.NOCODEBACKEND_API_URL.includes("your-"))}
 async upsert(r:OmniRecord){ if(!this.live){this.mem.set(r.id,r);return{mode:"mock" as const,table:this.table};}
  const res=await fetch(this.env.NOCODEBACKEND_API_URL!,{method:"POST",headers:{"content-type":"application/json",authorization:`Bearer ${this.env.NOCODEBACKEND_API_KEY}`},body:JSON.stringify({table:this.table,record:r})});
  if(!res.ok) throw new Error("nocodebackend "+res.status); return{mode:"live" as const,table:this.table}; }
 async list(){return [...this.mem.values()];}
}
