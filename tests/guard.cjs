/* 글 원본 가드(tools/guard-check.cjs · .github/workflows/guard.yml — 2026-11-30, 도시 공방 tests/guard.cjs 를 삼국지 꼴로) — 임시 git 저장소에서 가드를 돌려 본다.
   polos0117 이 글 원본을 바꿈 → 되돌림 · Claude → 그대로 · polos0117 이 일상컷 자료 → 그대로 · [allow-text] → 그대로 · 다시 돌려도 같음 ·
   GPT 커밋 뒤 Claude 가 같은 파일 다른 곳을 고침 → GPT 바뀜만 풀림 · GPT 커밋 잇달아 둘 → 맨 앞까지 · 경계 앞 옛 커밋은 안 봄 · 로컬 검사.
   칸 단위(2026-11-30 「응 일상컷 문구는 고칠 수 있게 풀어줘」) — prompt-spec · look-spec 은 칸마다: GPT 가 CASUAL 만 → 그대로 · CASUAL + VOCAB_EN 한 커밋 → VOCAB_EN 만 풀림 ·
   CASUAL + FACE_DESIGN(같은 파일) → FACE_DESIGN 만 · 지운 칸은 다시 끼움 · 뒤 Claude 가 이웃 칸 → 그 칸은 남음 · 같은 칸을 뒤에서 또 고쳐 엉킴 → 빨강 · 실제 두 파일의 칸 나누기. node tests/guard.cjs */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
const TOOL = path.join(__dirname, '..', 'tools', 'guard-check.cjs');
const G = require(TOOL);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sam-guard-'));
const git = (args, env) => { const r = cp.spawnSync('git', args, { cwd: dir, encoding: 'utf8', env: { ...process.env, ...env } }); assert.equal(r.status, 0, 'git ' + args.join(' ') + '\n' + r.stderr); return r.stdout.trim(); };
const W = (f, s) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), s); };
const R = f => fs.readFileSync(path.join(dir, f), 'utf8');
const WHO = {
  gpt: { GIT_AUTHOR_NAME: 'polos0117', GIT_AUTHOR_EMAIL: '87516005+polos0117@users.noreply.github.com' },
  gpt2: { GIT_AUTHOR_NAME: 'polos0117', GIT_AUTHOR_EMAIL: 'someone@example.com' },
  claude: { GIT_AUTHOR_NAME: 'Claude', GIT_AUTHOR_EMAIL: 'noreply@anthropic.com' },
  bot: { GIT_AUTHOR_NAME: 'github-actions[bot]', GIT_AUTHOR_EMAIL: '41898282+github-actions[bot]@users.noreply.github.com' }
};
const commit = (who, msg, files) => { for (const [f, s] of Object.entries(files)) W(f, s); git(['add', '-A']); git(['-c', 'user.name=x', '-c', 'user.email=x@x', 'commit', '-q', '-m', msg], WHO[who]); return git(['rev-parse', 'HEAD']); };
const quiet = fn => { const log = console.log; console.log = () => {}; try { return fn(); } finally { console.log = log; } };
const run = from => quiet(() => G.revert(dir, { from }));
const LONG = n => Array.from({ length: 30 }, (_, i) => 'line ' + i + (i === n ? ' X' : '')).join('\n') + '\n';
/* 설계표 꼴(여러 줄 — 실제 data/sam-design.json 처럼 칸마다 줄이 달라 뒤 커밋 몫과 엉키지 않는다) */
const DJ = (v, pick) => ['{', ` "v": ${JSON.stringify(v)},`, ' "a": 1,', ' "b": 2,', ' "c": 3,', ` "pick": ${pick}`, '}', ''].join('\n');
let n = 0;

git(['init', '-q', '-b', 'main']);
/* 경계 앞 — 옛 GPT 커밋(가드가 생기기 전)은 보지 않는다 */
const base0 = { 'data/sam-design.json': DJ(0, 0), 'data/style.json': '{"s":0}\n', 'lib/prompt-spec.js': LONG(-1), 'lib/look-spec.js': '// look 0\n', 'data/casual-index.json': '{"c":0}\n', 'data/img.json': '{"img":{}}\n' };
commit('claude', '처음', base0);
commit('gpt', 'old GPT edit before guard', { 'data/style.json': '{"s":"old-gpt"}\n' });
const from = commit('claude', '가드 더함', { 'tools/guard-check.cjs': '// guard\n' });
assert.equal(G.boundary(dir), from, '경계 = 가드 파일을 더한 커밋'); n++;

