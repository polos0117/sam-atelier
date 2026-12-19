/* 일상컷 사건(2026-11-29 — 포켓몬공방에서 옮겼다, 사용자 「다른 공방에도 적용해줘」).
   node tests/casual-events.cjs [--against <커밋>]
   - 표(data/casual-tree-v2.json events · event_kinds · event_templates · event_modern): 열쇠가 안 겹치고, 종류 · 표정 · 장소 특징 · 장소 · 묶음 · 날씨 · 시간대 · 프레이밍 · 시대 · 세계 · 무리가 다 있는 값,
     영어 칸에 한글이 없다. 종류마다 사건, 필수 갈래(란제리풍 · 수영복 · 역할극)마다 사건, 역할 넷 · 세력 넷마다 무리 사건 둘 이상, 장소 대부분에 고를 사건이 있다.
     오늘의 물건이 드는 사건은 삼국시대 · 판타지의 「세계 안」 컷에 못 든다
   - 계획기(tools/casual-plan.cjs eventize): 일곱 장 묶음의 계획 장면 사건 EVENT_N 장까지(넓은 컷 · 상황 노출 · 순간 · 코스프레 · 자유 설계와 안 겹침), 자유 설계 칸엔 사건 종류,
     묶음의 사건 컷 EVENT_TOTAL 장까지 · 평균은 일곱 장의 반쯤, 한 묶음 안 종류 안 겹침, 무리 사건은 그 장수에게만 · 한 장까지(2026-11-30 — 전엔 두 장), 묶음 규칙(check) 통과, 기록 · --check · 쓴 횟수(sceneUsage)
   - 인물 사건(2026-11-30): 성정 · 재주 무리(event_traits) · 훅이 맞는 장수에게만 · 하이힐 X · 묶음에 한 장까지 · 세 세계 서로 다르게 · 수(장수 일화 · 성정 · 역할 · 세력)
   - 지시문(lib/prompt-sam.js): 사건 컷엔 EVENT · ACTION · 사건 시선 줄이 있고 자세 · 받침 · 손 · 소품 · 다리 · 돌아보기 줄이 없다, 표정은 분명하게, 주변의 반응(world),
     자유 설계 칸엔 사건 종류 주문(덩어리 안 — api-draw 의 틀 검사가 지킨다), 다른 컷은 그대로(화풍 꼴마다).
     --against <커밋> 이면 그 커밋의 조립부(lib/prompt-spec.js · lib/prompt-sam.js)로도 지어 사건 없는 컷의 지시문이 글자 하나 안 바뀌었나 본다(바꾼 날의 증명 — 평소엔 안 돈다)
   - 사건 컷 거리 섞기 · 코스프레 컷 사건(2026-11-30): 줄 · 틀마다 frames(손 클로즈업 없이 — 가까운 줄 30 ~ 50%), 계획의 사건 프레이밍이 그 줄의 frames 안 · 좁은 컷은 안 넓힌다,
     가까운 사건 묶음에 한 장까지 · 사건 둘 이상이면 대부분 섞임, 게임 코스프레 컷도 사건(not_cosplay · 다른 게임 물건 소품 없이 · 코스프레 줄 그대로 · 필수 갈래 두 장 한도를 같이),
     가까운 컷 ACTION 은 다리 · 무게 말 없이, 자유 설계 사건 주문에 거리 줄(스무 낱말까지), 상황 노출 컷 순간(not_situ 없이 · 상황 줄 그대로 · 묶음 한도) */
'use strict';
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), vm = require('node:vm'), cp = require('node:child_process');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const C = require('../tools/casual-plan.cjs');
const load = src => { const ctx = { window: {}, console }; vm.createContext(ctx); for (const [f, s] of src) vm.runInContext(s, ctx, { filename: f }); ctx.window.AtelierGameCosplay = JSON.parse(read('data/game-cosplay.json')); return ctx.window; };
const LIBS = ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js'];
const W = load(LIBS.map(f => [f, read(f)])), P = W.AtelierPrompt, T = W.AtelierSpec, C2 = W.AtelierCasualTreeV2;
const D = JSON.parse(read('data/sam-design.json')), S = JSON.parse(read('data/style.json'));
const tree = JSON.parse(read('data/casual-tree.json')), tree2 = JSON.parse(read('data/casual-tree-v2.json'));
const t = C2.make(tree2, tree), EV = tree2.events, KD = tree2.event_kinds, kinds = KD.map(k => k.key), TP = tree2.event_templates;
const MODERN = new RegExp(tree2.event_modern, 'i'), WORLDS = ['samguk', 'fantasy', 'mecha'];
const ROLES = Object.keys(D.roles), FACTIONS = D.factions.map(f => f.key), GENERALS = D.generals.map(g => g.key), TRAITS = tree2.event_traits || {};

