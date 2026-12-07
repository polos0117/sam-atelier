require('./cosplay-catalog.cjs');
const assert = require('node:assert/strict');
const C = require('../tools/casual-plan.cjs');
const G = require('../data/game-cosplay.json');
const A = require('../data/anime-cosplay.json');
for (const list of [G, A]) for (const g of list.games) for (const ch of g.characters || [g]) {
  assert.equal(C.cutsFor(list, ch).length, list.cuts.filter(c => !c.legacy).length, (ch.name || g.character) + ' 전체 재단');
}
for (const [source, list, game, character] of [['game', G, 'fate_grand_order', 'Tohsaka Rin'], ['anime', A, 'evangelion', 'Rei Ayanami']]) {
  const used = list.games.flatMap(g => (g.characters || [{name:g.character}]).filter(ch => g.key !== game || ch.name !== character).flatMap(ch => list.cuts.map(c => ({game:g.key, character:ch.name, cut:c.key, source}))));
  // 이 카드가 직전에 반대 출처를 쓴 것으로 두어 검사할 출처를 고른다.
  used.push({card:'초선', game:source === 'anime' ? 'overwatch' : 'frieren', character:source === 'anime' ? 'Tracer' : 'Frieren', cut:'knit', source:source === 'anime' ? 'game' : 'anime'});
  const card = C.cardOf('초선');
  for (const world of card.worlds) {
    card.world = world;
    const result = C.plan(card, [1,2,3,4,5,6,7,8], [], {seed:23, cosplayUsed:used});
    const cut = result.cuts.find(c => c.cosplay);
    assert.equal(cut.cosplay.character, character);
    assert(!cut.cosplay.modest && !/^gcm_/.test(cut.item), character + ' 제한 없는 새 계획');
    assert.deepEqual(C.check(result.cuts, card, []), []);
    const prompt = C.record(card, world, cut).prompt;
    assert(prompt.includes('a daring adult cosplay of ' + character));
    assert(!prompt.includes(list.modest_text));
  }
}
console.log('PASS 삼국지 코스튬: 전체 재단 · 게임/애니 기존 제한 항목 × 세 세계 계획·검사·프롬프트');