/* 1. polos0117 이 설계표를 바꿈 → 되돌림 */
const bad1 = commit('gpt', 'Fix design text', { 'data/sam-design.json': DJ('gpt', 0), 'data/img.json': '{"img":{"a":1}}\n' });
/* 2. Claude 가 화풍표를 바꿈 → 그대로 */
commit('claude', '화풍 판', { 'data/style.json': '{"s":"claude"}\n' });
/* 3. polos0117 이 일상컷 자료 → 그대로 */
commit('gpt2', 'index casual scenes', { 'data/casual-index.json': '{"c":"gpt"}\n' });
/* 4. [allow-text] → 그대로 */
commit('gpt', '사용자가 손으로 고침 [allow-text]', { 'lib/look-spec.js': '// look hand\n' });
/* 4-2. 그림 등록 워크플로(github-actions)가 고른 안(look.pick)을 설계표에 → 그대로 · GPT 가 캐릭터만의 컷 직업 표 → 그대로 */
commit('bot', '자동 등록: 고른 안 [skip actions]', { 'data/sam-design.json': DJ('gpt', 2), 'data/casual-own.json': '{"own":0}\n' });
commit('gpt', 'fix own-cut pose', { 'data/casual-own.json': '{"own":"gpt"}\n' });
let res = run(from);
assert.equal(R('data/sam-design.json'), DJ(0, 2), 'GPT 가 바꾼 설계표 몫만 풀리고 뒤 워크플로의 고른 안은 남는다'); n++;
assert.equal(R('data/casual-own.json'), '{"own":"gpt"}\n', '캐릭터만의 컷 직업 표는 GPT 가 고쳐도 된다'); n++;
assert.equal(R('data/img.json'), '{"img":{"a":1}}\n', '같은 커밋의 그림 등록은 그대로'); n++;
assert.equal(R('data/style.json'), '{"s":"claude"}\n', 'Claude 커밋은 그대로 — 경계 앞 옛 GPT 커밋도 안 봄'); n++;
assert.equal(R('data/casual-index.json'), '{"c":"gpt"}\n', '일상컷 자료는 GPT 가 고쳐도 된다'); n++;
assert.equal(R('lib/look-spec.js'), '// look hand\n', '[allow-text] 는 그대로'); n++;
assert.deepEqual(res.done.map(d => [d.sha, d.files]), [[bad1, ['data/sam-design.json']]], '되돌린 커밋은 하나'); n++;
const head = git(['log', '-1', '--format=%an <%ae>%n%s']).split('\n');
assert.equal(head[0], 'github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>', '가드 커밋은 github-actions'); n++;
assert.equal(head[1], `가드: GPT 세션이 바꾼 글 원본을 되돌림 — data/sam-design.json (${bad1.slice(0, 12)}) [skip actions]`, '가드 커밋 메시지'); n++;
assert.equal(git(['status', '--porcelain']), '', '작업 트리 깨끗'); n++;

/* 5. 다시 돌려도 같다(가드 커밋의 sha 로 이미 되돌린 것을 안다) */
const h1 = git(['rev-parse', 'HEAD']);
res = run(from);
assert.equal(res.done.length, 0, '두 번째는 되돌릴 것 없음'); n++;
assert.equal(git(['rev-parse', 'HEAD']), h1, '새 커밋 없음'); n++;

/* 6. GPT 가 지시문 표 한 곳 → 뒤에 Claude 가 같은 파일 다른 곳 → GPT 바뀜만 풀리고 Claude 것은 남는다 */
commit('gpt', 'tweak prompt wording', { 'lib/prompt-spec.js': LONG(3) });
commit('claude', '지시문 다른 줄', { 'lib/prompt-spec.js': LONG(3).replace('line 25\n', 'line 25 claude\n') });
res = run(from);
assert.equal(R('lib/prompt-spec.js'), LONG(-1).replace('line 25\n', 'line 25 claude\n'), 'GPT 바뀜만 풀림'); n++;

