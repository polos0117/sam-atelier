---
name: api25
description: 삼국지 장수 그림을 OpenAI 그림 API(gpt-image-2.5-sunburst, 화풍 열쇠 api25)로 뽑는다 — 세계 그림 여섯 장(우리 1안 둘 + 우리 2안 둘 + GPT 설계 둘) → 사용자가 고르면 → 일상컷 일곱 장 → 그림 저장소에 올리기. "조조 2.5로 뽑아줘", "<장수> api25", "2.5 API 로 <장수> 그려줘" 처럼 장수 이름과 2.5 · API 가 같이 오면 쓴다.
---

# 2.5 API 로 장수 그림 뽑기

사용자 2026-11-09 「2.5로 해야겠다」 · 「2.5로 이미지 뽑는거 스킬로 만들어둘까?」 → 「응 만들어줘」. 매달 API 크레딧 안에서 나눠 그린다 — **장수와 장수 수는 사용자가 정한다**, 넘겨짚어 더 그리지 않는다.
규칙의 원본은 `IMAGE_RULES.md`(1절 · 7절), `docs/IMAGE_AUTOMATION.md`(6 · 7 · 9절). 손은 `tools/api-draw.cjs`(검사 `tests/api-draw.cjs`). 말은 늘 한국어 반말.

## 0. 시작 전

- 키는 환경 변수 `OPENAI_API_KEY` 로만 쓴다 — 값을 찍거나 파일 · 커밋에 적지 않는다. Node 는 `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1` 을 붙인다(클라우드 세션).
- 네 저장소를 받는다: `sam-atelier`(코드) · 옆 `sam-atelier-img`(첫 그림 저장소 — 닫힘: 교체 · 잠금 · `free/` 주문) · 옆 `sam-atelier-img-2`(둘째 — 닫힘: 교체만, 2026-11-18) · 옆 `sam-atelier-img-3`(열린 그림 저장소 — **새 그림 · 새 기록은 여기**, 2026-11-12 사용자 「원소쪽은 다른 작업중이라 삼국지 먼저 열자.」, `IMAGE_RULES.md` 3절 「그림 저장소는 여럿이다」). 저장소마다 `git pull --rebase origin main`.
- `node tools/image-claim.cjs status` 로 그 장수가 다른 세션에서 `working` 인지 본다 — 그렇다면 멈추고 묻는다.
- **장수 하나당 39장**(세계 그림 6 × 3 + 일상컷 7 × 3 — 2026-11-29 사용자 「세계컷은 세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장으로 바꿔줘」, 전엔 세계 그림 4 × 3 의 33장. 2안이 없는 장수(그린 장수)는 세계 그림 4 × 3 — 다시 그릴 때 2안을 더하려면 `python3 tools/sam-design.py alt <장수>`)과 예상 토큰(그림 한 장 출력 약 343)을 먼저 말하고 시작한다. 이미 등록된 `api25` 그림이 있으면 그 자리는 빼고 센다.
- 작업 폴더는 스크래치패드 `api25/<장수>/` (`W`). 원본 PNG 는 여기 두고 그림 저장소엔 올리지 않는다.

## 1. 세계 그림 — 세계마다 여섯 장(2026-11-29)

```bash
node tools/api-draw.cjs world <장수> <세계> --out $W --n 2          # 우리 1안 둘 → <세계>-ours1.png · -ours2.png, 우리 2안 둘 → <세계>-alt1.png · -alt2.png(설계표 look.alt — 같은 장수를 얼굴 · 헤어 · 머리색 · 체형 · 옷 실루엣까지 다르게)
node tools/api-draw.cjs brief <장수> <세계> --dir $W                # GPT 자유 설계 주문(읽기만) — $W 의 다른 세계 GPT 설계 글과 겹치지 않게(2026-11-27). 세계는 차례로: 한 세계 글을 쓴 뒤 다음 세계 brief
node tools/api-draw.cjs free  <장수> <세계> --text $W/<세계>-gpt1.txt --tag gpt1 --out $W --by claude   # 둘째도 gpt2
```

