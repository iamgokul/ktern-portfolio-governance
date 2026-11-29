/* KTern 2.0 — shared behaviour */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
window.$=$;window.$$=$$;

/* mobile nav + dropdowns */
const nav=$('.nav'),bg=$('.burger');if(bg)bg.onclick=()=>nav.classList.toggle('open');
$$('.dd .ddb').forEach(b=>b.onclick=e=>{e.stopPropagation();const d=b.parentElement,o=d.classList.toggle('open');$$('.dd').forEach(x=>{if(x!==d)x.classList.remove('open')});b.setAttribute('aria-expanded',o)});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))$$('.dd.open').forEach(d=>d.classList.remove('open'))});

/* reveal + generic in-view */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const f=e.target.__onin;if(f){f();e.target.__onin=null}io.unobserve(e.target)}}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
window.onIn=(el,fn)=>{if(!el)return;el.__onin=fn;io.observe(el)};
$$('.rv,[data-io]').forEach(e=>io.observe(e));

/* counters */
function countTo(el){const to=+el.dataset.count,suf=el.dataset.suf||'',pre=el.dataset.pre||'',d=1400,t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=pre+v.toLocaleString('en-US')+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
$$('[data-count]').forEach(el=>{el.textContent=(el.dataset.pre||'')+'0'+(el.dataset.suf||'');onIn(el,()=>countTo(el))});

/* hero motto <-> schematic layers */
const motto=$$('.motto span');
if(motto.length){let i=0,timer;const set=k=>{i=k;motto.forEach((m,j)=>m.classList.toggle('on',j===k));$$('.schem .lyr').forEach(l=>l.classList.toggle('on',(l.dataset.l||'').split(',').includes(String(k))))};
  const run=()=>{clearInterval(timer);timer=setInterval(()=>set((i+1)%motto.length),2300)};
  motto.forEach((m,k)=>{m.onmouseenter=()=>{set(k);clearInterval(timer)};m.onmouseleave=run});set(0);run()}

/* generic tabs: [data-tabs] > [data-t] buttons, [data-pane] panes */
$$('[data-tabs]').forEach(box=>{const bs=$$('[data-t]',box),ps=$$('[data-pane]',box);
  const show=k=>{bs.forEach(b=>b.classList.toggle('on',b.dataset.t===k));ps.forEach(p=>p.classList.toggle('on',p.dataset.pane===k));box.dispatchEvent(new CustomEvent('tab',{detail:k}))};
  bs.forEach(b=>b.onclick=()=>{show(b.dataset.t);box.__auto&&clearInterval(box.__auto)});box.__show=show});

/* pipeline sequential fill */
$$('.pipe').forEach(p=>onIn(p,()=>{$$('.st',p).forEach((s,k)=>setTimeout(()=>s.classList.add('on'),250+k*420))}));

/* chat player: element .chat[data-chat] with window.CHATS[key] = [[who,text,evidence[],actions[]],...] */
window.playChat=function(chat,key){const body=$('.body',chat),seq=(window.CHATS||{})[key];if(!seq)return;
  const tok=(chat.__tok||0)+1;chat.__tok=tok;body.innerHTML='';let t=200;
  seq.forEach(m=>{const [who,txt,ev,act]=m;
    if(who==='w'){const typ=document.createElement('div');typ.className='typing';typ.innerHTML='<i></i><i></i><i></i>';
      setTimeout(()=>{if(chat.__tok!==tok)return;body.appendChild(typ)},t);t+=900;
      setTimeout(()=>{if(chat.__tok!==tok)return;typ.remove()},t)}
    setTimeout(()=>{if(chat.__tok!==tok)return;const d=document.createElement('div');d.className='msg '+who;d.innerHTML=txt+(ev&&ev.length?'<div class="ev">'+ev.map(e=>'<span>'+e+'</span>').join('')+'</div>':'')+(act&&act.length?'<div class="act">'+act.map((a,i)=>'<span class="'+(i===0?'p':'')+'">'+a+'</span>').join('')+'</div>':'');body.appendChild(d);requestAnimationFrame(()=>d.classList.add('show'))},t);
    t+=who==='u'?700:1100});
};
$$('[data-roles]').forEach(box=>{const chat=$('.chat',box),bs=$$('.roles button',box),label=$('.who',chat);let k=0,auto=true,timer;
  const go=i=>{k=i;bs.forEach((b,j)=>b.classList.toggle('on',j===i));if(label)label.textContent=bs[i].dataset.label||bs[i].textContent;
    $$('[data-rp]',box).forEach(p=>p.classList.toggle('on',p.dataset.rp===bs[i].dataset.k));playChat(chat,bs[i].dataset.k)};
  bs.forEach((b,i)=>b.onclick=()=>{auto=false;clearInterval(timer);go(i)});
  onIn(box,()=>{go(0);timer=setInterval(()=>{if(auto)go((k+1)%bs.length)},9000)})});

/* heatmap builder: window.buildHeat(el,{cols:[],groups:[[name,[[row,[levels]]...]]],marks:[]}) */
window.buildHeat=function(el,d){let h='<table><thead><tr><th>'+(d.label||'Factory')+'</th>'+d.cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>';let n=0;
  d.groups.forEach(g=>{h+='<tr class="grp"><th colspan="'+(d.cols.length+1)+'">'+g[0]+'</th></tr>';
    g[1].forEach(r=>{h+='<tr><th>'+r[0]+'</th>'+r[1].map(v=>'<td><div class="cl l'+v+'" style="transition-delay:'+((n++)%40*18)+'ms">'+(v?'L'+v:'')+'</div></td>').join('')+'</tr>'})});
  el.innerHTML=h+'</tbody></table>';onIn(el,()=>{})};

/* year */
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
})();
