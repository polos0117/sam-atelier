/* GPT 세션용 구조형(lib/prompt-gpt.js, 2026-11-03). node tests/prompt-gpt.cjs
   - 장수 여럿 × 세계 셋 × 일상 다섯 칸의 생성기 지시문이 한 줄도 남김없이 칸으로 옮겨진다(못 옮긴 줄이 있으면 실패)
   - 세계 그림: API 화풍 줄(STYLE)은 없고 고정 화풍 칸 · 세력 팔레트 · 세계 분위기 · 손에 든 것 · 표정 세기 줄
   - 일상컷: 화풍 · 얼굴은 첨부 그림, 어느 각도에서도 작은 턱, 몸 볼륨은 그 장수 체형 글에서, 「몸 일부 키우지 않기」 는 없다
   - tools/prompt-pack.cjs build 가 자리마다 <자리>-gpt.md 를 쓴다 */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
const R = path.join(__dirname, '..'), G = require('../lib/prompt-gpt.js'), C = require('../tools/casual-plan.cjs');
const vm = require('node:vm');
const P = (() => { const ctx = { window: {}, console }; vm.createContext(ctx);
  for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx);
  return ctx.window.AtelierPrompt; })();
const D = JSON.parse(fs.readFileSync(path.join(R, 'data/sam-design.json'), 'utf8')), S = (x => (x.styles.kr_mmorpg.current = 'v4', x.worldShort = false, x))(JSON.parse(fs.readFileSync(path.join(R, 'data/style.json'), 'utf8'))), STYLE = 'kr_mmorpg';   /* 줄 단위 꼴 시험 — kr_mmorpg 는 v4 로 고정(v5 일상컷 묶음 · v6 세계 그림 끝 칸은 구조형으로 옮기지 않는 판, 2026-11-08) */   /* 구조형 옮기기는 영어 v1 지시문(kr_mmorpg) 몫 — 기본 판 kv_kmmo_lock(2026-11-05)은 이미 네 칸이라 옮기지 않는다(아래 묶음 확인) */
const keys = P.cards(D), pick = keys.filter((k, i) => i % Math.max(1, Math.floor(keys.length / 3)) === 0).slice(0, 3);
/* 실루엣 — 고르면 세계 글 뒤 한 줄, 「자유」(free)면 없음(안 고르면 장수 설계값 — 2026-11-06), 메카 아닌 세계엔 안 붙는다, 구조형은 옷 칸으로 옮긴다(2026-11-05) */
{ const k0 = keys[0];
  const none = P.build(D, S, k0, 'mecha', { style: STYLE, shot: { frame: 'free' } }), on = P.build(D, S, k0, 'mecha', { style: STYLE, shot: { frame: 'segmented_parts' } });
  assert(!/^MECHA SILHOUETTE:/m.test(none), '자유면 실루엣 줄이 없다');
  assert(/^MECHA SILHOUETTE: separate armor pieces/m.test(on), '고르면 실루엣 줄');
  assert.equal(on.split('\n').filter(l => !l.startsWith('MECHA SILHOUETTE:')).join('\n'), none, '실루엣 줄 말고는 같다');
  assert(!/MECHA SILHOUETTE/.test(P.build(D, S, k0, 'samguk', { style: STYLE, shot: { frame: 'segmented_parts' } })), '메카 아닌 세계엔 없다');
  assert.equal(P.normShot(D, k0, 'fantasy', { frame: 'full_armor' }).frame, '');
  /* 무협 · 판타지 실루엣 — OUTFIT SILHOUETTE 한 줄, 구조형 옷 칸으로 */
  const sg = P.build(D, S, k0, 'samguk', { style: STYLE, shot: { frame: 'heavy_general' } }), sgNone = P.build(D, S, k0, 'samguk', { style: STYLE, shot: { frame: 'free' } });
  assert(/^OUTFIT SILHOUETTE: layered laced lamellar/m.test(sg)); assert.equal(sg.split('\n').filter(l => !l.startsWith('OUTFIT SILHOUETTE:')).join('\n'), sgNone);
  assert(/^OUTFIT SILHOUETTE: a fitted breastplate/m.test(P.build(D, S, k0, 'fantasy', { style: STYLE, shot: { frame: 'gown_armor' } })));
  assert.equal(P.normShot(D, k0, 'samguk', { frame: 'gown_armor' }).frame, '', '다른 세계 갈래는 버린다');
  const gs = G.world(sg); assert.deepEqual(gs.unknown, []); assert(gs.text.includes('Silhouette: layered laced lamellar'));
  const g = G.world(on); assert.deepEqual(g.unknown, []); assert(g.text.includes('Silhouette: separate armor pieces'), '구조형 옷 칸에 실루엣'); }
