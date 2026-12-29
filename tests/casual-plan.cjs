require('./cosplay-catalog.cjs');
/* 일상컷 묶음 계획기(tools/casual-plan.cjs, 2026-11-02 element 에서 옮김) — 장수 여럿 × 세계 셋 × 씨앗 둘이 묶음 규칙을 지키고, 기록이 생성기 꼴이다.
   정해 둔 세 갈래(노출 한 장 · 세계 안 한 장 · 게임 코스프레 한 장, 서로 다른 컷 — 2026-11-15, 그 앞 셋째는 상황 노출)는 tools/casual-check.py 와 같은 판정.
   이미 있는 컷(기록) 위에 모자란 번호만 짜는 것도. node tests/casual-plan.cjs */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const C = require('../tools/casual-plan.cjs');
const C2T = (() => { const vm = require('node:vm'), ctx = { window: {}, console }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '../lib/casual-tree-v2.js'), 'utf8'), ctx); return ctx.window.AtelierCasualTreeV2; })();
const D = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/sam-design.json'), 'utf8'));
const P = (() => { const vm = require('node:vm'), ctx = { window: {}, console }; vm.createContext(ctx);
  for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx);
  return ctx.window.AtelierPrompt; })();
const keys = P.cards(D), pickKeys = keys.filter((k, i) => i % Math.max(1, Math.floor(keys.length / 6)) === 0).slice(0, 6);
const TS = (() => { const vm = require('node:vm'), ctx = { window: {}, console }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '../lib/prompt-spec.js'), 'utf8'), ctx); return ctx.window.AtelierSpec; })();
const SJ = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/style.json'), 'utf8')), SR = SJ.styles[C.STYLE], KIT = (SR.versions.find(v => v.v === SR.current) || {}).casualKit, SHORT = !!(SR.versions.find(v => v.v === SR.current) || {}).casualShort, LEG = !!((SR.versions.find(v => v.v === SR.current) || {}).legacy25 || (SR.versions.find(v => v.v === SR.current) || {}).casualLegacy);   /* casualLegacy — 일상컷만 2.5 글 긴 꼴(kr_drawn_rim_dewy 2026-11-11) */   /* 기본 화풍에 일상컷 묶음이 있으면(kr_mmorpg v5~, 2026-11-08 기본) 그 글로 */
let n = 0, charSets = 0, cosSitu = 0, wcolN = 0; const cosSrc = { game: 0, anime: 0 }; const dn = { fit: 0, set: 0 }, situSeen = new Set(), famSeen = new Set(), cosSeen = new Set(); let situN = 0;
const GCJ = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/game-cosplay.json'), 'utf8')), ACJ = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/anime-cosplay.json'), 'utf8')), COSP = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree.json'), 'utf8')).cosplay;
const SIX = [1, 2, 3, 4, 5, 6], SEVEN = [1, 2, 3, 4, 5, 6, 7], EIGHT = [1, 2, 3, 4, 5, 6, 7, 8];   /* 2026-11-30 새 판 여덟 장(옛 판 일곱 장 — 카드 setN 7 로 본다) · 2026-11-11 일곱 장 — 여섯 칸 계획은 옛 묶음 꼴(자유 설계 칸 없이) */
const FD = TS.FREE_DESIGN, TREE1 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree.json'), 'utf8'));
const famEn = k => FD.familyNames[k] || TREE1.outfits.find(o => o.key === k).en, situEn = k => TS.CASUAL.situations.find(x => x.key === k).en;
/* 무늬(2026-11-29 「1~5 다 해줘」 4 — 옷 꾸밈 무늬 축): 옷 색 줄에 「with <무늬>」(색 글에 with 가 있으면 and) — 공용 모듈 patternText */
const T2X = C2T.make(JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8')), TREE1), patOf = (c, en) => { const p = C2T.patternText(T2X, c, c.color); return p ? (/ with /.test(en) ? ' and ' : ' with ') + p : ''; };
/* 옷 색 줄 — 묶음의 line(여러 색 묶음, 2026-12-07)이 있으면 그 글, 없으면 colorLine. {color} = shade 글 + 무늬 덧말 */
const colorLineOf = (CL, en, c) => (CL.line || TS.CASUAL.colorLine).replace('{color}', en + patOf(c, en)), huesOf = x => x.hues || [x.hue];
const freeSeen = new Set(), freeSitu = new Set();
const VARY_SEEN = [];
for (const key of pickKeys) {
  const card = C.cardOf(key);
  for (const w of card.worlds) for (const seed of [3]) {
    card.world = w;
    const res = C.plan(card, EIGHT, [], { seed, recent: ['a retro diner — holds a cup'] });
    assert.equal(res.cuts.length, 8, key + ' ' + w + ' 여덟 장');
    VARY_SEEN.push({ card: { ...card }, world: w, cuts: res.cuts });   /* 새 묶음 판(2026-12-19 일상컷 반복 줄이기) — 끝에서 본다 */
    assert.deepEqual(C.check(res.cuts, card, []), [], key + ' ' + w + ' 묶음 규칙');
    /* 인물 사건 꼭 한 장(2026-11-30) · 여덟째는 보통 계획 장면 컷 — 자유 설계 둘 · 장면 컷 여섯 */
    assert.equal(res.cuts.filter(c => c.event && (C.evRow(c.event) || {}).types).length, 1, key + ' ' + w + ' 인물 사건 한 장');
    assert.equal(res.cuts.filter(c => !c.ofree).length, 6, key + ' ' + w + ' 장면 컷 여섯');
    charSets++;
    const real = res.cuts.filter(c => !c.ofree), ex = real.filter(c => C.EXPOSE_TYPES.includes(C.requiredType(c))), inw = real.filter(c => C.requiredType(c) === 'nation');   /* 자유 설계 컷의 장면은 그림자 */
    assert(ex.length && inw.length && (ex.length + inw.length >= 2), key + ' ' + w + ' 정해 둔 두 갈래 — 노출 한 장 · 세계 안 한 장');
    /* 셋째 필수 — 게임 코스프레 꼭 한 장(2026-11-15, 상황 노출 자리) — 목록의 게임 · 재단, 정해 둔 장소, 얼굴 클로즈업 아님, 옷 색 · 데니어 · 상황 없음 */
    const co = res.cuts.filter(c => C.requiredType(c) === 'cosplay');
    assert.equal(co.length, 1, key + ' ' + w + ' 게임 코스프레 한 장');
    { const c = co[0], cs = c.cosplay, L = cs.source === 'anime' ? ACJ : GCJ, gm = L.games.find(g => g.key === cs.game), cut = c.item.replace(/^gcm?_/, '').split('__')[0], cu = L.cuts.find(x => x.key === cut);   /* 옷 열쇠 gc_<재단>__<의상 후보>(2026-12-07 재단 → 실제 의상 후보) — 재단은 __ 앞 */
      assert(['game', 'anime'].includes(cs.source) && gm && cs.cut === cut && cu && !cu.legacy && !c.ofree, key + ' ' + w + ' 게임 · 작품 · 재단 · 출처 — ' + JSON.stringify(cs));
      /* 의상 후보(2026-12-07) — 후보가 있는 재단은 그 재단 후보 하나를 스냅샷(cosplay.outfit)으로, 옷 열쇠 = 후보 열쇠. 후보 없는 재단(원작 그대로)은 gc_<재단> 그대로 */
      const ou = (cu.outfits || []).find(x => x.key === (cs.outfit || {}).key);
      if ((cu.outfits || []).length) assert(ou && c.item === ou.key && cs.outfit.design === ou.design && cs.outfit.en === ou.en, key + ' ' + w + ' 재단 ' + cut + ' 의 의상 후보 — ' + c.item);
      else assert(!cs.outfit && c.item === (/^gcm_/.test(c.item) ? 'gcm_' : 'gc_') + cut, key + ' ' + w + ' 후보 없는 재단 ' + cut + ' 은 옷 gc_<재단> — ' + c.item);
      const chObj = gm.many ? gm.characters.find(ch => ch.name === cs.character) : null, modest = !!(chObj && chObj.modest);
      assert.equal(!!cs.modest, modest, key + ' 수위 낮춤 표시'); assert.equal(/^gcm_/.test(c.item), modest && !!cu.modest_ok, key + ' 수위 낮춤 옷 gcm_');
      /* 2026-11-16 — 등장인물 많은 게임 1회차도 계획기가 목록의 캐릭터를 정한다(assigned — pick 빈 칸은 새 계획에 없다) */
      assert(gm.many ? cs.round === 1 && gm.characters.some(ch => ch.name === cs.character) && !cs.used && !cs.again : cs.character === gm.character, key + ' 주인공 하나 게임은 정한 캐릭터, 많은 게임 1회차는 목록의 캐릭터 ' + JSON.stringify(cs));
      assert(!c.color && !c.shade && !c.denier && c.frame !== 'face_close', key + ' 코스프레 컷엔 색(shade 도) · 데니어 없음 · 얼굴 클로즈업 아님');
      if (modest) assert(!c.situ && c.axes.skin_exposure === 'moderate', key + ' 수위 낮춤 — 상황 노출 없음 · 노출 축 moderate');   /* 성인은 상황 노출을 받는다(2026-12-01) */
      const swimOnly = (COSP.swim_only || []).includes(cut);
      assert([...(swimOnly ? [] : COSP.places), ...(COSP.swim_cuts.includes(cut) ? COSP.swim_places : [])].includes(c.place), key + ' 코스프레 장소 ' + c.place + ' (' + cut + ')');
      cosSeen.add(cs.game); cosSrc[cs.source]++;
      const p = C.record(card, w, c).prompt, ol = (p.match(/^Outfit: .*$/m) || [''])[0], cutEn = modest || !cu.en_adult ? cu.en : cu.en_adult;
      /* 의상 후보가 있으면(2026-12-07) variant 글 — 캐릭터 · 게임 · 고른 후보의 옷 글(재단 글 대신) */
      const want = cs.outfit ? L.text.variant.replace('{character}', gm.many ? cs.character : gm.character).replace('{game}', gm.en).replace('{outfit}', cs.outfit.en)
        : !gm.many ? L.text.fixed.replace('{character}', gm.character).replace('{game}', gm.en).replace('{outfit}', gm.outfit).replace('{cut}', cutEn)
        : modest ? L.text.modest.replace('{character}', cs.character).replace('{game}', gm.en).replace('{cut}', cutEn).replace('{modest}', L.modest_text)
        : L.text.assigned.replace('{character}', cs.character).replace('{game}', gm.en).replace('{cut}', cutEn);
      assert(ol.startsWith('Outfit: ' + want) && !/ — in |-denier yarn/.test(ol) && (!!c.situ === /; right now — /.test(ol)), key + ' 코스프레 Outfit 줄 — ' + ol.slice(0, 160));
      assert(new RegExp('^COSPLAY SIGNATURE: whatever the cut, keep ' + (gm.many ? cs.character : gm.character).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "'s most recognisable signature item", 'm').test(p), key + ' 상징 소품 줄(2026-12-01)');
      const words = x => P.cosplayWords(x, c, GCJ);
      assert(p.includes(words(TS.CASUAL.outputCosplay)) && p.includes(words(TS.CASUAL.wardrobeCosplay)) && !p.includes(TS.CASUAL.output) && !/^WARDROBE: change her clothes completely\. /m.test(p), key + ' 코스튬 OUTPUT · WARDROBE');
      if (cs.source === 'game' && !modest) assert(p.includes(TS.CASUAL.outputCosplay) && p.includes(TS.CASUAL.wardrobeCosplay), key + ' 게임 · 성인 — 코스튬 글 그대로');
      if (cs.source === 'anime') assert(!/video game|game character/.test(p) && /anime or manga character/.test(p), key + ' 애니 · 만화 — 게임 말 없이');
      if (modest) assert(!/daring adult|glamorous adult/.test(p) && !C2T.sceneFeatures(T2X, c).includes('allure'), key + ' 수위 낮춤 — daring · 도발 옷 특징 없이');
      assert(!/^DESIGN \(accessory hints only\)|^SIGNATURE ACCESSORY|never in the outfit's colours|faction's palette/m.test(p) && /^CHARACTER: [^\n]*(?:game|anime) cosplay/m.test(p), key + ' 전설 · 무기 장신구 · 세력 색 줄이 코스프레 컷과 부딪치지 않게');
      assert(/^FIGURE: /m.test(p), key + ' 체형 줄은 그대로'); }
    /* 상황 노출은 필수에서 빠졌다 — 일반 컷에 한 장까지(열에 셋), 노출 · 세계 안 · 코스프레 · 자유 설계 컷엔 없다 */
    const si = res.cuts.filter(c => c.situ);
    assert(si.length <= 1, key + ' ' + w + ' 상황 노출은 한 장까지');
    for (const c of si) { assert((!C.requiredType(c) || C.adultCos(c)) && !c.ofree && P.situFits(c.situ, C.outfitEn(c)), key + ' ' + w + ' 상황 컷은 일반 컷(또는 성인 코스프레 컷 — 2026-12-01) · 맞는 옷'); situSeen.add(c.situ); situN++; if (C.adultCos(c)) cosSitu++; }
    res.cuts.forEach(c => famSeen.add(c.ofam));
    /* 자유 설계 두 장(2026-11-11) — 옷 자유 한 장 + 갈래 자유 한 장, 필수 셋이 아닌 컷, 색 · 데니어 없음. 지시문은 장면 줄 대신 FREE DESIGN 덩어리 */
    { const fr = res.cuts.filter(c => c.ofree), fo = fr.filter(c => !c.ofreeFamily), ff = fr.filter(c => c.ofreeFamily);
      assert(fo.length === 1 && ff.length === 1, key + ' ' + w + ' 옷 자유 한 장 · 갈래 자유 한 장');
      const exFam = new Set(real.map(C.requiredType).filter(t => C.EXPOSE_TYPES.includes(t)));
      assert(C.EXPOSE_TYPES.includes(ff[0].ofreeFamily) && !exFam.has(ff[0].ofreeFamily) && ff[0].ofreeSitu === 'free', key + ' ' + w + ' 갈래 자유 — 노출 갈래 컷과 다른 갈래(큰 범위) · 상황은 열기(2026-11-11 「상황도 열어주자」)');
      freeSeen.add(ff[0].ofreeFamily); freeSitu.add(ff[0].ofreeSitu);
      for (const c of fr) {
        assert(!c.situ && !c.color && !c.denier, key + ' ' + w + ' 자유 설계 컷은 필수 셋과 다른 칸 · 색 · 데니어 없음');
        const p = C.record(card, w, c).prompt, L = p.split('\n');
        assert(L.includes(FD.head) && L.includes(c.ofreeFamily ? FD.outfitFamily : FD.outfit) && FD.lines.every(l => L.includes(l)), key + ' 자유 설계 덩어리');
        assert(/^Recent scenes to avoid: a retro diner — holds a cup; [^\n]+ — /m.test(p) && c.ofreeRecent.split('; ').length >= 1 + 4, key + ' 최근 장면 + 같은 묶음 다른 컷 다섯');
        assert(!/^(?:POSTURE|COMPOSITION|GAZE|EXPRESSION|PROP|RIGHT HAND|LEFT HAND|BOTH HANDS|LEGS|Lens \/ perspective|ERA|WORLD|SETTING|CROP|SCREENS|LOOK-BACK): /m.test(p) && L.filter(l => /^Place: /.test(l)).length === 1, key + ' 자유 설계 컷엔 계획 장면 줄이 없다');
        assert(/^skin_exposure: bold — /m.test(p) && /^ANATOMY: /m.test(p) && /^HANDS: /m.test(p) && /^STYLE: /m.test(p), key + ' 노출 · 인체 · 화풍 줄은 그대로');
        if (c.ofreeFamily) assert(L.includes(FD.family.split('{family}').join(famEn(c.ofreeFamily))) && L.includes(FD.situFree) && !/^Situation \(required\): right now/m.test(p), key + ' 갈래 자유 — 갈래 · 상황 줄');
        else assert(!/^Outfit family|^Situation \(required\)/m.test(p), key + ' 옷 자유 — 갈래 · 상황 줄 없음');
      } }
    assert(inw.every(c => c.era === 'nation'), '세계 안 갈래는 세계 안 시대');
    assert.equal(new Set(res.cuts.map(c => c.era)).size, 4, key + ' ' + w + ' 네 시대 다');
    { const cs = res.cuts.map(c => c.color).filter(Boolean); assert.equal(new Set(cs).size, cs.length, key + ' ' + w + ' 옷 색 갈래가 묶음 안에서 겹치지 않는다'); }
    { const sh = res.cuts.map(c => c.shade).filter(Boolean), hh = P.hairHue(D, key, w), all = TS.CASUAL.colors.flatMap(g => g.shades);   /* 구체 색(2026-11-16) — 묶음 안 겹침 없음 · 머리색 갈래 피함 */
      assert.equal(new Set(sh).size, sh.length, key + ' ' + w + ' shade 가 묶음 안에서 겹치지 않는다');
      assert.equal(sh.length, res.cuts.filter(c => c.color).length, key + ' ' + w + ' 색 묶음이 있는 컷마다 shade');
      for (const c of res.cuts.filter(c => c.shade)) { const sg = TS.CASUAL.colors.find(g => g.key === c.color); assert(sg.shades.some(x => x.key === c.shade), key + ' shade 는 그 묶음 안 열쇠'); if (hh && sg.shades.some(x => !(x.hues || [x.hue]).includes(hh))) assert(!(all.find(x => x.key === c.shade).hues || [all.find(x => x.key === c.shade).hue]).includes(hh), key + ' ' + w + ' 머리색 갈래(' + hh + ') 피함(여러 색은 hues 모두) — ' + c.shade); } }
    dn.fit += res.cuts.filter(c => !c.ofree && C.requiredType(c) !== 'cosplay' && P.denierFits(C.outfitEn(c))).length;   /* 자유 설계 · 코스프레 컷엔 데니어를 안 얹는다 — 분모에서 뺀다(2026-11-16 — 계획기가 캐릭터를 정하며 재단이 바뀌어 스타킹 재단이 분모만 늘렸다) */ dn.set += res.cuts.filter(c => c.denier).length;
    for (const c of res.cuts) {
      const rec = C.record(card, w, c);
      assert.equal(rec.file, `${key}_${w}_${C.STYLE}_f_casual${c.n}.webp`);
      assert.equal(rec.record, `records/${key}/${w}-casual${c.n}.${C.STYLE}-ui.json`);
      assert.equal(rec.ref, `${key}_${w}_${C.STYLE}_f.webp`, '참고 그림은 그 세계 그림');
      assert(rec.prompt.length > 500 && rec.treeV === 2 && rec.world === w);
      /* 일상컷 얼굴 · 화풍은 첨부 그림에 맡긴다(2026-11-03) — 화풍 문장 · 나이 줄 대신 「첨부 그림 그대로」 · FACE 줄, 표정은 얼굴 안에서만 */
      if (/^Edit the attached image: /.test(rec.prompt)) assert(rec.prompt.includes('1. KEEP — from the attached image') && /Style: [^\n]*MMORPG/.test(rec.prompt) && rec.prompt.includes('1024×1536'), '칸 꼴 일상컷(기본 kr_drawn_rim_dewy 2026-11-11) — 지킬 것 · 화풍 단락'); else
      if (SHORT) assert(rec.prompt.includes(TS.CASUAL.short.face) && rec.prompt.includes('1024×1536') && /\n\nStyle: /.test(rec.prompt) && rec.prompt.includes(TS.CASUAL.short.end) && rec.prompt.includes(TS.CASUAL.short.headwear) && !/^(?:WARDROBE|SKIN|ANGLE|OUTPUT|AGE|ANATOMY|DESIGN \(accessory hints only\)):/m.test(rec.prompt), '짧은 일상컷 — 얼굴 길이 줄 · 화풍 단락 · 빠진 칸(2026-11-08)'); else
      if (KIT) assert(rec.prompt.includes('STYLE: ' + KIT.style) && rec.prompt.includes('FACE: exactly the face of the attached image') && rec.prompt.includes('SKIN: her own skin tone') && !rec.prompt.includes('AGE: the same adult woman'), '일상컷 묶음 화풍(casualKit) — 화풍 글 · 첨부 얼굴 · 피부색 칸'); else
      if (/^Create ONE finished illustration\. Use case: identity-preserve/.test(rec.prompt)) assert(rec.prompt.includes('IDENTITY AND ART STYLE LOCK') && rec.prompt.includes('CHANGE ONLY CLOTHING') && !/overall_intensity|skin_exposure|SKIN: dewy/.test(rec.prompt), '자연판 일상컷 — 편집 · 잠금 · 바꿀 것만, 강도 · 노출 축 · 광택 줄 없음'); else
      if (LEG) assert((!(SR.versions.find(v => v.v === SR.current) || {}).casualLegacy || (/^SKIN FINISH: /m.test(rec.prompt) && /\n\nAVOID: [^\n]+$/.test(rec.prompt))) && /^STYLE: [^\n]*MMORPG/m.test(rec.prompt) && !rec.prompt.includes("STYLE: keep the attached image's rendering exactly"), '2.5 글 판(legacy25 · casualLegacy) 일상컷 — 화풍 글 그대로, 참고 고정 줄 없음'); else
      assert(rec.prompt.includes("STYLE: keep the attached image's rendering exactly") && rec.prompt.includes('FACE: exactly the face of the attached image') && !rec.prompt.includes('AGE: the same adult woman') && !/MMORPG/.test(rec.prompt), '일상컷 화풍 · 얼굴은 첨부 그림 그대로');
      assert(SHORT || LEG || /^Edit the attached image: /.test(rec.prompt) || !/EXPRESSION: /.test(rec.prompt) || /EXPRESSION: [^\n]*Show it mildly/.test(rec.prompt), '일상컷 표정은 얼굴 안에서만');
      /* 옷 색 갈래(2026-11-08) — 색이 박히지 않은 옷엔 갈래 한 줄, 박힌 옷엔 없음 */
      const CL = TS.CASUAL.colors.find(x => x.key === c.color), ol = (rec.prompt.match(/^Outfit: .*$/m) || [''])[0];
      if (c.ofree || C.requiredType(c) === 'cosplay') continue;   /* 자유 설계 컷 · 코스프레 컷 — 위에서 */
      if (P.colorFixed(C.outfitEn(c))) assert(!c.color && !c.shade && !c.wcol && !/the outfit colour reads clearly/.test(ol), key + ' 색이 박힌 옷엔 색 줄 · shade · 세계컷 색 없음');
      else if (c.wcol) {   /* 세계컷 색(2026-12-14) — 옷 색 묶음 · shade 대신 고른 세계컷 옷의 색 조합 한 줄 */
        wcolN++;
        assert(!c.color && !c.shade && rec.scene.wcol && /^World colours: /m.test(rec.prompt) && !/the outfit colour reads clearly/.test(ol), key + ' ' + w + ' 세계컷 색 컷 — 옷 색 줄 대신 World colours 줄');
      }
      else {   /* 구체 색(2026-11-16) — 계획에 그 묶음 안 shade, 지시문엔 그 shade 글 하나(「such as」 예시 나열 없이) */
        const SH = CL && (CL.shades || []).find(x => x.key === c.shade);
        assert(SH && ol.includes(colorLineOf(CL, SH.en, c)) && !/such as/.test(ol) && !ol.includes(CL.en), key + ' ' + w + ' 옷 색 줄 — shade ' + c.shade + ' — ' + ol.slice(0, 100));
        if (CL.line) assert(!ol.includes('the outfit colour reads clearly'), key + ' 여러 색 묶음은 colorLine 대신 그 묶음 line');
        assert.equal(rec.scene.shade, c.shade, key + ' 기록 장면에 shade');
      }
      /* 데니어(2026-11-08) — 닿는 옷에만, 고르면 Outfit 줄에 그 데니어, 노출 축은 그대로 */
      if (c.denier) { const DN = TS.CASUAL.deniers.find(x => x.key === c.denier); assert(DN && P.denierFits(C.outfitEn(c)) && ol.includes(DN.top + '-denier yarn') && ol.includes('fully opaque lining over the bust and the hips'), key + ' 데니어 줄 — ' + ol.slice(0, 80)); }
      else assert(!/-denier yarn/.test(ol), key + ' 데니어 안 고른 컷엔 비침 줄 없음');
      if (!P.denierFits(C.outfitEn(c))) assert(!c.denier, key + ' 데니어는 닿는 옷에만');
      /* 상황 노출 — 고른 컷만 Outfit 줄에 「right now — 그 상황」 */
      if (c.situ) { const SI = TS.CASUAL.situations.find(x => x.key === c.situ); assert(ol.includes('; right now — ' + SI.en) || (!!SI.enIn && ol.includes('; right now — ' + SI.enIn)), key + ' 상황 줄(실내면 물 튐 글 enIn — 2026-11-13) — ' + ol.slice(0, 80)); }
      else assert(!/; right now — /.test(ol), key + ' 상황 없는 컷엔 상황 줄 없음');
    }
    assert(res.cuts.filter(c => c.wcol).length <= C.WCOL_N && !res.cuts.some(c => c.wcol && !C.wcolOk(c)), key + ' ' + w + ' 세계컷 색은 묶음에 셋까지 · 맞는 컷에만');
    n++;
  }
}
assert(wcolN > 0, '세계컷 색 컷이 하나도 없다');
console.log('PASS 세계컷 색 컷 ' + wcolN + '장');
/* 짧은 일상컷 — 무기 장신구 꼴이 장마다 갈린다(머리꽂이 고정 아님), 전설은 옷 · 장신구에 드러나도 된다(2026-11-08) */
if (SHORT) { const card = C.cardOf('조조'), forms = new Set(); let legend = 0;
  for (const w of card.worlds) { card.world = w; for (const c of C.plan(card, SIX, [], { seed: 21 }).cuts) { const p = C.record(card, w, c).prompt, m = p.match(/appears only as (.+?) modelled on its shape/); assert(m, '조조 무기 장신구 줄'); forms.add(m[1]); if (/may show in the outfit's details/.test(p)) legend++; } }
  assert(forms.size >= 4, '장신구 꼴이 고르게 — ' + [...forms].join(' · ')); assert.equal(legend, 18, '전설은 옷 · 장신구에'); }
/* 목욕 차림은 덜 — 계획 12.7% → 8% 아래, 다른 세계가 쓴 목욕 차림이면 잡는다(2026-11-09 「수건 감는 옷 많이 나오던데」) */
{ let b = 0, t = 0; for (const k of ['조조', '유비', '관우', '손권', '장료', '손상향', '제갈량', '주유']) for (const w of ['samguk', 'fantasy', 'mecha']) { const cd = C.cardOf(k); cd.world = w; for (const s2 of [1, 2]) for (const x of C.plan(cd, SIX, [], { seed: s2 }).cuts) { t++; if (x.ofam === 'bath') b++; } }
  assert(b / t < 0.08, '목욕 차림 비율 ' + b + '/' + t);
  const cd = C.cardOf('조조'); cd.world = 'fantasy'; const one = C.plan(cd, SIX, [], { seed: 3 }).cuts[0];
  assert(C.check([{ ...one, ofam: 'bath', item: 'towel_wrap' }], cd, [], [{ ofam: 'bath', item: 'spa_robe', place: '__x' }]).some(e => /목욕 차림/.test(e)), '세계 셋 통틀어 목욕 차림 한 장'); }
/* 상황은 일반 컷에 가끔(열에 셋) · 새 계열 모험가 · 신화 드레이프도 뽑힌다(2026-11-09) · 게임 코스프레는 여러 게임에 고루(2026-11-15) */
assert(situN >= n * 0.8 && situN <= n, '상황 노출 — 일반 컷에 늘 한 장(맞는 옷이 없으면 빠짐, 2026-11-16) ' + situN + '/' + n + ' · ' + [...situSeen].join(' · '));
assert(famSeen.has('adventure') && famSeen.has('drape'), '새 계열 — ' + [...famSeen].join(' · '));
assert(cosSeen.size >= 4, '코스프레 게임이 여럿 — ' + [...cosSeen].join(' · '));   /* 2026-11-15 무게 고르기 · 2026-12-14 캐릭터 위주(캐릭터 많은 게임이 자주) — 예전엔 고루 여덟 이상 */
/* 캐릭터 위주(2026-12-14 사용자 「케릭터 위주로 변경해줘」) — 빈 기록에서 게임이 나오는 비율 = 그 게임 캐릭터 무게(여자 2 · 남자 1) 합의 비율 */
{ let x = 123; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280, cnt = {}, N = 20000; for (let i = 0; i < N; i++) { const k = C.pickCosplay([], rnd).game; cnt[k] = (cnt[k] || 0) + 1; }
  const G = C.GC.games, wOf = g => g.many ? g.characters.reduce((s, c) => s + (c.female ? 2 : 1), 0) : (g.female ? 2 : 1), W = G.reduce((s, g) => s + wOf(g), 0);
  for (const k of ['league_of_legends', 'street_fighter_2', 'tomb_raider']) { const want = wOf(G.find(g => g.key === k)) / W, got = (cnt[k] || 0) / N; assert(Math.abs(got - want) < Math.max(0.01, want * 0.25), `캐릭터 위주 ${k} ${(got * 100).toFixed(2)}% · 기대 ${(want * 100).toFixed(2)}%`); }
  assert(G.every(g => g.many || typeof g.female === 'boolean'), '주인공 하나 게임에 female'); }
{ const cd = C.cardOf('조조'); cd.world = 'samguk'; cd.setN = C.CASUAL_N_OLD;   /* 여섯 장 — 옛 판 일곱 장 꼴에서 셋째(코스프레)를 보는 크기(2026-11-30 새 판은 일곱 장부터) */
  const cuts = C.plan(cd, SIX, [], { seed: 4 }).cuts.map(c => { const x = { ...c }; delete x.situ; return x; });
  const cc = cuts.find(c => C.requiredType(c) === 'cosplay'), plain = TREE1.outfits.find(o => o.key === 'everyday').items.find(i => !i.low && P.situsFor(i.en).includes('strap'));
  assert(C.check(cuts.filter(c => c !== cc), cd, []).length >= 0 && C.check(cuts.map(c => c === cc ? { ...c, ofam: 'everyday', item: plain.key, cosplay: undefined } : c), cd, []).some(e => /게임 코스프레 컷이 없다/.test(e)), '게임 코스프레 컷이 없으면 잡는다');
  /* 옛 묶음(상황 필수 시절) — 셋째가 상황 노출 컷이면 코스프레 없이 그대로 맞다 */
  assert.deepEqual(C.check(cuts.map(c => c === cc ? { ...c, ofam: 'everyday', item: plain.key, cosplay: undefined, situ: 'strap' } : c), cd, []).filter(e => /코스프레|상황/.test(e)), [], '옛 묶음(상황 필수 시절)은 그대로 맞다');
  assert(C.check(cuts.map(c => c === cc ? { ...c, color: 'vivid', situ: 'strap' } : c), cd, []).some(e => /색 · 데니어 · 상황/.test(e)), '코스프레 컷의 색 · 상황을 잡는다');
  assert(C.check(cuts.map(c => c === cc ? { ...c, cosplay: { ...c.cosplay, game: 'tetris' } } : c), cd, []).some(e => /목록의 게임이 없다/.test(e)), '목록에 없는 게임을 잡는다');
  const sc = cuts.find(c => !C.requiredType(c) && P.situsFor(C.outfitEn(c)).length); if (sc) assert(C.check(cuts.map(c => c === sc ? { ...c, ofam: 'swimwear', item: 'classic_bikini', situ: 'wet' } : c), cd, []).some(e => /안 맞는다/.test(e)), '맞지 않는 옷의 상황을 잡는다');
  assert.deepEqual(C.check(cuts.slice(0, 5).filter(c => c !== cc), cd, []).filter(e => /상황|코스프레/.test(e)), [], '옛 다섯 장 묶음은 셋째 없이 맞다'); }
/* 갈래 자유 — 세 갈래 · 상황 넷이 고루 쓰인다. 옛 여섯 장 묶음은 갈래 자유 없이 맞고, 여섯 장을 다 그린 세계는 일곱째(갈래 자유) 하나만 짜인다(2026-11-11) */
assert(freeSeen.size === 3 && freeSitu.size === 1, '갈래 자유 갈래 ' + [...freeSeen].join(' · ') + ' / 상황 ' + [...freeSitu].join(' · '));
{ const cd = C.cardOf('손권'); cd.world = 'fantasy'; cd.setN = C.CASUAL_N_OLD;   /* 옛 판 일곱 장 꼴(2026-11-30 — 새 판은 여덟 장) */
  const six = C.plan(cd, SIX, [], { seed: 6 }).cuts;
  assert(!six.some(c => c.ofree) && !C.check(six, cd, []).length, '여섯 칸 계획 — 옛 꼴(자유 설계 칸 없이) 그대로 통과');
  const old6 = six.map(c => ({ ...c, old: true })), sev = C.plan(cd, [7], old6, { seed: 8, recent: ['x — y'] });
  assert(sev.cuts.length === 1 && sev.cuts[0].n === 7 && sev.cuts[0].ofree && sev.cuts[0].ofreeFamily && !C.check(sev.cuts, cd, old6).length, '여섯 장 위 일곱째 — 갈래 자유 하나');
  const exs = new Set(old6.map(C.requiredType).filter(t => C.EXPOSE_TYPES.includes(t))), ss = old6.find(c => c.situ);
  assert(!exs.has(sev.cuts[0].ofreeFamily) && sev.cuts[0].ofreeSitu === 'free' && sev.cuts[0].ofreeRecent.split('; ').length >= 6, '일곱째 — 옛 묶음과 다른 갈래 · 상황, 피할 장면에 옛 여섯 장');
  const seven = [...old6, ...sev.cuts].map(c => ({ ...c, old: false })), fc = seven.find(c => c.ofreeFamily);
  assert(C.check(seven.map(c => c === fc ? { ...c, ofreeFamily: [...exs][0] } : c), cd, []).some(e => /노출 갈래 컷과 같다/.test(e)), '갈래 자유가 노출 갈래 컷과 같으면 잡는다');
  if (ss) assert(C.check(seven.map(c => c === fc ? { ...c, ofreeSitu: ss.situ } : c), cd, []).some(e => /상황 노출 컷과 같다/.test(e)), '표 상황(손으로 고른 · 옛 기록)이 상황 노출 컷과 같으면 잡는다');
  { const other = C.SITUS.find(k => !ss || k !== ss.situ); assert(!C.check(seven.map(c => c === fc ? { ...c, ofreeSitu: other } : c), cd, []).length, '표 상황(다른 것)도 통과'); }
  assert(C.check(seven.map(c => c === fc ? { ...c, ofreeSitu: 'rain' } : c), cd, []).some(e => /상황 표에도 없다/.test(e)), '없는 상황 열쇠를 잡는다');
  { const p7 = C.record(cd, 'fantasy', { ...fc, ofreeSitu: 'wind' }).prompt; assert(p7.includes(FD.situ.replace('{situ}', situEn('wind'))) && !p7.includes(FD.situFree), '표 상황이면 표 글 그대로'); }
  assert(C.check(seven.map(c => { const x = { ...c }; if (x === fc || x.ofreeFamily) { delete x.ofree; delete x.ofreeFamily; delete x.ofreeSitu; } return x; }), cd, []).some(e => /갈래 자유 컷이 없다/.test(e)), '일곱 장에 갈래 자유가 없으면 잡는다');
  /* 최근 장면 — 기록의 채운 덩어리에서 장소 · 하는 일 */
  assert.equal(C.blockScene('x\nFREE DESIGN: …\nRecent scenes to avoid: a.\nPlace: a night ferry deck, wind\nActivity: feeding gulls\nPose: …'), 'a night ferry deck — feeding gulls', '채운 덩어리의 장면'); }
/* 데니어는 랜덤 — 닿는 옷 컷의 대략 열에 여섯(넓게: 3할 ~ 9할). 분모는 데니어를 얹을 수 있는 컷만(2026-11-16 — 그래서 표본 하한 20 → 10) */
assert(dn.fit >= 10 && dn.set / dn.fit > 0.3 && dn.set / dn.fit < 0.9, '데니어 비율 ' + dn.set + '/' + dn.fit);
/* 이미 있는 두 장 위에 세 장 — 겹침은 있는 것까지 센다 */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-plan-'));
try {
  const card = C.cardOf('관우'); card.world = 'mecha';
  const first = C.plan(card, [1, 2], [], { seed: 5 });
  for (const c of first.cuts) fs.writeFileSync(path.join(tmp, `mecha-casual${c.n}.${C.STYLE}-ui.json`), JSON.stringify(C.record(card, 'mecha', c)));
  const old = C.oldCuts(tmp, card, 'mecha');
  assert.equal(old.length, 2);
  const more = C.plan(card, [3, 4, 5], old, { seed: 9 });
  assert.deepEqual(C.check(more.cuts, card, old), []);
  const places = [...old, ...more.cuts].map(c => c.place);
  assert.equal(new Set(places).size, 5, '장소가 있는 컷과도 다르다');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
/* 카드 사이 안 쓴 트리 먼저(2026-11-01 — pkm 의 덜 쓴 · 안 쓴 길 먼저) — 장소 · 옷 · 자세 추천 · 표정을 다른 카드에서 많이 쓴 것으로 채운 횟수를 주면,
   안 쓴 값이 훨씬 자주 나온다. 같은 입력 · 씨앗이면 같은 답 */
{
  const T2 = C2T.make(JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8')), JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree.json'), 'utf8')));
  const tr2 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8'));
  const places = Object.keys(tr2.places).filter(k => k !== 'note'), presets = tr2.presets.map(x => x.key), exprs = Object.keys(tr2.expressions || {});
  const fresh = new Set(places.filter((k, i) => i % 3 === 0)), freshP = new Set(presets.filter((k, i) => i % 3 === 0)), freshE = new Set(exprs.filter((k, i) => i % 3 === 0));
  const heavy = (all, keep) => Object.fromEntries(all.filter(k => !keep.has(k)).map(k => [k, 12]));
  const usage = { prop: {}, place: heavy(places, fresh), item: {}, preset: heavy(presets, freshP), posture: {}, expr: heavy(exprs, freshE) };
  const share = (u, f, set) => { let hit = 0, all = 0; for (const key of pickKeys) { const card = C.cardOf(key); card.world = card.worlds[0]; for (const seed of [3]) for (const c of C.plan(card, [1, 2, 3, 4, 5], [], { seed, usage: u }).cuts) { if (!c[f]) continue; all++; if (set.has(c[f])) hit++; } } return hit / all; };
  for (const [f, set, name] of [['place', fresh, '장소'], ['preset', freshP, '자세 추천']]) {   /* 표정은 고르게 뽑는다(2026-11-03) */
    const base = share({}, f, set), lean = share(usage, f, set);
    assert(lean > 0.6 && lean > base * 1.5, name + ' — 안 쓴 값 비율 ' + lean.toFixed(2) + ' (횟수 없이 ' + base.toFixed(2) + ')');
  }
  const card = C.cardOf('관우'); card.world = 'fantasy';
  assert.deepEqual(C.plan(card, [1, 2, 3], [], { seed: 7, usage }).cuts, C.plan(card, [1, 2, 3], [], { seed: 7, usage }).cuts, '같은 입력 · 씨앗이면 같은 답');
  assert.deepEqual(C.plan(card, [1, 2, 3], [], { seed: 7, usage: { cup: 3 } }).cuts.length, 3, '옛 꼴(소품 → 횟수)도 받는다');
  const img = path.join(__dirname, '../../sam-atelier-img/records');
  if (fs.existsSync(img)) { const u = C.sceneUsage(img, '관우'); assert(Object.keys(u.place).length > 3 && Object.keys(u.preset).length > 3 && Object.keys(u.expr).length > 0, '그림 저장소 기록에서 센다'); }
  /* 그림 저장소 둘(2026-11-12) — 한 장수의 기록이 두 저장소에 나뉘어도 옛 컷 · 쓴 횟수 · 최근 장면을 둘 다에서 읽는다 */
  { const a = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-a-')), b = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-b-'));
    try {
      const c2 = C.cardOf('조운'); c2.world = 'samguk'; const cuts = C.plan(c2, [1, 2], [], { seed: 4 }).cuts;
      for (const [dir, c] of [[a, cuts[0]], [b, cuts[1]]]) { fs.mkdirSync(path.join(dir, '조운'), { recursive: true }); fs.writeFileSync(path.join(dir, '조운', `samguk-casual${c.n}.${C.STYLE}-ui.json`), JSON.stringify(C.record(c2, 'samguk', c))); }
      assert.deepEqual(C.oldCuts([path.join(a, '조운'), path.join(b, '조운'), path.join(a, '없음')], c2, 'samguk').map(c => c.n).sort(), [1, 2], '옛 컷 — 두 저장소');
      const u1 = C.sceneUsage(a, ''), u2 = C.sceneUsage([a, b], '');
      assert.equal(Object.values(u2.place).reduce((x, y) => x + y, 0), Object.values(u1.place).reduce((x, y) => x + y, 0) + 1, '쓴 횟수 — 두 저장소');
    } finally { fs.rmSync(a, { recursive: true, force: true }); fs.rmSync(b, { recursive: true, force: true }); }
  }
}
/* 세계 셋을 한 번에 · 새 묶음(2026-11-02, 사용자 「무협·판타지·메카가 다 같은 구도의 장면」 · 「대체하는건 아니고, 추가로」) —
   옛 다섯 장은 그대로 두고 그 뒤 번호로 새 다섯 장씩, 세 세계 · 옛 묶음 어느 것과도 같은 장면(장소 · 자세 추천)을 쓰지 않는다 */
{
  const { execFileSync } = require('node:child_process');
  const rec = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-rec-')), out = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-out-'));
  try {
    const card = C.cardOf('관우');
    for (const w of card.worlds) { card.world = w; for (const c of C.plan(card, [1, 2, 3, 4, 5], [], { seed: 3 }).cuts) fs.writeFileSync(path.join(rec, `${w}-casual${c.n}.${C.STYLE}-ui.json`), JSON.stringify(C.record(card, w, c))); }
    execFileSync(process.execPath, [path.join(__dirname, '../tools/casual-plan.cjs'), '관우', '--world', 'all', '--fresh', '--seed', '5', '--records', rec, '--usage', 'none', '--cosplay-usage', 'none', '--shade-usage', 'none', '--out', out], { stdio: 'pipe' });
    const fresh = card.worlds.map(w => ({ w, p: JSON.parse(fs.readFileSync(path.join(out, 'plan-' + w, 'plan.json'), 'utf8')) }));
    const old = card.worlds.flatMap(w => C.oldCuts(rec, { ...card, world: w }, w));
    for (const { w, p } of fresh) {
      card.world = w;
      assert.equal(p.cuts.length, 8); assert.equal(p.size, 8, w + ' — 계획 파일에 묶음 크기'); assert(p.cuts.every(c => c.n > 5), w + ' — 새 번호는 옛 묶음 뒤');
      const others = [...old, ...fresh.filter(x => x.w !== w).flatMap(x => x.p.cuts)];
      assert.deepEqual(C.check(p.cuts, card, [], others), [], w + ' — 다른 세계 · 옛 묶음과 같은 장면 없음');
    }
    /* 겹침 판정 — 세계 안 장소는 옷 계열 · 자세 추천까지 같을 때만, 다른 장소는 같은 곳이면 */
    card.world = 'fantasy';
    const one = fresh[0].p.cuts[0];
    assert(C.check([one], card, [], [{ ...one }]).length > 0, '같은 장면을 잡는다');
    /* 같은 옷 — 장소 · 구도가 달라도 세계끼리 같은 옷이면 잡는다(2026-11-08 「응 막아줘」) */
    assert(one.item && C.check([one], card, [], [{ ofam: one.ofam, item: one.item, place: '__x', preset: '__y' }]).some(e => /입은 옷/.test(e)), '다른 세계와 같은 옷을 잡는다');
    /* 자유 설계 칸(ofree)은 옷을 맡은 쪽이 지어 계획의 옷이 안 그려진다 — 겹침에서 뺀다(계획기 check 의 outfitKey 와 같게, 2026-11-13 표본이 바뀌며 드러남) */
    /* 게임 코스프레 칸도 뺀다 — 옷은 「캐릭터 + 재단」 이라 재단(gc_<재단>)만 같아도 다른 옷이다(계획기 check 의 outfitKey 가 코스프레 계열을 빼는 것과 같게).
       2026-11-17 코스프레 목록이 게임 스물넷 · 캐릭터 이백쯤으로 늘며 표본이 바뀌어 두 세계가 다른 캐릭터의 코르셋 재단을 골랐다 */
    for (const { w, p } of fresh) { const keep = c => !c.ofree && c.ofam !== 'game_cosplay', mineItems = new Set(p.cuts.filter(keep).map(c => c.ofam + '/' + c.item)); fresh.filter(x => x.w !== w).forEach(x => x.p.cuts.filter(keep).forEach(c => assert(!c.item || !mineItems.has(c.ofam + '/' + c.item), w + ' · ' + x.w + ' 같은 옷 ' + c.item))); }
  } finally { fs.rmSync(rec, { recursive: true, force: true }); fs.rmSync(out, { recursive: true, force: true }); }
}
/* 무기는 일상컷에서 들지 않고 장신구로(2026-11-02 사용자 「무기를 일상컷에선 들고 있는것보단 악세사리류로 대체」) —
   무기 장수는 「그 장수의 물건을 든 컷」 이 없고 지시문마다 SIGNATURE ACCESSORY 줄, 부채 · 두루마리 같은 물건은 그대로 손에 든다 */
{
  for (const [key, weapon] of [['조운', true], ['관우', true], ['유비', true], ['제갈량', false]]) {
    const card = C.cardOf(key); card.world = card.worlds[0];
    assert.equal(P.isWeapon(P.holdOf(card.c)), weapon, key + ' — 무기인가');
    assert.equal(card.g.signature.length, weapon ? 0 : 1, key + ' — 일상컷에서 손에 드는 물건');
    const cuts = C.plan(card, SIX, [], { seed: 7 }).cuts;
    for (const c of cuts) {
      const p = C.record(card, card.world, c).prompt;
      if (p.includes('OFF-DUTY GEAR CARE')) continue;   /* 손질 컷은 무기 없음의 한 가지 예외(note_gear_care) — 2026-11-26 무협 장면을 넣으며 표본이 바뀌어 seed 7 에 들었다 */
      if (C.requiredType(c) === 'cosplay') { assert(!p.includes('SIGNATURE ACCESSORY') && !/\nAccessory: off duty/.test(p), key + ' — 코스프레 컷엔 무기 장신구 줄 없이(코스튬이 캐릭터를 드러낸다, 2026-11-15)'); continue; }
      assert.equal(p.includes('SIGNATURE ACCESSORY') || /\nAccessory: off duty she carries no weapon/.test(p), weapon, key + ' — 장신구 줄');   /* 짧은 판은 Accessory: 줄(2026-11-08) */
      if (weapon) assert(!p.includes('SIGNATURE ITEM SHAPE') && !p.includes(P.holdOf(card.c) + ' in'), key + ' — 무기를 들지 않는다');
    }
    if (!weapon) assert(cuts.some(c => /sig_/.test(c.use || '')), key + ' — 무기 아닌 물건은 한두 장 든다');
  }
}
/* 시대 몫 — 새 여섯 장은 지금 현실 둘 · 무대·환상 둘 · 세계 안 · 역사의 자리 하나씩(2026-11-02 「지금 현실 비중을 높여줘」 · 2026-11-09 여섯째는 무대·환상),
   세계 안 갈래 장소는 열두 곳(방 · 목욕탕 · 지붕 · 여관 · 서재 · 부엌 · 군영 + 정원 · 다리 · 사당 · 숲길 · 나루) */
{
  const tr = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree.json'), 'utf8'));
  assert.deepEqual(tr.required.world.places, ['nation_room', 'nation_bath', 'nation_roof', 'nation_inn', 'nation_study', 'nation_kitchen', 'nation_camp', 'nation_garden', 'nation_bridge', 'nation_temple', 'nation_forest', 'nation_harbor']);   /* 2026-11-03 「다 넣어줘」 — 열둘 */
  for (const key of pickKeys.slice(0, 6)) {
    const card = C.cardOf(key); card.world = card.worlds[0];
    const eras = C.plan(card, SIX, [], { seed: 21 }).cuts.reduce((m, c) => (m[c.era] = (m[c.era] || 0) + 1, m), {});
    assert.deepEqual(Object.fromEntries(Object.entries(eras).sort()), { fantasy: 2, heritage: 1, nation: 1, now: 2 }, key + ' — 시대 몫 ' + JSON.stringify(eras));
  }
}
/* 표정 — 일상컷에 어색한 것(웃는 입에 무표정한 눈 · 지루함 · 졸림 · 지침 · 짜증 · 시큰둥 · 질끈 감은 웃음)은 계획기가 고르지 않고,
   문구는 단서 두셋(2026-11-03 사용자 「표정 관련 문구가 과하게」) */
{
  const ok = ['calm', 'soft_smile', 'gentle', 'amused', 'pensive', 'wistful', 'nostalgic', 'confident', 'proud', 'focused', 'half_smile', 'candid', 'relieved', 'wink', 'sensual', 'serious', 'curious', 'lip_bite', 'heavy_lidded', 'knowing_smirk', 'pout', 'pout_kiss'], seen = new Set(), allure = ['lip_bite', 'heavy_lidded', 'knowing_smirk'], T2a = C2T.make(JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8')), JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree.json'), 'utf8')));   /* 2026-11-27 입술 깨물기 · 나른한 눈 · 비웃는 미소 — 도발적인 옷(allure)에서만 */   /* 2026-11-03 「일상컷쪽이 더 그래」 — 은은한 열셋만 */
  for (const key of pickKeys) { const card = C.cardOf(key); for (const w of card.worlds) { card.world = w; for (const seed of [3]) for (const c of C.plan(card, SIX, [], { seed }).cuts) if (c.expr) { seen.add(c.expr); if (allure.includes(c.expr)) assert(C2T.sceneFeatures(T2a, c).includes('allure'), c.expr + ' 가 도발적이지 않은 옷(' + c.ofam + ')에'); } } }
  for (const k of seen) assert(ok.includes(k), '은은한 표정이 아닌 ' + k);
  assert(seen.size >= 10, '표정 ' + seen.size + ' 가지');
  const tr2 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8'));
  for (const [k, v] of Object.entries(tr2.expressions)) assert(v.split(',').length <= 3 && !/jaw|clench|unsmiling|squeez|slack/.test(v), '표정 문구 ' + k + ': ' + v);
}
/* 게임 코스프레 고르기(2026-11-15 · 2026-11-16) — 쓴 것은 이 공방 그림 저장소에서(그린 기록 + 계획의 예약 — 2026-11-16 「공방별로 따로」, 전엔 세 공방 합쳐), 게임은 남은 인원의 제곱근 무게로, 주인공 하나 게임은 안 입은 재단, 다 찬 게임은 빠진다,
   등장인물 많은 게임은 1회차(계획기가 목록의 캐릭터를 정한다 — assigned, 여자 무게 2) → 2회차(again). 옛 pick 칸 지시문은 그대로.
   함수 · 칸 이름은 원소 · pkm 과 같다 — cosplayUsage(쓴 줄 목록) · pickCosplay · cosplayAgain, scene.cosplay · generation.cosplay */
{
  const CO = require('../lib/cosplay-outfits.js');
  /* 재단은 활성 재단만(2026-12-07 — 옛 수영복 재단 bikini · one_piece · micro_bikini 는 기록용 legacy, 새 선택은 swim. 옛 기록의 그 재단은 swim 으로 센다) */
  const cuts = CO.active(GCJ).map(c => c.key), names = g => g.many ? g.characters.map(ch => ch.name) : [g.character];
  const busy = except => { const U = []; for (const g of GCJ.games) if (!except.includes(g.key)) for (const nm of names(g)) for (const cut of cuts) U.push({ game: g.key, character: nm, cut }); return U; };   /* 다른 게임을 다 채운다(목록 캐릭터 × 재단) */
  const r0 = (() => { let x = 0; return () => { x = (x + 0.37) % 1; return x; }; })();
  const lcg = s0 => { let x = s0; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
  assert(GCJ.games.filter(g => g.many).every(g => g.characters.length === g.roster && g.characters.every(ch => ch.name && typeof ch.female === 'boolean')), '목록 — 등장인물 많은 게임마다 characters(name · female), roster = 그 수');
  /* 주인공 하나 — 마리오가 스무 벌 입었으면 남은 한 벌, 스물하나 다 입으면 마리오는 빠진다(활성 재단 스물하나 — 2026-12-07, 전엔 스물넷) */
  /* 고른 칸엔 그 재단의 의상 후보 하나(cosplay.outfit) — 옷 열쇠 = 후보 열쇠(cosItem), 후보 없는 재단(원작 그대로)은 gc_<재단> */
  const outfitOk = p => { const cu = GCJ.cuts.find(c => c.key === p.cut), os = cu.outfits || []; return os.length ? !!p.outfit && os.some(o => o.key === p.outfit.key && o.design === p.outfit.design) && C.cosItem(p) === p.outfit.key && CO.valid(GCJ, p) : !p.outfit && C.cosItem(p) === 'gc_' + p.cut; };
  /* 정해 둔 칸 지시문 — 후보가 있으면 variant(캐릭터 · 게임 · 후보 옷 글), 없으면 재단 글({cut}) */
  const cosWant = (p, gameEn, tpl, cutEn) => p.outfit ? GCJ.text.variant.replace('{character}', p.character).replace('{game}', gameEn).replace('{outfit}', p.outfit.en) : tpl.replace('{character}', p.character).replace('{game}', gameEn).replace('{cut}', cutEn(p.cut));
  const LAST = cuts.length - 1;
  { const U = busy(['super_mario_bros']); for (const k of cuts.slice(0, LAST)) U.push({ game: 'super_mario_bros', character: 'Mario', cut: k });
    const p1 = C.pickCosplay(U, r0); assert.deepEqual([p1.game, p1.character, p1.cut, p1.round, p1.source], ['super_mario_bros', 'Mario', cuts[LAST], 1, 'game'], '주인공 하나 — 안 입은 재단 ' + JSON.stringify(p1));
    assert(outfitOk(p1), '주인공 하나 — 그 재단의 의상 후보 ' + JSON.stringify(p1.outfit));
    assert.equal(C.pickCosplay([...U, { game: 'super_mario_bros', character: 'Mario', cut: 'bikini' }], Math.random), null, '옛 기록의 수영복 재단(bikini)은 swim 으로 센다 — 마리오가 다 입었다');
    /* 칸에 드는 옷만(outfitOk — 다시 짜기, 2026-12-07): 후보는 그 안에서, 하나도 안 맞으면 원작 그대로(후보 없음), 그것도 못 받으면 null */
    { const only = 'gc_swim__halter_bikini', ps = C.pickCosplay([], lcg(5), k => k === 'swim', 'game', o => o.key === only);
      assert(ps.cut === 'swim' && ps.outfit.key === only && C.cosItem(ps) === only, '칸에 드는 후보만 ' + JSON.stringify(ps.outfit));
      const pf = C.pickCosplay([], lcg(5), k => k === 'swim' || k === 'faithful', 'game', () => false);
      assert(pf.cut === 'faithful' && !pf.outfit && C.cosItem(pf) === 'gc_faithful', '맞는 후보가 없으면 원작 그대로 ' + JSON.stringify(pf));
      assert.equal(C.pickCosplay([], lcg(5), k => k === 'swim', 'game', () => false), null, '원작 그대로도 못 받으면 null'); }
    U.push({ game: 'super_mario_bros', character: ' mario', cut: cuts[LAST] });   /* 이름은 큰 · 작은 글자 · 빈칸을 가리지 않는다 */
    assert.equal(C.pickCosplay(U, Math.random), null, '다 찬 게임은 빠진다(다른 게임도 다 차 있어 고를 게 없다)'); }
  /* 주인공 하나 게임은 기록 이름이 달라도 그 주인공 — 「Geralt」 로 입은 재단은 「Geralt of Rivia」 가 다시 안 입는다(2026-11-16) */
  { const U = busy(['witcher_3']); for (const k of cuts.slice(0, LAST)) U.push({ game: 'witcher_3', character: k === cuts[0] ? 'Geralt' : 'Geralt of Rivia', cut: k });
    const T = C.cosplayTally(U).games.witcher_3; assert(Object.keys(T.chars).length === 1 && T.chars['geralt of rivia'].cuts[cuts[0]] === 1, '주인공 이름 하나로 ' + JSON.stringify(T.chars));
    assert.equal(C.pickCosplay(U, r0).cut, cuts[LAST], '「Geralt」 로 입은 재단도 빠진다'); }
  /* 캐릭터 위주(2026-12-14) — 남은 캐릭터 한 명 한 명이 같은 몫(여자 2 · 남자 1): 오버워치(남은 캐릭터 여럿)가 툼레이더(라라 하나)보다 훨씬 자주, 툼레이더도 나온다 */
  { const U = busy(['tomb_raider', 'overwatch']); U.push({ game: 'overwatch', character: 'Tracer', cut: 'bikini' });
    let ow = 0, tr = 0; for (let i = 0; i < 600; i++) { const g = C.pickCosplay(U, Math.random).game; if (g === 'overwatch') ow++; else if (g === 'tomb_raider') tr++; }
    assert(ow > 3 * tr && tr > 0 && ow + tr === 600, '캐릭터 위주 오버워치 ' + ow + ' · 툼레이더 ' + tr); }
  /* 1회차 — 계획기가 목록에서 아직 안 쓴 캐릭터를 정한다(assigned), 재단은 그 게임에서 덜 쓴 것. 빈 기록에서 오버워치 스무 번 — 캐릭터가 겹치지 않는다 */
  { const U = [], seen = []; const rnd = lcg(7);
    while (seen.length < 20) { const p = C.pickCosplay(U, rnd); U.push({ game: p.game, character: p.character, cut: p.cut }); if (p.game === 'overwatch') { assert(p.round === 1 && p.character && !p.used, '오버워치 1회차 assigned ' + JSON.stringify(p)); seen.push(p.character); } }
    assert.equal(new Set(seen).size, 20, '빈 기록에서 오버워치 스무 번 — 겹침 없음 ' + seen.join(', '));
    assert(seen.every(nm => GCJ.games.find(g => g.key === 'overwatch').characters.some(ch => ch.name === nm)), '목록 안의 캐릭터'); }
  /* 여자 무게 — 오버워치만 열린 채 4000 번: 여자 비율이 목록 비율(21/38)보다 높다(무게 2 · 1 이면 약 0.71) */
  { const ow = GCJ.games.find(g => g.key === 'overwatch'), fem = new Set(ow.characters.filter(ch => ch.female).map(ch => ch.name)), U = busy(['overwatch']), rnd = lcg(11);
    let f = 0; for (let i = 0; i < 4000; i++) { const p = C.pickCosplay(U, rnd); assert.equal(p.game, 'overwatch'); if (fem.has(p.character)) f++; }
    assert(f / 4000 > fem.size / ow.characters.length + 0.08 && f / 4000 < 0.8, '여자 무게 ' + f + '/4000 · 목록 ' + fem.size + '/' + ow.characters.length);
    assert.deepEqual({ ...C.CHAR_WEIGHT }, { female: 2, male: 1 }, '여자 2 · 남자 1'); }
  /* 쓴 · 예약 캐릭터는 빠진다 · 목록을 다 쓰면 2회차 · 다 차면 빠짐 */
  { const sf = GCJ.games.find(g => g.key === 'street_fighter_2'), U = busy(['street_fighter_2']);
    U.push({ game: 'street_fighter_2', character: 'Chun-Li', cut: 'bikini' }, { game: 'street_fighter_2', character: 'Cammy', cut: 'leotard' }, { game: 'street_fighter_2', character: 'Chun-Li', cut: 'idol' });   /* bikini — 옛 기록(= swim) */
    const p1 = C.pickCosplay(U, r0);
    assert(p1.game === 'street_fighter_2' && p1.round === 1 && sf.characters.some(ch => ch.name === p1.character) && !['Chun-Li', 'Cammy'].includes(p1.character) && !['swim', 'leotard', 'idol'].includes(p1.cut) && !p1.used && outfitOk(p1), '1회차 assigned — 쓴 캐릭터 · 쓴 재단 피함 · 의상 후보 ' + JSON.stringify(p1));
    assert.equal(C.withAgain(p1, U, 'stage_convention', r0), p1, '정해 둔 칸엔 2회차 몫이 붙지 않는다');
    const cutEn = k => { const x = GCJ.cuts.find(y => y.key === k); return x.en_adult || x.en; },   /* 성인 — 덮는 재단은 en_adult(2026-12-01) */ sc1 = { ofam: 'game_cosplay', item: C.cosItem(p1), cosplay: p1 };
    assert.equal(P.cosplayOutfit(sc1, GCJ), cosWant(p1, 'Street Fighter II', GCJ.text.assigned, cutEn), '1회차 글 — 후보 있으면 text.variant, 없으면 text.assigned');
    assert(!P.cosplayNeedsFill(sc1, GCJ) && !C.againScene(sc1), '정해 둔 칸 — 채울 자리 · 2회차 몫 없음');
    assert.deepEqual(JSON.parse(JSON.stringify(P.cosplayRecord(sc1, GCJ))), { game: 'street_fighter_2', character: p1.character, cut: p1.cut, source: 'game', ...(p1.outfit ? { outfit: p1.outfit } : {}) }, '그린 뒤 기록 generation.cosplay(출처 — 2026-12-01 · 의상 후보 스냅샷 — 2026-12-07)');
    /* 옛 pick 칸(2026-11-16 전에 짜 아직 안 그린 계획) — 지시문 · 2회차 몫 · 채울 자리 · 기록은 그대로 */
    const old = { game: 'street_fighter_2', character: '', cut: 'knit', round: 1, used: ['Cammy', 'Chun-Li'] }, wo = C.withAgain(old, U, 'stage_convention', r0);
    assert(wo.again && wo.again.character === 'Cammy' && wo.again.cut === 'knit', '옛 pick 칸의 2회차 몫 ' + JSON.stringify(wo.again));
    assert(COSP.swim_cuts.includes(C.withAgain({ ...old, cut: 'mini_dress' }, U, 'water_pool', r0).again.cut), '물가면 2회차 몫도 수영복 재단');
    const sc = { ofam: 'game_cosplay', item: 'gc_knit', cosplay: wo };
    assert.equal(P.cosplayOutfit(sc, GCJ), GCJ.text.pick.replace('{game}', 'Street Fighter II').replace('{used}', 'Cammy, Chun-Li').replace('{cut}', cutEn('knit')), '옛 pick 글 그대로');
    assert.equal(P.cosplayOutfit(sc, GCJ, 'again'), GCJ.text.again.replace('{character}', 'Cammy').replace('{game}', 'Street Fighter II').replace('{cut}', cutEn('knit')), '넘길 2회차 글');
    { const ag = C.againScene(sc); assert(ag.item === 'gc_knit' && ag.cosplay.character === 'Cammy' && ag.cosplay.round === 2 && !ag.cosplay.again, '2회차 몫의 장면'); }
    assert(P.cosplayNeedsFill(sc, GCJ) && !P.cosplayNeedsFill({ ...sc, cosplay: { ...old, character: 'Ryu' } }, GCJ), '채울 자리');
    assert.deepEqual(JSON.parse(JSON.stringify(P.cosplayRecord(sc, GCJ, 'Ryu'))), { game: 'street_fighter_2', character: 'Ryu', cut: 'knit', source: 'game' }, '옛 pick 기록 generation.cosplay');
    /* 2회차 — 목록 캐릭터를 다 썼으면(쓴 · 예약), 쓴 캐릭터 중 덜 입은 하나와 그가 안 입은 재단 */
    for (const nm of names(sf)) if (!['Chun-Li', 'Cammy'].includes(nm)) for (const k of cuts) U.push({ game: 'street_fighter_2', character: nm, cut: k });
    const p2 = C.pickCosplay(U, r0);
    assert(p2.game === 'street_fighter_2' && p2.round === 2 && ['Cammy', 'Chun-Li'].includes(p2.character) && !(p2.character === 'Cammy' ? ['leotard'] : ['swim', 'idol']).includes(p2.cut) && outfitOk(p2), '2회차 again · 의상 후보 ' + JSON.stringify(p2));
    assert.equal(P.cosplayOutfit({ ofam: 'game_cosplay', item: C.cosItem(p2), cosplay: p2 }, GCJ), cosWant(p2, 'Street Fighter II', GCJ.text.again, cutEn), '2회차 글');
    for (const nm of ['Cammy', 'Chun-Li']) for (const k of cuts) U.push({ game: 'street_fighter_2', character: nm, cut: k });
    assert.equal(C.pickCosplay(U, Math.random), null, '모든 캐릭터 × 재단이 차면 그 게임도 빠진다(다른 게임도 다 차 있다)'); }
  /* 쓴 것 읽기 — 그림 저장소 records 아래 어디든: 그린 기록(generation.cosplay, 없으면 scene.cosplay 의 character 가 찬 것) + 아직 안 그린 계획의 예약.
     같은 컷(카드 · 세계 · 화풍 · 번호)에 기록이 있으면 계획은 안 센다 · 1회차 pick 빈 칸은 안 센다 · pkm 예약 · 장부 reserved 도 */
  { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cosplay-'));
    try {
      const put = (f, r) => { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), JSON.stringify(r)); };
      put('조조/samguk-casual3.api25-ui.json', { card: '조조', world: 'samguk', slot: 'casual3', scene: { cosplay: { game: 'overwatch', character: '', cut: 'bikini', round: 1 } }, generation: { cosplay: { game: 'overwatch', character: 'D.Va', cut: 'bikini' } } });
      put('ab/cd/fire-casual4.json', { card: 'fire', slot: 'casual4', scene: { cosplay: { game: 'tomb_raider', character: 'Lara Croft', cut: 'corset', round: 1 } } });
      put('x/pkm-casual5.json', { card: 'x', slot: 'casual5', scene: { cosplay: { game: 'overwatch', character: '', cut: 'idol', round: 1 } } });
      const rows0 = C.cosplayUsage([d]), U0 = C.cosplayTally(rows0);
      assert(rows0.length === 2 && U0.games.overwatch.n === 1 && rows0.find(r => r.character === 'D.Va').cut === 'bikini' && U0.games.overwatch.chars['d.va'].cuts.swim === 1 && !U0.games.overwatch.chars['d.va'].cuts.bikini && U0.games.tomb_raider.n === 1 && U0.cuts.corset === 1 && !U0.cuts.idol, '쓴 기록 읽기(옛 bikini 기록은 그대로 읽고 셈은 swim — 2026-12-07) ' + JSON.stringify(rows0));
      /* 계획 파일 — 칸 3 은 그렸다(기록이 센다), 칸 4 · 5 는 예약(5 는 pick 빈 칸 — 안 센다), 같은 칸 4 의 옛 계획(먼저 고친 것)은 한 번만 */
      put('조조/samguk-casual-plan.json', { card: '조조', world: 'samguk', style: 'api25', cuts: [{ n: 3, item: 'gc_bikini', cosplay: { game: 'overwatch', character: 'Mercy', cut: 'bikini', round: 1 } }, { n: 4, item: 'gc_idol', cosplay: { game: 'overwatch', character: 'Kiriko', cut: 'idol', round: 1 } }, { n: 5, item: 'gc_knit', cosplay: { game: 'overwatch', character: '', cut: 'knit', round: 1, used: [] } }] });
      put('조조/samguk-casual4-replan.json', { card: '조조', world: 'samguk', style: 'api25', cuts: [{ n: 4, item: 'gc_corset', cosplay: { game: 'overwatch', character: 'Sombra', cut: 'corset', round: 1 } }] });
      { const t = new Date(Date.now() - 60000); fs.utimesSync(path.join(d, '조조/samguk-casual-plan.json'), t, t); }
      put('조조/fantasy-casual-plan.json', { card: '조조', world: 'fantasy', style: 'api25', cuts: [{ n: 2, item: 'gc_bodysuit', cosplay: { game: 'final_fantasy_7', character: 'Tifa Lockhart', cut: 'bodysuit', round: 1 } }] });
      put('조조/fantasy-casual2.api25-ui.json', { card: '조조', world: 'fantasy', slot: 'casual2', scene: { ofam: 'everyday' }, generation: {} });   /* 그 칸은 코스프레 없이 그렸다 — 예약도 안 센다 */
      put('casual-reservations/s1.json', { session: 's1', characters: [{ species: 'pika-20261116', card: '피카', cuts: [{ cut: 3, cosplay: { game: 'overwatch', character: 'Widowmaker', cut: 'bodysuit', round: 1 } }] }] });
      put('casual-ledger.json', { entries: [{ species: 'evee-20261116', status: 'reserved', cuts: [{ cut: 2, cosplay: { game: 'overwatch', character: 'Pharah', cut: 'leotard' } }] }, { species: 'old-20261001', status: 'done', cuts: [{ cut: 1, cosplay: { game: 'overwatch', character: 'Sigma', cut: 'leotard' } }] }] });
      put('pika-20261116/casual9-ui.json', { storage: {} });
      const rows = C.cosplayUsage([d]), res = rows.filter(r => r.reserved).map(r => r.character).sort();
      assert.deepEqual(res, ['Pharah', 'Sombra', 'Widowmaker'], '예약 — 안 그린 계획 칸만 · 같은 칸은 가장 늦은 계획 하나 · pkm 예약 · 장부 reserved ' + JSON.stringify(rows));
      assert(!rows.some(r => r.character === 'Mercy' || r.character === 'Tifa Lockhart' || r.character === 'Sigma' || r.character === 'Kiriko'), '그린 칸의 계획 · 끝난 장부 · 바뀐 옛 계획은 안 센다');
      /* 예약된 캐릭터(계획 파일에만 있는)는 1회차에서 빠진다 — 오버워치만 열고 남은 셋까지 쓰게 한다 */
      { const ow = GCJ.games.find(g => g.key === 'overwatch'), keep = ['Sombra', 'Widowmaker', 'Pharah', 'D.Va', 'Ana'], U = [...busy(['overwatch']), ...rows, ...ow.characters.filter(ch => !keep.includes(ch.name)).map(ch => ({ game: 'overwatch', character: ch.name, cut: 'knit' }))], rnd = lcg(3), got = new Set();
        for (let i = 0; i < 200; i++) { const p = C.pickCosplay(U, rnd); assert(p.round === 1, '남은 캐릭터가 있으면 1회차'); got.add(p.character); }
        assert.deepEqual([...got], ['Ana'], '쓴 · 예약 캐릭터는 빠진다 — 남은 건 Ana 하나 ' + [...got].join(', ')); }
      assert.deepEqual(C.COSPLAY_REPOS, ['sam-atelier-img', 'sam-atelier-img-2', 'sam-atelier-img-3', 'sam-atelier-img-4', 'sam-atelier-img-5'], '이 공방 그림 저장소만(2026-11-16 「공방별로 따로」)');
      if (C.COSPLAY_REPOS.every(r => fs.existsSync(path.join(__dirname, '../..', r, 'records')))) assert(C.cosplayReposOk({}), '저장소가 있으면 통과');
      else assert.throws(() => C.cosplayReposOk({}), /그림 저장소가 없다/, '저장소가 없으면 명시적으로 막는다');
      assert(C.cosplayReposOk({ 'cosplay-usage': 'none' }), '빈 시험 자료 사용 가능');
    } finally { fs.rmSync(d, { recursive: true, force: true }); } }
  /* 세계 셋을 한 번에 — 한 번에 짠 세 장은 같은 게임 · 캐릭터를 쓰지 않는다(이번에 짠 것도 쓴 것으로 센다) */
  { const card = C.cardOf('여포'), U = [], got = [];
    for (const w of card.worlds) { card.world = w; const c = C.plan(card, EIGHT, [], { seed: 11, cosplayUsed: U }).cuts.find(x => x.cosplay); got.push(c.cosplay.game + '/' + c.cosplay.character); U.push({ game: c.cosplay.game, character: c.cosplay.character, cut: c.cosplay.cut }); }   /* 재단 — 옷 열쇠가 gc_<재단>__<후보>라 cosplay.cut 으로(2026-12-07) */
    assert.equal(new Set(got).size, 3, '세계 셋의 코스프레가 다르다 ' + got.join(' · ')); }
  /* 옛 계획 다시 짜기(--recosplay) — 아직 안 그린 코스프레 칸의 cosplay(와 재단)만, 다른 칸 · 그린 칸은 그대로, 장소가 받는 재단만, 지시문은 assigned */
  { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'recos-')), card = C.cardOf('조조');
    try {
      card.world = 'fantasy'; const pl = C.plan(card, EIGHT, [], { seed: 4, cosplayUsed: [] }), cc = pl.cuts.find(c => c.cosplay);
      { const cut0 = cc.cosplay.cut; cc.item = 'gc_' + cut0; cc.cosplay = { game: 'overwatch', character: '', cut: cut0, round: 1, used: [] }; }   /* 옛 pick 칸으로 만든다 — 옛 계획 꼴(옷 gc_<재단> · 의상 후보 없음, 2026-12-07 전) */
      const f = path.join(d, 'plan', 'plan.json'), recs = path.join(d, 'records'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.mkdirSync(recs);
      const doc = { card: '조조', world: 'fantasy', seed: 4, tree: 2, style: C.STYLE, required: pl.required.replace(/cosplay:[^ ]+/, 'cosplay:overwatch/' + cc.cosplay.cut), slots: EIGHT, fresh: false, cuts: pl.cuts };
      fs.writeFileSync(f, JSON.stringify(doc, null, 1));
      const before = JSON.parse(fs.readFileSync(f, 'utf8'));
      /* 그 칸을 그렸으면 그대로 */
      fs.writeFileSync(path.join(recs, `fantasy-casual${cc.n}.${C.STYLE}-ui.json`), '{}');
      assert.equal(C.recosplay(card, f, { used: [], seed: 9, recDir: [recs] }).changed.length, 0, '그린 칸은 다시 짜지 않는다');
      assert.deepEqual(JSON.parse(fs.readFileSync(f, 'utf8')), before, '바뀐 것 없으면 계획 파일 그대로');
      fs.rmSync(path.join(recs, `fantasy-casual${cc.n}.${C.STYLE}-ui.json`));
      const used = [{ game: 'overwatch', character: 'Tracer', cut: 'bikini' }, { reserved: true, card: '조조', world: 'fantasy', style: C.STYLE, n: cc.n, game: 'overwatch', character: 'Mercy', cut: 'knit' }];
      const r = C.recosplay(card, f, { used, seed: 9, recDir: [recs] }), after = JSON.parse(fs.readFileSync(f, 'utf8'));
      assert.equal(r.changed.length, 1, '안 그린 코스프레 칸 하나');
      const nc = after.cuts.find(c => c.n === cc.n), gm = GCJ.games.find(g => g.key === nc.cosplay.game);
      assert(nc.cosplay.character && nc.cosplay.character !== 'Tracer' && !nc.cosplay.used && outfitOk(nc.cosplay) && nc.item === C.cosItem(nc.cosplay) && C.cosCutOk(nc.cosplay.cut, nc.place), '새 규칙의 칸(새 칸은 의상 후보 — 2026-12-07) ' + JSON.stringify(nc.cosplay));
      for (const c of after.cuts) if (c.n !== cc.n) assert.deepEqual(c, before.cuts.find(x => x.n === c.n), '다른 칸은 그대로 ' + c.n);
      assert.deepEqual({ ...nc, cosplay: 0, item: 0 }, { ...before.cuts.find(x => x.n === cc.n), cosplay: 0, item: 0 }, '그 칸도 장소 · 자세 · 구도는 그대로');
      assert(after.recosplay && after.recosplay[0].cuts[0].from.character === '' && new RegExp('cosplay:' + nc.cosplay.game + '/' + nc.cosplay.cut).test(after.required), '계획 파일에 전 · 후');
      assert.deepEqual(C.check(after.cuts, card, []), [], '다시 짠 묶음도 묶음 규칙');
      const pr = fs.readFileSync(path.join(d, 'plan', `fantasy-casual${cc.n}-prompt.txt`), 'utf8'), ol = (pr.match(/^Outfit: .*$/m) || [''])[0];
      const want = nc.cosplay.outfit ? GCJ.text.variant.replace('{character}', gm.many ? nc.cosplay.character : gm.character).replace('{game}', gm.en).replace('{outfit}', nc.cosplay.outfit.en) : gm.many ? GCJ.text.assigned.replace('{character}', nc.cosplay.character).replace('{game}', gm.en) : GCJ.text.fixed.replace('{character}', gm.character).replace('{game}', gm.en).replace('{outfit}', gm.outfit);
      assert(ol.startsWith('Outfit: ' + want.replace(/\{cut\}.*$/, '')) && !/Outfit: …/.test(pr), '다시 쓴 지시문 ' + ol.slice(0, 120));
      /* 물가 장소면 수영복 재단만 */
      const wp = C.cosplayPaths('bikini').find(x => COSP.swim_places.includes(x.place)), T2 = C2T.make(JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8')), TREE1);
      const { n: _wn, cosplay: _wc, ...wbase } = nc, ws = C2T.repair(T2, { ...wbase, era: wp.era, place: wp.place, item: 'gc_bikini' }, card.g, l => l[0]);
      assert(ws.place === wp.place && ws.item === 'gc_bikini', '물가 장면 ' + ws.place + ' ' + ws.item);
      const wet = { ...after, cuts: after.cuts.map(c => c.n === cc.n ? { ...ws, n: c.n, cosplay: { game: 'overwatch', character: '', cut: 'bikini', round: 1, used: [] } } : c) };
      const wf = path.join(d, 'wet.json'); fs.writeFileSync(wf, JSON.stringify(wet));
      for (const s2 of [1, 2, 3, 4, 5]) { const w = C.recosplay(card, wf, { used: [], seed: s2, recDir: [recs], write: false }); const to = w.changed[0].to; assert(COSP.swim_cuts.includes(to.cut) && outfitOk(to), '물가면 수영복 재단(마이크로 비키니 · 수영복 버전도 — 2026-12-01 · 새 칸은 swim 의 의상 후보 — 2026-12-07) ' + to.cut + ' ' + (to.outfit || {}).key); }
    } finally { fs.rmSync(d, { recursive: true, force: true }); } }
}
/* 구체 색(shade — 2026-11-16 사용자 「응 그렇게 진행해줘」) — 묶음 안 shade 하나: 덜 쓴 것 먼저(쓴 수 = 그린 기록 + 예약), 머리색 갈래 피함, 한 묶음 안 겹침 없음.
   지시문엔 그 shade 글 하나. shade 없는 옛 장면은 조립부가 hash(카드|세계|번호)로 정한다(같은 입력 같은 색). 색 고정 옷 · 코스프레엔 없음. 옛 계획 · 기록 통과 */
{
  const G = TS.CASUAL.colors, all = G.flatMap(g => g.shades), hueOf = k => all.find(x => x.key === k).hue;
  /* 표 — 묶음 열둘 · 열쇠 겹침 없음 · hue 는 정한 갈래 · 글엔 「such as」 없음 */
  assert.equal(G.length, 19);   /* 열아홉 — 2026-12-28 공통 색 셋(소르베 · 겨울톤 · 오로라), 2026-11-29 메탈릭 · 네온 · 더스티 · 딥 다크, 2026-12-07 여러 색 넷(투톤 · 톤온톤 · 포인트 · 컬러 블록) */ assert.equal(new Set(all.map(x => x.key)).size, all.length, 'shade 열쇠 겹침 없음');
  assert(all.length >= 96, 'shade 아흔여섯 넘게(70 + 여러 색 26 + 2026-12-28 공통 색)');
  const inG = k => G.find(g => g.key === k).shades, huesX = x => x.hues || [x.hue], left = (k, hue) => [...inG(k).filter(x => !huesX(x).includes(hue)).map(x => x.key)].sort();   /* 기대 값은 표에서 센다 */
  for (const x of all) assert(TS.CASUAL.hues.includes(x.hue) && x.en && x.ko && !/such as|\bor\b/.test(x.en.replace(/ piece or trim$/, '')), 'shade ' + x.key);   /* 포인트 묶음의 「piece or trim」 은 색 나열이 아니다 */
  /* 여러 색 묶음(2026-12-07) — multi · line({color} 하나), shade 의 hues 는 정한 갈래 · 첫 것이 hue. 무늬도 multi(line 없이 colorLine) */
  for (const k of ['pattern', 'twotone', 'tonal', 'pop', 'block']) { const g = G.find(x => x.key === k); assert(g && g.multi === true && !g.weight && (k === 'pattern' ? !g.line : (g.line.match(/\{color\}/g) || []).length === 1), '여러 색 묶음 ' + k); }
  for (const x of G.filter(g => g.multi && g.key !== 'pattern').flatMap(g => g.shades)) assert(x.hues && x.hues.length && x.hues[0] === x.hue && x.hues.every(h => TS.CASUAL.hues.includes(h)), 'hues ' + x.key);
  assert.equal(G.filter(g => !g.multi && g.line).length, 0, '단색 묶음은 line 없음(기존 글 그대로)');
  assert.deepEqual([...C.MULTI].sort(), ['block', 'pattern', 'pop', 'tonal', 'twotone']);
  /* 머리색 → hue(정규식, 위에서부터) */
  assert.equal(P.hueOf('cherry-blossom pink hair'), 'pink'); assert.equal(P.hueOf('black hair fading to crimson at the tips'), 'red'); assert.equal(P.hueOf('silver-white hair'), 'white'); assert.equal(P.hueOf('ink-black hair with a deep green sheen'), 'green'); assert.equal(P.hueOf('mystery hair'), '');
  /* 분포 — 빈 기록에서 1000번: 묶음 shade 가 고르게(각 1/개수 ± 0.06) */
  const mk = () => [{ n: 1, color: 'pastel' }];
  { let x = 7; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280, cnt = {};
    for (let i = 0; i < 1000; i++) { const [c] = C.shadeize(mk(), [], '', {}, rnd); cnt[c.shade] = (cnt[c.shade] || 0) + 1; }
    for (const sx of G.find(g => g.key === 'pastel').shades) assert(Math.abs((cnt[sx.key] || 0) / 1000 - 1 / inG('pastel').length) < 0.06, '고르게 ' + sx.key + ' ' + cnt[sx.key]);
    /* 앞서 쓴 shade 는 덜 — 파우더 핑크 · 베이비 블루를 쓴 기록이면 나머지가 먼저(1000번 중 0) */
    const c2 = {}; for (let i = 0; i < 1000; i++) { const [c] = C.shadeize(mk(), [], '', { powder_pink: 3, baby_blue: 1 }, rnd); c2[c.shade] = (c2[c.shade] || 0) + 1; }
    assert(!c2.powder_pink && !c2.baby_blue && Object.keys(c2).length === inG('pastel').length - 2, '덜 쓴 shade 먼저 ' + JSON.stringify(c2));
    /* 머리색 갈래 피함 — 분홍 머리면 분홍(파우더 핑크)이 안 나온다, 다 피하면(데님은 모두 blue) 피하지 않는다 */
    const c3 = {}; for (let i = 0; i < 1000; i++) { const [c] = C.shadeize(mk(), [], 'pink', {}, rnd); c3[c.shade] = (c3[c.shade] || 0) + 1; }
    assert(!c3.powder_pink && Object.keys(c3).sort().join() === left('pastel', 'pink').join(), '분홍 머리에 분홍 옷 없음 ' + JSON.stringify(c3));
    const [dn0] = C.shadeize([{ n: 1, color: 'denim' }], [], 'blue', {}, rnd); assert(dn0.shade, '다 피하면 피하지 않는다');
    /* (b) 여러 색 shade — hues 에 머리 갈래가 든 것은 피한다(분홍 머리면 초콜릿 · 파우더 핑크 · 버건디 · 블러시 없음, 하얀 머리면 컬러 블록 탠저린 · 레드 · 머스터드 없음) — 계획기 · 조립부 둘 다 */
    const c4 = {}; for (let i = 0; i < 1000; i++) { const [c] = C.shadeize([{ n: 1, color: 'twotone' }], [], 'pink', {}, rnd); c4[c.shade] = (c4[c.shade] || 0) + 1; }
    assert(!c4.choc_pink && !c4.burgundy_blush && Object.keys(c4).sort().join() === left('twotone', 'pink').join(), '분홍 머리 — 투톤의 분홍 든 shade 피함 ' + JSON.stringify(c4));
    const c5 = {}; for (let i = 0; i < 600; i++) { const [c] = C.shadeize([{ n: 1, color: 'block' }], [], 'white', {}, rnd); c5[c.shade] = 1; }
    assert.deepEqual(Object.keys(c5).sort(), left('block', 'white'), '하얀 머리 — 컬러 블록의 흰색 든 shade 피함 ' + Object.keys(c5));
    for (let i = 0; i < 200; i++) { const a = P.shadeAuto('pop', 'x|samguk|' + i, 'pink'); assert(a && !a.hues.includes('pink'), '조립부 자동 shade 도 hues 로 피함 ' + a.key); const b = P.shadeAuto('tonal', 'y|' + i, 'green'); assert(b.key !== 'tonal_green'); }
    /* 묶음 안 같은 hue 피하기도 hues — 앞 컷이 네이비 · 화이트면 뒤 투톤은 blue · white 없는 것 먼저 */
    const tw = C.shadeize([{ n: 2, color: 'twotone' }], [{ n: 1, color: 'twotone', shade: 'navy_white' }], '', {}, rnd)[0];
    assert(!huesX(inG('twotone').find(x => x.key === tw.shade)).some(h => h === 'blue' || h === 'white'), '묶음 안 hues 겹침 피함 ' + tw.shade);
    /* 한 묶음 안 같은 shade 두 번 금지 · 같은 hue 되도록 피함 — 옛 컷(old)의 shade 도 */
    const many = C.shadeize([{ n: 2, color: 'earth' }, { n: 3, color: 'earth' }, { n: 4, color: 'earth' }], [{ n: 1, color: 'neutral', shade: 'oatmeal' }], '', {}, rnd);
    assert.equal(new Set(many.map(c => c.shade)).size, 3); assert(new Set(many.map(c => hueOf(c.shade))).size === 3 && !many.some(c => hueOf(c.shade) === 'brown'), '같은 hue 되도록 피함(옛 컷 오트밀 brown 까지) ' + many.map(c => c.shade));
    assert(C.check([{ n: 1, color: 'pastel', shade: 'cherry' }], C.cardOf('조조'), []).some(e => /색 묶음 pastel 안 것이 아니다/.test(e)), '묶음 밖 shade 를 잡는다');
  }
  /* 분홍 머리 장수(유봉 — 세계 셋 다 분홍 갈래. 하후연은 머리색 새 판에서 무협 · 판타지가 노랑이 돼 2026-12-07 바꿈 · 2026-11-18 전엔 엄안) 계획 — 세계 셋 × 씨앗 넷에서 분홍 shade 가 안 나온다 */
  { const cd = C.cardOf('유봉'), seen = new Set(); assert.equal(P.hairHue(D, '유봉', 'samguk'), 'pink');
    for (const w of cd.worlds) for (const seed of [1, 2, 3, 4]) { cd.world = w; for (const c of C.plan(cd, EIGHT, [], { seed }).cuts) if (c.shade) { seen.add(c.shade); assert(!huesOf(all.find(x => x.key === c.shade)).includes('pink'), '유봉 ' + w + ' ' + c.shade); } }
    assert(seen.size >= 8, '유봉 shade 여러 가지 ' + [...seen]); }
  /* 빈 기록에서 장수 스물넷의 묶음을 이어 짜면(쓴 수를 이어 센다) 덜 쓴 것 먼저라 묶음 안 shade 가 고르게 — 머리색 · 묶음 안 hue 피하기로 조금 벌어진다 */
  { const used = {}, out = []; let k = 0;
    for (const key of keys.slice(0, 24)) { const cd = C.cardOf(key); cd.world = cd.worlds[k++ % cd.worlds.length];
      const r = C.plan(cd, EIGHT, [], { seed: 11, shadeUsed: used });
      for (const c of r.cuts) { if (c.shade) used[c.shade] = (used[c.shade] || 0) + 1; if (c.shade && /swim|bikini/.test(c.ofam + ' ' + c.item) && out.length < 30) out.push(c.shade); } }
    for (const g of G) { const v = g.shades.map(x => used[x.key] || 0); assert(Math.max(...v) - Math.min(...v) <= 3, '쓴 수가 묶음 안에서 고르게(덜 쓴 것 먼저) ' + g.key + ' ' + JSON.stringify(v)); }
    globalThis.__swim = out; }
  /* 옛 장면(색 묶음만, shade 없음) — 조립부가 결정적으로: 같은 입력 같은 색, 머리색 갈래 피함, 기록 장면에 적힌다. 색 묶음도 없으면 그대로(색 줄 없음) */
  { const cd = C.cardOf('엄안'); cd.world = 'samguk'; const base = [3, 4, 5, 6, 7, 8, 9].map(seed => C.plan(cd, EIGHT, [], { seed }).cuts.find(c => c.color && !c.ofree)).find(Boolean);   /* 세계컷 색(2026-12-14)이 색 컷 셋을 가져가 씨앗 하나엔 없을 수 있다 */
    const { shade: _s, ...oldSc } = base, r1 = C.record(cd, 'samguk', oldSc), r2 = C.record(cd, 'samguk', oldSc), ol = r1.prompt.match(/^Outfit: .*$/m)[0];
    assert.equal(r1.prompt, r2.prompt, '옛 장면 — 같은 입력 같은 지시문'); const sh = P.shadesOf(base.color).find(x => x.key === r1.scene.shade);
    assert(sh && ol.includes(colorLineOf(G.find(g => g.key === base.color), sh.en, base)) && !/such as/.test(ol) && sh.hue !== 'pink', '옛 장면 — 결정 shade ' + r1.scene.shade + ' · ' + ol.slice(0, 120));
    assert.equal(P.shadeAuto(base.color, P.shadeSeed('엄안', 'samguk', base.n), P.hairHue(D, '엄안', 'samguk')).key, r1.scene.shade, 'hash(카드|세계|번호)');   /* 머리 hue 는 그 장수 것(2026-11-29 — 색 묶음 열둘이 되며 이 장면이 딥 다크로, 붉은 머리를 피해 옥스블러드 대신) */
    const ns = new Set([1, 2, 3, 4, 5, 6, 7, 8].map(n => C.record(cd, 'samguk', { ...oldSc, n }).scene.shade)); assert(ns.size >= 2, '번호마다 갈린다');
    const { color: _c, ...noColor } = oldSc, r3 = C.record(cd, 'samguk', noColor); assert(!r3.scene.shade && !/the outfit colour reads clearly/.test(r3.prompt), '색 묶음도 없으면 색 줄 없음');
    /* 다른 묶음의 shade(생성기에서 묶음을 바꾼 장면)는 무시하고 결정 규칙 */
    const r4 = C.record(cd, 'samguk', { ...oldSc, shade: 'cherry' }); assert(base.color === 'vivid' || r4.scene.shade !== 'cherry', '묶음 밖 shade 무시');
    /* 색 고정 옷 · 코스프레엔 shade 없음 */
    const cos = C.plan(cd, EIGHT, [], { seed: 3 }).cuts.find(c => C.requiredType(c) === 'cosplay'), rc = C.record(cd, 'samguk', { ...cos, color: 'pastel', shade: 'mint' });
    assert(!rc.scene.shade && !/soft pastel mint/.test(rc.prompt), '코스프레 컷엔 shade 없음');
    /* 여러 색 묶음(2026-12-07) — (a) 그 묶음 line 이 colorLine 대신 붙는다(shade 글 그대로) (c) 색 고정 옷엔 안 붙는다 */
    const plain = { ...oldSc, outfit: 'a relaxed knit cardigan over a camisole and wide trousers' }, pr = (color, shade) => C.record(cd, 'samguk', { ...plain, color, shade }).prompt.match(/^Outfit: .*$/m)[0];
    for (const [k, sk] of [['twotone', 'navy_white'], ['tonal', 'tonal_blue'], ['pop', 'white_red'], ['block', 'block_mint']]) {
      const g = G.find(x => x.key === k), shx = g.shades.find(x => x.key === sk), o = pr(k, sk);
      assert(o.includes(colorLineOf(g, shx.en, { ...plain, color: k })) && !o.includes('the outfit colour reads clearly') && !o.includes(g.en), '여러 색 line ' + k + ' — ' + o.slice(0, 200)); }
    assert(pr('twotone', 'navy_white').includes(' — in two clearly contrasting colours, navy blue and crisp white'), '투톤 글');
    assert(pr('pastel', 'mint').includes(' — in soft pastel mint green'), '단색 묶음은 colorLine 그대로');
    const fixedOl = C.record(cd, 'samguk', { ...plain, outfit: 'a classic black maid dress with a white apron', color: 'twotone', shade: 'navy_white' }).prompt.match(/^Outfit: .*$/m)[0];
    assert(!/contrasting colours|navy blue and crisp white|reads clearly at first glance/.test(fixedOl), '색 고정 옷엔 여러 색 줄도 없음 — ' + fixedOl.slice(0, 160));
    const fx = C.colorize([{ n: 1, outfit: 'a classic black maid dress' }], [], [], Math.random)[0]; assert(!fx.color && !fx.shade, '계획기 — 색 고정 옷엔 묶음 없음'); }
  /* 쪽 먼저(2026-12-07 공통 명세 2판) — 한 묶음 안 여러 색 · 단색 반반(차이 1 이하), 그 쪽 안에서 쓴 묶음 뒤로: 빈 기록에서 세 세계 이어 짜면 전체 45~55% · 세계(짜는 차례)마다 35~65%.
     옛 컷(old)이 단색 둘이면 다음 둘은 여러 색. 한 묶음 안 같은 묶음 없음 그대로 */
  { let x = 11; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280, m = [0, 0, 0], n = [0, 0, 0];
    for (let g = 0; g < 1500; g++) { const others = [];
      for (let w = 0; w < 3; w++) { const k = 4 + (g % 2), cuts = C.colorize(Array.from({ length: k }, (_, i) => ({ n: i + 1 })), [], others, rnd), mm = cuts.filter(c => C.MULTI.has(c.color)).length;
        assert.equal(new Set(cuts.map(c => c.color)).size, k); assert(Math.abs(mm - (k - mm)) <= 1, '한 묶음 반반 ' + mm + '/' + k);
        others.push(...cuts); m[w] += mm; n[w] += k; } }
    const all = m.reduce((a, b) => a + b) / n.reduce((a, b) => a + b), per = m.map((v, i) => v / n[i]);
    assert(all >= 0.45 && all <= 0.55 && per.every(r => r >= 0.35 && r <= 0.65), '여러 색 비율 ' + all.toFixed(3) + ' · 세계별 ' + per.map(r => r.toFixed(3)));
    const two = C.colorize([{ n: 3 }, { n: 4 }], [{ n: 1, color: 'pastel' }, { n: 2, color: 'earth' }], [], rnd); assert(two.every(c => C.MULTI.has(c.color)), '옛 단색 둘 뒤엔 여러 색 둘 ' + two.map(c => c.color));
    globalThis.__multi = all.toFixed(3) + '(세계별 ' + per.map(r => r.toFixed(2)).join(' · ') + ')'; }
  /* 쓴 수 읽기(shadeUsage) — 그린 기록의 scene.shade + 아직 안 그린 계획(같은 컷에 기록이 있으면 계획은 안 센다) */
  { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'shade-'));
    try {
      fs.mkdirSync(path.join(d, '조조'));
      fs.writeFileSync(path.join(d, '조조', 'samguk-casual1.' + C.STYLE + '-ui.json'), JSON.stringify({ card: '조조', world: 'samguk', scene: { color: 'pastel', shade: 'mint' } }));
      fs.writeFileSync(path.join(d, '조조', 'samguk-casual2.' + C.STYLE + '-ui.json'), JSON.stringify({ card: '조조', world: 'samguk', scene: { color: 'pastel' } }));   /* 옛 기록(shade 없음) — 안 센다 */
      fs.writeFileSync(path.join(d, '조조', 'samguk-casual-plan.json'), JSON.stringify({ card: '조조', world: 'samguk', style: C.STYLE, cuts: [{ n: 1, color: 'vivid', shade: 'cherry' }, { n: 3, color: 'earth', shade: 'mint' }, { n: 4, color: 'jewel', shade: 'teal' }] }));
      assert.deepEqual(C.shadeUsage([d]), { mint: 2, teal: 1 }, '그린 기록 + 예약(그린 컷 1 의 계획은 안 센다) ' + JSON.stringify(C.shadeUsage([d])));
    } finally { fs.rmSync(d, { recursive: true, force: true }); } }
}
/* 묶음 크기(2026-11-30 — 새 판 여덟 장 · 옛 판 일곱 장 그대로) — 화풍별 크기, 옛 일곱 장 묶음은 규칙을 그대로 통과(인물 사건 · 여덟째 없이), 다 찬 옛 묶음은 채우지 않는다 */
const sizeNote = [];
{
  const SZ = C.SIZE, S0 = SJ['default'];
  assert.equal(C.CASUAL_N, 8); assert.equal(C.CASUAL_N_OLD, 7); assert.equal(C.SET_N, SZ.setSize(C.STYLE));
  assert(SZ.setSize(S0) === 8 && SZ.setSize(SJ.api) === 8 && SZ.setSize('kr_drawn_rim_dewy') === 7 && SZ.setSize('api25') === 7 && SZ.setSize('brand_new_style') === 8, '화풍별 묶음 크기 — 새 판 · 새 화풍 여덟, 옛 판 일곱');
  /* 옛 판 목록 — 새 판 열쇠는 없고, 오늘 전 화풍은 다 있다 · casual-check.py 와 같다 */
  assert(Object.values(SJ.edition.styles).every(k => SZ.OLD_STYLES.has(k)) && Object.keys(SJ.edition.styles).every(k => !SZ.OLD_STYLES.has(k)) && Object.keys(SJ.styles).filter(k => !SJ.edition.styles[k]).every(k => SZ.OLD_STYLES.has(k)), '옛 판 목록 — style.json 의 새 판 열쇠 빼고 모두');
  const py = fs.readFileSync(path.join(__dirname, '../tools/casual-check.py'), 'utf8'), pyOld = new Set(JSON.parse((/^OLD_STYLES = (\[[^\]]*\])/m.exec(py) || [, '[]'])[1].replace(/'/g, '"')));
  assert.deepEqual([...pyOld].sort(), [...SZ.OLD_STYLES].sort(), 'tools/casual-check.py OLD_STYLES 가 tools/casual-size.cjs 와 같다');
  assert(/^PER_WORLD = 8\b/m.test(py) && /^PER_WORLD_OLD = 7\b/m.test(py), 'casual-check.py 묶음 크기');
  /* 옛 일곱 장 묶음(옛 판 꼴로 짠 것)은 새 판 검사에서도 그대로 맞다 — 인물 사건을 빼도 */
  const cd = C.cardOf('장료'); cd.world = 'mecha'; cd.setN = C.CASUAL_N_OLD;
  const seven = C.plan(cd, SEVEN, [], { seed: 5 }).cuts; delete cd.setN;
  assert(seven.some(c => c.ofree && c.ofreeFamily), '옛 판 일곱 장 계획 — 갈래 자유 칸');
  const noChar = seven.map(c => (C.evRow(c.event) || {}).types ? (({ event, ...x }) => x)(c) : c);
  assert.deepEqual(C.check(seven, cd, []), [], '옛 일곱 장 묶음 — 새 판 검사 통과');
  assert.deepEqual(C.check(noChar, cd, []).filter(e => /인물 사건/.test(e)), [], '옛 일곱 장 묶음 — 인물 사건 없어도 맞다');
  /* 새 판 여덟 장에서 인물 사건을 빼면 잡는다 */
  const eight = C.plan(cd, EIGHT, [], { seed: 5 }).cuts, ch = eight.find(c => (C.evRow(c.event) || {}).types);
  assert(ch, '여덟 장 — 인물 사건 컷');
  assert(C.check(eight.map(c => c === ch ? (({ event, ...x }) => x)(c) : c), cd, []).some(e => /^인물 사건이 없다/.test(e)), '여덟 장에 인물 사건이 없으면 잡는다');
  /* 다 찬 옛 묶음은 채우지 않는다 — 옛 판 일곱 장 등록(data/img.json)이면 빈 칸 없음, 새 판은 1 ~ 8 */
  const IMG = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/img.json'), 'utf8')).img;
  const full = Object.keys(IMG).flatMap(k => ['samguk', 'fantasy', 'mecha'].map(w => ({ k, w }))).find(({ k, w }) => C.registered({ key: k }, w, 'kr_drawn_rim_dewy').length === 7 && !C.registered({ key: k }, w, S0).length);
  if (full) { const fc = C.cardOf(full.k);
    assert.deepEqual(C.freeSlots(fc, full.w, null, 'kr_drawn_rim_dewy', []), [], full.k + ' ' + full.w + ' — 옛 판 일곱 장 다 찼다(여덟째를 안 짠다)');
    assert.deepEqual(C.freeSlots(fc, full.w, null, S0, []), EIGHT, full.k + ' ' + full.w + ' — 새 판은 여덟 장'); sizeNote.push(full.k + ' ' + full.w); }
  /* 새 판에 일곱 장을 이미 그린 세계(오늘 전의 일곱 장 계획) — 새 판 계획 파일(size 8)이 있을 때만 여덟째 */
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'size-'));
  try {
    const seven7 = new Set(SEVEN);
    assert.equal(SZ.wantOf(S0, seven7, [d], 'samguk'), 7, '새 판 일곱 장 · 계획 파일 없음 — 옛 일곱 장 묶음');
    assert.equal(SZ.wantOf(S0, new Set([1, 2, 3]), [d], 'samguk'), 8, '새 판 세 장 — 여덟 장까지');
    assert.equal(SZ.wantOf('kr_drawn_rim_dewy', new Set([1, 2, 3, 4, 5, 6]), [d], 'samguk'), 7, '옛 판 여섯 장 — 일곱째 하나(그 앞 꼴)');
    fs.writeFileSync(path.join(d, 'samguk-casual-plan.' + S0 + '.json'), JSON.stringify({ card: 'x', world: 'samguk', style: S0, size: 7, cuts: [] }));
    assert.equal(SZ.wantOf(S0, seven7, [d], 'samguk'), 7, '일곱 장 계획 파일 — 그대로');
    fs.writeFileSync(path.join(d, 'samguk-casual-plan.json'), JSON.stringify({ card: 'x', world: 'samguk', style: S0, size: 8, cuts: [] }));
    assert.equal(SZ.wantOf(S0, seven7, [d], 'samguk'), 8, '여덟 장 계획 파일 — 여덟째를 마저');
    assert.equal(SZ.wantOf(S0, seven7, [d], 'fantasy'), 7, '다른 세계의 계획 파일은 안 본다');
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
}
/* ══ 코스프레 — 애니 · 만화 번갈아 · 재단 스물넷 · 수위 낮춤 · 상징 소품(2026-12-01) ══ */
const cosNote = [];
{
  /* 2026-12-07 — 재단 스물넷 가운데 옛 수영복 셋(bikini · one_piece · micro_bikini)은 기록용 legacy, 새로 고르는 재단은 스물하나(노출 열넷 + 덮는 일곱) */
  const AC = ACJ, ACTIVE = require('../lib/cosplay-outfits.js').active, allCuts = ACTIVE(GCJ).map(c => c.key), covered = GCJ.cuts.filter(c => c.modest_ok).map(c => c.key);
  assert.deepEqual(AC.cuts, GCJ.cuts, '두 목록의 재단이 같다(스물넷 — 옛 셋 포함)'); assert.equal(GCJ.cuts.length, 24); assert.deepEqual(GCJ.cuts.filter(c => c.legacy).map(c => c.key), ['bikini', 'one_piece', 'micro_bikini'], '옛 수영복 재단 셋은 기록용');
  assert.equal(allCuts.length, 21); assert.equal(covered.length, 7); assert(covered.every(k => allCuts.includes(k)), '덮는 일곱은 모두 고르는 재단');
  assert(!AC.games.some(w => GCJ.games.some(g => g.key === w.key)), '작품 열쇠는 게임 열쇠와 안 겹친다');
  /* cutsFor — 수위 낮춤은 덮는 일곱만 */
  const modestCh = AC.games.flatMap(w => w.characters.filter(c => c.modest).map(c => ({ w, c })));
  assert.equal(modestCh.length, 0, '전체 목록에 캐릭터 제한 없음');
  for (const list of [AC, GCJ]) for (const g of list.games) for (const ch of g.characters || [g]) assert.deepEqual(C.cutsFor(list, ch), allCuts, '모든 캐릭터 전체 재단(고르는 스물하나)');
  /* 1. 번갈아 — 장수마다 그 장수의 줄(card)을 출처마다 세어 적은 쪽, 같으면 해시 + 홀짝. 40명 × 세 세계: 장수마다 2 · 1 로 갈리고, 첫 출처는 장수 사이에 반반쯤 */
  { const keys = P.cards(D).slice(0, 40), U = []; const first = { game: 0, anime: 0 }, tot = { game: 0, anime: 0 };
    for (const k of keys) { const seq = []; for (let i = 0; i < 3; i++) { const src = C.cosplaySource(k, U); seq.push(src); tot[src]++; U.push({ card: k, game: src === 'game' ? 'overwatch' : 'bleach', character: 'x' + i, cut: 'knit', source: src }); }
      assert(seq[0] !== seq[1] && seq[1] !== seq[2], k + ' 번갈아 ' + seq.join(' · ')); first[seq[0]]++; }
    assert(first.game >= 10 && first.anime >= 10 && Math.abs(tot.game - tot.anime) <= 0.25 * (tot.game + tot.anime), '번갈아 — 고르게 ' + JSON.stringify({ first, tot }));
    /* 옛 기록(출처 없음)은 게임 — 게임 셋을 그린 장수는 애니 · 만화부터 */
    assert.equal(C.cosplaySource('조조', [1, 2, 3].map(i => ({ card: '조조', game: 'overwatch', character: 'a' + i, cut: 'knit' }))), 'anime', '옛 게임 기록 셋 → 애니 · 만화');
    assert.equal(C.cosSourceOf({ game: 'bleach' }), 'anime', '출처 없는 작품 열쇠 → 애니'); assert.equal(C.cosSourceOf({ game: 'overwatch' }), 'game'); }
  /* 계획기로 — 장수 넷 × 세계 셋(한 배치처럼 쓴 줄을 이어 간다): 장수마다 두 출처가 다 나온다 */
  { const U = []; for (const k of ['조조', '관우', '손상향', '여포']) { const cd = C.cardOf(k), got = [];
      for (const w of cd.worlds) { cd.world = w; const c = C.plan(cd, EIGHT, [], { seed: 7, cosplayUsed: U }).cuts.find(x => x.cosplay); got.push(c.cosplay.source); U.push({ ...c.cosplay, card: k, world: w });
        assert.deepEqual(C.check([c], cd, []).filter(e => /코스프레|수위/.test(e) && !/컷이 없다/.test(e)), [], k + ' ' + w + ' 코스프레 칸 규칙'); }
      assert(got.includes('game') && got.includes('anime'), k + ' 세계 셋에 두 출처 ' + got.join(' · ')); cosNote.push(k + ' ' + got.join('·')); } }
  /* 2. 재단 무게 — 성인: 덮는 재단 넷에 하나쯤 · 그 안에서 원작 그대로가 가장 자주. 수위 낮춤: 덮는 재단만 */
  { const rnd = (() => { let x = 5; return () => (x = (x * 16807) % 2147483647) / 2147483647; })(), cnt = {}; let cov = 0;
    for (let i = 0; i < 4000; i++) { const k = C.chooseCut(rnd, allCuts, () => 0, false); cnt[k] = (cnt[k] || 0) + 1; if (covered.includes(k)) cov++; }
    assert(cov / 4000 > 0.18 && cov / 4000 < 0.32, '성인 — 덮는 재단 ' + cov + '/4000');
    assert(covered.filter(k => k !== 'faithful').every(k => (cnt.faithful || 0) > (cnt[k] || 0)), '덮는 재단 가운데 원작 그대로가 가장 자주 ' + JSON.stringify(cnt));
    for (let i = 0; i < 500; i++) assert(covered.includes(C.chooseCut(rnd, allCuts, () => 0, true)), '수위 낮춤 — 덮는 재단만');
    cosNote.push('덮는 재단 ' + Math.round(cov / 40) + '% · 원작 그대로 ' + Math.round((cnt.faithful || 0) / 40) + '%'); }
  /* 3. 실제 목록으로 고른 새 계획은 제한 표시나 제한 옷을 만들지 않는다. */
  { const rnd = (() => { let x = 9; return () => (x = (x * 16807) % 2147483647) / 2147483647; })();
    for (const src of ['anime', 'game']) for (let i = 0; i < 300; i++) {
      const p = C.pickCosplay([], rnd, () => true, src);
      assert(p && !p.modest && !/^gcm_/.test(C.cosItem(p)), '전체 목록 일반 코스튬');
    }
  }
  /* 4. 성인 — 노출 재단이 대부분 · 덮는 재단도 가끔, 상황 노출 · 도발 자세가 열린다(옷 특징 allure), 덮는 재단은 en_adult 글 */
  { assert(GCJ.cuts.filter(c => !c.modest_ok).every(c => C2T.features(T2X, 'game_cosplay', 'gc_' + c.key).includes('allure')), '노출 재단 — allure');
    assert(['street', 'winter', 'festival', 'formal', 'sporty', 'swim'].every(k => C2T.features(T2X, 'game_cosplay', 'gc_' + k).includes('allure') && !C2T.features(T2X, 'game_cosplay', 'gcm_' + k).includes('allure')), '성인 덮는 재단 gc_ — allure · 수위 낮춤 gcm_ — 없음');
    assert(!C2T.features(T2X, 'game_cosplay', 'gc_faithful').includes('allure'), '원작 그대로는 allure 없이');
    const street = GCJ.cuts.find(c => c.key === 'street'), sf = GCJ.games.find(g => g.key === 'fate_grand_order');
    const adult = { ofam: 'game_cosplay', item: 'gc_street', cosplay: { game: 'fate_grand_order', character: sf.characters.find(c => !c.modest).name, cut: 'street', round: 1, source: 'game' } };
    assert(!P.cosplayModest({ ofam: 'game_cosplay', item: 'gc_street', cosplay: { game: 'fate_grand_order', character: 'Tohsaka Rin', cut: 'street', source: 'game' } }, GCJ), '린 목록 제한 해제');
    const rin = { ofam: 'game_cosplay', item: 'gcm_street', cosplay: { game: 'fate_grand_order', character: 'Tohsaka Rin', cut: 'street', round: 1, source: 'game', modest: true } };
    assert(street.en_adult && P.cosplayOutfit(adult, GCJ).endsWith(street.en_adult) && !P.cosplayOutfit(adult, GCJ).includes(street.en), '성인 + 일상 버전 → en_adult');
    assert(P.cosplayOutfit(rin, GCJ).includes(street.en + '; ' + GCJ.modest_text) && !P.cosplayOutfit(rin, GCJ).includes(street.en_adult) && /^a faithful cosplay of Tohsaka Rin/.test(P.cosplayOutfit(rin, GCJ)), '수위 낮춤 + 일상 버전 → en + modest_text');
    assert(P.cosplayModest(rin, GCJ) && !P.cosplayModest(adult, GCJ) && P.cosplayModest({ ...rin, cosplay: { ...rin.cosplay, modest: undefined } }, GCJ), '수위 낮춤 — 표시 · 옷 · 목록');
    let exp = 0, cov = 0, situ = 0, al = 0; const cd = C.cardOf('여포');
    for (let s2 = 1; s2 <= 12; s2++) { const w = cd.worlds[s2 % 3]; cd.world = w; const res = C.plan(cd, EIGHT, [], { seed: 100 + s2, cosplayUsed: [] }), c = res.cuts.find(x => x.cosplay);
      if (c.cosplay.modest) continue;
      if (covered.includes(c.cosplay.cut)) cov++; else exp++; if (c.situ) situ++; if (C2T.sceneFeatures(T2X, c).includes('allure')) al++;
      assert.deepEqual(C.check(res.cuts, cd, []), [], '여포 ' + w + ' ' + s2 + ' 묶음 규칙'); }
    assert(exp > cov && exp + cov >= 8 && al >= exp, '성인 — 노출 재단이 대부분 ' + JSON.stringify({ exp, cov, situ, al }));
    cosNote.push(`성인 표본 노출 ${exp} · 덮는 ${cov} · 상황 ${situ}`); }
  /* 5. 수영복 버전은 물가에서만 · 물가엔 수영복 재단만 */
  assert(C.cosplayPaths('swim').length && C.cosplayPaths('swim').every(x => COSP.swim_places.includes(x.place)), '수영복 버전 — 물가만');
  assert(!C.cosCutOk('swim', 'home_living') && C.cosCutOk('swim', 'water_pool') && C.cosCutOk('micro_bikini', 'water_beach') && !C.cosCutOk('faithful', 'water_pool') && C.cosCutOk('bikini', 'home_living'), 'cosCutOk');
  /* 6. 옛 기록 · 계획(출처 없음 · 재단 열하나)은 그대로 읽힌다 */
  { const old = { scene: { ofam: 'game_cosplay', item: 'gc_corset', cosplay: { game: 'overwatch', character: 'Mercy', cut: 'corset', round: 1 } }, generation: { cosplay: { game: 'overwatch', character: 'Mercy', cut: 'corset' } } };
    assert.deepEqual(JSON.parse(JSON.stringify(C.cosplayRow(old))), { game: 'overwatch', character: 'Mercy', cut: 'corset', source: 'game' }, '옛 기록 → 게임');
    const sc = old.scene; assert(P.cosplayOutfit(sc, GCJ).startsWith(GCJ.text.assigned.replace('{character}', 'Mercy').replace('{game}', 'Overwatch').replace('{cut}', '')) && !P.cosplayModest(sc, GCJ), '옛 장면 지시문');
    const cd = C.cardOf('조조'); cd.world = 'samguk'; const pl = C.plan(cd, EIGHT, [], { seed: 4, cosplayUsed: [] }).cuts, cc = pl.find(c => c.cosplay);
    const asOld = pl.map(c => c === cc ? { ...c, item: 'gc_knit', cosplay: { game: 'overwatch', character: 'Mercy', cut: 'knit', round: 1 }, situ: undefined } : c);
    assert.deepEqual(C.check(asOld, cd, []).filter(e => /코스프레|수위/.test(e)), [], '옛 꼴 코스프레 칸(출처 없음)도 맞다'); }
}
console.log(`PASS 묶음 크기(2026-11-30): 새 판 여덟 장 · 인물 사건 한 장(${charSets} 묶음) · 옛 판 일곱 장 그대로 통과 · 인물 사건 없는 옛 묶음 맞음 · 여덟 장에 없으면 잡음 · 다 찬 옛 묶음 안 채움(${sizeNote.join(' · ') || '표본 없음'}) · 새 판 일곱 장은 계획 파일 size 8 일 때만 · casual-check.py 목록 같음`);
console.log(`PASS 구체 색(shade):표 · 머리색 갈래 읽기 · 고르게(1000번) · 덜 쓴 것 먼저 · 분홍 머리에 분홍 없음 · 묶음 안 겹침 없음 · 이어 짠 묶음 고르게 · 옛 장면 결정적 · 색 고정 · 코스프레 없음 · 쓴 수 읽기 · 여러 색 묶음(line · hues 머리색 피함 · 반반 ${globalThis.__multi}) — 수영복 표본 ${(globalThis.__swim || []).join(' ')}`);
console.log(`PASS 일상컷 묶음 계획기: ${n} 묶음(장수 ${pickKeys.length} × 세계 셋 × 씨앗 하나)이 여덟 장(인물 사건 한 장) · 묶음 규칙 · 정해 둔 세 갈래 + 자유 설계 둘(옷 자유 · 갈래 자유 — 덩어리 · 최근 장면 · 갈래 겹침 없이 · 상황 열기, 옛 여섯 장 그대로 · 일곱째 하나만)(노출 · 세계 안 · 게임 코스프레 — 게임 · 재단 · 장소 · 코스튬 줄, 상황은 일반 컷에 가끔, 새 계열 모험가 · 신화 드레이프) · 게임 코스프레 고르기(덜 쓴 게임 · 안 입은 재단 · 다 찬 게임 빠짐 · 1회차 assigned(여자 무게 2) · 2회차 again · 옛 pick 칸 그대로 · 세 공방 기록 + 예약 읽기 · --recosplay) · 옛 묶음(상황 필수 시절) 그대로 · 네 시대 · 기록 꼴, 있는 두 장 위에 세 장 · 카드 사이 안 쓴 장소 · 자세 추천 · 표정 먼저 · 세계 셋 한 번에 새 묶음(세계 · 옛 묶음 사이 같은 장면 없음) · 무기는 장신구로(부채 · 두루마리는 손에) · 시대 몫(지금 현실 둘) · 세계 안 갈래 장소 일곱 · 표정 후보(어색한 것 빼고 고르게, 문구 단서 두셋)`);
console.log('PASS 코스프레(2026-12-01): 게임 / 애니 · 만화 번갈아 · 재단 스물하나 무게(옛 수영복 셋은 기록용 — 2026-12-07) · 수위 낮춤(덮는 재단 · 상황 · 도발 · bold 없이 · text.modest) · 성인 en_adult · 상징 소품 줄 · 수영복 버전 물가 · 옛 기록 — ' + cosNote.join(' / ') + ' · 출처 표본 ' + JSON.stringify(cosSrc) + ' · 성인 코스프레 상황 ' + cosSitu);
/* 기질(2026-12-03, tools/casual-plan.cjs temperCuts — lib/temper.js · data/temper.json 네 공방 같은 사본) — 묶음 끝에 컷마다 temper(기본 · 둘째) · reaction(id · sit · lead · gap · ko · en),
   얼굴이 안 보이는 컷은 반응 없이, 자유 설계 칸(ofree)은 기질만, 묶음 안 같은 반응 없음, 표정은 묶음 규칙(check)의 표정 칸 안에서. 캐릭터만의 컷도(familiar). 기질이 없으면 계획 그대로 */
{
  const TM = C.TM, CAST = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/temper-cast.json'), 'utf8')), TREE2 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8'));
  let nr = 0, ng = 0, nown = 0, nskip = 0;
  for (const key of ['유장', '장비', ...pickKeys.slice(0, 2)]) {
    const card = C.cardOf(key), cast = TM.castOf(key);
    assert(cast && cast.base === CAST[key].base && cast.second === CAST[key].second, key + ' 기질');
    for (const w of card.worlds) {
      card.world = w;
      const res = C.plan(card, EIGHT, [], { seed: 9 });
      assert.deepEqual(C.check(res.cuts, card, []), [], key + ' ' + w + ' 반응을 적은 묶음 규칙');
      const ids = res.cuts.filter(c => c.reaction).map(c => c.reaction.id);
      assert.equal(new Set(ids).size, ids.length, key + ' ' + w + ' 같은 반응 없음');
      for (const c of res.cuts) {
        const at = key + ' ' + w + ' ' + c.n + '번 ';
        if (c.ofree) { assert(c.temper && c.temper.base === cast.base && !c.reaction, at + '자유 설계 칸은 기질만'); continue; }
        const bd = TREE2.body.find(b => b.key === c.body) || {}, hd = TREE2.head.find(h => h.key === c.head) || {};
        if (!c.event && bd.face_hidden && !hd.look_back) { assert(!c.temper && !c.reaction, at + '얼굴이 안 보이면 반응 없음'); continue; }
        assert(c.temper && c.temper.base === cast.base && c.temper.second === cast.second, at + 'temper');
        if (c.reaction === null && c.reactionWhy === 'rate') { nskip++; continue; }   /* 몫 0.7 밖(2026-12-03 2판) */
        if (c.reaction === null && c.reactionWhy === 'pose_expr') { assert(['pout', 'pout_kiss'].includes(c.expr), at + '입술 내밀기 자세 컷만 반응을 비운다'); nskip++; continue; }   /* 입술 내밀기 컷 — 표정 줄이 남게(2026-12-09 temperCuts) */
        assert(c.reaction && TM.compose(c.reaction.id) && ['base', 'second'].includes(c.reaction.lead) && typeof c.reaction.gap === 'boolean' && /[가-힣]/.test(c.reaction.ko) && !/\{hand\}|\{other\}|\{held\}/.test(c.reaction.en), at + 'reaction ' + JSON.stringify(c.reaction));
        assert(TM.forScene(c, key), at + '조립부가 그 반응을 다시 짓는다');
        if (c.event) assert(/^ev\./.test(c.reaction.sit) && !TM.compose(c.reaction.id).hands, at + '사건 컷은 몸만 된 행');
        nr++; if (c.reaction.gap) ng++;
      }
    }
    /* 캐릭터만의 컷 — 익숙한 일(familiar) */
    const w0 = card.worlds.find(w => C.ownRow(card, w));
    if (w0) { card.world = w0; const oc = C.ownCut(card, w0); C.temperCuts(key, [oc], 'own|' + key, []);
      if (oc.reaction) { assert.equal(oc.reaction.sit, 'familiar', key + ' 캐릭터만의 컷 반응 자리'); nown++; } }
  }
  /* 기질이 없으면 계획 그대로(temper · reaction 없이, 표정도 그대로) */
  { const card = C.cardOf('장비'); card.world = 'samguk'; const a = C.plan(card, EIGHT, [], { seed: 4 }); TM.use({ cast: {} }); const b = C.plan(card, EIGHT, [], { seed: 4 }); TM.use({ cast: CAST });
    assert(b.cuts.every(c => !c.temper && !c.reaction), '기질 없으면 temper · reaction 없음');
    const strip = c => { const x = { ...c }; delete x.temper; delete x.reaction; delete x.reactionWhy; delete x.expr; return x; };
    assert.equal(JSON.stringify(a.cuts.map(strip)), JSON.stringify(b.cuts.map(strip)), '기질은 계획의 다른 칸을 안 바꾼다(표정만 반응 쪽으로)'); }
  assert(nr >= 30 && nown >= 1 && nskip > 0 && nskip < nr, '기질 견본 — 반응 ' + nr + ' · 몫 밖 ' + nskip + ' · 기분 반전 ' + ng + ' · 캐릭터만의 컷 ' + nown);
  console.log('PASS 기질(2026-12-03): 반응 ' + nr + '컷 · 기분 반전 ' + ng + ' · 캐릭터만의 컷 ' + nown + ' · 자유 설계 칸 기질만 · 묶음 규칙 · 기질 없으면 계획 그대로');
}
/* 기록 읽기 구멍 막기(2026-12-17 — 일상컷 반복 줄이기 1단계 기록 참조 검증: 사본 · 요약 · 색인 폴더 · 그 날 열린 저장소만 준 목록으로 0컷 · 일부만 읽고 짠 계획이 그림 저장소에 300개 넘게 있었다).
   ① plan.json read.usage · read.cosplay 에 읽은 폴더 · 폴더마다 센 수 · 합계 ② 없는 폴더 · 일상컷 기록이 없는 폴더 · 저장소 이름 일부만이면 짤 때 멈춘다(--cosplay-usage 를 줘도) ③ 일부러 비우는 길은 none 하나 · --check 는 그대로 */
{
  const { spawnSync } = require('node:child_process'), CLI = path.join(__dirname, '../tools/casual-plan.cjs');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-read-'));
  try {
    const rec = path.join(tmp, 'records'), idx = path.join(tmp, 'usage-index'), out = path.join(tmp, 'out');
    const other = C.cardOf('장비'); other.world = 'samguk'; fs.mkdirSync(path.join(rec, '장비'), { recursive: true });
    const cuts = C.plan(other, [1, 2, 3], [], { seed: 3 }).cuts;
    for (const c of cuts) fs.writeFileSync(path.join(rec, '장비', `samguk-casual${c.n}.${C.STYLE}-ui.json`), JSON.stringify(C.record(other, 'samguk', c)));
    fs.mkdirSync(idx); fs.writeFileSync(path.join(idx, 'casual-index.json'), JSON.stringify({ '장비': { samguk: 3 } }));   /* 색인 — 기록 꼴이 아니다 */
    /* readGaps — 걸림 글 */
    assert.deepEqual(C.readGaps([rec], C.sceneFiles, 'x', '--usage'), [], '기록 폴더는 통과');
    assert(C.readGaps([path.join(tmp, 'nope')], C.sceneFiles, 'x', '--usage').some(e => /없는 폴더/.test(e)), '없는 폴더 — 멈춘다');
    assert(C.readGaps([idx], C.sceneFiles, 'x', '--usage').some(e => /일상컷 기록.*없다/.test(e)), '색인 폴더 — 「이 폴더에는 일상컷 기록이 없다」');
    assert(C.readGaps([tmp], C.sceneFiles, 'x', '--usage').some(e => /일상컷 기록.*없다/.test(e)), 'records 위 폴더(저장소 뿌리 꼴) — sceneUsage 가 못 센다');
    assert(C.readGaps(['sam-atelier-img', 'sam-atelier-img-2'].map(r => path.join(tmp, r, 'records')), () => 1, 'x', '--usage').some(e => /sam-atelier-img-3 · sam-atelier-img-4 · sam-atelier-img-5 의 기록이 목록에 없다/.test(e)), '저장소 이름 일부만 — 멈춘다');
    assert(C.readGaps([], C.sceneFiles, 'x', '--usage').length, '빈 목록 — 멈춘다');
    assert.throws(() => C.cosplayReposOk({ 'cosplay-usage': idx }), /일상컷 기록.*없다/, '--cosplay-usage 를 줘도 검사한다(전엔 건너뛰었다)');
    assert(C.cosplayReposOk({ 'cosplay-usage': rec }), '--cosplay-usage 기록 폴더는 통과');
    /* sceneUsage — 폴더마다 센 수(셀 수 없는 칸 — 쓴 횟수 꼴은 그대로) */
    const su = C.sceneUsage([rec, idx], '관우');
    assert.equal(su.cuts, 3); assert.deepEqual(su.byDir.map(x => x.cuts), [3, 0]); assert(!Object.keys(su).includes('cuts') && !Object.keys(su).includes('byDir'), 'cuts · byDir 은 셀 수 없는 칸');
    assert.equal(C.sceneUsage([rec], '장비').cuts, 0, '그 장수 기록은 안 센다');
    /* CLI — 짤 때 */
    const run = (...a) => spawnSync(process.execPath, [CLI, '관우', '--world', 'samguk', '--slots', '1', '--seed', '3', '--records', path.join(tmp, 'norec'), ...a], { encoding: 'utf8' });
    let r = run('--usage', rec, '--cosplay-usage', rec, '--pending', 'none', '--out', out);
    assert.equal(r.status, 0, '기록 폴더로 짠다 ' + r.stderr);
    const pj = JSON.parse(fs.readFileSync(path.join(out, 'plan.json'), 'utf8')), relOf = d => path.relative(path.join(__dirname, '../..'), d);
    assert.deepEqual(pj.read.usage, { dirs: [{ dir: relOf(rec), cuts: 3 }], cuts: 3 }, 'read.usage — 폴더 · 센 컷 · 합계 ' + JSON.stringify(pj.read.usage));
    assert.deepEqual(pj.read.cosplay.dirs.map(x => [x.dir, x.cuts]), [[relOf(rec), 3]], 'read.cosplay — 폴더 · 기록 수 ' + JSON.stringify(pj.read.cosplay));
    assert.equal(pj.read.cosplay.cuts, 3); assert(Number.isInteger(pj.read.cosplay.cosplay) && Number.isInteger(pj.read.cosplay.reserved), 'read.cosplay — 코스프레 줄 · 예약 수');
    r = run('--usage', idx, '--cosplay-usage', 'none');
    assert.equal(r.status, 2, '색인 폴더를 --usage 로 — 멈춘다'); assert(/이 폴더에는 일상컷 기록/.test(r.stderr), r.stderr);
    r = run('--usage', [rec, path.join(tmp, 'nope')].join(','), '--cosplay-usage', 'none');
    assert.equal(r.status, 2, '준 폴더 하나가 없으면 — 멈춘다(전엔 조용히 빼고 짰다)'); assert(/없는 폴더/.test(r.stderr), r.stderr);
    r = run('--usage', path.join(rec, '장비'), '--cosplay-usage', 'none');
    assert.equal(r.status, 2, '장수 폴더 하나(기록 꼴이 아니다) — 멈춘다');
    r = run('--usage', rec, '--cosplay-usage', idx);
    assert.equal(r.status, 2, '색인 폴더를 --cosplay-usage 로 — 멈춘다'); assert(/--cosplay-usage/.test(r.stderr), r.stderr);
    r = run('--usage', 'none', '--cosplay-usage', 'none', '--out', path.join(tmp, 'out0'));
    assert.equal(r.status, 0, '일부러 비우는 길 — none ' + r.stderr);
    const p0 = JSON.parse(fs.readFileSync(path.join(tmp, 'out0', 'plan.json'), 'utf8'));
    assert.equal(p0.read.usage, 'none'); assert.equal(p0.read.cosplay, 'none');
    /* --check — 짤 때만 거는 규칙이라 기록 폴더 하나로 그대로(저장소 · --usage 와 무관) */
    r = spawnSync(process.execPath, [CLI, '장비', '--world', 'samguk', '--check', path.join(rec, '장비'), '--usage', idx, '--cosplay-usage', idx], { encoding: 'utf8' });
    assert(r.status !== 2 && /일상컷 묶음/.test(r.stdout), '--check 는 읽기 규칙에 안 걸린다 ' + r.stderr);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log('PASS 기록 읽기(2026-12-17): read.usage · read.cosplay 폴더마다 센 수 · 없는 폴더 · 기록 없는 폴더 · 저장소 일부만 → 멈춤(--cosplay-usage 도) · none 만 비움 · --check 그대로');
}

/* ══ 일상컷 반복 줄이기(2026-12-19 — 신수 · 원소 공방에서 옮긴 다섯 단계, 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」 →
   「일전에 신수, 원소공방에 일상컷 반복을 줄이는 5단계 개선안을 도시, 삼국지, 포켓몬에도 적용해줘.」. 1단계 기록 읽기는 위 「기록 읽기」 칸) */
const T2J = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/casual-tree-v2.json'), 'utf8'));
/* 2 · 3단계 — 표 casual-variety similar_places 열쇠가 다 있는 장소 · 묶음은 둘 이상, 자세 꼴 열쇠, 위 새 묶음 — 판(vary)이 장면 컷에만 적히고 비슷한 장소 · 같은 꼴 둘 없음 · 보조 축 부딪힘 없음 ·
   되는 축은 늘 고름 · 순간은 묶음 두 장까지, 판 없는 옛 컷엔 새 규칙이 안 걸린다(같은 묶음에서 판만 지우면 걸림이 사라진다), 쏠림 상한은 무게 */
{ const places = new Set([...TREE1.places, ...(T2J.extra_places || [])].map(p => p.key)), WS = ['samguk', 'fantasy', 'mecha'];
  assert(C.VARY >= 1, '표 casual-variety version');
  const seenP = new Map();
  for (const [k, g] of Object.entries(C.SIMILAR)) {
    assert(Array.isArray(g.places) && g.places.length >= 2 && String(g.why || '').trim(), 'similar_places ' + k + ' — 둘 이상 · why');
    for (const p of g.places) { assert(places.has(p), 'similar_places ' + k + ' — 없는 장소 ' + p); assert(!seenP.has(p), 'similar_places — ' + p + ' 가 ' + seenP.get(p) + ' · ' + k + ' 둘에'); seenP.set(p, k); }
    for (const w of g.worlds || []) assert(WS.includes(w), 'similar_places ' + k + ' — 세계 ' + w);
  }
  assert(C.looksSame('bike_riverside', 'street_bike_path', 'samguk') && C.looksSame('heritage_shrine', 'heritage_guandi', 'mecha'), '강변 자전거 길 둘 · 붉은 담 사당 셋은 한 묶음');
  assert(C.looksSame('aquarium_tank', 'nation_aquarium', 'fantasy') && !C.looksSame('aquarium_tank', 'nation_aquarium', 'samguk'), '세계가 정해진 묶음은 그 세계에서만(삼국의 물고기 정원은 연못 정자)');
  assert(C.SHAPE_OF.get('rail_rear') === C.SHAPE_OF.get('rail_rear_3q') && C.SHAPE_OF.get('shush_close') === C.SHAPE_OF.get('veye_close'), '난간 뒷모습 둘 · 얼굴 옆 손 클로즈업은 같은 꼴');
  assert.notEqual(C.SHAPE_OF.get('rail_rear'), C.SHAPE_OF.get('stand_rear_env'), '난간 기대기와 그냥 서기는 다른 꼴');
  { const multi = [...C.SHAPE_MEMBERS.values()].filter(x => x.length > 1); assert(multi.length > 10 && C.SHAPE_MEMBERS.size < T2J.presets.length, '같은 꼴로 묶인 추천이 있다 ' + multi.length); }
  let filled = 0, can = 0, mo = 0, looseN = 0;
  for (const { card, world, cuts } of VARY_SEEN) {
    const sc = cuts.filter(c => !c.ofree), at = card.key + ' ' + world + ' 새 묶음';
    card.world = world;
    assert(sc.every(c => c.vary === C.VARY) && cuts.filter(c => c.ofree).every(c => !c.vary && !c.staging && !c.placeParts), at + ': 판(vary) — 장면 컷만');
    assert(cuts.filter(c => c.moment).length <= C.MOMENT_MAX, at + ': 순간은 묶음 ' + C.MOMENT_MAX + ' 장까지');
    if (sc.some(c => c.varyLoose)) { looseN++; continue; }   /* 셋째 판(풀어 짠 묶음)은 아래 규칙을 안 본다 */
    for (let i = 0; i < sc.length; i++) for (let j = i + 1; j < sc.length; j++) {
      assert(!C.looksSame(sc[i].place, sc[j].place, world), at + ': 비슷한 장소 ' + sc[i].place + ' · ' + sc[j].place);
      assert(sc[i].preset === sc[j].preset || C.shapeOfCut(sc[i]) !== C.shapeOfCut(sc[j]), at + ': 같은 자세 꼴 ' + sc[i].preset + ' · ' + sc[j].preset);
    }
    for (const c of sc) {
      assert.equal(C.auxClashFree(c), '', at + ' ' + c.n + ': 보조 축 부딪힘');
      if (c.moment) mo++;
      for (const ax of ['light', 'depth', 'spot']) { const l = C.auxCands(c, ax).filter(v => !C.auxClash({ ...c, [ax]: v }, ax)); if (!l.length || C.auxKept(c, ax) || (ax === 'depth' && (T2J.presets.find(p => p.key === c.preset) || {}).view_depth === false)) continue; can++; if (c[ax]) filled++; else assert.fail(at + ' ' + c.n + ': 되는 보조 축 ' + ax + ' 이 비었다'); }
    }
    /* 판을 지우면(옛 기록) 새 규칙이 안 걸린다 — 두 컷을 비슷한 장소로 만들어 본다 */
    const a = sc[3], b = sc[4];
    const twin = cuts.map(c => c === a ? { ...c, place: 'bike_riverside' } : c === b ? { ...c, place: 'street_bike_path' } : c);
    assert(C.check(twin, card, []).some(e => /similar_places/.test(e)), at + ': 비슷한 장소를 넣으면 잡는다');
    assert(!C.check(twin.map(c => { const { vary, staging, placeParts, ...x } = c; return x; }), card, []).some(e => /casual-variety|방향형|장소 조각/.test(e)), at + ': 판 없는 옛 컷엔 안 걸린다');
  }
  assert(filled === can && can > 30, '되는 빛 · 깊이 · 화면 자리는 늘 고른다 ' + filled + '/' + can);
  assert(looseN < VARY_SEEN.length, '풀어 짠 묶음만 있지 않다');
  assert(C.auxClash({ light: 'back', body: 'rear_3q' }) && C.auxClash({ view: 'glass', depth: 'flat' }) && C.auxClash({ light: 'dappled', weather: 'rain' }) && !C.auxClash({ light: 'side', body: 'rear_3q' }), '보조 축 부딪힘 표');
  { const fake = Array.from({ length: 5 }, (_, i) => ({ n: i + 1, posture: 'stand', support: 'none', camera: 'eye', gaze: 'camera', head: 'with_body', place: 'p' + i }));
    const p = { posture: 'stand', support: 'none', camera: 'eye', gaze: 'camera', head: 'with_body' }, q = { posture: 'sit', support: 'chair', camera: 'low', gaze: 'down', head: 'tilt' };
    const vr = C.varyRoom({ world: 'samguk' }, fake, false), ve = C.varyRoom({ world: 'samguk' }, fake, true);
    assert(vr.weight(p) < ve.weight(p) && ve.weight(p) < 1 && vr.weight(q) === 1 && vr.weight(p) > 0, '쏠림 상한 무게 ' + vr.weight(p) + ' · 필수 ' + ve.weight(p)); }
  console.log(`PASS 일상컷 반복 줄이기 2 · 3단계: 비슷한 장소 묶음 ${Object.keys(C.SIMILAR).length} · 자세 꼴 ${C.SHAPE_MEMBERS.size} · 새 묶음 ${VARY_SEEN.length}(풀어 짠 것 ${looseN}) · 되는 보조 축 ${filled}/${can} · 순간 ${mo} · 부딪힘 · 쏠림 무게`); }
/* 4단계 방향형 컷(staging 'free') — 위 새 묶음: 고정형 갈래(사건 · 운동 · 두 손 소품 동작 · 무기 손질 · 표 staging)엔 없고, 방향형 컷의 지시문은 STAGING 하나 · 손 · 다리 · 받침 줄 없음 · 「그것만 든다」 없음,
   같은 장면에서 staging 만 지우면 옛 글(손 줄) 그대로 · 고정형 한 손 소품 컷엔 「그것만 든다」 가 남는다 · 순간 글은 어느 손인지 말하지 않는다 · 쏠림 상한이 찬 값은 다시 뽑지 않는다 ·
   기질 반응이 붙은 방향형 컷도 손 좌우 · 팔 줄이 없다 · 구조형(GPT) 지시문이 MOMENT · STAGING 줄을 옮긴다 */
{ assert(C.STG && C.VARY >= 2, '표 casual-variety staging · 판 2');
  const G = (() => { const vm = require('node:vm'), ctx = { window: {}, console }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '../lib/prompt-spec.js'), 'utf8'), ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '../lib/prompt-gpt.js'), 'utf8'), ctx); return ctx.window.AtelierPromptGpt; })();
  let stg = 0, all = 0, oneProp = 0, moment = 0, rx = 0;
  for (const { card, world, cuts } of VARY_SEEN) {
    card.world = world;
    for (const c of cuts.filter(x => !x.ofree)) {
      all++; const at = card.key + ' ' + world + ' ' + c.n, u = C2T.use(T2X, c.use);
      if (c.staging) assert(C.stageable(c), at + ': 방향형은 고정형 갈래가 아닌 컷');
      if (c.event || c.sport || (u && u.hands === 'both') || C.gearCareCut(c)) assert(!c.staging, at + ': 사건 · 운동 · 두 손 소품 동작 · 무기 손질은 고정형');
      const p = C.record(card, world, c).prompt;
      if (c.staging) {
        stg++; if (/^REACTION:/m.test(p)) rx++;
        assert.equal((p.match(/^STAGING:/gm) || []).length, 1, at + ': STAGING 줄 하나');
        assert(!/^(?:RIGHT HAND|LEFT HAND|BOTH HANDS|LEGS|SUPPORT):/m.test(p), at + ': 손 · 다리 · 받침 줄 없음');
        assert(!/\bin PROP\b|\bnear arm\b|\bfar arm\b|it is all she holds|her own (?:right|left) hand|\bher (?:right|left) (?:hand|arm)\b/.test(p), at + ': 빠진 줄을 가리키는 글 · 「그것만 든다」 · 손 좌우 없음');
        if (/^MOMENT:/m.test(p)) { moment++; assert(!/^MOMENT:.*\b(?:right|left)\b/m.test(p), at + ': 순간 글에 좌우 없음'); }
        const gp = G.casual(p, {}); assert(!gp.unknown.some(l => /^(?:MOMENT|STAGING):/.test(l)), at + ': 구조형이 MOMENT · STAGING 을 옮긴다'); assert(/Staging: /.test(gp.text) && !/Held item: none/.test(gp.text), at + ': 구조형 — Staging 줄 · 「들지 않음」 없음');
        const { staging, ...fixed } = c, q = C.record(card, world, fixed).prompt;   /* 같은 장면 고정형 — 옛 글 그대로(손 줄) */
        assert(!/^STAGING:/m.test(q) && (/^(?:RIGHT HAND|LEFT HAND|BOTH HANDS):/m.test(q) || /^PROP:/m.test(q) || /^REACTION:/m.test(q)), at + ': staging 을 지우면 고정형 글');
      } else {
        assert(!/^STAGING:|^MOMENT:/m.test(p), at + ': 고정형엔 STAGING · MOMENT 없음');
        if (u && u.hands === 'one' && !c.event) { oneProp++; assert(/^PROP: with her own (?:right|left) hand .*it is all she holds/m.test(p), at + ': 고정형 한 손 소품은 「그것만 든다」 그대로'); }
      }
    }
  }
  assert(stg >= 4 && stg < all, '방향형 컷이 있다 ' + stg + '/' + all);
  { const mo = (right, left, skip) => [...P.stagingMoment(T2X, { right, left }, skip)];   /* vm 안 배열 — 밖 배열로 */
    assert.deepEqual(mo('hair_tuck', 'natural'), ['one hand tucks hair behind her ear']);
    assert.deepEqual(mo('cheek', 'chin_table'), ['the fingertips of one hand rest lightly on her cheek', 'her other hand cups her chin, that elbow resting on the table']);
    assert.deepEqual(mo('cheek', 'chin_table', ['right']), ['one hand cups her chin, that elbow resting on the table'], '반응이 맡은 손은 빼고');
    assert.deepEqual(mo('arms_crossed', 'arms_crossed'), ['her arms are folded loosely across her chest']);
    assert(/^she lifts a slim conductor's baton/.test(mo('baton_beat', 'baton_beat')[0]) && /^her hands meet before her chest/.test(mo('baoquan', 'baoquan')[0]), '좌우가 박힌 두 손 값은 표 stagingMomentEn(지휘봉 · 포권)');
    assert(/^the index and middle fingers of one hand/.test(mo('sword_finger', 'natural')[0]), '검지 · 중지(검결)도 어느 손인지 말하지 않는다');
    assert.deepEqual(mo('natural', 'down'), []); assert.deepEqual(mo('prop', 'rail'), []);
    for (const h of T2J.hands) for (const x of mo(h.key, 'natural').concat(mo('natural', h.key))) assert(!/\{side\}|\b(?:right|left)\b|^one fingertips\b|her own (?:index|thumb|hand|finger)/.test(x), '순간 글 ' + h.key + ': ' + x); }
  { const hit = VARY_SEEN.flatMap(x => x.cuts.filter(c => c.staging).map(c => ({ card: x.card, c }))).find(({ card, c }) => C.stageCombos(c, card.g).some(y => y.camera !== 'eye' && y.gaze !== 'camera' && y.head !== 'with_body'));
    assert(hit, '상한 시험 컷');
    const full = Array.from({ length: 4 }, (_, i) => ({ n: 20 + i, posture: 'sit_floor', support: 'none', body: ['front', 'front_3q', 'side', 'rear_3q'][i], head: 'with_body', camera: 'eye', gaze: 'camera', place: 'x' + i, preset: '' }));
    for (let s = 1; s <= 8; s++) { const one = { ...hit.c, staging: undefined }; C.stagize([one], full, (() => { let a = s * 7919; return () => ((a = (a * 1103515245 + 12345) % 2147483648) / 2147483648); })(), null, hit.card.g);
      assert(one.staging === 'free' && one.camera !== 'eye' && one.gaze !== 'camera' && one.head !== 'with_body', '상한이 찬 값은 다시 뽑지 않는다 ' + [one.camera, one.gaze, one.head]); } }
  { const { card, world, cuts } = VARY_SEEN.find(x => x.cuts.some(c => c.event)); card.world = world; const ev = cuts.find(c => c.event), pl = cuts.find(c => C.stageable(c));
    assert(C.check(cuts.map(c => c === ev ? { ...c, staging: 'free' } : c), card, []).some(e => /방향형/.test(e)), '사건 컷에 staging — 잡는다');
    if (pl) assert(C.check(cuts.map(c => c === pl ? { ...c, vary: 1, staging: 'free' } : c), card, []).some(e => /방향형/.test(e)), '판 1 컷에 staging — 잡는다'); }
  console.log(`PASS 일상컷 반복 줄이기 4단계 방향형 컷: ${stg}/${all} 장(순간 글 ${moment} · 기질 반응 ${rx} · 고정형 한 손 소품 ${oneProp}) — STAGING 하나 · 손 · 다리 · 받침 줄 없음 · 「그것만 든다」 없음 · 순간 글 · 쏠림 상한 거르기 · 고정형 갈래`); }
