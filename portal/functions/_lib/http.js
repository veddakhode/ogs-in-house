export const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...headers}});
export const fail=(message,status=400)=>json({error:message},status);
export const now=()=>new Date().toISOString();
export const clean=(value,max=240)=>String(value??"").trim().replace(/[\u0000-\u001f\u007f]/g,"").slice(0,max);
export async function authorized(request,env){
 const header=request.headers.get("authorization")||"";
 const supplied=header.startsWith("Bearer ")?header.slice(7):"";
 if(!env.ADMIN_API_TOKEN||!supplied)return false;
 const digest=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));
 const [a,b]=await Promise.all([digest(supplied),digest(env.ADMIN_API_TOKEN)]);
 let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;
}
export async function requireAdmin(request,env){if(!(await authorized(request,env)))return fail("Authentication required.",401);return null}
export async function rateLimit(request,env,key,limit=5,windowSeconds=600){
 const ip=request.headers.get("CF-Connecting-IP")||"unknown";
 const bytes=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(ip+"|"+key)));
 const hash=[...bytes].map(x=>x.toString(16).padStart(2,"0")).join("");
 const cutoff=new Date(Date.now()-windowSeconds*1000).toISOString();
 const cleanupCutoff=new Date(Date.now()-86400000).toISOString();
 await env.DB.prepare("DELETE FROM rate_limits WHERE created_at<?").bind(cleanupCutoff).run();
 const row=await env.DB.prepare("SELECT COUNT(*) AS n FROM rate_limits WHERE bucket=? AND created_at>?").bind(hash,cutoff).first();
 if(Number(row?.n||0)>=limit)return false;
 await env.DB.prepare("INSERT INTO rate_limits(bucket,created_at) VALUES(?,?)").bind(hash,now()).run();
 return true;
}
export const validSlug=s=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)&&s.length>=3&&s.length<=60;
export const parseJson=(text,fallback={})=>{try{return JSON.parse(text)}catch{return fallback}};

export function validateContent(content) {
 if(!content || typeof content!=="object" || Array.isArray(content)) return "Content must be a JSON object.";
 if(JSON.stringify(content).length>30000) return "Profile content is too large.";
 if(content.services!==undefined) {
  if(!Array.isArray(content.services) || content.services.length>150) return "Services must be an array of up to 150 entries.";
  for(const item of content.services) {
   if(!item || typeof item!=="object" || Array.isArray(item)) return "Each service must be an object.";
   const label=item.name;
   const validLabel=typeof label==="string" ? label.trim().length>0 : label&&typeof label==="object"&&Object.values(label).some(v=>typeof v==="string"&&v.trim().length>0);
   const price=Number(item.price);
   if(!validLabel || !Number.isFinite(price) || price<0 || price>10000000) return "Each service needs a name and a valid non-negative price.";
  }
 }
 if(content.doctors!==undefined) {
  if(!Array.isArray(content.doctors) || content.doctors.length>40) return "Doctor profiles must be an array of up to 40 entries.";
  for(const person of content.doctors) {
   const name=person?.name;
   const valid=typeof name==="string" ? name.trim().length>0 : name&&typeof name==="object"&&Object.values(name).some(v=>typeof v==="string"&&v.trim().length>0);
   if(!valid)return "Each professional profile needs a name.";
  }
 }
 return null;
}

export function safeHttpUrl(value,max=500) {
 const raw=clean(value,max);
 if(!raw)return "";
 try {
  const parsed=new URL(raw);
  if(!["https:","http:"].includes(parsed.protocol)||parsed.username||parsed.password)return null;
  return parsed.toString();
 } catch { return null; }
}
