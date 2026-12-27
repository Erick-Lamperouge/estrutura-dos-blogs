// Free, self-contained refereeing situations. No request, account or persistent score.
const law=slug=>'https://www.theifab.com/laws/latest/'+slug+'/';
export const rounds=[
  {
    source:'IFAB',url:law('the-corner-kick'),
    team:[[7,365,17],[9,335,139]],defence:[[341,107],[377,140],[322,76]],
    ball:[386,14],paths:['M382 24 Q328 66 393 117'],answer:1,
    pt:{
      title:'O gol que veio da bandeirinha',
      scene:'O 7 cobra o escanteio com tanto efeito que a bola faz a curva e entra no gol adversário. Ninguém encosta nela.',
      question:'Vale o gol ou a bola precisava de outro toque?',
      options:['Precisava de outro toque','Gol do 7!'],
      tip:'É o famoso gol olímpico. O escanteio pode entrar direto no gol adversário. Se a mesma bola viesse de um arremesso lateral, a decisão seria tiro de meta.'
    },
    en:{
      title:'Straight in from the corner',
      scene:'No. 7 bends a corner straight into the opponents’ net. Nobody gets a touch on the way in.',
      question:'Does the goal stand or did it need another touch?',
      options:['It needed another touch','Goal for No. 7!'],
      tip:'That’s an Olimpico. You can score directly against the other team from a corner. Change the restart to a throw-in and the decision becomes a goal kick.'
    }
  },
  {
    source:'IFAB',url:law('fouls-and-misconduct'),article:'goalkeeper-eight-seconds',
    team:[[1,39,90],[4,102,178],[6,129,57]],defence:[[121,106],[201,192]],
    ball:[57,90],paths:['M42 68 Q29 49 14 16'],answer:0,
    pt:{
      title:'Nove segundos nas mãos',
      scene:'Na própria área, o goleiro controla a bola com as mãos por nove segundos. Ninguém o atrapalha. O árbitro já terminou a contagem com a mão levantada.',
      question:'Como o adversário vai cobrar?',
      options:['Escanteio','Tiro livre indireto'],
      tip:'Passou de oito segundos, é escanteio do lado mais próximo de onde o goleiro estava quando foi punido. A mão do árbitro mostra só os últimos cinco segundos da contagem.'
    },
    en:{
      title:'Nine seconds in hand',
      scene:'The keeper controls the ball with both hands inside the penalty area for nine seconds. Nobody interferes. The referee has finished the visible countdown.',
      question:'How do the opponents restart?',
      options:['Corner kick','Indirect free kick'],
      tip:'More than eight seconds means a corner on the side nearest the keeper when penalised. The referee only signals the final five seconds with a raised hand.'
    }
  },
  {
    source:'IFAB',url:law('offside'),article:'offside-guide',
    team:[[5,76,168],[11,174,61]],defence:[[112,99],[141,214],[372,130]],
    ball:[94,165],line:200,paths:['M106 154 Q174 88 272 51'],answer:1,
    pt:{
      title:'A defesa subiu demais?',
      scene:'Quando o 5 toca na bola, o 11 ainda está inteiro no próprio campo. Só o goleiro está mais perto do gol adversário. O 11 cruza o meio e recebe o passe.',
      question:'O assistente levanta a bandeira?',
      options:['Sim, o 11 já passou pelos zagueiros','Não, ele saiu do próprio campo'],
      tip:'Olha a linha do meio no instante do passe. Quem ainda está no próprio campo não está em posição de impedimento, mesmo com os zagueiros já para trás.'
    },
    en:{
      title:'Caught by the high line?',
      scene:'When No. 5 plays the ball, No. 11 is still entirely inside their own half. Only the keeper is closer to the opponents’ goal. No. 11 crosses halfway to receive.',
      question:'Should the assistant flag?',
      options:['Yes, No. 11 is beyond the defenders','No, the run starts in their own half'],
      tip:'Check the halfway line at the moment of the pass. A player still in their own half cannot be in an offside position, even beyond the defenders.'
    }
  },
  {
    source:'IFAB',url:law('the-throw-in'),
    team:[[2,287,19],[9,354,163]],defence:[[347,132],[377,76],[375,149]],
    ball:[306,13],paths:['M314 22 Q326 78 394 122'],answer:0,
    pt:{
      title:'Um lateral lá dentro',
      scene:'O 2 cobra o lateral com as duas mãos. O goleiro sai, erra o tempo da bola e ela entra no gol adversário sem tocar em ninguém.',
      question:'Qual é a decisão?',
      options:['Tiro de meta','Gol do 2'],
      tip:'O lateral precisa de outro toque para virar gol. Aqui a bola entrou direto, então é tiro de meta. Se o goleiro tivesse desviado para dentro, o gol poderia valer.'
    },
    en:{
      title:'A throw all the way in',
      scene:'No. 2 takes a legal throw-in. The keeper comes out and misses it. The ball goes straight into the opponents’ net without touching anyone.',
      question:'What’s the call?',
      options:['Goal kick','Goal for No. 2'],
      tip:'A throw-in needs another touch for a goal to count. Here it goes straight in, so it’s a goal kick. A fingertip from the keeper could have changed the decision.'
    }
  },
  {
    source:'IFAB',url:law('the-start-and-restart-of-play'),
    team:[[10,180,121],[9,146,63],[8,134,190]],defence:[[256,71],[270,176],[350,84]],
    ball:[200,122],paths:['M212 122 Q292 96 394 122'],answer:1,
    pt:{
      title:'Do meio da rua',
      scene:'O árbitro apita o início do segundo tempo. O 10 vê o goleiro adiantado e manda a saída de bola direto para o fundo da rede adversária.',
      question:'Outro jogador precisava tocar na bola antes?',
      options:['Sim, era preciso dar um passe','Não, o gol vale'],
      tip:'Na saída de bola, dá para marcar direto no gol adversário. Por isso, enquanto todo mundo olha para o círculo central, vale espiar onde o goleiro está.'
    },
    en:{
      title:'From the centre spot',
      scene:'The referee whistles for the second half. No. 10 spots the keeper off the line and sends the kick-off straight into the opponents’ net.',
      question:'Did a teammate need to touch the ball first?',
      options:['Yes, it had to be a pass','No, the goal stands'],
      tip:'A kick-off can go straight into the opponents’ goal. While everyone watches the centre circle, sneak a glance at the keeper’s position.'
    }
  },
  {
    source:'IFAB',url:law('free-kicks'),
    team:[[8,249,88],[9,270,54]],defence:[[314,93],[314,117],[374,135]],
    ball:[268,88],paths:['M280 84 Q335 61 394 115'],answer:0,
    pt:{
      title:'O braço do árbitro',
      scene:'O árbitro assinala um tiro livre indireto e mantém o braço levantado. O 8 encobre a barreira e acerta o gol adversário sem nenhum desvio.',
      question:'É gol ou tiro de meta?',
      options:['Tiro de meta','Gol do 8'],
      tip:'O braço levantado avisa que a cobrança é indireta. A bola teria de tocar em outro jogador, de qualquer time, antes de entrar. A barreira por si só não muda a decisão.'
    },
    en:{
      title:'Watch the referee’s arm',
      scene:'The referee signals an indirect free kick and keeps an arm raised. No. 8 clears the wall and the ball sails untouched into the opponents’ net.',
      question:'A goal or a goal kick?',
      options:['Goal kick','Goal for No. 8'],
      tip:'The raised arm signals an indirect free kick. The ball must touch another player from either team before going in. Having a wall doesn’t change that.'
    }
  },
  {
    source:'IFAB',url:law('offside'),article:'offside-restarts',
    team:[[1,16,117],[9,318,66]],defence:[[172,118],[253,84],[369,126]],
    ball:[29,101],line:253,paths:['M41 94 Q182 23 298 62'],answer:0,
    pt:{
      title:'O chutão do goleiro',
      scene:'É tiro de meta. Mesmo adiantado, com só um adversário à frente, o 9 domina a bola que veio direto do pé do goleiro do seu time.',
      question:'Tem impedimento?',
      options:['Não, veio direto do tiro de meta','Sim, o 9 está à frente da defesa'],
      tip:'Receber diretamente de um tiro de meta é uma das exceções. Se o goleiro tivesse feito o mesmo lançamento durante uma jogada com bola rolando, seria preciso conferir a posição do 9.'
    },
    en:{
      title:'One long goal kick',
      scene:'No. 9 has only one opponent ahead and controls the ball straight from a teammate’s goal kick.',
      question:'Offside?',
      options:['No, it came directly from a goal kick','Yes, No. 9 is past the defence'],
      tip:'Receiving directly from a goal kick is an exception. If the keeper had made the same pass in open play, you’d need to check No. 9’s position.'
    }
  },
  {
    source:'IFAB',url:law('the-ball-in-and-out-of-play'),article:'ball-in-play',
    team:[[11,276,207],[9,327,149]],defence:[[330,187],[371,126]],
    ball:[296,205],paths:['M307 210 L389 232 366 188'],answer:1,
    pt:{
      title:'A bandeirinha deu assistência?',
      scene:'A bola bate no poste da bandeira de escanteio e volta para dentro do campo. Ela não chegou a cruzar nenhuma das duas linhas por inteiro.',
      question:'É preciso parar o jogo?',
      options:['Sim, a bola tocou na bandeirinha','Não, segue o jogo'],
      tip:'O poste da bandeira faz parte do campo. Se a bola volta sem sair por inteiro, a jogada continua. O 11 pode correr atrás da sobra!'
    },
    en:{
      title:'An assist from the flag?',
      scene:'The ball hits the corner flagpost and bounces back onto the pitch. It never completely crosses either boundary line.',
      question:'Does play stop?',
      options:['Yes, the ball hit the corner flag','No, play on'],
      tip:'A rebound off the corner flagpost stays in play if the ball never crosses the line completely. No. 11 can chase it down.'
    }
  }
];
