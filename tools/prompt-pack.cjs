#!/usr/bin/env node
/* 지시문 묶음 — 브라우저 없이 생성기와 같은 지시문·기록을 파일로(element-atelier 의 tools/prompt-pack.cjs 를 옮겼다 — 2026-11-02 사용자 「1,2,3 다 해줘」).
   GPT 세션은 브라우저를 못 띄운다 — 생성기 화면(lib/studio.js)이 부르는 조립부(lib/prompt-sam.js 의 build · buildCasual)를
   같은 값으로 불러, 한 카드의 자리(사는 세계마다 세계 그림 한 장 + 일상컷 여덟 장(2026-11-30, 옛 판 일곱 장) — IMAGE_RULES 2절)의 지시문과 기록을 쓴다.
   기록(<자리>-ui.json)은 생성기 「기록 내보내기」 와 같은 꼴에 생성기 저장값(storage)을 더한 것 — 그 storage 를 생성기에 넣으면 같은 지시문이 나온다.

   node tools/prompt-pack.cjs init <카드> --dir <작업 폴더> [--plan <세계 하나의 plan.json> …]
     작업 폴더에 settings.json(고칠 수 있는 칸만)을 만든다 — 이미 있으면 덮지 않고 멈춘다.
     --plan 은 일상컷 계획기(tools/casual-plan.cjs <카드> --world <세계> --out)의 plan.json — 세계마다 하나, 여럿 준다. 일상 컷의 선택값은 계획에서만 온다.
   node tools/prompt-pack.cjs build --dir <작업 폴더>
     settings.json 을 읽어 자리마다 <자리>-prompt.txt(영문 지시문) · <자리>-gpt.md(구조형 — GPT 세션 일상컷이 낸다, lib/prompt-gpt.js) · <자리>-ui.json 과 차례표 INDEX.md 를 쓴다.
     세계 그림 자리는 우리 1안 <세계>-prompt.txt 와 2안 <세계>-prompt2.txt(+ <세계>-prompt2-ui.json — 설계표 look.alt 가 있을 때, 2026-11-29) · GPT 설계 주문 <세계>-free.txt —
     세계마다 여섯 장(1 · 2 = 1안, 3 · 4 = 2안, 5 = GPT 1, 6 = GPT 2).
     틀린 칸(없는 열쇠 · 표에 없는 값 · 사유 없는 직접 입력 · 그 카드가 안 사는 세계 · 계획에 없는 컷)이 하나라도 있으면 아무것도 쓰지 않고 1 로 끝난다.
   node tools/prompt-pack.cjs submit <채운 일상컷 지시문 파일> [--out <파일>]
     자유 설계 칸(2026-12-15) — 「…」 를 채운 지시문에서 설계 주문 줄을 뺀 제출본 <파일>-submit.txt 를 쓴다. 그림은 이 글로 그리고, 기록 generation.free_prompt 에 채운 지시문 통째, submitted_prompt 에 이 글.

   자리 — <세계>(세계 그림 — 첨부 없이 한 장씩) · <세계>-casualN(일상컷 — 그 세계 그림 첨부). 화풍은 늘 기본(data/style.json default). 고칠 수 있는 칸:
     worlds.<세계>   variant(1 · 2 — 그 세계에서 고른 우리 설계. 일상컷 · 기록이 이 안으로 지어진다. 처음 값은 설계표 look.pick, 2안(3 · 4번)을 골랐으면 2 로 바꾸고 build) ·
                     notes(scene · outfit · custom — 직접 입력, why) · look(params · faceDesignOn · silhouetteOn · exposure — 표에 없는 외형은 직접 입력이라 why) ·
                     shot(scene — 설계표 장면 변주 열쇠 · time · pose · expr · frame(실루엣 — 세계마다 제 갈래 · 비우면 장수 설계값 worlds.<세계>.sil · free 면 없음) — 표의 값)
     casual.<자리>   scene · outfit · custom(직접 입력 — why) · exposure(moderate · low — 그 컷만 피부 노출 축을 낮춘다, why 필요) · gloss(피부 광택 matte · soft · dewy · glossy — 비우면 화풍 기본) · situ(none — 상황 노출 컷 · 갈래 자유 컷이 노출을 낮춰도 막혔을 때만 상황을 뺀다, why 필요) · 나머지는 계획 그대로
     세계 그림의 노출은 worlds.<세계>.look.exposure. 낮추는 것은 필터 거절 뒤 노출 낮추기(사용자 2026-11-01 「필터 문제로 막히면 재시도 후, 노출 수위를 낮춰가며 재시도로」 — IMAGE_RULES 1절) 에만 */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { window: {}, console }; vm.createContext(ctx);
