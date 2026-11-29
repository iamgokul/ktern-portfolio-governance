/* KTern 2.0 — knowledge section: one graph, four modes (connected, experience, agents, Wyn) */
document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('[data-kn]');if(!box)return;
const svg=box.querySelector('.kn-svg'),capL=box.querySelector('.kn-cap b'),capT=box.querySelector('.kn-cap span'),wyn=box.querySelector('.kn-wyn'),ans=wyn.querySelector('.a'),btns=[...box.querySelectorAll('.kn-list button')];
const NS='http://www.w3.org/2000/svg',RY=414;
const N={process:[412,50,'Business process'],req:[320,128,'Requirement'],design:[522,132,'Design'],decision:[190,234,'Decision'],code:[412,214,'Custom code'],
  config:[516,294,'Configuration'],data:[72,252,'Data object'],test:[300,322,'Test'],defect:[460,372,'Defect'],risk:[166,374,'Risk']};
const E=[['process','req'],['process','design'],['req','design'],['req','decision'],['req','data'],['req','test'],['design','code'],['design','config'],['decision','code'],
  ['code','test'],['config','test'],['data','test'],['test','defect'],['defect','risk'],['risk','decision']];
const SYS=['data','code','config','defect'];
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const gE=el('g',{},svg),gS=el('g',{},svg),gR=el('g',{class:'rail'},svg),gN=el('g',{},svg),gB=el('g',{},svg),gP=el('g',{},svg);
const edge={},sys={},node={},badge={};
E.forEach(([a,b])=>{edge[a+'|'+b]=edge[b+'|'+a]=el('line',{class:'e',x1:N[a][0],y1:N[a][1],x2:N[b][0],y2:N[b][1]},gE)});
SYS.forEach(k=>{sys[k]=el('line',{class:'sy',x1:N[k][0],y1:N[k][1]+15,x2:N[k][0],y2:RY},gS)});
el('rect',{x:24,y:RY,width:552,height:32,rx:9},gR);
const rt=el('text',{x:300,y:RY+20,'text-anchor':'middle'},gR);rt.innerHTML='<tspan class="rl">LIVE SYSTEMS</tspan>  ·  S/4HANA  ·  ECC  ·  BTP  ·  CLOUD ALM  ·  JIRA';
const W=k=>Math.round(N[k][2].length*7.2+34);
for(const k in N){const [x,y,l]=N[k],w=W(k),g=el('g',{class:'nd'},gN);el('rect',{x:x-w/2,y:y-15,width:w,height:30,rx:15},g);el('circle',{cx:x-w/2+14,cy:y,r:3.5},g);
  const t=el('text',{x:x-w/2+24,y:y+4.5},g);t.textContent=l;node[k]=g}
const BD={process:'Proven flows',design:'Reference designs',code:'Known fixes',data:'Proven rules',test:'Reusable tests',risk:'Past risks'};
for(const k in BD){const [x,y]=N[k],w=Math.round(BD[k].length*6.2+16),g=el('g',{class:'bd'},gB);el('rect',{x:x-w/2,y:y+19,width:w,height:17,rx:5},g);
  const t=el('text',{x:x,y:y+31,'text-anchor':'middle'},g);t.textContent=BD[k];badge[k]=g}
