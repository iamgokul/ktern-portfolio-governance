#!/usr/bin/env python3
"""Build KTern 2.0 sites from page fragments.
Public site  -> ktern2/public          (pages in src/pages)
Internal site -> /home/claude/ktern2-internal/public (pages in /home/claude/ktern2-internal/src/pages)
"""
import os, re, shutil, sys, html
HERE = os.path.dirname(os.path.abspath(__file__))
PUB_SRC = os.path.join(HERE, 'pages')
PUB_OUT = os.path.join(HERE, '..', 'public')
INT_SRC = '/home/claude/ktern2-internal/src/pages'
INT_OUT = '/home/claude/ktern2-internal/public'

LOGO = ('<svg viewBox="0 0 505 104" role="img" aria-label="KTern.AI"><title>KTern.AI</title>'
 '<path class="lt" d="M163.7 93.6557C163.7 106.646 184.9 106.373 184.9 93.6557V19.6214H211.7C226.1 19.6214 226.1 0.817559 211.7 0.817559H135.4C121.4 0.817559 121.4 19.6214 135.4 19.6214H163.7V93.6557ZM295.6 102.74C311.4 102.74 310.3 83.4817 295.6 83.4817H246.4V61.4985H287.1C301.5 61.4985 301.5 42.2405 287.1 42.2405H246.4V20.3481H292.9C307.4 20.3481 307.7 1.3626 292.9 1.3626H234.9C229.3 1.3626 224.9 5.17786 224.9 10.4466V93.6557C224.9 98.7427 229.3 102.74 234.9 102.74H295.6ZM333.1 66.6763H358.4L382.7 98.2885C392.4 109.462 409.2 98.6519 400.8 87.2969L379.3 63.5878C413.5 51.1427 405.1 1.3626 364.2 1.3626H321.3C316 1.3626 311.6 5.17786 311.6 10.3557V93.5649C311.6 106.464 333.1 106.01 333.1 93.2015V66.6763V66.6763ZM333.1 19.0763H364.3C386.5 19.0763 385.2 49.871 364.3 49.871H333.1V19.0763ZM408.1 92.6565C408.1 99.1061 413.2 102.831 419 102.831C424.8 102.831 429.2 99.1969 429.2 92.6565V36.0634L482.6 97.5618C487.3 101.559 490 102.74 495.6 102.74C499.8 101.559 504.2 99.1061 504.2 92.5656V10.0832C504.2 5.2687 498.6 0 492.8 0C487.3 0 482.6 5.2687 482.6 10.0832V66.9489L429.2 6.26794C424.9 2.45267 423.6 1.18092 417.8 1.18092C409.4 1.18092 408.2 6.26794 408.2 11.5366V92.6565H408.1Z"/>'
 '<path class="lk1" fill-rule="evenodd" d="M60.5 49.2351L118.4 103.83L60.1 87.3878L37.5 66.0405L60.5 49.2351ZM70.1 1.09009H118.4L33.7 63.0428L9.5 91.7481L13 42.8764L70.1 1.09009Z"/>'
 '<path class="lk2" fill-rule="evenodd" d="M9.5 1.09009V39.697L32.5 22.8008L9.5 1.09009Z"/>'
 '<path class="lk2" fill-rule="evenodd" d="M7.9 15.1702V1.09009L0 8.17558L7.9 15.1702Z"/></svg>')

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">')

import json
sys.path.insert(0, HERE)
import data as D

def ar(): return '<span class="ar">→</span>'

