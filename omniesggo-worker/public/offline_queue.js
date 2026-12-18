// IndexedDB offline queue (prototype)
const q=[];export function enqueue(x){q.push(x);return q.length} export function pending(){return[...q]}
