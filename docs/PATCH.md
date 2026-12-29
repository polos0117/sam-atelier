삼국지 그림·도감 변경 기록입니다. 최신 작업을 위에 추가하며, 이전에 기록한 작업과 검수 내용은 그대로 보존합니다.

## 2026-12-29 · gpt · 일상컷 필수 의상 36벌과 공방 체험 세 곳
- data/casual-tree-v2.json — 새 장소에서 일어나는 사건 9개, 소품과 동작 4쌍, 의상과 장소 특징을 동기화했다.
- data/casual-tree.json — 화풍공방 원본에서 필수 세 갈래 옷을 각 12벌씩, 체험 장소 세 곳과 할 일을 동기화했다.

## 2026-12-29 · gpt · 겨울 옷의 노출 단계 유지
- lib/casual-tree-v2.js — winter_wear.covered에 등록된 옷도 선택한 노출 단계와 상황 노출 · 드러내기 · 데니어를 유지한다.

## 2026-12-29 · claude · 필수 갈래 옷 — 겨울 · 연말 역할극 열둘 · 수영복 넷
- data/casual-tree.json · data/casual-tree-v2.json — 사용자 「일상쪽 의상을 변형해서 필수 갈래 의상쪽에 추가할 수 있는지도 검토해줘」 → 「둘 다 넣기」. 화풍공방 공통 표에서 옮긴 역할극 열둘 · 수영복 넷, 크리스마스 파티 옷은 겨울 옷으로(더운 자리 · 더운 철에 안 나온다)
- lib/casual-tree-v2.js — 덮는 옷(표 winter_wear.covered)은 노출 단계를 낮추고 상황 노출을 뺀다. 화면 번호 ?v=wear2
- tests/casual-plan.cjs — 여러 색 묶음의 기대 줄을 그 묶음 색으로 만든다(표본 컷에 배색 위치가 붙자 드러났다 — 지시문은 원래 맞다)

## 2026-12-29 · claude · 공통 일상컷 1순위 — 직업 체험 장소 · 사건 · 소품
- data/casual-tree.json · data/casual-tree-v2.json — 사용자 「각 공방만의 컷들중에 공통 일상컷으로 만들만한 장면들이 있으면 검토해줘」 → 「main 올리고 1순위도 진행」. 화풍공방 공통 표에서 옮긴 것: 장소 열 · 사건 스물 · 소품 다섯(종이 지도 · 편지 · 레코드판 · 도시락 · 소풍 바구니)
- data/casual-variety.json — 그려 놓으면 같은 곳(보석 세공 · 시계방, 대장간 · 유리 공방, 조향실 · 향초 공방)

## 2026-12-28 · claude · 일상컷 옷 · 꾸밈 · 옷 색 늘리기, 겨울 옷 자리
- data/casual-tree.json · data/casual-tree-v2.json — 사용자 「일상컷 의상이랑 색상등도 더 늘려줘. … 드레스, 털옷,털모자,목도리,귀마개,장갑 등등」. 화풍공방 공통 표에서 옮긴 옷 69 · 꾸밈 42 · 겨울 자리 표(winter_wear)
- lib/casual-tree-v2.js — 겨울 옷 · 겨울 소품은 물가 · 목욕 · 더운 철에 안 붙는다(화풍공방 사본)
- lib/prompt-spec.js — 옷 색 묶음 셋과 구체 색을 더한 casual-colors 블록(화풍공방 shared/sync-casual.cjs 가 쓴다)
- tests/casual-expand.cjs · tests/casual-plan.cjs · tests/screen.cjs — 구체 색 수는 모자라지 않은지만, 색 고르기 기대값은 색 표에서 센다
- prompt.html · promptapi.html · api.html — 바뀐 js 의 캐시 번호 wear1

## 2026-12-22 · claude · 일상컷 — GPT 세션이 지은 장면에서 장소 열 · 사건 열, 피하기 소재 넷
- data/casual-tree.json · data/casual-tree-v2.json — 사용자 「각 공방의 gpt 세션 작업 일상컷 내용을 검토해서, 많이 사용됐거나, 독특한 느낌의 장면이 있으면 우리 일상컷 계획기로 옮기는 안 검토해줘.」 → 「셋 다 진행」. 다섯 공방에서 GPT 가 장소 · 하는 일까지 지은 7,266장면을 우리 표와 견줘, 자주 지었는데 표에 없던 장소 아홉(아침 식탁 창가 · 페리 대합실 · 인형극장 · 푸니쿨라 · 바다 풀 · 음악 감상실 · 식당칸 · 미니 골프 · 조각 공원 — 화풍공방 공통 원본)과 궤도 묶음의 무중력 놀이방, 독특한 장면을 사건 열(gpt_* — 두 손 그림자 다리 · 큰 메아리 · 무빙워크 · 문에 끼인 인형 · 철수한 장터 · 잼 방울 · 선 달걀 · 팝콘 · 꽃 포장지 · 멈춘 회전 벨트)로
- data/casual-variety.json — 비슷한 장소에 케이블카 · 푸니쿨라
- lib/prompt-spec.js — 자유 칸의 「자주 쓴 것 피하기」 에 넷 더(붙잡기 · 옷자락 걸림 · 페리 · 아침 식탁 — 12월 장면의 22 · 11 · 9 · 8%). 이 공방 최근 자유 컷에서 세 번 넘게 나올 때만 실린다

## 2026-12-19 · claude · 방향형 컷 — 뒤쪽 몸 방향은 고정형으로
사용자 「뒤 3/4 방향은 고정형으로 돌리게 고쳐줘」 — 삼국 관우 방향형 다섯 장을 그려 보니 뒤 3/4 을 준 두 장이 모두 앞을 보고 그려졌다(손 · 다리 · 받침을 맡기면 모델이 몸까지 앞으로 돌린다).
- `data/casual-variety.json` — 방향형 설정에 `fixed_rear`: 뒤쪽 몸(뒤 3/4 · 뒷모습)은 고정형.
- `tools/casual-plan.cjs` — 추천의 몸이 뒤쪽인 컷은 방향형으로 돌리지 않고(손 · 다리 · 받침 줄을 그대로 싣는다), 방향형 컷의 다시 뽑기는 뒤쪽 몸을 고르지 않는다. 이미 짠 계획 · 기록은 그대로.

## 2026-12-19 · claude · 일상컷 반복 줄이기 2~5단계(신수 · 원소 공방에서 옮김) — 비슷한 장소 · 자세 꼴 · 보조 축 · 방향형 컷 · 장소 세부 조각
- data/casual-variety.json — 새 표(이 공방 몫 — casual-tree*.json 은 화풍공방 공통 원본이 합쳐지는 표라 따로). 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」 → 「일전에 신수, 원소공방에 일상컷 반복을 줄이는 5단계 개선안을 도시, 삼국지, 포켓몬에도 적용해줘.」. version 3 · similar_places 52 묶음(원소 묶음 가운데 삼국 장소 글로도 같은 그림인 것 + 유산 · 무협 — 붉은 담 사당 셋 · 홍등 옛 거리 셋 · 옛 돌계단 셋 · 분장실 · 연꽃 물 …, 세계 글이 다른 세계 안 장소는 그 세계만) · similar_presets(314 추천 → 276 꼴) · caps(기록 279 묶음 1,674 장면 컷을 세어 — 서기 3 · 받침 없음 4 · 눈높이 3 · 카메라 보기 2 · 머리 = 몸 3, 무게 0.1) · aux · staging(고정형 갈래 · 다시 뽑기 규칙 — 삼국 첫 재기에서 바닥 카메라가 6.9 → 18.1% 로 몰려 바닥 0.1 · 벌레 눈 0.15 무게) · place_parts 53 곳(그림 저장소 다섯 기록의 트리 장소 장면 컷 6,779 장 쓰임 50.5% — 원소와 장소 글이 같은 13 곳은 그 조각 그대로, 40 곳 새로)
- tools/casual-plan.cjs — 2 · 3단계 varyRoom(묶음 안 비슷한 장소 · 같은 자세 꼴은 후보에서 먼저 거르고 쏠림 상한은 무게) · sibPlaceW · sibShapeW · auxize(보조 축 늘 고르기), 4단계 stagize(방향형 컷의 몸 · 머리 · 카메라 · 시선을 묶음 안에서 고르게 다시 — 뒷모습 · 돌아보기 추천은 방향 그대로, 무기 · 갑옷 손질 컷은 고정형), 5단계 partize(덜 쓴 조각부터 · 자세 · 받침 · 소품 · 사건 · 순간이 기대는 물건은 꼭 — 사건의 needs 도 본다: 원소엔 없던 것, 재기에서 연못 사건에 물 조각이 빠졌다). 셋째 판(loose — 새 규칙만 풀고) · check 에 판 컷 규칙 · 쓴 횟수(spot · depth · view · 꼴 · 보조 축 · 자세 짝 · 조각) · 따로 된 난수라 옛 씨앗의 장면은 그대로. temperCuts — 판이 적힌 묶음에 같은 반응이 둘이면 씨앗을 바꿔 다시 나눈다(방향형 컷에서 기질 행이 더 자주 되풀이됐다)
- lib/prompt-sam.js — 방향형 컷(scene.staging)은 SUPPORT · 손 · 팔 · LEGS 줄 대신 MOMENT(어느 손인지 말하지 않는 순간 글 — 검결 손가락도) · STAGING 한 줄, PROP 은 「무엇을 든다」 만(「it is all she holds」 없음 — 사용자 「시키지 않은 소품 방지는 빼줘봐」), 기질 반응은 손 좌우 없이. placeParts 가 있으면 Place 줄을 「core, layout — d1, d2 and d3」 로. SCENE_V2 에 vary · varyLoose · staging · placeParts. 칸 없는 옛 계획 · 옛 기록은 글자까지 그대로(기록 2,500 장 고치기 전 · 뒤 지시문 같음, 기록 --check 12 묶음 앞뒤 같음)
- lib/prompt-spec.js — CASUAL 일상컷 칸에 propStage · staging · stagingNoMoment · stagingMomentEn(지휘봉 · 포권)
- lib/prompt-gpt.js — 구조형이 MOMENT · STAGING 줄을 Action 칸으로 옮기고, 방향형 컷엔 Held item 「none」 을 싣지 않는다
- tests/casual-plan.cjs — 2~5단계 칸(표 꼴 · 새 묶음의 규칙 · 판 없는 옛 컷엔 안 걸림 · 방향형 지시문 · 순간 글 · 상한 거르기 · 조각 꼴 · 꼭 싣는 것 · 덜 쓴 것부터). 재기(장수 8 × 세계 셋 = 24 묶음, 같은 씨앗): 묶음 안 비슷한 장소 쌍 1 → 0 · 같은 자세 꼴 쌍 1 → 0 · 자세 추천×구도×카메라×몸 조합 80 → 118 가지(두 번 넘게 쓴 조합의 장 43.1 → 8.3%) · 보조 축 빛 63 → 100% · 깊이 49 → 95% · 화면 자리 28 → 88% · 시점 20 → 38% · 날씨 17 → 37% · 순간 14 → 29% · 눈높이 카메라 50.7 → 25.0% · 카메라 보기 26.4 → 13.2% · 머리 = 몸 44.4 → 36.8%(서기 · 받침 없음은 자세 몫이라 그대로) · 방향형 48.6% · 같은 장소 컷끼리 Place 줄 1.00 → 1.51 가지(조각 있는 곳 2.13) · 묶음당 계획 0.87 → 1.45 초
- tests/prompt-v2.cjs · tests/casual-events.cjs — 새 묶음 씨앗으로 표본이 바뀐 곳만: 방향형 컷의 기질 반응은 손 줄을 대신하지 않는다(손 줄이 처음부터 없다 — 좌우 · 팔 줄 없음을 본다), shade 글 표본에서 색 자리(placement)를 뺀다, 틀 사건 표본 2 → 1 장 이상(씨앗 4~7 · 72 묶음에서 세면 11 → 20 장 — 줄지 않았다)
- AGENTS.md · IMAGE_RULES.md — 표 칸 이름 · 규칙 한 단락씩

## 2026-12-17 · claude · 자세 모순 검사에 방향형 컷 규칙(G) — 공용 원본 맞춤
- tests/pose-scan.cjs — 공용 원본(화풍공방 `shared/tests/`) 맞춤. 신수 공방이 일상컷 「방향형 컷」(손 · 다리 · 기대는 곳을 그림 모델에 맡기는 컷 — 사용자 「캐릭터 외형과 화풍은 엄격하게 고정하고, 장면 연출은 생성 모델에 좀 더 자유를 주는 방향」)을 들이며 규칙 G 를 더했다: 방향형 컷엔 STAGING 줄이 꼭 하나 · 두 손 · 다리 · 받침 줄과 그 줄을 가리키는 글이 없고, 고정형 컷엔 STAGING 줄이 없다. 이 공방은 아직 방향형을 안 써서 「고정형엔 STAGING 없음」 만 본다(통과)

## 2026-12-17 · claude · 일상컷 계획기 기록 읽기 구멍 막기(사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」 → 「opus5.5 에 맡겨서 작업 진행해줘」 — 1단계 기록 참조 검증에서 나온 구멍)
- tools/casual-plan.cjs — 짤 때 쓴 횟수 기록(`--usage`, 기본 그림 저장소 다섯의 records)이 하나라도 없으면 멈춘다(전엔 하나라도 있으면 없는 것을 조용히 빼고 짰다). 준 폴더에 일상컷 기록 꼴(`<장수>/<세계>-casualN.<화풍>-ui.json`)이 하나도 없거나(사본 · 요약 · 색인 폴더 — 「이 폴더에는 일상컷 기록이 없다」) · 경로의 그림 저장소 이름이 다섯이 다 안 들었거나 · 다른 장수 컷을 0 개 셌으면 멈춘다(`readGaps`). 코스프레 기록(`--cosplay-usage`)도 같은 검사 — 전엔 이 옵션을 주면 저장소 검사를 건너뛰었다. 일부러 비우는 길은 `none` 하나. 그림 저장소 계획 파일 1,276개 가운데 사본 · 요약 폴더 270 · 색인 30 · 그 날 열린 저장소만 약 144개가 이렇게 짜였다. `plan.json` 의 `read` 에 `usage`(폴더마다 센 컷 · 합계 — 신수 공방 꼴) · `cosplay`(폴더마다 기록 수 · 코스프레 줄 · 예약 · 합계)를 남긴다. 쓴 횟수는 세계마다 다시 읽지 않고 한 번만 센다 — 같은 씨앗 계획은 고치기 전과 글자 그대로. `--check`(올린 옛 계획 · 기록 검사)는 이 규칙에 안 걸린다
- tests/casual-plan.cjs — 「기록 읽기」 칸: read.usage · read.cosplay 꼴 · 없는 폴더 · 색인 폴더 · 저장소 뿌리 · 저장소 이름 일부만 · `--cosplay-usage` 색인 → 멈춤, none 은 그대로, `--check` 는 안 걸린다
- docs/IMAGE_AUTOMATION.md · AGENTS.md — 사본 · 요약 · 색인 폴더를 `--usage` · `--cosplay-usage` 로 주지 않는다 — 그림 저장소 다섯을 받아(기록만 받는 sparse 도 된다) 기본값으로 짠다, 빠지면 계획기가 멈춘다

## 2026-12-15 · claude · 검사 고르개 — 바꾼 파일에 걸린 검사만(사용자 「검사 비율 줄여줘」)
- tools/check.cjs — 새 도구(화풍공방 `shared/tools/` 사본). `node tools/check.cjs` 한 줄이 바꾼 파일(origin/main 과 견줘 커밋한 것 + 아직 안 한 것)에 걸린 검사만 골라 돌린다. 걸린 파일은 검사 글에 적힌 파일 이름을 따라가 찾고(실제로 읽는 파일과 견줘 놓친 것 없음), 같은 입력으로 이미 통과한 검사는 건너뛰고(`.git/atelier-check.json` — 커밋 안 됨), 무거운 검사는 바뀐 파일의 짝일 때만 돌고 나머지는 「미룸」 으로 이름만 알린다(`--heavy` · `--all` · `--list` · `--why`). 전체 36개 490초 — 트리 표(data/casual-tree-v2.json) 하나를 바꾸면 26개 473초 → 16개 57초, 조립기(lib/prompt-sam.js) 20개 433초 → 13개 100초
- tests/check.json — 이 공방 설정: 무거운 검사(10초 넘는 것) 13개와 잰 시간 · 짝(pair) — lib/prompt-*.js → prompt-* · *.html → screen.cjs · lib/*.css → screen.cjs · lib/tianxia* → tianxia-screen.cjs · lib/draft2/** → draft2-* · 환경 변수가 없으면 건너뛸 검사 — draft2-screen.cjs(PHASER_JS) · 폴더를 통째로 읽는 검사 — words.cjs(*.html lib/*.js)
- AGENTS.md — 「검사」 절 머리에 규칙: 검사는 이 한 줄로 일 한 묶음 끝에 한 번, 고치는 중간마다 돌리지 않고 아래 목록을 줄줄이 돌리지 않는다(「바꾼 만큼만」 이 CLAUDE.md 에만 있어 GPT 세션이 읽는 이 문서에는 검사 목록만 있었다)
- CLAUDE.md — 같은 규칙 한 줄

## 2026-12-15 · claude · 검사 손질 — 느린 곳 셋 · 낡은 단언(사용자 「검사 수정 실제로 진행해줘」)
- lib/casual-tree-v2.js — 공용 원본(화풍공방 shared/) 맞춤: `by()` 가 표 배열을 처음 볼 때 열쇠 색인을 지어 둔다(줄 하나 찾을 때마다 배열을 훑던 것 — 계획 · 지시문은 고치기 전과 글자 그대로, 계획 시간은 절반쯤). `freeCheck` 의 틀린 것 글은 영어로 — 화면이 싣는 모듈에 한글 문장이 들어가 tests/words.cjs 가 깨져 있었다
- tools/casual-plan.cjs — 코스프레 이름 견주기(`normName` · `cosChar` · `cosplayTally` 의 다른 표기 찾기)를 게임 줄마다 색인으로. 쓴 줄마다 그 게임의 캐릭터 · 다른 표기를 다 다시 견줘 tests/casual-plan.cjs 의 78% 가 여기였다 — 509초 → 138초, 출력 그대로
- tools/casual-tree-v2.py — `preset_places` 가 소품 · 동작의 장소 목록을 추천마다 한 번만 편다(장소마다 다시 펴고 있었다). `places-all` 출력은 그대로, tests/casual-tree-v2.py 160초 → 16초 · `check` 2초 → 0.3초
- tests/casual-expand.cjs — 새 갈래 옷 수의 위쪽 한도(20벌)를 뺐다. 옷을 더 넣으며(스트리트 21 · 클럽 22) 깨져 있었다 — 모자라지 않은지만 본다
- tests/casual-tree.py — 세계 안 장소 「꼭 같다」 → 「다 있다」(nation_games 가 들어오며 깨져 있었다)
- tests/casual-tree-v2.py — 낡은 단언 넷: 게임 패드 · 휴대용 게임기 「없어야 한다」 뺌(2026-11-25 사용자 말로 넣은 소품) · 「그 물건」 동작 수 4 → 넷이 다 있나(sig_work) · 서는 자세 예외에 climb_frame(놀이터에서만 — 제 받침) · 「앉은 자리 말고는 다 선다」 뺌(무중력 라운지 · 다이빙 풀)
- tests/api-draw.cjs — 자유 설계 덩어리 비율 틀림을 영어 글로 본다(freeCheck)

## 2026-12-15 · claude · 자세 모순 고치기 5 — 남은 직업컷 줄 · 시선(C-7)(사용자 「남은것 작업해줘」)
- tests/own-check.cjs — 공용 원본(화풍공방 shared/tests) 맞춤: C-7 시선 규칙을 더했다. 자세 추천 시선이 카메라인데 글이 「watching · surveying · looking over …」, 든 것인데 「watching the …」, 위인데 「looking down」 이면 틀림(하이픈 낱말 「bird-watching」 은 뺀다)
- data/casual-own.json — 시선 어긋난 직업컷 23줄(원소 hip_contra 류 「watching the river」 → 장면은 남기고 「looking straight at the camera」, 제갈량 바람개비는 든 것을 본다)

## 2026-12-15 · claude · 자세 모순 고치기 4 — 쥐는 법(G) · 뒷모습 코스프레 상징 줄 · jog_env 이름(사용자 「추천대로 진행」)
- data/temper.json · lib/temper.js — 공용 원본 동기화: (G) held.placed 에 「over the shoulder · held tightly · clutched tight/close · held close」 — 든 것 글이 손 자리를 정하면 세계컷 기질 쥐는 법을 안 붙인다(삼국 주창 「a heavy guandao carried over the shoulder」 · 원술 「the imperial jade seal held tightly」 — 다른 공방 설계표엔 해당 없음). 원술은 지금 화풍 1안을 그렸고 1안 지시문의 쥐는 법 말이 빠진다 — 사용자 결정, 새로 그릴 때만
- lib/casual-tree-v2.js — 공용 원본 동기화: farSignTail — 뒤쪽 몸(뒤 3/4 · 등) 코스프레 컷의 상징 줄 끝에 「뒤에서 보이는 것으로만(머리 장식 · 등 문장 · 망토 · 메거나 든 것), 앞을 렌즈로 비틀지 않는다」
- lib/prompt-sam.js — 코스프레 상징 줄에 farSignTail
- data/casual-tree-v2.json — jog_env 한글 이름 「조깅 — 풍경 속 옆모습」 → 「조깅 — 풍경 속 뒷모습, 어깨 너머 돌아보기」(값이 뒤 3/4 + 어깨 너머)
- tests/own-check.cjs — 공용 원본 동기화: jog_env 를 빼던 줄을 없앰
- prompt.html · promptapi.html · api.html — ?v=pose4

## 2026-12-15 · claude · 자세 모순 고치기 3 — 직업컷 글 · 소품 동작(C-3 · C-4 · C-5) · 재발 방지 검사와 일하는 법(H-1 · H-3 · H-4)(사용자 작업 지시문 「자세-모순-고치기」)
- lib/casual-tree-v2.js · data/casual-tree-v2.json — 공용 원본 동기화: 소품 동작 sig_work(「works with {prop}」 · 손 자리는 직업컷 장면 메모가 정한다, own_only — 직업컷만), useFits 가 own_only 동작은 ownProp 있는 컷만
- data/casual-own.json — (C-4) sig_both 인데 두 손으로 일하는 글(연주 · 깎기 · 크랭크 …) 84줄 → sig_work, (C-5) tool_fix 인데 드라이버 일이 아닌 줄 21 → sig_work + prop 「the piece in front of her」
- data/casual-tree-v2.json — 추천 한글 이름에 방향 더함(mg_isle 「(뒷모습)」, 어깨 너머 돌아보기 추천 uw_glass_side · sp_balloon · cp_roof_rail · curtain_open_waist · conduct_beat_three 「(어깨 너머 돌아보기)」), kneel_clasp note(열쇠 이름은 옛 뜻)
- tests/own-check.cjs — 새 검사(공용 원본): 직업컷 활동 글 × 자세 추천 · 소품 동작(두 손 모음 · 두 손 · 허리 손 · 무릎 · 앉기 · 웅크림 · 걷기 · 돌아보기 · 도구인데 소품 동작 없음) + 추천 한글 이름의 방향(H-3)
- tests/casual-tree-v2.cjs — signature 소품 동작 4 → 5(sig_work)
- AGENTS.md — 「자세 · 손 · 직업컷 글을 같이 본다」 절(H-4), CLAUDE.md — 검사는 바꾼 만큼만 목록에 own-check · pose-scan 한 줄
- prompt.html · promptapi.html · api.html — casual-tree-v2.js ?v=pose3

## 2026-12-15 · claude · 자세 모순 고치기 2 — 뒷모습 상황(D) · 옆모습 카메라 쪽 소품(E) · 이것만 든다 × 반응 물건(F) · 조립 지시문 검사(H-2)(사용자 작업 지시문 「자세-모순-고치기」)
- lib/casual-tree-v2.js — 공용 원본 동기화: (D) situOk — 상황 표 front 줄(앞에서만 보이는 상황)은 뒤쪽 몸(뒤 3/4 · 등) 컷에 안, (E) useFits — 「toward / at the camera」 소품 동작(건배 · 내밀기 · 전단 · 물총 · 의자 돌리기)은 옆모습 컷에 안
- lib/temper.js · data/temper.json — 공용 원본 동기화: (F) tags.gives — 다른 물건을 쥐여 주는 행 · 덧손 25(폰 · 페이스트리 · 물 한 잔 · 수첩 · 동전 · 찻잔 …)은 소품을 든 컷(hold · work)에 안
- lib/prompt-spec.js — 상황 노출 undone · knot · tie_loose · sleeves_up · snow_flurry · dryer_gust 에 front: true
- tests/pose-scan.cjs — 새 검사(공용 원본, 손으로 고치지 않는다): 표본 카드 여섯 × 세계 × 씨앗 하나로 묶음 여덟 장 + 직업컷을 지어 A-1 · A-2 · B · C · D · E · F 모순이 하나라도 나오면 1. 기질 표 · 상황 노출 · 소품 동작 · 자세 추천을 고치면 돌린다
- prompt.html 등 — casual-tree-v2.js · temper.js · prompt-spec.js ?v=pose2

## 2026-12-15 · claude · 자세 모순 고치기 1 — 기질 반응 방향 · 뒤쪽 몸 손(A · B) · 직업컷 반응 몸만(C-6) · 직업컷 글 맞추기(C-1 · C-2)(사용자 작업 지시문 「자세-모순-고치기」)
- lib/temper.js · data/temper.json — 공용 원본(화풍공방 shared) 동기화, 7판: (A-1) 뒤 3/4 컷에서 반응은 카메라 쪽 팔만 쓴다(nearArm — 공용 rearNear 와 같은 셈, 먼 팔은 몸 뒤로 숨는다) · (A-2 · B) 컷 꼬리표 square · headfront · angled · rear · lookback 과 표 tags.dir_square · dir_look_back · dir_turn 으로 반응 글의 몸 · 고개 방향이 구도 줄과 부딪히는 행을 거른다(뒤 3/4 컷엔 얼굴 행도 안) · (C-6) 직업컷은 반응이 몸 · 얼굴 행만, 덧손 없이. 표본(삼국 1008 · 도시 738장): A-1 22 · 10 → 0, A-2 16 · 9 → 0, B 26 · 18 → 0, 반응 붙는 컷 수 그대로
- lib/prompt-sam.js — dropSides 에 t.v2(뒤쪽 몸 카메라 쪽 팔)
- data/casual-own.json — (C-1) kneel_clasp 줄 26 「hands clasped / together / folded」 → 「one hand resting on her knee」(추천은 2026-11-23 부터 한 손 무릎), ankles_sit 3 「her hands in her lap」 → 「one hand in her lap」, (C-2) pocket_look 11 「one hand at her waist / on her hip」 → 「her free hand tucked in her pocket」
- tests/prompt-v2.cjs — dropSides 에 표를 넘긴다
- prompt.html · promptapi.html — temper.js · prompt-sam.js ?v=pose1

## 2026-12-15 · claude · 새 다리 자세 열 — 공통 v2 자세 · 장소 특징 · 추천(사용자 「새 다리 자세 진행」)
- data/casual-tree-v2.json — 공통 원본(shared/sync-casual.cjs) 동기화: 자세 열 — 한쪽 다리 뒤로 접어 서기 · 징검다리 건너기 · 웅덩이 뛰어넘기 · 해먹에 누워 흔들리기 · 벤치에 누워 한쪽 무릎 세우기 · 빙글 돌기 · 신나서 뛰어오르기 · 달리기 · 얕은 물에서 물 차기 · 앉아 구두 신기(다리가 보이는 무릎 위 · 전신 · 배경 구도만, 해먹 · 벤치는 전신 · 배경만), 장소 특징 stones · hammock · bench · wade(그 공방에 있는 장소에만), 두 팔 균형 손 · 하이힐 신기 손이 새 자세를 받고, 추천 열(달리다 뒤돌아보기 포함). 시험 계획(도시 810 · 삼국 540 · 원소 540 · 신수 1620컷)에서 새 자세 31 · 12 · 10 · 59컷

## 2026-12-15 · claude · 지시문 검토 5묶음 — 시간 · 날씨 · 재질 · 소품 글 순서(사용자 「응 진행해줘」)
- lib/casual-tree-v2.js — 공용 원본 동기화: propAction(소품 동작 글의 {prop} 자리가 문장 가운데면 소품 글 첫 마디만 넣고 쉼표 · 「 — 」 뒤 꾸밈은 문장 끝에 — 검토 C433), 사건 틀 {her_gift} · {her} 는 소품 글 첫 쉼표 앞까지
- lib/prompt-sam.js — PROP 줄을 propAction 으로(꾸밈은 문장 끝 — 「…, its brim edge glowing faintly at chest height」 같은 것)
- prompt.html · promptapi.html · api.html — ?v=audit5

## 2026-12-15 · claude · 지시문 검토 4묶음 — 자유 설계 제출본 분리 · 비율 · 구도 규칙(사용자 「4번 묶음 진행」)
- lib/casual-tree-v2.js — 공용 원본 동기화: freeSubmit(채운 자유 설계 지시문에서 설계 주문 줄 — 머리 · 피할 최근 장면 · 자주 쓴 소품 · 사건 종류 · 사건 거리 · 기질 · 옷 갈래 · 같은 묶음 옷 말고 · 열린 상황 목록 — 을 뺀 제출본), freeCheck(안 채운 줄, Framing 이 Output · FRAME 줄과 다른 비율 · 방향 — 검토 I118)
- lib/prompt-spec.js — FREE_DESIGN.head 자유 설계 머리말 끝에 네 문장 — 한 순간만(검토 C059), 출력 비율로 Framing(I118), 활동 물건이 다 보이는 구도(S216), 그림 모델엔 채운 줄만 간다
- tools/api-draw.cjs — 자유 설계 컷은 freeCheck 로 거르고 제출본으로 그린다, 기록 submitted_prompt(prompt_sha256 도 보낸 글)
- lib/api-run.js · api.html — API 생성 탭도 GPT 가 쓴 글의 제출본을 그린다(casual-tree-v2.js 를 읽는다, api-run ?v=10), 기록 submitted_prompt
- tools/prompt-pack.cjs — submit 명령(채운 지시문 → <파일>-submit.txt, 비율 틀리면 1) · INDEX 자유 설계 절에 「제출본으로 그리고 기록 submitted_prompt」
- tests/api-draw.cjs — 제출본 · 다른 비율 거절
- IMAGE_RULES.md · docs/IMAGE_AUTOMATION.md — 제출본 절
- prompt.html · promptapi.html — prompt-spec · casual-tree-v2 ?v=audit4
- 최근 장면 목록 자르기는 넣지 않았다 — 계획기가 이미 첫 마디만(firstClause) 써서 장면당 가장 긴 것이 236자

## 2026-12-15 · claude · 지시문 검토 3묶음 — 구도 범위 + 구도 비율(사용자 「3번 묶음 진행」 · 구도 제안 · 「전신 하나를 줄이고 허리 위를 하나 늘려줘」)
- lib/casual-tree-v2.js — 공용 원본 동기화: 구도 몫 frameQuota · frameAlloc · frameCap(가까이 13 · 허리 22 · 무릎 25 · 전신 25 · 배경 15 — 여덟 장 1 · 2 · 2 · 2 · 1, 열한 장 1 · 2 · 3 · 3 · 2), 발이 안 보이는 구도면 옷 글에서 신발 조각 빼기(fitOutfit), 얼굴 클로즈업엔 팔 한 줄(armText) 없음, 다리가 특징인 옷(미니 · 반바지 · 높은 트임 · 스타킹)은 가까운 컷에 안 고름(코스프레 빼고)
- lib/temper.js — 공용 원본 동기화: 얼굴 클로즈업이면 기질 반응의 팔 줄 없음
- data/casual-tree-v2.json — 허리 · 무릎에서 일어나는 사건(매듭 다시 묶기 · 벨트 · 무릎 위 뜨개 · 고양이 …)은 그 부위가 보이는 구도만, 걷기는 무릎 위 이상 · 한 발 올리기는 허리 위 빼고, 전신 구도 글에 「화면 높이를 크게 채운다」
- tools/casual-plan.cjs — 구도를 여섯 가지 고루 대신 공용 frameQuota 몫으로, 묶음 규칙 · 둘째 판 거르기의 구도 한도도 frameCap 으로(하반신이 보이는 구도: 실측 49~64% → 시험 70~82%)
- lib/prompt-sam.js - 조립부 — Outfit 줄에 fitO(발이 안 보이는 구도면 신발 조각 빼기 — 직업컷 · 코스프레 원문은 그대로), 얼굴 클로즈업이면 팔꿈치 꼬리 없음
- tests/prompt-v2.cjs — 기질 팔 줄 검사는 얼굴 클로즈업 빼고
- prompt.html · promptapi.html — casual-tree-v2.js · temper.js · prompt-sam.js ?v=audit3

## 2026-12-15 · claude · 지시문 검토 2묶음 — 눈 · 손 · 기질 반응(사용자 「2번 묶음 진행」)
- lib/temper.js · data/temper.json — 화풍공방 공용 원본(shared)에서 동기화: 「her own thing(s)」 반응은 소품을 들거나 쓰는 컷만(tags.own_things), 장면 메모(직업컷 activity)가 손을 말하면 손을 대신하지 않음, 물건을 머리에 얹는 반응(mischievous.familiar.1)은 두 손 찬 컷 금지 — 검토 P044 · P001 · 101건(pkm 직업컷 20,500 재현: P044 꼴 397→0, P001 꼴 509→0)
- lib/prompt-spec.js — 표정 꼬리 「눈을 뜬다」 를 heavy_lidded · pout_kiss 에선 뺀다(exprTailSkip)
- prompt.html · promptapi.html — prompt-spec.js ?v=audit2

## 2026-12-15 · claude · 지시문 검토 1묶음 — 작은 확실한 수정(사용자 「1번부터 시작」)
- tools/casual-plan.cjs — 직업컷(ownCut) 표정에서 입술 내밀기(EXPR_PRESET_ONLY)를 뺀다 — 자세의 시선 줄과 「눈 감고 입술」 이 부딪혔다(검토 S202 · E024)
- data/casual-tree-v2.json — 손 hip 글 「rests on her hip」 → 「rests at her waist, elbow out」(허리 위 컷의 「골반은 화면 밖」 과 부딪혔다)
- lib/prompt-spec.js — 상황 knot · waist_tied 는 허리 위 이상 구도만(frames), waist_tied 의 옷 조건에서 coat · parka · trench 빼기(검토 S008 — 코트 입은 채 허리에도 묶음)
- lib/prompt-spec.js — 실루엣 줄 「keep its materials」 → 실루엣이 말한 재질이 의상 갑옷 재질을 대신한다(검토 S001 — 비늘 갑옷 + 등나무), kv 낱말 상한 930 안으로 짧게
- tests/prompt-v2.cjs — 코스프레 Outfit 기대 글을 조립부와 같게(성인의 덮는 재단은 en_adult — 캐릭터 위주 뒤 이 씨앗이 sporty 를 뽑았다)
- prompt.html · promptapi.html — prompt-spec.js ?v=audit1

## 2026-12-14 · claude · 동물 무늬 · 가죽 · 페이크 퍼 옷 열일곱(사용자 「레오파드 가죽이랑 털옷 넣어줘. 비슷한 계열 옷 더 넣어도 좋을거 같은데」)
- data/casual-tree.json · data/casual-tree-v2.json — 화풍공방 공통 원본 동기화(레오파드 아홉 · 지브라 · 파이톤 · 스네이크 · 크록 · 타이거 · 카우 · 화이트 폭스 · 밍크 — 털은 faux-fur, start_median)

## 2026-12-14 · gpt · 게임과 애니·만화 코스튬 921명 추가
- data/game-cosplay.json — 붕괴 두 작품·명조·니케·젠레스 존 제로·페그오·원신 400명을 포함해 561명 추가(472 → 1,033명). 주인공 고정 6작품은 이전 기록과 의상 문구를 보존하도록 추가 인물을 코스튬 전용 목록으로 분리했다.
- data/anime-cosplay.json — 메구밍을 포함한 코노스바 14명·DC 55명·마블 85명 등 360명 추가(203 → 563명). 두 작품의 기존 키를 유지하고 표시 이름을 영화에서 전체 시리즈로 넓혔다.

## 2026-12-14 · claude · 코스튬 고르기 캐릭터 위주(사용자 「케릭터 위주로 변경해줘」)
- tools/casual-plan.cjs — 게임 · 작품을 남은 인원의 제곱근 무게로 먼저 뽑던 것(11-15 B)을 캐릭터 한 줄(cosplayPool)에서 바로: 안 입은 캐릭터 가운데 여자 2 · 남자 1, 다 입었으면 덜 입은 캐릭터. 목록 없는 옛 꼴 빈자리는 한 자리씩(pick). cosplayWeight 뺌
- data/game-cosplay.json — 게임공방 원본 사본(주인공 female)
- tests/casual-plan.cjs — 무게 고르기 검사를 캐릭터 위주로(게임이 나오는 비율 = 캐릭터 무게 합 비율)

## 2026-12-14 · claude · GPT 구조형이 의상 디테일 줄을 옮기게 · api-draw 검사 코스프레 재단 열쇠(사용자 「응 그 둘도 고쳐줘」)
- lib/prompt-gpt.js — COSTUME DETAILS(Costume details) 줄을 Costume 칸 「Details: …」 로 — 11-29 의상 디테일 칸 뒤로 GPT 세션 묶음에서 이 줄이 빠지고 못 옮긴 줄로 남았다(도겸 samguk)
- tests/prompt-gpt.cjs — 디테일 글이 Costume 칸에 들어갔는지까지 본다
- tests/api-draw.cjs — 재단 열쇠를 lib cosplayCut 과 같게(gc_<재단>__<옷> 의 __ 앞) — 12-07 코스튬 목록 뒤로 재단을 못 찾아 en_adult TypeError

## 2026-12-14 · claude · 그린 장수 검사가 지금 판 그림을 알게(사용자 「원래 실패하던 검사 셋도 고쳐줘」)
- tests/prompt-snapshot.cjs — 묶음 셈의 그린 상태를 그 장수 실제 상태(새 판 · 옛 판만)로, 안 잠긴 쪽 기대도 도구 lockedBy 와 같게 — 유비가 지금 판 그림을 받아 「옛 판만」 가정이 깨졌다
- tests/prompt-v2.cjs — 1안 가르마 · 길이 · 디테일 · 가슴 재단 「없음」 은 옛 판 그림만 있는 장수에만(진도 · 황월영이 12-13 지금 판으로 그 설계 그대로 그려졌다 — drawn_new), 그림 없는 장수 디테일 수는 따로 센다

## 2026-12-14 · claude · 공통 옷 11 · 장소 4 · 자세 · 세계 원단 · 배색 위치(사용자 xlsx 검토 「응 순서대로 진행해줘」 2번)
- data/casual-tree.json · data/casual-tree-v2.json — 화풍공방 공통 원본 동기화(장소 4 · 옷 11 · 자세 · 손 · 추천 · start_median), 세계 원단 18(삼국 · 판타지 · 메카 몫) · 배색 위치 축
- lib/casual-tree-v2.js — 공용 모듈 사본(세계 원단 · 배색 위치)
- tools/casual-plan.cjs — ambient 가 세계를 받아 옷 꾸밈에 넘김(나라 안 · 판타지 시대 컷만 세계 원단 — 지금 · 유산 장소 컷은 0), 세계컷 색 컷은 배색 위치도 지움(검사도)
- tests/casual-plan.cjs — 입술 내밀기 자세 컷이 반응을 비우는 것(reactionWhy pose_expr, 12-09)을 검사가 알게 — 새 옷으로 씨앗이 바뀌어 유장 삼국 6번에서 드러남
- prompt.html · promptapi.html — casual-tree-v2.js ?v=wfab1

## 2026-12-14 · claude · 일상컷 세계컷 색(원소 · 도시 · 신수에서 옮김)

사용자 「응 순서대로 진행해줘」(검토 1c — 네온 라임처럼 세계와 먼 색이 늘 묶음 색에서만 나오던 것).

- tools/casual-plan.cjs — 세계 묶음의 장면 컷 가운데 셋(WCOL_N)은 옷 색 묶음 · shade · 무늬 대신 세계컷 색(wcol). 코스프레 · 자유 설계 · 옷 자유 칸 · 색 고정 옷은 빼고 갈래를 돌려 가며, 장면 · 색과 따로 된 난수. 묶음 규칙(셋까지 · 맞는 컷에만 · 옷 색과 같이 없음) · 계획 줄 표시
- lib/prompt-sam.js — 세계컷 색 컷은 옷 색 줄 대신 「World colours:」 줄(고른 세계컷 디자인의 팔레트, GPT 자유 설계면 팔레트 없는 글) · 긴 판엔 WARDROBE 뒤 예외 줄. 장면 목록(SCENE_V2) · 단락 판 정규식에 wcol
- lib/prompt-spec.js — CASUAL.worldCut(colour · colourFree · long) 글
- prompt.html · promptapi.html — prompt-spec.js · prompt-sam.js ?v=wcol1
- tests/casual-plan.cjs — 세계컷 색 컷은 옷 색 줄 대신 World colours 줄 · 묶음에 셋까지
- tests/prompt-v2.cjs — 색 묶음 컷을 찾는 시험이 씨앗 몇 개를 돌아본다(세계컷 색이 색 컷 셋을 가져가서)

## 2026-12-14 · claude · 필수 칸도 어색한 조합(물 없는 곳의 수영복) 덜 고르기
- tools/casual-plan.cjs — 사용자 「응 순서대로 진행해줘」(일상컷 검토 1번): 노출 · 세계 안 필수 칸이 길(장소 · 계열)을 고를 때 어색한 조합 감점(AWKWARD_WEIGHT 0.15)을 안 받아, 수영복 필수 컷이 잔도 · 낙봉파 · 차밭 같은 물 없는 곳으로 갔다(삼국 수영복 434장 중 82장). 일반 칸과 같은 감점(awkW)을 곱한다 — 어색한 길 몫 31% → 6%(쓴 횟수 같을 때)

## 2026-12-14 · claude · 그림 저장소 다섯째 sam-atelier-img-5 연결 — 새 그림은 다섯째, 넷째는 교체만
- 사용자 「원소, 신수, 삼국지 공방의 그림 저장소 윗 버전으로 올려줘. pages랑 secret  작업은 다 해놨어.」 — 새 그림은 다섯째 sam-atelier-img-5(4 번)에, 넷째는 이제 닫힘(이미 있는 이름의 교체만). 기록 · 잠금 자리는 그대로. 다섯째 저장소엔 README · .nojekyll · 썸네일 워크플로(img-4 와 같은 꼴) · img/thumb · records 뼈대를 올렸다(5c408a3). 넷째 연결(2026-11-30)과 같은 꼴
- tools/img-repos.cjs · tools/register-images.py(SHARDS · EXTRA_DIRS img-5) · tools/casual-check.py · tools/casual-plan.cjs(COSPLAY_REPOS) · tools/sam-design.py(IMG_REPOS) — 저장소 차례 끝에 sam-atelier-img-5(4 번, 열림). 3 번은 닫힘(교체만)
- lib/img.js — BASES 다섯째 주소, html 여덟의 img.js ?v=5
- .github/workflows/register-images.yml — 다섯째 받기(img-repo-5 · img-5 잇기), 일상컷 색인 · 고른 안 --repos 에 img-repo-5
- .gitignore — /img-5 · /img-repo-5
- tools/api-draw.cjs — --img 기본이 다섯째(설명 글)
- IMAGE_RULES.md 3 · 4절(표에 4 번 줄) · AGENTS.md · README.md · docs/IMAGE_AUTOMATION.md · .claude/skills/api25/SKILL.md — 새 그림은 sam-atelier-img-5
- tests/api-draw.cjs · tests/casual-plan.cjs · tests/register-images.py — 다섯째

## 2026-12-13 · claude · 공방 공통 일상컷 장소 16 · 옷 20 넣기
- data/casual-tree.json — 공통 장소 16(라벤더 들판 · 벚꽃 길 · 은행나무 길 · 과수원 · 포도밭 · 등대 절벽 · 항구 잔교 · 갯바위 · 도예 공방 · 피아노 연습실 · 레코드 가게 · 빈티지 옷가게 · 옥상 영화관 · 천문관 · 와인 셀러 · 향초 공방)을 같은 묶음 뒤에, 하는 일 places 에 그 장소, 옷 갈래 끝에 공통 옷(작업복 · 실내복 · 평상복 — 비옷 둘 · 계절 넷). 사용자 「공통 배경이랑 의상도 다른 공방에 넣어줘」. 원본은 화풍공방 shared/data/casual-common.json, node shared/sync-casual.cjs 가 쓴다 — 손으로 고치지 않는다
- data/casual-tree-v2.json — 그 장소의 장소 특징(places), 옷의 손 · 활동 특징(outfit_features.add)

## 2026-12-09 · claude · 일상컷 계획기 겹침 고치기 — 다른 세계 컷 늘 읽기 · 안 그린 다른 카드 계획 세기
- tools/casual-plan.cjs — 다른 세계 컷을 --records 로 준 폴더에서만 읽어(그 폴더에 없으면) 같은 카드 다른 세계가 같은 추천을 다시 골랐다(새 판 12월 1297컷 중 81 · 신수 공방 중복 조사) → 그림 저장소의 그 카드 기록 · --out 계획 폴더까지 합친다(otherWorldCuts). 아직 안 그린 다른 카드 계획(pack/ · --out 두 칸 위, --pending)을 쓴 횟수에 더한다(pendingPlans · pendingUsage — 몰아 짜면 같은 「가장 덜 쓴」 쪽으로 몰렸다). 그림 저장소가 없으면 멈춘다. plan.json 에 read
- docs/IMAGE_AUTOMATION.md — 다른 세계 기록은 그림 저장소에서도 · 계획기가 읽는 것 한 단락

## 2026-12-09 · claude · 일상컷 운동복 · 운동 장소 · 운동 동작 · 운동 중 상황 · 양머리 · 귀여운 포즈(도시 공방과 같이)
- data/casual-tree.json — 운동복 11(태권도 · 크롭 도복 · 검도복 · 유도복 · 주짓수 도복 · 레슬링 싱글렛 · 사이클 스킨슈트 · 헬스 크롭 · 스트링어 · 체조 · 리듬체조 레오타드) · 운동 장소 6(도장 · 검도장 · 레슬링장 · 웨이트장 · 체조장 · 벨로드롬)
- data/casual-tree-v2.json — 장소 특징 7 · 운동 자세 12 · 손 2 · 운동 추천 14 · 운동 중 상황 19 · 귀여운 추천 10(입술 내밀기 눈 뜨고 · 감고 · 볼 콕 · 한 손 하트 · 양손 하트 · 머리 위 하트 · 꽃받침 · 고양이 손) · 표정 pout · pout_kiss · 머리 연출 양머리(찜질방 · 사우나) · outfit_features.venue
- lib/prompt-spec.js — 머리 연출 sheep_towel(찜질방 양머리) · 표정 pout · pout_kiss 글
- tools/casual-plan.cjs — 운동 컷: 세계 묶음마다 SPORT_RATE(0.5)로 「지금」 시대 보통 칸 하나(운동 추천 프레이밍 칸 — 시대가 다르면 다른 「지금」 칸과 맞바꿈)를 운동 자세가 열리는 곳 · 운동복으로, 운동 장비 옷은 그 운동 자세가 열리는 곳에서만, 운동 컷엔 그 운동의 상황 먼저. 입술 내밀기 표정은 그 추천에서만, 그 컷은 기질 반응 대신 표정 줄 그대로
- tools/casual-tree-v2.py — 자세 outfit 에 act_* 허용, outfit_features.venue 검사
- tests/casual-plan.cjs — 은은한 표정 목록에 pout · pout_kiss(그 추천에서만 고른다)
- data/casual-tree-v2.json — 초크 구름 사건은 헬스(sp_lift_chalk · act_lift) · 체조(sp_gym_chalk · act_gymn) 둘로 — 옷 조건은 옷 하나가 다 가져야 열린다(이 공방 사건 검사대로 운동 사건에 넓은 컷 셋 frames)

## 2026-12-09 · claude · 즐겨찾기 removeMany · restore — 공방 모음의 골라서 빼기

- lib/favorites.js — 화풍공방 shared 원본에서 맞춤(sync.cjs). 여러 칸을 한 번에 빼고(한 번 읽고 한 번 쓴다 · 사건 한 번) 되돌리는 removeMany · restore 를 더했다. 허브 favorites.html 「골라서 빼기」 가 쓴다 — 공방 도감 동작은 그대로

## 2026-12-09 · claude · 가슴 재단 메카 줄 다듬기 — 가슴 창은 창 자리만 바꾼다

- 왜 — 사용자 「응 메카 줄 다듬어줘」. 「…no cleavage line framed by the chest plates」 · 「open by design only at the top cut short…」 처럼 어색하게 이어졌다.
- lib/prompt-spec.js — CHEST 에 window(가슴 창 자리 명사구 — 언더붑 「an underbust opening, …」 · 사이드붑 「side openings from the underarm, …」).
- lib/prompt-sam.js — chestCut 이 「… window with (natural) cleavage (framed by the chest plates)」 를 만나면 창 자리만 window 글로 바꿔 「in only these places — … , and <창>, and …」 가 그대로 이어진다. 그 밖엔 꼬리 「framed by …」 · 「and …」 를 쉼표로(다섯 공방 같은 규칙).
- tests/prompt-v2.cjs — chestCut 기대 글 · 바뀐 노출 줄에 en 이나 window(낱말 최대 928 / 930 그대로).

## 2026-12-09 · claude · 일상컷 옷에 언더붑 · 사이드붑 아홉 벌

- 왜 — 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 범위 「모든 공방」. 신수 · 도시 · 삼국 · 원소 · 포켓몬 다섯 공방에 같은 옷을 넣었다.
- data/casual-tree.json — 수영복 언더붑 컷 비키니(cutout) · 사이드붑 트라이앵글 비키니(bikini), 클럽 · 파티 언더붑 컷아웃 크롭 + 새틴 미니 · 사이드 오픈 홀터 미니, 화보 쿠튀르 사이드 오픈 칼럼 가운 · 언더붑 조형 뷔스티에 + 롱스커트, 스트리트 언더붑 크롭 티 + 카고, 운동복 사이드 트임 머슬 탱크, 홈웨어 깊은 암홀 박스 탱크. 모두 start_median(쓴 옷 가운데 값에서 시작 — 한꺼번에 쏠리지 않게).
- data/casual-tree-v2.json — outfit_features: 두 비키니는 cleavage(가슴 사이 소품 동작) 빼기, 홀터 미니는 strap 더하기.

## 2026-12-09 · claude · 세계컷 가슴 재단(언더붑 · 사이드붑) — 우리 설계 1안 · 2안

- 왜 — 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」. 세계컷 노출 글이 거의 다 「deep neckline with natural cleavage」 한 가지였다
- lib/prompt-spec.js — CHEST 칸(underboob · sideboob, 공방 공통 짧은 글 그대로)과 내보내기
- lib/prompt-sam.js — chestOf(고른 안의 chest — 1안 worlds.<세계>.chest · 2안 look.alt.worlds.<세계>.chest) · chestCut(노출 줄의 「(natural )cleavage」 가 든 첫 마디만 바꾸고 꼬리는 살린다). 줄 꼴(api25 포함) · kv 꼴 노출 줄에 걸고, 칸 꼴 · 짧은 꼴 · GPT 주문 틀은 그 줄을 받아 쓴다. 기록 design.chest
- data/sam-design.json — `python3 tools/sam-design.py chest` 로 언더붑 207 · 사이드붑 207칸. 그림 있는 설계 933칸(1안 drawn_any · 2안 drawn_new)은 그대로, 메카는 가슴 창이 열린 장수만, 바꾸면 낱말 한도를 넘는 설계는 cleavage. 다른 칸은 한 글자도 안 바꿨다
- tools/sam-design.py — chest 명령(세계마다 다섯에 하나씩 돌림, 난수 없이 — 다시 돌려도 같다) · check 에 값 · 1안 2안 같은 재단 · 메카 가슴 창 · sweetheart 디테일 부딪침
- tests/prompt-v2.cjs — 글 그대로 · chestCut 마디 · 재단 있는 설계마다 칸 꼴 · 줄 꼴 노출 줄이 바뀌었나 · 낱말 한도 · GPT 주문 틀 · 그린 설계 그대로. 메카 노출 단언은 바뀐 가슴 창 글로
- lib/studio.js · lib/words.js — 생성기 설계 칸 의상 디테일 목록에 「가슴 재단 · 언더붑/사이드붑」 한 줄
- AGENTS.md — 3절에 가슴 재단 한 단락
- prompt.html · promptapi.html · 다른 화면 — 캐시 열쇠 ?v=chest1(바뀐 words · prompt-spec · prompt-sam · studio)
- 확인 — tests/prompt-v2.cjs 통과 · sam-design.py check 맞음 · 1안 대조(--drawn --variant 1 --expect-none) 바뀜 0 · ONLY=prompt tests/screen.cjs 통과. 일상컷 옷 목록(casual-tree*.json)은 안 건드렸다
## 2026-12-08 · gpt · 손권 2.5 API 2판 세계컷 2·2·3 및 일상·직업컷 27장

- 그림 저장소 sam-atelier-img-4 — api25_r2 세계컷 셋과 세계마다 일상컷 여덟 장·전용 직업컷 90번, 기록·계획 셋. 사용자가 고른 무협 2·판타지 2(우리 1안), 메카 3(우리 2안)을 참고해 생성했다. 옛 판 그림은 보존한다.
- 자유 설계 여섯 칸 — 세 가지 빙수 맛보기·기억해 준 만두 선물·아침 꿀빵·끊어진 수타 반죽·멈춘 초밥 컨베이어·라군의 귤 간식. 기질과 인물 특징에서 시작해 허용된 다섯 줄만 채웠다.
- 검증 — 세 세계 일상컷 계획 검사 통과, 30장 크기·원본 및 지시문 해시·선택한 참고 그림 연결 확인. 의상·구도·좌우 손 차이는 QA에 그대로 남겼다. 무협 3번은 같은 지시문 두 번 필터 거절 뒤 노출 moderate 단계로 생성했다. 글 원본·설계표는 수정하지 않았고 고른 안은 등록 워크플로가 반영한다.

## 2026-12-08 · gpt · 유비 2.5 API 2판 세계컷 1·1·1 및 일상·직업컷 27장

- 그림 저장소 sam-atelier-img-4 — api25_r2 세계컷 셋과 세계마다 일상컷 여덟 장·전용 직업컷 90번, 기록·계획 셋. 사용자가 고른 1·1·1을 참고해 생성했다. 옛 판 그림은 보존한다.
- 자유 설계 여섯 칸 — 봉사자에게 귀빈석 의자 내어주기·수영장 벤치 배려·복숭아꽃 발견·새싹에 그늘 만들기·야간 청소부의 따뜻한 간식·고장 난 부두에서 수영객 보호. 허용된 다섯 줄만 채웠다.
- 검증 — 세 세계 일상컷 계획 검사 통과, 30장 크기·원본 및 지시문 해시·참고 그림 연결 확인. 의상·구도 등 어긋난 부분은 QA에 그대로 남겼다. 판타지 5번은 같은 지시문 두 번 필터 거절 뒤 노출 moderate 단계로 생성했고 이력을 보존했다. 글 원본·설계표는 수정하지 않았다.

## 2026-12-08 · claude · 조조 2.5 API 2판(api25_r2) 세계컷 1·1·2 와 일상컷 27장

- 그림 저장소 sam-atelier-img-4 — 조조 api25_r2 세계 그림 셋(무협 우리 1안 · 판타지 우리 1안 · 메카 우리 1안) · 세계마다 일상컷 여덟 장 + 90번(27장) · 기록 · 일상 계획 셋. api25_r2 열쇠로 올린 첫 장수. 모두 우리 1안이라 look.pick 은 그대로
- 자유 설계 여섯 칸(Claude) — 네온 옥상의 시와 술 · 매실나무 발견(망매지갈) · 동풍에 밧줄 버티기(적벽) · 해먹 위 참새(동작대) · 공중 전차에서 문을 보는 자리(의심) · 행진에서 주인공으로 오인(착도인)
- 생성 45장(세계 18 · 일상 27) · 막힘 0 · 출력 토큰 16,107

## 2026-12-08 · gpt · 조비 4·5·4 완료 · 일상컷 색인 검사 복구

- tests/casual-index.cjs — 통합된 swim 재단의 현재 이름 「수영복」에 기대값을 맞춘다. 옛 「수영복 버전」 단언이 자동 등록의 일상컷 색인 단계를 막았다.
- data/casual-index.json — 공식 색인기로 조비 새 판 27줄을 만들고 기존 색인에 합친다. 다른 장수와 조비 옛 판의 줄은 보존한다. 그림 30장과 도감 등록은 자동 워크플로가 반영했다.
- 확인 — 일상컷 색인 검사 · 변경 기록 검사 · 글 원본 가드, 조비 세계별 일상 8장과 전용컷 포함 30장 등록.

## 2026-12-07 · claude · 기질 덧손 되풀이 없음(공용 lib/temper.js 맞춤)

- 왜 — pkm e0acc75: 둘째 기질의 덧손(accent) 행이 한 줄뿐이라 한 묶음에 같은 덧손이 두 번 붙었다(300 묶음 중 35). 「한 묶음 안 같은 행 되풀이 없음」 규칙 위반
- lib/temper.js — pkm 사본 그대로(이미 쓴 덧손이면 안 붙임, R() 차례 그대로). 네 공방(pkm · sam · element · city) 사본이 다시 같다. ?v=accentonce1
- 기록 · 계획 지시문은 그대로(고르는 쪽만). tests/casual-events.cjs · ONLY=prompt tests/screen.cjs 통과

## 2026-12-07 · claude · 코스프레 다시 짜기를 의상 후보에 맞춤 · 화면 검사에 기질 표
- 왜 — 다시 짜기(--recosplay)의 재단 거름(cutOk)이 칸의 옷에 gc_<재단> · gcm_<재단> 이 있는지만 봤는데 그 옷이 이제 다 기록용(legacy)이라, 원작 그대로와 그 칸의 지금 재단만 남고 물가에선 하나도 없어 멈췄다
- tools/casual-plan.cjs recosplay — 재단의 의상 후보(gc_<재단>__… · gcm_<재단>__…)가 칸에 하나라도 들면 그 재단을 받고, 후보는 칸에 드는 옷 안에서만 고른다. 쓴 줄(pool)에 의상 후보도 적는다
- tools/casual-plan.cjs pickCosplay — outfitOk(칸에 드는 후보) 인자. 그 재단 후보가 하나도 안 맞으면 원작 그대로(후보 없음), 그것도 못 받으면 null. 인자가 없으면(새 계획) 전과 같다 — 새 계획은 칸에 안 드는 후보면 그 칸을 버리고 다시 뽑아(469 · 472줄) 칸에 못 드는 옷이 나오지 않는다. 코스프레 장소 × 후보 1066쌍 모두 장소 단계에서 고를 수 있음도 확인
- tests/casual-plan.cjs — 칸에 드는 후보만 · 맞는 후보 없으면 원작 그대로 · 그것도 없으면 null 단언 더함. 물가 다시 짜기 단언 통과
- tests/screen.cjs — 노드 조립기가 화면처럼 lib/temper.js 와 data/temper.json · temper-cast.json 을 싣는다(「화면 지시문 = 조립기」 단언은 그대로). 코스프레 칸은 옷 목록 = 고르는 재단의 의상 후보(원작 그대로는 gc_faithful) · gcm_ 없음, 고른 옷 gc_bunny__bunny 로 Outfit 줄 variant 글 · 장면의 의상 후보 스냅샷 확인
- 지시문 조립기(lib/prompt-sam.js · record)는 안 건드렸다 — 옛 기록 · 계획의 지시문은 그대로

## 2026-12-07 · claude · 일상컷 계획 검사를 코스튬 의상 후보(f8b0326)에 맞춤
- 왜 — f8b0326 뒤 코스프레 옷 열쇠가 gc_<재단>__<후보>, 지시문이 text.variant(「reinterpreted as <옷>」), 고르는 재단이 스물하나(옛 수영복 셋 bikini · one_piece · micro_bikini 는 기록용, 셈은 swim)가 됐는데 검사는 옛 꼴로 봤다
- tests/casual-plan.cjs 묶음 코스프레 칸 — 재단은 __ 앞, 활성 재단, 후보 있는 재단은 cosplay.outfit = 그 재단 후보 · 옷 열쇠 = 후보 열쇠, 후보 없는 재단(원작 그대로)은 gc_<재단>. Outfit 줄은 후보가 있으면 text.variant(캐릭터 · 게임 · 후보 옷 글)
- tests/casual-plan.cjs 코스프레 고르기 — 재단 목록을 활성 스물하나로, 고른 칸마다 의상 후보 확인, 1회차 · 2회차 글은 후보가 있으면 variant, 기록 generation.cosplay 에 outfit 스냅샷. 옛 bikini 기록은 swim 으로 센다는 단언 더함(마리오 · 춘리 · 쓴 기록 읽기)
- tests/casual-plan.cjs 다시 짜기(--recosplay) · 세계 셋 — 옛 pick 칸은 옛 꼴(gc_<재단>, 후보 없음)으로 만들고, 새 칸은 의상 후보 · cosItem · variant 글로 본다. 재단은 cosplay.cut 으로
- tests/casual-plan.cjs 재단 수 — 목록 스물넷(옛 셋 포함) · 고르는 스물하나 · 덮는 일곱, cutsFor 는 고르는 스물하나 그대로
- 옛 기록 · 옛 pick 칸 지시문(text.assigned · pick · again, 재단 글)은 그대로임을 확인 — 바뀐 지시문 없음
- 남은 것 — 물가 다시 짜기 단언(426줄)은 코드 버그로 아직 멈춘다: tools/casual-plan.cjs recosplay 의 cutOk 가 items 에 gc_<재단> · gcm_<재단> 이 있는지 보는데 그 열쇠가 이제 다 legacy(choices 에서 빠짐)라 원작 그대로와 그 칸의 지금 재단만 남고, 물가에선 하나도 없어 「고를 코스프레가 없다」로 멈춘다. 코드는 아직 안 고쳤다
- tests/screen.cjs(ONLY=prompt) 「화면 지시문 = 조립기」는 다른 원인 — 화면은 lib/temper.js 와 data/temper.json · temper-cast.json 을 읽어 기질 세계컷 자세를 쓰는데, 검사의 노드 조립기는 기질 없이 짓는다(69a3c5d 기질 엔진 뒤). 안 고쳤다

## 2026-12-07 · claude · 일상컷 색 검사 — 분홍 머리 단언을 유봉으로

- 왜 — tests/casual-plan.cjs 의 「분홍 머리 장수 계획에 분홍 shade 없음」 단언이 하후연을 썼는데, 머리색 새 판에서 하후연 무협 · 판타지가 노랑 갈래(hairHue yellow)가 돼 단언이 틀렸다
- tests/casual-plan.cjs — 하후연 → 유봉(세계 셋 다 분홍 갈래). 색 · shade 칸만 떼어 돌려 통과
- 참고 — 이 검사 파일은 코스프레 칸(옷 열쇠가 gc_<재단>__<옷> 꼴로 바뀐 f8b0326 뒤)에서 이번 변경 전부터 멈춘다. 이번엔 안 고쳤다

## 2026-12-07 · claude · 일상컷 여러 색 — 계획기를 「한 묶음 안 반반」 으로(공통 명세 2판)

- 왜 — 공통 명세 2판(도시에서 weight 가중이 「이미 쓴 묶음 뒤로」 순서 탓에 세계별 62% · 8% · 56% 로 쏠렸다): 계획기는 weight 대신 쪽 먼저 — 한 묶음(한 장수 한 세계, 옛 컷 포함)에서 여러 색 컷이 단색보다 적으면 여러 색, 많으면 단색, 같으면 반반, 그 쪽 안에서 예전 규칙(쓴 묶음 뒤로 — 다 쓰면 처음부터), 그 쪽이 비면 다른 쪽
- tools/casual-plan.cjs — colorize 를 쪽 먼저로, COLOR_WEIGHT 지움 · MULTI · SINGLE 내보냄
- lib/prompt-spec.js — 여러 색 묶음 다섯의 weight 칸 지움(multi · line · shade 글은 그대로)
- 명세 5-3 확인 — 조립부가 묶음 en 을 {color} 에 넣는 길은 shade 가 없을 때뿐인데, 새 묶음 넷은 shade 가 늘 있어 shadeOf 가 장면 shade 나 hash(카드|세계|번호) shade 를 준다 — 대체 경로 없음. 새 묶음 넷 × shade 26 줄을 뽑아 같은 말 겹침 없음을 봤다
- 비율 — 계획기 plan() 직접 호출(파일 · 그림 없음): 장수 68 × 세계 셋 = 204 묶음, 옷 색 컷 875 중 여러 색 441 = **50.4%**, 짜는 차례별 51.7% · 49.3% · 50.2%, 반반이 1 넘게 어긋난 묶음 0, 머리색 갈래 든 shade 0
- 대조 — 그림 저장소 넷의 기록 · 계획 파일 17025 컷 지시문(+ 자동 shade) 바뀜 0
- tests/casual-plan.cjs — weight 단언을 빼고, 한 묶음 반반(차이 1 이하) · 전체 45~55% · 세계별 35~65% · 옛 단색 둘 뒤엔 여러 색 둘. 검사 tests/prompt-v2 · tests/casual-expand · tests/patch 통과, tests/casual-plan 은 앞 칸처럼 코스프레 칸에서 멈춰 옷 색 몫만 떼어 통과(본 묶음 색 줄 79 중 여러 색 41)

## 2026-12-07 · claude · 일상컷 옷 색 여러 색 조합 — 투톤 · 톤온톤 · 포인트 · 컬러 블록

- 왜 — 사용자 「일상컷에 단색 의상이 많은데 이걸 여러 색상을 조합하는 것도 검토해줘」 → 「응 진행해줘」(공통 명세 MULTICOLOR_SPEC). 새 계획에서 옷 색이 붙는 컷의 45~50% 가 여러 색(무늬 포함)이 되게. 그림 API 안 부름, 이미 그린 기록 · 있는 계획 파일은 그대로
- lib/prompt-spec.js — CASUAL.colors 끝에 묶음 넷(twotone 8 · tonal 6 · pop 7 · block 5 = shade 26, 모두 70 → 96) — 칸 multi · weight 2 · line(이 묶음일 때 colorLine 대신 붙는 글) · shade 의 hues(든 색 갈래 전부, hue 는 첫 색). 무늬(pattern)에도 multi · weight 2(line 없이 colorLine 그대로). 기존 열둘 묶음 · shade 글은 그대로
- lib/prompt-sam.js — Outfit 줄이 묶음 line 이 있으면 그 글(`col.line || colorLine`, {color} = shade 글 + 무늬 덧말), shadeHues(x) — 자동 shade(shadeAuto)의 머리색 피하기를 hues 로(없으면 [hue] — 기존 shade 는 같은 결과)
- tools/casual-plan.cjs — colorize: 남은 pool 안에서 weight 가중(pickWeighted), 「이미 쓴 묶음은 뒤로」 는 쓴 수 ≥ weight 일 때(weight 1 은 예전 그대로). 한 번 쓰면 뒤로만으로는 묶음 열여섯에 세 세계 색 컷이 열넷쯤이라 거의 모든 묶음이 한 번씩 돌아 weight 가 안 들었다(같은 가중으로 31~35%). shadeize: 머리색 · 묶음 안 같은 hue 피하기를 hues 로. COLOR_WEIGHT · MULTI 내보냄
- lib/studio.js — 생성기 「색」 칸의 머리색 알림을 hues 로(목록은 표에서 읽어 새 묶음 · shade 가 ko 이름으로 저절로). prompt.html · promptapi.html `?v=multicolor1`(prompt-spec · prompt-sam · studio)
- 비율 — 계획기 plan() 직접 호출(파일 · 그림 없음, 빈 기록 · 세 세계 이어 짜기 · shade 쓴 수 이어 셈): 장수 68 × 세계 셋 = 204 묶음, 옷 색 컷 875 중 여러 색 422 = **48.2%**(묶음마다 무늬 80 · 투톤 86 · 톤온톤 80 · 포인트 90 · 컬러 블록 86 · 단색 35~49), 머리색 갈래 든 shade 0
- 대조 — 그림 저장소 넷의 일상컷 기록 · 계획 파일 17025 컷을 지금 조립부로 다시 지은 지시문(+ 자동 shade) 바뀜 0
- tests/casual-plan.cjs — 묶음 16 · shade 96 · multi · weight · line · hues 표, (a) 여러 색 line 이 colorLine 대신 (b) hues 에 머리 갈래 든 shade 피함(계획기 · 조립부) · 묶음 안 hues 겹침 피함 (c) 색 고정 옷엔 안 붙음, 가중 비율 40~55%, 본 묶음 색 줄 단언을 line 으로. tests/prompt-v2.cjs — 다섯 꼴에서 투톤 · 컬러 블록 · 포인트 줄, 분홍 머리(유봉) 자동 shade 가 분홍 피함, 색 고정 옷
- 검사 — tests/prompt-v2 통과 · tests/casual-expand 통과(색 묶음 16) · tests/patch. tests/casual-plan · tests/screen(ONLY=prompt)은 이 변경 전부터 코스프레 칸(2026-12-07 코스튬 의상 구조 — `gc_<재단>__<옷>` 열쇠)과 화면 지시문 = 조립기 단언에서 멈춘다 — 옷 색 몫만 떼어 돌려 통과(구체 색 블록 · 본 묶음 색 줄 79 중 여러 색 34 · 생성기 옷 색 17 · 투톤 shade 9 · 투톤 줄), 하후연 머리 갈래가 지금 yellow 라 그 단언만 분홍 머리 유봉으로 바꿔 돌림

## 2026-12-07 · claude · 머리를 덮던 새 실루엣 다섯 — 머리가 보이게

- 왜 — 검토(조정 세션): 새 실루엣 가운데 머리를 통째로 덮는 글이 머리 설계(헤어스타일 · 앞머리 · 머리색)를 가린다. 옛 줄(valkyrie 투구 · witch_hat — 얼굴과 머리가 보이는 꼴)에 맞춘다. 갈래가 무엇으로 읽히는지는 그대로
- lib/prompt-spec.js — tiger_pelt(호피 두건형 → 호피 망토형: 범 머리를 한쪽 어깨 · 등으로, 머리카락 드러남) · steppe_hood(두건을 머리 뒤로 젖히고 귀덮개는 어깨에, 머리카락이 앞으로) · mail_hauberk(사슬 두건을 뒤로 젖혀 어깨에) · hennin_lady(에냉을 머리 뒤쪽에 얹어 앞 · 옆머리가 보임) · armored_cowl(얼굴 둘레 테만, 앞머리 · 옆머리가 보임) — en · kot 다섯 줄. 머리 장식 디테일의 not_with 는 그대로(두건 · 모자와 겹친다)
- 대조 — 그린 장수 1안 · 지금 판 그림 2안 세계컷 지시문 바뀜 0(GPT 주문 1287 개는 역할 묶음 목록의 그 다섯 글). 낱말 최대 929 / 930. 검사 sam-design.py check · tests/prompt-v2 · tests/patch

## 2026-12-07 · claude · 2안 덧색과 금속 색 갈래 겹침 빼기

- 왜 — 신수 공방에서 사용자 「응 그렇게 고쳐줘」 로 정한 공방 공통 규칙: 2안 갑옷색의 덧색이 2안 shade · 둘째 색 · 금속과 같은 색 갈래면 안 된다(금 · 놋쇠 = 노랑, 로즈골드 = 분홍, 구리 = 주황, 청동 = 갈색). shade · 둘째 색은 세력 갈래 검사로 이미 0 이었고, 금속 갈래 검사는 없었다
- tools/sam-design.py — METAL_HUE, palette 가 새로 고를 때 덧색과 같은 갈래 금속을 빼고, 있던 2안은 금속만 다시(덧색 · shade 그대로 · 1안 금속 · 세력 안 짝과 겹치지 않게), palette_errors 가 지금 판 그림 없는 2안을 막는다
- data/sam-design.json — 걸린 2안 22명(사프란 덧색 + 금 · 놋쇠 13 · 호박 · 불씨 주황 + 구리 4 · 녹슨 갈색 + 청동 5)의 금속만 바꿈. 그대로 둔 것: 지금 판 그림 2안 7(관우 · 순욱 · 손책 · 동탁 …) · 1안 10(그림 있는 6 · 없는 4 — 규칙은 2안 몫)
- 1안 대조 — 그린 장수 1안 · 지금 판 그림 2안 지시문 그대로. 검사 sam-design.py check · tests/prompt-v2 · tests/patch

## 2026-12-07 · claude · 세계컷 옷 실루엣 열둘씩 더(무협 34 · 판타지 35 · 메카 38)

- 왜 — 사용자 「실루엣을 많이 늘려줘. 세계컷 실루엣이 부족해서 추가해보려고 한 패치인데 실패했으니」. 같은 날 GPT 의 마감 · 솔기 문장(세계 의상 변형)은 시험 그림에 거의 안 보여 되돌렸다 — 이번엔 전신에서 읽히는 큰 외곽(길이 · 부피 · 겹침 · 여밈 · 갑옷 덮는 자리)만 더했다. 색(PALETTE · palette_personal)은 그대로
- lib/prompt-spec.js — 무협 열둘: 잡거수소 swallowtail_hem · 양당갑 liangdang_plates · 죽립 나그네 douli_traveler · 도롱이 은자 straw_cape · 호피 두건 tiger_pelt · 남만 깃관 nanman_feather · 등갑 rattan_armour · 누빈 솜옷 padded_winter · 위진 풍류 loose_open_robe · 볏 투구 plumed_helm · 초원 풍모 steppe_hood · 통수갑 tube_sleeve_armour
- lib/prompt-spec.js — 판타지 열둘: 에냉 귀부인 hennin_lady · 란츠크네히트 landsknecht · 사슬 갑의 mail_hauberk · 광대 곡예사 harlequin · 해적 선장 corsair · 부채 깃 여제 medici_collar · 사슴뿔 드루이드 druid_antler · 백인대장 legionary · 떠도는 수정 술사 orbiting_shards · 샤프롱 두건 chaperon_liripipe · 햇살 후광 sunburst_halo · 하이랜드 격자 highland_plaid
- lib/prompt-spec.js — 메카 열둘: 방열 볏 radiator_crest · 어깨 포탑 shoulder_cannons · 갑충 껍질 beetle_carapace · 결정 장갑 crystal_facets · 비늘 끌림자락 scale_train · 장갑 두건 armored_cowl · 높은 깃 판망토 high_collar_mantle · 레트로 각형 retro_blocky · 회전익 등짐 rotor_pack · 고딕 판 드레스 gothic_plate_dress · 궤도 다리 tread_legs · 원반 치마 disc_skirt
- lib/prompt-spec.js — SIL_POOLS 역할 묶음 9~14 → 15~21 갈래(무장이 203명이라 straw_cape · druid_antler · sunburst_halo · harlequin · crystal_facets · high_collar_mantle · armored_cowl 은 무장 묶음에도 — 책사 · 문관 · 군주만의 갈래가 많으면 합계가 안 고르다), OUTFIT_DETAILS 의 not_with 에 새 실루엣과 부딪치는 디테일(무협 41 · 판타지 38 · 메카 32줄). 영문은 이웃 줄만큼(19~30 낱말)
- tools/sam-design.py — altsil: 지금 판 그림 없는 장수의 2안 옷 실루엣만 1안 · 2안 합계로 고르게(고른 안 look.pick · 지금 판 그림 62명은 그대로), 부딪치는 디테일 다시 · 낱말 한도 930 · sil-spread --rebalance 가 옮긴 1안의 디테일 · 한도도. alt --redo 는 2안 얼굴 · 머리 · 체형 · 팔레트를 다시 지어 쓰지 않았다
- data/sam-design.json — 1안: sil-spread --rebalance 로 그림 없는 장수 119명 216칸(무협 79 · 판타지 56 · 메카 79 — 판타지 셋은 낱말 한도로 짧은 실루엣), 2안: altsil 로 274명 515칸(무협 173 · 판타지 193 · 메카 149) — 모두 새 실루엣으로. 디테일 다시 307칸. 1안 · 2안 합계 갈래마다 무협 21~25 · 판타지 20~24 · 메카 19~22, 새 갈래는 19~21씩. 그림 있는 장수 238명의 1안 · 지금 판 그림 62명의 2안은 그대로
- 1안 대조(prompt-snapshot 92826 지시문) — 그린 장수 1안 바뀜 0, 지금 판 그림 장수 2안 세계 그림 바뀜 0(GPT 주문 1674 개는 역할 묶음 목록이 길어져서 — 룬 망토 때와 같다). 낱말 최대 무협 871 · 판타지 929 · 메카 904
- tests/prompt-v2.cjs — 갈래 수 34 · 35 · 38. prompt.html · promptapi.html — prompt-spec.js ?v=sil34. AGENTS.md 3절 · design-expand 스킬 한 줄
- 검사 — sam-design.py check · sil-spread.py --check · tests/prompt-v2 · tests/patch 통과

## 2026-12-07 · claude · 세계 의상 변형 · 일상컷 의상 꾸밈 되돌림

- lib/prompt-sam.js · lib/studio.js · tools/prompt-pack.cjs · prompt.html · promptapi.html · IMAGE_RULES.md — 세계 의상 변형 칸 · 묶음 --wardrobe 빼기, data/casual-tree-v2.json · lib/casual-tree-v2.js · 검사 두 개 — outfit_variations 빼고 옛 꾸밈으로
- tests/prompt-v2.cjs — 같은 패치에 섞여 있던 코스튬 재단 꼴 맞춤 한 줄(gc_<재단> 기록으로 보기)은 다시 둔다 — 빼면 이 검사가 깨진다
- 왜 — 사용자 「일상컷, 세계컷 다 되돌리고」. 시험 그림(공방 화풍 · 2.6)에서 마감 문구가 그림에 안 드러나고, 새 꾸밈이 옛 꾸밈(outfit_style — 소재 · 입은 모양 · 핏 · 겹쳐 입기 · 장신구 · 무늬)을 밀어내 새 계획에 안 쓰였다. 위 두 gpt 칸은 기록으로 남긴다. 코스튬 재단 연결(같은 날 06:00)은 그대로

## 2026-12-07 · gpt · 세계 의상 구성과 마감 선택

- 프롬프트 조립기와 화면 — 세계 의상 변형을 선택하고 원문과 결과를 저장. 기존 설계·노출·인물·옛 기록 유지.
- `tools/prompt-pack.cjs`, `IMAGE_RULES.md` — 새 세계 작업 묶음의 자동 변형, 동일 엔진과 기록 재현. GPT 자유 설계에는 기준 의상 변형을 상속하지 않음.
- `lib/studio.js`, `tools/prompt-pack.cjs` — 기록의 1안/2안을 `storage.variants`로 전달하여 정확하게 다시 열기.

## 2026-12-07 · gpt · 기본 의상을 유지하는 꾸밈과 저장 호환
- 의상별 보호 정보와 21개 마감·솔기·테두리·기존 부품 꾸밈을 연결했다. 새 계획은 최대 두 개(정체성 의상은 하나), 같은 축·부위 중복과 형태 변경을 제외한다.
- 새 ostyle 스냅샷에 의상 설명·특징·꾸밈 문구를 저장한다. 옛 기록은 유지하고 의상 변경 시 이전 꾸밈을 지운다.
- 기존 의상 목록·코스튬 후보는 보존했다. 공통 원본·동기화·검사 계약은 style-atelier/docs/OUTFIT_VARIATIONS.md.

## 2026-12-07 · gpt · 코스튬 재단과 실제 의상 후보 연결
- data/game-cosplay.json · data/anime-cosplay.json · data/casual-tree.json · data/casual-tree-v2.json — 활성 재단 21개·실제 의상 후보 65개와 특징 동기화. 일반 의상은 그대로, 이전 수영복 세 재단은 기존 기록에 유지.
- lib/cosplay-outfits.js · lib/casual-tree-v2.js · tools/casual-plan.cjs — 실제 의상 먼저 선택해 자세·상황 검사, 씨앗과 사용 이력에 따른 후보 선택, 스냅샷 저장과 옛 기록 호환.
- lib/prompt-sam.js · tools/casual-index.cjs — 선택한 의상 모양을 프롬프트에 사용하고 원작 색·무늬·상징 소품을 유지. 기록에 의상 후보 표시.
- lib/studio.js · 생성기 HTML — 재단별 실제 의상 선택과 이전 선택 보존, 스크립트 캐시 갱신.
- tests/cosplay-runtime.cjs — 활성 재단 21개 기준으로 게임·애니 캐릭터의 세 세계 계획·검사·프롬프트 확인.

## 2026-12-07 · gpt · 게임·애니 전체 코스튬의 캐릭터별 제한 해제
- data/game-cosplay.json · data/anime-cosplay.json — 남아 있던 게임 1명·애니 20명의 modest 지정을 제거하고 게임공방 원본과 동기화. 현재 규칙과 과거 이력을 구분.
- AGENTS.md — 모든 코스튬에 일반 규칙을 적용하는 현재 정책과 재단 분류 필드의 차이를 명시.
- tests/cosplay-catalog.cjs — 전체 목록에 제한 지정이 없고 원본과 사본이 일치하는지 검사.
- tests/cosplay-runtime.cjs — 게임·애니 기존 제한 항목을 세 세계에서 계획·검사·프롬프트까지 확인.
- tests/ — 실제 목록의 제한을 전제하던 검사를 일반 의상·프롬프트 동작에 맞게 변경하고 옛 기록 호환 검사는 유지. 임시 기록을 쓰는 CLI 검사와 저장소 존재 검사는 과거 그림 저장소가 없는 환경에서도 검사하도록 분리.

## 2026-12-07 · claude · 도감 걸러 보기에 「전체 보기」
- dex.html — 도구 판 걸러 보기 맨 앞에 「전체 보기」 단추. 거르기가 없을 때 눌린 단추이고, 누르면 그림 있는 것 · 새 그림만 · 그림 없는 것 거르기를 끈다(주소의 only 도 빠진다). 사용자 「전체보기도 만들어줘」.
- lib/words.js — dex.only.all. 쓰는 화면들 words.js ?v=casual9.
- tests/screen.cjs — 전체 보기가 기본으로 눌려 있고, 누르면 거르기가 풀리는지.

## 2026-12-07 · claude · 어두운 피부 — 도톰한 입술 · 붉은 립 빼기
- 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아. 이거는 다른 곳도 마찬가지야」 — 공방 공통 규칙: 어두운 피부(bronze · deep_brown / pkm deep · bronze / 신수는 피부 글)엔 도톰한 입술 · 붉은 립 없음
- tools/sam-design.py — DARK_SKIN · DARK_NO_LIPS · DARK_NO_MARK: check 가 1안 · 2안을 막고, auto_look · 2안 짓기도 그 값을 안 고른다
- data/sam-design.json — 걸린 8칸(그린 장수 포함, 그림은 그대로) 입술 · 표시 바꿈
- .claude/skills/design-expand/SKILL.md — 규칙 한 절. 검사: sam-design check 통과, tests/design-near.cjs 통과

## 2026-12-07 · claude · 사건 행동 ↔ 기질 반응 · 계획 자세 충돌 고침
- 사용자 타이베이 판타지 2판 검수 — 일상컷 5번(바닥에서 미끄러지며 문틀을 잡는 사건인데 반응은 「꼼짝 않고 고개만」, 계획 자세 sit_lean) · 4번(고양이에게 쪼그려 손 내밀기인데 계획 자세 sit_floor). 사건 행동과 기질 반응 · 계획 자세가 부딪히지 않게.
- lib/temper.js · data/temper.json — 기질 5판(네 공방 같은 사본): 「가만히 · 굳음 · 고개만」 반응(tags.still)은 움직이는 사건 컷(busy — 쪼그림 · 무릎 · 미끄러짐 · 뛰기 … 낱말 넓힘)에 못 붙는다. 사건 컷 REACTION 줄은 「사건이 시키는 행동은 그대로, 기질은 그 행동을 물들일 뿐 멈추거나 대신하지 않는다」(lines.reaction_event).
- lib/casual-tree-v2.js — eventPose(사건 글에서 그녀 몸의 자세 갈래 — 서기 · 움직임 · 쪼그림 · 무릎 · 앉기 · 눕기 · 헤엄 · 떠 있음, 사물 · 남의 동작은 빼고) · eventRepose(계획 자세가 그 갈래가 아니면 같은 장소 · 옷 · 프레이밍에서 되는 자세로 바꾸고, 사건이 정하는 칸 — 손 · 다리 · 시선 · 몸 돌림 — 을 비우고 poseBy: 'event' · eventPose 를 적는다).
- tools/casual-plan.cjs — reposeEvents(기질 앞). lib/prompt-sam.js — 계획 칸에 poseBy · eventPose. prompt.html · promptapi.html ?v=eventpose1.
- docs/IMAGE_AUTOMATION.md — 사건 컷 검수 기준(EVENT · ACTION · 자세 갈래, 반응은 표정 · 태도).
- 알림: tests/casual-plan.cjs 하후연 분홍 머리 줄은 이번 일 전부터 걸린다(데이터의 하후연 머리색이 yellow) — 그 줄만 뺀 사본으로 나머지(기질 포함) 통과 확인.

## 2026-12-06 · claude · 앞서부터 걸리던 prompt-v2 검사 둘 고침
- 사용자 「실패하던 검사들도 다 고쳐줘」 — 두 곳 모두 오늘 나이 작업 전 커밋에서도 걸렸다. 조립부 · 설계표는 그대로, 검사의 기대가 낡았다
- tests/prompt-v2.cjs — 「우리 2안」: 1안 카드를 P.card(D) 로 잡아, 등록 워크플로가 look.pick 에 2를 적은 장수(마초 · 제갈량 … 26명)는 1안 자리에 2안이 와 실루엣이 같다고 걸렸다. 1안은 designWithPick(…, 1) 카드로(얼굴 · 머리 칸 견주기와 같은 자리)
- tests/prompt-v2.cjs — 「게임 코스프레 컷」: 2026-12-01 「성인케릭터는 더 풀어줘」 부터 성인 코스프레 컷에도 상황 노출을 얹는데(lib/prompt-sam.js situFits · 계획기 situate) 검사는 상황 없음을 기대했다. 색 · 데니어 없음은 그대로 보고, 상황은 성인이면 실림 · 수위 낮춤(modest)이면 없음을 본다

## 2026-12-06 · claude · 나이 재분배 — 열아홉(성인) · 동안 넣고 그린 장수도 함께
- 사용자 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배 시켜줘」 — 새 화풍으로 다 다시 그리니 그린 장수도 포함
- data/sam-design.json — 1안 나이(look.face.age) 352명을 지금 나이 순위대로 nineteen 70 · baby_faced 71 · early_20s 88 · mid_20s 70 · late_20s 53 으로(앞: early_20s 90 · mid_20s 156 · late_20s 106). 사용자가 정한 「미시 느낌」 노장 · 원로 18명(look.age_note, early_30s)은 그대로 · 몫 밖. 동안 줄이 길어 기본 화풍 · 칸 꼴 지시문이 930 낱말을 넘는 아홉(조운 · 관우 · 마초 · 제갈량 · 마대 · 사마망 · 답돈 · 주령 · 유훈)은 가까운 순위와 맞바꿨다(조운 ↔ 맹획만 옛 나이 무리 밖). history 옛 설계 넷은 옛 1안과의 단계 차를 새 1안에, 황충 요약의 「30대 초반」 은 새 나이 말로. 2안은 나이를 1안에서 받는다
- tools/sam-design.py — `ages [--dry]`(분위 나누기 · 낱말 한도 맞바꿈 · 다시 돌리면 0), AGE_SHARE · AGES · AGE_KO(열아홉(성인) · 동안 · 20대 초반 …), 자동 설계 AXES 나이를 다섯 값 · 같은 몫(auto_look weighted), check 가 다섯 값 밖(age_note 없는 30대)을 막고 몫이 어긋나면 알림
- data/style.json — 2.5 API 판(api25 · api25_r2 · kr_mmorpg_26)의 옛 나이 표 legacy25.ageOld 를 지웠다. 게임 표 279명의 나이를 11-08 전 값으로 덮어 API 길(api25_r2)에선 열아홉 · 동안이 안 나왔다 — 나이는 설계표 한 곳. api25_r2 는 api25 줄 그대로라 같이
- lib/prompt-sam.js — 옛 나이 표 주석만
- tests/prompt-v2.cjs — api25 칸 검사를 「옛 나이 표 없음 · 설계표 나이」 로, 옛 짧은 꼴(칸 꼴을 끈 사본) 낱말 한도 810 → 830(동안 줄 몫)
- AGENTS.md — 3절에 나이 재분배 규칙

## 2026-12-06 · claude · core v15 — 나이 baby_faced(동안)
- 사용자 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배 시켜줘. 다른 공방도 마찬가지야」
- lib/prompt-spec.js — 나이 표에 baby_faced(동안) · core v15 블록, lib/look-spec.js core v15 블록, 페이지 ?v=core15. 나이 재분배는 다음 칸

## 2026-12-06 · claude · core v14 — 나이 nineteen(열아홉 성인)
- 사용자 「성인 나이 지시에 nineteen years old adult 도 만들어줘」
- lib/prompt-spec.js — 나이 표에 nineteen(손으로 고를 때 — 자동 설계 AXES 엔 안 넣음, 있던 장수 그대로) · core v14 블록, lib/look-spec.js core v14 블록, prompt.html · promptapi.html ?v=core14

## 2026-12-04 · gpt · 정봉 새 판 30컷 등록
- data/img.json — 사용자가 고른 삼국시대 4 · 판타지 3 · 메카 4 세계컷과 세계마다 일상 8장 · 전용 스케이터 1장(총 30장)을 `tools/register-images.py`로 더했다. 앞 화풍과 다른 장수의 등록은 보존했다. 새 그림과 기록은 sam-atelier-img-4 `c4ab2e18b399b69ebcbf186faa94dab1caea380e`에 있다.
- 검수 — 세 세계 일상 묶음 검사 통과. 자세·소품·문양의 계획 차이는 이미지 기록 qa에 남기고 재생성하지 않았다. 전용컷의 세계 사이 장소 분류 중복은 알림으로 보존했다.


## 2026-12-04 · claude · 기질 세계컷 가볍게 — 몸 자세는 기질 전 그대로, 쥐는 법 · 엷은 표정만
- tools/temper-table.py · data/temper.json · lib/temper.js(네 공방 같은 파일) — 사용자 「기질은 세계컷에서 자세랑 표정을 너무 과하게 안넣는게 나을것 같아. 아님 기질 넣기전으로 바꾸거나」 · 「기본서기도 이전 자세로 해줘. 정면보는 포즈말고」: 세계컷 행 60개를 `{pose}, {held}, 표정 한마디` 로 바꿨다 — 몸 자세는 그 공방이 기질 전에 쓰던 기본 자세 글(worldPose basePose), 기질은 허리~가슴 높이 쥐는 법과 엷은 표정만. 구도 줄 턱 말(chin neither raised nor tucked)도 다시 둔다. lib/prompt-sam.js — 꼴마다 기본 자세의 몸 마디(손 · 물건 마디는 쥐는 법이 맡음), kv 꼴 첫 글자 올림. tests/prompt-v2.cjs 고침. ?v=worldlight1.

## 2026-12-03 · claude · 기질 세계컷 — 던져 올리기 · 머리 위로 들기도 고개를 세운다
- tools/temper-table.py · data/temper.json(네 공방 같은 파일) — 사용자 「세계컷에 아직도 고개 치켜드는게 있는데. 애든버러 스팀펑크 백발로 된 케릭터에」: 에든버러 스팀펑크(장난기)의 「도구를 손바닥 위로 던져 올린 채」를 눈이 따라가 턱이 들렸다. 장난기 쥐는 꼴을 「한 손가락 끝에 가슴 높이로 돌리기 · 눈은 보는 이에게」 · 「가슴 높이에서 툭 튕기기」 · 「볼 옆에 들고 웃음은 다 보이게」로, 머리 위로 드는 행(명랑 · 맹렬)엔 「얼굴은 그대로 보는 이 쪽」을 붙인다. 표를 지을 때 「tossed up · flicked up」 도 막는다

## 2026-12-03 · claude · 기질 반응 — 고개를 어깨에 기대기도 손이 얼굴에 없을 때만
- tools/temper-table.py · data/temper.json(네 공방 같은 파일) — 셀레늄 스팀펑크 일상 1번을 다시 뽑자 「고개를 제 어깨에 기대고 졸린 반웃음」(drowsy.camera.4)이 볼에 손 컷에 왔다 — 어깨 · 손 · 얼굴이 또 한데 몰린다. 그 행도 forbid face_hand(어깨 꼴 정규식에 「head resting against her own shoulder」)

## 2026-12-03 · claude · 기질 반응 — 어깨로 얼굴 가리기는 손이 얼굴에 없을 때만
- lib/temper.js(`?v=facehand1`) · tools/temper-table.py · data/temper.json(네 공방 같은 파일) — 사용자 「셀레늄 스팀펑크일상1번은 어깨랑 얼굴이랑 팔이 엉켜서 이상하게 나왔어」: 클로즈업에 반응 「들어 올린 어깨 뒤로 얼굴 아래 반 가리기」(손 줄은 두는 행)와 손 「볼에 손끝」이 겹쳐 어깨 · 팔 · 얼굴이 엉켰다. 컷의 꼴에 face_hand(손이 볼 · 턱 · 입 · 머리 · 얼굴 옆 브이 · 손 흔들기 등 얼굴에 — 표 hands.face)를 두고, 어깨를 얼굴 앞 · 너머로 가져가는 행(shy.camera.3 · 4 · aloof.camera.3)은 그 꼴을 피한다(forbid face_hand). 검사 꼴 목록에 face_hand

## 2026-12-03 · claude · GPT 세계컷 설계 — 고개는 수평
- lib/prompt-spec.js(`?v=headrule1`) — GPT 설계 주문의 「바꿔도 되는 칸」(표정 · 자세와 손 · 장면 줄) 뒤에 「무엇을 쓰든 고개는 수평, 얼굴은 보는 이 쪽 — 턱 들기 · 숙이기 · 갸웃 · 눈 돌리기 없이(세계 그림이 일상컷의 참고라 고개를 따라간다)」 한 줄. 사용자 「응」(GPT 가 그 칸에 턱 들기 · 갸웃을 다시 쓰는 구멍을 막을까 → 응)

## 2026-12-03 · claude · 기질 세계컷 — 턱 들기도 빼기
- tools/temper-table.py · data/temper.json(네 공방 같은 파일) — 사용자 「고개를 들어올리는 것도 있고 황충처럼」: 황충(대담) 최신판 세 세계컷이 「chin raised toward the viewer」로 턱을 들어 일상컷이 다 따라 들었다. 대담 세계컷은 「고개는 수평, 당찬 눈길은 보는 이에게 곧게」, 도도는 「턱 살짝 들기」를 「고개 수평」으로. 표를 지을 때 세계컷 행에 턱 들기 · 숙이기 · 갸웃 · 내려다보기 · 돌아보기 · 들여다보기 말이 있으면 멈추게 했다

## 2026-12-03 · claude · 기질 세계컷 — 고개는 세우고 얼굴은 보는 이 쪽
- tools/temper-table.py · data/temper.json(네 공방 같은 파일) — 사용자 「세계컷에서는 너무 고개 돌리는건 안될거 같은데. 샌프란시스코 판타지 보면 일상컷이 다 세계컷 고개돌린 이미지를 따라가」: 세계컷은 일상컷의 참고 그림이라 고개 자세가 옮는다. 세계컷 행에서 「턱 숙이고 눈 비끼기」(수줍음) · 「눈꼬리로 내려다보기」(도도) · 「고개 갸웃」(다정 · 호기심) · 「고개 늘어뜨리기」(졸림) · 「4분의 3 돌아서 어깨 너머 보기」 · 「그것을 들여다보기 · 안 보기」를 빼고, 얼굴은 보는 이 쪽에 기질은 몸 · 손 · 표정(수줍은 웃음 · 볼 홍조 · 한쪽 눈썹 · 부드러운 웃음 · 반짝이는 눈 · 시큰둥한 눈길)으로. 얼굴 가리는 쥐는 꼴(수줍음 소품 「입 앞에서 얼굴 반 가리기」)과 눈높이로 드는 꼴(호기심 그릇 · 소품)도 가슴 · 어깨 높이로. 일상컷 행은 그대로

## 2026-12-03 · claude · 옆으로 누운 다리 — 등 보일 땐 곧게 겹치기
- data/casual-tree-v2.json — 사용자 「무릎 방향이 반대야」: 옆으로 눕기 다리 글에서 「무릎을 앞으로」를 빼고 몸 방향에 맡김. 등을 보이는(far) 컷은 「두 다리를 곧게 겹치기 — 굽힌 무릎 없음」, 앞을 보이는(near) 컷만 「위 무릎을 카메라 쪽으로 살짝」. 「종아리 뒤 · 발바닥이 보인다」 꼴은 엎드리기로 그려져 뺐다(시험 그림 넷)

## 2026-12-03 · claude · 기질 4판 — 세계컷 쥐는 꼴 · 받침 말 · 눈 말 빼기
- data/temper.json · tools/temper-table.py · lib/temper.js(네 공방 같은 사본) — 다시 그리기 시험(sam 유선 잔은 엉덩이 높이로 내려왔는데 거의 안 기울고, city 하노이 국수 그릇은 Prop 줄 「a warming ring glowing softly beneath it」 때문에 손바닥 위 수평, 유선 FACE 줄 「eyes fully open」 이 졸음과 싸움) 뒤 사용자 「그렇게 해줘」. 세계컷 그릇 · 작은 물건(과 haughty · aloof · mischievous 의 무기 · 도구 · 빈손 몇) 쥐는 법을 높이 + 물건이 놓인 꼴로(졸린 그릇 「dangling at her hip from the slack fingertips of one limp hand, rim tipped toward the ground, its contents about to slop over the edge」), 졸린 도구 · 그릇 · 작은 물건 행에 「her eyelids drooping half shut」, curious 그릇 행 겹말 꼬리 뗌. 표 strip_prop(받침 · 수평 말) · strip_face{drowsy · shy · aloof}(어긋나는 눈 말) · strip_face_lines, 엔진 stripProp · stripFace · worldFace · worldGrips
- lib/prompt-sam.js — 기질 세계컷이면 줄 꼴 SIGNATURE ITEM 물건 글의 받침 · 수평 말(쥐는 법이 붙을 때만)과 FACE 줄의 어긋나는 눈 말을 뺀다(worldTemperOf · worldTemperHold · worldTemperFace — 칸 꼴 · 짧은 꼴은 그 줄을 뽑는다, kv 는 칸마다). 칸 꼴 930 안(가장 긴 것 921), 기질 없는 장수 · 반응 없는 옛 계획은 글자 그대로
- tests/prompt-v2.cjs — 기질 세계컷 「나머지 그대로」 에 4판 빼기 · 유선 잔 기울기 · FACE 눈 말 검사
- prompt.html · promptapi.html — temper.js · prompt-sam.js ?v=temper4
- AGENTS.md — 기질 4판

## 2026-12-03 · claude · 누운 자세 다리 · 누운 몸 방향 · 아이 자리 배경 사람
- lib/casual-tree-v2.js(공용 — style-atelier shared 에서 sync) — 다리 줄 글 `legText`(누운 자세는 다리 칸 by_posture, 다리 칸이 비면 자세 legs_en, 몸 방향마다 legs_turn), 자세 not_bodies(why body) · lookback_not_bodies(why head), 아이가 나오는 사건(events kids)은 드러내는 옷 계열 · 특징 · 상황 노출 컷엔 안 고름(`kidsOutfitOk` — 표 kids_place.event_not_ofams · event_not_features · event_not_words). 사용자 「몸은 뒤를 보고 누웠는데 … 다리도 이상하네」 → 「아 정확히는 다리가 이상한거네」(삼국 유선 일상7 — 옆으로 누운 뒷태에 「one knee drawn up, the other leg resting flat」 만 있어 다리가 엉켰다)
- data/casual-tree-v2.json — 다리 by_posture: 옆으로 눕기(왼쪽으로 누움 — 아래 왼다리 곧게 · 위 오른무릎 살짝 앞 · 두 발 끝에 모음), 엎드리기 · 기대 눕기 다리 뻗기, feet_up 은 무릎을 바닥에. 자세 legs_en(옆으로 눕기 · 엎드리기 · 기대 눕기 · 무릎 꿇기 · 바닥에 앉기), 옆으로 눕기 legs_turn(앞쪽 몸 무릎은 카메라 쪽 · 뒤쪽 몸은 엉덩이 따라 저쪽). 등을 대고 눕는 자세(기대 눕기 · 공기매트 · 물 위)는 뒤 3/4 · 뒤 몸 안 됨, 옆으로 · 엎드려 누운 몸은 등을 다 보이면(back) 어깨 너머 돌아보기 안 됨(누운 돌아보기 자체는 뒤 3/4 에서 그대로 — LOOK-BACK 사분의 일 규칙)
- data/casual-tree-v2.json — kids_place.people: 놀이터엔 배경 사람 없음(예전 「아이들은 배경에 작게만」 → 빈 놀이터), people_own: 아이들 자리인 캐릭터만의 컷 장소 글도 빈 곳. 아이가 나오는 사건 kids 표시 · 그 사건이 안 받는 옷(event_not_ofams — 란제리 · 수영복 · 목욕 · 역할극 · 코스튬 · 코스프레 · 동탄 · 파티, event_not_features — 목선 · 핀업 · 수영복 · 속옷, event_not_words — 옷 글의 크롭 · 비침 · 미니 · 홀터 · 코르셋 …)(장료 우는 아이 · 노장 젊은이 둘 — 3행)
- lib/prompt-sam.js — 놀이터 · 아이 자리 캐릭터만의 컷 장소 글(KIDS_TEXT — 유치원 · 어린이집 · 보육실 · 장난감 가게 · children's …)엔 People 빈 곳 줄, 아이 사건 컷은 노출 적게 · 덮인 옷 줄만, 아이 자리엔 비치는 데니어 줄을 뺀다, LEGS 줄은 legText
- lib/prompt-spec.js — ONE MAIN FIGURE 배경 사람은 어른(a few adult background people) · 짧은 판 끝 줄도 「any background people adults」
- tools/casual-tree-v2.py — 자세 not_bodies · lookback_not_bodies 를 추천에서 보고, 다리 by_posture 는 그 다리가 받는 자세만
- tests/prompt-v2.cjs — 놀이터 줄 대조를 빈 놀이터 글로
- prompt.html · promptapi.html — ?v=posefix1

## 2026-12-03 · claude · 기질 3판 — 끊긴 사건 글 · 반응 없는 사건 컷 표정 · 세계컷 손 높이
- data/temper.json · lib/temper.js · tools/temper-table.py — 기질 3판(v2 다시 짓기에서 남은 것, 사용자 「응 고쳐주고」, 네 공방 같은 사본): 사건 글 기분 · 응시 말 빼기가 자리표(\u0001)를 남기고 그 자리에서만 문장을 다듬는다 — 꼬리 and · then · is · she is · while · 쉼표, 「and ,」 · 겹친 띄어쓰기, 기능어 끝이면 절째로 뺌. 다른 사람 · 둘레 것들(all · everyone)의 말은 안 뺌(주어 찾기), 응시를 빼면 반이 안 남으면 응시는 남김. 반응 없는 사건 컷 표정은 그 사건 줄 exprs 안에서(묶음이 안 쓴 것, 없으면 비움 — pkm 핑복 11번). 세계컷 그릇 · 작은 물건 줄과 도구 · 무기 손 몇 줄을 높이 · 자리 말로(「held at chest height …」), 든 것 글이 스스로 손 자리를 정하면(held.placed — held up · over her shoulder · at her belt …) 손 말을 안 붙임. 먹보 사건 행 둘(볼 가득 · 먹을 것 쪽으로 고개 — 몸 · 얼굴 닻), 무언가 하는 중인 가까운 사이 행 열둘은 needs work(컷 꼴 work · hold — 드는 것만인 컷엔 안 나옴). 표 428행
- lib/prompt-sam.js — 세계컷 기질 자세에 held.placed 넘김(손 자리 정한 든 것엔 손 말 없음)
- prompt.html · promptapi.html — ?v=temper3(draft.html 은 그대로)
- tests/casual-events.cjs · tests/prompt-v2.cjs — 사건 행(틀 포함) 모두 × 보통 · 눈 감은 반응 + ACTION 틀 빼기, 반응 없는 사건 컷 표정, 표 428행 · placed 손 말

## 2026-12-03 · claude · 기질 2판 — 꼴에 맞는 반응 · 반응 몫 70% · 남은 기분 말 빼기 · 든 것 갈래
- data/temper.json · lib/temper.js · tools/temper-table.py — 기질 2판(실제 묶음 시험에서 드러난 것, 사용자 「응 고쳐주고」, 네 공방 같은 사본): 행마다 needs · forbid 를 컷 꼴(`cutTags` — 앉음 · 누움 · 기댐 · 가까움 · 옆 · 뒤 · 두 손 · 브이 · 사건 바쁨 · 입 · 조용 · 사람 · 장난 친 쪽)과 견줘 자세 · 받침이 안 맞는 행은 안 고름, 얼굴만 행 · 사람 없는 사건 행 · 둘째 기질 행(2~3 → 7~8) · 기분 반전 행 더해 248 → 427행, 시선이 카메라인 컷은 camera, 날씨 사고 → mishap · 조용한 일 · 손일 사건엔 큰 웃음 없음 · 장난 친 쪽은 ev.prank, 세계컷 든 것을 무기 · 도구 · 그릇 · 작은 물건 · 빈손으로(`heldKind`), 한 묶음 안 같은 행 되풀이 없음 · 계획 표정 = 반응 표정
- data/temper.json — 반응 몫 0.7(일상컷 70%, 상황별 덮어쓰기 없음 — 카메라 컷도 70%) 사용자 「70%로 하고 카메라 앞 컷은 늘 안나와도 될 것 같아」. 몫 밖 컷은 reaction null · reactionWhy rate 로 원래 줄 그대로
- lib/prompt-sam.js — 반응이 있으면 사건 글 · 장면 메모 · ACTION 「Her face shows …」 의 기분 말을 뺌, 세계컷 든 것 갈래(`heldKind`)와 그 이름, 기질 자세가 들어가면 설계표 기본 표정 줄은 뺌(원소 · 도시와 같게, 직접 고른 표정은 그대로)
- tools/api-draw.cjs — cmdCasual 이 캐릭터만의 컷(90번)도 그림(계획 폴더의 casual90 기록, 노출은 그 기록 값)
- prompt.html · promptapi.html — ?v=temper2(draft.html 은 그대로)
- tests/prompt-v2.cjs · tests/casual-plan.cjs · tests/casual-events.cjs · tests/api-draw.cjs — 표 2판 427행 · 든 것 갈래 · 몫 밖 컷 · 빼는 말, api-draw 검사 vm 에 기질 모듈(채우기 틀이 도구와 안 맞던 사전 실패도 풀림)
- AGENTS.md — 기질 2판 한 줄

## 2026-12-03 · claude · 기질 엔진 — 반응 표 · 분배기 · 일상 · 세계컷 줄(포켓몬 공방에서 옮김)
- data/temper.json · lib/temper.js · tools/temper-table.py — 포켓몬 공방 엔진(a949c80)을 그대로 옮김(네 공방 같은 사본, 사용자 「이대로 분배기랑 성향 만들어서 다른 공방에도 같이 적용해줘」). 표 · 표 도구는 도시 공방이 고친 판(strip 줄 — 사건 글이 말 중간에 안 잘리게)과 같은 글
- tools/casual-plan.cjs — 묶음 끝 · 캐릭터만의 컷에 temperCuts(temper · reaction, 표정은 이 공방 규칙 `exprPool` · `evExprs` 안일 때만, 옷 자유 칸은 temper 만), 보여 주기 줄에 「기질」
- lib/prompt-sam.js — 일상컷 REACTION 한 줄(맡은 손 줄 · GAZE · EXPRESSION · 사건 EXPRESSION 대신, 사건 컷은 사건 시선 줄 자리에 몸만 · 사건 글 기질 말 빼기), 자유 설계 칸 Temperament 한 줄, 장면 칸 temper · reaction, 세계컷 기본 자세 → base 의 world.<든 것> 행(`worldTemperPose` — 칸 꼴 · 긴 판 · 짧은 판 · kv, 칸 꼴은 물건 줄을 줄여 930 낱말 안 · 가장 긴 것 926 그대로)
- lib/prompt-gpt.js — GPT 구조형 Action 칸에 Reaction
- lib/studio.js · prompt.html · promptapi.html — 표 · 배역표 읽기, 다시 굴리면 반응 지움(잠그지 않음), `?v=temper1`(draft.html 은 그대로)
- tools/prompt-pack.cjs · tools/api-draw.cjs · tools/free-brief.cjs · tools/world-fill-check.cjs — 같은 모듈을 실어 생성기와 같은 글(prompt-snapshot 은 1안 대조라 안 실음)
- tests/prompt-v2.cjs · tests/casual-events.cjs · tests/casual-plan.cjs — 표 열쇠 · 반응이 줄을 대신(덧붙이지 않음) · 기질 없으면 글자 그대로 · 낱말 상한
- AGENTS.md — 3-2 「기질」 네 공방 같은 사본

## 2026-12-03 · claude · 기질 쌍 배역표(장수 370)
- data/temper-cast.json — 새 기질 체계(사용자 승인, 엔진은 포켓몬 공방에서 만든 뒤 이리로 옮긴다)의 배역표. 장수 열쇠(설계표 `generals[].key` — casual-plan · prompt-sam 과 같은 이름)마다 `base`(12) · `second`(15 + 자기 base 아닌 base) · `src`(근거 한 토막). 한 장수 한 줄 · 열쇠 정렬. 아직 아무 코드도 읽지 않는다
- tools/temper-cast.py — 규칙 점수(사건 무리 t_* · 인상 · 표정 · 새 판 군주 기질 · 일화 낱말) 뒤 370명을 한 명씩 읽고 정한 표 `JUDGED`(몸짓 · 소품으로 보이는 쪽 먼저 — 유장 shy + gentle(t_timid · t_generous) · 장비 fiery + bravado(fierce joy · wine) · 황월영 curious + clumsy(먹 묻은 손가락) · 유선 drowsy + charming). 새 장수는 표에 없으면 규칙 값으로 들어간다. `--check` — 어휘 · base≠second · 빠진/남는 열쇠 · 정렬 · 쏠림(base 15% · 쌍 3%) · 분포 · 무작위 15, `--rules` 는 규칙 초안만
- 분포: base 성실 50 · 도도 49 · 침착 47 · 대담 37 · 시크 36 · 장난 31 · 다혈질 29 · 다정 27 · 호기심 22 · 명랑 19 · 수줍음 13 · 나른 10(가장 큰 13.5%), 가장 많은 쌍 earnest + caring 9(2.4%). 무장 171 가운데 대담 · 다혈질은 58, 책사 · 군주 · 문관은 도도 · 시크 · 침착 · 성실 · 장난 · 호기심 · 다정으로 나뉜다. draft.html · 다른 자료는 읽기만

## 2026-12-03 · claude · 자유 칸 사건 — 거리 · 공방 안 겹침 피하기
- lib/prompt-spec.js — 자유 설계 사건 줄에서 「삼분의 일」 문장을 뺐다(나머지 글자 그대로), 거리 줄은 「Event distance: close (chest-up, waist-up, face-only), cause and reaction both in frame, or wide; contrast this set's other events.」(사용자 「응 진행해줘」) · 자주 쓴 것 줄 틀 · 표
- lib/prompt-sam.js — 옷 자유 최근 장면 줄 뒤에 「Used often lately in this atelier — …」(사용자 「겹치는 소품 피하기는 그 공방내에서만 피하게 하면 되지 않나?」) · 장면 칸 `often`
- tools/casual-plan.cjs — 이 공방 GPT 자유 설계 최근 30장에서 세 번 넘게 나온 소품(`freeOften`) · 자유 설계 칸 둘 가운데 한 칸에만 사건 종류(사용자 「응 1장은 일상순간으로 해주고, 1장은 사건인데…」) · 묶음 검사 한 칸까지(옛 묶음 그대로)
- tests/casual-events.cjs — 자주 쓴 것 · 자유 사건 한 칸 · 검사 · prompt.html · promptapi.html `?v=often1` · IMAGE_RULES.md · AGENTS.md · .claude/skills/api25

## 2026-12-03 · claude · 일상컷 색인 읽기 맞추기(포켓몬 판)
- tools/casual-detail.cjs — 포켓몬 공방의 새 판(GPT 자유 칸 글 덩이 · Scene note · 곁 파일에서 장소 · 하는 일 · 구도를 더 읽는 `proseDesign`)을 그대로 옮겨 네 공방 같은 파일로. 이 공방은 하는 일 빈 자유 칸이 0이라 결과는 같다(예전 꼴로 나오면 새 길을 안 탄다)

## 2026-12-03 · claude · 등록 워크플로 저장소 겹침 지우기
- .github/workflows/register-images.yml — 고른 안 줍기(`sam-design.py picks --repos`)에 `img-repo-4` 가 두 번 들어간 것을 하나로(원소 그림 저장소 넷째 연결을 하다 봄 — 동작 같음)

## 2026-12-02 · claude · 그린 설계 겹침 고치기 · 스킬 정리
- tools/sam-design.py — `child --drawn`(사용자 「설계만 고쳐줘」 — `CHILD_DRAWN_QUOTE`): 그린 설계(1안 drawn_any · 2안 drawn_new)도 child_fix 가 만지는 칸만, 겹친 세계의 세계 칸에만(`local` — 같은 장수 다른 세계 · 다른 안 지시문 그대로, 애교살은 지우지 않고 long_lashes, 새로 만든 빈 칸은 치움). 사용자가 부탁할 때만, check 알림 글에 `child --drawn`
- data/sam-design.json — 그린 설계 일곱(그림은 그대로 · 다음에 다시 그릴 때 새 설계): 장비 2안 메카 eye_detail aegyo_sal → long_lashes, 손환 판타지 · 종요 무협 nose small_button → straight_narrow, 손등 판타지 nose upturned → pointed_tip, 한복 세 세계 nose upturned → straight_narrow + 무협 eye_size large → medium, 유장 무협 impression dreamy → wistful, 손노반 판타지 mark blush → bare. 스냅샷: 바뀐 것은 1안 세계컷 288(그 여덟 장수 × 세계) · 장비 메카 2안 36 · GPT 주문 162(정상)뿐, 다른 세계 · 다른 안 · 일상컷 0 — 글은 그 얼굴 토막만. check 겹침 알림 9 → 0
- .claude/skills/design-expand/SKILL.md — 겹침 줄에 `child --drawn`(부탁할 때만), 반실사 얼굴 낱말 줄(2026-12-01 「응 고쳐서 다시 그려줘」 → 「이정도로 해줘」 — round · early_20s 덮기 · round 면 홍조 뺌, core 로 옮기지 않음). 사용자 「그리고 이거 skills 에도 정의되어 있지 않았나? 거기도 수정해야지?」
- AGENTS.md — 겹침 줄에 그린 설계 일곱을 `child --drawn` 으로 고친 것, 반실사 얼굴 낱말 한 줄

## 2026-12-02 · claude · 각진 얼굴 + 아이 같은 값 겹침 고치기 · 막기
- 도시 공방 사용자 「베네치아 1안 설계 너무 이상해..」 → 「응 올려줘. 나머지 다른 설계도 고쳐주고, 앞으로는 같은 조합 안나오게해줘.」 — 삼국지는 막기와 그림 없는 설계만 고친다
- tools/sam-design.py — 아이 같은 값 무리 여섯(인상 cute · innocent · shy · cheerful · coquettish · dreamy / 눈 round_large · doe · 큰 눈 크기 / 코 small_button · snub · upturned / 홍조 blush / petite 든 체형 / 애교살)을 한 안 · 한 세계(합친 값)마다 세는 `child_hits` · `child_clash`(각진 얼굴형 square_soft · long · diamond 는 둘까지, 아무 얼굴형이든 셋까지). check — 그림 없는 설계(1안 어느 판이든 그림 없음 · 2안 지금 판 그림 없음)는 틀림, 그린 설계는 알림. 고르는 도구 — alt(`child_fix`) · reface(애교살 대신 긴 속눈썹 · child_fix) · nobaby(겹치는 얼굴형 건너뜀) · seed(auto_look — 표식 → 코 → 인상 → 눈 크기)는 겹침을 만들지 않는다. 새 명령 `child` — 겹친 안마다 가장 적은 칸만(표식 → 애교살 → 눈 크기 → 코 → 인상 → 눈 모양 → 체형 차례, 2안 규칙 · 세계끼리 다른 사람 · 눈 부딪침 · 낱말 한도 930)
- data/sam-design.json — 오늘 겹침 72자리(장수 · 안 · 세계) 가운데 그림 없는 설계 37안(1안 10 · 2안 27)을 고침: 애교살 → 긴 속눈썹 · 지움, 홍조 → 볼 점 · 맨얼굴, 코 → 끝이 뾰족한 코 · 곧고 가는 코, 공도 1안 인상 cheerful → confident, 교모 2안 메카 눈 크기 large → medium. 그린 설계 일곱(장비 2안 메카 — 지금 판 그림 · 손환 · 손노반 · 유장 · 한복 · 손등 · 종요 1안 — 옛 판 그림)은 그대로(check 알림)
- 대조: 스냅샷 9.3만 — 바뀐 지시문은 고친 37명뿐(세계 3996 · GPT 783), 그린 장수 1안 지시문은 글자 그대로
- AGENTS.md · .claude/skills/design-expand/SKILL.md — 한 줄씩

## 2026-12-02 · claude · 눈 색 — 노란 계열 줄이기
- 사용자 「기분탓인지 모르겠는데 4개공방 눈 색에 노란색이 왜 이렇게 많은거 같아?」 → 「응 대전 먼저 올리고 눈 색 작업해줘」 → 그린 1안은 「응 그 칸만 풀어서 바꿔줘」(눈 색 한 칸만 잠금을 푼다). 노란 계열 = amber · gold · honey · rust_amber · sodium_yellow · pale_citrine · chartreuse · hazel
- lib/look-spec.js — 눈 색 표에 core v13 갈색 넷(chestnut_brown · black_brown · soft_brown · grey_brown — dark_brown 은 있었다). tools/port-look-spec.cjs EXTRA 에도 같은 넷(스크립트 출력은 지금 표와 어긋나 다시 돌리지 않고 표에 손으로)
- tools/sam-design.py — EYE_YELLOW · EYE_YELLOW_CAP(12%) · EYE_BROWN · EYE_KO(눈 색 한글) · EYE_KEEP(정체인 노랑), 세력 팔레트 EYE_COLOR 의 amber · gold → 갈색(새 장수 돌림만), alt 눈 색 고르기에 무게(노랑 0.25 · 갈색 1.5), 새 명령 eyes [--drawn-eye](그림 없는 1안 · 지금 판 그림 없는 2안 — --drawn-eye 면 그린 1안의 눈 색 한 칸도 — 노란 눈을 갈색 70% · 세력 팔레트 다른 색 30% 로, 같은 안에서 덜 쓴 색 · 열쇠 해시, 1안 ≠ 2안, 짙은 피부엔 짙은 갈색, 1안 요약 · 까닭의 눈 색 말도), check 에 노란 몫 규칙(안마다 12% 넘으면 — 그린 · 둔 설계뿐이면 알림, 그림 없는 설계가 넘기면 틀림)
- data/sam-design.json — 1안 노랑 58 → 8 / 370(15.7% → 2.2% — 그림 없는 16 · 그린 34 다시 고름), 2안 49 → 4(13.2% → 1.1% — 45 다시 고름, 남은 넷은 지금 판 그림 잠금). 갈색 1안 46 · 2안 47. 둔 노랑(EYE_KEEP) 1안 여덟 — 제갈량(「금빛 눈(별을 읽는다)」) · 강유(와룡의 후계) · 장각(황건) · 감녕(금범적) · 주유 · 손상향 · 장비 · 유비(확정 설계가 눈 색을 적었다)
- lib/prompt-sam.js — GPT 주문 눈 색 목록에서 꿀빛 · 금빛을 뺀다(FACE_NO — 우리 것이면 남긴다). 목록 30 가운데 노랑 호박 · 담갈 둘, 갈색 다섯
- prompt.html · promptapi.html — ?v=eyes1
- 대조: 스냅샷 9.3만 — 그린 장수 1안은 눈 색을 바꾼 34명의 세계 지시문 3672장만 바뀌고 모두 눈 색 글만 다르다(앞뒤 글 대조 — 눈 색 글을 되돌리면 글자 그대로, 나머지 22032장 같음), 일상 표본 그대로, 지금 판 그림 2안 그대로(--drawn --variant 2 --expect-none), GPT 주문 9990 은 눈 색 목록 줄. 그림 없는 1안 1728 · 2안 4860. 검사 sam-design check · look-spec · prompt-gpt · words · prompt-v2(앞서부터 걸리던 제갈량 2안 실루엣 · 코스프레 Outfit 두 줄 빼고 통과)

## 2026-12-02 · claude · core v13 — 갈색 눈(노랗게 그리지 않게)
- 사용자 「4개공방 눈 색에 노란색이 왜 이렇게 많은거 같아?」 → 「응 대전 먼저 올리고 눈 색 작업해줘」
- lib/prompt-spec.js · lib/look-spec.js — style-atelier core v13 블록: dark_brown 「…, not amber or gold」, hazel 「green-brown, not yellow」(이 공방 표에 있는 열쇠만 덮는다 — 새 열쇠 chestnut_brown · black_brown · soft_brown · grey_brown 은 공방 표에 넣을 때 쓴다)
- prompt.html · promptapi.html — ?v=core13

## 2026-12-02 · gpt · 서황 선택 원본 체형 유지
- tools/prompt-pack.cjs — 일상컷 기록 조립에 refFree를 전달해 GPT 설계 세계컷을 선택했을 때 기존 설계표의 체형 문장이 섞이지 않고 첨부 원본 체형을 따르게 함. 세계컷 글과 설계표는 그대로.

## 2026-12-01 · claude · 반실사 얼굴 낱말 — 둥근 얼굴 · 나이 줄 · 홍조
- 사용자 「부산 스팀펑크 이거 몇 안이야? 얼굴 왜 이래?」(새 판 1안이 볼 통통한 앳된 얼굴) → 「응 고쳐서 다시 그려줘」 → 다시 그린 그림을 보고 「이정도로 해줘」
- lib/prompt-sam.js — core 블록 뒤 이 공방에서만: 둥근 얼굴형 「round, soft face with full cheeks and a small rounded chin」 → 「softly rounded adult face with gentle cheekbones and a defined chin」, 나이 early_20s 「about twenty — a youthful face」 → 「early twenties — an adult face」(낱말 수 같음), 둥근 얼굴 + 볼 홍조(mark blush)면 홍조를 뺀다. 원소 · 포켓몬 · core 는 그대로
- prompt.html — ?v=face2 (화면이 읽는 조립기)

## 2026-12-01 · claude · 아기 얼굴형 빼기
- 사용자 「아기얼굴형은 도시랑 삼국지에선 빼자. 화풍이 반실사쪽인데 너무 이상하게 나온다.」 — 얼굴형 baby_face(core v9 VOCAB_EN)는 어휘엔 남기고 이 공방 설계 · 주문에서만 뺀다.
- tools/sam-design.py — PER_WORLD 얼굴형 · REFINE 에서 baby_face 를 빼고 NO_FACE · check(1안 · 2안 모든 세계에서 막는다), 새 명령 nobaby(baby_face 자리마다 다시 고르기 — 같은 세계의 다른 안 · 세계끼리 같은 사람 규칙 · 덜 쓴 값 · 부드러운 꼴 무게 SOFT_FACE_W, 1안은 얼굴형 한 칸만 · 2안 광대는 alt 규칙), lids_stack(눈을 작게 하는 값 수) — alt 도 둘 이상 겹친 얼굴엔 heavy_lids 를 안 얹는다
- data/sam-design.json — nobaby: 1안 31자리(oval 12 · heart 11 · round 4 · inverted_triangle 2 · v_line 1 · diamond 1 — 모두 그림 없는 장수, 1안 잠금은 이 한 칸만 풀었다) · 2안 283자리(heart 127 · oval 123 · round 27 · diamond · v_line · inverted_triangle 각 2, 광대 더함 157 — 지금 판 그림 장수 2안 열 자리도: 방통 samguk · 감녕 fantasy 는 고른 안, 그림 · 기록은 그대로) · 지금 판 그림 없는 2안 heavy_lids 뺌 24명(눈을 작게 하는 값 둘 이상)
- lib/prompt-sam.js — GPT 주문 얼굴형 목록에서 baby_face 를 뺀다(FACE_NO) · prompt.html · promptapi.html — ?v=nobaby
- AGENTS.md 3절 · .claude/skills/design-expand/SKILL.md — 규칙 한 줄
- 대조: 스냅샷 9.3만 지시문 — 바뀐 세계컷은 설계가 바뀐 294명만(v1 1116 · v2 12060), 그린 장수 1안 그대로(--drawn --variant 1 --expect-none 통과), GPT 주문 9990 은 목록 줄에서 baby_face 글이 빠진 것 · 일상 표본 그대로. 모든 세계컷 · GPT 주문(화풍 아홉 · 1안 · 2안 · 노출)에 baby 글 0. 검사 sam-design check · sil-spread --check · prompt-v2(앞서부터 걸리던 제갈량 2안 실루엣 · 코스프레 Outfit 두 줄 빼고 통과) · design-near · look-spec · words · prompt-gpt

## 2026-12-01 · claude · 코스프레 — 애니 · 만화 번갈아 · 재단 스물넷 · 상징 소품
- 사용자 「A안으로 해줘」(코스프레 한 칸을 게임 / 애니 · 만화가 번갈아) · 「성인케릭터는 더 풀어줘」 · 「성인케릭터는 덮는재단 의상쪽의 수위를 기존 성인케릭 재단정도로 높여서도 나오게 해줘.」 · 「그래 그렇게 해줘」(마이 · 블루 메리를 못 알아봐 상징 소품 한 줄)
- data/game-cosplay.json · data/anime-cosplay.json — 게임공방에서 받은 두 목록(여기서 고치지 않는다): 게임 FGO · 토오사카 린 modest · 에미야(아처) aka, 애니 · 만화 작품 35 · 캐릭터 203(modest 27), 재단 스물넷(노출 열일곱 + 덮는 일곱 modest_ok — 일상 · 겨울 · 축제 · 예복 · 트레이닝 · 수영복 버전은 성인용 en_adult), text.modest · modest_text
- tools/casual-plan.cjs — 출처 번갈아(cosplaySource — 그 장수의 그린 기록 + 예약 + 앞 세계 줄을 출처마다 세어 적은 쪽, 같으면 이름 해시 + 홀짝), pickCosplay 에 출처 · cutsFor(수위 낮춤은 덮는 재단만) · chooseCut(성인 덮는 재단 COVER_RATE 0.25 · 원작 그대로 무게 3), 칸 scene.cosplay 에 source(옛 기록 = 게임) · modest, 수위 낮춤 옷 gcm_<재단> · 노출 축 moderate, 성인 코스프레 컷도 상황 노출(situate · check), 수영복 버전은 물가만(swim_only), check 가 수위 낮춤의 노출 재단 · 상황 · 도발 · bold 를 잡는다
- data/casual-tree.json — game_cosplay 옷 열셋 더함(gc_ 노출 여섯 + 덮는 일곱 — 성인 글 en_adult, 수위 낮춤 gcm_ 일곱 — en), cosplay.swim_cuts 에 micro_bikini · swim, swim_only
- data/casual-tree-v2.json — outfit_features: 노출 재단과 성인 덮는 재단 gc_* 에 allure(도발 자세 · 표정) · cleavage · swimsuit · legwear · heels · undies, 원작 그대로 · gcm_* 엔 allure 없이
- lib/prompt-sam.js — 출처 목록(cosplayList — window.AtelierAnimeCosplay), 수위 낮춤이면 text.modest + modest_text · daring 없이 · 노출 축 bold → moderate · 상황 줄 없음, 성인 덮는 재단은 en_adult, 애니 출처면 코스프레 줄의 game 말을 anime or manga 로, 모든 코스프레 지시문에 COSPLAY SIGNATURE 한 줄(Outfit 뒤), 기록 generation.cosplay 에 source
- lib/prompt-spec.js — CASUAL.cosplaySignature(상징 소품 줄) · lib/prompt-gpt.js — 구조형 칸 Cosplay signature
- lib/studio.js — data/anime-cosplay.json 을 받아 조립부에 · prompt.html · promptapi.html — ?v=cos2
- tools/prompt-pack.cjs · tools/api-draw.cjs · tools/prompt-snapshot.cjs — 애니 목록을 조립부에, 묶음 표에 출처 · generation.cosplay source, api-draw 재단 글 대조는 성인 en_adult
- tools/casual-index.cjs — 코스프레 줄에 source, 애니 출처는 작품 · 캐릭터 한글을 애니 목록에서, 필수 한글 「애니 · 만화 코스프레」
- tests/screen.cjs — 생성기 재단 수는 목록에서(스물넷 + 수위 낮춤 gcm_ 일곱)
- tests/casual-plan.cjs · tests/casual-index.cjs · tests/api-draw.cjs — 번갈아(40명 × 세 번 · 계획기 넷 × 세 세계) · 재단 무게(덮는 25% · 원작 그대로 가장 자주) · 수위 낮춤(덮는 재단 · gcm_ · 상황 · 도발 · bold 없이 · text.modest) · 성인 일상 버전 en_adult / 수위 낮춤 en · 상징 소품 줄 · 수영복 버전 물가 · 옛 기록 · 애니 색인 한글
- IMAGE_RULES.md · AGENTS.md · docs/IMAGE_AUTOMATION.md · .claude/skills/api25/SKILL.md — 코스프레 컷 설명
- 세계컷 · GPT 주문 지시문 그대로(prompt-snapshot world · gpt 89,910 바뀜 0)

## 2026-12-01 · claude · 일상컷 사건 넓히기 — 의상 · 장소 · 표정
- 사용자 「이전에 삭제한 눈을 감고 크게 웃는 등의 과도한 표정 등을 덜 써줬으면 해」 → 「농구저지나 비치발리(수영복,유니폼 등)을 입었을 땐 공 돌리기, 남이 던진 공을 잡기위해 뛰었는데 손이 안닿거나 바닥에 엎어지는 등」 → 「이대로 진행해주고」(네 공방 같은 공통 몫 + 삼국 몫)
- data/casual-tree-v2.json — 공통 몫: 사건 +166(의상 계열 28 · 사건 적던 장소 14 — 자판기 골목은 없어 건너뜀 · 고요 · 설렘 · 발견 · 얼굴 15 · 옷마다 사건 109), 옷 활동 특징 act_* 55가지(outfit_features — 계열 아홉 defaults · 옷마다 46 add, 옷 409벌), 공통 줄 · 틀 81 표정 다듬기
- data/casual-tree-v2.json — 삼국 몫: 장수 일화 · 성정 · 세력 사건 81 줄 표정 다듬기(웃음 터뜨리기 · 숨 멎는 소리 · 턱 떨어짐 · 주변의 폭소 → 미소 · 입꼬리 · 고개 젓기 · 입술 꾹, 한국어 「터진 웃음」 둘 · 「웃기」 둘도), exprs 의 laughing 157 줄 모두 빼고 surprised 22 줄 줄임(164 → 142)
- data/casual-tree-v2.json — 세계 안 장소 사건 nw_* 15(세계마다 다섯): 삼국 · 무협 — 연잎에 걸린 노 · 연잎 이슬 · 빗속 다리 우산 · 산문 현판 먼지 · 폭포 물보라, 판타지 — 손끝의 빛 정령 · 빛의 물결 · 온천 물 위 등불 · 바닥 모자이크 물고기 · 코끝 물방울, 메카 — 발진 바람에 날린 서류 · 메카 손바닥 위 도시락 · 들려 올라가는 손바닥 · 무중력 연필 · 조종석 부적. note_events
- tools/casual-plan.cjs — eventize: 컷의 옷에 맞는 옷 활동 특징 사건이 있으면 옷마다 사건을 0.7(ACT_ITEM_RATE), 없으면 계열 사건을 0.5(ACT_FAM_RATE)로 먼저 고른다(인물 사건 한 장 · 가까운 사건 한 장 · 종류 안 겹침 · 필수 갈래 한도 그대로), 그런 컷을 같은 무리 안에서 조금 먼저(actFits · actTier) — 도시 표본에서 옷마다 사건이 사건 컷 145 장에 한 번꼴이었다
- tools/casual-tree-v2.py — 옷 특징 표의 act_* 는 장면 특징(FEATURES) 검사에서 뺀다(사건 전용 outfit 조건)
- tests/casual-events.cjs — 옷 활동 특징 사건이 되는 공통 사건 컷의 셋에 하나 이상이 그 사건, 옷마다 특징 사건은 그 특징을 가진 옷으로 고를 장소를 본다(itemFor), 사건 글 · 틀에 과한 표정 낱말 없음 · exprs 에 laughing 없음, 세계 안 장소 열하나마다 그 자리 사건
- tests/casual-expand.cjs — 새 갈래 옷 특징 단언에 act_* 허용
- IMAGE_RULES.md · AGENTS.md — 「사건 넓히기」(표정 · 옷 활동 특징 · 세계 안 장소 사건) · 사건 검사 설명
- data/game-cosplay.json — 게임 코스프레 목록 sync — 페이트/그랜드 오더

## 2026-11-30 · claude · GPT 설계 — 목록에 하나만 남는 얼굴 칸은 두 설계가 같아도
- 사용자 「눈 간격때문에 삼국지 공방 gpt 생성 6번 이미지를 안만드네. 규칙 수정 좀 해야할듯」 — 눈 간격은 값이 둘(close · wide)이라 우리 1안 · 2안이 하나를 쓰면 GPT 목록엔 하나만 남는데, 두 GPT 설계가 칸마다 달라야 해서 둘째(6번)를 못 채웠다
- lib/prompt-sam.js worldFillErrors — 두 설계 얼굴 칸 비교(two_face)는 그 칸 목록이 둘 이상일 때만(pkm prompt-anthro 와 같은 꼴). 원소 · 도시는 이미 평범한 값 · v9 칸을 풀어 두었다
- prompt.html · promptapi.html — ?v=gptface1
- lib/prompt-spec.js WORLD_FREE.fill.face — 「… every other face part that lists more than one entry; a part with a single entry takes it in both」

## 2026-11-30 · claude · core v12 — 길고 가는 눈은 뜬 눈으로
- 사용자 「이거봐봐 완전 못생겼잖아」(GPT 세션 베이징 사이버펑크 · 제갈량 메카 1안 — 긴 홑꺼풀 눈이 실눈 · 눈 감은 웃음으로) → 「응 고쳐서 다시 그리는데 gpt 세션에서도 그려봐야겠어」
- lib/prompt-spec.js · lib/look-spec.js — style-atelier core v12 블록(core/sync.cjs): 눈 monolid_long · fox · phoenix 에 「fully open … not squinting」, half_smile 에 「eyes open」, 인상 decadent 의 heavy-lidded → 뜬 눈
- prompt.html · promptapi.html — prompt-spec.js · look-spec.js ?v=core12

## 2026-11-30 · claude · 눈 감은 웃음 사건 컷에서도 빼기
- 사용자 「소리내어 웃는 · 눈 감김 이 표정 다시 들어갔네? 표정 기괴해서 뺐던거 같은데.」 — 일상컷 후보에선 11-03 에 뺐지만 사건 컷이 사건 줄의 exprs 에서 그대로 골라 다시 나왔다
- tools/casual-plan.cjs — EXPR_EVENT_SKIP 에 laughing(눈 감은 웃음). 눈 뜬 웃음 laughing_open 은 그대로
- data/casual-tree-v2.json — heat_wave 사건 표정 laughing → relieved(남은 표정이 둘 다 빠지는 표정이라 쓸 표정이 없었다)

## 2026-11-30 · claude · 사건 컷 거리 섞기 · 코스프레 컷 사건
- data/casual-tree-v2.json — 사용자 「액션이라고 해서 몸 전체가 나오는 구도만 쓰는것도 좀 심심할거 같기한게」 → 「코스프레컷도 다른 필수컷처럼 전신 장면까지같이 포함시켜주고, 1~3번 추천대로 해줘.」. 사건 474 · 틀 20 모두 frames — 가까운 228(46% — 가슴 위부터 73 · 허리 위부터 148 · 얼굴만으로 읽히는 일곱은 얼굴 클로즈업도, 손 클로즈업 없음) · 넓은 266(넓은 셋을 적었다). not_cosplay 38(옷을 덮거나 바꾸거나 벗거나 망치는 사건 · 무기 · 모자 · 활 · 갑옷), cosplay_event_prop_skip(가면 · 무기 · 활 · 지팡이 · 마법서 · 게임기 · 모자 · 안경 · 갑옷 …), 순간 not_situ 13(젖음 · 눈 · 비 · 바람 · 옷 · 신발 · 무중력 머리), note_event_frames
- tools/casual-plan.cjs — eventize: 좁은 컷은 넓히지 않고 그 프레이밍을 받는 사건(CLOSE_EVENT_FRAMES · 묶음에 CLOSE_EVENT_MAX 한 장 — 인물 사건 다음에 먼저, 얼굴 클로즈업은 맨 뒤), 넓은 사건은 전처럼 넓힌다. 게임 코스프레 컷도 사건(evElig 에서 뺌 · reqLike — 필수 둘과 REQ_EVENT_MAX 두 장을 같이 · 먼저 받는 차례도 같이, evCosplayOk). momentize: 상황 노출 컷도 순간(먼저 · 0.5 · 묶음 두 장 한도 그대로 · not_situ 빼고, 사건은 그대로 없음). check: 가까운 프레이밍 사건 두 장 · 코스프레 컷의 not_cosplay 사건 · 상황 컷의 not_situ 순간을 막고, 「사건은 … 게임 코스프레 … 컷과 다른 컷에」 에서 코스프레를 뺐다
- lib/prompt-spec.js · lib/prompt-sam.js — 가까운 컷 사건의 ACTION 줄은 다리 · 무게 말 없이(CASUAL.eventActionClose). 사용자 「응 자유칸 주문에도 넣어줘」: 자유 설계 사건 종류 주문 뒤에 거리 줄 FREE_DESIGN.eventDistance(스무 낱말). 다른 줄 · 코스프레 줄 · 상황 줄은 그대로. prompt.html · promptapi.html ?v=frames1
- tools/api-draw.cjs — 자유 설계 틀 검사가 거리 줄 없는 옛 채운 덩어리도 받는다(있으면 글자 그대로)
- tests/casual-events.cjs 1 · 2 · 2c — frames 꼴 · 가까운 30 ~ 50% · not_cosplay · not_situ, 계획의 사건 프레이밍이 그 줄 frames 안, 가까운 사건 한 장까지 · 섞임, 코스프레 컷 사건(뺀 줄 없음 · 코스프레 줄 그대로 · EVENT 줄), 가까운 컷 ACTION, 상황 컷 순간(부딪힘 없음 · 옷 줄 그대로), 자유 설계 거리 줄, 묶음 규칙 셋, 옛 꼴 묶음 그대로
- 견본(장수 12 × 세 세계, 씨앗 11): 사건 컷 83 중 가까운 34, 사건 둘 이상 36묶음 중 섞임 34(94%), 가까운 둘 이상 0, 인물 사건 묶음마다 한 장, 코스프레 컷 사건 20/36(가까운 6), 상황 컷 순간 13/36. 그린 묶음 30(img-3 · img-4) --check 결과가 앞 커밋과 같다
- 세계컷 · GPT 주문 그대로(prompt-snapshot diff --expect-none — world 79,920 · gpt 9,990 바뀜 0), 사건 없는 일상컷 지시문 4,032 글자 그대로(casual-events --against HEAD)
- IMAGE_RULES.md 2절 「사건 컷 거리 섞기 · 코스프레 컷 사건」 · 사건 컷 줄 바로잡기, AGENTS.md casual-events 줄, .claude/skills/api25 자유 설계 사건 거리
- 돌린 검사: casual-events(+ --against HEAD) · casual-expand · casual-plan · casual-tree-v2 · prompt-gpt · prompt-v2 · api-draw · prompt-snapshot(+ diff) · patch

## 2026-11-30 · claude · 일상컷 개인 사건 늘리기
- 사용자 「법정,서서,강유,위연,관평같은 장수들에도 고유일화가 빠져있다니, 너무 많이 빠져 있었네. 개인 사건부터 더 늘려줘.」 — 370명 중 219명이 일화 · 성정 사건 0, 일화(장수 열쇠 훅)는 33명뿐이었다
- data/casual-tree-v2.json — 인물 사건 237 더함(108 → 345): 장수 일화 128(일화 있는 장수 33 → 154 — 촉 39 · 위 27 · 오 21 · 군웅 17 · 둘째 훑기 24), 성정 사건 109(새 무리 26 × 셋 ~ 넷 85 · 옛 무리를 셋까지 채운 24). 종류는 고르게(만남 30 · 승부 40 · 장난 28 · 발견 24 · 일하다 생긴 일 21 · 실수 20 · 서두름 16 …). 전쟁 폭력 · 죽음 · 실제 정치 · 종교 의식 없이, 원인과 반응이 한 장면에, 오늘의 물건 낱말 없이(세 세계 모두에서 고를 수 있게)
- data/casual-tree-v2.json event_traits — 22 → 48 무리(t_loyal · t_temper · t_careful · t_filial · t_bold · t_terrain · t_frugal · t_blunt · t_sly · t_guard · t_heir · t_drill · t_vanguard · t_outlaw · t_yellow · t_matron · t_envoy · t_ledger · t_west · t_proud · t_survivor · t_timid · t_stingy · t_hermit · t_young · t_showoff), 장수마다 무리 하나 ~ 셋(설계표 lore · traits · 알려진 성정) — 그 장수만의 사건(일화 + 성정) 최소 0 → 3 · 평균 1.07 → 6.55
- tests/casual-events.cjs 2b — 무리마다 사건 셋 이상 · 장수마다 무리 하나 ~ 셋 · 그 장수만의 사건 셋 이상 · 알려진 장수(법정 · 서서 · 강유 · 위연 · 관평 …) 일화 · 일화 있는 장수 150 이상 · 인물 사건 수 바닥 · 표본의 그 장수만의 사건 몫 0.3 → 0.6(관우 「성정 무리 없음」 단정은 충직으로)
- AGENTS.md 5-1 — 새 장수는 성정 무리 하나 ~ 셋에, 알려진 이야기가 있으면 일화 사건도. IMAGE_RULES.md 인물 사건 — 개인 사건 늘리기
- 계획 표본(12명 × 세 세계 × 씨앗 둘 — 법정 · 서서 · 강유 · 위연 · 관평 · 조조 · 손권 · 여포 · 초선 · 왕평 · 장포 · 요화): 인물 사건이 일화 4 · 성정 12 · 역할 22 · 세력 34 → 일화 15 · 성정 53 · 역할 1 · 세력 3(그 장수만의 것 22% → 94%). 묶음의 인물 사건 수는 그대로(한 장)
- 세계컷 · GPT 주문 그대로: prompt-snapshot save · diff --expect-none — world 79,920 · gpt 9,990 바뀜 0
- 돌린 검사: casual-events · casual-expand · casual-plan · casual-tree-v2.py check · prompt-snapshot(+ diff) · patch

## 2026-11-30 · claude · 그림 저장소 넷째 sam-atelier-img-4 연결 — 새 그림은 넷째, 셋째는 교체만
- 사용자 「삼국지 공방만 이미지 저장소 3번 거의 다 차서 4번으로 옮겨줘. 지금 새로 만들어서 세팅은 다 해놨어.」 — 셋째(sam-atelier-img-3)가 약 1 GB. 넷째 저장소엔 README · .nojekyll · 썸네일 워크플로(img-3 와 같은 꼴) · img/thumb · records 뼈대를 올렸다
- tools/img-repos.cjs · tools/register-images.py(SHARDS · EXTRA_DIRS img-4) · tools/casual-check.py · tools/casual-plan.cjs(COSPLAY_REPOS) · tools/sam-design.py(IMG_REPOS) — 저장소 차례 끝에 sam-atelier-img-4(3 번, 열림). 2 번은 닫힘(교체만)
- lib/img.js — BASES 넷째 주소, html 여덟의 img.js ?v=4
- .github/workflows/register-images.yml — 넷째 받기(img-repo-4 · img-4 잇기), 일상컷 색인 · 고른 안 --repos 에 img-repo-4
- .gitignore — /img-4 · /img-repo-4
- tools/api-draw.cjs — --img 기본이 넷째(설명 글)
- IMAGE_RULES.md 3 · 4절(표에 3 번 줄) · AGENTS.md · README.md · docs/IMAGE_AUTOMATION.md · .claude/skills/api25/SKILL.md — 새 그림은 sam-atelier-img-4
- tests/api-draw.cjs · tests/casual-plan.cjs · tests/register-images.py — 넷째

## 2026-11-30 · claude · 일상컷 인물 사건 필수 · 한 장 더
- 사용자 「인물 사건은 필수로 나오게 하는게 좋을거 같고, 갈래나 의상 등의 늘은거에 비해 일상컷 수가 적으니 최대 생성 이미지수를 한장씩 더 만드는걸로 할까?」
- tools/casual-size.cjs(새) — 묶음 크기 한 곳: 새 판 여덟 장(CASUAL_N 8 — 기본 kr_drawn_rim_dewy_r2 · API api25_r2 · 그 뒤 새 화풍), 옛 판 일곱 장(OLD_STYLES — 오늘 전 화풍 26 모두). 새 판에 일곱 장을 이미 그린 세계는 그 세계 계획 파일에 size 8 이 있을 때만 여덟째(wantOf — 없으면 옛 일곱 장 묶음, 채우지 않는다)
- tools/casual-plan.cjs — CASUAL_N 7 → SET_N(화풍별 8 · 7, 카드 setN 으로 바꿔 볼 수 있다). 여덟째는 보통 계획 장면 컷(필수 셋 · 자유 설계 둘 그대로 — 장면 컷 다섯 → 여섯). 인물 사건 꼭 한 장(TYPE_EVENT_MIN 1 — 새 판 여덟 장 묶음): eventize 가 공통 사건보다 먼저 가장 잘 맞는 컷(일화 > 성정 > 역할 · 세력, 넓히기 포함)에 인물 사건만으로 얹고, 못 얹으면 check 「인물 사건이 없다」 로 그 묶음을 버리고 다시 짠다. 받을 인물 사건이 하나도 없는 장수 · 세계면 바로 멈춘다(charEventPossible — 370명 × 사는 세계 모두 받는다, 보탠 훅 없음). 옛 판 일곱 장 묶음은 앞 꼴 그대로(인물 사건 컷을 맨 앞으로만). 여덟 장 묶음은 겹친 프레이밍을 자유 설계 칸으로 보낸다(장면 컷 여섯이 프레이밍 여섯을 한 번씩). freeSlots · registered 가 화풍을 받고, plan.json 에 size, 다 찬 옛 묶음은 「옛 7 장 묶음 — --slots 8」 로 알린다
- 묶음 규칙의 수는 그대로 — 장소 묶음 2 · 옷 계열 1(평상복 2) · 시대 2 · 시대 몫(지금 둘 · 환상 둘 · 세계 안 · 역사 하나 — 여섯 칸에 꼭 맞는다) · 상황 1 · 코스프레 1 · 순간 2 · 계획 장면 사건 2 ~ 3 · 사건 컷 4 · 필수 갈래 사건 2 · 인물 사건 1. 프레이밍은 식 그대로(장면 컷 ÷ 6). 공통 사건 평균 0.58 → 0.53 장(같은 열두 명 × 세 세계), 인물 사건 0.94 → 1
- tools/image-claim.cjs — 빈 자리 일상컷 기본 화풍 크기(여덟 — 장수 하나 27), 새 판 일곱 장 세계는 wantOf, 90번(캐릭터만의 컷)은 안 센다(전엔 한 장으로 셌다)
- tools/casual-check.py — PER_WORLD 8 · PER_WORLD_OLD 7, 세계 기록의 화풍이 다 옛 판이면 일곱 장, 90번은 묶음 장수에서 뺀다(유봉 · 장완 판타지가 「모자람」 → 「남은 1칸」 — 갈래를 다시 그릴 세계 21 → 19)
- lib/words.js — api.ofree.note 「일상컷 여덟 장(옛 판은 일곱 장) 중 두 장」, html 일곱(battle · styles · index · promptapi · dex · prompt · api)의 words.js ?v=casual8. tools/prompt-pack.cjs · tools/prompt-snapshot.cjs — 설명 글(조립 그대로)
- tests/casual-plan.cjs — 여덟 장 · 인물 사건 한 장 · 장면 컷 여섯, 옛 꼴 검사는 setN 7, 묶음 크기(화풍별 · 옛 판 목록이 style.json · casual-check.py 와 같다 · 옛 일곱 장 묶음은 인물 사건 없어도 통과 · 여덟 장에서 빼면 잡는다 · 다 찬 옛 판 묶음 freeSlots 없음 · wantOf 계획 파일). tests/casual-events.cjs — 꼭 한 장(장수 20명 × 세계 60 묶음 모두), 모든 장수 받을 인물 사건. tests/api-draw.cjs 여덟 칸 계획, tests/prompt-snapshot.cjs 일상 표본 24 → 27
- IMAGE_RULES.md 2절 · docs/IMAGE_AUTOMATION.md · AGENTS.md · .claude/skills/api25/SKILL.md — 여덟 장(옛 판 일곱) · 인물 사건 꼭 한 장 · 빈 자리 27 · 한 장수 42장
- 세계컷 · GPT 주문 그대로: prompt-snapshot save · diff — world 79,920 · gpt 9,990 열쇠 바뀜 0(일상 표본은 여덟 장 계획이라 바뀜 · 더함)
- 돌린 검사: casual-plan · casual-events · casual-expand · api-draw · image-claim · prompt-snapshot(+ diff) · prompt-v2 · words · casual-check.py · patch

## 2026-11-30 · claude · 새 장수 차례에 인물 사건 무리
- AGENTS.md — 새 장수 묶음 차례 5-1: 성정 무리(event_traits keys)에 장수를 넣는다(인물 사건 32d7d01 뒤)

## 2026-11-30 · claude · 일상컷 인물 · 세계 사건
- 사용자 「지금 다른 세션에서 사건을 추가했더니, 좀 더 재밌는 장면들이 많이 나오던데, 이걸 다듬고 더 추가하는것도 좋을거 같아」 → 1 ~ 5 마지막(공통 몫은 「일상컷 확장 — 사건 다듬기 …」): 그 장수 · 그 세계에서 나오는 사건.
- data/casual-tree-v2.json — 인물 사건 +80(사건 157 → 237, types 훅 28 → 108): 장수 일화 30(유비 짚신 좌판 · 관우 식기 전의 차 · 장비 몰래 그린 꽃 · 조운 인파 속 케이크 · 제갈량 짚단 방패 · 방통 묶은 배 · 사마의 꾀병 · 조식 일곱 걸음 · 공융 작은 배 · 육적 소매의 귤 · 왕찬 다시 놓은 바둑판 · 비의 바둑과 도장 · 화타 다섯 짐승 체조 · 좌자 대야의 물고기 · 감녕 방울 · 여몽 책 탑 · 손견 두레박의 옥새 · 등애 모포 미끄럼 · 전위 깃대 · 허저 수레 · 맹획 일곱 번째 술래 · 축융 고리 셋 · 원술 빈 꿀단지 · 우번 취한 척 · 순욱 향 · 관녕 금 조각 · 양호 · 육항 맞수의 잔 · 장송 끝없는 지도 · 채문희 기억의 두루마리 · 견씨 디딤돌), 성정 · 재주 42(22 무리 — 술 · 시 · 음악 · 춤 · 의술 · 붓 · 책 · 말 · 활 · 배 · 괴력 · 발명 · 나눔 · 말재주 · 노장 · 어린 재주 · 미모 · 남방 · 북방 · 방사 · 질풍 · 사치), 역할 넷(책사 지도 · 문관 뺨의 인주 · 군주 선물 · 무장 짐), 세력 넷(위 모내기 · 촉 세 번째 사립문 · 오 용선 · 군웅 모닥불 노래). 전쟁 폭력 · 실제 정치 · 종교 의식 없이, 원인과 반응이 한 장면에 보이게, 옛 물건 · 짐승은 「세계 안」 메카 컷 X(worlds), 질주 · 씨름 · 디딤돌에 하이힐 X(not_outfit).
- data/casual-tree-v2.json — event_traits(새): 무리마다 ko · keys(설계표 traits · lore 에서 고른 장수 열쇠). note_events 의 무리 사건 한도 두 장 → 한 장.
- tools/casual-plan.cjs — subjectOf 에 성정 무리(traitsOf), TYPE_EVENT_MAX 2 → 1(인물 사건은 일곱 장 묶음에 한 장), evOwn(장수 일화 0.5 · 성정 0.4 · 역할 · 세력 0 — 점수에서 먼저), eventize 가 그 장수의 인물 사건이 가장 잘 맞는 컷을 맨 앞으로(전엔 앞 컷이 넓은 역할 · 세력 사건을 먼저 집어 일화 · 성정이 덜 나왔다 — 표본 15명 × 세 세계 7 → 12). 배 · 그물 · 용선 사건은 트인 물(deep_water)에만(목욕 물 X).
- tests/casual-events.cjs — 2b 인물 사건: 무리 표(ko · keys 가 설계표에 · 쓰는 사건), 수(일화 34 · 성정 42 · 역할 16 · 세력 16), 사건마다 맞는 장수는 되고 안 맞는 장수 · 빈 무리는 안 되는 컷, 하이힐 X, 계획기(장수 12 × 세 세계 — 인물 사건 묶음에 한 장까지 · 훅이 맞는 것 · 세 세계 서로 다르게 · 묶음 대부분에 · 일화 · 성정 넉넉히), 인물 사건 두 장이면 묶음 규칙에 걸림. 무리에 성정 무리, 무리 사건 한 장까지.
- 빈도(검사 36 묶음): 인물 사건 있는 묶음 34 · 두 장 0 · 일화 · 성정 14/34, 표본 37명(열 번째마다) × 세 세계 111 묶음은 인물 사건 88(일화 · 성정 17 · 역할 31 · 세력 40, 두 장 0 — 일화 · 성정은 훅 있는 장수만).
- 세계컷 그대로: tools/prompt-snapshot.cjs save · diff — world · gpt 89,910 열쇠 바뀜 0(일상 표본 2,592 가운데 603 은 사건을 다시 골라 바뀜).
- IMAGE_RULES.md — 인물 사건 문단 · 무리 사건 한 장. AGENTS.md — casual-events 줄.
- 돌린 검사: casual-events · casual-expand · casual-plan · casual-tree(-v2) check · tests/casual-tree(-v2).cjs · prompt-snapshot diff · patch. tests/casual-tree.py · casual-tree-v2.py 는 고치기 전에도 같은 줄에서 걸린다(nation 장소 목록 · 옛 숫자 — 이번 일과 무관).

## 2026-11-30 · claude · 설계 확장 스킬 · 1안 대조 도구 · GPT 막기
- 사용자 「gpt 에 작업을 맡길 때나 지금 같은 반복적인 작업을 할 때, 우리 공방에 skill 을 만들어서 넣어놓으면 더 작업에 수월한게 있을까?」 → 「추천대로 1, 2랑 GPT 막기 먼저 만들어줘」 · 「응 일상컷 문구는 고칠 수 있게 풀어줘」.
- tools/prompt-snapshot.cjs(새) — 1안 대조 도구: 장수 370 × 세 세계 × 살아 있는 화풍 아홉 × 1안 · 2안 × 노출 넷 + GPT 칸 채우기 주문 + 일상컷 표본 12명(계획기 씨앗 고정 일곱 장 + 캐릭터만의 컷)을 sha256 으로 save, diff 는 그린 상태 · 안 · 갈래로 세고 --drawn(1안 = 어느 판이든 그림 · 2안 · GPT = 지금 판 그림) --variant 1 --expect-none · --except. 전부 약 63초 · 92,502 지시문 · 11 MB, 설계표 사본은 SAM_DESIGN_FILE(prompt-pack · casual-plan 과 같은 변수)
- .claude/skills/design-expand/SKILL.md(새) — 설계 넓히기 차례(core → 이 공방 표 · 고르는 목록 · 검사기 → 대조 저장 → sam-design.py 명령 · 누가 바뀌나 → 대조 문 → 검사 지도 → 기록 · 올리기)와 오늘 커밋(v8 ~ v11 · 2안 · 2판 · 갑옷색)의 함정 — 볼륨 체형만 · 낱말 한도 930 · kv 판 Hair 줄 · 실루엣 고르게는 1안 · 2안 합쳐
- tools/guard-check.cjs · .github/workflows/guard.yml(새) — 글 원본 가드(도시 공방 7ff5b50 꼴): 작성자가 Claude · github-actions[bot] 가 아니고 [allow-text] 가 없는 커밋이 data/sam-design.json · data/style.json(통째) · lib/prompt-spec.js · lib/look-spec.js(세계컷 칸 · core 블록)를 바꾸면 그 칸만 커밋 앞 글로 되돌려 github-actions 로 커밋 · push(push · 한 시간마다 · 손으로, 자기 커밋 건너뜀 · 되돌린 커밋은 다시 안 봄 · 엉키면 빨강). 일상컷 칸(CASUAL · SECTIONS_CASUAL · FREE_DESIGN · 축 …) · 일상컷 코드 · 자료 · 그림 등록 · 등록 워크플로의 고른 안은 그대로. 로컬 검사 node tools/guard-check.cjs [<base>]
- lib/prompt-spec.js — 칸 꼴 정리판의 일상컷 몫 SECTIONS.casual 을 제 칸 SECTIONS_CASUAL 로 떼어 냈다(SECTIONS.casual 은 그 이름을 가리킨다 — 가드가 일상컷 칸으로 연다). 지시문은 92,502 열쇠 모두 글자 그대로(스냅샷 대조). prompt.html · promptapi.html — prompt-spec ?v=guard1
- tests/prompt-snapshot.cjs · tests/guard.cjs(새) — 두 번 찍으면 같다 · 사본에서 한 장수 눈 색 → 그 장수만 · 그린 장수면 --expect-none 1 · --except 0 · 일상컷 표본 / polos0117 설계표 → 되돌림 · Claude · github-actions(고른 안) → 그대로 · 직업컷 표 · 일상컷 칸 → 그대로 · [allow-text] → 그대로 · 칸 단위 · 엉킴 · 실제 두 파일 칸 나누기
- AGENTS.md 7 · 8절 · 검사 줄 · docs/IMAGE_AUTOMATION.md 0-0절 — GPT 세션이 손대면 안 되는 파일 · 칸, 고른 안은 등록 워크플로가 적는다. tools/prompt-pack.cjs — INDEX 글의 고른 안 줄도 같은 말로(GPT 세션이 picks 를 돌려 커밋하는 것처럼 읽혔다)
- 돌린 검사: prompt-snapshot · guard · words · prompt-gpt · patch

## 2026-11-30 · claude · 갑옷색 다양화 · 무기 · 장비 글자 · 룬 망토
- 사용자 「삼국지 쪽은 갑옷색 팔레트가 그 장수가 거쳐온 이력에 따라 되어 있는데, 이걸 조금 더 다양화 할 수 있을려나? 다 같은 색 장수들이 많아지면 클론 느낌이 나서 조금씩 차별을 주고 싶은데. 이력에 안맞는 장수들도 있는거 같고」 → 「1안에도 적용해줘. 장료나 문앙 같은 장수인데 …」 · 「룬망토는 삼국지 세계컷에 깃발 등에는 글자 들어갈 수 있듯이 넣어도 될 거 같은데. 무기나 이제 장비 등에 글자 일부정도는」.
- lib/prompt-spec.js — PALETTE(새): 세력 · 무리 · 새 세력 계열 29 마다 shade 5~6 · 주색 · 금속 자리 · 색 갈래, 금속 열 · 덧색 스물셋(색 갈래). 색 줄 꼴 「<shade>, <나머지>, <금속> trim and a touch of <덧색>」.
- lib/prompt-sam.js — paletteText(고른 안의 palette_personal — 주색 · 금속 자리를 바꾸고 덧색 하나, 군웅록 덧색은 그 뒤 그대로) · paletteOf 내보냄. 세계 그림 · 줄 꼴 · 짧은 꼴 · GPT 주문 · 일상컷 DESIGN 줄이 모두 이 한 곳.
- data/sam-design.json — 369명 1안 look.palette_personal · 2안 look.alt.palette_personal(초선은 손으로 정한 연핑크 그대로 — 변주 없음). 세력 안 세 칸 짝 겹침 없음 · shade 고르게 · 덧색 ≠ 머리색 · 세력 색 · 군웅록 덧색 갈래, 2안은 세 칸 모두 1안과 다르게. 군웅록 덧색을 지금 이력으로 다시 — 69 → 115명(바뀐 8 · 새 45: 장료 동탁 · 여포, 장패 도겸 · 여포, 감녕 유장 · 유표, 태사자 한조정 · 유요, 유엽 재야 …). 이력이 없던 위 · 촉 · 오 새 장수 33명 가운데 27명은 정사 이력 palette_career(career_src history · 출처 줄 — 여럿 거친 사람 초주 촉한 → 진 · 주령 · 최염 원소 → 조위 · 손소 한조정 · 유요 → 동오), 여섯(관은병 · 포삼랑 · 하후은 · 하후걸 · 설종 · 사마가)은 비웠다. career_palettes — 왕랑 세력 색 · 영문 이름 아홉 더. 관우는 덧색 없음 그대로.
- data/sam-design.json — 룬 망토: 그림 없는 장수 1안 판타지 여덟(초주 · 조모 · 채옹 · 곽도 · 황승언 · 유기 · 손량 · 공손강 — sil-spread --rebalance, 유기 디테일 하나 바꿈), 2안 판타지 스물셋을 옮겨 1안 · 2안 합계 30 ~ 34. 그린 장수 1안 · 고른 안(아무도 안 골랐다)은 그대로.
- lib/prompt-spec.js — 글자 규칙 TEXT_RULE · WORLD_SHORT.guard: 삼국시대 무기 · 갑옷의 한자 새김 몇 자, 판타지 장식 룬 새김(읽히는 낱말 · 한자 없음), 메카 장갑판 부대 표식 · 문양 데칼. 캡션 · 떠 있는 글 · 테두리 글 · 로고 · 워터마크 · 말풍선은 그대로 없다. 일상컷 글자 규칙(CHARS)은 그대로.
- lib/prompt-spec.js — 판타지 실루엣 rune_cloak(룬 망토 술사형 — 22 → 23, 책사 · 문관 · 군주 묶음), 의상 디테일 열하나의 not_with 에 룬 망토(판금 허리갑 · 판금 자락 · 어깨판 셋 · 철신 · 후드 · 뒤 망토 셋 · 짧은 케이프).
- 1안 대조: 모든 장수 × 세 세계 × 화풍 다섯 + GPT 주문 13320 지시문에서 팔레트 단계 뒤 바뀐 것은 색 줄뿐(초선 36장은 그대로). 마지막 대조는 색 줄 · 글자 규칙 줄, 판타지 1안 실루엣은 위 여덟 명뿐, GPT 주문의 실루엣 목록에 룬 망토.
- tools/sam-design.py — palette [--redo](덧색 이력 · 변주 짓기, 결정적), check 에 palette_errors(어휘 · 계열 · 덧색 갈래 · 짝 겹침 · 2안 · shade 고르게 · 덧색이 이력과 맞나), ALT_KEYS palette_personal, WORD_CAP 900 → 930.
- tests/prompt-v2.cjs — 무리 색(나머지 낱말) · 장료 덧색 · 갑옷색 변주 묶음, 판타지 실루엣 23, 낱말 한도 900 → 930 · 짧은 꼴 780 → 810(색 줄 · 글자 규칙이 판타지에 스무 낱말쯤 — 최대 918).
- prompt.html · promptapi.html — prompt-spec · prompt-sam ?v=pal2. AGENTS.md · IMAGE_RULES.md — 갑옷색 변주 · 장비 글자 줄.
- 돌린 검사: prompt-v2 · prompt-gpt · api-draw · look-spec · words · casual-plan · design-near · sam-design check · sil-spread --check · patch
## 2026-11-30 · claude · 일상컷 확장 — 사건 다듬기 · 사건 · 갈래 · 색 · 무늬 · 옷 결
- 사용자 「일상컷 쪽에는 어떤걸 더 추가하는게 좋을까? 지금 다른 세션에서 사건을 추가했더니, 좀 더 재밌는 장면들이 많이 나오던데, 이걸 다듬고 더 추가하는것도 좋을거 같아. 그리고 갈래나 의상, 색상등을 더 늘릴 수 있음 좋을것 같아.」 → (제안 1 ~ 5) → 「1~5 다 해줘.」 — 포켓몬 · 원소 · 삼국지 · 도시 네 공방 같은 글(공통 몫은 한 번 써서 같은 손으로 넣었다).
- data/casual-tree-v2.json — 사건 105 → 157: 종류 9 → 15(설렘 · 로맨스 — 상대는 손 · 어깨만 · 장난 · 몰래 · 요리 · 손재주 실패 · 고장 · 길 잃음 · 계절 행사 — 종교 의식 없이 · 일하다 생긴 일 — 일터 k_work 만), 공통 사건 +52(옛 종류 20 · 새 종류 32, 한 장면에서 보이는 순간 · 오늘의 기계 없이), 틀 12 → 20(얼굴 숨기기 · 몰래 맛보기 · 부서짐 · 손재주 실패 · 수줍게 건네기 · 계절 선물 포장 · 일하다 보여 주기 · 갑자기 안 됨).
- data/casual-tree-v2.json — 다듬기: 그림으로 안 읽히던 사건(소리 · 화면 밖 원인)을 보이는 순간으로(탄 토스트 연기 · 문 두드리는 손 · 무대 옆 손짓 · 코스튬 대회 런웨이 · 창밖 등불 · 놓친 정거장 · 터진 튜브 — 공방이 고쳐 쓴 글은 그대로), 조건 조이기 — 옷 특징 outfit · not_outfit(다이빙 = 수영복 특징 · 질주 · 정상 · 슛 · 풍선 · 막차 · 지각 · 낚시에 하이힐 X · 돌 틈 굽 = 하이힐), 날씨 · 시간대(폭풍 창 = 비 · 선크림 · 아이스크림 · 스프링클러는 낮), 무지개는 실내 X, 틀 소품(높이 걸린 것은 가벼운 것만 · 질주 · 되찾기엔 쏟는 것 · 무거운 것 X).
- data/casual-tree-v2.json — 빈도(검사에 숫자): 일곱 장 묶음 계획 장면 사건 1 ~ 2장(검사 18 묶음 212222222121112212) + 자유 설계 칸의 사건 종류 — 모두 3 ~ 4장, 한 묶음 안 종류 겹침 0. 사용자가 앞서 정한 「4 ~ 6장」(자유 칸 포함)은 그대로 두었다.
- data/casual-tree-v2.json — 옷 결: 소재 16 → 21(워싱 데님 · 크러쉬드 벨벳 · 시퀸 · 비닐 · 페이크 퍼 — 추운 철에만), 핏 7 → 10(오버사이즈 크롭 · 바디콘 · 릴랙스 와이드), 무늬 축 새로(민무늬 · 체크 · 스트라이프 · 도트 · 꽃무늬 · 레이스 · 퀼팅 · 애니멀 · 페이즐리 · 하운드투스 · 그라데이션 — 무늬 · 레이스 · 비침 · 갑옷이 든 옷엔 없음, 코스프레 · 무대 · 할로윈은 민무늬만, 민무늬 무게 6 — 옷 색 줄이 있는 컷 넷에 셋쯤). 새 갈래 옷 특징 기본값 · 옷마다 더하기 · outfit_rules(여섯 다 놀이터 X · 클럽은 직업 현장 X · 고딕은 직업 현장 X · 오피스 · 겨울옷은 물가 X · 아웃도어는 바깥만) · awkward 넷 · 옛 꾸밈 fams 에 새 갈래.
- data/casual-tree.json — 갈래 21 → 27(스트리트 · 테크웨어 17 · 오피스 · 비즈니스 16 · 아웃도어 · 캠핑 15 · 클럽 · 파티 17 · 겨울 아우터 · 니트 16 · 고딕 · 다크 16), 얇은 갈래 열셋 +5벌(홈웨어 · 목욕 · 운동복 · 저녁 · 서브컬처 · 화보 · 웨딩 · 레트로 · 동탄룩 · 모험가 · 드레이프 · 휴양지 · 작업복 workwear 8 → 13) — 옷 581 → 743, 새 옷은 start_median. 시대(지금 · 현실 쪽, 파티 · 고딕은 무대 · 환상도)와 어울리는 장소 outfits 에 붙였다(버전1 길 · 검사기).
- lib/prompt-spec.js — 옷 색 묶음 8 → 12(메탈릭 · 네온 · 더스티 · 딥 다크 — 어스톤 · 모노톤 · 주얼톤은 이미 있어 그 셋 대신, 묶음마다 구체 색 여섯).
- lib/casual-tree-v2.js — 공용 모듈(style-atelier shared — sync): eventOutfitOk(outfit · not_outfit) · patternText(무늬 축 line color 는 styleText 밖) · spreadStyles 의 값 무게(weight).
- lib/prompt-sam.js — 옷 색 줄에 무늬(patWith — 「 — in <구체 색> with <무늬>; …」, 색 글에 with 가 있으면 and), 줄 수 그대로.
- tools/casual-detail.cjs — 도감 장면 풀이에 민무늬(글 없는 값)는 안 적는다.
- prompt.html · promptapi.html — prompt-spec · casual-tree-v2 · prompt-sam ?v=casualx.
- IMAGE_RULES.md · AGENTS.md — 일상컷 확장 한 줄 · 검사 줄. tests/casual-expand.cjs(새) · casual-events(종류 열다섯 · 옷 특징 조건 사건의 고를 장소 · 옷 색 줄 무늬) · casual-plan(옷 색 줄 무늬).
## 2026-11-30 · claude · 천하 지도 검사 — 그림 없는 막사 · 군주 없는 무리는 있을 때만, 막사 → 도감 크게 보기는 옛 판으로
- tests/tianxia-screen.cjs — 「주소로 바로」 묶음이 군웅록에 그림이 하나도 없는 막사(그린 장수 238명 — 세력마다 한 장 이상)를 찾다 173줄에서 멈췄다(11-29 판 전부터). 그림 없는 막사 · 군주 없는 무리는 자료에 있을 때만 돌고, 「그림 없는 막사 — 도장 얼굴만」 은 자료에 없으면 둘째로 큰 세력(지금 동오)의 그림을 뺀 data/img.json 을 Playwright 로 넘겨 본다(장수 수 · 그림 얼굴 0 · 넘침 · 콘솔). 나머지 검사는 그대로
- dex.html — 그 뒤 처음 돈 「막사 → 장수 → 크게 보기」(293줄)가 멈췄다: 막사 얼굴은 옛 판 그림(kr_drawn_rim_dewy)으로 보이는데 ?card= 는 기본 2판(그림 0장)에서만 첫 그림을 찾아 줄만 펼쳤다. 사용자 「도감 ?card= 옛 판으로」 → 고른 화풍에 그 장수 그림이 없으면 style.json edition 의 옛 열쇠, 그다음 그림 있는 화풍 차례에서 첫 그림을 그 화풍으로 연다(?pic= 길과 같이 화풍 고르개도 그쪽으로). 막사 얼굴 주소는 그대로
- 돌린 검사: tianxia-screen · screen(dex · prompt) · words · patch

## 2026-11-30 · claude · GPT 구조형 검사 — 2안 없는 장수는 설계표 사본으로
- tests/prompt-gpt.cjs — 모두 2안이 생긴 뒤(d5d9392) 「2안 없는 장수」 검사가 찾을 장수가 없어 깨졌다. 관우 2안을 뺀 사본으로 본다
- tools/prompt-pack.cjs · tools/casual-plan.cjs — 환경 변수 SAM_DESIGN_FILE(검사용 설계표 사본)

## 2026-11-29 · claude · 세계컷 확장 — 실루엣 · 체형 · 헤어 · 의상 디테일
- 사용자 「가장 눈에 띄는 변화는 실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자.」 → (제안) → 「응 추천대로해주고, 실루엣은 아까 위에 추천한거처럼 의상디테일 칸도 넣자.」
- lib/look-spec.js · lib/prompt-spec.js — core v11(style-atelier core/sync.cjs): VOCAB_EN.body 여섯(athletic_hourglass · soft_plush · long_legged_curvy · muscular_curvy · wasp_waist · top_heavy_slim) · VOCAB_EN.hair 열둘(high_ponytail · braided_pigtails · french_braid · bubble_ponytail · bun_tails · butterfly_layers · blunt_long · crimped_waves · bob_tails · wavy_bob · half_up_buns · side_shaved_braid) — 공방 표에 먼저 넣고 sync · --check 같음
- lib/prompt-spec.js — 옷 실루엣 세계마다 여덟 더: 무협 ruqun_ribbon · quju_spiral · half_armor · crane_mantle · back_banners · veil_dancer · naval_commander · iron_scale_coat / 판타지 valkyrie · desert_nomad · split_tabard · witch_hat · bard · alchemist · veiled_oracle · riding_habit(룬 망토는 글자 규칙 · mage_robe 와 겹쳐 승마복으로, 짐승 조련사는 wild_warrior 와 겹쳐 연금술사로) / 메카 idol_frills · sode_plates · pressure_suit · aero_racer · shield_arms(양팔 — 어깨 대칭 규칙) · glass_canopy · ribbon_thrusters · petal_bloom(저격 망토는 cape_plates 와 겹쳐 꽃잎형으로). SIL_POOLS 역할 묶음 5~10 → 9~14. 머리 갈래(hairFamilies)에 새 헤어 열둘
- lib/prompt-spec.js — 의상 디테일 표 OUTFIT_PARTS(세계마다 부위 여덟 — 소매 · 깃 · 허리 · 아랫단 · 어깨 · 등 · 머리 장식 · 다리, 메카는 장갑 부위) · OUTFIT_DETAILS(무협 42 · 판타지 45 · 메카 45 — 부위마다 5~6, 글은 여섯 낱말 안, not_with 실루엣 · bare 살 디테일). 판타지 「no corset」 · 「Nothing slipped off」 · 메카 노출 두 곳과 부딪치는 글은 뺐다(위팔 · 허리 · 허벅지에 붙는 장갑 디테일 없음, 메카 맨살 디테일 없음). SECTIONS.world.details · silhouetteDet, WORLD_FREE.fill.det · msg 여섯
- lib/prompt-sam.js — detailKeys · detailsOf · detailText: 고른 안의 디테일 둘(2안은 1안 것을 물려받지 않는다), 지시문 실루엣과 부딪치는 것(생성기에서 고른 실루엣도) · 노출이 과감이 아니면 bare 는 뺀다. 줄 꼴 COSTUME DETAILS 줄 · 칸 꼴 Costume details 줄(실루엣 줄 꼬리는 「the details are free」 를 뺀 짧은 꼴 — 낱말 한도 900) · kv 실루엣 칸 뒤. 짧은 꼴(쓰는 화풍 없음, 한도 780)엔 싣지 않는다. 비면 아무것도 안 붙어 그린 장수 1안 지시문은 글자 그대로(28 화풍 × 238명 × 세 세계 19,992장 대조). 기록 design.outfit_detail(있을 때만)
- lib/prompt-sam.js — GPT 칸 [COSTUME DETAILS: …]: 틀이 우리 디테일 글을 칸으로(없으면 실루엣 줄 뒤에 칸 한 줄), 주문 「Must differ — costume details」 줄(부위별 번호 목록 · (not with N) — N 은 실루엣 목록 번호 · 우리 짝), 검사 — 둘 · 목록 글 그대로 · 부위 다르게 · 고른 실루엣과 안 부딪치게 · 우리 1안 · 2안 짝 아님 · 두 장 짝 다르게. 노출을 낮춘 주문은 목록에서 bare 를 뺀다
- tools/sam-design.py — BODY(+6, 무게 BODY_W) · BODY_KO(체형 이름 한 곳 — tools/add-generals.py 도 여기서) · HAIR_KO · PER_WORLD hair(+12) · LENGTH_OF(high_ponytail · french_braid — 글에 길이 말이 없는 둘) · PARTING_HAIR(side_shaved_braid — deep_side · none) · HAIR_WORLD · HAIR_ROLE. 의상 디테일 det_choose(덜 쓴 것 먼저 · 부위 다르게 · 실루엣 not_with) · det_errors · check 규칙(표 · 1안 · 2안 · 2안이 1안과 안 겹침). `reshape` — 그림이 하나도 없는 장수 132명 1안: 체형 35명(요약 끝 체형 이름도) · 헤어 34칸을 비슷한 옛 값에서 새 값으로(까닭에 이름이 나온 값은 그대로) · 디테일 396칸. `alt --redo` — 2안 370명 다시(넓힌 목록, 1안과 다 다르게 · 세계끼리 다르게 규칙 그대로, 디테일 1,110칸), 기본 화풍 지시문 900 낱말을 넘으면 체형 · 그 세계 실루엣을 글이 짧은 덜 쓴 것으로. look.pick 은 아무도 없어 그대로
- tools/sil-spread.py — --rebalance 는 그림이 한 장이라도 있는 장수의 1안을 옮기지 않는다(전엔 그 세계 그림만 봤다). 그림 없는 장수 1안 291칸을 새 실루엣으로
- data/sam-design.json — 위 결과. 그린 장수 238명 1안은 글자 그대로(look.alt 말고 바뀐 칸 없음)
- data/casual-tree-v2.json — short_hairs 에 wavy_bob · bob_tails(일상컷 긴 머리 연출을 안 준다)
- lib/studio.js · lib/words.js — 생성기 설계 판에 의상 디테일 둘(부위 · 한국어 이름)
- tools/add-generals.py · tools/prompt-pack.cjs · tools/world-fill-check.cjs · .claude/skills/api25/SKILL.md · IMAGE_RULES.md 1절 · AGENTS.md 3절 — 체형 이름 · 디테일 칸 안내
- tests/prompt-v2.cjs — 실루엣 고르게는 1안 · 2안 합쳐(차 4 까지, 새 갈래도 1안에 한 번은), 채운 글 견본에 디테일 칸, 「세계컷 확장」 묶음(어휘 · 묶음 · 표 · 1안 · 2안 · 지시문 줄 · 노출 · 고른 실루엣 · 기록 · 긴 꼴 · kv · GPT 칸 검사 · 낱말 한도) · tests/api-draw.cjs 채운 글에 디테일 칸
- api.html · battle.html · dex.html · index.html · prompt.html · promptapi.html · styles.html — 바뀐 JS ?v=worldx

## 2026-11-29 · claude · 기본 화풍 새 판 · 그린 사람에게도 2안
- 사용자 「세계컷도 그렇고 일상컷도 그렇고, 처음 만들었을 때보다, 이미지 생성 룰이나 옵션, 장면, 조건 등이 많아져서 기존 이미지들을 세계컷부터 다시 만들고 싶은데 … 예전처럼 기본 화풍 버전을 올려서 목록을 비워두게 하는게 좋을까?」 → 「처음 이미지 그릴 때보다 설계 규칙도 많이 바꼈지? 그러면 새로 받는게 좋을 거 같아. 2안을 추가 했으니 1안은 그대로 두고, 2안만 설계쪽에 추가하는걸로 하자. B는 화풍 버전을 올리면 이전 이미지는 화풍 셀렉트에 따라서, 어차피 옮겨가서 비워도 괜찮을거 같아.」
- data/style.json — 새 열쇠 kr_drawn_rim_dewy_r2(「그린 얼굴 · 2D 붓 칠 · 림 라이트 · 몸 피부 물광 (한국 MMORPG · 화풍공방 확정) · 2판」) · api25_r2(「반실사 회화적 3D — 광택 · 림 라이트 (한국 MMORPG 프로모 · 2.5 API) · 2판」) — 옛 줄을 글자 그대로(이름만). default → kr_drawn_rim_dewy_r2, 꼭대기 api = api25_r2(API 길), edition = {n 2 · 지금 판 열쇠 → 옛 열쇠}. 옛 두 열쇠 · 그림은 그대로(도감 화풍 고르개로 따로). API 길도 판을 올린 까닭: 스킬 api25 가 오늘도 고친 산 길이고, 옛 api25 그림(39명, 마지막 등록 11-12)과 같은 이름엔 stage 가 멈춰 세계컷부터 다시 받을 수 없다
- tools/sam-design.py — DEFAULT_STYLE 은 style.json default, NEW_STYLES = edition 열쇠. 「그린 장수」 를 둘로: drawn_new(지금 판 그림 — 1안 · 2안 모두 잠금) · drawn_old/drawn_any(옛 판 그림 — 1안만 잠금). alt · hairdetail 은 이름 없이 돌면 지금 판 그림이 없는 장수 모두(옛 판 그림 장수는 2안만), reface · rehair(1안을 고친다)는 어느 판이든 그림이 있으면 건너뛴다(rehair 는 전엔 kr_drawn_rim_dewy 세계 그림만 봤다 — 지금은 같은 238명)
- data/sam-design.json — `alt` 로 그린 장수 238명에 2안(look.alt — v9 값 · 광대 · 눈 간격 · 눈매 디테일 · 가르마 · 머리 길이, 1안과 다른 칸 모두, check 통과). 2안 132 → 370명(모든 장수 · 세계컷 여섯 장). `hairdetail` 은 바뀐 칸 0(alt 가 이미 채웠다). 1안 · 이미 있던 2안 132 · 나머지 칸은 그대로 — 1안 지시문(세계 그림 · 일상컷) 화풍 26 × 370명 × 세 세계 28,860장 글자 그대로, 새 열쇠 지시문도 옛 열쇠와 글자 그대로(2,220장)
- tools/api-draw.cjs · tools/free-brief.cjs · lib/studio.js — API 길 기본 화풍을 style.json api 로(api25 를 박아 두지 않는다). api-draw casual 은 계획의 화풍과 그리는 화풍이 다르면 멈춘다(옛 api25 계획을 새 판 이름으로 그리지 않게)
- tools/casual-plan.cjs — 쓴 횟수(sceneUsage)가 읽는 기록 이름 꼴을 [a-z0-9_] 로(전엔 [a-z_] 라 숫자 든 화풍 열쇠 — api25 · 새 kr_drawn_rim_dewy_r2 — 기록을 못 셌다. 다른 셈(REC_RX)은 이미 숫자를 받았다)
- lib/words.js · promptapi.html — API 프롬프트 설명에 api25_r2. api.html · battle.html · dex.html · index.html · prompt.html · promptapi.html · styles.html — words.js · studio.js ?v=redraw
- tests/prompt-v2.cjs — 기본 화풍 2판 묶음(옛 줄 그대로 · 지시문 글자 그대로 · 기본 · api · edition), 살아 있는 화풍 · 칸 꼴 화풍 목록에 새 열쇠, 2안은 모든 장수 · GPT 실루엣 목록은 1안 · 2안 둘 다 뺀 것, 가르마 · 길이는 그린 장수의 1안에만 없다. tests/api-draw.cjs — style.json api 로, 세계 그림 수(2안), 계획 화풍 다름 멈춤. tests/screen.cjs — 기본 판이 비면 그림이 드는 도감 검사(일상컷 설명 · 새 그림 · 크게 보기)를 옛 판(?style=)으로, 옛 판도 고르개에 있다. tests/tianxia-screen.cjs — 막사 새 그림 검사도 같은 셈(이 검사는 바꾸기 전부터 173줄 「그림 없는 막사 · 군주 없는 무리가 없다」 에서 멈춘다 — 그대로). 돌린 검사: sam-design check · prompt-v2 · api-draw · casual-plan · casual-events · screen(dex · prompt) · words · patch · register-images
- IMAGE_RULES.md 1절(기본 화풍 2판 · 옛 판 · API 길 · 세계컷 먼저 · 새 판 세계컷 고른 뒤 일상컷 · 그린 장수 = 새 판 그림 · 2안 모든 장수) · 7절 · AGENTS.md(표 · 3절) · docs/IMAGE_AUTOMATION.md(0 · 2 · 9절) · .claude/skills/api25/SKILL.md(api25_r2 · 모두 여섯 장)

## 2026-11-29 · claude · 가르마 · 머리 길이 설계
- 사용자 「머리길이, 가르마는 설계에서 안들어갔구나」 → (가르마 칸 — 앞머리가 가르마를 덮을 땐 안 붙임 · 길이는 헤어스타일 글에 길이가 없는 스타일에만 · 안 그린 사람 1안 · 2안에만 · GPT 는 헤어스타일 자유 글에) → 「둘 다 넣어주고 다른 공방도 같이 작업해줘.」
- lib/prompt-spec.js — FACE_DESIGN.parting(center · off_center · deep_side · none) · hair_length(chin · shoulder · mid_back · waist) · param(parting · hair length) — 글은 core v10 블록이 덮는다(sync --check 같음). WORLD_FREE.fill.hair 에 「그 글에 길이(컷이 정하지 않으면) · 가르마(앞머리가 드러내면)도」 한 마디 — 새 칸은 없다
- lib/look-spec.js · lib/prompt-spec.js — core v10 블록(style-atelier core/sync.cjs)
- lib/prompt-sam.js — hairDetail · hairPhrase: 헤어 칸 「<헤어스타일>[, <길이>] with <앞머리>[ and <가르마>]」(silhouetteItems · kv 판 Hair 줄). 빈 칸은 아무것도 안 붙여 그린 장수 지시문은 글자 그대로(26 화풍 × 그린 장수 세 세계 대조). 생성기에서 직접 고른 머리 길이 · 앞머리 · 가르마가 설계 값을 뺀다(앞머리를 고르면 설계 가르마도). GPT 칸 틀(worldFillTemplate)은 우리 길이 · 가르마까지 [HAIRSTYLE: …] 로 비운다
- tools/sam-design.py — `hairdetail [<장수>…] [--redo]`(이름이 없으면 그림 없는 장수의 1안 · 2안, 이름을 주면 그린 장수도): 길이는 헤어스타일 글에 길이 말이 없는 18가지(LENGTH_OF — 그중 올림머리 · 번 일곱과 뿔 머리는 길이 없음)만, 가르마는 앞머리 none · side_locks · swept_back · side_swept · one_eye · asymmetric 만(PARTING_OF · 헤어가 한쪽으로 쏠리거나 다 넘긴 꼴은 PARTING_HAIR 와 겹치는 것). 덜 쓴 값 먼저 · 장수 열쇠 + 세계 해시. 2안은 look.alt.worlds.<세계>.silhouette(2안에 안 맞는 1안 값은 null). `alt` 가 새 2안에 같이 채우고(그림 없는 장수면 1안도), `rehair` 는 안 맞게 된 값을 뺀다. `check` — 어휘 · 길이 없는 글에만 · 가르마가 보이는 앞머리에만 · LENGTH_OF 열쇠 = 글에서 센 목록
- data/sam-design.json — 그림 없는 장수 132명: 가르마 388칸(1안 195 · 2안 193 — center 95 · off_center 98 · deep_side 99 · none 96) · 머리 길이 177칸(1안 90 · 2안 87 — chin 44 · shoulder 44 · mid_back 45 · waist 44). 그린 장수는 그대로
- lib/words.js · lib/studio.js — 생성기 설계 판의 앞머리 · 가르마 · 머리 길이 이름과 글
- api.html · battle.html · dex.html · index.html · prompt.html · promptapi.html · styles.html — 바뀐 JS ?v=hair10
- tests/prompt-v2.cjs(가르마 · 머리 길이 묶음) · tests/look-spec.cjs(실루엣 칸에 parting · hair_length) · AGENTS.md 3절 · IMAGE_RULES.md 1절(GPT 헤어 글)

## 2026-11-29 · claude · 일상컷 사건 — 이 공방에도(「무슨 일이 일어나고 있나」)
- 사용자 「다른 공방에도 적용해줘」 — 포켓몬공방의 사건 층을 옮겼다. 장소 · 옷 · 자세는 잘게 나뉘었는데 일상컷마다 「장소 앞에서 서 있는 여자」 로 보였다(무슨 일이 일어나는지가 없었다).
- data/casual-tree-v2.json — 끝에 사건 표: 종류 아홉(event_kinds — 포켓몬공방과 같다) · 사건 105(events — 포켓몬공방 손 사건 77 을 이 공방 장소 · 묶음에 맞추고(@arcade → arcade_hall, 없는 장소 work_train 뺌), 오늘의 물건이 드는 사건은 eras 를 지금 현실 · 역사의 자리(+ 무대 · 환상)로, 불꽃놀이 · 유리창 · 책은 worlds 로 판타지 · 메카의 세계 안에만, 풍등은 삼국시대만(오늘 · 판타지 · 메카 컷의 OBJECTS 줄 「종이 등 없음」 과 부딪친다) + 무리 사건 28 — 역할 넷 · 세력 넷마다 셋(책사 — 말한 대로 바뀐 바람에 모자가 날아간다 · 무장 — 굴러오는 수레를 한 손으로 세운다 · 오 — 떠나는 배에 뛰어오른다 · 촉 — 끊어진 짚신 끈 · 복숭아꽃 아래 잔 …)과 장수 넷(제갈량 공성 · 장비 고함 · 여포 먼 던지기 · 초선 구름 뒤 달), 노출을 일으키는 사건은 없다) · 틀 12(event_templates — 포켓몬공방 그대로, 큰 물건(고쟁 · 비파 · 바둑판 · 빨래 …)은 not_rx 로 뺌) · event_prop_skip(그 장수의 물건 · 갑옷 · 괄호 긴 설명 소품) · event_modern(삼국시대 · 판타지의 세계 안 컷엔 이 낱말이 든 사건 — 틀의 소품까지 — 없이) · 풀이 note_events · note_event_templates
- tools/casual-plan.cjs — eventize(상황 노출 뒤 · 빛 앞): 일곱 장 묶음의 계획 장면 두세 장(씨앗으로)에 사건(필수 갈래 컷 먼저 두 장까지 · 넓은 컷 environmental · full_body · three_quarter 만 — 좁은 컷은 넓히되 묶음 규칙(check)이 새로 걸리는 것이 없을 때만 · 게임 코스프레 · 무대 의상 · 상황 노출 · 그 장수의 물건 · 무기 손질 · 아이들 장소 · 동물 돌봄 장소 컷은 뺀다), 자유 설계 칸(ofree)엔 사건 종류(evkind) — 묶음의 사건 컷 네 장까지, 한 묶음 안 종류 안 겹침, 그림 저장소 기록(sceneUsage 의 event · evkind)이 덜 쓴 것 · 같은 장수의 다른 세계가 안 쓴 것부터, 무리 사건(subject.types = 역할 · 세력 · 장수)은 두 장까지 · 첫 장만 조금 먼저, 표정은 사건의 exprs(일상컷에 어색한 것 빼고 · 묶음이 안 쓴 것, 없으면 빈 칸). eventAmbient — 사건과 안 맞는 날씨 · 시간대는 비운다. 순간(moments)은 사건 컷에 안 얹는다. check 가 사건 칸(표 · 넓은 컷 · eventOk · 세계 · 표정 · 수 · 종류 겹침)을 보고, 계획 줄에 「사건 · 사건 종류」
- lib/prompt-sam.js · lib/prompt-spec.js(CASUAL.eventLine · eventAction · eventGaze · eventWide · eventExpr · figureEvent · eventAround, FREE_DESIGN.event) — 사건 컷은 SCENE 의 자세 · 받침 · 손 · 소품 · 다리 · 시선 · 돌아보기 · 순간 줄 대신 EVENT · ACTION · 사건 시선 줄, COMPOSITION 은 프레이밍 · 카메라 · 화면 자리만(환경 컷은 「삼분의 일까지」), 표정은 「분명하게」 꼬리(은은하게 꼬리 대신), 사건에 world 가 있으면 ONE MAIN FIGURE 줄이 figureEvent(짧은 판 · 칸 꼴 · 자연판은 Around her 한 줄). 자유 설계 칸에 사건 종류가 있으면 덩어리 안에 Event (required — kind …) 줄(api-draw 의 틀 검사가 지킨다). SCENE_V2 에 event · evkind — 기록 · api-draw · 묶음 도구가 같이 싣는다. 사건 없는 컷은 글자 하나 안 바뀐다(화풍 26 × 18 묶음 3,276 지시문 — `node tests/casual-events.cjs --against 16b58f2`)
- lib/prompt-gpt.js — 구조형(GPT 세션)이 EVENT · ACTION · Around her 줄을 Action 칸으로
- prompt.html · promptapi.html — prompt-spec · prompt-sam · casual-tree-v2 ?v=event1
- tests/casual-events.cjs — 새 검사(표 · 계획기 · 묶음 규칙 · 기록 · --check · 쓴 횟수 · 지시문 화풍 꼴마다 · 구조형)
- IMAGE_RULES.md 2절 · .claude/skills/api25/SKILL.md — 사건 컷 · 사건 종류 한 줄

## 2026-11-29 · claude · 일상컷 사건 — 풀이를 공용 모듈로
- lib/casual-tree-v2.js(공용 모듈 sync) · tools/casual-detail.cjs(네 공방 같은 글) — 사건 풀이 · 조건 · 후보(eventRowOf · eventOk · eventCands)가 공용 모듈로 갔다(사용자 「다른 공방에도 적용해줘」 — 이 공방 사건은 다음 커밋에서). 지금은 이 공방 표에 사건이 없어 보이는 것은 그대로다.

## 2026-11-29 · claude · 일상컷 사건 늘리기 — 필수 갈래 사건 · 틀 × 소품 · 4 ~ 6장
- tools/casual-detail.cjs — 포켓몬공방과 같은 글로 맞춤: 틀 사건(「<틀>.<소품>」)을 계획기 eventRowOf 로 푼다. 이 공방은 사건 표가 아직 없어 보이는 것은 그대로다.

## 2026-11-29 · claude · 도감 장면 풀이 — 사건 컷은 사건 이름
- tools/casual-detail.cjs — 포켓몬공방에서 고친 같은 글로 맞춤(사용자 「사건이 있는 컷에 바닥에 앉기 같은 자세 설명이 들어가 있어 … 헷갈릴거 같아」): 사건 컷이면 하는 일 = 사건 이름, 시선 · 몸 방향 · 순간은 안 싣는다. 이 공방 표엔 사건(events)이 아직 없어 보이는 것은 그대로다.

## 2026-11-29 · claude · 등록 워크플로가 고른 안(look.pick)을 적는다
- .github/workflows/register-images.yml — 사용자 「워크플로에서 자동으로 고치게해줘. gpt는 저번에 텍스트 잘못고쳐서 사고친 이력이 있거든」. 「고른 안」 단계가 그림 저장소 기록(generation.variant)에서 설계표 look.pick 을 맞추고 data/sam-design.json 도 되커밋한다. 설계표 검사가 깨지면 설계표만 되돌리고 그림 등록은 계속한다(원소 공방과 같은 꼴). GPT 세션은 설계표를 손대지 않는다
- tools/sam-design.py — picks --repos a,b,c(워크플로의 img-repo · img-repo-2 · img-repo-3 폴더)

## 2026-11-29 · claude · 우리 2안 · 세계컷 6장
- 사용자 결정(2026-11-29) 「A1 추천대로 · A2 삼국지랑 도시는 지금 설계처럼 손설계 식 자유, 원소랑 포켓몬은 팔렛트 안에서 · A3 추천대로 · A4 추천대로 · A5 1안도 남기는식으로 · B6 추천대로 1,2랑 우리설계 다 다르게 · B7 고정 해제 · B8 넣어줘 · B9 체형만 꼭 바꾸게 · C10 다 같은 꼴로 · C11 같은 꼴로 · 세계컷은 세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장으로 바꿔줘.」
- tools/sam-design.py — `alt`(그림 없는 장수 모두 · 이름을 주면 그린 장수도, `--redo`): 1안과 얼굴 칸 모두(인상 · 피부 · 얼굴형 · 눈매 · 눈 색 · 눈썹 · 코 · 입 · 눈 크기 · 눈꼬리 · 표식, 광대 · 눈 간격 · 눈매 디테일은 1안 값이 있으면 다르게 — 비우기도) · 헤어(1안 세 세계 머리 · 다른 머리 갈래 먼저) · 앞머리 · 머리색(낱말 전부) · 체형(돌림 무게) · 옷 실루엣(역할 묶음)이 세계마다 다른 둘째 설계를 덜 쓴 값 먼저 열쇠 해시로. 체형 · 웃는 입 · 눈 부딪침 · 세계끼리 같은 사람 · 넘긴 머리 앞머리 · 광대 규칙을 지킨다. `pick <장수> <세계> <1|2>` · `picks`(그림 저장소 기록 generation.variant 로 맞추기) · `check` 가 2안 · 고른 안을 본다
- data/sam-design.json — 그림이 하나도 없는 장수 132명에 look.alt(1안 look 은 그대로, look.pick 은 아직 없다)
- lib/prompt-sam.js — 2안을 섞는 곳 한 곳: lookOf · silKey(2안 옷 실루엣 look.alt.worlds.<세계>.sil) · variantOf · designWithPick(D, 장수, 세계, 1|2) · hasAlt. 고르지 않은 세계는 1안 지시문 글자 그대로(장수 370 × 세계 셋 × 살아 있는 화풍 일곱 7,770 지시문 · 기록 · 체형 · 머리 대조 — 같다). 기록에 2안이면 variant 2. GPT 설계 주문 · 검사: 실루엣 · 체형 · 머리색 · 얼굴 목록이 1안 · 2안 둘 다 뺀다, [HAIR COLOUR: …] 칸(도시 공방 글), 체형은 꼭 다르게, 피부색 · 눈 색은 우리 것도 된다, 얼굴 칸 열하나(+ 광대 · 눈 간격 · 눈매 디테일), 두 GPT 설계끼리 머리색 · 체형도 다르게, 다른 세계의 우리 1안 · 2안과 헤어 같음 · 얼굴 넷 이상 같음을 막는다, 머리 갈래는 1안 · 2안 갈래를 뺀다
- lib/prompt-spec.js — WORLD_FREE.fill 글(hair · hcol · sil · body · face · two · worlds · ours)과 검사 말(hcol · two_hcol · two_body · ours_hair · ours_face)
- tools/prompt-pack.cjs — 세계마다 <세계>-prompt.txt(1안) · <세계>-prompt2.txt · -prompt2-ui.json(2안), settings worlds.<세계>.variant(일상컷 · 체형 줄을 고른 안으로), INDEX.md 에 여섯 장 번호(1 · 2 = 1안, 3 · 4 = 2안, 5 = GPT 1, 6 = GPT 2) · variant 기록 · picks
- tools/api-draw.cjs — world 가 1안 둘(-ours1 · 2) + 2안 둘(-alt1 · 2)(`--variant 1|2`), 기록 generation.variant(ours1 · ours2 · gpt1 · gpt2), sheet 이름표 기본 1~6, casual 은 참고 그림의 안(옆 기록 · -altN · `--variant`)으로, stage 가 세계 그림의 안을 설계표 look.pick 에 적는다(API_DRAW_DESIGN 으로 사본)
- tools/casual-plan.cjs — 등록된 세계 기록의 variant 로 그 세계 일상컷 체형 줄 · 머리색 갈래 · 짧은 머리를 고른 안으로(refVariant · designFor)
- tools/free-brief.cjs · tools/world-fill-check.cjs — 부탁 글 · 머리말에 새 규칙
- lib/studio.js · dex.html · lib/words.js · lib/sam.css — 2안을 고른 세계면 생성기 설계 줄에 「2안」 과 2안 값 · 까닭, 도감 이름 칸에 「2안」 표
- tests/prompt-v2.cjs · tests/api-draw.cjs · tests/prompt-gpt.cjs — 2안(1안 그대로 · A1 칸 · 기록 variant · 주문 둘 다 빼기 · 검사 · 여섯 장 · 일상컷 체형 · stage 고른 안 · 묶음 prompt2 · variant)
- IMAGE_RULES.md · docs/IMAGE_AUTOMATION.md · .claude/skills/api25/SKILL.md · AGENTS.md — 세계 그림 여섯 장 · 번호 · 우리 2안 · 고른 안 적기
- prompt.html · promptapi.html · dex.html · api.html · battle.html · index.html · styles.html — ?v=alt2(words · prompt-spec · prompt-sam · studio · sam.css). 게임(draft.html)은 그대로

## 2026-11-29 · claude · 외형 문구 늘리기(core v9) — 새 값 · 광대 · 눈 간격 · 눈매 디테일
- lib/look-spec.js · lib/prompt-spec.js — 사용자 「e넣고 2번만 먼저하자」 → 시험 H → 「보조개는 없는게 낫겠어. 나머지는 넣어줘.」. 어휘 새 열쇠(눈 fox · doe · sleepy · double_lid, 눈썹 straight_short · thick_arched · faint, 코 snub · pointed_tip, 입 m_lip · downturned · cat_mouth, 얼굴형 baby_face, 표식 sun_kissed · mole_cheek)와 FACE_DESIGN 새 칸 cheeks · eye_spacing · eye_detail(param 셋). 글은 core v9 블록
- lib/prompt-sam.js — 얼굴 줄에 광대(얼굴형 뒤) · 눈 간격 · 눈매 디테일(눈 뒤). 칸 꼴(kv) 얼굴 목록도 같이. 비면 그대로라 그린 장수 지시문은 안 바뀐다
- tools/sam-design.py — 돌림 목록에 새 값, 눈 부딪침 표(doe · fox · double_lid), reface — 그림 없는 시안 132명만 비슷한 옛 값을 새 값으로 다듬고(장수 열쇠로 정한 몫) 광대는 세계마다 얼굴형에 맞춰 · 눈 간격 · 눈매 디테일은 인상에 맞춰 더했다(look.reface · why 에 적음)
- data/sam-design.json — reface 결과(시안 132명). 확정 16 · 그림 있는 시안 222명은 그대로
- tests/look-spec.cjs — 새 칸 셋 · 눈 크기 보통 빈 글(core v8)도 어휘로 본다
- prompt.html · promptapi.html — ?v=face9

## 2026-11-29 · claude · 얼굴 틀 줄 순화 · core v8
- data/style.json · lib/prompt-spec.js — 세계 그림 얼굴 틀 줄 「작고 부드러운 얼굴 · 짧은 중안부 · 1.3배」 → 「길거나 무겁지 않되 윤곽은 Face 줄대로」(사용자 2026-11-29 「얼굴이 다 비슷비슷한 느낌」 → 네 공방 시험 A~G(72장) → 「e로 할건데」 → 「e넣고 2번만 먼저하자」). 짧은 판은 「긴 얼굴 · 긴 턱 아님」 을 남겼다. 일상컷(첨부 그림 따름)은 그대로
- lib/prompt-spec.js · lib/look-spec.js — core v8 블록(얼굴 낱말)
- prompt.html · promptapi.html — ?v=face8

## 2026-11-29 · claude · 배 위에선 물속 자세 없음 · 일상컷 몸 줄
- data/casual-tree-v2.json — 사용자 「고쳐줘」(새 도시 설계 에이전트가 남긴 공용 틀 문제 셋): 장소 특징 aboard(배 · 탈것 위)를 카약 · 래프트 · 바나나보트 · 오리배 · 운하 곤돌라 · 뱃놀이에, 물에 몸 담그기 · 물에 뜨기 · 헤엄 · 물속에 떠 있기 · 의자 거꾸로 앉기 자세에 not_has ['aboard'](암스테르담 운하 배에서 「물에 몸 담그기」 가 뽑혔다). 물 특징(water)은 배 옆 물에 손 담그기 때문에 둔다
- lib/prompt-spec.js — 일상컷 몸 줄 「following her curvy figure — a slim waist and rounded hips」 → 「following her own figure exactly as in the attached image — her build and proportions unchanged」: 체형이 슬림 글래머 · 늘씬 · 탄탄인 사람에게도 「curvy」 가 붙었다. prompt-spec ?v= 올림
- lib/casual-tree-v2.js · tools/casual-tree-v2.py — placeOk · place_ok 에 not_has, 자세의 not_has 를 특징 열쇠로 확인. casual-tree-v2 ?v=aboard1

## 2026-11-29 · claude · 생성기 낱말 — 새 옷 특징 · 카메라 사유
- lib/words.js — 2026-11-27 에 더한 옷 특징(allure · undies · heels · legwear · 그 앞의 underlayer)과 카메라 프레이밍 사유(why.frame)의 한글 낱말이 빠져 있었다(studio.feature.* · studio.why.frame — 새 도시 설계 에이전트가 screen 검사 「생성기 콘솔」 실패로 찾았다). words.js ?v= 올림
## 2026-11-29 · gpt · 전종 선택 1·2·1과 일상·전용컷 27장
- 그림 저장소 sam-atelier-img-3 — 삼국시대 1번·판타지 2번·메카 1번, 일상 21장과 악단 지휘자 전용컷 3장, 생성·검수 기록과 계획.
- data/img.json · data/casual-index.json — 공식 등록·색인 워크플로로 세계컷 3장과 일상·전용 24줄을 반영한다.
- 구도·의상색·소품의 일부 차이는 검수 기록에 남겼고 노출 사유 재생성 없이 원본을 보존했다.

## 2026-11-28 · gpt · 하후현 선택 2·2·2와 일상·전용컷 27장
- data/img.json — 삼국시대·판타지·메카 세계컷 각 2번, 일상 21장과 메이크업 아티스트 전용컷 3장을 공식 등록 도구로 추가했다.
- data/casual-index.json — 공식 빌더로 하후현 24줄을 만들고 기존 다른 장수의 줄은 그대로 보존했다.
- 그림 저장소 sam-atelier-img-3 — WebP 27장과 계획·생성·검수 기록. 세계컷의 머리·소품 형태 차이와 메카 전용컷의 동작 차이를 기록하고 재생성 없이 보존했다.

## 2026-11-28 · gpt · 엄백호 선택 세계컷 및 일상·전용컷 27장
- data/img.json — 사용자 선택 삼국시대 1 · 판타지 3 · 메카 3의 세계컷과 일상 21장 · 연극 배우 전용컷 3장을 공식 등록 도구로 추가했다.
- data/casual-index.json — 공식 색인 빌더로 엄백호 24줄을 생성하고 기존 다른 장수의 줄은 보존했다.
- 그림 저장소 sam-atelier-img-3 — WebP 27장, 계획과 생성·검수 기록. 일부 의상·구도 차이와 메카 무기 형태 차이를 기록하고 생성 결과는 재생성 없이 보존했다.

## 2026-11-28 · gpt · 제갈상 27장 등록 및 일상컷 색인 보완
- data/casual-index.json — 선택 세계컷 삼국시대 3 · 판타지 2 · 메카 3에 따른 일상 21장과 전용 3장. 보완된 생성 기록을 공식 색인 빌더로 읽어 제갈상 24줄만 반영하고 다른 장수의 줄은 그대로 보존했다.
- 그림 저장소 sam-atelier-img-3 — 세계컷 3장 · 일상 및 전용 컷 24장과 생성·검수 기록. 원본과 썸네일 공개 주소 54개 정상 응답, 재생성 없음.

## 2026-11-27 · claude · 크게 올려다보는 전신 구도 · 뒷태는 살짝 튼 쪽으로
- data/casual-tree-v2.json — 사용자 「전신샷인데 카메라가 아래에서 위로 찍는 구도가 없었나?」 → 「응 넣어줘. 그리고 뒷태구도도 완전 뒤로 나오는 비율을 줄이고, 살짝 틀은 뒷태가 더 많이 나오게 해줘.」 카메라 worm(무릎 아래에서 크게 올려다봄 — 다리가 렌즈 쪽으로 길게, 뒤로 하늘 · 천장. 서기 · 걷기, 3/4 · 전신 · 풍경 속)과 추천 일곱(서 있는 전신 · 풍경 속 · 걸어오기 · 돌아보는 뒷태 · 벽에 기대 · 머리 넘기며 · 허리 젖혀). 완전 뒷모습 추천 셋(무릎 꿇고 돌아보기 · 옆으로 누워 돌아보기 · 걸터앉아 풍경 보기)은 뒤 3/4 로, 풍경 보는 뒷모습 셋(난간 · 서서 · 바닥)엔 살짝 튼 뒷태 짝.
- tools/casual-plan.cjs — 완전 뒷모습(body back) 추천 무게 0.3(BACK_WEIGHT)
- lib/casual-tree-v2.js — 공용 모듈 나눔(카메라 frames). prompt.html casual-tree-v2 ?v=worm1
- tools/casual-tree-v2.py — 추천의 카메라 frames 확인

## 2026-11-27 · claude · 일상컷 핀업 자세 · 옷 입고 벗기 · 악기
- data/casual-tree-v2.json — 사용자 「뭔가 도발적이고 뇌쇄적인 포즈나 의상등이 없을까」 → 「1~4다 넣어주고, 순간중에 스타킹, 신발 등을 신고 벋는 다거나, 속옷이 있는채로 윗옷을 입거나 벋는 다거나 그런것도 있을테고. 별개로 소품이나 동작중에 악기가 없는거 같아.」 자세 넷(허리 젖혀 서기 · 문틀에 기대 서기 · 의자에 거꾸로 앉기 · 무릎 꿇고 허리 젖히기 — 도발적인 옷 allure 에서만), 손 열넷(두 손으로 머리 쓸어 올리기 · 손끝으로 입술 쓸기 · 손끝 깨물기 · 어깨끈 걸어 내리기 · 허벅지 쓸기 · 머리 위 벽에 팔 · 기지개 · 등받이에 두 팔 · 옷깃 풀기 · 스타킹 끌어올리기 · 하이힐 신기 · 벗기 · 속옷 위로 윗옷 입기 · 벗기), 다리 넷(한쪽 무릎 안으로 · 다리 꼬고 하이힐 대롱 · 의자 양옆 · 무릎 벌려 꿇기), 순간 넷(막 바른 립스틱 · 쇄골 물방울 · 벗어 던진 하이힐 · 발치의 가운), 소품 일곱(립스틱 · 손에 든 하이힐 · 바이올린 · 플루트 · 색소폰 · 탬버린 · 우쿨렐레 — 원래 있던 건 그대로)과 동작, 옷 꾸밈 넷(한쪽 어깨로 흘러내림 · 남자친구 셔츠 · 시스루 가운 · 스타킹과 가터), 추천 열넷(핀업 아홉 · 옷 입고 벗기 넷 · 하이힐 대롱), 표정 셋(입술 깨물기 · 나른한 눈 · 비웃는 미소). 옷 특징 allure · undies · heels · legwear(heels · legwear 는 글에 그 말이 든 옷에 add)
- tests/casual-plan.cjs — 은은한 표정 목록에 셋, 셋은 allure 옷에서만인지 본다. prompt.html · promptapi.html prompt-spec ?v=71
- lib/prompt-spec.js — 표정 목록 · 글에 셋(손으로 고르는 칸 · 세계 그림)
- tools/casual-plan.cjs — 표정 셋은 도발적인 옷(allure)일 때만(EXPR_ALLURE), 직업 컷(90번)엔 안 쓴다
- lib/casual-tree-v2.js — 공용 모듈 나눔(다리 · 순간의 옷 특징). prompt.html casual-tree-v2 ?v=allure1
- tools/casual-tree-v2.py — 새 특징 넷, 다리 · 순간의 outfit 확인
- tests/casual-tree-v2.cjs — 추천의 옷 특징에 다리 특징도

## 2026-11-27 · claude · 일상컷 모자 · 안경 — 종류를 늘리고 걸치거나 드는 장면도
- data/casual-tree-v2.json — 사용자 「응 모자종류,안경등의 종류를 더 늘리고 쓰는것만 아니라 걸치거나 드는 장면 등도 넣으면 좋을거 같아.」 장신구(컷마다 하나)에 모자 열(야구 모자 · 거꾸로 쓴 캡 · 버킷햇 · 비니 · 리본 밀짚모자 · 페도라 · 클로슈 · 뉴스보이 캡 · 선캡 · 등에 늘어뜨린 밀짚모자)과 안경 · 선글라스 아홉(큰 선글라스 · 캣아이 · 스포츠 · 동그란 금속테 · 검은 뿔테 · 투명테 · 머리에 올린 선글라스 · 옷깃에 건 선글라스 · 안경줄 안경). 선글라스 · 밀짚모자는 하늘 아래 · 밤 아님, 현대 물건은 현대 시대만, 머리 · 눈 자리는 하나씩. 드는 소품 넷(챙 넓은 밀짚모자 · 야구 모자 · 선글라스 · 안경)과 동작 열여덟(옆에 들기 · 가슴에 안기 · 부채질 · 바람에 누르기 · 챙 올려 보기 · 챙 눌러 쓰기 · 두 손으로 쓰기 · 콧등에서 내려 보기 · 머리 위로 올리기 · 다리를 입가에 · 손끝에 걸기 · 밀어 올리기 · 벗어 접어 들기 · 안경알 닦기 …). 소품은 물가 · 자연 · 거리 · 일터 · 방 쪽만(#특징), 새 소품은 쓴 횟수 가운데 값에서 시작(start_median)
- lib/casual-tree-v2.js — 공용 모듈 나눔(장소 #특징, 장신구 · 소품의 자리 · 장소 · 시간대 조건). prompt.html · promptapi.html ?v=hat1
- tools/casual-tree-v2.py — 장소 목록의 #특징 · !#특징 · !@묶음을 펼치고 장소 특징 · 묶음 열쇠로 확인

## 2026-11-27 · claude · 세계컷 GPT 설계 — 세 세계 여섯 장 겹치지 않게
- 사용자 「삼국지 공방, 원소공방에서 gpt 설계가 3가지 세계에서 겹치지 않게 해줘」 → 얼굴은 「얼굴 조합만 다르게」. 전엔 한 세계 안의 설계 1 · 2 끼리만 견줬다.
- lib/prompt-sam.js — hairFamilyPlan: 머리 갈래를 세 세계 여섯 장에 한꺼번에 나눈다(앞 세계가 쓴 갈래는 뒤 세계에 안 줌 — 장수 370 모두 여섯이 다르다). buildWorldFree 에 세 세계 줄(fill.worlds), opts.prior(다른 세계 GPT 설계 글)가 있으면 그 헤어스타일 · 실루엣 · 얼굴 칸 줄(fill.prior). worldFillErrors opts.prior — 헤어스타일 · 실루엣 같으면, 얼굴 여덟 칸 중 넷 이상 같으면 오류(셋까지는 통과).
- lib/prompt-spec.js WORLD_FREE.fill.worlds · prior · msg.world_hair · world_sil · world_face. ?v= prompt-spec 70 · prompt-sam 65
- tools/gpt-prior.cjs(새) — 한 폴더에서 다른 세계 GPT 설계 글(<세계>-gpt1.txt · <세계>.<화풍>-gpt1.txt)을 읽는다. tools/api-draw.cjs brief --dir · free(글 파일 폴더) · tools/world-fill-check.cjs --prior-dir(기본 글 파일 폴더) 가 쓴다. tools/free-brief.cjs REQUEST 규칙에 한 줄.
- tests/prompt-v2.cjs — 머리 갈래 세계끼리 안 겹침(장수 전부) · 다른 세계와 같은 헤어스타일 · 얼굴 넷 이상은 걸리고 셋은 통과 · 주문의 세 세계 줄 · 다른 세계 줄. IMAGE_RULES · api25 스킬 · IMAGE_AUTOMATION 안내.

## 2026-11-27 · claude · 유리 너머 추천 — 물속 관찰창 · 우주에서 창 너머로
- data/casual-tree-v2.json — 사용자 「응 만들어줘. 우주공간이나 다른 장면에서도 될 거 같은데. 우주 엘리베이터나 우주공간 밖에서 안에 떠 있는 사람을 본다거나 그런거」(앞서 GPT 자유 설계 — 베이징 이화원 사이버펑크 일상10, 수중 관찰창 너머): 자세 underwater_float(완전히 물속에 떠 있기 — 수영복, 받침 underwater 「물이 온몸을 감싸 수면 아래 떠 있다」), 장소 water_dive_pool(관찰창이 있는 깊은 다이빙 풀), 우주 엘리베이터 꼭대기 객차(orbit_elevator_top — 궤도 끝 무중력, 파노라마 창), 궤도 휴게실 · 관측창에 glass_wall. 구도 glass_water(물 밖에서 관찰창 너머로) · glass_space(우주 밖 어둠에서 두꺼운 창 너머로, 그녀는 불 켜진 객실 안에 떠 있음). 추천 여섯 — 물속에 떠서 · 유리에 손 뻗기 · 옆으로 떠가며(관찰창 너머), 떠 있는 그녀를 우주에서 · 창 너머 우주로 손 흔들기 · 행성을 내려다보는 그녀를 우주에서 — 추천이 구도를 못박는다(presets[].view)
- lib/casual-tree-v2.js — 공용(style-atelier/shared): presets[].view
- prompt.html — casual-tree-v2.js ?v=glass1

## 2026-11-27 · claude · 유리 너머 구도 — 밖에서 안을 들여다봄
- data/casual-tree-v2.json — 사용자 「이런거 느낌 괜찮다. 유리나 건물 밖에서 안쪽의 사람을 보는거」(도시 베이징 이화원 사이버펑크 일상10 — 수중 관찰창 너머의 GPT 자유 설계): 구도 view glass 를 「카메라가 밖에서 큰 유리 너머로 — 유리 틀 가장자리 · 옅은 반사, 그녀는 불 켜진 안쪽」 으로 다시 쓰고, 가슴 위 · 허리 위 · 3/4 에 더해 전신 · 환경 컷에도. 창(window)에 더해 새 장소 특징 glass_wall(유리벽 · 관찰창 — 수족관 · 녹음실 · 버스 · 트램 정류장 · 쇼핑몰 · 실내 수영장 · 돔 · 잠수종)에서도. 창 특징을 바로 달면 창밖 시선 · 창빛 조명까지 붙어 따로 둔다

## 2026-11-26 · claude · 일상컷 검토 — 장소 둘 · 안 쓰이던 구도 · 몸이 어긋나는 글
- 사용자 「두 가지 장소가 등장하는 경우와, 선반 위 카메라 처럼 실제로는 쓸 수 있는데, 조건을 세게 잡아서 안쓰이는 구도 및 자세가 있는지 검토해서 수정해줘. 그리고 한 장면에서 신체구조적으로 안되는 자세, 중복된 손동작으로 인한 추가팔 생성, 다리 움직임, 신체구조의 비틀림 등이 발생하는 자세 등도 찾아서 수정해줘.」 네 공방 같이. 추천 · 자세 · 손 · 다리 · 소품 동작 · 순간 · 상황 글을 다 읽고, 추천마다 쓸 수 있는 장소 · 한 번도 안 맞는 소품 동작 · 자세 × 카메라 · 몸 방향 빈칸을 셌다.
- data/casual-tree-v2.json (장소 둘) — 세계 추천 이름에 든 장소 · 소품을 못박거나(places · uses) 이름에서 뺐다: 「섬 가장자리에서 구름바다」 · 「열기구 …」 · 「잠수종 …」 · 「튜브 우편 받기」 · 「옥상 난간 …」 · 「캡슐 …」 · 「메카 손바닥 …」 · 「작전 테이블 …」 · 「연꽃 호수 수면 딛기」 는 그 장소에서만, 「퉁소 불기」 · 「고쟁 타기」 · 「마법서 읽기」 · 「헬멧 끼고 서기」 · 「캔 음료」 … 는 그 소품 동작만(전엔 두 손 소품이면 아무거나 — 퉁소 추천에 찻잔). 순간도 그 장면이 있는 곳에만(발끝 파문은 호수 · 폭포, 떠다니는 책은 서고, 톱니 그림자는 시계탑 · 작업실, 콜로니 하늘빛은 콜로니 …). 손 holo_map 은 작전 테이블(holo_table)에서만, 자세 water_step 은 물 위(water_surface)에서만, 튜브 통 받기 · 드론 택배 · 빛나는 우산은 맞는 곳에만. 옛 추천 이름의 「선베드」 · 「벤치」 · 「카운터」 를 뺐다
- data/casual-tree-v2.json (안 쓰이던 것) — 추천 스물여덟(pkm 스물셋 — 등 돌린 몸 없음): 서서 소품 든 전신 · 높이 든 3/4 · 걸터앉아 소품(한 손 · 두 손) · 무릎 꿇고 · 한쪽 무릎 · 바닥에 앉아 · 앉아서 두 손 일 · 물에 담그고 소품(한 손 · 두 손) · 떠서 소품 — 이 꼴의 추천이 없어 소품 동작 열둘 ~ 열일곱이 한 번도 안 맞았다(→ 하나 ~ 둘). 빈 카메라 · 몸 방향: 난간 · 서서 · 바닥에 앉아 풍경 보는 뒷모습, 벽 · 의자 · 걸터앉기 아래에서, 난간 · 숙이기 · 걷기 · 서기 위에서, 바닥 · 기대 눕기 · 옆으로 눕기 바로 위에서, 걸터앉아 풍경 속 옆모습, 계단 오르다 돌아보기, 창가에 서서 창밖, 쪼그려 앉아 눈높이. 망원경 동작 gaze · 장소 특징 빠진 곳(잔도 난간 · 탈의실 · 대기실 사물함 · 연무장 벤치 · 풍력 언덕 풀밭 · 달밤 지붕 앉기)
- data/casual-tree-v2.json (몸) — 자세 글이 손 · 다리 · 몸 방향 칸과 겹쳐 말하던 것: 옆으로 걸터앉기 「torso turned toward the camera」(뒤 3/4 · 옆 몸과 부딪쳐 비틀림), 앉아 기울이기 「forearms near its edge」(팔 겹침), 쪼그려 앉기 「on her heels」 ↔ 다리 「on the balls of her feet」, 경공 도약 「arms open」 ↔ 손 · 다리 float_tucked ↔ 자세 글. 한 손 동작인데 두 팔을 쓰던 sketch_measure 는 두 손 동작으로(잡는 자리 적음). 무협 우산 돌아보기는 뒤 3/4(가슴 높이 소품 금지) → 옆 몸
- lib/prompt-sam.js — 바로 위 카메라(camera no_body)엔 몸 방향 글을 뺀다(엎드린 몸에 「body facing the camera」)
- lib/casual-tree-v2.js · tools/casual-tree-v2.py — 공용 모듈 받기(places · uses · 돌아보기 글), 검사기도 같은 규칙
- prompt.html 들 — casual-tree-v2.js ?v=audit1 · 조립기 ?v 올림

## 2026-11-26 · claude · 세계 장면 추천은 그 세계 장소에서만
- data/casual-tree-v2.json — 사용자 「피티룸에 정령의 숲 발담구기가 왜 나와?」(원소 — 옷가게 피팅룸에 추천 mg_spring 「정령의 샘에 발 담그기」: 추천은 자세 조합뿐이라 걸터앉을 데만 있으면 어디서나 골라졌다): 세계 장면 추천(mg_ · sp_ · cp_ · wx_ · mc_ · zg_)에 needs — 마법 magic · 무협 wuxia · 메카 mech · 무중력 zero_g, 정령의 샘은 magic + water. 망원경 들여다보기(spyglass_look)에 gaze into_prop(빠져 있어 sp_spyglass 가 증기 장소에서 한 번도 안 맞았다), mc_catwalk 시선 위 → 먼 곳(위는 하늘이 있어야 — 실내 격납고)
- lib/casual-tree-v2.js — 공용(style-atelier/shared): 추천 needs
- tools/casual-tree-v2.py — places-all 이 추천 needs 를 보고, 검사가 needs 열쇠를 장소 특징 표에서 찾는다
- prompt.html 들 — casual-tree-v2.js ?v=need1

## 2026-11-26 · claude · data/img.json 잘림 확인
- data/img.json — 사용자 「삼국지공방.그림이 다 없는걸로 나와」: 30879d5(「그림 등록: 장패 세계컷 3장 · 일상컷 24장」)가 옮기다 잘린 파일을 올려 중간 13만 자쯤이 「… bytes omitted …」 글자로 바뀌어 JSON 이 깨졌었다(도감이 표를 못 읽어 그림이 다 없음). 앞 판 + tools/register-images.py 로 다시 지은 결과가 같은 때 올라온 d4234e2(무결성 복구) · 8be4eb5(등지 등록)와 글자 하나 다르지 않아 그쪽 판을 그대로 둔다 — 장수 211, 장패 · 등지 27장씩

## 2026-11-26 · claude · 등 돌려 걸터앉기 — 다리는 난간 너머
- data/casual-tree-v2.json — 사용자 「이렇게 뒷모습 걸터앉는 씬에서 다리 연결이 부자연스러운데 어떻게 해?」(원소 다이아몬드 판타지 일상2 — 추천 edge_rear: 등을 보이고 걸터앉아 다리를 늘어뜨리고 전신 「발까지 프레임 안」 이라, 난간 너머로 가야 할 다리를 화면 쪽으로 끌어내려 허리에서 꺾였다): 다리 dangle_far(등 돌려 걸터앉으면 다리는 가장자리 너머로 내려 가려진다 — 엉덩이 · 허벅지 위만 걸침, 발 안 보임, 정면 · 3/4 · 옆 몸엔 못 씀), 다리 dangle 은 등(back)과 못 묶는다(not_bodies). 등 · 뒤 3/4 로 걸터앉아 늘어뜨리던 추천(edge_rear · mg_isle · mc_palm_back)은 dangle_far · 3/4 구도(무릎 위까지)로
- lib/casual-tree-v2.js — 공용(style-atelier/shared): 다리 칸 not_bodies
- tools/casual-tree-v2.py — 다리 not_bodies 를 보고 추천을 잡는다
- prompt.html 들 — casual-tree-v2.js ?v=far1

## 2026-11-26 · claude · 선반 컷 — 위에서 내려다보기(높은 칸 · 아래 칸)
- data/casual-tree-v2.json — 사용자 「선반 위에 물건을 꺼낼때 카메라가 위에서 내려다보고 있는 컷은 없지?」 → 「응 둘 다 넣어줘」(선반 추천 셋은 아래에서 · 눈높이뿐이었다): 추천 셋 — shelf_high_look(높은 선반에 손 뻗다 어깨 너머로 올려다보기, 위에서 · 3/4) · shelf_low_squat(쪼그려 아래 칸에서 꺼내며 올려다보기, 위에서 · 전신) · shelf_low_kneel(한쪽 무릎 꿇고 아래 칸 꺼내기, 위에서 · 3/4). 손 low_shelf(아래 칸에서 물건 꺼내기 — 높은 선반이 있는 곳 shelf_high 에서만, 쪼그려 · 무릎 꿇기 자세)
- tools/casual-plan.cjs — 상황 노출 한 장: 일반 컷이 필수 갈래(노출 계열 · 세계 장면 장소) · 그 장수의 물건으로 다 덮여도 처음 SITU_TRY(60) 번은 다른 묶음으로 — 표본이 바뀌어 tests/casual-plan 의 상황 컷이 18 중 14(기준 0.8)로 떨어졌다 → 18 중 18

## 2026-11-26 · gpt · 장익 세계컷·일상컷 27장
- data/img.json — 사용자 선택 삼국시대 4 · 판타지 3 · 메카 2의 세계컷 3장과 일상·산악 가이드 전용컷 24장을 등록기로 추가. 다른 장수의 그림·등록 날짜·저장소 번호는 보존.
- data/casual-index.json — 장익의 계획·생성 기록으로 일상·전용컷 24줄을 생성해 기존 색인에 합침. 원본·참고 이미지 해시와 지시문, 검수 차이는 records/장익에 보존. 생성된 이미지는 노출을 이유로 재생성하지 않음.

## 2026-11-26 · gpt · 주치 세계컷·일상컷 27장
- data/img.json — 사용자 선택 삼국시대 1 · 판타지 2 · 메카 2에 따라 세계컷 3장, 일상 21장, 장독 장인 전용컷 3장을 열린 그림 저장소(2번)에 추가 등록. 다른 장수와 기존 등록 날짜·주소는 보존.
- data/casual-index.json — 계획·생성 기록에서 주치 일상·전용컷 24줄을 만들어 기존 색인에 합침. 원본·참고 그림 해시, 생성 지시문과 검수 차이는 그림 저장소 records/주치에 기록. 생성된 결과는 재생성하지 않음.

## 2026-11-26 · claude · 크게 보기 설명 글 — 높이 한도 · 더 보기 겹침 판 · 펼침 기억 끄기
- lib/casual-note.js — 사용자 「이미지 상세보기에서 gpt 설계문이나 길이가 긴 텍스트가 나오면 이미지가 작아지거나 아래로 밀려서 버튼 클릭을 못하는데, 어떻게 하는게 좋을까?」 → 「응 1~3 진행해줘」(네 공방 같은 파일): (1) 두 줄 칸(cnote-body)은 높이 4.8em 한도, 넘치면 그 칸 안에서만 굴림 (2) 「더 보기」 는 body 에 붙는 겹침 판(cnote-sheet — 아래에서 올라오는 판, 옷 글 통째 · 장면 · 더 보기 칸) — 그림 · 단추를 밀지 않는다. 바깥 · 접기 · Esc 로 닫고, Esc 는 판만(모듈을 불러올 때 건 창 키가 크게 보기의 Esc 보다 먼저), Tab 은 판 안, ← → 는 그림을 넘기지 않는다 (3) 펼침을 기억하지 않는다(sessionStorage cnote-open 안 씀) — 다른 그림이면 접힌 채
- dex.html — casual-note.js ?v=3
- tests/screen.cjs — 판(겹침 · 그림 그대로 · Esc 는 판만 · 바깥 누르면 닫힘) · 두 줄 칸 높이 · 닫기 단추 화면 안 · 펼침 기억 없음

## 2026-11-26 · claude · 세계 장면 — 메카 장소 넓히기(중력 있는 곳)
- data/casual-tree-v2.json · data/casual-tree.json — 사용자 「메카는 장소가 더 없나?」 → 「응 다 해줘」: 메카 세계에만(worlds_only mecha, 묶음 mech) 장소 일곱 — 거대 메카의 손바닥 위 · 격납고 캣워크(메카 머리 옆) · 출격 발진 갑판 · 콜로니 회전 거주구 공원 · 함교 홀로그램 작전 테이블 · 파일럿 대기실 · 우주항 창가 라운지. 조종석 · 격납고 정비대도 세계 장면(wfeat · mech). 손 — 홀로그램 지도 짚기(메카 장소에서만). 소품 — 파일럿 헬멧(옆구리에 끼기 · 들고 가기), 컵 · 공구 · 책 · 폰을 새 장소로. 순간 다섯 — 메카의 눈빛 · 용접 불꽃 · 셔틀 발사 궤적 · 콜로니 하늘빛 · 홀로그램 빛. 추천 열(mc_*), 어색한 조합(목욕 · 수영복 · 웨딩). required.world.scene_places 스물다섯(무중력 정거장만이라 자세가 자주 안 맞았다 — 조조 메카 필수 세계 안 컷 열둘 중 셋 → 열셋 중 여덟, 관우 열둘 중 열하나)

## 2026-11-26 · claude · 세계 줄에 무협 결 · 필수 세계 안 컷에 세계 장면
- lib/prompt-spec.js · lib/prompt-sam.js — 사용자 「응 세계 줄에 무협 분위기도 넣어줘. 그리고 삼국지공방은 필수컷으로 그 세계의 장소 컷이 있는데, 지금 추가한 세계별 장면들을 거기에 포함시키면 될 것 같아.」: 장소 특징에 결 열쇠(wuxia)가 있으면 WORLD 줄 끝에 강호 한 줄(T.CASUAL.worldFlavor · worldFlavor) — 무협 장소 컷만, 네 판(자연 · 짧은 · 칸 꼴 · 긴) 모두
- data/casual-tree.json — required.world.scene_places: 세계 장면 장소 열여섯(궤도 정거장 셋 · 마법 다섯 · 무협 여덟)은 옷과 상관없이 세계 안 갈래
- tools/casual-plan.cjs — 세계 안 칸: 그 세계에 있는 자리만 고르고(worlds_only), 세계 장면 장소가 칸의 반쯤(REQ_SCENE_SHARE 0.5). 세계 안 칸이 있는 묶음은 따로 붙던 세계 특징 칸을 안 쓴다. check 가 카드의 세계를 다시 맞춘다(plan 을 거치지 않으면 앞 세계가 남았다). 놀이터엔 자유 설계 컷을 안 둔다(노출이 굵게라 덮인 옷과 부딪친다 — 표본이 바뀌어 드러났다). 조조 열두 묶음: 삼국 13 중 8 · 판타지 13 중 7 · 메카 12 중 3 이 세계 장면
- tools/casual-check.py — 세계 장면 장소면 세계 안 갈래
- tests/casual-tree-v2.cjs — 모든 옷이 필수인 곳은 얼굴 클로즈업 추천이 안 된다
- lib/casual-tree.js — 공용(style-atelier/shared) isRequired 가 scene_places 를 본다
- prompt.html · promptapi.html — prompt-spec ?v=69 · prompt-sam ?v=63 · casual-tree ?v=req1

## 2026-11-26 · claude · 세계 장면 — 삼국(무협) 경공 · 내공 · 강호
- data/casual-tree-v2.json · data/casual-tree.json — 사용자 「판타지,스팀펑크,메카, 사이버펑크는 해당 세계의 특별한 행동을 넣었는데, 무협쪽은 빠트려서 이것도 추가 해줘. 실제 무협지 느낌 나게 하려면 어떻게 해야 되려나」: 삼국 세계에만(worlds_only samguk, 묶음 murim) 장소 여덟 — 대나무 숲 꼭대기 · 절벽 위 정자 · 폭포 아래 수련 바위 · 강호 객잔 2층 · 연꽃 호수 물 위 · 빗속 돌다리 · 달밤 기와지붕 · 산문 앞 돌계단(장소 특징 wfeat · wuxia, 경공 자리는 qinggong). 자세 셋 — 경공으로 끝에 한 발로 서기 · 경공으로 날아오르기 · 물 위 딛기(받침 qinggong). 손 셋 — 포권 · 검지 · 떨어지는 잎 잡기(무협 장소에서만). 소품 — 퉁소 · 비급 · 막사발 술잔, 있던 호리병 · 기름종이 우산 · 고쟁 · 찻주전자 · 종이 등 · 향을 새 장소로. 순간 여섯 — 내공의 기운 · 소용돌이 댓잎 · 발끝 파문 · 갈라지는 빗줄기 · 흰 학 · 바람에 휘날리는 옷자락. 추천 열셋(wx_*), 어색한 조합(목욕 · 수영복 · 웨딩). 객잔은 무기 없음 줄과 부딪히지 않게 칼 대신 삿갓을 둔다. 계획기 세계 특징 칸이 그대로 받아 조조 삼국 여섯 묶음 모두에 한 장 이상
- tests/casual-plan.cjs — 무기 장신구 줄 검사에서 손질 컷(OFF-DUTY GEAR CARE, 무기 없음의 예외)은 건너뛴다 — 표본이 바뀌어 유비 seed 7 에 들었다

## 2026-11-26 · gpt · 하후상 세계컷·일상컷 27장
- data/img.json — 선택한 삼국시대 4번 · 판타지 4번 · 메카 1번과 세계별 일상컷 7장 · 등산로 정비원 전용 컷을 sam-atelier-img-3에서 등록. 기존 장수와 그림은 보존했다.
- 검증 — 세계별 일상컷 묶음 검사 통과, WebP 27장 크기·파일명·참고 원본 해시 확인. 생성된 이미지는 재생성하지 않았다.

## 2026-11-26 · claude · 새 판 살피기 — 주소에 시각 붙이지 않기
- lib/fresh.js — 사용자 「공방에서 뒤로가기로 허브 이동한때마다 떠」(GitHub Pages 「Rate limit exceeded」): 새 판을 묻는 HEAD 주소에서 `?_=시각` 을 뺐다. 시각을 붙이면 CDN 캐시를 건너뛰어 화면을 열 때마다 원본까지 갔다. 브라우저 캐시는 그대로 no-store 로 건너뛴다(Pages 가 십 분 캐시하므로 새 판은 늦어도 십 분 안에 보인다)
- *.html — lib/fresh.js ?v=cdn1

## 2026-11-26 · claude · 세계 장면 — 판타지 마법 · 정령
- data/casual-tree-v2.json · data/casual-tree.json — 사용자 「판타지랑 스팀펑크,사이버펑크도 이런식으로 추가안 만들어줘. 판타지는 마법이나 정령같은 요소 넣으면 될거같은데」 → 「응 추가안 진행해줘」: 판타지(마법 · 정령) — 장소 떠 있는 섬 가장자리 · 마법 서고 · 정령의 샘 · 달빛 숲 빈터 · 물약 공방, 자세 마법으로 떠오르기 · 떠올라 명상(받침 levitate), 손 빛 구슬 · 빛 글자(마법 장소에서만), 소품 마법서 · 물약 병 · 작은 지팡이 · 별 등불, 순간 혼자 따르는 찻주전자 · 떠다니는 책 · 작은 정령들 · 마법진 · 떠오르는 꽃잎, 추천 11 — 세계의 …(시대 세계). 장소는 그 세계에만(worlds_only), 세계 특징 장소 특징 wfeat(궤도 정거장 포함), 어색한 조합(목욕 · 수영복 등)
- tools/casual-plan.cjs — 세계 특징 칸을 정거장만이 아니라 세계 특징 장소(wfeat) 전체로(조조 판타지 여섯 묶음에 다섯 묶음 · 다섯 컷, 삼국 0)

## 2026-11-26 · claude · 배경 인물은 같은 장면 안에 · 동물 금지 풀기
- lib/prompt-spec.js — 사용자 「동물,다른 생물 없음은 규칙 이제 없애도 될 거 같은데. 배경속 인물들도 보면 메인 인물이랑 컷에서 잘 안어울리게 배치되서 그림이 어색해.」: 배경 인물 줄을 「작고 흐린 엑스트라」 에서 「같은 바닥 · 빛 · 화풍, 거리만큼의 크기, 제 할 일, 카메라를 보거나 그녀 옆에 서지 않음, 조용한 곳엔 아무도 없음」 으로(일상컷 혼자 · 동물 동반 줄 둘). 동물 없는 장소의 「No animals or other creatures」 를 「그 장소의 동물 · 생물은 그녀와 떨어져 제 크기로, 몸에 붙지 않게」 로
- prompt.html 들 — prompt-spec.js ?v=68

## 2026-11-26 · claude · 무중력 추천 16 · 자세 셋 더
- data/casual-tree-v2.json — 사용자 「포켓몬에도 넣고, 추천조합 늘려줘.」: 무중력 자세 셋 더(거꾸로 떠 있기 float_flip · 공중제비로 몸 말기 float_curl · 허공에 책상다리 float_cross), 추천 열둘 더(떠서 책 읽기 · 관측창에 손 대고 가까이 · 손 흔들기 · 브이 · 떠오른 머리 넘기기 · 손잡이 잡고 · 어깨 너머 돌아보기 · 거꾸로 · 공중제비 · 책상다리로 파우치 음료 · 침낭 3/4 · 위에서 내려다본 무중력) — 무중력 추천 16. 책 · 수첩이 정거장에, 손잡이(rail)가 휴게실에, 위에서 내려다보는 카메라(top)가 무중력 묶음(float)에도

## 2026-11-26 · claude · 무중력 — 메카 · 사이버펑크 궤도 정거장
- data/casual-tree-v2.json — 사용자 「우주공간이나, 무중력 상태에서 할 수 있는 일(공중에 떠서 음료마시기) 같은 각 세계만의 독특한 특징을 보여줄 수 있는 씬」 → 「무중력은 메카 세계, 사이버펑크도 될 거 같은데, 사이버펑크에 우주궤도 엘리베이터가 있어서」 → 「응 24개도 같이 열고 무중력 진행해줘」: 무중력 — 자세 float_zg(무중력으로 떠 있기 — 묶음 float) · zg_sleep(벽에 묶은 침낭에서 떠서 자기), 받침 zero_g, 다리 float_tucked · float_drift, 장소 특징 zero_g · berth, 소품 빨대 음료 파우치(파우치 빨대 물기 · 들기), 순간 셋(공중에 뜬 물방울 · 떠오른 머리카락 · 떠다니는 소품), 추천 넷(떠서 파우치 음료 · 관측창 밖 행성 · 둥실 떠다니기 · 침낭에서 잠들기), 어색한 조합(목욕 · 수영복 · 웨딩 차림으로 정거장). 정거장엔 시간대 · 날씨가 없다(timed). 장소 세계의 궤도 정거장 휴게실 · 관측창 · 수면 칸(nation_orbit_* — 시대 세계, worlds_only mecha)
- data/casual-tree.json — 장소 묶음 orbit(궤도 정거장)
- tools/casual-plan.cjs — 세계 특징 칸: 메카 묶음에서 정해 둔 칸이 아닌 첫 「세계 안」 칸이 처음 40번은 정거장에서만 고른다(무게만으로는 250컷에 1컷), 정거장 무게 3. 조조 · 관우 메카 여섯 묶음 시험에 무중력 2 · 5컷, 삼국 · 판타지 0

## 2026-11-26 · gpt · 나헌 세계컷·일상컷 등록
- 사용자 선택 삼국시대 4 · 판타지 1 · 메카 4를 기준으로 세계컷 3장과 일상컷 24장(세계별 1~7 · 전용 90), 총 27장을 추가. 기존 이미지와 다른 장수 등록을 보존.
- 자유 설계 6장, 게임 코스프레 3장, 전용 컷 3장과 생성·참고 그림·검수 기록을 보존. 머리·배경 차이는 검수 기록에 남기고 재생성하지 않음.
- 공용 Git 데이터·별도 브랜치/worktree·sparse-checkout 재사용. 일상 묶음 3세계 검사와 파일 화면비 확인 완료.

## 2026-11-26 · claude · GPT 세계컷 주문서 머리 갈래 — 네 공방 같은 꼴
- lib/prompt-spec.js · lib/prompt-sam.js — 사용자 「아 gpt 헤어스타일 패치안. 삼국지, 포켓몬, 도시 쪽도 그런지 같이 검토해줘」 → 「꼴 맞추는게 나을거 같아 1-4 다 해줘」: 원소와 같은 꼴 — WORLD_FREE.fill.family · hairFamilies(여덟 갈래), buildWorldFree 가 설계 1 · 2 에 다른 갈래(카드 · 세계로 돌려 가며 우리 설계 갈래는 빼고, 1110 짝에 갈래마다 256~308번). 기본값(어깨 위로 푼 머리 + 옆 앞머리 · 머리 장식)은 막는다. 삼국지 GPT 51장은 이미 고른 편(단발 · 땋기 · 긴 생 · 올림 · 포니)이라 꼴 맞추기
- IMAGE_RULES.md — GPT 설계 기록: free_prompt(채운 지시문) · summary · hair_family
- ?v — prompt-spec 67 · prompt-sam 62

## 2026-11-26 · gpt · 손등 세계컷·일상컷 등록
- 사용자 선택 삼국시대 4 · 판타지 4 · 메카 2를 기준으로 세계컷 3장과 일상컷 24장(세계별 1~7 · 전용 90), 총 27장을 추가. 기존 그림과 다른 장수 등록을 보존.
- data/casual-index.json에 손등 일상컷 24줄 추가. 자유 설계·코스프레·전용 컷 기록과 QA를 보존.
- 공용 Git 데이터·전용 worktree·sparse-checkout 사용. 생성 후 재생성 없이 원본 유지, 소품·배경·구도 차이는 검수 기록에 기재.

## 2026-11-26 · claude · 일상컷 머리 연출 13가지 · 짧은 머리 거르기
- lib/prompt-spec.js — 사용자 「일상컷 머리연출도」: 일상컷 머리 연출 5 → 13(반묶음 · 똥머리 · 옆으로 묶기 · 양갈래 · 핀으로 틀어올림 · 한쪽으로 넘김 · 귀 뒤로 넘김 · 머리띠)
- data/casual-tree-v2.json — ambience.hair 에 긴 머리만(long — 묶음 · 땋음 · 반묶음 · 똥머리 · 옆 · 양갈래 · 핀), ambience.short_hairs(짧은 커트 · 픽시 · 단발 · 비대칭 단발 · 핑거 웨이브 · 삐죽 · 올백 · 언더컷 · 울프컷)
- lib/casual-tree-v2.js — style-atelier shared 원본에서 sync: ambience — 설계 헤어스타일(opts.hairKey)이 표 short_hairs 가운데면 긴 머리 연출(hair.*.long)을 안 고른다
- tools/casual-plan.cjs — 계획기가 그 세계 설계 헤어스타일을 넘긴다(장수 120명 × 일곱 컷 시험: 머리 연출 209컷에 13가지 고르게, 짧은 머리에 긴 연출 0)
- lib/prompt-sam.js — hairKey(설계 헤어스타일 열쇠) · ?v — prompt-spec 66 · casual-tree-v2 21 · prompt-sam 61

## 2026-11-26 · gpt · 미방 세계컷·일상컷 등록
- data/img.json — 사용자 선택 삼국시대 2 · 판타지 1 · 메카 1을 기준으로 세계컷 3장과 일상컷 24장(세계별 1~7 · 전용 90), 총 27장을 추가. 기존 그림과 다른 장수 등록을 보존.
- data/casual-index.json — 미방 일상컷의 필수 갈래·자유 설계·게임 코스프레·전용컷 기록 24줄 추가.
- sam-atelier-img-3의 미방 이미지·기록 — 선택한 세계컷 참조, 생성된 원본 유지. 공용 Git·전용 worktree·sparse-checkout 재사용.

## 2026-11-25 · claude · 팔이 더 생기거나 잘리는 것 막기 — 카메라 쪽 팔 · 한 줄 팔
- lib/casual-tree-v2.js — style-atelier shared 원본에서 sync: 손 줄 끝말 — 뒤 3/4 몸에도 카메라 쪽 팔(일하는 손 쪽 · 화면 그쪽) · 먼 팔(몸 뒤로 거의 숨고 손만 엉덩이 옆), 돌아보는 어깨도 일하는 손 쪽. 소품 · 손짓 손은 「어깨에서 손까지 한 팔, 아래팔을 소매 · 리본 · 장식이 덮지 않음」, 옆에 내려 드는 소품은 「몸 옆에 붙여, 카메라 쪽으로 내밀지 않음」
- prompt.html · promptapi.html — casual-tree-v2.js ?v=20

## 2026-11-25 · claude · 앉은 · 누운 뒷태
- lib/casual-tree-v2.js — style-atelier shared 원본에서 sync: 옆으로 누운 돌아보기(lie_side)는 위의 오른 어깨 너머로(왼쪽으로 눕는다 — 깔린 어깨 너머로는 못 돈다)
- data/casual-tree-v2.json — 사용자 「앉아서나 누워서도 뒷태가 보이게도 해줘. 모든 의상에서」: 앉은 · 누운 뒷태 추천 다섯 — 걸터앉아 풍경 보는 뒷모습 · 바닥에 앉아 어깨 너머 돌아보기 · 무릎 꿇고 앉아 돌아보기 · 옆으로 누워 등 보이며 돌아보기 · 엎드려 누운 뒷태로 돌아보기(추천은 의상과 무관 — 장소만 맞으면 모든 의상에서). 받침 front_floor(엎드려 팔뚝)에 손 natural
- prompt.html · promptapi.html — casual-tree-v2.js ?v=19

## 2026-11-25 · gpt · 예형 세계컷·일상컷 등록
- 사용자 선택 삼국 4 · 판타지 3 · 메카 3을 기준으로 세계컷 3장과 일상컷 24장(세계별 1~7 · 전용 90), 총 27장 추가.
- 필수 갈래·세계 간 중복·파일명·크기 검사 통과. 생성된 원본은 노출을 이유로 재생성하지 않고 보존.
- 공용 Git·전용 worktree·sparse-checkout 재사용. 다른 장수의 등록을 보존하며 main에 일반 반영.

## 2026-11-25 · claude · 자연스러운 돌아보기 · 뒷태 · 카메라 쪽으로 숙인 상체
- lib/casual-tree-v2.js — style-atelier shared 원본에서 sync: 돌아보기 머리 줄(backLook.head) — 턱이 가까운 어깨 위 · 그 어깨가 살짝 내려옴 · 윗등이 고개를 따라 조금 돎(날개뼈 · 등줄기) · 엉덩이는 돌아간 채. 돌아보는 컷의 backLock 을 「고개 · 목만」 에서 「가슴을 카메라로 다 비틀지는 않는다」 로(목만으론 못 돌아 억지 자세였다)
- data/casual-tree-v2.json — 사용자 「이렇게 뒤돌아보는 자세가 지금은 없나? 있어도 뭔가 자연스럽게 나오는것 같지가 않아」 · 「이런 자세도 없지? 자연스러운 뒷태구도나, 앞으로 살짝 숙인 상체」: 자세 lean_in(카메라 쪽으로 상체 숙이기 — 다리 편히 · 짝다리 · 한 발 앞, 손 무릎 · 허리 · 내림). 추천 일곱 — 서서 어깨 너머 돌아보기(전신 · 짝다리 · 소품) · 난간에 기대 돌아보기(허리 위) · 가까이서 돌아보기(허리 위 — 가슴 위 컷은 뒤쪽 몸을 막는다) · 숙여 다가오기(올려다봄 · 손 무릎) · 숙여 얼굴 가까이 · 작업대에 숙인 뒷모습(옆얼굴) · 높은 선반에 손 뻗는 뒷모습
- prompt.html · promptapi.html — casual-tree-v2.js ?v=18

## 2026-11-25 · claude · 뒷모습 상체 비틀림 막기
- lib/casual-tree-v2.js — style-atelier shared 원본에서 sync: 뒷모습 비틀림 막기(backLock) — 「몸방향 뒤, 시선먼곳, 카메라 눈높이 일 때, 자세는 뒷모습을 보이며 걸어가는 자세인데, 상체는 카메라쪽으로 돌아있어서 기괴한 이미지들이 있네」. 몸이 뒤쪽이면 COMPOSITION 줄에 어깨 · 가슴 · 엉덩이가 한 줄로 돌아가고 허리 비틀림 없음, 노출은 뒤에서 보이는 곳만
- prompt.html · promptapi.html — casual-tree-v2.js ?v=17

## 2026-11-25 · claude · 한 사람 무리 둘 — 유주 유우 · 선비 가비능
- data/sam-design.json — 사용자 「응 유우랑 가비능도 빼줘」: 군웅 무리 유주(유우 · 등꽃 연보라 · 서리 흰색) · 선비(가비능 · 초원 하늘 파랑 · 펠트 흰색), palette · persona · 메카 설계. 유우의 군웅록 한조정 색은 지운다. 그 밖의 제후엔 포신 · 유대 · 교모 · 주흔만
- data/draft2-factions.json — 도감 줄 색 유우 幽 #B48AEA · 선비 鮮 #6084EA(지도 · 새 판엔 아직 없음), dex youzhou · xianbei
- index.html — 한자 글꼴 text 에 幽 · 鮮

## 2026-11-25 · claude · 그 밖의 제후에서 세력 여덟 — 무리 · 고유색
- data/sam-design.json — 사용자 「그밖의 제후들 중에서도 세력이 있는 장수들은 해당 세력 만들어주고, 고유색도 부여해줘」: 군웅 무리 여덟(서주 도겸 · 조표 · 진규 · 진등 / 기주 한복 · 반봉 / 하내 왕광 · 장양 / 진류 장막 · 장초 / 유요군 유요 · 번능 · 우미 · 장영 / 엄백호군 엄백호 · 엄여 / 교주 사섭 · 사일 · 사휘 / 요동 공손도 · 공손강 · 공손연)에 palette · persona · 메카 설계. 서주 · 하내 · 교주는 그 군주의 옛 색, 나머지는 새 색. 무리 장수의 군웅록 대표 세력 색(장수 palette)은 지우고 무리 색을 쓴다. 그 밖의 제후에는 가비능 · 포신 · 유우 · 유대 · 교모 · 주흔만 남는다
- data/draft2-factions.json — 도감 줄 색(dex): 다섯은 지도에 있던 세력 색(도겸 · 장양 · 유요 · 교주 · 공손도), 셋은 새 세력 한복 冀 #E6E27E · 엄백호 嚴 #44E0B4 · 장막 陳 #E87E6C(지도 · 새 판엔 아직 이 세력 장수 없음 — 군웅록 이력 그대로)
- index.html — 한자 글꼴 text 에 冀

## 2026-11-25 · claude · 일상컷 색인에 실루엣 갈래
- tools/casual-index.cjs · data/casual-index.json — 색인 줄에 cls · clsKo(수영복 · 란제리 · 역할극 … 계열의 재단 갈래 — 하드웨어 · 쿠튀르 장식 · 크롭 투피스 …). 공방 허브 「전체 그림 찾기」 의 「실루엣 갈래」 거르기가 읽는다(사용자 「실루엣 갈래도 색인에 넣어줘」)

## 2026-11-25 · claude · 생성기 옷 특징 낱말 — 운동복 · 수영복 · 열린 목선
- lib/words.js — 오늘 몸짓 · 운동 작업이 더한 옷 특징(sportswear · swimsuit · cleavage)의 화면 이름이 없어 생성기 콘솔에 빠진 낱말 경고(도시 screen 검사 실패). 세 낱말을 더하고 words ?v 올림

## 2026-11-25 · claude · 일상컷 몸짓 — 빵 물기 · 가슴 사이 물건 · 경례 · 가로 브이 · 갸루 피스 · 눈가리기 브이
- data/casual-tree-v2.json — 사용자 「일상컷에 입에 빵물고 있기, 가슴 사이에 물병이나 다른 물건 끼우거나 올리기, 경례하기, 가로브이, 갸루피스, 눈가리기 브이 장면도 넣어줘」 · 「아 게임기나 pc로 게임하는 장면도」 · 「스포츠경기 관람은 있는데 실제로 하는건 없네」 · 「수영, 테니스, 요가, 놀이터 …, 놀이기구, 워터파크, 자전거, 조깅, 모래성」 · 「수영쪽에서 공기매트 띄워서 누워있는 것」. 손 몸짓 넷(salute 경례 · v_side 가로 브이 · gyaru_peace 갸루 피스 · v_eye 눈가리기 브이)과 자세 추천 여덟(가슴 위 · 얼굴 클로즈업 · 허리 위, 서서 · 앉아 — preset_once 무리라 한 캐릭터 한 장까지, exprs 장난 · 당당 · 윙크). 빵 물기(소품 toast · toast_mouth — 입을 쓰는 동작, exprs 는 입을 벌리지 않는 표정). 가슴 사이 물건 끼우기 · 얹기(물병 · 휴대폰 · 부채 · 선글라스 *_tuck · *_chest — 옷 특징 cleavage 인 옷만, 놀이터 안 됨). 게임(휴대용 게임기 · 패드 · 게임용 컴퓨터 handheld · gamepad · pc_rig). 운동 경기 하기(농구 · 야구 · 축구 · 배구 · 배드민턴 · 탁구 · 테니스 포핸드 · 준비 자세 · 골프 어드레스 · 피니시 · 볼링 굴리기)와 장소 넷(야구장 · 축구장 · 비치발리볼 코트 · 실내 체육관). 수영(자유형 · 물에 누워 뜨기) · 워터 슬라이드 착수 · 공기매트(float_lounge · float_front, 받침 float_raft, 3:2) · 요가 셋 · 조깅(장소 특징 run_path) · 놀이터(그네 · 미끄럼틀 · 시소 · 정글짐, 장소 playground) · 모래성(sand_bucket). 하는 일 갈래 sport(운동 · 놀이). 새 추천 · 소품 · 장소는 start_median.
- data/casual-tree-v2.json — once_groups: 몸짓 · 가슴 사이 물건만 한 묶음 한 장까지. 운동 · 놀이 · 게임 · 빵 물기는 보통 빈도(사용자 「몇 개는 일상적으로 흔하게 하는 것들인데, 특히 운동은 … 이제는 신경안쓰려고」 — 활동 장면의 그림 오류를 받아들인다). 요가 · 조깅 자세는 운동복(sportswear), 헤엄 · 공기매트는 수영복(swimsuit) 옷 특징이 있어야(자세 outfit — 손 칸을 비워도 걸린다).
- data/casual-tree-v2.json · data/casual-tree.json — 놀이터(장소 특징 k_kids): 아이들이 배경에 작게만 나올 수 있어 평상복 · 운동복 · 레트로만(outfit_rules not_has k_kids), 상황 노출 없음(situ_not_has), 가슴 사이 물건 동작 없음(not_has). 조립기가 Place 뒤에 People(배경 아이들) · Coverage(덮인 옷) 두 줄을 싣고 노출 축은 적게(kids_place).
- lib/casual-tree-v2.js — style-atelier shared 원본에서 sync: 소품 동작 · 자세의 outfit(옷 특징) · 소품 동작 not_has · 표 situ_not_has, FEATURES 에 cleavage · sportswear · swimsuit · underlayer.
- tools/casual-tree-v2.py — 같은 규칙(옷 특징 셋 · 소품 동작 outfit · not_has · 자세 outfit). tests/casual-tree-v2.cjs — 견주기의 옷 계열이 소품 동작 · 자세의 옷 특징도 보게, 놀이터 규칙 검사(옷 계열 · 랜덤 · 상황 노출 · 가슴 사이 물건 · once_groups 열쇠).
- data/casual-tree-v2.json — 무기 · 갑옷 손질(사용자 「무기나 갑옷 손질하는 씬도 있으면 좋을듯. 갑옷은 손질하거나 이제 입는 중 이런식으로」, 삼국지만): 소품 own_weapon · war_bow · shoulder_plate · bracer · cuirass(세계 안, 세 세계 글), 동작 일곱(닦기 · 날 갈기 · 시위 걸기 · 기름 · 어깨 갑옷 끈 · 팔 보호대 · 흉갑 끈), 옷 특징 underlayer(평상복 · 운동복 · 홈웨어 · 작업복), once_groups.gear_care 한 묶음 한 장까지. 세계 안 놀이 — 그 세계의 공 · 놀잇감(world_ball · world_game)과 공놀이 마당(nation_games, 세 세계 글).
- lib/prompt-sam.js · lib/prompt-spec.js — 손질 컷만 무기 장신구 줄 대신 OFF-DUTY GEAR CARE 줄(T.CASUAL.gearCare), 무기 글은 그 장수의 무기(hold) — IMAGE_RULES.md 에 예외로 적음. 놀이터 줄 두 개 · 노출 적게.
- tools/casual-plan.cjs — once_groups · start_median · exprs · 놀이터(도시와 같다). data/casual-tree.json — 세계 안 장소 하나 · 하는 일 셋에 그 장소. tests/casual-tree.cjs · tests/casual-tree-v2.cjs — 세계 안 장소 수(서른넷). tests/prompt-v2.cjs — 놀이터 · 손질 줄 검사. prompt.html · promptapi.html — ?v= 올림.

## 2026-11-25 · claude · 크게 보기 일상컷 설명 — 장소 · 하는 일 · 구도 + 더 보기
- tools/casual-detail.cjs(새, 네 공방 같은 파일) — 사용자 「장소나 포즈, 표정, 구도 등 … 어디까지」 → 「응 그 범위로」: 색인 줄 끝 s 에 장면 풀이(둘째 줄 장소 · 하는 일 · 구도, 더 보기 표정 · 시선 · 몸 방향 · 카메라 · 렌즈 · 빛 · 시간대 · 날씨 · 순간 · 화면 구성 · 상황 노출 · 옷 꾸밈 · 시대 · 화면비). 손 · 받침 · 고개는 뺐다, 자유 설계 컷은 GPT 가 채운 줄만(영어), 빈 칸은 뺀다
- tools/casual-index.cjs · tests/casual-index.cjs · data/casual-index.json — s 를 줄 끝에(허브 일상컷 목록이 읽는 칸 · 차례는 그대로), 다시 지음
- lib/casual-note.js · lib/words.js · lib/sam.css · dex.html — 크게 보기 두 줄 + 「더 보기」(44px · aria-expanded · 이 탭 동안 기억), 옛 줄은 첫 줄만. casual-note ?v=2 · words ?v=31 · sam.css ?v=13
- tests/screen.cjs — 도감 크게 보기 설명(둘째 줄 · 더 보기 · 기억 · 자유 설계 영어)

## 2026-11-25 · claude · 즐겨찾기 알림 말 — 공용 파일에서 빼서 낱말 표로
- lib/words.js · lib/favorites.js(공용 사본) · ?v — 공용 favorites.js 에 박혀 「화면 코드에 한글 금지」 검사(words)를 깨던 가득 · 저장 공간 알림 말을 빼고 낱말 표 dex.fav.full · dex.fav.quota 로

## 2026-11-25 · claude · 허브 즐겨찾기 — 크게 보기 꽉 채우기 · 가로 보기 · 한도
- lib/favorites.js — style-atelier shared 판(원본이 공방 모음에서 shared 로): 3000칸, 가득이면 오래된 것을 빼지 않고 거절 · error() · message() · room(), 저장 공간 모자람(QuotaExceededError)은 'quota'(담아 둔 칸 그대로)
- lib/fill-view.js · lib/fill-core.js(새) — shared 판: 셈 · 두 번 누르기를 몸통 fill-core.js 로 뗐다(동작 같음 — tests/fill-view.cjs 통과)
- dex.html — 하트 알림이 가득 · 저장 공간이면 그 말(FAV.message()), fill-view ?v=2 · favorites ?v=2
- AGENTS.md — 공용 파일 목록에 fill-core.js · favorites.js

## 2026-11-25 · claude · 공용 파일 한 곳에서 — style-atelier shared · sync
- lib/casual-tree-v2.js — style-atelier shared 판(표 `raise_one` 이 있을 때만 거르는 줄 하나 더함 — 이 공방 표엔 없어 동작 그대로)
- AGENTS.md — 공용 파일(트리 둘 · fill-view)은 style-atelier `shared/` 에서만 고치고 `node shared/sync.cjs` 로 옮긴다
- prompt.html · promptapi.html — casual-tree-v2 ?v=15

## 2026-11-25 · claude · 계획기 — 막히는 씨앗 · 속도
- lib/casual-tree-v2.js — 속도만(결과는 같다): repair 가 지금 값이 맞으면 고를 거리를 다 거르지 않고, 골라도 되는 칸은 목록을 안 세고, 고르는 손이 없으면 첫 맞는 값만 찾는다. presetOk 는 몸 칸이 고쳐지는 순간 「안 된다」(손 둘은 끝까지), 손 소품은 맞는 동작 하나만 찾고(anyUse), 장소 · 어색한 조합 장소 펼치기 · 고를 거리 목록은 한 번만 센다. presetBreadth 는 의상 계열을 한 번만 고른다. 공용 모듈이라 도시 · 삼국지 · 원소에 같은 글, 포켓몬 사본엔 같은 고침(가슴 위 두 손 규칙은 그대로). ?v 올림
- tools/casual-plan.cjs — 속도: 쓴 횟수 꼴(usageOf)을 묶음마다 · 칸마다 한 번만. 막히는 씨앗: 한 카드에 묶음이 쌓이면 다른 세계 · 묶음이 쓴 자세 추천 · 입은 옷이 늘어, 덜 쓴 실루엣 갈래의 옷이 「다른 세계가 입은 옷」 하나만 남거나 미리 나눈 프레이밍(얼굴 클로즈업)에 남은 추천이 없어 800 번을 다 버리고 「묶음을 못 찾았다」 로 멈췄다. 이제 첫 판이 실패하면 둘째 판(막힘 풀기)이 check 가 어차피 막을 고를 거리(쓴 자세 추천 · 입은 옷 · 쓴 곳 · 한도를 넘길 추천 · 남은 추천 없는 프레이밍)를 처음부터 빼고, 미리 나눈 프레이밍이 스무 번 안 되면 한도가 남은 프레이밍으로, 따로 된 난수로 다시 800 번 — 규칙은 그대로, 첫 판에서 서던 씨앗은 옛 답 그대로(대조 164 묶음 같음). --world all --fresh 조운 40 묶음 실패 11 → 0(셋째 세계 메카), 조조 40 · 0 → 0. 시간 조운 메카 --fresh 71초 → 2.9초
- prompt.html · promptapi.html — casual-tree-v2 ?v=14

## 2026-11-25 · claude · 오래 깨진 검사 정리
- tools/sil-spread.py — `--rebalance` 더함: 갈래 수의 차가 2 를 넘는 세계만, 그 세계 그림이 없는 시안(draft) 장수를 가장 많이 쓴 갈래에서 역할 묶음 안의 가장 덜 쓴 갈래로 한 명씩(같은 무리에서 덜 쓴 갈래 먼저). 그린 장수 · 확정 장수는 그대로. 새 장수 1~3묶음(11-18)이 묶음 안 겹침을 먼저 피해 실루엣을 손으로 골라 차가 samguk 4 · fantasy 5 · mecha 5 로 벌어졌다(사용자 11-06 「장수마다 고르게 분배하자」 규칙은 그대로).
- data/sam-design.json — 위 도구로 19칸 옮김(samguk 4 · fantasy 4 · mecha 11 — 관정 · 조방 · 관녕 · 장연 · 손휴 · 진규 · 예형 · 교유 · 호거아 · 타사대왕 · 허유 · 신비 · 공도 · 한숭 · 번조 · 장양 · 우미). 차 samguk 2 · fantasy 2 · mecha 3, 모두 그림 없는 장수.
- tests/prompt-v2.cjs — 칸 꼴 일상컷 끝 칸은 끝 줄 + 동물 줄(11-23 일상컷 동물 — creatureEnd: 없음 · 배경 · 동료)로 맞춤(옛 검사는 끝 줄만 기대). api25 옛 나이(legacy25.ageOld)는 11-08 전 장수(게임 표 279)만 견줌 — 뒤에 더한 공방 장수(extra 91)는 옛 나이가 없어 지금 나이로 간다(코드 그대로).

## 2026-11-25 · gpt · 곽사 선택 1·3·1 — 세계컷과 일상컷 27장 등록
- data/img.json — 선택한 세계컷 3장과 세계별 일상 7장·캐릭터만의 컷 1장씩 등록. 기존 항목·날짜·저장소 위치를 보존했다.
- data/casual-index.json — 곽사 일상컷 24줄 추가. 판타지 일상 3의 배경 화면 속 인물상과 삼국시대 캐릭터만의 컷의 동작 차이는 검수 미통과 기록으로 보존했다. 캐릭터만의 컷을 포함한 세계 간 구도 알림 2건도 기존 설계에 따라 유지했다.

## 2026-11-24 · gpt · 부첨 선택 2·2·3 — 세계컷과 일상컷 27장 등록
- data/img.json — 선택한 세계컷 3장과 세계별 일상 7장·캐릭터만의 컷 1장씩 등록. 기존 항목·날짜·저장소 위치를 보존했다.
- data/casual-index.json — 부첨 일상컷 24줄 추가. 메카 일상 3은 같은 프롬프트로 인체 오류 재시도 1회 후에도 다리 연결이 모호해 검수 미통과 기록으로 보존했다.

## 2026-11-24 · claude · 일상컷 노출 문장 — 삼국지 수준으로
- lib/prompt-spec.js — 짧은 판 CASUAL.short.expose 도 긴 판(ADV_VAL skin_exposure)과 같은 글로(사용자 「삼국지랑 도시공방이랑 의상 수위가 다른거 같지?」 → 「공방들 다 삼국지 수준으로 맞춰줘」 — 옷 데이터는 같은데 「과감」 뒤에 붙는 노출 문장이 공방마다 달랐다)

## 2026-11-24 · claude · 일상컷 탈 것 · 보드 · 놀이기구 — 차 · 자전거 · 보드 · 물놀이 · 하늘 · 눈 · 놀이기구
- 사용자 「각 세계별로 자동차같은 탈 것에 밖에서 새차한다거나 기대있다거나 트렁크나 짐마차에 짐을 싣는다거나, 바이크나 자전거, 롤러, 웨이크보드, 서핑보드, 스케이트보드 등을 타는 씬은 없네」 → 「비행기, 비행선, 행글라이더, 열기구, 놀이동산에서 놀이기구, 파도풀에서 파도타기 등도 추가해줘. 또 있나?」. 버전2 표엔 탈 것 · 보드 소품이 없어 한 번도 짜이지 않았다(도시 기록 0). 네 공방 같이(도구 scratchpad ride/add_rides.py).
- data/casual-tree.json — 장소 202 → 260(지금 현실 마흔아홉 + 세계 안 아홉, 모두 start_median). 새 묶음 ride 탈것 · 길 · board 보드 · 물 위 탈것 · sky 하늘 탈것 · rides 놀이기구 타기 · ride_animal 말 · 낙타 타기(companion — 동물 한 마리). 차(길가에 세운 차 · 집 앞 세차 · 트렁크에 짐 · 열린 차 문 · 오픈카 조수석 · 캠핑카의 밤 · 푸드트럭 · 골프 카트) · 두 바퀴(카페 앞 스쿠터 · 해안 도로 바이크 · 꽃바구니 자전거 · 강변 자전거 · 전동 킥보드 · 롤러스케이트 산책로 · 스케이트 파크) · 물(서핑 해변 · 워터파크 서핑 풀 · 웨이크보드 · 수상스키 · 패들보드 · 카약 · 래프팅 · 제트스키 · 바나나보트 · 오리배 · 운하 곤돌라 · 요트 조타석) · 하늘(비행기 창가 · 트랩 · 조종석 · 비행선 갑판 · 곤돌라 라운지 · 행글라이더 이륙 · 패러글라이딩 · 짚라인 · 열기구) · 눈(스노보드) · 놀이기구(범퍼카 · 바이킹 · 자이로드롭 · 회전찻잔 · 코스터 맨 앞 칸 · 회전목마 타기) · 거리(트램 정류장 · 트램 안 · 세워 둔 인력거 — 끄는 사람 없이) · 말 · 낙타 · 말 한 마리 마차(동물 규칙 — 한 마리, 제 크기, 몸이 붙지 않음). 하는 일 마흔넷쯤(세차 · 헹구기 · 짐 싣기 · 트렁크에 걸터앉기 · 내리기 · 조수석 바람 · 바이크에 걸터앉기 · 헬멧 벗기 · 자전거 끌기 · 보드 들고 걷기 · 보드 타기 · 파도 기다리기 · 견인줄 · 노 젓기 · 키 잡기 · 이륙 전 점검 · 창밖 구름 · 트랩 오르기 · 이륙 달리기 · 하늘에서 내려다보기 · 열기구 일출 · 범퍼카 · 놀이기구 비명 · 찻잔 돌리기 · 회전목마 · 트램 …), 있는 하는 일(차에 기대기 · 자전거 점검 · 스케이트보드 · 서핑 준비 · 롤러 · 사진 · 창밖 · 산책 · 수영 …)에 새 장소. 옷 계열은 장소 종류(outfit_rules)대로 — 수영복은 물가 장소만(길 · 차 · 놀이기구 · 하늘엔 없다), 역할극은 트랩 · 조종석(승무원 · 레이서 옷) · 푸드트럭 · 회전목마.
- data/casual-tree.json — 세계 안 아홉(worlds 삼국 · 판타지 · 메카, 없는 세계는 worlds_only): 수레 · 짐마차 · 호버카 / 바람돛 판 · 마법 파도보드 · 반중력 보드 / 하늘 누선 · 마법 하늘배 · 스카이 요트 / 비단 연 글라이더 · 깃털 비단 · 라이트윙 / 큰 천등 · 등불 풍선 · 홀로 풍선 / 등불 축제 그네배 · 장터 흔들 배 · 홀로그램 놀이기구 / 연꽃 놀잇배 · 백조 뱃머리 배 · 호버 곤돌라 / 말 타기(삼국 · 판타지) / 마그레브 바이크(메카만).
- data/casual-tree-v2.json — 받침(has) upright · saddle · handlebar · reins · board · tow_rope · ride_bar · pole · skates · boat · flight_harness, car · bike 글은 세계 중립(vehicle). 앉은 자리뿐인 탈것(택시 · 관람차 · 리프트 · 운전석 · 오픈카 · 인력거 · 비행기 좌석 · 조종석 · 놀이기구 · 배 · 웨이크 · 패들 · 하네스 · 말 · 낙타)엔 upright 가 없어 서기 · 걷기 · 기대 서기가 안 고른다. 자세 일곱(탈것에 기대 서기 · 바이크에 옆으로 걸터앉기 · 올라타 앉기 · 보드 위 균형 · 스케이트로 미끄러지기 · 작은 배에 낮게 앉기 · 하네스에 매달려 앉기 — 타는 자세는 받는 손을 정해 둔다: 핸들 · 고삐 · 기둥 · 안전바 · 줄을 놓지 않는다), 받침 「등을 탈것 옆면에」, 손 열(한 손 핸들 · 고삐 둘 · 기둥 · 안전바 · 두 팔 균형 · 견인줄 · 줄 둘 · 탈것 지붕에 팔), 다리 여섯, 자세 추천 서른(하는 일 갈래 ride · rest · walk). 운전대(wheel_both)는 세워 둔 차 · 땅 위 조종석 · 범퍼카 · 찻잔 · 요트 키만. 화면비 첫 줄(3:2)에 보드 · 올라타기 · 하네스 · 스케이트 자세.
- data/casual-tree-v2.json — 소품 아홉(헬멧 · 여행 가방 · 물 호스 · 서프보드 · 스케이트보드 · 롤러스케이트 · 스노보드 · 노 · 표)와 동작(들고 가기 · 쓰기 · 턱끈 · 싣기 · 뿌리기 · 왁스 · 머리에 이기 · 바퀴 돌리기 · 바인딩 · 노 젓기 …, and 없는 동작 하나), 썰매에 앉아 줄 잡기, 세차 스펀지 동작 글 「the car」 → 「the vehicle」, 있는 소품(카메라 · 휴대폰 · 컵 · 책 · 물병 · 수건 · 방수 파우치 · 아이스크림 · 솜사탕 · 풍선 …)에 새 자리, 어색한 조합 넷(보드 · 물살 · 하늘 · 말 · 자전거에 드레스 · 웨딩 · 무대 · 할로윈 / 서핑 해변 · 서핑 풀 · 수상스키 · 스케이트 파크 · 스노보드 · 제트스키 · 바나나보트에 휴양지 · 드레스 · 레트로 / 눈밭 · 하늘 · 말 · 오리배 · 골프 카트 · 자전거 길에 수영복 · 목욕 · 란제리 · 홈웨어 / 차에서 내리기 · 비행선 라운지 · 곤돌라 · 마차에 운동 · 작업 · 모험).
- tests/casual-tree-v2.py — 앉은 자리뿐인 탈것 표(SEATED)에 운전석과 새 탈 것. tests/casual-tree.cjs — 세계 안 장소 24 → 33.

## 2026-11-24 · claude · 1:1 1254×1254 — 검수 줄 · 묶음 안내에도 「같은 비율로 크면 맞는 크기」
- docs/IMAGE_AUTOMATION.md — AI 검수의 「그 자리의 크기인가」 줄에 같은 비율로 더 큰 원본(1:1 1254×1254)은 맞다는 말(크기 규칙 · WebP 줄에는 있었는데 검수 줄에 빠져 다시 만들 수 있었다)
- tools/prompt-pack.cjs — INDEX.md 머리에 「크기」 칸은 표준 크기, 같은 비율로 크면 다시 만들지 말고 WebP 로 줄인다는 한 줄

## 2026-11-24 · claude · 크게 보기 — 휴대폰 가로로 들면 그림만 가득 · 세로에선 꽉 채우기
- lib/fill-view.js — 새 공용 훅(삼국지 · 원소 · 도시 · 포켓몬 공방이 글자 하나 다르지 않게). 사용자 「1:1이 모바일에선 티가 잘 안나는것같네」 → 「2번만 할까」 → 「1번도 같이하자」. 그림의 가로세로 비가 맞춤 칸 비의 1.4배를 넘을 때만(폰 세로의 1:1 · 3:2) 「⤢ 꽉 채우기」 — 그림 높이를 칸 높이에 맞춰 펴고 옆으로 굴려 본다(가운데부터). 두 번 누르기(손가락 · 마우스)로도, 그림이 바뀌거나 화면 크기가 바뀌면 맞춤으로. 2:3 · PC · 펼친 폴드 · 가로 화면엔 안 뜬다
- dex.html — 크게 보기(Lightbox)에 꽉 채우기: 아래 막대에 단추, 켜면 밀어 넘기기는 쉬고(‹ › · ← → 는 그대로, 넘기면 맞춤) 닫기 단추에 lb-close
- lib/sam.css — 꽉 채우기 칸(.fill-scroll) · 그림 touch-action: manipulation · 아래 막대 단추가 넷이라 글이 세로로 꺾이던 것(한 줄, 넘치면 단추째 다음 줄). 휴대폰 가로(높이 500 이하)면 위 줄 · 아래 막대를 숨기고 그림만 화면 높이 가득, 닫기(와 꽉 채우기)만 오른쪽 위 반투명
- lib/words.js — dex.fill · dex.fit
- tests/fill-view.cjs — 새 화면 검사(폰 세로 1:1 · 2:3, PC, 폰 가로 1:1 · 3:2)
- api.html · battle.html · index.html · prompt.html · promptapi.html · styles.html · dex.html — words.js ?v=29 · sam.css ?v=12 (화풍 비교 · 전장의 크게 보기는 이번에 안 건드렸다)

## 2026-11-23 · claude · 그림 등록 실패 고침 — 등록 검사가 PIL 없이 돈다
- tests/register-images.py — 크기 시험 그림을 PIL 대신 webp 머리말(VP8X)로 직접 쓴다. Actions 에 PIL 이 없어 화면비 작업(같은 날) 뒤 「그림 등록」 이 검사 단계에서 ModuleNotFoundError 로 모두 멈췄다

## 2026-11-23 · claude · 인상 열네 개 더함 — 섹시 · 도발 · 퇴폐 · 팜파탈 · 새침 · 도도 · 여우 · 몽환 · 신비 · 당당 · 냉미녀 · 수줍음 · 당찬 · 아련함
- lib/prompt-spec.js — FACE_DESIGN.impression 에 열네 열쇠(seductive · provocative · decadent · femme_fatale · coquettish · haughty · mischievous · dreamy · mysterious · confident · icy · shy · sassy · wistful), 글은 화풍공방 core v7 블록이 덮는다(블록도 다시 옮김). 사용자 2026-11-23 「인상중에 뭔가 섹시,도발, 퇴폐 느낌이 없네」 → 「다 넣어주고 공방 다 적용해줘. 설계 있는거에서도 옮겨주고」. prompt-spec ?v=63(prompt.html · promptapi.html)
- data/sam-design.json — 시안(draft) 장수 155명의 인상을 성정 · 일화에 맞춰 새 열쇠로(확정 hand 16명은 그대로): 팜파탈 가후 · 이유 · 손노반 · 사마소, 퇴폐 동탁 · 손호 · 조상 · 원술 · 유선 · 순우경, 도도 원소 · 조비 · 공손도 · 제갈각, 냉미녀 만총 · 서황 · 사마사 · 장춘화, 여우 감녕 · 허유 · 좌자 · 장송, 신비 장로 · 관로 · 우길 · 순유, 섹시 추씨 · 견씨 · 대교 · 변씨, 도발 위연 · 예형 · 화웅 · 축융, 새침 소교 · 화만 · 원상, 몽환 종요 · 왕찬 · 손휴 · 사마휘, 수줍음 미부인 · 한복 · 보연사, 당당 장료 · 손견 · 하후연, 당찬 곽사 · 우번 · 포삼랑, 아련함 도겸 · 원희 · 견초. 표정(expr)과 부딪히는 짝은 피했다. summary.ko · look.why 의 인상 낱말도 맞춤(142 · 37곳)
- data/sam-design.json — 인상 수: 무표정 38→21 · 사나운 43→20 · 날 선 38→19 · 차가운 38→19 · 성숙 29→19 · 화려 25→11 · 우아 25→13 …, 새 열넷 7~13
- tools/sam-design.py — 역할별 자동 인상 목록(IMPRESSION)에 어울리는 새 열쇠를 더함(look 이 없는 새 장수만 돌린다)

## 2026-11-23 · claude · core v7 나이 문장 — 20대 초 youthful · 중반 young-adult · 후반 clear adult
- lib/prompt-spec.js — 화풍공방 core v7 블록 다시 옮김(나이 문장: 20대 초 youthful · 중반 young-adult · 후반 clear adult). prompt-spec ?v= 올림

## 2026-11-23 · claude · 일상컷 크기 — 같은 비율로 더 크게 온 원본(1:1 1254×1254)은 맞는 그림, WebP 로 바꿀 때 표준 크기로 줄인다
- IMAGE_RULES.md — 크기 규칙에 같은 비율로 더 큰 원본은 맞고 표준 크기로 줄인다는 말
- docs/IMAGE_AUTOMATION.md — 멈춤 조건 · WebP 바꾸기 줄에 같은 비율 큰 원본(ChatGPT 화면 1:1 1254×1254)은 줄여서 올린다

## 2026-11-23 · claude · 일상컷 화면비 — 구도 · 자세에 따라 2:3 / 1:1 / 3:2
- 사용자(도시 공방 파리 · 카이로 시험 뒤) 「배경이 보이니까 더 시원하네」 · 「다른 공방도 조금씩 해보자」 → 「응 그렇게 진행해줘」 — 눕는 자세 · 환경 컷 3:2, 허리 위 · 3/4 1:1, 선 전신 · 가슴 위 · 얼굴은 2:3. 이미 그린 그림은 2:3 그대로, 새 계획 · 지시문만
- data/casual-tree-v2.json — aspect_rules(차례 규칙 · 기본 2:3 · 크기 셋 · keep_fams game_cosplay — 이 공방 game_cosplay 계열엔 cosplay 표시가 없어 표로 막는다). 표만 고치면 조정된다
- lib/casual-tree-v2.js — 공용 모듈 aspectFor(t, scene) · aspectSize(t, 화면비) — 도시 · 원소 사본과 같은 글자
- tools/casual-plan.cjs — 장면이 정해진 뒤 cut.aspect = aspectFor, 옷 자유 칸(ofree)은 칸을 정한 뒤 2:3 으로 다시, 캐릭터만의 컷 90 도. 묶음 검사에 화면비, 칸 줄에 화면비를 보인다
- lib/prompt-spec.js · lib/prompt-sam.js — 짧은 판 Output 줄 · 칸 꼴 머리({output})가 화면비대로(CASUAL.short.outputs), 긴 판은 FRAME 줄 그대로. 자유 설계 컷은 늘 2:3. SCENE_V2 에 aspect
- lib/prompt-gpt.js — GPT 세션 구조형 일상컷의 OUTPUT SPEC 이 긴 판의 FRAME 줄(화면비)을 따른다(전엔 늘 세로 2:3)
- tools/api-draw.cjs — 계획의 aspect 로 그림 크기(size 1024x1024 · 1536x1024), generation.size 도 받은 크기, stage 가 일상컷은 기록 화면비 크기를 본다, sheet 는 1:1 · 3:2 를 칸 안에 맞춘다. lib/api-run.js(api.html) — 일감 기록의 aspect 로 크기
- lib/studio.js — 생성기도 장면을 고치면 aspectFor 로 화면비. tools/prompt-pack.cjs — 계획의 aspect 그대로(옛 계획 · 2회차 몫은 2:3), INDEX.md 에 「크기」 칸 · 구조형 크기 안내
- tools/roster.py · tools/register-images.py — 세계 그림은 1024×1536 하나, 일상컷은 셋 가운데 하나이고 기록(scene.aspect)이 있으면 그 크기인지 본다. tools/make-thumbs.py — 주석만(긴 변 512)
- lib/sam.css · lib/tianxia.css · lib/studio.css — 도감 일상컷 칸 · 첫 화면 최근 그림 · 생성기 그림 미리보기는 칸 2:3 그대로 object-fit: contain(1:1 · 3:2 를 자르지 않는다). 크게 보기는 원래 비율대로라 그대로. ?v= 올림
- IMAGE_RULES.md · docs/IMAGE_AUTOMATION.md · .claude/skills/api25/SKILL.md — 일상컷 크기는 계획 화면비(INDEX 「크기」 칸), 검수 · webp · generation.size 도 그 크기
- tests/casual-tree-v2.cjs · tests/prompt-v2.cjs · tests/register-images.py · tests/make-thumbs.py — 화면비 규칙 · 칸 꼴 머리의 크기 · 크기 검사 · 가로 · 정사각 썸네일

## 2026-11-23 · claude · 일상컷 장소 보충 — 놀이 · 겨울 · 물놀이 · 구경 · 관람 · 캠퍼스 장소, 필수 갈래 자리 넓히기 · 소품 · 상황 · 옷
- 사용자 「장소 보충이랑 필수갈래 장소 넓히기, 소품, 상황, 의상 늘리기 같이 진행해줘. 도시공방 만들면서, 설계에는 장소가 다양하다보니 그전에 있던 장소적인 선택지가 부족한게 눈에 보이네.」 장소 158 → 202, 장소 × 의상 계열 쌍(받침 규칙 통과) 614 → 854, 필수 갈래가 서는 곳 란제리풍 7 → 19 · 수영복 21 → 31 · 역할극 13 → 26 · 게임 코스프레 장소표(cosplay places + swim_places) 8 → 23. 네 공방 같이(도구 scratchpad add_places.py).
- data/casual-tree.json — 새 묶음 다섯: play 실내 놀이 · winter 겨울 놀이 · shop 구경 · 꾸밈 · stadium 관람석 · 경기장 · campus 캠퍼스. 새 장소(지금 현실, 모두 start_median): 영화관 객석 · 로비, 볼링장, 보드게임 카페, 방탈출, 테마 카페, PC방 / 아이스링크, 스키 슬로프 · 리프트, 눈썰매장 / 파도풀, 슬라이드 착수장, 루프탑 풀 파티, 비치 클럽(물가), 온천 리조트 풀, 목욕탕 탈의실(스파) / 글램핑 텐트 · 호숫가 데크, 료칸 객실(여행), 호텔 스위트 발코니(저녁), 창가 자리(집) / 미술관 전시실, 서점 서가, 꽃집, 꽃 시장, 사진 스튜디오, 부두아르 세트, 미용실, 네일숍, 피팅룸 / 야구장 응원석, 축구장 관중석, e스포츠 경기장, 골프 연습장 · 그린, 펜싱장(스키 · 골프 · e스포츠 · 펜싱 옷이 설 자리) / 강의실, 캠퍼스 잔디밭, 대학 축제 부스. 세계 안 넷(세계의 극장 · 눈 언덕 · 꽃 시장 · 단장방 — 한 · 판타지 · 메카 글). 앞 단계 새 장소(동물 · 놀이공원 · 세계의 동물 정원 …)에 빠졌던 받침 upright(서서 움직일 자리 — 서기 · 걷기 · 기대기 자세가 막혀 있었다)를 채웠다(앉은 자리뿐인 밤 택시 · 관람차 곤돌라 · 스키 리프트 빼고).
- data/casual-tree.json — 필수 갈래 넓히기: 란제리풍은 사적인 방 · 촬영 세트(료칸 · 글램핑 텐트 · 스위트 발코니 · 창가 · 탈의실 · 피팅룸 · 부두아르 · 사진 스튜디오)와 스파 라운지 · 파우더룸 · 산장, 수영복은 물놀이 · 탈의실 · 피팅룸 · 촬영 세트 · 글램핑 호숫가, 역할극은 영화관 로비 · 볼링장 · 방탈출 · 테마 카페 · 꽃집 · 미용실 · 사진 스튜디오 · 응원석 · e스포츠 · 강의실 · 축제 부스 · 바 · 노래방, 게임 코스프레는 영화관 로비 · 방탈출 · 테마 카페 · PC방 · e스포츠 · 사진 스튜디오 · 축제 · 노래방 · 물놀이. 공중 · 거리(k_public · k_street) 자리엔 란제리풍 · 수영복을 안 둔다(outfit_rules 그대로).
- data/casual-tree.json — 하는 일 서른셋(영화 보기 · 공 굴리기 · 단서 찾기 · 자물쇠 · 서빙 · 게임 · 스케이트 · 리프트 · 썰매 · 파도 넘기 · 그림 감상 · 꽃 고르기 · 꽃다발 묶기 · 촬영 포즈 · 머리 손질 · 네일 · 옷 입어 보기 · 응원 · 골프 스윙 · 퍼팅 · 펜싱 인사 · 강의 필기 · 부스 호객 …), 있는 하는 일에 새 장소. 옷 열다섯(놀이공원 · 영화관 데이트룩, 응원 크롭 저지, 애프터 스키, 캠퍼스 바시티, 글램핑 니트, 래시가드 비키니(sporty), 골프 스코트, 피겨 연습복, 볼링 셔츠 원피스, 신부 준비 가운, 피겨 갈라 의상(costume mini_dress), 역할극 영화관 안내원(mini_dress) · 방탈출 진행자(tailored) · 헤어 스타일리스트(jumpsuit)) — 상표 · 실제 팀 · 학교 없이, 옷마다 start_median.
- data/casual-tree-v2.json — 새 장소 받침, 새 소품(없는 것만 — 3D 안경 · 볼링공 · 보드게임 카드 · 상자 · 열쇠 · 스케이트 · 방수 폰 파우치 · 스키 고글 · 핫초코 · 썰매 · 동물 귀 머리띠 · 응원 막대 · 응원 수건 · 깃발 · 꽃 양동이 · 반사판 · 축제 전단 · 골프채 …)과 동작(준비 · 하는 중 · 마무리, 두 손이면 grip), 있는 소품(카메라 · 꽃다발 · 책 · 컵 · 수건 · 튜브 · 드라이기 · 매니큐어 · 팝콘 · 솜사탕 …)에 새 자리, 어색한 조합 여섯(사람 많은 물가에 란제리풍 · 홈웨어 / 눈밭 · 골프장 · 캠퍼스에 수영복 · 란제리 · 목욕 · 홈웨어 / 눈밭 · 골프 · 펜싱 · 볼링에 드레스 · 휴양지 · 무대 차림 / 피팅룸 · 부두아르 · 발코니에 목욕 · 운동 · 작업 / 료칸 · 텐트 · 창가에 운동 · 작업 / 물 없는 방에 수영복).
- data/casual-tree.json cosplay — 게임 코스프레 장소에 테마 행사장 · 회전목마 · 퍼레이드 · 영화관 로비 · 방탈출 · 테마 카페 · PC방 · e스포츠 · 사진 스튜디오 · 대학 축제 · 노래방 · 보드게임 카페, 물가(swim_places)에 파도풀 · 슬라이드 착수장 · 풀 파티.
- lib/prompt-spec.js CASUAL.situations — 장소에서 생기는 상황 다섯(place_rx 로 그 장소에서만): 물보라(워터파크) · 눈발 속 반쯤 연 지퍼(스키 · 눈썰매) · 놀이기구 바람 · 응원석 물세례 · 드라이어 바람. 천은 비치지 않는다는 말 그대로. prompt.html · promptapi.html ?v prompt-spec 60.
- tools/casual-plan.cjs — 새 옷(표 옷의 start_median)도 쓴 옷의 가운데 값에서 시작(FRESH_ITEMS — 장소의 start_median 과 같은 꼴). 시험 계획에서 새 홈웨어 하나가 세계 안 칸마다 뽑혔다.
- data/casual-tree.json — 앞 단계 하는 일 글 고정물: 달콤한 간식(「stall」 → 종이 봉투) · 먹이 시간 구경(「rail」 → 우리 너머) — 놀이공원 · 세계의 동물 정원에 가판 · 난간이 없었다(tools/casual-tree.py audit).
- tests/casual-tree.cjs · casual-tree.py · casual-tree-v2.cjs · casual-tree-v2.py — 앞 단계 · 이번 단계를 따라 고침: 세계 안 시대 장소는 세계 안 묶음 열여섯 + 다른 묶음 여덟(스물넷), 마구간처럼 worlds_only 인 곳은 그 세계 글만, 동료 손 검사는 동료 표시를 뺀 버전1 표로, upright 없는 자리는 택시 · 관람차 · 리프트.

## 2026-11-23 · claude · 일상컷 동물 — 배경 동물 장소 · 돌봄 장면 · 놀이공원
- 사용자 「배경 동물 장소 · 돌봄 장면은 열고, 나머지는 동물 없음을 말로」 + 「놀이공원 장소도 같이」. 세계 그림의 말 금지는 그대로, 일상컷 돌봄 장면(말 손질)엔 말 한 마리가 나올 수 있다. 동물 의상은 다음 단계.
- data/casual-tree.json — 묶음 셋: animal 「동물 구경」(animals) · pet 「동물 돌봄」(companion) · amusement 「놀이공원」. 지금 현실 장소 스물(동물원 · 수족관 셋 · 고양이 · 강아지 카페 · 공원 연못 / 고양이 · 강아지 · 비둘기 한 마리 · 토끼 · 금붕어 · 말 손질 / 회전목마 · 대관람차 · 롤러코스터 광장 · 퍼레이드 · 간식 거리 · 밤의 놀이공원) + 세계 안 넷(worlds 글 — nation_menagerie 황실 사냥 정원 · 성의 동물 정원 · 유리 돔 생태관, nation_aquarium 연못 정자 · 수정 수족관 · 수족관 갑판, nation_stable 군영 · 성 마구간(삼국 · 판타지만), nation_fair 묘회 놀이마당 · 중세 축제 마당 · 정거장 놀이 갑판). 모두 start_median, 하는 일 열셋 + 이미 있는 하는 일에 새 장소.
- data/casual-tree-v2.json — 새 장소의 받침, 소품 자리(카메라 · 아이스크림 · 솜사탕 · 팝콘 · 아이스바 · 즉석 사진 · 컵 · 책 …), 어색한 조합 「동물 돌봄에 란제리풍 · 수영복 · 목욕 차림」.
- lib/casual-tree.js · lib/casual-tree-v2.js — animals(트리, 장소) · animalsAt(t, 장소)(장소나 그 묶음의 animals: true — 동물이 배경에 나오는 곳, 돌봄의 companion 과 따로)를 더해 내보냄. 공용 모듈이라 도시 · 삼국지 · 원소 · pkm 네 사본을 같이 고쳤다(game · book · myth 사본은 아직 옛것).
- lib/prompt-spec.js · lib/prompt-sam.js — 일상컷 끝 줄(긴 판 FIGURE · 짧은 판 · 칸 꼴): 보통 장소 「No animals or other creatures.」, 동물 구경 장소는 배경에만, 돌봄 장소는 한 사람 + 동물 한 마리(figureCompanion · creatures.companion). 글자 금지에 numbers. WORLD · SETTING 줄의 「no creatures」 는 FIGURE 줄로 옮겼다.
- tools/casual-plan.cjs — usageOf 가 start_median 장소를 쓴 장소의 가운데 값에서 시작. prompt.html · promptapi.html ?v prompt-spec 59 · casual-tree 2 · casual-tree-v2 12 · prompt-sam 58.

## 2026-11-23 · claude · 역할극 · 무대·판타지 · 할로윈 — 역할(콘셉트) × 재단
- 사용자 「코스튬 의상들도 같이 이런식으로」 · 「남은 2단계 작업 먼저 하고」. 옷 하나에 역할과 재단이 묶여 있어 같은 역할은 늘 같은 실루엣이었다. 네 공방 같이.
- data/casual-tree.json — roleplay · costume · halloween 계열에 classes(재단 갈래 10: 미니 드레스 · 보디수트 · 크롭 투피스 · 코르셋 · 레오타드 — 게임 코스프레 재단 — + 슬릿 가운 · 테일러드 셋업 · 점프수트 · 케이프 겹침 · 조형 보디스), 지금 옷마다 cls(옷 글로 가름), 역할 · 콘셉트마다 아직 없는 재단 둘(그 계열에서 덜 쓴 재단부터 — 역할은 색 · 휘장 · 소품 글로, 실제 휘장 · 상표 없음). 역할극 36 → 108, 무대·판타지 19 → 57, 할로윈 16 → 48.
- 고르기는 1단계(수영복 · 란제리)와 같은 공용 모듈 classLean — 덜 쓴 재단의 옷 먼저, 새 재단은 쓴 재단들의 가운데 값에서 시작.

## 2026-11-23 · claude · 수영복 · 란제리 실루엣 갈래 — 갈래 열셋씩 · 화보 · 런웨이 옷 · 덜 쓴 갈래 먼저
- 사용자 「같은 필수갈래에서는 의상들 실루엣이 거의 다 비슷 … 수영복이나 란제리쪽이 부족」 → 「1,2번 같이 하는데 … 패션쇼나 패션잡지에 실릴만한 느낌」 → 「1단계부터 진행해주고 덜 쓴 것 먼저로 섞어줘. 화보쪽을 더 자주나오게 할 필요는 없어」. 네 공방 같이.
- data/casual-tree.json — swimwear · lingerie 계열에 classes(갈래 표)와 옷마다 cls. 수영복 갈래 13(비키니 · 원피스 · 컷아웃/모노키니 · 스포티 · 레트로 핀업 · 덮개 겹침 · 조형 · 드레이프 · 스트래피 케이지 · 하드웨어 · 다이브 하이넥 · 쿠튀르 장식 · 리조트 런웨이), 란제리 갈래 13(브라렛 세트 · 코르셋/뷔스티에 · 보디수트/테디 · 슬립/슈미즈/베이비돌 · 가터 · 로브 겹침 · 겉옷처럼 입는 란제리 · 하네스 구조 · 시스루 겹침 · 쿠튀르 코르셋 · 빈티지 부두아르 · 미니멀 모노크롬 · 주얼 부두아르). 새 옷 — 수영복 37 · 란제리 34(상의 · 하의 · 한 벌 · 디테일을 갈래마다 엇갈려 짬, 시스루는 불투명 안감). 수영복 23 → 60, 란제리 29 → 63.
- lib/casual-tree-v2.js — itemClass · classLean(후보 옷 가운데 덜 쓴 갈래의 옷만, 새 갈래는 쓴 갈래들의 가운데 값에서 시작 — 새 갈래만 연달아 나오지 않게).
- tools/casual-plan.cjs — 옷 고르기 전에 classLean. ?v casual-tree-v2 11. 기록으로 본 다음 갈래 — 수영복 하드웨어(12번) · 란제리 가터(6번), 새 갈래는 가운데 값(22 · 24)에서 섞임.

## 2026-11-23 · claude · 일상컷 자세 — 기도꼴 · 쉿 줄이기, 가까운 컷에 허리 위, 가슴 위 · 허리 위 추천 열
- 사용자 「무릎꿇고 기도하는 장면이나, 손으로 쉿 하는 포즈가 자주 나오는 기분」 → 원인(조건 없는 추천이 거의 모든 칸 후보라 「덜 쓴 것 먼저」 로도 안 눌림 — 기록에서 평균의 1.4 ~ 2.1 배, 필수 컷은 후보가 좁아 몰림, 가까운 컷 규칙이 얼굴 클로즈업 여섯에 몰림) → 「1,2,3 은 해주고, 4번은 자세도 늘리고 클로즈업을 가슴 위 아니면 허리 위까지해서 같이 묶는」. 네 공방 같이.
- lib/casual-tree-v2.js — presetBreadth(시대 × 장소 가운데 그 추천이 되는 몫) · presetBias(log2(몫 / 가운데 값), -1 ~ 1.5) · presetOnce(표 preset_once).
- data/casual-tree-v2.json — preset_once [clasp_low · kneel_clasp · shush_close](한 캐릭터 한 장까지). 손 clasp_both 「가슴 앞에 두 손 모으기」 → 「허리 앞 깍지」(zone waist), kneel_clasp 손 → 한 손 무릎 위(lap · natural — 기도로 읽혔다, 한 손 동작은 양쪽에 같이 못 쓴다). 조건 없는 가슴 위 · 허리 위 추천 열(collarbone_chest · cheek_hip_waist · wave_waist · thumbs_chest · crossed_tilt_waist · behind_head_chest · hair_hip_waist · reach_chest · strap_chest(어깨끈 옷) · collar_waist(깃 옷)).
- tools/casual-plan.cjs — 자세 추천 무게에 2^-presetBias, preset_once 는 묶음 · 다른 세계 · 옛 컷에 있으면 후보에서 빼고 check 도 잡음, 가까운 컷(NEAR)에 허리 위. ?v casual-tree-v2 10.
- 조조 · 손권 · 관우 세 세계 씨앗 여섯(378컷) — 세 추천 비율: 기록 7.0% → 무게만 4.0%(한 캐릭터 최대 3장) → 무게 + 한 장 제한 2.6%(최대 1장), 새 추천 38컷, 묶음 규칙 오류 0.

## 2026-11-23 · claude · 일상컷 옷 꾸밈 — 같은 옷도 소재 · 입은 모양 · 핏 · 겹쳐 입기 · 장신구로
- 사용자 「같은 의상이라도 색상말고 다른 방법으로 다양화를 할 수는 없을까?」 → 「1,3,4,5,6번까지해서 공통으로 해줘」. 같은 옷 열쇠는 색 · 데니어 · 노출만 달라 같은 옷으로 보였다. 네 공방(도시 · 삼국지 · 원소 · 포켓몬) 같이.
- data/casual-tree-v2.json — 표 outfit_style: 축 다섯(소재 16 · 입은 모양 8 · 핏 · 길이 7 · 겹쳐 입기 10 · 장신구 15), 축마다 몫(rate)과 이미 정해진 옷이면 안 얹는 말(clash), 꾸밈마다 옷 계열 · 프레이밍 · 옷 글에 있어야 할 말(needs) · 부딪히는 말(clash) · 추운 철에만(warm). 노출을 늘리는 꾸밈(어깨 내리기 · 단추 풀기)은 노출 축과 겹쳐 넣지 않았다.
- lib/casual-tree-v2.js — styleOpts · styleText · spreadStyles(묶음 + 앞 기록에서 덜 쓴 것부터, 게임 코스프레 · 자유 설계 · 직접 쓴 옷 글은 안 꾸밈). scene.ostyle = { 축: 열쇠 }.
- tools/casual-plan.cjs — 고개 좌우 다음에 spreadStyles. lib/prompt-sam.js — Outfit 줄에 「styled with …」, SCENE_V2 에 ostyle. ?v — casual-tree-v2 9 · prompt-sam 57(prompt.html · promptapi.html).
- 조조 세 세계 씨앗 11 — 30컷 가운데 18컷에 꾸밈.

## 2026-11-21 · gpt · 장보 그림 27장 등록
- 세계컷은 삼국시대 4번 · 중세 판타지 1번 · 메카 1번으로 확정했다. 세계별 일상컷 7장과 정원사 컷 90번을 덧붙였다.
- `data/img.json`과 `data/casual-index.json`에 그림 27장과 일상컷 24행을 추가했다.
- 자동 등록의 일상컷 색인이 열린 셋째 그림 저장소를 읽도록 등록 워크플로를 수정했다.

## 2026-11-20 · claude · 일상컷 고개 · 몸 좌우 — 몸 · 고개 · 시선을 따로, 묶음 안에 좌우를 나눔
- 사용자 「도시공방 경복궁 사이버펑크야. 고치려면 공통으로 고쳐줘」. GPT 검토 — 일상컷 시선은 정해도 고개 좌우를 안 적어 모델이 참고 그림 각도를 그대로 따라 컷마다 같은 각도였다. 네 공방 같이 고침.
- lib/casual-tree-v2.js — turns · turnText · spreadTurns 추가(scene.turn = 코끝이 향하는 화면 쪽 front · left · right). 몸 · 고개를 따로 적고 「각도는 이 줄을 따르고 붙인 그림을 따르지 않는다」 한 줄. 옆모습에서 두 손 쓰임이 같으면 turn 쪽을 본다.
- 계획기 — 분위기 단계 끝에 spreadTurns 로 묶음 안 좌우를 고르게 나눔(자유 설계 칸 빼고). 조립부 COMPOSITION 줄이 turnText 를 씀, SCENE_V2 에 turn. ?v= 올림.

## 2026-11-20 · gpt · 비의 그림 27장 등록
- 세계컷은 삼국시대 4번 · 중세 판타지 3번 · 메카 4번을 사용했다. 세 세계마다 일상컷 7장과 수선 재봉사 컷 90번을 더했다.
- `data/img.json`에 셋째 그림 저장소의 기본 화풍 파일 27개를 등록했다. 생성과 검수 기록은 `records/비의/`에 담았다.

## 2026-11-20 · gpt · 변씨 그림 27장 등록
- 변씨 세계컷은 삼국시대 4번 · 중세 판타지 2번 · 메카 3번을 사용했다. 세계마다 일상컷 7장과 무용 학원 원장 직업컷 90번을 더했다.
- `data/img.json`에 셋째 그림 저장소의 변씨 파일 27개를 등록했다. 컷별 생성 정보와 검수 결과는 `records/변씨/`에 담았다.

## 2026-11-20 · claude · core v7 — 얼굴 낱말에서 크기 말을 빼고 모양 · 방향만
- 사용자 「이건 공통적으로 손볼 부분 같긴한데」 → 「이건 지금 고치자」 → 「옮겨주고」. style-atelier core/v7 — VOCAB_EN 얼굴 낱말(face_shape · eyes · brows · nose · lips 스물다섯)과 FACE_DESIGN.eye_size 에서 크기 말을 빼고, 이목구비 크기는 자연스러운 범위 · 차이는 눈꼬리 · 눈썹 곡선 · 입꼬리 · 턱선으로(예: square_soft · broad_soft · wide_smile · round_large). 도시 공방 해치 스팀펑크 시험에서 각진 얼굴 · 넓은 코 · 넓은 입 · 긴 아몬드 눈이 겹쳐 넓적하게 나왔다. 열쇠는 그대로 — 이 공방 lib/ 끝 core 블록을 node core/sync.cjs 로 v7 로 옮겼다(블록은 손으로 고치지 않는다). 이미 그린 그림은 그대로.

## 2026-11-20 · claude · 자세별 구도 제한 풀기 — 엎드리기 추천 · 카메라 높이 · 가슴 위 뒤 3/4
- 사용자 「엎드린 자세는 위에서 찍은거 밖에 안나오는거 같던데」 → 「구도제한 다 풀어주고, 다른 공방도 같이 적용해줘」. 엎드리기 추천이 「전신 · 정면」 하나라 세로 화면에서 늘 위에서 찍혔다.  
  data/casual-tree-v2.json — 엎드리기 추천 더함: lie_front_face(바닥 높이 · 가슴 위 · 얼굴 정면) · lie_front_side(바닥 높이 · 환경 컷 · 옆모습). 카메라 floor(바닥 높이)는 서기 · 걷기도 받고(서면 올려다본다) 누운 자세 말을 더했다, top(바로 위에서)은 앉기 · 무릎 꿇기도 받는다. 쪼그려 앉기는 가슴 위 컷도.  
  data/casual-tree.json — frame_rules.chest_up 의 no_orients 에서 뒤 3/4(rear_3q · three_quarter_back)을 뺐다(어깨 너머로 돌아보는 가슴 위 컷). 등 돌림 · 뒤 · 걸어가는 뒷모습은 그대로 막는다. tests/casual-tree.cjs 단언을 새 규칙으로.

## 2026-11-19 · claude · 세계컷 GPT 설계 — 얼굴 칸 여덟(우리와 다르게 · 두 장도 다르게)
- 사용자 「같아도 되고 달라도 된다고 했더니 거의 같게 그리는거 같아 … gpt 세계컷에 얼굴까지 우리거랑 다르게 … GPT A랑 B가 또 다르게」 → 「Face 쪽은 다 다르게로 하자」 → 「응 진행해줘」
- lib/prompt-sam.js — 칸 채우기 틀의 Face 줄을 칸 여덟으로([IMPRESSION] · [SKIN TONE] · [FACE SHAPE] · [EYE SHAPE] · [EYE COLOUR] · [BROWS] · [NOSE] · [LIPS]), 주문에 칸마다 우리 목록(FACE_DESIGN 인상 · 피부, VOCAB_EN 얼굴형 · 눈 · 눈 색 · 눈썹 · 코 · 입 — 우리 것 · wide_smile 뺌)
- worldFillErrors — 목록 밖 · 고친 글 · 빈 칸이면 오류, other 와 칸마다 같으면 오류(헤어스타일 · 실루엣처럼). 칸 찾기를 한 표(slotTable · slotRe)로 묶었다. worldFillFace 내보냄
- lib/prompt-spec.js WORLD_FREE.fill.face · two · free(표정 줄만 자유) · msg. 안내 IMAGE_RULES · 묶음 차례표 · free-brief · api25 스킬 · world-fill-check 머리. 검사 prompt-v2 · api-draw. ?v= prompt-spec 58 · prompt-sam 55

## 2026-11-19 · claude · 마량 — 백미를 머리색에 맞춤(B안 · 새하얀 머리)
- 사용자 「마량은 너무 백미에 집중되어서 만들때마다 케릭터가 너무 튀네」 → A안 · B안 무협 시험 한 장씩(기본 화풍 · 2.6) → 「b로 하자. 하얀색으로」
- data/sam-design.json 마량 — 머리 indigo → snow_white, 이름 줄 「marked by white eyebrows」 뺌, 전설 줄 「striking white eyebrows」 → 「pale snow-white eyebrows that match her hair」, 요약 「새하얀 머리 · 머리와 같은 흰 눈썹」
- 시험 그림에서 흰 눈썹이 은백 머리에 묻혀 얼굴이 다른 장수와 같은 결로 나왔다. 일상컷 90번 직업(눈썹 화장사)과 시험 그림 올리기는 아직

## 2026-11-19 · claude · 칸 채우기 검사 말을 낱말 표로 — tests/words.cjs 통과
- 같은 날 넣은 칸 채우기 검사(worldFillErrors · freeFillErrors)의 한글 오류 말이 조립부 코드에 박혀 tests/words.cjs 가 깨져 있었다(원소 근본 B 묶음 검사에서 드러남)
- 말은 lib/prompt-spec.js 의 GPT 설계 주문 표(msg)로 옮기고 조립부는 FM(열쇠)로 읽는다 — 글은 그대로라 검사 · 도구 출력은 같다. ?v= 올림

## 2026-11-19 · claude · 도감 「그림 없는 것만」 — 고른 화풍 안에서
- 사용자 「선택한 화풍 내에서 없는걸 찾는게 아니라 전체 이미지에서 찾는것 같아」 → 「응 그렇게 고쳐줘」 — 전엔 어느 화풍에든 그림이 있으면 빠졌다
- dex.html — 그림 있는 것만 · 그림 없는 것만을 고른 화풍의 세계 그림으로(세계를 고르면 그 세계 그림, 일상컷만 있으면 없는 것), 줄의 빈 칸 표시 data-art 도 같은 기준(worldArt)
- tests/screen.cjs — 기대값을 기본 화풍 세계 그림 기준(noWorldArt)으로. ESM_DIR(preact) · CHROMIUM_PATH 로 ONLY=dex 통과

## 2026-11-19 · claude · 머리색 다시 나누기 — 기본 화풍 그림 없는 240명
- 사용자 「지금 기본화풍 없는 그림 위주로 분배해줘. 기본화풍 있는 그림 중에 겹치는 색 있는 케릭터 위주로」 → 「7명도 바꿔줘」(다른 화풍 그림이 있는 마량 · 비의 · 등애 · 견씨 · 주태 · 사마휘 · 고순 포함)
- data/sam-design.json — 238명 머리색을 61가지에서 다시 골랐다(2명은 그대로). 새 색 16가지는 7명씩 모두 그림 없는 장수에게, 전체 370명이 색마다 4~7명, 그림 있는 130명과 많이 겹치던 색(칠흑 · 바이올렛 등)부터 덜었다
- 같은 세력 안 같은 색 최대 4 · 같은 머리+눈 조합 최대 2. 요약 글의 「○○ 머리」(236명) · look.color_note 도 고쳤다. 고르는 식은 tools/batches/2026-11-18-rehair61.py
- 기본 화풍 그림이 있는 130명(확정 16명 포함)은 그대로. tests/casual-plan.cjs 의 분홍 머리 예는 엄안 → 하후연(그림 있는 장수)

## 2026-11-19 · claude · 머리색 45 → 61가지 — 밝고 선명한 색 16
- 사용자 「머리색 더 다양하게 넣어주고」 — 조조 메카 2.6(kr_drawn_rim_dewy) vivid purple 시험이 자연스러워서
- lib/look-spec.js VOCAB_EN.hair_color 에 vivid_purple · scarlet · tangerine · sunflower · lime · turquoise · electric_blue · cobalt · fuchsia · hot_pink · coral_pink · amethyst · peach · snow_white · ombre_pink · ombre_violet
- tools/port-look-spec.cjs EXTRA 에도 적었다(2026-11-04 넓힌 16가지도 — 그땐 look-spec.js 에만 있었다). 일상컷 색상 갈래 읽기(hueRx)는 그대로 다 읽힌다. look-spec ?v=10
- 설계표 분배(기본 화풍 그림 없는 장수)는 아직 — 사용자 확인 뒤

## 2026-11-19 · claude · 그림 저장소 셋째 sam-atelier-img-3 연결 — 둘째는 닫힘
- 사용자 「원소랑 삼국지 이미지 저장소 3번 다 만들어놨으니 연결도 시켜줘」 — sam-atelier-img-2 가 GitHub 크기 약 1.08 GB 로 찼다
- sam-atelier-img-3 에 README · .nojekyll · 썸네일 워크플로(img-2 와 같은 꼴, 크기 경고는 img-4 를 가리킨다)
- lib/img.js BASES · tools/register-images.py SHARDS(EXTRA_DIRS img-3) · 그림 등록 워크플로(img-repo-3 받기 · img-3 잇기) · tools/img-repos.cjs(OPEN = img-3) · tools/casual-check.py · tools/casual-plan.cjs COSPLAY_REPOS · .gitignore
- 검사 tests/register-images.py · casual-plan · api-draw(열린 저장소 = 셋째), 문서 IMAGE_RULES 저장소 표 · AGENTS · README · IMAGE_AUTOMATION · api25 스킬. img.js ?v=3

## 2026-11-18 · claude · 세계컷 GPT 설계 — 체형 칸 · 피부색 허용
- 사용자 「피부랑 체형까지는 바꿈 허용해줘」 → 「응 A로 진행해줘」(우리 체형 목록 안에서만)
- 칸 채우기 틀의 우리 체형 글(Body and hair 줄 「… build」)을 [BUILD: …] 칸으로 — 주문에 우리 체형 목록(VOCAB_EN.body 전부 + build)을 싣고 하나를 글 그대로, 우리 것 그대로도 된다
- Face 줄의 피부색은 바꿔도 된다고 주문에 적었다(피부 마감 · 빛 · Avoid 줄은 화풍이라 그대로)
- 검사 worldFillErrors · tools/world-fill-check.cjs — 목록 밖 · 고친 체형 글은 걸린다. 안내 글 · 검사 글 함께

## 2026-11-18 · claude · 세계컷 GPT 설계 — 칸 채우기(우리 설계 지시문 + 헤어스타일 · 실루엣 칸)
- 사용자 2026-11-18 「세계컷은 gpt한테 너무 위임하면 안되겠다」 → 「크게는 우리거를 따르는데, 헤어스타일, 의상은 무조건 다르게. 나머지는 같아도되고, 달라도되고 … 의상만 우리 실루엣 안에서만 고르게하고」 → 「응 이대로 진행해줘」. 전엔 GPT 가 주문을 읽고 지시문을 새로 써서 고정 칸이 빠지거나(화풍 덧줄) 안 적은 칸(빛 · 자세)을 제 마음대로 채웠다.
- lib/prompt-sam.js buildWorldFree — 머리말(WORLD_FREE.fill) + 우리 설계 지시문(build, 그 화풍 판의 꼴 그대로)에서 우리 헤어스타일 글 → [HAIRSTYLE: …], 우리 실루엣 글 → [COSTUME SILHOUETTE: …](역할 목록에서 우리 것 뺀 글 그대로), 실루엣 뒤 Design idea: …, 자세 줄 뒤 Stance and hands · Setting detail(넣거나 지운다). 얼굴 · 표정 줄은 고쳐도 되고 나머지 줄은 글자 그대로. 장수 222 × 세계 3 × 판 둘(칸 꼴 · 줄 꼴) 2,220 틀 모두 칸이 제자리.
- worldFillErrors · worldFillPicks — 칸 밖 줄 바뀜 · 줄 빠짐 · 줄 더함 · 우리와 같은 헤어스타일 · 목록 밖 실루엣 · SUMMARY 없음 · (다른 장과) 같은 헤어스타일 · 실루엣. tools/world-fill-check.cjs(세션이 돌린다), tools/api-draw.cjs free 는 틀을 안 지킨 글을 그리지 않고 SUMMARY 줄은 떼고 그린다(--other 로 다른 장과도). 같은 날 앞서 넣은 A안 · B안(목록 밖 외곽) · 「얼굴은 우리와 다르게」 · 주문의 고정 칸 나열은 이것으로 바뀌었다(buildWorldFreeOld 로 남김).
- free-brief 부탁 글 · 묶음 안내 · api25 스킬 · IMAGE_RULES 1절 · tests/prompt-v2.cjs · tests/api-draw.cjs 를 칸 채우기로.

## 2026-11-18 · claude · 세계컷 GPT 주문 — 몸 방향 고정(3/4)
- 사용자 2026-11-18 관은병 메카 「자세도 정면을 보는 자세로만 나오던데 … 우리는 약간 옆으로 튼 자세잖아」 → 「추천대로해줘」. 주문엔 자세가 자유였고 몸 방향 말이 없었으며, B안의 「steady pose」 가 정면으로 밀었다(4번 「Stable frontal stance」).
- WORLD_FREE.pose — 「Pose (body direction fixed — ours)」: 우리 설계와 같은 몸 방향(살짝 틀어 약 3/4, 얼굴은 보는 쪽, 정면으로 딱 서지 않게)만 고정, 다리 · 손 · 몸짓은 맡은 쪽. B안 문구는 「역할이 드러나는 자세, 몸 방향은 Pose 줄대로」.

## 2026-11-18 · claude · 세계컷 GPT 주문에 화풍 덧줄(피부 마감 · 빛 · Avoid)
- 사용자 2026-11-18 관은병 메카 GPT 설계 3 · 4 「화풍까지 건든거 같아」 → 「응 고쳐주고」. GPT 는 주문의 Style 줄을 그대로 옮겼다 — 주문(buildWorldFree)이 화풍 문단만 싣고(shortStyle) 화풍 판의 덧줄(worldStyleAfter 피부 마감 · worldLight 빛 · avoid)을 빼서, 물광 피부 · 림 라이트 없이 나왔고 B안은 장면 빛을 스스로 「planetary daylight」 로 정했다.
- Style (fixed) 뒤에 Skin finish (fixed — ours) · Light (fixed — ours — 배경은 바뀌어도 그녀를 비추는 빛은 그대로) · Avoid (fixed) — 덧줄이 있는 판만(삼국지 기본 kr_drawn_rim_dewy, 원소 kr_promo_hikey_oil · mmorpg_cg · bright_2d_oil).

## 2026-11-18 · claude · 세계컷 GPT 설계 3단계 — 설계 요약 기록 · 비슷한 등록작 피하기
- 사용자 2026-11-18 「응 허용하고 이순서대로 진행해줘」 — 세계컷 GPT 설계안 3단계: 설계 요약 기록 · 비슷한 등록작 피하기.
- 주문(WORLD_FREE / FREE_DESIGN .summary)에 「지시문 첫 줄 SUMMARY: 얼굴 윤곽 · 눈매와 눈썹 · 표정 · 머리 외곽 · 의상(장갑) 큰 형태」, 기록 generation.summary(묶음 안내).
- tools/design-near.cjs — 이 장수 · 세계의 우리 설계(lib/prompt-sam.js designKeys · designSummary — 얼굴형 · 눈 · 눈썹 · 표정 · 머리 · 실루엣)와 등록된 다른 장수의 그 세계 대표컷을 견준다(우리 설계는 같은 칸 수, GPT 설계는 기록 요약 낱말 겹침), 점수 3 이상 셋을 주문의 「Registered designs closest to ours」 줄로. tools/api-draw.cjs(brief · free — free 는 SUMMARY 줄을 generation.summary 로) · free-brief.cjs · prompt-pack.cjs 가 넣는다. tests/design-near.cjs.

## 2026-11-18 · claude · 세계컷 GPT 설계 2단계 — B안(역할 · 기능 출발, 목록 밖 외곽 허용)
- 사용자 2026-11-18 「응 허용하고 이순서대로 진행해줘」 — 세계컷 GPT 설계안 2단계: 둘째 GPT 설계(-gpt2)는 B안 — 목록 밖 외곽 허용.
- lib/prompt-spec.js WORLD_FREE.second → 「Costume — Design B」: 지위(rankWord — 군주 · 무장 · 책사 · 문관)와 이 세계에서 맡은 역할을 먼저, 그에 맞는 외곽(목록 밖도), 어깨 너비 · 허리선 · 하체 외곽 가운데 하나는 A안과 다르게, 역할은 의상 구조 · 무기 · 장비 배치 · 배경 건축이나 빛 단서 하나로, 메카는 단단한 전신 장갑 안에서 견갑 · 허리 갑편 · 하체 외곽을 새로(secondMecha). free 줄 — 의상은 고정이 아니라 A · B 안을 따른다.
- tools/api-draw.cjs 기록 generation.plan(gpt1 A · gpt2 B). 묶음 안내 · free-brief 부탁 글 · api25 스킬 · IMAGE_RULES 1절을 A · B 안으로. B안의 목록 밖 외곽은 실루엣 나누기에 세지 않는다. tests/prompt-v2.cjs 주문 검사를 새 글로.

## 2026-11-18 · claude · 세계컷 GPT 설계 1단계 — A안 문구 · 우리 설계와 얼굴 · 외곽 대조
- 사용자 2026-11-18 「응 허용하고 이순서대로 진행해줘」 — 세계컷 GPT 설계안(A: 지정 실루엣에서 소재 · 상징을 의상 구조로, B: 역할 · 기능에서 출발해 목록 밖 외곽도) 1단계.
- lib/prompt-spec.js WORLD_FREE.costume — 「Design A, your first design」: 고사 · 상징의 시각 특징 하나를 겹침 · 단면 · 절개 · 여밈 · 장갑판 배열에(무늬 · 떨어진 장신구 말고), 전신에서 먼저 읽히는 윤곽을 지시문에 적는다.
- WORLD_FREE.ours · check — 우리 설계 두 장의 얼굴형 · 눈 · 눈썹 · 머리 · 앞머리(lib/prompt-sam.js oursLook, 설계표 외형)를 적고 GPT 설계는 그와도 서로도 다른 얼굴 인상 · 머리 외곽을(턱 · 광대 윤곽 · 눈매 · 눈썹 · 기본 표정 · 머리 외곽부터, 점 · 장신구는 보조). 마지막 줄 — 색 · 배경을 가려도 구분되게 대조하고 겹치면 다시 고른다.

## 2026-11-18 · claude · 일상컷 소품 · 장신구를 시대 · 세계에 맞게 — 중국 골동품 막기
- 사용자 2026-11-18 「삼국지 같은 경우 중세의 현재인데 중국식 술잔이나 물건들이 나오던데」 → 「추천소품도 시대 장소에 맞게 바꿔줘」. 원인: CHARACTER · WARDROBE 의 「Her Three Kingdoms identity shows ONLY as a small accessory …」 · DESIGN 의 고사와 진영 색(white jade …) · PROP 의 고사 물건이 세계 · 시대와 상관없이 중국 물건을 불렀다(판타지 「지금 현실」 540 컷 중 177 컷의 DESIGN 줄에 jade).
- lib/prompt-sam.js buildCasual(모든 판 — 줄 꼴 · 칸 꼴 · 짧은 판 · 자연판) 끝에 eraObjects — 판타지 · 메카 세계는 「Three Kingdoms identity」 → 「medieval-fantasy · mecha-world identity」, 지금 현실(어느 세계든) · 판타지 세계 안 · 메카 세계 안 컷엔 DESIGN 다음에 OBJECTS 줄(장신구 · PROP 물건은 그 시대 · 그 세계의 꼴, 옥 조각 · 자기 술잔 · 청동기 · 종이 등 같은 중국 골동품 없음)과 DESIGN 의 재질 낱말(white jade · jade green)을 색 이름으로. 삼국지 세계 안 · 역사의 자리 · 게임 코스프레 컷은 그대로.
- 단계 동작 영어 문장의 관사 겹침 고침 — 「the open {prop}」 꼴이 소품 이름의 a · an 과 겹쳐 「rests the open a red oil-paper umbrella」 가 됐다(잔 · 우산 · 부채 · 매니큐어 · 기름종이 우산).

## 2026-11-18 · claude · 일상컷 새 소품(E) — 시대 · 장소 · 단계 동작
- 새 소품(E) — 비눗방울 막대 · 고무 오리 · 솜사탕 · 즉석 사진 · 아이스바 · 시트 마스크 · 매니큐어 · 드라이기 · 샤워볼 · 물총 · 팝콘 통 · 수박 한 조각 · 우쿨렐레 · 털실 뭉치 · 연(이미 있으면 그대로). 소품마다 시대(현대 물건은 지금 · 현재 쪽 시대만 — 세계 안 · 무대 · 환상에선 안 나온다)와 장소, 단계 동작 둘씩(예: 즉석 사진 — 빛에 비춰 보기 / 앨범에 끼우기).
- tests/casual-plan.cjs — 데니어 비율 표본 하한 「10 초과」 → 「10 이상」(주석의 하한 10, 무작위 차례가 바뀌어 딱 10 이 나왔다).

## 2026-11-18 · claude · 일상컷 자세 쏠림 줄이기(C) · 순간(D)
- 추천 자세 열다섯 더(C) — 의자에 앉아 위에서 본 3/4 · 어깨 너머로 돌아보기(의자 · 옆으로 걸터앉기 · 한쪽 무릎) · 바닥 높이 카메라 · 엎드려 바로 위에서 · 기대 누워 발치에서 · 옆모습 쪼그려 앉기 · 난간에 기대 하늘 보기 · 옆모습 걷기 아래에서 · 탁자에 기대 위에서 · 옆으로 누워 눈높이 · 무릎 꿇고 옆모습 아래에서 등.
- 순간(D) — 표 moments 스물다섯(노출과 상관없는 작은 사건: 머리 위 거품 · 어깨에 붙은 거품 · 김 서린 거울 손자국 · 속눈썹 물방울 · 볼의 밀가루 · 코끝 생크림 · 눈송이 · 입김 · 꽃잎 · 낙엽 · 색종이 · 비눗방울 · 잠 머리 · 귀에 꽂은 연필 · 보안경 …). 장소 특징 · 목욕 장소 · 프레이밍(보여야 하는 부위) · 얼굴이 보이는 컷 · 날씨 · 시간대 조건, 손을 쓰는 순간은 없다. lib/casual-tree-v2.js moments · momentOk, extras().moment → 지시문 「Small moment: ….」. 계획기가 일반 컷 몇 장(자유 설계 · 상황 · 코스프레 빼고)에 덜 쓴 것 하나.
- tools/casual-plan.cjs — 자세 추천 무게에 자세 · 몸 방향 · 카메라 짝 횟수(전체 + 묶음), 「서기 · 정면쪽 · 눈높이」 추천은 반. momentize(한 묶음 둘까지). 게임 코스프레 장소 견주기를 양쪽 같게(코스프레는 코스프레끼리 — 일반 컷만 코스프레 컷 장소에 걸렸다).

## 2026-11-18 · claude · 일상컷 시간대 · 빛(A · B · G) — 늘 고르기 · 전체 기록 비율 · 빛 모습
- 시간대 다섯 더 — 새벽 · 오전 · 흐린 낮(하늘 · 창) · 낮 실내 · 형광등(창 없는 실내도 등불 말고 고를 것이 있다). 날씨와 짝(weather_times)도 더했다.
- lib/casual-tree-v2.js ambience — 시간대는 늘 고른다(전엔 0.7 · 창 없는 실내 0.3 이라 절반이 비었다). 덜 쓴 값은 같은 묶음 횟수 + 전체 기록 비율(opts.global, 0 ~ 1)로(묶음 안만 봐서 전체로는 등불 · 밤이 72% 였다).
- 빛 모습(G) — 표 ambience.looks(시간대 × 장소 특징 · 날씨, 첫 맞는 줄)를 extras().look 으로, 지시문의 「Time of day: …; <빛 모습>.」(예: 아침 창빛 · 비에 젖은 바닥 반사 · 물에서 튀는 빛 · 땅거미 첫 불빛).
- 자유 설계 칸에도 계획기가 고른 시간대 한 줄 「Time of day (fixed): … — set your scene at this time.」(사용자 2026-11-18 A · B · G).
- tools/casual-plan.cjs — sceneUsage 가 시간대 · 빛 · 날씨를 세고 ambient 가 비율을 global 로 넘긴다.

## 2026-11-18 · claude · 일상컷 행동 단계(F) — 소품 동작에 준비 · 하는 중 · 마무리
- data/casual-tree-v2.json prop_uses 에 단계 동작 78(stage · stage_ko — 공통 소품에 더해 연 · 바둑판 · 벼루 · 고쟁 · 향 · 깃털 부채 · 기름종이 우산 · 노트북). 단계마다 손 수 · 손 자리 · 받는 자세가 다르다 — 예 연: 무릎 꿇고 꼬리 묶기 / 서서 바람에 띄우기 / 앉아서 연줄 매듭 풀기. 사용자 2026-11-18 「F부터 진행해줘」.
- tools/casual-plan.cjs — 소품 동작 무게에 동작 횟수(sceneUsage use)를 더하고, 단계 동작은 1.3 배 · 단계 없는 hold 는 0.8 배(useWeight).

## 2026-11-18 · claude · 목록 도감에 진 탭 · 군웅록 진 막사의 가운데 사마의
- 사용자 「군웅록 기준이면 진 탭을 따로 만드는게 맞는거 같아. 요즘 코에이 삼국지나 무쌍도 다 그쪽으로 가는 추세이고. 그렇게 해서 군주를 보통 사마의가 하던데」.
- lib/tianxia-core.js — `dexKey(src, g)`: 목록 도감의 세력 줄 열쇠. 군웅록 이력(옛 이력 → 이력 고침 표 → 공방 장수의 `extra.career`)의 마지막이 진이면 `jin`, 아니면 위 · 촉 · 오 · 군웅의 무리. 지도(`tianxia.js` 의 얼굴 · 「목록으로 보기」 길)와 도감이 같이 쓴다 — 지도의 군웅록 진 막사와 도감의 진 탭은 같은 15명(검사로 묶었다).
- dex.html — 위 · 촉 · 오 다음에 진 탭(도장 晉 · 지도의 진 색). 설계표 세력(wei)은 그대로라 옛 게임 · 새 판 카드는 바뀌지 않는다. 위 86 → 72, 촉 66 → 65(나헌 — 진에 항복해 진의 장수가 됨). 도감은 이제 군웅록 이력 · 이력 고침 표도 읽는다.
- data/draft2-factions.json `dex` 에 jin. data/tianxia.json `mx.lords` 진 → 사마의(전엔 첫 군주 사마염) · `lordsWhy`. data/sam-design.json 위관 · 사마망 `extra.career` [조위, 진](둘 다 진 건국 뒤 사공 · 태보, 의양왕 · 사도 — 군웅록 진 막사에 든다).
- tests/tianxia-core.cjs — 진 가운데 사마의 · dexKey 와 군웅록 진 막사가 모두 같다. tests/screen.cjs — 세력 줄에 jin, 위 · 촉 줄 인원은 dexKey 로.

## 2026-11-18 · claude · 목록 도감 — 탭 · 목록 · 바탕을 세력색으로
- 사용자 「도감 목록보기할 때, 탭색이랑 목록색, 바탕색을 다 본인 세력색으로 표시해줘」.
- dex.html — 세력색은 지도와 같은 `data/draft2-factions.json` 의 색(못 받으면 지도의 기본색). `data/draft2-factions.json` 에 새 칸 `dex` — 목록의 세력 줄 열쇠 → 지도 세력 열쇠(위 조위 · 촉 촉한 · 오 동오 · 동탁군 동탁 · 여포군 여포 · 원소군 원소 · 원술군 원술 · 공손찬군 공손찬 · 형주 유표 · 익주 유장 · 한중 장로 · 서량 · 남만 · 황건 · 한 조정 한조정 · 재야). 「그 밖의 제후」 · 「군웅 전체」 는 한 세력이 아니라 기본색.
  - 탭은 저마다 자기 색(`--fc` — 옅은 바탕 · 테 · 도장 글자, 고른 탭은 꽉 찬 색). 바탕 · 머리 막대는 고른 세력색(`--cat`). 장수 줄은 그 장수의 세력색(찾는 중엔 세력이 섞이므로 줄마다 다르다).
- lib/sam.css — `.dx-app` 바탕(세력색 12%) · `.dx-top` · `.dx-bar`(세력색을 어둡게) · `.dx-facs a` · `.dx-row`(9%, 그림 없는 줄은 7%) · `.dx-slot.empty`(18% · 테). `sam.css?v=10`(쓰는 화면 다섯).

## 2026-11-18 · gpt · 감택 세계컷 3·2·1 선택 및 27장 등록
- sam-atelier-img-2/img · records/감택 — 선택 세계컷 3장, 세계별 일상 7장과 낚시 강사 고유컷 90번 3장 추가. WebP 27장(1024×1536, 품질 90), 실제 프롬프트·참조 해시·검수·계획 보존. 생성된 이미지의 노출검열 사유 재생성 없음.
- data/img.json — 공식 등록기로 감택 27장 추가. data/casual-index.json — 공식 색인기의 감택 24행만 합쳐 기존 장수·파일·날짜·저장소 매핑 보존.
- 검사: 세 세계 일상 7장 묶음과 필수 갈래 통과. 고유컷 세계 간 장소 유사 알림 1건은 표 지정 장면과 서로 다른 자세로 보존. 의상·소품·배경·상황 차이를 실패 QA로 기록; 인체 중복은 관찰되지 않음.
- 공용 Git 객체·전용 worktree·sparse-checkout 사용. 자동 정리로 제거된 공용 Git 데이터만 partial clone으로 복구. 명령행 쓰기 인증이 없어 연결된 저장소 기능으로 최신 main을 이어 강제 갱신 없이 반영.

## 2026-11-18 · gpt · 감부인 세계컷 1·1·4 선택 및 27장 등록
- sam-atelier-img-2/img · records/감부인 — 선택 세계컷 3장, 세계별 일상 7장과 분 가게 주인 고유컷 90번 3장 추가. 27장 WebP(1024×1536, 품질 90), 원문 지시문·참고 그림 해시·검수·계획 보존. 모든 일상컷은 선택한 세계컷을 첨부해 한 번씩 생성했으며 노출검열 사유 재생성 없음.
- data/img.json — 공식 등록기로 감부인 27장 추가. data/casual-index.json — 공식 색인기의 감부인 24행만 합쳐 기존 장수·파일·등록일·저장소 매핑 보존.
- 검사: 세 세계 일상 7장 묶음과 필수 갈래 검사 통과. 고유컷의 세계 간 장소 유사 알림 1건은 표 지정 분 가게 장면으로 보존. 판타지 세계컷의 지팡이, 삼국 일상 2번의 목검, 판타지 일상 7번 배경 글자·90번 닫힌 분갑, 메카 일상 7번 좌우 손 배치를 실패 QA로 기록.
- 공용 Git 객체·전용 worktree·sparse-checkout 재사용. 명령행 push 인증이 없어 연결된 저장소 기능으로 기존 main 이력을 이어 강제 갱신 없이 반영.
## 2026-11-18 · claude · 군웅록 막사에 「거쳐 간 장수」 줄
- 사용자 「거쳐 간 장수 줄 더해줘」. 군웅록에서 장수는 이력의 마지막 세력 막사에만 서서 공손찬 막사엔 조운, 여포 막사엔 장료, 유표 막사엔 감녕 · 황충이 안 보이고 군소 세력이 비어 보였다. 그 세력을 거쳐 간(이력에 있지만 마지막이 아닌) 장수를 막사 아래 따로 한 줄로 — 본 자리(인원 수 · 범례 · 지도 · 둘레 · 역할 칸 · 결의 선)는 그대로 마지막 세력 기준. 연도 판에는 안 나온다. 세력마다 거쳐 간 장수: 조위 22 · 유표 11 · 한조정 11 · 원소 10 · 유장 10 · 촉한 8 · 서량 · 도겸 6 · 동오 · 여포 · 동탁 · 황건 5 …(진 · 남만 · 교주 · 공손도는 없어 줄을 안 그린다)
- lib/tianxia-core.js — `passedBy(doc, era, faction)`: 판도 셈(era)에서 군웅록이면 장수의 이력(rules.js facsOf — 이력 고침 · extra.career 가 얹힌 것)에서 대표 세력이 아닌 세력마다 [{name, role, now}]. 같은 세력이 두 번(관우 촉한 → 조위 → 촉한)이면 대표 세력 막사엔 본 자리로만. 차례는 막사와 같이 역할 → 설계표 차례
- lib/tianxia.js — 막사의 역할 칸 · 둘레 줄 아래, 「목록으로 보기」 위에 `.tx-passed`(「거쳐 간 장수 N」). 얼굴은 `.tx-face[data-passed]`(data-name 이 아니다 — 본 자리 수를 세는 곳과 섞이지 않게), 이름 아래 지금 세력 이름, 누르면 막사 얼굴과 같은 장수 화면. 열 명이 넘으면 처음 열 명 + 「모두 보기」(폴드 커버 344 에서 다섯 명씩 두 줄)
- lib/tianxia.css — 흐린 얼굴(투명도 · 채도 낮춤 · 점선 테), 지금 세력 한 줄, 「모두 보기」 단추(44px). 막사는 공간의 밝기와 상관없이 세력색 어두운 바탕이라 밝은 · 어두운 공간 둘 다 같은 색
- lib/words.js — tx.passed · tx.passed.face · tx.passed.all · tx.passed.less. index.html · dex.html 의 tianxia-core · tianxia · css, 모든 화면의 words.js `?v=` 올림
- tests/tianxia-core.cjs — 공손찬에 조운 · 여포에 장료 · 후성 · 유표에 감녕 · 황충 · 조위에 관우(촉한엔 없음) · 연도 판은 빈 배열 · 본 자리 합은 설계표 길이. tests/tianxia-screen.cjs — 공손찬 막사에 줄과 조운(누르면 그 장수), 195 막사엔 없음, 조위 접기 · 모두 보기, 본 자리를 세는 곳은 `[data-name]` 으로 좁혔다
- 둥근 고리의 이름 상자 겹침(앞 묶음 보고 — 한조정 노식/주준 · 조위 하후돈/하후연)은 344 에서 판도 다섯의 모든 막사를 이름 상자끼리 · 이름 상자와 둥근 얼굴(원)로 재 보니 겹침이 없어 손대지 않았다(앞 보고는 얼굴 링크의 네모 상자로 잰 것으로 보인다)

## 2026-11-18 · claude · 새 장수 3묶음 뒤쪽 25명 — 촉 · 남만 · 군웅, 연의의 형도영 · 반봉 · 무안국 · 유섭, 전승의 관은병 · 포삼랑 · 화만 · 동백 · 군웅록 막사 둘 고침
- 사용자 「3묶음까지」 의 셋째 묶음 뒤쪽. 같은 날 「반봉 무안국 유섭 하후은, 하후걸도 넣어줘」(하후은 · 하후걸은 앞쪽에서) · 「형도영도 넣어줘」 · 「가상인물인데, 동백이랑 관은병,포삼랑도 넣어줘」 · 「화만도 넣어줘」. 1 · 2 · 3묶음 앞쪽과 같은 길(tools/batches/2026-11-18-add3b.py → tools/add-generals.py, 추가 명단 · 글꼴 줄 · ROMAN · SOUTH 는 손으로). 장수 345 → 370. 옛 게임(draft.html) · data/draft2-packs.json · data/draft2-combos.json · data/img.json 은 그대로, 그림은 없다(도장 글자 카드로 시작). 새 세력 · 지도의 땅 바뀜은 없다
- 넣은 사람(정사는 위키문헌 삼국지 원문 卷01 · 06 · 07 · 08 · 14 · 26 · 30 · 33 · 35 · 36 · 41 · 43 · 45 · 47 · 58, 연의는 三國演義 第5 · 52 · 83 · 84回, 고정은 華陽國志 卷四 남중지, 전승은 위키백과 중문): 촉 — 향총(이릉 「寵營特完」 · 출사표 「性行淑均」 · 240 죽음) · 부사인(정사 이름 사인 士仁 — 「부」 는 연의, 219 공안에서 손권에게 성문을 엶 · 이력 촉한 → 동오) · 사마가(222 효정 「胡王沙摩柯」 — 감녕을 쏜 활은 연의 83회, 무릉 오계만이라 촉 사람으로) · 관은병(전승) · 포삼랑(전승). 처사 — 황승언(양양기 「黃頭黑色，而才堪相配」 · 재야, 석진의 길 안내는 연의 84회). 남만 — 옹개(남중 대성 · 「正朔有三」 · 225 고정의 부하에게 죽음) · 고정(월수 수족의 우두머리 고정원 · 태수 초황을 죽이고 왕을 칭함 · 225 제갈량에게 베임 — 화양국지) · 화만(전승). 동탁 — 동백(영웅기 「孫女名白 … 封爲渭陽君」 — 기록은 이것뿐). 원소 — 고간(191 한복 설득 · 199 병주자사 · 206 죽음) · 답돈(오환 세 왕을 아우름 · 원소가 선우의 도장 · 207 백랑산) · 장홍(산조의 맹세 · 청주 · 동군 · 196 원소에게 죽음, 이력 한조정 → 원소). 원술 — 유섭(연의) · 어부라(남흉노 선우, 이력 원소 → 원술). 한조정 — 양봉 · 한섬(백파 → 천자 호위, 이력 황건 → (동탁) → 한조정 — 197년 원술 · 여포 사이의 노략은 잠깐 머문 곳이라 뺐다) · 유대(동탁이 내보낸 연주자사 · 유요의 형 · 192 황건에게 죽음) · 교모(삼공의 글을 꾸며 맹을 일으킴 · 190 유대에게 죽음) · 반봉(연의) · 무안국(연의). 여포 — 장초(장막의 아우 · 광릉태수 · 195 옹구, 이력 한조정 → 여포). 유표 — 형도영(연의). 재야 — 가비능(선비 대인 — 위의 부의왕을 받았다가 위를 치고 촉과 손잡은 독립 부족). 조위 — 견초(원소 · 원상 → 204 조조, 이력 원소 → 조위)
- 연의 · 전승: 형도영(52회) · 반봉 · 유섭 · 무안국(5회)은 정사에 이름이 없다 — lore · 사실 줄 · 새 판 why 에 「연의」. 관은병(정사엔 관우의 딸 혼담 한 줄뿐, 이름 · 이회의 아들 이유에게 시집간 이야기는 민간 전승 — 호북성 군중예술관 「삼국외전」 1986) · 포삼랑(명 성화 설창사화 「화관색전」) · 화만(경극 「용봉건」 — 정사 · 연의 · 화관색전 어디에도 없다)은 「정사에 없음 · 전승」, 동백은 영웅기의 봉작 한 줄과 근래 게임의 인물됨(후대 창작)을 나눠 적었다. 능력치 · 외형은 전승 · 연의의 인상을 따랐고 지어낸 일은 lore 에 안 썼다. 모두 연도 판에는 넣지 않았다
- 세력 고른 까닭(새 세력은 만들지 않았다): 형도영 → 유표(주인 유도는 열쇠가 없고 영릉은 형주목 유표가 아우른 형주 남부) · 반봉 → 한조정(주인 한복이 군웅록에서 한조정) · 무안국 → 한조정(공융의 군웅록 대표는 196년 허도 뒤의 조위라, 무안국이 나오는 190년 북해상 때의 한조정 — 설계표 무리도 court) · 유대 · 교모 → 한조정(조정이 내린 자사 · 태수로 맹에 든 사람 — 한복과 같은 법) · 답돈 → 원소(손잡음 · 원상을 받아들임) · 가비능 · 황승언 → 재야 · 어부라 → 원술(장양은 사로잡아 끌고 간 것이라 섬긴 곳이 아니다)
- 뺀 사람: 없다 — 25명 모두 표의 다른 이름(채문희 · 견씨 같은 일)이나 같은 한글 이름과 겹치지 않았다(관은병의 다른 이름 관봉 따위도 표에 없다)
- 능력치(통솔 · 무력 · 지력 · 정치)와 까닭 — 황승언 14/12/84/60(사마휘 10/15/95/70 · 관녕 아래 — 벼슬 없는 처사) · 향총 76/66/68/64(왕평 86/78/68/50 보다 통솔 · 무력 아래 · 정치 위) · 부사인 50/54/42/40(미방 50/55/52/55 곁 · 지력 · 정치 아래) · 사마가 62/80/28/22(올돌골 · 맹획 아래 — 무력은 연의의 활) · 관은병 64/78/60/52(관색 74/86 · 손상향 65/80 곁 — 전승의 문무) · 포삼랑 60/80/44/40(관색과 백여 합) · 옹개 62/58/64/58(맹획보다 지력 · 정치 위 · 무력 아래) · 고정 64/74/36/30(맹우 52/62 위 · 맹획 아래) · 화만 52/72/40/30(어머니 축융 60/78 아래) · 동백 22/14/50/42(봉작만 — 낮게) · 형도영 54/76/24/18(하후은 50/68 위 · 화웅 68/85 아래 — 「力敵萬人」 큰소리와 조운의 창 한 번) · 반봉 50/72/22/20 · 유섭 52/70/24/18(화웅에게 곧 베임 — 무력만 조금) · 무안국 54/78/26/20(여포와 열 합 넘게 — 둘보다 조금 위) · 고간 68/64/60/58(원담 곁 — 한복 설득 · 병주) · 견초 74/70/68/72(장기 78/58/80/84 아래 — 「治邊之稱，次於田豫」) · 답돈 76/80/54/40(「驍武 … 比之冒頓」 · 「多畫計策」) · 양봉 64/72/38/34 · 한섬 60/70/34/28(이각 62/78 아래) · 장초 52/48/54/60(형 장막 55/50/66/62 조금 아래 — 정사를 장홍에게 맡김) · 장홍 72/62/74/72(맹세를 이끈 말 · 청주 · 한 해의 농성) · 유대 50/44/56/62(아우 유요 54/40/55/58 곁 · 군주 기질 명문) · 교모 46/34/66/68(장막 곁 — 「甚有威惠」) · 가비능 82/76/66/64(십여만 기병 · 「斷法平端，不貪財物」) · 어부라 64/72/40/34(조조에게 거듭 짐)
- 역할 · 갈래: 군주 유대(명문 — 군웅록 한조정의 가운데는 하진으로 박았다). 책사 황승언(이인). 문관 동백 · 교모(외교관). 나머지는 무장 — 맹장 사마가 · 관은병 · 포삼랑 · 고정 · 화만 · 형도영 · 반봉 · 무안국 · 유섭, 수비장 향총 · 부사인 · 옹개 · 고간 · 견초 · 장초 · 장홍, 기병장 답돈 · 양봉 · 한섬 · 가비능 · 어부라
- data/sam-design.json — 25명(시안 draft · claude · 2026-11-18 · `extra: {why, src}`, 군웅 21명과 부사인 · 견초는 `career`). 머리 색 25가지가 묶음 안에서 다 다르고 같은 무리에서 0 · 1번 쓴 색에서 골랐다. 세계별 실루엣 · 헤어 · 체형은 같은 무리에서 가장 덜 쓴 값으로(묶음 파일 BODY · WORLD_FIX · SIL). tools/sam-design.py — ROMAN 25 · 남방 피부 SOUTH 에 고정 · 화만 · 사마가
- data/draft2-roster.json — 195(w194) +2: 양봉 · 한섬(한조정 — 그해 겨울 안읍에서 「並與奉、承持政」). 200(gd200) +2: 고간(원소 — 「甥高幹爲并州」) · 견초(원소 — 「紹卒，又事紹子尚」). 208(jb208) +1: 견초(조위 — 군모연 · 호오환교위). 장홍 · 장초는 195년 판의 때(12월 옹구 함락 뒤)엔 장초가 죽고 장홍은 원소와 끊어 맞서던 중이라, 어부라는 195년에 죽었으나 달이 분명치 않아, 답돈 · 가비능은 신하가 아니라 손잡은 오랑캐라, 향총 · 부사인 · 고간(195)은 그해의 자리가 기록에 없어 넣지 않았다 — 추측으로 넣은 판은 없다
- 군웅록 막사 고침 둘 — ① data/tianxia.json `eras.mx.lords` 에 한조정 → 하진, 까닭은 곁의 `lordsWhy`(이력 고침 뒤 첫 군주 한복이 가운데에 섰다 — 대장군 하진이 한조정의 우두머리). ② 1묶음 때 유요가 군웅록에서 한조정이라 한조정으로 적은 번능 · 우미 · 장영의 `extra.career` 를 유요로(유요 막사 1 → 4명, tools/batches/2026-11-18-add1.py 의 CAREER 도 같이). 주흔은 그대로 한조정 — 왕랑 자신이 군웅록에서 조위라 왕랑으로 옮기면 「왕랑」 막사가 주인 없이 주흔 혼자 떠도는 세력이 되고, 주흔은 왕랑에게 가기 전 한 조정의 단양태수였다(어색해서 두었다)
- 막사 — 군웅록 한조정 13 → 16(+양봉 · 한섬 · 유대 · 교모 · 반봉 · 무안국, −번능 · 우미 · 장영) · 유요 1 → 4 · 촉한 58 → 62 · 남만 5 → 8 · 원소 15 → 18 · 원술 9 → 11 · 재야 7 → 9 · 조위 · 동오 · 유표 · 여포 · 동탁 +1. 195 한조정 3 → 5(가운데는 그대로 동승) · 200 원소군 28 → 30 · 208 조조군 46 → 47. 폴드 커버 344 에서 넘침 없음(이름 칸 겹침은 군웅록 한조정의 둥근 고리 노식/주준 · 반봉/동승 — 고리 칸이 꽉 찬 탓, 양봉 · 한섬 · 교모 · 주흔은 고리 밖 줄)
- 글꼴 — 새 도장 글자 向 沙 牽 武 蹋 軻 雍 花 俞 於 邢 을 index.html · dex.html 의 한자 글꼴 줄에
- data/casual-own.json · docs/casual-own-list.md — 캐릭터만의 컷 직업 25줄(same_job, 옆모습 자세는 75칸 가운데 7 — table_lean_use 둘 · reach_shelf · chair_cross_prop · lookback_raise · bench_fix · counter_cup): 황승언 방탈출 카페 직원(석진의 길 — 연의) · 향총 캠핑장 관리인(寵營特完) · 부사인 호텔 도어맨(성문을 엶) · 사마가 래프팅 가이드(오계) · 관은병 극장 영사 기사(銀屏 은막) · 포삼랑 팔씨름 선수(비무로 짝을 고름) · 옹개 달력 디자이너(정삭이 셋) · 고정 고층 빌딩 유리창 청소원(高) · 화만 물물교환 장터 주인(장수 맞바꾸기) · 동백 파티 플래너(봉작 잔치) · 형도영 통나무 조각가(개산대부 — 연의) · 반봉 트로피 · 상장 가게 주인(上將 ↔ 賞狀 — 연의) · 무안국 망치 힘겨루기 부스 직원(쇠망치 — 연의) · 유섭 야구 1번 타자(맨 먼저 나섬 — 연의) · 고간 옹기 장인(壺關) · 견초 상수도 기술자(성 안에 물길) · 답돈 탭댄서(蹋 발을 구름) · 양봉 의전 차량 운전기사(천자의 수레) · 한섬 서핑 강사(白波) · 장초 헤드헌터(원유를 천거) · 장홍 웅변 강사(산조의 맹세) · 유대 게스트하우스 주인(원소의 처자를 맡음) · 교모 필적 감정사(삼공의 글을 꾸밈) · 가비능 마칭밴드 드럼 메이저(鼓節) · 어부라 푸드트럭 사장(떠돎). 이미 있는 직업(중매인 · 도장 장인 · 석공 · 심판 · 호신술 사범 · 편지 대필가 · 부동산 중개인 · 소방 · 산장지기 · 지휘자 · 응원단장 · 레슬링 · 장작 패는 사람 등)과 묶음끼리 겹치지 않게, 동물 · 상표 · 실존 인물 없이
- AGENTS.md — 장수 수(370)와 1절에 3묶음 뒤쪽에서 알게 된 것(전승 인물 다루는 법 · 세력 열쇠가 없는 사람 · 막사 가운데 박기 · SOUTH · casual-plan 돌리는 법). docs/DRAFT2_PLAN.md 장수 수. docs/TIANXIA_SOURCES.md 는 tests/tianxia-data.cjs --write
- 검사: tests/tianxia-core(군웅록 한조정의 가운데 하진 · 유요 4명 · 주흔 한조정 · 새 사람의 군웅록 세력 · 연도 판 양봉 · 한섬 · 고간 · 견초, 연의 · 전승 인물은 군웅록에만) · draft2-rules(번능 → 유요로 고침, 작업 사본 LF → 되돌림) · sam-design check · sil-spread --check · draft2-data · tianxia-data · tianxia-screen · screen · draft2-screen · look-spec · words · patch · fonts. 직업은 tools/casual-plan.cjs <이름> --world all --usage none --cosplay-usage none 으로 25명 × 세 세계 모두 「90 ◆」(씨앗 1 — 황승언은 3, 옹개는 2, 무안국은 3 에서). tests/casual-plan.cjs 는 건너뛰었다
- 출처: https://zh.wikisource.org/wiki/三國志/卷01 · 06 · 07 · 08 · 14 · 26 · 30 · 33 · 35 · 36 · 41 · 43 · 45 · 47 · 58 · https://zh.wikisource.org/wiki/三國演義/第005回 · 第052回 · 第083回 · 第084回 · https://zh.wikisource.org/wiki/華陽國志/卷四 · https://zh.wikipedia.org/wiki/關銀屏 · 鮑三娘 · 花鬘_(三國) · 董白 · 潘凤 · 武安國 · 俞涉

## 2026-11-18 · claude · 군웅록 「거쳐 간 세력」 이력 고침 — 사실과 어긋난 22명
- 사용자 「저번에 거쳐간 장수 이력이 안맞는다고도 본 거 같은데 이것도 한 번 검토해줄래?」 → 검토 결과를 보고 「22명만 고쳐」. 옛 게임에서 뽑은 군웅록 이력(data/draft2-packs.json 의 packs.mx.career)은 그대로 두고, 새 판만 덮는 고침 표 data/draft2-career-fix.json 을 얹었다(장수마다 from 옛 이력 · to 고친 이력 · why · src). 읽는 곳은 lib/draft2/rules.js 의 buildDB 하나(9번째 인자) — 새 판(lib/draft2/scenes.js) · 천하 지도(lib/tianxia.js → lib/tianxia-core.js 의 make)가 받아 넘긴다. 같은 세력이 두 번 나오면(관우 · 문호) 셈에서는 마지막 자리 하나만 친다(결속을 두 번 세지 않게). draft.html · draft2-packs · draft2-combos · img.json 은 그대로. ?v= — index.html(rules 9 · tianxia-core 5 · tianxia 6) · draft2.html(rules 9 · scenes 9) · dex.html(tianxia-core 5)
- 고친 사람(지금 → 고친 것, 위키문헌 삼국지 원문 한 명씩 다시 확인): 태사자 [한조정, 동오] → [한조정, 유요, 동오](卷49 곡아에서 유요 밑) · 우번 [동오] → [왕랑, 동오](卷57 왕랑의 공조) · 왕랑 [한조정, 조위] → [한조정, 도겸, 왕랑, 조위](卷13 — 검토 제안은 한조정을 뺐으나 낭중 · 치구장이 원문에 있어 남김) · 유요 [한조정] → [한조정, 유요](卷49 양주자사로 제 세력) · 관우 [조위, 촉한] → [촉한, 조위, 촉한](卷36 — 셈은 그대로 [조위, 촉한]) · 장료 [여포, 조위] → [한조정, 동탁, 여포, 조위](卷17 「進敗，以兵屬董卓。卓敗，以兵屬呂布」) · 서황 [조위] → [한조정, 조위](卷17 양봉) · 순욱 [조위] → [원소, 조위](卷10) · 진군 [조위] → [촉한, 조위](卷22 유비의 별가 — 미축 · 손건처럼 그때의 유비도 촉한 열쇠) · 장패 [여포, 조위] → [도겸, 여포, 조위](卷18) · 주유 [동오] → [원술, 동오](卷54) · 방통 [촉한] → [동오, 촉한](卷37 주유의 공조) · 유파 [유장, 촉한] → [조위, 유장, 촉한](卷39, 교주는 넣지 않음) · 감녕 [유표, 동오] → [유장, 유표, 동오](卷55 오서 촉군승 · 卷31 주 「璋將沈彌、婁發、甘寧反」) · 후성 · 송헌 · 위속 [여포] → [여포, 조위](卷07 · 卷01 하비에서 항복) · 고람 [원소] → [원소, 조위](卷01 「郃等聞瓊破，遂來降」) · 염포 [장로] → [장로, 조위](卷08 열후) · 당자 [동오] → [동오, 조위](卷28 안원장군) · 문호 [조위] → [조위, 동오, 조위](卷28 「鴦、虎單走…自歸大將軍」 — 셈은 [동오, 조위]) · 유엽 [한조정, 조위] → [재야, 조위](卷14 — 조조 전에 벼슬이 없었고 유훈 밑은 잠깐이라 넣지 않음) · 한복 [원소] → [한조정](卷06 한 조정의 기주목, 원소에게 주를 내주고 물러나 장막에게 — 제 세력 열쇠가 없어 한조정). 표에는 23줄이나 관우는 판이 그대로라 판이 바뀌는 사람은 22명
- 대표 세력이 바뀐 사람(군웅록 카드 색 · 결속 · 막사): 후성 · 송헌 · 위속 · 고람 · 염포 · 당자 → 조위, 유요 → 유요(새로 군웅록 세력 — 곡아 · 오 · 회계 · 건업이 모두 동오라 땅 없는 떠도는 세력), 한복 → 한조정. 군웅록 막사 인원 조위 91 → 97 · 동오 66 → 65 · 여포 11 → 8 · 원소 17 → 15 · 장로 6 → 5 · 유요 0 → 1. 결의(draft2-combos)는 사람 이름으로 묶여 그대로이고(「여포의 결사대」 · 「하북사정주」 · 「한중의 오두미」 · 「수춘의 원군」 · 「반동탁 연합」 등은 세력이 갈려도 같이 선다), 옛 주군 재회(이력에서 저절로)는 45 짝이 새로 생기고(여포 + 후성 · 송헌 · 위속, 원소 + 순욱 · 고람, 원술 + 주유, 동탁 + 장료, 도겸 + 장패 · 왕랑, 유장 + 감녕, 유비 + 진군, 조조 + 유파 …) 하나가 사라진다(하진 + 유엽)
- 고치지 않은 것: 잠깐 머문 곳 · 포로(유파의 교주, 유엽의 유훈, 감녕의 황조는 유표로 셈)는 넣지 않았다. data/tianxia.json 은 그대로(유요에게 줄 빈 성이 곡아 · 오 근처에 없다)
- 검사: tests/draft2-data(고침 표 — from 이 옛 이력과 같다 · to 는 세력 열쇠 · 근거 출처) · draft2-rules(우번 [왕랑, 동오] · 후성 → 조위 · 관우 촉한 한 번만 · 고침 표 없이면 옛 그대로; 「같은 씨앗 → 같은 판」 은 고침 표가 늘 얹히는 것이라 둘 다 얹고 추가 명단만 빼서 견준다) · tianxia-core(군웅록 여포 막사에서 후성 · 송헌 · 위속이 빠지고, 유요는 떠도는 세력) · tianxia-screen 이 고침 표를 받는다
- 출처: https://zh.wikisource.org/wiki/三國志/卷01 · 06 · 07 · 08 · 10 · 13 · 14 · 17 · 18 · 22 · 28 · 31 · 36 · 37 · 39 · 49 · 54 · 55 · 57

## 2026-11-18 · claude · 새 장수 3묶음 앞쪽 24명 — 위 · 오의 이름난 사람, 연의의 하후은 · 하후걸
- 사용자 「3묶음까지」 의 셋째 묶음 앞쪽(위 · 오 — 뒤쪽 촉 · 남만 · 군웅 · 연의 인물은 다른 사람이 잇는다). 같은 날 사용자 「육도삼략의 달인이 없네」 → 「하후무 맞아. 넣어줘」, 「반봉 무안국 유섭 하후은, 하후걸도 넣어줘」(이 묶음은 하후은 · 하후걸만), 차주, 「왕쌍이 없었던거 같은데」. 1 · 2묶음과 같은 길(tools/batches/2026-11-18-add3a.py → tools/add-generals.py, 추가 명단 · 글꼴 줄 · ROMAN 은 손으로). 장수 321 → 345. 옛 게임(draft.html) · data/draft2-packs.json · data/draft2-combos.json · data/img.json 은 그대로, 그림은 없다(도장 글자 카드로 시작). 새 세력 · 지도의 땅 바뀜은 없고 막사 인원만 는다
- 넣은 사람과 확인한 사실(위키문헌 삼국지 원문 — 卷01 · 04 · 05 · 09 · 12 · 15 · 17 · 19 · 25 · 35 · 48 · 50 · 51 · 53 · 56 · 57 · 64, 예형은 후한서 卷80下 문원전, 연의는 三國演義 第21 · 41 · 42 · 91 · 92 · 97回): 위 — 조상(대장군 · 사치 · 249 고평릉) · 조방(239 여덟 살 즉위 · 254 「日延倡優」 로 폐위) · 조모(태학에서 박사들과 논함 · 260 「司馬昭之心」) · 하후상(204~ 군사마 · 상용 기습 · 강릉의 밤 화공 · 칠백 리 길) · 하후무(하후돈의 아들 · 청하공주 · 「無武略，而好治生」 — 연의 91회 「吾自幼從父學習韜略，深通兵法」 하고 남안에서 짐) · 하후은(연의 41회 청강검 — 정사에 이름 없음) · 하후걸(연의 42회 장비의 호통 — 정사에 이름 없음) · 주령(원소의 장수로 와서 「無若曹公者」 하고 남음 · 후장군) · 왕쌍(228 진창에서 제갈량을 쫓다 베임 — 223 유수에서 사로잡힌 왕쌍과 같은 사람인지는 모름, 큰 칼 · 유성추는 연의 97회) · 차주(조조가 둔 서주자사 · 199 유비에게 죽음 — 관우가 벤 것은 연의 21회) · 장기(208 마등을 달래 업으로 · 한중 백성 수만 호를 옮김 · 무위의 복병) · 양부(212 마초에게 맞서 다섯 군데 상처 · 명제의 옷차림을 따짐) · 양수(승상 주부 · 「豫作答教十餘條」 · 219 죽음) · 최염(원소의 기도위 → 204 조조 · 동서조연 · 「鬚長四尺 … 太祖亦敬憚焉」) · 모개(192 치중종사 · 동조연 · 「素屏風素馮几」) · 변씨(「本倡家」 · 「共死何苦」 · 계실 · 조비의 어머니). 군웅 — 예형(흥평 중 형주 · 건안 초 허 · 鼓史 · 유표 · 황조에게 죽음). 오 — 손익(「有兄策風」 · 200 손책 임종 때 장소가 군사를 맡기자 함 · 204 죽음) · 손소(204 열일곱에 경성 · 수십 년 북쪽 변경 · 위 장수 이름을 다 꿰었다) · 육적(여섯 살 귤 셋 · 혼천도) · 설종(「無口為天，有口為吳」) · 손량(꿀 속 쥐똥 판별 — 오력 · 258 열여섯에 폐위) · 보연사(「性不妒忌，多所推進」 · 238 황후 추증 — 이름은 건강실록) · 손노반(전공주 · 왕부인 · 손화를 헐뜯음 · 258 예장으로)
- 연의에만 있는 사람 · 일 — 하후은 · 하후걸은 사용자가 콕 집어 넣었다. lore · 사실 줄 · 새 판 why 에 「연의」 「정사에 이름이 없다」 를 밝히고 연도 판에는 넣지 않았다. 하후무의 「육도삼략」 · 왕쌍의 큰 칼 · 유성추 · 차주를 관우가 벤 것도 「연의」 라 적었다
- 뺀 사람: 채염(蔡琰) — 표에 이미 「채문희」(군웅 · 처사)로 있다. 견희 — 「견씨」 로 있다. 후보 25명 가운데 나머지 24명은 표의 다른 이름과 겹치지 않는다(장기 張既 의 영문 Zhang Ji 는 장제 張濟 와 같지만 한글 이름은 다르다)
- 능력치(통솔 · 무력 · 지력 · 정치)와 까닭 — 조상 58/48/50/52(아버지 조진 85/76/72/68 한참 아래 — 낙곡 헛걸음 · 싸우지도 않고 내놓음) · 조방 38/26/50/44(조환 40/30/55/50 조금 아래, 기질 명문) · 조모 54/48/80/62(조예 72/50/84/78 아래 · 조방 · 조환 위, 기질 패기 — 칼을 들고 나섬) · 하후상 80/72/72/62(문빙 78/74 곁, 상용 기습 · 밤 화공) · 하후무 40/46/42/58(무략 없음 · 재물 불리기만 — 정치만 조금) · 하후은 50/68/30/22(연의의 「용력을 믿었다」 만큼만) · 하후걸 40/52/24/20(하후은 아래) · 주령 76/78/48/42(「서황 등에 버금」 — 서황 88/89 · 우금 83/80 아래) · 왕쌍 62/84/26/20(정사는 쫓다가 베였을 뿐 — 무력은 연의의 「만 명도 못 당한다」 를 따랐다) · 차주 56/56/42/50(기록이 거의 없는 자사) · 장기 78/58/80/84(가규 76/68/78/74 · 만총 80/66/82/80 곁 — 정치 위) · 양부 66/52/76/80(성을 지키고 싸운 문관) · 양수 30/22/88/62(조식 25/20/84/55 곁 — 지력 위) · 최염 52/48/78/86(진군 60/25/84/94 곁 — 젊어서 칼을 좋아해 무력 조금) · 모개 40/20/76/88 · 변씨 50/18/74/82(오국태 44/22/70/82 곁) · 예형 18/14/86/30(공융 25/20/78/70 보다 지력 위 · 정치는 아무도 그를 못 써서 아주 아래) · 손익 64/82/40/34(손환 80/82 곁 — 통솔 아래) · 손소 80/70/66/62(주환 84/80 조금 아래) · 육적 34/18/84/66(우번 45/35/86/56 곁) · 설종 38/18/82/80(감택 48/25/82/78 곁) · 손량 46/34/74/50(손휴 50/32/72/62 곁, 기질 명문) · 보연사 30/12/68/74(대교 15/10/60/62 · 견씨 40/18/66/70 곁) · 손노반 36/14/76/50(지력만 — 황호의 본보기)
- 역할 · 갈래: 군주 조방 · 조모 · 손량(어느 판의 우두머리도 바꾸지 않는다 — 군웅록 조위의 가운데는 조조, 동오는 손권 그대로). 맹장 하후상(부 수군장 — 기름 배) · 하후은 · 왕쌍 · 손익, 수비장 조상 · 하후무 · 하후걸 · 주령 · 차주 · 장기 · 손소, 모사 양수, 내정관 양부 · 최염 · 모개, 이인 육적(천문 · 역산), 외교관 변씨 · 예형 · 설종 · 보연사 · 손노반. 여인 셋(변씨 · 보연사 · 손노반 — 채염은 뺐다)은 기존 여인(견씨 · 오국태 · 대교 · 왕원희)처럼 문관 · 외교관으로
- data/sam-design.json — 24명(시안 draft · claude · 2026-11-18 · `extra: {why, src}`, 예형만 `career: [조위, 유표]` · camp jing). 위 17 · 오 7 · 군웅 1(예형 — 조조에게 鼓史 로 불렸다가 유표 · 황조 밑에서 죽었으니 군웅록은 유표군)
- 외형 — 머리 색 24가지가 묶음 안에서 다 다르고, 조위 · 동오에서 0 · 1번 쓴 색에서 골랐다(조위 69명 · 동오 56명이라 아예 안 쓴 색은 시안 · 청록뿐). 세계별 실루엣 · 헤어 · 체형은 같은 세력에서 가장 덜 쓴 값으로(묶음 파일 BODY · WORLD_FIX · SIL)
- data/draft2-roster.json — 195(w194) +3: 변씨 · 주령 · 모개(조위). 200(gd200) +5: 변씨 · 주령 · 모개(조위) · 최염(원소 — 연진의 간언) · 손익(동오 — 손책 임종). 208(jb208) +8: 변씨 · 주령 · 모개 · 최염 · 하후상 · 장기(조위) · 손소 · 육적(동오 — 육적은 「孫權統事」 뒤 주조연이라 해가 본전에 없다). 263 은 없다(조모 260 · 손량 260 죽음, 조방은 폐위된 옛 임금이라 넣지 않았다). 나머지(조상 · 하후무 · 왕쌍 · 양부 · 양수 · 보연사 · 손노반 · 차주 · 예형 · 설종 등)는 그해 그 세력에 있었다는 줄이 없어 군웅록에만 — 추측으로 넣은 판은 없다
- 막사 — 군웅록 조위 74 → 91 · 동오 59 → 66 · 유표군 5 → 6, 195 조조군 +3, 200 조조군 +3 · 원소군 +1 · 손씨군 25 → 26, 208 조조군 40 → 46 · 손권군 +2. 폴드 커버 344 에서 넘침 없음(이름 칸이 겹친 곳은 둥근 고리의 기존 장수 끼리 — 하후돈/하후연 · 가후/채문희 · 손책/여몽 따위, 새 사람은 고리 밖 줄이라 겹침 없음)
- 글꼴 — 새 도장 글자 車 卞 崔 毛 薛 禰 를 index.html · dex.html 의 한자 글꼴 줄에
- data/casual-own.json · docs/casual-own-list.md — 캐릭터만의 컷 직업 24줄(same_job, 옆모습 자세는 72칸 가운데 10 — table_lean_use 셋 · counter_cup 둘 · bench_fix 둘 · chair_cross_prop · reach_shelf · lookback_raise): 조상 고급 가구 쇼룸 매니저(천자를 흉내 낸 사치) · 조방 퍼레이드 공연자(광대 · 악공과 놂) · 조모 역사 강연자(태학의 논쟁) · 하후상 등산로 정비원(칠백 리 길) · 하후무 병법서 강사(육도삼략 — 연의) · 하후은 골프 캐디(주인의 보검을 짐 — 연의) · 하후걸 청력 검사사(호통에 떨어짐 — 연의) · 주령 신입 연수 강사(새 군사 오천) · 왕쌍 해머던지기 선수(유성추 — 연의) · 차주 헬멧 디자이너(冑 투구) · 장기 이삿짐 센터 직원(수만 호를 옮김) · 양부 의전 담당관(천자의 옷을 따짐) · 양수 퍼즐 작가(속뜻을 미리 풂) · 최염 성악가(목소리와 자태) · 모개 미니멀 인테리어 디자이너(꾸밈없는 병풍) · 변씨 무용 학원 원장(倡家 · 아이들을 기름) · 예형 배틀 래퍼(독설) · 손익 패러글라이딩 강사(翊 깃을 펴고 남) · 손소 전력 분석관(위 장수 이름을 꿴) · 육적 귤 농장 주인(귤 셋) · 설종 카피라이터(말장난) · 손량 과학 수사관(꿀 속 이물) · 보연사 캐스팅 디렉터(남을 밀어 줌) · 손노반 가십 칼럼니스트(헐뜯음). 이미 있는 직업 · 이번 묶음끼리 겹치지 않고, 동물 · 상표 · 실존 인물 이름은 없다(손량의 쥐똥은 지시문에 안 쓰고 「증거 봉투」 로)
- AGENTS.md — 장수 수(345)와 1절에 3묶음 앞쪽에서 알게 된 것(겹침 풀기 앞에 sil-spread, 큰 세력은 가장 덜 쓴 값으로, 연의 인물 · 처사 · 황제 다루는 법). docs/DRAFT2_PLAN.md 장수 수
- 검사: sam-design check · sil-spread --check · draft2-data · draft2-rules(작업 사본 LF → 되돌림) · draft2-screen · tianxia-data(--write, docs/TIANXIA_SOURCES.md) · tianxia-core · tianxia-screen · screen · look-spec · words · patch · fonts, 직업은 casual-plan 24명 × 세 세계 모두 「90 ◆」(씨앗 1 에서 멈춘 칸은 2 로 — 조방 · 하후무 판타지, 양수 · 손노반 삼국시대 따위. 육적은 묶음 돌림에서 세 세계 다 시간이 넘었는데, 따로 파일로 받아 보니 삼국시대 · 메카는 씨앗 1 에서 90 ◆ 를 찍고도 node 가 안 끝난 것이었고 판타지는 씨앗 1 에서 멈춰 2~5 로 통했다. 설종 삼국시대는 다시 돌려 씨앗 1). tests/casual-plan.cjs 는 이 PC 에 그림 저장소가 없어 건너뛰었다

## 2026-11-18 · claude · 새 장수 2묶음 27명 — 원술 · 서량 · 유장 · 유표 · 여포 · 도겸 쪽과 263년 촉한 · 동오 · 진
- 사용자 「3묶음까지」 의 둘째 묶음 — 1묶음과 같은 길(tools/batches/2026-11-18-add2.py → tools/add-generals.py, 추가 명단 · 글꼴 줄 · ROMAN 은 손으로). 장수 294 → 321. 옛 게임(draft.html) · data/draft2-packs.json · data/draft2-combos.json · data/img.json 은 그대로, 그림은 없다(도장 글자 카드로 시작). 새 세력 · 지도의 땅 바뀜은 없고 막사 인원만 는다
- 넣은 사람과 확인한 사실(위키문헌 삼국지 원문 — 卷01 · 04 · 06 · 07 · 15 · 17 · 21 · 28 · 31 · 32 · 35 · 36 · 39 · 42 · 45 · 46 · 49 · 56 · 64, 사마망은 영어 위키백과 · 진서): 뇌박 · 진란(원술의 부곡 — 199 첨산에서 원술을 받아 주지 않음, 진란은 209 반란 · 천주산) · 염상(원술의 주부 — 195 겨울 칭제를 간함) · 유훈(원술의 여강태수 — 199 손책의 꾀에 환성을 잃고 조조에게) · 성공영(중평 말부터 한수의 심복 — 무리가 흩어져도 홀로 따름) · 마휴 · 마철(마등의 아들 — 208 업, 212 죽음) · 양추(관중 제장 — 211 동관, 안정에서 항복해 그대로 다스림) · 성의(관중 제장 — 211 위남에서 베임) · 유언(익주목 — 「天子氣」 · 수레와 옷을 지음 · 194 죽음) · 냉포(212~213 부현에서 유비를 막음) · 방희(유언의 손자들을 촉에 데려옴 · 파서태수로 장로를 막음) · 오반(오의의 족제 · 호협 · 222 이릉 수군) · 유종(208 형주를 들어 항복 · 청주자사) · 왕찬(193 무렵 형주로 · 208 승상연 · 건안칠자) · 한숭(관도 때 종사중랑 · 「將軍負嵩，嵩不負將軍」 · 208 조조가 씀) · 유반(유표의 조카 — 태사자가 막음) · 학맹 · 조성(196 하비에서 학맹이 반란, 부장 조성이 꺾음 — 영웅기) · 조표(도겸의 장수 — 194 담 · 196 장비와 다투다 여포를 부름) · 제갈상(263 면죽에서 죽음) · 황호(후주의 환관 — 중상시 · 봉거도위) · 초주(구국론 · 263 항복을 권함) · 복양흥(손휴의 승상 — 호전 둑 공사) · 시적(주연의 아들 — 상대장군 · 성을 施 로 되돌림) · 위관(촉 정벌의 감군 — 등애를 벰) · 사마망(정서장군 여덟 해 · 263 위장군)
- 연의에만 있는 일은 일화 · 능력치에 쓰지 않았다 — 냉포가 물에 갇혀 죽는 것 · 조성이 하후돈의 눈을 쏜 것 · 뇌동이 유장의 장수였다는 것
- 뺀 사람: 양추(楊醜, 장양의 부하) — 서량의 양추(楊秋)와 한글 이름이 같다. 뇌동(雷銅) — 정사는 218년 오란과 무도에서 죽은 한 줄뿐이고 유장의 장수였다는 것은 연의라 어느 판에도 못 넣는다(근거가 너무 없다). 후보 28명 가운데 나머지 27명은 표의 다른 이름과 겹치지 않는다
- 능력치(통솔 · 무력 · 지력 · 정치)와 까닭 — 뇌박 62/68/38/30 · 진란 64/70/40/32(부곡 장수 — 양강 68/74 아래) · 염상 30/18/74/66(한윤 · 교유 곁의 주부) · 유훈 66/60/48/52(태수 · 꾀에 넘어감 — 장훈 72/72 아래) · 성공영 70/66/72/52(한수 74/70/72/62 곁의 책사, 거짓 퇴각 복병) · 마휴 58/66/40/36 · 마철 54/68/34/30(기록이 거의 없어 마대 76/85 한참 아래) · 양추 68/66/50/52(항복 뒤 고을을 다스림) · 성의 60/72/34/30(염행 68/84 아래의 맹장) · 유언 66/40/74/70(유장 38/30/45/55 보다 훨씬 위, 유표 곁 — 기질 패도) · 냉포 62/68/40/32(장임 84/80 한참 아래) · 방희 60/52/62/60 · 오반 72/72/56/48(오의 76/74 조금 아래) · 유종 40/28/50/52(유기 45/35/64/58 아래) · 왕찬 22/14/88/76(진림 30/20/86/82 곁 — 지력 조금 위) · 한숭 30/20/76/74 · 유반 66/78/40/34(황조보다 무력 위) · 학맹 58/66/38/30 · 조성 54/70/36/28(위속 63/72 아래) · 조표 56/58/44/40 · 제갈상 58/72/48/40(아버지 제갈첨 60/60 보다 무력 위) · 황호 18/10/62/40 · 초주 20/12/86/70(동윤 곁 — 지력 위 · 정치 아래) · 복양흥 36/20/68/66(육개 아래) · 시적 76/66/72/64(정봉 · 육항 아래) · 위관 70/40/86/80(종회 · 가충 사이) · 사마망 76/58/72/70(곽회 86/78 아래)
- 갈래: 맹장 뇌박 · 성의 · 유반 · 학맹 · 제갈상, 수비장 진란 · 유훈 · 양추 · 냉포 · 방희 · 조성 · 조표 · 시적 · 사마망, 기병장 마휴 · 마철, 수군장 오반, 모사 성공영 · 위관, 내정관 염상 · 왕찬 · 초주 · 복양흥, 외교관 유종 · 한숭 · 황호(환관이라 처음엔 모사를 줬으나 문관에는 모사 갈래가 없다 — tests/draft2-data). 유종은 연도 판에서 조조 막사의 둘째 군주가 되지 않게 문관으로
- data/sam-design.json — 27명(시안 draft · claude · 2026-11-18 · `extra: {why, src, career}`). 위 · 촉 · 오 장수(오반 · 제갈상 · 황호 · 초주 · 복양흥 · 시적 · 위관 · 사마망)는 그 세력으로 — tools/add-generals.py 가 묶음 파일의 `fac` 를 읽게 고쳤다(1묶음은 군웅만). `extra.career` 는 옛 이력 표와 같은 꼴로 섬긴 차례를 적었다(마지막이 군웅록의 세력): 유훈 · 성공영 · 양추 · 유종 · 왕찬 · 한숭은 마지막이 조위, 방희 · 오반은 촉한
- 외형 — 머리 색 27가지가 묶음 안에서 다 다르고 같은 무리(군웅은 camp, 263 사람은 그해 촉한군 · 동오군 · 진군, 오반은 208 유장군)의 기존 장수와도 안 겹친다. 세계별 실루엣 · 세계별 헤어 · 체형은 같은 무리와 겹치면 덜 쓴 것으로 바꿨다(묶음 파일 BODY · WORLD_FIX · SIL — 고른 법은 그 위 주석). 무리가 큰 263 촉한(20명)도 실루엣 · 헤어는 다 피했고 체형만 몇 겹친다
- data/draft2-roster.json — 195(w194) +12: 뇌박 · 진란 · 염상 · 유훈(원술) · 성공영 · 마휴 · 마철(서량) · 방희(유장) · 왕찬(유표) · 학맹 · 조성(여포) · 조표(도겸). 200(gd200) +9: 유훈(조위) · 성공영 · 마휴 · 마철 · 방희 · 유종 · 왕찬 · 한숭 · 유반. 208(jb208) +9: 성공영 · 양추 · 성의(서량) · 방희 · 냉포 · 오반(유장) · 유종 · 왕찬 · 한숭(조위). 263(end263) +7: 제갈상 · 황호 · 초주(촉한) · 복양흥 · 시적(동오) · 위관 · 사마망(진). **추측으로 넣은 판**(why 에 그렇게): 뇌박 · 진란 · 학맹 · 조성 195(기록은 뒤의 해뿐 — 그 밑의 부곡 · 장수였으니), 마휴 · 마철 195 · 200(아들 — 기록은 208 업뿐), 유종 200(아들), 양추 · 성의 · 냉포 · 오반 208(기록은 211~222 — 가장 가까운 판, 「유장, 장로 쪽 장수들」 의 전례). 유언(194 죽음)은 어느 연도 판에도 안 나온다
- 막사 — 195 원술군 6 → 10 · 마등군 6 → 9 · 유장군 6 → 7, 200 유표군 11 → 15, 208 유장군 9 → 12, 263 촉한군 17 → 20 · 동오군 14 → 16 · 진군 16 → 18 · 195 여포군 +2 · 서주군 +1. 폴드 커버 344 에서 넘침 없음(둥근 고리 밖은 아래 줄로 — 고리 원끼리 가장자리가 닿는 것은 기존 그대로)
- 글꼴 — 새 도장 글자 譙 雷 成 冷 衛 濮 陽 施 를 index.html · dex.html 의 한자 글꼴 줄에
- data/casual-own.json · docs/casual-own-list.md — 캐릭터만의 컷 직업 27줄(same_job, 옆모습 자세는 81칸 가운데 9 — table_lean_use 셋 · lookback_raise 둘 · counter_cup 둘 · chair_cross_prop · reach_shelf): 뇌박 폴리 아티스트(雷 천둥) · 진란 난초 온실 재배사(蘭) · 염상 교정 편집자(그릇된 말을 바로잡은 주부) · 유훈 곡물 중개상(쌀을 사러 사람을 보냄) · 성공영 심야 식당 주인(홀로 남음) · 마휴 휴게소 매점 주인(休) · 마철 주물공(鐵) · 양추 곶감 장인(秋) · 성의 퍼스널 쇼퍼(宜 어울림) · 유언 수레 공방 장인(천자의 수레를 지음) · 냉포 빙수 가게 주인(冷) · 방희 통학 버스 기사(손자들을 데려옴) · 오반 스턴트 배우(호협) · 유종 부동산 중개인(주를 통째로 넘김) · 왕찬 탁본 장인(비석을 한 번 읽고 외움) · 한숭 자세 교정 강사(칼 앞에서도 꼿꼿) · 유반 파쿠르 선수(고을을 넘나듦) · 학맹 성우(목소리로 들킴) · 조성 야간 경비원(한밤의 반란을 막음) · 조표 토론 대회 선수(장비와 다툼) · 제갈상 봅슬레이 선수(적진으로 내달림) · 황호 콘시어지(곁에서 다 들어줌) · 초주 고문서 복원가(옛 역사를 고증) · 복양흥 댐 공사 감독(둑 공사) · 시적 물레 방적공(績 실을 잣다) · 위관 시험 감독관(두 장수를 지켜본 감군) · 사마망 산불 감시원(望). 이미 있는 직업 · 이번 묶음끼리 겹치지 않고, 동물 · 상표 · 실존 인물 이름은 없다
- 검사: sam-design check · sil-spread --check · draft2-data · draft2-rules(작업 사본 LF) · draft2-screen · tianxia-data(--write, docs/TIANXIA_SOURCES.md) · tianxia-core(2묶음 줄을 더하고 195 유장 7명으로) · tianxia-screen(195 유장군 막사 7명) · screen · look-spec · words · patch · fonts, 직업은 casual-plan 27명 × 세 세계 모두 「90 ◆」(씨앗 1에서 멈춘 여덟 칸은 2~6 으로 — 처음에 소품 없는 자세 열아홉 칸 · 옆모습 셋이 받침 장소에 안 맞아 통한 짝으로 바꿨다)

## 2026-11-18 · claude · 새 장수 1묶음 14명 — 요동 공손씨(새 세력 공손도 遼) · 여남의 황건 · 유요 · 왕랑 · 교주 · 장로 쪽
- 사용자 「3묶음까지」 — 천하 지도의 판도마다 얇은 세력 · 빈 땅을 채울 새 장수를 세 묶음까지 넣기로 했고, 이것이 첫 묶음이다(손휴 때와 같은 표 · 같은 꼴, 장수 280 → 294). 옛 게임(draft.html) · data/draft2-packs.json · data/draft2-combos.json · data/img.json 은 그대로, 그림은 없다(도장 글자 카드로 시작)
- 넣은 사람과 확인한 사실(위키문헌 삼국지 원문 — 卷01 무제기 · 卷08 공손도 · 장로전 · 卷32 선주전 · 卷46 손책전 · 卷49 유요 · 사섭전 · 卷51 손정전 · 卷60 여대전, 한 · 영 · 중 위키백과로 겹쳐 봄): 공손도(189 요동태수 · 요동후 평주목 자칭 · 「我王遼東」 · 204 사망) · 공손강(189 전에 오장 · 204 계승 · 207 원상 원희의 목을 조조에게 · 대방군) · 공손연(228 숙부의 자리를 빼앗음 · 237 연왕 · 238 사마의에게 패망) · 유벽(196 여남 영천의 황건 · 200 다시 일어나 원소에 호응 — 196년에 베였다는 줄과 엇갈린다) · 공도(龔都 · 共都 — 200~201 여남에서 유비와 합쳐 채양을 깨뜨림) · 번능 · 우미 · 장영(유요가 횡강진 · 당리구에 둔 장수, 195 손책에게 깨짐) · 주흔(회계 사람 · 단양태수 · 풍각에 밝음 · 196 왕랑의 장수로 손책과 싸우다 죽음) · 사일(사섭의 아우 · 합포태수) · 사휘(사섭의 아들 · 226 스스로 교지태수 · 여대에게 죽음) · 장위(장로의 아우 · 215 양평관) · 양임(215 양평관에서 베임) · 양앙(213 마초를 도움 · 215 양평관)
- 뺀 사람은 없다 — 14명 모두 정사에 줄이 있고 표의 다른 이름과 겹치지 않는다. 연의에만 있는 일(번능 · 우미 · 장영 · 공도가 죽는 장면, 양임과 하후연의 싸움)은 일화 · 능력치에 쓰지 않았다
- data/sam-design.json — 14명(시안 draft · claude · 2026-11-18 · faction qun · `extra: {why, src, career}`). 끼운 자리: 장로 뒤 장위 · 양임 · 양앙(camp hanzhong) / 장량 뒤 유벽 · 공도(yellow) / 유요 뒤 번능 · 우미 · 장영 · 주흔(lords) / 사섭 뒤 사일 · 사휘 · 공손도 · 공손강 · 공손연(lords — 요동의 무리가 따로 없어 「그 밖의 제후」). `extra.career` 는 새 칸 — 옛 게임 표에 없어 군웅록 이력이 없는 군웅 장수가 군웅록 · 위촉오+군웅에서 드는 세력(공손씨 → 공손도 · 유벽 공도 → 황건 · 사일 사휘 → 교주 · 장위 양임 양앙 → 장로 · 번능 우미 장영 주흔 → 한조정: 군웅록에서는 그 주인 유요 · 왕랑이 한조정에 든다)
- 능력치(통솔 · 무력 · 지력 · 정치)와 까닭 — 공손도 76/68/70/72(고구려 · 오환을 치고 요동을 열다섯 해 홀로 다스림 — 공손찬 80/82/62/58 보다 싸움은 아래 · 다스림은 위) · 공손강 72/66/72/68(지키고 계산한 후계 — 아버지보다 싸움은 조금 아래 · 지력은 위) · 공손연 70/70/60/48(위와 오 사이 줄타기 끝에 한 해 만에 패망 — 다스림이 한참 아래) · 유벽 62/66/38/30 · 공도 60/70/34/28(여남의 무리 — 관해 70/78 · 장연 72/78 보다 아래, 채양을 깨뜨린 공도의 무력을 조금 위로) · 번능 62/64/42/32 · 우미 56/66/34/28 · 장영 60/62/44/34(원술군을 해 넘겨 막고 손책에게 깨짐 — 엄백호 58/70 · 엄여 50/66 곁) · 주흔 55/40/74/70(박람 · 풍각의 태수 — 왕랑 20/15/72/75 보다 군사는 위 · 정치는 아래) · 사일 45/40/62/70(지방 태수 — 사섭 58/30/78/90 보다 한참 아래) · 사휘 58/60/40/35(성문을 닫고 여러 달 버텼으나 간언을 죽이고 속아 죽음) · 장위 68/70/50/40(수만으로 양평관을 막음 — 장임 82/80 보다 한참 아래) · 양임 60/72/40/30 · 양앙 62/66/45/32(줄이 하나둘뿐이라 장위 아래)
- 외형 — 머리 색 14가지(짙은 남색 · 청록 · 끝이 붉은 · 금발 · 캐러멜 · 바다빛 · 꿀빛 갈색 · 옥빛 · 라벤더 · 에메랄드 · 구릿빛 · 버건디 · 자줏빛 검정 · 청동빛 — 설계표에서 덜 쓴 색, 같은 무리의 기존 장수와도 안 겹친다) · 인상 14가지(위엄 · 차가운 · 화려한 · 거친 · 쾌활한 · 무표정 · 보이시 · 날 선 · 우아한 · 사나운 · 부드러운 · 성숙한 · 나른한 · 중성적인) · 눈 색 14가지는 손으로, 나머지는 자동 돌림. 자동 돌림이 겹친 자리(체형 넷 · 세계별 헤어 아홉 · 눈 모양)만 바꿨고, 실루엣은 세계마다 14명이 안 겹치게 손으로(삼국 · 판타지는 갈래 수가 모자라 공손연 한 자리씩만 양임 · 공도와 같다). 말 · 짐승은 넣지 않았다
- data/draft2-generals.json — 14줄(설계표와 같은 차례, 능력치는 설계표 그대로). 갈래: 장위 수비장 · 양임 맹장 · 양앙 수비장 · 유벽 수비장 · 공도 맹장 · 번능 수비장(부 수군장) · 우미 맹장(부 수비장) · 장영 수군장(부 수비장) · 주흔 내정관(부 이인 — 풍각) · 사일 내정관(부 외교관) · 사휘 수비장. 군주 기질: 공손도 패기 · 공손강 수성 · 공손연 패도
- data/draft2-factions.json — 새 세력 **공손도**(열쇠는 유요 · 왕랑의 전례대로 첫 주인의 이름, 도장은 성 公 이 공손찬과 겹쳐 요동의 遼, 색 `#63D471` 밝은 풀빛 — 이웃 공손찬 은회색 · 원소 황금 · 조위 남색과 갈리고 기존 24색과의 RGB 거리 78 이상)
- data/draft2-roster.json — 195(w194) 에 공손도 · 공손강 · 유벽 · 번능 · 우미 · 장영(→ 유요) · 주흔(→ 왕랑) · 사일(→ 교주), 200(gd200) 에 공손도 · 공손강 · 유벽 · 공도 · 사일, 208(jb208) 에 공손강 · 사일 · 장위 · 양임 · 양앙(→ 장로). 추가 명단 195 31 → 39 · 200 22 → 27 · 208 16 → 21. 공손연(활동기 228~238)과 사휘(기록은 226년뿐)는 어느 연도 판에도 안 맞아 군웅록 · 위촉오+군웅에만 나온다. 번능 · 우미 · 장영은 195년 안에 손책에게 깨졌고 그 뒤가 기록에 없다 — 죽었다는 줄이 없어 그해 유요의 장수로 넣었다(why 에 그렇게). 장위 · 양임 · 양앙은 기록이 213 · 215년뿐이라 가장 가까운 208 에만(「유장, 장로 쪽 장수들 넣어줘」 의 전례)
- data/tianxia.json — 성 「양평」: 군웅록 · 195 · 200 · 208 의 주인 없음 → 공손도(263 은 진 그대로), `lords` 에 공손도(195 · 200 · 군웅록) · 공손강(208 — 공손도는 204년에 죽었다), 세력의 한 줄. 성 「여남」 195: 주인 없음 → 황건 — 앞서 사용자가 「여남은 비워두자」 한 것은 맞는 장수가 없어서였고 이번에 유벽을 더하며 채웠다(근거는 무제기 건안 원년 — 여남 · 영천의 황건이 저마다 수만, 196년 2월에야 조조가 깨뜨린다 · 군 단위 근거). 200 여남은 다투는 중 그대로. docs/TIANXIA_SOURCES.md 는 --write 로 다시
- lib/draft2/rules.js(draft2.html · index.html 의 ?v=7 → 8) — careerOf 가 옛 이력 다음으로 설계표의 `extra.career` 를 읽는다. 처음엔 추가 명단 파일에 두었으나 「추가 명단이 있든 없든 군웅록은 같은 씨앗 → 같은 판」 검사가 깨져 설계표로 옮겼다. 고치기 전에는 새 군웅 장수가 군웅록에서 「군웅」 이라는 딴 세력으로 떨어진다
- data/casual-own.json · docs/casual-own-list.md — 캐릭터만의 컷 직업 14줄(same_job, 세 세계의 자세 추천은 서로 다르게, 옆모습 자세는 42칸 가운데 셋 — table_lean_use 둘 · lookback_raise 하나): 공손도 수석 가게 주인(사당에 솟은 큰 돌을 길조라 기뻐함) · 공손강 측량사(낙랑 남쪽을 갈라 대방군) · 공손연 접시돌리기 곡예사(위와 오 두 쪽을 돌리다 떨어뜨림) · 유벽 오뚝이 인형 장인(항복했다 다시 일어남) · 공도 단체 여행 인솔자(유비와 합쳐 수천을 모음) · 번능 갑문지기(나루를 막아 지킴) · 우미 죽집 주인(이름 糜 는 죽) · 장영 수상 안전요원(강어귀를 지킴) · 주흔 연 공방 장인(풍각 — 바람 점) · 사일 벨보이(자사를 정성껏 배웅) · 사휘 간판장이(스스로 태수라 써 붙임) · 장위 미장이(양평관에 십여 리 성) · 양임 해먹 가게 주인(적이 물러가자 마음을 놓음) · 양앙 기중기 기사(이름 昂 은 높이 든다). 이미 있는 직업 · 서로 겹치지 않고 동물 · 상표 · 실존 인물 이름은 없다(사일의 「말 수백 필」 · 우미의 다른 표기 麋(사슴)는 피했다). tools/casual-plan.cjs <이름> --world all --usage none --cosplay-usage none 으로 14명 모두 세 세계의 90번이 짜지는 것 확인
- tools/add-generals.py(새 파일) · tools/batches/2026-11-18-add1.py(이번 묶음의 자료) — 묶음 파일 하나에서 설계표 · 새 판 표 · 직업 표 · 직업 목록에 끼운다(이미 든 장수는 건너뛴다). 다음 묶음은 묶음 파일만 새로 쓴다. tools/sam-design.py 의 병음 표에 14명
- index.html · dex.html — 한자 글꼴 줄에 새 도장 글자 龔 · 士(와 지도의 遼). 樊 · 于 · 周 · 楊 · 張 · 劉 · 公孫 은 이미 있었다
- tests — tianxia-data(군웅록 세력 표에 extra.career 의 세력 · 「195 여남은 비워 둔다」 → 황건 · 양평은 공손도 · 208 의 우두머리 공손강) · tianxia-core(195 왕랑 3명 · 유요 4명 · 공손도 세력 · 공손연 사휘는 군웅록에만) · draft2-rules(옛 이력이 없는 공방 장수를 건너뛰게 두 줄 · 새 장수의 세력 세 가지) · tianxia-screen(195 여남 황건 · 양평 공손도 · 범례 遼)
- AGENTS.md(장수 294 · 「새 장수 묶음을 더하는 차례」) · docs/DRAFT2_PLAN.md(전체 294명 · 추가 명단 수 · 새 세력 공손도 · 여남)
- 폴드 커버 344×882 에서 195 지도(양평 · 여남 · 범례의 遼) · 195 공손도 막사 · 195 유요 막사 · 군웅록 지도를 찍어 넘침 · 겹침이 없는 것 확인

## 2026-11-17 · gpt · 만총 세계컷 1·1·2 선택 및 27장 등록
- sam-atelier-img-2/img · records/만총 — 선택 세계컷 3장, 세계별 일상 7장과 경기 심판 고유컷 90번 3장을 추가. WebP 27장(1024×1536, 품질 90), 실제 지시문·참조 해시·검수·계획·차단 응답 보존. 생성된 원본을 노출검열 사유로 재생성하지 않음.
- data/img.json — 공식 등록기로 만총 27장 추가. data/casual-index.json — 공식 색인기의 만총 24행만 합쳐 기존 장수·파일·등록일·저장소 매핑 보존.
- 검사: 세 세계 일상 7장 묶음 및 필수 갈래 검사 통과. 고유컷 90번의 세계 간 장소 유사 알림 3건은 표가 지정한 세계별 경기장 장면으로 보존. 의상·소품·배경·좌우 차이를 실패 QA로 기록했으며 인체 중복은 관찰되지 않음.
- 판타지 일상 6번은 이미지가 반환되지 않은 bold 2회 차단 후 moderate에서 생성. 메카 일상 1번은 첫 차단 후 같은 지시문 재시도 성공. Git 명령행 쓰기 인증이 없어 연결된 저장소 기능으로 최신 main 위에 강제 갱신 없이 추가.

## 2026-11-17 · gpt · 추씨 세계컷 1·1·2 선택 및 27장 등록
- sam-atelier-img-2/img · records/추씨 — 선택 세계컷 3장, 세계별 일상 7장과 헤어 디자이너 고유컷 90번 3장을 추가. WebP 27장(1024×1536, 품질 90), 실제 지시문·참조 해시·생성 거절·검수·계획 보존. 생성된 원본의 노출검열 재생성 없음.
- data/img.json — 공식 등록기로 추씨 27장 추가. data/casual-index.json — 공식 색인기의 추씨 24행만 합쳐 기존 장수·파일·날짜·저장소 매핑 보존.
- 검사: 세 세계 일상 7장 묶음 및 필수 갈래 검사 통과. 고유컷 포함 세계 간 미용실 장소 유사 알림 1건은 표 지정 장면으로 보존. 삼국 7번 의상, 일부 구도·좌우·소품 차이는 실패 QA로 남김.
- 판타지 일상 3번은 이미지가 반환되지 않은 bold 2회·moderate 1회 생성 거절 뒤 low 단계에서 생성. 명령행 push 인증 실패에 따라 연결된 저장소 기능으로 최신 main 위에 강제 갱신 없이 추가.

## 2026-11-17 · gpt · 오국태 세계컷 3·3·1 선택 및 27장 등록
- sam-atelier-img-2/img · records/오국태 — 선택 세계컷 3장, 세계별 일상 7장과 중매인 고유컷 90번 3장을 추가. 27장 WebP(1024×1536, 품질 90), 실제 지시문·참고 그림 해시·선택·검수·계획을 보존했다. 모든 원본은 1회 생성, 노출검열 사유 재생성 없음.
- data/img.json — 공식 등록기로 오국태 27장 추가. data/casual-index.json — 공식 색인기 출력의 오국태 24행만 합쳐 기존 장수·파일·등록일·저장소 매핑을 보존했다.
- 검수: 세 세계 일상 7장 묶음 통과, 27장 크기·참고 해시·기록 검사 통과. 판타지 일상 2번의 계획 PROP 목검 및 무기 진열, 판타지 일상 6번의 동양식 배경을 실패 QA로 기록. 고유컷을 포함한 세계 간 손 흔들기 자세 유사 알림 1건은 표 지정 장면으로 남겼다.

## 2026-11-17 · gpt · 유엽 잔여 12컷 완료 · 총 27장 완성
- sam-atelier-img-2/img · records/유엽 — 남은 삼국 일상 7번, 판타지 5·7·90번, 메카 1~7·90번을 개별 결과 처리로 생성했다. 12장 모두 기존 지시문 그대로 결과를 받았으며, 이미 완성된 15장 이미지와 기록은 변경하지 않았다.
- data/img.json — 공식 등록기로 새 12장을 추가해 유엽 총 27장 완성. data/casual-index.json — 공식 색인기의 새 12행만 합쳐 유엽 총 24행, 기존 장수와 기존 유엽 행 모두 보존.
- 검사: 세계별 일상 7장 묶음 모두 통과, 필수 갈래·세계 간 중복 검사 통과. 27장 크기(1024×1536)·원본 해시·WebP 품질 90 확인. 자세·머리 길이·의상 표식 차이는 검수 기록에 남기고 원본을 재생성하지 않았다.
- 앞 일괄 호출의 한 컷 거절로 전체를 중단했던 처리 오류를 바로잡았다. 과거 중단 기록은 보존하고, 재개 완료 기록 sam-liuye-20261117-resume.json으로 남은 12칸 해결을 기록했다.

## 2026-11-17 · gpt · 유엽 세계컷 2·4·1 선택 및 확인된 15장 등록
- sam-atelier-img-2/img · records/유엽 — 선택 세계컷 3장과 확인된 일상 12장(삼국 1~6·90, 판타지 1~4·6)을 WebP(1024×1536, 품질 90)로 등록. 실제 지시문·참고 원본 해시·검수·계획과 중단 응답을 보존했다.
- data/img.json — 공식 등록기로 확인된 15장 추가, 기존 카드·파일·등록일·저장소 매핑 보존. data/casual-index.json — 공식 색인기의 유엽 12행을 합치고 기존 장수 행을 보존했다.
- 미완료 12개 요청 — 일괄 생성 중 출력 단계 moderation_blocked(요청 b48a91f7-0888-41f7-881f-0fbc342084c0) 뒤 개별 결과가 확인되지 않아 재호출하지 않았다. 생성된 원본의 재생성은 없다. 작업 잠금은 blocked로 남겼다.
- 검수: 15장 크기·해시·육안 검수 완료. 삼국 일상 3번의 다리 자세 차이를 실패 검수로 보존. 전체 묶음은 미완료이며 삼국 갈래 자유컷, 판타지 물건·가까운 컷, 메카 일상컷이 남아 있다.

## 2026-11-17 · gpt · 주준 세계컷 2·4·3 선택 및 27장 등록
- sam-atelier-img-2/img · records/주준 — 선택한 세계컷 3장과 세계별 일상 7장·분실물 보관 담당 직업컷 90번을 추가. 27장 WebP(1024×1536, 품질 90), 실제 지시문·참고 그림 해시·검수·계획을 기록했다. 생성된 이미지는 재생성하지 않고 보존했다.
- data/img.json — 공식 등록기로 주준 27장 추가. 기존 카드·파일·등록일·저장소 매핑 보존. data/casual-index.json — 공식 색인기의 주준 24행을 합치고 기존 장수 행을 보존했다.
- 검수: 세 세계 일상 묶음 통과. 직업컷 포함 세계 간 장소·자세 유사 알림 두 건은 표 지정 장면을 따른 것으로 남겼다. 한자 깃발·일부 배경 인물·무기형 소품·크롭·자세 차이와 메카 일상 1번의 요청보다 강한 노출을 qa에 기록했다.
- 이미지가 반환되지 않은 생성 거절: 판타지 일상 2번은 bold 거절 후 moderate, 메카 일상 1번은 bold·moderate 거절 후 low 요청으로 결과를 받았다. 생성된 원본을 노출검열 이유로 다시 그린 것은 없다.

## 2026-11-17 · gpt · 주창 세계컷 1·1·2 선택 및 27장 등록
- 세계컷 삼국시대 1번 · 판타지 1번 · 메카 2번, 기본 화풍 kr_drawn_rim_dewy. 세계별 일상 7장과 짐꾼 고유컷 90번을 추가했다.
- sam-atelier-img-2/img · records/주창 — 27장 WebP(1024×1536, 품질 90), 생성·검수 기록과 세계별 계획. 반환된 원본은 재생성하지 않고 보존했다. 판타지 일상 3번은 이미지 없는 출력 차단 두 번 뒤 노출 moderate 설정으로 생성했다.
- data/img.json — 공식 등록기로 27장 추가, 기존 카드·등록일·저장소 매핑 보존. data/casual-index.json — 공식 색인기의 주창 24줄을 합치고 기존 장수 줄을 보존했다.
- 검수: 세 세계 일상 묶음 통과. 판타지 일상 5번의 배경 무기 전시물과 메카 고유컷의 손 자세 차이를 QA에 기록. 직업컷 포함 세계 간 장소·자세 유사 알림은 기존 표 지정 장면을 따른 것으로 남겼다.

## 2026-11-17 · gpt · 조홍 세계컷 2·1·2 선택 및 27장 등록
- 세계컷: 삼국시대 2번 · 판타지 1번 · 메카 2번. 기본 화풍 kr_drawn_rim_dewy, 세계별 일상 7장과 캐릭터만의 가마꾼 컷 90번을 추가했다.
- sam-atelier-img-2/img · records/조홍 — 27장 WebP(1024×1536, 품질 90)와 생성·검수 기록·세계별 계획. 생성된 원본은 다시 그리지 않고 보존했다. 판타지 일상 2번은 이미지 없는 출력 차단 뒤 같은 프롬프트 1회 재시도로 성공했다.
- data/img.json — tools/register-images.py로 조홍 27장을 등록. 기존 카드·파일·저장소 매핑은 보존했다.
- 검수: 세 세계 일상 묶음 검사 통과. 일부 배경·구도·상황 표현 차이와 서예 배경 글자는 각 qa 기록에 남겼다. 직업컷의 세계 간 장소·자세 유사 알림은 표에 지정된 직업 장면을 따른 것으로 기록했다.

## 2026-11-17 · claude · 새 장수 손휴(孫休 — 오의 셋째 황제) · 263 동오의 우두머리
- 사용자 「손휴는 추가해줘」 — 「천하 지도」 263년 판도의 동오 막사 가운데에 그해의 실제 군주가 없어 264년에 즉위하는 손호를 세워 두었다. 손휴를 장수로 더하고(280명) 263 동오의 우두머리로 세웠다. 옛 게임(draft.html) · data/draft2-packs.json · data/draft2-combos.json · data/img.json 은 그대로, 그림은 없다(「그림 없음」 도장 孫 으로 시작)
- 확인한 사실(삼국지 오서 삼사주전 — https://zh.wikisource.org/wiki/三國志/卷48, 위키백과 https://ko.wikipedia.org/wiki/오_경제 · https://en.wikipedia.org/wiki/Sun_Xiu · https://zh.wikipedia.org/wiki/孙休): 자 자열 · 손권의 여섯째 아들(235~264) · 252년 낭야왕 · 258년 손침이 손량을 폐하고 세웠다(연호 영안) · 그해 12월 납일에 손침을 잡아 죽였다(장포와 꾀함) · 영안 원년 조서로 학관을 두고 오경박사를 세웠다 · 「銳意於典籍，欲畢覽百家之言，尤好射雉」(책에 뜻을 두고 꿩 사냥을 즐겼다) · 영안 6년(263) 5월 교지에서 여흥이 태수 손서를 죽이고 반란, 겨울 10월 촉이 급함을 알리자 정봉을 수춘으로 · 유평을 남군의 시적에게 · 정봉(丁封) · 손이를 면중으로 보내 촉을 구하게 했고 유선이 항복했다는 소식에 거두었다 · 영안 7년(264) 7월 서른 살로 죽었다(시호 경황제). 군사 · 정사를 장포 · 복양흥에게 맡겼다는 평은 영어 위키백과
- data/sam-design.json — 손휴 한 명(손호 뒤). faction wu · role lord · seal 孫 · 설계 상태 시안(draft, claude). 능력치 통솔 50 · 무력 32 · 지력 72 · 정치 62 — 같은 처지의 군주(손호 52/45/60/30 · 조환 40/30/55/50 · 유선 20/15/30/25 · 손권 78/60/80/90)와 견줘: 꾀로 손침을 없애고 책을 좋아한 임금이라 지력을 손호보다 높게(손권보다는 낮게), 학관을 세우고 순행 사자를 보냈으나 포리당은 실패하고 정사를 맡겨 정치는 손호 · 조환보다 높고 손권보다 한참 낮게, 몸소 싸운 기록이 없어 무력은 조환 곁, 구원군이 소득 없이 돌아와 통솔은 손호 곁. 외형 — 죽간 책 · 우아한 · 호기심 어린 · 청록 머리(설계표에서 가장 덜 쓴 색) · 산호빛 눈 · 골반 굴곡형, 나머지는 자동 돌림 그대로. 꿩 사냥은 짐승이라 넣지 않았다. 실루엣은 tools/sil-spread.py 가 채웠다(phoenix_crown · dark_spiked · full_armor). `extra: {why, src}` — 게임 표에 없는 공방 장수 표시
- tools/sam-design.py — `extra` 가 적힌 장수는 seed 가 지우지 않고(앞 장수 뒤에 다시 끼운다) check 가 게임 표와 견줄 때 뺀다. 병음 표에 손휴(Sun Xiu). 이 칸이 없으면 check 가 「게임 표와 다르다」 로 막는다
- data/draft2-generals.json — 손휴 한 줄(손호 뒤 · 설계표와 같은 차례): 능력치는 설계표 그대로, 갈래 없이, 기질 수성(defender) — 손침을 없애 황권을 되찾고 물려받은 나라를 지킨 임금이라
- data/draft2-roster.json — end263 에 손휴 → 동오(why · src). 263 추가 명단 1 → 2명
- lib/draft2/rules.js(draft2.html · index.html 의 ?v=6 → 7) — careerOf: 군웅록 이력이 없는 장수는 설계표 세력을 세력 열쇠(위 · 촉 · 오 → 조위 · 촉한 · 동오)로. 고치기 전에는 손휴가 군웅록에서 「오」 라는 한 명짜리 딴 세력으로 떨어졌다. 이력이 있는 279명은 그대로다
- 손휴가 나오는 판: 군웅록(동오) · 위촉오+군웅(동오) · 263 종결(동오군), 195 · 200 · 208 에는 안 나온다. 장수가 한 명 늘어 같은 씨앗의 판은 달라질 수 있다
- data/tianxia.json — end263.lords 의 동오 손호 → 손휴(손호는 그 막사의 장수로 남는다). notes 의 동오 한 줄과 교지 성의 근거를 확인한 사실로 — 앞 글 「교지 쪽 반란 탓에 촉을 돕지 못했다」 는 틀렸다(구원군을 냈다가 항복 소식에 거두었다). docs/TIANXIA_SOURCES.md 는 --write 로 다시
- data/casual-own.json · docs/casual-own-list.md — 캐릭터만의 컷 직업 「학당 교장」(same_job): 학관을 세우고 오경박사를 둔 일에서. 서당 선생(노식) · 서점 주인 · 사서 · 서예 교사와 겹치지 않게 가르치는 사람이 아니라 학교를 여는 사람으로. 자세 추천은 삼국 raise_chest(작은 종을 들어 아침 수업을 알린다) · 판타지 table_lean_use(책상에서 출석부를 넘긴다) · 메카 stride_prop(출석부를 들고 강당 앞을 돈다). tools/casual-plan.cjs 손휴 --world all --usage none --cosplay-usage none 으로 세 세계 다 90번이 짜지는 것 확인
- tests/draft2-rules.cjs · tests/tianxia-core.cjs · tests/draft2-data.cjs — 박아 둔 279 를 설계표에서 세게(장수가 또 늘어난다). 군웅록 「모두 이력」 은 게임 표의 장수만(extra 는 이력 없이), 손휴가 군웅록 · 본편 동오 · 263 에만 드는지, 263 동오의 가운데가 손휴이고 손호가 막사에 남는지를 더했다
- AGENTS.md(장수 280 · 게임 표에 없는 공방 장수 규칙) · docs/DRAFT2_PLAN.md(전체 280명 · 263 추가 명단 2명)
- 폴드 커버 344×882 에서 263 동오 막사(가운데 손휴 — 도장 孫, 손호는 둘레)와 목록 도감 오나라 줄(손휴 「그림 없음」 · 학당 교장 · 시안) 확인

## 2026-11-17 · claude · 목록 도감 정리판에 일상컷 한 줄 다시 맞춤 · 검사 낡은 기대값
- 천하 지도 · 목록 도감 정리판을 원격 위로 옮기며 dex.html · tests/screen.cjs 는 새 도감 쪽을 택해, 원격의 「일상컷 한 줄」 과 게임 수 검사가 빠져 있었다
- dex.html — 새 도감의 크게 보기 위 줄에 lib/casual-note.js 의 한 줄을 다시(일상컷일 때만 · 목록 줄 · 펼친 일상컷 칸엔 없다). lib/casual-note.js · lib/sam.css 의 .lb-cnote · lib/words.js 의 dex.cnote.* 는 원격 것 그대로
- tests/screen.cjs — 원격의 일상컷 한 줄 검사를 새 도감 마크업으로(.dx-row[data-name] → 이름 칸을 눌러 줄 펼치기 → .dx-casuals 칸 → 크게 보기). 단정은 그대로: 목록엔 없고 색인을 안 받음 · 처음 열 때 한 번 · 필수 · 코스프레(GPT 고름) · 긴 Outfit 줄였다 펼침 · 색인에 없는 컷 · 넘침 · 콘솔. 게임 코스프레 게임 수는 원격처럼 목록에서 센다(박아 둔 20 → 스물넷에서 깨졌다)
- tests/draft2-screen.cjs — 낡은 기대값 둘: 「그림 있는 장수만 ≤ 60」 은 수 대신 나온 장수마다 그 세계 그림이 img.json 에 있는지로, 지명 시간 초과는 다시 그린 바로 그 틀에 눌러 누름이 사라지던 것(새 단추가 아직 Phaser 입력 목록에 없다 — 사람은 못 누르는 한 틀)이라 누르기 전에 두 틀 기다린다. 화면 코드는 그대로
- 폴드 커버 344×882 에서 실제 색인으로 크게 보기의 한 줄(필수 · 코스프레 · 옷 자유 펼침)이 보이는 것 확인
- 검사: tianxia-data · tianxia-core · tianxia-screen(143) · screen(229) · words · patch · fonts · draft2-data · draft2-rules(397) · draft2-screen(2 판) 통과

## 2026-11-17 · gpt · 우길 세계 선택 1·3·4, 일상·향 가게 주인 27장 등록
- 세계컷 3장 · 일상컷 21장 · 향 가게 주인 고유컷 3장. 판타지·메카는 선택한 GPT 설계 원본의 체형을 유지.
- 공식 등록기로 data/img.json 에 27장 추가. 공식 일상컷 색인기로 만든 우길 24줄을 추가하고 기존 장수·등록일·저장소 주소·색인 줄을 보존 확인.
- 세 세계 묶음 검사 통과. 의상 재단·배경·손 좌우·일부 크롭 차이는 개별 QA 에 기록. 반환된 원본은 재생성하지 않음. 판타지 코스프레 3번은 이미지 없는 출력 차단 뒤 동일 지시문 한 번 재시도로 생성.

## 2026-11-17 · claude · 코스프레 캐릭터 다른 표기(aka)로 세고 한글 붙이기
- 사용자 「응 둘 다 고쳐줘」(코스프레 캐릭터 이름이 명단과 달라 한글이 안 붙던 넷 · 원소 PATCH 차례)
- 계획기(쓴 것 세기)와 tools/casual-index.cjs 가 characters[].aka 를 그 캐릭터로 본다 — 기록의 Saladin · Cherie 가 Salladin · Sherry 로 세어진다. 색인은 명단에서 뺀 캐릭터 한글(retired_ko)도 읽는다
- data/game-cosplay.json(원본 sync — aka · 라나 · retired_ko) · data/casual-index.json 다시 씀: 코스프레 캐릭터 한글 전부. 검사: casual-index 통과, 계획기 세기 확인

## 2026-11-17 · claude · 게임 코스프레 사본 — 어린 캐릭터 뺌
- 사용자 「그러면 어린케릭터는 빼자. 어차피 원신쪽은 잘 알지도 못하는 케릭터들인데」
- data/game-cosplay.json — 게임공방 원본 sync: 어린 캐릭터 열셋(유피 포함)과 young 칸들이 빠짐. 이미 그린 그림은 그대로

## 2026-11-17 · claude · 도감 크게 보기 — 일상컷 한 줄(무엇으로 그렸나)
- 사용자 「전체 목록리스트에서 보는건 지저분하니까, 상세보기나 크게보기 일 때만 보이도록」 · 「우리쪽에서 고르는건 한글로 표시되게 해줘. gpt 쪽은 영어로 설계하니까 그건 어쩔 수 없이 놔두고」
- lib/casual-note.js — 새 모듈(원소 · pkm 과 글자 하나 다르지 않게): data/casual-index.json 을 크게 보기를 처음 열 때 한 번만 받아 파일 이름(<장수>_<세계>_<화풍>_f_casualN.webp)으로 줄을 찾고 「필수 · <갈래> — <옷> · <색>」 · 「필수 · 게임 코스프레 — <게임> · <캐릭터> · <재단>」(+GPT 고름) · 「<자유 설계 갈래> — <Outfit 영어, 길면 줄였다 누르면 펼침>」 · 「캐릭터만의 컷 — <직업>」 한 줄. 받기 실패 · 없는 줄이면 안 보인다
- dex.html — 크게 보기 위 줄 아래에 일상컷이면 한 줄(목록 칸은 그대로). words.js ?v=24 · sam.css ?v=8
- lib/words.js — dex.cnote.req · gpt · more · less
- lib/sam.css — .lb-cnote 작은 글 한 줄(12px · 가운데 · 펼침 글은 점선 밑줄)
- tests/screen.cjs — fixture 색인으로 목록엔 없음(색인도 안 받음) · 크게 보기 필수 · 코스프레 GPT · 자유 설계 줄였다 펼침 · 없는 컷 · 색인 한 번, 폰 · PC
- 검사: tests/screen.cjs 통과(180가지)

## 2026-11-17 · claude · 게임 코스프레 목록 사본 — 캐릭터 한글 이름 · 어린 캐릭터 young
- 사용자 2026-11-17 「응 캐릭터 한글 이름도 채워줘」 · 「코스튬의상이라 나이는 상관없는데」 → 「응 그렇게 해줘」
- data/game-cosplay.json — 원본(game-atelier tools/game-cosplay.cjs sync) 사본: 등장인물 많은 게임 열 곳의 characters 마다 ko, 어린 캐릭터 열둘 다시 넣음(테일즈위버 14 · 원신 124) · young: true(유피 포함 열셋) · young_cuts [knit, idol, mini_dress]. young 재단 고르기는 계획기 작업이 따로 한다
- data/casual-index.json — node tools/casual-index.cjs 로 다시 씀 — 바뀐 것은 cosplay.characterKo 뿐(+ built)

## 2026-11-17 · claude · 게임 코스프레 목록 — 다섯 게임 더해 스물넷
- 사용자 2026-11-17 「테일즈위버랑 DOA 는 KOF를 넣고 이건 코스튬 게임에도 넣어줘」 → 「DOA 는 5, KOF는 2002 로 나머지 두개도 추천대로 해줘」 — 게임공방에 다섯 편을 넣고 코스프레 목록에도
- data/game-cosplay.json — 원본(game-atelier tools/game-cosplay.cjs sync) 사본: 게임 열아홉 → 스물넷. 베요네타(주인공 하나), 테일즈위버 11 · 데드 오어 얼라이브 5 · 24 · 더 킹 오브 파이터즈 2002 · 40 · 원신 115(등장인물 많음 — 공식 플레이 캐릭터, 위키백과로 확인. 어린아이로 그려진 캐릭터는 뺐다)
- tests/casual-plan.cjs — 세계끼리 같은 옷 단언에서 게임 코스프레 칸을 뺐다: 옷은 「캐릭터 + 재단」 이라 재단만 같아도 다른 옷(계획기 check 의 outfitKey 와 같게). 목록이 늘며 표본이 바뀌어 두 세계가 다른 캐릭터의 코르셋 재단을 골라 걸렸다
- tests/screen.cjs — 게임 칸 수를 20 으로 박아 두어 게임이 늘면 깨진다 — 목록의 게임 수 + 1 로
- IMAGE_RULES.md · data/casual-tree.json(코스프레 설명 글) — 게임 열아홉 → 스물넷
- 검사: tests/casual-plan.cjs 통과

## 2026-11-17 · claude · 일상컷 색인 data/casual-index.json — 허브 「일상컷 목록」
- 사용자 「저거를 목록을 두고 확인할 수 있는 방법은 없을까? 위치는 허브가 좋을거 같은데 … 필수컷 만들 때 뜬 갈래랑 의상이랑, 게임코스튬 때 쓴 게임, 케릭터, 의상갈래 정도만」 → 「응 그렇게 진행해줘. 우리쪽에서 고르는건 한글로 표시되게 해줘. gpt 쪽은 영어로 설계하니까 그건 어쩔 수 없이 놔두고」
- tools/casual-index.cjs — 그림 저장소 둘의 records 에서 일상컷 기록(<세계>-casualN.<화풍>-ui.json, 막힌 · 다시 짠 곁가지 파일은 안 읽고 같은 컷은 한 줄)과 계획 파일의 필수 표시를 읽어 컷마다 한 줄: 필수(노출 갈래 · 세계 안 · 게임 코스프레, 옛 묶음은 상황 노출, 90번 캐릭터만의 컷) · 옷 계열 · 옷 · shade · 코스프레(게임 · 캐릭터 · 재단 · by planner/gpt) · 자유 설계(옷 자유 · 갈래 자유 + GPT Outfit 줄 영어 그대로). 우리 값은 표의 ko, 캐릭터는 characters[].ko → character_ko → null. 그림은 읽지 않는다
- data/casual-index.json — 첫 색인(4164 줄). 세 공방 같은 꼴(version 1) — 허브 casual.html 이 읽는다
- .github/workflows/register-images.yml — 등록 뒤 「일상컷 색인」 단계(시험 → 색인, 실패해도 img.json 은 커밋), 되커밋에 data/casual-index.json. 줄이 같으면 파일을 안 바꿔 매시 커밋이 없다
- tests/casual-index.cjs — 시험 저장소 둘로 꼴 · 한글 칸 · 곁가지 합치기 · 계획 필수 표시 · 코스프레 by · 캐릭터 한글 · Outfit 줄 · 그대로 두기. AGENTS 검사 줄

## 2026-11-17 · claude · 게임 코스프레 사본 — 원본과 다르면 계획기 경고
- 사용자 「게임공방에 게임 자료를 늘리면 아까 추가한 게임코스튬 갈래도 더 추가되게 할 수있을까?」 · 「이제 게임공방에 데이터를 추가한다면」 → 「응 진행해줘」
- data/game-cosplay.json — 게임공방 원본 sync(뺀 게임 excluded 칸이 더해짐 — 계획기는 games 만 읽는다)
- tools/casual-plan.cjs — 옆에 game-atelier 가 있고 사본이 원본과 다르면 「사본이 옛것 — sync」 경고(명령줄로 돌릴 때만, 계획은 막지 않음). 검사: 일상컷 계획기 검사(원래 실패 자리 그대로)
## 2026-11-17 · claude · 연도 판 추가 명단 — 문서: 설계 1-4 · AGENTS.md
- docs/DRAFT2_PLAN.md — 「1-4. 연도 판 추가 명단」 절: 무엇을 · 왜(옛 게임 명단만으로는 그해 땅을 쥔 세력이 지도에서 비었다) · 자료 꼴 · 합치는 자리(rules.js 의 view 하나) · 새 세력 색과 lordAs 기질의 까닭 · 균형 시뮬(3인 · 고수 · 전체, 연도 팩 넷 × 추가 명단 전 · 후 200판) 결과
- AGENTS.md — 화면 표의 새 판 줄(자료에 `data/draft2-roster.json`, 연도 판은 옛 명단 위에 추가 명단) · 설계 줄 · 천하 지도 자료 문단(그해 세력 표 = 옛 명단 + 추가 명단, 표 문서에 추가 명단 표)

## 2026-11-17 · claude · 천하 지도 — 연도 판도에 추가 명단: 유장 · 장로 · 장양 · 교주 · 왕랑 · 유요가 성을 가진다
- lib/tianxia-core.js — 추가 명단(`data/draft2-roster.json`)을 새 판 규칙 모듈에 넘긴다(합치는 곳은 rules.js 의 view 하나 — 여기서 다시 짓지 않는다). 막사 가운데(chiefOf)의 「roleMap 군주」 는 추가 명단의 roles 까지 합친 것으로 본다. 추가 명단을 못 받으면 옛 명단만으로 지금처럼(?v=4). lib/tianxia.js — 자료에 추가 명단을 같이 받는다(?v=5)
- data/tianxia.json — 195(`w194`): 하내 장양 · 한중 장로 · 성도 · 강주 · 영안 유장 · 교지 교주(사섭) · 회계 왕랑 · 시상 유요(주인 있는 성 12 → 20, 세력 10 → 20 — 성 가진 세력 7 → 13). 200: 교지 교주(26 → 27). 208: 장사 조위(한현) · 교지 교주(28 → 30). 여남(195)은 비워 둔다(사용자 「여남은 비워두자」). 195 `lords` 에 유요 · 왕랑 · 동탁(이각) · 황건(장연) · 유장 · 장로 · 재야(엄백호) · 한조정(동승), `notes` 에 새로 성을 가진 세력과 성 없는 새 세력(동탁 잔당 · 한조정 · 황건 · 재야)의 한 줄 — 추가 명단의 근거와 이미 있던 줄에서만 적었다. 근거가 낡은 두 줄(195 장안 · 여남의 「그해 세력 표에 없다」)만 말을 고쳤다
- docs/TIANXIA_SOURCES.md — 다시 뽑음. 판도마다 **추가 명단 표**(세력 · 장수 · 근거 · 출처)가 같이 나온다(tests/tianxia-data.cjs 가 뽑는다)
- index.html · dex.html — ?v= 올림(rules.js 6 · tianxia-core.js 4 · tianxia.js 5)
- tests/tianxia-data.cjs(그해 세력 표에 추가 명단의 세력 · 여남은 빈 채로 · 208 장사) · tests/tianxia-core.cjs(195 유장 6명 · 왕랑 2명 · 유요 1명 · 성 주인 · 가운데 · 208 조위에 한현, 황충은 아님 · 추가 명단 없이도 돈다) · tests/tianxia-screen.cjs(폰 — 195 범례의 劉 · 王, 유장군 · 왕랑군 막사, 208 조조군 막사의 한현)

## 2026-11-17 · claude · 새 판(draft2) — 연도 판 추가 명단 · 새 세력 유요 劉 · 왕랑 王
- data/draft2-roster.json(새 파일) — 연도 판 넷의 추가 명단(195 31명 · 200 22명 · 208 16명 · 263 1명 — 장수 · 세력 열쇠 · 근거 · 출처, `roles` 는 그해 군주). 사용자 「추가 명단 넣어서 채워주고, 추가 명단 기준으로 게임도 맞춰줘」 → 「새 판만 맞춰줘」 · 「한현(208 — 황충은 빼고), 주창 넣어주고, 유요, 왕랑은 세력을 따로 빼줘, 여남은 비워두자. 못채우는곳에는 유장, 장로 쪽 장수들 넣어줘」. 옛 게임 명단(`data/draft2-packs.json` — draft.html 에서 뽑은 것)과 draft.html 은 그대로다
- lib/draft2/rules.js — `buildDB` 의 여덟째 자료로 추가 명단을 받아 `view`(연도 팩) 한 곳에서 얹는다: 그해 장수 범위에 들고, 적힌 세력에 속하고(그 팩에 그해 이름이 있으면 그 이름 — 조위 → 조조군, 없으면 「유장군」 같은 별칭, 그것도 없으면 열쇠 그대로), roles 의 장수는 팩의 roleMap 과 같은 길로 그해 군주가 된다(195 이각 · 장연 · 왕랑, 200 장연). 군웅록 · 위촉오+군웅은 바뀌지 않는다(같은 씨앗이면 같은 판), 추가 명단이 없어도 돈다(?v=6). lib/draft2/scenes.js — 추가 명단을 같이 받는다(?v=8)
- data/draft2-factions.json — 새 세력 유요(劉 · 밝은 분홍 #E58FB0) · 왕랑(王 · 밝은 하늘색 #7CC0EA) — 사용자 「세력이름은 유요랑 왕랑의 성씨로 해줘」. 이웃(동오 주홍 · 유표 청록 · 원술 보라)과 갈리게 골랐다. 기치 · 결속 · 세력색 · 카드 칩은 다른 세력과 같은 길
- data/draft2-generals.json — `lordAs`: 이각 패도(동탁의 옛 장수로 그 잔당을 이끌었다 — 동탁과 같은 결) · 장연 수성(흑산 산채에서 205년까지 버텼다) · 왕랑 명문(조정이 임명한 태수 — 유요와 같은 결)
- tests/draft2-data.cjs(추가 명단의 이름이 설계표에 있고 그 팩 옛 명단엔 없음 · 세력 열쇠 · 근거 · 출처 · roles 와 lordAs · 새 세력 둘) · tests/draft2-rules.cjs(추가 장수가 범위 · 세력 · 군주로 · 새 세력 색과 도장 · 군웅록과 위촉오+군웅은 같은 씨앗이면 같은 판 · 추가 명단 없이도 끝까지)

## 2026-11-17 · claude · 천하 지도 — 문서: DESIGN.md · AGENTS.md 화면 표 · 설계 문서 195
- DESIGN.md(새 파일) — 이 공방의 길은 「천하 지도 → 진영 막사 → 장수」 이고 목록 도감은 곁길 · 다른 공방의 뼈대(머리 + 탭 줄 + 목록)를 복사해 오지 않는다 · 장식 틀은 지도 · 막사 · 목록 줄에 쓰지 않는다 · 새 화면은 폰(344×882) 시안부터 · 역사 사실을 지어내지 않는다
- AGENTS.md — 화면 표의 타이틀 · 군막 줄을 천하 지도 · 진영 막사 줄로, 도감 줄을 정리판으로. 자료 `data/tianxia.json`(lords 포함)과 표 문서 다시 뽑는 법 · 「새 그림」 규칙 한 줄 · 검사 목록에 tianxia-data · tianxia-core · tianxia-screen · fonts · 먼저 읽을 것에 DESIGN.md
- docs/superpowers/specs/2026-11-17-tianxia-map-design.md — 「194 군웅할거」 를 「195 군웅할거(195년 겨울)」 로(아래 칸의 사용자 지시), 확대는 단추 셋 · 두 번 누르기 없음
- sam.webmanifest 의 start_url(`./draft.html` — 게임 앱의 시작 주소)은 그대로 두었다 — 사용자에게 따로 묻는다

## 2026-11-17 · claude · 목록 도감 — 검토에서 나온 흠: 찾기는 모든 세력에서 · 크게 보기를 닫으면 주소 정리 · 판만 닫는 뒤로 가기
- dex.html — 찾는 말이 있으면 모든 세력에서 찾는다(머리는 「도감 · 찾는 중 — 모든 세력에서 N명」, 세력 줄 맨 앞에 「찾는 중 ✕」 단추 — 누르거나 찾는 말을 지우면 원래 세력으로, 세력을 고르면 찾는 말을 지운다). 전에는 고른 세력 안에서만 찾아 다른 세력의 장수가 「없다」 고 나왔다
- dex.html — `?card=` 로 들어와 크게 보기를 닫으면 주소에서 card · pic 을 지운다(새로 고치거나 다른 화면에 갔다 돌아와도 다시 열리지 않는다). `?faction=` 과 card 가 안 맞으면 그 장수가 든 세력 줄(군웅은 무리)을 연다. `?card=<이름>&pic=0` 처럼 pic 이 그 장수의 그림이 아니면 첫 그림을 연다(옛 즐겨찾기 주소가 줄만 보이고 그림이 안 열렸다)
- dex.html — 「‹ 지도」 는 이 공방의 지도 · 막사에서 넘어왔으면 뒤로 가기(막사로 돌아간다), 아니면 index.html. 도구 판을 연 채 뒤로 가기를 누르면 판만 닫힌다(크게 보기와 같은 방식 — 역사 한 칸 samgukSheet). 세력 줄에서 고른 세력이 화면 안으로 따라온다
- lib/sam.css — 크게 보기 아래 단추 셋 44px(a 는 줄 안 글자라 높이가 안 먹었다) · 떠 있는 동안 쪽 스크롤 잠금(html[data-lb]) · 「찾는 중」 단추 · 화풍 고르개는 이름표를 위에 두고 판의 폭을 다 쓴다(긴 이름은 말줄임)(?v=9). lib/words.js — dx.finding · dx.head.found · dx.find.clear(?v=27, 다른 화면은 ?v= 만)
- tests/screen.cjs — 도감 몫: 찾기(모든 세력 · 찾는 중 · 지우면 원래 세력) · 크게 보기 단추 44px · 뒤 목록 잠금 · 닫으면 주소에 card 없음 · 판을 연 채 뒤로 가기 · 안 맞는 faction · 옛 즐겨찾기 `?card=&pic=0` 이 크게 보기를 연다(전에는 줄이 뜨는지만 봤다) · 주소로 연 도감의 「‹ 지도」

## 2026-11-17 · claude · 천하 지도 · 진영 막사 — 검토에서 나온 흠: 가운데는 우두머리 · 확대 단추 · 땅 누르기 범위 · 판만 닫는 뒤로 가기
- lib/tianxia-core.js — `chiefOf(판도, 세력)`: 막사 가운데에 설 사람. 자료의 lords → 그해 세력 이름(원소군)이나 세력 열쇠에 이름이 든 군주 → roleMap 으로 군주가 된 장수 → 첫 군주 → 군주 없는 무리는 첫 장수. 200 원소군의 가운데가 유비, 군웅록 동오가 손견, 263 진이 조환이던 것을 고친다. 주소에서 온 열쇠(`?f=constructor` · `__proto__` · `toString`)는 없는 세력으로(흰 화면이었다), `?today=` 가 없는 날짜(2026-13-45)면 기기 날짜로(?v=3)
- data/tianxia.json — 판도마다 `lords`(이름으로 못 가리는 곳만): 군웅록 동오 손권 · 195 도겸(서주) 유비 · 200 동오 손책 · 208 동오 손권 · 263 진 사마소 · 동오 손호 · 촉한 유선. 263 여름의 실제 오 황제는 손휴(264년 죽음)인데 장수 표에 없어 사용자가 정한 대로 손호를 세웠다. note 의 「x · y 는 잠정값」 을 고침. docs/TIANXIA_SOURCES.md — 다시 뽑음
- lib/tianxia.js · lib/tianxia.css — 지도: 두 번 누르기 확대를 뺐다(땅 위에선 첫 누르기가 막사로 들어가 버렸다) → 지도 밖 한 줄에 − · ＋ · 전체 보기 단추 셋(44px, 도움말 옆). 판도 설명(when)은 지도 위가 아니라 위 막대에(PC 에서 지도에 겹쳐 안 읽혔다). 세력색이 보이는 범위(성에서 지도 폭의 12.5%)와 눌리는 범위를 맞추고(전에는 8% — 색이 보이는데 안 눌렸다) 색은 지도 그림 안에서 자른다, 지도 밖 띠는 땅이 아니다. 지도를 끈 뒤 키보드(Enter)로 성 누르기가 먹는다. 확대 · 자리는 이 탭 안에서 기억(samguk_tianxia_zoom — 막사 · 도감에 갔다 와도 그대로). 성 이름에 옅은 판 + 글자 그림자 — 바탕 그림 여섯 장 모두에서 읽히게(주인 없는 성은 가는 글씨 · 더 옅은 판으로 약하게). 군웅록에서 사람 이름 그대로인 세력(원소 · 여포 · 장수 …)은 범례 · 막사 머리에 「○○군」
- lib/tianxia.js — 막사: 가운데 = chiefOf, 역할을 걸러도 가운데는 그대로 · 0명인 역할 단추는 못 누른다 · 「목록으로 보기」 는 그 막사 장수가 가장 많이 든 목록 세력(군웅이면 무리)으로. 도구 상자: 연 채 뒤로 가기를 누르면 판만 닫힌다(역사 한 칸 txSheet) · 최근 그림 여덟은 장수마다 가장 늦은 한 장. 도감에서 확인하고 돌아오면(pageshow · visibilitychange) 지도 · 막사의 「새 그림」 점을 다시 셈한다
- lib/words.js — tx.zoom.* · tx.army · tx.hint(?v=27). index.html — ?v= 올림(tianxia.js 4 · tianxia.css 3 · tianxia-core.js 3)
- tests/tianxia-core.cjs — 가운데(200 원소군 · 263 진 · 군웅록 동오 · 군주 없는 무리 · 모든 막사) · lords 가 그 세력 장수인지 · 주소에서 온 열쇠 · 없는 날짜. tests/tianxia-screen.cjs — 가운데 · 역할 걸러도 그대로 · 못 누르는 역할 단추 · 확대 단추 셋 · 두 번 누르기 없음 · 끈 뒤 Enter · 확대 기억 · 땅 누르기 범위와 자르기 · 판을 연 채 뒤로 가기 · 막사 → 장수 → 닫기 → 막사 → 지도 · 확인하고 돌아오면 점이 꺼지고 더 늦은 등록이면 다시 켜짐 · 바탕 그림을 받으면 .tx-map 배경이 그 주소(가짜 그림) · PC 에서 판도 설명이 지도 밖. 빈 단정(`count() >= 0`)을 그림 있는 얼굴 수로 바꿈
- 그대로 둔 것 — 결의 선을 직접 누르기 어려운 것(이름 단추로 된다) · draft.html · draft2.html 에서 지도로 돌아오는 길(게임은 손대지 않는다) · 195 건업 · 오의 기준 · 확대 때 표지가 같이 커지는 것 · 위아래 빈 띠

## 2026-11-17 · claude · 천하 지도 — 군웅할거 판도를 195년 겨울로
- data/tianxia.json · docs/TIANXIA_SOURCES.md — 사용자 「보통 군웅할거 연도를 195년으로 쓰긴하던데」 → 「195년 여름으로 옮겨줘」 → (여름엔 조조가 아직 견성 한 점이고 손책이 강을 건너기 전이라) 「겨울로 해줘」: 판도 `w194`(팩 열쇠는 그대로 — 게임의 팩 이름 「군웅할거 194」 도 그대로)의 이름을 「195 군웅할거」 로, 시점을 195년 12월 말로 바꾸고 성의 주인을 다시 확인했다. 달라진 것 — 진류가 여포에서 조위로(12월 옹구 함락 · 연주 평정), 건업이 동오로(손책의 도강 · 곡아 입성 — 자치통감이 달 없이 195년 끝에 적어 근거가 약하다), 복양 · 북평은 가릴 수 없어 주인 없음, 여포 · 공손찬 · 장수는 성 없는 세력. 주인 있는 성 12곳. 소패 · 하비는 세력 열쇠 「도겸」(서주군) 그대로이고 유비가 물려받은 사정을 근거 줄에 적었다

## 2026-11-17 · claude · 천하 지도 — 성 자리를 바탕 지도 그림에 맞춤
- data/tianxia.json — 성 34곳의 x · y 를 기준 지도 그림(무협 밝은 판 — 사용자가 고른 2번)의 강 · 분지 · 해안에 맞췄다(황하 북쪽에 업 · 남피 · 하내, 장강 남쪽에 건업 · 시상, 분지 안에 성도 · 강주, 호수 남쪽에 장사). 여섯 장이 같은 지형이라 세계 · 밝기와 상관없이 같은 자리. 실제 그림을 얹어 폰 크기로 찍어 봤다

## 2026-11-17 · claude · 목록 도감 정리판 — 그림이 먼저 · 군웅 세력 줄 · 도구 판 · 그림 없음 · 새 그림 표시
- 사용자 「도감에 그림 없는 장수와 최근에 그림이 등록된 장수가 한눈에」 · 「도감의 최근 등록은 1일 이내로」 · 「내가 확인 시에 없어지게」 — 폰 첫 화면이 조작 칸으로 차서 장수 그림이 안 보이던 것을 고친다
- dex.html — 머리 항해 · 장식 틀 섹션 · 위에 붙는 조작 판을 빼고: 먹빛 머리(도감 · 세력 · 장수 수 · 그린 칸) + 옆으로 넘기는 세력 줄(위 · 촉 · 오 · 군웅의 무리 열넷 — 설계표 camps 차례 · 군웅 전체, 그 줄에 새 그림이 있으면 점) + 장수 줄(세계 셋의 작은 세로 그림 — 없는 세계는 빈 칸, 누르면 생성기 · 이름 · 역할 · 캐릭터만의 컷 직업 · 설계 상태 · 능력치 한 줄). 이름 칸을 누르면 일상컷 · 설계 요약 · 일화가 펼쳐진다. 오른쪽 아래 단추 하나(도구 판)에 찾기 · 걸러 보기(그림 있는 것만 · 새 그림만 · 그림 없는 것만) · 새 그림 모두 확인 · 보기 갈래 · 세계 · 화풍 고르개 · 설계 걸러 보기 · 역할로 가기 · 즐겨찾기 · 세력 설명, 왼쪽 아래 「‹ 지도」
- 주소 — faction 에 군웅의 무리 열쇠(yuanshao · dong …)도 받는다(qun 은 군웅 전체 그대로), only=new|none(only=1 은 그대로 그림 있는 것만). ?card= 만 오면 그 장수의 첫 그림을 연다(막사에서 장수를 누른 길 — 그림 없는 장수는 줄을 펼친다), ?card=&pic= 은 전과 같다
- 표시 둘 — 그림 없는 장수는 빈 칸에 성씨 도장 글자가 흐리게 + 「그림 없음」(data-art="0"), 새 그림(가장 늦은 등록이 오늘 · 어제, 아직 확인 안 함)은 「새 그림」 표지와 점(data-new="1"). 그 장수의 그림을 크게 열면 확인으로 치고 꺼진다(lib/tianxia-core.js 의 seen — samguk_seen_v1, 더 늦은 등록이 생기면 다시 켜진다)
- lib/sam.css — 정리판 줄(.dx-*)을 더하고 옛 도감 · 군막만 쓰던 줄(.dex-pick · .dex-toc · .sam-card · .home-doors · .recent-grid · .nation-* …)을 지움(?v=8). lib/words.js — dx.* · 짧은 능력치 이름(?v=26). 다른 화면은 ?v= 만
- tests/screen.cjs — 도감 몫을 정리판 기대값으로(세력 줄 · 장수 줄 · 도구 판 · 걸러 보기 셋 · 화풍 · 무리 주소), 폴드 커버 344×882 몫(첫 화면에 장수 줄 · 그림 없음 · 새 그림이 열어 보면 꺼지고 새로 고쳐도 꺼진 채 · 하루 넘긴 등록 · ?card= · 옛 즐겨찾기 주소)을 더함. ONLY=dex 처럼 바꾼 화면 몫만 돌릴 수 있다

## 2026-11-17 · claude · 진영 막사 — 군주와 둘레의 장수 · 결의 선 · 역할 걸러 보기
- lib/tianxia.js · lib/tianxia.css — 지도에서 세력(범례 · 성 · 땅)을 누르면 같은 화면의 둘째 층 「진영 막사」(주소 &f=<세력>, 뒤로 가기 · 「‹ 천하 지도」 는 지도로). 머리(세력 도장 한 글자 · 그해의 이름(조조군 · 유비군) · 그 세력의 한 줄 · 가진 성 — 성이 없으면 「떠도는 세력」), 가운데 군주(군주가 없는 무리는 첫 장수), 둘레에 장수(화면 폭에서 셈한 수 — 폰 344 에서 열하나, 군주와 결의로 묶인 장수 · 그림 있는 장수가 먼저), 나머지는 아래 줄(옆으로 넘기기, 많으면 두세 줄). 결의 선은 둘레에 든 사이만(결의 붉은 선 · 혈연 금빛 · 불화 점선, 주군과 신하는 흐린 선), 결의 이름이나 선을 누르면 글 칸에 그 사람들. 역할 걸러 보기(전부 · 무장 · 책사 · 문관 — 군주는 남는다), 「목록으로 보기」(dex.html?faction=)
- 얼굴 — 고른 세계의 세계 그림(없으면 다른 세계) 썸네일, 그림 없는 장수는 세력색 바탕에 성씨 도장 글자를 흐리게(점선 테두리), 새 그림(오늘 · 어제 등록, 아직 확인 안 함)은 붉은 점. 누르면 dex.html?faction=&card=. 지도 범례는 연도 판도에서 그해의 이름으로
- 들어오는 움직임은 lib/motion-fx.js(누른 자리에서 커지며 — 움직임 줄이기면 바로). lib/tianxia-core.js — filesOf 를 내보냄. lib/words.js — 막사 낱말(?v=25). index.html — ?v= 올림
- tests/tianxia-screen.cjs — 막사: 장수 수 = 그해 그 세력 전부(가운데 + 둘레 + 아래 줄) · 얼굴이 겹치지 않음 · 결의 선 · 누르는 자리 44px · 역할 걸러 보기 · 그림 없음 · 새 그림 · 뒤로 · 가장 큰 막사(조위 67) · 그림 없는 막사 · 군주 없는 무리 · 263 떠도는 세력 · 그해에 없는 세력의 주소

## 2026-11-17 · claude · 첫 화면을 천하 지도로 — 판도 다섯 · 세계 셋 · 도구 상자
- 사용자 「통일감보다는 각자 개성이 보이는게 난 더 좋아」 · 「약간 코에이 삼국지의 지도 같은 느낌이 나겠네」 — 공방에 들어오면 목록이 아니라 천하 지도가 보인다(설계 docs/superpowers/specs/2026-11-17-tianxia-map-design.md)
- index.html — 옛 타이틀(배경 장면 · 큰 메뉴 · 공간 ◀ ▶)을 지우고 천하 지도 화면으로. 꽃 장식 틀 · 공방 뼈대 CSS 는 싣지 않는다. 예전 게임 주소(?daily · ?local · #sam-transfer)는 그대로 draft.html 로
- lib/tianxia.js · lib/tianxia.css — 지도 층: 성 표지(마름모, 색 = 그해 주인 · 주인 없는 성은 흐린 빈 표지)와 세력의 땅(성마다 세력색 번짐), 위 막대(공방 이름 · 그 판도의 한 줄 · ⚙), 범례(그해 장수가 있는 세력 — 성 많은 차례, 성 없는 세력은 끝에 「떠도는 세력」, 새 그림이 있으면 점), 아래 막대(판도 다섯 · 세계 셋). 지도는 끌기 · 두 손가락 · 두 번 누르기 · 휠로 확대(처음엔 전체, 밖으로 못 나감), 땅을 누르면 가장 가까운 성의 주인 세력. 성 이름은 덜 겹치는 쪽(아래 · 오른쪽 · 왼쪽 · 위)에. 고른 판도 · 세계는 주소(?era=&w=)와 이 브라우저(samguk_tianxia_v1)에. 세계 × 공간의 밝기마다 임시 바탕(종이색 + 강 · 해안 윤곽) — 바탕 그림(그림 저장소 backgrounds/tianxia/<세계>-<light|dark>.webp)은 받아지면 쓴다
- 도구 상자(⚙) — 옛 메뉴(드래프트 · 새 판 · 전장 · 도감 · 화풍 · 프롬프트 · API) · 새 그림 모두 확인 · 최근 그림 여덟 · 공간 아홉 · 패치 기록(최근 열두 칸)
- hall.html — 옛 군막은 지도로 넘긴다(주소의 ? 뒤 · # 그대로). lib/workspace-ui.js — 머리 항해의 첫 탭이 index.html(천하 지도)로(?v=8). lib/words.js — tx.* 더하고 옛 title.* · 군막 home.* 를 지움(?v=24, 다른 화면은 ?v= 만)
- tests/tianxia-screen.cjs — 폰 344×882 터치: 성 34 · 판도 · 세계 · 범례(떠도는 세력 · 새 그림 점) · 누르는 자리 44px · 확대 · 기억 · 옛 주소 · 도구 상자 · 저장이 막힌 브라우저 · PC. tests/screen.cjs — 옛 타이틀 · 군막 몫을 뺌(ESM_DIR 에 preact 가 없으면 esm.sh 에서 받는다). tests/fonts.cjs — 한자 글꼴 줄을 index.html(세력 한 글자 포함) · dex.html 에서 본다

## 2026-11-17 · claude · 천하 지도 셈 모듈 — 판도별 세력 · 막사 · 결의 · 새 그림 판정
- lib/tianxia-core.js — 지도 · 막사 · 목록 도감이 같이 쓸 셈(window.Tianxia / node require). 세력 나눔은 새 판 규칙 모듈(lib/draft2/rules.js 의 view · facOf)을 읽기만 해서 다시 쓴다 — 그해 이름(조조군)은 세력 열쇠(조위)로. 군웅록은 279명이 모두 어느 막사에든 들고, 연도 판도는 그해 장수만. 성 없는 세력(263 회남 · 군웅록의 한조정 · 재야)은 범례 끝의 떠도는 세력. 새 그림은 가장 늦은 등록이 오늘 · 어제(한국 시간)이고 확인한 날짜보다 늦을 때, 확인 기록은 samguk_seen_v1(저장이 막히면 메모리로).
- tests/tianxia-core.cjs — 279명 빠짐없음 · 판도마다 막사 합 = 그해 장수 · 땅 없는 세력은 끝 · 결의 갈래(결의 · 혈연 · 불화) · 날짜 경계(그저께 · 달 · 해 넘김 · 확인 뒤 더 늦은 등록).

## 2026-11-17 · claude · 천하 지도 자료 — 성 서른넷 · 판도 다섯의 주인과 근거
- data/tianxia.json — 천하 지도(첫 화면)가 읽을 자료. 성 34 · 판도 다섯(군웅록 · 194 · 200 · 208 · 263)마다 성의 주인(새 판 세력 열쇠) · 근거 한 줄 · 확인한 주소 · 세력의 한 줄. 웹에서 확인이 안 되거나 그해 세력 표에 없는 쪽이 가진 성은 주인 없음(null)으로 두었다. 군웅록은 가상 판도(땅 넓이는 사실이 아니다). 성 자리는 잠정값.
- tests/tianxia-data.cjs — 자료의 꼴 · 세력 열쇠 · 그해 세력 표 밖의 세력에게 성을 주지 않았는지 · 근거와 출처 · 성 사이 거리. `--write` 로 아래 표를 뽑고, 평소엔 표가 자료와 같은지 본다.
- docs/TIANXIA_SOURCES.md — 사용자가 훑어볼 연도별 표(주인 · 근거 · 출처, 주인 없음은 따로). 자료에서 뽑은 것이라 손으로 고치지 않는다.

## 2026-11-17 · gpt · 보즐 세계 선택 1·1·2, 일상·지도 제작자 27장 등록
- data/img.json — 공식 등록기로 세계 3장 · 일상 21장 · 지도 제작자 고유컷 3장 추가. 다른 장수·화풍·등록일·저장소 주소 보존 검증.
- sam-atelier-img-2 records/보즐 — 선택 번호, 실제 지시문, 자유 설계, 참조 원본 해시, 세 세계 계획과 개별 QA. 일부 의상·색·좌우 손·크롭 차이는 그대로 기록. 이미지가 반환되지 않은 거절만 규칙대로 재시도했고, 반환된 원본을 노출검열 사유로 재생성하지 않음.

## 2026-11-17 · gpt · 순유 세계 선택 3·2·2, 일상·약재상 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장 · 일상 21장 · 약재상 고유컷 3장 추가. 기존 장수·화풍·등록일·저장소 주소 보존 검증.
- sam-atelier-img-2 records/순유 — 실제 지시문·자유 설계·선택 번호·참조 PNG 해시·계획·개별 QA. 세계컷 원거리 기병, 일부 크롭·헤어·배경·손 좌우·의상 차이는 그대로 기록. 생성 완료 원본 재생성 없음. 판타지 일상1은 이미지 없는 출력 차단 뒤 같은 지시문 한 번으로 생성.

## 2026-11-16 · claude · 일상컷 옷 색 — 색 묶음 대신 구체 색(shade) 하나
- 사용자 「수영복 중에 색이 분홍색으로 지정되어 있는게 있어?」 → 「응 너무 많아」 → 분홍 빼기는 거절 → 「응 그렇게 진행해줘」 — 묶음 글의 「such as A, B, C」 를 GPT 가 맨 앞 예시로 골라(파스텔 → 분홍 · 비비드 → 체리 레드 · 어스톤 → 카멜) 모든 옷이 쏠렸다
- lib/prompt-spec.js — CASUAL.colors 여덟 묶음마다 shades(key · ko · en · hue, 46) · 색상 갈래 hues · 머리색 읽기 hueRx
- lib/prompt-sam.js — 옷 줄 {color} 자리에 shade en 하나(글 틀 그대로). shade 없는 장면은 hash(카드|세계|번호)로 그 묶음 shade, 머리색 hue 피함(shadeOf · shadeAuto · hairHue · hueOf). 기록 장면에 정한 shade 를 적는다(casualRecord, SCENE_V2 에 shade)
- tools/casual-plan.cjs — shadeize: 묶음 안 같은 shade 금지 · 머리색 hue 피함 · 같은 hue 되도록 피함 · 덜 쓴 것 먼저(shadeUsage — 코스프레와 같은 곳의 그린 기록 scene.shade + 계획 예약 + 이번 배치). 색 고정 옷 · 코스프레 · 자유 설계엔 없음, check 가 묶음 밖 · 겹침을 잡는다
- lib/studio.js · lib/words.js — 생성기 「옷 색」 아래 「색」 단계(자동 = 결정 규칙 · 또는 shade 직접, 묶음을 바꾸면 뗀다). prompt.html · promptapi.html 외 ?v= 올림
- tests/casual-plan.cjs · prompt-v2.cjs · screen.cjs · api-draw.cjs — shade 단언(분포 · 덜 쓴 것 먼저 · 분홍 머리 · 옛 장면 결정적 · stage 기록에 shade), IMAGE_RULES 옷 색 절

## 2026-11-16 · gpt · 장소 세계 선택 4·2·2, 일상·요리 평론가 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장 · 일상 21장 · 요리 평론가 고유컷 3장 추가. 기존 장수·화풍·등록일·저장소 주소 보존.
- sam-atelier-img-2 records/장소 — 실제 지시문·선택 번호·참조 PNG 해시·계획·개별 QA. 중세 판타지 일상 1·5번의 추가 손·팔 연결 오류는 동일 지시문으로 각각 한 번 다시 생성하고 앞 원본 해시와 검수를 보존. 일부 의상·헤어·구도·좌우 손 지정 차이는 QA에 기록. 노출 검열 사유 재생성 없음.

## 2026-11-16 · gpt · 곽가 세계 선택 4·4·4, 일상·천문 관측자 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장 · 일상 21장 · 천문 관측자 고유컷 3장 추가. 다른 장수·화풍·등록일·저장소 주소 보존 확인.
- sam-atelier-img-2 records/곽가 — 실제 지시문·참조 PNG 해시·계획·개별 QA 기록. 세계컷의 원거리 기병 및 일부 머리 모양·자세 차이는 검수에 남기고 원본 보존. 모든 완성 이미지 재생성 없음.

## 2026-11-16 · gpt · 공손찬 세계 선택 2·3·1, 일상·세탁소 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장 · 일상 21장 · 세탁소 고유컷 3장 추가. 기존 장수·화풍·등록일·주소 보존.
- sam-atelier-img-2 records/공손찬 — 실제 지시문·참조 해시·계획·개별 QA 및 생성 세션 기록. 결과 없는 요청은 동일 문구로 재요청했고, 지연 반환이 겹친 경우 먼저 완성된 원본을 보존했다. 노출 검열을 위한 원본 교체 없이 의상·표정·구도·세계 표현 차이를 기록.

## 2026-11-16 · gpt · 조비 세계 선택 4·3·1, 일상·화가 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장 · 일상 21장 · 화가 직업컷 3장 추가. 기존 장수·화풍·등록일·저장소 주소 보존.
- sam-atelier-img-2 records/조비 — 선택 원본, 실제 지시문·참조 해시·계획·개별 QA 기록. 메카 일상 2·3·5번의 결과 없는 생성 거절은 지시문 변경 없이 한 번 재시도해 성공. 완성 이미지 재생성 없음. 일부 구도·의상 장식·배경 문자·소품 차이는 QA에 남기고 원본 보존.

## 2026-11-16 · gpt · 황월영 세계 선택 1·4·3, 일상·발명가 27장 등록
- data/img.json — 공식 등록기로 세계 3장 · 일상 21장 · 발명가 직업컷 3장을 추가. 기존 장수 · 화풍 · 등록일 · 저장소 주소를 보존.
- sam-atelier-img-2 records/황월영 — 실제 지시문 · 참조 해시 · 계획 · 개별 QA. 삼국시대 일상 1번은 결과 파일 없는 생성 차단 3회 후 규정에 따라 low 단계에서 생성. 완성 이미지 재생성 없음. 삼국시대 일상 7번 시선 차이는 QA 예외로 보존.

## 2026-11-16 · claude · 상황 노출 — 일반 컷 하나에 늘 한 장
- 사용자 「게임 코스튬 하기 전 필수였던 상황 노출엔 어떤 장면들이 있었지?」 → 「지금 필수가 아닌 일상컷 장면 하나를 이걸로 써도 상관은 없겠네」 → 「응 늘 1장은 나오게 맞춰줘」
- 게임 코스프레 구성에서 상황 노출을 일반 컷(필수 · 코스튬 · 자유 설계 칸이 아닌 컷) 하나에 늘 얹는다. 삼국지 · 원소 — SITU_RATE 0.5 → 1, 맞는 옷의 일반 컷이 없어 못 얹은 묶음은 계획기가 다시 짠다(그 세계에 이미 상황 컷이 있으면 그대로). pkm — 게임 코스프레 구성에서도 chooseSitu(상황 컷을 먼저, 안 되면 자유 설계 칸을 먼저 정한 뒤), 상황 컷엔 얼굴 클로즈업을 안 주고 이 구성의 얼굴 클로즈업은 한 장까지(일반 컷이 적어 자리가 모자랐다), 안 되면 다른 씨앗으로(옛 v1 은 건너뜀)
- 검사 기대값(삼국지 표본 묶음 상황 n · 원소 문구 · pkm 새 구성 상황 한 장 · 옛 구성 판정 · 묶음 검사)과 문서 고침

## 2026-11-16 · gpt · 하후연 세계 선택 1·2·1, 일상·육상 선수 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장·일상 21장·육상 선수 전용 3장 추가. 기존 장수·화풍·파일·등록 날짜·주소 보존.
- sam-atelier-img-2 records/하후연 — 세계 선택, 계획, 실제 프롬프트 해시·참조 PNG 해시·개별 QA 기록. 판타지 3·6번과 메카 2번의 결과 없는 생성 거절은 동일 문구 한 번 재시도로 성공. 노출 단계 변경 및 완성 이미지 재생성 없음. 메카 세계컷의 장병기 변형과 일상 장식·구도 차이는 QA에 남기고 사용자 선택 원본 보존.

## 2026-11-16 · claude · 게임 코스프레 — 쓴 것은 이 공방 그림 저장소에서만
- 사용자 「각 공방마다 게임 코스튬을 서로 읽고 관리한다고 했잖아? 그게 안되면 어떻게 작동해?」(없는 저장소는 조용히 건너뛰어 다른 세션에선 못 막았다) → 「공방별로 따로 두는건?」 → 「응 그렇게 진행해줘」
- 계획기의 쓴 것 읽기(그린 기록 + 계획 예약)를 이 공방 그림 저장소만으로(삼국지 sam-atelier-img · -2, 원소 element-atelier-img, pkm pkm-atelier-img ~ -5). 다른 공방과는 같은 캐릭터가 나올 수 있다 · 공방마다 목록을 통째로 쓴다
- 이 공방 그림 저장소가 없으면 계획기가 멈춘다(삼국지 · 원소 cosplayReposOk — 하나라도 없으면, pkm — 하나도 없으면 멈추고 일부 없으면 알림). 일부러 비우려면 --cosplay-usage none(pkm --cosplay-repos). 계획 파일에 읽은 저장소(cosplayRead, 삼국지 · 원소). 문서 · 검사 같이

## 2026-11-16 · gpt · 진궁 세계 선택 2·4·1, 일상·열쇠장이 27장 등록
- data/img.json — 공식 등록기로 선택 세계 3장·일상 21장·전용 직업컷 3장 추가. 다른 장수·기존 화풍·날짜·주소 보존.
- sam-atelier-img-2 records/진궁 — 실제 프롬프트·참조 원본 해시·계획·개별 QA 기록. 생성 거절 4회 뒤 동일 문구 재시도(삼국 2·5번)와 판타지 2번 노출 한 단계 조정 후 생성. 완성 이미지 재생성 없음. 배경·장식·머리 묶음 등의 차이는 QA에 기록하고 원본 보존.

## 2026-11-16 · claude · 게임 코스프레 — 캐릭터를 계획기가 정하고, 예약도 「쓴 것」 으로 센다
- 사용자 「삼국지 공방에서만 벌써 오버워치 메르시가 4케릭터안에서 2번이나 나왔어」 → 「응 그래」 — 등장인물 많은 게임 1회차를 그리는 쪽이 골라 계획엔 이름이 비었고, 미리 짠 계획끼리 서로 못 봐 「already used: none yet」 으로 유명한 캐릭터가 되풀이됐다
- tools/casual-plan.cjs — pickCosplay: 등장인물 많은 게임도 data/game-cosplay.json 의 characters 에서 아직 안 쓰고 예약도 안 된 캐릭터를 무작위(여자 2 · 남자 1)로 정한다(text.assigned), 목록을 다 쓰면 2회차(text.again). cosplayUsage: 그린 기록 + 아직 안 그린 계획의 예약(삼국 · 원소 계획 파일, pkm 예약 · 장부 reserved — 나이와 상관없이, 같은 컷은 카드 · 세계 · 화풍 · 번호로 한 번). 주인공 하나 게임은 기록 이름이 달라도(Geralt · Geralt of Rivia) 그 주인공으로 센다. --recosplay <계획 파일>(안 그린 코스프레 칸만 다시 짜기) · --recosplay-list
- lib/prompt-sam.js — 캐릭터가 찬 1회차는 text.assigned. 옛 pick 칸 지시문 · tools/prompt-pack.cjs 안내(「옛 계획에만 — 1회차 채우기」) · tools/api-draw.cjs --cosplay 처리는 그대로 둔다. prompt.html · promptapi.html ?v=42
- data/game-cosplay.json — game-atelier 원본의 새 사본(characters · text.assigned). 검사 tests/casual-plan.cjs · prompt-v2.cjs 단언을 새 규칙으로, 문서 IMAGE_RULES · IMAGE_AUTOMATION · AGENTS

## 2026-11-16 · claude · 게임 코스프레 — 인원 많은 게임일수록 자주(남은 인원의 제곱근 무게)
- 사용자 「케릭터 수 많은 게임일수록 더 많이 선택되게 해줘」 → 표 셋(인원 그대로 · 제곱근 · 많음 3배) 중 「B로해줘」
- 게임 고르기를 「덜 쓴 게임 먼저」 에서 남은 인원의 제곱근 무게 무작위로 — 주인공 하나 게임 √(남은 재단/11), 등장인물 많은 게임 1회차 √(roster − 쓴 캐릭터), 2회차 √(남은 캐릭터 × 재단 / 11). 빈 기록에서 2만 번: LoL 약 19% · WoW 18% · 오버워치 10% · 창세기전 9% · 스타 8% · FF7 7% · 랑그릿사 7% · 스파2 6% · 주인공 하나 각 약 1.5%(세 공방 같다). 다 찬 게임은 그대로 빠진다
- 계획기 검사의 「덜 쓴 게임 먼저 · 고루」 단언을 무게 고르기 단언(빈 기록 4000번 — LoL 이 주인공 하나 게임의 다섯 배 넘게, 주인공 하나도 나온다)과 「다른 게임을 다 채워 남은 게임 하나」 꼴로 바꿨다. 문서 · 주석의 같은 말도

## 2026-11-16 · gpt · 순욱 선택 세계컷 3·1·1과 일상·창구 서기 27장 등록
- data/img.json — 공식 등록기로 세계 3장·일상 21장·전용 직업컷 3장 추가. 다른 장수·기존 화풍·날짜·이미지 주소 보존.
- sam-atelier-img-2 records/순욱 — 참조 원본 해시·실제 프롬프트·계획·1024×1536·개별 QA 기록. 삼국 코스프레의 검 소품과 메카 코스프레의 머리 길이 차이는 QA에 기록하고 원본 보존. 생성 이미지 재생성 없음.

## 2026-11-16 · gpt · 화웅 세계 선택 2·2·1, 27장 도감 등록
- data/img.json — 선택 세계컷 3장과 세계별 일상 7장·전용 직업컷 1장을 등록기로 추가. 다른 장수와 기존 화풍 보존.
- 그림 저장소 records/화웅 — 1024×1536·참조 원본·계획 검사·개별 QA 기록. 의상·머리 길이·프레이밍 차이는 생성 원본과 함께 기록하며 노출 검수로 재생성하지 않음.

## 2026-11-15 · gpt · 황개 세계 선택 4·4·4, 27장 등록
- 기본 화풍 kr_drawn_rim_dewy: 선택한 GPT 자유 설계 세계컷 3장과 세계마다 일상 7장·전용 직업컷 1장(총 27장). 기존 화풍과 다른 장수 자료 보존.
- 일상 계획·파일명·1024×1536 검사 통과. 머리 길이·배경·일부 의상 차이는 각 그림 QA에 실패로 기록하고 생성 원본 그대로 보존. 노출 검열을 이유로 재생성하지 않음.

# 패치 기록

파일을 고친 쪽이 직접 한 칸 적는다. 규칙은 `AGENTS.md` 의 "6. 고쳤으면 적는다" 에 있다.

모양은 두 줄이 전부다. 한 칸은 `##` 으로 시작하고 `날짜 · 누가 · 무엇을 바꿨나` 를
가운뎃점으로 나눈다. 그 아래 `-` 줄에 `파일 — 왜/무엇` 을 파일마다 하나씩 적는다.
날짜는 `2026-11-02` 꼴, 누가는 `claude` 또는 `gpt`, 새 칸이 위로 간다.
이 안내글은 첫 `##` 앞이라 읽히지 않는다. `node tests/patch.cjs` 가 모양을 본다.

## 2026-11-15 · gpt · 마초 선택 세계컷과 일상·직조공 27장 등록
- sam-atelier-img-2 img/마초_*_kr_drawn_rim_dewy_f*.webp · records/마초/ — 선택 4·4·1 세계컷 3장과 참조 기반 일상 21장·직조공 전용컷 3장. 반환된 원본은 재생성 없이 보존. 삼국시대 일상3은 실제 출력 거절 뒤 노출 단계를 낮춰 생성, 판타지 일상3은 단계별 거절 뒤 계획기로 해당 컷만 교체해 생성, 판타지 직조공 컷은 같은 지시문 재시도에서 반환. 모든 시도와 의상·헤어·구도 차이는 QA에 기록.
- data/img.json — 공식 등록기로 27장 추가, 기존 장수·화풍·주소·날짜 보존. 세 세계의 일상 묶음 검사와 27장 크기·원본 해시·참조 해시 검증 통과. 직조공 90번은 세계별 다른 작업 자세이며, 공통 작업장 열쇠 알림은 고유 직업 표의 기존 설계에 따른 것.

## 2026-11-15 · gpt · 장각 선택 세계컷과 일상·점술가 27장 등록
- sam-atelier-img-2 img/장각_*_kr_drawn_rim_dewy_f*.webp · records/장각/ — 선택 1·2·2 세계컷 3장과 참조 기반 일상 21장·점술가 전용컷 3장. 반환된 원본은 재생성 없이 보존. 삼국시대 일상1은 차단 후 노출 단계 조정과 계획기 1회 장면 교체, 메카 일상3은 차단 후 보통 단계로 생성하고 이력을 기록.
- data/img.json — 공식 등록기로 27장만 추가, 기존 장수·화풍·주소·날짜 보존. 세 세계 일상 묶음 검사와 새 기록만 대상으로 한 교차 검사 통과; 의상·헤어·배경·소품 차이는 QA에 기록.

## 2026-11-15 · claude · 게임 코스프레 쓴 기록 — pkm 다섯째 그림 저장소도 읽기
- tools/casual-plan.cjs COSPLAY_REPOS 에 pkm-atelier-img-5 (pkm 302be16 과 같게, 없으면 건너뜀). IMAGE_RULES.md 2절 목록 · tests/casual-plan.cjs 단언

## 2026-11-15 · claude · 일상컷 필수 셋째를 게임 코스프레로 — 상황 노출은 필수에서만 내림
- 사용자 「pkm,원소,삼국지 공방에 갈래 하나 추가해서 게임공방에 있는 게임 코스프레 의상은 어떨까?」 → 이름 넣기 · 등장인물 많은 게임은 그리는 쪽이 고르고 쓴 캐릭터는 뺀다(세 공방 합쳐) · 재단 열하나 · 필수에서 상황 노출 대신 · 게임 열아홉
- data/game-cosplay.json — game-atelier 원본의 사본(고치지 않는다). data/casual-tree.json 옷 계열 game_cosplay(재단 열하나 gc_*) · 시대 지금 현실 · 무대·환상 · 장소 표 cosplay(코스프레 행사 · 거실 · 침실 · 화보 스튜디오 · 별빛 무대 · 오락실, 물가는 수영복 재단) · costume_required(얼굴 클로즈업 안 씀) · required.cosplay. data/casual-tree-v2.json 새 장소 오락실(arcade_hall) · 옷 특징 기본값. tools/casual-tree.py 가 costume_required · cosplay 장소를 본다
- tools/casual-plan.cjs — 필수 셋째 = 게임 코스프레(wants cosplay). cosplayUsage(세 공방 그림 저장소 records 의 generation.cosplay, 없으면 scene.cosplay 의 찬 character) · pickCosplay(덜 쓴 게임 → 주인공 하나는 안 입은 재단 · 많은 게임 1회차 pick · 2회차 again · 다 찬 게임 빠짐) · cosplayAgain · withAgain(1회차의 2회차 몫, <세계>-casualN-again-prompt.txt) — 원소 53b1956 과 같은 함수 · 칸 이름. 상황 노출은 일반 컷 한 장에 반쯤(SITU_RATE 0.5). check: 코스프레 한 장 · 게임 · 재단 · 장소 · 색 · 데니어 · 상황 없음 · 얼굴 클로즈업 아님, 옛 묶음(상황 필수 시절 — 상황 컷 · 갈래 자유 상황)은 그대로 통과(그림 저장소 묶음 177 판정이 고치기 전과 같다). 코스프레 컷은 옷 겹침에서 빼고 장소는 다른 코스프레 컷과만 견준다. 시도 400 → 800
- lib/prompt-sam.js · lib/prompt-spec.js — 코스프레 Outfit 줄(text.fixed · pick · again — 게임 · 캐릭터 이름은 이 갈래만 넣는다), CHARACTER · OUTPUT · WARDROBE 코스튬 글(짧은 꼴 · 칸 꼴은 Cosplay: 줄 · 머리 장식 줄), DESIGN · 전설 · 무기 장신구 · 세력 색 줄은 이 컷에 없음, 옷 색 · 데니어 · 상황 없음, 체형 · 식스팩 줄 그대로. cosplayOutfit · cosplayAgainScene · cosplayNeedsFill · cosplayRecord
- tools/api-draw.cjs casual --cosplay N=<채운 Outfit 줄>|again — 게임 이름 · 재단 글 · 쓴 캐릭터 대조, 기록 generation.cosplay(코스프레 컷이면 늘) · cosplay_line · cosplay_prompt. tools/prompt-pack.cjs INDEX 코스프레 표(기록할 generation.cosplay · 2회차 몫 파일) · again-prompt. tools/casual-check.py 셋째 = 코스프레(옛 묶음은 상황)
- lib/studio.js · lib/words.js — 생성기 「게임」 단계(코스프레 계열일 때만, 게임 열아홉 · 등장인물 많은 게임은 「…」 자리, 그때 옷 색 · 데니어 · 상황 단계 없음, 표의 장소 · 물가 수영복 재단만). html ?v= — words 22 · prompt-spec 48 · prompt-sam 41 · studio 13
- IMAGE_RULES.md 2절 게임 코스프레(구성 · 고르는 규칙 · 기록 · 장소 · 지시문 · 이름 규칙 예외 · 옛 묶음) · AGENTS.md · docs/IMAGE_AUTOMATION.md · .claude/skills/api25. 검사 tests/casual-plan.cjs · prompt-v2.cjs · api-draw.cjs · screen.cjs 에 코스프레 단언

## 2026-11-15 · gpt · 주유 선택 세계컷과 일상·직업컷 27장 등록
- sam-atelier-img-2 img/주유_*_kr_drawn_rim_dewy_f*.webp · records/주유/ — 선택 1·2·1 세계컷 3장과 참조 기반 일상 21장, 고금 악사·궁정 하프 연주자·지휘자 직업컷 3장. 실제 지시문·원본 및 참조 해시·검수 차이를 기록하고 생성된 원본 보존.
- data/img.json — 공식 등록기로 27장 추가, 기존 캐릭터와 저장소 주소 보존. 계획기 검사 세계별 통과; 목검 소품·구도·의상·헤어 차이는 해당 기록에 검수 실패로 명시.

## 2026-11-15 · gpt · 방통 선택 세계컷과 일상·사슬 세공사 27장 등록
- sam-atelier-img-2 img/방통_*_kr_drawn_rim_dewy_f*.webp · records/방통/ — 선택 3·2·4 세계컷 3장과 참조 기반 일상 21장·사슬 세공사 직업컷 3장. 실제 지시문·원본 및 참조 해시·검수 차이를 기록하고 재생성 없이 원본 보존
- data/img.json — 등록 도구로 방통 27장만 추가하고 기존 장수·기존 화풍·파일 위치·등록 날짜 보존

## 2026-11-15 · gpt · 정욱 선택 세계컷과 일상·구급 의원 27장 등록
- sam-atelier-img-2 img/정욱_*_kr_drawn_rim_dewy_f*.webp · records/정욱/ — 선택 2·3·1 세계컷 3장과 참조 기반 일상 21장·구급 의원 직업컷 3장. 실제 지시문·참조 해시·검수 차이를 기록하고 생성 원본 보존

## 2026-11-15 · gpt · 원소 선택 세계컷과 일상·연회장 주인 27장 등록
- sam-atelier-img-2 img/원소_*_kr_drawn_rim_dewy_f*.webp · records/원소/ — 선택 1·2·2 세계컷 3장과 참조 기반 일상 21장·연회장 주인 직업컷 3장; 실제 지시문·참조 해시·생성 재시도·검수 결과를 함께 기록. 기존 이미지와 다른 장수 변경 보존

## 2026-11-15 · claude · 일상컷 체형 줄 — GPT 설계 세계 그림이면 그림의 몸만
- 사용자 「세계컷중에 gpt 설계 맡기는 것도, gpt가 본인거 선택받으면 일상컷때 옮길 수 있는지도 확인해줘」 → GPT 설계 주문엔 체형 칸이 없어 몸은 GPT 가 정한다(삼국 89장 · 원소 72장이 GPT 설계로 골랐다) → 주문에 체형 고정은 「1번은 안돼. 다양성이 떨어져서」 → 「응 그렇게 진행해줘」
- lib/prompt-spec.js CASUAL.bodyKeepFree 「{head}: keep her exact build from the attached image, neither slimmer nor fuller.」 · lib/prompt-sam.js figureLine(…, refFree) — opts.refFree 면 체형 글 없는 줄, 기록에 refDesign: gpt_free. 줄 꼴 · 칸 꼴 · 2.5 API 판 모두
- tools/casual-plan.cjs refFree — 그림 저장소의 그 세계 기록(<세계>.<화풍>-ui.json) generation.design 이 gpt_free 면. tools/api-draw.cjs casual — --ref-free yes|no, 없으면 참고 png 옆 _record.json · -gptN 이름 · 등록 webp 의 기록에서. tools/prompt-pack.cjs 안내 — GPT 설계 장을 고른 세계는 일상컷 FIGURE 줄 하나만 바꿔 넘긴다(정해 둔 수정 사유에 더함)
- IMAGE_RULES.md 체형 문단에 GPT 설계 예외. tests/prompt-v2.cjs 일상컷 체형 줄(우리 설계 · GPT 설계, 세 꼴). prompt.html · promptapi.html prompt-spec ?v=47 · prompt-sam ?v=40. 검사 prompt-v2 · prompt-gpt · api-draw 통과

## 2026-11-15 · claude · 동탁 삼국 일상컷 1 교체 — 체형 줄 그림
- 사용자 「아까 동탁 체형 문구 넣은 일상컷 하나만 지금 공방꺼랑 교체해줘」 — sam-atelier-img-2 의 동탁_samguk_kr_drawn_rim_dewy_f_casual1.webp 를 2.6 API 로 그린 체형 줄(FIGURE) 그림으로 덮어쓰고 옛 썸네일을 지웠다(썸네일 · 등록은 워크플로). 기록 generation 을 새 그림으로(앞 generation 은 redo.previous_generation), 교체 장부 sam-atelier-img records/replacement.json 에 옛 · 새 sha256

## 2026-11-15 · claude · 일상컷 체형 줄 — 모든 체형에 설계표 체형 글
- 사용자 「지금 동탁으로 세계컷 만든거 있는데 일상컷때는 너무 슬림해져서, 체형정보 넣은 일상컷 하나만 만들어줘」 → 2.6 API 로 삼국 일상컷 1번 지시문 + FIGURE 줄 한 장(허리 · 팔 · 골반 · 허벅지가 풍만형으로) → 「이런거보면 체형정보는 넘겨야겠네」 · 「다른체형도」 → 「이대로해줘」
- lib/prompt-spec.js CASUAL.bodyKeep 「{head}: {body} — keep this exact build from the attached image, neither slimmer nor fuller.」 · lib/prompt-sam.js figureLine — 긴 꼴(줄 꼴 · 2.5 API 판)은 ANATOMY 다음 FIGURE:, 짧은 꼴은 Figure:, 칸 꼴은 KEEP 칸 identity 다음. 체형 글은 VOCAB_EN.body(설계표 look.silhouette.body). MIDRIFF 줄은 그대로
- IMAGE_RULES.md 일상컷 첨부 그림 규칙에 체형 예외 한 문단. prompt.html · promptapi.html prompt-spec ?v=46 · prompt-sam ?v=39. 검사 tests/prompt-v2.cjs · prompt-gpt.cjs 통과, 원술(풍만형)로 줄 꼴 · 2.5 API · 칸 꼴 세 꼴 지시문에 줄이 실리는 것 확인. 이미 그린 일상컷은 그대로

## 2026-11-14 · gpt · 곽회 선택 세계컷과 일상·재단사 27장 도감 등록
- data/img.json — 선택 4·1·1 세계컷 3장과 참조 기반 일상 21장·재단사 전용 3장을 열린 그림 저장소에 연결; 기존 그림·등록일·다른 장수 데이터 보존
- sam-atelier-img-2 img/곽회_* · records/곽회/ — WebP 27장과 실제 프롬프트·참조 해시·계획·검수 기록; 판타지 일상1은 최초 두 번 출력 차단 후 moderate로 생성, 이미 반환된 결과는 보존; 헤어·구도·의상 편차와 양궁 소품 문장 충돌은 기록

## 2026-11-14 · gpt · 제갈각 선택 세계컷과 일상·골동품 가게 주인 컷 27장 도감 등록
- data/img.json — 선택 1·1·2 세계컷 3장과 참조 기반 일상 21장·골동품 가게 주인 전용 3장을 열린 그림 저장소에 연결하고 기존 그림·날짜·다른 장수 데이터 보존
- sam-atelier-img-2 img/제갈각_* · records/제갈각/ — WebP 27장과 실제 프롬프트·참조 해시·계획·검수 기록; 반환된 이미지는 재생성하지 않았으며 최초 결과가 차단된 3칸만 낮음 설정으로 생성, 판타지 직업컷의 동양식 복식과 일부 좌우 구도 차이는 검수에 기록

## 2026-11-14 · gpt · 종요 선택 세계컷과 일상·서예 교사 컷 27장 도감 등록
- data/img.json — 선택 2·1·2 세계컷 3장과 참조 기반 일상 21장·서예 교사 전용 3장을 열린 그림 저장소에 연결; 기존 그림·날짜·다른 장수 데이터 보존
- sam-atelier-img-2 img/종요_* · records/종요/ — WebP 27장과 계획·실제 프롬프트·참조 해시·검수 기록; 계획과 다른 의상·구도는 기록하고 생성 결과 유지

## 2026-11-14 · gpt · 안량 선택 세계컷과 일상·도미노 연출가 컷 27장 도감 등록
- data/img.json — 선택 1·2·2 세계컷 3장과 참조 기반 일상 21장·도미노 연출가 전용 3장을 열린 그림 저장소에 연결하고 기존 그림·날짜·저장소 주소 보존
- sam-atelier-img-2 img/안량_* · records/안량/ — WebP 27장과 계획·프롬프트·참조 해시·검수 기록; 노출 사유 재생성 없이 생성 결과 유지

## 2026-11-14 · gpt · 서황 선택 세계컷과 일상·사서 컷 27장 도감 등록
- data/img.json — 최종 선택 2·4·2 세계컷 3장과 참조 기반 일상 21장·사서 전용 3장을 열린 그림 저장소에 연결; 기존 그림과 다른 장수 데이터 보존
- sam-atelier-img-2 img/서황_* · records/서황/ — WebP 27장과 생성·참조·검수 기록; 차밭 인체 방향 오류는 동일 지시문으로 한 번 재생성, 완성 시트 제공

## 2026-11-14 · claude · 머리 47가지로 늘려 다시 나누기 — 전체에서 고르게, 세계 · 역할로 기울임만
- 사용자 「머리 스타일을 더 늘려서 재분배도 가능할까?」 → 「기울여 나누기는 하는데, 어디는 안들어가고 어디는 들어가고 이런것보다는 전체 스타일에서 분배해줘. 메카쪽에 올림머리 들어가도 돼. 메카도 … 다른 쪽으로 해줘」 → 「응 그렇게 진행해줘」
- lib/look-spec.js VOCAB_EN.hair 23 → 47: 결의 머리 여섯(topknot_tails · twin_loops · cloud_updo · tilted_bun · ribbon_low_tail · segmented_tail), 과장된 게임풍 열(drill_curls · giant_twin_tails · giant_braid · floor_length · spiky_wild · lion_mane · jellyfish_cut · windswept_long · triple_tails · horn_locks), 원소공방 여덟(글은 core 와 같다). prompt.html · promptapi.html look-spec ?v=9
- tools/sam-design.py — PER_WORLD.hair 47가지, 메카 올림머리 → 포니테일 줄 뺌. 새 명령 rehair: 확정(hand) 16명과 기본 화풍(kr_drawn_rim_dewy) 세계 그림이 있는 장수(모두 39명)는 그대로, 나머지 240명 720자리를 47가지 모두에서 고른다 — 세계(삼국 결의 머리 · 판타지 땋은 머리와 웨이브 · 메카는 매끈하고 길게 흐르는 선과 기하학적 실루엣) · 역할에 맞는 머리만 가중치 1.8배, 전체 · 세계 안 고르게 나누기, 한 머리 30자리 상한, 한 장수의 세 세계는 다른 머리
- 결과: 바뀐 자리 704 · 새 머리 61.0% · 세계마다 기울인 머리 몫 삼국 30% · 판타지 27% · 메카 44%(고르게면 15 · 15 · 23%), 세계마다 45~47가지가 다 쓰인다. data/sam-design.json 다시 고름 · 방통 summary 「생머리」 → 「머리」. 검사 sam-design check · tests/look-spec.cjs · tests/prompt-v2.cjs 통과

## 2026-11-14 · claude · 칸 꼴 세계 그림 — 얼굴 · 머리 세계마다로 풀기
- 사용자 「삼국지공방에 장수가 세계별로 헤어스타일을 똑같이 했던가? 예전에 다르게 하지 않았나?」 → 「응 풀어줘」
- lib/prompt-spec.js SECTIONS.faceWorld 'samguk' → '' — 2026-11-10 화풍 비교용으로 세 세계 같게 묶었던 것을 풀어, 칸 꼴(기본 화풍 kr_drawn_rim_dewy 등) 세계 그림이 설계표의 세계별 헤어 · 앞머리 · 얼굴형 · 눈을 쓴다(예: 유비 삼국 긴 생머리 · 판타지 땋은 머리 · 메카 긴 웨이브). 기준 판(kv)과 api25 는 그대로. 이미 그린 그림은 그대로
- tests/prompt-v2.cjs 문앙 세 세계가 서로 다른지로 · docs/STYLE_LAB.md · IMAGE_RULES.md 풀었다고 적음. prompt.html · promptapi.html prompt-spec ?v=45. 검사 prompt-v2 통과

## 2026-11-14 · gpt · 화타 선택 세계컷과 일상·침술사 컷 27장 도감 등록
- data/img.json — 선택 2·3·3 세계컷 3장과 참조 기반 일상 21장·침술사 전용 3장을 열린 그림 저장소에 연결하고 기존 장수·그림·날짜·저장소 주소를 보존

## 2026-11-13 · gpt · 정봉 선택 세계컷과 일상·직업 컷 27장 도감 등록
- data/img.json — 사용자 선택 4·4·4 세계컷 3장, 참조 기반 일상컷 21장과 캐릭터만의 스케이터 컷 3장을 열린 그림 저장소에 등록하고 기존 장수·그림·날짜·저장소 주소를 보존

## 2026-11-13 · claude · 계획기 — 세계끼리 같은 구도인 캐릭터만의 컷은 짓지 않는다
- tools/casual-plan.cjs — 90번을 짓기 전에 같은 카드의 다른 세계와 자세 추천이 같으면 「90 ✗ … 세계와 같은 구도」 를 찍고 건너뛴다(사용자 「세 세계가 같은 구도인 직업컷은 세계마다 다른 자세로」 — 표가 다시 쏠려도 그리기 전에 걸리게). 이미 그려진 컷은 그대로 건너뜀

## 2026-11-13 · claude · 캐릭터만의 컷 — 옆모습 조금 되돌리기
- data/casual-own.json — 사용자 「옆모습 비율 조금만 올려줘. 너무 줄였어」: 정면이 많던 60줄(두 손으로 쓰기 · 소품 얼굴 가까이 · 감싸 들기 · 주머니에 손 · 짝다리 · 두 손 모으기)을 옆모습 일하는 자세(탁자에 기대 일하기 · 카운터에 기대기 · 돌아보기 · 다리 꼬고 앉기 · 옆으로 앉아 쓰기 · 선반에 손 뻗기)로 옮기고 하는 일 문장을 다시 썼다(그림이 있는 줄은 빼고). 옆모습 11% → 18%(처음 30%). 837 장면 모두 계획기 통과

## 2026-11-13 · claude · 캐릭터만의 컷 — 몰린 서 있는 자세를 일하는 자세로 고르게
- data/casual-own.json — 사용자 「응 골고루 펴줘」: 옆모습을 줄이며 짝다리 · 손 흔들기 · 엄지 척 · 두 손 모으기 · 주머니에 손으로 몰린 119줄을 정면 「일하는」 자세(작업대 일 · 걸터앉아 손보기 · 발목 교차해 앉기 · 쪼그려 앉기 · 한쪽 무릎 · 두 손으로 쓰기 · 나르기)로 옮기고 하는 일 문장을 다시 썼다(직업 · 장소 · 옷 그대로, 그림이 이미 있는 줄은 빼고). 짝다리 92 → 47, 가장 많은 자세가 두 손으로 쓰기 87(10%), 전신 152 → 236. 옆모습은 11% 그대로. 문장은 보조 에이전트 둘, 837 장면 모두 계획기 통과

## 2026-11-13 · claude · 캐릭터만의 컷 — 이미 그린 열다섯도 세계마다 다른 자세 · 30장 다시 그림
- data/casual-own.json — 사용자 「유비 제갈량은 이미 이미지 작업해서 올라갔을거야. 이것만 … api 2.6모델로 이미지 새로 생성해서 교체해줘」 · 「13명도 다시 생성」: 앞 칸에서 비켜 두었던 열다섯(가후 · 감녕 · 대교 · 소교 · 손견 · 악진 · 왕평 · 유비 · 유표 · 장량 · 장료 · 장완 · 제갈량 · 종회 · 축융)의 판타지 · 메카 줄도 다른 자세로(유비 · 제갈량은 세계마다 다른 직업 그대로, 자세만). 837 장면 옆모습 11%, 세 세계가 같은 줄 0
- 그림 저장소 — 그 열다섯의 판타지 · 메카 캐릭터만의 컷 30장을 계획기 지시문 그대로 gpt-image-2.6-flare(편집, 참고 그림 = 세계 그림 768×1152, quality medium)로 다시 그려 같은 이름으로 교체(sam-atelier-img-2 e4e0709, 교체 장부 sam-atelier-img ec6002c). 모두 높음 단계 첫 시도. 유비 판타지 첫 장은 가슴이 드러나 버리고 같은 지시문으로 한 번 더(사용자 「우연일거야」). 삼국시대 15장은 그대로

## 2026-11-13 · claude · 캐릭터만의 컷 — 세계마다 다른 자세, 옆모습 줄이기
- data/casual-own.json — 사용자 「삼국지쪽은 옆모습 비율을 줄여주고, 세 세계가 같은 구도인 직업컷은 세계마다 다른 자세로 바꿔줘」: 직업 하나를 세 세계에 같이 쓰던 장수 250명의 판타지 · 메카 줄에 다른 자세 추천 · 받침 · 하는 일 문장(필요하면 도구)을 넣었다(삼국시대 줄은 그대로, 직업 · 장소 · 옷도 그대로). 새 자세는 정면 계열에서만 골라 옆모습이 837 장면의 30% → 12%. 이미 90번 그림이 올라간 열다섯(가후 · 감녕 · 대교 · 소교 · 손견 · 악진 · 왕평 · 유비 · 유표 · 장량 · 장료 · 장완 · 제갈량 · 종회 · 축융)은 그림과 어긋나지 않게 건드리지 않았다. 글은 보조 에이전트 넷이 썼고 837 장면 모두 계획기 ownCut 통과

## 2026-11-13 · claude · 설계 규칙 — 새 장수는 캐릭터만의 컷 직업도 같이
- AGENTS.md — 사용자 「삼국지도 인물 더 추가하라면 할 수 있어서 삼국지도 넣고」: 3-1 절을 더했다(손 설계는 세계마다 다른 직업, 나머지는 일화에서 직업 하나, 표와 목록에 적고 계획기로 확인)

## 2026-11-13 · claude · 캐릭터만의 컷 — 장수 279명 내용 채움
- data/casual-own.json — 사용자 「삼국지는 어떻게 할까」 → 「그림은 계속 만들고 있어서 다 한번에 채우는게 좋을것 같아」: 손으로 설계한 16명은 일화 하나에서 세계마다 다른 직업(mode per_world — 유비 · 제갈량은 예시 그대로, 예시 표시만 뗌), 나머지 263명은 설계표의 한 줄 일화(lore)에서 직업 하나를 세 세계에 같이(mode same_job — 장소 앞에 「a Han-era / a high-fantasy / a far-future」, 의상 뒤에 세계 옷 말투를 붙인다). 일화가 약한 장수는 역할 기본 방향에서. 263명분 글은 보조 에이전트 넷이 썼고 겹친 등대지기 셋 · 걸터앉기 받침 · 손님이 나오는 문장은 고쳤다. 837 장면 모두 계획기 ownCut 통과
- docs/casual-own-list.md — 새 파일. 세력별 장수 · 연상 · 직업 훑어보기 목록

## 2026-11-13 · claude · 캐릭터만의 컷 — 세계마다 한 장 더(번호 90), 노출 단계별 의상 · 틀과 예시
- data/casual-own.json — 새 표(위와 같은 꼴). 예시 둘(유비 · 제갈량 — example)
- tools/casual-plan.cjs — 일상 묶음 뒤에 그 세계의 캐릭터만의 컷 한 장(번호 90). --own-level
- lib/prompt-sam.js — 그 컷의 장소 글 · 직업 도구(무기 모양 줄은 안 붙인다)
- lib/casual-tree-v2.js — 캐릭터만의 컷은 직업 도구를 「그 물건」 자리로 든다
- lib/prompt-spec.js — 상황 둘
- IMAGE_RULES.md — 장수 룰(일상 7 + 캐릭터만의 컷 1) · 번호 90 · 단계 내리기

## 2026-11-13 · claude · 일상컷 — 안 어울리는 의상 · 자세 막기, 하는 일 갈래(이동 · 야영 · 식사 · 훈련)의 세계별 판
- data/casual-tree-v2.json — 장소마다 종류 하나(사적 실내 · 공공 실내 · 작업 현장 · 물가 · 자연 · 거리 · 무대 · 탈것)와 누울 면(soft). 의상 조건 outfit_rules(수영복 · 란제리풍 · 목욕 차림 · 홈웨어 · 저녁 드레스 · 웨딩 …이 못 서는 종류), 눕기 · 엎드리기 · 바닥에 앉기는 누울 면이 있는 곳만. 사용자 「갱도에서 수영복을 입고 누워있는 다거나 그런거」. 새 장소 여덟(운전석 · 세차장 · 지하철 승강장 · 객차 · 포장마차 · 마구 창고(삼국시대 · 판타지) · 조종석 · 격납고(메카)), 손 넷(운전대 · 손잡이 · 핸들 · 불 쬐기) · 자세 하나(안장에 앉기) · 소품 넷(밥그릇 · 세차 스펀지 · 목검 · 안장 닦는 천), 추천 넷(운전대 잡고 앉기 · 손잡이 잡고 서기 · 안장에 앉아 먼 곳 보기 · 불가에 앉아 손 쬐기), 모든 추천에 하는 일 갈래 act · 표 acts. 목록과 막은 규칙은 원소 저장소 docs/casual-review-2026-11-13.md 10절
- lib/casual-tree-v2.js — 의상 계열이 설 수 있는 장소 종류(why ofam) · 그 세계에만 있는 자리(worlds_only) · 그 땅의 현장(place_lands)
- lib/prompt-sam.js — 트리에 카드의 세계를 알려 준다(casualCard)
- tools/casual-plan.cjs — 카드의 세계로 장소를 고른다 · 하는 일 갈래는 묶음에 두 장까지
- tests/casual-tree-v2.cjs · tests/casual-plan.cjs — 「어색한 조합은 표시만」 은 아직 막히지 않은 조합으로, 추천×장소는 그 장소에 설 수 있는 계열로, 세계끼리 같은 옷은 자유 설계 칸을 빼고
- prompt.html · promptapi.html — casual-tree-v2.js ?v=4 · prompt-sam.js ?v=37

## 2026-11-13 · claude · 세계컷 과감 노출 글 — 무릎에서 꺾이는 다리 · 어깨 밑으로 내려간 어깨 장갑
- lib/prompt-spec.js WORLDS — 삼국시대 · 판타지 exposureBold 의 「a high slit … showing the thigh」 를 재단만 적는 글로(「cut with a high side slit at full length — it shows the side line of one leg as she stands, no leg pushed out or knee bent for it」). 「허벅지를 보여라」 가 바닥까지 오는 실루엣 · 전신 구도와 겹쳐 한쪽 다리를 트임 밖으로 내밀며 무릎을 꺾었다. 판타지 · 메카의 「bare shoulders and (upper) arms between pauldron and bracer/gauntlet」 는 「bare upper arms below the pauldrons, which stay seated on top of her shoulders」 로 — 어깨 장갑과 손 장갑 사이의 맨 어깨를 요구해 장갑이 위팔로 내려갔다. 메카 exposureOpen 열쇠 shoulders 는 그대로(해시로 두 곳 고르기). 사용자 「다리가 자연스럽지 않고, 무릎에서 꺾이는 그림들이 많이 만들어져 … 어깨 장갑이 어깨에 안있고 어깨 바로 밑에다가」 → 「응, 고쳐줘」
- prompt.html · promptapi.html — prompt-spec.js ?v=43

## 2026-11-13 · claude · 일상컷 장소 · 의상 · 상황 노출 늘리기, 자유 설계 칸의 팔 · 굳은 장면 줄
- data/casual-tree-v2.json — 새 장소 열여섯(지금 현실 여섯 · 역사의 자리 다섯 · 세계 안 다섯 — 세계 안은 세계마다 글). 새 소품이 나오는 곳에 더함. 어색한 조합 세 줄(휴양지 차림 · 작업복 · 새 작업 자리의 수영복 · 목욕 차림 · 란제리풍). 목록은 원소 저장소 docs/casual-review-2026-11-13.md 9절
- data/casual-tree.json — 의상 계열 둘(휴양지 차림 · 작업복·현장 차림, 여덟 벌씩). 사용자 「구도나 저런 날씨 지시말고, 장소나 의상 추가 등을 더 해 줄수는 없어?」
- lib/prompt-spec.js — 상황 노출 넷 → 아홉(밑단을 묶어 올림 · 겉옷을 허리에 묶음 · 더위에 밴 땀 · 역광에 비친 실루엣 · 움직임에 벌어진 트임 — 사용자 「그게 종류가 적은걸로 알아」), 바람은 실내가 아닌 곳만. 자유 설계 머리글에 팔 · 물속 발 줄과 「작업대 · 수리 · 장비실 말고」 줄(사용자 「응 5번도 해줘」)
- lib/casual-tree-v2.js — 상황의 조건(situOk: 장소 특징 · 묶음 · 자세 · 프레이밍)
- tools/casual-plan.cjs — 상황은 표의 조건을 본다(situOk) · 젖은 옷은 다른 후보가 있으면 열에 넷만 · 역광 실루엣이면 빛을 역광으로 · 어색한 조합인 의상 계열은 무게 0.15
- tests/casual-plan.cjs — 상황 「넷」 을 「넷 넘게」 로
- docs/IMAGE_AUTOMATION.md — 검수 기록에 몸 이상 칸 qa.anatomy(ok 또는 arm · hand · foot · leg). 이미 쓴 기록은 그대로
- prompt.html · promptapi.html — casual-tree-v2.js ?v=3 · prompt-spec.js ?v=42

## 2026-11-13 · claude · 일상컷 검토 6절 1 ~ 17 — 실내 비 · 까닭 없는 까치발 · 팔이 헷갈리는 글 · 빛 · 「하는 일」 추천
- data/casual-tree-v2.json — 일상컷 검토(원소 저장소 docs/casual-review-2026-11-13.md) 6절 1 ~ 17. 장소 특징 여덟(실내 · 창 · 하늘 · 밤 고정 · 시간이 글에 정해진 곳 · 높은 선반 · 스툴 · 계단 · 문간)을 받침 낱말에 더해 장소마다 붙였다. 시선 「창밖」 은 창, 「위」 는 하늘이 있는 곳만. 까치발은 높은 선반이 있는 곳만(추천 「까치발로 손 흔들기」 는 까치발을 뗐다 — 열쇠 tiptoe_wave 그대로). 작업대 숙이기에 짝다리 · 까치발 · 벽에 한 발 뺌. 옆으로 눕기는 왼쪽으로 눕고 깔린 왼팔은 머리 받치기만(새 손 head_rest · floor_front, 추천 lie_side_full 손 바꿈). 난간 기대 서기 글에서 「leaning lightly on it」 뺌. 앉아 앞으로 기울이기 · 헤엄은 받는 손만. 엎드리기에서 팔을 드는 한 손 동작 뺌. 벽에 기대 서기에서 벽 짚기 뺌. 우산 펴 들기는 하늘이 보이는 곳만. 새 자세 넷(한쪽 무릎 꿇기 · 옆으로 걸터앉기 · 한 발 올려 서기 · 위로 손 뻗기), 새 손 넷, 새 소품 다섯(손 공구 · 닦는 천 · 손 빗자루 · 갓 빤 천 · 수납 상자)과 동작 열, 그 물건을 옆에 내려 드는 동작(sig_low), 새 장소 여섯(수리 가게 작업대 · 정비 창고 · 수영 클럽 장비실 · 옥상 빨래 건조대 · 개관 전 전시실 체험대 · 계단참), 새 추천 여덟(GPT 자유 설계에 되풀이된 「하는 일」 — 손보기 · 한쪽 무릎 꿇고 쓰기 · 선반에 손 뻗기 · 널기 · 신발끈 매기 · 한 발 올리고 먼 곳 · 빛에 대 보기 · 벽에 기대 앉아 쓰기). 카메라용 몸짓 추천 여덟에 pose 표시. 카메라 높이 둘(낮은 눈높이 · 바로 위), 새 표 light · spot · depth · view · ambience. 새 선 자세 둘 · 새 장소 여섯엔 설 자리(upright). 기름종이 우산 펴 들기도 하늘이 보이는 곳만
- lib/casual-tree-v2.js — 시선이 장소 특징을 본다 · 뒤쪽 몸 방향의 소품은 옆에 내려 드는 동작만(등 뒤에서 안 보이는 「가슴 높이」 가 팔을 하나 더 불렀다) · 자세가 받는 손(posture.hands) · 한쪽만 되는 손(hand.sides) · 받침의 손별 목록(hands_left) · 카메라의 자세 계열 · 뒷모습의 「화면 쪽」 말은 등이 다 돌아선 몸에만 · 옆모습의 가까운 팔(sideLook) · 덧붙는 표(aux) · 조립기 글 묶음(extras) · 계획기의 빛 고르기(ambience). 원소 공방과 같은 파일
- tools/casual-tree-v2.py — 모듈과 같은 규칙(뒤쪽 몸의 소품 자리 · 시선의 장소 특징 · 자세가 받는 손 · 손 쪽 · 받침의 손별 목록 · 카메라 계열)과 새 표의 참조 검사
- lib/prompt-spec.js — 상황 「젖은 옷」 에 실내 글(enIn — 비 없이 물 튐). 젖은 옷 125장 중 44장이 실내(갱도 · 제어실 · 박물관 · 찜질방)에서 「갑작스러운 소나기」 였다
- lib/prompt-sam.js — 장면 줄에 빛의 방향(Light direction) · COMPOSITION 에 화면 안 자리 · 배경 깊이 · 전경 · 옆모습이면 몸이 보는 쪽과 손 줄의 가까운 팔 · 먼 팔. 장면 칸 목록에 light · spot · depth · view
- lib/prompt-gpt.js — GPT 구조형이 Light direction 줄을 Setting 칸으로 옮긴다
- tools/casual-plan.cjs — 묶음마다 시간대 · 날씨 · 머리 매무새 · 빛의 방향 · 화면 자리 · 깊이 · 전경 · 카메라 높이를 고른다(ambient, 자유 설계 칸은 빼고). 바람 상황은 실내가 아닌 곳만. 카메라용 몸짓 추천 무게 0.4
- tests/casual-tree-v2.cjs · tests/casual-tree-v2.py — 옛 동작을 고정하던 두 줄: 시선 「위」 는 하늘이 보이는 공원에서, 그 물건 동작은 셋 → 넷
- tests/casual-plan.cjs — 상황 줄은 실내면 enIn 글
- IMAGE_RULES.md — 계획기가 빛 칸을 채우는 것 · 새 「하는 일」 추천을 적음
- prompt.html · promptapi.html — casual-tree-v2.js ?v=2 · prompt-spec.js ?v=41 · prompt-sam.js ?v=36

## 2026-11-13 · claude · core v6 · 새 체형 둘을 자동 돌림에도
- lib/prompt-spec.js · lib/look-spec.js — core:v6 블록(화풍공방 core/sync.cjs). 체형 두 열쇠가 공통 낱말이 됐다
- tools/sam-design.py BODY_W — lean_toned · petite_voluptuous 무게 0 → 2(드문 쪽, petite_curvy · strong_curvy 1 과 나머지 3~5 사이). 사용자 「다른 공방 케릭터설계 자동배분에는 써줘 케릭터 추가될 때 분배가 되지 않아?」. 돌림은 look 이 없는 새 장수만(seed) — seed 를 돌려 설계표 값 차이 0(장수 279 · auto 0) 확인, 기존 장수 체형 그대로
- prompt.html · promptapi.html — prompt-spec.js · look-spec.js ?v= 올림

## 2026-11-13 · claude · 장송 · 유선 체형 — 아담한 풍만형
- 사용자 「응 두케릭 넣어주고」 — 장송(정사 短小 · 설명글 short stature, petite_curvy) · 유선(느긋한 매력 · 단것과 음악, willowy_curvy) → petite_voluptuous. 둘 다 아직 그림 없음.

## 2026-11-13 · claude · 소교 체형 — 아담한 풍만형
- 사용자 「소교를 주고」 — busty_slender → petite_voluptuous(언니 대교는 모래시계형 그대로). 아직 그림 없음.

## 2026-11-13 · claude · 새 체형 아담한 풍만형(petite_voluptuous) — 왕원희
- 사용자 「키는 좀 작게하고 볼륨감은 키워줘」 → 「새 체형 텍스트 넣어서 무협컷 만들어줘볼래?」(아담한 굴곡형과 2.6 두 장 견줌) → 「응 새 체형으로 넣어서 왕원희에게 주고」.
- lib/look-spec.js VOCAB_EN.body.petite_voluptuous — petite and short in stature yet voluptuous — a very full, heavy bust, a narrow waist and generously rounded hips on a small, compact frame, with realistic thighs and legs(삼국지 몫, core 블록 밖). tools/sam-design.py BODY 무게 0. 왕원희 body · summary 「아담한 풍만형」.

## 2026-11-13 · claude · 왕원희 체형 — 아담한 굴곡형
- 사용자 「왕원희 설계를 지금보단 키는 좀 작게하고 볼륨감은 키워줘」 — busty_slender(가늘고 풍만한 형) → petite_curvy(아담한 굴곡형), body_note · summary. 아직 그림 없음.

## 2026-11-13 · claude · 초선 · 손책 · 전예 덧색 뺌
- 사용자 「추천한3명은 덧색 빼줘」 — 초선(연핑크 설계) · 손책(붉은색) · 전예(촉 · 공손찬에 잠깐) palette_accent 지움. 덧색 69명.

## 2026-11-13 · claude · 의상색 군웅록 기준 — 주색 + 거쳐 온 세력 덧색
- 사용자 「장수 설계 의상색 팔렛트를 군웅록 기준으로 하는건 어때?」 → 「군웅록 기준이면 사마의나 사마사 등은 조위, 진 아닌가」 → 「응 1번으로 진행해주는데 좀 안어울리는 장수가 있는지 한 번 봐줘」.
- data/sam-design.json — 장수 72명 palette_accent(거쳐 온 세력 둘까지 · 주색에 없는 두 색), 그 밖의 제후 · 장수(張繡) · 사마염 15명은 군웅록 대표 세력 색이 주색, career_palettes(새 세력 색 진 · 장수 · 도겸 · 장양 · 교주). 관우 조위 덧색 뺌.
- lib/prompt-sam.js vars palette 뒤 「with small accents of …」(?v=35). tests/prompt-v2.cjs 그 밖의 제후 색 · 덧색 단언. 이미 그린 그림은 그대로.

## 2026-11-12 · gpt · 감녕 기본 화풍 세계컷 및 일상컷 24장 등록
- data/img.json — 사용자 선택 삼국시대 2 · 판타지 1 · 메카 1의 세계컷 3장과 세계별 일상컷 7장씩을 kr_drawn_rim_dewy로 등록. 새 그림과 생성·검수 기록은 sam-atelier-img-2에 추가하고 기존 그림은 보존. 생성기 기록 기반 필수 갈래 및 세계별 7장 검사 통과.

## 2026-11-12 · claude · 새 판 draft2 를 머리 메뉴 · 첫 화면 메뉴에
- 사용자 「삼국지 드래프트 새로 만든거 그거는 네비에 안붙어있던데」 — lib/workspace-ui.js PAGES 에 draft2(드래프트 다음), 낱말 nav.draft2 · title.draft2 「드래프트 · 전장」, index.html 메뉴 여섯. words.js ?v=21 · workspace-ui.js ?v=7. tests/screen.cjs 메뉴 여섯 — 통과.

## 2026-11-12 · claude · 둘째 그림 저장소 sam-atelier-img-2 열기 — 새 그림은 여기
- 사용자 「원소쪽은 다른 작업중이라 삼국지 먼저 열자.」 · 「저장소 만들고 토큰 넣었어」 — 첫 저장소 sam-atelier-img 가 GitHub 크기 약 1.0 GB 로 찼다(Pages 권장 1 GB). 0 번 sam-atelier-img 닫힘(교체만 · 잠금 · free 주문 · 배경은 그대로), 1 번 sam-atelier-img-2 열림(새 그림 · 새 기록). 그림은 옮기지도 지우지도 않았다
- lib/img.js — BASES 에 둘째 저장소 주소. 화면은 where 로 파일마다 제 저장소(한 장수가 두 저장소에 나뉘어도). ?v=2 로 올림(api · battle · dex · draft2 · hall · prompt · promptapi · styles)
- tools/register-images.py — SHARDS 둘 · EXTRA_DIRS img-2. 닫힌 저장소에 새 이름이 오면 등록 전체를 멈추는 규칙(open_at)은 그대로. tests/register-images.py 에 두 저장소 칸(where 1 · 교체 · 닫힌 저장소 새 이름 · 같은 이름 둘 · 못 받은 저장소)
- .github/workflows/register-images.yml — sam-atelier-img-2 를 img-repo-2 로 받아(continue-on-error) img-2 로 잇는다. .gitignore — /img-2 · /img-repo · /img-repo-2
- tools/img-repos.cjs(새) — Node 도구가 같이 쓰는 저장소 차례(REPOS · STATE 첫 저장소 · OPEN 열린 저장소 · recordDirs). tests/img-shards.cjs 가 BASES=SHARDS=워크플로=.gitignore=img-repos=casual-check REPOS 와 where 로 둘째 주소를 본다
- tools/api-draw.cjs stage — --img 를 안 주면 열린 저장소, 닫힌 저장소엔 새 그림을 두지 않는다, 같은 이름은 옆 그림 저장소 모두에서 본다(tests/api-draw.cjs)
- tools/casual-plan.cjs — 기록(--records)과 쓴 횟수 · 최근 장면(--usage)을 받아 둔 그림 저장소 모두에서 읽는다(--usage 쉼표로 여럿). tests/casual-plan.cjs 에 두 저장소 칸
- tools/casual-check.py — REPOS 둘을 다 읽는다(SAM_IMG 는 : 로 여럿). 결과는 고치기 전과 같다
- tools/image-claim.cjs · tools/free-brief.cjs · lib/api-run.js FREE — 잠금 · 설계 주문은 첫 저장소에 그대로(img-repos STATE). lib/api-run.js — 등록된 참고 그림을 받기 전에 등록부를 읽어 where 주소로(?v=8). styles.html — 예전 등록 그림도 where 주소로
- IMAGE_RULES.md 3절 「그림 저장소는 여럿이다」 표 · 4절 · AGENTS.md 5절 · docs/IMAGE_AUTOMATION.md 1 · 2 · 3 · 4 · 6 · 9절 · .claude/skills/api25/SKILL.md(stage --img ../sam-atelier-img-2) · README.md — 새 그림은 sam-atelier-img-2
- sam-atelier-img-2 — 뼈대(README · .nojekyll · 썸네일 워크플로 — 900 MB 경고 · img/ · records/) 첫 커밋

## 2026-11-12 · claude · 일상컷 체형 글 · 복근 줄 범위 기록(허저 시험)
- 사용자 「2번이 더 자연스럽네. 근데 이제 마른 체형에선 그게 잘 안나오니까 넣는게 맞고」 — 허저(건장한 굴곡형) 2.6 일상 세 장(체형 글 / 없음 / 복근 줄)에서 없음이 가장 자연스러웠다. 체형 글은 일상컷에 싣지 않고, 식스팩 줄은 슬림 근육형에만 — IMAGE_RULES 1절 한 줄.

## 2026-11-12 · gpt · 왕평 세계컷 1·2·3 및 일상 21장 등록
- data/img.json — 기본 화풍 kr_drawn_rim_dewy에 선택한 세계컷 3장과 세계별 일상컷 7장씩 총 24장을 등록 도구로 추가. 기존 장수·그림·등록일 보존.
- sam-atelier-img의 img/왕평_* 및 records/왕평 — 1024×1536 WebP 24장과 원본·참고·지시문 해시, 자유 설계, 필터 차단·노출 단계·재계획 사유, 시각 편차 검수 보존(46caf529). 메카 7번 재계획 시 기존 기록 누락과 기존 컷의 갈래 검사 누락을 발견해 전체 묶음 검사로 바로잡았고 앞 성공 이미지도 보존. 세 세계 계획·필수 갈래·장소·구도 중복 검사 통과. 노출검열을 이유로 완성본을 재생성하지 않음. Git CLI 쓰기 인증 부재로 연결된 GitHub의 force=false 전진 갱신으로 main 반영.

## 2026-11-12 · claude · 슬림 근육형 일상컷에 식스팩 줄
- 사용자 「일상컷에 은은한 왕자 복근 지시써서 만들어줘」 → 「11자 말고 식스팩쪽으로」 → 「응 식스팩 줄로 정식으로 넣어줘」 — 축융 메카 일상(2.6) 줄 없음 · 11자 · 식스팩 세 장을 견줘 고름.
- lib/prompt-spec.js T.CASUAL.bodyExtra.lean_toned + lib/prompt-sam.js midriffLine — 긴 꼴 ANATOMY 뒤 MIDRIFF:, 짧은 꼴 · 칸 꼴 Midriff:. 시험 글에 「드러난 배에만 · 배를 덮는 옷이면 덮은 채로」 조건을 앞뒤로 더함(줄이 옷을 바꾸지 않게).
- 확인: 축융 메카 일상 일곱 칸이 kr_drawn_rim_dewy · api25 · kv_kmmo_lock · mmorpg_cg 모두 실림, 관우(다른 체형)는 없음. tests/prompt-v2 · prompt-gpt 통과. prompt-spec ?v=39 · prompt-sam ?v=34.

## 2026-11-12 · claude · 새 체형 슬림 근육형(lean_toned) — 축융 · 감녕 · 여령기 · 하후연 · 능통 · 왕이
- 사용자 「체형중에 살짝 여성의 11자 복근이나, 날씬한 근육이 있는 체형은 없을까?」 → 「응 넣어줘. 장수는 몇명 골라줘. 축융은 들어갔으면 해.」
- lib/look-spec.js VOCAB_EN.body.lean_toned — lean and toned — a slim, firm waist with softly defined vertical abs and lightly sculpted arms and shoulders, a full bust(삼국지 몫 낱말, core 블록 밖). tools/sam-design.py BODY 에 무게 0(자동 돌림 값 그대로, 손으로만).
- data/sam-design.json — 축융(hourglass) · 감녕 · 여령기(curvy_athletic) · 하후연(pear_curvy) · 능통(busty_slender) · 왕이(willowy_curvy) → lean_toned, body_note · summary 끝 「슬림 근육형」. 이미 그린 그림은 그대로 — 다음 그림부터.

## 2026-11-12 · gpt · 악진 세계컷 2·3·1과 일상컷 21장 등록
- data/img.json — 기본 화풍 kr_drawn_rim_dewy에 선택한 세계컷 3장과 세계별 일상컷 7장씩 총 24장을 등록 도구로 추가. 이미지·참조·실제 지시문·계획·검수 기록은 sam-atelier-img cfd9d549에 보존. 기존 장수와 옛 화풍 데이터 보존.

## 2026-11-12 · gpt · 장량 세계컷 2·2·2와 일상컷 21장 등록
- data/img.json — 기본 화풍 kr_drawn_rim_dewy에 선택한 세계컷 셋과 세계별 일상컷 일곱 장씩, 총 24장 추가. 이미지·계획·검수·생성 기록은 sam-atelier-img의 장량 전용 커밋 55979ad에 보존. 기존 그림 보존.

## 2026-11-12 · gpt · 여몽 기본 화풍 세계컷 선택 2·2·1 및 일상 21장 등록
- data/img.json — kr_drawn_rim_dewy 세계 3장과 일상 21장을 등록 도구로 추가, 기존 화풍과 다른 장수 항목 보존

## 2026-11-12 · claude · 검사 정리 — 얼린 게임 검사 · core 대조 지우고 느린 검사 반복 줄임
- tests/regression.cjs · tests/assets.cjs · tests/dot-screen.cjs(+ tests/fixtures/make-sprites.py) — 지움. 사용자 「필요없고 쓸데없이 시간만 잡아먹는 검사들 좀 없애줘」. 게임 draft.html 은 손대지 않기로 했고(11-02 이후 안 바뀜), 도트 무장은 draft.html 만 열고 data/sprites.json 인물이 0 — 87초
- tests/core-sync.cjs — 지움. 화풍공방 tests/core.cjs 가 같은 대조를 한다
- tests/casual-plan.cjs — 장수 12 → 6 · 씨앗 둘(셋) → 하나, 단언은 그대로. 170초 → 90초
- tests/casual-tree-v2.cjs — 랜덤 2000 → 300 · 바꾸기 1500 → 200(다른 공방과 같은 수). 98초 → 33초
- tests/prompt-gpt.cjs — 장수 14 → 3(구조형 옮기기는 옛 판 kr_mmorpg v4 · mmorpg_cg 만 쓰는 길). 46초 → 10초
- AGENTS.md 검사 블록 · README.md 검증 · tests/screen.cjs 머리 주석 — 지운 검사 줄 걷기

## 2026-11-12 · claude · draft2 — 지명 화면 가볍게(바뀐 조각만 다시 그리기)
- 사용자 「드래프트 선택에서 선택시랑 카드가 펼쳐질때 느낌이 무거워」 — lib/draft2/scenes.js Draft 장면이 고를 때마다 화면 전체(글 140여 개)를 지우고 다시 만들던 것을, 조각(배경 · 머리 · 카드 여섯 · 진영 칸 · 아래 줄)마다 서명을 보고 바뀐 조각만 다시 만들게.
- 고르기 한 번 18ms → 5ms(PC 측정, 휴대폰은 배수만큼 더 차이). 적장 지명은 그 카드 · 그 진영 칸 · 머리만, 새 진은 카드 여섯만. scenes.js ?v=7.

## 2026-11-12 · claude · 새 판(draft2) 2단계 — 전장 배치 · 겨루기 · 3인 리그
- lib/draft2/rules.js — 사용자 「둘씩 돌아가며로 하고 2단계 진행해줘」. 거점 값(꼴의 겨루는 값 × 주 갈래 1.15 · 부 1.07, 본진은 군주 그릇), 한 합 ±6% · 접전 3%, 승패(거점 수 → 본진 → 값 차이 합), AI 배치(헝가리안 · 상대 배치 안 봄 · 하수 ±22% · 중수 ±8%), 3인 리그(아군 · 적장1 · 아군 · 적장2 · 적장끼리, 순위 승수 → 거점 합 → 편성 점수), 전장 고르기(무작위는 연도 쪽, 지명 난수와 따로). 편성 점수는 승패와 상관없다
- data/draft2-battlefields.json — 새 판 전용 거점 꼴 아홉 · 전장 일곱 × 거점 여덟의 꼴(애매한 것은 why, 본진이 없는 장판파 · 이릉 · 적벽은 가장 가까운 거점을 본진으로). battles.json 은 그대로
- lib/draft2/scenes.js · art.js · draft2.html(?v=) — 장면 Deploy(지도 · 거점 표지 · 장수 줄 · 누르기 배치 · 확대 · 추천 · 비우기 · 출진) · Clash(거점 하나씩 공개 · 건너뛰기) · Result(2인 거점 표 · 3인 리그 표와 순위), 설정 「전장」, 배치 · 리그 중 이어하기, 전장 지도 받기
- tests/draft2-data.cjs · draft2-rules.cjs · draft2-screen.cjs — 전장 자료, 배치 합법 · 값 · 맞춤 배수 · 승패와 동점 · 헝가리안 최적 · AI 배치 > 무작위 · 씨앗 재현 · 리그 순위, 브라우저는 폰 3인 리그 끝까지 · PC 2인(배치 중 새로 고쳐 이어하기)
- docs/DRAFT2_PLAN.md · AGENTS.md — 3절을 실제 규칙으로, 4절 2단계 했다, 시뮬 숫자

## 2026-11-12 · gpt · 제갈량 기본 화풍 24장 도감 등록
- data/img.json — 사용자 선택 삼국시대 1 · 판타지 4 · 메카 4와 세계별 일상컷 7장, 총 24장을 등록 도구로 추가. 기존 그림과 등록 날짜는 보존.
- 그림 저장소 records/제갈량 — 세계컷 선택, 실제 생성 지시문과 자유 설계 다섯 줄, 원본·참조 해시와 검수 기록. 세 세계 일상컷 계획 검사를 통과했으며 생성 이미지를 임의로 재생성하지 않음.

## 2026-11-12 · claude · draft2 — 지명 진행 빠르게 · 설정 「진행」
- 사용자 「드래프트 화면전환이 좀 느린게 아쉬운데」 — lib/draft2/scenes.js 기다림을 반쯤으로(적장 생각 720→320ms · 지명 뒤 420→240 · 다시 뽑기 820→400 · 진 끝 380→200 · 카드 깔기 260+55×6→200+35×6). 3인 한 진 대기 약 3.1초 → 1.6초.
- 설정에 「진행」 보통 / 빠름(0.45배 — 한 진 약 0.7초), 저장(cfg.speed). draft2.html scenes.js ?v=5.

## 2026-11-12 · claude · 새 판(draft2) — 군웅 균형 · 천하(연도) 고르기 · 군웅 세력 나눔 · 세력색 · 옛 주군 · 배신
- lib/draft2/rules.js — 사용자 「군웅록 드래프트에서 이제 문제는 군웅들은 거의 승리를 못한다」 · 「군웅들도 하나로 묶기보다는 각각의 세력으로 나누고 세력색을」. 결속 곡선 3~5인을 빨리(11인 490), 군웅 연합(위촉오 아닌 세 세력 각 2인 +160 · 넷 +240 · 다섯 +310), 옛 주군 재회 +12(상한 36, 결의와 겹치면 빼고) · 배신 -30, 연도 팩 view(그해 세력 · 그해 장수만 · roleMap), 위촉오+군웅(군웅은 주 세력으로 나눔 · 기치 25), 3인 둘째 적장은 「군웅」 기치(bias×3). 시뮬 군웅록 200판 군웅 다수 29→133팀 · 1위 7→31%
- data/draft2-factions.json · data/draft2-bonds.json — 새 판 전용 세력 22(한자 · 색 · 위촉오) · 연도 팩 별칭 · 결속 곡선 · 연합 / 옛 주군 값 · 배신 여덟(까닭). 옛 판 숫자 · sam-design.json 세력은 그대로
- data/draft2-generals.json — 연도 팩 군주 마초 · 사마소 · 제갈탄에 lordAs
- lib/draft2/scenes.js · ui.js · draft2.css · draft2.html(?v=) — 설정 「천하」 여섯(두 줄), 채점표 결속 줄 세력색 · 연합 · 옛 주군 · 배신 줄, 결과 표에 주 세력 · 옛 주군 · 배신, 결의 창에 옛 주군 · 배신 진척
- tests/draft2-data.cjs · tests/draft2-rules.cjs · tests/draft2-screen.cjs — 세력 표(이력 · 연도 세력이 다 있음 · 색 형식 · 겹침) · 인연(사람 · 음수), 연도 팩 · 세력 나눔 · 연합 · 옛 주군(결의 겹침 · 상한) · 배신, 화면은 천하 여섯 · 군웅 기치 · 채점표 세력색
- docs/DRAFT2_PLAN.md · AGENTS.md — 1-3 했다, 자료 파일 둘

## 2026-11-12 · claude · 공방 지도의 문에서 넘어올 때 페이드
- index.html · hall.html · dex.html · battle.html · draft2.html · prompt.html · promptapi.html · api.html · styles.html — 머리(`<title>` 바로 아래)에 한 줄: `@view-transition { navigation: auto; }`(동작 줄이기면 꺼진다)와, 여기서 나갈 때는 전환을 그만두는 `pageswap` · 끊긴 전환의 콘솔 오류를 받아 두는 `pagereveal` 한 마디씩. 공방 지도(polos0117.github.io)의 대미궁에서 문을 누르면 이 페이지가 페이드로 들어온다 — 공방 안에서 쪽을 옮길 때는 전과 같다. 문서 간 전환을 모르는 브라우저도 전과 같다
- draft.html — 넣지 않았다(게임은 그대로 둔다). 공방 지도는 이 페이지로 갈 때 전환을 걸지 않는다
- 사용자 2026-11-12 「각 공방 저장소에도 한 줄 넣고 VT_READY 에 더해줘」 — 약속은 공방 지도 README 「방에 들어가는 연출」

## 2026-11-12 · gpt · 가후 기본 화풍 24장 도감 등록
- data/img.json — 선택 삼국시대 1 · 판타지 3 · 메카 1 및 세계별 일상컷 7장, 총 24장을 등록 도구로 추가. 기존 장수와 날짜는 보존.
- 그림 저장소 records/가후 — 원본 해시 · 실제 지시문 · 참조 해시 · 검수 · 생성 거절 이력 · 재계획 기록. 두 슬롯은 임시 기록 파일명 오류를 수정한 뒤 세 세계 묶음 검사를 통과한 계획으로 완성했으며 앞 후보는 보존.

## 2026-11-12 · claude · 새 판(draft2) — 군웅록에서 여포 · 장수 · 장각 · 맹획을 군주로
- lib/draft2/rules.js — 사용자 「군주로 바꿔주긴하는데」. 진영 셈 view 가 팩의 roleMap 대로 그 넷을 군주 카드로 바꿔 끼운다(군웅록만) — 군주 정원 · 주공 그릇 · AI 정원 셈이 다른 군주와 같다. 전력은 본디 역할 가중(옛 판 power 그대로)
- data/draft2-generals.json — 넷에 lordAs(여포 패기 · 장수 수성 · 장각 인덕 · 맹획 패기, 까닭)
- lib/draft2/ui.js · scenes.js · draft2.html(?v=3) — 군주가 된 카드는 기질 칩 곁에 본디 갈래 칩, 열전에 「군웅록에서 군주 — 본디 무장」
- tests/draft2-data.cjs · tests/draft2-rules.cjs — lordAs 기질 검사 · 군웅록 군주는 모두 lordAs, 군웅록에선 군주 · 본편에선 본디 역할(정원 · 그릇 · 막힘 · AI)
- docs/DRAFT2_PLAN.md — roleMap 을 쓰는 것으로 한 줄


## 2026-11-12 · claude · 새 판(draft2) — 3인전(정립) · 군웅록을 기본으로
- lib/draft2/rules.js — 사용자 「3인전에 군웅록이 기본이 되게 만들어줘」. 진영 셈 view(군웅록: 거친 세력마다 결속 · 0.8배 · 주공 동향은 세력 하나라도 겹치면 · 적장 기치 +25 / 본편 네 진영), 셋째 자리(선공이 진마다 돈다 · 적장 견제는 앞선 상대 1.2배 · 뒤진 상대 0.85배 · 기질은 적장마다), 결과는 순위. 판 모양 v2 — 1단계 이어하기는 버린다
- lib/draft2/scenes.js · ui.js · draft2.css · draft2.html(?v=2) — 설정에 인원(2인/3인 기본) · 진영 셈(군웅록 기본/본편), 저장된 설정은 지키고 없는 칸만 기본. 오늘의 대국 씨앗에 둘을 넣음. 카드 진영 칩은 이력을 세력 색으로(동탁·여포 · 무장), 진영 칸 셋(휴대폰 세로에 다 들어가게 · 점수 · 기치), 결과는 순위 표 · 채점표 셋
- tools/draft2-extract.cjs → data/draft2-packs.json — 옛 PACKS(+ 덧붙인 Object.assign)를 읽기만 해서: 군웅록 career · synMul · bias · 세력 색, 다른 팩 넷(194 · 200 · 208 · 263)은 자료만. roleMap 은 자료에만 두고 안 쓴다
- tests/draft2-rules.cjs · tests/draft2-screen.cjs — 군웅록 결속 · 견제 배수 · 3인 판(고를 수 있는 카드만 · 겹침 없음 · 선공 차례 · 씨앗 재현 · 순위), 브라우저는 기본값(3인 · 군웅록)으로 폰 한 판 · PC 는 2인 · 본편
- docs/DRAFT2_PLAN.md · AGENTS.md — 1-2 했다(군웅록 · 3인전), 2단계 전장이 3인을 어떻게 받을지는 안 정했다는 메모

## 2026-11-12 · claude · 새 판(draft2) 1단계 — 그림 카드 · 세계 고르기 · 지명 흐름
- draft2.html · lib/draft2/(rules · art · ui · scenes · main · draft2.css) — Phaser 4.2.1 새 판. 타이틀 → 세계 고르기(세계 셋 · 그림 있는 장수만/전체 279 · 하수/중수/고수 · 오늘의 대국) → 13진 × 후보 6장 지명(정원 군주1 · 무장5 · 참모5, 예비 둘, 다시 뽑기, 뽑으면 +얼마 · 결의 진척) → 11명 편성(추천) → 임시 결과(전력 + 결속 + 결의 + 주공, 채점표). 규칙은 Phaser 없는 순수 모듈 rules.js, 저장 samguk_draft2_*. 첫 화면 · 머리 메뉴엔 아직 안 붙임
- tools/draft2-extract.cjs → data/draft2-combos.json — 옛 draft.html 의 결의 250 · 결속 표 · 군웅 계수를 읽어 쓴다(draft.html 은 읽기만, 다시 돌려도 같은 글자)
- tests/draft2-rules.cjs · tests/draft2-screen.cjs — 뽑기 결과 · 정원 · 채점 · AI 가 고를 수 있는 카드만 · 씨앗이 같으면 같은 판 / 브라우저로 한 판 끝까지(폰 그림 사본 · PC 그림 막힘 → 도장 카드 · 이어하기)
- tests/words.cjs — draft2.html 을 게임 파일로(옛 판처럼 낱말 표 밖, 말은 lib/draft2 안)
- AGENTS.md · docs/DRAFT2_PLAN.md — 화면 표에 새 판 한 줄(만드는 중) · 검사 줄, 4절 1단계 했다 · 파일 · 옛 판과 다른 것

## 2026-11-12 · claude · 새 판(draft2) 장수 자료 — 능력치 다듬기 · 갈래 · 군주 기질
- 사용자 「코에이 삼국지나 이런거 기준으로 조금 다듬었으면 해」 — data/draft2-generals.json(새 판 전용, 옛 draft.html · sam-design.json 그대로). 140명 조정, 닻 여포 무력 100 · 제갈량 지력 100 · 조조 통솔 96 · 순욱 정치 98.
- 갈래 열(맹장 · 기병장 · 수비장 · 수군장 · 궁장 · 군사 · 모사 · 내정관 · 외교관 · 이인), 주 궁장 하후연 · 태사자 · 엄안 · 장임 · 왕이 · 문빙, 부 궁장 조창 · 문추 · 조휴, 궁장 거점에 모사도 맞음, 군주 기질에 수성(손권 · 유표 · 유장 · 유선).
- 설계 docs/DRAFT2_PLAN.md(Phaser 새 판), 검사 tests/draft2-data.cjs.

## 2026-11-12 · gpt · 여포 기본 화풍 24장 등록
- data/img.json — 선택 세계컷 삼국2·판타지1·메카2와 세계별 일상7장을 등록 도구로 추가. 기존 화풍과 다른 장수 보존. 그림 저장소 1c9b3cf에 WebP24장·생성 및 검수기록24개·계획3개 반영, 원격51개 파일의 Git blob 해시 일치. 1024×1536과 세 세계 계획 검사, 현재 화풍 필수갈래·세계 간 장면 검사 통과. 전 화풍 혼합 검사는 과거 화풍 기록을 섞으므로 현재 화풍 기록으로 구분해 검사. 판타지 일상2는 이미지 반환 없는 거절3회 뒤 low로 성공. 반환된 이미지 재생성 없음. 큰 깃털·의상·구도·표정·박물관 무기 전시 차이는 qa 실패 기록에 보존.

## 2026-11-12 · gpt · 황월영 api25 — 세계 그림 2·1·2와 일상컷 등록
- ../sam-atelier-img/img/황월영_*_api25_*.webp · records/황월영/*.api25-*.json — 사용자 선택 무협 ours2 · 판타지 ours1 · 메카 ours2와 각 세계 일곱 일상컷 등록. 호두 지렛대·차 선별기·요리책 넘김 장치·양말 수선틀·우편 캡슐 완충기·그림틀 수평 맞추기의 자유 설계 둘씩. 사용자 2026-11-12 「올려줘」 승인 후 게시(그림 커밋 52fc917a9296)
- ../scratch/api25/황월영/ — gpt-image-2.5-sunburst 원본·선택·프롬프트·검수·시도 이력 보존. 판타지 7번 원문 두 번 거절 뒤 moderate에서 완료. 배경 인물·갈매기·서예 글씨·손과 장치 동작 차이는 QA에 기록하고 규칙대로 원본 보존. 호출 35 · 안전 거절 2 · 출력 11319 · 입력 65831 토큰. 세 세계 계획 및 WebP 크기/디코드·원본/검수/참고 그림 SHA·자유 설계 덩어리 검증

## 2026-11-12 · gpt · 손책 기본 화풍 24장 등록
- data/img.json — 선택한 세계컷 삼국1·판타지2·메카1과 세계별 일상7장을 등록 도구로 추가. 기존 화풍과 다른 장수 보존. 그림 저장소 1943900에 이미지24장·생성기록24개·계획3개 반영. WebP 1024×1536 및 원격 blob 51개 해시 일치. 세계별 계획 검사와 현재 화풍 필수갈래·세계 간 장면 검사 통과. 판타지 일상2는 반환 없는 필터 거절 두 번 뒤 moderate로 낮춰 성공, 일상4는 같은 지시문 재시도로 성공. 반환된 이미지 재생성 없음. 의상·배경·구도·표정 차이는 검수 기록에 보존.

## 2026-11-12 · gpt · 조운 기본 화풍 24장 등록
- data/img.json — 선택한 세계컷 삼국2·판타지4·메카4와 세계별 일상7장을 등록 도구로 추가. 기존 화풍과 다른 장수 보존. 그림 저장소 7d7a4ef에 이미지 24장·생성 기록 24개·계획 3개 반영. WebP 1024×1536 및 원격 blob 51개 해시 일치, 세 세계 계획과 현재 화풍 필수갈래·세계 간 장면 검사 통과. 삼국 일상4는 반환 없는 필터 거절 뒤 동일 지시문 성공; 메카 일상1은 반환 없는 거절 뒤 규칙대로 low까지 낮춤. 반환된 이미지 재생성 없음. 의상·구도·노출 차이는 검수 기록에 보존.

## 2026-11-12 · gpt · 장료 기본 화풍 24장 등록
- data/img.json — 선택한 세계컷 삼국2·판타지1·메카2와 세계별 일상7장 추가. 자유 설계 둘씩 포함. 기존 화풍과 다른 장수 보존. 그림 저장소 bd748f3에 생성·참조·검수·계획 기록. 24개 WebP와 원격 Git 트리 해시 일치 확인, 세 세계 계획 검사와 1024×1536 확인. 삼국 일상7·메카 일상4는 이미지 반환 없는 필터 거절 뒤 같은 지시문으로 성공. 반환된 이미지의 노출 이유 재생성 없음. 의상·구도·문자 차이는 검수 기록에 보존.

## 2026-11-12 · gpt · 초선 기본 화풍 24장 등록
- data/img.json — 선택한 세계컷 삼국2·판타지1·메카2와 세계별 일상7장 추가. 자유 설계 둘씩 포함. 기존 화풍과 다른 장수 보존. 그림 저장소 5f1f501에 생성·참조·검수·계획 기록, 01b3952에서 전송 오류가 있던 WebP 24장을 보존 원본 바이트로 복구. 원격 51개 파일의 Git 해시 일치 확인. 세 세계 묶음 검사와 1024×1536 확인. 이미지가 반환되지 않은 필터 거절 뒤 삼국 일상7·판타지 일상4·메카 일상4만 moderate로 생성. 반환된 이미지 재생성 없음.

## 2026-11-12 · gpt · 손견 기본 화풍 — 세계컷 2·4·1과 일상컷 21장 등록
- data/img.json — 사용자가 선택한 삼국2·판타지4·메카1과 세계별 일상7장 추가. 새 자유 설계 둘씩 포함, 기존 화풍·다른 장수 등록 보존. 그림 저장소 1ffc1d4에 24장과 생성·검수·계획 기록 반영. 세 세계 계획 검사 및 1024×1536 확인. 의상·배경·소품 차이는 검수 기록에 남기고 재생성 없이 보존.

## 2026-11-12 · gpt · 유비 기본 화풍 24장 등록
- data/img.json — 선택한 세계컷 삼국시대 1 · 판타지 2 · 메카 4와 최신 일상컷 세계마다 7장(자유 설계 2장씩), 모두 24장을 등록 도구로 추가. 기존 화풍과 다른 장수 기록 보존
- 그림 저장소 records/유비 — 원본 해시 · 참고 그림 해시 · 자유 설계 덩어리 · AI 검수 기록. 판타지 일상3은 결과 반환 없는 필터 거절 4회 뒤 계획기 장면 변경 한 번으로 생성; 반환된 그림의 노출 이유 재생성 없음

## 2026-11-12 · gpt · 조조 필수갈래 GPT 일상7 추가
- data/img.json — 새 규칙에 따라 삼국·판타지·메카의 일상7을 추가. 필수갈래+상황 자유 설계, 실제 설계와 지시문을 기록에 보존. 기존 세계컷과 일상1~6 유지. 세 세계 묶음 검사 및 1024×1536 확인.

## 2026-11-11 · gpt · 견씨 api25 — 세계 그림 1·1·2와 일상컷 등록
- ../sam-atelier-img/img/견씨_*_api25_*.webp · records/견씨/*.api25-*.json — 사용자 선택 무협 ours1 · 판타지 ours1 · 메카 ours2를 참고한 세계별 일곱 일상컷과 세계 그림 등록. 종이배 균형 시험·도자기 그릇 다듬기·유리 악기 조율·극장 빗소리 만들기·양말 짝 찾기·음악상자 수리의 자유 설계 둘씩. 기존 kr_mmorpg 보존, 사용자 2026-11-12 「올려줘」 승인 후 게시(그림 커밋 90000bdd880f)
- ../scratch/api25/견씨/ — 원본·선택·프롬프트·검수·시도 이력 보존. 무협 1번 bold→moderate→low, 판타지 1번 bold→moderate에서 완료. 실제 노출이 강하게 나온 무협 1번, 배경 인물·붓글씨·의상/손 소품 해석 차이는 QA에 기록하고 규칙대로 원본 보존. gpt-image-2.5-sunburst 호출 43 · 안전 거절 10 · 출력 11319 토큰. 세 세계 계획 검사 및 WebP 크기/디코드·PNG/QA/참고 그림 SHA·자유 설계 덩어리 검증

## 2026-11-11 · gpt · 주태 api25 — 세계 그림 1·2·1과 일상컷 등록
- ../sam-atelier-img/img/주태_*_api25_*.webp · records/주태/*.api25-*.json — 사용자 선택 무협 ours1 · 판타지 ours2 · 메카 ours1 및 세계별 일곱 일상컷을 등록. 새 자유 설계 둘씩: 바구니 안전끈 수선·담요 보관, 꽃 압착·구조용 부유 장비 정리, 무중력 단추 회수·오락실 구명정 건지기. 사용자 「업로드해줘」 승인 후 게시(그림 커밋 ef1de3c30b96)
- ../scratch/api25/주태/ — gpt-image-2.5-sunburst 원본·선택·프롬프트·검수·안전 거절 이력 보존. 무협 5번과 메카 6번은 bold→moderate→low 뒤 새 계획의 low에서 완료, 메카 4번은 low 뒤 젖은 옷 상황 제거, 메카 5번은 moderate로 완료. 칼끝 잘림·구도/의상/소품 차이·배경 동물/인물은 QA에 기록하고 규칙대로 보존. 호출 59 · 안전 거절 26 · 출력 11319 · 입력 65828 토큰. 원본과 검수 SHA·참고 그림 SHA·WebP 크기/디코드 확인. 세계별 계획 검사는 판타지 통과, 무협 5/메카 6의 대체 계획 의상 peplos_mini 중복과 메카 4의 규칙상 허용된 situ none을 검사기가 거절하는 예외를 기록

## 2026-11-11 · claude · 상황 붙은 일상컷에서 「nothing slipped off」 빼기
- 노출 축 글(skin_exposure bold)의 「; nothing slipped off(아무것도 흘러내리지 않게)」 를 상황이 붙은 컷(상황 노출 situ · 갈래 자유 설계 컷 ofreeSitu)에서만 뺀다 — 흘러내린 어깨끈 · 반쯤 푼 차림 같은 상황과 부딪혔다. 다른 컷은 그대로(lib/prompt-sam.js noSlipOff)
- 사용자 2026-11-11 「2번 고쳐줘」 · prompt-sam ?v=33 · tests/casual-plan · prompt-v2 통과

## 2026-11-11 · claude · 일상컷 일곱 장 — 자유 설계 두 장(옷 자유 · 갈래 자유)
- 사용자 「응 한 장 더 생성하게 해서 필수갈래 또는 상황 노출을 더 그리게 추가해줘. 그럼 일상컷은 총 7장 되는거야」 → 「장소·활동·자세·구도·의상을 자유롭게 설계해줘. 캐릭터의 특징에서 출발해, 예상하지 못했지만 그 캐릭터에게 자연스럽게 어울리는 일상의 한 순간을 보여줘. 참신함은 장식의 양보다 상황과 행동에서 만들어줘. 최근 작업과 비슷한 장면은 피하고, 얼굴·화풍·인체 규칙은 유지해줘. 필수갈래랑 상황노출 두개를 묶어서 이렇게 가자. 그리고 지금 맡겨놓은 일상컷 1장도 같이 이런식으로」 → 「상황도 열어주자. 옷도 이제 큰범위로만 지정해줘. 수영복갈래면 우리쪽에서 선택해도 되고, 본인이 골라도 되는데, 최대한 우리쪽에 없는걸 고르게.」
- lib/prompt-spec.js — FREE_DESIGN 한 곳(머리 · Recent scenes · Place/Activity/Pose/Framing/Outfit 「…」 · 갈래 큰 범위 줄 familyNames · 열린 상황 situFree · 맡기는 글 ask), OUTFIT_FREE 는 FREE_DESIGN.outfit 를 가리킨다(core 블록은 그대로)
- lib/prompt-sam.js — 자유 설계 컷(ofree · ofreeFamily · ofreeSitu 'free' · ofreeRecent)은 장면 줄(장소 · 자세 · 구도 · 손 · 소품 · 시대 · 크롭 · 화면 · 돌아보기) 대신 덩어리, 얼굴 · 화풍 · 인체 · 노출 축 줄은 그대로. freeBlockOf(채운 덩어리 꺼내기)
- tools/casual-plan.cjs — CASUAL_N 6 → 7, 칸 몫을 미리 나눔(갈래 자유 → 상황 → 그 장수의 물건 → 옷 자유), 자유 설계 칸의 장면 값은 그림자(묶음 규칙 · 세계 사이 겹침 · 쓴 횟수에서 뺀다), 최근 장면 여덟 + 같은 묶음 다른 컷(recentScenes · recentize), check 에 갈래 자유 규칙(일곱 장에 한 장 · 노출 갈래 컷과 다른 갈래 · 표 상황이면 상황 노출 컷과 다른 것), 옛 여섯 장 묶음은 그대로 통과 · 여섯 장 위엔 일곱째 하나만(상황 컷 없는 옛 묶음은 갈래 자유 상황이 그 몫), 등록됐는데 기록이 없으면 알림
- tools/api-draw.cjs — --free N= 가 채운 덩어리(또는 지시문 전체)를 받아 빈 덩어리 자리에만 넣는다 · 틀 줄이 바뀌거나 안 채우면 건너뜀 · 기록 free_design · free_prompt · design ofree_family
- tools/free-brief.cjs · tools/prompt-pack.cjs · lib/api-run.js · lib/studio.js · lib/words.js — 맡기는 글을 FREE_DESIGN.ask 로(덩어리만 채운다), 생성기 자유 설계 칸에 갈래 · 상황(기본 자유) 고르개, API 생성 탭 기록 free_design, 묶음 일곱 장
- tools/image-claim.cjs · tools/casual-check.py — 일상컷 일곱 장(장수 하나 빈 자리 21 → 24), 갈래 자유 칸 판정(옛 묶음은 없어도 맞다)
- tests/casual-plan.cjs · tests/api-draw.cjs — 일곱 장 · 자유 설계 두 장 · 일곱째 하나만 · 덩어리 받기 검사. 일상컷 지시문 낱말 상한은 이 공방에 없어 올린 곳 없음(사용자 「텍스트 모자라면 상한을 올려줘」 — 걸린 한도 없음)
- IMAGE_RULES.md · docs/IMAGE_AUTOMATION.md · AGENTS.md · .claude/skills/api25/SKILL.md — 일곱 장 · 33장 · 자유 설계 덩어리 채우는 법, *.html — ?v 올림

## 2026-11-11 · gpt · 장비 api25 — 세계 그림 2·2·2와 일상컷 열여덟 등록
- 사용자 「장비 작업해줘」 → 「2,2,2」: 세 세계 모두 우리2 선택. 옷 자유는 무협4 팝콘 니트 · 판타지5 나선 오간자 리본 · 메카4 입체 버클. 세계 무협 GPT1과 일상 판타지1·메카1·무협4는 첫 요청 거절 뒤 동일 글 재요청 성공, 모든 컷 bold 유지. 그림30 · 호출34 · 거절4 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 사용자 「업로드해줘」 승인으로 그림 저장소 36a2c8d에 게시.
- 검수: 선택 세계의 장팔사모 윗끝 잘림과 메카2 아래 날 추가를 보존. 일상 무협2·판타지2·3·6 손 좌우, 판타지1·2·메카2 의상 소재와 판타지3 얼굴 방향, 메카3 안내판·6 서예 글자를 qa.passed=false로 기록. 세 세계 계획 및 PNG/WebP 크기·디코딩·원본/선택참고 해시·모델 검사 통과. 기존 화풍 보존.

## 2026-11-11 · gpt · 조조 기본 화풍 — 세계컷 1·2·2와 일상컷 열여덟 등록
- data/img.json — 사용자 선택 삼국1·판타지2·메카2의 세계컷 3장과 해당 이미지를 기준으로 생성한 일상컷 세계별6장, 총21장을 등록 도구로 추가. 기존 화풍과 등록 항목 보존.
- 이미지·기록 — 그림 저장소 db56623. 모두 1024×1536 WebP. 메카 일상1은 bold 2회·moderate 1회 거절 후 low로 최초 생성, 완성 이미지의 노출 사유 재생성 없음. 일부 의상 해석 차이는 qa에 보존. 새 묶음의 세 세계 계획·필수갈래·세계간 중복 검사 통과.

## 2026-11-11 · claude · 진한 빨간 립스틱을 연하게(core v5)
- 표식 red_lip 「bold red lipstick(진한 빨간 립스틱)」 → 「a soft rose-red tint on the lips(입술에 연한 장밋빛 붉은 기)」 — core v5 블록
- 사용자 2026-11-11 「진한 빨간 입술은 다 빼거나 연하게 바꾸자」

## 2026-11-11 · gpt · 하후연 api25 — 세계 그림 4·4·4와 일상컷 열여덟 등록
- 사용자 「하후연 작업해줘」 → 「4,4,4」: 세 세계 모두 GPT2 선택. 옷 자유는 무협4 사시코 스티치 · 판타지6 실크 요요 · 메카6 페이퍼 레더. 무협 일상3 첫 요청만 거절, 동일 지시문 재요청으로 성공해 모든 컷 bold 유지. 그림30 · 호출31 · 거절1 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 사용자 「올려줘」 승인으로 그림 저장소 c6ca8ff에 게시.
- 검수: 선택 후보의 쌍도는 유지. 일상 무협1·6·판타지2·4·5·6·메카1 손 좌우, 무협6 의상과 판타지3 몸 방향, 판타지6 서예와 메카4 비석 글자를 qa.passed=false로 보존. 원본 PNG·실제 지시문·API 시도 기록 보존. 세 세계 계획 및 PNG/WebP 크기·디코딩·원본/선택참고 해시·모델 검사 통과. 기존 화풍 보존.

## 2026-11-11 · claude · 칸 꼴 세계 그림 — 서로 부딪히던 글 셋 고침(감사 S2 · S5 · S6)
- S2 메카 의상 줄: 「plates … cover her whole frame(온몸을 덮는다)」 → 「cover her frame except at the openings named under Exposure(노출에 적힌 구멍만 빼고 덮는다)」 — 노출 줄 「이 곳만 연다」 와 부딪혔다(줄 꼴의 「except where EXPOSURE opens it」 가 칸 꼴에서 빠졌던 것). 메카 279
- S5 실루엣 줄: 「The overall shape is fixed; the details are free(전체 모양 고정, 세부 자유)」 → 「This silhouette sets the overall shape of the costume above — keep its materials, ornaments and rank in this shape; the details are free(이 실루엣이 위 의상의 전체 모양을 정한다 — 재질 · 장식 · 계급은 이 모양 안에, 세부는 자유)」 — 역할 의상과 모양이 다를 때 어느 쪽인지 없었다(줄 꼴의 overrides 문장이 칸 꼴에서 빠졌던 것). 837 전부
- S6 무협 노출 줄(칸 꼴에서만, SECTIONS.world.exposeFix): 「bare shoulders and arms where the outer robe is cut away by design(겉옷을 잘라 낸 곳에 맨 어깨와 팔)」 → 「bare upper arms above detached wide sleeves (and bare shoulders where no shoulder guard sits)(떼어 낸 넓은 소매 위 맨 위팔, 어깨 갑옷 없는 쪽은 맨 어깨도)」, 「armor pieces stay on」 → 「any armor pieces stay on(갑옷 조각이 있으면)」 — 넓은 소매 · 어깨 갑옷과 부딪혔다. 무협 279. 표(WORLDS exposureBold)는 줄 꼴 api25 도 쓰므로 그대로
- S1(입술 광택 · 스모키 ↔ 얼굴 광택 금지)은 그대로. 사용자 2026-11-11 「s1은 안바꿀거고」 · 「이기는걸 테스트하는게 아니라 문구를 수정해야지 않을까?」
- prompt.html · promptapi.html prompt-spec ?v=36 · prompt-sam ?v=31, 검사 전부 통과

## 2026-11-11 · gpt · 장각 api25 — 세계 그림 2·1·3과 일상컷 열여덟 등록
- 사용자 「장각 작업해줘」 → 「2,1,3」: 무협 우리2 · 판타지 우리1 · 메카 GPT1. 옷 자유는 무협3 지퍼 장식 · 판타지5 헤링본 케이플릿 · 메카5 담요 스티치 펠트. 무협 일상1과 메카 일상4는 low 단계로 통과, 모든 API 거절·단계 이력 보존. 그림30 · 호출42 · 거절12 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 사용자 「올려줘」 승인으로 그림 저장소 101ac3c에 게시.
- 검수: 선택 세계 그림의 지팡이 상단 잘림과 메카3 헤어 차이를 보존. 일상 무협2·6·메카1·2 의상 변형, 무협3 얼굴 방향과 소품 잘림, 메카1·4·5 배경/소품 글자, 메카4 눈색 및 메카5 넓어진 구도를 qa.passed=false로 기록. 세 세계 계획 검사와 PNG/WebP 크기·디코딩·원본 및 선택참고 해시·모델 검사 통과. 기존 화풍 보존.

## 2026-11-11 · claude · 칸 머리 · 해부 줄을 core 칸 틀에서
- core v4 블록 — 칸 꼴 조립(buildWorldSections)이 칸 머리 · 해부 줄 · Avoid 줄을 AtelierSpec.CORE_FRAME 에서 읽는다(없으면 제 표). 기본 화풍 세계 지시문 837개 한 글자도 안 바뀜
- 사용자 2026-11-11 「다른거 먼저 3단계 진행해줘」
- prompt.html · promptapi.html prompt-spec ?v=35 · look-spec ?v=6 · prompt-sam ?v=30

## 2026-11-11 · claude · core v3 — 각진 얼굴 · 광대 · 웃는 입 글
- lib/ 끝 core 블록을 v3 로 — square_soft 「softly squared face with a rounded jaw」, angular 「refined face with a clean, softly tapered outline」, wide_smile 「a wide mouth with softly upturned corners」. 기본 화풍 세계 지시문 15개(하후돈 · 장료 · 육손 · 장합 · 손견 × 세계 3)의 Face 줄만
- 시험 한 쌍씩(장료 · 장합, 2.6)에서 그림 차이는 거의 없었다 — 부딪히는 말 정리. 사용자 2026-11-11 「정리하는 김에 깔끔하게 하는게 낫지?」
- prompt.html · promptapi.html prompt-spec ?v=34 · look-spec ?v=5

## 2026-11-11 · claude · core v2 — 긴 얼굴 글
- lib/ 끝 core 블록을 v2 로 — face_shape.long 「long face」 → 「gently long oval face」(감사 E2 · X9). 기본 화풍 세계 지시문 15개(장수 5 × 세계 3)의 Face 줄만 바뀜
- 사용자 2026-11-11 시험(원소 금 두 쌍) 뒤 「넣어주고, 그대로 두고, 설계값 모순만 바꿔줘」 — 눈 small · 인상 fierce 글은 그대로, 눈 크기 ↔ 모양 모순은 11-10 fix_eye_clash 로 이미 0
- prompt.html · promptapi.html prompt-spec ?v=33 · look-spec ?v=4

## 2026-11-11 · claude · core v1 낱말 쓰기
- 화풍공방 core/v1/vocab.json 을 lib/prompt-spec.js(FACE_DESIGN · EXPRESSION_DETAIL) · lib/look-spec.js(VOCAB_EN) 끝 「core:v1」 블록으로(사용자 「응 원소 글로 하고 core v1 만들어줘」). 손으로 고치지 않는다 — 바꿀 땐 화풍공방 core 를 고치고 node ../style-atelier/core/sync.cjs .
- 삼국지에서 바뀐 것: golden_tan 「warm golden-beige skin」 → 원소 글 「light warm-beige skin with a golden undertone」(장수 37명). 나머지는 이미 같은 글. tests/core-sync.cjs. prompt-spec ?v=32 · look-spec ?v=3

## 2026-11-11 · claude · 칸 꼴 세계 그림 — 고른 외형 싣기 · 얼굴 끈 Face 줄
- 사용자 「응 둘 다 고쳐줘」(원소 짧은 판에서 찾은 구멍) — 삼국지 칸 꼴(buildWorldSections, 기본 kr_drawn_rim_dewy · kr_promo_hikey 등)에도 같았다: 생성기에서 직접 고른 외형(머리색 등)이 안 실렸고, 얼굴 싣기를 끄면 「…no beard or facial hair: .」 로 끝났다
- 2. CHARACTER 의 Body and hair 줄 뒤에 「Chosen look (overrides the automatic look): hair color: silver.」, 얼굴 끈 Face 줄은 「…no beard or facial hair.」(수염 없음 규칙은 남김). 2.5 글 꼴(api25)은 원래 IDENTITY 칸으로 실려 그대로. prompt-sam ?v=29, 검사 prompt-v2(관우 · 문앙 · 조조 × 세 세계). 고른 게 없으면 지시문은 그대로(확정 화풍 비교 같음)

## 2026-11-11 · gpt · 맹획 api25 — 중단 잠금 해제 후 세계 그림 3·2·2와 일상컷 등록
- 사용자 「잠금풀고 다시 여기서 만들어줘」로 중단된 api25 실행을 해제하고 새 실행 sam-menghuo-api25-20261111-restart-codex로 시작. 「3,2,2」 선택: 무협 GPT 1 · 판타지 우리 2 · 메카 우리 2. 옷 자유는 무협5 렌티큘러 장식 · 판타지5 새틴 루프 · 메카4 코디드 핀턱. 무협 후보1은 moderate(미선택), 판타지 일상1은 low로 생성. 그림30 · 호출40 · 거절10 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 사용자 「올려줘」 승인으로 그림 저장소 7d370d3에 게시.
- 검수: 선택 판타지 세계2 후경 병사와 메카 세계2 부츠 여백, 일상 무협4·판타지1·4·메카1의 배경 글자, 무협4·판타지2·4 손 좌우, 무협5 몸 방향, 판타지1 비대칭 차림 변형과 배경 인물 소묘, 메카1·2 의상 변형을 qa.passed=false로 보존. 원본 PNG·실제 지시문·API 거절 이력 보존. 세세계 계획 검사, PNG/WebP 크기·디코딩·원본 및 선택참고 해시 검사 통과. 기존 화풍 보존.

## 2026-11-11 · claude · API 생성 탭 — 일감의 그림 모델이 먼저
- 사용자 「2.5api 로 작업 지시할 때, gpt 에 맡기는 작업은 웬지 2.6api로 쓰는거 같은 기분인데 확인 좀 부탁해」 — 확인: tools/api-draw.cjs 로 그린 GPT 설계(gpt_free 31장 · 옷 자유 ofree 96장)는 기록 모델 2.5 · 출력 343(2.5 크기), 2.6(1,132)은 없었다
- API 생성 탭(lib/api-run.js)은 이 기기에 저장된 그림 모델(samguk_api_opt)이 일감의 모델(화풍 판 model — api25 는 2.5)보다 먼저였다 — 한 번 2.6 을 고르면 그 뒤 api25 일감 · GPT 설계 일감도 2.6 으로 그렸다. 일감의 모델이 먼저, 저장값은 일감에 모델이 없을 때만. 고르개로 바꾸면 그 장만. api-run ?v=6

## 2026-11-11 · claude · 얼굴 낱말 — 눈 크기 보통에서 사실형 말 빼기
- 사용자 「응 삼국지도 바꿔줘」 — 원소 공방과 같이 lib/prompt-spec.js eye_size.medium 「moderately sized, realistically proportioned eyes」 → 「medium-sized eyes」(설계표 173명이 쓰는 값). prompt-spec ?v=31. 올린 그림 · 기록은 그대로, 새 지시문부터(기본 · api25 · kv 판 모두 — 관우 무협으로 확인)
- 그대로 둔 것: kv_kmmo_lock · kv_kmmo_23d 판의 얼굴 규칙(큰 눈 → realistically proportioned eyes, 그 화풍의 반실사 맞춤)과 GPT 구조형 틀(lib/prompt-gpt.js 반실사 3D 얼굴 줄) — 화풍 몫이라 낱말표와 따로

## 2026-11-11 · claude · 구조판 지움
- 사용자 「구조판은 지워줘」 — 프롬프트 v2 탭(prompt2.html · 머리 메뉴 · 낱말 nav.prompt2 · prompt2.*) · lib/studio.js V2 꼴(samguk_studio_v2) · lib/prompt-sam.js buildStruct · structVer(와 그것만 쓰던 도우미) · lib/prompt-spec.js STRUCT 표 · data/style.json 구조판 화풍 셋(glossy_plain · glossy_kv · anime_kv — 등록 그림 없음)을 지웠다. 다른 화풍 지시문은 그대로
- tests/prompt-v2.cjs 구조판 검사만 빼고 나머지 그대로 · AGENTS · IMAGE_RULES · docs/STYLE_LAB 은 「2026-11-11 지웠다」 로. ?v= words 19 · workspace-ui 6 · prompt-spec 30 · prompt-sam 28 · studio 11

## 2026-11-11 · claude · 도감에 그림 없는 화풍 내림
- 사용자 「등록 안된 화풍들 내리고 난뒤에는 생성기 구조별로 어떻게 되는지 다시 표로 보여줘」 — style.json 화풍 스물하나에 retired · retired_why(지우지 않음). 생성기 화풍 고르개에서 뺌(lib/studio.js), api-draw 는 --force 없이 안 그림. 기본 kr_drawn_rim_dewy · 구조판 탭 몫 glossy_plain 은 그림이 없어도 둠
- 앞 커밋에서 빠뜨린 prompt-sam.js ?v= 26→27, studio.js 9→10. 검사: prompt-v2(살아 있는 화풍 여덟) · screen(고르개에 내린 화풍 없음). IMAGE_RULES 1절

## 2026-11-11 · claude · kr_drawn_rim_dewy — 화풍공방 시험 지시문과 맞춤
- 사용자 「머리말이랑 얼굴 비율, 일상컷 꼴, Avoid 는 화풍공방 테스트 문구랑 맞춰줘야 테스트한것처럼 그려지지 않을까?」 — 판 몫 칸: worldHead(character image) · worldFace(in this style 없이) · worldStyleAfter(Skin finish, 얼굴 줄 뒤) · avoid(세계 5칸 끝 Avoid · 일상컷 끝 AVOID) · casualLegacy api25(일상컷만 2.5 글 긴 꼴) · casualStyleAfter(SKIN FINISH, STYLE 바로 뒤). 조립부(lib/prompt-sam.js)는 이 칸이 있는 판에만
- 확인: 화풍공방 18차 일상컷과 같은 장면 15장 글자까지 같음, 세계 그림은 머리 장식 · 노출만 다름(공방 그대로 둠). 묶음 도구 casualLegacy 일상컷도 영문 그대로. 검사: prompt-v2 · casual-plan · screen · prompt-gpt

## 2026-11-11 · claude · 새 기본 화풍 kr_drawn_rim_dewy — 화풍공방 확정 화풍 + 몸 피부 물광
- 사용자 「우선 삼국지는 지금 확정화풍에 피부효과 추가로 공방에도 적용해서, 그림모델 2.6의 기본화풍으로 설정해줘」 — data/style.json kr_drawn_rim_dewy v1(style-atelier kr_drawn_brush_rim = km2-il2-ba3-rg2-x01 + dewy_body v1): text · casual = 화풍 문단 + Skin finish, worldLight = rim_gloss v2, model 2.6. default kr_mmorpg_26 → kr_drawn_rim_dewy
- 세계 그림 · 일상컷 칸 꼴(긴 꼴 일상컷은 STYLE 이 첨부 그림 잠금이라 물광 글이 빠진다). 화풍공방 avoid 는 칸이 없어 빠짐 — 글이 맡는다
- 검사: prompt-v2(칸 꼴 스물넷 · 기본 열쇠) · casual-plan · screen · prompt-gpt 가 칸 꼴 일상컷(「Edit the attached image」)을 안다. IMAGE_RULES 1절 · AGENTS 표

## 2026-11-11 · gpt · 장소 api25 — 세계 그림 4·1·2와 일상컷 열여덟 등록
- 사용자 「장소 작업해줘」 → 「4,1,2」: 무협 GPT2 · 판타지 우리1 · 메카 우리2 선택. 옷 자유는 무협4 라피아 코일 · 판타지3 실크 시어서커 플레이수트 · 메카3 시샤 거울 자수, Outfit 줄만 변경. 세계 판타지 GPT2·메카 우리2, 일상 무협5·메카2는 같은 지시문 한 번 재시도로 안전 거절 뒤 생성, 일상 무협4는 terminated 뒤 같은 지시문 재시도로 생성. 노출 단계 변경 없음. 그림30 · 호출35 · 안전 거절4 · 중단1 · 출력10,290토큰. 선택 세계3+일상18의 WebP21개와 기록21개·계획3개를 사용자 「올려줘」 승인으로 그림 저장소 ceaa284에 게시. 도감 등록·작업 기록·현재 장소 잠금 complete 처리도 함께 승인.
- 검수: 선택 판타지 세계1·메카 세계2의 간언 홀→두루마리·책·지팡이 해석과 판타지 코르셋형 허리 차이 보존. 일상 무협1·2·6·판타지4·5·6·메카1·4의 넓은 구도, 무협2·메카5의 배경 글자, 무협5 머리 방향·판타지1 손 좌우와 까치발·판타지5 수영복 구조·판타지6 손 좌우·메카2 시선과 다리 자세·메카6 의상 변형과 배경 낙타를 qa.passed=false로 기록. 세 세계 일상 계획 검사,21개 WebP 크기·디코딩, 원본·실제 지시문·참고 원본과768×1152 발송본 해시 확인. 기존 그림·화풍 보존.

## 2026-11-11 · gpt · 비의 api25 — 세계 그림 2·2·2와 일상컷 열여덟 등록
- 사용자 「비의 작업해줘」 → 「2,2,2」: 세 세계 모두 우리 설계2 선택. 옷 자유는 무협5 코르크 베니어 팬 패널 · 판타지4 수타슈 자수 · 메카3 오리가미 오간자 재킷, Outfit 줄만 변경. 세계 판타지 GPT1·일상 판타지1·메카5는 같은 지시문 한 번 재시도로 생성, 노출 단계 변경 없음. 그림30 · 호출33 · 안전 거절3 · 출력10,290토큰. 선택 세계3+일상18의 WebP21개와 기록21개·계획3개를 사용자 「올려줘」 승인으로 그림 저장소 da3ec05에 게시. 도감 등록·작업 기록·현재 비의 잠금 complete 처리도 함께 승인.
- 검수: 선택 메카 세계2의 복부 장갑·어깨와 허벅지 개방 차이 보존. 일상 무협2·판타지6·메카3의 배경 글자, 무협5·6·판타지4·5·메카4·5의 넓은 구도, 판타지1·메카6의 몸 방향, 판타지6·메카6의 손 사용, 메카1 부르키니의 광택 수트 변형을 qa.passed=false로 기록. 세 세계 계획 검사,21개 WebP 크기·디코딩, 원본·실제 지시문·참고 원본과768×1152 발송본 해시 확인. 기존 그림·화풍 보존.

## 2026-11-11 · gpt · 순유 api25 — 세계 그림 2·1·2와 일상컷 열여덟 등록
- 사용자 「순유 작업해줘」 → 「2,1,2」: 세 세계 모두 우리 설계. 옷 자유는 무협6 푸크시아 해머드 실크 벌룬 점프수트 · 판타지4 레몬 듀피오니 스펜서 세트 · 메카5 살구 스파이럴 셔링 라미실크 세트, Outfit 줄만 변경. 세계 무협2·일상 무협1과 판타지3은 같은 지시문 한 번 재시도로 생성, 노출 단계 변경 없음. 그림30 · 호출33 · 안전 거절3 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 사용자 「올려줘」 승인으로 그림 저장소 24627aa에 게시.
- 검수: 선택 메카 세계2의 지정 개방·장갑 유지 차이 보존. 여러 일상컷의 크롭 차이, 무협2·판타지3의 배경 글자, 무협3·5와 판타지2·4의 손 좌우, 무협5·판타지1·3·4·메카4의 의상 해석과 신발 차이, 메카6의 고양이 추가를 qa.passed=false로 기록. 물속 하의처럼 확인이 어려운 부분은 한계 명시. 세 세계 일상 계획 검사·21개 WebP 크기와 디코딩·원본 및 실제 지시문·참고 원본과768×1152 발송본 해시 확인. 기존 화풍·그림 보존.

## 2026-11-10 · claude · 피부 말 tan 을 beige 로
- golden_tan 영어 'golden tan skin' → 'warm golden-beige skin', honey_tan 'light honey-tan skin' → 'light honey-beige skin' — 「tan」 이 그을린 피부로 읽혀 진하게 갔다(STYLE_LAB 시험). 열쇠는 그대로
- 한국어 이름표도 태닝 · 그을린 → 베이지로. prompt-spec ?v=29. 올린 그림은 그대로, 새 문장부터

## 2026-11-10 · claude · 화풍 시험 그림 자리를 style-atelier-img/sam-style-test 로
- 사용자 「이미지 옮겨줄 수 있어?」 — 그림 저장소가 823MB(Pages 한도 1GB). 화풍 시험 그림 207MB(style-test/)를 화풍공방 그림 저장소로 옮겼다(style-atelier-img b948317)
- `data/style-compare.json` base → https://polos0117.github.io/style-atelier-img/sam-style-test/compare/. `tools/style-compare.py` · `tests/style-compare.py` — 기본 자리 ../style-atelier-img/sam-style-test
- `styles.html` · `IMAGE_RULES.md` · `AGENTS.md` 글. 그림 저장소의 style-test/ 는 배포 확인 뒤 지운다

## 2026-11-10 · gpt · 태사자 api25 — 세계 그림 1·1·3와 일상컷 열여덟 등록
- 사용자 「태사자 작업해줘」 → 「1,1,3」: 무협 우리 설계1 · 판타지 우리 설계1 · 메카 GPT1 선택. 옷 자유는 무협6 코럴 선레이 플리츠 롬퍼 · 판타지4 오키드 페이턴트 버블 원피스 · 메카5 시폼 스핀들백 실크 세트, Outfit 줄만 변경. 세계 판타지 GPT1은 같은 글 두 번 안전 거절 뒤 노출 표현만 moderate로 낮춰 생성(미선택·원본 및 거절 이력 보존). 세계 판타지 우리1·메카 우리2, 일상 무협3·판타지5·6·메카4는 같은 지시문 한 번 재시도로 생성. 그림30 · 호출38 · 안전 거절8 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 사용자 「올려줘」 승인으로 그림 저장소7115847에 게시.
- 검수: 선택 무협 세계1의 궁수 실루엣보다 긴 망토·치마 해석 보존. 일상 무협3의 벨벳→시폰 해석·등롱 글자 모양, 판타지3의 배경 서예 글자, 여러 근접 컷의 지정 크롭 차이, 판타지4와 메카5의 높은 굽·메카5의 등불 손 방향을 qa.passed=false로 기록. 나머지 관찰과 구도로 확인이 어려운 하의는 기록에 명시. 세 세계 일상 계획 검사,21개 WebP 크기·디코딩, 원본·실제 지시문·참고 원본 및768×1152 발송본 해시 확인. 기존 그림·화풍 보존.

## 2026-11-10 · gpt · 공손찬 api25 — 세계 그림 1·3·1과 일상컷 열여덟 등록
- 사용자 「공손찬 작업해줘」 → 「1,3,1」: 무협 우리 1 · 판타지 GPT 1 · 메카 우리 1. 옷 자유는 무협 4 호박색 아세테이트 원반 · 판타지 6 바르젤로 자수 · 메카 6 실크 오토만. 선택 뒤 일상컷18장 생성, 안전 거절5회는 같은 지시문 재요청으로 모두 통과해 노출 단계 변경 없음. 그림30 · 호출35 · 출력10,290토큰. 선택 세계3+일상18 및 기록/계획24개를 사용자 「올려줘」 승인으로 그림 저장소 082b1da에 게시.
- 검수: 선택 세계 그림의 창끝 잘림과 무협 깃발 두 글자를 보존. 일상 무협2 의상·3 프레이밍·5 손 좌우, 판타지6 손 좌우와 얼굴 방향, 메카1 안내판 글자·2 부채 자세와 몸 방향·4와5 손 좌우·6 신발 변형을 qa.passed=false로 기록. 세 세계 계획 검사, PNG/WebP21개 크기·디코딩·원본 해시와 선택참고 해시 확인 통과.

## 2026-11-10 · gpt · 황충 api25 — 세계 그림 2·3·2와 일상컷 열여덟 등록
- 사용자 「황충 작업해줘」 → 「올려줘」 → 시트 다시 표시 후 「2,3,2」: 무협 우리 설계 2 · 판타지 GPT 1 · 메카 우리 설계 2 선택. 선택 뒤 일상컷18장까지 만든 뒤 올리겠다고 안내한 요청 범위에서 게시. 옷 자유는 무협 5 피케 플레이수트 · 판타지 6 스페이스다이 니트 · 메카 5 다마스크 큐롯 점프수트. Outfit 줄만 변경했고, 판타지 자유6은 같은 글 두 번 안전 거절 뒤 skin_exposure 한 줄만 moderate로 낮춤. 세계 판타지3·메카2, 일상 무협1·판타지3은 같은 지시문 한 번 재시도로 생성. 그림30 · 호출36 · 안전 거절6 · 출력10,290토큰. 선택 그림21장·기록/계획24개를 그림 저장소 d5c4601에 게시.
- 검수: 선택 메카 세계2의 활 상단 잘림과 복부 개방·다른 부위 장갑 유지 차이 보존. 일상 무협2·5의 배경 글자, 무협4·판타지5·6·메카1·4의 넓어진 구도, 메카6의 바롱 셔츠 형태 변형을 qa.passed=false로 기록. 세 세계 계획 검사,21개 WebP 크기·디코딩, 원본·실제 지시문·참고 원본 및768×1152 발송본 해시 확인. 기존 화풍·그림 보존.

## 2026-11-10 · claude · 설계표 — 눈 크기 · 눈꼬리가 세계별 눈 모양과 부딪친 자리 고침(장수 169 · 자리 228)
- 사용자 「1. 크고 둥근 눈으로. 2. 삼국지 설계표도 다 수정해줘」 — 화풍공방 검토에서 문앙 무협이 「smaller, narrower eyes than usual anime proportion — large round eyes」 로 나가는 모순을 찾았다(장수 공통 eye_size small + 무협 눈 모양 round_large)
- `data/sam-design.json` — 모양을 살리고 그 세계 look.worlds.<세계>.face 에만 맞춤: small+round_large → large, small+almond_wide → medium, large+가는 · 봉황 · 홑꺼풀 긴 눈 → medium, 처짐+가는 · 봉황 · 고양이 눈 → up, 올라감+처진 눈 → down. 장수마다 look.eye_note 에 고친 자리
- `tools/sam-design.py` fix_eye_clash — 자동 설계에도 같은 규칙. `tests/look-spec.cjs` — 부딪침 없음 · 문앙 무협 큰 눈

## 2026-11-10 · gpt · 조인 api25 — 세계 그림 1·4·3와 일상컷 열여덟 등록
- 사용자 「조인 작업해줘」 → 「1,4,3」: 무협 우리 설계 1 · 판타지 GPT 2 · 메카 GPT 1 선택. 옷 자유는 무협 4 블리스터 자카드 · 판타지 4 바틱 코튼 · 메카 3 데보레 벨벳 점프수트, Outfit 줄만 변경. 일상 판타지 1·3·5·6과 메카 4는 안전 거절 뒤 노출만 moderate로 낮춤. 무협 6은 bold·moderate·low 각각 두 번 거절돼 계획기로 그 한 칸만 다시 짰고, 새 계획 low에서 같은 지시문 한 번 재시도로 생성. 원래 계획과 모든 거절 기록 보존. 그림 30 · 호출 52 · 안전 거절 22 · 출력 10,290토큰. 선택 그림 21장·기록/계획 24개를 사용자 「올려줘.」 승인으로 그림 저장소 7435d8f에 게시.
- 검수: 선택 무협 세계 1의 경장→중갑 해석 및 방패 일부 잘림을 보존. 무협 일상 2·5와 메카 일상 1의 배경 글자, 판타지 일상 2의 잠옷 셔츠→로브 해석, 메카 일상 3의 배경 낙타·6의 스포츠 크롭 비키니→삼각 상의 변형을 qa.passed=false로 기록. 세계 셋 일상 계획 검사, 원본·참고 그림·발송본 해시 및 21개 WebP 크기·디코딩 확인.

## 2026-11-10 · gpt · 노숙 api25 — 세계 그림 3·4·3와 일상컷 열여덟 등록
- 사용자 「노숙 작업해줘」 → 「3,4,3」: 세 세계 모두 GPT 자유 설계. 옷 자유는 무협 6 럭비 스트라이프 · 판타지 6 인타르시아 니트 · 메카 3 트라푼토 퀼팅 원피스. 무협 세계 3은 서버 오류·안전 거절 뒤 노출만 moderate로 낮춘 별도 지시문으로 생성(원본과 거절 이력 보존). 일상컷은 모두 bold, 판타지 1은 같은 지시문 한 번 재시도로 통과. 그림 30 · 호출 34 · 안전 거절 3 · 서버 오류 1 · 출력 10,290토큰. 선택된 그림 21장·기록/계획 24개를 사용자 「올려줘」 승인으로 그림 저장소 2c57abb에 게시.
- 검수: 무협 일상 2의 홈웨어 해석, 판타지 일상 1의 배경 말·3의 등불 글자 및 목선 변형, 메카 일상 3의 배경 글자를 qa.passed=false로 기록. 선택한 무협 세계 3의 보통 설정보다 강한 트임도 기존 검수 기록에 보존. 세계 셋 일상 계획 검사 및 21개 WebP·18개 일상 PNG 크기/디코딩·원본과 참고 그림 해시 확인 통과.

## 2026-11-10 · claude · 옛 화풍 넷 — 문장 바꾸기 전 · 후 비교를 적었다
- 사용자 「화풍 문장 바꾸기전이랑 후도 비교해줘」 — 같은 틀(칸 꼴 · 2.6 · 문앙)에 옛 열쇠 넷으로 열두 장을 더 그려 비교(올리지 않음). `docs/STYLE_LAB.md` 「바꾸기 전 · 후」 — 옛 글은 후광 · 꽃잎 · 반짝임이 많고 밝다, 얼굴은 크게 안 바뀐다

## 2026-11-10 · claude · 옛 화풍 넷을 다듬은 기준으로 새로 썼다 — 일본 유화풍 · 2.3D · 일본 가챠 애니 광택 · 하이키 유화
- 사용자 「응 1~4번 넷 가져와서 이것도 만들어줘」 — `kv_jp_paint` → `semi_paint_jp`, `kv_kmmo_23d` → `illus_23d`, `kv_anime_gloss` → `anime_gloss_jp`, `kr_promo_hikey_oil` → `oil_hikey`. 화풍 문단(전체 방향 + 얼굴과 채색) · 빛 따로 · 나라 말은 살렸다 · 2.6 · 칸 꼴. 옛 열쇠는 그대로
- 문앙 세 세계를 한 장씩(12장) 그려 화풍 비교 묶음 `2026-11-10` 에 더했다(이제 화풍 열). `docs/STYLE_LAB.md` 에 표 · 본 느낌

## 2026-11-10 · claude · 새 화풍 열에서 넷을 뺐다 — 수채 · 과슈 · 레트로 셀 · 수묵 담채
- 사용자 「아까 10개 보내준거에서 4,5,9,10 은 빼자」 — `watercolor` · `gouache` · `retro_cel` · `ink_color` 를 `data/style.json` 과 화풍 비교 묶음 `2026-11-10`(목록 · 그림 12장 + 썸네일)에서 뺐다. 남은 여섯: `semi_smooth` · `semi_oil_classic` · `anime_brush` · `styl3d` · `anime_matte` · `semi_impasto`
- `docs/STYLE_LAB.md` 에 뺀 내용과 나라 이름 시험(애니 계열 — Japanese / Korean / 없음, 얼굴에 주로 먹힌다) 결과를 적었다. 화풍 글에는 아직 안 넣음

## 2026-11-10 · claude · 새 화풍 열 — 다듬은 기준으로 쓰고 문앙 세계 그림 비교
- 사용자 「지금 화풍키들은 그대로두고 … 좀 새롭게 만들어볼까? 안써본 느낌도 더해보고」 → 「화풍 더 추가해서 10개정도로 맞추고 세계그림만 만들어보자. 모델은 2.6으로」 — data/style.json 에 새 열쇠 열(semi_smooth 주력 후보 · semi_oil_classic · anime_brush · watercolor · gouache · styl3d · anime_matte · semi_impasto · retro_cel · ink_color). 화풍 문단은 「전체 방향 + 얼굴과 채색」, 빛 · 광택은 worldLight · casualLight 로 따로. 옛 열쇠 · 지시문은 그대로.
- 문앙 세 세계를 2.6 으로 한 장씩(서른 장 · 막힘 없음 · 출력 33,960 토큰) — 화풍 비교 묶음 2026-11-10(세계 그림만), 그림 저장소 afd3623.
- tests/prompt-v2.cjs 칸 꼴 화풍 목록에 새 열. docs/STYLE_LAB.md 「새로 쓴 화풍 열」.

## 2026-11-10 · claude · 화풍 표시 이름 — 얼굴 · 형태 + 채색 — 빛 · 광택 꼴로
- 사용자 「응 적어주고 표시 이름부터 정리해줘」 — data/style.json 화풍 열다섯의 name 을 「얼굴 · 형태 + 채색 — 빛 · 광택 (장르 · 옛 이름)」 꼴로(예: kv_kmmo_lock 「반실사 매끄러운 페인팅 — 절제된 광택 (한국 MMORPG 기준 판)」). 화풍 문단에 적힌 말대로 분류했다. 열쇠 · 지시문은 그대로(표시 이름만), 구조판 셋은 그대로.
- docs/STYLE_LAB.md 「화풍 글 쓰는 법 · 이름 붙이는 법」 — 분류 이름과 생성 문장은 따로, 화풍 문단 틀(전체 방향 · 얼굴과 채색 · 세부 특징), 채색 낱말 표, 새 · 옛 이름 표, 이름과 글이 어긋난 곳(일본 유화풍엔 유화가 없다 · 하이키 둘은 세계 그림에 하이키 말이 없다 · 회화적 3D 는 모호), 작업 방식, 남은 일.

## 2026-11-10 · claude · 칸 꼴 정리판 — 짧은 판 화풍 열셋을 다섯 칸으로
- 사용자 「화풍비교 전에 kv 꼴에 맞춰서 줄꼴 문장들 좀 옮기자. 지금 정리가 너무 안되어 있다」 → 「문구도 다 정리하자 … api25는 안건드리는게 맞아」 → 「응 이 틀로 진행해줘」.
- lib/prompt-spec.js SECTIONS · lib/prompt-sam.js sectionsOn · buildWorldSections · buildCasualSections, data/style.json 꼭대기 sections: true — 짧은 판이던 화풍 열셋(줄 꼴 일곱 · kv 꼴 여섯)이 세계 그림 다섯 칸(화풍 · 인물 · 의상과 장비 · 장면 · 제약) · 일상컷 네 칸(지킬 것 · 바꿀 것 · 장면 · 제약)으로. 겹친 문장 하나로 · 금지 나열은 긍정문 · 제약은 끝 칸. 일상컷에 몸 지키는 줄(팔 둘 다리 둘 · 손 연결 · 틀 밖으로 이어짐) · 「자세와 카메라는 장면 글에서」 되살림.
- api25 · kr_mmorpg_26(2.5 글) · 구조판은 그대로(검사: api25 지시문 같음). 옛 짧은 판 조립부는 남김(sections: false 면 되돌아감).
- 얼굴 · 머리는 우선 세 세계 같게(SECTIONS.faceWorld = samguk) — 문앙 화풍 비교 뒤 푼다.
- 검사 tests/prompt-v2.cjs(칸 꼴 세계 그림 480장 · 일상컷 12장, 옛 꼴 검사는 sections 를 끄고) · tests/screen.cjs. prompt-spec ?v=28 · prompt-sam ?v=26. IMAGE_RULES 1절 · docs/STYLE_LAB.md.

## 2026-11-10 · claude · 네 칸 정리판 — 할 일 적어 둠
- docs/STYLE_LAB.md 「네 칸 정리판 — 진행 중」: 줄 꼴을 칸으로 묶고 문구를 정리하는 새 꼴을 만든다(api25 는 그대로). 잊지 말 것 — 정리판은 우선 세 세계 같은 얼굴, 문앙 화풍 비교 뒤 세계별 얼굴로 푼다(사용자 「근데 또 까먹을 수도 있어」).

## 2026-11-10 · claude · 화풍 시험 기록 — 2.5 ↔ 2.6 얼굴 · 마감 · 채색
- 사용자 「응 적어줘」 — docs/STYLE_LAB.md 끝에 「2.5 ↔ 2.6 비교 시험」 절: 같은 지시문의 모델 취향 차이, 2.6 을 2.5 색감으로 맞추는 지렛대는 발광 선(색 이름이 아니다 — 문앙 메카 수치 표와 바꾼 문구), 적용은 하지 않음, 가려내지 못한 것(일상컷 팔다리 결함 · 세션 대 API). 코드 · 화풍 글은 그대로.

## 2026-11-10 · claude · 새 기본 화풍 kr_mmorpg_26 — 2.6 도 2.5 지시문으로
- 사용자 「2.6 프롬포트를 2.5로 바꿔주고, 새로운 키로 하나 등록해줘. 기본화풍으로 지정해주고. 느낌이 2.6초기보다는 좋아진 느낌이야」 — data/style.json 에 kr_mmorpg_26(한국 MMORPG 프로모 · 2.6(2.5 글)) v1: api25 v1 의 글 · legacy25 그대로, model 만 gpt-image-2.6-sunburst. default mmorpg_cg → kr_mmorpg_26. 기본으로 지은 세계 그림 지시문이 api25 와 글자까지 같다(93/93).
- tools/prompt-pack.cjs — legacy25 판은 세계 그림 · 일상컷 모두 영문 그대로(<자리>-gpt.md = <자리>-prompt.txt).
- 검사: tests/prompt-v2.cjs(기본 열쇠 · 짧은 판 검사는 mmorpg_cg 를 기본으로 둔 사본으로) · tests/casual-plan.cjs(legacy25 일상컷 — 화풍 글 그대로 · 참고 고정 줄 없음) · tests/prompt-gpt.cjs. IMAGE_RULES 1절 기본 화풍 줄.
- 근거 시험(올리지 않음): 장료 무협 · 문앙 메카를 2.5 지시문 그대로 2.6 에 — 짧은 판보다 광택 · 채도가 줄고 2.5 에 가까움, 얼굴 · 몸은 2.6 이 여전히 세다. complexity low 는 얼굴만 조금 부드럽게.

## 2026-11-10 · gpt · 문앙 MMORPG CG — 새 세계컷 4·4·4와 일상컷 열여덟
- 기존 시트를 쓰지 않고 새 세계 후보 12장 생성 후 사용자 「4,4,4」 선택 — 세 세계 모두 GPT 자유 설계 2. 선택 세계컷 3장과 일상컷 18장을 새 mmorpg_cg 자리로 더하고 기존 kr_mmorpg · api25 그림은 보존. 일상컷은 계획기로 세계끼리 겹침 없이 구성하고 자유 의상은 세계마다 한 장씩 기존 목록 밖으로 설계.
- 안전 필터: 삼국시대 일상 1은 bold 두 번 거절 뒤 moderate 성공, 메카 일상 2는 같은 지시문 한 번 재시도로 성공. 성공한 그림은 노출 검수를 이유로 재생성하지 않음. 구도·프레이밍·장신구 이월, 메카 일상 2 찜질복→수건 차림, 메카 일상 6 배경 말은 검수 기록에 남김. 21장 크기·디코딩·참고 그림 해시와 세 세계 계획 검사 통과.

## 2026-11-10 · claude · 여몽 설계 확정
- data/sam-design.json — 사용자 「확정으로 올려줘」(api25 그림을 보고) — 여몽 designed draft → hand(`sam-design.py approve`).

## 2026-11-10 · claude · 여몽 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「여몽 만들어줘」 → 「1,2,2」 — 세 세계 모두 우리 설계. 옷 자유: 무협 3 잎 무늬 가죽 비스티에 · 판타지 6 학자풍 멜빵 미니 · 메카 4 코발트 네오프렌 비스티에 원피스. 노출 낮춤: 무협 일상 5 moderate. 그림 30 · 호출 35 · 막힘 5 · 출력 10,290 토큰. 그림 저장소 7980806.

## 2026-11-10 · claude · 무기 잘림은 다시 그리기 사유가 아니다
- 사용자 「삼국지 쪽에 무기 잘리는걸로는 이미지 재생성 안하게해줘」 — docs/IMAGE_AUTOMATION.md 4절 다시 그리기 여섯 가지에서 「무기 · 손에 든 물건이 끊김 · 꺾임 · 몸 뒤로 지나감」 을 빼 다섯 가지로, 무기가 끊기거나 꺾이거나 몸 뒤로 지나가거나 틀 밖으로 잘려도 기록 qa 에만 적고 그대로 올린다. 6절 금지 줄도 다섯 가지로. api25 스킬에도 「다시 뽑지 않는다 — 알리기만」. 지시문의 「한 자루로 이어진 무기」 줄은 그대로.

## 2026-11-10 · claude · 짧은 판 세계 그림 — 무기의 세계 꼴 설명까지
- 사용자 「응 그것도 같이 고쳐줘」 — lib/prompt-sam.js buildWorldShort(생성기의 짧은 판 우리 설계)도 SIGNATURE ITEM 을 ':' 앞에서 잘라 판타지 룬 · 마법 빛, 메카 에너지 날 · 발광 코어 설명이 빠졌다. 이제 She holds 줄에 설명까지. 판타지 무기 설명이 60낱말쯤 늘어 tests/prompt-v2.cjs 짧은 판 낱말 한도 700 → 780(넘던 것 3,348장 중 6장, 714낱말까지), 판타지 룬 · 메카 에너지 날 검사 더함. prompt-sam ?v=25.

## 2026-11-10 · claude · GPT 설계 주문 — 무기의 세계 꼴 설명(룬 · 빛 · 에너지 날)까지
- 사용자 「삼국지 쪽에서 gpt 설계쪽에는 무기가 중세나 메카로 넘어가면 룬이나 빔 효과가 없어지는거 같아」 — lib/prompt-sam.js buildWorldFree 가 SIGNATURE ITEM 의 세계 꼴을 ':' 앞에서 잘라 「reimagined as a Western high-fantasy version … same silhouette」 만 남겼다. 이제 뒤 설명(판타지: 미스릴 · 새긴 룬 · 날과 룬을 따라 도는 마법 빛 · 보석 받침, 메카: 패널 선 · 에미터 · 에너지 날 · 플라스마 날 · 발광 코어)까지 Weapon 줄에. 검사 tests/prompt-v2.cjs, api25 스킬 fixed 칸 설명. prompt-sam ?v=24. 짧은 판 세계 그림(buildWorldShort)도 같은 자르기가 있다 — 사용자에게 물음.

## 2026-11-09 · gpt · 법정 api25 — 세계 그림 1·3·2와 일상컷 열여덟 등록
- 사용자 「법정 작업해줘」 → 옛 working 잠금을 「응 정리해줘」 승인으로 release하고 새 작업 → 「1,3,2」: 무협 우리 1 · 판타지 GPT 자유 설계 1 · 메카 우리 2. 옷 자유는 무협 5 코듀로이 점프수트 · 판타지 6 히비스커스 기퓌르 · 메카 3 레진 칼라 코발트 새틴. 일상컷은 모두 과감 노출, 메카 일상 4는 같은 지시문 한 번 재시도로 통과. 그림 30 · 호출 31 · 막힘 1 · 출력 10,290토큰. 선택된 그림 21장·기록/계획 24개를 사용자 「올려줘」 및 「1,3,2 올려주니」 승인으로 그림 저장소 e33dfa8에 게시.
- 검수: 신발 로고·배경 글자·갈매기·지도 펼침·머리 방향 차이를 해당 기록 qa.passed=false로 보존. 세계 셋의 일상 계획 검사와 21개 WebP·18개 일상 PNG 크기/디코딩·원본 및 참고 그림 해시 확인 통과.

## 2026-11-09 · gpt · 곽가 api25 — 세계 그림 4·4·3과 일상컷 열여덟 등록
- 사용자 「곽가 작업해줘」 → 「4,4,3」: 무협 GPT 설계 2 · 판타지 GPT 설계 2 · 메카 GPT 설계 1. 옷 자유는 무협 바스켓 리본 새틴 · 판타지 옴브레 드로스트링 실크 · 메카 와플 니트 폴로. 판타지 일상 6은 bold 두 번 거절 뒤 moderate로 생성. 그림 30 · 호출 34 · 막힘 4 · 출력 10,290토큰. 선택된 그림 21장과 기록/계획 24개를 사용자 「응 업로드해줘」 승인으로 그림 저장소 c6a9b92에 게시.
- 검수 기록: 무협 일상 2 배경 글자·4 시선, 판타지 일상 3 배경 말·6 얼굴 방향, 메카 일상 2 풀오버 변형·3 간판 글자와 얼굴 방향·4 서예 글자를 qa.passed=false로 보존. 원본 PNG와 API 시도 기록 보존, 세 세계 일상 계획 및 크기·원본 해시 검사를 수행.

## 2026-11-09 · gpt · 마초 api25 — 세계 그림 1·2·4와 일상컷 열여덟 등록
- 사용자 「마초 작업해줘」 → 「1,2,4」: 무협 우리 1 · 판타지 우리 2 · 메카 GPT 자유 설계 2. 옷 자유는 무협 6 셔닐 태피스트리 · 판타지 5 무아레 태피터 · 메카 3 카피즈 조개 모자이크. 메카 일상 4는 안전 필터 거절 후 moderate로 통과. 세계 후보 당시 지침에 따른 동일 지시문 QA 재시도 8장 포함 그림 38 · 호출 44 · 막힘 6 · 출력 13,034토큰. 재시도 원본과 기록 보존. 선택된 그림 21장·기록/계획 24개를 사용자 「업로드해줘」 승인으로 그림 저장소 d17620c에 게시.
- 검수 기록: 무협 일상 1의 자세, 판타지 일상 2의 찜질복 차이·5의 고개 방향·6의 배경 한자, 메카 일상 5의 참고 팔레트 이월은 qa.passed=false. 선택된 무협·판타지 세계 그림의 창끝 잘림도 기록에 보존. 메카 일상 3의 윙크는 계획과 일치. 세 세계 일상 계획 검사 및 21개 WebP/18개 일상 PNG 크기·디코딩·참고 그림 해시 검사 통과.

## 2026-11-09 · gpt · 문앙 api25 — 세계 그림 셋 · 일상컷 열여덟 등록
- 사용자 「문앙 작업해줘」 → 「2,3,2」: 무협 우리 2 · 판타지 GPT 설계 1 · 메카 우리 2. 세 세계 후보 2는 편검 끝 잘림으로 같은 지시문을 한 번 재생성(원본 보존). 옷 자유는 무협 실크 파유 볼레로 · 판타지 이카트 코튼 · 메카 페이턴트 크로커. 일상컷 18장은 모두 과감 노출, 거절 없음. 무협 일상 1·2·3 배경 글자와 메카 일상 6 배경 말은 qa.passed=false로 기록. 그림 33 · 호출 34 · 막힘 1 · 출력 11,319 토큰. 사용자 「응 올려줘」 승인 후 그림 저장소 5e221d2에 등록.

## 2026-11-09 · gpt · 원소 api25 — 세계 그림 셋 · 일상컷 열여덟 등록
- 사용자 「원소 작업해줘」 → 「1,3,1」: 무협 우리 1 · 판타지 GPT 설계 1 · 메카 우리 1. 옷 자유는 무협 아일렛 코튼 · 판타지 턱시도 빕 홀터 · 메카 수타슈 브레이드. 무협·판타지 일상 1은 보통, 메카 일상 1은 적게 노출로 통과. 무협 일상 2의 깃발 글자와 5의 서예 글자는 qa.passed=false로 기록. 그림 30 · 호출 39 · 막힘 9 · 출력 10,290 토큰. 사용자 「업로드 해줘」 승인 후 그림 저장소 ee3e89c에 등록.

## 2026-11-09 · gpt · 방통 api25 — 세계 그림 셋 · 일상컷 열여덟 등록
- 사용자 「방통 만들어줘」 → 「4,4,4」: 세 세계 모두 GPT 설계 2. 옷 자유는 무협 네오프렌 무대복 · 판타지 스모킹 깅엄 · 메카 레이저컷 펠트. 판타지 일상 2·3은 보통 노출로 통과. 메카 우리 설계 1 후보는 부채 잘림으로 같은 지시문 한 번 재생성(앞 원본 보존, 선택 안 함). 무협 일상 1의 작은 배경 말은 qa.passed=false로 기록. 그림 31 · 호출 42 · 막힘 11 · 출력 10,633 토큰. 사용자 「업로드해줘」 승인 후 그림 저장소 1b03ddd에 등록.

## 2026-11-09 · gpt · 육손 api25 — 세계 그림 2·4·2와 일상컷 열여덟 등록
- 사용자 「2.5api 육손 작업해줘」 → 「2,4,2」: 무협 우리 설계 2 · 판타지 GPT 자유 설계 2(후보 4) · 메카 우리 설계 2. 옷 자유: 무협 3 스쿠버 원단 · 판타지 3 아바카 섬유 · 메카 5 시어서커. 무협 일상 2·5와 판타지 일상 1은 안전 필터 거절 후 moderate로 생성. 그림 30 · 호출 39 · 출력 10,290토큰. 선택된 그림 21장·기록 24개를 사용자 「업로드해줘」 승인으로 그림 저장소 93d5940에 게시.
- 검수 기록: 무협 일상 1·6, 판타지 일상 2·4·5·6, 메카 일상 4의 표정·자세·배경·구도 차이를 qa.passed=false로 보존. 메카 세계 그림의 전통 깃발 장식도 기존 검수 기록에 남김. 세 세계 일상 계획 검사와 PNG·WebP 크기/디코딩·원본/참고 그림 해시 확인 통과.

## 2026-11-09 · claude · 동탁 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「동탁 작업해줘」 → 「3,1,1」 — 무협 Claude 가 쓴 GPT 설계(술잔 · 보석 포도 구슬 봉황관 · 연회 옥좌), 판타지 · 메카 우리 설계. 옷 자유: 무협 4 표범 무늬 랩 보디수트 · 판타지 4 마라부 깃털 볼레로 · 메카 5 진주 줄 등 파인 벨벳 홀터. 메카 일상 1 적게 노출. 무협 일상 1 은 란제리 두 계획이 적게까지 막혀 「3으로 해줘」 — tools/casual-plan.cjs --required roleplay 로 노출 갈래를 역할극(오피스룩)으로. 그림 30 · 호출 50 · 출력 10,290 토큰. 그림 저장소 987b0f4.

## 2026-11-09 · claude · 사마의 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「사마의 만들어줘」 → 「3,3,4」 — 세 세계 모두 GPT 설계(Claude 작성): 무협 늑대 이빨 소매단 · 판타지 늑대 턱 깃 · 메카 늑대 머리 드론(노출 moderate). 옷 자유: 무협 6 수묵 실크 비스티에 · 판타지 6 벨벳 리본 밴도 · 메카 3 금빛 플리세. 노출 낮춤: 판타지 4 · 메카 2 moderate, 무협 1 · 메카 5 low. 그림 30 · 호출 49 · 막힘 19 · 출력 10,290 토큰. 그림 저장소 0a6d317.

## 2026-11-09 · gpt · 장합 api25 — 세계 그림 셋 · 일상컷 열여덟 등록
- 사용자 「2.5api로 장합 작업해줘」 → 「1,2,1」: 무협 우리 1 · 판타지 우리 2 · 메카 우리 1. 옷 자유는 무협 코르크 리조트 · 판타지 테리클로스 캐버나 롬퍼 · 메카 시보리 리조트. 무협 일상 4 · 판타지 일상 1은 보통 노출로 통과. 무협 일상 6은 계획과 자세가 달라 qa.passed=false로 기록. 그림 30 · 호출 38 · 출력 10,290 토큰. 그림 저장소 b9dc258. 사용자 「업로드 승인할게」로 게시 승인.

## 2026-11-09 · claude · 능통 설계 확정
- data/sam-design.json — 사용자 「응 올려줘」(api25 그림을 보고) — 능통 designed draft → hand(`sam-design.py approve`).

## 2026-11-09 · claude · 능통 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「능통 2.5로 작업해줘」 → 「2,1,1」 — 세 세계 모두 우리 설계. 옷 자유: 무협 3 낙하산 나일론 홀터 · 판타지 3 시보리 실크 홀터 · 메카 5 옆 끈 스웨이드. 노출 낮춘 칸 없음. 그림 30 · 호출 35 · 막힘 5 · 출력 10,290 토큰. 그림 저장소 84d36ec.

## 2026-11-09 · claude · 관우 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「관우 2.5로 만들어줘」 → 「2,1,2」 — 세 세계 모두 우리 설계(GPT 설계 판타지 3 은 두 번 막혀 노출 문장만 보통으로 — 고르진 않음). 옷 자유: 무협 3 리본 랩 탑 · 판타지 4 볼링 셔츠 · 메카 6 플라이트 슈트. 그림 30 · 호출 35 · 출력 10,290 토큰. 그림 저장소 a5a7ca2.

## 2026-11-09 · gpt · 손권 MMORPG CG — 선택 세계컷 3·4·3과 일상컷 열여덟 등록
- data/img.json — 생성기로 등록한 손권 mmorpg_cg 세계컷 3장과 일상컷 18장을 더했다. 기존 화풍 그림은 보존했다.
- 그림 저장소 sam-atelier-img — 선택한 GPT 설계 세계컷과 세계별 일상컷 6장씩, 프롬프트·참고 이미지 해시·검수·계획 기록을 함께 반영했다. 삼국 일상2는 눈색 불일치로 같은 지시문을 한 번 재시도했고, 노출을 이유로 생성된 그림을 재생성하지 않았다. 이미지 커밋 79ec633.

## 2026-11-09 · claude · 여포 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「여포 2.5 api로 작업해줘」 → 「다 다시 만들어줘」(세계 그림 둘째 판) → 「3,1,1」 — 무협 GPT 설계 1(Claude 작성, 호랑이 머리 견갑 · 꿩깃) · 판타지 · 메카 우리 설계 1. 옷 자유: 무협 4 종이접기 주름 세일천 비스티에 · 판타지 4 라피아 · 개오지 조개 · 메카 3 빈티지 볼링 셔츠. 노출 moderate: 판타지 일상 6 · 메카 일상 1. 그림 42 · 호출 54 · 막힘 12 · 출력 14,406 토큰. 그림 저장소 98dffc6.

## 2026-11-09 · claude · 주유 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「주유 2.5 작업해줘」 → 「2,1,2」 — 세 세계 모두 우리 설계. 옷 자유: 무협 6 땡땡이 튤 · 판타지 5 장미 코르사주 밴도 · 메카 5 새틴 카고. 메카 일상 5 비석에 「長坂橋」 글자 — 사용자 「올려줘」 로 그대로. 그림 30 · 호출 32 · 출력 10,290 토큰. 그림 저장소 5f813f9.

## 2026-11-09 · claude · 제갈량 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「제갈량 2.5 만들어줘」 → 멈춘 잠금(sam-zhuge-new-20261108) 「정리하고 진행해줘」 로 풀고 → 「1,3,2」 — 무협 · 메카 우리 설계, 판타지 Claude 가 쓴 GPT 설계(학 깃털 깃 마법사 로브 · 천문대). 옷 자유: 무협 3 앞뒤 뒤집은 블레이저 원피스 · 판타지 4 크롭 패딩 · 메카 3 패치워크 홀터. 그림 30 · 호출 35 · 출력 10,290 토큰. 그림 저장소 5ba2928.

## 2026-11-09 · claude · 순욱 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「순욱 2.5 만들어줘」 → 「1,1,1」 — 세 세계 모두 우리 설계(GPT 설계 무협 3 은 두 번 막혀 설계 글의 노출 문장만 보통으로 낮췄다 — 고르진 않음). 옷 자유: 무협 4 데님 코르셋 · 판타지 5 비즈 브라렛 · 메카 6 벨루어 트랙. 판타지 일상 2 보통 노출. 그림 30 · 호출 35 · 출력 10,290 토큰. 그림 저장소 ba3a1e6.

## 2026-11-09 · claude · 초선 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「초선 2.5 만들어줘」 → 「1,2,1」 — 세 세계 모두 우리 설계(GPT 설계 주문은 이제 피부색 고정). 옷 자유: 무협 3 요트클럽 선장 재킷 · 판타지 6 압화 오간자 홀터 · 메카 3 리젠시 엠파이어 미니. 무협 일상 1 보통 노출. 그림 30 · 호출 36 · 출력 10,290 토큰. 그림 저장소 29df17d.

## 2026-11-09 · claude · 감녕 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「감녕 2.5 만들어줘」 → 피부 golden_tan → warm_beige → honey_tan 으로 우리 설계 1·2 를 두 번 다시 뽑고 「1,1,2」 — 세 세계 모두 우리 설계. 옷 자유: 무협 3 부클레 크롭 재킷 · 판타지 5 시어링 항공 재킷 패션위크 · 메카 3 은빛 망사 크롭. 메카 일상 4 보통 노출, 메카 일상 1 은 적게까지 막혀 그 칸만 다시 짬(지하철역 새틴 → 다이너 오픈 셔츠). 그림 42 · 호출 56 · 출력 14,406 토큰. 그림 저장소 7c07fe0.

## 2026-11-09 · claude · GPT 설계 주문 — 피부색도 우리 설계값
- 사용자(감녕) 「gpt도 피부색은 설계값 따르도록 바꿔줘」 — lib/prompt-spec.js WORLD_FREE.skin("Skin tone (fixed — ours): {skin}. Keep exactly this skin tone.") · free · second 문구에 피부색, lib/prompt-sam.js buildWorldFree 가 설계 look.face.skin_tone 을 FACE_DESIGN 영어로 넣는다(삼국지만). 검사 tests/prompt-v2.cjs 설계 주문에 피부색 줄. IMAGE_RULES 1절 · api25 스킬 fixed 칸에 피부색. prompt-spec ?v=27 · prompt-sam ?v=23.

## 2026-11-09 · claude · 피부 어휘 honey_tan 추가 · 감녕 꿀빛 피부로
- 사용자 「태닝이랑 중간색이 있을까?」 → 「honey tan으로」 — lib/prompt-spec.js skin_tone 에 honey_tan(햇볕에 살짝 그을린 꿀빛 피부, "light honey-tan skin")을 olive 와 golden_tan 사이에. 감녕 skin_tone warm_beige → honey_tan. prompt-spec ?v=26.

## 2026-11-09 · claude · 감녕 피부 — 황금빛 태닝에서 따뜻한 베이지로
- 사용자 「우리쪽 설계를 지금보다 연한색이었음 해」 — data/sam-design.json 감녕 look.face.skin_tone golden_tan → warm_beige(한 단계 연하게).

## 2026-11-09 · claude · 조운 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「조운 2.5 만들어줘」 → 「2,3,3」 — 세계 그림 무협 2 우리 설계, 판타지 · 메카 Claude 가 쓴 GPT 설계(창날 깃 날개 · 접히는 가슴 가드 기사 판금). 옷 자유: 무협 4 등 트인 케이블 니트 · 판타지 6 실크 스카프 홀터 · 메카 5 지뢰계. 막힌 셋은 같은 지시문 한 번 더로 통과. 그림 30 · 호출 33 · 출력 10,290 토큰. 그림 저장소 7addadf.

## 2026-11-09 · claude · 손권 · 장료 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟씩
- 손권: 사용자 「손권 2.5로 뽑아줘」 → 「2,1,4」 — 세계 그림 무협 2 · 판타지 1 우리 설계, 메카 Claude 가 쓴 GPT 설계(물결 판 고리 · 함교). 옷 자유: 무협 3 진주 쿠튀르 · 판타지 5 투명 비닐 트렌치 · 메카 4 핀스트라이프 조끼. 그림 30 · 호출 31 · 출력 10,290 토큰. 그림 저장소 0a04829.
- 장료: 사용자 「장료 2.5로 뽑아줘」 → 「2,1,3」 — 세계 그림 무협 2 · 판타지 1 우리 설계, 메카 Claude 가 쓴 GPT 설계(초승달 추진 지느러미 · 발사 레일). 옷 자유: 무협 3 가든파티 · 판타지 3 해파리 쿠튀르 · 메카 6 다크 아카데미아. 그림 30 · 호출 33 · 출력 10,290 토큰. 그림 저장소 915a75a.
- 두 장수 모두 막힌 칸은 같은 지시문 한 번 더로 통과 — 노출을 낮춘 칸 없음.

## 2026-11-09 · claude · 유비 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「유비 2.5로 뽑아줘」 → 「1,1,4」 — 세계 그림 무협 · 판타지 우리 설계 1, 메카 Claude 가 쓴 GPT 설계(판 코트 · 옥 장식 끝단). 일상컷 여섯 장씩(옷 자유: 무협 4 금 체인메일 홀터 · 판타지 3 코티지코어 · 메카 4 밀리터리 크롭 — 조조와 안 겹치게). 판타지 일상 1(가터풍)은 과감 · 보통 · 적게 모두 막혀 그 칸만 다시 짜(노래방 · 민속 자수 코르셋) 과감에서 통과, 막힌 시도는 기록 replanned_from. 그림 30 · 호출 38 · 출력 10,290 토큰, 일상 입력 44,056(768 참고 그림). 그림 저장소 b395975.

## 2026-11-09 · claude · 참고 그림 768×1152 로 줄여 보내기 — 기본값
- 사용자 「응 참고 그림 줄이기 한 장 시험해줘」 → 「응 768로 기본값 넣어줘」 — 조조 무협 일상 1 같은 지시문: 원본 참고 그림 입력 3,122 → 768×1152 2,450(−22%), 얼굴 · 화풍 같음. tools/api-draw.cjs casual 이 참고 그림을 768×1152 로 줄여 보낸다(--ref-size 0 이면 원본, 기록 generation.ref_sent), API 생성 탭(lib/api-run.js)도 보내기 전 브라우저에서 줄인다. 스킬 · 검사 고침. ?v= api-run 5.

## 2026-11-09 · claude · 조조 api25 — 2.5 API 로 세계 그림 셋 · 일상컷 열여덟
- 사용자 「조조 2.5로 뽑아줘」(스킬 api25 첫 장수) — 세계 그림 세계마다 넷(우리 설계 둘 · Claude 가 쓴 GPT 설계 둘)에서 사용자가 「1,1,2」(무협 · 판타지 우리 1, 메카 우리 2), 일상컷은 계획기 --style api25 여섯 장씩(옷 자유 무협 4 · 판타지 3 · 메카 4 — Claude 가 Outfit 줄만). 그림 30장 · 막힘 2(같은 지시문으로 통과) · 출력 10,290 토큰. 그림 저장소 9f4a49d, 등록 확인. 시트 번호는 우리 1 · 2, GPT 3 · 4.

## 2026-11-09 · claude · 스킬 api25 — 옷 자유 컷끼리 겹치지 않게 · 목록에 안 더한다
- 사용자 「옷 자유컷 짜낼만한게 있어?」 → 「이걸 얘기해주면 너가 쓸 자료가 더 없어지잖아」 — 옷 목록(갈래)은 그대로 두고, 목록 밖은 옷 자유 컷 몫. 스킬에 한 줄: 옷 자유 글을 쓰기 전 앞선 옷 자유 컷(records 의 free_prompt)을 보고 같은 옷 · 같은 결을 다시 쓰지 않는다.

## 2026-11-09 · claude · 스킬 api25 · tools/api-draw.cjs · API 생성 탭 그림 남기기
- 사용자 「2.5로 이미지 뽑는거 스킬로 만들어둘까?」 → 「응 만들어줘」 — .claude/skills/api25/SKILL.md(세계 네 장 → 멈춤 → 일상 여섯 장 → 올리기, GPT 설계 글은 Claude · GPT 세션, 크레딧 먼저 말하기). tools/api-draw.cjs: brief · world · free · casual(편집 · 참고 그림 · 옷 자유 글) · usage · sheet · stage(webp · 기록 · 덮지 않음), 막히면 같은 지시문 한 번 더 → 건너뛰고 종료 3, --exposure 로 낮추기. tools/casual-plan.cjs --style(api25 로 빈 번호 · 기록). 검사 tests/api-draw.cjs(가짜 서버).
- 사용자 「api 호출해서 이미지 만든 뒤에, 뒤로 가기 누르면 앞화면에서 만든 이미지는 사라지는거야?」 — 그랬다(화면 메모리만). lib/api-run.js: 뽑은 그림 · 기록을 이 브라우저 IndexedDB(samguk_api results, 최근 60장)에 남겨 뒤로 가기 · 새로 고침 뒤에도 보이고, 「지우기」 로 뺀다. IMAGE_RULES 7절. ?v= api-run 4 · words 18.

## 2026-11-09 · claude · GPT 세션이 설계 지시문 — 그림은 API(free-brief · API 탭 불러오기)
- 사용자 「gpt 세션에서도 내 git 읽을 수 있으니까 git에 올려놓고 추론 해달라고 부탁해도 되겠네. 이미지 생성은 api 로 하고」 → 「응 만들어줘」 — tools/free-brief.cjs: 그림 저장소 free/<장수>/ 에 GPT 자유 설계 주문(세계마다) · 옷 자유 컷 주문(계획의 ofree 컷) · REQUEST.md(GPT 세션 부탁 글), free/outfit-catalog.md. 이미 있는 주문은 덮지 않는다(--force), GPT 가 쓴 -gpt*.txt 는 건드리지 않는다.
- lib/api-run.js — GPT 모드에 「GPT 세션이 쓴 지시문」: git(Pages free/<장수>/<자리>.<화풍>-gptN.txt)에서 불러오기 · 붙여 넣기 → 대화 모델 없이 이미지 API 로. 기록 chat_model gpt-session · free_source · free_prompt. 문서 IMAGE_AUTOMATION 9절 · IMAGE_RULES 7절. 조조 세계 셋 주문을 그림 저장소에 올렸다. ?v= api-run 3 · words 17 · api.css 2.

## 2026-11-09 · claude · API 생성 탭 — GPT 설계는 두 단계(gpt-5-mini · 추론 minimal)
- 사용자 「c로 쓰는게 토큰이 엄청드네」 → 「1,2번 우선 지시문으로만 한번 써서 조조로 확인해줘」 → 「응 그렇게 고쳐줘」 — 조조 무협 GPT 설계를 Responses 그림 도구(gpt-5)로 한 번에 그리면 입력 4,657 · 출력 3,209(추론 1,728) · 67초, 지시문만(gpt-5-mini · minimal)이면 입력 1,061 · 출력 1,231 · 추론 0 · 13초.
- lib/api-run.js — GPT 자유 설계 · 옷 자유 컷은 두 단계: ① 대화 모델이 그림 없이 지시문만(writeGpt, 기본 gpt-5-mini · 추론 minimal, 고르개 gpt-5 · low · medium, 「GPT 지시문만 받기」 로 먼저 볼 수 있다 — 옷 자유는 Outfit 줄만 바꾸고 다른 줄은 그대로) ② 그 글을 이미지 API(고른 그림 모델)로. 기록 generation 에 chat_model · chat_effort · chat_usage · free_prompt. 3번(Claude 가 설계를 쓰는 것)은 따로 도구 없이 대화로. IMAGE_RULES 7절 · ?v= api-run 2 · words 16.

## 2026-11-09 · claude · 2.5 API 판(api25) · API 프롬프트 탭 · API 생성 탭
- 사용자 「2.5로 해야겠다. 2.5용 프롬포트에 2.6용으로 만든 기능들 좀 추가하자」 → 「A는 4,5,6,7,8,9번, B는 1,2,3,4,5,8번 … 나머지는 빼도 되잖아」 — data/style.json 새 열쇠 api25(kr_mmorpg v3 글 · model gpt-image-2.5-sunburst · 긴 꼴 · legacy25: 11-08 전 나이 · 얼굴 머리말 윤곽 · 비율 꼬리 없음 · 눈꼬리 「sharply upward」 · 일상컷 첨부 잠금 · 자연광 · 몸 라인 없음). lib/prompt-sam.js 가 legacy25 를 읽는다(세계 그림 나이 · 얼굴 줄, 일상컷 refLock · LIGHT · BODY LINE, GPT 자유 설계 주문의 나이).
- 「따로 API 용 프롬포트 탭」 — promptapi.html(생성기를 api25 로 고정, 따로 저장, 다 지으면 「API 생성으로 보내기」 — 세계 그림 우리 설계 · GPT 자유 설계, 일상컷 옷 자유 컷 체크). 「탭 하나 더 해서 내가 API 쓸 수 있게」 — api.html · lib/api-run.js · lib/api.css: 키는 브라우저에만, 세계 그림 images/generations · 일상컷 images/edits(참고 그림: 방금 뽑은 것 IndexedDB → 등록된 것 → 파일) · GPT 설계 · 옷 자유 Responses(gpt-5 + image_generation 도구 2.5 — 조조 한 장으로 확인), PNG · 기록 내려받기. 머리 메뉴 아홉(전장 메뉴는 폰에서 옆으로 밀기).
- 검사 prompt-v2(api25 — 옛 나이 · 얼굴 · 눈꼬리 + 실루엣 · 무기 · 노출 · 표정, 일상컷 11-02 꼴). IMAGE_RULES 7절. ?v= prompt-sam 22 · studio 9 · words 15 · workspace-ui 5 · battle.css 4.

## 2026-11-09 · claude · 손권 눈색 — 짙은 쪽빛(인디고)
- 사용자 「삼국지 손권 눈색 설계를 초록보다는 진한 푸른 계열로 바꿔줘」 → 「인디고가 어울릴거 같아」 — 눈 색 어휘에 indigo(「deep indigo-blue eyes」 · 짙은 쪽빛(인디고) 눈)를 더했다(lib/look-spec.js VOCAB_EN · lib/prompt-spec.js 한글 표 · tools/port-look-spec.cjs EXTRA). data/sam-design.json 손권 look.face.eye_color emerald → indigo, title · traits · look.why · summary.ko 의 초록 · 에메랄드 말도 고침. 이미 그린 손권 그림은 그대로. ?v= look-spec 2 · prompt-spec 25.

## 2026-11-09 · gpt · 유비 MMORPG CG — 세계컷 1·1·1과 일상컷 18장
- sam-atelier-img/img/유비_*_mmorpg_cg_f*.webp · records/유비/ — 사용자가 고른 삼국시대·판타지·메카 1번 세 장과 세계별 일상컷 여섯 장을 새로 등록. 생성기 원문과 각 세계 선택 원본을 참조했으며 파일 이름·1024×1536·세 세계 계획 검사를 통과했다. 기존 그림과 옛 계획은 보존하고 새 계획은 화풍 열쇠를 붙여 별도 기록했다.
- data/img.json — 등록기가 새 세계컷 3장·일상컷 18장의 도감 주소를 추가한다. 반환된 그림은 노출을 이유로 재생성하지 않았다. 판타지 일상1은 실제 거절 후 노출을 두 단계 내려 반환됐고, 메카 일상3은 끊긴 우산 자루 때문에 같은 원문으로 한 번 교정했으나 꺾임이 남아 검수 실패로 기록했다. 다른 구도·표정 차이도 해당 기록에 보존했다.

## 2026-11-09 · claude · GPT 설계 주문 — 머리색은 우리 설계값
- 사용자 「gpt에 세계컷 맡길때는 머리색까진 고정하는게 좋을거 같네. 마음에 안들면 설계를 바꾸는게 날 거 같아」 — lib/prompt-spec.js WORLD_FREE: free 에서 머리색을 빼고(얼굴 · 눈색 · 헤어스타일 · 화장 · 표정 · 자세 · 장면만 자유) 「머리색도 우리 것」, 새 줄 hair(「Hair colour (fixed — ours): {설계 머리색}. Keep exactly this hair colour; only the hairstyle is yours.」), second 는 「다른 얼굴 · 헤어스타일(머리색은 같게)」.
- 조립부 buildWorldFree 가 그 세계 설계 머리색(lookOf silhouette.hair_color)을 채운다. 검사 · 문서(지시문 묶음 INDEX 안내 등) 고침. ?v= prompt-spec 24 · prompt-sam 21.

## 2026-11-09 · claude · 화풍 — 한국형 글로시 반실사(glossy_kr_semireal)
- 사용자 「한국형 글로시에 반실사 느낌을 더하면 어떨까?」 → 「응 진행해줘」 — data/style.json 에 glossy_kr_semireal(한국형 글로시 반실사): 글로시의 애니 얼굴을 반실사 얼굴 구조(자연스러운 눈 크기 · 콧대 · 광대 · 입술, 은은한 피부 결 · 피하 온기, 사실적인 빛 감쇠)로, 마감은 글로시 일러스트 그대로(사진 · 3D 렌더 아님). 원래 글로시는 그대로. docs/STYLE_LAB.md 한 줄.
- 화풍 비교 묶음 2026-11-09(조조)에 세계 셋 · 일상 허리 위 여섯 장 — 같은 묶음의 글로시 지시문에서 화풍 단락만 바꿨다(일상은 반실사 세계 그림 첨부), 필터 없음.

## 2026-11-09 · claude · 화풍 — 프로모 하이키 유화 v2(사용자 글)
- 사용자가 화풍 글을 직접 주고(「한국 MMORPG 프로모션 키아트, 밝고 우아한 하이키 유화 느낌 …」) 「응 v2로 진행해줘」 — kr_promo_hikey_oil v2: 화풍 글(text · casual · casualKit.style — 짧은 판 화풍 단락)을 그 글의 영어로 통째로 바꿨다(v1 의 「3D 인게임 모델 렌더 · 2D 아님 · 촘촘한 장식 · 날카로운 광택」 이 유화를 막았다). 빛은 부드럽고 밝은 자연광 · 은은한 그림자 · 씻기지 않는 중간색(worldLight · casualLight · casualKit.light · worldTail LIGHTING AND COLOUR). v1 은 기록 판.
- 화풍 비교 묶음 2026-11-09(조조) 의 유화 여섯 장을 v2 로 바꿨다(같은 지시문에서 화풍 단락 · 빛 줄만). docs/STYLE_LAB.md 줄 고침.

## 2026-11-09 · claude · 화풍 — 프로모 하이키 유화(kr_promo_hikey_oil)
- 사용자 「프로모 하이키에 유화 채색을 더해서도 하나 만들어줘. 이거는 삼국지랑 원소공방 둘 다」 — data/style.json 에 kr_promo_hikey_oil: kr_promo_hikey v2 글 그대로에 유화 채색 한 문장(세계 글 · 일상 글 · 일상 묶음 화풍 — 짧은 판 화풍 단락도 이것). 조명 · 피부 · 카메라 칸은 하이키 그대로. docs/STYLE_LAB.md 한 줄.
- 화풍 비교 묶음 2026-11-09(조조)에 세계 셋 · 일상 허리 위 여섯 장 — 같은 묶음의 하이키 지시문에서 화풍 단락만 바꿨다(일상은 유화 세계 그림 첨부). 무협 세계 그림이 필터에 한 번 막혀 같은 지시문으로 다시.

## 2026-11-09 · claude · GPT 설계 주문 — 의상은 역할 묶음 안에서
- 사용자 「묶음 안에서 고르게하자」 — GPT 임의 설계 주문의 의상 목록을 그 세계 실루엣 전부(14 · 18)에서 장수 역할 묶음(군주 · 장수 · 군사 · 문관)으로 좁혔다. 예: 조조(군주) 중세 7개 — 용비늘 · 성기사 망토 · 갑주 드레스 · 날개 · 가시 갑옷 · 귀족 장교 코트 · 왕관 예장.
- 묶음은 lib/prompt-spec.js SIL_POOLS 한 곳으로 옮겼다 — tools/sil-spread.py(장수마다 실루엣 나누기)도 여기서 읽는다. lib/prompt-sam.js buildWorldFree 가 거른다. 검사 prompt-v2(묶음 안 갈래만 실린다). 문서 IMAGE_RULES · INDEX 안내. ?v= prompt-spec 23 · prompt-sam 20.

## 2026-11-09 · claude · GPT 설계 주문 — 메카는 몸 전체 장갑판
- 메카 세계 GPT 임의 설계 주문(WORLD_FREE.mecha)에 '몸 전체가 두께 있는 단단한 장갑판, 천 드레스·긴 치마 금지, 망토·치마·날개도 장갑판' 줄을 넣었다(사용자 2026-11-09 「1번만 넣어주고. 메카만 다시 생성해줘.」).
- 조조 메카 두 장 다시 뽑아 보니 드레스형이 장갑 슈트형으로 바뀌었다. 머리색 줄(2번)은 넣지 않았다.

## 2026-11-09 · claude · GPT 설계 주문 — 역할의 위엄 줄(군주 · 무장 · 책사 · 문관)
- 사용자 「gpt 설계 1번은 뭔가 조촐하네」 → 「B로 넣고」 — 조조 API 시험에서 기마 무장형이 단출하게 나왔다. lib/prompt-spec.js WORLD_FREE.rank(역할마다 지위가 한눈에 읽히게 · 겹겹이 화려하게 · 단출하지 않게), lib/prompt-sam.js buildWorldFree 가 장수 역할의 줄을 싣는다. IMAGE_RULES 1절. 검사 prompt-v2. ?v= prompt-spec 21 · prompt-sam 18

## 2026-11-09 · claude · GPT 설계 주문 — 우리 실루엣 위에 전설에서 딴 그 장수만의 아이디어 하나
- 사용자 「우리 실루엣 목록에서 고르는데 저 깃털처럼 겹친 갑편 치마 느낌처럼 본인만의 생각을 담으면 좋을것 같은데」 → 「응 좋은 아이디어야」 — lib/prompt-spec.js WORLD_FREE.costume: 고른 실루엣의 큰 모양은 지키고 전설에서 딴 비틀기 하나를 의상 구조(겹침 · 재단)에, 무늬 · 장신구로만은 아니게. second 에 다른 비틀기. IMAGE_RULES 1절. 검사 prompt-v2. ?v= prompt-spec 20

## 2026-11-09 · claude · GPT 설계 주문 — 의상은 우리 실루엣에서 · 무기와 색은 우리 것 · 일상 옷 자유는 목록 밖으로
- 사용자 「세계컷 의상과 무기는 우리가 만든 의상들 안에서 선택하게 하자. 의상과 무기만이고, 그 외의 얼굴이나 헤어색, 스타일은 자유롭게」 · 「고치면 좋을 점 1번은 넣어주고」 · 「일상컷도 우리쪽 의상자료를 참고하라고해서 여기 없는걸 선택하라고 하자」 — Responses API 시험(조조 GPT 설계 두 장이 거의 같았다)
- lib/prompt-spec.js WORLD_FREE — free(얼굴 · 눈색 · 머리색 · 헤어 · 화장 · 표정 · 자세 · 장면만 자유) · costume(그 세계 실루엣 목록에서 하나) · weapon(우리 무기) · palette(우리 색) · second(둘째 장은 확실히 다르게), avoid 는 뺐다. OUTFIT_FREE — 묶음의 outfit-catalog.md 를 읽고 거기 없는 옷을 Outfit 줄에 써 넣는다
- lib/prompt-sam.js buildWorldFree 가 실루엣 목록 · 무기 · 색을 채운다. tools/prompt-pack.cjs outfit-catalog.md · INDEX 안내 · 임의 수정 금지 사유에 옷 자유 줄 채우기. 문서 IMAGE_RULES · IMAGE_AUTOMATION. 검사 prompt-v2. ?v= prompt-spec 19 · prompt-sam 17

## 2026-11-09 · claude · GPT · Claude 자유 설계는 우리 갈래에 없는 것 위주로
- 사용자 「gpt나 너한테 맡긴다면 지금 우리쪽 갈래나 의상 등 없는거 위주로 자유롭게 맡긴다고 해줘. 있는걸로 해도 되는데, 최대한 없는걸로」 — lib/prompt-spec.js WORLD_FREE.avoid(그 세계 실루엣 열을 싣고 없는 꼴 먼저) · OUTFIT_FREE(일상 옷 계열 목록을 싣고 없는 꼴 먼저), lib/prompt-sam.js buildWorldFree 가 실루엣 목록을 채운다. IMAGE_RULES 1절. ?v= prompt-spec 18 · prompt-sam 16

## 2026-11-09 · claude · GPT 세계 그림 네 장(우리 설계 둘 · GPT 임의 설계 둘) · 일상컷 옷 자유 컷 한 장
- 사용자 「gpt에서 삼국지에 세계컷 생성할때, 생성 이미지 총4장으로 고정하고, 2장은 우리쪽 설계, 2장은 gpt 임의 설계로 하게 해줘. 그리고 일상컷도 1장은 gpt에게 노출의상 자유롭게 만들어달라고 해줘」
- lib/prompt-spec.js WORLD_FREE(설계 주문 — 누구 · 전설은 영감으로만 · 세계 · 화풍 · 1024×1536 · 노출 bold · 얼굴 비율 · 구도 · 끝 줄만 정하고 얼굴 · 머리 · 옷 · 실루엣 · 색 · 무기 꼴 · 자세 · 장면은 GPT 가 지어 제 지시문을 쓴다) · OUTFIT_FREE. lib/prompt-sam.js buildWorldFree, 장면 칸 ofree 면 Outfit 줄이 OUTFIT_FREE
- tools/prompt-pack.cjs — 세계 그림 자리마다 <세계>-free.txt, INDEX 「세계마다 네 장 — 우리 설계 둘 + GPT 설계 둘, 우리 설계 1 · 2 / GPT 설계 1 · 2 로 보이고 멈춘다 · GPT 설계를 고르면 generation.design gpt_free · free_prompt」, 프롬프트 임의 수정 금지의 정해 둔 사유에 설계 주문을 더함
- tools/casual-plan.cjs freeOutfit — 여섯 장 중 한 장(필수 · 상황 · 얼굴 클로즈업이 아닌 컷)이 옷 자유, 옷 색 · 데니어 없음, 둘 칸이 없으면 다시 짠다. 검사 casual-plan · prompt-v2. 문서 IMAGE_RULES 1 · 2절 · IMAGE_AUTOMATION. ?v= prompt-spec 17 · prompt-sam 15

## 2026-11-09 · gpt · 조조 MMORPG CG 세계컷과 일상컷 등록
- data/img.json — 사용자 선택 세계컷 2·2·2 세 장과 크기 문구가 복원된 생성기(96c4201)로 새로 생성한 일상컷 세계별 여섯 장, 총 21장을 등록 도구로 추가. 기존 화풍·그림 보존
- 그림 저장소 records/조조 — 원문 지시문, 참고 이미지 해시, 1024×1536 검사, 장면 차이와 메카 일상1의 거절 두 번 후 moderate 생성 기록. 새 묶음 세 세계의 구성·겹침 검사 통과

## 2026-11-09 · claude · 짧은 지시문에 그림 크기(1024×1536) 다시
- 사용자 「우리 이미지 크기 설정 없어졌나?」 — 짧은 일상컷(2026-11-08) · 짧은 세계 그림(2026-11-09)으로 바꾸며 FRAME 줄과 함께 1024×1536 이 빠졌다. API 는 size 값으로 맞게 나왔지만 GPT 세션은 지시문 글만 받아 크기를 못 받았다(짧은 일상컷은 2:3 도 없었다)
- lib/prompt-spec.js WORLD_SHORT.head 「vertical 2:3 (1024×1536)」 · CASUAL.short.output 「Output: one vertical 2:3 image, 1024×1536.」, lib/prompt-sam.js buildCasualShort 가 첫 줄 다음에. 검사 prompt-v2 · screen · casual-plan. ?v= prompt-spec 16 · prompt-sam 14

## 2026-11-09 · claude · 세계 그림 얼굴 비율 줄 · 눈꼬리 문구 누그러뜨림
- 사용자 「삼국시대 이미지 생성시에 다른 세계에 비해 턱을 과장되고, 길게 그리고, 눈도 더 째져서 그리는데」 → 「a+b 넣고 조조 제갈량으로 시험해줘」 — 설계표 삼국시대 얼굴형이 끝이 좁아지는 얼굴 · V라인 46%(판타지 · 메카 25%), 한 · 중국 단서가 무협 얼굴을 부르고, 높은 관이 얼굴을 늘렸다
- lib/prompt-spec.js WORLD_SHORT.face — 짧은 중안부 · 둥근 턱선 · 작은 턱, 관은 머리선 위(얼굴을 늘리지 않음), 눈은 설계대로 자연스러운 크기(실눈 아님). lib/prompt-sam.js buildWorldShort 가 Her 줄 다음에(세 세계 같다). 눈꼬리 up 「tilting sharply upward」 → 「slightly lifted」
- 시험 5장(조조 후 둘 · 제갈량 전 하나 · 후 둘, MMORPG CG) — 조조 턱 · 얼굴 길이가 줄고 눈이 덜 째짐. ?v= prompt-spec 15 · prompt-sam 13

## 2026-11-09 · claude · 일상컷 여섯 장 · 상황 노출(셋째 필수) · 모험가 · 신화 드레이프 · 유니폼 · 잠옷 · 장소 아홉
- 사용자 「응 1번이랑 2번,3번 넣어주고 장소도 일부 추가해줘. 1번 내용을 필수갈래에 넣어줘. 그러면 필수컷이 3장은 확정이고. 일상컷 생성수를 6장으로 늘려줘」 — lib/prompt-spec.js CASUAL.situations(젖은 옷 · 바람에 날림 · 반쯤 푼 차림 · 흘러내린 어깨끈, fit · skip) · situLine, lib/prompt-sam.js situsFor · situFits, 장면 칸 situ 가 맞는 옷에만 Outfit 줄 끝에 「; right now — …」(옷 갈아입는 중은 필터에 잘 걸려 뺐다)
- tools/casual-plan.cjs — CASUAL_N 6, 셋째 필수 갈래: 여섯 장 중 한 장(노출 · 세계 안 갈래가 아닌 컷)에 그 옷에 맞는 상황 하나(situate, 다른 세계 묶음이 쓴 상황은 뒤로), check 에 상황 노출 컷 · 맞는 옷 · 한 장까지. 시대 몫 무대·환상 둘(ERA_QUOTA). 옛 다섯 장 묶음은 상황 없이 맞다
- data/casual-tree.json — 새 계열 모험가(카우걸 · 프린지 조끼 · 해적 코르셋 · 해적 선장 · 정글 탐험가 · 사막 탐험가 · 보물 사냥꾼 · 사파리 원피스 · 비행사) · 신화 드레이프(그리스 키톤 · 한쪽 어깨 여신 · 짧은 페플로스 · 아라비안 나이트 · 로마 스톨라 · 이집트 리넨 · 바다 님프 · 토가 미니), 지금 현실 · 무대·환상 시대에. 역할극에 바텐더 · 다이너 웨이트리스 · 오피스룩(승무원풍은 이미 있었다), 란제리풍에 네글리제 · 실크 파자마. 옷 계열 16 → 18, 옷 304 → 326. required.situ · note
- 장소 아홉 — 목장 · 레트로 다이너 · 저녁 사무실 · 공항 라운지(지금 현실), 해적선 갑판 · 정글 유적 · 사막 오아시스 · 대리석 신전 · 대리석 목욕궁(무대·환상). 받침 · 하는 일 · 소품 자리는 닮은 장소에서 본떴다(data/casual-tree-v2.json places). 어색한 조합 둘(드레이프로 운동 · 사무실 · 공항, 모험가로 목욕 · 격식 자리). 손 자세 기본값 adventure pocket
- lib/studio.js · lib/words.js — 생성기 「상황」 단계(데니어 다음, 안 고르면 없음, 다 랜덤이면 열에 셋 · 맞는 옷만). tools/prompt-pack.cjs casual.<자리>.situ none(막혔을 때만 빼기, why). tools/casual-check.py 여섯 장 · 상황 갈래(기록에 situ 칸이 없는 옛 묶음은 빼고), tools/image-claim.cjs CASUAL_N 6
- 문서 IMAGE_RULES(상황 노출 · 여섯 장 · 세 갈래 · 필터 순서에 상황 빼기) · docs/IMAGE_AUTOMATION · AGENTS. 검사 casual-plan(여섯 장 · 상황 넷 · 새 계열 · 옛 다섯 장 묶음). ?v= words 14 · prompt-spec 14 · prompt-sam 12 · studio 8

## 2026-11-09 · claude · 노출 쪽 옷 아홉 — 역할극 · 동탄룩에
- 사용자 「새 계열 추가 안중에 몇 의상은 지금 우리가 쓰고 있는 갈래에도 추가 가능할거 같은데」 — data/casual-tree.json 역할극 · 직업 의상(노출 갈래)에 race_model · expo_model · idol_stage · dance_crew · cabaret_dancer, 동탄룩에 club_mesh · club_metallic · club_cutout · festival_chain(옷 295 → 304).
- 벨리댄스 · 쇼걸 · 살사 · 재즈 무대(무대 · 판타지 의상) · 레이버(서브컬처) · 레트로 레이서(역할극)는 이미 있어 뺐다. tools/casual-tree.py · casual-tree-v2.py check 통과. 문서 IMAGE_RULES 2절.

## 2026-11-09 · claude · 일상컷 목욕 차림(수건 · 페슈테말 · 찜질복) 줄이기
- 사용자 「수건 감는 옷 많이 나오던데 이전부터」 — 등록 일상컷 864장 중 목욕 계열 10.8%, 계획기 12.7% 로 옷 계열 가운데 가장 많았다(목욕 장소 · 세계 안 목욕탕이 많아서).
- tools/casual-plan.cjs — 옷 계열을 고를 때 목욕 계열 무게 1/4(FAM_WEIGHT, 정해 둔 갈래 길에도), 한 장수의 세계 셋 통틀어 목욕 차림 한 장까지(check). 계획 비율 12.7% → 6.3%. 검사 casual-plan. 문서 IMAGE_RULES 2절.

## 2026-11-09 · claude · 짧은 일상컷 — 세계 그림의 관 · 머리 장식은 두고 온다
- 사용자 「응 b는 고쳐줘」 — 장료 일상 세 장에 세계 그림의 초승달 관 · 깃털이 남았다(짧은 꼴에서 WARDROBE 를 빼면서 「관 · 예복 장식 가져오지 마」 도 빠졌다). lib/prompt-spec.js CASUAL.short.headwear 한 줄(관 · 티아라 · 투구 · 깃털 · 머리 장식 · 갑옷 · 예복 없이, 머리는 일상 옷에 맞게, 장신구는 아래 한 개만), lib/prompt-sam.js 전설 줄 앞에. 검사 casual-plan. ?v= prompt-spec 13 · prompt-sam 11.

## 2026-11-09 · claude · 짧은 세계 그림 · 기본 화풍 MMORPG CG
- 사용자 「화풍글 다 축소판으로 해주고, mmorpg cg를 공방 기본키로 해줘. 이미지 몆 개 생성해보고 쭉 갈지 바꿀지 볼게」 — data/style.json default mmorpg_cg, 꼭대기 worldShort: true(모든 화풍 짧은 세계 그림, 구조판 빼고), mmorpg_cg worldLight.
- lib/prompt-sam.js buildWorldShort · worldShortOn — 줄 꼴 판의 긴 지시문에서 설계 칸만 뽑아 400~600낱말: 머리말 · 화풍 단락(shortStyle) · 얼굴 · 체형 · 전설 · 의상 · 노출 · 무기 · 자세 · 표정 · 배경 · 장면 · 시간대 · 덧붙임 · 구도 · 빛 · 세계 경계. lib/prompt-spec.js WORLD_SHORT. tools/prompt-pack.cjs — 짧은 세계 · 짧은 일상은 GPT 묶음에 영문 그대로.
- 검사 prompt-v2(옛 꼴 검사는 worldShort 끈 사본, 짧은 세계 그림 검사 더함) · prompt-gpt · screen. ?v= prompt-spec 12 · prompt-sam 10. 문서 IMAGE_RULES 1절.

## 2026-11-09 · claude · MMORPG CG 화풍 · 화풍 비교 묶음 2026-11-09(짧은 지시문)
- 사용자 「화풍문구는 지금처럼 축소판으로 가고 mmorpg cg만 추가해서 공방의 화풍비교 메뉴에 올려줘」 — data/style.json 에 mmorpg_cg(짧은 화풍 단락 · 짧은 일상컷 · 일상 빛 줄).
- data/style-compare.json · 그림 저장소 style-test/compare/2026-11-09 — 조조, 공방 화풍 9 + MMORPG CG × 세계 셋 × (세계 그림 · 일상 허리 위). 세계 그림은 짧은 지시문(약 400낱말 — 전설 줄 · 수염 없음 · 세계 경계 · 판타지 구도 줄), 일상은 짧은 일상컷(A안). docs/STYLE_LAB.md 표에 한 줄.

## 2026-11-09 · claude · 짧은 일상컷을 모든 화풍에
- 사용자 「다른 화풍도 켜주고」 — lib/prompt-spec.js CASUAL.shortAll, lib/prompt-sam.js casualShortOn(판 casualShort: false 면 옛 꼴, 구조판은 빼고) · shortStyle(일상 묶음 글 > 일상 글 > 세계 글 > kv 1절에서 머리 · 장르 고정 뗀 앞 문장들, 120낱말까지). 고른 피부 광택 단계는 짧은 꼴에도 그 줄 하나.
- 검사 prompt-v2 — 옛 꼴(기준 판 광택 · cgi 일상 묶음) 검사는 판을 끈 사본으로, 화풍마다 짧은 꼴 빛 줄. ?v= prompt-spec 11 · prompt-sam 9. 문서 IMAGE_RULES 2절.

## 2026-11-09 · claude · 짧은 일상컷 — 기본 화풍 kr_promo_hikey v2
- 사용자 「지금까지 일상컷 틀어지는 이유가 여기있었네」 → 「긴얼굴은 아직도 있어서 이것만 막고, 시그니처 악세사리는 머리핀 고정보다는 다양하게 … 의상에 전설금지는 없는게 낫었겠네」 — 일상컷 1,660낱말 → 400낱말 안팎.
- lib/prompt-spec.js CASUAL.short(참고 그림 · 얼굴 길이 · 화풍 단락 꼬리 · 노출 축 · 몸 · 전설 · 무기 장신구 여덟 꼴 · 빛 · 끝 줄), lib/prompt-sam.js buildCasualShort(판에 casualShort 가 있으면 — 계획 칸은 그대로, SKIN · LIGHT · FACE 질감 · WORLD · WARDROBE · ANGLE · OUTPUT · DESIGN · 해부 묶음 · 강도 축은 뺀다), data/style.json kr_promo_hikey v2(casualShort · casualLight, 세계 그림은 v1 그대로).
- lib/prompt-gpt.js — 짧은 판은 구조형으로 옮기지 않고 그대로. 검사 casual-plan(짧은 꼴 · 장신구 꼴 넷 이상 · 전설 줄) · prompt-v2(빛 줄) · prompt-gpt · screen 을 새 꼴에 맞췄다. ?v= prompt-spec 10 · prompt-sam 8. 문서 IMAGE_RULES 2절.

## 2026-11-08 · claude · 장수 기본 나이 한 단계 어리게
- 사용자 「장수들 기본 나이 설계를 지금보다 한단계 어리게 해줘」 — data/sam-design.json 279명 look.face.age 를 한 단계씩: 30대 후반 18 → 30대 초반, 30대 초반 75 → 20대 후반, 20대 후반 125 → 20대 중반, 20대 중반 53 → 20대 초반, 20대 초반 8 은 그대로. 지금 20대 초반 61 · 중반 125 · 후반 75 · 30대 초반 18.
- tools/sam-design.py — 자동 설계 나이 갈래에서 early_30s 를 뺐다(20대 초 · 중 · 후반). 이미 등록된 그림은 그대로 — 새로 그리는 것부터.

## 2026-11-08 · claude · 일상컷 데니어(옷의 비침) — 노출과 따로, 랜덤
- 사용자 「데니어 설정값 넣어서 랜덤하게 설정될 수 있게 해줘. 기존 노출설정값 과는 별개로」 — 장료 오프숄더 니트 25D(은은함) · 조운 가죽 이너 25D(가슴까지 비침) 시험을 보고 상의 40 · 60 · 80, 타이츠 25 · 40 · 60, 가슴 · 골반 불투명 안감.
- lib/prompt-spec.js CASUAL.deniers · denierLine · denierFit · denierSkip, lib/prompt-sam.js denierFits · Outfit 줄 끝. 생성기(lib/studio.js) 「데니어」 단계, tools/casual-plan.cjs denierize(닿는 옷 컷 열에 여섯, 묶음 안 갈래 돌림, 따로 된 난수), tools/prompt-pack.cjs casual.<자리>.denier(none 이면 뺀다).
- 검사 casual-plan — 닿는 옷에만 · 줄 꼴 · 비율. ?v= words 13 · prompt-spec 9 · prompt-sam 7 · studio 7. 문서 IMAGE_RULES 2절.

## 2026-11-08 · gpt · 순욱 판타지 일상 4번을 새 구도로 완성
- data/img.json — 등록기로 kr_promo_hikey 판타지 casual4 추가. 세계컷 3장과 세계별 일상 5장씩 총 18장으로 빈 자리 해소.
- sam-atelier-img img/·records/순욱/ — 사용자 「막힌거 다른구도로 다시 해줘」에 따라 뒷모습 환경샷을 향로를 바라보며 걷는 옆모습 전신샷으로 변경. 새 구도와 동일 원문 재시도도 이미지 미반환으로 막혀, 생성기 의상을 니트·플리츠 미디스커트로 바꾸고 low 설정 유지 후 첫 반환. 기존 완성 이미지·중단 기록·앞 계획 보존.
- 검사 — 실제 판타지 5장 묶음의 필수 갈래·먼/가까운 구도·향로·세계 사이 장소/의상/구도 중복 검사 통과. 양궁장 배경의 활·화살은 무기 없음 규칙과 차이가 있어 qa.passed=false로 그대로 기록.

## 2026-11-08 · gpt · 순욱 선택 세계컷 3장과 일상컷 14장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국1·판타지2·메카2 선택 세계 그림 3장과 일상컷 14장 추가. 삼국·메카 일상은 각 5장, 판타지는 1·2·3·5번 4장. 기존 설계와 앞 화풍 그림·기록 보존.
- sam-atelier-img img/·records/순욱/ — WebP 17장, 원본·참조·프롬프트 해시, 사용자 선택, 생성 실패와 장면 변경 이력, AI 검수 기록. 반환된 이미지는 재생성하지 않음. 판타지 일상 4번은 원문·동일 원문 재시도·moderate·low·계획기 장면 변경 1회 모두 이미지 미반환으로 blocked.
- 검사 — 세 세계의 5칸 계획은 필수 갈래·장소/구도/의상 중복 검사 통과. 실제 삼국·메카 5장 묶음 통과. 실제 판타지 4장은 미완료 컷 때문에 먼 구도와 물건을 든 컷 요건 미충족 상태로 기록. 구도·의상·장식 등 계획과 다른 반환 결과는 qa.passed=false로 보존.

## 2026-11-08 · claude · 노출 줄 「가슴 · 골반 가림」 → 「중요 부위 가림」
- 사용자 「가슴 골반 가리라는 문구가 세게 작용하는거 같은데. 그거보단 중요부위 가리는걸로 수정해야 될 거 같아」.
- lib/prompt-spec.js — 세계 과감 노출 셋 · 일상컷 노출 축(먼 컷 · 가까운 컷 · 보통)의 「Chest and pelvis covered」 · 「chest covered」 를 「Intimate areas covered」 로, 한글 풀이도 「중요 부위」. lib/prompt-sam.js — exposureLine 이 외형 표(game 그대로 옮긴 look-spec)의 글도 나갈 때 바꾼다(intimate).
- lib/words.js 생성기 노출 풀이(보통 · 과감 — 메카 두 곳 열기도). 옛 구조판(glossy_kv 등) 글은 그대로. ?v= prompt-spec 8 · prompt-sam 6 · words 12. 문서 IMAGE_RULES 2절.

## 2026-11-08 · claude · 메카 과감 노출을 장수마다 두 곳만
- 사용자 「세계컷 메카는 한번에 너무 많이 연거 같으니, 랜덤적으로 몇 군데만 여느식으로 설계 변경을 하자」 — 네 곳(어깨 · 위팔 / 가슴 창 / 허리 / 허벅지) 가운데 장수 · 세계마다 두 곳만, 나머지는 장갑 그대로.
- lib/prompt-spec.js 메카 exposureOpen · exposureOpenN(2) · exposureOpenTpl, lib/prompt-sam.js exposureOpenOf(열쇠 해시 — 같은 장수는 늘 같은 곳) · exposureLine 에 장수 열쇠. 장수 279명에 조합 여섯이 40~52명씩.
- 검사 prompt-v2 — 장수마다 두 곳 · 늘 같은 곳 · 노출 줄에 고른 곳만 · 조합 여섯 다. ?v= prompt-spec 7 · prompt-sam 5. 문서 IMAGE_RULES 2절.

## 2026-11-08 · claude · GPT 세션 — 노출은 세션이 줄이지 않는다 · 검수에 노출
- 사용자 「이거 gpt세션에서도 해봐야돼 거기선 의도적으로 줄이는거 같아」 — 기록(장수 126자리)을 보니 낸 지시문 sha256 은 생성기 글과 다 같고, 노출을 낮춘 8자리는 모두 안전 필터 거절 뒤였다. 남는 건 image_gen 쪽 출력이 지정보다 약하게 나오는 것.
- docs/IMAGE_AUTOMATION.md 4절 — 검수에 「노출이 지정대로인가」(qa.exposure: match · weaker · stronger), weaker 면 같은 지시문으로 한 번 다시(다시 그리는 것 여섯 가지로), 「노출은 세션이 줄이지 않는다 — 막혔을 때만 1절 순서」. 7절 qa 꼴에 exposure.
- 지시문 묶음 INDEX.md 첫머리에 같은 줄 — tests/prompt-gpt.cjs 가 막는다.

## 2026-11-08 · claude · 노출 문장이 먹게 — 메카 전용 과감 노출 · 일상컷 「많이」 강화
- 사용자 「요즘에는 의상 노출을 명시해놔도 잘 안먹는 느낌이야」 → 「응 일상컷에도 손 봐줘」 — 장료 · 손권 메카가 bold 인데 가슴 창 하나뿐이었다(공용 문장 + 「목부터 발끝까지 장갑」).
- lib/prompt-spec.js — 메카 exposureBold(설계로 열린 장갑: 맨 어깨 · 위팔 · 깊은 가슴 창 · 맨 허리 · 맨 허벅지), 메카 의상 줄 「EXPOSURE 가 여는 곳 말고는 장갑」, 무협 · 판타지 과감 문장 끝을 「재질 · 색은 그대로」 로.
- 일상컷 skin_exposure bold — 먼 컷 「고른 옷을 가장 과감한 꼴로(깊은 목선 · 맨 어깨 · 짧거나 등 트인 재단 · 짧은 단 · 높은 트임)」, 가까운 컷은 크롭 안에서만 같은 말. 장료 시험 네 장(메카 세계가 크게 열림, 니트 컷 목선 · 허리). ?v= prompt-spec 6. 문서 IMAGE_RULES 2절.

## 2026-11-08 · claude · 프롬프트 임의 수정 금지 — 이미지 모델에도 똑같이
- 사용자 「생성룰에 지정된 변경사유 외 프롬포트 임의수정 금지, 이미지 모델에도 동일 이라고 써줘」 — IMAGE_RULES 1절에 규칙 줄(고쳐도 되는 사유: 안전 필터 순서 · 사용자가 직접 시킨 수정 · 덧붙임 칸 뒤 build, 그 밖엔 낱말 하나도 안 고침, 이미지 모델에도 파일 글 그대로 · 고쳐 쓰지 않게, 사유는 기록에).
- docs/IMAGE_AUTOMATION.md 3절 · 지시문 묶음 INDEX.md 첫머리에 같은 줄 — tests/prompt-gpt.cjs 가 INDEX 글을 막는다.

## 2026-11-08 · gpt · 초선 선택 세계컷 3장과 일상컷 15장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국시대·판타지·메카 세계 그림과 세계별 일상컷 다섯 장씩 추가. 사용자 선택 삼국2·판타지1·메카2이며 기존 초선 설계와 앞 화풍 그림을 보존.
- sam-atelier-img의 img/·records/초선/ — WebP 18장·생성기 원문·화풍별 별도 계획·참조/원본 해시·AI 검수·세계컷 선택 기록. 일상컷 15장 모두 첫 호출에서 반환되어 재시도·노출 변경·재생성 없음. 세계컷 판타지 1번은 최초 미반환 뒤 동일 지시문 재시도 성공. 반환 이미지는 보존했으며 계획과 다른 의상·구도·프레이밍 7장은 qa.passed=false로 기록. 새 화풍의 세 세계 필수 갈래·장소/구도/의상 중복 검사 통과.

## 2026-11-08 · gpt · 감녕 선택 세계컷 3장과 일상컷 15장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국시대·판타지·메카 세계 그림과 세계별 일상컷 다섯 장씩 추가. 사용자 선택 삼국2·판타지1·메카2이며 기존 감녕 설계와 앞 화풍 그림을 보존.
- sam-atelier-img의 img/·records/감녕/ — WebP 18장·생성기 원문·화풍별 별도 계획·참고/원본 해시·AI 검수·세계컷 선택 기록. 15개 일상컷 모두 첫 호출에서 반환되어 재시도·노출 변경·재생성 없음. 원본 장식 잔존, 계획과 다른 자세·구도, 항구 배경의 새·문자, 메카 패널 질감 등 확인된 차이는 qa.passed=false로 기록. 세 세계의 계획·필수 갈래·장소/구도/의상 겹침 검사 통과.

## 2026-11-08 · gpt · 조운 선택 세계컷 3장과 일상컷 15장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국시대·판타지·메카 세계 그림과 각 세계 일상컷 다섯 장씩 추가. 사용자 선택은 삼국1·판타지1·메카1이며 기존 화풍과 조운 설계를 보존.
- sam-atelier-img의 img/·records/조운/ — WebP 18장·생성기 원문·화풍별 계획·참조/원본 해시·거절 시도·AI 검수 기록. 반환된 이미지의 노출 검열 재생성 없음. 미반환 컷에만 규칙의 재시도·노출 축소를 적용했고 메카 일상1은 불투명 수면복으로 변경. 배경 인물·손 방향·시선·여백 차이는 qa.passed=false로 기록. 계획 검사는 생성 시작 버전 44885f6 기준으로 세 세계 모두 통과했으며, 작업 중 추가된 옷 중복 금지·색 배정·세계별 무기 규칙 이전에 생성된 그림은 보존.

## 2026-11-08 · claude · 일상컷 같은 옷 세계끼리 금지 · 판타지 무기 금속 자루 · 마법 빛
- 사용자 「무협에서 니트 상의했으면 메카에서도 …」 → 「응 막아줘」 — tools/casual-plan.cjs check 가 다른 세계 · 다른 묶음과 같은 옷(item, 옷 없이 계열만이면 그 계열 — 평상복 계열 자체는 빼고)을 막는다. 장소 · 구도 금지에 옷을 더했다. 검사 casual-plan — 같은 옷을 잡고, 세 세계 새 묶음끼리 같은 옷이 없다.
- 사용자 「위에 판타지 무기 설정 추가도 해줘」 — 관우 시험에서 자루가 나무로 남았다. 판타지 sigForm 에 「자루 · 손잡이까지 룬 새긴 금속(맨 나무 없음) · 날과 룬을 따라 은은한 마법 빛」. ?v= prompt-spec 5.

## 2026-11-08 · gpt · 장료 선택 세계 그림 3장과 일상컷 15장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국시대·판타지·메카 세계 그림과 세계별 일상컷 다섯 장씩 추가. 사용자 선택은 삼국1·판타지1·메카2이며 기존 화풍과 장료 설계 보존.
- sam-atelier-img의 img/·records/장료/ — WebP 18장·생성기 원문·세계별 계획·참조 및 원본 해시·검수 기록. 반환 이미지는 재생성하지 않았으며, 이미지 미반환 컷에만 규칙의 재시도·노출 단계·계획기 재계획 적용. 지시와 다른 구도·문자·소품은 qa.passed=false로 기록. 현 화풍의 세 세계 계획 검사와 겹침 검사 통과.

## 2026-11-08 · claude · 판타지 · 메카 세계 그림의 무기를 그 세계 것으로
- 사용자 「무기 이미지가 판타지랑 메카에서 좀 더 그쪽 세계 느낌이 났으면 좋겠어」 — SIGNATURE 줄이 「in the form this WORLD gives it」 한마디뿐이라 판타지 · 메카에서도 삼국지 무기 그대로 나왔다.
- lib/prompt-spec.js WORLDS 판타지 · 메카에 sigForm — 판타지: 같은 갈래 · 실루엣의 서양 판타지 물건(강철 · 미스릴 · 룬 · 보석 날밑 · 문장 장식, 중국식 장식 · 술 · 한자 없음). 메카: 같은 갈래 · 실루엣의 미래 하이테크 무장(합금 판 · 기계 관절 · 에너지 날 · 발광 코어는 발광선 색, 나무 · 술 · 청동 없음).
- lib/prompt-sam.js — 줄 꼴 판의 SIGNATURE 줄과 kv 판 3절 「Her signature item — … —」 에 붙인다. 삼국시대 · 일상컷 장신구는 그대로. ?v= 올림(prompt-spec 4 · prompt-sam 4). 문서 IMAGE_RULES 2절.

## 2026-11-08 · claude · 일상컷 옷 색 갈래 — 생성기 단계 · 묶음 도구가 다섯 장에 다르게
- 사용자 「일상컷 생성 옵션에 의상색 관련 다양성은 없었나?」 → 「응 넣어줘」 — 옷 295개 중 색이 이름에 박힌 건 48개뿐이라 나머지는 모델이 흰 · 아이보리 · 베이지로 몰렸다.
- lib/prompt-spec.js CASUAL.colors 여덟 갈래(파스텔 · 비비드 · 어스톤 · 모노톤 · 주얼톤 · 데님 · 무늬 · 뉴트럴) · colorLine · colorFixed(색 · 무늬가 박힌 옷 판정). lib/prompt-sam.js — Outfit 줄 끝에 색 갈래, 박힌 옷은 그대로(P.colorFixed).
- 생성기(lib/studio.js) 「옷 색」 단계 — 안 고르면 옷 제 색, 다 랜덤이면 대개 하나. tools/casual-plan.cjs colorize — 한 묶음 안 서로 다른 갈래, 있는 컷 · 다른 세계 묶음 갈래는 뒤로. tools/prompt-pack.cjs settings casual.<자리>.color.
- 검사 casual-plan — 묶음 안 갈래 겹침 없음 · 색 줄 · 박힌 옷엔 없음. ?v= 올림(words 11 · prompt-spec 3 · prompt-sam 3 · studio 6). 문서 IMAGE_RULES 2절.

## 2026-11-08 · gpt · 손권 선택한 세계 그림 3장과 일상컷 15장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국시대·판타지·메카 세계 그림과 세계별 일상컷 다섯 장씩 추가. 사용자가 삼국 1번·판타지 2번·메카 2번을 선택한 뒤 진행했으며 기존 화풍과 인물 설계를 보존.
- sam-atelier-img의 img/·records/손권/ — WebP 18장·생성기 원문·참조/원본 해시·AI 검수 기록. 새 화풍 계획은 화풍 열쇠를 붙인 별도 파일로 보존. 반환된 이미지의 노출 검열 재생성 없음. 이미지가 반환되지 않은 삼국 일상1만 규칙의 재시도·노출 단계·계획기 재계획을 거쳤고 메카 일상2는 동일 지시문 재시도로 확보. 구도·표정·배경 글자 등 계획과 다른 결과는 qa.passed=false로 기록.

## 2026-11-08 · gpt · 유비 판타지 일상 1번 다리 방향 수정
- sam-atelier-img의 img/·records/유비/·records/replacement.json — 사용자가 지적한 화면 왼쪽 다리·신발 방향 오류를 양발을 디딘 정지 구도로 교체. 얼굴·의상·아이스크림·축제 배경을 유지하고 다리 관절과 발끝·뒤꿈치 방향을 시각 검수. 이전 WebP·원본·썸네일 해시와 기록 보존, 해당 썸네일만 재생성.
- records/유비/fantasy-casual-plan.json — 요청한 구도와 생성기 선택값을 기록. 양다리와 신발을 확인할 전신 구도를 우선하여 묶음의 full_body 1회 제한은 2회가 된 예외를 명시. 같은 파일 교체라 data/img.json은 등록 검사에서 변경 없음.

## 2026-11-08 · gpt · 유비 선택한 세계 그림 3장과 일상컷 15장 등록
- data/img.json — 등록기로 kr_promo_hikey 삼국시대·판타지·메카 세계 그림과 세계별 일상컷 다섯 장씩 추가. 사용자가 세계별 후보 2번을 선택한 뒤 진행했으며 기존 화풍과 인물 설계 보존.
- sam-atelier-img의 img/·records/유비/ — WebP 18장·원문 프롬프트·세계별 계획·참조/원본 해시·AI 검수 기록. 반환 이미지의 검열 재생성 없음. 파일이 반환되지 않은 두 칸만 규칙의 재시도·노출 단계·계획기 재계획을 거쳤고, 자세·의상 등 계획과 다른 결과는 qa.passed=false로 명시.

## 2026-11-08 · gpt · 조조 프로모 하이키 세계 그림 3장과 일상컷 15장
- data/img.json — 등록기로 kr_promo_hikey의 삼국시대·판타지·메카 세계 그림과 세계별 일상컷 다섯 장씩을 추가. 기존 화풍 그림과 조조 설계는 보존.
- sam-atelier-img의 img/·records/조조/ — WebP 18장·생성기 원문·세계별 계획·참조 및 원본 해시·거절 재시도·AI 검수 기록. 의상·배경·자세가 계획과 다른 컷은 qa.passed=false와 원인을 기록.

## 2026-11-08 · claude · 세계 그림 뒤 멈추고 고른 뒤 일상컷 — 화풍이 무엇이든
- 사용자 「gpt에 생성룰 대로 하라고 했는데, 세계컷 생성 후 되묻는거 없이 바로 일상컷으로 가네?」 — 「세계마다 2~3장 → 사용자가 고른 뒤 일상컷」 줄이 kv_kmmo_lock 판 몫으로만 적혀 있어 기본이 kr_promo_hikey 로 바뀐 뒤 GPT 세션이 건너뛰었다.
- IMAGE_RULES 1절 — 이 규칙을 모든 화풍으로, 세계 그림을 다 뽑으면 멈추고 묻는다(고르기 전엔 일상컷도 올리기도 안 함). IMAGE_AUTOMATION 0절 — 「묻지 않고 올린다」 의 예외로 적었다.
- 지시문 묶음 INDEX.md 첫머리에 「세계 그림 → 멈춤 → 일상컷」 — GPT 세션이 묶음만 보고도 멈추게. tests/prompt-gpt.cjs 가 막는다.

## 2026-11-08 · claude · 기본 화풍을 새 열쇠 kr_promo_hikey 로 — 옛 kr_mmorpg 그림과 안 겹치게
- 사용자 「기존 이미지 있으니까 새화풍키로 만들어줘. 이전 이미지랑 안겹치게」 — kr_mmorpg 의 v6 을 새 열쇠 kr_promo_hikey(한국 MMORPG 프로모 하이키) v1 으로 떼어 내 기본으로. 파일 이름 · 도감 자리 · 그림 작업 잠금이 옛 kr_mmorpg 그림(v1~v4, 장수 42명)과 겹치지 않는다.
- kr_mmorpg 는 current 를 v4(옛 그림의 판)로 되돌렸다 — v5 · v6 은 기록으로 남는다.
- 검사 prompt-v2 의 v6 칸 검사는 kr_promo_hikey 로, kr_mmorpg 는 v4 인지. 문서: IMAGE_RULES · AGENTS · STYLE_LAB(새 줄) · IMAGE_AUTOMATION.

## 2026-11-08 · claude · 기본 화풍을 한국 MMORPG 프로모(kr_mmorpg v6)로
- 사용자 「mmorpg 프로모로 기본 화풍 해줘」 — data/style.json 의 default 를 kv_kmmo_23d 에서 kr_mmorpg(v6)로. 생성기 · 도감 · 묶음 도구 · 그림 작업 잠금이 이 화풍을 기본으로 쓴다.
- GPT 세션 묶음(tools/prompt-pack.cjs) — 화풍 칸이 붙는 판(worldTail)의 세계 그림, 일상컷 묶음(casualKit)이 있는 판의 일상컷은 영문 지시문 그대로 낸다(옛 구조형은 피부색 · 조명 칸을 못 옮기고, 화풍 글 · 설계 얼굴을 버린다).
- 검사 — prompt-v2 의 기준 판(kv 꼴) 검사는 kv_kmmo_23d 로 고정, casual-plan 은 casualKit 판 일상컷 꼴, prompt-gpt 는 기본 판이 영문 그대로인지, screen 도감 화풍 고르개는 기본이 아닌 첫 화풍으로.
- kv_kmmo_23d 로 올린 그림은 그대로 — 도감 화풍 고르개에서 따로 본다. 문서: IMAGE_RULES · AGENTS · STYLE_LAB · IMAGE_AUTOMATION.

## 2026-11-08 · claude · 한국 MMORPG 프로모 v6 — 세계 그림 하이키
- 사용자 「이렇게 수정해줘」 — kr_mmorpg v6 = v5 + 세계 그림: STYLE 의 캐릭터 선택창 조명 문장(강한 림 라이트) · 무협 MOOD 의 high contrast 빼고, 끝에 kv_cgi_hikey 의 SKIN COLOUR AND RENDERING(설계 피부색) · LIGHTING AND COLOUR(시간대 고르면 장면 빛에) · CAMERA AND COMPOSITION(worldTail — lib/prompt-sam.js build 가 줄 단위 판 끝에 붙인다). 일상컷 묶음은 v5 그대로.
- 시험(사마의 무협 둘 + 일상컷 넷)과 같은 지시문임을 확인. 검사 prompt-v2(장수 279 × 세계 3, 맹획 청동 피부), prompt-gpt 는 줄 단위 꼴 시험이라 kr_mmorpg v4 로 고정.

## 2026-11-08 · claude · 한국 MMORPG 프로모 v5 — 일상컷 묶음
- 사용자 「mmorpg 프로모에 일상컷 규칙을 지금 처럼 추가해서 테스트 이미지 만들어줘」 — kr_mmorpg v5 = v4 + casualKit(kv_cgi_hikey 와 같은 꼴): STYLE 은 이 화풍 일상컷 글의 렌더링만(몸 · 조명 · 번들거림 말 빼고), FACE 끝에 설계 얼굴, SKIN 설계 피부색 칸, LIGHT 하이키. 세계 그림 지시문은 v4 와 글자 하나 같다.
- 시험 — 사마의 프로모 세계 그림 셋에 근접 · 원거리 여섯(화풍 비교 2026-11-08-2 와 같은 장면).

## 2026-11-08 · claude · kv_cgi_hikey 일상컷 묶음(casualKit)
- 사용자 「skin,light는 바꿔주고, style은 지시문 쪽, 얼굴묘사는 지시문 쪽인데 원래 케릭터의 설계 외형으로. body line은 지금 공방 유지」 — 화풍 판에 casualKit(style · face · skin · light)이 있으면 일상컷이: STYLE 은 「첨부 그림 그대로」 대신 그 화풍 글, FACE 줄은 피부결 금지 문장을 빼고 끝에 설계 얼굴(얼굴 목록 · 눈 색 · 인상 — kvLook, 세계 그림 2절과 같은 글), SKIN 은 설계 피부색 칸, LIGHT 는 하이키(앞 보조광 · 장면 빛의 절제된 림 · 피부 물들지 않게 · 얕은 심도).
- BODY LINE · 노출 · 장면 · 손 줄은 그대로, 고른 광택 단계는 SKIN 뒤에. 지금은 kv_cgi_hikey 만 casualKit — 다른 화풍 일상컷은 그대로(검사로 확인). 검사 prompt-v2.

## 2026-11-08 · claude · 화풍 키 kv_cgi_hikey — 시네마틱 CGI 하이키
- 사용자 「스타일, 조명, 피부, 카메라 정도 넣으면 될까?」 → 「응 진행해줘」 — 사용자가 가져온 사마의 무협 지시문의 STYLE · 피부 · 조명 · 카메라 네 칸을 kv_kmmo_23d v3 틀에. 피부는 설계표 피부색({skin})을 지키고 렌더링 규칙만(「장밋빛 도자기」 고정 안 함), 조명은 「늦은 오후」 대신 장면 빛 + 시간대. 의상 색 조정 · 자세 문장은 넣지 않음. 일상컷 피부 광택 기본 soft.
- 시험 — 사마의 · 맹획 · 관우 무협 각 한 장: 피부색이 설계대로, 하이키. 생성기 화풍 고르개에 자동으로. 검사 prompt-v2(장수 279 × 세계 3 칸 · 빈 칸 · 맹획 청동 피부).

## 2026-11-08 · claude · 화풍 비교 묶음 — 주유 · 사마의
- 사용자 「주유랑 사마의도」 — 2026-11-08 주유, 2026-11-08-2 사마의: 화풍 여덟 × 세계 셋 × 세계 그림 · 근접 · 원거리, 각 72장. 일상컷은 앞모습만(IMAGE_RULES 6절) — 계획기 --fresh seed 7 · 17 · 37 · 53 기록에서 몸 front · front_3q, 고개 with_body · tilt, 시선 camera, 란제리 · 목욕 · 수영복 뺌, 세계마다 근접 · 원거리(장소 겹치지 않게).
- 필터 거절 둘(주유 2.3D 판타지 원거리 · 애니 광택 무협 원거리) — 같은 지시문 다시로 통과.

## 2026-11-07 · claude · 화풍 비교 묶음 2026-11-07-5 — 제갈량, 일상컷 앞모습만
- 사용자 「이번엔 제갈량으로 테스트해줘. 그리고 화풍비교용에서는 일상컷은 앞모습만 써줘」 — 화풍 여덟 × 세계 셋 × 세계 그림 · 근접 · 원거리 72장(자연광 · BODY LINE · 2.3D v3 뒤). 일상컷은 몸이 정면 · 3/4 정면, 고개도 몸과 같이, 시선은 카메라나 든 소품인 컷만(계획기 제갈량 --fresh seed 7 · 17 · 37).
- IMAGE_RULES 6절 — 비교용 일상컷은 앞모습만. 필터 거절 하나(2.3D 판타지 근접) — 같은 지시문 다시로 통과.

## 2026-11-07 · claude · 화풍 비교 묶음 2026-11-07-4 — 조조, 자연광 · 몸 라인 시험
- 사용자 「조조로 화풍별 테스트 이미지 만들어줘. 각 화풍별 9장 72장」 — 화풍 여덟 × 세계 셋 × 세계 그림 · 근접 · 원거리. 2.3D 세계 그림은 v3 체형, 모든 일상컷은 자연광 · BODY LINE 줄(f6136c7) 뒤 지시문.
- 일상컷 장면은 화풍끼리 같게(계획기 조조 --fresh seed 41 · 53 에서 세계마다 가슴 위 근접 하나, 전신 · 3/4 원거리 하나 — 란제리 · 목욕 차림 뺌). 필터 거절 없음.

## 2026-11-07 · claude · 일상컷 자연광 · 몸 라인, 세계컷 체형(2.3D v3)
- 사용자 「조명 : 참고 그림 그대로 빼고 > 자연광」 — 일상컷 STYLE 줄(REF_STYLE)에서 lighting quality 를 뺐다(그림결 · 선 · 색 · 채도만 넘긴다). LIGHT 줄은 얼굴만 → 얼굴과 몸: 장면의 자연광이 제 방향 · 색온도로, 스튜디오 키 · 림 · 평평한 미용 조명 없음, 첨부 그림 조명은 넘기지 않음.
- 사용자 「세계컷과 일상컷에 허리 라인을 지금보다 얇게, 골반은 지금보다 좀 더 크게, 허벅지는 상단부만 지금보다 약간 굵게」 — 세계컷: 기본 화풍 kv_kmmo_23d v3(v1 + 체형 꼬리: 가늘게 조인 허리 · 넓고 둥근 골반 · 허벅지 위쪽만 조금 더 — 무릎 · 종아리는 가늘게, 2절 끝은 「현실적 사람 크기 안에서」). v1 · v2 는 기록.
- 사용자 「일상컷 케릭터에 몸 라인을 강조하는 문구 넣어줘」 — lib/prompt-spec.js CASUAL.bodyLine(BODY LINE: 첨부 그림의 체형에서 허리 더 가늘게 · 골반 조금 넓게 · 허벅지 위쪽 조금 더, 옷과 자세가 가슴 → 허리 → 골반 · 허벅지 곡선을 보이게) — 모든 화풍 일상컷(자연판 꼴도), GPT 구조형 「Body line」 칸.
- 검사 prompt-v2 — 일상컷 STYLE 줄에 조명 없음 · 몸 라인 줄(세계 그림엔 없음) · 자연광은 몸까지.

## 2026-11-07 · gpt · 유비 판타지 비교 원거리 8장 정면 교체
- data/style-compare.json — 2026-11-07-3 fantasy 원거리 설명을 정면·카메라 시선으로 변경하고 그림 revision을 갱신. 8개 화풍의 세계 그림과 앞 원거리컷을 참조해 다시 생성한 그림·썸네일은 put --replace로 교체하고 이전 해시·기록은 그림 저장소 records/replacement.json에 보존. 기준 판 한 장은 도구 필터 거절 뒤 높은 목선·불투명 블라우스와 긴 치마로 노출을 낮춤.
- styles.html — 교체된 갈래의 revision을 그림·썸네일 URL에 붙여 브라우저에 남은 이전 옆모습 캐시 대신 정면 그림을 요청.

## 2026-11-07 · gpt · 유비 메카 화풍 비교 8종 24장 추가
- data/style-compare.json — 2026-11-07-3 묶음의 mecha 칸에 유비 등록 설계와 8개 화풍의 생성기 프롬프트로 만든 세계 그림·근거리 일상컷·원거리 일상컷을 tools/style-compare.py put으로 추가. 비교 그림·썸네일·원문 지시문·참조와 원본 해시·구도 및 장신구 차이 검수는 그림 저장소의 비교 폴더에 보관.

## 2026-11-07 · gpt · 유비 판타지 화풍 비교 8종 24장 추가
- data/style-compare.json — 2026-11-07-3 묶음의 fantasy 칸에 등록된 유비 설계와 화풍 8종의 세계 그림·근거리 일상컷·원거리 일상컷을 tools/style-compare.py put으로 추가. 지시문·원본 해시·참조·검수 기록은 그림 저장소의 비교 폴더에 보관.

## 2026-11-07 · gpt · 유비 무협 화풍 비교 8종 24장 추가
- data/style-compare.json — 2026-11-07-3 묶음에 등록된 유비 설계와 화풍 8종의 세계 그림·근접 일상컷·원거리 일상컷을 tools/style-compare.py put으로 추가. 비교용 그림과 썸네일, 생성 지시문·원본 해시·참조·검수 기록은 그림 저장소 style-test/compare/ 아래에 보관하며 도감 등록 목록은 변경하지 않음.

## 2026-11-07 · gpt · 조조 메카 화풍 비교 원거리 8장 추가
- data/style-compare.json — 2026-11-07-2 묶음의 mecha 칸에 화풍 8종의 기존 원거리 일상컷을 tools/style-compare.py put --far-img로 추가. 극장 분장실 전신 장면과 하단 화풍 표기를 유지하고 원거리 설명을 연결. 도감 등록 없이 화풍 비교 탭에만 표시.

## 2026-11-07 · gpt · 조조 판타지 화풍 비교 원거리 8장 추가
- data/style-compare.json — 2026-11-07-2 묶음의 fantasy 칸에 8개 화풍별 기존 원거리 일상컷을 tools/style-compare.py put --far-img로 추가. 등불 축제 거리 전신 장면과 하단 화풍 표기를 유지하고 원거리 설명을 연결. 도감 등록 없이 비교 탭에만 표시.

## 2026-11-07 · gpt · 조조 무협 화풍 비교 원거리 8장 추가
- data/style-compare.json — 2026-11-07-2 묶음의 samguk 칸에 8개 화풍별 기존 원거리 일상컷을 tools/style-compare.py put --far-img로 추가. 등불 축제 거리의 전신 컷과 하단 화풍 표기를 유지하고, far 갈래와 장면 설명을 연결. 도감 등록 없이 비교 탭에만 표시.

## 2026-11-07 · claude · 화풍 비교 검사 — 최신 묶음 기준
- 다른 세션이 묶음 2026-11-07-2(화풍 8)를 올린 뒤 tests/screen.cjs 가 첫 묶음(화풍 7)의 칸 수를 기대해 실패 — 화면이 여는 최신 묶음의 화풍 수 · 갈래 수로 세고, 묶음 고르개(묶음 수)도 본다. 원거리 갈래 커밋(b4fff79)이 이 검사가 끝나기 전에 푸시됐다.

## 2026-11-07 · claude · 화풍 비교 — 원거리 일상컷 갈래
- 사용자 「원거리 일상컷도 있는데」 — 갈래 셋: 세계 그림(world) · 근접 일상컷(casual) · 원거리 일상컷(far, 파일 <화풍>_<세계>_far.webp). put --far-img · --far-note, 묶음에 kinds(있는 갈래 — sync 가 폴더에서 맞춤)와 far(세계별 원거리 장면 한 줄).
- styles.html — 묶음에 있는 갈래만 단추로, 기본은 셋 다. check 는 묶음의 kinds 만 본다. 앞 묶음 2026-11-07 은 kinds = 세계 그림 · 근접.

## 2026-11-07 · gpt · 화풍 비교 2026-11-07-2 — 조조 무협 8쌍
- data/style-compare.json — 조조 무협(samguk) 8가지 화풍의 세계 그림과 근접 일상컷을 tools/style-compare.py put으로 추가. 서재·손인사 장면과 하단 화풍 표기를 유지하고, 도감 등록 목록에는 넣지 않음. 동시 추가된 판타지·메카 목록과 설명은 sync 후 보존.
- sam-atelier-img/style-test/compare/2026-11-07-2/ — 세계 그림 8장·근접 일상컷 8장과 각각의 썸네일을 그림 저장소에 먼저 반영.

## 2026-11-07 · gpt · 조조 메카 화풍 비교 8쌍 추가
- data/style-compare.json — 2026-11-07-2 묶음에 화풍 8종의 메카 세계 그림과 근접 일상컷을 tools/style-compare.py put으로 추가. 화풍 표시가 있는 그림을 사용하고, 도감 등록 없이 화풍 비교 탭에서만 표시.

## 2026-11-07 · gpt · 조조 판타지 화풍 비교 8쌍 추가
- data/style-compare.json — 묶음 2026-11-07-2의 fantasy 칸에 화풍 8종의 세계 그림과 근접 일상컷을 연결. tools/style-compare.py put으로 그림 저장소의 style-test/compare/2026-11-07-2/에 webp와 썸네일 32개를 추가하고, 모델 식별자가 제공되지 않은 이번 생성은 ChatGPT 이미지 생성으로 표기.

## 2026-11-07 · claude · 화풍 비교 — 세션마다 세계 하나씩 올리기
- 사용자 「세션별로 메카, 판타지, 무협 다 따로 만들었는데 어떻게 업로드 하라고 얘기해야돼?」 — tools/style-compare.py put(열쇠 · 장수 · 화풍 · 세계 · 세계 그림 · 일상컷 → webp + thumb 를 묶음 폴더에, 목록 묶음을 맞춤 · 덮어쓰기 막음 · 묶음 하나에 장수 하나) · sync(폴더 파일로 목록을 다시 — 목록이 git 에서 부딪쳤을 때).
- check 는 빈 칸(아직 안 올린 세계)을 경고만, --strict 일 때만 실패. styles.html 묶음 고르개 — 제목 없는 묶음은 「열쇠 · 장수」. IMAGE_RULES 6절 — 세션에 줄 순서.

## 2026-11-07 · claude · 화풍 비교 — 묶음을 쌓기(덮어쓰기 없음)
- 사용자 「화풍탭에 이미지 올리면 덮어씌워지나? 아님 추가되나?」 → 「응 추가되게 바꿔주는데 날짜 겹치는건 어떻게돼?」 — 그림을 묶음 폴더로(sam-atelier-img style-test/compare/2026-11-07/). 묶음 열쇠는 날짜, 같은 날 또 올리면 날짜-2 · 날짜-3 …
- tools/style-compare.py — next [날짜](목록 · 그림 저장소 폴더 둘 다 보고 다음 빈 열쇠) · check(열쇠 꼴 · 겹침 · 묶음마다 화풍 × 세계 × 갈래 파일과 thumb).
- styles.html — 묶음이 둘 이상이면 위에 고르개(최신이 맨 위 · 기본), 주소 ?r=. 검사 tests/style-compare.py.

## 2026-11-07 · claude · 화풍 비교 탭 — styles.html
- 사용자 「각 이미지 공방에 네비게이션바에 화풍탭을 추가해서 비교하기 쉽게 올려줄래?」 — 머리 항해에 「화풍」(lib/workspace-ui.js PAGES, 도감 다음). styles.html — 조조를 화풍 일곱(2.3D 기본 · 기준 판 · 프로모 · 일본 리얼 CG · 일본 유화풍 · 게임 키아트 · 한국형 글로시)으로 세계 그림 셋 + 근접 일상컷, 예전 등록 그림 줄. 보기 화풍별 · 세계별, 갈래(세계 그림 · 근접 일상컷 · 예전 그림), 크게 보기, 주소 ?view=&w=&kind=.
- 그림 42장은 sam-atelier-img style-test/compare/(webp + thumb) — 등록 그림이 아니라 img.json · 도감 · 등록 워크플로와 무관. 목록 data/style-compare.json(rounds — 다음 비교 묶음은 여기에 더한다).
- 좁은 화면 항해 — 탭이 일곱이 되며 글자가 겹쳐, 599px 아래에선 탭이 제 폭을 지키고 줄을 옆으로 민다(lib/workspace.css). 판 번호 workspace.css v5 · words.js v7 · workspace-ui.js v4(모든 페이지, 게임 draft.html 은 그대로).
- 검사 tests/screen.cjs — 화풍 탭 · 화풍 일곱 칸 · 칸 수 · 세계별 · 예전 줄 · 크게 보기 · 넘침 없음(폰 · PC).

## 2026-11-07 · claude · 화풍 키 kv_anime_gloss — 포켓몬 공방 애니 광택
- 사용자 「포켓몬 공방의 애니광택 도 등록해줘」 — pkm-atelier anime_gloss(data/concept-mecha.json) 의 머리말 · STYLE · 끝맺음 빛을 kv_jp_paint 와 같은 틀(CHARACTER · COSTUME · COMPOSITION · ANATOMY AND FINISH, 인물 · 옷 · 장면은 설계표)에.
- 색 줄 — 세력 색을 흰 · 은 저채도 파스텔 안에서, 가장 짙은 것이 강조색 하나. 재질 줄 — 젖지 않은 자연광 윤기. 일상컷 피부 광택 기본 soft(은은하게).
- 생성기 화풍 고르개에 자동으로 뜬다. 검사 prompt-v2 — 장수 279 × 세계 3 빈 칸 없음.

## 2026-11-07 · claude · 생성기 화풍 고르개 — 빈 칸 고침
- 사용자 「칸만 생기고 값이 안보이는데」 — 페이지(prompt.html)는 새 판인데 브라우저가 lib/studio.js?v=4 옛 판을 캐시에서 써 목록을 못 채웠고, .style-pick {display:flex} 가 hidden 을 덮어 빈 칸이 드러났다.
- 스크립트 판 번호 올림(studio.js v5 · words.js v6 — 모든 페이지 · prompt-spec.js v2 · prompt-sam.js v2 · studio.css v5), .style-pick[hidden] {display:none}.

## 2026-11-07 · claude · 생성기 화풍 고르개
- 사용자 「생성기에 화풍추가해주고, 변경 기능 만들어줘」 — prompt.html 위에 화풍 고르개(select). 맨 위 「기본 — 한국 MMORPG 2.3D」(값 '' — 늘 그때의 기본 화풍), 그 아래 style.json 의 다른 판 여섯(게임 키아트 2.5D · 한국형 글로시 · 한국 MMORPG 프로모 · 한국 MMORPG 기준 판 · 일본 모바일게임 리얼 CG · 일본 유화풍). prompt2(구조판 v2)는 그대로 고정.
- 고르면 지시문 · 파일 이름(<장수>_<세계>_<화풍>_f.webp) · 기록 · 피부 광택 기본이 그 화풍으로. 주소 ?style= 로도, 기기에 stylePick 으로 기억(옛 saved.style 은 여전히 안 읽음).
- 글 lib/words.js studio.style · studio.style.default · studio.style.pick, 꾸밈 lib/studio.css .style-pick. 검사 tests/screen.cjs — 목록 맨 위 기본 · 고르면 지시문이 Use case 꼴 · 파일 이름 · 기본으로 돌아오면 조립기와 같다.

## 2026-11-07 · claude · 일상컷 얼굴 자연광 공통 · 화풍 키 kv_jp_paint
- 사용자 「일상컷에서는 얼굴에도 자연광 느낌을 추가해줄래?」 → 「이거 화풍추가랑 자연광은 일상컷 공통으로 넣어줘」.
- 얼굴 자연광 — lib/prompt-spec.js CASUAL.faceLight(LIGHT: 한 줄 — 장면의 빛이 제 방향 · 색온도로 얼굴에, 눈썹 · 코 · 턱 밑 그늘, 주변 반사광, 따로 노는 스튜디오 조명 없음. 첨부 그림의 조명을 얼굴에서만 덮어쓰고 그림결은 그대로). buildCasual 이 피부 광택 줄 다음에 모든 화풍 일상컷에 싣는다(자연판 꼴도). lib/prompt-gpt.js 가 「Light on her face」 칸으로 옮긴다. 조운 일상컷 아홉으로 시험(빛이 장면 색으로 얼굴에 묻음).
- 화풍 키 kv_jp_paint(일본 유화풍 게임 일러스트, 시험 키) — 사용자가 가져온 두 번째 조운 지시문 꼴. 머리말 · STYLE · 재질 줄 · 구도 · ANATOMY AND FINISH 는 그 글, 나머지는 설계표. 기본 화풍은 그대로 kv_kmmo_23d.
- 검사 prompt-v2 — kv_jp_paint 장수 279 × 세계 3 빈 칸 없음, 일상컷 자연광 줄이 모든 화풍에 있고 세계 그림엔 없음.

## 2026-11-07 · claude · 화풍 키 kv_jp_mobile — 일본 모바일게임 리얼 CG
- 사용자가 가져온 일본 리얼 모바일게임 조운 지시문을 공방 꼴로 옮김(사용자 「이것도 옮겨줘」). 머리말 · STYLE · 재질 줄 · 구도 · ANATOMY 는 그 글 그대로, 인물 · 옷 · 실루엣 · 색 · 노출 · 장면은 설계표에서. 기본 화풍(kv_kmmo_23d)은 그대로.
- buildKv 에 outSwap(판마다 공용 줄 속 낱말 바꿔 적기) — jp 판은 노출 줄의 「keep the costume WORLD describes」 를 「described above」 로.
- 검사 prompt-v2 — 장수 279 × 세계 3 이 jp 꼴로 빈 칸 없이. docs/STYLE_LAB.md 표에 한 줄.

## 2026-11-06 · claude · 일상컷 피부 광택 — 단계 고르기
- 사용자 「그 일상컷 광택효과를 선택 할 수 있게하자. 단계별로」 — 일상컷 장면에 gloss 칸(lib/prompt-spec.js CASUAL.glosses): matte 광택 없음 · soft 은은하게 · dewy 촉촉하게 · glossy 반짝이게. 모두 SKIN: 한 줄이라 GPT 구조형 「Skin finish」 로 그대로 간다.
- 안 고르면 화풍 기본(style.json casualSkin — kv_kmmo_23d 는 dewy 와 같은 글이라 지금까지 지시문 그대로). 조립부 buildCasual 이 고른 단계 → 화풍 기본 순, glossDefault 내보냄.
- 생성기 일상컷 「피부 광택」 단계(머리 변화 다음) · prompt-pack casual.<자리>.gloss · 검사 prompt-v2(네 단계 · dewy = 기본 글 · 고르면 그 줄 하나만, 나머지 지시문은 같다).

## 2026-11-06 · claude · 실루엣 — 장수마다 고르게 나눈 설계값
- 사용자 「우리 실루엣 추가했잖아. 그것도 장수마다 고르게 분배하자」 — 장수 279명 × 세 세계에 실루엣 설계값 worlds.<세계>.sil(설계표). tools/sil-spread.py 가 역할(장수 · 책사 · 문관 · 군주)에 어울리는 갈래 안에서 가장 덜 쓰인 갈래를 골랐다 — 무협 · 판타지 갈래마다 19~21명, 메카 15~16명.
- 관우는 사용자가 고른 세계컷(1,2,1)에 맞춰 무협 cape_general · 판타지 gown_armor · 메카 skirt_plate 로 먼저 박았다.
- 생성기 실루엣 단계 — 안 고르면 「장수 설계값」(이름 표시), 새 「자유」(free)는 실루엣 없이. 조립부 silOf(고른 값 → 설계값 → free 면 없음). prompt-pack 도 같은 규칙.
- 검사 — prompt-v2(모든 장수 · 세계에 표의 값 · 갈래별 차이 3 이하 · 안 고르면 설계 실루엣이 들어감), prompt-gpt(자유면 실루엣 줄 없음).

## 2026-11-06 · claude · 관우 얼굴 — 짧은 얼굴 · 덜 째진 눈
- 사용자 「얼굴 길이를 좀 줄이고, 째진 눈을 좀 보완해야 될 거 같아」 — 세 세계 공통 얼굴(worlds.samguk) 얼굴형 oval → heart, 눈 narrow_upturned → almond_wide, 앞머리 none → side_swept(드러난 이마가 얼굴을 길게 보이게 함).
- 눈꼬리 eye_tilt up → level, 성정 줄 'long phoenix eyes' → 'gracefully lifted almond eyes'. 봉황 눈 기운은 윙 아이라인(mark)만으로 남김. 요약 · face_note 함께 고침.

## 2026-11-06 · claude · 관우 피부 warm_beige
- 설계표 관우 — 피부 golden_tan → warm_beige, 요약도 「붉은 기 도는 따뜻한 베이지 피부」. 붉은 기는 성정 줄(ruddy red-tinged complexion)로 남김(사용자 「구리빛 피부가 문제같네」 → 「1번으로 해줘」).

## 2026-11-06 · claude · kv_kmmo_23d — 「small」 얼굴 뺌
- kv_kmmo_23d v1 2절 「A small, refined, beautiful face」 → 「A refined, beautiful face」 — 머리가 작게 그려지는 쪽을 덜게. 등신 줄(natural 낱말)은 실사로 끌까 봐 넣지 않음(사용자 「1번만 해볼까」).

## 2026-11-06 · claude · 관우 얼굴 설계 부드럽게
- 설계표 관우 — 무협 얼굴형 long → oval, 눈썹 straight_thick → angled_sharp, 코 aquiline → straight_narrow, 입술 thin_long → soft_medium, 표식 red_lip → winged_liner. 봉황 눈 · 녹색 눈 · 구릿빛 피부 · 긴 포니테일 그대로(사용자 「리얼해서 그런가 못생기게 나오네」 「붉은 입술도 너무 튀니까 다르게 가자」).

## 2026-11-06 · claude · 일상컷 하관 — 참고 그림 얼굴형 기준
- API 일상컷 FACE 줄(lib/prompt-sam.js REF_FACE)에 각도 문장 — 낮은 · 높은 카메라 · 턱 괴기 · 옆모습 · 돌아보기에서도 참고 그림의 얼굴형 · 턱 길이 · 얼굴 길이 대 폭 비율, 원근 · 자세가 하관을 늘이거나 턱을 무겁게 하지 않는다. GPT 구조형(lib/prompt-gpt.js)의 「small, soft chin」 절대 표현도 같은 참고 그림 기준 문장으로(사용자 「래퍼런스 이미지의 얼굴형을 유지한다 이런식으로」).

## 2026-11-06 · claude · 새 화풍 열쇠 kv_kmmo_23d — 기본
- data/style.json — kv_kmmo_lock v6 · v7 을 새 열쇠 kv_kmmo_23d v1 · v2 로 떼어 냈다, 기본 화풍 kv_kmmo_23d(v1). kv_kmmo_lock 은 v5 까지(조조 v5 그림 보존). 검사 prompt-v2 는 기본 판을 읽게. 문서 AGENTS · IMAGE_RULES · IMAGE_AUTOMATION · STYLE_LAB(사용자 「v6는 화풍키 새로해서 올려줘. 기존에 올라가있는건 보존해주고」).

## 2026-11-06 · claude · 기준 판 current v7 → v6
- kv_kmmo_lock current 를 v6 으로 — 일상컷은 v6 꼴(피부 광택 줄 포함). v7 자연판은 기록으로 남김(조조 같은 계획 시험에서 옷이 모두 남색으로 몰림, 사용자 「일상컷은 v6로 가자」).

## 2026-11-06 · claude · 기준 판 v7 — 자연판 일상컷
- kv_kmmo_lock v7(current) — 일상컷 조립을 자연판 꼴로(casualNatural, lib/prompt-sam.js buildCasual): identity-preserve 편집 · 정체성과 화풍 잠금 · 옷 · 장소 · 자세 · 구도만 바꾸기, 옷은 세계 그림 팔레트 허용, 강도 · 노출 축 · 피부 광택 · 각도 강제 줄 없음. 계획기 칸은 SCENE 블록으로, 표정 꼬리 · 크롭 · 시대 · 무기 장신구 줄 유지. GPT 구조형(lib/prompt-gpt.js)은 그대로 낸다. 검사 casual-plan · prompt-gpt · screen 을 새 꼴에 맞춤(사용자 「자연판 꼴로 바꾸고 광택 줄은 빼줘」).

## 2026-11-06 · claude · 기준 판 v6 — 2.3D 세계 그림 꼴 · 역할 × 세계 의상 문장
- kv_kmmo_lock v6(current) — 세계 그림 머리말 · STYLE · CHARACTER · COSTUME AND EQUIPMENT · POSE AND SETTING 꼴(사용자 2.3D 지시문), 역할 × 세계 의상 열두 칸(costumeRole), 노출 줄 유지. lib/prompt-sam.js buildKv — 머리말에 장수 이름 채우기 · costumeRole · 칸 사이 빈 줄(sectionGap). 검사 tests/prompt-v2.cjs · screen.cjs 를 판 틀에 맞춤(사용자 「노출 줄 넣어서 v6으로 생성기에 넣어줘」).

## 2026-11-06 · claude · 기준 판 v5 — user_kv 1절 · 일상컷 피부 광택
- kv_kmmo_lock v5(current) — 머리말 · 1절을 사용자 영문 네 칸(user_kv)으로, 2 · 3 · 4절 틀을 그 말투로. 일상컷에만 촉촉한 피부 광택 줄(casualSkin, lib/prompt-sam.js buildCasual). GPT 구조형 일상컷은 SKIN 줄을 Skin finish 칸으로(lib/prompt-gpt.js). 검사 tests/prompt-v2.cjs — 일상컷엔 있고 세계 그림엔 없다(사용자 「2번으로 생성기 기본 판에 넣어줘」).

## 2026-11-06 · claude · 기준 판 v4 를 기본으로
- kv_kmmo_lock current v3 → v4(볼륨 문장 · 기본 노출 줄). 검사 tests/prompt-v2.cjs 에 v4 줄 확인(사용자 「v4로 생성기 기본 바꿔줘」).

## 2026-11-06 · claude · 기준 판 v4 후보 — 볼륨 · 기본 노출
- kv_kmmo_lock v4(아직 current 아님 — v3) — 2절 체형 뒤 옛 kr_mmorpg 볼륨 문장(bodyTail), 3절에 기본 노출(과감) 줄을 늘(exposureAlways). v1~v3 조립기는 기본 노출이면 노출 줄을 뺐다. 조조 세 세계 시험(사용자 「맘에 드는건 볼륨감이랑, 의상 노출정도」).

## 2026-11-06 · claude · 기준 판 v3 — 머리색만 저채도
- kv_kmmo_lock v3 — v2(전체 저채도)가 뿌옇게 나와 v1 + 머리만 저채도. 1절 머리 줄 + 2절 머리색 낱말에서 vivid · bright · glossy · polished 를 빼고 「muted, low-saturation」(hairMute, lib/prompt-sam.js buildKv). 마량 머리 채도 0.56 → 0.35, 전체는 그대로(사용자 「머리색만 채도를 낮게 해줘. 지금 너무 뿌옇게 됐어」).

## 2026-11-06 · claude · 기준 판 v2 — 저채도
- kv_kmmo_lock v2 — 1절에 COLOUR LOCK(저채도 · 눌린 색, 3절 색도 저채도판, 밝은 · 네온 색 없음). v1 은 기록으로. 마량 2.6 평균 채도 0.26 → 0.20(사용자 「2.6은 색을 좀 밝게 쓰니까 채도를 낮은색 위주로」).

## 2026-11-06 · claude · 기준 판 작은 눈 낱말
- kv_kmmo_lock swap 에 eye_size small → 「small, narrow eyes」 — 설계 문구 「smaller, narrower eyes than usual anime proportion」 이 장수 96명 2절에 anime 낱말을 넣고 있었다(마량 시험에서 찾음). 검사 tests/prompt-v2.cjs 에 2 · 3 · 4절 애니 낱말 없음.

## 2026-11-06 · claude · 도감 화풍 고르개 · 초선 연핑크
- 도감 dex.html — 화풍 고르개(#dex-style). 처음은 기본 화풍(kv_kmmo_lock), 그림 있는 앞 화풍(kr_mmorpg …)은 골라서 따로. 고른 화풍의 그림만 세계 칸 · 일상컷 · 크게 보기 · 진행 수에 — 다른 화풍 덧줄은 뺐다. 즐겨찾기에서 다른 화풍 그림으로 오면 그 화풍으로(사용자 「도감에 옛날 버전은 따로보게 셀렉트박스로 화풍 선택」).
- 설계표 초선 — 장수 몫 palette(연핑크 · 블러시 로즈 · 상아 · 로즈골드, 라일락 포인트) · 메카 설계(worlds.mecha.design). 조립기는 장수 palette 가 무리 · 세력 색을 이긴다, 검사기는 palette 의 en · ko 확인(사용자 「초선은 연핑크 위주로」).

## 2026-11-06 · claude · 기본 화풍 kv_kmmo_lock
- data/style.json 에 kv_kmmo_lock(format kv) — 머리말 · 1절 · 2절 틀 · 세계 장르 · 3 · 4절 틀 · swap(히메컷 · 울프컷 · 한쪽 눈 앞머리 · 버튼 코 · 처진 눈 · 큰 동그란 눈 · 큰 눈) · faceWorld(samguk). 기본 화풍을 kr_mmorpg → kv_kmmo_lock(사용자 「응 생성기에 넣어줘」 「기본 화풍으로」).
- lib/prompt-sam.js buildKv · bodyText, 일상컷은 화풍 글 없는 판도 「첨부 그림 그대로」 STYLE 자리, tools/prompt-pack.cjs 는 kv 세계 그림을 구조형으로 옮기지 않고 그대로. 검사 tests/prompt-v2.cjs(기준 판 837장 — 세 세계 같은 얼굴 · 흔들리는 값 없음 · 네 칸) · prompt-gpt · screen 고침.

## 2026-11-06 · claude · 기준 판 kv_kmmo_lock
- docs/STYLE_LAB.md 에 kv_kmmo_lock — 한국 MMORPG 반실사 1절 + FACIAL DESIGN LOCK + GENRE LOCK, 세 세계 같은 얼굴 · 헤어, 흔들리는 값 바꿔 끼우기, 손에는 지정한 물건만. 조조 · 맹획 전문 예시(사용자 「응 저장해줘」).
- IMAGE_RULES.md 1절 — 이 판으로 그릴 땐 세계마다 2~3장 → 사용자가 고른 뒤 일상컷, GPT 세션도 고른 장만 올림(사용자 「각 세계별로 2~3개씩 생성해서 내가 보고 난 뒤에 일상컷」).

## 2026-11-06 · claude · 맹획 미형 + 태닝 되돌림
- 564d28c(맹획 golden_tan · 미형 값) 되돌림 — 사용자 「원래가 낫네」. 설계표 맹획은 다시 bronze · 큰 눈 · 동그란 코 · 판타지 울프컷 · 메카 히메컷.

## 2026-11-05 · claude · 2D · 3D 갈래 열쇠 넷
- docs/STYLE_LAB.md 에 kv_2d_film(극장판 애니) · kv_2d_thick(두꺼운 칠) · kv_3d_real(실사풍) · kv_3d_paintover(렌더 덧칠 키아트) 1절 — 2D · 3D 여섯 갈래씩 시험 중(사용자 「2d는 2,3 3d는 3,6 추가해줘」).

## 2026-11-05 · claude · 반실사 갈래 열쇠 셋
- docs/STYLE_LAB.md 에 kv_semireal_painterly(회화) · kv_semireal_glossy(글로시) · kv_semireal_cinematic(시네마틱) 1절 — 반실사 여섯 갈래 시험 중 1 · 2 · 5번(사용자 「1,2,5 키로 넣어주고」).

## 2026-11-05 · claude · 조운 기준 화풍 세 갈래 열쇠
- docs/STYLE_LAB.md 에 영문 네 칸 화풍 셋 — kv_2d_anime(2D 애니 키비주얼) · kv_semireal_painted(반실사 페인팅) · kv_3d_stylized(스타일라이즈드 3D 렌더). 1절만 다르고 2절(조운) · 3 · 4절(세계별 의상 · 장면)은 공통(사용자 「각 화풍을 우선 키값으로 저장해줘」).

## 2026-11-05 · claude · 군웅 무리별 세력색
- 설계표 군웅 무리(camp) 열셋에 palette(en · ko) · persona · 메카 설계 문장 — 동탁군 핏빛 진홍 · 여포군 진홍 · 원소군 황금 · 남색 · 원술군 노랑 · 자주 · 공손찬군 흰색 · 은 · 형주 청록 · 익주 숲빛 녹색 · 한중 쪽빛 · 서량 모래색 · 남만 청동금 · 진홍 · 비취 · 황건 노랑 · 한 조정 검정 · 주홍 · 재야 생베 · 대나무. 그 밖의 제후는 군웅 색 그대로(사용자 「군웅들도 각각 세력색을 넣자」).
- 생성기 v1 FACTION 줄 · 메카 FACTION FRAME, v2 3절 색 · 세력 프레임 · 4절 색이 무리 것을 먼저 쓴다(lib/prompt-sam.js card 에 camp). 검사 tests/prompt-v2.cjs 에 무리 색 확인.

## 2026-11-05 · claude · 맹획 피부 bronze
- 설계표 맹획 피부 deep_brown(짙은 갈색) → bronze(청동빛 갈색). 짙은 피부가 그림을 어둡게 끌고 가서(사용자 「bronze로 바꾸고」).

## 2026-11-05 · claude · v2 메카 2D 고침 되돌림
- lib/prompt-spec.js · lib/prompt-sam.js · data/style.json — 0d4c752 · 06cd36e(큰 눈 문구 · 머리 영어 용어 · 메카 광원 · SF 게임 키 비주얼 · 눈꼬리 모순)를 되돌림. 사용자 「방금거 고치기 전으로해서 외형 설계만 판타지에 맞춰서 세계별 컷 만들어줘」

## 2026-11-05 · claude · v2 기본 화풍 glossy_plain · 생성기 실루엣 단계
- data/style.json — glossy_plain: glossy_sf_kv 원문에서 애니메이션 말(일본 애니메이션풍 미형 · 일본 미소녀 조형 · 애니메이션식 이상화 · 단순화)만 지운 판, 반실사 얼굴 문단 · 애니 얼굴 문단 없음. 사용자 「v2 glossy 화풍 … 애니메이션 문구 지운걸로 기본 그림체 해줘」 — lib/studio.js · lib/words.js · prompt2.html · AGENTS.md 의 v2 화풍을 glossy_plain 으로(anime_kv · glossy_kv 는 기록)
- lib/studio.js · lib/words.js — 세계 그림 단계에 「실루엣」(자세·표정 다음): 세계마다 갈래 단추(설명 한글), 자유 · 랜덤 · 여기부터 다시, 자세 칸의 고르개는 뺐다. 사용자 「생성기쪽에 실루엣 선택하는것도 추가해줘」 · IMAGE_RULES.md · tests/prompt-v2.cjs

## 2026-11-05 · claude · 프롬프트 v2 화풍을 얼굴 애니판(anime_kv)으로
- data/style.json — anime_kv: glossy_kv 에서 얼굴 칸만 애니메이션(일본 애니풍 미형 · 깔끔한 색선 · 셀 음영 · 큰 반짝이는 눈 · 콧방울 없는 작은 코 · 볼 홍조), 몸 · 옷 · 배경은 고광택 그대로, 부정 칸은 반실사 · 실사 얼굴을 막음. 사용자 「얼굴만 애니판으로 화풍 판 정리해서 v2에 넣어줘」 — 초선 세계 셋 · 일상컷 아홉 장 시험과 글자까지 같은 지시문
- lib/studio.js · lib/words.js · prompt2.html · AGENTS.md — v2 탭 화풍이 anime_kv, glossy_kv 는 앞 판으로 남김 · tests/prompt-v2.cjs(두 판 다 구조판, anime_kv 얼굴은 애니)

## 2026-11-05 · claude · glossy_kv 형태 언어 문장 고침
- data/style.json — 얼굴 반실사 교체 때 「…반실사 캐릭터 조형한 반실사 표현」 으로 겹쳐 붙은 형태 언어 문장을 「…반실사 캐릭터 조형」 으로(1절 다섯 곳)

## 2026-11-05 · claude · glossy_kv 얼굴을 반실사로
- data/style.json — glossy_kv 1절(기본 · 세계 몫 · 실루엣판 모두): 사용자 표대로 「일본 애니메이션풍 미형 → 반실사 미형」 · 「일본 미소녀 조형 → 눈꺼풀 · 코 · 입술 · 볼 입체를 연속 명암으로 묘사하는 반실사 조형」 · 「애니메이션식 이상화 → 지정 비례 유지한 반실사 정제」, 형태 언어 아래 「얼굴 작화 기준」 한 문단, 부정 칸 다섯(과도하게 단순화된 애니 얼굴 · 코끝만 · 콧방울 · 눈꺼풀 생략 · 선으로만 눈 · 입 · 매끈하기만 한 얼굴)

## 2026-11-05 · claude · 실루엣이면 허벅지 노출은 실루엣이 허락하는 방식으로
- lib/prompt-spec.js — 무협 · 판타지 expoSil: 「허벅지가 보이는 트임」 → 「실루엣이 허락하는 방식 하나로(짧은 하의 · 갑옷 사이 · 원래 있는 트임), 노출을 위해 긴 치마나 끌리는 겉자락을 새로 만들지 않음」. 초선 · 조운 24장이 모두 긴 트임 치마였다 — 이 문구로 야성 전사 · 용비늘 · 망토 장수가 처음으로 제 실루엣이 나왔다(사용자 「응 노출 줄 고쳐서 3장만 뽑아줘」)

## 2026-11-05 · claude · 실루엣이면 1절 천 낱말 · 인물 특징을 낮춘다
- data/style.json — glossy_kv section1_sil(무협 · 판타지): 비단 · 거즈 · 벨벳 · 흐르는 주름 · 비치는 천을 빼고 부정 칸에 「실루엣에 없는 끌리는 겉치마 · 비치는 겉자락」, 1절의 「비치는 천를」 오타도 고침
- lib/prompt-spec.js · lib/prompt-sam.js — 실루엣이면 「캐릭터가 묻어나는 곳」 앞에 「장신구 · 문양 · 색으로만(옷 모양은 실루엣대로)」. 조운 시험(실루엣이 역할 옷은 이겼지만 은빛 갑옷 특징 · 끌리는 겉자락이 남았다) 뒤 사용자 「B로 고쳐서 초선 6장 다시 뽑아줘」 · tests/prompt-v2.cjs

## 2026-11-05 · claude · 실루엣이면 규칙 · 노출에서 옷 종류를 뺀다
- lib/prompt-spec.js · lib/prompt-sam.js — 무협 · 판타지에서 실루엣을 고르면 3절 「지켜야 할 것」 · 「노출 범위」 를 옷 종류(장포 · 치마 자락 · 가운)를 말하지 않는 판(rulesSil · expoSil)으로. 초선 2판에서 이 두 줄이 장포 · 가운을 다시 불렀다(사용자 「응 고쳐서 6장 다시 뽑아줘」) · tests/prompt-v2.cjs

## 2026-11-05 · claude · 실루엣을 고르면 역할 옷보다 먼저
- lib/prompt-sam.js · lib/prompt-spec.js — 무협 · 판타지에서 실루엣을 고르면 3절 프레임 종류의 역할 옷(문관 장포 · 재상 코트 …)을 빼고 실루엣 줄에 「역할 옷 · 특징 · 장비보다 우선」, 판타지 디자인 방식 맨 앞에 「서양 옷만 — 한푸 소매 · 엇갈린 깃 · 동양풍 겉옷 없음」, 영문 OUTFIT SILHOUETTE 줄에도 우선 한 마디. 초선 시험(사용자 「api로 9장 뽑아줘」 — 메카는 실루엣이 먹었고 무협 · 판타지는 문관 장포가 덮었다) · tests/prompt-v2.cjs

## 2026-11-05 · claude · 무협 · 판타지 실루엣 갈래
- lib/prompt-spec.js — SILHOUETTES(세계마다): 무협 열넷(경갑 무희 · 중갑 장군 · 장포 책사 · 궁중 예복 · 기마 무장 · 협객 · 망토 장수 · 털 망토 변방 · 비단 피백 · 겹치마 갑주 · 물소매 무희 · 경장 자객 · 봉관 · 궁수 경장), 판타지 열넷(판금 기사 · 가벼운 정찰 · 망토 마법사 · 드레스 갑주 · 전투 마법사 · 성기사 망토 · 날개 장식 · 흑기사 가시 · 엘프풍 우아 · 야성 전사 · 귀족 장교 코트 · 사제 예복 · 용비늘 갑주 · 왕관 예장). 사용자 「무협, 판타지 실루엣 갈래도 만들어줘」
- lib/prompt-sam.js · lib/studio.js · lib/words.js · lib/prompt-gpt.js · tools/prompt-pack.cjs — 실루엣 고르개가 세 세계 다(프롬프트 · 프롬프트 v2), 무협 · 판타지는 OUTFIT SILHOUETTE 한 줄 · 구조판 3절. 안 고르면 지시문 그대로 · 검사 둘 · IMAGE_RULES.md

## 2026-11-05 · claude · 프롬프트 v2 탭 — 구조판 지시문(glossy · 실루엣 선택)
- prompt2.html · lib/studio.js · lib/workspace-ui.js · lib/words.js — 머리 메뉴에 「프롬프트 v2」, 같은 생성기를 v2 로(화풍 glossy_kv 고정 · 세계 그림만 · 따로 저장). 사용자 「프롬포트 탭 하나 더 만들어서 v2로 glossy1에 실루엣 선택형으로 하나 만들자」 「원소공방 참고하면 될 거 같아」
- lib/prompt-sam.js buildStruct · lib/prompt-spec.js STRUCT — 원소 공방 구조판을 삼국지 꼴로: 공통 규칙 → 1절 → 2절 외형(한글 표, 체형 여덟 칸은 하체 현실 비율) → 3절 의상은 그림이(프레임 · 세력 · 색 · 규칙 · 노출 · 메카 실루엣 한글) → 4절 장면
- data/style.json — glossy_kv(구조판, 무협 · 판타지 1절은 SF 낱말을 갑옷 · 비단 · 판금으로). 기본 화풍 · 프롬프트 탭은 그대로 · tests/prompt-v2.cjs · AGENTS.md

## 2026-11-05 · claude · 메카 실루엣 선택 칸
- lib/prompt-spec.js — MECHA_SILHOUETTES 열여덟(슬림 보디슈트 · 중장갑 강습 · 날개 바인더 · 장갑 치마 · 장갑 롱코트 · 떠 있는 유닛 · 보조 팔 · 대형 등짐 · 경량 고기동 · 후광·관 · 장갑 분리 · 전신 장갑 · 골격 노출 · 대형 팔다리 · 기사 갑주 · 망토판 · 꼬리 유닛 · 부유 링). 사용자 「실루엣 종류를 많이 넣어서 랜덤이든 선택이든」 「장갑 분리형, 전신장갑형 등등」 「옵션으로」
- lib/prompt-sam.js · lib/studio.js · lib/words.js — 메카 세계 그림 자세 칸에 「메카 실루엣」 고르개, 고르면 세계 글 뒤 MECHA SILHOUETTE 한 줄(큰 덩어리만, 세부는 그림이), 안 고르면 지금과 글자까지 같다
- lib/prompt-gpt.js · tools/prompt-pack.cjs — 구조형 옷 칸으로 옮기고 settings 의 shot.frame 을 받는다 · tests/prompt-gpt.cjs · IMAGE_RULES.md

## 2026-11-05 · claude · 화풍 실험 기록 — 글로시 판 · 조운 세 세계
- docs/STYLE_LAB.md — semireal_painterly_gloss: 회화 채색에 얼굴 물광 · 몸 윤기 · 고광택 갑옷. 조운 메카 · 무협 · 판타지 구조형 지시문 셋(사용자 「메카는 된거 같고」 「잘 나온거 같아」) — 창은 몸 옆 거의 수직, 위끝은 뭉툭한 물미
- AGENTS.md — 판 여섯

## 2026-11-05 · claude · 화풍 실험 기록 — 파스텔 판 더하기
- docs/STYLE_LAB.md — 사용자 「원래는 이건데 구조에 맞게 옮겨달라고 했거든」: 받은 구조형 2번이 1번과 글자까지 같게 옮겨져 있어(파스텔이 빠짐) 2번 원문에서 다시 옮겨 pastel_semireal 로 더했다. 1번 · 2번 원문도 같이 적고, 1번이 같은 지시문의 편차라고 적었던 판단을 고쳤다
- AGENTS.md — 판 다섯

## 2026-11-05 · claude · 화풍 실험 기록 — 네 칸 구조형 판 넷
- docs/STYLE_LAB.md — 사용자 「다 적어두고 화풍키 정해줘」: 1번 지시문 → semireal_painterly(추천, 2번 지시문은 1번과 같아 같은 판의 두 번째 장), 3번 → glossy_sf_kv, 조운 메카 첫 판 → semireal_smooth, 문앙 메카 판 → semireal_cinematic. 공통 규칙 · 작화 칸 원문과 시험한 2 · 3 · 4번 칸
- AGENTS.md — 문서 표에 한 줄

## 2026-11-04 · claude · 크게 웃는 입 남은 넷 정리
- data/sam-design.json — 강유 · 육손 · 원소 · 문앙 입술 wide_smile(크게 웃는 입) → full_wide(넓고 도톰한 입술). 11-03 「호탕하게 웃는 얼굴은 빼자」 때 돌림 목록에서만 빠지고 이미 받은 장수에 남아 있었다(사용자 「응 설계값 채워줘」 — 문앙 메카 구조형 대조에서 찾음)
- tools/sam-design.py — check 가 wide_smile 을 막는다

## 2026-11-04 · gpt · 맹획 18장 화풍 v4로 재작업
- sam-atelier-img/img/맹획_* · records/맹획/ — 현재 생성기 화풍 v4의 현실적인 하체 비율로 세계 3장·각 세계 기준 원본을 첨부한 일상 15장 재생성. 1024×1536 WebP 품질 90·method 6, 실제 제출 지시문·원본·결과·참고 해시 및 검수 보존. 배경 인물·의상·구도·손 위치·피부색 등 계획 차이 12장은 qa.passed=false 유지
- sam-atelier-img/records/replacement.json · records/맹획/rework-20261104-626ae.json — 요청한 18개 파일만 교체, 이전 WebP·원본 해시와 기록·계획·설정 보존. 삼국시대 일상5 안전 거절 후 같은 지시문 한 번 재시도로 성공
- data/img.json — 기존 맹획 18개 파일 이름과 최초 등록일 유지, 등록 도구 대조에서 새 후보 0개. 일상 세 세계 계획·중복 검사 통과. 공용 blob:none Git 데이터와 작업별 sparse worktree·브랜치 재사용, 연결된 GitHub로 비강제 fast-forward 반영


## 2026-11-04 · gpt · 맹획 세계 3장·일상 15장 생성 및 도감 등록
- sam-atelier-img/img/맹획_* · records/맹획/ — 생성기 영문 세계 지시문과 구조형 일상 지시문으로 18칸 생성, 일상마다 해당 세계 원본 첨부. 1024×1536 WebP 품질 90·method 6, 실제 제출 지시문·원본·결과·참고 해시와 AI 검수 보존. 장신구 수·머리 길이·시선·자세·노출 등 계획과 다른 17장은 qa.passed=false 유지
- sam-atelier-img/records/맹획/*-casual-plan.json · generation-settings.json · samguk-initial-blocked.json — 세 세계 동시 계획으로 필수 두 갈래·시대 배분·세계 간 장면 중복 검사. 삼국시대 첫 요청 안전 거절 후 생성기 low 노출로 조정해 성공, 원문과 거절 내역 보존
- data/img.json — 등록 도구로 맹획 18개 파일만 추가, 기존 다른 장수 807개 파일·도감 항목·최초 등록일 보존. 공용 blob:none 저장소와 별도 sparse worktree·작업 브랜치 사용. CLI push 인증 부재로 연결된 GitHub를 통한 비강제 fast-forward 반영




## 2026-11-04 · claude · 하체 과장 줄이기 — 화풍 v4 · GPT 구조형 체형 줄
- data/style.json — kr_mmorpg v4: 볼륨은 가슴에, 골반 · 허벅지는 「현실적인 사람 비율 · 긴 다리 · 과장된 허벅지 · 골반 · 하체 쏠림 없게」(사용자 「gpt쪽이 너무 과장되게 나와서 그래」 「하체가 너무 비현실적이야」 — 맹획 GPT 그림)
- lib/prompt-gpt.js — 일상컷 · 세계 구조형 체형 줄도 같은 상한
- IMAGE_RULES.md — 체형 규칙에 하체 현실 비율 한 줄

## 2026-11-04 · gpt · 축융 세 세계 기준컷과 일상 15장 추가
- sam-atelier-img/img/축융_* · records/축융/ — 기존 축융 시안과 기본 kr_mmorpg 생성기 지시문으로 삼국시대·중세 판타지·메카 기준 각 1장, 해당 세계 원본을 첨부한 일상 각 5장, 총 18장. 1024×1536 WebP 품질 90·method 6, 원본·결과·실제 첨부 원본 해시와 제출 지시문·AI 검수 보존
- sam-atelier-img/records/축융/*-casual-plan.json · generation-settings.json — 세 세계 계획 검사 통과. 안전 거절된 삼국시대 일상2는 긴소매·긴바지, 판타지 일상1은 래시가드·수영 레깅스, 판타지 일상5는 목과 팔을 덮는 마녀 의상으로 바꿔 low로 생성. 구도·문양·피부색·프레임 차이는 qa.passed=false로 기록
- data/img.json — 등록 도구로 축융 18장만 추가하며 기존 장수 항목과 등록일 보존. 공용 blob:none 저장소 복구 후 별도 작업 브랜치·sparse worktree 사용, CLI 쓰기 인증 부재로 연결된 GitHub를 통해 비강제 fast-forward로 main 반영

## 2026-11-04 · claude · 택시 뒷좌석에서 서지 않는다
- data/casual-tree-v2.json — 받침 「upright(서서 움직일 만큼 트인 자리)」 을 더해 택시(night_taxi) 말고 모든 장소에 붙이고, 서기 · 걷기 · 기대 서기 · 작업대에 숙이기는 이것을 요구한다. 사용자 「택시 안에 서기 자세가 정상 씬으로 등록되어 있대」 — 서기 · 걷기는 받침 조건이 없어 앉는 자리뿐인 택시에서도 통과했다
- tests/casual-tree-v2.cjs · tests/casual-tree-v2.py — 택시에서 서는 자세 거름 · 앉기는 됨 · 랜덤 · 추천 장소

## 2026-11-04 · gpt · 견씨 세 세계 기본컷과 일상 15장 등록
- sam-atelier-img/img/견씨_* · records/견씨/ — 기본 삼국시대·중세 판타지·메카 각 1장과 세계별 일상 5장, 총 18장. 생성기 기본 kr_mmorpg 지시문 그대로 제출, 일상은 해당 세계 원본 첨부. 1024×1536 WebP 품질 90·method 6과 실제 제출 지시문·원본/결과/참고 해시·AI 검수 기록 보존
- sam-atelier-img/records/견씨/*-casual-plan.json · generation-settings.json — 세 세계 계획기로 필수 두 갈래·시대 배분·장면 중복 검사 통과. 삼국시대 일상2는 bold 두 번 안전 거절 뒤 moderate로 생성, 판타지 일상1·메카 일상1은 동일 지시문 재시도 성공. 은회색에 가까운 머리색·일부 배경 인물·자세/의상 차이는 qa.passed=false로 남김
- data/img.json — 등록 도구로 견씨 18개 파일만 추가. 기존 다른 장수 항목과 최초 등록일 보존. 공용 blob:none 저장소·별도 작업 브랜치와 sparse worktree 재사용, 연결된 GitHub를 통해 비강제 fast-forward로 main 반영

## 2026-11-04 · gpt · 황개 메카 6장 반영 및 18장 구성 완료
- sam-atelier-img/img/황개_mecha_* · records/황개/mecha*.json — 환경 미연결 중 생성했던 메카 기본컷 1장·일상컷 5장 원본을 복구, 원본 크기 1024×1536 확인 후 WebP 품질 90·method 6으로 변환. 재생성 없이 같은 결과를 등록하고 실제 지시문·참고 설정·원본 해시·AI 검수 기록 보존
- data/img.json — 등록 도구로 황개 메카 6개 파일만 추가, 기존 황개 삼국시대·판타지 12장과 다른 장수 도감·등록일 보존. 세 세계 각 기본컷 1장·일상 5장, 총 18장 구성과 필수 갈래·장면 중복 검사 통과
- sam-atelier-img/records/automation/claims/황개.json · records/황개/mecha-resume.json — 사용자 「메카 다시 시도해줘」「메인 올려줘」 승인으로 재개. 앞선 mecha.blocked.json은 중단 이력으로 그대로 남김

## 2026-11-04 · gpt · 황개 삼국시대·판타지 12장 추가, 메카 생성 중단
- sam-atelier-img/img/황개_* · records/황개/ — 삼국시대·판타지 각각 기본컷 1장과 일상컷 5장, 총 12장 신규 생성. 1024×1536 WebP 품질 90·method 6, 기준 원본·지시문·결과 해시와 실제 제출 지시문·AI 검수 저장. 계획과 다른 구도·눈 색·배경 무기/문자는 qa.passed=false 유지
- sam-atelier-img/records/황개/*-casual-plan.json · generation-settings.json · mecha.blocked.json — 세 세계 계획과 재현 설정 보존. 판타지 일상1 안전 거절 뒤 bold 재시도·moderate·low 순서 기록. 메카 기본컷 도구 호출이 사용자에 의해 중단되어 메카 6칸은 미완료, 잠금 blocked로 남김
- data/img.json — 등록 도구로 황개 12개 파일 추가, 기존 다른 장수 735개 파일·도감 항목·최초 등록일 보존. 공용 blob:none 저장소 복구 후 별도 브랜치·sparse worktree 사용, CLI push 인증 부재로 연결된 GitHub를 통한 비강제 fast-forward 반영

## 2026-11-04 · claude · 일상컷 장소 · 의상 · 소품 더하기
- 사용자 「다 넣어줘」 — 대장간처럼 장소 수에 비해 컷이 몰리던 갈래를 풀려고 장소 23곳을 더했다: 역사의 자리 10(관제묘 · 백제성 · 낙봉파 · 오장원 · 장판교 · 형주 해자 · 촬영 세트장 · 경극 분장실 · 서예 교실 · 축제 거리), 세계 안 5(정원 · 나루 · 사당 · 다리 · 숲길 — 세계마다 다른 곳), 무대 · 환상 8(하늘 정원 · 물속 궁 · 거울 방 · 달 연못 · 얼음 궁 · 등불 강 · 구름 누각 · 끝없는 서고).
- 의상 9(신중식 크롭 마면 · 매듭 원피스 · 재킷 미니, 니트 원피스 롱부츠 · 퍼 코트 미니 · 시스루 블라우스, 골프 · 스키 · 발레 연습복) · 하는 일 6(향 올리기 · 붓글씨 · 연 날리기 · 경극 분장 · 퍼레이드 · 연못 먹이 주기) · 소품 10과 쓰임 12(붓 · 고쟁 · 비파 · 바둑판 · 기름종이 우산 · 연 · 향 · 헤드폰 · 노트북 · 아이스 커피).
- 세계 안 갈래 장소는 일곱에서 열둘로 — 새 세계 안 다섯이 갈래 밖이면 세계 안 칸이 늘 갈래라 안 나온다. 처음엔 새 갈래가 덜 쓴 쪽이라 자주 나오고 기록이 쌓이면 고르게 된다.

## 2026-11-04 · claude · 일상컷 — 대장간 · 망치를 뺐다
- data/casual-tree.json · casual-tree-v2.json — 장소 「검 대장간」(heritage_forge), 하는 일 「불꽃 보기」, 소품 「망치」 와 망치 동작 셋(어깨에 메기 · 옆에 들기 · 작업대 내려치기)을 뺐다(받침 · 소품 장소 · 하는 일 장소에서도). 사용자 「대장간 망치랑 대장장이 컷은 없애자. 원소공방에서 그대로 옮겨온거 같은데」 — 원소 공방의 용광로 · 망치질에서 넘어왔다. 다른 원소 몫(시험관 · 염전 · 용광로)은 표에 남아 있지 않다. 이미 그린 일상컷 16장이 대장간 · 망치를 썼다 — 그대로 둔다
- tests/casual-tree-v2.py · casual-tree-v2.cjs — 대장간 · 망치가 없는지 · IMAGE_RULES.md — 역사의 자리 목록

## 2026-11-04 · claude · 노장 · 원로 미시 연령 · 일상컷 동탄룩 계열
- lib/prompt-spec.js FACE_DESIGN.age — late_30s(30대 후반) 더함: 「전성기의 매혹적인 원숙미 — 자신감 있고 관능적인 태도, 아는 듯한 눈빛, 무르익은 여성스러운 몸, 눈가 아주 옅은 선까지만 매끈한 피부, 늙거나 지치거나 아줌마 같지 않게, 작고 부드러운 턱」. 사용자 「미시 느낌(나이대가 있어도 섹시한)으로」. data/sam-design.json — 노장 · 원로 18명(주준 · 황보숭 · 노식 · 왕윤 · 장소 · 장굉 · 정보 · 황개 · 한당 · 엄안 · 유표 · 도겸 · 마등 · 고옹 · 정욱 · 가후 · 종요 · 장제)을 late_30s 로(전엔 20대 중반~30대 초반, look.age_note). 그림 있는 황충 · 손견 · 사마휘는 그대로
- data/casual-tree.json · casual-tree-v2.json — 옷 계열 「동탄룩」(dongtan) 더함: 몸에 붙는 니트 미니 원피스 · 크롭 니트 + 타이트 미니스커트 · 오프숄더 바디콘 원피스 · 터틀넥 + 슬릿 펜슬 스커트 · 튜브탑 + 하이웨이스트 레깅스. 평상복이 되는 시대 · 장소 · 하는 일에 다 붙였다. 사용자 「일상 컷중에 동탄룩 의상도 몇 가지 추가해줘」
- tools/casual-plan.cjs — 새로 더한 옷 계열은 다른 계열의 가운데 횟수에서 시작(안 그러면 72묶음 중 72묶음에 들어갔다 → 14묶음), 묶음 안에서 이미 고른 옷 계열은 다시 덜 고르고, 동탄룩은 묶음마다 한 장까지

## 2026-11-04 · gpt · 사마휘 세계 3장·일상 15장 생성 및 도감 등록
- sam-atelier-img/img/사마휘_* · records/사마휘/ — 생성기 영문 세계 지시문·구조형 일상 지시문으로 18칸 신규 생성, 일상마다 해당 세계 원본 첨부. 1024×1536 WebP 품질 90·method 6, 원본·지시문·참고 그림 해시와 AI 검수 저장. 구도·시선·눈색·의상·배경 차이가 있는 16장은 qa.passed=false 유지
- sam-atelier-img/records/사마휘/*-casual-plan.json — 공용 partial clone·별도 worktree·sparse-checkout과 기존 사용 기록 재사용, 세 세계 동시 계획. 세계별 필수 두 갈래·시대 배분·세계 간 장소와 구도 중복 검사 통과
- data/img.json — 등록 도구로 사마휘 18개 파일 추가. 기존 다른 장수 699개 파일·도감 항목·최초 등록일 보존, prune 미사용. CLI push 인증 부재로 연결된 GitHub의 비강제 fast-forward 갱신 사용

## 2026-11-04 · claude · 방통 — 차갑고 도도하게 다시 설계(시안)
- data/sam-design.json 방통 — 사용자 「방통도 차갑고 도도하게 바꿔줘」: 주근깨 · 앳된 인상 · 장난스러운 표정 · 처진 작은 눈 · 헝클어진 픽시 · 대충 걸친 도포 · 「sly grin」 을 빼고, 차가운 인상 · 치켜 올라간 봉황 눈매(봉추 — 무협은 봉황눈, 판타지 고양이눈, 메카 치켜 올라간 눈) · 날렵한 눈썹 · 날개 아이라인 · 얇은 입술 · 자신만만한 표정 · 얼음빛 눈 · 흰 피부, 성정은 「못난 이를 내려다보며 제 값을 쉽게 보이지 않는 차가운 천재」. 로즈골드 머리(생머리로) · 봉황 깃 부채 · 연환계 · 낙봉파 · 골반 굴곡형은 그대로, 앞 설계는 history. 그림은 아직 없다

## 2026-11-04 · claude · 머리 · 눈 색 — 진영과 상관없이 넓은 팔레트에서 고르게
- lib/look-spec.js VOCAB_EN — 머리색 29 → 45(백금발 · 딸기 금발 · 꿀빛 갈색 · 캐러멜 · 버건디 · 벚꽃 분홍 · 로즈골드 · 마젠타 · 라벤더 · 회보라 · 쪽빛 · 하늘빛 · 민트 · 에메랄드 · 끝이 붉은 검정 · 끝이 푸른 은빛), 눈색 16 → 27(개암 · 꿀 · 짙은 갈색 · 장밋빛 · 라일락 · 마젠타 · 물빛 · 옥빛 · 사파이어 · 은빛 · 흑요석). 사용자 「진영색 상관없이 색팔레트를 많이 다양하게 부탁해」
- data/sam-design.json — 그림 없는 장수 237명의 머리 · 눈 색을 진영과 상관없이 고르게(전체 머리 44가지 · 가장 많은 색 9명, 눈 27가지 · 10~11명씩, 진영마다 머리 43~44 · 눈 24~27가지, 같은 머리+눈 조합 겹침 4). 군웅은 세력 안에서 같은 머리색을 피했고, 청록 머리는 법정 · 부첨 몫으로 뺐다. 요약 글 · look.color_note. 그대로 둔 장수는 앞 칸과 같다

## 2026-11-04 · claude · 머리 · 눈 색을 진영 팔레트 안에서 고르게 다시 나눴다
- data/sam-design.json — 그림 없는 장수 236명의 머리 · 눈 색을 진영 팔레트 갈래 안에서 고르게(사용자 「전체적으로 다양하게 바꿔줘」). 호박색 눈 79 → 23, 칠흑 · 짙은 갈색 머리 81 → 30(그대로 둔 장수 포함). 위는 파랑 · 은 · 검정(머리 13 · 눈 10가지, 최다 8 · 9), 촉은 초록 · 금(15 · 10), 오는 빨강 · 주황(12 · 8), 군웅은 보라 · 금 · 청동에 세력마다 같은 머리색을 피했다(18 · 12). 같은 진영 안 같은 머리+눈 조합은 거의 없다. 요약의 「○○ 머리」 · 「○○ 눈」 도 바꿨고, 까닭은 look.color_note. 그림이 있는 · 그리는 중 · 확정 장수와 사연 있는 장수(황월영 · 조창 · 미방 · 장포)와 오늘 손으로 정한 맹달 · 손건 · 부첨은 그대로

## 2026-11-04 · gpt · 동탁 세계 3장·일상 15장 생성 및 도감 등록
- sam-atelier-img/img/동탁_* · records/동탁/ — 생성기 영문 세계 지시문과 구조형 일상 지시문으로 18칸 신규 생성, 일상마다 해당 세계 원본 첨부. 1024×1536 WebP 품질 90·method 6, 원본·지시문·참고 그림 해시와 AI 검수 저장. 구도·크롭·손 좌우·복식·배경 차이가 있는 13장은 qa.passed=false 유지
- sam-atelier-img/records/동탁/*-casual-plan.json — 공용 Git·별도 worktree·sparse-checkout과 기존 사용 기록 재사용, 세 세계 동시 계획으로 필수 두 갈래·시대 배분·세계 간 장소와 구도 중복 검사 통과. 필터 거절 뒤 같은 지시문 재시도에 성공한 3칸의 시도 이력 저장
- data/img.json — 등록 도구로 동탁 18개 파일 추가, 기존 다른 장수 681개 파일·도감 항목·최초 등록일 보존. CLI push 인증 부재로 연결된 GitHub의 비강제 fast-forward 갱신 사용

## 2026-11-04 · gpt · 여몽 세계 3장·일상 15장 생성 및 도감 등록
- sam-atelier-img/img/여몽_* · records/여몽/ — 기존 그림 없는 18칸 신규 생성. 세계는 생성기 영문 지시문, 일상은 구조형과 각 세계 원본 첨부. 1024×1536 WebP 품질 90·method 6, 원본·지시문·참고 그림 해시와 AI 검수 기록 보존. 얼굴·체형·팔다리 연결 확인; 크롭·손 좌우·시선·배경·소품 등 계획과 다른 12장은 qa.passed=false 유지
- sam-atelier-img/records/여몽/*-casual-plan.json — 기존 로컬 사용 기록을 재사용해 계획기로 세 세계를 함께 구성, 세계별 필수 두 갈래·시대 배분·세계 사이 장소와 구도 중복 검사 통과
- data/img.json — 등록 도구로 여몽 18개 파일 추가. 다른 장수 663개 파일·도감 데이터·최초 등록일 보존, sparse-checkout에 없는 이미지의 prune 미사용

## 2026-11-04 · gpt · 등애 메카 일상2 손 흔드는 팔을 몸 앞으로 수정
- sam-atelier-img/img/등애_mecha_kr_mmorpg_f_casual2.webp · records/등애/mecha-casual2.kr_mmorpg-ui.json — 기존 원본 PNG를 첨부해 가까운 팔은 몸 앞에서 손을 흔들고 반대팔은 아래로 내리도록 부분 편집. 얼굴·체형·의상·까치발·카메라·우주 목욕탕 배경 유지, 1024×1536·양팔 연결·두 손 확인. 요청 수정 검수는 통과, 최초 계획과 다른 기존 몸 방향에 대한 전체 QA 미통과는 유지
- sam-atelier-img/records/replacement.json — 이전 WebP·PNG 해시와 이전 기록 보존. 같은 등록 파일명으로 교체해 도감 주소·최초 등록일 유지, 썸네일은 워크플로에서 갱신

## 2026-11-04 · gpt · 황충 최신 규칙 작업 — 세계 3장 · 일상 15장
- sam-atelier-img/img/황충_* · records/황충/ — 현재 main에 기존 황충 그림이 없어 18칸을 새로 채움. 세계는 생성기 영문 지시문, 일상은 구조형과 각 세계 기준 그림 첨부. 1024×1536 WebP 품질 90, 원본·지시문·참고 그림 sha256과 구체적인 검수 기록 보존
- sam-atelier-img/records/황충/*-casual-plan.json — 기존 로컬 사용 기록을 읽어 계획기로 세계 사이 장소·구도 중복 없는 5컷씩 구성, 필수 갈래·시대 몫 검사 통과. 일부 구도·손 좌우·시선·복식·박물관 진열 무기 차이는 qa.passed=false로 기록
- data/img.json — 등록기로 황충 18개 파일 추가, 다른 장수 등록과 최초 등록일은 보존

## 2026-11-04 · gpt · 등애 세계 3장·일상 15장 생성 및 도감 등록
- sam-atelier-img/img/등애_* · records/등애/ — 기존 등애 그림·기록이 없어 18장 신규 제작. 세계는 최신 생성기 영문 지시문, 일상은 화풍 칸 없는 구조형과 각 세계 원본 첨부. 1024×1536 WebP 품질 90·method 6, 원본·지시문·참조 해시와 검수 결과 기록. 얼굴·체형·팔다리 연결 확인; 구도·의상·앞머리·추가 소품 등 차이가 있는 11장은 qa.passed=false 유지
- sam-atelier-img/records/등애/*-casual-plan.json — 계획기로 세 세계를 함께 계획하고 세계별 필수 두 갈래·시대 배분·세계 사이 장소·구도 중복 검사 통과. 각 세계 일상1의 필터 거절 뒤 동일 지시문 재시도 성공, 시도 이력 보존
- data/img.json — 등록 도구로 세계별 6장씩 총 18개 등록. 기존 다른 장수 627개 파일·도감 항목·등록일 보존, prune 미사용

## 2026-11-04 · gpt · 진궁 최신 규칙 재작업 — 세계 3장 · 일상 15장 교체
- sam-atelier-img/img/진궁_* · records/진궁/ — 세계는 최신 영문 지시문, 일상은 화풍 칸 없는 구조형과 새 세계 그림 첨부. 짧은 중안부·작은 턱·체형 볼륨 확인, 세계 사이 장소·구도 중복 없는 계획 검사 통과. 일부 복식·시선·손 좌우·배경 인물 차이는 qa.passed=false로 사실대로 기록
- sam-atelier-img/records/replacement.json · records/automation/claims/진궁.json — 앞 그림 sha256·기록 보존, 필터 차단 뒤 노출 한 단계 낮춘 3칸의 시도 이력 및 완료 기록. 기존 썸네일은 삭제하지 않고 워크플로가 갱신
- data/img.json — 등록기로 기존 18개 파일명과 등록 유지 확인. 같은 이름 교체라 등록 주소·최초 등록일 변경 없음

## 2026-11-04 · claude · 얼굴 비율 — 짧은 중안부 · 세로비 고정
- lib/prompt-spec.js — 세계 그림 FACE 줄 끝에 「짧고 단정한 중안부(눈이 머리 세로 가운데, 눈~입 짧게), 얼굴은 너비보다 조금만 길게(머리선~턱 약 1.3 : 1), 작고 둥근 턱 — 긴 앞머리 · 옆머리 · 높은 관이 얼굴을 길어 보이게 하지 않게」. 사용자 「진궁 새로만든거 얼굴이 길게 나왔어 … 중안부와 얼굴전체의 세로비를 고정하는게 없다」(진궁 무협 — 히메컷 옆머리 · 한쪽 눈 앞머리 · 높은 관)
- lib/prompt-sam.js REF_FACE · lib/prompt-gpt.js — 일상컷 얼굴 줄에 「첨부 그림과 같은 비율 — 같은 짧은 중안부 · 같은 세로비, 각도 · 앞머리 · 관 때문에 길어지지 않게」

## 2026-11-04 · claude · GPT 세션 일상컷은 구조형(화풍 칸 없이)
- lib/prompt-gpt.js — 일상컷 구조형에서 화풍 칸(ART STYLE)을 빼고 화풍 말이 아닌 배제만 AVOID 한 줄로. 마감 · 얼굴은 0. INPUT(첨부 그림에서 가져올 것), 몸 볼륨은 체형 글 · 어느 각도에서도 작은 턱은 그대로. 사용자 「일상컷 만드는거는 아까 작업한걸로 해볼까? 화풍 지시는 빼고, 체형 정보 남기는 식으로」. tests/prompt-gpt.cjs — 일상엔 화풍 칸 없음
- docs/IMAGE_AUTOMATION.md · IMAGE_RULES.md · AGENTS.md · tools/prompt-pack.cjs(INDEX 안내) — GPT 세션은 세계 그림에 <세계>-prompt.txt, 일상컷에 <세계>-casualN-gpt.md. 기록 prompt_form

## 2026-11-04 · claude · 입술 「크게 웃는 입」 을 돌림에서 빼고 다시 나눴다
- data/sam-design.json · tools/sam-design.py — 입술 wide_smile(wide smiling mouth)이 40명에게 있었다 — 크게 웃는 표정을 뺀 뒤에도 입 모양이 웃음을 밀었다(사용자 「얼굴표정이나 말상얼굴은 안나오는 방향패치는 적용되는건가?」 를 확인하다 진궁 지시문에서). 그림이 없는 35명과 다시 그릴 진궁을 다른 입술로(덜 쓴 쪽부터), 요약의 「웃는 입」 은 「옅은 미소」 로, 까닭은 look.lips_note. 그림이 있는 강유 · 육손 · 원소 · 문앙과 지금 그리는 중인 장수는 그대로. 어휘엔 남는다(game 과 같은 열쇠)

## 2026-11-04 · claude · GPT 세션 지시문 — 구조형을 되돌리고 영문 지시문으로
- docs/IMAGE_AUTOMATION.md · IMAGE_RULES.md · AGENTS.md · tools/prompt-pack.cjs(INDEX 안내) — GPT 세션은 다시 <자리>-prompt.txt(영문 지시문)를 낸다. 사용자 「예전으로 돌아가자」 — 구조형으로 처음 그린 진궁은 선명도 16~19 로 이미 그린 스물다섯(GPT 영문, 22~29)과 그림체가 갈렸고, 화풍 칸을 예전 쪽으로 당긴 시험(2번, 21.6)도 맞지 않았다. 표정 · 얼굴 윤곽 · 작은 턱 · 무기 문구는 영문 지시문에도 들어 있어 그대로. 크기 지정과 검수 다섯 가지 한 번 다시 그리기는 남긴다. lib/prompt-gpt.js · <자리>-gpt.md 는 build 가 만들기만 한다

## 2026-11-04 · claude · 맹달 · 손건 머리색 — 법정과 겹치지 않게
- data/sam-design.json — 청록 머리 넷(법정 · 손건 · 맹달 · 부첨)이 다 촉이라 첫눈에 겹쳤다(사용자 「지금 법정이랑 이미지 비슷한 장수 누가 있을까?」 → 「응 바꿔줘」). 맹달 청록 → 남색(위로 넘어간 장수, 촉 초록 · 위 남색 갑옷), 손건 청록 → 풀빛(잎새 초록 눈 · 밝은 인상). 요약 글도, 까닭은 look.hair_note. 부첨은 호박색 눈 · 무장 차림이라 그대로

## 2026-11-04 · claude · GPT 세션용 구조형 지시문 — 지시문 묶음이 자리마다 <자리>-gpt.md
- lib/prompt-gpt.js(새) — 생성기 지시문(lib/prompt-sam.js)의 줄을 칸으로 옮겨 GPT 세션용 구조형을 만든다. 세계 그림은 API 화풍 줄 대신 고정 화풍 칸(부드러운 3D 렌더 · 작은 턱 · 낮은 미세 대비 · 낮은 채도, 법정 5c 영문), 손에 든 것은 맨 앞(차림 글의 부채 · 두루마리는 그것으로 대신), 일상컷은 화풍 · 얼굴을 첨부 그림에 맡기고 어느 각도에서도 작은 턱 · 몸 볼륨은 그 장수 체형 글에서(첨부 그림의 옷이 몸을 가린다, 법정 일상 4판 영문). 사용자 「응 진행해줘」 — 같은 날 법정 · 반장 시험으로 고른 틀
- tools/prompt-pack.cjs — build 가 자리마다 <자리>-gpt.md 를 쓰고 INDEX 에 구조형 sha256, 못 옮긴 줄이 있으면 아무것도 안 쓴다. tests/prompt-gpt.cjs(새) — 장수 열넷 × 세계 셋 × 일상 다섯이 한 줄도 남김없이 옮겨지나
- docs/IMAGE_AUTOMATION.md · IMAGE_RULES.md · AGENTS.md — GPT 세션은 <자리>-gpt.md 를 내고 도구에서 세로 1024×1536 지정. 검수에서 다섯 가지(긴 얼굴 · 다른 사람 · 마른 몸 · 끊긴 물건 · 팔다리 수)가 걸리면 그 자리만 한 번 다시 그린다(같은 지시문도 장마다 갈렸다), 기록에 prompt_form · prompt_sha256 · redo

## 2026-11-03 · claude · 일상컷 얼굴 · 화풍은 첨부 그림에 맡긴다
- lib/prompt-sam.js — 일상컷 지시문 끝에서 refLock: 화풍 문장 → 「STYLE: keep the attached image's rendering exactly …」, 나이 줄 → 「FACE: exactly the face of the attached image …」(없으면 CHARACTER 밑에), 표정 줄 끝에 「눈썹 · 눈꺼풀 · 입꼬리로만」, FINAL CHECK 줄 뺌. 사용자 「일상컷 저거 너무 이상해」 → 「이제 좀 낫네」 → 「응 다 적용해줘」 — 화풍 · 얼굴 문장을 새로 주면 GPT 세션이 첨부 그림의 얼굴을 다시 그렸다(헬륨 메카 일상)
- tests/casual-plan.cjs — 일상컷 화풍 · 얼굴 · 표정 줄 검사
- IMAGE_RULES.md — 일상컷 규칙 한 줄
## 2026-11-03 · claude · 얼굴 — 작고 부드러운 턱 · 광대 · 성숙 말 덜기
- lib/prompt-spec.js — FACE 줄 끝에 「작고 부드러운 턱」, 나이 줄의 late_20s · early_30s 에서 「성숙한 · 뚜렷한 광대(와 턱)」 를 「우아하고 부드러운 윤곽」 으로. 사용자가 GPT 세션의 법정 분석을 가져왔다(무협 얼굴이 길고 못생기게, 메카는 예쁘게 — 메카에만 「작은 턱」 이 있었고, 광대 · 성숙 · 높은 아치 눈썹 · 높은 콧대 · 내민 입술이 무협 조합에서 얼굴을 무겁게 했다)
- lib/look-spec.js — 이 공방에서 더한 열쇠 글을 가볍게: 높은 아치 눈썹 → 우아한 아치 눈썹, 높은 콧대 → 날렵하고 섬세한 콧대, 도톰하게 내민 입술 → 부드럽고 도톰한 입술, 역삼각 → 작고 부드러운 턱으로 좁아지는 얼굴(game 과 같은 열쇠는 그대로)

## 2026-11-03 · claude · 손책 — 부드러운 얼굴 설계 확정 · 그림 18장 교체
- data/sam-design.json 손책 — 시안 → 확정(hand). 사용자가 새 세계 그림 셋 · 일상컷 15장을 보고 「응 지금 올려줘」
- 그림 저장소 img/손책_* 18장 · records/손책 · records/replacement.json — 같은 이름으로 교체, 옛 sha256 · 이전 기록을 남기고 옛 썸네일을 지웠다. 일상컷은 계획기 --world all 로 새로 짰다(얼굴 윤곽 줄 · 은은한 표정 · 무기 대신 장신구)

## 2026-11-03 · claude · 크게 웃는 표정을 설계표에서 뺐다 · 손책 얼굴 다시
- data/sam-design.json — 세계 그림 표정이 크게 웃음(laughing)이던 여섯 명을 바꿨다: 조창 자신감 · 허저 자부 · 손책 자부 · 정봉 결연 · 올돌골 결연 · 맹우 옅은 미소(look.expr_note). 사용자 「저렇게 호탕하게 웃는 얼굴은 빼자」. tools/sam-design.py — 무장 표정 돌림에서 laughing 을 빼고 proud
- data/sam-design.json 손책 — 얼굴형 V라인 · 역삼각 · 각진 → 계란 · 하트 · 둥근, 나이 30대 초 → 20대 후반(사용자 「일상컷 얼굴이 길고 각지고 못생기게」), 앞 설계는 history. 그림은 다시 그려 보인 뒤 바꾼다

## 2026-11-03 · claude · 얼굴 윤곽 — 길고 각진 얼굴을 막는다
- lib/prompt-spec.js — 세계 그림 FACE 줄에 「얼굴형이 무엇이든 부드럽고 여성스럽고 매력 있는 윤곽, 길쭉하거나 말상 · 남성적 · 무거운 턱은 안 된다」, 일상컷 AGE 줄에 「클로즈업 · 옆모습 · 낮은 각도에서도 길쭉하거나 홀쭉하거나 각진 턱이 되지 않게」. 사용자 「손책도 뽑아봤는데 일상컷 얼굴이 길고 각지고 못생기게」
- lib/look-spec.js — 얼굴형 글을 턱 · 광대를 미는 말 대신 부드럽게(이 공방에서 더한 셋만: V라인 → 작고 부드러운 턱, 역삼각 → 살짝 올라간 광대, 각진 → 은은한 광대. game 과 같은 열쇠 글은 game 그대로 — tests/look-spec.cjs)
- tools/sam-design.py · data/sam-design.json — 얼굴형 돌림에서 long · square_soft · angular 를 빼고(어휘엔 남김), 그림 없는 장수 215명의 258칸을 계란 · 하트 · 둥근 · 다이아몬드 · V라인 · 역삼각으로 다시 나눴다(아침의 외형 다시 나누기가 길고 각진 쪽을 258칸으로 늘렸다)

## 2026-11-03 · gpt · 손책 세계 셋과 일상 15장 생성·등록
- data/img.json — 등록 도구로 손책 삼국시대·판타지·메카 기준컷 3장과 세계별 일상 5장씩 추가. 기본 kr_mmorpg v3, 1024×1536 WebP 품질 90. 기존 다른 장수 항목 보존.
- 그림 저장소 img/손책_* · records/손책 — 생성기 지시문 묶음 그대로 image_gen으로 생성, 일상컷에는 해당 세계 원본 첨부. 세계별 필수 갈래·시대 배분·장소 및 구도 중복 검사 통과. 판타지 일상1 출력 필터 거절 1회 뒤 같은 지시문 재시도 성공. 프레이밍·배경 인물·의상·배경 무기·자세 편차는 QA 실패로 명시하고 규칙대로 등록. 원본·참고·지시문 해시 기록. 공용 Git 저장소와 sparse worktree 재사용; 셸 push 인증 부재로 GitHub 연결에서 main을 force=false로 전진 갱신.

## 2026-11-03 · claude · 일상컷 표정 — 윙크 · 관능 · 진지 · 호기심을 다시 넣었다
- tools/casual-plan.cjs — 일상컷 표정 후보 열셋에 윙크 · 관능 · 진지 · 호기심을 더해 열일곱(사용자 「윙크, 관능, 진지, 호기심 정도는 일상컷에 넣어줘」)
- lib/prompt-spec.js CASUAL.exprTail · exprTailSkip · lib/prompt-sam.js casualExprTail — 눈 · 눈썹 · 입 줄을 조각으로 나눠, 표정이 그 부분을 정하면 그 조각을 뺀다(윙크 · 관능은 눈, 호기심은 한쪽 눈썹, 뷰파인더 컷은 눈). tests/casual-plan.cjs — 목록

## 2026-11-03 · claude · 일상컷 표정 — 은은한 열셋만 · 눈 · 눈썹 · 입 줄
- tools/casual-plan.cjs — 일상컷 표정을 빼는 목록 대신 고르는 목록으로: 차분 · 옅은 미소 · 다정 · 즐거움 · 생각 · 아련 · 그리움 · 자신감 · 자부 · 집중 · 반쪽 미소 · 자연스러움 · 안도. 사용자 「일상컷쪽이 더 그래」 — GPT 세션 image_gen 이 결연함을 노려봄으로, 으쓱 · 장난을 한쪽 눈썹 + 비웃음으로, 크게 웃음을 벌린 입으로, 호기심을 치켜든 눈썹으로, 관능을 반쯤 감은 눈으로 키웠다(손견 · 강유 · 장합 일상컷 얼굴을 모아 보고)
- lib/prompt-spec.js CASUAL.exprTail · lib/prompt-sam.js — 일상컷 표정 줄 뒤에 「눈은 자연스럽게 뜨고 반쯤 감지 않게, 눈썹은 고르게(한쪽만 치켜들거나 찌푸리지 않게), 입술은 다물거나 살짝만」(뷰파인더를 들여다보는 컷은 빼고). tests/casual-plan.cjs — 고르는 목록 시험

## 2026-11-03 · claude · 표정 세기를 은은하게 — 표정 줄 뒤에 세기 줄
- lib/prompt-spec.js EXPR_TAIL · lib/prompt-sam.js — 세계 그림 · 일상컷의 EXPRESSION 줄 뒤에 「은은하고 자연스럽게, 연기하듯 하지 않게: 비웃음 · 노려봄 · 한쪽 볼을 끄는 비웃음 · 턱을 들어 내려다보기 없이, 얼굴은 편안하고 매력 있게」. 사용자 「gpt 바뀐게 표정 표현이 너무 과해지긴했어」 — GPT 세션의 image_gen 이 같은 표정 글을 크게 키웠다(손견 「턱을 살짝 듦」 → 고개를 젖혀 내려다봄, 장합 「한쪽 입꼬리」 → 비웃음 · 고개 기울임). API 로 그린 장비 · 손상향은 은은했다
- lib/prompt-spec.js EXPRESSION_DETAIL · data/casual-tree-v2.json — confident 의 「턱을 살짝 듦」, half_smile 의 「한쪽으로 기운」, provocative · smug · mischievous 의 비웃음 쪽 말을 뺐다. 화풍(선명도 · 밝기)은 지금대로 둔다(같은 날 GPT 세션 마감 줄 시험 두 번 — 1판은 절반만, 2판은 탁해져서)

## 2026-11-03 · gpt · 손견 새 계획으로 재개하여 세계 셋과 일상 15장 구성 완료
- data/img.json — 기존 삼국시대 기준컷을 보존하고 판타지·메카 기준컷 2장과 세계별 일상 5장씩 15장을 등록 도구로 추가. 손견 총 18장, 모두 1024×1536 WebP 완전 디코딩·원본 및 참고 SHA256 확인.
- 그림 저장소 img/손견_* · records/손견 — 사용자 「다른 계획으로 이어서 진행해줘」에 따라 잠금 해제·재개. 막힌 삼국시대 일상1을 계획기의 의전 교관 역할극 장면으로 변경하고 앞 계획·거절 기록 보존. 세 세계 필수 갈래·시대 배분·장소 및 구도 중복 검사 통과. 판타지 일상4는 출력 필터 두 차례 거절 뒤 moderate 설정에서 생성. 의상·부츠·손 좌우·배경 무기·머리 길이 등 결과 편차는 QA에 명시. 셸 push 인증이 없어 GitHub 앱으로 main을 force=false 전진 갱신.

## 2026-11-03 · gpt · 장합 세 세계 기준컷과 일상컷 15장 등록
- data/img.json — 기존 장합 시안과 최신 kr_mmorpg v3 기준컷 3장·세계별 일상컷 5장씩 총 18장을 등록 도구로 추가. 기존 등록과 다른 작업 보존. 세계별 필수 갈래·시대 구성·세계 사이 장소/자세 중복 검사 통과.
- 그림 저장소 img/장합_* · records/장합 — 생성기 지시문·계획·원본/참조 SHA256·검수 기록. 배경 인물/문자/무기, 헤어와 눈/피부 차이, 손 좌우, 메카 쌍검 대신 장병기, 장신구 잔존은 QA 실패로 기록. 판타지 일상1은 필터 4회 뒤 계획기 재계획 1회와 low로 성공, 메카 일상1은 동일 2회 뒤 moderate로 성공. 판타지 일상3의 0바이트 WebP는 원본에서 재인코딩하고 18장 모두 완전 디코딩 검증. 공용 Git 데이터·별도 worktree·sparse-checkout 사용, 이미 로컬에 있는 소량 기록으로 사용량 집계. Git CLI 쓰기 인증이 없어 연결된 GitHub 기능으로 force=false main 전진 갱신.

## 2026-11-03 · gpt · 손견 삼국시대 기준컷 등록 및 일상 생성 중단 기록
- data/img.json — kr_mmorpg v3 삼국시대 기준컷 한 장을 등록 도구로 추가. 기존 등록 보존. 1024×1536 WebP 완전 디코딩 확인. 허리의 추가 검 형태 가능성은 QA 실패로 기록.
- 그림 저장소 img/손견_samguk_kr_mmorpg_f.webp · records/손견 — 생성기 지시문과 계획기 세 세계 계획, 원본 SHA256, 검수, 삼국시대 일상1 안전 필터 5회 거절 기록. 동일 재시도·노출 moderate/low·재계획 1회 뒤에도 거절되어 IMAGE_AUTOMATION 0/5절에 따라 잠금을 blocked로 남김. 다른 장수 사용량은 이미 로컬에 있는 손상향 작업 기록을 재사용했으며 전체 기록 다운로드는 하지 않음. Git CLI 인증이 없어 GitHub 앱으로 force=false main 전진 갱신.

## 2026-11-03 · claude · 장비 — 미형 설계 확정 · 그림 18장 교체
- data/sam-design.json 장비 — 시안 → 확정(hand). 사용자가 새 세계 그림 셋을 보고 「1번으로 해줘」, 일상컷을 보고 「장비는 이대로 올려줘」
- 그림 저장소 img/장비_* 18장 · records/장비 · records/replacement.json — 같은 이름으로 교체, 옛 sha256 · 이전 기록을 남기고 옛 썸네일을 지웠다. 일상컷은 계획기 --world all 로 새로 짰다(무기 대신 장신구 · 순한 표정 · 지금 현실 둘)

## 2026-11-03 · claude · 설계표 외형 갈래를 늘리고 그림 없는 장수의 외형을 다시 나눴다
- lib/look-spec.js VOCAB_EN · lib/prompt-spec.js FACE_DESIGN.bangs · tools/sam-design.py — 머리 10 → 23(반묶음 · 낮은 포니테일 · 옆 포니테일 · 옆 땋은 머리 · 땋은 왕관 · 히메컷 · 울프컷 · 픽시 · 경단 둘 · 시뇽 · 긴 레이어드 · 롭 · 헝클어진 번) · 앞머리 7 → 12 · 얼굴형 6 → 9 · 눈매 6 → 10(봉황눈 · 속쌍꺼풀 · 고양이눈 · 도화안) · 눈썹 5 → 8 · 코 5 → 7 · 입술 5 → 8 · 체형 8 → 10(골반 · 낭창한 굴곡형). 사용자 「외형관련 분류가 부족하면 더 추가해도 괜찮아 … 돌려쓰는 입장이라 겹치는게 있을 수 밖에」
- data/sam-design.json — 그림이 없는 장수 253명의 많이 쓴 값 · 겹치는 조합을 덜 쓴 값으로(요약 · 설계 까닭에 이름이 나온 값은 그대로 — 장포의 뻗친 머리는 손으로 맞췄다, look.spread). 머리 최다 109 → 37 · 얼굴형 둥근 152 → 95 이하 · 앞머리 옆으로 169 → 78 이하 · 머리색×머리×앞머리 겹침 178 → 43. 그림이 있는 26명 · 손 설계 확정 · 잠금 잡힌 장수는 그대로
- AGENTS.md · IMAGE_RULES.md — 갈래 수

## 2026-11-03 · claude · 장비 — 더 미형으로 다시 설계(시안)
- data/sam-design.json 장비 — 사용자 「조금은 더 미형으로 갔으면 … 지금은 너무 돼지같은 인상」: 눈을 질끈 감고 입을 크게 벌린 웃음 · 둥근 얼굴 · 뭉툭한 코 · 발그레한 볼 · 낮고 짙은 눈썹 · 크고 둥근 눈 → 자신만만한 미소(proud) · 날렵한 눈썹 · 올라간 눈매 · 곧은 코 · 도톰한 하트 입술 · 스모키 눈매 · 갸름한 얼굴. 사나운 인상 · 뻗친 검은 머리 · 호박색 눈 · 장팔사모는 그대로, 앞 설계는 history

## 2026-11-03 · gpt · 강유 세 세계 그림과 일상컷 15장 등록
- data/img.json — 기존 강유 시안의 kr_mmorpg v3 기준컷 3장과 세계별 일상컷 5장씩 18장을 등록 도구로 추가. 1024×1536·세계별 필수 갈래·세계 사이 장소와 자세 중복 검사 통과. 기존 등록과 다른 작업 보존. 창끝 프레임·세계 간 인상 유사성·손 좌우·장식 잔존·의상 문양·구도 차이와 두 컷의 필터 동일 재시도는 records/강유의 QA에 기록. sparse 작업으로 다른 장수 기록을 읽지 못한 계획기 사용량 한계를 계획 기록에 명시. Git CLI push 인증 오류로 연결된 GitHub 기능을 통해 main을 force=false로 전진 갱신. 초기 업로드의 판타지·메카 casual3 0바이트 WebP는 원본으로 재인코딩해 복구하고 18장 모두 완전 디코딩 검사.

## 2026-11-03 · gpt · 곽가 세 세계 기본컷과 세계별 일상컷 다섯 장 등록
- data/img.json — 기존 곽가 시안과 kr_mmorpg v3의 기본 3장·일상 15장을 등록 도구로 추가. 1024×1536 WebP·세계별 필수 갈래·세계 간 장소와 구도 중복 검사 통과. 판타지 기본컷 안전 필터 동일 재시도, 삼국시대 기본컷 원경 병사·일상2 문자와 가운 무늬·판타지 일상3 배경 활과 화살·메카 헤어와 눈 형태 차이는 그림 저장소 records/곽가의 QA에 실패로 기록. 메카 일상2의 0바이트 WebP를 원본에서 다시 인코딩해 완전 디코딩 검증. 공용 Git 데이터·별도 worktree·sparse-checkout 사용, 기존 이미지와 다른 작업 보존.


## 2026-11-03 · claude · 손상향 — 차갑고 도도한 설계 확정 · 그림 18장 교체
- data/sam-design.json 손상향 — 시안 → 확정(hand). 사용자가 새 세계 그림 셋을 보고 「1번으로 해줘」(세계 그림 교체 + 일상컷 15장 새 얼굴로), 일상컷을 보고 「응 올려줘」
- 그림 저장소 img/손상향_* 18장 · records/손상향 · records/replacement.json — 같은 이름으로 교체, 옛 sha256 · 이전 기록을 남기고 옛 썸네일을 지웠다. 일상컷은 계획기 --world all 로 새로 짰다(무기 대신 장신구 · 순한 표정 · 지금 현실 둘)

## 2026-11-03 · claude · 표정 문구를 순하게 · 일상컷 표정 후보 정리 · 손상향 차갑고 도도하게 다시 설계
- lib/prompt-spec.js EXPRESSION_DETAIL · data/casual-tree-v2.json expressions — 표정 서른둘을 단서 두셋으로(사용자 「표정 관련 문구가 과하게」 · 「다 해줘」): 이를 악문 턱(determined · serious) · 웃는 입에 무표정한 눈(cold_smile) · 질끈 감은 눈 · 멍하게 벌어진 입을 뺐다. 세계 그림의 FACE 첫인상과 부딪히던 것
- tools/casual-plan.cjs — 일상컷 표정 후보에서 cold_smile · bored · sleepy · exhausted · mildly_annoyed · unimpressed · laughing 을 빼고, 표정은 덜 쓴 쪽 무게 없이 고르게(무게를 올리자 덜 쓴 극단 표정으로 쏠렸다). tests/casual-plan.cjs — 시험
- data/sam-design.json 손상향 — 시안으로 다시 설계(사용자 「주근깨에 말괄량이 스타일이라 표정도 마음에 안들어. 차갑고 도도한 이미지가 더 맞을거 같아」): 주근깨 · 앳된 인상 · 장난스러운 표정 · 웃는 입 · 들창코 · 둥근 얼굴 · 트윈테일 → 차가운 인상 · 치켜 올라간 눈매 · 날렵한 눈썹 · 날개 아이라인 · 얇은 입술 · 자신만만한 표정. 불꽃 주황 머리 · 호박색 눈 · 차크람은 그대로, 앞 설계는 history


## 2026-11-03 · gpt · 손상향 세 세계 그림과 일상컷 15장 등록
- data/img.json — 시작 시점 규칙 82f406f의 kr_mmorpg v3 세계 그림 3장과 세계별 일상 5장씩 총 18장을 등록 도구로 추가. 1024×1536·필수 갈래·세계 간 장소와 구도 중복 검사 통과. 삼국시대 기준컷 재시도와 일상3의 수위 하향·재계획, 배경 인물·진열 무기·손 좌우·의상·메카 환검 수량 등 시각 검수 편차는 그림 저장소 records/손상향에 실패로 기록. 기존 등록과 다른 작업 보존.

## 2026-11-03 · gpt · 서서 세 세계 기본컷과 세계별 일상컷 다섯 장 등록
- data/img.json — 기존 서서 시안의 kr_mmorpg v3 기본 3장·일상 15장을 등록 도구로 추가. 1024×1536·세계별 필수 갈래·세계 간 장면 중복 검사 통과. 안전 필터 재시도와 메카 일상1 moderate 하향, 일부 눈색·헤어·구도·로고 형태·먼 배경 인물 차이를 그림 저장소 records/서서의 QA에 기록. 기존 이미지와 다른 작업 보존.

## 2026-11-03 · claude · 일상컷 — 지금 현실 비중을 올리고 세계 안 갈래 장소를 넓혔다
- tools/casual-plan.cjs — 한 묶음 다섯 장의 시대 몫(ERA_QUOTA) 지금 현실 둘 · 세계 안 · 역사의 자리 · 무대·환상 하나씩(사용자 「지금 현실 비중을 높여줘」 — 기록 159장 중 지금 현실 19% · 세계 안 55%, 안 쓴 장소 51 곳이 다 지금 현실)
- data/casual-tree.json required.world — 세계 안 갈래 장소 넷(방 · 목욕탕 · 지붕 · 여관)에 서재 · 부엌 · 군영(홈웨어가 되는 곳)을 더해 일곱(「둘 다 해줘」 — 넷에만 쌓였다). 장수 20명 × 세 세계 300컷을 이어 짜 보니 지금 현실 29 → 40%, 가장 많이 쓴 장소 31 → 20 컷, 상위 다섯 장소 28 → 22%
- IMAGE_RULES.md · docs/IMAGE_AUTOMATION.md · tools/casual-check.py — 장소 목록과 시대 몫. tests/casual-plan.cjs — 시대 몫 · 일곱 곳 시험

## 2026-11-03 · gpt · 태사자 세 세계와 세계별 일상컷 등록
- data/img.json — 삼국시대·중세 판타지·메카 기준컷 3장과 각 세계 일상컷 5장씩 총 18장을 등록 도구로 추가. 세계 간 장소·구도 중복 검사 통과, 일상 무기는 작은 장신구로 표현. 생성 지시문·참고 해시·검수·재시도·계획은 그림 저장소 records/태사자에 보관.

## 2026-11-03 · gpt · 장각 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — 기존 장각 시안의 kr_mmorpg v3 세계 그림 3장과 일상컷 15장을 등록 도구로 추가. 1024×1536·세계별 필수 갈래·세계 간 장면 중복 검사 통과. 삼국시대 일상1·메카 일상3의 필터 동일 재시도, 배경 인물·문자·지팡이 원형 유지·일부 의상 및 구도 차이를 그림 저장소 records/장각의 QA에 실패로 기록하고 기존 등록과 다른 작업 보존.

## 2026-11-02 · gpt · 고순 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — 기존 함진영 시안의 kr_mmorpg v3 세계컷 3장·일상컷 15장을 등록 도구로 추가. 1024×1536·세 세계 필수 두 갈래·세계 간 장소와 구도 중복 검사 통과. 삼국시대 기준컷과 판타지 일상2의 필터 재시도·노출 단계 하향 및 글자·의상·프레이밍·대장간 배경 무기 등 시각 QA 차이는 그림 저장소 records/고순에 기록하고 기존 그림과 등록을 보존.

## 2026-11-02 · gpt · 감녕 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 1024×1536·필수 갈래·세계 간 장면 중복 검사 통과. 삼국시대 일상5의 동일 재시도와 판타지 일상2의 필터 재시도·moderate 하향, 배경 인물·손 좌우·의상·구도·박물관 진열 무기 등 시각 QA 차이를 그림 저장소 records/감녕에 기록. 기존 등록과 다른 작업 보존.

## 2026-11-02 · gpt · 순욱 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 기본컷 3장과 일상컷 15장을 등록 도구로 추가. 1024×1536, 필수 갈래·세계 사이 장소·자세 중복 검사 통과. 필터 재시도·메카 일상2 재계획과 기록 경로 교정, 구도·의상·장식·비례·배경 인물·전시 무기 차이를 그림 저장소 records/순욱의 QA에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 마초 세 세계 기준컷과 일상컷 15장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 세계별 일상컷 5장씩 추가. 계획의 필수 갈래·세계 간 장소와 자세 중복 검사 및 18장 1024×1536 검사 통과. 안전 필터 재시도·노출 하향, 창끝 프레임·손 좌우·의상·헤어·배경 무기 등 시각 QA 차이를 records/마초에 기록하고 기존 도감 데이터를 보존.

## 2026-11-02 · gpt · 원소 메카 일상5 팔 연결과 구도 교체
- docs/PATCH.md — 사용자 팔 오류 교정 요청으로 머리 위 수건 동작을 정면에서 팔을 내려 몸 앞에 수건을 받치는 구도로 교체. 이미지·기록·원본 해시·이전 기록을 그림 저장소에 보존하고 썸네일을 갱신. 두 번의 필터 거절 뒤 moderate 단계에서 생성. 1024×1536·양팔 연결 확인. 기존 다른 컷을 보존하여 정면 몸 방향 세 장으로 인한 묶음 검사 예외와 귀걸이 잔존을 기록. 파일명이 같아 도감 등록 수는 18장 유지.

## 2026-11-02 · claude · 일상컷 계획기 — 덜 쓴 쪽 가중치를 올렸다
- tools/casual-plan.cjs — 안 쓴 값 무게 4 → 12, 쓴 값 1/(1+횟수)² → ³(안 쓴 값이 한 번 쓴 값보다 16 배 → 96 배). 길(자세 추천 × 장소) · 옷 계열 횟수도 센다(옷 계열은 전엔 고르게 뽑았다). 사용자 「가중치 올려줘」 — 기록 159장 중 같은 장면 15 가지 67장, 길 3583 중 102 만 썼다. 장수 20명 × 세 세계 300컷을 이어 짜 보니 쓴 길 244 → 382 가지, 옷 223 → 233 벌, 두 번 쓴 길 39 → 33

## 2026-11-02 · gpt · 원소 판타지 일상1 재계획과 남은 11장 등록
- data/img.json — 사용자 재개 지시에 따라 판타지 일상1을 계획기로 마녀 코스튬 클로즈업으로 다시 짜고 판타지 일상5장·메카 세계컷과 일상5장을 추가해 18칸을 채움. 1024×1536·세계별 필수 두 갈래·세계 간 장면 중복 검사 통과. 메카 일상1 필터 재시도, 손 좌우·의상·무기 배경·프레이밍 등 시각 QA 차이와 이전 차단의 해결을 그림 저장소 기록에 남기고 기존 7장·등록을 보존.

## 2026-11-02 · gpt · 장료 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 세계별 필수 갈래·세계 간 장면 중복 및 1024×1536 검사 통과. 안전 필터 단계별 재시도, 삼국시대 목욕 차림 수정과 구도·손 좌우·배경 인물 등 시각 QA 차이를 그림 저장소 records/장료에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 육손 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 세 세계 묶음과 세계 간 중복 검사를 통과. 삼국시대 일상1 재시도와 메카 일상5의 안전 필터 네 차례 거절 뒤 단일 재계획 이력, 의상·구도·손 방향의 시각 QA 차이를 그림 저장소에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 원소 삼국시대 여섯 장과 판타지 기준컷 부분 등록
- data/img.json — 생성기로 만든 kr_mmorpg v3 삼국시대 기본컷·일상컷 5장 및 판타지 기본컷을 등록 도구로 추가. 판타지 일상1이 원본·동일 재시도·노출 두 단계 하향·계획기 재계획 후에도 안전 필터에 거절되어 규칙에 따라 중단. 7장의 크기·원본 해시·참고컷 해시·시각 QA 차이와 차단·미생성 11칸을 그림 저장소 records/원소에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 장비 세 세계 기본컷과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 기본컷 3장과 일상컷 15장을 등록 도구로 추가. 세 세계의 필수 갈래·장소·자세 중복 검사 통과. 판타지 일상3의 필터 재시도·계획기 재계획, 일상4 재시도 및 손 좌우·소품·의상·배경 인물 등 시각 QA 차이를 그림 저장소 기록에 남기고 기존 등록을 보존.

## 2026-11-02 · gpt · 문앙 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 세계별 두 필수 갈래·세계 간 장면 중복 검사와 1024×1536 크기 검사를 통과. 판타지 기준컷의 안전 필터 재시도 및 배경 인물·문자·의상 덮임의 시각 QA 차이를 그림 저장소 records/문앙에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 제갈량 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 세계마다 두 필수 갈래와 세계 간 장소·자세 중복 검사를 통과. 삼국시대·판타지 일상1의 안전 필터 재시도 및 계획 재생성, 입력 파일명 교정 이력과 의상·구도 등 시각 QA 차이를 그림 저장소에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 초선 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 삼국시대 일상1·메카 일상1·3은 안전 필터 절차 뒤 계획기로 재계획했으며 필수 갈래·세계 사이 중복 검사를 통과. 모든 생성본의 손·팔 연결과 계획 차이, 재시도 이력을 그림 저장소 기록에 남기고 기존 등록을 보존.

## 2026-11-02 · gpt · 여포 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계컷 3장과 일상컷 15장을 등록 도구로 추가. 계획 검사 통과, 필터 재시도·메카 일상4 재계획 및 구도·장식·배경 무기 등 시각 QA 차이를 그림 저장소에 기록하고 기존 등록을 보존.

## 2026-11-02 · gpt · 주유 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 기준컷 3장과 일상컷 15장. 세 세계 통합 계획으로 장소·구도 중복을 피했고, 안전 필터 재시도 및 해당 번호 재계획 이력과 시각 QA를 그림 저장소에 기록. 등록 도구로 추가하며 기존 등록과 다른 작업을 보존.

## 2026-11-02 · gpt · 손권 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 기준컷 3장과 일상컷 15장. 생성 도중 추가된 일상 무기 장신구 규칙과의 차이 및 배경 인물을 QA에 기록하고 원본 결과를 보존. 등록 도구로 추가하며 기존 등록과 다른 작업을 보존.

## 2026-11-02 · claude · 일상컷 — 무기는 들지 않고 그 무기를 본뜬 장신구로
- lib/prompt-sam.js · lib/prompt-spec.js — hold 가 무기(검 · 창 · 언월도 · 극 · 활 · 도끼 · 방패 …, isWeapon)면 일상컷에서 손에 드는 물건이 없고, 지시문에 SIGNATURE ACCESSORY 줄(무기 없이 그 모양 · 색의 작은 장신구 하나)을 넣는다(사용자 「무기를 일상컷에선 들고 있는것보단 악세사리류로 대체」 — 조운 창 끊김 · 하후돈 등 뒤 칼). 부채 · 두루마리 · 인장은 그대로 든다. 279명 중 무기 장수 149
- tools/casual-plan.cjs — 장수 카드가 casualHold 를 쓴다(무기 장수는 「그 장수의 물건을 든 컷」 규칙이 없다). tests/casual-plan.cjs — 무기 셋 · 부채 하나로 시험
- IMAGE_RULES.md · docs/IMAGE_AUTOMATION.md — 규칙과 검수 항목

## 2026-11-02 · claude · GPT 세션은 AI 검수 뒤 묻지 않고 바로 올린다
- docs/IMAGE_AUTOMATION.md — 0절을 원소 공방과 같은 승인으로(사용자 「삼국지도 원소처럼 바로 올리게 바꿔줘」): 검수(qa)를 적고 묻지 않고 올리며, 검수에서 걸린 것도 passed:false 로 적고 올린다. 멈춤(block) 조건 · 덮지 않기 · 강제 push 금지는 그대로
- IMAGE_RULES.md · AGENTS.md — 「올리기 전에 사람이 본다」 에 GPT 세션 예외를 적고 문서를 가리킨다. 사람이 지켜보는 세션은 그대로 「올릴까?」

## 2026-11-02 · claude · 일상컷 계획기 — 칸 몇 개만 다시 짤 때도 그 장수의 물건 컷을 본다
- tools/casual-plan.cjs — 「그 장수의 물건을 든 컷(한두 장)」 을 새로 짠 칸 수(3 이상)가 아니라 묶음 전체로 본다. 하후돈 무협 casual10 한 칸만 다시 짜니 물건 컷이 없는 묶음이 통과됐다(사용자 「등뒤로 칼을 들고 있는데 저 자세는 불가능해」)

## 2026-11-02 · claude · 공용 트리 모듈 복사 — 코스튬 컷의 안 쓰는 프레이밍 칸
- lib/casual-tree.js · lib/casual-tree-v2.js — 공용 트리 모듈(game 원본)을 그대로 복사. 표에 costume_required.not_frames 가 있으면 그 옷 계열 컷에 그 프레이밍을 안 쓴다(이유 code costume). 이 공방 표엔 그 칸이 없어 동작은 그대로

## 2026-11-02 · claude · 일상컷 계획기 — 빈 기록 폴더 검사는 실패로
- tools/casual-plan.cjs — --check 가 기록 0 장(폴더 · --from 잘못)일 때 「통과 — 0 장」 으로 끝나던 것을 걸림으로

## 2026-11-02 · claude · 일상컷: 계획기 필수 · 세계 셋 같은 장면 금지 · GPT 자동화 문서
- IMAGE_RULES.md — 일상컷은 반드시 계획기로, 세계 셋이 같은 장면(장소 · 자세 추천 = 구도)을 쓰지 않는다, 옛 묶음을 두고 더할 땐 --fresh(사용자 「1,2,3 다 해줘」 · 「대체하는건 아니고, 추가로」)
- tools/casual-plan.cjs — --world all(세계 셋 한 번에) · --fresh(옛 묶음 뒤 번호로 새 다섯 장) · --others, 다른 세계 · 옛 묶음과 같은 장면 검사, --fresh 가 다음 인자를 값으로 먹던 것 고침
- tools/casual-check.py — 세계 사이 같은 장면 알림(옛 묶음은 실패로 치지 않는다)
- docs/IMAGE_AUTOMATION.md · tools/image-claim.cjs · tools/prompt-pack.cjs · tests/image-claim.cjs — 원소 공방의 GPT 자동화를 옮겼다. 올리기 전 사람이 보는 것은 그대로(삼국지엔 「묻지 않고 올린다」 승인이 없다)
- tests/casual-plan.cjs — 세계 셋 새 묶음 시험 · AGENTS.md — 문서 연결 · 검사 목록

## 2026-11-02 · gpt · 관우 세 세계의 모자란 일상컷 12장 보충
- data/img.json — 기존 일상1을 보존하고 삼국시대·판타지·메카의 일상2~5를 등록기로 추가해 세계마다 5장 완성. 두 필수 갈래·장면 중복·1024×1536·기준 그림 및 원본 해시를 확인했고, 생성 필터에 막힌 의상은 노출 완화와 장면 재계획 이력을 기록했다.

## 2026-11-02 · gpt · 조운 메카 정면 · 바닥에 짚은 수직 창
- 그림 저장소 img/조운_mecha_kr_mmorpg_f.webp · records/조운/mecha.kr_mmorpg-ui.json · records/replacement.json — 사용자 재수정 요청으로 정면을 보고 두 발로 서서 창을 몸 옆에 수직으로 짚는 자세로 교체. 창날부터 손·바닥 끝까지 한 축으로 드러내고 얼굴·갑옷·메카 배경은 이어 갔다. 이전 이미지 해시·기록 보존, 썸네일 재생성, 도감 파일명 유지.

## 2026-11-02 · gpt · 조조 일상컷 세 세계 각각 다섯 장 보충
- data/img.json — 세계별 기준 그림을 참고한 일상1~5 총 15장을 등록기로 추가. 세계마다 노출 갈래와 세계 안 갈래를 서로 다른 컷으로 확인했고, 생성 기록에 기준 그림·원본 해시와 의상 완화·재시도 이력을 남겼다.

## 2026-11-02 · claude · 지시문 — 창 · 무기는 끊기지 않는 한 자루로
- lib/prompt-spec.js · lib/prompt-sam.js: 세계 그림의 SIGNATURE ITEM 줄과 일상컷에서 그 장수의 물건을 들 때(SIGNATURE ITEM SHAPE 줄)에 「한 번만 그리는 온전한 물건 — 창 · 언월도 · 극 · 지팡이 · 활은 자루 끝에서 날까지 곧은 한 줄, 날은 하나, 몸 앞이나 옆에 — 머리 · 어깨 뒤로 지나가지 않고, 꺾이거나 몸 · 팔에 끊기거나 둘이 되지 않는다, 화면에 잘리면 곧은 한 줄로 나간다」(사용자 「창이나 무기가 잘리지 않도록 지시문 수정」 — 조운 메카 세계 그림의 창이 머리 뒤로 끊기고, 메카 일상컷의 창대가 꺾였다).
- 조운 메카 세계 그림은 일상컷과 얼굴이 이어져야 해서 그대로 둔다(사용자). tests/casual-tree-v2.cjs — 추천 × 장소의 대표 옷을 정해 둔 갈래가 아닌 것 먼저(앞 칸의 클로즈업 규칙과 맞춤).
## 2026-11-02 · gpt · 조운 메카 창대 연결 수정
- 그림 저장소 img/조운_mecha_kr_mmorpg_f.webp · records/조운/mecha.kr_mmorpg-ui.json · records/replacement.json — 사용자 지적대로 창대의 중간 구간을 드러내고 손잡이·용 장식 창날까지 한 축으로 정렬하는 이미지 편집. 얼굴·갑옷·배경은 유지하고 이전 이미지 해시와 기록을 보존. 이전 썸네일은 삭제해 자동 재생성, 도감 파일명은 그대로.

## 2026-11-02 · claude · 일상컷 — 정해 둔 갈래 컷엔 얼굴 클로즈업을 쓰지 않는다
- data/casual-tree.json frame_rules.face_close.not_required — 노출 · 세계 안 갈래 컷이 얼굴 클로즈업으로 짜이면 옷이 안 남아 갈래가 무의미했다(유비 · 조운 노출 갈래 보충을 짜다 보니 계획기가 클로즈업만 냈다). pkm 과 같은 규칙, 공용 모듈이 이미 읽는다.

## 2026-11-02 · claude · 진군 화살표 — 화살촉은 선이 다 그려진 뒤에
- 선을 그리는 동안 화살촉(marker)을 떼었다가 다 그려지면 단다 — 그리기 시작할 때 화살촉이 끝에 먼저 떠 있던 것(사용자 「화살촉은 선 다 그려진 뒤에 나오게」). 움직임 줄이기면 처음부터 화살촉째로.

## 2026-11-02 · gpt · 하후돈 필수 갈래 보충과 사마의 세 세계 그림 등록
- data/img.json — 하후돈은 먼저 등록한 세계별 일상 1~5번을 보존하고 역할극 casual6을 세계마다 추가(총 21장). 사마의는 세계 그림 3장과 세계별 일상 5장(총 18장); casual1 홈웨어와 casual3 역할극으로 서로 다른 두 필수 갈래를 채웠다.
- sam-atelier-img의 img/ · records/ — 생성기 kr_mmorpg v3 지시문, 원본·출력·참고 해시와 재시도 기록을 저장. 39장 전체 디코딩·해시 검증 및 tools/casual-check.py의 두 장수 세 세계 검사를 통과.

## 2026-11-02 · claude · 전장 움직임 — 깃발 꽂기 · 진군 화살표 · 이름표 차례로 · 그림 날아오기
- Framer Motion 은 React 전용이라 같은 팀 Motion 의 작은 판(animate + spring)을 묶어 lib/vendor/motion-mini.mjs(압축 5KB)로 두고, lib/motion-fx.js 에 효과를 모았다(사용자 「Framer Motion 으로 전장에 이펙트」 → 「둘 다 붙여줘」).
- 전장: 자리를 고르면 깃발이 떨어져 꽂히며 튕긴다, 같은 진영이 둘 이상 서면 세운 차례대로 진군 화살표가 그려진다(진영 색, 살짝 휜 길), 진영 · 무리를 바꾸면 이름표가 차례로, 미리 보기 · 크게 보기 그림은 누른 이름표 · 자리에서 날아와 커진다. 위치 · 크기 · 투명도만, 움직임 줄이기면 끈다.
- tests/screen.cjs — 시험 서버가 .mjs 를 자바스크립트로 내준다.

## 2026-11-02 · claude · 일상컷 묶음 계획기 — element 에서 옮김
- tools/casual-plan.cjs · tests/casual-plan.cjs 새로(사용자 「일상컷 계획 도구도 옮겨와줘」). 한 장수의 한 세계 일상컷 다섯 장을 겹치지 않게 한 번에 — 생성기와 같은 lib/casual-tree-v2.js · lib/prompt-sam.js 로 장면을 고르고 기록 · 지시문을 생성기 꼴로 쓴다. 이미 있는 번호는 짜지 않고 겹침 검사에만.
- 삼국지 규칙으로: 정해 둔 두 갈래(노출 갈래 — 장수마다 란제리풍 · 수영복 · 역할극을 돌려 가며, 세계 안 갈래 — 세계 안 시대의 방 · 목욕 · 지붕 · 여관)를 앞 칸부터 · 시대 넷(지금 현실 · 역사의 자리 · 세계 안 · 무대·환상) · 그 장수의 물건(hold) 한두 장 · 그림 저장소의 다른 장수 기록에서 덜 쓴 장소 · 옷 · 자세 · 표정 · 소품 먼저. --check 로 올리기 전 묶음 검사.

## 2026-11-02 · gpt · 하후돈 세 세계 그림과 세계별 일상컷 다섯 장 등록
- data/img.json — kr_mmorpg v3 세계 그림 3장과 각 세계 참고 그림으로 만든 일상컷 15장을 등록 도구로 추가. 기존 그림과 등록 항목을 보존.

## 2026-11-02 · claude · 전장 지도 확대 · 축소
- 지도 오른쪽 아래 − ＋ 맞춤(100~400%), 폰은 두 손가락 벌리기, PC 는 Ctrl(⌘)+휠, 확대하면 끌어서 옮기기 — 손가락 · 마우스 자리를 붙잡고 커진다(사용자 「전장 이미지 확대, 축소 기능도」).
- 자리는 지도 백분율이라 함께 커지고 이름표 글씨는 그대로라 확대하면 겹치던 이름표가 풀린다. 전장 · 세계를 바꾸면 맞춤으로.

## 2026-11-02 · claude · 일상컷 — 세계마다 두 장은 정해 둔 갈래
- IMAGE_RULES.md · data/casual-tree.json(required.note): 세계마다 다섯 장 중 노출 갈래(란제리풍 · 수영복 · 역할극) 한 장 + 세계 안 갈래(방 · 목욕 · 지붕 · 여관) 한 장을 서로 다른 컷으로 확정, 나머지 세 장은 자유(사용자 「각각 1장해서 2장은 확정」 — 전엔 둘 중 하나만 한 장 이상).
- tools/casual-check.py 새로 — 그림 저장소 기록의 scene 으로 세계마다 두 갈래가 채워졌는지, --plan 으로 남은 칸에 넣을 갈래. 지금 유비 · 조운 · 하후돈은 세 세계 모두 노출 갈래가 없다(세계 안 갈래는 casual1).

## 2026-11-02 · claude · 전장 — 일곱 전장 지도에 장수를 세운다 · 군웅은 열넷의 무리로
- battle.html · lib/battle.css · data/battles.json 새로. 호로관 · 장판파 · 한중 · 관도 · 이릉 · 적벽 · 오장원을 삼국시대 · 판타지 · 메카로 각각 다른 구성의 지도 21장(사용자 「21장 따로따로」, 그림 저장소 backgrounds/battles/), 지도마다 이름 붙은 장수 자리 여덟을 그림을 보고 잡았다.
- 진영을 고르면 역할 넷(군주 · 무장 · 책사 · 문관 — 사용자 「역할 넷 그대로」)별 이름표, 누르면 그림 미리 보기 → 배치하기 → 지도의 자리, 선 자리를 누르면 크게 보기 · 다른 자리로 · 빼기. 배치는 전장 × 세계마다 이 브라우저에, 진영을 섞어 세운다. 머리 메뉴 · 타이틀 메뉴에 「전장」.
- 군웅 102명을 소속 무리 열넷(동탁군 · 여포군 · 원소군 · 원술군 · 공손찬군 · 형주 · 익주 · 한중 · 서량 · 남만 · 황건 · 한 조정 · 재야 · 그 밖의 제후)으로 — 설계표 군웅 세력에 camps, 장수에 camp(사용자 「군웅쪽도 각 진영별로」). tools/sam-design.py check 가 군웅마다 camp 를 본다.

## 2026-11-02 · gpt · 조운 일상컷 다섯 장 규칙 보충
- data/img.json — 세 세계의 casual4·5 여섯 장을 등록기로 추가해 세계마다 일상컷 다섯 장을 채웠다. 기존 1~3번과 기준컷을 보존하고, 새 컷은 각 세계 기준컷을 참고한 서재·테라스 휴식. WebP·생성 지시문·참고 해시는 sam-atelier-img에 기록.

## 2026-11-02 · gpt · 유비 일상컷 다섯 장 규칙 보충
- data/img.json — 세 세계의 casual4·5 여섯 장을 등록기로 추가해 세계마다 일상컷 다섯 장을 채웠다. 기존 1~3번과 기준컷을 보존하고, 새 컷은 각 세계 기준컷을 참고한 요리·등불 산책. WebP·생성 지시문·참고 해시는 sam-atelier-img에 기록.

## 2026-11-02 · claude · 화면이 늦게 뜨던 것 — 글꼴을 쓰는 것만 · 그리기를 막지 않게
- 모든 화면이 제목 글꼴 넷(Song Myung · Hahmlet · Orbit · Noto Serif KR)을 한꺼번에 받아 글꼴 목록만 수백 KB, 그걸 받기 전엔 화면이 안 그려졌다(사용자 「화면 로딩이 엄청 느린데」).
- 제목 글꼴은 lib/workspace-theme.js 가 지금 공간의 것 하나만 붙이고, 본문 글꼴은 400 · 700 두 굵기만, 글꼴 줄은 전부 그리기를 막지 않게(media=print → onload). 한자 도장 · 세력 기호 글꼴은 쓰는 112자만(text=) — tests/fonts.cjs 가 빠진 글자를 본다. 군막 첫 그리기 0.37초 → 0.2초 안팎, 받는 글꼴 1.6MB → 0.8MB(도감).

## 2026-11-02 · claude · 타이틀 작은 글씨 12px
- 폰 현판 아랫줄(10~12px)과 공간 넘기기 설명(11px)을 12px로 — 원소 공방 점검에서 같이 걸린 것.

## 2026-11-02 · claude · 그림 규칙 — 일상컷 세계마다 다섯 장
- IMAGE_RULES.md 2절: 일상컷을 세계마다 세 장 → 다섯 장(casual1 ~ casual5)으로. 이미 세 장 있는 세계는 4 · 5 를 더하고 앞 셋은 그대로(사용자 「일상컷은 5장으로 고쳐줘」). 생성기 번호 고르기(1~9) · 도감 · 등록은 장 수를 묶지 않아 그대로.

## 2026-11-02 · claude · 군막 점검 반영 — 세력 카드 전체가 도감 길 · 단추 44px · 글씨 12px
- 세력 카드 이름 링크(25px)만 누를 수 있던 것을 카드 전체가 그 세력의 도감으로 가게(키보드 초점은 카드 테두리로 보임). 공간 고르기 · 배경 끄기 · 패치 기록 단추를 44px로, 최근 그림 · 빈 칸 아랫줄 글씨 11~11.5px → 12px(사용자 「군막도 고쳐줘」).

## 2026-11-02 · claude · 도감 · 프롬프트 점검 반영(frontend-design · ui-ux-pro-max)
- 도감: 폰 단추를 손가락 크기 44px로, 「그림 있는 것만」 체크 상자를 공간 단추로, 거르기 줄은 옆으로 밀되 오른쪽 끝을 흐려 더 있다는 표시, 붙는 판을 평평한 바탕 대신 비치는 막으로, 「세력 설명」에 펼침 표시(▸).
- 글꼴: 한자(魏 蜀 吳 雄 · 성씨 도장)를 고정폭 글꼴 대신 Noto Serif KR로, 능력치 숫자와 빈 칸 「아직 없다」(11px)를 본문 글꼴 12px로, 설계 고르기를 공간 테두리의 선택 상자로. 폰 머리 메뉴 글씨 11→12px, 머리 설명은 한 줄.
- 프롬프트: 폰 붙는 단계 줄이 바탕 장면을 자르던 불투명 띠를 걷고 내려 읽을 때만 비치는 막, 「?」 단추에 「설명 보기」 글씨, 비어 있는 단계는 「—」 대신 이름(세력), PC 본문을 머리 · 메뉴와 왼쪽 줄 맞춤, 판 안 고르기 칸은 틀 대신 얇은 선.

## 2026-11-02 · claude · 군막 머리말 위 작은 「삼국지 공방」 표시 뺌
- 머리 제목과 겹치는 꾸밈 표시라 지움 — 머리말은 「장수 한 명이 여성 한 명이 된다.」부터(사용자 「그 작은 삼국지 공방 표시도 지워줘」).

## 2026-11-02 · claude · 군막 문을 그림 단추로 · 세계마다 제목 글꼴 · ui-ux-pro-max skill
- 군막 문 셋을 타이틀과 같은 공간별 그림 단추로(CSS 상자 · 1px 테 대신), 폰에선 타이틀처럼 위에서 아래로(사용자 「디자인이 촌스럽다 — 폰트도, border 도」).
- 제목 글꼴을 세계마다 — 무협 Song Myung(직지 목판 명조) · 판타지 Hahmlet · 메카 Orbit. 머리 제목 · 섹션 제목 · 타이틀 현판 · 단추가 따르고 본문은 IBM Plex Sans KR 그대로. 굵기가 하나뿐인 글꼴이라 가짜 굵게를 끔.
- 그림 단추 변수(--ui-*)를 타이틀 안에서 lib/material.css 로 옮겨 두 화면이 같이 씀. 디자인 점검 skill ui-ux-pro-max 를 myth-atelier 에서 옮겨 설치(AGENTS 「꾸밈 · 글꼴」).

## 2026-11-02 · claude · 군막 문 설명 줄 뺌
- 군막 첫 칸의 문 셋(드래프트 · 도감 · 프롬프트)에서 아랫줄 설명을 지우고 이름만 — 문 높이를 줄이고 가운데 맞춤, 폰에서도 셋이 한 줄(사용자 「메뉴이동 버튼의 하위 텍스트는 삭제」).

## 2026-11-02 · claude · 군막 문에서도 「오늘의 대국」 뺌 · 타이틀 메뉴를 머리 메뉴 차례로
- 군막 문을 셋(드래프트 · 도감 · 프롬프트)으로 — 드래프트 문 설명에 「오늘의 대국도 여기서」. 좁은 화면에선 드래프트 문이 한 줄을 다 쓰고 둘이 그 아래.
- 타이틀 메뉴 차례를 머리 메뉴와 같게 — 군막 · 드래프트 · 도감 · 프롬프트(사용자 「군막에서도 빼주고 타이틀 메뉴 순서를 헤더랑 동일하게」).

## 2026-11-02 · claude · 타이틀 메뉴에서 「오늘의 대국」 뺌
- 드래프트와 같은 게임이라 타이틀 메뉴를 넷(드래프트 · 도감 · 프롬프트 · 군막)으로(사용자 「드래프트랑 오늘의 판은 같은 메뉴니까 하나는 없애줘」).
- 오늘의 대국은 게임 안 새 대국 설정 단추 · 주소 ?daily 그대로 — 드래프트 단추 아랫줄을 「삼국지 쟁탈전 · 오늘의 대국」으로.

## 2026-11-02 · claude · 타이틀 — 폰 현판 글씨가 판 안에 · 빈 곳 누르면 배경만
- 폰에서 현판 글씨가 장식을 넘던 것 — 제목 화면 너비에 맞춰 19~24px, 아랫줄 10~12px 로(360·414px 아홉 공간 확인).
- 타이틀 빈 곳을 한 번 누르면 메뉴·소개가 사라지고 배경 장면만, 다시 누르면(또는 Esc) 돌아옴. 숨긴 동안에도 ← → 로 공간을 넘겨 장면 구경(사용자 「바탕화면 한 번 탭하면 목록이 없어지게」).

## 2026-11-02 · claude · 타이틀 현판 글씨 조금 작게
- 현판 위 「삼국지 공방」 글씨를 PC 최대 42→34px, 폰 30→26px 로 줄임(사용자 「타이틀 텍스트 크기 좀만 줄여줘」).

## 2026-11-02 · claude · 타이틀 현판·단추를 그림으로 — 공간마다 한 벌
- 현판·주 단추·보통 단추·둥근 단추를 공간 아홉마다 같은 재질의 투명 그림 한 장(그림 저장소 backgrounds/ui/)에서 잘라 씀 — 배경 장면과 따로 놀던 CSS 판·단추를 바꿈(사용자 「버튼이나 타이틀이 너무 따로 노는감」).
- 글씨는 그대로 낱말 표에서 얹고, 주 단추 글씨색은 그림 가운데 밝기로 공간마다 정함. 메뉴를 감싸던 틀 상자는 걷고, 밝은 공간도 메뉴 쪽은 어둡게 깔아 글씨가 섬.

## 2026-11-02 · claude · 타이틀 화면 — 배경 장면을 화면 가득, 공방 안내판은 군막으로
- index.html(새) — 사용자 「너무 배경이 안 보이는데, 첨부했던 UI 처럼 메인화면을 게임 첫 진입화면처럼, 지금 메인은 거기서 버튼 눌러서 들어가는 식으로」. 공간 배경 장면이 화면 가득(메뉴 쪽만 옅은 막), 공간 장식 틀 안에 공방 현판(주 단추 얼굴)과 큰 메뉴 다섯 — 드래프트 · 오늘의 대국 · 도감 · 프롬프트 · 군막, ◀ ▶ · ← → 로 공간 아홉 넘기기, 오른쪽 아래에 공간의 이야기. 폰은 메뉴가 아래, 배경이 위. 예전 게임 주소 넘기기는 여기 그대로.
- hall.html(← index.html) · lib/workspace-ui.js · lib/words.js — 공방 안내판은 「군막」 으로(머리 항해 군막 · 드래프트 · 도감 · 프롬프트, 문양은 타이틀로).
- lib/material.css · tests/screen.cjs · AGENTS.md — 메뉴 단추도 공간별 꾸밈, 타이틀 검사(메뉴 · 공간 넘기기 · 배경)와 군막 검사.

## 2026-11-02 · claude · 공간별 꾸밈 — 장식 틀 · 배경 장면 · 단추 모양을 공간 아홉마다
- lib/material.css — 사용자가 보인 레퍼런스(무협 비취 현판 · 판타지 룬 양피지 · 메카 네온 강판) 「이런 식의 배경이나 버튼 css 로는 어려울까?」 → CSS 만의 시안을 먼저 보이고 「공간별로 따로 적용해줘」. 공간마다 생성한 장식 틀(가운데 투명)을 9칸 틀(border-image, 잰 모서리 14~21%)로 섹션 · 패널 · 공간 고르기 · 세력 카드 · 내비게이션에 — 레이아웃은 그대로 그림 폭만. 단추는 공간마다 모양 · 얼굴 · 테 · 빛: 강호 객잔 등롱 알약 · 도화검무 비취 육각 현판 · 주칠 궁전 계단 모서리 칠기 · 금서고 책 표지 + 자수정 · 요정 숲 잎 · 용의 대장간 화살촉 + 불씨 보석 · 네온 우중 팔각 네온 · 정비 격납고 비스듬한 강판 + 해저드 띠 · 궤도 일출 그라데이션 테 알약. clip-path 가 포커스 테를 자르므로 :focus-visible 에선 모양을 풀고 맞색 테. 버튼 얼굴은 앞서 깐 판 재질 규칙에서 뺐다(고른 칸이 재질에 덮여 글자가 안 보이던 것).
- 그림 저장소 backgrounds/frames/ · backgrounds/room-*.webp · records/backgrounds/ — 틀 아홉(투명, 512px)과 배경 장면 아홉(1536×1024, 쪽 배경 · 공간 고르기 그림 자리), 지시문 · 처리 · 원본 sha256.
- AGENTS.md — 자리.

## 2026-11-02 · claude · 질감 — 판 · 단추 · 내비게이션에 공간마다의 재질
- lib/material.css(새) · index.html · dex.html · prompt.html — 사용자 「버튼이나 div창, 네비게이션 bar 등에도 어울리는 질감 표현을 얻을 수 있을까? 필요하면 이미지 생성 도구」. 공간마다 재질 한 장을 생성해(먹물 번진 닥종이 · 비단 · 금박 든 주칠 · 마도서 가죽 · 이끼와 나무껍질 · 두드린 강철 · 빗방울 유리 · 콘크리트 · 단열 포일) 이음새 없는 타일로 만들어 판 바탕에 바탕색 86% 막 아래 깔았다. 단추는 위 빛 · 아래 그늘(보조), 광택 한 겹 · 공간의 빛(주 — 등롱 · 금테 · 결계 · 용암 · 네온 · 일출). 내비게이션 무늬는 CSS — 대발 · 금실 · 문살 · 금박 점 · 열매 점 · 리벳 · 스캔라인 · 해저드 띠 · 별가루+일출 띠. 쪽 배경과 공간 고르기 그림 자리는 배경 그림이 없으면 재질.
- lib/workspace.css · lib/room.css — 재질 위 글자 대비를 재질의 가장 밝은 · 어두운 2% 까지 섞어 계산해 4.5:1 이 모자란 밝은 공간 셋의 색을 계열 그대로 조금 짙게(도화검무 · 요정 숲 · 정비 격납고의 주색 · 맞색 · 금속 · 흐린 글), 쪽 배경 맨 밑 층에 재질.
- 그림 저장소 backgrounds/textures/ · records/textures/ — 재질 아홉(합 472KB)과 지시문 · 처리 · 원본 sha256.

## 2026-11-02 · claude · 공간 아홉을 다시 짬 — 무협 · 판타지 · 메카, 계열이 다른 색이 부딪히는 팔레트
- lib/workspace.css · lib/workspace-theme.js · lib/room.css · lib/workspace-ui.js · lib/words.js · lib/img.js — 사용자 「콘셉트 비주얼 디렉터로서, 한 색의 명도·채도만 바꾸는 지루한 조합 말고 서로 다른 계열의 색이 부딪히며 독창적인 내러티브를 만드는 팔레트로 — 무협 · 판타지 · 미래 메카와 연상되는 소재로」. 옛 아홉(한 색 계열)을 내리고 새 아홉: 강호 객잔(먹빛 청록 × 등롱 주홍 × 비취 · 금박) · 도화검무(복사꽃 분홍 × 청록 검기 × 먹, 기본) · 주칠 궁전(주칠 × 비취 × 군청 · 금박) · 금서고(자줏빛 결계 × 금박 장정 × 독초 연두) · 요정 숲의 아침(이끼 × 자수정 × 산호) · 용의 대장간(강철 청회 × 용암 주황 × 서리 청) · 네온 우중(남흑 × 핫 마젠타 × 시안 · 산성 노랑) · 정비 격납고(콘크리트 회색 × 경고 주황 × 정비 청) · 궤도 일출(남보라 우주 × 일출 산호 × 오로라 민트). 공간마다 문양(등롱 · 검과 꽃 · 지붕 · 마도서 · 버섯 · 모루와 불 · 간판과 비 · 해저드 줄 · 행성과 해)과 빛 번짐 두 색, 글자 대비는 아홉 모두 4.5:1 이상(계산으로 검사). 공간 열쇠가 바뀌어 저장 칸을 samguk_room_v2 로(옛 값은 새 기본으로).
- lib/sam.css — 세 색이 같이 보이게: 제목 밑 세 띠(주색 · 맞색 · 금속), 머리말 · 문 이름은 맞색, 문을 짚으면 금속 테두리.
- tests/screen.cjs · AGENTS.md — 공간 고르기 검사와 자리.

## 2026-11-02 · gpt · 조운 세계 셋 · 일상컷 아홉 등록
- data/img.json — kr_mmorpg v3의 삼국시대·중세 판타지·메카 기준컷과 세계별 일상컷 셋씩, 총 12장을 등록기로 추가. 유비 등 기존 등록은 보존하고 WebP·지시문·참고 해시·재시도 기록은 sam-atelier-img에 저장.

## 2026-11-02 · claude · 첫 화면 · 게임은 draft.html 로 · 공간 넷 더함
- index.html · lib/sam.css · lib/words.js — 사용자 「공방 처음 진입 화면 만들어줘. 다른 공방처럼」. 새 첫 화면: 문 넷(드래프트 · 오늘의 대국 · 도감 · 프롬프트) · 세력 넷 카드(장수 · 확정 · 시안 · 그림 수, 누르면 그 세력 도감) · 최근 그림 여덟 · 패치 기록 · 공간 고르기. 예전 게임 주소의 몫(?daily · ?local · #sam-transfer)은 draft.html 로 그대로 넘긴다.
- draft.html(← index.html) · sam.webmanifest · tools/sam-design.py · tests/assets.cjs · tests/regression.cjs · tests/dot-screen.cjs · tests/words.cjs — 게임은 한 글자도 안 바꾸고 이름만 옮겼다(게임은 제 주소를 location.pathname 으로만 쓴다). 설치 앱 시작은 그대로 게임(start_url ./draft.html).
- lib/workspace.css · lib/workspace-theme.js · lib/room.css · lib/workspace-ui.js — 사용자 「테마도 몇가지 추가」. 공간 넷 — 적벽의 밤(검붉은 강 · 불배 주황) · 도원(복사꽃 분홍 · 잎 초록) · 북방 설원(눈빛 · 위의 남색) · 동작대(청동 금빛 · 비취), 문양(불배 · 복사꽃 · 눈꽃 · 누대와 참새). 항해에 「드래프트」. 원래 다섯의 주석도 삼국지 말로.
- tests/screen.cjs · AGENTS.md · CLAUDE.md · README.md — 첫 화면 검사(문 · 세력 · 공간 아홉 · 패치 · 옛 주소 넘기기)와 자리.

## 2026-11-02 · gpt · 유비 세계 셋 · 일상컷 아홉 등록
- data/img.json — 기본 kr_mmorpg v3 세계 그림 셋과 세계별 참고 그림으로 만든 일상컷 셋씩, 총 12장을 등록기로 추가. 앞 장수의 등록은 보존했다. WebP와 지시문·참고 해시·생성 기록은 sam-atelier-img에 저장.

## 2026-11-02 · claude · 체형 — 굴곡형 시안 40명을 풍만형 · 모래시계형으로
- data/sam-design.json — 사용자 「굴곡형 일부를 풍만형·모래시계형으로 옮겨줘」. 수수한 굴곡형(curvy) 시안 59명 중 40명을 번갈아 모래시계형 20 · 풍만형 20 으로(요약 · why 도 고침), 확정 장수는 그대로. 이제 풍만형 57 · 탄탄한 굴곡형 53 · 모래시계형 39 · 장신 굴곡형 33 · 가늘고 풍만한 형 32 · 건장한 굴곡형 30 · 굴곡형 20 · 아담한 굴곡형 15.

## 2026-11-02 · claude · 위 · 오 · 군웅 시안 214 — 자동 설계가 하나도 안 남았다
- data/sam-design.json — 사용자 「위·오·군웅 시안부터 다 써줘」. 위 64 · 오 50 · 군웅 100 을 시안으로(이름 설명 · 성정 · 고유 물건 · 머리 · 눈 색 · 인상 · 표정 · 체형 · 한국어 요약 · why). 남만은 그은 · 짙은 피부, 황건은 누런 머리, 사마사는 비단 붕대 한쪽 눈, 여령기는 아버지의 꿩깃. 말을 부를 말(백마장군 · 천리마 · rider · 늑대를 집에 들였다)은 「새하얀 정예 · 재목 · 무인 · 스스로 화를 불렀다」 로 바꿨다. 이제 자동 0 · 시안 266 · 확정 13, 장수 279 × 세계 셋 지시문 837 개가 조립된다. 같은 세력 안 같은 조합(체형 · 머리색 · 인상)은 많아야 셋.

## 2026-11-02 · claude · 촉 시안 52 — 자동 설계를 시안으로
- data/sam-design.json — 사용자 「가로 진행」. 촉의 자동 설계 52명을 시안(draft)으로: 장수마다 이름 설명 · 성정 · 고유 물건(마초 백은 용두 창 · 황충 큰 활 · 방통 봉황 깃 부채 · 위연 초승달 대도 · 황월영 나무 톱니 기계 …) · 머리 · 눈 색 · 인상 · 표정 · 체형 · 한국어 요약. 자동 돌림이 「풍만형 · 밤색 · 날카로움」 을 여섯 명에게 똑같이 줬던 것을 풀었다(같은 조합 많아야 둘). 팔을 잃은 장억은 몸 이상 대신 붕대 감은 팔뚝, 큰 귀 · 말 같은 것은 넣지 않았다. 헤어 · 얼굴형 · 눈 모양(세계마다)은 자동 돌림 그대로.

## 2026-11-02 · claude · 설계 상태 — 자동 · 시안 · 확정, 다시 설계 요청
- tools/sam-design.py · data/sam-design.json — 사용자 「두 가지 같이 하는 방법은? 손 설계가 마음에 안들면 다시 설계」 → 「가(시안 상태로도 그린다)로 진행」. designed 는 auto · draft · hand, 시안 · 확정은 summary.ko · design_by · design_date 가 있어야 한다. approve(시안 → 확정) · redo(다시 설계 요청 — redo {why, date}) · status 명령, 다시 쓸 때 앞 설계는 history 로. 손 설계 열셋은 확정으로 두고 한국어 요약을 적었다.
- dex.html · lib/words.js · lib/sam.css · tests/screen.cjs — 장수 카드에 ✎ 시안 · ★ 확정 · ↺ 다시 설계 표시와 한국어 설계 요약, 다시 설계 까닭. 설계 상태 거르기(전부 · 시안 · 다시 설계 · 확정 · 자동, 주소 ?st=). 그림이 생긴 조조 대신 그림 없는 장수로 빈 칸 검사.
- AGENTS.md · IMAGE_RULES.md — 상태와 흐름.

## 2026-11-02 · claude · 그림 저장소 sam-atelier-img 시작 · 첫 등록 아홉
- data/img.json — 사용자 「그림 저장소 만들었어」. 그림 저장소에 뼈대(README · 썸네일 워크플로 · records)와 관우 세계 셋 · 일상컷 셋(참고 그림 = 그 세계 그림, ref_sha256) · 조조 세계 셋을 webp 로 올리고(원본 PNG 는 기록에 sha256 만, 조조 판타지는 필터 재시도 1회 기록), 등록기로 적었다. 썸네일 워크플로가 img/thumb/ 아홉을 만들어 되커밋했다.

## 2026-11-02 · claude · 관우 일상컷 시험 — 세계 안 어색한 조합 · 판타지 · 메카 글자
- data/casual-tree-v2.json — 시험 계획에서 수도원 도서관 + 수건 두른 목욕 차림이 나왔다. 어색한 조합(⚠)에 「목욕 차림 · 수영복으로 세계의 서재 · 군영 · 부엌 · 연무장 · 시장 · 광장」 을 더했다.
- lib/prompt-sam.js · lib/prompt-spec.js — 메카 일상컷 벽에 關 이 걸렸다. 일상컷의 「읽혀도 되는 글자」 도 삼국시대만 한 글자, 판타지 · 메카는 문장 · 휘장 모양(CHARS.none). 관우 일상컷 셋(객잔 울 코트 · 수도원 도서관 홀터 드레스 · 전망 갑판 칼럼 가운)은 참고 그림의 그 사람으로 나왔다.

## 2026-11-02 · claude · 일상컷 「세계 안」 을 폼(세계)에 맞게 — 장소 열하나, 세계마다 다른 곳
- data/casual-tree.json · data/casual-tree-v2.json — 사용자 「일상컷에 시대 역사의 자리를 각 폼의 시대에 맞게 수정하거나 갈래 하나를 추가하는게 어떨까」 → 추천안(「세계 안」 을 키우고 「역사의 자리」 는 현대 유적 나들이로 둔다). 세계 안 장소 일곱에 worlds.<세계>(ko · en) — 방: 비단 휘장 침소 · 성탑 침실 · 승무원 선실, 여관: 객잔 · 선술집 · 정거장 바 …. 장소 넷을 더했다 — 서재(죽간 서재 · 수도원 도서관 · 함내 자료실) · 군영(군막 · 기사단 숙영지 · 격납고 대기실) · 부엌(객잔 부엌 · 성 부엌 · 함내 식당) · 연무장(연무장 · 기사 훈련장 · 시뮬레이터실), 받침 · 하는 일 · 소품은 닮은 장소(도서관 · 주방 · 체육관)에서 이었다. 공용 모듈은 그대로.
- lib/prompt-sam.js · lib/studio.js — Place 줄과 생성기 장소 이름이 참고 그림의 세계 몫을 쓴다.
- tests/casual-tree-v2.cjs · IMAGE_RULES.md — 세계 안 장소 열하나 · 세계마다 다른 글.

## 2026-11-02 · claude · 관우 책 줄 · 메카 배경을 우주 · SF 로
- data/sam-design.json — 관우 삼국시대 성정의 「등불 아래 춘추를 읽는다」 가 두 번 다 책을 손에 쥐게 해(청룡도와 두 손이 바빴다) 「허리에 매단 춘추 죽간 장신구(손에 들지 않음)」 으로. 사용자 「메카쪽은 배경을 좀 더 sf 쪽이나 우주쪽으로」 — 네 세력의 메카 세계 글 · 장면 셋을 우주로: 위 궤도 요새 · 함대, 촉 옥빛 위성의 돔 도시 · 고리 행성 · 궤도 엘리베이터, 오 바다 행성 궤도의 항모 · 조선소, 군웅 무법 소행성대 · 난파선 · 보라 성운.
- lib/prompt-spec.js — 메카 꼬리에 「먼 미래 SF 배경 — 우주 정거장 · 우주선 · 행성 · 성운, 동양 전통 건축 · 탑 · 기와 · 석등 없음」(전에는 안개 분지에 탑과 석등이 섰다). 다시 뽑은 관우 두 장 — 책 없음, 고리 행성 · 돔 · 우주선.

## 2026-11-02 · claude · 기본 화풍 kr_mmorpg v3 · 체형 볼륨과 굴곡
- data/style.json — 사용자 「v2를 기본으로 해주는데 체형을 전체적으로 볼륨감과 굴곡감이 느껴지게」. 기본을 kr_mmorpg 로, v3 은 v2 의 「elegant elongated proportions」(몸을 가늘게 당길 수 있다)를 「긴 다리 · 가는 허리 위에 가슴 · 골반 · 허벅지의 둥근 볼륨, 마르거나 납작하지 않게」 로.
- data/sam-design.json · tools/sam-design.py — 체형을 굴곡 여덟 갈래로만. 아담 → petite_curvy · 장신 · 마른 장신 → tall_curvy · 건장 → strong_curvy · 애슬레틱 → curvy_athletic 으로 60명을 옮겼고(관우 · 여포 · 사마의 · 하후돈 · 조운 포함), 자동 설계 돌림도 그 여덟에서만. check 가 다른 체형을 막는다.
- tools/port-look-spec.cjs · lib/look-spec.js — 삼국지 몫 체형 셋(tall_curvy · strong_curvy · petite_curvy), busty_slender 에 둥근 골반.
- tests/screen.cjs · AGENTS.md · IMAGE_RULES.md — 기본 화풍이 바뀐 것.

## 2026-11-02 · claude · 화풍 kr_mmorpg v2 — 화풍 줄을 앞으로, 무협풍 · 천상풍은 의상 · 장면 줄로
- data/style.json — v1 은 화풍 줄이 지시문 가운데(600낱말 뒤)에 묻혀 글로시와 거의 같았다. v2: 「게임 엔진 3D 모델 · 손으로 칠한 질감 · 셀 음영 아님」 으로 렌더를 못 박고 lead(개념 줄 바로 뒤), 세계 몫은 costume(WORLD 줄 끝 — 삼국시대 비단 띠 · 비치는 치마, 판타지 깃털 · 금 날개 장식 · 비치는 덧치마) · scene(MOOD 줄 — 무협풍 · 천상풍 · 메카 블룸). 관우 세 장 — 얼굴이 더 매끈한 반실사로, 판타지에 깃털 날개 장식 · 후광, 판타지 첫 시도는 안전 필터(sexual)에 막혀 같은 지시문 재시도로 통과.
- lib/prompt-sam.js — styleRow · lead · worlds.<세계>.costume · scene 을 읽는다(다른 화풍은 그대로 뒤에).

## 2026-11-02 · claude · 화풍 kr_mmorpg 시험 — 한국 MMORPG 프로모 렌더
- data/style.json — 사용자 「한국형 글로시를 한국 MMORPG 스럽게(아이온 · 블레이드앤소울 같이)」. 게임 이름은 넣지 않고 특징(반실사 3D 프로모 렌더 · 도자기 피부 · 촘촘한 세공 장식 · 윤곽광 · 빛 입자)만 적은 kr_mmorpg v1. 판의 worlds 덧줄로 삼국시대는 무협풍, 중세 판타지는 천상풍. 관우 세 세계 시험 — 피부 광택 · 반실사 얼굴은 늘었지만 차이는 작고, 천상풍(파스텔 · 날개 장식 · 입자)은 거의 안 나왔다.
- lib/prompt-sam.js — styleText 가 판의 worlds.<세계> 덧줄을 세계 그림에 붙인다.

## 2026-11-02 · claude · 관우 시험 — 판타지 · 메카가 삼국시대를 닮던 것, 화풍 글로시 더함
- lib/prompt-spec.js · lib/prompt-sam.js — 관우 세 세계 × 두 화풍 시험(사용자 「3가지 시대별로 2.5d · 한국형 글로시 하나씩」)에서 판타지가 한푸풍 장포 · 蜀 깃발 · 중국 산수로, 메카가 장포 위 다리만 기계로 나왔다. 세력 한자 · 깃발 한 글자는 삼국시대만(판타지는 문장 그림, 메카는 휘장 모양 — TEXT_RULE), 판타지 꼬리에 서양 옷 · 서양 유럽 배경을 못 박고(한푸 소매 · 장포 · 기와지붕 · 한자 깃발 금지), 메카 꼬리에 「목부터 발까지 장갑, 천 장포 없음, 망토도 판」. 장수 worlds.<세계>.traits 로 그 세계에만 붙는 성정 덧줄.
- data/sam-design.json — 관우 · 제갈량의 삼국시대 몫 성정(초록 전포 · 춘추 / 학창의)을 worlds.samguk.traits 로 떼고, 촉의 판타지 세계 글 · 장면을 서양 고원 왕국(회색 돌 성 · 알프스풍 · 용 문장)으로. 다시 뽑은 판타지 · 메카 넷은 의도대로 갈렸다.
- data/style.json — 게임 공방의 glossy_kr_game v1 을 비교용 화풍으로 더했다(기본은 game_keyart 그대로).
- tools/sam-design.py — worlds.<세계>.traits 칸을 본다.

## 2026-11-02 · claude · 그림 구조 개편 — 도감 · 생성기 · 설계표(세계 셋 여성 의인화)
- data/sam-design.json · tools/sam-design.py — 사용자 「기존 게임은 그대로 두고, 이미지 구조도 개편. 도감 따로, 삼국시대풍 · 서양 중세 판타지풍 · 메카풍으로 여성의인화」. 장수 279 를 게임 표(C · LORE · SEAL)에서 받고(게임은 읽기만), 세력 넷의 팔레트 · 세계 글 · 장면 셋, 역할 넷의 세계 차림 · 물건, 첫 묶음 13 명 손 설계 · 나머지 자동 설계(세력 팔레트 · 역할 · 돌림). seed · check.
- lib/prompt-spec.js · lib/prompt-sam.js · lib/look-spec.js · tools/port-look-spec.cjs — 원소 공방의 표 · 조립기를 장수 한 카드로. 세계 셋 차림 꼬리 · 과감 노출 세계마다, SIGNATURE ITEM, 깃발 · 인장 한 글자만, 말 · 짐승 없음. 삼국지 몫 머리색 열(칠흑 · 먹빛 녹음 · 밤색 …).
- data/casual-tree.json · data/casual-tree-v2.json · tests/casual-tree* — 일상컷 트리의 「쓰임의 현장」 을 「역사의 자리」 열 곳(박물관 · 대장간 · 잔도 · 적벽 · 성벽 · 찻집 · 무후사 · 누각 · 옛거리 · 한푸 사진관)으로, 소품 넷(죽간 · 호리병 · 깃털 부채 · 종이 등), 「나라 안」 → 「세계 안」.
- prompt.html · lib/studio.js · lib/words.js · lib/workspace-*.js · lib/room.css · lib/sam.css — 생성기는 세력 › 장수 › 갈래 › 단계. 공간 이름 · 문양을 삼국지로, 저장 열쇠 samguk_*.
- dex.html — 새 도감: 세력 넷 · 역할 차례 · 장수마다 세계 셋 · 능력치 · 일화 · 이름 찾기(한글 · 병음 · 성씨) · 그림 있는 것만 · 크게 보기 · 즐겨찾기(a: samguk).
- lib/img.js · tools/register-images.py · tools/make-thumbs.py · tools/roster.py · .github/workflows/register-images.yml · data/img.json — 그림 저장소 sam-atelier-img 로 등록 자동화. 한글 파일 이름이 git 이력에서 갇히지 않게 core.quotepath 를 끈다.
- tests/screen.cjs · tests/words.cjs · tests/look-spec.cjs · tests/register-images.py — 도감 · 생성기 화면(폰 · PC), 게임 파일은 낱말 검사 밖.
- AGENTS.md · CLAUDE.md · IMAGE_RULES.md · README.md — 자리와 규칙.


- 2026-11-16 관평: 세계컷 선택 2·2·2 확정, 세계컷 3장 + 일상컷 24장(세계별 기본 7장·전용 90번 1장) 등록. 원본 보존, 장면·인체 검수 기록 및 판타지 일상 7번의 미생성 차단·moderate 완료 기록 포함.
