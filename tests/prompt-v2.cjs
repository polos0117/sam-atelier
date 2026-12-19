/* 프롬프트 v2 — 지시문 조립 검사(lib/prompt-sam.js). node tests/prompt-v2.cjs
   - 실루엣 표 · 장수 설계 실루엣 분배, kv · 칸 꼴 · 짧은 판 · 2.5 API 판 꼴, 무리 색, 기본 화풍 그대로
   - 구조판(buildStruct · glossy_plain · glossy_kv · anime_kv · 프롬프트 v2 탭)은 2026-11-11 지웠다(사용자 「구조판은 지워줘」) */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const R = path.join(__dirname, '..'), ctx = { window: {}, console }; vm.createContext(ctx);
for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx);
const P = ctx.window.AtelierPrompt, T = ctx.window.AtelierSpec;
/* 의상 디테일 칸 채우기(2026-11-29) — 고른 실루엣과 안 부딪치고 부위가 다른 둘, 우리 짝(1안 · 2안)이 아닌 것 */
const detFor = (fo, w, sil, skip) => { const nd = x => String(x).replace(/[.;:]+$/, '').trim(), sk = (T.SILHOUETTES[w].find(x => nd(x.en) === nd(sil)) || {}).key, rows = fo.detRows.filter(r => !(r.not_with || []).includes(sk));
  for (const a of rows) for (const b of rows) { const pr = [a.key, b.key].sort().join('|'); if (a.part !== b.part && !fo.detPairs.includes(pr) && pr !== skip) return nd(a.en) + '; ' + nd(b.en); } };
const D = JSON.parse(fs.readFileSync(path.join(R, 'data/sam-design.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(R, 'data/style.json'), 'utf8')), SS = JSON.parse(JSON.stringify(S)), SX = JSON.parse(JSON.stringify(S)); S.sections = false; SS.sections = false; S.worldShort = false;   /* SX — 칸 꼴 정리판(2026-11-10) 검사용, 판 그대로. 아래 옛 꼴 검사는 sections 를 끄고 본다 */ /* */   /* 긴 세계 그림 꼴 검사 — 짧은 꼴(2026-11-08 기본)은 SS 로 따로 본다 */
for (const [w, list] of Object.entries(T.SILHOUETTES)) { assert(list.length >= 10, w + ' 실루엣 갈래'); assert.equal(new Set(list.map(m => m.key)).size, list.length, w + ' 실루엣 열쇠 겹침'); for (const m of list) assert(m.ko && m.kot && m.en, w + ' 실루엣 ' + m.key); }
/* 장수 설계 실루엣 — 모든 장수 · 세계에 표의 값, 갈래마다 고르게(tools/sil-spread.py — 사용자 2026-11-06 「장수마다 고르게 분배하자」).
   2026-11-29 세계컷 확장(새 실루엣 여덟씩) — 그린 장수 1안은 그대로라 1안만으로는 고를 수 없다: 1안 · 2안을 합쳐 고르게(차 4 까지), 새 갈래도 1안에 한 번은 */
for (const [w, list] of Object.entries(T.SILHOUETTES)) { const cnt = Object.fromEntries(list.map(m => [m.key, 0])), c1 = Object.fromEntries(list.map(m => [m.key, 0]));
  for (const g of D.generals) { const k = ((g.worlds || {})[w] || {}).sil; assert(k in cnt, g.key + ' ' + w + ' 설계 실루엣 ' + k); cnt[k]++; c1[k]++;
    const k2 = ((((g.look.alt || {}).worlds || {})[w]) || {}).sil; if (k2) { assert(k2 in cnt, g.key + ' ' + w + ' 2안 실루엣 ' + k2); cnt[k2]++; } }
  const v = Object.values(cnt); assert(Math.max(...v) - Math.min(...v) <= 4 && Math.min(...Object.values(c1)) > 0, w + ' 실루엣 고르게(1안 · 2안) ' + JSON.stringify(cnt)); }
/* kv_jp_mobile(2026-11-06 사용자 「이것도 옮겨줘」) — 일본 리얼 모바일게임 지시문 꼴: 머리말 · STYLE · ANATOMY 는 그 글, 인물 · 옷 · 장면은 설계표에서. 칸이 다 차고, 공용 줄의 WORLD 칸 이름은 바꿔 적는다 */
/* kv_jp_paint(같은 날 사용자 「이거 화풍추가」) — 일본 유화풍 지시문 꼴, ANATOMY AND FINISH */
for (const [sk, anat] of [['kv_jp_mobile', 'ANATOMY: Exactly one head'], ['kv_jp_paint', 'ANATOMY AND FINISH: One head'], ['kv_anime_gloss', 'ANATOMY AND FINISH: One head']]) { const jv = S.styles[sk].versions.find(v => v.v === S.styles[sk].current); let nj = 0;
  for (const key of P.cards(D)) for (const w of ['samguk', 'fantasy', 'mecha']) { const p = P.build(D, S, key, w, { style: sk });
    assert(p.startsWith('Use case: stylized-concept.') && p.includes(jv.section1) && p.includes('\n\n' + anat) && p.includes('COMPOSITION AND SCENE: Single vertical 2:3'), key + ' ' + w + ' ' + sk + ' 꼴');
    assert(!/\{\w+\}|undefined|WORLD describes/.test(p), key + ' ' + w + ' ' + sk + ' 빈 칸'); nj++; }
  console.log('PASS ' + sk + ': ' + nj + '장'); }
/* kv_cgi_hikey(2026-11-08 「스타일, 조명, 피부, 카메라」) — 사마의 지시문의 네 칸, 피부색은 장수 설계값({skin})을 지킨다 */
{ let nh = 0;
  for (const key of P.cards(D)) for (const w of ['samguk', 'fantasy', 'mecha']) { const p = P.build(D, S, key, w, { style: 'kv_cgi_hikey' }), g = D.generals.find(x => x.key === key);
    assert(p.includes('\nSKIN COLOUR AND RENDERING:\nHer own skin tone — ') && p.includes('\n\nLIGHTING AND COLOUR:\n') && p.includes('\n\nCAMERA AND COMPOSITION:\n'), key + ' ' + w + ' cgi 칸');
    assert(!/\{\w+\}|undefined|rosy porcelain|late-afternoon/.test(p), key + ' ' + w + ' cgi 빈 칸 · 사마의 전용 말'); nh++; }
  assert(/Her own skin tone — bronze-brown skin —/.test(P.build(D, S, '맹획', 'samguk', { style: 'kv_cgi_hikey' })), '맹획 피부색 그대로');
  /* 일상컷 묶음(casualKit) — STYLE 은 화풍 글, FACE 끝에 설계 얼굴, SKIN · LIGHT 는 피부색 칸 · 하이키, BODY LINE 은 그대로 */
  { const Cp = require('../tools/casual-plan.cjs'), card = Cp.cardOf('맹획'); card.world = 'samguk'; const cut = Cp.plan(card, [1], [], { seed: 5 }).cuts[0], { n, ...sc } = cut;
    const tr = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree.json'), 'utf8')), tr2 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree-v2.json'), 'utf8'));
    const SC0 = JSON.parse(JSON.stringify(S)); SC0.styles.kv_cgi_hikey.versions[0].casualShort = false;   /* 옛 꼴(일상컷 묶음) 검사 — 짧은 꼴이 기본이 된 뒤(2026-11-08)엔 판을 끄고 본다 */
    const cp = P.casualRecord(D, SC0, '맹획', sc, { world: 'samguk', style: 'kv_cgi_hikey', tree: tr, tree2: tr2 }, n).prompt, K = S.styles.kv_cgi_hikey.versions[0].casualKit;
    assert(P.casualRecord(D, S, '맹획', sc, { world: 'samguk', style: 'kv_cgi_hikey', tree: tr, tree2: tr2 }, n).prompt.includes('\n\nStyle: High-end cinematic character CGI'), 'cgi 짧은 일상컷 — 화풍 단락');
    assert(cp.includes('STYLE: ' + K.style) && !/keep the attached image's rendering exactly/.test(cp), 'cgi 일상컷 STYLE 은 화풍 글');
    assert(/SKIN: her own skin tone — bronze-brown skin —/.test(cp) && cp.includes(K.light) && !cp.includes(T.CASUAL.faceLight), 'cgi 일상컷 피부색 칸 · 하이키');
    assert(/Her designed face, exactly as in the attached image: /.test(cp) && !/Do not add skin texture, pores/.test(cp) && cp.includes(T.CASUAL.bodyLine), 'cgi 일상컷 설계 얼굴 · 몸 라인'); }
  console.log('PASS kv_cgi_hikey: ' + nh + '장'); }
/* kr_promo_hikey v1 = 옛 kr_mmorpg v6(2026-11-08 「이렇게 수정해줘」, 같은 날 새 열쇠로 — 옛 kr_mmorpg 그림과 안 겹치게) — 세계 그림에 강한 림 · high contrast 없고, 끝에 피부색 · 조명 · 카메라 칸(설계 피부색) */
assert.equal(S.styles.kr_mmorpg.current, 'v4', 'kr_mmorpg 는 옛 그림(v1~v4) 판');
{ for (const key of P.cards(D)) for (const w of ['samguk', 'fantasy', 'mecha']) { const p = P.build(D, S, key, w, { style: 'kr_promo_hikey' });
    assert(!/strong rim light|high contrast/.test(p) && /\n\nSKIN COLOUR AND RENDERING:\nHer own skin tone — /.test(p) && /\n\nLIGHTING AND COLOUR:\n/.test(p) && /\n\nCAMERA AND COMPOSITION:\n/.test(p) && !/\{\w+\}|undefined/.test(p), key + ' ' + w + ' 프로모 v6'); }
  assert(/Her own skin tone — bronze-brown skin —/.test(P.build(D, S, '맹획', 'samguk', { style: 'kr_promo_hikey' })), '프로모 v6 맹획 피부색'); }
/* 메카 과감 노출은 네 곳 가운데 장수마다 두 곳만(2026-11-08 「랜덤적으로 몇 군데만」) — 같은 장수는 늘 같은 두 곳, 조합 여섯이 다 쓰인다. 가슴 창은 고른 안의 가슴 재단으로 바뀐 글(2026-12-09) */
{ const MW = T.WORLDS.find(w => w.key === 'mecha'), combos = new Set();
  for (const key of P.cards(D)) { const op = P.exposureOpenOf(key, 'mecha'); assert.equal(op.length, 2, key + ' 메카 열린 곳 둘');
    assert.deepEqual(P.exposureOpenOf(key, 'mecha'), op, key + ' 같은 장수는 같은 곳'); combos.add(op.map(o => o.key).join('+'));
    const ex = (P.build(D, S, key, 'mecha', { style: 'kr_promo_hikey' }).match(/^EXPOSURE \(bold\):.*$/m) || [''])[0];
    assert(ex.includes('in only these places') && op.every(o => ex.includes(P.chestCut(o.en, P.chestOf(D, key, 'mecha')))) && MW.exposureOpen.filter(o => !op.includes(o)).every(o => !ex.includes(o.en)), key + ' 메카 노출 줄 — 고른 두 곳만'); }
  assert.equal(combos.size, 6, '메카 열린 곳 조합 여섯이 다 쓰인다'); }
/* 군웅 무리별 세력색(2026-11-05) — 무리 palette · 메카 설계가 지시문에. 무리 색이 없으면(그 밖의 제후) 군웅 색 */
{ const qun = D.factions.find(f => f.key === 'qun');
  for (const cp of qun.camps) { const g = D.generals.find(x => x.camp === cp.key); if (!g) continue;
    const want = g.palette ? g.palette.en : cp.palette ? cp.palette.en : qun.palette.en;   /* 그 밖의 제후는 군웅록 대표 세력 색(장수 palette, 2026-11-12) */
    /* 장수마다 변주(2026-11-30) — 주색 · 금속 자리만 바뀌고 무리 색의 나머지 낱말은 그대로 */
    const F = T.PALETTE.families[(g.look.palette_personal || {}).family], keep = F ? want.split(/,\s*|\s+and\s+/).filter((x, i) => i !== F.main && i !== F.metal) : [want];
    for (const w of ['samguk', 'mecha']) { const p = P.build(D, S, g.key, w, { style: S['default'] }); assert(keep.every(x => p.includes(x)), g.key + ' ' + w + ' 무리 색'); }
    if (cp.mecha) assert(P.build(D, S, g.key, 'mecha', { style: S['default'] }).includes(cp.mecha.design), g.key + ' 무리 메카 설계'); } }
/* 군웅록 덧색(2026-11-12) — 거쳐 온 세력 색이 주색 뒤에, 관우는 조위 덧색 없음. 2026-11-30 지금 이력으로 다시(장료 동탁 · 여포 — 고침 표) */
{ const by = k => P.build(D, S, k, 'samguk', { style: S['default'] });
  assert(/with small accents of [^.]*\(the Sima Jin\)/.test(by('사마의')), '사마의 진 덧색');
  assert(/accents of [^.]*\(Dong Zhuo\), [^.]*\(Zhang Xiu\)/.test(by('가후')), '가후 동탁 · 장수 덧색');
  assert(/accents of [^.]*\(Dong Zhuo\), [^.]*\(Lü Bu\)/.test(by('장료')), '장료 동탁 · 여포 덧색(고침 표 이력)');
  assert(!/with small accents/.test(by('관우')), '관우 덧색 없음');
  assert(!/with small accents/.test(by('제갈량')), '한 세력만 거친 장수는 그대로'); }
/* 갑옷색 변주(2026-11-30 「다 같은 색 장수들이 많아지면 클론 느낌이 나서」 → 「1안에도 적용해줘」) — 1안 · 2안 색 줄이 세력 계열 shade · 금속 · 덧색 하나로 다르고,
   세력의 나머지 낱말은 그대로, 세력 안 두 장수가 같은 색 줄이 아니다. 손으로 정한 색(초선)은 그대로 */
{ const PL = T.PALETTE, seen = {}; let n = 0;
  for (const g of D.generals) for (const v of [1, 2]) {
    const pp = v === 1 ? g.look.palette_personal : (g.look.alt || {}).palette_personal, pal = P.paletteOf(P.designWithPick(D, g.key, 'samguk', v), g.key, 'samguk');
    if (!pp) { assert(g.palette && !g.palette.why && pal.startsWith(g.palette.en), g.key + ' 변주 없는 장수는 손으로 정한 색만'); continue; }
    const F = PL.families[pp.family], sh = F.shades.find(x => x.key === pp.shade), mt = PL.metals.find(x => x.key === pp.metal), ac = PL.accents.find(x => x.key === pp.accent);
    assert(pal.startsWith(sh.en + ', ') && pal.includes(', ' + mt.en + ' trim and a touch of ' + ac.en) && !/\./.test(pal), g.key + ' ' + v + '안 색 줄 꼴 — ' + pal);
    const fk = pp.family + '|' + pal.replace(/, with small accents.*$/, ''); assert(!seen[fk], g.key + ' ' + v + '안 색 줄이 ' + seen[fk] + ' 와 같다'); seen[fk] = g.key + ' ' + v + '안'; n++;
    const p = P.build(P.designWithPick(D, g.key, 'samguk', v), S, g.key, 'samguk', { style: S['default'] }); assert(p.includes(pal + '.'), g.key + ' ' + v + '안 지시문 색 줄'); }
  const SC = JSON.parse(fs.readFileSync(path.join(R, 'data/style.json'), 'utf8')), b1 = P.build(D, SC, '조조', 'samguk', { style: SC['default'] }), b2 = P.build(P.designWithPick(D, '조조', 'samguk', 2), SC, '조조', 'samguk', { style: SC['default'] });
  assert(/\nColours: [^\n]*black lacquer, ivory white/.test(b1) && /\nColours: [^\n]*black lacquer, ivory white/.test(b2) && b1.match(/\nColours: [^\n]*/)[0] !== b2.match(/\nColours: [^\n]*/)[0], '조조 1안 · 2안 — 위 색은 그대로, 줄은 다르다(칸 꼴 Colours 줄)');
  console.log('PASS 갑옷색 변주: ' + n + '줄 — 세력 계열 shade · 금속 · 덧색, 세력 안 겹침 없음 · 초선 그대로'); }
/* 기본 화풍은 그대로 */
const k0 = P.cards(D)[0];
assert(/^CONCEPT: /.test(P.build(D, S, k0, 'mecha', { style: 'kr_mmorpg' })), 'kr_mmorpg 는 영어 지시문 그대로');
/* 기준 판 kv_kmmo_lock(2026-11-05 기본) — 영문 네 칸, 1절 고정, 얼굴 · 헤어는 세 세계 같은 값, 흔들리는 값은 바꿔 끼움, 손에는 지정한 물건만 */
{ assert(S.styles[S['default']], '기본 화풍이 표에 있다');   /* 기본은 kr_mmorpg(2026-11-08 「mmorpg 프로모로 기본 화풍」) — kv 꼴 검사는 그 앞 기본 kv_kmmo_23d 로 */
  const KVK = 'kv_kmmo_23d', KV0 = S.styles[KVK], kv = KV0.versions.find(v => v.v === KV0.current); assert.equal(kv.format, 'kv');
  assert(/GENRE LOCK/.test(kv.section1) && /Korean MMORPG/.test(kv.section1) && !/anime|gacha|JP/i.test(kv.section1), '1절 — 한국 MMORPG + 장르 고정, 애니 낱말 없음');
  let nk = 0;
  for (const key of P.cards(D)) { const ps = ['samguk', 'fantasy', 'mecha'].map(w => P.build(D, S, key, w, { style: KVK }));
    const face = ps.map(p => { const i = p.search(/A (?:small, )?refined, beautiful/), j = p.indexOf(kv.s3.split('{')[0]); return i >= 0 && j > i ? p.slice(i, j) : ''; });   /* 얼굴부터 2절 끝까지 — 세 세계 같다(성정 줄은 세계 덧줄이 있어 뺀다) */
    assert(face[0] && face[0] === face[1] && face[1] === face[2], key + ' 세 세계 같은 얼굴 · 헤어');
    for (const p of ps) { assert(p.startsWith(kv.head.split('{')[0]) && p.includes(kv.section1) && p.includes(kv.s3.split('{')[0]) && p.includes(kv.s4.split('\n')[0]) && p.includes('no cup, goblet or other props'), key + ' 네 칸');
      assert(!/hime cut|wolf cut|button nose|droopy|falling over one eye|\{/.test(p), key + ' 흔들리는 값 · 빈 칸'); assert(!/anime|manga|gacha/i.test(p.split('\n\n').slice(2).join(' ')), key + ' 2 · 3 · 4절에 애니 낱말 없음'); assert(/Hair: muted, low-saturation /.test(p) && !/Hair: [^.]*\b(?:vivid|bright) /.test(p), key + ' 머리색만 저채도(v3)'); assert(/never thin, flat or boyishly straight/.test(p) && /EXPOSURE \(bold\)/.test(p), key + ' v4 볼륨 · 기본 노출'); nk++; } }
  const mh = P.build(D, S, '맹획', 'mecha', { style: KVK }); assert(/[Ff]action (?:mecha design|frame): bronze-gold and deep-crimson/.test(mh) && /solid engraved metal armour/.test(mh), '메카 — 무리 설계 · 판금처럼');
  assert(P.build(D, S, '맹획', 'mecha', { style: KVK, shot: { frame: 'full_armor' } }).includes('Overall silhouette: '), '실루엣을 고르면 3절에');
  /* v5(2026-11-06) — 일상컷에만 촉촉한 피부 광택 줄, 세계 그림엔 없다 */
  if (kv.casualSkin) { const C = require('../tools/casual-plan.cjs'), card = C.cardOf('조조'); card.world = 'samguk';
    const TR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree.json'), 'utf8')), TR2 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree-v2.json'), 'utf8'));
    const SL = JSON.parse(JSON.stringify(S)); SL.styles[KVK].versions.find(v => v.v === SL.styles[KVK].current).casualShort = false;   /* 옛 꼴 일상컷 검사 — 짧은 꼴이 기본이 된 뒤(2026-11-08)엔 판을 끄고 본다 */
    const KR = c => { const { n: cn, ...csc } = c; return P.casualRecord(D, SL, '조조', csc, { world: 'samguk', style: KVK, tree: TR, tree2: TR2 }, cn).prompt; };   /* 기본이 kr_mmorpg 로 바뀐 뒤(2026-11-08)에도 기준 판 일상컷으로 */
    const cut = C.plan(card, [1], [], { seed: 5 }).cuts[0], cp = KR(cut);
    assert(cp.includes(kv.casualSkin), '일상컷에 피부 광택 줄'); assert(!P.build(D, S, '조조', 'samguk', { style: KVK }).includes(kv.casualSkin), '세계 그림엔 피부 광택 줄 없음');
    /* 피부 광택 단계(2026-11-06 「광택효과를 선택 할 수 있게 … 단계별로」) — 고르면 그 단계 줄 하나만, 안 고르면 화풍 기본 */
    /* 2026-11-07 「조명 : 참고 그림 그대로 빼고 > 자연광」 · 「일상컷 케릭터에 몸 라인을 강조하는 문구」 — STYLE 줄은 조명을 넘기지 않고, 몸 라인 줄은 일상컷 공통 · 세계 그림엔 없다 */
    assert(!/lighting quality/.test(cp) && /^STYLE: keep the attached image's rendering exactly/m.test(cp), '일상컷 STYLE 줄에 조명 없음');
    assert(T.CASUAL.bodyLine.startsWith('BODY LINE: ') && cp.includes(T.CASUAL.bodyLine) && !P.build(D, S, '조조', 'samguk', { style: KVK }).includes(T.CASUAL.bodyLine), '일상컷 몸 라인 줄');
    assert(/face and body/.test(T.CASUAL.faceLight), '자연광은 몸까지');
    /* 얼굴 자연광 — 일상컷 공통(2026-11-06 「자연광은 일상컷 공통으로」), 세계 그림엔 없다 */
    assert(T.CASUAL.faceLight.startsWith('LIGHT: ') && cp.includes(T.CASUAL.faceLight) && !P.build(D, S, '조조', 'samguk', { style: KVK }).includes(T.CASUAL.faceLight), '일상컷 얼굴 자연광 줄');
    { const tr = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree.json'), 'utf8')), tr2 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree-v2.json'), 'utf8')), { n: n0, ...sc0 } = cut;
      for (const sk of Object.keys(S.styles)) { const sv0 = S.styles[sk].versions.find(v => v.v === S.styles[sk].current) || {}, kit = sv0.casualKit; if (P.casualShortOn(S, sk)) { assert(P.casualRecord(D, S, '조조', sc0, { world: 'samguk', style: sk, tree: tr, tree2: tr2 }, n0).prompt.includes(sv0.casualLight || T.CASUAL.short.light), sk + ' 짧은 일상컷 조명 줄'); continue; }   /* 판이 제 일상컷 조명(casualKit.light)을 가지면 그것 */
        const lp = P.casualRecord(D, S, '조조', sc0, { world: 'samguk', style: sk, tree: tr, tree2: tr2 }, n0).prompt;
        if (sv0.casualLegacy) { assert(!lp.includes(T.CASUAL.faceLight) && /^STYLE: (?!keep the attached)/m.test(lp) && /^SKIN FINISH: /m.test(lp) && /\n\nAVOID: [^\n]+$/.test(lp), sk + ' 일상컷만 2.5 글 긴 꼴(casualLegacy) — 화풍 글 · 피부 줄 · AVOID, 자연광 없음'); continue; }   /* kr_drawn_rim_dewy 2026-11-11 — 화풍공방 시험 꼴 */
        if (sv0.legacy25) { assert(!lp.includes(T.CASUAL.faceLight) && !lp.includes(T.CASUAL.bodyLine) && /^STYLE: (?!keep the attached)/m.test(lp) && /^AGE: the same adult woman/m.test(lp) && !/^FACE: exactly the face/m.test(lp), sk + ' 2.5 API 판 — 자연광 · 몸 라인 · 첨부 잠금 없음(11-02 꼴)'); continue; }   /* 2.5 API 판(2026-11-09) */
        assert(lp.includes(kit ? kit.light : T.CASUAL.faceLight), sk + ' 일상컷 조명 줄'); } }
    const GL = T.CASUAL.glosses; assert.equal(GL.map(g => g.key).join(), 'matte,soft,dewy,glossy', '광택 네 단계');
    assert.equal(GL.find(g => g.key === 'dewy').en, kv.casualSkin, '촉촉하게 = 기준 판 기본 광택 글'); assert.equal(P.glossDefault(S, KVK), kv.casualSkin);
    for (const g of GL) { assert(g.en.startsWith('SKIN: ') && g.ko, g.key);
      const c2 = JSON.parse(JSON.stringify(cut)); c2.gloss = g.key; const pp = KR(c2);
      assert(pp.includes(g.en) && GL.filter(o => o.key !== g.key).every(o => !pp.includes(o.en)), g.key + ' 단계 줄 하나만');
      assert.equal(pp.split('\n').filter(l => !l.startsWith('SKIN:')).join('\n'), cp.split('\n').filter(l => !l.startsWith('SKIN:')).join('\n'), g.key + ' 광택 줄 말고는 같다'); } }
  console.log('PASS 기준 판: ' + nk + '장'); }
