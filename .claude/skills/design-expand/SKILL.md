---
name: design-expand
description: 삼국 공방 세계컷 설계를 넓힐 때 쓴다 — 새 외형 값(얼굴 · 체형 · 헤어 · 앞머리 · 가르마 · 머리색) · 새 설계 칸 · 옷 실루엣 · 의상 디테일 · 갑옷색(팔레트)을 더하거나 우리 2안을 다시 지을 때. 「새 값 넣어줘」, 「실루엣 늘려줘」, 「체형 · 헤어 더」, 「설계 칸 추가」, 「2안 다시」, 「외형 문구 늘리기」, 「의상 디테일 늘려줘」, 「색 다양화」, 「core 새 판」 같은 말이 오면 이 차례대로 한다. 차례는 공통 낱말(core) → 이 공방 표 · 한글 · 고르는 목록 → 1안 대조 저장 → 설계표 → 대조 → 검사 → 기록 · 올리기.
---

# 설계 넓히기 — 삼국 공방(sam-atelier)

2026-11-29 ~ 30 커밋(얼굴 틀 core v8 `ee14503` · 외형 문구 v9 `dd2ff49` · 우리 2안 `238946d` · 가르마 · 머리 길이 v10 `0686702` · 기본 화풍 2판 · 그린 장수 2안 `d5d9392` · 세계컷 확장 v11 `b3561cb` · 갑옷색 다양화 · 룬 망토 · 글자 규칙 `95b6533`)에서 실제로 밟은 차례.
규칙 원문은 `AGENTS.md` 3절(우리 2안 · 가르마 · 세계컷 확장 · 갑옷색)과 `tools/sam-design.py` 머리말 — 여기는 차례와 함정만. 사용자에게는 한국어 반말. `draft.html`(게임)은 읽기만.

**그린 장수** 두 가지(장수 단위 — 세계마다가 아니다): 1안 잠금 = 어느 판이든 그림 있음(`drawn_any` · 지금 238명), 2안 · GPT 주문 잠금 = 지금 판(`data/style.json` `edition` 열쇠 — `kr_drawn_rim_dewy_r2` · `api25_r2`)에 그림 있음(`drawn_new` · 2026-12-07 62명). 장수 370명 × 세 세계, 모두 2안(`look.alt`)이 있다.

## 0. 먼저

- `git pull --rebase origin main`. `AGENTS.md` 3절 · `IMAGE_RULES.md` 1절(우리 2안 · 세계컷 여섯 장)을 읽는다.
- 그린 장수 1안을 바꿔야 하는 일이면(색 줄 · 글자 규칙처럼 모두에게 붙는 줄) 사용자에게 먼저 묻는다 — `95b6533` 은 「1안에도 적용해줘」 를 받고 했다.

## 1. 공통 낱말이면 화풍공방 core 부터

값이 여러 공방이 같이 쓰는 낱말(VOCAB_EN 체형 · 헤어 · 얼굴 · 머리 · 눈 색, FACE_DESIGN 칸, EXPRESSION_DETAIL, FRAME)이면:
1. `../style-atelier/core/v<N+1>/vocab.json` — 옛 판을 복사해 더한다(낸 판은 고치지 않는다). `../style-atelier/core/README.md` 판 표에 한 줄(날짜 · 바꾼 것 · 사용자 말), `../style-atelier/tests/core.cjs` 에 새 판 검사 → 화풍공방에서 `node tests/core.cjs`(몇 초).
2. 이 공방에 **열쇠를 먼저** 둔다 — 블록은 공방에 이미 있는 열쇠만 덮는다:
   - 외형 낱말(body · hair · hair_color · eye_color · face_shape · eyes · brows · nose · lips): `tools/port-look-spec.cjs` 의 `EXTRA` 에 열쇠 + 글 → `node tools/port-look-spec.cjs`(`lib/look-spec.js` 는 손으로 고치지 않는다 — `node tests/look-spec.cjs` 가 game 표와 견준다).
   - 새 FACE_DESIGN 칸 · 값: `lib/prompt-spec.js` `FACE_DESIGN`(칸 + `param` — v9 cheeks · eye_spacing · eye_detail, v10 parting · hair_length).
