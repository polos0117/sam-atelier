#!/usr/bin/env python3
"""기질 쌍(temperament pair) 배정 — 장수마다 base 하나 · second 하나 → data/temper-cast.json (2026-12-03).

사용자가 승인한 새 기질 체계(엔진은 pkm-atelier 에서 만들고 뒤에 이리로 옮긴다)의 삼국지 배역표.
읽기만 하는 것: data/sam-design.json(장수 · lore · title · traits · summary · 인상 · 표정)
              data/casual-tree-v2.json(event_traits 무리 — t_timid · t_generous · t_wine …)
              data/draft2-generals.json(새 판 갈래 · 군주 기질)
draft.html(게임)은 읽지도 고치지도 않는다.

차례: ① 규칙 · 낱말 점수(RULES — 사건 무리 · 인상 · 표정 · 새 판 갈래 · 일화 낱말) →
      ② 사람이 읽고 정한 표(JUDGED — 장수마다 base · second · 근거 한 토막; 규칙보다 이긴다) →
      ③ 쓰기(열쇠 차례 정렬).

    python3 tools/temper-cast.py            # 만들어 쓰기 + 분포
    python3 tools/temper-cast.py --check    # 파일 검사만(어휘 · base≠second · 빠진 장수 · 쏠림) + 분포 · 무작위 15
    python3 tools/temper-cast.py --rules    # 규칙 점수만 보기(판단 전 초안)
"""
import json, os, random, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'temper-cast.json')

BASE = {'shy': '수줍음', 'bold': '대담', 'calm': '침착', 'cheerful': '명랑', 'haughty': '도도', 'gentle': '다정',
        'mischievous': '장난', 'curious': '호기심', 'drowsy': '나른', 'fiery': '다혈질', 'aloof': '시크', 'earnest': '성실'}
SECOND = {'glutton': '먹보', 'elegant': '우아', 'defiant': '맞받아침', 'sulky': '삐침', 'nimble': '날렵', 'wary': '경계',
          'bravado': '허세', 'frugal': '절제', 'charming': '애교', 'tenacious': '집념', 'clumsy': '덜렁', 'tidy': '깔끔',
          'collector': '수집욕', 'timid': '겁', 'caring': '보살핌'}
BASE_CAP, PAIR_CAP = 0.15, 0.03   # 한 base 15% · 한 쌍 3% 언저리까지

# ── ① 규칙 점수 ──────────────────────────────────────────────
# 사건 무리(casual-tree-v2 event_traits) → (base 점수, second 점수)
EV = {
    'wine': ({'cheerful': 2, 'fiery': 1}, {'glutton': 3}), 'poetry': ({'gentle': 1, 'curious': 1}, {'elegant': 3}),
    'music': ({'calm': 1, 'gentle': 1}, {'elegant': 3}), 'dance': ({'cheerful': 2}, {'elegant': 2, 'nimble': 2}),
    'healer': ({'gentle': 2}, {'caring': 3}), 'brush': ({'calm': 1, 'earnest': 1}, {'tidy': 2, 'elegant': 1}),
    'books': ({'curious': 2}, {'tidy': 1}), 'horse': ({'bold': 1}, {'nimble': 2}), 'archer': ({'calm': 1}, {'nimble': 2}),
    'river': ({}, {'nimble': 1}), 'strong': ({'bold': 2}, {'bravado': 2}), 'maker': ({'curious': 3}, {'tidy': 1, 'collector': 1}),
    'generous': ({'gentle': 2}, {'caring': 3}), 'wit': ({'mischievous': 2}, {'charming': 1, 'defiant': 1}),
    'veteran': ({'earnest': 1}, {'tenacious': 2}), 'prodigy': ({'curious': 1, 'haughty': 1}, {}),
    'beauty': ({'haughty': 1}, {'charming': 2, 'elegant': 1}), 'mystic': ({'curious': 1, 'aloof': 1}, {'collector': 1}),
    'speed': ({'fiery': 1}, {'nimble': 3}), 'lavish': ({'haughty': 2}, {'collector': 2, 'glutton': 1}),
    'proud': ({'haughty': 2}, {'defiant': 1}), 'loyal': ({'earnest': 2}, {'caring': 1, 'tenacious': 1}),
    'temper': ({'fiery': 3}, {'sulky': 1, 'defiant': 1}), 'careful': ({'calm': 2}, {'wary': 2}),
    'hermit': ({'aloof': 1, 'drowsy': 1}, {'frugal': 2}), 'sly': ({'mischievous': 1, 'aloof': 1}, {'wary': 1}),
    'terrain': ({'curious': 1}, {'collector': 1}), 'filial': ({'gentle': 1}, {'caring': 2}),
    'outlaw': ({'bold': 1}, {'defiant': 2}), 'bold': ({'bold': 2}, {'tenacious': 1}), 'vanguard': ({'bold': 2}, {'nimble': 1}),
    'young': ({'cheerful': 1}, {'clumsy': 1}), 'guard': ({'calm': 1, 'earnest': 1}, {'wary': 1, 'tenacious': 1}),
    'heir': ({'haughty': 1}, {'elegant': 1}), 'ledger': ({'earnest': 2}, {'frugal': 1, 'tidy': 2}),
    'envoy': ({'calm': 1}, {'charming': 1, 'elegant': 1}), 'blunt': ({'earnest': 1}, {'defiant': 3}),
    'matron': ({'gentle': 1}, {'caring': 2}), 'showoff': ({'bold': 1}, {'bravado': 3}), 'frugal': ({'earnest': 1}, {'frugal': 3}),
    'drill': ({'earnest': 2}, {'tidy': 2}), 'survivor': ({'aloof': 1}, {'wary': 2}), 'timid': ({'shy': 3}, {'timid': 3}),
    'stingy': ({}, {'collector': 2, 'frugal': 1}),
}
IMP = {'shy': ('shy', 2), 'cheerful': ('cheerful', 2), 'mischievous': ('mischievous', 2), 'haughty': ('haughty', 2),
       'icy': ('aloof', 2), 'cool': ('aloof', 1), 'stoic': ('calm', 1), 'fierce': ('fiery', 1), 'languid': ('drowsy', 2),
       'soft': ('gentle', 1), 'regal': ('haughty', 1), 'dreamy': ('drowsy', 1), 'innocent': ('shy', 1), 'boyish': ('cheerful', 1)}