for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(read(f), ctx);
/* 기질(2026-12-03, lib/temper.js — 네 공방 같은 사본) — 생성기 화면과 같은 지시문(세계컷 기본 자세 · 계획의 일상 반응). 계획기 · 묶음 도구 · API 도구 · GPT 칸 채우기 검사가 같은 글을 보게 */
vm.runInContext(read('lib/temper.js'), ctx); ctx.window.AtelierTemper.use({ table: JSON.parse(read('data/temper.json')), cast: JSON.parse(read('data/temper-cast.json')) });
const T = ctx.window.AtelierSpec, C2 = ctx.window.AtelierCasualTreeV2, P = ctx.window.AtelierPrompt;
/* SAM_DESIGN_FILE — 검사용 설계표 사본(2026-11-30 — 모두 2안이 생겨 「2안 없는 장수」 길을 사본으로 본다, tests/prompt-gpt.cjs) */
const D = JSON.parse(process.env.SAM_DESIGN_FILE ? fs.readFileSync(process.env.SAM_DESIGN_FILE, 'utf8') : read('data/sam-design.json')), S = JSON.parse(read('data/style.json'));
const tree = JSON.parse(read('data/casual-tree.json')), tree2 = JSON.parse(read('data/casual-tree-v2.json'));
const GC = JSON.parse(read('data/game-cosplay.json')); ctx.window.AtelierGameCosplay = GC; ctx.window.AtelierAnimeCosplay = JSON.parse(read('data/anime-cosplay.json'));   /* 애니 · 만화 코스프레(2026-12-01) — 조립부가 출처로 고른다 */   /* 게임 코스프레 목록(2026-11-15) */
const PLAN = require('./casual-plan.cjs'), STYLE = S['default'];
const GPT = require('../lib/prompt-gpt.js');   /* GPT 세션용 구조형(docs/IMAGE_AUTOMATION.md 4절) */
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const DEFS = (T.PARAM_DEFS || []).filter(d => T.IDENTITY_GROUPS.includes(d.group) && !T.IDENTITY_EXCLUDED.includes(d.key));
const keys = rows => rows.map(r => Array.isArray(r) ? r[0] : r.key).filter(v => v && v !== '__custom__');
const TEXT = T.NOTES.map(n => n.id);
const SHOT = { scene: null, time: T.WORLD_TIMES, pose: T.WORLD_POSES, expr: Object.keys(T.EXPRESSION_DETAIL || {}).map(k => [k]), frame: [].concat(...Object.values(T.SILHOUETTES)) };   /* frame — 실루엣(세계마다 제 갈래 — 다른 세계 열쇠면 표에 없다고 나온다) */
const FIXED = { overall_intensity: 'strong', skin_exposure: 'bold' };

function cardOf(key) { return PLAN.cardOf(key); }
const worldFile = (key, w) => P.fileName(key, w, STYLE);
/* 자리 — 세계마다 세계 그림, 그 뒤에 그 세계의 일상컷(계획에서) */
function slots(card, plans) {
  const out = [];
  for (const w of card.worlds) {
    out.push({ slot: w, kind: 'world', world: w, attach: [] });
    for (const p of plans.filter(p => p.world === w)) for (const c of p.cuts) out.push({ slot: w + '-casual' + c.n, kind: 'casual', world: w, attach: [worldFile(card.key, w)], cut: c });
  }
  return out;
}
const readPlans = list => (list || []).map(f => ({ ...JSON.parse(fs.readFileSync(f, 'utf8')), path: path.resolve(f) }));

function initSettings(card, planPaths) {
  const plans = readPlans(planPaths);
  for (const p of plans) {
    if (p.card !== card.key) throw new Error('계획이 다른 카드 것이다: ' + p.card);
    if (!card.worlds.includes(p.world)) throw new Error(card.key + ' 는 ' + p.world + ' 에 안 산다');
  }
  if (new Set(plans.map(p => p.world)).size !== plans.length) throw new Error('한 세계에 계획 하나');
  return {
    _: 'tools/prompt-pack.cjs 의 설정 — 고칠 수 있는 칸만 있다. 직접 입력(글 칸 · 표에 없는 외형)엔 why 에 까닭을 적는다. 고친 뒤 build',
    card: card.key, style: STYLE, plans: plans.map(p => p.path),
    worlds: Object.fromEntries(card.worlds.map(w => [w, { variant: P.variantOf(card.c, w), notes: {}, look: { params: {}, faceDesignOn: true, silhouetteOn: true, exposure: T.EXPOSURE_DEFAULT }, shot: {}, why: '' }])),
    casual: Object.fromEntries(slots(card, plans).filter(s => s.kind === 'casual').map(s => [s.slot, { scene: '', outfit: '', custom: '', gloss: '', color: '', denier: '', situ: '', why: '' }]))
  };
}

