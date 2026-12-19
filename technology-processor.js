/* StudyPath Technology: isometric crystalline processor. */
function technologyProcessorArt(art){
 const id='tech-processor-'+(technologyProcessorArt.serial=(technologyProcessorArt.serial||0)+1);
 if(!document.getElementById('tech-processor-style')){
  const style=document.createElement('style');style.id='tech-processor-style';style.textContent=
  '.tech-processor-signal{stroke-dasharray:15 100;animation:tech-processor-flow 1.8s linear infinite;filter:drop-shadow(0 0 2px #e7ffff)}@keyframes tech-processor-flow{from{stroke-dashoffset:115}to{stroke-dashoffset:0}}.tech-processor-core{animation:tech-processor-pulse 3s ease-in-out infinite}@keyframes tech-processor-pulse{50%{opacity:.95}0%,100%{opacity:.38}}@media(prefers-reduced-motion:reduce){.tech-processor-signal,.tech-processor-core{animation:none!important}.tech-processor-core{opacity:.65}}';
  style.textContent+='body[data-crystal-motion="off"] :is(.tech-processor-signal,.tech-processor-core){animation:none!important}[data-motion-visible="false"] :is(.tech-processor-signal,.tech-processor-core),body[data-motion-hidden="true"] :is(.tech-processor-signal,.tech-processor-core,.tech-code-drift,.tech-wireless){animation-play-state:paused}';
  document.head.append(style);
 }
 art.innerHTML='<svg viewBox="0 0 320 245" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="none"><defs><linearGradient id="'+id+'-board" x2=".7" y2="1"><stop stop-color="#c1d6ff"/><stop offset="1" stop-color="#8291d5"/></linearGradient><linearGradient id="'+id+'-chip" x2=".7" y2="1"><stop stop-color="#e7f5ff"/><stop offset=".4" stop-color="#9ca6df"/><stop offset="1" stop-color="#555d9c"/></linearGradient><radialGradient id="'+id+'-die"><stop stop-color="#efffff"/><stop offset=".4" stop-color="#92e3f9"/><stop offset="1" stop-color="#777ed1"/></radialGradient></defs><ellipse cx="160" cy="222" rx="96" ry="8" fill="#57649f" opacity=".16"/><g transform="translate(160 126) scale(.96 .69) rotate(45)"><rect x="-103" y="-97" width="206" height="206" rx="15" fill="#586ab4"/><rect x="-103" y="-103" width="206" height="206" rx="15" fill="url(#'+id+'-board)" stroke="#f3f7ff" stroke-width="2"/><g class="tech-traces" fill="none" stroke="#f1f6ff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></g><g class="tech-signals" fill="none" stroke="#c5ffff" stroke-width="5" stroke-linecap="round"></g><g class="tech-pins"></g><rect x="-51" y="-46" width="102" height="102" rx="8" fill="#545c98"/><rect x="-51" y="-54" width="102" height="102" rx="8" fill="url(#'+id+'-chip)" stroke="#e6eaff" stroke-width="2"/><rect x="-39" y="-42" width="78" height="78" rx="5" fill="#626ca9" stroke="#d2defb"/><rect x="-31" y="-34" width="62" height="62" rx="3" fill="url(#'+id+'-die)"/><g stroke="#eefaff" opacity=".6" stroke-width=".8" class="tech-grid"></g><rect class="tech-processor-core" style="filter:drop-shadow(0 0 8px #9dfaff)" x="-16" y="-19" width="32" height="32" rx="4" fill="#c8ffff" stroke="white"/><g fill="#eafaff" stroke="#8291c5"><circle cx="-88" cy="-88" r="4"/><circle cx="88" cy="-88" r="4"/><circle cx="88" cy="88" r="4"/><circle cx="-88" cy="88" r="4"/></g></g></svg>';
 const ns='http://www.w3.org/2000/svg',traces=art.querySelector('.tech-traces'),signals=art.querySelector('.tech-signals'),pins=art.querySelector('.tech-pins'),grid=art.querySelector('.tech-grid');
 function node(parent,tag,a){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))e.setAttribute(k,v);parent.append(e);return e}
 for(let side=0;side<4;side++)for(let j=0;j<3;j++){
  const x=-30+j*30,end=-70+j*70,d='M'+x+' -51 V'+(-65-j%2*7)+' L'+end+' -86 V-96',tr='rotate('+side*90+')';
  node(traces,'path',{d,transform:tr,stroke:'#536cae','stroke-width':5.5,opacity:.65});
  node(traces,'path',{d,transform:tr});
  node(signals,'path',{d,transform:tr,pathLength:100,class:'tech-processor-signal',style:'--packet-delay:'+(j*.09+side*.12)+'s'});
  node(pins,'rect',{x:x-3,y:-59,width:6,height:13,rx:1,fill:'#e7eafa',stroke:'#939cc8',transform:tr});
  node(traces,'circle',{cx:end,cy:-96,r:4.2,fill:'#f0ffff',stroke:'#7893cf','stroke-width':1.2,transform:tr,class:'tech-destination',style:'--packet-delay:'+(j*.09+side*.12)+'s'});
 }
 for(let i=-24;i<=24;i+=16)node(grid,'path',{d:'M'+i+' -31 V25 M-28 '+(i-3)+' H28'});

 const svg=art.querySelector('svg');

 const css=document.getElementById('tech-processor-style');
 if(!css.textContent.includes('tech-typed-line'))css.textContent += `
 .tech-typed-line{animation:tech-code-fade 6s linear infinite}
 .tech-typed-reveal{transform-box:fill-box;transform-origin:left center;animation:tech-type 6s steps(var(--chars),end) infinite}
 .tech-edge-light{animation:tech-edge-glow 5s ease-in-out infinite}
 @keyframes tech-code-fade{0%{opacity:0}3%,62%{opacity:.47}85%,100%{opacity:0}}
 @keyframes tech-type{0%{transform:scaleX(0)}27%,100%{transform:scaleX(1)}}
 @keyframes tech-edge-glow{0%,100%{opacity:.18}50%{opacity:.85}}
 body[data-crystal-motion="off"] :is(.tech-typed-line,.tech-typed-reveal,.tech-edge-light){animation:none!important}
 [data-motion-visible="false"] :is(.tech-typed-line,.tech-typed-reveal,.tech-edge-light),body[data-motion-hidden="true"] :is(.tech-typed-line,.tech-typed-reveal,.tech-edge-light){animation-play-state:paused}
 @media(prefers-reduced-motion:reduce){.tech-typed-line,.tech-typed-reveal,.tech-edge-light{animation:none!important}}
 `;
 const defs=svg.querySelector('defs');
 const bg=node(svg,'g',{'pointer-events':'none','aria-hidden':'true',fill:'#536ba8','font-family':'ui-monospace, SFMono-Regular, Consolas, monospace','font-size':'11'});
 svg.insertBefore(bg,svg.querySelector('ellipse'));
 const lines=[[19,19,'const app = () => {',0],[32,32,'let result = 0;',-1.6],[32,45,'for (let i = 0; i < n; i++) {',-3.2],[45,58,'result += i;',-4.8],[206,70,'return result;',-6.4],[13,204,'export default app;',-8],[194,226,'function build() {',-9.6]];
 lines.forEach(([x,y,str,delay],i)=>{
   const clip=node(defs,'clipPath',{id:id+'-typing-'+i,clipPathUnits:'userSpaceOnUse'});
   node(clip,'rect',{x,y:y-12,width:str.length*6.85,height:15,class:'tech-typed-reveal',style:'--chars:'+str.length+';animation-delay:'+(delay*.08)+'s'});
   const t=node(bg,'text',{x,y,opacity:'.26',class:'tech-typed-line','clip-path':'url(#'+id+'-typing-'+i+')',style:'animation-delay:'+(delay*.08)+'s'});t.textContent=str;
 });
 const board=svg.querySelector('g[transform]');
 node(board,'path',{d:'M-89 -103 H89 Q103 -103 103 -89 V89',stroke:'#e6ffff','stroke-width':2.3,'stroke-linecap':'round',class:'tech-edge-light',fill:'none',opacity:'.5'});
 node(board,'path',{d:'M-89 103 H89 Q103 103 103 89',stroke:'#b3f8ff','stroke-width':2.4,'stroke-linecap':'round',class:'tech-edge-light',fill:'none',opacity:'.5',style:'animation-delay:-2.5s'});
 // One coordinated six-second cycle: type, compute, transmit, release.
 if(!css.textContent.includes('tech-compute-cycle'))css.textContent += `
 .tech-typed-line{animation:tech-code-cycle 6s linear infinite}
 .tech-typed-reveal{animation:tech-type-cycle 6s steps(var(--chars),end) infinite}
 @keyframes tech-code-cycle{0%{opacity:0}4%,62%{opacity:.46}84%,100%{opacity:0}}
 @keyframes tech-type-cycle{0%{transform:scaleX(0)}26%,100%{transform:scaleX(1)}}
 .tech-processor-core{animation:tech-compute-cycle 6s ease-in-out infinite}
 @keyframes tech-compute-cycle{0%,24%,100%{opacity:.38}38%,48%{opacity:1}70%{opacity:.65}}
 .tech-compute-cell{animation:tech-cell-cycle 6s linear infinite;animation-delay:var(--cell-delay,0s)}
 @keyframes tech-cell-cycle{0%,25%,100%{opacity:.16}30%,38%{opacity:1}43%{opacity:.24}49%{opacity:.85}60%,90%{opacity:.16}}
 .tech-processor-signal{animation:tech-packet-cycle 6s linear infinite;animation-delay:var(--packet-delay,0s);stroke-dasharray:18 110}
 @keyframes tech-packet-cycle{0%,39%{opacity:0;stroke-dashoffset:128}40%{opacity:1;stroke-dashoffset:128}65%{opacity:1;stroke-dashoffset:20}69%,100%{opacity:0;stroke-dashoffset:0}}
 .tech-destination{animation:tech-node-cycle 6s ease-in-out infinite;animation-delay:var(--packet-delay,0s)}
 @keyframes tech-node-cycle{0%,56%,100%{fill:#dceaff}64%,70%{fill:#fff;stroke:#67e8ff}82%{fill:#dceaff}}
 .tech-halo{animation:tech-halo-cycle 6s ease-in-out infinite;transform-origin:160px 126px}
 @keyframes tech-halo-cycle{0%,28%,100%{opacity:.08;transform:scale(.86)}47%{opacity:.22;transform:scale(.96)}64%{opacity:.86;transform:scale(1.03)}80%{opacity:.55;transform:scale(1.12)}}
 .tech-energy-wave{animation:tech-wave-cycle 6s ease-out infinite;transform-origin:160px 130px;animation-delay:var(--wave-delay,0s)}
 @keyframes tech-wave-cycle{0%,60%{opacity:0;transform:scale(.65)}65%{opacity:.95}91%,100%{opacity:0;transform:scale(1.22)}}
 .tech-edge-light{animation:tech-glass-cycle 6s ease-in-out infinite}
 @keyframes tech-glass-cycle{0%,22%,100%{opacity:.2}43%,64%{opacity:1}85%{opacity:.4}}
 .tech-cursor{animation:tech-caret-cycle 6s linear infinite}
 @keyframes tech-caret-cycle{0%,5%,15%,25%{opacity:0}7%,12%,18%,23%{opacity:.65}30%,100%{opacity:0}}
 body[data-crystal-motion="off"] [data-living-subject="Technology"] :is(.tech-halo,.tech-energy-wave,.tech-compute-cell,.tech-destination,.tech-cursor){animation:none!important}
 [data-living-subject="Technology"][data-motion-visible="false"] :is(.tech-halo,.tech-energy-wave,.tech-compute-cell,.tech-destination,.tech-cursor),body[data-motion-hidden="true"] :is(.tech-halo,.tech-energy-wave,.tech-compute-cell,.tech-destination,.tech-cursor){animation-play-state:paused}
 @media(prefers-reduced-motion:reduce){.tech-halo,.tech-energy-wave,.tech-compute-cell,.tech-destination,.tech-cursor{animation:none!important}}
 `;
 const haloGradient=node(defs,'radialGradient',{id:id+'-halo'});
 node(haloGradient,'stop',{'stop-color':'#ffffff','stop-opacity':'1'});
 node(haloGradient,'stop',{offset:'.55','stop-color':'#d3ffff','stop-opacity':'.98'});
 node(haloGradient,'stop',{offset:'.76','stop-color':'#55eaff','stop-opacity':'.88'});
 node(haloGradient,'stop',{offset:'.88','stop-color':'#5042b0','stop-opacity':'.65'});
 node(haloGradient,'stop',{offset:'1','stop-color':'#3455c7','stop-opacity':'0'});
 const halo=node(svg,'ellipse',{cx:160,cy:126,rx:157,ry:110,fill:'url(#'+id+'-halo)',class:'tech-halo',opacity:'.4'});
 svg.insertBefore(halo,bg);

 // Two isometric shock fronts, with a contrasting dark rim and luminous crest.
 for(let i=0;i<2;i++){
  const wave=node(svg,'g',{opacity:0,class:'tech-energy-wave',style:'--wave-delay:'+i*.32+'s'});
  svg.insertBefore(wave,bg);
  const outline='M160 31 Q167 31 174 36 L290 112 Q300 119 290 126 L174 202 Q160 212 146 202 L30 126 Q20 119 30 112 L146 36 Q153 31 160 31Z';
  node(wave,'path',{d:outline,fill:'none',stroke:'#43328c','stroke-width':6,'stroke-linejoin':'round',opacity:'.68'});
  node(wave,'path',{d:outline,fill:'none',stroke:'#50eeff','stroke-width':4,'stroke-linejoin':'round'});
  node(wave,'path',{d:outline,fill:'none',stroke:'#ffffff','stroke-width':1.8,'stroke-linejoin':'round'});
 }
 // The lower facets of the board catch the emitted light.
 const under=node(board,'path',{d:'M-103 74 V89 Q-103 103 -89 103 H89 Q103 103 103 89 V74',fill:'none',stroke:'#d8ffff','stroke-width':5,'stroke-linecap':'round',class:'tech-underglow',opacity:'.15'});
 css.textContent+=css.textContent.includes('@keyframes tech-underglow-cycle')?'':`
 .tech-energy-wave{transform-origin:160px 119px}
 @keyframes tech-wave-cycle{0%,58%{opacity:0;transform:scale(.74)}63%{opacity:1;transform:scale(.85)}78%{opacity:.9;transform:scale(1.06)}92%,100%{opacity:0;transform:scale(1.16)}}
 .tech-underglow{animation:tech-underglow-cycle 6s ease-in-out infinite}
 @keyframes tech-underglow-cycle{0%,45%,100%{opacity:.12}61%,72%{opacity:1}88%{opacity:.2}}
 body[data-crystal-motion="off"] .tech-underglow{animation:none!important}
 [data-motion-visible="false"] .tech-underglow,body[data-motion-hidden="true"] .tech-underglow{animation-play-state:paused}
 @media(prefers-reduced-motion:reduce){.tech-underglow{animation:none!important}}
 `;
 // Small individual cells replace the opaque central square while retaining the core beneath.
 const cells=node(board,'g',{'pointer-events':'none'});
 for(let row=0;row<4;row++)for(let col=0;col<4;col++){
  node(cells,'rect',{x:-27+col*14,y:-30+row*14,width:11,height:11,rx:1.8,fill:'#edffff',stroke:'#9defff','stroke-width':.5,opacity:'.25',class:'tech-compute-cell',style:'--cell-delay:'+((row+col)*.075)+'s'});
 }
 const cursor=node(bg,'rect',{x:19,y:9,width:1.6,height:11,fill:'#376ab8',opacity:0,class:'tech-cursor'});
 cursor.style.transformBox='fill-box';
 cursor.style.animation='tech-caret-cycle 6s linear infinite, tech-caret-move 6s steps(18,end) infinite';
 if(!css.textContent.includes('@keyframes tech-caret-move'))css.textContent+='@keyframes tech-caret-move{0%{transform:translateX(0)}26%,100%{transform:translateX(119px)}}';

}