/* ══ 칸 꼴 정리판(2026-11-10 사용자 「kv 꼴에 맞춰서 줄꼴 문장들 좀 옮기자」 → 「문구도 다 정리하자」 → 「응 이 틀로 진행해줘」) ══
   판 꼭대기 sections — 짧은 판이던 화풍(줄 꼴 · kv 꼴 13개)이 모두 다섯 칸(화풍 · 인물 · 의상과 장비 · 장면 · 제약). 2.5 글 판(api25 · kr_mmorpg_26)은 그대로 */
{
  assert(SX.sections === true && T.SECTIONS && !T.SECTIONS.faceWorld, '칸 꼴 스위치 · 얼굴 · 머리는 세계마다(2026-11-13 풀었다)');
  const SEC13 = ['mmorpg_cg', 'kr_mmorpg', 'kr_promo_hikey', 'kr_promo_hikey_oil', 'glossy_kr_game', 'glossy_kr_semireal', 'game_keyart', 'kv_kmmo_lock', 'kv_kmmo_23d', 'kv_jp_mobile', 'kv_jp_paint', 'kv_anime_gloss', 'kv_cgi_hikey',
    'semi_smooth', 'semi_oil_classic', 'anime_brush', 'styl3d', 'anime_matte', 'semi_impasto', 'semi_paint_jp', 'illus_23d', 'anime_gloss_jp', 'oil_hikey', 'kr_drawn_rim_dewy', 'kr_drawn_rim_dewy_r2'];   /* + 화풍공방 확정 화풍(기본, 2026-11-11) · 그 2판(기본, 2026-11-29 — 옛 줄 그대로) */   /* 뒤 열은 다듬은 기준으로 새로 쓴 화풍(2026-11-10 — 열 가운데 수채 · 과슈 · 레트로 셀 · 수묵 담채는 뺐다 · 옛 화풍 넷을 새로 썼다) */
  assert.deepEqual(Object.keys(SX.styles).filter(k => P.sectionsOn(SX, k, 'world')), Object.keys(SX.styles).filter(k => SEC13.includes(k)), '칸 꼴 화풍 스물다섯(짧은 판이던 열셋 + 새로 쓴 열 + 화풍공방 확정 · 그 2판)');
  for (const k of ['api25', 'api25_r2', 'kr_mmorpg_26']) assert(!P.sectionsOn(SX, k, 'world') && !P.sectionsOn(SX, k, 'casual'), k + ' 는 칸 꼴이 아니다');
  for (const key of P.cards(D).filter((k, i) => i % 9 === 0)) for (const w of ['samguk', 'fantasy', 'mecha']) assert.equal(P.build(D, SX, key, w, { style: 'api25' }), P.build(D, S, key, w, { style: 'api25' }), key + ' ' + w + ' api25 는 그대로');
  let ns = 0;
  for (const key of P.cards(D).filter((k, i) => i % 7 === 0)) for (const w of ['samguk', 'fantasy', 'mecha']) for (const st of ['mmorpg_cg', 'kv_jp_paint', 'glossy_kr_game', 'kv_kmmo_lock']) {
    const p = P.build(D, SX, key, w, { style: st }), parts = p.split('\n\n'), W = T.SECTIONS.world;
    assert(parts.length === 6 && p.startsWith('A full-body character card illustration, vertical 2:3 (1024×1536): ') && parts[1].startsWith('1. STYLE\n' + P.shortStyle(SX, st) + '\n' + W.face) && parts[2].startsWith('2. CHARACTER\nAge: ') && parts[3].startsWith('3. COSTUME AND EQUIPMENT — ') && parts[4].startsWith('4. SCENE\nWorld: ') && parts[5].startsWith('5. CONSTRAINTS\nOne figure only'), key + ' ' + w + ' ' + st + ' 다섯 칸');
    assert(parts[2].includes('no beard or facial hair') && parts[2].includes(W.anatomy) && (p.match(/two arms and two legs/g) || []).length === 1, key + ' ' + w + ' ' + st + ' 수염 없음 · 몸 개수는 한 번');
    assert(/\nColours: [A-Za-z]/.test(parts[3]) && /\nExposure \(/.test(parts[3]) && parts[5].endsWith(W.guard[w]), key + ' ' + w + ' ' + st + ' 색 · 노출 · 세계 경계');
    assert(!/^Signature item: /m.test(p) || /^Signature item: [^\n]*one whole object, drawn once/m.test(p), key + ' ' + w + ' ' + st + ' 무기 한 자루 규칙');
    assert(w !== 'fantasy' || !/^Signature item: /m.test(p) || /^Signature item: [^\n]*engraved runes[^\n]*magical glow/m.test(p), key + ' 판타지 무기 룬 · 빛');
    assert(w !== 'mecha' || !/^Signature item: /m.test(p) || /^Signature item: [^\n]*energy edge/m.test(p), key + ' 메카 무기 에너지 날');
    assert(w !== 'mecha' || /\nColours: [^\n]* Faction frame: /.test(p), key + ' 메카 세력 설계');
    assert(!/\{\w+\}|undefined|\.\.|  |never elongated|horse-like|^(?:CONCEPT|FACE —|WORLD —|OUTPUT|ANATOMY|BODY):/m.test(p) && p.split(/\s+/).length < 930, key + ' ' + w + ' ' + st + ' 빈 칸 · 옛 금지 나열 · 줄 꼴 머리말 없음');
    ns++; }
  /* 얼굴 · 머리는 세계마다 설계표 값(2026-11-13 「응 풀어줘」 — 그 앞엔 세 세계 같게) */
  { const f = w => P.build(D, SX, '문앙', w, { style: 'mmorpg_cg' }).split('\n').filter(l => /^(Age|Face|Body and hair):/.test(l) || l.startsWith('Face —')).join('|');
    assert(f('samguk') !== f('fantasy') && f('samguk') !== f('mecha') && f('fantasy') !== f('mecha'), '문앙 — 얼굴 · 머리는 세계마다 다르다'); }
  /* 일상컷 — 지킬 것 · 바꿀 것 · 장면 · 제약 */
  { const Cp = require('../tools/casual-plan.cjs'), card = Cp.cardOf('문앙'); card.world = 'mecha'; const tr = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree.json'), 'utf8')), tr2 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/casual-tree-v2.json'), 'utf8'));
    let nc = 0; for (const cut of Cp.plan(card, [1, 2, 3, 4, 5, 6], [], { seed: 11 }).cuts) for (const st of ['mmorpg_cg', 'kv_jp_paint']) { const { n, ...sc } = cut, K = T.SECTIONS.casual
      /* 끝 칸 = 끝 줄 + 동물 줄(2026-11-23 일상컷 동물 — 없음 · 배경 · 동료면 「One figure in focus」 자리를 동료 줄로, lib/prompt-sam.js creatureEnd) */
      const CR = T.CASUAL.creatures, ends = [K.end + ' ' + CR.none, K.end + ' ' + CR.background, K.end.replace(/^One figure in focus[.,]\s*(\w)/, (a, ch) => CR.companion + ' ' + ch.toUpperCase())].map(e => K.s4 + '\n' + e);
      const p = P.casualRecord(D, SX, '문앙', sc, { world: 'mecha', style: st, tree: tr, tree2: tr2 }, n).prompt, parts = p.split('\n\n');
      assert(parts.length === 5 && p.startsWith('Edit the attached image: the same woman — Wen Yang') && p.includes({ '1:1': 'one square 1:1 image, 1024×1024', '3:2': 'one horizontal 3:2 image, 1536×1024' }[cut.aspect] || 'one vertical 2:3 image, 1024×1536') && parts[1].startsWith(K.s1 + '\n' + K.identity) && parts[1].includes('Style: ' + P.shortStyle(SX, st)) && parts[2].startsWith(K.s2 + '\n' + K.clothes + '\n' + K.pose + '\nOutfit: ') && parts[3].startsWith(K.s3 + '\n') && /\nPOSTURE: /.test(parts[3]) && ends.includes(parts[4]), '문앙 일상 ' + n + ' ' + st + ' 네 칸');
      assert(!/\{\w+\}|undefined|  /.test(p) && !/^(?:overall_intensity|skin_exposure):/m.test(p), '문앙 일상 ' + n + ' ' + st + ' 빈 칸 없음'); nc++; }
    console.log('PASS 칸 꼴 정리판: 세계 그림 ' + ns + '장 · 일상컷 ' + nc + '장 — 다섯 칸 · 겹침 없음 · api25 그대로 · 얼굴 · 머리 세계마다'); }
}
/* 칸 꼴 — 직접 고른 외형 · 얼굴 끈 Face 줄(2026-11-11 「응 둘 다 고쳐줘」 — 원소와 같은 구멍) */
{ for (const key of ['관우', '문앙', '조조']) for (const w of ['samguk', 'fantasy', 'mecha']) {
    const pk = P.build(D, SX, key, w, { look: { params: { 'hair color': 'silver' } } }), base = P.build(D, SX, key, w, {}), off = P.build(D, SX, key, w, { look: { faceDesignOn: false } });
    assert(pk.split('\n').includes('Chosen look (overrides the automatic look): hair color: silver.') && !base.includes('Chosen look'), key + ' ' + w + ' 고른 머리색 줄');
    const fl = off.split('\n').find(l => l.startsWith('Face —')); assert(fl && /no beard or facial hair\.$/.test(fl) && !/:\s*\.$/.test(fl), key + ' ' + w + ' 얼굴 끈 Face 줄: ' + fl); } }