- **우리 2안**(2026-11-29 「A5 1안도 남기는식으로」 — `IMAGE_RULES.md` 1절 「우리 2안」): 1안은 그대로, 2안은 설계표 `look.alt`. 그림이 없는 장수엔 이미 있다(`tools/sam-design.py alt`). 기록 `generation.variant` 는 1안 `ours1` · 2안 `ours2` · GPT `gpt1` · `gpt2`. 막힌 안만 다시 그릴 때는 `--variant 1|2`.
- **GPT 설계 둘은 Claude 가 쓴다**(대화 토큰 0 — 사용자 「3번은 따로 도구없이 여기다가 얘기하면 되는거잖아」): 주문을 읽고 「fixed」 칸(의상은 그 역할 묶음 실루엣에서 하나 · 무기(세계 꼴 설명 — 판타지 룬 · 마법 빛, 메카 에너지 날 · 발광 코어까지 그대로 옮긴다) · 색 · 머리색 · 피부색 · 노출 · 얼굴 비율 · 구도)은 그대로, 얼굴 · 눈색 · 헤어스타일 · 화장 · 표정 · 자세 · 장면만 새로, 전설에서 딴 아이디어 하나를 의상 구조에. 2026-11-18 부터 **칸 채우기** — 주문 아래 우리 설계 지시문을 복사해 [HAIRSTYLE: …](우리와 다르게) · [COSTUME SILHOUETTE: …](목록 글 그대로, 우리 것 말고) · Design idea 만 채우고, [BUILD: …] 은 우리 체형 목록에서 하나를 글 그대로(우리 것 그대로도 된다 — 2026-11-18 「피부랑 체형까지는 바꿈 허용해줘」), Face 줄은 얼굴 칸 여덟([IMPRESSION] · [SKIN TONE] · [FACE SHAPE] · [EYE SHAPE] · [EYE COLOUR] · [BROWS] · [NOSE] · [LIPS] — 칸마다 우리 목록에서 우리 것 말고 하나를 글 그대로, 두 장도 칸마다 서로 다르게, 웃는 입은 목록에 없다 — 2026-11-19 「Face 쪽은 다 다르게로 하자」), 표정 줄은 고쳐도 되고, Stance and hands · Setting detail 은 채우거나 지운다. 나머지 줄은 글자 그대로, 첫 줄 SUMMARY:. 두 장은 헤어스타일 · 실루엣이 서로 다르게. **2026-11-29 부터**(「B6 추천대로 1,2랑 우리설계 다 다르게 · B7 고정 해제 · B8 넣어줘 · B9 체형만 꼭 바꾸게」): 우리 1안 · 2안 **둘 다**와 헤어스타일 · 머리색(`[HAIR COLOUR: …]` 칸 — 고정 해제, 낱말 전부에서) · 체형(`[BUILD: …]` — 꼭 바꾼다) · 실루엣 · 얼굴이 다르고, 얼굴 칸은 열하나(+ [CHEEKS] · [EYE SPACING] · [EYE DETAIL]), 피부색 · 눈 색만 우리 것 그대로도 된다. 두 장끼리도 머리색 · 체형까지 다르게. 다른 세계의 우리 1안 · 2안과 헤어스타일이 같거나 얼굴 칸 넷 이상 같아도 안 된다(검사가 막는다). 쓴 뒤 `node tools/world-fill-check.cjs <장수> <세계> <글> --style api25 [--other <다른 장>]`(free 도 같은 검사로 막는다). 글자 · 문구를 그리게 하지 않는다(깃발 한 글자 말고).
- 사용자가 「GPT 세션에 맡겨」 라고 하면 `node tools/free-brief.cjs <장수>` 로 주문을 첫 그림 저장소(`sam-atelier-img`) `free/<장수>/` 에 올리고 `REQUEST.md` 를 건넨다. 세션이 `-gpt1.txt` · `-gpt2.txt` 를 올리면 그 글로 `free … --by gpt-session`.
- 붙여 보여 주고 **멈춘다** — 세계마다 고를 때까지 일상컷으로 가지 않는다:
  `node tools/api-draw.cjs sheet $W/<세계>-sheet.jpg $W/<세계>-ours1.png $W/<세계>-ours2.png $W/<세계>-alt1.png $W/<세계>-alt2.png $W/<세계>-gpt1.png $W/<세계>-gpt2.png` — 번호(이름표 기본 1~6)는 **1 · 2 = 우리 1안, 3 · 4 = 우리 2안, 5 = GPT 설계 1, 6 = GPT 설계 2**(2026-11-29 — 전엔 우리 설계 1 · 2, GPT 3 · 4). 2안이 없는 장수는 `-alt*` 두 장을 빼고 `--labels 1,2,5,6`. 사용자는 세계 차례(무협 · 판타지 · 메카)로 번호만 말한다 — 「1,3,6」

## 2. 일상컷 — 세계마다 일곱 장

