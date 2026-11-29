/* KTern 2.0 depth-first roadmap: autonomy level per work package per quarter (0 = not started) */
window.ROADMAP={
 cols:["Q1 '27","Q2 '27","Q3 '27","Q4 '27","Q1 '28","Q2 '28"],
 groups:[
  ['Governance',[
    ['Status and leadership reporting',[2,3,3,3,4,4]],
    ['RAID and risk forecasting',[1,2,3,3,3,4]],
    ['Sign-offs and gate readiness',[1,2,3,3,3,3]]]],
  ['S/4HANA conversion',[
    ['Readiness and simplification',[1,2,3,3,3,4]],
    ['Custom code remediation',[1,2,2,3,3,3]],
    ['Data checks and reconciliation',[0,1,2,3,3,3]],
    ['Regression testing',[0,1,2,3,3,4]],
    ['Cutover runbook and rehearsal',[0,0,1,2,3,3]]]],
  ['Implementation',[
    ['Fit-to-standard and design documents',[0,1,1,2,3,3]],
    ['Configuration',[0,0,1,1,2,3]],
    ['WRICEF build',[0,0,1,2,2,3]],
    ['Test design and execution',[0,0,1,2,3,3]]]],
  ['Change and adoption',[
    ['Training content',[0,1,2,2,3,3]],
    ['Stakeholder engagement and OCM',[0,0,1,1,2,2]]]],
  ['Run (AMS)',[
    ['Incident triage',[0,0,1,2,3,3]],
    ['Resolution and root cause',[0,0,0,1,2,3]]]]
 ],
 marks:[
  ["Q1 '27",'Platform foundation live. Wyn for PMs and consultants. Customer zero on three KaarTech programmes.'],
  ["Q2 '27",'Governance pack supervised. First partner pilot.'],
  ["Q3 '27",'Wyn for all five roles. Conversion co-pilot on live projects.'],
  ["Q4 '27",'First supervised, agent-led conversion. Conversion offer launched with partners.'],
  ["Q1 '28",'Implementation factory in co-pilot. First fully autonomous work package.'],
  ["Q2 '28",'Run factory supervised. Implementation design and testing supervised.']
 ]
};
window.ROADMAP_MINI={cols:window.ROADMAP.cols,groups:[
  ['Governance',[window.ROADMAP.groups[0][1][0]]],
  ['S/4HANA conversion',[window.ROADMAP.groups[1][1][0],window.ROADMAP.groups[1][1][1],window.ROADMAP.groups[1][1][3]]],
  ['Implementation',[window.ROADMAP.groups[2][1][0],window.ROADMAP.groups[2][1][2]]],
  ['Run (AMS)',[window.ROADMAP.groups[4][1][0]]]]};
