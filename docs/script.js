(()=>{const assetUrl=name=>"assets/"+name;  // Affichage fidèle des logos à partir du visuel transmis, sans redessin.
  const references = [
    ['UFSBD',130,433,315,95],['Pierre Fabre Oral Care',595,435,350,95],
    ['VIDAL',1035,450,250,65],['Philips',1475,450,335,90],
    ['Alan',150,625,275,80],['PmSm',624,618,258,92],
    ['GRAAD Santé',1020,600,415,120],['AppThera',1435,620,385,80],
    ['Dassault Systèmes',120,790,330,110],['Interaction Healthcare',610,790,340,100],
    ['Olaqin',1070,796,200,100],['Sova',1520,810,235,80]
  ];
  const track=document.getElementById('logo-track');
  const group=document.createElement('div'); group.className='logo-group';
  group.setAttribute('role','list'); group.setAttribute('aria-label','Références');
  references.forEach(([name,x,y,w,h]) => {
    const scale=Math.min(154/w,48/h), item=document.createElement('span');
    item.className='logo-crop';item.setAttribute('role','listitem');item.setAttribute('aria-label',name);
    const cleanAssets={'VIDAL':'ref-vidal.svg','GRAAD Santé':'ref-graad.svg','AppThera':'ref-appthera.png'};
    const img=document.createElement('img'); img.src=assetUrl(cleanAssets[name]||'references.jpg');img.alt=name;
    img.width=1920;img.height=1080;img.loading='eager';
    if(cleanAssets[name]){
      Object.assign(img.style,{width:'150px',height:'48px',left:'10px',top:'8.5px',objectFit:'contain'});
    }else{
      Object.assign(img.style,{width:(1920*scale)+'px',height:(1080*scale)+'px',left:((170-w*scale)/2-x*scale)+'px',top:((65-h*scale)/2-y*scale)+'px'});
    }
    item.append(img);group.append(item);
  });
  track.append(group);
  const duplicate=group.cloneNode(true); duplicate.setAttribute('aria-hidden','true'); duplicate.removeAttribute('aria-label');
  duplicate.querySelectorAll('img').forEach(img=>img.alt=''); track.append(duplicate);
  const marqueeButton=document.getElementById('marquee-toggle');
  marqueeButton.addEventListener('click',()=>{
    const paused=track.classList.toggle('is-paused');
    marqueeButton.setAttribute('aria-pressed',String(paused));
    marqueeButton.setAttribute('aria-label',paused?'Reprendre le défilement des logos':'Mettre le défilement des logos en pause');
    marqueeButton.querySelector('span').textContent=paused?'▷':'Ⅱ';
  });

})();