EXPR = {'curious': ('curious', 2), 'sleepy': ('drowsy', 2), 'mischievous': ('mischievous', 2), 'playful': ('mischievous', 1),
        'gentle': ('gentle', 1), 'calm': ('calm', 1), 'proud': ('haughty', 1), 'cold_smile': ('aloof', 1), 'flustered': ('shy', 2)}
WORDS = [  # 일화 · traits 낱말 → (칸, 키, 점수)
    ('wine', 'second', 'glutton', 2), ('feast', 'second', 'glutton', 1), ('frugal', 'second', 'frugal', 2),
    ('timid', 'base', 'shy', 2), ('cautious', 'base', 'calm', 1), ('loyal', 'base', 'earnest', 1), ('stubborn', 'second', 'tenacious', 2),
    ('arrogan', 'base', 'haughty', 2), ('proud', 'base', 'haughty', 1), ('kind', 'base', 'gentle', 1), ('temper', 'base', 'fiery', 2),
    ('reckless', 'base', 'fiery', 1), ('swift', 'second', 'nimble', 1), ('elegant', 'second', 'elegant', 1), ('graceful', 'second', 'elegant', 1),
    ('boast', 'second', 'bravado', 2), ('showy', 'second', 'bravado', 1), ('cunning', 'base', 'mischievous', 1),
    ('aloof', 'base', 'aloof', 2), ('cold', 'base', 'aloof', 1), ('curious', 'base', 'curious', 2), ('scholar', 'base', 'curious', 1),
    ('blunt', 'second', 'defiant', 1), ('remonstra', 'second', 'defiant', 2), ('care', 'second', 'caring', 1),
]


def load():
    D = json.load(open(os.path.join(ROOT, 'data', 'sam-design.json'), encoding='utf-8'))
    T = json.load(open(os.path.join(ROOT, 'data', 'casual-tree-v2.json'), encoding='utf-8'))['event_traits']
    G2 = {g['key']: g for g in json.load(open(os.path.join(ROOT, 'data', 'draft2-generals.json'), encoding='utf-8'))['generals']}
    ev = collections.defaultdict(list)
    for k, v in T.items():
        for n in v.get('keys', []):
            ev[n].append(k[2:])
    return D['generals'], ev, G2


def rule(g, ev, g2):
    b, s, why = collections.Counter(), collections.Counter(), []
    for t in ev.get(g['key'], []):
        if t in EV:
            for k, v in EV[t][0].items(): b[k] += v
            for k, v in EV[t][1].items(): s[k] += v
            why.append('t_' + t)
    f = (g.get('look') or {}).get('face') or {}
    if f.get('impression') in IMP: k, v = IMP[f['impression']]; b[k] += v
    if f.get('expr') in EXPR: k, v = EXPR[f['expr']]; b[k] += v
    txt = ' '.join([(g.get('traits') or {}).get('en', ''), (g.get('title') or {}).get('en', '')]).lower()
    for w, slot, k, v in WORDS:
        if w in txt: (b if slot == 'base' else s)[k] += v
    tr = (g2 or {}).get('trait') or ((g2 or {}).get('lordAs') or {}).get('trait')
    if tr == 'benevolent': b['gentle'] += 1
    if tr == 'hegemon': b['haughty'] += 1
    if tr == 'valor': b['bold'] += 1
    if tr == 'defender': b['calm'] += 1
    base = b.most_common(1)[0][0] if b else 'earnest'
    sec = next((k for k, _ in s.most_common() if k != base), None) or 'tenacious'
    return base, sec, ' · '.join(why)


def build():
    gens, ev, G2 = load()
    out = {}
    for g in gens:
        if g['key'] in JUDGED:
            b, s, src = JUDGED[g['key']]
        else:
            b, s, src = rule(g, ev, G2.get(g['key']))
            src = src or (g.get('lore') or (g.get('traits') or {}).get('en', ''))[:60]
        out[g['key']] = {'base': b, 'second': s, 'src': src}
    return out, gens


def problems(cast, gens):
    errs = []
    keys = {g['key'] for g in gens}
    for k in keys - set(cast): errs.append('빠짐: ' + k)
    for k in set(cast) - keys: errs.append('설계표에 없는 열쇠: ' + k)
    for k, v in cast.items():
        if set(v) != {'base', 'second', 'src'}: errs.append(f'{k}: 칸 {sorted(v)}')
        if v.get('base') not in BASE: errs.append(f'{k}: base {v.get("base")}')
        if v.get('second') not in SECOND and v.get('second') not in BASE: errs.append(f'{k}: second {v.get("second")}')
        if v.get('base') == v.get('second'): errs.append(f'{k}: base = second')
        if not str(v.get('src') or '').strip(): errs.append(f'{k}: src 없음')
    n = len(cast) or 1
    for b, c in collections.Counter(v['base'] for v in cast.values()).items():
        if c / n > BASE_CAP + 0.005: errs.append(f'쏠림 base {b} {c}/{n}')
    for p, c in collections.Counter((v['base'], v['second']) for v in cast.values()).items():
        if c / n > PAIR_CAP + 0.005: errs.append(f'쏠림 쌍 {p} {c}/{n}')
    return errs


def report(cast, gens, spot=15, seed=None):
    n = len(cast)
    cb = collections.Counter(v['base'] for v in cast.values())
    cs = collections.Counter(v['second'] for v in cast.values())
    cp = collections.Counter((v['base'], v['second']) for v in cast.values())
    print(f'장수 {n}명')
    print('\n[base]')
    for k, c in cb.most_common(): print(f'  {k:12s} {BASE[k]:5s} {c:3d}  {100*c/n:4.1f}%')
    print('\n[second]')
    for k, c in cs.most_common(): print(f'  {k:12s} {(SECOND.get(k) or BASE.get(k)):5s} {c:3d}  {100*c/n:4.1f}%')
    print('\n[쌍 위 12]')
    for (b, s), c in cp.most_common(12): print(f'  {b}+{s:12s} {c:2d}  {100*c/n:3.1f}%')
    role = {g['key']: g['role'] for g in gens}
    print('\n[역할 × base]')
    for r in ('lord', 'general', 'strategist', 'official'):
        c = collections.Counter(v['base'] for k, v in cast.items() if role.get(k) == r)
        print(f'  {r:10s}', ' '.join(f'{k}:{x}' for k, x in c.most_common()))
    if spot:
        rnd = random.Random(seed)
        print(f'\n[무작위 {spot}]')
        for k in rnd.sample(sorted(cast), spot):
            v = cast[k]; print(f'  {k}: {v["base"]} + {v["second"]} ← {v["src"]}')


