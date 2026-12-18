import {Type,Static} from "@sinclair/typebox";
import {Value} from "@sinclair/typebox/value";
export const RecordSchema=Type.Object({
 id:Type.String({minLength:1}),kind:Type.String(),title:Type.String(),
 payload:Type.Record(Type.String(),Type.Unknown()),
 created_at:Type.String(),hash_lock:Type.Optional(Type.String())
},{additionalProperties:false});
export type OmniRecord=Static<typeof RecordSchema>;
export function cleanRecord(input:unknown):OmniRecord{
 const c=Value.Clean(RecordSchema,input) as OmniRecord;
 if(!Value.Check(RecordSchema,c)) throw new Error("invalid record: "+[...Value.Errors(RecordSchema,c)].map(e=>e.path+" "+e.message).join(";"));
 return c;
}
export const IntelSchema=Type.Object({item:Type.Object({
 source_name:Type.String(),source_url:Type.String(),category:Type.String(),
 title:Type.String(),summary:Type.String(),published_at:Type.String(),
 related_standards:Type.Array(Type.String())})});
