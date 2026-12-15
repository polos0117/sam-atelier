#!/usr/bin/env node
/* 2.5 API 그리기 — 세계 그림 · GPT 설계 · 일상컷을 OpenAI 그림 API 로(2026-11-09 사용자 「2.5로 이미지 뽑는거 스킬로 만들어둘까?」 → 「응 만들어줘」, 스킬 .claude/skills/api25).
   키는 환경 변수 OPENAI_API_KEY 로만 읽는다(어디에도 적지 않는다). Node 는 NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=… 로(클라우드 세션).
   지시문은 생성기 조립부(lib/prompt-sam.js)가 짓는다 — 손으로 고치지 않는다. GPT 설계 글만 밖에서 온다(Claude · GPT 세션 · --text).

   node tools/api-draw.cjs brief  <장수> <세계> [--style api25_r2] [--dir <폴더>]          GPT 자유 설계 주문을 찍는다(Claude 가 읽고 지시문을 쓴다) — --dir 에 다른 세계 GPT 설계 글(<세계>-gpt1.txt …)이 있으면 그것과 겹치지 않게(2026-11-27)
   node tools/api-draw.cjs world  <장수> <세계> --out <폴더> [--n 2] [--variant 1|2] [--exposure moderate|low]
                                                                                     우리 설계 — 1안 n 장 → <세계>-ours1.png · -ours2.png, 2안 n 장 → <세계>-alt1.png · -alt2.png
                                                                                     (2026-11-29 「세계컷은 세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장」 — 설계표 look.alt 가 있으면 둘 다,
                                                                                     --variant 1|2 면 그 안만). 기록 generation.design ours · variant ours1(1안) | ours2(2안)
   node tools/api-draw.cjs free   <장수> <세계> --text <글 파일> --tag gpt1 --out <폴더>        GPT 설계 글로 한 장 → <세계>-gpt1.png(기록 variant gpt1 · gpt2)
   node tools/api-draw.cjs casual <plan.json> --ref <세계 그림 png|webp> --out <폴더> [--slots 1,2] [--free N=<글 파일>] [--cosplay N=<글 파일>|again] [--exposure N=moderate|low] [--ref-size 768|0] [--ref-free yes|no] [--variant 1|2]
                                                                                     고른 세계 그림이 우리 2안이면(참고 그림 옆 기록 variant ours2 · 이름 -altN · --variant 2) 체형 줄 · 기록이 2안으로
                                                                                     일상컷(편집 API) → <세계>-casualN.png. 자유 설계 컷(옷 자유 · 갈래 자유 — 계획의 ofree)은
                                                                                     --free 로 받은 채운 자유 설계 덩어리(FREE DESIGN … Outfit 줄 — 지시문 전체를 줘도 그 덩어리만 쓴다)를
                                                                                     지시문의 빈 덩어리 자리에 넣는다(2026-11-11 — 다른 줄은 늘 조립부 그대로). 기록 free_design · free_prompt · submitted_prompt(그림 모델에 보낸 제출본 — 설계 주문 줄을 뺀 것, 2026-12-15)
                                                                                     게임 코스프레 컷(2026-11-15)의 옛 계획 1회차 pick(cosplay.character 빈 칸 — 2026-11-16 부터 새 계획은 계획기가 캐릭터를 정해 이 칸이 없다)은 --cosplay 로 받은
                                                                                     채운 Outfit 줄(「Outfit: <캐릭터 이름> from <게임> — <알아볼 색 · 조각>, <재단 글>」 — 파일의 첫 Outfit: 줄)을
                                                                                     「Outfit: … (…)」 자리에 넣는다(게임 이름 · 재단 글 · 이미 쓴 캐릭터가 아닌지 대조). again 이면 계획이 정해 둔
                                                                                     2회차 몫(cosplay.again — 캐릭터 · 재단)으로 다시 지은 지시문. 기록 generation.cosplay = { game, character, cut } — 코스프레 컷은 늘
   node tools/api-draw.cjs usage  <폴더>                                              그 폴더의 호출 · 토큰 합계(usage.jsonl)
   node tools/api-draw.cjs sheet  <out.jpg> <그림>… [--labels a,b,…]                   붙여 보기(사용자에게 보여 줄 때) — 이름표를 안 주면 1 · 2 · 3 …(세계 그림 여섯 장: 1 · 2 = 1안, 3 · 4 = 2안, 5 = GPT 1, 6 = GPT 2)
   node tools/api-draw.cjs stage  <장수> --img <그림 저장소> <png>=<자리>…                 webp(품질 90) + 기록을 그림 저장소에 둔다(commit 은 하지 않는다)
                                                                                     자리 = <세계> | <세계>-casualN — 그 png 옆의 _record.json 을 기록으로. 같은 이름이 있으면 멈춘다
                                                                                     세계 그림이 우리 2안(기록 variant ours2)이면 설계표 look.pick.<세계> = 2, 1안 · GPT 설계면 지운다(2026-11-29)
                                                                                     --img 는 열린 그림 저장소(2026-12-14 부터 ../sam-atelier-img-5, 안 주면 그것 — tools/img-repos.cjs).
                                                                                     닫힌 저장소(sam-atelier-img)엔 새 그림을 두지 않는다 · 같은 이름은 옆의 그림 저장소 모두에서 본다
   공통: [--style <화풍 — 기본 data/style.json api(2026-11-29 부터 api25_r2 — 2.5 API 판 2판, 옛 api25 그림은 그 열쇠에 그대로)>] [--model <그림 모델 — 기본 판의 model>] [--quality medium]
   필터: 안전 거절이면 같은 지시문으로 한 번 더, 또 막히면 그 자리를 건너뛰고 끝에 알린다(종료 코드 3). 노출 낮추기는 --exposure 로 다시 부른다(IMAGE_RULES 1절). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto'), cp = require('node:child_process');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), REPOS = require('./img-repos.cjs');
const ctx = { window: {}, console }; vm.createContext(ctx);
for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(read(f), ctx);
/* 기질(2026-12-03, lib/temper.js — 네 공방 같은 사본) — 생성기 화면과 같은 지시문(세계컷 기본 자세 · 계획의 일상 반응). 계획기 · 묶음 도구 · API 도구 · GPT 칸 채우기 검사가 같은 글을 보게 */
vm.runInContext(read('lib/temper.js'), ctx); ctx.window.AtelierTemper.use({ table: JSON.parse(read('data/temper.json')), cast: JSON.parse(read('data/temper-cast.json')) });
const P = ctx.window.AtelierPrompt, T = ctx.window.AtelierSpec, C2 = ctx.window.AtelierCasualTreeV2;
const S = JSON.parse(read('data/style.json'));
const tree = JSON.parse(read('data/casual-tree.json')), tree2 = JSON.parse(read('data/casual-tree-v2.json'));
const GC = JSON.parse(read('data/game-cosplay.json')); ctx.window.AtelierGameCosplay = GC; ctx.window.AtelierAnimeCosplay = JSON.parse(read('data/anime-cosplay.json'));   /* 애니 · 만화 코스프레(2026-12-01) — 조립부가 출처로 고른다 */   /* 게임 코스프레 목록(2026-11-15) */
const BASE = process.env.API_DRAW_BASE || 'https://api.openai.com/v1';   /* 검사(tests/api-draw.cjs)는 가짜 서버로 */
/* 비슷한 등록작(세계컷 GPT 설계안 3단계, 2026-11-18) — 주문에 「이것들과도 다르게」. 그림 저장소가 없으면 빈 목록 */
const PRIOR = require('./gpt-prior.cjs').priorFrom;
const NEAR = (card, world) => { try { return require('./design-near.cjs').near(card, world); } catch (e) { return []; } };
const SIZE = '1024x1536', FIXED = { overall_intensity: 'strong', skin_exposure: 'bold' };
/* 설계표 — 고른 안(look.pick)을 stage 가 적는다. 검사는 사본으로(API_DRAW_DESIGN) */
const DESIGN = process.env.API_DRAW_DESIGN || path.join(ROOT, 'data', 'sam-design.json');
const D0 = JSON.parse(fs.readFileSync(DESIGN, 'utf8')), D = D0;
/* 일상컷 화면비(2026-11-23) — 계획의 scene.aspect 대로 그림 크기(그림 API 가 받는 셋). 세계 그림 · 모르는 값은 2:3 */
const SIZES = { '2:3': '1024x1536', '1:1': '1024x1024', '3:2': '1536x1024' }, sizeOf = a => SIZES[a] || SIZE;

