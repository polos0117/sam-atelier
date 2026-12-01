#!/usr/bin/env node
/* 1안 대조 도구(2026-11-30 사용자 「추천대로 1, 2랑 GPT 막기 먼저 만들어줘」) — 설계표 · 어휘 · 조립부를 고치기 전후에 이 공방이 낼 수 있는 지시문을 통째로 찍어 견준다.
   작업마다 저마다 쓰던 전후 대조(「그린 장수 1안 지시문 28,860장 글자 그대로」)를 한 도구로. 조립부는 생성기와 같은 lib/*.js 를 vm 으로 읽는다(tools/prompt-pack.cjs 와 같은 길).

   node tools/prompt-snapshot.cjs save <out.json> [--styles all|default|<열쇠>,…] [--kinds world,casual,gpt] [--cards 조조,유비,…] [--casual-cards 조조,…|all]
     열쇠 = 장수|세계|화풍|안|갈래|… — 값은 sha256, 갈래마다 앞 SAMPLE_N 개는 글도 같이(texts).
       world  — <장수>|<세계>|<화풍>|v<1|2>|world|exp=<노출>   장수 × 세 세계 × 살아 있는 화풍(retired 빼고 아홉) × 1안 · 2안(look.alt 가 있으면) × 노출 넷(T.EXPOSURE_KEYS — '' 는 exp=none)
       gpt    — <장수>|<세계>|<화풍>|g|gpt   GPT 칸 채우기 주문(buildWorldFree — 세계컷 5 · 6번). 우리 1안 · 2안 값을 다 빼므로 2안이 바뀌어도 바뀐다 — 잠금은 2안과 같다(새 판 그림).
                비슷한 등록작 줄(--near, tools/design-near.cjs)은 그림 저장소 기록을 읽어 설계와 무관하게 흔들려 싣지 않는다
       casual — <장수>|<세계>|<화풍>|v<고른 안>|casual|seed=7|n=<번호>   일상컷 계획기(tools/casual-plan.cjs plan — 쓴 횟수 · 최근 장면 · 코스프레 기록 없이 · 씨앗 고정) 여덟 장(2026-11-30 — CASUAL_N) +
                캐릭터만의 컷(n=90 — ownCut, 첫 노출 단계). 표본 장수(CASUAL_CARDS — 그린 여섯 · 안 그린 여섯, --casual-cards 로 바꾼다)만 — 계획기가 한 장수 세 세계에 4초쯤이라.
                고른 안 = 그 세계 기록의 generation.variant(옆 그림 저장소) · 없으면 설계표 look.pick(casual-plan designFor 와 같다)
     drawn — 「<장수>」: { any: 어느 판이든 그림 있음(1안 잠금 — sam-design.py drawn_any), now: 지금 판(style.json edition 열쇠)에 그림 있음(2안 · GPT 주문 잠금 — drawn_new) } — data/img.json
     설계표는 SAM_DESIGN_FILE 이 있으면 그 사본(검사용 — tools/prompt-pack.cjs · casual-plan.cjs 와 같은 변수).
   node tools/prompt-snapshot.cjs diff <a.json> <b.json> [--drawn] [--undrawn] [--variant 1|2|g] [--kind world,gpt,casual] [--style <열쇠>] [--card a,b] [--except a,b] [--show N] [--expect-none]
     바뀜 · 더함 · 뺌을 그린 상태(새 판 · 옛 판만 · 안 그린) × 안 × 갈래로 묶어 세고, 바뀐 장수 · 열쇠 앞 N 개(기본 20)를 적는다.
     --drawn 은 잠긴 열쇠만(v1 = drawn.any · v2 · g = drawn.now — b 의 drawn), --undrawn 은 그 밖. --except 는 그 장수를 뺀다(사용자가 그 장수 1안을 고치라고 했을 때).
     --expect-none 이면 거른 안에 바뀜 · 더함 · 뺌이 하나라도 있으면 1 로 끝난다(1안 지키기: diff before.json after.json --drawn --variant 1 --expect-none).
   걸리는 때(2026-11-30 · 370명 · 화풍 아홉): save(전부) 약 75초 · 약 9.6만 지시문(세계 79,920 · GPT 9,990 · 일상 표본 864) · 파일 약 9 MB,
   --styles default --kinds world,gpt 약 5초. 일상컷이 시간의 반쯤 — 세계컷 · 설계만 고쳤으면 --kinds world,gpt 로 충분하다(.claude/skills/design-expand) */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const SAMPLE_N = 30, SEED = 7, KINDS = ['world', 'gpt', 'casual'];
