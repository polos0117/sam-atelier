#!/usr/bin/env node
/* 글 원본 가드(2026-11-30 사용자 「추천대로 1, 2랑 GPT 막기 먼저 만들어줘」 — 「gpt는 저번에 텍스트 잘못고쳐서 사고친 이력이 있거든」).
   지시문의 글 원본 · 설계표(PROTECTED)는 Claude 세션만 고친다. GPT 세션(작성자 polos0117 — 두 메일 다)이 고친 커밋은 워크플로(.github/workflows/guard.yml)가 되돌린다.
   도시 공방(city-atelier 7ff5b50)의 것을 삼국지 꼴로 옮겼다 — 지키는 파일 이름 · 일상컷 칸(open) 목록만 다르다.
   일상컷 코드 · 자료(lib/prompt-sam.js · lib/prompt-gpt.js · tools/casual-plan.cjs · data/casual-*.json · data/casual-own.json · data/game-cosplay.json …) · 그림 등록(data/img.json)은 GPT 가 고쳐도 된다.
   고른 안(설계표 look.pick)은 그림 등록 워크플로가 github-actions 로 적는다 — GPT 세션은 설계표를 손대지 않는다.

   칸 단위(2026-11-30 사용자 「응 일상컷 문구는 고칠 수 있게 풀어줘」): data/sam-design.json · data/style.json 은 파일 통째로,
   lib/prompt-spec.js · lib/look-spec.js 는 칸(SECTIONED — 맨 위 이름 칸 `  var NAME =` · `    NAME:` 과 core:vN 블록)마다 견준다.
   지키는 칸 = 이름 칸 모두 − 일상컷 칸(open — CASUAL · SECTIONS_CASUAL · FREE_DESIGN · OUTFIT_FREE · 일상컷 축 · 렌즈 · 화면비 …) − 이름 없는 뼈대(머리 · 꼬리 · 빈 줄).
   칸 꼴 정리판의 일상컷 몫은 SECTIONS 안에 있던 것을 SECTIONS_CASUAL 로 떼어 냈다(2026-11-30 — 글은 그대로). look-spec 은 일상컷 칸이 없다(외형 어휘 · 노출 — 모두 지킨다).
   그래서 새로 더한 이름 칸도 저절로 지킨다 — 일상컷 칸을 새로 더하면 OPEN 에도 적는다. 칸 바로 위 주석(그 들여쓰기의 /* … *\/)은 그 칸에 붙는다.
   한 커밋이 일상컷 칸과 지키는 칸을 같이 바꾸면 지키는 칸만 그 커밋 앞 글로 되돌리고 일상컷 칸은 그대로 둔다.
   커밋 앞이나 뒤에서 지키는 칸을 하나도 못 찾으면(꼴이 무너짐 · 통째로 지움) 파일 통째로 견준다(「(파일 전체)」).

   node tools/guard-check.cjs [<base>]
     GPT 세션이 push 전에 — base(기본 origin/main)와 견줘 손댄 지키는 파일 · 칸(커밋 · 작업 트리)을 적고, 있으면 1 로 끝난다.
   node tools/guard-check.cjs --revert [--from <rev>] [--max N]
     워크플로가 — from(기본 이 파일을 더한 커밋) 뒤 main 의 커밋(최근 N 개, 기본 300)을 새것부터 보고, 작성자가 Claude · github-actions[bot] 가 아니고
     메시지에 [allow-text] 가 없는 커밋이 지키는 파일 · 칸을 바꿨으면 그것만 그 커밋 앞으로 되돌려 github-actions 로 커밋한다
     (「가드: GPT 세션이 바꾼 글 원본을 되돌림 — <파일>[(<칸> · …)] (<sha>) [skip actions]」 — push 는 워크플로가).
     칸 — 지금(HEAD) 그 칸이 그 커밋 때 글 그대로면 그 커밋 앞 글로 바꿔 끼우고, 뒤 커밋이 같은 칸을 또 고쳤으면 그 칸 안에서 3way(git merge-file)로 GPT 바뀜만 거꾸로.
     통째 파일 — 뒤 커밋이 같은 파일을 또 고쳤으면 그 커밋의 바뀜만 거꾸로 붙인다(3way). 새것부터라 GPT 커밋이 잇달아도 맨 앞까지 풀린다.
     깔끔히 못 풀면(뒤 커밋과 엉킴) 그 파일 · 칸은 두고 1 로 끝난다(빨간 표시 — Claude 세션에 맡긴다).
     이미 되돌린 커밋(가드 커밋 메시지의 sha)은 다시 보지 않는다 — 시간표로 다시 돌아도 같다. 합치기(merge) 커밋은 건너뛴다(그 안의 GPT 커밋을 따로 본다).
   사용자가 손으로 글 원본을 고칠 때는 커밋 메시지에 [allow-text] 를 넣으면 가드가 건드리지 않는다. */
