import type {Env} from "./nocodebackend";
export const BLUECC_LISTS=["ROOT","CORE","PEAK","ENTROPY"] as const;
export type BlueccList=typeof BLUECC_LISTS[number];
/** Blue (blue.app) database engine, verified live 2026-12-18: the Omniesggo workspace has no legacy
 * List field (recordLists empty is normal); the four columns are List SELECT_SINGLE options and cards
 * are created via createRecordInDatabase(input:{workspaceId,databaseId,title,groupOptionId}).
 * Headers blue-token-id/blue-token-secret/blue-org-id (+blue-workspace-id). Mock without token/secrets. */
export class BlueCc{
 constructor(private env:Env){}
 private optionId(list:BlueccList){
  return {ROOT:this.env.BLUECC_ROOT_OPTION_ID,CORE:this.env.BLUECC_CORE_OPTION_ID,
   PEAK:this.env.BLUECC_PEAK_OPTION_ID,ENTROPY:this.env.BLUECC_ENTROPY_OPTION_ID}[list];}
 get live(){return Boolean(this.env.BLUECC_TOKEN_ID&&this.env.BLUECC_TOKEN_SECRET&&this.env.BLUECC_COMPANY_ID
  &&this.env.BLUECC_WORKSPACE_ID&&this.env.BLUECC_DATABASE_ID
  &&BLUECC_LISTS.every(l=>this.optionId(l)))}
 async pushCard(list:string,title:string){
  if(!(BLUECC_LISTS as readonly string[]).includes(list)) throw new Error("unknown list "+list);
  if(!this.live) return{mode:"mock" as const,list,title};
  const res=await fetch(this.env.BLUECC_GRAPHQL_URL??"https://api.blue.app/graphql",{method:"POST",
   headers:{"content-type":"application/json","blue-token-id":this.env.BLUECC_TOKEN_ID!,
    "blue-token-secret":this.env.BLUECC_TOKEN_SECRET!,"blue-org-id":this.env.BLUECC_COMPANY_ID!,
    "blue-workspace-id":this.env.BLUECC_WORKSPACE_ID!},
   body:JSON.stringify({query:"mutation CreateRecordInTable($input:CreateRecordInDatabaseInput!){createRecordInDatabase(input:$input){recordId databaseId created joined rank}}",
    variables:{input:{workspaceId:this.env.BLUECC_WORKSPACE_ID,databaseId:this.env.BLUECC_DATABASE_ID,
     title,groupOptionId:this.optionId(list as BlueccList)}}})});
  if(res.status===429) throw new Error("blue rate limited");
  if(!res.ok) throw new Error("blue "+res.status);
  const body=await res.json() as {errors?:unknown[];data?:{createRecordInDatabase?:{recordId:string;created:boolean}}};
  if(body.errors?.length) throw new Error("blue graphql error");
  return{mode:"live" as const,list,title,id:body.data?.createRecordInDatabase?.recordId};}
}
