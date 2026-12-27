// บท "เว็บทำงานยังไง": ร้านอาหารตามสั่ง -> browser/server -> หน้าร้าน (frontend) -> ครัว (backend) -> ห้องเก็บของ (database) -> ช่องส่งใบสั่ง (API)
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, along, awning, cable, card, chedi, city, clamp, cross, cyl, face, fair, grp, house, lanterns, laptop, mesh, neon, pc, person, pop, prang, rb, server, sign, size, sph, street, tex } from '../lib.js'

const GOLD = '#A85A00'
/** จานกะเพราไข่ดาว */
const dish = p => { const o = grp(p); mesh(cyl(1, .7, .18), '#FFFFFF', 0, 0, 0, o); mesh(sph(.5), CREAM, -.3, .12, 0, o).scale.y = .7; mesh(sph(.42), '#7A3B1C', .38, .1, .1, o).scale.y = .5; mesh(cyl(.42, .42, .06), '#FFFFFF', -.3, .46, .08, o); mesh(sph(.17), neon('#ffb52e', 1.2), -.3, .5, .1, o); return o }
/** พ่อครัว: คนใส่หมวกทรงสูง */
const chef = p => { const o = person(p, { shirt: '#F4F1EA', helmet: '#FFFFFF' }); mesh(cyl(.5, .42, .55), '#FFFFFF', 0, .62, -.05, o.head); mesh(sph(.52), '#FFFFFF', 0, .9, -.05, o.head).scale.y = .55; return o }
/** เตากับกระทะ ไฟลุกตาม tick */
function stove(p) {
  const o = grp(p); mesh(rb(2.6, 1.3, 1.6), '#5A6178', 0, .65, 0, o); mesh(rb(2.64, .1, 1.64, .02), CREAM, 0, 1.32, 0, o)
  o.fire = [-.35, 0, .35].map(x => mesh(cyl(.02, .2, .6, 10), neon('#ff7a1f', 2.2), x, 1.6, 0, o))
  const w = o.wok = grp(o, 0, 2.05, 0); mesh(cyl(.95, .5, .4), '#2B2536', 0, 0, 0, w); mesh(cyl(.85, .85, .06), '#7A3B1C', 0, .2, 0, w); mesh(rb(1.1, .1, .16), '#2B2536', 1.35, .15, 0, w)
  o.tick = (t, on) => { o.fire.forEach((f, i) => { f.visible = on; f.scale.y = 1 + Math.sin(t * 13 + i * 2) * .3 }); w.rotation.z = on ? Math.sin(t * 7) * .09 : 0 }
  return o
}
/** ชั้นวางของในห้องเก็บของ */
function shelf(p, name) {
  const o = grp(p); mesh(rb(4.2, 4.4, .2), '#4A2F6B', 0, 2.2, -.7, o); for (const s of [-1, 1]) mesh(rb(.18, 4.4, 1.5), '#8A5633', s * 2.05, 2.2, 0, o)
  for (let r = 0; r < 4; r++) { mesh(rb(4.1, .14, 1.5), '#8A5633', 0, .1 + r * 1.4, 0, o); if (r < 3) for (let k = 0; k < 4; k++) mesh(cyl(.3, .34, .8), ['#D8433B', '#2F9E8F', '#F0B429', '#3B74C9'][(k + r) % 4], -1.35 + k * .9, .58 + r * 1.4, .1, o) }
  mesh(rb(4.3, .08, 1.6), neon(NEON.cyan), 0, 4.4, 0, o); sign(o, name, 4.2, .95, NEON.cyan, 0, 5.05, .3); return o
}
/** ช่องส่งใบสั่งระหว่างหน้าร้านกับครัว */
function hatch(p) {
  const o = grp(p); mesh(rb(.6, 1.5, 3.4), '#9C4460', 0, .75, 0, o); mesh(rb(1.1, .14, 3.5), CREAM, 0, 1.55, 0, o)
  for (const z of [-1.6, 1.6]) mesh(rb(.5, 2.6, .3), '#9C4460', 0, 2.8, z, o); mesh(rb(.6, .5, 3.5), '#9C4460', 0, 4.1, 0, o); mesh(rb(.64, .1, 3.5), neon(NEON.gold), 0, 3.82, 0, o); return o
}
/** หน้าเว็บใน browser: 0 = มีแค่ HTML, 1 = ใส่ CSS, 2 = กดปุ่มแล้ว */
const page = m => tex(1100, 620, (g, w, h) => {
  const css = m > 0, F = (s, b = 800) => { g.font = `${b} ${s}px Kanit,"Segoe UI Emoji"` }, box = (x, y, a, b, c, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, r); g.fill() }
  g.fillStyle = css ? '#FFF1DC' : '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#D5D0E6'; g.fillRect(0, 0, w, 78)
  ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(42 + i * 40, 39, 13, 0, 7); g.fill() }); box(180, 16, 880, 46, '#fff', 23); g.textAlign = 'left'; g.fillStyle = '#4a4560'; F(30, 500); g.fillText('raan-tamsang.example/menu', 210, 41)
  if (css) { box(0, 78, w, 120, '#C4231B', 0); g.fillStyle = '#fff' } else g.fillStyle = '#111'
  F(css ? 68 : 54, css ? 800 : 500); g.fillText('ร้านตามสั่ง', css ? 50 : 24, css ? 142 : 124)
  if (css) { box(800, 104, 250, 68, '#FFF1DC', 34); g.fillStyle = INK } F(38, css ? 800 : 500); g.fillText(`ตะกร้า ${m === 2 ? 1 : 0}`, css ? 850 : 24, css ? 140 : 192)
  if (css) box(50, 232, 1000, 340, '#fff', 30)
  F(css ? 210 : 120, 500); g.fillText('🍛', css ? 90 : 24, css ? 405 : 292)
  g.fillStyle = INK; F(css ? 62 : 38, css ? 800 : 500); g.fillText('ข้าวกะเพราไข่ดาว', css ? 400 : 24, css ? 315 : 400); g.fillStyle = css ? '#C2401A' : INK; F(css ? 50 : 38, css ? 800 : 500); g.fillText('50 บาท', css ? 400 : 24, css ? 395 : 455)
  if (css) box(400, 446, 330, 96, m === 2 ? '#0A5F36' : GREEN, 48); else { box(24, 496, 170, 60, '#e4e4e4', 4); g.strokeStyle = '#777'; g.lineWidth = 3; g.strokeRect(24, 496, 170, 60) }
  g.fillStyle = css ? '#fff' : '#111'; F(css ? 54 : 36, css ? 800 : 500); g.textAlign = 'center'; g.fillText('สั่งเลย', css ? 565 : 109, css ? 497 : 528)
})
/** ใบสั่งแผ่นใหญ่ อ่านได้ */
function slip(p, rows, c) {
  const o = grp(p); mesh(rb(3, 2.1, .1), neon(c, 1.4), 0, 0, 0, o)
  face(2.86, 1.96, tex(570, 390, (g, w, h) => { g.fillStyle = '#FFF8E4'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = '800 92px Kanit'; rows.forEach((r, i) => g.fillText(r, w / 2, h * (i + .5) / rows.length + 4, w - 30)) }), 0, 0, .06, o); return o
}
/** ตารางใน database */
const table = p => { const o = grp(p), rows = [['เมนู', 'ราคา'], ['กะเพรา', '50'], ['ข้าวผัด', '45'], ['ต้มยำ', '80']]; mesh(rb(6.2, 4.2, .16), neon(NEON.cyan, 1.3), 0, 0, 0, o); face(6, 4, tex(900, 600, (g, w, h) => { rows.forEach((r, i) => { g.fillStyle = i ? (i % 2 ? '#FFF8E4' : '#F3E3BF') : HUE[0]; g.fillRect(0, i * 150, w, 150); g.fillStyle = i ? INK : '#fff'; g.font = '800 88px Kanit'; g.fillText(r[0], 290, i * 150 + 80); g.fillText(r[1], 730, i * 150 + 80) }); g.fillStyle = '#C9B78A'; g.fillRect(568, 0, 6, h) }), 0, 0, .09, o); return o }

