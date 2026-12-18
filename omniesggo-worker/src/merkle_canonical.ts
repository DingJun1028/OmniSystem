import {canonical,sha256} from "./crypto";
export async function merkleRoot(records:unknown[]):Promise<string>{
 if(!records.length) return sha256("");
 let level=await Promise.all(records.map(r=>sha256(canonical(r))));
 while(level.length>1){const n:string[]=[];for(let i=0;i<level.length;i+=2)n.push(await sha256(level[i]+(level[i+1]??level[i])));level=n;}
 return level[0];
}