3. `node ../style-atelier/core/sync.cjs .` → `node ../style-atelier/core/sync.cjs . --check`.
4. core 커밋은 **일곱 공방이 다 sync 된 뒤** — sam-atelier · element-atelier · city-atelier · pkm-atelier · game-atelier · book-atelier · myth-atelier(`../style-atelier/tests/core.cjs` 의 목록). 다른 공방이 그 공방 세션 · 사용자 몫이면 그렇게 말한다.

## 2. 이 공방의 표 · 한글 · 고르는 목록 · 검사기

| 무엇 | 파일 · 자리 |
|---|---|
| 옷 실루엣 | `lib/prompt-spec.js` `SAMGUK_/FANTASY_/MECHA_SILHOUETTES`(무협 34 · 판타지 35 · 메카 38 — 2026-12-07) · `SIL_POOLS`(역할 넷 × 세계 묶음 — 새 실루엣은 어느 역할 묶음에 넣을지 같이. 무장이 반이 넘으니 새 갈래 몇은 무장 묶음에도 — 책사 · 문관 · 군주만의 갈래가 그 셋의 자리(세계마다 약 330)를 넘으면 합계가 안 고르다) · `tests/prompt-v2.cjs` 의 갈래 수 줄 |
| 의상 디테일 | `lib/prompt-spec.js` `OUTFIT_PARTS`(세계마다 부위 여덟) · `OUTFIT_DETAILS`(부위마다 5~6, `not_with` 실루엣 · `bare` 살 디테일 — 과감 노출에서만) — 새 실루엣엔 부딪치는 디테일의 `not_with` 도 |
| 갑옷색 | `lib/prompt-spec.js` `PALETTE`(계열 · shade · 금속 · 덧색) · 조립 `lib/prompt-sam.js` `paletteText` 한 곳 |
| 세계 줄 · 글자 | `WORLDS` · `TEXT_RULE` · `WORLD_SHORT` · `SECTIONS.world`(칸 꼴 — 기본 화풍) — 일상컷 칸 꼴은 `SECTIONS_CASUAL` |
| GPT 칸 채우기 주문 | `lib/prompt-spec.js` `WORLD_FREE.fill`(hair · hcol · body · sil · det · face · msg) · `hairFamilies`, 조립 `lib/prompt-sam.js` `buildWorldFree` · `worldFillTemplate` · `worldFillErrors`, 검사 `node tools/world-fill-check.cjs` |
| 조립 | `lib/prompt-sam.js` — 두 안은 `lookOf` · `silKey` · `designWithPick` 한 곳, 헤어 칸 `hairDetail` · `hairPhrase`, 얼굴 `faceItems`, 디테일 `detailKeys` · `detailText`. **kv 판(`buildKv`) · 칸 꼴(`buildWorldSections`) · 줄 꼴(`build`) 세 길에 다 싣는다**. 조립부에 한글을 두지 않는다(`node tests/words.cjs`) |
| 한글 · 생성기 | 체형 이름 `tools/sam-design.py` `BODY_KO`(add-generals 도 여기서) · `HAIR_KO`, 생성기 설계 판 `lib/studio.js` · `lib/words.js` |
| 고르는 목록 · 무게 | `tools/sam-design.py` `BODY` · `BODY_W` · `PER_WORLD` · `HAIR_WORLD` · `HAIR_ROLE` · `LENGTH_OF` · `PARTING_OF` · `PARTING_HAIR` · `SOUTH`(남방 피부) · `ALT_KEYS` · `WORD_CAP` |
| 검사기 규칙 | `python3 tools/sam-design.py check`(+ det_errors · palette_errors …) · `python3 tools/sil-spread.py --check` · `tests/prompt-v2.cjs`(실루엣 고르게 1안 · 2안 합쳐 · 낱말 한도) |

