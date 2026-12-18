export const redact=(o:Record<string,unknown>)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,/key|token|secret/i.test(k)?'[redacted]':v]));
