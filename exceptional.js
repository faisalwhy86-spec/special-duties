'use strict';
function normalizeID(raw) {
  const value = raw.trim().replace(/^<@!?(\d+)>$/, '$1');
  return /^\d{17,20}$/.test(value) ? value : null;
}
function createTemplate(id, trainer, number, outcome) {
  const recipients = '**ترسـل نسخـة الــى /** \n\n' +
    '**مـديـر : <@&1071933313813594252> الـ <@&1071933296629526558> <@432968749478445066> **  \n \n' +
    '**نـائـب مـديـر : <@&1071933313813594252> الـ <@&1071933297313189988> <@1265729094902087783>**';
  if (outcome === 'fail') {
    return '`دورة أستثنائية رقم ' + number + ' `\n\n\n' +
      'مـسـتـلـم الرسـوم التـدريبية : <@' + trainer + '>\n\n' +
      '  لم يتم  اجتياز الدورة بنجاح راسب ❌ \n\n\n\n' +
      'للمتدرب : <@' + id + '>\n\n' + recipients;
  }
  return '`دورة أستثنائية رقم ' + number + '`\n\n' +
    'مـسـتـلـم الرسـوم التـدريبية :   <@' + trainer + '> \n\n' +
    '  تم اجتياز الدورة بنجاح ✅ \n\n' +
    'طلب إعطاء رول :  <@&1071933316472787094> \n\n' +
    'للمتدرب :  <@' + id + '>\n\n' + recipients;
}
if (typeof document !== 'undefined') {
  const form=document.getElementById('course-form'), trainee=document.getElementById('trainee'), trainer=document.getElementById('trainer'), number=document.getElementById('number'), result=document.getElementById('result'), copy=document.getElementById('copy'), formStatus=document.getElementById('form-status'), copyStatus=document.getElementById('copy-status');
  function show(el,message,type) {el.textContent=message;el.className='status '+type;}
  form.addEventListener('input',e=>{if(e.target.name==='outcome' && result.value){generate();return;}result.value='';copy.disabled=true;show(formStatus,'','');show(copyStatus,'يحافظ النسخ على تنسيق الديسكورد والمنشنات الأصلية.','');});
  function generate(){
    const id=normalizeID(trainee.value), trainerId=normalizeID(trainer.value), n=number.value.trim(), outcome=form.elements.outcome.value;
    if(!trainerId){show(formStatus,'تأكد أن آيدي المدرب يتكون من 17 إلى 20 رقمًا.','bad');trainer.focus();return;}
    if(!id){show(formStatus,'تأكد أن آيدي المتدرب يتكون من 17 إلى 20 رقمًا.','bad');trainee.focus();return;}
    if(!/^\d+$/.test(n)){show(formStatus,'أدخل رقم دورة صحيحًا.','bad');number.focus();return;}
    result.value=createTemplate(id,trainerId,n,outcome);copy.disabled=false;show(formStatus,'تم إنشاء النموذج بنجاح.','good');show(copyStatus,'النموذج جاهز للنسخ.','good');
  }
  form.addEventListener('submit',e=>{e.preventDefault();generate();});
  copy.addEventListener('click',async()=>{
    if(!result.value)return;
    try{await navigator.clipboard.writeText(result.value);show(copyStatus,'تم نسخ النموذج.','good');}
    catch(err){result.focus();result.select();try{if(document.execCommand('copy')){show(copyStatus,'تم نسخ النموذج.','good');return;}}catch(e){}show(copyStatus,'تم تحديد النموذج، انسخه يدويًا.','bad');}
  });
}