def hero_svg():
    """Home hero schematic: six layers with signals flowing down (intent) and up (evidence)."""
    W=560; x0=18; w=W-36
    def chip(x,y,t,cw=None):
        cw=cw or max(44,int(len(t)*6.6)+18)
        return f'<g class="chip"><rect x="{x}" y="{y}" width="{cw}" height="22" rx="6"/><text x="{x+cw/2}" y="{y+15}" text-anchor="middle">{html.escape(t)}</text></g>',cw
    def chips_right(y,items,right=W-30):
        out=[];ws=[]
        for t in items:
            _,cw=chip(0,0,t);ws.append(cw)
        x=right-sum(ws)-6*(len(ws)-1)
        for t,cw in zip(items,ws):
            s,_=chip(x,y,t,cw);out.append(s);x+=cw+6
        return ''.join(out)
    L=[ # (label, title, y, h, data-l, chips rows, annotation)
      ('PEOPLE','Lead and decide',14,66,'0',[['Owner','IT head','Delivery','PM','Consultant']],'approve · decide'),
      ('WYN','A companion per role',100,66,'1',[['Senses','Recommends','Coordinates']],'context · next action'),
      ('ORCHESTRATION','Plans and decides',186,66,'1,2',[['Agents','Playbooks','Decisions','Learning']],'next best action'),
      ('FACTORIES','Agents execute the work',272,96,'2',[['Discover','Design','Build','Data'],['QA','Deploy','Run','Govern']],'scoped · supervised'),
      ('MEMORY','Every decision and fix',388,66,'3',[['Graph','Twins','Scopes']],'evidence · lineage'),
      ('SYSTEMS','SAP and non-SAP',474,66,'',[['S/4HANA','ECC','BTP','Cloud ALM','Jira']],'read · write'),
    ]
    s=[f'<svg class="schem" viewBox="0 0 {W} 556" role="img" aria-label="KTern platform layers">']
    # wires behind
    for wx in (150,300,450):
        s.append(f'<line class="wire" x1="{wx}" y1="80" x2="{wx}" y2="474"/>')
    # signals
    for i,(wx,cls,a,b) in enumerate([(150,'dn',80,474),(300,'up',474,80),(450,'dn',80,474),(150,'dn',80,474),(450,'up',474,80),(300,'up',474,80)]):
        beg=f'{i*0.9:.1f}s'
        s.append(f'<circle class="{cls}" r="3.6"><animateMotion dur="4.6s" begin="{beg}" repeatCount="indefinite" path="M{wx} {a} V{b}"/></circle>')
    for lab,tit,y,h,dl,rows,ann in L:
        s.append(f'<g class="lyr" data-l="{dl}"><rect class="b" x="{x0}" y="{y}" width="{w}" height="{h}" rx="14"/>'
                 f'<text class="l" x="{x0+18}" y="{y+24}">{lab}</text><text class="t" x="{x0+18}" y="{y+46}">{html.escape(tit)}</text>')
        if len(rows)==1:
            s.append(chips_right(y+h/2-11,rows[0]))
        else:
            s.append(chips_right(y+18,rows[0]));s.append(chips_right(y+48,rows[1]))
        s.append('</g>')
    s.append('</svg>')
    return ''.join(s)


def esc(t): return html.escape(t, quote=False)
CHEV='<svg class="chev" viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3"/></svg>'
INTERNAL_PAGES=[('case.html','The case','Why fund KTern 2.0'),('value.html','Value for KaarTech','Margin, RPE and capacity'),('people.html','People and change','Consultants, fear and adoption'),
                ('org.html','Org and ownership','Teams, SMEs and what each owns'),('plan.html','Quarterly plan','Releases, factories, teams and value'),('okrs.html','OKRs','Objectives and key results by team'),
                ('landscape.html','Landscape','Competitors and positioning'),('commercial.html','Commercial','Revenue streams and ARR'),('ask.html','The ask','People, period and gates')]

def nav_html(site, active):
    def a(h,t): return '<a href="%s"%s>%s</a>' % (h, ' class="on"' if h==active else '', t)
    fac_pages=['factories.html']+['factory-%s.html'%f['slug'] for f in D.ALL]
    cols=''.join('<div><h6>%s</h6>%s</div>' % (g, ''.join('<a href="factory-%s.html">%s</a>' % (f['slug'], esc(f['n'])) for f in fs)) for g,fs in D.GROUPS)
    fac='<div class="dd mf%s"><button class="ddb" aria-expanded="false">Factories%s</button><div class="ddm mega"><div class="mcols">%s</div><a class="ddall" href="factories.html">All 18 factories on one map %s</a></div></div>' % (' on' if active in fac_pages else '', CHEV, cols, ar())
    role_pages=['role-%s.html'%r['key'] for r in D.ROLES]
    roles='<div class="dd%s"><button class="ddb" aria-expanded="false">Roles%s</button><div class="ddm list">%s</div></div>' % (' on' if active in role_pages else '', CHEV,
          ''.join('<a href="role-%s.html"><b>%s</b><span>%s</span></a>' % (r['key'], r['name'], esc(r['lede'].split(',')[0].split('.')[0])) for r in D.ROLES))
    out=a('platform.html','Platform')+fac+roles+a('wyn.html','Wyn')+a('governance.html','Governance')+a('roadmap.html','Roadmap')
    if site=='internal':
        ip=[p for p,_,_ in INTERNAL_PAGES]
        out+='<div class="dd kt%s"><button class="ddb" aria-expanded="false">KaarTech%s</button><div class="ddm list right">%s</div></div>' % (' on' if active in ip else '', CHEV,
              ''.join('<a href="%s"><b>%s</b><span>%s</span></a>' % (p,t,d) for p,t,d in INTERNAL_PAGES))
    return out

