// บท "ข้อมูลเดินทางยังไง": ย้ายบ้านด้วยตุ๊กตุ๊ก -> packet -> ใบปะหน้า -> ประตูหมู่บ้าน -> สมุดโทรศัพท์ (DNS)
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, along, book, cable, card, chedi, city, clamp, cross, cyl, desk, face, fair, gateway, grp, house, laptop, letter, mesh, mountains, neon, parcel, pc, person, pop, prang, rb, ride, routerBox, server, sign, size, skyLamps, street, tex, tuktuk } from '../lib.js'

const TONE = [HUE[0], HUE[1]], IP = '203.0.113.7' // เลขที่กันไว้ให้ใช้เป็นตัวอย่าง
/** กล่อง packet มีเลขลำดับ */
function numBox(p, n, c = '#D9914E') {
  const o = grp(p); mesh(rb(1.15, 1, 1), c, 0, .5, 0, o); mesh(rb(1.18, .1, 1.03, .02), neon(NEON.gold, 1.2), 0, .93, 0, o)
  face(.8, .72, tex(200, 180, (g, w, h) => { g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = '800 140px Kanit'; g.fillText(n, w / 2, h / 2 + 8) }), 0, .46, .51, o); return o
}
const WEBROWS = [['ชื่อเว็บ', 'เลขที่อยู่'], ['เว็บข่าว', '198.51.100.4'], ['เว็บเรา', IP], ['เว็บเกม', '192.0.2.15']]

