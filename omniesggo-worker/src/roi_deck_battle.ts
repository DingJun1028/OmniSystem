// ROI 情境試算：輸入投資/節省/碳價，輸出回收期與情境比較（試算非財務保證）。
export function roiScenarios(i:{investment:number;annual_saving:number;years?:number;co2e_tonnes?:number;carbon_price?:number}){
 const years=i.years??5;const carbon=(i.co2e_tonnes??0)*(i.carbon_price??0);
 const mk=(name:string,mult:number)=>{const annual=i.annual_saving*mult+carbon;
  return{name,annual_benefit:annual,payback_years:annual>0?i.investment/annual:null,
   net_over_years:annual*years-i.investment};};
 return{investment:i.investment,years,carbon_value_annual:carbon,
  scenarios:[mk("保守",0.7),mk("基準",1),mk("積極",1.3)],note:"情境試算，參數須附來源"};}
export const roiDeck={mode:"scenario-calc",roiScenarios};
