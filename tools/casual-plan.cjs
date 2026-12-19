#!/usr/bin/env node
const CO = require('../lib/cosplay-outfits.js');
/* 일상컷 묶음 계획 — 한 장수의 한 세계 일상컷 여덟 장(2026-11-30 새 판 — 옛 판 화풍은 일곱 장 그대로, tools/casual-size.cjs. 2026-11-11 일곱 — 11-09 여섯, 전엔 다섯)을 서로 겹치지 않게 한 번에 짠다(2026-11-02, element-atelier 의 tools/casual-plan.cjs 를 삼국지 꼴로 —
   사용자 「일상컷 계획 도구도 옮겨와줘」). 장수는 세계마다 다른 사람이라 **세계마다 여덟 장**(그 세계 그림을 참고 그림으로, IMAGE_RULES 2절) — 여덟째는 보통 계획 장면 컷, 장면 컷 하나엔 인물 사건이 꼭 한 장(2026-11-30).

   생성기(lib/studio.js)와 같은 lib/casual-tree-v2.js · lib/prompt-sam.js 로 칸마다 장면을 고르고, 생성기 「기록 내보내기」 와 같은 꼴의
   기록(<세계>-casualN.<화풍>-ui.json)과 지시문을 쓴다. 지키는 묶음 규칙(한 세계 묶음 안):
     - 세 장은 정해 둔 갈래(사용자 2026-11-02 「각각 1장해서 2장은 확정」 · 2026-11-09 「1번 내용을 필수갈래에 … 필수컷이 3장은 확정」) — 노출 갈래 한 장(란제리풍 · 수영복 · 역할극 의상) +
       세계 안 갈래 한 장(세계 안의 방 · 목욕탕 · 지붕 · 여관 · 서재 · 부엌 · 군영 · 정원 · 다리 · 사당 · 숲길 · 나루에서 홈웨어 · 란제리 · 목욕 차림 · 수영복) +
       게임 코스프레 한 장(2026-11-15 — 상황 노출 자리, pickCosplay: data/game-cosplay.json 의 게임 · 재단을 세 공방(삼국 · 원소 · pkm) 쓴 기록을 합쳐 덜 쓴 것부터), 서로 다른 컷. tools/casual-check.py 와 같은 판정.
       상황 노출은 필수에서만 빠졌다 — 일반 컷 하나에 늘(SITU_RATE — 2026-11-16, 전엔 반쯤, situate — 원소와 같게), 갈래 자유 칸엔 그대로. 상황 필수 시절의 옛 묶음(상황 컷이 셋째)은 그대로 맞다
     - 자유 설계 두 장(2026-11-11 사용자 「장소·활동·자세·구도·의상을 자유롭게 설계해줘 … 필수갈래랑 상황노출 두개를 묶어서 이렇게 가자. 그리고 지금 맡겨놓은 일상컷 1장도 같이 이런식으로」) —
       옷 자유 컷(ofree) 하나 + 갈래 자유 컷(ofree + ofreeFamily — 필수 노출 갈래 큰 범위 + ofreeSitu 'free' — 상황은 맡은 쪽이 짓는다, 같은 날 「상황도 열어주자. 옷도 이제 큰범위로만 지정해줘」) 하나, 필수 셋과 다른 컷. 지시문은 장면 줄 대신 자유 설계 덩어리(lib/prompt-spec.js FREE_DESIGN),
       최근 장면(ofreeRecent — 그림 저장소 기록의 최근 여덟 + 같은 묶음의 다른 컷)을 피하라고 적는다. 칸의 장면 값은 트리에 맞는 그림자 — 그리지 않고 묶음 규칙 · 겹침 · 쓴 횟수 셈에서도 뺀다
     - 장소는 서로 다르게, 장소 묶음은 두 번까지 · 의상 계열은 겹치지 않게(평상복만 두 번) · 시대는 한 가지 두 번까지, 네 장 이상이면 네 시대(지금 현실 · 역사의 자리 · 세계 안 · 무대·환상) 다
     - 자세 추천은 서로 다르게 · 프레이밍은 서로 다르게(먼 컷 · 가까운 컷 하나씩은 꼭) · 몸 방향 한 가지는 두 번까지 · 머리 「어깨 너머」 는 한 장까지
     - 소품은 칸마다 다르게 · 그 장수의 물건(설계표 hold, 없으면 역할의 것)을 든 컷은 한두 장 · 마실 것은 한 장까지 · ⚠ 어색한 조합은 한 장까지
     - 장수 사이에서도 안 쓴 트리 쪽 먼저: 그림 저장소 기록(--usage, 기본 옆의 그림 저장소 모두의 records — sam-atelier-img · sam-atelier-img-2, tools/img-repos.cjs)에서 장소 · 옷 계열 · 옷 · 자세 추천 · 자세 · 길(자세 추천 × 장소) · 소품을 센다(표정은 은은한 열일곱에서 고르게 — 2026-11-03) —
       한 번도 안 쓴 값은 무게 12, 쓴 값은 1/(1+횟수)³(2026-11-02 「가중치 올려줘」 — 전엔 4 와 ²)
   이미 그림이 있는 번호는 짜지 않고, 그 세계의 기록(--records)은 겹침 검사에만 쓴다.

     node tools/casual-plan.cjs <장수> --world <세계> [--style <화풍>] [--slots 1,2,3] [--records <그림 저장소>/records/<장수>] [--seed N] [--out <폴더>] [--usage <폴더>|none] [--cosplay-usage <폴더>,…|none]
   --slots 를 안 주면 그 세계에 등록된 것(data/img.json)을 빼고 묶음 크기(새 판 여덟 · 옛 판 일곱)가 되게(옛 판 여섯 장을 다 그린 세계는 일곱째 — 갈래 자유 컷 — 하나만, 새 판에 일곱 장을 그린 세계는 계획 파일 size 8 이 있을 때만 여덟째 — 아니면 다 찬 옛 묶음) — 번호는 세계마다 따로, 비어 있는 가장 작은 것부터.
   --records 를 안 주면 옆의 그림 저장소 모두의 records/<장수>(2026-11-12 둘째 저장소 sam-atelier-img-2 — 한 장수의 기록이 두 저장소에 나뉠 수 있다). --out 을 주면 칸마다 기록 · 지시문과 plan.json 을 쓴다.
   --usage 는 쉼표로 여럿을 줄 수 있다. --cosplay-usage 는 게임 코스프레 쓴 기록 · 계획의 예약을 읽을 records 폴더들(기본 옆의 세 공방 그림 저장소 모두 — COSPLAY_REPOS).
   2026-12-17: 둘 다 사본 · 요약 · 색인 폴더를 주지 않는다 — 그림 저장소 다섯을 옆에 받아(기록만 받는 sparse 도 된다) 기본값으로. 하나라도 없거나 · 일상컷 기록 꼴이 하나도 없는 폴더거나 · 저장소 이름이 일부만이면 멈춘다(readGaps). 일부러 비우는 길은 none 하나. 읽은 폴더 · 센 수는 plan.json read.usage · read.cosplay
     node tools/casual-plan.cjs <장수> --recosplay <계획 파일> [--out <폴더>] [--seed N] [--style <화풍>]   # 옛 계획의 아직 안 그린 게임 코스프레 칸만 새 규칙으로(2026-11-16)
     node tools/casual-plan.cjs --recosplay-list                                                       # 계획은 있는데 아직 안 그린 pick 칸(카드 · 세계 · 번호)
     node tools/casual-plan.cjs <장수> --world <세계> --check <기록 폴더> [--from N]   # 올리기 전 — 그 세계 묶음이 위 규칙을 다 지키나(다른 세계와 같은 장면도). --from: N 번부터의 새 묶음만, 옛 묶음은 겹침에만
     node tools/casual-plan.cjs <장수> --world all [--fresh] --out <폴더>   # 세계 셋을 한 번에(폴더 아래 plan-<세계>) — 세계끼리 장면을 돌려쓰지 않는다
   --fresh: 옛 묶음은 그대로 두고 그 뒤 번호로 새 묶음(묶음 크기만큼 — 옛 묶음과도 겹치지 않게). --others a.json,b.json: 아직 안 올린 다른 계획도 겹침에 넣는다.
   세계끼리 · 묶음끼리: 같은 장소는 안 되고(세계 안 장소는 세계마다 다른 곳이라 옷 · 자세까지 같을 때만), 같은 옷 계열로 같은 자세 추천도 안 된다(2026-11-02 — 네 장수가 세 세계에 같은 장면 한 벌을 썼다) */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), os = require('node:os');
const ROOT = path.join(__dirname, '..'), REPOS = require('./img-repos.cjs');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { window: {}, console }; vm.createContext(ctx);
for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(read(f), ctx);
const T = ctx.window.AtelierSpec, CT = ctx.window.AtelierCasualTree, C2 = ctx.window.AtelierCasualTreeV2, P = ctx.window.AtelierPrompt;
/* 기질(2026-12-03, lib/temper.js · data/temper.json — 네 공방 같은 사본) — 조립부와 같은 판(vm 안)에 표 · 기질을 넣는다. 기록 · 지시문이 계획의 반응을 쓴다 */
vm.runInContext(read('lib/temper.js'), ctx);
const TM = ctx.window.AtelierTemper.use({ table: JSON.parse(read('data/temper.json')), cast: JSON.parse(read('data/temper-cast.json')) });
const D = JSON.parse(process.env.SAM_DESIGN_FILE ? fs.readFileSync(process.env.SAM_DESIGN_FILE, 'utf8') : read('data/sam-design.json')), S = JSON.parse(read('data/style.json'));   /* SAM_DESIGN_FILE — 검사용 설계표 사본(2026-11-30, tools/prompt-pack.cjs 와 같이) */
const tree = JSON.parse(read('data/casual-tree.json')), tree2 = JSON.parse(read('data/casual-tree-v2.json'));
const GC = JSON.parse(read('data/game-cosplay.json')); ctx.window.AtelierGameCosplay = GC;   /* 게임 코스프레 목록(2026-11-15) — 조립부가 window.AtelierGameCosplay 로 읽는다 */
/* 애니 · 만화 코스프레 목록(2026-12-01 — 원본 game-atelier, 꼴은 게임 목록과 같다 · 목록 칸도 games = 작품). 조립부가 window.AtelierAnimeCosplay 로 읽는다 */
const AC = JSON.parse(read('data/anime-cosplay.json')); ctx.window.AtelierAnimeCosplay = AC;
/* 코스프레 사본이 원본(옆 game-atelier)과 다르면 알린다 — 게임을 더하고 sync 를 깜빡한 때(2026-11-16 사용자 「게임공방에 게임 자료를 늘리면 … 게임코스튬 갈래도 더 추가되게」) */
if (require.main === module) for (const [f, tool] of [['game-cosplay.json', 'game-cosplay.cjs'], ['anime-cosplay.json', 'anime-cosplay.cjs']]) { try { const gcSrc = path.join(ROOT, '..', 'game-atelier', 'data', f), gcMine = path.join(ROOT, 'data', f);
  if (fs.existsSync(gcSrc) && fs.existsSync(gcMine) && fs.readFileSync(gcSrc, 'utf8') !== fs.readFileSync(gcMine, 'utf8')) console.warn(`경고: data/${f} 이 게임공방 원본과 다르다(사본이 옛것) — 게임공방에서 node tools/${tool} sync 하고 이 저장소에서 커밋한다`); } catch (e) { /* 읽기 실패는 계획을 막지 않는다 */ } }
/* --style <화풍> — 그 화풍의 등록 · 기록으로 빈 번호를 센다(2026-11-09 2.5 API 판 api25 — 기본 화풍 그림과 따로). 모듈로 불리면 늘 기본 화풍 */
const ARG_STYLE = require.main === module && process.argv.indexOf('--style') > 0 ? process.argv[process.argv.indexOf('--style') + 1] : '';
if (ARG_STYLE && !S.styles[ARG_STYLE]) { console.error('화풍이 없다: ' + ARG_STYLE); process.exit(2); }
const SIZE = require('./casual-size.cjs');
/* 묶음 크기(2026-11-30 사용자 「… 갈래나 의상 등의 늘은거에 비해 일상컷 수가 적으니 최대 생성 이미지수를 한장씩 더 만드는걸로 할까?」) — 새 판 여덟 장(CASUAL_N), 옛 판 화풍은 일곱 장 그대로(CASUAL_N_OLD — tools/casual-size.cjs).
   2026-11-11 「한 장 더 생성하게 해서 필수갈래 또는 상황 노출을 더 그리게 추가해줘. 그럼 일상컷은 총 7장 되는거야」 — 11-09 「6장으로」, 전엔 다섯. 여덟째는 보통 계획 장면 컷(필수 갈래 · 자유 설계 칸 수는 그대로).
   SET_N — 이 화풍의 묶음 크기. 카드에 setN 을 적으면 그것(검사가 옛 일곱 장 꼴을 같은 줄로 본다) */
const T2 = C2.make(tree2, tree), STYLE = ARG_STYLE || S['default'], CASUAL_N = SIZE.CASUAL_N, CASUAL_N_OLD = SIZE.CASUAL_N_OLD, SET_N = SIZE.setSize(STYLE);
const nOf = card => (card && card.setN) || SET_N;
/* ══ 보이는 꼴 · 보조 축 · 쏠림 상한(2026-12-19 일상컷 반복 줄이기 2 · 3단계 — 신수 · 원소 공방에서 옮김. 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」 →
   「일전에 신수, 원소공방에 일상컷 반복을 줄이는 5단계 개선안을 도시, 삼국지, 포켓몬에도 적용해줘.」). 1단계(기록 읽기 구멍 readGaps)는 2026-12-17 에 먼저 들어왔다.
   표 data/casual-variety.json(이 공방 몫 — casual-tree*.json 은 화풍공방 공통 원본이 열쇠 단위로 합쳐지는 표라 따로 둔다): similar_places(그려 놓으면 같은 곳인 장소 묶음) · similar_presets(자세 꼴 열쇠) · caps(쏠림 상한) · aux(보조 축).
   새로 짜는 장면 컷(자유 설계 칸 ofree 말고)에 판(vary)을 적고, 묶음 규칙(check)은 판이 적힌 컷에만 새 규칙을 본다 — 옛 계획 · 옛 기록은 그대로 통과한다.
   - 한 묶음 안에서 같은 장소 묶음 · 같은 자세 꼴은 두 번 없다(같은 장소 · 같은 추천 두 번 없음을 넓힌 것 — 후보에서 먼저 거른다). 쓴 횟수 무게도 열쇠와 함께 묶음 · 꼴의 다른 식구가 쓴 횟수를 본다.
   - 쏠림 상한 — 묶음 장면 컷에서 서기 · 받침 없음 · 눈높이 카메라 · 카메라 보기 · 머리 = 몸 방향이 상한에 차면 그 뒤 컷이 그 꼴을 고를 무게를 깎는다(caps.weight — 막지 않는다). 필수 칸(노출 · 세계 안 · 코스프레)은 반만.
   - 보조 축(날씨 · 빛 방향 · 깊이 · 시점 · 화면 자리 · 작은 순간) — 되는 컷엔 늘 고른다(auxize). 막히면(둘째 판까지 다 버림) 셋째 판(loose)이 새 묶음 규칙만 풀고 짠다(varyLoose) */
const VAR = (() => { try { return JSON.parse(read('data/casual-variety.json')); } catch (e) { return {}; } })(), VARY = Number(VAR.version) || 0;
const SIMILAR = ((VAR.similar_places || {}).groups) || {};
const SIBS = new Map();
/* 그 세계에서 그 장소와 그려 놓으면 같은 곳(묶음 worlds 가 있으면 그 세계에서만) */
function placeSibs(place, world) {
  const k = world + '|' + place;
  if (!SIBS.has(k)) { const s = new Set(); for (const g of Object.values(SIMILAR)) { if (!g || !Array.isArray(g.places) || (g.worlds && !g.worlds.includes(world)) || !g.places.includes(place)) continue; g.places.forEach(x => { if (x !== place) s.add(x); }); } SIBS.set(k, s); }
  return SIBS.get(k);
}
const looksSame = (a, b, world) => !!a && !!b && a !== b && placeSibs(a, world).has(b);
/* 자세 꼴 열쇠 — 표 similar_presets: fields 차례로, hands 는 두 손의 자리(zone — 소품은 prop) 짝(좌우 무관), 나머지는 표의 값 묶기(없으면 값 그대로, '*' 는 그 밖 모두) */
const SHAPE_RULE = VAR.similar_presets || null;
const handZone = k => k === 'prop' ? 'prop' : (((tree2.hands || []).find(h => h.key === k) || {}).zone || k || '');
function shapeKey(p) {
  if (!SHAPE_RULE || !p) return '';
  return (SHAPE_RULE.fields || []).map(f => {
    if (f === 'hands') return [handZone(p.right), handZone(p.left)].sort().join('/');
    const v = p[f] || '', m = SHAPE_RULE[f];
    return m && typeof m === 'object' ? (v in m ? m[v] : '*' in m ? (v ? m['*'] : '') : v) : v;
  }).join('|');
}
const SHAPE_OF = new Map(), SHAPE_MEMBERS = new Map();
for (const p of tree2.presets || []) { const s = shapeKey(p); SHAPE_OF.set(p.key, s); if (s) SHAPE_MEMBERS.set(s, [...(SHAPE_MEMBERS.get(s) || []), p.key]); }
const shapeOfCut = c => !c ? '' : c.staging ? shapeKey(c) : (c.preset && SHAPE_OF.get(c.preset)) || '';   /* 방향형 컷(staging — 4단계)은 다시 뽑은 몸 방향 · 카메라 · 시선으로 */
/* 쏠림 — 표 caps 의 열쇠마다 그 컷이 그 꼴인가 */
const postureFam = k => ((tree2.postures || []).find(x => x.key === k) || {}).family || '';
const BIAS = { stand: c => postureFam(c.posture) === 'stand', support_none: c => c.support === 'none', camera_eye: c => c.camera === 'eye', gaze_camera: c => c.gaze === 'camera', head_with_body: c => c.head === 'with_body' };
const CAPS = Object.entries(VAR.caps || {}).filter(([k, n]) => BIAS[k] && Number.isFinite(n)), CAP_W = Number((VAR.caps || {}).weight) || 0.2;
/* 그 묶음 · 그 칸에서 아직 쓸 수 있는 장소 · 자세 추천(판이 있는 새 묶음만) — 비슷한 장소 · 같은 꼴은 후보에서 먼저 거르고, 쏠림 상한은 무게로(상한이 찬 꼴마다 CAP_W 를 곱한다).
   exempt 는 필수 칸 — 무게를 반만(제곱근) 깎는다. 자유 설계 칸(ofree — 그림자)은 세지 않는다 */
function varyRoom(card, done, exempt) {
  const world = card.world || '', sc = done.filter(c => c && !c.ofree), taken = sc.map(c => c.place).filter(Boolean);
  const shapes = new Set(sc.map(shapeOfCut).filter(Boolean)), presets = new Set(sc.map(c => c.preset).filter(Boolean));
  const full = CAPS.filter(([k, most]) => sc.filter(BIAS[k]).length >= most).map(([k]) => BIAS[k]), cw = exempt ? Math.sqrt(CAP_W) : CAP_W;
  return { place: p => !taken.some(q => looksSame(p, q, world)), preset: p => presets.has(p.key) || !shapes.has(SHAPE_OF.get(p.key)),
    weight: p => full.reduce((w, f) => f(p) ? w * cw : w, 1) };
}
/* 쓴 횟수 무게 — 묶음 · 꼴의 다른 식구가 쓴 횟수(열쇠 자기 횟수는 원래 무게가 본다). 식구가 안 썼으면 1, 썼으면 작아진다 */
const sibPlaceW = (U, p, world) => { let n = 0; placeSibs(p, world).forEach(q => { n += (U.place || {})[q] || 0; }); return n ? Math.sqrt(wOf(n) / WEIGHT_UNUSED) : 1; };
const sibShapeW = (U, k) => { let n = 0; for (const q of SHAPE_MEMBERS.get(SHAPE_OF.get(k)) || []) if (q !== k) n += (U.preset || {})[q] || 0; return n ? Math.sqrt(wOf(n) / WEIGHT_UNUSED) : 1; };

const EXPOSE_TYPES = ['lingerie', 'swimwear', 'roleplay'];   /* 노출 갈래 — 장수마다 돌려 가며 */
const FAR = ['full_body', 'environmental'], NEAR = ['waist_up', 'chest_up', 'face_close'];   /* 2026-11-23 허리 위도 가까운 컷(사용자 「클로즈업을 가슴 위 아니면 허리 위까지해서 같이 묶는」) — 얼굴 클로즈업 여섯에 몰려 쉿 · 브이가 자주 나왔다 */
const FRAMES = Object.keys(tree2.frames).filter(k => k !== 'note' && k !== 'detail');
/* 일상컷 표정 후보 — 일상컷에 어색한 것은 계획기가 고르지 않는다(사용자 2026-11-03 「표정 관련 문구가 과하게」 · 「다 해줘」):
   웃는 입에 무표정한 눈 · 지루함 · 졸림 · 지침 · 짜증 · 시큰둥 · 눈을 질끈 감은 웃음. 생성기에서 손으로 고르는 것은 그대로 된다 */
/* 2026-11-03 「일상컷쪽이 더 그래」 — 빼는 목록 대신 고르는 목록으로. GPT 세션의 image_gen 은 결연함을 노려봄으로, 으쓱 · 장난을 한쪽 눈썹 + 비웃음으로,
   크게 웃음을 벌린 입으로, 호기심을 치켜든 눈썹으로, 관능을 반쯤 감은 눈으로 키웠다. 일상컷은 은은한 표정 열일곱에서만 */
const EXPR_CASUAL = ['calm', 'soft_smile', 'gentle', 'amused', 'pensive', 'wistful', 'nostalgic', 'confident', 'proud', 'focused', 'half_smile', 'candid', 'relieved',
  'wink', 'sensual', 'serious', 'curious', 'lip_bite', 'heavy_lidded', 'knowing_smirk', 'pout', 'pout_kiss'];   /* 같은 날 사용자 「윙크, 관능, 진지, 호기심 정도는 일상컷에 넣어줘」 */
/* 입술 내밀기(눈 뜨고 · 눈 감고, 2026-12-09 사용자 「포즈에 입술내밀기(눈뜨고,감고), 볼에 손가락 하나 귀엽게 찌르기, 손하트 …」) — 그 표정을 적은 추천(입술 내밀기 · 볼 콕 · 꽃받침)에서만 고른다.
   기질 반응이 표정 줄을 대신하므로 이 표정인 컷은 반응을 안 붙인다(temperCuts) */
const EXPR_PRESET_ONLY = ['pout', 'pout_kiss'];
/* 입술 깨물기 · 나른한 눈 · 비웃는 미소(2026-11-27 사용자 「도발적이고 뇌쇄적인 포즈나 의상」 → 「1~4다 넣어주고」)는 도발적인 옷(옷 특징 allure — 란제리 · 수영복 · 목욕 · 저녁 · 화보 · 드레이프 · 역할극)에서만 */
const EXPR_ALLURE = ['lip_bite', 'heavy_lidded', 'knowing_smirk'];
const EXPR_SKIP = Object.keys(tree2.expressions || {}).filter(k => !EXPR_CASUAL.includes(k));
const EXPRS = EXPR_CASUAL.filter(k => (tree2.expressions || {})[k]);
const ERA_WEIGHT = { now: 5, heritage: 2, nation: 2, fantasy: 1 };
/* 한 묶음의 시대 몫 — 지금 현실 둘 · 세계 안 · 역사의 자리 · 무대·환상 하나씩(2026-11-02 사용자 「지금 현실 비중을 높여줘」 —
   기록 159장 중 지금 현실이 31장(19%)이고 세계 안이 88장이었다. 안 쓴 장소 51 곳이 다 지금 현실에 있다). 칸마다 「쓴 수 ÷ 몫」 이 가장 낮은 시대부터 */
/* 2026-11-09 여섯 장 — 하나 더는 무대·환상(새 계열 모험가 · 신화 드레이프가 사는 곳). 한 시대 두 장까지(check)라 지금 현실은 둘 그대로 */
const ERA_QUOTA = { now: 2, nation: 1, heritage: 1, fantasy: 2 };
const FIXED_AXES = { overall_intensity: 'strong', skin_exposure: 'bold' };
const DRINKS = ['cup', 'drink_glass', 'water_bottle', 'teapot'];
/* 상황 노출(사용자 2026-11-09 「1번 내용을 필수갈래에 넣어줘. 그러면 필수컷이 3장은 확정」) — 여섯 장 중 한 장, 노출 갈래 · 세계 안 갈래와 다른 컷에
   젖은 옷 · 바람 · 반쯤 푼 차림 · 흘러내린 어깨끈 중 그 옷에 맞는 것 하나(T.CASUAL.situations). 다른 세계 묶음이 쓴 상황은 뒤로 */
const SITUS = (T.CASUAL.situations || []).map(x => x.key);
const SITU_NO_FRAME = ['face_close'];   /* 얼굴 클로즈업엔 옷이 안 보여 상황이 안 산다(손상향 시험 계획 — 젖은 옷이 클로즈업에) */
/* 상황 노출은 필수에서 빠졌다(2026-11-15) — 일반 컷(필수 · 자유 설계 · 그 장수의 물건 칸이 아닌 컷) 하나에 반쯤(원소 공방과 같은 값) */
const SITU_RATE = 1, SITU_TRY = 60;   /* 2026-11-16 사용자 「늘 1장은 나오게 맞춰줘」 — 반쯤(0.5)에서 늘. 맞는 옷의 일반 컷이 없으면 건너뛴다 */

/* ══ 게임 코스프레(2026-11-15 사용자 「pkm,원소,삼국지 공방에 갈래 하나 추가해서 게임공방에 있는 게임 코스프레 의상은 어떨까?」 — 필수 셋째, 상황 노출 자리) ══
   목록 data/game-cosplay.json(원본 game-atelier). 「캐릭터 + 재단」 묶음이 한 단위, 쓴 기록은 세 공방(삼국 · 원소 · pkm)을 합쳐 센다:
     1. 게임 — 게임은 남은 인원의 제곱근 무게로 무작위(2026-11-15 「케릭터 수 많은 게임일수록 더 많이 선택되게」 → B — 처음엔 LoL 약 19% · 주인공 하나 게임 각 약 1.5%), 다 찬 게임은 빠진다
     2. 주인공 하나 게임(many: false) — 그 주인공이 아직 안 입은 재단 하나(text.fixed). 열하나를 다 쓰면 그 게임은 빠진다
     3. 등장인물 많은 게임 1회차(목록 characters 가운데 아직 안 쓰고 예약도 안 된 캐릭터가 남았다) — 계획기가 그 가운데 하나를 무작위로 정한다(여자 캐릭터 무게 2 · 남자 1 — 남자는 크로스플레이),
        재단은 그 게임에서 덜 쓴 것(text.assigned). 2026-11-16 사용자 「삼국지 공방에서만 벌써 오버워치 메르시가 4케릭터안에서 2번이나 나왔어」 → 「응 그래」 — 전엔 캐릭터를 그리는 쪽(GPT)이
        골랐고(text.pick, 계획엔 빈 칸) 미리 짠 다른 계획끼리 서로 못 봐 「already used: none yet」 으로 유명한 캐릭터를 되풀이했다. pick 칸은 새 계획에서 안 쓴다 — 옛 계획(아직 안 그린 것)을 위해 조립 · 묶음 안내 · api-draw 의 pick 처리는 남긴다
     4. 2회차(목록 캐릭터를 다 쓰거나 예약했다) — 쓴 캐릭터 중 덜 쓴 하나와 그 캐릭터가 아직 안 입은 재단(text.again). 모든 캐릭터 × 재단이 차면 그 게임은 빠진다
   장면 칸 scene.cosplay = { game, character, cut, round(, used, again — 옛 pick 칸만) }, 그린 뒤 기록 generation.cosplay = { game, character, cut }.
   쓴 것(cosplayUsage) = 그린 기록 + 예약 — 옆 그림 저장소 모두의 records 에서 generation.cosplay(없으면 scene.cosplay 의 character 가 찬 것), 더해 아직 안 그린 계획 파일의 cosplay
     (삼국 · 원소 <세계>-casual-plan.json · *-replan.json 꼴 — card · world · style · cuts[].n, pkm 예약 records/casual-reservations/*.json 과 장부 casual-ledger.json 의 reserved).
     같은 컷(카드 · 세계 · 화풍 · 번호, pkm 은 종 폴더 · 번호)에 그린 기록이 있으면 계획은 안 센다. 같은 컷의 계획 파일이 여럿이면 가장 늦게 고친 것 하나.
   옛 계획 다시 짜기(--recosplay <계획 파일>) — 그 계획의 아직 안 그린 코스프레 칸만 새 규칙으로(장소가 받는 재단만 — 물가면 수영복 재단), 그 칸 지시문 · 계획 파일을 다시 쓴다.
   --recosplay-list — 그림 저장소에서 계획은 있는데 아직 안 그린 pick 칸(캐릭터 빈 칸)이 있는 카드 · 세계 · 번호를 찍는다(다시 짜기는 사용자가 정한다).
   세 공방이 같은 꼴 — 함수 이름 cosplayUsage · pickCosplay · cosplayAgain, 칸 이름 scene.cosplay · generation.cosplay(원소 53b1956 과 맞췄다)
   ── 2026-12-01 애니 · 만화 번갈아 · 재단 스물넷 · 수위 낮춤 · 상징 소품(사용자 「A안으로 해줘」 · 「성인케릭터는 더 풀어줘」 · 「그래 그렇게 해줘」) ──
     5. 출처 — 묶음의 코스프레 한 칸을 게임(data/game-cosplay.json) / 애니 · 만화(data/anime-cosplay.json, 꼴이 같다 — 목록 칸 games = 작품)가 번갈아 맡는다(cosplaySource):
        그 장수의 쓴 줄(그린 기록 + 예약 + 이번 배치의 앞 세계 — card 가 그 장수인 줄)을 출처마다 세어 적은 쪽, 같으면 장수 이름 해시 + 수의 홀짝(세계 셋 · 묶음 차례로 게임 · 애니 · 게임 …).
        열쇠는 두 목록이 안 겹쳐(게임공방 tools/anime-cosplay.cjs check) 쓴 것 셈(cosplayTally)은 하나로 — 칸 scene.cosplay.game 은 게임 · 작품 열쇠, source: 'game' | 'anime'(옛 기록 · 계획엔 없다 = 게임).
     6. 재단 스물넷(노출 열일곱 + 덮는 일곱 modest_ok — 원작 그대로 · 일상 · 겨울 · 축제 · 예복 · 트레이닝 · 수영복 버전) — 캐릭터가 입을 재단은 cutsFor(수위 낮춤 modest 캐릭터는 덮는 일곱만, 아니면 모두).
        성인 캐릭터는 노출 쪽 무게 — 덮는 재단은 넷에 하나쯤(COVER_RATE), 그 안에선 원작 그대로가 가장 자주(COVER_WEIGHT). chooseCut
     7. 성인 캐릭터의 코스프레 컷은 도발 자세 · 표정(노출 재단의 옷 특징 allure)과 상황 노출(situate — 묶음 한 장 한도 그대로)을 다른 일상컷처럼 받는다.
        수위 낮춤 캐릭터는 덮는 재단만 · 도발 자세 · 상황 노출 없이 · 노출 축 moderate(bold 아님), 지시문에 text.modest + modest_text. 수영복 버전은 물가에서만(표 cosplay.swim_only) */
const COSPLAY = tree.cosplay || {}, COS_FAM = COSPLAY.outfit || 'game_cosplay', COS_NO_FRAMES = (tree.costume_required || {}).not_frames || ['face_close'];
const MODEST_EXPOSURE = 'moderate';   /* 수위 낮춤 캐릭터의 코스프레 컷 노출 축(bold 아님 — 다리나 배 한 곳까지의 덮는 재단과 맞다) */
const COS_SOURCES = ['game', 'anime'], COS_LISTS = { game: GC, anime: AC };
/* 열쇠 → 목록 · 게임(작품). 옛 기록(출처 없음)은 게임 목록에서 먼저 */
const cosListOf = (key, source = '') => source === 'anime' ? AC : source === 'game' ? GC : (GC.games.some(g => g.key === key) ? GC : AC.games.some(g => g.key === key) ? AC : GC);
const cosGame = (key, source = '') => cosListOf(key, source).games.find(g => g.key === key) || null;
const cosSourceOf = x => x && x.source === 'anime' ? 'anime' : x && x.source === 'game' ? 'game' : (x && AC.games.some(g => g.key === x.game) && !GC.games.some(g => g.key === x.game) ? 'anime' : 'game');
/* 한 캐릭터가 입을 수 있는 재단(게임공방 tools/anime-cosplay.cjs cutsFor 와 같다) — 수위 낮춤(modest)은 덮는 재단(modest_ok)만, 아니면 모두 */
const cutsFor = (L, ch) => CO.active(L).filter(x => !(ch && ch.modest) || x.modest_ok === true).map(x => x.key);
/* 재단 → 옷 열쇠(2026-12-01) — 수위 낮춤 캐릭터의 덮는 재단은 gcm_<재단>(en 글 · 도발 자세 없음), 나머지는 gc_<재단>(성인의 덮는 재단은 en_adult 글 · allure) */
const cosItem = cs => cs && cs.outfit ? cs.outfit.key : (cs && cs.modest && COVERED.has(cs.cut) ? 'gcm_' : 'gc_') + (cs && cs.cut || '');
const COVERED = new Set([...GC.cuts, ...AC.cuts].filter(c => c.modest_ok === true).map(c => c.key));
/* 캐릭터 찾기 — 이름 · 다른 표기(aka), 주인공 하나 게임은 그 게임 자체 */
function cosChar(gm, name) {
  if (!gm) return null;
  if (!gm.many) return { name: gm.character };
  return charOf(gm, name);
}
/* 성인 캐릭터의 코스프레 컷 — 상황 노출을 다른 일상컷처럼 받는다(2026-12-01 「성인케릭터는 더 풀어줘」) */
const adultCos = c => !!c && c.ofam === COS_FAM && !cosModest(c.cosplay || {});
const cosModest = cs => !!cs && (cs.modest === true || !!(cosChar(cosGame(cs.game, cs.source), cs.character) || {}).modest);
/* 재단 고르기 — 수위 낮춤은 덮는 재단만, 성인은 덮는 재단을 넷에 하나쯤(COVER_RATE). 노출 쪽은 덜 쓴 것(score — 그 게임 → 이 공방 통틀어),
   덮는 쪽은 원작 그대로 무게 3(COVER_WEIGHT) ÷ (1 + 그 게임에서 쓴 수 · 공방 통틀어 쓴 수) — 쓴 만큼 덜어 고르게 돌되 원작 그대로가 가장 자주 */
