// Entropy 門檻調校：依歷史分數百分位建議門檻，夾在 10..80，避免門檻漂移失控。
export function tuneEntropyThreshold(history:number[],current=30){
 const xs=history.filter(Number.isFinite).sort((a,b)=>a-b);
 if(!xs.length)return{threshold:current,sample:0,reason:"無歷史，維持現行門檻"};
 const p75=xs[Math.min(xs.length-1,Math.floor(xs.length*0.75))];
 const threshold=Math.max(10,Math.min(80,Math.round((current+p75)/2)));
 return{threshold,sample:xs.length,p75,reason:"現行門檻與歷史 p75 平均，夾 10..80"};}
export const entropyTuner={threshold:30,tuneEntropyThreshold};
