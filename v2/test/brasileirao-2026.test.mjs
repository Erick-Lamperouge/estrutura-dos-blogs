import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {sportsView} from '../src/lib/sports-centre.mjs';
import {withSeasonResult,finalTable2026,finalSource} from '../src/lib/brasileirao-2026.mjs';
const raw=JSON.parse(readFileSync(new URL('../content/football-centre.json',import.meta.url),'utf8'));
const [league,cup]=sportsView(raw,'2026-12-19');
test('official season totals match all 20 point counts, including tied clubs',()=>{
 const rows=finalTable2026();
 assert.deepEqual(rows.map(r=>r.pts),[82,75,72,63,60,58,56,53,53,52,49,47,47,44,44,44,43,41,32,25]);
 assert.equal(rows.reduce((n,r)=>n+r.w+r.d/2,0),380);
 assert.ok(rows.every(r=>r.p===38&&r.p===r.w+r.d+r.l));
 assert.equal(rows[0].name,'Flamengo');
 assert.deepEqual(rows.slice(13,16).map(r=>r.name),['Vitória','Mirassol','Grêmio']);
 assert.equal(rows[19].name,'Chapecoense');
});
test('final facts do not alter the source archive or any other season',()=>{
 const final=withSeasonResult(league,'2026-12-19');
 assert.equal(final.resultsSource,finalSource);
 assert.equal(final.coverageThrough,'2026-12-02');
 assert.equal(final.tables[0].rows.length,20);
 assert.equal(final.matches,league.matches);
 assert.equal(league.coverageThrough,'2026-09-20');
 assert.equal(league.seasonResult,undefined);
 assert.equal(withSeasonResult(league,'2026-12-01'),league);
 for(const other of [cup,{...league,season:'2027'},{...league,mode:'current'}]){
   assert.equal(withSeasonResult(other,'2027-01-05'),other);
 }
});
