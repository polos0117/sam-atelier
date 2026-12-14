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
  python3 tools/sam-design.py palette [--redo]          갑옷색 다양화(2026-11-30) — 군웅록 덧색(palette_accent)을 지금 이력(고침 표 · extra.career · 정사 palette_career)으로 다시 짓고,
                                                     장수마다 1안 look.palette_personal · 2안 look.alt.palette_personal(세력 계열 shade · 금속 · 덧색 하나)을 채운다(--redo 면 모두 다시). 새 장수 · alt 뒤에도
  python3 tools/sam-design.py picks [--check]          그림 저장소 기록(generation.variant — ours1 · ours2 · gpt1 · gpt2)에서 세계마다 고른 안을 look.pick 에 맞춘다(GPT 세션 길 뒤)
  python3 tools/sam-design.py eyes                   눈 색 노란 계열 줄이기(2026-12-02 「눈 색에 노란색이 왜 이렇게 많은거 같아?」, core v13 갈색 넷) — 그림 없는 1안 · 지금 판 그림 없는 2안의
                                                     노란 계열 눈 색(EYE_YELLOW)을 갈색 쪽(EYE_BROWN)으로, 일부는 세력 팔레트 다른 색으로. check 가 안마다 노란 몫 12% 를 본다.
                                                     --drawn-eye 면 그린 1안도 눈 색 한 칸만(같은 날 「응 그 칸만 풀어서 바꿔줘」 — 정체인 노랑 EYE_KEEP 은 둔다)
  python3 tools/sam-design.py child [--drawn]        각진 얼굴 + 아이 같은 값 겹침 고치기(2026-12-02 — 도시 공방 사용자 「… 앞으로는 같은 조합 안나오게해줘.」) — 그림 없는 설계(1안 어느 판이든 그림 없음 · 2안 지금 판 그림 없음)의
                                                     겹친 안마다 가장 적은 칸만(child_fix — 표식 → 애교살 → 눈 크기 → 코 → 인상 → 눈 모양 → 체형). check 가 겹침을 막는다(그린 설계는 알림), alt · reface · nobaby · seed 는 만들지 않는다
                                                     --drawn 이면 그린 설계(1안 drawn_any · 2안 drawn_new)도 child_fix 가 만지는 칸만 — 겹친 세계의 세계 칸에만(다른 세계 · 다른 안 지시문은 그대로).
                                                     사용자 「설계만 고쳐줘」(CHILD_DRAWN_QUOTE — 그림은 그대로 · 다음에 다시 그릴 때 새 설계). 사용자가 부탁할 때만
  python3 tools/sam-design.py chest                  세계컷 가슴 재단(2026-12-09 「… 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」) — 그림 없는 설계(1안 drawn_any ·
                                                     2안 drawn_new 아님)의 worlds.<세계>.chest · look.alt.worlds.<세계>.chest 를 다섯에 하나 underboob · sideboob 로(난수 없이).
                                                     메카는 노출이 가슴 창을 여는 장수만, sweetheart 디테일 설계 · 바꾸면 낱말 한도(CHEST_CAPS)를 넘는 설계는 빼고.
                                                     check 가 값 · 1안 2안 같은 재단을 본다
  python3 tools/sam-design.py ages [--dry]           나이 재분배(2026-12-06 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배 시켜줘」) — 그린 장수도.
                                                     지금 나이 순위(어린 쪽부터, 같으면 열쇠 해시)의 분위로 nineteen 20 · baby_faced 20 · early_20s 25 · mid_20s 20 · late_20s 15%
                                                     (AGE_SHARE). 사용자가 정한 30대(look.age_note)는 그대로 · 몫 밖. history 나이는 옛 1안과의 단계 차를 새 1안에. 두 번 돌려도 같다
  python3 tools/sam-design.py nobaby                 아기 얼굴형 빼기(2026-12-01 「아기얼굴형은 도시랑 삼국지에선 빼자」) — 1안 · 2안의 baby_face 자리마다 얼굴형을 다시 고른다(1안은 그 한 칸만),
                                                     지금 판 그림 없는 2안은 눈을 작게 하는 값이 겹치면 heavy_lids 를 뺀다. check 가 baby_face 를 막는다
  python3 tools/sam-design.py altsil                 실루엣 열둘 더(2026-12-07 「실루엣을 많이 늘려줘」) — 새 실루엣을 2안에: 1안 · 2안을 합쳐 갈래마다 고르게(차 3 까지 — tests/prompt-v2 는 4).
                                                     지금 판 그림이 없는 장수의 2안 옷 실루엣만(그 세계에서 2안을 골랐으면 그대로) — 역할 묶음 안 · 1안과 다르게 · 세계마다 한 번, 낱말 한도 WORD_CAP.
                                                     새 실루엣과 부딪치는 디테일은 다시 고르고, sil-spread --rebalance 가 옮긴 1안(그림 없는 장수)의 디테일도 같이. 얼굴 · 머리 · 체형 · 색은 그대로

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
# 2026-12-02 눈 색 — 노란 계열 줄이기(사용자 「기분탓인지 모르겠는데 4개공방 눈 색에 노란색이 왜 이렇게 많은거 같아?」 → 「… 눈 색 작업해줘」, core v13 갈색 넷):
# 세력 팔레트의 amber · gold 를 갈색(EYE_BROWN)으로 — 따뜻한 눈은 그림에서 금빛 · 노랑으로 나온다. 돌림은 look 이 없는 새 장수만(seed · add-generals)
EYE_COLOR = {
 'wei': ['steel_blue', 'ice_blue', 'navy', 'graphite_grey', 'violet', 'grey_brown'],
 'shu': ['emerald', 'forest_green', 'leaf_green', 'chestnut_brown', 'dark_brown'],
 'wu': ['crimson', 'black_brown', 'ember', 'soft_brown', 'coral'],
 'qun': ['violet', 'chestnut_brown', 'dark_brown', 'crimson', 'teal'],
}
# 노란 계열 눈 색(2026-12-02 — 네 공방 같은 묶음). 한 안(1안 · 2안)에서 이 몫이 EYE_YELLOW_CAP 을 넘으면 check 가 알린다 — 잠기지 않은 설계가 넘기면 막는다
EYE_YELLOW = {'amber', 'gold', 'honey', 'rust_amber', 'sodium_yellow', 'pale_citrine', 'chartreuse', 'hazel'}
EYE_YELLOW_CAP = 0.12
EYE_BROWN = ['dark_brown', 'chestnut_brown', 'black_brown', 'soft_brown', 'grey_brown']   # core v13 — 「not amber or gold」
EYE_BROWN_DEEP = ['black_brown', 'dark_brown', 'chestnut_brown']                          # 짙은 피부(남방 · bronze · deep_brown)엔 짙은 갈색 쪽
# 눈 색 한글(요약 summary.ko 「<색> 눈」 · 까닭 「눈 색(<색>)」 — tools/batches 의 eye_ko 와 같은 말)
EYE_KO = {'steel_blue': '강철빛 파랑', 'ice_blue': '얼음빛', 'navy': '남빛', 'graphite_grey': '흑연빛', 'violet': '연보라', 'emerald': '에메랄드', 'forest_green': '숲빛',
          'leaf_green': '잎빛', 'amber': '호박빛', 'gold': '금빛', 'crimson': '진홍', 'ember': '불씨빛', 'coral': '산호빛', 'teal': '청록', 'azure': '창공빛', 'sky_blue': '하늘빛',
          'hazel': '담갈색', 'honey': '꿀빛', 'rose': '장밋빛', 'lilac': '라일락빛', 'magenta': '마젠타', 'aqua': '맑은 물빛', 'jade': '옥빛', 'sapphire': '사파이어빛',
          'indigo': '쪽빛', 'silver': '은빛', 'obsidian': '흑요석빛', 'dark_brown': '짙은 갈색', 'chestnut_brown': '밤갈색', 'black_brown': '흑갈색', 'soft_brown': '부드러운 갈색',
          'grey_brown': '회갈색'}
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
# 나이(2026-12-06 사용자 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배 시켜줘」, core v14 nineteen · v15 baby_faced) —
# 돌림 다섯과 몫(%). 어린 쪽부터 — ages 가 지금 나이 순위대로 이 차례로 나눠 준다. 30대는 사용자가 콕 집은 장수(look.age_note — 2026-11-03 「미시 느낌」)만
AGE_SHARE = [('nineteen', 20), ('baby_faced', 20), ('early_20s', 25), ('mid_20s', 20), ('late_20s', 15)]
AGES = [a for a, _ in AGE_SHARE]
AGE_W = [w for _, w in AGE_SHARE]
AGE_ORDER = AGES + ['early_30s', 'late_30s']   # 순위 매김 — 어린 쪽부터(옛 값 30대도 줄 세운다)
AGE_KO = {'nineteen': '열아홉(성인)', 'baby_faced': '동안', 'early_20s': '20대 초반', 'mid_20s': '20대 중반', 'late_20s': '20대 후반',
          'early_30s': '30대 초반', 'late_30s': '30대 후반'}
AGE_QUOTE = '2026-12-06 사용자 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배 시켜줘」'
AXES = {
 'age': AGES,   # 2026-11-08 「한단계 어리게」 로 early_30s 를 뺐고, 2026-12-06 nineteen · baby_faced 를 더했다 — auto_look 은 AGE_W 몫으로 고른다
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
 # 아기 얼굴형(baby_face)도 뺀다 — 어휘(core)엔 남지만 이 공방 설계엔 없다(2026-12-01 「아기얼굴형은 도시랑 삼국지에선 빼자. 화풍이 반실사쪽인데 너무 이상하게 나온다.」, check 가 막는다)
 'face_shape': ['oval', 'heart', 'diamond', 'round', 'v_line', 'inverted_triangle'],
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


# 어두운 피부엔 도톰한 입술 · 붉은 립 없음(2026-12-07 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아 … 다른 곳도 마찬가지」) — 네 공방 같은 규칙
DARK_SKIN = ('bronze', 'deep_brown')
DARK_NO_LIPS = ('full_wide', 'heart_full', 'plush_pout', 'm_lip')
DARK_NO_MARK = ('red_lip', 'dark_lip')


def dark_lip_errs(face):
    if (face or {}).get('skin_tone') not in DARK_SKIN: return []
    return (['도톰한 입술(%s)' % face['lips']] if face.get('lips') in DARK_NO_LIPS else []) + (['붉은 립(%s)' % face['mark']] if face.get('mark') in DARK_NO_MARK else [])


def auto_look(g):
    k, fac, role = g['key'], g['faction'], g['role']
    face = {'eye_color': pick(EYE_COLOR[fac], k, 2), 'impression': pick(IMPRESSION[role], k, 3), 'expr': pick(EXPR[role], k, 4),
            'skin_tone': pick(SKIN_SOUTH if k in SOUTH else SKIN, k, 5)}
    for i, (a, lst) in enumerate(AXES.items()):
        face[a] = weighted(lst, AGE_W, k, 11 + i) if a == 'age' else pick(lst, k, 11 + i)   # 나이는 ages 와 같은 몫(AGE_SHARE)
    if face['skin_tone'] in DARK_SKIN:   # 어두운 피부 — 도톰한 입술 · 붉은 립 빼고 다시
        if face.get('lips') in DARK_NO_LIPS: face['lips'] = pick([x for x in AXES['lips'] if x not in DARK_NO_LIPS], k, 41)
        if face.get('mark') in DARK_NO_MARK: face['mark'] = pick([x for x in AXES['mark'] if x not in DARK_NO_MARK], k, 42)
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
    # 각진 얼굴 + 아이 같은 값 겹침(2026-12-02) — 겹치면 표식 → 코 → 인상 → 눈 크기 차례로 아이 같지 않은 값으로
    for a, to in (('mark', 'bare'), ('nose', 'straight_narrow'), ('impression', next((x for x in IMPRESSION[role] if x not in CHILD_IMP), 'elegant')), ('eye_size', 'medium')):
        if not any(child_clash(dict(face, **worlds[w]['face']), sil) for w in WORLDS): break
        if a == 'eye_size' and face.get(a) == 'large' or a != 'eye_size' and face.get(a) in CHILD_IMP + CHILD_NOSE + ('blush',): face[a] = to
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
        for v, fc in ((1, lk.get('face') or {}), (2, dict(lk.get('face') or {}, **(((lk.get('alt') or {}).get('face')) or {})))):
            if v == 2 and not lk.get('alt'): continue
            for e in dark_lip_errs(fc):
                errs.append('%s %d안 어두운 피부(%s)에 %s — 보통 · 얇은 입술, 누드 · 연한 입술로' % (k, v, fc.get('skin_tone'), e))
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
            for nm, ff in (('1안', eff(lk, w)[0]), ('2안', eff_alt(lk, w)[0] if lk.get('alt') else {})):
                if ff.get('face_shape') in NO_FACE: errs.append('%s %s %s 얼굴형 %s — 이 공방에선 뺐다(2026-12-01 「아기얼굴형은 … 빼자」, python3 tools/sam-design.py nobaby)' % (k, nm, w, ff['face_shape']))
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
    errs += chest_errors(d, SP)   # 세계컷 가슴 재단(2026-12-09) — 값 · 1안 2안 같은 재단 · 메카 가슴 창 · 부딪치는 디테일
    errs += palette_errors(d)   # 갑옷색 다양화(2026-11-30) — 덧색 이력 · 변주 어휘 · 짝 겹침 · 머리색
    ew, ee = eye_yellow_report(d)   # 눈 색 노란 계열 몫(2026-12-02)
    errs += ee
    for x in ew: print('(알림) ' + x)
    ce, cw = child_report(d)   # 각진 얼굴 + 아이 같은 값 겹침(2026-12-02) — 그림 없는 설계는 틀림 · 그린 설계는 알림
    errs += ce
    for x in cw: print('(알림) ' + x)
    ae = age_errors(d)   # 나이(2026-12-06) — 다섯 값만, 30대는 age_note 장수만. 몫이 어긋나면(새 장수 · 손으로 고친 나이) 알림 — ages 로 맞춘다
    errs += ae
    if not ae:
        G0 = {g['key']: g for g in d['generals']}
        drift = sum(1 for k, v in age_targets(d).items() if G0[k]['look']['face']['age'] != v)
        if drift: print('(알림) 나이 몫(AGE_SHARE)과 다른 장수 %d — python3 tools/sam-design.py ages' % drift)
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
 'brows': {'straight_thin': [('straight_short', 50)], 'high_arched': [('thick_arched', 40)], 'arched_thin': [('faint', 30)], 'soft_round': [('faint', 20)]},
 'nose': {'small_button': [('snub', 50)], 'petite_straight': [('pointed_tip', 40)], 'high_bridge': [('pointed_tip', 40)]},
 'lips': {'soft_medium': [('downturned', 35), ('cat_mouth', 35)], 'heart_full': [('m_lip', 40)], 'small_bow': [('m_lip', 30)], 'thin_bow': [('cat_mouth', 30)]},
 'mark': {'bare': [('sun_kissed', 30)], 'blush': [('sun_kissed', 30)], 'mole_eye': [('mole_cheek', 30)]},
}
# 광대는 세계마다(얼굴형이 세계마다 다르다) — 얼굴형 글에 이미 광대 · 볼이 있는 것(round · diamond · inverted_triangle · angular)은 더하지 않는다. 아기 얼굴형(baby_face)은 2026-12-01 뺐다(NO_FACE)
CHEEK_OF = {'heart': ['high'], 'v_line': ['lean'], 'long': ['lean', 'high'], 'square_soft': ['high'], 'oval': ['high', 'full', 'lean']}
NO_FACE = {'baby_face'}   # 이 공방 설계에 쓰지 않는 얼굴형(2026-12-01 사용자 「아기얼굴형은 도시랑 삼국지에선 빼자」) — check 가 1안 · 2안 모두 막는다
SOFT_FACE_W = {'heart': 3, 'oval': 3, 'round': 1.5}   # 아기 얼굴형을 갈아 끼울 때 — 부드러운 꼴 먼저(아이 같은 인상 없이)
EYE_SMALL = {'droopy_soft', 'sleepy', 'hooded'}   # 눈을 작게 · 졸리게 하는 눈 모양
LIDS_HEAVY_IMP = {'languid', 'provocative'}       # 반쯤 감은 눈의 인상(languid — sleepy-eyed, provocative — half-lidded)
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
            if det == 'aegyo_sal' and any(child_clash(dict(eff(lk, w)[0], eye_detail=det), eff(lk, w)[1]) for w in WORLDS): det = 'long_lashes'   # 아이 같은 값 겹침(2026-12-02)
            f['eye_detail'] = det
        for a in ('eye_spacing', 'eye_detail'):
            if f.get(a): notes.append('%s %s' % (a, f[a])); cnt[a + ':' + f[a]] = cnt.get(a + ':' + f[a], 0) + 1
        lk['reface'] = '2026-11-29'   # 다시 돌려도 두 번 다듬지 않는다
        fix_eye_clash(lk)
        if child_worlds(lk, 1): child_fix(g, 1, vocab(), spec_lists())   # 아이 같은 값 겹침(2026-12-02) — 다듬은 값이 겹치면 가장 적은 칸만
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
ALT_KEYS = {'face', 'silhouette', 'worlds', 'why', 'by', 'date', 'palette_personal'}   # 갑옷색 변주(2026-11-30)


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
         "console.log(JSON.stringify({pools:T.SIL_POOLS,sil,fam:T.WORLD_FREE.hairFamilies.map(f=>f.keys),det:T.OUTFIT_DETAILS||{},parts:T.OUTFIT_PARTS||{},chest:Object.keys(T.CHEST||{}),mopen:((T.WORLDS.filter(w=>w.key==='mecha')[0]||{}).exposureOpen||[]).map(o=>o.key),mopenN:(T.WORLDS.filter(w=>w.key==='mecha')[0]||{}).exposureOpenN||2,silw:Object.fromEntries(Object.entries(T.SILHOUETTES).map(([w,l])=>[w,Object.fromEntries(l.map(x=>[x.key,x.en.split(/\\s+/).length]))]))}))"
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
    face['eye_color'] = choose('eye_color', [x for x in V['eye_color'] if x != f1.get('eye_color')], weight=lambda v: 0.25 if v in EYE_YELLOW else 1.5 if v in EYE_BROWN else 1)   # 노란 계열은 덜, 갈색은 더(2026-12-02)
    for a in ('brows', 'nose', 'lips', 'mark'):
        face[a] = choose(a, [x for x in AXES[a] if x != f1.get(a) and not (face['skin_tone'] in DARK_SKIN and x in (DARK_NO_LIPS + DARK_NO_MARK))])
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
    stack = max(lids_stack(dict(face, **worlds[w]['face'])) for w in WORLDS)   # 2026-12-01 — 눈을 작게 하는 값이 둘 이상 겹친 얼굴엔 heavy_lids 를 더 얹지 않는다
    det = [x for x in ('aegyo_sal', 'heavy_lids', 'long_lashes') if x != f1.get('eye_detail') and not (x == 'heavy_lids' and (eyes2 & {'doe', 'round_large'} or stack >= 2))]
    want = 'aegyo_sal' if imp2 in SOFT_IMP else 'heavy_lids' if imp2 in LIDS_IMP else 'long_lashes'
    if hkey(k + '|alt|dt') % 100 < 55 and det: face['eye_detail'] = want if want in det else det[hkey(k + '|alt|dt2') % len(det)]
    elif f1.get('eye_detail'): face['eye_detail'] = None
    return {'face': face, 'silhouette': sil, 'worlds': worlds, 'by': 'tools/sam-design.py alt', 'date': '2026-11-29',
            'why': '2안(2026-11-29 「A1 추천대로 … A5 1안도 남기는식으로」) — 1안과 얼굴 · 헤어 · 앞머리 · 머리색 · 체형 · 옷 실루엣이 세계마다 다 다르게, 덜 쓴 값 먼저 열쇠 해시로 골랐다. 화풍 · 무기 · 세력 색 · 노출 · 구도 · 나이 · 표정은 1안 그대로.'}


