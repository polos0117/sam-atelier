/* 일상컷 묶음 크기(2026-11-30 사용자 「… 갈래나 의상 등의 늘은거에 비해 일상컷 수가 적으니 최대 생성 이미지수를 한장씩 더 만드는걸로 할까?」) — 세계마다 일곱 장 → 여덟 장.
   여덟째는 보통 계획 장면 컷이다(필수 갈래 · 자유 설계 칸 수는 그대로). 캐릭터만의 컷(90번)은 묶음 밖 — 세계마다 한 장 그대로.
   옛 판(아래 OLD_STYLES — 2026-11-30 전에 있던 화풍 모두)의 묶음은 일곱 장 그대로 맞고, 계획기도 일곱 장으로 짠다(채워 넣지 않는다).
   새 판(지금 기본 kr_drawn_rim_dewy_r2 · API api25_r2, 그 뒤 새로 더하는 화풍)은 여덟 장. 새 판에 이미 일곱 장을 다 그린 세계(오늘 전의 일곱 장 계획으로 그린 것)는
   그 세계의 계획 파일(그림 저장소 records/<장수>/<세계>-casual-plan*.json)에 size 8 이 없으면 옛 일곱 장 묶음으로 보고 여덟째를 짜지 않는다 — 더 그리려면 --slots 8.
   쓰는 곳: tools/casual-plan.cjs(SET_N · freeSlots · check) · tools/image-claim.cjs(빈 자리). tools/casual-check.py 의 OLD_STYLES 와 같다(tests/casual-plan.cjs 가 맞춰 본다) */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const CASUAL_N = 8, CASUAL_N_OLD = 7;
const OLD_STYLES = new Set(['game_keyart', 'glossy_kr_game', 'glossy_kr_semireal', 'kr_mmorpg', 'api25', 'kr_mmorpg_26', 'kr_promo_hikey', 'kr_promo_hikey_oil', 'kv_kmmo_lock', 'kv_kmmo_23d',
  'kv_jp_mobile', 'kv_jp_paint', 'kv_anime_gloss', 'kv_cgi_hikey', 'mmorpg_cg', 'semi_smooth', 'semi_oil_classic', 'anime_brush', 'styl3d', 'anime_matte', 'semi_impasto', 'semi_paint_jp',
  'illus_23d', 'anime_gloss_jp', 'oil_hikey', 'kr_drawn_rim_dewy']);
/* 그 화풍의 묶음 크기 */
const setSize = style => OLD_STYLES.has(style) ? CASUAL_N_OLD : CASUAL_N;
/* 새 판 계획 파일이 있나 — records/<장수>/ 들에서 그 세계 · 화풍의 계획(card · world · style · cuts)에 size 가 새 크기 이상인 것 */
function newSizePlan(dirs, world, style) {
  for (const d of [].concat(dirs || []).filter(x => x && fs.existsSync(x))) {
    let names; try { names = fs.readdirSync(d); } catch (e) { continue; }
    for (const f of names) {
      if (!f.startsWith(world + '-casual') || !/\.json$/.test(f) || /-ui\.json$/.test(f)) continue;
      let doc; try { doc = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); } catch (e) { continue; }
      if (doc && doc.world === world && (doc.style || '') === style && Number(doc.size) >= CASUAL_N) return true;
    }
  }
  return false;
}
/* 그 세계가 채울 묶음 크기 — 새 판이라도 이미 일곱 장(90번 빼고)을 그렸고 새 판 계획 파일이 없으면 옛 일곱 장 묶음(그대로 다 찼다) */
function wantOf(style, taken, dirs, world) {
  const n = setSize(style), have = [...taken].filter(x => x && x !== 90).length;
  return n > CASUAL_N_OLD && have >= CASUAL_N_OLD && have < n && !newSizePlan(dirs, world, style) ? have : n;
}
module.exports = { CASUAL_N, CASUAL_N_OLD, OLD_STYLES, setSize, newSizePlan, wantOf };
