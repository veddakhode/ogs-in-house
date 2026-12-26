import {json,requireAdmin} from "../../_lib/http.js";
export async function onRequestGet({request,env}){const auth=await requireAdmin(request,env);if(auth)return auth;const result=await env.DB.prepare("SELECT id,clinic_name,contact_name,phone,facility_type,language,message,plan,created_at,status FROM inquiries ORDER BY created_at DESC LIMIT 300").all();return json({inquiries:result.results||[]})}
