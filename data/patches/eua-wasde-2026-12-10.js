/* BRZ Exportações USA · e107 · WASDE-678 · release 10/12/2026
   Fonte: USDA/WAOB, arquivo oficial wasde1226.xls fornecido pelo usuário.
   SHA-256: 223119f4311488c116b6f5d0ee3e66d6909e397eab6248a0bbb2a931967dfa49.
   Safra 2026/27 · mil toneladas métricas. Tabelas domésticas pp. 11, 12, 15;
   reconciliadas com tabelas mundiais pp. 19, 23, 28, 29, 30 (Mi t).
   Soja: 1740 Mi bu × 27,2155 = 47.354,970 kt (mundo 47,36 Mi t).
   Milho: 3175 Mi bu × 25,4012 = 80.648,810 kt (mundo 80,65 Mi t).
   Trigo: 750 Mi bu × 27,2155 = 20.411,625 kt (mundo 20,41 Mi t).
   Farelo: 22700 mil short tons × 0,90718474 = 20.593,0936 kt (mundo 20,59).
   Óleo: 400 Mi lb × 0,45359225 = 181,4369 kt (mundo 0,18).
   FAS permanece 26/11, publicado 03/12; não insere vendas nem observações semanais fictícias. */
(()=>{
  'use strict';
  const E=window.E,D=E.deep,release='2026-12-10';
  const prevTargetsKt={soja:46810.66,milho:83188.93,trigo:20411.625,farelo:20593.0936,oleo:181.4369};
  const newTargetsKt={soja:47354.97,milho:80648.81,trigo:20411.625,farelo:20593.0936,oleo:181.4369};
  const worldMMT={soja:47.36,milho:80.65,trigo:20.41,farelo:20.59,oleo:0.18};
  if(E.meta.atual!=='2026-11-26'||E.meta.gerado!=='2026-12-03'||E.meta.wasde_atual!=='2026-11-10')
    throw Error('e107 requires e106 FAS and November WASDE');
  for(const [com,target] of Object.entries(newTargetsKt)){
    const d=E.dados[com],prev=d?.wasde?.at(-1);
    if(!prev||prev[0]!=='2026-11-10'||Math.abs(prev[1]-prevTargetsKt[com])>0.0001)
      throw Error('WASDE novembro divergente: '+com);
    // Official world tables report 2 decimals; allow rounding of conversion factors.
    if(Math.abs(target/1000-worldMMT[com])>0.006)throw Error('WASDE world reconciliation '+com);
    if(d.s.MUNDO.at(-1)[0]!==E.meta.atual)throw Error('e107 FAS week mismatch '+com);
  }
  for(const [com,target] of Object.entries(newTargetsKt)){
    E.dados[com].wasde.push([release,target]);
    D.nmy_wasde[com]=D.nmy_wasde[com]||{};
    D.nmy_wasde[com][2026]=target;
  }
  const world=E.dados.soja.s.MUNDO;
  D.cur26=Object.fromEntries(world.filter(r=>r[1]===2026&&r[2]>=1&&r[2]<=53)
    .map(r=>[String(r[2]),Math.round(1000*(r[3]+r[4])/newTargetsKt.soja)/10]));
  D.cur_by_my=Object.assign(D.cur_by_my||{},{'2026':D.cur26});
  E.meta.wasde_atual=release;
  D.wasde_release_2026_12_10={
    source:'USDA/WAOB — WASDE-678',published:release,
    source_file:'wasde1226.xls',file_sha256:'223119f4311488c116b6f5d0ee3e66d6909e397eab6248a0bbb2a931967dfa49',
    marketing_year:'2026/27',unit:'thousand metric tons',
    targets:newTargetsKt,previous_targets:prevTargetsKt,world_table_mmt:worldMMT,
    exports_original:{soja:'1740 million bu',milho:'3175 million bu',trigo:'750 million bu',farelo:'22700 thousand short tons',oleo:'400 million lb'},
    source_cells:{soja:'Page 15 E23',milho:'Page 12 E46',trigo:'Page 11 K25',farelo:'Page 15 E55',oleo:'Page 15 E41'},
    fas_latest_week:E.meta.atual,fas_latest_release:E.meta.gerado,
    note:'Apenas projeções WASDE; série FAS e consenso inalterados. Último commitment vs programa vigente atualizado; semanas anteriores mantêm WASDE contemporâneo.'
  };
})();