def releases_html():
    out=[]
    for qi,r in enumerate(D.RELEASES):
        chips=''.join('<a href="factory-%s.html"><i class="cl l%d" style="opacity:1;transform:none">L%d</i>%s</a>' % (s, D.BY[s]['lv'][qi], D.BY[s]['lv'][qi], esc(D.BY[s]['n'])) for s in r['fac'])
        out.append('<div class="rc rv"><div class="rq"><span>%s</span><b>%s</b></div><h3>%s</h3><div class="rl">Ships</div><ul>%s</ul><div class="rl">Factories that move</div><div class="rf">%s</div><div class="rm"><i></i>%s</div></div>' % (
            r['q'], r['r'], esc(r['name']), ''.join('<li>%s</li>'%esc(x) for x in r['ships']), chips, esc(r['ms'])))
    return '<div class="rel">%s</div>' % ''.join(out)

def page(site, fname, title, body, active):
    conf = '<div class="conf">KaarTech confidential · internal investment case · not for external distribution</div>' if site=='internal' else ''
    tag = '<span class="tag2">2.0</span>'
    fcols=''.join('<a href="factory-%s.html">%s</a>' % (s, esc(D.BY[s]['n'])) for s in ['s4-conversion','s4-readiness','ai-readiness','pmo-governance','ams'])
    rcols=''.join('<a href="role-%s.html">%s</a>' % (r['key'], r['name']) for r in D.ROLES)
    extra = ''.join('<a href="%s">%s</a>' % (p,t) for p,t,_ in INTERNAL_PAGES[:5]) if site=='internal' else ''
    foot=f"""<footer class="foot"><div class="wrap">
<div><a class="brand" href="index.html">{LOGO}</a><p style="margin-top:16px;max-width:300px;color:#9AA0A9">SAP transformation, engineered. People lead. Wyn coordinates. Agents execute. KTern remembers.</p></div>
<div><h5>Platform</h5><a href="platform.html">Platform</a><a href="wyn.html">Wyn</a><a href="governance.html">Governance</a><a href="roadmap.html">Roadmap</a></div>
<div><h5>Factories</h5><a href="factories.html">All factories</a>{fcols}</div>
<div><h5>{'KaarTech' if site=='internal' else 'Roles'}</h5>{extra if site=='internal' else rcols}</div>
<div class="fine"><span>© <span data-year></span> KTern.AI · KaarTech{' · Confidential' if site=='internal' else ''}</span><span>Capabilities shown include items on the KTern 2.0 roadmap. Product views and Wyn answers are illustrative and use sample data.</span></div>
</div></footer>"""
    if '{{RELEASES}}' in body: body=body.replace('{{RELEASES}}', releases_html())
    body = re.sub(r'<!--int:(.*?):int-->', (lambda m: m.group(1)) if site=='internal' else '', body, flags=re.S)
    body = body.replace('{{AR}}', ar()).replace('{{HERO_SVG}}', hero_svg())
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="KTern 2.0 — the agentic delivery platform for SAP transformation.">
{FONTS}<link rel="stylesheet" href="assets/site.css"><link rel="icon" href="assets/wyn.png"></head><body>
{conf}<header class="nav"><div class="wrap"><a class="brand" href="index.html">{LOGO}{tag}</a><nav class="links">{nav_html(site, active)}</nav><button class="burger" aria-label="Menu"><span></span></button></div></header>
<main>{body}</main>
{foot}
<script src="assets/site.js"></script>
</body></html>"""

# ---------- generated pages ----------
LV=['','Assist','Co-pilot','Supervised','Autonomous']
def stage_strip(f):
    out=[]
    for i,(n,name) in enumerate(D.STAGES):
        v=f['p'][i]
        cls=['n','s','c'][v]
        chip='<span class="sm-a">%s</span>' % ('Agent-led' if v==2 else 'Agent-assisted') if v else ''
        lis=''.join('<li>%s</li>' % esc(x) for x in f['b'][i]) if v else '<li>Not in this programme</li>'
        out.append('<div class="sm-st %s"><div class="sm-bar"><i></i></div><div class="sm-hd"><span class="sm-n">%s</span><h4>%s</h4></div>%s<ul>%s</ul></div>' % (cls,n,esc(name),chip,lis))
    out.append('<div class="sm-st sm-gov c"><div class="sm-bar"><i></i></div><div class="sm-hd"><h4>Governance</h4></div><span class="sm-a">People decide</span><ul>%s</ul></div>' % ''.join('<li>%s</li>'%esc(x) for x in f['g']))
    return '<div class="fstrip rv">%s</div>' % ''.join(out)

def dots(f):
    return '<span class="fdots">%s<i class="dg"></i></span>' % ''.join('<i class="d%d"></i>'%v for v in f['p'])

def factory_page(f):
    led=sum(1 for v in f['p'] if v==2); asst=sum(1 for v in f['p'] if v==1)
    path=('Agent-led in %d stage%s' % (led,'' if led==1 else 's') if led else '')+(' · ' if led and asst else '')+('agent-assisted in %d' % asst if asst else '')
    roles=''.join('<a class="card rv" href="role-%s.html"><span class="ix">%s</span><h4>%s</h4><p>%s</p></a>' % (r, D.ROLE_BY[r]['long'].upper(), esc(D.ROLE_BY[r]['h1'].split(': ')[1][:1].upper()+D.ROLE_BY[r]['h1'].split(': ')[1][1:]), esc(D.ROLE_BY[r]['lede'])) for r in f['roles'][:3])
    sib=[x for x in D.ALL if x['grp']==f['grp'] and x['slug']!=f['slug']]
    rel=''.join('<a class="frel" href="factory-%s.html"><b>%s</b><span>%s</span></a>' % (x['slug'], esc(x['n']), esc(x['s'])) for x in sib)
    lvs=''.join('<div class="flv"><span>%s</span><i class="cl l%d" style="opacity:1;transform:none">%s</i></div>' % (q, v, ('L%d'%v) if v else '') for q,v in zip(D.QUARTERS, f['lv']))
    body=f"""<!-- title: {esc(f['n'])} — KTern 2.0 factory -->
