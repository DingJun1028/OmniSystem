
import {BlueCc,BLUECC_LISTS} from "../src/bluecc";
let n=0;const ok=(c:boolean,m:string)=>{if(!c)throw new Error(m);n++};
ok(BLUECC_LISTS.join()==="ROOT,CORE,PEAK,ENTROPY","lists");
const r=await new BlueCc({}).pushCard("CORE","t"); ok(r.mode==="mock","mock");
let threw=false;try{await new BlueCc({}).pushCard("NOPE","t")}catch{threw=true} ok(threw,"reject list");
console.log(`bluecc_mock PASS ${n} assertions`);