/* 7. GPT 커밋이 잇달아 둘 → 맨 앞(첫 GPT 커밋 앞)까지 */
const before7 = R('data/sam-design.json');
commit('gpt', 'design pass 1', { 'data/sam-design.json': '{"v":"p1"}\n' });
commit('gpt2', 'design pass 2', { 'data/sam-design.json': '{"v":"p2"}\n' });
res = run(from);
assert.equal(res.done.length, 2, '둘 다 되돌림'); n++;
assert.equal(R('data/sam-design.json'), before7, '첫 GPT 커밋 앞으로'); n++;
assert.equal(run(from).done.length, 0, '다시 돌려도 같다'); n++;

/* ── 칸 단위 ── 실제 두 파일 — 칸을 나눠 다시 이으면 글 그대로 · 지키는 칸 · 일상컷 칸 */
const REAL = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js']) {
  const t = REAL(f), segs = G.segments(f, t);
  assert.equal(segs.map(s => s.lines.join('\n')).join('\n'), t, f + ' 칸을 다시 이으면 글 그대로'); n++;
}
{
  const ps = G.sectionNames('lib/prompt-spec.js', REAL('lib/prompt-spec.js')), ls = G.sectionNames('lib/look-spec.js', REAL('lib/look-spec.js'));
  for (const k of ['WORLDS', 'CONCEPT', 'PALETTE', 'TEXT_RULE', 'SIGNATURE', 'FACE_DESIGN', 'WORLD_SHORT', 'WORLD_FREE', 'SECTIONS', 'SAMGUK_SILHOUETTES', 'FANTASY_SILHOUETTES', 'MECHA_SILHOUETTES', 'SIL_POOLS',
    'OUTFIT_PARTS', 'OUTFIT_DETAILS', 'DETAIL_HEAD', 'SILHOUETTE_HEAD', 'EXPRESSION_DETAIL', 'EXPRESSION_OPTIONS', 'FILES', 'core'])
    assert.ok(ps.guard.includes(k), 'prompt-spec 지키는 칸 ' + k);
  for (const k of ['CASUAL', 'SECTIONS_CASUAL', 'FREE_DESIGN', 'OUTFIT_FREE', 'CASUAL_FIXED', 'SCENE_AXIS_GUIDES', 'LENS_GUIDES', 'AtelierSpec']) assert.ok(ps.open.includes(k), 'prompt-spec 일상컷 칸 ' + k);
  assert.ok(!ps.guard.includes('C') && !ps.open.includes('C'), 'core 블록 안의 var C 는 칸이 아니다');
  for (const k of ['VOCAB_EN', 'PARAM_DEFS', 'LOOK_LINES', 'EXPOSURE', 'core']) assert.ok(ls.guard.includes(k), 'look-spec 지키는 칸 ' + k);
  assert.deepEqual(ls.open, [], 'look-spec 은 일상컷 칸이 없다');
  n++;
  /* 실제 글에서 한 낱말 — CASUAL · SECTIONS_CASUAL 은 일상컷 칸, WORLD_SHORT · SECTIONS(세계컷 칸 꼴) · VOCAB_EN 은 지키는 칸 */
  const t = REAL('lib/prompt-spec.js'), cas = t.replace('INPUT: the attached image is the approved character', 'INPUT: the attached picture is the approved character');
  assert.notEqual(cas, t);
  assert.deepEqual(G.diffSections('lib/prompt-spec.js', t, cas), { guard: [], open: ['CASUAL'] }, '실제 CASUAL 글 → 일상컷 칸만'); n++;
  const cas2 = cas.replace('1. KEEP — from the attached image', '1. KEEP — from the attached picture');
  assert.deepEqual(G.diffSections('lib/prompt-spec.js', t, cas2), { guard: [], open: ['SECTIONS_CASUAL', 'CASUAL'] }, '실제 칸 꼴 일상컷 몫(SECTIONS_CASUAL) → 일상컷 칸'); n++;
  const both = cas2.replace("Light: the scene's own light, rendered the way this style renders light and skin.", "Light: the scene's own light.").replace(' Faction frame: {design}.', ' Faction frame — {design}.');
  assert.deepEqual(G.diffSections('lib/prompt-spec.js', t, both), { guard: ['WORLD_SHORT', 'SECTIONS'], open: ['SECTIONS_CASUAL', 'CASUAL'] }, '실제 WORLD_SHORT · SECTIONS 글 → 지키는 칸'); n++;
  const lt = REAL('lib/look-spec.js'), lb = lt.replace('"petite": "petite, small-framed"', '"petite": "petite"');
  assert.notEqual(lb, lt);
  assert.deepEqual(G.diffSections('lib/look-spec.js', lt, lb), { guard: ['VOCAB_EN'], open: [] }, '실제 VOCAB_EN 글 → 지키는 칸'); n++;
}

