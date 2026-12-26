import {json,fail,clean,now,requireAdmin,validateContent,safeHttpUrl} from "../../../_lib/http.js";
export async function onRequestPut({request,env,params}) {
 if(!env.DB)return fail("Database binding DB is not configured.",503);
 const auth=await requireAdmin(request,env);if(auth)return auth;
 const id=Number(params.id);if(!Number.isInteger(id)||id<1)return fail("Invalid client id.");
 const b=await request.json().catch(()=>null);if(!b||typeof b!=="object"||Array.isArray(b))return fail("Invalid update.");
 const facility=clean(b.facilityType,20),tier=clean(b.planTier,20);
 if(!["clinic","lab","hospital","existing"].includes(facility)||!["addon","clinic","lab","hospital"].includes(tier))return fail("Invalid facility type or plan tier.");
 const mapsUrl=safeHttpUrl(b.mapsUrl,500),websiteUrl=safeHttpUrl(b.websiteUrl,500);
 if(mapsUrl===null||websiteUrl===null)return fail("Website and map links must be valid HTTP or HTTPS URLs.");
 const content=typeof b.content==="object"&&b.content&&!Array.isArray(b.content)?b.content:{};
 const invalidContent=validateContent(content);if(invalidContent)return fail(invalidContent);
 const result=await env.DB.prepare("UPDATE clients SET name=?,facility_type=?,plan_tier=?,area=?,address=?,maps_url=?,hours=?,phone=?,whatsapp=?,website_url=?,content_json=?,updated_at=? WHERE id=?")
 .bind(clean(b.name,120),facility,tier,clean(b.area,120),clean(b.address,240),mapsUrl,clean(b.hours,400),clean(b.phone,20),clean(b.whatsapp,20),websiteUrl,JSON.stringify(content),now(),id).run();
 if(!result.meta.changes)return fail("Client not found.",404);
 return json({ok:true});
}
export async function onRequestDelete({request,env,params}) {
 if(!env.DB)return fail("Database binding DB is not configured.",503);
 const auth=await requireAdmin(request,env);if(auth)return auth;
 const id=Number(params.id);if(!Number.isInteger(id)||id<1)return fail("Invalid client id.");
 const result=await env.DB.prepare("UPDATE clients SET status='archived',updated_at=? WHERE id=?").bind(now(),id).run();
 if(!result.meta.changes)return fail("Client not found.",404);
 return json({ok:true});
}
