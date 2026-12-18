export function scoreIntel(item:{category:string;related_standards:string[];summary:string}){
 let s=item.related_standards.length*2+(item.category==="REGULATION"?3:1);
 if(/CBAM|碳|罰|強制/.test(item.summary)) s+=2;
 return{score:s,risk:s>=7?"HIGH":s>=4?"MEDIUM":"LOW"};
}
