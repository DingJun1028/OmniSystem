// 排放係數時光機：以使用者提供的年度係數表線性內插/外推夾邊，計算活動量排放。
// 不內建宣稱官方係數；係數來源須由使用者附佐證。
export interface FactorPoint{year:number;factor:number;source?:string}
export function factorAt(points:FactorPoint[],year:number){
 const xs=[...points].filter(p=>Number.isFinite(p.year)&&Number.isFinite(p.factor)).sort((a,b)=>a.year-b.year);
 if(!xs.length)throw new Error("factor table required");
 if(year<=xs[0].year)return{factor:xs[0].factor,basis:"clamp-earliest",source:xs[0].source??null};
 if(year>=xs[xs.length-1].year)return{factor:xs[xs.length-1].factor,basis:"clamp-latest",source:xs[xs.length-1].source??null};
 for(let i=1;i<xs.length;i++)if(year<=xs[i].year){const a=xs[i-1],b=xs[i];
  return{factor:a.factor+(b.factor-a.factor)*(year-a.year)/(b.year-a.year),basis:"interpolate",source:b.source??a.source??null};}
 throw new Error("unreachable");}
export function factorTimeMachine(i:{points:FactorPoint[];year:number;activity:number;unit?:string}){
 const f=factorAt(i.points,i.year);
 return{year:i.year,activity:i.activity,unit:i.unit??"unit",...f,emission:i.activity*f.factor,
  note:"係數由輸入提供；正式揭露須附官方來源佐證"};}
