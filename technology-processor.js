/* StudyPath Technology — approved precision-routing processor and Python typing. */
function technologyProcessorArt(art){
 const id='tech729-'+(technologyProcessorArt.serial=(technologyProcessorArt.serial||0)+1);
 const ns='http://www.w3.org/2000/svg';
 function make(tag,attrs,parent){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e}
 if(!document.getElementById('tech-processor-style')){
 const style=document.createElement('style');style.id='tech-processor-style';style.textContent=
 '[data-living-subject="Technology"] .tech729-core{animation:tech729-pulse 3.8s ease-in-out infinite}@keyframes tech729-pulse{0%,100%{opacity:.3}50%{opacity:1}}[data-living-subject="Technology"] .tech729-code{font:10px ui-monospace,SFMono-Regular,Consolas,monospace;stroke:none;fill:#a1bfd8}[data-living-subject="Technology"][data-motion-visible="false"] .tech729-core,body[data-motion-hidden="true"] .tech729-core{animation-play-state:paused}body[data-crystal-motion="off"] .tech729-core{animation:none!important}@media(prefers-reduced-motion:reduce){.tech729-core{animation:none!important}}';
 style.textContent += '#subjects .subject[data-subject="Technology"] .world-stage .subject-world-art{width:calc(100% + 20px);left:-10px;right:auto;filter:none}#subjects .subject[data-subject="Technology"] .world-stage:before{background:radial-gradient(ellipse,#d8f5ff99,transparent 72%)}#subjects .subject[data-subject="Technology"] .world-stage .subject-world-art svg{overflow:visible}';
 document.head.append(style);
 }
 art.innerHTML='<svg viewBox="0 0 360 450" xmlns="'+ns+'" fill="none" stroke="none"><defs><radialGradient id="'+id+'-bg"><stop stop-color="#0b2b4d"/><stop offset="1" stop-color="#021226"/></radialGradient><linearGradient id="'+id+'-metal" x2="1" y2="1"><stop stop-color="#a2c7e2"/><stop offset=".25" stop-color="#365d85"/><stop offset=".6" stop-color="#102a49"/><stop offset="1" stop-color="#5085ae"/></linearGradient><linearGradient id="'+id+'-chip" x2="1" y2="1"><stop stop-color="#194a7b"/><stop offset="1" stop-color="#061b36"/></linearGradient><radialGradient id="'+id+'-die"><stop stop-color="#84efff"/><stop offset=".45" stop-color="#1cb8ff"/><stop offset="1" stop-color="#064db7"/></radialGradient><radialGradient id="'+id+'-halo"><stop stop-color="#168cff" stop-opacity=".4"/><stop offset="1" stop-color="#168cff" stop-opacity="0"/></radialGradient><radialGradient id="'+id+'-spark"><stop stop-color="#e1ffff"/><stop offset=".16" stop-color="#9af6ff" stop-opacity=".9"/><stop offset=".45" stop-color="#14cbff" stop-opacity=".5"/><stop offset="1" stop-color="#008dff" stop-opacity="0"/></radialGradient><linearGradient id="'+id+'-pin"><stop stop-color="#497ca7"/><stop offset=".5" stop-color="#d0e5f6"/><stop offset="1" stop-color="#759ebd"/></linearGradient><filter id="'+id+'-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3"/></filter></defs></svg>';
 const svg=art.firstElementChild,url=k=>'url(#'+id+'-'+k+')';
 // Use the card's own gradient as the circuit board, with feathered edges.
 const defs=svg.querySelector('defs');
 const fade=make('radialGradient',{id:id+'-fade',cx:'.5',cy:'.5',r:'.72'},defs);
 for(const [offset,opacity] of [[0,1],[.57,1],[.83,.55],[1,0]])make('stop',{offset,'stop-color':'white','stop-opacity':opacity},fade);
 const mask=make('mask',{id:id+'-board-mask',maskUnits:'userSpaceOnUse',x:0,y:0,width:360,height:450},defs);
 make('rect',{width:360,height:450,fill:url('fade')},mask);
 svg.setAttribute('viewBox','0 0 360 450');
 svg.setAttribute('preserveAspectRatio','xMidYMid meet');
 const board=make('g',{mask:url('board-mask')},svg),signals=[];
 const paths=['M140 150V126L110 96H42','M160 150V110L140 90','M180 150V0','M200 150V100L235 65V0','M220 150V125L274 71H322','M105 185H84L48 149H0','M105 205H60L30 175H0','M105 225H0','M105 245H60L30 275H0','M105 265H84L48 301H0','M255 185H276L312 149H360','M255 205H300L330 175H360','M255 225H360','M255 245H300L330 275H360','M255 265H276L312 301H360','M140 300V325L105 360H45','M160 300V340L140 360V450','M180 300V334','M200 300V320L220 340','M220 300V318L247 345H325'];
 paths.forEach((d,i)=>{
 const g=make('g',{},board);
 make('path',{d,stroke:'#e3efff','stroke-width':3.2,opacity:.65,'stroke-linejoin':'round'},g);
 const base=make('path',{d,stroke:'#426caa','stroke-width':1.9,'stroke-linejoin':'round'},g);
 make('path',{d,stroke:'#d9f5ff','stroke-width':.6,opacity:.75},g);
 const len=base.getTotalLength(),end=base.getPointAtLength(len);
 if(end.x>5&&end.x<355&&end.y>5&&end.y<445){make('circle',{cx:end.x,cy:end.y,r:4,fill:'#a8c5ed',stroke:'#426caa','stroke-width':1.1},g);make('circle',{cx:end.x,cy:end.y,r:1.7,fill:'#426caa'},g)}
 if(i%3===0){const p=base.getPointAtLength(len*.6);make('circle',{cx:p.x,cy:p.y,r:2.7,fill:'#789cd0',stroke:'#d5edff','stroke-width':.65},g)}
 if(i%4!==1){const trail=[];for(let j=0;j<7;j++)trail.push(make('path',{d,stroke:j>4?'#70e9ff':'#129fff','stroke-width':1.8+j*.12,'stroke-linecap':'round',opacity:0},g));
 const glow=make('circle',{r:7,fill:url('spark'),opacity:0},g),head=make('circle',{r:1.4,fill:'#d3ffff',opacity:0},g);
 signals.push({base,len,trail,glow,head,phase:i*.617,period:2.8+i%5*.45,reverse:i%5===2});}
 });
 make('ellipse',{class:'tech729-core',cx:180,cy:225,rx:109,ry:108,fill:url('halo'),opacity:.5},svg);
 for(let side=0;side<4;side++){const g=make('g',{transform:'rotate('+side*90+' 180 225)'},svg);for(let i=0;i<5;i++)make('rect',{x:137+i*20,y:150,width:6,height:16,rx:1,fill:url('pin'),stroke:'#91b9d6','stroke-width':.4},g)}
 const chip=make('g',{},svg);
 make('rect',{x:117,y:167,width:126,height:126,rx:12,fill:'#355680',opacity:.25},chip);
 make('rect',{x:117,y:162,width:126,height:126,rx:12,fill:'#0a213c',stroke:'#25496e','stroke-width':3},chip);
 make('path',{d:'M130 165H230L240 175V275L230 285H130L120 275V175Z',fill:url('metal'),stroke:'#9dc4df','stroke-width':.8},chip);
 make('rect',{x:125,y:170,width:110,height:110,rx:9,fill:url('chip'),stroke:'#477da8'},chip);
 make('rect',{x:137,y:182,width:86,height:86,rx:10,fill:'#051b36',stroke:'#275684'},chip);
 make('rect',{x:145,y:190,width:70,height:70,rx:7,fill:'#08438b',stroke:'#248ccc'},chip);
 const core=make('g',{class:'tech729-core',opacity:.65},chip);
 make('rect',{x:141,y:186,width:78,height:78,rx:9,fill:'#008dff',opacity:.75,filter:url('blur')},core);
 make('rect',{x:145,y:190,width:70,height:70,rx:7,fill:url('die'),stroke:'#60ecff','stroke-width':1.6},core);
 make('rect',{x:145,y:190,width:70,height:70,rx:7,stroke:'#29c8ff','stroke-width':3,filter:url('blur')},core);
 for(const x of [132,228])for(const y of [177,273])make('circle',{cx:x,cy:y,r:3,fill:'#7ba8cc',stroke:'#132d4a'},chip);
 const lines=['def process(data):','    return [x * 2','            for x in data]','','def main():','    data = [1, 2, 3, 4]','    result = process(data)','    print(result)','','main()'];
 const schedule=[];let endTime=.3;
 const codeGroup=make('g',{'pointer-events':'none'},svg);
 lines.forEach((line,i)=>{
 const x=i<4?18:158,y=i<4?27+i*14:367+(i-4)*14;
 const row=make('text',{x,y,class:'tech729-code','xml:space':'preserve',style:'font:10px ui-monospace,SFMono-Regular,Consolas,monospace;stroke:none'},codeGroup);
 const number=make('tspan',{style:'fill:#607da9'},row);number.textContent=String(i+1).padStart(2,'0')+'  ';
 const tokens=(line.match(/\b(?:def|return|for|in)\b|\b(?:process|main|print)(?=\()|\b\d+\b|[=*\[\](),:]|[^]/g)||[]).map(token=>{
 const color=/^(def|return|for|in)$/.test(token)?'#65539e':/^(process|main|print)$/.test(token)?'#21618a':/^\d+$/.test(token)?'#286d78':'#405f89';
 return {token,el:make('tspan',{style:'fill:'+color},row)};
 });
 const caret=make('tspan',{style:'fill:#21618a'},row);
 const times=[];for(let j=0;j<line.length;j++){endTime+=.038+.018*Math.sin(j*1.7+i)**2;times.push(endTime)}
 schedule.push({line,row,tokens,caret,times,end:endTime});endTime+=line.length?.24:.12;
 });
 const loop=endTime+4.9;
 function renderCode(t,staticMode=false){
 const current=staticMode?-1:schedule.findIndex(s=>s.end>=t);
 codeGroup.setAttribute('opacity',staticMode?.85:.85*Math.max(0,Math.min(1,(loop-t)/1.4)));
 schedule.forEach((s,i)=>{
 s.row.setAttribute('visibility',!staticMode&&current!==-1&&i>current?'hidden':'visible');
 const count=staticMode?s.line.length:s.times.filter(x=>x<=t).length;let offset=0;
 for(const v of s.tokens){const value=v.token.slice(0,Math.max(0,count-offset));if(v.el.textContent!==value)v.el.textContent=value;offset+=v.token.length}
 s.caret.textContent=i===current&&t<endTime&&Math.floor(t*2.5)%2===0?'▏':'';
 });
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let raf=0,last=0,t=0,lastStep=-1,connected=false;
 function frame(now){
 raf=0;if(!art.isConnected){if(connected)observer.disconnect();return}connected=true;
 const still=reduced.matches||document.body.dataset.crystalMotion==='off';
 if(still){renderCode(0,true);signals.forEach(s=>[...s.trail,s.glow,s.head].forEach(e=>e.setAttribute('opacity',0)));last=0;return}
 if(document.hidden||art.dataset.motionVisible==='false'){last=0;return}
 if(last)t+=Math.min(now-last,100)/1000;last=now;
 for(const s of signals){const c=(t/s.period+s.phase)%1,active=c<.79,pos=Math.max(0,Math.min(s.len,(s.reverse?1-c/.79:c/.79)*s.len)),a=active?Math.min(1,c*25,(.79-c)*25):0;
 s.trail.forEach((p,j)=>{const x=pos+(s.reverse?1:-1)*(6-j)*3,from=Math.max(0,x-3),to=Math.min(s.len,x+1);p.setAttribute('stroke-dasharray','0 '+from+' '+Math.max(0,to-from)+' '+(s.len+50));p.setAttribute('opacity',active&&to>from?a*(.1+j*.13):0)});
 const p=s.base.getPointAtLength(pos);for(const e of [s.glow,s.head]){e.setAttribute('cx',p.x);e.setAttribute('cy',p.y);e.setAttribute('opacity',a)}
 }
 const step=Math.floor(t*30);if(step!==lastStep){lastStep=step;renderCode(t%loop)}
 raf=requestAnimationFrame(frame);
 }
 function wake(){if(!raf)raf=requestAnimationFrame(frame)}
 const observer=new MutationObserver(wake);observer.observe(art,{attributes:true,attributeFilter:['data-motion-visible']});observer.observe(document.body,{attributes:true,attributeFilter:['data-crystal-motion','data-motion-hidden']});observer.observe(document.body,{childList:true,subtree:true});
 renderCode(0,true);wake();
}
