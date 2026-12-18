import {scoreIntel} from "./intel_radar";

/**
 * 商情自動抓取：公開 RSS（免金鑰）→ 解析 → 評分 → 熱門排序。
 * live 邊界：只抓下列公開 feed 與使用者輸入的官方網址；抓不到就回報 errors，
 * 絕不捏造新聞或公司資料。INTEL_MODE=mock 時回傳明標 mock 的示範資料（僅供 UI 預覽）。
 */
export interface FeedDef{name:string;url:string;category:"NEWS"|"REGULATION"}
export const DEFAULT_FEEDS:FeedDef[]=[
 // 查證 2026-12-18：JD Supra ESG 主題 RSS、ccs.tw 島嶼的頻率 RSS（能源/氣候/CBAM）
 {name:"JD Supra ESG",url:"https://www.jdsupra.com/topics/reporting-requirements/trade-policy/environmental-social-governance-esg_rss/",category:"REGULATION"},
 {name:"ccs.tw 島嶼的頻率",url:"https://ccs.tw/rss.xml?type=note",category:"NEWS"},
 // Google News 公開 RSS 搜尋：熱門 ESG 新聞與法規（繁中，台灣）
 {name:"Google News ESG",url:"https://news.google.com/rss/search?q="+encodeURIComponent("ESG 永續"),category:"NEWS"},
 {name:"Google News ESG 法規",url:"https://news.google.com/rss/search?q="+encodeURIComponent("ESG 法規 OR CBAM OR 碳費 OR 永續揭露"),category:"REGULATION"},
];
export interface IntelItem{title:string;link:string;source_name:string;category:string;
 summary:string;published_at:string;related_standards:string[];score:number;risk:string;hot:number;mode:"live"|"mock"}
const STANDARDS=["CBAM","CSRD","IFRS S1","IFRS S2","GRI","TCFD","SASB","碳費","碳盤查","永續揭露","淨零"];
const decode=(s:string)=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1")
 .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'")
 .replace(/&amp;/g,"&").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const tag=(xml:string,t:string)=>{const m=xml.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`,"i"));return m?decode(m[1]):""};
/** 解析 RSS 2.0 / Atom，回傳原始項目（不評分）。 */
export function parseFeed(xml:string,feed:FeedDef){
 const blocks=xml.match(/<item[\s>][\s\S]*?<\/item>/gi)??xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi)??[];
 return blocks.map(b=>{
  const link=tag(b,"link")||(b.match(/<link[^>]*href="([^"]+)"/i)?.[1]??"");
  const title=tag(b,"title"),summary=tag(b,"description")||tag(b,"summary")||tag(b,"content");
  const pub=tag(b,"pubDate")||tag(b,"published")||tag(b,"updated");
  const d=pub?new Date(pub):null;
  return{title,link,source_name:feed.name,category:feed.category,summary:summary.slice(0,400),
   published_at:d&&!isNaN(d.getTime())?d.toISOString():"",related_standards:STANDARDS.filter(s=>(title+summary).includes(s))};
 }).filter(i=>i.title&&i.link);
}
export function rankHot(items:ReturnType<typeof parseFeed>,now=Date.now()):IntelItem[]{
 const seen=new Set<string>();
 return items.filter(i=>!seen.has(i.link)&&seen.add(i.link)).map(i=>{
  const {score,risk}=scoreIntel(i);
  const ageH=i.published_at?Math.max(0,(now-Date.parse(i.published_at))/3.6e6):72;
  const hot=Math.round((score*10+Math.max(0,72-ageH))/10*10)/10; // 分數權重 + 72h 新鮮度
  return{...i,score,risk,hot,mode:"live" as const};
 }).sort((a,b)=>b.hot-a.hot);
}
export interface IntelEnv{INTEL_MODE?:string;INTEL_RSS_URLS?:string}
export async function fetchHotIntel(env:IntelEnv,opts:{category?:string;limit?:number;fetchFn?:typeof fetch}={}){
 const limit=Math.min(opts.limit??20,50);
 if(env.INTEL_MODE==="mock")return{mode:"mock" as const,items:MOCK_ITEMS.slice(0,limit),errors:[] as string[],
  note:"mock 示範資料，非即時新聞；移除 INTEL_MODE=mock 即改抓公開 RSS"};
 const feeds=env.INTEL_RSS_URLS?env.INTEL_RSS_URLS.split(",").map((u,i)=>({name:"自訂 feed "+(i+1),url:u.trim(),category:"NEWS" as const})):DEFAULT_FEEDS;
 const f=opts.fetchFn??fetch,errors:string[]=[],all:ReturnType<typeof parseFeed>=[];
 await Promise.all(feeds.map(async fd=>{
  try{const r=await f(fd.url,{headers:{"user-agent":"Omniesggo-Intel/0.2 (+public RSS)"}});
   if(!r.ok)throw new Error("HTTP "+r.status);
   all.push(...parseFeed(await r.text(),fd));
  }catch(e){errors.push(fd.name+": "+(e instanceof Error?e.message:String(e)));}
 }));
 let items=rankHot(all);
 if(opts.category)items=items.filter(i=>i.category===opts.category);
 return{mode:"live" as const,items:items.slice(0,limit),errors,
  note:"live：公開 RSS 自動抓取，標題/摘要/連結皆來自來源，未經改寫；點連結看原文"};
}
export const MOCK_ITEMS:IntelItem[]=[
 {title:"（mock）CBAM 簡化法規更新示範",link:"https://example.com/mock-cbam",source_name:"mock",category:"REGULATION",
  summary:"示範資料，非即時新聞。",published_at:"2026-12-18T00:00:00Z",related_standards:["CBAM"],score:8,risk:"HIGH",hot:15,mode:"mock"},
 {title:"（mock）台灣永續揭露門檻調整示範",link:"https://example.com/mock-ifrs",source_name:"mock",category:"NEWS",
  summary:"示範資料，非即時新聞。",published_at:"2026-12-18T00:00:00Z",related_standards:["永續揭露"],score:5,risk:"MEDIUM",hot:12,mode:"mock"},
];