def main():
    a = sys.argv[1:]
    if '--rules' in a:
        gens, ev, G2 = load()
        for g in gens:
            b, s, why = rule(g, ev, G2.get(g['key']))
            print(f"{g['key']}\t{b}+{s}\t{why}")
        return
    if '--check' in a:
        gens = load()[0]
        cast = json.load(open(OUT, encoding='utf-8'))
        if list(cast) != sorted(cast): print('틀림: 열쇠 차례가 정렬이 아니다'); sys.exit(1)
        errs = problems(cast, gens)
        report(cast, gens)
        print('\n' + ('틀림:\n  ' + '\n  '.join(errs) if errs else '검사 통과'))
        sys.exit(1 if errs else 0)
    cast, gens = build()
    cast = dict(sorted(cast.items()))
    with open(OUT, 'w', encoding='utf-8') as fh:   # 한 장수 한 줄 · 열쇠 정렬(차례가 늘 같다)
        fh.write('{\n' + ',\n'.join(' %s: %s' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False, sort_keys=True))
                                       for k, v in cast.items()) + '\n}\n')
    miss = [g['key'] for g in gens if g['key'] not in JUDGED]
    report(cast, gens, spot=0)
    print(f'\n규칙만으로 정한 장수 {len(miss)}명' + (': ' + ' '.join(miss) if miss else ''))
    errs = problems(cast, gens)
    print(('틀림:\n  ' + '\n  '.join(errs)) if errs else '검사 통과')