export default function build(scene) {
  // ---- ย้ายบ้าน แล้วบ้านกลายเป็นคอม
  const mv = grp(scene); street(mv, -12)
  const ends = [-8, 8].map((x, i) => {
    const o = grp(mv, x), H = grp(o), C = grp(o), who = person(o, LOOK[i]); who.position.set(i ? -2.4 : 2.4, 0, 1.4); who.scale.setScalar(.9); who.rotation.y = i ? -.4 : .4
    house(H, HUE[i], i ? 'บ้านเพื่อน' : 'บ้านเรา', i ? NEON.gold : NEON.cyan); desk(C, i ? '#E2473A' : '#2B7BE0'); const l = laptop(C, i ? '😄' : '🙂', HUE[i]); l.position.y = .97; l.scale.setScalar(1.25); return { H, C, who }
  })
  const lane = grp(mv, 0, 0, 3.6); mesh(rb(19, .1, 2, .02), '#2C2440', 0, .05, 0, lane); for (let i = 0; i < 10; i++) mesh(rb(.9, .02, .12, .01), neon('#ffe08a', 1.2), -8.1 + i * 1.8, .11, 0, lane)
  const heap = grp(mv, 0, 0, 2.2); [[-1.8, 0], [-.6, 0], [.6, 0], [1.8, 0], [-1.2, 1], [0, 1], [1.2, 1], [-.6, 2], [.6, 2]].forEach(([x, y], i) => { const b = parcel(heap); b.position.set(x, y, (i % 2) * .15); b.scale.set(1.12, 1.24, 1.1); b.rotation.y = (i % 3 - 1) * .12 })
  { mesh(rb(1.7, 1.1, .2), '#3A3166', 0, 3.55, .1, heap); mesh(rb(1.45, .85, .05), neon('#7ac8ff', 1), 0, 3.55, .22, heap); mesh(cyl(.5, .7, .7), '#E2473A', -1.6, 2.35, .2, heap); mesh(rb(.9, .9, .7, .25), '#1F9E77', 1.7, 2.45, .1, heap) }
  const heapNo = cross(mv), tuks = [0, 1, 2].map(() => { const o = tuktuk(mv); o.scale.setScalar(.92); return o })
  const wire = cable(mv, [-6.4, 1.1, .6], [6.4, 1.1, .6]), clipCard = card(mv, '🎬', 'คลิป', HUE[2]), pk = [1, 2, 3, 4, 5, 6].map(n => numBox(mv, n))

  // ---- ทำไมต้องแบ่ง: ถนนเส้นเดียวกลางงานวัด
  const rd = grp(scene), fest = fair(rd, -12), me = pc(rd, 0, -7.6, -4, 0), sis = pc(rd, 1, -9, 3.4, 0), pal = pc(rd, 3, 9, 1, 0)
  const who3 = [[me, 0, -9.9, -3.8], [sis, 1, -11.3, 3.6], [pal, 3, 11.3, 1.2]].map(([, i, x, z]) => { const o = person(rd, LOOK[i]); o.position.set(x, 0, z); o.scale.setScalar(.85); o.rotation.y = x < 0 ? .4 : -.4; return o })
  mesh(rb(13, .12, 1.9, .02), '#2C2440', .9, .06, 1, rd); for (const z of [0, 2]) mesh(rb(13, .1, .08), neon(NEON.pink), .9, .1, z, rd)
  const feed = [cable(rd, [-6.4, .3, -3.2], [-5.4, .3, 1], NEON.cyan), cable(rd, [-7.6, .3, 3], [-5.4, .3, 1], NEON.gold)]
  const mix = Array.from({ length: 8 }, (_, i) => numBox(rd, Math.floor(i / 2) + 1, TONE[i % 2])), slotX = [4.6, 2.1, -.4, -2.9]
  const four = slotX.map((_, i) => numBox(rd, i + 1, TONE[0])), lost = cross(rd)

  // ---- ใบปะหน้า
  const lb = grp(scene); street(lb, -13)
  const big = grp(lb, 0, 0, .6); mesh(rb(8.4, 5, 3, .15), '#D9914E', 0, 2.5, 0, big); mesh(rb(8.46, .16, 3.06, .02), neon(NEON.pink, 1.2), 0, 4.75, 0, big)
  const half = [['คอมเรา', 'ผู้ส่ง', 'source', HUE[0]], ['เครื่องเว็บ', 'ผู้รับ', 'destination', HUE[1]]].map(([who, th, en, c], i) => {
    const y = 3.35 - i * 1.95, draw = w2 => tex(1160, 270, (g, w, h) => { g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 0, 530, h); g.fillStyle = '#fff'; g.font = '800 104px Kanit'; g.fillText(w2, 265, h / 2 + 6, 500); g.fillStyle = INK; g.font = '800 100px Kanit'; g.fillText(who, 845, h / 2 + 6) })
    const o = grp(big, 0, y, 1.52), a = face(7.7, 1.8, draw(th), 0, 0, 0, o), b = face(7.7, 1.8, draw(en), 0, 0, .01, o), f = grp(o); for (const s of [-1, 1]) { mesh(rb(7.9, .1, .1), neon(NEON.gold), 0, s * .92, 0, f); mesh(rb(.1, 1.9, .1), neon(NEON.gold), s * 3.9, 0, 0, f) } return { a, b, f }
  })
  const helpers = [-1, 1].map((s, i) => { const o = person(lb, LOOK[i + 1]); o.position.set(s * 6.2, 0, 1.6); o.rotation.y = -s * .4; return o })
  const lp = pc(lb, 0, -8, 0, -1), ls = server(lb); ls.position.set(8.2, 0, 0); const lw = cable(lb, [-6.4, .8, .8], [6.7, .8, .8]), go = letter(lb, 'จาก คอมเรา', 'ถึง เว็บ'), back = letter(lb, 'จาก เว็บ', 'ถึง คอมเรา')

  // ---- ออกจากหมู่บ้าน
  const gw = grp(scene); city(gw, -26); mountains(gw, 0, -17)
  for (const s of [-1, 1]) { const o = grp(gw, s * 7.8); mesh(rb(9.4, .5, 9, .1), s > 0 ? '#2F6B5E' : '#5B3F8C', 0, 0, 0, o); mesh(rb(9.5, .08, .08), neon(s > 0 ? NEON.green : NEON.pink), 0, .27, 4.5, o) }
  const gp = pc(gw, 0, -8.6, 0, -1); gp.position.y = .25; const gs = server(gw); gs.position.set(8.4, .25, 0); gs.scale.setScalar(.95)
  { const o = grp(gw, 0, 0, 1.6); mesh(rb(4.4, .5, 4.4, .1), '#7A4B2C', 0, 0, 0, o); mesh(rb(4.5, .08, .08), neon(NEON.gold), 0, .27, 2.2, o); routerBox(o).position.y = .25 }
  cable(gw, [-7.1, .6, .8], [-1.4, .6, 1.8], NEON.gold); cable(gw, [1.4, .6, 1.8], [7, .6, .8], NEON.gold)
  const gate = gateway(gw); gate.position.set(-3.7, .2, 1.6); gate.rotation.y = -.75; const gl = letter(gw, 'จาก คอมเรา', 'ถึง เว็บ')
  const OUT = [[-8.6, 3.7, 1.2], [-3.7, 2.1, 2.2], [0, 3.9, 3], [5.4, 3, 2.6]]

  // ---- สมุดโทรศัพท์ = DNS
  const dn = grp(scene); street(dn, -12); const dp = pc(dn, 0, -8.2, 0, -1), dw = server(dn); dw.position.set(8.4, 0, 0)
  const shop = house(dn, HUE[1], 'ร้านข้าว', NEON.gold); shop.position.set(8, 0, 0); const cook = person(dn, LOOK[3]); cook.position.set(5.2, 0, 1.6); const eater = person(dn, LOOK[0]); eater.position.set(-7, 0, 1); eater.scale.setScalar(1.25)
  const phone = grp(dn, -5.3, 2.3, 1.4); mesh(rb(.85, 1.6, .14), '#3A3166', 0, 0, 0, phone); mesh(rb(.7, 1.35, .04), neon('#9fe8ff', 1), 0, 0, .08, phone)
  const tel = book(dn, 'สมุดโทรศัพท์', '#1F9E77', NEON.green, [['ชื่อร้าน', 'เบอร์'], ['ร้านกาแฟ', '02-555-0101'], ['ร้านข้าว', '02-555-0102'], ['ร้านขนม', '02-555-0103']]), dns = book(dn, 'DNS', '#1767C4', NEON.cyan, WEBROWS)
  for (const b of [tel, dns]) b.position.set(0, 0, -.6)
  const named = card(dn, '🌐', 'เว็บเรา', HUE[0]), num = grp(dn); sign(num, IP, 4, .95, NEON.gold); const what = grp(dn); sign(what, 'เลข ?', 2.6, .95, NEON.pink); const dl = letter(dn, 'จาก คอมเรา', `ถึง ${IP}`)

  // ---- สมุดให้เลขผิด
  const bd = grp(scene); city(bd, -26); const lamps = skyLamps(bd, 0, -12, 12); { const a = prang(bd); a.position.set(-11, 0, -10); const b = chedi(bd); b.position.set(11, 0, -10) }
  const bp = pc(bd, 0, -9, 0, 0), bme = person(bd, LOOK[0]); bme.position.set(-6.7, 0, .4); const bs = server(bd, 'huggingface.co', 4.6); bs.position.set(9, 0, 0)
  const wrong = book(bd, 'สมุดเน็ตบ้าน', '#C4231B', NEON.red, [['ชื่อเว็บ', 'เลขที่อยู่'], ['เว็บข่าว', '???'], ['hugging..', 'ผิด ✗'], ['เว็บเกม', '???']]), right = book(bd, 'สมุดอีกเล่ม', '#0E7F48', NEON.green, [['ชื่อเว็บ', 'เลขที่อยู่'], ['เว็บข่าว', '✓'], ['hugging..', 'ถูก ✓'], ['เว็บเกม', '✓']])
  wrong.position.set(-2.5, 0, -2.2); right.position.set(3.1, 0, -2.2)
  const pit = grp(bd, 1, 0, 4); mesh(cyl(1.9, 2, .2), '#231845', 0, .1, 0, pit); mesh(cyl(2.03, 2.03, .06, 48), neon(NEON.red), 0, .1, 0, pit); const pitFace = face(1.9, 1.9, tex(200, 200, (g, w) => { g.fillStyle = '#ffb3a8'; g.font = '800 170px Kanit'; g.fillText('?', w / 2, w / 2 + 10) }), 0, .22, 0, pit); pitFace.rotation.x = -Math.PI / 2
  const ansBad = grp(bd); sign(ansBad, 'เลขผิด', 2.6, .9, NEON.red); const ansOk = grp(bd); sign(ansOk, 'เลขถูก', 2.6, .9, NEON.green); const bl = letter(bd, 'จาก คอมเรา', 'ถึง เว็บ'), bno = cross(bd)

  // ---- สรุป
  const sum = grp(scene), fest2 = fair(sum, -13), pads = [-7, 0, 7].map((x, i) => { const o = grp(sum, x); mesh(cyl(2.9, 3, .3), '#4B3A78', 0, .15, 0, o); o.ring = mesh(cyl(3.04, 3.04, .1, 48), neon([NEON.gold, NEON.pink, NEON.cyan][i]), 0, .22, 0, o); return grp(o, 0, .3) })
  { [[-1.3, 0], [0, 0], [1.3, 0]].forEach(([x], i) => numBox(pads[0], i + 1).position.set(x, 0, 0)); const l = letter(pads[0], 'จาก คอมเรา', 'ถึง เว็บ'); l.position.set(0, 1.95, 0); const g = gateway(pads[1]); g.rotation.y = -Math.PI / 2; g.position.z = .8; const r = routerBox(pads[1]); r.position.set(0, 0, -1); r.scale.setScalar(.75); book(pads[2], 'DNS', '#1767C4', NEON.cyan, WEBROWS).scale.setScalar(.95) }

  return {
    sets: { mv, rd, lb, gw, dn, bd, sum },
    ground: { rd: ['#4A2A52', 0], gw: ['#1C2A66', 1], sum: ['#4A2A52', 0], bd: ['#2A2A78', 0] },
    shot: l => ({
      move: ['mv', ...[[0, 4.6, 19.5, 0, 2.3, 0], [0, 4.6, 18, 0, 2.3, 0], [0, 5.6, 21, 0, 1.9, 0]][l.n % 3]], pkt: ['mv', ...(l.n ? [0, 4, 17.5, 0, 2, 0] : [0, 4.6, 19, 0, 2.3, 0])],
      why: ['rd', 0, 7.6, 21, 0, 1.6, 0], addr: ['lb', ...(l.n < 2 ? [0, 3.8, 16, 0, 2.6, 0] : [0, 4.8, 21, 0, 2.4, 0])], gw: ['gw', 0, 6, 21.5, 0, 2.1, 0], dns: ['dn', 0, 4.6, 20.5, 0, 2.4, 0], bad: ['bd', 0, 6.4, 21.5, 0, 2, 0],
      sum: l.n < 2 ? ['sum', 0, 5.2, 20.5, 0, 2.2, 0] : ['bd', 0, 6.4, 21.5, 0, 2, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'move' || v === 'pkt') {
        const life = v === 'move' && n > 0
        ends.forEach(({ H, C, who }, i) => { size(H, life ? 1 : 0); size(C, life ? 0 : 1); who.wave(t + i, v === 'move' && n === 1 ? 0 : i || n === 0 ? 1 : 0) })
        lane.visible = life; wire.visible = !life; heap.visible = life && n === 1; heap.rotation.z = Math.sin(lt * 5) * .025
        heapNo.visible = heap.visible && p > .55; heapNo.position.set(3.4, 3.4, 3.4); heapNo.scale.setScalar(pop((p - .55) * l.d / .6) * .8)
        tuks.forEach((o, i) => { const k = (p - .02) / .8 - i * .16; o.visible = life && n === 2; o.position.set(-7.6 + 14 * clamp(k * 1.25) - i * .6, .1, 3.6); o.wheels.forEach(w => { w.rotation.z = -k * 36 }) })
        const cutAt = v === 'pkt' && n === 0; size(clipCard, v === 'move' && n === 0 ? 1.7 * pop(lt / .8) : cutAt && p < .5 ? 1.7 * (1 - clamp((p - .42) / .08)) : 0); clipCard.position.set(0, 3.3 + Math.sin(t * 2) * .12, 1.6)
        pk.forEach((o, i) => { if (v === 'move') { o.visible = false; return } const k = (t * .13 + (5 - i) / 6) % 1; if (cutAt) { size(o, pop((p - .47 - i * .025) * l.d / .6)); o.position.set((2.5 - i) * 1.75, 1.9, 1.6) } else { size(o, Math.min(1, k * 9, (1 - k) * 9)); o.position.copy(wire.at(1 - k)); o.position.x *= -1; o.position.y += .12 } })
      }
      if (v === 'why') {
        fest.tick(t); const one = n === 1; sis.visible = who3[1].visible = !one; feed[1].grow(one ? 0 : 1); who3.forEach((o, i) => o.wave(t + i, one ? (i === 2 && p > .8 ? 1 : 0) : 1))
        mix.forEach((o, i) => { const k = (t * .09 + (8 - i) / 8) % 1, q = i % 2 ? [-7.8, .1, 3] : [-6.6, .1, -3.2]; o.visible = !one; ride(o, [q, [-5.2, .15, 1], [7, .15, 1]], k); o.scale.setScalar(Math.max(.001, .95 * Math.min(1, k * 14, (1 - k) * 14))) })
        four.forEach((o, i) => { const re = i === 2, gone = re && p > .3, again = p > .55; o.visible = one && (!gone || again); if (re && again) along(o, [[-7.2, 2.8, -2.6], [-3.5, 3.2, 1.4], [slotX[2], .15, 1]], (p - .55) / .28); else o.position.set(slotX[i], .15, 1); o.scale.setScalar(1.25) })
        lost.visible = one && p > .3 && p < .78; lost.position.set(slotX[2], .95, 1.2); lost.scale.setScalar(pop((p - .3) * l.d / .6) * .65)
      }
      if (v === 'addr') {
        const move = n === 2; big.visible = !move; helpers.forEach((o, i) => { o.visible = !move; o.wave(t + i, 1) }); half.forEach(({ a, b, f }, i) => { const on = n === 1 ? (i ? p > .5 : p <= .5) : n === 0 && (i ? p > .7 : p > .4 && p <= .7); f.visible = on; b.visible = n === 1 && (i === 0 || p > .5); a.visible = !b.visible })
        lp.visible = ls.visible = lw.visible = move; lp.who.wave(t, p > .85 ? 1 : 0); go.visible = move && p < .48; back.visible = move && p >= .52
        const A = [-7.4, 3.9, 1.6], B = [6.2, 3.2, 1.8], M = [0, 4.2, 2.4]; along(go, [A, M, B], (p - .04) / .4); along(back, [B, M, A], (p - .54) / .38)
      }
      if (v === 'gw') { gp.who.wave(t, 0); if (n) along(gl, OUT.slice(1), (p - .06) / .78); else along(gl, OUT.slice(0, 2), (p - .3) / .5); gate.scale.setScalar(n ? 1 : 1 + .07 * Math.max(0, Math.sin(t * 5)) * (p > .5)) }
      if (v === 'dns') {
        const life = n === 1; dp.visible = dw.visible = !life; shop.visible = cook.visible = eater.visible = phone.visible = life; cook.wave(t, 1); eater.wave(t, 0); dp.who.wave(t, n === 3 && p > .8 ? 1 : 0)
        size(tel, life ? 1.25 * pop(lt / .8) : 0); size(dns, n === 2 ? 1.25 * pop(lt / .8) : n === 3 ? 1.25 : 0); phone.rotation.z = Math.sin(t * 3) * .06
        named.visible = n === 0 || (n === 2 && p < .5); if (n === 0) { named.position.set(-3.6, 3.6, 1.4); named.scale.setScalar(1.35 * pop(lt / .8)) } else { named.scale.setScalar(1); along(named, [[-7.6, 3.8, 1.5], [-3, 3.6, 2.2], [-1, 2.4, 2]], (p - .1) / .36) }
        what.visible = n === 0 && p > .4; what.position.set(3.6, 3.6, 1.4); what.scale.setScalar(pop((p - .4) * l.d / .6)); num.visible = n === 2 && p > .54; along(num, [[.4, 1.2, 3], [-3.6, 2.4, 3.2], [-7, 4, 1.8]], (p - .56) / .32)
        dl.visible = n === 3; along(dl, [[-7.2, 3.9, 1.6], [0, 2.4, 4.2], [6, 3.2, 2]], (p - .28) / .55); dl.scale.setScalar(1.1)
      }
      if (v === 'bad' || (v === 'sum' && n > 1)) {
        const q = v === 'sum', ok = q ? n === 3 : n === 2, first = !q && n === 0; lamps(t); size(wrong, first ? 0 : ok ? .85 : !q ? 1.12 * pop(lt / .8) : 1.12); size(right, ok ? 1.12 * pop(lt / .8) : 0); pit.visible = !first
        bme.wave(t, ok && p > .8 ? 1 : 0); bno.visible = first && p > .5 || !ok && !first && (q || p > .82); bno.position.set(first ? 1 : 1, first ? 2.6 : 1.7, first ? 2 : 5); bno.scale.setScalar((first ? pop((p - .5) * l.d / .6) : q ? 1 : pop((p - .82) * l.d / .5)) * .75)
        ansBad.visible = !ok && !first && !q && p > .15 && p < .5; along(ansBad, [[-2.5, 2.4, 0], [-5, 3.8, 1.6], [-8.4, 3.9, 1.6]], (p - .18) / .28)
        ansOk.visible = ok && p > .15 && p < .5; along(ansOk, [[3.1, 2.4, 0], [-2, 4.2, 2], [-8.4, 3.9, 1.6]], (p - .18) / .28)
        const A = [-8, 3.8, 1.8]; bl.visible = first || q && !ok || p >= .5
        if (first) along(bl, [A, [-1.4, 2.6, 2.4]], (p - .1) / .4); else if (ok) along(bl, [A, [0, 2.4, 4.6], [6.8, 3.2, 2.4]], (p - .52) / .34); else along(bl, [A, [-3.5, 2.8, 4.2], [1, 1.1, 4]], q ? 1 : (p - .52) / .3)
      }
      if (v === 'sum' && n < 2) { fest2.tick(t); [1, n ? pop(lt / .8) : 0, n ? pop((p - .5) * l.d / .7) : 0].forEach((k, i) => { size(pads[i], k); pads[i].parent.ring.visible = n === 0 ? i === 0 : i === (p < .5 ? 1 : 2) }) }
    },
    overlay(l, lt, p, { pill, tag, head }) {
      const { v, n } = l
      if (v === 'move') { head(['ไฟล์ใหญ่ ๆ ส่งยังไง?', 'ขนทีเดียวทั้งห้อง ไม่ไหว', 'แบ่งใส่กล่อง ทยอยส่ง'][n]); if (!n) { tag('คอมเรา', -8, 0, 2.6, HUE[0]); tag('คอมเพื่อน', 8, 0, 2.6, HUE[1]) } }
      if (v === 'pkt') { head(['แบ่งไฟล์เป็นกล่องเล็ก ๆ', 'packet = กล่องข้อมูลเล็ก ๆ'][n]); tag('คอมเรา', -8, 0, 2.6, HUE[0]); tag('คอมเพื่อน', 8, 0, 2.6, HUE[1]); if (n) pill('packet', 640, 215, 44, HUE[2]) }
      if (v === 'why') { head(['ข้อ 1: ใช้ถนนร่วมกันได้', 'ข้อ 2: หายกล่องไหน ส่งใหม่กล่องนั้น'][n]); tag('คอมเรา', -7.6, 3.2, -4, HUE[0], 26); if (!n) tag('คอมน้อง', -9, -.3, 5, HUE[1], 26); tag('ปลายทาง', 9, -.3, 2.8, HUE[3], 26); if (n) { if (p > .3 && p < .55) tag('กล่อง 3 หาย', slotX[2], 2.6, 1, RED, 28); if (p > .84) tag('ครบแล้ว', slotX[2], 2.6, 1, GREEN, 28) } }
      if (v === 'addr') { head(['ใบปะหน้า มีที่อยู่ 2 อย่าง', 'source และ destination', 'ส่งไปถูก แล้วตอบกลับถูก'][n]); if (n === 1) pill(p > .5 ? 'destination = ที่อยู่ผู้รับ' : 'source = ที่อยู่ผู้ส่ง', 640, 558, 32, HUE[p > .5 ? 1 : 0]); if (n === 2) { tag('คอมเรา', -8, 0, 2.4, HUE[0]); pill(p < .5 ? 'ส่งไป: ดูที่อยู่ผู้รับ' : 'ตอบกลับ: ดูที่อยู่ผู้ส่ง', 640, 545, 30, p < .5 ? HUE[1] : HUE[0]) } }
      if (v === 'gw') { head(['Gateway = ประตูออกหมู่บ้าน', 'ที่อยู่ผู้รับ ไม่เปลี่ยน'][n]); tag('หมู่บ้านเรา', -7.8, -.2, 5, HUE[2], 28); tag('นอกหมู่บ้าน', 7.8, -.2, 5, HUE[3], 28); tag('Gateway', -3.7, 5, 1.6, RED, 28); if (n) pill('ถึง = เครื่องเว็บ ตลอดทาง', 640, 545, 28, GREEN) }
      if (v === 'dns') { head(['รู้ชื่อเว็บ แต่ไม่รู้เลขที่อยู่', 'รู้ชื่อร้าน แต่ไม่รู้เบอร์', 'DNS = สมุดโทรศัพท์ของคอม', 'ได้เลขแล้ว ส่งกล่องได้'][n]); if (n !== 1) tag('คอมเรา', -8.2, 0, 2.4, HUE[0]); if (!n) tag('IP address = เลขที่อยู่', 3.6, 2, 1.6, HUE[1], 28) }
      if (v === 'bad') { head(['เรื่องจริง: เปิดเว็บไม่ได้', 'สมุดให้เลขผิด', 'ถามสมุดอีกเล่ม เปิดได้'][n]); tag('คอมเรา', -9, 0, 2.4, HUE[0]); if (n === 1 && p > .82) tag('ผิดที่', 1, .1, 6, RED); if (n === 2 && p > .86) tag('เปิดได้แล้ว', 9, 0, 2.6, GREEN) }
      if (v === 'sum') {
        if (n < 2) { head('สรุป'); [['packet + ที่อยู่', HUE[1]], ['Gateway = ประตูออก', RED], ['DNS = สมุดโทรศัพท์', HUE[0]]].forEach(([s, c], i) => { if (i === 0 || n && (i === 1 || p > .5)) tag(s, (i - 1) * 7, 0, 3.8, c, 28) }) }
        else { head(n === 2 ? 'DNS ให้เลขผิด = เว็บเสีย?' : 'คำตอบ: เว็บไม่ได้เสีย'); if (n === 3) tag('เว็บยังดีอยู่', 9, 0, 2.6, GREEN) }
      }
    },
  }
}
