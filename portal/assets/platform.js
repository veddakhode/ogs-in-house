(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = value => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);
  const plans = [
    {id:"addon",index:"01",name:"Compliance Add-on",audience:"For facilities with an existing website",setup:3999,annual:5999,monthly:599,items:["Standalone trilingual tariff microsite","Up to 25 approved tariff entries","Branded subdomain connection guidance","Print-ready reception QR PDF","Quarterly rate-card update"],detail:"A focused multilingual tariff experience that extends an existing website without a full redesign.",sections:["Standalone tariff microsite on an agreed subdomain","Up to 25 approved consultation, test or procedure entries","English, Marathi and Hindi content structure","Print-ready QR artwork for the reception desk","One quarterly rate-card update","Existing website remains unchanged"],not:["No full website redesign","No clinical appointment, patient record or payment system","Facility supplies the final approved tariffs and existing domain access"]},
    {id:"clinic",index:"02",name:"Essential Care",audience:"For solo clinics, dental practices and dispensaries",setup:4999,annual:7999,monthly:799,items:["Editorial one-page clinic website","Doctor profile and OPD timings","Up to 30 service entries","Call, WhatsApp and Maps actions","Trilingual content and QR PDF","One content update per month"],detail:"A complete, mobile-first information website for an independent practice, with the most important patient-facing details in one clear place.",sections:["One-page clinic introduction and care philosophy","One facility-approved doctor profile","OPD timings, address, directions and contact details","Up to 30 approved consultation and service entries","English, Marathi and Hindi content structure","Click-to-call, WhatsApp and Google Maps actions","Reception QR PDF and one content update per month"],not:["No patient login, medical records or online report portal","No online payments or appointment management unless separately scoped","Facility supplies and approves professional credentials and public copy"]},
    {id:"lab",index:"03",name:"Clinic Growth",audience:"For pathology laboratories and polyclinics",setup:11999,annual:14999,monthly:1499,featured:true,items:["Multi-section diagnostics website","Searchable catalogue up to 60 entries","Packages and estimate builder","Home collection information","One printed acrylic QR standee","Two camp banners + one launch reel"],detail:"A structured diagnostics and polyclinic website designed to make test catalogues, packages and collection information easier to browse.",sections:["Multi-section laboratory or polyclinic website","Searchable rate card with up to 60 approved tests or services","Category filters for investigations, procedures and packages","Interactive indicative estimate builder","Health-package and home-collection information","Up to two facility-approved professional profiles","One printed acrylic reception QR standee","Two facility-approved camp banners per year and one launch reel","Rate-update support with a 24-hour turnaround target"],not:["Estimate builder is informational, not a final bill or booking","No test booking, report delivery or patient record workflow","Update turnaround depends on complete, approved source information"]},
    {id:"hospital",index:"04",name:"Hospital Partner",audience:"For nursing homes and multispecialty hospitals",setup:21999,annual:29999,monthly:2999,items:["Multi-department hospital website","OPD, diagnostics, ICU, beds and surgeries","Up to 150 approved entries","Department and specialist directories","Two printed acrylic QR standees","Two promotional reels per month"],detail:"A broader information architecture for hospitals and nursing homes, with structured department, service and facility information.",sections:["Multi-department hospital website and navigation","OPD, diagnostics, ICU and bed categories, and surgery-package information","Up to 150 approved tariff or service entries","Interactive indicative cost estimator","Facility-approved department and specialist profiles","Insurance and administrative information panel","Two printed acrylic reception QR standees","Priority content-update support with a 12-hour turnaround target","Two facility-approved promotional reels per month","Year-one .in domain registration and staff handover video, subject to domain availability"],not:["No EMR, HIS, patient portal or clinical record management by default","No emergency dispatch, triage or clinical decision support","Domain availability and renewal ownership are confirmed in the written proposal","Update turnaround depends on complete, approved source information"]}
  ];
  const comparison = [
    ["Tariff / service entry allowance","25","30","60","150"],
    ["English, Marathi and Hindi structure","✓","✓","✓","✓"],
    ["Standalone tariff microsite","✓","—","—","—"],
    ["Clinic profile and OPD timings","—","✓","✓","✓"],
    ["Searchable service catalogue","Basic","Basic","✓","✓"],
    ["Indicative estimate builder","—","—","✓","✓"],
    ["Packages and home-collection info","—","—","✓","✓"],
    ["Department navigation","—","—","—","✓"],
    ["Professional profiles","—","1","Up to 2","As scoped"],
    ["Print-ready reception QR PDF","✓","✓","✓","✓"],
    ["Printed acrylic QR standees","—","—","1","2"],
    ["Promotional reels included","—","—","1 launch reel","2 per month"],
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
    grid.innerHTML=plans.map(p=>`<article class="plan-card reveal ${p.featured?"featured":""}">${p.featured?'<span class="pill">Most selected</span>':""}<span class="plan-index">PLAN / ${p.index}</span><h3>${p.name}</h3><p class="plan-audience">${p.audience}</p><div class="price-line"><div class="price-main">${money(p.setup)}</div><div class="price-caption">One-time setup fee</div><div class="maintenance">+ ${money(billing==="annual"?p.annual:p.monthly)} / ${billing==="annual"?"year":"month"}<small>${billing==="annual"?"Annual maintenance":"Monthly maintenance"}</small></div></div><ul class="feature-list">${p.items.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul><div class="plan-actions"><a class="button button-dark" href="${planLink(p.id)}">Open live demo <span>→</span></a><a href="?plan=${encodeURIComponent(p.id)}${client?.slug?"&client="+encodeURIComponent(client.slug):""}#enquiry">Get this plan ↗</a></div></article>`).join("");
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
    const ct=response.headers.get("content-type")||"";
    if(!ct.includes("application/json")){
      throw new Error(response.status===404?"Online enquiry API is not enabled on this static preview host yet.":"The server returned an unexpected response.");
    }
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
  const labPackages = [
    {id:"pkg-basic",price:999,name:{en:"Basic Wellness Panel",mr:"बेसिक आरोग्य पॅकेज",hi:"बेसिक स्वास्थ्य पैकेज"},desc:{en:"CBC, Fasting Sugar, Urine Routine & TSH",mr:"CBC, शुगर, युरिन रूटीन व TSH",hi:"CBC, शुगर, यूरिन रूटीन व TSH"}},
    {id:"pkg-full",price:1499,name:{en:"Full Body Health Check",mr:"संपूर्ण आरोग्य तपासणी",hi:"संपूर्ण स्वास्थ्य जांच"},desc:{en:"CBC, Sugar, Lipid, LFT, KFT, Thyroid & ECG",mr:"CBC, शुगर, लिपिड, LFT, KFT, थायरॉईड व ECG",hi:"CBC, शुगर, लिपिड, LFT, KFT, थायरॉयड व ECG"}},
    {id:"pkg-cardiac",price:1999,name:{en:"Senior Citizen Cardiac Panel",mr:"ज्येष्ठ नागरिक हृदय पॅकेज",hi:"वरिष्ठ नागरिक हृदय पैकेज"},desc:{en:"HbA1c, Lipid, KFT, ECG Screening & Review",mr:"HbA1c, लिपिड, KFT, ECG व डॉक्टर सल्ला",hi:"HbA1c, लिपिड, KFT, ECG व परामर्श"}}
  ];
  let activeDept = "all";
  function demoHeader(tier) {
    const imageRoot=document.body.dataset.assetRoot||"../../assets";
    const slugQ=client?.slug?"?client="+encodeURIComponent(client.slug):"";
    const p=plans.find(x=>x.id===tier)||plans[1];
    return `<div class="real-demo-bar"><a href="../../" style="color:#fff;font-weight:700;display:inline-flex;align-items:center;gap:8px"><img src="${imageRoot}/og-mark.png" alt="OGs In-House" style="width:20px;height:20px;border-radius:4px"> ← All OGs In-House Plans</a><div class="real-demo-tabs"><a href="../addon/${slugQ}" class="${tier==="addon"?"active":""}">Add-on ₹3,999</a><a href="../clinic/${slugQ}" class="${tier==="clinic"?"active":""}">Clinic ₹4,999</a><a href="../lab/${slugQ}" class="${tier==="lab"?"active":""}">Lab ₹11,999</a><a href="../hospital/${slugQ}" class="${tier==="hospital"?"active":""}">Hospital ₹21,999</a></div><a href="../../?plan=${tier}${client?.slug?"&client="+encodeURIComponent(client.slug):""}#enquiry" style="color:#f0dfc8;font-weight:700">Order ${p.name} ↗</a></div>`;
  }
  function facilityNavbar(facility, subtitle, tier) {
    const wa=String(client?.whatsapp||"919800000000").replace(/[^0-9]/g,"");
    const bookText=activeLanguage==="mr"?"अपॉइंटमेंट घ्या":activeLanguage==="hi"?"अपॉइंटमेंट बुक करें":"Book Appointment";
    return `<header class="site-header" style="position:static;background:#fff"><a class="brand" href="#top"><span class="brand-mark" style="background:var(--pine);color:#fff;font-size:15px">+</span><span><strong>${esc(facility)}</strong><small>${esc(subtitle)}</small></span></a><nav class="demo-nav" style="color:var(--ink)"><button data-language="en" style="color:${activeLanguage==="en"?"var(--pine)":"var(--muted)"};font-weight:${activeLanguage==="en"?"700":"500"};border-bottom:${activeLanguage==="en"?"2px solid var(--pine)":"0"}">EN</button><button data-language="mr" style="color:${activeLanguage==="mr"?"var(--pine)":"var(--muted)"};font-weight:${activeLanguage==="mr"?"700":"500"};border-bottom:${activeLanguage==="mr"?"2px solid var(--pine)":"0"}">मराठी</button><button data-language="hi" style="color:${activeLanguage==="hi"?"var(--pine)":"var(--muted)"};font-weight:${activeLanguage==="hi"?"700":"500"};border-bottom:${activeLanguage==="hi"?"2px solid var(--pine)":"0"}">हिंदी</button>${tier==="addon"?"":`<a class="button button-dark" style="min-height:38px;padding:0 14px;font-size:11px;color:#fff" href="https://wa.me/${esc(wa)}?text=${encodeURIComponent("Hello "+facility+", I would like to book an appointment.")}" target="_blank" rel="noopener">${bookText}</a>`}</nav></header>`;
  }
  function getClientLabel(){return client?.name||"Arogya Care";}
  function safePhoto(raw, imageRoot) {
    const val=String(raw||"").trim();
    if(!val)return "";
    if(/^https?:\/\//i.test(val))return val;
    if(/^[a-z0-9._/-]+\.(?:jpg|jpeg|png|webp|svg)$/i.test(val)&&!val.includes("..")&&!val.startsWith("/"))return imageRoot+"/"+val.replace(/^assets\//,"");
    return "";
  }
  function renderDoctors(tier) {
    const imageRoot=document.body.dataset.assetRoot||"../../assets";
    const people=client?.content?.doctors||[];
    if(people.length){
      return '<div class="doc-photo-grid">'+people.map(person=>{const src=safePhoto(person.photo,imageRoot);return `<article class="doc-photo-card">${src?`<img src="${esc(src)}" alt="${esc(localValue(person.name))}" loading="lazy">`:""}<div class="doc-photo-body"><h3>${esc(localValue(person.name))}</h3><p class="doc-qual">${esc(localValue(person.qualification||""))}</p><p class="doc-meta">${esc(localValue(person.department||""))}</p></div></article>`;}).join("")+'</div>';
    }
    if(tier==="addon") return "";
    const samples=[
      {img:imageRoot+"/dr-deshmukh.jpg",name:"Dr. Rahul Deshmukh",qual:{en:"MD · Internal Medicine",mr:"एमडी · जनरल मेडिसिन",hi:"एमडी · जनरल मेडिसिन"},meta:{en:"MMC Reg. 2014/04/1821 · Mon–Sat 10 AM – 2 PM & 6 – 8 PM",mr:"MMC क्र. 2014/04/1821 · सोम–शनि स. १०–२ व सं. ६–८",hi:"MMC क्र. 2014/04/1821 · सोम–शनि सुबह 10–2 व शाम 6–8"}},
      {img:imageRoot+"/dr-kulkarni.jpg",name:"Dr. Sneha Kulkarni",qual:{en:"MBBS, DNB · Pathology",mr:"एमबीबीएस, डीएनबी · पॅथॉलॉजी",hi:"एमबीबीएस, डीएनबी · पैथोलॉजी"},meta:{en:"MMC Reg. 2017/08/3304 · Mon–Sat 9 AM – 6 PM",mr:"MMC क्र. 2017/08/3304 · सोम–शनि स. ९–६",hi:"MMC क्र. 2017/08/3304 · सोम–शनि सुबह 9–6"}},
      {img:imageRoot+"/dr-joshi.jpg",name:"Dr. Amit Joshi",qual:{en:"MS · General Surgery & Director",mr:"एमएस · जनरल सर्जरी व संचालक",hi:"एमएस · जनरल सर्जरी एवं निदेशक"},meta:{en:"MMC Reg. 2005/02/0914 · Mon–Sat 11 AM – 5 PM (On Call 24×7)",mr:"MMC क्र. 2005/02/0914 · सोम–शनि स. ११–५ (२४×७ उपलब्ध)",hi:"MMC क्र. 2005/02/0914 · सोम–शनि सुबह 11–5 (24×7)"}}
    ];
    const shown=tier==="clinic"?[samples[0]]:tier==="lab"?[samples[0],samples[1]]:[samples[2],samples[0],samples[1]];
    return '<div class="doc-photo-grid">'+shown.map(d=>`<article class="doc-photo-card"><img src="${esc(d.img)}" alt="${esc(d.name)}" loading="lazy"><div class="doc-photo-body"><h3>${esc(d.name)}</h3><p class="doc-qual">${esc(d.qual[activeLanguage]||d.qual.en)}</p><p class="doc-meta">${esc(d.meta[activeLanguage]||d.meta.en)}</p></div></article>`).join("")+'</div>';
  }
  function rateItems() {
    const custom=client?.content?.services;
    if(Array.isArray(custom)&&custom.length)return custom;
    const groups={addon:["Consultation","Laboratory","Diagnostics","Procedures"],clinic:["Consultation","Diagnostics","Procedures"],lab:["Consultation","Laboratory","Diagnostics","Packages"],hospital:["Consultation","Laboratory","Diagnostics","Rooms","Packages","Procedures"]};
    const allowed=groups[activeTier]||groups.clinic;
    return sampleItems.filter(item=>allowed.includes(item.group?.en||item.group));
  }
  function tariffTable(withEstimator=false) {
    const rows=rateItems();
    const cats=[...new Set(rows.map(item=>String(item.group?.en||item.category||"Service")))];
    const tabs=cats.length>1?`<div class="real-dept-tabs"><button type="button" class="real-dept-btn ${activeDept==="all"?"active":""}" data-dept="all">${activeLanguage==="mr"?"सर्व":activeLanguage==="hi"?"सभी":"All"}</button>${cats.map(c=>`<button type="button" class="real-dept-btn ${activeDept===c?"active":""}" data-dept="${esc(c)}">${esc(c)}</button>`).join("")}</div>`:"";
    const heading=activeLanguage==="mr"?"अधिकृत सेवा आणि तपासणी दरपत्रक":activeLanguage==="hi"?"आधिकारिक सेवा एवं जांच दर सूची":"Published Tariff & Service Schedule";
    return `<section class="demo-section" id="services"><p class="eyebrow"><span></span> ${activeLanguage==="mr"?"मराठी · हिंदी · इंग्रजी दरफलक":activeLanguage==="hi"?"हिंदी · मराठी · अंग्रेज़ी दर बोर्ड":"Synchronized with Reception Board"}</p><h2>${heading}</h2><div class="rate-actions" style="justify-content:space-between">${tabs}<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><input id="rate-search" type="search" placeholder="${t("search")}"><span id="rate-count" style="font-size:11px;color:var(--muted)"></span></div></div><div class="table-scroll"><table class="sample-data"><thead><tr><th>${activeLanguage==="mr"?"सेवा / तपासणी":activeLanguage==="hi"?"सेवा / जांच":"Service / Investigation"}</th><th>${activeLanguage==="mr"?"विभाग":activeLanguage==="hi"?"विभाग":"Category"}</th><th>${activeLanguage==="mr"?"प्रमाणित दर":activeLanguage==="hi"?"मानक शुल्क":"Standard Fee"}</th>${withEstimator?(activeLanguage==="mr"?"<th>निवड</th>":activeLanguage==="hi"?"<th>चुनें</th>":"<th>Estimate</th>"):""}</tr></thead><tbody id="rate-rows"></tbody></table></div>${withEstimator?`<div class="estimator"><div><small>${t("estimate")}</small><br><strong id="estimate-total">₹0</strong></div><button id="clear-estimate" type="button">${t("clear")}</button></div><p class="fine-print">${t("estimateNote")}</p>`:""}</section>`;
  }
  function buildRateRows(filter="", withEstimator=false) {
    const rows=rateItems();
    const filtered=rows.filter(item=>{
      const grp=String(item.group?.en||item.category||"Service");
      if(activeDept!=="all"&&grp!==activeDept)return false;
      return (String(localValue(item.name)||"")+" "+String(localValue(item.category||item.group||""))).toLowerCase().includes(filter.toLowerCase());
    });
    $("#rate-rows").innerHTML=filtered.map((item,index)=>{const key=String(item.id||localValue(item.name)||index);const price=Number(item.price||0);return `<tr><td><strong>${esc(localValue(item.name))}</strong></td><td>${esc(localValue(item.category||item.group||"Service"))}</td><td><strong>${money(price)}</strong></td>${withEstimator?`<td><button type="button" data-select-item="${esc(key)}" data-price="${price}" aria-pressed="${selected.has(key)}">${selected.has(key)?"✓ Added":"Add +"}</button></td>`:""}</tr>`}).join("")||'<tr><td colspan="4">No matching services were found.</td></tr>';
    $("#rate-count").textContent=filtered.length+" items";
    $$("[data-select-item]").forEach(btn=>btn.addEventListener("click",()=>{const key=btn.dataset.selectItem;selected.has(key)?selected.delete(key):selected.add(key);updateEstimate();buildRateRows($("#rate-search").value, withEstimator)}));
  }
  function updateEstimate(){
    const all=[...rateItems(),...labPackages];
    const total=all.reduce((sum,item,index)=>sum+(selected.has(String(item.id||localValue(item.name)||index))?Number(item.price)||0:0),0);
    const out=$("#estimate-total");if(out)out.textContent=money(total);
  }
  function renderDemo(tier) {
    activeTier=tier;
    const p=plans.find(x=>x.id===tier)||plans[1];
    const facility=getClientLabel(), area=client?.area||"Camp Road, Amravati", content=client?.content||{};
    const phone=String(client?.phone||"+91 98000 00000").replace(/[^+0-9 ]/g,"");
    const tel=phone.replace(/[^+0-9]/g,"");
    const wa=String(client?.whatsapp||"919800000000").replace(/[^0-9]/g,"");
    const mapsUrl=/^https?:\/\//i.test(String(client?.mapsUrl||""))?client.mapsUrl:"https://maps.google.com/?q=Camp+Road+Amravati+Maharashtra";
    const hours=client?.hours||(activeLanguage==="mr"?"सोम–शनि · स. ९:०० – रा. ८:३०":activeLanguage==="hi"?"सोम–शनि · सुबह 9:00 – रात 8:30":"Mon–Sat · 9:00 AM – 8:30 PM");
    const imageRoot=document.body.dataset.assetRoot||"../../assets";
    const standeeCount=tier==="hospital"?2:1;
    const qrTarget=location.href;
    const qrLabels=standeeCount===2?[
      {title:"OPD & Doctor Desk",sub:"Scan for consultation timings & specialist fees"},
      {title:"Billing & Lab Counter",sub:"Scan for diagnostics, ICU & package tariffs"}
    ]:[{title:"Official Tariff Board",sub:"Scan to view current charges in English, Marathi & Hindi"}];
    const qrCards=qrLabels.map(label=>`<article class="standee-card"><p class="standee-kicker">${esc(facility)}</p><h3>${esc(label.title)}</h3><p class="standee-subtitle">${esc(label.sub)}</p><img class="standee-qr" src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&format=svg&data=${encodeURIComponent(qrTarget)}" alt="QR code" loading="lazy"><p class="standee-url">मराठी · हिंदी · English</p><p class="standee-powered">${esc(area)}</p></article>`).join("");
    const standeeModal=`<div class="standee-modal" id="standee-modal" hidden><div class="standee-modal-panel"><div class="standee-modal-head"><div><p class="eyebrow"><span></span> Reception desk card</p><h2>${standeeCount===2?"Dual desk QR standees":"Reception QR standee"}</h2></div><button class="button button-outline" id="close-standee">Close</button></div><div class="standee-grid">${qrCards}</div><div class="standee-modal-actions no-print"><button class="button button-dark" id="print-standee">Print / Save PDF <span>↗</span></button></div></div></div>`;

    const charter=`<section class="demo-section"><p class="eyebrow"><span></span> Patient Transparency Charter</p><h2>Clear billing on every visit.</h2><div class="real-charter-grid"><div class="real-charter-item"><span>01</span><h3>Desk-Synced Tariff</h3><p>Online rates on this page match the physical tariff board displayed at reception.</p></div><div class="real-charter-item"><span>02</span><h3>Itemized Receipts</h3><p>Every patient receives a clear, itemized bill for consultations, tests, and procedures.</p></div><div class="real-charter-item"><span>03</span><h3>Upfront Estimates</h3><p>Expected costs for additional investigations are explained prior to billing.</p></div></div></section>`;

    let mainBody="";
    let navSub=area;
    if(tier==="addon"){
      navSub="Official Tariff Microsite";
      mainBody=`<div class="real-addon-top"><div><div style="font-size:11px;color:var(--bronze);font-weight:700;letter-spacing:.08em">rates.${esc(facility.toLowerCase().replace(/[^a-z0-9]/g,"")||"clinic")}.in</div><h1 style="font:clamp(28px,4vw,40px)/1.12 var(--serif);font-weight:400;margin:6px 0">${esc(facility)} — ${activeLanguage==="mr"?"अधिकृत दरपत्रक":activeLanguage==="hi"?"आधिकारिक दर सूची":"Official Tariff List"}</h1><p style="font-size:12px;color:var(--muted);margin:0">${esc(area)} · ${esc(hours)} · ${esc(phone)}</p></div><button class="button button-outline" id="open-standee">Print QR Desk Card ↗</button></div>${tariffTable(false)}${charter}`;
    } else if(tier==="clinic"){
      navSub="Family Clinic · "+area;
      const tagline=localValue(content.tagline)||(activeLanguage==="mr"?"कुटुंबासाठी विश्वासार्ह वैद्यकीय सल्ला आणि पारदर्शक दरपत्रक — एकाच ठिकाणी.":activeLanguage==="hi"?"विश्वसनीय चिकित्सकीय परामर्श और पारदर्शी शुल्क — एक ही स्थान पर।":"Calm, dependable outpatient care with every consultation and clinic fee published clearly upfront.");
      mainBody=`<section class="real-hero-solo"><div><p class="eyebrow"><span></span> ${esc(area)}</p><h1 style="font:clamp(34px,4.8vw,54px)/1.06 var(--serif);font-weight:400;margin:12px 0 14px">${esc(facility)}</h1><p style="color:#4e5d56;font-size:15px;max-width:520px;margin:0">${esc(tagline)}</p><div class="real-clinic-actions"><a class="button button-dark" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">WhatsApp Appointment ↗</a><a class="button button-outline" href="tel:${esc(tel)}">Call ${esc(phone)}</a><button class="button button-outline" id="open-standee">Reception QR PDF</button></div><div class="real-meta-card"><div><small>OPD Timings</small><strong>${esc(hours)}</strong></div><div><small>Location</small><strong><a href="${esc(mapsUrl)}" target="_blank" rel="noopener" style="text-decoration:underline">${esc(area)}</a></strong></div></div></div><div class="solo-frame"><img src="${imageRoot}/dr-deshmukh.jpg" alt="Dr. Rahul Deshmukh"><div class="solo-cap"><strong>Dr. Rahul Deshmukh</strong><span>${activeLanguage==="mr"?"एमडी · जनरल मेडिसिन":activeLanguage==="hi"?"एमडी · जनरल मेडिसिन":"MD · Internal Medicine"}</span><small>MMC Reg. 2014/04/1821</small></div></div></section>${tariffTable(false)}${charter}`;
    } else if(tier==="lab"){
      navSub="Diagnostics & Polyclinic · "+area;
      const tagline=localValue(content.tagline)||(activeLanguage==="mr"?"अचूक पॅथॉलॉजी तपासण्या, आरोग्य पॅकेजेस आणि त्वरित अंदाजित खर्च कॅल्क्युलेटर.":activeLanguage==="hi"?"विश्वसनीय पैथोलॉजी जांच, स्वास्थ्य पैकेज और त्वरित अनुमानित खर्च कैलकुलेटर।":"Trusted pathology diagnostics, curated health checkup packages, and an instant patient cost estimator synced with our reception board.");
      mainBody=`<section style="padding:44px 0 24px"><p class="eyebrow"><span></span> Diagnostics &amp; Polyclinic · ${esc(area)}</p><h1 style="font:clamp(34px,4.8vw,52px)/1.06 var(--serif);font-weight:400;margin:10px 0 12px">${esc(facility)}</h1><p style="color:#4e5d56;font-size:15px;max-width:660px;margin:0">${esc(tagline)}</p><div class="real-clinic-actions"><a class="button button-dark" href="#services">Calculate Test Estimate</a><a class="button button-outline" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">Book Home Collection</a><button class="button button-outline" id="open-standee">Acrylic QR Standee</button></div></section><div class="real-home-strip"><span><strong>Home Sample Collection Available</strong> · Morning slots 7:00 AM – 10:30 AM across Amravati</span><strong style="color:#f0dfc8">${esc(phone)}</strong></div><section class="demo-section"><p class="eyebrow"><span></span> Preventive Health</p><h2>Popular Health Checkup Packages</h2><div class="real-pkg-grid">${labPackages.map(pk=>`<article class="real-pkg-card"><small style="color:var(--bronze);font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase">Same-day report</small><h3>${esc(pk.name[activeLanguage]||pk.name.en)}</h3><div class="real-pkg-price">${money(pk.price)}</div><p>${esc(pk.desc[activeLanguage]||pk.desc.en)}</p><button type="button" class="button button-outline" style="min-height:36px;font-size:11px" data-select-item="${pk.id}">${selected.has(pk.id)?"✓ Added to Estimate":"+ Add to Estimate"}</button></article>`).join("")}</div></section><section class="demo-section"><p class="eyebrow"><span></span> Medical Leadership</p><h2>Consulting Physician &amp; Pathologist</h2>${renderDoctors("lab")}</section>${tariffTable(true)}${charter}`;
    } else {
      navSub="Multispecialty Hospital · "+area;
      const tagline=localValue(content.tagline)||(activeLanguage==="mr"?"२४×७ तातडीची सेवा, आयसीयू, शस्त्रक्रिया आणि पॅथॉलॉजीचे अधिकृत दरपत्रक.":activeLanguage==="hi"?"24×7 आपातकालीन सेवा, आईसीयू, सर्जरी और लैब की आधिकारिक दर सूची।":"24×7 inpatient, ICU, surgical, and diagnostic care with complete published department tariffs in English, Marathi, and Hindi.");
      mainBody=`<div class="real-hosp-banner"><img src="${imageRoot}/hospital-hero.jpg" alt="${esc(facility)} reception"><div class="real-hosp-scrim"></div><div class="real-hosp-body"><p class="eyebrow"><span></span> Multispecialty Hospital · ${esc(area)}</p><h1>${esc(facility)}</h1><p>${esc(tagline)}</p><div class="real-clinic-actions"><a class="button button-paper" href="#services">View Full Hospital Tariff</a><button class="button" style="background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.45)" id="open-standee">Dual Desk QR Standees</button></div></div></div><div class="emg-strip"><span><strong style="color:#9f3a38">24×7 Emergency &amp; Ambulance Desk</strong> · Casualty &amp; ICU Admission Open</span><strong>${esc(phone)}</strong></div><section class="demo-section"><p class="eyebrow"><span></span> Department Heads</p><h2>Clinical Leadership Roster</h2>${renderDoctors("hospital")}</section>${tariffTable(true)}<section class="demo-section"><p class="eyebrow"><span></span> Cashless Support</p><h2>Empaneled Insurance &amp; TPA Panel</h2><div class="tpa-row"><span class="tpa-chip">Star Health</span><span class="tpa-chip">HDFC ERGO</span><span class="tpa-chip">ICICI Lombard</span><span class="tpa-chip">Medi Assist TPA</span><span class="tpa-chip">New India Assurance</span><span class="tpa-chip">Care Health</span></div></section>${charter}`;
    }

    $("#app").innerHTML=demoHeader(tier)+facilityNavbar(facility,navSub,tier)+`<main class="demo-container" id="top">${mainBody}${standeeModal}<section class="demo-contact" style="margin-top:16px"><div><h2>Want this exact website for your facility?</h2><p class="muted">We customize it with your real clinic name, doctors, photos, timings &amp; approved tariffs — ${p.name} (${money(p.setup)} setup).</p></div><a class="button button-dark" href="../../?plan=${tier}${client?.slug?"&client="+encodeURIComponent(client.slug):""}#enquiry">Order ${p.name} ↗</a></section><p class="disclaimer">Live interactive preview using sample names, portraits &amp; tariffs. All content is replaced with your facility’s approved information before going live.</p></main><footer class="site-footer"><div class="wrap footer-inner"><a href="../../">← Back to OGs In-House plans</a><span>© ${new Date().getFullYear()} ${esc(facility)} · Built by OGs In-House</span><a href="${esc(mapsUrl)}" target="_blank" rel="noopener">Directions ↗</a></div></footer>`;

    if($("#rate-rows")){const useEstimator=tier==="lab"||tier==="hospital";buildRateRows("",useEstimator);$("#rate-search").addEventListener("input",e=>buildRateRows(e.target.value,useEstimator));$("#clear-estimate")?.addEventListener("click",()=>{selected.clear();renderDemo(tier)})}
    $$("[data-dept]").forEach(btn=>btn.addEventListener("click",()=>{activeDept=btn.dataset.dept;buildRateRows($("#rate-search")?.value||"",tier==="lab"||tier==="hospital");$$("[data-dept]").forEach(x=>x.classList.toggle("active",x===btn))}));
    $$(".real-pkg-card [data-select-item]").forEach(btn=>btn.addEventListener("click",()=>{const key=btn.dataset.selectItem;selected.has(key)?selected.delete(key):selected.add(key);btn.textContent=selected.has(key)?"✓ Added to Estimate":"+ Add to Estimate";updateEstimate()}));
    $("#open-standee")?.addEventListener("click",()=>{$("#standee-modal").hidden=false;document.body.style.overflow="hidden"});
    $("#close-standee")?.addEventListener("click",()=>{$("#standee-modal").hidden=true;document.body.style.overflow=""});
    $("#standee-modal")?.addEventListener("click",event=>{if(event.target.id==="standee-modal"){$("#standee-modal").hidden=true;document.body.style.overflow=""}});
    $("#print-standee")?.addEventListener("click",()=>window.print());
    $$("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{activeLanguage=btn.dataset.language;document.documentElement.lang=activeLanguage;selected.clear();activeDept="all";renderDemo(tier)}));
  }
  function init(){
    if(document.body.dataset.page==="home"){initHome();return}
    if(document.body.dataset.page==="demo"){
      const tier=document.body.dataset.tier;
      loadClient().then(data=>{client=data?.client||null;renderDemo(tier)});
    }
  }
  window.addEventListener("beforeprint",()=>document.body.classList.add("printing-standee"));
  window.addEventListener("afterprint",()=>document.body.classList.remove("printing-standee"));
  document.addEventListener("DOMContentLoaded",init);
})();