export function badgeSvg(score:number,root=""){
 const s=Math.max(0,Math.min(10,score));const color=s>=7?"#2C7A7B":s>=4?"#B7791F":"#3182CE";
 return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="36"><rect width="220" height="36" rx="8" fill="#1E4E5F"/><text x="12" y="23" fill="#fff" font-family="sans-serif" font-size="14">ESG ${s}/10</text><rect x="90" y="12" width="${s*11}" height="12" rx="6" fill="${color}"/><text x="12" y="34" fill="#cfe" font-size="8">${root.slice(0,12)}</text></svg>`;
}