const COVER_RATE = 0.25, COVER_WEIGHT = { faithful: 3 };
function chooseCut(rnd, avail, score, modest = false, gameCuts = {}, allCuts = {}) {
  if (!avail.length) return null;
  const cov = avail.filter(k => COVERED.has(k)), exp = avail.filter(k => !COVERED.has(k));
  const roll = rnd(), group = modest || !exp.length ? cov : cov.length && roll < COVER_RATE ? cov : exp;
  if (!group.length) return null;
  if (group === exp) return leastOf(rnd, exp, score);
  return pickWeighted(group, k => (COVER_WEIGHT[k] || 1) / (1 + 2 * (gameCuts[k] || 0) + (allCuts[k] || 0)), rnd);
}
/* 쓴 것은 이 공방 그림 저장소만 읽는다(2026-11-16 사용자 「공방별로 따로 두는건?」 → 「응 그렇게 진행해줘」 — 일상컷을 그리는 세션은 자기 그림 저장소를 늘 받아 둔다.
   다른 공방과는 같은 캐릭터가 나올 수 있다 · 전엔 세 공방 합쳐 읽었는데 없는 저장소를 조용히 건너뛰어 다른 세션에선 못 막았다). 저장소가 없으면 멈춘다 — cosplayReposOk */
const COSPLAY_REPOS = ['sam-atelier-img', 'sam-atelier-img-2', 'sam-atelier-img-3', 'sam-atelier-img-4', 'sam-atelier-img-5'];
const cosplayDirs = () => COSPLAY_REPOS.map(r => path.join(ROOT, '..', r, 'records')).filter(d => fs.existsSync(d));
/* 이 공방 그림 저장소가 다 있나 — 없으면 쓴 것을 몰라 같은 캐릭터가 겹친다. 계획을 짜기 전에 부른다.
   2026-12-17(일상컷 반복 줄이기 1단계 — 기록 참조 검증): 전엔 --cosplay-usage 를 주면 이 검사를 건너뛰어 사본 · 요약 · 색인 폴더(data/casual-index.json · usage-index …)를
   주고도 0컷 · 일부만 읽고 짰다. 이제 준 폴더도 readGaps 로 본다 — 없는 폴더 · 일상컷 기록이 하나도 없는 폴더 · 그림 저장소 이름이 일부만인 목록은 멈춘다. 일부러 비우는 길은 none 하나 */
function cosplayReposOk(opt = {}) {
  const spec = opt['cosplay-usage'];
  if (spec === 'none') return true;
  if (!spec) {
    const miss = COSPLAY_REPOS.filter(r => !fs.existsSync(path.join(ROOT, '..', r, 'records')));
    if (miss.length) throw new Error('게임 코스프레 — 이 공방 그림 저장소가 없다: ' + miss.join(' · ') + ' — 옆 폴더에 받은 뒤 다시(쓴 캐릭터를 몰라 겹친다 — 기록만 받는 sparse 도 된다). 일부러 비우려면 --cosplay-usage none');
  }
  const errs = readGaps(spec ? String(spec).split(',').filter(Boolean) : cosplayDirs(), recordFiles, '게임 코스프레 기록(--cosplay-usage)', '--cosplay-usage');
  if (errs.length) throw new Error(errs.join('\n'));
  return true;
}
/* 받은 기록 폴더 목록이 온전한가(2026-12-17) → 걸림 글 목록(비면 통과). count(폴더) — 그 폴더의 일상컷 기록 파일 수.
   ① 없는 폴더 ② 폴더는 있는데 일상컷 기록 꼴이 하나도 없다(사본 · 요약 · 색인 폴더 — 「이 폴더에는 일상컷 기록이 없다」) ③ 경로에 그림 저장소 이름이 보이는데 다섯이 다 안 들었다(그 날 열려 있던 것만 받은 목록) ④ 목록이 비었다 */
function readGaps(dirs, count, label, flag) {
  const errs = [], list = [].concat(dirs || []).filter(Boolean), fix = `그림 저장소 다섯(${REPOS.REPOS.join(' · ')})을 코드 저장소 옆에 받고(기록만 받는 sparse 도 된다) git pull 한 뒤 ${flag} 없이 기본값으로 다시. 일부러 비우려면 ${flag} none`;
  if (!list.length) return [`${label} — 읽을 폴더가 없다 — ${fix}`];
  const miss = list.filter(d => !fs.existsSync(d));
  if (miss.length) errs.push(`${label} — 없는 폴더: ${miss.join(' · ')} — ${fix}`);
  const empty = list.filter(d => fs.existsSync(d) && !count(d));
  if (empty.length) errs.push(`${label} — 이 폴더에는 일상컷 기록(<장수>/<세계>-casualN.<화풍>-ui.json)이 없다: ${empty.join(' · ')} — 사본 · 요약 · 색인 폴더는 쓴 횟수를 못 센다. ${fix}`);
  const named = new Set(list.flatMap(d => path.resolve(d).split(path.sep).filter(s => REPOS.REPOS.includes(s))));
  const lack = named.size ? REPOS.REPOS.filter(r => !named.has(r)) : [];
  if (lack.length) errs.push(`${label} — 그림 저장소 ${lack.join(' · ')} 의 기록이 목록에 없다(${list.join(' · ')}) — ${fix}`);
  return errs;
}
/* 폴더 아래(깊이 넷) 일상컷 기록 파일 수 — 이름만 본다(cosplayUsage 가 그린 기록으로 치는 꼴 recordKeyOf 와 같다) */
function recordFiles(dir) {
  let n = 0;
  const walk = (d, depth) => { let es; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; } for (const e of es) { if (e.isDirectory()) { if (depth < 4 && e.name !== '.git') walk(path.join(d, e.name), depth + 1); } else if (recordKeyOf(path.join(d, e.name))) n++; } };
  walk(dir, 0);
  return n;
}
/* sceneUsage 가 세는 꼴(<폴더>/<장수>/<세계>-casualN.<화풍>-ui.json) 파일 수 — 그 장수 것도 센다(폴더가 기록 폴더인지 보려고) */
function sceneFiles(dir) {
  let n = 0;
  try { for (const k of fs.readdirSync(dir, { withFileTypes: true })) if (k.isDirectory()) n += fs.readdirSync(path.join(dir, k.name)).filter(x => SCENE_FILE.test(x)).length; } catch (e) { /* 없음 */ }
  return n;
}
const SCENE_FILE = /-casual\d+\.[a-z0-9_]+-ui\.json$/;
/* 이름 견주기 — 글자 크기 · 빈칸을 무시한다. 같은 글은 한 번만 다듬는다(2026-12-15 검사 속도 — cosplayTally 가 쓴 줄마다 그 게임의 캐릭터 · 다른 표기를 다 다시 다듬어 견줘, tests/casual-plan.cjs 의 78% 가 여기였다) */
const NORM_MEMO = new Map();
const normName = s => { const k = String(s || ''); let v = NORM_MEMO.get(k); if (v === undefined) { v = k.trim().toLowerCase().replace(/\s+/g, ' '); NORM_MEMO.set(k, v); } return v; };
/* 게임 · 작품 줄마다 다듬은 이름 → 캐릭터 색인(목록 차례에서 먼저 나온 캐릭터가 이긴다 — 훑어 찾던 때와 같은 답). aka 만 본 것 · 이름 + aka 를 본 것 둘 */
const AKA_IX = new WeakMap(), CHAR_IX = new WeakMap();
const ixOf = (box, gm, names) => { let m = box.get(gm); if (!m) { m = new Map(); for (const c of gm.characters || []) for (const n of names(c)) { const k = normName(n); if (!m.has(k)) m.set(k, c); } box.set(gm, m); } return m; };
const akaOf = (gm, name) => ixOf(AKA_IX, gm, c => c.aka || []).get(normName(name)) || null;
const charOf = (gm, name) => ixOf(CHAR_IX, gm, c => [c.name].concat(c.aka || [])).get(normName(name)) || null;
const emptyCosplay = () => ({ games: {}, cuts: {} });
/* 쓴 기록 줄 하나 — generation.cosplay, 없으면 scene.cosplay 의 character 가 찬 것. 재단은 옷(gc_<재단>)이 이긴다 */
function cosplayRow(r) {
  const filled = x => x && x.game && String(x.character || '').trim();
  const g = (r.generation || {}).cosplay, s = (r.scene || {}).cosplay, x = filled(g) ? g : filled(s) ? s : null;
  return x ? { ...(x.outfit ? { outfit: x.outfit } : (s && s.outfit && s.game === x.game && s.cut === x.cut && normName(s.character) === normName(x.character) ? { outfit: s.outfit } : {})), game: x.game, character: String(x.character).trim(), cut: x.cut || String((r.scene || {}).item || '').replace(/^gcm?_/, '').split('__')[0], source: cosSourceOf(x.source ? x : { ...x, source: ((r.scene || {}).cosplay || {}).source }) } : null;   /* 출처(2026-12-01) — 옛 기록은 게임 */
}
/* 컷 열쇠 — 카드 · 세계 · 화풍 · 번호(2026-11-16 — 그린 기록과 계획의 예약을 한 번만 센다). 기록은 파일 자리에서:
   삼국 · 원소 records/<카드>/<세계>-casualN.<화풍>-ui.json, pkm records/<종 폴더>/casualN-ui.json(세계 · 화풍 없이) */
const REC_RX = /^(.+?)-casual(\d+)\.([a-z0-9_]+)-ui\.json$/, PKM_REC_RX = /^casual(\d+)(?:\.([a-z0-9_]+))?-ui\.json$/;
const cutKey = (card, world, style, n) => [card || '', world || '', style || '', Number(n) || 0].join('|');
const anyStyle = k => { const p = k.split('|'); return [p[0], p[1], p[3]].join('|'); };
function recordKeyOf(f) {
  const b = path.basename(f), card = path.basename(path.dirname(f));
  let m = REC_RX.exec(b); if (m) return cutKey(card, m[1], m[3], m[2]);
  m = PKM_REC_RX.exec(b); if (m) return cutKey(card, '', m[2] || '', m[1]);
  return '';
}
/* 계획 · 예약 파일 하나 → 캐릭터가 찬 코스프레 칸 [{ card, world, style, n, game, character, cut }] — 삼국 · 원소 계획(card · world · style · cuts[].n),
   pkm 예약(characters[].species · cuts[].cut), pkm 장부(entries[] 의 status reserved). 1회차 pick(캐릭터 빈 칸)은 예약이 아니다 */
function planCosplay(doc) {
  const out = [], add = (card, world, style, n, c) => {
    const cs = c && c.cosplay; if (!cs || !cs.game || !String(cs.character || '').trim()) return;
    out.push({ card: card || '', world: world || '', style: style || '', n: Number(n) || 0, game: cs.game, character: String(cs.character).trim(), outfit: cs.outfit, cut: cs.cut || String(c.item || '').replace(/^gcm?_/, '').split('__')[0], source: cosSourceOf(cs) });
  };
  if (!doc || typeof doc !== 'object') return out;
  if (doc.card && Array.isArray(doc.cuts)) doc.cuts.forEach(c => add(doc.card, doc.world, doc.style, c.n, c));
  if (Array.isArray(doc.characters)) doc.characters.forEach(ch => (ch.cuts || []).forEach(c => add(ch.species || ch.card, '', '', c.cut || c.n, c)));
  if (Array.isArray(doc.entries)) doc.entries.filter(e => e && e.status === 'reserved').forEach(e => (e.cuts || []).forEach(c => add(e.species || e.card, '', '', c.cut || c.n, c)));
  return out;
}
/* 세 공방 그림 저장소의 records 에서 쓴 게임 코스프레 — 줄 목록 [{ game, character, cut, at(, card, world, style, n, reserved) }]. dirs 는 records 폴더 하나 또는 여럿(기본 cosplayDirs).
   기록 꼴이 공방마다 달라 records 아래를 다 훑는다(깊이 넷). 원소 · pkm 과 같은 이름 · 같은 꼴(2026-11-15).
   2026-11-16 — 그린 기록 + 아직 안 그린 계획의 예약(planCosplay, reserved: true). 그린 기록이 있는 컷의 계획은 안 센다(코스프레가 없는 기록이어도 — 그 컷은 이미 그렸다) */
function cosplayUsage(dirs) {
  const out = [], seen = new Set(), drawn = new Set(), drawnAny = new Set(), plans = new Map();
  const walk = (d, depth) => {
    let names; try { names = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of names) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) { if (depth < 4) walk(f, depth + 1); continue; }
      if (!/\.json$/.test(e.name)) continue;
      const rk = recordKeyOf(f); if (rk) { drawn.add(rk); drawnAny.add(anyStyle(rk)); }
      let t; try { t = fs.readFileSync(f, 'utf8'); } catch (er) { continue; }
      if (t.indexOf('"cosplay"') < 0) continue;   /* 먼저 글로 거른다 — 세 공방 기록이 만 장이 넘는다 */
      let r; try { r = JSON.parse(t); } catch (er) { continue; }
      const at = path.relative(path.join(ROOT, '..'), f);
      if (rk || r.scene || r.generation) {   /* 그린 기록 */
        const row = cosplayRow(r); if (!row) continue;
        const k = rk || [r.card || '', r.world || '', r.slot || r.file || f].join('|');   /* 같은 그림의 기록이 두 곳에 있어도 한 번 */
        if (seen.has(k)) continue; seen.add(k);
        const kp = rk ? rk.split('|') : [];   /* 장수 · 세계 — 출처 번갈아(cosplaySource, 2026-12-01)가 그 장수의 줄을 센다 */
        out.push({ ...row, card: kp[0] || r.card || '', world: kp[1] || r.world || '', at });
        continue;
      }
      let mt = 0; try { mt = fs.statSync(f).mtimeMs; } catch (er) { /* 없음 */ }
      for (const p of planCosplay(r)) {   /* 계획 · 예약 — 같은 컷은 가장 늦게 고친 파일 하나 */
        const k = cutKey(p.card, p.world, p.style, p.n), prev = plans.get(k);
        if (!prev || mt >= prev.mt) plans.set(k, { ...p, at, mt });
      }
    }
  };
  for (const d of [].concat(dirs == null ? cosplayDirs() : dirs).filter(x => x && fs.existsSync(x))) walk(d, 0);
  for (const [k, p] of plans) {
    if (drawn.has(k) || (!p.style && drawnAny.has(anyStyle(k)))) continue;   /* 그린 컷 — 기록이 센다 */
    const { mt, ...row } = p; out.push({ ...row, reserved: true });
  }
  return out;
}
/* 쓴 줄 → 게임마다 { n, cuts: {재단: 수}, chars: {이름: { name, cuts: {재단: 수} }} } + 재단마다 세 공방 통틀어 수. character 가 빈 줄(이번에 짠 1회차)은 게임 · 재단 수만 */
function cosplayTally(used) {
  used = CO.history(GC, used);
  const U = emptyCosplay();
  for (const x of used || []) {
    if (!x || !x.game) continue;
    const g = U.games[x.game] || (U.games[x.game] = { n: 0, cuts: {}, chars: {} });
    g.n++; if (x.cut) { g.cuts[x.cut] = (g.cuts[x.cut] || 0) + 1; U.cuts[x.cut] = (U.cuts[x.cut] || 0) + 1; }
    /* 주인공 하나 게임은 기록 이름이 달라도(「Geralt」 · 「Geralt of Rivia」) 그 주인공으로 센다 — 같은 재단 되풀이 막기(2026-11-16, pkm · 원소와 같게) */
    const gm = cosGame(x.game, x.source), fix = gm && !gm.many && String(x.character || '').trim();   /* 게임 · 작품 목록 둘 — 열쇠가 안 겹친다(2026-12-01) */
    const ak = gm && gm.many ? akaOf(gm, x.character) : null;   /* 다른 표기(aka — 2026-11-17)는 그 캐릭터 이름으로 */
    const nk = fix ? normName(gm.character) : normName(ak ? ak.name : x.character);
    if (nk) { const ch = g.chars[nk] || (g.chars[nk] = { name: fix ? gm.character : ak ? ak.name : String(x.character).trim(), cuts: {} }); if (x.cut) ch.cuts[x.cut] = (ch.cuts[x.cut] || 0) + 1; }
  }
  return U;
}
const EMPTY_TALLY = () => ({ n: 0, cuts: {}, chars: {} });
const leastOf = (rnd, list, score) => { const min = Math.min(...list.map(score)), pool = list.filter(k => score(k) === min); return pool[Math.floor(rnd() * pool.length)]; };
/* 2회차 — 쓴 캐릭터 중 덜 입은 하나 + 그 캐릭터가 아직 안 입은 재단(cutOk 를 지키는 것, prefer 가 되면 그것). 고를 것이 없으면 null. tg 는 cosplayTally 의 게임 하나 */
/* game — 그 게임 · 작품 열쇠(2026-12-01): 캐릭터마다 입을 재단(cutsFor — 수위 낮춤은 덮는 재단만), 재단 고르기는 chooseCut. 없으면 옛 꼴(게임 목록 재단 모두) */
function cosplayAgain(tg, rnd = Math.random, cutOk = () => true, prefer = '', U = emptyCosplay(), game = '') {
  const gm = game ? cosGame(game) : null, L = gm ? cosListOf(game) : GC, wc = ch => Object.keys(ch.cuts).length;
  const chOf = name => gm ? cosChar(gm, name) : null, cutsOf = name => cutsFor(L, chOf(name));
  const open = Object.values((tg || EMPTY_TALLY()).chars).map(ch => ({ ch, cuts: cutsOf(ch.name).filter(k => !ch.cuts[k] && cutOk(k)) })).filter(x => x.cuts.length).sort((a, b) => a.ch.name.localeCompare(b.ch.name));
  if (!open.length) return null;
  const nm = leastOf(rnd, open.map(x => x.ch.name), n => wc(open.find(x => x.ch.name === n).ch)), x = open.find(o => o.ch.name === nm);
  const gcuts = (tg || {}).cuts || {}, cutScore = k => (gcuts[k] || 0) * 1000 + (U.cuts[k] || 0), modest = !!(chOf(nm) || {}).modest;
  return { character: nm, cut: x.cuts.includes(prefer) ? prefer : chooseCut(rnd, x.cuts, cutScore, modest, gcuts, U.cuts), ...(modest ? { modest: true } : {}) };
}
/* 한 칸의 코스프레 — used(쓴 줄 목록, cosplayUsage + 이번에 짠 것), rnd(난수). 돌려주는 것 { game, character, cut, round(, used) } — 다 찬 목록이면 null.
   1회차의 2회차 몫(again)은 장소가 정해진 뒤 withAgain 이 단다 */
/* 등장인물 많은 게임의 목록 캐릭터 가운데 아직 안 쓰고 예약도 안 된 것(2026-11-16 — 이름은 normName 으로 견준다) */
const freshChars = (gm, g) => (gm.characters || []).filter(ch => !((g || {}).chars || {})[normName(ch.name)]);
const pickWeighted = (list, w, rnd) => { const ws = list.map(w), sum = ws.reduce((a, b) => a + b, 0); let x = rnd() * sum; for (let i = 0; i < list.length; i++) { x -= ws[i]; if (x < 0) return list[i]; } return list[list.length - 1]; };
/* 캐릭터 무게 — 여자 2 · 남자 1(남자 캐릭터는 크로스플레이, 2026-11-16) */
const CHAR_WEIGHT = { female: 2, male: 1 };
/* cutOk — 고를 수 있는 재단(옛 계획 다시 짜기에서 그 장소가 받는 재단만 — 물가면 수영복 재단). 기본은 열하나 다 */
/* source — 'game'(기본) | 'anime'(2026-12-01 애니 · 만화 목록 — 꼴이 같아 고르는 규칙도 같다). 돌려주는 칸에 source, 수위 낮춤 캐릭터면 modest: true.
   재단은 그 캐릭터가 입을 것(cutsFor)에서 chooseCut — 성인은 노출 쪽 무게 · 덮는 재단 가끔(원작 그대로가 가장 자주), 수위 낮춤은 덮는 재단만 */
/* outfitOk(후보) — 그 칸에서 고를 수 있는 옷만(2026-12-07 다시 짜기 — 칸의 items). 그 재단 후보가 하나도 안 맞으면 원작 그대로(후보 없음), 그것도 못 받으면 null.
   outfitOk 가 없으면 전처럼 모든 후보(새 계획은 칸을 다시 뽑아 맞춘다) */
function pickCosplay(used, rnd = Math.random, cutOk = () => true, source = 'game', outfitOk = null) {
  const base = pickCosplayBase(CO.history(GC, used), rnd, cutOk, source);
  if (!base || !outfitOk) return CO.choose(GC, base, used, rnd);
  const cu = CO.active(GC).find(c => c.key === base.cut);
  if (cu && (cu.outfits || []).length && !cu.outfits.some(outfitOk)) return cutOk('faithful') ? { ...base, cut: 'faithful' } : null;
  return CO.choose(GC, base, used, rnd, outfitOk);
}
/* 캐릭터 위주(2026-12-14 사용자 「케릭터 위주로 변경해줘」 — 그 앞은 게임 · 작품을 남은 인원의 제곱근 무게로 먼저 뽑아(2026-11-15 B) 큰 작품 캐릭터는 덜, 주인공 하나 게임은 5~6배 자주 나왔다).
   그 목록의 모든 캐릭터(주인공 하나 게임은 그 주인공 — 표 female)를 한 줄로 두고 바로 뽑는다: 아직 안 입은 캐릭터가 어디든 남았으면 그 가운데(1회차 — 여자 2 · 남자 1),
   다 입었으면 입은 캐릭터 가운데 덜 입은 쪽(2회차 — 그 캐릭터가 아직 안 입은 재단이 있는 것). 목록 없는 옛 꼴의 빈자리는 1회차 한 자리씩(그리는 쪽이 고른다 — pick) */
function cosplayPool(L, U, cuts) {
  const out = [], wOf = row => row && row.female ? CHAR_WEIGHT.female : CHAR_WEIGHT.male;
  for (const gm of L.games) {
    const g = U.games[gm.key] || EMPTY_TALLY();
    if (!gm.many) { const w = ((g.chars || {})[normName(gm.character)] || { cuts: {} }).cuts, free = cuts.filter(k => !w[k]); if (free.length) out.push({ gm, g, name: gm.character, free, worn: Object.keys(w).length, w: wOf(gm) }); continue; }
    const names = Object.values(g.chars || {});
    if ((gm.characters || []).length) for (const ch of freshChars(gm, g)) { const free = cutsFor(L, ch).filter(k => cuts.includes(k)); if (free.length) out.push({ gm, g, name: ch.name, row: ch, free, worn: 0, w: wOf(ch) }); }
    else for (let i = names.length; i < (gm.roster || 0); i++) out.push({ gm, g, name: '', free: cuts, worn: 0, w: CHAR_WEIGHT.female, pick: true, names });
    for (const ch of names) { const row = cosChar(gm, ch.name), free = cutsFor(L, row).filter(k => cuts.includes(k) && !ch.cuts[k]); if (free.length) out.push({ gm, g, name: ch.name, row, free, worn: Object.keys(ch.cuts).length, w: wOf(row) }); }
  }
  return out;
}
function pickCosplayBase(used, rnd = Math.random, cutOk = () => true, source = 'game') {
  const L = COS_LISTS[source] || GC, U = cosplayTally(used), cuts = CO.active(L).map(c => c.key).filter(k => cutOk(k));
  if (!cuts.length) return null;
  const pool = cosplayPool(L, U, cuts);
  if (!pool.length) return null;
  const fresh = pool.filter(x => !x.worn), lo = Math.min(...pool.map(x => x.worn));
  const o = fresh.length ? pickWeighted(fresh, x => x.w, rnd) : (l => l[Math.floor(rnd() * l.length)])(pool.filter(x => x.worn === lo).sort((a, b) => (a.gm.key + '|' + a.name).localeCompare(b.gm.key + '|' + b.name)));
  const cutScore = k => (o.g.cuts[k] || 0) * 1000 + (U.cuts[k] || 0);   /* 그 게임에서 덜 쓴 재단 → 세 공방 통틀어 덜 쓴 재단 */
  const src = { source: L === AC ? 'anime' : 'game' }, modest = !!(o.row && o.row.modest);
  if (o.pick) return { game: o.gm.key, character: '', cut: leastOf(rnd, cuts, cutScore), round: 1, used: o.names.map(ch => ch.name).sort((a, b) => a.localeCompare(b)), ...src };
  return { game: o.gm.key, character: o.name, cut: chooseCut(rnd, o.free, cutScore, modest, o.g.cuts, U.cuts), round: o.gm.many && o.worn ? 2 : 1, ...src, ...(modest ? { modest: true } : {}) };
}
/* 출처 번갈아(2026-12-01 사용자 「A안으로 해줘」) — 그 장수의 코스프레 줄(그린 기록 + 예약 + 이번 배치의 앞 세계 — row.card)을 출처마다 세어 적은 쪽,
   같으면 장수 이름 해시 + 그 수의 홀짝 — 한 장수의 묶음(세계 셋 · 묶음 차례)이 게임 · 애니 · 게임 … 으로 번갈고, 장수 사이에선 첫 출처가 반반. 결정적(난수 없음) */
