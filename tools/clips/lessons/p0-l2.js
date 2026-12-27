// บท "อุปกรณ์มีอะไรบ้าง" ในหมู่บ้านไทยยามค่ำ: บ้าน=เครื่อง ถนน=สาย ไปรษณีย์ในหมู่บ้าน=Switch ไปรษณีย์กลาง=Router
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, THREE, along, awning, bead, cable, card, city, clamp, cross, cyl, desk, ease, face, fair, grp, house, laptop, mesh, mountains, neon, parcel, pc, person, pop, rb, routerBox, sign, size, sph, street, switchBox, tex, tuktuk } from '../lib.js'

const arc = r => new THREE.TorusGeometry(r, .1, 8, 30, 1.4)
/** ที่ทำการไปรษณีย์: ตึกแดงมีตู้จดหมาย */
function post(p, name, glow) {
  const o = grp(p); mesh(rb(5, 2.6, 2.6), '#C4231B', 0, 1.3, 0, o); mesh(rb(5.3, .25, 2.9), CREAM, 0, 2.7, 0, o)
  face(3.8, 1.3, tex(570, 195, (g, w, h) => { g.fillStyle = '#ffd98a'; g.fillRect(0, 0, w, h); g.font = '110px "Segoe UI Emoji"'; ['📦', '✉️', '📦', '✉️'].forEach((s, i) => g.fillText(s, 80 + i * 137, h / 2 + 6)) }), 0, 1, 1.31, o)
  awning(o, 5, '#E2473A', 0, 2, 1.7); sign(o, name, 4.6, 1, glow, 0, 3.4, .6)
  mesh(rb(.7, 1.1, .6), '#E2473A', 3.1, .55, .9, o); mesh(rb(.45, .1, .05), INK, 3.1, .85, 1.21, o); return o
}
export default function build(scene) {
  // ---- หมู่บ้าน: บ้านสามหลัง แล้วกลายเป็นคอม โน้ตบุ๊ก มือถือ
  const vil = grp(scene); street(vil, -12)
  const homes = [-7, 0, 7].map((x, i) => {
    const o = grp(vil, x), H = grp(o), C = grp(o), who = person(o, LOOK[i]); who.position.set(2.3, 0, 2.2); who.scale.setScalar(.85); who.rotation.y = -.3
    house(H, HUE[i], `บ้าน ${i + 1}`, [NEON.cyan, NEON.gold, NEON.pink][i])
    if (i < 2) desk(C, ['#2B7BE0', '#E2473A'][i])
    if (!i) { mesh(rb(2.5, 1.6, .16), '#3A3166', -.35, 2.1, -.2, C); face(2.3, 1.4, tex(460, 280, (g, w, h) => { g.fillStyle = '#dff5ff'; g.fillRect(0, 0, w, h); g.font = '150px "Segoe UI Emoji"'; g.fillText('🙂', w / 2, h / 2 + 8) }), -.35, 2.1, -.11, C); mesh(rb(.2, .5, .2), '#3A3166', -.35, 1.15, -.25, C); mesh(rb(1.1, .08, .7), '#3A3166', -.35, 1, -.2, C); mesh(rb(.7, 1.5, 1.2), '#3A3166', 1.15, 1.7, -.1, C); mesh(rb(.45, .06, .04), neon(NEON.cyan), 1.15, 2.1, .52, C) }
    if (i === 1) { const l = laptop(C, '😎', HUE[1]); l.position.y = .97; l.scale.setScalar(1.15) }
    if (i === 2) { mesh(rb(1.75, 3.2, .2, .18), '#3A3166', 0, 1.7, 0, C); face(1.55, 2.95, tex(310, 590, (g, w, h) => { g.fillStyle = '#dff5ff'; g.fillRect(0, 0, w, h); g.fillStyle = HUE[2]; g.fillRect(0, 0, w, 80); g.font = '190px "Segoe UI Emoji"'; g.fillText('😄', w / 2, h / 2 + 30) }), 0, 1.7, .11, C); mesh(rb(2.2, .2, 1.4), CREAM, 0, .1, 0, C) }
    return { H, C, who }
  })
  const gift = parcel(vil)

  // ---- ถนน = สาย: สายแลน (ไฟฟ้า) สายไฟเบอร์ (แสง) ไวไฟ (คลื่น)
  const way = grp(scene); street(way, -12)
  pc(way, 0, -7, 0, -1); pc(way, 1, 7, 0, 1)
  const lane = grp(way, 0, 0, 3); mesh(rb(15, .1, 1.9, .02), '#2C2440', 0, .05, 0, lane); for (let i = 0; i < 8; i++) mesh(rb(.9, .02, .12, .01), neon('#ffe08a', 1.2), -6.3 + i * 1.8, .11, 0, lane); const tuk = tuktuk(way); tuk.scale.setScalar(.85)
  const copper = cable(way, [-5.6, .75, .9], [5.6, .75, .9], NEON.gold, .13), fiber = cable(way, [-5.6, 2.3, .2], [5.6, 2.3, .2], NEON.cyan, .08)
  const volts = [0, 1, 2].map(() => bead(way, .22)), light = [0, 1, 2, 3, 4].map(() => mesh(rb(.9, .16, .16, .08), neon('#e8fdff', 3), 0, 0, 0, way))
  const waves = [-1, 1].flatMap(s => [0, 1, 2].map(i => { const r = 1 + i * .75, m = mesh(arc(r), neon(s < 0 ? NEON.cyan : NEON.pink, 1.8), s * 5.4, 2.6, .4, way); m.rotation.z = s < 0 ? -.7 : Math.PI - .7; m.i = i; return m }))

  // ---- ต่อเรียงแถว
  const row = grp(scene); street(row, -12); const rx = [-9, -3, 3, 9], rp = rx.map((x, i) => pc(row, i, x, 0, 0))
  const men = rx.map((x, i) => { const o = person(row, LOOK[i]); o.position.set(x + (i < 2 ? -1.5 : 1.5) * .3, 0, 2.3); o.scale.setScalar(.75); return o })
  const rc = [0, 1, 2].map(i => cable(row, [rx[i] + 1.4, 1.1, .4], [rx[i + 1] - 1.4, 1.1, .4])), rcut = cross(row), rb1 = [bead(row), bead(row), bead(row)]
  rcut.position.set(0, 1.4, 1)
  const jack = grp(row, 0, 3.7, 1); mesh(rb(3.2, 2.5, .3), '#3A3166', 0, 0, 0, jack); mesh(rb(3.3, .08, .34), neon(NEON.gold), 0, 1.25, 0, jack); mesh(rb(1.5, 1.2, .1), CREAM, 0, .1, .16, jack); mesh(rb(1.15, .8, .1), INK, 0, .05, .2, jack); for (let i = 0; i < 6; i++) mesh(rb(.08, .25, .04, .01), neon(NEON.gold, 1.4), -.38 + i * .15, .32, .26, jack)

  // ---- Switch กลางหมู่บ้าน
  const star = grp(scene); street(star, -13); const sp = [[-8, 0], [-5, -4], [5, -4], [8, 0]], spc = sp.map(([x, z], i) => pc(star, i, x, z, x < 0 ? -1 : 1)), office = post(star, 'ไปรษณีย์หมู่บ้าน', NEON.green), sw = switchBox(star)
  sw.position.set(0, .05, 2.4); office.position.set(0, 0, 1.4)
  const hub = [[-1.6, .5, 2.4], [-.8, .5, 1.7], [.8, .5, 1.7], [1.6, .5, 2.4]], out = [[-6.5, .7, .6], [-4.3, .7, -3], [4.3, .7, -3], [6.5, .7, .6]]
  const sc = hub.map((a, i) => cable(star, out[i], a)), sx = cross(star), mail = card(star, '📦', 'ถึงคอม 4', HUE[1]), sb = hub.map(() => bead(star)); sx.position.set(4.6, 1, 1.6); sx.scale.setScalar(.7)

  // ---- สองหมู่บ้าน + Router (ใช้ทั้งช่วง Router และ Gateway)
  const two = grp(scene); city(two, -26); mountains(two, 0, -17)
  const plots = [-1, 1].map((s, i) => { const o = grp(two, s * 7.8); mesh(rb(9.4, .5, 9, .1), i ? '#2F6B5E' : '#5B3F8C', 0, 0, 0, o); mesh(rb(9.5, .08, .08), neon(i ? NEON.green : NEON.pink), 0, .27, 4.5, o); return o })
  const tp = [[-10.2, -1.6], [-6, -1.6], [6, -1.6], [10.2, -1.6]].map(([x, z], i) => { const o = pc(two, i, x, z, 0); o.position.y = .25; o.scale.setScalar(.95); const w = person(two, LOOK[i]); w.position.set(x + (i % 2 ? -1 : 1) * 2.1, .25, z - .4); w.scale.setScalar(.7); return Object.assign(o, { w }) })
  const ts = [-7.8, 7.8].map((x, i) => { const o = switchBox(two, `Switch ${i ? 'บี' : 'เอ'}`); o.position.set(x, .25, 2); o.scale.setScalar(.85); return o })
  for (const [i, s] of [[0, 0], [1, 0], [2, 1], [3, 1]]) cable(two, [tp[i].position.x, .8, -.7], [ts[s].position.x + (i % 2 ? .6 : -.6), .7, 1.4])
  const rt = grp(two, 0, 0, 1.6); mesh(rb(4.4, .5, 4.4, .1), '#7A4B2C', 0, 0, 0, rt); mesh(rb(4.5, .08, .08), neon(NEON.gold), 0, .27, 2.2, rt); const rbox = routerBox(rt); rbox.position.y = .25; const tc = [cable(two, [-6.4, .6, 2.2], [-1.4, .6, 1.8], NEON.gold), cable(two, [1.4, .6, 1.8], [6.4, .6, 2.2], NEON.gold)]
  const send = card(two, '📦', 'ถึงคอม 3', HUE[2]), stop = cross(two); stop.position.set(-1.4, 2, 2.6)
  const TO = [[-10.2, 3.4, 0], [-7.8, 3, 2.4], [0, 3.8, 2.6], [7.8, 3, 2.4], [6, 3.4, 0]]
  const gate = grp(two, -3.2, .2, 2.1); gate.rotation.y = -.95; for (const z of [-1.5, 1.5]) mesh(cyl(.2, .24, 3.4), '#F2B02E', 0, 1.7, z, gate); mesh(rb(.5, .45, 3.9), '#C4231B', 0, 3.4, 0, gate); mesh(rb(.3, .3, 3.2), neon(NEON.gold), 0, 3.85, 0, gate)
  const plates = tp.map((_, i) => { const o = grp(two); sign(o, ['192.168.1.10', '192.168.1.11', '192.168.2.10', '192.168.2.11'][i], 3.7, .8, [NEON.pink, NEON.pink, NEON.green, NEON.green][i], 0, 0, 0); o.position.set(tp[i].position.x, 3.55, -1.6); return o })

  // ---- กล่องเน็ตที่บ้าน
  const box = grp(scene); street(box, -13); mesh(rb(17, .6, 5, .15), '#8A5633', 0, .3, 0, box); mesh(rb(17.1, .08, .08), neon(NEON.gold), 0, .58, 2.5, box)
  const bx = grp(box, 0, .6, 0); mesh(rb(5.4, 1.5, 2.6, .3), CREAM, 0, .75, 0, bx); for (const s of [-1, 1]) { const a = mesh(rb(.22, 2.6, .22), '#3A3166', s * 2.3, 2.5, -.8, bx); a.rotation.z = -s * .18 } for (let i = 0; i < 4; i++) mesh(sph(.08), neon([NEON.green, NEON.green, NEON.gold, NEON.cyan][i], 3), -1.8 + i * .4, 1.15, 1.32, bx)
  sign(bx, 'กล่องเน็ต', 2.6, .75, NEON.pink, .95, .75, 1.32)
  const inner = [switchBox(box), grp(box), routerBox(box)]; inner[1].position.y = .6; { const w = inner[1]; mesh(cyl(1.4, 1.5, .5), '#1767C4', 0, .25, 0, w); mesh(cyl(1.53, 1.53, .08), neon(NEON.cyan), 0, .05, 0, w); mesh(sph(.24), neon(NEON.cyan, 2.4), 0, .9, 0, w); for (let i = 0; i < 3; i++) mesh(arc(.6 + i * .5), neon(NEON.cyan, 1.8), 0, .9, 0, w).rotation.z = Math.PI / 2 - .75 }

  // ---- สรุป + ถามตอบ
  const sum = grp(scene), fest = fair(sum, -13), pads = [-5, 5].map((x, i) => { const o = grp(sum, x); mesh(cyl(3.4, 3.5, .3), '#4B3A78', 0, .15, 0, o); o.ring = mesh(cyl(3.54, 3.54, .1, 48), neon(i ? NEON.gold : NEON.green), 0, .22, 0, o); return grp(o, 0, .3) })
  { const b = switchBox(pads[0]); b.position.set(0, 0, 1.7); b.scale.setScalar(.75) } routerBox(pads[1]).position.set(0, 0, .8)
  for (const s of [-1, 1]) { const l = laptop(pads[0], s < 0 ? '🙂' : '😄', HUE[s < 0 ? 0 : 2]); l.position.set(s * 2, 0, -.6); l.scale.setScalar(.85); cable(pads[0], [s * 1.8, .2, .1], [s * .9, .4, 1.2]); const h = house(pads[1], s < 0 ? HUE[0] : HUE[2], s < 0 ? 'เอ' : 'บี', s < 0 ? NEON.pink : NEON.green); h.position.set(s * 2.1, 0, -1.4); h.scale.setScalar(.6) }

  const quiz = grp(scene); street(quiz, -13); const qp = [pc(quiz, 0, -7, 0, -1), pc(quiz, 2, 7, 0, 1)], qs = switchBox(quiz); qs.position.set(0, 0, 1.6); const qc = [cable(quiz, [-5.5, .7, .5], [-1.7, .5, 1.6]), cable(quiz, [1.7, .5, 1.6], [5.5, .7, .5])], qr = routerBox(quiz), qx = cross(quiz), qb = card(quiz, '📁', 'ไฟล์', HUE[0]); qr.position.set(3, 0, -4.4); cable(quiz, [2.4, .5, -3], [.6, .5, .7], NEON.red, .06); qx.position.set(3, .9, -2.7)

  const wide = [0, 5.2, 21, 0, 2.2, 0]
  return {
    sets: { vil, way, row, star, two, box, sum, quiz },
    ground: { two: ['#1C2A66', 1], sum: ['#4A2A52', 0] },
    shot: l => ({
      house: ['vil', ...(l.n === 1 ? [0, 4.6, 19.5, 0, 2.1, 0] : wide)], road: ['way', 0, 4.6, 19.5, 0, 2.1, 0], chain: ['row', ...(l.n ? [0, 4.6, 18, 0, 2.6, 0] : [0, 5, 21.5, 0, 2.1, 0])],
      sw: ['star', ...(l.n === 1 ? [0, 6, 20, 0, 1.9, 0] : [0, 7.4, 20, 0, 1.2, 0])], rt: ['two', 0, 7, 22.5, 0, 1.9, 0], gw: ['two', ...[[0, 6.4, 21.5, 0, 1.9, 0], [-3.2, 5.6, 16, -3.2, 1.9, 0], [-1.6, 5, 14.5, -1.6, 1.9, 0]][l.n % 3]],
      box: ['box', 0, 4.8, 18.5, 0, 2.3, 0], sum: l.n < 2 ? ['sum', 0, 5.2, 18.5, 0, 2.1, 0] : ['quiz', 0, 6.4, 19.5, 0, 1.6, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'house') {
        homes.forEach(({ H, C, who }, i) => { const k = n < 2 ? 0 : (lt - .5 - i * .55) / .8; size(H, 1 - clamp(k * 2)); size(C, k > .5 ? pop((k - .5) * 2) : 0); who.wave(t + i, n === 1 ? (i === (p < .55 ? 0 : 2) ? 1 : 0) : 1) })
        gift.visible = n === 1; along(gift, [[-3.6, 0, 3.4], [0, 1.8, 4], [5.6, 0, 3.4]], (p - .2) / .6)
      }
      if (v === 'road') {
        lane.visible = tuk.visible = n === 0; tuk.position.set(-6 + 12 * ease((p - .05) / .8), .1, 3); tuk.wheels.forEach(w => { w.rotation.z = -p * 32 })
        copper.grow(n === 2 ? 0 : n ? 1 : ease((p - .45) / .4)); fiber.grow(n === 1 ? ease((p - .38) / .15) : 0)
        volts.forEach((o, i) => { o.visible = n === 1; const k = (t * .28 + i / 3) % 1; o.position.copy(copper.at(k)); o.position.y += Math.sin(k * 40) * .12 })
        light.forEach((o, i) => { o.visible = n === 1 && p > .55; o.position.copy(fiber.at((t * .9 + i / 5) % 1)) })
        waves.forEach(m => { m.visible = n === 2 && (t * 2.2 - m.i + 9) % 3 < 2 })
      }
      if (v === 'chain') {
        const cut = !n && p > .36; rc.forEach((c, i) => c.grow(i === 1 && cut ? .33 : 1)); rcut.visible = cut; if (cut) rcut.scale.setScalar(pop((p - .36) * l.d / .6) * (n ? .001 : 1))
        rb1.forEach((b, i) => { b.visible = !(i === 1 && cut); b.position.copy(rc[i].at((t * .5 + i * .3) % 1)) }); men.forEach((m, i) => m.wave(t + i, cut && (i === 1 || i === 2) ? 1 : 0)); size(jack, n ? pop(lt / .8) : 0)
      }
      if (v === 'sw') {
        const k = n === 1 ? pop(lt / .8) : 0; size(office, k); office.position.z = -.6; const cut = n === 2 && p > .15
        sc.forEach((c, i) => c.grow(n === 0 ? ease((lt - .3 - i * .35) / .7) : cut && i === 3 ? .4 : 1)); sx.visible = cut; if (cut) sx.scale.setScalar(.7 * pop((p - .15) * l.d / .6))
        spc.forEach((o, i) => o.who.wave(t + i, n === 2 ? (i < 3 ? 1 : 0) : n === 1 && (i === 0 && p < .4 || i === 3 && p > .8) ? 1 : 0))
        sb.forEach((b, i) => { b.visible = n === 2 && !(cut && i === 3); b.position.copy(sc[i].at((t * .5 + i * .25) % 1)) })
        mail.visible = n === 1 && p > .1; along(mail, [[-8, 3.4, .8], [0, 2.9, 4], [8, 3.4, .8]], (p - .3) / .6)
      }
      if (v === 'rt' || v === 'gw') {
        const open = v === 'gw' || n > 0; size(rt, v === 'rt' && n === 1 ? pop(lt / .8) : open ? 1 : 0); tc.forEach(c => c.grow(v === 'rt' && n === 1 ? ease((lt - .8) / 1) : open ? 1 : 0))
        gate.visible = v === 'gw' && n > 0; if (gate.visible) gate.scale.setScalar(n === 1 ? pop((lt - .8) / .8) : 1)
        plates.forEach(o => { o.visible = v === 'gw' && n === 0 }); tp.forEach((o, i) => o.w.wave(t + i, v === 'rt' && n === 2 && (i === 0 && p < .3 || i === 2 && p > .85) ? 1 : 0))
        send.visible = (v === 'rt' && n !== 1) || v === 'gw'; stop.visible = v === 'rt' && n === 0 && p > .55; if (stop.visible) stop.scale.setScalar(pop((p - .55) * l.d / .6))
        if (v === 'rt') along(send, n ? TO : [TO[0], TO[1], [-3.6, 2.8, 2.6]], n ? (p - .08) / .8 : p / .55)
        else if (n === 0) send.visible = false
        else along(send, [TO[0], TO[1], [-4.2, 2.4, 3.2]], n === 1 ? (p - .1) / .7 : 1)
      }
      if (v === 'box') {
        bx.scale.setScalar(1); bx.position.y = .6 + (n ? 2.75 : 0) * ease(lt / .9); inner.forEach((o, i) => { size(o, n ? pop((p - [.05, .4, .58][i]) * l.d / .7) * .95 : 0); o.position.set((i - 1) * 5.6, .6, .7) }); bx.rotation.y = n ? 0 : Math.sin(t * .8) * .18
      }
      if (v === 'sum' && n < 2) { fest.tick(t); pads.forEach((o, i) => { o.parent.ring.visible = i === n; size(o, i < n || i === 0 ? 1 : i === n ? pop(lt / .8) : .001) }) }
      if (v === 'sum' && n > 1) { qx.scale.setScalar(.8); qb.visible = n === 3; along(qb, [[-7, 3.5, 1.4], [0, 2.9, 3], [7, 3.5, 1.4]], (p - .08) / .75); qp.forEach((o, i) => o.who.wave(t + i, n === 3 ? 1 : 0)); qc.forEach(c => c.grow(1)) }
    },
    overlay(l, lt, p, { text, pill, tag, head }) {
      const { v, n } = l
      if (v === 'house') { head(['ต้องมีอุปกรณ์อะไรบ้าง?', 'บ้าน = คนส่ง และคนรับ', 'End device = เครื่องของเรา'][n]); if (n === 2) ['คอม', 'โน้ตบุ๊ก', 'มือถือ'].forEach((s, i) => { if (lt > 1.1 + i * .55) tag(s, (i - 1) * 7, 0, 2.4, HUE[i]) }) }
      if (v === 'road') { head(['ถนน = สาย (cable)', 'สายมี 2 แบบ', 'ไวไฟ = ถนนที่มองไม่เห็น'][n]); if (n === 1) { tag('สายแลน = ไฟฟ้า', 0, -.2, 1.6, HUE[1], 28); if (p > .42) tag('สายไฟเบอร์ = แสง ไปได้ไกลกว่า', 0, 3.4, .2, HUE[0], 28) } }
      if (v === 'chain') { head(['ต่อเรียงแถว: ขาดทีเดียว แยกสองฝั่ง', 'คอมมีช่องเสียบสายช่องเดียว'][n]); rx.forEach((x, i) => tag(`คอม ${i + 1}`, x, -.5, 2.6, HUE[i], 26)); if (n) tag('มีแค่ช่องเดียว', 0, 2.75, 1.2, RED, 26) }
      if (v === 'sw') { head(['Switch = กล่องตรงกลาง', 'Switch = ไปรษณีย์ในหมู่บ้าน', 'สายขาด หลุดแค่เครื่องเดียว'][n]); sp.forEach(([x, z], i) => tag(`คอม ${i + 1}`, x, i % 3 ? 3.1 : -.2, z + (i % 3 ? 0 : 1.6), i === 3 && n === 2 && p > .15 ? RED : HUE[i], 26)) }
      if (v === 'rt' || v === 'gw') {
        head(v === 'rt' ? ['Switch ส่งข้ามหมู่บ้านไม่ได้', 'Router = ไปรษณีย์กลาง', 'Router ส่งข้ามหมู่บ้าน'][n] : ['IP address = เลขที่อยู่ของเครื่อง', 'Gateway = ประตูออกหมู่บ้าน', 'Gateway = Router ฝั่งเรา'][n])
        if (v === 'rt') { tag('หมู่บ้านเอ', -7.8, -.2, 5, HUE[2], 28); tag('หมู่บ้านบี', 7.8, -.2, 5, HUE[3], 28); tp.forEach((o, i) => tag(`คอม ${i + 1}`, o.position.x, 3.1, -1.6, HUE[i], 24)) }
        else { tag('หมู่บ้านเอ', -7.8, -.2, 5, HUE[2], 28); if (n && (n > 1 || lt > 1.2)) tag('Gateway', -3.2, 4.9, 2.1, RED, 28) }
      }
      if (v === 'box') { head(['กล่องเดียว มีหลายอย่าง', 'Switch + ไวไฟ + Router'][n]); if (n) ['ช่องเสียบสาย', 'ไวไฟ', 'พาออก Internet'].forEach((s, i) => { if (p > [.1, .45, .63][i]) tag(s, (i - 1) * 5.6, -.4, 2.8, [HUE[3], HUE[0], HUE[1]][i], 28) }) }
      if (v === 'sum') {
        head(n < 2 ? 'สรุป' : n === 2 ? 'Router เสีย ยังส่งได้ไหม?' : 'คำตอบ: ส่งได้'); if (n < 2) [['Switch = ในหมู่บ้าน', HUE[3]], ['Router = ข้ามหมู่บ้าน', HUE[1]]].forEach(([s, c], i) => { if (i <= n) tag(s, i * 10 - 5, 0, 4.3, c, 30) })
        else pill('LAN เดียวกัน = หมู่บ้านเดียวกัน', 640, 556, 30, n === 3 ? GREEN : INK)
      }
    },
  }
}
