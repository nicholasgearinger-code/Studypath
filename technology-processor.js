/* StudyPath Technology: isometric crystalline processor. */
function technologyProcessorArt(art){
 const id='tech-processor-'+(technologyProcessorArt.serial=(technologyProcessorArt.serial||0)+1);
 if(!document.getElementById('tech-processor-style')){
  const style=document.createElement('style');style.id='tech-processor-style';style.textContent=
  '.tech-processor-signal{stroke-dasharray:9 100;animation:tech-processor-flow 3s linear infinite;filter:drop-shadow(0 0 2px #e7ffff)}@keyframes tech-processor-flow{from{stroke-dashoffset:109}to{stroke-dashoffset:0}}.tech-processor-core{animation:tech-processor-pulse 3s ease-in-out infinite}@keyframes tech-processor-pulse{50%{opacity:.95}0%,100%{opacity:.38}}@media(prefers-reduced-motion:reduce){.tech-processor-signal,.tech-processor-core{animation:none!important}.tech-processor-core{opacity:.65}}';
  document.head.append(style);
 }
 art.innerHTML='<svg viewBox="0 0 320 245" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="none"><defs><linearGradient id="'+id+'-board" x2=".7" y2="1"><stop stop-color="#cbdaf4"/><stop offset="1" stop-color="#727eb7"/></linearGradient><linearGradient id="'+id+'-chip" x2=".7" y2="1"><stop stop-color="#e7f5ff"/><stop offset=".4" stop-color="#9ca6df"/><stop offset="1" stop-color="#555d9c"/></linearGradient><radialGradient id="'+id+'-die"><stop stop-color="#efffff"/><stop offset=".4" stop-color="#92e3f9"/><stop offset="1" stop-color="#777ed1"/></radialGradient></defs><ellipse cx="160" cy="230" rx="115" ry="10" fill="#57649f" opacity=".16"/><g transform="translate(160 119) scale(1 .72) rotate(45)"><rect x="-103" y="-97" width="206" height="206" rx="15" fill="#59699f"/><rect x="-103" y="-103" width="206" height="206" rx="15" fill="url(#'+id+'-board)" stroke="#f3f7ff" stroke-width="2"/><g class="tech-traces" fill="none" stroke="#687fba" stroke-width="2"></g><g class="tech-signals" fill="none" stroke="#d9ffff" stroke-width="3" stroke-linecap="round"></g><g class="tech-pins"></g><rect x="-51" y="-46" width="102" height="102" rx="8" fill="#545c98"/><rect x="-51" y="-54" width="102" height="102" rx="8" fill="url(#'+id+'-chip)" stroke="#e6eaff" stroke-width="2"/><rect x="-39" y="-42" width="78" height="78" rx="5" fill="#626ca9" stroke="#d2defb"/><rect x="-31" y="-34" width="62" height="62" rx="3" fill="url(#'+id+'-die)"/><g stroke="#eefaff" opacity=".6" stroke-width=".8" class="tech-grid"></g><rect class="tech-processor-core" x="-16" y="-19" width="32" height="32" rx="4" fill="#c8ffff" stroke="white"/><g fill="#eafaff" stroke="#8291c5"><circle cx="-88" cy="-88" r="4"/><circle cx="88" cy="-88" r="4"/><circle cx="88" cy="88" r="4"/><circle cx="-88" cy="88" r="4"/></g></g></svg>';
 const ns='http://www.w3.org/2000/svg',traces=art.querySelector('.tech-traces'),signals=art.querySelector('.tech-signals'),pins=art.querySelector('.tech-pins'),grid=art.querySelector('.tech-grid');
 function node(parent,tag,a){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))e.setAttribute(k,v);parent.append(e);return e}
 for(let side=0;side<4;side++)for(let j=0;j<5;j++){
  const x=-32+j*16,end=-76+j*38,d='M'+x+' -51 V'+(-65-j%2*7)+' L'+end+' -86 V-96',tr='rotate('+side*90+')';
  node(traces,'path',{d,transform:tr});
  node(signals,'path',{d,transform:tr,pathLength:100,class:'tech-processor-signal',style:'animation-delay:'+(-(j*.31+side*.62))+'s;animation-direction:'+((j+side)%2?'reverse':'normal')});
  node(pins,'rect',{x:x-3,y:-59,width:6,height:13,rx:1,fill:'#e7eafa',stroke:'#939cc8',transform:tr});
  node(traces,'circle',{cx:end,cy:-96,r:2.6,fill:'#d9e8ff',transform:tr});
 }
 for(let i=-24;i<=24;i+=8)node(grid,'path',{d:'M'+i+' -31 V25 M-28 '+(i-3)+' H28'});

 const svg=art.querySelector('svg');
 const overlay=node(svg,'g',{'pointer-events':'none','aria-hidden':'true'});
 const css=document.getElementById('tech-processor-style');
 if(!css.textContent.includes('tech-code-drift'))css.textContent += `
 .tech-code-drift{animation:tech-code-float 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
 @keyframes tech-code-float{0%,100%{transform:translateY(2px);opacity:.85}50%{transform:translateY(-7px);opacity:1}}
 .tech-data-cell{animation:tech-cell-scan 3.4s ease-in-out infinite}
 @keyframes tech-cell-scan{0%,65%,100%{opacity:.16}20%{opacity:.9}}
 .tech-wireless{animation:tech-wireless-pulse 3s ease-in-out infinite}
 @keyframes tech-wireless-pulse{0%,100%{opacity:.25}45%{opacity:.9}}
 @media(prefers-reduced-motion:reduce){.tech-code-drift,.tech-data-cell,.tech-wireless{animation:none!important}}
 body[data-crystal-motion="off"] :is(.tech-code-drift,.tech-data-cell,.tech-wireless){animation:none!important}
 [data-motion-visible="false"] :is(.tech-code-drift,.tech-data-cell,.tech-wireless){animation-play-state:paused}
 `;
 function label(x,y,str,delay,size=11){const t=node(overlay,'text',{x,y,fill:'#354d91',stroke:'#eff8ff','stroke-width':'.8','paint-order':'stroke','font-family':'ui-monospace, monospace','font-size':size,'font-weight':750,class:'tech-code-drift',style:'animation-delay:'+delay+'s'});t.textContent=str}
 label(12,34,'</>',-1,23);label(241,35,'0101',-3,17);label(9,202,'const',-4,17);label(272,207,'AI',-2,21);label(111,234,'{ code }',-2.8,13);
 const defs=svg.querySelector('defs');
 const grad=node(defs,'linearGradient',{id:id+'-terminal',x1:'0',y1:'0',x2:'1',y2:'1'});
 node(grad,'stop',{'stop-color':'#f2fcff','stop-opacity':'.98'});node(grad,'stop',{offset:'1','stop-color':'#a0b6ed','stop-opacity':'.9'});
 function panel(x,y,delay,lines){
  const p=node(overlay,'g',{class:'tech-code-drift',style:'animation-delay:'+delay+'s'});
  node(p,'rect',{x:x+3,y:y+5,width:65,height:43,rx:6,fill:'#505b9c',opacity:'.22'});
  node(p,'rect',{x,y,width:65,height:43,rx:6,fill:'url(#'+id+'-terminal)',stroke:'#7189c8','stroke-width':'1'});
  node(p,'path',{d:'M'+(x+5)+' '+(y+10)+'h55',stroke:'#8fa7de'});
  node(p,'path',{d:'M'+(x+5)+' '+(y+7)+'V'+(y+5)+'H'+(x+59),stroke:'white','stroke-width':'1.3',fill:'none',opacity:'.9'});
  for(let i=0;i<3;i++)node(p,'circle',{cx:x+7+i*5,cy:y+5,r:1.4,fill:['#8d8cd8','#79bace','#6388c8'][i]});
  lines.forEach((line,i)=>{const t=node(p,'text',{x:x+5,y:y+19+i*9,fill:i===1?'#285f83':'#354b86','font-family':'monospace','font-size':'7.5','font-weight':'700'});t.textContent=line});
  node(p,'rect',{x:x+51,y:y+32,width:4,height:6,rx:1,fill:'#438ca8',class:'tech-data-cell',style:'animation-delay:'+delay+'s'});
 }
 panel(3,52,-2,['> run()','  ready','> _']);panel(252,146,-4,['101100','010011','DATA >']);
 const wireless=node(overlay,'g',{stroke:'#657fc1','stroke-width':1.5,'stroke-linecap':'round',fill:'none'});
 for(let i=0;i<3;i++){const radius=6+i*5;node(wireless,'path',{d:'M'+(160-radius)+' '+(23-i*4)+' Q160 '+(15-i*9)+' '+(160+radius)+' '+(23-i*4),class:'tech-wireless',style:'animation-delay:'+(-i*.45)+'s'})}
 node(wireless,'circle',{cx:160,cy:27,r:2,fill:'#6b91cd',stroke:'none'});
 for(let y=-25;y<=15;y+=8)for(let x=-23;x<=17;x+=8)node(grid,'rect',{x,y,width:5,height:5,rx:1,fill:'#dcffff',stroke:'none',class:'tech-data-cell',style:'animation-delay:'+(-(x+y+48)*.045)+'s'});
}
