import test from 'node:test';
import assert from 'node:assert/strict';
import {dailyIndices,dayKey,readPicks} from '../src/lib/week-index.mjs';
import {dailyPlays} from '../src/lib/daily-plays.mjs';
import {rounds} from '../src/lib/referee-rounds.mjs';

test('six fresh plays per Brasília day including midnight, New Year and cycle boundaries',()=>{
  const choose=date=>dailyIndices(new Date(date),dailyPlays.length);
  assert.deepEqual(choose('2026-12-28T02:59:59Z'),[0,1,2,3,4,5]);
  assert.deepEqual(choose('2026-12-28T03:00:00Z'),[6,7,8,9,10,11]);
  assert.equal(dayKey(new Date('2027-01-01T02:59:59Z')),'2026-12-31');
  const used=new Set();
  let previous=[];
  for(let i=-10;i<400;i++){
    const ids=choose(Date.UTC(2026,11,27+i,12));
    assert.equal(new Set(ids).size,6);
    assert.ok(ids.every(id=>!previous.includes(id)&&dailyPlays[id]));
    ids.forEach(id=>used.add(id));
    previous=ids;
  }
  assert.equal(used.size,dailyPlays.length);
});
test('each daily play has a separate illustration, bilingual options, explanation and source',()=>{
  for(const locale of ['pt','en']){
    const titles=new Set(rounds.map(r=>r[locale].title));
    for(const play of dailyPlays){
      const copy=play[locale];
      assert.equal(titles.has(copy.title),false);
      titles.add(copy.title);
      assert.ok(copy.question&&copy.scene&&copy.tip&&copy.options[play.answer]);
      assert.equal(new Set(copy.options).size,2);
      assert.match(play.url,/^https:\/\/www\.(theifab\.com|fifatrainingcentre\.com)\//);
      assert.ok(play.closeUp||play.team.length&&play.defence.length&&play.paths.length);
    }
  }
});
test('only today’s valid picks can be restored',()=>{
  const read=raw=>readPicks(raw,'2026-12-27');
  for(const picks of [[0],[0,1,0,1,1,0]])assert.deepEqual(read(JSON.stringify({day:'2026-12-27',picks})),picks);
  for(const picks of [[2],[0,0,0,0,0,0,0],['1'],null,{}])assert.deepEqual(read(JSON.stringify({day:'2026-12-27',picks})),[]);
  for(const raw of [null,'',']','{"day":"2026-12-26","picks":[1]}'])assert.deepEqual(read(raw),[]);
});
