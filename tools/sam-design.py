#!/usr/bin/env python3
"""삼국지 설계표(data/sam-design.json) — 장수 목록을 게임(draft.html)에서 받아 채우고, 칸이 다 찼는지 본다(2026-11-02).

  python3 tools/sam-design.py seed    게임의 장수 표(C)·일화(LORE)·낙관(SEAL)에서 장수를 받는다.
                                      손으로 적은 칸(en·title·traits·hold·look·worlds·designed)은 지키고, 비었으면 채운다.
                                      외형(look)이 없는 장수는 세력 팔레트·역할·능력치로 돌려 적는다(designed: "auto").
  python3 tools/sam-design.py check   어휘(lib/look-spec.js · lib/prompt-spec.js 의 FACE_DESIGN)와 칸을 본다.
  python3 tools/sam-design.py approve <장수>…        시안(draft)을 확정(hand)으로 — 사용자가 「좋아」 한 장수
  python3 tools/sam-design.py redo <장수> <까닭>      다시 설계 요청 — redo 칸에 까닭. 다음 설계자가 까닭을 읽고 새 시안을 쓴다
  python3 tools/sam-design.py status                 상태별 수 · 다시 설계 요청 목록
  python3 tools/sam-design.py reface                 외형 문구 늘리기(2026-11-29, core v9) — 그림 없는 시안 장수만(1안을 고치므로 옛 판 그림도 잠근다): 비슷한 옛 값을 새 값으로 다듬고 광대 · 눈 간격 · 눈매 디테일을 더한다
  python3 tools/sam-design.py rehair                 머리 다시 나누기(2026-11-14) — 확정 · 그림 있는 장수(어느 판이든 — 1안)는 두고 나머지 세 세계 머리를 47가지에서
  python3 tools/sam-design.py alt [<장수>…] [--redo]  우리 2안(2026-11-29) — 이름이 없으면 지금 판(style.json edition — 기본 화풍 2판) 그림이 없는 장수 모두(옛 판 그림 장수도 — 1안은 그대로, 2안이 있으면 건너뛴다), 이름을 주면 그 장수(지금 판에 그린 장수를 다시 그릴 때).
                                                     look.alt 에 1안과 얼굴 · 헤어 · 머리색 · 체형 · 옷 실루엣이 다 다른 둘째 설계를 짓는다(1안은 그대로)
  python3 tools/sam-design.py hairdetail [<장수>…] [--redo]  가르마 · 머리 길이(2026-11-29, core v10) — 이름이 없으면 지금 판 그림이 없는 장수의 1안 · 2안(옛 판 그림 장수는 2안만), 이름을 주면 그 장수(다시 그릴 때 — 옛 판 그림 장수는 2안만).
                                                     길이는 헤어스타일 글에 길이가 없는 스타일에만(LENGTH_OF), 가르마는 앞머리가 가르마를 드러낼 때만(PARTING_OF). 맞는 값은 둔다(--redo 면 다시 고른다)
  python3 tools/sam-design.py reshape                세계컷 확장(2026-11-29, core v11) — 그림이 하나도 없는 장수의 1안만: 비슷한 옛 체형 · 헤어 일부를 새 값으로(요약 · 까닭에 이름이 나온 값은 그대로,
                                                     요약의 체형 이름은 같이 바꾼다) · 의상 디테일 둘(outfit_detail). 한 번만(look.reshape 가 있으면 건너뛴다)
  python3 tools/sam-design.py pick <장수> <세계> <1|2>  그 세계에서 고른 안 — 2 면 look.pick.<세계> = 2(조립부가 2안으로 짓는다), 1 이면 지운다
  python3 tools/sam-design.py picks [--check]          그림 저장소 기록(generation.variant — ours1 · ours2 · gpt1 · gpt2)에서 세계마다 고른 안을 look.pick 에 맞춘다(GPT 세션 길 뒤)

설계 상태(사용자 2026-11-02 「손 설계가 마음에 안 들면 다시 설계」 · 「가로 진행」 — 시안 상태로도 그린다):
  auto  — 자동 설계(seed 가 세력 팔레트 · 역할 · 열쇠로 돌렸다). 그리기 전에 시안으로 올린다
  draft — 시안. title · traits · hold · look(+why) · summary.ko 를 손으로 적었고 사용자가 아직 안 봤다. 그려도 된다
  hand  — 확정. 사용자가 보고 좋다고 했다
  redo  — {why, date} 가 있으면 다시 설계 요청. 새 시안을 쓸 때 앞 설계를 history 에 넣고 redo 를 지운다

게임 파일은 읽기만 한다 — 게임은 그대로 둔다(사용자 2026-11-02 「기존 게임은 그대로 두고」).
사실(이름·세력·역할·능력치·일화·낙관)은 게임 표에서만 온다 — 게임 표에 없는 공방 장수는 extra 칸(까닭 · 출처)을 적은 장수뿐이다(2026-11-17 손휴 · 2026-11-18 새 장수 1묶음 14명 · 2묶음 27명). 영문 이름(en)은 한어 병음 표기, 이 파일의 ROMAN 에 있다.
"""
import datetime, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESIGN = os.path.join(ROOT, 'data', 'sam-design.json')
GAME = os.path.join(ROOT, 'draft.html')   # 게임 — 2026-11-02 첫 화면(index.html)을 세우며 내용 그대로 옮겼다
WORLDS = ['samguk', 'fantasy', 'mecha']
STATES = ['auto', 'draft', 'hand']   # 자동 · 시안 · 확정
FACTION_OF = {'위': 'wei', '촉': 'shu', '오': 'wu', '군웅': 'qun'}
ROLE_OF = {'군주': 'lord', '무장': 'general', '책사': 'strategist', '문관': 'official'}

# 한어 병음 — 게임의 한글 이름 그대로 열쇠(성씨 한자는 게임 SEAL 과 맞다). 부인·씨 칭호는 Lady 로.
ROMAN = {
 '유비': 'Liu Bei', '관우': 'Guan Yu', '장비': 'Zhang Fei', '조운': 'Zhao Yun', '마초': 'Ma Chao', '황충': 'Huang Zhong', '제갈량': 'Zhuge Liang', '방통': 'Pang Tong',
 '법정': 'Fa Zheng', '서서': 'Xu Shu', '강유': 'Jiang Wei', '위연': 'Wei Yan', '마대': 'Ma Dai', '관평': 'Guan Ping', '장포': 'Zhang Bao', '관흥': 'Guan Xing', '왕평': 'Wang Ping',
 '유봉': 'Liu Feng', '왕보': 'Wang Fu', '조루': 'Zhao Lei', '요화': 'Liao Hua', '엄안': 'Yan Yan', '장익': 'Zhang Yi', '진식': 'Chen Shi', '관색': 'Guan Suo', '종예': 'Zong Yu',
 '이적': 'Yi Ji', '제갈첨': 'Zhuge Zhan', '주창': 'Zhou Cang', '간옹': 'Jian Yong', '미부인': 'Lady Mi', '감부인': 'Lady Gan', '미축': 'Mi Zhu', '손건': 'Sun Qian', '이엄': 'Li Yan',
 '마량': 'Ma Liang', '마속': 'Ma Su', '비의': 'Fei Yi', '동윤': 'Dong Yun', '장완': 'Jiang Wan', '황월영': 'Huang Yueying', '유선': 'Liu Shan',
 '조조': 'Cao Cao', '하후돈': 'Xiahou Dun', '하후연': 'Xiahou Yuan', '조창': 'Cao Zhang', '조앙': 'Cao Ang', '조인': 'Cao Ren', '조홍': 'Cao Hong', '장료': 'Zhang Liao',
 '서황': 'Xu Huang', '장합': 'Zhang He', '악진': 'Yue Jin', '우금': 'Yu Jin', '전위': 'Dian Wei', '허저': 'Xu Chu', '방덕': 'Pang De', '순욱': 'Xun Yu', '순유': 'Xun You',
 '곽가': 'Guo Jia', '가후': 'Jia Xu', '정욱': 'Cheng Yu', '사마의': 'Sima Yi', '등애': 'Deng Ai', '종회': 'Zhong Hui', '조비': 'Cao Pi', '조예': 'Cao Rui', '조식': 'Cao Zhi',
 '유엽': 'Liu Ye', '장춘화': 'Zhang Chunhua', '왕원희': 'Wang Yuanji', '신헌영': 'Xin Xianying', '왕이': 'Wang Yi', '견씨': 'Lady Zhen', '진군': 'Chen Qun', '전예': 'Tian Yu',
 '만총': 'Man Chong', '이전': 'Li Dian', '문빙': 'Wen Pin', '하후현': 'Xiahou Xuan', '학소': 'Hao Zhao', '조휴': 'Cao Xiu', '조환': 'Cao Huan', '장패': 'Zang Ba', '조진': 'Cao Zhen',
 '화흠': 'Hua Xin', '왕랑': 'Wang Lang', '장수': 'Zhang Xiu',
 '손견': 'Sun Jian', '손책': 'Sun Ce', '손권': 'Sun Quan', '주유': 'Zhou Yu', '노숙': 'Lu Su', '여몽': 'Lü Meng', '육손': 'Lu Xun', '태사자': 'Taishi Ci', '감녕': 'Gan Ning',
 '황개': 'Huang Gai', '조무': 'Zu Mao', '정보': 'Cheng Pu', '한당': 'Han Dang', '주태': 'Zhou Tai', '서성': 'Xu Sheng', '문호': 'Wen Hu', '당자': 'Tang Zi', '정봉': 'Ding Feng',
 '능통': 'Ling Tong', '능조': 'Ling Cao', '장흠': 'Jiang Qin', '육항': 'Lu Kang', '장소': 'Zhang Zhao', '고옹': 'Gu Yong', '제갈근': 'Zhuge Jin', '우번': 'Yu Fan', '감택': 'Kan Ze',
 '여범': 'Lü Fan', '보즐': 'Bu Zhi', '장굉': 'Zhang Hong', '전종': 'Quan Cong', '손환': 'Sun Huan', '주방': 'Zhou Fang', '손상향': 'Sun Shangxiang', '오국태': 'Lady Wu',
 '대교': 'Da Qiao', '소교': 'Xiao Qiao', '진무': 'Chen Wu', '여대': 'Lü Dai', '하제': 'He Qi', '주치': 'Zhu Zhi', '동습': 'Dong Xi', '반장': 'Pan Zhang',
 '여포': 'Lü Bu', '동탁': 'Dong Zhuo', '원소': 'Yuan Shao', '원술': 'Yuan Shu', '엄강': 'Yan Gang', '관정': 'Guan Jing', '전해': 'Tian Kai', '공손범': 'Gongsun Fan',
 '공손찬': 'Gongsun Zan', '유표': 'Liu Biao', '유장': 'Liu Zhang', '마등': 'Ma Teng', '한수': 'Han Sui', '장각': 'Zhang Jiao', '채옹': 'Cai Yong', '채문희': 'Cai Wenji',
 '초선': 'Diaochan', '진궁': 'Chen Gong', '공융': 'Kong Rong', '원담': 'Yuan Tan', '원희': 'Yuan Xi', '원상': 'Yuan Shang', '봉기': 'Feng Ji', '신평': 'Xin Ping', '전풍': 'Tian Feng',
 '저수': 'Ju Shou', '심배': 'Shen Pei', '곽도': 'Guo Tu', '안량': 'Yan Liang', '문추': 'Wen Chou', '고람': 'Gao Lan', '장연': 'Zhang Yan', '화웅': 'Hua Xiong', '노식': 'Lu Zhi',
 '황보숭': 'Huangfu Song', '주준': 'Zhu Jun', '올돌골': 'Wutugu', '타사대왕': 'King Duosi', '맹우': 'Meng You', '엄여': 'Yan Yu', '맹획': 'Meng Huo', '축융': 'Lady Zhurong',
 '좌자': 'Zuo Ci', '화타': 'Hua Tuo', '관녕': 'Guan Ning', '사마휘': 'Sima Hui', '관로': 'Guan Lu', '이유': 'Li Ru', '이각': 'Li Jue', '곽사': 'Guo Si', '서영': 'Xu Rong',
 '왕윤': 'Wang Yun', '황조': 'Huang Zu', '왕광': 'Wang Kuang', '장훈': 'Zhang Xun', '교유': 'Qiao Rui', '양강': 'Yang Gang', '한윤': 'Han Yin', '기령': 'Ji Ling',
 '순우경': 'Chunyu Qiong', '호거아': "Hu Che'er", '염포': 'Yan Pu', '양송': 'Yang Song', '장로': 'Zhang Lu', '고순': 'Gao Shun', '국의': 'Qu Yi', '진규': 'Chen Gui', '진등': 'Chen Deng',
 '포신': 'Bao Xin', '도겸': 'Tao Qian', '한복': 'Han Fu', '관해': 'Guan Hai', '장보': 'Zhang Bao', '장량': 'Zhang Liang', '우길': 'Yu Ji', '엄백호': 'Yan Baihu', '장제': 'Zhang Ji',
 '번조': 'Fan Chou', '추씨': 'Lady Zou', '장선': 'Zhang Xian', '동승': 'Dong Cheng', '염행': 'Yan Xing', '하진': 'He Jin', '장막': 'Zhang Miao', '순심': 'Xun Chen', '유우': 'Liu Yu',
 '한현': 'Han Xuan', '유요': 'Liu Yao', '장임': 'Zhang Ren', '황권': 'Huang Quan', '오의': 'Wu Yi', '맹달': 'Meng Da', '장송': 'Zhang Song', '허유': 'Xu You', '진림': 'Chen Lin',
 '괴량': 'Kuai Liang', '괴월': 'Kuai Yue', '채모': 'Cai Mao', '유기': 'Liu Qi', '후성': 'Hou Cheng', '송헌': 'Song Xian', '위속': 'Wei Xu', '문앙': 'Wen Yang', '문흠': 'Wen Qin',
 '곽회': 'Guo Huai', '진태': 'Chen Tai', '사마사': 'Sima Shi', '사마소': 'Sima Zhao', '관구검': 'Guanqiu Jian', '왕기': 'Wang Ji', '양호': 'Yang Hu', '두예': 'Du Yu', '가충': 'Jia Chong',
 '가규': 'Jia Kui', '사마염': 'Sima Yan', '하후패': 'Xiahou Ba', '제갈각': 'Zhuge Ke', '주환': 'Zhu Huan', '등지': 'Deng Zhi', '이회': 'Li Hui', '나헌': 'Luo Xian', '유심': 'Liu Chen',
 '부첨': 'Fu Qian', '마충': 'Ma Zhong', '장억': 'Zhang Ni', '육개': 'Lu Kai', '손호': 'Sun Hao', '주연': 'Zhu Ran', '손등': 'Sun Deng', '손준': 'Sun Jun', '손침': 'Sun Chen',
 '종요': 'Zhong Yao', '여건': 'Lü Qian', '제갈탄': 'Zhuge Dan', '미방': 'Mi Fang', '여령기': 'Lü Lingqi', '진도': 'Chen Dao', '유파': 'Liu Ba', '양의': 'Yang Yi', '동소': 'Dong Zhao',
 '유복': 'Liu Fu', '신비': 'Xin Pi', '낙통': 'Luo Tong', '고담': 'Gu Tan', '장승': 'Zhang Cheng', '장양': 'Zhang Yang', '사섭': 'Shi Xie', '왕준': 'Wang Jun', '손휴': 'Sun Xiu',
 # 새 장수 1묶음(2026-11-18 — 게임 표에 없는 공방 장수, extra 칸)
 '공손도': 'Gongsun Du', '공손강': 'Gongsun Kang', '공손연': 'Gongsun Yuan', '유벽': 'Liu Pi', '공도': 'Gong Du', '번능': 'Fan Neng', '우미': 'Yu Mi', '장영': 'Zhang Ying',
 '주흔': 'Zhou Xin', '사휘': 'Shi Hui', '사일': 'Shi Yi', '장위': 'Zhang Wei', '양임': 'Yang Ren', '양앙': 'Yang Ang',
 # 새 장수 2묶음(2026-11-18 — 얇은 세력 · 263년 판 보강)
 '뇌박': 'Lei Bo', '진란': 'Chen Lan', '염상': 'Yan Xiang', '유훈': 'Liu Xun', '성공영': 'Chenggong Ying', '마휴': 'Ma Xiu', '마철': 'Ma Tie', '양추': 'Yang Qiu', '성의': 'Cheng Yi',
 '유언': 'Liu Yan', '냉포': 'Leng Bao', '방희': 'Pang Xi', '오반': 'Wu Ban', '유종': 'Liu Cong', '왕찬': 'Wang Can', '한숭': 'Han Song', '유반': 'Liu Pan', '학맹': 'Hao Meng',
 '조성': 'Cao Xing', '조표': 'Cao Bao', '제갈상': 'Zhuge Shang', '황호': 'Huang Hao', '초주': 'Qiao Zhou', '복양흥': 'Puyang Xing', '시적': 'Shi Ji', '위관': 'Wei Guan', '사마망': 'Sima Wang',
 # 새 장수 3묶음 앞쪽(2026-11-18 — 위 · 오, 연의의 하후은 · 하후걸 포함)
 '조상': 'Cao Shuang', '조방': 'Cao Fang', '조모': 'Cao Mao', '하후상': 'Xiahou Shang', '하후무': 'Xiahou Mao', '하후은': 'Xiahou En', '하후걸': 'Xiahou Jie', '주령': 'Zhu Ling',
 '왕쌍': 'Wang Shuang', '차주': 'Che Zhou', '장기': 'Zhang Ji', '양부': 'Yang Fu', '양수': 'Yang Xiu', '최염': 'Cui Yan', '모개': 'Mao Jie', '변씨': 'Lady Bian', '예형': 'Mi Heng',
 '손익': 'Sun Yi', '손소': 'Sun Shao', '육적': 'Lu Ji', '설종': 'Xue Zong', '손량': 'Sun Liang', '보연사': 'Bu Lianshi', '손노반': 'Sun Luban',
 # 3묶음 뒤쪽(2026-11-18) — 촉 · 남만 · 군웅 · 연의 · 전승 인물(답돈 · 가비능 · 어부라 · 사마가는 위키백과 영문 표기)
 '황승언': 'Huang Chengyan', '향총': 'Xiang Chong', '부사인': 'Fu Shiren', '사마가': 'Shamoke', '관은병': 'Guan Yinping', '포삼랑': 'Bao Sanniang',
 '옹개': 'Yong Kai', '고정': 'Gao Ding', '화만': 'Hua Man', '동백': 'Dong Bai', '형도영': 'Xing Daorong', '반봉': 'Pan Feng', '무안국': 'Wu Anguo',
 '유섭': 'Yu She', '고간': 'Gao Gan', '견초': 'Qian Zhao', '답돈': 'Tadun', '양봉': 'Yang Feng', '한섬': 'Han Xian', '장초': 'Zhang Chao',
 '장홍': 'Zang Hong', '유대': 'Liu Dai', '교모': 'Qiao Mao', '가비능': 'Kebineng', '어부라': 'Yufuluo',
}
# 남만 — 피부 톤을 남방으로 기운다(외형 자동 돌림만). 2026-11-18 남중 · 무릉의 오랑캐 왕과 남만 공주(고정 · 화만 · 사마가)도
SOUTH = {'올돌골', '타사대왕', '맹우', '맹획', '축융', '고정', '화만', '사마가'}

