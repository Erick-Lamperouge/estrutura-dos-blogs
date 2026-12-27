import test from 'node:test';
import assert from 'node:assert/strict';
import {roundOfWeek} from '../src/lib/week-index.mjs';
import {rounds} from '../src/lib/referee-rounds.mjs';
import {plays} from '../src/lib/match-reader.mjs';

test('a referee challenge changes on Monday in Brasília and cycles across New Year',()=>{
  const active=d=>roundOfWeek(new Date(d),rounds.length);
  assert.equal(active('2026-12-28T02:59:59Z'),0);
  assert.equal(active('2026-12-28T03:00:00Z'),1);
  assert.equal(active('2027-01-04T03:00:00Z'),2);
  assert.equal(active('2027-02-15T03:00:00Z'),0);
});
test('the weekly set has eight independent, illustrated bilingual calls',()=>{
  assert.equal(rounds.length,8);
  for(const l of ['pt','en']){
    const titles=new Set(plays.map(p=>p[l].title));
    for(const round of rounds){
      assert.match(round.url,/^https:\/\/www\.theifab\.com\/laws\/latest\//);
      const text=round[l];
      assert.equal(titles.has(text.title),false);
      titles.add(text.title);
      assert.ok(text.scene&&text.question&&text.tip&&text.options[round.answer]);
      assert.equal(new Set(text.options).size,2);
      assert.ok(round.team.length&&round.defence.length&&round.paths.length);
    }
  }
});
