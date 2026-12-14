"""일상컷 묶음 검사(2026-11-02) — 세계마다 여덟 장(2026-11-30 새 판 — 옛 판 화풍은 일곱 장 그대로) 중 세 장은 정해 둔 갈래로 + 일곱째 갈래 자유 컷(2026-11-11 — 11-09 여섯 장 중 세 장, 전엔 다섯 장 중 두 장)(사용자 「란제리풍·수영복·역할극, 세계 안의 방·목욕·지붕·여관·서재·부엌·군영 이거는 각각 1장해서 2장은 확정으로」).

  노출 갈래 한 장  — 의상 계열이 란제리풍 · 수영복 · 역할극 (casual-tree.json required.outfits)
  세계 안 갈래 한 장 — 시대 「세계 안」 의 방 · 목욕탕 · 지붕 · 여관 · 서재 · 부엌 · 군영 · 정원 · 다리 · 사당 · 숲길 · 나루에서 홈웨어 · 란제리 · 목욕 차림 · 수영복 (required.world)
  게임 코스프레 한 장 — 의상 계열 game_cosplay(scene.cosplay — 게임 · 캐릭터 · 재단, 2026-11-15 사용자 「…게임공방에 있는 게임 코스프레 의상은 어떨까?」), 위 두 갈래가 아닌 컷.
                     그 앞(2026-11-09 ~ 11-15) 셋째는 상황 노출 한 장(scene.situ — 젖은 옷 · 바람 · 반쯤 푼 차림 · 흘러내린 어깨끈) — 그 시절 묶음은 상황 컷(또는 갈래 자유 컷의 상황)으로 그대로 맞다
  세 장은 서로 다른 컷이어야 한다(한 장이 둘 다 맞아도 한 갈래만 채운다). 나머지 세 장은 자유. 옛 묶음(상황 갈래 전 — 기록 scene 에 situ 칸이 아예 없다)은 상황 칸이 없어도 된다.

그림 저장소(sam-atelier-img · sam-atelier-img-2 — 2026-11-12 부터 둘, 받아 둔 것 모두)의 기록 records/<장수>/<세계>-casualN.<화풍>-ui.json 의 scene 을 읽는다.
  python3 tools/casual-check.py                 # 일상컷이 있는 장수 전부
  python3 tools/casual-check.py 관우 조운        # 몇 명만
  python3 tools/casual-check.py --plan 관우      # 아직 안 그린 칸에 무엇을 넣어야 하나
세계 사이 겹침도 함께 본다(사용자 2026-11-02 「무협·판타지·메카가 다 같은 구도의 장면」) — 세 세계가 같은 장면을 쓰면 안 된다:
  같은 장소(세계 안 nation_* 장소는 세계마다 다른 곳이 되니 옷 계열까지 같을 때만) · 같은 자세 추천(= 같은 구도).
  계획기(tools/casual-plan.cjs)와 같은 규칙이다. 옛 묶음의 겹침은 알리기만 하고 실패로 치지 않는다(덮지 않고 새 묶음을 더한다).
그림 저장소 자리는 SAM_IMG 환경 변수(여럿이면 경로 구분자 : 로, 기본 옆의 REPOS 가운데 받아 둔 것)."""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 그림 저장소 차례 — lib/img.js BASES · tools/register-images.py SHARDS · tools/img-repos.cjs 와 같다(tests/img-shards.cjs 가 맞춰 본다).
# 2026-11-12 둘째를 열었다(사용자 「원소쪽은 다른 작업중이라 삼국지 먼저 열자.」) — 한 장수의 기록이 두 저장소에 나뉠 수 있어 둘 다 읽는다
REPOS = ["sam-atelier-img", "sam-atelier-img-2", "sam-atelier-img-3", "sam-atelier-img-4", "sam-atelier-img-5"]
IMGRS = [d for d in os.environ['SAM_IMG'].split(os.pathsep) if d] if os.environ.get('SAM_IMG') else \
    [d for d in (os.path.join(os.path.dirname(ROOT), r) for r in REPOS) if os.path.isdir(d)]


def recs(card, pat='*-casual*-ui.json'):
    """받아 둔 그림 저장소 모두에서 records/<card>/<pat> — card 가 '*' 면 장수 전부"""
    return [f for d in IMGRS for f in glob.glob(os.path.join(d, 'records', card, pat))]
