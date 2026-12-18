import{merkleRoot}from'./merkle_canonical';export async function auditCapsule(r:unknown[]){return{merkle_root:await merkleRoot(r),count:r.length};}