/* 내린 화풍(2026-11-11 「등록 안된 화풍들 내리고」) — 지우지 않고 retired 표시만, 기본은 살아 있다 */
{ const live = Object.keys(S.styles).filter(k => !S.styles[k].retired);
  assert.deepEqual(live.sort(), ['api25', 'api25_r2', 'kr_drawn_rim_dewy', 'kr_drawn_rim_dewy_r2', 'kr_mmorpg', 'kr_promo_hikey', 'kv_kmmo_23d', 'kv_kmmo_lock', 'mmorpg_cg'], '살아 있는 화풍');
  assert(!S.styles[S['default']].retired, '기본 화풍은 내리지 않는다'); Object.keys(S.styles).filter(k => S.styles[k].retired).forEach(k => assert(S.styles[k].retired_why, k + ' 내린 까닭')); }
/* 기본 화풍 2판(2026-11-29 사용자 「예전처럼 기본 화풍 버전을 올려서 목록을 비워두게」 → 「새로 받는게 좋을 거 같아」) — 새 열쇠는 옛 줄을 이름(「· 2판」)만 빼고 그대로,
   기본 · API 길(style.json api)이 새 열쇠, 옛 열쇠도 살아 있다. 지시문은 화풍 열쇠만 다르고 글자까지 같다(장수 아홉에 하나 × 세계 셋 × 세계 그림 · 일상컷) */
{ const E = S.edition; assert(E && E.n === 2 && E.styles[S['default']] && E.styles[S.api] === 'api25', '판 표(edition) — 기본 · API 길');
  assert.equal(S['default'], 'kr_drawn_rim_dewy_r2'); assert.equal(S.api, 'api25_r2');
  const tr = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree.json'), 'utf8')), tr2 = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree-v2.json'), 'utf8')), sc = { treeV: 2, era: 'now', place: 'home_living', ofam: 'everyday', item: 'jeans_tee', posture: 'stand', support: 'none', frame: 'full_body', body: 'front_3q', head: 'tilt', camera: 'eye', right: 'free', left: 'free' };
  let ne = 0;
  for (const [nk, ok] of Object.entries(E.styles)) { const a = SX.styles[nk], b = SX.styles[ok];
    assert(!a.retired && !b.retired && a.name === b.name + ' · 2판', nk + ' 이름 — 옛 이름 · 2판');
    assert.equal(JSON.stringify(Object.assign({}, a, { name: '' })), JSON.stringify(Object.assign({}, b, { name: '' })), nk + ' 는 ' + ok + ' 줄 그대로');
    for (const key of P.cards(D).filter((k, i) => i % 9 === 0)) for (const w of ['samguk', 'fantasy', 'mecha']) {
      assert.equal(P.build(D, SX, key, w, { style: nk }), P.build(D, SX, key, w, { style: ok }), key + ' ' + w + ' ' + nk + ' 세계 그림 글자 그대로');
      assert.equal(P.casualRecord(D, SX, key, sc, { world: w, style: nk, tree: tr, tree2: tr2 }, 3).prompt, P.casualRecord(D, SX, key, sc, { world: w, style: ok, tree: tr, tree2: tr2 }, 3).prompt, key + ' ' + w + ' ' + nk + ' 일상컷 글자 그대로'); ne += 2; } }
  assert.equal(P.fileName('조조', 'samguk', S['default']), '조조_samguk_kr_drawn_rim_dewy_r2_f.webp', '새 판 파일 이름 — 옛 그림과 안 겹친다');
  console.log('PASS 기본 화풍 2판: ' + Object.keys(E.styles).join(' · ') + ' — 옛 줄 그대로 · 지시문 ' + ne + '장 글자 그대로'); }
console.log('PASS 프롬프트 v2: 실루엣 표 · 무리 색 · 기본 화풍 그대로 · 내린 화풍');

/* 기질(2026-12-03 — 사용자 「이대로 분배기랑 성향 만들어서 다른 공방에도 같이 적용해줘」, lib/temper.js · data/temper.json — pkm · sam · element · city 네 공방 같은 사본).
   표가 이 공방 표(손 · 장소 종류 · 사건 종류 · 표정)와 맞고, 세계컷(자세를 손으로 안 고른 것)은 기본 자세 줄 하나 · 물건 줄의 「든다 · 앞이나 옆」 만 base 반응으로 바뀌고(나머지 글자 그대로 · 낱말 한도 930 · 짧은 꼴 810),
   일상컷은 반응이 손 · 시선 · 표정 줄을 대신(덧붙이지 않는다), 기질이 없거나 계획에 반응이 없으면 글자 하나 안 바뀐다. 2026-12-03 이 블록을 사전 실패(우리 2안 마초) 앞에 둔다 */
