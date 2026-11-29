/* KTern 2.0 — programme map: use cases x journey stages.
   p: per stage 2 = core work, 1 = supporting, 0 = not in this path. t: line per stage. g: governance line. */
window.USECASES={
stages:[['01','Discover'],['02','Design'],['03','Build'],['04','Data'],['05','QA'],['06','Deploy & change'],['07','Service']],
start:3,
groups:[
['Assess and decide',[
 {n:'AI readiness assessment',s:'Where AI can take effort out of your SAP estate, and what has to be true first.',p:[2,1,0,2,0,0,1],
  t:['Processes, code and data scored for AI readiness','Use cases ranked by value, effort and risk','','Data gaps that would block AI, flagged early','','','Support tickets mined for automation candidates'],
  g:'A roadmap the board can approve, with evidence behind each pick'},
 {n:'S/4HANA readiness assessment',s:'The facts behind the conversion decision, in days rather than months.',p:[2,1,1,1,0,0,0],
  t:['Landscape, usage and simplification impact mapped','Brownfield, greenfield or selective, chosen on evidence','Custom code sized: retire, remediate or keep','Data volume and consistency risks surfaced','','',''],
  g:'Business case and plan approved at the first gate'},
 {n:'Programme health check',s:'An independent read of an in-flight programme, taken from the work itself.',p:[2,0,0,0,1,1,0],
  t:['Plan, scope and risks rebuilt from the actual work','','','','Test coverage and defect trends checked against plan','Cutover readiness tested against the go-live date',''],
  g:'Where the programme really stands, and what to fix first'}
]],
['Move to S/4HANA',[
 {n:'S/4HANA conversion',lead:1,s:'ECC to S/4HANA as a brownfield factory: the same stations and scorecard on every conversion.',p:[2,1,2,2,2,2,1],
  t:['Readiness and simplification items worked through upfront','Only the processes that change are redesigned','Unused code retired, the rest remediated to clean core','Consistency checks and reconciliation on every cycle','Regression scoped from change impact, then run','Cutover rehearsed, go/no-go decided on evidence','Hypercare incidents triaged as the system settles'],
  g:'One scorecard on every conversion, partner-led or in-house'},
 {n:'Selective data transition',s:'Keep what matters and leave the rest behind: chosen entities, chosen history.',p:[2,2,1,2,2,2,0],
  t:['Company codes, history and objects in scope defined','Target processes redesigned where it pays','Only code worth keeping moves across','Selected data transformed, loaded and reconciled','Reconciled reports prove nothing was lost','Transition rehearsed to keep downtime short',''],
  g:'Scope decisions recorded and approved entity by entity'},
 {n:'RISE with SAP and cloud moves',s:'Move the landscape to RISE or a hyperscaler without losing sight of the details.',p:[2,0,0,1,2,2,1],
  t:['Systems, sizing and interfaces inventoried','','','Each system’s data validated after the move','Technical and business checks after every wave','Waves planned around the business calendar','Hand-over to the new operating model, documented'],
  g:'Responsibilities shared with SAP and the hyperscaler, tracked'}
]],
['Implement and extend',[
 {n:'S/4HANA implementation',s:'A new S/4HANA, designed to standard and traced from requirement to go-live.',p:[2,2,2,2,2,2,1],
  t:['Fit-to-standard prepared before the first workshop','Every design traced to its requirements and decisions','Configuration and extensions built and documented together','Migration objects mapped, loaded and reconciled','Tests generated from requirements, not from scratch','Training and cutover run from the same plan','Support takes over with the full design context'],
  g:'Every gate decided on evidence, across every partner'},
 {n:'Global template rollouts',s:'Each country goes live faster than the last, because the system remembers.',p:[1,2,2,2,2,2,0],
  t:['Local needs compared with the global template','Only genuine local deviations designed and approved','Localisations built once, reused across countries','Every entity’s data loaded with the same rules','Regression reused from the previous rollout','Go-live playbook improved after every wave',''],
  g:'One template and one scorecard, country after country'},
 {n:'SAP upgrades and releases',s:'Upgrades and feature packs absorbed on a steady rhythm, not as one-off projects.',p:[2,0,2,0,2,2,1],
  t:['Release impact mapped to your code and processes','','Affected code and configuration adapted','','Regression focused on what the release touches','Upgrade windows planned and rehearsed','Post-upgrade issues traced back to the change'],
  g:'Go/no-go backed by test evidence'},
 {n:'Clean core modernisation',s:'Custom code moved out of the core, object by object, with the score to prove it.',p:[2,2,2,0,2,0,0],
  t:['Every custom object classified against clean core','The right extension model chosen per object','Extensions rebuilt on SAP BTP, or retired','','Behaviour compared before and after each change','',''],
  g:'Clean-core score tracked release by release'},
 {n:'Integration modernisation',s:'From SAP PI/PO to Integration Suite, one interface family at a time.',p:[2,1,2,0,2,2,0],
  t:['Every interface inventoried with its real traffic','Target pattern chosen per interface','Interfaces migrated in repeatable batches','','Messages compared end to end before switch-over','Switch-over sequenced interface by interface',''],
  g:'Progress tracked per interface, not per slide'},
 {n:'Mergers, acquisitions and divestitures',s:'Carve out or bring in a business on the deal’s timeline, with every record reconciled.',p:[2,2,0,2,1,2,0],
  t:['Entities, processes and data in scope mapped','Day-one and end-state designs agreed','','Data split or merged, and fully reconciled','Separation verified before legal day one','Cutover timed to the legal close',''],
  g:'Deal milestones and service-agreement exits tracked'}
]],
['Run and govern',[
 {n:'Portfolio and PMO governance',s:'Every programme and partner on one record, with status taken from the work.',p:[1,1,1,1,1,1,1],
  t:['Goals linked to the projects that deliver them','Design decisions logged, each with an owner','Build progress read from the work, not reported','Data readiness visible for every project','Test progress and defects rolled up','Go-lives and dependencies tracked across projects','Value after go-live tracked against the goal'],
  g:'One record across every programme and partner'},
 {n:'Application management (AMS)',s:'Run the live system with every ticket, fix and change on the same record.',p:[0,0,1,0,1,1,2],
  t:['','','Fixes built with full system context','','Regression run before every transport','Changes released on a predictable rhythm','Tickets triaged, root causes found, fixes proposed'],
  g:'Service levels reported from the tickets themselves'},
 {n:'Continuous testing',s:'A regression suite that stays current as the business and the system change.',p:[0,0,0,0,2,1,1],
  t:['','','','','Regression suites generated, maintained and run','Every release gated on test results','Tests updated as processes change'],
  g:'Coverage and risk visible before every change'},
 {n:'Training and adoption',s:'People ready on day one, measured by how they actually use the system.',p:[0,1,0,0,0,2,1],
  t:['','Role impact mapped from the process changes','','','','Role-based training built from the actual design','Adoption measured from real usage after go-live'],
  g:'Business readiness proven at go/no-go'}
]],
['Beyond SAP',[
 {n:'Non-SAP implementations',s:'CRM, HCM, MES or custom platforms, delivered on the same system as your SAP work.',p:[2,2,2,2,2,2,1],
  t:['Requirements captured and traced from day one','Designs linked to requirements and decisions','Build tracked against the design it delivers','Migration loads checked and reconciled','Tests derived from the requirements','Cutover and training run from one plan','Support takes over with the context'],
  g:'The same gates and evidence as your SAP programmes'},
 {n:'Connected SAP and non-SAP programmes',s:'When S/4HANA, CRM and plant systems go live together, they run as one programme.',p:[1,2,1,1,2,2,0],
  t:['Every system and team on the programme mapped','Cross-system processes designed end to end','Integrations tracked from both ends','Shared master data owned and reconciled','End-to-end tests across every system','One cutover plan across every system',''],
  g:'One record across SAP and non-SAP partners'}
]]
]};

