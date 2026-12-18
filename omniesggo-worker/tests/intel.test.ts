import {parseFeed,rankHot,fetchHotIntel,DEFAULT_FEEDS} from "../src/intel_sources";
import {parseOfficialSite,lookupCompany} from "../src/company_lookup";
import worker from "../src/index";
let n=0;const ok=(c:boolean,m:string)=>{if(!c)throw new Error(m);n++};
const rss=`<rss><channel>
<item><title>CBAM 法規更新</title><link>https://example.com/a</link><description>CBAM 強制申報</description><pubDate>Thu, 18 Dec 2026 00:00:00 GMT</pubDate></item>
<item><title>永續活動</title><link>https://example.com/b</link><description>論壇</description><pubDate>Wed, 17 Dec 2026 00:00:00 GMT</pubDate></item>
</channel></rss>`;
const items=parseFeed(rss,DEFAULT_FEEDS[0]);
ok(items.length===2&&items[0].related_standards.includes("CBAM"),"parseFeed");
const ranked=rankHot(items,Date.parse("2026-12-18T01:00:00Z"));
ok(ranked[0].link.endsWith("/a")&&ranked[0].risk==="HIGH","rankHot 法規優先");
const mock=await fetchHotIntel({INTEL_MODE:"mock"});
ok(mock.mode==="mock"&&mock.items.every(i=>i.mode==="mock"),"mock 明標");
const live=await fetchHotIntel({},{fetchFn:async()=>new Response(rss)});
ok(live.mode==="live"&&live.items.length===2,"live 解析（注入 fetch）");
const site=parseOfficialSite(`<title>範例公司</title><meta name="description" content="永續製造">
<a href="/esg">ESG 報告書</a><a href="/x">一般頁</a>`,"https://example.com/");
ok(site.title==="範例公司"&&site.activity_links.length===1,"官方站萃取");
const co=await lookupCompany("範例公司",async()=>new Response(rss));
ok(co.profile.name==="範例公司"&&co.past_events.length===2&&co.important_activities.length>=1,"公司查詢事件分類");
const bad=await worker.fetch(new Request("http://x/api/intel/company"),{});
ok(bad.status===400,"company 缺 q 400");
const hot=await worker.fetch(new Request("http://x/api/intel/hot"),{INTEL_MODE:"mock"});
ok(((await hot.json()) as any).mode==="mock","hot endpoint mock");
console.log(`intel.test PASS ${n} assertions`);
