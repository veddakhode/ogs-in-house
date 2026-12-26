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
    {name:{en:"General consultation",mr:"सामान्य तपासणी",hi:"सामान्य परामर्श"},group:{en:"Consultation",mr:"सल्लामसलत",hi:"परामर्श"},price:400},
    {name:{en:"Specialist consultation",mr:"तज्ज्ञ सल्ला",hi:"विशेषज्ञ परामर्श"},group:{en:"Consultation",mr:"सल्लामसलत",hi:"परामर्श"},price:700},
    {name:{en:"Complete blood count (CBC)",mr:"संपूर्ण रक्त तपासणी (CBC)",hi:"कम्प्लीट ब्लड काउंट (CBC)"},group:{en:"Laboratory",mr:"प्रयोगशाळा",hi:"प्रयोगशाला"},price:350},
    {name:{en:"Blood glucose test",mr:"रक्तातील साखर तपासणी",hi:"ब्लड शुगर जाँच"},group:{en:"Laboratory",mr:"प्रयोगशाळा",hi:"प्रयोगशाला"},price:120},
    {name:{en:"Thyroid profile",mr:"थायरॉईड तपासणी",hi:"थायरॉयड प्रोफाइल"},group:{en:"Laboratory",mr:"प्रयोगशाळा",hi:"प्रयोगशाला"},price:550},
    {name:{en:"Lipid profile",mr:"लिपिड प्रोफाइल",hi:"लिपिड प्रोफाइल"},group:{en:"Laboratory",mr:"प्रयोगशाळा",hi:"प्रयोगशाला"},price:650},
    {name:{en:"ECG",mr:"ईसीजी",hi:"ईसीजी"},group:{en:"Diagnostics",mr:"निदान",hi:"जाँच"},price:300},
    {name:{en:"General ward room (per day)",mr:"जनरल वॉर्ड (प्रति दिवस)",hi:"जनरल वार्ड (प्रति दिन)"},group:{en:"Rooms",mr:"खोल्या",hi:"कमरे"},price:1800},
    {name:{en:"Private room (per day)",mr:"खासगी खोली (प्रति दिवस)",hi:"प्राइवेट कमरा (प्रति दिन)"},group:{en:"Rooms",mr:"खोल्या",hi:"कमरे"},price:3500},
    {name:{en:"Health screening package",mr:"आरोग्य तपासणी पॅकेज",hi:"स्वास्थ्य जाँच पैकेज"},group:{en:"Packages",mr:"पॅकेज",hi:"पैकेज"},price:1499},
    {name:{en:"Diagnostic home collection",mr:"घरून नमुना संकलन",hi:"घर से नमूना संग्रह"},group:{en:"Diagnostics",mr:"निदान",hi:"जाँच"},price:150},
    {name:{en:"ICU bed (per day)",mr:"आयसीयू बेड (प्रति दिवस)",hi:"आईसीयू बेड (प्रति दिन)"},group:{en:"Rooms",mr:"खोल्या",hi:"कमरे"},price:7500},
    {name:{en:"Minor procedure — sample item",mr:"लहान प्रक्रिया — नमुना",hi:"छोटी प्रक्रिया — नमूना"},group:{en:"Procedures",mr:"प्रक्रिया",hi:"प्रक्रियाएँ"},price:2500},
    {name:{en:"Operation theatre charges — sample item",mr:"ऑपरेशन थिएटर शुल्क — नमुना",hi:"ऑपरेशन थिएटर शुल्क — नमूना"},group:{en:"Procedures",mr:"प्रक्रिया",hi:"प्रक्रियाएँ"},price:8000},
    {name:{en:"Maternity care package — sample item",mr:"मॅटर्निटी केअर पॅकेज — नमुना",hi:"मैटरनिटी केयर पैकेज — नमूना"},group:{en:"Packages",mr:"पॅकेज",hi:"पैकेज"},price:25000}
  ];
  let billing = "annual";
  let selected = new Set();
  let activeLanguage = "en";
  let activeTier = "clinic";
  const translations = {"en":{"demo":"Plan demonstration","allPlans":"All plans","pricing":"Pricing","contact":"Contact","preview":"Demonstration preview","previewText":"This is not a live healthcare provider website. Replace all sample information, imagery and rates with facility-approved content before deployment. No patient data is handled here.","included":"What this plan delivers","detail":"in more detail.","profiles":"Professional profiles","facilityProfiles":"Content supplied by the facility","services":"Services and indicative tariffs","search":"Search services…","estimate":"Selected items · indicative total","clear":"Clear selection","boundaries":"Scope boundaries","notIncluded":"What is not included by default","discuss":"Does this fit your facility?","discussText":"Return to the plan comparison or send a project enquiry.","estimateNote":"An estimate is not a quotation or final bill. Confirm actual charges and conditions directly with the facility.","includedLabel":"Included area","scope":"Configured using information reviewed and approved by your facility before launch.","sampleOnly":"Illustrative sample data only.","sampleOnlyText":"These names and prices are not a real clinic tariff. Replace them with written, facility-approved information before publication."},"mr":{"demo":"योजनेचे प्रात्यक्षिक","allPlans":"सर्व योजना","pricing":"किंमत","contact":"संपर्क","preview":"प्रात्यक्षिक पूर्वावलोकन","previewText":"ही प्रत्यक्ष आरोग्य सेवा संस्थेची वेबसाइट नाही. नमुना माहिती, छायाचित्रे आणि दर प्रत्यक्ष संस्थेने तपासून मंजूर केल्यानंतरच वापरावेत. येथे रुग्णांची माहिती घेतली जात नाही.","included":"या योजनेत काय मिळते","detail":"सविस्तर माहिती.","profiles":"डॉक्टर व तज्ज्ञांची माहिती","facilityProfiles":"संस्थेकडून पुरवलेली माहिती","services":"सेवा आणि अंदाजित दर","search":"सेवा शोधा…","estimate":"निवडलेल्या सेवा · अंदाजित एकूण","clear":"निवड काढा","boundaries":"कामाची मर्यादा","notIncluded":"मूळ योजनेत समाविष्ट नाही","discuss":"ही योजना तुमच्या संस्थेसाठी योग्य आहे का?","discussText":"सर्व योजनांची तुलना करा किंवा प्रकल्पाबद्दल चौकशी पाठवा.","estimateNote":"हा केवळ अंदाज आहे; अंतिम बिल नाही. प्रत्यक्ष शुल्क आणि अटी संस्थेकडून निश्चित करून घ्याव्यात.","includedLabel":"समाविष्ट विभाग","scope":"प्रकाशनापूर्वी संस्थेकडून तपासलेल्या आणि मंजूर केलेल्या माहितीनुसार तयार केले जाईल.","sampleOnly":"केवळ उदाहरणासाठी नमुना माहिती.","sampleOnlyText":"ही नावे आणि दर कोणत्याही प्रत्यक्ष क्लिनिकचे दरपत्रक नाहीत. प्रकाशित करण्यापूर्वी संस्थेची लेखी मंजुरी घ्या."},"hi":{"demo":"योजना प्रदर्शन","allPlans":"सभी योजनाएँ","pricing":"मूल्य","contact":"संपर्क","preview":"डेमो पूर्वावलोकन","previewText":"यह किसी वास्तविक स्वास्थ्य सेवा संस्थान की वेबसाइट नहीं है। नमूना जानकारी, चित्र और दरें संस्थान द्वारा जाँचकर स्वीकृत होने के बाद ही उपयोग करें। यहाँ मरीजों का डेटा एकत्र नहीं किया जाता।","included":"इस योजना में क्या शामिल है","detail":"विस्तार से.","profiles":"डॉक्टर और विशेषज्ञ प्रोफाइल","facilityProfiles":"संस्थान द्वारा दी गई जानकारी","services":"सेवाएँ और सांकेतिक शुल्क","search":"सेवाएँ खोजें…","estimate":"चुनी गई सेवाएँ · अनुमानित कुल","clear":"चयन हटाएँ","boundaries":"कार्य-सीमा","notIncluded":"डिफ़ॉल्ट रूप से शामिल नहीं","discuss":"क्या यह योजना आपके संस्थान के लिए सही है?","discussText":"सभी योजनाओं की तुलना करें या परियोजना की पूछताछ भेजें.","estimateNote":"यह केवल अनुमान है, अंतिम बिल नहीं। वास्तविक शुल्क और शर्तें संस्थान से सत्यापित करें.","includedLabel":"शामिल अनुभाग","scope":"लॉन्च से पहले संस्थान द्वारा जाँची और स्वीकृत जानकारी के आधार पर तैयार किया जाएगा।","sampleOnly":"केवल उदाहरण के लिए नमूना जानकारी।","sampleOnlyText":"ये नाम और दरें किसी वास्तविक क्लिनिक की दर सूची नहीं हैं। प्रकाशित करने से पहले संस्थान की लिखित स्वीकृति लें।"}};
  const translatedCopy = {"mr":{"addon":{"eyebrow":"विद्यमान वेबसाइटसाठी सुधारणा","headline":"तुमचे दरपत्रक स्पष्ट आणि व्यवस्थित.","lead":"तुमच्या सध्याच्या वेबसाइटसोबत जोडता येणारे स्वतंत्र बहुभाषिक दरपत्रक पृष्ठ.","blocks":[["दरपत्रक सूची","सल्लामसलत, प्रक्रिया आणि तपासण्यांचे शुल्क वर्गवारीनुसार दाखवा."],["भाषेची सुविधा","मंजूर माहिती मराठी, हिंदी आणि इंग्रजीमध्ये उपलब्ध करा."],["रिसेप्शन QR","काउंटरवरील QR द्वारे ऑनलाइन दरपत्रक सहज उघडता येईल."]]},"clinic":{"eyebrow":"स्वतंत्र क्लिनिक वेबसाइट","headline":"तुमच्या क्लिनिकची विश्वासार्ह डिजिटल ओळख.","lead":"क्लिनिकची माहिती, वेळा आणि संपर्क पर्याय सहज समजण्यासाठी सोपी वेबसाइट.","blocks":[["क्लिनिक परिचय","क्लिनिक आणि डॉक्टरांची संस्थेने मंजूर केलेली माहिती."],["वेळा व संपर्क","वेळा, पत्ता, नकाशा आणि संपर्क पर्याय सहज शोधता येतील."],["सेवांची माहिती","सल्लामसलत आणि सेवांचे शुल्क स्पष्ट वर्गवारीत."]]},"lab":{"eyebrow":"डायग्नोस्टिक लॅब आणि पॉलीक्लिनिक","headline":"तपासण्यांची मोठी सूची आता सहज वापरता येईल.","lead":"शोधता येणारी तपासणी सूची, पॅकेज माहिती आणि अंदाजित खर्च मोजण्याची सुविधा.","blocks":[["तपासणी सूची","तपासण्या व सेवांचे वर्गीकरण आणि शोध सुविधा."],["आरोग्य पॅकेज","मंजूर पॅकेजमधील घटक आणि शुल्क स्पष्ट दाखवा."],["खर्च अंदाज","निवडलेल्या सेवांची अंदाजित बेरीज दाखवा."]]},"hospital":{"eyebrow":"रुग्णालय आणि नर्सिंग होम","headline":"प्रत्येक विभागासाठी स्वतंत्र डिजिटल जागा.","lead":"विभाग, तज्ज्ञ आणि सेवा यांची माहिती सुव्यवस्थित दाखवणारी बहुपृष्ठीय वेबसाइट.","blocks":[["विभाग निर्देशिका","OPD, डायग्नोस्टिक्स, खोल्या आणि सेवांसाठी स्पष्ट नेव्हिगेशन."],["रुग्णालय माहिती","संपर्क, भेटीविषयक सूचना आणि मंजूर धोरणे."],["तज्ज्ञ निर्देशिका","संस्थेने मंजूर केलेली डॉक्टर व विभागांची माहिती."]]}},"hi":{"addon":{"eyebrow":"मौजूदा वेबसाइट के लिए सुविधा","headline":"टैरिफ जानकारी, साफ़ और व्यवस्थित.","lead":"आपकी मौजूदा वेबसाइट के साथ जुड़ने वाला अलग बहुभाषी टैरिफ पेज.","blocks":[["टैरिफ सूची","परामर्श, प्रक्रियाओं और जाँचों के शुल्क श्रेणी के अनुसार दिखाएँ."],["भाषा सुविधा","स्वीकृत जानकारी हिंदी, मराठी और अंग्रेज़ी में उपलब्ध करें."],["रिसेप्शन QR","काउंटर पर QR से ऑनलाइन टैरिफ आसानी से खुलेगा."]]},"clinic":{"eyebrow":"स्वतंत्र क्लिनिक वेबसाइट","headline":"आपके क्लिनिक की भरोसेमंद डिजिटल पहचान.","lead":"क्लिनिक की जानकारी, समय और संपर्क विकल्प आसानी से समझने वाली वेबसाइट.","blocks":[["क्लिनिक परिचय","क्लिनिक और डॉक्टर की संस्थान द्वारा स्वीकृत जानकारी."],["समय और संपर्क","समय, पता, दिशा और संपर्क विकल्प आसानी से मिलें."],["सेवाओं की जानकारी","परामर्श और सेवाओं के शुल्क साफ़ श्रेणियों में."]]},"lab":{"eyebrow":"डायग्नोस्टिक लैब और पॉलीक्लिनिक","headline":"जाँचों की बड़ी सूची, अब आसान अनुभव.","lead":"खोजने योग्य जाँच सूची, पैकेज जानकारी और अनुमानित खर्च कैलकुलेटर.","blocks":[["जाँच सूची","जाँच और सेवाओं की श्रेणियाँ तथा खोज सुविधा."],["हेल्थ पैकेज","स्वीकृत पैकेज की जानकारी और शुल्क स्पष्ट दिखाएँ."],["खर्च अनुमान","चुनी गई सेवाओं का अनुमानित कुल दिखाएँ."]]},"hospital":{"eyebrow":"अस्पताल और नर्सिंग होम","headline":"हर विभाग के लिए अलग डिजिटल स्थान.","lead":"विभागों, विशेषज्ञों और सेवाओं को व्यवस्थित दिखाने वाली बहु-पृष्ठ वेबसाइट.","blocks":[["विभाग सूची","OPD, डायग्नोस्टिक्स, कमरे और सेवाओं के लिए स्पष्ट नेविगेशन."],["अस्पताल जानकारी","संपर्क, आगंतुक निर्देश और स्वीकृत नीतियाँ."],["विशेषज्ञ सूची","संस्थान द्वारा स्वीकृत डॉक्टर और विभाग की जानकारी."]]}}};
  const t = key => translations[activeLanguage]?.[key] || translations.en[key] || key;
  const localValue = value => value && typeof value === "object" ? (value[activeLanguage] || value.en || Object.values(value)[0] || "") : (value ?? "");
  let client = null;
  function planLink(id) { return "demos/"+id+"/" + (client?.slug ? "?client="+encodeURIComponent(client.slug) : ""); }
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
    loadClient().then(data=>{if(!data?.client)return;client=data.client;const banner=document.createElement("aside");banner.className="client-context wrap";banner.innerHTML=`<span>PERSONALISED PREVIEW</span><strong>Prepared for ${esc(client.name)}</strong><small>${esc(client.area||"")} · Review the plan details below.</small>`;$("#plans")?.before(banner);renderPlans();const form=$("#enquiry-form");if(form?.elements.clinicName)form.elements.clinicName.value=client.name;if(form?.elements.facilityType){const map={existing:"existing",clinic:"clinic",lab:"lab",hospital:"hospital"};form.elements.facilityType.value=map[client.facilityType]||"";}});
  }
  async function submitEnquiry(event) {
    event.preventDefault(); const form=event.currentTarget, status=$("#form-status"), button=$("button[type=submit]",form);
    if(!form.reportValidity())return;
    const values=Object.fromEntries(new FormData(form).entries());
    if(values.website)return;
    if(!values.consent){status.textContent="Please confirm that we may contact you.";return}
    const consent=values.consent==="on"; delete values.consent; button.disabled=true; button.textContent="Sending…"; status.textContent="Submitting your enquiry securely.";
    try { await api("/api/public/inquiries",{method:"POST",body:JSON.stringify({...values,consent,plan: new URLSearchParams(location.search).get("plan")||""})}); form.reset();status.textContent="Thank you. Your enquiry has been received.";toast("Enquiry received successfully."); }
    catch(error){status.textContent=error.message+" You can contact the studio directly using your usual contact channel."; }
    finally{button.disabled=false;button.innerHTML='Send enquiry <span>↗</span>';}
  }
  async function loadClient() {
    const slug=new URLSearchParams(location.search).get("client");
    if(!slug)return null;
    try{return await api("/api/public/clients/"+encodeURIComponent(slug))}catch(error){toast("This personalized client preview is unavailable. Showing the standard demonstration.");return null}
  }
  function demoHeader(tier) {
    return `<header class="demo-header"><a class="brand" href="../../"><span class="brand-mark">OG</span><span><strong>OGs In-House</strong><small>${t("demo")}</small></span></a><nav class="demo-nav"><a class="back-link" href="../../">← ${t("allPlans")}</a><a href="../../#plans">${t("pricing")}</a><a href="../../#enquiry">${t("contact")}</a><button data-language="en" class="${activeLanguage==="en"?"active":""}">EN</button><button data-language="mr" class="${activeLanguage==="mr"?"active":""}">मराठी</button><button data-language="hi" class="${activeLanguage==="hi"?"active":""}">हिंदी</button></nav></header>`;
  }
  function getClientLabel(){return client?.name||"Illustrative Facility";}
  function renderDoctors() {
    const people=client?.content?.doctors||[];
    if(!people.length)return '<div class="sample-banner">Doctor and specialist profiles are intentionally omitted from this generic preview. Add real, facility-approved profiles through the studio admin panel.</div>';
    return '<div class="demo-grid">'+people.map(person=>`<article class="demo-panel"><small>${t("facilityProfiles")}</small><h3>${esc(localValue(person.name))}</h3><p>${esc(localValue(person.qualification||""))}</p><p>${esc(localValue(person.department||""))}</p></article>`).join("")+'</div>';
  }
  function rateItems() {
    const custom=client?.content?.services;
    if(Array.isArray(custom)&&custom.length)return custom;
    const groups={addon:["Consultation","Laboratory","Diagnostics","Rooms","Packages","Procedures"],clinic:["Consultation"],lab:["Consultation","Laboratory","Diagnostics","Packages"],hospital:["Consultation","Laboratory","Diagnostics","Rooms","Packages","Procedures"]};
    return sampleItems.filter(item=>(groups[activeTier]||groups.clinic).includes(item.group?.en||item.group));
  }
  function tariffTable(withEstimator=false) {
    const rows=rateItems();
    const isSample=!(Array.isArray(custom)&&custom.length);
    return `<section class="demo-section" id="services"><p class="eyebrow"><span></span> ${activeLanguage==="mr"?"सार्वजनिक सेवा माहिती":activeLanguage==="hi"?"सार्वजनिक सेवा जानकारी":"Public service information"}</p><h2>${t("services")}</h2>${isSample?`<div class="sample-banner"><strong>${t("sampleOnly")}</strong> ${t("sampleOnlyText")}</div>`:""}<div class="rate-actions"><input id="rate-search" type="search" placeholder="${t("search")}"><span id="rate-count"></span></div><div class="table-scroll"><table class="sample-data"><thead><tr><th>${activeLanguage==="mr"?"सेवा":activeLanguage==="hi"?"सेवा":"Service"}</th><th>${activeLanguage==="mr"?"विभाग":activeLanguage==="hi"?"श्रेणी":"Category"}</th><th>${activeLanguage==="mr"?"शुल्क":activeLanguage==="hi"?"शुल्क":"Price"}</th>${withEstimator?(activeLanguage==="mr"?"<th>निवड</th>":activeLanguage==="hi"?"<th>चुनें</th>":"<th>Estimate</th>"):""}</tr></thead><tbody id="rate-rows"></tbody></table></div>${withEstimator?`<div class="estimator"><div><small>${t("estimate")}</small><br><strong id="estimate-total">₹0</strong></div><button id="clear-estimate" type="button">${t("clear")}</button></div><p class="fine-print">${t("estimateNote")}</p>`:""}</section>`;
  }
  function buildRateRows(filter="", withEstimator=false) {
    const rows=rateItems();
    const filtered=rows.filter(item=>(String(localValue(item.name)||"")+" "+String(localValue(item.category||item.group||""))).toLowerCase().includes(filter.toLowerCase()));
    $("#rate-rows").innerHTML=filtered.map((item,index)=>{const key=String(item.id||localValue(item.name)||index);const price=Number(item.price||0);return `<tr><td>${esc(localValue(item.name))}</td><td>${esc(localValue(item.category||item.group||"Service"))}</td><td>${money(price)}</td>${withEstimator?`<td><button type="button" data-select-item="${esc(key)}" data-price="${price}" aria-pressed="${selected.has(key)}">${selected.has(key)?"Added":"Add +"}</button></td>`:""}</tr>`}).join("")||'<tr><td colspan="4">No matching services were found.</td></tr>';
    $("#rate-count").textContent=filtered.length+" items";
    $$("[data-select-item]").forEach(btn=>btn.addEventListener("click",()=>{const key=btn.dataset.selectItem;selected.has(key)?selected.delete(key):selected.add(key);updateEstimate();buildRateRows($("#rate-search").value, withEstimator)}));
  }
  function updateEstimate(){
    const rows=rateItems();
    const total=rows.reduce((sum,item,index)=>sum+(selected.has(String(item.id||localValue(item.name)||index))?Number(item.price)||0:0),0);
    const out=$("#estimate-total");if(out)out.textContent=money(total);
  }
  function renderDemo(tier) {
    activeTier=tier;
    const p=plans.find(x=>x.id===tier)||plans[1], copy=translatedCopy[activeLanguage]?.[tier] || categoryCopy[tier];
    const facility=getClientLabel(), content=client?.content||{};
    const imageRoot=document.body.dataset.assetRoot||"assets";
    const heroImage=tier==="hospital"?imageRoot+"/hospital-hero.jpg":tier==="clinic"?imageRoot+"/dr-deshmukh.jpg":tier==="lab"?imageRoot+"/dr-kulkarni.jpg":"";
    const price=money(p.setup);
    const customLead=localValue(content.tagline)||copy.lead;
    const phone=String(client?.phone||"").replace(/[^+0-9]/g,"");
    const whatsapp=String(client?.whatsapp||"").replace(/[^0-9]/g,"");
    const contactLinks=(phone||whatsapp)?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:9px;">${phone?`<a class="button button-outline" href="tel:${esc(phone)}">Call facility</a>`:""}${whatsapp?`<a class="button button-dark" href="https://wa.me/${esc(whatsapp)}" target="_blank" rel="noopener">WhatsApp facility ↗</a>`:""}</div>`:"";
    const extra=tier==="hospital"?'<div class="demo-section"><p class="eyebrow"><span></span> Departments</p><h2>Information, organised by department.</h2><div class="demo-grid"><article class="demo-panel"><small>01 / Outpatient</small><h3>OPD & consultations</h3><p>Department details, schedules and approved consultation information.</p></article><article class="demo-panel"><small>02 / Diagnostics</small><h3>Laboratory & imaging</h3><p>Diagnostic categories, preparation guidance and contact information.</p></article><article class="demo-panel"><small>03 / Inpatient</small><h3>Rooms & facilities</h3><p>Approved room categories, facility amenities and visitor guidance.</p></article></div></div>':tier==="lab"?'<div class="demo-section"><p class="eyebrow"><span></span> Additional capability</p><h2>Packages and collection information.</h2><div class="demo-grid"><article class="demo-panel"><small>Service information</small><h3>Health packages</h3><p>Approved package inclusions and pricing can be displayed here.</p></article><article class="demo-panel"><small>Convenience</small><h3>Home collection</h3><p>Explain coverage, available times and how to contact the collection team.</p></article><article class="demo-panel"><small>Workflow</small><h3>Estimate builder</h3><p>Select services in the catalogue to calculate an indicative sum.</p></article></div></div>':"";
    $("#app").innerHTML=demoHeader(tier)+`<main class="demo-container"><div class="demo-hero"><div><p class="eyebrow"><span></span> ${copy.eyebrow}</p><h1>${esc(facility)}<br><em>${esc(copy.headline)}</em></h1><p>${esc(customLead)}</p><div class="demo-badge">${p.name} · ${price} setup</div></div>${heroImage?`<img class="demo-photo" src="${esc(heroImage)}" alt="Illustrative healthcare setting; replace with approved facility photography" loading="lazy">`:'<div class="demo-panel"><small>Plan focus</small><h3>One clear purpose.</h3><p>'+esc(p.detail)+'</p></div>'}</div><div class="sample-banner"><strong>${t("preview")}.</strong> ${t("previewText")}</div><section class="demo-section"><p class="eyebrow"><span></span> ${t("included")}</p><h2>${p.name}, ${t("detail")}</h2><p>${esc(p.detail)}</p><div class="demo-grid">${copy.blocks.map((b,i)=>`<article class="demo-panel"><small>0${i+1} / ${t("includedLabel")}</small><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></article>`).join("")}</div></section>${extra}<section class="demo-section"><p class="eyebrow"><span></span> ${t("facilityProfiles")}</p><h2>${t("profiles")}</h2>${renderDoctors()}</section>${tier==="addon"||tier==="clinic"||tier==="lab"||tier==="hospital"?tariffTable(tier==="lab"||tier==="hospital"):""}<section class="demo-section"><p class="eyebrow"><span></span> Scope at this level</p><h2>${t("included")}</h2><div class="demo-grid">${p.sections.map((x,i)=>`<article class="demo-panel"><small>${t("includedLabel").toUpperCase()} / 0${i+1}</small><h3>${esc(x)}</h3><p>${t("scope")}</p></article>`).join("")}</div></section><section class="demo-section"><p class="eyebrow"><span></span> ${t("boundaries")}</p><h2>${t("notIncluded")}</h2><ul class="feature-list">${p.not.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul></section><section class="demo-contact" id="enquiry"><div><h2>${t("discuss")}</h2><p class="muted">${t("discussText")}</p></div><div>${contactLinks}<a class="button button-dark" href="../../?plan=${tier}${client?.slug?"&client="+encodeURIComponent(client.slug):""}#enquiry">Discuss the ${p.name} plan ↗</a></div></section><p class="disclaimer">Illustrative proposal only. This page does not certify regulatory compliance. The healthcare provider is responsible for verifying applicable requirements and approving all clinical, professional and tariff information. No patient data should be entered.</p></main><footer class="site-footer"><div class="wrap footer-inner"><a href="../../">← Back to all OGs In-House plans</a><span>© ${new Date().getFullYear()} OGs In-House</span><a href="../../#enquiry">Contact studio ↗</a></div></footer>`;
    if($("#rate-rows")){const useEstimator=tier==="lab"||tier==="hospital";buildRateRows("",useEstimator);$("#rate-search").addEventListener("input",e=>buildRateRows(e.target.value,useEstimator));$("#clear-estimate")?.addEventListener("click",()=>{selected.clear();buildRateRows($("#rate-search").value,useEstimator);updateEstimate()})}
    $$("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{activeLanguage=btn.dataset.language;document.documentElement.lang=activeLanguage;selected.clear();renderDemo(tier)}));
  }
  function init(){
    if(document.body.dataset.page==="home"){initHome();return}
    if(document.body.dataset.page==="demo"){
      const tier=document.body.dataset.tier;
      loadClient().then(data=>{client=data?.client||null;renderDemo(tier)});
    }
  }
  document.addEventListener("DOMContentLoaded",init);
})();