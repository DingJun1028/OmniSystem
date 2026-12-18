import type {Env} from "./nocodebackend";
export const BLUECC_LISTS=["ROOT","CORE","PEAK","ENTROPY"] as const;
export class BlueCc{
 constructor(private env:Env){}
 get live(){return Boolean(this.env.BLUECC_TOKEN_ID&&this.env.BLUECC_TOKEN_SECRET)}
 async pushCard(list:string,title:string){
  if(!(BLUECC_LISTS as readonly string[]).includes(list)) throw new Error("unknown list "+list);
  if(!this.live) return{mode:"mock" as const,list,title};
  const res=await fetch(this.env.BLUECC_GRAPHQL_URL??"https://api.blue.cc/graphql",{method:"POST",
   headers:{"content-type":"application/json","x-token-id":this.env.BLUECC_TOKEN_ID!,"x-token-secret":this.env.BLUECC_TOKEN_SECRET!},
   body:JSON.stringify({query:"mutation($t:String!){createTodo(title:$t){id}}",variables:{t:title}})});
  if(!res.ok) throw new Error("bluecc "+res.status); return{mode:"live" as const,list,title};}
}
