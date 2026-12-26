import {json,fail,requireAdmin} from "../../../_lib/http.js";
export async function onRequestDelete({request,env,params}){
 if(!env.DB)return fail("Database binding DB is not configured.",503);
 const auth=await requireAdmin(request,env);if(auth)return auth;
 const id=Number(params.id);if(!Number.isInteger(id)||id<1)return fail("Invalid enquiry id.");
 const result=await env.DB.prepare("DELETE FROM inquiries WHERE id=?").bind(id).run();
 if(!result.meta.changes)return fail("Enquiry not found.",404);
 return json({ok:true});
}
