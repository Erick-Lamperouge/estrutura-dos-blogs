import {test} from 'node:test';
import assert from 'node:assert/strict';
import {streetCover,streetAppearance,teaser} from '../src/lib/street.mjs';
import {themeVariables} from '../src/lib/design.mjs';
import {readFileSync} from 'node:fs';
const data=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const ids=['ball-in-play','barcelona-positional-play','expected-goals','goalkeeper-eight-seconds','real-madrid-history','libertadores-format','offside-guide','offside-restarts'];
const publishedAt='2026-12-17';
const cards=ids.map(id=>({id,href:'/'+id+'/',publishedAt}));
const records=Object.fromEntries(cards.map(card=>[card.id,{publishedAt}]));
const ranked={items:cards.slice(0,3),mode:'recency-only'};

test('Futebol de Rua accent and text meet the same contrast checks as the base palette',()=>{
  const config=data('config/futebolando.json'), original=structuredClone(config);
  const palette=streetAppearance(config);
  assert.notEqual(palette.theme.background,config.theme.background);
  assert.ok(themeVariables(palette).includes('--blog-light-background:#FFF7E3'));
  assert.deepEqual(config,original);
});
test('Cover breaks the launch tie with the keeper, then lists three different readings',()=>{
  const {lead,more,extras}=streetCover(cards,ranked,records);
  assert.equal(lead.id,'goalkeeper-eight-seconds');
  assert.deepEqual(more.map(item=>item.id),['barcelona-positional-play','expected-goals','ball-in-play']);
  assert.equal(new Set([lead,...more,...extras].map(item=>item.id)).size,7);
  for(const locale of ['pt-BR','en'])for(const card of cards){
    const link=teaser(card,locale);
    assert.ok(link.title&&link.category);
    assert.equal(link.href,card.href);
  }
});
test('A newer story automatically leads, preserves audience picks and uses its own text',()=>{
  const fresh={id:'new',title:'A new article',category:'Test',href:'/new/',publishedAt:'2026-12-18'};
  const {lead,more}=streetCover([...cards,fresh],{items:[fresh,cards[7],cards[4]],mode:'hybrid'},{...records,new:fresh});
  assert.equal(lead.id,'new');
  assert.deepEqual(more.slice(0,2).map(c=>c.id),[cards[7].id,cards[4].id]);
  assert.deepEqual(teaser(fresh,'en'),fresh);
});
test('A small edition only offers its available routes',()=>{
  const [one]=cards;
  assert.equal(streetCover([],{items:[]},{}),null);
  assert.deepEqual(streetCover([one],{items:[one]},records),{lead:one,more:[],extras:[]});
});
