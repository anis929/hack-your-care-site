(() => {
  const story=document.querySelector('.signature-story');
  const hero=document.querySelector('.hero');
  const header=document.querySelector('.site-header');
  const windowClip=document.getElementById('signature-writing-window');
  const bridge=document.querySelector('.signature-bridge-line');
  const chapters=[...document.querySelectorAll('.signature-chapters>span')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const motionEnabled=()=>!reduced.matches&&!document.documentElement.classList.contains('motion-off');
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  let scheduled=false;
  function renderScroll(){
    scheduled=false;
    const enabled=motionEnabled();
    const height=innerHeight,top=header.getBoundingClientRect().height;
    const bounds=story.getBoundingClientRect();
    const p=enabled?clamp((height*.62-bounds.top)/(bounds.height-height*.35)):1;
    const ease=1-Math.pow(1-p,3);
    story.style.setProperty('--signature-progress',p.toFixed(4));
    story.style.setProperty('--signature-spread',((1-ease)*23).toFixed(2)+'px');
    story.style.setProperty('--signature-care-y',((1-ease)*5).toFixed(2)+'px');
    windowClip.setAttribute('width',String(150*clamp((p-.05)/.66)));
    bridge.style.strokeDashoffset=String(1-ease);
    chapters.forEach((chapter,index)=>chapter.classList.toggle('is-active',index===Math.min(2,Math.floor(p*3))));
    const heroBounds=hero.getBoundingClientRect();
    hero.style.setProperty('--hero-shift',enabled?(-clamp((top-heroBounds.top)/height,0,1)*24).toFixed(1)+'px':'0px');
  }
  function requestRender(){if(!scheduled){scheduled=true;requestAnimationFrame(renderScroll);}}
  addEventListener('scroll',requestRender,{passive:true});
  addEventListener('resize',requestRender,{passive:true});
  reduced.addEventListener('change',requestRender);
  addEventListener('message',event=>{
    if(event.source===parent&&event.data?.type==='hyc-motion')requestRender();
  });
  renderScroll();

})();