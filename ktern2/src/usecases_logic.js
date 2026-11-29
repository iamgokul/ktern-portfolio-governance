document.addEventListener('DOMContentLoaded',function(){
const box=document.querySelector('[data-sysmap]');if(!box)return;
const D=window.USECASES,S=D.stages,rows=[];
const card=(i,cls,n,h)=>'<div class="sm-st '+cls+'" style="--d:'+(i*60)+'ms"><div class="sm-bar"><i></i></div><div class="sm-hd"><span class="sm-n">'+n+'</span><h4>'+h+'</h4></div><span class="sm-a"></span><ul></ul></div>';
let h='<div class="sm-track"><div class="sm-info"><span class="sm-g"></span><h3></h3><p></p><div class="sm-path"></div><a class="sm-go lnk" href="#">Open the factory <span class="ar">\u2192</span></a></div>';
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
  swapT=setTimeout(()=>{info.querySelector('.sm-g').textContent=u.grp;info.querySelector('h3').textContent=u.n;info.querySelector('.sm-go').href='factory-'+u.slug+'.html';info.querySelector('p').textContent=u.s;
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