function cosplaySource(cardKey, used) {
  const n = { game: 0, anime: 0 };
  for (const x of used || []) if (x && x.game && x.card === cardKey) n[cosSourceOf(x)]++;
  if (n.game !== n.anime) return n.game < n.anime ? 'game' : 'anime';
  const h = [...String(cardKey || '')].reduce((a, ch) => Math.imul(a ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return COS_SOURCES[(h + n.game + n.anime) % 2];
}
/* 재단이 그 장소에 서나 — 물가(swim_places)엔 수영복 재단만, 수영복 재단은 어디든 · 수영복 버전(swim_only — 덮는 재단, 2026-12-01)은 물가에서만 */
const cosCutOk = (cut, place) => (COSPLAY.swim_places || []).includes(place) ? (COSPLAY.swim_cuts || []).includes(cut) : !(COSPLAY.swim_only || []).includes(cut);
/* 장소가 정해진 뒤 — 1회차(pick) 칸에 2회차 몫(again = { character, cut })을 단다(쓴 캐릭터가 있을 때만). 그리는 쪽이 더 고를 캐릭터가 없다고 하면 이것을 그린다(<세계>-casualN-again-prompt.txt) */
function withAgain(cos, used, place, rnd = Math.random) {
  if (!cos || cos.character || !(cos.used || []).length) return cos;
  const U = cosplayTally(used), a = cosplayAgain(U.games[cos.game], rnd, k => cosCutOk(k, place), cos.cut, U, cos.game);
  return a ? { ...cos, again: a } : cos;
}
const againScene = sc => P.cosplayAgainScene(sc);
/* 게임 코스프레 컷이 설 수 있는 시대 · 장소(표 cosplay — 코스프레 행사 · 거실 · 침실 · 화보 스튜디오 · 별빛 무대 · 오락실, 비키니 · 원피스 수영복 재단이면 물가도) */
const COS_PATHS = new Map();
function cosplayPaths(cut) {
  const wet = (COSPLAY.swim_only || []).includes(cut), swim = (COSPLAY.swim_cuts || []).includes(cut), k = wet ? 'wet' : swim ? 'swim' : 'dry';   /* 수영복 버전(swim_only)은 물가만 */
  if (COS_PATHS.has(k)) return COS_PATHS.get(k);
  const out = [];
  for (const place of [...(wet ? [] : COSPLAY.places || []), ...(swim ? COSPLAY.swim_places || [] : [])]) {
    const p = C2.place(T2, place); if (!p) continue;
    for (const era of p.eras || []) if (C2.choices(T2, { era, place }, 'ofam', null).includes(COS_FAM)) out.push({ era, place, ofam: COS_FAM });
  }
  COS_PATHS.set(k, out);
  return out;
}

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = (r, list) => list[Math.floor(r() * list.length)];
function weighted(r, weights) { const keys = Object.keys(weights), sum = keys.reduce((s, k) => s + weights[k], 0); let x = r() * sum; for (const k of keys) { x -= weights[k]; if (x < 0) return k; } return keys[0]; }
const by = (list, k) => (list || []).find(r => r.key === k);

/* 장수 — 생성기 지시문이 쓰는 꼴(prompt-sam 의 casualCard): 그 장수의 물건 하나가 「알아볼 거리」 */
function cardOf(key) {
  const c = P.card(D, key);
  if (!c) throw new Error('장수가 없다: ' + key + ' (설계표의 한글 이름 그대로)');
  const h = P.casualHold(c);   /* 무기는 일상컷에서 들지 않고 장신구로(prompt-sam casualHold) — 그때는 「그 장수의 물건을 든 컷」 도 없다 */
  return { key, c, g: { key, signature: h ? [h] : [], signature_hold: h ? [0] : [] }, worlds: P.worldsOf(D, key) };
}
/* 필수 갈래 종류 — 옷 계열이 곧 노출 갈래면 그 계열, 세계 안의 방 · 목욕 · 지붕 · 여관 · 서재 · 부엌 · 군영 · 정원 · 다리 · 사당 · 숲길 · 나루 일상이면 nation(세계 안 갈래) */
function requiredType(sc) {
  if (sc.ofam === COS_FAM) return 'cosplay';   /* 게임 코스프레(2026-11-15) */
  if ((tree.required.outfits || []).includes(sc.ofam)) return sc.ofam;
  return CT.isRequired(tree, sc) ? 'nation' : '';
}
const PATH2 = new Map();
function requiredPaths(type) {
  if (PATH2.has(type)) return PATH2.get(type);
  const out = [];
  for (const e of tree.eras) for (const place of C2.choices(T2, { era: e.key }, 'place', null))
    for (const ofam of C2.choices(T2, { era: e.key, place }, 'ofam', null)) {
      const sc = { era: e.key, place, ofam };
      if (requiredType(sc) === type) out.push(sc);
    }
  PATH2.set(type, out);
  return out;
}
const MEMO = new Map();
function presetsAt(sc, g) {
  const k = [sc.era, sc.place, sc.ofam, sc.prop, sc.item || ''].join('|');
  if (!MEMO.has(k)) MEMO.set(k, C2.presets(T2, sc, g));
  return MEMO.get(k);
}
const sigProp = c => { const u = C2.use(T2, c.use); return !!u && u.prop === 'signature'; };

/* 카드 사이 쓴 횟수의 무게 — 한 번도 안 쓴 값이 먼저(12), 쓴 값은 1/(1+횟수)³.
   2026-11-02 사용자 「가중치 올려줘」 — 기록 159장 중 세계 안 · 방 · 홈웨어 · 발목 꼬고 앉기 한 장면이 12장, 길(자세 추천 × 장소) 3583 중 102 만 썼다.
   전엔 4 와 1/(1+횟수)² — 안 쓴 값이 한 번 쓴 값보다 16 배, 이제 96 배. 길(자세 추천 × 장소) · 옷 계열 횟수도 센다 */
const WEIGHT_UNUSED = 12;
/* 카메라용 몸짓 추천(쉿 · 브이 · 엄지 척 · 손 흔들기 · 카메라로 손 뻗기 … — 표의 pose)은 덜 고른다(2026-11-13 검토 — 추천 47 중 카메라 응시 28 · 눈높이 34 라
   장소가 달라도 「사진 찍히는 중」 한 장이 됐다). 없애지는 않는다 */
const POSE_WEIGHT = 0.4, ACT_MOST = 2;
const BACK_WEIGHT = 0.3;   /* 완전 뒷모습(body back) 추천 무게(2026-11-27 사용자 「뒷태구도도 완전 뒤로 나오는 비율을 줄이고, 살짝 틀은 뒷태가 더 많이 나오게」 — 살짝 튼 뒷태 rear_3q 는 그대로) */
/* 어색한 조합(⚠ — 표 awkward: 수영복으로 작업 자리, 휴양지 차림으로 현장 …)인 의상 계열은 덜 고른다(2026-11-13 — 새 장소 · 새 계열이 새 모순이 되지 않게). 묶음마다 한 장까지는 여전히 된다 */
const AWKWARD_WEIGHT = 0.15;
/* 필수 칸(노출 · 세계 안 갈래)의 길(장소 · 계열)도 같은 감점(2026-12-14 사용자 「응 순서대로 진행해줘」 — 수영복 필수 434장 중 82장이 물 없는 잔도 · 낙봉파 · 차밭이었다. 일반 칸만 덜 골랐다) */
const awkW = x => C2.awkward(T2, x.ofam, x.place).length ? AWKWARD_WEIGHT : 1;
const wOf = n => n ? 1 / Math.pow(1 + n, 3) : WEIGHT_UNUSED;
/* 자세 · 몸 방향 · 카메라 높이 짝(2026-11-18 사용자 C) — 셋을 따로 세면 고르게 퍼져도 「서서 · 정면 · 눈높이」 짝이 34% 로 몰렸다. 짝 횟수(전체 기록 + 묶음)로 덜고, 그 짝은 반으로 */
const comboKey = c => [c.posture || '', c.body || '', c.camera || ''].join('|');
const poseKey = c => [c.posture || '', c.body || '', c.head || '', c.camera || '', c.gaze || ''].join('|');   /* 자세 · 몸 · 머리 · 카메라 · 시선 짝 — 방향형 컷이 덜 쓴 짝부터(2026-12-19 4단계) */
const standFrontEye = c => c.posture === 'stand' && (c.body === 'front' || c.body === 'front_3q') && c.camera === 'eye';
/* 옷 계열 무게 — 목욕 차림(수건 · 페슈테말 · 찜질복 · 가운)이 계획 12.7% · 등록 10.8% 로 계열 가운데 가장 많았다(사용자 2026-11-09 「수건 감는 옷 많이 나오던데 이전부터」).
   목욕 계열 장소 · 세계 안 목욕탕이 많아 그렇다 — 고를 때 무게를 줄이고, 한 장수의 세 세계 통틀어 한 장까지(check) */
const FAM_WEIGHT = { bath: 0.25 };
const famW = sc => FAM_WEIGHT[(sc && sc.ofam) || sc] || 1;
/* 세계 특징 장소(장소 특징 zero_g — 궤도 정거장, 2026-11-26 사용자 「각 세계만의 독특한 특징을 보여줄 수 있는 씬」 → 「무중력은 메카 세계, 사이버펑크도」)에 무게 — 100~200곳 가운데 3곳이라 250컷에 1컷꼴이었다. 메카 · 사이버펑크 묶음에 한 장 안팎 */
/* 세계 장면 장소(필수 세계 안 칸 — 2026-11-26 사용자 「지금 추가한 세계별 장면들을 거기에 포함시키면 될 것 같아」): 표 required.world.scene_places, 세계 안 칸의 이 몫만큼 */
const SCENE_PL = new Set((tree.required.world || {}).scene_places || []), REQ_SCENE_SHARE = 0.5;
const ZG_BOOST = 3, ZG_PLACES = new Set(Object.entries(tree2.places || {}).filter(([, f]) => (f || []).includes('wfeat')).map(([k]) => k));   /* 세계 특징 장소(장소 특징 wfeat — 궤도 정거장 · 마법 세계 · 증기 세계, 2026-11-26 「판타지랑 스팀펑크,사이버펑크도」) */
function lean(r, list, count, key = x => x, factor = () => 1) {
  if (!list.length) return undefined;
  const w = list.map(x => wOf((count || {})[key(x)] || 0) * factor(x)), sum = w.reduce((a, b) => a + b, 0);
  let x = r() * sum; for (let i = 0; i < list.length; i++) { x -= w[i]; if (x < 0) return list[i]; }
  return list[list.length - 1];
}
/* 쓴 횟수 꼴 바로잡기 — 옛 꼴(소품 → 횟수)도 받는다 */
/* 소품 동작 무게(2026-11-18 행동 단계 — 사용자 「F부터 진행해줘」) — 덜 쓴 소품(제곱) × 덜 쓴 동작. 준비 · 하는 중 · 마무리 단계 동작(stage)은 조금 더,
   단계 없이 그냥 들고 있는 동작(hold)은 조금 덜 — 소품이 달라도 늘 「들고 서 있기」 로 보였다 */
function useWeight(k, n, U) { const u = C2.use(T2, k); return 1 / Math.pow(1 + n(u.prop), 2) / (1 + ((((U && U.use) || {})[k]) || 0)) * (u.stage ? 1.3 : u.kind === 'hold' ? 0.8 : 1); }
const EMPTY_USAGE = () => ({ prop: {}, use: {}, place: {}, item: {}, preset: {}, posture: {}, expr: {}, ofam: {}, path: {}, time: {}, light: {}, weather: {}, combo: {}, moment: {}, event: {}, evkind: {}, spot: {}, depth: {}, view: {}, shape: {}, aux: {}, pose: {}, parts: {} });   /* 화면 자리 · 깊이 · 시점 · 자세 꼴 · 보조 축(장소@ · 꼴#) · 방향형 자세 짝 · 장소|조각 글(2026-12-19 일상컷 반복 줄이기) */
const usageOf0 = u => (u && (u.place || u.prop || u.preset)) ? { ...EMPTY_USAGE(), ...u } : { ...EMPTY_USAGE(), prop: u || {} };
/* 새로 더한 옷 계열(쓴 횟수 0)은 다른 계열의 가운데 값에서 시작한다 — 안 그러면 「안 쓴 쪽 먼저」 무게로 모든 묶음에 들어갔다(2026-11-03 동탄룩 72묶음 중 72) */
const FAMS = (tree.outfits || []).map(o => o.key);
const FRESH_PLACES = [...(tree.places || []), ...(tree2.extra_places || [])].filter(p => p.start_median).map(p => p.key);
/* 새로 더한 옷(표 옷의 start_median — 2026-11-23 장소 보충 옷 열다섯)도 쓴 옷의 가운데 값에서 시작한다 — 시험 계획에서 새 홈웨어 하나가 세계 안 칸마다 뽑혔다 */
const FRESH_ITEMS = (tree.outfits || []).flatMap(o => (o.items || []).filter(i => i.start_median).map(i => i.key));
/* 새로 더한 자세 추천 · 소품(표 start_median — 2026-11-25 몸짓 · 운동 · 게임 · 놀이)도 쓴 횟수의 가운데 값에서 시작 — 안 그러면 안 쓴 값 무게 12 로 묶음마다 뽑혔다 */
const FRESH_PRESETS = (tree2.presets || []).filter(p => p.start_median).map(p => p.key), FRESH_PROPS = (tree2.props || []).filter(p => p.start_median).map(p => p.key);
const usageOf = u => {
  const x = usageOf0(u), used = FAMS.map(k => x.ofam[k] || 0).filter(n => n > 0).sort((a, b) => a - b);
  if (used.length) { const mid = used[Math.floor(used.length / 2)]; x.ofam = { ...x.ofam }; for (const k of FAMS) if (!x.ofam[k]) x.ofam[k] = mid; }
  /* 새로 더한 장소(표 start_median — 2026-11-23 동물 · 돌봄 · 놀이공원)도 쓴 장소의 가운데 값에서 시작한다 — 안 쓴 값 무게 12 라 그대로 두면 한동안 새 장소만 뽑혔다 */
  const pu = Object.values(x.place || {}).filter(n => n > 0).sort((a, b) => a - b);
  if (pu.length) { const mid = pu[Math.floor(pu.length / 2)]; x.place = { ...x.place }; for (const k of FRESH_PLACES) if (!x.place[k]) x.place[k] = mid; }
  const iu = Object.values(x.item || {}).filter(n => n > 0).sort((a, b) => a - b);
  if (iu.length) { const mid = iu[Math.floor(iu.length / 2)]; x.item = { ...x.item }; for (const k of FRESH_ITEMS) if (!x.item[k]) x.item[k] = mid; }
  for (const [f, keys] of [['preset', FRESH_PRESETS], ['prop', FRESH_PROPS]]) { const vu = Object.values(x[f] || {}).filter(n => n > 0).sort((a, b) => a - b); if (vu.length) { const mid = vu[Math.floor(vu.length / 2)]; x[f] = { ...x[f] }; for (const k of keys) if (!x[f][k]) x[f][k] = mid; } }
  return x;
};
/* slot 이 같은 usage 로 여러 번 불린다 — 꼴 바로잡기는 한 번만(읽기만 하므로 같은 답, 2026-11-24 속도) */
const USAGE_OF = new WeakMap(), usageMemo = u => { if (!u || typeof u !== 'object') return usageOf(u); if (!USAGE_OF.has(u)) USAGE_OF.set(u, usageOf(u)); return USAGE_OF.get(u); };
const pathKey = (preset, place) => preset + '@' + place;
/* 화면비(2026-11-23 사용자 「배경이 보이니까 더 시원하네」 → 「다른 공방도 조금씩 해보자」) — 눕는 자세 · 환경 컷 3:2, 허리 위 · 3/4 1:1, 나머지 2:3(표 aspect_rules · 공용 모듈 aspectFor).
   자유 설계 칸 · 게임 코스프레는 2:3. 이미 그린 컷(기록에 aspect 가 없거나 2:3)은 그대로 */
const aspectOf = sc => C2.aspectFor ? C2.aspectFor(T2, sc) : '2:3';

/* 한 칸 — 시대 · 장소 · 의상 · 옷, 그 장소에서 쓸 수 있는 자세 추천 하나(frame 을 주면 그 프레이밍의 추천만).
   wantSig 면 소품 동작을 그 장수의 물건으로. 소품 동작은 덜 쓴 소품 쪽으로(무게 1/(1+횟수)², 따로 된 난수 흐름 — game 과 같다).
   장소 · 옷 · 자세 추천(그 자세) · 표정은 다른 카드에서 안 쓴 · 덜 쓴 쪽으로(lean — 2026-11-01) */
/* 한 묶음 한 장까지(표 once_groups, 2026-11-25 — 몸짓 · 가슴 사이 물건 · 빵 물기 · 게임 · 운동 경기 · 수영 · 공기매트 · 워터파크 · 요가 · 조깅 · 놀이터 · 모래성): 컷이 그 무리의 손 · 소품 동작 · 자세를 쓰면 그 무리 */
const ONCE = tree2.once_groups || {};
const onceOf = c => !c ? [] : Object.keys(ONCE).filter(k => { const o = ONCE[k]; return (o.uses || []).includes(c.use) || (o.postures || []).includes(c.posture) || (o.hands || []).some(h => h === c.right || h === c.left); });
/* 고를 표정 — 소품 동작 · 자세 추천의 exprs(빵 물기 — 입을 벌리지 않는 표정, 몸짓 — 장난 · 당당 · 윙크) */
const exprPool = c => { const u = C2.use(T2, c.use), p = by(tree2.presets, c.preset), base = C2.sceneFeatures(T2, c).includes('allure') ? EXPRS : EXPRS.filter(e => !EXPR_ALLURE.includes(e)); let l = base.filter(e => !EXPR_PRESET_ONLY.includes(e)); for (const x of [u && u.exprs, p && p.exprs]) if (x && x.length) { const k = base.filter(e => x.includes(e) && (l.includes(e) || EXPR_PRESET_ONLY.includes(e))); if (k.length) l = k; } return l; };
/* 아이들이 오는 곳(장소 특징 k_kids — 놀이터, 2026-11-25): 덮인 옷 계열만(표 outfit_rules) · 목선이 열린 옷(cleavage) 안 고름 · 상황 노출 없음 */
const kidsAt = place => C2.placeHas(T2, place).includes('k_kids');
/* 운동 컷(2026-12-09 사용자 「도복(태권도,검도 등), 레슬링복, 싸이클복, 헬스복, 체조복 … 해당 운동 하는 장면과 운동중 일어나는 상황씬 넣어줘(이전에 운동 장면 넣은거 같은데 안나오는듯)」) —
   운동 추천(act sport)은 그 운동 옷(옷 특징 act_* — 자세 outfit)이 정해져야 열리는데 계획기는 추천을 옷보다 먼저 골라 거의 안 나왔다(도시 기록 756컷 중 4컷).
   이제 세계 묶음마다 SPORT_RATE 확률로 「지금」 시대 보통 칸 하나를 운동 컷으로 — 운동 추천이 되는 곳 · 운동복(active) · 그 추천을 여는 옷을 먼저 고르고 추천은 운동 추천에서만. 운동 컷은 cut.sport */
const SPORT_RATE = 0.5, SPORT_FAM = 'active', SPORT_VENUE_RATE = 0.75, SPORT_ERA = 'now';
const SPORT_PRESETS = (tree2.presets || []).filter(p => p.act === 'sport');
/* 그 운동 옷만 여는 자세(자세 outfit 이 act_*). 운동 컷은 SPORT_VENUE_RATE 만큼 이런 추천이 되는 곳(도장 · 헬스장 …) 먼저 — 아니면 요가 · 조깅처럼 운동복 아무거나 되는 추천도 */
const actPosture = p => /^act_/.test(((tree2.postures || []).find(x => x.key === p.posture) || {}).outfit || '');
/* 운동 장비 옷(도복 · 싱글렛 · 사이클 스킨슈트 · 헬스복 · 체조 레오타드 — 표 outfit_features.venue)은 그 운동 자세가 열리는 곳에서만 입는다 */
const VENUE_ITEMS = new Set(((tree2.outfit_features || {}).venue) || []);
const SPORT_ITEMS = new Map(), SPORT_VENUE = new Map();
function sportItemsAt(place, g) {
  if (!SPORT_ITEMS.has(place)) {
    const sc = { era: SPORT_ERA, place, ofam: SPORT_FAM, treeV: 2, prop: '' };
    const its = C2.choices(T2, { era: SPORT_ERA, place }, 'ofam', null).includes(SPORT_FAM) ? C2.choices(T2, sc, 'item', g) : [];
    const ok = its.map(it => [it, SPORT_PRESETS.filter(p => C2.presetOk(T2, { ...sc, item: it }, p.key, g))]).filter(x => x[1].length);
    SPORT_ITEMS.set(place, ok.map(x => x[0]));
    SPORT_VENUE.set(place, ok.filter(x => x[1].some(actPosture)).map(x => x[0]));
  }
  return SPORT_ITEMS.get(place);
}
const sportVenue = (place, g) => (sportItemsAt(place, g), SPORT_VENUE.get(place));
/* 운동 컷 칸은 미리 나눈 프레이밍이 운동 추천의 프레이밍인 칸(묶음마다 프레이밍 한 장씩이라 칸 프레이밍을 그대로 따른다) */
const SPORT_FRAMES = new Set(SPORT_PRESETS.filter(actPosture).map(p => p.frame));
function slot(r, card, reqType, { frame = '', wantSig = false, era: wantEra = '', usage = {}, rUse = r, cos = null , once = false, prune = null, onceUsed = new Set() , zgOnly = false, sport = false, vr = null } = {}) {   /* vr — 새 묶음의 비슷한 장소 · 같은 자세 꼴 · 쏠림 상한(varyRoom, 2026-12-19) */
  const g = card.g, U = usageMemo(usage), world = card.world || '';
  const venue = sport && r() < SPORT_VENUE_RATE;
  const vPlace = pl => !vr || vr.place(pl), vW = pl => vr ? sibPlaceW(U, pl, world) : 1;   /* 새 묶음 — 그려 놓으면 같은 곳은 빼고, 같은 장소 묶음의 다른 곳을 쓴 횟수도(2026-12-19) */
  let sc;
  if (reqType === 'cosplay') { if (!cos) return null; const paths = cosplayPaths(cos.cut).filter(x => (!wantEra || x.era === wantEra) && !(prune && !prune.placeOk(x.place, COS_FAM)) && vPlace(x.place)); if (!paths.length) return null; sc = { ...lean(r, paths, U.place, x => x.place, x => vW(x.place)) }; }
  else if (reqType) {
    /* 세계 안 칸 — 그 세계에 있는 자리만(worlds_only), 세계 장면 장소(scene_places)가 있으면 그쪽이 칸의 반쯤(REQ_SCENE_SHARE) */
    const okPl = new Map(), placeOk = x => { if (!okPl.has(x.era)) okPl.set(x.era, new Set(C2.choices(T2, { era: x.era }, 'place', g))); return okPl.get(x.era).has(x.place); };
    const paths = requiredPaths(reqType).filter(x => (!wantEra || x.era === wantEra) && placeOk(x) && !(prune && !prune.placeOk(x.place, x.ofam)) && vPlace(x.place)); if (!paths.length) return null;
    const nS = paths.filter(x => SCENE_PL.has(x.place)).length, nO = paths.length - nS, wS = nS && nO ? (REQ_SCENE_SHARE / (1 - REQ_SCENE_SHARE)) * nO / nS : 1;
    sc = { ...lean(r, paths, U.place, x => x.place, x => famW(x) * (SCENE_PL.has(x.place) ? wS : 1) * awkW(x) * vW(x.place)) }; }
  else {
    const era = wantEra || weighted(r, ERA_WEIGHT), pls0 = C2.choices(T2, { era }, 'place', g).filter(pl => !(prune && !prune.placeOk(pl, '')) && vPlace(pl) && (!sport || (venue ? sportVenue(pl, g) : sportItemsAt(pl, g)).length > 0)), zgs = zgOnly ? pls0.filter(pl => ZG_PLACES.has(pl)) : [], place = lean(r, zgs.length ? zgs : pls0, U.place, x => x, pl => (ZG_PLACES.has(pl) ? ZG_BOOST : 1) * vW(pl));   /* 세계 특징 칸(zgOnly)은 먼저 정거장에서만 */
    if (!place) return null;
    /* 게임 코스프레 계열은 그 필수 칸에서만(2026-11-15 — 게임 · 재단은 pickCosplay 가 정한다) */
    sc = { era, place, ofam: lean(r, C2.choices(T2, { era, place }, 'ofam', null).filter(f => f !== COS_FAM && !(prune && !prune.placeOk(place, f))), U.ofam, x => x, f => famW(f) * (C2.awkward(T2, f, place).length ? AWKWARD_WEIGHT : 1)) };
    if (!sc.ofam) return null;
    if (sport) {   /* 운동 컷 — 운동복 · 그 곳의 운동 추천을 여는 옷 먼저(덜 쓴 옷 쪽으로) */
      const its = (venue ? sportVenue(sc.place, g) : sportItemsAt(sc.place, g).filter(k => !VENUE_ITEMS.has(k))).filter(k => !(prune && prune.outfits.has(SPORT_FAM + '/' + k)));
      if (!its.length || !(prune ? prune.placeOk(sc.place, SPORT_FAM) : true)) return null;
      sc = { era: sc.era, place: sc.place, ofam: SPORT_FAM, item: lean(r, its, U.item) };
    }
  }
  sc.treeV = 2; sc.prop = wantSig ? '0' : '';
  const presets = presetsAt(sc, g).filter(p => (!sport || (p.act === 'sport' && (!venue || actPosture(p)))) && !onceOf(p).some(x => onceUsed.has(x)) && (!frame || p.frame === frame) && (!wantSig || p.prop_kind) && !(once && C2.presetOnce && C2.presetOnce(T2, p.key)) && !(prune && (prune.presets.has(p.key) || !prune.fits(p))) && (!vr || vr.preset(p)));   /* 한 장까지 추천(표 preset_once)은 이미 쓴 캐릭터면 뺀다 — 2026-11-23 */
  if (!presets.length) return null;
  const rp = list => pick(r, list);
  /* 자세 추천 — 그 추천과 그 자세의 횟수를 함께(선 자세가 절반이 넘었다 — 2026-11-01 기록 434장) */
  const pw = presets.map(p => (p.body === 'back' ? BACK_WEIGHT : 1) * Math.pow(2, -(C2.presetBias ? C2.presetBias(T2, p.key) : 0)) * wOf(U.preset[p.key] || 0) * Math.sqrt(wOf(U.posture[p.posture] || 0)) * wOf(U.path[pathKey(p.key, sc.place)] || 0) * (p.pose ? POSE_WEIGHT : 1) * Math.sqrt(wOf((U.combo || {})[comboKey(p)] || 0)) * (standFrontEye(p) ? 0.5 : 1) * (vr ? sibShapeW(U, p.key) * vr.weight(p) : 1));   /* 새 묶음 — 같은 자세 꼴의 다른 추천을 쓴 횟수 · 쏠림 상한(2026-12-19) */
  let px = r() * pw.reduce((a, b) => a + b, 0), chosen = presets[presets.length - 1];
  for (let i = 0; i < presets.length; i++) { px -= pw[i]; if (px < 0) { chosen = presets[i]; break; } }
  sc = C2.repair(T2, C2.applyPreset(T2, sc, chosen.key), g, rp);
  if (wantSig) {
    const sig = C2.choices(T2, sc, 'use', g).filter(k => C2.use(T2, k).prop === 'signature');
    if (!sig.length) return null;
    sc = { ...sc, use: pick(r, sig) };
  }
  const items0 = C2.choices(T2, sc, 'item', g).filter(k => !VENUE_ITEMS.has(k) || sportVenue(sc.place, g).includes(k)), items = prune && reqType !== 'cosplay' ? items0.filter(k => !prune.outfits.has(sc.ofam + '/' + k)) : items0;   /* prune — 다른 세계 · 묶음이 입은 옷은 처음부터 안 고른다(check 와 같은 규칙) */
  if (prune && items0.length && !items.length) return null;
  if (reqType === 'cosplay') { if (!items.includes(cosItem(cos))) return null; sc.item = cosItem(cos); sc.cosplay = { ...cos }; }   /* 재단 = 옷(gc_<재단> — 수위 낮춤의 덮는 재단은 gcm_<재단>, 2026-12-01) */
  else if (sport && sc.item && items.includes(sc.item)) { /* 운동 컷 — 먼저 고른 운동복 그대로 */ }
  else { const pool = C2.classLean ? C2.classLean(T2, sc.ofam, items, k => (U.item || {})[k] || 0) : items; sc.item = pool.length ? lean(r, pool, U.item) : ''; }   /* 실루엣 갈래 — 덜 쓴 갈래의 옷 먼저(공용 모듈 classLean, 2026-11-23) */
  sc = C2.repair(T2, sc, g, rp);
  if (reqType === 'cosplay' && sc.item !== cosItem(cos)) return null;
  if (!wantSig && sc.use && !sigProp(sc)) {
    const alt = C2.choices(T2, sc, 'use', g).filter(k => !onceOf({ use: k }).some(x => onceUsed.has(x)) && C2.use(T2, k).prop !== 'signature');
    if (alt.length > 1) {
      const n = p => DRINKS.includes(p) ? DRINKS.reduce((a, d) => a + (U.prop[d] || 0), 0) : (U.prop[p] || 0);
      const u = weighted(rUse, Object.fromEntries(alt.map(k => [k, useWeight(k, n, U)])));
      const next = C2.set(T2, sc, 'use', u, g, rp);
      if (next.use === u) sc = next;
    }
  }
  if (wantSig && !sigProp(sc)) return null;
  const body = by(tree2.body, sc.body), head = by(tree2.head, sc.head);
  if (onceOf(sc).some(x => onceUsed.has(x))) return null;   /* 한 묶음 한 장까지(once_groups) */
  if (kidsAt(sc.place) && (C2.features(T2, sc.ofam, sc.item).includes('cleavage') || sc.situ)) return null;   /* 놀이터 — 목선이 열린 옷 · 상황 노출 없음 */
  sc.expr = body && body.face_hidden && !(head && head.look_back) ? '' : pick(r, exprPool(sc));   /* 표정은 고르게 — 덜 쓴 쪽 무게(lean)를 걸면 덜 쓴 극단 표정으로 쏠렸다(2026-11-03) */
  sc.axes = { ...FIXED_AXES }; sc.aspect = aspectOf(sc); sc.unlocked = [];   /* 화면비 — 자세 · 프레이밍이 정해진 뒤(공용 모듈 aspectFor, 2026-11-23) */
  if (reqType === 'cosplay') { sc.cosplay = { ...cos }; if (cos.modest) sc.axes.skin_exposure = MODEST_EXPOSURE; }   /* 수위 낮춤 — 노출 축을 올리지 않는다(2026-12-01) */
  return sc;
}

/* 같은 옷 열쇠(세계끼리 · 묶음끼리 돌려입지 않는다 — check) */
const outfitKeyOf = c => c.ofam === COS_FAM ? '' : c.item ? c.ofam + '/' + c.item : (c.ofam && c.ofam !== 'everyday' ? c.ofam : '');
/* 둘째 판(prune)의 장소 — 묶음 안에서 쓴 곳 · 다른 세계 · 묶음이 쓴 곳(「세계 안」 장소는 같은 계열만)을 처음부터 뺀다(check 와 같은 규칙). fam '' 은 계열을 고르기 전 */
const inWorldPlace = pl => !!(C2.place(T2, pl) || {}).eras && /^nation_/.test(pl);
function placeOkFor(old, cuts, others) {
  const mine = new Set([...old, ...cuts].filter(c => !c.ofree).map(c => c.place).filter(Boolean));
  return (pl, fam) => {
    if (mine.has(pl)) return false;
    if (!fam) return inWorldPlace(pl) || !others.some(o => !o.ofree && o.place === pl && o.ofam !== COS_FAM);
    const same = others.filter(o => !o.ofree && o.place === pl && ((fam === COS_FAM) === (o.ofam === COS_FAM)));
    return !same.length || (inWorldPlace(pl) && !same.some(o => o.ofam === fam));
  };
}
/* 둘째 판(prune)의 자세 추천 한도 — 묶음 규칙(check)의 프레이밍 · 몸 방향 · 하는 일 갈래 · 어깨 너머 한도를 이 추천이 넘기면 처음부터 뺀다. base(이미 있는 컷)가 벌써 넘긴 한도는 check 처럼 그만큼 올려 준다 */
function capFits(old, cuts) {
  const base = old.filter(c => !c.ofree), all = [...base, ...cuts.filter(c => !c.ofree)], n = all.length + 1;
  const cnt = (xs, f, v) => xs.filter(c => f(c) === v).length, roomFor = (f, v, most) => !v || cnt(all, f, v) + 1 <= Math.max(most, cnt(base, f, v));
  const actOf = c => (by(tree2.presets, c.preset) || {}).act, lookBack = c => !!(by(tree2.head, c.head) || {}).look_back;
  return p => roomFor(c => c.frame, p.frame, C2.frameCap ? C2.frameCap(T2, n, p.frame) : Math.max(1, Math.ceil(n / FRAMES.length))) && roomFor(c => c.body, p.body, 2) && roomFor(actOf, p.act, ACT_MOST)
    && (!(by(tree2.head, p.head) || {}).look_back || roomFor(lookBack, true, 1));
}
/* 묶음 규칙 — 틀린 것 목록. base 는 이미 있는 컷(그 세계): 그것들이 벌써 넘긴 한도는 그만큼 올려 준다 */
function check(cuts, card, base = [], others = []) {
  if (card && card.g && card.world) card.g.world = card.world;   /* 그 세계에만 있는 자리(worlds_only)를 그 카드의 세계로 본다 — plan 을 거치지 않고 부르면 앞 세계가 남아 있었다(2026-11-26) */
  /* 자유 설계 컷(ofree)의 장면 값은 그림자 — 장면 규칙(갈래 · 장소 · 시대 · 구도 · 소품 · 세계 사이 겹침)은 나머지 컷만으로 센다(2026-11-11) */
  const ALL = [...base, ...cuts], errs = [], all = ALL.filter(c => !c.ofree), B = base.filter(c => !c.ofree), N = cuts.filter(c => !c.ofree);
  others = others.filter(o => !o.ofree);
  const count = (f, xs) => xs.reduce((m, c) => { const k = f(c); if (k) m[k] = (m[k] || 0) + 1; return m; }, {});
  const over = (name, f, most, xs = all, bs = B) => {
    const m = count(f, xs), b = count(f, bs);
    Object.entries(m).forEach(([k, n]) => { if (n > Math.max(most, b[k] || 0)) errs.push(`${name} ${k} 가 ${n} 번(${most} 번까지)`); });
  };
  /* 두 장은 정해 둔 갈래 — 노출 한 장 · 세계 안 한 장, 서로 다른 컷 */
  const ex = all.filter(c => EXPOSE_TYPES.includes(requiredType(c))), inw = all.filter(c => CT.isRequired(tree, c) && requiredType(c) === 'nation');
  if (all.length >= 2 && (!ex.length || !inw.length)) errs.push('필수 갈래가 없다 — 노출 한 장 · 세계 안 한 장(' + (!ex.length ? '노출 갈래' : '') + (!ex.length && !inw.length ? ' · ' : '') + (!inw.length ? '세계 안 갈래' : '') + ' 없음)');
  over('장소', c => c.place, 1);
  over('장소 묶음', c => (C2.place(T2, c.place) || {}).group, 2);
  over('의상 계열', c => c.ofam !== 'everyday' && c.ofam, 1);
  over('평상복', c => c.ofam === 'everyday' && c.ofam, 2);
  over('시대', c => c.era, 2);
  if (N.length >= 4) { const eras = new Set(all.map(c => c.era)), want = Math.min(tree.eras.length, all.length); if (eras.size < want) errs.push(`시대가 ${eras.size} 가지뿐이다(${want} 가지 다)`); }
  for (const f of FRAMES) over('프레이밍', c => c.frame === f && f, C2.frameCap ? C2.frameCap(T2, all.length, f) : Math.max(1, Math.ceil(all.length / FRAMES.length)));   /* 구도 몫 한도(2026-12-15) — 몫보다 하나 더까지, 가까운 둘은 몫 무리 수까지 */
  over('자세 추천', c => c.preset, 1);
  for (const gk of Object.keys(ONCE)) over('한 장까지(' + (ONCE[gk].ko || gk) + ')', c => onceOf(c).includes(gk) && gk, 1);   /* 표 once_groups(2026-11-25) */
  for (const c of cuts) {
    if (c.expr && !c.event && exprPool(c).length < EXPRS.length && !exprPool(c).includes(c.expr)) errs.push(`칸 ${c.n || '?'}: 표정 ${c.expr} 는 이 동작 · 추천에 안 맞는다(exprs)`);
    if (kidsAt(c.place) && (C2.features(T2, c.ofam, c.item).includes('cleavage') || c.situ || c.ofree)) errs.push(`칸 ${c.n || '?'}: 놀이터 — 목선이 열린 옷 · 상황 노출 · 자유 설계 컷(노출이 굵게라 놀이터의 덮인 옷과 부딪친다, 2026-11-26)은 안 쓴다`);
  }
  /* 하는 일 갈래(표 presets[].act — 이동 · 야영 · 손보기 · 집안일 · 채비 · 살피기 · 걷기 · 쉬기 · 먹고 마시기 · 카메라용 몸짓)는 묶음에 두 장까지(2026-11-13 — 한 사람의 묶음이 한 갈래로 몰리지 않게) */
  over('하는 일 갈래', c => (by(tree2.presets, c.preset) || {}).act, ACT_MOST);
  over('몸 방향', c => c.body, 2);
  over('머리 어깨 너머', c => (by(tree2.head, c.head) || {}).look_back && 'over_shoulder', 1);
  over('소품', c => { const u = C2.use(T2, c.use); return u && u.prop; }, 1);
  over('마실 것', c => { const u = C2.use(T2, c.use); return u && DRINKS.includes(u.prop) && 'drink'; }, 1);
  over('그 장수의 물건', c => sigProp(c) && 'signature', 2);
  over('어색한 조합', c => C2.awkward(T2, c.ofam, c.place).length && 'awkward', 1);
  over('동탄룩', c => c.ofam === 'dongtan' && 'dongtan', 1);
  /* 셋째 필수 — 상황 노출 한 장(여섯 장 묶음부터 — 옛 다섯 장 묶음은 이 갈래 전), 노출 · 세계 안 갈래 컷과 다른 컷 */
  over('상황 노출', c => c.situ && 'situ', 1);
  over('게임 코스프레', c => requiredType(c) === 'cosplay' && 'cosplay', 1);
  /* 게임 코스프레 컷(2026-11-15) — 목록의 게임 · 재단(옷 gc_<재단>), 옷 색 · 데니어 · 상황 없이, 얼굴 클로즈업 아님, 정해 둔 장소 */
  for (const c of cuts.filter(x => requiredType(x) === 'cosplay')) {
    const cs = c.cosplay || {}, src = cosSourceOf(cs), L = COS_LISTS[src], gm = L.games.find(x => x.key === cs.game), cut = String(c.item || '').replace(/^gcm?_/, '').split('__')[0];
    if (!gm) errs.push(`칸 ${c.n || '?'}: 게임 코스프레 컷에 목록의 게임이 없다(${cs.game || '없음'}${src === 'anime' ? ' — 애니 · 만화 목록' : ''})`);
    else if (!gm.many && normName(cs.character) !== normName(gm.character)) errs.push(`칸 ${c.n || '?'}: ${gm.key} 의 캐릭터는 ${gm.character}`);
    if (!L.cuts.some(x => x.key === cut) || (cs.cut && cs.cut !== cut)) errs.push(`칸 ${c.n || '?'}: 게임 코스프레 재단 ${cs.cut || '없음'} 이 옷 ${c.item} 과 다르다`);
    /* 수위 낮춤(2026-12-01) — 덮는 재단만(옷 gcm_<재단>) · 상황 노출 · 도발 자세(옷 특징 allure) · 노출 축 bold 없이. 성인은 상황 노출을 다른 일상컷처럼 받는다 */
    const modest = cosModest(cs), ch = gm && cosChar(gm, cs.character);
    if (modest && (!COVERED.has(cut) || !/^gcm_/.test(c.item || ''))) errs.push(`칸 ${c.n || '?'}: 수위 낮춤 캐릭터 ${cs.character} 는 덮는 재단(옷 gcm_<재단>)만 — ${c.item}`);
    if (!modest && /^gcm_/.test(c.item || '')) errs.push(`칸 ${c.n || '?'}: 성인 캐릭터의 덮는 재단은 옷 gc_<재단> — ${c.item}`);
    if (gm && gm.many && ch && ch.modest && !cs.modest) errs.push(`칸 ${c.n || '?'}: ${cs.character} 의 수위 낮춤 표시(modest)가 목록과 다르다`);
    if (modest && (c.situ || C2.sceneFeatures(T2, c).includes('allure') || ((c.axes || {}).skin_exposure || 'bold') === 'bold')) errs.push(`칸 ${c.n || '?'}: 수위 낮춤 코스프레 컷엔 상황 노출 · 도발 자세 · 노출 축 bold 가 없다`);
    if (c.color || c.shade || c.denier) errs.push(`칸 ${c.n || '?'}: 게임 코스프레 컷엔 옷 색 · 데니어 · 상황을 얹지 않는다`);
    if (COS_NO_FRAMES.includes(c.frame)) errs.push(`칸 ${c.n || '?'}: 게임 코스프레 컷은 얼굴 클로즈업에 두지 않는다(코스튬이 안 보인다)`);
    if (!cosplayPaths(cut).some(x => x.place === c.place && x.era === c.era)) errs.push(`칸 ${c.n || '?'}: 게임 코스프레 장소 ${c.place} 는 정해 둔 곳이 아니다(${cut} 재단)`);
  }
  over('옷 자유', c => c.ofree && !c.ofreeFamily && !c._fam && 'ofree', 1, ALL, base);   /* _fam — 계획 중 갈래 자유 칸 자리 표시 */
  over('갈래 자유', c => c.ofree && c.ofreeFamily && 'family', 1, ALL, base);
  /* 자유 설계 두 장(2026-11-11) — 필수 셋(노출 · 세계 안 · 상황 노출)과 다른 컷. 갈래 자유 컷은 필수 노출 갈래 중 그 묶음 노출 갈래 컷과 다른 것 + 그 묶음 상황 노출 컷과 다른 상황 */
  const exFam = new Set(all.map(requiredType).filter(t => EXPOSE_TYPES.includes(t))), situUsed = new Set(all.filter(c => c.situ).map(c => c.situ));
  for (const c of cuts) {
    if (c.ofree && c.situ) errs.push(`칸 ${c.n || '?'}: 자유 설계 컷은 상황 노출 컷과 다른 칸`);   /* 필수 갈래는 위에서 — 자유 설계 컷 말고 다른 컷이 채워야 한다 */
    if (c.ofreeFamily && !c.ofree) errs.push(`칸 ${c.n || '?'}: 갈래가 있는데 자유 설계 컷이 아니다`);
    if (!c.ofreeFamily) continue;
    if (!EXPOSE_TYPES.includes(c.ofreeFamily)) errs.push(`칸 ${c.n || '?'}: 갈래 자유 ${c.ofreeFamily} 는 필수 노출 갈래(${EXPOSE_TYPES.join(' · ')})가 아니다`);
    else if (exFam.has(c.ofreeFamily)) errs.push(`칸 ${c.n || '?'}: 갈래 자유 ${c.ofreeFamily} 는 이 묶음의 노출 갈래 컷과 같다`);
    if (c.ofreeSitu === 'free') { /* 열린 상황(2026-11-11 「상황도 열어주자」) — 맡은 쪽이 짓는다 */ }
    else if (!SITUS.includes(c.ofreeSitu)) errs.push(`칸 ${c.n || '?'}: 갈래 자유 컷의 상황 ${c.ofreeSitu || '(없음)'} 가 'free' 도 상황 표에도 없다`);
    else if (situUsed.has(c.ofreeSitu)) errs.push(`칸 ${c.n || '?'}: 갈래 자유 상황 ${c.ofreeSitu} 는 이 묶음의 상황 노출 컷과 같다`);
  }
  if (ALL.length >= nOf(card) && !ALL.some(c => c.ofree && c.ofreeFamily)) errs.push('갈래 자유 컷이 없다 — 꽉 찬 묶음(일곱 · 여덟 장)엔 필수 갈래 + 상황을 묶은 자유 설계 한 장');   /* 옛 여섯 장 묶음은 이 칸 전이라 그대로 맞다 */
  for (const c of cuts) if (c.situ && !P.situFits(c.situ, outfitEn(c))) errs.push(`칸 ${c.n || '?'}: 상황 ${c.situ} 는 이 옷에 안 맞는다`);
  /* 구체 색(2026-11-16) — 그 묶음 안 열쇠, 묶음 없는 컷 · 색 고정 옷엔 없음, 한 묶음 안 같은 shade 두 번 금지 */
  for (const c of cuts) if (c.shade && (!c.color || !P.shadesOf(c.color).some(x => x.key === c.shade))) errs.push(`칸 ${c.n || '?'}: 옷 색 ${c.shade} 는 색 묶음 ${c.color || '(없음)'} 안 것이 아니다`);
  for (const c of cuts) if (c.shade && !c.ofree && P.colorFixed(outfitEn(c))) errs.push(`칸 ${c.n || '?'}: 색이 박힌 옷엔 옷 색(shade)을 얹지 않는다`);
  over('옷 색(shade)', c => c.shade, 1, ALL, base);
  /* 세계컷 색(2026-12-14) — 묶음에 셋까지, 코스프레 · 자유 설계 · 옷 자유 칸 · 색 고정 옷엔 없고 옷 색 묶음 · shade · 무늬와 같이 안 붙는다 */
  over('세계컷 색', c => c.wcol && 'wcol', WCOL_N);
  for (const c of cuts) {
    if (c.wcol && !worldOk(c)) errs.push(`칸 ${c.n || '?'}: 세계컷 색은 코스프레 · 자유 설계 · 옷 자유 칸에 두지 않는다`);
    else if (c.wcol && !wcolOk(c)) errs.push(`칸 ${c.n || '?'}: 세계컷 색 — 색 고정 옷(${outfitEn(c).slice(0, 40)})엔 두지 않는다`);
    if (c.wcol && (c.color || c.shade || (c.ostyle && (c.ostyle.pattern || c.ostyle.placement)))) errs.push(`칸 ${c.n || '?'}: 세계컷 색 컷에 옷 색 묶음 · shade · 무늬가 같이 있다`);
  }
  for (const c of cuts) if (c.situ && requiredType(c) && !adultCos(c)) errs.push(`칸 ${c.n || '?'}: 상황 노출은 노출 · 세계 안 갈래 컷과 다른 컷에(코스프레 컷은 성인 캐릭터만 — 2026-12-01)`);
  for (const c of cuts) if (c.situ && SITU_NO_FRAME.includes(c.frame)) errs.push(`칸 ${c.n || '?'}: 상황 노출은 얼굴 클로즈업에 두지 않는다`);
  /* 상황 노출 컷의 순간(2026-11-30 「상황 노출 컷에도 작은 사건 넣어줘」) — 상황과 겹치거나 부딪히는 순간(표 not_situ — 젖음 · 눈 · 비 · 바람 · 옷 · 신발)은 없이 */
  for (const c of cuts) if (c.situ && c.moment && momentNotSitu(c.moment)) errs.push(`칸 ${c.n || '?'}: 순간 ${c.moment} 는 상황 노출 컷에 안 얹는다(표 not_situ)`);
  /* 셋째 필수 — 게임 코스프레 한 장(2026-11-15, 여섯 장 이상 묶음). 옛 묶음(상황 필수 시절)은 그 앞 셋째로 그대로 맞다 — 상황 노출 컷(노출 · 세계 안 갈래가 아닌 컷)이나,
     상황 컷이 막혀 빠진 묶음 · 일곱째 하나만 더 짠 옛 묶음은 갈래 자유 컷의 상황(2026-11-11 — 서성 메카 일곱 장이 이 꼴). 새 묶음은 계획기가 코스프레 칸을 늘 짠다(plan wants) */
  const hasCos = all.some(c => requiredType(c) === 'cosplay'), legacySitu = all.some(c => c.situ && !requiredType(c)),
    legacyFree = ALL.some(c => c.ofree && c.ofreeSitu);
  if (ALL.length >= nOf(card) - 1 && !hasCos && !legacySitu && !legacyFree) errs.push('게임 코스프레 컷이 없다 — 노출 · 세계 안 갈래와 다른 컷 한 장(2026-11-15 — 상황 노출 자리)');   /* 2026-11-03 더한 계열 — 안 쓴 계열이라 무게가 커서 묶음마다 한 장까지 */
  if (card.g.signature_hold.length && all.length >= 3 && !all.some(sigProp)) errs.push('그 장수의 물건을 든 컷이 없다(한두 장)');
  if (all.length >= 3) {
    if (!all.some(c => FAR.includes(c.frame))) errs.push('먼 컷(전신·환경)이 없다');
    if (!all.some(c => NEAR.includes(c.frame))) errs.push('가까운 컷(허리 위·가슴 위·클로즈업)이 없다');
  }
  for (const c of cuts) {
    const fixed = C2.repair(T2, { ...c }, card.g);
    for (const k of C2.ORDER) if ((fixed[k] || '') !== (c[k] || '')) errs.push(`칸 ${c.n || '?'}: ${k}=${c[k]} 는 트리에서 못 고른다`);
  }
  /* 세계끼리 · 묶음끼리 장면을 돌려쓰지 않는다(2026-11-02 — 유비 · 조운 · 하후돈 · 사마의가 세 세계에 같은 장면 한 벌을 썼다).
     같은 장소는 안 된다 — 다만 「세계 안」 장소(nation_*)는 세계마다 다른 곳(객잔 · 선술집 · 정거장 바)이 되니, 그때는 옷 계열까지 같을 때만 막는다.
     장소 · 옷과 상관없이 같은 자세 추천(= 같은 구도)도 안 된다(사용자 「같은 구도의 장면」) */
  const inWorld = c => (C2.place(T2, c.place) || {}).eras && /^nation_/.test(c.place);
  /* 같은 옷도 세계끼리 · 묶음끼리 돌려입지 않는다(사용자 2026-11-08 「무협에서 니트 상의했으면 메카에서도 …」 → 「응 막아줘」) — 옷(item)이 같으면, 옷 없이 계열만이면 그 계열(평상복 계열 자체는 빼고) */
  /* 게임 코스프레 컷의 옷은 재단 틀(gc_<재단>)일 뿐 게임마다 다른 옷이라 옷 겹침에서 뺀다. 장소는 다른 코스프레 컷과만 견준다(정해 둔 곳이 일곱뿐 — 2026-11-15) */
  const outfitKey = outfitKeyOf;
  for (const c of N) {
    const same = others.filter(o => o.place && o.place === c.place && ((c.ofam === COS_FAM) === (o.ofam === COS_FAM)));   /* 코스프레는 코스프레끼리 · 나머지는 나머지끼리 — 양쪽 같게(2026-11-18 — 일반 컷만 코스프레 컷 장소에 걸렸다) */
    if (same.length && (!inWorld(c) || same.some(o => o.ofam === c.ofam))) errs.push(`칸 ${c.n || '?'}: 장소 ${c.place} 는 다른 세계 · 다른 묶음이 쓴 곳`);
    if (C2.presetOnce && C2.presetOnce(T2, c.preset) && [...N.filter(o => o !== c), ...others].some(o => C2.presetOnce(T2, o.preset))) errs.push(`칸 ${c.n || '?'}: 두 손 모으기 · 무릎 꿇기 · 쉿 자세 추천은 한 캐릭터(세 세계 · 묶음 통틀어) 한 장까지 — ${c.preset}`);
    if (c.preset && others.some(o => o.preset === c.preset)) errs.push(`칸 ${c.n || '?'}: 자세 추천 ${c.preset} 는 다른 세계 · 다른 묶음이 쓴 구도`);
    const ok = outfitKey(c); if (ok && others.some(o => outfitKey(o) === ok)) errs.push(`칸 ${c.n || '?'}: 옷 ${ok} 는 다른 세계 · 다른 묶음이 입은 옷`);
    if (c.ofam === 'bath' && others.some(o => o.ofam === 'bath')) errs.push(`칸 ${c.n || '?'}: 목욕 차림은 한 장수의 세계 셋 통틀어 한 장까지(2026-11-09)`);
  }
  /* 사건(2026-11-29) — 표에 있는 사건 · 그 사건의 프레이밍(frames — 2026-11-30 가까운 사건은 가슴 위 · 허리 위도) · 그 장소 · 시대 · 날씨 · 시간대 · 장수에 되는 것(공용 모듈 eventOk) · 「세계 안」 컷은 그 세계에 맞게 · 표정은 사건의 exprs,
     자유 설계 · 상황 노출 컷엔 없음(게임 코스프레 컷은 2026-11-30 부터 받는다 — 옷을 덮거나 바꾸는 사건 · 다른 게임 물건 소품 빼고), 사건 종류는 자유 설계 칸에만, 한 묶음 안 종류 · 사건 안 겹침,
     계획 장면 사건 EVENT_N · 필수 갈래(게임 코스프레 포함) REQ_EVENT_MAX · 무리 사건 TYPE_EVENT_MAX · 가까운 프레이밍 사건 CLOSE_EVENT_MAX 장까지 */
  { const sub = subjectOf(card), world = (card && card.world) || '';
    for (const c of cuts) {
      if (c.evkind && (!c.ofree || !EV_KINDS.includes(c.evkind) || c.event)) errs.push(`칸 ${c.n || '?'}: 사건 종류 ${c.evkind} 는 자유 설계 칸에만(표 event_kinds)`);
      if (!c.event) continue;
      const r = evRow(c.event);
      if (!r) { errs.push(`칸 ${c.n || '?'}: 사건 ${c.event} 가 표에 없다`); continue; }
      if (c.ofree || c.situ || c.moment) errs.push(`칸 ${c.n || '?'}: 사건은 자유 설계 · 상황 노출 · 순간 컷과 다른 컷에`);
      if (!evCosplayOk(r, c)) errs.push(`칸 ${c.n || '?'}: 사건 ${c.event} 는 게임 코스프레 컷에 안 얹는다(옷을 덮거나 바꾸는 사건 · 다른 게임 물건 — 표 not_cosplay · cosplay_event_prop_skip)`);
      if (!C2.eventOk(T2, c, r, sub)) errs.push(`칸 ${c.n || '?'}: 사건 ${c.event} 는 이 장소 · 구도 · 시대 · 옷 · 날씨 · 시간대 · 장수에 안 된다`);
      if (!evWorldOk(r, c, world)) errs.push(`칸 ${c.n || '?'}: 사건 ${c.event} 는 ${world} 세계 안 컷에 안 맞는다(표 worlds · event_modern)`);
      if (c.expr && !evExprs(r).includes(c.expr)) errs.push(`칸 ${c.n || '?'}: 표정 ${c.expr} 는 사건 ${c.event} 의 표정(exprs)이 아니다`);
    }
    const lim = (name, f, most) => { const n = ALL.filter(f).length; if (n > Math.max(most, base.filter(f).length)) errs.push(`${name} ${n} 장(${most} 장까지)`); };
    lim('계획 장면 사건', c => !!c.event, EVENT_N); lim('필수 갈래 컷 사건', c => !!c.event && reqLike(c), REQ_EVENT_MAX); lim('가까운 프레이밍 사건', isCloseEvent, CLOSE_EVENT_MAX); lim('그 장수의 무리 사건', c => !!(evRow(c.event) || {}).types, TYPE_EVENT_MAX);
    /* 인물 사건은 꼭 한 장(2026-11-30 사용자 「인물 사건은 필수로 나오게 하는게 좋을거 같고」) — 새 판 여덟 장 묶음만. 옛 판 · 일곱 장 묶음(이미 그린 · 짠 것)은 없어도 맞다 */
    if (nOf(card) >= CASUAL_N && ALL.length >= nOf(card) && (tree2.events || []).length && !ALL.some(c => (evRow(c.event) || {}).types)) errs.push('인물 사건이 없다 — 여덟 장 묶음엔 그 장수의 인물 사건(일화 · 성정 · 역할 · 세력) 한 장');
    over('사건 종류', c => evKind(c), 1, ALL, base); over('사건 있는 자유 설계 칸', c => c.ofree && c.evkind && 'free', 1, ALL, base);   /* 2026-12-03 — 자유 설계 칸 둘 가운데 한 칸만. 옛 묶음(둘 다)은 base 로 통과 */ over('사건', c => c.event && evFamily(c.event), 1, ALL, base); }
  /* 화면비 — 새 컷은 계획대로(aspectFor). 이미 그린 컷은 2:3 이라 2:3 도 받는다. 자유 설계 칸은 칸을 정한 뒤 2:3 으로 맞춘다 */
  for (const c of cuts) if (c.aspect && c.aspect !== '2:3' && !c.ofree && !c.sfree && c.aspect !== aspectOf(c)) errs.push(`칸 ${c.n || '?'}: 화면비 ${c.aspect} 가 계획(${aspectOf(c)})과 다르다`);
  for (const c of cuts) if (c.cosplay && c.cosplay.outfit && (!CO.valid(GC, c.cosplay) || c.item !== c.cosplay.outfit.key)) errs.push('코스튬 의상 후보가 재단·의상과 다릅니다: ' + c.item);
  /* 판(vary)이 적힌 새 컷(2026-12-19 일상컷 반복 줄이기) — 비슷한 장소 · 같은 자세 꼴 두 번 없음 · 보조 축 부딪힘(쏠림 상한은 고를 때 무게라 검사하지 않는다). 셋째 판(varyLoose)이 짠 묶음은 앞 둘을 안 본다.
     자유 설계 칸(ofree)엔 판이 없다 */
  if (N.some(c => c.vary) || cuts.some(c => c.ofree && c.vary)) {
    const loose = ALL.some(c => c.varyLoose), world = (card && card.world) || '';
    for (const c of cuts) {
      if (!c.vary) continue;
      if (c.ofree) { errs.push(`칸 ${c.n || '?'}: 자유 설계 칸엔 판(vary)을 적지 않는다`); continue; }
      if (!loose) {
        const x = all.find(o => o !== c && looksSame(c.place, o.place, world));
        if (x) errs.push(`칸 ${c.n || '?'}: 장소 ${c.place} 는 칸 ${x.n || '?'} 의 ${x.place} 와 그려 놓으면 같은 곳(casual-variety similar_places)`);
        const sh = shapeOfCut(c), y = sh && all.find(o => o !== c && o.preset !== c.preset && shapeOfCut(o) === sh);
        if (y) errs.push(`칸 ${c.n || '?'}: 자세 추천 ${c.preset} 는 칸 ${y.n || '?'} 의 ${y.preset} 와 보이는 꼴이 같다(casual-variety similar_presets)`);
      }
      const bad = auxClashFree(c); if (bad) errs.push(`칸 ${c.n || '?'}: 보조 축이 부딪힌다 — ${bad}(casual-variety aux.avoid)`);
    }
  }
  /* 장소 세부 조각(placeParts, 2026-12-19 5단계) — 판 PARTS_FROM 이 적힌 장면 컷의 트리 장소만, core · details 가 있고 같은 이름 낱말을 두 번 대지 않는다 */
  for (const c of cuts) if (c.placeParts) {
    const pp = c.placeParts, echo = partsEcho(pp);
    if (!(Number(c.vary) >= PARTS_FROM) || c.ofree || (c.placeText || '').trim()) errs.push(`칸 ${c.n || '?'}: 장소 조각(placeParts)은 판 ${PARTS_FROM} 이 적힌 장면 컷의 트리 장소만`);
    else if (!(pp.core || '').trim() || !(pp.details || []).length) errs.push(`칸 ${c.n || '?'}: 장소 조각(placeParts)에 core · details 가 없다`);
    else if ([pp.layout || '', ...pp.details].some(t => /[,.;—]/.test(t))) errs.push(`칸 ${c.n || '?'}: 장소 조각의 공간 구조 · 선택 요소에 쉼표 · 마침표 · 대시(목록 안의 목록이 된다)`);
    else if (echo) errs.push(`칸 ${c.n || '?'}: 장소 조각이 같은 이름 「${echo}」 을 두 번 댄다(메아리)`);
  }
  /* 방향형(staging, 2026-12-19 4단계) — 판 2 가 적힌 장면 컷 가운데 고정형 갈래가 아닌 컷만 */
  for (const c of cuts) if (c.staging && (c.staging !== STAGING || !stageable(c))) errs.push(`칸 ${c.n || '?'}: 방향형(staging ${c.staging}) 은 판 2 가 적힌 장면 컷 가운데 고정형(사건 · 90번 · 자유 설계 · 운동 · 두 손 소품 동작 · 무기 손질 · 표 casual-variety staging 의 갈래)이 아닌 컷만`);
  return errs;
}
/* 옷 색 갈래(2026-11-08 「일상컷 생성 옵션에 의상색 관련 다양성은 없었나?」 → 「응 넣어줘」) — 색이 박히지 않은 옷마다 서로 다른 갈래를 준다.
   이미 있는 컷 · 다른 세계 묶음이 쓴 갈래는 뒤로(다 쓰면 다시 처음부터). 장면 고르기(씨앗 r)와 따로 굴려 옛 씨앗의 장면이 그대로다 */
const COLORS = (T.CASUAL.colors || []).map(c => c.key);
/* 여러 색 묶음(2026-12-07 사용자 「일상컷에 단색 의상이 많은데 이걸 여러 색상을 조합하는 것도 검토해줘」 → 「응 진행해줘」) — 표의 multi(무늬 · 투톤 · 톤온톤 · 포인트 · 컬러 블록).
   한 묶음(한 장수 한 세계) 안에서 여러 색 · 단색 컷이 반반 되게 쪽을 먼저 정한다(colorize). MULTI · SINGLE — 그 쪽 묶음 열쇠 */
const MULTI = new Set((T.CASUAL.colors || []).filter(c => c.multi).map(c => c.key)), SINGLE = COLORS.filter(k => !MULTI.has(k));
function outfitEn(c) { const it = C2.item(T2, c.ofam, c.item), fm = C2.family(T2, c.ofam); return (c.outfit || '').trim() || (it && it.en) || (fm && fm.en) || ''; }
function colorize(cuts, old = [], others = [], rc = Math.random) {
  /* 쪽 먼저(2026-12-07 공통 명세 2판 — 도시에서 묶음 가중이 「이미 쓴 묶음 뒤로」 순서 탓에 세계별로 쏠렸다): 이 묶음(옛 컷 포함)에서 지금까지 여러 색 컷이 단색보다 적으면 여러 색,
     많으면 단색, 같으면 반반(rc). 그 쪽 안에서는 예전 규칙 그대로 — 이미 있는 컷 · 다른 세계 묶음 · 이번 묶음이 쓴 묶음은 뒤로(다 쓰면 다시 처음부터), 그 쪽이 비면 다른 쪽 */
  const used = new Set([...old, ...others].map(c => c.color).filter(Boolean)), mine = new Set();
  let m = old.filter(c => MULTI.has(c.color)).length, s = old.filter(c => c.color && !MULTI.has(c.color)).length;
  const from = keys => { let pool = keys.filter(k => !used.has(k) && !mine.has(k)); if (!pool.length) pool = keys.filter(k => !mine.has(k)); return pool; };
  for (const c of cuts) {
    if (P.colorFixed(outfitEn(c)) || requiredType(c) === 'cosplay') { delete c.color; delete c.shade; continue; }   /* 게임 코스프레 컷은 코스튬 제 색(2026-11-15) */
    const side = m < s ? [...MULTI] : m > s ? SINGLE : rc() < 0.5 ? [...MULTI] : SINGLE, other = side === SINGLE ? [...MULTI] : SINGLE;
    let pool = from(side);
    if (!pool.length) pool = from(other);
    if (!pool.length) pool = COLORS.slice();
    c.color = pool[Math.floor(rc() * pool.length)]; mine.add(c.color);
    if (MULTI.has(c.color)) m++; else s++;
  }
  return cuts;
}
/* ══ 구체 색(shade — 2026-11-16 사용자 「수영복 중에 색이 분홍색으로 지정되어 있는게 있어?」 → 「응 너무 많아」 → 「응 그렇게 진행해줘」) ══
   묶음(color)을 고른 뒤 그 묶음 안 shade 하나(T.CASUAL.colors[].shades — 지시문엔 그 색 하나의 글). 묶음 글의 「such as」 예시를 GPT 가 맨 앞 것만 골라 분홍 · 체리 레드 · 카멜로 쏠렸다.
   고르는 차례: ① 한 묶음(그 세계의 이미 있는 컷 + 이번 칸) 안에서 같은 shade 두 번 금지 ② 그 장수 그 세계의 머리색 갈래(hue)는 피한다(P.hairHue — 못 읽으면 안 피함) ③ 묶음 안 같은 hue 는 되도록 피한다
   (각 단계에서 남는 게 없으면 그 단계는 건너뛴다 — ② ③ 은 여러 색 shade(2026-12-07)면 든 색 갈래 hues 하나라도 걸리면 뒤로) ④ 이 공방에서 쓴 수(shadeUsage — 그린 기록 + 예약 + 이번 배치)가 가장 적은 것, 같으면 무작위. 장면 · 색 묶음과 따로 된 난수 */
const SHADE_KEYS = (T.CASUAL.colors || []).flatMap(g => (g.shades || []).map(x => x.key));
function shadeize(cuts, old = [], hue = '', used = {}, rs = Math.random) {
  const mine = new Set(old.map(c => c.shade).filter(Boolean)), hues = new Set();
  const huesOf = k => { for (const g of T.CASUAL.colors || []) { const x = (g.shades || []).find(y => y.key === k); if (x) return P.shadeHues(x); } return []; };   /* 여러 색 shade(2026-12-07)는 든 색 갈래 hues 전부 */
  mine.forEach(k => huesOf(k).forEach(h => hues.add(h)));
  const narrow = (list, f) => { const l = list.filter(f); return l.length ? l : list; };
  for (const c of cuts) {
    const all = P.shadesOf(c.color);
    if (!c.color || !all.length) { delete c.shade; continue; }
    let pool = narrow(all, x => !mine.has(x.key));
    pool = narrow(pool, x => !hue || !P.shadeHues(x).includes(hue));
    pool = narrow(pool, x => !P.shadeHues(x).some(h => hues.has(h)));
    const n = x => used[x.key] || 0, lo = Math.min(...pool.map(n)), best = pool.filter(x => n(x) === lo);
    const got = best[Math.floor(rs() * best.length)];
    c.shade = got.key; mine.add(got.key); P.shadeHues(got).forEach(h => hues.add(h));
  }
  return cuts;
}
/* 쓴 shade 수 — cosplayUsage 와 같은 곳(이 공방 그림 저장소 records): 그린 기록의 scene.shade + 아직 안 그린 계획 파일(card · world · style · cuts[].n)의 cuts[].shade.
   같은 컷에 그린 기록이 있으면 계획은 안 센다, 같은 컷의 계획 파일이 여럿이면 가장 늦게 고친 것 하나. dirs 는 records 폴더 하나 또는 여럿(기본 cosplayDirs). 돌려주는 것 { shade: 수 } */
function shadeUsage(dirs) {
  const out = {}, seen = new Set(), drawn = new Set(), drawnAny = new Set(), plans = new Map(), add = k => { if (k) out[k] = (out[k] || 0) + 1; };
  const walk = (d, depth) => {
    let names; try { names = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of names) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) { if (depth < 4) walk(f, depth + 1); continue; }
      if (!/\.json$/.test(e.name)) continue;
      const rk = recordKeyOf(f); if (rk) { drawn.add(rk); drawnAny.add(anyStyle(rk)); }
      let t; try { t = fs.readFileSync(f, 'utf8'); } catch (er) { continue; }
      if (t.indexOf('"shade"') < 0) continue;   /* 먼저 글로 거른다 */
      let r; try { r = JSON.parse(t); } catch (er) { continue; }
      if (rk || r.scene || r.generation) {   /* 그린 기록 */
        const k = rk || [r.card || '', r.world || '', r.slot || r.file || f].join('|');
        if (seen.has(k)) continue; seen.add(k);
        add((r.scene || {}).shade);
        continue;
      }
      if (!r.card || !Array.isArray(r.cuts)) continue;
      let mt = 0; try { mt = fs.statSync(f).mtimeMs; } catch (er) { /* 없음 */ }
      for (const c of r.cuts) {
        if (!c || !c.shade) continue;
        const k = cutKey(r.card, r.world, r.style, c.n), prev = plans.get(k);
        if (!prev || mt >= prev.mt) plans.set(k, { shade: c.shade, style: r.style || '', mt });
      }
    }
  };
  for (const d of [].concat(dirs == null ? cosplayDirs() : dirs).filter(x => x && fs.existsSync(x))) walk(d, 0);
  for (const [k, p] of plans) { if (drawn.has(k) || (!p.style && drawnAny.has(anyStyle(k)))) continue; add(p.shade); }
  return out;
}
/* 데니어(2026-11-08 「데니어 설정값 넣어서 랜덤하게 설정될 수 있게 해줘. 기존 노출설정값 과는 별개로」) — 데니어가 닿는 옷(P.denierFits)마다
   열에 여섯은 갈래 하나(40 · 60 · 80), 묶음 안에선 갈래를 돌려 가며. 노출 단계(skin_exposure)는 건드리지 않는다. 장면 · 색과 따로 된 난수 */
