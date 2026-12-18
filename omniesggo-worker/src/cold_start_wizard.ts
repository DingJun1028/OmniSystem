// 冷啟動檢查：只回報設定名稱是否存在，永不回傳值。
import type {Env} from "./nocodebackend";
const REQUIRED=["NOCODEBACKEND_API_URL","NOCODEBACKEND_TABLE_NAME","BLUECC_GRAPHQL_URL"] as const;
const SECRETS=["NOCODEBACKEND_API_KEY","BLUECC_TOKEN_ID","BLUECC_TOKEN_SECRET"] as const;
export function coldStartCheck(env:Env){
 const missing=REQUIRED.filter(k=>!env[k]||String(env[k]).includes("your-"));
 const secrets_missing=SECRETS.filter(k=>!env[k]);
 return{ready:missing.length===0,mode:secrets_missing.length?"mock":"live-capable",
  missing,secrets_missing,steps:["設定 vars（非機密）","DingJun 本人以 wrangler secret 注入機密","smoke_test 驗證","逐項核准後部署"],
  note:"機密值不經聊天/repo；未注入時全系統 mock，不外送"};}
export const coldStartWizard={steps:["env","table","board"],coldStartCheck};
