/* KTern 2.0 — knowledge section: four views (connected model, 20 years of experience, agents as one, Wyn) */
document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('[data-kn]');if(!box)return;
const views=[...box.querySelectorAll('.kv')],capL=box.querySelector('.kn-cap b'),capT=box.querySelector('.kn-cap span'),btns=[...box.querySelectorAll('.kn-list button')];
const NS='http://www.w3.org/2000/svg';
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const txt=(p,x,y,s,a)=>{const t=el('text',Object.assign({x,y},a||{}),p);t.textContent=s;return t};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
let T=0,auto=true;
function anim(dur,tk,fn){return new Promise(res=>{const t0=performance.now();const st=t=>{if(tk!==T)return res(false);const p=Math.min(1,(t-t0)/dur);fn(ease(p));if(p<1)requestAnimationFrame(st);else res(true)};requestAnimationFrame(st)})}
function dot(g,cls){return el('circle',{r:4,class:'pt '+(cls||'')},g)}
async function fly(g,x1,y1,x2,y2,dur,tk,cls){const c=dot(g,cls);await anim(dur,tk,e=>{c.setAttribute('cx',x1+(x2-x1)*e);c.setAttribute('cy',y1+(y2-y1)*e)});c.remove()}
async function flyB(g,P,dur,tk,cls){const c=dot(g,cls);await anim(dur,tk,e=>{const u=1-e,x=u*u*u*P[0]+3*u*u*e*P[2]+3*u*e*e*P[4]+e*e*e*P[6],y=u*u*u*P[1]+3*u*u*e*P[3]+3*u*e*e*P[5]+e*e*e*P[7];c.setAttribute('cx',x);c.setAttribute('cy',y)});c.remove()}

/* ---- view 0: connected knowledge graph ---- */
const G0=(()=>{const svg=views[0].querySelector('svg'),RY=414;
 const N={process:[412,50,'Business process'],req:[320,128,'Requirement'],design:[522,132,'Design'],decision:[190,234,'Decision'],code:[412,214,'Custom code'],
  config:[516,294,'Configuration'],data:[72,252,'Data object'],test:[300,322,'Test'],defect:[460,372,'Defect'],risk:[166,374,'Risk']};
 const E=[['process','req'],['process','design'],['req','design'],['req','decision'],['req','data'],['req','test'],['design','code'],['design','config'],['decision','code'],['code','test'],['config','test'],['data','test'],['test','defect'],['defect','risk'],['risk','decision']];
 const SYS=['data','code','config','defect'];
 const gE=el('g',{},svg),gS=el('g',{},svg),gR=el('g',{class:'rail'},svg),gN=el('g',{},svg),gP=el('g',{},svg);
 const edge={},sys={},node={};
 E.forEach(([a,b])=>{edge[a+'|'+b]=edge[b+'|'+a]=el('line',{class:'e',x1:N[a][0],y1:N[a][1],x2:N[b][0],y2:N[b][1]},gE)});
 SYS.forEach(k=>{sys[k]=el('line',{class:'sy',x1:N[k][0],y1:N[k][1]+15,x2:N[k][0],y2:RY},gS)});
 el('rect',{x:24,y:RY,width:552,height:32,rx:9},gR);
 const rt=el('text',{x:300,y:RY+20,'text-anchor':'middle'},gR);rt.innerHTML='<tspan class="rl">LIVE SYSTEMS</tspan>  ·  S/4HANA  ·  ECC  ·  BTP  ·  CLOUD ALM  ·  JIRA';
 for(const k in N){const [x,y,l]=N[k],w=Math.round(l.length*7.2+34),g=el('g',{class:'nd'},gN);el('rect',{x:x-w/2,y:y-15,width:w,height:30,rx:15},g);el('circle',{cx:x-w/2+14,cy:y,r:3.5},g);txt(g,x-w/2+24,y+4.5,l);node[k]=g}
 const on=k=>node[k].classList.add('on'),eo=(a,b)=>edge[a+'|'+b].classList.add('on');
 return {reset(){svg.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));gP.innerHTML=''},
  async run(tk){on('process');await sleep(600);
   const L=[[['process','req'],['process','design']],[['req','decision'],['req','data'],['design','code'],['design','config']],[['code','test'],['config','test'],['data','test'],['decision','risk']],[['test','defect'],['defect','risk']]];
   for(const lv of L){if(tk!==T)return;await Promise.all(lv.map(([a,b])=>fly(gP,N[a][0],N[a][1],N[b][0],N[b][1],700,tk).then(()=>{if(tk===T){eo(a,b);on(b)}})));await sleep(160)}
   if(tk!==T)return;await Promise.all(SYS.map(k=>{sys[k].classList.add('on');return fly(gP,N[k][0],N[k][1]+15,N[k][0],RY,600,tk,'o')}));await sleep(1700)}}})();

