import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateSupport,checkedCode} from '../src/lib/support.mjs';
import {validateTrustProfile} from '../src/lib/trust.mjs';
import {feedbackLinks} from '../src/lib/feedback.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url)));
const config=read('config/futebolando.json'),profile=read('config/futebolando-trust.json'),support=read('config/futebolando-support.json');
const asOf=new Date().toISOString().slice(0,10);
test('verified newsroom, localized privacy notice and four supported channels',()=>{
 const {operator}=validateTrustProfile(config,profile,{asOf});
 const {methods}=validateSupport(config,support,{asOf});
 assert.equal(operator.name,'Erick Lamperouge');
 assert.deepEqual(methods.map(m=>m.id),['pix','btc','xrp','eth']);
 assert.equal(methods[0].copyValue,operator.contactEmail);
 assert.equal(methods[0].copyType,'key');
 assert.equal(methods[2].destinationTag,null);
 assert.equal(methods[0].copyValue,'geymison.erick@ufpe.br');
 for(const item of methods.slice(1)){
   assert.equal(checkedCode(item).size,41);
   assert.match(checkedCode(item).path,/^M4 4h1v1h-1z/);
   for(const mutation of [{id:'other'},{network:'test'},{copyValue:item.copyValue+'x'},{destinationTag:22},{label:'Pix'},{url:'https://example.com/'}]){
     assert.throws(()=>validateSupport(config,{...support,methods:[{...item,...mutation}]},{asOf}));
   }
 }
});
test('every edition has unambiguous email categories without a tracking identifier',()=>{
 const subjects=new Set();
 for(const a of read('content/articles.json'))for(const locale of Object.keys(a.editions)){
   const links=feedbackLinks(a.id,locale,profile.operator.contactEmail);
   assert.equal(links.length,4);
   for(const {href,subject,action} of links){
     const parsed=new URL(href);
     assert.equal(parsed.protocol,'mailto:');
     assert.equal(parsed.pathname,profile.operator.contactEmail);
     assert.deepEqual([...parsed.searchParams.keys()],['subject','body']);
     assert.equal(parsed.searchParams.get('subject'),subject);
     assert.equal(subject,'Futebolando FB1 '+a.id+' '+locale+' '+action);
     assert(!subjects.has(subject));subjects.add(subject);
   }
 }
 assert.deepEqual(feedbackLinks('example','en',null),[]);
 assert.throws(()=>feedbackLinks('example','en','test@invalid.example?bcc=other'));
 assert.throws(()=>feedbackLinks('example\nBcc:','en','test@invalid.example'));
});
