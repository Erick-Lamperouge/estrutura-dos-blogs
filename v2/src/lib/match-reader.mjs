// Diagram coordinates use a 400 × 244 pitch. Attacks run left to right.
// For tactics the choices answer a specific objective, not a universal "best" action.
const laws='https://www.theifab.com/laws/latest/';
export const plays=[
  {
    article:'barcelona-positional-play',
    source:'FIFA', url:'https://www.fifatrainingcentre.com/en/practice/elite-sessions/in-possession/switching--play.php',
    team:[[8,160,70],[7,253,40],[11,271,197]], defence:[[234,56],[282,48],[259,105],[307,136],[378,122]],
    ball:[178,76], paths:['M188 88 Q240 124 258 177'], answer:1,
    pt:{
      title:'Onde sobrou espaço?',
      scene:'A bola vem no teu pé, camisa 8. Dois marcadores cercaram o 7 perto da lateral. Do outro lado, o 11 abriu os braços.',
      question:'Quem pode receber com mais espaço para avançar?',
      options:['O 7, perto da lateral','O 11, do outro lado'],
      tip:'Enquanto a bola vem, olha para o lado oposto. A defesa foi atrás do 7 e deixou o 11 livre. Se a bola chegar lá antes de a marcação voltar, ele pode dominar de frente para o gol.'
    },
    en:{
      title:'Where’s the space?',
      scene:'You’re No. 8. As the ball comes your way, two defenders close down No. 7 by the touchline. Across the pitch, No. 11 calls for it.',
      question:'Who has more room to take the ball forward?',
      options:['No. 7 by the touchline','No. 11 on the far side'],
      tip:'Look across the pitch as the ball travels to you. Two defenders have followed No. 7. Switch play before they recover and No. 11 can take a first touch towards goal.'
    }
  },
  {
    article:'barcelona-positional-play',
    source:'FIFA', url:'https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/third-player-combinations.php',
    team:[[8,141,140],[9,241,62],[11,293,151]], defence:[[223,145],[283,40],[331,117],[378,122]],
    ball:[160,141], paths:['M167 128 L222 77','M252 80 L281 132'],answer:0,
    pt:{
      title:'Dá pra chegar no 11?',
      scene:'A bola voltou para o 8. Um adversário fechou o caminho até o 11, mas o 9 se aproximou para ajudar.',
      question:'Por onde o 8 pode jogar pelo chão sem esbarrar no marcador?',
      options:['Tocar no 9 para ele servir o 11','Passar direto do 8 para o 11'],
      tip:'Repara no triângulo. O 9 recebe de lado e enxerga um caminho que o 8 não tinha. Na próxima pelada, dá dois passos para o lado de quem está marcado e oferece essa saída.'
    },
    en:{
      title:'Can you find No. 11?',
      scene:'You’re No. 8 again. A defender blocks the lane to No. 11. No. 9 has come short to help.',
      question:'Which route gets around the defender with passes along the ground?',
      options:['Play into No. 9, who finds No. 11','Pass straight from No. 8 to No. 11'],
      tip:'Look at the triangle. No. 9 has a passing angle that No. 8 can’t see. Next time a teammate is marked, move a few steps to the side and offer that extra angle.'
    }
  },
  {
    article:'offside-guide',source:'IFAB', url:laws+'offside/',
    team:[[10,189,151],[9,304,77]],defence:[[240,178],[304,138],[373,120]],
    ball:[208,148],paths:['M222 138 L329 92'],line:304,answer:0,
    pt:{
      title:'Congela a imagem!',
      scene:'No instante em que o 10 toca na bola para dar o passe, o 9 está na mesma linha do penúltimo adversário. Ele dispara e recebe lá na frente.',
      question:'Vale a jogada ou tem impedimento?',
      options:['Vale a jogada','Impedimento, porque recebeu na frente'],
      tip:'Volta ao instante do toque do 10. O 9 estava na mesma linha, então podia arrancar. É por isso que olhar só a hora em que ele recebeu pode enganar.'
    },
    en:{
      title:'Freeze the frame!',
      scene:'As No. 10 makes contact to pass, No. 9 is level with the second-last opponent. No. 9 sprints ahead to collect the ball.',
      question:'Play on or offside?',
      options:['Play on','Offside because No. 9 received it ahead'],
      tip:'Go back to the instant No. 10 played the ball. No. 9 was level and free to make the run. A freeze-frame at the moment of reception can fool you.'
    }
  },
  {
    article:'offside-restarts',source:'IFAB',url:laws+'offside/',
    team:[[2,228,16],[9,334,81]],defence:[[205,98],[283,83],[371,126]],
    ball:[247,15],paths:['M259 19 Q307 24 324 61'],line:283,answer:1,
    pt:{
      title:'E se vier do lateral?',
      scene:'O 9 está adiantado, só com o goleiro à frente. O 2 cobra um arremesso lateral e a bola chega direto no 9.',
      question:'O assistente deve marcar impedimento?',
      options:['Sim, o 9 passou da defesa','Não, ele recebeu direto do lateral'],
      tip:'O detalhe é a palavra “direto”. Vale receber assim de um lateral, de um tiro de meta ou de um escanteio. Se um colega desviar a bola no caminho, é preciso olhar a posição de novo no instante do desvio.'
    },
    en:{
      title:'Straight from a throw-in?',
      scene:'Only the goalkeeper is closer to goal than No. 9. No. 2 takes a throw-in and the ball goes straight to No. 9.',
      question:'Should the assistant referee flag for offside?',
      options:['Yes, No. 9 is beyond the defence','No, it came straight from a throw-in'],
      tip:'The key word is “straight”. This also applies to goal kicks and corners. If a teammate flicks it on, check the position again at the instant of that touch.'
    }
  },
  {
    article:'ball-in-play',source:'IFAB',url:laws+'the-ball-in-and-out-of-play/',
    closeUp:true,ball:[226,122],paths:[],answer:1,
    pt:{
      title:'Saiu por um fio?',
      scene:'Olha de cima. A maior parte da bola passou da lateral, mas uma pontinha dela ainda cobre a faixa branca.',
      question:'É hora de parar de jogar?',
      options:['Sim, já é lateral','Ainda dá jogo'],
      tip:'A bola inteira precisa passar da borda de fora da linha. Mesmo que o ponto que encosta no chão esteja fora, a curva da bola ainda pode estar sobre a faixa. Nesse lance, segue o jogo.'
    },
    en:{
      title:'Out by a whisker?',
      scene:'Look straight down. Most of the ball is beyond the touchline, but a small part still overlaps the white paint.',
      question:'Should play stop for a throw-in?',
      options:['Yes, it’s out','The ball is still in play'],
      tip:'The whole ball must cross the outer edge of the line. Even when the point touching the ground is outside the pitch, part of the ball can still overhang the line. Play on.'
    }
  },
  {
    source:'IFAB',url:laws+'the-penalty-kick/',
    team:[[9,312,122]],defence:[[375,145]],ball:[331,121],paths:['M340 119 L389 104 L344 151'],answer:0,
    pt:{
      title:'Na trave e de volta!',
      scene:'Pênalti durante a partida. O 9 chuta, a bola bate na trave e volta para ele. O goleiro não tocou nela, nem mais ninguém.',
      question:'O próprio 9 pode chutar o rebote agora?',
      options:['Tem que esperar outro jogador tocar','Pode chutar de novo'],
      tip:'A trave não conta como jogador. Se o 9 chutar de novo antes de outra pessoa tocar na bola, é tiro livre indireto para a defesa. Se o goleiro tivesse espalmado, o 9 poderia aproveitar a sobra.'
    },
    en:{
      title:'Back off the post!',
      scene:'A penalty during the match. No. 9 hits the post and the ball comes straight back. Neither the keeper nor anyone else has touched it.',
      question:'Can No. 9 shoot again right away?',
      options:['Another player must touch it first','Yes, the rebound is fair game'],
      tip:'The post doesn’t count as a player. A second kick now would give the defence an indirect free kick. Had the keeper parried the shot, No. 9 could have gone for the rebound.'
    }
  }
];
