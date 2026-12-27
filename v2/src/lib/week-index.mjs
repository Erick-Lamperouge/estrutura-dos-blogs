// Use a single Brazilian calendar day for every visitor, independent of the device’s zone.
const brazilDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'});
const firstMonday=Date.UTC(2026,11,21);
export function roundOfWeek(date,count){
  const today=Date.parse(brazilDay.format(date)+'T00:00:00Z');
  return Math.max(0,Math.floor((today-firstMonday)/604800000))%count;
}