let tmW = 0, tmC = 0, tmMax = 0; const heldN = {};
{
  vm.runInContext(fs.readFileSync(path.join(R, 'lib/temper.js'), 'utf8'), ctx);
  const TM = ctx.window.AtelierTemper, J = f => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8')), TB = J('data/temper.json'), CAST = J('data/temper-cast.json');
  const tr = J('data/casual-tree.json'), tr2 = J('data/casual-tree-v2.json'), SF = J('data/style.json'), opt = { style: SF.default }, WS = T.SECTIONS.world, words = x => x.split(/\s+/).length;
  /* 표 — 이 공방 표와 맞나(공용 사본은 고치지 않는다) */
  assert.equal(TB.rows.length, 428, '반응 428행(3판 2026-12-03 — 먹보 사건 행 둘)');
  assert(TB.hands.v.concat(TB.hands.idle).every(h => tr2.hands.some(x => x.key === h)), '손 열쇠가 이 공방 표에');
  assert(TB.places.familiar.concat(TB.places.stranger).every(k => Object.values(tr2.places).some(l => l.includes(k))), '장소 종류(k_*)가 이 공방 표에');
  assert.deepEqual(Object.values(TB.families).flatMap(f => f.kinds || []).sort(), tr2.event_kinds.map(k => k.key).sort(), '사건 종류 열다섯이 다섯 갈래에');
  assert(TB.rows.every(r => !r.expr || tr2.expressions[r.expr]), '반응 표정이 이 공방 표정 표에');
  TM.use({ table: TB, cast: CAST });
  assert(P.cards(D).every(k => TM.castOf(k)), '장수 370명 모두 기질');
  /* 세계컷 — 칸 꼴(기본 화풍) 1안 · 2안 모두 */
  const hkOf = k => TM.heldKind(String(P.holdOf(P.card(D, k)) || '').trim(), P.isWeapon), heldOf = k => hkOf(k).kind;   /* 2판 — 무기 · 도구 · 그릇 · 작은 물건 · 빈손 */
  const body = t => String(t).split(/(?:[.;]\s+|,\s+)(?=(?:[Oo]ne hand|[Hh]olding|[Tt]he other))/)[0];   /* 2026-12-04 — 몸 자세는 그 꼴 기질 전 기본 자세의 몸 마디, 손 · 물건은 쥐는 법 */
  const poseOf = (k, base) => { const hk = hkOf(k), r = TM.worldFor(k, hk.kind), tail = TB.lines.world.split('{en}')[1]; return TM.worldPose(r, hk.kind, false, hk.noun, hk.placed, body(base)).replace(/\bher tool\b/, 'her signature item').slice(0, -tail.length); };
  const SIG0 = 'She holds it at full scale: one whole object, drawn once, held in front of or beside her body;', SIG1 = 'Full scale: one whole object, drawn once;';
  for (const g of D.generals) {
    const k = g.key, pose = poseOf(k, WS.poseDefault), w0 = TM.worldFor(k, heldOf(k));
    heldN[heldOf(k)] = (heldN[heldOf(k)] || 0) + 1;
    assert(!/\{held\}|\{noun\}|her tool\b/.test(pose) && (heldOf(k) !== 'weapon' || pose.includes('her weapon' + (hkOf(k).placed ? '' : ' '))) && (heldOf(k) !== 'tool' || pose.includes('her signature item' + (hkOf(k).placed ? '' : ' '))) && (!hkOf(k).placed || !pose.includes(w0.grip)), k + ' 세계컷 쥔 것 — ' + pose);
    for (const w of ['samguk', 'fantasy', 'mecha']) for (const v of [1, 2]) {
      const Dv = P.designWithPick(D, k, w, v);
      TM.use({ cast: {} }); const before = P.build(Dv, SF, k, w, opt);
      TM.use({ cast: { 없는장수: CAST[k] } }); assert.equal(P.build(Dv, SF, k, w, opt), before, k + ' 기질 없는 장수는 그대로');
      TM.use({ cast: CAST }); const after = P.build(Dv, SF, k, w, opt), at = k + ' ' + w + ' ' + v + '안 기질 세계컷';
      assert.deepEqual(TM.worldFor(k, heldOf(k)), w0, at + ' — 세계 · 안이 달라도 같은 행');
      /* 4판(2026-12-03) — 쥐는 법이 붙으면 물건 글의 받침 · 수평 말(stripProp), 눈에 기대는 기질이면 얼굴 줄의 어긋나는 눈 말(worldFace)도 뺀다 */
      const h0 = String(P.holdOf(P.card(Dv, k)) || '').trim(), h1 = TM.worldGrips(w0, hkOf(k)) ? TM.stripProp(h0) : h0;
      let want = TM.worldFace(before.replace('\nPose: ' + WS.poseDefault + '.', '\nPose: ' + pose + '.').replace(SIG0, SIG1).replace(new RegExp('\\n' + WS.expr.split('{expr}')[0] + '[^\\n]*'), ''), w0);
      if (h1 !== h0) want = want.split(h0).join(h1);
      assert.equal(after, want, at + ' — 자세 줄 · 물건 줄 · 설계 표정 줄(2판 — 기질 자세가 맡는다) · 얼굴 줄 눈 말(4판)만\n' + after);
      assert(pose.startsWith(WS.poseDefault + ', ') && after.includes('\nPose: ' + pose + '.') && !/chin neither raised nor tucked/.test(after), at + ' 자세 — 기질 전 기본 자세 + 쥐는 법 · 엷은 표정');
      assert(words(after) < 930, at + ' 낱말 ' + words(after)); tmMax = Math.max(tmMax, words(after)); tmW++;
      if (v === 1 && tmW % 7 === 1) { const ko = { style: SF.default, shot: { pose: 'kneel' } }, a1 = P.build(Dv, SF, k, w, ko); TM.use({ cast: {} }); assert.equal(a1, P.build(Dv, SF, k, w, ko), at + ' — 손으로 고른 자세는 그대로'); TM.use({ cast: CAST }); }
    }
  }
  /* 다른 꼴 — 줄 꼴(OUTPUT 줄 · api25 2.5 글) · 짧은 꼴 · 칸 꼴 다른 화풍 */
  for (const k of P.cards(D).filter((x, i) => i % 11 === 0)) for (const w of ['samguk', 'fantasy', 'mecha']) {
    const pose = poseOf(k, T.WORLD_SHORT.pose), PL = poseOf(k, T.POSE_DEFAULT), Pose = PL.charAt(0).toUpperCase() + PL.slice(1);
    for (const st of ['api25', 'kr_mmorpg']) { const p = P.build(D, S, k, w, { style: st }); assert(p.includes(' (front or three-quarter). ' + Pose + '; the environment may be rich') && !p.includes(T.POSE_DEFAULT), k + ' ' + w + ' ' + st + ' 줄 꼴 OUTPUT 자세'); }
    const sp = P.build(D, SS, k, w, { style: 'mmorpg_cg' }); assert(sp.includes('\n\nPose: ' + pose + TB.lines.world.split('{en}')[1]) && !sp.includes(T.WORLD_SHORT.pose) && words(sp) < 810, k + ' ' + w + ' 짧은 꼴 자세 · 낱말 ' + words(sp));
    for (const st of ['kv_jp_paint', 'glossy_kr_game']) { const p = P.build(D, SX, k, w, { style: st }); assert(p.includes('\nPose: ' + poseOf(k, WS.poseDefault) + '.') && words(p) < 930, k + ' ' + w + ' ' + st + ' 칸 꼴 · 낱말 ' + words(p)); }
  }
  /* 4판(2026-12-03 다시 그리기 — 유선 잔이 엉덩이 높이로 내려왔는데 거의 안 기울었고 FACE 줄 「eyes fully open」 이 졸음과 싸웠다): 잔 입구가 땅으로 · 눈꺼풀 · 눈 말 빼기 */
  {
    const t = P.build(P.designWithPick(D, '유선', 'samguk', 1), SF, '유선', 'samguk', opt);
    assert(TM.castOf('유선').base === 'drowsy' && /her cup held loosely at her hip, softly drowsy eyes\./.test(t) && !/eyes fully open/.test(t) && /a cool, unhurried gaze and a jaded/.test(t), '유선 세계컷 — 기울어진 잔 · 눈 말 빼기\n' + t);
    const L = P.build(D, S, '유선', 'samguk', { style: 'api25_r2' }); assert(/^FACE — /m.test(L) && !/eyes fully open/.test(L), '유선 2.5 판 FACE 줄 — 눈 말 빼기');
    TM.use({ cast: {} }); assert(/eyes fully open/.test(P.build(D, S, '유선', 'samguk', { style: 'api25_r2' })), '기질이 없으면 FACE 줄 그대로'); TM.use({ cast: CAST });
  }
  /* GPT 칸 채우기 틀도 같은 자세 줄(채운 글 검사가 같은 틀을 본다) */
  assert(P.worldFillTemplate(D, SF, '장비', 'samguk', opt).includes('\nPose: ' + poseOf('장비', WS.poseDefault) + '.'), 'GPT 칸 채우기 틀 — 기질 자세');
  /* 일상컷 — 계획기(tools/casual-plan.cjs — 기질을 적는다)의 묶음 */
  const Cp = require('../tools/casual-plan.cjs');
  for (const k of ['유장', '장비', '조조', '초선', '여포', '제갈량']) {
    const card = Cp.cardOf(k);
    for (const w of card.worlds) { card.world = w;
      for (const cut of Cp.plan(card, [1, 2, 3, 4, 5, 6, 7, 8], [], { seed: 21 }).cuts) {
        const { n, ...sc } = cut, bare = { ...sc }; delete bare.temper; delete bare.reaction;
        const mk = (s, st) => P.casualRecord(D, SF, k, s, { world: w, style: st || SF.default, tree: tr, tree2: tr2 }, n).prompt, at = k + ' ' + w + ' ' + n + '번 기질';
        TM.use({ cast: {} }); const before = mk(bare), noCast = mk(sc);
        TM.use({ cast: CAST });
        assert.equal(noCast, before, at + ' — 기질이 없으면 계획에 반응이 있어도 그대로');
        assert.equal(mk(bare), before, at + ' — 계획에 반응이 없으면 그대로');
        TM.use({ cast: { [k]: { base: CAST[k].base === 'shy' ? 'bold' : 'shy', second: 'tidy' } } }); assert.equal(mk(sc), before, at + ' — 기질이 바뀌면(다른 장수 · 옛 계획) 그대로'); TM.use({ cast: CAST });
        const after = mk(sc);
        if (sc.ofree) { assert(sc.temper && !sc.reaction && P.freeBlockOf(after).split('\n').includes(TM.pairLine(TM.castOf(k))) && !/^REACTION: /m.test(after), at + ' 자유 설계 덩어리 안 Temperament 한 줄'); continue; }
        if (!sc.reaction) { assert.equal(after, before, at + ' 반응 없는 컷(얼굴 안 보임)'); continue; }
        const rx = after.match(/^REACTION: .*$/gm) || [];
        assert(rx.length === 1 && rx[0].endsWith(TB.lines.guard) && !/\{hand\}|\{other\}/.test(after), at + ' REACTION 한 줄\n' + after);
        assert(!/^GAZE: /m.test(after) && !/^EXPRESSION: /m.test(after) && !after.includes(T.CASUAL.exprTail.lips) && !after.includes(T.EXPR_TAIL.trim()), at + ' 시선 · 표정 줄(꼬리까지)은 반응이 대신');
        const R0 = TM.forScene(sc, k), Dd = TM.dropSides(R0, sc, !!sc.event, tr2);
        if (sc.staging) assert(!/^(?:RIGHT|LEFT|BOTH) HANDS?: /m.test(after) && !/\b(?:right|left) (?:hand|arm)\b/i.test(rx[0]) && !/is one unbroken arm from shoulder to hand/.test(rx[0]), at + ' 방향형 컷(2026-12-19 일상컷 반복 줄이기 4단계) — 반응도 손 좌우 · 팔 줄 없이 ' + rx[0]);   /* 방향형은 손 줄이 처음부터 없다 */
        else for (const side of Dd.drop) assert(!after.includes(side.toUpperCase() + ' HAND: ') && before.includes(side.toUpperCase() + ' HAND: '), at + ' 대신한 손 줄 ' + side);
        if (Dd.drop.length && !Dd.close && !sc.staging) assert(/(Her (right|left) arm|Each arm) is one unbroken arm from shoulder to hand/.test(rx[0]), at + ' 팔 한 줄');
        if (sc.event) { const C2 = ctx.window.AtelierCasualTreeV2, ev = C2.eventRowOf(C2.make(tr2, tr), sc.event);
          assert(after.includes(T.CASUAL.eventLine.replace('{event}', TM.stripEvent(ev.en, R0))) && !after.includes('Her face shows what the event makes her feel') && !after.includes(T.CASUAL.eventGaze) && after.indexOf('REACTION: ') > after.indexOf('ACTION: she is caught'), at + ' 사건 — 기질 말 뺀 사건 글 · 사건 시선 자리에 반응');
          assert(!/\b(hands?|arms?|fists?|fingers?)\b/.test(rx[0].split('. Her face')[0]), at + ' 사건 반응은 몸만 — ' + rx[0]); }
        if (sc.reaction.sit === 'camera' && TM.compose(sc.reaction.id).keepV) assert(/V sign[^.]*two fingers clearly up/.test(rx[0]), at + ' 브이 그대로');
        for (const st of ['api25', 'mmorpg_cg']) { TM.use({ cast: {} }); const b2 = mk(bare, st); TM.use({ cast: CAST }); const a2 = mk(sc, st); assert(/^REACTION: /m.test(a2) && !/^GAZE: /m.test(a2) && words(a2) <= words(b2) + 45, at + ' ' + st + ' 꼴 · 낱말 ' + words(b2) + ' → ' + words(a2)); }
        assert(words(after) <= words(before) + 45, at + ' 낱말 ' + words(before) + ' → ' + words(after));
        tmC++;
      }
    }
  }
  assert(tmC >= 60, '기질 일상 견본 ' + tmC);
  TM.use({ table: null, cast: null });
}
console.log('PASS 기질: 세계컷 ' + tmW + '장(칸 꼴 기본 화풍 1안 · 2안 — 자세 줄 · 물건 줄만, 낱말 최대 ' + tmMax + ' / 930 · 든 것 ' + JSON.stringify(heldN) + ') · 줄 꼴 · 짧은 꼴 · GPT 틀 · 일상 반응 ' + tmC + '컷(기질 없으면 · 반응 없으면 · 다른 기질이면 글자 그대로)');

