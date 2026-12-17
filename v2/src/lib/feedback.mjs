/** Feedback opens the visitor's own email client. No counters on clicks. */
const choices=[
  ['useful','Foi útil','Helpful'],
  ['unclear','Fiquei com dúvida','Still unclear'],
  ['correction','Sugerir correção','Suggest a correction'],
  ['topic','Pedir outro tema','Suggest a topic']
];
export function feedbackLinks(id,locale,email){
  if(!email)return [];
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)||!['pt-BR','en'].includes(locale)||!/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+$/.test(email))throw Error('Invalid feedback fields');
  const en=locale==='en';
  return choices.map(([action,pt,english])=>{
    const subject=['Futebolando','FB1',id,locale,action].join(' ');
    const label=en?english:pt;
    const body=label+(action==='useful'?'.':en?' — add details or a source here.':' — inclua aqui um detalhe ou uma fonte.');
    return {action,label,subject,href:'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)};
  });
}
