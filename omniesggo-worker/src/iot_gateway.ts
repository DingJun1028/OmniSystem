// IoT 閘道：驗證感測讀值、單位正規化與異常標記（不直連裝置、不寫入）。
const RANGES:Record<string,[number,number]>={kwh:[0,1e9],co2e_kg:[0,1e9],temp_c:[-50,80],humidity_pct:[0,100],water_m3:[0,1e9]};
export function iotIngest(i:{device_id:string;metric:string;value:number;unit?:string;ts?:string}){
 if(!i.device_id||!i.metric||!Number.isFinite(i.value))throw new Error("device_id/metric/value required");
 const range=RANGES[i.metric];const anomalies:string[]=[];
 if(range&&(i.value<range[0]||i.value>range[1]))anomalies.push("out_of_range");
 const ts=i.ts??new Date().toISOString();if(Number.isNaN(Date.parse(ts)))anomalies.push("bad_timestamp");
 return{device_id:i.device_id,metric:i.metric,value:i.value,unit:i.unit??i.metric,ts,
  accepted:anomalies.length===0,anomalies,mode:"validate-only"};}
export const iotGateway={iotIngest,metrics:Object.keys(RANGES)};