/* 짧은 세계 그림(2026-11-08 「화풍글 다 축소판으로 해주고, mmorpg cg를 공방 기본키로」) — 기본 화풍 mmorpg_cg, 모든 줄 꼴 · kv 판이 짧은 꼴.
   꼭 남는 줄: 수염 없음 · 전설 · 세계 경계 · 구도 · 화풍 단락(shortStyle), 600낱말 안 */
{ assert.equal(SS['default'], 'kr_drawn_rim_dewy_r2'); SS['default'] = 'mmorpg_cg'; let nw = 0;   /* 기본은 2.5 글 판 kr_mmorpg_26(2026-11-10) — 짧은 판 검사는 앞 기본 mmorpg_cg 를 기본으로 둔 사본으로 */
  for (const key of P.cards(D).filter((k, i) => i % 7 === 0)) for (const w of ['samguk', 'fantasy', 'mecha']) for (const st of ['mmorpg_cg', 'kv_jp_paint', 'glossy_kr_game', 'kr_promo_hikey']) {
    const p = P.build(D, SS, key, w, { style: st });
    assert(p.startsWith('A full-body vertical 2:3 (1024×1536) character card image of ') && p.includes('no beard, moustache or facial hair') && p.includes('\n\nStyle: ' + P.shortStyle(SS, st)) && p.includes(T.WORLD_SHORT.composition) && p.includes(T.WORLD_SHORT.guard[w]), key + ' ' + w + ' ' + st + ' 짧은 세계 그림');
    /* 무기의 세계 꼴은 설명까지(2026-11-09 「응 그것도 같이 고쳐줘」 — 룬 · 마법 빛 · 에너지 날이 잘려 나갔다). 판타지 무기 설명이 60낱말쯤 늘어 낱말 한도를 700 → 780(2026-11-30 갑옷색 변주 · 장비 글자 규칙으로 → 810, 2026-12-06 나이 재분배 — 동안(baby_faced) 줄이 열넷쯤 길어 → 830) */
    assert(w !== 'fantasy' || !/^She holds /m.test(p) || /^She holds [^\n]*engraved runes[^\n]*magical glow/m.test(p), key + ' ' + w + ' ' + st + ' 판타지 무기 룬 · 빛');
    assert(w !== 'mecha' || !/^She holds /m.test(p) || /^She holds [^\n]*energy edge/m.test(p), key + ' ' + w + ' ' + st + ' 메카 무기 에너지 날');
    assert(p.split(/\s+/).length < 830 && !/\{\w+\}|undefined/.test(p), key + ' ' + w + ' ' + st + ' 짧고 빈 칸 없음'); nw++; }
  assert(/Her legend: [^\n]*purple beard/.test(P.build(D, SS, '손권', 'samguk', {})), '손권 — 전설 줄(수염은 머리색으로)');
  assert(/EXPOSURE \(bold\): her mecha frame is cut open by design in only these places/.test(P.build(D, SS, '장료', 'mecha', {})), '메카 두 곳 노출 줄');
  /* GPT 임의 설계 주문(2026-11-09 「2장은 우리쪽 설계, 2장은 gpt 임의 설계로」) — 정해 둔 것(누구 · 세계 · 화풍 · 크기 · 노출 · 얼굴 비율 · 구도)만, 설계표 얼굴 · 옷은 없다 */
{
  const SF = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/style.json'), 'utf8'));
  for (const key of ['조조', '제갈량', '손상향']) for (const w of P.worldsOf(D, key)) {
    /* 2026-11-18 칸 채우기 — 주문 머리말(헤어스타일 · 실루엣 목록 · 디자인 아이디어 · 자유 칸 · SUMMARY) + 우리 설계 지시문의 칸만 비운 틀. 채운 글은 칸 말고 바뀐 줄이 없어야 통과 */
    const t = P.buildWorldFree(D, SF, key, w, { style: SF.default }), tpl = P.worldFillTemplate(D, SF, key, w, { style: SF.default });
    const c = P.card(D, key), own = [c.general.worlds[w].sil, ((((c.general.look.alt || {}).worlds || {})[w]) || {}).sil].filter(Boolean), pool = T.SIL_POOLS[c.general.role][w], listPara = (t.match(/^Must differ — costume silhouette:.*$/m) || [''])[0];   /* 우리 것 = 1안 · 2안(2026-11-29 B6 — 그린 장수도 2안이 생겼다) */
    assert(t.startsWith('Design brief — fill-in design for ') && t.endsWith(tpl) && /^Must differ — hairstyle: /m.test(t) && /^Required — design idea: /m.test(t) && /^For each design write, first, one line — SUMMARY:/m.test(t), key + ' ' + w + ' 칸 채우기 주문 꼴');
    assert(T.SILHOUETTES[w].every(x => listPara.includes(x.en.replace(/[.;:]+$/, '').trim()) === (pool.includes(x.key) && !own.includes(x.key))), key + ' ' + w + ' 실루엣 목록 = 역할 묶음에서 우리 것(1안 · 2안) 빼고');
    assert(tpl.includes('[HAIRSTYLE: …]') && tpl.includes('[COSTUME SILHOUETTE: …]') && /^Design idea: …$/m.test(tpl) && !/^(Hairstyle|Costume silhouette): \[/m.test(tpl), key + ' ' + w + ' 칸이 제자리에');
    const pick = listPara.match(/1\) ([^;]+?)(?:; 2\)|\.$)/)[1];
    const fo = P.worldFillOpts(D, key, w);
    const good = 'SUMMARY: x\n' + tpl.replace('[HAIRSTYLE: …]', 'a sleek low chignon').replace('[COSTUME SILHOUETTE: …]', pick).replace('Design idea: …', 'Design idea: plates layered like feathers').replace('Stance and hands: …\n', '').replace('Setting detail: …', 'Setting detail: a banner hall behind her.').replace('[BUILD: …]', fo.bodies[0]).replace('[HAIR COLOUR: …]', fo.hcols[0]).replace('[COSTUME DETAILS: …]', detFor(fo, w, pick)).replace(/\[(IMPRESSION|SKIN TONE|FACE SHAPE|EYE SHAPE|EYE COLOUR|BROWS|NOSE|LIPS|CHEEKS|EYE SPACING|EYE DETAIL): …\]/g, (m0, lab) => Object.values(P.worldFillFace(D, key, w)).find(x => x.label === lab).list[0]);
    /* 2026-11-29 B8 — 광대 · 눈 간격 · 눈매 디테일 칸이 더해져 열하나, B9 — 피부색 · 눈 색은 우리 것도 목록에(그대로도 된다) */
    assert(/^Face[^:]*: \[IMPRESSION: …\]; \[SKIN TONE: …\]; \[FACE SHAPE: …\]; \[EYE SHAPE: …\]; \[EYE COLOUR: …\]; \[BROWS: …\]; \[NOSE: …\]; \[LIPS: …\]; \[CHEEKS: …\]; \[EYE SPACING: …\]; \[EYE DETAIL: …\]\.$/m.test(tpl) && /^Must differ — her face: /m.test(t) && Object.values(P.worldFillFace(D, key, w)).every(x => x.list.length && (x.keep ? !x.ours || x.list.includes(x.ours) : !x.list.includes(x.ours))), key + ' ' + w + ' 얼굴 칸 열하나(우리 것 뺀 목록 — 피부색 · 눈 색은 우리 것도, 2026-11-19 · 11-29)');
    assert(tpl.includes('[BUILD: …]') && /^Must differ — build: /m.test(t) && !fo.bodies.includes(fo.body), key + ' ' + w + ' 체형 칸(우리 체형 목록에서 우리 것 빼고 — 2026-11-29 「체형만 꼭 바꾸게」)');
    assert(tpl.split('[HAIR COLOUR: …]').length === 2 && !tpl.includes(fo.hcol) && /^Must differ — hair colour: /m.test(t) && !fo.hcols.includes(fo.hcol.replace(/[.;:]+$/, '')) && fo.hcols.length > 50, key + ' ' + w + ' 머리색 칸(고정 해제 — 낱말 전부에서 우리 것 빼고, 2026-11-29 B7)');
    assert.equal(JSON.stringify(P.worldFillErrors(D, SF, key, w, good, { style: SF.default })), '[]', key + ' ' + w + ' 채운 글 통과');
    assert(P.worldFillErrors(D, SF, key, w, good.replace(fo.bodies[0], 'a giant muscular build'), { style: SF.default }).some(e => /체형이 우리 체형 목록의 글이 아니다/.test(e)), key + ' ' + w + ' 목록 밖 체형은 걸린다');
    const bad = good.replace(/^(Light: )/m, '$1bright daylight; ');
    assert(P.worldFillErrors(D, SF, key, w, bad, { style: SF.default }).some(e => /줄이 바뀌었다/.test(e)), key + ' ' + w + ' 칸 밖이 바뀌면 걸린다');
  }
  /* 세 세계 여섯 장 겹치지 않게(2026-11-27 「gpt 설계가 3가지 세계에서 겹치지 않게」 → 「얼굴 조합만 다르게」) — 머리 갈래 여섯이 다 다르고,
     다른 세계 글과 헤어스타일 · 실루엣이 같거나 얼굴 칸이 넷 이상 같으면 걸린다. 셋까지는 통과 */
  for (const key of P.cards(D)) { const fam = Object.values(P.hairFamilyPlan(D, key)).flat().map(f => f.key); assert(fam.length === 2 * P.worldsOf(D, key).length && new Set(fam).size === fam.length, key + ' 머리 갈래 세계끼리 안 겹침 ' + fam); }
  { const key = '조조', [w1, w2] = P.worldsOf(D, key), opt = { style: SF.default };
    const fillOf = (w, hair, n) => { const t = P.buildWorldFree(D, SF, key, w, opt), tpl = P.worldFillTemplate(D, SF, key, w, opt), fo = P.worldFillFace(D, key, w);
      const sil = (t.match(/^Must differ — costume silhouette:.*$/m)[0].match(/1\) ([^;]+?)(?:; 2\)|\.$)/) || [])[1];
      let g = 'SUMMARY: x\n' + tpl.replace('[HAIRSTYLE: …]', hair).replace('[COSTUME SILHOUETTE: …]', sil).replace('Design idea: …', 'Design idea: plates layered like feathers').replace('Stance and hands: …\n', '').replace('Setting detail: …\n', '').replace('[BUILD: …]', P.worldFillOpts(D, key, w).bodies[0]).replace('[HAIR COLOUR: …]', P.worldFillOpts(D, key, w).hcols[0]).replace('[COSTUME DETAILS: …]', detFor(P.worldFillOpts(D, key, w), w, sil));
      for (const [k, lab] of [['impression', 'IMPRESSION'], ['skin_tone', 'SKIN TONE'], ['face_shape', 'FACE SHAPE'], ['eyes', 'EYE SHAPE'], ['eye_color', 'EYE COLOUR'], ['brows', 'BROWS'], ['nose', 'NOSE'], ['lips', 'LIPS'], ['cheeks', 'CHEEKS'], ['eye_spacing', 'EYE SPACING'], ['eye_detail', 'EYE DETAIL']])
        g = g.replace('[' + lab + ': …]', fo[k].list[(n[k] || 0) % fo[k].list.length]);
      return g; };
    const a = fillOf(w1, 'a sleek low chignon', {}), shift = { impression: 3, skin_tone: 1, face_shape: 2, eyes: 2, eye_color: 5, cheeks: 1, eye_spacing: 1, eye_detail: 1 };
    assert.equal(JSON.stringify(P.worldFillErrors(D, SF, key, w1, a, opt)), '[]', '세계 하나 채운 글 통과');
    const prior = [{ world: w1, tag: 'gpt1', text: a }];
    const okB = fillOf(w2, 'twin braids looped at the nape', shift);   /* 얼굴 셋(눈썹 · 코 · 입술)만 같다 */
    assert.equal(JSON.stringify(P.worldFillErrors(D, SF, key, w2, okB, Object.assign({ prior }, opt))), '[]', '다른 세계 — 얼굴 셋까지 같으면 통과');
    const sameHair = fillOf(w2, 'a sleek low chignon', shift), sameFace = fillOf(w2, 'twin braids looped at the nape', { impression: 3 });
    assert(P.worldFillErrors(D, SF, key, w2, sameHair, Object.assign({ prior }, opt)).some(e => /다른 세계 GPT 설계와 헤어스타일이 같다/.test(e)), '다른 세계와 같은 헤어스타일은 걸린다');
    assert(P.worldFillErrors(D, SF, key, w2, sameFace, Object.assign({ prior }, opt)).some(e => /얼굴 칸이 넷 이상 같다/.test(e)), '다른 세계와 얼굴 넷 이상 같으면 걸린다');
    const brief = P.buildWorldFree(D, SF, key, w2, Object.assign({ prior }, opt));
    assert(brief.includes(T.WORLD_FREE.fill.worlds) && /^Already written for her other worlds — keep clear of these: 1\) \w+ gpt1 — hairstyle a sleek low chignon; silhouette /m.test(brief), '주문 — 세 세계 줄 · 다른 세계 설계 줄');
    assert(!/^Already written/m.test(P.buildWorldFree(D, SF, key, w1, opt)), '다른 세계 글이 없으면 그 줄 없음');
  }
}
/* 우리 2안(2026-11-29 사용자 「A1 추천대로 … A5 1안도 남기는식으로 · B6 추천대로 1,2랑 우리설계 다 다르게 · B7 고정 해제 · B8 넣어줘 · B9 체형만 꼭 바꾸게」) —
   설계표 look.alt · look.pick, 조립부 lookOf · silKey · designWithPick 한 곳. 2안이 있어도 고르지 않은 세계는 1안 지시문 그대로, 2안은 A1 칸이 다 다르다.
   GPT 설계 주문 · 검사는 1안 · 2안 둘 다와 다르게 — 실루엣 · 체형 · 머리색 목록, 헤어스타일 · 머리 갈래, 다른 세계 우리 설계와의 겹침 */
{ const SF = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/style.json'), 'utf8')), opt = { style: SF.default };
  const alts = D.generals.filter(g => g.look.alt), drawn = JSON.parse(fs.readFileSync(path.join(R, 'data/img.json'), 'utf8')).img;
  assert(alts.length === D.generals.length && !D.generals.some(g => Object.values(g.look.pick || {}).includes(2) && !g.look.alt), '2안 — 모든 장수에게(' + alts.length + ' — 2026-11-29 기본 화풍 2판: 옛 판 그림 장수 ' + alts.filter(g => drawn[g.key]).length + '명도, 1안은 그대로)');
  let n2 = 0;
  for (const g of alts) for (const w of ['samguk', 'fantasy', 'mecha']) {
    const D1 = P.designWithPick(D, g.key, w, 1), c1 = P.card(D1, g.key), D2 = P.designWithPick(D, g.key, w, 2), c2 = P.card(D2, g.key);   /* c1 은 1안 — 고른 안이 2인 장수(등록 워크플로가 look.pick 을 적는다)는 P.card(D) 가 이미 2안이다 */
    if ((g.look.pick || {})[w] !== 2) assert(P.build(D, SF, g.key, w, opt) === P.build(D1, SF, g.key, w, opt) && !P.record(D, SF, g.key, w, opt).variant, g.key + ' ' + w + ' 고르지 않은 세계는 1안 그대로');
    const L1 = P.lookOf(P.card(D1, g.key), w), L2 = P.lookOf(c2, w);
    for (const k of ['impression', 'skin_tone', 'face_shape', 'eyes', 'eye_color', 'brows', 'nose', 'lips', 'eye_size', 'eye_tilt', 'mark']) assert(L2.face[k] && L2.face[k] !== L1.face[k], g.key + ' ' + w + ' 2안 ' + k);
    for (const k of ['cheeks', 'eye_spacing', 'eye_detail']) assert(!L1.face[k] || L2.face[k] !== L1.face[k], g.key + ' ' + w + ' 2안 ' + k + '(1안 값이 있으면 다르게)');
    for (const k of ['hair', 'bangs', 'hair_color', 'body']) assert(L2.silhouette[k] && L2.silhouette[k] !== L1.silhouette[k], g.key + ' ' + w + ' 2안 ' + k);
    assert(L2.face.expr === L1.face.expr && L2.face.age === L1.face.age, g.key + ' ' + w + ' 표정 · 나이는 그대로');
    assert(P.silKey(c2, w) && P.silKey(c2, w) !== P.silKey(c1, w) && P.variantOf(c2, w) === 2 && P.record(D2, SF, g.key, w, opt).variant === 2, g.key + ' ' + w + ' 2안 옷 실루엣 · 기록 variant');
    const p2 = P.build(D2, SF, g.key, w, opt); assert(p2 !== P.build(D1, SF, g.key, w, opt) && p2.includes(P.silOf(c2, w).en.replace(/[.;:]+$/, '')), g.key + ' ' + w + ' 2안 지시문'); n2++;
  }
  /* GPT 주문 — 둘 다 뺀 목록 · 검사 */
  const key = alts[0].key, w = 'samguk', D2 = P.designWithPick(D, key, w, 2), c = P.card(D, key), c2 = P.card(D2, key), L1 = P.lookOf(c, w), L2 = P.lookOf(c2, w);
  const fo = P.worldFillOpts(D, key, w), ff = P.worldFillFace(D, key, w), T2 = T.VOCAB_EN, noDot = x => String(x).replace(/[.;:]+$/, '').trim();
  assert(!fo.list.includes(noDot(P.silOf(c2, w).en)) && !fo.list.includes(noDot(P.silOf(c, w).en)), '주문 실루엣 목록 — 1안 · 2안 둘 다 뺀다');
  assert(!fo.bodies.includes(T2.body[L2.silhouette.body] + ' build') && !fo.hcols.includes(noDot(T2.hair_color[L2.silhouette.hair_color])) && fo.hairs.length === 2, '주문 체형 · 머리색 목록 — 2안 것도 뺀다');
  for (const k of ['impression', 'face_shape', 'eyes', 'brows', 'nose', 'lips']) { const tab = k === 'impression' ? T.FACE_DESIGN.impression : T2[k]; assert(!ff[k].list.includes(noDot(tab[L2.face[k]])) && !ff[k].list.includes(noDot(tab[L1.face[k]])), '주문 얼굴 ' + k + ' — 둘 다 뺀다'); }
  assert(ff.skin_tone.list.includes(noDot(T.FACE_DESIGN.skin_tone[L1.face.skin_tone])) && ff.eye_color.list.includes(noDot(T2.eye_color[L1.face.eye_color])), '피부색 · 눈 색은 우리 것도 목록에');
  const fam = P.hairFamilyPlan(D, key)[w].map(f => f.keys).flat(); assert(![L1.silhouette.hair, L2.silhouette.hair].some(h => fam.includes(h)), '머리 갈래 — 1안 · 2안 갈래는 GPT 에 안 준다');
  const t = P.buildWorldFree(D, SF, key, w, opt), tpl = P.worldFillTemplate(D, SF, key, w, opt);
  assert(/^Our own designs in her other worlds — keep clear of these too: 1\) \w+ ours 1 — hairstyle /m.test(t) && t.includes(T2.hair[L2.silhouette.hair]), '주문 — 2안 헤어 · 다른 세계 우리 설계 줄');
  const fill = (hair, over) => { let x = 'SUMMARY: x\n' + tpl.replace('[HAIRSTYLE: …]', hair).replace('[COSTUME SILHOUETTE: …]', fo.list[0]).replace('Design idea: …', 'Design idea: plates layered like feathers').replace('Stance and hands: …\n', '').replace('Setting detail: …\n', '').replace('[BUILD: …]', (over || {}).body || fo.bodies[0]).replace('[HAIR COLOUR: …]', (over || {}).hcol || fo.hcols[0]).replace('[COSTUME DETAILS: …]', (over || {}).det || detFor(fo, w, fo.list[0]));
    return x.replace(/\[(IMPRESSION|SKIN TONE|FACE SHAPE|EYE SHAPE|EYE COLOUR|BROWS|NOSE|LIPS|CHEEKS|EYE SPACING|EYE DETAIL): …\]/g, (m0, lab) => { const o = Object.values(ff).find(v => v.label === lab); return o.list[o.list.length - 1]; }); };
  const ok = fill('a sleek low chignon'); assert.equal(JSON.stringify(P.worldFillErrors(D, SF, key, w, ok, opt)), '[]', '2안 장수 — 채운 글 통과');
  const errOf = (txt, re) => P.worldFillErrors(D, SF, key, w, txt, opt).some(e => re.test(e));
  assert(errOf(fill(T2.hair[L2.silhouette.hair] + ' with a ribbon'), /우리 설계\(1안 · 2안\)와 같다/), '2안과 같은 헤어스타일은 걸린다');
  assert(errOf(fill('a sleek low chignon', { body: T2.body[L2.silhouette.body] + ' build' }), /체형이 우리 체형 목록/), '2안 체형은 걸린다');
  assert(errOf(fill('a sleek low chignon', { hcol: noDot(T2.hair_color[L2.silhouette.hair_color]) }), /머리색이 목록의 글이 아니다/), '2안 머리색은 걸린다');
  const other = ['fantasy', 'mecha'].map(x => P.lookOf(c, x).silhouette.hair).find(h => T2.hair[h] && !fo.hairs.includes(T2.hair[h]));
  assert(!other || errOf(fill(T2.hair[other]), /다른 세계 우리 설계와 헤어스타일이 같다/), '다른 세계 우리 1안 헤어스타일은 걸린다');
  console.log('PASS 우리 2안: ' + alts.length + '명 · ' + n2 + '세계 — 1안 그대로 · A1 칸 다 다르게 · 기록 variant · GPT 주문 둘 다 빼기 · 검사');
}
/* 놀이터(k_kids, 2026-11-25) — 노출 축을 많이(bold)로 줘도 드러내는 노출 글 · 상황 노출이 없고, 빈 놀이터(2026-12-03 — 전엔 배경 아이들) · 덮인 옷 줄이 실린다(화풍 다섯 꼴) */
{ const tree = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree.json'), 'utf8')), tree2 = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree-v2.json'), 'utf8'));
  for (const [st, SJ] of [['kr_drawn_rim_dewy', SX], ['api25', SX], ['mmorpg_cg', SX], ['mmorpg_cg', S], ['kv_kmmo_23d', SX]]) {
    const p = P.casualRecord(D, SJ, '조조', { treeV: 2, era: 'now', place: 'playground', ofam: 'everyday', situ: 'wet', axes: { skin_exposure: 'bold' }, posture: 'swing_sit', frame: 'full_body' }, { world: 'samguk', style: st, tree, tree2 }, 3).prompt;
    assert(/the playground is empty around her; no children or other people anywhere/.test(p) && /fully non-revealing/.test(p), st + ' 놀이터 아이들 · 덮인 옷 줄');
    assert(!/most revealing|natural cleavage|more scene-appropriate shoulder|skin clearly showing|Situation: right now/i.test(p), st + ' 놀이터 노출 글\n' + p);
  }
  /* 무기 · 갑옷 손질(2026-11-25) — 예외 줄이 실리고 무기 장신구 줄은 빠진다 */
  const g = P.casualRecord(D, S, '조조', { treeV: 2, era: 'nation', place: 'nation_camp', ofam: 'everyday', posture: 'sit_chair', support: 'none', frame: 'waist_up', body: 'front_3q', head: 'tilt', camera: 'eye', right: 'prop', left: 'prop', use: 'weapon_polish' }, { world: 'samguk', style: 'kr_drawn_rim_dewy', tree, tree2 }, 3).prompt;
  assert(/OFF-DUTY GEAR CARE/.test(g) && !/SIGNATURE ACCESSORY: off duty she carries no weapon/.test(g), '무기 손질 예외 줄\n' + g);
}