/* 일상컷 표본 — 그린 여섯(확정 손 설계 · 손으로 정한 색 초선 · 남방 피부 맹획) · 안 그린 여섯(2026-11-30 그림 없는 장수 · 남방 사마가 · 연의 왕쌍 · 채옹) */
const CASUAL_CARDS = ['조조', '관우', '초선', '손권', '여포', '맹획', '향총', '왕쌍', '조방', '사마가', '채옹', '답돈'];
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');

function load() {
  const ctx = { window: {}, console }; vm.createContext(ctx);
  for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(read(f), ctx);
  ctx.window.AtelierGameCosplay = JSON.parse(read('data/game-cosplay.json')); ctx.window.AtelierAnimeCosplay = JSON.parse(read('data/anime-cosplay.json'));   /* 애니 · 만화(2026-12-01) */   /* 게임 코스프레 목록 — 조립부가 window 에서 읽는다(prompt-pack 과 같이) */
  const D = JSON.parse(process.env.SAM_DESIGN_FILE ? fs.readFileSync(process.env.SAM_DESIGN_FILE, 'utf8') : read('data/sam-design.json'));
  return { T: ctx.window.AtelierSpec, P: ctx.window.AtelierPrompt, D, S: JSON.parse(read('data/style.json')) };
}
/* 그린 장수 — tools/sam-design.py drawn_any · drawn_new 와 같다 */
function drawnOf(S, keys) {
  const img = (JSON.parse(read('data/img.json')).img) || {}, NEW = Object.keys((S.edition || {}).styles || {}), now = NEW.length ? NEW : [S['default']], out = {};
  for (const k of keys) { const bs = (img[k] || {}).byStyle || {}; out[k] = { any: !!img[k], now: now.some(st => !!bs[st]) }; }
  return out;
}
const liveStyles = S => Object.keys(S.styles).filter(k => !S.styles[k].retired);
/* 씨앗 난수(mulberry32) — 캐릭터만의 컷 장면 */
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash32 = s => [...s].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);

