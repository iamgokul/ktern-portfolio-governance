/* KTern 2.0 — programme map: use cases x stages.
   p: per stage 2 = agent-led (agents do the work, people approve), 1 = agent-assisted (people lead, agents prepare and check), 0 = not in this programme.
   b: two bullets per stage. g: two governance bullets. */
window.USECASES={
stages:[['01','Discover'],['02','Design'],['03','Build'],['04','Data'],['05','QA'],['06','Deploy & change'],['07','Run']],
start:3,
groups:[
['Assess and decide',[
 {n:'AI readiness assessment',s:'Where AI can take effort out of your SAP estate, and what must be true first.',p:[2,1,0,2,0,0,2],
  b:[['Processes and code scanned','Effort hot spots found'],['Use cases ranked by value','Target design sketched'],0,['Data quality profiled','Blocking gaps flagged'],0,0,['Tickets mined for patterns','Automation candidates listed']],
  g:['Roadmap approved by leadership','Every pick backed by evidence']},
 {n:'S/4HANA readiness assessment',s:'The facts behind the conversion decision, in days rather than months.',p:[2,1,2,2,0,0,0],
  b:[['Landscape and usage mapped','Simplification impact scored'],['Brownfield or greenfield weighed','Process changes outlined'],['Custom code usage measured','Retire, fix or keep per object'],['Data volumes sized','Consistency risks surfaced'],0,0,0],
  g:['Business case signed off','Plan approved at the first gate']},
 {n:'Programme health check',s:'An independent read of an in-flight programme, taken from the work itself.',p:[2,0,0,0,2,1,0],
  b:[['Plan rebuilt from actual work','Hidden risks surfaced'],0,0,0,['Coverage checked against scope','Defect trends analysed'],['Cutover readiness tested','Go-live date pressure-tested'],0],
  g:['Recovery plan agreed','Status from facts, not reports']}
]],
['Move to S/4HANA',[
 {n:'S/4HANA conversion',tag:'Brownfield factory',s:'ECC to S/4HANA as a repeatable factory, with the same stations and scorecard every time.',p:[2,1,2,2,2,1,2],
  b:[['Readiness checks run','Simplification items worked'],['Changed processes redesigned','Fiori apps and roles mapped'],['Unused code retired','Remaining code remediated'],['Consistency checks run','Finance data reconciled'],['Regression scoped from impact','Tests executed and logged'],['Cutover rehearsed','Runbook kept current'],['Hypercare tickets triaged','Fixes proposed with context']],
  g:['Go/no-go decided on evidence','One scorecard per conversion']},
 {n:'Selective data transition',s:'Keep the entities and history that matter, and leave the rest behind.',p:[2,1,1,2,2,1,0],
  b:[['Entities and history scoped','Dependencies traced'],['Target processes redesigned','Org structure aligned'],['Code worth keeping selected','Remaining code adapted'],['Selected data transformed','Every load reconciled'],['Reports compared old to new','Balances proven to match'],['Transition runs rehearsed','Downtime window planned'],0],
  g:['Scope approved per entity','Reconciliation signed off']},
 {n:'RISE with SAP and cloud moves',s:'Move the landscape to RISE or a hyperscaler without losing sight of the details.',p:[2,0,0,2,2,1,1],
  b:[['Systems and interfaces listed','Target sizing estimated'],0,0,['Data checked after each move','Archiving candidates found'],['Technical checks run','Business tests per wave'],['Waves planned around the calendar','Cutover steps sequenced'],['Operations handover documented','Shared duties mapped']],
  g:['Each wave approved to proceed','Provider responsibilities tracked']}
]],
['Implement and extend',[
 {n:'S/4HANA implementation',s:'A new S/4HANA, designed to standard and traced from requirement to go-live.',p:[2,1,1,2,2,1,1],
  b:[['Current processes mapped','Fit-to-standard prepared'],['Workshops captured as designs','Every gap traced to a decision'],['Configuration documented','Extensions built to design'],['Migration objects mapped','Loads validated and reconciled'],['Tests written from requirements','Runs executed and logged'],['Training built from designs','Cutover run from one plan'],['Support handed full context','Early issues triaged']],
  g:['Every gate decided on evidence','One record across partners']},
 {n:'Global template rollouts',s:'Each country goes live faster than the last, because the system remembers.',p:[2,1,1,2,2,1,0],
  b:[['Local needs compared to template','Legal requirements checked'],['Only true deviations designed','Template changes approved'],['Localisations built once','Reused across countries'],['Entity data loaded by rule','Every load reconciled'],['Regression reused','Local tests added'],['Playbook refined each wave','Local training generated'],0],
  g:['Deviations approved centrally','One scorecard per country']},
 {n:'SAP upgrades and releases',s:'Upgrades and feature packs absorbed on a steady rhythm, not as one-off projects.',p:[2,0,2,0,2,1,2],
  b:[['Release notes matched to usage','Impact mapped to your code'],0,['Affected code adapted','Relevant SAP Notes applied'],0,['Regression focused on impact','Results logged per test'],['Upgrade window rehearsed','Downtime kept short'],['Post-upgrade issues traced','Causes linked to the change']],
  g:['Go/no-go on test evidence','Every change on record']},
 {n:'Clean core modernisation',s:'Custom code moved out of the core, object by object, with the score to prove it.',p:[2,1,2,0,2,0,0],
  b:[['Every custom object classified','Clean-core score measured'],['Extension model chosen per object','Standard alternatives found'],['Extensions rebuilt on SAP BTP','Obsolete code retired'],0,['Before and after compared','Behaviour proven unchanged'],0,0],
  g:['Exceptions approved by architects','Score tracked every release']},
 {n:'Integration modernisation',s:'From SAP PI/PO to Integration Suite, one interface family at a time.',p:[2,1,2,0,2,1,0],
  b:[['Interfaces inventoried','Real traffic measured'],['Target pattern per interface','Retirements agreed'],['Interfaces migrated in batches','Mappings converted'],0,['Messages compared end to end','Errors caught before switch-over'],['Switch-over sequenced','Rollback ready per interface'],0],
  g:['Each batch approved to switch','Progress on record per interface']},
 {n:'Mergers, acquisitions and divestitures',s:'Carve out or bring in a business on the deal’s timeline, with every record reconciled.',p:[2,1,0,2,1,1,0],
  b:[['Entities and data scoped','Shared processes untangled'],['Day-one design agreed','End state planned'],0,['Data split or merged','Every record reconciled'],['Separation verified','Access boundaries tested'],['Cutover timed to legal close','Users moved by entity'],0],
  g:['Deal milestones on record','Service agreements tracked to exit']},
 {n:'SAP cloud and non-SAP applications',s:'SuccessFactors, Ariba, CRM or MES, delivered on the same system with one knowledge base.',p:[2,1,1,2,2,1,1],
  b:[['Requirements captured','Integration points mapped'],['Designs linked to requirements','Cross-system flows agreed'],['Build tracked against design','Integrations checked at both ends'],['Migration loads validated','Shared master data aligned'],['Tests derived from requirements','End-to-end runs logged'],['One cutover across systems','Training per role'],['Support handed full context','Issues triaged']],
  g:['Same gates as your SAP work','One record, one knowledge base']}
]],
['Run and govern',[
 {n:'Portfolio and PMO governance',s:'Every programme and partner on one record, with status taken from the work.',p:[1,1,1,1,1,1,1],
  b:[['Goals linked to projects','Business cases tracked'],['Design decisions logged','Owners assigned'],['Progress read from the work','Slippage flagged early'],['Data readiness per project','Load status visible'],['Test progress rolled up','Defect trends compared'],['Go-lives tracked together','Dependencies watched'],['Value tracked after go-live','Benefits measured against plan']],
  g:['Portfolio decisions on evidence','One record across partners']},
 {n:'Application management (AMS)',s:'Run the live system with every ticket, fix and change on the same record.',p:[0,0,2,0,2,1,2],
  b:[0,0,['Fixes built with system context','Small enhancements drafted'],0,['Regression before each transport','Results attached to the ticket'],['Releases bundled','Changes moved on a rhythm'],['Tickets triaged and routed','Root causes found']],
  g:['Changes approved before transport','Service levels from real tickets']},
 {n:'Continuous testing',s:'A regression suite that stays current as the business and the system change.',p:[0,0,0,0,2,1,2],
  b:[0,0,0,0,['Suites generated and maintained','Runs scheduled and logged'],['Releases gated on results','Failures routed to owners'],['Tests updated as processes change','Broken tests repaired']],
  g:['Releases approved on coverage','Risk visible before every change']},
 {n:'Master data and data quality',s:'Clean, owned master data before, during and after every programme.',p:[2,1,0,2,2,0,2],
  b:[['Data profiled at source','Duplicates and gaps found'],['Data standards defined','Ownership agreed'],0,['Records cleansed and enriched','Quality scored per object'],['Rules tested continuously','Exceptions routed to owners'],0,['Quality monitored live','Drift flagged early']],
  g:['Standards approved by data owners','Quality score on record']},
 {n:'Training and adoption',s:'People ready on day one, measured by how they actually use the system.',p:[0,1,0,0,0,2,1],
  b:[0,['Role impact mapped','Change audiences defined'],0,0,0,['Training built from designs','Materials kept current'],['Usage measured after go-live','Struggling teams flagged']],
  g:['Readiness proven at go/no-go','Adoption tracked against target']}
]]
]};

