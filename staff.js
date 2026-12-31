'use strict';
const endpoint='https://faisal.skillfulredwood512.chatgpt.site';
const groups=[['leader','مسؤول الدورة'],['deputy','نائب المسؤول'],['supervisor','الإشراف'],['trainer','المدربون']];
const root=document.getElementById('staff-content');
function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function avatar(m){if(m?.hasPhoto&&/^[0-9a-f-]{36}$/.test(m.id)){const img=el('img','avatar');img.src=endpoint+'/staff/photo/'+encodeURIComponent(m.id);img.alt=m.name;img.loading='lazy';if(m.id==='41e6e9cd-a063-4285-9305-37d1d8088b29'||(m.role==='deputy'&&m.name==='محمد بن دهمان'))img.style.objectPosition='22% center';return img;}const a=el('span','avatar',m?[...m.name.trim()][0]||'✦':'✦');a.setAttribute('aria-hidden','true');return a;}
function render(people){
  const leaders=el('div','leader-grid');root.replaceChildren(leaders);
  for(const [role,title] of groups.slice(0,2)){
    const rows=people.filter(m=>m.role===role);
    for(const m of rows.length?rows:[null]){
      const card=el('article','panel leader');card.append(avatar(m),el('h2','',title),m?el('h3','',m.name):el('p','muted','لم يتم تحديد الاسم بعد'));leaders.append(card);
    }
  }
  for(const [role,title] of groups.slice(2)){
    const section=el('section','section');section.append(el('h2','',title));const rows=people.filter(m=>m.role===role);
    if(rows.length){const roster=el('div','roster');for(const m of rows){const card=el('article','panel member');card.append(avatar(m),el('h3','',m.name));roster.append(card);}section.append(roster);}else section.append(el('p','empty','لا يوجد أعضاء مضافون حالياً.'));root.append(section);
  }
}
async function load(){
  root.replaceChildren(el('p','muted','جاري تحميل المنسوبين…'));
  try{const response=await fetch(endpoint+'/api/public/staff',{cache:'no-store',credentials:'omit'});if(!response.ok)throw new Error('Unable to load');const people=await response.json();if(!Array.isArray(people))throw new Error('Invalid data');render(people.filter(x=>x&&typeof x.name==='string'&&typeof x.role==='string'&&typeof x.id==='string'));}
  catch{const retry=el('button','','إعادة المحاولة');retry.addEventListener('click',load);root.replaceChildren(el('p','muted','تعذر تحميل المنسوبين حالياً.'),retry);}
}
load();