const DENIERS = (T.CASUAL.deniers || []).map(d => d.key), DENIER_RATE = 0.6;
function denierize(cuts, rd = Math.random) {
  const mine = [];
  for (const c of cuts) {
    if (!P.denierFits(outfitEn(c)) || requiredType(c) === 'cosplay' || rd() >= DENIER_RATE) { delete c.denier; continue; }
    let pool = DENIERS.filter(k => !mine.includes(k)); if (!pool.length) pool = DENIERS.slice();
    c.denier = pool[Math.floor(rd() * pool.length)]; mine.push(c.denier);
  }
  return cuts;
}
/* 바람에 날림은 실내가 아닌 곳만(2026-11-13 — 장소 특징 indoor). 젖은 옷은 실내면 지시문이 비 대신 물 튐 글(enIn)을 싣는다 */
const situAtPlace = (k, c) => C2.situOk(T2, c, by(T.CASUAL.situations, k));   /* 상황 표의 조건(장소 특징 · 묶음 · 자세 · 프레이밍 — 바람은 실내가 아닌 곳, 땀은 더운 곳, 역광 실루엣은 창 · 하늘, 트임은 걷거나 앉은 전신 컷) */
/* 빛 · 날씨 · 머리 매무새 · 빛의 방향 · 화면 안 자리 · 배경 깊이 · 전경 · 카메라 높이(2026-11-13) — 전엔 계획기가 이 칸들을 한 번도 안 채워 묶음의 빛이 한 가지였다.
   조건은 표 ambience(시간대는 하늘 · 창이 있는 곳, 등불은 실내, 밤 고정 장소는 밤 시간대만, 날씨는 하늘 · 창이 있는 곳 …)와 모듈 C2.ambience 가 쥔다.
   묶음 안에서 덜 쓴 값부터. 장면 고르기와 따로 된 난수라 옛 씨앗의 장면(장소 · 옷 · 자세)은 그대로다 */
const AMBIENT = ['time', 'weather', 'hair', 'light', 'spot', 'depth', 'view'];
/* 순간(2026-11-18 사용자 D) — 노출과 상관없는 작은 사건 하나(표 moments). 일반 컷 가운데 몇 장에(자유 설계 · 게임 코스프레 · 사건 컷은 빼고 — 한 컷에 작은 사건은 하나),
   전체 기록 + 묶음에서 덜 쓴 것. 장면(장소 · 프레이밍 · 시간대 · 날씨)이 다 정해진 뒤.
   상황 노출 컷도 받는다(2026-11-30 사용자 「상황 노출 컷에도 작은 사건 넣어줘」 — 조금 더 자주 SITU_MOMENT_RATE, 묶음 한도 MOMENT_MAX 는 같이) — 상황과 겹치거나 부딪히는 순간(표 not_situ)은 빼고. 상황 컷에 사건은 그대로 없다 */
const MOMENT_RATE = 0.4, MOMENT_MAX = 2, SITU_MOMENT_RATE = 0.5;
const momentNotSitu = k => !!(by(tree2.moments || [], k) || {}).not_situ;
function momentize(cuts, old = [], ra = Math.random, usage = null) {
  const U0 = usage ? usageOf(usage) : null, g = (U0 && U0.moment) || {}, here = {};
  [...old, ...cuts].forEach(c => { if (c.moment) here[c.moment] = (here[c.moment] || 0) + 1; });
  let n = cuts.filter(c => c.moment).length;
  for (const c of [...cuts].sort((a, b) => !!b.situ - !!a.situ)) {   /* 상황 노출 컷 먼저(2026-11-30) — 뒤 칸이면 앞 컷들이 한도를 먼저 채웠다 */
    if (n >= MOMENT_MAX || c.moment || c.event || c.ofree || c.sfree || c.cosplay || ra() >= (c.situ ? SITU_MOMENT_RATE : MOMENT_RATE)) continue;   /* 사건 컷(2026-11-29)엔 순간을 겹치지 않는다 */
    const list = C2.moments(T2, c).filter(k => !c.situ || !momentNotSitu(k)); if (!list.length) continue;
    const sc = k => 3 * (here[k] || 0) + (g[k] || 0), min = Math.min(...list.map(sc)), pool = list.filter(k => sc(k) - min < 1);
    c.moment = pool[Math.floor(ra() * pool.length)]; here[c.moment] = (here[c.moment] || 0) + 1; n++;
  }
  return cuts;
}
/* ══ 보조 축 늘 고르기(2026-12-19 일상컷 반복 줄이기 3단계 — 신수 · 원소 공방에서 옮김). 전엔 빛 · 깊이 · 화면 자리 · 시점 · 날씨 · 순간이 확률로만 붙어
   기록(기본 화풍 279 묶음 1,674 장면 컷)에 빛 61% · 깊이 45% · 화면 자리 24% · 시점 15% · 날씨 17% · 순간 16% 였다 — 사건 없는 「포즈 컷」 이 같아 보였다.
   판(vary)이 적힌 새 컷마다 축(표 aux.axes 차례)을 그 컷에서 되는 값(표 light · spot · depth · view 의 조건 — C2.aux, 날씨는 ambience 의 하늘 · 창 · 시간대 · 어색한 옷, 순간은 C2.moments) 가운데
   덜 쓴 것부터 늘 고른다: 이 묶음에서 쓴 수(넷 곱) → 그 장소에서 쓴 수 → 그 자세 꼴에서 쓴 수 → 공방 전체 비율. none 축(시점 · 날씨)은 「없음」 도 한 값으로 돈다.
   부딪히는 조합(표 aux.avoid)은 안 고른다. 사건 컷은 날씨 · 순간을 안 바꾸고(사건이 정했다 — eventAmbient), 순간은 코스프레 · 자유 설계 컷엔 없고 상황 노출 컷엔 상황과 겹치지 않는 것만(momentize 그대로).
   따로 된 난수라 장면(장소 · 옷 · 자세)은 그대로 */
const AUX = VAR.aux || {}, AUX_AXES = AUX.axes || {}, AUX_AVOID = AUX.avoid || [];
/* 부딪히는 조합 — 줄의 칸(why · note 말고)이 모두 그 컷 값과 맞으면 그 줄의 why. 칸 값은 목록(그 가운데 하나, '*' 는 비지 않은 아무 값). ax 를 주면 그 칸이 든 줄만 */
function auxClash(c, ax = '') {
  for (const r of AUX_AVOID) {
    const ks = Object.keys(r).filter(k => k !== 'why' && k !== 'note');
    if (ks.length && (!ax || ks.includes(ax)) && ks.every(k => { const l = [].concat(r[k]); return l.includes(c[k] || '') || (l.includes('*') && !!c[k]); })) return r.why || ks.map(k => k + '=' + c[k]).join(' · ');
  }
  return '';
}
/* 그대로 두는 축 — 사건이 정한 날씨 · 순간, 역광 실루엣 상황의 빛, 구도를 못박은 추천(유리 너머)의 시점. 부딪힘 검사도 이 축은 안 본다(상황 · 추천이 정한 값) */
const auxKept = (c, ax) => ((ax === 'weather' || ax === 'moment') && !!c.event) || (ax === 'light' && c.situ === 'sheer_light') || (ax === 'view' && !!(by(tree2.presets, c.preset) || {}).view);
const auxClashFree = c => { for (const ax of Object.keys(AUX_AXES)) { if (auxKept(c, ax) || !c[ax]) continue; const w = auxClash(c, ax); if (w) return w; } return ''; };   /* 계획기가 고른 축에서만 */
const AUX_NONE = '-';   /* 「없음」 을 고른 것(none 축) — 쓴 횟수 칸 이름 */
const AMB = tree2.ambience || {}, NIGHT_TIMES = AMB.night_times || [];
function auxCands(c, axis) {
  const hs = C2.placeHas(T2, c.place);
  if (axis === 'light') { const night = hs.includes('night') || NIGHT_TIMES.includes(c.time); return C2.aux(T2, c, 'light').filter(k => { const r = by(tree2.light, k); return !(night && r.day) && !(!night && c.time && r.night_only); }); }
  if (axis === 'spot' || axis === 'depth' || axis === 'view') return C2.aux(T2, c, axis);
  if (axis === 'weather') {   /* C2.ambience 의 날씨 조건 그대로 — 시간대가 정해진 곳(timed) 없음 · 하늘이나 창 · 그 시간대의 날씨 · 어색한 옷 없음 */
    const wn = AMB.weather_needs_any || [], wt = AMB.weather_times || {}, dark = hs.includes('night');
    if (hs.includes('timed') || (wn.length && !wn.some(x => hs.includes(x)))) return [];
    return (tree2.weather || []).map(r => r.key).filter(k => (c.time ? (wt[k] || []).includes(c.time) : !dark || (wt[k] || []).includes('night')) && !C2.weatherAwkward(T2, k, c.ofam, c.item).length);
  }
  if (axis === 'moment') return C2.moments(T2, c).filter(k => !c.situ || !momentNotSitu(k));
  return [];
}
function auxize(cuts, old = [], ra = Math.random, usage = null) {
  const U0 = usage ? usageMemo(usage) : null, here = {}, A = U0 ? (U0.aux || {}) : {};
  const global = {}; for (const ax of Object.keys(AUX_AXES)) { const m = (U0 && U0[ax]) || {}, top = Math.max(1, ...Object.values(m)); global[ax] = k => (m[k] || 0) / top; }
  const note = c => { for (const ax of Object.keys(AUX_AXES)) { const v = c[ax] || (c.vary && AUX_AXES[ax].none ? AUX_NONE : ''); if (v) { here[ax] = here[ax] || {}; here[ax][v] = (here[ax][v] || 0) + 1; } } };
  old.filter(c => !c.ofree).forEach(note);
  /* 순간은 묶음 MOMENT_MAX 장까지(momentize 와 같이). 판 없는 컷 · 사건 컷이 쥔 것도 센다 */
  let moments = [...old, ...cuts.filter(c => !c.vary || c.ofree || auxKept(c, 'moment'))].filter(c => c.moment).length;
  for (const c of cuts) {
    if (!c.vary || c.ofree) continue;
    const pv = by(tree2.presets, c.preset), shape = shapeOfCut(c), keep = ax => auxKept(c, ax);
    for (const ax of Object.keys(AUX_AXES)) if (!keep(ax)) delete c[ax];   /* 앞(ambient · momentize)이 확률로 고른 값은 비우고 다시 — 남은 값이 새 값과 부딪히지 않게 */
    for (const [ax, rule] of Object.entries(AUX_AXES)) {
      if (keep(ax)) continue;
      if (ax === 'moment' && (c.cosplay || moments >= MOMENT_MAX)) continue;
      if (ax === 'depth' && pv && pv.view_depth === false) continue;
      const vals = auxCands(c, ax).concat(rule.none ? [''] : []).filter(v => !auxClash({ ...c, [ax]: v }, ax));
      if (!vals.length) { delete c[ax]; continue; }
      const key = v => v || AUX_NONE, h = here[ax] || {};
      const sc = v => 4 * (h[key(v)] || 0) + (A[ax + '@' + c.place + '=' + key(v)] || 0) + (shape ? (A[ax + '#' + shape + '=' + key(v)] || 0) : 0) + global[ax](key(v));
      const lo = Math.min(...vals.map(sc)), pool = vals.filter(v => sc(v) - lo < 0.5), v = pool[Math.floor(ra() * pool.length)];
      if (v) c[ax] = v; else delete c[ax];
      if (ax === 'moment' && v) moments++;
    }
    note(c);
  }
  return cuts;
}
/* ══ 방향형 컷(staging 'free', 2026-12-19 일상컷 반복 줄이기 4단계 — 신수 · 원소 공방에서 옮김. 사용자 「캐릭터 외형과 화풍은 엄격하게 고정하고, 장면 연출은 생성 모델에 좀 더 자유를 주는 방향」 →
   신수에서 같은 장면을 두 판으로 그려 본 뒤 「응 4단계도 진행해줘」 · 「4단계에 시키지 않은 소품 방지는 빼줘봐」).
   그려 본 결과 — 손 · 다리 · 기대는 곳을 맡기면 동작이 순간처럼 자연스럽고 손 오류가 없었지만, 방향을 안 정하면 다섯 장 중 넷이 앞 3/4 · 카메라 쪽으로 모였다.
   그래서 「묶음 안의 다양성은 계획기가, 한 장 안의 자연스러움은 모델이」: 방향형 컷은 지시문에서 두 손 · 다리 · 받침 세부 줄을 빼고 STAGING 한 줄(조립기 lib/prompt-sam.js),
   계획기는 그 컷의 몸 방향 · 머리 · 카메라 높이 · 시선을 자세 추천 값에 묶지 않고 다시 뽑는다(자세 · 받침 · 구도 · 손 · 소품은 추천 그대로 — 손 줄은 안 싣지만 순간 글 · 소품 줄의 뜻이 된다).
   표 data/casual-variety.json staging — 고정형으로 남는 갈래(fixed_acts 운동 · fixed_view 유리 너머 · fixed_situ 트임 · 역광)와 다시 뽑기 규칙(cap_keys · not_bodies · front_situ · keep_rear · most · weights).
   코드가 정하는 고정형: 사건 · 90번(직업컷 — 묶음 밖) · 자유 설계 · 두 손 소품 동작 · 무기 · 갑옷 손질(once_groups gear_care — 손질하는 손이 뜻). 판 2(vary) 이상이 적힌 새 컷만 — 옛 계획 · 옛 기록엔 staging 이 없어 지시문이 글자까지 그대로다 */
