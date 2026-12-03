#!/usr/bin/env node
/* GPT 세션에 맡길 설계 주문 — 그림 저장소 free/<장수>/ 에 올려 두면 ChatGPT 세션이 git 에서 읽고 지시문만 써서 같은 자리에 올린다.
   그림은 API 생성 탭(api.html)이 그 글로 그린다(사용자 2026-11-09 「gpt 세션에서도 내 git 읽을 수 있으니까 git에 올려놓고 추론 해달라고 부탁해도 되겠네. 이미지 생성은 api 로 하고」 → 「응 만들어줘」).

   node tools/free-brief.cjs <장수> [--style api25_r2 — 기본 style.json api] [--plan <계획 plan.json> …] [--img ../sam-atelier-img] [--force]
     세계 그림 — 사는 세계마다 <세계>.<화풍>-brief.txt(GPT 자유 설계 주문, lib/prompt-sam.js buildWorldFree). GPT 가 두 장 — 우리 설계 지시문의 표시한 칸만 채운다(칸 채우기, 2026-11-18 — tools/world-fill-check.cjs 가 본다) — <세계>.<화풍>-gpt1.txt · -gpt2.txt
       (2026-11-29 — 우리 설계는 세계마다 1안 · 2안 둘, GPT 설계는 둘 다와 다르게. 세계 그림 여섯 장 중 5 · 6번)
     일상컷 자유 설계 — --plan 의 옷 자유 · 갈래 자유 컷(ofree)마다 <세계>-casualN.<화풍>-brief.txt(그 컷 지시문 + 「FREE DESIGN 덩어리만 채워라」 — lib/prompt-spec.js FREE_DESIGN.ask,
       2026-11-11 장소 · 활동 · 자세 · 구도 · 의상 자유). GPT 가 한 장 — <세계>-casualN.<화풍>-gpt1.txt(채운 지시문 전체)
     free/outfit-catalog.md — 우리 옷 목록(옷 자유가 「없는 옷」 을 짓게, tools/prompt-pack.cjs 와 같은 꼴)
     free/<장수>/REQUEST.md — GPT 세션에 그대로 붙여 넣을 부탁 글(읽을 파일 · 쓸 파일 이름 · 규칙)
   이미 있는 주문은 덮지 않는다(--force 면 덮는다). GPT 가 쓴 -gpt*.txt 는 절대 건드리지 않는다. 올리기는 그림 저장소에서 일반 push.
   주문 자리는 첫 그림 저장소 sam-atelier-img 그대로다 — 2026-11-12 둘째 저장소(sam-atelier-img-2)를 열어 새 그림은 그쪽이지만 설계 주문(자동화 상태)은 옮기지 않는다
   (api.html 이 그 주소에서 불러온다, tools/img-repos.cjs 의 STATE). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { window: {}, console }; vm.createContext(ctx);
for (const f of ['lib/prompt-spec.js', 'lib/look-spec.js', 'lib/casual-tree.js', 'lib/casual-tree-v2.js', 'lib/prompt-sam.js']) vm.runInContext(read(f), ctx);
/* 기질(2026-12-03, lib/temper.js — 네 공방 같은 사본) — 생성기 화면과 같은 지시문(세계컷 기본 자세 · 계획의 일상 반응). 계획기 · 묶음 도구 · API 도구 · GPT 칸 채우기 검사가 같은 글을 보게 */
vm.runInContext(read('lib/temper.js'), ctx); ctx.window.AtelierTemper.use({ table: JSON.parse(read('data/temper.json')), cast: JSON.parse(read('data/temper-cast.json')) });
const P = ctx.window.AtelierPrompt, T = ctx.window.AtelierSpec;
const D = JSON.parse(read('data/sam-design.json')), S = JSON.parse(read('data/style.json'));
const tree = JSON.parse(read('data/casual-tree.json')), tree2 = JSON.parse(read('data/casual-tree-v2.json'));
const CASUAL_ASK = T.FREE_DESIGN.ask + ' Our outfit catalog is free/outfit-catalog.md.';   /* 2026-11-11 — 자유 설계 덩어리만 채운다(전엔 Outfit 줄만) */
const WORLD_ASK = "Do not draw. Reply with only the filled prompts (the SUMMARY line, then our prompt with only the marked parts filled), in English, nothing else.";   /* 칸 채우기(2026-11-18) */

