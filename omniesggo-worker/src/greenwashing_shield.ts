export const greenwashingShield=(t:string)=>({flagged:/零碳|碳中和/.test(t)&&!/佐證|證據/.test(t)});