console.log('PASS 짧은 세계 그림: ' + nw + '장'); }

/* 2.5 API 판(api25, 2026-11-09 — 사용자 「A는 4~9번, B는 1~5 · 8번 … 나머지는 빼도 되잖아」) — 11-02 조조 무협 기록(kr_mmorpg v3 · gpt-image-2.5)과 견준다:
   옛 그대로 — (11-08 전 나이는 2026-12-06 나이 재분배로 뺐다) 얼굴 머리말(윤곽 · 비율 꼬리 없음) · 눈꼬리 「sharply upward」, 더한 것 — 실루엣 줄 · 무기 한 자루 · 「중요 부위」 · 은은한 표정 */
{
  const v = S.styles.api25.versions.find(x => x.v === S.styles.api25.current), lg = v.legacy25;
  assert(v.model === 'gpt-image-2.5-sunburst' && v.worldShort === false && v.casualShort === false && !lg.ageOld, 'api25 판 칸');   /* 옛 나이 표(ageOld — 11-08 전 나이)는 2026-12-06 나이 재분배(사용자 「… 기존 이미지 있는것도 포함해서 재분배 시켜줘」)로 지웠다 — 나이는 설계표 한 곳 */
  const t = P.build(D, S, '조조', 'samguk', { style: 'api25' }), f = (t.match(/^FACE — .*$/m) || [''])[0];
  assert(/^STYLE: Premium Korean MMORPG promotional character render/m.test(t) && /^OUTFIT SILHOUETTE: /m.test(t) && t.includes('It is one whole object drawn once') && /Intimate areas covered/.test(t), 'api25 세계 그림 — 더한 것');
  const age0 = T.FACE_DESIGN.age[D.generals.find(g => g.key === '조조').look.face.age];
  assert(t.includes('\n' + age0 + '\n') && f.endsWith('.') && !/Whatever the face shape|Face proportions/.test(f) && /tilting sharply upward/.test(f), 'api25 세계 그림 — 설계표 나이 · 옛 얼굴 머리말 · 눈꼬리');
  assert(P.build(D, S, '조조', 'samguk', { style: 'kr_mmorpg' }).includes('\n' + age0 + '\n'), '다른 판도 같은 설계표 나이');
  assert(/two|only these places/.test((P.build(D, S, '조조', 'mecha', { style: 'api25' }).match(/^EXPOSURE.*$/m) || [''])[0]), 'api25 메카 과감 두 곳');
  console.log('PASS 2.5 API 판(api25): 설계표 나이 · 얼굴 머리말 · 눈꼬리 + 실루엣 · 무기 · 노출 · 표정, 일상컷 11-02 꼴');
}

