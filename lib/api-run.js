/* API 생성 탭(api.html) — API 프롬프트 탭(promptapi.html)이 보낸 일(localStorage samguk_api_job)을 OpenAI 그림 API 로 그린다(2026-11-09 사용자 「탭 하나 더 해서 내가 API 쓸 수 있게도 해줄 수 있나?」).
   세계 그림 · 우리 설계 → images/generations, 일상컷 → images/edits(참고 그림 = 그 세계 그림), GPT 자유 설계 · 옷 자유 컷 → 두 단계(대화 모델이 Responses 로 지시문만 → 그 글을 이미지 API 로, 아래 writeGpt).
   키는 이 브라우저에만 — 「이 기기에 저장」 을 켜면 localStorage, 아니면 이 탭(sessionStorage). api.openai.com 말고는 어디에도 보내지 않는다.
   뽑은 세계 그림은 IndexedDB(samguk_api_refs)에 파일 이름으로 둔다 — 그 세계 일상컷의 참고 그림으로 다시 쓴다. 그림 · 기록은 내려받아 그림 저장소에 올린다(IMAGE_RULES.md).
   지시문은 고치지 않는다(생성기가 고른 값으로만 — IMAGE_RULES 1절). 말은 전부 lib/words.js. */
(function () {
  'use strict';
  var W = window.W, $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var JOB = 'samguk_api_job', KEY = 'samguk_openai_key', OPT = 'samguk_api_opt', IMG = window.AtelierImg;
  var MODELS = ['gpt-image-2.5-sunburst', 'gpt-image-2', 'gpt-image-2.6-sunburst'], CHATS = ['gpt-5-mini', 'gpt-5'], EFFORTS = ['minimal', 'low', 'medium'], QUALS = ['medium', 'low', 'high'], SIZE = '1024x1536';
  /* 일상컷 화면비(2026-11-23) — 기록 장면의 aspect(계획)대로 그림 크기를 고른다. 세계 그림 · 모르는 값은 2:3 */
  var SIZES = { '2:3': '1024x1536', '1:1': '1024x1024', '3:2': '1536x1024' };
  function size() { var a = job && job.kind === 'casual' ? ((job.record || {}).scene || {}).aspect : ''; return SIZES[a] || SIZE; }
  var job = null, ref = null, results = [], busy = false, tree = null, written = null;   /* written — GPT 가 쓴 지시문(두 단계의 첫 단계, 2026-11-09) */

  function store(kind) { try { return kind === 'local' ? window.localStorage : window.sessionStorage; } catch (e) { return null; } }
  function get(kind, k) { try { var s = store(kind); return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function set(kind, k, v) { try { var s = store(kind); if (s) { if (v == null) s.removeItem(k); else s.setItem(k, v); } } catch (e) { /* 막힌 브라우저 — 이 화면에서만 */ } }
  function key() { return ($('key').value || '').trim(); }
  function opts() { try { return JSON.parse(get('local', OPT) || '{}') || {}; } catch (e) { return {}; } }

  /* ── 참고 그림 보관(IndexedDB) ── */
  /* 이 브라우저 보관(IndexedDB samguk_api) — refs: 세계 그림(파일 이름 → blob, 일상컷 참고 그림), results: 뽑은 그림 · 기록(뒤로 가기 · 새로 고침에도 남는다, 2026-11-09 사용자 「뒤로 가기 누르면 앞화면에서 만든 이미지는 사라지는거야?」).
     오래된 것부터 KEEP 장을 넘으면 지운다 — 내려받아 올린 뒤엔 「지우기」 */
  var KEEP = 60;
  function db() {
    return new Promise(function (ok, no) {
      try { var r = indexedDB.open('samguk_api', 1); r.onupgradeneeded = function () { r.result.createObjectStore('refs'); r.result.createObjectStore('results', { keyPath: 'id' }); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; } catch (e) { no(e); }
    });
  }
  function tx(store, mode, fn) { return db().then(function (d) { return new Promise(function (ok) { var t = d.transaction(store, mode), out = fn(t.objectStore(store)); t.oncomplete = function () { ok(out && 'result' in out ? out.result : true); }; t.onerror = function () { ok(null); }; }); }).catch(function () { return null; }); }
  function putRef(name, blob) { return tx('refs', 'readwrite', function (s) { s.put(blob, name); }); }
  function getRef(name) { return tx('refs', 'readonly', function (s) { return s.get(name); }); }
  function saveResult(r) { return tx('results', 'readwrite', function (s) { s.put({ id: r.id, blob: r.blob, file: r.file, rec: r.rec, gen: r.gen, card: r.card, at: r.at }); }).then(trimResults); }
  function dropResult(id) { return tx('results', 'readwrite', function (s) { s['delete'](id); }); }
  function loadResults() { return tx('results', 'readonly', function (s) { return s.getAll(); }).then(function (all) { return (all || []).sort(function (a, b) { return a.at < b.at ? 1 : -1; }); }); }
  function trimResults() { return loadResults().then(function (all) { all.slice(KEEP).forEach(function (x) { dropResult(x.id); }); }); }
  function b64blob(b64, type) { var bin = atob(b64), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: type || 'image/png' }); }
  function blobB64(blob) { return new Promise(function (ok) { var r = new FileReader(); r.onload = function () { ok(String(r.result)); }; r.readAsDataURL(blob); }); }
  function sha256(blob) { return blob.arrayBuffer().then(function (buf) { return crypto.subtle.digest('SHA-256', buf); }).then(function (h) { return Array.prototype.map.call(new Uint8Array(h), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }).catch(function () { return ''; }); }
  function words(s) { return (String(s).match(/\S+/g) || []).length; }
  /* 기록 파일 이름 — 그림 저장소 records/<장수>/ 의 꼴(<세계>.<화풍>-ui.json · <세계>-casualN.<화풍>-ui.json, IMAGE_RULES 3절) */
  function recName(rec) { return rec.slot && /^casual/.test(rec.slot) ? rec.world + '-' + rec.slot + '.' + rec.style + '-ui.json' : rec.world + '.' + rec.style + '-ui.json'; }
  function pngName(f) { return String(f || 'image').replace(/\.webp$/, '.png'); }

  /* 채운 자유 설계 덩어리(2026-11-11) — 「FREE DESIGN:」 줄부터 그 뒤 첫 「Outfit:」 줄까지(lib/prompt-sam.js freeBlockOf 와 같다), 기록 free_design */
  function freeBlock(text) {
    var L = String(text || '').split('\n'), i = L.findIndex(function (l) { return /^FREE DESIGN: /.test(l); }); if (i < 0) return '';
    for (var j = i + 1; j < L.length; j++) if (/^Outfit: /.test(L[j])) return L.slice(i, j + 1).join('\n');
    return '';
  }
  /* 그림 모델에 보낼 글(2026-12-15 지시문 검토 4묶음) — 채운 자유 설계 덩어리에서 설계 주문 줄(머리 · 피할 최근 장면 · 사건 종류 · 기질 · 옷 갈래 …)을 뺀다(lib/casual-tree-v2.js freeSubmit). 기록 submitted_prompt */
  function submitOf(text) { var C2 = window.AtelierCasualTreeV2; return C2 && C2.freeSubmit ? C2.freeSubmit(text) : text; }
  /* 우리 옷 목록 — 옷 자유 컷이 「없는 옷」 을 짓게(tools/prompt-pack.cjs outfit-catalog.md 와 같은 꼴) */
  function catalog() {
    var t = tree || {};
    return '# Our outfit catalog — every outfit type we already use for casual cuts\n\nFor a free-outfit cut, design an outfit that is NOT on this list.\n\n' +
      (t.outfits || []).map(function (f) { return '## ' + f.key + ' — ' + f.en + '\n' + (f.items || []).map(function (i) { return '- ' + i.en; }).join('\n'); }).join('\n\n') + '\n';
  }

  /* ── 참고 그림 찾기 — 방금 뽑아 둔 것(IndexedDB) → 등록된 그림 → 직접 고르기 ── */
  function findRef() {
    ref = null; if (!job || job.kind !== 'casual') return Promise.resolve();
    return getRef(job.ref).then(function (b) {
      if (b) { ref = { blob: b, from: 'saved', name: job.ref }; return; }
      if (!job.refFile) return;
      /* 등록된 그림의 주소는 그 파일이 있는 그림 저장소(img.json 의 where — 2026-11-12 둘째 저장소 sam-atelier-img-2). 등록부를 먼저 읽어 자리를 맞춘다 */
      return IMG.load().catch(function () { /* 못 읽으면 첫 저장소 주소 */ }).then(function () { return fetch(IMG.imgURL(job.refFile)); }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b2) { ref = { blob: b2, from: 'registered', name: job.refFile }; }).catch(function () { /* 못 받으면 직접 고른다 */ });
    });
  }

  /* ── 부르기 ── */
  function call(url, body, json) {
    return fetch(url, { method: 'POST', headers: json ? { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key() } : { Authorization: 'Bearer ' + key() }, body: json ? JSON.stringify(body) : body })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { /* 글 그대로 */ } if (!r.ok) { var m = j && j.error && j.error.message || t.slice(0, 300); var e2 = new Error(m); e2.status = r.status; throw e2; } return j; }); });
  }
  /* 참고 그림은 768×1152 로 줄여 보낸다(2026-11-09 「응 768로 기본값 넣어줘」 — 입력 토큰 약 22% 덜, 얼굴 · 화풍 같음). 못 줄이면 원본 그대로 */
  var REF_W = 768;
  function shrink(blob) {
    if (!window.createImageBitmap) return Promise.resolve(blob);
    return createImageBitmap(blob).then(function (bm) {
      var c = document.createElement('canvas'); c.width = REF_W; c.height = Math.round(REF_W * 1.5);
      c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
      return new Promise(function (ok) { c.toBlob(function (b) { ok(b || blob); }, 'image/png'); });
    }).catch(function () { return blob; });
  }
  function runImage(model, quality, text) {
    text = text || job.prompt;
    if (job.kind === 'casual') return shrink(ref.blob).then(function (small) {
      var fd = new FormData();
      fd.append('model', model); fd.append('prompt', text); fd.append('size', size()); fd.append('quality', quality); fd.append('n', '1');
      fd.append('image[]', small, (ref.name || 'ref').replace(/\.(webp|png|jpe?g)$/i, '') + '-768.png');
      return call('https://api.openai.com/v1/images/edits', fd, false).then(function (j) { return { b64: j.data[0].b64_json, usage: j.usage, endpoint: 'images/edits', refSent: REF_W }; });
    });
    return call('https://api.openai.com/v1/images/generations', { model: model, prompt: text, n: 1, size: size(), quality: quality, output_format: 'png' }, true)
      .then(function (j) { return { b64: j.data[0].b64_json, usage: j.usage, endpoint: 'images/generations' }; });
  }
  /* GPT 설계는 두 단계(2026-11-09 사용자 「1,2번 … 그렇게 고쳐줘」 — Responses 그림 도구는 대화 토큰이 컸다: gpt-5 입력 4,657 · 출력 3,209(추론 1,728)).
     ① 대화 모델(기본 gpt-5-mini · 추론 minimal)이 그림 없이 지시문만 쓴다 → ② 그 글을 이미지 API(고른 그림 모델)로 그린다. 쓴 글은 보이고 기록 free_prompt 에 남는다 */
  function writeGpt(chat, effort) {
    /* 일상컷 자유 설계(2026-11-11) — 맡기는 글은 보낸 쪽(생성기)이 lib/prompt-spec.js FREE_DESIGN.ask 를 실어 보낸다(한 곳). 옛 일감은 그 전 글 */
    var ask = job.kind === 'casual'
      ? (job.ask ? job.ask + ' Our outfit catalog follows.' : 'Below is our image prompt and our outfit catalog. Reply with this exact prompt, changing only the Outfit line: replace its instruction with your own concrete outfit design — one that is NOT on the catalog — keeping that line\'s colour, denier and situation parts. Keep every other line word for word. Reply with the prompt only, nothing else.')
      : 'For this step, do not draw: reply with only the final image prompt you would send to the image model, in English, nothing else.';
    var content = [{ type: 'input_text', text: job.prompt + '\n\n' + ask }];
    if (job.ofree) content.push({ type: 'input_text', text: catalog() });
    var body = { model: chat, input: [{ role: 'user', content: content }] }, t0 = Date.now();
    if (effort) body.reasoning = { effort: effort };
    return call('https://api.openai.com/v1/responses', body, true).then(function (j) {
      var txt = (j.output || []).filter(function (o) { return o.type === 'message'; }).map(function (o) { return (o.content || []).map(function (c) { return c.text || ''; }).join(''); }).join('\n').trim();
      if (!txt) throw new Error(W('api.err.notext'));
      written = { text: txt, chat: j.model, effort: effort, usage: j.usage || null, seconds: Math.round((Date.now() - t0) / 100) / 10, id: j.id };
      var u = j.usage || {};
      say(W('api.wrote', { s: written.seconds, i: u.input_tokens || '?', o: u.output_tokens || '?', r: (u.output_tokens_details || {}).reasoning_tokens || 0 }));
      return written;
    });
  }
  function write() {
    if (busy || !job || job.mode !== 'gpt') return;
    if (!key()) { say(W('api.err.key'), true); $('key').focus(); return; }
    var chat = $('chat').value, effort = $('effort').value, t0 = Date.now();
    saveOpt(); busy = true; render();
    var tick = setInterval(function () { say(W('api.writing', { s: Math.round((Date.now() - t0) / 1000) })); }, 1000);
    writeGpt(chat, effort).catch(function (e) { say(W('api.err.call', { msg: e.message }), true); }).then(function () { clearInterval(tick); busy = false; render(); });
  }
  /* GPT 세션이 쓴 지시문(2026-11-09 「gpt 세션에서도 내 git 읽을 수 있으니까 git에 올려놓고 추론 해달라고」) — 그림 저장소 free/<장수>/<자리>.<화풍>-gptN.txt(tools/free-brief.cjs 가 주문을 올린다).
     불러오거나 붙여 넣으면 대화 모델을 부르지 않고 그 글로 그린다(대화 토큰 0) */
  var FREE = 'https://polos0117.github.io/sam-atelier-img/free/';   /* 설계 주문은 첫 그림 저장소에 그대로(2026-11-12 — 새 그림만 sam-atelier-img-2) */
  function slotOf() { return job.kind === 'casual' ? job.world + '-' + ((job.record || {}).slot || 'casual1') : job.world; }
  function gitPath(k) { return job.card + '/' + slotOf() + '.' + job.style + '-gpt' + k + '.txt'; }
  function loadGit(k) {
    var u = FREE + encodeURIComponent(job.card) + '/' + encodeURIComponent(slotOf() + '.' + job.style + '-gpt' + k + '.txt');
    say(W('api.git.loading'));
    fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) {
      t = t.trim(); if (!t) throw new Error('empty');
      written = { text: t, chat: 'gpt-session', source: 'free/' + gitPath(k) }; say(W('api.git.loaded', { path: 'free/' + gitPath(k) })); render();
    }).catch(function () { say(W('api.git.none', { path: 'free/' + gitPath(k) }), true); });
  }
  function saveOpt() { set('local', OPT, JSON.stringify({ model: $('model').value, quality: $('quality').value, chat: $('chat') ? $('chat').value : (opts().chat || CHATS[0]), effort: $('effort') ? $('effort').value : (opts().effort || EFFORTS[0]) })); }
  function run() {
    if (busy || !job) return;
    if (!key()) { say(W('api.err.key'), true); $('key').focus(); return; }
    if (job.kind === 'casual' && !ref) { say(W('api.err.ref'), true); return; }
    var model = $('model').value, quality = $('quality').value, chat = $('chat') ? $('chat').value : CHATS[0], effort = $('effort') ? $('effort').value : EFFORTS[0], t0 = Date.now();
    saveOpt(); busy = true; render();
    var tick = setInterval(function () { say(W('api.running', { s: Math.round((Date.now() - t0) / 1000) })); }, 1000);
    var go = job.mode === 'gpt' ? (written ? Promise.resolve(written) : writeGpt(chat, effort)).then(function (w) { t0 = Date.now(); var sub = submitOf(w.text); return runImage(model, quality, sub).then(function (r) { r.w = w; r.sub = sub; return r; }); }) : runImage(model, quality);
    go.then(function (r) {
      var blob = b64blob(r.b64, 'image/png');
      return sha256(blob).then(function (h) {
        var gen = { model: model, endpoint: r.endpoint, size: size(), quality: quality, usage: r.usage || null, seconds: Math.round((Date.now() - t0) / 100) / 10, png_sha256: h, date: new Date().toISOString().slice(0, 10), via: 'api.html' };
        if (r.w) { gen.chat_model = r.w.chat; if (r.w.effort) { gen.chat_effort = r.w.effort; gen.chat_usage = r.w.usage; gen.chat_seconds = r.w.seconds; gen.response_id = r.w.id; } if (r.w.source) gen.free_source = r.w.source; gen.free_prompt = r.w.text; var fb = freeBlock(r.w.text); if (fb) gen.free_design = fb; if (r.sub && r.sub !== r.w.text) gen.submitted_prompt = r.sub; }
        if (job.design) gen.design = job.design;
        if (job.kind === 'casual') { gen.ref = ref.name; if (r.refSent) gen.ref_sent = { size: [r.refSent, Math.round(r.refSent * 1.5)] }; }
        var rec = Object.assign({}, job.record || {}, { generation: gen });
        if (job.design === 'gpt_free') rec.prompt = job.prompt;   /* GPT 자유 설계 — 기록의 지시문은 설계 주문, GPT 가 실제로 쓴 글은 generation.free_prompt(IMAGE_RULES 1절) */
        var item = { id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), url: URL.createObjectURL(blob), blob: blob, file: job.file, rec: rec, gen: gen, card: job.card, at: new Date().toISOString() };
        results.unshift(item); saveResult(item);   /* 이 브라우저에 남긴다 — 뒤로 가기에도 */
        if (job.kind === 'world') putRef(job.file, blob);   /* 그 세계 일상컷의 참고 그림으로 */
        say(W('api.done', { s: gen.seconds, n: (r.usage && (r.usage.output_tokens || (r.usage.output_tokens_details || {}).image_tokens)) || '?' }));
      });
    }).catch(function (e) {
      say(/safety|rejected/i.test(e.message) ? W('api.err.safety', { msg: e.message }) : W('api.err.call', { msg: e.message }), true);
    }).then(function () { clearInterval(tick); busy = false; render(); });
  }
  function say(t, bad) { var s = $('status'); s.textContent = t || ''; s.classList.toggle('bad', !!bad); }
  function download(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }

  /* ── 그리기 ── */
  function sel(id, list, cur) { return '<select id="' + id + '">' + list.map(function (v) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('') + '</select>'; }
  function render() {
    var o = opts(), box = $('job');
    if (!job) { box.innerHTML = '<p class="note">' + esc(W('api.nojob')) + ' <a href="promptapi.html">' + esc(W('nav.promptapi')) + '</a></p>'; $('run').disabled = true; renderResults(); return; }
    var kind = W('api.kind.' + job.kind) + ' · ' + W(job.mode === 'gpt' ? (job.kind === 'casual' ? 'api.mode.ofree' : 'api.mode.free') : 'api.mode.ours');
    var model = job.model && MODELS.indexOf(job.model) >= 0 ? job.model : (o.model && MODELS.indexOf(o.model) >= 0 ? o.model : MODELS[0]);   /* 일감의 화풍 모델이 먼저(2026-11-11 — 전엔 이 기기에 저장된 모델이 이겨, 한 번 2.6 을 고르면 api25 일감 · GPT 설계도 2.6 으로 그렸다) */
    var refHtml = job.kind !== 'casual' ? '' : '<div class="api-ref"><b>' + esc(W('api.ref')) + '</b> ' + (ref ? '<img src="' + esc(URL.createObjectURL(ref.blob)) + '" alt=""><small>' + esc(W('api.ref.' + ref.from, { name: ref.name })) + '</small>' : '<small class="bad">' + esc(W('api.ref.none', { name: job.ref })) + '</small>') +
      '<label class="btn">' + esc(W('api.ref.pick')) + '<input type="file" id="ref-file" accept="image/png,image/webp,image/jpeg" hidden></label></div>';
    box.innerHTML = '<h3>' + esc(job.card + ' · ' + W('world.' + job.world)) + ' <small>' + esc(kind) + '</small></h3>' +
      '<p class="file"><span>' + esc(W('studio.file')) + '</span>' + esc(job.file) + '</p>' + refHtml +
      '<details' + (results.length ? '' : ' open') + '><summary>' + esc(W('studio.prompt')) + ' <small>' + esc(W('studio.words', { n: words(job.prompt) })) + '</small></summary><textarea readonly rows="10">' + esc(job.prompt) + '</textarea>' + (job.ofree ? '<p class="note">' + esc(W('api.ofree.catalog')) + '</p>' : '') + '</details>' +
      '<div class="api-opts"><label class="axis">' + esc(W('api.model')) + sel('model', MODELS, model) + '</label><label class="axis">' + esc(W('api.quality')) + sel('quality', QUALS, o.quality || 'medium') + '</label>' +
      (job.mode === 'gpt' ? '<label class="axis">' + esc(W('api.chat')) + sel('chat', CHATS, o.chat && CHATS.indexOf(o.chat) >= 0 ? o.chat : CHATS[0]) + '</label><label class="axis">' + esc(W('api.effort')) + sel('effort', EFFORTS, o.effort && EFFORTS.indexOf(o.effort) >= 0 ? o.effort : EFFORTS[0]) + '</label>' : '') + '</div>' +
      (job.mode === 'gpt' ? '<div class="api-sess"><b>' + esc(W('api.sess')) + '</b><p class="note">' + esc(W('api.sess.note', { path: 'free/' + gitPath('N') })) + '</p><p class="rand">' +
        (job.kind === 'casual' ? [1] : [1, 2]).map(function (k) { return '<button type="button" class="btn" data-gitload="' + k + '">' + esc(W('api.git.load', { k: k })) + '</button>'; }).join('') +
        '</p><textarea id="paste" rows="4" placeholder="' + esc(W('api.paste.ph')) + '"></textarea><p class="rand"><button type="button" class="btn" id="use-paste">' + esc(W('api.paste.use')) + '</button></p></div>' +
        '<p class="rand"><button type="button" class="btn" id="write"' + (busy ? ' disabled' : '') + '>' + esc(W(written ? 'api.rewrite' : 'api.write')) + '</button></p>' +
        (written ? '<details open><summary>' + esc(W('api.written')) + ' <small>' + esc(written.chat + ' · ' + W('studio.words', { n: words(written.text) })) + '</small></summary><textarea readonly rows="10">' + esc(written.text) + '</textarea></details>' : '<p class="note">' + esc(W('api.write.note')) + '</p>') : '');
    $('run').disabled = busy; $('run').textContent = W(busy ? 'api.run.busy' : 'api.run');
    renderResults();
  }
  function renderResults() {
    $('results').innerHTML = (results.length ? '<h3 class="api-res-h">' + esc(W('api.res.h', { n: results.length })) + '</h3>' : '') + results.map(function (r, i) {
      var u = r.gen.usage || {}, tok = u.output_tokens || (u.output_tokens_details || {}).image_tokens || '';
      return '<figure class="api-res"><img src="' + esc(r.url) + '" alt=""><figcaption><b>' + esc(pngName(r.file)) + '</b><small>' + esc(W('api.res.meta', { model: r.gen.model, s: r.gen.seconds, n: tok })) + '</small>' +
        '<small>' + esc(W('api.res.at', { card: r.card || '', at: String(r.at || '').slice(5, 16).replace('T', ' ') })) + '</small>' +
        '<span class="rand"><button type="button" class="btn pri" data-png="' + i + '">' + esc(W('api.png')) + '</button><button type="button" class="btn" data-del="' + i + '">' + esc(W('api.del')) + '</button><button type="button" class="btn" data-rec="' + i + '">' + esc(W('api.rec')) + '</button></span></figcaption></figure>';
    }).join('');
  }

  function boot() {
    var k = get('local', KEY) || get('session', KEY) || '';
    $('key').value = k; $('remember').checked = !!get('local', KEY);
    try { job = JSON.parse(get('local', JOB) || 'null'); } catch (e) { job = null; }
    fetch('data/casual-tree.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (t) { tree = t; }).catch(function () { /* 옷 목록 없이 — 옷 자유 컷만 쓴다 */ });
    findRef().then(render);
    loadResults().then(function (all) { results = all.map(function (x) { return Object.assign({}, x, { url: URL.createObjectURL(x.blob) }); }); render(); });   /* 앞서 뽑은 것 — 이 브라우저에 남은 것 */
    render();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'run') { run(); return; }
    if (b.id === 'write') { written = null; write(); return; }
    if (b.dataset.gitload) { loadGit(b.dataset.gitload); return; }
    if (b.id === 'use-paste') { var pt = ($('paste').value || '').trim(); if (!pt) { say(W('api.paste.empty'), true); return; } written = { text: pt, chat: 'gpt-session', source: 'pasted' }; say(W('api.paste.ok')); render(); return; }
    if (b.id === 'forget') { set('local', KEY, null); set('session', KEY, null); $('key').value = ''; $('remember').checked = false; say(W('api.key.forgot')); return; }
    if (b.dataset.del != null) { var rd = results[+b.dataset.del]; if (rd && confirm(W('api.del.ask', { file: pngName(rd.file) }))) { dropResult(rd.id); results.splice(+b.dataset.del, 1); render(); } return; }
    if (b.dataset.png != null) { var r = results[+b.dataset.png]; if (r) download(r.blob, pngName(r.file)); return; }
    if (b.dataset.rec != null) { var r2 = results[+b.dataset.rec]; if (r2) download(new Blob([JSON.stringify(r2.rec, null, 1)], { type: 'application/json' }), recName(r2.rec)); return; }
  });
  document.addEventListener('change', function (e) {
    var x = e.target;
    if (x.id === 'remember' || x.id === 'key') { var v = key(); set('session', KEY, v || null); set('local', KEY, $('remember').checked && v ? v : null); return; }
    if (x.id === 'ref-file' && x.files && x.files[0]) { ref = { blob: x.files[0], from: 'picked', name: x.files[0].name }; render(); return; }
  });
  window.AtelierApiRun = { state: function () { return { job: job, ref: !!ref, results: results.length, busy: busy }; } };
  boot();
})();
