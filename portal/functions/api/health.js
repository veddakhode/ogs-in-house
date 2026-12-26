import {json,fail,now} from "../_lib/http.js";
export async function onRequestGet({env}) {
 if(!env.DB)return fail("Database binding DB is missing.",503);
 try {await env.DB.prepare("SELECT 1 AS ok").first();return json({ok:true,service:"ogs-in-house-api",database:"connected",timestamp:now()});}
 catch {return fail("Database is not reachable.",503);}
}