<section class="phero grid-bg">
  <div class="wrap">
    <div class="eyebrow rv">Factory · {esc(f['grp'])}{(' · '+esc(f['tag'])) if f['tag'] else ''}</div>
    <h1 class="rv d1">{esc(f['n'])}</h1>
    <p class="lede rv d2">{esc(f['lede'])}</p>
    <div class="fmeta rv d3">{dots(f)}<span>{path}, governed throughout</span></div>
  </div>
</section>
<section class="sec tight">
  <div class="wrap">
    <div class="head rv"><div class="eyebrow">What it brings</div></div>
    <div class="cards c3" style="margin-top:22px">{''.join('<div class="card rv"><span class="ix">0%d</span><h4>%s</h4><p>%s</p></div>' % (i+1, esc(t), esc(d)) for i,(t,d) in enumerate(f['out']))}</div>
  </div>
</section>
<section class="sec tight alt">
  <div class="wrap">
    <div class="head rv"><div class="eyebrow">How it runs</div><h2>Stage by stage, with people deciding at every gate.</h2></div>
    {stage_strip(f)}
    <div class="sm-key" style="margin-top:20px"><span><i class="l2"></i><b>Agent-led</b> agents do the work, your people approve it</span><span><i class="l1"></i><b>Agent-assisted</b> your people lead, agents prepare and check</span></div>
  </div>
</section>
<section class="sec tight">
  <div class="wrap">
    <div class="fgrid">
      <div class="rv"><div class="eyebrow">What you get</div><ul class="fdl">{''.join('<li>%s</li>'%esc(x) for x in f['dl'])}</ul></div>
      <div class="rv d1"><div class="eyebrow">Ask Wyn</div>
        <div class="fwyn"><div class="q">{esc(f['q'])}</div><div class="a"><div class="who"><img src="assets/wyn.png" alt="">Wyn</div>{esc(f['a'])}</div><span class="fsam">Sample conversation</span></div></div>
      <div class="rv d2"><div class="eyebrow">Depth by quarter</div><div class="flvs">{lvs}</div><p class="fnote">Autonomy this factory reaches each quarter. <a class="lnk" href="roadmap.html">Roadmap {ar()}</a></p></div>
    </div>
  </div>