function args(a) {
  const o = { plans: [], style: S.api || 'api25', img: require('./img-repos.cjs').statePath(), force: false };
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--style') o.style = a[++i]; else if (a[i] === '--plan') o.plans.push(a[++i]); else if (a[i] === '--img') o.img = a[++i]; else if (a[i] === '--force') o.force = true; else o.card = a[i];
  }
  return o;
}
function catalog(t) {
  return '# Our outfit catalog — every outfit type we already use for casual cuts\n\nFor a free-outfit cut, design an outfit that is NOT on this list.\n\n' +
    (t.outfits || []).map(f => '## ' + f.key + ' — ' + f.en + '\n' + (f.items || []).map(i => '- ' + i.en).join('\n')).join('\n\n') + '\n';
}
function main(a) {
  const o = args(a);
  if (!o.card || !P.card(D, o.card)) { console.error('장수가 설계표에 없다: ' + o.card); return 1; }
  if (!S.styles[o.style]) { console.error('화풍이 없다: ' + o.style); return 1; }
  const dir = path.join(o.img, 'free', o.card); fs.mkdirSync(dir, { recursive: true });
  const wrote = [], kept = [], asks = [];
  const put = (name, text) => { const f = path.join(dir, name); if (fs.existsSync(f) && !o.force) { kept.push(name); return; } fs.writeFileSync(f, text.trim() + '\n'); wrote.push(name); };
  for (const w of P.worldsOf(D, o.card)) {
    const slot = w + '.' + o.style;
    put(slot + '-brief.txt', P.buildWorldFree(D, S, o.card, w, { style: o.style, near: require('./design-near.cjs').near(o.card, w) }) + '\n\n' + WORLD_ASK);
    asks.push('- `' + slot + '-brief.txt` → 서로 확실히 다른 두 설계를 `' + slot + '-gpt1.txt` · `' + slot + '-gpt2.txt`');
  }
  for (const pf of o.plans) {
    const plan = JSON.parse(fs.readFileSync(pf, 'utf8'));
    if (plan.card !== o.card) { console.error('계획이 다른 장수 것이다: ' + pf); return 1; }
    for (const cut of plan.cuts.filter(c => c.ofree)) {
      const { n, ...sc } = cut, slot = plan.world + '-casual' + n + '.' + o.style;
      const scene = { ...sc, axes: { overall_intensity: 'strong', skin_exposure: 'bold', ...(sc.axes || {}) }, aspect: '2:3', unlocked: sc.unlocked || [] };
      put(slot + '-brief.txt', CASUAL_ASK + '\n\n' + P.casualRecord(D, S, o.card, scene, { world: plan.world, style: o.style, tree, tree2 }, n).prompt);
      asks.push('- `' + slot + '-brief.txt` → FREE DESIGN 덩어리(Place · Activity · Pose · Framing · Outfit 의 「…」)만 채운 지시문 하나를 `' + slot + '-gpt1.txt`' + (cut.ofreeFamily ? ' — 옷 갈래 · 상황 줄은 그대로 두고, 그 갈래 안에서(목록 밖 먼저) 옷을 · 상황 노출 순간을(우리 넷이 아닌 것 먼저) 짓는다' : ''));
    }
  }
  fs.writeFileSync(path.join(o.img, 'free', 'outfit-catalog.md'), catalog(tree));
  fs.writeFileSync(path.join(dir, 'REQUEST.md'), '# ' + o.card + ' — GPT 설계 지시문 부탁(그림은 그리지 않는다)\n\n' +
    'polos0117/sam-atelier-img 저장소의 `free/' + o.card + '/` 폴더에 있는 설계 주문(`*-brief.txt`)을 하나씩 읽고, 주문 끝의 지시대로 **그림 지시문 글만** 써서 같은 폴더에 아래 이름으로 올려줘(main 에 일반 push). 그림은 그리지 마 — 그림은 내가 API 로 그린다.\n\n' +
    asks.join('\n') + '\n\n규칙\n- 세 세계 여섯 설계는 서로 겹치지 않게(2026-11-27 「gpt 설계가 3가지 세계에서 겹치지 않게」) — 다른 세계 GPT 설계와 헤어스타일 · 실루엣이 같으면 안 되고, 얼굴 여덟 칸 중 넷 이상 같아도 안 된다. 머리 갈래는 주문마다 세계끼리 다르게 나눠 두었다. 다 쓰면 `node tools/world-fill-check.cjs <장수> <세계> <글>` 로 세계마다 본다(같은 폴더의 다른 세계 글과 견준다).\n- 주문에 「fixed」 라고 적힌 것(무기 · 색 · 노출 · 얼굴 비율 · 구도)은 그대로 지킨다. 자유인 것만 새로 짓는다. 세계 그림은 칸 채우기 — 주문 아래 우리 설계 지시문을 복사해 [HAIRSTYLE: …] · [HAIR COLOUR: …] · [COSTUME SILHOUETTE: …] · [BUILD: …](목록 글 그대로) · Design idea 를 채우고, Face 줄은 얼굴 칸 열하나([IMPRESSION] · [SKIN TONE] · [FACE SHAPE] · [EYE SHAPE] · [EYE COLOUR] · [BROWS] · [NOSE] · [LIPS] · [CHEEKS] · [EYE SPACING] · [EYE DETAIL] — 칸마다 목록에서 하나를 글 그대로, 웃는 입은 목록에 없다). 우리 설계는 세계마다 둘(1안 · 2안 — 2026-11-29 「1,2랑 우리설계 다 다르게」): 헤어스타일 · 머리색 · 체형 · 실루엣 · 얼굴은 둘 다와 다르게(목록이 둘 다 뺐다), 피부색 · 눈 색만 우리 것 그대로도 된다. 다른 세계의 우리 설계와도 헤어스타일이 같거나 얼굴 칸 넷 이상 같으면 안 된다. 표정 줄은 고쳐도 되고, Stance and hands · Setting detail 줄은 채우거나 지운다. 나머지 줄은 글자 그대로. 첫 줄은 SUMMARY:. 두 장은 헤어스타일 · 머리색 · 체형 · 실루엣 · 얼굴 칸(피부색 · 눈 색 빼고)이 서로 다르게.\n- 일상컷 자유 설계는 장소 · 하는 일 · 자세 · 구도 · 옷을 그 장수에게서 출발해 새로(최근 장면 줄과 겹치지 않게), 옷은 `free/outfit-catalog.md` 에 없는 것으로. FREE DESIGN 덩어리의 「…」 다섯 줄 말고는 한 글자도 바꾸지 않는다.\n- 파일에는 지시문 글만(설명 · 머리말 없이, 영어).\n- 이미 있는 `-gpt*.txt` 는 덮지 않는다.\n');
  console.log('free/' + o.card + ' — 쓴 것 ' + wrote.length + (kept.length ? ' · 그대로 둔 것 ' + kept.length + '(--force 면 덮는다)' : '') + ' · REQUEST.md · free/outfit-catalog.md');
  for (const x of wrote) console.log('  + ' + x);
  return 0;
}
if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { main };