export default function build(scene) {
  // ---- ร้านตามสั่งในเยาวราช
  const sh = grp(scene); street(sh, -12)
  const shop = house(sh, HUE[1], 'ตามสั่ง', NEON.gold); shop.position.set(7.4, 0, -.6); shop.scale.setScalar(1.25); const cook = chef(sh); cook.position.set(3.6, 0, 1.4); cook.rotation.y = -.35
  const me = grp(sh, -7.4); mesh(cyl(1.5, 1.5, .14), CREAM, 1.9, 1.25, .4, me); mesh(cyl(.14, .3, 1.2), '#E2473A', 1.9, .6, .4, me); const guest = person(me, LOOK[0]); guest.scale.setScalar(1.15); guest.rotation.y = .4
  const order = card(sh, '📝', 'กะเพรา', HUE[1]), plate = dish(sh), big = grp(sh), bl = laptop(big, '🌐'); bl.scale.setScalar(2.3); big.position.z = .5
  const asLap = pc(sh, 0, -7.4, 0, -1), asSrv = server(sh, 'server'); asSrv.position.set(7.4, 0, 0)

  // ---- browser <-> server ริมแม่น้ำ
  const wb = grp(scene); city(wb, -26); { const a = prang(wb); a.position.set(-3.4, 0, -13); const b = chedi(wb); b.position.set(5.6, 0, -14) }
  for (const s of [-1, 1]) { const o = grp(wb, s * 8); mesh(rb(7.6, .5, 7, .1), s > 0 ? '#2F6B5E' : '#5B3F8C', 0, 0, 0, o); mesh(rb(7.7, .08, .08), neon(s > 0 ? NEON.green : NEON.pink), 0, .27, 3.5, o) }
  const wp = pc(wb, 0, -8, 0, -1), ws = server(wb, 'server'); wp.position.y = ws.position.y = .25; ws.position.x = 8.2; const line = cable(wb, [-6.4, .75, .8], [6.8, .75, .8])
  const chrome = card(wb, '🌐', 'browser', HUE[0]), rq = card(wb, '📝', 'request', HUE[1]), rs = card(wb, '🖥️', 'response', HUE[3]), http = grp(wb, 0, 4.1, 0); sign(http, 'HTTP', 4.4, 1.5, NEON.pink)
  const open = grp(wb, 8.2, 6.05, 0); sign(open, 'เปิด 24 ชม.', 3.4, .85, NEON.green)
  const codes = [['200', NEON.green], ['404', NEON.gold], ['500', NEON.red]].map(([s, c]) => { const o = grp(wb); sign(o, s, 2.9, 1.4, c); return o }), broke = cross(wb)

  // ---- หน้าร้าน = frontend
  const fr = grp(scene), fest = fair(fr, -13), win = grp(fr, 0, 3.75, 0); mesh(rb(10.4, 6, .3), '#3A3166', 0, 0, -.18, win); mesh(rb(10.5, .1, .4), neon(NEON.pink), 0, -3, -.1, win)
  const pages = [0, 1, 2].map(m => face(10, 5.64, page(m), 0, 0, .02, win, .92)); for (const s of [-1, 1]) mesh(rb(.3, 1, .3), '#3A3166', s * 3.4, .4, -.2, fr)
  const fan = [-1, 1].map((s, i) => { const o = person(fr, LOOK[i * 2]); o.position.set(s * 7.4, 0, 1.6); o.rotation.y = -s * .45; o.scale.setScalar(1.15); return o })
  const hand = face(1.5, 1.5, tex(256, 256, (g, w) => { g.font = '200px "Segoe UI Emoji"'; g.fillText('👆', w / 2, w / 2 + 10) }), 0, 0, 0, fr)

  // ---- ครัว ห้องเก็บของ ช่องส่งใบสั่ง
  const kt = grp(scene); city(kt, -24); lanterns(kt, [-15, 8.4, -5], [15, 8.4, -5], 1.4, 13)
  ;[[-8.2, 8, '#6B3A5C', NEON.pink], [.5, 8.6, '#7A4B2C', NEON.gold], [9.2, 7.6, '#2F4A7C', NEON.cyan]].forEach(([x, w, c, g]) => { const o = grp(kt, x); mesh(rb(w, .3, 7.6, .08), c, 0, .02, 0, o); mesh(rb(w, .08, .08), neon(g), 0, .2, 3.8, o) })
  const front = grp(kt, -8.6, .17, -1.4); mesh(rb(4.4, 1.3, 1.1), '#E2473A', 0, .65, 0, front); mesh(rb(4.6, .12, 1.3, .03), CREAM, 0, 1.34, 0, front); for (const s of [-1, 1]) mesh(cyl(.08, .08, 4), CREAM, s * 2.1, 2, 0, front); awning(front, 4.8, '#E2473A', 0, 3.7, .4); sign(front, 'หน้าร้าน', 3.6, .95, NEON.pink, 0, 4.7, .4)
  const cust = person(kt, LOOK[0]), tech = pc(kt, 0, -8.6, .4, 0), man = person(kt, { shirt: '#F2711C', helmet: '#F7B928' }); man.position.set(-10.9, .17, 1.2); man.rotation.y = .4; tech.position.y = .17
  const api = hatch(kt); api.position.set(-4, .17, -.2); api.rotation.y = -.5; const apiS = grp(kt, -4, 5.35, .2); sign(apiS, 'API', 2.4, 1.1, NEON.gold)
  const st = stove(kt); st.position.set(2.7, .17, -1); const ck = chef(kt); ck.position.set(0, .17, .6); const sh2 = shelf(kt, 'database'); sh2.position.set(9.2, .17, -1)
  const tk = card(kt, '📝', 'กะเพรา', HUE[1]), it = card(kt, '📦', 'ข้อมูล', HUE[0]), fix = card(kt, '🛠️', 'แจ้งซ่อม', HUE[2]), no = cross(kt), tb = table(kt), food = dish(kt)
  const badSlip = slip(kt, ['เอาแบบเดิม', '???'], NEON.red), okSlip = slip(kt, ['เมนู: กะเพรา', 'จำนวน: 2'], NEON.green)

  // ---- สรุป
  const sum = grp(scene), fest2 = fair(sum, -13), pads = [-7.6, 0, 7.6].map((x, i) => { const o = grp(sum, x); mesh(cyl(3, 3.1, .3), '#4B3A78', 0, .15, 0, o); o.ring = mesh(cyl(3.14, 3.14, .1, 48), neon([NEON.pink, NEON.gold, NEON.cyan][i]), 0, .22, 0, o); return grp(o, 0, .3) })
  { const h = house(pads[0], HUE[1], 'หน้าร้าน', NEON.pink); h.scale.setScalar(.95); const s = stove(pads[1]); s.position.set(.9, 0, -.3); s.scale.setScalar(.95); sum.stove = s; sum.chef = chef(pads[1]); sum.chef.position.set(-1.5, 0, .5); shelf(pads[2], 'database').scale.setScalar(.85) }

  const L = [-7.6, 3.9, 1.6], M = [0, 4.4, 2.4], R = [6.6, 3.4, 1.8] // ทางเหนือสาย browser -> server
  const K = [[-8, 3.2, 1.8], [-4, 2.6, .8], [0, 3.8, 1.7]], S = [[0, 3.8, 1.7], [4.4, 4.2, 2], [8.6, 3, 1.4]]
  return {
    sets: { sh, wb, fr, kt, sum },
    ground: { wb: ['#1C2A66', 1], fr: ['#4A2A52', 0], sum: ['#4A2A52', 0] },
    shot: l => ({
      shop: ['sh', ...(l.n ? [0, 4.8, 20.5, 0, 2.5, 0] : [0, 3.8, 14, 0, 2.2, 0])],
      who: ['wb', ...(l.n ? [0, 5.2, 21, 0, 2.8, 0] : [-4, 4.2, 15, -5.5, 2.4, 0])], req: ['wb', 0, 5.2, 21, 0, 2.8, 0], code: ['wb', 0, 5.2, 21, 0, 2.8, 0],
      front: ['fr', ...(l.n ? [0, 4.2, 14.8, 0, 3.5, 0] : [0, 4.4, 17, 0, 3.3, 0])],
      back: ['kt', ...(l.n === 0 ? [1, 5, 17, .6, 2.4, 0] : l.n === 2 ? [5, 4.6, 17, 5.2, 2.7, 0] : [0, 6, 22.5, 0, 2.5, 0])], api: ['kt', ...(l.n ? [-3.2, 4.8, 17, -3.2, 2.7, 0] : [-3.2, 5, 18.5, -3.2, 2.6, 0])], job: ['kt', 0, 6, 22.5, 0, 2.5, 0],
      sum: l.n < 2 ? ['sum', 0, 5.4, 21.5, 0, 2.4, 0] : ['wb', 0, 5.2, 21, 0, 2.8, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'shop') {
        big.visible = n === 0; big.scale.setScalar(pop(lt / .8)); big.rotation.y = Math.sin(t * .8) * .12
        const web = n === 2 ? pop((p - .35) * l.d / .7) * (p > .35) : 0, life = n ? Number(n === 1 || p <= .35) : 0
        for (const o of [me, cook]) size(o, life); size(shop, life * 1.25); size(asLap, web); size(asSrv, web)
        guest.wave(t, n === 1 && p < .3 ? 1 : 0); cook.wave(t, n === 1 && p > .35 && p < .65 ? 1 : 0); asLap.who.wave(t, 1)
        order.visible = n === 1 && p < .4; along(order, [[-6.8, 3.8, 1.6], [-1.6, 4.2, 2.2], [3.6, 3.7, 1.8]], (p - .08) / .28); order.scale.setScalar(1.15)
        plate.visible = n === 1 && p > .6; along(plate, [[2, 2.3, 2.6], [-1.6, 3, 2.6], [-5.5, 1.45, .45]], (p - .64) / .26); plate.scale.setScalar(1.1)
      }
      if (v === 'who' || v === 'req' || v === 'code' || (v === 'sum' && n > 1)) {
        const q = v === 'sum', first = v === 'who' && n === 0
        size(ws, first ? 0 : v === 'who' ? pop(lt / .8) : 1); line.grow(v === 'who' ? (n ? clamp((p - .3) / .35) : 0) : 1); wp.who.wave(t, first || (v === 'code' && n === 0 && p > .7) ? 1 : 0)
        size(chrome, first ? 1.35 * pop(lt / .8) : 0); chrome.position.set(-3.9, 3.4 + Math.sin(t * 2) * .1, 1.2); size(open, v === 'who' && n ? pop((p - .45) * l.d / .6) * (p > .45) : 0)
        rq.visible = v === 'req' && n !== 1 && !(n === 0 && p > .92) || v === 'code' && p < .3 || q && n === 2 && p < .3
        if (v === 'req' && n === 2) { const k = (t * .22) % 1; along(rq, [L, [0, 5.6, 1.4], R], k); rs.visible = true; along(rs, [R, [0, 2.4, 3.4], L], k) } else { along(rq, [L, M, R], v === 'req' ? (p - .15) / .6 : (p - .02) / .24); rs.visible = v === 'req' && n === 1; along(rs, [R, M, L], (p - .15) / .6) }
        for (const o of [rq, rs]) o.scale.setScalar(v === 'req' && n < 2 ? 1.3 : 1.05); size(http, v === 'req' && n === 2 ? pop(lt / .8) : 0)
        const cur = v === 'code' ? n : q ? 1 : -1; codes.forEach((o, i) => { o.visible = i === cur && (q && n === 3 || p > .34); along(o, [[7, 3.4, 2], [0, 3.9, 2.8], [-4.2, 3.9, 1.8]], q && n === 3 ? 1 : (p - .38) / .26) })
        size(broke, v === 'code' && n === 2 && p > .1 ? pop((p - .1) * l.d / .6) * .9 : 0); broke.position.set(8.2, 2.4, 1.8); ws.rotation.z = v === 'code' && n === 2 && p > .1 && p < .4 ? Math.sin(t * 30) * .02 : 0
      }
      if (v === 'front') {
        fest.tick(t); const m = n === 1 ? 0 : n === 3 && p > .55 ? 2 : 1; pages.forEach((o, i) => { o.visible = i === m }); win.scale.setScalar(n === 3 ? 1 : .9 + .1 * pop(lt / .7)); fan.forEach((o, i) => { o.visible = n === 0; o.wave(t + i, 1) })
        hand.visible = n === 3 || n === 0 && p > .5; const k = n === 3 ? clamp((p - .15) / .35) : clamp((p - .5) / .3); hand.position.set(4 - 3.7 * k, .8 + .55 * k - (n === 3 && p > .5 && p < .58 ? .12 : 0), .9)
      }
      if (v === 'back' || v === 'api' || v === 'job') {
        const job = v === 'job', B = v === 'back' ? n : -1; cust.visible = front.visible = !job; tech.visible = man.visible = job; size(api, B === 0 ? 0 : 1); size(apiS, v === 'api' ? (n ? 1 : pop(lt / .8)) * 1.15 : job ? 1 : 0)
        const busy = B === 0 || (B === 1 && p > .8) || (v === 'api' && n === 0 && p > .55); st.tick(t, busy); ck.wave(t, busy ? 1 : 0); man.wave(t, job && n === 0 && p < .5 ? 1 : 0)
        const walk = B === 3 ? (p < .3 ? clamp(p / .26) : 1 - clamp((p - .48) / .16)) : 0; cust.position.set(-9.4 + walk * 3.5, .17, 1.4); cust.base = .17; cust.rotation.y = .5; cust.wave(t, B === 3 && p < .3 ? .4 : v === 'api' && !n ? 1 : 0)
        no.visible = B === 3 && p > .28 && p < .55 || v === 'api' && n === 1 && p > .24 && p < .46; no.position.set(-4, B === 3 ? 3 : 2.9, 2.6); no.scale.setScalar(.85 * pop((p - (B === 3 ? .28 : .24)) * l.d / .5))
        tk.visible = B === 1 && p < .45 || B === 3 && p > .62 || v === 'api' && n === 0 && p < .62; tk.scale.setScalar(1.1); along(tk, K, B === 3 ? (p - .66) / .26 : v === 'api' ? (p - .2) / .36 : (p - .04) / .28)
        it.visible = B === 1 && p > .5; along(it, [...S].reverse(), (p - .54) / .24); it.scale.setScalar(1.1); size(tb, B === 2 ? pop((p - .25) * l.d / .7) * (p > .25) : 0); tb.position.set(3.6, 3.4, 2)
        food.visible = v === 'api' && n === 0 && p > .68; along(food, [[1, 2.4, 2], [-4, 2.4, .8], [-8.2, 1.8, -.6]], (p - .7) / .24)
        badSlip.visible = v === 'api' && n === 1 && p < .5; along(badSlip, p < .34 ? [[-9, 3.2, 2], [-5.8, 3, 2]] : [[-5.8, 3, 2], [-9.4, 2.6, 2.4]], p < .34 ? (p - .02) / .2 : (p - .38) / .12)
        okSlip.visible = v === 'api' && n === 1 && p >= .5; along(okSlip, [[-9, 3.2, 2], [-4, 3, 1.6], [.2, 4.7, 1.4]], (p - .54) / .34)
        fix.visible = job && (n === 1 || p > .6); fix.scale.setScalar(n ? 1.15 : 1.25 * pop((p - .6) * l.d / .6)); if (!n) fix.position.set(-8.4, 3.9, 1.6); else along(fix, [[-8.4, 3.9, 1.6], K[1], K[2], K[2], S[1], S[2]], (p - .04) / .84)
      }
      if (v === 'sum' && n < 2) { fest2.tick(t); sum.stove.tick(t, true); sum.chef.wave(t, n && p > .33 && p < .66 ? 1 : 0); const at = n ? Math.min(2, Math.floor(p * 3)) : -1; pads.forEach((o, i) => { size(o, n === 0 ? pop((p - i * .1) * l.d / .7) * (p > i * .1) : 1); o.parent.ring.visible = n === 0 || i === at }) }
    },
    overlay(l, lt, p, { pill, tag, head }) {
      const { v, n } = l
      if (v === 'shop') { head(['เปิดเว็บหนึ่งหน้า เกิดอะไรขึ้น?', 'สั่ง → ทำ → ยกมาให้', 'เปิดเว็บ = สั่งอาหาร'][n]); if (n) { const web = n === 2 && p > .35; tag(web ? 'คนสั่ง' : 'เรา', -7, 0, 2.6, HUE[0]); tag(web ? 'ร้านที่ทำให้' : 'ร้าน', 7.4, 0, 2.6, HUE[1]) } }
      if (v === 'who') { head(['browser = คนสั่ง', 'server = ร้านที่เปิดรอ'][n]); if (n) { tag('browser', -8, -.2, 3.8, HUE[0]); tag('server', 8.2, -.2, 3.8, HUE[3]) } }
      if (v === 'req' || v === 'code') { tag('browser', -8, -.2, 3.8, HUE[0]); tag('server', 8.2, -.2, 3.8, HUE[3]) }
      if (v === 'req') head(['request = ใบสั่ง', 'response = ของที่ส่งกลับ', 'HTTP = กติกาสั่งและตอบ'][n])
      if (v === 'code') { head(['200 = สำเร็จ', '404 = หาไม่เจอ', '500 = ฝั่ง server พัง'][n]); if (p > .62) pill(['ได้ของครบ', 'ร้านไม่มีเมนูนี้', 'เตาในครัวเสีย'][n], 640, 520, 32, [GREEN, GOLD, RED][n]) }
      if (v === 'front') { head(['frontend = หน้าร้าน', 'HTML = โครง', 'CSS = หน้าตา', 'JavaScript = กดแล้วขยับ'][n]); if (n) pill(['', 'มีครบ แต่ยังไม่สวย', 'ใส่สี ขนาด ระยะ', p > .55 ? 'ตะกร้า 0 → 1' : 'กด "สั่งเลย"'][n], 640, 566, 30, n === 3 && p > .55 ? GREEN : HUE[n % 3]) }
      if (v === 'back') { head(['backend = ครัวหลังร้าน', 'ตรวจก่อน แล้วค่อยหยิบของ', 'database = ห้องเก็บของ', 'ต้องผ่านครัวเสมอ'][n]); if (n !== 2) tag('backend', .5, 0, 4.2, GOLD); if (n === 1 || n === 3) { tag('frontend', -8.2, 0, 4.2, HUE[2]); tag('database', 9.2, 0, 4.2, HUE[0]) } if (n === 1 && p > .34 && p < .52) tag('ตรวจแล้ว ถูกต้อง', .3, 5, 1.7, GREEN, 26); if (n === 2 && p > .3) tag('ตาราง: แถวละ 1 เมนู', 3.6, .5, 3, HUE[0], 28); if (n === 3 && p > .3 && p < .55) tag('เข้าเองไม่ได้', -4, .9, 3.4, RED, 28) }
      if (v === 'api') { head(['API = ช่องส่งใบสั่ง', 'เขียนตามแบบที่ตกลงกัน'][n]); tag('frontend', -8.2, 0, 4.2, HUE[2]); tag('backend', .8, 0, 4.2, GOLD); if (n && p > .24 && p < .5) tag('ผิดแบบ ไม่รับ', -4, .9, 3.4, RED, 28); if (n && p > .86) tag('ถูกแบบ รับเลย', -4, .9, 3.4, GREEN, 28) }
      if (v === 'job') { head(['งานจริง: ระบบแจ้งซ่อม', 'หน้าเว็บ → API → backend → database'][n]); tag('frontend', -8.2, 0, 4.2, HUE[2]); tag('backend', .5, 0, 4.2, GOLD); tag('database', 9.2, 0, 4.2, HUE[0]); if (n && p > .9) tag('บันทึกแล้ว', 9.2, 1.4, 3, GREEN, 28) }
      if (v === 'sum') {
        if (n < 2) { head('สรุป'); [['frontend = หน้าร้าน', HUE[2]], ['backend = ครัว', GOLD], ['database = ห้องเก็บของ', HUE[0]]].forEach(([s, c], i) => { if (n) tag(s, (i - 1) * 7.6, 0, 4, c, 28) }); if (!n) pill('browser → request → server → response', 640, 545, 32, HUE[0]) }
        else { head(n === 2 ? '404 = เน็ตหลุด?' : 'คำตอบ: เน็ตไม่ได้หลุด'); tag('browser', -8, -.2, 3.8, HUE[0]); tag('server', 8.2, -.2, 3.8, HUE[3]); if (n === 3) pill('server ตอบได้ = ใบสั่งไปถึงแล้ว', 640, 520, 32, GREEN) }
      }
    },
  }
}
