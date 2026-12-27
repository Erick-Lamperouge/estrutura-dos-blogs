// Use a single Brazilian calendar day for every visitor, independent of the device’s zone.
const brazilDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'});
const firstMonday=Date.UTC(2026,11,21);
export function roundOfWeek(date,count){
  const today=Date.parse(brazilDay.format(date)+'T00:00:00Z');
  return Math.max(0,Math.floor((today-firstMonday)/604800000))%count;
}

export const dailySize=6;
export const dayKey=date=>brazilDay.format(date);

// After each full cycle, offset some positions to vary the combination.
// A position always changes by 1..(groups-1), including at cycle boundaries.
export function dailyIndices(date, count){
  const groups=count/dailySize;
  if(!Number.isInteger(groups)||groups<2)throw new RangeError('Expected complete sets of six');
  const days=(Date.parse(dayKey(date)+'T00:00:00Z')-Date.UTC(2026,11,27))/86400000;
  return Array.from({length:dailySize},(_,i)=>{
    const offset=Math.floor(days/groups)*(i%(groups-1));
    return ((days+offset)%groups+groups)%groups*dailySize+i;
  });
}
export function readPicks(raw,day){
  try{
    const data=JSON.parse(raw);
    if(data?.day===day&&Array.isArray(data.picks)&&data.picks.length<=dailySize&&
      data.picks.every(pick=>pick===0||pick===1))return data.picks;
  }catch{}
  return [];
}