let nw = 0, nc = 0, ndet = 0;
for (const key of pick) {
  const card = C.cardOf(key);
  for (const w of card.worlds) {
    const wp = P.build(D, S, key, w, { style: STYLE }), g = G.world(wp);
    assert.deepEqual(g.unknown, [], key + ' ' + w + ' 세계 그림 — 못 옮긴 줄');
    { const dt = (wp.match(/^COSTUME DETAILS: (.+)$/m) || [])[1]; if (dt) { assert(g.text.includes(' Details: ' + dt), key + ' ' + w + ' — 의상 디테일이 Costume 칸에'); ndet++; } }   /* 2026-12-14 도겸 — 디테일 줄을 못 옮겼다 */
    assert(!/Extremely intricate|Luxurious, high-detail/.test(g.text), key + ' — API 화풍 줄이 남았다');
    for (const s of ['OUTPUT SPEC: one vertical 2:3 image (1024×1536)', '00 NEGATIVE', 'muted, soft, low saturation', '2. CHARACTER LOOK', '4. COORDINATION', '5. SCENE', 'Keep it subtle and natural'])
      assert(g.text.includes(s), key + ' ' + w + ' 세계 그림에 ' + s);
    assert(g.text.includes((wp.match(/^FACTION — ([^.]+)/m) || [])[1]), key + ' — 세력 팔레트');
    if (/^SIGNATURE ITEM:/m.test(wp)) assert(/Held item \(most important\)/.test(g.text) && /replaced by the held item above/.test(g.text), key + ' — 손에 든 것');
    nw++;
    const body = (wp.match(/^SILHOUETTE:\s*([^;\n]+)/m) || [])[1];
    card.world = w;
    for (const c of C.plan(card, [1, 2, 3, 4, 5], [], { seed: 13 }).cuts) {
      const cpmt = C.record(card, w, c).prompt, gc = G.casual(cpmt, { bodyText: body });
      if (/^Edit the attached image: /.test(cpmt) || /^SKIN FINISH: /m.test(cpmt)) { nc++; continue; }   /* casualLegacy 일상컷(SKIN FINISH · AVOID 줄)도 묶음 도구가 영문 그대로 */   /* 칸 꼴 일상컷(기본 kr_drawn_rim_dewy 2026-11-11) — 묶음 도구가 영문 그대로 낸다(casualShortOn), 구조형으로 옮기지 않는다 */
      if (/^Create ONE finished illustration\. Use case: identity-preserve|^Use the attached image as the reference: the same woman/.test(cpmt)) { assert.equal(gc.text.trim(), cpmt.trim(), key + ' 자연판은 그대로'); assert.deepEqual(gc.unknown, []); nc++; continue; }
      assert.deepEqual(gc.unknown, [], key + ' ' + w + ' 일상 ' + c.n + ' — 못 옮긴 줄');
      assert(!/STYLE:|ART STYLE|^FACE:|rendering exactly/m.test(gc.text) && gc.text.includes("and the image's finish (rendering)") && gc.text.includes('AVOID: '), key + ' — 일상엔 화풍 칸 없이 첨부 그림의 마감');
      assert(gc.text.includes("keep the attached image's face shape, jaw length and face length-to-width ratio"), key + ' — 어느 각도에서도 참고 그림의 얼굴형 · 턱 길이');
      assert(gc.text.includes(body.replace(/\s+build$/, '')) && gc.text.includes("take her body volume from this description"), key + ' — 몸 볼륨은 체형 글에서');
      assert(!/No body-part enlargement|enlarged body parts/.test(gc.text), key + ' — 몸 일부 키우지 않기는 없다');
      assert(gc.text.includes('Use the attached image (her ') && /\* Outfit: /.test(gc.text) && /\* Composition: /.test(gc.text), key + ' — 일상 칸');
      nc++;
    }
  }
}
/* 묶음 도구가 자리마다 구조형을 쓴다 */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'prompt-gpt-'));
try {
  cp.execFileSync(process.execPath, [path.join(R, 'tools/casual-plan.cjs'), '관우', '--world', 'samguk', '--slots', '1,2', '--seed', '3', '--usage', 'none', '--records', path.join(tmp, 'x'), '--out', path.join(tmp, 'plan')], { stdio: 'pipe' });
  cp.execFileSync(process.execPath, [path.join(R, 'tools/prompt-pack.cjs'), 'init', '관우', '--dir', path.join(tmp, 'pack'), '--plan', path.join(tmp, 'plan', 'plan.json')], { stdio: 'pipe' });
  cp.execFileSync(process.execPath, [path.join(R, 'tools/prompt-pack.cjs'), 'build', '--dir', path.join(tmp, 'pack')], { stdio: 'pipe' });
  for (const f of ['samguk-gpt.md', 'samguk-casual1-gpt.md', 'samguk-casual2-gpt.md', 'fantasy-gpt.md']) assert(fs.existsSync(path.join(tmp, 'pack', f)), f);
  assert(fs.readFileSync(path.join(tmp, 'pack', 'INDEX.md'), 'utf8').includes('구조형 sha256'));
  assert(/노출은 세션이 줄이지 않는다/.test(fs.readFileSync(path.join(tmp, 'pack', 'INDEX.md'), 'utf8')), 'INDEX — 노출은 세션이 줄이지 않는다(2026-11-08)');
  assert(/프롬프트 임의 수정 금지 — 이미지 모델에도 똑같다/.test(fs.readFileSync(path.join(tmp, 'pack', 'INDEX.md'), 'utf8')), 'INDEX — 프롬프트 임의 수정 금지(2026-11-08)');
  assert(/세계 그림 → 멈춤 → 일상컷/.test(fs.readFileSync(path.join(tmp, 'pack', 'INDEX.md'), 'utf8')), 'INDEX — 세계 그림 뒤 멈추고 사용자가 고른 뒤 일상컷(2026-11-08)');
  const S0 = JSON.parse(fs.readFileSync(path.join(R, 'data/style.json'), 'utf8')), DV = S0.styles[S0['default']].versions.find(v => v.v === S0.styles[S0['default']].current), rd = f => fs.readFileSync(path.join(tmp, 'pack', f), 'utf8');
  if (DV.legacy25 || DV.format === 'kv' || DV.worldTail || S0.worldShort) assert.equal(rd('samguk-gpt.md'), rd('samguk-prompt.txt'), '기준 판 · 화풍 칸 판(kr_mmorpg v6) 세계 그림은 영문 그대로');
  if (DV.legacy25 || DV.casualKit || DV.casualShort) assert.equal(rd('samguk-casual1-gpt.md'), rd('samguk-casual1-prompt.txt'), '일상컷 묶음 판(kr_mmorpg v5~) 일상컷은 영문 그대로 — 화풍 글 · 설계 얼굴을 지키게');
  /* 우리 2안(2026-11-29 「세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장」) — 2안이 있는 장수는 <세계>-prompt2.txt(+ -prompt2-ui.json), INDEX 에 여섯 장 번호.
     settings worlds.<세계>.variant 2 면 일상컷 체형 줄이 2안으로, 2안 없는 장수에 2 면 build 가 멈춘다 */
  { const vctx = { window: {}, console }; vm.createContext(vctx); for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), vctx);
    const PV = vctx.window.AtelierPrompt, DD = JSON.parse(fs.readFileSync(path.join(R, 'data/sam-design.json'), 'utf8')), g = DD.generals.find(x => x.look.alt && !x.look.pick), key = g.key;
    const pk = path.join(tmp, 'pack2'), run = (...a) => cp.spawnSync(process.execPath, [path.join(R, 'tools/prompt-pack.cjs'), ...a], { encoding: 'utf8' }), rd2 = f => fs.readFileSync(path.join(pk, f), 'utf8');
    cp.execFileSync(process.execPath, [path.join(R, 'tools/casual-plan.cjs'), key, '--world', 'samguk', '--slots', '1', '--seed', '3', '--usage', 'none', '--cosplay-usage', 'none', '--records', path.join(tmp, 'x'), '--out', path.join(tmp, 'plan2')], { stdio: 'pipe' });
    assert.equal(run('init', key, '--dir', pk, '--plan', path.join(tmp, 'plan2', 'plan.json')).status, 0);
    assert.equal(run('build', '--dir', pk).status, 0);
    const b1 = PV.bodyText(DD, key, 'samguk').replace(/ build$/, ''), b2 = PV.bodyText(PV.designWithPick(DD, key, 'samguk', 2), key, 'samguk').replace(/ build$/, '');
    assert(['samguk', 'fantasy', 'mecha'].every(w => rd2(w + '-prompt2.txt') !== rd2(w + '-prompt.txt') && JSON.parse(rd2(w + '-prompt2-ui.json')).variant === 2), '2안 세계 그림 지시문 · 기록');
    assert(rd2('samguk-prompt2.txt').includes(b2) && rd2('samguk-prompt.txt').includes(b1) && rd2('samguk-casual1-prompt.txt').includes(b1), '1안 지시문 · 일상컷은 1안 체형');
    assert(/\*\*1 · 2 = 우리 1안 `<세계>-prompt\.txt` 두 번, 3 · 4 = 우리 2안 `<세계>-prompt2\.txt` 두 번/.test(rd2('INDEX.md')) && /5 = GPT 설계 1, 6 = GPT 설계 2/.test(rd2('INDEX.md')), 'INDEX — 여섯 장 번호');
    const st = JSON.parse(rd2('settings.json')); assert(st.worlds.samguk.variant === 1, 'settings — 처음 값은 설계표 look.pick(없으면 1)');
    st.worlds.samguk.variant = 2; fs.writeFileSync(path.join(pk, 'settings.json'), JSON.stringify(st));
    assert.equal(run('build', '--dir', pk).status, 0);
    assert(rd2('samguk-casual1-prompt.txt').includes(b2) && !rd2('samguk-casual1-prompt.txt').includes(b1 + ' —') && rd2('samguk-prompt.txt').includes(b1), 'variant 2 — 일상컷 체형 줄이 2안으로(세계 그림 1안 글은 그대로)');
    /* 2안 없는 장수 — 2026-11-29 부터 모두 2안이 있어(d5d9392) 관우 2안을 뺀 설계표 사본으로 본다(SAM_DESIGN_FILE) */
    const D0 = JSON.parse(fs.readFileSync(path.join(R, 'data/sam-design.json'), 'utf8')); delete D0.generals.find(g => g.key === '관우').look.alt;
    const dfile = path.join(tmp, 'design-noalt.json'), p0 = path.join(tmp, 'pack0'), env0 = Object.assign({}, process.env, { SAM_DESIGN_FILE: dfile }); fs.writeFileSync(dfile, JSON.stringify(D0));
    const run0 = (...a) => cp.spawnSync(process.execPath, [path.join(R, 'tools/prompt-pack.cjs'), ...a], { encoding: 'utf8', env: env0 });
    assert.equal(run0('init', '관우', '--dir', p0, '--plan', path.join(tmp, 'plan', 'plan.json')).status, 0); assert.equal(run0('build', '--dir', p0).status, 0);
    const s0 = JSON.parse(fs.readFileSync(path.join(p0, 'settings.json'), 'utf8')); s0.worlds.samguk.variant = 2; fs.writeFileSync(path.join(p0, 'settings.json'), JSON.stringify(s0));
    const bad = run0('build', '--dir', p0); assert(bad.status === 1 && /2안\(look\.alt\)이 없다/.test(bad.stderr), '2안 없는 장수에 variant 2 면 멈춘다 ' + bad.stderr);
    assert(!fs.existsSync(path.join(p0, 'samguk-prompt2.txt')) && /이 장수는 2안이 없다/.test(fs.readFileSync(path.join(p0, 'INDEX.md'), 'utf8')), '2안 없는 장수 — prompt2 없음 · INDEX 알림'); }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
assert(ndet > 0, '의상 디테일 든 세계 그림이 표본에 있다');
console.log(`PASS GPT 구조형: 세계 그림 ${nw} (의상 디테일 ${ndet}) · 일상컷 ${nc} — 못 옮긴 줄 없음 · 고정 화풍 칸 · 세력 팔레트 · 손에 든 것 · 일상은 화풍 칸 없이 첨부 그림 · 작은 턱 · 체형 볼륨 · 묶음 도구가 <자리>-gpt.md · 우리 2안(<세계>-prompt2.txt · 여섯 장 번호 · variant)`);