function parse(argv) {
  const o = { _: [], style: S.api || 'api25', quality: 'medium', n: 2, free: {}, cosplay: {}, exposure: {}, slots: null };   /* API 길의 화풍 — style.json api(2026-11-29 api25_r2) */
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { o._.push(a); continue; }
    const k = a.slice(2), v = argv[i + 1];
    if (k === 'free' || k === 'cosplay' || (k === 'exposure' && /=/.test(v || ''))) { const [n, x] = v.split('='); o[k][n] = x; i++; continue; }
    if (k === 'force') { o.force = true; continue; }   /* 내린 화풍도 그린다 */
    if (k === 'slots') { o.slots = v.split(',').map(Number); i++; continue; }
    o[k] = v; i++;
  }
  return o;
}
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
function styleModel(st) { const r = S.styles[st] || {}, v = (r.versions || []).find(x => x.v === r.current) || {}; return v.model || 'gpt-image-2.5-sunburst'; }
function logUsage(out, row) { fs.appendFileSync(path.join(out, 'usage.jsonl'), JSON.stringify(row) + '\n'); }

async function call(url, body, isForm) {
  const key = process.env.OPENAI_API_KEY; if (!key) throw new Error('OPENAI_API_KEY 가 없다');
  const r = await fetch(url, { method: 'POST', headers: isForm ? { Authorization: 'Bearer ' + key } : { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: isForm ? body : JSON.stringify(body) });
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) { /* 글 그대로 */ }
  if (!r.ok) { const e = new Error((j && j.error && j.error.message) || t.slice(0, 300)); e.status = r.status; e.safety = /safety|rejected/i.test(e.message); throw e; }
  return j;
}
/* 한 장 — 막히면 같은 지시문으로 한 번 더(retries 에 남긴다) */
/* 참고 그림은 줄여 보낸다 — 기본 768×1152(사용자 2026-11-09 「응 768로 기본값 넣어줘」 — 조조 무협 일상 1 시험: 입력 3,122 → 2,450, 얼굴 · 화풍은 같았다). --ref-size 0 이면 원본 그대로 */
function shrinkRef(ref, out, w) {
  if (!w) return ref;
  const h = Math.round(w * 1.5), dst = path.join(out, '.ref-' + w + '-' + path.basename(ref).replace(/\.(webp|png|jpe?g)$/i, '') + '.png');
  if (!fs.existsSync(dst)) py(`import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').resize((int(sys.argv[3]),int(sys.argv[4])),Image.LANCZOS).save(sys.argv[2])`, [ref, dst, String(w), String(h)]);
  return dst;
}
async function draw({ model, quality, prompt, ref, out, name, exposure, refSize, aspect }) {
  const retries = [], sent = ref ? shrinkRef(ref, out, refSize) : null, size = sizeOf(aspect);
  for (let n = 1; n <= 2; n++) {
    const t0 = Date.now();
    try {
      let j, endpoint;
      if (ref) {
        const fd = new FormData(), buf = fs.readFileSync(sent);
        fd.append('model', model); fd.append('prompt', prompt); fd.append('size', size); fd.append('quality', quality); fd.append('n', '1');
        fd.append('image[]', new Blob([buf], { type: sent.endsWith('.webp') ? 'image/webp' : 'image/png' }), path.basename(sent));
        j = await call(BASE + '/images/edits', fd, true); endpoint = 'images/edits';
      } else { j = await call(BASE + '/images/generations', { model, prompt, n: 1, size, quality, output_format: 'png' }); endpoint = 'images/generations'; }
      const png = Buffer.from(j.data[0].b64_json, 'base64'), file = path.join(out, name + '.png');
      fs.writeFileSync(file, png);
      retries.push({ n, status: 'ok', exposure: exposure || 'bold' });
      const gen = { tool: 'tools/api-draw.cjs', model, endpoint, size: size.split('x').map(Number), quality, usage: j.usage || null, seconds: (Date.now() - t0) / 1000, png_sha256: sha(png), prompt_sha256: sha(prompt), retries, date: new Date().toISOString().slice(0, 10) };
      if (ref) { gen.ref_sha256 = sha(fs.readFileSync(ref)); if (sent !== ref) gen.ref_sent = { size: [refSize, Math.round(refSize * 1.5)], sha256: sha(fs.readFileSync(sent)) }; }
      logUsage(out, { name, model, endpoint, output_tokens: (j.usage || {}).output_tokens || null, input_tokens: (j.usage || {}).input_tokens || null, seconds: gen.seconds, at: new Date().toISOString() });
      console.log(name + ' 받았다 ' + gen.seconds.toFixed(1) + '초 · 출력 ' + ((j.usage || {}).output_tokens || '?'));
      return gen;
    } catch (e) {
      retries.push({ n, status: e.safety ? 'safety' : 'error ' + (e.status || ''), exposure: exposure || 'bold' });
      logUsage(out, { name, model, blocked: e.safety, error: e.message.slice(0, 160), at: new Date().toISOString() });
      console.log(name + ' 막힘(' + n + ') — ' + e.message.slice(0, 140));
      if (!e.safety && n === 1) continue;
    }
  }
  return { blocked: true, retries };
}
/* 채운 덩어리가 틀을 지켰나 — 설계 다섯 줄(Place · Activity · Pose · Framing · Outfit)만 채우고 나머지 줄은 낱말 그대로. 틀린 것 목록 */
function freeBlockErrors(filled, tpl) {
  const trim = x => String(x || '').trim(); var errs = [], F = String(filled || '').split('\n'), Tl = String(tpl || '').split('\n'), design = /^(Place|Activity|Pose|Framing|Outfit): /;
  var late = [(T.FREE_DESIGN || {}).eventDistance];   /* 사건 거리 줄(2026-11-30) — 그 전 주문으로 채운 덩어리엔 없다(없어도 받는다, 있으면 글자 그대로) */
  Tl.filter(function (l) { return !design.test(l); }).forEach(function (l) { if (F.indexOf(l) < 0 && late.indexOf(l) < 0) errs.push('고치면 안 되는 줄이 바뀌었다: ' + l.slice(0, 60)); });
  ['Place', 'Activity', 'Pose', 'Framing', 'Outfit'].forEach(function (h) {
    var l = F.filter(function (x) { return x.indexOf(h + ': ') === 0; })[0];
    if (!l) errs.push(h + ' 줄이 없다'); else if (/^…/.test(trim(l.slice(h.length + 2)))) errs.push(h + ' 줄을 안 채웠다');
  });
  return errs;
}
/* 게임 코스프레 1회차 — 채운 Outfit 줄이 틀을 지켰나(2026-11-15). 돌려주는 것 { errs, name }: 게임 이름 · 재단 글이 그대로 있고, 「…」 이 없고, 캐릭터 이름이 맨 앞에 있고 이미 쓴 캐릭터가 아니다 */
const normName = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
function cosplayLineCheck(line, cut) {
  const cs = cut.cosplay || {}, gm = GC.games.find(g => g.key === cs.game) || {}, cu = GC.cuts.find(c => c.key === P.cosplayCut(cut)) || {}, errs = [];
  const l = String(line || '').trim(), low = l.toLowerCase();
  if (!/^Outfit: /.test(l)) errs.push('Outfit: 로 시작하는 줄이 없다');
  if (/…/.test(l)) errs.push('「…」 을 안 채웠다');
  if (gm.en && low.indexOf(gm.en.toLowerCase()) < 0) errs.push('게임 이름(' + gm.en + ')이 없다');
  const cuEn = !P.cosplayModest(cut, GC) && cu.en_adult ? cu.en_adult : cu.en;   /* 성인의 덮는 재단은 en_adult(2026-12-01) */
  if (cuEn && low.indexOf(cuEn.toLowerCase()) < 0) errs.push('재단 글(' + cuEn + ')이 없다');
  const body = l.replace(/^Outfit:\s*/, '').replace(/^a daring adult cosplay of\s+/i, '');
  const name = (body.split(/\s+from\s+|\s+—\s+|,/)[0] || '').trim();
  if (!name || name.length > 60) errs.push('맨 앞에 캐릭터 이름이 없다');
  if (name && (cs.used || []).some(u => normName(u) === normName(name))) errs.push(name + ' 는 이미 쓴 캐릭터다(이 공방에서) — 다른 캐릭터를 고르거나 --cosplay ' + (cut.n || 'N') + '=again');
  return { errs, name };
}
function writeRec(out, name, rec) { fs.writeFileSync(path.join(out, name + '_record.json'), JSON.stringify(rec, null, 1) + '\n'); }

