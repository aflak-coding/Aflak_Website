(function(){
  var WA = "966554084322";
  var D = {
    ar:{
      brand:"أفلاك للاستقدام", nav_services:"الخدمات", nav_faq:"أسئلة شائعة", nav_contact:"تواصل معنا", nav_team:"فريقنا", nav_home:"الرئيسية", nav_nat:"الجنسيات", map_h:"موقعنا", ft_links:"روابط سريعة", ft_about:"شركة أفلاك للاستقدام مرخّصة من وزارة الموارد البشرية والتنمية الاجتماعية، يقدّم خدمات استقدام العمالة المنزلية في الرياض بخدمة احترافية ومتابعة مستمرة.", ft_rights:"جميع الحقوق محفوظة © 2026 أفلاك للاستقدام",
      hero_h:"مع أفلاك الخدمة معاك",
      hero_p:"نسهّل لك رحلة استقدام العمالة المنزلية من خلال خدمة احترافية، خيارات موثوقة، ومتابعة مستمرة.",
      cta_start:"ابدأ طلبك", cta_svc:"تعرّف على خدماتنا",
      svc_h:"خدماتنا", svc_sub:"اضغط على الخدمة، ثم اختر الجنسية لتصفّح السير الذاتية.",
      svc1:"استقدام عاملة منزلية", svc1d:"عاملة تتولى شؤون البيت من تنظيف وترتيب، ويمكنها العناية بالأطفال. أخبرنا بما يناسب أسرتك ونرشّح لك الأنسب.",
      svc2:"استقدام سائق خاص", svc2d:"سائق لتنقلات الأسرة اليومية. حدّد الجنسية التي تفضلها ونتابع معك الإجراءات.",
      ask:"اطلب هذه الخدمة",
      nat_h:"الجنسيات المتاحة", nat_sub:"اضغط على علم الدولة لتصفّح السير الذاتية.", n1:"كينيا", n2:"بنغلاديش", n3:"الفلبين", n4:"إثيوبيا", n5:"سريلانكا", n6:"أوغندا",
      c_h:"حابب تستفسر؟ املأ بياناتك ونتواصل معاك", c_sub:"يصلنا استفسارك على واتساب، ونرد عليك في ساعات العمل.",
      c_wa:"واتساب", c_phone:"اتصال", c_mail:"البريد الإلكتروني", c_addr:"العنوان",
      addr:"شارع خالد بن الوليد، حي قرطبة، الدور الأول فوق صيدلية كنوز، مكتب 34، الرياض",
      c_hours:"ساعات العمل", hours:"يوميًا من 9 صباحًا حتى 5 مساءً", c_social:"حسابات التواصل", c_map:"فتح في خرائط جوجل", ct_h:"بيانات التواصل", ct_pin:"شركة أفلاك للاستقدام", team_h:"فريق العمل", team_sub:"اختر ما يناسبك وتواصل معنا مباشرة عبر واتساب أو الاتصال.", team_wa:"تواصل عبر واتساب", team_call:"اتصال", ft_support:"لمزيد من الدعم", mail_subj:"استفسار عن خدمات الاستقدام", mail_body:"السلام عليكم،\n\nأرغب في الاستفسار عن خدمات الاستقدام لديكم.\n\nالخدمة المطلوبة:\nالجنسية المفضلة:\nالاسم:\nرقم الجوال:\n\nشكرًا لكم.", msg_team:"السلام عليكم، أود التواصل بخصوص خدمات أفلاك للاستقدام.",
      f_h:"استفسار", f_type:"الخدمة المطلوبة", f_nat:"الجنسية المفضلة", f_name:"الاسم", f_phone:"رقم الجوال", f_note:"استفسارك (اختياري)", f_send:"أرسل استفسارك عبر واتساب", any:"أي جنسية",
      cv_newtab:"فتح في تبويب جديد", cv_close:"إغلاق", cv_back:"رجوع للجنسيات", cv_title:"السير الذاتية: ", cv_count:"{n} سيرة ذاتية متاحة", cv_view:"عرض السيرة الذاتية (PDF)", cv_pick:"اختيار وإرسال عبر واتساب", rev_h:"آراء عملائنا", rev_sub:"بعض ما كتبه عملاؤنا عنا على خرائط جوجل.", rev_src:"خرائط جوجل", flt_job:"المهنة", flt_avl:"التوفر", flt_all:"الكل", flt_reset:"إعادة ضبط", flt_search:"بحث", flt_none:"لا توجد سير ذاتية مطابقة. جرّب تغيير التصفية أو تواصل معنا.", flt_of:"من", nat_all:"كل الجنسيات", btn_all:"ابحث في كل الجنسيات", f_nat:"الجنسية", f_from:"من", f_to:"إلى", sh_copy:"نسخ القائمة", sh_wa:"إرسال عبر واتساب", sh_link:"نسخ رابط النتائج", sh_zip:"تحميل الملفات (ZIP)", sh_n:"عدد السير", sh_ofn:"من {n}", sh_zipping:"جاري التحميل {i}/{n}...", sh_zipfail:"تعذّر تحميل بعض الملفات", sh_done:"تم النسخ ✓", sh_head:"السير الذاتية المناسبة ({n}):", sh_site:"كل النتائج على الموقع:", sh_long:"القائمة طويلة، تم نسخها. الصقها في المحادثة.", pg_prev:"السابق", pg_next:"التالي", pg_page:"صفحة {n}", pg_nav:"صفحات السير الذاتية", pg_last:"آخر صفحة", avl_available:"متاحة", avl_reserved:"محجوزة", cv_reserved_btn:"محجوزة حاليًا", age_r1:"18–25", age_r2:"26–30", age_r3:"31–35", age_r4:"36–40", age_r5:"41–45", age_r6:"46 فأكثر", job_svc1:"عاملة منزلية", job_svc2:"سائق شخصي", job_svc3:"طباخ / طباخة", job_svc4:"ممرضة منزلية", job_svc5:"مساعدة شخصية", job_svc7:"خياطة", cv_nojob:"سيرة ذاتية", cv_flipback:"رجوع", f_priv_a:"بإرسال الطلب فإنك توافق على", ft_privacy:"سياسة الخصوصية", ft_srv:"خدماتنا:", ft_nats:"الجنسيات:", fl_svc1:"عاملة منزلية", fl_svc2:"سائق خاص", fl_svc3:"طباخ / طباخة", fl_svc4:"ممرضة منزلية", fl_svc5:"مساعدة شخصية",
      cv_empty:"سيتم إضافة السير الذاتية لهذه الجنسية قريبًا. تواصل معنا على واتساب لنرشّح لك الأنسب.",
      f_age:"العمر", f_rel:"الديانة", f_st:"الحالة", f_exp:"الخبرة", age_u:"{n} سنة", rel_m:"مسلم", rel_o:"غير مسلم", st_s:"غير متزوج", st_m:"متزوج", exp_new:"قادم جديد", exp_prev:"خبرة سابقة",
      msg_pick:"السلام عليكم، أرغب في اختيار: ", msg_cv:"رابط السيرة الذاتية: ", msg_ref:"الرقم المرجعي: ",
      faq_h:"أسئلة شائعة", faq_sub:"أجوبة سريعة قبل أن تتواصل معنا.",
      q6:"ما الخدمات المتاحة؟", a6:"استقدام عاملة منزلية وسائق شخصي، ويمكنك أيضًا طلب طباخ أو طباخة، أو ممرضة منزلية، أو مساعدة شخصية من نموذج الطلب.",
      q1:"هل الشركة مرخّصة؟", a1:"نعم. شركة مرخّصة من وزارة الموارد البشرية والتنمية الاجتماعية برقم 3801238، وسجلنا التجاري رقم 7004359431.",
      q3:"كم السعر؟", a3:"يختلف السعر حسب الخدمة والجنسية. راسلنا على واتساب ونرسل لك التفاصيل.",
      q7:"كم تستغرق مدة الاستقدام؟", a7:"عادةً من 30 إلى 45 يومًا.", pk_h:"بيانات التواصل", pk_sub:"نكتب لك على نفس الرقم لتأكيد الطلب وإكمال الإجراءات.", pk_send:"متابعة إلى واتساب", pk_cancel:"إلغاء", pk_bad:"اكتب رقم جوال صحيح.", q4:"ما الجنسيات المتاحة؟", a4:"كينيا، بنغلاديش، الفلبين، إثيوبيا، وسريلانكا.",
      q5:"أين مقر الشركة ومتى تفتح؟", a5:"في الرياض، حي قرطبة، شارع خالد بن الوليد، الدور الأول فوق صيدلية كنوز، مكتب 34. نعمل يوميًا من 9 صباحًا حتى 5 مساءً.",
      foot1:"أفلاك للاستقدام | الرياض، المملكة العربية السعودية", foot2:"ترخيص 3801238 | سجل تجاري 7004359431",
      msg_hello:"السلام عليكم، لدي استفسار بخصوص: ", msg_nat:"الجنسية المفضلة: ", msg_name:"الاسم: ", msg_phone:"الجوال: ", msg_note:"ملاحظات: ",
      msg_gen:"السلام عليكم، أريد الاستفسار عن خدمات الاستقدام.",
      svcs:{svc1:"عاملة منزلية",svc2:"سائق شخصي",svc3:"طباخ / طباخة",svc4:"ممرضة منزلية",svc5:"مساعدة شخصية",svc6:"طلب تفويض",svc7:"خياطة"}, title:"شركة أفلاك للاستقدام | استقدام مرخّص في الرياض", alt:"أفلاك للاستقدام"
    },
    en:{
      brand:"Aflaak Recruitment", nav_services:"Services", nav_faq:"FAQ", nav_contact:"Contact", nav_team:"Our team", nav_home:"Home", nav_nat:"Nationalities", map_h:"Our location", ft_links:"Quick links", ft_about:"Aflaak Recruitment is a company licensed by the Ministry of Human Resources and Social Development, providing household worker recruitment services in Riyadh with professional service and ongoing follow-up.", ft_rights:"\u00a9 2026 Aflaak Recruitment. All rights reserved.",
      hero_h:"With Aflaak, service is with you",
      hero_p:"We make your household recruitment journey easier with a professional service, trusted options, and ongoing follow-up.",
      cta_start:"Start your request", cta_svc:"See our services",
      svc_h:"Our services", svc_sub:"Tap a service, then choose a nationality to browse CVs.",
      svc1:"Recruit a housemaid", svc1d:"A housemaid who takes care of the home, from cleaning to tidying, and can also look after children. Tell us what suits your family and we'll suggest the best match.",
      svc2:"Recruit a private driver", svc2d:"A driver for your family's daily trips. Choose the nationality you prefer and we'll follow up on the paperwork with you.",
      ask:"Request this service",
      nat_h:"Available nationalities", nat_sub:"Tap a flag to browse CVs.", n1:"Kenya", n2:"Bangladesh", n3:"Philippines", n4:"Ethiopia", n5:"Sri Lanka", n6:"Uganda",
      c_h:"Have a question? Leave your details and we'll get back to you", c_sub:"Your inquiry reaches us on WhatsApp and we reply during working hours.",
      c_wa:"WhatsApp", c_phone:"Phone", c_mail:"Email", c_addr:"Address",
      addr:"Khalid Bin Al Waleed Street, Qurtubah, first floor above Kunooz Pharmacy, office 34, Riyadh",
      c_hours:"Working hours", hours:"Daily, 9 AM to 5 PM", c_social:"Social accounts", c_map:"Open in Maps", ct_h:"Contact details", ct_pin:"Aflaak Recruitment Company", team_h:"Our team", team_sub:"Choose what suits you and contact us directly on WhatsApp or by phone.", team_wa:"Message on WhatsApp", team_call:"Call", ft_support:"More support", mail_subj:"Inquiry about recruitment services", mail_body:"Hello,\n\nI would like to ask about your recruitment services.\n\nService needed:\nPreferred nationality:\nName:\nMobile number:\n\nThank you.", msg_team:"Hello, I would like to ask about Aflaak Recruitment's services.",
      f_h:"Inquiry", f_type:"Service needed", f_nat:"Preferred nationality", f_name:"Name", f_phone:"Mobile number", f_note:"Your inquiry (optional)", f_send:"Send your inquiry on WhatsApp", any:"Any nationality",
      cv_newtab:"Open in new tab", cv_close:"Close", cv_back:"Back to nationalities", cv_title:"CVs: ", cv_count:"{n} CVs available", cv_view:"View CV (PDF)", cv_pick:"Select & send on WhatsApp", rev_h:"What our clients say", rev_sub:"Some of what our clients wrote about us on Google Maps.", rev_src:"Google Maps", flt_job:"Job", flt_avl:"Availability", flt_all:"All", flt_reset:"Reset", flt_search:"Search", flt_none:"No matching CVs. Try changing the filters or contact us.", flt_of:"of", nat_all:"All nationalities", btn_all:"Search all nationalities", f_nat:"Nationality", f_from:"From", f_to:"To", sh_copy:"Copy list", sh_wa:"Send via WhatsApp", sh_link:"Copy results link", sh_zip:"Download files (ZIP)", sh_n:"Number of CVs", sh_ofn:"of {n}", sh_zipping:"Downloading {i}/{n}...", sh_zipfail:"Some files could not be downloaded", sh_done:"Copied ✓", sh_head:"Matching CVs ({n}):", sh_site:"All results on the website:", sh_long:"The list is long, so it was copied. Paste it in the chat.", pg_prev:"Previous", pg_next:"Next", pg_page:"Page {n}", pg_nav:"CV pages", pg_last:"Last page", avl_available:"Available", avl_reserved:"Reserved", cv_reserved_btn:"Currently reserved", age_r1:"18–25", age_r2:"26–30", age_r3:"31–35", age_r4:"36–40", age_r5:"41–45", age_r6:"46+", job_svc1:"Housemaid", job_svc2:"Private driver", job_svc3:"Cook", job_svc4:"Home nurse", job_svc5:"Personal assistant", job_svc7:"Seamstress / Tailor", cv_nojob:"CV", cv_flipback:"Back", f_priv_a:"By sending this request you agree to our", ft_privacy:"Privacy policy", ft_srv:"Our services:", ft_nats:"Nationalities:", fl_svc1:"Housemaid", fl_svc2:"Private driver", fl_svc3:"Cook", fl_svc4:"Home nurse", fl_svc5:"Personal assistant",
      cv_empty:"CVs for this nationality will be added soon. Message us on WhatsApp and we'll suggest the best match.",
      f_age:"Age", f_rel:"Religion", f_st:"Status", f_exp:"Experience", age_u:"{n} years", rel_m:"Muslim", rel_o:"Non-Muslim", st_s:"Single", st_m:"Married", exp_new:"New arrival", exp_prev:"Previous experience",
      msg_pick:"Hello, I would like to select: ", msg_cv:"CV link: ", msg_ref:"Reference no.: ",
      faq_h:"FAQ", faq_sub:"Quick answers before you get in touch.",
      q6:"Which services do you offer?", a6:"Recruiting a housemaid or a personal driver. You can also request a cook, a home nurse or a personal assistant through the request form.",
      q1:"Is the company licensed?", a1:"Yes. We are licensed by the Ministry of Human Resources and Social Development (license 3801238), and our commercial registration is 7004359431.",
      q3:"How much does it cost?", a3:"Prices depend on the service and nationality. Message us on WhatsApp and we'll send the details.",
      q7:"How long does recruitment take?", a7:"Usually 30 to 45 days.", pk_h:"Your contact details", pk_sub:"We will contact you on this number to confirm the request.", pk_send:"Continue to WhatsApp", pk_cancel:"Cancel", pk_bad:"Please enter a valid mobile number.", q4:"Which nationalities are available?", a4:"Kenya, Bangladesh, the Philippines, Ethiopia and Sri Lanka.",
      q5:"Where is the company located and when is it open?", a5:"In Riyadh, Qurtubah district, Khalid Bin Al Waleed Street, first floor above Kunooz Pharmacy, office 34. Open daily from 9 AM to 5 PM.",
      foot1:"Aflaak Recruitment | Riyadh, Saudi Arabia", foot2:"License 3801238 | Commercial registration 7004359431",
      msg_hello:"Hello, I have an inquiry about: ", msg_nat:"Preferred nationality: ", msg_name:"Name: ", msg_phone:"Mobile: ", msg_note:"Notes: ",
      msg_gen:"Hello, I would like to ask about your recruitment services.",
      svcs:{svc1:"Housemaid",svc2:"Personal driver",svc3:"Cook",svc4:"Home nurse",svc5:"Personal assistant",svc6:"Authorization request",svc7:"Seamstress / Tailor"}, title:"Aflaak Recruitment Company | Licensed recruitment in Riyadh", alt:"Aflaak Recruitment Company"
    }
  };
  var lang="ar";
  try{var s=localStorage.getItem("aflak-lang"); if(s==="en"||s==="ar") lang=s;}catch(e){}
  function $(id){return document.getElementById(id);}
  function wa(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t);}

  function apply(){
    if(!revBuilt){revBuilt=true; renderReviews();}
    var d=D[lang];
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.title=d.title;
    document.querySelectorAll("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n"); if(d[k]!==undefined) el.textContent=d[k];});
    $("langBtn").textContent = lang==="ar" ? "English" : "العربية";
    $("langBtn").setAttribute("aria-label", lang==="ar" ? "Change language to English" : "تغيير اللغة إلى العربية");
    Array.prototype.forEach.call($("fType").options,function(o){o.textContent=d.svcs[o.value];});
    Array.prototype.forEach.call($("fNat").options,function(o){o.textContent=(o.value==="any")?d.any:d[o.value];});
    document.querySelector(".logo-card img").alt=d.alt;
    var gen=wa(d.msg_gen);
    ["waLink","waIco","fab"].forEach(function(id){var e=$(id); if(e) e.href=gen;});
    document.querySelectorAll(".wa-gen").forEach(function(a){a.href=gen;});
    renderCVs();
    renderTeam();
    setMail();
    polishApply();
  }
  function setMail(){
    var d=D[lang], to="aflak8785@gmail.com";
    var mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    document.querySelectorAll(".mail-gen").forEach(function(el){
      if(mobile){
        el.href="mailto:"+to+"?subject="+encodeURIComponent(d.mail_subj)+"&body="+encodeURIComponent(d.mail_body.replace(/\n/g,"\r\n"));
        el.removeAttribute("target");
      } else {
        el.href="https://mail.google.com/mail/?view=cm&fs=1&to="+to+"&su="+encodeURIComponent(d.mail_subj)+"&body="+encodeURIComponent(d.mail_body);
        el.target="_blank"; el.rel="noopener";
      }
    });
  }

  var pendingJob="";
  function goNat(svc){
    pendingJob=(svc==="svc1"||svc==="svc2"||svc==="svc3"||svc==="svc4"||svc==="svc5"||svc==="svc7")?svc:"";
    $("nationalities").scrollIntoView({behavior:"smooth",block:"start"});
  }
  function goOrder(svc){
    if(svc && $("fType").querySelector('option[value="'+svc+'"]')) $("fType").value=svc;
    var f=$("order");
    f.scrollIntoView({behavior:"smooth",block:"start"});
    var form=$("orderForm"); form.classList.add("flash");
    setTimeout(function(){form.classList.remove("flash");},1600);
    setTimeout(function(){try{$("fName").focus({preventScroll:true});}catch(e){$("fName").focus();}},700);
  }

  $("langBtn").addEventListener("click",function(){
    lang = lang==="ar" ? "en" : "ar";
    try{localStorage.setItem("aflak-lang",lang);}catch(e){}
    apply();
  });
  document.querySelectorAll(".row").forEach(function(r){
    r.addEventListener("click",function(){goNat(r.getAttribute("data-svc"));});
  });
  document.querySelectorAll("[data-goorder]").forEach(function(a){
    a.addEventListener("click",function(e){e.preventDefault();goNat("");});
  });
  $("orderForm").addEventListener("submit",function(e){
    e.preventDefault();
    var d=D[lang], nat=$("fNat").value;
    var msg=d.msg_hello+d.svcs[$("fType").value]+"\n"+d.msg_nat+(nat==="any"?d.any:d[nat])+"\n"+d.msg_name+$("fName").value.trim()+"\n"+d.msg_phone+$("fPhone").value.trim();
    var note=$("fNote").value.trim(); if(note) msg+="\n"+d.msg_note+note;
    window.open(waTo(WA,msg),"_blank","noopener");
    sendSheet({service:$("fType").value,nationality:nat,name:$("fName").value.trim(),phone:$("fPhone").value.trim(),note:note,lang:lang,page:location.href,website:($("fWebsite")||{}).value||""});
  });
  function sendSheet(p){
    var u=window.SHEET_URL;
    if(!u||!/^https:\/\/script\.google\.com\//.test(u)) return;
    try{fetch(u,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(p),keepalive:true});}catch(e){}
  }

  function waTo(n,t){return "https://wa.me/"+n+"?text="+encodeURIComponent(t);}

  var CVS = window.CVS_DATA || {};
  function relPath(p){return String(p||"").replace(/^\/+/,"");}
  var CV_FILES=["kenya","bangladesh","philippines","ethiopia","srilanka","uganda"];
  function fetchList(u){
    return fetch(u+"?v="+Date.now()).then(function(r){return r.ok?r.json():[];}).then(function(o){
      if(o&&!Array.isArray(o)) o=o.cvs; return Array.isArray(o)?o:[];
    }).catch(function(){return [];});
  }
  function loadCVJson(){
    var urls=CV_FILES.map(function(k){return "data/cvs-"+k+".json";});
    // تاريخ إضافة كل سيرة، علشان الأحدث يظهر الأول
    var dates=fetch("data/cv-dates.json?v="+Date.now()).then(function(r){return r.ok?r.json():{};}).catch(function(){return {};});
    return Promise.all(urls.map(fetchList).concat([dates])).then(function(parts){
      var dt=parts.pop()||{};
      var arr=[].concat.apply([],parts);
      var merged={n1:[],n2:[],n3:[],n4:[],n5:[],n6:[]};
      Object.keys(CVS).forEach(function(k){merged[k]=(CVS[k]||[]).slice();});
      arr.forEach(function(w,i){
        if(!w||!w.nat||!w.file||!w.name) return;
        w.file=relPath(w.file); if(w.photo) w.photo=relPath(w.photo);
        w._t=dt[w.file]||""; w._i=i;
        (merged[w.nat]=merged[w.nat]||[]).push(w);
      });
      CVS=merged; cvLoaded=true; renderCVs(); updateStats();
    });
  }
  var curNat=null, page=0, cvLoaded=false;
  function mk(t,c,x){var e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; return e;}
  function newFlt(){return {job:"",rel:"",st:"",exp:"",nat:"",amin:"",amax:""};}
  var flt=newFlt(), draft=newFlt(); // flt = المطبّق، draft = اختيارات العميل قبل ما يدوس "بحث"
  var AGE_R={r1:[18,25],r2:[26,30],r3:[31,35],r4:[36,40],r5:[41,45],r6:[46,99]};
  var JOBS=["svc1","svc2","svc3","svc4","svc5","svc7"];
  // جنسية علمها مخفي في index.html (زي كينيا وأوغندا) = مقفولة: سيرها ما تظهرش حتى في "كل الجنسيات"
  function natOff(k){var f=document.querySelector('.flag[data-nat="'+k+'"]'); return !!(f&&f.hidden);}
  function visibleList(){
    var out=[]; (curNat==="all"?Object.keys(CVS).filter(function(k){return !natOff(k);}):[curNat]).forEach(function(k){(CVS[k]||[]).forEach(function(w){if(w.status!=="hidden"){if(!w.nat) w.nat=k; out.push(w);}});});
    return out;
  }
  function renderCVs(){
    var sec=$("cvs");
    if(!curNat){sec.hidden=true; return;}
    sec.hidden=false;
    $("cvTitle").textContent=D[lang].cv_title+(curNat==="all"?D[lang].nat_all:D[lang][curNat]);
    renderFilters();
    renderList();
  }
  function renderFilters(){
    var box=$("cvFilters"), d=D[lang]; box.textContent="";
    draft=Object.assign(newFlt(),flt);
    if(!visibleList().length){box.hidden=true; return;}
    var defs=[];
    if(curNat==="all") defs.push(["nat",d.f_nat,["n1","n2","n3","n4","n5","n6"].filter(function(k){return !natOff(k)&&(CVS[k]||[]).some(function(w){return w.status!=="hidden";});}).map(function(k){return [k,d[k]];})]);
    defs=defs.concat([
      ["job",d.flt_job,JOBS.map(function(v){return [v,d["job_"+v]];})],
      ["rel",d.f_rel,[["m",d.rel_m],["o",d.rel_o]]],
      ["st",d.f_st,[["s",d.st_s],["m",d.st_m]]],
      ["exp",d.f_exp,[["new",d.exp_new],["prev",d.exp_prev]]]
    ]);
    var la=mk("label","cv-f cv-age"); la.appendChild(mk("span","",d.f_age));
    var aw=mk("div","cv-age-in"), ins={};
    [["amin",d.f_from],["amax",d.f_to]].forEach(function(a){
      var inp=document.createElement("input"); inp.type="number"; inp.min="16"; inp.max="70"; inp.inputMode="numeric"; inp.placeholder=a[1]; inp.setAttribute("aria-label",d.f_age+" "+a[1]); inp.value=draft[a[0]]||"";
      ins[a[0]]=inp;
      inp.addEventListener("input",function(){draft[a[0]]=inp.value; liveSearch(600);});
      inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault(); runSearch();}});
      aw.appendChild(inp);
    });
    la.appendChild(aw); box.appendChild(la);
    defs.forEach(function(df){
      var lab=mk("label","cv-f"); lab.appendChild(mk("span","",df[1]));
      var sel=document.createElement("select");
      var o0=document.createElement("option"); o0.value=""; o0.textContent=d.flt_all; sel.appendChild(o0);
      df[2].forEach(function(o){var op=document.createElement("option"); op.value=o[0]; op.textContent=o[1]; sel.appendChild(op);});
      sel.value=draft[df[0]]||"";
      sel.addEventListener("change",function(){draft[df[0]]=sel.value; liveSearch(0);});
      lab.appendChild(sel); box.appendChild(lab);
    });
    var acts=mk("div","cv-f-acts");
    // زرار البحث بنفس شكل زرار "كل الجنسيات": خلفيته الأعلام المتاحة
    var sb=mk("button","btn-flags cv-search"); sb.type="button";
    var sbStrip=mk("span","bf-strip"); sbStrip.setAttribute("aria-hidden","true");
    Array.prototype.forEach.call(document.querySelectorAll(".flags .flag[data-nat]"),function(li){
      var k=li.getAttribute("data-nat"), sv=li.querySelector("svg");
      if(!sv||li.hidden||natOff(k)) return;
      var c=sv.cloneNode(true); c.removeAttribute("id"); sbStrip.appendChild(c);
    });
    var sbIn=mk("span","bf-in"); sbIn.insertAdjacentHTML("afterbegin",SEARCH_ICON.replace('width="20" height="20"','class="bf-ic"'));
    sbIn.appendChild(mk("span","bf-t",d.flt_search)); var sbGo=mk("span","bf-go"); sbGo.setAttribute("aria-hidden","true"); sbIn.appendChild(sbGo);
    sb.appendChild(sbStrip); sb.appendChild(sbIn);
    sb.addEventListener("click",runSearch);
    var rs=mk("button","btn btn-line cv-reset",d.flt_reset); rs.type="button";
    rs.addEventListener("click",function(){flt=newFlt(); page=0; renderFilters(); renderList();});
    acts.appendChild(sb); acts.appendChild(rs); box.appendChild(acts); box.hidden=false;
  }
  var SEARCH_ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  // النتايج بتتحدث لوحدها أول ما العميل يغيّر أي فلتر (السن بعد ما يخلص كتابة)، وزرار البحث بينزله للنتايج
  var liveT=0;
  function liveSearch(ms){
    clearTimeout(liveT);
    liveT=setTimeout(function(){flt=Object.assign(newFlt(),draft); page=0; renderList();},ms);
  }
  function runSearch(){
    clearTimeout(liveT);
    flt=Object.assign(newFlt(),draft); page=0; renderList();
    var g=$("cvGrid"); if(g) g.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function matches(w){
    if(flt.job&&w.job!==flt.job) return false;
    if(flt.rel&&w.rel!==flt.rel) return false;
    if(flt.st&&w.st!==flt.st) return false;
    if(flt.exp&&w.exp!==flt.exp) return false;
    if(flt.nat&&w.nat!==flt.nat) return false;
    if(flt.amin||flt.amax){var n=Number(w.age); if(!n||(flt.amin&&n<+flt.amin)||(flt.amax&&n>+flt.amax)) return false;}
    return true;
  }
  var JOB_ICONS={
    svc1:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M8.3 7.2a4 4 0 0 1 7.4 0"/><path d="M5.5 21v-1.4A5.6 5.6 0 0 1 11.1 14h1.8a5.6 5.6 0 0 1 5.6 5.6V21"/><path d="M9.6 21v-4.2h4.8V21"/></svg>',
    svc2:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M3.3 11h6.3M14.4 11h6.3M12 14.4V21"/></svg>',
    svc3:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14.2A3.6 3.6 0 0 1 6.4 7.1a4.7 4.7 0 0 1 11.2 0A3.6 3.6 0 0 1 17 14.2V20H7z"/><path d="M7 17.2h10"/></svg>',
    svc4:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 21v-1.4A5.6 5.6 0 0 1 11.1 14h1.8a5.6 5.6 0 0 1 5.6 5.6V21"/><path d="M12 15.8v3.4M10.3 17.5h3.4"/></svg>',
    svc5:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="8" r="3.2"/><path d="M3.5 21v-1.4A5.6 5.6 0 0 1 9.1 14h1.8a5.6 5.6 0 0 1 5.6 5.6V21"/><path d="M18.5 4.2l.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z"/></svg>',
    svc7:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3"/><path d="M8 21l-1-9a5 5 0 0 1 10 0l-1 9z"/><circle cx="12" cy="8" r="0.6"/><path d="M4 21h16"/></svg>',
    none:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>'
  };
  // نافذة بيانات التواصل قبل فتح واتساب (عشان يوصلنا اسم ورقم العميل في الرسالة)
  function askContact(done){
    var dlg=$("pickDlg"), f=$("pkForm"), n=$("pkName"), ph=$("pkPhone"), err=$("pkErr");
    var saved={}; try{saved=JSON.parse(localStorage.getItem("aflakContact")||"{}")||{};}catch(e){}
    n.value=saved.n||""; ph.value=saved.p||""; err.hidden=true;
    f.onsubmit=function(ev){
      ev.preventDefault();
      var p=ph.value.replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632;}).replace(/[^\d+]/g,"");
      if(p.replace(/\D/g,"").length<8){err.hidden=false; ph.focus(); return;}
      var nm=n.value.trim();
      try{localStorage.setItem("aflakContact",JSON.stringify({n:nm,p:p}));}catch(e){}
      dlg.close(); done(nm,p);
    };
    $("pkCancel").onclick=function(){dlg.close();};
    if(dlg.showModal) dlg.showModal(); else dlg.setAttribute("open","");
    setTimeout(function(){(n.value?ph:n).focus();},50);
  }
  // ===== مشاركة النتائج: نسخ قائمة / واتساب / رابط يفتح نفس التصفية =====
  function copyText(t){
    if(navigator.clipboard&&navigator.clipboard.writeText) return navigator.clipboard.writeText(t).catch(function(){return legacyCopy(t);});
    return Promise.resolve(legacyCopy(t));
  }
  function legacyCopy(t){var ta=document.createElement("textarea"); ta.value=t; ta.style.cssText="position:fixed;opacity:0"; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(e){} ta.remove();}
  function shareLink(){
    var q=new URLSearchParams(); q.set("nat",curNat);
    ["nat","job","rel","st","exp","amin","amax"].forEach(function(k){if(flt[k]) q.set(k==="nat"?"nf":k,flt[k]);});
    return location.origin+location.pathname+"?"+q.toString()+"#cvs";
  }
  function shareText(list){
    var d=D[lang], items=list.filter(function(w){return w.status!=="reserved";});
    var lines=[d.sh_head.replace("{n}",items.length),""];
    items.forEach(function(w,i){
      var jn=(w.job&&d["job_"+w.job])||"";
      var info=[((w.name||"")+(w.ref?" ("+w.ref+")":"")).trim(),w.age&&d.age_u.replace("{n}",w.age),d[w.nat]].filter(Boolean).join(" - ");
      lines.push((i+1)+") "+(jn?jn+": ":"")+info, new URL(w.file,location.href).href, "");
    });
    lines.push(d.sh_site, shareLink());
    return lines.join("\n");
  }
  // ZIP بدون ضغط (الـ PDF مضغوط أصلًا) — بدون مكتبات خارجية
  var CRC_T=null;
  function crc32(u8){
    if(!CRC_T){CRC_T=new Uint32Array(256); for(var n=0;n<256;n++){var c=n; for(var k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; CRC_T[n]=c>>>0;}}
    var crc=0xFFFFFFFF; for(var i=0;i<u8.length;i++) crc=CRC_T[(crc^u8[i])&255]^(crc>>>8); return (crc^0xFFFFFFFF)>>>0;
  }
  function makeZip(files){ // files: [{name:string, data:Uint8Array}]
    var enc=new TextEncoder(), parts=[], cd=[], off=0, now=new Date();
    var dt=((now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1))&0xFFFF, dd=(((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate())&0xFFFF;
    files.forEach(function(f){
      var nm=enc.encode(f.name), crc=crc32(f.data), sz=f.data.length;
      var lh=new DataView(new ArrayBuffer(30)); lh.setUint32(0,0x04034b50,true); lh.setUint16(4,20,true); lh.setUint16(6,0x0800,true); lh.setUint16(8,0,true); lh.setUint16(10,dt,true); lh.setUint16(12,dd,true); lh.setUint32(14,crc,true); lh.setUint32(18,sz,true); lh.setUint32(22,sz,true); lh.setUint16(26,nm.length,true); lh.setUint16(28,0,true);
      parts.push(lh.buffer,nm,f.data);
      var ch=new DataView(new ArrayBuffer(46)); ch.setUint32(0,0x02014b50,true); ch.setUint16(4,20,true); ch.setUint16(6,20,true); ch.setUint16(8,0x0800,true); ch.setUint16(10,0,true); ch.setUint16(12,dt,true); ch.setUint16(14,dd,true); ch.setUint32(16,crc,true); ch.setUint32(20,sz,true); ch.setUint32(24,sz,true); ch.setUint16(28,nm.length,true); ch.setUint32(42,off,true);
      cd.push(ch.buffer,nm); off+=30+nm.length+sz;
    });
    var cdSize=cd.reduce(function(a,b){return a+(b.byteLength||b.length);},0);
    var eo=new DataView(new ArrayBuffer(22)); eo.setUint32(0,0x06054b50,true); eo.setUint16(8,files.length,true); eo.setUint16(10,files.length,true); eo.setUint32(12,cdSize,true); eo.setUint32(16,off,true);
    return new Blob(parts.concat(cd,[eo.buffer]),{type:"application/zip"});
  }
  function safeName(x){return String(x||"").replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,80);}
  function downloadZip(list,btn,label){
    var d=D[lang], items=list.filter(function(w){return w.status!=="reserved";}), out=[], used={}, fails=0, i=0;
    btn.disabled=true;
    function next(){
      if(i>=items.length){
        out.unshift({name:"list.txt",data:new TextEncoder().encode(shareText(list))});
        var a=document.createElement("a"), u=URL.createObjectURL(makeZip(out)), t=new Date().toISOString().slice(0,10);
        a.href=u; a.download="aflak-cvs-"+t+".zip"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){URL.revokeObjectURL(u);},4000);
        btn.disabled=false; btn.textContent=fails?d.sh_zipfail:d.sh_done; setTimeout(function(){btn.textContent=label;},2500); return;
      }
      var w=items[i++]; btn.textContent=d.sh_zipping.replace("{i}",i).replace("{n}",items.length);
      fetch(w.file).then(function(r){if(!r.ok) throw 0; return r.arrayBuffer();}).then(function(buf){
        var base=safeName((w.ref?w.ref+" - ":"")+(w.name||"CV"))||("cv-"+i), nm=base+".pdf", c=1;
        while(used[nm.toLowerCase()]) nm=base+" ("+(++c)+").pdf"; used[nm.toLowerCase()]=1;
        out.push({name:nm,data:new Uint8Array(buf)});
      }).catch(function(){fails++;}).then(next);
    }
    next();
  }
  var shareN=null; // عدد السير المطلوب مشاركته/تحميله (null = الكل)
  function renderShare(list){
    var box=$("cvShare"), d=D[lang]; box.textContent="";
    var items=list.filter(function(w){return w.status!=="reserved";});
    if(!filtering()||!items.length){box.hidden=true; return;}
    box.hidden=false;
    if(shareN&&shareN>items.length) shareN=null;
    function pick(){return items.slice(0,shareN||items.length);}
    var nl=mk("label","sh-n"); nl.appendChild(mk("span","",d.sh_n));
    var ni=document.createElement("input"); ni.type="number"; ni.min="1"; ni.max=String(items.length); ni.inputMode="numeric"; ni.value=String(shareN||items.length);
    ni.setAttribute("aria-label",d.sh_n);
    ni.addEventListener("input",function(){var v=parseInt(ni.value,10); shareN=(v>=1&&v<items.length)?v:null;});
    ni.addEventListener("blur",function(){var v=parseInt(ni.value,10); if(!(v>=1)) v=items.length; if(v>items.length) v=items.length; ni.value=String(v); shareN=v<items.length?v:null;});
    nl.appendChild(ni); nl.appendChild(mk("span","sh-of",d.sh_ofn.replace("{n}",items.length)));
    box.appendChild(nl);
    function flash(b,txt,orig){b.textContent=txt; setTimeout(function(){b.textContent=orig;},2000);}
    var bc=mk("button","btn btn-line",d.sh_copy); bc.type="button";
    bc.addEventListener("click",function(){copyText(shareText(pick())); flash(bc,d.sh_done,d.sh_copy);});
    var bw=mk("button","btn btn-wa",d.sh_wa); bw.type="button";
    bw.addEventListener("click",function(){
      var t=shareText(pick()), u="https://wa.me/?text="+encodeURIComponent(t);
      if(u.length>4000){copyText(t); flash(bw,d.sh_long,d.sh_wa); return;}
      window.open(u,"_blank","noopener");
    });
    var bl=mk("button","btn btn-line",d.sh_link); bl.type="button";
    bl.addEventListener("click",function(){copyText(shareLink()); flash(bl,d.sh_done,d.sh_link);});
    var bz=mk("button","btn btn-line",d.sh_zip); bz.type="button";
    bz.addEventListener("click",function(){downloadZip(pick(),bz,d.sh_zip);});
    [bz,bc,bw,bl].forEach(function(b){box.appendChild(b);});
  }
  var mqSmall=window.matchMedia("(max-width:700px)");
  function perPage(){return 10;}
  function filtering(){return !!(flt.job||flt.rel||flt.st||flt.exp||flt.nat||flt.amin||flt.amax);}
  function goPage(n,dir){page=n; renderList(dir); var s=$("cvs"); if(s) s.scrollIntoView({behavior:"smooth",block:"start"});}
  function renderPager(pages){
    var nav=$("cvPager"), d=D[lang]; nav.textContent="";
    if(pages<2){nav.hidden=true; return;}
    nav.hidden=false; nav.setAttribute("aria-label",d.pg_nav);
    var rtl=document.documentElement.dir==="rtl";
    function btn(txt,label,target,cur){
      var b=mk("button","pg"+(cur?" on":""),txt); b.type="button"; b.setAttribute("aria-label",label);
      if(cur) b.setAttribute("aria-current","page");
      if(target<0||target>=pages||cur) b.disabled=!!(target<0||target>=pages);
      else b.addEventListener("click",function(){goPage(target,target>page?1:-1);});
      return b;
    }
    function num(i){return btn(String(i+1),d.pg_page.replace("{n}",i+1),i,i===page);}
    function gap(){var g=mk("span","pg-gap","…"); g.setAttribute("aria-hidden","true"); return g;}
    nav.appendChild(btn(rtl?"→":"←",d.pg_prev,page-1,false));
    // أول صفحة وآخر صفحة ظاهرين دايمًا، وحوالين الصفحة الحالية كام رقم
    var win=mqSmall.matches?3:5;
    if(pages<=win+2){
      for(var i=0;i<pages;i++) nav.appendChild(num(i));
    } else {
      var from=Math.max(1,Math.min(page-Math.floor(win/2),pages-1-win)), to=from+win;
      nav.appendChild(num(0));
      if(from>1) nav.appendChild(gap());
      for(var j=from;j<to;j++) nav.appendChild(num(j));
      if(to<pages-1) nav.appendChild(gap());
      var last=num(pages-1); last.classList.add("pg-last"); last.title=d.pg_last; last.setAttribute("aria-label",d.pg_last+" ("+pages+")");
      nav.appendChild(last);
    }
    nav.appendChild(btn(rtl?"←":"→",d.pg_next,page+1,false));
  }
  function renderList(dir){
    if(!curNat) return;
    if(!cvLoaded){ // السير لسه بتحمّل: كروت رمادي بلمعة بدل المكان الفاضي
      var g0=$("cvGrid"); g0.textContent=""; $("cvEmpty").hidden=true; $("cvCount").textContent="";
      $("cvPager").hidden=true; $("cvShare").hidden=true;
      for(var s0=0;s0<6;s0++) g0.appendChild(skelCard());
      return;
    }
    var d=D[lang], all=visibleList(), grid=$("cvGrid");
    // الترتيب: المتاحة الأول، وجوه كل مجموعة الأحدث إضافةً يظهر الأول
    var list=all.filter(matches).sort(function(x,y){
      var r=(x.status==="reserved"?1:0)-(y.status==="reserved"?1:0); if(r) return r;
      var tx=x._t||"", ty=y._t||""; if(tx!==ty) return tx<ty?1:-1;
      return (y._i||0)-(x._i||0);
    });
    // الترقيم: 10 سير في كل صفحة، سواء فيه بحث أو لأ.
    var per=perPage(), pages=Math.max(1,Math.ceil(list.length/per));
    if(page>=pages) page=pages-1;
    var shown=list.slice(page*per,(page+1)*per);
    $("cvCount").textContent=all.length?(d.cv_count.replace("{n}",list.length)+(list.length!==all.length?" "+d.flt_of+" "+all.length:"")):"";
    $("cvEmpty").hidden=all.length>0;
    grid.textContent="";
    if(all.length&&!list.length) grid.appendChild(mk("p","cv-none",d.flt_none));
    shown.forEach(function(w,wi){
      var url=new URL(w.file,location.href).href;
      var reserved=w.status==="reserved";
      var jobName=(w.job&&d["job_"+w.job])||"";
      var hasPhoto=!!w.photo;
      var card=mk("div","cv-card"+(reserved?" reserved":"")+(hasPhoto?" has-photo":""));
      card.tabIndex=0; card.style.setProperty("--i",wi);
      var inner=mk("div","cv-inner");
      var dash="—";
      var pickFn=function(){
        askContact(function(cn,cp){
          var dd=D[lang], who=jobName+(w.ref?" ("+w.ref+")":""); if(!who.trim()) who=w.name||"";
          var m=dd.msg_pick+who.trim()+"\n"+dd.msg_nat+dd[w.nat||curNat]+"\n"+dd.msg_cv+url+"\n"+dd.msg_name+cn+"\n"+dd.msg_phone+cp;
          window.open(wa(m),"_blank","noopener");
        });
      };
      var openFn=function(){openViewer(w,url,pickFn);};
      function actions(cls){
        var acts=mk("div","cv-actions "+cls);
        var v=mk("button","btn btn-line",d.cv_view); v.type="button";
        v.addEventListener("click",function(e){e.stopPropagation(); openFn();});
        var p;
        if(reserved){
          p=mk("button","btn btn-line cv-off",d.cv_reserved_btn); p.type="button"; p.disabled=true;
        } else {
          p=mk("button","btn btn-wa",d.cv_pick); p.type="button";
          p.addEventListener("click",function(e){e.stopPropagation(); pickFn();});
        }
        acts.appendChild(v); acts.appendChild(p); return acts;
      }
      // الوجه الأمامي (نبنيه مرتين لو فيه صورة: نصف يمين ونصف يسار ينفتحان)
      function mkFront(cls){
        var front=mk("div","cv-face cv-front "+cls);
        var top=mk("div","cv-top");
        var ic=mk("div","cv-ic"); ic.innerHTML=JOB_ICONS[w.job]||JOB_ICONS.none;
        top.appendChild(ic);
        var tt=mk("div","cv-tt");
        tt.appendChild(mk("h3","",jobName||d.cv_nojob));
        if(w.name) tt.appendChild(mk("p","cv-name",w.name));
        if(w.ref) tt.appendChild(mk("p","cv-meta",d.msg_ref+w.ref));
        if(curNat==="all"&&d[w.nat]) tt.appendChild(mk("p","cv-meta cv-natl",d[w.nat]));
        var slot=mk("span","cv-slot"); if(w.status==="available"||reserved) slot.appendChild(mk("span","cv-badge "+w.status,d["avl_"+w.status])); tt.appendChild(slot);
        top.appendChild(tt); front.appendChild(top);
        var facts=[
          [d.f_age, w.age?d.age_u.replace("{n}",w.age):dash],
          [d.f_rel, w.rel?d["rel_"+w.rel]:dash],
          [d.f_st,  w.st?d["st_"+w.st]:dash],
          [d.f_exp, w.exp?d["exp_"+w.exp]:dash]
        ];
        var dl=mk("dl","cv-facts");
        facts.forEach(function(f){var r=mk("div"); r.appendChild(mk("dt","",f[0])); r.appendChild(mk("dd","",f[1])); dl.appendChild(r);});
        front.appendChild(dl);
        front.appendChild(actions("front-acts"));
        return front;
      }
      if(hasPhoto){
        // الخلف: صورة العاملة تظهر كأنها تخرج من الشاشة
        var back=mk("div","cv-face cv-back");
        var img=mk("img","cv-pic"); img.src=relPath(w.photo); img.alt=w.name||jobName; img.loading="lazy"; img.decoding="async";
        img.addEventListener("error",function(){card.classList.remove("has-photo"); card.classList.remove("flipped"); [].forEach.call(inner.querySelectorAll(".cv-back,.cv-r"),function(n){n.remove();}); var l=inner.querySelector(".cv-l"); if(l) l.classList.remove("cv-l");});
        back.appendChild(img);
        var ov=mk("div","cv-ov");
        ov.appendChild(mk("p","cv-ov-name",w.name||jobName));
        if(w.ref||jobName) ov.appendChild(mk("p","cv-ov-meta",[jobName,w.ref].filter(Boolean).join(" · ")));
        ov.appendChild(actions("back-acts"));
        back.appendChild(ov);
        var fb=mk("button","cv-flipback","↺"); fb.type="button"; fb.setAttribute("aria-label",d.cv_flipback||"Back");
        fb.addEventListener("click",function(e){e.stopPropagation(); card.classList.remove("flipped");});
        back.appendChild(fb);
        inner.appendChild(back);
        var L=mkFront("cv-l"), R=mkFront("cv-r");
        R.setAttribute("aria-hidden","true");
        [].forEach.call(R.querySelectorAll("button"),function(b){b.tabIndex=-1;});
        inner.appendChild(L); inner.appendChild(R);
      } else {
        inner.appendChild(mkFront(""));
      }
      card.appendChild(inner);
      var touch=window.matchMedia("(hover:none)");
      card.addEventListener("click",function(){
        if(hasPhoto&&touch.matches&&!card.classList.contains("flipped")){card.classList.add("flipped"); return;}
        openFn();
      });
      card.addEventListener("keydown",function(e){ if((e.key==="Enter"||e.key===" ")&&e.target===card){e.preventDefault(); openFn();} });
      grid.appendChild(card);
    });
    renderPager(pages);
    renderShare(list);
    if(dir){ // حركة الصفحة: تدخل من ناحية زرار الاتجاه
      var rtl=document.documentElement.dir==="rtl", from=(dir>0?1:-1)*(rtl?-1:1);
      grid.classList.remove("pg-l","pg-r"); void grid.offsetWidth; grid.classList.add(from<0?"pg-l":"pg-r");
    }
  }
  if(mqSmall.addEventListener) mqSmall.addEventListener("change",function(){page=0; renderList();});
  function openViewer(w,url,pick){
    var dlg=$("cvDlg");
    if(!dlg.showModal||window.matchMedia("(pointer:coarse)").matches||window.innerWidth<700){window.open(url,"_blank","noopener");return;}
    $("cvDlgName").textContent=w.name;
    $("cvDlgOpen").href=url;
    var pb=$("cvDlgPick"), dd=D[lang], res=w.status==="reserved";
    pb.disabled=res; pb.classList.toggle("cv-off",res); pb.classList.toggle("btn-line",res); pb.classList.toggle("btn-wa",!res);
    pb.textContent=res?dd.cv_reserved_btn:dd.cv_pick;
    pb.onclick=res?null:function(){dlg.close();pick();};
    $("cvFrame").src=url;
    dlg.showModal();
  }
  $("cvDlgClose").addEventListener("click",function(){$("cvDlg").close();});
  $("cvDlg").addEventListener("click",function(e){if(e.target===this) this.close();});
  $("cvDlg").addEventListener("close",function(){$("cvFrame").src="about:blank";});
  var allBtn=$("allNatBtn"); if(allBtn) allBtn.addEventListener("click",function(){openNat("all");});
  function openNat(k){
    if(curNat!==k){flt=newFlt(); page=0;}
    if(pendingJob){flt.job=pendingJob; pendingJob=""; page=0;}
    curNat=k;
    document.querySelectorAll(".flag[data-nat]").forEach(function(f){f.setAttribute("aria-pressed",f.getAttribute("data-nat")===k?"true":"false");});
    renderCVs();
    $("cvs").scrollIntoView({behavior:"smooth",block:"start"});
  }
  document.querySelectorAll(".flag[data-nat]").forEach(function(f){
    f.addEventListener("click",function(){openNat(f.getAttribute("data-nat"));});
    f.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openNat(f.getAttribute("data-nat"));}});
  });
  $("cvBack").addEventListener("click",function(){
    curNat=null;
    document.querySelectorAll(".flag[data-nat]").forEach(function(f){f.setAttribute("aria-pressed","false");});
    renderCVs();
    $("nationalities").scrollIntoView({behavior:"smooth",block:"start"});
  });

  var TEAM = window.TEAM_DATA || [];
  var WAI = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.003 3C8.83 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.7A12.95 12.95 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16.003 3zm0 23.7c-1.95 0-3.86-.53-5.53-1.52l-.4-.24-3.98 1.01 1.06-3.88-.26-.4A10.67 10.67 0 0 1 5.3 16c0-5.88 4.82-10.7 10.7-10.7S26.7 10.12 26.7 16s-4.82 10.7-10.7 10.7zm5.87-8c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.5-.16-.72.16-.22.32-.83 1.04-1.02 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.22-.32.32-.54.1-.22.05-.4-.03-.57-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.34c.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38z"/></svg>';
  var CALLI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
  var ORG_ICONS={
    person:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="16" r="8"/><path d="M8 42c0-9 7-14 16-14s16 5 16 14z"/></svg>',
    chair:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 12 14 4l6 4 4-6 4 6 6-4-1 8z"/><circle cx="24" cy="21" r="7"/><path d="M9 44c0-9 6-14 15-14s15 5 15 14z"/></svg>',
    vice:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="16" r="7"/><path d="M3 43c0-8 6-13 16-13s16 5 16 13z"/><path d="M38 23l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10v-6z"/><path class="cutstroke" d="M34.5 33.5l2.5 2.5 4.5-5"/></svg>',
    calc:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="16" r="7"/><path d="M3 42c0-8 6-13 15-13s15 5 15 13z"/><rect x="28" y="22" width="17" height="21" rx="3"/><g class="cut"><rect x="31" y="25" width="11" height="4" rx="1"/><circle cx="33" cy="33" r="1.6"/><circle cx="37" cy="33" r="1.6"/><circle cx="41" cy="33" r="1.6"/><circle cx="33" cy="38" r="1.6"/><circle cx="37" cy="38" r="1.6"/><circle cx="41" cy="38" r="1.6"/></g></svg>',
    group:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="15" r="7"/><path d="M3 41c0-8 6-13 15-13s15 5 15 13z"/><circle cx="35" cy="24" r="4.5"/><path d="M26 43c0-6 4-10 9-10s9 4 9 10z"/></svg>'
  };
  function localNum(p){return "0"+String(p).replace(/^(966|20)/,"");}
  function renderTeam(){
    var g=$("teamGrid"); if(!g) return;
    var d=D[lang]; g.textContent="";
    var rows={};
    TEAM.forEach(function(m){var r=m.row||1; (rows[r]=rows[r]||[]).push(m);});
    Object.keys(rows).sort(function(x,y){return x-y;}).forEach(function(r,idx){
      var single=rows[r].length===1;
      if(idx>0){var lk=mk("div","org-links"+(single?" single":"")); lk.setAttribute("aria-hidden","true"); lk.appendChild(mk("i","a")); lk.appendChild(mk("i","b")); g.appendChild(lk);}
      var rowEl=mk("div","org-row"+(single?" single":""));
      rows[r].forEach(function(m){
        var title=(lang==="en"&&m.en)?m.en:m.ar;
        var c=mk("div","org-box "+(m.color||"c1"));
        var ic=mk("div","org-ic"); ic.innerHTML=ORG_ICONS[m.icon]||ORG_ICONS.person; c.appendChild(ic);
        c.appendChild(mk("h3","",title));
        var acts=mk("div","org-acts");
        var b=mk("a","org-btn wa"); b.href=waTo(m.phone,((lang==="en"?m.msg_en:m.msg_ar)||d.msg_team)); b.target="_blank"; b.rel="noopener";
        b.setAttribute("aria-label",d.team_wa+": "+title); b.title=d.team_wa; b.innerHTML=WAI;
        var cl=mk("a","org-btn call"); cl.href="tel:+"+m.phone;
        cl.setAttribute("aria-label",d.team_call+": "+title); cl.title=d.team_call; cl.innerHTML=CALLI;
        acts.appendChild(b); acts.appendChild(cl); c.appendChild(acts); rowEl.appendChild(c);
      });
      g.appendChild(rowEl);
    });
  }

  // ---- reviews ticker (moves left to right; pauses on hover / touch) ----
  var revBuilt=false;
  function renderReviews(){
    var sec=$("reviews"); if(!sec) return;
    var list=(window.REVIEWS_DATA||[]).filter(function(r){return r&&Number(r.stars)>=4&&String(r.text||"").trim().length>=15;});
    if(!list.length){sec.hidden=true; return;}
    sec.hidden=false;
    var track=$("revTrack"); track.textContent="";
    function card(r){
      var c=mk("div","rev-card");
      var st=mk("div","rev-stars"), n=Math.min(5,Math.round(Number(r.stars)));
      st.setAttribute("role","img"); st.setAttribute("aria-label",n+"/5");
      for(var i=0;i<5;i++){var sp=mk("span",i<n?"on":"off","\u2605"); sp.style.setProperty("--s",i); st.appendChild(sp);}
      c.appendChild(st);
      var tx=mk("p","rev-text",String(r.text).trim()); tx.setAttribute("dir","auto"); c.appendChild(tx);
      var meta=mk("div","rev-meta"), who=mk("span","rev-who"), av=mk("span","rev-av",firstLetter(r.name));
      av.setAttribute("aria-hidden","true"); av.style.setProperty("--av",avColor(r.name));
      who.appendChild(av); who.appendChild(mk("b","",r.name||"")); meta.appendChild(who);
      var src=mk("span",""); src.setAttribute("data-i18n","rev_src"); meta.appendChild(src);
      c.appendChild(meta);
      return c;
    }
    var CARD=356, vw=Math.max(window.innerWidth,(window.screen&&window.screen.width)||0,1280)+40;
    var reps=Math.max(1,Math.ceil(vw/(CARD*list.length)));
    function buildSet(){var s=mk("div","rev-set"); for(var k=0;k<reps;k++) list.forEach(function(r){s.appendChild(card(r));}); return s;}
    var s1=buildSet(), s2=buildSet(); s2.setAttribute("aria-hidden","true");
    track.appendChild(s1); track.appendChild(s2);
    track.style.setProperty("--rev-dur",Math.max(24,Math.round(reps*list.length*CARD/55))+"s");
    // يقف لما العميل يلمس الشريط على الموبايل (والماوس بيوقفه من الـ CSS)
    var tk=track.parentNode;
    if(tk&&!tk._held){tk._held=1;
      tk.addEventListener("touchstart",function(){tk.classList.add("held");},{passive:true});
      ["touchend","touchcancel"].forEach(function(ev){tk.addEventListener(ev,function(){tk.classList.remove("held");},{passive:true});});
    }
    // النجوم تتملي لما الكرت يظهر قدام العميل
    var cards=track.querySelectorAll(".rev-card");
    if(REDUCE||!("IntersectionObserver" in window)){[].forEach.call(cards,function(c){c.classList.add("lit");}); return;}
    var io3=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("lit"); io3.unobserve(en.target);}});},{threshold:0.6});
    [].forEach.call(cards,function(c){io3.observe(c);});
  }

  // org chart entrance
  (function(){
    var org=$("teamGrid"); if(!org) return;
    if("IntersectionObserver" in window){
      var io2=new IntersectionObserver(function(es){
        es.forEach(function(en){ if(en.isIntersecting){org.classList.add("in"); io2.disconnect();} });
      },{threshold:0.3});
      io2.observe(org);
    } else { org.classList.add("in"); }
  })();

  // scroll reveal
  var rows=document.querySelectorAll(".row");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in"); io.unobserve(en.target);} });
    },{threshold:0.22});
    rows.forEach(function(r){io.observe(r);});
  } else { rows.forEach(function(r){r.classList.add("in");}); }
  // ===== v43: لمسات الشكل والحركة =====
  var REDUCE=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  Object.assign(D.ar,{st_cvs:"سيرة ذاتية متاحة",st_nats:"جنسيات",st_jobs:"خدمات استقدام",st_days:"يوم مدة الاستقدام",fab_tip:"كلمنا على واتساب"});
  Object.assign(D.en,{st_cvs:"CVs available",st_nats:"Nationalities",st_jobs:"Services",st_days:"Days to arrival",fab_tip:"Chat with us"});
  function firstLetter(n){
    var t=String(n||"").trim(), m=null;
    try{m=t.match(/\p{L}/u);}catch(e){m=t.match(/[A-Za-z\u0600-\u06FF]/);}
    return m?m[0].toUpperCase():"★";
  }
  var AV=["#0E5C63","#1B7F8C","#2E7D6E","#6A57A5","#9A7B1E","#B5476B","#3D5A99","#00796B"];
  function avColor(n){var h=0,t=String(n||""); for(var i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))>>>0; return AV[h%AV.length];}
  function skelCard(){
    var c=mk("div","cv-skel"); c.setAttribute("aria-hidden","true");
    var top=mk("div","sk-top"); top.appendChild(mk("span","sk ic"));
    var tx=mk("div"); ["w60","w80","w40"].forEach(function(w){tx.appendChild(mk("span","sk "+w));}); top.appendChild(tx);
    c.appendChild(top);
    var f=mk("div","sk-facts"); for(var i=0;i<4;i++) f.appendChild(mk("span","sk w60")); c.appendChild(f);
    c.appendChild(mk("span","sk btn1")); c.appendChild(mk("span","sk btn1"));
    return c;
  }
  // (2) العنوان كلمة كلمة
  function splitHero(){
    var h=document.querySelector(".hero h1"); if(!h) return;
    var words=h.textContent.trim().split(/\s+/); h.textContent="";
    words.forEach(function(w,i){
      if(i) h.appendChild(document.createTextNode(" "));
      var s=mk("span","w",w); s.style.setProperty("--i",i); h.appendChild(s);
    });
    h.classList.add("split");
  }
  // (3) الأرقام اللي بتعدّ
  var statsSeen=false, statsDone=false;
  function countTo(el,to,dur){
    if(REDUCE){el.textContent=String(to); return;}
    var t0=null;
    function step(t){if(t0===null) t0=t; var p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3); el.textContent=String(Math.round(to*e)); if(p<1) requestAnimationFrame(step);}
    el.textContent="0"; requestAnimationFrame(step);
  }
  function statValues(){
    // السير = نفس العدد اللي بيظهر في "كل الجنسيات"، الجنسيات = الأعلام الظاهرة، الخدمات = خيارات فورم الطلب (من غير "طلب تفويض")
    var cvs=0, nats=0, jobs=0;
    document.querySelectorAll(".flags .flag[data-nat]").forEach(function(f){if(!f.hidden) nats++;});
    Object.keys(CVS).forEach(function(k){ if(natOff(k)) return; (CVS[k]||[]).forEach(function(w){ if(w.status!=="hidden") cvs++; }); });
    var ft=$("fType"); if(ft) [].forEach.call(ft.options,function(o){if(o.value!=="svc6"&&!o.hidden) jobs++;});
    return {cvs:cvs,nats:nats,jobs:jobs};
  }
  function updateStats(){
    if(!statsSeen||!cvLoaded||statsDone) return;
    statsDone=true;
    var v=statValues();
    document.querySelectorAll(".stats [data-count]").forEach(function(el){var n=v[el.getAttribute("data-count")]||0; countTo(el,n,n>50?1800:1100);});
    document.querySelectorAll(".stats [data-to]").forEach(function(el){countTo(el,+el.getAttribute("data-to"),1100);});
  }
  (function(){
    var st=$("stats"); if(!st) return;
    function seen(){st.classList.add("in"); statsSeen=true; updateStats();}
    if("IntersectionObserver" in window){
      var io4=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io4.disconnect(); seen();}});},{threshold:0.35});
      io4.observe(st);
    } else seen();
  })();
  // (1) + (4) السكرول: الخلفية أبطأ من الكلام، الهيدر الزجاجي، وشريط التقدّم
  (function(){
    var hero=document.querySelector(".hero"), top=document.querySelector(".top"), ticking=false;
    var mobile=window.matchMedia("(max-width:980px)");
    function upd(){
      ticking=false;
      var y=window.scrollY||window.pageYOffset||0, max=document.documentElement.scrollHeight-window.innerHeight;
      if(top){top.classList.toggle("scrolled",y>24); top.style.setProperty("--sp",max>0?Math.min(1,y/max).toFixed(4):"0");}
      if(hero&&!REDUCE&&y<hero.offsetHeight+200) hero.style.setProperty("--hp",(y*(mobile.matches?0.18:0.3)).toFixed(1)+"px");
    }
    function on(){if(!ticking){ticking=true; requestAnimationFrame(upd);}}
    window.addEventListener("scroll",on,{passive:true});
    window.addEventListener("resize",on);
    upd();
  })();
  // (5) الأعلام: ميلة مع الماوس + طبقة الرفرفة
  document.querySelectorAll(".flags .flag").forEach(function(f){
    var wv=mk("span","fl-wave"); wv.setAttribute("aria-hidden","true"); f.insertBefore(wv,f.querySelector(".nm"));
    if(REDUCE) return;
    f.addEventListener("mousemove",function(e){
      var r=f.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      f.style.setProperty("--ry",(x*16).toFixed(2)+"deg"); f.style.setProperty("--rx",(-y*14).toFixed(2)+"deg");
    });
    f.addEventListener("mouseleave",function(){f.style.removeProperty("--rx"); f.style.removeProperty("--ry");});
  });
  // (8) زرار واتساب: "كلمنا" تظهر بعد ثواني وتختفي
  (function(){
    var fab=$("fab"); if(!fab) return;
    var tip=mk("span","fab-tip"); tip.setAttribute("data-i18n","fab_tip"); tip.setAttribute("aria-hidden","true"); fab.appendChild(tip);
    // تظهر مرة واحدة: أول ما العميل ينزل تحت الصفحة الأولى (علشان ما تغطيش الأرقام)، أو بعد 10 ثواني لو ما نزلش
    var shown=false, hero=document.querySelector(".hero");
    function show(){if(shown) return; shown=true; window.removeEventListener("scroll",chk); fab.classList.add("tip-on"); setTimeout(function(){fab.classList.remove("tip-on");},6000);}
    function chk(){if((window.scrollY||0)>(hero?hero.offsetHeight+200:700)) setTimeout(show,600);}
    window.addEventListener("scroll",chk,{passive:true});
    setTimeout(show,10000);
  })();
  // (9) موجة مكان الضغطة على الأزرار
  document.addEventListener("pointerdown",function(e){
    if(REDUCE) return;
    var b=e.target.closest&&e.target.closest(".btn"); if(!b||b.disabled) return;
    var r=b.getBoundingClientRect(), sz=Math.max(r.width,r.height)*2.2, s=mk("span","rip");
    s.style.width=s.style.height=sz+"px"; s.style.left=(e.clientX-r.left-sz/2)+"px"; s.style.top=(e.clientY-r.top-sz/2)+"px";
    b.appendChild(s); setTimeout(function(){s.remove();},700);
  },{passive:true});
  // (10) الأسئلة الشائعة: تتفتح وتتقفل بنعومة
  document.querySelectorAll("#faq details").forEach(function(dt){
    var sm=dt.querySelector("summary"), body=dt.querySelector("p"); if(!sm||!dt.animate) return;
    sm.addEventListener("click",function(e){
      if(REDUCE) return;
      e.preventDefault();
      if(dt._a){dt._a.cancel(); dt._a=null;}
      var cs=getComputedStyle(dt), closed=sm.offsetHeight+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
      var from=dt.offsetHeight, closing=dt.open, to;
      dt.style.overflow="hidden";
      if(closing){dt.classList.add("closing"); to=closed;}
      else {dt.classList.remove("closing"); dt.open=true; to=dt.offsetHeight; if(body) body.animate([{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"none"}],{duration:380,easing:"ease-out"});}
      var a=dt.animate({height:[from+"px",to+"px"]},{duration:380,easing:"cubic-bezier(.2,.8,.2,1)"});
      dt._a=a;
      a.onfinish=function(){dt._a=null; if(closing) dt.open=false; dt.classList.remove("closing"); dt.style.overflow="";};
    });
  });
  function polishApply(){splitHero();}
  apply();
  var _q=new URLSearchParams(location.search), _n=_q.get("nat"), _s=_q.get("svc");
  if(_s&&D.ar.svcs[_s]&&$("fType")) $("fType").value=_s;
  loadCVJson().then(function(){
    if(_n==="all"){
      openNat("all");
      ["job","rel","st","exp","amin","amax"].forEach(function(k){if(_q.get(k)) flt[k]=_q.get(k);});
      if(_q.get("nf")) flt.nat=_q.get("nf");
      renderFilters(); renderList();
    } else if(_n&&/^n[1-6]$/.test(_n)&&!document.querySelector('.flag[data-nat="'+_n+'"][hidden]')){
      openNat(_n);
      ["job","rel","st","exp","amin","amax"].forEach(function(k){if(_q.get(k)) flt[k]=_q.get(k);});
      renderFilters(); renderList();
    }
  });
})();
/* v42: خلفية زر "كل الجنسيات" = الأعلام المتاحة */
(function(){try{
  var st=document.querySelector("#allNatBtn .bf-strip"); if(!st) return;
  Array.prototype.forEach.call(document.querySelectorAll(".flags .flag[data-nat] svg"),function(sv){
    var li=sv.closest(".flag"); if(!li||li.hidden||li.offsetParent===null) return;
    var c=sv.cloneNode(true); c.removeAttribute("id"); st.appendChild(c);
  });
}catch(e){}})();