const STG = VARY >= 2 ? (VAR.staging || null) : null, STAGING = 'free';
const stgCaps = () => CAPS.filter(([k]) => ((STG && STG.cap_keys) || []).includes(k));
const gearCareCut = c => (((ONCE.gear_care || {}).uses) || []).includes(c.use);
function stageable(c) {
  if (!STG || !c || !(Number(c.vary) >= 2) || c.ofree || c.own || c.event || (c.placeText || '').trim()) return false;
  const p = by(tree2.presets, c.preset); if (!p) return false;
  if ((STG.fixed_acts || []).includes(p.act) || c.sport || (STG.fixed_view && p.view)) return false;   /* 운동 · 놀이(몸 방향 · 쥐는 법이 동작) · 구도를 못박는 추천(유리 너머) */
  if (c.situ && (STG.fixed_situ || []).includes(c.situ)) return false;   /* 자세가 상황의 일부(트임 — 걷거나 앉은 다리 · 역광 실루엣 — 빛을 등진 몸) */
  const u = C2.use(T2, c.use); if (u && u.hands === 'both') return false;   /* 두 손 소품 동작 — 쥐는 법이 뜻 */
  if (STG.fixed_rear && BODY_FAR.has(c.body)) return false;   /* 뒤쪽 몸(뒤 3/4 · 뒷모습)은 고정형 — 손 · 다리를 맡기면 모델이 몸을 앞으로 돌린다(2026-12-19 그려 보고) */
  if (gearCareCut(c)) return false;   /* 무기 · 갑옷 손질 — 손질하는 손이 뜻(일상컷 「무기 없음」 의 예외 컷) */
  return true;
}
const BODY_FAR = new Set((tree2.body || []).filter(b => b.far).map(b => b.key)), LOOK_BACK = new Set((tree2.head || []).filter(h => h.look_back).map(h => h.key));
const TO_CAM = /\b(?:toward|towards|at|to) the (?:camera|lens)\b/i;
/* 한 컷이 받을 수 있는 몸 · 머리 · 카메라 · 시선 — 엔진 검사(why — 자세 · 구도 · 받침 · 소품 동작 · 장소)가 받고, 손 · 다리 값이 그대로 남는 것만 */
function stageCombos(c, g = null) {
  const p = by(tree2.presets, c.preset) || {}, si = c.situ ? by(T.CASUAL.situations, c.situ) : null, u = C2.use(T2, c.use);
  const notB = (STG.not_bodies || {})[c.frame] || [], out = [];
  const keepDir = STG.keep_rear !== false && (BODY_FAR.has(p.body) || LOOK_BACK.has(p.head));   /* 뒷모습 · 돌아보기 추천은 그 방향이 뜻 — 몸 · 머리는 추천 그대로, 카메라 · 시선만 다시 */
  for (const b of (tree2.body || []).map(x => x.key)) {
    if (keepDir && b !== p.body) continue;
    if (STG.fixed_rear && BODY_FAR.has(b)) continue;   /* 방향형 컷은 뒤쪽 몸을 다시 뽑지 않는다 */
    if (notB.includes(b) || C2.why(T2, c, 'body', b, g)) continue;
    if (BODY_FAR.has(b) && si && si.front && STG.front_situ !== false) continue;   /* 앞에서만 보이는 상황(풀어 헤친 윗옷 · 묶은 밑단 …)은 뒤쪽 몸 없이 */
    if (b === 'side' && u && TO_CAM.test(String(u.en || ''))) continue;   /* 옆모습에 카메라로 내미는 동작 없음(엔진 useFits 와 같은 말) */
    for (const h of (tree2.head || []).map(x => x.key)) {
      if (keepDir && h !== p.head) continue;
      const s1 = { ...c, body: b, head: h };
      if (C2.why(T2, s1, 'head', h, g)) continue;
      if (['right', 'left'].some(sd => s1[sd] && C2.why(T2, s1, sd, s1[sd], g)) || (s1.legs && C2.why(T2, s1, 'legs', s1.legs, g))) continue;
      for (const k of (tree2.camera || []).map(x => x.key)) {
        if (C2.why(T2, s1, 'camera', k, g)) continue;
        const gz = STG.keep_pose_gaze && p.pose ? [c.gaze || ''] : (tree2.gaze || []).map(x => x.key);   /* 카메라용 몸짓(쉿 · 브이 …)은 시선 그대로 */
        for (const z of gz) { const s2 = { ...s1, camera: k, gaze: z }; if (z && C2.why(T2, s2, 'gaze', z, g)) continue; out.push({ body: b, head: h, camera: k, gaze: z }); }
      }
    }
  }
  return out;
}
/* 묶음 안에서 고르게 — 판이 적힌 방향형 컷마다(따로 된 난수 ra): 이미 정해진 컷(옛 컷 · 고정형 컷 · 앞서 다시 뽑은 컷)의 몸 · 머리 · 카메라 · 시선 수를 보고
   ① 걸러 내기 — 묶음 규칙(몸 방향 두 장까지 · 어깨 너머 한 장 · 같은 자세 꼴 · 표 most) · 쏠림 상한(cap_keys — 눈높이 카메라 · 카메라 보기 · 머리 = 몸 방향이 상한에 찬 값은 뺀다, 다 빠지면 상한만 푼다)
   ② 무게 — 묶음 안에서 덜 쓴 값(값마다 1/(1+수)²) × 공방 전체에서 덜 쓴 자세 짝(usage pose · combo) × 완전 뒷모습 BACK_WEIGHT × 표 weights 를 곱해 한 번에 뽑고, 엔진 repair 가 그대로 두는지 본다
   (신수에서 상한을 「막기」 로 두었더니 시도 상한까지 헛돌아 느려졌다 — 후보를 먼저 거르고 한 번에 뽑는다).
   표정 — 얼굴이 가려지면 비우고 새로 보이면 고른다. 좌우(turn)는 다시 나눈다 */
const BODY_MOST = 2;   /* 묶음 규칙(check — 몸 방향 한 가지는 두 장까지)과 같은 수 */
function stagize(cuts, old = [], ra = Math.random, usage = null, g = null) {
  if (!STG) return cuts;
  const U = usageMemo(usage || {}), stage = cuts.filter(stageable);
  if (!stage.length) return cuts;
  const pending = new Set(stage), scAll = [...old, ...cuts].filter(c => !c.ofree);
  for (const c of stage) {
    pending.delete(c);
    const fixed = scAll.filter(o => o !== c && !pending.has(o)), others = scAll.filter(o => o !== c);
    const cnt = (k, v) => fixed.filter(o => (o[k] || '') === v).length;
    const shapes = new Set(others.map(shapeOfCut).filter(Boolean)), lookBack = fixed.some(o => LOOK_BACK.has(o.head)), most = STG.most || {};
    let cands = stageCombos(c, g).filter(x => cnt('body', x.body) < BODY_MOST && !(lookBack && LOOK_BACK.has(x.head)) && !shapes.has(shapeKey({ ...c, ...x }))
      && !['body', 'camera', 'head', 'gaze'].some(k => most[k] && most[k][x[k]] != null && cnt(k, x[k]) >= most[k][x[k]]));   /* 표 most — 묶음에 그 값 몇 장까지(완전 뒷모습 하나) */
    const capped = stgCaps().filter(([k, n]) => fixed.filter(BIAS[k]).length >= n).map(([k]) => BIAS[k]);
    const under = cands.filter(x => !capped.some(f => f({ ...c, ...x })));
    if (under.length) cands = under;
    const orig = { body: c.body, head: c.head, camera: c.camera, gaze: c.gaze || '' };
    const w = x => 1 / Math.pow(1 + cnt('body', x.body), 2) / Math.pow(1 + cnt('head', x.head), 2) / Math.pow(1 + cnt('camera', x.camera), 2) / Math.pow(1 + cnt('gaze', x.gaze), 2)
      * wOf((U.pose || {})[poseKey({ ...c, ...x })] || 0) * Math.sqrt(wOf((U.combo || {})[comboKey({ ...c, ...x })] || 0)) * (x.body === 'back' ? BACK_WEIGHT : 1)
      * ['body', 'head', 'camera', 'gaze'].reduce((a, k) => a * (((STG.weights || {})[k] || {})[x[k]] ?? 1), 1);   /* 표 weights — 드물게 둘 값(바닥 · 벌레 눈 · 정수리 카메라 · 등) */
    let got = null;
    for (let tries = 0; tries < 12 && cands.length && !got; tries++) {
      const x = pickWeighted(cands, w, ra), next = { ...c, ...x }, fx = C2.repair(T2, { ...next }, g);
      if (fx && C2.ORDER.every(k => (fx[k] || '') === (next[k] || ''))) got = x; else cands = cands.filter(y => y !== x);
    }
    Object.assign(c, got || orig);
    if (!c.gaze) delete c.gaze;
    c.staging = STAGING;
    const bd = by(tree2.body, c.body), hd = by(tree2.head, c.head);
    if (bd && bd.face_hidden && !(hd && hd.look_back)) c.expr = '';
    else if (!c.expr) c.expr = pick(ra, exprPool(c));
    delete c.turn;
  }
  if (C2.spreadTurns) C2.spreadTurns(T2, stage, ra, [...old, ...cuts.filter(c => !c.ofree && !stage.includes(c))]);
  /* 시선이 화면 왼쪽 · 오른쪽이면 고개 좌우도 그쪽(코는 왼쪽, 눈은 오른쪽으로 엇갈리지 않게 — 다시 뽑은 시선이 추천 글과 달라져 생겼다) */
  for (const c of stage) { const side = c.gaze === 'screen_left' ? 'left' : c.gaze === 'screen_right' ? 'right' : ''; if (side && c.turn && c.turn !== side && C2.turns(T2, c).includes(side)) c.turn = side; }
  return cuts;
}
/* ══ 장소 세부 조각(2026-12-19 일상컷 반복 줄이기 5단계 — 신수 · 원소 공방에서 옮김, 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」).
   같은 장소가 뽑히면 Place 줄이 늘 같은 한 문장이라 그 장소의 물건이 매번 한 화면에 다 나왔다(재기: 같은 장소 컷끼리 Place 줄 1.00 가지). 조각이 있는 장소(표 data/casual-variety.json
   place_parts.places — from 이 지금 장소 글(세계 글이 있으면 그 세계 글)과 같을 때만)는 필수(core) + 공간 구조 하나(layouts) + 선택 요소 둘이나 셋(details)으로 Place 줄을 짓는다. 판 PARTS_FROM 이상이 적힌 새 장면 컷만,
   따로 된 난수(옛 씨앗의 장면 — 장소 · 옷 · 자세 · 보조 축 — 은 그대로). 자유 설계 · 90번(placeText) · 「그 세계의 자리」 장소엔 없다.
   - 꼭 싣는 것: 그 컷의 자세 · 받침 · 손 · 다리 · 소품 동작 · 추천 · 순간 · 깊이 · 시점 · 빛이 기대는 장소 특징(needs — 난간 · 탁자 · 창 · 문간 …)이 core 에 없고 core 가 품지도(implied) 않으면
     그 특징 낱말(표 feature_words)이 든 공간 구조 · 선택 요소를, 사건 · 순간 · 소품 동작 · 상황 · 자세 · 손 · 시선 글에 이름이 나오는 선택 요소도(공간 구조가 이미 그 이름을 대면 빼고).
   - 나머지는 덜 쓴 것부터 — 이 묶음(같은 장소 · 그려 놓으면 같은 곳 similar_places 은 같은 이름 낱말도 피함) × 4 + 공방 기록(usage parts — 장소|조각 글). 공간 구조와 같은 이름의 선택 요소는 안 고른다(메아리).
   - 글 길이 — 조립한 줄이 지금 문장 낱말 수의 len 몫 안(위는 slack 낱말까지 늘 된다)에 들게 선택 요소 수 · 공간 구조를 맞춘다. 고른 조각은 장면 칸 placeParts { core, layout, details } 에 글 그대로 */