'use strict';
const cp = require('node:child_process'), fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const PROTECTED = ['data/sam-design.json', 'data/style.json', 'lib/prompt-spec.js', 'lib/look-spec.js'];
/* 칸 단위 파일 — key: 이름 칸의 첫 줄(무리 1 이 이름) · note: 그 칸에 붙는 주석의 첫 줄 · end: 이름 없는 꼬리의 첫 줄 · open: 지키지 않는 칸(일상컷) */
const SECTIONED = {
  'lib/prompt-spec.js': {
    key: /^  (?:var ([A-Za-z_$][\w$]*) =|root\.(AtelierSpec) = )/, note: /^  \/\*/,
    open: ['OUTFIT_FREE', 'FREE_DESIGN', 'SECTIONS_CASUAL', 'CASUAL', 'CASUAL_FIXED', 'ASPECT_OPTIONS', 'ASPECT_FRAME', 'CROP_EDGE', 'CLOSE_FRAMES', 'CASUAL_HAND_WORDS',
      'CLOSE_AXIS_GUIDES', 'LENS_GUIDES', 'LOCAL_AXES', 'ADVANCED_OPTIONS', 'ADVANCED_LABELS', 'ADV_AXIS', 'ADV_VAL', 'SCENE_AXIS_GUIDES', 'AtelierSpec']
  },
  'lib/look-spec.js': { key: /^    ([A-Z][A-Z0-9_]*): /, note: /^    \/\*/, end: /^  \};/, open: [] }
};
const CORE = 'core', WHOLE = '(파일 전체)';
const CORE_BEGIN = /^\/\* ── core:v\d+ begin /, CORE_END = /^\/\* ── core:v\d+ end ── \*\/\s*$/;
const EXEMPT = ['Claude', 'github-actions[bot]'];
const ALLOW = '[allow-text]', BOT = { name: 'github-actions[bot]', email: '41898282+github-actions[bot]@users.noreply.github.com' };
const HANDLED_RE = /^가드: GPT 세션이 바꾼 글 원본을 되돌림 — .* \(([0-9a-f]{7,40})\) \[skip actions\]$/;

function git(dir, args, opt = {}) {
  const r = cp.spawnSync('git', args, { cwd: dir, encoding: 'utf8', input: opt.input, maxBuffer: 1 << 28 });
  if (r.status !== 0 && !opt.ok) throw new Error('git ' + args.join(' ') + '\n' + r.stderr);
  return opt.ok ? r : r.stdout;
}
const lines = s => s.split('\n').filter(Boolean);
/* rev:f 의 글 — 없으면 null */
function show(dir, rev, f) { const r = git(dir, ['show', rev + ':' + f], { ok: true }); return r.status === 0 ? r.stdout : null; }