/* 우리 설계 — 1안 · 2안(2026-11-29 「세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장」). 1안 → -oursN, 2안 → -altN. 기록 variant ours1 · ours2 */
async function cmdWorld(o) {
  const [card, world] = o._; const out = o.out; fs.mkdirSync(out, { recursive: true });
  const c = P.card(D, card); if (!c) throw new Error('장수가 없다: ' + card);
  const look = { params: {}, faceDesignOn: true, silhouetteOn: true, exposure: o.exposure && typeof o.exposure === 'string' ? o.exposure : T.EXPOSURE_DEFAULT };
  const want = o.variant ? [Number(o.variant)] : P.hasAlt(c.general) ? [1, 2] : [1];
  if (want.includes(2) && !P.hasAlt(c.general)) throw new Error(card + ' 에 2안이 없다 — python3 tools/sam-design.py alt ' + card);
  if (!want.every(v => v === 1 || v === 2)) throw new Error('--variant 는 1 · 2');
  if (!P.hasAlt(c.general)) console.log(card + ' 는 2안이 없다 — 1안만 그린다(다시 그릴 때 2안을 더하려면 python3 tools/sam-design.py alt ' + card + ')');
  const model = o.model || styleModel(o.style), blocked = [];
  for (const v of want) {
    const Dv = P.designWithPick(D, card, world, v), opts = { style: o.style, notes: {}, look, shot: P.normShot(Dv, card, world, {}) }, prompt = P.build(Dv, S, card, world, opts);
    for (let i = 1; i <= Number(o.n); i++) {
      const name = world + (v === 2 ? '-alt' : '-ours') + i, gen = await draw({ model, quality: o.quality, prompt, out, name, exposure: look.exposure });
      if (gen.blocked) { blocked.push(name); continue; }
      writeRec(out, name, { ...P.record(Dv, S, card, world, opts), generation: { ...gen, design: 'ours', variant: 'ours' + v } });
    }
  }
  return blocked;
}
async function cmdFree(o) {
  const [card, world] = o._; const out = o.out; fs.mkdirSync(out, { recursive: true });
  const text = fs.readFileSync(o.text, 'utf8').trim(), name = world + '-' + (o.tag || 'gpt1'), model = o.model || styleModel(o.style);
  /* 칸 채우기 검사(2026-11-18) — 표시한 칸 말고 바뀐 줄 · 우리와 같은 헤어스타일 · 목록 밖 실루엣이면 그리지 않는다. --other 면 다른 GPT 설계와도 견준다 */
  /* 다른 세계 GPT 설계(2026-11-27 「3가지 세계에서 겹치지 않게」) — 글 파일과 같은 폴더(--dir 이면 거기)의 <세계>-gpt1.txt · gpt2.txt */
  const prior = PRIOR(o.dir || path.dirname(o.text), P.worldsOf(D, card), world);
  const errs = P.worldFillErrors(D, S, card, world, text, { style: o.style, prior }, o.other ? fs.readFileSync(o.other, 'utf8') : null);
  if (errs.length) throw new Error('GPT 설계 글이 틀을 안 지켰다 — 그리지 않는다:\n  ' + errs.join('\n  '));
  const gen = await draw({ model, quality: o.quality, prompt: text.replace(/^SUMMARY:.*\n+/, ''), out, name });
  if (gen.blocked) return [name];
  const rec = { ...P.record(D, S, card, world, { style: o.style }), prompt: P.buildWorldFree(D, S, card, world, { style: o.style, near: NEAR(card, world), prior }) };
  writeRec(out, name, { ...rec, generation: { ...gen, design: 'gpt_free', variant: /gpt2$/.test(name) ? 'gpt2' : 'gpt1', plan: /gpt2$/.test(name) ? 'B' : 'A', summary: ((/^SUMMARY:\s*(.+)$/m.exec(text) || [])[1] || '').trim() || undefined, free_prompt: text, free_by: o.by || 'claude' } });   /* plan — 세계컷 GPT 설계안 A(목록 실루엣) · B(역할 출발, 목록 밖도 — 2026-11-18) */
  return [];
}
/* 참고 그림이 GPT 임의 설계인가(2026-11-15 — 일상컷 체형 줄을 그림의 몸만으로). --ref-free 가 있으면 그것, 없으면 참고 png 옆 _record.json 의 generation.design,
   이름이 <세계>-gpt1 · gpt2 꼴이면 GPT 설계, 등록된 webp 면 그림 저장소 기록(records/<장수>/<세계>.<화풍>-ui.json) */
