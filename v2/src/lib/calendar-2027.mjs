// A dated selection of key dates, independent of the results feed and its coverage.
export const checkedOn = '2026-12-26';
export const competitions = {
  pe: ['Pernambucano', 'Pernambuco state league', 'FPF-PE', 'https://fpf-pe.com.br/pt/noticias/view.php?q=12908'],
  junior: ['Copinha', 'Copinha', 'FPF-PE', 'https://www.fpf-pe.com.br/pt/noticias/view.php?q=12914'],
  cup: ['Copa do Brasil', 'Copa do Brasil', 'CBF', 'https://www.cbf.com.br/futebol-brasileiro/noticias/competicoes-copa-brasil-masculino/a/cbf-divulga-tabela-detalhada-da-primeira-fase-da-copa-do-brasil-2027'],
  super: ['Supercopa Rei', 'Supercopa Rei', 'CBF', 'https://www.cbf.com.br/futebol-brasileiro/noticias/supercopa/a/cbf-divulga-documentos-da-supercopa-rei-2027-flamengo-e-palmeiras-se-enfrentam-em-24-de-janeiro'],
  league: ['Brasileirão Série A', 'Brasileirão Série A', 'CBF', 'https://www.cbf.com.br/futebol-brasileiro/noticias/campeonato-brasileiro/campeonato-brasileiro-serie-a/cbf-divulga-tabela-do-campeonato-brasileiro-serie-a-2027'],
  ucl: ['Champions League', 'Champions League', 'UEFA', 'https://www.uefa.com/uefachampionsleague/news/02a6-20d57cfcd03e-407c22a7f465-1000--2026-27-champions-league-teams-dates-draws-format-final/'],
  wwc: ['Copa do Mundo Feminina', 'Women’s World Cup', 'FIFA', 'https://gpcustomersupportfwwc2027.tickets.fifa.com/hc/en-gb/articles/38858740996509-3-When-and-where-will-the-opening-match-and-the-final-match-of-the-FIFA-Women-s-World-Cup-Brazil-2027-be-held'],
  lib: ['Libertadores', 'Libertadores', 'CONMEBOL', 'https://gol.conmebol.com/libertadores/pt-br/noticias/conmebol-libertadores-2027-calendario-fases-1-e-2']
};

// Dates refer to the host city. A range covers a round, never an estimated kick-off.
function entry(key, date, pt, en, through = date) {
  return {key, start: '2027-'+date, end: '2027-'+through, pt, en};
}
const recifeSource='https://www.fifa.com/pt/tournaments/womens/womensworldcup/brazil-2027/host-cities/recife';
function recife(date,pt,en,group) {
  const game=entry('wwc',date,
    [pt,group?'Recife recebe a partida do grupo '+group+'.':'A partida 50 vale uma vaga nas quartas de final.'],
    [en,group?'Recife hosts this Group '+group+' fixture.':'The winners of match 50 in Recife advance to the quarter-finals.']);
  return {...game,url:recifeSource};
}