# ── 자동 외형 — 세력 팔레트에서 머리·눈 색, 역할에서 인상, 열쇠로 돌림. 손으로 적은 look 은 건드리지 않는다 ──
HAIR_COLOR = {
 'wei': ['jet_black', 'blue_black', 'navy', 'silver_white', 'ash_gray', 'royal_blue', 'ink_blue'],
 'shu': ['jet_black', 'ink_green', 'chestnut', 'grass_green', 'teal', 'jade_green', 'dark_brown'],
 'wu': ['crimson', 'wine_red', 'dark_auburn', 'flame_orange', 'bright_red', 'copper', 'jet_black'],
 'qun': ['plum_black', 'violet', 'royal_purple', 'antique_gold', 'silver_white', 'bronze', 'jet_black', 'sunset_pink'],
}
EYE_COLOR = {
 'wei': ['steel_blue', 'ice_blue', 'navy', 'graphite_grey', 'violet'],
 'shu': ['emerald', 'forest_green', 'leaf_green', 'amber', 'gold'],
 'wu': ['crimson', 'amber', 'ember', 'gold', 'coral'],
 'qun': ['violet', 'gold', 'amber', 'crimson', 'teal'],
}
# 볼륨 · 굴곡이 있는 체형만(사용자 2026-11-02 「체형을 전체적으로 볼륨감과 굴곡감이 느껴지게」). check 가 이 밖의 체형을 막는다
# 2026-11-03 사용자 「외형 관련 분류가 부족하면 더 추가해도 괜찮아 … 돌려쓰는 입장이라 겹치는게 있을 수 밖에」 — 체형 · 머리 · 앞머리 · 얼굴형 · 눈매 · 눈썹 · 코 · 입술을 늘렸다
BODY = ['hourglass', 'voluptuous', 'curvy_athletic', 'busty_slender', 'curvy', 'tall_curvy', 'strong_curvy', 'petite_curvy', 'pear_curvy', 'willowy_curvy', 'lean_toned', 'petite_voluptuous',
        'athletic_hourglass', 'soft_plush', 'long_legged_curvy', 'muscular_curvy', 'wasp_waist', 'top_heavy_slim']
# 2026-11-29 core v11 — 체형 여섯(사용자 「가장 눈에 띄는 변화는 실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고」).
# 모두 볼륨 · 굴곡이 있는 꼴(top_heavy_slim 은 busty_slender 처럼 가슴 볼륨 — 골반은 좁다)이라 이 공방 체형 규칙 안에 든다. 무게는 비슷한 옛 체형 쪽(근육형은 strong_curvy 처럼 드물게)
# lean_toned(슬림 근육형 — 은은한 11자 복근) 은 2026-11-12 사용자 「여성의 11자 복근이나, 날씬한 근육이 있는 체형」,
# petite_voluptuous(아담한 풍만형) 은 같은 날 「키는 좀 작게하고 볼륨감은 키워줘」 → 「새 체형으로 넣어서 왕원희에게 주고」 — 처음엔 손으로만(무게 0).
# 같은 날 「다른 공방 케릭터설계 자동배분에는 써줘 케릭터 추가될 때 분배가 되지 않아?」 — 드문 쪽 무게 2 로 자동 돌림에도 넣었다.
# 돌림은 look 이 없는 새 장수만(seed) — 이미 적힌 장수의 체형은 그대로다
BODY_W = [5, 5, 4, 3, 3, 3, 1, 1, 3, 3, 2, 2, 3, 2, 3, 1, 3, 2]
# 체형 이름(요약 summary.ko 끝 칸 · 도구 tools/add-generals.py 가 같이 쓴다)
BODY_KO = {'hourglass': '모래시계형', 'voluptuous': '풍만형', 'curvy_athletic': '탄탄한 굴곡형', 'busty_slender': '가늘고 풍만한 형', 'curvy': '굴곡형',
           'tall_curvy': '장신 굴곡형', 'strong_curvy': '건장한 굴곡형', 'petite_curvy': '아담한 굴곡형', 'pear_curvy': '골반 굴곡형',
           'willowy_curvy': '낭창한 굴곡형', 'lean_toned': '슬림 근육형', 'petite_voluptuous': '아담한 풍만형',
           'athletic_hourglass': '탄탄한 모래시계형', 'soft_plush': '말랑한 풍만형', 'long_legged_curvy': '롱다리 굴곡형', 'muscular_curvy': '근육 굴곡형',
           'wasp_waist': '개미허리형', 'top_heavy_slim': '가슴 볼륨 슬림형'}
# 헤어 이름(core v11 새 열둘 — 문서 · 설계 까닭에)
HAIR_KO = {'high_ponytail': '높은 포니테일', 'braided_pigtails': '땋은 양갈래', 'french_braid': '프렌치 브레이드', 'bubble_ponytail': '버블 포니테일',
           'bun_tails': '꼬리 달린 쌍번', 'butterfly_layers': '버터플라이 레이어드', 'blunt_long': '일자 긴 머리', 'crimped_waves': '잔물결 크림프',
           'bob_tails': '옆가닥 단발', 'wavy_bob': '웨이브 단발', 'half_up_buns': '반묶음 쌍번', 'side_shaved_braid': '한쪽 민 땋은 머리'}
# 인상 열네 열쇠(2026-11-23 사용자 「다 넣어주고 공방 다 적용해줘」 — 섹시 · 도발 · 퇴폐 · 팜파탈 …)도 역할마다 어울리는 것을 돌림에 넣었다. 돌림은 look 이 없는 새 장수만
IMPRESSION = {
 'lord': ['regal', 'glamorous', 'elegant', 'mature', 'cool', 'fierce', 'haughty', 'femme_fatale', 'confident', 'icy'],
 'general': ['fierce', 'rugged', 'sharp', 'stoic', 'boyish', 'cool', 'cheerful', 'glamorous', 'confident', 'sassy', 'icy', 'provocative'],
 'strategist': ['cool', 'elegant', 'languid', 'sharp', 'mature', 'melancholic', 'androgynous', 'femme_fatale', 'mysterious', 'mischievous', 'dreamy', 'decadent'],
 'official': ['soft', 'elegant', 'stoic', 'innocent', 'cheerful', 'mature', 'cute', 'shy', 'wistful', 'coquettish', 'dreamy', 'seductive'],
}
EXPR = {
 'lord': ['confident', 'proud', 'calm', 'cold_smile', 'determined'],
 'general': ['determined', 'confident', 'serious', 'smug', 'proud', 'focused'],   # laughing 은 뺐다(2026-11-03 「호탕하게 웃는 얼굴은 빼자」)
 'strategist': ['calm', 'half_smile', 'pensive', 'smug', 'curious', 'cold_smile'],
 'official': ['gentle', 'calm', 'soft_smile', 'serious', 'focused', 'pensive'],
}
SKIN = ['fair', 'porcelain', 'warm_beige', 'olive', 'golden_tan', 'fair', 'warm_beige']
SKIN_SOUTH = ['golden_tan', 'bronze', 'deep_brown']
AXES = {
 'age': ['early_20s', 'mid_20s', 'late_20s'],   # 2026-11-08 사용자 「장수들 기본 나이 설계를 지금보다 한단계 어리게」 — early_30s 를 뺐다(있던 장수는 한 단계씩 내림)
 'eye_size': ['small', 'medium', 'large'], 'eye_tilt': ['up', 'level', 'down'],
 'mark': ['bare', 'mole_eye', 'winged_liner', 'red_lip', 'freckles', 'blush', 'smoky', 'gloss', 'scar', 'dark_lip', 'sun_kissed', 'mole_cheek'],   # 2026-11-29 core v9 — 보조개는 없다
 'brows': ['straight_thick', 'arched_thin', 'soft_round', 'angled_sharp', 'low_heavy', 'feathered', 'straight_thin', 'high_arched', 'straight_short', 'thick_arched', 'faint'],
 'nose': ['small_button', 'straight_narrow', 'aquiline', 'broad_soft', 'upturned', 'high_bridge', 'petite_straight', 'snub', 'pointed_tip'],
 'lips': ['full_wide', 'thin_long', 'small_bow', 'heart_full', 'plush_pout', 'thin_bow', 'soft_medium', 'm_lip', 'downturned', 'cat_mouth'],   # wide_smile(크게 웃는 입)은 뺐다 — 2026-11-03 「호탕하게 웃는 얼굴은 빼자」
}
PER_WORLD = {
 'hair': ['long_straight', 'long_wavy', 'ponytail', 'braids', 'voluminous', 'side_swept', 'bob', 'twin_tails', 'short_crop', 'updo_bun',
          'half_up', 'low_ponytail', 'side_ponytail', 'side_braid', 'braided_crown', 'hime_cut', 'wolf_cut', 'pixie', 'double_buns', 'chignon', 'long_layered', 'lob', 'messy_bun',
          # 2026-11-14 사용자 「머리 스타일을 더 늘려서 재분배도 가능할까?」 → 「응 그렇게 진행해줘」 — 결의 머리 여섯 · 과장된 게임풍 열 · 원소공방 여덟
          'topknot_tails', 'twin_loops', 'cloud_updo', 'tilted_bun', 'ribbon_low_tail', 'segmented_tail',
          'drill_curls', 'giant_twin_tails', 'giant_braid', 'floor_length', 'spiky_wild', 'lion_mane', 'jellyfish_cut', 'windswept_long', 'triple_tails', 'horn_locks',
          'undercut_sweep', 'asymmetric_bob', 'mermaid_waves', 'long_curly', 'slicked_back', 'shag_layers', 'flipped_shoulder', 'finger_waves',
          # 2026-11-29 core v11 — 헤어 열둘(사용자 「… 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고」)
          'high_ponytail', 'braided_pigtails', 'french_braid', 'bubble_ponytail', 'bun_tails', 'butterfly_layers', 'blunt_long', 'crimped_waves',
          'bob_tails', 'wavy_bob', 'half_up_buns', 'side_shaved_braid'],
 # 길고 각진 쪽(long · square_soft · angular)은 돌림에서 뺀다 — 어휘엔 남는다(2026-11-03 「손책 … 일상컷 얼굴이 길고 각지고 못생기게」)
 'face_shape': ['oval', 'heart', 'diamond', 'round', 'v_line', 'inverted_triangle', 'baby_face'],
 'eyes': ['almond_wide', 'narrow_upturned', 'round_large', 'droopy_soft', 'deep_set', 'monolid_long', 'phoenix', 'hooded', 'cat', 'peach_blossom', 'fox', 'doe', 'sleepy', 'double_lid'],
 'bangs': ['none', 'straight', 'side_swept', 'curtain', 'one_eye', 'parted', 'choppy', 'wispy', 'baby', 'side_locks', 'asymmetric', 'swept_back'],
}


