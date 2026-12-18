import {parseFeed,rankHot,type IntelItem} from "./intel_sources";

/**
 * 公司查詢：輸入公司名稱或官方網址。
 * - 官方網址：抓首頁 <title>/meta description/站內連結，僅萃取頁面實際內容。
 * - 公司名稱：Google News 公開 RSS 搜尋「名稱 ESG/永續/活動」，項目即過往事件候選。
 * 不捏造：查不到的欄位一律 null 並附 note；事件分類依標題關鍵字，附來源連結供查證。
 */
const EVENT_RE=/活動|論壇|峰會|展覽|發表|簽署|合作|獲獎|獎|認證|發布|報告書|揭露|減碳|淨零|ESG|永續/i;
const strip=(s:string)=>s.replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
export function parseOfficialSite(html:string,base:string){
 const title=strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]??"")||null;
 const desc=html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)?.[1]
  ??html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i)?.[1]??null;
 const links:{text:string;url:string}[]=[],seen=new Set<string>();
 for(const m of html.matchAll(/<a[^>]+href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)){
  try{const url=new URL(m[1],base).href,text=strip(m[2]);
   if(text&&!seen.has(url)&&EVENT_RE.test(text+m[1])){seen.add(url);links.push({text:text.slice(0,120),url});}
  }catch{/* 略過無效連結 */}
 }
 return{title,description:desc?strip(desc):null,activity_links:links.slice(0,20)};
}
export async function lookupCompany(q:string,fetchFn:typeof fetch=fetch){
 const input=q.trim();if(!input)throw new Error("q required: 公司名稱或官方網址");
 const isUrl=/^https?:\/\//i.test(input)||/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(input);
 const siteUrl=isUrl?(input.startsWith("http")?input:"https://"+input):null;
 const errors:string[]=[];
 let profile:{name:string|null;official_url:string|null;description:string|null;activity_links:{text:string;url:string}[]}
  ={name:isUrl?null:input,official_url:siteUrl,description:null,activity_links:[]};
 if(siteUrl){
  try{const r=await fetchFn(siteUrl,{headers:{"user-agent":"Omniesggo-Intel/0.2"}});
   if(!r.ok)throw new Error("HTTP "+r.status);
   const p=parseOfficialSite(await r.text(),siteUrl);
   profile={name:p.title,official_url:siteUrl,description:p.description,activity_links:p.activity_links};
  }catch(e){errors.push("官方網站抓取失敗: "+(e instanceof Error?e.message:String(e)));}
 }
 // 事件：以公司名（或網域）搜尋公開新聞 RSS
 const keyword=profile.name??input;
 const feed={name:"Google News 公司搜尋",category:"NEWS" as const,
  url:"https://news.google.com/rss/search?q="+encodeURIComponent(keyword+" (ESG OR 永續 OR 活動 OR 報告書)")};
 let events:IntelItem[]=[];
 try{const r=await fetchFn(feed.url,{headers:{"user-agent":"Omniesggo-Intel/0.2"}});
  if(!r.ok)throw new Error("HTTP "+r.status);
  events=rankHot(parseFeed(await r.text(),feed)).slice(0,20);
 }catch(e){errors.push("新聞搜尋失敗: "+(e instanceof Error?e.message:String(e)));}
 return{mode:"live" as const,query:input,profile,
  past_events:events, // 過往事件（新聞項目，附來源連結）
  important_activities:events.filter(e=>EVENT_RE.test(e.title)), // 其中屬活動/重要里程碑者
  errors,note:"資料僅來自官方網站頁面與公開新聞 RSS，未查證欄位為 null；事件請點來源連結查證，不保證完整"};
}
