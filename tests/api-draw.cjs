/* tools/api-draw.cjs — 가짜 그림 서버로 세계 그림(우리 1안 · 2안 — 2026-11-29) · GPT 설계 · 일상컷 · 막힘(한 번 더 → 건너뜀) · 사용량 · stage(webp · 기록 · 덮지 않음 · 닫힌 저장소 · 옆 저장소 같은 이름 · 고른 안 look.pick) · 붙여 보기 이름표. node tests/api-draw.cjs */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), os = require('node:os'), http = require('node:http'), cp = require('node:child_process'), vm = require('node:vm');
const R = path.join(__dirname, '..'), AS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/style.json'), 'utf8')).api, TOOL = path.join(R, 'tools/api-draw.cjs'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'api-draw-'));
const DESIGN = path.join(tmp, 'sam-design.json'); fs.copyFileSync(path.join(R, 'data/sam-design.json'), DESIGN);   /* stage 가 고른 안을 적는 설계표 — 사본 */
const pngOf = (w, h) => cp.execFileSync('python3', ['-c', "import io,base64,sys\nfrom PIL import Image\nb=io.BytesIO();Image.new('RGB',(" + w + "," + h + "),(200,80,80)).save(b,'PNG');sys.stdout.write(base64.b64encode(b.getvalue()).decode())"]).toString();
/* 가짜 서버는 부른 크기대로 돌려준다 — 일상컷 화면비(2026-11-23 — 1:1 · 3:2 는 계획대로 부른다) */
const PNGS = { '1024x1536': pngOf(1024, 1536), '1024x1024': pngOf(1024, 1024), '1536x1024': pngOf(1536, 1024) }, png = PNGS['1024x1536'], sizes = [];
const sizeIn = body => { const m = /name="size"\r\n\r\n(\d+x\d+)/.exec(body) || /"size":"(\d+x\d+)"/.exec(body); return m ? m[1] : '1024x1536'; };
let calls = [], block = new Set();
const srv = http.createServer((q, s) => { let body = ''; q.on('data', d => body += d); q.on('end', () => {
  calls.push(q.url + ' ' + (q.headers['content-type'] || '').split(';')[0]);
  const blocked = [...block].some(b => body.includes(b));
  if (blocked) { s.writeHead(400, { 'content-type': 'application/json' }); return s.end(JSON.stringify({ error: { message: 'Your request was rejected by the safety system. safety_violations=[sexual]' } })); }
  s.writeHead(200, { 'content-type': 'application/json' }); const sz = sizeIn(body); sizes.push(sz); s.end(JSON.stringify({ data: [{ b64_json: PNGS[sz] || png }], usage: { output_tokens: 343, input_tokens: 1000 } })); }); });