def lids_stack(f):
    """그 세계 얼굴에서 눈을 작게 · 졸리게 하는 값의 수(작은 눈 · 처진 눈꼬리 · 처진 · 졸린 · 무거운 눈 · 반쯤 감은 인상) — 눈매 디테일 heavy_lids 를 빼고"""
    return (f.get('eye_size') == 'small') + (f.get('eye_tilt') == 'down') + (f.get('eyes') in EYE_SMALL) + (f.get('impression') in LIDS_HEAVY_IMP)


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


# ── 각진 얼굴 + 아이 같은 값 겹침(2026-12-02 도시 공방 사용자 「베네치아 1안 설계 너무 이상해..」 → 「응 올려줘. 나머지 다른 설계도 고쳐주고, 앞으로는 같은 조합 안나오게해줘.」) ──
# 반실사 화풍에서 각진 턱에 아이 같은 값(귀여운 인상 · 크고 둥근 눈 · 단추 코 · 홍조 · 작은 키에 큰 가슴 · 애교살)이 몰리면 어색하다. 한 안 · 한 세계(합친 값)에서 무리 여섯 가운데
# 몇이 아이 같은가를 센다: 인상 · 눈(둥근 큰 눈 · 사슴 눈 · 큰 눈 크기) · 코 · 홍조(blush 만) · 작은 체구(petite 든 체형) · 애교살. 각진 얼굴형(CHILD_ANGULAR)은 둘까지, 아무 얼굴형이든 셋까지 —
# 넘으면 겹침. check — 그림 없는 설계(1안 어느 판이든 그림 없음 · 2안 지금 판 그림 없음)는 틀림, 그린 설계는 알림. 고르는 도구(alt · reface · nobaby · seed)는 만들지 않는다(child_fix)
CHILD_IMP = ('cute', 'innocent', 'shy', 'cheerful', 'coquettish', 'dreamy')
CHILD_EYES = ('round_large', 'doe')
CHILD_NOSE = ('small_button', 'snub', 'upturned')
CHILD_ANGULAR = ('square_soft', 'long', 'diamond')
CHILD_MAX_ANGULAR, CHILD_MAX = 2, 3
CHILD_DATE = '2026-12-02'
CHILD_QUOTE = '도시 공방 사용자 「베네치아 1안 설계 너무 이상해..」 → 「… 앞으로는 같은 조합 안나오게해줘.」'
# 그린 설계도 겹침 칸만 풀기(2026-12-02 사용자 「설계만 고쳐줘」 — child --drawn): 그린 1안(어느 판이든) · 지금 판에서 그린 2안의 잠금을 child_fix 가 만지는 칸
# (mark · eye_detail · eyes · eye_size · nose · impression · body)만, 겹친 세계의 세계 칸(look.worlds.<세계> · alt.worlds.<세계>)에만 푼다 — 같은 장수 다른 세계 · 다른 안 글은 그대로.
# 그림은 그대로 두고 다음에 다시 그릴 때 새 설계로. 다른 규칙(1안 ≠ 2안 · 세계끼리 다른 사람 · 눈 노랑 몫 · 낱말 한도)은 그대로
CHILD_DRAWN_QUOTE = '사용자 「설계만 고쳐줘」'
# 고칠 때 새 값 후보(앞이 먼저 — 그 안의 결을 살리는 쪽)
CHILD_IMP_TO = {'cute': ('mischievous', 'sassy', 'confident'), 'innocent': ('soft', 'elegant', 'wistful'), 'shy': ('wistful', 'soft', 'melancholic'),
                'cheerful': ('confident', 'sassy', 'mischievous'), 'dreamy': ('wistful', 'mysterious', 'melancholic'), 'coquettish': ('sassy', 'mischievous', 'seductive')}
CHILD_MARK_TO = ('bare', 'mole_cheek', 'gloss', 'mole_eye')
CHILD_NOSE_TO = ('straight_narrow', 'pointed_tip', 'petite_straight', 'high_bridge', 'aquiline')
CHILD_EYES_TO = ('almond_wide', 'double_lid', 'deep_set', 'peach_blossom', 'monolid_long')
CHILD_BODY_TO = {'petite_curvy': ('curvy', 'pear_curvy', 'willowy_curvy'), 'petite_voluptuous': ('voluptuous', 'hourglass', 'busty_slender')}


def child_hits(f, s):
    """그 안 · 그 세계(합친 face · silhouette)의 아이 같은 값 무리 — 목록(impression · eyes · nose · blush · petite · aegyo_sal)"""
    return [n for n, hit in (('impression', f.get('impression') in CHILD_IMP), ('eyes', f.get('eyes') in CHILD_EYES or f.get('eye_size') == 'large'),
                             ('nose', f.get('nose') in CHILD_NOSE), ('blush', f.get('mark') == 'blush'), ('petite', 'petite' in (s.get('body') or '')),
                             ('aegyo_sal', f.get('eye_detail') == 'aegyo_sal')) if hit]


def child_clash(f, s):
    """각진 얼굴에 아이 같은 값 셋 이상 · 아무 얼굴형에 넷 이상"""
    return len(child_hits(f, s)) > (CHILD_MAX_ANGULAR if f.get('face_shape') in CHILD_ANGULAR else CHILD_MAX)


def child_worlds(lk, v):
    """그 안(1 · 2)에서 겹친 세계"""
    if v == 2 and not lk.get('alt'): return []
    return [w for w in WORLDS if child_clash(*(eff(lk, w) if v == 1 else eff_alt(lk, w)))]


def child_report(d):
    """(틀림, 알림) — 그림 없는 설계의 겹침은 틀림, 그린 설계는 알림"""
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    errs, warns = [], []
    for g in d['generals']:
        for v in (1, 2):
            for w in child_worlds(g['look'], v):
                f, s = eff(g['look'], w) if v == 1 else eff_alt(g['look'], w)
                drawn = drawn_any(img, g['key']) if v == 1 else drawn_new(img, g['key'])
                (warns if drawn else errs).append('%s %d안 %s 아이 같은 값 겹침 — 얼굴형 %s 에 %s(%s)%s' % (
                    g['key'], v, w, f.get('face_shape'), ' · '.join(child_hits(f, s)), '각진 얼굴은 %d개까지' % CHILD_MAX_ANGULAR if f.get('face_shape') in CHILD_ANGULAR else '%d개까지' % CHILD_MAX,
                    ' — 그린 설계라 둔다(사용자가 부탁하면 child --drawn — 그 칸만)' if drawn else ' — python3 tools/sam-design.py child'))
    return errs, warns


def child_one_errors(g, V, SP):
    """겹침을 고친 뒤 지켜야 할 것 — 2안 규칙(alt_errors) · 1안 세계끼리 다른 사람 · 1안 눈 크기 · 눈꼬리 부딪침 · 어휘"""
    errs = alt_errors(g, V, SP)
    lk, seen = g['look'], []
    for w in WORLDS:
        f, s = eff(lk, w)
        if EYE_SIZE_FIX.get((f.get('eye_size'), f.get('eyes'))) or EYE_TILT_FIX.get((f.get('eye_tilt'), f.get('eyes'))): errs.append('%s 1안 %s 눈 부딪침' % (g['key'], w))
        for a, x in list(f.items()) + list(s.items()):
            if a in V and x not in V[a]: errs.append('%s 1안 %s %s=%s 어휘에 없다' % (g['key'], w, a, x))
        if s.get('body') not in BODY: errs.append('%s 1안 체형 %s' % (g['key'], s.get('body')))
        seen.append((s.get('hair'), f.get('face_shape'), f.get('eyes')))
    if len(set(seen)) < len(seen): errs.append('%s 1안 세계끼리 같은 사람' % g['key'])
    return errs