/* ── 칸 나누기 ── 글 → [{ name, lines }] (이름 없는 뼈대 · 빈 줄은 name null). 다시 이으면(join('\n')) 글 그대로 */
function segments(file, text) {
  const cfg = SECTIONED[file], ls = text.split('\n'), n = ls.length;
  const start = new Array(n).fill(undefined);   /* undefined = 앞 칸이 이어짐 · null = 이름 없는 칸 시작 · 글 = 이름 칸 시작 */
  const noteEnd = new Map();   /* 주석 끝 줄 → 주석 첫 줄 */
  let inCore = false;
  for (let i = 0; i < n; i++) {
    const l = ls[i];
    if (inCore) { if (CORE_END.test(l)) { inCore = false; if (i + 1 < n) start[i + 1] = null; } continue; }
    if (CORE_BEGIN.test(l)) { start[i] = CORE; inCore = !CORE_END.test(l); if (!inCore && i + 1 < n) start[i + 1] = null; continue; }
    if (cfg.end && cfg.end.test(l)) { start[i] = null; continue; }
    const m = cfg.key.exec(l);
    if (m) { start[i] = m.slice(1).find(Boolean); continue; }
    if (cfg.note.test(l)) { let j = i; while (j < n - 1 && !ls[j].includes('*/')) j++; noteEnd.set(j, i); i = j; }
  }
  /* 이름 칸 바로 위 주석은 그 칸에 붙인다 */
  for (let i = 0; i < n; i++) {
    if (typeof start[i] !== 'string' || start[i] === CORE) continue;
    let s = i;
    while (noteEnd.has(s - 1) && start[noteEnd.get(s - 1)] === undefined) s = noteEnd.get(s - 1);
    if (s !== i) { start[s] = start[i]; start[i] = undefined; }
  }
  const out = [], seen = {};
  let cur = { name: null, lines: [] };
  for (let i = 0; i < n; i++) {
    if (start[i] !== undefined) {
      out.push(cur);
      let name = start[i];
      if (name) { seen[name] = (seen[name] || 0) + 1; if (seen[name] > 1) name += '#' + seen[name]; }
      cur = { name, lines: [] };
    }
    cur.lines.push(ls[i]);
  }
  out.push(cur);
  /* 이름 칸 끝의 빈 줄은 이름 없는 칸으로 뗀다(빈 줄 하나로 칸이 바뀌었다고 하지 않게) */
  const res = [];
  for (const s of out) {
    if (!s.lines.length) continue;
    if (!s.name) { res.push(s); continue; }
    let k = s.lines.length;
    while (k > 1 && !s.lines[k - 1].trim()) k--;
    res.push({ name: s.name, lines: s.lines.slice(0, k) });
    if (k < s.lines.length) res.push({ name: null, lines: s.lines.slice(k) });
  }
  return res;
}
const joinSegs = segs => segs.map(s => s.lines.join('\n')).join('\n');
const guarded = (file, name) => !!name && !SECTIONED[file].open.includes(name.replace(/#\d+$/, ''));
function sectionMap(file, text) { const m = new Map(); for (const s of segments(file, text)) if (s.name) m.set(s.name, s.lines.join('\n')); return m; }

/* before → after 에서 바뀐 칸 { guard: 지키는 칸, open: 일상컷 칸 } — 통째 파일 · 칸을 못 찾은 파일 · 파일이 생기거나 사라짐은 guard [WHOLE] */
function diffSections(file, before, after) {
  if (before === after) return { guard: [], open: [] };
  if (!SECTIONED[file] || before == null || after == null) return { guard: [WHOLE], open: [] };
  const a = sectionMap(file, before), b = sectionMap(file, after);
  /* 어느 한쪽에 지키는 칸이 하나도 없으면(꼴이 무너짐 · 통째로 지움) 파일 통째로 */
  if (![...a.keys()].some(k => guarded(file, k)) || ![...b.keys()].some(k => guarded(file, k))) return { guard: [WHOLE], open: [] };
  const names = [...new Set([...a.keys(), ...b.keys()])], guard = [], open = [];
  for (const k of names) if (a.get(k) !== b.get(k)) (guarded(file, k) ? guard : open).push(k);
  return { guard, open };
}
/* 이름 칸 목록 — 지키는 칸 · 일상컷 칸(문서 · 검사용) */
function sectionNames(file, text) {
  const names = [...sectionMap(file, text).keys()];
  return { guard: names.filter(k => guarded(file, k)), open: names.filter(k => !guarded(file, k)) };
}

/* 3way — base→other 바뀜을 cur 에. 깔끔하면 글, 엉키면 null */
function merge3(cur, base, other) {
  if (cur === base) return other;
  if (other === base) return cur;
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'guard-merge-'));
  try {
    const nl = s => s.endsWith('\n') ? s : s + '\n';
    fs.writeFileSync(path.join(t, 'cur'), nl(cur)); fs.writeFileSync(path.join(t, 'base'), nl(base)); fs.writeFileSync(path.join(t, 'other'), nl(other));
    const r = cp.spawnSync('git', ['merge-file', '-p', '-q', 'cur', 'base', 'other'], { cwd: t, encoding: 'utf8' });
    if (r.status !== 0) return null;
    return cur.endsWith('\n') ? r.stdout : r.stdout.replace(/\n$/, '');
  } finally { fs.rmSync(t, { recursive: true, force: true }); }
}