function save(file, o) {
  const t0 = Date.now(), { T, P, D, S } = load();
  const live = liveStyles(S), so = o.styles || 'all';
  const styles = so === 'all' ? live : so === 'default' ? [S['default']] : String(so).split(',');
  for (const st of styles) if (!S.styles[st]) throw new Error('없는 화풍 ' + st);
  const kinds = String(o.kinds || KINDS.join(',')).split(',').filter(Boolean);
  for (const k of kinds) if (!KINDS.includes(k)) throw new Error('--kinds 는 ' + KINDS.join(' · ') + ' 가운데');
  const all = P.cards(D), only = o.cards ? String(o.cards).split(',') : null;
  if (only) for (const k of only) if (!all.includes(k)) throw new Error('없는 장수 ' + k);
  const cards = all.filter(k => !only || only.includes(k));
  const hash = {}, texts = {}, count = {};
  const put = (key, text) => { if (key in hash) throw new Error('열쇠 겹침 ' + key); hash[key] = sha(text); const kd = key.split('|')[4]; count[kd] = (count[kd] || 0) + 1; if (count[kd] <= SAMPLE_N) texts[key] = String(text); };
  for (const k of cards) {
    const c = P.card(D, k), vs = P.hasAlt(c.general) ? [1, 2] : [1];
    for (const w of P.worldsOf(D, k)) {
      const Dv = Object.fromEntries(vs.map(v => [v, P.designWithPick(D, k, w, v)]));
      for (const st of styles) {
        if (kinds.includes('world')) for (const v of vs) for (const e of T.EXPOSURE_KEYS) put([k, w, st, 'v' + v, 'world', 'exp=' + (e || 'none')].join('|'), P.build(Dv[v], S, k, w, { style: st, look: { exposure: e } }));
        if (kinds.includes('gpt')) put([k, w, st, 'g', 'gpt'].join('|'), P.buildWorldFree(D, S, k, w, { style: st }));
      }
    }
  }
  let ccards = [];
  if (kinds.includes('casual')) {
    const co = o['casual-cards'];
    ccards = (co === 'all' ? all : co ? String(co).split(',') : CASUAL_CARDS).filter(k => all.includes(k) && cards.includes(k));
    casual(P, S, styles, ccards, put);
  }
  const out = { made: new Date().toISOString(), head: gitHead(), styles, kinds, cards: only || 'all', casualCards: ccards,
    design: process.env.SAM_DESIGN_FILE ? path.resolve(process.env.SAM_DESIGN_FILE) : 'data/sam-design.json',
    drawn: drawnOf(S, all), count, ms: Date.now() - t0, hash, texts };
  fs.writeFileSync(file, JSON.stringify(out));
  console.log(`${file} — ${Object.keys(hash).length} 지시문(${Object.entries(count).map(([k, n]) => k + ' ' + n).join(' · ')}) · 화풍 ${styles.length} · 장수 ${cards.length}${kinds.includes('casual') ? ' · 일상 표본 ' + ccards.length + '명' : ''} · ${((Date.now() - t0) / 1000).toFixed(1)}초`);
  return 0;
}
/* 일상컷 — 계획기 plan(쓴 횟수 · 최근 장면 · 코스프레 기록 없이, 씨앗 고정)으로 세계마다 여덟 장(CASUAL_N — 2026-11-30, 전엔 일곱) + 캐릭터만의 컷, prompt-pack 과 같은 장면 꼴로 지시문.
   계획기는 같은 설계표(SAM_DESIGN_FILE)를 읽는다. 계획은 화풍과 무관 — 화풍마다 지시문만 다시 */
