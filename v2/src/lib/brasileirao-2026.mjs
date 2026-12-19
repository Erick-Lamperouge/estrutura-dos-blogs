// Season facts checked on 2026-12-19 against the CBF's final table. No fixture
// data is inferred or merged into the separate OpenFootball match archive.
export const finalSource='https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-a/2026';
export const seasonEnd='2026-12-02';
// Official finishing order, wins, draws and goal difference. Retain CBF order
// when even the goal difference is level (notably Mirassol and Grêmio).
const facts=[
  ['Flamengo', 24, 10, 43],
  ['Palmeiras', 21, 12, 35],
  ['Cruzeiro', 22, 6, 11],
  ['Fluminense', 18, 9, 13],
  ['Bahia', 16, 12, 6],
  ['Athletico-PR', 16, 10, 6],
  ['Santos', 15, 11, 5],
  ['Bragantino', 15, 8, 5],
  ['Vasco', 15, 8, 0],
  ['Atlético-MG', 14, 10, 1],
  ['São Paulo', 13, 10, 1],
  ['Corinthians', 12, 11, 3],
  ['Coritiba', 12, 11, -11],
  ['Vitória', 12, 8, -16],
  ['Mirassol', 11, 11, -8],
  ['Grêmio', 11, 11, -8],
  ['Botafogo', 11, 10, -16],
  ['Internacional', 10, 11, -8],
  ['Remo', 7, 11, -25],
  ['Chapecoense', 5, 10, -37],
];

export function finalTable2026(){
  const rows=facts.map(([name,w,d,gd],i)=>({name,rank:i+1,p:38,w,d,l:38-w-d,gd,pts:3*w+d}));
  const sum=field=>rows.reduce((n,r)=>n+r[field],0);
  if(rows.length!==20||new Set(rows.map(r=>r.name)).size!==20||
    sum('gd')!==0||sum('w')!==sum('l')||sum('d')%2||sum('p')!==760||
    rows.some((r,i)=>![r.w,r.d,r.l,r.gd].every(Number.isInteger)||Math.min(r.w,r.d,r.l)<0||
      (i>0 && r.pts>rows[i-1].pts))) throw Error('Invalid Série A 2026 final totals');
  return rows;
}

// Use this result only for the matching historical season after the final round.
export function withSeasonResult(c,asOf){
  if(c.id!=='brasileirao'||c.season!=='2026'||c.mode!=='archive'||asOf<seasonEnd) return c;
  return {...c,seasonResult:true,coverageThrough:seasonEnd,
    tables:[{group:'league',rows:finalTable2026()}],resultsSource:finalSource};
}