REQ = json.load(open(os.path.join(ROOT, 'data/casual-tree.json'), encoding='utf-8'))['required']
WORLDS = ['samguk', 'fantasy', 'mecha']
PER_WORLD = 8   # 2026-11-30 사용자 「… 갈래나 의상 등의 늘은거에 비해 일상컷 수가 적으니 최대 생성 이미지수를 한장씩 더 만드는걸로 할까?」 — 새 판 여덟 장(여덟째는 보통 계획 장면 컷)
PER_WORLD_OLD = 7   # 옛 판 화풍(OLD_STYLES — tools/casual-size.cjs 와 같다, tests/casual-plan.cjs 가 맞춰 본다)의 묶음은 일곱 장 그대로. 사용자 2026-11-11 「한 장 더 생성하게 해서 필수갈래 또는 상황 노출을 더 그리게 추가해줘. 그럼 일상컷은 총 7장 되는거야」(11-09 「6장으로」) — 옛 묶음(기록에 situ 칸이 없다)은 상황 갈래 전이라 상황 칸이 비어도 실패로 치지 않는다.
#                 일곱째는 갈래 자유 컷(scene.ofree + ofreeFamily · ofreeSitu — 필수 노출 갈래 + 상황을 묶은 자유 설계, tools/casual-plan.cjs) — 옛 묶음은 없어도 맞고, 여섯 장 묶음은 --plan 일 때 남은 한 칸으로 알린다

OLD_STYLES = ['game_keyart', 'glossy_kr_game', 'glossy_kr_semireal', 'kr_mmorpg', 'api25', 'kr_mmorpg_26', 'kr_promo_hikey', 'kr_promo_hikey_oil', 'kv_kmmo_lock', 'kv_kmmo_23d', 'kv_jp_mobile', 'kv_jp_paint', 'kv_anime_gloss', 'kv_cgi_hikey', 'mmorpg_cg', 'semi_smooth', 'semi_oil_classic', 'anime_brush', 'styl3d', 'anime_matte', 'semi_impasto', 'semi_paint_jp', 'illus_23d', 'anime_gloss_jp', 'oil_hikey', 'kr_drawn_rim_dewy']
styles = {}   # (장수, 세계) → 그 세계 기록의 화풍들 — 새 판 화풍이 하나라도 있으면 여덟 장 묶음


def kind(scene):
    """한 컷이 맞는 갈래 — {'expose', 'inworld', 'cosplay', 'situ', 'family'} 의 부분집합"""
    s = scene or {}
    out = set()
    if s.get('ofree') and 'ofreeRecent' in s:   # 자유 설계 컷(2026-11-11 꼴) — 장면 값은 그림자라 갈래로 안 센다
        return {'family'} if s.get('ofreeFamily') else set()
    if s.get('ofam') == REQ.get('cosplay', {}).get('outfit', 'game_cosplay'):
        return {'cosplay'}   # 셋째 필수(2026-11-15) — 게임 코스프레
    if s.get('ofam') in REQ['outfits']:
        out.add('expose')
    w = REQ['world']
    if s.get('era') == w['era'] and (s.get('place') in w.get('scene_places', []) or (s.get('place') in w['places'] and s.get('ofam') in w['outfits'])):
        out.add('inworld')   # 세계 장면 장소(scene_places)는 옷과 상관없이(2026-11-26)
    if s.get('situ') and not out:
        out.add('situ')   # 셋째 필수(2026-11-09) — 상황 노출, 노출 · 세계 안 갈래 컷과 다른 컷
    if s.get('ofree') and s.get('ofreeFamily') and not out:
        out.add('family')   # 일곱째(2026-11-11) — 갈래 자유 컷(장면 자유 설계, 칸의 장면 값은 그림자라 갈래 판정에 안 쓴다)
    return out


new = {}   # (장수, 세계) → 그 세계에 상황 칸(scene.situ)이 있는 기록이 있나 — 옛 기록엔 그 칸 자체가 없다
new7 = {}  # (장수, 세계) → 일곱 장 꼴(2026-11-11 — 자유 설계 칸 scene.ofreeRecent · ofreeFamily)의 기록이 있나 — 옛 여섯 장 묶음은 갈래 자유 칸 없이 맞다


def cuts(card):
    by = {}
    for f in recs(card):
        m = re.match(r'(\w+)-casual(\d+)\.([a-z0-9_]+)-ui\.json$', os.path.basename(f))
        if not m or m.group(1) not in WORLDS or m.group(2) == '90':   # 캐릭터만의 컷(90번)은 묶음 밖
            continue
        d = json.load(open(f, encoding='utf-8'))
        styles.setdefault((card, m.group(1)), set()).add(m.group(3))
        by.setdefault(m.group(1), {})[int(m.group(2))] = kind(d.get('scene'))
        if 'situ' in (d.get('scene') or {}):
            new[(card, m.group(1))] = True
        if 'ofreeRecent' in (d.get('scene') or {}) or (d.get('scene') or {}).get('ofreeFamily'):
            new7[(card, m.group(1))] = True
    return by


