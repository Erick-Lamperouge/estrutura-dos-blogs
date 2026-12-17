import {createHash} from 'node:crypto';
import {codes} from './support-codes.mjs';
import {localePath} from './international.mjs';

const need=(ok,message)=>{if(!ok)throw new Error(message);};
const text=(s,max=200)=>typeof s==='string'&&s.trim()===s&&s.length>0&&s.length<=max&&!/[<>\u0000-\u001f]/.test(s);
const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export const SUPPORT_BLOG='futebolando';
export function supportPath(config,locale){return localePath(config,locale,locale===config.language?'apoie':'support');}
export function supportLabels(locale){return locale==='en'?{title:'Support Futebolando',description:'Share our articles, suggest corrections or make a voluntary contribution through a confirmed channel.',link:'Support the project'}:{title:'Apoie o Futebolando',description:'Compartilhe as matérias, sugira correções ou contribua voluntariamente por um canal confirmado.',link:'Apoie o projeto'};}

/** A voluntary contribution is not a checkout. Only owner-confirmed public destinations are rendered. */
export function validateSupport(config,input,{asOf=new Date().toISOString().slice(0,10)}={}){
  need(input?.version===1&&input.blog===config.slug&&input.mode==='voluntary'&&Array.isArray(input.methods)&&input.methods.length<=4,'Invalid voluntary support configuration');
  need(date(asOf),'Invalid support date');
  const ids=new Set();
  for(const method of input.methods){
    need(text(method.id,40)&&/^[a-z][a-z0-9-]*$/.test(method.id)&&!ids.has(method.id),'Duplicate or invalid support method');ids.add(method.id);
    need(['pix','external','crypto'].includes(method.kind)&&text(method.label,80)&&text(method.recipient,180),'Support destination and recipient required');
    need(date(method.confirmedAt)&&method.confirmedAt<=asOf&&text(method.confirmationReference,240),'Owner confirmation of public support destination required');
    if(method.kind==='pix'){
      need(['key','payload'].includes(method.copyType)&&text(method.copyValue,600),'Use an actual Pix key or bank-generated payment payload');
      need(!/exemplo|example|placeholder/i.test(method.copyValue),'Example Pix details must never be published');
      if(method.copyType==='payload')need(method.copyValue.startsWith('000201')&&method.copyValue.includes('BR.GOV.BCB.PIX'),'Invalid bank Pix payload');
      else need(method.copyValue.length<=77&&!/\s/.test(method.copyValue),'Invalid Pix key');
    }else if(method.kind==='crypto'){
      need(method.destinationTag===null && !('url' in method) && !('copyType' in method),'Unexpected tag or wallet link');
      checkedCode(method);
    }else{
      let url;try{url=new URL(method.url);}catch{}
      need(url?.protocol==='https:'&&!url.username&&!url.password&&!['localhost','127.0.0.1'].includes(url.hostname),'Public HTTPS support link required');
    }
  }
  return input;
}

/** A different network, address, label or matrix requires a newly reviewed QR. */
export function checkedCode(method){
  const {id,kind,label,network,copyValue,destinationTag}=method;
  const code=Object.hasOwn(codes,id)?codes[id]:null;
  need(code && text(copyValue,512),'Unsupported public destination');
  const {rows,checksum}=code;
  need(rows.length>=21&&rows.every(row=>row.length===rows.length&&/^[01]+$/.test(row)),'Invalid QR matrix');
  const digest=createHash('sha256').update(JSON.stringify([id,kind,label,network,copyValue,destinationTag,rows])).digest('hex');
  need(digest===checksum,'Public destination and QR fingerprint differ');
  const size=rows.length+8;
  const path=rows.flatMap((row,y)=>Array.from(row,(c,x)=>c==='1'?'M'+(x+4)+' '+(y+4)+'h1v1h-1z':'')).join('');
  return {size,path};
}