/* ---- view 1: twenty years of SAP delivery feeding the model ---- */
const G1=(()=>{const svg=views[1].querySelector('svg');
 txt(svg,24,38,'20 YEARS OF KAARTECH SAP DELIVERY',{class:'kx-h'});
 const ER=[['ECC implementations','Rollouts and localisations'],['Upgrades and HANA moves','Enhancement packs, database moves'],['S/4HANA programmes','Conversions, new implementations'],['RISE, cloud and clean core','Cloud moves, BTP extensions']];
 const gC=el('g',{},svg),gEr=el('g',{},svg),gBx=el('g',{class:'kx-box'},svg),gP=el('g',{},svg);const eras=[],curves=[];
 ER.forEach(([t,s],i)=>{const y=60+i*86,g=el('g',{class:'kx-era'},gEr);el('rect',{x:24,y,width:236,height:68,rx:12},g);txt(g,42,y+28,t,{class:'t'});txt(g,42,y+48,s,{class:'s'});
   el('circle',{cx:244,cy:y+18,r:4,class:'ck'},g);eras.push(g);
   const P=[260,y+34,300,y+34,300,108+i*72,338,108+i*72];curves.push(P);el('path',{d:'M'+P[0]+' '+P[1]+'C'+P.slice(2).join(' '),class:'kx-c'},gC)});
 el('rect',{x:338,y:52,width:238,height:338,rx:16},gBx);txt(gBx,358,82,'KTern knowledge model',{class:'bt'});txt(gBx,358,100,'One ontology for SAP delivery',{class:'bs'});
 const CH=['Playbooks','Fit-gap patterns','Code fixes','Test libraries','Data rules','Runbooks','Risk patterns','Estimates'];const chips=[];
 CH.forEach((c,i)=>{const x=356+(i%2)*104,y=118+Math.floor(i/2)*44,g=el('g',{class:'kx-chip'},gBx);el('rect',{x,y,width:96,height:32,rx:8},g);txt(g,x+48,y+20.5,c,{'text-anchor':'middle'});chips.push(g)});
 const own=el('g',{class:'kx-chip own'},gBx);el('rect',{x:356,y:300,width:200,height:32,rx:8},own);txt(own,456,320.5,'+ your programme’s own history',{'text-anchor':'middle'});
 txt(gBx,358,366,'Grows with every programme',{class:'bs'});
 txt(svg,24,428,'100+ SAP transformations governed on KTern',{class:'kx-f'});
 return {reset(){svg.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));gP.innerHTML=''},
  async run(tk){for(let i=0;i<4;i++){if(tk!==T)return;eras[i].classList.add('on');
     await Promise.all([0,1,2].map(j=>sleep(j*150).then(()=>flyB(gP,curves[i],750,tk,j%2?'o':''))));if(tk!==T)return;
     chips[i*2].classList.add('on');await sleep(140);chips[i*2+1].classList.add('on');await sleep(220)}
   if(tk!==T)return;await sleep(300);own.classList.add('on');await sleep(2200)}}})();