def scenes(card):
    out = []
    for f in sorted(recs(card)):
        m = re.match(r'(\w+)-casual(\d+)\.', os.path.basename(f))
        if not m or m.group(1) not in WORLDS:
            continue
        s = json.load(open(f, encoding='utf-8')).get('scene') or {}
        if s.get('ofree') and 'ofreeRecent' in s:
            continue   # 자유 설계 컷(2026-11-11 꼴) — 그림자 장면은 겹침에 안 센다
        out.append((m.group(1), int(m.group(2)), s.get('place'), s.get('ofam'), s.get('preset')))
    return out


def clash(a, b):
    """다른 세계의 두 컷이 같은 장면인가(계획기 check 의 others 규칙과 같다)"""
    _, _, pa, oa, ra = a
    _, _, pb, ob, rb = b
    if pa and pa == pb and (not pa.startswith('nation_') or oa == ob):
        return '장소 %s' % pa + (' · ' + oa if pa.startswith('nation_') else '')
    if ra and ra == rb:
        return '자세 %s' % ra
    return None


def cross(card):
    sc = scenes(card)
    hits = []
    for i, a in enumerate(sc):
        for b in sc[i + 1:]:
            if a[0] != b[0]:
                why = clash(a, b)
                if why:
                    hits.append('%s casual%d = %s casual%d (%s)' % (a[0], a[1], b[0], b[1], why))
    return hits


def fill(ks):
    """서로 다른 두 컷으로 두 갈래를 채울 수 있나 — 채운 컷 번호 (노출, 세계 안)"""
    for a, ka in ks.items():
        if 'expose' not in ka:
            continue
        for b, kb in ks.items():
            if b != a and 'inworld' in kb:
                return a, b
    a = next((n for n, k in ks.items() if 'expose' in k), None)
    b = next((n for n, k in ks.items() if 'inworld' in k and n != a), None)
    return a, b


def main(argv):
    plan = '--plan' in argv
    names = [a for a in argv if not a.startswith('--')]
    if not names:
        names = sorted({os.path.basename(os.path.dirname(f)) for f in recs('*')})
    bad = dup = 0
    for card in names:
        by = cuts(card)
        for w in WORLDS:
            ks = by.get(w)
            if not ks:
                continue
            a, b = fill(ks)
            c = next((n for n, k in ks.items() if 'cosplay' in k), None) or next((n for n, k in ks.items() if 'situ' in k), None)   # 셋째 — 게임 코스프레, 옛 묶음은 상황 노출
            size = PER_WORLD if any(st not in OLD_STYLES for st in styles.get((card, w), ())) else PER_WORLD_OLD
            left = size - len(ks)
            need = [x for x, ok in (('노출 갈래(란제리풍·수영복·역할극)', a), ('세계 안 갈래(방·목욕·지붕·여관·서재·부엌·군영·정원·다리·사당·숲길·나루)', b)) if not ok]
            fam = next((n for n, k in ks.items() if 'family' in k), None)
            if not c and not fam and (new.get((card, w)) or new7.get((card, w)) or plan):   # 갈래 자유 컷의 상황도 그 몫(옛 여섯 장 위 일곱째, 2026-11-11 — 옛 묶음)
                need.append('게임 코스프레(data/game-cosplay.json — 2026-11-15 상황 노출 자리)')
            if not fam and (new7.get((card, w)) or (plan and len(ks) < size)):
                need.append('갈래 자유(필수 노출 갈래 + 상황 — 자유 설계)')
            state = '맞음' if not need else ('남은 %d칸에 %s' % (left, ' · '.join(need)) if len(need) <= left else '모자람 — ' + ' · '.join(need))
            if need and len(need) > left:
                bad += 1
            line = '%s %s — %d장 · 노출 %s · 세계 안 %s · 셋째(코스프레 · 옛 상황) %s · 갈래 자유 %s · %s' % (card, w, len(ks), 'casual%d' % a if a else '없음', 'casual%d' % b if b else '없음', 'casual%d' % c if c else '없음', 'casual%d' % fam if fam else '없음', state)
            if plan or need or len(argv) > 0:
                print(line)
        hits = cross(card)
        dup += bool(hits)
        if hits:
            print('%s 세계 사이 같은 장면 %d — %s' % (card, len(hits), ' · '.join(hits[:6]) + (' …' if len(hits) > 6 else '')))
    print('일상컷 묶음 — 갈래를 다시 그려야 하는 세계 %d · 세계 사이 같은 장면이 있는 장수 %d(알림)' % (bad, dup))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
