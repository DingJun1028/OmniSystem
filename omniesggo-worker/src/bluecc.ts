import type {Env} from "./nocodebackend";
export const BLUECC_LISTS=["ROOT","CORE","PEAK","ENTROPY"] as const;
/** Blue (blue.app, formerly Blue.cc) GraphQL. Verified 2026-12-18: POST https://api.blue.app/graphql,
 * headers blue-token-id/blue-token-secret/blue-org-id, createRecord(input:{title,todoListId}). Mock without token. */
export class BlueCc{
 constructor(private env:Env){}
 get live(){return Boolean(this.env.BLUECC_TOKEN_ID&&this.env.BLUECC_TOKEN_SECRET&&this.env.BLUECC_COMPANY_ID)}
 async pushCard(list:string,title:string){
  if(!(BLUECC_LISTS as readonly string[]).includes(list)) throw new Error("unknown list "+list);
  if(!this.live) return{mode:"mock" as const,list,title};
  const listId=list==="CORE"?this.env.BLUECC_CORE_LIST_ID:undefined;
  const res=await fetch(this.env.BLUECC_GRAPHQL_URL??"https://api.blue.app/graphql",{method:"POST",
   headers:{"content-type":"application/json","blue-token-id":this.env.BLUECC_TOKEN_ID!,"blue-token-secret":this.env.BLUECC_TOKEN_SECRET!,"blue-org-id":this.env.BLUECC_COMPANY_ID!},
   body:JSON.stringify({query:"mutation CreateRecord($input:CreateRecordInput!){createRecord(input:$input){id title position}}",
    variables:{input:{title,...(listId?{todoListId:listId}:{})}}})});
  if(res.status===429) throw new Error("blue rate limited");
  if(!res.ok) throw new Error("blue "+res.status);
  const body=await res.json() as {errors?:unknown[];data?:{createRecord?:{id:string}}};
  if(body.errors?.length) throw new Error("blue graphql error");
  return{mode:"live" as const,list,title,id:body.data?.createRecord?.id};}
}
