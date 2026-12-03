/* BRZ Exportações USA e105 · Dow Jones weekly estimates · week ending 26Nov2026.
   Dow Jones "U.S. Grain, Soybean Weekly Export Sales Estimates — Nov. 26",
   published 02Dec2026, screenshot supplied by user.
   Units: THOUSAND metric tons; combined net sales across all marketing years.
   The Nov19 and Nov12 columns in the source are PREVIOUS ACTUALS, not new Nov26 reports.
   Pending Nov26 official USDA/FAS results must not be inferred from these estimates.
*/
(()=>{
 'use strict';
 const E=window.E,H=E?.deep||{},week='2026-11-26';
 if(!E||E.meta.atual!=='2026-11-19')throw Error('e105 estimates-only patch requires e104 FAS 19Nov as latest actual');
 const estimates={
   __combined:true,
   trigo:{comb:[300,600]},
   milho:{comb:[500,1750]},
   soja:{comb:[500,1600]},
   farelo:{comb:[250,500]},
   oleo:{comb:[0,10]}
 };
 H.vendEst=H.vendEst||{};
 if(H.vendActual?.[week])throw Error('e105 patch intended for pending estimate only; actual already recorded');
 H.vendEst[week]=estimates;
 H.vendEstSources=H.vendEstSources||{};
 H.vendEstSources[week]={
   reported_week:week,published:'2026-12-02',
   expected_release:'2026-12-03',unit:'1000 t',kind:'comb',
   source:'Dow Jones — U.S. Grain, Soybean Weekly Export Sales Estimates — Nov. 26 (image 02Dec2026)',
   note:'All-MY combined expectations. Wheat 300–600; corn 500–1750; soybeans 500–1600; soymeal 250–500; soyoil 0–10. Actual Nov19 and Nov12 columns are historical comparisons. Nov26 USDA/FAS realized sales not yet received.'
 };
 H.pendingFas_2026_11_26={status:'estimates only',week,expected_release:'2026-12-03',
   actuals_loaded:false,
   previous_actuals_date:E.meta.atual,
   no_split_between_marketing_years:true};
 // E.meta.atual, E.meta.gerado, FAS Country Detail and historical arrays are intentionally unchanged.
})();