/* 임시 저장소 — 칸 꼴의 글 원본(Claude 가 올림) */
const SPEC = (o = {}) => [
  '/* 프롬프트 표 */', '(function (root) {', "  'use strict';", '',
  '  /* 세계 셋 */', `  var WORLDS = ['${o.worlds || 'fantasy'}'];`,
  '  var FACE_DESIGN = {', `    head: '${o.face || 'FACE — her own'}'`, '  };', '',
  '  /* 짧은 세계 그림 */', '  var WORLD_SHORT = {', `    beauty: '${o.beauty || 'She is strikingly beautiful'}',`, "    face: 'Face proportions: her own',", "    end: 'One figure only'", '  };',
  '  var CASUAL = {', `    input: '${o.casual || 'INPUT: the attached image'}',`, `    glasses: '${o.glasses || '; she wears glasses'}'`, '  };',
  '  root.AtelierSpec = { WORLDS: WORLDS, FACE_DESIGN: FACE_DESIGN, WORLD_SHORT: WORLD_SHORT, CASUAL: CASUAL };', '})(globalThis);', '',
  '/* ── core:v11 begin abc123 — style-atelier core/v11/vocab.json 에서 core/sync.cjs 가 옮긴 것. 손으로 고치지 않는다 ── */', '(function (S) {',
  `  var C = {"FACE_DESIGN":{"head":"${o.core || 'core face'}"}};`, '})(globalThis.AtelierSpec);', '/* ── core:v11 end ── */', ''
].filter(l => l !== null).join('\n');
const SPEC_NO_SHORT = () => SPEC().replace(/  \/\* 짧은 세계 그림 \*\/\n  var WORLD_SHORT = \{\n[^]*?\n  \};\n/, '');
const LOOK = (o = {}) => [
  '/* 외형 표 */', '(function (root) {', '  var S = root.AtelierSpec = root.AtelierSpec || {};', '  var L = {',
  '    PARAM_DEFS: [1, 2],', '    /* 어휘 */', `    VOCAB_EN: { body: '${o.body || 'slender'}' },`, "    LOOK_LINES: { face: 'FACE: {items}.' }",
  '  };', '  Object.keys(L).forEach(function (k) { S[k] = L[k]; });', '})(globalThis);', ''
].join('\n');
commit('claude', '글 원본 칸 꼴', { 'lib/prompt-spec.js': SPEC(), 'lib/look-spec.js': LOOK() });
const quietRun = () => run(from);

/* 9. GPT 가 일상컷 칸(CASUAL)만 → 그대로, 가드 커밋 없음 */
const h9 = commit('gpt', 'casual wording', { 'lib/prompt-spec.js': SPEC({ casual: 'INPUT: the attached card' }) });
res = quietRun();
assert.equal(res.done.length, 0, '일상컷 칸만 고친 커밋은 되돌리지 않는다'); n++;
assert.equal(git(['rev-parse', 'HEAD']), h9, '가드 커밋 없음'); n++;
assert.equal(R('lib/prompt-spec.js'), SPEC({ casual: 'INPUT: the attached card' }), 'GPT 의 CASUAL 글 그대로'); n++;