function validate(set, card, plans) {
  const errs = [], list = slots(card, plans);
  const unknown = (obj, allowed, where) => Object.keys(obj || {}).forEach(k => { if (!allowed.includes(k)) errs.push(where + ' 에 없는 칸 ' + k); });
  if (set.card !== card.key) errs.push('settings.card 가 ' + card.key + ' 가 아니다');
  if (set.style !== STYLE) errs.push('화풍은 기본(' + STYLE + ') 하나다 — data/style.json');
  unknown(set.worlds, card.worlds, 'worlds');
  for (const w of card.worlds) {
    const x = (set.worlds || {})[w], where = 'worlds.' + w;
    if (!x) { errs.push(where + ' 가 없다'); continue; }
    unknown(x, ['variant', 'notes', 'look', 'shot', 'why'], where);
    if (x.variant != null && x.variant !== 1 && x.variant !== 2) errs.push(where + '.variant 는 1 · 2(고른 우리 설계 — 1안 · 2안)');
    if (x.variant === 2 && !P.hasAlt(card.c.general)) errs.push(where + '.variant 가 2 인데 ' + card.key + ' 에 2안(look.alt)이 없다 — python3 tools/sam-design.py alt ' + card.key);
    unknown(x.notes, TEXT, where + '.notes');
    let manual = TEXT.some(k => ((x.notes || {})[k] || '').trim());
    const l = x.look || {};
    unknown(l, ['params', 'faceDesignOn', 'silhouetteOn', 'exposure'], where + '.look');
    if (!T.EXPOSURE_KEYS.includes(l.exposure)) errs.push(where + '.look.exposure 는 ' + T.EXPOSURE_KEYS.map(k => k || "''").join(' · ') + ' 중 하나');
    for (const k of ['faceDesignOn', 'silhouetteOn']) if (typeof l[k] !== 'boolean') errs.push(where + '.look.' + k + ' 는 true · false');
    for (const [k, v] of Object.entries(l.params || {})) {
      const base = k.replace(/_custom$/, ''), d = DEFS.find(x => x.key === base);
      if (!d) { errs.push(where + '.look.params 에 없는 외형 ' + k); continue; }
      if (typeof v !== 'string' || !v) { errs.push(where + '.look.params.' + k + ' 는 글'); continue; }
      if (k !== base) { manual = true; if ((l.params || {})[base] !== '__custom__') errs.push(where + '.look.params.' + k + ' 는 ' + base + ' 가 __custom__ 일 때만'); continue; }
      if (v === '__custom__') { if (!((l.params || {})[k + '_custom'] || '').trim()) errs.push(where + '.look.params.' + k + '_custom 이 비었다'); continue; }
      if (!keys(d.options).includes(v) && !(T.COLOR_KEYS[k] && /^#[0-9a-f]{6}$/i.test(v))) errs.push(where + '.look.params.' + k + ' 의 값 ' + v + ' 가 표에 없다(직접 입력은 __custom__ + ' + k + '_custom)');
    }
    unknown(x.shot, Object.keys(SHOT), where + '.shot');
    const sh = x.shot || {}, norm = P.normShot(D, card.key, w, sh);
    for (const k of Object.keys(SHOT)) if (sh[k] && norm[k] !== sh[k]) errs.push(where + '.shot.' + k + ' 의 값 ' + sh[k] + ' 가 표에 없다');
    if (manual && !(x.why || '').trim()) errs.push(where + ' 에 직접 입력이 있는데 why 가 비었다');
  }
  const cs = list.filter(s => s.kind === 'casual').map(s => s.slot);
  unknown(set.casual, cs, 'casual');
  for (const s of cs) {
    const x = (set.casual || {})[s];
    if (!x) { errs.push('casual.' + s + ' 가 없다'); continue; }
    unknown(x, [...TEXT, 'exposure', 'gloss', 'color', 'denier', 'situ', 'why'], 'casual.' + s);
    if (x.situ != null && x.situ !== '') { if (x.situ !== 'none') errs.push('casual.' + s + '.situ 는 none(빼기)만 — 상황은 계획기가 정한다'); else if (!(x.why || '').trim()) errs.push('casual.' + s + '.situ 를 뺐는데 why(막힌 까닭)가 비었다'); }   /* 상황 노출(2026-11-09) — 막혔을 때 노출 낮추기와 같은 몫 */
    if (x.denier != null && x.denier !== '' && x.denier !== 'none' && !(T.CASUAL.deniers || []).some(g => g.key === x.denier)) errs.push('casual.' + s + '.denier 는 ' + T.CASUAL.deniers.map(g => g.key).join(' · ') + ' · none 중 하나(비우면 계획기가 정한 값)');
    if (x.color != null && x.color !== '' && !(T.CASUAL.colors || []).some(g => g.key === x.color)) errs.push('casual.' + s + '.color 는 ' + T.CASUAL.colors.map(g => g.key).join(' · ') + ' 중 하나(비우면 계획기가 고른 갈래)');
    if (x.gloss != null && x.gloss !== '' && !(T.CASUAL.glosses || []).some(g => g.key === x.gloss)) errs.push('casual.' + s + '.gloss 는 ' + T.CASUAL.glosses.map(g => g.key).join(' · ') + ' 중 하나(비우면 화풍 기본)');
    if (x.exposure != null && x.exposure !== '') { if (!['moderate', 'low'].includes(x.exposure)) errs.push('casual.' + s + '.exposure 는 moderate · low(낮추기만)'); else if (!(x.why || '').trim()) errs.push('casual.' + s + '.exposure 를 낮췄는데 why(막힌 까닭)가 비었다'); }
    if (TEXT.some(k => (x[k] || '').trim()) && !(x.why || '').trim()) errs.push('casual.' + s + ' 에 직접 입력이 있는데 why 가 비었다');
  }
  for (const p of plans) {
    if (p.card !== card.key || !card.worlds.includes(p.world)) { errs.push('계획 ' + p.path + ' 이 이 카드 · 세계 것이 아니다'); continue; }
    if (p.style && p.style !== STYLE) errs.push('계획 ' + p.world + ' 의 화풍 ' + p.style + ' 가 기본이 아니다');
    for (const cut of p.cuts) {
      const { n, ...sc } = cut, fixed = C2.repair(C2.make(tree2, tree), { ...sc }, card.g);
      for (const k of C2.ORDER) if ((fixed[k] || '') !== (sc[k] || '')) errs.push(`계획 ${p.world} 컷 ${n} 의 ${k}=${sc[k]} 가 트리에 안 맞는다`);
    }
  }
  return errs;
}

/* 생성기 저장값(lib/studio.js 의 save() 꼴) — 그 카드 · 세계 · 자리 하나 */
function storageOf(card, s, x, scene) {
  const nk = card.key + '|' + (s.kind === 'casual' ? 'casual' : s.world);
  const st = { card: card.key, out: s.kind === 'casual' ? 'casual' : 'world', world: s.world, style: STYLE, notes: {}, looks: {}, shots: {}, walked: {}, casualN: s.cut ? s.cut.n : 1, scenes: {} };
  if (s.kind === 'world') { st.notes[nk] = x.notes || {}; st.looks[nk] = x.look; st.shots[nk] = P.normShot(D, card.key, s.world, x.shot); }
  if (scene) st.scenes[card.key] = scene;
  return st;
}
/* 그 세계에서 고른 우리 설계(1안 · 2안)로 지을 설계표 — settings worlds.<세계>.variant(없으면 설계표 look.pick, 2026-11-29) */
const designOf = (card, set, w, v) => P.designWithPick(D, card.key, w, v || ((set.worlds || {})[w] || {}).variant || P.variantOf(card.c, w));
function recordOf(card, set, s, v) {
  if (s.kind === 'world') {   /* 세계 그림 — v 1 이면 <세계>-prompt.txt(1안), 2 면 <세계>-prompt2.txt(2안) */
    const x = set.worlds[s.world], opts = { style: STYLE, notes: x.notes || {}, look: x.look, shot: P.normShot(D, card.key, s.world, x.shot) };
    return { ...P.record(P.designWithPick(D, card.key, s.world, v || 1), S, card.key, s.world, opts), record: `records/${card.key}/${s.world}.${STYLE}-ui.json`, storage: storageOf(card, s, x) };
  }
  const { n, ...cut } = s.cut, x = set.casual[s.slot];
  const scene = { ...cut, axes: { ...FIXED, ...(cut.axes || {}) }, aspect: cut.aspect || '2:3', unlocked: cut.unlocked || [] };   /* 화면비는 계획대로(2026-11-23 — 옛 계획은 2:3) */
  for (const k of TEXT) if ((x[k] || '').trim()) scene[k] = x[k]; else delete scene[k];
  if (x.exposure) scene.axes.skin_exposure = x.exposure;
  if (x.gloss) scene.gloss = x.gloss;
  if (x.color) scene.color = x.color;
  if (x.situ === 'none') { delete scene.situ; delete scene.ofreeSitu; }   /* 상황 노출(2026-11-09) — 막혀 뺄 때만(갈래 자유 컷의 상황도, 2026-11-11) */
  if (x.denier === 'none') delete scene.denier; else if (x.denier) scene.denier = x.denier;   /* 데니어(2026-11-08) — none 이면 비침 줄 없이 */   /* 옷 색 갈래(2026-11-08) — 비우면 계획기가 나눠 준 갈래 */   /* 피부 광택 단계(2026-11-06) — 비우면 화풍 기본 */
  return { ...P.casualRecord(designOf(card, set, s.world), S, card.key, scene, { world: s.world, style: STYLE, tree, tree2, refFree: PLAN.refFree(card.key, s.world) }, n), record: PLAN.recordRel(card.key, s.world, n), storage: storageOf(card, s, x, scene) };
}

function outfitCatalog(t) {
  return '# Our outfit catalog — every outfit type we already use for casual cuts\n\nFor a free-outfit cut, design an outfit that is NOT on this list.\n\n' +
    (t.outfits || []).map(f => '## ' + f.key + ' — ' + f.en + '\n' + (f.items || []).map(i => '- ' + i.en).join('\n')).join('\n\n') + '\n';
}
/* 그 자리의 그림 크기(2026-11-23) — 세계 그림은 2:3, 일상컷은 기록의 scene.aspect(계획) */
const sizeOf = (s, rec) => { const a = s.kind === 'world' ? '2:3' : ((rec.scene || {}).aspect || '2:3'), wh = C2.aspectSize({ v2: tree2, v1: tree }, a); return a + ' ' + wh[0] + '×' + wh[1]; };
function build(dir) {
  const set = JSON.parse(fs.readFileSync(path.join(dir, 'settings.json'), 'utf8'));
  const card = cardOf(set.card), plans = readPlans(set.plans);
  const errs = validate(set, card, plans);
  if (errs.length) { for (const e of errs) console.error('  X ' + e); console.error('settings.json 에 ' + errs.length + ' 가지 — 아무것도 안 썼다'); return 1; }
  const out = slots(card, plans).map(s => ({ s, rec: recordOf(card, set, s) }));
  const alt = P.hasAlt(card.c.general), alts = alt ? out.filter(o => o.s.kind === 'world').map(o => ({ s: o.s, rec: recordOf(card, set, o.s, 2) })) : [];   /* 우리 2안(2026-11-29) — <세계>-prompt2.txt */
  for (const { s, rec } of out) if (!rec.prompt) { console.error('  X ' + s.slot + ' 지시문이 비었다'); return 1; }
  /* GPT 세션용 구조형 — 같은 지시문을 칸으로 옮긴 것. 일상컷의 몸 볼륨은 그 세계 그림 SILHOUETTE 의 체형 칸에서 */
  const bodyOf = w => { const Dw = designOf(card, set, w), m = (P.build(Dw, S, card.key, w, { style: STYLE }) || '').match(/^SILHOUETTE:\s*([^;\n]+)/m); return m ? m[1] : P.bodyText(Dw, card.key, w); };
  /* 기준 판(format kv, 2026-11-05)의 세계 그림은 이미 칸으로 나뉜 영문 네 칸 — 구조형으로 옮기지 않고 그대로 낸다 */
  /* 화풍 칸이 따로 붙는 판(worldTail — kr_promo_hikey: 피부색 · 조명 · 카메라 칸)도 그대로 — 옛 구조형 화풍 칸(림 조명)이 그 칸과 부딪친다.
     일상컷 묶음(casualKit — 화풍 글 · 설계 얼굴 · 피부색 · 하이키)이 있는 판의 일상컷도 그대로 — 구조형은 화풍 · 설계 얼굴을 버린다(2026-11-08 kr_promo_hikey 기본) */
  const SV = (S.styles[STYLE].versions || []).find(v => v.v === S.styles[STYLE].current) || {}, LEG = !!SV.legacy25,   /* 2.5 글 판(legacy25 — api25 · kr_mmorpg_26, 2026-11-10)은 세계 그림 · 일상컷 모두 영문 그대로 — 구조형으로 옮기면 2.5 글이 아니게 된다 */
    KV = LEG || SV.format === 'kv' || !!SV.worldTail || P.worldShortOn(S, STYLE), KIT = LEG || !!SV.casualLegacy || !!SV.casualKit || P.casualShortOn(S, STYLE);   /* casualLegacy(일상컷만 2.5 글 긴 꼴 — kr_drawn_rim_dewy, 2026-11-11)도 영문 그대로 */
  for (const o of out) {
    const same = { text: o.rec.prompt, unknown: [] };
    const g = o.s.kind === 'world' ? (KV ? same : GPT.world(o.rec.prompt)) : (KIT ? same : GPT.casual(o.rec.prompt, { bodyText: bodyOf(o.s.world) }));
    if (g.unknown.length) { console.error('  X ' + o.s.slot + ' 구조형에 못 옮긴 줄: ' + g.unknown.map(l => l.slice(0, 50)).join(' | ')); return 1; }
    o.gpt = g.text;
  }
  for (const { s, rec, gpt } of out) {
    fs.writeFileSync(path.join(dir, s.slot + '-gpt.md'), gpt);
    fs.writeFileSync(path.join(dir, s.slot + '-prompt.txt'), rec.prompt);
    fs.writeFileSync(path.join(dir, s.slot + '-ui.json'), JSON.stringify(rec, null, 1) + '\n');
    /* GPT 임의 설계 주문(2026-11-09 「2장은 우리쪽 설계, 2장은 gpt 임의 설계로」) — 세계 그림 자리마다 <세계>-free.txt. 우리 1안 · 2안 둘 다와 다르게(2026-11-29) */
    if (s.kind === 'world') fs.writeFileSync(path.join(dir, s.slot + '-free.txt'), P.buildWorldFree(D, S, card.key, s.world, { style: STYLE, near: require('./design-near.cjs').near(card.key, s.world) }));
    /* 게임 코스프레 1회차의 2회차 몫(2026-11-15 — 원소와 같은 꼴) — 그리는 쪽이 더 고를 캐릭터가 없을 때 낼 지시문 */
    const ag = s.kind === 'casual' && P.cosplayAgainScene(s.cut);
    if (ag) { const { n: _n, ...as } = ag, x = set.casual[s.slot] || {}, sc = { ...as, axes: { ...FIXED, ...(as.axes || {}) }, aspect: as.aspect || '2:3', unlocked: as.unlocked || [] }; if (x.exposure) sc.axes.skin_exposure = x.exposure; if (x.gloss) sc.gloss = x.gloss;
      fs.writeFileSync(path.join(dir, s.slot + '-again-prompt.txt'), P.casualRecord(D, S, card.key, sc, { world: s.world, style: STYLE, tree, tree2 }, s.cut.n).prompt); }
  }
  for (const { s, rec } of alts) {   /* 우리 2안 세계 그림(2026-11-29) — 3 · 4번 */
    fs.writeFileSync(path.join(dir, s.slot + '-prompt2.txt'), rec.prompt);
    fs.writeFileSync(path.join(dir, s.slot + '-prompt2-ui.json'), JSON.stringify(rec, null, 1) + '\n');
  }
  /* 옷 목록(같은 날 「일상컷도 우리쪽 의상자료를 참고하라고해서 여기 없는걸 선택하라고 하자」) — 옷 자유 컷은 이 목록에 없는 옷을 짓는다 */
  fs.writeFileSync(path.join(dir, 'outfit-catalog.md'), outfitCatalog(tree));
  /* 게임 코스프레 컷(2026-11-15) — 자리마다 게임 · 캐릭터(2026-11-16 부터 계획기가 정한다 — 옛 계획의 1회차만 고르기) · 재단 · 기록할 generation.cosplay · 2회차로 넘길 때의 줄(옛 pick 칸만) */
  const cosRows = out.filter(o => o.s.kind === 'casual' && P.isCosplay(o.s.cut)).map(({ s }) => {
    const cs = s.cut.cosplay || {}, L = P.cosplayList(s.cut, GC), gm = L.games.find(g => g.key === cs.game) || {}, cut = P.cosplayCut(s.cut), cu = L.cuts.find(c => c.key === cut) || {}, pick = P.cosplayNeedsFill(s.cut, GC), rc = P.cosplayRecord(s.cut, GC) || {};   /* 애니 · 만화 목록도(2026-12-01) */
    const again = pick && P.cosplayAgainScene(s.cut) ? s.slot + '-again-prompt.txt' : '';
    return `| ${s.slot} | ${rc.source === 'anime' ? '(애니 · 만화) ' : ''}${gm.ko || cs.game} | ${pick ? '옛 1회차 — 고르기(이미 쓴: ' + ((cs.used || []).join(', ') || '없음') + ')' : (cs.character || gm.character) + (cs.round === 2 ? ' · 2회차' : gm.many ? ' · 1회차(정해 둠)' : '')} | ${cu.ko || cut} | \`{"game": "${gm.key}", "character": "${pick ? '<그린 캐릭터 이름>' : cs.character || gm.character}", "cut": "${cut}", "source": "${rc.source || 'game'}"}\` | ${pick ? (again ? '`' + again + '` — ' + s.cut.cosplay.again.character + ' · ' + ((GC.cuts.find(c => c.key === s.cut.cosplay.again.cut) || {}).ko || s.cut.cosplay.again.cut) + '(2회차)' : '— (쓴 캐릭터가 없다 — 늘 고를 수 있다)') : '—'} |`;
  });
  const rows = out.map(({ s, rec, gpt }, i) => `| ${i + 1} | ${s.slot} | ${s.kind === 'world' ? '세계 그림(첨부 없이)' : '일상(버전2)'} | ${s.attach.join(' + ') || '없음'} | ${sizeOf(s, rec)} | ${rec.file} | ${rec.record} | ${sha(rec.prompt).slice(0, 12)} | ${sha(gpt).slice(0, 12)} |`);
  fs.writeFileSync(path.join(dir, 'INDEX.md'), `# ${card.key}(${card.c.ko}) — 지시문 묶음\n\n만든 때 ${new Date().toISOString()} · 화풍 ${STYLE} · 사는 세계 ${card.worlds.join(' · ')} · 계획 ${plans.map(p => p.world).join(' · ') || '없음(일상 자리 없음)'}\n\n` +
    '**세계 그림 → 멈춤 → 일상컷.** 세계 그림은 세계마다 **여섯 장**(기준 그림 없이 한 장씩 — 2026-11-29 사용자 「세계컷은 세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장으로 바꿔줘」): ' +
    '**1 · 2 = 우리 1안 `<세계>-prompt.txt` 두 번, 3 · 4 = 우리 2안 `<세계>-prompt2.txt` 두 번(같은 장수를 얼굴 · 헤어 · 머리색 · 체형 · 옷 실루엣까지 다르게 지은 둘째 설계 — 설계표 `look.alt`), 5 = GPT 설계 1, 6 = GPT 설계 2**(`<세계>-free.txt` 하나로 두 설계 — 각 한 장). ' +
    (alt ? '' : '**이 장수는 2안이 없다** — 3 · 4 를 그리려면 코드 저장소에서 `python3 tools/sam-design.py alt ' + card.key + '` 로 먼저 짓고 build 를 다시 돌린다(그린 장수를 다시 그릴 때만). ') +
    '**2안(3 · 4번)을 고르면** settings.json 의 `worlds.<세계>.variant` 를 2 로 바꿔 build 를 다시 돌린 뒤 일상컷을 그리고(일상컷의 체형 줄 · 기록이 2안으로), 올릴 기록은 `<세계>-prompt2-ui.json` 에 `generation.design: "ours"` · `generation.variant: "ours2"`(1안이면 `"ours1"`, GPT 설계면 `"gpt1"` · `"gpt2"`)를 더한 것 — 올리면 그림 등록 워크플로의 「고른 안」 단계가 이 칸을 읽어(`python3 tools/sam-design.py picks`) 설계표 `look.pick.<세계>` 를 맞춰 커밋한다 — GPT 세션은 설계표를 손대지 않는다(고치면 글 원본 가드가 되돌린다 — AGENTS.md 7절, API 길은 `tools/api-draw.cjs stage` 가 바로 적는다). ' +
    'GPT 설계 주문(설계 주문 — **2026-11-18 칸 채우기**(사용자 「세계컷은 gpt한테 너무 위임하면 안되겠다」 → 「크게는 우리거를 따르는데, 헤어스타일, 의상은 무조건 다르게. 나머지는 같아도되고, 달라도되고 … 의상만 우리 실루엣 안에서만」): 주문 아래 우리 설계 지시문을 통째로 주고 GPT 는 표시한 칸만 채운다 — [HAIRSTYLE: …](우리와 다르게) · [COSTUME SILHOUETTE: …](역할 목록에서 우리 것 말고 하나, 글 그대로) · Design idea(고사 · 상징 특징 하나를 의상 구조에) 는 반드시, [BUILD: …] 은 우리 체형 목록에서 하나를 글 그대로(우리 것 그대로도 된다 — 2026-11-18 「피부랑 체형까지는 바꿈 허용해줘」), Face 줄은 얼굴 칸 여덟([IMPRESSION] · [SKIN TONE] · [FACE SHAPE] · [EYE SHAPE] · [EYE COLOUR] · [BROWS] · [NOSE] · [LIPS] — 칸마다 우리 목록에서 우리 것 말고 하나를 글 그대로, 두 장도 칸마다 서로 다르게, 웃는 입은 목록에 없다 — 2026-11-19 「Face 쪽은 다 다르게로 하자」), 표정 줄은 고쳐도 되고, Stance and hands · Setting detail 은 채우거나 지운다. 나머지 줄(화풍 · 피부 마감 · 빛 · 색 · 무기 · 노출 · 세계 · 몸 방향 · 구도 · 제약)은 글자 그대로. 첫 줄 SUMMARY:. 두 장은 헤어스타일 · 실루엣이 서로 다르게. `node tools/world-fill-check.cjs <장수> <세계> <채운 글> [--other <다른 장>]` 이 보고, `api-draw free` 는 틀을 안 지킨 글을 그리지 않는다. 같은 날 앞서 넣은 A안 · B안(목록 밖 외곽) · 「얼굴은 우리와 다르게」 는 이것으로 바뀌었다. 2026-11-29 부터 GPT 설계는 우리 1안 · 2안 둘 다와 헤어스타일 · 머리색([HAIR COLOUR: …] — 고정 해제) · 체형(꼭 다르게) · 실루엣 · 얼굴 칸이 다르다 — 피부색 · 눈 색만 우리 것 그대로도 된다, 얼굴 칸에 광대 · 눈 간격 · 눈매 디테일이 더해졌다; 2026-11-29 세계컷 확장 — [COSTUME DETAILS: …] 칸: 부위가 다른 의상 디테일 둘을 목록 글 그대로, 고른 실루엣과 안 부딪치게, 우리 짝 아니게)). 여섯 장을 「1 · 2 우리 1안 / 3 · 4 우리 2안 / 5 GPT 설계 1 / 6 GPT 설계 2」 로 붙여 사용자에게 보이고 **멈추고 묻는다** — 사용자가 고르기 전엔 일상컷으로 넘어가지 않고 세계 그림도 올리지 않는다. 고른 장만 올리고, GPT 설계 장이면 기록 `generation.design: "gpt_free"` · 어느 안인지(`generation.plan: "A"` 첫째 · `"B"` 둘째 — 2026-11-18) · 설계 요약(`generation.summary` — 지시문 첫 줄 `SUMMARY:` 그대로, 다음 주문의 비슷한 등록작 찾기 `tools/design-near.cjs` 가 읽는다) 와 GPT 가 실제로 넘긴 지시문 글(`generation.free_prompt`)을 남긴다(IMAGE_RULES.md 1절).\n\n' +
    '**GPT 설계 세계 그림을 골랐으면 일상컷의 체형 줄을 바꾼다**(2026-11-15). 일상컷 지시문의 `FIGURE: <체형 글> — keep this exact build …` 줄(칸 꼴은 `Figure:`)은 우리 설계 세계 그림 몫이다 — GPT 설계 장을 골랐으면 그 세계 일상컷마다 이 줄 하나만 `FIGURE: keep her exact build from the attached image, neither slimmer nor fuller.`(칸 꼴은 `Figure: …`)로 바꿔 넘기고(다른 줄은 그대로), 기록에 `refDesign: "gpt_free"` 를 적는다. GPT 설계의 몸은 GPT 가 정했으니 설계표 체형 글과 부딪치지 않게 그림의 몸만 지킨다. 이 바꿈은 「프롬프트 임의 수정 금지」 의 정해 둔 사유다.\n\n' +
    '**일상컷 자유 설계 두 장(옷 자유 · 갈래 자유)** — 계획에 「옷 자유」 · 「갈래 자유」 로 적힌 컷은 장면 줄 대신 `FREE DESIGN` 덩어리다(사용자 2026-11-11 「장소·활동·자세·구도·의상을 자유롭게 설계해줘 …」). 그 장수에게서 출발해 덩어리의 「…」 다섯 줄(Place · Activity · Pose · Framing · Outfit)을 채운 뒤 그린다 — 최근 장면 줄과 겹치지 않게, 옷은 이 묶음의 `outfit-catalog.md`(우리가 이미 쓰는 옷 전부)에 **없는 것**, 갈래 자유 컷은 적힌 옷 갈래 안에서(목록에서 골라도 되나 목록 밖 먼저) 짓고 상황 노출 순간도 직접 짓는다(우리 넷이 아닌 것 먼저). 다른 줄은 그대로. **그릴 때는 `node tools/prompt-pack.cjs submit <채운 지시문 파일>` 이 쓰는 제출본(`-submit.txt` — 설계 주문 줄을 뺀 글, 2026-12-15 지시문 검토 4묶음)을 그림 모델에 넘긴다** — Framing 이 출력과 다른 비율 · 방향을 말하면 거절하니 고쳐 다시. 채운 덩어리는 기록 `generation.free_design`, 채운 지시문 통째는 `generation.free_prompt`, 넘긴 제출본은 `generation.submitted_prompt`.\n\n' +
    '**게임 코스프레 컷(일상컷 필수 셋째 — 2026-11-15, 상황 노출 자리)** — 아래 표의 컷은 의상 자체가 게임 캐릭터를 드러내는 코스튬 컷이다(그 캐릭터의 코스프레를 입은 그녀 — 얼굴 · 머리색 · 몸은 첨부 그림 그대로. 게임 · 캐릭터 이름이 지시문에 들어간다 — 이 갈래만). **캐릭터는 계획기가 정한다**(2026-11-16 사용자 「오버워치 메르시가 4케릭터안에서 2번이나」 → 「응 그래」 — 등장인물 많은 게임도 목록에서 아직 안 쓰고 예약도 안 된 캐릭터, 쓴 것 = 세 공방의 그린 기록 + 아직 안 그린 계획의 예약): 주인공 하나 게임 · 등장인물 많은 게임(1회차 정해 둔 캐릭터 · 2회차) 모두 지시문 그대로 그린다 — 캐릭터를 바꾸지 않는다. **옛 계획에만 — 1회차 채우기**: 2026-11-16 전에 짜 아직 안 그린 계획의 등장인물 많은 게임 1회차(표의 「옛 1회차 — 고르기」)는 Outfit 줄이 `Outfit: … (…)` 다(다시 짜려면 `node tools/casual-plan.cjs <장수> --recosplay <계획 파일>` — 사용자가 정한다) — 괄호 안 글대로 그 게임의 캐릭터 하나를 골라(이미 쓴 캐릭터는 안 된다 — 세 공방 합친 목록) 「…」 과 괄호를 `Outfit: <캐릭터 이름> from <게임 영문 이름> — <그 의상의 알아볼 색 · 조각>, <괄호 끝의 재단 글 그대로>` 한 줄로 바꿔 넘긴다(다른 줄 · 그 줄 뒤에 붙은 노출 글은 그대로). 더 고를 캐릭터가 없으면 표의 「2회차로 넘길 때」 지시문(`<자리>-again-prompt.txt` — 정해 둔 캐릭터 · 재단의 2회차 글, 구조형도 이 글 그대로)을 대신 낸다(기록 `generation.cosplay` 는 그 캐릭터 · 재단). 그린 뒤 기록에 **`generation.cosplay`**(표의 값 — 1회차는 그린 캐릭터 이름)를 꼭 적는다 — 세 공방(삼국 · 원소 · pkm)이 이 칸으로 쓴 캐릭터 · 재단을 센다. API 길은 Claude 가 채운 줄을 `tools/api-draw.cjs casual … --cosplay N=<줄 파일>`(넘길 때는 `--cosplay N=again`)로.\n\n' + (cosRows.length ? '| 자리 | 게임 | 캐릭터 | 재단 | 기록 generation.cosplay | 2회차로 넘길 때 |\n|---|---|---|---|---|---|\n' + cosRows.join('\n') + '\n\n' : '') +
    '**프롬프트 임의 수정 금지 — 이미지 모델에도 똑같다.** 생성 규칙에 정해진 변경 사유(안전 필터 순서 · 사용자가 직접 시킨 수정 · settings 덧붙임 뒤 build · GPT 임의 설계 주문 `<세계>-free.txt` 로 제 지시문 쓰기 · 일상컷 자유 설계 덩어리 채우기 · 게임 코스프레 1회차 Outfit 줄 채우기 · 2회차로 넘기기 · GPT 설계 세계 그림을 고른 세계의 일상컷 FIGURE 줄 바꾸기) 외에는 낱말 하나도 고치지 않는다. 이미지 모델(image_gen)에도 파일 글을 요약 · 번역 · 다듬기 없이 그대로 넘기고 고쳐 쓰지 말고 그대로 그리게 한다. 고친 사유는 기록에(IMAGE_RULES.md 1절).\n\n' +
    '**노출은 세션이 줄이지 않는다.** 노출 줄을 빼거나 누그러뜨리거나 단계를 미리 낮추지 않는다 — 안전 필터가 실제로 막았을 때만 IMAGE_RULES.md 1절 순서대로. 검수에 `qa.exposure`(match · weaker · stronger), weaker 면 같은 지시문으로 한 번 다시(docs/IMAGE_AUTOMATION.md 4절).\n\n' +
    '차례대로 그린다. 「크기」 칸은 표준 크기다 — 같은 비율로 더 크게 온 그림(ChatGPT 화면의 1:1 1254×1254 등)은 맞는 그림이니 다시 만들지 말고, WebP 로 바꿀 때 표준 크기로 줄인다(2026-11-24). 일상컷은 그 세계 그림(이 세션의 원본, 이미 등록된 것이면 그림 저장소의 webp)을 붙인다. 고치지 않고 그대로 낸다 — ' +
    'GPT 세션은 세계 그림에 `<세계>-prompt.txt`, 일상컷에 `<세계>-casualN-gpt.md`(크기는 표의 「크기」 칸 — 세계 그림 1024×1536, 일상컷은 계획 화면비 2:3 1024×1536 · 1:1 1024×1024 · 3:2 1536×1024, 2026-11-23). API · 생성기는 모두 `<자리>-prompt.txt`(docs/IMAGE_AUTOMATION.md 3절).\n\n' +
    '| 차례 | 자리 | 갈래 | 첨부 | 크기 | 올릴 파일 | 기록 자리 | 지시문 sha256 | 구조형 sha256 |\n|---|---|---|---|---|---|---|---|---|\n' + rows.join('\n') + '\n');
  console.log(`${card.key}(${card.c.ko}) — ${out.length} 자리 → ${dir}`);
  return 0;
}

/* 자유 설계 제출본(2026-12-15 지시문 검토 4묶음, 사용자 「4번 묶음 진행」) — 「…」 를 채운 일상컷 지시문 → 그림 모델에 보낼 글(설계 주문 줄 — 머리 · 피할 최근 장면 · 자주 쓴 소품 · 사건 종류 · 기질 · 옷 갈래 … — 을 뺀 것,
   lib/casual-tree-v2.js freeSubmit). 채운 줄이 빠졌거나 Framing 이 출력과 다른 비율 · 방향을 말하면(freeCheck — 검토 I118) 쓰지 않고 1. 기록: free_prompt = 채운 지시문 통째, submitted_prompt = 이 글 */
function submit(file, out) {
  const text = fs.readFileSync(file, 'utf8').replace(/\s+$/, '');
  if (!/^FREE DESIGN: /m.test(text)) { console.error('FREE DESIGN 덩어리가 없다 — 자유 설계 칸만 제출본을 만든다: ' + file); return 1; }
  const errs = C2.freeCheck(text);
  if (errs.length) { console.error('틀림\n  ' + errs.join('\n  ')); return 1; }
  const sub = C2.freeSubmit(text), dst = out || file.replace(/(\.txt)?$/, '-submit.txt'), w = s => s.split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(dst, sub + '\n');
  console.log('→ ' + dst + ' — ' + w(sub) + ' 낱말(채운 지시문 ' + w(text) + ')');
  return 0;
}
function main(argv) {
  const cmd = argv[0], o = { plan: [] };
  for (let i = 1; i < argv.length; i++) {
    if (argv[i] === '--plan') o.plan.push(argv[++i]); else if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[++i]; else o.key = argv[i];
  }
  if (cmd === 'submit') return submit(o.key, o.out);
  if (!o.dir || !['init', 'build'].includes(cmd)) { console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 20).join('\n')); return 2; }
  if (cmd === 'build') return build(o.dir);
  const card = cardOf(o.key), f = path.join(o.dir, 'settings.json');
  if (fs.existsSync(f)) { console.error(f + ' 가 이미 있다 — 덮지 않는다'); return 1; }
  fs.mkdirSync(o.dir, { recursive: true });
  fs.writeFileSync(f, JSON.stringify(initSettings(card, o.plan), null, 1) + '\n');
  console.log('→ ' + f);
  return 0;
}
module.exports = { slots, initSettings, validate, recordOf, build, cardOf };
if (require.main === module) { try { process.exit(main(process.argv.slice(2))); } catch (e) { console.error(e.message); process.exit(1); } }
