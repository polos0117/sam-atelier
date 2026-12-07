/* BEGIN generated world-wardrobe runtime */
(function(r){r.AtelierWorldWardrobePolicy={"version":1,"preserve":"Keep the original silhouette, coverage, specified materials, colours, motifs and equipment unchanged.","label":"Construction and finish","ui":{"label":"세계 의상 변형","original":"기존 설계 그대로","auto":"구성과 마감 고르기","finish":"마감만 고르기","manual":"직접 입력한 의상을 지우면 변형을 고를 수 있어요."},"options":[{"key":"robe_gore","ko":"세로 폭 연결","en":"the existing robe panels joined with long vertical seams","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","game"],"needs":["robe"],"blocks":["panel_fixed"]},{"key":"robe_diagonal","ko":"사선 폭 연결","en":"diagonal seam divisions within the existing robe panels","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","game"],"needs":["robe"],"blocks":["panel_fixed"]},{"key":"cloth_contour","ko":"곡선 패널 구성","en":"curved panel seams following the existing garment shape","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["cloth"],"blocks":["panel_fixed","seamless"]},{"key":"cloth_vertical","ko":"세로 패널 구성","en":"narrow vertical seam divisions within the existing fabric panels","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["cloth"],"blocks":["panel_fixed","seamless"]},{"key":"coat_yoke","ko":"곡선 요크 구성","en":"a curved seam-defined yoke within the existing coat","kind":"construction","slot":"panel","worlds":["steampunk","cyberpunk","solarpunk","game"],"needs":["coat"],"blocks":["panel_fixed","backless"]},{"key":"coat_side","ko":"옆판 구성","en":"long side-panel seams in the existing coat","kind":"construction","slot":"panel","worlds":["steampunk","cyberpunk","solarpunk","game"],"needs":["coat"],"blocks":["panel_fixed"]},{"key":"armour_stagger","ko":"엇갈린 장갑 배열","en":"staggered joints between the existing armour plates","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["armour"],"blocks":["panel_fixed"]},{"key":"armour_align","ko":"정렬 장갑 배열","en":"aligned joints between the existing armour plates","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["armour"],"blocks":["panel_fixed"]},{"key":"corset_channels","ko":"코르셋 채널 구성","en":"paired vertical reinforcement channels within the existing corset","kind":"construction","slot":"panel","worlds":["steampunk","fantasy","game"],"needs":["corset"],"blocks":["panel_fixed"]},{"key":"tech_curves","ko":"곡선 기술 패널","en":"curved seam divisions within existing technical fabric panels","kind":"construction","slot":"panel","worlds":["cyberpunk","solarpunk","mecha","game"],"needs":["technical","cloth"],"blocks":["panel_fixed","seamless"]},{"key":"tech_angles","ko":"각진 기술 패널","en":"angular seam divisions within existing technical fabric panels","kind":"construction","slot":"panel","worlds":["cyberpunk","solarpunk","mecha","game"],"needs":["technical","cloth"],"blocks":["panel_fixed","seamless"]},{"key":"knit_sections","ko":"니트 구획 짜임","en":"subtle directional knit sections within the existing garment","kind":"construction","slot":"panel","worlds":["solarpunk","cyberpunk","game"],"needs":["knit"],"blocks":["pattern_fixed"]},{"key":"silk_weave","ko":"비단 직조 결","en":"a more distinct weave in the existing silk","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["silk"],"blocks":["surface_fixed"]},{"key":"cloth_weave","ko":"직물 결","en":"a finer weave in the existing opaque woven fabric","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["woven"],"blocks":["surface_fixed","sheer"]},{"key":"leather_grain","ko":"가죽 결","en":"a finer grain in the existing leather","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["leather"],"blocks":["surface_fixed"]},{"key":"metal_brush","ko":"금속 가공 결","en":"fine directional brushing on existing unpolished metal surfaces","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["metal"],"blocks":["surface_fixed","gloss"]},{"key":"metal_polish","ko":"금속 광택 정돈","en":"an even polish on already polished metal surfaces","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["metal","gloss"],"blocks":[]},{"key":"lacquer_even","ko":"칠 마감 정돈","en":"an even finish on the existing lacquer","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","game"],"needs":["lacquer"],"blocks":[]},{"key":"knit_weave","ko":"기술 니트 짜임","en":"more defined stitches at the original knit gauge","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["knit"],"blocks":["pattern_fixed"]},{"key":"seam_finish","ko":"기존 솔기 마감","en":"precisely finished existing garment seams","kind":"finish","slot":"edge","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["cloth"],"blocks":["edge_fixed","seamless"]},{"key":"plate_edge","ko":"기존 장갑 테두리","en":"cleanly finished existing armour plate edges","kind":"finish","slot":"edge","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["armour"],"blocks":["edge_fixed"]},{"key":"hardware_finish","ko":"기존 금속 부품","en":"a cleaner finish on the original fittings","kind":"finish","slot":"hardware","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["hardware"],"blocks":["hardware_fixed"]},{"key":"embroider_thread","ko":"기존 자수 결","en":"finer thread definition within the original embroidery","kind":"finish","slot":"ornament","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["embroidery"],"blocks":[]},{"key":"solar_grid","ko":"태양광 직조 정돈","en":"a more precise weave around the existing solar cells","kind":"finish","slot":"surface","worlds":["solarpunk"],"needs":["solar"],"blocks":[]},{"key":"resin_finish","ko":"바이오 수지 마감","en":"an even surface on existing bio-resin parts","kind":"finish","slot":"surface","worlds":["solarpunk"],"needs":["resin"],"blocks":["surface_fixed"]}]};})(typeof window!=="undefined"?window:globalThis);
/* Optional, versioned world-costume variations. The original prompt stays byte
   identical unless a caller explicitly supplies a selection or snapshot. */
(function(root){
 'use strict';
 var P=root.AtelierWorldWardrobePolicy, copy=function(x){return JSON.parse(JSON.stringify(x));};
 function context(c){return [c.atelier,c.card,c.world,c.variant||1].join('|');}
 function section(text){
  var m=/^3[.)] [^\n]*(?:COSTUME|OUTFIT|WARDROBE|ARMOU?R)[^\n]*\n[\s\S]*?(?=^4[.)] |$(?![\s\S]))/m.exec(text);
  if(m)return {text:m[0].replace(/\s+$/,''),start:m.index};
  if (/^3[.)] /m.test(text)) return null;
  var rows=String(text).split('\n'),take=rows.filter(function(l){return /^(?:COSTUME|Costume|Outfit|SILHOUETTE|Silhouette|MECHA DETAILS|ARMOR|Armour|Armor|FORM —)/.test(l);});
  return take.length?{text:take.join('\n'),start:-1}:null;
 }
 function inspect(text,c){
  var s=section(text);if(!s)return {supported:false,tags:[],occupied:[],base:''};
  var lines=s.text.split('\n'),shape=lines.filter(function(l){return /^Silhouette:/i.test(l);}).join(' ')||s.text;
  var garment=lines.filter(function(l){return !/^(?:[345][.)]|Exposure|Colours|Colors|Signature|Weapon|Held)/i.test(l);}).join(' ').replace(/\bno [^;.,]+/gi,'');
  var tags=[],add=function(k,re,source){if(re.test((source||garment).toLowerCase()))tags.push(k);};
  add('cloth',/\b(?:robe|dress|skirt|coat|shirt|vest|jacket|tunic|cape|fabric|cloth|silk|knit|textile|bodysuit|suit|corset)\b/);
  add('robe',/\b(?:robe|kimono|hanfu|jeogori|tunic)\b/,shape);add('coat',/\b(?:coat|jacket)\b/,shape);
  add('armour',/\b(?:armou?r|plates?|pauldrons?|breastplate|lamellar|greaves)\b/,shape);
  add('corset',/\bcorset\b/,shape);add('technical',/\b(?:technical|tech|photovoltaic|solar|sensor|composite|nanofiber|polymer)\b/);
  add('silk',/\bsilk\b/);add('woven',/\b(?:woven|silk|linen|cotton|canvas|twill|denim)\b/);
  add('knit',/\b(?:knit|knitted|knitwear)\b/);add('leather',/\bleather\b/);add('metal',/\b(?:metal|steel|iron|brass|bronze|copper|titanium)\b/);
  add('gloss',/\b(?:polished|glossy|mirror|shiny)\b/);add('lacquer',/\blacquer\w*\b/);add('sheer',/\b(?:sheer|mesh|transparent|lace|tulle)\b/);
  add('hardware',/\b(?:buckles?|clasps?|rivets?|fittings?|fasteners?)\b/);add('embroidery',/\bembroider\w*\b/);
  add('solar',/\b(?:solar cells|photovoltaic)\b/);add('resin',/\bbio[- ]resin\b/);add('seamless',/\b(?:seamless|laser-cut)\b/);add('backless',/\b(?:backless|open-back)\b/);
  var fixed={panel:/\b(?:diagonal|vertical|horizontal|curved|angular|staggered|aligned|segmented|overlapping|ribbed|quilted)\b[^.;]{0,36}\b(?:panels?|plates?|seams?|scales?|joints?)\b/i,
   surface:/\b(?:brushed|engraved|hammered|embossed|matte|mirror|etched|textured)\b/i,edge:/\b(?:piping|binding|trim|edging|embroidered hem|filigree edges)\b/i,
   hardware:/\b(?:engraved|jeweled|carved|sculpted)\b[^.;]{0,24}\b(?:buckles?|clasps?|fasteners?)\b/i,pattern:/\b(?:pattern|grid|brocade|jacquard|stripes?|printed|embroidery)\b/i};
  var occupied=[];Object.keys(fixed).forEach(function(k){if(fixed[k].test(garment)){tags.push(k+'_fixed');occupied.push(k);}});
  return {supported:true,base:s.text,tags:tags,occupied:occupied,world:c.world};
 }
 function candidates(text,c){
  var a=inspect(text,c);if(!a.supported)return [];
  return P.options.filter(function(o){return o.worlds.indexOf(c.world)>=0&&a.occupied.indexOf(o.slot)<0&&(o.needs||[]).every(function(k){return a.tags.indexOf(k)>=0;})&&!(o.blocks||[]).some(function(k){return a.tags.indexOf(k)>=0;});});
 }
 function hash(s){var n=2166136261;for(var i=0;i<s.length;i++)n=Math.imul(n^s.charCodeAt(i),16777619);return n>>>0;}
 function plan(text,c,choice){
  choice=choice||'original';if(choice==='original')return null;
  var a=inspect(text,c);if(!a.supported)throw new Error('World wardrobe: no costume section');
  var pool=candidates(text,c),picked=[],seed=hash(context(c)+'|'+(c.seed||0));
  var constructions=pool.filter(function(o){return o.kind==='construction';});
  if(choice!=='finish'){
   var row=choice==='auto'?constructions[seed%Math.max(1,constructions.length)]:constructions.filter(function(o){return o.key===choice;})[0];
   if(!row&&choice!=='auto')throw new Error('World wardrobe: incompatible construction '+choice);
   if(row)picked.push(row);
  }
  var finish=pool.filter(function(o){return o.kind==='finish'&&!picked.some(function(x){return x.slot===o.slot;});});
  if(finish.length)picked.push(finish[Math.floor(seed/97)%finish.length]);
  return {version:1,context:context(c),choice:choice,base:a.base,profile:{tags:a.tags,occupied:a.occupied,world:a.world},options:copy(picked),label:P.label,preserve:P.preserve};
 }
 function valid(s,c){return !!(s&&s.version===1&&s.context===context(c)&&typeof s.base==='string'&&typeof s.label==='string'&&typeof s.preserve==='string'&&Array.isArray(s.options)&&s.options.length<=2&&s.options.every(function(o){return o&&typeof o.en==='string'&&typeof o.slot==='string';})&&new Set(s.options.map(function(o){return o.slot;})).size===s.options.length);}
 function render(text,s,c){
  if(!s)return text;if(!valid(s,c))throw new Error('World wardrobe: invalid or different character/world/design snapshot');
  var base=section(text);if(!base)throw new Error('World wardrobe: no costume section');
  var addition=s.options.length?'\n'+s.label+': '+s.options.map(function(o){return o.en;}).join('; ')+'. '+s.preserve:'';
  if(base.start>=0)return text.slice(0,base.start)+s.base+addition+text.slice(base.start+base.text.length);
  // Legacy line formats retain all unrelated lines and insert after the last costume line.
  var original=base.text.split('\n'),saved=s.base.split('\n');
  if(original.length!==saved.length)throw new Error('World wardrobe: legacy format changed');
  var i=0,out=text.split('\n').map(function(l){return original.indexOf(l)>=0?saved[i++]:l;}).join('\n');
  var last=saved[saved.length-1],at=out.lastIndexOf(last)+last.length;return out.slice(0,at)+addition+out.slice(at);
 }
 function resolve(text,c,selection){if(selection==null)return null;if(typeof selection==='string')return plan(text,c,selection);if(typeof selection!=='object')throw new Error('World wardrobe: invalid selection');return selection;}
 root.AtelierWorldWardrobe={policy:P,inspect:inspect,candidates:candidates,plan:plan,render:render,resolve:resolve,valid:valid,context:context};
 if(typeof module==='object'&&module.exports)module.exports=root.AtelierWorldWardrobe;
})(typeof window!=='undefined'?window:globalThis);
/* END generated world-wardrobe runtime */
/* 지시문 조립 — 표(lib/prompt-spec.js)와 설계표(data/sam-design.json)·화풍 판(data/style.json)으로 영어 지시문을 짓는다.
   ES 모듈도 빌드도 쓰지 않는다. window.AtelierPrompt 하나만 붙인다 — 생성기 화면·검사·허브(공방 모음)가 같이 쓴다.
   원소 공방의 lib/prompt-element.js 를 옮겼다(2026-11-02) — 층(근본·가문주·주민)이 없고 장수 한 명이 한 카드다. 카드 열쇠는 장수 이름(게임 표 그대로, 예: 관우).

   build(D, S, card, world, opts) → 지시문 글. D 는 설계표, S 는 화풍 판(style.json), card 는 장수 열쇠, world 는 세계 열쇠(samguk · fantasy · mecha),
   opts 는 { style, notes: {scene, outfit, custom}, look: {params, faceDesignOn, silhouetteOn, exposure}, shot: {scene, time, pose, expr} } — 외형 표는 lib/look-spec.js(없으면 외형 줄을 안 싣는다).
   shot.scene 은 장수의 worlds.<세계>.scenes(없으면 세력의 것) 열쇠(비우면 세계 글의 장소), time 은 T.WORLD_TIMES, pose 는 T.WORLD_POSES(비우면 카드 자세), expr 은 T.EXPRESSION_DETAIL 의 열쇠.
   buildCasual(D, S, card, scene, opts) → 일상컷 지시문(트리 버전2). scene 은 생성기의 버전2 장면, opts 는 { world, style, tree, tree2 }(표 둘).
   casualFile(card, world, style, n) · casualRecord(D, S, card, scene, opts, n) 도 같이. */
