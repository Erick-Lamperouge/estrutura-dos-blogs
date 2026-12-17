/** Prepare a reviewable release; never invent a review, author or owner's authorization. */
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {articleFingerprint,publicationPlan,CHECKS} from '../src/lib/publication-plan.mjs';
import {validateTrustProfile} from '../src/lib/trust.mjs';
import {validateSupport} from '../src/lib/support.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const config=read('config/futebolando.json'),articles=read('content/articles.json'),series=read('content/series.json'),profile=read('config/futebolando-trust.json'),support=read('config/futebolando-support.json');
const asOf=new Date().toISOString().slice(0,10),readMedia=p=>readFileSync('public'+p);
const args=process.argv.slice(2),approvalIndex=args.indexOf('--approval');
mkdirSync('review-shots',{recursive:true});
if(approvalIndex>=0){
  if(!args[approvalIndex+1])throw Error('Provide an actual owner-approved ledger after --approval');
  const ledger=read(args[approvalIndex+1]);
  const plan=publicationPlan(config,articles,series,ledger,{asOf,readMedia});
  if(!plan.live)throw Error('A release candidate needs a publication ledger');
  validateTrustProfile(config,profile,{asOf,live:true});validateSupport(config,support,{asOf});
  writeFileSync('review-shots/release-validated.json',JSON.stringify({date:asOf,articles:Object.keys(plan.records),routes:plan.pages.length,indexable:plan.indexable,ledger},null,2)+'\n');
  if(args.includes('--write'))writeFileSync('content/publication.json',JSON.stringify(ledger,null,2)+'\n');
  console.log((args.includes('--write')?'APPLIED':'VALIDATED')+' real release ledger: '+Object.keys(plan.records).length+' articles. Commit it, run CI, then update portal pins and release policy.');
}else{
  const ledger=read('content/publication.json');
  // A changed text or illustration needs a new review. Keep the preparation report usable in that case.
  const fingerprints=new Map(articles.map(a=>[a.id,articleFingerprint(a,readMedia)]));
  const current=ledger.records.filter(r=>fingerprints.get(r.articleId)===r.fingerprint);
  const candidate=current.length===ledger.records.length ? ledger :
    {...ledger,mode:'preview',records:current,launchAuthorization:null,indexingAuthorization:null};
  const checked=publicationPlan(config,articles,series,candidate,{asOf,readMedia});
  const statuses=new Map(checked.queue.map(row=>[row.id,row.state]));
  const rows=articles.map(a=>({id:a.id,fingerprint:fingerprints.get(a.id),titles:Object.fromEntries(Object.entries(a.editions).map(([locale,e])=>[locale,e.title])),urls:Object.fromEntries(Object.entries(a.editions).map(([locale,e])=>[locale,'https://senhoritaminuto.com.br/futebolando/'+(locale==='en'?'en/articles/':'artigos/')+e.slug+'/'])),state:statuses.get(a.id),humanReviewRecorded:statuses.get(a.id)!=='draft'}));
  const report={date:asOf,publicationState:ledger.mode,operatorConfirmed:profile.operator!==null,voluntarySupportMethods:support.methods.map(x=>x.id),requiredChecks:CHECKS,articles:rows,remaining:[...(profile.operator===null?['Confirm public operator name, editorial email and disclosure.']:[]),...(rows.some(row=>!row.humanReviewRecorded)?['Record the real human review of each language and the release decision.']:[]),...(ledger.mode!=='publication'||rows.some(row=>row.state==='approved')?['Record publication decisions for the selected articles.']:[])],optional:[...(support.methods.length?[]:['Send an owner-confirmed Pix destination or contribution link to enable monetary support.']),'AdSense account review is external and is not required for voluntary support.']};
  writeFileSync('review-shots/release-candidate.json',JSON.stringify(report,null,2)+'\n');
  const md=['# Lote editorial para revisão',`Preparado em ${asOf}. Os estados refletem os registros existentes para a versão atual.`,...rows.map(r=>'## '+r.titles['pt-BR']+' · '+r.state+'\n'+Object.entries(r.urls).map(([locale,url])=>`- [${locale}](${url})`).join('\n')+'\nFingerprint: `'+r.fingerprint+'`'), '## Passos finais',...report.remaining.map(x=>'- '+x)].join('\n\n');
  writeFileSync('review-shots/release-candidate.md',md+'\n');
  console.log('PREPARED '+rows.length+' articles / '+rows.reduce((n,r)=>n+Object.keys(r.titles).length,0)+' editions. See review-shots/release-candidate.md and .json. No release state changed.');
}
