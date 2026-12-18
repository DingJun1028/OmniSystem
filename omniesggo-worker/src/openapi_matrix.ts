import {OmniApiMatrix} from "./typebox_matrix";
export function openApi(){const paths:Record<string,unknown>={};
 for(const e of OmniApiMatrix){(paths[e.path]??={}) as Record<string,unknown>;
  (paths[e.path] as Record<string,unknown>)[e.method.toLowerCase()]={operationId:e.code,responses:{"200":{description:"OK"}}}; }
 return{openapi:"3.1.0",info:{title:"Omniesggo Worker",version:"0.1.0"},paths};}
