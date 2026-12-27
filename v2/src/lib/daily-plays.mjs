// Each column of six uses the same coordinate system as the original guide.
// Keep the order of the options identical across languages so a reader can switch editions.
import {plays} from './match-reader.mjs';

const rules=slug=>({source:'IFAB',url:'https://www.theifab.com/laws/latest/'+slug+'/'});
const angles={article:'barcelona-positional-play',source:'FIFA',url:plays[1].url};
const width={article:'barcelona-positional-play',source:'FIFA',url:plays[0].url};
const copy=(title,scene,question,a,b,tip)=>({title,scene,question,options:[a,b],tip});

export const dailyPlays=[
  ...plays,
  {
    ...angles, team:[[4,95,131],[6,180,58],[8,263,131]],defence:[[175,132],[237,192],[305,96],[379,124]],
    ball:[114,130],paths:['M123 118L163 71','M195 70L247 116'],answer:0,
    pt:copy('Um toque pra sair da pressão','O zagueiro 4 levantou a cabeça. O 8 pede a bola pelo meio, mas tem um adversário bem na frente do passe.',
      'Qual caminho deixa livre o passe até o 8?','Pelo 6, na esquerda','Direto do 4, pelo meio',
      'Traça uma linha do 4 até o 8 e vê quem está no meio. O passe de lado dá ao 6 um caminho livre pra jogar pra frente.'),
    en:copy('One touch to beat the press','No. 4 looks up. No. 8 wants the ball through the middle, but an opponent is blocking the pass.',
      'Which route gives you a clear passing lane to No. 8?','Via No. 6 on the left','Straight down the middle from No. 4',
      'Draw a line from No. 4 to No. 8 and see who’s in the way. A sideways pass gives No. 6 a clear angle to play forward first time.')
  },
  {
    ...rules('the-penalty-kick'),team:[[9,311,123]],defence:[[376,114]],ball:[331,123],
    paths:['M342 123L364 115','M369 128L340 155'],answer:1,
    pt:copy('Espalmou!','Aos 30 do primeiro tempo, o 9 cobra o pênalti. O goleiro defende com a ponta dos dedos e a bola volta limpa pro batedor.',
      'O 9 pode completar pro gol?','Só depois de um colega tocar','Pode bater de primeira',
      'A defesa do goleiro já conta como toque de outro jogador. Se a bola tivesse voltado só da trave, o cobrador teria que esperar.'),
    en:copy('Fingertips!','Half an hour into the match, No. 9 takes a penalty. The keeper gets a fingertip to it and the ball drops straight back to the taker.',
      'Can No. 9 finish the rebound?','Only after a teammate touches it','Yes, straight away',
      'The keeper’s save counts as a touch by another player. If the ball had only hit the post, the taker would have to wait.')
  },
  {
    ...rules('offside'),article:'offside-guide',team:[[7,234,63],[9,325,148]],defence:[[263,87],[293,176],[375,113]],
    ball:[253,67],line:293,paths:['M264 72L361 110','M366 126L341 141'],answer:0,
    pt:copy('O rebote tem dono?','Quando o 7 chuta, o 9 já está à frente da bola e do penúltimo adversário. O goleiro espalma e o 9 aproveita a sobra.',
      'O gol do 9 vale?','Não, ele estava impedido','Sim, o goleiro tocou por último',
      'Uma defesa do goleiro preserva a referência do chute. Ao jogar a sobra, o 9 tira vantagem da posição em que estava quando o 7 bateu.'),
    en:copy('First to the rebound','As No. 7 shoots, No. 9 is beyond both the ball and the second-last opponent. The keeper parries and No. 9 taps in.',
      'Does the goal count?','No, offside','Yes, the keeper touched it last',
      'A save doesn’t reset offside. By playing the rebound, No. 9 gains an advantage from the position they were in when No. 7 shot.')
  },
  {
    ...width, team:[[6,115,170],[3,84,104],[2,201,39],[11,222,204]],defence:[[175,188],[202,163],[253,191],[284,111],[375,120]],
    ball:[132,159],paths:['M116 150L96 118','M101 96L183 48'],answer:1,
    pt:copy('Voltar pra avançar','Três adversários encostaram no lado do 11. O 6 pode recuar pro 3, que já está de frente pro jogo.',
      'Depois do recuo, qual passe tira a bola desse aperto?','Devolver ao 11 na mesma faixa','Virar pro 2 no outro lado',
      'O passe para trás comprou tempo. O 3 consegue ver o 2 sozinho, e a defesa precisa atravessar o campo pra chegar nele.'),
    en:copy('Back to go forward','Three opponents have shifted across to No. 11’s side. No. 6 can go back to No. 3, who is facing upfield.',
      'Which pass gets the ball away from the crowd?','Back to No. 11 on the same flank','Switch to No. 2 on the far side',
      'Going back buys time. No. 3 can see an unmarked No. 2, and the defence has a long way to travel to close down that side.')
  },
  {
    ...rules('the-throw-in'),team:[[2,124,18],[1,45,83]],defence:[[112,145],[169,86]],ball:[105,19],
    paths:['M98 29Q78 96 6 129'],answer:1,
    pt:copy('Cadê o goleiro?','O 2 cobra um lateral em direção ao próprio gol. O goleiro tinha saído, ninguém toca na bola e ela entra.',
      'Como o jogo recomeça?','Saída no meio, foi gol contra','Escanteio pro adversário',
      'Um lateral não pode virar gol direto. Como a bola entrou no gol de quem cobrou, o outro time ganha o escanteio.'),
    en:copy('Where’s the keeper?','No. 2 takes a throw-in towards their own goal. The keeper has come out. Nobody touches the ball and it goes in.',
      'How does play restart?','Kick-off after an own goal','Corner to the opponents',
      'A throw-in cannot produce a goal directly. Since it went into the thrower’s own net, the opponents get a corner.')
  },
  {
    ...rules('the-ball-in-and-out-of-play'),article:'ball-in-play',team:[[9,282,80]],defence:[[295,128],[368,148]],
    ball:[299,89],paths:['M310 91L388 104L330 119'],answer:0,
    pt:copy('Pode bater outra vez?','A bola está rolando. O 9 dribla, chuta de fora da área e acerta a trave. A bola volta aos pés dele sem sair de campo.',
      'O 9 pode chutar de novo?','Sim, a jogada continua','Precisa esperar outro toque',
      'O chute veio de uma jogada com a bola rolando. O 9 pode aproveitar a sobra, mesmo que ninguém mais tenha tocado nela.'),
    en:copy('Another go?','In open play, No. 9 beats a defender and shoots from outside the box. The ball hits the post and comes back to No. 9 without going out.',
      'Can No. 9 shoot again?','Yes, play continues','Someone else has to touch it first',
      'This shot came in open play. No. 9 can take the rebound even though nobody else touched the ball.')
  },
  {
    ...width, team:[[10,181,122],[7,254,51],[11,271,194],[2,165,40]],defence:[[223,58],[256,87],[306,43],[307,148],[374,123]],
    ball:[199,120],paths:['M211 133L255 178'],answer:1,
    pt:copy('Pra onde foi a defesa?','O 2 disparou pela esquerda e levou mais um marcador pra perto do 7. O 10 ainda está com a bola no meio.',
      'Qual ponta tem espaço pra receber sem um adversário no caminho?','O 7, no lado da corrida','O 11, longe da corrida',
      'Olha o efeito da arrancada do 2. Ele ajudou sem tocar na bola, porque puxou a marcação pra longe do 11.'),
    en:copy('Where did the defence go?','No. 2 races up the left and draws another defender towards No. 7. No. 10 still has the ball in the middle.',
      'Which winger has a clear lane to receive the pass?','No. 7 on the side of the run','No. 11 away from the run',
      'Watch what the run did. No. 2 helped without touching the ball by drawing the defence away from No. 11.')
  },
  {
    ...rules('the-goal-kick'),team:[[1,23,144]],defence:[[210,162],[288,117],[327,87]],ball:[30,124],
    paths:['M41 122Q213 27 393 125'],answer:0,
    pt:copy('De uma área à outra','Na cobrança de um tiro de meta, a bola pega o vento, encobre o goleiro lá na frente e entra no gol adversário sem desvio.',
      'Vale esse golaço?','Vale, pode comemorar','Não, é outro tiro de meta',
      'O tiro de meta pode entrar direto no gol adversário. O caminho é longo, mas a regra dispensa um segundo toque.'),
    en:copy('From one end to the other','A goal kick catches the wind, sails over the other keeper and goes straight into the opponents’ net.',
      'Does the goal stand?','Yes, celebrate','No, another goal kick',
      'A goal kick can score directly against the other team. It’s a long way to go, but no second touch is needed.')
  },
  {
    ...rules('offside'),article:'offside-restarts',team:[[2,187,17],[7,247,70],[9,319,109]],defence:[[229,98],[286,132],[378,121]],
    ball:[266,74],line:286,paths:['M204 25L230 59','M276 80L302 99'],answer:1,
    pt:copy('Uma casquinha muda tudo','O 2 cobra o lateral. Quando o 7 desvia de cabeça, o 9 está à frente da bola e do penúltimo adversário. A bola chega ao 9.',
      'O que o assistente sinaliza?','Nada, a jogada veio de um lateral','Impedimento do 9',
      'A bola chegou ao 9 depois do toque do 7. É na cabeçada que se confere a posição do 9, que acabou participando do lance.'),
    en:copy('A little flick changes everything','No. 2 takes a throw-in. As No. 7 flicks it on, No. 9 is beyond both the ball and the second-last opponent. No. 9 receives the ball.',
      'What should the assistant referee signal?','Nothing, it started with a throw-in','Offside against No. 9',
      'No. 9 received the ball from the header. Check the position when No. 7 made contact, since No. 9 went on to play the ball.')
  },
  {
    ...angles,team:[[8,149,176],[10,223,107],[9,299,172]],defence:[[238,171],[288,60],[323,132],[378,124]],
    ball:[167,171],paths:['M177 159L207 121','M239 119L283 159'],answer:0,
    pt:copy('A saída passa pelo 10','O 9 aponta pra bola e quer o passe rasteiro. Só que o marcador está plantado entre ele e o 8.',
      'Qual caminho contorna o marcador pelo chão?','Apoiar no 10 e daí tocar pro 9','Passar reto pro 9',
      'Faz o caminho com o dedo. A linha reta passa pelo marcador. Com o 10 como apoio, aparecem dois passes curtos e livres.'),
    en:copy('Use the No. 10','No. 9 wants the ball to feet. A defender is stationed right between No. 8 and No. 9.',
      'Which route goes around the defender along the ground?','Use No. 10 to reach No. 9','Go straight to No. 9',
      'Trace the route with your finger. The straight line runs through the defender. No. 10 offers two short, clear passes instead.')
  },
  {
    ...rules('fouls-and-misconduct'),team:[[3,97,225],[1,48,140]],defence:[[102,101],[153,154]],
    ball:[79,218],paths:['M72 208L52 158'],answer:0,
    pt:copy('Veio do companheiro','O 3 cobra o lateral pro goleiro do próprio time. Dentro da área, o goleiro agarra a bola direto, sem tentar chutá-la.',
      'Qual é a decisão?','Tiro livre indireto pro adversário','Segue o jogo, ele está na área',
      'O goleiro pode receber esse lateral com os pés. O que ele não pode é pegar a bola com as mãos direto do arremesso de um companheiro.'),
    en:copy('Straight from a teammate','No. 3 takes a throw-in straight to their own goalkeeper. Inside the penalty area the keeper catches it without trying to kick it.',
      'What’s the decision?','Indirect free kick to the opponents','Play on inside the box',
      'The keeper can receive this throw with their feet. Handling the ball directly from a teammate’s throw-in gives the opponents an indirect free kick.')
  },
  {
    ...rules('the-start-and-restart-of-play'),team:[[8,239,110]],defence:[[282,157],[346,88]],
    ball:[257,114],paths:['M268 114L394 130'],answer:1,
    pt:copy('Um jogador só','Numa bola ao chão, a bola toca o gramado e o 8 domina. Ele dá três toques e chuta pro gol adversário. A bola entra sem pegar em mais ninguém.',
      'Os três toques bastam pra valer o gol?','Sim, ele tocou mais de uma vez','Não, é tiro de meta',
      'Conta quantos jogadores tocaram. Na bola ao chão, é preciso que pelo menos dois jogadores toquem na bola antes de ela entrar.'),
    en:copy('Only one player','At a dropped ball, No. 8 controls the ball after it hits the grass. Three touches later, No. 8 shoots into the opponents’ net. Nobody else has touched it.',
      'Are three touches enough for the goal to count?','Yes, more than one touch','No, it’s a goal kick',
      'Count the players. After a dropped ball, at least two different players must touch the ball before a goal can be scored.')
  },
  {
    ...angles,team:[[2,125,190],[8,187,112],[7,270,190]],defence:[[210,190],[261,97],[338,139],[378,124]],
    ball:[144,190],paths:['M151 179L176 131','M202 126L256 176'],answer:0,
    pt:copy('Por dentro e de volta','O lateral 2 tem a bola. O 7 está mais à frente, na mesma faixa, mas um adversário fechou esse corredor.',
      'Qual passe abre um caminho por dentro até o 7?','Tocar no 8, que está no meio','Insistir na bola reta pela lateral',
      'O 8 cria um ângulo pra devolver a bola ao corredor mais à frente. O 7 pode ficar aberto pra receber do outro lado do marcador.'),
    en:copy('Inside and back out','No. 2 has the ball at full-back. No. 7 is further up the same wing, but an opponent has closed off the channel.',
      'Which pass opens an inside route to No. 7?','Find No. 8 in the middle','Play straight down the wing',
      'No. 8 has the angle to play back out wide further up the pitch. No. 7 can hold the width and receive beyond the defender.')
  },
  {
    ...rules('free-kicks'),team:[[4,119,133],[1,59,93]],defence:[[191,89],[209,175]],
    ball:[100,132],paths:['M90 132L6 122'],answer:1,
    pt:copy('O recuo da falta','Na cobrança de uma falta, o 4 recua pro goleiro. A bola passa por ele e entra direto no próprio gol, sem desvio.',
      'O árbitro aponta pra onde?','Pro meio, gol contra','Pra bandeirinha, escanteio',
      'Na cobrança de uma falta, direta ou indireta, se a bola entrar direto no gol do próprio time, o adversário cobra escanteio.'),
    en:copy('A free kick gone wrong','No. 4 takes a free kick back towards the keeper. It rolls past the keeper and into their own goal untouched.',
      'Where does the referee point?','The centre spot for an own goal','The corner flag',
      'If a team sends a free kick straight into its own goal, the opponents get a corner. That applies to both direct and indirect free kicks.')
  },
  {
    ...rules('the-ball-in-and-out-of-play'),article:'ball-in-play',team:[[6,160,140],[9,291,63]],defence:[[247,147],[306,185],[377,121]],
    ball:[179,140],paths:['M190 140L221 140L277 79'],answer:1,
    pt:copy('Uma tabela com o árbitro','Um passe do 6 bate no árbitro e sobra pro 9, que fica cara a cara com o goleiro. Foi o desvio que criou o ataque promissor.',
      'A bola ficou em campo. E agora?','Segue, o time manteve a posse','O árbitro para e dá bola ao chão',
      'A posse ficou com o mesmo time, mas o toque no árbitro criou uma chance de ataque promissor. Isso já basta pra interromper a jogada.'),
    en:copy('A one-two with the referee','A pass by No. 6 hits the referee and falls to No. 9, now one-on-one with the keeper. The deflection has started a promising attack.',
      'The ball stayed on the pitch. What now?','Play on, the same team has it','Stop for a dropped ball',
      'The same team kept possession, but the referee’s touch started a promising attack. That alone is enough to stop play.')
  },
  {
    ...width,team:[[5,154,110],[10,228,87],[7,252,38],[11,282,205]],defence:[[207,58],[229,128],[262,82],[311,104],[375,129]],
    ball:[173,117],paths:['M181 128Q210 186 264 202'],answer:0,
    pt:copy('Quem ficou de fora da roda?','O 7 e o 10 atraíram três adversários. O 5 quer tirar a bola dessa roda com um passe só.',
      'Quem pode dominar mais longe desse grupo?','O 11, aberto na direita','O 10, entre os marcadores',
      'Procura o companheiro que quase sumiu do desenho. Ao ficar bem aberto, o 11 obriga a defesa a cobrir a largura do campo.'),
    en:copy('Who’s outside the crowd?','No. 7 and No. 10 have drawn three opponents across. No. 5 wants to get the ball away from the crowd with a single pass.',
      'Who can receive furthest from that group?','No. 11 wide on the right','No. 10 between the markers',
      'Look for the player on the edge of the picture. By staying wide, No. 11 makes the defence cover the full width of the pitch.')
  },
  {
    ...rules('offside'),article:'offside-guide',team:[[8,109,130],[9,176,59]],defence:[[146,97],[127,174],[367,124]],
    ball:[128,134],line:200,paths:['M141 125L237 58'],answer:1,
    pt:copy('Ainda do lado de cá','No instante do passe do 8, o 9 está inteirinho no próprio campo, mesmo à frente dos defensores de linha. Ele cruza o meio e recebe.',
      'O assistente levanta a bandeira?','Sim, o 9 já tinha passado pelos zagueiros','Não, ele saiu do próprio campo',
      'Olha a linha do meio no instante do passe. Quem está no próprio campo não está em posição de impedimento, mesmo com os defensores lá atrás.'),
    en:copy('Still in their own half','As No. 8 passes, No. 9 is entirely in their own half, ahead of the outfield defenders. No. 9 crosses halfway to collect the pass.',
      'Should the flag go up?','Yes, No. 9 was beyond the defenders','No, the run began in their own half',
      'Check the halfway line when the ball is played. A player entirely in their own half cannot be in an offside position, even beyond the defenders.')
  },
  {
    ...rules('free-kicks'),team:[[10,279,108],[9,302,162]],defence:[[328,104],[327,128],[377,107]],
    ball:[296,115],paths:['M300 125L302 143','M318 159L394 130'],answer:0,
    pt:copy('Dois na cobrança','É tiro livre indireto. O 10 rola a bola, que se move claramente, e o 9 bate de primeira pra dentro do gol. Tudo certo com a posição dos jogadores.',
      'O gol vale sem desvio da defesa?','Sim, o 9 deu o segundo toque','Só vale se o goleiro encostar',
      'O 10 colocou a bola em jogo e o 9 foi o outro jogador que tocou nela. O segundo toque pode ser de um companheiro.'),
    en:copy('Two over the ball','It’s an indirect free kick. No. 10 rolls the ball so it clearly moves. No. 9 strikes it first time into the net. Everyone is onside.',
      'Does the goal stand without a defensive touch?','Yes, No. 9 provided the next touch','Only if the keeper touches it',
      'No. 10 put the ball in play and a different player, No. 9, touched it next. That player can be a teammate.')
  }
];
