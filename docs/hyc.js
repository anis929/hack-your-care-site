(()=>{
 const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
 const body=document.body,params=new URLSearchParams(location.search);
 const variants=q('#nav-variants');
 let mode=body.dataset.audience;
 if(variants){
   let saved='';try{saved=sessionStorage.getItem('hyc-profile')}catch{}
   const selected=params.get('profil')||saved;
   if(['pds','entreprise'].includes(selected)){
     mode=selected;
     const html=JSON.parse(variants.textContent)[mode];
     if(html)q('.mast').outerHTML=html;
   }
 }
 body.dataset.audience=mode;
 if(mode)try{sessionStorage.setItem('hyc-profile',mode)}catch{}
 const current=location.pathname.split('/').pop()||'index.html';
 all('.mast a').forEach(a=>{if(a.getAttribute('href').split('?')[0]===current)a.setAttribute('aria-current','page')});
 if(mode)all('a[href]').forEach(a=>{
  const href=a.getAttribute('href');
  if(/^(communaute|a-propos|faq)\.html(#|$)/.test(href))a.search='?profil='+mode;
 });
 const menu=q('#mobile-menu'),toggle=q('.menu-toggle'),opener=q('.offer-nav button'),sub=q('#catalog-links');
 function expand(open){if(!opener)return;sub.hidden=!open;opener.setAttribute('aria-expanded',String(open));opener.setAttribute('aria-label',open?'Replier nos solutions':'Déplier nos solutions')}
 function mobile(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');if(!open)expand(false)}
 toggle.onclick=()=>mobile(!menu.classList.contains('open'));
 if(opener)opener.onclick=()=>expand(sub.hidden);
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(sub&&!sub.hidden){expand(false);opener.focus()}else if(menu.classList.contains('open')){mobile(false);toggle.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.offer-nav'))expand(false);if(e.target.closest('a')||!e.target.closest('.mast'))mobile(false)});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.offer-nav'))expand(false);if(!e.target.closest('.mast'))mobile(false)});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target)}}),{rootMargin:'60px'});
  document.documentElement.classList.add('js-motion');
  all('.reveal').forEach(el=>obs.observe(el));
 }
 const places=all('[data-place]'),map=q('.hy-map');
 function selectPlace(button){
   const code=button.dataset.place,name=button.dataset.name||q('[data-name]',button)?.textContent.trim()||button.childNodes[1].textContent.trim();
   places.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   map.dataset.current=code;
   all('[data-stop]',map).forEach(p=>p.classList.toggle('active',p.dataset.stop===code));
   q('#place-label').textContent='France → '+name;
   const value=q('[data-total]',button)?.textContent.trim();
   if(value&&button.dataset.confirmed==='true')q('#place-label').textContent+=' · '+value+' membres';
   if(mode==='entreprise'){q('#place-mail').href='contact.html?pays='+code;q('#place-mail').textContent='Parler de ce projet ↗'}
 }
 if(places.length&&map){places.forEach(b=>b.onclick=()=>selectPlace(b));selectPlace(places[0])}
 const jobs=all('[data-share]');
 jobs.forEach((b,i)=>{b.onclick=()=>{
  jobs.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
  q('#pct').textContent=q('b',b).textContent;q('#job').textContent=q('span',b).textContent;
  all('[data-ring]').forEach((arc,n)=>arc.classList.toggle('muted',i!==n));
 }});
 const picker=q('#region-picker');
 if(picker){
  const paths=all('.atlas-region'),list=all('[data-locate]');
  function region(key){
   const row=list.find(el=>el.dataset.locate===key);if(!row)return;
   picker.value=key;q('#region-name').textContent=q('span',row).textContent;q('#part-region').textContent=q('b',row).textContent;
   [...paths,...list].forEach(el=>{const sel=(el.dataset.region||el.dataset.locate)===key;el.classList.toggle('is-selected',sel);el.setAttribute('aria-pressed',String(sel))});
   all('[data-code]').forEach(el=>el.classList.toggle('selected',el.dataset.code===key));
  }
  paths.forEach(el=>{el.onclick=()=>region(el.dataset.region);el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}});
  list.forEach(el=>el.onclick=()=>region(el.dataset.locate));
  picker.onchange=()=>region(picker.value);
  all('.slide-region button').forEach((el,i)=>el.onclick=()=>region(picker.options[(picker.selectedIndex+(i?1:-1)+list.length)%list.length].value));
  region(picker.value);
  if(mode==='entreprise'){q('.hy-territories p').textContent='Dans quel territoire souhaitez-vous réunir des professionnels de santé ?';q('.collective-lead').textContent='Explorez les métiers et les régions de notre réseau pour construire votre panel ou trouver un expert.'}
 }
 const form=q('#project-form');
 if(form){
  const els=form.elements;
  if([...els.besoin.options].some(o=>o.value===params.get('besoin')))els.besoin.value=params.get('besoin');
  const country=new Map([['espagne','Espagne'],['italie','Italie'],['allemagne','Allemagne'],['quebec','Québec'],['royaume-uni','Royaume-Uni']]).get(params.get('pays'));
  if(params.get('public')==='vet')els.message.value='Je souhaite mobiliser des vétérinaires pour ';
  if(country)els.message.value='Territoire souhaité : '+country+'\n';
  const review=q('.ready'),copy=q('.copy'),draft=q('textarea',review);
  form.onsubmit=e=>{
   e.preventDefault();
   const v=k=>els.namedItem(k).value.trim();
   const subject='Projet HYC · '+els.besoin.selectedOptions[0].textContent+' · '+v('organisation');
   draft.value=['Bonjour,','',subject,v('message'),'',v('nom'),v('email'),v('telephone')].join('\n');
   review.hidden=false;copy.textContent='Copier la demande';
   location.href='mailto:contact@hackyourcare.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft.value);
  };
  form.oninput=()=>{review.hidden=true};
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(draft.value);copy.textContent='Demande copiée'}catch{draft.select();copy.textContent='Utilisez la commande Copier'}};
  q('button[type=submit]',form).disabled=false;
 }
})();
