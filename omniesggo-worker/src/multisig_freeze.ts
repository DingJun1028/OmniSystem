// 多簽凍結：不同簽署人達門檻才可凍結，產出凍結憑證雜湊（不執行部署/刪除）。
import {canonical,sha256} from "./crypto";
export async function multisigFreeze(i:{subject:string;approvals:string[];required?:number}){
 const required=i.required??2;const signers=[...new Set(i.approvals.filter(Boolean))];
 const approved=signers.length>=required;
 return{subject:i.subject,required,signers,approved,
  freeze_hash:approved?await sha256(canonical({subject:i.subject,signers,required})):null,
  note:approved?"已達門檻，凍結憑證成立":"未達門檻，不凍結"};}
export const multisigFreezeRule={required:2,multisigFreeze};
