// 漂綠防護：強宣稱（零碳/碳中和/100%綠電等）無佐證即標記，附需補證據清單。
const CLAIMS=[/零碳|碳中和|淨零達成|100%\s*綠電|完全無污染|zero\s*carbon|carbon\s*neutral/i];
const EVIDENCE=/佐證|證據|查驗|驗證|ISO\s*1406|GHG|盤查報告|證書編號/i;
export function greenwashingCheck(text:string,evidence?:string){
 const claim=CLAIMS.some(r=>r.test(text));const has=EVIDENCE.test(text+" "+(evidence??""));
 return{flagged:claim&&!has,claim_detected:claim,evidence_detected:has,
  required:claim&&!has?["盤查邊界與基準年","第三方查驗聲明","證書/報告編號與連結"]:[],
  note:"標記為待補佐證，非法律判定"};}
export const greenwashingShield=greenwashingCheck;