/* 10. GPT 가 한 커밋에 CASUAL(prompt-spec) + VOCAB_EN(look-spec) → VOCAB_EN 만 풀림, CASUAL 은 남음 */
const S10 = SPEC({ casual: 'INPUT: the attached card', glasses: '; she wears round glasses' });
const bad10 = commit('gpt', 'casual + vocab', { 'lib/prompt-spec.js': S10, 'lib/look-spec.js': LOOK({ body: 'very slender' }) });
res = quietRun();
assert.equal(R('lib/look-spec.js'), LOOK(), 'VOCAB_EN 은 그 커밋 앞으로'); n++;
assert.equal(R('lib/prompt-spec.js'), S10, '같은 커밋의 CASUAL 글은 그대로'); n++;
assert.deepEqual(res.done.map(d => [d.sha, d.files, d.sections]), [[bad10, ['lib/look-spec.js'], { 'lib/look-spec.js': ['VOCAB_EN'] }]], '되돌린 칸은 VOCAB_EN 하나'); n++;
assert.equal(git(['log', '-1', '--format=%s']), `가드: GPT 세션이 바꾼 글 원본을 되돌림 — lib/look-spec.js(VOCAB_EN) (${bad10.slice(0, 12)}) [skip actions]`, '가드 커밋 메시지에 칸'); n++;
assert.match(git(['log', '-1', '--format=%b']), /그대로 둔 일상컷 칸: lib\/prompt-spec\.js\(CASUAL\)/, '둔 일상컷 칸도 적는다'); n++;
assert.equal(git(['status', '--porcelain']), '', '작업 트리 깨끗'); n++;
assert.equal(quietRun().done.length, 0, '다시 돌려도 같다'); n++;

/* 11. 같은 파일 한 커밋에 CASUAL + FACE_DESIGN · core → 지키는 칸만 풀림 */
const S11 = SPEC({ casual: 'INPUT: casual 11', glasses: '; she wears round glasses', face: 'FACE — gpt face', core: 'gpt core' });
commit('gpt', 'face + casual', { 'lib/prompt-spec.js': S11 });
res = quietRun();
assert.equal(R('lib/prompt-spec.js'), SPEC({ casual: 'INPUT: casual 11', glasses: '; she wears round glasses' }), 'FACE_DESIGN · core 만 풀리고 CASUAL 은 남음'); n++;
assert.deepEqual(res.done[0].sections, { 'lib/prompt-spec.js': ['FACE_DESIGN', 'core'] }, '되돌린 칸'); n++;

/* 12. GPT 가 WORLD_SHORT 를 고친 뒤 Claude 가 바로 아래 이웃 칸(CASUAL)을 고침 → WORLD_SHORT 만 풀리고 Claude 글은 남음 */
const base12 = R('lib/prompt-spec.js');
commit('gpt', 'beauty line', { 'lib/prompt-spec.js': base12.replace("She is strikingly beautiful", "She is pretty") });
const S12 = R('lib/prompt-spec.js').replace("INPUT: casual 11", "INPUT: claude 12");
commit('claude', '일상컷 글', { 'lib/prompt-spec.js': S12 });
res = quietRun();
assert.equal(R('lib/prompt-spec.js'), base12.replace("INPUT: casual 11", "INPUT: claude 12"), 'WORLD_SHORT 만 풀리고 뒤 Claude 의 CASUAL 은 남음'); n++;

/* 13. GPT 가 지키는 칸을 통째로 지움 → 제자리에 다시 끼움(같은 커밋의 CASUAL 은 남음) */
const base13 = R('lib/prompt-spec.js');
const S13 = SPEC_NO_SHORT().replace("INPUT: the attached image", "INPUT: claude 12").replace("; she wears glasses", "; she wears square glasses");
assert.ok(!S13.includes('WORLD_SHORT = {'));
commit('gpt', 'drop short', { 'lib/prompt-spec.js': S13 });
res = quietRun();
assert.equal(R('lib/prompt-spec.js'), base13.replace("; she wears round glasses", "; she wears square glasses"), '지운 WORLD_SHORT 를 다시 끼움 · CASUAL 은 남음'); n++;

/* 14. 같은 칸을 뒤에서도 고쳤으면 칸 안 3way — 다른 줄이면 풀림 */
const base14 = R('lib/prompt-spec.js');
commit('gpt', 'beauty again', { 'lib/prompt-spec.js': base14.replace("She is strikingly beautiful", "She is pretty") });
commit('claude', '같은 칸 다른 줄', { 'lib/prompt-spec.js': R('lib/prompt-spec.js').replace("'One figure only'", "'One figure only, claude'") });
res = quietRun();
assert.equal(R('lib/prompt-spec.js'), base14.replace("'One figure only'", "'One figure only, claude'"), '같은 칸 다른 줄 — GPT 바뀜만 풀림'); n++;
assert.equal(res.failed, false); n++;

