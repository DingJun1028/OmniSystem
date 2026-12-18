import {canonical,sha256} from "./crypto";
export async function merkleLeaves(records:unknown[]):Promise<string[]>{
 return Promise.all(records.map(r=>sha256(canonical(r))));}
export async function merkleRoot(records:unknown[]):Promise<string>{
 if(!records.length) return sha256("");
 let level=await merkleLeaves(records);
 while(level.length>1){const n:string[]=[];for(let i=0;i<level.length;i+=2)n.push(await sha256(level[i]+(level[i+1]??level[i])));level=n;}
 return level[0];}
// O(log n) inclusion proof：sibling 路徑，離線查驗單筆紀錄屬於膠囊
export interface MerkleStep{sibling:string;side:"left"|"right"}
export async function merkleProof(records:unknown[],index:number):Promise<{leaf:string;root:string;proof:MerkleStep[]}>{
 if(index<0||index>=records.length)throw new Error("merkle index out of range");
 let level=await merkleLeaves(records);const leaf=level[index];const proof:MerkleStep[]=[];let idx=index;
 while(level.length>1){const sib=idx%2===0?(level[idx+1]??level[idx]):level[idx-1];
  proof.push({sibling:sib,side:idx%2===0?"right":"left"});
  const n:string[]=[];for(let i=0;i<level.length;i+=2)n.push(await sha256(level[i]+(level[i+1]??level[i])));
  level=n;idx=Math.floor(idx/2);}
 return{leaf,root:level[0],proof};}
export async function verifyMerkleProof(record:unknown,proof:MerkleStep[],root:string):Promise<boolean>{
 let cur=await sha256(canonical(record));
 for(const s of proof)cur=await sha256(s.side==="right"?cur+s.sibling:s.sibling+cur);
 return cur===root;}
