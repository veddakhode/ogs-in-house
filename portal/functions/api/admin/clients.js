import {json,fail,clean,now,requireAdmin,validSlug,validateContent,safeHttpUrl} from "../../_lib/http.js";
export async function onRequestGet({request,env}) {
 if(!env.DB)return fail("Database binding DB is not configured.",503);
 const auth=await requireAdmin(request,env);if(auth)return auth;
 const result=await env.DB.prepare("SELECT id,name,slug,facility_type,plan_tier,area,address,maps_url,hours,phone,whatsapp,website_url,content_json,status,created_at,updated_at FROM clients ORDER BY created_at DESC LIMIT 250").all();
 return json({clients:result.results||[]});
}
export async function onRequestPost({request,env}) {
 if(!env.DB)return fail("Database binding DB is not configured.",503);
 const auth=await requireAdmin(request,env);if(auth)return auth;
 const b=await request.json().catch(()=>null);
 if(!b||typeof b!=="object"||Array.isArray(b))return fail("Invalid profile payload.");
 const name=clean(b.name,120),slug=clean(b.slug,60).toLowerCase(),facility=clean(b.facilityType,20),tier=clean(b.planTier,20),area=clean(b.area,120);
 const mapsUrl=safeHttpUrl(b.mapsUrl,500),websiteUrl=safeHttpUrl(b.websiteUrl,500);
 if(mapsUrl===null||websiteUrl===null)return fail("Website and map links must be valid HTTP or HTTPS URLs.");
 if(name.length<2||!validSlug(slug)||!["clinic","lab","hospital","existing"].includes(facility)||!["addon","clinic","lab","hospital"].includes(tier)||area.length<2)return fail("Name, slug, facility type, plan tier and area are required.");
 const content=typeof b.content==="object"&&b.content&&!Array.isArray(b.content)?b.content:{};
 const invalidContent=validateContent(content);if(invalidContent)return fail(invalidContent);
 const created=now();
 try {
  const result=await env.DB.prepare("INSERT INTO clients(name,slug,facility_type,plan_tier,area,address,maps_url,hours,phone,whatsapp,website_url,content_json,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,'active',?,?)")
   .bind(name,slug,facility,tier,area,clean(b.address,240),mapsUrl,clean(b.hours,400),clean(b.phone,20),clean(b.whatsapp,20),websiteUrl,JSON.stringify(content),created,created).run();
  return json({ok:true,client:{id:result.meta.last_row_id,name,slug,facility_type:facility,plan_tier:tier}},201);
 } catch(error) { if(String(error).includes("UNIQUE"))return fail("That client slug is already in use.",409); throw error; }
}