const international = [
  entry('ucl','01-19',
    ['Penúltima rodada da fase de liga', 'Restam dois jogos por clube. Vale olhar a distância para o oitavo lugar, que dá vaga direta nas oitavas.'],
    ['League phase, matchday seven', 'Two games left per club. Keep an eye on the gap to eighth place for a direct route into the last 16.'], '01-20'),
  entry('ucl','01-27',
    ['Última rodada da fase de liga', 'Do 9º ao 24º lugar, os clubes precisam disputar mais uma fase para chegar às oitavas.'],
    ['League phase finale', 'Teams finishing ninth to 24th must get through a play-off to reach the round of 16.']),
  entry('ucl','02-16',
    ['Mata-mata de acesso às oitavas', 'Dezesseis times começam a disputar as oito vagas que ainda estão em aberto.'],
    ['Knockout play-offs, first legs', 'Sixteen clubs begin the race for the last eight places in the round of 16.'], '02-17'),
  entry('ucl','02-23',
    ['Volta dos playoffs', 'Os oito vencedores se juntam aos oito primeiros da fase de liga.'],
    ['Knockout play-offs, second legs', 'The eight winners join the top eight from the league phase.'], '02-24'),
  entry('ucl','03-09',
    ['Oitavas de final, ida', 'Os oito melhores da fase de liga voltam a campo na Champions.'],
    ['Round of 16, first legs', 'The top eight from the league phase return to Champions League action.'], '03-10'),
  entry('ucl','03-16',
    ['Oitavas de final, volta', 'Quem passar fica a dois confrontos de ida e volta da final em Madri.'],
    ['Round of 16, second legs', 'The winners will be two ties away from the final in Madrid.'], '03-17'),
  entry('ucl','04-06',
    ['Quartas de final, ida', 'Quatro jogos abrem a disputa por uma vaga nas semifinais.'],
    ['Quarter-finals, first legs', 'Four matches open the race for the semi-finals.'], '04-07'),
  entry('ucl','04-13',
    ['Quartas de final, volta', 'Ao fim da rodada, ficam conhecidos os quatro semifinalistas.'],
    ['Quarter-finals, second legs', 'The four semi-finalists will be known after these return matches.'], '04-14'),
  entry('ucl','04-27',
    ['Semifinais, ida', 'Quem conseguir uma vantagem terá de defendê-la já na semana seguinte.'],
    ['Semi-finals, first legs', 'Any lead earned here will be put to the test the following week.'], '04-28'),
  entry('ucl','05-04',
    ['Semifinais, volta', 'Os dois vencedores vão a Madri para disputar a taça em junho.'],
    ['Semi-finals, second legs', 'The winners meet in Madrid in June.'], '05-05'),
  entry('ucl','06-05',
    ['Final da Champions em Madri', 'O Metropolitano recebe a decisão da temporada 2026/27, em jogo único.'],
    ['Champions League final in Madrid', 'The Metropolitano hosts the one-off decider for the 2026/27 season.']),
  entry('wwc','06-24',
    ['Brasil × Nova Zelândia', 'A seleção brasileira abre a Copa do Mundo Feminina no Maracanã, no Rio de Janeiro, às 16h.'],
    ['Brazil × New Zealand', 'The hosts open the Women’s World Cup at the Maracanã in Rio de Janeiro at 16:00.']),
  recife('06-27','Alemanha × Haiti ou Gana','Germany × Haiti or Ghana','E'),
  recife('06-29','Áustria ou El Salvador × Nova Zelândia','Austria or El Salvador × New Zealand','A'),
  recife('07-01','Venezuela ou África do Sul × China','Venezuela or South Africa × China PR','D'),
  recife('07-03','Argélia × México','Algeria × Mexico','G'),
  recife('07-05','Marrocos × Colômbia','Morocco × Colombia','B'),
  recife('07-07','Haiti ou Gana × Coreia do Sul','Haiti or Ghana × Korea Republic','E'),
  recife('07-10','Oitavas de final no Recife','Round of 16 in Recife'),
  entry('wwc','07-25',
    ['Final da Copa do Mundo Feminina', 'A taça será decidida no Maracanã, no Rio de Janeiro, às 16h.'],
    ['Women’s World Cup final', 'The finalists meet at the Maracanã in Rio de Janeiro at 16:00.'])
];

