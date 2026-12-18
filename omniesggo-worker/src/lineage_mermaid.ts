import {graphExport,type GraphRecord} from "./graph_export";
const esc=(s:string)=>s.replace(/[^\w\u4e00-\u9fff-]/g,"_");
export function lineageMermaid(records:GraphRecord[]){
 const g=graphExport(records);const lines=["graph TD"];
 for(const n of g.nodes)lines.push(`  ${esc(n.id)}["${n.label.replace(/"/g,"'")}"]`);
 for(const e of g.edges)lines.push(`  ${esc(e.from)} -->|${e.rel}| ${esc(e.to)}`);
 if(!g.nodes.length)lines.push("  ROOT-->CORE-->PEAK");
 return{mermaid:lines.join("\n"),nodes:g.nodes.length,edges:g.edges.length,orphan:g.orphan};}
