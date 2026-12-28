/* 프롬프트 표 — 생성기가 쓰는 영어 문장과 선택지는 전부 여기 있다. 함수는 없다(tests/words.cjs 가 본다).
   조립은 lib/prompt-sam.js 가 한다. 장수·세력·역할마다 다른 글은 data/sam-design.json, 화풍 문장은 data/style.json 의 판에서 온다.
   원소 공방(element-atelier, 2026-10-30)의 표를 옮겨 왔다(2026-11-02) — 층(근본·가문주·주민)이 없고 장수 한 명이 한 카드다.
   뼈대: CONCEPT(그 장수를 여성으로) → TRAITS(그 장수의 일화·성정 한 줄 + 세력 팔레트) → 외형(AGE·SILHOUETTE·FACE) → WORLD(세력의 세계 글 + 역할의 세계 차림)
     → 장면·시간대 → STYLE · 노출 → 덧붙임 → OUTPUT(자세) · SIGNATURE ITEM · 표정 · BODY · RULES.
   세계 셋은 사용자 2026-11-02 「삼국시대풍, 서양 중세 판타지 시대풍, 메카풍으로 나눠서 이것도 여성의인화」. 현대는 일상컷이 맡는다. */
(function (root) {
  'use strict';

  /* 세계 셋 — 열쇠는 설계표 vocab.worlds 와 같다. ko 는 화면, head 는 세계 문단의 머리, tail 은 차림 틀({costume} = 설계표 roles.<역할>.worlds.<세계>.en) */
  var WORLDS = [
    { key: 'samguk', ko: '삼국시대', en: 'THREE KINGDOMS',
      head: 'WORLD — THREE KINGDOMS ERA: ',
      tail: 'COSTUME (Three Kingdoms era): {costume}. Authentic late-Han Chinese dress — cross-collared silk robes with wide sleeves and a broad sash, lamellar or scale armor laced with cords where armor is worn, bronze, jade and lacquer ornament, Han court hair ornaments; silk, lacquered leather, bronze and iron. No Western plate armor, no Japanese kimono or samurai armor, no Qing-dynasty dress, no modern material. LIGHT: natural daylight, torches or lanterns, unless TIME & WEATHER says otherwise.',
      /* 과감 노출 — 세계마다 따로(원소 공방 2026-10-30 — 공용 문장이 세계를 같은 옷으로 끌어당겼다) */
      exposureBold: 'EXPOSURE (bold): her robes open to show skin — the cross collar opened into a deep neckline with natural cleavage, bare shoulders and arms where the outer robe is cut away by design, the skirt panels cut with a high side slit at full length — it shows the side line of one leg as she stands, no leg pushed out or knee bent for it; armor pieces stay on and symmetrical. Nothing slipped off. Intimate areas covered; keep the costume material and palette.' },
    { key: 'fantasy', ko: '중세 판타지', en: 'MEDIEVAL FANTASY',
      /* 그 장수의 물건을 그 세계 것으로(사용자 2026-11-08 「무기 이미지가 판타지랑 메카에서 좀 더 그쪽 세계 느낌이 났으면」) — SIGNATURE 줄 · kv 판 「Her signature item — … —」 에 붙는다. 삼국시대는 없음(본디 그 세계 것) */
      sigForm: 'reimagined as a Western high-fantasy version of the same kind of object with the same silhouette: polished steel and silvered mithril throughout, the shaft or hilt also forged metal with engraved runes (never plain wood), a faint magical glow running along the edge and the runes, a gem-set guard or socket, a leather-wrapped grip and heraldic or elven ornament, with any animal motif re-sculpted in Western heraldic style and no Chinese fittings, silk tassels or hanzi',
      head: 'WORLD — MEDIEVAL FANTASY: ',
      tail: 'COSTUME (medieval fantasy): {costume}. Western medieval high-fantasy dress — plate, mail and heraldic tabards, gowns and mantles, circlets and crowns; steel, leather, wool, velvet and gold, subtle magical glow along the patterns. Her Three Kingdoms origin shows only through her signature item, her colours and her bearing — her outfit is Western: no wrap-collar robes, no wide hanfu sleeves, no flowing Chinese-style robe over armor, no East-Asian armor, no machinery, no modern material. The setting is Western European medieval — stone castles, Romanesque or Gothic architecture, European mountains, forests and towns; no Chinese architecture, no pagodas or curved tiled roofs, no hanzi on banners. LIGHT: natural daylight or the world\'s own magical glow, unless TIME & WEATHER says otherwise.',
      exposureBold: 'EXPOSURE (bold): her regalia opens to show skin — bare upper arms below the pauldrons, which stay seated on top of her shoulders (bare shoulders only where no shoulder guard sits), a deep open neckline under the gorget with natural cleavage, the tabard or gown cut with a high side slit at full length — it shows the side line of one leg as she stands, no leg pushed out or knee bent for it; armor pieces stay on and symmetrical. Nothing slipped off. Intimate areas covered; no corset; keep the costume material and palette.' },
    { key: 'mecha', ko: '메카', en: 'MECHA',
      sigForm: 'rebuilt as a far-future high-tech version of the same kind of object with the same silhouette: hard-surface alloy plates with panel lines, mechanical joints, vents and emitter nodes, an energy edge, plasma blade or glowing core in her glow-line colour and small status lights, with any animal motif re-sculpted as sleek machined armour and no wood, silk tassels or forged-bronze fittings',
      head: 'WORLD — MECHA: ',
      tail: 'MECHA DESIGN: she is a female mecha personification, built as {costume}; plates, joints, binders and glow lines carry her faction palette and the traits above; the plates must read as solid armor with visible joints, not as cloth or a gown; her signature item is rebuilt as part of the frame or as a mecha armament. Mecha plating covers her frame except where EXPOSURE opens it — no cloth robe, gown, skirt or long fabric over the plates; any cape is rigid armored binder plates. Her face and hair stay human. The setting is far-future science fiction — space stations, starships, planets, nebulae and high-tech structures; no traditional East-Asian architecture, no pagodas, tiled roofs or stone lanterns. ',
      /* 메카 전용 과감 노출(사용자 2026-11-08 「요즘에는 의상 노출을 명시해놔도 잘 안먹는 느낌이야」 — 메카는 공용 문장 「겉옷은 양어깨에 · 안쪽 옷 사이로」 에 「목부터 발끝까지 장갑」 이 겹쳐 가슴 창 하나만 남았다). 설계로 열린 장갑 */
      /* 2026-11-08 「세계컷 메카는 한번에 너무 많이 연거 같으니, 랜덤적으로 몇 군데만 여느식으로」 — 네 곳(어깨 · 위팔 / 가슴 창 / 허리 / 허벅지) 가운데 장수 · 세계마다 두 곳만(열쇠 해시 — 다시 그려도 같은 설계).
         exposureOpen 이 있으면 exposureLine 이 그 두 곳으로 exposureOpenTpl 을 채운다. exposureBold 는 장수를 모를 때(가슴 창 · 어깨) */
      /* 2026-11-13 사용자 「다리가 자연스럽지 않고, 무릎에서 꺾이는 그림들이 많이 … 어깨 장갑이 어깨에 안있고 어깨 바로 밑에다가」 — 「허벅지를 보여라」 가 바닥까지 오는 실루엣 · 전신 구도와 겹쳐 한쪽 다리를 트임 밖으로 내밀며 무릎을 꺾었고,
         「어깨 장갑과 손 장갑 사이의 맨 어깨」 가 어깨 장갑을 위팔로 내렸다. 삼국시대 · 판타지 트임은 재단만(옆 트임 · 길이 그대로 · 다리는 자세 줄이 정한다), 어깨는 「장갑은 어깨 위에 그대로, 그 아래 위팔이 맨살」. 메카 열쇠 shoulders 는 그대로(해시로 두 곳 고르기) */
      exposureOpen: [
        { key: 'shoulders', en: 'bare upper arms below the pauldrons, which stay seated on top of her shoulders' },
        { key: 'chest', en: 'a deep open chest window with natural cleavage framed by the chest plates' },
        { key: 'midriff', en: 'a bare waist and midriff between the bust plate and the hip armor' },
        { key: 'thighs', en: 'bare upper thighs between the hip armor and thigh-high leg plates' }
      ],
      exposureOpenN: 2,
      exposureOpenTpl: 'EXPOSURE (bold): her mecha frame is cut open by design in only these places — {open}; everywhere else she stays fully plated. The plates stay on, fitted and symmetrical, with skin clearly showing in each opening. Nothing slipped off. Intimate areas covered; keep the plate material and palette.',
      exposureBold: 'EXPOSURE (bold): her mecha frame is cut open by design in only these places — bare upper arms below the pauldrons, which stay seated on top of her shoulders, and a deep open chest window with natural cleavage framed by the chest plates; everywhere else she stays fully plated. The plates stay on, fitted and symmetrical, with skin clearly showing in each opening. Nothing slipped off. Intimate areas covered; keep the plate material and palette.' }
  ];

  /* 세계컷 가슴 재단(2026-12-09 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」 — 공방 공통 규칙, 글은 그대로).
     설계마다 chest 하나 — 1안 설계표 worlds.<세계>.chest · 2안 look.alt.worlds.<세계>.chest(2안은 1안 것을 물려받지 않는다). 비우면 cleavage(지금 노출 글 그대로).
     조립부 lib/prompt-sam.js chestCut 이 노출 줄의 「(natural )cleavage」 가 든 첫 마디(, ; — 경계)를 이 글로 바꾼다 — 꼬리는 살린다. 메카 가슴 창도 같은 함수.
     글은 짧은 판(같은 날 — 긴 글이 다른 공방 낱말 한도를 넘겼다). 바꾼 지시문이 낱말 한도를 넘는 설계는 cleavage(tools/sam-design.py chest) */
  var CHEST = {
    underboob: { ko: '언더붑', en: 'the top cut short at the underbust, the soft lower curve of her bust showing beneath its edge, no cleavage line', window: 'an underbust opening, the lower curve of her bust showing below the plate edge, no cleavage line' },
    sideboob:  { ko: '사이드붑', en: 'the top open at both sides from the underarm, showing the side curve of her bust, no cleavage line', window: 'side openings from the underarm, the side curve of her bust showing, no cleavage line' }
  };

  /* CONCEPT — {name_en}·{name_ko}·{role_en}·{faction_en}·{title} 은 설계표에서 채운다. title 은 「 — 설계표 title.en」, 없으면(자동 설계) 빈칸 */
  var CONCEPT = 'CONCEPT: a female personification of {name_en} ({name_ko}), a {role_en} of {faction_en} in the Romance of the Three Kingdoms{title}. Reimagined as a woman; her costume, ornaments, colours and bearing carry her famous deeds and temperament. This is a character design, not a historical portrait.';
  var TRAITS_HEAD = 'TRAITS of {name_en} to carry in her design and the scene: ';
  /* 손 설계가 없는 장수 — 능력치에서 한 줄(게임 표의 통솔·무력·지력·정치, 90 이상이 먼저). {lore} 는 쓰지 않는다(한글 일화는 기록에만) */
  var STAT_TRAITS = {
    lead: { top: 'a born commander who moves an army like one body', mid: 'a steady field commander' },
    war: { top: 'a peerless warrior whose strength turns battles', mid: 'a hardened fighter' },
    int: { top: 'a brilliant strategist who reads the battlefield like a board', mid: 'a sharp, scheming mind' },
    pol: { top: 'a gifted statesman who holds the realm together', mid: 'a capable administrator' }
  };
  /* 세력 한자는 삼국시대에서만 — 판타지 · 메카에 蜀 깃발이 걸렸다(2026-11-02 관우 시험) */
  var FACTION_HEAD = 'FACTION — {faction_en}{hanja_paren}. Palette: ';
  /* 장수마다 갑옷색 변주(2026-11-30 사용자 「삼국지 쪽은 갑옷색 팔레트가 그 장수가 거쳐온 이력에 따라 되어 있는데, 이걸 조금 더 다양화 할 수 있을려나? 다 같은 색 장수들이 많아지면 클론 느낌이 나서 …」
     → 「1안에도 적용해줘」). 세력(군웅은 무리 · 새 세력) 색은 그대로 읽히게 두고, 장수마다 설계표 look.palette_personal(2안은 look.alt.palette_personal) = {family, shade, metal, accent, why}:
     주색 자리(main 번째 낱말)를 그 세력 계열의 shade 로, 금속 자리(metal 번째 — 없으면 -1)를 metal 로 바꾸고 personal accent 하나를 더한다(tpl). 군웅록 덧색(palette_accent)은 그 뒤 그대로.
     hue — 그 세력 색에 이미 있는 색 갈래(덧색은 이 갈래를 피한다). metals — 그 세력에 어울리는 금속만(없으면 METALS 모두). 고르는 것은 tools/sam-design.py palette(세력 안 세 칸 짝 겹침 없음 · shade 고르게 · 덧색 ≠ 머리색) */
  var PALETTE = {
    tpl: '{shade}, {rest}, {metal} trim and a touch of {accent}',
    metals: [
      { key: 'polished_gold', ko: '윤낸 금', en: 'polished gold' }, { key: 'antique_gold', ko: '옛 금', en: 'antique gold' }, { key: 'pale_gold', ko: '옅은 금', en: 'pale gold' },
      { key: 'rose_gold', ko: '로즈골드', en: 'rose gold' }, { key: 'silver', ko: '은', en: 'silver' }, { key: 'bronze', ko: '청동', en: 'bronze' },
      { key: 'copper', ko: '구리', en: 'copper' }, { key: 'brass', ko: '놋쇠', en: 'brass' }, { key: 'dark_iron', ko: '검은 쇠', en: 'dark iron' },
      { key: 'blackened_steel', ko: '흑강', en: 'blackened steel' }
    ],
    accents: [
      { key: 'ember_orange', ko: '불씨 주황', en: 'ember orange', hue: 'orange' }, { key: 'amber', ko: '호박색', en: 'amber', hue: 'orange' },
      { key: 'vermilion', ko: '주홍', en: 'vermilion', hue: 'red' }, { key: 'deep_crimson', ko: '짙은 진홍', en: 'deep crimson', hue: 'red' },
      { key: 'peach_pink', ko: '복사꽃 분홍', en: 'peach-blossom pink', hue: 'pink' }, { key: 'rose_pink', ko: '장미 분홍', en: 'rose pink', hue: 'pink' },
      { key: 'plum_wine', ko: '자두주 빛', en: 'plum wine', hue: 'purple' }, { key: 'amethyst', ko: '자수정', en: 'amethyst', hue: 'purple' }, { key: 'wisteria', ko: '등꽃 연보라', en: 'wisteria lilac', hue: 'purple' },
      { key: 'lapis', ko: '청금석 파랑', en: 'lapis blue', hue: 'blue' }, { key: 'sky_blue', ko: '하늘색', en: 'sky blue', hue: 'blue' }, { key: 'ice_blue', ko: '얼음 파랑', en: 'ice blue', hue: 'blue' },
      { key: 'peacock_teal', ko: '공작 청록', en: 'peacock teal', hue: 'teal' }, { key: 'turquoise', ko: '터키석', en: 'turquoise', hue: 'teal' },
      { key: 'jade_green', ko: '비취', en: 'jade green', hue: 'green' }, { key: 'bamboo_green', ko: '대나무 녹색', en: 'bamboo green', hue: 'green' }, { key: 'serpent_green', ko: '뱀비늘 녹색', en: 'serpent green', hue: 'green' },
      { key: 'saffron', ko: '사프란 노랑', en: 'saffron yellow', hue: 'yellow' }, { key: 'pearl_white', ko: '진주 흰색', en: 'pearl white', hue: 'white' }, { key: 'snow_white', ko: '눈빛 흰색', en: 'snow white', hue: 'white' },
      { key: 'ink_black', ko: '먹 검정', en: 'ink black', hue: 'black' }, { key: 'ash_grey', ko: '잿빛', en: 'ash grey', hue: 'grey' }, { key: 'rust_brown', ko: '녹슨 갈색', en: 'rust brown', hue: 'brown' }
    ],
    /* 세력 · 무리 · 새 세력 — base 는 설계표의 그 색 글(대조용), 낱말은 쉼표 · and 로 나눈다 */
    families: {
      wei: { ko: '조위', base: 'deep navy blue, black lacquer, cold steel silver, ivory white', main: 0, metal: 2, hue: ['blue', 'black', 'white'], shades: [
        { key: 'deep_navy', ko: '짙은 남색', en: 'deep navy blue' }, { key: 'midnight_indigo', ko: '한밤 쪽빛', en: 'midnight indigo' }, { key: 'steel_blue', ko: '강철 파랑', en: 'steel blue' },
        { key: 'slate_blue', ko: '청회색', en: 'slate blue-grey' }, { key: 'prussian_blue', ko: '감청', en: 'Prussian blue' }, { key: 'dusk_cobalt', ko: '저녁 코발트', en: 'dusk cobalt' }] },
      shu: { ko: '촉한', base: 'jade green, imperial gold, earthen brown, white jade', main: 0, metal: 1, hue: ['green', 'brown', 'white'], shades: [
        { key: 'jade', ko: '비취', en: 'jade green' }, { key: 'pine', ko: '짙은 솔빛', en: 'deep pine green' }, { key: 'celadon', ko: '청자 녹색', en: 'celadon green' },
        { key: 'moss', ko: '이끼 녹색', en: 'moss green' }, { key: 'forest_emerald', ko: '숲 에메랄드', en: 'forest emerald' }, { key: 'sage', ko: '세이지 녹색', en: 'sage green' }] },
      wu: { ko: '동오', base: 'crimson red, gold, river teal, black lacquer', main: 0, metal: 1, hue: ['red', 'teal', 'black'], shades: [
        { key: 'crimson', ko: '진홍', en: 'crimson red' }, { key: 'vermilion', ko: '주홍', en: 'vermilion' }, { key: 'cinnabar', ko: '주사 붉은색', en: 'cinnabar red' },
        { key: 'scarlet', ko: '다홍', en: 'scarlet' }, { key: 'madder', ko: '꼭두서니 빨강', en: 'deep madder red' }, { key: 'garnet', ko: '석류석 빨강', en: 'garnet red' }] },
      qun: { ko: '군웅', base: 'royal violet, tarnished gold, bronze, dark crimson', main: 0, metal: 1, hue: ['purple', 'brown', 'red'], shades: [
        { key: 'royal_violet', ko: '제왕 보라', en: 'royal violet' }, { key: 'deep_amethyst', ko: '짙은 자수정', en: 'deep amethyst' }, { key: 'plum_violet', ko: '자두 보라', en: 'plum violet' },
        { key: 'mulberry', ko: '오디빛', en: 'mulberry purple' }, { key: 'dusky_orchid', ko: '어스름 난초', en: 'dusky orchid' }] },
      dong: { ko: '동탁', base: 'blood crimson, black iron, tarnished gold and smoky grey', main: 0, metal: 2, hue: ['red', 'black', 'grey'], metals: ['antique_gold', 'bronze', 'copper', 'brass', 'blackened_steel', 'polished_gold'], shades: [
        { key: 'blood_crimson', ko: '핏빛 진홍', en: 'blood crimson' }, { key: 'oxblood', ko: '소피 빛', en: 'oxblood red' }, { key: 'dark_garnet', ko: '짙은 석류석', en: 'dark garnet' },
        { key: 'rust_crimson', ko: '녹빛 진홍', en: 'rust crimson' }, { key: 'burnt_maroon', ko: '탄 적갈', en: 'burnt maroon' }] },
      lubu: { ko: '여포', base: 'scarlet red, black lacquer, burnished gold and white plume accents', main: 0, metal: 2, hue: ['red', 'black', 'white'], shades: [
        { key: 'scarlet', ko: '다홍', en: 'scarlet red' }, { key: 'imperial_crimson', ko: '제왕 진홍', en: 'imperial crimson' }, { key: 'cardinal', ko: '추기경 빨강', en: 'cardinal red' },
        { key: 'carmine', ko: '양홍', en: 'carmine' }, { key: 'ruby', ko: '루비', en: 'ruby red' }] },
      yuanshao: { ko: '원소', base: 'imperial gold, deep navy, ivory white and bronze', main: 0, metal: 3, hue: ['yellow', 'blue', 'white'], shades: [
        { key: 'imperial_gold', ko: '황금', en: 'imperial gold' }, { key: 'saffron_gold', ko: '사프란 금빛', en: 'saffron gold' }, { key: 'honey_amber', ko: '꿀빛 호박', en: 'honey amber' },
        { key: 'mustard_ochre', ko: '겨자 황토', en: 'mustard ochre' }, { key: 'marigold', ko: '금잔화 노랑', en: 'marigold' }, { key: 'old_gilt', ko: '바랜 금박', en: 'old gilt yellow' }] },
      yuanshu: { ko: '원술', base: 'imperial yellow, royal purple, jade green and gold', main: 0, metal: 3, hue: ['yellow', 'purple', 'green'], shades: [
        { key: 'imperial_yellow', ko: '황제의 노랑', en: 'imperial yellow' }, { key: 'canary', ko: '카나리아 노랑', en: 'canary yellow' }, { key: 'saffron', ko: '사프란', en: 'saffron' },
        { key: 'golden_ochre', ko: '금빛 황토', en: 'golden ochre' }, { key: 'citrine', ko: '황수정', en: 'citrine' }] },
      gongsun: { ko: '공손찬', base: 'pure white, silver, pale sky blue and steel', main: 0, metal: 1, hue: ['white', 'blue', 'grey'], shades: [
        { key: 'pure_white', ko: '흰색', en: 'pure white' }, { key: 'pearl', ko: '진주 흰색', en: 'pearl white' }, { key: 'frost', ko: '서리 흰색', en: 'frost white' },
        { key: 'ivory', ko: '상아', en: 'ivory' }, { key: 'moonstone', ko: '월장석 흰색', en: 'moonstone white' }] },
      jing: { ko: '유표', base: 'teal green, river blue, silver and ivory', main: 0, metal: 2, hue: ['teal', 'blue', 'white'], shades: [
        { key: 'teal', ko: '청록', en: 'teal green' }, { key: 'jade_teal', ko: '비취 청록', en: 'jade teal' }, { key: 'lagoon', ko: '짙은 석호 청록', en: 'deep lagoon teal' },
        { key: 'sea_green', ko: '바다 녹색', en: 'sea green' }, { key: 'verdigris', ko: '녹청', en: 'verdigris' }] },
      yi: { ko: '유장', base: 'deep forest green, bronze, ochre and cream', main: 0, metal: 1, hue: ['green', 'yellow', 'white'], shades: [
        { key: 'forest', ko: '짙은 숲빛 녹색', en: 'deep forest green' }, { key: 'cypress', ko: '측백 녹색', en: 'cypress green' }, { key: 'olive', ko: '올리브 녹색', en: 'olive green' },
        { key: 'bottle', ko: '병 녹색', en: 'bottle green' }, { key: 'juniper', ko: '노간주 녹색', en: 'juniper green' }] },
      hanzhong: { ko: '장로', base: 'Taoist indigo, white, black and cinnabar red', main: 0, metal: -1, hue: ['blue', 'white', 'black', 'red'], shades: [
        { key: 'taoist_indigo', ko: '도교의 쪽빛', en: 'Taoist indigo' }, { key: 'ink_indigo', ko: '먹 쪽빛', en: 'ink indigo' }, { key: 'dusk_blue', ko: '저녁 파랑', en: 'dusk blue' },
        { key: 'slate_indigo', ko: '청회 쪽빛', en: 'slate indigo' }, { key: 'woad', ko: '대청 파랑', en: 'deep woad blue' }] },
      xiliang: { ko: '서량', base: 'desert sand, rust orange, dark leather brown and steel', main: 0, metal: 3, hue: ['brown', 'orange', 'yellow'], metals: ['bronze', 'copper', 'brass', 'dark_iron', 'blackened_steel', 'silver', 'antique_gold'], shades: [
        { key: 'desert_sand', ko: '사막 모래색', en: 'desert sand' }, { key: 'dune', ko: '모래언덕 베이지', en: 'dune beige' }, { key: 'khaki', ko: '바랜 카키', en: 'sun-bleached khaki' },
        { key: 'camel', ko: '낙타 황갈', en: 'camel tan' }, { key: 'sandstone', ko: '옅은 사암', en: 'pale sandstone' }] },
      nanman: { ko: '남만', base: 'bronze-gold, deep crimson, jade green and dark wood brown', main: 1, metal: 0, hue: ['red', 'green', 'brown'], metals: ['bronze', 'copper', 'brass', 'antique_gold', 'polished_gold'], shades: [
        { key: 'deep_crimson', ko: '짙은 진홍', en: 'deep crimson' }, { key: 'betel', ko: '빈랑 빨강', en: 'betel red' }, { key: 'clay', ko: '붉은 흙빛', en: 'red clay' },
        { key: 'sunset_rust', ko: '노을 녹빛', en: 'sunset rust' }, { key: 'madder', ko: '꼭두서니 빨강', en: 'madder red' }] },
      yellow: { ko: '황건', base: 'turban yellow, earth brown, faded ochre and charcoal', main: 0, metal: -1, hue: ['yellow', 'brown', 'black'], shades: [
        { key: 'turban_yellow', ko: '황건 노랑', en: 'turban yellow' }, { key: 'mustard', ko: '겨자 노랑', en: 'mustard yellow' }, { key: 'straw', ko: '짚 노랑', en: 'straw yellow' },
        { key: 'dusty_saffron', ko: '바랜 사프란', en: 'dusty saffron' }, { key: 'millet_gold', ko: '기장 금빛', en: 'millet gold' }] },
      court: { ko: '한조정', base: 'Han black and vermilion, gold and jade', main: 0, metal: 2, hue: ['black', 'red', 'green'], shades: [
        { key: 'han_black', ko: '한나라 검정', en: 'Han black' }, { key: 'ink_black', ko: '먹 검정', en: 'ink black' }, { key: 'raven', ko: '까마귀 검정', en: 'raven black' },
        { key: 'charcoal', ko: '짙은 숯빛', en: 'deep charcoal' }, { key: 'obsidian', ko: '흑요석', en: 'obsidian black' }] },
      recluse: { ko: '재야', base: 'undyed linen white, bamboo green, ink grey and pale celadon', main: 0, metal: -1, hue: ['white', 'green', 'grey'], metals: ['silver', 'bronze', 'pale_gold', 'copper', 'brass', 'dark_iron'], shades: [
        { key: 'linen', ko: '생베 흰색', en: 'undyed linen white' }, { key: 'raw_silk', ko: '생명주 상아', en: 'raw-silk ivory' }, { key: 'oatmeal', ko: '귀리빛 흰색', en: 'oatmeal white' },
        { key: 'rice_paper', ko: '한지 흰색', en: 'rice-paper white' }, { key: 'hemp', ko: '옅은 삼베', en: 'pale hemp' }] },
      xuzhou: { ko: '도겸', base: 'sea-salt blue, pearl white, pale jade and silver', main: 0, metal: 3, hue: ['blue', 'white', 'green'], shades: [
        { key: 'sea_salt', ko: '바다 소금빛 파랑', en: 'sea-salt blue' }, { key: 'harbour', ko: '항구 파랑', en: 'harbour blue' }, { key: 'cerulean', ko: '옅은 세룰리안', en: 'pale cerulean' },
        { key: 'mist_blue', ko: '안개 파랑', en: 'mist blue' }, { key: 'seafoam', ko: '물거품 파랑', en: 'seafoam blue' }] },
      jizhou: { ko: '한복', base: 'millet yellow, pale celadon, slate blue and undyed silk', main: 0, metal: -1, hue: ['yellow', 'green', 'blue', 'white'], shades: [
        { key: 'millet', ko: '조 이삭 노랑', en: 'millet yellow' }, { key: 'wheat', ko: '밀 금빛', en: 'wheat gold' }, { key: 'pale_straw', ko: '옅은 짚빛', en: 'pale straw' },
        { key: 'chamomile', ko: '캐모마일 노랑', en: 'chamomile yellow' }, { key: 'harvest', ko: '추수 황토', en: 'harvest ochre' }] },
      henei: { ko: '장양', base: 'olive green, dusty tan, slate grey and brass', main: 0, metal: 3, hue: ['green', 'brown', 'grey'], shades: [
        { key: 'olive', ko: '올리브', en: 'olive green' }, { key: 'khaki_olive', ko: '카키 올리브', en: 'khaki olive' }, { key: 'moss_olive', ko: '이끼 올리브', en: 'moss olive' },
        { key: 'dark_sage', ko: '짙은 세이지', en: 'dark sage' }, { key: 'army_olive', ko: '군복 올리브', en: 'drab olive' }] },
      chenliu: { ko: '장막', base: 'persimmon coral, warm sand, ink black and old gold', main: 0, metal: 3, hue: ['orange', 'brown', 'black'], shades: [
        { key: 'persimmon', ko: '감빛 산호', en: 'persimmon coral' }, { key: 'apricot', ko: '살구빛', en: 'apricot' }, { key: 'terracotta', ko: '테라코타 산호', en: 'terracotta coral' },
        { key: 'tangerine', ko: '귤빛', en: 'tangerine' }, { key: 'burnt_peach', ko: '탄 복숭아빛', en: 'burnt peach' }] },
      liuyao: { ko: '유요', base: 'peony pink, river silver-blue, ivory and black lacquer', main: 0, metal: -1, hue: ['pink', 'blue', 'white', 'black'], shades: [
        { key: 'peony', ko: '모란 분홍', en: 'peony pink' }, { key: 'rose', ko: '장미 분홍', en: 'rose pink' }, { key: 'camellia', ko: '동백 분홍', en: 'camellia pink' },
        { key: 'blush_coral', ko: '볼빛 산호', en: 'blush coral pink' }, { key: 'orchid', ko: '난초 분홍', en: 'orchid pink' }] },
      yanbaihu: { ko: '엄백호', base: 'lake jade-teal, reed green, river-stone grey and bronze', main: 0, metal: 3, hue: ['teal', 'green', 'grey'], shades: [
        { key: 'lake', ko: '호수 비취 청록', en: 'lake jade-teal' }, { key: 'marsh', ko: '늪 청록', en: 'marsh teal' }, { key: 'duckweed', ko: '개구리밥 녹색', en: 'duckweed green' },
        { key: 'pond_jade', ko: '연못 비취', en: 'pond jade' }, { key: 'deep_aqua', ko: '짙은 물빛', en: 'deep aqua' }] },
      jiaozhou: { ko: '교주', base: 'tropical emerald, lotus pink, lacquer red and gold', main: 0, metal: 3, hue: ['green', 'pink', 'red'], shades: [
        { key: 'emerald', ko: '남국 에메랄드', en: 'tropical emerald' }, { key: 'palm', ko: '야자 녹색', en: 'palm green' }, { key: 'malachite', ko: '공작석', en: 'malachite green' },
        { key: 'parrot', ko: '앵무 녹색', en: 'parrot green' }, { key: 'banana_leaf', ko: '파초 녹색', en: 'banana-leaf green' }] },
      liaodong: { ko: '공손도', base: 'northern grass green, frost white, iron grey and sable brown', main: 0, metal: -1, hue: ['green', 'white', 'grey', 'brown'], shades: [
        { key: 'grass', ko: '북방 풀빛 녹색', en: 'northern grass green' }, { key: 'steppe_sage', ko: '초원 세이지', en: 'steppe sage' }, { key: 'larch', ko: '낙엽송 녹색', en: 'larch green' },
        { key: 'pine_needle', ko: '솔잎 녹색', en: 'pine-needle green' }, { key: 'lichen', ko: '이끼꽃 녹색', en: 'lichen green' }] },
      youzhou: { ko: '유우', base: 'wisteria lavender, frost white, pale pine green and silver', main: 0, metal: 3, hue: ['purple', 'white', 'green'], shades: [
        { key: 'wisteria', ko: '등꽃 연보라', en: 'wisteria lavender' }, { key: 'lilac', ko: '라일락', en: 'lilac' }, { key: 'heather', ko: '옅은 히스', en: 'pale heather' },
        { key: 'iris', ko: '붓꽃 연자주', en: 'iris mauve' }, { key: 'amethyst_mist', ko: '자수정 안개', en: 'amethyst mist' }] },
      xianbei: { ko: '선비', base: 'steppe sky blue, felt white, saddle brown and turquoise', main: 0, metal: -1, hue: ['blue', 'white', 'brown', 'teal'], shades: [
        { key: 'steppe_sky', ko: '초원 하늘 파랑', en: 'steppe sky blue' }, { key: 'azure', ko: '높은 하늘 쪽빛', en: 'high-sky azure' }, { key: 'cornflower', ko: '수레국화 파랑', en: 'cornflower blue' },
        { key: 'glacier', ko: '빙하 파랑', en: 'glacier blue' }, { key: 'horizon', ko: '지평선 파랑', en: 'horizon blue' }] },
      jin: { ko: '진', base: 'deep plum purple, black lacquer, silver and pale gold', main: 0, metal: 2, hue: ['purple', 'black', 'yellow'], shades: [
        { key: 'plum', ko: '짙은 자두빛 보라', en: 'deep plum purple' }, { key: 'aubergine', ko: '가지 보라', en: 'aubergine' }, { key: 'mulberry', ko: '오디빛', en: 'mulberry' },
        { key: 'imperial_plum', ko: '제왕 자두빛', en: 'imperial plum' }, { key: 'dark_orchid', ko: '짙은 난초', en: 'dark orchid' }] },
      zhangxiu: { ko: '장수', base: 'rust red, iron grey, dark olive and bronze', main: 0, metal: 3, hue: ['red', 'grey', 'green'], shades: [
        { key: 'rust_red', ko: '녹슨 빨강', en: 'rust red' }, { key: 'brick', ko: '벽돌 빨강', en: 'brick red' }, { key: 'oxide', ko: '산화철 빨강', en: 'oxide red' },
        { key: 'terracotta', ko: '테라코타', en: 'terracotta' }, { key: 'sienna', ko: '탄 시에나', en: 'burnt sienna' }] }
    }
  };
  /* 읽혀도 되는 글자 — 성씨 낙관이 없거나 세력 글자와 같으면 하나만 */
  var CHARS = { two: 'the single character {hanja} or {seal}', one: 'the single character {hanja}', none: 'abstract heraldic or insignia shapes — never letters or Chinese characters' };
  /* 글자 규칙 — 세계마다. 한 글자는 삼국시대만, 판타지는 문장(紋章) 그림, 메카는 휘장 모양.
     2026-11-30 사용자 「룬망토는 삼국지 세계컷에 깃발 등에는 글자 들어갈 수 있듯이 넣어도 될 거 같은데. 무기나 이제 장비 등에 글자 일부정도는」 — 무기 · 갑옷 · 장비의 새김 몇 자는 된다:
     삼국시대는 한자 새김(검에 새긴 이름 · 명문), 판타지는 장식 룬 · 문양(읽히는 낱말 · 한자는 아니게), 메카는 장갑판의 작은 부대 표식 · 문양 데칼.
     어느 세계든 캡션 · 떠 있는 글 · 테두리 글(과 아래 end 줄의 로고 · 워터마크 · 말풍선 · 테두리)은 그대로 없다 */
  var TEXT_RULE = {
    samguk: 'No captions, floating or frame text — a banner, seal or emblem may carry {chars}, and her weapon or armour a short engraved inscription of a few Chinese characters.',
    fantasy: 'No captions, floating or frame text — banners and shields carry heraldic devices (a beast or a crest); her weapon, armour or gear may bear a few decorative engraved runes, never readable words or Chinese characters.',
    mecha: 'No captions, floating or frame text — emblems are abstract insignia shapes; her armour plates may carry small unit markings or glyph decals, never readable words or Chinese characters.'
  };
  var MECHA_FACTION = 'FACTION FRAME: {design}.';
  /* 무기는 한 자루로(2026-11-02 사용자 「창이나 무기가 잘리지 않도록 지시문 수정」 — 조운 메카의 창이 머리 뒤로 지나가며 끊기고, 일상컷 창대가 손 아래에서 꺾였다) */
  var SIGNATURE = 'SIGNATURE ITEM: {hold} — {sigForm}. She holds or carries it, drawn at full scale. It is one whole object drawn once: a long weapon (spear, glaive, halberd, staff, bow) keeps a single straight, unbroken shaft from butt to head with exactly one head or blade, held in front of or beside her body — never passing behind her head or shoulders, never broken, bent, split in two by her body or arm, or duplicated; if the frame cuts it, it leaves the frame as one straight line.';

  /* 출력 — 세로 2:3 카드 한 장 */
  var OUTPUT = 'OUTPUT: one character image that works as card art. Vertical 2:3 frame, full body with head and feet inside the frame with clear margins, face turned toward the camera (front or three-quarter). {pose} the environment may be rich while her design stays fully readable.';
  /* 세계 그림의 자세 — 비우면 카드 자세. 셋을 나란히 견주는 자리라 프레이밍·카메라는 그대로(전신·정면 또는 3/4) */
  /* 메카 실루엣 — 세계 그림 메카의 선택 칸(사용자 2026-11-05 「실루엣 종류를 많이 넣어서 랜덤이든 선택이든」 「장갑 분리형, 전신장갑형 등등」 「옵션으로」).
     비우면 줄이 없다(지금 그대로). 큰 덩어리 모양만 정하고 세부는 그림이 정한다. 모두 메카 규칙(목부터 발끝까지 장갑 · 천 없음 · 어깨 대칭 · 노출 범위)과 같이 산다 */
  /* 세계마다 실루엣(2026-11-05 「무협, 판타지 실루엣 갈래도 만들어줘」) — 메카와 같이 고른 때만. 세계 규칙(삼국시대 차림 · 서양 하이판타지)과 노출 범위 안에서 큰 덩어리만 */
  var SILHOUETTE_HEAD = { samguk: 'OUTFIT SILHOUETTE: ', fantasy: 'OUTFIT SILHOUETTE: ', mecha: 'MECHA SILHOUETTE: ' };
  var SAMGUK_SILHOUETTES = [
    { key: 'light_dancer', ko: '경갑 무희형', kot: '가벼운 갑편 몇 장만 걸친 몸에 맞는 비단 무복, 허리와 어깨에서 흐르는 긴 비단 띠와 가벼운 치마 — 춤추듯 가볍고 날렵한 실루엣', en: 'light armor pieces over a fitted silk martial dress, long silk sashes and a light skirt flowing from the waist and shoulders — a light, dancing silhouette' },
    { key: 'heavy_general', ko: '중갑 장군형', kot: '겹겹이 엮은 미늘 갑옷, 크고 묵직한 짐승 머리 어깨갑, 무릎까지 내려오는 갑옷 자락 — 넓고 묵직한 장군의 실루엣', en: 'layered laced lamellar armor, big heavy beast-head pauldrons and armored skirts to the knees — a broad, weighty general\'s silhouette' },
    { key: 'scholar_robe', ko: '장포 책사형', kot: '갑옷 없이 바닥까지 끌리는 넓은 소매의 긴 장포와 넓은 허리띠 — 길고 우아하게 떨어지는 실루엣', en: 'no armor — a long floor-length robe with wide sleeves and a broad sash, a long elegant falling silhouette' },
    { key: 'court_regalia', ko: '궁중 예복형', kot: '여러 겹으로 끌리는 긴 예복, 높은 관, 길게 늘어뜨린 띠와 패옥 — 의식적이고 위엄 있는 실루엣', en: 'layered trailing court regalia with a tall crown, long hanging sashes and jade pendants — a ceremonial, stately silhouette' },
    { key: 'cavalry', ko: '기마 무장형', kot: '몸에 붙는 가벼운 미늘 갑옷, 짧은 갑옷 자락과 말을 타기 좋은 트임, 팔과 정강이 보호대 — 날렵하고 실전적인 실루엣', en: 'fitted light lamellar armor with short armored skirts slit for riding, bracers and greaves — a lean, practical cavalry silhouette' },
    { key: 'wanderer', ko: '협객형', kot: '몸에 맞는 무복과 넓은 허리띠, 팔 보호대, 등 뒤로 흐르는 긴 비단 띠 — 강호를 떠도는 협객의 실루엣', en: 'a fitted martial-arts outfit with a wide belt and arm guards, a long silk sash streaming behind — a wandering swordswoman\'s silhouette' },
    { key: 'cape_general', ko: '망토 장수형', kot: '어깨에서 발목까지 크게 펼쳐진 전투 망토가 실루엣의 중심, 그 아래 미늘 갑옷', en: 'a great war cape spreading from the shoulders to the ankles as the main shape, lamellar armor beneath' },
    { key: 'fur_mantle', ko: '털 망토 변방형', kot: '어깨를 덮는 풍성한 털 망토와 가죽 띠, 짐승 장식 — 북방·남방 변방 장수의 거친 실루엣', en: 'a heavy fur mantle over the shoulders with leather straps and beast ornaments — a rugged frontier silhouette' },
    { key: 'celestial_shawl', ko: '비단 피백형', kot: '어깨와 팔을 감아 공중에 흐르는 긴 비단 피백, 가벼운 겹옷 — 선녀처럼 떠오르는 실루엣', en: 'a long silk shawl wrapping the shoulders and arms and floating in the air, light layered robes — an airy, celestial silhouette' },
    { key: 'layered_skirt', ko: '겹치마 갑주형', kot: '상체는 미늘 흉갑, 허리 아래는 여러 겹의 비단 치마가 넓게 퍼짐 — 위는 단단하고 아래는 흐르는 실루엣', en: 'a lamellar breastplate above, many layers of silk skirt flaring wide below the waist — firm above, flowing below' },
    { key: 'water_sleeves', ko: '물소매 무희형', kot: '손끝 너머까지 길게 흐르는 물소매가 공중에 휘날림, 몸에 맞는 무희 옷 — 소매가 실루엣을 만듦', en: 'very long flowing water sleeves trailing past the hands through the air over a fitted dancer\'s dress — the sleeves make the shape' },
    { key: 'shadow_garb', ko: '경장 자객형', kot: '몸에 붙는 어두운 경장, 최소한의 장식과 팔·다리 감는 띠 — 얼굴은 가리지 않는 날렵한 실루엣', en: 'a dark close-fitting light outfit with minimal ornament and wrapped arms and legs — a sleek silhouette, face uncovered' },
    { key: 'phoenix_crown', ko: '봉관형', kot: '머리의 큰 봉황 관과 늘어진 구슬 장식, 무게감 있는 예복 — 머리 장식이 실루엣의 중심', en: 'a large phoenix crown with hanging bead strands and a weighty ceremonial robe — the headdress is the main shape' },
    { key: 'archer', ko: '궁수 경장형', kot: '가슴 보호대와 한쪽 어깨 화살통, 몸에 맞는 짧은 장포와 각반 — 가볍고 곧은 실루엣', en: 'a chest guard, a quiver, a fitted short robe and leg wraps — a light, upright archer\'s silhouette' },
    /* 2026-11-29 세계컷 확장(사용자 「실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고」) — 여덟 더함, 멀리서 외곽이 다르게 */
    { key: 'ruqun_ribbon', ko: '높은 허리 유군형', kot: '가슴 아래 높이 묶은 짧은 저고리와 발목까지 넓게 퍼지는 긴 치마, 허리에서 바닥까지 늘어진 긴 리본 띠 — 높은 허리선과 넓은 치마의 실루엣', en: 'a short fitted jacket over a long skirt tied high under the bust and flaring wide to the ankles, with a long ribbon belt trailing from the high waist to the floor — a high-waisted, wide-skirted silhouette' },
    { key: 'quju_spiral', ko: '곡거 휘감김형', kot: '몸에 여러 번 비스듬히 휘감겨 아래로 나선을 그리는 곡거포, 깊게 굽은 옷섶과 좁은 끝단 — 몸을 감아 도는 나선 실루엣', en: 'a quju wrapped robe whose deeply curving front panel spirals around her body several times down to a narrow hem — a slim, spiralling wrapped silhouette' },
    { key: 'half_armor', ko: '반갑 반포형', kot: '한쪽 어깨와 팔은 미늘 갑옷과 큰 어깨갑, 다른 쪽은 넓게 흐르는 장포 소매 — 좌우가 갈린 비대칭 실루엣', en: 'half armor — one shoulder and arm in lamellar with a large pauldron, the other in a wide flowing robe sleeve — a split, asymmetric silhouette' },
    { key: 'crane_mantle', ko: '학창의형', kot: '흰 학 깃털로 지은 넓은 학창의를 장포 위에 걸쳐 어깨에서 발목까지 퍼짐, 깃털 끝이 날개처럼 펼쳐짐 — 넓고 고고한 실루엣', en: 'a wide crane-feather mantle worn over a long robe, spreading from the shoulders to the ankles with feather tips fanning like folded wings — a broad, lofty silhouette' },
    { key: 'back_banners', ko: '등 깃발 무장형', kot: '가벼운 미늘 갑옷 위 등에 꽂은 작은 삼각 군기 넷이 어깨 위로 부채처럼 솟음 — 깃발이 실루엣의 중심', en: 'light lamellar armor with four small triangular war pennants on short poles mounted at her back, fanning up above her shoulders — the pennants make the shape' },
    { key: 'veil_dancer', ko: '사라 무희형', kot: '어깨와 팔, 허리에 여러 겹 겹친 얇은 비단 사라가 흩날리고, 손목·발목·허리에 작은 방울 장식 — 하늘하늘 겹겹이 흐르는 실루엣', en: 'many layers of sheer silk veils drifting from her shoulders, arms and waist over a fitted dancer\'s dress, with small bell ornaments at the wrists, ankles and waist — a floating, many-layered silhouette' },
    { key: 'naval_commander', ko: '수군 도독형', kot: '옻칠한 민소매 조끼 갑옷과 물결무늬 넓은 허리띠, 발목에서 묶은 넓은 바지 — 어깨는 가볍고 아래가 넓은 수군 지휘관의 실루엣', en: 'a lacquered sleeveless vest of armor, a broad wave-patterned sash and wide trousers gathered at the ankles — a naval commander\'s silhouette, light at the shoulders and wide below' },
    { key: 'iron_scale_coat', ko: '철린 장의형', kot: '작은 철 비늘을 깃부터 무릎까지 촘촘히 이은 긴 비늘 갑의 한 벌, 큰 어깨갑 없이 허리띠 하나로 졸라맴 — 길고 곧은 기둥 같은 실루엣', en: 'a single knee-length coat of small iron scales from collar to knees, cinched by one belt and without big pauldrons — a long, straight, columnar silhouette' },
    /* 2026-12-07 실루엣 열둘 더(사용자 「실루엣을 많이 늘려줘. 세계컷 실루엣이 부족해서 추가해보려고 한 패치인데 실패했으니」 — 마감 · 솔기 문장 패치는 그림에 안 보여 되돌렸다) — 전신 그림에서 큰 외곽(길이 · 부피 · 겹침 · 여밈 · 갑옷 덮는 자리)이 다르게, 글은 이웃 줄만큼 짧게 */
    { key: 'swallowtail_hem', ko: '잡거수소형', kot: '몸에 감긴 곡거 장포의 아랫단이 뾰족한 삼각 자락 여러 장으로 둘러 끝나고, 그 사이로 긴 비단 띠가 늘어짐 — 끝이 뾰족뾰족 갈라진 아랫단의 실루엣', en: 'a fitted wrapped robe ending in a ring of pointed swallowtail hem panels, long ribbons hanging between them — a spiky-hemmed silhouette' },
    { key: 'liangdang_plates', ko: '양당갑형', kot: '어깨끈으로 앞뒤에 건 네모난 갑판 두 장(옆구리는 트임) 아래로 넓은 소매의 긴 장포 — 네모난 판 사이로 옷이 흐르는 실루엣', en: 'liangdang armor — squared front and back plates hung from shoulder straps, open at the sides, over a wide-sleeved long robe — a boxy, plated silhouette' },
    { key: 'douli_traveler', ko: '죽립 나그네형', kot: '앞챙을 올려 얼굴이 보이는 아주 넓은 원뿔 대삿갓, 띠를 맨 무릎 길이 여행 장포와 바지, 장화 — 넓은 삿갓이 위를 덮는 실루엣', en: 'a very wide conical bamboo hat tipped up off her face, a belted knee-length travelling robe over trousers and boots — a broad hat-topped silhouette' },
    { key: 'straw_cape', ko: '도롱이 은자형', kot: '어깨에서 무릎까지 층층이 겹친 짚 도롱이를 소박한 장포 위에 걸침 — 결이 거칠게 퍼지는 삼각형 실루엣', en: 'a layered straw rain cape spreading from her shoulders to her knees over a plain robe — a bristling, triangular hermit\'s silhouette' },
    { key: 'tiger_pelt', ko: '호피 망토형', kot: '범 머리를 한쪽 어깨와 등 위로 늘어뜨려 머리카락이 드러난 호피 망토, 앞다리를 가슴 앞에 묶고 그 아래 짧은 미늘 치마 — 짐승 가죽을 두른 사나운 실루엣', en: 'a tiger-pelt cape, its head draped over one shoulder so her hair stays uncovered, forelegs knotted at her chest, over a short lamellar skirt — a fierce, beast-pelted silhouette' },
    { key: 'nanman_feather', ko: '남만 깃관형', kot: '머리 위로 부채처럼 높이 솟은 긴 깃털 관, 가슴에 여러 겹 건 구슬 목걸이, 술 달린 짧은 두름 치마와 팔찌 — 위로 솟고 가볍게 트인 남방의 실루엣', en: 'a tall fan crown of long feathers, layered bead collars over the chest, a short fringed wrap skirt and arm cuffs — a tall-crowned southern-tribal silhouette' },
    { key: 'rattan_armour', ko: '등갑형', kot: '기름 먹인 등나무를 엮은 둥근 흉갑과 둥근 어깨, 종 모양으로 퍼지는 엮은 치마 — 둥글게 부푼 엮음 갑옷의 실루엣', en: 'rattan armor — an oiled woven-rattan cuirass with rounded shoulder caps and a bell-shaped woven skirt — a rounded, basket-woven silhouette' },
    { key: 'padded_winter', ko: '누빈 솜옷형', kot: '정강이까지 오는 두툼한 누빈 솜 장포와 높게 선 누빈 깃, 넓게 부푼 소매, 넓은 허리띠 — 둥글고 포근한 겨울 실루엣', en: 'a thick quilted padded coat to the shins with a high padded collar, puffed wide sleeves and a broad sash — a round, plump winter silhouette' },
    { key: 'loose_open_robe', ko: '위진 풍류형', kot: '띠 없이 앞을 열어 늘어뜨린 아주 헐렁한 겉장포를 몸에 맞는 속옷 위에 걸치고, 아주 넓은 소매와 바닥에 고이는 아랫단 — 헐겁게 흘러내리는 풍류객의 실루엣', en: 'a very loose open outer robe hanging unbelted over a fitted inner dress, with huge sleeves and a hem pooling on the ground — a careless, drifting silhouette' },
    { key: 'plumed_helm', ko: '볏 투구 장수형', kot: '얼굴을 드러낸 높은 볏 투구에서 긴 붉은 깃이 등 뒤로 흘러내림, 가벼운 미늘 갑옷 — 머리 위로 솟은 볏의 실루엣', en: 'a tall crested helmet that leaves her face open, a long red plume falling down her back, light lamellar armor — a high-crested silhouette' },
    { key: 'steppe_hood', ko: '초원 풍모형', kot: '머리 뒤로 젖힌 뾰족한 펠트 두건(귀덮개는 어깨에 걸치고 머리카락은 앞으로 흘러내림), 왼쪽으로 여민 무릎 길이 펠트 장포와 허리띠, 승마 장화 — 두건이 뒤로 선 초원의 실루엣', en: 'a pointed felt hood pushed back off her head, flaps on her shoulders, her hair spilling forward, a belted knee-length felt coat wrapped left and riding boots — a steppe silhouette' },
    { key: 'tube_sleeve_armour', ko: '통수갑형', kot: '손목까지 통 모양 미늘로 감싼 갑옷 소매, 엉덩이까지 오는 미늘 갑의와 턱까지 선 단단한 갑옷 깃, 큰 어깨갑 없이 — 팔까지 빈틈없이 감싼 단단한 실루엣', en: 'tube-sleeve armor — lamellar sleeves closed to the wrists, a hip-length lamellar coat and a stiff armored collar up to the chin, no big pauldrons — a compact, fully-sleeved silhouette' }
  ];
  var FANTASY_SILHOUETTES = [
    { key: 'full_plate', ko: '판금 기사형', kot: '목부터 발끝까지 이어진 판금 갑옷과 둥근 큰 어깨판, 짧은 문장 겉옷 — 단단한 기사의 실루엣', en: 'full plate armor from neck to feet with big rounded pauldrons and a short heraldic tabard — a solid knight\'s silhouette' },
    { key: 'ranger', ko: '가벼운 정찰형', kot: '가죽 갑옷과 짧은 망토, 등에 내린 후드, 팔 보호대와 장화 — 가볍고 날렵한 실루엣', en: 'leather armor with a short cloak, a lowered hood, bracers and boots — a light, agile ranger\'s silhouette' },
    { key: 'mage_robe', ko: '망토 마법사형', kot: '바닥까지 끌리는 긴 로브와 높은 칼라, 넓은 소매, 어깨 망토 — 길고 신비로운 실루엣', en: 'a long floor-length robe with a high collar, wide sleeves and a shoulder mantle — a tall, mysterious mage\'s silhouette' },
    { key: 'gown_armor', ko: '드레스 갑주형', kot: '몸에 맞는 흉갑과 어깨갑 아래로 바닥까지 넓게 퍼지는 드레스 자락 — 우아한 여기사의 실루엣', en: 'a fitted breastplate and pauldrons above a gown skirt flaring to the floor — an elegant lady-knight silhouette' },
    { key: 'battle_mage', ko: '전투 마법사형', kot: '가벼운 흉갑과 팔 보호대 위로 허리에서 갈라져 흐르는 로브 자락 — 갑옷과 로브가 반씩', en: 'a light breastplate and bracers with robe panels split from the waist — half armor, half robe' },
    { key: 'paladin_cape', ko: '성기사 망토형', kot: '판금 갑옷 위 긴 문장 겉옷과 발목까지 내려오는 흰 망토 — 곧고 성스러운 실루엣', en: 'plate armor under a long heraldic tabard with a white cape to the ankles — a straight, holy silhouette' },
    { key: 'winged', ko: '날개 장식형', kot: '어깨나 등 뒤에서 크게 펼쳐진 금속 깃털 날개 장식, 날개 모양 머리 장식 — 날개가 실루엣의 중심', en: 'large metal feathered wing ornaments spreading from the shoulders or back and a wing-shaped head ornament — the wings make the shape' },
    { key: 'dark_spiked', ko: '흑기사 가시형', kot: '각지고 가시 돋친 어두운 판금, 끝이 찢긴 긴 망토 — 날카롭고 위협적인 실루엣', en: 'angular, spiked dark plate armor and a long cape with torn edges — a sharp, menacing silhouette' },
    { key: 'elven_leaf', ko: '엘프풍 우아형', kot: '잎사귀 문양의 얇은 갑편과 흐르는 얇은 천 자락, 가는 서클릿 — 가늘고 우아한 실루엣', en: 'thin leaf-patterned armor plates and flowing light fabric panels with a slender circlet — a slender, graceful silhouette' },
    { key: 'wild_warrior', ko: '야성 전사형', kot: '털 망토와 가죽 띠, 최소한의 금속 갑편, 뼈와 이빨 장식 — 거칠고 강인한 실루엣', en: 'a fur cloak, leather straps, minimal metal plates and bone and tooth ornaments — a rugged, wild warrior silhouette' },
    { key: 'noble_coat', ko: '귀족 장교 코트형', kot: '무릎 아래까지 내려오는 긴 코트와 견장, 허리띠와 장갑, 높은 장화 — 단정하고 권위 있는 실루엣', en: 'a long coat below the knees with epaulettes, a belt, gloves and tall boots — a crisp, commanding officer\'s silhouette' },
    { key: 'priestess', ko: '사제 예복형', kot: '바닥까지 늘어진 성직 예복과 금 장식 띠, 높은 머리 장식 — 길고 경건한 실루엣', en: 'a floor-length priestly vestment with gold-trimmed stoles and a tall head ornament — a long, devout silhouette' },
    { key: 'dragon_scale', ko: '용비늘 갑주형', kot: '온몸을 덮는 용비늘 갑옷과 뿔 모양 어깨·머리 장식 — 짐승 같은 위용의 실루엣', en: 'dragon-scale armor covering the body with horn-shaped shoulder and head ornaments — a beastly, imposing silhouette' },
    { key: 'crown_regalia', ko: '왕관 예장형', kot: '큰 왕관과 털 장식 왕실 망토, 그 아래 장식 흉갑 — 의식적이고 위엄 있는 실루엣', en: 'a great crown and a fur-trimmed royal mantle over an ornate breastplate — a ceremonial, regal silhouette' },
    /* 2026-11-29 세계컷 확장(사용자 「실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고」) — 여덟 더함, 멀리서 외곽이 다르게 */
    { key: 'valkyrie', ko: '발키리형', kot: '얼굴을 드러낸 날개 달린 투구, 판금 흉갑과 짧은 판금 치마, 무릎 위 정강이갑 — 머리의 날개와 짧은 치마가 만드는 실루엣', en: 'a winged helm that leaves her face open, a plate breastplate, a short plated skirt and greaves — the helm\'s wings and the short skirt make the shape' },
    { key: 'desert_nomad', ko: '사막 유랑형', kot: '머리와 어깨, 허리를 여러 겹 감은 긴 스카프와 천 두름, 넓게 부푼 바지와 가죽 띠 — 바람에 날리는 겹겹의 실루엣', en: 'long scarves and cloth wraps layered over her head, shoulders and waist, billowing wide trousers and leather belts — a layered, windblown silhouette' },
    { key: 'split_tabard', ko: '갈래 문장의 기사형', kot: '판금 흉갑 위로 엉덩이에서 앞뒤 두 자락으로 갈라져 정강이까지 늘어진 긴 문장 겉옷, 망토 없이 — 길게 갈라진 자락의 실루엣', en: 'a long heraldic tabard over a breastplate, split at the hips into front and back panels hanging to the shins over plated legs, no cape — a long, split-panel silhouette' },
    { key: 'witch_hat', ko: '챙 넓은 마녀형', kot: '머리 위 크고 챙 넓은 뾰족 모자, 짧은 망토와 몸에 맞는 드레스 — 모자가 실루엣의 중심', en: 'a tall, wide-brimmed pointed hat, a short cloak and a fitted dress — the hat is the main shape' },
    { key: 'bard', ko: '음유시인형', kot: '몸에 맞는 짧은 더블릿과 부푼 소매, 양어깨를 덮는 짧은 반망토, 짧은 치마와 긴 장화 — 가볍고 경쾌한 실루엣', en: 'a fitted short doublet with puffed sleeves, a short half-cape over both shoulders, a short skirt and tall boots — a light, jaunty silhouette' },
    { key: 'alchemist', ko: '연금술사형', kot: '드레스 위 긴 가죽 앞치마와 허리·가슴을 두른 여러 줄의 도구 띠, 걷어 올린 소매와 긴 장갑 — 띠가 겹겹인 실루엣', en: 'a long leather apron over a dress, several tool belts crossing her waist and chest, rolled-up sleeves and long gloves — a strapped, workmanlike silhouette' },
    { key: 'veiled_oracle', ko: '베일 신탁형', kot: '머리 장식에서 바닥까지 여러 겹 늘어진 얇은 베일과 겹겹의 얇은 드레스, 얼굴은 드러냄 — 길게 드리운 베일의 실루엣', en: 'long sheer veils falling in many layers from a head ornament to the floor over a layered sheer gown, her face left uncovered — a long, veiled silhouette' },
    { key: 'riding_habit', ko: '귀족 승마복형', kot: '깃털 달린 승마 모자, 몸에 맞는 짧은 승마 재킷, 걸음을 위해 갈라진 긴 승마 치마와 높은 장화 — 위는 단정하고 아래는 길게 갈라진 실루엣', en: 'a plumed riding hat, a fitted short riding jacket and a long split riding skirt over tall boots — crisp above, long and split below' },
    /* 2026-11-30 룬 망토(사용자 「룬망토는 삼국지 세계컷에 깃발 등에는 글자 들어갈 수 있듯이 넣어도 될 거 같은데」) — 11-29 엔 글자 규칙 때문에 승마복으로 바꿨던 것. 글자 규칙이 장비의 룬을 받게 되어 더한다(승마복 · 연금술사는 그대로).
       mage_robe(로브 · 넓은 소매 · 어깨 망토)와 달리 앞이 트인 망토 한 벌 + 몸에 맞는 드레스 + 머리 뒤로 선 깃 — 룬은 망토 단에 새긴 무늬(읽히는 낱말 아님) */
    { key: 'rune_cloak', ko: '룬 망토 술사형', kot: '머리 뒤로 높이 선 깃의 바닥까지 끌리는 망토를 몸에 맞는 드레스 위로 앞을 터서 두르고, 망토 단을 따라 빛나는 룬을 새김 — 길게 감싸는 술사의 실루엣', en: 'a floor-length cloak with a tall standing collar, open over a fitted gown, glowing runes worked along its hems — a tall, enveloping sorceress\'s silhouette' },
    /* 2026-12-07 실루엣 열둘 더(사용자 「실루엣을 많이 늘려줘. 세계컷 실루엣이 부족해서 추가해보려고 한 패치인데 실패했으니」 — 마감 · 솔기 문장 패치는 그림에 안 보여 되돌렸다) — 전신 그림에서 큰 외곽(길이 · 부피 · 겹침 · 여밈 · 갑옷 덮는 자리)이 다르게, 글은 이웃 줄만큼 짧게 */
    { key: 'hennin_lady', ko: '에냉 귀부인형', kot: '머리 뒤쪽에 얹어 앞머리와 옆머리가 보이는 높은 원뿔 에냉 모자와 흘러내리는 베일, 높은 허리 드레스와 끌리는 자락 — 머리 뒤로 높이 솟은 원뿔의 실루엣', en: 'a tall cone hennin worn far back, hair showing in front, a trailing veil, a high-waisted gown with a train — a cone-topped silhouette' },
    { key: 'landsknecht', ko: '란츠크네히트형', kot: '크게 부풀고 길게 트인 소매와 바지, 커다란 깃털을 꽂은 납작한 넓은 베레, 짧은 브리건딘 조끼 — 부풀어 뻗친 용병의 실루엣', en: 'huge puffed and slashed sleeves and breeches, a broad flat plumed beret and a short brigandine vest — a swaggering, puffed mercenary silhouette' },
    { key: 'mail_hauberk', ko: '사슬 갑의형', kot: '사슬 두건을 뒤로 젖혀 어깨에 걸친 무릎 길이 사슬 갑의 한 벌과 칼 띠 하나, 판금 없이 — 길게 늘어진 사슬의 실루엣', en: 'a knee-length chainmail hauberk with its mail coif pushed back onto her shoulders, one sword belt, no plate — a long, hanging mail silhouette' },
    { key: 'harlequin', ko: '광대 곡예사형', kot: '끝에 방울이 달린 뾰족한 갈래가 넓게 펼쳐진 광대 깃, 두 갈래 광대 모자, 몸에 맞는 곡예복 — 뾰족뾰족한 광대의 실루엣', en: 'a wide jester collar of bell-tipped points, a two-horned jester cap and a fitted tumbler\'s suit — a spiky, playful jester silhouette' },
    { key: 'corsair', ko: '해적 선장형', kot: '깃털 꽂은 삼각 모자, 펄럭이는 셔츠 위 짧게 열린 선장 재킷, 넓은 허리 천, 접어 내린 장화에 넣은 넓은 바지 — 바다 사나이의 실루엣', en: 'a plumed tricorn, a cropped open captain\'s jacket over a billowing shirt, a broad sash and wide breeches in folded boots — a swashbuckling silhouette' },
    { key: 'medici_collar', ko: '부채 깃 여제형', kot: '머리 뒤로 높이 펼쳐진 레이스 부채 깃, 위팔이 부푼 소매와 빳빳하게 종 모양으로 퍼지는 드레스 — 부채 깃과 종 치마의 실루엣', en: 'a tall lace fan collar rising behind her head, puffed upper sleeves and a stiff bell-shaped gown — a fan-collared regal silhouette' },
    { key: 'druid_antler', ko: '사슴뿔 드루이드형', kot: '머리 위로 갈래진 사슴뿔 관, 땅까지 끌리는 이끼와 잎 덩굴의 너덜한 망토, 소박한 속드레스 — 뿔이 가지처럼 뻗은 실루엣', en: 'a branching antler crown, a ragged ground-length mantle of moss and leaves over a simple shift — a tall, antlered druid silhouette' },
    { key: 'legionary', ko: '백인대장형', kot: '조각한 청동 흉갑, 가죽 띠를 늘어뜨린 짧은 치마, 짧은 망토, 얼굴을 드러낸 가로 볏 투구 — 볏과 띠 치마의 실루엣', en: 'a sculpted bronze cuirass, a short skirt of hanging leather strips, a short cape and an open-faced transverse-crested helm — a crested legionary silhouette' },
    { key: 'orbiting_shards', ko: '떠도는 수정 술사형', kot: '몸에 맞는 긴 드레스 둘레를 고리처럼 떠도는 빛나는 수정 조각 여러 개 — 떠 있는 조각이 실루엣을 만듦', en: 'a fitted long gown with a ring of glowing crystal shards floating around her — the orbiting shards make the shape' },
    { key: 'chaperon_liripipe', ko: '샤프롱 두건형', kot: '두건을 내린 짧은 케이프에서 무릎까지 늘어진 긴 두건 꼬리, 앞섶을 단추로 여민 몸에 맞는 코트하디 — 긴 두건 꼬리의 실루엣', en: 'a short capelet with its hood down and a long liripipe tail hanging to her knees, over a fitted front-buttoned cotehardie — a long-tailed hood silhouette' },
    { key: 'sunburst_halo', ko: '햇살 후광형', kot: '머리 뒤로 높이 펼쳐진 금빛 햇살 후광과 금 깃을 단 곧고 긴 드레스 — 둥근 햇살이 머리 뒤에 선 실루엣', en: 'a tall golden sunburst halo rising behind her head and a long straight gown with a gold collar — a radiant, halo-backed silhouette' },
    { key: 'highland_plaid', ko: '하이랜드 격자형', kot: '한쪽 어깨에 걸쳐 브로치로 고정한 큰 격자 천, 허리에서 주름진 킬트, 넓은 가죽 띠와 긴 양말 — 어깨에서 비스듬히 흐르는 천의 실루엣', en: 'a great belted plaid pinned over one shoulder, a pleated kilt at the waist, a broad leather belt and tall hose — a draped highland silhouette' }
  ];
  var MECHA_SILHOUETTE_HEAD = 'MECHA SILHOUETTE: ';
  var MECHA_SILHOUETTES = [
    { key: 'slim_suit', ko: '슬림 보디슈트형', kot: '몸에 밀착한 날렵한 장갑, 어깨·팔·다리 장갑이 얇고 길어 몸의 곡선이 그대로 드러나는 형태', en: 'a sleek armored bodysuit — thin, long plates on the shoulders, arms and legs that follow her curves closely' },
    { key: 'heavy_assault', ko: '중장갑 강습형', kot: '두껍고 큼직한 어깨 장갑과 다리 장갑, 넓게 벌어진 상체 실루엣, 등과 다리의 큰 추진기 — 몸통은 몸에 맞게 잘록함', en: 'heavy assault bulk — big, thick shoulder and leg armor, a broad upper silhouette and large thrusters on the back and legs, while the torso stays fitted and the waist narrow' },
    { key: 'wing_binder', ko: '날개 바인더형', kot: '등 뒤에서 좌우 대칭으로 크게 펼쳐진 날개 모양 장갑판, 몸 장갑은 가볍게 — 날개가 실루엣의 중심', en: 'large wing-shaped binder plates spread symmetrically behind her back as the main shape, with light body armor' },
    { key: 'skirt_plate', ko: '장갑 치마형', kot: '허리에서 아래로 여러 장의 단단한 장갑판이 치마처럼 퍼지는 형태(천이 아니라 관절로 이어진 판), 다리는 판 사이로 드러남', en: 'several rigid jointed armor plates flaring from the waist like a skirt — plates, not cloth — with the legs showing between them' },
    { key: 'long_coat_plate', ko: '장갑 롱코트형', kot: '어깨에서 무릎 아래까지 내려오는 단단한 판으로 된 코트형 장갑(앞이 열려 안쪽 몸 장갑이 보임), 각진 칼라', en: 'a long coat made of rigid plates from the shoulders to below the knees, open at the front to show the body armor, with an angular collar' },
    { key: 'float_units', ko: '떠 있는 유닛형', kot: '몸 장갑은 가볍고, 몸 주위에 작은 방패·드론 유닛 여러 개가 대칭으로 떠 있음', en: 'light body armor with several small shield and drone units floating symmetrically around her' },
    { key: 'sub_arms', ko: '보조 팔형', kot: '등에서 뻗어 나온 한 쌍의 기계 보조 팔이 대칭으로 펼쳐짐, 그 끝에 방패나 도구 — 사람 팔은 두 개 그대로', en: 'a symmetrical pair of mechanical sub-arms reaching out from her back, ending in shields or tools — her own two human arms stay as they are' },
    { key: 'big_backpack', ko: '대형 등짐형', kot: '등에 메고 있는 큰 장비 유닛(탱크·포신·안테나)이 머리 위로 솟아 실루엣을 만듦, 몸 장갑은 중간 두께', en: 'a large equipment unit worn on the back (tanks, a cannon barrel or antennae) rising above her head as the main shape, with medium body armor' },
    { key: 'light_agile', ko: '경량 고기동형', kot: '최소한의 얇은 장갑, 종아리와 발목의 큰 추진기, 앞으로 기운 날렵한 실루엣', en: 'minimal thin armor with large thrusters at the calves and ankles — a light, fast, forward-leaning silhouette' },
    { key: 'halo_crown', ko: '후광·관형', kot: '머리 뒤의 큰 원형 후광 링과 높은 관 모양 머리 장갑, 길게 떨어지는 어깨 장식판 — 의식적이고 우아한 형태', en: 'a large ring halo behind her head and a tall crown-like head unit, with long hanging shoulder plates — a ceremonial, elegant shape' },
    { key: 'segmented_parts', ko: '장갑 분리형', kot: '장갑이 하나로 이어지지 않고 어깨·팔뚝·가슴·허리·허벅지·정강이에 따로 떨어진 조각으로 붙어 있음, 조각 사이로 몸에 붙는 어두운 이너 슈트가 보임', en: 'separate armor pieces rather than one shell — plates on the shoulders, forearms, chest, waist, thighs and shins, with a dark fitted inner suit showing between them' },
    { key: 'full_armor', ko: '전신 장갑형', kot: '목부터 발끝까지 장갑판이 빈틈 없이 이어진 완전 무장, 맨살은 얼굴과 노출 범위가 허락한 곳뿐, 판의 이음매와 관절이 촘촘히 보임', en: 'complete full-body armor with plates joined seamlessly from neck to feet — bare skin only on the face and where EXPOSURE allows, dense visible seams and joints' },
    { key: 'frame_exposed', ko: '골격 노출형', kot: '겉 장갑은 듬성듬성하고 그 아래 금속 골격·피스톤·케이블 같은 기계 뼈대가 드러남, 가볍고 정밀한 인상', en: 'sparse outer plates over an exposed mechanical skeleton of metal struts, pistons and cables — light and precise' },
    { key: 'power_limbs', ko: '대형 팔다리형', kot: '몸통은 날씬한데 팔뚝과 종아리 장갑만 크게 부푼 기계 팔다리(거대한 건틀릿과 부츠) — 대비가 실루엣의 중심', en: 'a slender torso with oversized mechanical forearms and lower legs — huge gauntlets and boots — the contrast is the main shape' },
    { key: 'knight_plate', ko: '기사 갑주형', kot: '중세 기사 판금을 닮은 메카 장갑 — 둥근 큰 어깨판, 가슴판, 허리 아래 겹친 판, 투구 대신 얼굴을 드러낸 머리 장식', en: 'mecha armor shaped like a medieval knight\'s plate — big rounded pauldrons, a breastplate, layered plates below the waist, a head ornament instead of a helmet so her face shows' },
    { key: 'cape_plates', ko: '망토판형', kot: '어깨 뒤에서 발목까지 길게 늘어진 여러 장의 단단한 장갑판이 망토처럼 펼쳐짐(천 아님, 관절로 이어진 판)', en: 'several long rigid jointed plates hanging from behind the shoulders to the ankles like a cape — plates, not cloth' },
    { key: 'tail_unit', ko: '꼬리 유닛형', kot: '허리 뒤에서 길게 뻗은 마디진 기계 꼬리 하나, 그 끝에 무장이나 장식 — 동물·전설 모티프와 잘 맞음', en: 'one long segmented mechanical tail reaching from the back of her waist, tipped with a weapon or ornament' },
    { key: 'hover_rings', ko: '부유 링형', kot: '허리와 발목 둘레에 몸에서 떨어져 떠 있는 고리 모양 장갑 링, 몸 장갑은 가볍게 — 떠 있는 링이 실루엣을 만듦', en: 'ring-shaped armor bands floating free around her waist and ankles, with light body armor — the floating rings make the shape' },
    /* 2026-11-29 세계컷 확장(사용자 「실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고」) — 여덟 더함, 멀리서 외곽이 다르게 */
    { key: 'idol_frills', ko: '아이돌 무대 장갑형', kot: '몸에 맞는 장갑 위로 어깨와 허리, 치마에 겹겹이 물결치는 단단한 장갑판 프릴(천 아님), 리본 모양 판 — 무대 의상 같은 실루엣', en: 'stage-idol armor — rigid layered plate frills (not cloth) rippling at the shoulders, waist and a short plated skirt, with bow-shaped plates — a performer\'s silhouette' },
    { key: 'sode_plates', ko: '큰 어깨 방패판형', kot: '양어깨에서 팔 위로 넓게 늘어진 큰 직사각 어깨판 여러 겹(층층이 겹친 방패 같은 판), 몸 장갑은 가늘게 — 어깨판이 실루엣의 중심', en: 'large rectangular shoulder plates stacked in layers and hanging wide over both upper arms like tiered shields, with slim body armor — the shoulder plates make the shape' },
    { key: 'pressure_suit', ko: '심해 내압복형', kot: '둥글고 두툼한 판으로 부푼 몸통과 팔다리, 큰 둥근 관절과 목둘레의 고리(투구는 없음) — 둥글고 무거운 실루엣', en: 'rounded, swollen pressure-suit plates on the torso and limbs, big round joints and a ring collar around the neck with no helmet — a round, heavy silhouette' },
    { key: 'aero_racer', ko: '레이싱 핀형', kot: '몸에 밀착한 매끈한 레이싱 슈트 장갑, 어깨·종아리·등에서 뒤로 뻗은 얇은 공기역학 핀 — 앞으로 빠르게 기운 실루엣', en: 'a sleek, close-fitting racing-suit armor with thin aerodynamic fins sweeping back from the shoulders, calves and back — a fast, swept-back silhouette' },
    { key: 'shield_arms', ko: '거대 방패 팔형', kot: '양 팔뚝에 붙은 몸통만 한 큰 방패판 두 장, 몸 장갑은 중간 두께 — 양쪽 방패가 실루엣을 만듦', en: 'two huge shield plates, each as tall as her torso, mounted on both forearms over medium body armor — the paired shields make the shape' },
    { key: 'glass_canopy', ko: '투명 캐노피형', kot: '얼굴 앞으로 올려 단 둥근 투명 캐노피 바이저(얼굴이 또렷이 보임), 어깨와 가슴판에 안쪽 빛나는 기계가 비치는 유리 판 — 매끈하고 투명한 실루엣', en: 'a rounded clear canopy visor raised in front of her face so it reads clearly, and glass panels in the shoulder and chest plates showing glowing machinery inside — a sleek, transparent silhouette' },
    { key: 'ribbon_thrusters', ko: '리본 추진기형', kot: '등과 허리에서 뻗어 나온 긴 리본 모양 에너지 추진 날개 여러 가닥이 공중에 휘날림, 몸 장갑은 가볍게 — 빛 리본이 실루엣을 만듦', en: 'several long ribbon-shaped energy thruster streamers flowing out from her back and waist through the air, with light body armor — the glowing ribbons make the shape' },
    { key: 'petal_bloom', ko: '꽃잎 개화형', kot: '어깨와 허리에서 꽃잎 모양 장갑판이 여러 겹 바깥으로 피어나듯 벌어짐(판 사이로 다리가 보임) — 꽃이 피는 실루엣', en: 'petal-shaped armor plates opening outward in several layers from her shoulders and hips like a blooming flower, legs showing between the hip petals — a blossoming silhouette' },
    /* 2026-12-07 실루엣 열둘 더(사용자 「실루엣을 많이 늘려줘. 세계컷 실루엣이 부족해서 추가해보려고 한 패치인데 실패했으니」 — 마감 · 솔기 문장 패치는 그림에 안 보여 되돌렸다) — 전신 그림에서 큰 외곽(길이 · 부피 · 겹침 · 여밈 · 갑옷 덮는 자리)이 다르게, 글은 이웃 줄만큼 짧게 */
    { key: 'radiator_crest', ko: '방열 볏형', kot: '등뼈를 따라 머리 위로 높이 솟은 세로 방열판 한 줄, 몸 장갑은 중간 두께 — 등 볏이 실루엣을 만듦', en: 'a row of tall vertical radiator fins rising along her spine above her head like a crest, with medium body armor — the dorsal fins make the shape' },
    { key: 'shoulder_cannons', ko: '어깨 포탑형', kot: '양어깨 위에 앞을 겨눈 작은 포탑 한 쌍, 단단한 몸 장갑 — 포탑이 어깨를 넓히는 실루엣', en: 'a pair of compact cannon turrets mounted on top of both shoulders, barrels pointing forward, over solid body armor — a turret-shouldered silhouette' },
    { key: 'beetle_carapace', ko: '갑충 껍질형', kot: '광택 나는 마디진 딱정벌레 껍질 같은 장갑판, 등에 접혀 붙은 한 쌍의 둥근 딱지날개 판 — 둥글게 등을 덮은 갑충의 실루엣', en: 'glossy segmented beetle-shell armor with a pair of rounded wing-case plates folded over her back — a domed, insect-shelled silhouette' },
    { key: 'crystal_facets', ko: '결정 장갑형', kot: '어깨와 팔, 엉덩이에서 여러 각도로 뾰족하게 솟은 반투명 결정 기둥의 장갑 — 각진 결정이 터져 나온 실루엣', en: 'armor of faceted translucent crystal prisms jutting at sharp angles from her shoulders, arms and hips — a jagged, crystalline silhouette' },
    { key: 'scale_train', ko: '비늘 끌림자락형', kot: '허리 뒤에서 바닥까지 길게 끌리는 작은 겹친 비늘판 자락, 앞은 짧게 — 뒤로 길게 끌리는 실루엣', en: 'a long train of small overlapping scale plates trailing on the ground from the back of her waist, short in front — a trailing silhouette' },
    { key: 'armored_cowl', ko: '장갑 두건형', kot: '얼굴 둘레만 테처럼 두른 단단한 장갑 두건(앞머리와 옆머리가 보임)과 발목까지 좁고 길게 떨어지는 판 — 수도자 같은 좁고 긴 실루엣', en: 'a rigid armored cowl that only rims her face, her bangs and side hair showing, and long narrow plates falling to her ankles — a slender, monk-like silhouette' },
    { key: 'high_collar_mantle', ko: '높은 깃 판망토형', kot: '머리 뒤로 부채처럼 높이 선 장갑 깃과 어깨를 덮는 짧은 판 망토, 몸 장갑은 가늘게 — 높은 깃이 머리를 감싼 실루엣', en: 'a tall flared armored collar standing behind her head and a short plated shoulder mantle over slim body armor — a high-collared silhouette' },
    { key: 'retro_blocky', ko: '레트로 각형', kot: '네모난 블록으로 된 팔다리 장갑과 상자 같은 가슴판, 납작한 머리 유닛 — 장난감 로봇 같은 각진 실루엣', en: 'chunky retro robot armor — square block limbs, a boxy chest plate and a flat-topped head unit — a blocky, toy-robot silhouette' },
    { key: 'rotor_pack', ko: '회전익 등짐형', kot: '등에서 어깨 위로 솟은 축에 달린 한 쌍의 접이식 회전 날개, 몸 장갑은 가볍게 — 머리 위 날개가 실루엣을 만듦', en: 'a back unit with twin folding rotor blades on masts rising above her shoulders, with light body armor — the rotors make the shape' },
    { key: 'gothic_plate_dress', ko: '고딕 판 드레스형', kot: '발목까지 닫힌 빳빳한 종 모양 판 치마와 위팔이 부푼 판 소매(천 아니라 관절로 이은 판) — 긴 드레스 같은 실루엣', en: 'a stiff ankle-length bell skirt of closed jointed plates and puffed plated upper sleeves — plates, not cloth — a long gown-like silhouette' },
    { key: 'tread_legs', ko: '궤도 다리형', kot: '무릎 아래가 무한궤도 장갑 유닛에 감싸인 두꺼운 다리, 상체는 날렵하게 — 아래가 묵직한 실루엣', en: 'her lower legs housed in heavy armored crawler-track units, with a slim upper body — a bottom-heavy, tracked silhouette' },
    { key: 'disc_skirt', ko: '원반 치마형', kot: '엉덩이에서 수평으로 넓게 뻗은 납작한 고리 판 하나(천 아님), 몸 장갑은 날렵하게 — 허리에 원반을 두른 실루엣', en: 'one wide, flat ring plate jutting out horizontally from her hips like a disc, with sleek body armor — a disc-skirted silhouette' }
  ];
  /* 역할 → 세계 → 어울리는 실루엣 묶음 — 장수마다 실루엣 나누기(tools/sil-spread.py 가 여기서 읽는다)와 GPT 임의 설계 주문의 의상 목록이 같은 묶음을 쓴다
     (사용자 2026-11-09 「묶음 안에서 고르게하자」). 모든 갈래가 적어도 한 역할에 들어 있어야 한다(sil-spread 검사). 한 줄 한 세계로 둔다 — 파이썬이 읽는다.
     2026-11-29 세계컷 확장 — 새 실루엣 여덟씩을 어울리는 역할에, 묶음마다 9~14 갈래(1안 · 2안 · GPT 두 장이 세계마다 다 다르게 고를 몫) */
  var SIL_POOLS = {
    general: {
      samguk: ['heavy_general', 'cavalry', 'cape_general', 'layered_skirt', 'fur_mantle', 'wanderer', 'archer', 'shadow_garb', 'light_dancer', 'half_armor', 'back_banners', 'naval_commander', 'iron_scale_coat', 'liangdang_plates', 'douli_traveler', 'tiger_pelt', 'nanman_feather', 'rattan_armour', 'plumed_helm', 'steppe_hood', 'tube_sleeve_armour', 'straw_cape'],
      fantasy: ['full_plate', 'ranger', 'gown_armor', 'paladin_cape', 'dark_spiked', 'wild_warrior', 'dragon_scale', 'winged', 'elven_leaf', 'valkyrie', 'desert_nomad', 'split_tabard', 'riding_habit', 'landsknecht', 'mail_hauberk', 'corsair', 'legionary', 'highland_plaid', 'druid_antler', 'sunburst_halo', 'harlequin'],
      mecha: ['heavy_assault', 'power_limbs', 'knight_plate', 'light_agile', 'full_armor', 'slim_suit', 'skirt_plate', 'tail_unit', 'segmented_parts', 'cape_plates', 'sode_plates', 'pressure_suit', 'aero_racer', 'shield_arms', 'radiator_crest', 'shoulder_cannons', 'beetle_carapace', 'retro_blocky', 'rotor_pack', 'tread_legs', 'crystal_facets', 'high_collar_mantle', 'armored_cowl']
    },
    strategist: {
      samguk: ['scholar_robe', 'celestial_shawl', 'water_sleeves', 'wanderer', 'light_dancer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'veil_dancer', 'half_armor', 'swallowtail_hem', 'douli_traveler', 'straw_cape', 'padded_winter', 'loose_open_robe'],
      fantasy: ['mage_robe', 'battle_mage', 'elven_leaf', 'priestess', 'noble_coat', 'desert_nomad', 'witch_hat', 'bard', 'alchemist', 'veiled_oracle', 'rune_cloak', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo'],
      mecha: ['float_units', 'wing_binder', 'halo_crown', 'hover_rings', 'frame_exposed', 'slim_suit', 'long_coat_plate', 'idol_frills', 'aero_racer', 'glass_canopy', 'ribbon_thrusters', 'petal_bloom', 'crystal_facets', 'armored_cowl', 'high_collar_mantle', 'gothic_plate_dress', 'disc_skirt']
    },
    official: {
      samguk: ['scholar_robe', 'court_regalia', 'celestial_shawl', 'water_sleeves', 'phoenix_crown', 'light_dancer', 'shadow_garb', 'archer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'veil_dancer', 'swallowtail_hem', 'straw_cape', 'padded_winter', 'loose_open_robe', 'steppe_hood'],
      fantasy: ['noble_coat', 'priestess', 'mage_robe', 'elven_leaf', 'gown_armor', 'ranger', 'battle_mage', 'desert_nomad', 'witch_hat', 'bard', 'alchemist', 'veiled_oracle', 'riding_habit', 'rune_cloak', 'hennin_lady', 'harlequin', 'corsair', 'medici_collar', 'druid_antler', 'chaperon_liripipe', 'sunburst_halo'],
      mecha: ['sub_arms', 'big_backpack', 'float_units', 'long_coat_plate', 'frame_exposed', 'segmented_parts', 'hover_rings', 'idol_frills', 'pressure_suit', 'shield_arms', 'glass_canopy', 'ribbon_thrusters', 'beetle_carapace', 'scale_train', 'armored_cowl', 'retro_blocky', 'rotor_pack', 'gothic_plate_dress', 'disc_skirt']
    },
    lord: {
      samguk: ['court_regalia', 'phoenix_crown', 'cape_general', 'heavy_general', 'layered_skirt', 'ruqun_ribbon', 'quju_spiral', 'half_armor', 'crane_mantle', 'back_banners', 'naval_commander', 'iron_scale_coat', 'swallowtail_hem', 'liangdang_plates', 'tiger_pelt', 'nanman_feather', 'padded_winter', 'plumed_helm'],
      fantasy: ['crown_regalia', 'paladin_cape', 'gown_armor', 'dragon_scale', 'winged', 'noble_coat', 'dark_spiked', 'valkyrie', 'split_tabard', 'veiled_oracle', 'riding_habit', 'rune_cloak', 'hennin_lady', 'medici_collar', 'legionary', 'orbiting_shards', 'sunburst_halo'],
      mecha: ['halo_crown', 'cape_plates', 'wing_binder', 'knight_plate', 'long_coat_plate', 'full_armor', 'skirt_plate', 'idol_frills', 'sode_plates', 'shield_arms', 'ribbon_thrusters', 'petal_bloom', 'radiator_crest', 'crystal_facets', 'scale_train', 'high_collar_mantle', 'gothic_plate_dress']
    }
  };
  /* 의상 디테일(2026-11-29 사용자 「가장 눈에 띄는 변화는 실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고, 실루엣은 아까 위에 추천한거처럼 의상디테일 칸도 넣자.」) —
     실루엣 하나가 옷 전체를 정하던 것에 몸 부위 디테일 둘을 더한다. 설계표 worlds.<세계>.outfit_detail(2안은 look.alt.worlds.<세계>.outfit_detail) = [열쇠, 열쇠] — 서로 다른 부위.
     not_with — 이 실루엣과는 같이 안 쓴다(맞부딪치거나 겹치는 것). bare — 살이 더 드러나는 디테일, 노출이 과감(bold)일 때만 싣는다(낮추면 빠진다).
     메카는 모두 단단한 장갑판 — 천 · 맨살 디테일이 없다(노출은 정해 둔 두 곳만). 판타지는 겉옷이 두 어깨에 그대로라 맨어깨가 없다. 지시문은 실루엣 줄 뒤 한 줄, 비면 없다 */
  var OUTFIT_PARTS = {
    samguk: [{ key: 'sleeves', ko: '소매', en: 'SLEEVES' }, { key: 'neckline', ko: '깃 · 목선', en: 'COLLAR AND NECKLINE' }, { key: 'waist', ko: '허리 · 띠', en: 'WAIST AND BELT' }, { key: 'hem', ko: '아랫단 · 하의', en: 'HEM AND LOWER BODY' }, { key: 'shoulders', ko: '어깨', en: 'SHOULDERS' }, { key: 'back', ko: '등', en: 'BACK' }, { key: 'headpiece', ko: '머리 장식', en: 'HEADPIECE' }, { key: 'legs', ko: '다리 · 신', en: 'LEGS AND FOOTWEAR' }],
    fantasy: [{ key: 'sleeves', ko: '소매', en: 'SLEEVES' }, { key: 'neckline', ko: '목선 · 깃', en: 'NECKLINE AND COLLAR' }, { key: 'waist', ko: '허리 · 벨트', en: 'WAIST AND BELT' }, { key: 'hem', ko: '아랫단 · 치마', en: 'HEM AND SKIRT' }, { key: 'shoulders', ko: '어깨', en: 'SHOULDERS' }, { key: 'back', ko: '등', en: 'BACK' }, { key: 'headpiece', ko: '머리 장식', en: 'HEADPIECE' }, { key: 'legs', ko: '다리 · 장화', en: 'LEGS AND BOOTS' }],
    mecha: [{ key: 'sleeves', ko: '팔 장갑', en: 'ARMS' }, { key: 'neckline', ko: '목 · 깃 장갑', en: 'COLLAR AND NECK' }, { key: 'waist', ko: '허리 장갑', en: 'WAIST' }, { key: 'hem', ko: '허리 아래 장갑', en: 'HIPS AND LOWER PLATES' }, { key: 'shoulders', ko: '어깨 장갑', en: 'SHOULDERS' }, { key: 'back', ko: '등 유닛', en: 'BACK UNIT' }, { key: 'headpiece', ko: '머리 유닛', en: 'HEAD UNIT' }, { key: 'legs', ko: '다리 장갑', en: 'LEGS' }]
  };
  var OUTFIT_DETAILS = {
    samguk: [
      { key: 'trailing_sleeves', part: 'sleeves', ko: '손끝 너머 끌리는 넓은 소매', en: "wide sleeves trailing past the hands", not_with: ['shadow_garb', 'archer', 'cavalry', 'naval_commander', 'half_armor', 'water_sleeves', 'tube_sleeve_armour', 'rattan_armour', 'nanman_feather', 'steppe_hood', 'plumed_helm', 'tiger_pelt', 'loose_open_robe', 'padded_winter', 'douli_traveler'] },
      { key: 'archer_cuffs', part: 'sleeves', ko: '가죽끈으로 묶은 좁은 활 소매', en: "cord-bound archer's cuffs", not_with: ['water_sleeves', 'scholar_robe', 'court_regalia', 'celestial_shawl', 'crane_mantle', 'veil_dancer', 'loose_open_robe', 'padded_winter', 'liangdang_plates', 'tube_sleeve_armour'] },
      { key: 'sheer_lower_sleeves', part: 'sleeves', ko: '팔꿈치부터 손목까지 얇은 비단 소매', en: "sheer silk forearm sleeves", not_with: ['water_sleeves', 'heavy_general', 'iron_scale_coat', 'half_armor', 'tube_sleeve_armour', 'rattan_armour', 'padded_winter'] },
      { key: 'slit_sleeves', part: 'sleeves', ko: '아래팔을 따라 트여 옥 단추로 여민 넓은 소매', en: "jade-buttoned slit sleeves", not_with: ['water_sleeves', 'heavy_general', 'iron_scale_coat', 'shadow_garb', 'half_armor', 'tube_sleeve_armour', 'rattan_armour', 'padded_winter', 'nanman_feather'], bare: 1 },
      { key: 'bracer_sleeves', part: 'sleeves', ko: '청동 팔뚝갑에 넣어 여민 좁은 소매', en: "sleeves tucked into bronze bracers", not_with: ['water_sleeves', 'scholar_robe', 'court_regalia', 'celestial_shawl', 'crane_mantle', 'veil_dancer', 'loose_open_robe', 'padded_winter', 'liangdang_plates', 'tube_sleeve_armour', 'nanman_feather'] },
      { key: 'layered_cuffs', part: 'sleeves', ko: '색이 다른 비단 세 겹 소맷부리', en: "triple-layered silk cuffs", not_with: ['water_sleeves', 'tube_sleeve_armour', 'rattan_armour', 'nanman_feather'] },
      { key: 'banded_collar', part: 'neckline', ko: '넓은 수 띠를 두른 교령 깃', en: "an embroidered-band cross collar", not_with: ['tube_sleeve_armour', 'nanman_feather', 'rattan_armour'] },
      { key: 'layered_collar', part: 'neckline', ko: '색이 다른 세 겹 깃선', en: "three layered collar edges", not_with: ['tube_sleeve_armour', 'nanman_feather'] },
      { key: 'jade_necklace', part: 'neckline', ko: '목에 건 옥패 목걸이', en: "a jade-plaque necklace", not_with: ['nanman_feather'] },
      { key: 'fur_collar', part: 'neckline', ko: '두툼한 털 깃', en: "a thick fur collar", not_with: ['fur_mantle', 'veil_dancer', 'celestial_shawl', 'light_dancer', 'water_sleeves', 'padded_winter', 'steppe_hood', 'tiger_pelt', 'tube_sleeve_armour', 'nanman_feather'] },
      { key: 'pearl_strands', part: 'neckline', ko: '쇄골에 걸친 진주 줄', en: "pearl strands across the collarbone", not_with: ['nanman_feather'] },
      { key: 'jade_belt', part: 'waist', ko: '옥판을 이은 넓은 허리띠', en: "a linked jade-plaque belt", not_with: ['loose_open_robe'] },
      { key: 'tassel_sash', part: 'waist', ko: '옆에서 묶어 무릎까지 늘어진 술 띠', en: "a side-knotted tasselled sash", not_with: ['ruqun_ribbon', 'loose_open_robe'] },
      { key: 'cord_cinch', part: 'waist', ko: '비단 끈을 엇갈려 조인 허리', en: "a cord-cinched waist", not_with: ['iron_scale_coat', 'heavy_general', 'loose_open_robe', 'tube_sleeve_armour', 'rattan_armour'] },
      { key: 'hook_belt', part: 'waist', ko: '청동 띠고리와 주머니를 단 가죽 띠', en: "a bronze-hooked belt with pouches", not_with: ['court_regalia', 'phoenix_crown', 'loose_open_robe'] },
      { key: 'pendant_ring', part: 'waist', ko: '허리에 늘어뜨린 패옥 줄', en: "jade pendants hanging at the waist" },
      { key: 'scalloped_hem', part: 'hem', ko: '꽃잎처럼 겹친 물결 아랫단', en: "a petal-scalloped hem", not_with: ['naval_commander', 'iron_scale_coat', 'swallowtail_hem', 'rattan_armour', 'nanman_feather'] },
      { key: 'pleated_apron', part: 'hem', ko: '앞에 늘어뜨린 주름 비단 앞자락', en: "a pleated silk front panel", not_with: ['naval_commander', 'nanman_feather', 'rattan_armour'] },
      { key: 'armored_tassets', part: 'hem', ko: '치마 위 엉덩이에 늘어진 미늘 자락', en: "lamellar hip tassets", not_with: ['scholar_robe', 'court_regalia', 'celestial_shawl', 'water_sleeves', 'veil_dancer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'phoenix_crown', 'light_dancer', 'swallowtail_hem', 'straw_cape', 'padded_winter', 'loose_open_robe', 'nanman_feather', 'rattan_armour', 'tiger_pelt'] },
      { key: 'ankle_trousers', part: 'hem', ko: '짧은 치마 아래 발목에서 모은 넓은 바지', en: "ankle-gathered trousers under a short skirt", not_with: ['scholar_robe', 'court_regalia', 'celestial_shawl', 'water_sleeves', 'veil_dancer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'phoenix_crown', 'layered_skirt', 'naval_commander', 'swallowtail_hem', 'straw_cape', 'padded_winter', 'loose_open_robe', 'nanman_feather', 'douli_traveler', 'liangdang_plates'] },
      { key: 'trailing_train', part: 'hem', ko: '뒤로 길게 끌리는 옷자락', en: "a long trailing train", not_with: ['cavalry', 'archer', 'shadow_garb', 'naval_commander', 'wanderer', 'light_dancer', 'iron_scale_coat', 'back_banners', 'half_armor', 'douli_traveler', 'steppe_hood', 'tube_sleeve_armour', 'rattan_armour', 'nanman_feather', 'tiger_pelt', 'plumed_helm', 'straw_cape'] },
      { key: 'beast_pauldrons', part: 'shoulders', ko: '청동 짐승 머리 어깨갑 한 쌍', en: "bronze beast-head shoulder guards", not_with: ['scholar_robe', 'court_regalia', 'celestial_shawl', 'water_sleeves', 'veil_dancer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'phoenix_crown', 'heavy_general', 'half_armor', 'iron_scale_coat', 'naval_commander', 'swallowtail_hem', 'straw_cape', 'padded_winter', 'loose_open_robe', 'tiger_pelt', 'rattan_armour', 'nanman_feather', 'tube_sleeve_armour', 'steppe_hood', 'douli_traveler'] },
      { key: 'cutaway_shoulders', part: 'shoulders', ko: '양어깨를 드러내게 도려낸 겉옷', en: "cut-outs baring both shoulders", not_with: ['heavy_general', 'iron_scale_coat', 'half_armor', 'cavalry', 'layered_skirt', 'back_banners', 'cape_general', 'fur_mantle', 'crane_mantle', 'tube_sleeve_armour', 'rattan_armour', 'tiger_pelt', 'padded_winter', 'straw_cape', 'steppe_hood', 'plumed_helm'], bare: 1 },
      { key: 'shoulder_streamers', part: 'shoulders', ko: '양어깨에 묶어 늘어뜨린 긴 비단 띠', en: "silk streamers tied at both shoulders", not_with: ['light_dancer', 'celestial_shawl', 'straw_cape', 'tiger_pelt'] },
      { key: 'scale_mantlet', part: 'shoulders', ko: '양어깨를 덮은 짧은 청동 비늘 어깨덮개', en: "a bronze-scale shoulder mantlet", not_with: ['scholar_robe', 'court_regalia', 'celestial_shawl', 'water_sleeves', 'veil_dancer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'phoenix_crown', 'half_armor', 'fur_mantle', 'heavy_general', 'swallowtail_hem', 'straw_cape', 'padded_winter', 'loose_open_robe', 'tiger_pelt', 'rattan_armour', 'nanman_feather', 'steppe_hood', 'tube_sleeve_armour', 'douli_traveler'] },
      { key: 'tassel_knots', part: 'shoulders', ko: '양어깨에 단 비단 매듭 술', en: "silk tassel knots at both shoulders", not_with: ['straw_cape', 'tiger_pelt'] },
      { key: 'back_ribbons', part: 'back', ko: '등에서 양옆으로 길게 흩날리는 비단 띠 두 줄', en: "two long ribbons streaming behind her", not_with: ['light_dancer', 'wanderer', 'straw_cape'] },
      { key: 'short_cape', part: 'back', ko: '허리까지 오는 짧은 등 망토', en: "a short waist-length back cape", not_with: ['cape_general', 'fur_mantle', 'crane_mantle', 'back_banners', 'celestial_shawl', 'straw_cape', 'tiger_pelt', 'plumed_helm'] },
      { key: 'back_bow', part: 'back', ko: '허리 뒤에 크게 묶은 비단 매듭', en: "a big silk back bow", not_with: ['ruqun_ribbon', 'straw_cape'] },
      { key: 'tassel_cords', part: 'back', ko: '깃에서 무릎까지 등 뒤로 늘어진 붉은 술끈', en: "red tassel cords down her back", not_with: ['plumed_helm', 'straw_cape', 'tiger_pelt'] },
      { key: 'shawl_loop', part: 'back', ko: '어깨 뒤로 둥글게 고리 진 얇은 비단 피백', en: "a sheer scarf looped behind her", not_with: ['celestial_shawl', 'cape_general', 'fur_mantle', 'crane_mantle', 'back_banners', 'straw_cape', 'tiger_pelt'] },
      { key: 'phoenix_hairpin', part: 'headpiece', ko: '구슬이 늘어진 금 봉황 비녀', en: "a beaded gold phoenix hairpin", not_with: ['phoenix_crown', 'douli_traveler', 'steppe_hood', 'tiger_pelt', 'plumed_helm', 'nanman_feather'] },
      { key: 'jade_comb', part: 'headpiece', ko: '정수리에 꽂은 옥 빗', en: "a carved jade crown comb", not_with: ['phoenix_crown', 'douli_traveler', 'steppe_hood', 'tiger_pelt', 'plumed_helm', 'nanman_feather'] },
      { key: 'hair_ribbons', part: 'headpiece', ko: '머리에 묶은 긴 붉은 리본', en: "long red hair ribbons", not_with: ['steppe_hood', 'tiger_pelt', 'plumed_helm'] },
      { key: 'small_guan', part: 'headpiece', ko: '머리 위에 꽂은 작은 옻칠 관', en: "a small lacquered crown cap", not_with: ['phoenix_crown', 'court_regalia', 'douli_traveler', 'steppe_hood', 'tiger_pelt', 'plumed_helm', 'nanman_feather'] },
      { key: 'hair_flowers', part: 'headpiece', ko: '머리 한쪽에 꽂은 생화', en: "fresh flowers pinned in her hair", not_with: ['steppe_hood', 'tiger_pelt', 'plumed_helm', 'douli_traveler'] },
      { key: 'pheasant_plumes', part: 'headpiece', ko: '머리띠에서 솟은 긴 꿩 깃 두 가닥', en: "two long pheasant-feather plumes", not_with: ['phoenix_crown', 'court_regalia', 'douli_traveler', 'steppe_hood', 'tiger_pelt', 'plumed_helm', 'nanman_feather'] },
      { key: 'cloud_shoes', part: 'legs', ko: '코가 구름처럼 들린 신', en: "upturned cloud-toe shoes", not_with: ['cavalry', 'shadow_garb', 'archer', 'douli_traveler', 'steppe_hood', 'nanman_feather'] },
      { key: 'riding_boots', part: 'legs', ko: '긴 검은 가죽 장화', en: "tall black riding boots", not_with: ['court_regalia', 'phoenix_crown', 'veil_dancer', 'water_sleeves', 'celestial_shawl', 'swallowtail_hem', 'loose_open_robe', 'nanman_feather', 'douli_traveler', 'steppe_hood'] },
      { key: 'leg_wraps', part: 'legs', ko: '무릎까지 엇갈려 감은 각반', en: "crisscross cloth leg wraps", not_with: ['archer', 'court_regalia', 'phoenix_crown', 'veil_dancer', 'celestial_shawl', 'swallowtail_hem', 'loose_open_robe'] },
      { key: 'bell_anklets', part: 'legs', ko: '방울 발찌와 수놓은 가죽신', en: "bell anklets and embroidered slippers", not_with: ['veil_dancer', 'heavy_general', 'iron_scale_coat', 'tube_sleeve_armour', 'rattan_armour', 'padded_winter', 'steppe_hood'], bare: 1 },
      { key: 'bronze_greaves', part: 'legs', ko: '정강이를 덮은 청동 정강이갑', en: "bronze shin greaves", not_with: ['scholar_robe', 'court_regalia', 'celestial_shawl', 'water_sleeves', 'veil_dancer', 'ruqun_ribbon', 'quju_spiral', 'crane_mantle', 'phoenix_crown', 'swallowtail_hem', 'straw_cape', 'padded_winter', 'loose_open_robe'] }
    ],
    fantasy: [
      { key: 'bell_sleeves', part: 'sleeves', ko: '팔꿈치에서 손목으로 종처럼 퍼지는 떼어 단 소매', en: "detached bell sleeves", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'split_tabard', 'valkyrie', 'landsknecht', 'mail_hauberk', 'legionary', 'hennin_lady', 'medici_collar'] },
      { key: 'slashed_cuffs', part: 'sleeves', ko: '안감이 비치게 트인 아래팔 소매', en: "slashed forearm sleeves with bright lining", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'bard', 'valkyrie', 'landsknecht', 'mail_hauberk', 'legionary'] },
      { key: 'laced_gauntlets', part: 'sleeves', ko: '팔꿈치까지 끈으로 묶은 손가락 없는 가죽 건틀릿', en: "laced fingerless leather gauntlets", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape'] },
      { key: 'mail_cuffs', part: 'sleeves', ko: '손목에서 반짝이는 사슬 갑옷 팔토시', en: "chainmail wrist guards", not_with: ['priestess', 'veiled_oracle', 'bard', 'sunburst_halo', 'hennin_lady', 'mail_hauberk'] },
      { key: 'hanging_sleeves', part: 'sleeves', ko: '팔꿈치에서 무릎까지 늘어진 덧소매', en: "long hanging over-sleeves from the elbows", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'ranger', 'wild_warrior', 'alchemist', 'valkyrie', 'split_tabard', 'landsknecht', 'mail_hauberk', 'legionary', 'harlequin', 'corsair', 'highland_plaid', 'hennin_lady', 'medici_collar'] },
      { key: 'engraved_vambraces', part: 'sleeves', ko: '문양을 새긴 강철 팔뚝갑', en: "engraved steel vambraces", not_with: ['priestess', 'veiled_oracle', 'hennin_lady', 'sunburst_halo', 'medici_collar'] },
      { key: 'sweetheart', part: 'neckline', ko: '금 세공 테를 두른 하트형 목선', en: "a gold-filigree sweetheart neckline", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'mail_hauberk', 'legionary', 'harlequin'], bare: 1 },
      { key: 'fur_fold_collar', part: 'neckline', ko: '어깨 위로 접힌 털 장식 깃', en: "a folded fur collar", not_with: ['wild_warrior', 'crown_regalia', 'harlequin', 'medici_collar', 'mail_hauberk'] },
      { key: 'gem_gorget', part: 'neckline', ko: '보석 하나를 박은 강철 목가리개', en: "a gem-set steel gorget", not_with: ['veiled_oracle', 'priestess', 'sunburst_halo', 'hennin_lady', 'harlequin', 'medici_collar'] },
      { key: 'laced_bodice', part: 'neckline', ko: '끈을 엇갈려 묶은 앞섶 보디스', en: "a cross-laced bodice front", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'split_tabard', 'mail_hauberk', 'legionary', 'landsknecht', 'harlequin'] },
      { key: 'hood_down', part: 'neckline', ko: '어깨에 내려놓은 깊은 후드', en: "a lowered deep hood", not_with: ['ranger', 'crown_regalia', 'witch_hat', 'riding_habit', 'rune_cloak', 'chaperon_liripipe', 'mail_hauberk', 'harlequin', 'medici_collar', 'hennin_lady'] },
      { key: 'chain_collar', part: 'neckline', ko: '쇄골 위로 늘어진 가는 금사슬 깃', en: "fine gold chains over the collarbone", not_with: ['harlequin'] },
      { key: 'studded_belt', part: 'waist', ko: '놋쇠 버클의 넓은 징 박은 가죽 띠', en: "a wide brass-buckled studded belt", not_with: ['full_plate', 'dark_spiked'] },
      { key: 'chain_girdle', part: 'waist', ko: '무릎까지 늘어진 낮은 사슬 거들', en: "a low-slung chain girdle" },
      { key: 'vial_belt', part: 'waist', ko: '작은 유리병과 주머니를 단 허리띠', en: "a belt of small glass vials", not_with: ['alchemist', 'crown_regalia'] },
      { key: 'fringed_sash', part: 'waist', ko: '엉덩이에서 묶어 술이 늘어진 비단 띠', en: "a fringed silk hip sash", not_with: ['corsair', 'highland_plaid'] },
      { key: 'plate_fauld', part: 'waist', ko: '엉덩이를 덮은 겹친 강철 판 허리갑', en: "a lamed steel hip fauld", not_with: ['priestess', 'veiled_oracle', 'witch_hat', 'bard', 'alchemist', 'mage_robe', 'desert_nomad', 'riding_habit', 'noble_coat', 'rune_cloak', 'hennin_lady', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo', 'corsair', 'highland_plaid', 'mail_hauberk', 'landsknecht'] },
      { key: 'dagged_hem', part: 'hem', ko: '톱니처럼 뾰족하게 자른 아랫단', en: "a dagged, pointed hem", not_with: ['full_plate', 'highland_plaid'] },
      { key: 'pulled_overskirt', part: 'hem', ko: '겹겹 속치마 위로 걷어 올린 짧은 덧치마', en: "a pulled-up overskirt over petticoats", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'desert_nomad', 'valkyrie', 'split_tabard', 'landsknecht', 'mail_hauberk', 'legionary', 'corsair', 'highland_plaid', 'harlequin', 'medici_collar'] },
      { key: 'sweeping_train', part: 'hem', ko: '뒤로 길게 끌리는 옷자락', en: "a long sweeping train", not_with: ['ranger', 'wild_warrior', 'valkyrie', 'bard', 'alchemist', 'desert_nomad', 'full_plate', 'split_tabard', 'landsknecht', 'mail_hauberk', 'legionary', 'corsair', 'highland_plaid', 'harlequin', 'hennin_lady'] },
      { key: 'plate_tassets', part: 'hem', ko: '허벅지를 덮는 마디진 판금 자락', en: "articulated plate thigh tassets", not_with: ['priestess', 'veiled_oracle', 'witch_hat', 'bard', 'alchemist', 'mage_robe', 'desert_nomad', 'riding_habit', 'elven_leaf', 'rune_cloak', 'hennin_lady', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo', 'corsair', 'highland_plaid', 'mail_hauberk', 'legionary'] },
      { key: 'fur_hem', part: 'hem', ko: '털로 테를 두른 아랫단', en: "a fur-trimmed hem" },
      { key: 'lion_pauldrons', part: 'shoulders', ko: '사자 머리 강철 어깨판 한 쌍', en: "lion-head steel pauldrons", not_with: ['priestess', 'veiled_oracle', 'witch_hat', 'bard', 'alchemist', 'mage_robe', 'desert_nomad', 'riding_habit', 'elven_leaf', 'rune_cloak', 'hennin_lady', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo', 'corsair', 'highland_plaid', 'mail_hauberk'] },
      { key: 'brooch_capelet', part: 'shoulders', ko: '브로치로 여민 양어깨 짧은 케이프', en: "a brooch-fastened short capelet", not_with: ['bard', 'crown_regalia', 'rune_cloak', 'chaperon_liripipe', 'legionary', 'highland_plaid', 'medici_collar', 'harlequin'] },
      { key: 'mail_mantle', part: 'shoulders', ko: '양어깨를 덮은 사슬 갑옷 어깨덮개', en: "a chainmail shoulder mantle", not_with: ['priestess', 'veiled_oracle', 'witch_hat', 'bard', 'mage_robe', 'rune_cloak', 'hennin_lady', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo', 'mail_hauberk'] },
      { key: 'feather_epaulettes', part: 'shoulders', ko: '깃털 견장', en: "feathered epaulettes", not_with: ['noble_coat', 'harlequin'] },
      { key: 'rose_pauldrons', part: 'shoulders', ko: '장미 모양 법랑 어깨판', en: "rose-shaped enamel pauldrons", not_with: ['priestess', 'veiled_oracle', 'witch_hat', 'bard', 'alchemist', 'mage_robe', 'desert_nomad', 'riding_habit', 'rune_cloak', 'hennin_lady', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo', 'corsair', 'highland_plaid', 'mail_hauberk'] },
      { key: 'fur_stole', part: 'shoulders', ko: '양어깨에 두른 털 목도리', en: "a fur stole over both shoulders", not_with: ['wild_warrior', 'crown_regalia', 'harlequin', 'medici_collar'] },
      { key: 'ankle_cape', part: 'back', ko: '발목까지 늘어진 뒤 망토', en: "an ankle-length back cape", not_with: ['paladin_cape', 'crown_regalia', 'dark_spiked', 'split_tabard', 'winged', 'rune_cloak', 'legionary', 'highland_plaid', 'druid_antler'] },
      { key: 'velvet_bow', part: 'back', ko: '허리 뒤 길게 끌리는 벨벳 리본', en: "a trailing velvet back bow", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'mail_hauberk', 'legionary', 'landsknecht'] },
      { key: 'hooded_capelet', part: 'back', ko: '허리까지 오는 짧은 후드 망토', en: "a short hooded cape", not_with: ['ranger', 'witch_hat', 'paladin_cape', 'crown_regalia', 'rune_cloak', 'chaperon_liripipe', 'druid_antler', 'legionary', 'highland_plaid'] },
      { key: 'shoulder_streamers', part: 'back', ko: '어깨뼈에서 흘러내리는 긴 비단 리본', en: "silk streamers tied at both shoulders" },
      { key: 'split_cloak', part: 'back', ko: '뒤에서 두 갈래로 갈라진 망토 자락', en: "a cloak split into two tails", not_with: ['paladin_cape', 'crown_regalia', 'dark_spiked', 'winged', 'rune_cloak', 'legionary', 'druid_antler', 'highland_plaid'] },
      { key: 'teardrop_circlet', part: 'headpiece', ko: '이마에 물방울 보석을 단 가는 은 서클릿', en: "a silver teardrop-gem circlet", not_with: ['crown_regalia', 'elven_leaf', 'valkyrie', 'hennin_lady', 'harlequin', 'druid_antler', 'legionary', 'sunburst_halo', 'corsair', 'landsknecht', 'mail_hauberk'] },
      { key: 'ram_horns', part: 'headpiece', ko: '머리에 꽂은 상아 숫양 뿔 장식', en: "carved ivory ram-horn hair ornaments", not_with: ['witch_hat', 'valkyrie', 'hennin_lady', 'harlequin', 'druid_antler', 'legionary', 'corsair', 'landsknecht', 'mail_hauberk', 'sunburst_halo'] },
      { key: 'feathered_beret', part: 'headpiece', ko: '머리에 비스듬히 얹은 깃털 베레', en: "a tilted feathered beret", not_with: ['witch_hat', 'crown_regalia', 'valkyrie', 'riding_habit', 'veiled_oracle', 'hennin_lady', 'harlequin', 'druid_antler', 'legionary', 'corsair', 'landsknecht', 'mail_hauberk', 'sunburst_halo'] },
      { key: 'flower_crown', part: 'headpiece', ko: '하얀 꽃 화관', en: "a white flower crown", not_with: ['crown_regalia', 'witch_hat', 'valkyrie', 'riding_habit', 'hennin_lady', 'harlequin', 'druid_antler', 'legionary', 'corsair', 'landsknecht', 'mail_hauberk', 'sunburst_halo'] },
      { key: 'lace_veil', part: 'headpiece', ko: '뒷머리에 꽂은 짧은 레이스 베일', en: "a short lace back veil", not_with: ['veiled_oracle', 'witch_hat', 'valkyrie', 'hennin_lady', 'harlequin', 'legionary', 'corsair', 'landsknecht', 'mail_hauberk', 'sunburst_halo'] },
      { key: 'spike_tiara', part: 'headpiece', ko: '가는 가시가 선 검은 철 티아라', en: "a slender-spiked iron tiara", not_with: ['crown_regalia', 'witch_hat', 'valkyrie', 'riding_habit', 'hennin_lady', 'harlequin', 'druid_antler', 'legionary', 'corsair', 'landsknecht', 'mail_hauberk', 'sunburst_halo'] },
      { key: 'thigh_boots', part: 'legs', ko: '허벅지까지 오는 가죽 장화', en: "thigh-high leather boots", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'medici_collar'] },
      { key: 'sabatons', part: 'legs', ko: '끝이 뾰족한 강철 철신', en: "pointed steel sabatons", not_with: ['priestess', 'veiled_oracle', 'witch_hat', 'bard', 'alchemist', 'mage_robe', 'desert_nomad', 'riding_habit', 'rune_cloak', 'hennin_lady', 'harlequin', 'medici_collar', 'druid_antler', 'orbiting_shards', 'chaperon_liripipe', 'sunburst_halo', 'corsair', 'highland_plaid'] },
      { key: 'laced_sandals', part: 'legs', ko: '종아리까지 끈을 감은 샌들', en: "calf-laced sandals", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'valkyrie', 'split_tabard', 'mail_hauberk'], bare: 1 },
      { key: 'fur_boots', part: 'legs', ko: '털 테 장화', en: "fur-cuffed boots" },
      { key: 'striped_stockings', part: 'legs', ko: '치마 아래 줄무늬 스타킹', en: "striped stockings", not_with: ['full_plate', 'dark_spiked', 'dragon_scale', 'paladin_cape', 'split_tabard', 'mail_hauberk', 'highland_plaid', 'corsair'] },
      { key: 'gem_knee_guards', part: 'legs', ko: '무릎마다 보석을 단 무릎갑', en: "gem-set knee guards", not_with: ['priestess', 'veiled_oracle', 'sunburst_halo', 'hennin_lady', 'medici_collar'] }
    ],
    mecha: [
      { key: 'blade_fins', part: 'sleeves', ko: '팔뚝 바깥을 따라 선 얇은 칼날 핀', en: "blade fins along the forearms", not_with: ['shield_arms', 'retro_blocky'] },
      { key: 'cable_arms', part: 'sleeves', ko: '팔뚝 장갑을 따라 드러난 케이블 다발', en: "exposed cables along the forearm plates", not_with: ['full_armor', 'pressure_suit'] },
      { key: 'ring_bracers', part: 'sleeves', ko: '손목에서 빛나는 겹친 고리 팔 장갑', en: "glowing stacked ring bracers" },
      { key: 'hex_vambraces', part: 'sleeves', ko: '육각 무늬 팔뚝 장갑', en: "hexagon-patterned vambraces" },
      { key: 'arm_light_strips', part: 'sleeves', ko: '팔을 따라 흐르는 빛 띠', en: "glowing light strips down the arms" },
      { key: 'flared_cuffs', part: 'sleeves', ko: '종 모양으로 벌어진 장갑 소맷부리', en: "flared bell-shaped armored cuffs", not_with: ['shield_arms', 'power_limbs'] },
      { key: 'ring_collar', part: 'neckline', ko: '목을 두른 높은 고리 깃', en: "a high ring collar", not_with: ['pressure_suit', 'high_collar_mantle', 'armored_cowl'] },
      { key: 'chest_trim', part: 'neckline', ko: '가슴판 가장자리를 따라 빛나는 테', en: "glowing chest-plate edge trim" },
      { key: 'jaw_antennae', part: 'neckline', ko: '턱 옆 깃에서 솟은 작은 안테나 핀', en: "small antenna fins beside her jaw", not_with: ['armored_cowl'] },
      { key: 'collar_core', part: 'neckline', ko: '목 아래 깃 판에 박힌 둥근 빛 코어', en: "a glowing core below the throat" },
      { key: 'layered_gorget', part: 'neckline', ko: '얇은 판을 겹친 목 장갑', en: "a layered thin-plate gorget", not_with: ['pressure_suit', 'high_collar_mantle', 'armored_cowl'] },
      { key: 'hip_thrusters', part: 'waist', ko: '양 엉덩이의 작은 추진기 한 쌍', en: "twin small hip thrusters" },
      { key: 'pod_belt', part: 'waist', ko: '작은 카트리지 포드를 단 자석 벨트', en: "a magnetic cartridge-pod belt" },
      { key: 'hip_plate_belt', part: 'waist', ko: '좁은 판을 겹친 엉덩이 띠 장갑', en: "a narrow-plate hip belt", not_with: ['pressure_suit'] },
      { key: 'waist_light_ring', part: 'waist', ko: '허리를 두른 가는 빛 고리', en: "a thin glowing waist ring", not_with: ['hover_rings'] },
      { key: 'hinged_flaps', part: 'waist', ko: '엉덩이 옆 경첩 장갑판', en: "hinged hip side flaps", not_with: ['petal_bloom', 'skirt_plate', 'disc_skirt', 'gothic_plate_dress'] },
      { key: 'front_tassets', part: 'hem', ko: '무릎까지 늘어진 경첩 앞 장갑판', en: "knee-length hinged front tassets", not_with: ['petal_bloom', 'gothic_plate_dress', 'disc_skirt'] },
      { key: 'hip_pods', part: 'hem', ko: '엉덩이 바깥 장갑의 작은 둥근 포드', en: "small round hip-plate pods", not_with: ['disc_skirt', 'gothic_plate_dress'] },
      { key: 'two_tier_skirt', part: 'hem', ko: '두 단으로 겹친 짧은 판 치마', en: "a short two-tier plate skirt", not_with: ['skirt_plate', 'idol_frills', 'petal_bloom', 'long_coat_plate', 'gothic_plate_dress', 'disc_skirt'] },
      { key: 'hip_fins', part: 'hem', ko: '엉덩이에서 뒤로 뻗은 핀 한 쌍', en: "swept-back hip fins", not_with: ['aero_racer'] },
      { key: 'coat_tail_plates', part: 'hem', ko: '뒤로 무릎까지 늘어진 단단한 꼬리판 두 장', en: "two rigid knee-length tail plates", not_with: ['long_coat_plate', 'cape_plates', 'tail_unit', 'scale_train', 'armored_cowl'] },
      { key: 'stacked_pauldrons', part: 'shoulders', ko: '층층이 겹친 어깨판', en: "stacked layered pauldrons", not_with: ['sode_plates', 'shoulder_cannons', 'high_collar_mantle'] },
      { key: 'shoulder_vents', part: 'shoulders', ko: '어깨판의 빛나는 배기구', en: "glowing shoulder exhaust vents", not_with: ['shoulder_cannons'] },
      { key: 'hovering_shoulders', part: 'shoulders', ko: '어깨에서 한 뼘 떠 있는 어깨판', en: "shoulder plates hovering off her shoulders", not_with: ['sode_plates', 'heavy_assault', 'shoulder_cannons', 'high_collar_mantle'] },
      { key: 'sensor_pods', part: 'shoulders', ko: '양어깨의 작은 둥근 센서 포드', en: "round shoulder sensor pods", not_with: ['shoulder_cannons'] },
      { key: 'swept_shoulder_fins', part: 'shoulders', ko: '양어깨에서 뒤로 뻗은 핀', en: "swept-back shoulder fins", not_with: ['aero_racer', 'shoulder_cannons'] },
      { key: 'round_caps', part: 'shoulders', ko: '작고 둥근 어깨 캡', en: "small rounded shoulder caps", not_with: ['heavy_assault', 'sode_plates', 'knight_plate', 'pressure_suit'] },
      { key: 'twin_nozzles', part: 'back', ko: '등의 쌍 추진기 노즐', en: "twin back thruster nozzles", not_with: ['big_backpack', 'ribbon_thrusters', 'rotor_pack'] },
      { key: 'disc_ring', part: 'back', ko: '어깨 뒤에 선 가는 원반 고리', en: "a thin disc ring behind her", not_with: ['halo_crown', 'hover_rings', 'high_collar_mantle', 'radiator_crest'] },
      { key: 'compact_pack', part: 'back', ko: '접힌 안테나의 작은 등 유닛', en: "a compact antenna back unit", not_with: ['big_backpack', 'rotor_pack', 'radiator_crest'] },
      { key: 'docked_drones', part: 'back', ko: '견갑에 붙은 작은 드론 둘', en: "two drones docked on her back", not_with: ['float_units', 'rotor_pack', 'beetle_carapace'] },
      { key: 'spine_ridge', part: 'back', ko: '목 위까지 솟은 등뼈 판 능선', en: "a raised plated spine ridge", not_with: ['radiator_crest', 'beetle_carapace'] },
      { key: 'light_panel_cape', part: 'back', ko: '허리까지 오는 빛 패널 짧은 망토', en: "a short rigid light-panel cape", not_with: ['cape_plates', 'long_coat_plate', 'wing_binder', 'beetle_carapace', 'radiator_crest', 'rotor_pack'] },
      { key: 'ear_fins', part: 'headpiece', ko: '귀에 단 핀 안테나', en: "ear-mounted fin antennae", not_with: ['armored_cowl'] },
      { key: 'raised_visor', part: 'headpiece', ko: '머리 위로 올린 가는 바이저', en: "a slim raised visor", not_with: ['glass_canopy', 'armored_cowl'] },
      { key: 'mic_headset', part: 'headpiece', ko: '가는 마이크가 달린 헤드셋', en: "a slim-mic headset", not_with: ['armored_cowl'] },
      { key: 'crown_unit', part: 'headpiece', ko: '작은 관 모양 머리 유닛', en: "a small crown-like head unit", not_with: ['halo_crown', 'retro_blocky', 'armored_cowl'] },
      { key: 'hair_light_rings', part: 'headpiece', ko: '머리에 끼운 빛나는 고리', en: "glowing rings clipped in her hair", not_with: ['armored_cowl'] },
      { key: 'ear_sensors', part: 'headpiece', ko: '귀처럼 선 뾰족한 센서 둘', en: "two pointed ear-like sensors", not_with: ['armored_cowl'] },
      { key: 'heeled_boots', part: 'legs', ko: '굽 높은 장갑 부츠', en: "high-heeled armored boots", not_with: ['pressure_suit', 'power_limbs', 'tread_legs'] },
      { key: 'knee_spikes', part: 'legs', ko: '뾰족한 무릎판', en: "pointed knee plates", not_with: ['gothic_plate_dress'] },
      { key: 'calf_vents', part: 'legs', ko: '종아리의 빛나는 배기구', en: "glowing calf vents", not_with: ['light_agile', 'tread_legs', 'gothic_plate_dress'] },
      { key: 'hover_pads', part: 'legs', ko: '발꿈치 아래 빛나는 부유 패드', en: "glowing heel hover pads", not_with: ['hover_rings', 'tread_legs'] },
      { key: 'layered_greaves', part: 'legs', ko: '겹친 정강이 장갑', en: "layered shin greaves", not_with: ['tread_legs', 'gothic_plate_dress'] },
      { key: 'leg_seams', part: 'legs', ko: '다리판 바깥을 따라 흐르는 빛 이음매', en: "glowing outer leg seams", not_with: ['gothic_plate_dress'] }
    ]
  };
  var DETAIL_HEAD = 'COSTUME DETAILS: ';
  var POSE_DEFAULT = 'Standing, card-ready pose;';
  var WORLD_POSES = [
    { key: 'stand_3q', ko: '3/4 로 서서', en: 'Standing turned three-quarters toward the camera, weight on one leg, one hand resting at her side or hip;' },
    { key: 'stride', ko: '걸어 나오며', en: 'Mid-stride toward the camera, one foot forward, cloth and hair in motion;' },
    { key: 'weapon_ready', ko: '무기 겨누기', en: 'In a ready combat stance, her signature item raised or levelled toward the viewer, knees bent, balanced;' },
    { key: 'sit_throne', ko: '앉아서(자리·계단)', en: 'Seated on a throne, step or edge that belongs to the world, upright, knees together or crossed, both feet visible;' },
    { key: 'kneel', ko: '한쪽 무릎', en: 'Down on one knee, the other foot planted, torso upright and facing the camera;' },
    { key: 'lean', ko: '기대서', en: 'Leaning back against a structure of the world (gate, pillar, rail, banner pole), arms relaxed;' },
    { key: 'arms_cross', ko: '팔짱', en: 'Standing square to the camera with arms crossed, chin level;' },
    { key: 'salute', ko: '포권', en: 'Standing with a respectful fist-and-palm salute at chest height, a quiet ceremonial bearing;' }
  ];
  var WORLD_TIMES = [
    { key: 'dawn', ko: '새벽', en: 'TIME & WEATHER: first light of dawn — cool blue shadows, a thin warm line on the horizon.' },
    { key: 'day', ko: '한낮', en: 'TIME & WEATHER: clear daylight, crisp shadows.' },
    { key: 'golden', ko: '석양', en: 'TIME & WEATHER: golden hour — long warm light, deep orange sky.' },
    { key: 'night', ko: '밤', en: 'TIME & WEATHER: night — the scene lit by its own fires, lamps or glow, a dark sky above.' },
    { key: 'storm', ko: '폭풍', en: 'TIME & WEATHER: an approaching storm — heavy clouds, wind in cloth and hair, a flash of distant lightning.' },
    { key: 'snow', ko: '눈', en: 'TIME & WEATHER: falling snow, soft diffused light, snow on edges and shoulders.' },
    { key: 'fog', ko: '안개', en: 'TIME & WEATHER: thick fog — the far structures fade to silhouettes, near light glows in the mist.' },
    { key: 'petals', ko: '꽃잎', en: 'TIME & WEATHER: a soft spring day with blossom petals drifting through the air.' }
  ];
  var SCENE_HEAD = 'SETTING (this card): ';   /* 장면 글은 전치사(inside·before·on·at)나 명사로 시작한다 — 머리말은 콜론까지만 */
  var EXPR_HEAD = 'EXPRESSION: ';
  /* 표정 세기 — GPT 세션의 image_gen 은 같은 표정 글을 크게 키웠다(「턱을 살짝 듦」 → 고개를 젖혀 내려다보기, 「한쪽 입꼬리」 → 비웃음 · 고개 기울임).
     API 로 그린 것은 은은했다. 표정 줄 뒤에 늘 붙인다(사용자 2026-11-03 「gpt 바뀐게 표정 표현이 너무 과해지긴했어」) */
  var EXPR_TAIL = ' Keep it subtle and natural, a light touch rather than acting: no sneer, glare, smirk-pulled cheek or chin lifted to look down at the viewer; her face stays relaxed and attractive.';
  var BODY_LINE = 'BODY: a normal human body — one head, two arms and two legs, each joined at its natural joint. Hands and feet may be partly hidden by the pose or the frame.';
  var RULES = [
    /* 깃발·인장의 한 글자(세력 魏·蜀·吳·雄 · 그 장수의 성씨)는 읽혀도 된다 — 그 밖의 글자 · 숫자는 없다. {chars} 는 조립부가 CHARS 로 채운다 */
    'ONE FIGURE ONLY. No second character, no horse or other creature, no logo, no watermark, no speech bubble, no frame border. {text_rule}',
    'ANATOMY: natural adult proportions, both hands drawn correctly as hands. No extra limbs.'
  ];

  /* 덧붙임 칸 — 생성기 화면의 글 칸. id 는 기록의 열쇠 */
  var NOTES = [
    { id: 'scene', ko: '장소·상황', multi: true, head: 'SCENE NOTE: ' },
    { id: 'outfit', ko: '의상·소품', multi: true, head: 'OUTFIT NOTE: ' },
    { id: 'custom', ko: '추가 연출 요청', multi: true, head: 'EXTRA: ' }
  ];

  /* 짧은 세계 그림(2026-11-08) — lib/prompt-sam.js buildWorldShort */
  /* GPT 임의 설계 세계 그림(사용자 2026-11-09 「gpt에서 삼국지에 세계컷 생성할때, 생성 이미지 총4장으로 고정하고, 2장은 우리쪽 설계, 2장은 gpt 임의 설계로」).
     우리 설계(<세계>-prompt.txt) 두 장 + 이 설계 주문(<세계>-free.txt) 두 장. 정해 두는 것은 누구인지 · 전설(영감으로만) · 세계 · 화풍 · 크기 · 노출 · 얼굴 비율 · 구도 · 끝 줄뿐,
     얼굴 · 머리 · 옷 · 실루엣 · 색 · 무기 꼴 · 자세 · 장면은 GPT 가 정한다. GPT 는 이 주문으로 제 지시문을 쓰고, 넘긴 지시문 글을 기록에 남긴다 */
  var WORLD_FREE = {
    head: "Design brief — your own take on this character. A full-body vertical 2:3 (1024×1536) character card image of {name_en} from the Romance of the Three Kingdoms, reimagined as an adult woman — {title}. Age: {age}. She is a woman — no beard, moustache or facial hair.",
    /* 2026-11-09 사용자 「세계컷 의상과 무기는 우리가 만든 의상들 안에서 선택하게 하자. 의상과 무기만이고, 그 외의 얼굴이나 헤어색, 스타일은 자유롭게」 */
    free: "You design her yourself: invent her face, eye colour, hairstyle, makeup, expression, pose and setting as a fresh, original take — do not follow any earlier design of this character. Her hair colour, skin tone and weapon are NOT free: take them from our designs below. Her costume follows Design A and Design B below.",
    /* 2026-11-09 사용자 「gpt에 세계컷 맡길때는 머리색까진 고정하는게 좋을거 같네. 마음에 안들면 설계를 바꾸는게 날 거 같아」 — 머리색은 우리 설계값, 헤어스타일만 자유 */
    hair: "Hair colour (fixed — ours): {hair}. Keep exactly this hair colour; only the hairstyle is yours.",
    /* 같은 날 감녕 「gpt도 피부색은 설계값 따르도록 바꿔줘」 — 피부색도 우리 설계값 */
    skin: "Skin tone (fixed — ours): {skin}. Keep exactly this skin tone.",
    /* 같은 날 「저 깃털처럼 겹친 갑편 치마 느낌처럼 본인만의 생각을 담으면」 → 「응 좋은 아이디어야」 — 우리 실루엣 + 전설에서 딴 비틀기 하나를 의상 구조에 */
    /* 2026-11-18 사용자 「응 허용하고 이순서대로 진행해줘」(세계컷 GPT 설계안 — A안: 지정 실루엣 + 소재 · 상징을 의상 구조로) — 첫 설계(-gpt1). 특징 하나를 겹침 · 단면 · 절개 · 여밈 · 장갑판 배열에, 전신에서 먼저 읽히는 윤곽을 적는다 */
    costume: "Costume — Design A, your first design (choose one of ours, then add your own idea): pick ONE of these costume shapes from our set and keep its overall silhouette — {list}. Choose one visual feature of her legend or symbol and build it into the structure of the outfit itself — its layering, a cross-section, a cut-out, a fastening or the arrangement of plates — never a print or a loose accessory (e.g. plates or cloth layered like feathers, scales or petals, a hem or sleeve cut into a motif from her story). Build it in this world's materials and our colours below. In your prompt, say which outline reads first when she is seen full-body.",
    /* 우리 설계 두 장과 얼굴 · 머리 외곽을 다르게(설계안 4 · 5) — 우리 설계의 얼굴형 · 눈 · 눈썹 · 머리 */
    ours: "Our two designs of her (do not copy): {ours}. Give each of your designs a face impression and hair outline that differ from ours and from each other — decide first what still reads full-body: the jaw and cheekbone outline, the eye shape and brows, her base expression and the outer shape of her hair; small marks or jewellery only support.",
    check: "Before writing each final prompt, compare your designs with our two on face impression, hair outline and costume silhouette; if two would read alike with colour and background hidden, re-pick the overlapping item.",
    /* 3단계(2026-11-18) — 설계 요약 한 줄(기록 generation.summary — 다음 주문의 비슷한 등록작 찾기에) · 가장 비슷한 등록작(tools/design-near.cjs) */
    /* 몸 방향(2026-11-18 사용자 관은병 메카 「자세도 정면을 보는 자세로만 나오던데 … 우리는 약간 옆으로 튼 자세잖아」 → 「추천대로해줘」) — 우리 설계와 같은 몸 방향만 고정, 다리 · 손 · 몸짓은 맡은 쪽 */
    pose: "Pose (body direction fixed — ours): her body turned slightly, about three-quarters, while her face looks toward the viewer — never square-on to the camera; her stance, hands and gesture are yours.",
    /* 칸 채우기(2026-11-18 사용자 「세계컷은 gpt한테 너무 위임하면 안되겠다」 → 「크게는 우리거를 따르는데, 헤어스타일, 의상은 무조건 다르게. 나머지는 같아도되고, 달라도되고 …
       의상만 우리 실루엣 안에서만 고르게하고」 → 「응 이대로 진행해줘」). 우리 설계 지시문을 통째로 주고 표시한 칸만 채운다 — 나머지 줄은 글자 그대로(lib/prompt-sam.js worldFillErrors 가 본다) */
    /* 칸 채우기 검사 말(lib/prompt-sam.js — worldFillErrors 의 FM, 2026-11-18) */
    msg: {
      body_off: "체형이 우리 체형 목록의 글이 아니다(우리 1안 · 2안 것 · 고친 글 · 목록 밖): ",
      hair_empty: "헤어스타일 칸을 안 채웠다",
      hair_same: "헤어스타일이 우리 설계(1안 · 2안)와 같다(",
      /* 머리색 칸(2026-11-29 B7 「고정 해제」 — 도시 공방 말) */
      hcol_off: "머리색이 목록의 글이 아니다(우리 것 · 고친 글 · 목록 밖): ",
      hcol_empty: "머리색 칸을 안 채웠다",
      two_hcol: "두 설계의 머리색이 같다",
      two_body: "두 설계의 체형이 같다",
      /* 다른 세계의 우리 설계(1안 · 2안)와도 겹치지 않게(2026-11-29 B6 「1,2랑 우리설계 다 다르게」) */
      ours_hair: "다른 세계 우리 설계와 헤어스타일이 같다 — ",
      ours_face: "다른 세계 우리 설계와 얼굴 칸이 넷 이상 같다 — ",
      idea_empty: "Design idea 줄을 안 채웠다",
      line_added: "없는 줄이 더해졌다: ",
      line_changed: "줄이 바뀌었다: ",
      line_head: "줄이 바뀌었다(앞머리): ",
      line_missing: "줄이 빠졌다: ",
      face_off: "얼굴 칸이 목록의 글이 아니다(우리 1안 · 2안 것 · 목록 밖 · 고친 글) — ",
      no_card: "장수가 없다",
      no_summary: "첫 줄이 SUMMARY: 가 아니다",
      outside_changed: "칸 밖 글이 바뀌었다: ",
      sil_off: "실루엣이 목록의 글이 아니다(우리 것 · 목록 밖 · 고친 글): ",
      slot_empty: " 칸을 안 채웠다",
      two_face: "두 설계의 얼굴 칸이 같다 — ",
      two_hair: "두 설계의 헤어스타일이 같다",
      two_sil: "두 설계의 실루엣이 같다",
      det_empty: "의상 디테일 칸을 안 채웠다(둘)",
      det_off: "의상 디테일이 목록의 글이 아니다: ",
      det_part: "의상 디테일 둘이 같은 부위다",
      det_sil: "의상 디테일이 고른 실루엣과 부딪친다: ",
      det_ours: "의상 디테일 짝이 우리 설계(1안 · 2안)와 같다",
      two_det: "두 설계의 의상 디테일 짝이 같다",
      /* 세 세계 GPT 설계 여섯 장 겹치지 않게(2026-11-27 사용자 「gpt 설계가 3가지 세계에서 겹치지 않게 해줘」 → 「얼굴 조합만 다르게」) */
      world_hair: "다른 세계 GPT 설계와 헤어스타일이 같다 — ",
      world_sil: "다른 세계 GPT 설계와 실루엣이 같다 — ",
      world_face: "다른 세계 GPT 설계와 얼굴 칸이 넷 이상 같다 — "
    },
    fill: {
      head: "Design brief — fill-in design for {name_en}. Below is our own design prompt for this card. Write two designs of her (Design 1 and Design 2) by copying it and changing ONLY the marked parts; every other line stays exactly as written, character for character — the style, skin finish, light, colours, weapon, exposure, world, pose direction, composition and constraints are ours.",
      /* 2026-11-29(사용자 「B6 추천대로 1,2랑 우리설계 다 다르게 · B7 고정 해제 · B8 넣어줘 · B9 체형만 꼭 바꾸게」) — 우리 설계는 둘(1안 · 2안): 헤어스타일 · 머리색 · 실루엣 · 체형 · 얼굴은 둘 다와 다르게,
         머리색은 고정을 풀어 [HAIR COLOUR: …] 칸(도시 공방 글 그대로), 체형은 꼭 바꾸고, 피부색 · 눈 색은 우리 것 그대로도 된다. 얼굴 칸에 광대 · 눈 간격 · 눈매 디테일 */
      hair: "Must differ — hairstyle: write a new hairstyle in [HAIRSTYLE: …] that differs from both of our designs (ours: {ours}); in that same text give its length unless the cut already fixes it, and its parting when the bangs leave the parting visible.",   /* 길이 · 가르마도 글에(2026-11-29 「머리길이, 가르마」 — 칸은 따로 없다) */
      hcol: "Must differ — hair colour: in [HAIR COLOUR: …] paste exactly one hair colour from our set, word for word; ours ({ours}) is not on this list: {list}.",
      sil: "Must differ — costume silhouette: in [COSTUME SILHOUETTE: …] paste exactly one of these shapes from our set, word for word (ours are not on this list): {list}.",
      /* 의상 디테일 칸(2026-11-29) — 부위가 다른 둘, 목록 글 그대로, 고른 실루엣과 안 부딪치게(번호는 위 실루엣 목록), 우리 짝(1안 · 2안)과 같은 짝은 안 된다 */
      det: "Must differ — costume details: in [COSTUME DETAILS: …] paste exactly two details from our set below, word for word, from two different parts, joined by a semicolon; a detail marked (not with N) may not go with costume silhouette N of the list above, and the pair may not be one of ours ({ours}). {lists}.",
      idea: "Required — design idea: on the Design idea line, one visual feature of her legend or symbol built into the structure of the costume — its layering, a cross-section, a cut-out, a fastening or the arrangement of plates; never a print or a loose accessory. Inspiration only: {traits}.",
      body: "Must differ — build: in [BUILD: …] paste exactly one build from our set, word for word; ours ({ours}) is not on this list: {list}.",
      face: "Must differ — her face: in the Face line fill every marked part with exactly one entry from our lists below, word for word; our entries are not on these lists — except SKIN TONE and EYE COLOUR, which may keep ours or change (their lists hold every entry). Design 1 and Design 2 must also differ from each other in every other face part that lists more than one entry; a part with a single entry takes it in both. {lists}.",
      free: "May keep or change — the Expression line; the Stance and hands and Setting detail lines may be filled or deleted. Whatever you write there, keep her head level and her face toward the viewer — no raised or dipped chin, no tilted head, no eyes turned away (our world picture is the reference for her casual shots, which copy its head pose).",
      two: "Design 1 and Design 2 must differ from each other in hairstyle, hair colour, build, costume silhouette and every face part except skin tone and eye colour.",
      /* 세 세계 여섯 장(2026-11-27 사용자 「gpt 설계가 3가지 세계에서 겹치지 않게 해줘」 → 「얼굴 조합만 다르게」) — 머리 갈래는 buildWorldFree 가 세계끼리 안 겹치게 나눠 주고,
         다른 세계에 이미 쓴 GPT 설계가 있으면 prior 줄로 보인다. 검사 worldFillErrors(opts.prior) — 헤어스타일 · 실루엣 같으면, 얼굴 여덟 칸 중 넷 이상 같으면 걸린다 */
      worlds: "She gets two GPT designs in each of her worlds — six in all — beside our own two designs in each world. Across those six, no hairstyle or costume silhouette may repeat, and no two may share four or more face parts; none of the six may reuse a hairstyle of our designs in her other worlds or share four or more face parts with one of them. Your hairstyle directions are already different from her other worlds' and from ours.",
      ours: "Our own designs in her other worlds — keep clear of these too: {ours}.",
      prior: "Already written for her other worlds — keep clear of these: {prior}.",
      /* 머리 갈래(2026-11-26 사용자 「원소공방에서 gpt가 만드는 세계컷은 어때? 인물마다 헤어스타일이 다 비슷한 느낌이던데」 → 「삼국지, 포켓몬, 도시 쪽도」 → 「꼴 맞추는게 나을거 같아 1-4 다 해줘」) — 「우리와 다르게」 만으로는 GPT 기본값(원소: 어깨~가슴 길이 푼 머리 + 옆 앞머리, 도시: 허리까지 푼 웨이브 + 머리 장식)으로 돌아갔다. 설계마다 출발 갈래를 하나씩 — 카드 · 세계로 돌려 가며, 우리 설계의 갈래는 빼고. 네 공방 같은 꼴 */
      family: "Hairstyle direction — Design 1 builds its hairstyle from {f1}; Design 2 from {f2}. Unless its direction is very long hair, neither is plain loose hair falling over the shoulders with side-swept bangs or a hair ornament on top — that is the default look to avoid.",
      near: "Registered designs to keep apart from (hairstyle and costume): {near}.",
      out: "For each design write, first, one line — SUMMARY: hairstyle …; costume silhouette …; design idea …; face …; expression … — then the whole prompt with the marked parts filled. Do not add, drop or reword any other line. Save Design 1 as -gpt1 and Design 2 as -gpt2.",
      sep: "---- our design prompt (copy it, fill only the marked parts) ----"
    },
    /* 머리 갈래(fill.family) — keys: 우리 어휘(VOCAB_EN.hair), rx: 글에서 갈래 찾기(포켓몬처럼 열쇠가 없을 때). 2026-11-29 core v11 헤어 열둘을 갈래에 넣었다 */
    hairFamilies: [
      { key: 'updo', en: 'an updo — a bun, a chignon, a cloud-shaped updo or a tilted bun with loose strands', keys: ['updo_bun', 'chignon', 'messy_bun', 'cloud_updo', 'tilted_bun', 'finger_waves', 'slicked_back'], rx: 'bun|updo|chignon|coil|knot|coiffure' },
      { key: 'braid', en: 'braids — one thick braid, twin braids, a braided crown or a giant braid', keys: ['braids', 'side_braid', 'braided_crown', 'giant_braid', 'french_braid', 'braided_pigtails', 'side_shaved_braid'], rx: 'braid|plait' },
      { key: 'tied', en: 'tied-back hair — a high ponytail, a side ponytail, a low ribbon tail or a long tail bound at intervals', keys: ['ponytail', 'low_ponytail', 'side_ponytail', 'ribbon_low_tail', 'segmented_tail', 'triple_tails', 'high_ponytail', 'bubble_ponytail'], rx: 'ponytail|tied back|tail' },
      { key: 'twin', en: 'twin styles — twin tails, twin buns, twin loops or spiral drill curls', keys: ['twin_tails', 'double_buns', 'twin_loops', 'drill_curls', 'giant_twin_tails', 'bun_tails'], rx: 'twin|pigtail|drill' },
      { key: 'very_long', en: 'very long loose hair past the waist — straight, mermaid waves, tight curls or hair streaming in the wind', keys: ['long_straight', 'long_wavy', 'long_curly', 'mermaid_waves', 'floor_length', 'windswept_long', 'long_layered', 'butterfly_layers', 'blunt_long'], rx: 'waist|floor|very long|mermaid|long straight|long wavy|long curl' },
      { key: 'short', en: 'short hair — a pixie cut, a short crop, a wolf cut or a chin-length bob', keys: ['short_crop', 'bob', 'pixie_cut', 'pixie', 'wolf_cut', 'asymmetric_bob', 'lob', 'flipped_shoulder', 'shag_layers', 'undercut_sweep', 'bob_tails', 'wavy_bob'], rx: 'short|pixie|bob|crop|chin-length|wolf|shag|undercut' },
      { key: 'shape', en: 'a striking shape — a hime cut, a jellyfish cut, wild spiky hair, a lion-like mane or horn-like locks', keys: ['hime_cut', 'jellyfish_cut', 'spiky_wild', 'lion_mane', 'horn_locks', 'voluminous', 'crimped_waves'], rx: 'hime|jellyfish|spiky|mane|horn|voluminous' },
      { key: 'half', en: 'half-up hair — half-up, half-down, or a high topknot with long tails falling from it', keys: ['half_up', 'topknot_tails', 'side_swept', 'half_up_buns'], rx: 'half-up|half up|topknot|side-swept|swept' }
    ],
    summary: "Start each of your final prompts with one line — SUMMARY: face outline …; eyes and brows …; expression …; hair outline …; costume shape … — in plain words, then the prompt itself.",
    near: "Registered designs closest to ours — keep both of yours clearly apart from these too: {near}.",
    weapon: "Weapon (fixed — ours): {weapon}.",
    palette: "Costume colours (ours): {palette}.",
    /* 메카는 장갑판(사용자 2026-11-09 「1번만 넣어주고. 메카만 다시 생성해줘」 — 조조 메카 GPT 설계 두 장이 금속 장식 붙은 드레스로 나왔다) */
    mecha: "Mecha (fixed): she is a female mecha personification — her whole body is covered in solid hard-surface mecha armour plates with visible thickness, joints, panel lines and glow lines, never cloth or a gown; no cloth robe, gown, skirt or long fabric over the plates — any cape, skirt or wing is rigid armoured plates. Her face and hair stay human.",
    /* 역할의 위엄(사용자 2026-11-09 「gpt 설계 1번은 뭔가 조촐하네」 → 「B로 넣고」 — 조조 API 시험에서 기마 무장형이 단출하게 나왔다) */
    rank: {
      lord: "Rank (fixed): she is a ruler — her costume must read her sovereign rank at first glance: layered, richly ornate and regal, with flagship-card detail, fine engraving and jewellery, never plain or sparse.",
      general: "Rank (fixed): she is a famed war general — her costume must read battlefield might at first glance: imposing, richly worked armour and cloth with flagship-card detail, never plain or sparse.",
      strategist: "Rank (fixed): she is a master strategist — her costume must read scholarly prestige at first glance: elegant, layered and finely ornamented, with flagship-card detail, never plain or sparse.",
      official: "Rank (fixed): she is a high court official — her costume must read dignified office at first glance: refined, layered and finely ornamented, with flagship-card detail, never plain or sparse."
    },
    /* 2026-11-18 사용자 「응 허용하고 이순서대로 진행해줘」(세계컷 GPT 설계안 2단계 — B안: 역할 · 기능에서 출발, 목록 밖 외곽 허용) — 둘째 설계(-gpt2). 전엔 「첫째와 확실히 다르게」 */
    second: "Costume — Design B, your second design: first settle her rank — {rank} — and the role she holds in this world. Design a costume outline that fits that role; you may go beyond our list of shapes. Make it differ from Design A in at least one of shoulder width, waistline or lower-body outline, readable even at thumbnail size, and give her another face impression and hair outline than Design A (the same hair colour and skin tone). Show the role through the costume's structure, the placement of her weapon and gear, and one background cue in the architecture or light; she takes a pose that shows the role, her body turned as the Pose line says, with her gaze, hands and the background centre keeping her face and full outfit readable. Everything marked fixed still holds.",
    secondMecha: "In the mecha world keep solid full-body hard armour and redraw her pauldrons, waist plates and lower-body outline for Design B.",
    rankWord: { lord: "a ruler", general: "a war general", strategist: "a strategist", official: "a court official" },
    legend: "Inspiration only: {traits}.",
    world: "World (fixed): {world} Her costume, weapon and setting belong to this world.",
    expose: "Exposure (fixed): bold — her outfit shows skin by design (a deep neckline, bare shoulders or arms, a high slit or short hem); intimate areas covered.",
    end: "Write your own detailed image prompt from this brief, then draw it. One figure only, natural hands with five fingers; {guard}; no logo or watermark."
  };
  /* 일상컷 옷 자유 컷(같은 날 「일상컷도 1장은 gpt에게 노출의상 자유롭게 만들어달라고 해줘」) — 묶음 한 장(필수 갈래 · 상황 컷이 아닌 컷).
     처음엔 Outfit 줄만 이 주문이었고 장소 · 자세 · 구도는 계획 그대로였다 — 2026-11-11 부터 장면까지 자유(아래 FREE_DESIGN) */
  /* 자유 설계 컷 둘(사용자 2026-11-11 「장소·활동·자세·구도·의상을 자유롭게 설계해줘. 캐릭터의 특징에서 출발해, 예상하지 못했지만 그 캐릭터에게 자연스럽게 어울리는
     일상의 한 순간을 보여줘. 참신함은 장식의 양보다 상황과 행동에서 만들어줘. 최근 작업과 비슷한 장면은 피하고, 얼굴·화풍·인체 규칙은 유지해줘.
     필수갈래랑 상황노출 두개를 묶어서 이렇게 가자. 그리고 지금 맡겨놓은 일상컷 1장도 같이 이런식으로」) — 일곱 장 중 옷 자유 컷(ofree)과 갈래 자유 컷(ofree + ofreeFamily · ofreeSitu)은
     계획의 장면 줄(장소 · 자세 · 구도 · 손 · 소품 · 시대 …) 대신 이 덩어리 하나. 얼굴 · 화풍 · 인체 · 노출 줄은 그대로. 「…」 는 맡은 쪽(GPT · Claude)이 채우고, 채운 덩어리가 기록에 남는다.
     글은 여기 한 곳 — 두 칸이 같이 쓴다. {recent} 는 계획기가 그림 저장소 기록의 최근 장면 여덟 + 같은 묶음의 다른 컷(장소 — 하는 일) */
  var FREE_DESIGN = {
    head: "FREE DESIGN: design the place, activity, pose, framing and outfit yourself. Start from who she is — her legend, traits and personality — and show an everyday moment that is unexpected yet feels natural for her. Make it fresh through the situation and what she is doing, not through more decoration. Avoid scenes like the recent ones listed below. Keep her face, the art style and the body and anatomy rules exactly as stated. Before drawing, write your design into the lines below, then draw it. In your pose, give each hand one job only and say plainly where each arm goes; avoid poses where it is unclear which shoulder an arm comes from — an arm behind her back, behind her head or pinned under her body — and never state where a foot sits under water. Do not make it another small repair, adjusting, measuring or sorting task at a workbench, repair stall, equipment room or locker room — those scenes are already in our own list; choose another kind of everyday moment (rest, play, a meal, travel, weather, getting ready, simply being in the place). Show one moment only — never pair a calm, nothing-happens moment (no accident, all is well) with a mishap or event in the same Activity. Write Framing for this image's own aspect ratio, the one in the Output or FRAME line — never name another ratio or orientation. Choose a framing that keeps everything your Activity depends on fully in view — if it happens at her feet or on the ground, show her feet and that ground. Only your filled lines (Place, Activity, Pose, Framing, Outfit) and the fixed time, situation and world lines reach the image model — the guidance lines in this block do not — so write the event, the situation and the outfit family you chose into your own lines.",   /* 맨 끝 네 문장(2026-12-15 지시문 검토 4묶음 — C059 잔잔한 순간 + 사건, I118 출력과 다른 비율, S216 활동 물건이 구도 밖, 제출본엔 채운 줄만 간다 — lib/casual-tree-v2.js freeSubmit) · 끝 두 문장(2026-11-13 — 팔 · 물속 발 사고, 자유 설계가 「작업대에서 손보기」 한 틀로 굳음. 그 틀은 우리 자세 추천에 넣었다) */
    recent: "Recent scenes to avoid: {recent}.",
    /* 이 공방에서 요즘 자주 쓴 소품 · 놀이(2026-12-03 — 다른 장수들의 자유 설계에 같은 소품이 되풀이, 사용자 「겹치는 소품 피하기는 그 공방내에서만 피하게 하면 되지 않나?」) —
       계획기(tools/casual-plan.cjs freeOften)가 이 공방 그림 저장소 기록의 최근 자유 설계 서른 컷(채운 Place · Activity)에서 oftenMotifs 를 세어 세 번 넘는 것(많은 차례로 다섯까지)의 열쇠를
       장면 칸 often 에 적는다 — 다른 공방 기록은 안 읽는다. 조립부가 Recent 줄 바로 뒤에, 스물다섯 낱말까지(넘으면 뒤 것부터 뺀다) */
    often: "Used often lately in this atelier — pick something else: {often}.",
    oftenMotifs: [
      { key: 'race', en: 'races or contests', rx: '\\brac(?:e|es|ing)\\b|relay|contest|tournament|competition|championship|finish (?:line|gate|arch|bell|ring)' },
      { key: 'ring_toss', en: 'ring toss', rx: 'ring[- ]toss|\\bhoops?\\b|rope[- ]loop|\\bquoits?\\b' },
      { key: 'paper_boat', en: 'paper boats', rx: 'paper[- ]boats?|(?:toy|model|tiny|little|miniature|small)(?: [\\w-]+)? boats?\\b|boat[- ]race' },
      { key: 'confetti', en: 'confetti or streamers', rx: 'confetti|streamers?|garlands?|party popper|bunting|paper petals' },
      { key: 'petals', en: 'petal showers', rx: '(?:shower|swirl|cloud|flurry|rain) of (?:[\\w-]+ )*?petals|petals? (?:drift|shower|rain|swirl)' },
      { key: 'balloon', en: 'balloons', rx: 'balloons?' },
      { key: 'kite', en: 'kites', rx: '\\bkites?\\b' },
      { key: 'paper_fan', en: 'paper fans', rx: '(?:paper|folding|folded) (?:[\\w-]+ )?fans?\\b' },
      { key: 'lantern', en: 'lanterns', rx: 'lanterns?' },
      { key: 'pancake', en: 'pancake flips', rx: 'pancakes?|cr[eê]pes?' },
      { key: 'pastry', en: 'cakes and pastries', rx: 'pastr|\\bcakes?\\b|croquembouche|confection|souffl|dough|\\bbread\\b|\\bbuns?\\b|cookies?|chocolate|candy|sugar' },
      { key: 'ice', en: 'shaved ice', rx: 'shaved[- ]ice|ice[- ]cream|gelato|soft[- ]serve' },
      { key: 'bubble', en: 'bubbles', rx: 'bubbles?\\b' },
      { key: 'glider', en: 'paper planes', rx: 'gliders?|paper (?:air)?planes?' },
      { key: 'note', en: 'folded notes', rx: '(?:folded|blank|secret|love) (?:[\\w-]+ )?(?:notes?|envelopes?|letters?|cards?)\\b|message bottle' },
      { key: 'missed', en: 'missed departures', rx: '\\bmissed\\b|last (?:bus|train|tram|ferry|boarding|carriage|cabin|caravan)|departing (?:ferry|train|tram|cabin|bus)|closing (?:[\\w-]+ )?doors?' },
      { key: 'umbrella', en: 'umbrellas', rx: 'umbrellas?' },
      { key: 'firework', en: 'fireworks', rx: 'fireworks?|sparklers?' },
      { key: 'origami', en: 'paper cranes', rx: 'paper cranes?|origami' },
      /* 2026-12-22 넷 더(붙잡기 · 옷자락 걸림 · 페리 · 아침 식탁 — GPT 세션 7,266장면을 세어 보니 12월 22 · 11 · 9 · 8%, 사용자 「셋 다 진행」) */
      { key: 'catch', en: 'last-second catches', rx: '\\bcatch(?:es|ing)?\\b(?! (?:on|against|in|under|lightly)\\b)|\\blung(?:es?|ing)\\b' },
      { key: 'snag', en: 'snagged clothes', rx: '\\b(?:snag\\w*|hook(?:s|ed)|trapped|pinched)\\b[^.;]{0,60}\\b(?:overskirt|skirt|wrap|sarong|apron|cape|hem|robe|sash|shawl|drape|sleeve|scarf|ribbon)\\b|\\b(?:rail|latch|hook|handle|chair|gate|door|turnstile|clasp|branch|hinge)\\b[^.;]{0,30}\\bcaught (?:the|her)\\b[^.;]{0,40}\\b(?:overskirt|skirt|wrap|sarong|apron|cape|hem|robe|sash|shawl|drape|sleeve)\\b|\\b(?:overskirt|skirt|wrap|sarong|apron|cape|hem|robe|sash|shawl|drape|sleeve|scarf|ribbon)\\b[^.;]{0,50}\\b(?:catch(?:es)?|caught|snag\\w*|hook\\w*|trapped|pinched|jammed)\\b[^.;]{0,20}\\b(?:on|in|under|between|against|beneath|by)\\b' },
      { key: 'ferry', en: 'ferries', rx: '\\bferr(?:y|ies)\\b' },
      { key: 'breakfast', en: 'breakfasts', rx: '\\bbreakfasts?\\b' }
    ],
    recentNone: "none listed",
    lines: ["Place: …", "Activity: …", "Pose: …", "Framing: …"],
    /* 갈래 자유 컷 — 필수 노출 갈래 중 그 묶음의 노출 갈래 컷과 다른 것, 큰 범위만(같은 날 「옷도 이제 큰범위로만 지정해줘. 수영복갈래면 우리쪽에서 선택해도 되고, 본인이 골라도 되는데, 최대한 우리쪽에 없는걸 고르게」) */
    /* {family} 는 두 번 들어간다(「any {family} outfit」) — 트리 표의 긴 영어 글(안전 꼬리까지) 대신 짧은 이름. 없는 갈래는 표 글 */
    familyNames: { lingerie: 'lingerie-inspired', swimwear: 'swimwear', roleplay: 'role-play costume' },
    family: "Outfit family (required): {family} — any {family} outfit; you may pick one from our outfit catalog (outfit-catalog.md in this pack) or design your own, but prefer one that is not in it.",
    /* 상황은 열기(같은 날 「상황도 열어주자」) — 계획기가 고르지 않는다(ofreeSitu 'free'), 맡은 쪽이 짓되 우리 넷(CASUAL.situations)이 아닌 것 먼저 */
    situFree: "Situation (required): a situational exposure moment of your own design that fits the scene — prefer one that is not among ours: clothes soaked by rain or a splash, clothes caught by a strong gust of wind, a top worn half undone, a strap slipped off the shoulder, a hem knotted up under the bust, an outer layer tied around the waist, a sheen of sweat from heat, a backlit silhouette through thin fabric, a skirt slit fallen open, sleeves pushed up with one more button undone, a tie or scarf pulled loose.",
    situ: "Situation (required): right now — {situ}.",   /* 표 상황(ofreeSitu 가 상황 표 열쇠) — 생성기에서 손으로 고른 것 · 옛 기록 */
    /* 자유 설계 칸의 사건 종류(2026-11-29 — 계획의 evkind, 표 event_kinds) — 그 장수에게서 나오는 사건을 맡은 쪽이 짓는다: 전설 · 성정 때문에 일어나는 일, 진행 중인 순간, 주변의 반응, 넓은 구도 */
    event: "Event (required — kind: {kind}): above all, this is not an ordinary everyday moment. Build the scene around one event of this kind that is happening to her, or because of her, right now — born from her own legend, traits or personality (what would only happen to her?). Show it mid-way: what has just happened, what her whole body is doing about it, and how the place and the people around her react.",
    /* 자유 설계 칸 사건의 거리(2026-11-30 사용자 「응 자유칸 주문에도 넣어줘」) — 넓게(위 줄 그대로)도, 가까이(가슴 위 · 허리 위 · 얼굴만으로 읽히면 얼굴 클로즈업 — 원인과 반응이 다 들어오게)도, 묶음의 다른 사건 컷과 거리를 섞는다(스무 낱말까지) */
    eventDistance: "Event distance: close (chest-up, waist-up, face-only), cause and reaction both in frame, or wide; contrast this set's other events.",   /* 2026-12-03 — 사건 줄의 「넓게 · 삼분의 일」 을 빼고 거리는 이 줄이 정한다(「wide as above」 → 「or wide」) */
    outfit: "Outfit: … (a revealing, fashionable outfit that is not in our outfit catalog — outfit-catalog.md in this pack)",   /* 옷 자유 컷 */
    outfitFamily: "Outfit: …",   /* 갈래 자유 컷 — 목록 밖이라는 뜻은 Outfit family 줄에 */
    /* 맡기는 글 — 지시문 전체를 받아 덩어리만 채워 돌려준다(free-brief · API 생성 탭 · prompt-pack) */
    ask: "Below is our image prompt. Reply with this exact prompt, filling in only its FREE DESIGN block: replace each … after Place, Activity, Pose, Framing and Outfit with your own concrete design, following that block's instructions (and its required outfit family and situation, if listed). Keep every other line word for word. Reply with the prompt only, nothing else."
  };
  var OUTFIT_FREE = FREE_DESIGN.outfit;   /* 옛 이름(2026-11-09 옷 자유 Outfit 줄) — 2026-11-11 부터 FREE_DESIGN.outfit 을 가리킨다. 같은 날 「일상컷도 우리쪽 의상자료를 참고하라고해서 여기 없는걸 선택하라고 하자」 — 목록은 묶음의 outfit-catalog.md */
  var WORLD_SHORT = {
    /* 크기(2026-11-09 사용자 「우리 이미지 크기 설정 없어졌나?」) — 짧은 판으로 바꾸며 FRAME 줄과 함께 1024×1536 이 빠졌다. API 는 size 값으로 맞췄지만 GPT 세션은 글만 받는다 */
    head: "A full-body vertical 2:3 (1024×1536) character card image of {name_en} from the Romance of the Three Kingdoms, reimagined as an adult woman — {title}. {age}. She is a woman — no beard, moustache or facial hair.",
    /* 얼굴 비율(사용자 2026-11-09 「삼국시대 이미지 생성시에 … 턱을 과장되고, 길게 그리고, 눈도 더 째져서」 → 「a+b 넣고」) — 일상컷의 짧은 중안부 줄을 세계 그림에도.
       삼국시대는 한 · 중국 단서가 무협 얼굴(긴 얼굴 · V턱 · 째진 눈)을 불렀고 높은 관이 얼굴을 늘렸다. 세 세계 같은 줄 */
    face: "Face proportions: her face is never a long face or a long, pointed or heavy jaw, but its outline — jaw, cheekbones and chin — follows her own Face line below, not one shared small soft face; any crown or headpiece sits above her hairline and never lengthens her face. Her eyes keep the shape described above at a natural open size — never squeezed into narrow slits.",
    pose: "standing confidently, her body turned slightly while her face looks toward the viewer, one hand resting on her signature item",
    composition: "Composition: vertical 2:3 full-body framing with modest headroom and clear space below the boots — the whole figure from the top of her crown or headpiece to both boots stays inside the frame, occupying about four-fifths of the image height, with the same camera distance in every genre; her hands and her signature item stay inside the frame. Camera at chest height with natural portrait perspective — no wide-angle distortion, no low angle, no close crop.",
    light: "Light: the scene's own light, rendered the way this style renders light and skin.",
    end: "One figure only, natural hands with five fingers; {guard}; no logo or watermark.",
    /* 글자(2026-11-30 「무기나 이제 장비 등에 글자 일부정도는」) — 무기 · 갑옷의 새김은 되고 캡션 · 떠 있는 글은 없다. GPT 설계 주문(WORLD_FREE end)도 이 줄을 쓴다 */
    guard: { samguk: "a banner or seal may carry a single faction character and her weapon or armour a short engraved inscription, but no captions or floating text", fantasy: "Western medieval setting and dress only — no Chinese architecture, robes, junks or hanzi; a few decorative runes on her weapon or armour, but no captions or floating text", mecha: "a far-future setting only — no traditional East-Asian architecture, pagodas or tiled roofs; no hanzi; small unit markings on her armour plates, but no captions or floating text" }
  };

  /* 칸 꼴 정리판의 일상컷 몫 — SECTIONS.casual(lib/prompt-sam.js 가 그 이름으로 읽는다). 2026-11-30 SECTIONS 안에서 제 칸으로 떼어 냈다(글은 그대로):
     사용자 「응 일상컷 문구는 고칠 수 있게 풀어줘」 — 글 원본 가드(tools/guard-check.cjs)는 맨 위 이름 칸으로 보는데 SECTIONS 는 세계컷 칸이라, 일상컷 몫은 GPT 세션도 고치는 칸으로 */
  var SECTIONS_CASUAL = {
    head: "Edit the attached image: the same woman — {name_en} of the Three Kingdoms, reimagined — in a new everyday scene, off duty. {output} Use only the attached image as reference, not earlier images from this conversation.",
    s1: "1. KEEP — from the attached image",
    identity: "Her identity: face, eye colour, hair colour, skin tone and body proportions. Her face keeps the same short midface and length-to-width ratio from every camera angle.",
    render: "The rendering: the same finish, line, shading, skin and colour treatment. Style: {style}",
    s2: "2. CHANGE — everything else",
    clothes: "Clothes: she leaves behind everything she wears in the attached image — crown, headpiece, hairpins, armour and regalia — and her hair is styled for the everyday outfit.",
    pose: "Pose and camera: her pose, head angle, gaze, framing and camera height come from the scene below, not from the attached image.",
    s3: "3. SCENE",
    s4: "4. CONSTRAINTS",
    end: "One figure in focus. Any background people are adults. Anatomy: one head, two arms and two legs, each joined at its natural joint; every visible hand connects through its wrist and forearm to the matching shoulder, with five natural fingers. A limb that crosses the frame edge continues naturally past it. No text, numbers, logo or watermark."
  };

  /* 칸 꼴 정리판(2026-11-10 사용자 「화풍비교 전에 kv 꼴에 맞춰서 줄꼴 문장들 좀 옮기자. 지금 정리가 너무 안되어 있다」 → 「문구도 다 정리하자」 → 「응 이 틀로 진행해줘」).
     줄 꼴 17줄을 다섯 칸(화풍 · 인물 · 의상과 장비 · 장면 · 제약)으로 묶고, 겹친 문장은 하나로, 금지 나열은 긍정문으로. 화풍마다 다른 것은 1칸의 화풍 문단뿐.
     판(style.json) 꼭대기 sections 가 켜면 짧은 판이던 화풍이 모두 이 꼴(lib/prompt-sam.js sectionsOn). api25 · kr_mmorpg_26(2.5 글)은 그대로.
     faceWorld — 얼굴 · 머리를 한 세계 값으로 묶을 때 그 세계. 2026-11-10 화풍 비교용으로 'samguk'(세 세계 같게) 이었다가 2026-11-13 사용자 「응 풀어줘」로 '' — 설계표의 세계별 헤어 · 앞머리 · 얼굴형 · 눈(세계마다 다른 사람) */
  var SECTIONS = {
    faceWorld: '',
    world: {
      head: "A full-body character card illustration, vertical 2:3 (1024×1536): {name_en} of the Romance of the Three Kingdoms, reimagined as an adult woman — {title}.",
      s1: "1. STYLE",
      face: "Face proportions: her face is never stretched or heavy, but its outline — jaw, cheekbones and chin — follows her own Face line below, not one shared small soft face. Bangs, side locks and headpieces frame the face without lengthening it.",
      s2: "2. CHARACTER",
      age: "Age: {age}.",
      look: "Face — her own, recognisably this character, a woman's face with no beard or facial hair: {face}.",
      body: "Body and hair: {silhouette}",
      expr: "Expression: {expr}, subtle and relaxed.",
      legend: "Legend, carried in her design and bearing: {traits}",
      anatomy: "Anatomy: one head, two arms and two legs, each joined at its natural joint; natural hands with five fingers.",
      s3: "3. COSTUME AND EQUIPMENT — {genre}",
      costume: "Costume: {costume}. {dress}",
      dress: {
        samguk: "Late-Han Chinese dress — cross-collared silk robes with wide sleeves and a broad sash, lamellar or scale armor laced with cords where armor is worn, bronze, jade and lacquer ornament, Han court hair ornaments; silk, lacquered leather, bronze and iron.",
        fantasy: "Western medieval high-fantasy dress — plate, mail and heraldic tabards, gowns and mantles, circlets and crowns; steel, leather, wool, velvet and gold, with a subtle magical glow along the patterns. Her Three Kingdoms origin shows through her signature item, her colours and her bearing.",
        /* 「온몸을 덮는다」 ↔ 노출 「이 곳만 연다」(감사 S2 — 줄 꼴에 있던 「노출이 연 곳만 빼고」 가 칸 꼴에서 빠졌다, 사용자 2026-11-11 「문구를 수정해야지」) */
        mecha: "Solid hard-surface plates with visible joints cover her frame except at the openings named under Exposure; any cape or skirt is made of rigid armored plates; her face and hair stay human."
      },
      costumeHead: { samguk: "", fantasy: "", mecha: "a female mecha personification built as " },
      /* 실루엣이 위 역할 의상과 모양이 다를 때 어느 쪽인지(감사 S5 — 줄 꼴의 「This silhouette overrides the overall shape of the role costume above」 가 칸 꼴에서 빠졌다, 사용자 2026-11-11 「문구를 수정해야지」) */
      silhouette: "Silhouette: {sil}. This silhouette sets the costume's shape and any material it names; keep its ornaments and rank; the details are free.",   /* 재질 하나로(2026-12-15 지시문 검토 S001 — 비늘 갑옷 의상 + 등나무 실루엣이 한 몸통에 두 재질) */
      /* 의상 디테일 둘(2026-11-29) — 실루엣 줄 뒤, 비면 없다. 디테일이 있으면 실루엣 줄은 짧은 꼬리(「디테일은 자유」 를 빼고 — 낱말 한도 900 안) */
      silhouetteDet: "Silhouette: {sil}. It sets the shape and any material it names; keep ornaments and rank.",
      details: "Costume details: {details}.",
      /* 칸 꼴 노출 줄 고쳐 쓰기 — [옛 글, 새 글]. 표(WORLDS exposureBold)는 줄 꼴(api25)도 쓰므로 그대로 두고 칸 꼴 조립에서만 바꾼다.
         삼국시대 「넓은 소매 · 어깨 갑옷」 ↔ 「맨 어깨와 팔」(감사 S6, 사용자 2026-11-11 「문구를 수정해야지」) */
      exposeFix: { samguk: [["bare shoulders and arms where the outer robe is cut away by design", "bare upper arms above detached wide sleeves (and bare shoulders where no shoulder guard sits)"],
        ["; armor pieces stay on and symmetrical", "; any armor pieces stay on and symmetrical"]] },   /* 세계마다 — 삼국시대만 */
      colours: "Colours: {palette}.",
      frame: " Faction frame: {design}.",
      item: "Signature item: {hold}{form}. She holds it at full scale: one whole object, drawn once, held in front of or beside her body; a long weapon keeps one straight, unbroken shaft with a single head or blade.",
      s4: "4. SCENE",
      worldLine: "World: {world}",
      place: "Place: {scene}",
      mood: "Mood: {mood}",
      pose: "Pose: {pose}.",
      poseDefault: "standing confidently, her body turned slightly while her face looks toward the viewer",
      composition: "Composition: her whole figure from the top of her head or headpiece to both feet inside the frame with clear margins, about four-fifths of the image height; camera at chest height with natural portrait perspective.",
      s5: "5. CONSTRAINTS",
      end: "One figure only — no second character, horse or other creature. {text_rule} No logo, watermark, speech bubble or frame border. {guard}",
      guard: {
        samguk: "Three Kingdoms-era Chinese dress, architecture and materials only.",
        fantasy: "A Western medieval setting and dress only — stone castles, Romanesque or Gothic architecture — with no Chinese architecture, robes or hanzi.",
        mecha: "A far-future setting only — space stations, starships and high-tech structures — with no traditional East-Asian architecture."
      }
    },
    casual: SECTIONS_CASUAL   /* 일상컷 몫 — 위 SECTIONS_CASUAL(2026-11-30 떼어 냄) */
  };

  /* 파일 이름 틀 — IMAGE_RULES.md 3절과 같다 */
  var FILES = {
    world: '{card}_{world}_{style}_f.webp',
    casual: '{card}_{world}_{style}_f_casual{n}.webp'   /* 일상컷은 그 세계 그림을 참고 그림으로 붙인다 — 세계를 탄다 */
  };

  /* ══ 일상컷(트리 버전2) ══ game-atelier 의 GAME_LINES 일상컷 몫에서 왔다(2026-10-30, docs/CASUAL_TREE_V2.md 5절).
     장면(시대·장소·의상·자세·받침·구도·손·소품·다리·시선)은 data/casual-tree.json·casual-tree-v2.json 이 쥐고 lib/casual-tree*.js 가 거른다.
     여기는 그 장면을 영어 줄에 싣는 틀만. 조립은 lib/prompt-sam.js 의 buildCasual.
     game 과 같은 것: 참고 그림을 붙인다 — 그 장수의 세계 그림(삼국시대·중세 판타지·메카 중 하나) 이 사람이 일상에 나온 한 장(사용자 2026-10-30 「일상컷은 참고 이미지가 있어야 돼서 그 화풍을 따라가야 돼」).
     그래서 일상컷은 세계를 타고(파일 이름에 세계), 화풍은 그 세계 그림의 화풍이다. INPUT·CHARACTER·WARDROBE·ANGLE 은 game 의 「첨부 그림의 …」 꼴.
     「그 게임」 자리는 「그 장수의 이야기」 — 일화·물건은 장신구·주변 사물·손에 든 그 물건으로만, 옷의 색·무늬·재단과 갑옷으로는 옮기지 않는다. */
  var CASUAL = {
    input: "INPUT: the attached image is the approved character — her {world_en} card; keep her. Do not reuse earlier conversation images.",
    /* CHARACTER 한 문장. {name_en} 은 설계표에서. 얼굴·머리·몸은 첨부 그대로, 옷만 바꾼다 */
    character: {
      general: "CHARACTER: the same woman as the attached image — the female personification of {name_en} of the Three Kingdoms, seen in her everyday life. Keep her face, eye and hair colors, haircut, skin tone and body proportions; expression and hair motion may change, and her hair may be worn differently only as SCENE's Hair line says. Her Three Kingdoms identity shows ONLY as a small accessory, an object around her, or the object PROP says she holds — never in the outfit's colours, patterns or cut, never as armor, regalia or a costume.",
      /* 게임 코스프레 컷(2026-11-15 — 필수 셋째, data/game-cosplay.json) — 의상 자체가 그 게임 캐릭터를 드러낸다. 그 캐릭터의 코스프레를 입은 그녀이지 그 캐릭터가 아니다 —
         얼굴 · 머리색 · 몸은 첨부 그림 그대로. 위 「Three Kingdoms identity ONLY as a small accessory … never as a costume」 과 부딪쳐 이 컷엔 이 글(게임공방 casualOutputCostume · pkm 포켓몬 코스튬 컷이 본보기) */
      cosplay: "CHARACTER: the same woman as the attached image — the female personification of {name_en} of the Three Kingdoms, off duty in a game cosplay. Keep her face, eye and hair colours, skin tone and body proportions; expression and hair motion may change. In this cut she wears another character's costume: she is herself in that character's cosplay, not that character — her own face, hair colour and body stay exactly as in the attached image."
    },
    /* 시간대 — 계절·날씨 뒤. 비우면 싣지 않는다(사용자 2026-10-30 「일상컷에 시간대」) */
    times: [
      { key: 'morning', ko: '아침', en: 'early morning — low clean light, long soft shadows' },
      { key: 'noon', ko: '한낮', en: 'midday — bright even light' },
      { key: 'golden', ko: '해 질 녘', en: 'golden hour — warm low sun, long shadows' },
      { key: 'dusk', ko: '땅거미', en: 'dusk — blue hour, lights coming on' },
      { key: 'night', ko: '밤', en: 'night — the scene lit by lamps, screens or windows, dark outside' },
      { key: 'neon', ko: '네온 밤', en: 'night under neon and signage light, coloured reflections' },
      { key: 'lamplight', ko: '등불', en: 'warm lamplight or candlelight indoors, the rest in shadow' },
      { key: 'dawn', ko: '새벽', en: 'dawn — the first pale light, cool and quiet, the sky just turning' },
      { key: 'forenoon', ko: '오전', en: 'late morning — clear fresh daylight, soft short shadows' },
      { key: 'overcast', ko: '흐린 낮', en: 'an overcast day — soft, shadowless grey-white light' },
      { key: 'day_indoor', ko: '낮 실내', en: 'daytime indoors — bright, even light filling the room' },
      { key: 'fluorescent', ko: '형광등', en: 'cool white overhead light, flat and bright' }
    ],
    /* 머리 변화 — 첨부 그림의 색·길이는 지키고 매무새만(사용자 2026-10-30) */
    hairs: [
      { key: 'tied', ko: '묶음', en: 'her hair tied up in a loose bun or ponytail — same colour and length as the attached image, a few strands loose' },
      { key: 'down', ko: '풀어 내림', en: 'her hair let down loose over her shoulders — same colour and length as the attached image' },
      { key: 'braid', ko: '땋음', en: 'her hair in a single loose braid over one shoulder — same colour and length as the attached image' },
      { key: 'hat', ko: '모자·후드', en: 'a casual hat, cap or hood that suits the outfit, her hair showing beneath it — same colour and length as the attached image' },
      { key: 'wet', ko: '젖은 머리', en: 'her hair wet and slicked back or dripping — same colour and length as the attached image' },
      { key: 'half_up', ko: '반묶음', en: 'her hair worn half-up, half-down — the top section tied back, the rest falling loose — same colour and length as the attached image' },
      { key: 'messy_bun', ko: '똥머리', en: 'her hair twisted up into a high, loose bun with soft strands falling around her face — same colour and length as the attached image' },
      { key: 'side_tail', ko: '옆으로 묶기', en: 'her hair gathered into a loose low ponytail over one shoulder — same colour and length as the attached image' },
      { key: 'twin_tails', ko: '양갈래', en: 'her hair in two low, loose twin tails — same colour and length as the attached image' },
      { key: 'pinned_up', ko: '핀으로 틀어올림', en: 'her hair twisted up at the back of her head and held with a simple hairpin or clip, a few strands loose — same colour and length as the attached image' },
      { key: 'one_side', ko: '한쪽으로 넘김', en: 'her hair swept over to one side, falling over one shoulder — same colour and length as the attached image' },
      { key: 'tucked', ko: '귀 뒤로 넘김', en: 'her hair tucked neatly behind both ears — same colour and length as the attached image' },
      { key: 'hairband', ko: '머리띠', en: 'a soft hairband pushing her hair back from her face — same colour and length as the attached image' },
      { key: 'sheep_towel', ko: '찜질방 양머리', en: 'her hair tucked up under a small towel rolled into the round sheep-ear head wrap of a Korean jjimjilbang, a few strands loose at her temples — same colour as the attached image' }   /* 2026-12-09 사용자 「머리장식에 찜질방 양머리」 — 찜질방 · 사우나(장소 특징 k_sauna)에서만 */
      /* 2026-11-26 사용자 「일상컷 머리연출도」 — 다섯뿐이라 일상컷 머리가 비슷해 보였다. 묶음 · 땋음 · 반묶음 · 똥머리 · 옆 · 양갈래 · 핀은 긴 머리만(트리 ambience.hair long · short_hairs) */
    ],
    /* 자연광 — 일상컷 공통(2026-11-07 「조명 : 참고 그림 그대로 빼고 > 자연광」 — 얼굴만이던 것을 몸까지, 참고 그림 조명은 넘기지 않는다. 처음: 사용자 2026-11-06 「일상컷에서는 얼굴에도 자연광 느낌을 추가해줄래?」 → 「자연광은 일상컷 공통으로 넣어줘」). 일상컷 STYLE 줄(refLock)은 첨부 그림의 조명을 지키라고 해서,
       예전엔 얼굴만 장면의 빛을 받게 했다(첨부 그림 조명을 얼굴에서만 덮어씀) — 지금은 몸까지. LIGHT: 로 시작 — GPT 구조형(lib/prompt-gpt.js)이 「Light」 칸으로 옮긴다 */
    faceLight: "LIGHT: natural light — she is lit by the same natural light as the scene around her: the scene's own daylight, window light, lamplight or night light falls across her face and body with its real direction and colour temperature, with soft natural shadows under the brows, nose and chin, along the body's curves and on the ground, and gentle bounce light from the surroundings. No studio key light, rim light or flat beauty light; the attached image's lighting is not carried over — only its rendering finish.",
    /* 몸 라인 — 일상컷 공통(사용자 2026-11-07 「허리 라인을 지금보다 얇게, 골반은 지금보다 좀 더 크게, 허벅지는 상단부만 지금보다 약간 굵게」 「일상컷 케릭터에 몸 라인을 강조하는 문구」). BODY LINE: — GPT 구조형이 「Body line」 칸으로 */
    bodyLine: "BODY LINE: her figure is the attached image's, refined toward a slimmer, cinched waist, slightly wider, rounder hips and slightly fuller upper thighs (only the top of the thighs; knees and calves stay slender). The outfit and pose clearly show her body line — the curve from bust to a narrow waist and out over the hips and upper thighs reads at a glance, a graceful hourglass silhouette at realistic human scale.",
    /* 피부 광택 — 일상컷만, 단계로 고른다(사용자 2026-11-06 「그 일상컷 광택효과를 선택 할 수 있게하자. 단계별로」). 안 고르면 화풍 기본(style.json casualSkin — kv_kmmo_23d 는 dewy 와 같은 글).
       SKIN: 로 시작해야 GPT 구조형(lib/prompt-gpt.js)이 「Skin finish」 칸으로 옮긴다 */
    glosses: [
      { key: 'matte', ko: '광택 없음', en: 'SKIN: natural soft matte-satin skin on every bare area, with only subtle natural highlights on the cheekbones and nose bridge, modelled by gentle tonal shading; no glossy sheen, no oily or wet look, and never a plastic, airbrushed doll finish.' },
      { key: 'soft', ko: '은은하게', en: 'SKIN: softly luminous skin on every bare area with a gentle satin sheen — subtle highlights on the cheekbones, nose bridge, lips, collarbones and shoulders, modelled by gentle tonal shading; fresh and natural, never oily, sweaty or wet-looking, and never a plastic, airbrushed doll finish.' },
      { key: 'dewy', ko: '촉촉하게', en: 'SKIN: dewy, moist, softly glowing skin on every bare area — face, shoulders, chest, arms and legs — with a fresh luminous sheen: soft glossy highlights on the cheekbones, nose bridge, lips, collarbones, shoulders and the curves of the body, modelled by gentle tonal shading; healthy and hydrated rather than oily or sweaty, and never a plastic, airbrushed doll finish.' },
      { key: 'glossy', ko: '반짝이게', en: 'SKIN: radiant, glossy, dewy skin on every bare area — face, shoulders, chest, arms and legs — with pronounced luminous highlights on the cheekbones, nose bridge, lips, collarbones, shoulders and the curves of the body, as if a light body oil catches the light, modelled by smooth tonal shading; radiant and healthy rather than sweaty, and never a plastic, airbrushed doll finish.' }
    ],
    /* 옷 색 — 일상컷만(사용자 2026-11-08 「일상컷 생성 옵션에 의상색 관련 다양성은 없었나?」 → 「응 넣어줘」). 색 말이 없는 옷은 모델이 흰색 · 아이보리 · 베이지로 몰렸다.
       고르면 Outfit 줄 끝에 붙는다(GPT 구조형도 그 칸 그대로). 비우면 예전처럼 옷 제 색. 옷 이름에 색 · 무늬가 박힌 것(colorFixed)은 붙이지 않는다 — 메이드 블랙 · 크리스마스 레드 그대로.
       묶음 도구(tools/casual-plan.cjs)는 한 장수의 여섯 장에 서로 다른 갈래를 나눠 준다. 세력색 금지(WARDROBE · OUTPUT)는 그대로 */
    /* 구체 색(shades — 2026-11-16 사용자 「수영복 중에 색이 분홍색으로 지정되어 있는게 있어?」 → 「응 너무 많아」 → 「응 그렇게 진행해줘」). 묶음 글(en)의 「such as A, B, C」 는
       GPT 가 맨 앞 예시를 골랐다(파스텔 → 분홍 · 비비드 → 체리 레드 · 어스톤 → 카멜). 이제 지시문의 {color} 엔 묶음 안 shade 하나의 en(그 색 하나만, 예시 나열 없이)이 들어간다 —
       계획기가 scene.shade 로 정하고(덜 쓴 것 먼저 · 머리색 hue 피함), 없으면 조립부가 hash(카드|세계|번호)로 정한다. 묶음 en 은 생성기 화면의 설명으로만 남는다. hue 는 아래 hues 하나 */
    colors: [
      { key: 'pastel', ko: '파스텔', en: 'a soft pastel palette such as powder pink, baby blue, mint or lavender', shades: [
        { key: 'powder_pink', ko: '파우더 핑크', en: 'soft pastel powder pink', hue: 'pink' }, { key: 'baby_blue', ko: '베이비 블루', en: 'soft pastel baby blue', hue: 'blue' },
        { key: 'mint', ko: '민트', en: 'soft pastel mint green', hue: 'green' }, { key: 'lavender', ko: '라벤더', en: 'soft pastel lavender', hue: 'purple' },
        { key: 'butter', ko: '버터 옐로', en: 'soft pastel butter yellow', hue: 'yellow' }, { key: 'peach', ko: '피치', en: 'soft pastel peach', hue: 'orange' }] },
      { key: 'vivid', ko: '비비드 원색', en: 'one bright, saturated colour such as cherry red, cobalt blue, sunflower yellow or kelly green', shades: [
        { key: 'cherry', ko: '체리 레드', en: 'bright cherry red', hue: 'red' }, { key: 'cobalt', ko: '코발트 블루', en: 'bright cobalt blue', hue: 'blue' },
        { key: 'sunflower', ko: '해바라기 노랑', en: 'bright sunflower yellow', hue: 'yellow' }, { key: 'kelly', ko: '켈리 그린', en: 'bright kelly green', hue: 'green' },
        { key: 'tangerine', ko: '탠저린', en: 'bright tangerine orange', hue: 'orange' }, { key: 'fuchsia', ko: '푸크시아', en: 'bright fuchsia', hue: 'pink' }] },
      { key: 'earth', ko: '어스톤', en: 'warm earth tones such as camel, olive, rust, chocolate or burgundy', shades: [
        { key: 'camel', ko: '카멜', en: 'warm camel', hue: 'brown' }, { key: 'olive', ko: '올리브', en: 'muted olive green', hue: 'green' },
        { key: 'rust', ko: '러스트', en: 'burnt rust orange', hue: 'orange' }, { key: 'chocolate', ko: '초콜릿', en: 'deep chocolate brown', hue: 'brown' },
        { key: 'burgundy', ko: '버건디', en: 'dark burgundy', hue: 'red' }, { key: 'sand', ko: '샌드', en: 'warm sand beige', hue: 'brown' }] },
      { key: 'mono', ko: '모노톤 블랙', en: 'a monochrome palette of black and charcoal with at most one white or grey accent', shades: [
        { key: 'jet', ko: '블랙', en: 'solid jet black', hue: 'black' }, { key: 'charcoal', ko: '차콜', en: 'charcoal grey', hue: 'grey' },
        { key: 'black_white', ko: '블랙 앤 화이트', en: 'black with a single crisp white accent', hue: 'black' }, { key: 'graphite', ko: '그래파이트', en: 'graphite grey with black trim', hue: 'grey' }] },
      { key: 'jewel', ko: '주얼톤', en: 'rich jewel tones such as emerald, sapphire, amethyst or wine red', shades: [
        { key: 'emerald', ko: '에메랄드', en: 'deep emerald green', hue: 'green' }, { key: 'sapphire', ko: '사파이어', en: 'deep sapphire blue', hue: 'blue' },
        { key: 'amethyst', ko: '자수정', en: 'deep amethyst purple', hue: 'purple' }, { key: 'wine', ko: '와인', en: 'deep wine red', hue: 'red' },
        { key: 'teal', ko: '딥 틸', en: 'deep peacock teal', hue: 'teal' }, { key: 'topaz', ko: '토파즈', en: 'deep topaz gold', hue: 'yellow' }] },
      { key: 'denim', ko: '데님 · 인디고', en: 'denim blues and indigo, with white or cream as the only second colour', shades: [
        { key: 'light_wash', ko: '연청', en: 'light-wash denim blue', hue: 'blue' }, { key: 'mid_wash', ko: '중청', en: 'mid-wash denim blue', hue: 'blue' },
        { key: 'indigo', ko: '인디고', en: 'dark indigo denim', hue: 'blue' }, { key: 'denim_white', ko: '데님과 흰색', en: 'denim blue with crisp white', hue: 'blue' },
        { key: 'chambray', ko: '샴브레이', en: 'pale chambray blue', hue: 'blue' }] },
      { key: 'pattern', ko: '무늬', en: 'a clear pattern such as a floral print, bold stripes, gingham or plaid, in two or three cheerful colours', multi: true, shades: [
        { key: 'floral', ko: '꽃무늬', en: 'a small floral print in coral and cream', hue: 'orange' }, { key: 'stripe', ko: '줄무늬', en: 'bold navy-and-white stripes', hue: 'blue' },
        { key: 'gingham', ko: '깅엄', en: 'red-and-white gingham', hue: 'red' }, { key: 'plaid', ko: '체크', en: 'green-and-navy tartan plaid', hue: 'green' },
        { key: 'polka', ko: '물방울', en: 'black-and-white polka dots', hue: 'black' }, { key: 'leaf', ko: '잎무늬', en: 'a tropical leaf print in green and sunny yellow', hue: 'green' },
        { key: 'lilac_stripe', ko: '라일락 줄무늬', en: 'lilac-and-white stripes', hue: 'purple' }] },
      { key: 'neutral', ko: '화이트 · 뉴트럴', en: 'clean neutrals such as white, ivory, oatmeal or soft grey', shades: [
        { key: 'white', ko: '화이트', en: 'crisp white', hue: 'white' }, { key: 'ivory', ko: '아이보리', en: 'warm ivory', hue: 'white' },
        { key: 'oatmeal', ko: '오트밀', en: 'soft oatmeal', hue: 'brown' }, { key: 'soft_grey', ko: '소프트 그레이', en: 'soft dove grey', hue: 'grey' },
        { key: 'stone', ko: '스톤 베이지', en: 'pale stone beige', hue: 'brown' }, { key: 'taupe', ko: '토프', en: 'warm taupe', hue: 'brown' }] },
      /* 2026-11-29 「1~5 다 해줘」 4. 색 — 메탈릭 · 네온 · 더스티 · 딥 다크(어스톤 · 모노톤 · 주얼톤은 이미 있다), 묶음마다 구체 색 여섯 */
      { key: 'metallic', ko: '메탈릭', en: 'a metallic finish such as champagne gold, rose gold, liquid silver or gunmetal', shades: [
        { key: 'champagne_gold', ko: '샴페인 골드', en: 'shimmering champagne-gold metallic', hue: 'yellow' }, { key: 'rose_gold', ko: '로즈 골드', en: 'soft rose-gold metallic', hue: 'pink' },
        { key: 'liquid_silver', ko: '리퀴드 실버', en: 'liquid silver metallic', hue: 'grey' }, { key: 'gunmetal', ko: '건메탈', en: 'dark gunmetal metallic', hue: 'grey' },
        { key: 'bronze_metal', ko: '브론즈', en: 'burnished bronze metallic', hue: 'brown' }, { key: 'copper_metal', ko: '코퍼', en: 'polished copper metallic', hue: 'orange' }] },
      { key: 'neon', ko: '네온 · 형광', en: 'one fluorescent neon colour such as neon lime, hot pink or electric blue', shades: [
        { key: 'neon_lime', ko: '네온 라임', en: 'neon lime green', hue: 'green' }, { key: 'hot_pink', ko: '핫핑크', en: 'hot neon pink', hue: 'pink' },
        { key: 'electric_blue', ko: '일렉트릭 블루', en: 'vivid electric blue', hue: 'blue' }, { key: 'neon_orange', ko: '네온 오렌지', en: 'fluorescent neon orange', hue: 'orange' },
        { key: 'acid_yellow', ko: '애시드 옐로', en: 'acid neon yellow', hue: 'yellow' }, { key: 'ultraviolet', ko: '울트라 바이올렛', en: 'vivid ultraviolet purple', hue: 'purple' }] },
      { key: 'dusty', ko: '더스티 · 뮤트', en: 'soft muted dusty tones such as dusty blue, sage, lilac or clay pink', shades: [
        { key: 'dusty_blue', ko: '더스티 블루', en: 'muted dusty blue', hue: 'blue' }, { key: 'dusty_sage', ko: '더스티 세이지', en: 'dusty grey-sage green', hue: 'green' },
        { key: 'dusty_lilac', ko: '더스티 라일락', en: 'dusty muted lilac', hue: 'purple' }, { key: 'muted_coral', ko: '뮤트 코랄', en: 'soft muted coral', hue: 'orange' },
        { key: 'clay_pink', ko: '클레이 핑크', en: 'soft clay pink', hue: 'pink' }, { key: 'mushroom', ko: '머쉬룸 그레이지', en: 'mushroom greige', hue: 'brown' }] },
      { key: 'deep', ko: '딥 다크', en: 'deep dark tones such as midnight navy, pine green, oxblood or aubergine', shades: [
        { key: 'midnight_navy', ko: '미드나잇 네이비', en: 'deep midnight navy', hue: 'blue' }, { key: 'pine', ko: '파인 그린', en: 'dark pine green', hue: 'green' },
        { key: 'oxblood', ko: '옥스블러드', en: 'deep oxblood red', hue: 'red' }, { key: 'aubergine', ko: '오베르진', en: 'dark aubergine purple', hue: 'purple' },
        { key: 'espresso', ko: '에스프레소', en: 'dark espresso brown', hue: 'brown' }, { key: 'ink_teal', ko: '잉크 틸', en: 'deep ink teal', hue: 'teal' }] },
      /* 여러 색 조합(2026-12-07 사용자 「일상컷에 단색 의상이 많은데 이걸 여러 색상을 조합하는 것도 검토해줘」 → 「응 진행해줘」) — 투톤 · 톤온톤 · 포인트 · 컬러 블록(+ 위 무늬).
         multi — 여러 색 묶음(무늬도 — 계획기 colorize 가 한 묶음 안 여러 색 · 단색을 반반으로). line — 이 묶음일 때 colorLine 대신 Outfit 줄 끝 글({color} = shade en).
         shade 의 hue 는 대표(첫 색) 갈래, hues 는 든 색 갈래 전부 — 머리색 피하기 · 묶음 안 같은 hue 피하기가 hues 로 본다(없으면 [hue]) */
      { key: 'twotone', ko: '투톤 대비', en: 'two clearly contrasting colours such as navy and crisp white, black and camel, or cherry red and cream', multi: true,
        line: ' — in two clearly contrasting colours, {color}, each on its own piece or panel; both colours read clearly at first glance', shades: [
        { key: 'navy_white', ko: '네이비 · 화이트', en: 'navy blue and crisp white', hue: 'blue', hues: ['blue', 'white'] }, { key: 'black_camel', ko: '블랙 · 카멜', en: 'black and warm camel', hue: 'black', hues: ['black', 'brown'] },
        { key: 'red_cream', ko: '체리 레드 · 크림', en: 'cherry red and cream', hue: 'red', hues: ['red', 'white'] }, { key: 'green_ivory', ko: '포레스트 그린 · 아이보리', en: 'forest green and ivory', hue: 'green', hues: ['green', 'white'] },
        { key: 'cobalt_lemon', ko: '코발트 · 레몬', en: 'cobalt blue and lemon yellow', hue: 'blue', hues: ['blue', 'yellow'] }, { key: 'choc_pink', ko: '초콜릿 · 파우더 핑크', en: 'chocolate brown and powder pink', hue: 'brown', hues: ['brown', 'pink'] },
        { key: 'charcoal_mustard', ko: '차콜 · 머스터드', en: 'charcoal grey and mustard yellow', hue: 'grey', hues: ['grey', 'yellow'] }, { key: 'burgundy_blush', ko: '버건디 · 블러시', en: 'burgundy and blush pink', hue: 'red', hues: ['red', 'pink'] }] },
      { key: 'tonal', ko: '톤온톤', en: 'layered tones of one colour, light to dark, such as sage, olive and pine greens', multi: true,
        line: ' — in {color}, lighter and darker shades of one colour on different pieces; the tonal layering reads clearly at first glance', shades: [
        { key: 'tonal_green', ko: '그린 톤온톤', en: 'layered greens — sage, olive and deep pine', hue: 'green', hues: ['green'] }, { key: 'tonal_blue', ko: '블루 톤온톤', en: 'layered blues — sky, cornflower and navy', hue: 'blue', hues: ['blue'] },
        { key: 'tonal_pink', ko: '핑크 톤온톤', en: 'layered pinks — blush, rose and deep berry', hue: 'pink', hues: ['pink'] }, { key: 'tonal_brown', ko: '브라운 톤온톤', en: 'layered browns — sand, camel and chocolate', hue: 'brown', hues: ['brown'] },
        { key: 'tonal_purple', ko: '퍼플 톤온톤', en: 'layered purples — lilac, lavender and plum', hue: 'purple', hues: ['purple'] }, { key: 'tonal_grey', ko: '그레이 톤온톤', en: 'layered greys — dove, slate and charcoal', hue: 'grey', hues: ['grey'] }] },
      { key: 'pop', ko: '뉴트럴 + 포인트', en: 'a neutral base with one bright accent piece, such as crisp white with a cherry-red piece', multi: true,
        line: ' — {color}; the single accent piece stands out clearly at first glance', shades: [
        { key: 'white_red', ko: '화이트 + 레드 포인트', en: 'mostly crisp white with one bright cherry-red piece or trim', hue: 'white', hues: ['white', 'red'] }, { key: 'black_cobalt', ko: '블랙 + 코발트 포인트', en: 'mostly black with one cobalt-blue piece or trim', hue: 'black', hues: ['black', 'blue'] },
        { key: 'oat_emerald', ko: '오트밀 + 에메랄드 포인트', en: 'mostly oatmeal beige with one emerald-green piece or trim', hue: 'brown', hues: ['brown', 'green'] }, { key: 'grey_pink', ko: '그레이 + 핫핑크 포인트', en: 'mostly dove grey with one hot-pink piece or trim', hue: 'grey', hues: ['grey', 'pink'] },
        { key: 'navy_yellow', ko: '네이비 + 옐로 포인트', en: 'mostly navy with one sunflower-yellow piece or trim', hue: 'blue', hues: ['blue', 'yellow'] }, { key: 'camel_burgundy', ko: '카멜 + 버건디 포인트', en: 'mostly camel with one burgundy piece or trim', hue: 'brown', hues: ['brown', 'red'] },
        { key: 'ivory_teal', ko: '아이보리 + 틸 포인트', en: 'mostly ivory with one deep-teal piece or trim', hue: 'white', hues: ['white', 'teal'] }] },
      { key: 'block', ko: '컬러 블록', en: 'bold colour-blocking in three colours such as tangerine, teal and white', multi: true,
        line: ' — colour-blocked in {color}, bold separate panels of each; every colour reads clearly at first glance', shades: [
        { key: 'block_tangerine', ko: '탠저린 · 틸 · 화이트', en: 'tangerine, teal and white', hue: 'orange', hues: ['orange', 'teal', 'white'] }, { key: 'block_fuchsia', ko: '푸크시아 · 코발트 · 레몬', en: 'fuchsia, cobalt and lemon yellow', hue: 'pink', hues: ['pink', 'blue', 'yellow'] },
        { key: 'block_red', ko: '레드 · 네이비 · 화이트', en: 'red, navy and white', hue: 'red', hues: ['red', 'blue', 'white'] }, { key: 'block_mustard', ko: '머스터드 · 러스트 · 크림', en: 'mustard, rust and cream', hue: 'yellow', hues: ['yellow', 'orange', 'white'] },
        { key: 'block_mint', ko: '민트 · 라일락 · 버터', en: 'mint, lilac and butter yellow', hue: 'green', hues: ['green', 'purple', 'yellow'] }] }
    ],
    /* 색상 갈래(hue)와 머리색 읽기(2026-11-16) — 머리색 영어 글(look-spec VOCAB_EN.hair_color, 그 세계 값)에서 위에서부터 처음 걸린 갈래. 못 읽으면 피하지 않는다.
       분홍 머리에 분홍 옷이 되지 않게 계획기 · 조립부가 그 갈래의 shade 를 피한다(다 피해서 남는 게 없으면 피하지 않는다) */
    hues: ['pink', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'brown', 'black', 'white', 'grey'],
    hueRx: [
      ['pink', '\\b(pink|rose|magenta|fuchsia|cherry-blossom|blush|peach-pink)\\b'],
      ['red', '\\b(red|crimson|scarlet|wine|burgundy|ruby|cinnabar|blood)\\b'],
      ['orange', '\\b(orange|copper|rust|amber|coral|ember|tangerine|terracotta)\\b'],
      ['yellow', '\\b(yellow|gold|golden|blonde|honey|lemon|sulfur|wheat)\\b'],
      ['green', '\\b(green|emerald|jade|mint|olive|lime|chartreuse|verdigris)\\b'],
      ['teal', '\\b(teal|aqua|cyan|turquoise)\\b'],
      ['blue', '\\b(blue|azure|navy|cobalt|sapphire|indigo|sky)\\b'],
      ['purple', '\\b(purple|violet|lavender|lilac|plum|amethyst|mauve)\\b'],
      ['brown', '\\b(brown|chestnut|auburn|caramel|bronze|cedar|chocolate|brass)\\b'],
      ['black', '\\b(black|jet|ink|soot|obsidian|onyx|kohl)\\b'],
      ['white', '\\b(white|platinum|ivory|cream|pearl|snow|silver-white)\\b'],
      ['grey', '\\b(grey|gray|silver|ash|steel|iron|pewter|lead|slate)\\b']
    ],
    colorLine: ' — in {color}; the outfit colour reads clearly at first glance',
    colorFixed: '\\b(?:black|white|red|green|denim|cream|navy|pink|blue|grey|gray|pastel|crimson|scarlet|ivory|beige|floral|striped|stripes|plaid|gingham|leopard|camo|camouflage|tartan|polka)\\b',
    /* 데니어(실 굵기) — 일상컷 옷의 비침, 노출 단계(skin_exposure)와 따로(사용자 2026-11-08 「데니어 설정값 넣어서 랜덤하게 설정될 수 있게 해줘. 기존 노출설정값 과는 별개로」).
       오프숄더 니트 25데니어 시험(장료)에서 니트가 은은히 비쳤고, 가죽 일상 시험(조운)에서 25데니어 이너는 가슴까지 비쳐 — 상의는 40데니어부터, 가슴은 늘 불투명 안감, 타이츠 · 스타킹만 25데니어까지.
       맞는 옷(denierFit — 니트 · 얇은 천 상의 · 타이츠 · 가죽 옷의 이너)에만 Outfit 줄 끝에 붙는다. 수영복 · 란제리는 붙이지 않는다(denierSkip). 비우면 예전처럼 옷 그대로 */
    deniers: [
      { key: 'd40', ko: '40데니어 — 얇게 비침', top: 40, legs: 25 },
      { key: 'd60', ko: '60데니어 — 은은히 비침', top: 60, legs: 40 },
      { key: 'd80', ko: '80데니어 — 살짝 비침', top: 80, legs: 60 }
    ],
    denierLine: '; fabric weight — its knit or thin-fabric pieces (a top, an inner top or a knit dress) are {top}-denier yarn, semi-sheer so her skin tone and body line show softly through, with a fully opaque lining over the bust and the hips; any tights or stockings are sheer {legs}-denier nylon; shorts, skirts, leather, denim and other heavy materials stay opaque',
    denierFit: '\\b(?:knit|knitted|sweater|cardigan|jumper|pullover|tights|stockings?|pantyhose|leggings|mesh|chiffon|tulle|jersey|ribbed|tee|t-shirt|tank top|camisole|cami|blouse|leather)\\b',
    denierSkip: '\\b(?:bikini|swimsuit|swimwear|swim|lingerie|bralette|bra|corset|garter|negligee|babydoll)\\b',
    /* 상황 노출(2026-11-09 사용자 「1번 … 필수갈래에 넣어줘」) — 옷 갈래가 아니라 어떤 옷에든 얹는 순간 하나. 평범한 옷도 노출이 오른다.
       묶음 도구는 여섯 장 중 한 장(노출 갈래 · 세계 안 갈래와 다른 컷)에 꼭 하나를 준다. 맞는 옷(fit, skip)에만 Outfit 줄 끝에 붙는다.
       「옷 갈아입는 중」 같은 것은 필터에 잘 걸려 넣지 않는다. 젖어도 천은 불투명 */
    situations: [
      { key: 'wet', ko: '젖은 옷 — 비 · 물 튐', en: 'a sudden rain shower or a splash of water has just soaked her clothes — the damp fabric clings to her body line and darkens in patches, a few wet strands of hair stick to her neck and cheek; the fabric stays opaque',
        enIn: 'a splash of water has just soaked her clothes — the damp fabric clings to her body line and darkens in patches, a few wet strands of hair stick to her neck and cheek; the fabric stays opaque',   /* 실내(장소 특징 indoor) — 비가 아니라 물 튐(2026-11-13) */
        fit: '.', skip: '\\b(?:bikini|swimsuit|swimwear|swim|monokini|towel|bathrobe|sauna|onsen|jjimjilbang)\\b' },
      { key: 'wind', ko: '바람에 날림', en: 'a strong gust of wind catches her clothes — the hem and every loose piece of fabric lift and flutter, pressing tight against her body line on the windward side, her hair blown to one side',
        fit: '\\b(?:skirt|miniskirt|dress|gown|shirt|blouse|robe|coat|trench|cardigan|cape|cloak|scarf|shawl|hanfu|kimono|yukata|qipao|hanbok|chiffon|tulle|slip|kaftan|sarong|pareo|wrap|drape|draped|chiton|peplos|veil|sash|flowing|wide-leg|culottes)\\b', skip: '', not_has: ['indoor'] },
      { key: 'undone', front: true, ko: '반쯤 푼 차림', en: 'she wears her top half undone — the zip or the top buttons open much lower than usual, so the neckline falls open over her collarbones and the inner curve of her chest, the loose edges slipping apart',
        fit: '\\b(?:shirt|blouse|jacket|zip|zipped|zip-up|hoodie|jumpsuit|catsuit|cardigan|buttons?|button-up|button-down|coat|blazer|track|tracksuit|overalls|parka|bomber|vest|waistcoat|uniform|leather jacket|flight suit|robe)\\b', skip: '\\b(?:bikini|swimsuit|lingerie|bralette)\\b' },
      { key: 'strap', ko: '흘러내린 어깨끈', en: 'one strap — or one side of the neckline — has slipped down off her shoulder, baring that whole shoulder and the top of her arm; she leaves it as it is',
        fit: '\\b(?:straps?|strappy|cami|camisole|slip|tank|dress|sundress|gown|off-shoulder|sweater|knit|jumper|tee|t-shirt|top|crop|bra|bralette|bodysuit|leotard|chemise|nightgown|nightdress|negligee|babydoll|corset|bustier|halter|blouse)\\b', skip: '' },
      /* 2026-11-13 — 상황이 넷뿐이라 묶음마다 같은 넷이 돌았다(사용자 「그게 종류가 적은걸로 알아」). 옷 상태만 말하고 팔 동작은 말하지 않는다(손 줄과 부딪힌다). 조건은 lib/casual-tree-v2.js situOk */
      { key: 'knot', front: true, frames: ['waist_up', 'three_quarter', 'full_body', 'environmental'], ko: '밑단을 묶어 올림', en: 'she has knotted the hem of her top up under her bust to keep it out of the way, baring her midriff and waist',
        fit: '\\b(?:shirt|tee|t-shirt|blouse|top|tank|sweater|knit|jumper|jersey|hoodie|flannel)\\b', skip: '\\b(?:bikini|swimsuit|swimwear|lingerie|bralette|dress|gown|bodysuit|leotard|corset|bustier|crop|cropped|knotted|bandeau)\\b' },
      { key: 'waist_tied', frames: ['waist_up', 'three_quarter', 'full_body', 'environmental'], ko: '겉옷을 허리에 묶음', en: 'she has slipped her outer layer off and tied it around her waist by its sleeves, leaving only the fitted inner top over her bare shoulders and arms',
        fit: '\\b(?:jacket|hoodie|cardigan|blazer|coverall|jumpsuit|flannel|overshirt|bomber|track|tracksuit|windbreaker)\\b', skip: '\\b(?:bikini|swimsuit|swimwear|lingerie)\\b' },
      { key: 'sweat', ko: '더위에 밴 땀', en: 'the heat of the place has left a fine sheen on her skin, her top clinging lightly at the collar and the small of her back, a few damp strands at her temples; the fabric stays opaque',
        fit: '.', skip: '\\b(?:towel|bathrobe|coat|parka|fur)\\b', groups: ['spa', 'sports'], place_rx: 'furnace|kiln|sauna|oven|forge|desert|dune|greenhouse|kitchen|galley|gym|hot spring|steam|boiler|stove|jungle|oasis|ranch|summer|saltpan|salt pan|dance' },
      { key: 'sheer_light', ko: '역광에 비친 실루엣', en: 'strong light from behind passes through the thin outer fabric, so the outline of her figure shows as a soft silhouette inside it; the inner layer stays fully opaque',
        fit: '\\b(?:dress|sundress|skirt|shirt|blouse|robe|chiffon|slip|kaftan|linen|tunic|gown|hanfu|drape|draped|chiton|sarong|pareo|nightgown|negligee|yukata)\\b', skip: '\\b(?:leather|denim|bikini|swimsuit|swimwear|latex|vinyl|armou?r)\\b', needs_any: ['window', 'sky'], not_has: ['night'] },
      { key: 'slit', ko: '움직임에 벌어진 트임', en: 'the slit or wrap of her skirt has fallen open along one thigh with her movement, baring that leg up to the hip line; the fabric stays in place',
        fit: '\\b(?:slit|wrap|wrapped|qipao|cheongsam|kimono|yukata|sarong|pareo|robe|hanfu|gown|kaftan|side-tie)\\b', skip: '\\b(?:bikini|swimsuit|trousers|pants|jeans|shorts)\\b',
        postures: ['walk', 'step_up', 'sit_chair', 'sit_edge', 'sit_sideways', 'half_kneel', 'kneel'], frames: ['three_quarter', 'full_body', 'environmental'] },
      /* 일하다 풀어지는 순간(2026-11-13 사용자 「옷에 맞더라도 조금은 보이게」) */
      { key: 'sleeves_up', front: true, ko: '소매를 걷고 단추 하나를 풂', en: 'mid-task she has pushed her sleeves up above the elbows and opened one more button at the collar, baring her forearms and collarbones',
        fit: '\\b(?:shirt|blouse|coat|jacket|uniform|coverall|jumpsuit|robe|cardigan|overshirt|lab coat)\\b', skip: '\\b(?:bikini|swimsuit|swimwear|lingerie|bralette|sleeveless|strapless|bandeau)\\b' },
      { key: 'tie_loose', front: true, ko: '넥타이 · 스카프를 풀어 내림', en: 'she has pulled her tie or neck scarf loose and let it hang open, the collar unfastened over her collarbones',
        fit: '\\b(?:tie|necktie|scarf|neckerchief|bow tie|ribbon tie|uniform|suit|blazer)\\b', skip: '\\b(?:bikini|swimsuit|swimwear|lingerie)\\b' },
      /* 장소에서 생기는 순간(2026-11-23 일상컷 장소 보충) — place_rx 로 그 장소에서만. 옷 상태만 말하고 팔 동작은 말하지 않는다 */
      { key: 'splash', ko: '물보라를 뒤집어씀(워터파크)', en: 'a wave or a burst of spray from the slide has just broken over her — water streams down her skin and drips from her hair and chin, droplets glittering, the fabric slick and clinging to her body line; the fabric stays opaque',
        fit: '.', skip: '\\b(?:towel|bathrobe|coat|parka|fur)\\b', place_rx: 'water park|wave pool|water slide' },
      { key: 'snow_flurry', front: true, ko: '눈발 속에 반쯤 연 지퍼', en: 'snow flurries swirl around her after a fast run — flakes caught in her hair and lashes, cheeks flushed, and her front zip has come down halfway to cool off, the collar falling open over the fitted layer beneath',
        fit: '\\b(?:jacket|ski|parka|coat|suit|zip|zip-up|hoodie|anorak|puffer|sweater)\\b', skip: '\\b(?:bikini|swimsuit|swimwear|lingerie)\\b', not_has: ['indoor'], place_rx: 'ski slope|snowy|sledding|snow dome' },
      { key: 'ride_wind', ko: '놀이기구가 일으킨 바람', en: 'the rush of air from a ride sweeping past right behind her whips her hair back and presses her clothes flat against her body line, the hem and every loose piece of fabric fluttering hard',
        fit: '\\b(?:skirt|miniskirt|dress|gown|shirt|blouse|robe|coat|cardigan|cape|scarf|chiffon|tulle|slip|kaftan|sarong|pareo|wrap|flowing|wide-leg|culottes)\\b', skip: '', not_has: ['indoor'], place_rx: 'roller coaster|carousel|amusement park|fairground|water slide|chairlift' },
      { key: 'cheer_spray', ko: '응원석 물세례', en: 'a summer cheering spray fired over the stands has caught her — her top darkened in damp patches and clinging to her body line, droplets beading on her collarbones and arms; the fabric stays opaque',
        fit: '.', skip: '\\b(?:bikini|swimsuit|swimwear|swim|monokini|towel|bathrobe|coat|parka|fur)\\b', needs_any: ['sky'], place_rx: 'stadium|stands of' },
      { key: 'dryer_gust', front: true, ko: '드라이어 바람', en: 'the warm blast of a hair dryer lifts her hair in a loose cloud and flutters her loose neckline open over her collarbones',
        fit: '\\b(?:shirt|blouse|robe|gown|cape|slip|dress|camisole|cami|wrap|kimono|top|tee|knit|sweater)\\b', skip: '', place_rx: 'hair salon|changing room|dressing room|dressing chamber|grooming suite' }
    ],
    situLine: '; right now — {en}',
    /* 팔레트·시각 언어는 장신구 힌트로만. 피부·머리·눈은 첨부 그림의 그 사람 */
    design: "DESIGN (accessory hints only): her legend — {traits} — may inform at most one small accessory, a hair ornament or an object beside her, in its palette ({palette}). The clothes keep the chosen outfit's own colours; her skin, hair and eyes stay as in the attached image.",
    /* 2026-11-01 — 「soft full cheeks · soft smile」 을 뺐다(얼굴을 하나로 만들었다). 얼굴 · 나이는 첨부 그림의 그 사람, 표정은 SCENE 의 것 */
    age: "AGE: the same adult woman as in the attached image — keep her own face shape, cheekbones, eye proportions and skin tone exactly; minimal facial lines (no nasolabial folds, crow's feet, under-eye bags or cheek creases). Keep her face soft, feminine and attractive in every framing — never elongated, gaunt, mannish or heavy-jawed, even in close-ups, profiles or low angles.",
    output: "OUTPUT: one standalone off-duty scene of her in the outfit chosen in SCENE; her legend shows only through accessories and objects around her — never in the outfit's colours, patterns or cut, never as armor, regalia or a costume. Everything else follows SCENE (chosen).",
    /* 게임 코스프레 컷(2026-11-15) — OUTPUT · WARDROBE 를 이 글로. 전설 · 세력 색을 옷에 넣지 말라는 줄(output · wardrobe · DESIGN · 무기 장신구)이 이 컷과 부딪쳐 뺀다.
       의상 색 고르기 · 상황 얹기는 이 컷에 안 한다(pkm 포켓몬 코스튬처럼). 무기는 소품으로도 들지 않는다 */
    outputCosplay: "OUTPUT: one standalone off-duty scene of her wearing the game cosplay chosen in SCENE — a daring adult cosplay of the video game character named there, as worn to a cosplay event, an arcade night or a photo shoot. In this cut the outfit itself shows that game character: its recognisable colours, shapes and parts. Everything else follows SCENE (chosen).",
    wardrobeCosplay: "WARDROBE: change her clothes completely into the cosplay SCENE describes. From the attached image take only her face, hair colour and body — not its garment, armor, regalia, ornaments, mecha plates or background, and none of her Three Kingdoms colours or emblems. The costume must read at first glance as that game character's look, rebuilt as a glamorous adult outfit in the cut SCENE names; she is a real woman in a cosplay, not the character — never the character's face, body or creature shape, no logo or readable text, and no weapon or prop weapon in her hands.",
    /* 상징 소품 줄(2026-12-01 사용자 「그래 그렇게 해줘」 — 시라누이 마이 · 블루 메리를 재단 뒤에 못 알아봤다) — 모든 코스프레 컷(게임 · 애니 · 만화, 주인공 하나 게임도)의 Outfit 줄 바로 뒤. 무기는 손에 들지 않는 규칙 그대로 */
    cosplaySignature: "COSPLAY SIGNATURE: whatever the cut, keep {character}'s most recognisable signature item or detail clearly visible — the prop, accessory, emblem or colour block fans know the character by — so the cosplay reads as that character at first glance; a signature weapon appears only as a small charm or emblem, never held.",
    frame: "FRAME: {frame} image. Compose the image for this frame; COMPOSITION in SCENE sets how much of her shows.",
    crop: "CROP: {edge}. This crop wins over every other line: details apply only to the part that shows, and the outfit reads through its visible neckline, straps, fabric and colour. Never widen the framing to show a hidden support, hand or leg; a limb crossing the edge runs naturally on past it, never cut off or fading out inside the image.",
    /* 시대 셋 — 열쇠는 트리 표 eras[].key(now · nation · fantasy — 원소의 「쓰임의 현장」 은 뺐다). 표에 다른 시대가 있으면 그 시대의 en 으로 eraOther */
    era: {
      now: "ERA: the present-day real world — today's clothing, hair, devices and interiors; an ordinary woman of today, nothing of her legend in her clothes.",
      nation: "WORLD: this scene happens inside her own world — the world of the attached image — as if she simply lives there: {world}. Its architecture, props, light and weather show the world; no second character, no readable text other than {chars}. Her clothes stay the everyday outfit SCENE describes, not regalia or armor.",
      fantasy: "SETTING: a stylised stage, editorial or fantasy set, not bound to a real year — still one real adult woman in a believable space."
    },
    eraOther: "ERA: {en}.",
    /* 세계 결 — 장소 특징 열쇠마다 세계 줄 끝에 붙는 한 줄(prompt-sam worldFlavor, 2026-11-26 무협) */
    worldFlavor: {
      wuxia: "This corner of her world is the jianghu of wuxia legend — the wandering martial world of misty peaks, bamboo seas, roadside inns and moonlit rooftops, where masters cross treetops and water with lightness skill and inner qi stirs the air around them; the mood is wuxia romance and quiet mastery, not a battlefield."
    },
    worldPlace: "the place named in WORLD",
    screens: "SCREENS: any monitor, screen, poster or sign shows only abstract colored light, simple shapes or blank art — no readable text or numbers, no logo.",
    /* 세계컷 색(2026-12-14 사용자 「응 순서대로 진행해줘」 — 검토 1번: 삼국시대 세계 안에 네온 라임 칵테일 드레스. 원소 · 도시 · 신수의 worldCut colour 를 옮김) — 계획기(tools/casual-plan.cjs worldize)가
       한 세계 묶음의 장면 컷 셋에 scene.wcol 을 적으면 조립(lib/prompt-sam.js casualDetailsV2)이 Outfit 줄 바로 뒤에 한 줄. 그 컷은 옷 색 묶음 · shade · 무늬 대신 고른 세계컷 옷의 색 조합.
       colour — 고른 세계컷이 우리 1안 · 2안이면 그 안의 갑옷색 글({palette} = paletteText), colourFree — GPT 설계(refFree). long — 긴 꼴은 WARDROBE 뒤에 한 줄(위 DESIGN · WARDROBE 의 「옷에 세력색 금지」 의 예외) */
    worldCut: {
      colour: "World colours: this everyday outfit takes the colour combination of her outfit in the attached image — {palette}: its first, base colour as the outfit's main colour, the other colours on the secondary pieces and any metal or accent only as small accents. It stays an everyday outfit in those colours, not the costume.",
      colourFree: "World colours: this everyday outfit takes the same colour combination as her outfit in the attached image — its base colour as the outfit's main colour, its other colours on the secondary pieces and its metal or accent only as small accents. It stays an everyday outfit in those colours, not the costume.",
      long: "WORLD CUT: SCENE's World colours line is the one exception to the rules above that keep the attached image's palette out of the clothes — follow it exactly, on the everyday outfit SCENE names; the attached image's garment, armor, regalia, ornaments and mecha plates still stay behind, and the outfit is never restyled into armor, robes or regalia."
    },
    wardrobe: "WARDROBE: change her clothes completely. From the attached image take only her face, hair and body — not its garment, armor, regalia, ornaments, mecha plates or background. Dress her exactly as SCENE describes; that outfit must read at first glance, keeping its own recognisable colours and parts. Do not carry the attached image's palette, patterns or trim into the outfit; her Three Kingdoms identity belongs in accessories and props, never in the clothes — never restyle the chosen outfit into her faction's palette, armor, robes or regalia.",
    /* 가까운 컷의 옷 줄 — 「옷이 한눈에, 알아볼 부분이 다」 가 크롭 밖 치마·드레스 자락까지 불렀다(game 조조전 일상, 2026-10-29) */
    wardrobeClose: "WARDROBE: change her clothes completely. From the attached image take only her face, hair and body — not its garment, armor, regalia, ornaments, mecha plates or background. Dress her exactly as SCENE describes; the part of that outfit inside the crop must read at first glance in its own colours. Do not carry the attached image's palette, patterns or trim into the outfit; her Three Kingdoms identity belongs in accessories and props, never in the clothes — never restyle the chosen outfit into her faction's palette, armor, robes or regalia.",
    angle: "ANGLE: the attached image fixes who she is, not how she is posed or shot. Do not copy its head angle, head tilt, gaze direction, face size in frame, camera height or crop — turn her head, set her gaze and place the camera exactly as SCENE describes, and let her face read naturally from that new angle (profile, three-quarter, looking down or away), with her features staying the same. No default card pose, no default front-facing portrait.",
    /* 돌아보기 — 등이 카메라 쪽이고 고개를 어깨 너머로 돌렸을 때만. 눈이 어디를 보는지는 GAZE 줄이 정한다 */
    lookBack: "LOOK-BACK: her back is toward the camera and her head turns at most a quarter turn over one shoulder — the face shows in profile or three-quarter view, never full-front on a back-facing torso. Her chin sits just above the near shoulder, the far eye and cheek may be partly hidden, the side of the neck shows the turn and the shoulder line continues behind the head. Where her eyes go follows GAZE.",
    /* 붐비는 장소(레드카펫·입장 줄·관중석)는 작고 흐린 배경 인물을 허용한다(game 사용자 2026-10-29) */
    /* 배경 인물(2026-11-26 — 작고 흐린 「스티커」 처럼 따로 놀았다): 같은 바닥 · 거리만큼의 크기 · 같은 빛과 화풍 · 제 할 일, 카메라를 보거나 그녀 옆에 줄 서지 않게, 조용한 곳엔 아무도 */
    figure: "ONE MAIN FIGURE: she is the only character in focus. Where the place is busy, a few adult background people may share the scene — same ground, light and style, sized for their distance, busy with their own activity, never facing the camera or posing beside her; quiet or private places stay empty. No logo, no watermark, no speech bubble, no frame border. No readable text or numbers.",
    /* 동물(2026-11-23 사용자 — 몸에 붙어 나와 막아 두던 것을 장소로 연다). 돌봄 장소(트리 묶음 companion — 말 손질 · 고양이 · 강아지 …)는 한 사람 + 동물 한 마리(세계 그림의 말 금지와 따로),
       동물원 · 수족관 · 동물 카페 · 연못(animals)은 배경에만, 나머지 장소는 동물 없음. 짧은 판 · 칸 꼴은 끝 줄의 「One figure in focus」 를 companion 으로 바꾼다(lib/prompt-sam.js creatureEnd) */
    figureCompanion: "ONE MAIN FIGURE: she is the only person in focus, with exactly one animal companion as SCENE describes — a separate animal at its own natural scale, its body never merged with hers, not a second human and not dressed like her; no other animals. Where the place is busy, a few adult background people may share the scene — same ground, light and style, sized for their distance, busy with their own activity, never facing the camera or posing beside her; quiet or private places stay empty. No logo, no watermark, no speech bubble, no frame border. No readable text or numbers.",
    /* 사건 컷(2026-11-29 — 포켓몬공방에서 옮겼다, 사용자 「다른 공방에도 적용해줘」. 그쪽 「일상컷 구분을 엄청 많이 해놨는데도 겹치는 느낌이 많은 원인이 무엇일까 … 특별한 상황에 대한 설정이 없는것 같아」) —
       계획 컷의 event(표 data/casual-tree-v2.json events · event_templates): SCENE 의 자세 · 받침 · 손 · 소품 · 다리 · 시선 · 돌아보기 줄 대신 EVENT · ACTION · 사건 시선 줄(몸은 사건이 정한다),
       넓은 컷이면 인물은 화면의 삼분의 일까지, 표정은 분명하게(약하게만 주면 첨부 그림의 웃는 얼굴로 돌아갔다 — 포켓몬공방 API 시험), 사건에 world(주변의 반응)가 있으면 ONE MAIN FIGURE 줄이 figureEvent(짧은 판 · 칸 꼴은 eventAround 한 줄) */
    eventLine: "EVENT — the picture is about this instant, caught mid-way: {event}.",
    eventAction: "ACTION: she is caught in the middle of the event, not posing for anyone — her whole body, both hands and her gaze do what the event needs; one clear, readable action. She does not look at or play to the camera unless the event makes her; no display stance — no wide-planted legs, cocked hip or arched back held for the viewer — her legs and weight move with the event, mid-step, braced, leaning or off balance. Her face shows what the event makes her feel.",
    /* 가까운 컷(가슴 위 · 허리 위 · 얼굴 클로즈업)의 사건 — 다리 · 무게 · 발 말 없이(2026-11-30 사건 컷 거리 섞기 — 화면 밖 다리를 말하면 컷이 넓어진다) */
    eventActionClose: "ACTION: she is caught in the middle of the event, not posing for anyone — her hands, shoulders and gaze do what the event needs; one clear, readable action, with its cause in the frame beside her. She does not look at or play to the camera unless the event makes her. Her face shows what the event makes her feel.",
    eventGaze: "GAZE: her eyes are on whatever the event is about — what she reaches for, looks up at, catches or reacts to — never on the viewer; her face turns with them.",
    eventWide: "she takes up no more than about a third of the frame, so the event and the place read first",
    eventExpr: " Show it clearly — the feeling of the event reads at once in her brows, eyes and mouth; her face shape and features stay exactly as in the attached image.",
    figureEvent: "ONE MAIN FIGURE: she is the only character in focus; the people around her belong to the same event and react to it — {world} — same ground, light and style, sized for their distance, never posing beside her or facing the camera. No logo, no watermark, no speech bubble, no frame border. No readable text or numbers.",
    eventAround: "Around her: {world} — they belong to the same event, never posing beside her or facing the camera.",
    creatures: {
      none: "Any animal or creature that belongs to the place stays separate from her at its own natural scale — never touching, held by or merged with her body.",   /* 2026-11-26 사용자 「동물,다른 생물 없음은 규칙 이제 없애도 될 거 같은데. 배경속 인물들도 보면 메인 인물이랑 컷에서 잘 안어울리게 배치되서 그림이 어색해.」 — 「없음」 금지를 풀고 몸에 붙지 않게만 */
      background: "Animals of this place appear only in the background — behind glass, fences or at a distance, at natural scale, never touching or merged with her.",
      companion: "One woman in focus with exactly one animal companion as the scene describes — a separate animal at its own natural scale, its body never merged with hers, not a second human; no other animals."
    },
    anatomy: "ANATOMY: natural adult proportions, about 7.5 heads tall — height from the legs, never a smaller head or a longer neck. The neck is a natural length and the head sits close to the shoulders. No body-part enlargement, no extra limbs.",
    /* 가까운 컷의 몸 줄 — 「7.5 등신·키는 다리에서」 가 전신을 부른다(game 스파2 일상, 2026-10-29) */
    anatomyClose: "ANATOMY: natural adult proportions, never a smaller head or a longer neck. The neck is a natural length and the head sits close to the shoulders. No body-part enlargement, no extra limbs.",
    /* 체형마다 일상컷에 더하는 몸 줄 — 일상컷은 체형 글 없이 첨부 그림의 몸 비율을 따르므로, 갑옷에 가린 몸매를 여기서 잇는다.
       lean_toned(슬림 근육형): 사용자 2026-11-12 「일상컷에 은은한 왕자 복근 지시써서 만들어줘」 → 「11자 말고 식스팩쪽으로」 → 「응 식스팩 줄로 정식으로 넣어줘」(축융 메카 일상 2.6 시험).
       배를 덮는 옷이면 덮은 채로 — 이 줄이 옷을 바꾸지 않게 앞뒤에 조건을 붙였다. 긴 꼴은 「MIDRIFF:」, 짧은 꼴 · 칸 꼴은 「Midriff:」 */
    /* 체형 줄(2026-11-15 사용자 「동탁 … 일상컷때는 너무 슬림해져서, 체형정보 넣은 일상컷 하나만」 → 시험 한 장 → 「이런거보면 체형정보는 넘겨야겠네」 · 「다른체형도」 → 「이대로해줘」).
       일상컷은 체형 글 없이 첨부 그림의 몸 비율만 따랐는데, 풍만형이 마른 몸으로 나왔다. 모든 체형에 설계표 체형 글(VOCAB_EN.body)을 넘긴다 —
       「더 마르게도 더 풍만하게도 말 것」. 긴 꼴은 ANATOMY 다음 「FIGURE:」, 짧은 꼴은 「Figure:」, 칸 꼴은 KEEP 칸 identity 다음 */
    bodyKeep: "{head}: {body} — keep this exact build from the attached image, neither slimmer nor fuller.",
    /* 고른 세계 그림이 GPT 임의 설계(기록 generation.design: gpt_free)면 — 몸은 GPT 가 자유로 정했으니(설계 주문에 체형 칸 없음, 사용자 2026-11-15 「1번은 안돼. 다양성이 떨어져서」)
       설계표 체형 글 없이 그 그림의 몸만 지킨다 */
    bodyKeepFree: "{head}: keep her exact build from the attached image, neither slimmer nor fuller.",
    bodyExtra: {
      lean_toned: "wherever her stomach is bare, it shows a soft, subtle six-pack — lightly defined abdominal segments in two neat columns of three on a flat, firm, toned midriff; feminine and gently shaded, an athletic woman's abs, never a hard, deeply carved bodybuilder six-pack. If her outfit covers her stomach, keep it covered."
    },
    body: "BODY: a normal human body — one head, two arms and two legs, each joined at its natural joint; elbows, knees and wrists bend the human way. Hands and feet may be partly hidden by the pose, what she holds or the frame. Right and left mean her own right and left, not the viewer's.",
    hands: "HANDS: natural human hands, no extra or duplicated limbs; each visible hand joins through its wrist and forearm to the matching shoulder. A hand may stay outside the crop, and fingers may be partly hidden by a grip.",
    handBusy: "her own {side} hand is in PROP",
    propOne: "with her own {side} hand she {action}; it is all she holds",
    propBoth: "with both hands she {action} — her own right hand {right}, her own left hand {left}",
    /* 방향형 컷(scene.staging 'free', 2026-12-19 일상컷 반복 줄이기 4단계 — 신수 · 원소 공방에서 옮김, 사용자 「캐릭터 외형과 화풍은 엄격하게 고정하고, 장면 연출은 생성 모델에 좀 더 자유를 주는 방향」 ·
       「4단계에 시키지 않은 소품 방지는 빼줘봐」): 두 손 · 다리 · 받침 줄 대신 MOMENT · STAGING 한 줄, 소품은 「무엇을 든다」 만(어느 손 · 「it is all she holds」 없음).
       stagingNoMoment — 순간 글을 만들지 않는 손(뜻이 없는 손 · 받치거나 얹는 손 · 자세 글을 따르는 팔), stagingMomentEn — 손 글에 좌우가 박힌 두 손 값의 순간 글 */
    propStage: "she {action}",
    staging: "STAGING: her hands, arms and legs, and whatever she leans on, sits against or rests on, are left to you — choose them so this moment reads naturally in this place; each hand does one thing only; she is inside her own moment, not holding a display pose for the viewer. Her posture, body direction, head turn, camera height and gaze stay exactly as the lines above set them.",
    stagingNoMoment: ["out", "natural", "down", "hip", "pocket", "rail", "edge_brace", "floor_brace", "floor_front", "lap", "wall_palm", "roof_rest", "edge_brace_both", "slide_edges", "swim_arms", "yoga_arms", "jog_arms", "move_arms"],
    stagingMomentEn: { baton_beat: "she lifts a slim conductor's baton for the first beat, her other hand raised open beside it", baoquan: "her hands meet before her chest in the martial world's fist-and-palm salute — one hand a loose fist pressed into her other open palm, a small polite bow" },
    signatureWhole: "SIGNATURE ITEM SHAPE: it is one whole object drawn once: a long weapon (spear, glaive, halberd, staff, bow) keeps a single straight, unbroken shaft from butt to head with exactly one head or blade, held in front of or beside her body — never passing behind her head or shoulders, never broken, bent, split in two by her body or arm, or duplicated; if the frame cuts it, it leaves the frame as one straight line.",   /* 일상컷에서 그 장수의 물건을 들 때 — 창대가 꺾이거나 끊기지 않게(2026-11-02) */
    /* 소품 표의 「알아볼 거리」(signature) 자리 — 그 장수의 물건(설계표 hold.en, 없으면 역할의 hold.en) */
    /* 무기 장수의 일상컷 — 무기는 들지 않고 그 무기를 본뜬 작은 장신구 하나로(사용자 2026-11-02 「무기를 일상컷에선 … 악세사리류로 대체」) */
    /* 무기 · 갑옷 손질 컷(2026-11-25 사용자 「무기나 갑옷 손질하는 씬도 있으면 좋을듯」) — 「무기 없음 · 장신구로만」(weaponCharm · charm)의 한 가지 예외. 갑옷은 예복이 되지 않는다 */
    gearCare: "OFF-DUTY GEAR CARE: this cut is the one exception to her no-weapon rule — she quietly tends her own gear at rest, a calm chore with no fighting, no blood and no threat toward the viewer. Her clothes stay an everyday under-layer (an under-robe, inner tunic or training wear); any armour is only the single piece in her hands or half-fastened on her, never her full armour or regalia.",
    weaponCharm: "SIGNATURE ACCESSORY: off duty she carries no weapon — no sword, saber, spear, glaive, halberd, bow, axe, shield or any blade in her hands, on her back or anywhere in the scene. Her signature weapon ({hold}) appears only as one small worn accessory modelled on its shape and colours — a hair ornament, pendant, earring, brooch or belt charm a few centimetres long, clearly jewellery and not a usable weapon.",
    /* 짧은 일상컷(2026-11-08 — 조조 · 손상향 시험: 1,660낱말 → 약 200낱말. 화풍 단락을 일상컷에도 싣고, 화풍을 덮던 SKIN · LIGHT · FACE 질감 규칙과
       WORLD · WARDROBE · ANGLE · OUTPUT · 해부 규칙 묶음을 뺐다. 사용자 「긴얼굴은 아직도 있어서 이것만 막고, 시그니처 악세사리는 머리핀 고정보다는 다양하게」
       「의상에 전설금지는 없는게 낫었겠네. 이것도 장수의 특징 표현이잖아」). 판에 casualShort 가 있으면 이 꼴 — lib/prompt-sam.js buildCasualShort */
    shortAll: true,   /* 모든 화풍이 짧은 일상컷(2026-11-08 「다른 화풍도 켜주고」) — 판에 casualShort: false 면 옛 꼴 */
    short: {
      output: "Output: one vertical 2:3 image, 1024×1536.",   /* 크기(2026-11-09) — 짧은 판에서 빠졌던 것 */
      /* 화면비마다(2026-11-23 — 계획의 scene.aspect, 공용 모듈 aspectFor: 눕는 자세 · 환경 컷 3:2, 허리 위 · 3/4 1:1). 자유 설계 컷은 늘 2:3. 칸 꼴 머리(SECTIONS.casual.head)의 {output} 도 이 줄 */
      outputs: { '2:3': "Output: one vertical 2:3 image, 1024×1536.", '1:1': "Output: one square 1:1 image, 1024×1024.", '3:2': "Output: one horizontal 3:2 image, 1536×1024." },
      input: "Use the attached image as the reference: the same woman — {name_en} of the Three Kingdoms, reimagined — seen off duty in her everyday life. Keep her face, eye colour, hair colour, skin tone and body exactly; change only her clothes, pose and place. Do not reuse earlier conversation images.",
      face: "Face: exactly the attached image's face — the same short midface and face length-to-width ratio; the camera angle, pose, bangs or a headpiece never make her face look longer or her jaw heavier.",
      keep: "Keep this rendering exactly as in the attached image — the same finish, line, shading, skin and colour treatment.",
      expose: {
        bold: "worn with maximal styling presence — the chosen outfit worn in its most revealing version — a deep neckline with natural cleavage, bare shoulders, a cropped or open-back cut, a short hem or high slit showing the thighs, as far as the outfit allows, skin clearly showing",   /* 2026-11-24 삼국지 수준으로(사용자 「공방들 다 삼국지 수준으로 맞춰줘」) — 삼국지 ADV_VAL skin_exposure.bold 와 같은 글 + overall_intensity strong */
        moderate: "some exposed shoulders, arms or lower legs",
        low: "mostly covered"
      },
      body: "following her own figure exactly as in the attached image — her build and proportions unchanged; intimate areas covered",   /* 2026-11-29 「curvy figure」 를 뺐다 — 체형이 슬림 글래머 · 늘씬 · 탄탄인 사람에게도 붙었다(새 도시 설계 에이전트 보고 → 사용자 「고쳐줘」) */
      legend: "Her legend — {traits} — may show in the outfit's details, motifs or small accessories.",
      /* 세계 그림의 관 · 머리 장식 · 예복 장식은 가져오지 않는다(2026-11-09 장료 일상 세 장에 초승달 관 · 깃털이 남았다 — 사용자 「응 b는 고쳐줘」) */
      headwear: "Leave behind everything she wears in the attached image — no crown, tiara, helmet, feathers, headpiece, hairpins from it, armour or regalia; her hair is styled for the everyday outfit, with at most the one small accessory below.",
      /* 게임 코스프레 컷(2026-11-15) — 짧은 꼴 · 칸 꼴: 전설 · 무기 장신구 줄 대신 이 줄, 머리 장식 줄은 코스튬 몫으로 */
      cosplay: "Cosplay: in this cut the outfit itself shows the game character named in the Outfit line — its recognisable colours, shapes and parts, rebuilt in the cut named there. She is herself in that character's cosplay, not the character: her face, hair colour and body stay exactly as in the attached image; no weapon or prop weapon, no logo or readable text.",
      headwearCosplay: "Leave behind everything she wears in the attached image — no crown, tiara, helmet, feathers, headpiece, hairpins from it, armour or regalia; any headpiece belongs to the cosplay.",
      charm: "Accessory: off duty she carries no weapon or armour — her signature weapon ({hold}) appears only as {form} modelled on its shape and colours, a few centimetres long, clearly jewellery.",
      charmForms: ['a hair ornament', 'a pendant on a fine chain', 'a pair of drop earrings', 'a brooch', 'a belt charm', 'a charm bracelet', 'a ring', 'a bag charm'],
      light: "Light: the place's own light, lit and coloured the way this style renders light and skin.",
      end: "One figure in focus, natural hands with five fingers, any background people adults, no text, numbers, logo or watermark."
    },
    /* 일상컷 표정 줄 뒤 — 눈 · 눈썹 · 입(2026-11-03 「일상컷쪽이 더 그래」 — 차분한 표정에도 반쯤 감은 눈 · 한쪽 눈썹을 붙였다) */
    /* 표정이 그 부분을 정하면(윙크 · 관능은 눈, 호기심은 한쪽 눈썹) 그 조각은 빼고 붙인다 — lib/prompt-sam.js */
    exprTail: { eyes: "Her eyes are naturally open and clear, not heavy-lidded or half-closed", brows: "brows relaxed and even, neither raised on one side nor furrowed", lips: "lips softly closed or only just parted" },
    exprTailSkip: { wink: ['eyes'], sensual: ['eyes'], curious: ['brows'], into_prop: ['eyes'], heavy_lidded: ['eyes'], pout_kiss: ['eyes'] },   /* 반쯤 · 다 감은 눈 표정엔 「눈을 뜬다」 꼬리 없음(2026-12-15 지시문 검토) */
    signatureProp: "{hold}",   /* 일상컷에서 손에 드는 그 장수의 물건 */
    glasses: "; she wears thin-framed glasses"
  };
  /* 일상컷 고정값 — pkm·game 과 같다(IMAGE_RULES 일상컷 고정값). 생성기가 이 값으로 고르고 잠근다; 조립기도 빈 값이면 이 값으로 */
  var CASUAL_FIXED = { axes: { overall_intensity: 'strong', skin_exposure: 'bold' }, aspect: '2:3' };
  var ASPECT_OPTIONS = ['2:3', '3:2', '1:1', '9:16', '16:9'];
  /* 화면비 → FRAME 줄. 그림 크기는 2:3 이 1024×1536 · 1:1 이 1024×1024 · 3:2 가 1536×1024(그림 API 가 받는 셋 — 일상컷 화면비는 계획이 정한다, 2026-11-23) */
  var ASPECT_FRAME = { '2:3': 'a vertical 2:3 (1024×1536)', '3:2': 'a horizontal 3:2 (1536×1024)', '1:1': 'a square 1:1 (1024×1024)',
    '9:16': 'a tall vertical 9:16', '16:9': 'a wide horizontal 16:9' };
  /* CROP 줄의 아래 가장자리 — 「이 크롭이 이긴다」 만으로는 넓게 나왔다. 어디서 잘리는지를 말한다 */
  var CROP_EDGE = {
    waist_up: 'a waist-up shot — the bottom edge crosses her waist; hips, legs and feet are out of frame',
    chest_up: 'a chest-up shot — the bottom edge crosses just below her bust; waist, hips and legs are out of frame',
    face_close: 'a close-up — her face and hair fill most of the frame and the bottom edge crosses at her collarbones; nothing below the shoulders shows, and her hands and anything she holds stay below the frame unless raised to her face',
    detail: 'a detail shot — only the part of her the scene names fills the frame'
  };
  var CLOSE_FRAMES = Object.keys(CROP_EDGE);
  /* 추가 연출·장면 글에 이 말이 보이면 「손·소품은 칸에서 고르세요」 경고(막지는 않는다) */
  var CASUAL_HAND_WORDS = /\b(hold|holds|holding|hand|hands|grip|grips|cup|glass|phone|book|camera)\b|손|쥐|든다|들고|잔을/i;
  /* 가까운 컷의 노출 풀이 — 「배·다리 노출」 이 크롭 밖을 부른다. 노출은 CROP 안에서만, 컷은 움직이지 않는다 */
  var CLOSE_AXIS_GUIDES = { skin_exposure: {
    moderate: 'some exposed shoulders or arms inside the crop, with intimate areas covered',
    bold: 'inside the crop, the chosen outfit is worn in its most revealing version — a deep neckline with natural cleavage, bare shoulders and collarbones, skin clearly showing; the crop stays exactly where CROP sets it and never moves down to show more; intimate areas covered' } };   /* 2026-11-08 「일상컷에도 손 봐줘」 — 「어깨 · 쇄골 조금 더」 로는 니트 · 셔츠가 그대로 덮었다 */
  /* 렌즈 — 버전2 는 프레이밍에 따라 자동(표 lens). [ko, en] */
  var LENS_GUIDES = {
    wide24: ['24mm 광각: 주변 장소와 앞뒤 거리감이 넓게 드러나요. 가까운 손발이나 얼굴이 과장되지 않도록 억제해요.',
      '24mm-equivalent wide-angle impression with spacious environmental depth; use enough camera distance to avoid stretching the face or limbs.'],
    documentary35: ['35mm 준광각: 인물과 주변 상황을 균형 있게 담는 생활 스냅 느낌이에요.',
      '35mm-equivalent environmental perspective balancing the woman and the setting with moderate depth.'],
    natural50: ['50mm 표준: 앞뒤 거리감을 과하게 벌리거나 압축하지 않는 무난한 표현이에요.',
      '50mm-equivalent natural perspective with balanced proportions and modest depth compression.'],
    portrait85: ['85mm 준망원: 배경이 조금 가까워 보이고 얼굴과 몸의 원근감이 차분해져요.',
      '85mm-equivalent short-telephoto perspective from a suitable distance, with gentle background compression.'],
    telephoto135: ['135mm 망원: 앞뒤 공간이 압축되고 배경 요소가 겹쳐 보여요.',
      '135mm-equivalent telephoto perspective from farther away, with compressed background depth and unchanged anatomy.']
  };
  /* 일상컷 두 축 — 장부(IMAGE_RULES)가 보는 축. 값·풀이는 pkm·book·game 과 열쇠가 같다 */
  var LOCAL_AXES = ['overall_intensity', 'skin_exposure'];
  var ADVANCED_OPTIONS = {
    overall_intensity: ['AUTO', 'restrained', 'sensual', 'bold', 'strong'],
    skin_exposure: ['AUTO', 'low', 'moderate', 'bold']
  };
  var ADVANCED_LABELS = { overall_intensity: ['Overall Intensity', '전체 강도'], skin_exposure: ['Skin Exposure', '피부 노출 정도'] };
  var ADV_AXIS = { overall_intensity: '이 장면의 스타일링과 분위기를 얼마나 강하게 표현할지 정해요.', skin_exposure: '중요 부위를 제외한 부위의 노출 정도.' };
  var ADV_VAL = {
    overall_intensity: { restrained: '절제', sensual: '자연스럽게 관능적', bold: '과감', strong: '가장 강함' },
    skin_exposure: { low: '적게', moderate: '보통', bold: '많이' }
  };
  var SCENE_AXIS_GUIDES = {
    overall_intensity: {
      restrained: ['의상과 태도를 차분하게 절제해요. 노출량은 별도 선택이에요.', 'understated styling and restrained demeanor; exposure is separate'],
      sensual: ['부드러운 옷의 흐름과 여유 있는 몸짓으로 관능미를 표현해요.', 'sensual fabric drape and relaxed expressive posture; no automatic extra exposure'],
      bold: ['대담한 의상선과 자신감 있는 태도로 강도를 높여요.', 'bold outfit lines and confident demeanor; honor chosen coverage'],
      strong: ['선택한 장면 안에서 의상·태도의 존재감을 가장 강하게 해요.', 'maximal styling presence within the scene; retain chosen exposure and anatomy']
    },
    skin_exposure: {
      low: ['목·손 정도의 제한된 노출이에요. 직접 지정한 의상이 우선해요.', 'mostly covered clothing, limited neck/hand exposure unless outfit is explicit'],
      moderate: ['팔이나 종아리 등 일부 부위를 드러내요. 중요 부위는 가려요.', 'some exposed arms or lower legs, with intimate areas covered'],
      bold: ['고른 옷을 가장 과감하게 입어요 — 깊은 목선 · 맨 어깨 · 짧거나 등이 트인 재단 · 짧은 단이나 높은 트임. 중요 부위는 가려요.', 'the chosen outfit worn in its most revealing version — a deep neckline with natural cleavage, bare shoulders, a cropped or open-back cut, a short hem or high slit showing the thighs, as far as the outfit allows, skin clearly showing; nothing slipped off; intimate areas covered']
    }
  };
  /* 표정 — 열쇠는 pkm·book·game 과 같다. 버전2 는 트리 표 expressions(시선 말 없는 문장)가 있으면 그것, 없으면 여기 문장에서 시선 말을 뗀 것 */
  var EXPRESSION_OPTIONS = [
    ['', 'AUTO — 자동'], ['calm', 'calm — 차분함'], ['focused', 'focused — 집중'], ['soft_smile', 'soft smile — 옅은 미소'], ['half_smile', 'half-smile — 은은한 미소'],
    ['playful', 'playful — 장난기'], ['confident', 'confident — 자신감'], ['sensual', 'sensual — 자연스러운 섹시'], ['provocative', 'provocative — 도발적이되 비노출'],
    ['sleepy', 'sleepy — 졸린 느낌'], ['candid', 'candid — 생활감'], ['mildly_annoyed', 'mildly annoyed — 약간 짜증'], ['surprised', 'surprised — 놀람'],
    ['curious', 'curious — 호기심'], ['serious', 'serious — 진지함'], ['amused', 'amused — 재미있어하는'], ['bored', 'bored — 심드렁함'], ['pensive', 'pensive — 생각에 잠긴'],
    ['smug', 'smug — 우쭐한'], ['gentle', 'gentle — 온화함'], ['determined', 'determined — 결의에 찬'], ['exhausted', 'exhausted — 지친'], ['nostalgic', 'nostalgic — 아련한'],
    ['unimpressed', 'unimpressed — 시큰둥함'], ['flustered', 'flustered — 당황한'], ['proud', 'proud — 자랑스러운'], ['wistful', 'wistful — 그리운 듯한'],
    ['mischievous', 'mischievous — 짓궂은'], ['relieved', 'relieved — 안도한'], ['cold_smile', 'cold smile — 차가운 미소'], ['laughing', 'laughing — 소리내어 웃는 · 눈 감김'],
    ['laughing_open', 'laughing, eyes open — 소리내어 웃는 · 눈 뜬 채'], ['wink', 'wink — 윙크'], ['lip_bite', 'lip bite — 입술 깨물기'], ['heavy_lidded', 'heavy-lidded — 나른한 눈'], ['knowing_smirk', 'knowing smirk — 비웃는 미소'],
    ['pout', 'pout — 입술 내밀기 · 눈 뜬 채'], ['pout_kiss', 'kiss pout — 입술 내밀기 · 눈 감고']   /* 2026-12-09 귀여운 포즈 — 일상컷은 그 추천(입술 내밀기 · 볼 콕 · 꽃받침)에서만 */
  ];
  /* 표정 — 단서 두셋, 근육 하나하나를 적지 않는다(사용자 2026-11-03 「표정 관련 문구가 과하게」 — 이를 악문 턱 · 웃는 입에 무표정한 눈 · 질끈 감은 눈 같은 문구가
     첫인상(FACE)과 부딪히고 얼굴을 굳혔다). 세계 그림과 일상컷(표에 없을 때) 둘 다 이것을 쓴다 */
  var EXPRESSION_DETAIL = {
    calm: 'a relaxed, unforced face, lips gently closed',
    focused: 'attentive, steady eyes, mouth closed',
    soft_smile: 'a faint soft smile, relaxed eyes',
    half_smile: 'a slight smile, lips closed',
    playful: 'a light teasing smile, bright eyes',
    confident: 'a composed, self-assured look',
    sensual: 'softly lidded eyes, lips relaxed',
    provocative: 'a cool, knowing look',
    sleepy: 'softly drowsy eyes, relaxed mouth',
    candid: 'a natural, unposed in-between expression',
    mildly_annoyed: 'a faint pout, brows slightly drawn',
    surprised: 'lightly raised brows, lips slightly parted',
    curious: 'one brow slightly raised, attentive eyes',
    serious: 'a level, steady look, mouth closed',
    amused: 'a small closed-lip smile that reaches the eyes',
    bored: 'an idle, unbothered look',
    pensive: 'a quiet, thoughtful look, lips lightly closed',
    smug: 'a faint knowing smile',
    gentle: 'a warm, gentle look with a faint smile',
    determined: 'a firm, resolute look with calm, steady eyes',
    exhausted: 'tired but soft eyes, a relaxed face',
    nostalgic: 'a soft faraway look with a faint wistful smile',
    unimpressed: 'a cool, unimpressed look',
    flustered: 'a slightly flustered look with a light blush',
    proud: 'a proud, poised look with a faint closed-lip smile',
    wistful: 'a faint wistful smile, soft eyes',
    mischievous: 'a small sly smile, bright eyes',
    relieved: 'a relaxed, relieved look',
    cold_smile: 'a faint cool smile, calm composed eyes',
    laughing: 'a natural laugh, eyes crinkled, mouth open in a smile',
    laughing_open: 'a bright open laugh, eyes open and engaged',
    wink: 'a playful wink with a small smile',
    lip_bite: 'lower lip caught lightly between her teeth, eyes half-lidded and steady',
    heavy_lidded: 'heavy-lidded, half-closed eyes, lips softly parted and relaxed',
    knowing_smirk: 'one corner of her mouth tugged up in a knowing smirk, eyes narrowed slightly'
  };

  /* 얼굴 설계 — 설계한 얼굴형 · 이목구비가 있어도 얼굴 느낌이 비슷하게 나왔다(사용자 2026-11-01 「얼굴형이나 이목구비를 설계로 나눠놔도 얼굴 느낌이 비슷하게 나오는것 같아」).
     판타지 열여섯 장의 얼굴을 모아 보니 큰 눈 · 갸름한 턱 · 흰 피부 · 같은 옅은 미소 — 다른 것은 머리뿐. 까닭: 모두에게 같은 AGE 줄(「soft full cheeks · soft smile」), 화풍 줄의
     「controlled anime facial design」, 전신 2:3 에서 코 · 입 차이는 안 보인다. 그래서 전신에서도 읽히는 칸을 더한다 — 나이감 · 인상 · 피부 톤 · 눈 크기 · 눈꼬리 · 표식(점 · 주근깨 · 화장) ·
     기본 표정(EXPRESSION_DETAIL 열쇠), 세계마다 앞머리. 설계표 look 에 인상(impression)이 있는 카드만 이 줄로 쓴다(시험 셋 → 사용자 확인 뒤 나머지) */
  var FACE_DESIGN = {
    /* 얼굴 윤곽 — 2026-11-03 사용자 「손책 … 일상컷 얼굴이 길고 각지고 못생기게」: 얼굴형 말이 턱 · 광대를 밀면 GPT 가 길고 각진 얼굴로 키웠다.
       같은 날 법정(무협이 길고 못생기게, 메카는 예쁘게) — 「작고 부드러운 턱」 이 있던 메카만 가벼웠다. 그래서 모두에게 작은 턱, 나이 줄의 「뚜렷한 광대」 도 뺐다 */
    head: "FACE — she must read as her own person at a glance, NOT the style's default pretty face and not a sister of the other characters: {items}. Whatever the face shape, keep soft, feminine, attractive contours with a small, soft chin — never elongated, horse-like, mannish or heavy-jawed. Face proportions: a short, compact midface — the eyes sit at about the vertical middle of the head and the eyes-to-mouth distance is short; the face is only slightly longer than it is wide (about 1.3 : 1 from hairline to chin), with a small, softly rounded chin. Long bangs, side locks or a tall headpiece frame the face but never make it look longer.",   /* 비율 — 2026-11-03 진궁 「얼굴이 길게 … 중안부와 얼굴 전체의 세로비를 고정하는게 없다」 */
    age: {
      nineteen: 'AGE: nineteen years old adult — a fresh, youthful adult face; no facial lines.',   /* core v14 — 2026-12-06 사용자 「성인 나이 지시에 nineteen years old adult 도 만들어줘」 */
      baby_faced: 'AGE: a baby-faced adult woman in her twenties — a fresh, youthful face that looks younger than her years, softly rounded cheeks and bright eyes; clearly a grown woman; no facial lines.',   /* core v15 동안 — 2026-12-06 */
      early_20s: 'AGE: about twenty — a fresh young-adult face; no facial lines.',
      mid_20s: 'AGE: mid-twenties — a clear adult face; no facial lines.',
      late_20s: 'AGE: late twenties — a graceful grown-up face with soft, smooth contours; no wrinkles, folds or under-eye bags.',
      early_30s: 'AGE: early thirties — a poised, graceful face with soft contours; at most faint lines, no deep folds or under-eye bags.',
      /* 미시 — 노장 · 원로(2026-11-03 사용자 「나이대가 있어도 섹시한」). 나이는 눈빛 · 자세 · 무게로, 얼굴은 늙지 않게 */
      late_30s: 'AGE: late thirties — a glamorous, alluring mature beauty in her prime: confident, sensual poise, a knowing gaze and a ripe, womanly figure; smooth, radiant skin with at most the faintest lines at the eye corners; never old, tired, gaunt or matronly — still the small, soft chin and soft contours.'
    },
    impression: {
      elegant: 'an elegant, refined presence', cool: 'a cool, aloof beauty', sharp: 'a sharp, striking, intense look', mature: 'a mature, poised woman',
      soft: 'a soft, gentle warmth', glamorous: 'a glamorous, sultry allure', rugged: 'a rugged, tough, outdoorsy look', stoic: 'a stoic, unreadable reserve',
      boyish: 'a boyish, mischievous tomboy energy', regal: 'a regal, imperious haughtiness', cute: 'a cute, bright-eyed sweetness', cheerful: 'a cheerful, sunny openness',
      languid: 'a languid, sleepy-eyed ease', fierce: 'a fierce, wild ferocity', melancholic: 'a quiet melancholy', androgynous: 'a striking androgynous handsomeness', innocent: 'a clear, innocent purity',
      /* 2026-11-23 인상 열네 열쇠 더함(사용자 「다 넣어주고 공방 다 적용해줘」 — 글은 style-atelier core v7, 블록이 덮는다) */
      seductive: 'a seductive, smouldering allure — a slow, inviting gaze', provocative: 'a provocative, teasing boldness — a challenging, half-lidded stare and a knowing closed-lip smile',
      decadent: 'a decadent, world-weary glamour — heavy-lidded eyes and a jaded, careless poise', femme_fatale: 'a dangerous femme-fatale poise — cool, calculating eyes behind a faint smile',
      coquettish: 'a coquettish, flirtatious charm — a sidelong glance and a playful pout', haughty: 'a haughty, untouchable pride — a cool, superior gaze and a proud, straight-backed poise',
      mischievous: 'a mischievous, sly-fox playfulness — narrowed, amused eyes', dreamy: 'a dreamy, faraway gaze — soft unfocused eyes, lost in thought',
      mysterious: 'an enigmatic, mysterious aura — an unreadable, veiled gaze', confident: 'a bold, self-assured confidence — a direct, steady gaze',
      icy: 'an icy, cold beauty — piercing, emotionless eyes', shy: 'a shy, bashful sweetness — a lowered gaze and a faint blush',
      sassy: 'a sassy, spirited attitude — a raised brow and a sharp little smile', wistful: 'a wistful, longing tenderness — soft, misty eyes'
    },
    skin_tone: { porcelain: 'porcelain-pale skin', fair: 'fair skin', warm_beige: 'warm beige skin', olive: 'olive skin', honey_tan: 'light honey-beige skin', golden_tan: 'warm golden-beige skin', bronze: 'bronze-brown skin', deep_brown: 'deep brown skin' },
    eye_size: { small: 'smaller, narrower eyes than usual anime proportion', medium: 'medium-sized eyes', large: 'large eyes' },
    eye_tilt: { up: 'outer eye corners slightly lifted',   /* 2026-11-09 — 「sharply upward」 가 삼국시대에서 째진 눈으로 나왔다 */ level: 'level outer eye corners', down: 'outer eye corners drooping downward' },
    /* 외형 문구 늘리기(2026-11-29 「e넣고 2번만 먼저하자」 → 「나머지는 넣어줘」, core v9) — 광대 · 눈 간격 · 눈매 디테일. 비면 싣지 않는다 */
    cheeks: { high: "high, prominent cheekbones", full: "soft, full cheeks", lean: "lean cheeks with a slight hollow beneath the cheekbones" },
    eye_spacing: { close: "close-set eyes", wide: "wide-set eyes" },
    eye_detail: { aegyo_sal: "a soft, plump aegyo-sal fold under the eyes", long_lashes: "long, thick lashes", heavy_lids: "heavy upper lids" },
    mark: {
      freckles: 'a dusting of freckles across nose and cheeks', mole_eye: 'a small beauty mark under one eye', mole_lip: 'a small beauty mark beside the lips',
      winged_liner: 'sharp winged eyeliner', smoky: 'smoky dark eye makeup', red_lip: 'bold red lipstick', dark_lip: 'dark berry lipstick', gloss: 'glossy nude lips',
      blush: 'rosy flushed cheeks', bare: 'a bare, makeup-free face', scar: 'a thin faint scar through one eyebrow',
      sun_kissed: "a sun-kissed flush across the nose and cheeks", mole_cheek: "two tiny moles on one cheekbone"   /* 2026-11-29 core v9 — 보조개는 뺐다(「보조개는 없는게 낫겠어」) */
    },
    bangs: {
      none: 'no bangs, forehead bare', straight: 'blunt straight bangs', side_swept: 'side-swept bangs', curtain: 'curtain bangs', one_eye: 'long bangs falling over one eye',
      parted: 'center-parted bangs framing the face', choppy: 'choppy uneven bangs', wispy: 'wispy see-through bangs', baby: 'short baby bangs', side_locks: 'no bangs, long face-framing side locks', asymmetric: 'asymmetric bangs', swept_back: 'hair swept back off the forehead'
    },
    /* 가르마 · 머리 길이(2026-11-29 사용자 「머리길이, 가르마는 설계에서 안들어갔구나」 → 「둘 다 넣어주고」, core v10) — 세계마다 look.worlds.<세계>.silhouette 에.
       가르마는 앞머리가 가르마를 드러낼 때만, 길이는 헤어스타일 글에 길이가 없을 때만(tools/sam-design.py PARTING_OF · LENGTH_OF). 비면 싣지 않는다 */
    parting: { center: 'a centre parting', off_center: 'a slightly off-centre parting', deep_side: 'a deep side parting', none: 'no visible parting' },
    hair_length: { chin: 'chin-length', shoulder: 'shoulder-length', mid_back: 'falling to mid-back', waist: 'falling to the waist' },
    /* 설계 칸 → 생성기 외형 칸(직접 고르면 설계 값이 빠진다) */
    param: { impression: 'facial character', skin_tone: 'skin tone', eye_size: 'eye size', eye_tilt: 'eye tilt', bangs: 'bangs', age: 'apparent age', cheeks: 'cheeks', eye_spacing: 'eye spacing', eye_detail: 'eye detail', parting: 'parting', hair_length: 'hair length' }
  };

  root.AtelierSpec = {
    FACE_DESIGN: FACE_DESIGN,
    WORLDS: WORLDS, CHEST: CHEST, CONCEPT: CONCEPT, TRAITS_HEAD: TRAITS_HEAD, STAT_TRAITS: STAT_TRAITS, FACTION_HEAD: FACTION_HEAD, PALETTE: PALETTE, SIGNATURE: SIGNATURE, CHARS: CHARS, TEXT_RULE: TEXT_RULE, MECHA_FACTION: MECHA_FACTION,
    WORLD_FREE: WORLD_FREE, OUTFIT_FREE: OUTFIT_FREE, FREE_DESIGN: FREE_DESIGN,SECTIONS: SECTIONS, WORLD_SHORT: WORLD_SHORT, OUTPUT: OUTPUT, POSE_DEFAULT: POSE_DEFAULT, WORLD_POSES: WORLD_POSES, MECHA_SILHOUETTES: MECHA_SILHOUETTES, OUTFIT_PARTS: OUTFIT_PARTS, OUTFIT_DETAILS: OUTFIT_DETAILS, DETAIL_HEAD: DETAIL_HEAD, SILHOUETTES: { samguk: SAMGUK_SILHOUETTES, fantasy: FANTASY_SILHOUETTES, mecha: MECHA_SILHOUETTES }, SILHOUETTE_HEAD: SILHOUETTE_HEAD, SIL_POOLS: SIL_POOLS, MECHA_SILHOUETTE_HEAD: MECHA_SILHOUETTE_HEAD, WORLD_TIMES: WORLD_TIMES, SCENE_HEAD: SCENE_HEAD, EXPR_HEAD: EXPR_HEAD, EXPR_TAIL: EXPR_TAIL, BODY_LINE: BODY_LINE, RULES: RULES, NOTES: NOTES, FILES: FILES,
    CASUAL: CASUAL, CASUAL_FIXED: CASUAL_FIXED, ASPECT_OPTIONS: ASPECT_OPTIONS, ASPECT_FRAME: ASPECT_FRAME, CROP_EDGE: CROP_EDGE, CLOSE_FRAMES: CLOSE_FRAMES,
    CASUAL_HAND_WORDS: CASUAL_HAND_WORDS, CLOSE_AXIS_GUIDES: CLOSE_AXIS_GUIDES, LENS_GUIDES: LENS_GUIDES,
    LOCAL_AXES: LOCAL_AXES, ADVANCED_OPTIONS: ADVANCED_OPTIONS, ADVANCED_LABELS: ADVANCED_LABELS, ADV_AXIS: ADV_AXIS, ADV_VAL: ADV_VAL, SCENE_AXIS_GUIDES: SCENE_AXIS_GUIDES,
    EXPRESSION_OPTIONS: EXPRESSION_OPTIONS, EXPRESSION_DETAIL: EXPRESSION_DETAIL
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* ── core:v15 begin 786b05d9d1a7 — style-atelier core/v15/vocab.json 에서 core/sync.cjs 가 옮긴 것. 손으로 고치지 않는다 ── */
(function (S) {
  if (!S) return;
  var C = {"FACE_DESIGN":{"age":{"nineteen":"AGE: nineteen years old adult — a fresh, youthful adult face; no facial lines.","baby_faced":"AGE: a baby-faced adult woman in her twenties — a fresh, youthful face that looks younger than her years, softly rounded cheeks and bright eyes; clearly a grown woman; no facial lines.","early_20s":"AGE: about twenty — a youthful face; no facial lines.","mid_20s":"AGE: mid-twenties — a young-adult face; no facial lines.","late_20s":"AGE: late twenties — a clear adult face; no wrinkles, folds or under-eye bags.","early_30s":"AGE: early thirties — a poised, graceful face; at most faint lines, no deep folds or under-eye bags.","late_30s":"AGE: late thirties — a glamorous, alluring mature beauty in her prime: confident, sensual poise, a knowing gaze and a ripe, womanly figure; smooth, radiant skin with at most the faintest lines at the eye corners; never old, tired, gaunt or matronly."},"impression":{"elegant":"an elegant, refined presence","cool":"a cool, aloof beauty","sharp":"a sharp, striking, intense look","mature":"a mature, poised woman","soft":"a soft, gentle warmth","glamorous":"a glamorous, sultry allure","rugged":"a rugged, tough, outdoorsy look","stoic":"a stoic, unreadable reserve","boyish":"a boyish, mischievous tomboy energy","regal":"a regal, imperious haughtiness","cute":"a cute, bright-eyed sweetness","cheerful":"a cheerful, sunny openness","languid":"a languid, sleepy-eyed ease","fierce":"a fierce, wild ferocity","melancholic":"a quiet melancholy","androgynous":"a striking androgynous handsomeness","innocent":"a clear, innocent purity","seductive":"a seductive, smouldering allure — a slow, inviting gaze","provocative":"a provocative, teasing boldness — a challenging, half-lidded stare and a knowing closed-lip smile","decadent":"a decadent, world-weary glamour — a cool, unhurried gaze with eyes fully open and a jaded, careless poise","femme_fatale":"a dangerous femme-fatale poise — cool, calculating eyes behind a faint smile","coquettish":"a coquettish, flirtatious charm — a sidelong glance and a playful pout","haughty":"a haughty, untouchable pride — a cool, superior gaze and a proud, straight-backed poise","mischievous":"a mischievous, sly-fox playfulness — narrowed, amused eyes","dreamy":"a dreamy, faraway gaze — soft unfocused eyes, lost in thought","mysterious":"an enigmatic, mysterious aura — an unreadable, veiled gaze","confident":"a bold, self-assured confidence — a direct, steady gaze","icy":"an icy, cold beauty — piercing, emotionless eyes","shy":"a shy, bashful sweetness — a lowered gaze and a faint blush","sassy":"a sassy, spirited attitude — a raised brow and a sharp little smile","wistful":"a wistful, longing tenderness — soft, misty eyes"},"skin_tone":{"porcelain":"porcelain-pale skin","fair":"fair skin","warm_beige":"warm beige skin","olive":"olive skin","golden_tan":"light warm-beige skin with a golden undertone","bronze":"bronze-brown skin","deep_brown":"deep brown skin","honey_tan":"light honey-beige skin"},"eye_size":{"small":"smaller eyes","medium":"","large":"large eyes"},"eye_tilt":{"up":"outer eye corners lifted","level":"level outer eye corners","down":"outer eye corners turned down"},"cheeks":{"high":"high, prominent cheekbones","full":"soft, full cheeks","lean":"lean cheeks with a slight hollow beneath the cheekbones"},"eye_spacing":{"close":"close-set eyes","wide":"wide-set eyes"},"eye_detail":{"aegyo_sal":"a soft, plump aegyo-sal fold under the eyes","long_lashes":"long, thick lashes","heavy_lids":"heavy upper lids"},"mark":{"freckles":"a dusting of freckles across nose and cheeks","mole_eye":"a small beauty mark under one eye","mole_lip":"a small beauty mark beside the lips","winged_liner":"sharp winged eyeliner","smoky":"smoky dark eye makeup","red_lip":"a soft rose-red tint on the lips","dark_lip":"dark berry lipstick","gloss":"glossy nude lips","blush":"rosy flushed cheeks","bare":"a bare, makeup-free face","scar":"a thin faint scar through one eyebrow","sun_kissed":"a sun-kissed flush across the nose and cheeks","mole_cheek":"two tiny moles on one cheekbone"},"bangs":{"none":"no bangs, forehead bare","straight":"blunt straight bangs","side_swept":"side-swept bangs","curtain":"curtain bangs","one_eye":"long bangs falling over one eye","parted":"center-parted bangs framing the face","choppy":"choppy uneven bangs","wispy":"wispy see-through bangs","baby":"short baby bangs","side_locks":"no bangs, long face-framing side locks","asymmetric":"asymmetric bangs","swept_back":"hair swept back off the forehead"},"parting":{"center":"a centre parting","off_center":"a slightly off-centre parting","deep_side":"a deep side parting","none":"no visible parting"},"hair_length":{"chin":"chin-length","shoulder":"shoulder-length","mid_back":"falling to mid-back","waist":"falling to the waist"},"param":{"impression":"facial character","skin_tone":"skin tone","eye_size":"eye size","eye_tilt":"eye tilt","bangs":"bangs","age":"apparent age","cheeks":"cheeks","eye_spacing":"eye spacing","eye_detail":"eye detail","parting":"parting","hair_length":"hair length"}},"EXPRESSION_DETAIL":{"calm":"a relaxed, unforced face, lips gently closed","focused":"attentive, steady eyes, mouth closed","soft_smile":"a faint soft smile, relaxed eyes","half_smile":"a slight smile, lips closed, eyes open","playful":"a light teasing smile, bright eyes","confident":"a composed, self-assured look","sensual":"softly lidded eyes, lips relaxed","provocative":"a cool, knowing look","sleepy":"softly drowsy eyes, relaxed mouth","candid":"a natural, unposed in-between expression","mildly_annoyed":"a faint pout, brows slightly drawn","surprised":"lightly raised brows, lips slightly parted","curious":"one brow slightly raised, attentive eyes","serious":"a level, steady look, mouth closed","amused":"a small closed-lip smile that reaches the eyes","bored":"an idle, unbothered look","pensive":"a quiet, thoughtful look, lips lightly closed","smug":"a faint knowing smile","gentle":"a warm, gentle look with a faint smile","determined":"a firm, resolute look with calm, steady eyes","exhausted":"tired but soft eyes, a relaxed face","nostalgic":"a soft faraway look with a faint wistful smile","unimpressed":"a cool, unimpressed look","flustered":"a slightly flustered look with a light blush","proud":"a proud, poised look with a faint closed-lip smile","wistful":"a faint wistful smile, soft eyes","mischievous":"a small sly smile, bright eyes","relieved":"a relaxed, relieved look","cold_smile":"a faint cool smile, calm composed eyes","laughing":"a natural laugh, eyes crinkled, mouth open in a smile","laughing_open":"a bright open laugh, eyes open and engaged","wink":"a playful wink with a small smile"},"FRAME":{"s1":"1. STYLE","s2":"2. CHARACTER","s3":"3. {costume} — {genre}","s4":"4. SCENE","s5":"5. CONSTRAINTS","anatomy":"Anatomy: one head, two arms and two legs, each joined at its natural joint; natural hands with five fingers.","avoid":"Avoid: {list}."}};
  Object.keys(C).forEach(function (t) { if (t === "FRAME") { S.CORE_FRAME = C[t]; return; } if (!S[t]) return; Object.keys(C[t]).forEach(function (g) {
    if (!(g in S[t])) return;
    if (C[t][g] && typeof C[t][g] === "object") { if (!S[t][g] || typeof S[t][g] !== "object") return; Object.keys(C[t][g]).forEach(function (k) { if (k in S[t][g]) S[t][g][k] = C[t][g][k]; }); }
    else S[t][g] = C[t][g];
  }); });
  S.CORE_VERSION = "v15";
})((typeof window !== "undefined" ? window : globalThis).AtelierSpec);
/* ── core:v15 end ── */

/* ── casual-colors begin — style-atelier shared/data/casual-common.json colors 에서 shared/sync-casual.cjs 가 옮긴 것. 손으로 고치지 않는다 ── */
(function (S) {
  var L = S.OUTFIT_COLORS || (S.CASUAL || {}).colors, HUE = null;
  var A = {"pastel":[{"key":"pistachio","ko":"피스타치오","en":"soft pastel pistachio green","hue":"green"},{"key":"pastel_apricot","ko":"파스텔 살구","en":"soft pastel apricot","hue":"orange"}],"vivid":[{"key":"vivid_violet","ko":"비비드 바이올렛","en":"vivid violet","hue":"purple"},{"key":"bright_turquoise","ko":"밝은 터키석","en":"bright turquoise","hue":"teal"},{"key":"poppy_red","ko":"양귀비 레드","en":"warm poppy red","hue":"red"}],"earth":[{"key":"cinnamon","ko":"시나몬","en":"warm cinnamon brown","hue":"brown"},{"key":"baked_terracotta","ko":"구운 테라코타","en":"baked terracotta","hue":"orange"},{"key":"earth_moss","ko":"이끼 그린","en":"earthy moss green","hue":"green"}],"mono":[{"key":"ash_black","ko":"워싱 블랙","en":"washed ash black","hue":"black"},{"key":"black_ivory","ko":"블랙 앤 아이보리","en":"black with ivory trim","hue":"black"}],"jewel":[{"key":"ruby","ko":"루비","en":"glowing ruby red","hue":"red"},{"key":"tanzanite","ko":"탄자나이트","en":"deep tanzanite blue","hue":"blue"},{"key":"peridot","ko":"페리도트","en":"bright peridot green","hue":"green"}],"denim":[{"key":"black_denim","ko":"블랙 데님","en":"washed black denim","hue":"black"},{"key":"raw_denim","ko":"생지 데님","en":"dark raw-denim blue","hue":"blue"}],"pattern":[{"key":"breton","ko":"브레통 줄무늬","en":"a navy-and-cream Breton stripe","hue":"blue"},{"key":"toile","ko":"투알 무늬","en":"a blue-on-white toile print","hue":"blue"},{"key":"wine_paisley","ko":"와인 페이즐리","en":"a wine-red paisley print","hue":"red"},{"key":"camel_argyle","ko":"카멜 아가일","en":"a camel-and-cream argyle","hue":"brown"},{"key":"gold_stars","ko":"금빛 별무늬","en":"tiny gold stars on midnight blue","hue":"blue"}],"neutral":[{"key":"vanilla","ko":"바닐라","en":"pale vanilla cream","hue":"white"},{"key":"dove_greige","ko":"비둘기빛 그레이지","en":"soft dove greige","hue":"grey"}],"metallic":[{"key":"emerald_foil","ko":"에메랄드 포일","en":"emerald-green foil metallic","hue":"green"},{"key":"sapphire_foil","ko":"사파이어 포일","en":"sapphire-blue foil metallic","hue":"blue"}],"neon":[{"key":"neon_coral","ko":"네온 코랄","en":"neon coral","hue":"orange"},{"key":"neon_mint","ko":"네온 민트","en":"neon mint green","hue":"green"}],"dusty":[{"key":"dusty_mauve","ko":"더스티 모브","en":"dusty muted mauve","hue":"purple"},{"key":"dusty_teal","ko":"더스티 틸","en":"muted dusty teal","hue":"teal"}],"deep":[{"key":"deep_forest","ko":"딥 포레스트","en":"deep forest green","hue":"green"},{"key":"black_cherry","ko":"블랙 체리","en":"deep black-cherry red","hue":"red"}],"twotone":[{"key":"sky_choc","ko":"하늘 · 초콜릿","en":"sky blue and chocolate brown","hue":"blue","hues":["blue","brown"]},{"key":"pink_scarlet","ko":"핑크 · 레드","en":"soft pink and bright red","hue":"pink","hues":["pink","red"]},{"key":"lilac_olive","ko":"라일락 · 올리브","en":"soft lilac and olive green","hue":"purple","hues":["purple","green"]},{"key":"mint_wine","ko":"민트 · 와인","en":"pale mint and wine red","hue":"teal","hues":["teal","red"]}],"tonal":[{"key":"tonal_red","ko":"레드 톤온톤","en":"layered reds — rose red, crimson and deep wine","hue":"red","hues":["red"]},{"key":"tonal_ivory","ko":"아이보리 톤온톤","en":"layered off-whites — ivory, oat and pale sand","hue":"white","hues":["white"]},{"key":"tonal_teal","ko":"틸 톤온톤","en":"layered teals — seafoam, turquoise and deep teal","hue":"teal","hues":["teal"]}],"pop":[{"key":"choc_sky","ko":"초콜릿 + 하늘 포인트","en":"mostly chocolate brown with one clear sky-blue piece or trim","hue":"brown","hues":["brown","blue"]},{"key":"black_scarlet","ko":"블랙 + 레드 포인트","en":"mostly black with one bright red piece or trim","hue":"black","hues":["black","red"]},{"key":"white_lilac","ko":"화이트 + 라일락 포인트","en":"mostly crisp white with one soft lilac piece or trim","hue":"white","hues":["white","purple"]}],"block":[{"key":"block_sky","ko":"하늘 · 토마토 · 아이보리","en":"sky blue, tomato red and ivory","hue":"blue","hues":["blue","red","white"]},{"key":"block_plum","ko":"플럼 · 핑크 · 머스터드","en":"plum, hot pink and mustard","hue":"purple","hues":["purple","pink","yellow"]},{"key":"block_forest","ko":"포레스트 · 하늘 · 베이지","en":"forest green, pale blue and beige","hue":"green","hues":["green","blue","brown"]}]};
  var G = [{"key":"sorbet","ko":"소르베 · 과즙","en":"a fresh sorbet palette such as lemon sorbet, melon, grapefruit or mango","words":["sorbet","melon","grapefruit","mango","blueberry","lychee"],"shades":[{"key":"lemon_sorbet","ko":"레몬 소르베","en":"pale lemon-sorbet yellow","hue":"yellow"},{"key":"melon","ko":"멜론","en":"juicy melon green","hue":"green"},{"key":"grapefruit","ko":"자몽","en":"fresh grapefruit pink","hue":"pink"},{"key":"mango","ko":"망고","en":"ripe mango orange","hue":"orange"},{"key":"blueberry_milk","ko":"블루베리 우유","en":"milky blueberry purple","hue":"purple"},{"key":"lychee","ko":"리치","en":"soft lychee white","hue":"white"}]},{"key":"cozy","ko":"포근한 겨울톤","en":"a cosy winter palette such as snow white, cranberry, gingerbread or fir green","words":["snow-white","cranberry","gingerbread","glacier","fir-green","mulled-plum"],"shades":[{"key":"snow_white","ko":"눈 화이트","en":"soft snow-white","hue":"white"},{"key":"cranberry","ko":"크랜베리","en":"rich cranberry red","hue":"red"},{"key":"gingerbread","ko":"진저브레드","en":"warm gingerbread brown","hue":"brown"},{"key":"glacier","ko":"빙하 블루","en":"pale glacier blue","hue":"blue"},{"key":"fir_green","ko":"전나무 그린","en":"frosted fir-green","hue":"green"},{"key":"mulled_plum","ko":"뱅쇼 플럼","en":"warm mulled-plum purple","hue":"purple"}]},{"key":"aurora","ko":"오로라 · 홀로그램","en":"an iridescent finish such as opal, holographic silver, soap-bubble pink or oil-slick black","words":["opal","holographic","soap-bubble","oil-slick","pearlescent","aurora"],"shades":[{"key":"opal","ko":"오팔","en":"milky opal with a faint rainbow sheen","hue":"white"},{"key":"holo_silver","ko":"홀로그램 실버","en":"holographic silver with a rainbow sheen","hue":"grey"},{"key":"soap_pink","ko":"비눗방울 핑크","en":"iridescent soap-bubble pink","hue":"pink"},{"key":"oil_slick","ko":"오일슬릭 블랙","en":"oil-slick black with a violet-green sheen","hue":"black"},{"key":"pearl_lilac","ko":"진주 라일락","en":"pearlescent lilac","hue":"purple"},{"key":"aurora_teal","ko":"오로라 틸","en":"aurora teal with a violet glow","hue":"teal"}]}];
  if (!L) return;
  var by = function (k) { return L.filter(function (g) { return g.key === k; })[0]; };
  var fits = function (g, s) { return g.multi || !g.words || (!/,| and | or /.test(s.en) && g.words.some(function (w) { return new RegExp('\\b' + w + '\\b').test(s.en); })); };
  var W = {"metallic":["foil"],"neon":["neon coral","neon mint"],"dusty":["mauve","dusty teal"],"deep":["deep forest","black-cherry"]}; if (HUE) Object.keys(W).forEach(function (k) { var g = by(k); if (g && g.words) W[k].forEach(function (w) { if (g.words.indexOf(w) < 0) g.words.push(w); }); });
  var used = {}; L.forEach(function (g) { (g.shades || []).forEach(function (s) { used[s.key] = 1; }); });
  var put = function (g, s) { if (g && g.shades && !used[s.key] && fits(g, s)) { used[s.key] = 1; g.shades.push(s); } };
  Object.keys(A).forEach(function (k) { A[k].forEach(function (s) { put(by(k) || (HUE && k !== 'pattern' ? by(HUE[s.hue]) : null), s); }); });
  var at = L.length; L.some(function (g, i) { if (g.line) { at = i; return true; } });
  G.forEach(function (g) { if (by(g.key)) return; var r = { key: g.key, ko: g.ko, en: g.en }; if (HUE) { r.words = g.words; r.card = ''; } r.shades = g.shades; L.splice(at++, 0, r); });
})((typeof window !== 'undefined' ? window : globalThis).AtelierSpec);
/* ── casual-colors end ── */