const PARTS = VARY >= 3 ? (VAR.place_parts || null) : null, PARTS_FROM = Number((PARTS || {}).from) || Infinity;
const PART_STOP = new Set(((PARTS || {}).stop_words) || []);
const partStem = w => { w = w.toLowerCase(); return w.length > 4 ? w.replace(/(?:es|s)$/, '') : w; };
const partWords = text => [...new Set((String(text || '').toLowerCase().match(/[a-z][a-z-]{3,}/g) || []).filter(w => !PART_STOP.has(w)).map(partStem))];
const FEAT_RE = Object.fromEntries(Object.entries(((PARTS || {}).feature_words) || {}).map(([k, re]) => [k, new RegExp('\\b(?:' + re + ')\\b', 'i')]));
const wordCount = s => (String(s || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
/* 그 장소 · 세계의 조각 — 장소 글이 조각을 나눈 그 글(from)일 때만 */
function partsOf(place, world) {
  const p = C2.place(T2, place), ws = p && !p.world_place && PARTS ? (PARTS.places || {})[place] : null, x = ws && (ws[world] || ws['*']);
  return x && (x.core || '').trim() && (x.details || []).length && x.from === P.placeEn(p, world) ? x : null;
}
/* 그 컷이 기대는 장소 특징 — { all: 모두 있어야 하는 것, any: [하나면 되는 것 …] } */
function partNeeds(c) {
  const all = [], any = [];
  const take = r => { if (!r) return; (r.needs || []).forEach(x => all.push(x)); if ((r.needs_any || []).length) any.push(r.needs_any); };
  take(by(tree2.postures, c.posture)); take(by(tree2.supports, c.support)); take(by(tree2.legs, c.legs)); take(by(tree2.presets, c.preset));
  for (const sd of ['right', 'left']) if (c[sd] && c[sd] !== 'prop') take(by(tree2.hands, c[sd]));
  take(C2.use(T2, c.use)); take(by(tree2.moments, c.moment)); take(by(tree2.depth, c.depth)); take(by(tree2.view, c.view)); take(by(tree2.light, c.light));
  take(evRow(c.event));   /* 사건이 기대는 장소 특징(연못을 들여다보는 사건 — 물)도 — 원소 공방엔 없던 것(2026-12-19 재기에서 「연못 사건에 물 조각이 빠진」 컷이 나왔다) */
  return { all: [...new Set(all)].filter(k => FEAT_RE[k]), any: any.map(a => a.filter(k => FEAT_RE[k])).filter(a => a.length) };
}
/* 그 컷의 글(사건 · 순간 · 소품 동작 · 상황 · 자세 · 받침 · 손 · 다리 · 시선) — 여기 이름이 나오는 선택 요소는 싣는다 */
function partBag(c) {
  const ev = evRow(c.event), u = C2.use(T2, c.use), pr = u && C2.prop(T2, u.prop), si = c.situ ? by(T.CASUAL.situations, c.situ) : null;
  const x = [ev && ev.en, ev && ev.world, (by(tree2.moments, c.moment) || {}).en, u && u.en, pr && pr.en, si && si.en, (by(tree2.postures, c.posture) || {}).en, (by(tree2.supports, c.support) || {}).en,
    (by(tree2.legs, c.legs) || {}).en, (by(tree2.gaze, c.gaze) || {}).en, ...['right', 'left'].map(sd => (by(tree2.hands, c[sd]) || {}).en)];
  return new Set(partWords(x.filter(Boolean).join(' ')));
}
function partize(cuts, old = [], ra = Math.random, usage = null, card = { world: '' }) {
  if (!PARTS) return cuts;
  const world = card.world || '', U = (usage ? usageMemo(usage) : {}).parts || {}, band = PARTS.len || [0.75, 1.25], nd = PARTS.details || [2, 3], slack = Number(PARTS.slack) || 0;
  const done = [...old, ...cuts].filter(c => c.placeParts && !c.ofree);
  for (const c of cuts) {
    if (!(Number(c.vary) >= PARTS_FROM) || c.ofree || (c.placeText || '').trim()) continue;
    delete c.placeParts;
    const pp = partsOf(c.place, world);
    if (!pp) continue;
    const layouts = [...(pp.layouts || [])], details = [...pp.details], implied = pp.implied || [];
    /* 이 묶음에서 같은 곳 · 그려 놓으면 같은 곳이 쓴 조각(글 · 이름 낱말) */
    const near = done.filter(o => o !== c && (o.place === c.place || looksSame(c.place, o.place, world)));
    const nearText = new Set(near.flatMap(o => [o.placeParts.layout, ...(o.placeParts.details || [])])), nearWords = new Set(near.flatMap(o => (o.placeParts.details || []).flatMap(partWords)));
    const score = t => 4 * (nearText.has(t) ? 1 : 0) + 2 * (partWords(t).some(w => nearWords.has(w)) ? 1 : 0) + (U[c.place + '|' + t] || 0);
    const lowest = list => { if (!list.length) return null; const lo = Math.min(...list.map(score)), pool = list.filter(t => score(t) - lo < 0.5); return pool[Math.floor(ra() * pool.length)]; };
    /* 꼭 싣는 것 — 특징 낱말 · 컷 글 낱말 */
    const need = partNeeds(c), bag = partBag(c), has = (t, k) => !!t && FEAT_RE[k].test(t);
    const coreHas = k => has(pp.core, k) || implied.includes(k);
    const wantFeat = [...need.all.filter(k => !coreHas(k)).map(k => [k]), ...need.any.filter(a => !a.some(coreHas))];
    let layout = '';
    if (layouts.length) {
      const fit = layouts.filter(t => wantFeat.some(a => a.some(k => has(t, k))) || partWords(t).some(w => bag.has(w)));
      layout = lowest(fit.length ? fit : layouts);
    }
    const layWords = () => new Set(partWords(layout)), echo = t => { const lw = layWords(); return partWords(t).some(w => lw.has(w)); };   /* 공간 구조와 같은 이름(「by the window — … a tall window」)은 싣지 않는다 */
    const covered = a => a.some(k => coreHas(k) || has(layout, k));
    const forced = [];
    for (const a of wantFeat) { if (covered(a) || forced.some(t => a.some(k => has(t, k)))) continue; const d = lowest(details.filter(t => a.some(k => has(t, k)) && !forced.includes(t) && !echo(t))); if (d) forced.push(d); }
    for (const t of details) if (!forced.includes(t) && !echo(t) && partWords(t).some(w => bag.has(w))) forced.push(t);
    /* 선택 요소 수 — nd 가운데 하나(따로 된 난수), 지금 문장 낱말 수의 band 몫(위는 slack 낱말까지) 안으로 */
    const orig = wordCount(P.placeEn(C2.place(T2, c.place), world)), hi = Math.max(orig * band[1], orig + slack), lo = orig * band[0];
    const lenOf = ds => wordCount(P.partsText({ core: pp.core, layout, details: ds }));
    const want = nd[Math.floor(ra() * nd.length)];
    const chosen = forced.slice();
    while (chosen.length < want) { const d = lowest(details.filter(t => !chosen.includes(t) && !echo(t))); if (!d) break; chosen.push(d); }
    /* 길면 — 선택 요소를 nd 의 가장 작은 수까지 → 공간 구조를 빼거나(반은) 선택 요소를 하나 더 빼기 → 선택 요소 하나까지 → 공간 구조 빼기. 짧으면 더한다 */
    const layNeeded = () => !!layout && (wantFeat.some(a => !a.some(coreHas) && a.some(k => has(layout, k))) || partWords(layout).some(w => bag.has(w)));   /* 특징을 덮거나 컷 글이 이름을 댄 공간 구조는 남긴다 */
    const drop = floor => { while (chosen.length > Math.max(floor, forced.length) && lenOf(chosen) > hi) { const free = chosen.filter(t => !forced.includes(t)), worst = free.reduce((a, t) => score(t) >= score(a) ? t : a); chosen.splice(chosen.lastIndexOf(worst), 1); } };   /* 가장 많이 쓴 것부터(같으면 나중에 더한 것) */
    drop(Math.min(...nd));
    if (layout && lenOf(chosen) > hi && !layNeeded() && !(chosen.length > Math.max(1, forced.length) && ra() < 0.5)) layout = '';
    drop(1);
    if (layout && lenOf(chosen) > hi && !layNeeded()) layout = '';
    for (let i = 0; i < chosen.length && lenOf(chosen) > hi; i++) {   /* 그래도 길면(꼭 싣는 공간 구조) — 골라 넣은 선택 요소를 더 짧은 것으로 */
      if (forced.includes(chosen[i])) continue;
      const alt = details.filter(t => !chosen.includes(t) && !echo(t) && wordCount(t) < wordCount(chosen[i])).sort((x, y) => wordCount(x) - wordCount(y) || score(x) - score(y))[0];
      if (alt) chosen[i] = alt;
    }
    while (lenOf(chosen) < lo) { const d = lowest(details.filter(t => !chosen.includes(t) && !echo(t))); if (!d) break; chosen.push(d); }
    c.placeParts = { core: pp.core, ...(layout ? { layout } : {}), details: details.filter(t => chosen.includes(t)) };   /* 표 차례로 */
    done.push(c);
  }
  return cuts;
}
/* 장소 조각 글의 메아리 — 공간 구조 · 선택 요소 · core 가 같은 이름 낱말을 두 번 대면(「by the window — … a tall window」) 그 낱말 */
function partsEcho(pp) {
  if (!pp) return '';
  const seen = new Map();
  for (const t of [pp.core, pp.layout, ...(pp.details || [])].filter(Boolean)) for (const w of partWords(t)) { if (seen.has(w) && seen.get(w) !== t) return w; seen.set(w, t); }
  return '';
}
/* ══ 사건(2026-11-29 — 포켓몬공방 lib/casual-plan.js 4e 에서 옮겼다, 사용자 「다른 공방에도 적용해줘」. 그쪽 사용자 「일상컷 구분을 엄청 많이 해놨는데도 겹치는 느낌이 많은 원인이 무엇일까 …
   특별한 상황에 대한 설정이 없는것 같아」 → 「5가지 다 넣어도 좋을 거 같은 아이디어네」) ══ 장소 · 옷 · 자세는 잘게 나뉘었는데 「무슨 일이 일어나고 있나」 가 비어 있었다.
   세계 묶음 일곱 장(그림자인 자유 설계 칸 둘을 빼면 계획 장면 다섯)에 — 계획 장면 EVENT_MIN ~ EVENT_N 장(씨앗으로)에 사건 하나(표 events · 틀 사건 event_templates × 소품 — 공용 모듈 eventCands),
   자유 설계 칸(ofree)엔 사건 종류 하나(evkind — 맡은 쪽이 그 장수에게서 나오는 사건을 짓는다), 묶음의 사건 컷은 EVENT_TOTAL 장까지(일곱 장의 반쯤).
   한 묶음 안에서 종류가 안 겹치고, 그림 저장소 기록(다른 장수)이 덜 쓴 사건 · 종류부터, 같은 장수의 다른 세계 · 같은 배치가 쓴 사건은 다른 후보가 있으면 안 고른다.
   필수 갈래 컷 먼저(REQ_EVENT_MAX 장까지 — 그 옷 갈래 사건 ofams 가 조금 먼저), 그 장수의 역할 · 세력 · 장수 · 성정 사건(types — 인물 사건)은 TYPE_EVENT_MAX 장까지 · 먼저(장수 일화 > 성정 · 재주 > 역할 · 세력 조금씩 — 같은 장수의 다른 세계 · 묶음과 돌려 쓴다).
   무대 의상 · 상황 노출 · 그 장수의 물건 · 무기 손질 · 아이들 장소 · 동물 돌봄 장소 컷은 뺀다(게임 코스프레 컷은 2026-11-30 부터 받는다 — 필수 갈래처럼, 옷을 덮거나 바꾸는 사건은 빼고).
   넓은 사건(줄의 frames 가 넓은 셋뿐)은 넓은 컷(EVENT_FRAMES)에서만 — 좁은 컷은 먼저 그 프레이밍을 받는 가까운 사건(2026-11-30 거리 섞기 — 묶음에 한 장), 아니면 이미 넓은 컷부터, 아니면 프레이밍을 넓힌다(공용 모듈 set → repair, 묶음 규칙 check 가 새로 걸리는 것이 없을 때만 — 프레이밍 · 몸 방향 한도 그대로).
   「세계 안」 시대 컷은 그 세계에 맞는 사건만(표 worlds · event_modern — 삼국시대 · 판타지에 휴대폰 · 기계 · 풍선 같은 오늘의 물건 없이). 표정은 사건의 exprs 에서(어색한 표정 빼고 · 묶음이 안 쓴 것, 없으면 빈 칸).
   사건 컷의 몸 칸(자세 · 손 · 시선)은 그대로 남지만 지시문엔 안 실린다 — 몸은 사건이 정한다. 날씨 · 시간대(ambient)가 사건과 안 맞으면 그 뒤에 비운다(eventAmbient) */
/* 인물 사건은 묶음에 한 장(2026-11-30 — 전엔 두 장까지), 새 판 여덟 장 묶음엔 꼭 한 장(TYPE_EVENT_MIN — 같은 날 「인물 사건은 필수로 나오게」). 사건 수(EVENT_MIN ~ EVENT_N · EVENT_TOTAL)는 그대로 — 인물 사건 한 장이 그 안에 든다 */
const EVENT_MIN = 2, EVENT_N = 3, EVENT_TOTAL = 4, REQ_EVENT_MAX = 2, TYPE_EVENT_MAX = 1, TYPE_EVENT_MIN = 1,
      EVENT_FRAMES = C2.EVENT_FRAMES || ['environmental', 'full_body', 'three_quarter'],
      /* 사건 컷 거리 섞기(2026-11-30 사용자 「액션이라고 해서 몸 전체가 나오는 구도만 쓰는것도 좀 심심할거 같기한게」 → 「1~3번 추천대로 해줘」) — 사건 줄마다 frames(가까이 읽히는 사건은 가슴 위 · 허리 위도,
         얼굴만으로 읽히면 얼굴 클로즈업도). 좁은 컷은 넓히지 않고 그 프레이밍을 받는 사건을 받는다 — 묶음에 가까운 사건 CLOSE_EVENT_MAX 장까지, 인물 사건 다음에 먼저 하나(사건 컷이 둘 이상이면 가까운 것 · 넓은 것이 섞인다) */
      CLOSE_EVENT_FRAMES = ['face_close', 'chest_up', 'waist_up'], CLOSE_EVENT_MAX = 1;
/* 필수 갈래처럼 세는 컷 — 필수 둘(노출 · 세계 안) + 게임 코스프레(2026-11-30 「코스프레컷도 다른 필수컷처럼」 — 셋이 REQ_EVENT_MAX 두 장을 같이 쓴다, 먼저 받는 차례도 같다) */
const reqLike = c => CT.isRequired(tree, c) || requiredType(c) === 'cosplay';
const isCosplayCut = c => !!c && (requiredType(c) === 'cosplay' || !!c.cosplay);
/* 세계컷 색(2026-12-14 원소 · 도시 · 신수에서 옮김 — 사용자 「응 순서대로 진행해줘」). 한 세계 묶음의 장면 컷 가운데 셋은 옷 색 묶음 대신 고른 세계컷 옷의 색 조합(wcol)을 입는다 —
   네온 라임 같은 세계와 먼 색이 늘 묶음 색에서만 나오던 것을 덜려고. 코스프레 · 자유 설계 · 옷 자유 칸과 색 고정 옷(colorFixed)은 빼고, 갈래(정해 둔 갈래 · 운동 · 먼 컷 · 가까운 컷)를 돌려 가며.
   세계컷 색 컷은 옷 색 묶음 · shade · 무늬를 지운다(Outfit 줄에 색 두 벌이 안 붙게). 장면 · 색과 따로 된 난수라 옛 씨앗의 장면 · 색 고르기는 그대로다. 디테일(wdet)은 옮기지 않았다 */
const WCOL_N = 3;
const worldOk = c => !!c && !c.sfree && !c.ofree && !isCosplayCut(c);
const wcolOk = c => worldOk(c) && !P.colorFixed(outfitEn(c));
const worldKind = c => requiredType(c) || (c.sport ? 'sport' : FAR.includes(c.frame) ? 'far' : 'near');
function worldPick(pool, n, rw) {
  const xs = pool.slice(); for (let i = xs.length - 1; i > 0; i--) { const j = Math.floor(rw() * (i + 1)); [xs[i], xs[j]] = [xs[j], xs[i]]; }
  const groups = []; for (const c of xs) { const g = groups.find(x => x.k === worldKind(c)); if (g) g.cuts.push(c); else groups.push({ k: worldKind(c), cuts: [c] }); }
  const out = []; while (out.length < n && groups.some(g => g.cuts.length)) for (const g of groups) if (g.cuts.length && out.length < n) out.push(g.cuts.shift());
  return out;
}
function worldColor(c) { c.wcol = true; delete c.color; delete c.shade; if (c.ostyle && (c.ostyle.pattern || c.ostyle.placement)) { delete c.ostyle.pattern; delete c.ostyle.placement; if (!Object.keys(c.ostyle).length) delete c.ostyle; } return c; }   /* 배색 위치(2026-12-14)도 옷 색 줄 몫 */
function worldize(cuts, old = [], rw = Math.random) {
  for (const c of cuts) delete c.wcol;
  worldPick(cuts.filter(wcolOk), Math.max(0, WCOL_N - old.filter(c => !c.ofree && c.wcol).length), rw).forEach(worldColor);
  return cuts;
}
const isCloseEvent = c => !!(c && c.event && CLOSE_EVENT_FRAMES.includes(c.frame));
/* 게임 코스프레 컷의 사건(2026-11-30) — 옷을 덮거나 바꾸거나 벗기거나 망치는 사건 · 무기 · 모자 · 갑옷(표 not_cosplay)과, 다른 게임 물건으로 읽힐 소품의 틀 사건(표 cosplay_event_prop_skip)은 뺀다 */
const COS_EV_SKIP = tree2.cosplay_event_prop_skip ? new RegExp(tree2.cosplay_event_prop_skip, 'i') : null;
function evCosplayOk(r, c) {
  if (!r || !isCosplayCut(c)) return true;
  if (r.not_cosplay) return false;
  const pr = r.prop && COS_EV_SKIP ? C2.prop(T2, r.prop) : null;
  return !(pr && COS_EV_SKIP.test(pr.en || ''));
}
const EV_KINDS = (tree2.event_kinds || []).map(k => k.key);
const EXPR_EVENT_SKIP = ['bored', 'sleepy', 'exhausted', 'mildly_annoyed', 'unimpressed', 'cold_smile', 'provocative', 'lip_bite', 'heavy_lidded', 'laughing'];   /* laughing (2026-11-30 사용자 「소리내어 웃는 · 눈 감김 이 표정 다시 들어갔네? 표정 기괴해서 뺐던거 같은데」 — 눈을 질끈 감은 웃음은 사건 컷에서도 뺀다) */   /* 일상컷에 어색한 표정(2026-11-03 — 지루함 · 졸림 · 지침 · 짜증 · 시큰둥) */
const EV_MODERN = tree2.event_modern ? new RegExp(tree2.event_modern, 'i') : null;
const EV_GEAR = new Set((((tree2.once_groups || {}).gear_care) || {}).uses || []);
const evRow = k => k ? C2.eventRowOf(T2, k) : null;
const evFamily = k => { const i = String(k || '').indexOf('.'); return i < 0 ? k : String(k).slice(0, i); };   /* 틀 사건은 틀 하나로 센다 */
const evKind = c => !c ? '' : c.evkind || (evRow(c.event) || {}).kind || '';
/* 그 장수의 무리 — 역할 · 세력 · 장수 열쇠 + 성정 · 재주 무리(표 event_traits — 2026-11-30 인물 사건: t_wine · t_horse …, 그 무리의 keys 에 든 장수만). 표 events 의 types 와 맞춘다 */
const EV_TRAITS = tree2.event_traits || {};
const traitsOf = key => Object.keys(EV_TRAITS).filter(k => (EV_TRAITS[k].keys || []).includes(key));
const subjectOf = card => ({ types: card && card.c && card.c.general ? [card.c.general.role, card.c.general.faction, card.key, ...traitsOf(card.key)].filter(Boolean) : [] });
/* 인물 사건의 결 — 그 장수만의 일화(장수 열쇠) 0.5 · 성정 · 재주(t_) 0.4 · 역할 · 세력 0 — 점수에서 먼저(일화 · 성정은 창 0.35 안에서 섞이고, 둘 다 많이 쓰였으면 역할 · 세력 사건으로 돈다) */
const evOwn = (r, key) => !r.types ? 0 : r.types.includes(key) ? 0.5 : r.types.some(x => /^t_/.test(x)) ? 0.4 : 0;
/* 「세계 안」 시대 컷 — 표 worlds(그 세계에만), 삼국시대 · 판타지면 event_modern 꼴의 낱말이 든 사건(틀 사건의 소품까지) 없이 */
function evWorldOk(r, c, world) {
  if (!r || c.era !== 'nation') return true;
  if (r.worlds && !r.worlds.includes(world)) return false;
  return world === 'mecha' || !EV_MODERN || !EV_MODERN.test([r.en, r.world].join(' '));
}
const evExprs = r => (r.exprs || []).filter(e => (tree2.expressions || {})[e] && !EXPR_EVENT_SKIP.includes(e));
const evElig = c => !c.ofree && !c.old && !c.own && !c.situ && c.ofam !== 'costume' && !kidsAt(c.place) && !C2.companionAt(T2, c.place) && !sigProp(c) && !EV_GEAR.has(c.use);   /* 게임 코스프레 컷도 받는다(2026-11-30 「코스프레컷도 다른 필수컷처럼」) */
/* 그 장수 · 세계가 받을 수 있는 인물 사건이 하나라도 있나(2026-11-30 — 없으면 여덟 장 묶음을 못 짜니 계획기가 바로 멈춘다). 그 세계에서 고를 수 있는 장소 × 시대의 넓은 컷 가운데
   (아이들 · 동물 돌봄 장소 빼고) 그 장수의 훅이 맞는 사건이 되는 곳 — 역할 · 세력 사건이 모든 장수에게 있어 없을 일은 없다(tests/casual-events.cjs 가 모두 본다) */
const charMemo = new Map();
function charEventPossible(card) {
  const world = (card && card.world) || '', mk = (card && card.key) + '|' + world;
  if (charMemo.has(mk)) return charMemo.get(mk);
  const sub = subjectOf(card), g = { ...(card.g || {}), world }, evs = (tree2.events || []).filter(r => r.types && r.types.some(x => sub.types.includes(x)));
  let ok = false;
  for (const era of tree.eras.map(e => e.key)) {
    for (const place of C2.choices(T2, { era }, 'place', g)) {
      if (kidsAt(place) || C2.companionAt(T2, place)) continue;
      for (const r of evs) { const cc = { place, era, frame: EVENT_FRAMES[0], ofam: (r.ofams || [])[0] || '', weather: '', time: '' }; if (evWorldOk(r, cc, world) && C2.eventOk(T2, cc, r, sub)) { ok = true; break; } }
      if (ok) break;
    }
    if (ok) break;
  }
  charMemo.set(mk, ok);
  return ok;
}
/* 옷 활동 특징(act_* — 표 outfit_features, 2026-12-01) 사건: 2 = 옷마다 특징(공놀이 옷 · 한복 · 트레인 …), 1 = 계열 특징(act_evening … — defaults), 0 = 옷 조건 없음 */
const ACT_FAM = new Set(Object.values((tree2.outfit_features || {}).defaults || {}).flat().filter(x => /^act_/.test(x)));
const actTier = r => { const o = [].concat((r && r.outfit) || []).filter(x => /^act_/.test(x)); return !o.length ? 0 : o.some(x => !ACT_FAM.has(x)) ? 2 : 1; };
const ACT_ITEM_RATE = 0.7, ACT_FAM_RATE = 0.5;
/* 운동 컷(cut.sport)은 사건 받을 컷 차례에서 맨 앞 쪽 — 운동 중 상황(띠 풀림 · 체인 빠짐 · 평균대 휘청 …)이 붙게(2026-12-09 사용자 「운동중 일어나는 상황씬」) */
const SPORT_EVENT_LEAN = 30, SPORT_SPEC_RATE = 0.75;
const ACT_EVENTS = (tree2.events || []).filter(r => actTier(r) > 0);
/* 그 컷의 옷에 맞는 옷 활동 특징 사건이 있나(그 프레이밍 · 넓힌 프레이밍 — 가까운 사건 줄 frames 그대로) */
const actFits = (c, sub, world) => { const f = EVENT_FRAMES.includes(c.frame) || CLOSE_EVENT_FRAMES.includes(c.frame) ? c.frame : EVENT_FRAMES[0], cc = { ...c, frame: f, weather: '', time: '' };
  return ACT_EVENTS.some(r => evWorldOk(r, cc, world) && evCosplayOk(r, cc) && C2.eventOk(T2, cc, r, sub)); };
function eventize(cuts, old = [], others = [], card = null, ra = Math.random, usage = null) {
  cuts.forEach(c => { delete c.event; delete c.evkind; });
  if (!(tree2.events || []).length || old.length + cuts.length < nOf(card)) return cuts;
  const U0 = usage ? usageMemo(usage) : null, sub = subjectOf(card), world = (card && card.world) || '';
  const norm = m => { const top = Math.max(1, ...Object.values(m || {})); return k => ((m || {})[k] || 0) / top; };
  const uEv = norm(U0 && U0.event), uKd = norm(U0 && U0.evkind);
  const hereKinds = new Set(old.map(evKind).filter(Boolean)), hereEv = new Set(old.filter(c => c.event).map(c => evFamily(c.event)));
  const near = new Set(others.filter(c => c.event).map(c => evFamily(c.event))), nearKind = {};
  others.forEach(c => { const k = evKind(c); if (k) nearKind[k] = (nearKind[k] || 0) + 1; });
  let need = EVENT_MIN + Math.floor(ra() * (EVENT_N - EVENT_MIN + 1)) - old.filter(c => c.event).length;
  let reqEv = old.filter(c => c.event && reqLike(c)).length, typeEv = old.filter(c => (evRow(c.event) || {}).types).length, closeEv = old.filter(isCloseEvent).length;
  const base = new Set(check(cuts, card, old, others)), noNew = list => check(list, card, old, others).every(e => base.has(e));
  /* 옷 활동 특징 사건이 되는 컷(2026-12-01 — 옷마다 사건이 145 사건 컷에 한 번꼴이었다)은 같은 무리 안에서 조금 먼저 */
  const rank = c => (reqLike(c) ? 0 : 10) + (EVENT_FRAMES.includes(c.frame) ? EVENT_FRAMES.indexOf(c.frame) : EVENT_FRAMES.length) - (actFits(c, sub, world) ? 2 + (c.sport ? SPORT_EVENT_LEAN : 0) : 0);   /* 필수 갈래 컷(게임 코스프레 포함) 먼저, 그다음 넓은 컷 */
  const order = cuts.map((c, i) => ({ i, r: ra() })).filter(x => evElig(cuts[x.i])).sort((a, b) => (rank(cuts[a.i]) - rank(cuts[b.i])) || (a.r - b.r)).map(x => x.i);
  /* 인물 사건이 그 컷에 얼마나 잘 맞나(2026-11-30) — 일화 > 성정 · 재주 > 역할 · 세력, 같은 장수의 다른 세계 · 묶음이 쓴 것 빼고. 0 이면 못 받는다 */
  /* 좁은 컷은 그 프레이밍(가까운 사건 — 2026-11-30)과 넓힌 프레이밍 둘 다 본다 */
  const ownAt = c => { const fs = [...new Set([...(CLOSE_EVENT_FRAMES.includes(c.frame) && closeEv < CLOSE_EVENT_MAX ? [c.frame] : []), EVENT_FRAMES.includes(c.frame) ? c.frame : EVENT_FRAMES[0]])]; let b = 0;
    for (const f of fs) { const cc = { ...c, frame: f, weather: '', time: '' };
      for (const r of tree2.events) if (r.types && !near.has(r.key) && !hereEv.has(r.key) && !hereKinds.has(r.kind) && evWorldOk(r, cc, world) && evCosplayOk(r, cc) && C2.eventOk(T2, cc, r, sub)) b = Math.max(b, 0.1 + evOwn(r, card && card.key)); }
    return reqLike(c) && reqEv >= REQ_EVENT_MAX ? 0 : b; };
  const rp = list => list[Math.floor(ra() * list.length)];
  /* 컷 하나에 사건 하나 — only 를 주면 그 사건만(인물 사건 자리), onlyClose 면 좁은 컷의 그 프레이밍에서만(넓히지 않고). 넓히기가 막히거나 고를 사건이 없으면 false.
     프레이밍 차례 — 좁은 컷은 그 프레이밍부터(그 프레이밍을 받는 가까운 사건 — 묶음에 CLOSE_EVENT_MAX 장까지), 그다음 지금 프레이밍(넓은 컷이면) · 남은 넓은 프레이밍(넓히기) */
  const placeAt = (i, only = null, onlyClose = false) => {
    const c = cuts[i];
    if (c.event || (reqLike(c) && reqEv >= REQ_EVENT_MAX)) return false;
    const closeHere = CLOSE_EVENT_FRAMES.includes(c.frame) && closeEv < CLOSE_EVENT_MAX;
    if (onlyClose && !closeHere) return false;
    const frames = [...(closeHere ? [c.frame] : []), ...(onlyClose ? [] : [...(EVENT_FRAMES.includes(c.frame) ? [c.frame] : []), ...EVENT_FRAMES.filter(f => f !== c.frame)])];
    for (let q = 0; q < frames.length; q++) {
      const f = frames[q];
      let cand = c;
      if (f !== c.frame) {   /* 넓히기 — 장소 · 시대 · 옷은 그대로, 몸 칸은 모듈이 다시 맞춘다. 묶음 규칙에 새로 걸리면 안 넓힌다 */
        cand = C2.set(T2, c, 'frame', f, card.g, rp);
        if (cand.frame !== f || cand.place !== c.place || cand.era !== c.era || cand.ofam !== c.ofam || cand.item !== c.item) continue;
        cand.aspect = aspectOf(cand);
        if (!noNew(cuts.map((x, j) => j === i ? cand : x))) continue;
      }
      let list = C2.eventCands(T2, { ...cand, weather: '', time: '' }, ra, sub).filter(r => evWorldOk(r, cand, world) && !hereKinds.has(r.kind) && !hereEv.has(evFamily(r.key)) && !(r.types && typeEv >= TYPE_EVENT_MAX) && evCosplayOk(r, cand) && (!only || only(r)));
      if (!list.length) continue;
      const fresh = list.filter(r => !near.has(evFamily(r.key)));
      if (only) { if (!fresh.length) continue; list = fresh; }   /* 인물 사건 — 같은 장수의 다른 세계 · 묶음이 쓴 것은 안 고른다 */
      else { if (!fresh.length && q < frames.length - 1) continue; if (fresh.length) list = fresh; }   /* 같은 장수의 다른 세계가 쓴 사건뿐이면 다른 프레이밍부터 */
      if (!only) {   /* 옷 활동 특징 사건 먼저(2026-12-01 사용자 「농구저지나 비치발리(수영복,유니폼 등)을 입었을 땐 공 돌리기 …」) — 그 옷의 사건이 있으면 ACT_ITEM_RATE 로 그것만, 없으면 계열 사건을 ACT_FAM_RATE 로 */
        const it = list.filter(r => actTier(r) === 2), fm = list.filter(r => actTier(r) === 1);
        const own = c.sport ? (((tree2.outfit_features || {}).add || {})[cand.item] || []).filter(x => /^act_/.test(x) && !(((tree2.outfit_features || {}).defaults || {})[cand.ofam] || []).includes(x)) : [], spec = it.filter(r => [].concat(r.outfit).some(x => own.includes(x)));
        if (spec.length && ra() < SPORT_SPEC_RATE) list = spec;   /* 운동 컷 — 그 운동만의 상황 먼저 */
        else if (it.length && (c.sport || ra() < ACT_ITEM_RATE)) list = it; else if (fm.length && ra() < ACT_FAM_RATE) list = fm;
      }
      const sc = r => 2 * uEv(evFamily(r.key)) + uKd(r.kind) + 0.5 * (nearKind[r.kind] || 0) - (r.ofams ? 0.5 : 0) - (r.types && !typeEv ? 1 + evOwn(r, card && card.key) : 0);   /* 그 옷 갈래 사건 · 그 장수의 인물 사건은 조금 먼저(일화 · 성정이 조금 더) */
      const lo = Math.min(...list.map(sc)), pool = list.filter(r => sc(r) - lo < 0.35), r = pool[Math.floor(ra() * pool.length)];
      cuts[i] = cand; cand.event = r.key;
      hereKinds.add(r.kind); hereEv.add(evFamily(r.key)); need--; if (reqLike(cand)) reqEv++; if (r.types) typeEv++; if (isCloseEvent(cand)) closeEv++;
      const used = new Set([...old, ...cuts].filter(y => y !== cand).map(y => y.expr).filter(Boolean)), ex = evExprs(r).filter(e => !used.has(e));
      cand.expr = ex.length ? ex[Math.floor(ra() * ex.length)] : '';   /* 사건에 맞는 표정을 묶음이 다 썼으면 비운다 — 사건 글이 표정을 정한다 */
      return true;
    }
    return false;
  };
  if (nOf(card) >= CASUAL_N && typeEv < TYPE_EVENT_MIN) {
    /* 새 판 여덟 장 묶음 — 인물 사건 먼저 꼭 한 장(2026-11-30 「인물 사건은 필수로 나오게」): 가장 잘 맞는 컷부터(같으면 위 차례) 인물 사건만으로. 어느 컷도 못 받으면 비운 채 —
       묶음 규칙(check 「인물 사건이 없다」)이 막아 계획기가 다른 묶음으로 다시 짠다(plan). 나머지 사건은 그 뒤 위 차례대로(인물 사건은 한 장까지라 공통 사건만) */
    const own = order.map(i => ownAt(cuts[i])), seq = order.map((i, j) => ({ i, s: own[j], j })).filter(x => x.s > 0).sort((a, b) => (b.s - a.s) || (a.j - b.j));
    for (const x of seq) if (placeAt(x.i, r => !!r.types)) break;
  } else if (typeEv < TYPE_EVENT_MAX && order.length > 1) {
    /* 옛 판 일곱 장 묶음(2026-11-30 앞 꼴 그대로) — 그 장수의 인물 사건이 가장 잘 맞는 컷을 맨 앞으로. 앞 컷이 넓은 역할 · 세력 사건을 먼저 집어 일화 · 성정 사건이 거의 안 나왔다 */
    const own = order.map(i => ownAt(cuts[i])), top = Math.max(...own);
    if (top > 0) order.unshift(...order.splice(own.indexOf(top), 1));
  }
  /* 거리 섞기(2026-11-30) — 가까운 사건이 아직 없으면 좁은 컷 하나에 먼저(넓히지 않고, 위 차례대로), 그다음 나머지를 넓은 컷에. 되는 좁은 컷이 없으면 넓은 것만 */
  /* 얼굴 클로즈업은 맨 뒤 — 받는 사건이 몇 안 돼(얼굴만으로 읽히는 줄) 먼저 보면 같은 사건이 장수마다 되풀이됐다 */
  if (need > 0 && closeEv < CLOSE_EVENT_MAX) for (const i of [...order].sort((a, b) => (cuts[a].frame === 'face_close') - (cuts[b].frame === 'face_close'))) { if (closeEv >= CLOSE_EVENT_MAX || need <= 0) break; placeAt(i, null, true); }
  for (const i of order) {
    if (need <= 0) break;
    placeAt(i);
  }
  /* 자유 설계 칸 — 사건 종류(묶음의 사건 컷이 EVENT_TOTAL 장이 될 때까지) */
  let room = EVENT_TOTAL - [...old, ...cuts].filter(c => c.event || c.evkind).length;
  /* 2026-12-03 사용자 「응 1장은 일상순간으로 해주고, 1장은 사건인데…」 — 자유 설계 칸 둘 가운데 한 칸만(씨앗으로 섞은 차례의 첫 칸 — 옷 자유 · 갈래 자유 반반), 다른 칸은 사건 없이 일상의 한 순간. 이미 그린 자유 설계 칸에 사건 종류가 있으면 새 칸엔 안 준다 */
  const frees = cuts.map(c => ({ c, r: ra() })).filter(x => x.c.ofree).sort((a, b) => a.r - b.r).map(x => x.c).slice(0, old.some(c => c.ofree && c.evkind) ? 0 : 1);
  for (const c of frees) {
    const ks = EV_KINDS.filter(k => !hereKinds.has(k));
    if (room <= 0 || !ks.length) break;
    const sc = k => uKd(k) + 0.5 * (nearKind[k] || 0), lo = Math.min(...ks.map(sc)), pool = ks.filter(k => sc(k) - lo < 0.35);
    c.evkind = pool[Math.floor(ra() * pool.length)]; hereKinds.add(c.evkind); room--;
  }
  return cuts;
}
/* 사건 컷의 날씨 · 시간대가 그 사건과 안 맞으면 비운다(사건이 정한다 — 소나기 사건에 눈, 불꽃놀이 사건에 한낮). ambient 뒤에 */
function eventAmbient(cuts) {
  for (const c of cuts) {
    const r = c.event && evRow(c.event); if (!r) continue;
    if (r.weather && !r.weather.includes(c.weather || '')) delete c.weather;
    if (r.times && !r.times.includes(c.time || '')) delete c.time;
  }
  return cuts;
}
function ambient(cuts, old = [], ra = Math.random, usage = null, hairKey = '', world = '') {
  /* 전체 기록 비율(2026-11-18 사용자 A) — 그림 저장소의 다른 장수 · 카드 컷에서 센 횟수를 0 ~ 1 로(가장 많이 쓴 값이 1). 묶음 안 횟수 다음으로 본다 */
  const U0 = usage ? usageOf(usage) : null, global = {};
  if (U0) for (const k of ['time', 'light', 'weather']) { const m = U0[k] || {}, top = Math.max(1, ...Object.values(m)); global[k] = Object.fromEntries(Object.entries(m).map(([x, n]) => [x, n / top])); }
  const used = {}, note = c => [...AMBIENT, 'camera'].forEach(k => { if (c[k]) { used[k] = used[k] || {}; used[k][c[k]] = (used[k][c[k]] || 0) + 1; } });
  old.filter(c => !c.sfree).forEach(note);
  const opts = { times: (T.CASUAL.times || []).map(x => x.key), hairs: (T.CASUAL.hairs || []).map(x => x.key), used, global, hairKey };   /* hairKey — 짧은 머리면 긴 머리 연출을 안 준다(2026-11-26) */
  for (const c of cuts) {
    /* 자유 설계 칸은 맡은 쪽이 짓는다 — 시간대만 준다(2026-11-18 사용자 B — 비면 늘 따뜻한 밤 실내로 그렸다) */
    if (c.sfree || c.ofree) { const a = C2.ambience(T2, c, ra, opts); if (a.time) { c.time = a.time; note({ time: a.time }); } else delete c.time; continue; }
    Object.assign(c, C2.ambience(T2, c, ra, opts));
    /* 역광 실루엣 상황은 빛이 뒤에서 — 밤 시간대는 뗀다 */
    if (c.situ === 'sheer_light') { c.light = 'back'; if (['night', 'neon', 'lamplight'].includes(c.time)) c.time = ''; if (c.weather === 'night_snow') c.weather = ''; }
    for (const k of AMBIENT) if (!c[k]) delete c[k];
    note(c);
  }
  /* 고개 · 몸 좌우(2026-11-20 — 공용 모듈 spreadTurns): 한 묶음 안에서 정면 · 왼쪽 · 오른쪽을 덜 쓴 쪽으로. 자유 설계 칸은 맡은 쪽이 짓는다 */
  if (C2.spreadTurns) C2.spreadTurns(T2, cuts.filter(c => !(c.sfree || c.ofree)), ra, old);
  /* 옷 꾸밈(2026-11-23 — 공용 모듈 spreadStyles, 사용자 「1,3,4,5,6번까지해서 공통으로 해줘」): 소재 · 입은 모양 · 핏 · 겹쳐 입기 · 장신구를 묶음 안에서 덜 쓴 것부터. 코스프레 · 자유 설계 · 직접 쓴 옷 글은 모듈이 뺀다. 두꺼운 겉옷 · 장갑은 눈 · 겨울일 때만 */
  /* 세계 원단(2026-12-14 사용자 「재질은 100% 다 그 세계쪽으로 몰기보다는 일정 비로 적용하는게 나을거 같아」): 세계 안 컷(나라 안 · 판타지 시대)만 소재 축의 그 세계 값이 world_rate 몫으로 — 지금 · 유산 장소 컷은 0 */
  if (C2.spreadStyles) C2.spreadStyles(T2, cuts.filter(c => !(c.sfree || c.ofree)), ra, old, { world, inWorld: sc => !['now', 'heritage'].includes(sc.era), cold: sc => /snow|winter|cold|frost|freez/.test([sc.season, sc.weather, sc.cityWeather].join(' ')) });
  return cuts;
}
/* 상황 — 상황 칸(at)에 그 옷에 맞는 것 하나. 이미 있는 컷 · 다른 세계 묶음이 쓴 상황은 뒤로. 장면과 따로 된 난수.
   at 이 null 이면(2026-11-15 — 상황 노출은 필수에서 빠졌다) 열에 셋만 일반 컷(필수 · 자유 설계 · 그 장수의 물건 컷 · 얼굴 클로즈업이 아니고 상황이 맞는 컷) 하나에 */
function situate(cuts, at, old = [], others = [], rs = Math.random) {
  const used = new Set([...old, ...others].map(c => c.situ).filter(Boolean));
  if (at == null) {
    const roll = rs(), ok = cuts.map((c, i) => i).filter(i => { const c = cuts[i]; return !c.ofree && (!requiredType(c) || adultCos(c)) && !sigProp(c) && !SITU_NO_FRAME.includes(c.frame) && P.situsFor(outfitEn(c)).some(k => situAtPlace(k, c)); });
    at = roll < SITU_RATE && ok.length && !old.some(c => c.situ && !c.ofree) ? ok[Math.floor(rs() * ok.length)] : -1;
  }
  cuts.forEach((c, i) => {
    if (i !== at) { delete c.situ; return; }
    const fit = P.situsFor(outfitEn(c)).filter(k => situAtPlace(k, c)); let pool = fit.filter(k => !used.has(k)); if (!pool.length) pool = fit;
    /* 젖은 옷은 거의 모든 옷에 맞아 늘 후보에 들었다(기록에서 가장 많은 상황) — 다른 후보가 있으면 열에 넷만 남긴다(2026-11-13) */
    if (pool.length > 1 && pool.includes('wet') && rs() >= 0.4) pool = pool.filter(k => k !== 'wet');
    if (pool.length) c.situ = pool[Math.floor(rs() * pool.length)]; else delete c.situ;
  });
  return cuts;
}
/* 자유 설계 컷 둘(2026-11-11 사용자 「장소·활동·자세·구도·의상을 자유롭게 설계해줘 … 필수갈래랑 상황노출 두개를 묶어서 이렇게 가자. 그리고 지금 맡겨놓은 일상컷 1장도 같이 이런식으로」) —
   칸은 plan() 이 미리 정한다(필수 셋 · 그 장수의 물건 칸이 아닌 칸, ofree). 칸의 장면 값은 그림자(check 가 장면 규칙에서 뺀다 — 그리지 않는다).
   ① 갈래 자유 컷(일곱 장 묶음에 꼭 — 2026-11-11 「한 장 더 생성하게 해서 필수갈래 또는 상황 노출을 더 그리게」): ofreeFamily(필수 노출 갈래 중 그 묶음 노출 갈래 컷과 다른 것) +
      ofreeSitu 'free'(상황은 표에서 고르지 않고 맡은 쪽이 짓는다 — 우리 넷이 아닌 것 먼저, 같은 날 「상황도 열어주자」). 갈래는 큰 범위만 — 목록에서 골라도, 지어도 되나 목록 밖 먼저. 다른 세계 묶음이 쓴 갈래는 뒤로
   ② 옷 자유 컷(2026-11-09 「일상컷도 1장은 gpt에게 노출의상 자유롭게 만들어달라고 해줘」): ofree 만 — 칸이 남으면(여섯 장을 다 그린 묶음에 일곱째 하나만 짤 때는 ① 만).
   옷 색 · 데니어 · 상황(situ)은 없다. 갈래를 고를 수 없으면(묶음의 다른 컷이 노출 갈래 셋을 다 썼다) false */
function freeOutfit(cuts, old = [], rf = Math.random, others = []) {
  const real = [...old, ...cuts].filter(c => !c.ofree);
  for (const c of cuts) if (c.ofree) { delete c.color; delete c.shade; delete c.denier; delete c.situ; delete c.ofreeFamily; delete c.ofreeSitu; }
  const fc = cuts.find(c => c._fam); if (!fc) return true;
  delete fc._fam;
  const later = (keys, used) => { const fresh = keys.filter(k => !used.has(k)); return fresh.length ? fresh : keys; };
  const exFam = new Set(real.map(requiredType).filter(t => EXPOSE_TYPES.includes(t)));
  const fams = later(EXPOSE_TYPES.filter(k => !exFam.has(k)), new Set(others.map(o => o.ofreeFamily).filter(Boolean)));
  if (!fams.length) return false;
  fc.ofreeFamily = fams[Math.floor(rf() * fams.length)]; fc.ofreeSitu = 'free';
  return true;
}
/* 최근 장면(2026-11-11 — 자유 설계 덩어리의 「Recent scenes to avoid」) — 장소 + 하는 일, 영어로 짧게.
   계획 칸은 장소 글의 첫 마디 — 소품 동작(없으면 자세). 자유 설계로 그린 컷은 기록의 채운 덩어리(Place · Activity 줄)에서 */
const firstClause = s => String(s || '').split(/[,;.]| — /)[0].trim();
function sceneEn(c, world) {
  if (!c) return '';
  const p = C2.place(T2, c.place), u = C2.use(T2, c.use), pr = u && C2.prop(T2, u.prop), po = by(tree2.postures, c.posture);
  const place = p ? firstClause(P.placeEn(p, world)) : '';
  const act = firstClause(u ? u.en.replace('{prop}', pr && !pr.signature ? pr.en : 'her keepsake') : (po ? po.en : ''));
  return [place, act].filter(Boolean).join(' — ');
}
function blockScene(text) {
  const t = String(text || ''), i = t.indexOf('FREE DESIGN:'); if (i < 0) return '';
  const get = h => { const m = new RegExp('^' + h + ':\\s*(.+)$', 'm').exec(t.slice(i)); return m && !/^…/.test(m[1].trim()) ? firstClause(m[1]) : ''; };
  return [get('Place'), get('Activity')].filter(Boolean).join(' — ');
}
/* 폴더 하나 또는 여럿(그림 저장소마다 — 2026-11-12) → 있는 폴더 목록 */
const dirList = dir => [].concat(dir || []).filter(d => d && fs.existsSync(d));
/* 그림 저장소 기록에서 최근 n 장면 — 기록의 imported · generation.date · date 가 늦은 것부터(같으면 파일 시각). dir 은 하나 또는 여럿 */
function recentScenes(dirs, n = 8) {
  const rows = [];
  for (const dir of dirList(dirs)) for (const k of fs.readdirSync(dir)) {
    const d = path.join(dir, k); if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d).filter(x => /^(\w+)-casual\d+\.[a-z0-9_]+-ui\.json$/.test(x))) {
      let r; try { r = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); } catch (e) { continue; }
      const g = r.generation || {}, sc = r.scene || {};
      const text = sc.ofree ? (blockScene(g.free_design) || blockScene(g.free_prompt) || (/FREE DESIGN:/.test(g.free_prompt || '') ? '' : sceneEn(sc, r.world))) : sceneEn(sc, r.world);
      if (text) rows.push({ text, at: String(r.imported || g.date || r.date || ''), mt: fs.statSync(path.join(d, f)).mtimeMs });
    }
  }
  rows.sort((a, b) => (b.at > a.at ? 1 : b.at < a.at ? -1 : b.mt - a.mt));
  const out = []; for (const r of rows) { if (!out.includes(r.text)) out.push(r.text); if (out.length >= n) break; }
  return out;
}
/* 공방 안 자주 쓴 소품 · 놀이(2026-12-03 — 사용자 「겹치는 소품 피하기는 그 공방내에서만 피하게 하면 되지 않나?」) — 이 공방 그림 저장소 기록 가운데 채운 자유 설계 컷의
   Place · Activity 를 늦은 차례로 OFTEN_N 개 모아 표(T.FREE_DESIGN.oftenMotifs)의 소품 · 놀이를 컷마다 한 번씩 센다. OFTEN_MIN 번 넘게 나온 것을 많은 차례(같으면 표 차례)로 OFTEN_MAX 까지 — 열쇠 목록.
   자유 설계 컷의 often 에 적고 조립부가 「Used often lately in this atelier …」 한 줄로 싣는다. 다른 공방 기록은 안 읽는다 */
const OFTEN_N = 30, OFTEN_MIN = 3, OFTEN_MAX = 5;
function freeScenes(dirs, n = OFTEN_N) {
  const rows = [];
  for (const dir of dirList(dirs)) for (const k of fs.readdirSync(dir)) {
    const d = path.join(dir, k); if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d).filter(x => /^(\w+)-casual\d+\.[a-z0-9_]+-ui\.json$/.test(x))) {
      let r; try { r = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); } catch (e) { continue; }
      const g = r.generation || {}, sc = r.scene || {}; if (!sc.ofree) continue;
      const blk = t => { const s = String(t || ''), i = s.indexOf('FREE DESIGN:'); if (i < 0) return ''; const get = h => { const m = new RegExp('^' + h + ':\\s*(.+)$', 'm').exec(s.slice(i)); return m && !/^…/.test(m[1].trim()) ? m[1].trim() : ''; }; return [get('Place'), get('Activity')].filter(Boolean).join(' — '); };
      const text = blk(g.free_design) || blk(g.free_prompt);   /* 첫 마디만 자르는 blockScene 과 달리 줄 통째 — 소품이 뒤에 있다 */
      if (text) rows.push({ text, at: String(r.imported || g.date || r.date || ''), mt: fs.statSync(path.join(d, f)).mtimeMs });
    }
  }
  rows.sort((a, b) => (b.at > a.at ? 1 : b.at < a.at ? -1 : b.mt - a.mt));
  return rows.slice(0, n).map(r => r.text);
}
function oftenMotifs(texts, motifs = T.FREE_DESIGN.oftenMotifs || []) {
  const got = new Map();
  for (const t of texts) for (const m of motifs) if (new RegExp(m.rx, 'i').test(t)) got.set(m.key, (got.get(m.key) || 0) + 1);
  return motifs.map((m, i) => ({ key: m.key, n: got.get(m.key) || 0, i })).filter(x => x.n >= OFTEN_MIN).sort((a, b) => b.n - a.n || a.i - b.i).slice(0, OFTEN_MAX).map(x => x.key);
}
const freeOften = dirs => oftenMotifs(freeScenes(dirs));
/* 자유 설계 컷마다 피할 장면 — 최근 장면 + 같은 묶음의 다른 컷(자유 설계 컷은 빼고). often — 공방 안 자주 쓴 것(2026-12-03, 있을 때만) */
function recentize(cuts, old = [], recent = [], world = '', often = []) {
  const same = [...old, ...cuts].filter(c => !c.ofree).map(c => sceneEn(c, world)).filter(Boolean);
  const list = [...new Set([...recent, ...same])];
  for (const c of cuts) if (c.ofree) { c.ofreeRecent = list.join('; '); if (often.length) c.often = [...often]; }
  return cuts;
}
/* ══ 캐릭터만의 컷(2026-11-13) — 표 data/casual-own.json. 세계마다 한 장을 일상 묶음에 더해(번호 OWN_N — 묶음 장수 · 묶음 규칙에는 안 센다) 필수로.
   장면 글은 하나, 의상 줄만 노출 단계(bold → moderate → low)로 바뀐다. 손 · 구도는 표의 자세 추천을 트리로 풀어 쓴다(팔 규칙 그대로). 내용이 없는 카드 · 세계는 건너뛴다 */
/* 기질(2026-12-03 — 사용자 「이대로 분배기랑 성향 만들어서 다른 공방에도 같이 적용해줘」, 포켓몬 공방 temperCuts 를 옮겼다) — 묶음을 다 정한 뒤
   data/temper-cast.json 에 그 장수가 있으면 컷마다 기질(temper)과 반응(reaction — id · 자리 · 이끄는 쪽 · 기분 반전 · 한글 · 영어)을 적는다. 얼굴이 보이는 컷의 표정은 반응의 표정으로
   (묶음 안 겹침 없이 — 묶음 규칙 check 의 표정 칸(소품 동작 · 추천 exprs · 사건 exprs)에 맞을 때만, 아니면 원래 표정). 자유 설계 칸(ofree — 이 공방은 장면이 통째 자유)은 기질만(덩어리 안 Temperament 한 줄).
   before — 이미 있는 컷(옛 묶음 · 그 묶음): 반응 행 · 표정을 되풀이하지 않게. 없으면 아무것도 안 바꾼다(계획 그대로) */
/* 사건 컷 몸(2026-12-07 — 도시 타이베이 판타지 2판 검수: 사건 행동과 계획 자세 · 기질 반응이 부딪혔다, 네 공방 같은 고침) — 계획 자세를 사건 글의 몸 갈래로 맞추고 poseBy · eventPose 를 적고
   지시문에 안 실리는 손 · 소품 동작 · 다리 · 시선 칸을 비운다(공용 모듈 eventRepose). 계획 · 기록 · 검수가 지시문과 같은 것을 보게. 기질 반응보다 먼저(반응이 자세 꼴을 본다) */
