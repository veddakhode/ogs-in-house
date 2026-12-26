(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = value => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);
  const plans = [
    {id:"addon",index:"01",name:"Compliance Add-on",audience:"For facilities with an existing website",setup:3999,annual:5999,monthly:599,items:["Standalone trilingual tariff page","Branded subdomain connection guidance","Print-ready tariff QR standee design","Up to 25 services or tests","One quarterly content update"],detail:"A focused tariff experience that connects to the facility’s existing website.",sections:["Standalone tariff microsite","Up to 25 approved tariff entries","English, Marathi and Hindi content structure","QR artwork for reception","Quarterly update allowance"],not:["No full website redesign","No appointment or patient-record system"]},
    {id:"clinic",index:"02",name:"Essential Care",audience:"For solo clinics and dispensaries",setup:4999,annual:7999,monthly:799,items:["Editorial one-page clinic website","Clinic profile, timings and directions","Trilingual content structure","Call, WhatsApp and Maps actions","Up to 30 service entries"],detail:"A calm, informative web presence for independent practices.",sections:["Clinic introduction and care philosophy","Doctor profile supplied by the facility","OPD timings and contact details","Up to 30 service and consultation entries","Mobile-first layout and enquiry actions"],not:["No patient login or medical records","No online payments unless separately scoped"]},
    {id:"lab",index:"03",name:"Clinic Growth",audience:"For pathology labs and polyclinics",setup:11999,annual:14999,monthly:1499,featured:true,items:["Multi-section diagnostics website","Test categories and packages","Interactive estimate builder","Home collection information section","Up to 60 approved entries"],detail:"A structured digital catalogue for diagnostics, packages and multi-specialty services.",sections:["Laboratory and polyclinic overview","Searchable service and test categories","Up to 60 approved test or service entries","Optional estimate builder using published sample tariffs","Home collection information and contact actions","Up to two facility-approved professional profiles"],not:["Estimate is informational, not a final bill","No test booking or report delivery in the base plan"]},
    {id:"hospital",index:"04",name:"Hospital Partner",audience:"For nursing homes and multispecialty hospitals",setup:21999,annual:29999,monthly:2999,items:["Multi-department website structure","OPD, diagnostics, rooms and services","Department and specialist directories","Up to 150 approved entries","Expanded support and handover"],detail:"A fuller information architecture for facilities with multiple departments and patient touchpoints.",sections:["Hospital overview and department navigation","OPD, diagnostics, room and service categories","Up to 150 approved entries","Facility-approved specialist profiles","Insurance and administrative information panel","Expanded content sections and staff handover"],not:["No EMR, HIS or patient portal by default","No emergency dispatch or clinical triage function"]}
  ];
  const comparison = [
    ["Tariff / service entry allowance","25","30","60","150"],
    ["English, Marathi and Hindi structure","✓","✓","✓","✓"],
    ["Standalone tariff microsite","✓","—","—","—"],
    ["Clinic profile and timings","—","✓","✓","✓"],
    ["Searchable test/service catalogue","Basic","Basic","✓","✓"],
    ["Estimate builder","—","—","✓","✓"],
    ["Packages and collection information","—","—","✓","✓"],
    ["Department navigation","—","—","—","✓"],
    ["Specialist profiles","—","1","Up to 2","As scoped"],
    ["Reception QR artwork","✓","✓","✓","✓"],
    ["Patient record management","Not included","Not included","Not included","Not included"]
  ];
  const categoryCopy = {
    addon:{eyebrow:"Existing website enhancement",headline:"Your tariff information, clearly organised.",lead:"A dedicated, multilingual tariff page that can sit alongside the website you already use.",blocks:[["Tariff catalogue","Keep consultation, procedure and diagnostic charges grouped in a searchable list."],["Language access","Provide English, Marathi and Hindi versions of approved public information."],["Reception QR artwork","Give visitors a simple route from a counter display to the online tariff page."]]},
    clinic:{eyebrow:"Independent practice website",headline:"A thoughtful first impression for your practice.",lead:"A concise clinic website that helps visitors understand your practice, find essential information and contact your team.",blocks:[["Practice profile","Introduce the clinic and publish facility-approved doctor information."],["Clinic information","Make timings, address, directions and contact options easy to find."],["Service overview","Present approved consultation and service information in clear categories."]]},
    lab:{eyebrow:"Diagnostics and polyclinic website",headline:"Make a complex service catalogue easier to navigate.",lead:"A richer website structure for laboratories and polyclinics, with searchable services and an illustrative estimate builder.",blocks:[["Diagnostic catalogue","Organise investigations and services by category with search and filters."],["Health packages","Give approved packages their own clear descriptions and inclusions."],["Estimate builder","Allow visitors to select example items and calculate an indicative total."]]},
    hospital:{eyebrow:"Hospital and nursing home website",headline:"A structured digital home for every department.",lead:"A multi-section information experience for hospitals, with department navigation, specialist information and service categories.",blocks:[["Department directory","Give OPD, diagnostics, rooms and services clear places in the navigation."],["Facility information","Present hospital contact information, visitor guidance and approved policies."],["Specialist directory","Organise facility-approved professional profiles and department affiliations."]]}
  };
  const sampleItems = [
    {name:"General consultation",group:"Consultation",price:400},
    {name:"Specialist consultation",group:"Consultation",price:700},
    {name:"Complete blood count (CBC)",group:"Laboratory",price:350},
    {name:"Blood glucose test",group:"Laboratory",price:120},
    {name:"Thyroid profile",group:"Laboratory",price:550},
    {name:"Lipid profile",group:"Laboratory",price:650},
    {name:"ECG",group:"Diagnostics",price:300},
    {name:"General ward room (per day)",group:"Rooms",price:1800},
    {name:"Private room (per day)",group:"Rooms",price:3500},
    {name:"Health screening package",group:"Packages",price:1499}
  ];
  let billing = "annual";
  let selected = new Set();
  let activeLanguage = "en";
  let client = null;
  function planLink(id) { return "demos/"+id+"/"; }
  function renderPlans() {
    const grid=$("#plans-grid"); if(!grid)return;
    grid.innerHTML=plans.map(p=>`<article class="plan-card reveal ${p.featured?"featured":""}">${p.featured?'<span class="pill">Most selected</span>':""}<span class="plan-index">PLAN / ${p.index}</span><h3>${p.name}</h3><p class="plan-audience">${p.audience}</p><div class="price-line"><div class="price-main">${money(p.setup)}</div><div class="price-caption">One-time setup fee</div><div class="maintenance">+ ${money(billing==="annual"?p.annual:p.monthly)} / ${billing==="annual"?"year":"month"}<small>${billing==="annual"?"Annual maintenance":"Monthly maintenance"}</small></div></div><ul class="feature-list">${p.items.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul><div class="plan-actions"><a class="button button-dark" href="${planLink(p.id)}">Explore this plan <span>→</span></a><a href="${planLink(p.id)}#enquiry">Discuss this option ↗</a></div></article>`).join("");
    $("#billing-note").textContent=billing==="annual"?"Annual billing is shown as a single yearly amount.":"Monthly maintenance is billed monthly; setup is separate.";
  }
  function renderComparison() {
    const body=$("#comparison-body"); if(!body)return;
    body.innerHTML=comparison.map(row=>"<tr>"+row.map((cell,i)=>`<td class="${i?"":""}">${i&&cell==="✓"?'<span class="check">✓</span>':i&&cell==="—"?'<span class="dash">—</span>':esc(cell)}</td>`).join("")+"</tr>").join("");
  }
  function toast(message) {
    let el=$("#app-toast"); if(!el){el=document.createElement("div");el.id="app-toast";el.className="toast";document.body.append(el)}
    el.textContent=message; clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.remove(),3200);
  }
  async function api(path, options={}) {
    const response=await fetch(path,{...options,headers:{"Content-Type":"application/json",...(options.headers||{})}});
    const data=await response.json().catch(()=>({error:"The server returned an unreadable response."}));
    if(!response.ok)throw new Error(data.error||"Request failed ("+response.status+").");
    return data;
  }
  function initHome() {
    renderPlans(); renderComparison(); $("#year").textContent=new Date().getFullYear();
    $$("[data-billing]").forEach(btn=>btn.addEventListener("click",()=>{$$("[data-billing]").forEach(x=>x.classList.toggle("active",x===btn));billing=btn.dataset.billing;renderPlans()}));
    const toggle=$(".menu-toggle"); toggle?.addEventListener("click",()=>{$(".main-nav").classList.toggle("open");toggle.setAttribute("aria-expanded",String($(".main-nav").classList.contains("open")))});
    $$(".main-nav a").forEach(a=>a.addEventListener("click",()=>$(".main-nav").classList.remove("open")));
    $("#enquiry-form")?.addEventListener("submit",submitEnquiry);
  }
  async function submitEnquiry(event) {
    event.preventDefault(); const form=event.currentTarget, status=$("#form-status"), button=$("button[type=submit]",form);
    if(!form.reportValidity())return;
    const values=Object.fromEntries(new FormData(form).entries());
    if(values.website)return;
    if(!values.consent){status.textContent="Please confirm that we may contact you.";return}
    delete values.consent; button.disabled=true; button.textContent="Sending…"; status.textContent="Submitting your enquiry securely.";
    try { await api("/api/public/inquiries",{method:"POST",body:JSON.stringify({...values,plan: new URLSearchParams(location.search).get("plan")||""})}); form.reset();status.textContent="Thank you. Your enquiry has been received.";toast("Enquiry received successfully."); }
    catch(error){status.textContent=error.message+" You can contact the studio directly using your usual contact channel."; }
    finally{button.disabled=false;button.innerHTML='Send enquiry <span>↗</span>';}
  }
  async function loadClient() {
    const slug=new URLSearchParams(location.search).get("client");
    if(!slug)return null;
    try{return await api("/api/public/clients/"+encodeURIComponent(slug))}catch(error){toast("This personalized client preview is unavailable. Showing the standard demonstration.");return null}
  }
  function demoHeader(tier) {
    return `<header class="demo-header"><a class="brand" href="../../"><span class="brand-mark">OG</span><span><strong>OGs In-House</strong><small>Plan demonstration</small></span></a><nav class="demo-nav"><a class="back-link" href="../../">← All plans</a><a href="../../#plans">Pricing</a><a href="../../#enquiry">Contact</a><button data-language="en" class="active">EN</button><button data-language="mr">मराठी</button><button data-language="hi">हिंदी</button></nav></header>`;
  }
  function getClientLabel(){return client?.name||"Illustrative Facility";}
  function renderDoctors() {
    const people=client?.content?.doctors||[];
    if(!people.length)return '<div class="sample-banner">Doctor and specialist profiles are intentionally omitted from this generic preview. Add real, facility-approved profiles through the studio admin panel.</div>';
    return '<div class="demo-grid">'+people.map(person=>`<article class="demo-panel"><small>Facility-provided profile</small><h3>${esc(person.name)}</h3><p>${esc(person.qualification||"")}</p><p>${esc(person.department||"")}</p></article>`).join("")+'</div>';
  }
  function tariffTable() {
    const custom=client?.content?.services;
    const rows=Array.isArray(custom)&&custom.length?custom:sampleItems;
    const isSample=!(Array.isArray(custom)&&custom.length);
    return `<section class="demo-section" id="services"><p class="eyebrow"><span></span> Public service information</p><h2>Services and indicative tariffs</h2>${isSample?'<div class="sample-banner"><strong>Illustrative sample data only.</strong> These names and prices are not a real clinic tariff. Replace them with written, facility-approved information before publication or patient use.</div>':""}<div class="rate-actions"><input id="rate-search" type="search" placeholder="Search services…"><span id="rate-count"></span></div><div class="table-scroll"><table class="sample-data"><thead><tr><th>Service</th><th>Category</th><th>Price</th><th>Estimate</th></tr></thead><tbody id="rate-rows"></tbody></table></div><div class="estimator"><div><small>Selected items · indicative total</small><br><strong id="estimate-total">₹0</strong></div><button id="clear-estimate" type="button">Clear selection</button></div><p class="fine-print">An estimate is not a quotation or final bill. Actual charges, exclusions, taxes and clinical decisions must be confirmed directly with the facility.</p></section>`;
  }
  function buildRateRows(filter="") {
    const custom=client?.content?.services;
    const rows=Array.isArray(custom)&&custom.length?custom:sampleItems;
    const filtered=rows.filter(item=>(String(item.name||"")+" "+String(item.category||item.group||"")).toLowerCase().includes(filter.toLowerCase()));
    $("#rate-rows").innerHTML=filtered.map((item,index)=>{const key=String(item.id||item.name||index);const price=Number(item.price||0);return `<tr><td>${esc(item.name)}</td><td>${esc(item.category||item.group||"Service")}</td><td>${money(price)}</td><td><button type="button" data-select-item="${esc(key)}" data-price="${price}" aria-pressed="${selected.has(key)}">${selected.has(key)?"Added":"Add +"}</button></td></tr>`}).join("")||'<tr><td colspan="4">No matching services were found.</td></tr>';
    $("#rate-count").textContent=filtered.length+" items";
    $$("[data-select-item]").forEach(btn=>btn.addEventListener("click",()=>{const key=btn.dataset.selectItem;selected.has(key)?selected.delete(key):selected.add(key);updateEstimate();buildRateRows($("#rate-search").value)}));
  }
  function updateEstimate(){
    const rows=client?.content?.services?.length?client.content.services:sampleItems;
    const total=rows.reduce((sum,item,index)=>sum+(selected.has(String(item.id||item.name||index))?Number(item.price)||0:0),0);
    const out=$("#estimate-total");if(out)out.textContent=money(total);
  }
  function renderDemo(tier) {
    const p=plans.find(x=>x.id===tier)||plans[1], copy=categoryCopy[tier];
    const facility=getClientLabel(), content=client?.content||{};
    const imageRoot=document.body.dataset.assetRoot||"assets";
    const heroImage=tier==="hospital"?imageRoot+"/hospital-hero.jpg":tier==="clinic"?imageRoot+"/dr-deshmukh.jpg":tier==="lab"?imageRoot+"/dr-kulkarni.jpg":"";
    const price=money(p.setup);
    const customLead=content.tagline||copy.lead;
    const extra=tier==="hospital"?'<div class="demo-section"><p class="eyebrow"><span></span> Departments</p><h2>Information, organised by department.</h2><div class="demo-grid"><article class="demo-panel"><small>01 / Outpatient</small><h3>OPD & consultations</h3><p>Department details, schedules and approved consultation information.</p></article><article class="demo-panel"><small>02 / Diagnostics</small><h3>Laboratory & imaging</h3><p>Diagnostic categories, preparation guidance and contact information.</p></article><article class="demo-panel"><small>03 / Inpatient</small><h3>Rooms & facilities</h3><p>Approved room categories, facility amenities and visitor guidance.</p></article></div></div>':tier==="lab"?'<div class="demo-section"><p class="eyebrow"><span></span> Additional capability</p><h2>Packages and collection information.</h2><div class="demo-grid"><article class="demo-panel"><small>Service information</small><h3>Health packages</h3><p>Approved package inclusions and pricing can be displayed here.</p></article><article class="demo-panel"><small>Convenience</small><h3>Home collection</h3><p>Explain coverage, available times and how to contact the collection team.</p></article><article class="demo-panel"><small>Workflow</small><h3>Estimate builder</h3><p>Select services in the catalogue to calculate an indicative sum.</p></article></div></div>':"";
    $("#app").innerHTML=demoHeader(tier)+`<main class="demo-container"><div class="demo-hero"><div><p class="eyebrow"><span></span> ${copy.eyebrow}</p><h1>${esc(facility)}<br><em>${esc(copy.headline)}</em></h1><p>${esc(customLead)}</p><div class="demo-badge">${p.name} · ${price} setup</div></div>${heroImage?`<img class="demo-photo" src="${esc(heroImage)}" alt="Illustrative healthcare setting; replace with approved facility photography" loading="lazy">`:'<div class="demo-panel"><small>Plan focus</small><h3>One clear purpose.</h3><p>'+esc(p.detail)+'</p></div>'}</div><div class="sample-banner"><strong>Demonstration preview.</strong> This is not a live healthcare provider website. All sample information, imagery and rates must be replaced and approved by the client before deployment. No medical advice or patient records are handled here.</div><section class="demo-section"><p class="eyebrow"><span></span> What this plan delivers</p><h2>${p.name}, in more detail.</h2><p>${esc(p.detail)}</p><div class="demo-grid">${copy.blocks.map((b,i)=>`<article class="demo-panel"><small>0${i+1} / Included area</small><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></article>`).join("")}</div></section>${extra}<section class="demo-section"><p class="eyebrow"><span></span> Content supplied by the facility</p><h2>Professional profiles</h2>${renderDoctors()}</section>${tier==="clinic"||tier==="lab"||tier==="hospital"?tariffTable():""}<section class="demo-section"><p class="eyebrow"><span></span> Scope at this level</p><h2>Included in this plan</h2><div class="demo-grid">${p.sections.map((x,i)=>`<article class="demo-panel"><small>INCLUDED / 0${i+1}</small><h3>${esc(x)}</h3><p>Configured using information reviewed and approved by your facility before launch.</p></article>`).join("")}</div></section><section class="demo-section"><p class="eyebrow"><span></span> Scope boundaries</p><h2>What is not included by default</h2><ul class="feature-list">${p.not.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul></section><section class="demo-contact" id="enquiry"><div><h2>Does this fit your facility?</h2><p class="muted">Return to the plan comparison or send a project enquiry.</p></div><a class="button button-dark" href="../../?plan=${tier}#enquiry">Discuss the ${p.name} plan ↗</a></section><p class="disclaimer">Illustrative proposal only. This page does not certify regulatory compliance. The healthcare provider is responsible for verifying applicable requirements and approving all clinical, professional and tariff information. No patient data should be entered.</p></main><footer class="site-footer"><div class="wrap footer-inner"><a href="../../">← Back to all OGs In-House plans</a><span>© ${new Date().getFullYear()} OGs In-House</span><a href="../../#enquiry">Contact studio ↗</a></div></footer>`;
    if($("#rate-rows")){buildRateRows();$("#rate-search").addEventListener("input",e=>buildRateRows(e.target.value));$("#clear-estimate").addEventListener("click",()=>{selected.clear();buildRateRows($("#rate-search").value);updateEstimate()})}
    $$("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{$$("[data-language]").forEach(x=>x.classList.toggle("active",x===btn));toast("Language content is managed in the approved facility profile. "+btn.dataset.language.toUpperCase()+" preview selection saved for this page.")}));
  }
  function init(){
    if(document.body.dataset.page==="home"){initHome();return}
    if(document.body.dataset.page==="demo"){
      const tier=document.body.dataset.tier;
      loadClient().then(data=>{client=data;renderDemo(tier)});
    }
  }
  document.addEventListener("DOMContentLoaded",init);
})();