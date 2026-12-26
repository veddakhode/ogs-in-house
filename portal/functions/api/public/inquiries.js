import {json,fail,clean,now,rateLimit} from "../../_lib/http.js";
export async function onRequestPost({request,env}){
 if(!env.DB)return fail("The enquiry service is not configured yet.",503);
 const length=Number(request.headers.get("content-length")||0);if(length>16384)return fail("The enquiry is too large.",413);
 const body=await request.json().catch(()=>null);if(!body||typeof body!=="object")return fail("Please send a valid enquiry.");
 if(clean(body.website,200))return json({ok:true});
 if(!(await rateLimit(request,env,"inquiry",5,600)))return fail("Too many requests. Please try again later.",429);
 const clinic=clean(body.clinicName,120),contact=clean(body.contactName,80),phone=clean(body.phone,20),type=clean(body.facilityType,30),message=clean(body.message,1000);
 if(clinic.length<2||contact.length<2||!/^[+0-9()\s-]{8,20}$/.test(phone)||!["existing","clinic","lab","hospital"].includes(type))return fail("Please check the required fields and phone number.");
 if(!["English","Marathi","Hindi"].includes(clean(body.language,20)||"English"))return fail("Please select a supported language.");
 const created=now();
 await env.DB.prepare("INSERT INTO inquiries(clinic_name,contact_name,phone,facility_type,language,message,plan,created_at,status) VALUES(?,?,?,?,?,?,?,?,?)").bind(clinic,contact,phone,type,clean(body.language||"English",20),message,clean(body.plan,30),created,"new").run();
 return json({ok:true,message:"Enquiry received."},201);
}