function reposeEvents(cuts, game) { for (const c of cuts) if (c && c.event && !c.sfree && !c.ofree) C2.eventRepose(T2, c, evRow(c.event), game); return cuts; }
function temperCuts(key, cuts, seed, before) {
  reposeEvents(cuts);
  const cast = TM.castOf(key);
  if (!cast) return;
  for (const c of cuts) if (c.ofree) c.temper = { base: cast.base, second: cast.second };
  const prior = (before || []).filter(c => !c.ofree).map(c => ({ kept: true, reaction: c.reaction && c.reaction.id ? c.reaction : null, expr: c.expr }));
  const exprOk = (c, v) => c.event ? evExprs(evRow(c.event) || {}).includes(v) : exprPool(c).includes(v);
  /* 새 묶음(판 vary — 2026-12-19 일상컷 반복 줄이기)은 묶음 안에 같은 반응(행 + 덧손)이 둘이면 씨앗을 바꿔 다시 나눈다(공용 assignCuts 는 행을 다 쓰면 여섯 번 뒤 되풀이를 받는다 —
     방향형 컷은 손 · 시선이 바뀌어 같은 행이 더 자주 남았다). 옛 계획 · 옛 기록(판 없음)은 한 번 그대로 */
  const real = cuts.filter(c => !c.ofree), snap = real.map(c => c.expr), tries = real.some(c => c.vary) ? 8 : 1;
  for (let k = 0; k < tries; k++) {
    if (k) real.forEach((c, i) => { c.expr = snap[i]; delete c.reaction; delete c.reactionWhy; delete c.temper; });
    TM.assignCuts({ cast, cuts: prior.concat(real), seed: k ? seed + '|again' + k : seed, tree2, eventRowOf: evRow, isCharEvent: r => evOwn(r, key) > 0,
      avoid: (c, f, v) => f === 'expr' && !exprOk(c, v) });
    const ids = [...prior, ...real].map(c => c.reaction && c.reaction.id).filter(Boolean);
    if (new Set(ids).size === ids.length) break;
  }
  for (const c of cuts) if (c && c.reaction && EXPR_PRESET_ONLY.includes(c.expr)) { c.reaction = null; c.reactionWhy = 'pose_expr'; }   /* 입술 내밀기 컷 — 표정 줄이 남게(2026-12-09) */
}
const OWN = fs.existsSync(path.join(ROOT, 'data', 'casual-own.json')) ? JSON.parse(read('data/casual-own.json')) : { cards: {} };
const OWN_N = OWN.number || 90, OWN_LEVELS = OWN.levels || ['bold', 'moderate', 'low'];
const ownRow = (card, world) => (((OWN.cards || {})[card.key] || {}).worlds || {})[world] || null;
function ownCut(card, world, level = OWN_LEVELS[0], rr = Math.random) {
  const row = ownRow(card, world); if (!row) return null;
  if (!OWN_LEVELS.includes(level)) throw new Error('노출 단계는 ' + OWN_LEVELS.join(' · ') + ' — ' + level);
  const g = { ...card.g, world, land: '' };   /* 바탕 장소는 받침만 빌린다 — 땅은 안 본다 */
  const era = row.era || (C2.place(T2, row.base) || { eras: [] }).eras[0];
  /* 직업의 도구(row.prop)는 「그 물건」 소품 자리로 든다(sig_hold · sig_raise · sig_both · sig_low — 어느 장소에서나, 손 글은 트리 것) */
  let sc = { treeV: 2, era, place: row.base, ofam: row.ofam || 'everyday', prop: row.prop ? '0' : '', ...(row.prop ? { ownProp: row.prop } : {}) };
  if (!C2.presetOk(T2, sc, row.preset, g) && !row.use) throw new Error(`${card.key} ${world} 캐릭터만의 컷: 자세 추천 ${row.preset} 가 바탕 장소 ${row.base} 에서 안 된다 — 표의 base · preset 을 고친다`);
  sc = C2.repair(T2, C2.applyPreset(T2, sc, row.preset), g, l => l[0]);
  if (row.use) { const next = C2.set(T2, sc, 'use', row.use, g, l => l[0]); if (next.use !== row.use) throw new Error(`${card.key} ${world} 캐릭터만의 컷: 소품 동작 ${row.use} 가 ${row.preset} @ ${row.base} 에서 안 된다`); sc = next; }
  if (sc.posture !== (C2.preset(T2, row.preset) || {}).posture) throw new Error(`${card.key} ${world} 캐릭터만의 컷: ${row.preset} 의 자세가 ${row.base} 에서 안 된다`);
  Object.assign(sc, C2.ambience(T2, sc, rr, { times: (T.CASUAL.times || []).map(x => x.key), hairs: [] }));
  for (const k of AMBIENT) if (!sc[k]) delete sc[k];
  const body = by(tree2.body, sc.body), head = by(tree2.head, sc.head);
  return { ...sc, n: OWN_N, own: world, ...(row.prop ? { prop: '0', ownProp: row.prop } : {}), placeText: row.place, scene: row.activity, outfit: row.outfit[level] || row.outfit[OWN_LEVELS[0]], preset: row.preset,
    expr: body && body.face_hidden && !(head && head.look_back) ? '' : (l => l[Math.floor(rr() * l.length)])(EXPRS.filter(e => !EXPR_ALLURE.includes(e) && !EXPR_PRESET_ONLY.includes(e))), axes: { ...FIXED_AXES, skin_exposure: level }, aspect: aspectOf(sc), unlocked: [] };   /* 입술 내밀기 표정(EXPR_PRESET_ONLY)은 자세 추천 몫 — 직업컷 자세의 시선 줄과 「눈 감고 입술」 이 부딪혔다(2026-12-15 지시문 검토 S202 · E024) */
}
const MUST = /^(필수 갈래가 없다|먼 컷|가까운 컷|그 장수의 물건을 든 컷이 없다|시대가 |게임 코스프레 컷이 없다|갈래 자유 컷이 없다|인물 사건이 없다)/;
function plan(card, slots, old, { seed = Date.now(), required = '', usage = {}, others = [], recent = [], cosplayUsed = null, shadeUsed = null, often = [] } = {}) {
  /* 씨앗에 카드 · 세계를 섞는다 — 같은 씨앗이면 카드마다 같은 묶음이 나왔다 */
  card.g.world = card.world || '';   /* 그 세계에만 있는 자리(worlds_only) */
  const mix = [...(card.key + '|' + (card.world || ''))].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const rUse0 = rng((seed ^ mix ^ 0x5bd1e995) >>> 0), r0 = rng((seed ^ mix) >>> 0);
  const wantSport = !old.some(c => c.sport) && rng((seed ^ mix ^ 0x51ed270b) >>> 0)() < SPORT_RATE;   /* 운동 컷(2026-12-09) — 세계 묶음에 한 장, 따로 된 난수 */
  const ci = P.cards(D).indexOf(card.key), oldEx = old.some(c => EXPOSE_TYPES.includes(requiredType(c))), oldIn = old.some(c => requiredType(c) === 'nation');
  /* 정해 둔 두 갈래 중 아직 없는 것을 앞 칸부터 — 노출 갈래는 장수마다 란제리풍 · 수영복 · 역할극을 돌려 가며 */
  const wants = [oldEx ? '' : (required || EXPOSE_TYPES[Math.max(0, ci) % EXPOSE_TYPES.length]), oldIn ? '' : 'nation'].filter(Boolean);
  const needSig = card.g.signature_hold.length > 0 && !old.some(sigProp) && slots.length >= 3;
  /* 칸 몫(2026-11-11 일곱 장) — 정해 둔 칸(노출 · 세계 안 · 게임 코스프레) 뒤로 갈래 자유 · 그 장수의 물건 · 옷 자유 차례. 칸이 모자라면(옛 여섯 장 위 일곱째 하나) 갈래 자유만 —
     그때 셋째(상황 노출 · 게임 코스프레)가 없던 옛 묶음은 갈래 자유 컷의 상황이 그 몫(check) */
  const total = slots.length + old.length, N = nOf(card);   /* 묶음 크기 — 새 판 여덟 · 옛 판 일곱(2026-11-30) */
  if (N >= CASUAL_N && total >= N && (tree2.events || []).length && !charEventPossible(card)) throw new Error(`${card.key} ${card.world || ''} — 받을 수 있는 인물 사건이 하나도 없다(역할 · 세력 · 성정 · 일화 훅) — data/casual-tree-v2.json events 에 그 장수의 훅을 더한다`);
  const needFam0 = total >= N && !old.some(c => c.ofree && c.ofreeFamily);
  /* 셋째 필수 — 게임 코스프레(2026-11-15, 상황 노출 자리). 옛 묶음에 셋째(상황 노출 컷)가 이미 있으면 그대로 */
  const thirdOld = old.some(c => requiredType(c) === 'cosplay' || (c.situ && !requiredType(c)));
  if (!thirdOld && total >= N - 1 && slots.length - wants.length - (needFam0 ? 1 : 0) > 0) wants.push('cosplay');
  /* 출처 — 게임 / 애니 · 만화를 그 장수의 쓴 줄로 번갈아(cosplaySource, 2026-12-01). 고른 쪽 목록이 다 찼으면 다른 쪽 */
  const cosSrc = cosplaySource(card.key, cosplayUsed || []), cosRnd = rng((seed ^ mix ^ 0x2545f491) >>> 0);
  const cos = wants.includes('cosplay') ? pickCosplay(cosplayUsed || [], cosRnd, () => true, cosSrc) || pickCosplay(cosplayUsed || [], cosRnd, () => true, cosSrc === 'game' ? 'anime' : 'game') : null, cosAt = wants.indexOf('cosplay');
  if (cosAt >= 0 && !cos) throw new Error('코스프레 목록(게임 · 애니 · 만화)이 다 찼다 — data/game-cosplay.json · data/anime-cosplay.json 에 더한다');
  const room = slots.length - wants.length;
  const needFam = needFam0 && room > 0;
  const needOut = total >= N && !old.some(c => c.ofree && !c.ofreeFamily);
  const oldFrames = new Set(old.filter(c => !c.ofree).map(c => c.frame));
  const U0 = usageOf(usage);   /* 쓴 횟수 꼴은 한 번만(칸마다 다시 셌다 — 2026-11-24 속도) */
  /* 막히는 씨앗(2026-11-24 — 도시 계획기와 같이) — 한 카드에 묶음이 쌓이면 다른 세계 · 묶음이 쓴 자세 추천 · 옷이 늘어, 덜 쓴 실루엣 갈래의 옷이 「다른 세계가 입은 옷」 만 남거나
     미리 나눈 프레이밍에 남은 추천이 없어 800 번을 다 버렸다. 그러면 둘째 판(prune)에서 그 규칙(check)이 어차피 막을 고를 거리(쓴 자세 추천 · 입은 옷 · 쓴 곳 · 한도를 넘길 추천 ·
     남은 추천이 없는 프레이밍)를 처음부터 빼고, 미리 나눈 프레이밍이 스무 번 안 되면 한도가 남은 아무 프레이밍으로, 따로 된 난수로 다시 800 번. 규칙은 그대로, 첫 판은 옛 씨앗 그대로 */
  /* 셋째 판(loose, 2026-12-19 일상컷 반복 줄이기 — 표 casual-variety 가 있을 때만): 둘째 판까지 다 버리면 둘째 판 그대로 짜되 새 묶음 규칙(비슷한 장소 · 같은 자세 꼴 · 쏠림 상한)만 푼다 — 컷에 varyLoose.
     보조 축 · 방향형 · 장소 조각은 그대로 고른다. 새 규칙이 묶음을 못 짜게 막지는 않는다(필수 칸이 이긴다) */
  for (let phase = 0; phase < (VARY ? 3 : 2); phase++) {
  const loose = phase === 2, prune = phase >= 1, vary = !!VARY && !loose;
  const r = loose ? rng((seed ^ mix ^ 0x1f83d9ab) >>> 0) : prune ? rng((seed ^ mix ^ 0x0b4f3a1d) >>> 0) : r0, rUse = loose ? rng((seed ^ mix ^ 0x5be0cd19) >>> 0) : prune ? rng((seed ^ mix ^ 0x7c1e9d55) >>> 0) : rUse0;
  const usedPresets = new Set([...old, ...others].filter(c => !c.ofree).map(c => c.preset).filter(Boolean)), worn = new Set(others.filter(c => !c.ofree).map(outfitKeyOf).filter(Boolean));   /* 자유 설계 컷(그림자)은 규칙 셈 밖 */
  const framePool = prune ? FRAMES.filter(f => (tree2.presets || []).some(p => p.frame === f && !usedPresets.has(p.key))) : FRAMES;
  if (!framePool.length) continue;
  for (let attempt = 1; attempt <= 800; attempt++) {   /* 2026-11-15 400 → 800 — 게임 코스프레 칸(장소 일곱 · 재단이 정해짐)이 더해져 옛 묶음이 많은 장수(조조 셋째 세계)가 300 번대까지 걸렸다 */
    /* 구도 몫(2026-12-15 사용자 구도 제안 — 하반신이 보이는 구도 75%): 공용 frameQuota 가 묶음 크기에 맞춰 나눈다(여덟 장 가까이 1 · 허리 1 · 무릎 2 · 전신 3 · 배경 1, 열한 장 1 · 1 · 3 · 4 · 2). 옛 꼴(프레이밍 여섯을 고루)은 모듈이 없을 때만 */
    let frames = C2.frameQuota ? C2.frameQuota(T2, slots.length, old.filter(c => !c.ofree), framePool, r) : framePool.filter(f => !oldFrames.has(f)).sort(() => r() - 0.5);
    if (!C2.frameQuota) {
      if (frames.length < slots.length) frames = frames.concat(framePool.slice().sort(() => r() - 0.5)).slice(0, slots.length);
      frames = frames.slice(0, slots.length);
    }
    /* 게임 코스프레 칸은 얼굴 클로즈업이 아닌 프레이밍(코스튬이 안 보인다 — 표 costume_required.not_frames) — 다른 칸과 바꾼다 */
    if (cosAt >= 0 && COS_NO_FRAMES.includes(frames[cosAt])) { const j = frames.findIndex((f, i) => i !== cosAt && !COS_NO_FRAMES.includes(f)); if (j < 0) continue; [frames[cosAt], frames[j]] = [frames[j], frames[cosAt]]; }
    /* 칸 나누기 — 정해 둔 칸 뒤를 섞어 갈래 자유 → 그 장수의 물건 → 옷 자유 */
    const idx = []; for (let i = wants.length; i < slots.length; i++) idx.push(i);
    idx.sort(() => r() - 0.5);
    const famAt = needFam ? idx.shift() : -1;
    const sigAt = needSig && idx.length ? idx.shift() : -1;
    const outAt = needOut && idx.length ? idx.shift() : -1;
    const isFreeAt = i => i === famAt || i === outAt;
    /* 여덟 장 묶음(2026-11-30) — 장면 컷이 여섯이라 프레이밍 여섯을 한 번씩: 겹친 프레이밍은 자유 설계 칸(그림자)으로 보낸다(코스프레 칸엔 얼굴 클로즈업을 안 준다) */
    if (N >= CASUAL_N && !C2.frameQuota) for (const fi of [famAt, outAt].filter(x => x >= 0)) {
      const dup = frames.findIndex((f, i) => !isFreeAt(i) && frames.some((g, j) => j < i && !isFreeAt(j) && g === f)); if (dup < 0) break;
      if (dup === cosAt && COS_NO_FRAMES.includes(frames[fi])) continue;
      if (frames.some((g, j) => j !== dup && !isFreeAt(j) && g === frames[fi])) continue;
      [frames[dup], frames[fi]] = [frames[fi], frames[dup]];
    }
    const seen = [...old.filter(c => !c.ofree), ...frames.filter((f, i) => !isFreeAt(i)).map(frame => ({ frame }))];
    if (seen.length >= 3 && (!seen.some(c => FAR.includes(c.frame)) || !seen.some(c => NEAR.includes(c.frame)))) continue;
    /* 시대 — 칸마다 먼저 나눠 준다. 이미 있는 컷까지 세어 몫(ERA_QUOTA)에 비해 가장 덜 쓴 시대부터(같으면 무게대로). 자유 설계 칸은 몫 밖(그림자) */
    const ERAS = tree.eras.map(e => e.key), cnt = Object.fromEntries(ERAS.map(e => [e, 0]));
    old.filter(c => !c.ofree).forEach(c => { if (c.era in cnt) cnt[c.era]++; });
    /* 세계 안 갈래 칸은 「세계 안」 시대로 먼저 세고, 나머지 칸에 덜 쓴 시대부터(같으면 무게대로) 나눈 뒤 정해 둔 칸 뒤쪽만 섞는다 */
    if (wants.includes('nation')) cnt.nation++;
    const eras = [];
    for (let i = 0; i < slots.length; i++) {
      if (wants[i] === 'nation') { eras.push('nation'); continue; }
      if (wants[i] === 'cosplay') {   /* 게임 코스프레 칸 — 그 재단이 설 수 있는 시대(지금 현실 · 무대·환상) 가운데 몫에 비해 덜 쓴 것 */
        const can = [...new Set(cosplayPaths(cos.cut).map(x => x.era))], ratio = x => cnt[x] / (ERA_QUOTA[x] || 1), lo = Math.min(...can.map(ratio));
        const e = weighted(r, Object.fromEntries(can.filter(x => ratio(x) === lo).map(x => [x, ERA_WEIGHT[x] || 1]))); eras.push(e); cnt[e]++; continue;
      }
      if (isFreeAt(i)) { eras.push(weighted(r, ERA_WEIGHT)); continue; }
      const ratio = x => cnt[x] / (ERA_QUOTA[x] || 1), lo = Math.min(...ERAS.map(ratio)), e = weighted(r, Object.fromEntries(ERAS.filter(x => ratio(x) === lo).map(x => [x, ERA_WEIGHT[x] || 1])));
      eras.push(e); cnt[e]++;
    }
    /* 세계 특징 칸(2026-11-26 — 무중력 궤도 정거장): 그 세계에 정거장이 있고(메카) 이미 있는 컷 · 이번 묶음에 없으면, 정해 둔 칸이 아닌 「세계 안」 칸 하나가 처음 40번은 정거장에서만 고른다.
       무게만으로는 정거장 추천(넷)이 칸의 프레이밍과 자주 안 맞아 다른 곳으로 다시 뽑혀 묶음에 거의 안 남았다 */
    const zgHere = !wants.includes('nation') && !old.some(c => ZG_PLACES.has(c.place)) && C2.choices(T2, { era: 'nation' }, 'place', card.g).some(pl => ZG_PLACES.has(pl));
    let zgAt = -1;
    { const at = []; for (let i = wants.length; i < slots.length; i++) if (!isFreeAt(i)) at.push(i); const tail = at.map(i => eras[i]).sort(() => r() - 0.5); at.forEach((i, j) => { eras[i] = tail[j]; }); }
    if (zgHere) zgAt = eras.findIndex((e, i) => e === 'nation' && !wants[i] && !isFreeAt(i));
    /* 운동 컷 칸 — 운동 추천 프레이밍인 보통 칸 하나. 「지금」 시대가 아니면 「지금」 시대인 다른 보통 칸과 시대를 맞바꾼다(시대 몫은 그대로) */
    const plainAt = i => !wants[i] && !isFreeAt(i) && i !== sigAt && i !== zgAt;
    const sportAt = wantSport ? frames.findIndex((f, i) => SPORT_FRAMES.has(f) && plainAt(i) && (eras[i] === SPORT_ERA || eras.some((e, j) => j !== i && e === SPORT_ERA && plainAt(j)))) : -1;
    if (sportAt >= 0 && eras[sportAt] !== SPORT_ERA) { const j = eras.findIndex((e, j2) => j2 !== sportAt && e === SPORT_ERA && plainAt(j2)); [eras[sportAt], eras[j]] = [eras[j], eras[sportAt]]; }
    const cuts = [];
    for (let i = 0; i < slots.length; i++) {
      let got = null;
      const here = { ...U0, prop: { ...U0.prop }, ofam: { ...U0.ofam }, combo: { ...(U0.combo || {}) } }; cuts.forEach(c => { if (c.posture) here.combo[comboKey(c)] = (here.combo[comboKey(c)] || 0) + 2; const u = C2.use(T2, c.use); if (u) here.prop[u.prop] = (here.prop[u.prop] || 0) + 10; here.ofam[c.ofam] = (here.ofam[c.ofam] || 0) + 10; });   /* 묶음 안에서 이미 고른 옷 계열은 다시 덜 고른다(동탄룩 한 장까지) */   /* 칸마다 한 번(시도마다 같은 값이었다 — 2026-11-24 속도) */
      const pr = prune && !isFreeAt(i) ? { presets: new Set([...usedPresets, ...cuts.filter(c => !c.ofree).map(c => c.preset)]), outfits: worn, fits: capFits(old, cuts), placeOk: placeOkFor(old, cuts, others) } : null;   /* 둘째 판 — 미리 나눈 프레이밍으로 스무 번, 안 되면 한도가 남은 아무 프레이밍 */
      const vr = vary && !isFreeAt(i) ? varyRoom(card, [...old, ...cuts], !!wants[i]) : null;   /* 새 묶음 — 비슷한 장소 · 같은 자세 꼴 · 쏠림 상한(필수 칸은 상한 반만, 2026-12-19) */
      for (let k = 0; k < 60 && !got; k++) {
        const want = wants[i] || '', sc = slot(r, card, want, { onceUsed: new Set([...old, ...cuts].filter(Boolean).flatMap(onceOf)), once: [...old, ...cuts, ...others].some(x => x && C2.presetOnce && C2.presetOnce(T2, x.preset)), frame: pr && k >= 20 ? '' : frames[i], wantSig: i === sigAt && !want, era: eras[i], usage: here, rUse, zgOnly: i === zgAt && k < 40, sport: i === sportAt && k < 40, cos, prune: pr, vr });
        if (!sc) continue;
        const cand = { n: slots[i], ...sc };
        if (VARY && !isFreeAt(i)) { cand.vary = VARY; if (loose) cand.varyLoose = true; }   /* 새 묶음 판(2026-12-19) — 묶음 규칙 · 보조 축 · 방향형 · 장소 조각이 이 컷을 본다(자유 설계 칸은 그림자라 없음) */
        if (i === sportAt && k < 40) cand.sport = true;
        if (isFreeAt(i)) { cand.ofree = true; if (i === famAt) cand._fam = true; got = cand; break; }   /* 자유 설계 칸 — 그림자 장면, 규칙 셈 밖 */
        if (!check([...cuts, cand], card, old, others).filter(e => !MUST.test(e)).length) got = cand;
      }
      if (!got) break;
      cuts.push(got);
    }
    /* 묶음 규칙(자유 설계 칸 전) → 색 · 데니어 · 상황 · 갈래 자유를 나눈 뒤 다시 한 번 */
    if (cuts.length === slots.length && !check(cuts, card, old, others).filter(e => !/^갈래 자유 컷이 없다|^게임 코스프레 컷이 없다|^인물 사건이 없다/.test(e)).length) {
      const real = cuts.filter(c => !c.ofree);
      colorize(real, old, others, rng((seed ^ mix ^ 0x27d4eb2f) >>> 0)); shadeize(real, old, P.hairHue(designFor(card.key, card.world || ''), card.key, card.world || ''), shadeUsed || {}, rng((seed ^ mix ^ 0x4cf5ad43) >>> 0)); denierize(real, rng((seed ^ mix ^ 0x165667b1) >>> 0)); situate(cuts, null, old, others, rng((seed ^ mix ^ 0x3c6ef372) >>> 0)); eventize(cuts, old, others, card, rng((seed ^ mix ^ 0x5f356495) >>> 0), usage); ambient(cuts, old, rng((seed ^ mix ^ 0x7f4a7c15) >>> 0), usage, P.hairKey(designFor(card.key, card.world || ''), card.key, card.world || ''), card.world || ''); eventAmbient(cuts);
      if (VARY) stagize(cuts, old, rng((seed ^ mix ^ 0x0d1b2c3f) >>> 0), usage, card.g);   /* 방향형 컷 — 몸 · 머리 · 카메라 · 시선을 다시 뽑는다(2026-12-19 4단계, 따로 된 난수 · 판 2 가 적힌 컷만) */
      momentize(cuts, old, rng((seed ^ mix ^ 0x2545f491) >>> 0), usage);
      if (VARY) auxize(cuts, old, rng((seed ^ mix ^ 0x2c1b3c6d) >>> 0), usage);   /* 보조 축 늘 고르기(2026-12-19 3단계 — 따로 된 난수, 판이 적힌 컷만) */
      if (VARY >= PARTS_FROM) partize(cuts, old, rng((seed ^ mix ^ 0x6a09e667) >>> 0), usage, card);   /* 장소 세부 조각(2026-12-19 5단계 — 따로 된 난수, 판 PARTS_FROM 이상이 적힌 컷만) */
      if (!freeOutfit(cuts, old, rng((seed ^ mix ^ 0x1b873593) >>> 0), others) || check(cuts, card, old, others).length) { cuts.forEach(c => { delete c._fam; }); continue; }
      /* 상황 노출 늘 한 장(2026-11-16 「늘 1장은 나오게」) — 일반 컷이 있는데 맞는 옷이 없어 못 얹었으면 다른 묶음으로(그 세계에 이미 상황 컷이 있으면 그대로) */
      if (SITU_RATE >= 1 && (cuts.some(c => !c.ofree && !requiredType(c) && !sigProp(c)) || attempt <= SITU_TRY) && !old.some(c => c.situ && !c.ofree) && !cuts.some(c => c.situ && !c.ofree)) { cuts.forEach(c => { delete c._fam; }); continue; }   /* 일반 컷이 필수 갈래 · 그 장수의 물건으로 다 덮여도 처음 SITU_TRY 번은 다른 묶음으로(2026-11-26 — 세계 장면 장소 · 노출 계열이 일반 칸을 먹어 상황 컷이 18 중 14 로 줄었다) */
      recentize(cuts, old, recent, card.world || '', often);
      cuts.forEach(c => { c.aspect = aspectOf(c); });   /* 화면비 — 자유 설계 칸(ofree)은 칸을 정한 뒤라 여기서 다시(2:3) */
      cuts.forEach(c => { if (c.cosplay) c.cosplay = withAgain(c.cosplay, cosplayUsed || [], c.place, rng((seed ^ mix ^ 0x68e31da4) >>> 0)); });   /* 1회차의 2회차 몫 */
      if (card.world) worldize(cuts, old, rng((seed ^ mix ^ 0x3b9aca07) >>> 0));   /* 세계컷 색(2026-12-14) — 묶음이 다 정해진 뒤, 따로 된 난수 */
      temperCuts(card.key, cuts, [seed, card.key, card.world || '', 'temper'].join('|'), old);   /* 기질 반응(2026-12-03 — data/temper-cast.json 에 있는 장수만) */
      return { cuts, attempt: phase * 800 + attempt, prune, loose, required: [...[...old, ...cuts].filter(c => !c.ofree).map(c => requiredType(c) === 'cosplay' ? 'cosplay:' + (c.cosplay || {}).game + '/' + String(c.item).replace(/^gcm?_/, '').split('__')[0] : requiredType(c)).filter(Boolean), ...[...old, ...cuts].filter(c => c.situ).map(c => 'situ:' + c.situ), ...[...old, ...cuts].filter(c => c.ofreeFamily).map(c => 'free:' + c.ofreeFamily + '+' + c.ofreeSitu)].join(' · ') };
    }
  }
  }
  throw new Error('규칙을 다 지키는 묶음을 못 찾았다 — 이미 있는 컷이 칸을 너무 많이 차지했는지 본다');
}

/* 기록 — 생성기 「기록 내보내기」 와 같은 꼴(P.casualRecord) + 그 기록이 놓일 자리 */
const recordRel = (key, world, n, style = STYLE) => `records/${key}/${world}-casual${n}.${style}-ui.json`;
/* 고른 세계 그림이 GPT 임의 설계인가 — 그 세계 기록(<세계>.<화풍>-ui.json)의 generation.design(2026-11-15). 그러면 일상컷 체형 줄은 설계표 체형 글 없이 그림의 몸만 */
function refFree(key, world, style = STYLE) {
  for (const d of REPOS.recordDirs(key)) {
    const f = path.join(d, `${world}.${style}-ui.json`);
    if (fs.existsSync(f)) { try { const r = JSON.parse(fs.readFileSync(f, 'utf8')); return ((r.generation || {}).design || r.design) === 'gpt_free'; } catch (e) { return false; } }
  }
  return false;
}
/* 고른 세계 그림이 우리 2안인가(2026-11-29) — 그 세계 기록의 generation.variant(ours2 · 기록 variant 2)면 2, 다른 variant 면 1, 기록이 없거나 옛 기록이면 null(설계표 look.pick 그대로) */
function refVariant(key, world, style = STYLE) {
  for (const d of REPOS.recordDirs(key)) {
    const f = path.join(d, `${world}.${style}-ui.json`);
    if (fs.existsSync(f)) { try { const r = JSON.parse(fs.readFileSync(f, 'utf8')), v = (r.generation || {}).variant; return v === 'ours2' || r.variant === 2 ? 2 : v ? 1 : null; } catch (e) { return null; } }
  }
  return null;
}
/* 그 세계의 고른 안(1안 · 2안)으로 지을 설계표 — 체형 줄 · 머리색 갈래 · 짧은 머리 */
const designFor = (key, world) => P.designWithPick(D, key, world, refVariant(key, world));
function record(card, world, cut) {
  const { n, ...scene } = cut;
  return { ...P.casualRecord(designFor(card.key, world), S, card.key, scene, { world, style: STYLE, tree, tree2, refFree: refFree(card.key, world) }, n), record: recordRel(card.key, world, n) };
}
/* 이미 있는 컷 — 그 세계의 기록(<세계>-casualN.<화풍>-ui.json). dir 은 하나 또는 여럿(그림 저장소마다 records/<장수> — 2026-11-12) */
function oldCuts(dirs, card, world) {
  const re = new RegExp('^' + world + '-casual(\\d+)\\.' + STYLE + '-ui\\.json$');
  return dirList(dirs).flatMap(dir => fs.readdirSync(dir).filter(f => re.test(f) && Number(re.exec(f)[1]) !== OWN_N).map(f => {   /* 캐릭터만의 컷(OWN_N)은 묶음 밖 */
    const rec = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    return { n: Number(re.exec(f)[1]), ...C2.repair(T2, { ...rec.scene }, card.g), old: true };
  }));
}
/* 등록된 그 세계의 일상컷 번호 */
function registered(card, world, style = STYLE) {
  const v = (((JSON.parse(read('data/img.json')).img || {})[card.key] || {}).byStyle || {})[style] || {};
  return (((((v.byForm || {})[world] || {}).casual || {}).f) || []).map(f => Number((/_casual(\d+)\.webp$/.exec(f) || [])[1])).filter(n => n && n !== OWN_N);
}
/* 그 세계의 캐릭터만의 컷이 벌써 있나 — 등록부 또는 기록 */
function ownDone(card, world, recDir) {
  const v = (((JSON.parse(read('data/img.json')).img || {})[card.key] || {}).byStyle || {})[STYLE] || {};
  const reg = (((((v.byForm || {})[world] || {}).casual || {}).f) || []).some(f => new RegExp('_casual' + OWN_N + '\\.webp$').test(f));
  return reg || [].concat(recDir || []).some(d => fs.existsSync(path.join(d, `${world}-casual${OWN_N}.${STYLE}-ui.json`)));
}
/* 캐릭터만의 컷 한 걸음 — 표에 내용이 있고 아직 없으면(등록 · 기록) 한 장. 일상 묶음이 다 찬 카드도 이 한 장은 짠다.
   --own-level 로 단계를 내려 다시 짓는다(막혔을 때 — IMAGE_RULES) */
function ownStep(card, world, seed, opt, recDir, worlds, before) {
  if (ownRow(card, world) && (opt['own-level'] || !(ownDone(card, world, recDir)))) {
    /* 같은 카드의 다른 세계와 자세 추천(= 구도)이 같으면 짓지 않는다 — 표를 고친다(2026-11-13 사용자 「세 세계가 같은 구도인 직업컷은 세계마다 다른 자세로」) */
    const same = Object.entries((OWN.cards[card.key] || {}).worlds || {}).filter(([w, r]) => w !== world && r.preset === ownRow(card, world).preset).map(([w]) => w);
    if (same.length) { console.log(`  ${OWN_N} ✗ 캐릭터만의 컷 — ${same.join(' · ')} 세계와 같은 구도(${ownRow(card, world).preset}) · data/casual-own.json 을 고친다 · 건너뜀`); return; }
    const oc = ownCut(card, world, opt['own-level'] || OWN_LEVELS[0], rng((seed ^ 0x51ed270b) >>> 0));
    temperCuts(card.key, [oc], [seed, card.key, world, 'own', 'temper'].join('|'), before || oldCuts(recDir, { ...card, world }, world));   /* 캐릭터만의 컷도 기질 반응(익숙한 일 — familiar) */
    console.log(`  ${OWN_N} ◆ 캐릭터만의 컷 — ${ownRow(card, world).job_ko} · 노출 ${oc.axes.skin_exposure} · ${oc.preset}`);
    if (opt.out) { const out = worlds.length > 1 ? path.join(opt.out, 'plan-' + world) : opt.out; fs.mkdirSync(out, { recursive: true }); const rec = record(card, world, oc);
      rec.own = { job_ko: ownRow(card, world).job_ko, level: oc.axes.skin_exposure, example: !!((OWN.cards[card.key] || {}).example) };
      fs.writeFileSync(path.join(out, `${world}-casual${OWN_N}.${STYLE}-ui.json`), JSON.stringify(rec, null, 1) + '\n'); fs.writeFileSync(path.join(out, `${world}-casual${OWN_N}-prompt.txt`), rec.prompt); }
  } else if (!ownRow(card, world)) console.log(`  ${OWN_N} ◇ 캐릭터만의 컷 — 아직 없음(data/casual-own.json 에 내용이 없다) · 건너뜀`);
}
/* 비어 있는 번호 — 그 화풍의 묶음 크기만큼(새 판 여덟 · 옛 판 일곱). 새 판에 일곱 장을 다 그렸고 그 세계의 새 판 계획 파일(size 8)이 없으면 옛 일곱 장 묶음 — 여덟째를 채우지 않는다(2026-11-30, --slots 로만).
   옛 판 여섯 장을 다 그린 세계는 일곱째 하나(그 앞 꼴 그대로) */
