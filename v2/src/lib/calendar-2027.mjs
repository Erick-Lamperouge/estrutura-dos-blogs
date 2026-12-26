// A dated selection of key dates, independent of the results feed and its coverage.
export const checkedOn = '2026-12-26';
export const competitions = {
  pe: ['Pernambucano', 'Pernambuco state league', 'FPF-PE', 'https://fpf-pe.com.br/pt/noticias/view.php?q=12908'],
  junior: ['Copinha', 'Copinha', 'FPF-PE', 'https://www.fpf-pe.com.br/pt/noticias/view.php?q=12914'],
  cup: ['Copa do Brasil', 'Copa do Brasil', 'CBF', 'https://www.cbf.com.br/futebol-brasileiro/noticias/competicoes-copa-brasil-masculino/a/cbf-divulga-tabela-detalhada-da-primeira-fase-da-copa-do-brasil-2027'],
  super: ['Supercopa Rei', 'Supercopa Rei', 'CBF', 'https://www.cbf.com.br/futebol-brasileiro/noticias/supercopa/a/cbf-divulga-documentos-da-supercopa-rei-2027-flamengo-e-palmeiras-se-enfrentam-em-24-de-janeiro'],
  league: ['Brasileirão Série A', 'Brasileirão Série A', 'CBF', 'https://www.cbf.com.br/futebol-brasileiro/noticias/campeonato-brasileiro/campeonato-brasileiro-serie-a/cbf-divulga-tabela-do-campeonato-brasileiro-serie-a-2027'],
  lib: ['Libertadores', 'Libertadores', 'CONMEBOL', 'https://gol.conmebol.com/libertadores/pt-br/noticias/conmebol-libertadores-2027-calendario-fases-1-e-2']
};

// Dates refer to the host city. A range covers a round, never an estimated kick-off.
function entry(key, date, pt, en, through = date) {
  return {key, start: '2027-'+date, end: '2027-'+through, pt, en};
}
export const fixtures = [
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
];

export function calendar(locale) {
  const en = locale === 'en';
  const month = new Intl.DateTimeFormat(en?'en-GB':'pt-BR', {month:'short', timeZone:'UTC'});
  return fixtures.map(item=>{
    const [ptName,enName,source,url] = competitions[item.key];
    const [title,summary] = en?item.en:item.pt;
    return {
      key:item.key, start:item.start, end:item.end, title, summary, source, url, name:en?enName:ptName,
      month:month.format(new Date(item.start+'T12:00:00Z')).replace('.',''),
      days:item.start.slice(-2)+(item.start===item.end?'':'–'+item.end.slice(-2))
    };
  });
}