```bash
node tools/casual-plan.cjs <장수> --world all --style api25 --out $W/plan      # plan-<세계>/plan.json (필수 셋 — 노출 · 세계 안 · 게임 코스프레 · 색 · 데니어 · 자유 설계 둘 — 옷 자유 · 갈래 자유)
node tools/api-draw.cjs casual $W/plan/plan-<세계>/plan.json --ref $W/<고른 세계 그림>.png --out $W --free <N>=$W/<세계>-casual<N>-free.txt --free <M>=$W/<세계>-casual<M>-free.txt [--cosplay <K>=$W/<세계>-casual<K>-cosplay.txt]
```

- **게임 코스프레 컷**(필수 셋째 — 2026-11-15, 계획 줄의 「코스프레」): 주인공 하나 게임 · 2회차는 그대로 그린다. 등장인물 많은 게임 **1회차**(「고르기」)는 Claude 가 그 컷 지시문의 `Outfit: … (…)` 괄호 안 글대로 그 게임의 캐릭터 하나(괄호의 「already used」 목록 밖 — 세 공방 합친 목록)를 골라 `Outfit: <캐릭터 이름> from <게임 영문 이름> — <그 의상의 알아볼 색 · 조각>, <재단 글 그대로>` 한 줄을 파일로 써 `--cosplay K=` 에 준다. 도구가 게임 이름 · 재단 글 · 쓴 캐릭터를 대조해 그 자리에 넣고 기록 `generation.cosplay` 를 남긴다(주인공 하나 · 2회차도 늘). 더 고를 캐릭터가 없으면 `--cosplay K=again`(계획이 정해 둔 2회차 캐릭터).

- **자유 설계 두 장**(계획에 「옷 자유」 · 「갈래 자유」 — 사용자 2026-11-11 「장소·활동·자세·구도·의상을 자유롭게 설계해줘. 캐릭터의 특징에서 출발해, 예상하지 못했지만 그 캐릭터에게 자연스럽게 어울리는 일상의 한 순간을 보여줘. 참신함은 장식의 양보다 상황과 행동에서 만들어줘. 최근 작업과 비슷한 장면은 피하고, 얼굴·화풍·인체 규칙은 유지해줘. 필수갈래랑 상황노출 두개를 묶어서 이렇게 가자. 그리고 지금 맡겨놓은 일상컷 1장도 같이 이런식으로」)은 Claude 가 그 컷 지시문(`plan-<세계>/<세계>-casualN-prompt.txt`)의 **자유 설계 덩어리**(`FREE DESIGN:` 줄부터 `Outfit:` 줄까지)를 채운다 — 「…」 다섯 줄(Place · Activity · Pose · Framing · Outfit)만 그 장수(전설 · 성정)에서 출발한 뜻밖이지만 자연스러운 일상의 한 순간으로, 참신함은 장식이 아니라 상황 · 하는 일로. 옷은 우리 옷 목록(`data/casual-tree.json` outfits)에 없는 노출 의상. 갈래 자유 컷은 `Outfit family (required)` 의 갈래 안에서 짓고(큰 범위 — 우리 목록에서 골라도, 지어도 되나 목록에 없는 것 먼저) `Situation (required)` 의 상황 노출 순간을 직접 지어 장면에 담는다(우리 넷 — 젖은 옷 · 바람 · 반쯤 푼 차림 · 흘러내린 어깨끈 — 이 아닌 것 먼저, 2026-11-11 「상황도 열어주자. 옷도 이제 큰범위로만 지정해줘 …」). 머리 줄 · `Recent scenes to avoid` · 필수 줄은 한 글자도 바꾸지 않는다. 채운 덩어리(지시문 전체를 줘도 된다 — 덩어리만 쓴다)를 파일로 `--free N=` 에 준다. 도구가 빈 덩어리 자리에 넣고(다른 줄은 조립부 그대로), 틀 줄이 바뀌었거나 안 채웠으면 그 칸을 건너뛴다. 기록 `generation.free_design`(채운 덩어리) · `free_prompt`(넘긴 글 전체).
- **사건 컷**(2026-11-29 — 계획 줄의 「사건 …」 · 「사건 종류 …」, `IMAGE_RULES.md` 2절 「사건 컷」): 사건 컷은 계획 그대로 그린다(지시문에 EVENT · ACTION 줄 — 손대지 않는다). 자유 설계 칸에 사건 종류가 있으면 덩어리 안 `Event (required — kind: …)` 줄이 있다 — 그 줄은 글자 그대로 두고(도구의 틀 검사가 막는다), 다섯 줄을 그 종류의 사건 하나가 지금 일어나는 장면으로 짓는다(그 장수의 전설 · 성정에서 나오는 일, 진행 중인 순간, 주변의 반응, 인물이 화면의 삼분의 일쯤인 넓은 구도). 노출을 일으키는 사건은 짓지 않는다.
- 자유 설계 글을 쓰기 전에 두 그림 저장소의 `records/*/*-casual*.api25-ui.json` 의 `generation.free_design`(없으면 `free_prompt`)을 훑어 **앞선 자유 설계 컷과 같은 장면 · 같은 옷 · 같은 결을 다시 쓰지 않는다**(지시문의 「Recent scenes to avoid」 도 피한다). 두 장끼리도 장소 · 하는 일 · 옷이 확실히 다르게. 옷 목록(갈래)에 새 옷을 더하지 않는다 — 목록에 없는 쪽이 옷 자유 컷의 몫이다(사용자 2026-11-09 「이걸 얘기해주면 너가 쓸 자료가 더 없어지잖아」).
- 참고 그림은 그 세계에서 사용자가 고른 그림. 우리 2안(3 · 4번, `-altN.png`)이면 도구가 옆 기록(`generation.variant: ours2`)을 보고 일상컷 체형 줄 · 기록을 2안으로 짓는다(`--variant 2` 로 정할 수도 있다). 도구가 768×1152 로 줄여 보낸다(기본, 기록 `generation.ref_sent` — 입력 토큰 약 22% 덜, 2026-11-09 시험에서 얼굴 · 화풍 같았다). 원본으로 보내려면 `--ref-size 0`.

