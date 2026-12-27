// บท "Network คืออะไร" ในเมืองไทยยามค่ำ: ตุ๊กตุ๊กส่งของข้ามคลอง -> คอม+สาย -> งานวัด -> ห้องแถว (LAN) -> กรุงเทพ-เชียงใหม่ (WAN) -> Internet
import { CREAM, HUE, INK, NEON, RED, GREEN, awning, bead, bulbs, bunting, cable, card, chedi, city, clamp, cross, cyl, desk, ease, face, fair, globe, grp, house, laptop, mesh, mountains, neon, office, parcel, person, pop, prang, printer, rb, sign, skyLamps, street, tex, tuktuk } from '../lib.js'

const size = (o, k) => { o.visible = k > .002; o.scale.setScalar(Math.max(.001, k)) }
const hop = (o, a, b, k, up = 1.4) => { k = clamp(k); o.position.lerpVectors(a, b, ease(k)); o.position.y += Math.sin(ease(k) * Math.PI) * up }
const LOOK = [{ shirt: '#2B7BE0' }, { shirt: '#E2473A', long: true, hair: '#4A2418' }, { shirt: '#9A4FD0' }, { shirt: '#1F9E77', long: true }]

export default function build(scene) {
  // ---- สองฝั่งคลอง: บ้านกลายเป็นคอม
  const two = grp(scene), X = 6.6; street(two)
  mesh(rb(60, .5, 5, .05), '#4B3A78', 0, 0, -10, two)
  const side = [-1, 1].map((s, i) => {
    const o = grp(two, s * X); mesh(rb(6, .5, 6.4, .1), '#6A4B8C', 0, 0, .8, o); mesh(rb(6.1, .08, .08), neon(i ? NEON.gold : NEON.cyan), 0, .26, 4, o)
    const H = grp(o, 0, .25), C = grp(o, 0, .25), who = person(o, LOOK[i]); who.position.set(-s * 2.3, .25, 2.2); who.scale.setScalar(.85); who.rotation.y = -s * .5
    house(H, HUE[i], i ? 'บ้านบี' : 'บ้านเอ', i ? NEON.gold : NEON.cyan)
    desk(C, i ? '#E2473A' : '#2B7BE0'); const l = laptop(C, i ? '😄' : '🙂', HUE[i]); l.position.y = .97; l.scale.setScalar(1.25); return { H, C, who }
  })
  const road = grp(two, 0, .27, 3); mesh(rb(9, .16, 2.3, .03), '#2C2440', 0, -.06, 0, road); for (let i = 0; i < 5; i++) mesh(rb(.9, .02, .12, .01), neon('#ffe08a', 1.2), -3.4 + i * 1.7, .04, 0, road); for (const z of [-1.15, 1.15]) mesh(rb(9, .08, .08), neon(NEON.pink), 0, .06, z, road)
  const box = parcel(two), van = tuktuk(two), no = cross(two), wire = cable(two, [-4.9, 1.45, .4], [4.9, 1.45, .4]), wire2 = cable(two, [-4.9, 1.45, .4], [4.9, 1.45, .4])
  const dots = [0, 1, 2, 3].map(() => bead(two))
  const things = [['🖼️', 'รูป'], ['🎵', 'เพลง'], ['💬', 'แชต']].map(([a, b], i) => card(two, a, b, HUE[i]))

  // ---- หลายเครื่องต่อถึงกัน + ปริ้นเตอร์: กลางงานวัด (ตอนถามตอบเปลี่ยนเป็นห้องเรียน)
  const net = grp(scene), spot = [[-6, 0, .6], [0, 0, -2.6], [6, 0, .6]], fest = fair(net), room5 = grp(net)
  const pcs = spot.map(([x, , z], i) => { const o = grp(net, x, 0, z); desk(o, ['#2B7BE0', '#E2473A', '#9A4FD0'][i]); const l = laptop(o, ['🙂', '😎', '😄'][i], HUE[i]); l.position.y = .97; o.who = person(o, LOOK[i]); o.who.position.set(i ? 2.3 : -2.3, 0, 0); o.who.rotation.y = i ? -.35 : .35; return o })
  const pr = grp(net, 0, 0, 3); printer(pr)
  const nc = [cable(net, [-4.6, .7, .3], [-1.2, .7, -2.2]), cable(net, [1.2, .7, -2.2], [4.6, .7, .3]), cable(net, [0, .7, -1.6], [0, .7, 2.2])], nd = nc.map(() => bead(net))
  const file = card(net, '📁', 'ไฟล์', HUE[0]), sheet = card(net, '📄', 'งาน', HUE[3])
  mesh(rb(46, 12, .3), '#2E7F78', 0, 4.5, -7, room5); mesh(rb(46, 1.4, .36), '#8A4B2E', 0, .7, -7, room5)
  mesh(rb(10.4, 4, .2), '#B9743E', 0, 4.4, -6.8, room5); face(10, 3.6, tex(1500, 540, (g, w, h) => { g.fillStyle = '#17483A'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 6; g.font = '800 110px Kanit'; g.fillStyle = '#fff'; g.fillText('วิชาคอมพิวเตอร์', w / 2, 300); [[180, 1], [w - 180, 1]].forEach(([x]) => { g.strokeRect(x - 80, 200, 160, 110); g.beginPath(); g.moveTo(x, 310); g.lineTo(x, 360); g.moveTo(x - 60, 360); g.lineTo(x + 60, 360); g.stroke() }) }), 0, 4.4, -6.68, room5)
  for (const x of [-11, 11]) for (let k = 0; k < 2; k++) mesh(rb(2.4, 3, .1), neon(k ? '#5a4ad0' : '#7a5ae0', 1), x + (k - .5) * 2.7, 4.6, -6.8, room5)

  // ---- LAN: ห้องแถวผ่าหน้า แล้วออฟฟิศสองชั้น
  const lan = grp(scene); street(lan, -12)
  const tiles = (w, c) => tex(w * 64, 256, (g, W, H) => { for (let x = 0; x < w * 2; x++) for (let y = 0; y < 8; y++) { g.fillStyle = (x + y) % 2 ? CREAM : c; g.fillRect(x * 32, y * 32, 32, 32) } })
  const room = (w, h, c, floors, tile) => {
    const o = grp(lan), t = tiles(w, tile); mesh(rb(w, h, .2), c, 0, h / 2, -2, o); for (const s of [-1, 1]) mesh(rb(.2, h, 4), c, s * w / 2, h / 2, 0, o)
    for (let f = 0; f <= floors; f++) { mesh(rb(w + .2, .2, 4), CREAM, 0, f * h / floors + .1, 0, o); mesh(rb(w + .2, .07, .07), neon(NEON.gold), 0, f * h / floors + .1, 2.02, o); if (f < floors) face(w - .2, 3.9, t, 0, f * h / floors + .21, 0, o, .75).rotation.x = -Math.PI / 2 }
    return o
  }
  const home = room(8.5, 3.8, '#2F9E8F', 1, '#D9503F'), off = room(12, 7, '#4A5FC4', 2, '#7A5AC8'), lanDots = []
  { awning(home, 8.8, '#E2473A', 0, 4, 2.3); sign(home, 'บ้านเรา', 3.4, 1, NEON.gold, 0, 4.95, 1.6); sign(off, 'ออฟฟิศ', 3.6, 1, NEON.cyan, 0, 7.85, 1.4)
    for (const [o, y] of [[home, 2.6], [off, 2.5], [off, 6]]) for (const x of [-1.6, 1.6]) mesh(rb(1.2, .8, .08), neon(x < 0 ? '#ff9d5c' : '#7ac8ff', 1), x * (o === off ? 1.1 : 1), y, -1.86, o) }
  const folk = [], line = (o, xs, y) => xs.forEach((x, i) => {
    const l = laptop(o, ['🙂', '😎', '😄', '🤓'][i % 4], HUE[i % 4]); l.position.set(x, y, .7); l.scale.setScalar(.85)
    const w = person(o, LOOK[(i + (y > 1 ? 2 : 0)) % 4]); w.position.set(x + (i ? 1.35 : -1.35), y, -.6); w.scale.setScalar(.8); folk.push(w)
    if (i) lanDots.push([bead(o, .16), cable(o, [xs[i - 1] + 1, y + .1, .9], [x - 1, y + .1, .9], NEON.cyan, .07), i])
  })
  line(home, [-2, 2], .22); line(off, [-3.4, 0, 3.4], .22); line(off, [-3.4, 0, 3.4], 3.72)
  { const c = cable(off, [5.5, .4, 1.1], [5.5, 3.9, 1.1], NEON.cyan, .07); lanDots.push([bead(off, .16), c, .5]); for (const y of [.35, 3.85]) cable(off, [4.4, y, .9], [5.5, y, 1.1], NEON.cyan, .07) }

  // ---- WAN: กรุงเทพ (วัดอรุณ) กับเชียงใหม่ (ดอย + เจดีย์ทอง) มีน้ำกับเขาคั่น
  const wan = grp(scene); city(wan, -24, 8)
  for (const s of [-1, 1]) { const o = grp(wan, s * 7.6); mesh(rb(8, .5, 7, .1), s < 0 ? '#5B3F8C' : '#2F6B5E', 0, 0, 0, o); mesh(rb(8.1, .08, .08), neon(s < 0 ? NEON.pink : NEON.green), 0, .27, 3.5, o); const b = office(o, s < 0 ? '#33508F' : '#7A3F8C', s < 0 ? NEON.cyan : NEON.pink); b.position.set(-s * .3, .25, .6); b.scale.setScalar(.85) }
  { const a = prang(wan); a.position.set(-11.6, .2, -4.5); a.scale.setScalar(1.05); mountains(wan, 12, -13); const c = chedi(wan); c.position.set(11.8, .2, -4); c.scale.setScalar(.9) }
  const lamps = skyLamps(wan, 9, -9), far = cable(wan, [-6.2, .8, 2.2], [6.2, .8, 2.2], NEON.cyan, .13), job = card(wan, '📁', 'ข้อมูล', HUE[3])
  const tower = grp(wan, 0, 0, -.4); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = mesh(cyl(.07, .1, 5.2, 8), neon(NEON.gold, 1.2), x * .45, 2.6, z * .45, tower); l.rotation.set(-z * .17, 0, x * .17) } for (let i = 0; i < 4; i++) mesh(rb(1.75 - i * .36, .09, 1.75 - i * .36), NEON.red, 0, .9 + i * 1.1, 0, tower); mesh(rb(3, .5, 3), '#7A4B8C', 0, 0, 0, tower); const blink = mesh(cyl(.2, .2, .4), neon(NEON.red, 3), 0, 5.4, 0, tower)

  const inet = grp(scene), world = globe(inet); world.position.y = 3.3

  // ---- สรุปสามเวที
  const sum = grp(scene), fest2 = fair(sum, -13), pads = [-7, 0, 7].map((x, i) => { const o = grp(sum, x); mesh(cyl(2.9, 3, .3), '#4B3A78', 0, .15, 0, o); o.ring = grp(o); mesh(cyl(3.04, 3.04, .1, 48), neon([NEON.gold, NEON.pink, NEON.cyan][i]), 0, .22, 0, o.ring); return grp(o, 0, .3) })
  { const h = house(pads[0], HUE[1], 'LAN'); h.position.set(0, 0, -1); h.scale.setScalar(.8); for (const s of [-1, 1]) { const l = laptop(pads[0], '🙂', HUE[s < 0 ? 0 : 3]); l.position.set(s * 1.1, 0, 1.6); l.scale.setScalar(.65) } cable(pads[0], [-.4, .1, 1.8], [.4, .1, 1.8], NEON.cyan, .06) }
  for (const s of [-1, 1]) { const b = office(pads[1], s < 0 ? '#33508F' : '#7A3F8C', s < 0 ? NEON.cyan : NEON.pink); b.scale.setScalar(.55); b.position.set(s * 1.75, 0, 0) } const mini = cable(pads[1], [-.95, .4, .9], [.95, .4, .9], NEON.cyan, .09), md = bead(pads[1])
  const small = globe(pads[2], 1.6); small.position.y = 2.1

  return {
    sets: { two, net, lan, wan, inet, sum },
    ground: { two: ['#123A5C', 1], wan: ['#2A2A78', 1], inet: ['#1A1250', 1], net: ['#4A2A52', 0], sum: ['#4A2A52', 0] },
    shot: l => ({
      road: ['two', ...[[0, 5, 21, 0, 2.2, 0], [-1, 4.6, 19, -1, 2.1, 0], [0, 5, 19.5, 0, 2.2, 0], [0, 6, 21, 0, 2.2, 0]][l.n]], pc: ['two', 0, 4.8, 19, 0, 2.2, 0],
      net: ['net', ...(l.n === 2 ? [0, 6.4, 16.5, 0, 1.6, 0] : [0, 6, 19, 0, 2.3, 0])], lan: ['lan', ...(l.n === 2 ? [0, 5, 21, 0, 3.8, 0] : [0, 3.8, 15.5, 0, 2.6, 0])],
      wan: ['wan', 0, 4.8, 22, 0, 2.9, 0], inet: ['inet', 0, 4.4, 18, 0, 3.3, 0], sum: ['sum', 0, 5.5, 21, 0, 2.2, 0], quiz: ['net', 0, 6, 18.5, 0, 2.2, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'road' || v === 'pc') {
        const comp = v === 'road' ? 0 : n ? 1 : ease((lt - .5) / 1)
        side.forEach(({ H, C, who }, i) => { size(H, 1 - clamp(comp * 2)); size(C, comp > .5 ? pop((comp - .5) * 2) : 0); who.wave(t + i, v === 'road' ? (n === 3 || n === 0 || (n === 2 && i) ? 1 : 0) : n === 2 ? 1 : 0) })
        const r = v === 'road' ? (n < 2 ? 0 : n === 2 ? ease(lt / .9) : 1) : 0
        road.visible = r > 0; road.scale.x = Math.max(.001, r); road.position.x = -4.4 * (1 - r)
        const go = n === 3 ? 1 : ease((p - .2) / .65)
        van.visible = v === 'road' && n >= 2; van.position.set(-6.4 + 12.8 * go, .27 + Math.abs(Math.sin(t * 9)) * .04 * (go < 1), 3); van.wheels.forEach(w => { w.rotation.z = -go * 37 })
        box.visible = v === 'road' && n < 2; box.position.set(-5.2 + (n ? Math.max(0, Math.sin(lt * 2.2)) * .9 : 0), .27, 3)
        no.visible = (v === 'road' && n === 1) || (v === 'pc' && n === 3); no.position.set(0, 1.5, v === 'pc' ? .8 : 2); if (no.visible) no.scale.setScalar(pop((lt - .5) / .8))
        const cut = v === 'pc' && n === 3
        wire.grow(v === 'road' ? 0 : n === 0 ? ease((lt - 1.4) / 1) : cut ? .38 : 1); wire2.grow(cut ? .38 : 0, .62)
        dots.forEach((d, i) => { d.visible = v === 'pc' && n === 1; d.position.copy(wire.at((t * .35 + i / 4) % 1)) })
        const a = wire.at(0), b = wire.at(1); a.y = b.y = 3.4; a.z = b.z = 1.6
        things.forEach((o, i) => { const k = n === 2 ? (p * 1.25 - i * .3) / .55 : clamp(lt * .5) * .3; o.visible = v === 'pc' && ((n === 2 && k > 0 && k < 1.02) || (cut && i === 0)); hop(o, a, b, k, .8) })
      }
      if (v === 'net' || v === 'quiz') {
        const cls = v === 'quiz'; fest.visible = !cls; room5.visible = cls; fest.tick(t)
        pcs.forEach((o, i) => o.who.wave(t + i * .7, cls && n || v === 'net' && n === 0 ? 1 : 0))
        nc.forEach((c, i) => c.grow(v === 'net' && n === 0 ? ease((lt - .4 - i * .5) / .8) : 1)); nd.forEach((d, i) => { d.visible = (v !== 'net' || n > 0 || lt > 2.4) && (i < 2 || !cls); d.position.copy(nc[i].at((t * .5 + i * .3) % 1)) })
        const A = pcs[0].position.clone().setY(3.6), C = pcs[2].position.clone().setY(3.6), P = pr.position.clone().setY(2.2)
        A.z = C.z = 2; file.visible = v === 'net' && (n === 1 || (n === 0 && p > .45)); hop(file, A, C, n ? (p - .1) / .75 : (p - .45) / .45, 2)
        sheet.visible = v === 'net' && n === 2 && p < .75; const w = Math.min(2, Math.floor(p / .25)); hop(sheet, pcs[w].position.clone().setY(3.4), P, (p / .25 % 1) * 1.15, .8)
        pr.visible = v === 'net'; nc[2].visible &&= v === 'net'; pr.children[0].paper.position.z = n === 2 ? .8 + (p * 3 % 1) * .7 : .9
      }
      if (v === 'lan') {
        size(home, n < 2 ? 1 : 0); size(off, n === 2 ? pop(lt / .9) : 0); folk.forEach((w, i) => w.wave(t + i * .9, i % 3 === Math.floor(t / 2) % 3 ? 1 : 0))
        lanDots.forEach(([d, c, i]) => d.position.copy(c.at((t * .5 + i * .3) % 1)))
      }
      if (v === 'wan') {
        lamps(t); blink.visible = t % 1 < .6
        far.grow(n === 0 ? 0 : n === 1 ? ease(lt / 1.6) : 1); job.visible = n > 0 && (n === 2 || lt > 1.8)
        const a = far.at(0), b = far.at(1); a.y = b.y = 2.4; a.z = b.z = 3; hop(job, a, b, n === 1 ? (lt - 1.8) / (l.d - 2.4) : (p * 1.6) % 1, 1.2); size(tower, n === 2 ? pop(lt / .9) : 0)
      }
      if (v === 'inet') world.tick(t)
      if (v === 'sum') { fest2.tick(t); small.tick(t); md.position.copy(mini.at((t * .6) % 1)); pads.forEach((o, i) => { o.parent.ring.visible = i === n; size(o, i < n ? 1 : i === n ? (n ? pop(lt / .8) : 1) : .001) }) }
    },
    overlay(l, lt, p, { text, pill, tag, head }) {
      const { v, n } = l
      if (v === 'road') head(['มีบ้านสองหลัง', 'ไม่มีถนน = ส่งไม่ถึง', 'มีถนน = ส่งถึง', 'ต้องมีทางให้วิ่ง'][n])
      if (v === 'pc') {
        head(['บ้าน → คอม', 'ถนน = สาย หรือ ไวไฟ', 'ของที่ส่ง = data (ข้อมูล)', 'สายขาด = ส่งไม่ถึง'][n]); tag('คอมเอ', -X, .3, 3.4, HUE[0]); tag('คอมบี', X, .3, 3.4, HUE[1])
        if (n === 1) tag('สาย', 0, 2.4, .4, INK)
        if (n === 3) tag('ไฟล์ยังอยู่ครบ', -X, 4.6, 0, GREEN)
      }
      if (v === 'net') { head(['Network = เครื่องที่ต่อถึงกัน', 'ส่งไฟล์ให้กันได้', 'ใช้ปริ้นเตอร์ร่วมกันได้'][n]); ['คอม 1', 'คอม 2', 'คอม 3'].forEach((s, i) => tag(s, spot[i][0], i === 1 ? 3.3 : .1, spot[i][2] + (i === 1 ? 0 : 1.6), HUE[i], 26)); tag('ปริ้นเตอร์', 2.8, .4, 3.4, HUE[3], 26) }
      if (v === 'lan') { head(['เริ่มจากในบ้าน', 'LAN = Network ในที่เดียว', 'ออฟฟิศ ก็เป็น LAN'][n]); if (n) pill('อยู่ใกล้กัน ในที่เดียว', 640, 560, 30, GREEN) }
      if (v === 'wan') { head(['สองสาขา อยู่ไกลกัน', 'WAN = ต่อที่ไกล ๆ เข้าหากัน', 'เช่าสายจากค่ายเน็ต'][n]); tag('กรุงเทพ', -7.6, 0, 4, HUE[0]); tag('เชียงใหม่', 7.6, 0, 4, HUE[2]); if (!n) text('?', 640, 330, 150, { b: 1, c: '#FFE08A', edge: RED }); if (n === 2) tag('ค่ายเน็ต', 0, 0, 3.6, HUE[1]) }
      if (v === 'inet') head(['Internet = Network ทั่วโลกต่อกัน', 'ไม่มีเจ้าของคนเดียว'][n])
      if (v === 'sum') { head('สรุป'); [['LAN', 'ในที่เดียว'], ['WAN', 'ข้ามเมือง'], ['Internet', 'ทั้งโลก']].forEach(([a, b], i) => { if (i <= n) tag(`${a} = ${b}`, (i - 1) * 7, 0, 3.8, HUE[i + 1], 28) }) }
      if (v === 'quiz') { head(n ? 'คำตอบ: LAN' : 'LAN หรือ WAN?'); pill('ห้องเรียนห้องเดียวกัน', 640, 550, 30, n ? GREEN : INK) }
    },
  }
}
