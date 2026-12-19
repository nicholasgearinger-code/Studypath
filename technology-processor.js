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
}