/* 일상컷 체형 줄(2026-11-15) — 우리 설계 그림이면 설계표 체형 글, GPT 임의 설계 그림(refFree)이면 체형 글 없이 그림의 몸만. 줄 꼴 · 칸 꼴 · 2.5 API 판 */
{ const C = require('../tools/casual-plan.cjs'), tree = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree.json'), 'utf8')), tree2 = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree-v2.json'), 'utf8'));
  const card = C.cardOf('동탁'); card.world = 'samguk'; const { n, ...sc } = C.plan(card, [1], [], { seed: 5 }).cuts[0];
  const body = T.VOCAB_EN.body[D.generals.find(g => g.key === '동탁').look.silhouette.body];
  for (const st of ['kr_drawn_rim_dewy', 'mmorpg_cg', 'api25']) {
    const fig = rf => { const r = P.casualRecord(D, SX, '동탁', sc, { world: 'samguk', style: st, tree, tree2, refFree: rf }, 1); return [(r.prompt.match(/^(?:FIGURE|Figure): .*$/m) || [''])[0], r.refDesign]; };
    const [ours, d0] = fig(false), [free, d1] = fig(true);
    assert(ours.includes(body) && /neither slimmer nor fuller/.test(ours) && !d0, st + ' 우리 설계 — 체형 글');
    assert(!free.includes(body) && /^(?:FIGURE|Figure): keep her exact build from the attached image/.test(free) && d1 === 'gpt_free', st + ' GPT 설계 — 그림의 몸만');
  }
  console.log('PASS 일상컷 체형 줄: 우리 설계 = 체형 글 · GPT 설계 = 그림의 몸만(줄 꼴 · 칸 꼴 · 2.5 API)');
}
/* 게임 코스프레 컷(2026-11-15 — 일상컷 필수 셋째) — 줄 꼴 · 칸 꼴 · 짧은 꼴 · 2.5 API 판 모두: 코스튬 줄이 들어가고, 「전설은 장신구로만 · 옷에 세력 색 금지 · 무기 장신구」 줄은 빠지고,
   옷 색 · 데니어는 얹지 않는다(상황은 2026-12-01 부터 성인 캐릭터에만 얹는다). 체형 · 식스팩 줄은 그대로(축융 — 슬림 근육형) */
{ const C = require('../tools/casual-plan.cjs'), tree = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree.json'), 'utf8')), tree2 = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree-v2.json'), 'utf8'));
  const GC = JSON.parse(fs.readFileSync(path.join(R, 'data/game-cosplay.json'), 'utf8'));
  const card = C.cardOf('축융'); card.world = 'samguk'; const base = C.plan(card, [1, 2, 3, 4, 5, 6, 7], [], { seed: 5, cosplayUsed: [] }).cuts.find(c => c.cosplay); const { n, ...sc0 } = base;
  /* 옛 재단 꼴(gc_<재단>) 기록으로 본다 — 코스튬 재단 · 실제 옷 후보 연결(2026-12-07) 뒤 계획은 gc_<재단>__<옷> */
  sc0.item = 'gc_' + sc0.cosplay.cut; delete sc0.ostyle;
  const fixed = { ...sc0, color: 'vivid', denier: 'd40', situ: 'strap', cosplay: { game: 'nier_automata', character: '2B', cut: sc0.item.slice(3), round: 1 } };
  const cutEn = (c => c.en_adult || c.en)(GC.cuts.find(x => x.key === sc0.item.slice(3))),   /* 성인 캐릭터의 덮는 재단은 en_adult(조립부와 같게 — 2026-12-15 캐릭터 위주 뒤 이 씨앗이 덮는 재단 sporty 를 뽑았다) */ want = GC.text.fixed.replace('{character}', '2B').replace('{game}', 'Nier: Automata').replace('{outfit}', GC.games.find(g => g.key === 'nier_automata').outfit).replace('{cut}', cutEn);
  let nc = 0;
  for (const [st, SJ] of [['kr_drawn_rim_dewy', SX], ['api25', SX], ['mmorpg_cg', SX], ['mmorpg_cg', S], ['kv_kmmo_23d', SX]]) {
    const p = P.casualRecord(D, SJ, '축융', fixed, { world: 'samguk', style: st, tree, tree2, cosplay: GC }, 3).prompt, ol = (p.match(/^Outfit: .*$/m) || [''])[0];
    assert(ol.startsWith('Outfit: ' + want) && !/ — in |-denier yarn/.test(ol), st + ' 코스프레 Outfit 줄 — 색 · 데니어 없이: ' + ol.slice(0, 160));
    /* 상황 노출 — 2026-12-01 「성인케릭터는 더 풀어줘」 부터 성인 코스프레 컷에도 얹는다(situFits — 재단 글로 견줌), 수위 낮춤(modest) 캐릭터는 없이 */
    const pm = P.casualRecord(D, SJ, '축융', { ...fixed, cosplay: { ...fixed.cosplay, modest: true } }, { world: 'samguk', style: st, tree, tree2, cosplay: GC }, 3).prompt;
    assert(ol.slice(('Outfit: ' + want).length).startsWith('; right now — ') && !/; right now — /.test((pm.match(/^Outfit: .*$/m) || [''])[0]), st + ' 코스프레 상황 — 성인은 실림 · 수위 낮춤은 없음');
    assert(p.includes(T.CASUAL.outputCosplay) || p.includes(T.CASUAL.short.cosplay), st + ' 코스튬 줄');
    assert(!/^(?:DESIGN \(accessory hints only\)|SIGNATURE ACCESSORY|Accessory: off duty|Her legend|Legend, carried)|never in the outfit's colours|faction's palette|identity belongs in accessories/m.test(p), st + ' 전설 · 세력 색 · 무기 장신구 줄 없이');
    assert(/^(?:FIGURE|Figure): /m.test(p) && /^(?:MIDRIFF|Midriff): /m.test(p), st + ' 체형 · 식스팩 줄 그대로');
    assert(!/\{\w+\}|undefined/.test(p), st + ' 빈 칸'); nc++;
  }
  /* 등장인물 많은 게임 1회차 — 맨 앞 「…」 자리, 쓴 캐릭터 목록 */
  const pick = { ...sc0, cosplay: { game: 'overwatch', character: '', cut: sc0.item.slice(3), round: 1, used: ['Tracer', 'Mercy'] } };
  const pp = P.casualRecord(D, SX, '축융', pick, { world: 'samguk', style: 'kr_drawn_rim_dewy', tree, tree2, cosplay: GC }, 3).prompt;
  assert(pp.includes('\nOutfit: ' + GC.text.pick.replace('{game}', 'Overwatch').replace('{used}', 'Tracer, Mercy').replace('{cut}', cutEn)), '옛 1회차 pick 자리 그대로');
  /* 2026-11-16 — 새 1회차는 계획기가 정한 캐릭터(text.assigned), 2회차는 text.again. 모든 꼴에 이름 · 게임이 들어가고 「…」 자리는 없다 */
  for (const [st, SJ] of [['kr_drawn_rim_dewy', SX], ['api25', SX], ['mmorpg_cg', S], ['kv_kmmo_23d', SX]]) for (const [round, tx] of [[1, GC.text.assigned], [2, GC.text.again]]) {
    const as = { ...sc0, cosplay: { game: 'overwatch', character: 'Kiriko', cut: sc0.item.slice(3), round } }, pa = P.casualRecord(D, SJ, '축융', as, { world: 'samguk', style: st, tree, tree2, cosplay: GC }, 3).prompt;
    assert(pa.includes('Outfit: ' + tx.replace('{character}', 'Kiriko').replace('{game}', 'Overwatch').replace('{cut}', cutEn)) && !/Outfit: …/.test(pa), st + ' ' + round + '회차 정해 둔 캐릭터 글'); }
  { const pl = C.plan(card, [1, 2, 3, 4, 5, 6, 7], [], { seed: 8, cosplayUsed: [] }).cuts.find(c => c.cosplay); assert(pl.cosplay.character && !pl.cosplay.used, '새 계획엔 pick 빈 칸이 없다 ' + JSON.stringify(pl.cosplay)); }
  /* 다른 컷은 그대로 — 일상 줄(전설은 장신구로만 · 무기 장신구) */
  const other = C.plan(card, [1, 2, 3, 4, 5, 6, 7], [], { seed: 5 }).cuts.find(c => !c.cosplay && !c.ofree), { n: n2, ...so } = other;
  const po = P.casualRecord(D, SX, '축융', so, { world: 'samguk', style: 'kr_drawn_rim_dewy', tree, tree2, cosplay: GC }, 1).prompt;
  assert(po.includes(T.CASUAL.output) && !po.includes(T.CASUAL.outputCosplay) && /never restyle the chosen outfit into her faction's palette/.test(po), '다른 컷은 일상 OUTPUT · WARDROBE 그대로');
  console.log('PASS 게임 코스프레 컷: ' + nc + ' 꼴 — 코스튬 줄 · 전설 · 세력 색 · 무기 장신구 줄 없이 · 색 · 데니어 없이 · 상황은 성인만 · 체형 · 식스팩 그대로 · 옛 1회차 pick 자리 · 정해 둔 캐릭터(assigned · again)');
}
/* 옷 색 구체 색(shade — 2026-11-16) — 모든 꼴(칸 꼴 · 2.5 API · 짧은 꼴 · 줄 꼴)의 Outfit 줄에 shade 글 하나(묶음 글의 「such as」 예시 나열 없이), 글 틀(colorLine)은 그대로.
   shade 없는 옛 장면은 hash(카드|세계|번호)로 결정적, 색 고정 옷엔 색 줄 없음 */
{ const C = require('../tools/casual-plan.cjs'), tree = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree.json'), 'utf8')), tree2 = JSON.parse(fs.readFileSync(path.join(R, 'data/casual-tree-v2.json'), 'utf8'));
  const card = C.cardOf('조조'); card.world = 'samguk'; const base = [5, 6, 7, 8, 9].map(seed => C.plan(card, [1, 2, 3, 4, 5, 6, 7], [], { seed, cosplayUsed: [] }).cuts.find(c => c.color && !c.ofree)).find(Boolean); const { n, ...sc0 } = base;
  if (sc0.ostyle) { sc0.ostyle = { ...sc0.ostyle }; delete sc0.ostyle.pattern; delete sc0.ostyle.placement; }   /* 무늬(2026-11-29) · 색 자리(placement — 2026-12-19 새 묶음 씨앗에서 이 표본이 「colour on the bottom only」 를 골랐다)는 이 검사 밖 — shade 글만 본다 */
  let nc = 0;
  for (const [st, SJ] of [['kr_drawn_rim_dewy', SX], ['api25', SX], ['mmorpg_cg', SX], ['mmorpg_cg', S], ['kv_kmmo_23d', SX]]) {
    const p = P.casualRecord(D, SJ, '조조', { ...sc0, color: 'pastel', shade: 'baby_blue' }, { world: 'samguk', style: st, tree, tree2 }, 3).prompt, ol = (p.match(/^Outfit: .*$/m) || [''])[0];
    assert(ol.includes(' — in soft pastel baby blue; the outfit colour reads clearly at first glance') && !/such as/.test(ol), st + ' shade 글 — ' + ol.slice(0, 160));
    const o1 = P.casualRecord(D, SJ, '조조', { ...sc0, color: 'pastel' }, { world: 'samguk', style: st, tree, tree2 }, 3), o2 = P.casualRecord(D, SJ, '조조', { ...sc0, color: 'pastel' }, { world: 'samguk', style: st, tree, tree2 }, 3);
    const sh = T.CASUAL.colors[0].shades.find(x => x.key === o1.scene.shade);
    assert(sh && o1.prompt === o2.prompt && o1.prompt.includes(' — in ' + sh.en + '; the outfit colour reads clearly') && !/such as/.test(o1.prompt.match(/^Outfit: .*$/m)[0]), st + ' 옛 장면 — 결정적 shade');
    /* 여러 색 묶음(2026-12-07) — (a) 묶음 line 이 colorLine 대신 (b) 자동 shade 는 hues 에 머리 갈래가 든 것을 피한다(분홍 머리 유봉) (c) 색 고정 옷엔 안 붙는다 */
    const ol2 = k => (P.casualRecord(D, SJ, '조조', { ...sc0, ...k }, { world: 'samguk', style: st, tree, tree2 }, 3).prompt.match(/^Outfit: .*$/m) || [''])[0];
    const tw = ol2({ color: 'twotone', shade: 'navy_white' }), bl = ol2({ color: 'block', shade: 'block_mint' }), pp = ol2({ color: 'pop', shade: 'white_red' });
    assert(tw.includes(' — in two clearly contrasting colours, navy blue and crisp white, each on its own piece or panel; both colours read clearly at first glance') && !tw.includes('the outfit colour reads clearly'), st + ' 투톤 줄 — ' + tw.slice(0, 200));
    assert(bl.includes(' — colour-blocked in mint, lilac and butter yellow, bold separate panels of each; every colour reads clearly at first glance'), st + ' 컬러 블록 줄 — ' + bl.slice(0, 200));
    assert(pp.includes(' — mostly crisp white with one bright cherry-red piece or trim; the single accent piece stands out clearly at first glance'), st + ' 포인트 줄 — ' + pp.slice(0, 200));
    assert.equal(P.hairHue(D, '유봉', 'samguk'), 'pink');
    for (let k = 1; k <= 8; k++) { const r = P.casualRecord(D, SJ, '유봉', { ...sc0, color: 'twotone' }, { world: 'samguk', style: st, tree, tree2 }, k), x = P.shadesOf('twotone').find(y => y.key === r.scene.shade);
      assert(x && !x.hues.includes('pink') && r.prompt.includes(' — in two clearly contrasting colours, ' + x.en + ','), st + ' 분홍 머리 — 투톤 자동 shade 가 분홍을 피한다 ' + r.scene.shade); }
    const fx = ol2({ outfit: 'a classic black maid dress with a white apron', color: 'twotone', shade: 'navy_white' });
    assert(!/contrasting colours|navy blue and crisp white/.test(fx), st + ' 색 고정 옷엔 여러 색 줄 없음 — ' + fx.slice(0, 160));
    nc++;
  }
  console.log('PASS 옷 색 shade: ' + nc + ' 꼴 — Outfit 줄에 shade 글 하나 · 옛 장면은 결정적 · 여러 색 묶음 line · hues 머리색 피함 · 색 고정 옷');
}
/* 가르마 · 머리 길이(2026-11-29 사용자 「머리길이, 가르마는 설계에서 안들어갔구나」 → 「둘 다 넣어주고」, core v10) — 그림 없는 장수의 1안 · 2안 세계 실루엣에만,
   옛 판 그림이 있는 장수는 2안에만(같은 날 「2안을 추가 했으니 1안은 그대로 두고, 2안만 설계쪽에 추가하는걸로 하자」 — 기본 화풍 2판).
   헤어 칸 「<헤어스타일>[, <길이>] with <앞머리>[ and <가르마>]」, 그린 장수의 1안은 칸이 없어 글자 그대로. 생성기에서 직접 고른 머리 길이 · 앞머리 · 가르마가 이긴다. GPT 칸 틀은 길이 · 가르마까지 비운다 */
{ const SF = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/style.json'), 'utf8')), opt = { style: SF.default }, drawn = JSON.parse(fs.readFileSync(path.join(R, 'data/img.json'), 'utf8')).img, FD = T.FACE_DESIGN;
  const NEWST = Object.keys((SF.edition || {}).styles || {}), nowSt = NEWST.length ? NEWST : [SF.default], oldOnly = k => !!drawn[k] && !nowSt.some(st => !!((drawn[k].byStyle || {})[st]));
  let np = 0, nl = 0;
  for (const g of D.generals) for (const w of ['samguk', 'fantasy', 'mecha']) for (const v of [1, 2]) {
    if (v === 2 && !g.look.alt) continue;
    const DD = P.designWithPick(D, g.key, w, v), s = P.lookOf(P.card(DD, g.key), w).silhouette;
    if (oldOnly(g.key) && v === 1) { assert(!s.parting && !s.hair_length, g.key + ' 옛 판 그림만 있는 장수의 1안엔 가르마 · 길이 없음'); continue; }   /* 지금 판 그림이 있으면 그 그림이 가르마 · 길이까지 든 설계로 그려졌다(2026-12-14 — 진도가 12-13 지금 판으로 그려져 「그린 장수」 가정이 깨졌다, tools/sam-design.py drawn_new 와 같은 판정) */
    if (!s.parting && !s.hair_length) continue;
    const p = P.build(DD, SF, g.key, w, opt), hd = T.VOCAB_EN.hair[s.hair] + (s.hair_length ? ', ' + FD.hair_length[s.hair_length] : '') + ' with ' + FD.bangs[s.bangs] + (s.parting ? ' and ' + FD.parting[s.parting] : '');
    assert(p.includes(hd), g.key + ' ' + w + ' ' + v + '안 헤어 칸 — ' + hd);
    const t = P.worldFillTemplate(DD, SF, g.key, w, opt); assert(!t.includes(hd) && !(s.parting && t.includes(FD.parting[s.parting])) && !(s.hair_length && t.includes(', ' + FD.hair_length[s.hair_length] + ' with')), g.key + ' ' + w + ' GPT 칸 틀이 길이 · 가르마까지 비운다');
    np += !!s.parting; nl += !!s.hair_length;
  }
  assert(np > 100 && nl > 50, '가르마 ' + np + ' · 길이 ' + nl);
  const g = D.generals.find(x => !drawn[x.key] && x.look.worlds.samguk.silhouette.parting && x.look.worlds.samguk.silhouette.hair_length) || D.generals.find(x => !drawn[x.key] && x.look.worlds.samguk.silhouette.parting), s = g.look.worlds.samguk.silhouette;
  const base = P.build(D, SF, g.key, 'samguk', opt), own = (params) => P.build(D, SF, g.key, 'samguk', Object.assign({}, opt, { look: { params } }));
  assert(base.includes(FD.parting[s.parting]) && !own({ parting: 'deep side part' }).includes(' and ' + FD.parting[s.parting]) && !own({ bangs: 'curtain bangs' }).includes(' and ' + FD.parting[s.parting]), '직접 고른 가르마 · 앞머리가 설계 가르마를 뺀다');
  if (s.hair_length) assert(!own({ 'hair length': 'long' }).includes(', ' + FD.hair_length[s.hair_length] + ' with'), '직접 고른 머리 길이가 설계 길이를 뺀다');
  assert(/give its length unless the cut already fixes it, and its parting when the bangs leave the parting visible/.test(P.buildWorldFree(D, SF, g.key, 'samguk', opt)), 'GPT 주문 — 헤어 글에 길이 · 가르마');
  assert(D.generals.every(g => g.look.alt), '모든 장수에 2안(2026-11-29 — 그린 장수도)');
  console.log('PASS 가르마 · 머리 길이: 가르마 ' + np + ' · 길이 ' + nl + '칸 — 헤어 칸 · GPT 칸 틀 · 직접 고른 값이 이김 · 그린 장수의 1안엔 없음');
}
/* 세계컷 확장(2026-11-29 사용자 「가장 눈에 띄는 변화는 실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고, 실루엣은 아까 위에 추천한거처럼 의상디테일 칸도 넣자.」) —
   core v11 체형 여섯 · 헤어 열둘, 세계마다 실루엣 여덟 더 · 넓힌 역할 묶음, 의상 디테일 칸(부위가 다른 둘 — 1안 worlds.<세계>.outfit_detail · 2안 look.alt.worlds.<세계>.outfit_detail).
   그린 장수 1안은 디테일이 없어 지시문 글자 그대로, 2안은 모두 디테일 둘. 디테일은 실루엣과 안 부딪치고(not_with) 살이 더 드러나는 것(bare)은 과감 노출에서만. GPT 칸 [COSTUME DETAILS: …] */
{ const SF = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/style.json'), 'utf8')), opt = { style: SF.default }, drawn = JSON.parse(fs.readFileSync(path.join(R, 'data/img.json'), 'utf8')).img, OD = T.OUTFIT_DETAILS, nd = x => String(x).replace(/[.;:]+$/, '').trim();
  for (const k of ['athletic_hourglass', 'soft_plush', 'long_legged_curvy', 'muscular_curvy', 'wasp_waist', 'top_heavy_slim']) assert(T.VOCAB_EN.body[k], '체형 ' + k);
  for (const k of ['high_ponytail', 'braided_pigtails', 'french_braid', 'bubble_ponytail', 'bun_tails', 'butterfly_layers', 'blunt_long', 'crimped_waves', 'bob_tails', 'wavy_bob', 'half_up_buns', 'side_shaved_braid'])
    assert(T.VOCAB_EN.hair[k] && T.WORLD_FREE.hairFamilies.some(f => f.keys.includes(k)), '헤어 ' + k + ' — 어휘 · 머리 갈래');
  for (const [w, n] of [['samguk', 34], ['fantasy', 35], ['mecha', 38]]) { assert.equal(T.SILHOUETTES[w].length, n, w + ' 실루엣 갈래');
    for (const r of Object.keys(T.SIL_POOLS)) assert(T.SIL_POOLS[r][w].length >= 9, r + ' ' + w + ' 묶음 아홉 이상');
    const parts = T.OUTFIT_PARTS[w].map(p => p.key); assert(parts.length === 8 && T.OUTFIT_PARTS[w].every(p => p.ko && p.en), w + ' 디테일 부위 여덟');
    for (const p of parts) { const c = OD[w].filter(d => d.part === p).length; assert(c >= 5 && c <= 8, w + ' ' + p + ' 디테일 ' + c); }
    for (const d of OD[w]) { assert(d.ko && d.en && parts.includes(d.part) && (d.not_with || []).every(k => T.SILHOUETTES[w].some(x => x.key === k)), w + ' 디테일 ' + d.key); assert(w !== 'mecha' || !d.bare, '메카 맨살 디테일 없음'); assert(d.en.split(' ').length <= 6, w + ' 디테일 글 짧게 ' + d.key); } }
  let n1 = 0, nu = 0, n2 = 0, nb = 0, maxW = 0;
  for (const g of D.generals) for (const w of ['samguk', 'fantasy', 'mecha']) {
    const d1 = ((g.worlds || {})[w] || {}).outfit_detail, d2 = (((g.look.alt || {}).worlds || {})[w] || {}).outfit_detail, row = k => OD[w].find(d => d.key === k);
    if (drawn[g.key] && !(Object.keys((SF.edition || {}).styles || {}).length ? Object.keys(SF.edition.styles) : [SF.default]).some(st => !!((drawn[g.key].byStyle || {})[st]))) assert(!d1, g.key + ' 옛 판 그림만 있는 장수 1안엔 디테일 없음');   /* 지금 판 그림이 있으면 디테일까지 든 설계로 그려졌다(2026-12-14 진도, drawn_new) */
    for (const [dd, sil] of [[d1, g.worlds[w].sil], [d2, g.look.alt.worlds[w].sil]]) if (dd) { assert(dd.length === 2 && row(dd[0]) && row(dd[1]) && row(dd[0]).part !== row(dd[1]).part && dd.every(k => !(row(k).not_with || []).includes(sil)), g.key + ' ' + w + ' 디테일 ' + dd); }
    assert(d2 && !(d1 || []).some(k => d2.includes(k)), g.key + ' ' + w + ' 2안 디테일 — 있고 1안과 안 겹친다');
    const D2 = P.designWithPick(D, g.key, w, 2), p2 = P.build(D2, SF, g.key, w, opt), L = p2.split('\n'), si = L.findIndex(l => l.startsWith('Silhouette: ')), txt = P.detailText(D2, g.key, w, opt);
    assert(txt && L[si + 1] === 'Costume details: ' + txt + '.' && !/the details are free/.test(L[si]), g.key + ' ' + w + ' 2안 — 실루엣 줄 뒤 디테일 한 줄');
    const p1 = P.build(P.designWithPick(D, g.key, w, 1), SF, g.key, w, opt); assert(!!d1 === /\nCostume details: /.test(p1), g.key + ' ' + w + ' 1안 — 디테일이 있을 때만 그 줄');
    maxW = Math.max(maxW, p1.split(/\s+/).length, p2.split(/\s+/).length); n1 += !!d1; nu += !drawn[g.key] && !!d1; n2++;
    if (d2.some(k => row(k).bare)) { nb++; assert(P.detailText(D2, g.key, w, Object.assign({ look: { exposure: 'low' } }, opt)).split('; ').length === 1, g.key + ' ' + w + ' 노출을 낮추면 살이 드러나는 디테일은 빠진다'); }
  }
  assert(maxW < 930, '기본 화풍 1안 · 2안 지시문 낱말 한도 930(2026-11-30 갑옷색 변주 · 장비 글자 규칙으로 900 → 930) — ' + maxW);
  assert(nu === D.generals.filter(g => !drawn[g.key]).length * 3 && nb > 0, '그림 없는 장수 1안 디테일 ' + nu + ' · 살 디테일 ' + nb);   /* 그림 없는 장수는 세 세계 다 — 지금 판으로 그린 장수(디테일 든 설계로 그림)는 n1 에만 센다(2026-12-14) */
  /* 생성기에서 고른 실루엣이 부딪치면 그 디테일은 빠진다 · 기록 · 긴 꼴(api25_r2) · kv */
  { const g = D.generals.find(x => !drawn[x.key]), w = 'samguk', dd = g.worlds[w].outfit_detail, clash = T.SILHOUETTES[w].find(x => dd.some(k => (OD[w].find(d => d.key === k).not_with || []).includes(x.key)));
    if (clash) assert(P.detailText(D, g.key, w, { shot: { frame: clash.key } }).split('; ').length < 2, '고른 실루엣과 부딪치는 디테일은 빠진다');
    assert.deepEqual(P.record(D, SF, g.key, w, opt).design.outfit_detail, dd, '기록 design.outfit_detail');
    assert(!('outfit_detail' in P.record(D, SF, D.generals.find(x => drawn[x.key]).key, w, opt).design), '그린 장수 1안 기록 그대로');
    const lp = P.build(D, SF, g.key, w, { style: 'api25_r2' }); assert(lp.includes('\nCOSTUME DETAILS: ' + P.detailText(D, g.key, w, {}) + '.') && lp.includes('the costume details below are fixed; design the rest freely'), '긴 꼴 — COSTUME DETAILS 줄');
    const SK = JSON.parse(JSON.stringify(SF)); SK.sections = false; SK.worldShort = false; const kp = P.build(D, SK, g.key, w, { style: 'kv_kmmo_23d' }); assert(kp.includes(' Costume details: ' + P.detailText(D, g.key, w, {}) + '.') && !/details freely\. Costume details/.test(kp), 'kv — 실루엣 칸 뒤'); }
  /* GPT 칸 — 틀 · 주문 · 검사 */
  { const key = D.generals.find(x => !drawn[x.key]).key, w = 'fantasy', tpl = P.worldFillTemplate(D, SF, key, w, opt), t = P.buildWorldFree(D, SF, key, w, opt), fo = P.worldFillOpts(D, key, w, opt), ff = P.worldFillFace(D, key, w);
    assert(/^Costume details: \[COSTUME DETAILS: …\]\.$/m.test(tpl) && /^Must differ — costume details: [^\n]*SLEEVES — 1\) /m.test(t) && fo.detPairs.length === 2, '틀 · 주문 — 디테일 칸과 부위별 목록');
    const dk = D.generals.find(x => drawn[x.key]).key; assert(/^Costume details: \[COSTUME DETAILS: …\]\.$/m.test(P.worldFillTemplate(D, SF, dk, w, opt)), '우리 디테일이 없는 1안도 칸 한 줄');
    const sil = fo.list[0], base = 'SUMMARY: x\n' + tpl.replace('[HAIRSTYLE: …]', 'a sleek low chignon').replace('[COSTUME SILHOUETTE: …]', sil).replace('Design idea: …', 'Design idea: plates layered like feathers').replace('Stance and hands: …\n', '').replace('Setting detail: …\n', '').replace('[BUILD: …]', fo.bodies[0]).replace('[HAIR COLOUR: …]', fo.hcols[0])
      .replace(/\[(IMPRESSION|SKIN TONE|FACE SHAPE|EYE SHAPE|EYE COLOUR|BROWS|NOSE|LIPS|CHEEKS|EYE SPACING|EYE DETAIL): …\]/g, (m0, lab) => Object.values(ff).find(x => x.label === lab).list[0]);
    const withDet = v => base.replace('[COSTUME DETAILS: …]', v), errs = v => P.worldFillErrors(D, SF, key, w, withDet(v), opt), good = detFor(fo, w, sil);
    assert.equal(JSON.stringify(errs(good)), '[]', '디테일 칸 — 채운 글 통과');
    const sk = T.SILHOUETTES[w].find(x => nd(x.en) === nd(sil)).key, rows = fo.detRows, same = rows.filter(r => r.part === rows[0].part).slice(0, 2);
    assert(errs(same.map(r => nd(r.en)).join('; ')).some(e => /같은 부위/.test(e)), '같은 부위 둘은 걸린다');
    assert(errs(nd(rows[0].en)).some(e => /안 채웠다/.test(e)) && errs('a gold tiara; ' + nd(rows[1].en)).some(e => /목록의 글이 아니다/.test(e)), '하나만 · 목록 밖은 걸린다');
    const ours = D.generals.find(x => x.key === key).worlds[w].outfit_detail.map(k => nd(OD[w].find(d => d.key === k).en)).join('; '); assert(errs(ours).some(e => /우리 설계\(1안 · 2안\)와 같다/.test(e)), '우리 짝은 걸린다');
    const bad = rows.find(r => (r.not_with || []).includes(sk)); if (bad) { const o2 = rows.find(r => r.part !== bad.part && !(r.not_with || []).includes(sk)); assert(errs(nd(bad.en) + '; ' + nd(o2.en)).some(e => /실루엣과 부딪친다/.test(e)), '고른 실루엣과 부딪치면 걸린다'); }
    assert(P.worldFillErrors(D, SF, key, w, withDet(good), opt, withDet(good)).some(e => /두 설계의 의상 디테일 짝이 같다/.test(e)), '두 GPT 설계가 같은 짝이면 걸린다');
    const fl = P.worldFillOpts(D, key, 'samguk', { look: { exposure: 'low' } }); assert(fl.detRows.every(r => !r.bare) && P.worldFillOpts(D, key, 'samguk', opt).detRows.some(r => r.bare), '노출을 낮추면 GPT 목록에서도 살 디테일을 뺀다'); }
  console.log('PASS 세계컷 확장: 체형 6 · 헤어 12 · 실루엣 ' + Object.values(T.SILHOUETTES).map(l => l.length).join('/') + ' · 의상 디테일 ' + Object.values(OD).map(l => l.length).join('/') + ' — 2안 ' + n2 + '칸 · 그림 없는 장수 1안 ' + n1 + '칸 · 낱말 최대 ' + maxW + ' · GPT 칸 검사');
}
/* 세계컷 가슴 재단(2026-12-09 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」) — 설계마다 chest(1안 worlds.<세계>.chest ·
   2안 look.alt.worlds.<세계>.chest), 조립부 chestCut 이 노출 줄의 「(natural )cleavage」 마디만 바꾼다. 줄 꼴(api25_r2) · 칸 꼴(기본 화풍) · GPT 주문이 다 바뀐 글을 싣는다 */
{ const SD = JSON.parse(fs.readFileSync(path.join(R, 'data/style.json'), 'utf8')), img = JSON.parse(fs.readFileSync(path.join(R, 'data/img.json'), 'utf8')).img || {};
  const NEW = Object.keys((SD.edition || {}).styles || {}), drawnAny = k => !!img[k], drawnNew = k => NEW.some(st => !!(((img[k] || {}).byStyle || {})[st]));
  assert.deepEqual(Object.keys(T.CHEST).sort(), ['sideboob', 'underboob'], '가슴 재단 열쇠');
  assert.equal(T.CHEST.underboob.en, 'the top cut short at the underbust, the soft lower curve of her bust showing beneath its edge, no cleavage line', '언더붑 글 그대로');
  assert.equal(T.CHEST.sideboob.en, 'the top open at both sides from the underarm, showing the side curve of her bust, no cleavage line', '사이드붑 글 그대로');
  /* chestCut — 마디 경계 , ; — · 앞 공백 · 맞은 말 뒤 꼬리 · 「with cleavage」 도 */
  assert.equal(P.chestCut('a, b with natural cleavage and bare shoulders; c', 'underboob'), 'a, ' + T.CHEST.underboob.en + ', bare shoulders; c', '마디 앞만 바꾸고 꼬리는 쉼표로 잇는다');
  assert.equal(P.chestCut('open — a deep chest window with cleavage framed by the chest plates; x', 'sideboob'), 'open — ' + T.CHEST.sideboob.window + '; x', '줄표 경계 · 가슴 창은 창 자리만 window 글로');
  for (const t of ['x, a deep neckline with natural cleavage, y', 'no such word here']) { assert.equal(P.chestCut(t, ''), t); assert.equal(P.chestCut(t, 'cleavage'), t); assert.equal(P.chestCut(t, undefined), t); }
  assert.equal(P.chestCut('no such word here', 'underboob'), 'no such word here', 'cleavage 가 없으면 그대로');
  for (const W of T.WORLDS) for (const c of Object.keys(T.CHEST)) { const o = P.chestCut(W.exposureBold, c), m = W.exposureBold.match(/[^,;—]*?(\s*)[^,;—]*(natural )?cleavage/);
    assert((o.includes(T.CHEST[c].en) || o.includes(T.CHEST[c].window)) && !/natural cleavage|with cleavage/.test(o) && o.split(/, /).length >= W.exposureBold.split(/, /).length, W.key + ' ' + c + ' 노출 표 글 한 마디만'); }
  const exOf = p => (p.match(/^(?:EXPOSURE|Exposure) \(bold\):.*$/m) || [''])[0], words = p => p.split(/\s+/).length;
  let n = { underboob: 0, sideboob: 0 }, nb = 0, maxW = 0;
  for (const g of D.generals) for (const w of ['samguk', 'fantasy', 'mecha']) { const got = {};
    for (const v of [1, 2]) { const sl = v === 1 ? (g.worlds || {})[w] : ((((g.look || {}).alt || {}).worlds || {})[w]); if (!sl || sl.chest == null) continue;
      assert(['cleavage', 'underboob', 'sideboob'].includes(sl.chest), g.key + ' ' + v + '안 ' + w + ' chest 값 ' + sl.chest); if (sl.chest === 'cleavage') continue;
      got[v] = sl.chest; n[sl.chest]++;
      assert(!(v === 1 && drawnAny(g.key) && !drawnNew(g.key)), g.key + ' ' + v + '안 ' + w + ' — 옛 판 그림만 있는 1안엔 가슴 재단이 없다');   /* 지금 판 그림은 가슴 재단(12-09) 뒤에 그 설계로 그려질 수 있다(2026-12-14 황월영 2안 — 12-13 지금 판). 그린 설계를 안 건드리는 건 도구 chest_cmd 의 lock(drawn_any · drawn_new) 몫 */
      const Dv = P.designWithPick(D, g.key, w, v), en = T.CHEST[sl.chest].en, win = T.CHEST[sl.chest].window, hasCut = e => e.includes(en) || e.includes(win);
      assert.equal(P.chestOf(Dv, g.key, w), sl.chest, g.key + ' ' + v + '안 ' + w + ' chestOf');
      assert(/cleavage/.test(P.exposureLine({ exposure: 'bold' }, w, g.key)), g.key + ' ' + v + '안 ' + w + ' 가슴 재단 — 노출 글에 바꿀 「cleavage」 가 없다(메카 가슴 창이 닫힌 장수)');
      for (const st of [SD['default'], 'api25_r2']) { const p = P.build(Dv, SD, g.key, w, { style: st }), e = exOf(p);
        assert(hasCut(e) && !e.includes('natural cleavage'), g.key + ' ' + v + '안 ' + w + ' ' + st + ' 노출 줄에 가슴 재단: ' + e); nb++;
        if (st === SD['default']) { assert(words(p) < 930, g.key + ' ' + v + '안 ' + w + ' 가슴 재단 지시문 낱말 ' + words(p)); maxW = Math.max(maxW, words(p)); } }
      if (v === 1 && !drawnNew(g.key) && !(g.look.pick || {})[w]) { const tpl = P.worldFillTemplate(D, SD, g.key, w, {}); assert(hasCut(exOf(tpl)), g.key + ' ' + w + ' GPT 주문 틀 — 고정 노출에 가슴 재단'); } }
    assert(!(got[1] && got[1] === got[2]), g.key + ' ' + w + ' 1안 · 2안이 같은 가슴 재단 ' + got[1]); }
  assert(n.underboob > 0 && n.sideboob > 0, '가슴 재단이 설계에 있다');
  const plain = D.generals.find(g => !g.worlds.samguk.chest && !drawnAny(g.key) && !(g.look.pick || {}).samguk);
  assert(exOf(P.build(D, SD, plain.key, 'samguk', { style: SD['default'] })).includes('natural cleavage'), '가슴 재단이 빈 설계는 노출 글 그대로');
  console.log('PASS 가슴 재단: 언더붑 ' + n.underboob + ' · 사이드붑 ' + n.sideboob + '칸 — 지시문 ' + nb + '장 · 기본 화풍 낱말 최대 ' + maxW + ' / 930'); }