/* 지키는 칸 names 를 HEAD 글(head) 위에서 그 커밋 앞 글(p)로 — c 는 그 커밋 때 글. { text, done, bad } */
function revertSections(file, p, c, head, names) {
  const segs = segments(file, head), idx = k => segs.findIndex(s => s.name === k);
  const P = sectionMap(file, p), C = sectionMap(file, c), pSegs = segments(file, p), pOrder = pSegs.filter(s => s.name).map(s => s.name);
  const done = [], bad = [];
  for (const k of names) {
    const i = idx(k), hX = i < 0 ? undefined : segs[i].lines.join('\n'), cX = C.get(k), pX = P.get(k);
    if (hX === cX) {
      if (pX !== undefined && i >= 0) segs[i] = { name: k, lines: pX.split('\n') };
      else if (pX === undefined && i >= 0) segs.splice(i, 1);
      else if (pX !== undefined) {
        /* GPT 가 지운 칸 — p 에서 그 앞에 있던 칸 뒤에 다시 끼운다 */
        const before = pOrder.slice(0, pOrder.indexOf(k)).reverse().map(idx).find(j => j >= 0);
        if (before === undefined) { bad.push(k); continue; }
        /* p 에서 그 칸 바로 앞이 빈 줄 · 뼈대였고 HEAD 의 앞 칸 뒤에도 같은 것이 있으면 그 뒤에 */
        const gp = pSegs[pSegs.findIndex(s => s.name === k) - 1], gh = segs[before + 1];
        const at = gp && !gp.name && gh && !gh.name && gh.lines.join('\n') === gp.lines.join('\n') ? before + 2 : before + 1;
        segs.splice(at, 0, { name: k, lines: pX.split('\n') });
      }
      done.push(k);
    } else if (hX !== undefined && cX !== undefined && pX !== undefined) {
      const m = merge3(hX, cX, pX);
      if (m == null) { bad.push(k); continue; }
      segs[i] = { name: k, lines: m.split('\n') };
      done.push(k);
    } else bad.push(k);
  }
  return { text: joinSegs(segs), done, bad };
}

/* ── 로컬 검사 ── base 와 견준 지키는 파일 · 칸(작업 트리) — [{ file, sections }] */
function changedSections(dir, base) {
  const out = [];
  for (const f of PROTECTED) {
    const a = show(dir, base, f), fp = path.join(dir, f), b = fs.existsSync(fp) ? fs.readFileSync(fp, 'utf8') : null;
    const d = diffSections(f, a, b);
    if (d.guard.length) out.push({ file: f, sections: d.guard });
  }
  return out;
}
function changedSince(dir, base) { return changedSections(dir, base).map(x => x.file); }
const label = (f, secs) => secs.length && !(secs.length === 1 && secs[0] === WHOLE) ? `${f}(${secs.join(' · ')})` : f;