## 3. 고치기 전에 찍는다

```bash
node tools/prompt-snapshot.cjs save /tmp/<작업>/before.json   # 약 63초 · 9.2만 지시문 · 11 MB(화풍 아홉 × 370명 × 세 세계 × 1안 · 2안 × 노출 넷 + GPT 주문 + 일상 표본 12명)
node tools/prompt-snapshot.cjs save /tmp/<작업>/b.json --styles default --kinds world,gpt   # 빠른 판 약 5초
```
표 · 조립부를 고친 뒤 설계표를 건드리기 **전에** 한 번 더 찍어(`mid.json`) 표만 바꾼 단계에서 그린 장수 1안이 그대로인지 먼저 본다(새 칸이 비면 아무것도 안 붙어야 한다).

## 4. 설계표 — 누가 바뀌어도 되나

`data/sam-design.json` 은 손으로 쓰지 않는다 — `python3 tools/sam-design.py <명령>`(+ `tools/sil-spread.py`)만:
- 1안(그림이 하나도 없는 장수만 — 1안을 고치는 명령은 어느 판이든 그림이 있으면 건너뛴다): `reface`(얼굴 새 값 · 새 칸 — `look.reface`) · `rehair` · `reshape`(체형 · 헤어 일부 · 의상 디테일 둘 — `look.reshape`, 한 번만) · `python3 tools/sil-spread.py --rebalance`(새 실루엣 — 그림이 한 장이라도 있으면 안 옮긴다).
- 2안(지금 판 그림이 없는 장수 모두 — 2026-12-07 308명, 62명은 지금 판 그림이 있다): `alt`(없는 장수에) · `alt --redo`(넓힌 목록 · 낱말 한도로 다시 — 고른 안 `look.pick` 은 그대로) · `hairdetail [--redo]`(이름 없이 — 그림 없는 장수 1안 · 2안, 옛 판 그림 장수는 2안만).
- 새 실루엣만 2안에 퍼뜨릴 때는 `alt --redo` 대신 `python3 tools/sam-design.py altsil`(2026-12-07) — 2안 옷 실루엣만 1안 · 2안 합계로 고르게 옮기고 부딪치는 디테일 · 낱말 한도만 고친다(`--rebalance` 가 옮긴 1안 디테일도). `alt --redo` 는 2안 얼굴 · 머리 · 체형을 다시 짓고 2안 팔레트를 지워 `palette` 를 다시 돌려야 한다.
- 갑옷색: `palette [--redo]` — 새 장수 · `alt` 뒤에 꼭 다시(2안 팔레트는 세 칸 모두 1안과 달라야 한다).
- 그린 장수는 사용자가 시킬 때만: `alt <장수>` · `hairdetail <장수>`. 고른 안은 `pick <장수> <세계> <1|2>` 로만 — GPT 세션 길은 그림 등록 워크플로가 `picks` 로 적는다(손으로 맞출 땐 `picks`).
- 새 장수 묶음이면 `AGENTS.md` 1절 「새 장수 묶음을 더하는 차례」(add-generals · sil-spread · `data/casual-own.json` 직업).
- 끝나면 `python3 tools/sam-design.py check` · `python3 tools/sil-spread.py --check`.

## 5. 대조 — 문