def child_fix(g, v, V, SP, why=True, local=False):
    """그 안(1 · 2)의 겹침을 가장 적은 칸으로 푼다 — 수의 값 차례(표식 → 애교살 → 눈 크기 → 코 → 인상 → 눈 모양 → 체형), 공통 칸은 세 세계에 같이 걸린다.
    child_one_errors 를 지키는 첫 것. 바꾼 칸 목록(못 풀면 sys.exit). why=True 면 그 안의 까닭 끝에 한 토막(요약의 체형 이름도).
    local=True(그린 설계 — child --drawn)면 공통 칸 대신 겹친 세계의 세계 칸에만 적는다(다른 세계 · 다른 안 지시문 그대로 · 애교살은 지우지 않고 long_lashes · 요약은 그대로)"""
    lk = g['look']
    bad = child_worlds(lk, v)
    if not bad: return []
    a = lk.get('alt') if v == 2 else None
    wbox = lambda w, part: (lk['worlds'][w] if v == 1 else a.setdefault('worlds', {}).setdefault(w, {})).setdefault(part, {})
    if local:   # 칸마다 겹친 세계 수만큼 — (상자, 칸, 후보) 묶음을 세계마다 하나씩(bad 가 하나면 한 칸)
        face_box = sil_box = None
        wface_box = lambda w: wbox(w, 'face')
    else:
        face_box = lambda: lk['face'] if v == 1 else a.setdefault('face', {})
        wface_box = lambda w: wbox(w, 'face')
        sil_box = lambda: lk['silhouette'] if v == 1 else a.setdefault('silhouette', {})
    fbox = lambda: [face_box] if not local else [(lambda w=w: wbox(w, 'face')) for w in bad]
    sbox = lambda: [sil_box] if not local else [(lambda w=w: wbox(w, 'silhouette')) for w in bad]
    wname, made = {}, []
    if local:
        for w in bad:
            for part in ('face', 'silhouette'):
                held = (lk['worlds'] if v == 1 else a.get('worlds') or {}).get(w)
                if not (held and part in held): made.append((w, part))   # 새로 만든 빈 칸은 끝에 지운다(설계표 글 그대로)
                wname[id(wbox(w, part))] = w

    def tidy():
        for w, part in made:
            ws = lk['worlds'] if v == 1 else a.get('worlds') or {}
            if w in ws and not ws[w].get(part): ws[w].pop(part, None)
            if v == 2 and w in ws and not ws[w]: ws.pop(w)
        if v == 2 and 'worlds' in a and not a['worlds']: a.pop('worlds')
    ev = (lambda w: eff(lk, w)) if v == 1 else (lambda w: eff_alt(lk, w))
    rot = lambda opts, tag: sorted(opts, key=lambda o: (opts.index(o) // 2, hkey('%s|child|%d|%s|%s' % (g['key'], v, tag, o))))
    hits = {h for w in bad for h in child_hits(*ev(w))}
    f0, s0 = ev(bad[0])
    moves = []   # (값, [(상자, 칸, 후보들)])
    if 'blush' in hits: moves.append((1, [(b, 'mark', rot(CHILD_MARK_TO, 'mark')) for b in fbox()]))
    if 'aegyo_sal' in hits: moves.append((2, [(b, 'eye_detail', ['long_lashes'] if local else ['long_lashes', None]) for b in fbox()]))
    for w in bad:
        f, _ = ev(w)
        if f.get('eye_size') == 'large' and f.get('eyes') not in CHILD_EYES: moves.append((3, [(lambda w=w: wface_box(w), 'eye_size', ['medium'])]))
        elif f.get('eyes') in CHILD_EYES and f.get('eye_size') != 'large': moves.append((6, [(lambda w=w: wface_box(w), 'eyes', rot(CHILD_EYES_TO, 'eyes|' + w))]))
        elif f.get('eyes') in CHILD_EYES: moves.append((8, [(lambda w=w: wface_box(w), 'eyes', rot(CHILD_EYES_TO, 'eyes|' + w)), (lambda w=w: wface_box(w), 'eye_size', ['medium'])]))
    if 'nose' in hits: moves.append((4, [(b, 'nose', rot(CHILD_NOSE_TO, 'nose')) for b in fbox()]))
    if 'impression' in hits: moves.append((5, [(b, 'impression', list(CHILD_IMP_TO.get(f0.get('impression'), ('elegant',)))) for b in fbox()]))
    if 'petite' in hits: moves.append((9, [(b, 'body', list(CHILD_BODY_TO.get(s0.get('body'), ('curvy',)))) for b in sbox()]))
    import itertools
    base = set(child_one_errors(g, V, SP))   # 고치기 전부터 있던 틀림은 새로 만든 것만 본다(alt 가 짓는 도중 — 낱말 한도 맞추기 전)
    combos = sorted((c for n in range(1, len(moves) + 1) for c in itertools.combinations(moves, n)), key=lambda c: (len(c), sum(m[0] for m in c)))
    for combo in combos:
        slots = [x for m in combo for x in m[1]]
        for vals in itertools.islice(itertools.product(*[o for _, _, o in slots]), 30):
            old = [(box(), ax, box().get(ax, KeyError)) for box, ax, _ in slots]
            for (bx, ax, o), nv in zip(old, vals):
                if nv is None:   # 그 칸을 비운다 — 2안은 1안 값이 있으면 null(1안 값을 물려받지 않게)
                    if v == 2 and (lk.get('face') or {}).get(ax): bx[ax] = None
                    else: bx.pop(ax, None)
                else: bx[ax] = nv
            if not child_worlds(lk, v) and set(child_one_errors(g, V, SP)) <= base:
                notes = ['%s%s %s→%s' % (wname[id(bx)] + ' ' if local else '' if bx is face_box() or bx is sil_box() else next(w for w in WORLDS if bx is wface_box(w)) + ' ', ax,
                                         (o if o is not KeyError else None) or (f0 if ax != 'body' else s0).get(ax) or '-', nv or '지움') for (bx, ax, o), nv in zip(old, vals)]
                for (bx, ax, o), nv in zip(old, vals):   # 체형이 바뀌면 요약의 체형 이름도(1안)
                    if ax == 'body' and v == 1 and not local:
                        sm = g.get('summary') or {}
                        ob = o if o is not KeyError else s0.get('body')
                        if sm.get('ko') and BODY_KO.get(ob) in sm['ko'].split(' · '): sm['ko'] = ' · '.join(BODY_KO.get(nv, nv) if x == BODY_KO[ob] else x for x in sm['ko'].split(' · '))
                if why:
                    tgt = lk if v == 1 else a
                    tgt['why'] = (tgt.get('why') or '') + ' · %s 각진 얼굴 + 아이 같은 값 겹침 고치기(%s, python3 tools/sam-design.py child%s) — %s' % (
                        CHILD_DATE, CHILD_QUOTE, ' --drawn — 그린 설계, 이 칸만 풂, %s · 그림은 그대로' % CHILD_DRAWN_QUOTE if local else '', ', '.join(notes))
                tidy()
                return notes
            for bx, ax, o in old:
                if o is KeyError: bx.pop(ax, None)
                else: bx[ax] = o
    sys.exit('%s %d안 — 규칙을 다 지키며 겹침을 푸는 값이 없다(%s)' % (g['key'], v, ' · '.join(sorted(hits))))


def child_cmd(drawn=False):
    """겹침 고치기 — 그림 없는 설계만(1안 어느 판이든 그림 없음 · 2안 지금 판 그림 없음), 그린 설계는 둔다(check 알림).
    drawn=True(--drawn — CHILD_DRAWN_QUOTE)면 그린 설계도 child_fix 가 만지는 칸만, 겹친 세계의 세계 칸에만(local)"""
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    V, SP = vocab(), spec_lists()
    done, kept = [], []
    for g in d['generals']:
        for v in (1, 2):
            bad = child_worlds(g['look'], v)
            if not bad: continue
            dr = drawn_any(img, g['key']) if v == 1 else drawn_new(img, g['key'])
            if dr and not drawn:
                kept.append('%s %d안(%s)' % (g['key'], v, ' · '.join(bad))); continue
            done.append('%s %d안(%s) %s%s' % (g['key'], v, ' · '.join(bad), ', '.join(child_fix(g, v, V, SP, local=dr)), ' (그린 설계 — 그 칸만)' if dr else ''))
    over = {k: x for k, x in prompt_words(d, sorted({x.split()[0] for x in done})).items() if x[0] >= WORD_CAP} if done else {}
    if over: sys.exit('2안 지시문 낱말 한도 %d 넘음 — %s' % (WORD_CAP, over))
    if done: save(d)
    print('각진 얼굴 + 아이 같은 값 겹침 고치기%s — 고침 %d · 그린 설계라 둔 %d' % (' --drawn' if drawn else '', len(done), len(kept)))
    for x in done: print('  ' + x)
    for x in kept: print('  둠: ' + x)


WORD_CAP = 930   # 기본 화풍(칸 꼴) 세계 그림 낱말 한도 — tests/prompt-v2.cjs 와 같다(2026-11-30 갑옷색 변주 · 장비 글자 규칙이 판타지에 스무 낱말쯤 더해 900 → 930)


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
        child_fix(g, 2, V, SP)   # 각진 얼굴 + 아이 같은 값 겹침(2026-12-02) — 2안이 겹치면 가장 적은 칸만 바꾼다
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


ALTSIL_SPREAD = 3   # altsil 이 맞추는 차(1안 · 2안 합계) — tests/prompt-v2.cjs 는 4 까지


def prompt_words_both(d, keys):
    """장수마다 세계마다 기본 화풍 지시문 낱말 [1안, 2안] — {장수: {세계: [n1, n2]}} (tests/prompt-v2.cjs 의 한도 셈과 같은 길)"""
    import tempfile
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
        json.dump({'D': d, 'keys': keys}, f, ensure_ascii=False); tmp = f.name
    js = "const fs=require('fs'),vm=require('vm');const ctx={window:{},console};vm.createContext(ctx);" \
         "for(const f of ['lib/prompt-spec.js','lib/look-spec.js','lib/casual-tree.js','lib/casual-tree-v2.js','lib/prompt-sam.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);" \
         "const P=ctx.window.AtelierPrompt,S=JSON.parse(fs.readFileSync('data/style.json','utf8')),A=JSON.parse(fs.readFileSync(process.argv[1],'utf8')),o={};" \
         "for(const k of A.keys){o[k]={};for(const w of ['samguk','fantasy','mecha'])o[k][w]=[1,2].map(v=>P.build(P.designWithPick(A.D,k,w,v),S,k,w,{style:S.default}).split(/\\s+/).length);}console.log(JSON.stringify(o))"
    try: return json.loads(subprocess.check_output(['node', '-e', js, tmp], cwd=ROOT))
    finally: os.unlink(tmp)


def altsil_pass():
    """실루엣 열둘 더(2026-12-07 사용자 「실루엣을 많이 늘려줘. 세계컷 실루엣이 부족해서 추가해보려고 한 패치인데 실패했으니」) —
    새 실루엣을 2안에 얹어 1안 · 2안 합계가 갈래마다 고르게(차 ALTSIL_SPREAD 까지 — 묶음 · 잠금 때문에 더 못 내리면 거기서 멈춘다). 옮기는 것은 지금 판 그림이 없는 장수(drawn_new 아님)의
    2안 옷 실루엣뿐, 그 세계에서 2안을 골랐으면(look.pick) 그대로. 역할 묶음 안 · 1안과 다르게 · 장수마다 세계마다 한 번 · 가장 많은 갈래에서 가장 적은 갈래로
    (같은 무리에서 덜 쓴 것 먼저, 열쇠 해시), 지시문 낱말 한도(WORD_CAP) 안. 새 실루엣과 부딪치는 디테일은 다시 고른다(다른 안 디테일과 안 겹치게) —
    sil-spread --rebalance 가 옮긴 1안(그림 없는 장수)도 같이, 그 1안이 한도를 넘으면 글이 짧은 덜 쓴 실루엣으로. 얼굴 · 머리 · 체형 · 색(palette_personal)은 그대로 — alt --redo 는 2안 전부를 다시 짓는다"""
    import collections
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    V, SP = vocab(), spec_lists()
    G = d['generals']
    grp = lambda g: (g.get('camp') or g['faction']) if g['faction'] == 'qun' else g['faction']
    a2 = lambda g, w: g['look']['alt']['worlds'][w]
    slot = lambda g, w, v: g['worlds'][w] if v == 1 else a2(g, w)
    can = lambda g, w, v: (not drawn_any(img, g['key']) and g.get('designed') != 'hand') if v == 1 else (not drawn_new(img, g['key']) and (g['look'].get('pick') or {}).get(w) != 2)
    cnt_det = det_tally(G, {})
    Wd = prompt_words_both(d, [g['key'] for g in G])
    cnt, gc = {}, {}
    for w in WORLDS:
        cnt[w], gc[w] = collections.Counter({x: 0 for x in SP['sil'][w]}), collections.Counter()
        for g in G:
            for v in (1, 2):
                s = slot(g, w, v)['sil']; cnt[w][s] += 1; gc[w][(grp(g), s)] += 1
    moved, fixed, errs = [], [], []
    def move(g, w, v, dst, why=''):
        src = slot(g, w, v)['sil']
        slot(g, w, v)['sil'] = dst
        cnt[w][src] -= 1; cnt[w][dst] += 1; gc[w][(grp(g), src)] -= 1; gc[w][(grp(g), dst)] += 1
        Wd[g['key']][w][v - 1] += SP['silw'][w][dst] - SP['silw'][w][src]
        moved.append('%s %s %d안%s: %s → %s' % (g['key'], w, v, why, src, dst))
    def detfix(g, w, v):
        R, gw = det_rows(SP, w), slot(g, w, v)
        od, sil = gw.get('outfit_detail') or [], gw['sil']
        if not od or not any(sil in (R[x].get('not_with') or []) for x in od): return
        other = slot(g, w, 3 - v).get('outfit_detail') or []
        for x in od: cnt_det['det:' + w][x] -= 1
        nd = det_choose(SP, w, sil, other, '%s|altsil|%d|%s' % (g['key'], v, w), cnt_det)
        if not nd: errs.append('%s %s %d안 디테일을 못 골랐다' % (g['key'], w, v)); return
        gw['outfit_detail'] = nd
        fixed.append('%s %s %d안 디테일 %s → %s' % (g['key'], w, v, '+'.join(od), '+'.join(nd)))
    for w in WORLDS:
        SW, c = SP['silw'][w], cnt[w]
        free = [g for g in G if can(g, w, 2)]
        for g in list(free):   # 1안이 옮겨 와 2안과 같아진 장수 먼저(sil-spread --rebalance 는 2안을 안 본다)
            s1, src = g['worlds'][w]['sil'], a2(g, w)['sil']
            if s1 != src: continue
            pool = [x for x in SP['pools'][g['role']][w] if x != s1 and Wd[g['key']][w][1] - SW[src] + SW[x] < WORD_CAP]
            move(g, w, 2, min(pool, key=lambda x: (c[x], gc[w][(grp(g), x)], hkey('%s|altsil|%s|%s' % (g['key'], w, x)))))
            free.remove(g)
        while max(c.values()) - min(c.values()) > ALTSIL_SPREAD:
            hi, lo = max(c.values()), min(c.values())
            best = None
            for g in free:
                src, s1 = a2(g, w)['sil'], g['worlds'][w]['sil']
                for dst in SP['pools'][g['role']][w]:
                    if dst in (src, s1) or c[src] - c[dst] < 2 or (c[src] != hi and c[dst] != lo): continue
                    if Wd[g['key']][w][1] - SW[src] + SW[dst] >= WORD_CAP: continue
                    rank = (-(c[src] - c[dst]), gc[w][(grp(g), dst)] - gc[w][(grp(g), src)], hkey('%s|altsil|%s|%s' % (g['key'], w, dst)))
                    if best is None or rank < best[0]: best = (rank, g, src, dst)
            if best is None: break
            _, g, src, dst = best
            move(g, w, 2, dst); free.remove(g)
        for g in G:
            for v in (1, 2):
                if can(g, w, v): detfix(g, w, v)
    for _ in range(4):   # 낱말 한도 — 디테일을 다시 고른 뒤의 진짜 낱말로. 넘으면 그 안 · 그 세계 실루엣을 글이 짧은 덜 쓴 것으로(다른 안과 다르게)
        real = prompt_words_both(d, [g['key'] for g in G])
        over = [(g, w, v, real[g['key']][w][v - 1]) for g in G for w in WORLDS for v in (1, 2) if real[g['key']][w][v - 1] >= WORD_CAP and can(g, w, v)]
        if not over: break
        for g, w, v, n in over:
            SW, s0 = SP['silw'][w], slot(g, w, v)['sil']
            pool = [x for x in SP['pools'][g['role']][w] if x not in (s0, slot(g, w, 3 - v)['sil']) and SW[x] <= SW[s0] - (n - WORD_CAP + 1)]
            if not pool: continue
            move(g, w, v, min(pool, key=lambda x: (cnt[w][x], gc[w][(grp(g), x)], hkey('%s|altsil|cap|%d|%s|%s' % (g['key'], v, w, x)))), '(낱말 한도)')
            detfix(g, w, v)
    for w in WORLDS: print('%s — 갈래 %d · 1안+2안 최소 %d · 최대 %d' % (w, len(cnt[w]), min(cnt[w].values()), max(cnt[w].values())))
    for g in G: errs += alt_errors(g, V, SP) if not drawn_new(img, g['key']) else []
    for g in G:
        for w in WORLDS:
            if not drawn_any(img, g['key']) and det1(g, w): errs += det_errors('%s %s 1안' % (g['key'], w), SP, w, det1(g, w), g['worlds'][w]['sil'])
    real = prompt_words_both(d, [g['key'] for g in G])
    errs += ['%s %s %d안 지시문 %d 낱말 — 한도 %d' % (k, w, i + 1, n, WORD_CAP) for k, ws in real.items() for w, ns in ws.items() for i, n in enumerate(ns) if n >= WORD_CAP]
    if errs:
        print('\n'.join(errs[:40])); sys.exit('규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    save(d)
    print('\n'.join(moved + fixed))
    print('옮김 %d(2안 %d · 1안 낱말 한도 %d) · 디테일 다시 %d · 가장 긴 지시문 %s' % (len(moved), sum(' 2안' in x for x in moved), sum(' 1안' in x for x in moved), len(fixed),
          ' · '.join('%s %d' % (w, max(max(real[k][w]) for k in real)) for w in WORLDS)))
    return len(moved) + len(fixed)


def altsil():
    """altsil_pass 를 옮길 것이 없을 때까지(세 번까지) — 낱말 한도로 옮긴 뒤 남은 차를 다음 판이 다시 고른다(장수마다 세계마다 한 판에 한 번). 두 번 돌려도 같다"""
    for i in range(3):
        print('— %d판' % (i + 1))
        if not altsil_pass(): break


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


IMG_REPOS = ['sam-atelier-img', 'sam-atelier-img-2', 'sam-atelier-img-3', 'sam-atelier-img-4', 'sam-atelier-img-5']   # tools/img-repos.cjs 와 같은 차례


def picks(check=False, repos=None):
    """그림 저장소 기록에서 고른 안 맞추기 — 세계 그림 기록(records/<장수>/<세계>.<화풍>-ui.json)의 generation.variant(ours2 · 기록 variant 2 면 2안,
    ours1 · gpt1 · gpt2 면 1안)를 세계마다 가장 늦게 올린 것으로 look.pick 에. variant 가 없는 옛 기록은 안 센다. GPT 세션 길(기록만 올린다) 뒤에 돌린다 —
    API 길은 tools/api-draw.cjs stage 가 바로 적는다"""
    d = load(); out = []
    # --repos a,b,c — 그림 저장소 폴더를 직접 준다(등록 워크플로는 img-repo · img-repo-2 · img-repo-3 · img-repo-4 에 받는다, 2026-11-29 사용자 「워크플로에서 자동으로 고치게해줘」)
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


# ── 갑옷색 다양화(2026-11-30) ─────────────────────────────────────────────────────────
# 사용자 「삼국지 쪽은 갑옷색 팔레트가 그 장수가 거쳐온 이력에 따라 되어 있는데, 이걸 조금 더 다양화 할 수 있을려나? 다 같은 색 장수들이 많아지면 클론 느낌이 나서
# 조금씩 차별을 주고 싶은데. 이력에 안맞는 장수들도 있는거 같고」 → (제안) → 「1안에도 적용해줘. 장료나 문앙 같은 장수인데 이거는 아마 팔렛트 조합을 바꾸기 전이여서 그랬던거 같네.」
#  1. 군웅록 덧색(palette_accent)을 지금 이력으로 다시 — 이력 = 옛 게임 군웅록(draft2-packs mx career) · 고침 표(draft2-career-fix) · 새 장수 extra.career ·
#     이력이 없던 장수의 정사 이력(palette_career — 이 칸은 그림 색에만, 새 판 · 지도는 읽지 않는다). 주색과 다른 세력 가운데 가장 늦은 둘, 그 세력 색에서 주색에 없는 두 가지.
#     초선 · 손책 · 전예 · 관우는 덧색 없음(사용자 2026-11-12 · 11-13).
#  2. 장수마다 변주(look.palette_personal · 2안 look.alt.palette_personal = {family, shade, metal, accent, why}) — lib/prompt-spec.js PALETTE.
#     주색 자리는 세력 계열 shade(세력 안 고르게), 금속 자리는 metal, 덧색 하나는 일화 · 성정 · 칭호 · 물건 글에서(CUES — 없으면 역할 · 능력치), 머리색 · 세력 색 갈래와 다르게.
#     세력(무리) 안에서 (shade, metal, accent) 짝은 1안 · 2안을 통틀어 겹치지 않고, 2안은 세 칸 모두 1안과 다르다. 손으로 정한 장수 몫 색(초선 — palette 에 why 가 없다)은 그대로.
NO_ACCENT = {'관우', '초선', '손책', '전예'}
FAMILY_OF_FACTION = {'조위': 'wei', '촉한': 'shu', '동오': 'wu'}
# 이력이 없던 장수(게임 표 밖 · 위촉오)의 정사 이력 — 확인되는 사람만(출처 삼국지 본전 · 배송지 주). 연의 · 전승 인물과 섬긴 데가 분명하지 않은 사람은 비운다
HISTORY = {
 '향총': (['촉한'], '先主時為牙門將 — 촉한만(卷41 向朗傳 附)'), '제갈상': (['촉한'], '부자가 면죽에서 함께 죽었다 — 촉한만(卷35 諸葛亮傳 附)'),
 '황호': (['촉한'], '후주의 환관 — 촉한만(卷39 董允傳)'), '초주': (['촉한', '진'], '촉의 권학종사 → 항복을 권한 공으로 진왕(사마소)이 양성정후 · 진 산기상시(卷42 譙周傳)'),
 '하후무': (['조위'], '조조의 사위 · 안서장군 — 조위만(卷9 夏侯惇傳 附)'), '하후상': (['조위'], '조비의 벗 · 정남장군 — 조위만(卷9)'),
 '차주': (['조위'], '조조가 둔 서주자사 — 조위만(卷32 先主傳)'), '주령': (['원소', '조위'], '본디 원소의 장수, 조조를 도우러 왔다가 남았다(卷17 徐晃傳 附)'),
 '왕쌍': (['조위'], '위 장수, 위연에게 베였다(卷33 後主傳 · 卷35)'), '조방': (['조위'], '위 황제 — 조위만'), '조모': (['조위'], '위 황제 — 조위만'),
 '양수': (['조위'], '조조의 승상 주부 — 조위만(卷19 陳思王傳 注)'), '변씨': (['조위'], '조조의 아내 · 무선황후 — 조위만(卷5)'),
 '최염': (['원소', '조위'], '원소의 기도위 → 조조의 별가종사(卷12 崔琰傳)'), '모개': (['조위'], '형주로 가다 노양으로 돌아 조조의 치중종사(卷12 毛玠傳) — 조위만'),
 '조상': (['조위'], '조진의 아들 · 대장군 — 조위만(卷9)'), '손익': (['동오'], '손견의 아들 — 동오만(卷51)'), '육적': (['동오'], '원술의 귤은 손님일 때 — 섬긴 데는 동오만(卷57)'),
 '손소': (['한조정', '유요', '동오'], '북해상 공융의 공조 → 강동의 유요를 따랐다 → 손권의 첫 승상(卷47 吳主傳 注 吳錄)'),
 '보연사': (['동오'], '손권의 부인 — 동오만(卷50)'), '손노반': (['동오'], '손권의 딸 — 동오만(卷50)'), '손휴': (['동오'], '오 황제 — 동오만(卷48)'),
 '손량': (['동오'], '오 황제 — 동오만(卷48)'), '복양흥': (['동오'], '아버지가 강동으로 피난 온 뒤 오에서만(卷64)'), '시적': (['동오'], '주연의 아들 — 동오만(卷56)'),
 '장기': (['조위'], '조조가 사공일 때 부른 관리 · 옹주자사 — 조위만(卷15 張既傳)'), '양부': (['조위'], '조조가 세운 양주자사 위강의 별가 — 조위만(卷25 楊阜傳)'),
}
HISTORY_UNSURE = {'관은병': '전승 인물(화관색전) — 정사 이력 없음', '포삼랑': '전승 인물(화관색전) — 정사 이력 없음', '하후은': '연의 인물 — 정사 이력 없음',
                  '하후걸': '연의 인물 — 정사 이력 없음', '설종': '교주로 피난해 유희에게 배웠다 — 사섭 밑 벼슬은 확인 안 됨', '사마가': '무릉 오랑캐의 우두머리 — 촉의 동맹이지 신하가 아니다'}
# 머리색 → 색 갈래(덧색이 머리색과 같은 갈래면 안 된다)
HAIR_HUE = {
 'antique_gold': {'yellow'}, 'ash_gray': {'grey'}, 'bright_red': {'red'}, 'bronze': {'brown', 'orange'}, 'crimson': {'red'}, 'cyan': {'teal', 'blue'},
 'flame_orange': {'orange', 'red'}, 'golden_blonde': {'yellow'}, 'grass_green': {'green'}, 'lemon_yellow': {'yellow'}, 'navy': {'blue'}, 'ocean_blue': {'blue', 'teal'},
 'royal_blue': {'blue'}, 'royal_purple': {'purple'}, 'silver_white': {'white', 'grey'}, 'sunset_pink': {'pink', 'orange'}, 'teal': {'teal'}, 'violet': {'purple'},
 'wine_red': {'red', 'purple'}, 'jet_black': {'black'}, 'blue_black': {'black', 'blue'}, 'ink_blue': {'blue', 'black'}, 'ink_green': {'black', 'green'},
 'jade_green': {'green', 'teal'}, 'chestnut': {'brown'}, 'dark_brown': {'brown'}, 'dark_auburn': {'red', 'brown'}, 'plum_black': {'purple', 'black'},
 'copper': {'orange', 'brown', 'red'}, 'platinum_blonde': {'white', 'yellow'}, 'strawberry_blonde': {'pink', 'yellow', 'orange'}, 'honey_brown': {'brown', 'yellow'},
 'caramel': {'brown', 'orange'}, 'burgundy': {'red', 'purple'}, 'cherry_pink': {'pink'}, 'rose_gold': {'pink'}, 'magenta': {'pink', 'purple'}, 'lavender': {'purple'},
 'smoky_lilac': {'purple', 'grey'}, 'indigo': {'blue', 'purple'}, 'sky_blue': {'blue'}, 'mint': {'green', 'teal'}, 'emerald_green': {'green'},
 'ombre_crimson': {'black', 'red'}, 'ombre_azure': {'white', 'blue'}, 'vivid_purple': {'purple'}, 'scarlet': {'red'}, 'tangerine': {'orange'}, 'sunflower': {'yellow'},
 'lime': {'green', 'yellow'}, 'turquoise': {'teal'}, 'electric_blue': {'blue'}, 'cobalt': {'blue'}, 'fuchsia': {'pink', 'purple'}, 'hot_pink': {'pink'},
 'coral_pink': {'pink', 'orange'}, 'amethyst': {'purple'}, 'peach': {'pink', 'orange', 'yellow'}, 'snow_white': {'white'}, 'ombre_pink': {'white', 'pink'},
 'ombre_violet': {'purple'},
}
# 덧색 단서 — (이름, 영문 글 정규식(성정 · 칭호 · 물건), 한글 글 정규식(일화 · 요약), 덧색 차례). 위에서부터 걸린 차례로 후보가 된다
CUES = [
 ('향 · 향로', r'\b(incense|fragran\w*|perfum\w*|scent\w*)\b', r'향기|향을|향로|향이', ['wisteria', 'plum_wine', 'amber']),
 ('불꽃 · 화공', r'\b(fire|fiery|flames?|blaze|burning|burnt|embers?|torch\w*|incendiar\w*)\b', r'불꽃|불길|불을|불태|불씨|화공|화계', ['ember_orange', 'vermilion', 'amber']),
 ('피 · 잔혹', r'\b(blood\w*|cruel\w*|ruthless|tyran\w*|savage\w*|massacre\w*|butcher\w*)\b', r'폭정|잔혹|학살|피[를로가]', ['deep_crimson', 'rust_brown']),
 ('복숭아 · 도원', r'\bpeach\w*', r'도원|복숭아|복사', ['peach_pink', 'rose_pink']),
 ('꽃', r'\b(blossom\w*|flowers?|flowered|petals?|peon\w*|orchids?|lotus|plum)\b', r'꽃|매화|연꽃', ['rose_pink', 'peach_pink', 'wisteria']),
 ('술', r'\b(wine|drunk\w*|drink\w*|liquor|cups?|goblet)\b', r'술을|술잔|술에|술자리|취해|음주', ['plum_wine', 'amber']),
 ('도술 · 신선', r'\b(taoist|immortal\w*|sorcer\w*|magic\w*|mystic\w*|elixir|talisman\w*|spirits?|occult|shaman\w*)\b', r'도술|신선|선인|요술|방술|부적|도사', ['amethyst', 'wisteria', 'peacock_teal']),
 ('별 · 천문 · 점', r'\b(stars?|astrolog\w*|omens?|divin\w*|prophe\w*|fortune)\b', r'천문|별[을이자]|점괘|점을|관상|예언', ['amethyst', 'lapis', 'ice_blue']),
 ('달 · 밤', r'\b(moon\w*|night\w*|nocturn\w*)\b', r'달빛|달밤|밤[에을]', ['pearl_white', 'ice_blue', 'lapis']),
 ('눈 · 얼음 · 냉정', r'\b(snow\w*|frost\w*|ice|icy|cold|winter|chill\w*)\b', r'눈보라|얼음|서리|냉정|차갑|차가', ['ice_blue', 'snow_white']),
 ('물 · 강 · 수군', r'\b(rivers?|naval|water\w*|seas?|waves?|boats?|fleet|lakes?|fish\w*|tides?|ships?)\b', r'수군|장강|강물|바다|배를|물길|어부|호수|뱃', ['turquoise', 'peacock_teal', 'sky_blue']),
 ('음악 · 춤', r'\b(music\w*|zither|lute|flute|songs?|sing\w*|qin|pipa|danc\w*|melod\w*)\b', r'거문고|피리|노래|음악|춤', ['wisteria', 'lapis', 'rose_pink']),
 ('글 · 학문', r'\b(scholar\w*|poe\w*|calligraph\w*|ink\w*|scrolls?|books?|brush\w*|classics|essays?|histor\w*|learning)\b', r'시를|시인|문장|글씨|경전|학문|서예|책[을이]|붓', ['ink_black', 'lapis', 'jade_green']),
 ('옥 · 인덕', r'\b(jade|benevol\w*|virtu\w*|kind\w*|gentle|humane|mercy|merciful|humil\w*)\b', r'인덕|덕을|어진|옥[을이]', ['jade_green', 'pearl_white']),
 ('대나무 · 은거 · 약초', r'\b(bamboo|hermit\w*|reclus\w*|seclu\w*|herbs?|herbal|medic\w*|heal\w*|doctor|physician|forest)\b', r'은거|대나무|약초|의술|숲|산에', ['bamboo_green', 'jade_green', 'pearl_white']),
 ('독 · 계략', r'\b(poison\w*|schem\w*|cunning|sly|trick\w*|plot\w*|deceit\w*|treacher\w*|serpent\w*|snake)\b', r'독[을이]|계략|모략|간계|속여|배신', ['serpent_green', 'plum_wine', 'ink_black']),
 ('호랑이 · 사자', r'\b(tigers?|tigress|lions?|leopards?)\b', r'호랑이|범[을이]|사자', ['amber', 'ember_orange']),
 ('늑대 · 이리', r'\b(wol(f|ves))\b', r'늑대|이리|백랑', ['ash_grey', 'ice_blue']),
 ('봉황 · 새 · 깃', r'\b(phoenix|feathers?|plumes?|plumed|cranes?|birds?|swallows?|sparrows?|eagles?|hawks?|falcon)\b', r'봉황|봉추|깃털|학[을이]|새[를가]|매[를가]', ['vermilion', 'snow_white', 'sky_blue']),
 ('용', r'\bdragons?\b', r'용[을이의]|와룡|잠룡', ['jade_green', 'peacock_teal']),
 ('금 · 재물', r'\b(gold\w*|wealth\w*|rich\w*|treasur\w*|coins?|merchant\w*|silk trade)\b', r'재물|황금|부자|돈[을이]|상인', ['saffron', 'amber']),
 ('보랏빛', r'\b(purple|violet|amethyst|mauve)\b', r'보라|자색|자주', ['amethyst', 'plum_wine']),
 ('붉은빛', r'\b(red|scarlet|crimson|vermilion|cinnabar)\b', r'붉은|빨간', ['vermilion', 'deep_crimson']),
 ('푸른빛', r'\b(blue|azure|sapphire|lapis|sky)\b', r'푸른|파란|하늘', ['lapis', 'sky_blue']),
 ('푸른 잎빛', r'\b(green|emerald|leaf|leaves|willow)\b', r'녹색|푸르른|버들', ['jade_green', 'bamboo_green']),
 ('흰빛', r'\b(white|pure|pearl\w*|ivory|silver)\b', r'흰|백의|백마|은빛', ['pearl_white', 'snow_white']),
 ('검은빛 · 옻칠', r'\b(black|lacquer\w*|ebony|onyx)\b', r'검은|옻칠', ['ink_black', 'ash_grey']),
 ('흙 · 농사 · 짚신', r'\b(farm\w*|fields?|grain|harvest\w*|earth\w*|sandals?|straw|soil|plough\w*)\b', r'농사|둔전|밭|짚신|돗자리', ['rust_brown', 'saffron']),
 ('변방 · 말 · 사막', r'\b(desert|frontier|nomad\w*|steppe|horse\w*|cavalry|rider\w*|saddle)\b', r'변방|사막|기병|말을|말[이에]', ['rust_brown', 'amber', 'ash_grey']),
 ('눈물 · 슬픔', r'\b(tears?|sorrow\w*|grief|griev\w*|melanchol\w*|lonel\w*|exile\w*|mourn\w*)\b', r'눈물|슬픔|외로|울었', ['ice_blue', 'wisteria', 'ash_grey']),
 ('충의 · 맹세', r'\b(loyal\w*|devot\w*|faith\w*|oaths?|duty|unbending|honou?r\w*)\b', r'충[성의절]|의리|맹세|절개', ['vermilion', 'lapis']),
 ('제왕 · 황실', r'\b(emperor|empress|imperial|royal|crowns?|thrones?|kings?|queens?|regal|dynast\w*)\b', r'황제|황후|천자|왕[이을으]|제위', ['saffron', 'amethyst', 'vermilion']),
 ('쇠 · 방패', r'\b(iron|shields?|steel|fortress\w*|walls?|gates?|guard\w*|defen\w*)\b', r'철|방패|성문|지켜|막[고아]', ['ash_grey', 'ink_black', 'rust_brown']),
 ('용맹 · 기세', r'\b(fierce\w*|courag\w*|brave\w*|valou?r|wild\w*|reckless\w*|berserk\w*|battle\w*|charg\w*)\b', r'용맹|돌격|맹장|싸움', ['deep_crimson', 'ember_orange', 'rust_brown']),
 ('지모', r'\b(strateg\w*|brilliant|wise|wisdom|clever\w*|cunning|calculat\w*|tactic\w*)\b', r'책략|지략|계책|모사', ['lapis', 'amethyst', 'peacock_teal']),
 ('문서 · 예법', r'\b(administr\w*|officials?|court\w*|statesm\w*|seals?|rites?|laws?|ledgers?|records?|ribbon)\b', r'인장|예법|법[을이]|문서|장부', ['jade_green', 'ink_black', 'lapis']),
]
# 단서가 하나도 안 걸리면 — 역할 · 가장 높은 능력치(통솔 · 무력 · 지력 · 정치)
STAT_CUE = {'lead': ('통솔', ['saffron', 'vermilion', 'amber']), 'war': ('무력', ['deep_crimson', 'ember_orange', 'rust_brown']),
            'int': ('지력', ['lapis', 'amethyst', 'peacock_teal']), 'pol': ('정치', ['jade_green', 'pearl_white', 'ink_black'])}
ROLE_CUE = {'lord': ['saffron', 'amethyst', 'vermilion'], 'general': ['deep_crimson', 'ember_orange', 'ash_grey'],
            'strategist': ['lapis', 'amethyst', 'ink_black'], 'official': ['jade_green', 'pearl_white', 'wisteria']}


def pal_words(t):
    return [x.strip() for x in re.split(r',\s*|\s+and\s+', (t or '').strip()) if x.strip()]


def pal_spec():
    js = "global.window=global;require('./lib/prompt-spec.js');console.log(JSON.stringify(window.AtelierSpec.PALETTE))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def pal_sources(d):
    """세력 열쇠(조위 · 원소 · 진 …) → 색 글, 영문 이름 — 위촉오는 세력 색, 군웅의 무리는 무리 색(draft2-factions dex), 새 세력은 career_palettes.new"""
    facs = {f['key']: f for f in d['factions']}
    camps = {c['key']: c for c in facs['qun'].get('camps') or []}
    dex = json.load(open(os.path.join(ROOT, 'data', 'draft2-factions.json'), encoding='utf-8')).get('dex') or {}
    src = {}
    for ko, fk in FAMILY_OF_FACTION.items(): src[ko] = (facs[fk]['palette']['en'], fk)
    for ck, ko in dex.items():
        if ck in camps and (camps[ck].get('palette') or {}).get('en') and ko not in src: src[ko] = (camps[ck]['palette']['en'], ck)
    for ko, p in ((d.get('career_palettes') or {}).get('new') or {}).items():
        if ko not in src: src[ko] = (p['en'], {'진': 'jin', '장수': 'zhangxiu'}.get(ko, ko))
    return src


def pal_careers(d):
    """장수 → 이력(옛 게임 군웅록 · 고침 표 · 새 장수 extra.career · 정사 palette_career)"""
    packs = json.load(open(os.path.join(ROOT, 'data', 'draft2-packs.json'), encoding='utf-8'))
    car = ((packs.get('packs') or {}).get('mx') or {}).get('career') or {}
    fix = (json.load(open(os.path.join(ROOT, 'data', 'draft2-career-fix.json'), encoding='utf-8')).get('fix') or {})
    out = {}
    for g in d['generals']:
        k = g['key']
        c = fix[k]['to'] if k in fix else car.get(k) or ((g.get('extra') or {}).get('career')) or ((g.get('palette_career') or {}).get('list')) or []
        out[k] = list(c)
    return out


def pal_main(d, g, PS):
    """장수의 주색 글 · 세력 계열 열쇠(손으로 정한 장수 몫 색이면 계열 없음)"""
    facs = {f['key']: f for f in d['factions']}
    f = facs[g['faction']]
    camp = next((c for c in f.get('camps') or [] if c['key'] == g.get('camp')), None) if g.get('camp') else None
    own = g.get('palette') or {}
    base = own.get('en') or ((camp or {}).get('palette') or {}).get('en') or f['palette']['en']
    if own.get('en') and not own.get('why'): return base, None   # 손으로 정한 색(초선 연핑크) — 변주 없음
    fam = next((k for k, F in PS['families'].items() if F['base'] == base), None)
    return base, fam


def pal_accent(d, g, careers, src, PS):
    """군웅록 덧색 — 주색과 다른 세력 가운데 가장 늦은 둘 · 그 세력 색에서 주색에 없는 두 가지"""
    if g['key'] in NO_ACCENT: return None
    base, fam = pal_main(d, g, PS)
    mw = {w.lower() for w in pal_words(base)}
    seen = []
    for ko in careers.get(g['key']) or []:
        if ko in seen or ko not in src: continue
        t, fk = src[ko]
        if t == base or fk == fam: continue
        seen.append(ko)
    seen = seen[-2:]
    if not seen: return None
    names = (d.get('career_palettes') or {}).get('en_name') or {}
    parts = []
    for ko in seen:
        cols = [w for w in pal_words(src[ko][0]) if w.lower() not in mw][:2]
        parts.append('%s (%s)' % (' and '.join(cols), names.get(ko, ko)))
    return {'from': seen, 'en': ', '.join(parts)}


def pal_hair_hues(lk, alt):
    out = set()
    for w in WORLDS:
        s = (eff_alt if alt else eff)(lk, w)[1]
        out |= HAIR_HUE.get(s.get('hair_color'), set())
    return out


def pal_accent_hues(g, src, PS):
    """군웅록 덧색 세력의 주색 갈래 — 장수 몫 덧색이 그 색과 겹치지 않게(장료 동탁 · 여포 빨강 + 짙은 진홍 같은 것)"""
    out = set()
    for ko in (g.get('palette_accent') or {}).get('from') or []:
        F = PS['families'].get((src.get(ko) or ('', ''))[1])
        if F: out.add(F['hue'][0])
    return out


def pal_cues(g):
    """덧색 후보 — [(덧색, 까닭)] 걸린 차례"""
    en_t = ' '.join(str((g.get(x) or {}).get('en') or '') for x in ('traits', 'title', 'hold'))
    ko_t = ' '.join([g.get('lore') or '', ((g.get('summary') or {}).get('ko') or '').split(' — ')[0]])   # 요약은 머리(별명)만 — 뒤쪽은 머리 · 눈 색 낱말이라 단서가 아니다
    out = []
    for name, rx_en, rx_ko, acs in CUES:
        if re.search(rx_en, en_t, re.I) or re.search(rx_ko, ko_t):
            out += [(a, '일화 · 성정의 %s' % name) for a in acs]
    st = g.get('stats') or {}
    top = max(('lead', 'war', 'int', 'pol'), key=lambda s: (st.get(s) or 0))
    out += [(a, '%s %s — 가장 높은 능력치' % (STAT_CUE[top][0], st.get(top))) for a in STAT_CUE[top][1]]
    out += [(a, '역할의 기본') for a in ROLE_CUE.get(g.get('role'), [])]
    seen, res = set(), []
    for a, why in out:
        if a not in seen: seen.add(a); res.append((a, why))
    return res


# 금속의 색 갈래(2026-12-07 신수 공방 사용자 「응 그렇게 고쳐줘」 — 공방 공통): 덧색(accent)이 금속과 같은 갈래면 한 덩어리로 읽혀 덧색이 안 보인다.
# 금 · 놋쇠 = 노랑, 로즈골드 = 분홍, 구리 = 주황, 청동 = 갈색. 은 · 검은 쇠 · 흑강은 갈래 없음. shade · 둘째 색은 세력 갈래(F['hue'])로 이미 막는다
METAL_HUE = {'polished_gold': 'yellow', 'antique_gold': 'yellow', 'pale_gold': 'yellow', 'brass': 'yellow', 'rose_gold': 'pink', 'copper': 'orange', 'bronze': 'brown'}


def pal_metal_ok(PS, F, mkey, rest, accent_en):
    m = next(x for x in PS['metals'] if x['key'] == mkey)
    last = m['en'].split()[-1]
    words = ' '.join(rest + [accent_en or '']).lower()
    return last not in words and (not F.get('metals') or mkey in F['metals'])


def palette_cmd(redo=False):
    """palette — 군웅록 덧색을 지금 이력으로 다시 짓고, 장수마다 1안 · 2안 갑옷색 변주(palette_personal)를 채운다(--redo 면 모두 다시). 결정적 · 세력 안 고르게"""
    d = load(); PS = pal_spec(); src = pal_sources(d); refit = []
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    G = {g['key']: g for g in d['generals']}
    for k, (lst, note) in HISTORY.items():   # 정사 이력(이력이 없던 장수만)
        if k in G: G[k]['palette_career'] = {'list': lst, 'career_src': 'history', 'note': note}
    careers = pal_careers(d)
    for g in d['generals']:
        a = pal_accent(d, g, careers, src, PS)
        if a: g['palette_accent'] = a
        else: g.pop('palette_accent', None)
    A = {x['key']: x for x in PS['accents']}
    fams = {}
    for g in d['generals']:
        base, fam = pal_main(d, g, PS)
        if fam: fams.setdefault(fam, []).append(g)
        else:
            g['look'].pop('palette_personal', None)
            (g['look'].get('alt') or {}).pop('palette_personal', None)
    for fam, gs in fams.items():
        F = PS['families'][fam]
        base = F['base']; rest = [w for i, w in enumerate(pal_words(base)) if i not in (F['main'], F['metal'])]
        n = len(gs); cap = max(2, -(-n // 8))
        triples, use = set(), {1: {'shade': {}, 'metal': {}, 'accent': {}}, 2: {'shade': {}, 'metal': {}, 'accent': {}}}
        def slot(g, v): return g['look'] if v == 1 else g['look'].get('alt')
        for g in gs:   # 이미 있는 것(--redo 가 아니면 그대로)
            for v in (1, 2):
                s = slot(g, v)
                if s is None: continue
                if redo: s.pop('palette_personal', None); continue
                pp = s.get('palette_personal')
                if pp:
                    triples.add((pp['shade'], pp['metal'], pp['accent']))
                    for ax in ('shade', 'metal', 'accent'): use[v][ax][pp[ax]] = use[v][ax].get(pp[ax], 0) + 1
        for g in sorted(gs, key=lambda g: hkey(g['key'] + '|pal|metal')):   # 2안 덧색이 금속과 같은 갈래면 금속만 다시(2026-12-07 — 지금 판 그림이 있는 2안 · 1안은 그대로)
            pp, p1 = (g['look'].get('alt') or {}).get('palette_personal'), g['look'].get('palette_personal')
            if not pp or drawn_new(img, g['key']) or METAL_HUE.get(pp['metal']) != A[pp['accent']]['hue']: continue
            acc_text = ((g.get('palette_accent') or {}).get('en') or '').lower()
            ok = [x['key'] for x in PS['metals'] if pal_metal_ok(PS, F, x['key'], rest, acc_text) and x['key'] != (p1 or {}).get('metal') and METAL_HUE.get(x['key']) != A[pp['accent']]['hue']
                  and (pp['shade'], x['key'], pp['accent']) not in triples]
            um = use[2]['metal']
            mt = min(ok, key=lambda m: (um.get(m, 0), hkey('%s|pal|2|metal|%s' % (g['key'], m))))
            triples.discard((pp['shade'], pp['metal'], pp['accent'])); triples.add((pp['shade'], mt, pp['accent']))
            um[pp['metal']] -= 1; um[mt] = um.get(mt, 0) + 1
            old_ko, new_ko = next(x['ko'] for x in PS['metals'] if x['key'] == pp['metal']), next(x['ko'] for x in PS['metals'] if x['key'] == mt)
            pp['why'] = pp['why'].replace(' · %s 장식 · ' % old_ko, ' · %s 장식 · ' % new_ko, 1) + ' (2026-12-07 금속을 덧색과 다른 갈래로)'
            pp['metal'] = mt
            refit.append('%s 2안 %s → %s(덧색 %s)' % (g['key'], old_ko, new_ko, pp['accent']))
        for v in (1, 2):
            for g in sorted(gs, key=lambda g: hkey(g['key'] + '|pal|%d' % v)):
                s = slot(g, v)
                if s is None or s.get('palette_personal'): continue
                p1 = g['look'].get('palette_personal') if v == 2 else None
                bad = set(F['hue']) | pal_hair_hues(g['look'], v == 2) | pal_accent_hues(g, src, PS)
                acc_text = ((g.get('palette_accent') or {}).get('en') or '').lower()
                cands = [(a, why) for a, why in pal_cues(g) if A[a]['hue'] not in bad and A[a]['en'] not in acc_text and (not p1 or a != p1['accent'])]
                if p1: cands.sort(key=lambda x: A[x[0]]['hue'] == A[p1['accent']]['hue'])   # 2안은 1안과 다른 갈래 먼저(같은 단서 차례는 지킨다)
                if not cands:
                    cands = [(a['key'], '머리색 · 세력 색과 다른 갈래') for a in PS['accents'] if a['hue'] not in bad and (not p1 or a['key'] != p1['accent'])]
                ua = use[v]['accent']
                pick_a = next(((a, why) for a, why in cands if ua.get(a, 0) < cap), None) or min(cands, key=lambda x: (ua.get(x[0], 0), hkey(g['key'] + x[0])))
                shades = [x['key'] for x in F['shades'] if not p1 or x['key'] != p1['shade']]
                metals = [x['key'] for x in PS['metals'] if pal_metal_ok(PS, F, x['key'], rest, acc_text) and (not p1 or x['key'] != p1['metal']) and METAL_HUE.get(x['key']) != A[pick_a[0]]['hue']]   # 덧색과 같은 갈래 금속 없이(2026-12-07)
                us, um = use[v]['shade'], use[v]['metal']
                best = None
                for sh in shades:
                    for mt in metals:
                        if (sh, mt, pick_a[0]) in triples: continue
                        r = (us.get(sh, 0), um.get(mt, 0), hkey('%s|pal|%d|%s|%s' % (g['key'], v, sh, mt)))
                        if best is None or r < best[0]: best = (r, sh, mt)
                _, sh, mt = best
                triples.add((sh, mt, pick_a[0]))
                for ax, val in (('shade', sh), ('metal', mt), ('accent', pick_a[0])): use[v][ax][val] = use[v][ax].get(val, 0) + 1
                ko = lambda lst, k: next(x['ko'] for x in lst if x['key'] == k)
                s['palette_personal'] = {'family': fam, 'shade': sh, 'metal': mt, 'accent': pick_a[0],
                                         'why': '%s 계열 %s · %s 장식 · %s → %s' % (F['ko'], ko(F['shades'], sh), ko(PS['metals'], mt), pick_a[1], A[pick_a[0]]['ko'])}
    errs = palette_errors(d, PS)
    if errs:
        print('\n'.join(errs[:40])); sys.exit('갑옷색 규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    save(d)
    if refit: print('금속 다시(덧색과 같은 갈래) %d — %s' % (len(refit), ' · '.join(refit)))
    print('갑옷색 — 덧색 %d명 · 변주 1안 %d · 2안 %d · 정사 이력 %d명(여럿 거친 %d) · 비운 사람 %s' % (
        sum(1 for g in d['generals'] if g.get('palette_accent')), sum(1 for g in d['generals'] if g['look'].get('palette_personal')),
        sum(1 for g in d['generals'] if (g['look'].get('alt') or {}).get('palette_personal')), len(HISTORY), sum(1 for v in HISTORY.values() if len(v[0]) > 1),
        ' · '.join(HISTORY_UNSURE)))


def palette_errors(d, PS=None):
    """갑옷색 규칙 — 어휘 · 계열 · 덧색 갈래(세력 색 · 머리색) · 세력 안 짝 겹침 · 2안은 세 칸 다르게 · shade 고르게 · 덧색이 이력과 맞나"""
    PS = PS or pal_spec(); errs = []
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    A = {x['key']: x for x in PS['accents']}; M = {x['key'] for x in PS['metals']}
    src = pal_sources(d); careers = pal_careers(d)
    triples, spread = {}, {}
    for k, F in PS['families'].items():
        ws = pal_words(F['base'])
        if len(ws) != 4 or not (0 <= F['main'] < 4) or F['metal'] >= 4: errs.append('갑옷색 계열 %s 의 base 낱말 넷 · main · metal 자리' % k)
        if not (4 <= len(F['shades']) <= 6): errs.append('갑옷색 계열 %s shade 는 4 ~ 6' % k)
        for x in F.get('metals') or []:
            if x not in M: errs.append('갑옷색 계열 %s 금속 %s 가 표에 없다' % (k, x))
    for g in d['generals']:
        k = g['key']
        want = pal_accent(d, g, careers, src, PS)
        if (want or None) != (g.get('palette_accent') or None): errs.append('%s 군웅록 덧색이 이력과 다르다(%s ≠ %s) — palette 를 돌린다' % (k, (g.get('palette_accent') or {}).get('from'), (want or {}).get('from')))
        pc = g.get('palette_career')
        if pc is not None:
            if pc.get('career_src') != 'history' or not pc.get('note') or not pc.get('list') or any(x not in src for x in pc['list']): errs.append('%s palette_career 는 {list(세력 열쇠), career_src: history, note}' % k)
        base, fam = pal_main(d, g, PS)
        for v, slot in ((1, g['look']), (2, g['look'].get('alt'))):
            if slot is None: continue
            pp = slot.get('palette_personal')
            if fam is None:
                if pp: errs.append('%s %d안 — 손으로 정한 색에는 변주가 없다' % (k, v))
                continue
            if not pp: errs.append('%s %d안 갑옷색 변주(palette_personal)가 없다 — palette 를 돌린다' % (k, v)); continue
            F = PS['families'].get(pp.get('family'))
            if pp.get('family') != fam or not F: errs.append('%s %d안 계열 %s ≠ %s' % (k, v, pp.get('family'), fam)); continue
            if pp.get('shade') not in {x['key'] for x in F['shades']}: errs.append('%s %d안 shade %s 가 %s 계열에 없다' % (k, v, pp.get('shade'), fam))
            if pp.get('metal') not in M or (F.get('metals') and pp['metal'] not in F['metals']): errs.append('%s %d안 금속 %s' % (k, v, pp.get('metal')))
            if pp.get('accent') not in A: errs.append('%s %d안 덧색 %s 가 표에 없다' % (k, v, pp.get('accent'))); continue
            if not pp.get('why'): errs.append('%s %d안 갑옷색 까닭(why)' % (k, v))
            hue = A[pp['accent']]['hue']
            if hue in F['hue']: errs.append('%s %d안 덧색 %s 가 세력 색 갈래(%s)와 같다' % (k, v, pp['accent'], hue))
            if hue in pal_hair_hues(g['look'], v == 2): errs.append('%s %d안 덧색 %s 가 머리색 갈래(%s)와 같다' % (k, v, pp['accent'], hue))
            if hue in pal_accent_hues(g, src, PS): errs.append('%s %d안 덧색 %s 가 군웅록 덧색의 갈래(%s)와 같다' % (k, v, pp['accent'], hue))
            if v == 2 and METAL_HUE.get(pp['metal']) == hue and not drawn_new(img, k): errs.append('%s 2안 덧색 %s 가 금속 %s 와 같은 갈래(%s) — palette 를 돌린다' % (k, pp['accent'], pp['metal'], hue))   # 2026-12-07 — 지금 판 그림 2안 · 1안은 그대로
            t = (pp['shade'], pp['metal'], pp['accent'])
            if t in triples.setdefault(fam, {}): errs.append('%s %d안 갑옷색 짝 %s 가 %s 와 같다(%s)' % (k, v, '/'.join(t), triples[fam][t], fam))
            triples[fam][t] = '%s %d안' % (k, v)
            spread.setdefault((fam, v), {}).setdefault(pp['shade'], 0); spread[(fam, v)][pp['shade']] += 1
        p1, p2 = g['look'].get('palette_personal'), (g['look'].get('alt') or {}).get('palette_personal')
        if p1 and p2 and any(p1[x] == p2[x] for x in ('shade', 'metal', 'accent')): errs.append('%s 2안 갑옷색이 1안과 같은 칸이 있다' % k)
    for (fam, v), c in spread.items():
        allc = [c.get(x['key'], 0) for x in PS['families'][fam]['shades']]
        if sum(allc) >= len(allc) and max(allc) - min(allc) > 2: errs.append('%s %d안 shade 가 고르지 않다 %s' % (fam, v, c))
    return errs


# ── 아기 얼굴형 빼기(2026-12-01) ─────────────────────────────────────────────────────
# 사용자 「아기얼굴형은 도시랑 삼국지에선 빼자. 화풍이 반실사쪽인데 너무 이상하게 나온다.」 — 1안 · 2안 모두(이 한 칸만은 1안 잠금도 푼다).
# baby_face 인 자리마다 얼굴형을 다시 고른다: 돌림 목록(PER_WORLD) 가운데 같은 세계의 다른 안과 다르게 · 그 안의 다른 세계와 같은 사람(헤어 · 얼굴형 · 눈)이 안 되게,
# 그 안의 다른 세계 얼굴형은 뒤로, 덜 쓴 값 먼저(부드러운 꼴 heart · oval · round 에 무게 — SOFT_FACE_W), 같으면 열쇠 해시. 1안은 얼굴형 한 칸만 바꾼다(광대도 그대로),
# 2안 광대는 alt 규칙(CHEEK_OF · 1안과 다르게 · 열쇠 해시 65%). 지금 판 그림이 없는 2안은 눈을 작게 하는 값이 둘 이상 겹치면 눈매 디테일 heavy_lids 를 뺀다.
def nobaby():
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    cnt = {}
    for g in d['generals']:
        for w in WORLDS:
            for ff in (eff(g['look'], w)[0],) + ((eff_alt(g['look'], w)[0],) if g['look'].get('alt') else ()):
                v = ff.get('face_shape')
                if v: cnt[v] = cnt.get(v, 0) + 1
    out = {1: {}, 2: {}}; lids = []; cheeks = 0; drawn2 = []
    def pick_face(k, w, v, avoid, mine, ok):
        cands = [x for x in PER_WORLD['face_shape'] if x not in NO_FACE and x not in avoid and ok(x)]
        if not cands: sys.exit('%s %s %d안 — 고를 얼굴형이 없다' % (k, w, v))
        best = min(cands, key=lambda x: ((x in mine) * 1000 + (cnt.get(x, 0) + 1) / SOFT_FACE_W.get(x, 1), hkey('%s|nobaby|%d|%s|%s' % (k, v, w, x))))
        cnt['baby_face'] = cnt.get('baby_face', 1) - 1; cnt[best] = cnt.get(best, 0) + 1
        out[v][best] = out[v].get(best, 0) + 1
        return best
    for g in sorted(d['generals'], key=lambda g: hkey(g['key'] + '|nobaby')):
        k, lk = g['key'], g['look']; a = lk.get('alt')
        for w in WORLDS:   # 1안 — 얼굴형 한 칸만
            fw = lk['worlds'][w].setdefault('face', {})
            if eff(lk, w)[0].get('face_shape') not in NO_FACE: continue
            hair, eyes = eff(lk, w)[1].get('hair'), eff(lk, w)[0].get('eyes')
            others = [(eff(lk, o)[1].get('hair'), eff(lk, o)[0].get('face_shape'), eff(lk, o)[0].get('eyes')) for o in WORLDS if o != w]
            avoid = {eff_alt(lk, w)[0].get('face_shape')} if a else set()
            f1w, s1w = eff(lk, w)
            fw['face_shape'] = pick_face(k, w, 1, avoid, {eff(lk, o)[0].get('face_shape') for o in WORLDS if o != w}, lambda x: (hair, x, eyes) not in others and not child_clash(dict(f1w, face_shape=x), s1w))
        if not a: continue
        for w in WORLDS:   # 2안 — 얼굴형 · 광대(alt 규칙)
            if eff_alt(lk, w)[0].get('face_shape') not in NO_FACE: continue
            if drawn_new(img, k): drawn2.append('%s %s%s' % (k, w, ' (고른 안)' if (lk.get('pick') or {}).get(w) == 2 else ''))
            f1 = eff(lk, w)[0]; f2, s2 = eff_alt(lk, w)
            others = [(eff_alt(lk, o)[1].get('hair'), eff_alt(lk, o)[0].get('face_shape'), eff_alt(lk, o)[0].get('eyes')) for o in WORLDS if o != w]
            aw = a.setdefault('worlds', {}).setdefault(w, {}).setdefault('face', {})
            fs = aw['face_shape'] = pick_face(k, w, 2, {f1.get('face_shape')}, {eff_alt(lk, o)[0].get('face_shape') for o in WORLDS if o != w}, lambda x: (s2.get('hair'), x, f2.get('eyes')) not in others and not child_clash(dict(f2, face_shape=x), s2))
            opts = [x for x in CHEEK_OF.get(fs, []) if x != f1.get('cheeks')]
            if opts and hkey(k + '|alt|ck|' + w) % 100 < 65: aw['cheeks'] = opts[hkey(k + '|nobaby|ck|' + w) % len(opts)]; cheeks += 1
        if not drawn_new(img, k) and eff_alt(lk, 'samguk')[0].get('eye_detail') == 'heavy_lids' and max(lids_stack(eff_alt(lk, w)[0]) for w in WORLDS) >= 2:
            if lk.get('face', {}).get('eye_detail'): a.setdefault('face', {})['eye_detail'] = None
            else: (a.get('face') or {}).pop('eye_detail', None)
            for w in WORLDS: ((a.get('worlds') or {}).get(w) or {}).get('face', {}).pop('eye_detail', None)
            lids.append(k)
    V, SP = vocab(), spec_lists()
    errs = [e for g in d['generals'] for e in alt_errors(g, V, SP)]
    if errs: print('\n'.join(errs[:40])); sys.exit('규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    save(d)
    fmt = lambda c: ' · '.join('%s %d' % x for x in sorted(c.items(), key=lambda x: -x[1]))
    print('아기 얼굴형 빼기 — 1안 %d자리(%s) · 2안 %d자리(%s, 광대 더함 %d) · heavy_lids 뺀 2안 %d명(%s)' % (sum(out[1].values()), fmt(out[1]), sum(out[2].values()), fmt(out[2]), cheeks, len(lids), ' '.join(lids)))
    if drawn2: print('지금 판 그림이 있는 장수의 2안도 바꿨다(그림 · 기록은 그대로): ' + ', '.join(drawn2))


def eye_yellow_share(d):
    """안마다 노란 계열 눈 색 — {1: (노랑 수, 모두, 잠기지 않은 노랑 열쇠 목록), 2: …}. 1안 잠금 = 어느 판이든 그림, 2안 = 지금 판 그림"""
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    out = {1: [0, 0, []], 2: [0, 0, []]}
    for g in d['generals']:
        lk = g['look']
        for v, f, locked in ((1, lk.get('face') or {}, drawn_any(img, g['key'])), (2, (lk.get('alt') or {}).get('face') or {}, drawn_new(img, g['key']))):
            if v == 2 and not lk.get('alt'): continue
            out[v][1] += 1
            if f.get('eye_color') in EYE_YELLOW:
                out[v][0] += 1
                if not locked: out[v][2].append(g['key'])
    return out


def eye_yellow_report(d):
    """노란 계열 몫이 EYE_YELLOW_CAP 을 넘으면 — 잠긴(그린) 설계만으로 넘으면 알림, 잠기지 않은 설계가 넘기면 틀림(eyes 로 다시 고른다)"""
    warn, errs = [], []
    for v, (y, n, free) in eye_yellow_share(d).items():
        if not n or y / n <= EYE_YELLOW_CAP: continue
        kept = [k for k in free if (k, v) in EYE_KEEP]
        msg = '%d안 노란 계열 눈 색 %d/%d = %.1f%% — 한도 %d%%(2026-12-02 「눈 색에 노란색이 왜 이렇게 많은거 같아?」)' % (v, y, n, 100 * y / n, EYE_YELLOW_CAP * 100)
        if len(free) > len(kept): errs.append(msg + ' — 그림 없는 설계 %s 를 python3 tools/sam-design.py eyes 로' % ' · '.join(k for k in free if (k, v) not in EYE_KEEP))
        else: warn.append(msg + ' — 그린 설계 · 둔 설계(EYE_KEEP)뿐이라 알림만')
    return warn, errs


# 노란 눈을 그대로 둔 설계 — {(장수, 안): 까닭}(일화 · 성정 · 확정 설계가 노란 눈을 말할 때만). 그림 없는 설계엔 노란 눈 까닭이 적힌 것이 없었고,
# 그린 1안(--drawn-eye)은 아래만 둔다
EYE_KEEP = {
 ('제갈량', 1): '확정 설계 — 「금빛 눈(별을 읽는다)」',
 ('강유', 1): '와룡의 후계 — 제갈량과 같은 금빛 눈',
 ('장각', 1): '누런 두건(황건)의 대현량사 — 금빛이 정체',
 ('감녕', 1): '금범적(금빛 돛의 해적) — 금빛이 정체',
 ('주유', 1): '확정 설계 — 요약에 「금빛 눈」',
 ('손상향', 1): '확정 설계 — 까닭에 「호박색 눈」',
 ('장비', 1): '확정 설계 — 까닭에 「호박색 눈」(범)',
 ('유비', 1): '확정 설계 — 까닭에 「금빛 호박색이 눈」',
}
# 요약 · 까닭에 쓰인 노란 눈 색의 다른 한글(바꿀 때 같이 찾는다)
EYE_KO_ALT = {'hazel': ['개암빛'], 'amber': ['호박색']}
EYE_BROWN_SHARE = 70   # 다시 고를 때 갈색 몫(%) — 나머지는 세력 팔레트의 다른 색(노랑 아닌)


def eyes_cmd(drawn_eye=False):
    """눈 색 — 노란 계열 줄이기(2026-12-02). --drawn-eye — 그린 1안도 눈 색 한 칸만 푼다(같은 날 사용자 「응 그 칸만 풀어서 바꿔줘」 — 다른 칸 · 2안 잠금은 그대로, EYE_KEEP 은 둔다). 그림 없는 설계(1안 = 어느 판이든 그림 없음 · 2안 = 지금 판 그림 없음)의 노란 계열 눈 색을
    갈색(EYE_BROWN — 짙은 피부엔 EYE_BROWN_DEEP) 쪽으로, 일부는 세력 팔레트의 다른 색으로 다시 고른다(열쇠 해시 — 몫 EYE_BROWN_SHARE, 같은 안에서 덜 쓴 색 먼저).
    1안 · 2안은 서로 다르게. 1안은 요약 · 까닭의 눈 색 말도 바꾼다. 두 번 돌려도 같다(노란 눈이 남지 않으면 아무것도 안 한다)"""
    d = load()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    V = vocab()
    miss = [x for x in EYE_BROWN if x not in V['eye_color']]
    if miss: sys.exit('어휘에 없는 갈색 눈: %s — lib/look-spec.js 눈 색 표에' % ' · '.join(miss))
    before = {v: (y, n) for v, (y, n, _) in eye_yellow_share(d).items()}
    cnt = {1: {}, 2: {}}
    for g in d['generals']:
        lk = g['look']
        for v, f in ((1, lk.get('face') or {}), (2, (lk.get('alt') or {}).get('face') or {})):
            e = f.get('eye_color')
            if e: cnt[v][e] = cnt[v].get(e, 0) + 1
    moved = {1: [], 2: []}
    for g in sorted(d['generals'], key=lambda g: hkey(g['key'] + '|eyes')):
        k, lk = g['key'], g['look']; a = lk.get('alt')
        for v in (1, 2):
            if v == 2 and not a: continue
            if (v == 1 and drawn_any(img, k) and not drawn_eye) or (v == 2 and drawn_new(img, k)) or (k, v) in EYE_KEEP: continue
            f = lk['face'] if v == 1 else a['face']
            old = f.get('eye_color')
            if old not in EYE_YELLOW: continue
            other = (a or {}).get('face', {}).get('eye_color') if v == 1 else lk['face'].get('eye_color')
            skin = (a['face'] if v == 2 and a['face'].get('skin_tone') else lk['face']).get('skin_tone')
            browns = EYE_BROWN_DEEP if (k in SOUTH or skin in ('bronze', 'deep_brown')) else EYE_BROWN
            rest = [x for x in EYE_COLOR.get(g.get('faction'), []) if x not in EYE_BROWN and x not in EYE_YELLOW]
            pool = browns if hkey('%s|eyes|%d' % (k, v)) % 100 < EYE_BROWN_SHARE or not rest else rest
            cands = [x for x in pool if x != other and x in V['eye_color']] or [x for x in browns if x != other]
            new = min(cands, key=lambda x: (cnt[v].get(x, 0), hkey('%s|eyes|%d|%s' % (k, v, x))))
            cnt[v][old] -= 1; cnt[v][new] = cnt[v].get(new, 0) + 1
            f['eye_color'] = new
            note = ' · 2026-12-02 눈 색 노란 계열 줄이기(%s → %s — 「눈 색에 노란색이 왜 이렇게 많은거 같아?」, python3 tools/sam-design.py eyes)' % (EYE_KO.get(old, old), EYE_KO.get(new, new))
            if v == 1:
                sm = g.get('summary') or {}
                why = lk.get('why') or ''
                for ok in [EYE_KO.get(old, old)] + EYE_KO_ALT.get(old, []):
                    if sm.get('ko'): sm['ko'] = sm['ko'].replace('%s 눈' % ok, '%s 눈' % EYE_KO.get(new, new))
                    why = why.replace('눈 색(%s)' % ok, '눈 색(%s)' % EYE_KO.get(new, new)).replace('%s 눈' % ok, '%s 눈' % EYE_KO.get(new, new))
                if drawn_any(img, k): note = note.replace('python3 tools/sam-design.py eyes', 'python3 tools/sam-design.py eyes --drawn-eye — 그린 1안 눈 색 한 칸만, 「응 그 칸만 풀어서 바꿔줘」')
                lk['why'] = why + note
            else:
                a['why'] = (a.get('why') or '') + note
            moved[v].append('%s %s→%s' % (k, old, new))
    V2, SP = V, spec_lists()
    errs = [e for g in d['generals'] for e in alt_errors(g, V2, SP)]
    if errs: print('\n'.join(errs[:40])); sys.exit('규칙을 어겼다 — 쓰지 않았다(%d)' % len(errs))
    if moved[1] or moved[2]: save(d)
    after = eye_yellow_share(d)
    for v in (1, 2):
        y0, n = before[v]; y1 = after[v][0]
        top = sorted(cnt[v].items(), key=lambda x: (-x[1], x[0]))[:8]
        print('%d안 노란 계열 %d → %d / %d (%.1f%% → %.1f%%) · 다시 고름 %d · 남은 노랑 중 그림 없는 것 %s · 많은 색 %s' % (v, y0, y1, n, 100 * y0 / n, 100 * y1 / n, len(moved[v]),
              ' · '.join(after[v][2]) or '없음', ' · '.join('%s %d' % x for x in top)))
        if moved[v]: print('   ' + ', '.join(moved[v]))


def age_kept(g):
    """사용자가 콕 집은 나이(look.age_note — 2026-11-03 「미시 느낌」 노장 · 원로)는 몫 밖에 그대로 둔다"""
    return bool((g.get('look') or {}).get('age_note'))


AGE_WORD_STYLES = ['kv_kmmo_lock', 'kv_jp_paint', 'glossy_kr_game', 'mmorpg_cg']   # 낱말 한도를 보는 칸 꼴 화풍(tests/prompt-v2.cjs) — 기본 화풍은 늘


def age_words(d, keys):
    """장수마다 나이 다섯(AGES)을 넣어 본 세계 그림 지시문(칸 꼴 — 지금 화면이 쓰는 꼴)의 가장 긴 낱말 수 — {장수: {나이: 낱말}}.
    검사(tests/prompt-v2.cjs)가 한도 WORD_CAP 으로 보는 것 그대로 — 기본 화풍 1안 · 2안(기질 있고 없고) · AGE_WORD_STYLES(고른 안), 세 세계.
    동안(baby_faced) 줄이 길어 한도를 넘는 장수가 있다. 옛 짧은 꼴(칸 꼴을 끈 사본)은 화면에 없어 안 본다"""
    import tempfile
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
        json.dump({'D': d, 'keys': keys, 'ages': AGES, 'styles': AGE_WORD_STYLES}, f, ensure_ascii=False); tmp = f.name
    js = "const fs=require('fs'),vm=require('vm');const ctx={window:{},console};vm.createContext(ctx);" \
         "for(const f of ['lib/prompt-spec.js','lib/look-spec.js','lib/casual-tree.js','lib/casual-tree-v2.js','lib/prompt-sam.js','lib/temper.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);" \
         "const P=ctx.window.AtelierPrompt,TM=ctx.window.AtelierTemper,S=JSON.parse(fs.readFileSync('data/style.json','utf8')),A=JSON.parse(fs.readFileSync(process.argv[1],'utf8')),o={};" \
         "const TB=JSON.parse(fs.readFileSync('data/temper.json','utf8')),CAST=JSON.parse(fs.readFileSync('data/temper-cast.json','utf8'));" \
         "const G=Object.fromEntries(A.D.generals.map(g=>[g.key,g])),n=p=>p.split(/\\s+/).length;" \
         "for(const k of A.keys){const f=G[k].look.face,a0=f.age;o[k]={};for(const a of A.ages){f.age=a;let m=0;" \
         "for(const w of ['samguk','fantasy','mecha'])for(const c of [CAST,{}]){TM.use({table:TB,cast:c});" \
         "for(const v of [1,2])m=Math.max(m,n(P.build(P.designWithPick(A.D,k,w,v),S,k,w,{style:S.default})));" \
         "for(const st of A.styles)m=Math.max(m,n(P.build(A.D,S,k,w,{style:st})));}" \
         "o[k][a]=m;}f.age=a0;}console.log(JSON.stringify(o))"
    try: return json.loads(subprocess.check_output(['node', '-e', js, tmp], cwd=ROOT))
    finally: os.unlink(tmp)


def age_targets(d, words=None, swaps=None):
    """나이 다시 나누기 — 몫 안 장수(age_kept 아님)를 지금 나이 순(어린 쪽부터, 같으면 열쇠 해시)으로 세우고
    순위의 분위로 AGE_SHARE 를 어린 값부터 나눠 준다. {장수: 새 나이}. 나눈 뒤 다시 돌려도 같다(같은 값끼리 한 덩어리라).
    words(age_words)를 주면 받은 나이로 낱말 한도 WORD_CAP 을 새로 넘는 장수를 가장 가까운 순위의 다른 값 장수와 맞바꾼다 — 같은 지금 나이 무리 먼저
    (같은 나이끼리라 순위 그대로), 무리 안에 맞는 짝이 없을 때만 무리 밖(그 한 쌍만 순위가 뒤집힌다). 몫은 그대로, 바꾼 뒤엔 넘는 장수가 없어
    다시 돌려도 같다. swaps(목록)를 주면 맞바꾼 쌍을 적는다"""
    gs = [g for g in d['generals'] if not age_kept(g)]
    gs.sort(key=lambda g: (AGE_ORDER.index(g['look']['face']['age']), hkey('age|' + g['key']), g['key']))
    n, out = len(gs), {}
    for i, g in enumerate(gs):
        acc = 0
        for v, s in AGE_SHARE:
            acc += s
            if (2 * i + 1) * 100 < acc * 2 * n: break   # (i + 0.5) / n < 누적 몫
        out[g['key']] = v
    if words:
        cur = lambda g: g['look']['face']['age']
        now = {g['key']: words[g['key']].get(cur(g)) for g in gs}
        # 한도 안이거나, 이미 넘던 지시문이면 지금 나이 때보다 길어지지 않을 때 — 새로 한도를 넘기지 않는다(다시 돌리면 지금 나이 = 받은 나이라 늘 맞다)
        fits = lambda k, a: words[k][a] < WORD_CAP or (now[k] is not None and words[k][a] <= now[k])
        for i, g in enumerate(gs):
            k = g['key']
            if fits(k, out[k]): continue
            near = sorted((j for j, h in enumerate(gs) if out[h['key']] != out[k]
                           and fits(k, out[h['key']]) and fits(h['key'], out[k])), key=lambda j: (cur(gs[j]) != cur(g), abs(j - i), j))
            if not near: sys.exit('%s — 나이 %s 로 지시문 %d 낱말(한도 %d), 맞바꿀 장수가 없다' % (k, out[k], words[k][out[k]], WORD_CAP))
            o = gs[near[0]]['key']; out[k], out[o] = out[o], out[k]
            if swaps is not None:
                swaps.append('%s(옛 %s) %s 이면 %d낱말 → %s · %s(옛 %s) → %s%s' % (k, cur(g), out[o], words[k][out[o]], out[k], o, cur(gs[near[0]]), out[o],
                             '' if cur(gs[near[0]]) == cur(g) else ' · 무리 밖'))
    return out


def age_errors(d):
    """나이 칸 — 몫 안 장수는 AGES 다섯만, 30대 따위는 age_note 가 있는 장수만"""
    return ['%s look.face.age=%s — 나이는 %s 만(30대는 사용자가 정한 장수 · look.age_note)' % (g['key'], g['look']['face'].get('age'), ' · '.join(AGES))
            for g in d['generals'] if not age_kept(g) and g['look']['face'].get('age') not in AGES]


def ages_cmd(dry=False):
    """나이 재분배(2026-12-06 AGE_QUOTE — 그린 장수도 포함, 새 화풍으로 다 다시 그린다). 몫 AGE_SHARE, 사용자가 정한 30대(age_note)는 그대로.
    history 의 옛 설계 나이는 그 장수의 옛 1안과의 차(단계)를 새 1안에 그대로 얹는다(AGE_ORDER 다섯 안으로). 요약의 나이 말(AGE_KO)도 바꾼다.
    두 번 돌려도 같다(바꿀 것 0)"""
    d = load()
    swaps = []
    tgt = age_targets(d, age_words(d, [g['key'] for g in d['generals'] if not age_kept(g)]), swaps)   # 낱말 한도(WORD_CAP)를 넘는 나이는 가까운 순위와 맞바꾼다
    before = {}
    for g in d['generals']:
        a = g['look']['face']['age']; before[a] = before.get(a, 0) + 1
    moved, hist, summ = {}, [], []
    for g in d['generals']:
        k = g['key']
        if k not in tgt: continue
        f = g['look']['face']; old, new = f['age'], tgt[k]
        for h in g.get('history') or []:
            hf = ((h.get('look') or {}).get('face') or {})
            if hf.get('age') in AGE_ORDER:
                off = AGE_ORDER.index(hf['age']) - AGE_ORDER.index(old)
                to = AGES[max(0, min(len(AGES) - 1, AGES.index(new) + off))]
                if to != hf['age']:
                    hist.append('%s %s %s → %s' % (k, h.get('date', ''), hf['age'], to)); hf['age'] = to
        if old == new: continue
        f['age'] = new
        moved[(old, new)] = moved.get((old, new), 0) + 1
        sm = g.get('summary') or {}
        if sm.get('ko'):   # 요약에 적힌 나이 말(「30대 초반」 따위)을 새 이름으로 — 긴 말부터
            t = sm['ko']
            for ko in sorted(set(AGE_KO.values()), key=len, reverse=True):
                if ko in t and ko != AGE_KO[new]:
                    t = t.replace(ko, AGE_KO[new])
            if t != sm['ko']:
                summ.append(k); sm['ko'] = t
    after = {}
    for g in d['generals']:
        a = g['look']['face']['age']; after[a] = after.get(a, 0) + 1
    if (moved or hist or summ) and not dry: save(d)
    kept = [g['key'] for g in d['generals'] if age_kept(g)]
    fmt = lambda c: ' · '.join('%s %d' % (a, c[a]) for a in AGE_ORDER if c.get(a))
    print('나이 재분배%s — 몫 안 %d명 · 바꿈 %d · history %d · 요약 %d · 그대로 둔 사용자 지정 %d(%s)' % (
        ' (보기만)' if dry else '', len(tgt), sum(moved.values()), len(hist), len(summ), len(kept), ' · '.join(kept)))
    print('  앞: ' + fmt(before)); print('  뒤: ' + fmt(after))
    for (o, n), c in sorted(moved.items(), key=lambda x: (AGE_ORDER.index(x[0][0]), AGE_ORDER.index(x[0][1]))):
        print('  %s → %s  %d' % (o, n, c))
    for x in swaps: print('  낱말 한도 맞바꿈 ' + x)
    for x in hist: print('  history ' + x)
    for x in summ: print('  요약 ' + x)


# ── 세계컷 가슴 재단(2026-12-09 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」) ──
# 설계마다 chest 하나 — 1안 worlds.<세계>.chest · 2안 look.alt.worlds.<세계>.chest. 비우면 cleavage(노출 글 그대로). 글은 lib/prompt-spec.js CHEST,
# 바꾸는 곳은 lib/prompt-sam.js chestCut(노출 줄의 「natural cleavage」 마디). 나누기: 그림이 있는 설계(1안 drawn_any · 2안 drawn_new — 고른 그림의 설계)는 두고,
# 나머지를 장수(설계표 차례) · 안 순으로 세계마다 따로 세며 CHEST_CYCLE 로 돌린다(난수 없이 — 다시 돌려도 같다). 1안 · 2안이 이웃 칸이라 같은 non-cleavage 가 안 된다.
CHEST_KEYS = ['cleavage', 'underboob', 'sideboob']
CHEST_CYCLE = ['cleavage', 'underboob', 'cleavage', 'sideboob', 'cleavage']   # 다섯에 하나씩 언더붑 · 사이드붑
CHEST_CLASH = {'sweetheart'}   # 가슴 재단과 부딪치는 의상 디테일(판타지 「sweetheart neckline」 — 「no cleavage line」 과 어긋난다)


def fnv32(s):
    """lib/prompt-sam.js hash32 와 같다(FNV-1a, UTF-16 낱자 — 장수 열쇠는 BMP)"""
    h = 2166136261
    for ch in s:
        h ^= ord(ch)
        h = (h * 16777619) & 0xffffffff
    return h


def mecha_chest_open(SP, key):
    """메카 과감 노출이 그 장수에게 가슴 창을 여나 — lib/prompt-sam.js exposureOpenOf 와 같은 셈(열쇠 해시로 네 곳 중 둘)"""
    keys = sorted(SP.get('mopen') or [], key=lambda k: fnv32('%s|mecha|%s' % (key, k)))[:SP.get('mopenN') or 2]
    return 'chest' in keys


def chest_slot(g, w, v):
    """그 안 · 세계의 설계 칸(dict) — 2안이 없으면 None"""
    if v == 1:
        return (g.get('worlds') or {}).get(w)
    a = (g.get('look') or {}).get('alt')
    return ((a or {}).get('worlds') or {}).get(w) if a else None


def chest_fits(SP, g, w, v):
    """그 설계에 언더붑 · 사이드붑을 줄 수 있나 — 노출 글에 「natural cleavage」 가 있고(메카는 가슴 창이 열린 장수만) 부딪치는 디테일이 없을 때"""
    sl = chest_slot(g, w, v)
    if sl is None: return False
    if w == 'mecha' and not mecha_chest_open(SP, g['key']): return False
    return not (set(sl.get('outfit_detail') or []) & CHEST_CLASH)


CHEST_CAPS = [('sections', ['', 'mmorpg_cg', 'kv_jp_paint', 'glossy_kr_game', 'kv_kmmo_lock'], WORD_CAP),   # 칸 꼴('' = 기본 화풍) — tests/prompt-v2.cjs 930
              ('short', ['kv_jp_paint', 'glossy_kr_game', 'kr_promo_hikey'], 830),                       # 짧은 꼴 — tests/prompt-v2.cjs 830
              ('short', ['mmorpg_cg'], 810)]                                                              # 짧은 꼴 mmorpg_cg 자세 검사 — 810


def chest_words(d, slots):
    """[(장수, 세계, 안)] 마다 낱말이 한도를 넘는 꼴이 있나 — {"장수|세계|안": [꼴, 화풍, 낱말] 또는 None}. d 의 그 안 chest 로 짓는다"""
    import tempfile
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as f:
        json.dump({'D': d, 'slots': slots, 'caps': CHEST_CAPS}, f, ensure_ascii=False); tmp = f.name
    js = "const fs=require('fs'),vm=require('vm');const ctx={window:{},console};vm.createContext(ctx);" \
         "for(const f of ['lib/prompt-spec.js','lib/look-spec.js','lib/casual-tree.js','lib/casual-tree-v2.js','lib/prompt-sam.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);" \
         "const P=ctx.window.AtelierPrompt,S0=JSON.parse(fs.readFileSync('data/style.json','utf8')),A=JSON.parse(fs.readFileSync(process.argv[1],'utf8')),o={};" \
         "const cfg={sections:S0,short:Object.assign({},S0,{sections:false})};" \
         "for(const [k,w,v] of A.slots){const Dv=P.designWithPick(A.D,k,w,v);let bad=null;" \
         "for(const [c,sts,cap] of A.caps){for(const st of sts){const n=P.build(Dv,cfg[c],k,w,{style:st||S0.default}).split(/\\s+/).length;if(n>=cap&&!bad)bad=[c,st||S0.default,n];}}o[k+'|'+w+'|'+v]=bad;}" \
         "console.log(JSON.stringify(o))"
    try: return json.loads(subprocess.check_output(['node', '-e', js, tmp], cwd=ROOT))
    finally: os.unlink(tmp)


def chest_errors(d, SP):
    errs, ok = [], set(SP.get('chest') or []) | {'cleavage'}
    if sorted(ok) != sorted(CHEST_KEYS): errs.append('CHEST 열쇠(%s)가 CHEST_KEYS 와 다르다' % ' · '.join(sorted(ok)))
    for g in d['generals']:
        for w in WORLDS:
            got = {}
            for v in (1, 2):
                sl = chest_slot(g, w, v)
                c = (sl or {}).get('chest')
                if c is None: continue
                where = '%s %d안 %s chest=%s' % (g['key'], v, w, c)
                if c not in ok: errs.append(where + ' — %s 만' % ' · '.join(CHEST_KEYS)); continue
                if c == 'cleavage': continue
                got[v] = c
                if w == 'mecha' and not mecha_chest_open(SP, g['key']): errs.append(where + ' — 메카 노출이 가슴 창을 열지 않아 바꿀 「natural cleavage」 가 없다')
                if set(sl.get('outfit_detail') or []) & CHEST_CLASH: errs.append(where + ' — 의상 디테일 %s 와 부딪친다' % ' · '.join(sorted(set(sl['outfit_detail']) & CHEST_CLASH)))
            if got.get(1) and got.get(1) == got.get(2): errs.append('%s %s 1안 · 2안이 같은 가슴 재단 %s' % (g['key'], w, got[1]))
    return errs


def chest_cmd():
    """그림 없는 설계(1안 drawn_any 아님 · 2안 drawn_new 아님)에 가슴 재단을 고르게 — 맞는 칸만 CHEST_CYCLE 로 돌린다. 그린 설계 칸은 그대로"""
    d = load(); SP = spec_lists()
    img = json.load(open(os.path.join(ROOT, 'data', 'img.json'))).get('img', {})
    # 낱말 한도(같은 날 — 바꾼 지시문이 한도를 넘는 설계는 cleavage): 맞는 칸마다 더 긴 언더붑 글로 지어 본다
    import copy
    dt, cand = copy.deepcopy(d), []
    for g in dt['generals']:
        lock = {1: drawn_any(img, g['key']), 2: drawn_new(img, g['key'])}
        for w in WORLDS:
            for v in (1, 2):
                if not lock[v] and chest_fits(SP, g, w, v): chest_slot(g, w, v)['chest'] = 'underboob'; cand.append([g['key'], w, v])
    over = {k: x for k, x in chest_words(dt, cand).items() if x}
    for k, x in sorted(over.items()): print('(알림) %s — 가슴 재단이면 %s %s %d 낱말, 그대로 둔다' % (k, x[0], x[1], x[2]))
    n, cnt, keep, changed = {w: 0 for w in WORLDS}, {k: 0 for k in CHEST_KEYS}, 0, 0
    for g in d['generals']:
        lock = {1: drawn_any(img, g['key']), 2: drawn_new(img, g['key'])}
        for w in WORLDS:
            for v in (1, 2):
                sl = chest_slot(g, w, v)
                if sl is None: continue
                if lock[v]: keep += 1; continue
                old = sl.get('chest')
                if chest_fits(SP, g, w, v) and '%s|%s|%d' % (g['key'], w, v) not in over:
                    c = CHEST_CYCLE[n[w] % len(CHEST_CYCLE)]; n[w] += 1   # 세계마다 따로 센다 — 세계 안에서도 고르게
                else:
                    c = 'cleavage'
                cnt[c] += 1
                if c == 'cleavage': sl.pop('chest', None)
                else: sl['chest'] = c
                if sl.get('chest') != old: changed += 1
    errs = chest_errors(d, SP)
    if errs: print('\n'.join(errs[:30])); sys.exit('가슴 재단 틀림 %d — 쓰지 않았다' % len(errs))
    save(d)
    print('가슴 재단 — 언더붑 %d · 사이드붑 %d · 그대로(cleavage) %d · 그린 설계라 둔 칸 %d · 바뀐 칸 %d' % (cnt['underboob'], cnt['sideboob'], cnt['cleavage'], keep, changed))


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
    elif cmd == 'palette':
        palette_cmd('--redo' in sys.argv[2:])
    elif cmd == 'ages':
        ages_cmd('--dry' in sys.argv[2:])
    elif cmd == 'picks':
        ra = sys.argv[sys.argv.index('--repos') + 1].split(',') if '--repos' in sys.argv else None
        picks('--check' in sys.argv[2:], ra)
    else:
        {'seed': seed, 'check': check, 'status': status, 'rehair': rehair, 'reface': reface, 'reshape': reshape, 'nobaby': nobaby, 'altsil': altsil, 'child': lambda: child_cmd('--drawn' in sys.argv[2:]), 'chest': chest_cmd}[cmd]() if cmd != 'eyes' else eyes_cmd('--drawn-eye' in sys.argv[2:])