let T=0,auto=true;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const on=k=>node[k].classList.add('on'),eo=(a,b)=>edge[a+'|'+b].classList.add('on');
function fly(x1,y1,x2,y2,dur,tk,cls){return new Promise(res=>{const c=el('circle',{r:4,class:'pt '+(cls||''),cx:x1,cy:y1},gP),t0=performance.now();
  const st=t=>{if(tk!==T){c.remove();return res()}const p=Math.min(1,(t-t0)/dur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    c.setAttribute('cx',x1+(x2-x1)*e);c.setAttribute('cy',y1+(y2-y1)*e);if(p<1)requestAnimationFrame(st);else{c.remove();res()}};requestAnimationFrame(st)})}
const flyN=(a,b,d,tk,c)=>fly(N[a][0],N[a][1],N[b][0],N[b][1],d,tk,c);
function token(a,b,label,dur,tk,toRail){return new Promise(res=>{const w=label.length*7+18,g=el('g',{class:'tk'},gP);el('rect',{x:-w/2,y:-10,width:w,height:20,rx:10},g);
  const t=el('text',{x:0,y:3.5,'text-anchor':'middle'},g);t.textContent=label;const [x1,y1]=N[a],[x2,y2]=toRail?[N[a][0],RY-4]:N[b],t0=performance.now();
  const st=tm=>{if(tk!==T){g.remove();return res()}const p=Math.min(1,(tm-t0)/dur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    g.setAttribute('transform','translate('+(x1+(x2-x1)*e)+','+(y1+(y2-y1)*e)+')');if(p<1)requestAnimationFrame(st);else{g.style.opacity=0;setTimeout(()=>g.remove(),300);res()}};requestAnimationFrame(st)})}
function reset(){svg.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));gP.innerHTML='';wyn.classList.remove('on');ans.classList.remove('on')}
function cap(l,t){capT.style.opacity=0;setTimeout(()=>{capL.textContent=l;capT.textContent=t;capT.style.opacity=1},200)}
const M=[
 async tk=>{cap('Connected','Change one process and see every requirement, object, test and risk it touches.');on('process');await sleep(600);
  const L=[[['process','req'],['process','design']],[['req','decision'],['req','data'],['design','code'],['design','config']],[['code','test'],['config','test'],['data','test'],['decision','risk']],[['test','defect'],['defect','risk']]];
  for(const lv of L){if(tk!==T)return;await Promise.all(lv.map(([a,b])=>flyN(a,b,700,tk).then(()=>{if(tk===T){eo(a,b);on(b)}})));await sleep(160)}
  if(tk!==T)return;await Promise.all(SYS.map(k=>{sys[k].classList.add('on');return fly(N[k][0],N[k][1]+15,N[k][0],RY,600,tk,'o')}));await sleep(1600)},
 async tk=>{cap('Experience','Patterns from more than 100 SAP transformations meet your own programme history.');
  const src=[[0,60],[600,40],[0,200],[600,210],[0,360],[600,340],[160,0],[560,0]];
  for(const k of ['process','design','code','data','test','risk']){if(tk!==T)return;
    await Promise.all([0,1,2].map(i=>{const s=src[(Object.keys(BD).indexOf(k)*3+i)%src.length];return sleep(i*120).then(()=>fly(s[0],s[1],N[k][0],N[k][1],800,tk,i%2?'o':''))}));
    if(tk!==T)return;on(k);badge[k].classList.add('on');await sleep(120)}
  await sleep(1800)},
 async tk=>{cap('Agents','Each stage hands its work to the next, with the context attached.');on('process');await sleep(400);
  const P=[['process','req','Discover'],['req','design','Design'],['design','code','Build'],['code','test','QA']];
  for(const [a,b,l] of P){if(tk!==T)return;await token(a,b,l,950,tk);if(tk!==T)return;eo(a,b);on(b);await sleep(180)}
  if(tk!==T)return;await token('test',null,'Deploy',700,tk,true);await sleep(1800)},
 async tk=>{cap('Wyn','Ask in plain words. Wyn answers from the same knowledge, with sources.');wyn.classList.add('on');await sleep(1100);if(tk!==T)return;on('process');
  const tg=['code','config','test','risk'];await Promise.all(tg.map((k,i)=>sleep(i*140).then(()=>flyN('process',k,800,tk)).then(()=>{if(tk===T)on(k)})));
  if(tk!==T)return;await sleep(250);ans.classList.add('on');await sleep(3200)}
];
const DUR=[6300,8800,7400,5800];
async function play(k){const tk=++T;btns.forEach((b,j)=>b.classList.toggle('on',j===k));box.style.setProperty('--kt',DUR[k]+'ms');reset();
  await M[k](tk);if(tk!==T)return;play(auto?(k+1)%M.length:k)}
btns.forEach((b,j)=>b.onclick=()=>{auto=false;box.classList.add('manual');play(j)});
onIn(box,()=>play(0));
});