```bash
node tools/prompt-snapshot.cjs save /tmp/<작업>/after.json
node tools/prompt-snapshot.cjs diff before.json after.json --drawn --variant 1 --expect-none   # 그린 장수 1안 — 반드시 0
node tools/prompt-snapshot.cjs diff before.json after.json --drawn --expect-none               # 잠긴 것 전부(1안 = drawn_any, 2안 · GPT 주문 = drawn_new — 지금 판 그림이 생기면)
node tools/prompt-snapshot.cjs diff before.json after.json --undrawn                           # 바뀐 묶음 · 장수 수 — 사용자에게 말할 숫자
```
- 사용자가 그린 장수 1안을 바꾸라고 했으면: 그 장수만이면 `--except <장수>,…` 로 빼고 `--expect-none`, 모두에게 붙는 줄이면 `--kind world --variant 1 --show 5` 로 보고 바뀐 지시문 표본(`texts`)에서 **그 줄만** 바뀌었는지 직접 견준다(`95b6533` — 색 줄 · 글자 규칙 줄뿐).
- 일상컷(`--kind casual`)은 얼굴을 첨부 그림에서 받는다 — 체형(FIGURE 줄) · 머리 연출 · 고른 안 · 팔레트(DESIGN 줄)가 바뀌면 움직인다.

## 6. 검사 — 바꾼 만큼만(CLAUDE.md)

| 바꾼 것 | 돌릴 것(하나씩) |
|---|---|
| 지시문 낱말 몇 마디 | 없음 — 바뀐 지시문을 뽑아 새 글이 들어갔는지만(스냅샷 표본 · `node tools/prompt-pack.cjs`) |
| core 낱말 | 화풍공방 `node tests/core.cjs` 하나 |
| 외형 어휘 · FACE_DESIGN | `node tests/look-spec.cjs` · `node tests/words.cjs` |
| 실루엣 · 디테일 · 팔레트 · 낱말 한도 | `node tests/prompt-v2.cjs` |
| 설계표 · 검사기 | `python3 tools/sam-design.py check` · `python3 tools/sil-spread.py --check` |
| GPT 주문 · 칸 채우기 | `node tests/prompt-gpt.cjs` · `node tests/design-near.cjs` · API 길이면 `node tests/api-draw.cjs` |
| 일상컷 몸 줄 · 계획기 | `node tests/casual-plan.cjs` |
| 생성기 화면(lib/studio.js) | `ESM_DIR=… CHROMIUM_PATH=… ONLY=prompt node tests/screen.cjs` |
| 이 도구 · 가드 | `node tests/prompt-snapshot.cjs`(약 25초) · `node tests/guard.cjs` |

브라우저로 볼 곳: `prompt.html?card=<장수>&world=<세계>`(생성기 — 세계 그림 갈래의 설계 판 · 2안), `dex.html?card=<장수>`(도감 설계 요약).

## 7. 기록 · 올리기

- 브라우저가 싣는 JS(`lib/prompt-spec.js` · `lib/look-spec.js` · `lib/prompt-sam.js` · `lib/studio.js` · `lib/words.js`)를 고쳤으면 그 줄을 싣는 화면(`prompt.html` · `promptapi.html`, words · studio 는 api · battle · dex · index · styles 도)의 `?v=` 를 새 글로(예 `?v=worldx`). 도구 · 자료만이면 안 올린다.
- `docs/PATCH.md` 맨 위 `## 2026-MM-DD · claude · <무엇>` + `- 파일 — 무엇 · 왜`(사용자 말, 바뀐 장수 · 칸 수, 「그린 장수 1안 지시문 그대로(스냅샷 N 열쇠)」, 돌린 검사) → `node tests/patch.cjs`.
- `AGENTS.md` 3절에 규칙 한 줄(새 칸 · 명령 · 사용자 말), 그림 쪽이 바뀌면 `IMAGE_RULES.md` 1절 · `docs/IMAGE_AUTOMATION.md` · `.claude/skills/api25/SKILL.md` 한 줄.
- 커밋: `git -c user.name=Claude -c user.email=noreply@anthropic.com commit` — 한국어 메시지, 빈 줄 뒤 `Co-Authored-By:` · `Claude-Session:` 두 줄. 작성자가 Claude 가 아니면 가드 워크플로(`.github/workflows/guard.yml`)가 설계표 · 화풍표 · 세계컷 글 칸을 되돌린다. `lib/prompt-spec.js` 에 새 `var` 칸을 만들면 가드가 저절로 지킨다 — 일상컷 칸이면 `tools/guard-check.cjs` `SECTIONED` `open` 에 이름을 더하고 `node tests/guard.cjs`.
- `git pull --rebase origin main`(그림 등록 봇이 자주 끼어든다 — `--autostash`, PATCH 겹침은 두 칸 다 남겨 맨 위 차례대로) → `git push origin HEAD:main`. 브랜치 · PR · 강제 push 없음.