/* 15. 같은 칸 같은 줄을 뒤에서 또 고쳐 엉킴 → 그 칸은 두고 빨강(failed) — 같은 커밋의 다른 지키는 칸은 풀림 */
const base15 = R('lib/prompt-spec.js');
const bad15 = commit('gpt', 'beauty + worlds', { 'lib/prompt-spec.js': base15.replace("She is strikingly beautiful", "She is pretty").replace("['fantasy']", "['fantasy', 'x']") });
const S15 = R('lib/prompt-spec.js').replace("She is pretty", "She is lovely");
commit('claude', '같은 줄', { 'lib/prompt-spec.js': S15 });
res = quietRun();
assert.equal(res.failed, true, '엉키면 빨강'); n++;
assert.equal(R('lib/prompt-spec.js'), S15.replace("['fantasy', 'x']", "['fantasy']"), 'WORLDS 는 풀리고 엉킨 WORLD_SHORT 는 그대로'); n++;
assert.deepEqual(res.done.map(d => [d.sha, d.sections]), [[bad15, { 'lib/prompt-spec.js': ['WORLDS'] }]]); n++;
/* 15-2. 엉킨 칸뿐인 커밋 → 가드 커밋 없이 두고, 돌 때마다 빨강(오늘과 같다 — Claude 세션이 손으로 푼다) */
const S152 = R('lib/prompt-spec.js');
commit('gpt', 'beauty only', { 'lib/prompt-spec.js': S152.replace("She is lovely", "She is cute") });
const T152 = R('lib/prompt-spec.js').replace("She is cute", "She is fine");
commit('claude', '같은 줄 또', { 'lib/prompt-spec.js': T152 });
const h152 = git(['rev-parse', 'HEAD']);
for (let i = 0; i < 2; i++) {
  const cli = cp.spawnSync(process.execPath, [TOOL, '--revert', '--from', from], { cwd: dir, encoding: 'utf8' });
  assert.equal(cli.status, 1, '명령도 1 로 끝남(워크플로 빨강)'); assert.match(cli.stdout, /lib\/prompt-spec\.js\(WORLD_SHORT\)/, '엉킨 칸을 적는다');
}
assert.equal(git(['rev-parse', 'HEAD']), h152, '엉킨 칸뿐이면 가드 커밋 없음'); assert.equal(R('lib/prompt-spec.js'), T152, '글은 그대로'); n++;

/* 8. 로컬 검사 — base 와 견준 글 원본 바뀜(작업 트리도) */
const tip = git(['rev-parse', 'HEAD']);
assert.deepEqual(G.changedSince(dir, tip), [], '바뀜 없음'); n++;
W('lib/prompt-spec.js', R('lib/prompt-spec.js').replace("INPUT: claude 12", "INPUT: local casual")); W('data/casual-index.json', '{"c":"local"}\n');
assert.deepEqual(G.changedSince(dir, tip), [], '일상컷 칸 · 일상컷 자료는 적지 않는다'); n++;
W('lib/prompt-spec.js', R('lib/prompt-spec.js').replace("FACE — her own", "FACE — local"));
W('lib/look-spec.js', '// local edit\n');
assert.deepEqual(G.changedSections(dir, tip), [{ file: 'lib/prompt-spec.js', sections: ['FACE_DESIGN'] }, { file: 'lib/look-spec.js', sections: [G.WHOLE] }], '지키는 칸 · 꼴이 무너진 파일은 통째'); n++;
const r = cp.spawnSync(process.execPath, [TOOL, tip], { cwd: dir, encoding: 'utf8' });
assert.equal(r.status, 1, '있으면 1 로 끝남'); assert.match(r.stdout, /lib\/look-spec\.js/); assert.match(r.stdout, /lib\/prompt-spec\.js — 칸: FACE_DESIGN/); n++;
assert.deepEqual(G.PROTECTED, ['data/sam-design.json', 'data/style.json', 'lib/prompt-spec.js', 'lib/look-spec.js'], '지키는 파일'); n++;

fs.rmSync(dir, { recursive: true, force: true });
console.log(`guard — ${n} 가지 통과`);
