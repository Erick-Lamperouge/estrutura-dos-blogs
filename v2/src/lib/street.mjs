// The visual theme belongs to the site. The reviewed catalogue remains immutable.
export function streetAppearance(config) {
  const {design,theme}=config;
  const light={...design.appearance.light,background:'#FFF7E3',text:'#0B3C35',border:'#C6C9AF',surface:'#FFFCF3'};
  const dark={...theme,background:'#0C211E',text:'#FFF7E3',border:'#42635B',surface:'#15332D'};
  return {...config,theme:dark,design:{...design,appearance:{...design.appearance,light}}};
}

// All destinations come from articleListing for the active publication and language.
// A launch-day tie can lead with the cover story. Any newer release takes precedence.
export function streetCover(cards, highlights, records) {
  const ranked=highlights.items;
  const newest=ranked[0];
  if(!newest)return null;
  const byId=new Map(cards.map(card=>[card.id,card]));
  const keeper=byId.get('goalkeeper-eight-seconds');
  const lead=keeper && records[keeper.id]?.publishedAt===newest.publishedAt ? keeper : newest;
  const used=new Set([lead.id]);
  const take=(pool,count)=>{
    const items=[];
    for(const card of pool) {
      if(!card || used.has(card.id) || !card.href)continue;
      items.push(card);
      used.add(card.id);
      if(items.length===count)break;
    }
    return items;
  };
  const order=ranked.filter(item=>item.id!==lead.id);
  const third=['expected-goals','ball-in-play','libertadores-format'].map(id=>byId.get(id));
  const more=take([...order,...third,...cards],3);
  // Prefer a mix of topics when placement isn't driven by audience data.
  if(highlights.mode==='recency-only' && lead.id==='goalkeeper-eight-seconds') {
    const preferred=['barcelona-positional-play','expected-goals','ball-in-play'];
    const pos=id=>preferred.includes(id)?preferred.indexOf(id):preferred.length;
    more.sort((a,b)=>pos(a.id)-pos(b.id));
  }
  const extras=take(['libertadores-format','real-madrid-history','offside-guide'].map(id=>byId.get(id)).concat(cards),3);
  return {lead,more,extras};
}

// Short teasers are limited to cover links. Full titles and canonical paths belong to the articles.
const captions={
  'barcelona-positional-play':[['Tática','Dois técnicos e o jogo posicional do Barcelona'],['Tactics','Two coaches and Barcelona’s positional play']],
  'expected-goals':[['Estatísticas','O que o xG revela sobre uma finalização?'],['Statistics','What does xG tell us about a shot?']],
  'ball-in-play':[['Regras','Quando a bola realmente sai de jogo?'],['Rules','When is the ball really out of play?']],
  'goalkeeper-eight-seconds':[['Regras','Os oito segundos do goleiro'],['Rules','The goalkeeper’s eight seconds']],
  'libertadores-format':[['Libertadores','Como funciona o torneio?'],['Libertadores','How does the tournament work?']],
  'real-madrid-history':[['Real Madrid','A história das conquistas europeias'],['Real Madrid','A history of European titles']],
  'offside-guide':[['Regras','Quando é impedimento?'],['Rules','When is it offside?']],
  'offside-restarts':[['Regras','Quando o impedimento não se aplica?'],['Rules','When does offside not apply?']]
};
export function teaser(card,locale) {
  const [category,title]=captions[card.id]?.[locale==='en'?1:0]??[card.category,card.title];
  return {...card,category,title};
}