/* 1. 표 */
{
  const HAN = /[가-힣]/, places = C2.allPlaces(t).map(p => p.key), groups = new Set(C2.allPlaces(t).map(p => p.group)), feats = Object.keys(tree2.has);
  const exprs = Object.keys(tree2.expressions), weathers = [''].concat(tree2.weather.map(w => w.key)), times = [''].concat(T.CASUAL.times.map(x => x.key)), frames = Object.keys(tree2.frames), eras = tree.eras.map(e => e.key);
  assert.equal(kinds.length, 15, '사건 종류 열다섯 — 아홉 + 2026-11-29 여섯(설렘 · 장난 · 손재주 실패 · 고장 · 계절 행사 · 일하다 생긴 일, 네 공방 같다)');
  assert.equal(new Set(kinds).size, kinds.length, '종류 열쇠가 겹친다'); assert.equal(new Set(EV.map(r => r.key)).size, EV.length, '사건 열쇠가 겹친다');
  for (const k of KD) assert(k.ko && HAN.test(k.ko) && k.en && !HAN.test(k.en), '종류 ' + k.key + ' 이름');
  const rowOk = (r, w) => {
    assert(kinds.includes(r.kind), w + ' 종류 ' + r.kind);
    assert(r.exprs && r.exprs.length >= 2 && r.exprs.every(e => exprs.includes(e)), w + ' 표정 ' + r.exprs);
    assert(r.exprs.some(e => !C.EXPR_EVENT_SKIP.includes(e)), w + ' 일상컷에 쓸 표정이 하나는 있어야 한다');
    for (const k of ['needs', 'needs_any', 'not_has']) for (const f of r[k] || []) assert(feats.includes(f), w + ' 장소 특징 ' + f);
    for (const p of r.places || []) assert(p[0] === '@' ? groups.has(p.slice(1)) : places.includes(p), w + ' 장소 ' + p);
    for (const x of r.weather || []) assert(weathers.includes(x), w + ' 날씨 ' + x);
    for (const x of r.times || []) assert(times.includes(x), w + ' 시간대 ' + x);
    for (const x of r.frames || []) assert(frames.includes(x), w + ' 프레이밍 ' + x);
    for (const x of r.eras || []) assert(eras.includes(x), w + ' 시대 ' + x);
    for (const x of r.worlds || []) assert(WORLDS.includes(x), w + ' 세계 ' + x);
    for (const x of r.ofams || []) assert(tree.required.outfits.includes(x), w + ' ofams ' + x);
    for (const x of r.types || []) assert(ROLES.includes(x) || FACTIONS.includes(x) || GENERALS.includes(x) || TRAITS[x], w + ' 무리 ' + x);
    assert((r.weather || ['']).includes('') && (r.times || ['']).includes(''), w + ' 날씨 · 시간대 조건엔 빈 값이 있어야 한다(계획기가 안 맞으면 비운다)');
  };
  /* 옷 특징 조건(outfit — 2026-11-29 돌 틈에 낀 굽 = heels · 다이빙 = swimsuit)이 있는 사건은 그 특징이 기본인 옷 갈래로 본다 */
  const famFor = r => (r.ofams || [])[0] || (r.outfit ? Object.keys(tree2.outfit_features.defaults).find(f => [].concat(r.outfit).every(x => tree2.outfit_features.defaults[f].includes(x))) : '') || '';
  /* 옷마다 특징(act_* — 2026-12-01)은 그 특징을 다 가진 옷 하나로 본다 */
  const itemFor = r => !r.outfit || famFor(r) ? null : tree.outfits.flatMap(f => f.items.map(i => ({ ofam: f.key, item: i.key }))).find(x => C2.features(t, x.ofam, x.item) && [].concat(r.outfit).every(y => C2.features(t, x.ofam, x.item).includes(y))) || null;
  for (const r of EV) {
    const w = '사건 ' + r.key;
    rowOk(r, w);
    assert(r.ko && HAN.test(r.ko) && r.en && !HAN.test(r.en) && !/[.]$/.test(r.en) && (!r.world || (!HAN.test(r.world) && !/[.]$/.test(r.world))), w + ' 글(영어 칸에 한글 · 끝 마침표 없음)');
    /* 넓은 컷에서 그 장소의 시대로 고를 곳이 하나는 있다 */
    const sub = { types: r.types || [] }, can = C2.allPlaces(t).filter(p => tree2.places[p.key]).some(p => (p.eras || ['now']).some(era => C2.eventOk(t, { place: p.key, era, frame: 'environmental', ofam: famFor(r), ...(itemFor(r) || {}), weather: '', time: '' }, r, sub)));
    assert(can, w + ' — 고를 장소가 없다');
  }
  for (const k of kinds) assert(EV.filter(r => r.kind === k).length >= 3, '종류 ' + k + ' 의 사건이 셋은 돼야 돌려 쓴다');
  for (const o of tree.required.outfits) assert(EV.filter(r => (r.ofams || []).includes(o)).length >= 8, '필수 갈래 ' + o + ' 의 사건');
  /* 무리 사건(types) — 역할 넷 · 세력 넷마다 둘 이상, 다른 장수에겐 안 된다 */
  for (const k of [...ROLES, ...FACTIONS]) assert(EV.filter(r => (r.types || []).includes(k)).length >= 2, '무리 ' + k + ' 사건');
  { const r = EV.find(x => (x.types || []).includes('strategist')), cc = { place: 'street_park', era: 'now', ofam: 'everyday', frame: 'environmental', weather: '', time: '' };
    assert(C2.eventOk(t, cc, r, { types: ['strategist', 'wei', '조조'] }) && !C2.eventOk(t, cc, r, { types: ['general', 'wei', '조조'] }) && !C2.eventOk(t, cc, r, null), '무리가 다르면 무리 사건 안 됨'); }
  /* 틀(event_templates) — {prop} 은 한국어 칸에, {her} 는 영어 칸에. 틀마다 풀린 사건이 있다 */
  assert(TP.length >= 10 && new Set(TP.map(x => x.key)).size === TP.length && TP.every(x => !EV.some(r => r.key === x.key)), '틀 열쇠');
  for (const tp of TP) {
    rowOk(tp, '틀 ' + tp.key);
    assert(/\{prop\}/.test(tp.ko) && /\{her(_gift)?\}/.test(tp.en) && !HAN.test(tp.en), '틀 ' + tp.key);
    const ps = tree2.props.filter(pr => C2.propFits(t, tp, pr));
    assert(ps.length >= 2, '틀 ' + tp.key + ' 에 맞는 소품 ' + ps.length);
    const r = C2.eventRowOf(t, tp.key + '.' + ps[0].key);
    assert(r && r.kind === tp.kind && !/\{/.test(r.en + r.ko), '틀 풀이 ' + tp.key + ' ' + JSON.stringify(r));
  }
  assert(!tree2.props.filter(pr => /^her |\(/.test(pr.en)).some(pr => TP.some(tp => C2.propFits(t, tp, pr))), '그 장수의 물건 · 갑옷 · 긴 설명 소품은 틀에 안 든다(event_prop_skip)');
  assert.equal(C2.eventRowOf(t, 'nope.cup'), null); assert.equal(C2.eventRowOf(t, TP[0].key + '.nope'), null);
  /* 세계 — 오늘의 물건이 드는 사건은 삼국시대 · 판타지의 「세계 안」 컷에 못 든다(eras · worlds · event_modern) */
  const nationPlaces = w => C2.allPlaces(t).filter(p => (p.eras || []).includes('nation') && tree2.places[p.key] && (!p.worlds_only || p.worlds_only.includes(w)));
  for (const k of ['sunscreen_squirt', 'missed_stop', 'jackpot', 'burnt_toast', 'stranded', 'bag_burst', 'ice_cream_drop', 'fireworks_first', 'window_rush', 'lantern_release']) {
    const r = EV.find(x => x.key === k); assert(r, k);
    for (const w of ['samguk', 'fantasy'].filter(w => k !== 'lantern_release' || w !== 'samguk')) assert(!nationPlaces(w).some(p => C2.eventOk(t, { place: p.key, era: 'nation', frame: 'environmental', ofam: (r.ofams || [''])[0], weather: '', time: '' }, r, null) && C.evWorldOk(r, { era: 'nation' }, w)), k + ' 가 ' + w + ' 세계 안에 든다');
  }
  for (const r of EV) if (MODERN.test([r.en, r.world].join(' ')) && !(r.eras && !r.eras.includes('nation'))) assert(!C.evWorldOk(r, { era: 'nation' }, 'samguk') && !C.evWorldOk(r, { era: 'nation' }, 'fantasy'), '오늘의 물건 사건 ' + r.key);
  assert(C.evWorldOk(EV.find(x => x.key === 'window_rush'), { era: 'nation' }, 'mecha') && !C.evWorldOk(EV.find(x => x.key === 'window_rush'), { era: 'nation' }, 'samguk'), 'worlds — 세계 안 컷은 그 세계에만');
  /* 장소마다 고를 사건 — 넓은 컷 기준(아이들 장소 · 동물 돌봄 장소는 계획기가 뺀다) */
  const here = C2.allPlaces(t).filter(p => tree2.places[p.key] && !C2.placeHas(t, p.key).includes('k_kids') && !C2.companionAt(t, p.key)).map(p => EV.filter(r => !r.ofams && !r.types && C2.eventOk(t, { place: p.key, era: (p.eras || ['now'])[0], frame: 'environmental', weather: '', time: '' }, r, null)).length);
  assert(here.filter(n => n >= 1).length / here.length > 0.95 && here.filter(n => n >= 3).length / here.length > 0.8, '장소 대부분에 사건이 셋은 있어야 한다 — ' + here.filter(n => !n).length + ' 곳 없음');
  assert.deepEqual([...C.EVENT_FRAMES], ['environmental', 'full_body', 'three_quarter']);
  /* 사건의 거리(2026-11-30) — 줄 · 틀마다 frames(트리 프레이밍 안, 손 클로즈업 없이, 넓은 셋은 늘 — 가까운 줄은 가슴 위 · 허리 위도, 얼굴 클로즈업은 가슴 위까지 되는 줄만), 가까운 줄 30 ~ 50% */
  const TF = frames.filter(f => f !== 'note'), WIDE3 = ['three_quarter', 'full_body', 'environmental'];
  for (const r of [...EV, ...TP]) {
    const w = '사건 ' + r.key + ' frames ' + r.frames;
    assert(Array.isArray(r.frames) && r.frames.length && new Set(r.frames).size === r.frames.length && r.frames.every(f => TF.includes(f)) && !r.frames.includes('detail'), w);
    assert(WIDE3.every(f => r.frames.includes(f)), w + ' — 넓은 셋은 다 받는다');
    assert(!r.frames.includes('face_close') || r.frames.includes('chest_up'), w + ' — 얼굴 클로즈업 줄은 가슴 위도');
    assert(!r.frames.includes('chest_up') || r.frames.includes('waist_up'), w + ' — 가슴 위 줄은 허리 위도');
    assert(r.not_cosplay === undefined || r.not_cosplay === true, '사건 ' + r.key + ' not_cosplay');
  }
  const closeRows = [...EV, ...TP].filter(r => r.frames.some(f => C.CLOSE_EVENT_FRAMES.includes(f))), share = closeRows.length / (EV.length + TP.length);
  assert(share >= 0.3 && share <= 0.5, '가까운 사건 줄 ' + closeRows.length + ' / ' + (EV.length + TP.length));
  assert(EV.some(r => r.frames.includes('face_close')) && [...EV, ...TP].filter(r => r.frames.includes('face_close')).length <= 15, '얼굴만으로 읽히는 줄은 몇 안 된다');
  assert.deepEqual([...C.CLOSE_EVENT_FRAMES], ['face_close', 'chest_up', 'waist_up']); assert.equal(C.CLOSE_EVENT_MAX, 1);
  /* 표정(2026-12-01 사용자 「이전에 삭제한 눈을 감고 크게 웃는 등의 과도한 표정 등을 덜 써줬으면 해」) — 공통 · 공방 줄 · 틀 모두 웃음 터뜨리기 · 비명 · 입 벌림 · 눈 감김 글 없이, exprs 에 laughing 없이 */
  const LOUD = /laugh|giggl|shriek|scream|squeal|gasp|yell(?!ow)|mouth (wide|open)|eyes (squeezed|shut|closed)|jaw.?drop/i, LOUD_KO = /크게 웃|웃음을 터|터진 웃음|깔깔|폭소|비명|소리 ?지르/;
  for (const r of [...EV, ...TP]) {
    const m = [r.en, r.world || ''].join(' ').match(LOUD) || r.ko.match(LOUD_KO);
    assert(!m, '사건 ' + r.key + ' — 과한 표정 글: ' + (m || [''])[0]);
    assert(!r.exprs.includes('laughing'), '사건 ' + r.key + ' — 표정 laughing');
  }
  /* 세계 안 장소 사건(2026-12-01) — 사건이 가장 적던 세계의 자리(연꽃 호수 · 빗속 다리 · 정령의 샘 · 발진 갑판 · 메카 손바닥 …)마다 그 자리 사건이 하나는 */
  for (const [pl, w, era] of [['nation_lotus_lake', 'samguk', 'nation'], ['nation_rain_bridge', 'samguk', 'nation'], ['nation_sect_gate', 'samguk', 'nation'], ['nation_waterfall_rock', 'samguk', 'nation'], ['nation_spirit_spring', 'fantasy', 'nation'], ['fx_spa', 'fantasy', 'fantasy'], ['fx_marble_bath', 'fantasy', 'fantasy'], ['nation_launch_deck', 'mecha', 'nation'], ['nation_mech_palm', 'mecha', 'nation'], ['nation_orbit_cupola', 'mecha', 'nation'], ['nation_cockpit', 'mecha', 'nation']])
    assert(EV.some(r => (r.places || []).includes(pl) && C.evWorldOk(r, { era }, w) && C2.choices(t, { era, place: pl }, 'ofam', null).some(ofam => C2.eventOk(t, { place: pl, era, ofam, frame: 'environmental', weather: '', time: '' }, r, null))), pl + ' 의 자리 사건');
  /* 코스프레 컷에서 빼는 사건 — 옷을 덮거나 바꾸거나 벗기거나 망치는 것 · 무기 · 모자 · 갑옷 */
  for (const k of ['jacket_drape', 'dress_zip', 'doorbell_rush', 'wet_paint', 'flour_cloud', 'tr_heir_sleeves', 'g_dingfeng_snowball', 'g_hucheer_halberds']) assert(EV.find(r => r.key === k).not_cosplay, k + ' — 코스프레 컷에 안 얹는다');
  const cosSkip = new RegExp(tree2.cosplay_event_prop_skip, 'i');
  for (const k of ['mask', 'wand', 'spellbook', 'practice_sword', 'bow', 'own_weapon', 'gamepad', 'handheld', 'sun_hat', 'helmet']) assert(cosSkip.test(tree2.props.find(p => p.key === k).en), k + ' — 코스프레 컷 틀 사건 소품에서 뺀다');
  for (const k of ['cup', 'book', 'umbrella', 'bouquet']) assert(!cosSkip.test(tree2.props.find(p => p.key === k).en), k + ' — 코스프레 컷 틀 사건 소품');
  /* 순간 not_situ — 상황 노출과 겹치거나 부딪히는 순간(젖음 · 눈 · 비 · 바람 · 옷 · 신발) */
  for (const m of tree2.moments) assert(m.not_situ === undefined || m.not_situ === true, '순간 ' + m.key + ' not_situ');
  for (const k of ['wet_fringe', 'rain_shoulders', 'snow_lashes', 'wind_clothes', 'robe_pool', 'heels_kicked']) assert(tree2.moments.find(m => m.key === k).not_situ, k + ' — 상황 노출 컷엔 안 얹는다');
}

/* 2. 계획기 */
const KEYS = ['조조', '제갈량', '장비', '손권', '초선', '향총'], FULL = [1, 2, 3, 4, 5, 6, 7, 8];   /* 2026-11-30 새 판 여덟 장 */
const distSets = [], actSets = [];   /* 거리 섞기 · 코스프레 컷 사건 · 상황 컷 순간(2026-11-30) — 아래 2c 에서 센다 */
const plans = [], totals = [], planned = [], seen = [];
const FREE_EV = { ofree: 0, gfree: 0, none: 0 };   /* 사건 종류를 받은 자유 설계 칸(옷 자유 · 갈래 자유 — 2026-12-03 묶음마다 한 칸, 씨앗으로 반반) */
let traitN = 0, reqN = 0, tplN = 0, ofN = 0;
for (const key of KEYS) {
  const card = C.cardOf(key), sub = C.subjectOf(card), mine = [];
  assert.deepEqual(sub.types, [card.c.general.role, card.c.general.faction, key, ...Object.keys(TRAITS).filter(k => TRAITS[k].keys.includes(key))], key + ' 무리 — 역할 · 세력 · 장수 · 성정');
  for (const w of card.worlds) {
    card.world = w;
    const res = C.plan(card, FULL, [], { seed: 4, others: mine.slice() }), cuts = res.cuts, tag = key + ' ' + w + ' ';
    distSets.push(cuts); actSets.push({ cuts, sub: C.subjectOf(card), w });
    assert.deepEqual(C.check(cuts, card, [], mine), [], tag + '묶음 규칙');
    const ev = cuts.filter(c => c.event), fk = cuts.filter(c => c.evkind);
    assert(ev.length <= C.EVENT_N && ev.length + fk.length <= C.EVENT_TOTAL, tag + '사건 컷 수 ' + ev.length + ' + ' + fk.length);
    assert(ev.filter(c => C.requiredType(c)).length <= C.REQ_EVENT_MAX, tag + '필수 갈래 컷 사건');
    assert.equal(ev.filter(c => (C.evRow(c.event) || {}).types).length, 1, tag + '인물 사건(무리 · 장수 · 성정)은 꼭 한 장(2026-11-30 — 한 장까지 · 꼭)');
    for (const c of ev) {
      const r = C.evRow(c.event), at = tag + c.n + '번 ';
      assert(r, at + '표에 없는 사건 ' + c.event);
      assert(r.frames.includes(c.frame), at + '사건 컷의 프레이밍은 그 사건의 frames 안 — ' + c.frame + ' / ' + r.frames);
      assert(!c.situ && !c.moment && !c.ofree && c.ofam !== 'costume' && !c.evkind, at + '사건은 상황 노출 · 순간 · 자유 설계 · 무대 의상과 안 겹친다');
      assert(C.evCosplayOk(r, c), at + '게임 코스프레 컷에 옷을 덮거나 바꾸는 사건 · 다른 게임 물건 — ' + c.event);
      assert(C2.eventOk(t, c, r, sub) && C.evWorldOk(r, c, w), at + '그 장소 · 날씨 · 시간대 · 세계에 되는 사건 — ' + c.event + ' @ ' + c.place + ' ' + (c.weather || '-') + ' ' + (c.time || '-'));
      assert(!r.types || r.types.some(x => sub.types.includes(x)), at + '무리 사건은 그 장수에게만 — ' + c.event);
      assert(!c.expr || (r.exprs.includes(c.expr) && !C.EXPR_EVENT_SKIP.includes(c.expr)), at + '표정은 사건의 exprs 에서 — ' + c.expr);
      if (c.era === 'nation' && w !== 'mecha') assert(!MODERN.test([r.en, r.world].join(' ')), at + w + ' 세계 안에 오늘의 물건 — ' + r.en);
      if (r.types) traitN++; if (C.requiredType(c)) reqN++; if (c.event.includes('.')) tplN++; if (r.ofams) ofN++;
      seen.push(C.evFamily(c.event));
    }
    for (const c of fk) assert(c.ofree && kinds.includes(c.evkind) && !c.event, tag + c.n + '번 사건 종류는 자유 설계 칸에만');
    { const of = cuts.filter(x => x.ofree), on = of.filter(x => x.evkind);   /* 2026-12-03 — 자유 설계 칸 둘 가운데 한 칸만 사건 종류(다른 칸은 일상의 한 순간) */
      assert(on.length <= 1, tag + '자유 설계 칸 한 칸만 사건 종류 — ' + of.map(x => x.n + ':' + (x.evkind || '-')));
      FREE_EV[on.length ? (on[0].ofreeFamily ? 'gfree' : 'ofree') : 'none']++; }
    const ks = [...ev, ...fk].map(C.evKind);
    assert.equal(new Set(ks).size, ks.length, tag + '한 묶음 안에서 사건 종류가 안 겹친다 — ' + ks);
    totals.push(ev.length + fk.length); planned.push(ev.length);
    plans.push({ key, w, card: { ...card }, cuts }); mine.push(...cuts);
  }
}
const avg = totals.reduce((a, b) => a + b, 0) / totals.length;
assert(avg >= 0.4 * 7 && avg <= 0.6 * 7 && Math.min(...totals) >= 2, '사건 컷 수는 그대로(2026-11-30 여덟 장에도 일곱 장 때의 2.8 ~ 4.2 장 — 인물 사건 한 장이 그 안에) — ' + totals.join(''));
assert(planned.filter(n => n >= 1).length >= planned.length * 0.8, '계획 장면 사건이 묶음 대부분에 — ' + planned.join(''));
/* 틀 사건 — 2026-12-19 일상컷 반복 줄이기 새 묶음(판 vary)으로 씨앗 4 표본 18 묶음엔 한 장이 됐다(씨앗 4~7 · 72 묶음에서 세면 고치기 전 11 → 뒤 20 — 줄지 않았다). 표본 한 판이라 1 장 이상 */
assert(traitN >= KEYS.length && reqN >= KEYS.length && tplN >= 1, '무리 사건 ' + traitN + ' · 필수 갈래 컷 사건 ' + reqN + ' · 틀 사건 ' + tplN);
assert(new Set(seen).size >= seen.length * 0.8, '사건이 퍼진다 — 서로 다른 사건 ' + new Set(seen).size + ' / ' + seen.length);
/* 꽉 차지 않은 묶음(옛 여섯 장 · 몇 칸만)엔 사건을 안 얹는다 */
{ const card = C.cardOf('관우'); card.world = 'samguk'; assert(!C.plan(card, [1, 2, 3, 4, 5, 6], [], { seed: 2 }).cuts.some(c => c.event || c.evkind), '여섯 칸 계획엔 사건 없음'); }
/* 묶음 규칙이 사건 칸을 본다 */
{ const { card, cuts } = plans.find(p => p.cuts.some(c => c.event)), c = cuts.find(x => x.event), alt = cuts.find(x => !x.event && !x.ofree);
  card.world = plans.find(p => p.cuts === cuts).w;
  const errs = x => C.check(cuts.map(y => y === c ? { ...c, ...x } : y), card, []);
  assert(errs({ event: 'nope_event' }).some(e => /표에 없다/.test(e)), '없는 사건');
  assert(errs({ situ: 'wet' }).some(e => /사건은 자유 설계/.test(e)), '사건 + 상황 노출');
  assert(errs({ expr: 'bored' }).some(e => /표정 bored/.test(e)), '사건에 안 맞는 표정');
  assert(errs({ evkind: 'weather' }).some(e => /사건 종류 weather 는 자유 설계 칸에만/.test(e)), '사건 종류는 자유 설계 칸에만');
  assert(C.check(cuts.map(y => y === alt ? { ...alt, event: c.event } : y), card, []).some(e => /^사건 |^사건 종류 /.test(e) || /안 된다/.test(e)), '같은 사건 두 번 · 넓지 않은 컷의 사건');
  const free = cuts.find(x => x.ofree && !x.evkind) || cuts.find(x => x.ofree), other = [...cuts].map(C.evKind).filter(Boolean)[0];
  if (free && other) assert(C.check(cuts.map(y => y === free ? { ...free, evkind: other } : y), card, []).some(e => /사건 종류/.test(e)), '한 묶음 안 같은 사건 종류');
  { const fresh = kinds.find(k => !cuts.some(y => C.evKind(y) === k)), two = cuts.map(y => y === free && !free.evkind ? { ...free, evkind: fresh } : y);   /* 2026-12-03 — 자유 설계 칸 사건 둘은 새 계획에서 잡고, 옛 묶음(base)은 통과 */
    if (free && !free.evkind && cuts.some(y => y.ofree && y.evkind)) { assert(C.check(two, card, []).some(e => /^사건 있는 자유 설계 칸/.test(e)), '자유 설계 칸 사건 둘');
      assert(!C.check([], card, two.filter(y => y.ofree).map(y => ({ ...y, n: y.n + 20 }))).some(e => /^사건 있는 자유 설계 칸/.test(e)), '옛 묶음 자유 설계 칸 사건 둘은 통과'); FREE_EV.checked = 1; } } }
/* 기록 · --check · 쓴 횟수 — 사건 · 사건 종류가 기록 장면에 남고, 옛 컷으로 읽어도 묶음 규칙을 통과하고, 다른 장수의 쓴 횟수로 센다 */
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-events-'));
  try {
    const p0 = plans.find(p => p.cuts.some(c => c.event) && p.cuts.some(c => c.evkind)), dir = path.join(tmp, p0.key);
    fs.mkdirSync(dir, { recursive: true });
    const card = C.cardOf(p0.key); card.world = p0.w;
    for (const c of p0.cuts) { const rec = C.record(card, p0.w, c); assert.equal(rec.scene.event || '', c.event || '', '기록 장면에 사건'); assert.equal(rec.scene.evkind || '', c.evkind || '', '기록 장면에 사건 종류'); fs.writeFileSync(path.join(dir, `${p0.w}-casual${c.n}.${C.STYLE}-ui.json`), JSON.stringify(rec)); }
    const back = C.oldCuts(dir, card, p0.w);
    assert.deepEqual(back.filter(c => c.event).map(c => c.event).sort(), p0.cuts.filter(c => c.event).map(c => c.event).sort(), '옛 컷으로 읽어도 사건');
    assert.deepEqual(C.check(back.map(c => ({ ...c, old: false })), card, []), [], '--check — 기록 묶음이 규칙을 통과');
    const out = cp.spawnSync(process.execPath, [path.join(ROOT, 'tools/casual-plan.cjs'), p0.key, '--world', p0.w, '--check', dir], { encoding: 'utf8' });
    assert.equal(out.status, 0, '--check 도구 ' + out.stdout.slice(-400));
    assert(/ · 사건 /.test(out.stdout) && / · 사건 종류 /.test(out.stdout), '계획 줄에 사건 · 사건 종류');
    const u = C.sceneUsage(tmp, '');
    assert.equal(Object.values(u.event).reduce((a, b) => a + b, 0), p0.cuts.filter(c => c.event).length, '쓴 횟수 — 사건');
    assert.equal(Object.values(u.evkind).reduce((a, b) => a + b, 0), p0.cuts.filter(c => c.event || c.evkind).length, '쓴 횟수 — 사건 종류(자유 설계 칸까지)');
    /* 쓴 사건은 뒤로 — 같은 장수 · 세계를 그 쓴 횟수로 다시 짜면 앞서 쓴 사건이 덜 나온다 */
    const heavy = { place: {}, event: Object.fromEntries(EV.map(r => [r.key, 0]).concat(p0.cuts.filter(c => c.event).map(c => [C.evFamily(c.event), 50]))) };
    const again = C.plan(card, FULL, [], { seed: 4, usage: heavy }).cuts.filter(c => c.event).map(c => C.evFamily(c.event));
    assert(again.filter(k => heavy.event[k]).length < Math.max(1, p0.cuts.filter(c => c.event).length), '많이 쓴 사건은 뒤로 — ' + again);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

/* 2b. 인물 사건(2026-11-30 — 사용자 「사건을 추가했더니 좀 더 재밌는 장면들이 많이 나오던데, 이걸 다듬고 더 추가하는것도 좋을거 같아」 → 1 ~ 5 마지막, 그 장수 · 그 세계에서 나오는 사건).
   훅 — 장수 열쇠(일화) · 성정 · 재주 무리(표 event_traits — t_wine · t_horse …) · 역할 · 세력. 그 훅이 맞는 장수에게만, 일곱 장 묶음에 한 장까지, 같은 장수의 세 세계는 서로 다른 인물 사건 */
const traitStat = {};
{
  const HAN = /[가-힣]/, TK = Object.keys(TRAITS), EVT = EV.filter(r => r.types);
  assert(TK.length >= 15, '성정 · 재주 무리 ' + TK.length);
  for (const k of TK) {
    const v = TRAITS[k];
    assert(/^t_[a-z]+$/.test(k) && v.ko && HAN.test(v.ko) && v.keys.length >= 2 && new Set(v.keys).size === v.keys.length, '무리 ' + k);
    for (const g of v.keys) assert(GENERALS.includes(g), '무리 ' + k + ' 의 장수 ' + g + ' 가 설계표에 없다');
    assert(EVT.some(r => r.types.includes(k)), '무리 ' + k + ' 를 쓰는 사건이 없다');
  }
  const hookOf = r => r.types.some(x => GENERALS.includes(x)) ? 'key' : r.types.some(x => TRAITS[x]) ? 'trait' : r.types.some(x => ROLES.includes(x)) ? 'role' : 'faction';
  for (const r of EVT) traitStat[hookOf(r)] = (traitStat[hookOf(r)] || 0) + 1;
  assert(EVT.length >= 345 && traitStat.key >= 160 && traitStat.trait >= 150 && traitStat.role >= 16 && traitStat.faction >= 16, '인물 사건 수 ' + JSON.stringify(traitStat));   /* 2026-11-30 개인 사건 늘리기 — 108 → 345(일화 34 → 162 · 성정 42 → 151) */
  /* 개인 사건 늘리기(2026-11-30 사용자 「법정,서서,강유,위연,관평같은 장수들에도 고유일화가 빠져있다니 … 개인 사건부터 더 늘려줘」):
     무리마다 사건 셋 이상, 장수마다 성정 무리 하나 ~ 셋 · 그 장수만의 사건(일화 + 성정) 셋 이상, 이야기가 알려진 장수는 일화(장수 열쇠 훅) */
  { const per = {}, ownOf = {};
    for (const k of TK) assert(EVT.filter(r => r.types.includes(k)).length >= 3, '무리 ' + k + ' 의 사건이 셋은 돼야 그 무리 장수가 세 세계에 다른 사건을 받는다');
    for (const g of GENERALS) {
      const ts = TK.filter(k => TRAITS[k].keys.includes(g));
      assert(ts.length >= 1 && ts.length <= 3, g + ' — 성정 무리 ' + ts.length + ' 개(하나 ~ 셋)');
      per[g] = EVT.filter(r => r.types.includes(g) || r.types.some(x => ts.includes(x))).length; ownOf[g] = EVT.filter(r => r.types.includes(g)).length;
      assert(per[g] >= 3, g + ' — 그 장수만의 사건(일화 + 성정) ' + per[g] + ' 개(셋 이상)');
    }
    for (const g of ['법정', '서서', '강유', '위연', '관평', '장포', '관흥', '관은병', '왕평', '향총', '조조', '주유', '손권', '마초', '황충', '장료', '노식', '채옹'])
      assert(ownOf[g] >= 1, g + ' — 알려진 이야기가 있는데 일화가 없다');
    const withOwn = GENERALS.filter(g => ownOf[g]).length;
    assert(withOwn >= 150, '일화가 있는 장수 ' + withOwn);
    traitStat.min = Math.min(...Object.values(per)); traitStat.withOwn = withOwn; }
  /* 훅이 맞는 장수에게만 — 그 사건이 되는 컷에서, 맞는 장수는 되고 안 맞는 장수는 안 된다. 하이힐 X 사건은 하이힐 옷 갈래(evening)에서 안 된다 */
  const subOf = key => C.subjectOf(C.cardOf(key));
  const SUBS = GENERALS.map(k => ({ k, sub: subOf(k) }));
  for (const r of EVT) {
    const w = '인물 사건 ' + r.key, yes = SUBS.find(x => r.types.some(y => x.sub.types.includes(y))), no = SUBS.find(x => !r.types.some(y => x.sub.types.includes(y)));
    assert(yes && no, w + ' — 맞는 장수 · 안 맞는 장수');
    assert(/\b(she|her)\b/.test(r.en) && r.en.length >= 60, w + ' — 그 사람이 보이는 순간(she · her)');
    const cut = C2.allPlaces(t).filter(p => tree2.places[p.key]).flatMap(p => (p.eras || ['now']).map(era => ({ place: p.key, era, frame: 'environmental', ofam: (r.ofams || [])[0] || '', weather: '', time: '' }))).find(c => C2.eventOk(t, c, r, yes.sub));
    assert(cut, w + ' — 고를 장소가 없다');
    assert(!C2.eventOk(t, cut, r, no.sub) && !C2.eventOk(t, cut, r, { types: [] }), w + ' — 안 맞는 장수(' + no.k + ')에게도 된다');
    if ((r.not_outfit || []).includes('heels')) assert(!C2.eventOk(t, { ...cut, ofam: 'evening' }, r, yes.sub), w + ' — 하이힐 옷에서도 된다');
    if (r.places) assert(r.places.every(p => p[0] === '@' || C2.place(t, p)), w + ' 장소');
  }
  /* 장수의 무리에 성정 무리가 붙는다 */
  assert(subOf('장비').types.includes('t_wine') && subOf('장비').types.includes('t_strong') && subOf('관우').types.includes('t_loyal') && !subOf('관우').types.includes('t_wine'), '장비 — 술 · 괴력, 관우 — 충직(술 무리는 아니다)');
  /* 모든 장수 × 사는 세계가 받을 수 있는 인물 사건이 하나는 있다(2026-11-30 — 여덟 장 묶음엔 꼭 한 장이라, 없으면 계획기가 멈춘다) */
  { const none = [];
    for (const k of GENERALS) { const card = C.cardOf(k); for (const w of card.worlds) { card.world = w; card.g.world = w; if (!C.charEventPossible(card)) none.push(k + ' ' + w); } }
    assert.deepEqual(none, [], '받을 인물 사건이 없는 장수 — 훅을 더한다'); traitStat.cover = GENERALS.length; }
  /* 계획기 — 훅 있는 장수 · 세 세계: 인물 사건은 묶음에 꼭 한 장 · 그 장수에게 맞는 것 · 세 세계가 서로 다르게, 일화 · 성정 사건이 넉넉히 나온다 */
  /* 표본 — 훅 있는 장수 여섯 + 설계표 곳곳의 장수 여덟(성정 무리 없는 장수 · 군웅 · 새 장수 묶음까지, 2026-11-30 인물 사건 꼭 한 장) */
  const spread = GENERALS.filter((k, i) => i % Math.floor(GENERALS.length / 8) === 5).slice(0, 8);
  const extra = ['관우', '화타', '여포', '감녕', '조식', '전위', ...spread].filter((k, i, a) => a.indexOf(k) === i && !KEYS.includes(k)).map(key => {
    const card = C.cardOf(key), mine = [], out = [];
    for (const w of card.worlds) { card.world = w; const cuts = C.plan(card, FULL, [], { seed: 4, others: mine.slice() }).cuts; assert.deepEqual(C.check(cuts, card, [], mine), [], key + ' ' + w + ' 묶음 규칙'); out.push({ key, w, cuts }); mine.push(...cuts); }
    return out;
  }).flat();
  const all = [...plans, ...extra], perKey = {};
  let withEv = 0, own = 0, tot = 0;
  for (const { key, w, cuts } of all) {
    const sub = subOf(key), ty = cuts.filter(c => c.event && (C.evRow(c.event) || {}).types);
    assert.equal(ty.length, 1, key + ' ' + w + ' 인물 사건 ' + ty.length + ' 장(꼭 한 장 — 2026-11-30) — ' + ty.map(c => c.event));
    for (const c of ty) { const r = C.evRow(c.event); assert(r.types.some(x => sub.types.includes(x)), key + ' ' + w + ' — 훅이 안 맞는 인물 사건 ' + c.event); (perKey[key] = perKey[key] || []).push(c.event); tot++; if (hookOf(r) === 'key' || hookOf(r) === 'trait') own++; }
    if (ty.length) withEv++;
  }
  for (const [k, l] of Object.entries(perKey)) assert.equal(new Set(l).size, l.length, k + ' — 세 세계가 같은 인물 사건 ' + l);
  assert.equal(withEv, all.length, '인물 사건이 모든 묶음에 — ' + withEv + ' / ' + all.length);
  assert(own >= tot * 0.6, '그 장수만의 사건(일화 · 성정)이 인물 사건 대부분 — ' + own + ' / ' + tot + '(2026-11-30 개인 사건 늘리기 — 전엔 0.3)');
  /* 묶음 규칙 — 인물 사건 두 장이면 걸린다(인물 사건 컷 하나 + 다른 사건 컷에 그 장수의 다른 인물 사건) */
  { let hit = null;
    for (const p of all) { const a = p.cuts.find(c => c.event && (C.evRow(c.event) || {}).types); if (!a) continue;
      for (const b of p.cuts.filter(c => c.event && !(C.evRow(c.event) || {}).types)) { const r = EVT.find(r => r.key !== a.event && r.kind !== C.evKind(a) && C2.eventOk(t, b, r, subOf(p.key)) && C.evWorldOk(r, b, p.w)); if (r) { hit = { p, b, r }; break; } }
      if (hit) break; }
    assert(hit, '인물 사건 두 장을 지을 후보'); const card = C.cardOf(hit.p.key); card.world = hit.p.w;
    assert(C.check(hit.p.cuts.map(c => c === hit.b ? { ...hit.b, event: hit.r.key, expr: '' } : c), card, []).some(e => /무리 사건 2 장/.test(e)), '인물 사건 두 장 — 묶음 규칙'); }
  traitStat.sets = withEv + '/' + all.length; traitStat.cards = new Set(all.map(x => x.key)).size; traitStat.own = own + '/' + tot; traitStat.traits = TK.length;
}

/* 2c. 사건 컷 거리 섞기 · 코스프레 컷 사건 · 상황 컷 순간(2026-11-30 사용자 「액션이라고 해서 몸 전체가 나오는 구도만 쓰는것도 좀 심심할거 같기한게」 →
   「코스프레컷도 다른 필수컷처럼 전신 장면까지같이 포함시켜주고, 1~3번 추천대로 해줘.」 · 「상황 노출 컷에도 작은 사건 넣어줘」) */
const dist = {};
{
  const CL = C.CLOSE_EVENT_FRAMES, sets = distSets.map((cuts, i) => ({ cuts, card: plans[i].card, w: plans[i].w, key: plans[i].key }));
  for (const key of ['관우', '여포', '화타', '육손', '마초', '감녕']) { const card = C.cardOf(key), mine = [];
    for (const w of card.worlds) { card.world = w; const cuts = C.plan(card, FULL, [], { seed: 9, others: mine.slice() }).cuts; assert.deepEqual(C.check(cuts, card, [], mine), [], key + ' ' + w + ' 묶음 규칙'); sets.push({ cuts, card: { ...card }, w, key }); mine.push(...cuts); } }
  let multi = 0, mixed = 0, closeN = 0, evN = 0, cosN = 0, cosEv = 0, cosWide = 0, cosClose = 0, situN = 0, situMo = 0;
  for (const { cuts, key, w } of sets) {
    const ev = cuts.filter(c => c.event), cl = ev.filter(c => CL.includes(c.frame)), tag = key + ' ' + w + ' ';
    assert(cl.length <= C.CLOSE_EVENT_MAX, tag + '가까운 사건은 묶음에 한 장까지 — ' + cl.map(c => c.frame + ' ' + c.event));
    for (const c of cl) assert(C.evRow(c.event).frames.includes(c.frame), tag + '가까운 사건 줄만 좁은 컷에');
    evN += ev.length; closeN += cl.length; if (ev.length >= 2) { multi++; if (cl.length && cl.length < ev.length) mixed++; }
    assert(cuts.filter(c => c.moment).length <= C.MOMENT_MAX, tag + '순간 한도');
    const cos = cuts.find(C.isCosplayCut); if (cos) { cosN++; if (cos.event) { cosEv++; if (CL.includes(cos.frame)) cosClose++; else cosWide++; assert(C.evCosplayOk(C.evRow(cos.event), cos) && !C.evRow(cos.event).not_cosplay, tag + '코스프레 컷 사건 ' + cos.event); } }
    for (const si of cuts.filter(c => c.situ)) { situN++; assert(!si.event && !si.evkind, tag + '상황 컷에 사건 없음'); if (si.moment) { situMo++; assert(!C.momentNotSitu(si.moment), tag + '상황 컷에 부딪히는 순간 ' + si.moment); } }
  }
  assert(multi >= sets.length * 0.6 && mixed >= multi * 0.75, '사건 둘 이상인 묶음 대부분이 가까운 것 · 넓은 것 섞임 — ' + mixed + ' / ' + multi);
  assert(closeN >= sets.length * 0.5, '가까운 사건 컷 ' + closeN + ' / ' + evN);
  assert(cosN >= sets.length * 0.9 && cosEv >= cosN * 0.2 && cosWide >= 1, '게임 코스프레 컷 사건 ' + cosEv + ' / ' + cosN + '(넓은 ' + cosWide + ' · 가까운 ' + cosClose + ')');
  assert(situN >= 5 && situMo >= 1, '상황 컷 순간 ' + situMo + ' / ' + situN);
  Object.assign(dist, { sets: sets.length, multi, mixed, closeN, evN, cosN, cosEv, cosClose, situN, situMo });
  /* 묶음 규칙 — 가까운 사건 두 장 · 코스프레 컷의 옷 덮는 사건 · 상황 컷의 부딪히는 순간은 걸린다 */
  { const p = sets.find(x => x.cuts.some(c => c.event && CL.includes(c.frame)) && x.cuts.some(c => !c.event && !c.ofree && !c.situ && CL.includes(c.frame) && C.evElig(c)));
    assert(p, '가까운 사건 두 장을 지을 묶음'); const card = { ...p.card, world: p.w }, b = p.cuts.find(c => !c.event && !c.ofree && !c.situ && CL.includes(c.frame) && C.evElig(c));
    const r = [...EV, ...TP].find(r => r.frames.includes(b.frame) && !r.types && !p.cuts.some(c => c.event && (C.evFamily(c.event) === r.key || C.evKind(c) === r.kind)) && C2.eventOk(t, b, r, C.subjectOf(card)));
    if (r) assert(C.check(p.cuts.map(c => c === b ? { ...b, event: r.key, expr: '', moment: '' } : c), card, []).some(e => /가까운 프레이밍 사건 2 장/.test(e)), '가까운 사건 두 장 — 묶음 규칙'); }
  { const p = sets.find(x => x.cuts.some(C.isCosplayCut)), card = { ...p.card, world: p.w }, c = p.cuts.find(C.isCosplayCut);
    assert(C.check(p.cuts.map(x => x === c ? { ...c, event: 'jacket_drape', expr: '' } : x), card, []).some(e => /게임 코스프레 컷에 안 얹는다/.test(e)), '코스프레 컷에 옷 덮는 사건 — 묶음 규칙');
    const si = p.cuts.find(x => x.situ); if (si) assert(C.check(p.cuts.map(x => x === si ? { ...si, moment: 'wet_fringe' } : x), card, []).some(e => /상황 노출 컷에 안 얹는다/.test(e)), '상황 컷에 젖은 앞머리 순간 — 묶음 규칙'); }
  /* 옛 꼴 묶음(넓은 사건만 · 코스프레 컷 사건 없음)은 그대로 맞다 — 가까운 사건을 넓은 다른 사건 없이 지우면(인물 사건이 아니면) 규칙에 새로 걸리는 것이 없다 */
  for (const { cuts, card, w } of sets.slice(0, 6)) { const cc = { ...card, world: w }, base = new Set(C.check(cuts, cc, []));
    const old = cuts.map(c => (CL.includes(c.frame) || C.isCosplayCut(c)) && c.event && !(C.evRow(c.event) || {}).types ? { ...c, event: '', expr: '' } : c);
    assert(C.check(old, cc, []).every(e => base.has(e)), w + ' 옛 꼴 묶음 — ' + C.check(old, cc, [])); }
  /* 지시문 — 코스프레 컷의 코스프레 줄은 사건이 있어도 글자 그대로(사건 줄만 더해진다), 가까운 컷 ACTION 은 다리 · 무게 말 없이, 상황 컷의 상황 줄은 순간이 있어도 그대로 */
  const st = S['default'], mk = (key, w, c) => { const { n, ...sc } = c; return P.buildCasual(D, S, key, sc, { world: w, style: st, tree, tree2, n }); };
  const cosLines = p => p.split('\n').filter(l => /cosplay|^Outfit: /i.test(l) && !/^(EVENT|ACTION|GAZE|EXPRESSION|COMPOSITION):? /.test(l));
  let cosChecked = 0, closeChecked = 0, situChecked = 0;
  for (const { cuts, key, w } of sets) for (const c of cuts) {
    if (c.event && C.isCosplayCut(c)) { const a = mk(key, w, c), b = mk(key, w, { ...c, event: '' }), la = cosLines(a);
      assert(la.length >= 2 && la.every(l => b.split('\n').includes(l)) && cosLines(b).every(l => a.split('\n').includes(l)), key + ' ' + w + ' 코스프레 줄이 사건 때문에 바뀌었다\n' + la.join('\n'));
      assert(/^EVENT — /m.test(a), key + ' 코스프레 컷 EVENT 줄'); cosChecked++; }
    if (c.event) { const a = mk(key, w, c), close = CL.includes(c.frame);
      assert(a.includes(close ? T.CASUAL.eventActionClose : T.CASUAL.eventAction) && !(close && /legs and weight|wide-planted legs/.test(a)), key + ' ' + w + ' ' + c.frame + ' ACTION 줄'); if (close) closeChecked++; }
    if (c.situ && c.moment) { const a = mk(key, w, c), b = mk(key, w, { ...c, moment: '' }), ol = s => (s.match(/^Outfit: .*$/m) || [''])[0];
      assert(a.includes('Small moment: ') && ol(a) === ol(b) && ol(a), key + ' ' + w + ' 상황 컷 순간 — 순간 줄이 더해지고 옷 · 상황 줄은 그대로'); situChecked++; }
  }
  assert(cosChecked >= 1 && closeChecked >= 1, '지시문 — 코스프레 사건 ' + cosChecked + ' · 가까운 사건 ' + closeChecked + ' · 상황 순간 ' + situChecked);
  assert(T.FREE_DESIGN.eventDistance && T.FREE_DESIGN.eventDistance.split(/\s+/).length <= 20, '자유 설계 거리 줄은 스무 낱말까지');
  /* 공방 안 자주 쓴 것(2026-12-03) — 세 번 넘는 것만 · 많은 차례 · 다섯까지, 줄은 Recent 바로 뒤 · 스물다섯 낱말까지(가장 긴 이름 다섯), 사건 줄엔 「삼분의 일」 이 없다 */
  const FDo = T.FREE_DESIGN, wc = t => String(t).split(/\s+/).length, OFTEN_ALL = FDo.oftenMotifs.slice().sort((a, b) => wc(b.en) - wc(a.en)).slice(0, C.OFTEN_MAX).map(m => m.key);
  assert.deepEqual([...C.oftenMotifs(['a paper boat race', 'a relay with confetti', 'ring toss, a tiny boat', 'the boat race final', 'confetti again', 'tea'])], ['race', 'paper_boat'], '세 번 넘는 것만 · 많은 차례');
  assert.equal(C.oftenMotifs(Array(5).fill('race kite balloon lantern bubbles umbrella fireworks')).length, C.OFTEN_MAX, '다섯까지');
  assert(!/third of the frame|wide enough|as above/.test(FDo.event + FDo.eventDistance) && /^Event distance: close .*or wide/.test(FDo.eventDistance), '거리는 거리 줄이 정한다');
  { const x = sets.flatMap(s => s.cuts.map(c => ({ s, c }))).find(o => o.c.ofree && o.c.evkind), a = mk(x.s.key, x.s.w, { ...x.c, often: OFTEN_ALL }), l = (a.match(/^Used often lately in this atelier — .*$/m) || [''])[0];
    assert(l && wc(l) <= 25 && /^Recent scenes to avoid: .*\nUsed often lately/m.test(a) && !/^Used often lately/m.test(mk(x.s.key, x.s.w, x.c)), '자주 쓴 것 줄 — ' + l);
    dist.often = wc(l) + ' / 25 낱말 · 자유 설계 칸 ' + wc(a) + ' 낱말'; }
  Object.assign(dist, { cosChecked, closeChecked, situChecked });
}

/* 3d. 기질(2026-12-03, lib/temper.js — 네 공방 같은 사본) — 계획기(tools/casual-plan.cjs temperCuts)가 반응을 적은 묶음이 장부 check 를 지나고, 사건 컷은 사건 시선 · 표정 줄 대신
   REACTION 한 줄(몸만 — 손은 사건 줄 몫), 사건 글의 기질 말(「with a squeak」 · 「in surprise」 …)은 빠진다. 보통 컷은 손 · 시선 · 표정 줄 대신, 자유 설계 칸은 Temperament 한 줄 */
let tmEv = 0, tmPlain = 0, tmFree = 0;
{
  const WT = load([...LIBS, 'lib/temper.js'].map(f => [f, read(f)])), PT = WT.AtelierPrompt, TM = WT.AtelierTemper.use({ table: JSON.parse(read('data/temper.json')), cast: JSON.parse(read('data/temper-cast.json')) });
  const stT = S['default'], BODY = /^(POSTURE|SUPPORT|RIGHT HAND|LEFT HAND|BOTH HANDS|PROP|LEGS|LOOK-BACK): /m;
  for (const { key, w, card, cuts } of plans) {
    assert.deepEqual(C.check(cuts, { ...card, world: w }, []), [], key + ' ' + w + ' 반응을 적은 묶음도 장부 check');
    const cast = TM.castOf(key), combos = cuts.filter(c => c.reaction).map(c => c.reaction.id);
    assert.equal(new Set(combos).size, combos.length, key + ' ' + w + ' 한 묶음 안 같은 반응 없음 — ' + combos);
    for (const c of cuts) {
      const { n, ...sc } = c, p = PT.buildCasual(D, S, key, sc, { world: w, style: stT, tree, tree2, n }), at = key + ' ' + w + ' ' + n + '번 기질 ';
      if (c.ofree) { assert(c.temper && !c.reaction && P.freeBlockOf(p).split('\n').includes(TM.pairLine(cast)), at + '자유 설계 덩어리 안 Temperament 한 줄'); tmFree++; continue; }
      if (!c.reaction) continue;
      assert(c.temper.base === cast.base && c.reaction.id && c.reaction.ko && c.reaction.en && c.reaction.sit && c.reaction.lead, at + '계획에 기질 · 반응(id · ko · en · sit · lead · gap)');
      const rx = p.match(/^REACTION: .*$/gm) || [];
      assert(rx.length === 1 && rx[0].endsWith('Her face shape and features stay exactly as in the attached image.'), at + 'REACTION 한 줄\n' + p);
      assert(!/^GAZE: /m.test(p) && !/^EXPRESSION: /m.test(p), at + '시선 · 표정 줄은 반응이 대신');
      if (c.event) {
        const r = C.evRow(c.event);
        assert(p.includes(T.CASUAL.eventLine.replace('{event}', TM.stripEvent(r.en, TM.compose(c.reaction.id)))) && /^ACTION: she is caught/m.test(p) && !p.includes('Her face shows what the event makes her feel') && !BODY.test(p) && !p.includes(T.CASUAL.eventGaze) && !p.includes(T.CASUAL.eventExpr.trim()), at + '사건 줄 · 몸 줄 없음 · 사건 시선 · 분명한 표정 꼬리 없음');
        assert(!/\b(hands?|arms?|fists?|fingers?)\b/.test(rx[0].split('. Her face')[0]), at + '사건 반응은 몸만 — ' + rx[0]);
        assert(p.indexOf('REACTION: ') > p.indexOf('ACTION: she is caught'), at + '반응은 ACTION 뒤(사건 시선 자리)');
        tmEv++;
      } else tmPlain++;
    }
  }
  assert(tmEv >= 5 && tmPlain >= 20 && tmFree >= 10, '기질 견본 — 사건 ' + tmEv + ' · 보통 ' + tmPlain + ' · 자유 ' + tmFree);
  /* 기질 말 빼기 — 사건 글이 끊기지 않는다(쉼표 · 줄표 · 접속사로 끝나거나 겹치지 않는다) */
  for (const r of [...EV, ...TP]) { if (!r.en) continue; const x = TM.stripEvent(r.en); assert(x.split(' ').length >= 5 && !/(,\s*,|—\s*$|,\s*$|\bwith\s*[,.]|\band\s*$|\ba\s*$)/.test(x), '기질 말 빼기 ' + r.key + ' — ' + x); }
  assert.equal(TM.stripEvent('she yelps — she is blinking hard behind one raised hand, with a squeak'), 'she yelps', '빼기 견본');
  assert.equal(TM.stripEvent('she spins round in surprise, cheeks pink, with a startled grin'), 'she spins round', '빼기 견본 2');
  /* 기질 말 빼기 3판(2026-12-03 v2 다시 짓기 — 「응 고쳐주고」) — 사건 행(틀 풀이 포함) 모두를 보통 반응 · 눈 감은 반응 두 갈래로 빼고, ACTION 틀의 사건 표정 말도 빼 본다.
     기능어(and · is · she · the …)로 끝나거나, 접속사 뒤 구두점 · 겹친 쉼표 · 겹친 줄표 · 겹친 낱말이 원문보다 늘거나, 원문의 4할 아래로 줄면 안 된다 */
  {
    const FW = /\b(?:and|then|or|but|while|as|is|are|was|were|has|have|had|she|the|a|an|with|to|of|into|toward|towards|at|from|by|for|so|that|its|their)\s*$/i;
    const PUN = [/\b(?:and|then|or|but|while|as|with|she is|is)\s*[,;—.]/gi, /,\s*,/g, /\s,/g, / {2}/g, /—\s*—/g, /,\s*—|—\s*,/g, /^[\s,;—]/g, /[,;—]\s*$/g, /\b(\w+)\s+\1\b/gi];
    const cnt = (re, s) => (s.match(re) || []).length;
    const bad = (o, s) => (FW.test(s) && s.slice(-24) !== o.slice(-24) ? ['끝 ' + s.match(FW)[0].trim()] : []).concat(PUN.filter(re => cnt(re, s) > cnt(re, o)).map(re => re.source), s.length < 0.4 * o.length ? ['짧아짐'] : []);
    const MODES = [['보통', { en: 'she leans in' }], ['눈 감음', { en: 'her eyes half closed with bliss' }]];
    const ROWS3 = tree2.events.map(r => [r.key, r.en]).concat((tree2.event_templates || []).map(x => [x.key, String(x.en).replace(/\{her(?:_gift)?\}/g, 'her lantern')]));
    let n3 = 0;
    for (const [k, en] of ROWS3) for (const [m, rx] of MODES) { if (!en) continue; const s = TM.stripEvent(en, rx), d = bad(en, s); assert(!d.length, '기질 말 빼기 3판 ' + m + ' ' + k + ' [' + d.join(' · ') + '] — ' + s); n3++; }
    const acts = [...fs.readFileSync(path.join(__dirname, '../lib/prompt-spec.js'), 'utf8').matchAll(/"(ACTION: [^"]*Her face shows what the event makes her feel\.[^"]*)"/g)].map(x => x[1]);
    assert(acts.length >= 1, 'ACTION 틀(사건 표정 말)');
    for (const a of acts) { const s = TM.stripAction(a), d = bad(a, s); assert(!s.includes('Her face shows') && !d.length, '사건 표정 말 빼기 [' + d.join(' · ') + '] — ' + s); n3++; }
    const glow = 'the water has started to glow where she touched it — she is crouched at the edge, trailing her fingers through it and staring at the blue light spreading in rings';
    assert.equal(TM.stripEvent(glow, MODES[1][1]), 'the water has started to glow where she touched it — she is crouched at the edge, trailing her fingers through it', '눈 감음 — 「… and staring at」 통째로(끝 and 없음)');
    assert.equal(TM.stripEvent('someone has called out that her costume looks real — she has stopped mid-step and is glancing down at it, the corner of her mouth lifting', MODES[1][1]), 'someone has called out that her costume looks real — she has stopped mid-step', '눈 감음 — 「and is …」 통째로(끝 is 없음)');
    assert.equal(TM.stripEvent('the lantern has just flickered on — she is staring at the lantern', { en: 'her eyelids droop shut' }), 'the lantern has just flickered on', '눈 감음 — 응시 절 빼기');
    assert(/staring at/.test(TM.stripEvent('she is staring at the lantern', { en: 'her eyelids droop shut' })), '응시가 사건 글 거의 전부면 남긴다');
    assert(/all looking up at her/.test(TM.stripEvent('the pigeons have gathered round her feet, all looking up at her', MODES[1][1])), '둘레 것들(all · everyone)의 응시는 그대로');
    console.log('  기질 말 빼기 3판 — ' + n3 + '번(사건 ' + ROWS3.length + ' × 보통 · 눈 감음 + ACTION 틀 ' + acts.length + ') 끊김 0');
  }
  /* 반응 없는 사건 컷의 표정(3판 — pkm 핑복 11번) — 그 사건 줄 exprs 안에서 고르거나 비운다(앞 반응이 남긴 표정 그대로 두지 않는다) */
  {
    const ev3 = tree2.events.filter(r => (r.exprs || []).length >= 2).slice(0, 16), cuts3 = ev3.map((r, i) => ({ n: i + 1, event: r.key, expr: '__old' }));
    TM.assignCuts({ cast: { base: 'cheerful', second: '' }, cuts: cuts3, seed: 'ev-expr-3', tree2, eventRowOf: k => ev3.find(r => r.key === k) || null });
    const bare = cuts3.filter(x => !x.reaction);
    assert(bare.length >= 2 && bare.every(x => x.expr === '' || ev3.find(r => r.key === x.event).exprs.includes(x.expr)), '반응 없는 사건 컷 표정은 사건 줄 exprs 안 — ' + JSON.stringify(bare.map(x => [x.event, x.expr])));
  }
}
/* 3. 지시문 — 화풍 꼴마다(줄 꼴 · 2.5 API · 짧은 판 · 칸 꼴 · 자연판). 사건 컷 · 자유 설계 칸 · 보통 컷 */
const BODY = /^(POSTURE|SUPPORT|RIGHT HAND|LEFT HAND|BOTH HANDS|PROP|LEGS|LOOK-BACK|Small moment): /m;
const styleKeys = [S['default'], 'api25', ...Object.keys(S.styles)].filter((k, i, a) => S.styles[k] && a.indexOf(k) === i);
const forms = {};
for (const { key, w, cuts } of plans) {
  for (const st of styleKeys) {
    const make = c => { const { n, ...sc } = c; return P.buildCasual(D, S, key, sc, { world: w, style: st, tree, tree2, n }); };
    for (const c of cuts) {
      const p = make(c), at = key + ' ' + w + ' ' + c.n + '번 ' + st + ' ';
      /* 무늬(2026-11-29 「1~5 다 해줘」 4) — 옷 색 줄(「 — in … ; the outfit colour」)에 「with <무늬>」 */
      { const o = c.ostyle && tree2.outfit_style.axes.pattern.options.find(y => y.key === c.ostyle.pattern), m = p.match(/ — in ([^;\n]*); the outfit colour reads clearly/);
        if (m && o && o.en && c.color !== 'pattern') assert(m[1].endsWith(' with ' + o.en) || m[1].endsWith(' and ' + o.en), at + '옷 색 줄에 무늬 — ' + m[1]);
        if (m && o && !o.en) assert(!tree2.outfit_style.axes.pattern.options.some(y => y.en && m[1].endsWith(y.en)), at + '민무늬엔 무늬 글 없음'); }
      if (c.event) {
        const r = C.evRow(c.event);
        forms[st] = (forms[st] || 0) + 1;
        assert(p.includes(T.CASUAL.eventLine.replace('{event}', r.en)) && p.includes(C.CLOSE_EVENT_FRAMES.includes(c.frame) ? T.CASUAL.eventActionClose : T.CASUAL.eventAction), at + 'EVENT · ACTION 줄\n' + p);
        assert(!BODY.test(p), at + '사건 컷엔 자세 · 받침 · 손 · 소품 · 다리 · 돌아보기 · 순간 줄이 없다 — ' + (p.match(BODY) || [''])[0]);
        const gz = p.match(/^GAZE: .*$/gm) || [];
        assert(gz.length === 1 && gz[0] === T.CASUAL.eventGaze, at + '시선 줄은 사건 시선 하나 — ' + gz);
        assert(/^COMPOSITION: /m.test(p) && /^Place: /m.test(p) && /^Outfit/m.test(p), at + '장소 · 옷 · 구도 줄은 그대로');
        assert(c.frame !== 'environmental' || p.includes(T.CASUAL.eventWide), at + '환경 컷은 인물이 삼분의 일까지');
        assert(!r.world || p.includes(r.world), at + '주변의 반응(world)');
        if (/^EXPRESSION: /m.test(p)) assert(p.includes(T.CASUAL.eventExpr.trim()) && !/Show it mildly|Keep it subtle and natural|lips softly closed/.test((p.match(/^EXPRESSION: .*$/m) || [''])[0]), at + '사건 컷 표정은 분명하게');
        if (!c.expr) assert(!/^EXPRESSION: /m.test(p), at + '표정 줄은 사건에 맞는 표정이 있을 때만');
      } else if (c.evkind) {
        const kd = KD.find(k => k.key === c.evkind), line = T.FREE_DESIGN.event.replace('{kind}', kd.en), blk = P.freeBlockOf(p);
        assert(blk && blk.split('\n').includes(line) && blk.split('\n').includes(T.FREE_DESIGN.eventDistance), at + '자유 설계 덩어리 안에 사건 종류 주문 · 거리 줄\n' + (blk || p).slice(0, 1500));
        assert(!/^EVENT — /m.test(p) && !/^ACTION: she is caught/m.test(p), at + '자유 설계 칸엔 EVENT 줄 없음');
      } else {
        assert(!/^EVENT — /m.test(p) && !/^ACTION: she is caught/m.test(p) && !p.includes(T.CASUAL.eventGaze) && !p.includes(T.CASUAL.eventExpr.trim()) && !/^Event \(required/m.test(p), at + '보통 컷엔 사건 줄 없음');
        if (!c.ofree && c.posture && C2.posture(t, c.posture) && !/^Create ONE finished illustration/.test(p)) assert(/^POSTURE: /m.test(p) || /POSTURE: /.test(p), at + '보통 컷은 자세 줄 그대로');
      }
      /* 사건 칸을 지우면 사건 없는 지시문 — 사건 줄만 바뀐다 */
      if (c.event || c.evkind) { const q = make({ ...c, event: '', evkind: '' }); assert(!/^EVENT — |^Event \(required/m.test(q), at + '사건 칸을 비우면 사건 줄 없음'); }
    }
  }
}
assert(Object.keys(forms).length >= 5, '화풍 꼴 여럿에서 사건 컷 — ' + Object.keys(forms).join(' · '));
/* 구조형(GPT 세션 — lib/prompt-gpt.js)도 사건 줄을 칸으로 옮긴다 */
{ const G = require('../lib/prompt-gpt.js'), { key, w, cuts } = plans.find(p => p.cuts.some(c => c.event)), c = cuts.find(x => x.event), { n, ...sc } = c;
  const lg = Object.keys(S.styles).find(k => { const r = S.styles[k], v = (r.versions || []).find(x => x.v === r.current) || {}; return !v.legacy25 && !v.casualLegacy && !v.casualNatural && !P.casualShortOn(S, k) && !P.sectionsOn(S, k, 'casual'); });
  if (lg) { const g = G.casual(P.buildCasual(D, S, key, sc, { world: w, style: lg, tree, tree2, n }), {}); assert.deepEqual(g.unknown, [], '구조형 — 못 옮긴 줄'); assert(/\* Action: Event — /.test(g.text), '구조형 Action 칸에 사건'); } }
/* --against <커밋> — 그 커밋의 조립부로 지은 지시문과 사건 없는 컷이 같다(바꾼 날의 증명) */
const ai = process.argv.indexOf('--against');
if (ai > 0) {
  const sha = process.argv[ai + 1], old = load(LIBS.map(f => [f, cp.execFileSync('git', ['show', sha + ':' + f], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 })])).AtelierPrompt;
  let n = 0;
  for (const { key, w, cuts } of plans) for (const st of Object.keys(S.styles)) for (const c of cuts) {
    const { n: cn, ...sc } = c, plain = { ...sc }; delete plain.event; delete plain.evkind;
    const a = P.buildCasual(D, S, key, plain, { world: w, style: st, tree, tree2, n: cn }), b = old.buildCasual(D, S, key, plain, { world: w, style: st, tree, tree2, n: cn });
    assert.equal(a, b, key + ' ' + w + ' ' + cn + ' ' + st + ' — 사건 없는 지시문이 ' + sha + ' 와 다르다'); n++;
  }
  console.log('  --against ' + sha + ': 사건 없는 지시문 ' + n + ' 개가 글자 하나 안 바뀌었다');
}
/* 옷 활동 특징 사건(2026-12-01 — 옷마다 사건이 거의 안 뽑혔다) — 그 옷에 맞는 act_* 사건이 있는 공통 사건 컷의 셋에 하나 이상이 그 사건 */
const act = { n: 0, tag: 0, item: 0 };
for (const { cuts, sub, w } of actSets) for (const c of cuts) { const r = c.event && C.evRow(c.event); if (!r || r.types || !C.actFits(c, sub, w)) continue; act.n++; if (C.actTier(r)) act.tag++; if (C.actTier(r) === 2) act.item++; }
assert(act.n >= 4 && act.tag / act.n >= 0.3, '옷 활동 특징 사건 ' + act.tag + ' / ' + act.n);
assert.equal(C.actTier(EV.find(r => r.key === 'wear_ball_spin')), 2); assert.equal(C.actTier(EV.find(r => r.key === 'fam_ev_stairs_hem')), 1); assert.equal(C.actTier(EV.find(r => r.key === 'downpour_dash')), 0);
assert(FREE_EV.ofree && FREE_EV.gfree && FREE_EV.checked, '사건 종류 칸은 옷 자유 · 갈래 자유 둘 다 나오고 check 가 둘을 잡는다 — ' + JSON.stringify(FREE_EV));
console.log('  기질 — 사건 컷 반응 ' + tmEv + ' · 보통 컷 반응 ' + tmPlain + ' · 자유 설계 칸 ' + tmFree);
console.log('PASS 일상컷 사건: 사건 ' + EV.length + '개(무리 ' + EV.filter(r => r.types).length + ' · 필수 갈래 ' + EV.filter(r => r.ofams).length + ') · 틀 ' + TP.length + ' · 종류 ' + kinds.length +
  ' · 인물 사건(장수 일화 ' + traitStat.key + ' · 성정 ' + traitStat.trait + '(무리 ' + traitStat.traits + ') · 역할 ' + traitStat.role + ' · 세력 ' + traitStat.faction + ' — 묶음 ' + traitStat.sets + ' · 일화 · 성정 ' + traitStat.own + ', 묶음에 꼭 한 장(장수 ' + traitStat.cards + ' 명 표본) · 받을 인물 사건 — 장수 ' + traitStat.cover + ' 명 모두 · 장수마다 그 장수만의 사건 ' + traitStat.min + ' 개 이상 · 일화 있는 장수 ' + traitStat.withOwn + ' · 세 세계 서로 다르게)' +
  ' · 자유 설계 칸 사건 옷 자유 ' + FREE_EV.ofree + ' · 갈래 자유 ' + FREE_EV.gfree + ' · 없음 ' + FREE_EV.none + ' · 자주 쓴 것 줄 ' + dist.often + ' · 거리 섞기(묶음 ' + dist.sets + ' — 사건 컷 ' + dist.evN + ' 중 가까운 ' + dist.closeN + ' · 사건 둘 이상 ' + dist.multi + ' 중 섞임 ' + dist.mixed + ') · 코스프레 컷 사건 ' + dist.cosEv + '/' + dist.cosN + '(가까운 ' + dist.cosClose + ') · 상황 컷 순간 ' + dist.situMo + '/' + dist.situN + ' · 옷 활동 특징 사건 ' + act.tag + '/' + act.n + '(옷마다 ' + act.item + ')' +
  ' · 장수 ' + KEYS.length + ' × 세계 계획(계획 장면 사건 ' + planned.join('') + ' · 모두 ' + totals.join('') + ' — 평균 ' + avg.toFixed(1) + '/8 · 무리 ' + traitN + ' · 필수 ' + reqN + ' · 틀 ' + tplN + ') · 묶음 규칙 · 기록 · --check · 쓴 횟수 · 지시문(화풍 ' + Object.keys(forms).length + ' 꼴 — EVENT · ACTION · 사건 시선 · 분명한 표정 · 주변 반응 · 자유 설계 사건 종류 · 보통 컷 그대로)');