document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('[data-sysmap]');if(!box)return;
const D=window.USECASES,S=D.stages,rows=[];
let h='<div class="sm-track"><div class="sm-info"><span class="sm-g"></span><h3></h3><p></p><div class="sm-path"></div></div>';
S.forEach((s,i)=>{h+='<div class="sm-st" style="--d:'+(i*70)+'ms"><div class="sm-bar"><i></i></div><span class="sm-n">'+s[0]+'</span><h4>'+s[1]+'</h4><p></p></div>'});
h+='<div class="sm-st sm-gov" style="--d:'+(S.length*70)+'ms"><div class="sm-bar"><i></i></div><span class="sm-n">Every stage</span><h4>Governance</h4><p></p></div></div><div class="sm-rows"><div class="sm-mh"><span>Stages</span>'+S.map(x=>'<span>'+(+x[0])+'</span>').join('')+'<span>G</span></div>';
const gov='<span class="sm-c sm-gc"><svg viewBox="0 0 16 16"><path d="M8 1.5l5.5 2v4c0 3.4-2.4 6-5.5 7-3.1-1-5.5-3.6-5.5-7v-4z"/></svg></span>';
D.groups.forEach(g=>{h+='<div class="sm-grp"><span>'+g[0]+'</span>'+'<span class="sm-c"></span>'.repeat(S.length)+'<span class="sm-c sm-gc"></span></div>';
  g[1].forEach(u=>{const k=rows.length;rows.push(Object.assign({grp:g[0]},u));
    h+='<button class="sm-row" data-k="'+k+'"><span class="sm-name">'+u.n+(u.lead?'<em>Where we start</em>':'')+'</span>'+u.p.map(v=>'<span class="sm-c"><i class="d'+v+'"></i></span>').join('')+gov+'</button>'})});
box.innerHTML=h+'</div>';
const track=box.querySelector('.sm-track'),info=track.querySelector('.sm-info'),cards=[...track.querySelectorAll('.sm-st')],btns=[...box.querySelectorAll('.sm-row')];
const mob=matchMedia('(max-width:900px)');let cur=-1,auto=true,timer,hover=false,swapT;
function place(){if(mob.matches){if(cur>=0)btns[cur].after(track)}else if(track.parentNode!==box||box.firstChild!==track)box.prepend(track)}
function sel(k){cur=k;const u=rows[k];btns.forEach((b,j)=>b.classList.toggle('on',j===k));place();
  track.classList.add('swap');clearTimeout(swapT);
  swapT=setTimeout(()=>{info.querySelector('.sm-g').textContent=u.grp;info.querySelector('h3').textContent=u.n;info.querySelector('p').textContent=u.s;
    const n=u.p.filter(v=>v>0).length;info.querySelector('.sm-path').textContent=n+' of '+S.length+' stages, governed throughout';
    u.p.forEach((v,i)=>{cards[i].className='sm-st '+['n','s','c'][v];cards[i].querySelector('p').textContent=u.t[i]||'Not part of this programme'});
    cards[S.length].className='sm-st sm-gov c';cards[S.length].querySelector('p').textContent=u.g;
    track.classList.remove('swap')},170)}
btns.forEach((b,j)=>b.onclick=()=>{auto=false;clearInterval(timer);sel(j)});
box.onmouseenter=()=>hover=true;box.onmouseleave=()=>hover=false;
mob.addEventListener('change',place);
sel(D.start||0);
onIn(box,()=>{timer=setInterval(()=>{if(auto&&!hover&&!mob.matches)sel((cur+1)%rows.length)},6500)});
});