# ── ② 읽고 정한 표 ── 장수: (base, second, 근거 한 토막) — 규칙보다 이긴다 ─────────────────
JUDGED = {
    "유비": ("gentle", "caring", "t_generous · tears shed for her people"),
    "관우": ("haughty", "tenacious", "t_proud · t_loyal · unbending loyalty and pride"),
    "장비": ("fiery", "bravado", "t_temper · t_wine · wild temper and fierce joy, a love of wine"),
    "조운": ("calm", "nimble", "t_horse · calm, flawless courage"),
    "마초": ("fiery", "tenacious", "vengeance for her slain family, fierce charges"),
    "황충": ("bold", "bravado", "t_veteran · silver-streaked hair worn proudly"),
    "제갈량": ("calm", "elegant", "a white crane-feather fan, serene foresight"),
    "방통": ("aloof", "haughty", "a cool, aloof genius who looks down on lesser minds"),
    "법정": ("aloof", "tenacious", "a cold, vengeful brilliance that repays every kindness and every slight"),
    "서서": ("earnest", "caring", "t_filial · filial devotion, a folded letter tucked at her belt"),
    "강유": ("earnest", "tenacious", "unyielding resolve to carry on Zhuge Liang's will"),
    "위연": ("bold", "defiant", "t_bold · bold plans for the Ziwu Valley, defiance in her eyes"),
    "마대": ("calm", "nimble", "a quiet, steady Xiliang warrior · t_horse"),
    "관평": ("earnest", "caring", "t_loyal · t_filial · steady and dutiful"),
    "장포": ("fiery", "bravado", "t_temper · eager to prove herself in battle"),
    "관흥": ("haughty", "elegant", "elegant and proud of the Guan name"),
    "관은병": ("haughty", "defiant", "t_proud · proud resolve · 관우가 사신을 꾸짖어 물리친 딸"),
    "왕평": ("earnest", "wary", "steadfast common sense, the warning ignored at Jieting"),
    "향총": ("calm", "tidy", "even-tempered steadiness, a neat camp roster"),
    "유봉": ("haughty", "sulky", "torn between pride and duty, the call from Maicheng she refused"),
    "왕보": ("earnest", "tenacious", "loyalty that stays even when the end is certain"),
    "조루": ("bold", "tenacious", "loyalty to the very end · 맥성에서 주공과 함께 최후"),
    "요화": ("earnest", "collector", "practical armor mixing old and new pieces"),
    "엄안": ("haughty", "defiant", "목은 벨 수 있어도 항복은 없다 · a proud, defiant stare"),
    "장익": ("earnest", "sulky", "북벌을 말리면서도 끝까지 따랐다 · a weary, steadfast loyalty"),
    "진식": ("curious", "tidy", "t_brush · t_ledger · a bookish soldier with a brush tucked into her armor"),
    "관색": ("cheerful", "charming", "a handsome wandering warrior with a flair for romance"),
    "포삼랑": ("bold", "cheerful", "bold cheer, a red sash knotted for a duel"),
    "종예": ("calm", "defiant", "t_wit · sharp-tongued poised diplomacy"),
    "이적": ("mischievous", "charming", "t_wit · playful eloquence"),
    "제갈첨": ("earnest", "timid", "earnest and burdened by expectation"),
    "제갈상": ("bold", "fiery", "fearless resolve · 적진으로 내달렸다"),
    "황호": ("mischievous", "charming", "honeyed flattery, a ring of inner-palace keys"),
    "초주": ("curious", "defiant", "t_blunt · t_books · unadorned candor, reading glasses"),
    "주창": ("earnest", "caring", "관우의 청룡도를 지고 그림자처럼 따랐다"),
    "간옹": ("drowsy", "mischievous", "lounging humor, loose comfortable robes"),
    "미부인": ("shy", "caring", "t_matron · gentle courage and self-sacrifice"),
    "감부인": ("gentle", "tenacious", "grace through hardship, mother of the heir"),
    "미축": ("gentle", "elegant", "t_generous · luxurious silk and gold ornaments, generous warmth"),
    "손건": ("cheerful", "nimble", "travel-worn robes, a messenger's satchel, bright stamina"),
    "이엄": ("haughty", "bravado", "ambitious pride and talent · 군량에서 무너졌다"),
    "마량": ("gentle", "charming", "gentle wisdom, diplomacy among the southern tribes"),
    "사마가": ("fiery", "bold", "wild valor, red war paint on one cheek"),
    "마속": ("curious", "bravado", "a theorist in love with strategy books, a proud smile on the hill"),
    "비의": ("drowsy", "calm", "effortless competence, playing go while handling affairs of state"),
    "동윤": ("earnest", "frugal", "t_frugal · upright and austere"),
    "장완": ("calm", "caring", "calm and generous, steady hands after the Sleeping Dragon"),
    "황월영": ("curious", "clumsy", "ink-stained fingers, endless curiosity"),
    "유선": ("drowsy", "charming", "lazy charm, sweets and music"),
    "조조": ("bold", "wary", "brilliant ruthless ambition … suspicion and genius"),
    "하후돈": ("fiery", "tenacious", "t_temper · swallowed it … unshakable loyalty, a hot-blooded vanguard charge"),
    "하후무": ("haughty", "bravado", "t_showoff · bookish bravado, a son-in-law's gilded armor"),
    "하후은": ("bold", "bravado", "t_showoff · swaggering pride, an empty long scabbard"),
    "하후걸": ("shy", "timid", "t_timid · jumpy nerves, cotton plugs tucked behind one ear"),
    "하후연": ("fiery", "nimble", "t_speed · astonishing speed and daring raids"),
    "하후상": ("calm", "bold", "quiet daring, a trail-marker cord of knotted red ribbons"),
    "조창": ("bold", "sulky", "raw martial strength … impatient with books"),
    "조앙": ("gentle", "caring", "t_filial · filial devotion and quiet nobility, a last selfless stand"),
    "조인": ("calm", "tenacious", "immovable defense, a calm commander behind a shield wall"),
    "조홍": ("cheerful", "collector", "t_stingy · a famous stinginess, gilded armor bought with her own fortune"),
    "차주": ("aloof", "wary", "watchful suspicion"),
    "장료": ("bold", "nimble", "t_speed · fearless shock charges"),
    "서황": ("earnest", "tidy", "t_drill · iron discipline in camp, orderly and unshakable"),
    "주령": ("earnest", "tidy", "t_drill · steady loyalty, a drill whistle on a red cord"),
    "견초": ("curious", "tenacious", "t_maker · 언덕을 뚫어 성 안에 물을 끌어들였다, a surveyor's plumb line"),
    "장합": ("calm", "elegant", "grace in battle, reading ground like a map, flowing ribbons"),
    "왕쌍": ("fiery", "bravado", "brute ferocity, a chained meteor hammer"),
    "악진": ("bold", "nimble", "a compact frame and boundless courage · 늘 선봉"),
    "우금": ("haughty", "tidy", "t_drill · severe discipline, a proud bearing"),
    "전위": ("bold", "tenacious", "t_guard · a guardian who never falls · 선 채로 죽었다"),
    "허저": ("cheerful", "clumsy", "immense strength and a simple heart, bare muscular shoulders"),
    "방덕": ("earnest", "tenacious", "관을 지고 나가 · a vow to fight to the death"),
    "순욱": ("earnest", "elegant", "noble refinement and loyalty to the Han, a faint incense fragrance"),
    "순유": ("shy", "wary", "understated brilliance, modest dark robes, a still and watchful face"),
    "곽가": ("mischievous", "glutton", "t_wine · a frail brilliance and reckless charm … wine and foresight"),
    "가후": ("aloof", "wary", "cold, flawless calculation, never on the losing side"),
    "정욱": ("haughty", "defiant", "fierce resolve and ruthless plans, tall and severe"),
    "사마의": ("calm", "wary", "cunning patience, the wolf-glance over her shoulder, feigning illness"),
    "등애": ("bold", "shy", "a stutter … rope and climbing gear · 음평의 벼랑을 넘었다"),
    "종회": ("haughty", "mischievous", "brilliant, vain and ambitious, a smile hiding betrayal"),
    "조비": ("aloof", "elegant", "cool literary talent, a poet's brush"),
    "조예": ("haughty", "collector", "t_lavish · a love of grand palaces, robes heavy with ornament"),
    "조방": ("mischievous", "sulky", "restless boredom, a jester's bell ribbon at her wrist"),
    "조모": ("fiery", "curious", "bookish fire, ink on the cuffs, a drawn sword"),
    "조식": ("drowsy", "glutton", "t_wine · drunken freedom, a scroll and wine"),
    "양수": ("mischievous", "bravado", "quick-witted cheek, a folded riddle slip · 재주 때문에 죽었다"),
    "유엽": ("aloof", "elegant", "noble blood and keen prediction, Han insignia"),
    "장춘화": ("aloof", "tidy", "unshakable household authority, cold elegance"),
    "왕원희": ("curious", "wary", "keen insight, a watchful gaze · 종회의 딴마음을 홀로 알아보았다"),
    "신헌영": ("calm", "caring", "calm wisdom · 조카의 종군을 근심하여 살길을 일러주었다"),
    "왕이": ("fiery", "tenacious", "fierce vengeance · 기성의 성벽에서 제 손으로 활을 잡았다"),
    "견씨": ("drowsy", "elegant", "otherworldly grace, flowing gauze"),
    "변씨": ("calm", "frugal", "unshaken composure, plain black-lacquer jewelry"),
    "진군": ("earnest", "tidy", "t_ledger · orderly administration, a ladder of ranks"),
    "최염": ("haughty", "elegant", "lofty dignity, a long silk tassel"),
    "모개": ("earnest", "frugal", "t_frugal · 베옷에 나물밥, a single plain wooden hairpin"),
    "전예": ("aloof", "frugal", "t_frugal · hardy northern resolve, snow on her shoulders"),
    "만총": ("aloof", "defiant", "t_blunt · strict justice and courage"),
    "이전": ("curious", "shy", "love of learning, a book tucked in her armor, modest courtesy"),
    "문빙": ("gentle", "tenacious", "grief and honor · 눈물로 항복했다"),
    "하후현": ("calm", "elegant", "refined grace · 형장에서도 낯빛 하나 바꾸지 않았다"),
    "학소": ("earnest", "wary", "stubborn defense, sleepless vigilance"),
    "조휴": ("haughty", "fiery", "t_temper · pride and fury · 울분으로 죽었다"),
    "조환": ("shy", "timid", "t_timid · quiet resignation, imperial robes too heavy for her"),
    "장패": ("bold", "defiant", "t_outlaw · independent strength, a bandit chief's armor"),
    "조진": ("calm", "tenacious", "steadfast command · 조씨 일족의 마지막 기둥"),
    "조상": ("haughty", "clumsy", "lavish carelessness, a jeweled hairpin taken from the palace stores"),
    "화흠": ("aloof", "tidy", "worldly ambition and polished manners"),
    "왕랑": ("haughty", "bravado", "t_showoff · pompous eloquence"),
    "장수": ("mischievous", "wary", "t_survivor · cunning survival"),
    "손견": ("bold", "collector", "fierce valor, the imperial jade seal glimpsed at her belt"),
    "손책": ("cheerful", "bold", "dazzling charisma and reckless courage, a beloved smile"),
    "손익": ("fiery", "defiant", "t_temper · 날래고 사나워 · 부하에게 죽었다"),
    "손권": ("calm", "glutton", "t_wine · steady judgment and trust in her ministers"),
    "주유": ("haughty", "elegant", "t_music · 'if the tune is wrong, she turns to look', youthful pride"),
    "노숙": ("earnest", "gentle", "t_generous · generous, sincere and far-sighted"),
    "여몽": ("earnest", "curious", "t_books · a rough soldier turned brilliant strategist, books strapped beside her saber"),
    "육손": ("calm", "tenacious", "calm genius and patience"),
    "육적": ("curious", "caring", "t_filial · 원술의 귤 셋을 품었다가 「어머니께 드리려고」"),
    "태사자": ("earnest", "nimble", "t_archer · honor and archery, a vow kept to the letter"),
    "감녕": ("mischievous", "bravado", "t_outlaw · wild pirate swagger, little bells tied to her clothes"),
    "황개": ("earnest", "tenacious", "t_veteran · self-sacrificing resolve, healing welts under her armor"),
    "조무": ("shy", "caring", "quiet loyalty, a borrowed red headscarf · 대신 죽었다"),
    "정보": ("calm", "caring", "seniority and steadfastness, wise eyes"),
    "한당": ("aloof", "nimble", "t_archer · a quiet expert archer"),
    "주태": ("bold", "caring", "손권을 구하느라 몸이 상처로 덮였다, countless scars"),
    "서성": ("mischievous", "wary", "cunning defense · 갈대로 성을 세워 위군을 물렸다"),
    "문호": ("earnest", "caring", "t_filial · matching armor with her sibling"),
    "당자": ("calm", "collector", "adaptable and steady, armor of mixed origin"),
    "정봉": ("bold", "bravado", "눈밭에서 갑옷을 벗고 돌격했다"),
    "능통": ("fiery", "sulky", "t_temper · burning pride · 아비의 원수와 한 진영"),
    "능조": ("fiery", "nimble", "t_speed · swiftness and boldness, light river armor"),
    "장흠": ("gentle", "frugal", "t_generous · t_frugal · humble origin and generosity"),
    "육항": ("calm", "frugal", "noble restraint and honor"),
    "장소": ("earnest", "defiant", "t_blunt · 직언으로 손권을 자주 화나게 했다, a frown"),
    "고옹": ("shy", "frugal", "t_frugal · reserved composure, never drinking to excess"),
    "제갈근": ("gentle", "earnest", "gentle loyalty to Wu, sincere warmth"),
    "우번": ("curious", "defiant", "t_blunt · brilliant and blunt, Book of Changes scholarship"),
    "감택": ("curious", "earnest", "humble origin and vast learning · 경전을 다 외웠다"),
    "설종": ("mischievous", "glutton", "t_wit · nimble wit, a brush with a wine-cup charm"),
    "여범": ("haughty", "tidy", "t_lavish · t_ledger · fine clothes and careful accounts"),
    "보즐": ("gentle", "tenacious", "patient governance in the tropics"),
    "장굉": ("gentle", "elegant", "t_poetry · graceful letters and diplomacy"),
    "전종": ("calm", "tidy", "t_drill · steady command, polished red armor"),
    "손환": ("cheerful", "tenacious", "youthful brilliance · 스물다섯에 이릉에서 유비를 막았다"),
    "손소": ("curious", "collector", "위 장수의 이름을 다 꿰었다, a scout's notebook tied at her belt"),
    "주방": ("mischievous", "bold", "daring deception, a short-cut hair lock tied as a token"),
    "손상향": ("haughty", "nimble", "bow and blades always at hand, the cool, haughty pride"),
    "오국태": ("haughty", "caring", "t_matron · dignified matriarch, warm authority"),
    "보연사": ("gentle", "caring", "t_generous · generous warmth, a bundle of name slips she is about to recommend"),
    "손노반": ("mischievous", "haughty", "honeyed malice, a folded secret note between two fingers"),
    "대교": ("gentle", "elegant", "peerless beauty, gentle grace, peach-blossom silks"),
    "소교": ("cheerful", "charming", "lively beauty, music and dance, pastel silks and ribbons"),
    "진무": ("bold", "caring", "t_guard · towering strength, steadfast guard"),
    "여대": ("earnest", "frugal", "t_frugal · longevity and diligence"),
    "하제": ("bold", "collector", "t_lavish · love of luxury, ornate gilded armor, painted war-boats"),
    "주치": ("gentle", "earnest", "loyal seniority, quiet warmth"),
    "동습": ("bold", "tenacious", "fearless naval courage, five swords hung on her armor"),
    "반장": ("mischievous", "collector", "t_stingy · greedy but bold, gaudy armor with plundered ornaments"),
    "여포": ("bold", "haughty", "unmatched might … proud and capricious"),
    "동탁": ("haughty", "glutton", "gluttonous power and cruelty, a feast of excess"),
    "동백": ("haughty", "sulky", "spoiled pride, a little lady's gold-flowered carriage silks"),
    "원소": ("haughty", "timid", "noble arrogance and indecision"),
    "원술": ("haughty", "glutton", "greed and vanity, honey-water she longed for"),
    "엄강": ("fiery", "bold", "bold but reckless charges"),
    "관정": ("earnest", "caring", "loyalty unto death, scholar's robe singed at the hem"),
    "전해": ("aloof", "tenacious", "stubborn endurance · 두 해를 맞섰다"),
    "공손범": ("cheerful", "nimble", "t_horse · loyal to her elder"),
    "공손찬": ("haughty", "tidy", "proud frontier command, gleaming all-white armor"),
    "유표": ("calm", "collector", "cultured caution, a well-kept library behind her"),
    "유장": ("shy", "gentle", "t_timid · t_generous · timid kindness, worry in her eyes"),
    "마등": ("bold", "earnest", "frontier pride and righteousness"),
    "한수": ("aloof", "mischievous", "t_sly · crafty frontier politics, a two-faced smile"),
    "장각": ("aloof", "collector", "t_mystic · mystical charisma, Taoist talismans"),
    "채옹": ("curious", "elegant", "t_music · literary and musical genius, a qin zither"),
    "채문희": ("shy", "elegant", "t_music · sorrowful beauty and genius, a reed whistle"),
    "초선": ("calm", "charming", "the linked-rings stratagem … quiet courage behind grace"),
    "진궁": ("earnest", "defiant", "t_blunt · principled pride, a stern refusal"),
    "공융": ("mischievous", "defiant", "t_wit · witty pride and learning"),
    "무안국": ("bold", "tenacious", "stubborn grit, a wrapped wrist guard"),
    "원담": ("fiery", "sulky", "t_temper · bitter rivalry · 아우와 싸우다"),
    "원희": ("gentle", "shy", "gentle and overlooked, plain armor"),
    "원상": ("haughty", "charming", "t_beauty · handsome pride, splendid armor"),
    "고간": ("aloof", "wary", "t_survivor · 항복했다 등을 돌려 호관을 지켰다"),
    "답돈": ("bold", "mischievous", "fierce cunning, gold hair ornaments"),
    "봉기": ("haughty", "defiant", "t_proud · proud and divisive"),
    "신평": ("earnest", "caring", "sorrowful loyalty · 집안의 몰락을 지켰다"),
    "전풍": ("earnest", "defiant", "t_blunt · 옳은 말을 하고 옥에서 죽었다, a fearless gaze"),
    "저수": ("calm", "wary", "t_careful · clear-eyed foresight"),
    "심배": ("haughty", "tenacious", "fierce loyalty · 업성을 지키다 북쪽을 보고 죽었다"),
    "곽도": ("mischievous", "charming", "silver-tongued intrigue"),
    "안량": ("bold", "haughty", "t_proud · mighty prowess and pride"),
    "문추": ("fiery", "tenacious", "ferocity and loyalty · 안량의 원수를 갚으러"),
    "고람": ("aloof", "wary", "t_survivor · pragmatic survival, armor of changing colors"),
    "장연": ("mischievous", "nimble", "t_speed · agile mountain-bandit command"),
    "화웅": ("fiery", "bravado", "t_strong · t_proud · brutal strength and pride"),
    "노식": ("calm", "defiant", "t_blunt · Confucian dignity and military skill"),
    "황보숭": ("earnest", "caring", "disciplined loyalty to the Han"),
    "주준": ("calm", "tidy", "t_drill · steady strategy"),
    "올돌골": ("bold", "bravado", "t_strong · towering strength, shiny oil-soaked rattan armor"),
    "타사대왕": ("mischievous", "collector", "poison-craft and jungle cunning, bone ornaments"),
    "맹우": ("cheerful", "glutton", "t_wine · carefree recklessness, a wine bowl"),
    "엄여": ("bold", "defiant", "t_outlaw · local warlord pride"),
    "가비능": ("calm", "caring", "t_generous · 고르게 나누어 · even-handed command, a war drum"),
    "맹획": ("haughty", "tenacious", "proud stubbornness and final loyalty · 일곱 번 잡히고"),
    "옹개": ("mischievous", "defiant", "smooth defiance, a calendar tablet at her waist"),
    "고정": ("haughty", "defiant", "t_proud · mountain pride · 제멋대로 버티다"),
    "축융": ("fiery", "nimble", "fiery battle spirit, a ring of flying daggers"),
    "화만": ("mischievous", "clumsy", "mischievous daring · 말에서 떨어져 사로잡혔고"),
    "좌자": ("mischievous", "aloof", "t_mystic · 술잔 속으로 사라진 방사, mystic trickery"),
    "화타": ("gentle", "caring", "t_healer · herb pouches and acupuncture needles, gentle hands"),
    "관녕": ("aloof", "frugal", "t_hermit · t_frugal · a plain white cap and simple robes"),
    "사마휘": ("drowsy", "gentle", "t_hermit · serene hermit wisdom, a gentle 'good, good'"),
    "황승언": ("cheerful", "mischievous", "open-hearted candor, a bamboo walking staff with a tied scroll"),
    "관로": ("curious", "collector", "t_mystic · divination sticks and star charts"),
    "이유": ("aloof", "wary", "cold ruthless intelligence, poison"),
    "이각": ("fiery", "collector", "t_stingy · brutal greed, looted ornaments on dark armor"),
    "곽사": ("fiery", "sulky", "t_temper · hot-headed ferocity · 이각과 다투다"),
    "서영": ("aloof", "nimble", "cool professional competence · t_horse"),
    "왕윤": ("earnest", "mischievous", "clever patriotism · 동탁을 무너뜨리고"),
    "황조": ("calm", "tenacious", "stubborn river defense"),
    "왕광": ("bold", "earnest", "righteous resolve · 군을 일으켜 동탁에 맞섰다"),
    "장훈": ("calm", "tidy", "t_drill · steady command, gold-trimmed armor"),
    "교유": ("haughty", "mischievous", "ambitious counsel, fine robes · 패업을 권했으나"),
    "양강": ("earnest", "wary", "t_guard · dependable defense, plain armor"),
    "한윤": ("calm", "charming", "t_envoy · smooth diplomacy"),
    "기령": ("bold", "bravado", "t_strong · fierce strength, a three-pointed glaive"),
    "뇌박": ("aloof", "defiant", "blunt self-reliance · 옛 주인 원술을 첨산에서 받아 주지 않았다"),
    "진란": ("calm", "wary", "t_careful · wary stubbornness, an orchid sprig pinned at her collar"),
    "유섭": ("cheerful", "bravado", "t_showoff · 「소장이 가겠습니다」 · eager boldness"),
    "어부라": ("aloof", "tenacious", "wandering restlessness, a folding camp stool slung on her back"),
    "염상": ("calm", "defiant", "t_blunt · quiet candor, a correction brush tucked behind her ear"),
    "유훈": ("gentle", "clumsy", "t_generous · generous but gullible · 손책의 꾀에 성을 비웠다"),
    "순우경": ("drowsy", "glutton", "t_wine · drunken carelessness"),
    "호거아": ("bold", "nimble", "t_strong · t_speed · enormous strength and agility"),
    "염포": ("calm", "frugal", "prudent wisdom · 왕호를 사양하게 하여"),
    "양송": ("mischievous", "collector", "t_stingy · greed and flattery, gold-heavy robes"),
    "장로": ("gentle", "caring", "t_generous · mystic benevolence, rice offerings"),
    "장위": ("curious", "tenacious", "unyielding stubbornness, a mason's chalk line at her belt"),
    "양임": ("drowsy", "clumsy", "unguarded ease, loosened armor straps"),
    "양앙": ("calm", "wary", "t_careful · level-headed composure, a watch-horn at her hip"),
    "고순": ("aloof", "tidy", "t_drill · silent discipline, never breaking"),
    "국의": ("haughty", "nimble", "t_archer · t_proud · shield and crossbow"),
    "진규": ("aloof", "mischievous", "t_sly · sly calculation"),
    "진등": ("calm", "mischievous", "brilliant resolve and a hidden plan"),
    "포신": ("gentle", "wary", "noble foresight · t_careful"),
    "도겸": ("gentle", "drowsy", "t_generous · gentle old age"),
    "조표": ("haughty", "sulky", "t_temper · prickly pride · 장비와 다투다"),
    "한복": ("shy", "timid", "t_timid · nervous timidity"),
    "반봉": ("cheerful", "bravado", "t_showoff · hearty overconfidence, a great axe on one shoulder"),
    "관해": ("bold", "bravado", "t_strong · wild strength, a yellow headscarf"),
    "장보": ("curious", "collector", "t_mystic · sorcery and earth magic, talismans"),
    "장량": ("fiery", "earnest", "fervent zeal, a great yellow banner"),
    "유벽": ("earnest", "tenacious", "stubborn resilience, a yellow turban retied many times"),
    "공도": ("cheerful", "caring", "easy camaraderie, a yellow scarf at her neck"),
    "우길": ("aloof", "caring", "t_healer · ethereal mystic calm, drifting mist"),
    "엄백호": ("haughty", "bravado", "t_showoff · 강동의 덕왕이라 스스로 일컬었다, tiger-stripe furs"),
    "장제": ("calm", "caring", "weathered command · 완성의 기틀을 조카에게 남겼다"),
    "번조": ("cheerful", "clumsy", "bold but trusting · 이각의 술자리에서 목이 베였다"),
    "추씨": ("aloof", "charming", "t_beauty · dangerous beauty, mourning-white silks"),
    "장선": ("earnest", "bold", "t_drill · steady courage"),
    "동승": ("earnest", "wary", "loyal conspiracy, noble robes with a hidden decree"),
    "양봉": ("bold", "caring", "rough loyalty, an imperial escort banner rolled on her back"),
    "한섬": ("bold", "bravado", "t_showoff · swaggering pride · 공을 믿고 제멋대로였다"),
    "염행": ("fiery", "defiant", "fierce spear skill · 젊은 마초를 창대로 꺾을 뻔했다"),
    "성공영": ("earnest", "caring", "t_loyal · 무리가 다 흩어져도 한수 곁에 홀로 남았다"),
    "마휴": ("drowsy", "cheerful", "easygoing warmth, a rest-day ribbon tied at her wrist"),
    "마철": ("cheerful", "nimble", "t_young · restless energy, Xiliang riding gear"),
    "양추": ("aloof", "caring", "pragmatic steadiness · 항복한 뒤 백성을 어루만졌다"),
    "성의": ("fiery", "bold", "reckless boldness, a fitted silk scarf"),
    "하진": ("haughty", "clumsy", "t_showoff · coarse power · 환관을 치려다 먼저 목이 떨어졌다"),
    "장막": ("gentle", "defiant", "t_generous · chivalrous generosity turned to betrayal"),
    "장초": ("earnest", "gentle", "quiet trust, a letter of recommendation sealed in her sleeve"),
    "장홍": ("fiery", "earnest", "unbending righteousness · 피를 마시며 맹세문을 읽었고"),
    "순심": ("mischievous", "elegant", "t_sly · clever counsel, elegant robes"),
    "유우": ("gentle", "frugal", "t_generous · t_frugal · kindness and frugality"),
    "유대": ("cheerful", "caring", "t_generous · courtly hospitality, a ring of guest-room keys"),
    "교모": ("mischievous", "bold", "daring wit, an ink-stained official seal case"),
    "한현": ("haughty", "wary", "haughty suspicion"),
    "유요": ("haughty", "timid", "dignified but outmatched · 손책에게 밀렸다"),
    "번능": ("calm", "tenacious", "unmoving steadiness, a mooring rope coiled at her hip"),
    "우미": ("cheerful", "tenacious", "scrappy persistence · 밀리고도 우저 진영을 되빼앗았다"),
    "장영": ("earnest", "wary", "sharp vigilance, a signal flag tucked in her belt"),
    "주흔": ("gentle", "caring", "t_generous · 「내가 부덕할 뿐 백성이 무슨 죄냐」 하고 군사를 흩었다"),
    "장임": ("earnest", "tenacious", "t_loyal · 충신은 두 주인을 섬기지 않는다"),
    "황권": ("calm", "earnest", "composed dignity, never speaking ill of her old lord"),
    "오의": ("haughty", "tidy", "t_drill · gilded armor, family pride"),
    "오반": ("mischievous", "bravado", "t_outlaw · swaggering gallantry, a wanderer's bracelets"),
    "맹달": ("mischievous", "charming", "t_survivor · a charming opportunist's smile"),
    "장송": ("mischievous", "wary", "t_wit · great memory, a hidden map · 지도를 소매에 품고"),
    "유언": ("haughty", "bravado", "veiled ambition, a governor's robe embroidered beyond her rank"),
    "냉포": ("aloof", "calm", "cool-headed reserve, a frost-white sash"),
    "방희": ("earnest", "caring", "protective devotion, a bundle of children's name tags"),
    "허유": ("haughty", "bravado", "t_proud · arrogant cleverness, gaudy robes"),
    "진림": ("fiery", "elegant", "t_poetry · fiery literary talent · 격문 한 장으로 조조의 두통을 고쳤다"),
    "괴량": ("aloof", "wary", "t_careful · calculated pragmatism"),
    "괴월": ("calm", "tidy", "t_ledger · shrewd management · 형주의 안살림"),
    "채모": ("mischievous", "wary", "t_survivor · worldly survival · 처세를 거듭했다"),
    "유기": ("shy", "timid", "t_timid · frail anxiety · 계단을 치우고 살 길을 물었다"),
    "유종": ("shy", "clumsy", "t_timid · an heir's fine robe slightly too large"),
    "왕찬": ("curious", "collector", "길가의 비석을 한 번 읽고 한 자도 틀리지 않고 외웠다 · an ink-rubbing pad"),
    "예형": ("haughty", "defiant", "t_blunt · scornful brilliance, a drumstick tucked through her sash"),
    "한숭": ("earnest", "tidy", "unbending uprightness, a straight jade ruler at her sash"),
    "유반": ("mischievous", "nimble", "t_speed · quick daring, a bracer for vaulting walls"),
    "형도영": ("bold", "bravado", "t_showoff · loud bravado, a huge axe slung across her back"),
    "후성": ("mischievous", "timid", "t_timid · nervous betrayal, a red tassel stolen from her lord"),
    "송헌": ("drowsy", "sulky", "weariness and surrender · 창을 내려놓았다"),
    "위속": ("aloof", "defiant", "cold betrayal, rope at her belt"),
    "문앙": ("bold", "nimble", "peerless solo courage · 홀로 말을 돌려 수백 기를 물렸다"),
    "문흠": ("fiery", "defiant", "t_temper · hot temper and courage · 창을 돌렸다"),
    "곽회": ("calm", "tenacious", "patient strategy · 북벌을 번번이 끊었다"),
    "진태": ("calm", "elegant", "clever and loyal, elegant armor"),
    "사마사": ("aloof", "tenacious", "cold authority, one eye covered by a silk bandage · 눈을 앓으면서도"),
    "사마소": ("haughty", "bold", "open ambition, a confident smile · 그 마음은 길 가는 사람도 안다"),
    "관구검": ("bold", "earnest", "righteous rebellion, a torch held high"),
    "왕기": ("calm", "tidy", "t_drill · measured strategy, orderly armor"),
    "양호": ("gentle", "caring", "t_generous · 덕으로 국경을 지켜 적장의 벗이 되었다"),
    "두예": ("curious", "bold", "t_books · an annotated Spring and Autumn Annals, decisive momentum"),
    "가충": ("mischievous", "wary", "t_survivor · slippery cunning, an unreadable smile"),
    "가규": ("earnest", "tenacious", "t_loyal · 죽어서도 위의 신하이고자 했다"),
    "사마염": ("haughty", "elegant", "t_lavish · imperial splendor and ambition"),
    "위관": ("calm", "elegant", "t_brush · watchful calm, a calligrapher's cursive brush in a case"),
    "사마망": ("curious", "wary", "patient vigilance, a brass far-seeing tube at her belt"),
    "하후패": ("aloof", "tenacious", "navy armor repainted green, a lone exile's resolve"),
    "제갈각": ("haughty", "bravado", "t_proud · quick wit and overconfidence"),
    "주환": ("fiery", "haughty", "t_proud · proud, decisive and stern"),
    "등지": ("earnest", "frugal", "t_frugal · frank, fearless speech, simple honest clothing despite high rank"),
    "이회": ("gentle", "charming", "t_envoy · patient warmth · 남중을 다독여"),
    "나헌": ("calm", "tenacious", "unbroken resolve on the walls · 나라가 망한 뒤에도 영안성을 지켰다"),
    "유심": ("haughty", "tenacious", "tragic royal pride, quiet resolve"),
    "부첨": ("earnest", "tenacious", "t_guard · unwavering at the gate"),
    "마충": ("cheerful", "caring", "gentle but firm · 남중에서 촉의 남쪽을 지켰다"),
    "장억": ("bold", "tenacious", "grim endurance, bandages wrapped around one forearm"),
    "육개": ("earnest", "defiant", "t_blunt · 손호에게 스무 가지를 간하였다"),
    "손호": ("fiery", "glutton", "t_temper · t_lavish · tyranny and decadence"),
    "손휴": ("curious", "gentle", "studious curiosity, quiet resolve behind a gentle manner"),
    "손량": ("curious", "tidy", "꿀 속의 쥐똥을 쪼개 보아 누가 넣었는지 가렸다, a small magnifying lens"),
    "복양흥": ("earnest", "bravado", "t_showoff · earnest overconfidence, a surveyor's chalk line"),
    "시적": ("earnest", "tidy", "steady diligence, a spool of thread at her belt"),
    "주연": ("calm", "tenacious", "t_guard · grim endurance · 강릉을 반년이나 홀로 지켰다"),
    "손등": ("gentle", "caring", "t_generous · benevolence and gentle grace"),
    "손준": ("aloof", "bold", "t_sly · ruthless ambition · 제갈각을 베고"),
    "손침": ("haughty", "sulky", "t_proud · arrogance beyond her years"),
    "종요": ("earnest", "elegant", "t_brush · elegant brushwork, ink on her fingertips"),
    "장기": ("calm", "charming", "t_envoy · persuasive calm, a household register"),
    "양부": ("earnest", "tidy", "unbending propriety, a stiff collar, a rulebook of rites"),
    "여건": ("calm", "tidy", "t_drill · dependable and practical"),
    "제갈탄": ("haughty", "defiant", "t_proud · proud rebellion"),
    "미방": ("shy", "wary", "t_timid · guilt and evasive eyes"),
    "부사인": ("aloof", "sulky", "uneasy resentment · 관우와 틀어져"),
    "여령기": ("haughty", "fiery", "t_proud · fierce pride, two pheasant-tail plumes like her father"),
    "학맹": ("mischievous", "clumsy", "a scarf pulled up over her mouth · 하내 말씨에 들통났다"),
    "조성": ("cheerful", "defiant", "t_blunt · blunt honesty, a bandaged arm"),
    "진도": ("aloof", "tidy", "polished white armor, silent professionalism"),
    "유파": ("haughty", "frugal", "t_frugal · proud and reserved, scorning the uncultured"),
    "양의": ("fiery", "sulky", "t_temper · a sharp tongue, a long feud with Wei Yan"),
    "동소": ("aloof", "mischievous", "t_sly · subtle political craft"),
    "유복": ("curious", "tidy", "t_maker · practical building, a surveyor's rod"),
    "신비": ("earnest", "defiant", "t_blunt · fearless honesty"),
    "낙통": ("gentle", "frugal", "t_generous · t_frugal · kind and frugal"),
    "고담": ("calm", "tidy", "t_prodigy · precocious talent and composure, neat robes"),
    "장승": ("earnest", "elegant", "t_brush · both brush and sword, balanced composure"),
    "장양": ("gentle", "wary", "loyal friendship and caution"),
    "사섭": ("curious", "elegant", "t_books · scholarly rule, southern splendor"),
    "사일": ("shy", "earnest", "earnest diligence · 자사를 정성껏 배웅하여"),
    "사휘": ("fiery", "defiant", "headstrong defiance · 문을 닫아 지켰다"),
    "공손도": ("haughty", "defiant", "t_proud · 「나는 요동의 왕이다」, an unworn marquis ribbon"),
    "공손강": ("aloof", "wary", "t_sly · cold calculation"),
    "공손연": ("mischievous", "bravado", "t_showoff · a showy self-made crown · 줄을 타다"),
    "왕준": ("bold", "elegant", "grand naval command, a fleet admiral's armor"),
}

if __name__ == '__main__':
    main()