</section>
<section class="sec tight alt">
  <div class="wrap">
    <div class="head rv"><div class="eyebrow">Who it serves</div></div>
    <div class="cards c3" style="margin-top:22px">{roles}</div>
    <div class="eyebrow rv" style="margin-top:56px">Related factories · {esc(f['grp'])}</div>
    <div class="frels rv">{rel}</div>
  </div>
</section>
"""
    return body

def factories_index():
    groups=''
    for g,fs in D.GROUPS:
        cards=''.join('<a class="fcard rv" href="factory-%s.html"><div class="ft"><b>%s</b>%s</div><p>%s</p>%s</a>' % (f['slug'], esc(f['n']), ('<em>%s</em>'%esc(f['tag'])) if f['tag'] else '', esc(f['s']), dots(f)) for f in fs)
        groups+='<div class="fgrp"><div class="eyebrow rv">%s</div><div class="fcards">%s</div></div>' % (g, cards)
    return f"""<!-- title: Factories — KTern 2.0 -->
<section class="phero grid-bg">
  <div class="wrap">
    <div class="eyebrow rv">Factories</div>
    <h1 class="rv d1">Eighteen factories. <span class="grad">One system.</span></h1>
    <p class="lede rv d2">Each factory is a repeatable way to run one kind of SAP programme, drawing on the same agents, knowledge and governance.</p>
    <div class="sm-key rv d3"><span><i class="l2"></i><b>Agent-led</b> agents do the work, your people approve it</span><span><i class="l1"></i><b>Agent-assisted</b> your people lead, agents prepare and check</span><span><svg viewBox="0 0 16 16"><path d="M8 1.5l5.5 2v4c0 3.4-2.4 6-5.5 7-3.1-1-5.5-3.6-5.5-7v-4z"/></svg><b>Governed</b> on every programme</span></div>
    <div class="fhdr rv d3"><span></span>{''.join('<span>%s</span>'%esc(n) for _,n in D.STAGES)}<span>Gov.</span></div>
  </div>
</section>
<section class="sec tight"><div class="wrap">{groups}</div></section>
"""

def role_page(r):
    facs=''.join('<a class="card rv" href="factory-%s.html"><span class="ix">%s</span><h4>%s</h4><p>%s</p></a>' % (s, esc(D.BY[s]['grp']).upper(), esc(D.BY[s]['n']), esc(D.BY[s]['s'])) for s in r['fac'])
    others=''.join('<a href="role-%s.html" class="btn ghost">%s</a>' % (o['key'], o['name']) for o in D.ROLES if o['key']!=r['key'])
    return f"""<!-- title: {r['long']} — KTern 2.0 -->
<section class="phero grid-bg">
  <div class="wrap">
    <div class="eyebrow rv">Roles · {r['long']}</div>
    <h1 class="rv d1">{esc(r['h1'])}</h1>
    <p class="lede rv d2">{esc(r['lede'])}</p>
  </div>
</section>
<section class="sec tight">
  <div class="wrap">
    <div class="head rv"><div class="eyebrow">What changes for you</div></div>
    <div class="cards c4" style="margin-top:22px">{''.join('<div class="card rv"><span class="ix">0%d</span><h4>%s</h4><p>%s</p></div>' % (i+1, esc(t), esc(d)) for i,(t,d) in enumerate(r['cards']))}</div>
  </div>
</section>
<section class="sec tight alt">
  <div class="wrap">
    <div class="split" style="align-items:center">
      <div class="head rv"><div class="eyebrow">Wyn for the {r['name'] if r['name'].isupper() else r['name'].lower()}</div><h2>Ask in plain words. Get answers with evidence.</h2>
        <p>Wyn knows the programme, the systems and the playbook. It tells you what needs your attention and gets the right agents moving.</p>
        <div class="eyebrow" style="margin-top:34px">What you can track</div><div class="chips" style="margin-top:12px">{''.join('<span class="tag">%s</span>'%esc(t) for t in r['track'])}</div>
        <p style="margin-top:26px"><a class="lnk" href="wyn.html">Meet Wyn {ar()}</a></p></div>
      <div class="chat rv d1" data-chat="{r['chat']}"><div class="bar"><img src="assets/wyn.png" alt=""><b>Wyn</b><span class="who">for the {r['name'] if r['name'].isupper() else r['name'].lower()} · sample</span></div><div class="body"></div></div>
    </div>
  </div>