function refIsFree(ref, flag) {
  if (flag != null) return flag === true || flag === 'yes' || flag === '1';
  if (!ref) return false;
  const side = ref.replace(/\.(png|webp|jpe?g)$/i, '') + '_record.json';
  if (fs.existsSync(side)) { try { return ((JSON.parse(fs.readFileSync(side, 'utf8')).generation || {}).design) === 'gpt_free'; } catch (e) { return false; } }
  if (/-gpt\d+\.(png|webp)$/i.test(ref)) return true;
  const m = /^(.+?)_([a-z]+)_(.+)_f\.webp$/.exec(path.basename(ref));
  if (m) for (const d of require('./img-repos.cjs').recordDirs(m[1])) {
    const f = path.join(d, `${m[2]}.${m[3]}-ui.json`);
    if (fs.existsSync(f)) { try { const r = JSON.parse(fs.readFileSync(f, 'utf8')); return ((r.generation || {}).design || r.design) === 'gpt_free'; } catch (e) { return false; } }
  }
  return false;
}
/* 참고 그림이 우리 2안인가(2026-11-29) — --variant 가 있으면 그것, 없으면 참고 png 옆 _record.json 의 generation.variant(ours2 · ours1 · gpt*),
   이름이 <세계>-altN 꼴이면 2안, 등록된 webp 면 그림 저장소 기록. 모르면 null(설계표 look.pick 그대로) */
