import test from 'node:test';
import assert from 'node:assert/strict';
import {calendar,checkedOn,competitions} from '../src/lib/calendar-2027.mjs';

test('football calendar has ordered date windows, both languages and official sources',()=>{
  const pt=calendar('pt-BR'), en=calendar('en');
  assert.equal(pt.length,en.length);
  assert.deepEqual(new Set(pt.map(row=>row.key)),new Set(Object.keys(competitions)));
  let last=checkedOn;
  for(const [i,item] of pt.entries()){
    for(const d of [item.start,item.end]){
      assert.equal(new Date(d).toISOString().slice(0,10),d);
      assert.match(d,/^2027-0[1-7]-/);
    }
    assert.ok(last<=item.start && item.start<=item.end);
    assert.equal(item.start.slice(0,7),item.end.slice(0,7));
    last=item.start;
    for(const field of ['start','end','source','url','key','days'])assert.equal(item[field],en[i][field]);
    for(const row of [item,en[i]])assert.ok(row.title&&row.summary&&row.month&&row.name);
    assert.notEqual(item.summary,en[i].summary);
    assert.match(item.url,/^https:\/\/(www\.cbf\.com\.br|(?:www\.)?fpf-pe\.com\.br|gol\.conmebol\.com|www\.uefa\.com|(?:www|gpcustomersupportfwwc2027\.tickets)\.fifa\.com)\//);
  }
});

test('detailed cup opener supersedes the initial calendar, with ranges reserved for rounds',()=>{
  const items=calendar('pt-BR').filter(row=>!['wwc','ucl'].includes(row.key));
  assert.deepEqual(items.filter(row=>row.start!==row.end).map(row=>[row.key,row.days]),[['cup','05–07'],['league','27–28']]);
  assert.match(items.find(row=>row.key==='cup').url,/tabela-detalhada/);
  assert.equal(items.find(row=>row.key==='super').start,'2027-01-24');
  assert.equal(items.at(-1).end,'2027-02-23');
  assert.equal(items.at(-1).month,'fev');
  assert.equal(calendar('en').filter(row=>row.key==='lib').at(-1).month,'Feb');
});

test('European fixtures and Women’s World Cup venues have independent windows and sources',()=>{
  const rows=calendar('en');
  const ucl=rows.filter(item=>item.key==='ucl');
  assert.equal(ucl.length,11);
  assert.equal(ucl.at(-1).end,'2027-06-05');
  assert.equal(ucl.at(-1).zone,'Europe/Madrid');
  const cup=rows.filter(item=>item.key==='wwc');
  assert.equal(cup[0].start,'2027-06-24');
  assert.equal(cup.at(-1).end,'2027-07-25');
  assert.equal(cup.filter(item=>item.url.endsWith('/recife')).length,7);
  for(const {zone} of rows) assert.doesNotThrow(()=>new Intl.DateTimeFormat('en',{timeZone:zone}));
});
