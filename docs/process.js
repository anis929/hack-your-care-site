(()=>{const motionEnabled=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches;const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));  const steps=[
    {short:'Le besoin',tag:'POSER LES BONNES QUESTIONS',title:'Tout commence<br>par votre besoin.',description:'Le sujet, les objectifs, le bon format. Nous prenons le temps de comprendre ce qui fera avancer votre projet.',you:'Vous partagez votre enjeu, vos attentes et votre calendrier.',hyc:'Nous précisons le périmètre, le format et les expertises à mobiliser.',expertTitle:'Votre expérience.<br>Votre point de départ.',expertDescription:'Votre métier, vos sujets de prédilection et vos envies. Votre profil nous aide à vous proposer des missions pertinentes.',expertYou:'Vous partagez votre pratique, vos centres d’intérêt et vos disponibilités.',expertHyc:'Nous découvrons votre expertise pour identifier les bonnes opportunités.',state:'D’ABORD, VOUS ÉCOUTER.'},
    {short:'La rencontre',tag:'LES BONNES PERSONNES',title:'La bonne expertise.<br>La bonne rencontre.',description:'Nous identifions les profils pertinents, en santé humaine comme animale. Vous rencontrez les professionnels qui peuvent faire la différence.',you:'Vous échangez avec les profils proposés et validez l’adéquation au projet.',hyc:'Nous recherchons, qualifions et organisons la mise en relation.',expertTitle:'Une proposition<br>qui vous ressemble.',expertDescription:'Une mission correspond à votre expérience ? Nous vous présentons le sujet, le format et les conditions pour décider en connaissance de cause.',expertYou:'Vous posez vos questions et restez libre d’accepter ou de refuser.',expertHyc:'Nous vous présentons le projet et facilitons les premiers échanges.',state:'LES IDÉES RENCONTRENT LE TERRAIN.'},
    {short:'Le cadre',tag:'PARTIR SUR DE BONNES BASES',title:'Un cadre clair.<br>Pour chacun.',description:'Objectifs, livrables, calendrier, rémunération : les modalités de la collaboration sont définies avant de démarrer.',you:'Vous validez les conditions et les engagements de la mission.',hyc:'Nous coordonnons le devis, les documents et la contractualisation selon le périmètre confié.',expertTitle:'Tout est posé.<br>Avant de commencer.',expertDescription:'Le contenu de la mission, les attendus et la rémunération sont précisés en amont pour une collaboration sereine.',expertYou:'Vous prenez connaissance des conditions et validez votre participation.',expertHyc:'Nous formalisons le cadre et coordonnons la contractualisation.',state:'LE BON CADRE POUR AVANCER.'},
    {short:'Les déclarations',tag:'L’ADMINISTRATIF, ACCOMPAGNÉ',title:'Les déclarations<br>légales.',description:'Nous identifions les obligations applicables à l’intervention du professionnel de santé.',you:'Vous transmettez les informations utiles et validez les éléments nécessaires.',hyc:'Nous prenons en charge les déclarations prévues, notamment auprès de l’Ordre concerné si nécessaire.',expertTitle:'Votre expertise.<br>Moins d’administratif.',expertDescription:'Nous vous accompagnons dans les documents et informations à fournir, selon votre statut et le cadre de la collaboration.',expertYou:'Vous nous transmettez les informations et documents requis.',expertHyc:'Nous vous guidons et coordonnons les formalités prévues pour la mission.',state:'LES FORMALITÉS TROUVENT LEUR PLACE.'},
    {short:'La mission',tag:'PLACE À L’EXPERTISE',title:'C’est le moment<br>de faire avancer l’idée.',description:'Entretien, atelier, contenu ou formation : les expertises se rencontrent et le projet prend forme.',you:'Vous collaborez avec les professionnels et partagez vos retours.',hyc:'Nous coordonnons les échanges, le suivi et les livrables selon l’accompagnement choisi.',expertTitle:'Votre quotidien<br>devient une contribution.',expertDescription:'Vous partagez votre expérience sur un sujet que vous connaissez, dans un format adapté à la mission.',expertYou:'Vous apportez votre regard terrain et réalisez la mission convenue.',expertHyc:'Nous préparons les échanges et restons votre point de contact.',state:'L’EXPERTISE ENTRE EN MOUVEMENT.'},
    {short:'Le règlement',tag:'FAIRE DURER LE LIEN',title:'Les intervenants<br>sont rémunérés.',description:'Nous faisons le bilan de la collaboration et organisons sa clôture. Une rencontre peut en faire naître d’autres.',you:'Vous validez les livrables et partagez votre retour sur la collaboration.',hyc:'Hack Your Care gère la facturation et la rémunération des professionnels de santé selon les modalités convenues.',expertTitle:'Une contribution.<br>Et de nouvelles envies.',expertDescription:'Votre mission se termine. Nous faisons le point avec vous et restons en lien pour les prochaines opportunités.',expertYou:'Vous partagez votre retour et les éléments utiles à la clôture.',expertHyc:'Nous suivons la rémunération selon les conditions convenues et restons en contact.',state:'LE PROJET AVANCE. LE LIEN RESTE.'}
  ];
  const tabs=[...document.querySelectorAll('[data-process]')];
  const perspectives=[...document.querySelectorAll('[data-perspective]')];
  const detail=document.querySelector('.process-detail');
  const visual=document.querySelector('.flow-visual');
  const previous=document.getElementById('process-prev'),next=document.getElementById('process-next');
  let selected=0,perspective='project',detailAnimation;
  function selectStep(index,focus=false,animate=true){
    selected=clamp(index,0,steps.length-1);
    const step=steps[selected],expert=perspective==='expert';
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===selected));tab.tabIndex=i===selected?0:-1;});
    document.getElementById('process-panel').setAttribute('aria-labelledby','process-tab-'+selected);
    document.getElementById('process-number').textContent=String(selected+1).padStart(2,'0');
    document.getElementById('process-tag').textContent=step.tag;
    document.getElementById('process-title').innerHTML=expert?step.expertTitle:step.title;
    document.getElementById('process-description').textContent=expert?step.expertDescription:step.description;
    document.getElementById('process-you').textContent=expert?step.expertYou:step.you;
    document.getElementById('process-hyc').textContent=expert?step.expertHyc:step.hyc;
    document.getElementById('flow-state').textContent=step.state;
    document.getElementById('process-short').textContent=step.short;
    document.querySelector('.flow-label-left').innerHTML=expert?'VOTRE<br>EXPERTISE':'VOTRE PROJET';
    document.querySelector('.flow-label-right').innerHTML=expert?'LE PROJET<br>À FAIRE AVANCER':'L’EXPERTISE<br>DU TERRAIN';
    visual.dataset.step=String(selected);
    previous.disabled=selected===0;next.disabled=selected===steps.length-1;
    detailAnimation?.cancel();
    if(animate&&motionEnabled())detailAnimation=detail.animate([{opacity:.2,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
    if(focus)tabs[selected].focus();
  }
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>selectStep(index));
    tab.addEventListener('keydown',event=>{
      let target;
      if(event.key==='ArrowRight'||event.key==='ArrowDown')target=(index+1)%steps.length;
      else if(event.key==='ArrowLeft'||event.key==='ArrowUp')target=(index+steps.length-1)%steps.length;
      else if(event.key==='Home')target=0;else if(event.key==='End')target=steps.length-1;else return;
      event.preventDefault();selectStep(target,true);
    });
  });
  perspectives.forEach(button=>button.addEventListener('click',()=>{
    perspective=button.dataset.perspective;
    perspectives.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    selectStep(selected);
  }));
  previous.addEventListener('click',()=>selectStep(selected-1));
  next.addEventListener('click',()=>selectStep(selected+1));
  selectStep(0,false,false);
})();