## 3. 막히면(IMAGE_RULES 1절)

도구가 같은 지시문으로 한 번 더 한다. 그래도 막힌 자리는 끝에 「막혀 건너뛴 자리」 로 나온다(종료 코드 3) →
세계 그림 `world … --exposure moderate`(그다음 `low`), 일상컷 `casual … --slots N --exposure N=moderate`(그다음 `low`) — 노출 말고 다른 말은 바꾸지 않는다.
적게에서도 막히면 그 칸만 계획을 바꾼다(일상컷 `casual-plan --slots N --seed <다른 수>`, 세계 그림은 장면 · 자세 칸). 그래도 막히면 그 자리는 멈추고 보고한다.

무기 · 손에 든 물건이 잘리거나 꺾이거나 몸 뒤로 지나가도 **다시 뽑지 않는다** — 시트에 보일 때 한 줄로 알리기만(사용자 2026-11-09 「삼국지 쪽에 무기 잘리는걸로는 이미지 재생성 안하게해줘」).

## 4. 올리기

사용자에게 시트로 보이고 「올릴까?」 — 좋다면:

```bash
node tools/api-draw.cjs stage <장수> --img ../sam-atelier-img-3 $W/<세계>-<고른 것>.png=<세계> $W/<세계>-casual1.png=<세계>-casual1 …
```

- webp(품질 90, 세계 그림 1024×1536 · 일상컷은 계획 화면비대로 — 2:3 1024×1536 · 1:1 1024×1024 · 3:2 1536×1024, 2026-11-23. 도구가 기록 `scene.aspect` 로 크기를 맞춰 부르고 `stage` 가 그 크기를 본다) + 기록(`records/<장수>/<세계>.api25-ui.json` · `<세계>-casualN.api25-ui.json`, `generation` 에 모델 · 엔드포인트 · 사용량 · png_sha256 · retries · GPT 설계 글)을 열린 저장소 `sam-atelier-img-2` 에 둔다(`--img` 를 안 주면 그것, 닫힌 `sam-atelier-img` 는 도구가 막는다). 같은 이름이 두 그림 저장소 어디에든 있으면 멈춘다 — 덮지 않는다.
- 일상 계획도 `records/<장수>/<세계>-casual-plan.api25.json` 으로 둔다.
- 세계 그림을 stage 하면 고른 안을 설계표에 적는다(2026-11-29) — 2안(`-altN`)이면 `data/sam-design.json` 의 `look.pick.<세계> = 2`, 1안 · GPT 설계면 지운다. 코드 저장소에 그 변경을 PATCH 줄과 같이 커밋한다.
- `sam-atelier-img-3` 에 **장수 하나 한 커밋**, `pull --rebase` 뒤 일반 push. 썸네일 · `data/img.json` 은 워크플로가 한다. 코드 저장소 `docs/PATCH.md` 에 한 줄(patch-add).

## 5. 끝에 알린다

`node tools/api-draw.cjs usage $W` — 그 장수의 그림 몇 장 · 막힘 · 출력 토큰 합계. 누적 이미지 수는 세지 않는다(사용자 2026-11-09 「이제 이미지 수 세주는거 안해도 돼」).