function boundary(dir) {
  const r = lines(git(dir, ['log', '--diff-filter=A', '--format=%H', '--', 'tools/guard-check.cjs'], { ok: true }).stdout || '');
  return r.length ? r[r.length - 1] : '';
}
function info(dir, c) {
  const [parents, name, ...msg] = git(dir, ['show', '-s', '--format=%P%n%an%n%B', c]).split('\n');
  return { sha: c, parents: parents.split(' ').filter(Boolean), author: name, msg: msg.join('\n') };
}
/* 이 커밋이 바꾼 지키는 파일 · 칸 — [{ file, sections, open }] (일상컷 칸만 바꾼 파일은 sections 가 빔) */
function offendingDetail(dir, x) {
  if (EXEMPT.includes(x.author) || x.msg.includes(ALLOW) || x.parents.length !== 1) return [];
  const files = lines(git(dir, ['diff-tree', '--no-commit-id', '--name-only', '-r', x.parents[0], x.sha, '--', ...PROTECTED]));
  return files.map(f => { const d = diffSections(f, show(dir, x.parents[0], f), show(dir, x.sha, f)); return { file: f, sections: d.guard, open: d.open }; });
}
function offending(dir, x) { return offendingDetail(dir, x).filter(d => d.sections.length).map(d => d.file); }
function handledSet(dir, commits) {
  const out = new Set();
  for (const c of commits) { const x = info(dir, c); if (x.author !== BOT.name) continue; const m = x.msg.split('\n')[0].match(HANDLED_RE); if (m) out.add(m[1]); }
  return out;
}

function revert(dir, o = {}) {
  const from = o.from || boundary(dir);
  if (!from) throw new Error('경계 커밋을 못 찾았다(tools/guard-check.cjs 를 더한 커밋) — 옛 커밋을 되돌리지 않게 멈춘다. --from <rev> 로 준다');
  const range = lines(git(dir, ['rev-list', '--topo-order', '-n', String(o.max || 300), from + '..HEAD']));
  const handled = handledSet(dir, range), done = [];
  for (const c of range) {
    if ([...handled].some(h => c.startsWith(h))) continue;
    const x = info(dir, c);
    if (x.parents.length > 1 && !EXEMPT.includes(x.author)) console.log('  합치기 커밋 ' + c.slice(0, 12) + ' — 건너뜀(그 안의 커밋을 따로 본다)');
    const detail = offendingDetail(dir, x);
    for (const d of detail) if (!d.sections.length && d.open.length) console.log(`  둠 ${c.slice(0, 12)} (${x.author}) — ${d.file} 일상컷 칸만: ${d.open.join(' · ')}`);
    const hits = detail.filter(d => d.sections.length);
    if (!hits.length) continue;
    const parent = x.parents[0], bad = [], ok = [], sections = {};
    for (const { file: f, sections: secs } of hits) {
      if (secs[0] === WHOLE) {
        const later = lines(git(dir, ['rev-list', c + '..HEAD', '--', f])).length;
        if (!later) {
          const had = git(dir, ['cat-file', '-e', parent + ':' + f], { ok: true }).status === 0;
          if (had) git(dir, ['checkout', parent, '--', f]); else git(dir, ['rm', '-q', '--', f]);
        } else {
          const patch = git(dir, ['diff', '--binary', parent, c, '--', f]);
          const r = git(dir, ['apply', '-R', '--3way', '--index'], { input: patch, ok: true });
          if (r.status !== 0) { bad.push(f); git(dir, ['checkout', 'HEAD', '--', f], { ok: true }); continue; }
        }
        ok.push(f); sections[f] = [WHOLE];
        continue;
      }
      const head = show(dir, 'HEAD', f);
      if (head == null) { bad.push(label(f, secs)); continue; }
      const r = revertSections(f, show(dir, parent, f), show(dir, c, f), head, secs);
      if (r.bad.length) bad.push(label(f, r.bad));
      if (!r.done.length) continue;
      fs.writeFileSync(path.join(dir, f), r.text);
      ok.push(f); sections[f] = r.done;
    }
    if (bad.length) console.log(`  X ${c.slice(0, 12)} — 뒤 커밋과 엉켜 되돌리지 못함: ${bad.join(' · ')} (Claude 세션에 맡긴다)`);
    if (!ok.length) { done.push({ sha: c, files: [], sections: {}, bad }); continue; }
    git(dir, ['add', '-A', '--', ...ok]);
    const what = ok.map(f => label(f, sections[f])).join(' · ');
    const msg = `가드: GPT 세션이 바꾼 글 원본을 되돌림 — ${what} (${c.slice(0, 12)}) [skip actions]`;
    const kept = detail.filter(d => d.open.length).map(d => `${d.file}(${d.open.join(' · ')})`);
    git(dir, ['-c', 'user.name=' + BOT.name, '-c', 'user.email=' + BOT.email, 'commit', '-q', '--allow-empty', '-m', msg, '-m',
      `작성자 ${x.author} · 「${x.msg.split('\n')[0]}」 — 글 원본은 Claude 세션만 고친다(tools/guard-check.cjs · AGENTS.md). 손으로 고친 것이면 메시지에 ${ALLOW}.` +
      (kept.length ? `\n그대로 둔 일상컷 칸: ${kept.join(' · ')}` : '')]);
    done.push({ sha: c, files: ok, sections, bad });
    console.log(`  되돌림 ${c.slice(0, 12)} (${x.author}) — ${what}` + (kept.length ? ` · 둠 ${kept.join(' · ')}` : ''));
  }
  const n = done.filter(d => d.files.length).length;
  console.log(`가드 — 커밋 ${range.length} 개 봄 · 되돌린 커밋 ${n}`);
  return { done: done.filter(d => d.files.length), failed: done.some(d => d.bad.length) };
}

