(()=>{
 const places=[...document.querySelectorAll('[data-place]')],map=document.querySelector('.hy-map');
 function selectPlace(button){
   const code=button.dataset.place, name=button.dataset.name || button.querySelector('[data-name]')?.textContent.trim() || button.childNodes[1]?.textContent.trim();
   places.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   map.dataset.current=code;
   map.querySelectorAll('[data-stop]').forEach(p=>p.classList.toggle('active',p.dataset.stop===code));
   document.getElementById('place-label').textContent='France → '+name;
   const value=button.querySelector('[data-total]')?.textContent.trim();
   if(value && button.dataset.confirmed==='true')document.getElementById('place-label').textContent+=' · '+value+' membres';
   document.getElementById('place-mail').href='mailto:contact@hackyourcare.com?subject='+encodeURIComponent('Projet de santé · '+name);
 }
 if(places.length && map){
  places.forEach(b=>b.addEventListener('click',()=>selectPlace(b)));selectPlace(places[0]);
 }
 const facts=document.querySelector('.hy-facts');
 if(facts && 'IntersectionObserver' in window){
  const obs=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){facts.classList.add('hy-seen');obs.disconnect()}},{threshold:.2});obs.observe(facts);
 }
 if(!document.body.classList.contains('page-directory'))return;
 const toggle=document.querySelector('.menu-toggle'),menu=document.getElementById('mobile-menu'),dialog=document.querySelector('#contact-dialog');
 function show(open){menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')}
 toggle.addEventListener('click',()=>show(menu.hidden));
 menu.addEventListener('click',()=>show(false));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){show(false);toggle.focus()}});
 document.querySelectorAll('[data-dialog="contact"]').forEach(b=>b.addEventListener('click',()=>{dialog.showModal();document.body.classList.add('dialog-open')}));
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
})();
