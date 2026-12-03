/* e106 — USDA/FAS CWR week ending 26Nov2026, published 03Dec2026.
Source: CWRCountryCommoditySummary (6).xlsx; SHA256 172cf360eda6a7f85bcea89b582f31f5f3d81b532c757a8484f3ba893988352e.
237 destination rows, 7 metrics reconciled against total known + unknown for five commodities.
Unit: thousand metric tons, precision 0.001. Existing monitored destinations updated.
Prior 19Nov total unchanged; no Weekly Highlights: switched remains null. */
(()=>{
'use strict';
const E=window.E,D=E.deep,date='2026-11-26',release='2026-12-03';
if(E.meta.atual!=='2026-11-19'||!D.vendEst?.[date]?.__combined)throw Error('e106 requires e105 actuals and estimates');
const U={"trigo":{"UNKNOWN":[0,944.759,0],"Mexico":[2109.224,964.046,31.389],"Philippines":[1308.841,615.5,21.9],"China":[0,0,0],"Korea Rep":[723.162,639.86,0],"Japan":[1019.519,477.963,0],"Nigeria":[202.622,0,0],"Indonesia":[423.038,143,0],"Taiwan":[447.454,143.15,0],"Thailand":[293.756,232.712,0],"Venezuela":[68.847,84.5,0],"Colombia":[227.072,56.1,0],"MUNDO":[8922.883,5062.195,91.289]},"milho":{"UNKNOWN":[0,3320.137,2.54],"Mexico":[6098.099,7535.974,1011.671],"Japan":[2497.976,2362.741,24],"China":[0,0,0],"Korea Rep":[1399.528,908.743,0],"Colombia":[1897.648,1213.854,0],"Spain":[391.916,117.856,0],"Canada":[119.146,168.884,0],"Taiwan":[129.057,159.811,0],"Vietnam":[22.298,32.27,0],"Guatemala":[168.995,148.794,0],"Venezuela":[0,80,0],"MUNDO":[15104.398,17409.254,1038.211]},"soja":{"UNKNOWN":[0,4685.5,10],"China":[10800.837,7512,0],"Mexico":[1326.335,1484.491,0],"Egypt":[971.82,221,0],"Japan":[632.298,334.735,17.372],"Indonesia":[402.314,278.021,0],"Germany":[115.953,0,0],"Spain":[686.78,254.407,0],"Netherlands":[258.008,132,0],"Taiwan":[247.169,209.074,0],"Bangladesh":[401.029,55,0],"Pakistan":[232.978,60,0],"MUNDO":[18516.232,16556.21,27.372]},"farelo":{"UNKNOWN":[0,420.81,0],"China":[0,3.436,0],"Philippines":[508.264,662.064,0],"Mexico":[435.313,776.677,2.223],"Colombia":[255.002,323.422,0],"Canada":[83.139,439.684,1.424],"Vietnam":[178.593,325.312,0.5],"Ecuador":[88.306,94.6,0],"Venezuela":[106.505,179,0],"Guatemala":[68.109,161.232,0],"Dominican Rep":[61.421,189,0],"MUNDO":[2738.645,5132.75,4.147]},"oleo":{"UNKNOWN":[0,0,0],"Mexico":[2.697,1.017,0],"Colombia":[0.257,0.095,0],"Venezuela":[0,0,0],"Korea Rep":[0,0,0],"Dominican Rep":[0.021,0,0],"Guatemala":[0.038,0,0],"Canada":[11.86,25.918,0],"MUNDO":[15.173,27.064,0]}},O={"trigo":{"cy":836.161,"nc":25.658,"exports":145.522,"accum":8922.883,"out":5062.195,"comm":13985.078,"nmy":91.289},"milho":{"cy":1325.053,"nc":0,"exports":973.072,"accum":15104.398,"out":17409.254,"comm":32513.652,"nmy":1038.211},"soja":{"cy":1427.074,"nc":12.992,"exports":1311.253,"accum":18516.232,"out":16556.21,"comm":35072.442,"nmy":27.372},"farelo":{"cy":317.709,"nc":0.021,"exports":380.909,"accum":2738.645,"out":5132.75,"comm":7871.395,"nmy":4.147},"oleo":{"cy":1.442,"nc":0,"exports":1.751,"accum":15.173,"out":27.064,"comm":42.237,"nmy":0}},W={"trigo":26,"milho":13,"soja":13,"farelo":9,"oleo":9};
const put=(rows,row)=>{const i=rows.findIndex(x=>Array.isArray(x)&&x[0]===row[0]);if(i>=0)rows[i]=row;else rows.push(row);rows.sort((a,b)=>String(a[0]).localeCompare(String(b[0])));};
for(const [com,countries] of Object.entries(U)){
 const b=E.dados[com],v=O[com],m=countries.MUNDO;
 if(b.s.MUNDO.at(-1)[0]!=='2026-11-19'||Math.abs(m[0]+m[1]-v.comm)>0.000001)throw Error('e106 reconciliation '+com);
 for(const [country,vals] of Object.entries(countries)){
 if(!b.s[country]){b.s[country]=[];if(!b.paises.includes(country))b.paises.push(country);}
 put(b.s[country],[date,2026,W[com],...vals]);
 }
}
E.meta.atual=date;E.meta.gerado=release;
D.vendActual[date]=Object.fromEntries(Object.entries(O).map(([k,v])=>[k,{cy:v.cy,nc:v.nc}]));
D.official_2026_11_26=O;
D.country_audit_2026_11_26={source:'USDA/FAS CWR CountryCommoditySummary XLSX',file_sha256:'172cf360eda6a7f85bcea89b582f31f5f3d81b532c757a8484f3ba893988352e',precision_kt:0.001,rows:{trigo:60,milho:49,soja:46,farelo:59,oleo:23},note:'All 237 country rows reconcile exactly in seven metrics; existing monitored series extended. Optional Origin and Own Account excluded from World totals.'};
D.weeklyHighlights[date]={source:'USDA/FAS CWR XLSX',published:release,reported_period:'2026-11-20/2026-11-26',unit:'1000 t',noWeeklyHighlightsPdf:true,
soja:{net:1427.074,next_my_net:12.992,weekly_exports:1311.253,china_net:1015.847,china_exports:508.847,net_destinations:{China:1015.847,Netherlands:132,Egypt:121.07,Vietnam:81.6,Japan:79.706,Unknown:-270.65}},
milho:{net:1325.053,next_my_net:0,weekly_exports:973.072,net_destinations:{Mexico:729.845,Japan:368.773,Colombia:167.119,Netherlands:89.547,South_Korea:68.041,Unknown:-96.714}},
trigo:{net:836.161,next_my_net:25.658,weekly_exports:145.522,net_destinations:{Unknown:470,Mexico:141.409,South_Korea:105.247,Honduras:37.5,Egypt:35}},
farelo:{net:317.709,next_my_net:0.021,weekly_exports:380.909,net_destinations:{Mexico:99.502,Philippines:54.299,Dominican_Republic:35.95,Colombia:26.676,Venezuela:23.227}},
oleo:{net:1.442,next_my_net:0,weekly_exports:1.751,net_destinations:{Canada:0.987,Mexico:0.455}}};
put(D.nar,[date,1015.847,508.847,null,0]);
D.switched_status_2026_11_26='CWR does not identify switched UNKNOWN to China; null, not zero.';
D.perc_vals={wexp:1311.253,net:1427.074,outst:16556.21,nmy:27.372,wk:13};
D.perc_reference=Object.assign(D.perc_reference||{},{week:date,history:'MY 2022–2025; same MY week',method:'empirical midrank',n_max:4});
const goal=E.dados.soja.wasde.at(-1)[1];
D.cur26=Object.fromEntries(E.dados.soja.s.MUNDO.filter(r=>r[1]===2026&&r[2]>=1&&r[2]<=53).map(r=>[String(r[2]),Math.round(1000*(r[3]+r[4])/goal)/10]));
D.cur_by_my=Object.assign(D.cur_by_my||{},{'2026':D.cur26});
D.expectations_vs_actual_2026_11_26=Object.fromEntries(Object.entries(O).map(([com,v])=>{const range=D.vendEst[date][com].comb,total=Math.round((v.cy+v.nc)*1000)/1000;return [com,{estimate_comb:range,actual_comb:total,within:total>=range[0]&&total<=range[1]}];}));
D.pendingFas_2026_11_26={...D.pendingFas_2026_11_26,status:'actuals received',actuals_loaded:true,release};
D.vendEstSources[date]={...D.vendEstSources[date],release,note:'All-MY combined Dow Jones estimates, preserved from pre-release screenshot; actuals loaded from CWR on 03Dec.'};
})();