document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('[data-sysmap]');if(!box)return;
const D=window.USECASES,S=D.stages,rows=[];
const card=(i,cls,n,h)=>'<div class="sm-st '+cls+'" style="--d:'+(i*60)+'ms"><div class="sm-bar"><i></i></div><div class="sm-hd"><span class="sm-n">'+n+'</span><h4>'+h+'</h4></div><span class="sm-a"></span><ul></ul></div>';
let h='<div class="sm-track"><div class="sm-info"><span class="sm-g"></span><h3></h3><p></p><div class="sm-path"></div></div>';
S.forEach((s,i)=>{h+=card(i,'',s[0],s[1])});
h+=card(S.length,'sm-gov','','Governance')+'</div><div class="sm-rows"><div class="sm-mh"><span>Stages</span>'+S.map(x=>'<span>'+(+x[0])+'</span>').join('')+'<span>G</span></div>';
const gov='<span class="sm-c sm-gc"><svg viewBox="0 0 16 16"><path d="M8 1.5l5.5 2v4c0 3.4-2.4 6-5.5 7-3.1-1-5.5-3.6-5.5-7v-4z"/></svg></span>';
D.groups.forEach(g=>{h+='<div class="sm-grp"><span>'+g[0]+'</span>'+'<span class="sm-c"></span>'.repeat(S.length)+'<span class="sm-c sm-gc"></span></div>';
  g[1].forEach(u=>{const k=rows.length;rows.push(Object.assign({grp:g[0]},u));
    h+='<button class="sm-row" data-k="'+k+'"><span class="sm-name">'+u.n+(u.tag?'<em>'+u.tag+'</em>':'')+'</span>'+u.p.map(v=>'<span class="sm-c"><i class="d'+v+'"></i></span>').join('')+gov+'</button>'})});
