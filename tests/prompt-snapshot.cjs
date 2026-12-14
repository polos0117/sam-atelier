/* 1안 대조 도구(tools/prompt-snapshot.cjs — 2026-11-30, 도시 공방 tests/prompt-snapshot.cjs 를 삼국지 꼴로) — 두 번 찍으면 같다 ·
   설계표 사본(SAM_DESIGN_FILE)에서 한 장수 1안 눈 색 하나를 바꾸면 그 장수만 바뀐다 · 그린 장수 1안을 건드리면 --drawn --variant 1 --expect-none 이 1 로 끝나고 --except 로 그 장수를 빼면 0 ·
   일상컷 길(표본 한 명 — 씨앗 고정이라 같은 답, 캐릭터만의 컷 n=90 까지). 빠르게 기본 화풍 하나로(약 25초). node tests/prompt-snapshot.cjs */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
const R = path.join(__dirname, '..'), TOOL = path.join(R, 'tools', 'prompt-snapshot.cjs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sam-snap-'));
const run = (args, env) => cp.spawnSync(process.execPath, [TOOL, ...args], { cwd: R, encoding: 'utf8', env: { ...process.env, ...env } });
const ok = (args, env) => { const r = run(args, env); assert.equal(r.status, 0, args.join(' ') + '\n' + r.stdout + r.stderr); return r.stdout; };
const J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const person = k => k.split('|')[0];
const QUICK = ['--styles', 'default', '--kinds', 'world,gpt'];
let n = 0;

const a = path.join(tmp, 'a.json'), b = path.join(tmp, 'b.json');
ok(['save', a, ...QUICK]); ok(['save', b, ...QUICK]);
const A = J(a), keys = Object.keys(A.hash);
assert(keys.length > 9000, '세계 지시문 다 찍힘 — ' + keys.length); n++;
assert(keys.some(k => /\|v2\|world\|exp=bold$/.test(k)) && keys.some(k => /\|v1\|world\|exp=none$/.test(k)) && keys.some(k => k.endsWith('|g|gpt')), '열쇠 꼴(1안 · 2안 · 노출 · GPT 주문)'); n++;
assert(Object.keys(A.texts).length > 0 && Object.values(A.drawn).some(x => x.any) && Object.values(A.drawn).some(x => !x.any), '글 표본 · 그린 장수 · 안 그린 장수'); n++;
assert.match(ok(['diff', a, b, '--expect-none']), /바뀜 0 · 더함 0 · 뺌 0/, '두 번 찍으면 같다'); n++;

/* 설계표 사본에서 한 장수의 1안 눈 색 하나를 바꾼다 */
const D0 = J(path.join(R, 'data/sam-design.json'));
function flip(who) {
  const D = JSON.parse(JSON.stringify(D0)), f = D.generals.find(g => g.key === who).look.face;
  const vals = [...new Set(D0.generals.map(g => (g.look.face || {}).eye_color).filter(Boolean))];
  f.eye_color = vals.find(v => v !== f.eye_color);
  const file = path.join(tmp, 'design-' + who + '.json'), out = path.join(tmp, 'flip-' + who + '.json');
  fs.writeFileSync(file, JSON.stringify(D));
  ok(['save', out, ...QUICK], { SAM_DESIGN_FILE: file });
  return out;
}
const all = [...new Set(keys.map(person))];
const undrawn = all.find(p => !(A.drawn[p] || {}).any), drawn = all.find(p => (A.drawn[p] || {}).any);
assert(undrawn && drawn, '그린 장수 · 안 그린 장수가 다 있다');
for (const who of [undrawn, drawn]) {
  const f = flip(who), X = J(f), changed = keys.filter(k => A.hash[k] !== X.hash[k]);
  assert(changed.length > 0, who + ' 바뀜이 있다'); n++;
  assert.deepEqual([...new Set(changed.map(person))], [who], who + ' 만 바뀐다'); n++;
  assert(changed.some(k => k.split('|')[3] === 'v1' && k.split('|')[4] === 'world'), who + ' 1안 세계 지시문이 바뀐다'); n++;
  assert.deepEqual(Object.keys(X.hash).sort(), keys.slice().sort(), who + ' 열쇠는 그대로'); n++;
  const guard = run(['diff', a, f, '--drawn', '--variant', '1', '--expect-none']);
  assert.equal(guard.status, who === drawn ? 1 : 0, who + ' --drawn --variant 1 --expect-none\n' + guard.stdout); n++;
  if (who === drawn) {
    assert.match(guard.stdout, new RegExp('바뀜 ' + who + '\\|'));
    /* 그 장수가 새 판 그림을 받으면 「그린(새 판)」(2026-12-14 — 유비가 새 판 그림을 받아 옛 판만 가정이 깨졌다, 도구 stateOf 와 같은 판정) */
    const st = (A.drawn[who] || {}).now ? '그린\\(새 판\\)' : '그린\\(옛 판만\\)';
    assert.match(guard.stdout, new RegExp(st + ' · v1 · world: 바뀜 [1-9]'), '묶음 셈 — 그린 상태');
    assert.equal(run(['diff', a, f, '--drawn', '--variant', '1', '--except', who, '--expect-none']).status, 0, '--except 로 그 장수를 빼면 같다');
    assert.equal(run(['diff', a, f, '--undrawn', '--expect-none']).status, changed.some(k => k.split('|')[3] !== 'v1' && !(A.drawn[who] || {}).now) ? 1 : 0, '안 잠긴 쪽(새 판 그림이 없으면 2안 · GPT 주문 — 새 판 그림이 있으면 그것도 잠김, 도구 lockedBy)');
    n++;
  } else { const s = ok(['diff', a, f, '--kind', 'world', '--variant', '1']); assert.match(s, /안 그린 · v1 · world: 바뀜 [1-9]/, '묶음 셈'); n++; }
}

/* 일상컷 — 표본 한 명(씨앗 고정 · 계획기가 같은 설계표를 읽는다) */
const c1 = path.join(tmp, 'c1.json'), c2 = path.join(tmp, 'c2.json'), who = undrawn;
ok(['save', c1, '--styles', 'default', '--kinds', 'casual', '--casual-cards', who]); ok(['save', c2, '--styles', 'default', '--kinds', 'casual', '--casual-cards', who]);
const C1 = J(c1);
assert.equal(C1.count.casual, 27, who + ' 세 세계 × (여덟 장 + 캐릭터만의 컷 — 2026-11-30, 전엔 일곱 장 24) — ' + C1.count.casual); n++;
assert(Object.values(C1.texts).every(t => !/^ERR /.test(t)) && Object.keys(C1.hash).every(k => new RegExp('^' + who + '\\|(samguk|fantasy|mecha)\\|[^|]+\\|v[12]\\|casual\\|seed=\\d+\\|n=\\d+$').test(k)) && Object.keys(C1.hash).some(k => k.endsWith('|n=90')), '일상컷 열쇠 꼴 · 오류 없음 · 90번'); n++;
assert.match(ok(['diff', c1, c2, '--expect-none']), /바뀜 0/, '일상컷도 두 번 찍으면 같다'); n++;
assert.equal(run(['save', path.join(tmp, 'x.json'), '--kinds', 'nope']).status, 1, '없는 갈래는 멈춘다'); n++;

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`prompt-snapshot — ${n} 가지 통과`);