def hkey(s):
    x = 0
    for ch in s:
        x = (x * 31 + ord(ch)) % 1000003
    return x


def pick(lst, key, salt):
    return lst[(hkey(key) + salt * 7919) % len(lst)]


def weighted(lst, w, key, salt):
    tot = sum(w)
    r = (hkey(key) + salt * 104729) % tot
    for v, k in zip(lst, w):
        if r < k:
            return v
        r -= k
    return lst[-1]


# 눈 크기 · 눈꼬리가 세계별 눈 모양과 부딪치면 그 세계에서만 맞춘다 — 모양을 살린다
# (사용자 2026-11-10 「크고 둥근 눈으로」 · 「삼국지 설계표도 다 수정해줘」 — 문앙 eye_size small + 무협 round_large 가
#  「smaller, narrower eyes … — large round eyes」 로 한 줄에 나갔다. tests/look-spec.cjs 가 같은 규칙을 본다)
EYE_SIZE_FIX = {('small', 'round_large'): 'large', ('small', 'almond_wide'): 'medium',
                ('large', 'narrow_upturned'): 'medium', ('large', 'phoenix'): 'medium', ('large', 'monolid_long'): 'medium',
                ('small', 'doe'): 'large', ('large', 'fox'): 'medium', ('small', 'double_lid'): 'medium'}   # 새 눈(2026-11-29 core v9)
EYE_TILT_FIX = {('down', 'narrow_upturned'): 'up', ('down', 'phoenix'): 'up', ('down', 'cat'): 'up', ('up', 'droopy_soft'): 'down', ('down', 'fox'): 'up'}


def fix_eye_clash(look):
    """look.worlds.<세계>.face 에 eye_size · eye_tilt 를 덮어 써서 부딪침을 없앤다. 고친 자리 목록을 돌려준다"""
    out = []
    for w, lw in (look.get('worlds') or {}).items():
        f = dict(look.get('face') or {}, **(lw.get('face') or {}))
        for key, table in (('eye_size', EYE_SIZE_FIX), ('eye_tilt', EYE_TILT_FIX)):
            to = table.get((f.get(key), f.get('eyes')))
            if to:
                lw.setdefault('face', {})[key] = to
                out.append((w, key, f.get(key), to, f.get('eyes')))
    return out


def auto_look(g):
    k, fac, role = g['key'], g['faction'], g['role']
    face = {'eye_color': pick(EYE_COLOR[fac], k, 2), 'impression': pick(IMPRESSION[role], k, 3), 'expr': pick(EXPR[role], k, 4),
            'skin_tone': pick(SKIN_SOUTH if k in SOUTH else SKIN, k, 5)}
    for i, (a, lst) in enumerate(AXES.items()):
        face[a] = pick(lst, k, 11 + i)
    sil = {'body': weighted(BODY, BODY_W, k, 1), 'hair_color': pick(HAIR_COLOR[fac], k, 6)}
    worlds = {}
    for wi, w in enumerate(WORLDS):
        # 세계마다 다른 사람 — 헤어·얼굴형·눈·앞머리를 세계마다 다른 칸으로(세 세계가 겹치지 않게 걸음을 띄운다)
        ws = {}
        for j, (a, lst) in enumerate(PER_WORLD.items()):
            base = (hkey(k) + 31 * j) % len(lst)
            ws[a] = lst[(base + wi * (2 + j % 2)) % len(lst)]
        worlds[w] = {'silhouette': {'hair': ws['hair'], 'bangs': ws['bangs']}, 'face': {'face_shape': ws['face_shape'], 'eyes': ws['eyes']}}
        # 메카 올림머리를 포니테일로 바꾸던 줄은 뺐다(2026-11-14 사용자 「메카쪽에 올림머리 들어가도 돼」)
    look = {'face': face, 'silhouette': sil, 'worlds': worlds}
    fix_eye_clash(look)
    return {'face': face, 'silhouette': sil, 'worlds': look['worlds'],
            'why': '자동 — 세력 팔레트에서 머리·눈 색, 역할에서 인상·표정, 나머지는 장수 열쇠로 돌렸다. 세계마다 헤어·앞머리·얼굴형·눈이 다르다(세계마다 다른 사람). 손으로 고치면 designed 를 hand 로.'}


def read_game():
    s = open(GAME, encoding='utf-8').read()
    def grab_obj(name):
        i = s.index('var ' + name + '=')
        j = s.index('\n', i)
        line = s[i + len('var ' + name + '='):j].strip().rstrip(';')
        return json.loads(line)
    i = s.index('var C=[')
    j = s.index('];', i)
    body = s[i + 6:j + 1]
    rows = json.loads(body)
    return rows, grab_obj('LORE'), grab_obj('SEAL')


def load():
    with open(DESIGN, encoding='utf-8') as f:
        return json.load(f)