## 삼국 공방의 함정(그날 걸린 것)

- **체형은 볼륨 · 굴곡이 있는 것만**(사용자 2026-11-02 「볼륨감과 굴곡감」) — 장신 · 건장 · 아담도 굴곡 체형으로, `check` 가 막는다. 새 체형은 `BODY` · `BODY_W` · `BODY_KO` 셋에.
- **낱말 한도 930**(기본 화풍 칸 꼴 세계 그림 — `WORD_CAP` · `tests/prompt-v2.cjs` 같은 수, 짧은 꼴 810). 900 이던 것이 색 줄 · 글자 규칙으로 930 이 됐다 — 줄을 더하면 판타지가 먼저 넘는다(최대 918). `alt --redo` 는 넘으면 체형 · 실루엣을 글이 짧은 것으로 바꾼다 — 한도를 올리기 전에 사용자에게 말한다.
- **kv 판 Hair 줄 · 얼굴 목록은 따로 짓는다**(`buildKv`) — 가르마 · 길이(v10), 광대 · 눈 간격 · 눈매 디테일(v9)은 줄 꼴 `silhouetteItems` · `faceItems` 와 kv 판 양쪽에 넣어야 했다. 칸 꼴(`SECTIONS.world`)은 디테일이 있으면 실루엣 줄 꼬리를 짧은 꼴(`silhouetteDet`)로.
- 헤어 글에 길이 말이 없는 스타일만 `LENGTH_OF`(올림머리 · 번은 길이 없음), 가르마는 앞머리가 드러낼 때만(`PARTING_OF`), 한쪽으로 쏠린 머리는 `PARTING_HAIR`(side_shaved_braid — deep_side · none 만). 2안에 안 맞는 1안 값은 `null`.
- **아기 얼굴형(`baby_face`)은 이 공방에서 안 쓴다**(2026-12-01 「아기얼굴형은 도시랑 삼국지에선 빼자」 — core 어휘엔 남는다) — 돌림 목록 · REFINE 에 다시 넣지 않는다, `check` 가 1안 · 2안을 막고 GPT 얼굴형 목록은 `lib/prompt-sam.js` FACE_NO 가 뺀다.
- **각진 얼굴 + 아이 같은 값**(2026-12-02) — 각진 얼굴형(square_soft · long · diamond)에 아이 같은 값(귀여운 · 수줍은 인상 · 둥근 큰 눈 · 단추 코 · 홍조 · petite 체형 · 애교살) 셋 이상, 아무 얼굴형에 넷 이상은 안 된다(`child_clash` — check 틀림). 새 고르는 규칙도 `child_clash` · `child_fix` 를 거치고, 있는 겹침은 `python3 tools/sam-design.py child`(그린 설계 — 1안 어느 판이든 · 지금 판 2안 — 까지는 사용자가 부탁할 때만 `--drawn`: 겹친 세계의 세계 칸에만 그 칸만, 그림은 그대로 · 다음에 다시 그릴 때 새 설계, 2026-12-02 「설계만 고쳐줘」). 지금 겹침 0(그린 설계 알림도).
- **반실사 얼굴 낱말**(2026-12-01 도시 공방 부산 스팀펑크 1안이 볼 통통한 앳된 얼굴로 나옴 → 「응 고쳐서 다시 그려줘」 → 「이정도로 해줘」) — `lib/prompt-sam.js` `var T = root.AtelierSpec;` 바로 뒤, core 블록 뒤에 **이 공방(과 city)만** 덮는다: `VOCAB_EN.face_shape.round` = 「softly rounded adult face with gentle cheekbones and a defined chin」, `FACE_DESIGN.age.early_20s` = 「AGE: early twenties — an adult face; no facial lines.」, `faceItems` 는 얼굴형 round 면 홍조(`blush`)를 뺀다. core 로 옮기지 않는다(원소 · 포켓몬은 core 글 그대로 — baby_face 도 쓴다). 낱말 한도가 빠듯했다(도시 `tests/prompt-sections.cjs` 1150 · 여기 `WORD_CAP` 930) — 둥근 얼굴 글을 늘리지 않는다.
- **눈 색 노란 계열은 안마다 12% 까지**(2026-12-02 「눈 색에 노란색이 왜 이렇게 많은거 같아?」) — 따뜻한 눈은 그림에서 금빛으로 나온다. 새 값 · 2안을 지은 뒤 `check` 가 넘김을 잡으면 `python3 tools/sam-design.py eyes`(그린 1안까지는 사용자가 풀어 줄 때만 `--drawn-eye`), 정체인 노랑은 EYE_KEEP 에 까닭과 함께.
- **세계마다 다른 사람** — 헤어 · 앞머리 · 얼굴형 · 눈은 `look.worlds.<세계>` 마다 달라야 한다(같으면 `check`). 2안은 얼굴 칸 모두 · 헤어 · 앞머리 · 머리색 · 체형 · 실루엣 · 팔레트 세 칸이 세계마다 1안과 달라야 한다.
- 실루엣 고르게는 1안 · 2안을 **합쳐** 센다(`tests/prompt-v2.cjs` — 차 4 까지, 새 갈래도 1안에 한 번은). 그래서 새 실루엣은 그림 없는 장수 1안 몇(`--rebalance`) + 2안 다수(`alt --redo` · 룬 망토는 1안 여덟 · 2안 스물셋)로 채운다.
- 판타지는 서양 옷만(한복 · 동양 갑옷 금지), 삼국시대는 후한 옷만, 메카는 장갑 디테일뿐 · 위팔 · 허리 · 허벅지(노출 두 곳)에 붙는 디테일 없음. 판타지 「no corset」 과 부딪치는 글을 쓰지 않는다.
- 글자: 세계컷 무기 · 장비 새김은 되고(삼국 한자 몇 자 · 판타지 룬 · 메카 부대 표식) 캡션 · 떠 있는 글 · 로고는 없다(`TEXT_RULE` · `WORLD_SHORT.guard`). 일상컷 `CHARS` 는 따로.
- 손으로 정한 장수 몫 색(초선 — `palette` 에 why 없음)은 변주하지 않는다. 남방 피부(`SOUTH`)는 새 장수를 끼우기 전에 이름을 더해야 자동 외형이 받는다.
- 지시문에 말 · 짐승 · 둘째 인물 없음(ONE FIGURE ONLY). 새 화풍 판(`_r2`)은 옛 줄을 글자 그대로 — 화풍 판 글은 건드리지 않는다(`tests/prompt-v2.cjs` 가 옛 열쇠와 견준다).

## 어두운 피부 입술

어두운 피부엔 도톰한 입술 · 붉은 립 없음(2026-12-07 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아 … 다른 곳도 마찬가지」): 피부 `bronze` · `deep_brown` 이면 입술은 `full_wide` · `heart_full` · `plush_pout` · `m_lip` 말고, 표시(mark)는 `red_lip` · `dark_lip` 말고. 1안 · 2안 모두 — 새 값 · 2안을 지을 때도 지킨다. 규칙은 `tools/sam-design.py` 의 `DARK_SKIN` · `DARK_NO_LIPS` · `DARK_NO_MARK`, 검사기가 막는다.