function freeSlots(card, world, want = null, style = STYLE, recDir = null) {
  const taken = new Set(registered(card, world, style)), out = [];
  if (want == null) want = SIZE.wantOf(style, taken, recDir == null ? REPOS.recordDirs(card.key) : recDir, world);
  for (let n = 1; taken.size + out.length < want; n++) if (!taken.has(n)) out.push(n);
  return out;
}
/* 쓴 횟수 — 그림 저장소의 모든 장수 기록에서(그 장수는 빼고): 소품(그 장수의 물건은 빼고) · 장소 · 옷 · 자세 추천 · 자세 · 표정. dir 은 하나 또는 여럿(그림 저장소마다) */
function sceneUsage(dirs, skip) {
  const out = EMPTY_USAGE();
  /* 센 컷 수 — 폴더마다 · 합계(2026-12-17, 신수 공방 read.usage 꼴). 셀 수 없는 칸이라 쓴 횟수 꼴 · mergeUsage 에는 안 섞인다 */
  const byDir = [];
  Object.defineProperty(out, 'byDir', { value: byDir, enumerable: false });
  Object.defineProperty(out, 'cuts', { get: () => byDir.reduce((s, x) => s + x.cuts, 0), enumerable: false });
  const add = (m, k) => { if (k) m[k] = (m[k] || 0) + 1; };
  for (const dir of dirList(dirs)) { const here = { dir, cuts: 0 }; byDir.push(here); for (const k of fs.readdirSync(dir)) {
    if (k === skip || !fs.statSync(path.join(dir, k)).isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(dir, k)).filter(x => SCENE_FILE.test(x))) {   /* 화풍 열쇠에 숫자도(api25 · kr_drawn_rim_dewy_r2 — 2026-11-29 전엔 [a-z_] 라 api25 기록을 못 셌다) */
      let sc; try { sc = JSON.parse(fs.readFileSync(path.join(dir, k, f), 'utf8')).scene; } catch (e) { continue; }
      if (sc) here.cuts++;
      if (sc) { const ek = evKind(sc); if (ek) add(out.evkind, ek); if (sc.event) add(out.event, evFamily(sc.event)); }   /* 사건 · 사건 종류(2026-11-29) — 자유 설계 칸의 종류까지 */
      if (!sc || (sc.ofree && 'ofreeRecent' in sc)) continue;   /* 자유 설계 컷(2026-11-11 꼴)의 장면 값은 그림자 — 그리지 않았다 */
      const u = C2.use(T2, sc.use);
      if (u && u.prop !== 'signature') { add(out.prop, u.prop); add(out.use, sc.use); }
      add(out.time, sc.time); add(out.light, sc.light); add(out.weather, sc.weather); if (sc.posture) add(out.combo, comboKey(sc)); add(out.moment, sc.moment);   /* 시간대 · 빛 · 날씨(2026-11-18 A — 전체 기록 비율) */
      add(out.place, sc.place); add(out.item, sc.item); add(out.preset, sc.preset); add(out.posture, sc.posture); add(out.expr, sc.expr); add(out.ofam, sc.ofam);
      if (sc.preset && sc.place) add(out.path, pathKey(sc.preset, sc.place));
      /* 보조 축 · 방향형 자세 짝 · 장소 조각(2026-12-19 일상컷 반복 줄이기) — 축마다 값 · 그 장소에서 · 그 자세 꼴에서(판이 적힌 컷의 none 축 「없음」 도), 장소|조각 글 */
      if (sc.posture) add(out.pose, poseKey(sc));
      add(out.spot, sc.spot); add(out.depth, sc.depth); add(out.view, sc.view); const shape = shapeOfCut(sc); add(out.shape, shape);
      for (const [ax, rule] of Object.entries(AUX_AXES)) { const v = sc[ax] || (sc.vary && rule.none ? AUX_NONE : ''); if (!v) continue; add(out.aux, ax + '@' + sc.place + '=' + v); if (shape) add(out.aux, ax + '#' + shape + '=' + v); }
      if (sc.placeParts && sc.place) { if (sc.placeParts.layout) add(out.parts, sc.place + '|' + sc.placeParts.layout); (sc.placeParts.details || []).forEach(d => add(out.parts, sc.place + '|' + d)); }
    }
  } }
  return out;
}
const propUsage = (dir, skip) => sceneUsage(dir, skip).prop;
/* 보조 축 한 마디(2026-12-19) — 날씨 · 빛 · 깊이 · 화면 자리 · 시점 · 순간 */
const auxText = c => { const ko = (kind, k) => k ? ((by(tree2[kind] || [], k) || {}).ko || k) : ''; const x = [['weather', '날씨'], ['light', '빛'], ['depth', '깊이'], ['spot', '자리'], ['view', '시점'], ['moments', '순간', 'moment']].map(([kind, nm, f]) => { const v = ko(kind, c[f || kind]); return v ? nm + ' ' + v : ''; }).filter(Boolean); return x.length ? ' · ' + x.join(' · ') : ''; };
function line(c) {
  const p = C2.place(T2, c.place) || {}, f = CT.family(tree, c.ofam) || {}, it = CT.item(tree, c.ofam, c.item), u = C2.use(T2, c.use), pr = by(tree2.presets, c.preset);
  const ko = (list, k) => (by(list, k) || {}).ko || k || '—', hand = k => k === 'prop' ? '소품' : ko(tree2.hands, k);
  return `${c.old ? '  (있음)' : '  '} ${c.n} ${requiredType(c) ? '★' : ' '}${C2.awkward(T2, c.ofam, c.place).length ? '⚠' : ' '} ${(CT.era(tree, c.era) || {}).ko} · ${p.ko} · ${f.ko}${it ? '(' + it.ko + ')' : ''} │ ${pr ? pr.ko : '—'} │ ` +
    `${ko(tree2.postures, c.posture)} · ${c.frame} ${c.aspect || '2:3'} · ${ko(tree2.body, c.body)} · ${ko(tree2.head, c.head)} · 오른손 ${hand(c.right)} · 왼손 ${hand(c.left)}${u ? ' · ' + ko(tree2.props, u.prop) + ' ' + u.ko : ''}${c.legs ? ' · ' + ko(tree2.legs, c.legs) : ''}${c.gaze ? ' · 시선 ' + ko(tree2.gaze, c.gaze) : ''}${c.color ? ' · 옷 색 ' + ko(T.CASUAL.colors, c.color) + (c.shade ? '(' + ko(P.shadesOf(c.color), c.shade) + ')' : '') : ''}${c.wcol ? ' · 세계컷 색' : ''}${c.situ ? ' · 상황 ' + ko(T.CASUAL.situations, c.situ) : ''}${requiredType(c) === 'cosplay' ? ' · 코스프레 ' + cosplayKo(c) : ''}${c.ofree ? (c.ofreeFamily ? ` · 갈래 자유(장면 자유 설계 — ${c.ofreeFamily} + ${c.ofreeSitu === 'free' ? '상황 자유' : '상황 ' + ko(T.CASUAL.situations, c.ofreeSitu)})` : ' · 옷 자유(장면 자유 설계)') : ''}${c.event ? ' · 사건 ' + ((evRow(c.event) || {}).ko || c.event) : ''}${c.evkind ? ' · 사건 종류 ' + ko(tree2.event_kinds, c.evkind) : ''}${c.vary ? auxText(c) : ''}${c.staging ? ' · 방향형(손 · 다리는 모델)' : ''}${c.placeParts ? ' · 장소 조각 ' + [c.placeParts.layout, ...(c.placeParts.details || [])].filter(Boolean).length : ''}${c.reaction ? ' · 기질 ' + c.reaction.sit + ' · ' + (c.reaction.lead === 'second' ? '둘째' : '기본') + ' — ' + c.reaction.ko : ''}`;
}

/* 게임 코스프레 한 줄(한국어) — 게임 · 캐릭터(1회차는 「고르기」) · 재단 · 회차 */
function cosplayKo(c) {
  const cs = c.cosplay || {}, src = cosSourceOf(cs), L = COS_LISTS[src], gm = L.games.find(x => x.key === cs.game) || {}, cut = L.cuts.find(x => x.key === String(c.item || '').replace(/^gcm?_/, '').split('__')[0]) || {};
  const who = gm.many ? (cs.character ? cs.character + (cs.round === 2 ? '(2회차)' : '(정해 둠)') : '고르기(옛 1회차 pick — 그리는 쪽이 채운다' + (cs.again ? ', 없으면 ' + cs.again.character + '(2회차)' : '') + ')') : gm.character_ko || cs.character;
  return `${src === 'anime' ? '애니 · 만화 ' : '게임 '}${gm.ko || cs.game} · ${who}${cosModest(cs) ? ' · 수위 낮춤' : ''} · ${cut.ko || '?'}${cs.outfit ? ' / ' + cs.outfit.ko : ''} · ${cs.round || 1}회차`;
}
/* 이번에 다시 짜는 칸의 예약은 쓴 것에서 뺀다(그 칸을 새로 정하니까) — 카드 · 세계 · 화풍 · 번호 */
const ownReserved = (rows, card, world, ns, style = STYLE) => rows.filter(r => !(r.reserved && r.card === card && r.world === world && (r.style || style) === style && ns.includes(r.n)));
/* ══ 옛 계획 다시 짜기(2026-11-16 사용자 「응 그래」 — 캐릭터를 계획기가 정한다) ══
   계획 파일 하나(plan.json · 그림 저장소 records/<장수>/<세계>-casual-plan.json · -replan.json)에서 아직 안 그린 게임 코스프레 칸(그 화풍의 기록이 없는 번호)의
   cosplay(와 재단 = 옷 gc_<재단>)만 pickCosplay 로 다시 정한다 — 장소 · 자세 · 구도 같은 다른 칸은 그대로, 재단은 그 장소가 받는 것만(물가면 수영복 재단).
   계획 파일을 고쳐 쓰고(recosplay 칸에 전 · 후), 지시문 · 기록은 --out(없고 계획 파일이 plan.json 이면 그 폴더)에 <세계>-casualN.<화풍>-ui.json · -prompt.txt 로 */
function recosplay(card, planFile, { used = [], seed = Date.now() % 1e9, recDir = [], out = '', write = true } = {}) {
  const doc = JSON.parse(fs.readFileSync(planFile, 'utf8')), world = doc.world, style = doc.style || STYLE;
  if (doc.card && doc.card !== card.key) throw new Error(planFile + ' 는 ' + doc.card + ' 의 계획이다');
  if (style !== STYLE) throw new Error(planFile + ' 의 화풍은 ' + style + ' — --style ' + style + ' 로');
  card.world = world; card.g.world = world;
  const drawnN = n => [].concat(recDir).some(d => fs.existsSync(path.join(d, `${world}-casual${n}.${style}-ui.json`)));
  const todo = (doc.cuts || []).filter(c => c.cosplay && requiredType(c) === 'cosplay' && !drawnN(c.n));
  const pool = ownReserved(used, card.key, world, todo.map(c => c.n), style), rnd = rng(seed >>> 0), changed = [];
  for (const c of todo) {
    /* 재단 → 옷(2026-12-07) — 옛 gc_<재단> · gcm_<재단> 옷은 legacy 라 choices 에서 빠진다. 그 재단의 의상 후보(gc_<재단>__…)가 칸에 하나라도 들어가면 그 재단을 받고, 후보는 칸에 드는 것만 */
    const items = C2.choices(T2, c, 'item', card.g), candOf = k => items.some(i => i.startsWith('gc_' + k + '__') || i.startsWith('gcm_' + k + '__'));
    const cutOk = k => cosCutOk(k, c.place) && (items.includes('gc_' + k) || items.includes('gcm_' + k) || candOf(k));
    const cos = pickCosplay(pool, rnd, cutOk, cosSourceOf(c.cosplay), o => items.includes(o.key));
    if (!cos) throw new Error(`칸 ${c.n}: 장소 ${c.place} 에서 고를 코스프레가 없다(목록이 다 찼다)`);
    const next = { ...c, item: cosItem(cos), cosplay: cos };
    const errs = check([next], card, [], []).filter(e => /코스프레|트리에서 못 고른다/.test(e) && !/컷이 없다/.test(e));
    if (errs.length) throw new Error(errs.join(' · '));
    changed.push({ n: c.n, from: { ...c.cosplay, item: c.item }, to: { ...cos } });
    Object.assign(c, next);
    pool.push({ game: cos.game, character: cos.character, ...(cos.outfit ? { outfit: cos.outfit } : {}), cut: cos.cut, source: cos.source, card: card.key, world });
  }
  if (changed.length) {
    doc.required = String(doc.required || '').replace(/cosplay:[^ ]+/g, () => { const c = (doc.cuts || []).find(x => x.cosplay && requiredType(x) === 'cosplay'); return c ? 'cosplay:' + c.cosplay.game + '/' + String(c.item).replace(/^gcm?_/, '').split('__')[0] : ''; });
    doc.recosplay = [...(doc.recosplay || []), { at: new Date().toISOString(), seed, rule: '2026-11-16 계획기가 캐릭터를 정한다(쓴 것 = 그린 기록 + 예약)', cuts: changed }];
  }
  if (write && changed.length) {
    fs.writeFileSync(planFile, JSON.stringify(doc, null, 1) + '\n');
    const dir = out || (path.basename(planFile) === 'plan.json' ? path.dirname(planFile) : '');
    if (dir) {
      fs.mkdirSync(dir, { recursive: true });
      for (const ch of changed) {
        const c = doc.cuts.find(x => x.n === ch.n), rec = record(card, world, c);
        fs.writeFileSync(path.join(dir, `${world}-casual${c.n}.${STYLE}-ui.json`), JSON.stringify(rec, null, 1) + '\n');
        fs.writeFileSync(path.join(dir, `${world}-casual${c.n}-prompt.txt`), rec.prompt);
        const agf = path.join(dir, `${world}-casual${c.n}-again-prompt.txt`), ag = againScene(c);
        if (ag) fs.writeFileSync(agf, record(card, world, ag).prompt); else if (fs.existsSync(agf)) fs.rmSync(agf);   /* 옛 pick 칸의 2회차 몫 지시문은 뗀다 */
      }
    }
    return { doc, changed, dir };
  }
  return { doc, changed, dir: '' };
}
/* 그림 저장소에서 「계획은 있는데 아직 안 그린 pick 칸」 — [{ card, world, style, n, game, cut, file }]. dirs 는 records 폴더들(기본 이 공방 그림 저장소 모두) */
function recosplayList(dirs = REPOS.recordDirs()) {
  const out = [], seen = new Set();
  for (const top of [].concat(dirs).filter(d => fs.existsSync(d))) for (const k of fs.readdirSync(top)) {
    const d = path.join(top, k); if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d).filter(x => /\.json$/.test(x) && !/-ui\.json$/.test(x))) {
      let t; try { t = fs.readFileSync(path.join(d, f), 'utf8'); } catch (e) { continue; }
      if (t.indexOf('"cosplay"') < 0) continue;
      let doc; try { doc = JSON.parse(t); } catch (e) { continue; }
      if (!doc.card || !Array.isArray(doc.cuts)) continue;
      const style = doc.style || STYLE;
      for (const c of doc.cuts) {
        const cs = c.cosplay || {}, gm = GC.games.find(g => g.key === cs.game);
        if (!gm || !gm.many || String(cs.character || '').trim()) continue;
        const drawnAt = [].concat(dirs).some(x => fs.existsSync(path.join(x, doc.card, `${doc.world}-casual${c.n}.${style}-ui.json`)));
        const sk = [doc.card, doc.world, style, c.n].join('|');
        if (drawnAt || seen.has(sk)) continue; seen.add(sk);
        out.push({ card: doc.card, world: doc.world, style, n: c.n, game: cs.game, cut: cs.cut || String(c.item || '').replace(/^gcm?_/, '').split('__')[0], file: path.relative(path.join(ROOT, '..'), path.join(d, f)) });
      }
    }
  }
  return out;
}
const FLAGS = new Set(['fresh', 'recosplay-list']);
/* 다른 세계의 컷 — --records 를 어디로 주든 그림 저장소의 그 카드 기록 · 계획 폴더(--out, plan-<세계>)까지 합친다. 같은 번호는 앞 폴더 것
   (2026-12-09 사용자 「중복 조사」 — 신수 공방에서 --records 로 준 폴더에 다른 세계 기록이 없어 같은 카드 다른 세계가 같은 추천을 다시 골랐다. 이 공방 새 판도 같은 꼴) */
function otherWorldCuts(dirs, card, w) {
  const seen = new Map();
  for (const d of dirs) for (const c of oldCuts([d], { ...card, world: w }, w)) if (!seen.has(c.n)) seen.set(c.n, c);
  return [...seen.values()];
}
/* 아직 안 그린 다른 카드 계획(2026-12-09 — 여러 카드를 이어 짜면 다 같은 쓴 횟수를 보고 「가장 덜 쓴」 추천 · 옷으로 몰렸다).
   계획 폴더 뿌리(기본 pack/ · --out 의 두 칸 위, --pending 으로 바꾼다 · none)를 네 칸까지 훑어 이 화풍 계획 기록 가운데 그림 저장소에 같은 장면으로 없는 것을 쓴 횟수에 더한다. 지금 짜는 카드는 뺀다 */
const PEND_RE = /^(.+)-casual(\d+)\.([a-z0-9_]+)-ui\.json$/;
function pendingRoots(opt) {
  if (opt.pending === 'none' || opt.usage === 'none') return [];
  if (opt.pending) return String(opt.pending).split(',').filter(Boolean).map(d => path.resolve(d));
  const bad = new Set(['/', path.resolve(os.homedir()), path.resolve(ROOT, '..')]), out = [path.join(ROOT, 'pack')];
  if (opt.out) out.push(path.dirname(path.dirname(path.resolve(opt.out))));
  return [...new Set(out)].filter(d => !bad.has(d) && !path.resolve(ROOT).startsWith(d + path.sep) && fs.existsSync(d));
}
function pendingPlans(roots, key, imgRoots) {
  const got = new Map(), same = (a, b) => ['place', 'preset', 'item', 'posture'].every(k => (a[k] || '') === (b[k] || ''));
  const walk = (d, depth) => {
    let es; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of es) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) { if (depth < 4 && !['.git', 'node_modules', 'img', 'history'].includes(e.name)) walk(f, depth + 1); continue; }
      const m = PEND_RE.exec(e.name); if (!m || m[3] !== STYLE) continue;
      let r; try { r = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (err) { continue; }
      if (!r || !r.scene || !r.card || r.card === key) continue;
      if (imgRoots.some(root => { try { return same(JSON.parse(fs.readFileSync(path.join(root, r.card, e.name), 'utf8')).scene || {}, r.scene); } catch (err) { return false; } })) continue;   /* 그렸다 — 기록이 센다 */
      const pk = r.card + '|' + m[1] + '|' + Number(m[2]), t = fs.statSync(f).mtimeMs, was = got.get(pk);
      if (!was || t > was.t) got.set(pk, { t, f, card: r.card, name: e.name });
    }
  };
  for (const r of roots) walk(r, 0);
  return [...got.values()];
}
/* 안 그린 계획의 쓴 횟수 — 임시 폴더에 <카드>/<기록> 꼴로 두고 sceneUsage 로 센 뒤 더한다 */
function pendingUsage(pend, key) {
  if (!pend.length) return null;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'casual-pending-'));
  try {
    for (const x of pend) { fs.mkdirSync(path.join(tmp, x.card), { recursive: true }); fs.copyFileSync(x.f, path.join(tmp, x.card, x.name)); }
    return sceneUsage([tmp], key);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
const mergeUsage = (a, b) => { if (b) for (const k of Object.keys(b)) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) { a[k] = a[k] || {}; for (const [x, n] of Object.entries(b[k])) a[k][x] = (a[k][x] || 0) + n; } return a; };

function main(argv) {
  if (argv[0] === '--recosplay-list') {
    const list = recosplayList();
    for (const x of list) console.log(`  ${x.card} · ${x.world} · ${x.n} — ${(GC.games.find(g => g.key === x.game) || {}).ko || x.game} · ${(GC.cuts.find(c => c.key === x.cut) || {}).ko || x.cut} · ${x.style} · ${x.file}`);
    console.log(list.length ? `계획은 있는데 아직 안 그린 pick 칸 ${list.length} — 다시 짜려면 node tools/casual-plan.cjs <장수> --recosplay <계획 파일> [--out 폴더]` : '계획은 있는데 아직 안 그린 pick 칸 — 없음');
    return 0;
  }
  const key = argv[0], opt = {};
  for (let i = 1; i < argv.length; i++) { const k = argv[i].replace(/^--/, ''); opt[k] = FLAGS.has(k) ? true : argv[++i]; }   /* --fresh 는 값 없이 */
  let card;
  try { card = cardOf(key); } catch (e) { console.error(e.message + '\n' + fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 20).join('\n')); return 2; }
  /* 그 장수의 기록 — 받아 둔 그림 저장소 모두(2026-11-12 둘째 저장소 — 옛 기록은 sam-atelier-img, 새 기록은 sam-atelier-img-2) */
  const recDir = opt.records ? [opt.records] : REPOS.recordDirs(key);
  /* 다른 세계의 컷(그리고 --fresh 면 같은 세계의 옛 묶음까지) — 장면을 돌려쓰지 않게 겹침만 본다 */
  const allOld = w => oldCuts(recDir, { ...card, world: w }, w);
  if (opt.recosplay) {   /* 옛 계획 다시 짜기(2026-11-16) */
    cosplayReposOk(opt); const used = cosplayUsage(opt['cosplay-usage'] === 'none' ? [] : opt['cosplay-usage'] ? opt['cosplay-usage'].split(',') : null);
    const seed = Number(opt.seed || Date.now() % 1e9), res = recosplay(card, opt.recosplay, { used, seed, recDir, out: opt.out || '' });
    if (!res.changed.length) { console.log(`${key} ${res.doc.world} — ${opt.recosplay} 에 아직 안 그린 게임 코스프레 칸이 없다 · 그대로`); return 0; }
    for (const ch of res.changed) console.log(`  ${ch.n} ${cosplayKo({ item: ch.from.item, cosplay: ch.from })} → ${cosplayKo({ item: cosItem(ch.to), cosplay: ch.to })}`);
    console.log(`→ ${opt.recosplay}${res.dir ? ' · 지시문 ' + res.dir : ' (지시문은 --out 폴더에 — 그림 저장소 records 엔 쓰지 않는다)'} · seed ${seed}`);
    return 0;
  }
  if (opt.check) {
    const world = opt.world; card.world = world;
    if (!card.worlds.includes(world)) { console.error(`${key} 는 ${card.worlds.join(' · ')} 에 산다 — --world 로 하나`); return 2; }
    /* --from N: 옛 묶음 뒤에 더한 새 묶음(N 번부터)만 묶음으로 보고, 옛 묶음은 겹침에만 넣는다 */
    const from = Number(opt.from || 0), all = oldCuts(opt.check, card, world);
    const cuts = all.filter(c => c.n >= from), others = [...all.filter(c => c.n < from), ...card.worlds.filter(w => w !== world).flatMap(w => oldCuts(opt.check, { ...card, world: w }, w))];
    for (const c of cuts.sort((a, b) => a.n - b.n)) console.log(line(c));
    const errs = cuts.length ? check(cuts.map(c => ({ ...c, old: false })), card, [], others) : [`${world} 일상컷 기록이 없다 — 폴더 · --from 을 확인`];
    for (const e of errs) console.log('  X ' + e);
    console.log(errs.length ? `일상컷 묶음 ${errs.length} 가지 걸림` : `일상컷 묶음 통과 — ${cuts.length} 장`);
    return errs.length ? 1 : 0;
  }
  const worlds = opt.world === 'all' ? card.worlds : [opt.world];
  if (!worlds.every(w => card.worlds.includes(w))) { console.error(`${key} 는 ${card.worlds.join(' · ')} 에 산다 — --world 로 하나 또는 all`); return 2; }
  const fresh = 'fresh' in opt, seed0 = Number(opt.seed || Date.now() % 1e9);
  /* 쓴 횟수를 셀 기록 — 기본은 그림 저장소 다섯의 records(없는 것도 목록에 남겨 아래에서 멈춘다 — 2026-12-17 전엔 REPOS.recordDirs() 가 없는 저장소를 조용히 빼고 짰다) */
  const usageDir = opt.usage === 'none' ? [] : opt.usage ? opt.usage.split(',').filter(Boolean) : REPOS.REPOS.map(r => path.join(REPOS.sib(r), 'records'));
  /* 그림 저장소 기록이 없으면 멈춘다(2026-12-09) — 2026-12-17 하나라도 없거나 · 일상컷 기록 꼴이 하나도 없는 폴더(사본 · 요약 · 색인)거나 · 저장소 이름이 일부만이면 멈춘다. 일부러 비우려면 --usage none */
  if (opt.usage !== 'none') { const errs = readGaps(usageDir, sceneFiles, '쓴 횟수 기록(--usage)', '--usage'); if (errs.length) { for (const e of errs) console.error(e); return 2; } }
  /* 쓴 횟수는 한 번만 센다(세계마다 같은 답 — 다시 읽지 않는다). 센 컷이 0 이면 멈춘다(그 장수 기록뿐인 폴더 따위) */
  const baseUsage = sceneUsage(usageDir, key);
  if (opt.usage !== 'none' && !baseUsage.cuts) { console.error(`쓴 횟수 기록(--usage) — 다른 장수 일상컷을 하나도 못 셌다(${usageDir.join(' · ')}) — 그림 저장소 다섯의 records 를 받고 기본값으로 다시. 일부러 비우려면 --usage none`); return 2; }
  const rel = d => path.relative(path.join(ROOT, '..'), path.resolve(d)) || '.';
  const usageRead = opt.usage === 'none' ? 'none' : { dirs: baseUsage.byDir.map(x => ({ dir: rel(x.dir), cuts: x.cuts })), cuts: baseUsage.cuts };   /* plan.json read.usage — 읽은 폴더 · 폴더마다 센 컷 · 합계(신수 공방 꼴, 2026-12-17) */
  const extra = (opt.others || '').split(',').filter(Boolean).flatMap(f => JSON.parse(fs.readFileSync(f, 'utf8')).cuts || []);
  const roots = pendingRoots(opt), pend = usageDir.length ? pendingPlans(roots, key, REPOS.recordDirs()) : [], pendU = pendingUsage(pend, key);
  const readDirs = w => [...new Set([...[].concat(recDir), ...REPOS.recordDirs(key), ...(opt.out ? [path.resolve(opt.out), path.join(path.resolve(opt.out), 'plan-' + w)] : [])])];
  const planned = [];
  /* 게임 코스프레 쓴 기록 — 세 공방 그림 저장소(2026-11-15). 이번에 짠 세계 · --others 계획의 것도 더한다(같은 게임 · 재단이 한 번에 겹치지 않게) */
  try { cosplayReposOk(opt); } catch (e) { console.error(e.message); return 2; }
  const cosDirs = opt['cosplay-usage'] === 'none' ? [] : opt['cosplay-usage'] ? opt['cosplay-usage'].split(',').filter(Boolean) : cosplayDirs();
  const cosUsed = cosplayUsage(cosDirs);
  /* plan.json read.cosplay — 읽은 폴더 · 폴더마다 일상컷 기록 수 · 거기서 센 코스프레 줄(그린 것 · 안 그린 계획의 예약) · 합계(2026-12-17) */
  const cosRead = !cosDirs.length ? 'none' : (() => {
    const rows = d => { const r = rel(d) + path.sep; return cosUsed.filter(x => String(x.at || '').startsWith(r)); };
    const dirs = cosDirs.map(d => { const rs = rows(d); return { dir: rel(d), cuts: recordFiles(d), cosplay: rs.filter(x => !x.reserved).length, reserved: rs.filter(x => x.reserved).length }; });
    return { dirs, cuts: dirs.reduce((s, x) => s + x.cuts, 0), cosplay: cosUsed.filter(x => !x.reserved).length, reserved: cosUsed.filter(x => x.reserved).length };
  })();
  extra.filter(c => c.cosplay).forEach(c => cosUsed.push({ ...c.cosplay, cut: String(c.item || '').replace(/^gcm?_/, '').split('__')[0] || c.cosplay.cut, source: cosSourceOf(c.cosplay) }));
  /* 옷 색 shade 쓴 수(2026-11-16) — 코스프레와 같은 곳(그린 기록 + 예약) + --others 계획 + 이번 배치의 앞 세계 */
  const shadeUsed = shadeUsage(opt['cosplay-usage'] === 'none' ? [] : opt['cosplay-usage'] ? opt['cosplay-usage'].split(',') : null);
  const useShade = c => { if (c.shade) shadeUsed[c.shade] = (shadeUsed[c.shade] || 0) + 1; };
  extra.forEach(useShade);
  for (const world of worlds) {
    card.world = world;
    const mine = allOld(world), taken = Math.max(0, ...mine.map(c => c.n), ...registered(card, world));
    /* --fresh: 옛 묶음은 그대로 두고 그 뒤 번호로 새 여섯 장(사용자 2026-11-02 「대체하는건 아니고, 추가로」) */
    const slots = opt.slots ? opt.slots.split(',').map(Number) : fresh ? Array.from({ length: SET_N }, (_, i) => taken + 1 + i) : freeSlots(card, world, null, STYLE, recDir);
    if (!slots.length) { const k = registered(card, world).length; console.log(`${key} ${world} — 일상컷이 벌써 ${k} 장이다${k < SET_N ? `(옛 ${k} 장 묶음 — 그대로. 여덟째를 더하려면 --slots ${k + 1})` : ''}`); ownStep(card, world, seed0 + worlds.indexOf(world), opt, recDir, worlds); continue; }
    /* (옛 판 여섯 장을 다 그린 세계면 일곱째 — 갈래 자유 컷 — 하나만 짜인다) */
    const old = fresh ? [] : mine.filter(c => !slots.includes(c.n));
    { const lost = registered(card, world).filter(n => !mine.some(c => c.n === n)); if (lost.length && !fresh) console.log(`  ! ${world} 등록된 일상컷 ${lost.join(',')} 의 기록이 ${recDir.join(' · ') || '그림 저장소 records/' + key} 에 없다 — 그림 저장소를 pull 한 뒤 다시(기록 없이는 필수 갈래 · 자유 설계 칸을 셀 수 없다)`); }
    const others = [...card.worlds.filter(w => w !== world).flatMap(w => otherWorldCuts(readDirs(w), card, w)), ...(fresh ? mine : []), ...extra, ...planned];
    const seed = seed0 + worlds.indexOf(world);
    const res = plan(card, slots, old, { seed, required: opt.required || '', usage: mergeUsage(structuredClone(baseUsage), pendU), others, recent: recentScenes(usageDir), often: freeOften(usageDir), cosplayUsed: ownReserved(cosUsed, key, world, slots), shadeUsed });   /* 다시 짜는 칸의 옛 예약은 빼고 */
    planned.push(...res.cuts);
    res.cuts.filter(c => c.cosplay).forEach(c => cosUsed.push({ game: c.cosplay.game, character: c.cosplay.character, outfit: c.cosplay.outfit, cut: String(c.item).replace(/^gcm?_/, '').split('__')[0], source: cosSourceOf(c.cosplay), card: key, world }));   /* card — 다음 세계의 출처 번갈아(2026-12-01) */
    res.cuts.forEach(useShade);
    console.log(`${key} ${world} 일상컷 묶음 — 칸 ${slots.join(',')} · 정해 둔 갈래 ${res.required} · 시도 ${res.attempt}${res.loose ? '(막힘 풀기 셋째 판 — 비슷한 장소 · 같은 자세 꼴 · 쏠림 상한을 풀고)' : res.prune ? '(막힘 풀기 — 쓴 고를 거리를 처음부터 빼고)' : ''} · seed ${seed}${fresh ? ' · 새 묶음(옛 묶음과 겹치지 않게)' : ''}`);
    for (const c of [...old, ...res.cuts].sort((a, b) => a.n - b.n)) console.log(line(c));
    if (opt.out) {
      const out = worlds.length > 1 ? path.join(opt.out, 'plan-' + world) : opt.out;
      fs.mkdirSync(out, { recursive: true });
      for (const c of res.cuts) {
        const rec = record(card, world, c);
        fs.writeFileSync(path.join(out, `${world}-casual${c.n}.${STYLE}-ui.json`), JSON.stringify(rec, null, 1) + '\n');
        fs.writeFileSync(path.join(out, `${world}-casual${c.n}-prompt.txt`), rec.prompt);
        const ag = againScene(c); if (ag) fs.writeFileSync(path.join(out, `${world}-casual${c.n}-again-prompt.txt`), record(card, world, ag).prompt);   /* 코스프레 1회차의 2회차 몫 */
      }
      fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify({ card: key, world, seed, tree: 2, style: STYLE, size: SET_N, required: res.required, slots, fresh, cosplayRead: opt['cosplay-usage'] || COSPLAY_REPOS.join(','),
        read: { otherWorlds: Object.fromEntries(card.worlds.filter(w => w !== world).map(w => [w, otherWorldCuts(readDirs(w), card, w).length])), usage: usageRead, cosplay: cosRead, pending: { roots: roots.map(d => path.relative(path.join(ROOT, '..'), d) || '.'), cuts: pend.length } },   /* 무엇을 읽고 짰나(2026-12-09 · 2026-12-17 usage · cosplay — 폴더마다 센 수) */
        cuts: res.cuts }, null, 1) + '\n');
      console.log('→ ' + out);
    }
    ownStep(card, world, seed, opt, recDir, worlds, [...old, ...res.cuts]);
  }
  return 0;
}
module.exports = { PARTS, PARTS_FROM, partsOf, partize, partNeeds, partBag, partWords, partsEcho, FEAT_RE, wordCount, STG, STAGING, stageable, stageCombos, stagize, poseKey, gearCareCut, VARY, VAR, SIMILAR, placeSibs, looksSame, shapeKey, shapeOfCut, SHAPE_OF, SHAPE_MEMBERS, BIAS, CAPS, varyRoom, sibPlaceW, sibShapeW, auxize, auxClash, auxClashFree, auxCands, auxKept, AUX_AXES, AUX_AVOID, AUX_NONE, worldize, worldPick, worldColor, worldOk, wcolOk, worldKind, WCOL_N, reposeEvents, temperCuts, TM, freeScenes, oftenMotifs, freeOften, OFTEN_N, OFTEN_MIN, OFTEN_MAX, AC, COS_LISTS, cosListOf, cosGame, cosSourceOf, cutsFor, cosChar, cosModest, adultCos, cosItem, chooseCut, COVER_RATE, COVER_WEIGHT, COVERED, cosplaySource, MODEST_EXPOSURE, actTier, actFits, ACT_ITEM_RATE, ACT_FAM_RATE, CLOSE_EVENT_FRAMES, CLOSE_EVENT_MAX, reqLike, isCosplayCut, isCloseEvent, evCosplayOk, SITU_MOMENT_RATE, MOMENT_MAX, momentNotSitu, momentize, CASUAL_N_OLD, SET_N, SIZE, nOf, charEventPossible, TYPE_EVENT_MIN, eventize, eventAmbient, evRow, evKind, evFamily, evWorldOk, evElig, subjectOf, EVENT_MIN, EVENT_N, EVENT_TOTAL, REQ_EVENT_MAX, TYPE_EVENT_MAX, EVENT_FRAMES, EXPR_EVENT_SKIP, refVariant, designFor, aspectOf, cosplayReposOk, readGaps, recordFiles, sceneFiles, recosplay, recosplayList, planCosplay, recordKeyOf, CHAR_WEIGHT, cosplayUsage, cosplayRow, cosplayTally, pickCosplay, cosplayAgain, withAgain, againScene, cosCutOk, SITU_RATE, cosplayPaths, cosplayDirs, COSPLAY_REPOS, GC, COS_FAM, refFree, ownCut, ownRow, OWN_N, OWN_LEVELS, ambient, POSE_WEIGHT, cardOf, plan, colorize, MULTI, SINGLE, shadeize, shadeUsage, SHADE_KEYS, denierize, situate, freeOutfit, recentize, recentScenes, sceneEn, blockScene, SITUS, DENIERS, outfitEn, COLORS, check, record, recordRel, oldCuts, freeSlots, registered, requiredType, propUsage, sceneUsage, CASUAL_N, STYLE, WEIGHT_UNUSED, EXPOSE_TYPES };
if (require.main === module) process.exit(main(process.argv.slice(2)));