function main(argv) {
  const o = {}, pos = [];
  for (let i = 0; i < argv.length; i++) { if (argv[i] === '--revert') o.revert = true; else if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[++i]; else pos.push(argv[i]); }
  const dir = o.repo || process.cwd();
  if (o.revert) return revert(dir, o).failed ? 1 : 0;
  const base = pos[0] || 'origin/main', ch = changedSections(dir, base);
  if (!ch.length) { console.log(`${base} 와 견줘 손댄 글 원본 없음 — ${PROTECTED.map(f => SECTIONED[f] ? f + '(일상컷 칸 밖)' : f).join(' · ')}`); return 0; }
  const whole = ch.filter(x => x.sections[0] === WHOLE).map(x => x.file), parts = ch.filter(x => x.sections[0] !== WHOLE);
  console.log(`X GPT 세션이 손대면 안 되는 글 원본을 ${base} 와 다르게 바꿨다 — push 하면 가드 워크플로가 되돌린다:\n` +
    ch.map(x => '  ' + x.file + (x.sections[0] === WHOLE ? '' : ' — 칸: ' + x.sections.join(' · '))).join('\n') + '\n' +
    (whole.length ? `되돌리기: git checkout ${base} -- ${whole.join(' ')}\n` : '') +
    (parts.length ? `칸 되돌리기: 위 칸만 ${base} 글로(git diff ${base} -- ${parts.map(x => x.file).join(' ')}) — 일상컷 칸(${SECTIONED['lib/prompt-spec.js'].open.slice(0, 3).join(' · ')} …)은 고쳐도 된다\n` : '') +
    `글을 고쳐야 하면 사용자에게 Claude 세션에 맡겨 달라고 한다(AGENTS.md 「GPT 세션이 손대면 안 되는 파일」)`);
  return 1;
}
module.exports = { PROTECTED, SECTIONED, EXEMPT, ALLOW, WHOLE, revert, changedSince, changedSections, offending, boundary, segments, sectionNames, diffSections };
if (require.main === module) { try { process.exit(main(process.argv.slice(2))); } catch (e) { console.error(e.message); process.exit(2); } }