function refVariant(ref, flag) {
  if (flag != null) return Number(flag) === 2 ? 2 : 1;
  if (!ref) return null;
  const of = r => { const v = (r.generation || {}).variant; return v === 'ours2' || r.variant === 2 ? 2 : v ? 1 : null; };
  const side = ref.replace(/\.(png|webp|jpe?g)$/i, '') + '_record.json';
  if (fs.existsSync(side)) { try { return of(JSON.parse(fs.readFileSync(side, 'utf8'))); } catch (e) { return null; } }
  if (/-alt\d+\.(png|webp)$/i.test(ref)) return 2;
  const m = /^(.+?)_([a-z]+)_(.+)_f\.webp$/.exec(path.basename(ref));
  if (m) for (const d of require('./img-repos.cjs').recordDirs(m[1])) {
    const f = path.join(d, `${m[2]}.${m[3]}-ui.json`);
    if (fs.existsSync(f)) { try { return of(JSON.parse(fs.readFileSync(f, 'utf8'))); } catch (e) { return null; } }
  }
  return null;
}
async function cmdCasual(o) {
  const plan = JSON.parse(fs.readFileSync(o._[0], 'utf8')), out = o.out; fs.mkdirSync(out, { recursive: true });
  if (plan.style && plan.style !== o.style) throw new Error('계획의 화풍은 ' + plan.style + ' 인데 ' + o.style + ' 로 그리려 한다 — --style ' + plan.style + ' 로 부르거나 계획을 casual-plan --style ' + o.style + ' 로 다시 짠다(2026-11-29 API 길 기본이 api25_r2 — 파일 이름 · 기록 열쇠가 어긋나지 않게)');
  const model = o.model || styleModel(o.style), blocked = [];
  const D = P.designWithPick(D0, plan.card, plan.world, refVariant(o.ref, o.variant));   /* 고른 세계 그림의 안(1안 · 2안)으로 — 체형 줄 · 기록 */
  /* 캐릭터만의 컷(OWN_N — 계획기가 plan.json 밖 <세계>-casual90.<화풍>-ui.json 에 쓴다)도 같이 그린다(2026-12-03 — 계획의 90번이 안 그려졌다). 노출은 그 기록의 단계, own 표시는 기록에 그대로 */
  const OWN_N = (fs.existsSync(path.join(ROOT, 'data', 'casual-own.json')) ? JSON.parse(read('data/casual-own.json')).number : 0) || 90;
  const ownFile = path.join(path.dirname(o._[0]), plan.world + '-casual' + OWN_N + '.' + (plan.style || o.style) + '-ui.json');
  const ownRec = !plan.cuts.some(c => c.n === OWN_N) && fs.existsSync(ownFile) ? JSON.parse(fs.readFileSync(ownFile, 'utf8')) : null;
  const all = plan.cuts.concat(ownRec && ownRec.scene ? [{ ...ownRec.scene, n: OWN_N }] : []);
  for (const cut of all.filter(c => !o.slots || o.slots.includes(c.n))) {
    const own = !!ownRec && cut.n === OWN_N;
    const { n, ...sc } = cut, exp = o.exposure[n] || (own && (sc.axes || {}).skin_exposure) || 'bold', name = plan.world + '-casual' + n;
    const scene = { ...sc, axes: { ...FIXED, ...(sc.axes || {}), skin_exposure: exp }, aspect: sc.aspect || '2:3', unlocked: sc.unlocked || [] };   /* 화면비는 계획대로(옛 계획은 2:3) */
    let rec = P.casualRecord(D, S, plan.card, scene, { world: plan.world, style: o.style, tree, tree2, refFree: refIsFree(o.ref, o['ref-free']) }, n);
    let prompt = rec.prompt;
    /* 자유 설계 컷(2026-11-11 사용자 「장소·활동·자세·구도·의상을 자유롭게 설계해줘 …」) — 채운 덩어리를 받아 빈 덩어리 자리에. 틀(머리 · 최근 장면 · 필수 갈래 · 상황 줄)은 낱말 그대로여야 한다 */
    let block = '';
    if (cut.ofree) {
      if (!o.free[n]) { console.log(name + ' — 자유 설계 컷: --free ' + n + '=<채운 덩어리 파일> 이 없어 건너뛴다'); blocked.push(name + '(글 없음)'); continue; }
      const tpl = P.freeBlockOf(prompt), got = fs.readFileSync(o.free[n], 'utf8').trim(); block = P.freeBlockOf(got) || '';
      const errs = !tpl ? ['지시문에 자유 설계 덩어리가 없다'] : !block ? ['--free ' + n + ' 글에 FREE DESIGN … Outfit 덩어리가 없다'] : freeBlockErrors(block, tpl);
      if (errs.length) { console.log(name + ' — 자유 설계 덩어리가 틀을 안 지켰다: ' + errs.join(' · ')); blocked.push(name + '(덩어리 틀림)'); continue; }
      prompt = prompt.replace(tpl, () => block);
      const bad = C2.freeCheck(prompt);   /* 출력과 다른 비율 · 방향(2026-12-15 검토 I118) */
      if (bad.length) { console.log(name + ' — 자유 설계 덩어리: ' + bad.join(' · ')); blocked.push(name + '(덩어리 틀림)'); continue; }
    }
    /* 그림 모델에 보낼 글(2026-12-15 지시문 검토 4묶음) — 자유 설계 컷은 설계 주문 줄을 뺀 제출본(lib/casual-tree-v2.js freeSubmit). 채운 지시문 통째는 기록 free_prompt, 보낸 글은 submitted_prompt */
    const sendOf = () => cut.ofree ? C2.freeSubmit(prompt) : prompt;
    /* 게임 코스프레 컷(2026-11-15) — 등장인물 많은 게임 1회차는 채운 Outfit 줄을 「Outfit: … (…)」 자리에. 기록 generation.cosplay 는 코스프레 컷이면 늘 */
    let cos = null, cosLine = '';
    if (P.isCosplay(cut)) {
      if (P.cosplayNeedsFill(cut, GC)) {
        const tpl = 'Outfit: ' + P.cosplayOutfit(cut, GC), v = o.cosplay[n];
        if (!v) { console.log(name + ' — 게임 코스프레 1회차: --cosplay ' + n + '=<채운 Outfit 줄 파일>(또는 again) 이 없어 건너뛴다'); blocked.push(name + '(코스프레 글 없음)'); continue; }
        if (prompt.indexOf(tpl) < 0) { console.log(name + ' — 지시문에 코스프레 자리(Outfit: … (…))가 없다'); blocked.push(name + '(코스프레 자리 없음)'); continue; }
        let who = '';
        if (v === 'again') {   /* 2회차 몫 — 계획이 정해 둔 again(캐릭터 · 재단)으로 장면을 바꿔 지시문을 다시 짓는다(<세계>-casualN-again-prompt.txt 와 같다) */
          const ag = P.cosplayAgainScene(cut); if (!ag) { console.log(name + ' — 계획에 넘길 2회차 몫(cosplay.again)이 없다'); blocked.push(name + '(2회차 없음)'); continue; }
          const { n: _n, ...as } = ag; rec = P.casualRecord(D, S, plan.card, { ...as, axes: scene.axes, aspect: as.aspect || '2:3', unlocked: as.unlocked || [] }, { world: plan.world, style: o.style, tree, tree2, refFree: refIsFree(o.ref, o['ref-free']) }, n);
          prompt = rec.prompt; cosLine = (prompt.match(/^Outfit: .*$/m) || [''])[0]; cos = P.cosplayRecord(ag, GC);
        } else {
          cosLine = (fs.readFileSync(v, 'utf8').split('\n').find(l => /^Outfit: /.test(l.trim())) || '').trim().replace(/\.\s*$/, '');
          const chk = cosplayLineCheck(cosLine, cut);
          if (chk.errs.length) { console.log(name + ' — 코스프레 Outfit 줄이 틀을 안 지켰다: ' + chk.errs.join(' · ')); blocked.push(name + '(코스프레 줄 틀림)'); continue; }
          who = chk.name;
          prompt = prompt.replace(tpl, () => cosLine);
          cos = P.cosplayRecord(cut, GC, who);
        }
      } else cos = P.cosplayRecord(cut, GC);
    }
    const sent = sendOf();
    const gen = await draw({ model, quality: o.quality, prompt: sent, ref: o.ref, out, name, exposure: exp, refSize: o['ref-size'] == null ? 768 : Number(o['ref-size']), aspect: (rec.scene || {}).aspect });
    if (gen.blocked) { blocked.push(name); continue; }
    if (cut.ofree) { gen.design = cut.ofreeFamily ? 'ofree_family' : 'ofree'; gen.free_design = block; gen.free_prompt = prompt; gen.submitted_prompt = sent; gen.free_by = o.by || 'claude'; }
    if (cos) { gen.cosplay = JSON.parse(JSON.stringify(cos)); if (cosLine) { gen.cosplay_line = cosLine; gen.cosplay_prompt = prompt; gen.cosplay_by = o.by || 'claude'; } }
    writeRec(out, name, { ...rec, ...(own && ownRec.own ? { own: ownRec.own } : {}), generation: gen });
  }
  return blocked;
}
function cmdUsage(o) {
  const f = path.join(o._[0], 'usage.jsonl'); if (!fs.existsSync(f)) { console.log('기록 없음'); return; }
  const rows = fs.readFileSync(f, 'utf8').trim().split('\n').map(l => JSON.parse(l)), ok = rows.filter(r => !r.error);
  const by = {}; for (const r of ok) { const k = r.model + ' · ' + r.endpoint; by[k] = by[k] || { n: 0, out: 0, inp: 0 }; by[k].n++; by[k].out += r.output_tokens || 0; by[k].inp += r.input_tokens || 0; }
  console.log('호출 ' + rows.length + ' · 그림 ' + ok.length + ' · 막힘 ' + rows.filter(r => r.error).length);
  for (const [k, v] of Object.entries(by)) console.log('  ' + k + ' — ' + v.n + '장 · 출력 ' + v.out + ' · 입력 ' + v.inp);
}
function py(code, args) { const r = cp.spawnSync('python3', ['-c', code, ...args], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr || 'python 실패'); return r.stdout; }
function cmdSheet(o) {
  const [outFile, ...files] = o._, labels = (o.labels || '').split(',');
  py(`import sys
from PIL import Image, ImageDraw, ImageFont
out=sys.argv[1]; fs=sys.argv[3:]; lab=sys.argv[2].split(',') if sys.argv[2] else []
W,H,TOP=420,630,30
try: F=ImageFont.truetype('/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',20)
except Exception: F=ImageFont.load_default()
im=Image.new('RGB',(W*len(fs),TOP+H),'white'); d=ImageDraw.Draw(im)
for i,f in enumerate(fs):
    t=Image.open(f).convert('RGB'); t.thumbnail((W,H)); im.paste(t,(i*W+(W-t.width)//2,TOP+(H-t.height)//2))   # 1:1 · 3:2 일상컷은 칸 안에 맞춘다(2026-11-23)
    d.text((i*W+8,5),lab[i] if i<len(lab) and lab[i] else f.split('/')[-1],fill='black',font=F)
im.save(out,quality=88)`, [outFile, o.labels || files.map((_, i) => i + 1).join(','), ...files]);   /* 이름표 기본 1 · 2 · 3 …(2026-11-29 — 세계 그림 1 · 2 = 1안, 3 · 4 = 2안, 5 · 6 = GPT) */
  console.log('→ ' + outFile);
}
function cmdStage(o) {
  /* 새 그림 · 새 기록은 열린 저장소에만(2026-11-12 사용자 「원소쪽은 다른 작업중이라 삼국지 먼저 열자.」 — 첫 저장소가 약 1.0 GB 로 찼다) */
  const card = o._[0], img = path.resolve(o.img || REPOS.openPath()); if (!fs.existsSync(path.join(img, 'img'))) throw new Error('--img <그림 저장소> 가 아니다: ' + img);
  const at = REPOS.REPOS.indexOf(path.basename(img));
  if (at >= 0 && REPOS.REPOS[at] !== REPOS.OPEN) throw new Error(REPOS.REPOS[at] + ' 는 닫힌 그림 저장소다 — 새 그림은 ' + REPOS.OPEN + ' 에(--img ../' + REPOS.OPEN + ')');
  /* 같은 이름은 옆에 받아 둔 그림 저장소 모두에서 본다 — 두 저장소에 같은 이름이 있으면 등록이 멈춘다 */
  const twins = file => REPOS.REPOS.map(r => path.join(path.dirname(img), r, 'img', file)).filter(f => fs.existsSync(f));
  const pairs = o._.slice(1).map(x => { const i = x.lastIndexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }), picks = [];
  for (const [png, slot] of pairs) {
    const m = slot.match(/^(samguk|fantasy|mecha)(?:-casual(\d+))?$/); if (!m) throw new Error('자리 꼴이 아니다: ' + slot);
    const recFile = png.replace(/\.png$/, '_record.json'); if (!fs.existsSync(recFile)) throw new Error('기록이 없다: ' + recFile);
    const rec = JSON.parse(fs.readFileSync(recFile, 'utf8'));
    /* 크기 — 세계 그림 1024×1536, 일상컷은 기록 장면의 화면비(2026-11-23) */
    const want = a => sizeOf(a).split('x');
    const file = m[2] ? P.casualFile(card, m[1], o.style, Number(m[2])) : P.fileName(card, m[1], o.style);
    const dst = path.join(img, 'img', file), recDst = path.join(img, 'records', card, m[2] ? `${m[1]}-casual${m[2]}.${o.style}-ui.json` : `${m[1]}.${o.style}-ui.json`);
    const hit = [dst, recDst, ...twins(file)].find(f => fs.existsSync(f));
    if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
    py(`import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
assert im.size==(int(sys.argv[3]),int(sys.argv[4])), im.size
im.save(sys.argv[2],'WEBP',quality=90,method=6)`, [png, dst, ...want(m[2] ? (rec.scene || {}).aspect : '2:3')]);
    rec.file = file; if (m[2]) { rec.slot = 'casual' + m[2]; rec.ref = P.fileName(card, m[1], o.style); }
    rec.generation = { ...rec.generation, webp: { quality: 90 } }; rec.imported = new Date().toISOString().slice(0, 10);
    fs.mkdirSync(path.dirname(recDst), { recursive: true }); fs.writeFileSync(recDst, JSON.stringify(rec, null, 1) + '\n');
    console.log('  + img/' + file + ' · ' + path.relative(img, recDst));
    if (!m[2]) picks.push([m[1], rec]);
  }
  for (const [world, rec] of picks) setPick(card, world, rec);
}
/* 고른 안을 설계표에(2026-11-29 — 「A5 1안도 남기는식으로」) — 올린 세계 그림의 기록 variant 가 ours2 면 look.pick.<세계> = 2, ours1 · gpt* 면 지운다(없으면 1안).
   variant 칸이 없는 옛 기록은 건드리지 않는다. tools/sam-design.py pick 과 같은 일 — 설계표 꼴(들여쓰기 1)이 같다 */
