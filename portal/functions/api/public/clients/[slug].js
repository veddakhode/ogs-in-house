import {json,fail} from "../../../_lib/http.js";
export async function onRequestGet({params,env}) {
 if(!env.DB)return fail("The public client service is not configured.",503);
 const slug=String(params.slug||"");
 if(!/^[a-z0-9-]{3,60}$/.test(slug))return fail("Client not found.",404);
 const row=await env.DB.prepare("SELECT name,slug,facility_type,plan_tier,area,address,maps_url,hours,phone,whatsapp,website_url,content_json FROM clients WHERE slug=? AND status='active'").bind(slug).first();
 if(!row)return fail("Client not found.",404);
 let content={};try{content=JSON.parse(row.content_json||"{}")}catch{}
 return json({client:{name:row.name,slug:row.slug,facilityType:row.facility_type,planTier:row.plan_tier,area:row.area,address:row.address,mapsUrl:row.maps_url,hours:row.hours,phone:row.phone,whatsapp:row.whatsapp,websiteUrl:row.website_url,content}});
}