export const fixtures = [
  ...international,
  entry('pe','01-02',
    ['Sport × Decisão', 'A Ilha do Retiro abre o Turno Frevo às 16h30. Às 19h, o Íbis recebe o Maguary nos Aflitos.'],
    ['Sport × Decisão', 'The Turno Frevo kicks off at Ilha do Retiro at 16:30. Íbis host Maguary at Aflitos at 19:00.']),
  entry('junior','01-03',
    ['Náutico estreia contra o Ituano', 'A primeira partida do Timbu no grupo 12 começa às 15h, em Tietê (SP).'],
    ['Náutico open against Ituano', 'Náutico play their first Group 12 match at 15:00 in Tietê, São Paulo.']),
  entry('pe','01-03',
    ['Do Sertão aos Aflitos', 'O Petrolina recebe o Santa Cruz às 16h. Às 18h15, o Náutico enfrenta o Central no Recife. Retrô e Vitória fecham a rodada às 20h30, em Araçoiaba.'],
    ['From Petrolina to Recife', 'Petrolina host Santa Cruz at 16:00. Náutico take on Central at Aflitos at 18:15. Retrô and Vitória close the round at 20:30 in Araçoiaba.']),
  entry('junior','01-04',
    ['Sport e Retrô em São Paulo', 'O Sport enfrenta o São Bernardo às 11h. Às 19h, o Retrô estreia contra a Portuguesa.'],
    ['Sport and Retrô in São Paulo', 'Sport face São Bernardo at 11:00. Retrô begin their campaign against Portuguesa at 19:00.']),
  entry('junior','01-05',
    ['Santa Cruz estreia em Barueri', 'O primeiro adversário do Tricolor no grupo 25 é o Cascavel, às 18h45.'],
    ['Santa Cruz kick off in Barueri', 'Cascavel are up first for Santa Cruz in Group 25 at 18:45.']),
  entry('cup','01-05',
    ['Primeira fase em três dias', 'São cinco jogos na terça, onze na quarta e quatro na quinta. A tabela da CBF traz os horários de Brasília e onde assistir.'],
    ['First round over three days', 'Five matches on Tuesday, eleven on Wednesday and four on Thursday. The CBF lists kick-offs in Brasília time and broadcast details.'], '01-07'),
  entry('pe','01-10',
    ['Sport × Náutico', 'Clássico dos Clássicos na Ilha do Retiro, pela terceira rodada.'],
    ['Sport × Náutico', 'The Clássico dos Clássicos comes to Ilha do Retiro in round three.']),
  entry('pe','01-16',
    ['Santa Cruz × Sport', 'O Arruda recebe o Clássico das Multidões na quinta rodada.'],
    ['Santa Cruz × Sport', 'Arruda hosts the Clássico das Multidões in round five.']),
  entry('pe','01-23',
    ['Náutico × Santa Cruz', 'Clássico das Emoções nos Aflitos, pela sétima rodada.'],
    ['Náutico × Santa Cruz', 'The Clássico das Emoções takes place at Aflitos in round seven.']),
  entry('super','01-24',
    ['Flamengo × Palmeiras', 'O campeão brasileiro e o vencedor da Copa do Brasil decidem o título às 16h, na Arena Elo Mané Garrincha, em Brasília.'],
    ['Flamengo × Palmeiras', 'The league and cup champions meet at 16:00 at Arena Elo Mané Garrincha in Brasília.']),
  entry('league','01-27',
    ['Primeira rodada da Série A', 'Vila Nova × Flamengo e Palmeiras × Fortaleza estão entre os destaques. A tabela básica indica o período da rodada, sem definir o horário de cada jogo.'],
    ['Opening round of Série A', 'Highlights include Vila Nova × Flamengo and Palmeiras × Fortaleza. The initial schedule lists the round dates without individual kick-off times.'], '01-28'),
  entry('lib','02-02',
    ['Real Potosí × Melgar', 'A Libertadores começa na Bolívia, às 20h30. Quem avançar enfrenta o Athletico-PR.'],
    ['Real Potosí × Melgar', 'The tournament kicks off in Bolivia at 20:30. The winners of the tie will face Athletico-PR.']),
  entry('lib','02-09',
    ['Melgar × Real Potosí', 'A vaga para enfrentar o Athletico-PR se decide em Arequipa, no Peru, às 19h30.'],
    ['Melgar × Real Potosí', 'The return match in Arequipa, Peru, starts at 19:30 and decides who will play Athletico-PR.']),
  entry('lib','02-16',
    ['Santos e Athletico-PR jogam fora', 'O Santos encara o Everton no Sausalito, em Viña del Mar, às 21h30. O Athletico visita o classificado da primeira fase, com horário a confirmar.'],
    ['Away legs for Santos and Athletico-PR', 'Santos face Everton at Sausalito in Viña del Mar at 21:30. Athletico visit the first-round winners, with kick-off to be confirmed.']),
  entry('lib','02-23',
    ['Volta em Curitiba e Santos', 'O Athletico-PR joga às 19h na Arena da Baixada. Às 21h30, o Santos recebe o Everton na Vila Belmiro.'],
    ['Return legs in Curitiba and Santos', 'Athletico-PR play at Arena da Baixada at 19:00. Santos host Everton at Vila Belmiro at 21:30.'])
].sort((a,b)=>a.start.localeCompare(b.start));

// These ties take place in different countries; use the civil day at the venue.
const libertadoresZones={
  '2027-02-02':'America/La_Paz',
  '2027-02-09':'America/Lima',
  '2027-02-16':'America/Santiago'
};
function localZone(item){
  if(item.key==='ucl')return 'Europe/Madrid';
  if(item.key==='lib'&&libertadoresZones[item.start])return libertadoresZones[item.start];
  return 'America/Sao_Paulo';
}

export function calendar(locale) {
  const en = locale === 'en';
  const month = new Intl.DateTimeFormat(en?'en-GB':'pt-BR', {month:'short', timeZone:'UTC'});
  return fixtures.map(item=>{
    const [ptName,enName,source,url] = competitions[item.key];
    const [title,summary] = en?item.en:item.pt;
    return {
      key:item.key, start:item.start, end:item.end, title, summary, source, url:item.url??url, name:en?enName:ptName,
      zone:localZone(item),
      month:month.format(new Date(item.start+'T12:00:00Z')).replace('.',''),
      days:item.start.slice(-2)+(item.start===item.end?'':'–'+item.end.slice(-2))
    };
  });
}
