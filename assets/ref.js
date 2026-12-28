/* روابط الموظفين: كل موظف ليه رابط خاص للموقع  https://aflakrecruitment.com/?r=<الكود>
   العميل اللي يدخل من رابط موظف، كل أزرار واتساب (اختيار عاملة، فورم الاستفسار، الزرار العايم)
   بتروح لرقم الموظف ده، والموقع بيفتكره 30 يوم. من غير كود: رقم المالك زي الأول.
   أزرار "فريق العمل" (الشكاوى / الاستعلام / التوظيف) ورقم الاتصال في الفوتر مش بيتغيّروا.
   لإضافة موظف: سطر جديد في STAFF (الكود حروف إنجليزي صغيرة، والرقم بالصيغة الدولية 9665xxxxxxxx). */
(function(){
  var OWNER = "966554084322";
  var STAFF = {
    hamam:   {name:"Mohammed Hamam",   phone:"966555317588"},
    fahad:   {name:"Abo Fahad",        phone:"966554084322"},
    khaled:  {name:"Khaled Tarek",     phone:"966502255955"},
    amer:    {name:"Mohammed Amer",    phone:"966505538004"},
    abbas:   {name:"Ahmed Abbas",      phone:"966554566335"},
    ibrahim: {name:"Mohammed Ibrahim", phone:"966554566360"},
    azzam:   {name:"Mohammed Azzam",   phone:"966554144889"},
    roshdy:  {name:"Ahmed Roshdy",     phone:"966559091933"},
    faisal:  {name:"Om Faisal",        phone:"966505538006"}
  };
  var DAYS = 30, KEY = "aflakRef", code = null;
  try{
    var r = (new URLSearchParams(location.search).get("r") || "").toLowerCase().trim();
    if(STAFF[r]){
      code = r; localStorage.setItem(KEY, JSON.stringify({c:r, t:Date.now()}));
    } else {
      var o = JSON.parse(localStorage.getItem(KEY) || "null");
      if(o && STAFF[o.c] && Date.now() - o.t < DAYS*864e5) code = o.c;
      else if(o) localStorage.removeItem(KEY);
    }
  }catch(e){}
  var me = code ? STAFF[code] : null;
  window.AFLAK_REF = {
    code: code, staff: me, phone: me ? me.phone : OWNER, owner: OWNER, list: STAFF,
    // للصفحات الفرعية: روابط واتساب الثابتة اللي رايحة لرقم المالك تتحوّل لرقم الموظف
    fixLinks: function(){
      if(!me || me.phone === OWNER) return;
      document.querySelectorAll('a[href^="https://wa.me/'+OWNER+'"]').forEach(function(a){
        try{
          var u = new URL(a.href), t = u.searchParams.get("text") || "";
          a.href = "https://wa.me/"+me.phone+"?text="+encodeURIComponent(t+"\n\nعن طريق: "+me.name);
        }catch(e){ a.href = a.href.replace("wa.me/"+OWNER, "wa.me/"+me.phone); }
      });
    }
  };
})();
