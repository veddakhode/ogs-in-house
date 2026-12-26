(() => {
"use strict";
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let token="",editingId=null;
async function request(path,options={}){const r=await fetch(path,{...options,headers:{"Content-Type":"application/json","Authorization":"Bearer "+token,...(options.headers||{})}});const d=await r.json().catch(()=>({error:"Bad response"}));if(!r.ok)throw Error(d.error||"Request failed");return d}
function status(msg){$("#admin-status").textContent=msg}
function table(rows,headers){return "<div class='table-scroll'><table class='admin-list'><thead><tr>"+headers.map(x=>"<th>"+x+"</th>").join("")+"</tr></thead><tbody>"+rows+"</tbody></table></div>"}
let currentClients=[];
async function refresh(){
 const [clients,inquiries]=await Promise.all([request("/api/admin/clients"),request("/api/admin/inquiries")]);
 currentClients=clients.clients.filter(c=>c.status==="active");
 $("#client-list").innerHTML=table(currentClients.map(c=>"<tr><td>"+esc(c.name)+"</td><td>"+esc(c.facility_type)+"</td><td>"+esc(c.plan_tier)+"</td><td>"+esc(c.slug)+"</td><td><a href='../?client="+encodeURIComponent(c.slug)+"' target='_blank' rel='noopener'>Preview ↗</a></td><td><button data-edit='"+c.id+"'>Edit</button> <button data-copy='"+esc(c.slug)+"' data-plan='"+esc(c.plan_tier)+"'>Copy link</button> <button data-archive='"+c.id+"'>Archive</button></td></tr>").join(""),["Facility","Type","Plan","Slug","Preview","Actions"]);
 $("#inquiry-list").innerHTML=table(inquiries.inquiries.map(i=>"<tr><td>"+esc(i.created_at)+"</td><td>"+esc(i.clinic_name)+"</td><td>"+esc(i.contact_name)+"</td><td>"+esc(i.phone)+"</td><td>"+esc(i.facility_type)+"</td><td>"+esc(i.message||"")+"</td><td><button data-delete-inquiry="+i.id+">Delete</button></td></tr>").join(""),["Received","Facility","Contact","Phone","Type","Message","Action"]);
 document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{const url=new URL("../?client="+encodeURIComponent(b.dataset.copy)+"#plans",location.href).href;navigator.clipboard?.writeText(url).then(()=>b.textContent="Copied").catch(()=>{prompt("Copy personalized link",url)})});
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editClient(Number(b.dataset.edit)));
 document.querySelectorAll("[data-archive]").forEach(b=>b.onclick=async()=>{if(!confirm("Archive this facility profile? Its personalized public link will stop working."))return;try{await request("/api/admin/clients/"+b.dataset.archive,{method:"DELETE"});await refresh()}catch(e){$("#client-status").textContent=e.message}});
 document.querySelectorAll("[data-delete-inquiry]").forEach(b=>b.onclick=async()=>{if(!confirm("Permanently delete this enquiry and its contact details?"))return;try{await request("/api/admin/inquiries/"+b.dataset.deleteInquiry,{method:"DELETE"});await refresh()}catch(e){$("#admin-status").textContent=e.message}});
}
function editClient(id){
 const c=currentClients.find(x=>x.id===id);if(!c)return;editingId=id;
 const f=$("#client-form");for(const [name,value] of Object.entries({name:c.name,slug:c.slug,facilityType:c.facility_type,planTier:c.plan_tier,area:c.area,address:c.address,mapsUrl:c.maps_url,hours:c.hours,phone:c.phone,whatsapp:c.whatsapp,websiteUrl:c.website_url}))if(f.elements[name])f.elements[name].value=value||"";
 let content={};try{content=JSON.parse(c.content_json||"{}")}catch{}
 f.elements.tagline.value=content.tagline||"";
 f.elements.services.value=JSON.stringify(content.services||[],null,2);
 f.elements.doctors.value=JSON.stringify(content.doctors||[],null,2);
 f.querySelector("button[type=submit]").textContent="Update facility profile";
 $("#client-status").textContent="Editing "+c.name+" · Slug is fixed for existing shared links.";
 f.elements.slug.disabled=true;
}
$("#login-form").addEventListener("submit",async e=>{e.preventDefault();token=new FormData(e.target).get("token");try{await refresh();$("#login-panel").hidden=true;$("#admin-app").hidden=false;status("Signed in.")}catch(err){token="";status(err.message)}});

$("#logout").onclick=()=>{token="";$("#admin-app").hidden=true;$("#login-panel").hidden=false};
$("#client-form").addEventListener("submit",async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));let content={tagline:f.tagline};try{content.services=f.services?JSON.parse(f.services):[];content.doctors=f.doctors?JSON.parse(f.doctors):[]}catch{$("#client-status").textContent="Services and doctor data must be valid JSON.";return}const payload={name:f.name,slug:f.slug,facilityType:f.facilityType,planTier:f.planTier,area:f.area,address:f.address,mapsUrl:f.mapsUrl,hours:f.hours,phone:f.phone,whatsapp:f.whatsapp,websiteUrl:f.websiteUrl,content};try{const result=editingId?await request("/api/admin/clients/"+editingId,{method:"PUT",body:JSON.stringify(payload)}):await request("/api/admin/clients",{method:"POST",body:JSON.stringify(payload)});$("#client-status").textContent=(editingId?"Updated: ":"Created: ")+(result.client?.slug||f.slug);editingId=null;e.target.reset();f.elements.slug.disabled=false;f.querySelector("button[type=submit]").textContent="Save facility profile";await refresh()}catch(err){$("#client-status").textContent=err.message}});
})();