/* 가짜 서버가 같은 프로세스라 동기 실행(spawnSync)은 서로를 막는다 — 비동기로 */
const run = args => new Promise(ok => { const c = cp.spawn(process.execPath, [TOOL, ...args], { env: { ...process.env, OPENAI_API_KEY: 'sk-test', API_DRAW_BASE: 'http://127.0.0.1:' + srv.address().port, API_DRAW_DESIGN: DESIGN } }); let stdout = '', stderr = ''; c.stdout.on('data', d => stdout += d); c.stderr.on('data', d => stderr += d); c.on('close', status => ok({ status, stdout, stderr })); });
srv.listen(0, async () => {
  try {
    const out = path.join(tmp, 'out'), img = path.join(tmp, 'img'); fs.mkdirSync(path.join(img, 'img'), { recursive: true });
    let r = await run(['world', '조조', 'samguk', '--out', out, '--n', '2']); assert.equal(r.status, 0, r.stderr + r.stdout);
    const rec = JSON.parse(fs.readFileSync(path.join(out, 'samguk-ours1_record.json'), 'utf8'));
    assert(rec.style === AS && rec.generation.model === 'gpt-image-2.5-sunburst' && rec.generation.endpoint === 'images/generations' && /tilting sharply upward/.test(rec.prompt) && rec.generation.png_sha256.length === 64, '세계 그림 기록');
    /* GPT 설계 — 칸 채우기(2026-11-18): 틀을 지킨 글만 그린다 */
    { const ctx = { window: {}, console }; vm.createContext(ctx); for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js', 'lib/temper.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx); ctx.window.AtelierTemper.use({ table: JSON.parse(fs.readFileSync(path.join(R, 'data/temper.json'), 'utf8')), cast: JSON.parse(fs.readFileSync(path.join(R, 'data/temper-cast.json'), 'utf8')) });   /* 도구와 같은 기질(2026-12-03 — 도구는 기질 자세로 틀을 지어 칸 채우기 글이 어긋났다) */
      const PP = ctx.window.AtelierPrompt, DD = JSON.parse(fs.readFileSync(path.join(R, 'data/sam-design.json'), 'utf8')), SS = JSON.parse(fs.readFileSync(path.join(R, 'data/style.json'), 'utf8'));
      const tpl = PP.worldFillTemplate(DD, SS, '조조', 'samguk', { style: AS }), list = PP.buildWorldFree(DD, SS, '조조', 'samguk', { style: AS }).match(/word for word \(ours are not on this list\): 1\) ([^;]+?)(?:; 2\)|\.\n)/)[1], fo = PP.worldFillOpts(DD, '조조', 'samguk');
      const good = 'SUMMARY: a high ponytail; ' + list + '\n' + tpl.replace('[HAIRSTYLE: …]', 'a high ponytail with long side bangs').replace('[COSTUME SILHOUETTE: …]', list).replace('Design idea: …', 'Design idea: plates layered like feathers').replace('Stance and hands: …\n', '').replace('Setting detail: …\n', '').replace('[BUILD: …]', fo.bodies[0]).replace('[HAIR COLOUR: …]', fo.hcols[0]).replace('[COSTUME DETAILS: …]', (() => { const nd = x => String(x).replace(/[.;:]+$/, '').trim(), sk = ((ctx.window.AtelierSpec.SILHOUETTES.samguk.find(x => nd(x.en) === nd(list))) || {}).key, rows = fo.detRows.filter(d => !(d.not_with || []).includes(sk)); for (const a of rows) for (const b of rows) if (a.part !== b.part && !fo.detPairs.includes([a.key, b.key].sort().join('|'))) return nd(a.en) + '; ' + nd(b.en); })()).replace(/\[(IMPRESSION|SKIN TONE|FACE SHAPE|EYE SHAPE|EYE COLOUR|BROWS|NOSE|LIPS|CHEEKS|EYE SPACING|EYE DETAIL): …\]/g, (m0, lab) => Object.values(PP.worldFillFace(DD, '조조', 'samguk')).find(x => x.label === lab).list[0]);
      fs.writeFileSync(path.join(tmp, 'g1.txt'), good); fs.writeFileSync(path.join(tmp, 'g1-bad.txt'), good.replace(/^(STYLE: )/m, '$1Changed. '));
      assert.equal(JSON.stringify(PP.worldFillErrors(DD, SS, '조조', 'samguk', good, { style: AS })), '[]', '채운 글 통과');
      r = await run(['free', '조조', 'samguk', '--text', path.join(tmp, 'g1-bad.txt'), '--tag', 'gpt1', '--out', out]); assert(r.status !== 0 && /틀을 안 지켰다/.test(r.stderr), '칸 밖이 바뀐 글은 안 그린다 ' + r.stderr);
      r = await run(['free', '조조', 'samguk', '--text', path.join(tmp, 'g1.txt'), '--tag', 'gpt1', '--out', out]); assert.equal(r.status, 0, r.stderr);
      const fr = JSON.parse(fs.readFileSync(path.join(out, 'samguk-gpt1_record.json'), 'utf8'));
      assert(fr.generation.design === 'gpt_free' && fr.generation.variant === 'gpt1' && fr.generation.free_prompt === good.trim() && /^a high ponytail/.test(fr.generation.summary) && fr.prompt.startsWith('Design brief'), 'GPT 설계 기록 — 주문 · 쓴 글 · 요약'); }
    /* 일상컷 — 계획(api25) 두 컷, 하나는 막힘 → 한 번 더 → 건너뜀(종료 3) */
    const planDir = path.join(tmp, 'plan'); cp.execFileSync(process.execPath, [path.join(R, 'tools/casual-plan.cjs'), '조조', '--world', 'samguk', '--style', AS, '--slots', '1,2', '--records', path.join(tmp, 'norec'), '--usage', 'none', '--out', planDir], { stdio: 'pipe' });
    const plan = JSON.parse(fs.readFileSync(path.join(planDir, 'plan.json'), 'utf8')); assert.equal(plan.style, AS, '계획기 --style');
    block = new Set(); calls = [];
    const p2 = JSON.parse(fs.readFileSync(path.join(planDir, 'samguk-casual2.' + AS + '-ui.json'), 'utf8')).prompt; const p1 = JSON.parse(fs.readFileSync(path.join(planDir, 'samguk-casual1.' + AS + '-ui.json'), 'utf8')).prompt, mk = p2.split('\n').find(l => /^Place: /.test(l)); assert(mk && !p1.includes(mk), '막을 줄은 2번에만'); block.add(mk);
    r = await run(['casual', path.join(planDir, 'plan.json'), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out]);
    const c1rec = fs.existsSync(path.join(out, 'samguk-casual1_record.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'samguk-casual1_record.json'), 'utf8')) : null;
    assert(c1rec && c1rec.generation.endpoint === 'images/edits' && c1rec.generation.ref_sent && c1rec.generation.ref_sent.size[0] === 768 && c1rec.generation.ref_sha256 && !/^LIGHT: natural light/m.test(c1rec.prompt), '일상컷 — 편집 API · 참고 그림 · 11-02 꼴');
    { const pc = plan.cuts.find(c => c.n === 1), want = { '2:3': [1024, 1536], '1:1': [1024, 1024], '3:2': [1536, 1024] }[pc.aspect || '2:3']; assert.deepEqual(c1rec.generation.size, want, '일상컷 크기는 계획 화면비(2026-11-23) — ' + pc.aspect); }
    const ownF = path.join(planDir, 'samguk-casual90.' + AS + '-ui.json'), ownR = fs.existsSync(ownF) ? JSON.parse(fs.readFileSync(ownF, 'utf8')) : null;   /* 캐릭터만의 컷(2026-12-03) — 계획 밖 기록도 같이 그린다 */
    assert(r.status === 3 && /막혀 건너뛴 자리: samguk-casual2/.test(r.stdout) && calls.filter(c => c.startsWith('/images/edits')).length === 3 + (ownR ? 1 : 0), '막힌 컷은 한 번 더 뒤 건너뛴다(종료 3)');
    if (ownR) { const o90 = JSON.parse(fs.readFileSync(path.join(out, 'samguk-casual90_record.json'), 'utf8')); assert(o90.own && o90.own.job_ko === ownR.own.job_ko && o90.prompt === ownR.prompt && o90.scene.axes.skin_exposure === ownR.scene.axes.skin_exposure, '캐릭터만의 컷 — 계획기 기록 그대로 그린다(지시문 · 노출 단계 · own)'); }
    r = await run(['usage', out]); { const nGen = (JSON.parse(fs.readFileSync(DESIGN, 'utf8')).generals.find(g => g.key === '조조').look.alt ? 4 : 2) + 1;   /* 우리 1안 둘(+ 2안 둘 — 2026-11-29 그린 장수에도 2안) + GPT 하나 */
      assert(/막힘 2/.test(r.stdout) && new RegExp('gpt-image-2.5-sunburst · images/generations — ' + nGen + '장').test(r.stdout), '사용량 합계: ' + r.stdout); }
    { const fp = path.join(tmp, 'plan-old.json'); fs.writeFileSync(fp, JSON.stringify(Object.assign({}, plan, { style: 'api25' })));   /* 옛 판 계획을 새 판으로 그리지 않는다(2026-11-29 기본 화풍 2판) */
      if (AS !== 'api25') { r = await run(['casual', fp, '--ref', path.join(out, 'samguk-ours1.png'), '--out', path.join(tmp, 'old-out')]); assert(r.status !== 0 && /계획의 화풍은 api25/.test(r.stderr), '계획 화풍 ≠ 그리는 화풍이면 멈춘다 ' + r.stderr); } }
    r = await run(['stage', '조조', '--img', img, path.join(out, 'samguk-ours1.png') + '=samguk', path.join(out, 'samguk-casual1.png') + '=samguk-casual1']); assert.equal(r.status, 0, r.stderr);
    assert(fs.existsSync(path.join(img, 'img', '조조_samguk_' + AS + '_f.webp')) && fs.existsSync(path.join(img, 'img', '조조_samguk_' + AS + '_f_casual1.webp')), 'stage — webp');
    const sr = JSON.parse(fs.readFileSync(path.join(img, 'records', '조조', 'samguk-casual1.' + AS + '-ui.json'), 'utf8')); assert(sr.ref === '조조_samguk_' + AS + '_f.webp' && sr.generation.webp.quality === 90, 'stage — 기록');
    { const pc1 = JSON.parse(fs.readFileSync(path.join(planDir, 'plan.json'), 'utf8')).cuts.find(c => c.n === 1); assert.equal(sr.scene.shade, pc1.shade, 'stage — 기록 장면에 계획의 옷 색 shade 가 그대로(2026-11-16 — 다음 계획이 센다)'); }
    r = await run(['stage', '조조', '--img', img, path.join(out, 'samguk-ours2.png') + '=samguk']); assert(r.status !== 0 && /덮지 않는다/.test(r.stderr), 'stage — 있으면 멈춘다');
    /* 그림 저장소 둘(2026-11-12) — 닫힌 저장소(sam-atelier-img)엔 새 그림을 두지 않는다 · 열린 저장소에 둘 때 옆 저장소에 같은 이름이 있으면 멈춘다 */
    { const two = path.join(tmp, 'two'), z0 = path.join(two, 'sam-atelier-img'), z1 = path.join(two, 'sam-atelier-img-5');   /* 2026-12-14 부터 열린 저장소는 다섯째 */
      for (const z of [z0, z1]) fs.mkdirSync(path.join(z, 'img'), { recursive: true });
      r = await run(['stage', '조조', '--img', z0, path.join(out, 'samguk-ours2.png') + '=samguk']); assert(r.status !== 0 && /닫힌 그림 저장소/.test(r.stderr) && !fs.readdirSync(path.join(z0, 'img')).length, 'stage — 닫힌 저장소엔 새 그림 없음: ' + r.stderr);
      fs.writeFileSync(path.join(z0, 'img', '조조_samguk_' + AS + '_f.webp'), '');
      r = await run(['stage', '조조', '--img', z1, path.join(out, 'samguk-ours2.png') + '=samguk']); assert(r.status !== 0 && /덮지 않는다/.test(r.stderr) && !fs.readdirSync(path.join(z1, 'img')).length, 'stage — 옆 저장소의 같은 이름: ' + r.stderr);
      r = await run(['stage', '조조', '--img', z1, path.join(out, 'samguk-casual1.png') + '=samguk-casual1']); assert(r.status === 0 && fs.existsSync(path.join(z1, 'img', '조조_samguk_' + AS + '_f_casual1.webp')) && fs.existsSync(path.join(z1, 'records', '조조', 'samguk-casual1.' + AS + '-ui.json')), 'stage — 열린 저장소에 그림 · 기록: ' + r.stderr); }
    /* 자유 설계 컷(2026-11-11) — 여덟 장 계획(2026-11-30, 전엔 일곱 장)의 갈래 자유 컷 하나: 채운 덩어리를 받아 빈 덩어리 자리에, 틀 줄을 바꾸거나 안 채우면 건너뛴다 */
    const p7 = path.join(tmp, 'plan7'); cp.execFileSync(process.execPath, [path.join(R, 'tools/casual-plan.cjs'), '조조', '--world', 'fantasy', '--style', AS, '--slots', '1,2,3,4,5,6,7,8', '--records', path.join(tmp, 'norec'), '--usage', 'none', '--cosplay-usage', 'none', '--seed', '4', '--out', p7], { stdio: 'pipe' });
    const pl7 = JSON.parse(fs.readFileSync(path.join(p7, 'plan.json'), 'utf8')), fam = pl7.cuts.find(c => c.ofree && c.ofreeFamily);
    assert(fam && pl7.cuts.filter(c => c.ofree).length === 2, '여덟 장 계획 — 자유 설계 두 장(옷 자유 · 갈래 자유)');
    fs.writeFileSync(path.join(p7, 'one.json'), JSON.stringify({ ...pl7, cuts: [fam] }));
    const tplP = fs.readFileSync(path.join(p7, 'fantasy-casual' + fam.n + '-prompt.txt'), 'utf8'), tpl = tplP.slice(tplP.indexOf('FREE DESIGN:'), tplP.indexOf('\n', tplP.indexOf('\nOutfit: ') + 1));
    const filled = tpl.replace('Place: …', 'Place: a rain-swept rooftop greenhouse at dusk').replace('Activity: …', 'Activity: repotting a stubborn orchid').replace('Pose: …', 'Pose: kneeling on one knee').replace('Framing: …', 'Framing: waist-up, slightly high angle').replace(/^Outfit: …$/m, 'Outfit: a sheer-paneled one-piece swimsuit under an open rain shell').trim();
    fs.writeFileSync(path.join(tmp, 'free-ok.txt'), 'Here is the prompt:\n' + filled); fs.writeFileSync(path.join(tmp, 'free-bad.txt'), filled.replace(/^Situation \(required\):.*$/m, 'Situation (required): none'));
    fs.writeFileSync(path.join(tmp, 'free-empty.txt'), tpl);
    r = await run(['casual', path.join(p7, 'one.json'), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out]); assert(r.status === 3 && /글 없음/.test(r.stdout), '자유 설계 컷 — 글이 없으면 건너뛴다');
    r = await run(['casual', path.join(p7, 'one.json'), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out, '--free', fam.n + '=' + path.join(tmp, 'free-bad.txt')]); assert(r.status === 3 && /틀을 안 지켰다/.test(r.stdout), '자유 설계 컷 — 필수 줄을 바꾸면 건너뛴다');
    r = await run(['casual', path.join(p7, 'one.json'), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out, '--free', fam.n + '=' + path.join(tmp, 'free-empty.txt')]); assert(r.status === 3 && /안 채웠다/.test(r.stdout), '자유 설계 컷 — 안 채우면 건너뛴다');
    r = await run(['casual', path.join(p7, 'one.json'), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out, '--free', fam.n + '=' + path.join(tmp, 'free-ok.txt')]); assert.equal(r.status, 0, r.stdout + r.stderr);
    const fg = JSON.parse(fs.readFileSync(path.join(out, 'fantasy-casual' + fam.n + '_record.json'), 'utf8')).generation;
    assert(fg.design === 'ofree_family' && fg.free_design === filled && fg.free_prompt === tplP.trim().replace(tpl, filled) && !/^(Place|Outfit): …/m.test(fg.free_prompt), '자유 설계 기록 — 채운 덩어리 · 넘긴 지시문(다른 줄은 조립부 그대로)');
    /* 제출본(2026-12-15 지시문 검토 4묶음) — 그림 모델엔 설계 주문 줄을 뺀 글, 기록 submitted_prompt · prompt_sha256 이 그 글. Framing 이 출력과 다른 비율이면 건너뛴다(I118) */
    assert(fg.submitted_prompt && !/^(?:FREE DESIGN|Recent scenes to avoid|Outfit family \(required\)): /m.test(fg.submitted_prompt) && /^Place: a rain-swept rooftop greenhouse/m.test(fg.submitted_prompt) && /^Outfit: a sheer/m.test(fg.submitted_prompt)
      && fg.prompt_sha256 === require('node:crypto').createHash('sha256').update(fg.submitted_prompt).digest('hex'), '자유 설계 — 그림 모델엔 제출본');
    fs.writeFileSync(path.join(tmp, 'free-ratio.txt'), filled.replace('Framing: waist-up, slightly high angle', 'Framing: waist-up, 3:2 wide landscape'));
    r = await run(['casual', path.join(p7, 'one.json'), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out, '--free', fam.n + '=' + path.join(tmp, 'free-ratio.txt')]); assert(r.status === 3 && /not the output ratio/.test(r.stdout), '자유 설계 컷 — 출력과 다른 비율이면 건너뛴다: ' + r.stdout);   /* freeCheck 의 글은 영어(2026-12-15 — 화면이 싣는 공용 모듈엔 한글 말을 두지 않는다) */
    /* 게임 코스프레 컷(2026-11-15) — 등장인물 많은 게임 1회차는 채운 Outfit 줄을 받아 「Outfit: … (…)」 자리에(게임 이름 · 재단 글 · 이미 쓴 캐릭터 대조), again 이면 계획이 정한 2회차 글, 주인공 하나 게임은 그대로 — 기록 generation.cosplay */
    { const cc = pl7.cuts.find(c => c.cosplay); assert(cc && cc.ofam === 'game_cosplay', '여덟 장 계획 — 게임 코스프레 한 장');
      const GCJ = JSON.parse(fs.readFileSync(path.join(R, 'data/game-cosplay.json'), 'utf8')), cutKey = cc.item.replace(/^gcm?_/, '').split('__')[0],   /* 재단 안 옷 열쇠(gc_<재단>__<옷>, 2026-12-07 코스튬 목록) — lib cosplayCut 과 같게(2026-12-14) */ cutEn = (c => c.en_adult || c.en)(GCJ.cuts.find(x => x.key === cutKey));   /* 계획 칸이 애니 · 수위 낮춤이어도 게임 · 성인 칸으로 바꿔 본다(2026-12-01 — 성인의 덮는 재단은 en_adult) */
      cc.item = 'gc_' + cutKey;
      const pick = { ...cc, cosplay: { game: 'street_fighter_2', character: '', cut: cutKey, round: 1, used: ['Ryu'], again: { character: 'Ryu', cut: cutKey } } }, fixed = { ...cc, cosplay: { game: 'tomb_raider', character: 'Lara Croft', cut: cutKey, round: 1 } };
      fs.writeFileSync(path.join(p7, 'cos.json'), JSON.stringify({ ...pl7, cuts: [pick] })); fs.writeFileSync(path.join(p7, 'cos-fixed.json'), JSON.stringify({ ...pl7, cuts: [fixed] }));
      const recOf = () => JSON.parse(fs.readFileSync(path.join(out, 'fantasy-casual' + cc.n + '_record.json'), 'utf8')), go = extra => run(['casual', path.join(p7, extra[0]), '--ref', path.join(out, 'samguk-ours1.png'), '--out', out, ...extra.slice(1)]);
      const okLine = 'Outfit: Chun-Li from Street Fighter II — a blue qipao-style top with gold trim, spiked bracelets and white boots, ' + cutEn;
      fs.writeFileSync(path.join(tmp, 'cos-ok.txt'), 'Filled line:\n' + okLine + '\n'); fs.writeFileSync(path.join(tmp, 'cos-nogame.txt'), okLine.replace(' from Street Fighter II', ''));
      fs.writeFileSync(path.join(tmp, 'cos-used.txt'), okLine.replace('Chun-Li', 'Ryu')); fs.writeFileSync(path.join(tmp, 'cos-empty.txt'), 'Outfit: … (' + cutEn + ' Street Fighter II)');
      r = await go(['cos.json']); assert(r.status === 3 && /코스프레 글 없음/.test(r.stdout), '1회차 — 글이 없으면 건너뛴다');
      r = await go(['cos.json', '--cosplay', cc.n + '=' + path.join(tmp, 'cos-nogame.txt')]); assert(r.status === 3 && /게임 이름/.test(r.stdout), '1회차 — 게임 이름이 없으면 건너뛴다');
      r = await go(['cos.json', '--cosplay', cc.n + '=' + path.join(tmp, 'cos-used.txt')]); assert(r.status === 3 && /이미 쓴 캐릭터/.test(r.stdout), '1회차 — 이미 쓴 캐릭터면 건너뛴다');
      r = await go(['cos.json', '--cosplay', cc.n + '=' + path.join(tmp, 'cos-empty.txt')]); assert(r.status === 3 && /안 채웠다/.test(r.stdout), '1회차 — 안 채우면 건너뛴다');
      r = await go(['cos.json', '--cosplay', cc.n + '=' + path.join(tmp, 'cos-ok.txt')]); assert.equal(r.status, 0, r.stdout + r.stderr);
      let g = recOf().generation; assert(g.cosplay.game === 'street_fighter_2' && g.cosplay.character === 'Chun-Li' && g.cosplay.cut === cutKey && g.cosplay_line === okLine && g.cosplay_prompt.includes('\n' + okLine) && !/Outfit: …/.test(g.cosplay_prompt), '1회차 기록 — generation.cosplay · 넘긴 줄');
      r = await go(['cos.json', '--cosplay', cc.n + '=again']); assert.equal(r.status, 0, r.stdout + r.stderr);
      g = recOf().generation; assert(g.cosplay.character === 'Ryu' && g.cosplay.cut === cutKey && !/Outfit: …/.test(g.cosplay_prompt) && g.cosplay_line.startsWith('Outfit: ' + GCJ.text.again.replace('{character}', 'Ryu').replace('{game}', 'Street Fighter II').replace('{cut}', cutEn)), '2회차로 넘기기(again)');
      r = await go(['cos-fixed.json']); assert.equal(r.status, 0, r.stdout + r.stderr);
      g = recOf().generation; assert(g.cosplay.game === 'tomb_raider' && g.cosplay.character === 'Lara Croft' && !g.cosplay_line && /Outfit: a daring adult cosplay of Lara Croft from Tomb Raider/.test(recOf().prompt), '주인공 하나 게임 — 지시문 그대로 · 기록 generation.cosplay'); }
    /* 우리 2안(2026-11-29 「세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장」) — 2안이 있는 장수는 1안 둘(-ours1 · 2) + 2안 둘(-alt1 · 2), 기록 variant · 붙여 보기 이름표 1~6 ·
       2안 그림을 참고로 한 일상컷은 2안 체형 줄 · stage 가 설계표 look.pick 을 2 로(1안 · GPT 면 지운다) */
    { const ctx = { window: {}, console }; vm.createContext(ctx); for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js', 'lib/temper.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx); ctx.window.AtelierTemper.use({ table: JSON.parse(fs.readFileSync(path.join(R, 'data/temper.json'), 'utf8')), cast: JSON.parse(fs.readFileSync(path.join(R, 'data/temper-cast.json'), 'utf8')) });   /* 도구와 같은 기질(2026-12-03 — 도구는 기질 자세로 틀을 지어 칸 채우기 글이 어긋났다) */
      const PP = ctx.window.AtelierPrompt, DD = JSON.parse(fs.readFileSync(DESIGN, 'utf8')), key = DD.generals.find(g => g.look.alt && !(g.look.pick || {}).samguk).key;
      const o2 = path.join(tmp, 'alt'); calls = []; block = new Set();
      r = await run(['world', key, 'samguk', '--out', o2, '--n', '2']); assert.equal(r.status, 0, r.stderr + r.stdout);
      const rv = n => JSON.parse(fs.readFileSync(path.join(o2, 'samguk-' + n + '_record.json'), 'utf8'));
      assert(['ours1', 'ours2', 'alt1', 'alt2'].every(n => fs.existsSync(path.join(o2, 'samguk-' + n + '.png'))) && calls.length === 4, '2안이 있으면 1안 둘 + 2안 둘');
      assert(rv('ours1').generation.variant === 'ours1' && rv('ours2').generation.variant === 'ours1' && rv('alt1').generation.variant === 'ours2' && rv('alt1').variant === 2 && !rv('ours1').variant && rv('alt1').prompt !== rv('ours1').prompt && rv('alt1').prompt === rv('alt2').prompt, '기록 variant · 2안 지시문은 1안과 다르다');
      const body2 = PP.bodyText(PP.designWithPick(DD, key, 'samguk', 2), key, 'samguk').replace(/ build$/, ''), body1 = PP.bodyText(DD, key, 'samguk').replace(/ build$/, '');
      assert(body1 !== body2 && rv('alt1').prompt.includes(body2) && rv('ours1').prompt.includes(body1), '2안 지시문엔 2안 체형');
      r = await run(['world', key, 'samguk', '--out', path.join(tmp, 'alt-only'), '--n', '1', '--variant', '2']); assert(r.status === 0 && fs.existsSync(path.join(tmp, 'alt-only', 'samguk-alt1.png')) && !fs.existsSync(path.join(tmp, 'alt-only', 'samguk-ours1.png')), '--variant 2 면 2안만');
      r = await run(['sheet', path.join(o2, 'sheet.jpg'), ...['ours1', 'ours2', 'alt1', 'alt2', 'ours1', 'ours2'].map(n => path.join(o2, 'samguk-' + n + '.png'))]); assert(r.status === 0 && fs.existsSync(path.join(o2, 'sheet.jpg')), '붙여 보기 — 여섯 장(이름표 기본 1~6)');
      const pd = path.join(tmp, 'plan-alt'); cp.execFileSync(process.execPath, [path.join(R, 'tools/casual-plan.cjs'), key, '--world', 'samguk', '--style', AS, '--slots', '1', '--records', path.join(tmp, 'norec'), '--usage', 'none', '--cosplay-usage', 'none', '--out', pd], { stdio: 'pipe' });
      r = await run(['casual', path.join(pd, 'plan.json'), '--ref', path.join(o2, 'samguk-alt1.png'), '--out', o2, '--slots', '1']);
      const cr = fs.existsSync(path.join(o2, 'samguk-casual1_record.json')) ? JSON.parse(fs.readFileSync(path.join(o2, 'samguk-casual1_record.json'), 'utf8')) : null;
      assert(cr && cr.prompt.includes(body2) && !cr.prompt.includes(body1 + ' —'), '2안 그림을 참고로 한 일상컷은 2안 체형 줄: ' + r.stdout);
      const im2 = path.join(tmp, 'img-alt'); fs.mkdirSync(path.join(im2, 'img'), { recursive: true });
      const pickOf = () => (JSON.parse(fs.readFileSync(DESIGN, 'utf8')).generals.find(g => g.key === key).look.pick || {}).samguk;
      r = await run(['stage', key, '--img', im2, path.join(o2, 'samguk-alt1.png') + '=samguk']); assert(r.status === 0 && pickOf() === 2 && /2안/.test(r.stdout), 'stage — 2안 그림이면 look.pick.samguk = 2: ' + r.stderr);
      fs.rmSync(path.join(im2, 'img'), { recursive: true }); fs.rmSync(path.join(im2, 'records'), { recursive: true }); fs.mkdirSync(path.join(im2, 'img'));
      r = await run(['stage', key, '--img', im2, path.join(o2, 'samguk-ours1.png') + '=samguk']); assert(r.status === 0 && pickOf() === undefined, 'stage — 1안 그림이면 look.pick 을 지운다: ' + r.stderr);
      const t0 = fs.readFileSync(DESIGN, 'utf8'); assert.equal(t0, JSON.stringify(JSON.parse(t0), null, 1) + '\n', '설계표 꼴 그대로(들여쓰기 1)'); }
    console.log('PASS 2.5 API 그리기 도구: 세계 그림 · GPT 설계 · 일상컷(편집 · 참고 그림) · 막힘 한 번 더 → 건너뜀 · 사용량 · stage(webp · 기록 · 덮지 않음) · 자유 설계 덩어리(받기 · 틀 검사 · 기록) · 게임 코스프레(1회차 Outfit 줄 받기 · 게임 이름 · 재단 · 쓴 캐릭터 대조 · again · 기록 generation.cosplay) · 우리 2안(1안 둘 + 2안 둘 · 기록 variant · 2안 일상컷 체형 · stage 고른 안 · 이름표 1~6)');
  } catch (e) { console.error(e); process.exitCode = 1; } finally { srv.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
});