/* ---- view 2: agents that work as one ---- */
const G2=(()=>{const svg=views[2].querySelector('svg');const L=['Discover','Design','Build','QA','Deploy'],CTX=['Requirement','Design decision','Code change','Test evidence','Go-live sign-off'];
 const LW=552/5,X=i=>24+LW*i+LW/2,BY=372;
 const gL=el('g',{},svg),gK=el('g',{},svg),gP=el('g',{},svg),lanes=[];
 L.forEach((l,i)=>{const g=el('g',{class:'ka-lane'},gL);el('rect',{x:24+LW*i+3,y:22,width:LW-6,height:334,rx:12,class:'bg'},g);
   const w=l.length*7.4+26;el('rect',{x:X(i)-w/2,y:34,width:w,height:24,rx:12,class:'pill'},g);txt(g,X(i),50,l,{'text-anchor':'middle',class:'pt2'});lanes.push(g)});
 const bar=el('g',{class:'ka-bar'},svg);el('rect',{x:24,y:BY,width:552,height:44,rx:10},bar);txt(bar,300,BY+27,'ONE SHARED KNOWLEDGE MODEL',{'text-anchor':'middle'});
 const card=el('g',{class:'ka-card'},gK);const cbg=el('rect',{x:-48,y:0,width:96,height:34,rx:10},card);txt(card,0,21,'Work item',{'text-anchor':'middle',class:'ch'});const items=[];
 CTX.forEach((c,i)=>{const g=el('g',{class:'ka-it'},card);el('rect',{x:-42,y:34+i*24,width:84,height:19,rx:5},g);txt(g,0,47.5+i*24,c,{'text-anchor':'middle'});items.push(g)});
 let cx=X(0);const place=(x)=>{cx=x;card.setAttribute('transform','translate('+x+',78)')};
 return {reset(){svg.querySelectorAll('.on,.done').forEach(x=>x.classList.remove('on','done'));gP.innerHTML='';place(X(0));cbg.setAttribute('height',34)},
  async run(tk){for(let i=0;i<5;i++){if(tk!==T)return;if(i>0){const x0=cx;await anim(650,tk,e=>place(x0+(X(i)-x0)*e));lanes[i-1].classList.remove('on');lanes[i-1].classList.add('done')}
     if(tk!==T)return;lanes[i].classList.add('on');const top=78+34+i*24+22;
     await Promise.all([fly(gP,X(i)-14,BY,X(i)-14,top,520,tk,'o'),sleep(260).then(()=>fly(gP,X(i)+14,top,X(i)+14,BY,520,tk))]);if(tk!==T)return;
     items[i].classList.add('on');cbg.setAttribute('height',34+(i+1)*24+4);await sleep(260)}
   if(tk!==T)return;lanes[4].classList.add('done');await sleep(2000)}}})();

/* ---- view 3: Wyn ---- */
const G3=(()=>{const v=views[3],chat=v.querySelector('.chat'),rb=[...v.querySelectorAll('.kw-roles button')],who=chat.querySelector('.who');let ri=0;
 const go=i=>{ri=i;rb.forEach((b,j)=>b.classList.toggle('on',j===i));who.textContent='for the '+rb[i].dataset.label+' · sample';playChat(chat,rb[i].dataset.k)};
 rb.forEach((b,i)=>b.onclick=()=>{auto=false;box.classList.add('manual');go(i)});
 return {reset(){},async run(tk){go(ri);await sleep(4200);if(tk!==T)return;go((ri+1)%rb.length);await sleep(4400);if(tk!==T)return;ri=(ri+1)%rb.length}}})();

const M=[G0,G1,G2,G3];
const CAP=[['Connected','Change one process and see every requirement, object, test and risk it touches.'],['Experience','Two decades of SAP delivery, captured as reusable knowledge, meet your own programme history.'],['Agents','Each stage hands over the work with everything learned so far, through one shared model.'],['Wyn','Ask in plain words. Wyn answers from the same knowledge, with sources and next actions.']];
const DUR=[6400,7200,8200,8800];
function cap(k){capT.style.opacity=0;setTimeout(()=>{capL.textContent=CAP[k][0];capT.textContent=CAP[k][1];capT.style.opacity=1},200)}
async function play(k){const tk=++T;btns.forEach((b,j)=>b.classList.toggle('on',j===k));views.forEach((v,j)=>v.classList.toggle('on',j===k));box.style.setProperty('--kt',DUR[k]+'ms');
  M.forEach(m=>m.reset());cap(k);await sleep(250);if(tk!==T)return;await M[k].run(tk);if(tk!==T)return;play(auto?(k+1)%M.length:k)}
btns.forEach((b,j)=>b.onclick=()=>{auto=false;box.classList.add('manual');play(j)});
onIn(box,()=>play(0));
});