/* 5단계 장소 세부 조각 — 표 casual-variety place_parts 꼴(core · layouts 둘~셋 · details 여섯~여덟), 쉼표 · 마침표 · 대시 없는 조각, core 와 같은 이름 · 선택 요소끼리 같은 이름 없음, from 이 지금 장소 글(세계 글),
   본 글에 없는 때 · 날씨 낱말 없음, 읽히는 글자가 될 물건은 no readable · without writing · blank · plain 과 함께, 그 장소 특징은 core · implied · 조각 가운데 하나에, 조립한 줄이 낱말 몫 안에 들 수 있다.
   위 새 묶음 — 조각이 있는 장소의 판 3 컷엔 placeParts(표 그대로 · 표 차례), Place 줄은 조립한 글(조각을 지우면 본 문장 그대로) · 메아리 없음, 자세 · 사건이 기대는 특징(난간 · 가장자리 · 물)은
   그 특징 낱말이 든 조각을 늘 싣는다, 덜 쓴 조각부터, 판 2 컷 · 자유 설계 · 직업컷엔 없다 */
{ const PP = C.PARTS, band = PP.len, wc = C.wordCount, WS = ['samguk', 'fantasy', 'mecha'];
  assert(C.VARY >= C.PARTS_FROM && C.PARTS_FROM === 3 && PP.feature_words && PP.stop_words && PP.details, '판 3 · place_parts.from · feature_words · stop_words');
  const WEATHER = /\b(?:rain|rainy|snow|snowy|mist|misty|fog|foggy|frost|frosty|storm|stormy|drizzle|sunny|cloudy|overcast|puddles?)\b/gi, TIME = /\b(?:night|dusk|dawn|sunset|sunrise|evening|morning|noon|midnight|twilight|moonlit|moonlight)\b/gi;
  const TEXTY = /\b(?:signs?|signage|posters?|menus?|chalkboards?|newspapers?|labels?|labelled|maps?|charts?|banners?|scrolls?|parchments?|flags?)\b/i, NOTEXT = /no readable|without writing|blank|plain/i;
  const errs = [], ok = (c, m) => { if (!c) errs.push(m); };
  let sets = 0;
  for (const [k, ws] of Object.entries(PP.places)) for (const [w, x] of Object.entries(ws)) {
    sets++; const at = 'place_parts.' + k + '.' + w, p = C2T.place(T2X, k), { core, layouts = [], details = [], implied = [] } = x, pieces = [...layouts, ...details];
    ok(p && !p.world_place, at + ': 트리 장소가 아니다');
    ok(w === '*' || (WS.includes(w) && p && p.worlds && p.worlds[w]), at + ': 세계 열쇠(그 세계 글이 있는 장소만)');
    for (const v of w === '*' ? WS.filter(v => !(p && p.worlds && p.worlds[v])) : [w]) { ok(p && P.placeEn(p, v) === x.from, at + ': from 이 지금 장소 글과 다르다(' + v + ')'); ok(C.partsOf(k, v) === x, at + ': 계획기가 ' + v + ' 에서 이 조각을 안 쓴다'); }
    ok(String(core || '').trim() && !/[.;—]/.test(core), at + ': core(마침표 · 대시 없이)');
    ok(layouts.length >= 2 && layouts.length <= 3, at + ': layouts 둘~셋 — ' + layouts.length);
    ok(details.length >= 6 && details.length <= 8, at + ': details 여섯~여덟 — ' + details.length);
    ok(new Set([core, ...pieces]).size === pieces.length + 1, at + ': 같은 조각이 둘');
    ok(pieces.every(t => typeof t === 'string' && t.trim() && !/[,.;—]/.test(t) && !/\band$/.test(t)), at + ': 공간 구조 · 선택 요소는 쉼표 · 마침표 · 대시 없는 구절');
    const cw = new Set(C.partWords(core));
    for (const t of pieces) { const e = C.partWords(t).filter(z => cw.has(z)); ok(!e.length, at + ': core 와 같은 이름 「' + e + '」 — ' + t); }
    for (let i = 0; i < details.length; i++) for (let j = i + 1; j < details.length; j++) { const a = new Set(C.partWords(details[i])), e = C.partWords(details[j]).filter(z => a.has(z)); ok(!e.length, at + ': 선택 요소끼리 같은 이름 「' + e + '」'); }
    for (const t of [core, ...pieces]) {
      for (const m of t.match(WEATHER) || []) ok(new RegExp('\\b' + m, 'i').test(x.from), `${at}: 본 글에 없는 날씨 낱말 「${m}」 — ${t}`);
      for (const m of t.match(TIME) || []) ok(new RegExp('\\b' + m, 'i').test(x.from), `${at}: 본 글에 없는 때 낱말 「${m}」 — ${t}`);
      ok(!TEXTY.test(t) || NOTEXT.test(t), `${at}: 읽히는 글자가 될 물건엔 no readable writing — ${t}`);
    }
    for (const f of implied) ok(C.FEAT_RE[f] && (T2J.places[k] || []).includes(f), at + ': implied ' + f + ' 는 그 장소 특징 · 표 feature_words 에 있는 것');
    for (const f of (T2J.places[k] || []).filter(f => C.FEAT_RE[f])) ok(C.FEAT_RE[f].test(core) || implied.includes(f) || pieces.some(t => C.FEAT_RE[f].test(t)), at + ': 장소 특징 ' + f + ' 를 대는 조각이 없다');
    const O = wc(x.from), hi = Math.max(O * band[1], O + (PP.slack || 0)), minD = Math.min(...details.map(wc));
    ok(wc(core) + minD <= hi, `${at}: core + 가장 짧은 선택 요소가 ${wc(core) + minD} 낱말 — 위 ${hi.toFixed(1)}`);
    ok(wc(core) + Math.max(...layouts.map(wc)) + [...details].map(wc).sort((a, b) => b - a).slice(0, 4).reduce((a, b) => a + b, 0) >= O * band[0], `${at}: 다 실어도 아래 몫 ${(O * band[0]).toFixed(1)} 에 못 미친다`);
  }
  assert(!errs.length, '장소 세부 조각 ' + errs.length + ' 곳 — \n' + errs.slice(0, 40).join('\n'));
  assert(sets >= 50, '장소 세부 조각 50 곳 이상 — ' + sets);
  assert.equal(P.partsText({ core: 'a hall', layout: 'under a dome', details: ['a clock', 'benches', 'a stair'] }), 'a hall, under a dome — a clock, benches and a stair', '조립 꼴');
  assert.equal(C.partsEcho({ core: 'a room', layout: 'by the window', details: ['a tall window'] }), 'window', '메아리 잡기');
  let parted = 0, can = 0;
  for (const { card, world, cuts } of VARY_SEEN) for (const c of cuts) {
    const at = card.key + ' ' + world + ' ' + c.n, pp = c.ofree || (c.placeText || '').trim() ? null : C.partsOf(c.place, world);
    if (!pp) { assert(!c.placeParts, at + ': 조각 없는 장소 · 자유 설계 · 직업컷엔 placeParts 없음'); continue; }
    can++; assert(c.placeParts, at + ': 조각이 있는 장소 ' + c.place + ' 인데 placeParts 가 없다'); parted++;
    const x = c.placeParts, cd = { ...card, world }, p = C.record(cd, world, c).prompt, orig = pp.from;
    assert.equal(x.core, pp.core, at + ': core 는 표 그대로');
    assert(!x.layout || pp.layouts.includes(x.layout), at + ': 공간 구조는 표에서');
    assert(x.details.length >= 1 && x.details.every(d => pp.details.includes(d)) && new Set(x.details).size === x.details.length, at + ': 선택 요소는 표에서 · 겹치지 않게');
    assert.deepEqual(x.details, pp.details.filter(d => x.details.includes(d)), at + ': 선택 요소는 표 차례');
    assert.equal(C.partsEcho(x), '', at + ': 메아리 ' + JSON.stringify(x));
    const line = (/^Place: (.+)$/m.exec(p) || [])[1] || '';
    assert.equal(line, P.partsText(x), at + ': Place 줄은 조립한 글');
    const { placeParts, ...bare } = c; assert.equal(((/^Place: (.+)$/m.exec(C.record(cd, world, bare).prompt) || [])[1]), orig, at + ': 조각을 지우면 본 문장 그대로');
  }
  assert(parted === can && parted >= 6, '조각이 있는 장소의 새 컷은 다 조각 ' + parted + '/' + can);
  const card = { ...C.cardOf('관우'), world: 'samguk' }, Rn = s => { let a = s * 7919 + 1; return () => ((a = (a * 1103515245 + 12345) % 2147483648) / 2147483648); };
  const pieces = pp => [pp.layout || '', ...pp.details];
  for (let s = 1; s <= 12; s++) {
    const lean = { n: 1, vary: 3, place: 'heritage_wall', posture: 'lean_rail', support: 'none' };
    C.partize([lean], [], Rn(s), null, card);
    assert(lean.placeParts && pieces(lean.placeParts).some(d => C.FEAT_RE.rail_waist.test(d)), '난간에 기대면 난간 조각 ' + JSON.stringify(lean.placeParts));
    const edge = { n: 2, vary: 3, place: 'fx_marble_bath', posture: 'sit_edge', support: 'hip_edge' };
    C.partize([edge], [], Rn(s), null, card);
    assert(pieces(edge.placeParts).some(d => C.FEAT_RE.edge.test(d)), '걸터앉으면 가장자리 조각 ' + JSON.stringify(edge.placeParts));
  }
  { const ev = T2J.events.find(e => e.key === 'tr_beauty_fish'); assert(ev && (ev.needs_any || []).includes('shallow_water'), '연못을 들여다보는 사건(물이 필요)');
    for (let s = 1; s <= 6; s++) { const c = { n: 1, vary: 3, place: 'heritage_redcliff', posture: 'stand', support: 'none', event: ev.key }; C.partize([c], [], Rn(s), null, card);
      assert(pieces(c.placeParts).some(d => C.FEAT_RE.shallow_water.test(d)) && C.partsEcho(c.placeParts) === '', '사건이 기대는 물은 싣는다 · 메아리 없이 ' + JSON.stringify(c.placeParts)); } }
  { const pp = C.partsOf('heritage_baidi', 'samguk'), keep = pp.details.slice(2, 4);
    const usage = { place: {}, parts: Object.fromEntries(pp.details.filter(d => !keep.includes(d)).map(d => ['heritage_baidi|' + d, 9])) };
    for (let s = 1; s <= 6; s++) { const c = { n: 1, vary: 3, place: 'heritage_baidi', posture: 'stand', support: 'none' }; C.partize([c], [], Rn(s), usage, card);
      assert(keep.every(d => c.placeParts.details.includes(d)), '덜 쓴 선택 요소부터 ' + c.placeParts.details); } }
  { const a = { n: 1, vary: 2, place: 'heritage_plank', posture: 'stand' }, b = { n: 2, vary: 3, place: 'heritage_plank', posture: 'stand', placeText: 'x' };
    C.partize([a, b], [], Rn(1), null, card); assert(!a.placeParts && !b.placeParts, '판 2 · placeText 컷엔 조각 없음');
    const { card: cc, world, cuts } = VARY_SEEN.find(x => x.cuts.some(c => c.placeParts)), pc = cuts.find(c => c.placeParts); cc.world = world;
    assert(C.check(cuts.map(c => c === pc ? { ...c, vary: 2 } : c), cc, []).some(e => /장소 조각/.test(e)), '판 2 컷의 조각 — 잡는다');
    assert(C.check(cuts.map(c => c === pc ? { ...c, placeParts: { ...pc.placeParts, details: [...pc.placeParts.details, 'a, b'] } } : c), cc, []).some(e => /쉼표/.test(e)), '쉼표 든 조각 — 잡는다'); }
  console.log(`PASS 일상컷 반복 줄이기 5단계 장소 세부 조각: 표 ${sets} 곳 · 새 묶음 조각 컷 ${parted}/${can} — 꼴 · 메아리 · 특징 · 길이 · 꼭 싣는 것(자세 · 사건) · 덜 쓴 것부터 · 옛 컷 그대로`); }