function setPick(card, world, rec) {
  const g = rec.generation || {}, v = g.variant === 'ours2' || rec.variant === 2 ? 2 : g.variant ? 1 : 0; if (!v) return;
  const d = JSON.parse(fs.readFileSync(DESIGN, 'utf8')), gen = (d.generals || []).find(x => x.key === card); if (!gen) return;
  const lk = gen.look || {}, before = JSON.stringify(lk.pick || {}), pick = { ...(lk.pick || {}) };
  if (v === 2) { if (!P.hasAlt(gen)) throw new Error(card + ' 에 2안이 없는데 2안 그림이다 — 설계표를 본다'); pick[world] = 2; } else delete pick[world];
  if (Object.keys(pick).length) lk.pick = pick; else delete lk.pick;
  if (JSON.stringify(lk.pick || {}) === before) return;
  fs.writeFileSync(DESIGN, JSON.stringify(d, null, 1) + '\n');
  console.log('  설계표 ' + card + ' ' + world + ' — ' + v + '안(look.pick, ' + path.relative(ROOT, DESIGN) + ' — 코드 저장소에 커밋)');
}
async function main() {
  const [cmd, ...rest] = process.argv.slice(2), o = parse(rest);
  if (!S.styles[o.style]) throw new Error('화풍이 없다: ' + o.style);
  if (S.styles[o.style].retired && !o.force) throw new Error('내린 화풍이다(' + S.styles[o.style].retired + '): ' + o.style + ' — 그래도 그리려면 --force');
  if (cmd === 'brief') { process.stdout.write(P.buildWorldFree(D, S, o._[0], o._[1], { style: o.style, near: NEAR(o._[0], o._[1]), prior: PRIOR(o.dir, P.worldsOf(D, o._[0]), o._[1]) }) + '\n'); return 0; }
  if (cmd === 'usage') { cmdUsage(o); return 0; }
  if (cmd === 'sheet') { cmdSheet(o); return 0; }
  if (cmd === 'stage') { cmdStage(o); return 0; }
  const fn = { world: cmdWorld, free: cmdFree, casual: cmdCasual }[cmd];
  if (!fn) { console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 18).join('\n')); return 2; }
  if (!o.out) throw new Error('--out <폴더> 가 필요하다');
  const blocked = await fn(o);
  if (blocked.length) { console.log('막혀 건너뛴 자리: ' + blocked.join(' · ') + ' — 노출 한 단계 낮춰 다시(--exposure)'); return 3; }
  return 0;
}
main().then(c => process.exit(c), e => { console.error(e.message); process.exit(1); });
