import {fetchHotIntel,type IntelEnv} from "./intel_sources";
export const intelCron={schedule:'0 */6 * * *'};
/** Cron 自動抓取熱門 ESG 新聞/法規；回傳 HIGH 項目供派工（mock 模式不外送）。 */
export async function runIntelCron(env:IntelEnv){
 const r=await fetchHotIntel(env,{limit:30});
 return{mode:r.mode,total:r.items.length,high:r.items.filter(i=>i.risk==="HIGH"),errors:r.errors};
}