function casual(P, S, styles, ccards, put) {
  const PLAN = require('./casual-plan.cjs'), tree = JSON.parse(read('data/casual-tree.json')), tree2 = JSON.parse(read('data/casual-tree-v2.json'));
  const SLOTS = Array.from({ length: PLAN.CASUAL_N }, (_, i) => i + 1), FIXED = { overall_intensity: 'strong', skin_exposure: 'bold' };
  const sceneOf = cut => { const { n, ...sc } = cut; return { ...sc, axes: { ...FIXED, ...(sc.axes || {}) }, aspect: sc.aspect || '2:3', unlocked: sc.unlocked || [] }; };
  for (const k of ccards) {
    const card = PLAN.cardOf(k), planned = [];
    for (const w of card.worlds) {
      card.world = w;
      const Dw = PLAN.designFor(k, w), v = P.variantOf(P.card(Dw, k), w), refFree = PLAN.refFree(k, w);
      const key = (st, n) => [k, w, st, 'v' + v, 'casual', 'seed=' + SEED, 'n=' + n].join('|');
      const emit = (n, scene) => { for (const st of styles) put(key(st, n), P.casualRecord(Dw, S, k, scene, { world: w, style: st, tree, tree2, refFree }, n).prompt); };
      let cuts = [];
      try { cuts = PLAN.plan(card, SLOTS, [], { seed: SEED + card.worlds.indexOf(w), others: planned, cosplayUsed: [], shadeUsed: {} }).cuts; }
      catch (e) { for (const st of styles) put(key(st, 0), 'ERR ' + e.message); }
      planned.push(...cuts);
      for (const c of cuts) emit(c.n, sceneOf(c));
      let oc = null;
      try { oc = PLAN.ownCut(card, w, PLAN.OWN_LEVELS[0], rng(hash32(k + '|' + w) ^ SEED)); } catch (e) { for (const st of styles) put(key(st, PLAN.OWN_N), 'ERR ' + e.message); }
      if (oc) emit(PLAN.OWN_N, sceneOf({ n: PLAN.OWN_N, ...oc }));
    }
  }
}
function gitHead() { try { return require('node:child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return ''; } }

/* 열쇠 → { card, world, style, variant, kind } */
function parts(key) { const p = key.split('|'); return { card: p[0], world: p[1], style: p[2], variant: p[3], kind: p[4] }; }
/* 잠김 — 1안은 어느 판이든 그림, 2안 · GPT 주문은 지금 판 그림 */
const lockedBy = (drawn, x) => { const d = drawn[x.card] || {}; return x.variant === 'v1' ? !!d.any : !!d.now; };
const stateOf = (drawn, x) => { const d = drawn[x.card] || {}; return d.now ? '그린(새 판)' : d.any ? '그린(옛 판만)' : '안 그린'; };
function diff(fa, fb, o) {
  const A = JSON.parse(fs.readFileSync(fa, 'utf8')), B = JSON.parse(fs.readFileSync(fb, 'utf8'));
  const drawn = B.drawn || A.drawn || {}, list = v => v ? String(v).split(',') : null, card = list(o.card), except = list(o.except);
  const keep = key => {
    const x = parts(key);
    if (o.drawn && !lockedBy(drawn, x)) return false;
    if (o.undrawn && lockedBy(drawn, x)) return false;
    if (o.variant && x.variant !== (o.variant === 'g' ? 'g' : 'v' + o.variant)) return false;
    if (o.kind && !String(o.kind).split(',').includes(x.kind)) return false;
    if (o.style && x.style !== o.style) return false;
    if (card && !card.includes(x.card)) return false;
    if (except && except.includes(x.card)) return false;
    return true;
  };
  const keys = new Set([...Object.keys(A.hash), ...Object.keys(B.hash)].filter(keep));
  const res = { changed: [], added: [], removed: [] }, groups = {};
  for (const key of [...keys].sort()) {
    const a = A.hash[key], b = B.hash[key], what = a == null ? 'added' : b == null ? 'removed' : a !== b ? 'changed' : '';
    if (!what) continue;
    res[what].push(key);
    const x = parts(key), g = stateOf(drawn, x) + ' · ' + x.variant + ' · ' + x.kind;
    (groups[g] || (groups[g] = { changed: 0, added: 0, removed: 0 }))[what]++;
  }
  const n = res.changed.length + res.added.length + res.removed.length, show = Number(o.show || 20);
  console.log(`${fa} → ${fb} — 거른 열쇠 ${keys.size} · 바뀜 ${res.changed.length} · 더함 ${res.added.length} · 뺌 ${res.removed.length}`);
  for (const [g, c] of Object.entries(groups).sort()) console.log(`  ${g}: 바뀜 ${c.changed} · 더함 ${c.added} · 뺌 ${c.removed}`);
  const people = new Set([...res.changed, ...res.added, ...res.removed].map(k => parts(k).card));
  if (people.size) console.log(`  장수 ${people.size}: ${[...people].slice(0, show).join(' ')}${people.size > show ? ' …' : ''}`);
  for (const k of res.changed.slice(0, show)) console.log('  바뀜 ' + k);
  for (const k of res.added.slice(0, Math.min(show, 5))) console.log('  더함 ' + k);
  for (const k of res.removed.slice(0, Math.min(show, 5))) console.log('  뺌 ' + k);
  if (o['expect-none'] && n) { console.log(`X --expect-none — 거른 안에서 ${n} 개가 달라졌다`); return 1; }
  if (o['expect-none']) console.log('통과 — 거른 안에서 달라진 지시문 없음');
  return 0;
}

const FLAGS = new Set(['drawn', 'undrawn', 'expect-none']);
function main(argv) {
  const cmd = argv[0], pos = [], o = {};
  for (let i = 1; i < argv.length; i++) { if (argv[i].startsWith('--')) { const k = argv[i].slice(2); o[k] = FLAGS.has(k) ? true : argv[++i]; } else pos.push(argv[i]); }
  if (cmd === 'save' && pos.length === 1) return save(pos[0], o);
  if (cmd === 'diff' && pos.length === 2) return diff(pos[0], pos[1], o);
  console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 22).join('\n'));
  return 2;
}
module.exports = { save, diff, parts, drawnOf, CASUAL_CARDS };
if (require.main === module) { try { process.exit(main(process.argv.slice(2))); } catch (e) { console.error(e.stack || e.message); process.exit(1); } }