</section>
<section class="sec tight">
  <div class="wrap">
    <div class="head rv"><div class="eyebrow">Factories you will use most</div></div>
    <div class="cards c3" style="margin-top:22px">{facs}</div>
    <div class="eyebrow rv" style="margin-top:56px">Other roles</div>
    <div class="acts rv" style="margin-top:14px;flex-wrap:wrap">{others}</div>
  </div>
</section>
<script src="assets/chats.js"></script>
<script>document.addEventListener('DOMContentLoaded',()=>{{const c=document.querySelector('.chat[data-chat]');onIn(c,()=>playChat(c,c.dataset.chat))}});</script>
"""

def generated():
    pages={'factories.html':factories_index()}
    for f in D.ALL: pages['factory-%s.html'%f['slug']]=factory_page(f)
    for r in D.ROLES: pages['role-%s.html'%r['key']]=role_page(r)
    return pages

def write_usecases_js():
    data={'stages':D.STAGES,'start':3,'groups':[[g,[{k:f[k] for k in ('slug','n','s','p','b','g','tag') if f.get(k) is not None} for f in fs]] for g,fs in D.GROUPS]}
    logic=open(os.path.join(HERE,'usecases_logic.js'),encoding='utf-8').read()
    open(os.path.join(PUB_OUT,'assets','usecases.js'),'w',encoding='utf-8').write('/* generated from src/data.py */\nwindow.USECASES='+json.dumps(data,ensure_ascii=False)+';\n'+logic)
    rm={'cols':D.QUARTERS,'groups':[[g,[[f['n'],f['lv']] for f in fs]] for g,fs in D.GROUPS]}
    open(os.path.join(PUB_OUT,'assets','roadmap.js'),'w',encoding='utf-8').write('/* generated from src/data.py */\nwindow.ROADMAP='+json.dumps(rm,ensure_ascii=False)+';\n')

def write_plan_js(out):
    """Confidential: team plan data, written only into the confidential build."""
    sys.path.insert(0, os.path.dirname(INT_SRC))
    import plan_data as P
    promo=[]
    for qi in range(6):
        ups=[]
        for f in D.ALL:
            prev=f['lv'][qi-1] if qi else 0
            if f['lv'][qi]>prev: ups.append([f['slug'],f['n'],f['lv'][qi]])
        promo.append(ups)
    live=[sum(1 for f in D.ALL if f['lv'][qi]>=1) for qi in range(6)]
    sup=[sum(1 for f in D.ALL if f['lv'][qi]>=3) for qi in range(6)]
    data=dict(quarters=P.QUARTERS,tranches=P.TRANCHES,teams=P.TEAMS,value=P.VALUE,releases=D.RELEASES,promo=promo,live=live,sup=sup)
    open(os.path.join(out,'assets','plan.js'),'w',encoding='utf-8').write('/* KaarTech confidential */\nwindow.PLAN='+json.dumps(data,ensure_ascii=False)+';\n')

def render(site, out, fname, raw):
    m=re.match(r'<!--\s*title:(.*?)\s*-->\s*', raw)
    title=m.group(1).strip() if m else 'KTern'
    body=raw[m.end():] if m else raw
    open(os.path.join(out,fname),'w',encoding='utf-8').write(page(site,fname,title,body,fname))

def build(site, out):
    os.makedirs(os.path.join(out,'assets'), exist_ok=True)
    if site=='public':
        write_usecases_js()
        for f in os.listdir(out):
            if f.endswith('.html'): os.remove(os.path.join(out,f))
    else:
        if os.path.isdir(out):
            for f in os.listdir(out):
                if f.endswith('.html'): os.remove(os.path.join(out,f))
        for f in os.listdir(os.path.join(PUB_OUT,'assets')):
            shutil.copy(os.path.join(PUB_OUT,'assets',f), os.path.join(out,'assets',f))
        write_plan_js(out)
    n=0
    srcs=[PUB_SRC]+([INT_SRC] if site=='internal' else [])
    for src in srcs:
        for f in sorted(os.listdir(src)):
            if f.endswith('.html'):
                render(site,out,f,open(os.path.join(src,f),encoding='utf-8').read()); n+=1
    for f,raw in generated().items():
        render(site,out,f,raw); n+=1
    print(site, n, 'pages ->', os.path.abspath(out))

if __name__=='__main__':
    which = sys.argv[1] if len(sys.argv)>1 else 'all'
    if which in ('all','public'): build('public', PUB_OUT)
    if which in ('all','internal'): build('internal', INT_OUT)
