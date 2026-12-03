/* BRZ Exportações USA e104 — FAS/CWR CountryCommoditySummary week ending 19Nov2026.
 Source: attached XLSX "CWRCountryCommoditySummary (5).xlsx",
 SHA256 c53104e326889597a329f14e9d1cbd42f8b26a52046bcfde439bcaef0ed03a81.
 Original workbook includes Nov12 and Nov19; Nov12 is already in e103.
 Published 27Nov2026 (Thanksgiving-adjusted FAS publication).
 Unit: 1000 t; source precision 0.001. Full commodity world totals validated
 against known + unknown totals, and all audited 11/19 destination rows.
 Only pre-existing monitored destination series are extended; history preserved.
 No Dow Jones expectations supplied for this period: leave 19Nov estimates absent.
 No Weekly Highlights supplied: UNKNOWN→China switched stays null (not zero).
*/
(()=>{
 'use strict';
 const E=window.E,D=E.deep, date='2026-11-19', release='2026-11-27';
 if(E.meta.atual!=='2026-11-12')throw Error('e104 expects FAS 12Nov as the prior published base');
 const U={"trigo":{"UNKNOWN":[0,474.759,0],"Mexico":[2059.087,872.774,5.731],"Philippines":[1308.841,615.5,21.9],"China":[0,0,0],"Korea Rep":[668.061,589.714,0],"Japan":[1019.519,477.963,0],"Nigeria":[202.622,0,0],"Indonesia":[423.038,143,0],"Taiwan":[435.878,154.75,0],"Thailand":[292.468,234,0],"Venezuela":[68.847,84.5,0],"Colombia":[227.072,56.05,0],"MUNDO":[8777.361,4371.556,65.631]},"milho":{"UNKNOWN":[0,3416.851,2.54],"Mexico":[5504.289,7399.939,1011.671],"Japan":[2343.203,2148.741,24],"China":[0,0,0],"Korea Rep":[1386.001,854.229,0],"Colombia":[1807.173,1137.21,0],"Spain":[391.916,161.5,0],"Canada":[106.977,181.054,0],"Taiwan":[117.563,171.396,0],"Vietnam":[20.365,34.203,0],"Guatemala":[146.797,158.548,0],"Venezuela":[0,80,0],"MUNDO":[14131.326,17057.273,1038.211]},"soja":{"UNKNOWN":[0,4956.15,10],"China":[10291.99,7005,0],"Mexico":[1268.188,1498.081,0],"Egypt":[797.75,274,0],"Japan":[565.193,322.134,4.38],"Indonesia":[361.429,290.971,0],"Germany":[115.953,0,0],"Spain":[508.716,380.407,0],"Netherlands":[258.008,0,0],"Taiwan":[226.855,218.862,0],"Bangladesh":[401.029,55,0],"Pakistan":[175.987,60,0],"MUNDO":[17204.979,16440.389,14.38]},"farelo":{"UNKNOWN":[0,415.81,0],"China":[0,2.166,0],"Philippines":[409.108,706.921,0],"Mexico":[380.842,731.646,2.223],"Colombia":[233.626,318.122,0],"Canada":[75.762,439.418,1.403],"Vietnam":[167.131,317.777,0.5],"Ecuador":[65.806,118,0],"Venezuela":[78.278,184,0],"Guatemala":[67.109,166.323,0],"Dominican Rep":[61.421,153.05,0],"MUNDO":[2357.736,5195.95,4.126]},"oleo":{"UNKNOWN":[0,0,0],"Mexico":[2.242,1.017,0],"Colombia":[0,0.352,0],"Venezuela":[0,0,0],"Korea Rep":[0,0,0],"Dominican Rep":[0.021,0,0],"Guatemala":[0.038,0,0],"Canada":[10.821,25.97,0],"MUNDO":[13.422,27.373,0]}};
 const O={"trigo":{"cy":564.683,"nc":0,"exports":357.285,"accum":8777.361,"out":4371.556,"comm":13148.917,"nmy":65.631},"milho":{"cy":1927.879,"nc":0,"exports":1193.36,"accum":14131.326,"out":17057.273,"comm":31188.599,"nmy":1038.211},"soja":{"cy":755.816,"nc":2.18,"exports":1463.042,"accum":17204.979,"out":16440.389,"comm":33645.368,"nmy":14.38},"farelo":{"cy":543.547,"nc":3.068,"exports":363.594,"accum":2357.736,"out":5195.95,"comm":7553.686,"nmy":4.126},"oleo":{"cy":0.258,"nc":0,"exports":1.651,"accum":13.422,"out":27.373,"comm":40.795,"nmy":0}};
 const W={"trigo":25,"milho":12,"soja":12,"farelo":8,"oleo":8};
 const put=(rows,row)=>{const i=rows.findIndex(x=>Array.isArray(x)&&x[0]===row[0]);if(i>=0)rows[i]=row;else rows.push(row);rows.sort((a,b)=>String(a[0]).localeCompare(String(b[0])));};
 for(const [com,countries] of Object.entries(U)){
  const base=E.dados[com],prev=base?.s?.MUNDO?.at(-1),totals=O[com],world=countries.MUNDO;
  if(!prev||prev[0]!=='2026-11-12')throw Error('e104 history guard failure: '+com);
  if(Math.abs(world[0]+world[1]-totals.comm)>0.000001)throw Error('e104 CWR total mismatch: '+com);
  for(const [country,values] of Object.entries(countries)){
   if(!base.s[country]){base.s[country]=[];if(!base.paises.includes(country))base.paises.push(country);}
   put(base.s[country],[date,2026,W[com],...values]);
  }
 }
 E.meta.atual=date;E.meta.gerado=release;
 D.vendActual=D.vendActual||{};
 D.vendActual[date]=Object.fromEntries(Object.entries(O).map(([com,v])=>[com,{cy:v.cy,nc:v.nc}]));
 D.official_2026_11_19=O;
 D.country_audit_2026_11_19={
  source:'USDA/FAS CWR CountryCommoditySummary XLSX; report ended 19Nov',
  file_sha256:'c53104e326889597a329f14e9d1cbd42f8b26a52046bcfde439bcaef0ed03a81',
  precision_kt:0.001,
  rows:{trigo:60,milho:49,soja:46,farelo:59,oleo:23},
  note:'Source country groups verified against MUNDO; destination points updated for existing monitored list. No additional countries created without explicit prior-series mapping.'
 };
 D.weeklyHighlights=D.weeklyHighlights||{};
 D.weeklyHighlights[date]={
   source:'USDA/FAS Country Commodity Summary XLSX (not Weekly Highlights narrative)',
   reported_period:'2026-11-13/2026-11-19',published:release,unit:'thousand metric tons',
   noWeeklyHighlightsPdf:true,
   soja:{net:755.816,next_my_net:2.18,weekly_exports:1463.042,
     china_net:79.08,china_exports:764.08,
     net_destinations:{Mexico:280.841,Egypt:108,Algeria:98.101,China:79.08,Japan:74.154}},
   milho:{net:1927.879,next_my_net:0,weekly_exports:1193.36,
     net_destinations:{Mexico:618.778,Colombia:304.364,Unknown:272.918,Japan:251.29,South_Korea:137.623}},
   trigo:{net:564.683,next_my_net:0,weekly_exports:357.285,
     net_destinations:{Unknown:183,Mexico:177.024,Japan:79.36,Thailand:55,Brazil:30}},
   farelo:{net:543.547,next_my_net:3.068,weekly_exports:363.594,
     net_destinations:{Spain:100,Mexico:71.153,Poland:50,Italy:50,Colombia:35.692}},
   oleo:{net:0.258,next_my_net:0,weekly_exports:1.651,
     net_destinations:{Mexico:0.46,Colombia:0.352,Canada:-0.592}},
   note:'Destination net sales from Country Commodity Summary only; no switched estimates inferred.'
 };
 // Switched UNKNOWN→China is a reclassification, NOT calculable from net sales.
 put(D.nar,[date,79.08,764.08,null,0]);
 D.switched_status_2026_11_19='CWR received. Switched UNKNOWN→China cannot be extracted without USDA Weekly Highlights; null, not zero.';
 D.perc_vals={wexp:1463.042,net:755.816,outst:16440.389,nmy:14.38,wk:12};
 D.perc_reference=Object.assign(D.perc_reference||{}, {week:date,history:'MY 2022–2025; same MY week',method:'empirical midrank',n_max:4});
 const target=E.dados.soja.wasde.at(-1)[1];
 D.cur26=Object.fromEntries(E.dados.soja.s.MUNDO.filter(r=>r[1]===2026&&r[2]>=1&&r[2]<=53).map(r=>[String(r[2]),Math.round(1000*(r[3]+r[4])/target)/10]));
 D.cur_by_my=Object.assign(D.cur_by_my||{},{'2026':D.cur26});
 // Intentional: D.vendEst[date] is absent. A prior week's consensus is not copied forward.
})();
