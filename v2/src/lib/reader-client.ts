import {dailyIndices,dailySize,dayKey,readPicks,roundOfWeek} from './week-index.mjs';

const saved='futebolando:daily:v1';

export function initReader(reader:HTMLElement){
  const bank=Array.from(reader.querySelectorAll<HTMLElement>('.move:not([data-weekly])'));
  const weekly=Array.from(reader.querySelectorAll<HTMLElement>('[data-weekly]'));
  const menu=reader.querySelector<HTMLElement>('.modes')!;
  const links=menu.querySelectorAll('a');
  const board=reader.querySelector<HTMLElement>('.score')!;
  const score=reader.querySelector<HTMLElement>('[data-score]')!;
  const final=reader.querySelector<HTMLElement>('.final-card')!;
  const last=reader.querySelector<HTMLElement>('.last-note')!;
  const review=reader.querySelector<HTMLButtonElement>('.review')!;
  const container=reader.querySelector<HTMLElement>('#reader-plays')!;
  let day='',active=0,week=-1,expanded=false;
  let today:HTMLElement[]=[],picks:number[]=[];

  function paint(move:HTMLElement,pick?:number){
    const answer=Number(move.dataset.answer);
    const buttons=move.querySelectorAll<HTMLButtonElement>('.choices button');
    const note=move.querySelector<HTMLElement>('.decision')!;
    const next=move.querySelector<HTMLButtonElement>('.advance')!;
    const answered=pick!==undefined;
    move.classList.toggle('answered',answered);
    note.hidden=next.hidden=!answered;
    buttons.forEach((button,j)=>{
      button.disabled=answered;
      button.classList.toggle('correct',answered&&j===answer);
      button.classList.toggle('wrong',j===pick&&pick!==answer);
      button.querySelector('b')!.textContent=!answered?['A','B'][j]:j===answer?'✓':j===pick?'×':['A','B'][j];
    });
    if(!answered)return;
    const option=(idx:number)=>buttons[idx].textContent!.slice(1).trim();
    note.querySelector('strong')!.textContent=(pick===answer?reader.dataset.win:reader.dataset.miss)!;
    note.querySelector('.choice-note')!.textContent=reader.dataset.choice+' · '+option(pick)+
      (pick===answer?'':' — '+reader.dataset.correct+' · '+option(answer));
  }

  function render(){
    const useWeek=location.hash==='#lance-da-semana';
    const done=picks.length===dailySize;
    const hits=picks.filter((pick,i)=>pick===Number(today[i].dataset.answer)).length;
    if(score.textContent!==String(hits))score.textContent=String(hits);
    board.hidden=useWeek||done;
    final.hidden=useWeek||!done;
    last.hidden=final.hidden||expanded;
    menu.querySelectorAll<HTMLElement>('[data-timing]').forEach((el,i)=>el.hidden=i!==Number(useWeek));
    links.forEach((link,i)=>link.setAttribute('aria-current',String(i===Number(useWeek))));
    weekly.forEach((move,i)=>move.hidden=!useWeek||week!==i);
    today.forEach((move,i)=>{
      move.hidden=useWeek||(done?!expanded:i!==active);
      move.querySelector<HTMLElement>('.advance')!.hidden=done||picks[i]===undefined;
    });
    if(done){
      final.querySelector('[data-total]')!.textContent=hits+' / '+dailySize;
      review.setAttribute('aria-expanded',String(expanded));
      review.textContent=(expanded?review.dataset.close:review.dataset.open)!;
      const note=today[dailySize-1].querySelector('.decision')!;
      last.querySelector('span')!.textContent=note.querySelector('strong')!.textContent;
      last.querySelector('p')!.textContent=note.querySelector('.choice-note')!.textContent+'. '+note.querySelector('p')!.textContent;
    }
  }

  function refresh(){
    const now=new Date();
    const key=dayKey(now);
    const newDay=key!==day;
    const currentWeek=roundOfWeek(now,weekly.length);
    if(week!==currentWeek){
      week=currentWeek;
      paint(weekly[week]);
    }
    if(newDay){
      day=key;
      today.forEach(move=>move.hidden=true);
      today=dailyIndices(now,bank.length).map(index=>bank[index]);
      // Put the chosen six in reading order, also for keyboard and screen readers.
      container.append(...today);
      picks=[];
      expanded=false;
    }
    let stored:number[]=[];
    try{stored=readPicks(localStorage.getItem(saved),day)}catch{}
    if(newDay||stored.length>picks.length){
      picks=stored;
      active=Math.min(picks.length,dailySize-1);
      today.forEach((move,i)=>paint(move,picks[i]));
    }
    render();
  }

  [...bank,...weekly].forEach(move=>{
    move.hidden=true;
    const weeklyMove=move.hasAttribute('data-weekly');
    const choices=move.querySelector<HTMLElement>('.choices')!;
    const note=move.querySelector<HTMLElement>('.decision')!;
    const next=move.querySelector<HTMLButtonElement>('.advance')!;
    choices.querySelectorAll('button').forEach((button,j)=>{
      button.addEventListener('click',()=>{
        refresh();
        if(move.hidden||button.disabled||(!weeklyMove&&picks.length!==active))return;
        paint(move,j);
        if(!weeklyMove){
          picks.push(j);
          try{localStorage.setItem(saved,JSON.stringify({day,picks}))}catch{}
          render();
          if(picks.length===dailySize){
            final.querySelector('h3')!.focus({preventScroll:true});
            final.scrollIntoView({block:'start'});
            return;
          }
        }
        note.focus({preventScroll:true});
        if(next.getBoundingClientRect().bottom>innerHeight)next.scrollIntoView({block:'nearest'});
      });
    });
    next.addEventListener('click',()=>{
      refresh();
      if(move.hidden||next.hidden)return;
      if(weeklyMove){
        location.hash='lances';
        links[0].focus({preventScroll:true});
      }else{
        active=picks.length;
        render();
        today[active].querySelector('h3')!.focus({preventScroll:true});
        today[active].scrollIntoView({block:'start'});
      }
    });
    move.querySelector<HTMLElement>('.fallback')!.hidden=true;
    choices.hidden=false;
  });
  review.addEventListener('click',()=>{
    refresh();
    if(final.hidden)return;
    expanded=!expanded;
    render();
    if(expanded)review.scrollIntoView({block:'nearest'});
  });
  menu.hidden=false;
  refresh();
  window.addEventListener('hashchange',refresh);
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',event=>{if(event.key===saved)refresh()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
  setInterval(()=>{if(!document.hidden&&dayKey(new Date())!==day)refresh()},15000);
}
