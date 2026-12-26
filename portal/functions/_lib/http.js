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
 const row=await env.DB.prepare("SELECT COUNT(*) AS n FROM rate_limits WHERE bucket=? AND created_at>?").bind(hash,cutoff).first();
 if(Number(row?.n||0)>=limit)return false;
 await env.DB.prepare("INSERT INTO rate_limits(bucket,created_at) VALUES(?,?)").bind(hash,now()).run();
 return true;
}
export const validSlug=s=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)&&s.length>=3&&s.length<=60;
export const parseJson=(text,fallback={})=>{try{return JSON.parse(text)}catch{return fallback}};