(function (root) {
  'use strict';
  var T = root.AtelierSpec;
  /* 반실사 공방 얼굴 낱말(2026-12-01 사용자 「응 고쳐서 다시 그려줘」 — 부산 스팀펑크 1안이 반실사에서 볼 통통한 앳된 얼굴로 나왔다(둥근 얼굴 · 스무 살 앳된 얼굴 · 볼 홍조 겹침)) — core 블록 뒤에 이 공방에서만 덮는다(원소 · 포켓몬은 core 그대로).
     둥근 얼굴형에서 볼 통통 · 작고 둥근 턱을 빼고, 나이 줄의 「앳된 얼굴」 을 성인 여성 얼굴로 */
  if (T && T.VOCAB_EN && T.VOCAB_EN.face_shape && T.VOCAB_EN.face_shape.round) T.VOCAB_EN.face_shape.round = "softly rounded adult face with gentle cheekbones and a defined chin";
  if (T && T.FACE_DESIGN && T.FACE_DESIGN.age && T.FACE_DESIGN.age.early_20s) T.FACE_DESIGN.age.early_20s = "AGE: early twenties — an adult face; no facial lines.";
  var WORLD_KEYS = ['samguk', 'fantasy', 'mecha'];

  function fill(t, m) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return m[k] != null ? m[k] : ''; }); }
  function trim(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function general(D, key) { return (D.generals || []).filter(function (g) { return g.key === key; })[0] || null; }
  function factionOf(D, key) { return (D.factions || []).filter(function (f) { return f.key === key; })[0] || null; }

  /* 카드 열쇠(장수 이름) → {key, tier: 'general', general, faction, role, ko, en} */
  function card(D, key) {
    var g = general(D, key); if (!g) return null;
    var f = factionOf(D, g.faction), r = (D.roles || {})[g.role];
    if (!f || !r) return null;
    /* 군웅은 무리(camp)마다 세력색 · 메카 설계가 따로 — 없으면 세력 것(사용자 2026-11-05 「군웅들도 각각 세력색을」) */
    var camp = g.camp && (f.camps || []).filter(function (x) { return x.key === g.camp; })[0] || null;
    return { key: g.key, tier: 'general', general: g, faction: f, camp: camp, role: r, roleKey: g.role, ko: g.key, en: g.en || g.key };
  }
  /* 설계표(게임 표) 차례대로 모든 장수. faction 을 주면 그 세력만 */
  function cards(D, faction) { return (D.generals || []).filter(function (g) { return !faction || g.faction === faction; }).map(function (g) { return g.key; }); }
  /* 장수는 세 세계 다 산다 */
  function worldsOf(D, key) { return card(D, key) ? (((D.vocab || {}).worlds) || WORLD_KEYS).slice() : []; }

  /* 화풍 문장 — 판에 worlds.<세계> 덧줄이 있으면 세계 그림에 붙인다(kr_mmorpg 의 무협풍 · 천상풍, 2026-11-02) */
  function styleText(S, styleKey, slot, world) {
    var st = (S && S.styles || {})[styleKey || (S && S['default'])];
    if (!st) return '';
    var v = (st.versions || []).filter(function (x) { return x.v === st.current; })[0] || (st.versions || [])[0] || {};
    var add = world && (slot || 'text') === 'text' && v.worlds && v.worlds[world];
    return (v[slot || 'text'] || '') + (typeof add === 'string' ? ' ' + add : '');
  }
  /* 판 전체(v2 의 lead · worlds.<세계>.costume · scene 을 조립기가 읽는다) */
  function styleRow(S, styleKey) {
    var st = (S && S.styles || {})[styleKey || (S && S['default'])];
    if (!st) return {};
    return (st.versions || []).filter(function (x) { return x.v === st.current; })[0] || (st.versions || [])[0] || {};
  }
  function styleVersion(S, styleKey) {
    var st = (S && S.styles || {})[styleKey || (S && S['default'])];
    return st ? st.current : '';
  }

  /* ══ 외형 ══ 설계표 장수 look(공통) ← look.worlds.<세계>(헤어·앞머리·얼굴형·눈 — 세계마다 다른 사람) + 생성기 외형 칸. 직접 고른 항목이 설계 묶음을 이긴다 */
  /* 우리 2안(2026-11-29 사용자 「A1 추천대로 … A5 1안도 남기는식으로 …」 — 같은 장수를 통째로 다르게 한 둘째 설계). 설계표 look.alt 는 look 과 같은 꼴에 2안 값만:
     alt.face · alt.silhouette(공통) · alt.worlds.<세계>.face · .silhouette · .sil(그 세계 옷 실루엣 — 1안은 장수 worlds.<세계>.sil). null 은 「1안 값을 지운다」.
     look.pick = { <세계>: 2 } 면 그 세계는 2안(없거나 1 이면 1안). 외형을 읽는 곳은 모두 lookOf · silKey 를 거쳐 고른 안을 받는다.
     다른 안을 일부러 지을 때는 designWithPick(D, 장수, 세계, 1|2) — 고른 안만 바꾼 설계표(prompt-pack · api-draw 가 두 안을 다 쓴다) */
  function hasAlt(g) { var a = ((g || {}).look || {}).alt; return !!(a && (a.face || a.silhouette || a.worlds)); }
  function variantOf(c, world) { var g = c && c.general || c, l = (g && g.look) || {}; return world && hasAlt(g) && (l.pick || {})[world] === 2 ? 2 : 1; }
  function mergeAlt(dst, src) { Object.keys(src || {}).forEach(function (k) { if (src[k] === null) delete dst[k]; else dst[k] = src[k]; }); return dst; }
  function lookOf(c, world) {
    var l = (c.general.look || {}), w = world && l.worlds && l.worlds[world] || {};
    var out = { face: Object.assign({}, l.face || {}, w.face || {}), silhouette: Object.assign({}, l.silhouette || {}, w.silhouette || {}) };
    if (variantOf(c, world) === 2) { var a = l.alt, aw = (a.worlds || {})[world] || {}; mergeAlt(mergeAlt(out.face, a.face), aw.face); mergeAlt(mergeAlt(out.silhouette, a.silhouette), aw.silhouette); }
    return out;
  }
  /* 그 세계 옷 실루엣 열쇠 — 고른 안의 것(2안이면 look.alt.worlds.<세계>.sil, 없으면 1안) */
  function silKey(c, world) {
    var g = (c && c.general) || {}, s = trim(((g.worlds || {})[world] || {}).sil);
    if (variantOf(c, world) === 2) { var a = trim((((((g.look || {}).alt || {}).worlds || {})[world]) || {}).sil); if (a) s = a; }
    return s;
  }
  /* 고른 안만 바꾼 설계표 — v 가 1 · 2 가 아니면 그대로. world 를 비우면 세 세계 다 */
  function withPick(g, world, v) {
    var l = g.look || {}, pick = Object.assign({}, l.pick || {});
    (world ? [world] : WORLD_KEYS).forEach(function (w) { pick[w] = v; });
    return Object.assign({}, g, { look: Object.assign({}, l, { pick: pick }) });
  }
  function designWithPick(D, key, world, v) {
    if (v !== 1 && v !== 2) return D;
    return Object.assign({}, D, { generals: (D.generals || []).map(function (g) { return g.key === key ? withPick(g, world, v) : g; }) });
  }
  /* 한 장수 · 세계의 우리 설계 둘(1안 · 2안 — 2안이 없으면 1안 하나) — GPT 설계 주문이 둘 다와 다르게(2026-11-29 B6) */
  function cardAt(c, world, v) { return Object.assign({}, c, { general: withPick(c.general, world, v) }); }
  function oursAll(c, world) { return [1, 2].filter(function (v) { return v === 1 || hasAlt(c.general); }).map(function (v) { return cardAt(c, world, v); }); }
  /* 열쇠 → 늘 같은 수(가문주 · 주민 외형 돌리기) */
  function hashKey(k) { var x = 0; for (var i = 0; i < String(k).length; i++) x = (x * 31 + String(k).charCodeAt(i)) % 100003; return x; }
  function en(axis, key) { return ((T.VOCAB_EN || {})[axis] || {})[key] || key || ''; }
  function isHex(v) { return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v); }
  /* 외형 칸 {열쇠: 값} → [[열쇠, 값]] — 외형 묶음(base·build·face·hair)의 값 있는 것만. 직접 입력(__custom__)은 그 글(열쇠_custom)로 */
  function identityParams(params) {
    var out = [];
    if (!T.PARAM_DEFS) return out;
    Object.keys(params || {}).forEach(function (k) {
      var d = T.PARAM_DEFS.filter(function (x) { return x.key === k; })[0], v = params[k];
      if (!d || T.IDENTITY_GROUPS.indexOf(d.group) < 0 || T.IDENTITY_EXCLUDED.indexOf(k) >= 0) return;
      if (v === '__custom__') v = trim(params[k + '_custom']);
      if (!v || v === 'AUTO') return;
      out.push([k, v]);
    });
    return out;
  }
  function chosenKeys(params) { var out = {}; identityParams(params).forEach(function (p) { out[p[0]] = 1; }); return out; }
  /* game 의 paramValues — 저장된 열쇠는 그대로, 풀이만 붙인다 */
  function paramValues(raw) {
    var out = raw.map(function (p) { return p.slice(); });
    var value = function (k) { var p = raw.filter(function (p) { return p[0] === k; })[0]; return p ? p[1] : ''; };
    var has = function (k) { return !!value(k); };
    out = out.map(function (p) {
      var guide = T.PARAM_GUIDES[p[0]] && T.PARAM_GUIDES[p[0]][p[1]];
      if (p[0] === 'hair length' && guide && T.HAIR_LENGTH_LIMITS[value('hairstyle')]) return [p[0], T.HAIR_LENGTH_LIMITS[value('hairstyle')][1]];
      if (p[0] === 'eye shape' && ((p[1] === 'large' && has('eye size')) || (p[1] !== 'large' && has('eye tilt'))) && T.EYE_CONTOURS[p[1]]) return [p[0], T.EYE_CONTOURS[p[1]]];
      if (T.COLOR_KEYS[p[0]] && isHex(p[1])) return [p[0], p[1].toUpperCase()];
      return [p[0], guide ? p[1] + ' — ' + guide[1] : p[1]];
    });
    if (has('body type')) out.push(['body scope', 'Body type sets the build; body details adjust within it. These describe anatomy beneath the costume, not costume volume.']);
    if (has('hairstyle')) out.push(['hair scope', 'Keep the cut and its fixed length; other hair settings adjust within it. Hair choices do not set ethnicity.']);
    if (T.FACE_KEYS.some(has)) out.push(['facial precedence', 'Explicit facial geometry controls the actual outline, above style, ethnicity or demeanor; shading and expression must not reshape it.']);
    if (has('facial character')) out.push(['demeanor scope', 'Facial character affects demeanor only; preserve age and geometry. Explicit scene expression takes priority.']);
    if (has('facial ethnicity')) out.push(['ethnicity scope', 'Broad ancestry cue with individual variation; preserve explicit geometry, skin tone and hair. No stereotyped features.']);
    var right = value('eye color'), left = value('second eye color');
    out = out.filter(function (p) { return p[0] !== 'second eye color'; });
    if (left && left !== right) out.push(['heterochromia', 'Character-relative right eye is ' + (right || 'one chosen primary color, different from ' + left) + '; left eye is ' + left + '. Keep the sides; do not blend colors.']);
    else if (right) out.push(['eye color consistency', 'both eyes are ' + right]);
    return out;
  }
  /* 설계의 얼굴 여섯 → FACE 줄 항목. 직접 고른 묶음·끈 경우는 빠진다 */
  function faceItems(c, look, world, lg) {
    look = look || {}; var f = lookOf(c, world).face, chosen = chosenKeys(look.params);
    if (look.faceDesignOn === false || !T.FACE_PARAM) return [];
    var base = Object.keys(T.FACE_PARAM).filter(function (k) { return f[k] && !chosen[T.FACE_PARAM[k]]; }).map(function (k) { return [k, en(k, f[k])]; });
    if (!designedFace(f)) return base.map(function (p) { return p[1]; });
    /* 얼굴 설계(2026-11-01) — 인상이 먼저, 피부 · 윤곽 · 눈(크기 · 꼬리 · 모양) · 눈썹 · 코 · 입 · 눈 색 · 표식 */
    var FD = T.FACE_DESIGN, d = function (k) { return f[k] && FD[k][f[k]] && !chosen[FD.param[k]] ? FD[k][f[k]] : ''; }, get = function (k) { var p = base.filter(function (x) { return x[0] === k; })[0]; return p ? p[1] : ''; };
    var tilt = lg && lg.eyeTilt && f.eye_tilt && lg.eyeTilt[f.eye_tilt] && !chosen[FD.param.eye_tilt] ? lg.eyeTilt[f.eye_tilt] : d('eye_tilt');   /* 2.5 API 판 — 옛 눈꼬리 글(legacy25.eyeTilt) */
    var eyes = [d('eye_size'), get('eyes')].filter(Boolean).join(' — ') + (tilt ? ', ' + tilt : '');
    /* 광대 · 눈 간격 · 눈매 디테일(2026-11-29 core v9 「나머지는 넣어줘」) — 얼굴형 뒤 · 눈 뒤에 붙는다. 없으면 그대로 */
    eyes += [d('eye_spacing'), d('eye_detail')].filter(Boolean).map(function (x) { return ', ' + x; }).join('');
    var shape = [get('face_shape'), d('cheeks')].filter(Boolean).join(', ');
    var imp = d('impression');
    var mark = f.face_shape === 'round' && f.mark === 'blush' ? '' : d('mark');   /* 둥근 얼굴 + 볼 홍조는 앳되게 겹친다 — 홍조를 뺀다(2026-12-01) */
    return [imp ? 'first impression — ' + imp : '', d('skin_tone'), shape, eyes, get('brows'), get('nose'), get('lips'), get('eye_color'), mark].filter(function (x) { return x && x !== ', '; });
  }
  function designedFace(f) { return !!(T.FACE_DESIGN && f && f.impression && T.FACE_DESIGN.impression[f.impression]); }
  /* 머리 글 조각 — 길이 · 앞머리 · 가르마(2026-11-29 사용자 「머리길이, 가르마는 설계에서 안들어갔구나」 → 「둘 다 넣어주고」, core v10).
     헤어 칸은 <헤어스타일>[, <길이>] with <앞머리>[ and <가르마>] — 빈 칸은 아무것도 안 붙인다(그린 장수 지시문은 글자 그대로).
     생성기에서 직접 고른 칸(머리 길이 · 앞머리 · 가르마)은 설계 값을 뺀다 — 앞머리를 직접 고르면 설계 가르마도 뺀다(앞머리가 가르마를 덮을 수 있다) */
  function hairDetail(s, chosen) {
    var FD = T.FACE_DESIGN || {}, PM = FD.param || {}; s = s || {}; chosen = chosen || {};
    var g = function (k) { return s[k] && FD[k] && typeof FD[k][s[k]] === 'string' && !chosen[PM[k] || k] ? FD[k][s[k]] : ''; };
    var bangs = g('bangs');
    return { length: g('hair_length'), bangs: bangs, parting: chosen[PM.bangs || 'bangs'] ? '' : g('parting') };
  }
  function hairPhrase(hair, hd) { return hair + (hd.length ? ', ' + hd.length : '') + (hd.bangs ? ' with ' + hd.bangs + (hd.parting ? ' and ' + hd.parting : '') : ''); }
  /* 설계의 실루엣 셋 → SILHOUETTE 줄 항목 */
  function silhouetteItems(c, look, world) {
    look = look || {}; var s = lookOf(c, world).silhouette, chosen = chosenKeys(look.params), out = [];
    if (look.silhouetteOn === false || !T.SIL_PARAM) return out;
    if (s.body && !chosen[T.SIL_PARAM.body]) out.push(en('body', s.body) + ' build');
    if (s.hair && !chosen[T.SIL_PARAM.hair]) out.push(hairPhrase(en('hair', s.hair), hairDetail(s, chosen)));
    if (s.hair_color && !chosen[T.SIL_PARAM.hair_color]) out.push(en('hair_color', s.hair_color));
    return out;
  }
  /* 그 장수 체형 글(세계 그림 SILHOUETTE 의 첫 칸과 같은 말) — GPT 세션 일상컷의 몸 볼륨(tools/prompt-pack.cjs). 기준 판(kv)은 SILHOUETTE 줄이 없어 여기서 */
  /* 일상컷 몸 줄(체형마다, T.CASUAL.bodyExtra) — 긴 꼴은 대문자 머리, 짧은 꼴 · 칸 꼴은 「Midriff:」 */
  function midriffLine(c, world, long) { var b = (lookOf(c, world).silhouette || {}).body, x = ((T.CASUAL || {}).bodyExtra || {})[b]; return x ? (long ? 'MIDRIFF: ' : 'Midriff: ') + x : ''; }
  /* 일상컷 체형 줄(2026-11-15). refFree — 참고 그림이 GPT 임의 설계(몸이 GPT 것)면 체형 글 없이 그림의 몸만 */
  function figureLine(c, world, long, refFree) {
    var head = long ? 'FIGURE' : 'Figure';
    if (refFree) return T.CASUAL.bodyKeepFree ? fill(T.CASUAL.bodyKeepFree, { head: head }) : '';
    var b = (lookOf(c, world).silhouette || {}).body, x = b ? en('body', b) : ''; return x && T.CASUAL.bodyKeep ? fill(T.CASUAL.bodyKeep, { head: head, body: x }) : '';
  }
  function bodyText(D, key, world) { var c = card(D, key); if (!c) return ''; var s = lookOf(c, world).silhouette; return s.body ? en('body', s.body) + ' build' : ''; }
  function ageLine(look, f) {
    var v = ((look || {}).params || {})['apparent age'];
    if (v === '__custom__') v = trim((look.params || {})['apparent age_custom']);
    /* 설계표 나이감(2026-11-01) — 모두에게 같은 「soft full cheeks · soft smile」 줄이 얼굴을 하나로 만들었다 */
    if ((!v || v === 'AUTO') && f && f.age && T.FACE_DESIGN && T.FACE_DESIGN.age[f.age]) return T.FACE_DESIGN.age[f.age];
    if (!v || v === 'AUTO') v = T.AGE_DEFAULT;
    return T.AGE_LINES ? (T.AGE_LINES[v] || ('AGE: ' + v + '.')) : '';
  }
  /* 노출 — 비우면 싣지 않는다. 과감은 세계에 제 문장이 있으면 그것(판타지·스팀펑크 — 2026-10-30), 없으면 겉옷 꼴로 공용 문장(EXPOSURE_LAYER) */
  function hash32(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  /* 메카 과감 노출 — 네 곳 가운데 장수 · 세계마다 정해진 두 곳(2026-11-08 「랜덤적으로 몇 군데만」). 열쇠 해시라 같은 장수는 늘 같은 곳 */
  function exposureOpenOf(W, key, world) {
    if (!W || !W.exposureOpen || !key) return null;
    var n = W.exposureOpenN || 2, order = W.exposureOpen.map(function (o) { return o.key; });
    var pick = W.exposureOpen.slice().sort(function (a, b) { return hash32(key + '|' + world + '|' + a.key) - hash32(key + '|' + world + '|' + b.key); }).slice(0, n);
    return pick.sort(function (a, b) { return order.indexOf(a.key) - order.indexOf(b.key); });
  }
  /* 「가슴 · 골반은 가린다」 가 세게 먹어 노출을 덮었다(사용자 2026-11-08 「중요부위 가리는걸로 수정」) — 외형 표(game 그대로 옮긴 look-spec)의 글도 나갈 때 바꾼다 */
  function intimate(t) { return String(t || '').replace(/Chest and pelvis covered/g, 'Intimate areas covered').replace(/chest and pelvis covered/g, 'intimate areas covered'); }
  function exposureLine(look, world, key) { return intimate(exposureLine0(look, world, key)); }
  function exposureLine0(look, world, key) {
    var e = T.EXPOSURE && T.EXPOSURE[(look || {}).exposure];
    if (!e) return '';
    if (typeof e === 'string') return e;
    var W = T.WORLDS.filter(function (w) { return w.key === world; })[0];
    var op = (look || {}).exposure === 'bold' ? exposureOpenOf(W, key, world) : null;
    if (op && W.exposureOpenTpl) return fill(W.exposureOpenTpl, { open: op.map(function (o) { return o.en; }).join(', and ') });
    if (W && W.exposureBold) return W.exposureBold;
    return e[T.EXPOSURE_LAYER[world]] || e.open;
  }
  /* 생성기·허브가 저장한 외형 칸을 바로잡는다 — 모르는 열쇠는 버리고, 노출은 아는 값만 */
  function normLook(raw) {
    raw = raw && typeof raw === 'object' ? raw : {};
    var out = { params: {}, faceDesignOn: raw.faceDesignOn !== false, silhouetteOn: raw.silhouetteOn !== false, exposure: T.EXPOSURE_DEFAULT || '' };
    if (T.EXPOSURE_KEYS && T.EXPOSURE_KEYS.indexOf(raw.exposure) >= 0) out.exposure = raw.exposure;
    var p = raw.params && typeof raw.params === 'object' ? raw.params : {};
    Object.keys(p).forEach(function (k) {
      var base = k.replace(/_custom$/, ''), d = (T.PARAM_DEFS || []).filter(function (x) { return x.key === base; })[0];
      if (d && typeof p[k] === 'string' && p[k]) out.params[k] = p[k];
    });
    return out;
  }

  /* 그 장수·세계의 장면 변주 — 장수가 세계 글을 덮어썼으면 장수의 scenes, 아니면 세력의 */
  function scenesOf(c, world) {
    var gw = ((c.general.worlds) || {})[world], fw = (c.faction.worlds || {})[world] || {};
    return ((gw && gw.scenes) || fw.scenes || []).slice();
  }
  function byKey(list, k) { return (list || []).filter(function (r) { return r.key === k; })[0] || null; }
  /* 실루엣 — 고른 값, 안 고르면 장수 설계값(worlds.<세계>.sil — tools/sil-spread.py 가 고르게 나눴다, 사용자 2026-11-06 「장수마다 고르게 분배하자」), 'free' 면 없음 */
  function silOf(c, world, shot) {
    var f = trim((shot || {}).frame), L = (T.SILHOUETTES || {})[world];
    if (f === 'free') return null;
    return byKey(L, f) || byKey(L, silKey(c, world));
  }
  /* 의상 디테일(2026-11-29 사용자 「… 실루엣은 아까 위에 추천한거처럼 의상디테일 칸도 넣자.」) — 고른 안의 몸 부위 디테일 둘.
     1안 worlds.<세계>.outfit_detail · 2안 look.alt.worlds.<세계>.outfit_detail(2안은 1안 것을 물려받지 않는다 — 실루엣이 달라 부딪칠 수 있다).
     싣는 것은 그 지시문의 실루엣(생성기에서 고른 것이 이긴다)과 안 부딪치고(not_with), 살이 더 드러나는 디테일(bare)은 노출이 과감일 때만. 비면 줄이 없다 */
  function detailKeys(c, world) {
    var g = (c && c.general) || {}, a = variantOf(c, world) === 2 ? (((((g.look || {}).alt || {}).worlds || {})[world]) || {}).outfit_detail : ((g.worlds || {})[world] || {}).outfit_detail;
    return Array.isArray(a) ? a.filter(Boolean) : [];
  }
  function detailRows(world) { return (T.OUTFIT_DETAILS || {})[world] || []; }
  function detailFits(d, silK, exposure) { return !!d && (!silK || (d.not_with || []).indexOf(silK) < 0) && (!d.bare || exposure === 'bold'); }
  function detailsOf(c, world, look, shot) {
    var silK = (silOf(c, world, shot) || {}).key || '', ex = (look || {}).exposure;
    return detailKeys(c, world).map(function (k) { return byKey(detailRows(world), k); }).filter(function (d) { return detailFits(d, silK, ex); });
  }
  function detailText(c, world, look, shot) { return detailsOf(c, world, look, shot).map(function (d) { return noDot(d.en); }).join('; '); }
  /* 세계 그림 칸(장면·시간대·자세·표정)을 바로잡는다 — 모르는 열쇠는 비운다 */
  function normShot(D, key, world, raw) {
    raw = raw && typeof raw === 'object' ? raw : {};
    var c = card(D, key), out = { scene: '', time: '', pose: '', expr: '', frame: '' };
    if (c && byKey(scenesOf(c, world), raw.scene)) out.scene = raw.scene;
    if (byKey(T.WORLD_TIMES, raw.time)) out.time = raw.time;
    if (byKey(T.WORLD_POSES, raw.pose)) out.pose = raw.pose;
    if (T.EXPRESSION_DETAIL && T.EXPRESSION_DETAIL[raw.expr]) out.expr = raw.expr;
    if (raw.frame === 'free' || byKey((T.SILHOUETTES || {})[world], raw.frame)) out.frame = raw.frame;   /* 실루엣 — 세계마다 제 갈래(메카 · 무협 · 판타지, 2026-11-05) · 'free' 는 실루엣 없이 */
    if (raw.wardrobe !== undefined) out.wardrobe = raw.wardrobe;
    return out;
  }

  /* 그 장수의 성정 한 줄 — 손 설계(traits.en)가 있으면 그것, 없으면 능력치에서(90 이상이 먼저, 없으면 가장 높은 것) */
  function traitsOf(c, world) {
    var g = c.general, t = trim((g.traits || {}).en), add = trim((((g.worlds || {})[world] || {}).traits || {}).en);
    if (t) return add ? t + ', ' + add : t;
    var st = g.stats || {}, keys = ['lead', 'war', 'int', 'pol'], out = [];
    keys.filter(function (k) { return st[k] >= 90; }).sort(function (a, b) { return st[b] - st[a]; }).forEach(function (k) { out.push(T.STAT_TRAITS[k].top); });
    if (!out.length) { var top = keys.slice().sort(function (a, b) { return (st[b] || 0) - (st[a] || 0); })[0]; out.push(T.STAT_TRAITS[top].mid); }
    return out.join(', ');
  }
  /* 손에 드는 그 장수의 물건 — 설계표 hold.en, 없으면 역할의 기본 물건 */
  function holdOf(c) { return trim((c.general.hold || {}).en) || trim((c.role.hold || {}).en); }
  /* 갑옷색(의상 팔레트) — 장수 몫 색(초선 연핑크, 2026-11-05)이 무리 · 세력 색을 이긴다. 그 위에 장수마다 변주(2026-11-30 「다 같은 색 장수들이 많아지면 클론 느낌이 나서」 →
     「1안에도 적용해줘」 — 고른 안의 palette_personal: 주색 자리를 세력 계열 shade 로 · 금속 자리를 metal 로 · personal accent 하나, T.PALETTE), 끝에 군웅록 덧색(거쳐 온 세력 색, 2026-11-12) */
  function paletteWords(t) { return trim(t).split(/,\s*|\s+and\s+/).map(trim).filter(Boolean); }
  function byKeyIn(list, k) { return (list || []).filter(function (x) { return x.key === k; })[0] || null; }
  function personalOf(c, world) { var l = (c.general.look || {}); return (variantOf(c, world) === 2 ? (l.alt || {}).palette_personal : l.palette_personal) || null; }
  function paletteText(c, world) {
    var g = c.general, base = trim((g.palette || {}).en) || trim(((c.camp || {}).palette || {}).en) || trim((c.faction.palette || {}).en);
    var pp = personalOf(c, world), PL = T.PALETTE || {}, F = pp && (PL.families || {})[pp.family];
    var sh = F && byKeyIn(F.shades, pp.shade), mt = F && byKeyIn(PL.metals, pp.metal), ac = F && byKeyIn(PL.accents, pp.accent);
    if (sh && mt && ac) {
      var rest = paletteWords(base).filter(function (x, i) { return i !== F.main && i !== F.metal; });
      base = fill(PL.tpl, { shade: sh.en, rest: rest.join(', '), metal: mt.en, accent: ac.en });
    }
    return base + (trim((g.palette_accent || {}).en) ? ', with small accents of ' + trim(g.palette_accent.en) : '');
  }
  /* world 를 주면 그 세계 몫 — 성정 덧줄(장수 worlds.<세계>.traits) · 세력 한자는 삼국시대만 · 글자 규칙 */
  function vars(c, world) {
    var g = c.general, f = c.faction, r = c.role;
    var m = { name_en: c.en, name_ko: g.key, role_en: r.en, faction_en: f.en, hanja: f.hanja, seal: g.seal || f.hanja, hold: holdOf(c),
      traits: traitsOf(c, world), palette: paletteText(c, world), hanja_paren: !world || world === 'samguk' ? ' (' + f.hanja + ')' : '' };
    m.title = trim((g.title || {}).en) ? ' — ' + trim(g.title.en) : '';
    m.chars = world && world !== 'samguk' ? T.CHARS.none : fill(g.seal && g.seal !== f.hanja ? T.CHARS.two : T.CHARS.one, m);   /* 판타지 · 메카 일상컷에 關 · 蜀 이 걸렸다(2026-11-02) */
    m.text_rule = fill(T.TEXT_RULE[world] || T.TEXT_RULE.samguk, m);
    return m;
  }

  /* 머리말 떼기 · 끝 점 떼기 — 구조판(v2, 2026-11-05)은 2026-11-11 사용자 「구조판은 지워줘」 로 지웠다 */
  var HEAD_RE = /^[A-Z][A-Z &\/-]*(?: \([^)]*\))?: /;
  function bare(s) { return trim(String(s || '').replace(HEAD_RE, '')); }
  function noDot(s) { return trim(s).replace(/[.;:]+$/, ''); }

  /* ══ 기준 판(format: kv, 2026-11-05 — docs/STYLE_LAB.md kv_kmmo_lock) ══ 영문 네 칸. 1절은 판 그대로, 2절은 설계표 look 을 한 세계(faceWorld) 값으로 세 세계 같게 —
     세계마다 얼굴 · 헤어가 다르면 이마가 다 드러난 메카가 따로 놀았다(맹획). 흔들리는 값(히메컷 · 울프컷 · 버튼 코 · 처진 눈 …)은 판의 swap 으로 바꿔 끼운다.
     3절은 역할의 세계 차림 + 세력(군웅은 무리) 색 · 메카 설계, 4절은 자세 · 장면 · 시간대 · 덧붙임. 글은 모두 판(data/style.json)에 */
  function denierFits(en) { var C = T.CASUAL; return !!(C.denierFit && new RegExp(C.denierFit, 'i').test(en || '') && !(C.denierSkip && new RegExp(C.denierSkip, 'i').test(en || ''))); }   /* 데니어가 닿는 옷 — 니트 · 얇은 천 · 타이츠 · 가죽 옷의 이너, 수영복 · 란제리는 빼고 */
  /* 상황 노출(2026-11-09) — 그 옷에 얹을 수 있는 상황 열쇠들(fit 에 맞고 skip 에 안 걸리는 것) */
  function situsFor(en) {
    return (T.CASUAL.situations || []).filter(function (s) { return new RegExp(s.fit || '.', 'i').test(en || '') && !(s.skip && new RegExp(s.skip, 'i').test(en || '')); }).map(function (s) { return s.key; });
  }
  function situFits(key, en) { return situsFor(en).indexOf(key) >= 0; }
  function colorFixed(en) { return !!(T.CASUAL.colorFixed && new RegExp(T.CASUAL.colorFixed, 'i').test(en || '')); }   /* 옷 이름에 색 · 무늬가 박힌 옷 — 옷 색 단계를 붙이지 않는다 */
  /* 무늬(2026-11-29 「1~5 다 해줘」 4 — 옷 꾸밈 무늬 축, 공용 모듈 patternText): 옷 색 줄에 「<색> with <무늬>」 로 엮는다(줄 수 그대로). 색 묶음이 무늬(pattern)면 없음 */
  function patWith(C, t, sc, color) { var p = C && C.patternText ? C.patternText(t, sc, sc.color || sc.ocolor) : ''; return p ? (/ with /.test(color || '') ? ' and ' : ' with ') + p : ''; }   /* 색 글에 이미 with 가 있으면(데님과 흰색) and */
  /* 구체 색(shade — 2026-11-16 사용자 「응 그렇게 진행해줘」) — 색 묶음(sc.color) 안 shade 하나의 글이 옷 줄의 {color} 자리에 들어간다(묶음 글의 「such as」 예시 나열 대신 —
     GPT 가 맨 앞 예시를 골라 분홍 · 체리 레드 · 카멜로 쏠렸다). hueOf — 영어 글(머리색)의 색상 갈래(T.CASUAL.hueRx 위에서부터 처음 걸린 것, 못 읽으면 '').
     hairHue — 그 장수 그 세계의 머리색(설계표 look — 세계 값이 이긴다) 갈래. shadeOf — 장면의 shade 가 그 묶음 것이면 그것,
     없거나 다른 묶음 것이면(옛 계획 · 생성기에서 묶음만 고른 장면) hash(seed = 카드|세계|번호)로 그 묶음 shade 하나(머리 갈래는 피함, 다 피하면 피하지 않음) — 같은 입력이면 늘 같은 색 */
  function hueOf(text) { var R = T.CASUAL.hueRx || [], s = String(text || ''); for (var i = 0; i < R.length; i++) if (new RegExp(R[i][1], 'i').test(s)) return R[i][0]; return ''; }
  /* 설계 헤어스타일 열쇠(2026-11-26 — 계획기가 짧은 머리면 긴 머리 일상컷 연출을 안 준다) */
  function hairKey(D, key, world) { var c = card(D, key); return c ? (lookOf(c, world).silhouette || {}).hair || '' : ''; }
  function hairHue(D, key, world) { var c = card(D, key); return c ? hueOf(en('hair_color', (lookOf(c, world).silhouette || {}).hair_color)) : ''; }
  function shadesOf(colorKey) { var g = byKey(T.CASUAL.colors, colorKey); return (g && g.shades) || []; }
  function shadeAuto(colorKey, seed, hue) {
    var all = shadesOf(colorKey), pool = all.filter(function (x) { return !hue || x.hue !== hue; });
    if (!pool.length) pool = all;
    return pool.length ? pool[hash32(String(seed || '')) % pool.length] : null;
  }
  function shadeSeed(key, world, n) { return [key, world, n || 1].join('|'); }
  function shadeOf(sc, seed, hue) {
    if (!sc || !byKey(T.CASUAL.colors, sc.color)) return null;
    return byKey(shadesOf(sc.color), sc.shade) || shadeAuto(sc.color, seed, hue);
  }
  function glossDefault(S, styleKey) { return trim((styleRow(S, styleKey) || {}).casualSkin); }   /* 일상컷 피부 광택 — 화풍 기본(생성기 「피부 광택」 단계의 「화풍 기본」) */
  function kvVer(S, styleKey) { var v = styleRow(S, styleKey); return v && v.format === 'kv' && v.section1 ? v : null; }
  /* kv 판의 설계 외형 글 — 얼굴 목록 · 눈 색 · 피부색 · 인상(buildKv 2절과 일상컷 얼굴 줄이 같은 글을 쓴다, 2026-11-08) */
  function kvLook(c, kv) {
    var L = lookOf(c, kv.faceWorld || 'samguk'), f = L.face, FD = T.FACE_DESIGN || {}, SW = kv.swap || {};
    var pick = function (axis, k, fromFD) { if (!k) return ''; if (SW[axis] && SW[axis][k]) return SW[axis][k]; return fromFD ? ((FD[axis] || {})[k] || '') : en(axis, k); };
    return { face: [pick('face_shape', f.face_shape), pick('cheeks', f.cheeks, 1), pick('eyes', f.eyes), pick('eye_size', f.eye_size, 1), pick('eye_tilt', f.eye_tilt, 1), pick('eye_spacing', f.eye_spacing, 1), pick('eye_detail', f.eye_detail, 1), pick('brows', f.brows), pick('nose', f.nose), pick('lips', f.lips), pick('mark', f.mark, 1)].filter(Boolean).join(', '),
      eyes: pick('eye_color', f.eye_color), skin: pick('skin_tone', f.skin_tone, 1), impression: pick('impression', f.impression, 1) };
  }
  function buildKv(D, S, key, world, opts, kv, c) {
    var g = c.general, m = vars(c, world), look = normLook(opts.look), shot = normShot(D, key, world, opts.shot), notes = opts.notes || {};
    var L = lookOf(c, kv.faceWorld || 'samguk'), f = L.face, sl = L.silhouette, FD = T.FACE_DESIGN || {}, SW = kv.swap || {};
    var pick = function (axis, k, fromFD) { if (!k) return ''; if (SW[axis] && SW[axis][k]) return SW[axis][k]; return fromFD ? ((FD[axis] || {})[k] || '') : en(axis, k); };
    var face = [pick('face_shape', f.face_shape), pick('cheeks', f.cheeks, 1), pick('eyes', f.eyes), pick('eye_size', f.eye_size, 1), pick('eye_tilt', f.eye_tilt, 1), pick('eye_spacing', f.eye_spacing, 1), pick('eye_detail', f.eye_detail, 1), pick('brows', f.brows), pick('nose', f.nose), pick('lips', f.lips), pick('mark', f.mark, 1)].filter(Boolean).join(', ');
    var hc = pick('hair_color', sl.hair_color), HM = kv.hairMute;   /* 머리색만 저채도(v3, 사용자 「머리색만 채도를 낮게」) — 「vivid magenta」 같은 낱말이 1절 줄을 이겼다 */
    if (HM && hc) hc = HM.prefix + hc.replace(new RegExp(HM.drop, 'gi'), '');
    var hd = hairDetail(sl, chosenKeys(look.params)), hs = pick('hair', sl.hair), bg = pick('bangs', sl.bangs, 1);   /* 길이 · 가르마(2026-11-29) — 비면 그대로 */
    var hair = [hc, hs && hd.length ? hs + ', ' + hd.length : hs, bg && hd.parting ? bg + ' and ' + hd.parting : bg].filter(Boolean).join(', ');
    var ek = shot.expr || (f.expr && T.EXPRESSION_DETAIL[f.expr] ? f.expr : '');
    var extra = paramValues(identityParams(look.params)).map(function (p) { return p[0] + ': ' + p[1]; });
    var wto = byKey(T.WORLD_POSES, shot.pose) ? null : worldTemperOf(c), TMk = root.AtelierTemper, kvFace = function (x) { return wto && TMk.stripFace ? TMk.stripFace(x, wto.r.row.trait) : x; };   /* 4판 — 기질 세계컷이면 어긋나는 눈 말을 뺀다 */
    var s2 = fill(kv.s2, { NAME: String(c.en).toUpperCase(), name_en: c.en, name_ko: g.key, title: trim((g.title || {}).en) || c.role.en, traits: noDot(m.traits),
      age: f.age && FD.age && FD.age[f.age] ? kv.ageHead + bare(FD.age[f.age]) : '', face: kvFace(face), impression: kvFace(pick('impression', f.impression, 1)), expr: ek ? noDot(T.EXPRESSION_DETAIL[ek]) : kv.exprDefault,
      skin: pick('skin_tone', f.skin_tone, 1), hair: hair, eyes: pick('eye_color', f.eye_color), body: en('body', sl.body) + (kv.bodyTail || ''), look_extra: extra.length ? kv.lookHead + extra.join('; ') + '.' : '' });
    var gw = (g.worlds || {})[world] || {}, fw = (c.faction.worlds || {})[world] || {};
    var cr = ((kv.costumeRole || {})[c.roleKey] || {})[world];   /* v6 — 역할 × 세계 의상을 판의 긴 문장으로(장수 덮어쓰기가 먼저) */
    var costume = trim(gw.costume) || trim(cr) || trim(((c.role.worlds || {})[world] || {}).en);
    (kv.costumeSwap || []).forEach(function (r) { costume = costume.split(r[0]).join(r[1]); });
    var design = world === 'mecha' ? trim(gw.design) || trim(((c.camp || {}).mecha || {}).design) || trim(fw.design) : '';
    costume = noDot(costume) + (design ? fill(kv.mechaFrame, { design: noDot(design) }) : '.');
    var mf = silOf(c, world, shot);
    var ex = look.exposure && (kv.exposureAlways || look.exposure !== T.EXPOSURE_DEFAULT) ? exposureLine(look, world, key) : '';   /* v4 — 기본 노출(과감)도 싣는다. v1~v3 은 기본이면 뺐다(사용자 「볼륨감이랑 의상 노출정도」 가 옛 판보다 약했다) */
    var kdt = detailText(c, world, look, shot);   /* 의상 디테일(2026-11-29) — 실루엣 칸 뒤 한 마디, 비면 그대로 */
    var s3 = fill(kv.s3, { genre: (kv.genre || {})[world] || world, costume: costume, silhouette: (mf ? fill(kv.silhouetteHead, { sil: noDot(mf.en) }).replace(kdt ? 'design the details freely' : '\u0000', 'design the rest freely') : '') + (kdt ? ' Costume details: ' + kdt + '.' : ''), palette: m.palette, traits: noDot(m.traits),
      hold: noDot(worldTemperHold(wto, m.hold)) + ((worldRow(world) || {}).sigForm ? ', ' + worldRow(world).sigForm : ''), exposure: ex ? ' ' + ex : '', outfit: trim(notes.outfit) ? kv.noteHead + trim(notes.outfit) : '' });
    var po = byKey(T.WORLD_POSES, shot.pose), scn = byKey(scenesOf(c, world), shot.scene) || scenesOf(c, world)[0], tm = byKey(T.WORLD_TIMES, shot.time);
    var bg = noDot(scn ? scn.en : (trim(gw.en) || trim(fw.en))) + (trim(notes.scene) ? '; ' + noDot(notes.scene) : '');
    var wtp = po ? '' : worldTemperPose(c, false, kv.poseDefault);   /* 기질 세계컷(2026-12-03) */
    var s4 = fill(kv.s4, { pose: po ? noDot(po.en) : wtp ? noDot(wtp.charAt(0).toUpperCase() + wtp.slice(1)) : kv.poseDefault, bg: bg, time: tm ? fill(kv.timeHead, { time: noDot(bare(tm.en)) }) : '', custom: trim(notes.custom) ? kv.noteHead + trim(notes.custom) : '' });
    var out = [fill(kv.head, { name_en: c.en }), kv.section1, s2, s3 + (kv.sectionGap ? '\n\n' : '\n') + s4].join('\n\n');
    (kv.outSwap || []).forEach(function (r) { out = out.split(r[0]).join(r[1]); });   /* 판이 다른 이름의 칸을 쓸 때 — 공용 줄 속 칸 이름을 바꿔 적는다(kv_jp_mobile, 2026-11-06) */
    return out;
  }

  /* 짧은 세계 그림(사용자 2026-11-08 「화풍글 다 축소판으로 해주고, mmorpg cg를 공방 기본키로」 — 조조 · 손권 · 장료 · 유비 시험).
     화풍 단락은 shortStyle(줄인 화풍 글). 설계 값은 줄 꼴 판으로 지은 긴 지시문에서 칸만 뽑는다 — 장수 · 세계 · 고른 외형 · 장면 · 덧붙임이 긴 판과 같다.
     꼭 남기는 줄: 전설(칭호 속 남성 특징을 여성 버전으로 — 손권 「purple beard」 가 수염으로 나왔다) · 수염 없음 · 세계 경계(판타지 · 메카에 동양 건축 · 한자 없음) · 구도(판타지가 혼자 커졌다).
     판(style.json) 꼭대기 worldShort 가 켜면 모든 화풍, 판에 worldShort: false 면 그 화풍만 긴 꼴 */
  function worldShortOn(S, styleKey) { var row = styleRow(S, styleKey) || {}; return row.worldShort === false ? false : !!(row.worldShort || (S && S.worldShort)); }
  function buildWorldShort(D, S, key, world, opts, c) {
    var WS = T.WORLD_SHORT, isLine = function (k) { return S && S.styles && S.styles[k] && !kvVer(S, k); };
    var ref = isLine(opts.style || S['default']) ? (opts.style || S['default']) : ['kr_promo_hikey', 'kr_mmorpg'].concat(Object.keys(S.styles || {})).filter(isLine)[0];
    var t = build(D, S, key, world, Object.assign({}, opts, { style: ref, _long: true }));
    var L = t.split('\n'), line = function (h) { var l = L.filter(function (x) { return x.indexOf(h) === 0; })[0]; return l ? trim(l.slice(h.length)) : ''; };
    var first = function (x) { var i = x.indexOf('. '); return i > 0 ? x.slice(0, i + 1) : x; };
    var concept = line('CONCEPT:'), title = (concept.match(/ — ([^.]+?)\. Reimagined/) || [])[1] || '';
    var face = line('FACE —'), fi = face.indexOf('first impression — '), fe = face.indexOf('. Whatever');
    var world0 = line(T.WORLDS.filter(function (w) { return w.key === world; })[0].head.trim()), wdesc = first(world0);
    var cm = world0.match(/COSTUME \([^)]*\): ([^.]+)\./) || world0.match(/built as ([^;]+);/);
    /* 무기의 세계 꼴은 설명까지(룬 · 마법 빛 · 에너지 날 — 사용자 2026-11-09 GPT 설계에서 찾고 「응 그것도 같이 고쳐줘」, 전엔 ':' 앞에서 잘랐다) */
    var sig = line('SIGNATURE ITEM:'), hold = sig.split(' — ')[0], form = (sig.split(' — ')[1] || '').split('. She holds')[0];
    /* 의상 디테일(2026-11-29)은 싣지 않는다 — 짧은 꼴은 2026-11-10 칸 꼴로 바뀐 뒤 쓰는 화풍이 없고(판 sections 를 끈 사본에서만), 낱말 한도 780 이 빠듯하다 */
    var osil = first(line('OUTFIT SILHOUETTE:')), pal = (line('FACTION —').match(/Palette: ([^.]+)\./) || [])[1] || '';
    var ex = L.filter(function (x) { return /^EXPOSURE \(/.test(x); })[0] || '';
    var shot = normShot(D, key, world, opts.shot), po = byKey(T.WORLD_POSES, shot.pose);
    var row = styleRow(S, opts.style), out = [
      fill(WS.head, { name_en: c.en, title: title, age: first(line('AGE:')).replace(/\.$/, '') }),
      'Style: ' + shortStyle(S, opts.style),
      'Her: ' + (fi >= 0 ? face.slice(fi + 19, fe > 0 ? fe : undefined) : face) + '. ' + line('SILHOUETTE:'),
      WS.face || '',   /* 얼굴 비율(2026-11-09) */
      line('TRAITS of') ? 'Her legend: ' + line('TRAITS of').replace(/^[^:]+:\s*/, '') : '',
      'Outfit: ' + (cm ? cm[1] : '') + (osil ? ' — ' + osil.replace(/\.$/, '') : '') + '; colours ' + pal + '.' + (ex ? ' ' + ex.replace(/Chest and pelvis covered/g, 'Intimate areas covered') : ''),
      hold ? 'She holds ' + hold + (form && !/in the form this WORLD/.test(form) ? ', ' + form : '') + '.' : '',
      'Pose: ' + noDot(po ? po.en : worldTemperPose(c, false, WS.pose) || WS.pose) + '.' + (line('EXPRESSION:') ? ' Expression: ' + first(line('EXPRESSION:')) : ''),
      'Setting: ' + wdesc + (line(T.SCENE_HEAD.trim()) ? ' This card: ' + line(T.SCENE_HEAD.trim()) : '')];
    var tm = byKey(T.WORLD_TIMES, shot.time); if (tm) out.push(tm.en);
    var notes = opts.notes || {}; T.NOTES.forEach(function (f) { var v = trim(notes[f.id]); if (v) out.push(f.head + v); });
    out.push(WS.composition, trim(row.worldLight) || WS.light, fill(WS.end, { guard: WS.guard[world] || '' }));
    return out.filter(Boolean).join('\n\n');
  }
  /* 칸 꼴 정리판(2026-11-10, T.SECTIONS) — 설계 값은 줄 꼴 긴 지시문에서 칸만 뽑아 다섯 칸으로 다시 묶는다. 화풍 문단은 shortStyle.
     판 꼭대기 sections 가 켜면 짧은 판이던 화풍이 모두 이 꼴. 2.5 글 판(legacy25) · 긴 꼴로 둔 판(worldShort/casualShort false)은 그대로 */
  function sectionsOn(S, styleKey, kind) {
    var row = styleRow(S, styleKey) || {};
    if (!T.SECTIONS || row.sections === false || row.legacy25) return false;
    if (kind === 'casual' && row.casualLegacy) return false;   /* 일상컷만 2.5 글 긴 꼴(화풍공방 시험 꼴 — kr_drawn_rim_dewy, 2026-11-11) */
    if (!(row.sections || (S && S.sections))) return false;
    return kind === 'casual' ? casualShortOn(S, styleKey) : worldShortOn(S, styleKey);
  }
  /* 칸 꼴의 「직접 고른 외형」 한 줄 — 긴 꼴 IDENTITY 칸과 같은 값(나이는 Age 줄) — 원소 공방과 같은 꼴(2026-11-11) */
  function chosenLook(look) {
    var values = paramValues(identityParams((normLook(look) || {}).params)).filter(function (p) { return p[0] !== 'apparent age'; });
    return values.length ? 'Chosen look (overrides the automatic look): ' + values.map(function (p) { return p[0] + ': ' + p[1]; }).join('; ') + '.' : '';
  }
  function buildWorldSections(D, S, key, world, opts, c) {
    /* 칸 머리 · 해부 줄은 core 칸 틀(AtelierSpec.CORE_FRAME, 화풍공방 core v4~)에서 — 공방들이 같은 틀을 쓴다(2026-11-11 3단계). 없으면 제 표 */
    var CF = T.CORE_FRAME, hd = function (k, o) { return CF && CF[k] ? fill(CF[k], o || {}) : fill(T.SECTIONS.world[k], o || {}); };
    var SE = T.SECTIONS, W = SE.world, isLine = function (k) { return S && S.styles && S.styles[k] && !kvVer(S, k) && !styleRow(S, k).legacy25; };
    var ref = isLine(opts.style || S['default']) ? (opts.style || S['default']) : ['kr_promo_hikey', 'kr_mmorpg'].concat(Object.keys(S.styles || {})).filter(isLine)[0];
    var long = function (w) { return build(D, S, key, w, Object.assign({}, opts, { style: ref, _long: true })).split('\n'); };
    var L = long(world), LF = SE.faceWorld && SE.faceWorld !== world && worldsOf(D, key).indexOf(SE.faceWorld) >= 0 ? long(SE.faceWorld) : L;   /* 얼굴 · 머리는 faceWorld 의 것(우선 세 세계 같게) */
    var lineOf = function (A, h) { var l = A.filter(function (x) { return x.indexOf(h) === 0; })[0]; return l ? trim(l.slice(h.length)) : ''; };
    var line = function (h) { return lineOf(L, h); }, first = function (x) { var i = x.indexOf('. '); return i > 0 ? x.slice(0, i + 1) : x; };
    var concept = line('CONCEPT:'), title = (concept.match(/ — ([^.]+?)\. Reimagined/) || [])[1] || '';
    var face = lineOf(LF, 'FACE —'), fi = face.indexOf('first impression — '), fe = face.indexOf('. Whatever');
    var wr = T.WORLDS.filter(function (w) { return w.key === world; })[0], world0 = line(wr.head.trim());
    var wdesc = trim(world0.split(/ (?:COSTUME \(|MECHA DESIGN:)/)[0]);
    var cm = world0.match(/COSTUME \([^)]*\): ([^.]+)\./) || world0.match(/built as ([^;]+);/), fr = world0.match(/FACTION FRAME: ([^.]+)\./);
    var sig = line('SIGNATURE ITEM:'), hold = sig.split(' — ')[0], form = (sig.split(' — ')[1] || '').split('. She holds')[0];
    if (/in the form this WORLD/.test(form)) form = '';
    form = form.replace(': ', ' — ').split(' and no ')[0];   /* 금지 꼬리(「and no wood, silk tassels …」)는 5칸의 세계 경계가 맡는다 */
    var sil = noDot(first(line('OUTFIT SILHOUETTE:') || line('MECHA SILHOUETTE:'))), pal = (line('FACTION —').match(/Palette: ([^.]+)\./) || [])[1] || '';
    var ex = (L.filter(function (x) { return /^EXPOSURE \(/.test(x); })[0] || '').replace(/^EXPOSURE/, 'Exposure').replace(' Nothing slipped off.', '').replace(/Chest and pelvis covered/g, 'Intimate areas covered');
    ((W.exposeFix || {})[world] || []).forEach(function (r) { ex = ex.split(r[0]).join(r[1]); });   /* 칸 꼴에서만 노출 글 고쳐 쓰기(감사 S6) */
    var shot = normShot(D, key, world, opts.shot), po = byKey(T.WORLD_POSES, shot.pose), tm = byKey(T.WORLD_TIMES, shot.time);
    var wtp = po ? '' : worldTemperPose(c, true, W.poseDefault);   /* 기질 세계컷(2026-12-03) — 표의 꼬리 없이(낱말 한도 930) */
    var one = line('ONE FIGURE ONLY.'), rule = trim((one.split('no frame border. ')[1] || ''));
    var row = styleRow(S, opts.style), notes = opts.notes || {}, expr = line('EXPRESSION:');
    var p1 = [hd('s1'), shortStyle(S, opts.style), row.worldFace || W.face, row.worldStyleAfter || ''];   /* 판 몫 얼굴 비율 줄 · 피부 줄(화풍공방 시험 꼴, 2026-11-11) */
    var p2 = [hd('s2'), fill(W.age, { age: noDot(first(lineOf(LF, 'AGE:'))).split(';')[0] }), fill(W.look, { face: noDot(fi >= 0 ? face.slice(fi + 19, fe > 0 ? fe : undefined) : face) }).replace(/:\s*\.$/, '.'),   /* 얼굴을 끄면 「…facial hair: .」 이 남던 것 — 수염 없음 규칙은 남긴다(2026-11-11) */
      fill(W.body, { silhouette: lineOf(LF, 'SILHOUETTE:') }), chosenLook(opts.look),   /* 직접 고른 외형 — 칸 꼴에서 빠지던 것(2026-11-11) */ expr ? fill(W.expr, { expr: noDot(first(expr)) }) : '',
      line('TRAITS of') ? fill(W.legend, { traits: line('TRAITS of').replace(/^[^:]+:\s*/, '') }) : '', hd('anatomy')];
    var p3 = [CF && CF.s3 ? fill(CF.s3, { costume: 'COSTUME AND EQUIPMENT', genre: wr.en }) : fill(W.s3, { genre: wr.en }), fill(W.costume, { costume: (W.costumeHead[world] || '') + noDot(cm ? cm[1] : ''), dress: W.dress[world] || '' }) + (trim(((row.worlds || {})[world] || {}).costume) ? ' ' + trim(row.worlds[world].costume) : ''),   /* 화풍 판의 세계 몫 의상 문장(있을 때만) */
      sil ? fill(line(T.DETAIL_HEAD.trim()) && W.silhouetteDet ? W.silhouetteDet : W.silhouette, { sil: sil }) : '', line(T.DETAIL_HEAD.trim()) && W.details ? fill(W.details, { details: noDot(line(T.DETAIL_HEAD.trim())) }) : '', fill(W.colours, { palette: pal }) + (fr ? fill(W.frame, { design: noDot(fr[1]) }) : ''),
      hold ? fill(W.item, { hold: hold, form: form ? ', ' + noDot(form) : '' }).replace(wtp ? 'She holds it at full scale: one whole object, drawn once, held in front of or beside her body;' : '\u0000', 'Full scale: one whole object, drawn once;') : '', ex];   /* 기질 자세가 물건을 어떻게 · 어디 쥐는지(grip)를 정하면 「그것을 든다 · 앞이나 옆에」 는 뺀다(낱말 한도 930) */
    var p4 = [hd('s4'), fill(W.worldLine, { world: wdesc }), line(T.SCENE_HEAD.trim()) ? fill(W.place, { scene: line(T.SCENE_HEAD.trim()) }) : '', tm ? tm.en : '',
      line('MOOD:') ? fill(W.mood, { mood: line('MOOD:') }) : '', fill(W.pose, { pose: noDot(po ? po.en.replace(/;\s*$/, '') : wtp || W.poseDefault) }), trim(row.worldLight), W.composition];
    T.NOTES.forEach(function (f) { var v = trim(notes[f.id]); if (v) p4.push(f.head + v); });
    var p5 = [hd('s5'), fill(W.end, { text_rule: rule, guard: W.guard[world] || '' }), (row.avoid || []).length ? (CF && CF.avoid ? fill(CF.avoid, { list: row.avoid.join(', ') }) : 'Avoid: ' + row.avoid.join(', ') + '.') : ''];
    return [fill(row.worldHead || W.head, { name_en: c.en, title: title })].concat([p1, p2, p3, p4, p5].map(function (p) { return p.filter(Boolean).join('\n'); })).join('\n\n');
  }
  function buildCasualSections(S, opts, c, wr, t, sc, m, close, key, aspect) {
    var C = root.AtelierCasualTreeV2, CL = T.CASUAL, SH = CL.short, K = T.SECTIONS.casual, row = styleRow(S, opts.style);
    var ex = SH.expose[((sc.axes || {}).skin_exposure) || 'bold'] || SH.expose.bold;
    var evS = eventRow(t, sc), free = isFree(sc), det = casualDetailsV2(sc, t, m, cosplayData(opts)).filter(function (l) { return !/^(?:overall_intensity|skin_exposure):/.test(l); }).map(function (l) {
      if (/^Outfit: /.test(l) && !free) return l.replace(/\.?\s*$/, '') + ', ' + ex + ', ' + SH.body + '.';
      if (/^EXPRESSION: /.test(l)) { var i = l.indexOf('. '); return i > 0 ? l.slice(0, i + 1) + (evS ? CL.eventExpr : '') : l; }   /* 사건 컷은 「분명하게」 꼬리(2026-11-29) */
      return l;
    });
    if (evS && evS.world) det.push(fill(CL.eventAround, { world: evS.world }));
    /* 자유 설계 컷은 덩어리를 장면 칸에 통째로, 옷 칸엔 노출 · 몸 줄만 */
    var outfit = free ? ['Outfit fit: ' + ex + ', ' + SH.body + '.'] : det.filter(function (l) { return /^(?:Outfit|COSPLAY SIGNATURE): /.test(l); }), scene = free ? det : det.filter(function (l) { return !/^(?:Outfit|COSPLAY SIGNATURE): /.test(l); });   /* 상징 소품 줄은 옷 칸에(2026-12-01) */
    var cos = isCosplay(sc), p2 = [K.s2, K.clothes, K.pose].concat(outfit, cos ? [cosplayWords(SH.cosplay, sc, cosplayData(opts))] : []);   /* 게임 코스프레 컷 — 코스튬 줄, 무기 장신구 · 전설 줄 없이(2026-11-15) */
    var mid = midriffLine(c, wr.key); if (mid) p2.push(mid);   /* 슬림 근육형 식스팩(2026-11-12) */
    if (isWeapon(m.hold) && !cos && !gearCare(t, sc)) {
      var forms = SH.charmForms, h = 2166136261, k = [key, wr.key, sc.place, sc.item, sc.frame].join('|');
      for (var i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      p2.push(fill(SH.charm, Object.assign({}, m, { form: sc.charm && forms.indexOf(sc.charm) >= 0 ? sc.charm : forms[h % forms.length] })));
    }
    if (m.traits && !cos) p2.push(fill(SH.legend, m));
    var p3 = [K.s3], wp = det.some(function (l) { return l.indexOf(CL.worldPlace) >= 0; }), era = C.era(t, sc.era);
    if (wp && era) p3.push(casualEraLine(c, era, m, wr.key, t, sc.place));
    p3 = p3.concat(scene);
    if (close && !free) p3.push('Framing: ' + T.CROP_EDGE[trim(sc.frame)] + '.');
    var gl = byKey(CL.glosses, sc.gloss); if (gl) p3.push(gl.en);
    if (trim(row.casualLight)) p3.push(trim(row.casualLight));
    var fig = figureLine(c, wr.key, false, opts.refFree);   /* 체형 줄 — KEEP 칸 identity 다음(2026-11-15) */
    return [fill(K.head, Object.assign({}, m, { output: outputLine(aspect) })), [K.s1, K.identity].concat(fig ? [fig] : [], [fill(K.render, { style: shortStyle(S, opts.style) })]).join('\n'), p2.join('\n'), p3.join('\n'), [K.s4, creatureEnd(t, sc, K.end)].join('\n')].join('\n\n');
  }
  /* GPT 임의 설계 주문(2026-11-09) — 줄 꼴 긴 지시문에서 누구 · 전설 · 세계만 뽑고, 나머지는 GPT 가 정한다(T.WORLD_FREE) */
  /* 우리 설계의 얼굴 · 머리 — 설계표 외형(그 세계 덮어쓰기까지)을 영어 낱말로(2026-11-18 세계컷 GPT 설계안 — GPT 설계가 우리 두 장과 얼굴 · 외곽이 겹치지 않게) */
  function oursLook(c, world) {
    var l = lookOf(c, world), f = l.face || {}, h = l.silhouette || {};
    var face = [f.face_shape && en('face_shape', f.face_shape), f.eyes && en('eyes', f.eyes), f.brows && en('brows', f.brows)].filter(Boolean).join(', ');
    var hair = [h.hair && en('hair', h.hair), h.bangs && ((T.FACE_DESIGN || {}).bangs || {})[h.bangs]].filter(Boolean).join(', ');
    return [face ? 'face — ' + noDot(face) : '', hair ? 'hair — ' + noDot(hair) : ''].filter(Boolean).join('; ');
  }
  /* 설계 요약(2026-11-18 세계컷 GPT 설계안 3단계) — 우리 설계의 얼굴형 · 눈 · 눈썹 · 표정 · 머리 · 실루엣 열쇠와 그 영어 한 줄. 비슷한 등록작 찾기(tools/design-near.cjs)가 쓴다 */
  function designKeys(c, world) {
    var l = lookOf(c, world), f = l.face || {}, h = l.silhouette || {};
    return { face_shape: f.face_shape || '', eyes: f.eyes || '', brows: f.brows || '', expr: f.expr || '', hair: h.hair || '', sil: silKey(c, world) };
  }
  function designSummary(c, world) {
    var k = designKeys(c, world), sil = silOf(c, world), x = function (v) { return String(v || '').replace(/_/g, ' '); };
    return ['face — ' + noDot(en('face_shape', k.face_shape)), 'eyes and brows — ' + noDot([en('eyes', k.eyes), en('brows', k.brows)].filter(Boolean).join(', ')),
      'expression — ' + x(k.expr), 'hair — ' + noDot(en('hair', k.hair)), 'costume — ' + (sil ? noDot(String(sil.en).split(' — ')[0]) : x(k.sil))].join('; ');
  }
  /* ══ 칸 채우기 세계컷 GPT 설계(2026-11-18) ══ 우리 설계 지시문(build)에서 헤어스타일 · 실루엣 글 자리를 칸으로 비우고, 디자인 아이디어 줄 · 서는 법 · 배경 줄을 더한다.
     얼굴 · 표정 줄은 맡은 쪽이 고쳐도 되고, 나머지 줄은 글자 그대로. 판마다 줄 꼴이 달라(칸 꼴 「Body and hair:」 · 줄 꼴 「SILHOUETTE:」) 줄 이름이 아니라 글 자체를 찾는다 */
  var FILL_HAIR = '[HAIRSTYLE: …]', FILL_HCOL = '[HAIR COLOUR: …]', FILL_SIL = '[COSTUME SILHOUETTE: …]', FILL_BODY = '[BUILD: …]', FILL_IDEA = 'Design idea: …', FILL_STANCE = 'Stance and hands: …', FILL_SET = 'Setting detail: …', FILL_DET = '[COSTUME DETAILS: …]';
  var FILL_FREE = /^(Face —[^:]*:|FACE —[^:]*:|Face:|FACE:|Expression:|EXPRESSION:)/;
  /* 얼굴 여덟 칸(2026-11-19 사용자 「같아도 되고 달라도 된다고 했더니 거의 같게 그리는거 같아 … 얼굴까지 우리거랑 다르게 … GPT A랑 B가 또 다르게」 → 「Face 쪽은 다 다르게로 하자」).
     Face 줄을 칸 여덟로 — 칸마다 우리 목록(우리 것 뺌)에서 글 그대로, 두 GPT 설계도 칸마다 서로 다르게. 웃는 입은 목록에 넣지 않는다.
     2026-11-29(사용자 「B8 넣어줘 · B9 체형만 꼭 바꾸게」) — 광대 · 눈 간격 · 눈매 디테일 칸 셋을 더하고(core v9), 목록은 우리 1안 · 2안의 값을 다 뺀다(B6).
     피부색 · 눈 색은 「우리 것 그대로도 된다」(FACE_KEEP — 목록에 우리 것도 있다, 두 GPT 설계끼리도 같아도 된다) */
  var FACE_SLOTS = [['impression', 'IMPRESSION'], ['skin_tone', 'SKIN TONE'], ['face_shape', 'FACE SHAPE'], ['eyes', 'EYE SHAPE'], ['eye_color', 'EYE COLOUR'], ['brows', 'BROWS'], ['nose', 'NOSE'], ['lips', 'LIPS'],
    ['cheeks', 'CHEEKS'], ['eye_spacing', 'EYE SPACING'], ['eye_detail', 'EYE DETAIL']];
  var FACE_NO = { lips: ['wide_smile'], face_shape: ['baby_face'], eye_color: ['honey', 'gold'] },   /* 아기 얼굴형은 이 공방에서 뺐다(2026-12-01 「아기얼굴형은 도시랑 삼국지에선 빼자」 — 어휘 core 엔 남는다).
       눈 색은 가장 노란 꿀빛 · 금빛을 GPT 목록에서 뺀다(2026-12-02 「눈 색에 노란색이 왜 이렇게 많은거 같아?」 — 목록 노란 계열 호박 · 담갈 둘뿐, 갈색 다섯) — 우리 것이면 그대로 둘 수 있게 남긴다 */
    FACE_LINE = /^(Face —[^:]*:|FACE —[^:]*:|Face:|FACE:)/, FACE_KEEP = { skin_tone: 1, eye_color: 1 }, FACE_FD = { impression: 1, skin_tone: 1, cheeks: 1, eye_spacing: 1, eye_detail: 1 };
  var faceTok = function (lab) { return '[' + lab + ': …]'; };
  function slotTab(k) { return FACE_FD[k] ? ((T.FACE_DESIGN || {})[k] || {}) : ((T.VOCAB_EN || {})[k] || {}); }
  function faceText(k, v) { var tab = slotTab(k); return v && typeof tab[v] === 'string' ? noDot(tab[v]) : ''; }
  function uniq(a) { var seen = {}; return a.filter(function (x) { if (!x || seen[x]) return false; seen[x] = 1; return true; }); }
  function faceOpts(c, world) {
    var f = (lookOf(c, world) || {}).face || {}, both = oursAll(c, world).map(function (x) { return lookOf(x, world).face || {}; }), out = {};
    FACE_SLOTS.forEach(function (sl) {
      var k = sl[0], tab = slotTab(k), ours = faceText(k, f[k]), mine = uniq(both.map(function (b) { return faceText(k, b[k]); }));
      var all = uniq(Object.keys(tab).filter(function (x) { return typeof tab[x] === 'string' && tab[x] && ((FACE_NO[k] || []).indexOf(x) < 0 || (FACE_KEEP[k] && mine.indexOf(noDot(tab[x])) >= 0)); }).map(function (x) { return noDot(tab[x]); }));
      var list = FACE_KEEP[k] ? all : all.filter(function (x) { return mine.indexOf(x) < 0; });
      if (!list.length) list = all.filter(function (x) { return x !== ours; });   /* 둘 다 빼면 비는 칸(눈 간격 — 값이 둘)은 지시문의 우리 것만 뺀다 */
      out[k] = { label: sl[1], ours: ours, mine: mine, keep: !!FACE_KEEP[k], list: list };
    });
    return out;
  }
  var SLOTS = {};
  function slotTable() { if (!SLOTS[FILL_HAIR]) { SLOTS[FILL_HAIR] = 'hair'; SLOTS[FILL_HCOL] = 'hcol'; SLOTS[FILL_SIL] = 'sil'; SLOTS[FILL_BODY] = 'body'; SLOTS[FILL_DET] = 'det'; FACE_SLOTS.forEach(function (sl) { SLOTS[faceTok(sl[1])] = 'face_' + sl[0]; }); } return SLOTS; }
  var escRe = function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  function slotSplit() { return new RegExp('(' + Object.keys(slotTable()).map(escRe).join('|') + ')'); }
  function hasSlot(tl) { return slotSplit().test(tl); }
  function slotRe(tl, keys) { var ST = slotTable(); return new RegExp('^' + tl.split(slotSplit()).map(function (x) { if (ST[x]) { keys.push(ST[x]); return '(.+?)'; } return escRe(x); }).join('') + '$'); }
  /* 칸 목록 — 실루엣(역할 묶음) · 체형 · 머리색은 우리 1안 · 2안 것을 다 뺀다(2026-11-29 B6 · B7 · B9 — 체형도 꼭 다르게, 머리색은 낱말 전부에서 · 우리 것 빼고). 둘 다 빼면 빌 때만 지시문의 우리 것만 */
  function fillOpts(c, world, opts) {
    var l = lookOf(c, world), h = l.silhouette || {}, s = silOf(c, world), all = oursAll(c, world);
    var hs = all.map(function (x) { return lookOf(x, world).silhouette || {}; }), sils = uniq(all.map(function (x) { return silKey(x, world); }));
    var pool = ((T.SIL_POOLS || {})[c.general.role] || {})[world], SL = (T.SILHOUETTES || {})[world] || [];
    var inPool = function (x) { return !pool || pool.indexOf(x.key) >= 0; };
    var list = SL.filter(function (x) { return inPool(x) && sils.indexOf(x.key) < 0; }).map(function (x) { return noDot(x.en); });
    if (!list.length) list = SL.filter(function (x) { return inPool(x) && (!s || x.key !== s.key); }).map(function (x) { return noDot(x.en); });
    var V = T.VOCAB_EN || {}, bodyT = function (k) { return en('body', k) + ' build'; }, hcT = function (k) { return noDot(en('hair_color', k)); };
    var bodyMine = uniq(hs.map(function (x) { return x.body ? bodyT(x.body) : ''; })), hcMine = uniq(hs.map(function (x) { return x.hair_color ? hcT(x.hair_color) : ''; }));
    var bodies = uniq(Object.keys(V.body || {}).map(bodyT)).filter(function (x) { return bodyMine.indexOf(x) < 0; });
    var hcols = uniq(Object.keys(V.hair_color || {}).map(hcT)).filter(function (x) { return hcMine.indexOf(x) < 0; });
    var hd = hairDetail(h, {});   /* 우리 길이 · 가르마 글 — 헤어 칸이 같이 비운다(2026-11-29) */
    /* 의상 디테일 칸(2026-11-29) — 목록은 그 세계 표(노출을 낮추면 살이 더 드러나는 것은 뺀다), 우리 짝은 1안 · 2안(열쇠 둘을 | 로) */
    var ex = (opts && opts.look && T.EXPOSURE_KEYS && T.EXPOSURE_KEYS.indexOf(opts.look.exposure) >= 0) ? opts.look.exposure : T.EXPOSURE_DEFAULT;
    var detRows = detailRows(world).filter(function (d) { return !d.bare || ex === 'bold'; });
    var detPairs = uniq(all.map(function (x) { var k = detailKeys(x, world).slice().sort(); return k.length === 2 ? k.join('|') : ''; }));
    var detOurs = uniq(all.map(function (x) { return detailKeys(x, world).map(function (k) { var d = byKey(detailRows(world), k); return d ? noDot(d.en) : ''; }).filter(Boolean).join('; '); }));
    var silList = SL.filter(function (x) { return list.indexOf(noDot(x.en)) >= 0; }).map(function (x) { return x.key; });
    return { det: detailText(c, world, { exposure: ex }, {}), detRows: detRows, detPairs: detPairs, detOurs: detOurs, silKeys: silList, hlen: hd.length, parting: hd.parting, hair: h.hair ? en('hair', h.hair) : '', hairs: uniq(hs.map(function (x) { return x.hair ? en('hair', x.hair) : ''; })), bangs: h.bangs ? (((T.FACE_DESIGN || {}).bangs || {})[h.bangs] || '') : '', sil: s ? noDot(s.en) : '', list: list,
      body: h.body ? bodyT(h.body) : '', bodyMine: bodyMine, bodies: bodies, hcol: h.hair_color ? en('hair_color', h.hair_color) : '', hcolMine: hcMine, hcols: hcols };   /* 체형 칸(2026-11-18 사용자 「피부랑 체형까지는 바꿈 허용해줘」 → A 「우리 체형 목록 안에서만」, 2026-11-29 B9 「체형만 꼭 바꾸게」 — 우리 것 뺌) */
  }
  /* 다른 세계의 우리 설계(1안 · 2안) — 헤어스타일 · 얼굴 칸 글(2026-11-29 B6 — 세계 사이 겹침 규칙에 우리 설계도 넣는다) */
  function oursElsewhere(c, world) {
    var out = [];
    WORLD_KEYS.filter(function (w) { return w !== world; }).forEach(function (w) {
      oursAll(c, w).forEach(function (x, i) { var lk = lookOf(x, w), f = lk.face || {}, face = {};
        FACE_SLOTS.forEach(function (sl) { face[sl[0]] = faceText(sl[0], f[sl[0]]); });
        out.push({ world: w, tag: 'ours ' + (i + 1), hair: lk.silhouette.hair ? en('hair', lk.silhouette.hair) : '', face: face }); });
    });
    return out;
  }
  function worldFillTemplate(D, S, key, world, opts) {
    var c = card(D, key); if (!c) return '';
    var o = fillOpts(c, world, opts), t = build(D, S, key, world, Object.assign({}, opts, { shot: {}, notes: {} })), low = t.toLowerCase();
    [T.DETAIL_HEAD, 'Costume details: '].forEach(function (h) { var di = o.det ? t.indexOf(h + o.det) : -1; if (di >= 0) { t = t.slice(0, di + h.length) + FILL_DET + t.slice(di + h.length + o.det.length); low = t.toLowerCase(); } });   /* 우리 의상 디테일 → [COSTUME DETAILS: …](2026-11-29) */
    for (var bi = o.body ? t.indexOf(o.body) : -1; bi >= 0; bi = t.indexOf(o.body, bi + 1)) if (bi === 0 || !/[A-Za-z-]/.test(t[bi - 1])) { t = t.slice(0, bi) + FILL_BODY + t.slice(bi + o.body.length); low = t.toLowerCase(); break; }   /* 우리 체형 글 → [BUILD: …] */
    var hci = o.hcol ? t.indexOf(o.hcol) : -1;   /* 우리 머리색 글 → [HAIR COLOUR: …](2026-11-29 B7 「고정 해제」 — 도시 공방 꼴) */
    if (hci >= 0) { t = t.slice(0, hci) + FILL_HCOL + t.slice(hci + o.hcol.length); low = t.toLowerCase(); }
    var i = o.hair ? low.indexOf(o.hair.toLowerCase()) : -1;
    if (i >= 0) { var end = i + o.hair.length; if (o.hlen && t.indexOf(', ' + o.hlen, end) === end) end += 2 + o.hlen.length;   /* 우리 길이 · 가르마도 칸 안으로(2026-11-29) */
      if (o.bangs) { var j = t.indexOf(o.bangs, end); if (j >= 0 && j - end <= 12) { end = j + o.bangs.length; if (o.parting && t.indexOf(' and ' + o.parting, end) === end) end += 5 + o.parting.length; } } t = t.slice(0, i) + FILL_HAIR + t.slice(end); }
    var k = o.sil ? t.indexOf(o.sil) : -1;
    if (k >= 0) t = t.slice(0, k) + FILL_SIL + t.slice(k + o.sil.length);
    var L = t.split('\n');
    var ffi = L.findIndex(function (x) { return FACE_LINE.test(x); });   /* Face 줄 → 얼굴 칸(2026-11-19 여덟 · 2026-11-29 열하나) */
    if (ffi >= 0) L[ffi] = L[ffi].match(FACE_LINE)[1] + ' ' + FACE_SLOTS.map(function (sl) { return faceTok(sl[1]); }).join('; ') + '.';
    else L.splice(1, 0, 'Face: ' + FACE_SLOTS.map(function (sl) { return faceTok(sl[1]); }).join('; ') + '.');
    if (i < 0) { var fi = L.findIndex(function (x) { return FILL_FREE.test(x); }); L.splice(fi >= 0 ? fi + 1 : 1, 0, 'Hairstyle: ' + FILL_HAIR + '.'); }
    if (hci < 0 && o.hcol) { var hi = L.findIndex(function (x) { return x.indexOf(FILL_HAIR) >= 0; }); L.splice(hi >= 0 ? hi + 1 : 1, 0, 'Hair colour: ' + FILL_HCOL + '.'); }
    var si = L.findIndex(function (x) { return x.indexOf(FILL_SIL) >= 0; });
    if (si < 0) { L.push('Costume silhouette: ' + FILL_SIL + '.'); si = L.length - 1; }
    var dli = L.findIndex(function (x) { return x.indexOf(FILL_DET) >= 0; });   /* 우리 디테일이 없는 지시문(그린 장수 1안)은 실루엣 줄 뒤에 칸 한 줄 */
    if (dli < 0) { L.splice(si + 1, 0, 'Costume details: ' + FILL_DET + '.'); dli = si + 1; }
    L.splice(Math.max(si, dli) + 1, 0, FILL_IDEA);
    var pi = L.findIndex(function (x) { return /^(Pose:|POSE:|OUTPUT:)/.test(x); });
    L.splice(pi >= 0 ? pi + 1 : L.length, 0, FILL_STANCE, FILL_SET);
    return L.join('\n');
  }
  /* 채운 글이 틀을 지켰나 — 틀린 것 목록(빈 목록이면 통과). other — 다른 GPT 설계 글(둘이 헤어스타일 · 실루엣이 달라야 한다) */
  /* 검사 말은 낱말 표(lib/prompt-spec.js WORLD_FREE.msg)에서 — 화면 코드에 한글을 두지 않는다(tests/words.cjs) */
  var FM = function (k) { return ((T.WORLD_FREE || {}).msg || {})[k] || k; };
  function worldFillErrors(D, S, key, world, filled, opts, other) {
    opts = opts || {};
    var c = card(D, key); if (!c) return [FM('no_card')];
    var o = fillOpts(c, world, opts), errs = [], got = {};
    var T0 = worldFillTemplate(D, S, key, world, opts).split('\n').map(trim).filter(Boolean);
    var F = String(filled || '').split('\n').map(trim).filter(Boolean);
    if (!F.length || !/^SUMMARY:\s*\S/.test(F[0])) errs.push(FM('no_summary')); else F = F.slice(1);
    var esc = function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    var j = 0;
    for (var i = 0; i < T0.length; i++) {
      var tl = T0[i], fl = F[j];
      if (tl === FILL_STANCE || tl === FILL_SET) { var pre = tl.split(':')[0] + ':'; if (fl && fl.indexOf(pre) === 0) { if (/…/.test(fl)) errs.push(pre + FM('slot_empty')); j++; } continue; }
      if (fl == null) { errs.push(FM('line_missing') + tl.slice(0, 60)); continue; }
      if (tl === FILL_IDEA) { if (!/^Design idea:\s*\S/.test(fl) || /…/.test(fl)) errs.push(FM('idea_empty')); else got.idea = fl; j++; continue; }
      if (hasSlot(tl)) {
        var keys = [], m = slotRe(tl, keys).exec(fl);
        if (!m) errs.push(FM('outside_changed') + tl.slice(0, 60)); else keys.forEach(function (k, n) { got[k] = trim(m[n + 1]); });
        j++; continue;
      }
      var fm = FILL_FREE.exec(tl);
      if (fm) { if (fl.indexOf(fm[1]) !== 0) errs.push(FM('line_head') + tl.slice(0, 40)); j++; continue; }
      if (fl !== tl) errs.push(FM('line_changed') + tl.slice(0, 60)); j++;
    }
    if (j < F.length) errs.push(FM('line_added') + F[j].slice(0, 60));
    if (got.hair != null) { var gh = got.hair.toLowerCase(); if (/…/.test(gh) || !gh) errs.push(FM('hair_empty')); else o.hairs.forEach(function (h) { if (gh.indexOf(h.toLowerCase()) >= 0) errs.push(FM('hair_same') + h + ')'); }); }   /* 우리 1안 · 2안 둘 다와 다르게(2026-11-29 B6) */
    if (got.body != null && o.bodies.indexOf(trim(got.body)) < 0) errs.push(FM('body_off') + got.body.slice(0, 60));
    if (got.hcol != null) { if (!trim(got.hcol) || /…/.test(got.hcol)) errs.push(FM('hcol_empty')); else if (o.hcols.indexOf(noDot(got.hcol)) < 0) errs.push(FM('hcol_off') + got.hcol.slice(0, 60)); }
    if (got.sil != null && o.list.indexOf(noDot(got.sil)) < 0) errs.push(FM('sil_off') + got.sil.slice(0, 60));
    var gotDet = detPick(o, got.det);   /* 의상 디테일 칸(2026-11-29) — 둘 · 목록 글 그대로 · 부위가 다르게 · 고른 실루엣과 안 부딪치게 · 우리 짝 아님 */
    if (got.det != null) {
      if (!gotDet || gotDet.texts.length !== 2) errs.push(FM('det_empty'));
      else {
        gotDet.rows.forEach(function (r, n) { if (!r) errs.push(FM('det_off') + gotDet.texts[n].slice(0, 60)); });
        if (gotDet.rows[0] && gotDet.rows[1]) {
          if (gotDet.rows[0].part === gotDet.rows[1].part) errs.push(FM('det_part'));
          var gsk = got.sil != null ? ((T.SILHOUETTES[world] || []).filter(function (x) { return noDot(x.en) === noDot(got.sil); })[0] || {}).key : ((silOf(c, world) || {}).key);
          gotDet.rows.forEach(function (r) { if (gsk && (r.not_with || []).indexOf(gsk) >= 0) errs.push(FM('det_sil') + noDot(r.en).slice(0, 60)); });
          if (o.detPairs.indexOf(gotDet.pair) >= 0) errs.push(FM('det_ours'));
        }
      }
    }
    var fo = faceOpts(c, world);   /* 얼굴 칸 — 목록 글 그대로(우리 것 뺌 — 피부색 · 눈 색은 우리 것도 된다), 두 설계도 칸마다 다르게(2026-11-19 · 11-29) */
    FACE_SLOTS.forEach(function (sl) { var v = got['face_' + sl[0]]; if (v == null) return;
      if (!trim(v) || /…/.test(v)) errs.push(sl[1] + FM('slot_empty')); else if (fo[sl[0]].list.indexOf(noDot(v)) < 0) errs.push(FM('face_off') + sl[1] + ': ' + v.slice(0, 50)); });
    if (other) { var e2 = worldFillPicks(D, S, key, world, other, opts); if (got.hair && e2.hair && got.hair.toLowerCase() === e2.hair.toLowerCase()) errs.push(FM('two_hair')); if (got.sil && e2.sil && noDot(got.sil) === noDot(e2.sil)) errs.push(FM('two_sil'));
      if (got.hcol && e2.hcol && noDot(got.hcol) === noDot(e2.hcol)) errs.push(FM('two_hcol')); var d2 = detPick(o, e2.det); if (gotDet && d2 && gotDet.pair && gotDet.pair === d2.pair) errs.push(FM('two_det')); if (got.body && e2.body && trim(got.body) === trim(e2.body)) errs.push(FM('two_body'));
      FACE_SLOTS.forEach(function (sl) { var a = got['face_' + sl[0]], b = e2['face_' + sl[0]]; if (!FACE_KEEP[sl[0]] && fo[sl[0]].list.length > 1 && a && b && noDot(a) === noDot(b)) errs.push(FM('two_face') + sl[1]); }); }   /* 목록에 하나만 남는 칸(눈 간격 — 값이 둘)은 두 설계가 같아도 된다(2026-11-30 사용자 「눈 간격때문에 삼국지 공방 gpt 생성 6번 이미지를 안만드네」) */
    /* 다른 세계의 우리 설계(1안 · 2안, 2026-11-29 B6) — 헤어스타일이 같거나 얼굴 칸 넷 이상 같으면 */
    oursElsewhere(c, world).forEach(function (x) {
      var tag = x.world + ' ' + x.tag;
      if (got.hair && x.hair && got.hair.toLowerCase().indexOf(x.hair.toLowerCase()) >= 0) errs.push(FM('ours_hair') + tag);
      var same = FACE_SLOTS.filter(function (sl) { var a = got['face_' + sl[0]]; return a && x.face[sl[0]] && noDot(a) === x.face[sl[0]]; }).map(function (sl) { return sl[1]; });
      if (same.length >= 4) errs.push(FM('ours_face') + tag + ' (' + same.join(', ') + ')');
    });
    /* 다른 세계 GPT 설계(opts.prior — [{ world, tag, text }], 2026-11-27 「3가지 세계에서 겹치지 않게」 → 「얼굴 조합만 다르게」) — 헤어스타일 · 실루엣이 같거나 얼굴 여덟 칸 중 넷 이상 같으면 */
    (opts.prior || []).forEach(function (pr) {
      if (!pr || pr.world === world || !pr.text) return;
      var e3 = worldFillPicks(D, S, key, pr.world, pr.text, opts), tag = pr.world + (pr.tag ? ' ' + pr.tag : '');
      if (got.hair && e3.hair && got.hair.toLowerCase() === e3.hair.toLowerCase()) errs.push(FM('world_hair') + tag);
      if (got.sil && e3.sil && noDot(got.sil) === noDot(e3.sil)) errs.push(FM('world_sil') + tag);
      var same = FACE_SLOTS.filter(function (sl) { var a = got['face_' + sl[0]], b = e3['face_' + sl[0]]; return a && b && noDot(a) === noDot(b); }).map(function (sl) { return sl[1]; });
      if (same.length >= 4) errs.push(FM('world_face') + tag + ' (' + same.join(', ') + ')');
    });
    return errs;
  }
  /* 채운 디테일 칸 글 → { texts, rows, pair } (빈 칸 · 안 채운 칸이면 null) */
  function detPick(o, v) {
    if (v == null || !trim(v) || /…/.test(v)) return null;
    var texts = String(v).split(';').map(noDot).filter(Boolean), rows = texts.map(function (x) { return o.detRows.filter(function (d) { return noDot(d.en) === x; })[0] || null; });
    return { texts: texts, rows: rows, pair: rows.every(Boolean) ? rows.map(function (d) { return d.key; }).sort().join('|') : '' };
  }
  /* 채운 글에서 헤어스타일 · 실루엣 칸 값 */
  function worldFillPicks(D, S, key, world, filled, opts) {
    var T0 = worldFillTemplate(D, S, key, world, opts || {}).split('\n').map(trim), F = String(filled || '').split('\n').map(trim), out = {};
    var esc = function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    T0.forEach(function (tl) {
      if (!hasSlot(tl)) return;
      var keys = [], re = slotRe(tl, keys);
      F.forEach(function (fl) { var m = re.exec(fl); if (m) keys.forEach(function (k, n) { out[k] = trim(m[n + 1]); }); });
    });
    return out;
  }
  /* 머리 갈래(2026-11-26 — WORLD_FREE.fill.family, 네 공방 같은 꼴) — 세계마다 둘, 우리 설계 머리가 든 갈래는 뺀다. 설계 1 · 2 는 다른 갈래.
     2026-11-27 사용자 「gpt 설계가 3가지 세계에서 겹치지 않게 해줘」 — 세 세계 여섯 장을 한꺼번에 나눈다: 앞 세계가 쓴 갈래는 뒤 세계에 안 준다(갈래가 모자라면 그때만 다시 쓴다) */
  function hairFamilyPlan(D, key) {
    var F = T.WORLD_FREE.hairFamilies || [], n = F.length, c = card(D, key), out = {}; if (n < 3 || !c) return out;
    var h = 0; for (var q = 0; q < String(key).length; q++) h = (h * 31 + String(key).charCodeAt(q)) % 100003;
    var used = [];
    worldsOf(D, key).forEach(function (w) {
      var ours = oursAll(c, w).map(function (x) { return (lookOf(x, w).silhouette || {}).hair; }), skip = F.map(function (f) { return ours.some(function (o) { return f.keys.indexOf(o) >= 0; }); }), got = [];   /* 우리 1안 · 2안의 갈래는 다 뺀다(2026-11-29) */
      for (var pass = 0; pass < 2 && got.length < 2; pass++)
        for (var k = 0; k < n && got.length < 2; k++) { var j = (h + k * 3) % n; if (!skip[j] && got.indexOf(j) < 0 && (pass || used.indexOf(j) < 0)) got.push(j); }   /* 3 칸씩 건너 — 8 과 서로소라 갈래를 다 돈다 */
      used = used.concat(got);
      if (got.length === 2) out[w] = [F[got[0]], F[got[1]]];
    });
    return out;
  }
  /* 다른 세계 GPT 설계(opts.prior — [{ world, tag, text }])의 칸 값 한 줄씩(주문 prior 줄) */
  function priorLines(D, S, key, world, prior, opts) {
    return (prior || []).filter(function (pr) { return pr && pr.world !== world && pr.text; }).map(function (pr) {
      var g = worldFillPicks(D, S, key, pr.world, pr.text, opts), ok = function (v) { return v && !/…/.test(v) ? v : ''; }, face = FACE_SLOTS.map(function (sl) { return ok(g['face_' + sl[0]]); }).filter(Boolean);   /* 안 채운 칸은 안 보인다 */
      return pr.world + (pr.tag ? ' ' + pr.tag : '') + ' — hairstyle ' + (ok(g.hair) || '?') + '; silhouette ' + (ok(g.sil) ? noDot(g.sil) : '?') + (face.length ? '; face ' + face.map(noDot).join(', ') : '');
    });
  }
  /* 디테일 목록 — 부위마다 번호 매긴 글, 실루엣 목록(위 번호)과 부딪치는 것은 (not with N) */
  function detLists(o, world) {
    return ((T.OUTFIT_PARTS || {})[world] || []).map(function (p) {
      var rows = o.detRows.filter(function (d) { return d.part === p.key; }); if (!rows.length) return '';
      return p.en + ' — ' + rows.map(function (d, i) { var nw = o.silKeys.map(function (k, j) { return (d.not_with || []).indexOf(k) >= 0 ? j + 1 : 0; }).filter(Boolean);
        return (i + 1) + ') ' + noDot(d.en) + (nw.length ? ' (not with ' + nw.join(', ') + ')' : ''); }).join('; ');
    }).filter(Boolean).join(' | ');
  }
  function buildWorldFree(D, S, key, world, opts) {
    opts = opts || {};
    var WF = T.WORLD_FREE, FL = WF.fill, c = card(D, key); if (!c) return '';
    if (!FL) return buildWorldFreeOld(D, S, key, world, opts);
    var o = fillOpts(c, world, opts), traits = traitsOf(c, world), tpl = worldFillTemplate(D, S, key, world, opts);
    var num = function (a) { return a.map(function (x, i) { return (i + 1) + ') ' + x; }).join('; '); };
    var hairOurs = uniq(oursAll(c, world).map(function (x) { var s = lookOf(x, world).silhouette || {}; return [s.hair ? en('hair', s.hair) : '', s.bangs ? (((T.FACE_DESIGN || {}).bangs || {})[s.bangs] || '') : ''].filter(Boolean).join(', '); }));
    var elsewhere = oursElsewhere(c, world).map(function (x) { var fc = FACE_SLOTS.map(function (sl) { return x.face[sl[0]]; }).filter(Boolean);
      return x.world + ' ' + x.tag + ' — hairstyle ' + (x.hair || '?') + (fc.length ? '; face ' + fc.join(', ') : ''); });
    return [fill(FL.head, { name_en: c.en }), fill(FL.hair, { ours: hairOurs.join(' / ') || 'see the prompt' }), (function (hf) { return hf && FL.family ? fill(FL.family, { f1: hf[0].en, f2: hf[1].en }) : ''; })(hairFamilyPlan(D, key)[world]),
      FL.hcol && o.hcol && tpl.indexOf(FILL_HCOL) >= 0 ? fill(FL.hcol, { ours: o.hcolMine.join(' / '), list: num(o.hcols) }) : '',   /* 머리색 칸(2026-11-29 B7 — 도시 공방 글) */
      FL.body && o.body && tpl.indexOf(FILL_BODY) >= 0 ? fill(FL.body, { ours: o.bodyMine.join(' / '), list: num(o.bodies) }) : '',
      fill(FL.sil, { list: num(o.list) }),
      FL.det && tpl.indexOf(FILL_DET) >= 0 ? fill(FL.det, { ours: o.detOurs.join(' / ') || 'none', lists: detLists(o, world) }) : '',   /* 의상 디테일 칸(2026-11-29) */
      FL.face ? fill(FL.face, { lists: (function (fo) { return FACE_SLOTS.map(function (sl) { return sl[1] + ' — ' + num(fo[sl[0]].list); }).join(' | '); })(faceOpts(c, world)) }) : '',
      fill(FL.idea, { traits: noDot(traits) }), FL.free, FL.two, FL.worlds || '',
      elsewhere.length && FL.ours ? fill(FL.ours, { ours: num(elsewhere) }) : '',   /* 다른 세계의 우리 1안 · 2안(2026-11-29 B6) */
      (function (pl) { return pl.length && FL.prior ? fill(FL.prior, { prior: num(pl) }) : ''; })(priorLines(D, S, key, world, opts.prior, opts)),
      opts.near && opts.near.length ? fill(FL.near, { near: num(opts.near) }) : '', FL.out, FL.sep,
      tpl].filter(Boolean).join('\n\n');
  }
  function buildWorldFreeOld(D, S, key, world, opts) {
    opts = opts || {};
    var WF = T.WORLD_FREE, WS = T.WORLD_SHORT, c = card(D, key); if (!c) return '';
    var isLine = function (k) { return S && S.styles && S.styles[k] && !kvVer(S, k); };
    var ref = styleRow(S, opts.style).legacy25 && isLine(opts.style) ? opts.style : ['kr_promo_hikey', 'kr_mmorpg'].concat(Object.keys(S.styles || {})).filter(isLine)[0];   /* 2.5 API 판은 제 판으로(옛 나이 — 2026-11-09) */
    var t = build(D, S, key, world, Object.assign({}, opts, { style: ref, _long: true, shot: {}, notes: {} }));
    var L = t.split('\n'), line = function (h) { var l = L.filter(function (x) { return x.indexOf(h) === 0; })[0]; return l ? trim(l.slice(h.length)) : ''; };
    var first = function (x) { var i = x.indexOf('. '); return i > 0 ? x.slice(0, i + 1) : x; };
    var concept = line('CONCEPT:'), title = (concept.match(/ — ([^.]+?)\. Reimagined/) || [])[1] || '';
    var wdesc = first(line(T.WORLDS.filter(function (w) { return w.key === world; })[0].head.trim()));
    var traits = line('TRAITS of').replace(/^[^:]+:\s*/, '');
    /* 무기의 세계 꼴은 설명까지 그대로(룬 · 마법 빛 · 에너지 날 — 사용자 2026-11-09 「gpt 설계쪽에는 무기가 중세나 메카로 넘어가면 룬이나 빔 효과가 없어지는거 같아」, 전엔 ':' 앞에서 잘랐다) */
    var sig = line('SIGNATURE ITEM:'), hold = noDot(sig.split(' — ')[0]), form = (sig.split(' — ')[1] || '').split('. She holds')[0];
    var weapon = hold + (form && !/in the form this WORLD/.test(form) ? ', ' + noDot(form) : '');
    var pal = (line('FACTION —').match(/Palette: ([^.]+)\./) || [])[1] || '';
    /* 의상 목록은 그 역할의 실루엣 묶음만(SIL_POOLS — 장수마다 나눌 때 쓰는 묶음, 사용자 2026-11-09 「묶음 안에서 고르게하자」). 묶음이 없으면 전부 */
    var hairC = WF.hair ? en('hair_color', (lookOf(c, world).silhouette || {}).hair_color) : '';   /* 머리색은 우리 설계값(2026-11-09) */
    var skinK = (lookOf(c, world).face || {}).skin_tone, skinC = WF.skin && skinK ? (((T.FACE_DESIGN || {}).skin_tone || {})[skinK] || '') : '';   /* 피부색도 우리 설계값(같은 날) */
    var pool = ((T.SIL_POOLS || {})[c.general.role] || {})[world];
    var list = ((T.SILHOUETTES || {})[world] || []).filter(function (x) { return !pool || pool.indexOf(x.key) >= 0; }).map(function (x, i) { return (i + 1) + ') ' + noDot(x.en); }).join('; ');
    /* 화풍 판의 덧줄(2026-11-18 사용자 관은병 메카 GPT 설계 「화풍까지 건든거 같아」 — 주문엔 화풍 문단만 있어 피부 물광 · 림 라이트 · Avoid 가 빠졌고, B안은 장면 빛을 스스로 「planetary daylight」 로 정했다).
       우리 설계 지시문과 같은 피부 마감 · 빛 · 피할 것을 고정 칸으로 */
    var srow = styleRow(S, opts.style) || {}, skinF = trim(srow.worldStyleAfter), lightF = trim(srow.worldLight), avoidF = srow.avoid || [];
    var styleExtra = [skinF ? 'Skin finish (fixed — ours): ' + noDot(skinF.replace(/^Skin finish:\s*/i, '')) + '.' : '',
      lightF ? 'Light (fixed — ours): ' + noDot(lightF.replace(/^Light:\s*/i, '')) + ' — keep this lighting whatever the setting; the background may change, not how she is lit.' : '',
      avoidF.length ? 'Avoid (fixed): ' + avoidF.join(', ') + '.' : ''];
    return [fill(WF.head, { name_en: c.en, title: title, age: first(line('AGE:')).replace(/\.$/, '') }), WF.free,
      'Style (fixed): ' + shortStyle(S, opts.style)].concat(styleExtra, [ traits ? fill(WF.legend, { traits: noDot(traits) }) : '', fill(WF.world, { world: wdesc }),
      fill(WF.costume, { list: list }), hold ? fill(WF.weapon, { weapon: weapon }) : '', hairC ? fill(WF.hair, { hair: hairC }) : '', skinC ? fill(WF.skin, { skin: skinC }) : '', pal ? fill(WF.palette, { palette: pal }) : '', world === 'mecha' ? (WF.mecha || '') : '', ((WF.rank || {})[c.general.role] || ''), WF.expose,
      WS.face.replace('Her eyes keep the shape described above at a natural open size', 'Her eyes stay at a natural open size'), WF.ours ? fill(WF.ours, { ours: oursLook(c, world) }) : '', WS.composition, WF.pose || '', WF.summary || '', opts.near && opts.near.length && WF.near ? fill(WF.near, { near: opts.near.map(function (x, i) { return (i + 1) + ') ' + x; }).join('; ') }) : '', fill(WF.second, { rank: (WF.rankWord || {})[c.general.role] || 'her rank' }) + (world === 'mecha' && WF.secondMecha ? ' ' + WF.secondMecha : ''), WF.check || '', fill(WF.end, { guard: WS.guard[world] || '' })]).filter(Boolean).join('\n\n');
  }
  /* 기질 세계컷(2026-12-03 — 사용자 「이대로 분배기랑 성향 만들어서 다른 공방에도 같이 적용해줘」, lib/temper.js worldFor · worldPose — 네 공방 같은 사본).
     자세를 손으로 고르지 않은 세계컷(새 설계 — 1안 · 2안 · GPT 칸 채우기 틀까지)은 그 장수 base 의 world.<든 것> 행이 기본 자세(POSE_DEFAULT · 칸 꼴 poseDefault · 짧은 꼴 · kv)를 대신한다.
     든 것은 그 장수의 물건 — 무기 글이면 weapon, 아니면(부채 · 두루마리 · 인장 …) tool(「her tool」 은 「her signature item」 — 물건 줄과 같은 이름). 씨앗은 장수 열쇠라 세계 · 안이 달라도 같은 행.
     이 공방 세계컷엔 턱 줄(「chin neither raised nor tucked」)이 없다. noTail 이면 표의 꼬리(「; motion, effects and setting may be dramatic …」)를 뗀다 — 줄 꼴 OUTPUT 줄에 같은 뜻이 있다.
     기질 모듈 · 그 장수 기질이 없으면 ''(지시문 그대로) */
  function worldTemperOf(c) {
    var TM = root.AtelierTemper; if (!TM || !c || !c.general) return null;
    /* 2판(2026-12-03) — 든 것을 무기 · 도구 · 그릇(잔 · 먹을 것) · 작은 물건(부채 · 두루마리 …) · 빈손으로 갈라 그에 맞는 쥐는 법(TM.heldKind — 무기는 이 공방 isWeapon 이 먼저) */
    /* 3판(2026-12-03) — 든 것 글이 손 자리를 스스로 정하면(「a long saber resting on her shoulder」 · 「hung at her belt」 — hk.placed) 쥐는 법 없이 이름만(물건 줄과 안 부딪히게) */
    var h = trim(holdOf(c)), hk = TM.heldKind ? TM.heldKind(h, isWeapon) : { kind: !h ? 'empty' : isWeapon(h) ? 'weapon' : 'tool' }, r = TM.worldFor(c.general.key, hk.kind);
    return r ? { r: r, hk: hk } : null;
  }
  /* 4판(2026-12-03 — 유선 잔이 엉덩이 높이로 내려왔는데 FACE 줄 「eyes fully open」 이 졸음과 싸웠다): 기질 세계컷이면 물건 글에서 받침 · 수평 말(TM.stripProp — 쥐는 법이 붙을 때만)과
     얼굴 줄의 어긋나는 눈 말(TM.worldFace — 졸린 · 수줍은 · 시크)을 뺀다. 줄 꼴(build)에서 빼면 칸 꼴 · 짧은 꼴은 그 줄을 뽑아 쓴다. 기질이 없으면 그대로 */
  function worldTemperHold(wt, hold) { var TM = root.AtelierTemper; return wt && TM.stripProp && TM.worldGrips(wt.r, wt.hk) ? TM.stripProp(hold) : hold; }
  function worldTemperFace(wt, text) { var TM = root.AtelierTemper; return wt && TM.worldFace ? TM.worldFace(text, wt.r) : text; }
  /* 기본 자세 글의 몸 마디 — 손 · 물건 마디(「one hand resting on her signature item」 · 「One hand holds …」 · 「holding her signature item naturally」)부터는 쥐는 법이 맡는다 */
  function poseBody(t) { return String(t || '').split(/(?:[.;]\s+|,\s+)(?=(?:[Oo]ne hand|[Hh]olding|[Tt]he other))/)[0]; }
  /* base — 그 꼴이 기질 전에 쓰던 기본 자세 글(2026-12-04 「기본서기도 이전 자세로 해줘. 정면보는 포즈말고」 — 행은 {pose} 자리 · 쥐는 법 · 엷은 표정만) */
  function worldTemperPose(c, noTail, base) {
    var TM = root.AtelierTemper, wt = worldTemperOf(c); if (!wt) return '';
    var r = wt.r, hk = wt.hk, held = hk.kind;
    var p = TM.worldPose(r, held, false, hk.noun, hk.placed, poseBody(base)).replace(/\bher tool\b/, 'her signature item'), tail = String(TM.table().lines.world || '').split('{en}')[1] || '';
    return noTail && tail && p.slice(-tail.length) === tail ? p.slice(0, -tail.length) : p;
  }

  function wardrobeContext(D, key, world, opts) { return { atelier: 'sam', card: key, world: world, variant: variantOf(card(D, key), world) }; }
  function planWorldWardrobe(D, S, key, world, opts, choice) {
    opts = opts || {};
    return root.AtelierWorldWardrobe.plan(buildWorldBase(D, S, key, world, opts), wardrobeContext(D, key, world, opts), choice);
  }
  function worldWardrobeOptions(D, S, key, world, opts) {
    return root.AtelierWorldWardrobe.candidates(buildWorldBase(D, S, key, world, opts || {}), wardrobeContext(D, key, world, opts));
  }
  function freezeWorldWardrobe(D, S, key, world, opts) {
    opts = opts || {}; var selection = (opts.shot || {}).wardrobe;
    if (selection == null || ((opts.notes || {}).outfit || '').trim()) return opts;
    var base = buildWorldBase(D, S, key, world, opts), snapshot = root.AtelierWorldWardrobe.resolve(base, wardrobeContext(D, key, world, opts), selection);
    return Object.assign({}, opts, { shot: Object.assign({}, opts.shot, { wardrobe: snapshot }) });
  }
  function build(D, S, key, world, opts) {
    opts = opts || {}; var text = buildWorldBase(D, S, key, world, opts), selection = (opts.shot || {}).wardrobe;
    if (selection == null || ((opts.notes || {}).outfit || '').trim()) return text;
    var ctx = wardrobeContext(D, key, world, opts), W = root.AtelierWorldWardrobe;
    return W.render(text, W.resolve(text, ctx, selection), ctx);
  }
  function buildWorldBase(D, S, key, world, opts) {
    opts = Object.assign({}, opts || {}, { shot: Object.assign({}, (opts || {}).shot, { wardrobe: undefined }) });
    var c = card(D, key); if (!c) return '';
    var W = T.WORLDS.filter(function (w) { return w.key === world; })[0]; if (!W) return '';
    if (!opts._long && sectionsOn(S, opts.style, 'world')) return buildWorldSections(D, S, key, world, opts, c);   /* 칸 꼴 정리판(2026-11-10) */
    if (!opts._long && worldShortOn(S, opts.style)) return buildWorldShort(D, S, key, world, opts, c);   /* 짧은 세계 그림(2026-11-08) */
    var kv = kvVer(S, opts.style); if (kv) return buildKv(D, S, key, world, opts, kv, c);
    var look = normLook(opts.look), shot = normShot(D, key, world, opts.shot), m = vars(c, world);
    var lines = [];
    /* CONCEPT · TRAITS · 세력 */
    lines.push(fill(T.CONCEPT, m));
    /* 화풍이 lead 면 개념 줄 바로 뒤 — 지시문 가운데선 묻혔다(kr_mmorpg v1, 2026-11-02). 세계 몫 덧줄이 객체면 의상(costume) · 분위기(scene) 로 나눠 싣는다 */
    var srow = styleRow(S, opts.style), sw = srow.worlds && typeof srow.worlds[world] === 'object' ? srow.worlds[world] : {};
    var stx = styleText(S, opts.style, 'text', world); if (stx && srow.lead) lines.push('STYLE: ' + stx);
    lines.push(fill(T.TRAITS_HEAD, m) + m.traits + '.');
    lines.push(fill(T.FACTION_HEAD, m) + m.palette + '.');
    /* 외형 — 나이 · 실루엣 · 얼굴(설계표 look, 직접 고른 묶음은 빠진다) */
    var lg = srow.legacy25 || null;   /* 2.5 API 판(2026-11-09) — 2.6 에 맞춘 셋을 옛 글로: 나이(11-08 전) · 얼굴 머리말(윤곽 · 비율 꼬리 없음) · 눈꼬리. 옛 나이 표(ageOld)는 2026-12-06 나이 재분배로 지웠다 — 나이는 설계표 한 곳(다시 넣으면 이 줄이 덮는다) */
    var dzf = look.faceDesignOn === false ? {} : lookOf(c, world).face;
    if (lg && lg.ageOld && lg.ageOld[key] && dzf.age) dzf = Object.assign({}, dzf, { age: lg.ageOld[key] });
    var age = ageLine(look, dzf); if (age) lines.push(age);
    var sil = silhouetteItems(c, look, world); if (sil.length && T.LOOK_LINES) lines.push(fill(T.LOOK_LINES.silhouette, { items: sil.join('; ') }));
    var face = faceItems(c, look, world, lg); if (face.length && T.LOOK_LINES) lines.push(fill(designedFace(dzf) ? (lg && lg.faceHead) || T.FACE_DESIGN.head : T.LOOK_LINES.face, { items: face.join('; ') }));
    /* WORLD — 세력의 세계 글(장수가 덮어쓰면 그것) + 역할의 그 세계 차림. 메카는 세력 설계 문장 */
    var gw = ((c.general.worlds) || {})[world] || {}, fw = (c.faction.worlds || {})[world] || {};
    var wtext = trim(gw.en) || trim(fw.en), costume = trim(((c.role.worlds || {})[world] || {}).en);
    if (trim(gw.costume)) costume = trim(gw.costume);
    var design = world === 'mecha' ? trim(gw.design) || trim(((c.camp || {}).mecha || {}).design) || trim(fw.design) : '';
    lines.push(trim(W.head + wtext + (wtext ? '.' : '') + ' ' + fill(W.tail, { costume: costume }) + (design ? ' ' + fill(T.MECHA_FACTION, { design: design }) : '') + (sw.costume ? ' ' + sw.costume : '')));
    /* 실루엣(고른 때만) — 세계 글 바로 뒤, 큰 덩어리 모양만. 메카는 MECHA SILHOUETTE, 무협 · 판타지는 OUTFIT SILHOUETTE */
    var dt = detailText(c, world, look, shot);   /* 의상 디테일 둘(2026-11-29) — 실루엣 줄 뒤, 비면 없다(있으면 실루엣 줄의 「디테일은 자유」 대신 「나머지는 자유」) */
    var mf = silOf(c, world, shot); if (mf) lines.push(T.SILHOUETTE_HEAD[world] + mf.en + (dt ? '. Only the overall shape and the costume details below are fixed; design the rest freely.' : '. Only the overall shape is fixed; design the details freely.') + (world !== 'mecha' ? ' This silhouette overrides the overall shape of the role costume above.' : ''));
    if (dt && T.DETAIL_HEAD) lines.push(T.DETAIL_HEAD + dt + '.');
    /* 장면 변주 · 시간대 — 세계 글 뒤 */
    var scn = byKey(scenesOf(c, world), shot.scene); if (scn) lines.push(T.SCENE_HEAD + trim(scn.en) + '.');
    var tm = byKey(T.WORLD_TIMES, shot.time); if (tm) lines.push(tm.en);
    if (sw.scene) lines.push(sw.scene);
    /* STYLE · 노출 */
    if (stx && !srow.lead) lines.push('STYLE: ' + stx);
    var ex = exposureLine(look, world, key); if (ex) lines.push(ex);
    /* 덧붙임 */
    var notes = opts.notes || {};
    T.NOTES.forEach(function (f) { var v = trim(notes[f.id]); if (v) lines.push(f.head + v); });
    /* 출력(자세 자리) · 그 장수의 물건 · 표정 · 몸 · 직접 고른 외형 · 규칙 */
    var po = byKey(T.WORLD_POSES, shot.pose), wtp = po ? '' : worldTemperPose(c, true, T.POSE_DEFAULT);   /* 기질 세계컷(2026-12-03) — OUTPUT 줄이 이미 「the environment may be rich …」 라 반응 꼬리 없이 */
    var wto = wtp ? worldTemperOf(c) : null;   /* 4판 — 물건 글 받침 말 · 얼굴 줄 눈 말 */
    lines.push(fill(T.OUTPUT, { pose: po ? po.en : wtp ? wtp.charAt(0).toUpperCase() + wtp.slice(1) + ';' : T.POSE_DEFAULT }));
    if (m.hold) lines.push(fill(T.SIGNATURE, Object.assign({}, m, { hold: worldTemperHold(wto, m.hold), sigForm: (worldRow(world) || {}).sigForm || 'in the form this WORLD gives it' })));   /* 판타지 · 메카는 그 세계의 물건으로(2026-11-08) */
    var ex2 = shot.expr || (!wtp && dzf.expr && T.EXPRESSION_DETAIL[dzf.expr] ? dzf.expr : '');   /* 기질 자세가 들어가면 설계표 기본 표정은 뺀다(2026-12-03 2판 — 표 world 행 replaces 에 expr, 원소 · 도시 공방과 같게). 직접 고른 표정은 그대로 */
    if (ex2) lines.push(T.EXPR_HEAD + T.EXPRESSION_DETAIL[ex2] + '.' + (T.EXPR_TAIL || ''));
    lines.push(T.BODY_LINE);
    var values = paramValues(identityParams(look.params)).filter(function (p) { return p[0] !== 'apparent age'; });
    if (values.length && T.LOOK_LINES) lines.push(T.LOOK_LINES.identity + '\n' + values.map(function (p) { return p[0] + ': ' + p[1]; }).join('\n') +
      (values.some(function (p) { return p[0] === 'body measurements (B/W/H)'; }) ? '\n' + T.LOOK_LINES.measurement : ''));
    lines.push.apply(lines, T.RULES.map(function (r) { return fill(r, m); }));
    var wt = srow.worldTail;   /* 판의 세계 그림 끝 칸(2026-11-08 kr_mmorpg v6 — 피부색 · 하이키 조명 · 카메라, 피부색은 설계값) */
    return worldTemperFace(wto, lines.join('\n')) + (wt ? '\n\n' + fill(wt, { skin: kvLook(c, srow).skin || 'her own skin tone', time: tm ? ' — ' + noDot(bare(tm.en)) : '' }) : '');
  }

  /* 올릴 파일 이름 — IMAGE_RULES.md 3절. 일상컷도 세계를 탄다(그 세계 그림이 참고 그림) */
  function fileName(key, world, styleKey, casualN) {
    return casualN ? fill(T.FILES.casual, { card: key, world: world, style: styleKey, n: casualN }) : fill(T.FILES.world, { card: key, world: world, style: styleKey });
  }

  /* 기록 내보내기 — 그림 저장소 records/<카드>/<세계>.<화풍>-ui.json 에 둔다(화풍을 늘 붙인다 — 기본 화풍이 바뀌어도 이름이 안 헷갈리게, 2026-10-31) */
  function record(D, S, key, world, opts) {
    opts = freezeWorldWardrobe(D, S, key, world, opts);
    var styleKey = opts.style || (S && S['default']), c = card(D, key);
    var rec = { atelier: 'samguk', card: key, faction: c ? c.general.faction : '', role: c ? c.general.role : '', world: world, style: styleKey, styleVersion: styleVersion(S, styleKey),
      notes: opts.notes || {}, look: normLook(opts.look), design: c ? lookOf(c, world) : null, shot: normShot(D, key, world, opts.shot), file: fileName(key, world, styleKey), prompt: build(D, S, key, world, opts), date: new Date().toISOString().slice(0, 10) };
    if (c && variantOf(c, world) === 2) { rec.variant = 2; rec.design.sil = silKey(c, world); }
    if (c && detailKeys(c, world).length) rec.design.outfit_detail = detailKeys(c, world);   /* 의상 디테일(2026-11-29) — 없는 장수 기록은 그대로 */   /* 우리 2안으로 지은 지시문(2026-11-29) — 1안 기록은 그대로 */
    return rec;
  }

  /* ══ 일상컷(트리 버전2) ══ game-atelier 의 buildCasualV2·casualDetailsV2 에서 왔다(2026-10-30, docs/CASUAL_TREE_V2.md 5절).
     표 둘(opts.tree = data/casual-tree.json, opts.tree2 = data/casual-tree-v2.json)과 공용 모듈 lib/casual-tree.js·casual-tree-v2.js 가 있어야 한다.
     장면(scene)은 생성기가 만든 버전2 장면 하나 — treeV 2 · era · place · weather · ofam · item · outfit(글) · ofeat · posture · support · frame · body · head ·
     camera · right · left · use · kind · legs · gaze · expr · axes · aspect · scene(장소·상황 글) · custom(추가 연출) · unlocked · preset.
     참고 그림은 그 장수의 세계 그림 하나(opts.world — samguk · fantasy · mecha) — 그 사람이 일상에 나온 한 장이라 INPUT·CHARACTER 가 「첨부 그림의 그 여자」 를 말하고
     화풍은 그 세계 그림의 화풍을 따른다(사용자 2026-10-30). 시대 열쇠는 표에서 읽고 여기 박지 않는다(now · nation · fantasy). */
  var SCENE_V2 = ['treeV', 'ostyle', 'era', 'place', 'ofam', 'item', 'posture', 'support', 'frame', 'body', 'head', 'camera', 'right', 'left', 'use', 'kind', 'legs', 'gaze', 'turn',
    'weather', 'time', 'moment', 'event', 'evkind', 'hair', 'own', 'placeText', 'ownProp', 'light', 'spot', 'depth', 'view', 'gloss', 'color', 'shade', 'denier', 'situ', 'ofree', 'ofreeFamily', 'ofreeSitu', 'ofreeRecent', 'often', 'cosplay', 'charm', 'expr', 'preset', 'prop', 'outfit', 'ofeat', 'scene', 'custom', 'axes', 'aspect', 'unlocked', 'unlockedAuto', 'temper', 'reaction', 'poseBy', 'eventPose'];   /* time·hair 는 원소 몫(2026-10-30) · temper · reaction — 기질(2026-12-03, tools/casual-plan.cjs temperCuts 가 적는다. 조립부가 행 id 를 표에서 다시 읽는다) */
  function sceneV2(st) { var o = {}; SCENE_V2.forEach(function (k) { if (st && st[k] !== undefined) o[k] = st[k]; }); return o; }
  function quoted(v) { return trim(v).replace(/"/g, "'"); }

  /* 버전2 표정 — 표정 문장 속 시선 말을 뗀다(시선은 GAZE 줄 하나가 정한다) */
  var EXPR_GAZE = [[/,?\s*gaze slightly to the side/, ''], [/\bdirect (\w+) gaze\b/, '$1 eyes'], [/\bhard forward gaze\b/, 'hard eyes'],
    [/\bsoft distant gaze past the camera\b/, 'soft distant eyes'], [/\bgaze softened and directed slightly upward or away\b/, 'softened eyes'],
    [/\bgaze direct and unwarm\b/, 'eyes unwarm'], [/ fixed on one point/, ''], [/ looking away/, ''], [/,?\s*eyes off camera/, ''], [/\bgaze angled down and away,\s*/, '']];
  function exprNoGaze(text) { return EXPR_GAZE.reduce(function (t, r) { return t.replace(r[0], r[1]); }, String(text || '')); }

  /* 트리가 보는 「카드」 — 손에 드는 그 장수의 물건 하나(설계표 hold.en, 없으면 역할의 것). 출시 연도 칸은 없다 */
  /* 무기는 일상컷에서 손에 들지 않는다 — 그 무기를 본뜬 작은 장신구로 바꾼다(사용자 2026-11-02 「무기를 일상컷에선 들고 있는것보단 악세사리류로 대체」).
     부채 · 두루마리 · 인장 같은 무기 아닌 물건은 그대로 손에 든다. 세계 그림은 그대로 무기를 든다 */
  var WEAPON = /\b(?:broad)?(?:swords?|sabers?|sabres?|spears?|glaives?|guandaos?|halberds?|blades?|bows?|crossbows?|axes?|shields?|maces?|daggers?|whips?|whip-sword|clubs?|machetes?|chakrams?|cleavers?|tonfa|jian|three-section staff|fangtian ji)\b/i;
  /* 무기 · 갑옷 손질 컷(2026-11-25 사용자 「무기나 갑옷 손질하는 씬도 있으면 좋을듯. 갑옷은 손질하거나 이제 입는 중 이런식으로」) — 소품 동작이 표 once_groups.gear_care 에 있으면 */
  function gearCare(t, sc) { var g = ((t && t.v2 && t.v2.once_groups) || {}).gear_care; return !!(g && sc && (g.uses || []).indexOf(sc.use) >= 0); }
  function isWeapon(text) { return WEAPON.test(String(text || '')); }
  function casualHold(c) { var h = holdOf(c); return isWeapon(h) ? '' : h; }
  /* world 를 주면 그 세계에만 있는 자리(worlds_only — 조종석은 메카, 마구 창고는 삼국시대 · 판타지)를 트리가 거른다(2026-11-13) */
  function casualCard(c, world) { var h = casualHold(c); return { key: c.key, signature: h ? [h] : [], signature_hold: h ? [0] : [], world: world || '' }; }
  function casualVars(c, world) { return vars(c, world); }
  /* 시대 줄 — 표의 시대 열쇠로 틀을 고른다. 세계 안(nation)은 참고 그림의 세계 글 — 장수가 덮어쓰면 그것, 아니면 세력의 것 */
  /* 세계 결 — 장소 특징(트리 표 places)에 결 열쇠(wuxia …)가 있으면 그 결 한 줄을 세계 줄 끝에 붙인다(사용자 2026-11-26 「응 세계 줄에 무협 분위기도 넣어줘」 — 무협 장소 컷만) */
  function worldFlavor(t, place) {
    var F = T.CASUAL.worldFlavor || {}, f = (t && t.v2 && t.v2.places && t.v2.places[place]) || [];
    return f.filter(function (k) { return F[k]; }).map(function (k) { return F[k]; }).join(' ');
  }
  function casualEraLine(c, eraRow, m, world, t, place) {
    var CL = T.CASUAL, key = eraRow.key, tpl = CL.era[key];
    if (!tpl) return fill(CL.eraOther, { en: trim(eraRow.en) || key });
    var w = world || 'samguk', gw = ((c.general.worlds) || {})[w] || {}, fw = (c.faction.worlds || {})[w] || {}, fl = key === 'nation' ? worldFlavor(t, place) : '';
    return fill(tpl, Object.assign({}, m, { world: trim(gw.en) || trim(fw.en) || 'its own recognisable places' })) + (fl ? ' ' + fl : '');
  }

  /* 장소 글 — 세계 몫이 있으면 그 세계의 것(사용자 2026-11-02 「일상컷 시대를 각 폼의 시대에 맞게」) */
  function placeEn(p, world) { var w = p && p.worlds && world && p.worlds[world]; return w && w.en ? w.en : p.en; }
  function placeKo(p, world) { var w = p && p.worlds && world && p.worlds[world]; return w && w.ko ? w.ko : p.ko; }

  /* 일상컷 표정 줄 뒤 — 눈 · 눈썹 · 입. 표정이 그 부분을 정하면 그 조각은 뺀다(윙크 · 관능은 눈, 호기심은 눈썹, 뷰파인더 컷은 눈) */
  function casualExprTail(expr, gazeKey) {
    var tl = T.CASUAL.exprTail, skip = T.CASUAL.exprTailSkip || {}; if (!tl) return '';
    var off = (skip[expr] || []).concat(skip[gazeKey] || []), parts = ['eyes', 'brows', 'lips'].filter(function (k) { return off.indexOf(k) < 0; }).map(function (k) { return tl[k]; });
    if (!parts.length) return '';
    var t = parts.join('; '); return ' ' + t.charAt(0).toUpperCase() + t.slice(1) + '.';
  }

  /* 자유 설계 덩어리(2026-11-11 — T.FREE_DESIGN) — 옷 자유 컷(ofree)과 갈래 자유 컷(ofree + ofreeFamily · ofreeSitu)은 계획의 장면 줄 대신 이것.
     장소 · 하는 일 · 자세 · 구도 · 옷은 맡은 쪽이 「…」 를 채운다. 갈래 자유 컷은 필수 갈래(트리 표의 영어 이름 — 큰 범위만)와 상황(ofreeSitu 'free' 면 맡은 쪽이 짓는다, 표 열쇠면 표 글)을 묶는다 */
  function isFree(sc) { return !!(sc && sc.ofree && T.FREE_DESIGN); }
  /* 자주 쓴 것 줄(2026-12-03) — 열쇠를 표 이름으로(표에 없는 열쇠는 버린다), 스물다섯 낱말이 넘으면 뒤 것부터 뺀다. 없으면 빈 글 */
  function oftenLine(F, keys) {
    var M = F.often && F.oftenMotifs || [], names = [].concat(keys || []).map(function (k) { var m = M.filter(function (x) { return x.key === k; })[0]; return m && m.en; }).filter(Boolean);
    while (names.length) { var l = fill(F.often, { often: names.join(', ') }); if (l.split(/\s+/).length <= 25) return l; names.pop(); }
    return '';
  }
  function freeDesign(sc, t, pair) {
    var F = T.FREE_DESIGN, C = root.AtelierCasualTreeV2, fam = sc.ofreeFamily ? C.family(t, sc.ofreeFamily) : null, si = sc.ofreeSitu ? byKey(T.CASUAL.situations, sc.ofreeSitu) : null;
    var out = [F.head, fill(F.recent, { recent: trim(sc.ofreeRecent) || F.recentNone })], often = oftenLine(F, sc.often);
    if (often) out.push(often);   /* 이 공방에서 요즘 자주 쓴 소품 · 놀이(2026-12-03 — 계획의 often, 표 F.oftenMotifs) */
    out = out.concat(F.lines);
    if (fam) out.push(fill(F.family, { family: (F.familyNames || {})[sc.ofreeFamily] || trim(fam.en) }));
    if (fam && sc.ofreeSitu === 'free' && F.situFree) out.push(F.situFree);   /* 상황은 열기(2026-11-11 「상황도 열어주자」) */
    else if (si) out.push(fill(F.situ, { situ: si.en }));
    var kd = sc.evkind && F.event ? byKey(t && t.v2 && t.v2.event_kinds, sc.evkind) : null; if (kd) out.push(fill(F.event, { kind: kd.en }));   /* 사건 종류(2026-11-29 — 계획의 evkind, 표 event_kinds) */
    if (kd && F.eventDistance) out.push(F.eventDistance);   /* 사건의 거리(2026-11-30 — 가까운 사건도 · 묶음의 다른 사건 컷과 섞기) */
    if (pair) out.push(pair);   /* 기질 쌍(2026-12-03, lib/temper.js pairFor) — 얼굴만이 아니라 몸 동작 하나로 */
    var tm = byKey(T.CASUAL.times, sc.time); if (tm) out.push('Time of day (fixed): ' + tm.en + ' — set your scene at this time.');   /* 시간대(2026-11-18 사용자 B) — 자유 설계 칸도 계획기가 고른 시간대를 준다(비면 늘 따뜻한 밤 실내로 그렸다) */
    out.push(fam ? F.outfitFamily : F.outfit);
    return out;
  }
  /* 지시문 속 자유 설계 덩어리 — 「FREE DESIGN:」 줄부터 그 뒤 첫 「Outfit:」 줄까지(채운 글 · 빈 틀 모두). 없으면 null */
  function freeBlockOf(text) {
    var L = String(text || '').split('\n'), i = L.findIndex(function (l) { return /^FREE DESIGN: /.test(l); }); if (i < 0) return null;
    for (var j = i + 1; j < L.length; j++) if (/^Outfit: /.test(L[j])) return L.slice(i, j + 1).join('\n');
    return null;
  }
  /* ══ 게임 코스프레(2026-11-15 — 일상컷 필수 셋째, 상황 노출 자리) ══ 목록은 data/game-cosplay.json(원본 game-atelier — 세 공방 같은 사본).
     부르는 쪽이 opts.cosplay 로 주거나 window.AtelierGameCosplay 에 둔다(생성기 · 도구). 옷 계열 game_cosplay, 옷(재단) 열쇠 gc_<재단>.
     장면 칸 scene.cosplay = { game, character, cut, round } — 주인공 하나 게임(many: false)은 목록의 character · outfit 으로 text.fixed,
     등장인물 많은 게임 1회차는 계획기가 캐릭터를 정해 text.assigned(2026-11-16 — 목록 characters 에서, 쓴 것 = 그린 기록 + 계획의 예약).
     옛 1회차 pick(character 빈 칸 — 2026-11-16 전에 짜 아직 안 그린 계획)은 text.pick — 맨 앞 「…」 을 그리는 쪽(GPT 세션은 GPT, API 길은 Claude)이 채운다(used — 그 게임에서 쓴 캐릭터, 세 공방 합쳐),
     2회차(character 가 찬 것)는 text.again. again = { character, cut } — 1회차에 더 고를 캐릭터가 없을 때 넘길 2회차 몫(계획기가 정해 둔다 — 원소와 같은 꼴).
     게임 · 캐릭터 이름은 지시문에 넣는다(사용자 결정 — 「실제 작품 · 상표 이름은 쓰지 않는다」 의 예외는 이 갈래만) */
  /* 2026-12-01 애니 · 만화 번갈아(scene.cosplay.source 'anime' — 목록 data/anime-cosplay.json, window.AtelierAnimeCosplay · opts.anime) · 재단 스물넷 · 수위 낮춤(modest — 덮는 재단 옷 gcm_<재단>,
     text.modest + modest_text, 상황 노출 · 노출 축 bold 없이) · 성인의 덮는 재단은 en_adult 글 · 상징 소품 줄(COSPLAY SIGNATURE — T.CASUAL.cosplaySignature, 모든 코스프레 지시문에) */
  var COSPLAY_FAM = 'game_cosplay';
  function cosplayData(opts) { return (opts && opts.cosplay) || root.AtelierGameCosplay || null; }
  function animeData(GC) { return (GC && GC.anime) || root.AtelierAnimeCosplay || null; }
  function isCosplay(sc) { return !!(sc && sc.ofam === COSPLAY_FAM); }
  function cosplayCut(sc) { var it = String((sc && sc.item) || ''), m = /^gcm?_(.+)$/.exec(it); return m ? m[1].split('__')[0] : String(((sc || {}).cosplay || {}).cut || ''); }
  /* 그 칸의 목록 — 게임 목록에 그 열쇠가 있으면 게임, 아니면 애니 · 만화(열쇠가 안 겹친다). 출처 source 가 anime 면 애니 · 만화 먼저 */
  function cosplayList(sc, GC) {
    var cs = (sc && sc.cosplay) || {}, A = animeData(GC);
    if (cs.source === 'anime' && A && byKey(A.games, cs.game)) return A;
    if (GC && byKey(GC.games, cs.game)) return GC;
    if (A && byKey(A.games, cs.game)) return A;
    return GC;
  }
  function cosplaySource(sc, GC) { var cs = (sc && sc.cosplay) || {}, A = animeData(GC); if (cs.source === 'anime' || cs.source === 'game') return cs.source; return A && cosplayList(sc, GC) === A ? 'anime' : 'game'; }
  function cosplayChar(g, name) {
    if (!g) return null;
    if (!g.many) return { name: g.character };
    var nk = function (x) { return trim(x).toLowerCase().replace(/\s+/g, ' '); };
    return (g.characters || []).filter(function (c) { return [c.name].concat(c.aka || []).some(function (n) { return nk(n) === nk(name); }); })[0] || null;
  }
  /* 수위 낮춤 — 장면 표시(modest) · 옷 gcm_ · 목록의 캐릭터 */
  function cosplayModest(sc, GC) {
    if (!isCosplay(sc)) return false;
    var cs = sc.cosplay || {}; if (cs.modest === true || /^gcm_/.test(String(sc.item || ''))) return true;
    var L = cosplayList(sc, GC || root.AtelierGameCosplay), g = L && byKey(L.games, cs.game), ch = g && cosplayChar(g, cs.character);
    return !!(ch && ch.modest);
  }
  /* 코스프레 줄의 말 — 애니 · 만화 출처면 「game」 을 작품 말로, 수위 낮춤이면 「daring adult · glamorous adult」 없이 */
  function cosplayWords(text, sc, GC) {
    var t = String(text || '');
    if (cosplaySource(sc, GC) === 'anime') t = t.replace(/\ba game cosplay/g, 'an anime cosplay').replace(/video game character/g, 'anime or manga character').replace(/game character/g, 'anime or manga character').replace(/game cosplay/g, 'anime cosplay').replace(/that game/g, 'that work');
    if (cosplayModest(sc, GC)) t = t.replace(/a daring adult cosplay/g, 'a faithful cosplay').replace(/,? rebuilt as a glamorous adult outfit in the cut/g, ', rebuilt in the cut');
    return t;
  }
  /* Outfit 줄의 옷 글 — which: 'again' 이면 1회차 자리를 2회차 몫(정해 둔 again)으로. 게임 · 재단을 모르면 '' */
  function cosplayOutfit(sc, GC, which) {
    if (which === 'again') { var ag = cosplayAgainScene(sc); return ag ? cosplayOutfit(ag, GC) : ''; }
    GC = cosplayList(sc, GC);
    var cs = (sc && sc.cosplay) || {}, g = GC && byKey(GC.games, cs.game), cut = GC && byKey(GC.cuts, cosplayCut(sc)), X = (GC || {}).text || {};
    if (!g || !cut) return '';
    var chosen = cs.outfit && cs.outfit.key === sc.item ? cs.outfit : (cut.outfits || []).filter(function (x) { return x.key === sc.item; })[0];
    if (chosen && g.many && !trim(cs.character)) return fill(X.pick, { game: g.en, used: (cs.used || []).join(', ') || X.none, cut: 'cut as ' + chosen.en });
    if (chosen) return fill(X.variant, { character: g.many ? trim(cs.character) : g.character, game: g.en, outfit: chosen.en });
    var md = cosplayModest(sc, GC), cutEn = !md && cut.en_adult ? cut.en_adult : cut.en;   /* 성인의 덮는 재단은 en_adult(2026-12-01 「성인케릭터는 덮는재단 의상쪽의 수위를 기존 성인케릭 재단정도로」), 수위 낮춤은 en */
    if (!g.many) return fill(X.fixed, { character: g.character, game: g.en, outfit: g.outfit, cut: cutEn });
    if (md && trim(cs.character) && X.modest) return fill(X.modest, { character: trim(cs.character), game: g.en, cut: cutEn, modest: GC.modest_text || '' });
    /* 캐릭터가 찬 칸 — 1회차는 계획기가 정한 캐릭터(text.assigned, 2026-11-16 — 없으면 again 글), 2회차는 text.again */
    if (trim(cs.character)) return fill(cs.round !== 2 && X.assigned ? X.assigned : X.again, { character: trim(cs.character), game: g.en, cut: cutEn });
    return fill(X.pick, { game: g.en, used: (cs.used || []).length ? cs.used.join(', ') : X.none, cut: cutEn });
  }
  /* 2회차 몫의 장면 — 1회차 칸의 again 으로 옷(재단) · 캐릭터를 바꾼 장면. 없으면 null */
  function cosplayAgainScene(sc) {
    var a = sc && isCosplay(sc) && sc.cosplay && sc.cosplay.again;
    if (!a || !trim(a.character)) return null;
    var cut = a.cut || cosplayCut(sc), out = {};
    Object.keys(sc).forEach(function (k) { out[k] = sc[k]; });
    out.item = (a.modest ? 'gcm_' : 'gc_') + cut; out.cosplay = { game: sc.cosplay.game, character: trim(a.character), cut: cut, round: 2 }; if (sc.cosplay.source) out.cosplay.source = sc.cosplay.source; if (a.modest) out.cosplay.modest = true;
    return out;
  }
  /* 1회차 자리(채울 「…」)가 있나 */
  function cosplayNeedsFill(sc, GC) { GC = cosplayList(sc, GC); var cs = (sc && sc.cosplay) || {}, g = GC && byKey(GC.games, cs.game); return !!(isCosplay(sc) && g && g.many && !trim(cs.character)); }
  /* 그린 뒤 기록 generation.cosplay — { game, character, cut }. 1회차는 채운 캐릭터 이름(name) */
  function cosplayRecord(sc, GC, name) {
    var src = cosplaySource(sc, GC); GC = cosplayList(sc, GC);
    var cs = (sc && sc.cosplay) || {}, g = GC && byKey(GC.games, cs.game);
    if (!g) return null;
    return { game: g.key, character: g.many ? trim(name || cs.character) : g.character, cut: cosplayCut(sc), source: src, ...(cs.outfit ? { outfit: cs.outfit } : {}) };   /* 출처(2026-12-01) — 옛 기록엔 없다 = 게임 */
  }
  /* 상징 소품 줄(2026-12-01 사용자 「그래 그렇게 해줘」 — 마이 · 블루 메리가 못 알아볼 만큼 재단됐다) — 재단이 무엇이든 그 캐릭터의 가장 알아볼 물건 · 디테일 하나 */
  function cosplaySignatureLine(sc, GC) {
    var L = cosplayList(sc, GC), cs = (sc && sc.cosplay) || {}, g = L && byKey(L.games, cs.game), who = trim(g && !g.many ? g.character : cs.character) || 'the character';
    return T.CASUAL.cosplaySignature ? fill(T.CASUAL.cosplaySignature, { character: who }) : '';
  }
  /* 버전2 장면 → SCENE 줄들. 손·소품·받침의 관계는 PROP 한 줄에서만, 오른손·왼손은 인물 본인 기준 */
  /* 상황이 붙은 컷(상황 노출 situ · 갈래 자유 ofreeSitu)은 노출 축 글의 「nothing slipped off(아무것도 흘러내리지 않게)」 를 뺀다 — 흘러내린 어깨끈 · 반쯤 푼 차림 같은 상황과 부딪혔다(사용자 2026-11-11 「2번 고쳐줘」) */
  function noSlipOff(k, text, sc) {
    return k === 'skin_exposure' && (trim(sc.situ) || trim(sc.ofreeSitu)) ? String(text).replace(/;\s*nothing slipped off(?=;|$)/i, '') : text;
  }
  /* 놀이터(장소 특징 k_kids, 2026-11-25 사용자 — 아이들이 배경에 나올 수 있다): 노출은 적게 · 상황 노출 · 드러내기 없음, 장면 줄 Place 뒤에 배경 아이들 · 덮인 옷 두 줄(표 kids_place) */
  /* 2026-12-03(삼국 유선 일상7 — 놀이터에 누운 비치는 레오타드 곁 배경에 아이들): 놀이터엔 배경 사람을 두지 않는다(표 kids_place.people). 아이들 자리인 캐릭터만의 컷 장소 글
     (유치원 · 어린이집 · 보육실 · 장난감 가게 · 어린이 …)도 빈 곳으로. 아이가 나오는 사건(표 events kids)은 놀이터처럼 덮인 옷 · 노출 적게, 배경 사람 줄은 빼고 덮인 옷 줄만 */
  var KIDS_TEXT = /\b(kindergarten|daycare|day-care|nursery room|playground|toy (?:shop|store)|children's|school ?yard|kids'? (?:zone|corner|room|club|area))\b/i;
  function kidsPlace(t, sc) { var C = root.AtelierCasualTreeV2; return !!(sc && C && sc.place && C.placeHas(t, sc.place).indexOf('k_kids') >= 0); }
  function kidsEvent(t, sc) { var C = root.AtelierCasualTreeV2, r = sc && sc.event && !sc.sfree && C && C.eventRowOf ? C.eventRowOf(t, sc.event) : null; return !!(r && r.kids); }
  function kidsAt(t, sc) { return kidsPlace(t, sc) || kidsEvent(t, sc); }
  function kidsScene(t, sc) { return kidsAt(t, sc) ? Object.assign({}, sc, { axes: Object.assign({}, sc.axes || {}, { skin_exposure: 'low' }), situ: '', ofreeSitu: '', expose: '', denier: '' }) : sc; }   /* 비치는 데니어도 뺀다 — Coverage 줄(sheer 없음)과 부딪혔다(2026-12-03) */
  function kidsLines(t, sc) { var K = (t.v2 && t.v2.kids_place) || {}, ev = kidsEvent(t, sc), own = !!(sc && sc.placeText && KIDS_TEXT.test(sc.placeText)); return ev ? [K.cover].filter(Boolean) : kidsPlace(t, sc) ? [K.people, K.cover].filter(Boolean) : own ? [K.people_own || K.people].filter(Boolean) : []; }
  /* 사건(2026-11-29 — 포켓몬공방에서 옮겼다) — 계획 컷의 event 가 표(data/casual-tree-v2.json events · 틀 사건 「<틀>.<소품>」)에 있으면 그 줄. 풀이는 공용 모듈(eventRowOf). 자유 설계 칸엔 안 쓴다(그 칸은 evkind) */
  var EVENT_CLOSE = ['face_close', 'chest_up', 'waist_up'];   /* 가까운 사건 컷(2026-11-30 — tools/casual-plan.cjs CLOSE_EVENT_FRAMES 와 같다) */
  function eventRow(t, sc) {
    var C = root.AtelierCasualTreeV2;
    if (!sc || !trim(sc.event) || sc.ofree || !C || !C.eventRowOf) return null;
    return C.eventRowOf(t, sc.event) || null;
  }
  function casualDetailsV2(sc, t, m, GC) {
    var C = root.AtelierCasualTreeV2, CL = T.CASUAL, out = [], f = C.frame(t, sc.frame), cos = isCosplay(sc);
    if (isFree(sc)) {   /* 자유 설계 컷 — 장면 줄 대신 덩어리, 덧붙임(Note)과 강도 · 노출 축은 그대로(축은 가까운 컷 글 없이) */
      var TMF = root.AtelierTemper;
      out = freeDesign(sc, t, TMF && m ? TMF.pairFor(sc, m.name_ko) : '');
      if (trim(sc.custom)) out.push('Note: ' + quoted(sc.custom));
      T.LOCAL_AXES.forEach(function (k) {
        var v = sc.axes && sc.axes[k];
        if (!v || v === 'AUTO' || (T.ADVANCED_OPTIONS[k] || []).indexOf(v) < 0) return;
        out.push(k + ': ' + v + ' — ' + noSlipOff(k, T.SCENE_AXIS_GUIDES[k][v][1], sc));
      });
      return out;
    }
    var p = C.place(t, sc.place), fam = C.family(t, sc.ofam), it = C.sceneItem ? C.sceneItem(t, sc) : C.item(t, sc.ofam, sc.item);
    var po = C.posture(t, sc.posture), su = C.support(t, sc.support), u = C.use(t, sc.use), pr = u && C.prop(t, u.prop);
    var by = function (list, k) { return (list || []).filter(function (r) { return r.key === k; })[0]; };
    var body = by(t.v2.body, sc.body), head = by(t.v2.head, sc.head), cam = by(t.v2.camera, sc.camera);
    var bl = C.backLook(t, sc);   /* 뒷모습 돌아보기 — 돌아보는 어깨 · 손의 화면 쪽 · 얼굴 손의 팔(lib/casual-tree-v2.js) */
    var gaze = by(t.v2.gaze, sc.gaze || (u && u.gaze) || '');
    /* 세계 안 시대의 「그 세계의 자리」 장소는 WORLD 줄이 정한다 */
    /* 세계 안 장소는 참고 그림의 세계 글(장소 표 worlds.<세계> — 객잔 · 선술집 · 정거장 바, 2026-11-02) */
    /* 캐릭터만의 컷(own)은 그 컷의 장소 글(placeText) — 받침 · 장소 종류만 트리 장소(base)에서 빌린다(2026-11-13) */
    if (trim(sc.placeText)) out.push('Place: ' + trim(sc.placeText)); else if (p) out.push('Place: ' + (p.world_place ? CL.worldPlace : placeEn(p, m.world_key)));
    kidsLines(t, sc).forEach(function (l) { out.push(l); });
    var ev = eventRow(t, sc);   /* 사건 컷 — 몸 쪽 줄 대신 EVENT · ACTION · 사건 시선(2026-11-29) */
    /* 기질 반응(2026-12-03, lib/temper.js · data/temper.json — 네 공방 같은 사본) — 계획의 reaction(행 id)을 표에서 다시 지어, 그 행이 대신하는 손 · 시선 · 표정 줄을 빼고 REACTION 한 줄.
       지금 장수 기질(data/temper-cast.json)과 맞을 때만 — 없으면 지시문 그대로. 사건 글의 기질 말(「with a squeak」 · 「in surprise」 …)은 뺀다 */
    var TM = root.AtelierTemper, RX = TM && m ? TM.forScene(sc, m.name_ko) : null, RD = RX ? TM.dropSides(RX, sc, !!ev) : null, rAt = -1;
    if (ev) out.push(fill(CL.eventLine, { event: RX ? TM.stripEvent(ev.en, RX) : ev.en }));
    var wt = (t.v2.weather || []).filter(function (r) { return r.key === sc.weather; })[0];
    if (wt) out.push('Weather / season: ' + wt.en + '.');
    var tm = byKey(CL.times, sc.time), lk = tm ? C.extras(t, sc).look : ''; if (tm) out.push('Time of day: ' + tm.en + (lk ? '; ' + lk : '') + '.');   /* 빛 모습(2026-11-18 G — 표 ambience.looks) */
    var hr = byKey(CL.hairs, sc.hair); if (hr) out.push('Hair: ' + hr.en + '.');
    var X = C.extras(t, sc);   /* 빛의 방향 · 화면 안 자리 · 옆모습의 가까운 팔 · 실내 여부(lib/casual-tree-v2.js extras, 2026-11-13) */
    if (X.light) out.push('Light direction: ' + X.light + '.');
    if (X.moment && !ev) out.push('Small moment: ' + X.moment + '.');   /* 순간(2026-11-18 D — 표 moments) */
    var specs = (sc.ofeat || []).indexOf('glasses') >= 0 && !cos ? CL.glasses : '';
    /* 게임 코스프레 컷 — 옷 글은 목록에서(cosplayOutfit), 게임을 모르면 계열 글 + 재단. 옷 색 · 데니어 · 상황은 얹지 않는다(2026-11-15) */
    var oen = trim(sc.outfit) || (cos ? cosplayOutfit(sc, GC) || [fam && fam.en, it && it.en].filter(Boolean).join(', ') : '') || (it && it.en) || (fam && fam.en) || '', col = cos || colorFixed(oen) ? null : byKey(CL.colors, sc.color);   /* 옷 색(2026-11-08) — 옷 이름에 색 · 무늬가 박혔으면 그 색 */
    var dn = !cos && denierFits(oen) ? byKey(CL.deniers, sc.denier) : null;   /* 데니어(2026-11-08) — 맞는 옷에만, 노출 단계와 따로 */
    var si = (!cos || !cosplayModest(sc, GC)) && situFits(sc.situ, cos ? (it && it.en) || oen : oen) ? byKey(CL.situations, sc.situ) : null;   /* 상황 노출(2026-11-09) — 맞는 옷에만. 코스프레 컷은 성인 캐릭터만 · 재단 글로 견준다(2026-12-01) */
    var sh = col ? shadeOf(sc, m.shade_seed, m.hair_hue) : null;   /* 구체 색 하나(2026-11-16) — 묶음 글의 예시 나열 대신, 장면에 없으면 hash(카드|세계|번호) */
    if (oen) out.push('Outfit: ' + oen + (col ? fill(CL.colorLine, { color: (sh ? sh.en : col.en) + patWith(C, t, sc, sh ? sh.en : col.en) }) : '') + (dn ? fill(CL.denierLine, dn) : '') + (C.styleText && C.styleText(t, sc) ? '; ' + C.styleText(t, sc) : '') + (si ? fill(CL.situLine, { en: (X.indoor && si.enIn) || si.en }) : '') + specs);   /* 옷 꾸밈(scene.ostyle, 2026-11-23 — 공용 모듈 styleText) */
    if (cos && !trim(sc.outfit)) { var sig = cosplaySignatureLine(sc, GC); if (sig) out.push(sig); }   /* 상징 소품 줄(2026-12-01) — Outfit 바로 뒤 */
    if (ev) { var act = EVENT_CLOSE.indexOf(sc.frame) >= 0 && CL.eventActionClose ? CL.eventActionClose : CL.eventAction; out.push(RX && RX.replaces.indexOf('expr') >= 0 && TM.stripAction ? TM.stripAction(act) : act);   /* 반응이 표정을 맡으면 「Her face shows …」 는 뺀다(기질 2판) */   /* 가까운 컷(2026-11-30)은 다리 · 무게 말 없는 ACTION */
      if (RX) rAt = out.length; else out.push(CL.eventGaze); }   /* 기질 반응이 사건 시선 자리에 */
    if (po && !ev) out.push('POSTURE: ' + po.en + '.');
    if (su && su.en && !ev) out.push('SUPPORT: ' + su.en + '.');
    /* 몸이 옆모습이면 얼굴도 옆모습, 뒤 3/4 도 몸 표의 turned_face 를 붙인다 — 머리가 몸을 따를 때만. 카메라를 보면 눈만 */
    /* 바로 위 카메라(camera no_body)엔 몸 방향 글을 뺀다 — 엎드린 몸에 「body facing the camera」 가 붙어 몸이 뒤집혔다(2026-11-26) */
    var bodyText = body && !(cam && cam.no_body && !body.far) && body.en + (body.profile_face && head && head.key === 'with_body' ? (gaze && gaze.key === 'camera' ? ', her face in profile too — only her eyes turn toward the camera' : ', her face in profile too, not turned toward the camera') : '')
      + (body.turned_face && head && head.key === 'with_body' ? ', ' + body.turned_face : '')
      + (X.side ? ', ' + X.side.body : '');
    var TT = C.turnText ? C.turnText(t, sc) : null;   /* 고개 · 몸 좌우(scene.turn, 2026-11-20 — 공용 모듈 turnText) */
    if (ev) { var lockText = C.backLock ? C.backLock(t, sc) : '';   /* 사건 컷 — 프레이밍 · 카메라 · 화면 자리만(몸 방향 · 고개 · 뒤쪽 몸 줄 없음), 환경 컷은 인물이 삼분의 일까지 */
      out.push('COMPOSITION: ' + [(f && f.en) || sc.frame, cam && cam.en].concat(X.comp.filter(function (x) { return x !== lockText; }), sc.frame === 'environmental' ? [CL.eventWide] : []).filter(Boolean).join('; ') + '.'); }
    else out.push('COMPOSITION: ' + [(f && f.en) || sc.frame, (TT && TT.body) || bodyText, TT ? TT.head : head && head.key !== 'with_body' && (bl ? bl.head : head.en), cam && cam.en].concat(X.comp, TT ? [TT.lock] : []).filter(Boolean).join('; ') + '.');
    var lens = C.lens(t, sc.frame);
    if (lens) out.push('Lens / perspective: ' + ((T.LENS_GUIDES[lens] || [])[1] || lens));
    var r = C.hand(t, sc.right), both = r && r.both && sc.right === sc.left;
    if (ev) { /* 사건 컷 — 손 · 소품 · 다리 · 시선은 사건이 정한다 */ }
    else if (both) out.push('BOTH HANDS: ' + r.en + '.');
    else ['right', 'left'].forEach(function (side) {
      var k = sc[side], h = C.hand(t, k), text;
      if (k === 'prop') text = fill(CL.handBusy, { side: side });
      else if (h) text = h.en.replace('{side}', side) + (h.elbow ? ', her elbow ' + h.elbow : '');
      if (text && RD && RD.drop.indexOf(side) >= 0) { if (rAt < 0) rAt = out.length; return; }   /* 기질 반응이 이 손을 맡는다 */
      if (text) out.push(side.toUpperCase() + ' HAND: ' + text + X.where(side) + '.');
    });
    if (bl && bl.arm && !both && !ev) out.push(bl.arm);
    if (u && pr && !ev) {
      var thing = pr.signature ? (trim(sc.ownProp) || fill(CL.signatureProp, m)) : pr.weapon && isWeapon(m.hold) && (pr.key !== 'war_bow' || /\bbows?\b/i.test(m.hold)) ? noDot(m.hold) : pr.en,   /* 무기 손질(2026-11-25) — 그 장수의 무기가 무기 글이면 그것 */   /* 캐릭터만의 컷은 그 직업의 도구(ownProp) */ action = u.en.replace('{prop}', thing);
      var side = sc.right === 'prop' ? 'right' : 'left';
      out.push('PROP: ' + (u.hands === 'both' ? fill(CL.propBoth, { action: action, right: (u.grip || {}).right, left: (u.grip || {}).left }) : fill(CL.propOne, { side: side, action: action })) + '.');
      if (pr.signature && CL.signatureWhole && !trim(sc.ownProp)) out.push(CL.signatureWhole);
      if (gearCare(t, sc) && CL.gearCare) out.push(CL.gearCare + (pr.weapon && CL.signatureWhole ? ' ' + CL.signatureWhole.replace(/^SIGNATURE ITEM SHAPE: it/, 'The weapon') : ''));   /* 무기 · 갑옷 손질 — 일상컷 「무기 없음」 규칙의 한 가지 예외(2026-11-25) */   /* 캐릭터만의 컷의 직업 도구엔 무기 모양 줄을 안 붙인다 */
    }
    var lgt = C.legText ? C.legText(t, sc) : ((C.leg(t, sc.legs) || {}).en || '');   /* 다리 줄 — 누운 자세는 그 자세의 다리 글 · 몸 방향(공용 모듈 legText, 2026-12-03) */
    if (lgt && f && f.legs && !ev) out.push('LEGS: ' + lgt + '.');
    if (gaze && !ev && !RX) out.push('GAZE: ' + gaze.en + '.');
    /* 표정은 버전2 표(눈썹·눈꺼풀·입만), 없으면 표정 문장에서 시선 말을 뗀 것. 몸이 「뒤」 이고 고개를 안 돌리면 얼굴이 안 보여 싣지 않는다 */
    var faceHidden = !ev && body && body.face_hidden && !(head && head.look_back);
    var exprText = trim(sc.expr) && ((t.v2.expressions || {})[sc.expr] || exprNoGaze(T.EXPRESSION_DETAIL[sc.expr] || sc.expr));
    if (exprText && ev && !RX) out.push('EXPRESSION: ' + exprText + '.' + CL.eventExpr);   /* 사건 컷 — 분명하게(은은하게 · 눈썹 펴고 · 입 다문 꼬리 없이) */
    else if (exprText && !faceHidden && !RX) out.push('EXPRESSION: ' + exprText + '.' + (T.EXPR_TAIL || '') + casualExprTail(sc.expr, gaze && gaze.key));   /* 기질 반응이 있으면 표정 줄 · 꼬리(EXPR_TAIL · 눈 · 눈썹 · 입)째 반응이 대신 */
    if (RX) out.splice(rAt >= 0 ? rAt : out.length, 0, TM.reactionLine(RX, RD));   /* 처음 뺀 줄 자리(사건 시선 · 브이 손), 없으면 표정 자리 */
    if (trim(sc.scene)) out.push('Scene note: ' + quoted(RX && TM.stripScene ? TM.stripScene(trim(sc.scene)) : sc.scene));   /* 반응이 있으면 장면 메모의 기분 말(「happily」 · 「a shy smile」 …)은 뺀다(기질 2판) */
    if (trim(sc.custom)) out.push('Note: ' + quoted(sc.custom));
    T.LOCAL_AXES.forEach(function (k) {
      var v = sc.axes && sc.axes[k];
      if (!v || v === 'AUTO' || (T.ADVANCED_OPTIONS[k] || []).indexOf(v) < 0) return;
      var closeGuide = f && f.close && T.CLOSE_AXIS_GUIDES[k] && T.CLOSE_AXIS_GUIDES[k][v];
      out.push(k + ': ' + v + ' — ' + noSlipOff(k, closeGuide || T.SCENE_AXIS_GUIDES[k][v][1], sc));
    });
    return out;
  }

  /* 고정값 — 두 축과 화면비는 비었거나 AUTO 면 고정값(IMAGE_RULES 일상컷 고정값). 손으로 고른 값은 그대로 */
  function casualFixed(scene) {
    var F = T.CASUAL_FIXED, axes = Object.assign({}, scene.axes || {});
    Object.keys(F.axes).forEach(function (k) { if (!axes[k] || axes[k] === 'AUTO') axes[k] = F.axes[k]; });
    if (axes.skin_exposure === 'bold' && cosplayModest(scene)) axes.skin_exposure = 'moderate';   /* 수위 낮춤 코스프레 컷 — 노출 축을 올리지 않는다(2026-12-01) */
    /* 자유 설계 컷은 늘 2:3(2026-11-23 — 화면비는 계획의 자세 · 프레이밍이 정하는데 자유 칸은 그것을 맡은 쪽이 짓는다) */
    return { axes: axes, aspect: !(scene.ofree || scene.sfree) && T.ASPECT_FRAME[trim(scene.aspect)] ? trim(scene.aspect) : F.aspect };
  }
  /* 짧은 판 · 칸 꼴의 Output 줄 — 화면비대로(2026-11-23) */
  function outputLine(aspect) { var SH = T.CASUAL.short; return (SH.outputs || {})[aspect] || SH.output || ''; }

  /* 참고 그림의 세계 — 그 카드가 사는 세계여야 한다. 아니면 '' */
  function casualWorld(D, key, world) { return worldsOf(D, key).indexOf(world) >= 0 ? world : ''; }
  function worldRow(world) { return T.WORLDS.filter(function (w) { return w.key === world; })[0] || null; }

  /* 일상컷 지시문 — opts = { world, style, tree, tree2 }. world 는 참고 그림(그 카드의 세계 그림)의 세계 — 없거나 그 카드가 안 사는 세계면 ''. 차례는 game 의 buildCasualV2 와 같다:
     INPUT → CHARACTER → DESIGN → STYLE → AGE → OUTPUT → FRAME·CROP → 시대 줄 → (SCREENS) → SCENE (chosen) → WARDROBE → ANGLE → (LOOK-BACK) → ONE MAIN FIGURE → ANATOMY → BODY → HANDS */
  /* 일상컷 — 얼굴 · 화풍은 첨부 그림에 맡긴다(2026-11-03). 화풍 문장 · 얼굴 문장을 새로 주면 GPT 세션이 첨부 그림의 얼굴을 그 말대로 다시 그렸다
     (헬륨 메카 일상 — 사용자 「일상컷 저거 너무 이상해」 → 이 세 줄로 「이제 좀 낫네」). STYLE 은 「첨부 그림 그대로」, FACE 줄을 넣고, 표정은 얼굴 안에서 살짝만 */
  /* 조명은 넘기지 않는다 — 장면의 자연광(LIGHT 줄, 2026-11-07 「조명 : 참고 그림 그대로 빼고 > 자연광」) */
  var REF_STYLE = "STYLE: keep the attached image's rendering exactly — the same finish, skin rendering, line weight, colour palette and saturation. Do not restyle her: no more realistic, no more painterly, no more 2D than the attached image. Only the outfit, pose, expression, framing and place change.";
  var REF_FACE = "FACE: exactly the face of the attached image — the same face shape, jawline, eye shape and size, nose, lips and their proportions, and the same skin rendering. Do not add skin texture, pores, harder nose or lip modelling, or any facial definition the attached image does not have. Keep the same face proportions — the same short midface (eyes to mouth) and the same face length-to-width ratio; the angle, bangs or a headpiece never make it look longer. From any camera angle or pose — low or high camera, chin resting on a hand, profile, looking back — keep the reference image's face shape, jaw length and face length-to-width ratio; perspective and pose must never lengthen her lower face or make her jaw look heavier than in the reference.";
  var REF_EXPR = ' Show it mildly, only with her brows, eyelids and mouth corners; her face shape and features stay exactly as in the attached image.';
  function refLock(text, keepStyle, faceTail) {
    var out = [], faced = false, RF = (keepStyle ? REF_FACE.replace(' Do not add skin texture, pores, harder nose or lip modelling, or any facial definition the attached image does not have.', '') : REF_FACE) + (faceTail ? ' ' + faceTail : '');   /* 화풍을 다시 적는 판은 피부결 금지 문장을 뺀다(그 화풍이 미세 결을 정한다) */
    String(text).split('\n\n').forEach(function (p) {
      if (/^STYLE: /.test(p)) { out.push(keepStyle ? p : REF_STYLE); return; }
      if (/^FINAL CHECK: /.test(p)) return;
      if (/^AGE: the same adult woman as in the attached image/.test(p)) { out.push(RF); faced = true; return; }
      out.push(/^EVENT — /m.test(p) ? p : p.replace(/^EXPRESSION: .*$/m, function (l) { return l.replace(/\s+$/, '') + REF_EXPR; }));   /* 사건 컷의 표정 줄은 이미 「분명하게」(2026-11-29) */
    });
    if (!faced) { var i = out.findIndex(function (p) { return /^CHARACTER: /.test(p); }); out.splice(i >= 0 ? i + 1 : 1, 0, RF); }
    return out.join('\n\n');
  }
  /* 짧은 일상컷을 쓰는 판 — 판이 casualShort: false 면 옛 꼴, 아니면 짧은 꼴(2026-11-08 사용자 「다른 화풍도 켜주고」). */
  function casualShortOn(S, styleKey) { var row = styleRow(S, styleKey) || {}; return row.casualShort === false || row.casualLegacy ? false : !!(row.casualShort || T.CASUAL.shortAll); }
  /* 짧은 일상컷의 화풍 단락 — 일상 묶음 글 > 일상 글 > 세계 글, kv 판은 1절에서 머리 · 장르 고정을 뗀 앞 문장들(120낱말까지) */
  function shortStyle(S, styleKey) {
    var row = styleRow(S, styleKey) || {};
    var t = trim((row.casualKit || {}).style) || styleText(S, styleKey, 'casual') || styleText(S, styleKey, 'text') || String(row.section1 || '');
    t = String(t).replace(/^1\. RENDERING STYLE[^\n]*\n/, '').replace(/^STYLE:\s*/, '').split('GENRE LOCK')[0].replace(/\s+/g, ' ').trim();
    t = t.replace(/\s*[—-]\s*the same rendering quality as the attached image\.?/i, '.');
    var w = t.split(' ');
    if (w.length > 120) { var cut = w.slice(0, 120).join(' '); t = cut.lastIndexOf('.') > 0 ? cut.slice(0, cut.lastIndexOf('.') + 1) : cut; }
    return t;
  }
  /* 동물 줄(2026-11-23) — 돌봄 장소(묶음 companion)는 한 사람 + 동물 한 마리, 동물원 · 수족관 · 동물 카페 · 연못(animals)은 배경에만, 나머지는 동물 없음.
     끝 줄(짧은 판 SH.end · 칸 꼴 K.end)의 「One figure in focus」 를 돌봄 장소에선 동료 줄로, 아니면 뒤에 동물 줄을 붙인다. 자유 설계 칸은 장소가 없어 동물 없음 */
  function creatureKind(t, sc) {
    var C = root.AtelierCasualTreeV2, k = sc && !isFree(sc) && sc.place;
    if (!k || !C) return 'none';
    return C.companionAt(t, k) ? 'companion' : C.animalsAt && C.animalsAt(t, k) ? 'background' : 'none';
  }
  function creatureEnd(t, sc, end) {
    var CR = T.CASUAL.creatures, k = creatureKind(t, sc);
    if (k !== 'companion') return end + ' ' + CR[k];
    return end.replace(/^One figure in focus[.,]\s*(\w)/, function (all, ch) { return CR.companion + ' ' + ch.toUpperCase(); });
  }
  function buildCasualShort(S, opts, c, wr, t, sc, m, close, key, aspect) {
    var C = root.AtelierCasualTreeV2, CL = T.CASUAL, SH = CL.short, row = styleRow(S, opts.style);
    var st = shortStyle(S, opts.style);
    var ex = SH.expose[((sc.axes || {}).skin_exposure) || 'bold'] || SH.expose.bold;
    var evS = eventRow(t, sc), free = isFree(sc), det = casualDetailsV2(sc, t, m, cosplayData(opts)).filter(function (l) { return !/^(?:overall_intensity|skin_exposure):/.test(l); }).map(function (l) {
      if (/^Outfit: /.test(l) && !free) return l.replace(/\.?\s*$/, '') + ', ' + ex + ', ' + SH.body + '.';
      if (/^EXPRESSION: /.test(l)) { var i = l.indexOf('. '); return i > 0 ? l.slice(0, i + 1) + (evS ? CL.eventExpr : '') : l; }   /* 사건 컷은 「분명하게」 꼬리(2026-11-29) */
      return l;
    });
    if (evS && evS.world) det.push(fill(CL.eventAround, { world: evS.world }));
    if (free) det.push('Outfit fit: ' + ex + ', ' + SH.body + '.');   /* 자유 설계 컷 — 노출 · 몸 줄은 덩어리 밖 한 줄로(채우는 쪽이 지우지 않게) */
    var lines = [fill(SH.input, m), outputLine(aspect), SH.face, 'Style: ' + st + ' ' + SH.keep].filter(Boolean);   /* 크기 줄(2026-11-09) */
    var wp = det.some(function (l) { return l.indexOf(CL.worldPlace) >= 0; }), era = C.era(t, sc.era);
    if (wp && era) lines.push(casualEraLine(c, era, m, wr.key, t, sc.place));   /* 「그 세계의 자리」 장소일 때만 세계 글 */
    lines.push(det.join('\n'));
    if (close && !free) lines.push('Framing: ' + T.CROP_EDGE[trim(sc.frame)] + '.');
    var cos = isCosplay(sc);   /* 게임 코스프레 컷(2026-11-15) — 머리 장식 줄은 코스튬 몫, 코스튬 줄, 전설 · 무기 장신구 줄 없이 */
    if (cos) lines.push(SH.headwearCosplay, cosplayWords(SH.cosplay, sc, cosplayData(opts))); else if (SH.headwear) lines.push(SH.headwear);
    if (m.traits && !cos) lines.push(fill(SH.legend, m));
    if (isWeapon(m.hold) && !cos && !gearCare(t, sc)) {
      var forms = SH.charmForms, h = 2166136261, k = [key, wr.key, sc.place, sc.item, sc.frame].join('|');
      for (var i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      lines.push(fill(SH.charm, Object.assign({}, m, { form: sc.charm && forms.indexOf(sc.charm) >= 0 ? sc.charm : forms[h % forms.length] })));   /* 장마다 다른 꼴(머리꽂이 고정이 아니게) */
    }
    var fig = figureLine(c, wr.key, false, opts.refFree); if (fig) lines.push(fig);   /* 체형 줄(2026-11-15) */
    var mid = midriffLine(c, wr.key); if (mid) lines.push(mid);   /* 슬림 근육형 식스팩(2026-11-12) */
    var gl = byKey(CL.glosses, sc.gloss); if (gl) lines.push(gl.en);   /* 고른 피부 광택 단계만(안 고르면 화풍대로) */
    lines.push(trim(row.casualLight) || SH.light, creatureEnd(t, sc, SH.end));
    return lines.join('\n\n');
  }
  /* 소품 · 장신구의 시대(2026-11-18 사용자 「삼국지 같은 경우 중세의 현재인데 중국식 술잔이나 물건들이 나오던데」 → 「추천소품도 시대 장소에 맞게 바꿔줘」) —
     CHARACTER · WARDROBE 의 「Three Kingdoms identity」 와 DESIGN 의 고사 · 진영 색(white jade …) · PROP 의 고사 물건이 세계 · 시대와 상관없이 중국 골동품을 불렀다.
     판타지 · 메카 세계는 정체성 말을 그 세계 말로, 지금 현실(어느 세계든) · 판타지 세계 안 · 메카 세계 안 컷엔 OBJECTS 줄(물건은 그 시대 · 그 세계의 꼴, 중국 골동품 없음)과
     DESIGN 의 재질 낱말을 색 이름으로. 삼국지 세계 안 · 역사의 자리 · 게임 코스프레 컷은 그대로 */
  var ERA_OBJ = {
    present: "OBJECTS: any identity accessory or object, including the one PROP names, takes a present-day form that fits this place — a charm, a hairpin, a phone strap, a modern cup or bottle; no Chinese antique objects such as jade carvings, porcelain wine cups, bronze vessels or paper lanterns.",
    fantasy: "OBJECTS: any identity accessory or object, including the one PROP names, takes the form of her medieval western-fantasy kingdom — a carved pendant, a pewter goblet, a leather-bound charm, a brass lantern; no Chinese antique objects such as jade carvings, porcelain cups or paper lanterns.",
    mecha: "OBJECTS: any identity accessory or object, including the one PROP names, takes the form of her mecha world — a sleek metal charm, a tech tag, a glass-and-steel cup; no Chinese antique objects such as jade carvings, porcelain cups or paper lanterns."
  };
  var IDENTITY_WORD = { fantasy: 'medieval-fantasy', mecha: 'mecha-world' };
  function eraObjectsKind(world, era) {
    if (era === 'heritage') return '';
    if (era === 'now') return 'present';
    if (era === 'nation' && (world === 'fantasy' || world === 'mecha')) return world;
    return '';
  }
  function eraObjects(text, world, era, cos) {
    if (!text || cos) return text;
    var out = String(text), w = IDENTITY_WORD[world];
    if (w) out = out.replace(/Three Kingdoms identity/g, w + ' identity');
    var kind = eraObjectsKind(world, era); if (!kind) return out;
    var L = out.split('\n'), i = L.findIndex(function (l) { return /^DESIGN \(accessory hints only\): /.test(l); });
    if (i >= 0) L[i] = L[i].replace(/\bwhite jade\b/gi, 'soft white').replace(/\bjade green\b/gi, 'deep green').replace(/\bjade\b/gi, 'green');
    var at = i >= 0 ? i : L.findIndex(function (l) { return /^CHARACTER: /.test(l); });
    if (at >= 0) L.splice(at + 1, 0, '', ERA_OBJ[kind]);
    return L.join('\n');
  }
  function buildCasual(D, S, key, scene, opts) {
    var wr = worldRow(casualWorld(D, key, (opts || {}).world)), sc = scene || {};
    return eraObjects(buildCasual0(D, S, key, scene, opts), wr ? wr.key : '', sc.era, isCosplay(sc));
  }
  function buildCasual0(D, S, key, scene, opts) {
    opts = opts || {}; scene = scene || {};
    var C = root.AtelierCasualTreeV2, C1 = root.AtelierCasualTree, CL = T.CASUAL;
    if (!C || !C1 || !opts.tree || !opts.tree2) throw new Error('Casual tree v2 needs lib/casual-tree.js, lib/casual-tree-v2.js, data/casual-tree.json and data/casual-tree-v2.json');
    var c = card(D, key); if (!c) return '';
    var wr = worldRow(casualWorld(D, key, opts.world)); if (!wr) return '';
    var t = C.make(opts.tree2, opts.tree), g = casualCard(c, wr.key), m = Object.assign(casualVars(c, wr.key), { world_key: wr.key, world_en: wr.en.charAt(0) + wr.en.slice(1).toLowerCase(),
      shade_seed: shadeSeed(key, wr.key, opts.n), hair_hue: hairHue(D, key, wr.key) }), fx = casualFixed(scene);   /* 옷 색 shade 가 없는 장면의 결정 규칙 몫(2026-11-16) */
    var sc = kidsScene(t, C.repair(t, Object.assign(sceneV2(scene), { axes: fx.axes }), g)), f = C.frame(t, sc.frame);
    var body = (t.v2.body || []).filter(function (r) { return r.key === sc.body; })[0] || {};
    var head = (t.v2.head || []).filter(function (r) { return r.key === sc.head; })[0] || {};
    var free = isFree(sc), close = !free && T.CLOSE_FRAMES.indexOf(trim(sc.frame)) >= 0, lines = [];   /* 자유 설계 컷은 구도도 자유 — 크롭 · 시대 · 화면 · 돌아보기 줄 없이 */
    /* 짧은 판(2026-11-08) — 판에 casualShort 가 있으면 화풍 단락 + 계획 칸 + 꼭 필요한 줄만(T.CASUAL.short) */
    if (sectionsOn(S, opts.style, 'casual')) return buildCasualSections(S, opts, c, wr, t, sc, m, close, key, fx.aspect);   /* 칸 꼴 정리판(2026-11-10) */
    if (casualShortOn(S, opts.style)) return buildCasualShort(S, opts, c, wr, t, sc, m, close, key, fx.aspect);   /* 화면비 — Output 줄(2026-11-23) */
    /* 자연판(기준 판 v7, 2026-11-06 — 사용자가 가져온 identity-preserve 일상컷 꼴): 편집 · 잠금 · 바꿀 것만. 계획 칸(장소 · 옷 · 자세 · 손 · 소품 · 구도 · 표정)은 같은 줄로, 강도 · 노출 축 줄은 뺀다 */
    var NAT = styleRow(S, opts.style).casualNatural;
    if (NAT) {
      var det = casualDetailsV2(sc, t, m, cosplayData(opts)).filter(function (l) { return !/^(?:overall_intensity|skin_exposure):/.test(l); });
      var evN = det.some(function (l) { return /^EVENT — /.test(l); });   /* 사건 컷의 표정 줄은 이미 「분명하게」(2026-11-29) */
      det = det.map(function (l) { return /^EXPRESSION: /.test(l) && !evN ? l.replace(/\s+$/, '') + REF_EXPR : l; });   /* 표정은 얼굴 안에서만 — 옛 판과 같은 꼬리 */
      var evNR = eventRow(t, sc); if (evNR && evNR.world) det.push(fill(CL.eventAround, { world: evNR.world }));   /* 주변의 반응 — 자연판엔 ONE MAIN FIGURE 줄이 없어 한 줄로 */
      var era0 = C.era(t, sc.era);
      var cosN = isCosplay(sc);   /* 게임 코스프레 컷 — 옷이 첨부 그림 색을 따르라는 말을 떼고 코스튬 WARDROBE, 무기 장신구 없이(2026-11-15) */
      return [NAT.head, NAT.lock, (cosN ? cosplayWords(fill(NAT.change, m).replace(/; the outfit may echo [^.]*\./, '.').replace(/the everyday outfit below/g, 'the game cosplay below') + '\n' + CL.wardrobeCosplay, sc, cosplayData(opts)) : fill(NAT.change, m) + (isWeapon(m.hold) && CL.weaponCharm && !gearCare(t, sc) ? '\n' + fill(CL.weaponCharm, m) : '')),
        'SCENE:\n' + det.join('\n'),
        CL.faceLight || '',
        CL.bodyLine || '',
        (close ? fill(CL.crop, { edge: T.CROP_EDGE[trim(sc.frame)] }) + '\n' : '') + (era0 && !free ? casualEraLine(c, era0, m, wr.key, t, sc.place) + '\n' : '') + (C1.screens(t.v1, sc.place) && !free ? fill(CL.screens, m) + '\n' : '') + NAT.comp].join('\n\n');
    }
    var cos = isCosplay(sc);   /* 게임 코스프레 컷(2026-11-15) — CHARACTER · OUTPUT · WARDROBE 를 코스튬 글로, DESIGN(전설은 장신구로만) · 무기 장신구 줄 없이 */
    lines.push(fill(CL.input, m));
    lines.push(cos ? cosplayWords(fill(CL.character.cosplay, m), sc, cosplayData(opts)) : fill(CL.character.general, m));
    if (m.traits && !cos) lines.push(fill(CL.design, m));
    if (isWeapon(m.hold) && CL.weaponCharm && !cos && !gearCare(t, sc)) lines.push(fill(CL.weaponCharm, m));
    var st = (styleRow(S, opts.style).casualKit || {}).style || styleText(S, opts.style, 'casual') || styleText(S, opts.style, 'text'); lines.push('STYLE: ' + st);   /* 화풍 글이 없는 판(kv)도 이 자리 — refLock 이 「첨부 그림 그대로」 로 바꾼다 */
    if (trim(styleRow(S, opts.style).casualStyleAfter)) lines.push(trim(styleRow(S, opts.style).casualStyleAfter));   /* 피부 마감 줄 — STYLE 바로 뒤(화풍공방 시험 꼴, 2026-11-11) */
    lines.push(CL.age);
    lines.push(cos ? cosplayWords(CL.outputCosplay, sc, cosplayData(opts)) : CL.output);
    lines.push(fill(CL.frame, { frame: T.ASPECT_FRAME[fx.aspect] }));
    if (close) lines.push(fill(CL.crop, { edge: T.CROP_EDGE[trim(sc.frame)] }));
    var era = C.era(t, sc.era); if (era && !free) lines.push(casualEraLine(c, era, m, wr.key, t, sc.place));
    if (C1.screens(t.v1, sc.place) && !free) lines.push(fill(CL.screens, m));
    lines.push('SCENE (chosen):\n' + casualDetailsV2(sc, t, m, cosplayData(opts)).join('\n'));
    var KIT = styleRow(S, opts.style).casualKit, kl = KIT && c.general ? kvLook(c, styleRow(S, opts.style)) : null;   /* 판의 일상컷 묶음(2026-11-08 kv_cgi_hikey — 사용자 「skin,light는 바꿔주고, style은 지시문 쪽, 얼굴묘사는 … 원래 케릭터의 설계 외형으로. body line은 지금 공방 유지」) */
    var gl = byKey(CL.glosses, sc.gloss), csk = gl ? gl.en : styleRow(S, opts.style).casualSkin;
    var CLG = styleRow(S, opts.style).casualLegacy, lg = styleRow(S, opts.style).legacy25 || (CLG ? styleRow(S, CLG).legacy25 : null) || null;   /* 2.5 API 판(2026-11-09) — 자연광 · 몸 라인 · 첨부 그림 잠금은 2.6 맞춤이라 뺀다. casualLegacy: 일상컷만 그 판의 2.5 글 꼴로 */
    var AV = styleRow(S, opts.style).avoid || [], avLine = AV.length ? 'AVOID: ' + AV.join(', ') + '.' : '';
    if (KIT) { lines.push(fill(KIT.skin, { skin: kl ? kl.skin : 'her own skin tone' })); if (gl) lines.push(gl.en); lines.push(KIT.light); }   /* 피부색 칸 · 하이키 조명 — 고른 광택 단계는 그 뒤에 */
    else { if (csk) lines.push(csk); if (CL.faceLight && !(lg && lg.casualLight === false)) lines.push(CL.faceLight); }   /* 자연광 — 일상컷 공통(2026-11-06 얼굴 → 2026-11-07 몸까지) */
    if (CL.bodyLine && !(lg && lg.casualBodyLine === false)) lines.push(CL.bodyLine);   /* 몸 라인 — 일상컷 공통(2026-11-07) */
    /* 기준 판 v5 — 일상컷에만 피부 광택(2026-11-06). 고른 단계(scene.gloss)가 있으면 그것, 없으면 화풍 기본 */
    lines.push(cos ? cosplayWords(CL.wardrobeCosplay, sc, cosplayData(opts)) : close ? CL.wardrobeClose : CL.wardrobe);
    lines.push(CL.angle);
    /* 등이 카메라 쪽이고 고개를 어깨 너머로 돌렸을 때만 — 눈은 GAZE 줄이 정한다 */
    var evR = eventRow(t, sc);   /* 사건 컷(2026-11-29) — 돌아보기 줄 없음, 주변이 사건에 반응(world) */
    if (body.far && head.look_back && !free && !evR) lines.push(CL.lookBack);
    lines.push(fill(creatureKind(t, sc) === 'companion' ? CL.figureCompanion : evR && evR.world ? CL.figureEvent : CL.figure, Object.assign({}, m, evR && evR.world ? { world: evR.world } : {})) + (creatureKind(t, sc) === 'companion' ? '' : ' ' + CL.creatures[creatureKind(t, sc)]), close ? CL.anatomyClose : CL.anatomy);
    var fig = figureLine(c, wr.key, true, opts.refFree); if (fig) lines.push(fig);   /* 체형 줄 — ANATOMY 다음(2026-11-15) */
    var mid = midriffLine(c, wr.key, true); if (mid) lines.push(mid);   /* 슬림 근육형 식스팩(2026-11-12) */
    lines.push(CL.body, CL.hands);
    if (avLine) lines.push(avLine);   /* 판 몫 Avoid — 맨 끝(화풍공방 시험 꼴) */
    if (lg && lg.casualRefLock === false) return lines.join('\n\n');   /* 2.5 API 판 — 11-02 꼴처럼 화풍 글 · AGE 줄 그대로 */
    return refLock(lines.join('\n\n'), !!KIT, KIT && kl ? fill(KIT.face, kl) : '');
  }

  /* 올릴 파일 이름 — <카드>_<세계>_<화풍>_f_casual<n>.webp (IMAGE_RULES.md 3절). 세계는 참고 그림의 세계 */
  function casualFile(key, world, styleKey, n) { return fileName(key, world, styleKey, n || 1); }

  /* 기록 내보내기 — 그림 저장소 records/<카드>/<세계>-casual<n>.<화풍>-ui.json. ref 는 참고 그림(그 세계 그림) 파일 이름. 장면은 다시 검사한 뒤의 값(생성기가 보인 것과 같다) */
  function casualRecord(D, S, key, scene, opts, n) {
    opts = opts || {}; n = n || 1;
    var styleKey = opts.style || (S && S['default']), c = card(D, key), C = root.AtelierCasualTreeV2, world = casualWorld(D, key, opts.world);
    var fx = casualFixed(scene || {}), sc = sceneV2(scene);
    sc.axes = fx.axes; sc.aspect = fx.aspect;
    if (C && opts.tree && opts.tree2) sc = Object.assign(C.repair(C.make(opts.tree2, opts.tree), sc, c ? casualCard(c, world) : null), { aspect: fx.aspect });
    /* 옷 색 shade — 장면에 없으면 조립부가 정한 것(결정 규칙)을 기록 장면에 적는다(2026-11-16 — 계획기가 그린 기록의 scene.shade 로 쓴 수를 센다) */
    if (C && opts.tree && opts.tree2) {   /* 색 줄이 안 붙는 컷(묶음 없음 · 색 고정 옷 · 코스프레 · 자유 설계)엔 shade 를 남기지 않는다 */
      var t0 = C.make(opts.tree2, opts.tree), it0 = C.item(t0, sc.ofam, sc.item), fm0 = C.family(t0, sc.ofam), oen0 = trim(sc.outfit) || (it0 && it0.en) || (fm0 && fm0.en) || '';
      var sh0 = world && !isFree(sc) && !isCosplay(sc) && !colorFixed(oen0) && shadeOf(sc, shadeSeed(key, world, n), hairHue(D, key, world));
      if (sh0) sc.shade = sh0.key; else delete sc.shade;
    }
    var rec = { atelier: 'samguk', card: key, faction: c ? c.general.faction : '', slot: 'casual' + n, treeV: 2, world: world, style: styleKey, styleVersion: styleVersion(S, styleKey),
      ref: world ? fileName(key, world, styleKey) : '', scene: sc, file: world ? casualFile(key, world, styleKey, n) : '', prompt: buildCasual(D, S, key, scene, Object.assign({}, opts, { n: n })), date: new Date().toISOString().slice(0, 10) };
    if (opts.refFree) rec.refDesign = 'gpt_free';   /* 참고 그림이 GPT 임의 설계 — 체형 줄이 그림의 몸만(2026-11-15) */
    return rec;
  }

  root.AtelierPrompt = { planWorldWardrobe: planWorldWardrobe, worldWardrobeOptions: worldWardrobeOptions, worldFillFace: function (D, key, world) { var c = card(D, key); return c ? faceOpts(c, world) : {}; }, worldFillTemplate: worldFillTemplate, worldFillErrors: worldFillErrors, worldFillPicks: worldFillPicks, hairFamilyPlan: hairFamilyPlan, designKeys: designKeys, hasAlt: hasAlt, variantOf: variantOf, silKey: silKey, designWithPick: designWithPick, worldFillOpts: function (D, key, world, opts) { var c = card(D, key); return c ? fillOpts(c, world, opts) : {}; }, detailKeys: function (D, key, world) { var c = card(D, key); return c ? detailKeys(c, world) : []; }, detailText: function (D, key, world, opts) { var c = card(D, key); opts = opts || {}; return c ? detailText(c, world, normLook(opts.look), normShot(D, key, world, opts.shot)) : ''; }, designSummary: designSummary, card: card, cards: cards, worldsOf: worldsOf, general: general, factionOf: factionOf,
    bodyText: bodyText, paletteOf: function (D, key, world) { var c = card(D, key); return c ? paletteText(c, world) : ''; }, build: build, fileName: fileName, record: record, styleText: styleText, styleVersion: styleVersion, traitsOf: traitsOf,
    lookOf: lookOf, normLook: normLook, scenesOf: scenesOf, normShot: normShot, silOf: silOf, glossDefault: glossDefault, colorFixed: colorFixed, sectionsOn: sectionsOn, casualShortOn: casualShortOn, shortStyle: shortStyle, worldShortOn: worldShortOn, buildWorldFree: buildWorldFree, situsFor: situsFor, situFits: situFits, denierFits: denierFits, exposureOpenOf: function (key, world) { return exposureOpenOf(T.WORLDS.filter(function (w) { return w.key === world; })[0], key, world); }, holdOf: holdOf, isWeapon: isWeapon, casualHold: casualHold, faceItems: faceItems, silhouetteItems: silhouetteItems, identityParams: identityParams, paramValues: paramValues, exposureLine: exposureLine,
    buildCasual: buildCasual, casualWorld: casualWorld, casualFile: casualFile, casualRecord: casualRecord, casualDetailsV2: casualDetailsV2, placeEn: placeEn, placeKo: placeKo, exprNoGaze: exprNoGaze, sceneV2: sceneV2, casualFixed: casualFixed, isFree: isFree, freeDesign: freeDesign, freeBlockOf: freeBlockOf,
    hueOf: hueOf, hairHue: hairHue, hairKey: hairKey, shadesOf: shadesOf, shadeAuto: shadeAuto, shadeOf: shadeOf, shadeSeed: shadeSeed,
    COSPLAY_FAM: COSPLAY_FAM, isCosplay: isCosplay, cosplayCut: cosplayCut, cosplayList: cosplayList, cosplaySource: cosplaySource, cosplayModest: cosplayModest, cosplayWords: cosplayWords, cosplaySignatureLine: cosplaySignatureLine, cosplayOutfit: cosplayOutfit, cosplayNeedsFill: cosplayNeedsFill, cosplayAgainScene: cosplayAgainScene, cosplayRecord: cosplayRecord, cosplayData: cosplayData };
})(typeof window !== 'undefined' ? window : globalThis);