def save(d):
    with open(DESIGN, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
        f.write('\n')


def seed():
    d = load()
    rows, lore, seal = read_game()
    old = {g['key']: g for g in d.get('generals', [])}
    out = []
    for r in rows:
        name, fac, role, lead, war, intel, pol = r
        g = old.get(name, {})
        g.update({'key': name, 'faction': FACTION_OF[fac], 'role': ROLE_OF[role],
                  'stats': {'lead': lead, 'war': war, 'int': intel, 'pol': pol}})
        if lore.get(name):
            g['lore'] = lore[name]
        if seal.get(name):
            g['seal'] = seal[name]
        g.setdefault('en', ROMAN.get(name, ''))
        if not g.get('look'):
            g['look'] = auto_look(g)
            g['designed'] = 'auto'
        g.setdefault('designed', 'auto')
        out.append(g)
    order = ['key', 'en', 'faction', 'role', 'camp', 'stats', 'seal', 'lore', 'designed', 'design_by', 'design_date', 'redo', 'summary', 'title', 'traits', 'hold', 'look', 'worlds', 'history']
    # extra 가 적힌 장수(게임 표에 없는 공방 장수 — 손휴)는 지킨다: 옛 차례에서 바로 앞에 있던 장수 뒤에 다시 끼운다
    prev = None
    for g in d.get('generals', []):
        if g.get('extra'):
            at = next((i for i, x in enumerate(out) if x['key'] == prev), len(out) - 1)
            out.insert(at + 1, g)
        prev = g['key']
    d['generals'] = [{k: g[k] for k in order if k in g} | {k: v for k, v in g.items() if k not in order} for g in out]
    save(d)
    print('장수 %d — %s' % (len(out), ' · '.join('%s %d' % (st, sum(1 for g in out if g['designed'] == st)) for st in STATES)))


def vocab():
    js = "global.window=global;require('./lib/prompt-spec.js');require('./lib/look-spec.js');const T=window.AtelierSpec;" \
         "const F=T.FACE_DESIGN||{};const o={};for(const k in T.VOCAB_EN)o[k]=Object.keys(T.VOCAB_EN[k]);" \
         "for(const k of ['age','impression','skin_tone','eye_size','eye_tilt','mark','bangs','cheeks','eye_spacing','eye_detail','parting','hair_length'])o[k]=Object.keys(F[k]||{});o.expr=Object.keys(T.EXPRESSION_DETAIL||{});" \
         "o.hair_text=T.VOCAB_EN.hair;console.log(JSON.stringify(o))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


# ── 가르마 · 머리 길이(2026-11-29) ───────────────────────────────────────────────────
# 사용자 「머리길이, 가르마는 설계에서 안들어갔구나」 → (가르마 칸 — 앞머리가 가르마를 덮을 땐 안 붙임 · 길이는 헤어스타일 글에 길이가 없는 스타일에만 ·
# 안 그린 사람 1안 · 2안에만 · GPT 는 헤어스타일 자유 글에) → 「둘 다 넣어주고 다른 공방도 같이 작업해줘.」(core v10 FACE_DESIGN.parting · hair_length)
# 세계마다 look.worlds.<세계>.silhouette(2안은 look.alt.worlds.<세계>.silhouette — 2안에 맞지 않는 1안 값은 null 로 지운다).
# 조립부 lib/prompt-sam.js hairDetail — 「<헤어스타일>[, <길이>] with <앞머리>[ and <가르마>]」.
#
# 길이 — 헤어스타일 글(VOCAB_EN.hair)에 길이 말(LENGTH_RX)이 없는 스타일(length-free)만. 그 목록은 글에서 센다(hair_rules) — LENGTH_OF 는 그 스타일마다
# 어울리는 길이(빈 목록 = 길이를 안 붙인다: 올림머리 · 번은 묶은 꼴이 길이를 정하고, 뿔 머리는 길이가 뿔 두 가닥 길이로 읽힌다).
# 「over one shoulder」(side_ponytail · side_braid)도 어깨를 넘는 길이를 말하니 길이 있는 글로 센다. check 가 LENGTH_OF 의 열쇠 = 글에서 센 목록인지 본다.
LENGTH_RX = re.compile(r'long|short|chin|shoulder|waist|floor|mid-back|knee|crop|bob|lob|pixie', re.I)
LENGTH_OF = {
 'voluminous': ['shoulder', 'mid_back', 'waist'], 'twin_tails': ['shoulder', 'mid_back', 'waist'], 'low_ponytail': ['shoulder', 'mid_back', 'waist'],
 'drill_curls': ['shoulder', 'mid_back', 'waist'], 'lion_mane': ['shoulder', 'mid_back', 'waist'], 'triple_tails': ['shoulder', 'mid_back', 'waist'],
 'wolf_cut': ['chin', 'shoulder'], 'shag_layers': ['chin', 'shoulder'], 'spiky_wild': ['chin', 'shoulder', 'mid_back'], 'slicked_back': ['chin', 'shoulder', 'mid_back'],
 'updo_bun': [], 'double_buns': [], 'chignon': [], 'messy_bun': [], 'twin_loops': [], 'cloud_updo': [], 'tilted_bun': [], 'horn_locks': [],
 # core v11 — 새 열둘 가운데 글에 길이 말이 없는 둘만(나머지 열은 long · chin-length · bob 이 글에 있다). 프렌치 브레이드는 등을 타고 내려가 어깨 길이는 안 붙인다
 'high_ponytail': ['shoulder', 'mid_back', 'waist'], 'french_braid': ['mid_back', 'waist'],
}
# 가르마 — 앞머리가 가르마를 드러낼 때만. 덮거나 이미 말하는 앞머리(straight · baby · choppy · wispy · curtain · parted = 「center-parted bangs」)는 없다.
# 옆으로 넘긴 앞머리는 비낀 · 깊은 옆, 이마를 넘긴 앞머리는 없음 · 가운데. 헤어스타일이 한쪽으로 쏠리거나 다 넘긴 꼴은 PARTING_HAIR 와 겹치는 것만
PARTING_OF = {'none': ['center', 'off_center', 'deep_side', 'none'], 'side_locks': ['center', 'off_center', 'deep_side', 'none'], 'swept_back': ['none', 'center'],
              'side_swept': ['off_center', 'deep_side'], 'one_eye': ['off_center', 'deep_side'], 'asymmetric': ['off_center', 'deep_side']}
PARTING_HAIR = {'slicked_back': ['none'], 'undercut_sweep': ['deep_side', 'none'], 'side_swept': ['off_center', 'deep_side', 'none'], 'asymmetric_bob': ['off_center', 'deep_side', 'none'],
                'side_shaved_braid': ['deep_side', 'none']}   # 한쪽을 민 머리(core v11)는 민 쪽 반대로 깊게 가르거나 없다


def length_free(V):
    """헤어스타일 글에 길이 말이 없는 열쇠 — 글에서 센다"""
    return sorted(k for k, t in (V.get('hair_text') or {}).items() if not LENGTH_RX.search(t))


def length_opts(hair):
    return LENGTH_OF.get(hair, [])


def parting_opts(hair, bangs):
    o = PARTING_OF.get(bangs, [])
    return [x for x in o if x in PARTING_HAIR[hair]] if hair in PARTING_HAIR else o


def detail_errors(where, s, V):
    """그 세계 실루엣(효력 값)의 가르마 · 길이 — 어휘 · 길이 없는 글에만 · 가르마가 보이는 앞머리에만"""
    errs, h, b = [], s.get('hair'), s.get('bangs')
    if s.get('hair_length'):
        if s['hair_length'] not in V.get('hair_length', []): errs.append('%s hair_length=%s 어휘에 없다' % (where, s['hair_length']))
        elif s['hair_length'] not in length_opts(h): errs.append('%s hair_length=%s — 헤어스타일 %s 엔 길이를 안 붙이거나 맞지 않는다(%s)' % (where, s['hair_length'], h, ' · '.join(length_opts(h)) or '없음'))
    if s.get('parting'):
        if s['parting'] not in V.get('parting', []): errs.append('%s parting=%s 어휘에 없다' % (where, s['parting']))
        elif s['parting'] not in parting_opts(h, b): errs.append('%s parting=%s — 앞머리 %s · 헤어 %s 엔 안 맞는다(%s)' % (where, s['parting'], b, h, ' · '.join(parting_opts(h, b)) or '가르마 없음'))
    return errs


def detail_pick(axis, opts, key, cnt):
    """덜 쓴 값 먼저, 같으면 열쇠 해시"""
    if not opts: return None
    c0 = cnt.setdefault(axis, {})
    best = min(opts, key=lambda v: (c0.get(v, 0), hkey('%s|%s|%s' % (key, axis, v))))
    c0[best] = c0.get(best, 0) + 1
    return best


def detail_fill(g, w, v, cnt, V, redo=False):
    """그 장수 · 세계 · 안(1 · 2)에 가르마 · 길이를 채운다 — 맞는 값이 이미 있으면 둔다(redo 면 다시 고른다). 바뀐 칸 목록"""
    lk = g['look']
    if v == 2 and not lk.get('alt'): return []
    s = (eff_alt if v == 2 else eff)(lk, w)[1]
    s1 = eff(lk, w)[1]
    if v == 2: tgt = lk['alt'].setdefault('worlds', {}).setdefault(w, {}).setdefault('silhouette', {})
    else: tgt = lk['worlds'][w].setdefault('silhouette', {})
    out = []
    for axis, opts in (('hair_length', length_opts(s.get('hair'))), ('parting', parting_opts(s.get('hair'), s.get('bangs')))):
        cur = s.get(axis)
        own = tgt.get(axis) is not None if v == 2 else bool(cur)   # 2안은 제 칸에 적은 값만 제 것(1안에서 물려받은 값은 다시 고른다)
        if cur in opts and own and not redo:
            cnt.setdefault(axis, {})[cur] = cnt.setdefault(axis, {}).get(cur, 0) + 1
            continue
        new = detail_pick(axis, opts, '%s|%s|%d' % (g['key'], w, v), cnt)
        if new: tgt[axis] = new
        elif v == 2 and s1.get(axis): tgt[axis] = None   # 2안에 안 맞는 1안 값은 지운다
        else: tgt.pop(axis, None)
        if new != cur or (v == 2 and new and not own): out.append('%s %s안 %s %s→%s' % (w, v, axis, cur, new))
    return out


def detail_count(gs):
    """1안 · 2안의 가르마 · 길이 수"""
    cnt = {'parting': {}, 'hair_length': {}}
    for g in gs:
        for w in WORLDS:
            for lookf in ((eff,) + ((eff_alt,) if g['look'].get('alt') else ())):
                s = lookf(g['look'], w)[1]
                for ax in cnt:
                    if s.get(ax): cnt[ax][s[ax]] = cnt[ax].get(s[ax], 0) + 1
    return cnt


def hairdetail(names, redo=False):
    """가르마 · 머리 길이 채우기 — 이름이 없으면 지금 판(NEW_STYLES) 그림이 없는 장수, 이름을 주면 그 장수(지금 판에 그린 장수도 — 다시 그릴 때).
    1안은 옛 판 그림이 있으면 그대로 두고 2안만(2026-11-29 「2안을 추가 했으니 1안은 그대로 두고, 2안만 설계쪽에 추가하는걸로 하자」)"""
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    V = vocab()
    G = {g['key']: g for g in d['generals']}
    for n in names:
        if n not in G: sys.exit('없는 장수: %s' % n)
    todo = [G[n] for n in names] if names else [g for g in d['generals'] if not drawn_new(img, g['key'])]
    tk = {g['key'] for g in todo}
    cnt = detail_count([g for g in d['generals'] if g['key'] not in tk])   # 손대지 않는 장수 몫부터 센다 — 덜 쓴 값 먼저
    notes = 0
    for g in sorted(todo, key=lambda g: hkey(g['key'] + '|hair10')):
        for w in WORLDS:
            for v in ((2,) if drawn_old(img, g['key']) else (1, 2)):   # 옛 판 그림이 있으면 1안은 그대로
                notes += len(detail_fill(g, w, v, cnt, V, redo))
    errs = []
    for g in todo:
        for w in WORLDS:
            errs += detail_errors('%s %s 1안' % (g['key'], w), eff(g['look'], w)[1], V)
            if g['look'].get('alt'): errs += detail_errors('%s %s 2안' % (g['key'], w), eff_alt(g['look'], w)[1], V)
    if errs:
        print('\n'.join(errs[:40])); sys.exit('가르마 · 길이가 규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    save(d)
    c = detail_count(todo)
    print('가르마 · 머리 길이 — %d명(%s) · 바뀐 칸 %d · 가르마 %s · 길이 %s' % (len(todo), '지금 판 그림 없는 장수(옛 판 그림 %d명은 2안만)' % sum(1 for g in todo if drawn_old(img, g['key'])) if not names else ' · '.join(g['key'] for g in todo), notes,
          ' '.join('%s %d' % x for x in sorted(c['parting'].items())), ' '.join('%s %d' % x for x in sorted(c['hair_length'].items()))))


def check():
    d = load()
    V = vocab()
    errs = []
    facs = {f['key']: f for f in d.get('factions', [])}
    roles = d.get('roles', {})
    if sorted(facs) != sorted(FACTION_OF.values()):
        errs.append('세력은 wei·shu·wu·qun 넷')
    for f in facs.values():
        for k in ('ko', 'en', 'hanja', 'palette'):
            if not f.get(k):
                errs.append('세력 %s 의 %s' % (f['key'], k))
        for w in WORLDS:
            fw = (f.get('worlds') or {}).get(w) or {}
            if not fw.get('en') or not fw.get('ko'):
                errs.append('세력 %s 세계 %s 글' % (f['key'], w))
            if len(fw.get('scenes') or []) < 3:
                errs.append('세력 %s 세계 %s 장면 셋' % (f['key'], w))
            if w == 'mecha' and not fw.get('design'):
                errs.append('세력 %s 메카 설계 문장' % f['key'])
    for r in ROLE_OF.values():
        ro = roles.get(r) or {}
        if not ro.get('ko') or not ro.get('en'):
            errs.append('역할 %s 이름' % r)
        for w in WORLDS:
            if not ((ro.get('worlds') or {}).get(w) or {}).get('en'):
                errs.append('역할 %s 세계 %s 차림' % (r, w))
        if not (ro.get('hold') or {}).get('en'):
            errs.append('역할 %s hold' % r)
    rows, _, _ = read_game()
    keys = [g['key'] for g in d.get('generals', [])]
    # extra — 게임 표에 없는 공방 장수(2026-11-17 손휴, 사용자 「손휴는 추가해줘」). 사실은 확인한 출처에서 적고 extra 칸에 까닭 · 출처를 남긴다
    if [g['key'] for g in d.get('generals', []) if not g.get('extra')] != [r[0] for r in rows]:
        errs.append('장수 목록이 게임 표(C)와 다르다 — seed 를 돌린다')
    if len(set(keys)) != len(keys):
        errs.append('장수 열쇠가 겹친다')
    fv = {'face_shape', 'eyes', 'brows', 'nose', 'lips', 'eye_color', 'age', 'impression', 'skin_tone', 'eye_size', 'eye_tilt', 'mark', 'expr'}
    SP0 = spec_lists()
    for w in WORLDS:   # 의상 디테일 표(2026-11-29) — 부위마다 다섯 이상, not_with 는 그 세계 실루엣 열쇠
        pk = {p['key'] for p in SP0['parts'].get(w, [])}
        for pkey in pk:
            if sum(1 for r in SP0['det'].get(w, []) if r['part'] == pkey) < 5: errs.append('의상 디테일 %s %s 부위가 다섯이 안 된다' % (w, pkey))
        for r in SP0['det'].get(w, []):
            if r['part'] not in pk: errs.append('의상 디테일 %s %s 부위 %s 가 없다' % (w, r['key'], r['part']))
            for x in r.get('not_with') or []:
                if x not in SP0['sil'][w]: errs.append('의상 디테일 %s %s not_with %s 가 실루엣 표에 없다' % (w, r['key'], x))
            if w == 'mecha' and r.get('bare'): errs.append('의상 디테일 mecha %s — 메카는 맨살 디테일이 없다' % r['key'])
    for g in d.get('generals', []):
        k = g['key']
        if g.get('faction') not in facs:
            errs.append('%s 세력' % k)
        if g.get('role') not in roles:
            errs.append('%s 역할' % k)
        # 군웅은 소속 진영(camp)으로 나눈다 — 전장 화면이 이걸로 진영을 고른다(2026-11-02)
        camps = {c['key'] for c in (facs.get('qun') or {}).get('camps') or []}
        if g.get('faction') == 'qun' and g.get('camp') not in camps:
            errs.append('%s 군웅 소속(camp) — %s' % (k, ' · '.join(sorted(camps))))
        # 장수 몫 색(2026-11-05 초선 연핑크) — 있으면 en · ko 둘 다
        if 'palette' in g and not ((g['palette'] or {}).get('en') and (g['palette'] or {}).get('ko')):
            errs.append('%s palette 는 en · ko' % k)
        if g.get('faction') != 'qun' and 'camp' in g:
            errs.append('%s camp 는 군웅만' % k)
        if not g.get('en'):
            errs.append('%s 영문 이름' % k)
        if g.get('designed') not in STATES:
            errs.append('%s designed 는 %s' % (k, ' · '.join(STATES)))
        lk = g.get('look') or {}
        if g.get('designed') in ('draft', 'hand'):
            for c in ('title', 'traits', 'hold'):
                if not (g.get(c) or {}).get('en'):
                    errs.append('%s(%s) %s.en' % (k, g['designed'], c))
            if not (g.get('summary') or {}).get('ko'):
                errs.append('%s(%s) summary.ko — 도감에 보일 한국어 설계 요약' % (k, g['designed']))
            if (lk.get('why') or '').startswith('자동'):
                errs.append('%s(%s) look.why 가 자동 설계 그대로' % (k, g['designed']))
            if g.get('design_by') not in ('claude', 'gpt'):
                errs.append('%s(%s) design_by 는 claude 또는 gpt' % (k, g['designed']))
            if not re.match(r'^\d{4}-\d{2}-\d{2}$', g.get('design_date') or ''):
                errs.append('%s(%s) design_date' % (k, g['designed']))
        r = g.get('redo')
        if r is not None and (not (r or {}).get('why') or not (r or {}).get('date')):
            errs.append('%s redo 는 {why, date}' % k)
        for h in g.get('history') or []:
            if not h.get('date') or not h.get('summary'):
                errs.append('%s history 칸(date · summary)' % k)
        for grp in ('face', 'silhouette'):
            for a, v in (lk.get(grp) or {}).items():
                axis = 'expr' if a == 'expr' else a
                if axis in V and v not in V[axis]:
                    errs.append('%s look.%s.%s=%s 어휘에 없다' % (k, grp, a, v))
        for a in ('eye_color', 'impression', 'skin_tone', 'age', 'expr'):
            if not (lk.get('face') or {}).get(a):
                errs.append('%s look.face.%s' % (k, a))
        if (lk.get('face') or {}).get('lips') == 'wide_smile':   # 2026-11-03 「호탕하게 웃는 얼굴은 빼자」 — 돌림 목록만 빼서 넷이 남았다(2026-11-04)
            errs.append('%s look.face.lips=wide_smile — 크게 웃는 입은 뺐다' % k)
        if (lk.get('silhouette') or {}).get('body') and lk['silhouette']['body'] not in BODY:
            errs.append('%s look.silhouette.body=%s — 볼륨 · 굴곡 체형(%s)만' % (k, lk['silhouette']['body'], ' · '.join(BODY)))
        for a in ('body', 'hair_color'):
            if not (lk.get('silhouette') or {}).get(a):
                errs.append('%s look.silhouette.%s' % (k, a))
        seen = []
        for w in WORLDS:
            lw = (lk.get('worlds') or {}).get(w) or {}
            sw, fw = lw.get('silhouette') or {}, lw.get('face') or {}
            for a, v in list(sw.items()) + list(fw.items()):
                if a in V and v not in V[a]:
                    errs.append('%s look.worlds.%s.%s=%s 어휘에 없다' % (k, w, a, v))
            if not sw.get('hair') or not fw.get('face_shape') or not fw.get('eyes'):
                errs.append('%s look.worlds.%s 헤어·얼굴형·눈' % (k, w))
            errs += detail_errors('%s look.worlds.%s' % (k, w), eff(lk, w)[1], V)   # 가르마 · 머리 길이(2026-11-29)
            od1 = ((g.get('worlds') or {}).get(w) or {}).get('outfit_detail')
            if od1 is not None: errs += det_errors('%s worlds.%s' % (k, w), SP0, w, od1, ((g.get('worlds') or {}).get(w) or {}).get('sil'))   # 의상 디테일(2026-11-29)
            seen.append((sw.get('hair'), fw.get('face_shape'), fw.get('eyes')))
        if len(set(seen)) < len(seen):
            errs.append('%s 세계끼리 같은 사람(헤어·얼굴형·눈이 같다)' % k)
        for w, gw in (g.get('worlds') or {}).items():
            if w not in WORLDS:
                errs.append('%s worlds.%s 모르는 세계' % (k, w))
            if gw.get('traits') is not None and not (gw.get('traits') or {}).get('en'):
                errs.append('%s worlds.%s.traits.en' % (k, w))
            for sc in gw.get('scenes') or []:
                if not sc.get('key') or not sc.get('ko') or not sc.get('en'):
                    errs.append('%s worlds.%s 장면 칸' % (k, w))
    lf = length_free(V)
    if sorted(LENGTH_OF) != lf:   # 길이 없는 헤어스타일 목록은 글에서 센다 — 표와 어긋나면(새 헤어 · 글 바뀜) LENGTH_OF 를 고친다
        errs.append('LENGTH_OF 열쇠가 길이 없는 헤어스타일(%s)과 다르다' % ' · '.join(lf))
    for x in (set(PARTING_OF) - set(V['bangs'])) | (set(PARTING_HAIR) - set(V['hair'])):
        errs.append('PARTING_OF · PARTING_HAIR 의 %s 가 어휘에 없다' % x)
    SP = spec_lists()
    for g in d.get('generals', []):   # 우리 2안(2026-11-29) — 1안과 다 다르게 · 어휘 · 설계 규칙 · 고른 안
        errs += alt_errors(g, V, SP)
    if errs:
        print('\n'.join(errs[:60]))
        print('틀림 %d' % len(errs))
        sys.exit(1)
    gs = d['generals']
    dc = detail_count(gs)
    nd1 = sum(1 for g in gs for w in WORLDS if det1(g, w)); nd2 = sum(1 for g in gs for w in WORLDS if (((g['look'].get('alt') or {}).get('worlds') or {}).get(w) or {}).get('outfit_detail'))
    print('설계표 맞음 — 장수 %d(%s · 다시 설계 요청 %d · 2안 %d · 2안 고른 세계 %d · 가르마 %d · 머리 길이 %d · 의상 디테일 1안 %d · 2안 %d칸) · 세력 %d · 역할 %d · 세계 %d' % (len(gs), ' · '.join('%s %d' % (st, sum(1 for g in gs if g['designed'] == st)) for st in STATES), sum(1 for g in gs if g.get('redo')),
          sum(1 for g in gs if g['look'].get('alt')), sum(1 for g in gs for v in (g['look'].get('pick') or {}).values() if v == 2), sum(dc['parting'].values()), sum(dc['hair_length'].values()), nd1, nd2, len(facs), len(roles), len(WORLDS)))


def approve(names):
    d = load(); G = {g['key']: g for g in d['generals']}; done = []
    for n in names:
        g = G.get(n)
        if not g:
            sys.exit('없는 장수: %s' % n)
        if g['designed'] != 'draft':
            sys.exit('%s 은 시안이 아니다(%s) — 시안만 확정한다' % (n, g['designed']))
        if g.get('redo'):
            sys.exit('%s 은 다시 설계 요청이 걸려 있다 — 새 시안부터' % n)
        g['designed'] = 'hand'; done.append(n)
    save(d); print('확정', ' · '.join(done))


def redo(name, why):
    d = load(); g = next((x for x in d['generals'] if x['key'] == name), None)
    if not g:
        sys.exit('없는 장수: %s' % name)
    g['redo'] = {'why': why, 'date': datetime.date.today().isoformat()}
    save(d); print('다시 설계 요청', name, '—', why)


# ── 머리 다시 나누기(2026-11-14) ─────────────────────────────────────────────────────
# 사용자 「머리 스타일을 더 늘려서 재분배도 가능할까?」 → 「기울여 나누기는 하는데, 어디는 안들어가고 어디는 들어가고 이런것보다는 전체 스타일에서
# 분배해줘. 메카쪽에 올림머리 들어가도 돼. 메카도 … 다른 쪽으로」 → 「응 그렇게 진행해줘」.
# 47가지 모두가 모든 세계 · 역할의 후보다. 어울리는 머리만 가중치를 FAVOR 배로 올린다(빼는 것은 없다). 메카는 장갑과 대비되는 매끈하고
# 길게 흐르는 선 · 기하학적 실루엣. 확정(hand) 장수와 기본 화풍 세계 그림이 있는 장수는 그대로 두고, 나머지 장수의 세 세계를 다시 고른다.
NEW_HAIR = PER_WORLD['hair'][23:]
FAVOR = 1.8
HAIR_WORLD = {
 'samguk': ['topknot_tails', 'twin_loops', 'cloud_updo', 'tilted_bun', 'ribbon_low_tail', 'chignon', 'half_up', 'bun_tails', 'half_up_buns', 'high_ponytail'],
 'fantasy': ['braids', 'giant_braid', 'braided_crown', 'mermaid_waves', 'long_curly', 'drill_curls', 'long_wavy', 'french_braid', 'braided_pigtails', 'butterfly_layers', 'crimped_waves'],
 'mecha': ['long_straight', 'hime_cut', 'jellyfish_cut', 'asymmetric_bob', 'twin_tails', 'giant_twin_tails', 'triple_tails', 'segmented_tail',
           'floor_length', 'windswept_long', 'twin_loops', 'bob_tails', 'wavy_bob', 'bubble_ponytail', 'blunt_long', 'side_shaved_braid'],
}   # 2026-11-29 core v11 새 헤어 — 삼국시대는 쌍번 · 반묶음 번 · 높은 묶음, 판타지는 땋기 · 결, 메카는 기하학 단발 · 마디 묶음 · 일자 · 한쪽 민 머리
HAIR_ROLE = {
 'lord': ['cloud_updo', 'floor_length', 'drill_curls', 'bun_tails'],
 'general': ['topknot_tails', 'segmented_tail', 'lion_mane', 'high_ponytail', 'side_shaved_braid'],
 'strategist': ['hime_cut', 'long_straight', 'ribbon_low_tail', 'blunt_long'],
 'official': ['chignon', 'updo_bun', 'tilted_bun', 'half_up_buns'],
}
HAIR_CAP = 30          # 한 머리가 837자리에서 차지하는 수
NEW_BONUS = 0.0        # 새 머리 몫 맞추기 — 그대로 두는 자리가 옛 머리라 고르게 나누기만으로 다시 고르는 자리의 약 60% 가 새 머리다
HAIR_BAL, HAIR_BAL_W, HAIR_NOISE = 1.0, 0.6, 1.2   # 전체 고르게 · 세계 안에서도 고르게(한 세계에 기울인 머리만 몰리지 않게) · 흔들기
STYLE_DOC = json.load(open(os.path.join(ROOT, 'data', 'style.json'), encoding='utf-8'))
DEFAULT_STYLE = STYLE_DOC['default']   # 기본 화풍 — data/style.json default(2026-11-29 부터 kr_drawn_rim_dewy_r2 — 기본 화풍 2판)
# 지금 판의 화풍 열쇠(data/style.json edition.styles — 기본 kr_drawn_rim_dewy_r2 · API 길 api25_r2). 설계 도구가 「그린 장수」 로 통째 잠그는 것은 이 판 그림부터
# (2026-11-29 사용자 「2안을 추가 했으니 1안은 그대로 두고, 2안만 설계쪽에 추가하는걸로 하자」 — 옛 판 그림은 1안만 잠근다: drawn_any)
NEW_STYLES = list((STYLE_DOC.get('edition') or {}).get('styles') or {}) or [DEFAULT_STYLE]


def drawn_new(img, key):
    """지금 판(NEW_STYLES)에 그림이 한 장이라도 있나 — 1안 · 2안 모두 잠근다(그 판 그림이 어느 안으로 그렸는지 가리킨다)"""
    bs = (img.get(key) or {}).get('byStyle') or {}
    return any(bs.get(st) for st in NEW_STYLES)


def drawn_old(img, key):
    """옛 판(NEW_STYLES 밖) 그림이 있나 — 그 장수의 1안은 그 그림의 설계라 그대로 둔다"""
    bs = (img.get(key) or {}).get('byStyle') or {}
    return any(v for st, v in bs.items() if st not in NEW_STYLES) or any(k != 'byStyle' and v for k, v in (img.get(key) or {}).items())


def drawn_any(img, key):
    """어느 판이든 그림이 있나 — 1안을 잠근다(옛 판 그림의 설계는 그대로 — 2026-11-29 「1안은 그대로 두고」)"""
    return bool(img.get(key))


def rehair():
    """그림이 없는 시안 · 자동 장수의 세 세계 머리(1안)를 47가지에서 다시 고른다 — 1안을 고치므로 어느 판이든 그림이 있으면 둔다(drawn_any, 2026-11-29 —
    그 앞엔 기본 화풍 kr_drawn_rim_dewy 세계 그림이 있는 장수만 뒀다. 그 판 그림이 있는 장수 238명이 곧 그림 있는 장수 전부라 같은 셈)"""
    import math
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    gs = d['generals']
    keep = [g for g in gs if g.get('designed') == 'hand' or drawn_any(img, g['key'])]
    keep_k = {g['key'] for g in keep}
    cnt = {h: 0 for h in PER_WORLD['hair']}
    cw = {w: {} for w in WORLDS}
    for g in keep:
        for w in WORLDS:
            h = (((g.get('look') or {}).get('worlds') or {}).get(w) or {}).get('silhouette', {}).get('hair')
            if h: cnt[h] = cnt.get(h, 0) + 1; cw[w][h] = cw[w].get(h, 0) + 1
    todo = sorted([g for g in gs if g['key'] not in keep_k], key=lambda g: hkey(g['key'] + '|hair'))
    target = (len(gs) * len(WORLDS)) / len(PER_WORLD['hair'])
    target_w = len(gs) / len(PER_WORLD['hair'])
    changed = 0
    for g in todo:
        role = g.get('role')
        lw = g['look']['worlds']
        used = set()
        for wi in range(len(WORLDS)):
            w = WORLDS[(hkey(g['key']) + wi) % len(WORLDS)]
            best = None
            for h in PER_WORLD['hair']:
                if h in used or cnt.get(h, 0) >= HAIR_CAP: continue
                wt = 1.0 * (FAVOR if h in HAIR_WORLD[w] else 1) * (FAVOR if h in HAIR_ROLE.get(role, []) else 1)
                noise = (hkey('%s|%s|%s' % (g['key'], w, h)) % 1000) / 1000.0
                v = math.log(wt) + (NEW_BONUS if h in NEW_HAIR else 0) + HAIR_NOISE * noise - HAIR_BAL * cnt.get(h, 0) / target - HAIR_BAL_W * cw[w].get(h, 0) / target_w
                if best is None or v > best[0]: best = (v, h)
            h = best[1]
            used.add(h); cnt[h] = cnt.get(h, 0) + 1; cw[w][h] = cw[w].get(h, 0) + 1
            sil = lw[w].setdefault('silhouette', {})
            if sil.get('hair') != h: changed += 1
            sil['hair'] = h
            if h == 'slicked_back': sil['bangs'] = 'swept_back'
            if sil.get('hair_length') not in length_opts(h): sil.pop('hair_length', None)   # 새 머리에 안 맞는 길이 · 가르마는 뺀다(2026-11-29 — hairdetail 로 다시)
            if sil.get('parting') not in parting_opts(h, sil.get('bangs')): sil.pop('parting', None)
    save(d)
    redo_slots = len(todo) * len(WORLDS)
    newn = sum(1 for g in todo for w in WORLDS if g['look']['worlds'][w]['silhouette']['hair'] in NEW_HAIR)
    print('머리 다시 나눔 — 그대로 %d명(확정 · 기본 화풍 그림) · 다시 고른 %d명 %d자리 · 바뀐 자리 %d · 새 머리 %d(%.1f%%) · 많은 순 %s' % (
        len(keep), len(todo), redo_slots, changed, newn, 100.0 * newn / max(1, redo_slots),
        ' '.join('%s %d' % x for x in sorted(cnt.items(), key=lambda x: -x[1])[:6])))


# ── 외형 문구 늘리기(2026-11-29) ─────────────────────────────────────────────────────
# 사용자 「얼굴이 다 비슷비슷한 느낌」 → 시험 → 「e넣고 2번만 먼저하자」 → 「보조개는 없는게 낫겠어. 나머지는 넣어줘.」(core v9).
# 그림이 하나도 없는 시안 장수만(확정 · 그림 있는 장수는 기록과 맞아야 해 그대로). 설계 의도(why · 요약 글)를 해치지 않게
# 비슷한 옛 값만 새 값으로 다듬고(REFINE — 장수 열쇠로 정한 몫만), 새 칸 셋(광대 · 눈 간격 · 눈매 디테일)은 얼굴형 · 인상에 맞춰 더한다.
REFINE = {   # 칸: {옛 값: [(새 값, 몫 %)]}
 'eyes': {'narrow_upturned': [('fox', 50)], 'cat': [('fox', 30)], 'round_large': [('doe', 60)], 'hooded': [('sleepy', 60)],
          'almond_wide': [('double_lid', 40)], 'droopy_soft': [('sleepy', 25)]},
 'face_shape': {'round': [('baby_face', 50)]},
 'brows': {'straight_thin': [('straight_short', 50)], 'high_arched': [('thick_arched', 40)], 'arched_thin': [('faint', 30)], 'soft_round': [('faint', 20)]},
 'nose': {'small_button': [('snub', 50)], 'petite_straight': [('pointed_tip', 40)], 'high_bridge': [('pointed_tip', 40)]},
 'lips': {'soft_medium': [('downturned', 35), ('cat_mouth', 35)], 'heart_full': [('m_lip', 40)], 'small_bow': [('m_lip', 30)], 'thin_bow': [('cat_mouth', 30)]},
 'mark': {'bare': [('sun_kissed', 30)], 'blush': [('sun_kissed', 30)], 'mole_eye': [('mole_cheek', 30)]},
}
# 광대는 세계마다(얼굴형이 세계마다 다르다) — 얼굴형 글에 이미 광대 · 볼이 있는 것(round · baby_face · diamond · inverted_triangle · angular)은 더하지 않는다
CHEEK_OF = {'heart': ['high'], 'v_line': ['lean'], 'long': ['lean', 'high'], 'square_soft': ['high'], 'oval': ['high', 'full', 'lean']}
SOFT_IMP = {'cute', 'innocent', 'cheerful', 'soft', 'shy', 'coquettish', 'boyish', 'dreamy', 'wistful'}
SHARP_IMP = {'sharp', 'fierce', 'icy', 'cool', 'stoic', 'haughty', 'femme_fatale', 'rugged', 'regal'}
LIDS_IMP = {'languid', 'decadent', 'seductive', 'mature', 'femme_fatale', 'mysterious', 'provocative', 'glamorous'}


def refine(axis, v, key):
    r = hkey(key + '|' + axis) % 100
    for new, pct in REFINE.get(axis, {}).get(v, []):
        if r < pct: return new
        r -= pct
    return v


def reface():
    """그림 없는 시안 장수 — 비슷한 옛 값을 새 값으로 다듬고 광대 · 눈 간격 · 눈매 디테일을 더한다(한 번만 — 새 칸이 있으면 건너뛴다).
    1안을 고치므로 어느 판이든 그림이 있으면 건너뛴다(drawn_any — 2026-11-29 「1안은 그대로 두고」, 옛 판 그림의 장수는 2안이 새 규칙을 받는다)"""
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    todo = [g for g in d['generals'] if g.get('designed') == 'draft' and not drawn_any(img, g['key']) and not g['look'].get('reface')]
    cnt = {}
    for g in todo:
        k, lk = g['key'], g['look']; f = lk['face']; imp = f.get('impression'); notes = []
        for axis in ('brows', 'nose', 'lips', 'mark'):
            nv = refine(axis, f.get(axis), k)
            if nv != f.get(axis): notes.append('%s %s→%s' % (axis, f.get(axis), nv)); f[axis] = nv; cnt[nv] = cnt.get(nv, 0) + 1
        for w in WORLDS:
            fw = lk['worlds'][w]['face']
            for axis in ('face_shape', 'eyes'):
                nv = refine(axis, fw.get(axis), k + '|' + w)
                others = [(lk['worlds'][o]['silhouette'].get('hair'), lk['worlds'][o]['face'].get('face_shape'), lk['worlds'][o]['face'].get('eyes')) for o in WORLDS if o != w]
                trial = dict(fw, **{axis: nv})
                if nv != fw.get(axis) and (lk['worlds'][w]['silhouette'].get('hair'), trial.get('face_shape'), trial.get('eyes')) not in others:
                    notes.append('%s %s %s→%s' % (w, axis, fw.get(axis), nv)); fw[axis] = nv; cnt[nv] = cnt.get(nv, 0) + 1
        if hkey(k + '|v9') % 100 < 65:
            for w in WORLDS:
                fw = lk['worlds'][w]['face']; opts = CHEEK_OF.get(fw.get('face_shape'))
                if opts:
                    fw['cheeks'] = opts[hkey(k + '|ck|' + w) % len(opts)]; notes.append('%s cheeks %s' % (w, fw['cheeks'])); cnt['cheeks:' + fw['cheeks']] = cnt.get('cheeks:' + fw['cheeks'], 0) + 1
        r2 = hkey(k + '|sp') % 100
        if r2 < 40:
            f['eye_spacing'] = 'wide' if imp in SOFT_IMP else 'close' if imp in SHARP_IMP else ['close', 'wide'][hkey(k + '|sp2') % 2]
        r3 = hkey(k + '|dt') % 100
        eyes_all = {lk['worlds'][w]['face'].get('eyes') for w in WORLDS}
        if r3 < 55:
            det = 'aegyo_sal' if imp in SOFT_IMP else 'heavy_lids' if imp in LIDS_IMP else 'long_lashes'
            if det == 'heavy_lids' and eyes_all & {'doe', 'round_large'}: det = 'long_lashes'
            f['eye_detail'] = det
        for a in ('eye_spacing', 'eye_detail'):
            if f.get(a): notes.append('%s %s' % (a, f[a])); cnt[a + ':' + f[a]] = cnt.get(a + ':' + f[a], 0) + 1
        lk['reface'] = '2026-11-29'   # 다시 돌려도 두 번 다듬지 않는다
        fix_eye_clash(lk)
        lk['why'] = (lk.get('why') or '') + ' · 2026-11-29 외형 문구 늘리기(core v9, 그림 전 시안) — ' + (', '.join(notes) or '그대로')
    save(d)
    print('외형 문구 늘리기 — 시안(그림 없음) %d명 · %s' % (len(todo), ' '.join('%s %d' % x for x in sorted(cnt.items(), key=lambda x: -x[1]))))


# ── 세계컷 확장(2026-11-29, core v11) ───────────────────────────────────────────────
# 사용자 「가장 눈에 띄는 변화는 실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고, 실루엣은 아까 위에 추천한거처럼 의상디테일 칸도 넣자.」
# 그림이 하나도 없는 장수의 1안만(그린 장수 1안은 그 그림의 설계라 그대로 — drawn_any). v9 reface 처럼 비슷한 옛 값 일부만 새 값으로(장수 열쇠로 정한 몫),
# 까닭(look.why)에 그 체형 · 헤어 이름이 나온 장수는 그대로. 요약(summary.ko)의 체형 이름 칸은 같이 바꾼다. 의상 디테일 둘도 여기서(없을 때만).
# 새 실루엣은 tools/sil-spread.py --rebalance(그림 없는 장수만 옮긴다)가 1안에, 2안은 alt --redo 가 넓힌 묶음에서.
RESHAPE_BODY = {'hourglass': [('wasp_waist', 25), ('athletic_hourglass', 20)], 'curvy_athletic': [('athletic_hourglass', 40)], 'tall_curvy': [('long_legged_curvy', 45)],
                'strong_curvy': [('muscular_curvy', 50)], 'voluptuous': [('soft_plush', 35)], 'busty_slender': [('top_heavy_slim', 45)], 'willowy_curvy': [('long_legged_curvy', 30)],
                'curvy': [('wasp_waist', 20), ('soft_plush', 15)], 'pear_curvy': [('soft_plush', 25)]}
RESHAPE_HAIR = {'ponytail': [('high_ponytail', 40)], 'braids': [('braided_pigtails', 30), ('french_braid', 25)], 'side_braid': [('french_braid', 30)],
                'twin_tails': [('bubble_ponytail', 20), ('bun_tails', 20)], 'double_buns': [('bun_tails', 40)], 'half_up': [('half_up_buns', 40)],
                'long_layered': [('butterfly_layers', 45)], 'long_straight': [('blunt_long', 40)], 'long_wavy': [('crimped_waves', 25)],
                'bob': [('wavy_bob', 30), ('bob_tails', 25)], 'lob': [('wavy_bob', 25)], 'undercut_sweep': [('side_shaved_braid', 40)], 'low_ponytail': [('bubble_ponytail', 25)]}


def reshape_pick(table, v, key):
    r = hkey(key) % 100
    for new, pct in table.get(v, []):
        if r < pct: return new
        r -= pct
    return v


def reshape():
    """그림 없는 장수 1안 — 체형 · 헤어 일부를 새 값으로, 의상 디테일 둘(한 번만 — look.reshape 가 있으면 건너뛴다)"""
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    V, SP = vocab(), spec_lists()
    todo = [g for g in d['generals'] if not drawn_any(img, g['key']) and g.get('designed') != 'hand' and not g['look'].get('reshape')]
    cnt = det_tally(d['generals'], {})
    dcnt = detail_count([g for g in d['generals'] if g not in todo])
    tally, errs = {}, []
    for g in sorted(todo, key=lambda g: hkey(g['key'] + '|v11')):
        k, lk, notes = g['key'], g['look'], []
        why, sm = lk.get('why') or '', (g.get('summary') or {}).get('ko') or ''
        b = lk['silhouette'].get('body'); nb = reshape_pick(RESHAPE_BODY, b, k + '|body')
        if nb != b and b not in why and BODY_KO.get(b, '?') not in why:
            lk['silhouette']['body'] = nb; notes.append('body %s→%s' % (b, nb)); tally[nb] = tally.get(nb, 0) + 1
            parts = sm.split(' · ')
            if BODY_KO.get(b) in parts: g['summary']['ko'] = ' · '.join(BODY_KO[nb] if x == BODY_KO[b] else x for x in parts)
        for w in WORLDS:
            sw = lk['worlds'][w]['silhouette']; h = sw.get('hair'); nh = reshape_pick(RESHAPE_HAIR, h, k + '|hair|' + w)
            others = {lk['worlds'][o]['silhouette'].get('hair') for o in WORLDS if o != w}
            trial = [(lk['worlds'][o]['silhouette'].get('hair') if o != w else nh, lk['worlds'][o]['face'].get('face_shape'), lk['worlds'][o]['face'].get('eyes')) for o in WORLDS]
            if nh != h and h not in why and h not in sm and nh not in others and len(set(trial)) == len(trial):
                sw['hair'] = nh; notes.append('%s hair %s→%s' % (w, h, nh)); tally[nh] = tally.get(nh, 0) + 1
                if sw.get('hair_length') not in length_opts(nh): sw.pop('hair_length', None)   # 새 머리에 안 맞는 길이 · 가르마는 빼고 다시 고른다
                if sw.get('parting') not in parting_opts(nh, sw.get('bangs')): sw.pop('parting', None)
                detail_fill(g, w, 1, dcnt, V)
            if not det1(g, w):
                od = det_choose(SP, w, g['worlds'][w]['sil'], [], '%s|1|%s' % (k, w), cnt)
                if od: g['worlds'][w]['outfit_detail'] = od; notes.append('%s 디테일 %s' % (w, ' + '.join(od)))
            errs += detail_errors('%s %s 1안' % (k, w), eff(lk, w)[1], V)
            errs += det_errors('%s %s 1안' % (k, w), SP, w, det1(g, w), g['worlds'][w]['sil'])
        lk['reshape'] = '2026-11-29'
        lk['why'] = why + ' · 2026-11-29 세계컷 확장(core v11, 그림 전 시안) — ' + (', '.join(notes) or '그대로')
    if errs:
        print('\n'.join(errs[:40])); sys.exit('규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    save(d)
    print('세계컷 확장 — 그림 없는 장수 %d명 1안 · 새 값 %s' % (len(todo), ' '.join('%s %d' % x for x in sorted(tally.items(), key=lambda x: -x[1]))))


# ── 우리 2안(2026-11-29) ─────────────────────────────────────────────────────────────
# 사용자 「A1 추천대로 · A2 삼국지랑 도시는 지금 설계처럼 손설계 식 자유 · A3 추천대로 · A4 추천대로 · A5 1안도 남기는식으로 …
# 세계컷은 세계별 1안 2장, 2안 2장, gpt1,2 각 1장. 총 6장으로 바꿔줘.」
# 같은 장수의 둘째 설계 — 얼굴(인상 · 피부 · 얼굴형 · 눈매 · 눈 색 · 눈썹 · 코 · 입 · 눈 크기 · 눈꼬리 · 표식 · 광대 · 눈 간격 · 눈매 디테일 — 1안이 빈 칸은 비워도 된다) ·
# 헤어 · 앞머리 · 머리색 · 체형 · 옷 실루엣이 세계마다 1안과 다 다르다. 화풍 · 세계 · 무기 · 세력 색 · 노출 · 구도 · 나이 · 이름 · 성정 · 일화는 그대로(표정도 그대로).
# 색은 손 설계처럼 낱말 전부에서(1안 것만 뺀다 — A2). 장수 열쇠 해시 + 덜 쓴 값 먼저라 다시 돌려도 같다(A3). 그림이 하나도 없는 장수만(A4) — 그린 장수는 이름을 주면.
# 1안은 그대로 두고 look.alt 에 2안 값만(같은 꼴 — face · silhouette · worlds.<세계>.face|silhouette · worlds.<세계>.sil(옷 실루엣)), null 은 「1안 값을 지운다」.
# 세계마다 고른 안은 look.pick = {<세계>: 2}(없거나 1 이면 1안) — 조립부(lib/prompt-sam.js lookOf · silKey)가 고른 안을 읽는다(A5).
ALT_SKIN = ['fair', 'porcelain', 'warm_beige', 'olive', 'golden_tan', 'honey_tan']
ALT_FACE = ('impression', 'skin_tone', 'eye_color', 'brows', 'nose', 'lips', 'mark')   # 공통 얼굴 — 꼭 다르게
ALT_OPT = ('eye_spacing', 'eye_detail', 'cheeks')                                      # 1안이 비었으면 비워도 된다 — 1안 값이 있으면 다르게(비우기도 다름)
ALT_WORLD = ('face_shape', 'eyes', 'eye_size', 'eye_tilt')                             # 세계마다 꼭 다르게
ALT_KEYS = {'face', 'silhouette', 'worlds', 'why', 'by', 'date'}


# ── 의상 디테일(2026-11-29) ────────────────────────────────────────────────────────
# 사용자 「가장 눈에 띄는 변화는 실루엣이나 체형, 외모, 머리스타일에 변화를 주는거라 그쪽도 더 늘려보자」 → 「응 추천대로해주고, 실루엣은 아까 위에 추천한거처럼 의상디테일 칸도 넣자.」
# 실루엣 하나가 옷 전체를 정하던 것에 몸 부위 디테일 둘(lib/prompt-spec.js OUTFIT_DETAILS — 세계마다 부위 여덟 · 부위마다 5~6). 1안 worlds.<세계>.outfit_detail,
# 2안 look.alt.worlds.<세계>.outfit_detail — 서로 다른 부위 둘, 그 안의 실루엣과 안 부딪치게(not_with), 덜 쓴 값 먼저. 2안은 1안과 겹치지 않게.
# 1안은 그림이 하나도 없는 장수에만(reshape · alt) — 그린 장수 1안은 칸이 없어 지시문이 글자 그대로다.
def det1(g, w):
    return ((g.get('worlds') or {}).get(w) or {}).get('outfit_detail') or []


def det_rows(SP, w):
    return {r['key']: r for r in (SP.get('det') or {}).get(w, [])}


def det_choose(SP, w, sil, avoid, key, cnt):
    """디테일 둘 — 실루엣과 안 부딪치는 것 가운데 덜 쓴 것 먼저(같으면 열쇠 해시), 둘째는 다른 부위에서"""
    rows = [r for r in (SP.get('det') or {}).get(w, []) if sil not in (r.get('not_with') or []) and r['key'] not in avoid]
    c0, out = cnt.setdefault('det:' + w, {}), []
    for _ in range(2):
        cand = [r for r in rows if all(r['part'] != o['part'] for o in out)]
        if not cand: return None
        best = min(cand, key=lambda r: (c0.get(r['key'], 0), hkey('%s|det|%d|%s' % (key, len(out), r['key']))))
        out.append(best)
        c0[best['key']] = c0.get(best['key'], 0) + 1
    return [r['key'] for r in out]


def det_errors(where, SP, w, od, sil):
    """그 세계 디테일 칸 — 표에 있는 열쇠 둘 · 부위가 다르게 · 실루엣과 안 부딪치게"""
    R, errs = det_rows(SP, w), []
    if not isinstance(od, list) or len(od) != 2: return ['%s 의상 디테일은 열쇠 둘(%s)' % (where, od)]
    for x in od:
        if x not in R: errs.append('%s 의상 디테일 %s 가 표에 없다' % (where, x))
    if all(x in R for x in od):
        if R[od[0]]['part'] == R[od[1]]['part']: errs.append('%s 의상 디테일 둘이 같은 부위(%s)' % (where, R[od[0]]['part']))
        for x in od:
            if sil in (R[x].get('not_with') or []): errs.append('%s 의상 디테일 %s 가 실루엣 %s 와 부딪친다' % (where, x, sil))
    return errs


def det_tally(gs, cnt):
    for g in gs:
        for w in WORLDS:
            for od in (det1(g, w), (((g['look'].get('alt') or {}).get('worlds') or {}).get(w) or {}).get('outfit_detail') or []):
                for x in od: cnt.setdefault('det:' + w, {})[x] = cnt.setdefault('det:' + w, {}).get(x, 0) + 1
    return cnt


def spec_lists():
    js = "global.window=global;require('./lib/prompt-spec.js');require('./lib/look-spec.js');const T=window.AtelierSpec;" \
         "const sil={};for(const w in T.SILHOUETTES)sil[w]=T.SILHOUETTES[w].map(x=>x.key);" \
         "console.log(JSON.stringify({pools:T.SIL_POOLS,sil,fam:T.WORLD_FREE.hairFamilies.map(f=>f.keys),det:T.OUTFIT_DETAILS||{},parts:T.OUTFIT_PARTS||{},silw:Object.fromEntries(Object.entries(T.SILHOUETTES).map(([w,l])=>[w,Object.fromEntries(l.map(x=>[x.key,x.en.split(/\\s+/).length]))]))}))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def eff(lk, w):
    """1안의 그 세계 얼굴 · 실루엣(공통 + 세계 덮어쓰기)"""
    lw = (lk.get('worlds') or {}).get(w) or {}
    return dict(lk.get('face') or {}, **(lw.get('face') or {})), dict(lk.get('silhouette') or {}, **(lw.get('silhouette') or {}))


def eff_alt(lk, w):
    """2안의 그 세계 얼굴 · 실루엣 — lib/prompt-sam.js lookOf 와 같은 셈(null 은 지운다)"""
    f, s = eff(lk, w)
    a = lk.get('alt') or {}
    aw = (a.get('worlds') or {}).get(w) or {}
    for dst, srcs in ((f, (a.get('face'), aw.get('face'))), (s, (a.get('silhouette'), aw.get('silhouette')))):
        for src in srcs:
            for k, v in (src or {}).items():
                if v is None: dst.pop(k, None)
                else: dst[k] = v
    return f, s


def fam_of(fams, hair):
    return next((i for i, ks in enumerate(fams) if hair in ks), -1)


def alt_look(g, V, SP, cnt):
    """2안 하나 — 1안과 A1 의 칸이 다 다르게, 덜 쓴 값 먼저(cnt — 칸마다 쓴 수), 같으면 열쇠 해시"""
    k, lk, role = g['key'], g['look'], g.get('role')
    mine = {}   # 이 2안 안에서 세계끼리 같은 얼굴형 · 눈 · 앞머리는 뒤로
    def choose(axis, cands, salt='', bonus=None, weight=None):
        cands = [c for c in dict.fromkeys(cands) if c]
        if not cands: return None
        c0, m0 = cnt.setdefault(axis, {}), mine.setdefault(axis, set())
        score = lambda v: ((v in m0) * 1000 + (c0.get(v, 0) + 1) / (weight(v) if weight else 1) - (bonus(v) if bonus else 0), hkey('%s|alt|%s|%s|%s' % (k, axis, salt, v)))
        best = min(cands, key=score)
        c0[best] = c0.get(best, 0) + 1
        m0.add(best)
        return best
    f1 = lk.get('face') or {}
    s1 = lk.get('silhouette') or {}
    face = {}
    imp = [x for x in IMPRESSION.get(role, []) if x != f1.get('impression')] or [x for x in V['impression'] if x != f1.get('impression')]
    face['impression'] = choose('impression', imp)
    face['skin_tone'] = choose('skin_tone', [x for x in (SKIN_SOUTH if k in SOUTH else ALT_SKIN) if x != f1.get('skin_tone')])
    face['eye_color'] = choose('eye_color', [x for x in V['eye_color'] if x != f1.get('eye_color')])
    for a in ('brows', 'nose', 'lips', 'mark'):
        face[a] = choose(a, [x for x in AXES[a] if x != f1.get(a)])
    sil = {'body': choose('body', [x for x in BODY if x != s1.get('body')], weight=lambda v: BODY_W[BODY.index(v)]),   # 체형은 돌림 무게(BODY_W)에 맞춰 — 드문 체형만 몰리지 않게
           'hair_color': choose('hair_color', [x for x in V['hair_color'] if x != s1.get('hair_color')])}
    worlds, hairs1 = {}, {eff(lk, w)[1].get('hair') for w in WORLDS}
    used_hair = set()
    for w in WORLDS:
        fw1, sw1 = eff(lk, w)
        fam1 = fam_of(SP['fam'], sw1.get('hair'))
        hc = [h for h in PER_WORLD['hair'] if h not in hairs1 and h not in used_hair and not (h == 'slicked_back' and sw1.get('bangs') == 'swept_back')]
        hc = [h for h in hc if fam_of(SP['fam'], h) != fam1 or fam1 < 0] or hc   # 1안과 다른 머리 갈래 먼저
        hair = choose('hair', hc, w, bonus=lambda v: 1 if v in HAIR_WORLD[w] else 0)
        used_hair.add(hair)
        bangs = 'swept_back' if hair == 'slicked_back' else choose('bangs', [b for b in PER_WORLD['bangs'] if b != sw1.get('bangs')], w)
        fs = choose('face_shape', [x for x in PER_WORLD['face_shape'] if x != fw1.get('face_shape')], w)
        eyes = choose('eyes', [x for x in PER_WORLD['eyes'] if x != fw1.get('eyes')], w)
        size = choose('eye_size', [x for x in AXES['eye_size'] if x != fw1.get('eye_size') and (x, eyes) not in EYE_SIZE_FIX], w)
        tilt = choose('eye_tilt', [x for x in AXES['eye_tilt'] if x != fw1.get('eye_tilt') and (x, eyes) not in EYE_TILT_FIX], w)
        wf = {'face_shape': fs, 'eyes': eyes, 'eye_size': size, 'eye_tilt': tilt}
        opts = [x for x in CHEEK_OF.get(fs, []) if x != fw1.get('cheeks')]   # 광대 — 얼굴형 글에 광대 · 볼이 이미 있는 꼴엔 더하지 않는다(core v9 규칙)
        if opts and hkey(k + '|alt|ck|' + w) % 100 < 65: wf['cheeks'] = choose('cheeks', opts, w)
        elif fw1.get('cheeks'): wf['cheeks'] = None
        pool = [x for x in SP['pools'].get(role, {}).get(w, SP['sil'][w]) if x != ((g.get('worlds') or {}).get(w) or {}).get('sil')]
        worlds[w] = {'silhouette': {'hair': hair, 'bangs': bangs}, 'face': wf, 'sil': choose('sil:' + w, pool, w)}
        od = det_choose(SP, w, worlds[w]['sil'], det1(g, w), '%s|alt|%s' % (k, w), cnt)   # 의상 디테일 둘(2026-11-29) — 2안 실루엣과 안 부딪치게, 1안 디테일과 겹치지 않게
        if od: worlds[w]['outfit_detail'] = od
    imp2 = face['impression']
    eyes2 = {worlds[w]['face']['eyes'] for w in WORLDS}
    if f1.get('eye_spacing'): face['eye_spacing'] = None   # 값이 둘뿐 — 1안의 반대를 주면 GPT 설계가 고를 것이 없다
    elif hkey(k + '|alt|sp') % 100 < 40: face['eye_spacing'] = 'wide' if imp2 in SOFT_IMP else 'close' if imp2 in SHARP_IMP else ['close', 'wide'][hkey(k + '|alt|sp2') % 2]
    det = [x for x in ('aegyo_sal', 'heavy_lids', 'long_lashes') if x != f1.get('eye_detail') and not (x == 'heavy_lids' and eyes2 & {'doe', 'round_large'})]
    want = 'aegyo_sal' if imp2 in SOFT_IMP else 'heavy_lids' if imp2 in LIDS_IMP else 'long_lashes'
    if hkey(k + '|alt|dt') % 100 < 55 and det: face['eye_detail'] = want if want in det else det[hkey(k + '|alt|dt2') % len(det)]
    elif f1.get('eye_detail'): face['eye_detail'] = None
    return {'face': face, 'silhouette': sil, 'worlds': worlds, 'by': 'tools/sam-design.py alt', 'date': '2026-11-29',
            'why': '2안(2026-11-29 「A1 추천대로 … A5 1안도 남기는식으로」) — 1안과 얼굴 · 헤어 · 앞머리 · 머리색 · 체형 · 옷 실루엣이 세계마다 다 다르게, 덜 쓴 값 먼저 열쇠 해시로 골랐다. 화풍 · 무기 · 세력 색 · 노출 · 구도 · 나이 · 표정은 1안 그대로.'}


def alt_errors(g, V, SP):
    """2안이 1안과 A1 의 칸이 다 다른가 · 어휘 · 설계 규칙(체형 · 웃는 입 · 눈 부딪침 · 세계끼리 같은 사람) — 틀린 것 목록"""
    k, lk, errs = g['key'], g['look'], []
    a = lk.get('alt')
    pick = lk.get('pick') or {}
    for w, v in pick.items():
        if w not in WORLDS or v not in (1, 2): errs.append('%s look.pick.%s=%s — 세계 열쇠에 1 · 2' % (k, w, v))
        if v == 2 and not a: errs.append('%s look.pick.%s=2 인데 2안(look.alt)이 없다' % (k, w))
    if not a: return errs
    for x in set(a) - ALT_KEYS: errs.append('%s look.alt.%s 모르는 칸' % (k, x))
    seen = []
    for w in WORLDS:
        f1, s1 = eff(lk, w)
        f2, s2 = eff_alt(lk, w)
        for ax in ALT_FACE + ALT_WORLD:
            if not f2.get(ax) or f2.get(ax) == f1.get(ax): errs.append('%s 2안 %s %s 가 1안과 같거나 비었다(%s)' % (k, w, ax, f2.get(ax)))
        for ax in ALT_OPT:
            if f1.get(ax) and f2.get(ax) == f1.get(ax): errs.append('%s 2안 %s %s 가 1안과 같다(%s)' % (k, w, ax, f2.get(ax)))
        for ax in ('hair', 'bangs', 'hair_color', 'body'):
            if not s2.get(ax) or s2.get(ax) == s1.get(ax): errs.append('%s 2안 %s %s 가 1안과 같거나 비었다(%s)' % (k, w, ax, s2.get(ax)))
        sil2, sil1 = ((a.get('worlds') or {}).get(w) or {}).get('sil'), ((g.get('worlds') or {}).get(w) or {}).get('sil')
        if not sil2 or sil2 == sil1: errs.append('%s 2안 %s 옷 실루엣이 1안과 같거나 비었다(%s)' % (k, w, sil2))
        elif sil2 not in SP['sil'][w]: errs.append('%s 2안 %s 옷 실루엣 %s 가 표에 없다' % (k, w, sil2))
        for ax, v in list(f2.items()) + list(s2.items()):
            axis = ax
            if axis in V and v not in V[axis]: errs.append('%s 2안 %s %s=%s 어휘에 없다' % (k, w, ax, v))
        if s2.get('body') not in BODY: errs.append('%s 2안 체형 %s — 볼륨 · 굴곡 체형만' % (k, s2.get('body')))
        if f2.get('lips') == 'wide_smile': errs.append('%s 2안 크게 웃는 입' % k)
        if EYE_SIZE_FIX.get((f2.get('eye_size'), f2.get('eyes'))) or EYE_TILT_FIX.get((f2.get('eye_tilt'), f2.get('eyes'))):
            errs.append('%s 2안 %s 눈 크기 · 눈꼬리가 눈 모양 %s 와 부딪친다' % (k, w, f2.get('eyes')))
        if s2.get('hair') == 'slicked_back' and s2.get('bangs') != 'swept_back': errs.append('%s 2안 %s 넘긴 머리엔 넘긴 앞머리' % (k, w))
        errs += detail_errors('%s 2안 %s' % (k, w), s2, V)   # 가르마 · 머리 길이(2026-11-29) — 1안과 달라야 하는 칸은 아니다
        od2 = ((a.get('worlds') or {}).get(w) or {}).get('outfit_detail')
        if od2 is not None:   # 의상 디테일(2026-11-29) — 표 · 둘 · 부위 · 실루엣 · 1안과 겹침
            errs += det_errors('%s 2안 %s' % (k, w), SP, w, od2, sil2)
            if set(od2) & set(det1(g, w)): errs.append('%s 2안 %s 의상 디테일이 1안과 겹친다(%s)' % (k, w, ' · '.join(sorted(set(od2) & set(det1(g, w))))))
        seen.append((s2.get('hair'), f2.get('face_shape'), f2.get('eyes')))
    if len(set(seen)) < len(seen): errs.append('%s 2안 세계끼리 같은 사람(헤어 · 얼굴형 · 눈이 같다)' % k)
    return errs


WORD_CAP = 900   # 기본 화풍(칸 꼴) 세계 그림 낱말 한도 — tests/prompt-v2.cjs 와 같다


def prompt_words(d, keys):
    """장수마다 2안 세 세계 기본 화풍 지시문의 가장 긴 낱말 수 — {장수: (낱말, 세계)}"""
    import tempfile
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
        json.dump({'D': d, 'keys': keys}, f, ensure_ascii=False); tmp = f.name
    js = "const fs=require('fs'),vm=require('vm');const ctx={window:{},console};vm.createContext(ctx);" \
         "for(const f of ['lib/prompt-spec.js','lib/look-spec.js','lib/casual-tree.js','lib/casual-tree-v2.js','lib/prompt-sam.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);" \
         "const P=ctx.window.AtelierPrompt,S=JSON.parse(fs.readFileSync('data/style.json','utf8')),A=JSON.parse(fs.readFileSync(process.argv[1],'utf8')),o={};" \
         "for(const k of A.keys){let m=[0,''];for(const w of ['samguk','fantasy','mecha']){const n=P.build(P.designWithPick(A.D,k,w,2),S,k,w,{style:S.default}).split(/\\s+/).length;if(n>m[0])m=[n,w];}o[k]=m;}console.log(JSON.stringify(o))"
    try: return json.loads(subprocess.check_output(['node', '-e', js, tmp], cwd=ROOT))
    finally: os.unlink(tmp)


def alt(names, redo=False):
    """2안 짓기 — 이름이 없으면 지금 판(NEW_STYLES) 그림이 없는 장수 모두(이미 2안이 있으면 건너뛴다 — 옛 판 그림의 장수도, 2026-11-29 「2안만 설계쪽에 추가」), 이름을 주면 그 장수(지금 판에 그린 장수도 — 다시 그릴 때).
    1안은 늘 그대로 — 가르마 · 머리 길이도 그림이 하나도 없는 장수의 1안에만"""
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    V, SP = vocab(), spec_lists()
    G = {g['key']: g for g in d['generals']}
    for n in names:
        if n not in G: sys.exit('없는 장수: %s' % n)
    todo = [G[n] for n in names] if names else [g for g in d['generals'] if not drawn_new(img, g['key'])]
    todo = [g for g in todo if redo or not g['look'].get('alt')]
    for g in todo:
        if redo and 2 in (g['look'].get('pick') or {}).values(): sys.exit('%s 는 2안을 골라 그린 세계가 있다 — 다시 짓지 않는다' % g['key'])
    cnt = {}
    def tally(axis, v):
        if v: cnt.setdefault(axis, {})[v] = cnt.setdefault(axis, {}).get(v, 0) + 1
    for g in d['generals']:   # 1안 모두와 이미 있는 2안 — 덜 쓴 값 먼저
        if g in todo: g['look'].pop('alt', None)
        for w in WORLDS:
            for lookf in ((eff,) + ((eff_alt,) if g['look'].get('alt') else ())):
                f, s = lookf(g['look'], w)
                for ax in ('face_shape', 'eyes', 'eye_size', 'eye_tilt', 'cheeks'): tally(ax, f.get(ax))
                for ax in ('hair', 'bangs'): tally(ax, s.get(ax))
            tally('sil:' + w, ((g.get('worlds') or {}).get(w) or {}).get('sil'))
            if g['look'].get('alt'): tally('sil:' + w, ((g['look']['alt'].get('worlds') or {}).get(w) or {}).get('sil'))
        for lookf in ((eff,) + ((eff_alt,) if g['look'].get('alt') else ())):
            f, s = lookf(g['look'], 'samguk')
            for ax in ('impression', 'skin_tone', 'eye_color', 'brows', 'nose', 'lips', 'mark'): tally(ax, f.get(ax))
            for ax in ('body', 'hair_color'): tally(ax, s.get(ax))
    det_tally(d['generals'], cnt)   # 의상 디테일(2026-11-29) — 1안 모두와 남는 2안
    for g in todo:   # 그림 없는 장수의 1안 디테일(없을 때만) — 2안이 1안과 겹치지 않게 먼저
        for w in WORLDS:
            if not drawn_any(img, g['key']) and not det1(g, w):
                od = det_choose(SP, w, g['worlds'][w]['sil'], [], '%s|1|%s' % (g['key'], w), cnt)
                if od: g['worlds'][w]['outfit_detail'] = od
    errs = []
    tk = {g['key'] for g in todo}
    dcnt = detail_count([g for g in d['generals'] if g['key'] not in tk])
    for g in sorted(todo, key=lambda g: hkey(g['key'] + '|alt')):
        g['look']['alt'] = alt_look(g, V, SP, cnt)
        for w in WORLDS:   # 가르마 · 머리 길이(2026-11-29) — 2안에, 그림 없는 장수면 1안에도(그린 장수의 1안은 그대로)
            if not drawn_any(img, g['key']): detail_fill(g, w, 1, dcnt, V)
            detail_fill(g, w, 2, dcnt, V)
    # 낱말 한도(2026-11-29 세계컷 확장) — 2안 지시문이 WORD_CAP 을 넘으면 체형을 글이 짧은 덜 쓴 체형으로(체형 글이 4 ~ 25 낱말로 가장 크게 흔들린다)
    BT = {b: len(t.split()) for b, t in json.loads(subprocess.check_output(['node', '-e', "global.window=global;require('./lib/prompt-spec.js');require('./lib/look-spec.js');console.log(JSON.stringify(window.AtelierSpec.VOCAB_EN.body))"], cwd=ROOT)).items()}
    for _ in range(3):
        over = {k: v for k, v in prompt_words(d, [g['key'] for g in todo]).items() if v[0] >= WORD_CAP}
        if not over: break
        for g in todo:
            if g['key'] not in over: continue
            a, b1 = g['look']['alt'], g['look']['silhouette'].get('body')
            cur = a['silhouette']['body']; need = over[g['key']][0] - WORD_CAP + 1
            cands = [b for b in BODY if b not in (b1, cur) and BT[b] <= BT[cur] - need] or [b for b in BODY if b not in (b1, cur) and BT[b] < BT[cur]]
            if cands:
                c0 = cnt.setdefault('body', {})
                nb = min(cands, key=lambda b: ((c0.get(b, 0) + 1) / BODY_W[BODY.index(b)], hkey('%s|alt|cap|%s' % (g['key'], b))))
                c0[cur] = c0.get(cur, 1) - 1; c0[nb] = c0.get(nb, 0) + 1
                a['silhouette']['body'] = nb; need -= BT[cur] - BT[nb]
            if need > 0:   # 그래도 넘으면 그 세계 옷 실루엣을 글이 짧은 덜 쓴 것으로(역할 묶음 · 1안과 다르게) — 디테일은 새 실루엣에 맞춰 다시
                w = over[g['key']][1]; aw = a['worlds'][w]; SW = SP['silw'][w]; s1 = g['worlds'][w]['sil']
                pool = [x for x in SP['pools'].get(g.get('role'), {}).get(w, SP['sil'][w]) if x not in (s1, aw['sil']) and SW[x] <= SW[aw['sil']] - need]
                if pool:
                    c1 = cnt.setdefault('sil:' + w, {})
                    ns = min(pool, key=lambda x: (c1.get(x, 0), hkey('%s|alt|cap|%s|%s' % (g['key'], w, x))))
                    c1[aw['sil']] = c1.get(aw['sil'], 1) - 1; c1[ns] = c1.get(ns, 0) + 1; aw['sil'] = ns
                    if any(ns in (det_rows(SP, w)[x].get('not_with') or []) for x in aw.get('outfit_detail') or []):
                        od = det_choose(SP, w, ns, det1(g, w), '%s|alt|cap|%s' % (g['key'], w), cnt)
                        if od: aw['outfit_detail'] = od
    for g in todo: errs += alt_errors(g, V, SP)
    over = {k: v for k, v in prompt_words(d, [g['key'] for g in todo]).items() if v[0] >= WORD_CAP}
    errs += ['%s 2안 %s 지시문 %d 낱말 — 한도 %d' % (k, v[1], v[0], WORD_CAP) for k, v in over.items()]
    if errs:
        print('\n'.join(errs[:40])); sys.exit('2안이 규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    save(d)
    print('2안 — %d명(%s)' % (len(todo), '지금 판 그림 없는 장수(옛 판 그림 %d명 — 1안 그대로)' % sum(1 for g in todo if drawn_any(img, g['key'])) if not names else ' · '.join(g['key'] for g in todo)))


def pick_variant(name, world, v):
    """세계마다 고른 안 — 2 면 look.pick.<세계> = 2, 1 이면 지운다(없으면 1안)"""
    d = load(); g = next((x for x in d['generals'] if x['key'] == name), None)
    if not g: sys.exit('없는 장수: %s' % name)
    if world not in WORLDS or v not in ('1', '2'): sys.exit('pick <장수> <samguk|fantasy|mecha> <1|2>')
    lk = g['look']
    if v == '2' and not lk.get('alt'): sys.exit('%s 에 2안이 없다 — python3 tools/sam-design.py alt %s' % (name, name))
    p = dict(lk.get('pick') or {})
    if v == '2': p[world] = 2
    else: p.pop(world, None)
    if p: lk['pick'] = p
    else: lk.pop('pick', None)
    save(d); print('%s %s — %s안' % (name, world, v))


IMG_REPOS = ['sam-atelier-img', 'sam-atelier-img-2', 'sam-atelier-img-3']   # tools/img-repos.cjs 와 같은 차례


def picks(check=False, repos=None):
    """그림 저장소 기록에서 고른 안 맞추기 — 세계 그림 기록(records/<장수>/<세계>.<화풍>-ui.json)의 generation.variant(ours2 · 기록 variant 2 면 2안,
    ours1 · gpt1 · gpt2 면 1안)를 세계마다 가장 늦게 올린 것으로 look.pick 에. variant 가 없는 옛 기록은 안 센다. GPT 세션 길(기록만 올린다) 뒤에 돌린다 —
    API 길은 tools/api-draw.cjs stage 가 바로 적는다"""
    d = load(); out = []
    # --repos a,b,c — 그림 저장소 폴더를 직접 준다(등록 워크플로는 img-repo · img-repo-2 · img-repo-3 에 받는다, 2026-11-29 사용자 「워크플로에서 자동으로 고치게해줘」)
    dirs = [os.path.abspath(r) for r in repos if os.path.isdir(r)] if repos else [os.path.join(os.path.dirname(ROOT), r) for r in IMG_REPOS if os.path.isdir(os.path.join(os.path.dirname(ROOT), r))]
    if not dirs: sys.exit('그림 저장소(%s)를 코드 저장소 옆에 받아 둔다' % ' · '.join(IMG_REPOS))
    for g in d['generals']:
        seen = {}
        for base in dirs:
            rd = os.path.join(base, 'records', g['key'])
            if not os.path.isdir(rd): continue
            for f in os.listdir(rd):
                m = re.match(r'^(samguk|fantasy|mecha)\.([A-Za-z0-9_]+)-ui\.json$', f)
                if not m: continue
                try: r = json.load(open(os.path.join(rd, f), encoding='utf-8'))
                except ValueError: continue
                gen = r.get('generation') or {}
                v = gen.get('variant')
                if not v and r.get('variant') != 2: continue
                seen.setdefault(m.group(1), []).append((r.get('imported') or gen.get('date') or r.get('date') or '', 2 if v == 'ours2' or r.get('variant') == 2 else 1))
        lk = g['look']; p = dict(lk.get('pick') or {})
        for w, lst in seen.items():
            v = max(lst)[1]
            if v == 2 and not lk.get('alt'): out.append('%s %s — 2안 그림인데 설계표에 2안이 없다(건너뜀)' % (g['key'], w)); continue
            if (p.get(w) or 1) != v:
                out.append('%s %s — %s안' % (g['key'], w, v))
                if v == 2: p[w] = 2
                else: p.pop(w, None)
        if p: lk['pick'] = p
        else: lk.pop('pick', None)
    if not check: save(d)
    print('고른 안 맞추기%s — %s' % (' (대조만)' if check else '', ' · '.join(out) or '바뀐 것 없음'))


def status():
    d = load(); gs = d['generals']
    for st in STATES:
        print('%-5s %d' % (st, sum(1 for g in gs if g['designed'] == st)))
    for g in gs:
        if g.get('redo'):
            print('다시 설계 요청 %s — %s (%s)' % (g['key'], g['redo']['why'], g['redo']['date']))


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'check'
    if cmd == 'approve':
        approve(sys.argv[2:])
    elif cmd == 'redo':
        redo(sys.argv[2], ' '.join(sys.argv[3:]))
    elif cmd == 'alt':
        alt([x for x in sys.argv[2:] if x != '--redo'], '--redo' in sys.argv[2:])
    elif cmd == 'hairdetail':
        hairdetail([x for x in sys.argv[2:] if x != '--redo'], '--redo' in sys.argv[2:])
    elif cmd == 'pick':
        pick_variant(*sys.argv[2:5])
    elif cmd == 'picks':
        ra = sys.argv[sys.argv.index('--repos') + 1].split(',') if '--repos' in sys.argv else None
        picks('--check' in sys.argv[2:], ra)
    else:
        {'seed': seed, 'check': check, 'status': status, 'rehair': rehair, 'reface': reface, 'reshape': reshape}[cmd]()