box.innerHTML=h+'</div>';
const track=box.querySelector('.sm-track'),info=track.querySelector('.sm-info'),cards=[...track.querySelectorAll('.sm-st')],btns=[...box.querySelectorAll('.sm-row')];
const mob=matchMedia('(max-width:900px)');let cur=-1,auto=true,timer,hover=false,swapT;
const li=a=>a.map(x=>'<li>'+x+'</li>').join('');
function place(){if(mob.matches){if(cur>=0)btns[cur].after(track)}else if(box.firstChild!==track)box.prepend(track)}
function sel(k){cur=k;const u=rows[k];btns.forEach((b,j)=>b.classList.toggle('on',j===k));place();
  track.classList.add('swap');clearTimeout(swapT);
  swapT=setTimeout(()=>{info.querySelector('.sm-g').textContent=u.grp;info.querySelector('h3').textContent=u.n;info.querySelector('p').textContent=u.s;
    const led=u.p.filter(v=>v===2).length,as=u.p.filter(v=>v===1).length;
    info.querySelector('.sm-path').innerHTML=(led?'<b>Agent-led</b> in '+led+(led===1?' stage':' stages'):'')+(led&&as?'<br>':'')+(as?'<b>Agent-assisted</b> in '+as+(as===1?' stage':' stages'):'');
    u.p.forEach((v,i)=>{const c=cards[i];c.className='sm-st '+['n','s','c'][v];c.querySelector('.sm-a').textContent=v===2?'Agent-led':v===1?'Agent-assisted':'';
      c.querySelector('ul').innerHTML=v?li(u.b[i]):'<li>Not in this programme</li>'});
    const gc=cards[S.length];gc.className='sm-st sm-gov c';gc.querySelector('.sm-a').textContent='People decide';gc.querySelector('ul').innerHTML=li(u.g);
    track.classList.remove('swap')},170)}
btns.forEach((b,j)=>b.onclick=()=>{auto=false;clearInterval(timer);sel(j)});
box.onmouseenter=()=>hover=true;box.onmouseleave=()=>hover=false;
mob.addEventListener('change',place);
sel(D.start||0);
onIn(box,()=>{timer=setInterval(()=>{if(auto&&!hover&&!mob.matches)sel((cur+1)%rows.length)},6500)});
});
