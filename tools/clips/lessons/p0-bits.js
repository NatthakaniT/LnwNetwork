// บท "คอมพูดภาษา 0 กับ 1": เสาไฟมีสวิตช์ -> ป้ายค่า -> แคชเชียร์ทอนเงิน -> 192 -> byte -> IPv4 = 32 bit
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, chedi, city, clamp, cross, cyl, face, fair, grp, laptop, mesh, neon, person, pop, prang, rb, sign, size, sph, street, switchBox, tex } from '../lib.js'

const VAL = [128, 64, 32, 16, 8, 4, 2, 1], bitsOf = v => VAL.map(x => (v & x ? 1 : 0))
const word = (s, c = CREAM, f = INK) => tex(300, 200, (g, w, h) => { g.fillStyle = f; g.fillRect(0, 0, w, h); g.fillStyle = c; g.font = '800 150px Kanit'; g.fillText(s, w / 2, h / 2 + 10, w - 24) })
/** หลอดไฟดวงเล็ก: set(1) สว่าง */
function lamp(p, x, y, z, r = .3) {
  const off = mesh(sph(r), '#3A3166', x, y, z, p), on = mesh(sph(r), neon('#ffd27a', 1.7), x, y, z, p)
  return k => { on.visible = !!k; off.visible = !k }
}
/** เสาไฟ + สวิตช์ + ป้ายค่า */
function post(p, x, value, c) {
  const o = grp(p, x); mesh(rb(2, 2.9, 1.3, .15), c, 0, 1.45, 0, o); mesh(rb(2.04, .08, 1.34), neon(NEON.gold), 0, .06, 0, o); mesh(cyl(.12, .16, .7), CREAM, 0, 3.2, 0, o)
  const light = lamp(o, 0, 4.1, 0, .72), zero = face(1.5, 1, word('0', '#9C90C8'), 0, 2.15, .67, o), one = face(1.5, 1, word('1', '#FFE08A'), 0, 2.15, .67, o)
  mesh(rb(.5, 1, .12), INK, 0, .95, .68, o); const up = mesh(rb(.34, .44, .3, .05), neon(NEON.green, 1.3), 0, 1.17, .76, o), down = mesh(rb(.34, .44, .3, .05), '#D9434E', 0, .73, .76, o)
  if (value) sign(o, String(value), 1.9, .9, NEON.cyan, 0, 5.4, 0)
  o.set = k => { light(k); one.visible = up.visible = !!k; zero.visible = down.visible = !k }; return o
}
/** แบงก์ */
function note(p, n, c) {
  const o = grp(p); mesh(rb(3, 1.5, .1, .03), CREAM, 0, 0, 0, o)
  face(2.86, 1.36, tex(572, 272, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 8; g.strokeRect(16, 16, w - 32, h - 32); g.beginPath(); g.arc(110, h / 2, 66, 0, 7); g.stroke(); g.fillStyle = '#fff'; g.font = '800 140px Kanit'; g.fillText(n, 372, h / 2 + 10, 340) }), 0, 0, .06, o); return o
}

export default function build(scene) {
  // ---- คอมกับสวิตช์
  const one = grp(scene); street(one, -12); const pc = laptop(one, '192?', HUE[0]); pc.scale.setScalar(2.3)
  const blink = [-6.4, 6.4].map((x, i) => post(one, x, 0, HUE[i])), solo = post(one, 0, 0, HUE[0]), kid = person(one, LOOK[0]); kid.position.set(-4.2, 0, 1.6); kid.scale.setScalar(1.2); kid.rotation.y = .4
  const box = switchBox(one); box.position.set(4.6, 0, .6); box.scale.setScalar(1.45)

  // ---- จำนวนแบบ
  const dbl = grp(scene), fest = fair(dbl, -13)
  const pattern = (k, v, x, y, z) => { const o = grp(dbl, x, y, z); mesh(rb(k * .95 + .4, 1.25, .4, .15), '#4B3A78', 0, .75, 0, o); mesh(rb(k * .95 + .45, .07, .44), neon(NEON.pink), 0, .13, 0, o); for (let i = 0; i < k; i++) lamp(o, (i - (k - 1) / 2) * .95, .78, .3, .36)(v >> (k - 1 - i) & 1); return o }
  const p1 = [0, 1].map(v => pattern(1, v, -7.2, .3 + v * 1.7, 0)), p2 = [0, 1, 2, 3].map(v => pattern(2, v, 2.6 + v % 2 * 3.6, .3 + (v >> 1) * 1.7, 0)), p3 = Array.from({ length: 8 }, (_, v) => pattern(3, v, (v % 4 - 1.5) * 4.4, .3 + (v >> 2) * 1.9, 0))

  // ---- แผงสวิตช์ 8 ตัว
  const pan = grp(scene); street(pan, -12); const eight = VAL.map((v, i) => post(pan, (i - 3.5) * 2.5, v, HUE[i % 4]))
  const row = grp(pan, 0, 0, 1.6); mesh(rb(20.4, .2, .3), neon(NEON.gold), 0, .1, 0, row)

  // ---- ร้านทอนเงิน
  const cash = grp(scene); street(cash, -13); mesh(rb(17, 1.5, 2.2), '#C4231B', 0, .75, 0, cash); mesh(rb(17.4, .2, 2.6), CREAM, 0, 1.6, 0, cash); mesh(rb(17.4, .08, .08), neon(NEON.gold), 0, 1.5, 1.32, cash)
  sign(cash, 'ร้านทอนเงิน', 5, 1.1, NEON.pink, 0, 6.3, -1.4); for (const s of [-1, 1]) mesh(rb(.2, 6, .2), CREAM, s * 8, 3, -1.4, cash); mesh(rb(16.2, .25, .4), '#E2473A', 0, 5.7, -1.4, cash)
  const teller = person(cash, LOOK[1]); teller.position.set(-9.8, 0, 1); teller.scale.setScalar(1.25); teller.rotation.y = .3
  const money = [[1000, '#8A6A4F'], [500, '#7A3FA8'], [100, '#C4302B'], [50, '#2563B8'], [20, '#1F8A54']].map(([n, c], i) => Object.assign(note(cash, n, c), { x: (i - 2) * 3.3 })), skip = cross(cash)
  const tray = grp(cash, 0, 0, 4); mesh(rb(7.6, .3, 2.4, .1), '#4B3A78', 0, .15, 0, tray); mesh(rb(7.7, .08, .08), neon(NEON.green), 0, .3, 1.2, tray)

  // ---- IPv4 = 32 bit
  const ip = grp(scene); city(ip, -26); { const a = prang(ip); a.position.set(-10, 0, -11); const b = chedi(ip); b.position.set(10, 0, -11) }
  const block = [192, 168, 10, 1].map((v, g) => {
    const o = grp(ip); mesh(rb(4.7, .9, 1.2, .12), HUE[g], 0, .55, 0, o); const edge = mesh(rb(4.75, .08, 1.25), neon(NEON.gold), 0, .1, 0, o)
    const set = Array.from({ length: 8 }, (_, i) => lamp(o, (i - 3.5) * .56, 1.25, .2, .24)); o.show = n => bitsOf(n).forEach((k, i) => set[i](k)); o.edge = edge; o.v = v
    o.num = grp(o, 0, 3, 0); sign(o.num, String(v), 3.4, 1.5, NEON.cyan); return o
  })
  const bad = grp(ip); sign(bad, '300', 3.4, 1.5, NEON.red); const no = cross(ip), dots = [0, 1, 2].map(() => mesh(sph(.24), neon('#ffffff', 1.6), 0, 0, 0, ip))

  // ---- สรุป
  const sum = grp(scene), fest2 = fair(sum, -13), pads = [-7.4, 0, 7.4].map((x, i) => { const o = grp(sum, x); mesh(cyl(3.2, 3.3, .3), '#4B3A78', 0, .15, 0, o); o.ring = mesh(cyl(3.34, 3.34, .1, 48), neon([NEON.gold, NEON.pink, NEON.cyan][i]), 0, .22, 0, o); return grp(o, 0, .3) })
  post(pads[0], 0, 0, HUE[0]).set(1); { const o = pads[1]; mesh(rb(5.4, 1.4, 1.2, .15), HUE[1], 0, .7, 0, o); for (let i = 0; i < 8; i++) lamp(o, (i - 3.5) * .64, 1.7, .1, .28)(1); sign(o, '0 - 255', 3.6, 1.1, NEON.gold, 0, 3, 0) }
  { const o = pads[2]; [192, 168, 10, 1].forEach((v, i) => { mesh(rb(4.6, .3, .8), HUE[i], 0, .3 + i * .85, 0, o); bitsOf(v).forEach((k, j) => lamp(o, (j - 3.5) * .55, .62 + i * .85, .1, .2)(k)) }); sign(o, '4 ก้อน', 3, .9, NEON.cyan, 0, 4.2, 0) }

  return {
    sets: { one, dbl, pan, cash, ip, sum },
    ground: { dbl: ['#4A2A52', 0], sum: ['#4A2A52', 0], ip: ['#1C2A66', 1] },
    shot: l => ({
      bit: ['one', ...(l.n === 1 ? [0, 4, 15.5, 0, 2.7, 0] : [0, 4.4, 19, 0, 2.6, 0])], dbl: ['dbl', ...(l.n ? [0, 4.6, 19.5, 0, 2.2, 0] : [0, 4.6, 19, 0, 2.2, 0])], val: ['pan', 0, 5, 20.5, 0, 2.9, 0], n: ['pan', 0, 5, 20.5, 0, 2.9, 0], byte: ['pan', 0, 5, 20.5, 0, 2.9, 0],
      cash: ['cash', 0, 6.2, 21, 0, 2.7, 0], ip: ['ip', 0, 5, 21, 0, 2, 0], sum: l.n < 2 ? ['sum', 0, 5.4, 21, 0, 2.4, 0] : ['ip', 0, 5, 21, 0, 2, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'bit') {
        size(pc, n === 0 ? 2.3 : 0); blink.forEach((o, i) => { size(o, n === 0 ? 1 : 0); o.set(Math.floor(lt / .9 + i) % 2) })
        size(solo, n ? 1.15 : 0); solo.position.x = n === 2 ? -4.6 : 0; solo.set(n === 2 ? 1 : p > .52); size(kid, n === 1 ? 1.2 : 0); kid.wave(t, p > .5 ? 1 : 0); size(box, n === 2 ? 1.45 * pop((p - .4) * l.d / .7) : 0)
      }
      if (v === 'dbl') { fest.tick(t); p1.forEach(o => size(o, n ? 0 : 1.25)); p2.forEach((o, i) => size(o, n ? 0 : 1.25 * pop((p - .42 - i * .06) * l.d / .6))); p3.forEach((o, i) => size(o, n ? 1.05 * pop((p - .05 - i * .06) * l.d / .6) : 0)) }
      if (v === 'val' || v === 'n' || v === 'byte') {
        const on = v === 'val' ? (n ? (p > .62 ? 5 : p > .45 ? 4 : 0) : 0) : v === 'n' ? (n ? 192 : p > .6 ? 128 : 0) : n === 0 ? (p < .38 ? 0 : 255) : n === 1 ? 255 : p > .5 ? 65 : 0
        const run = v === 'val' && !n ? Math.floor((p - .4) / .06) : -1 // ไล่ชี้ป้ายค่าจากขวาไปซ้าย
        bitsOf(on).forEach((k, i) => { eight[i].set(k); eight[i].position.y = 7 - i === run ? .35 : 0 })
      }
      if (v === 'cash') {
        teller.wave(t, n === 2 ? 1 : 0)
        money.forEach((o, i) => { const k = i === 0 ? (n === 0 ? 0 : n === 1 ? (p - .3) / .18 : 1) : i === 2 ? (n === 2 ? (p - .2) / .3 : 0) : 0, m = clamp(k), up = n === 0 && i === 0 ? Math.abs(Math.sin(t * 4)) * .35 : 0; o.position.set(o.x + ((i ? 1.7 : -1.7) - o.x) * m, 2.65 + up + (1.15 - 2.65) * m + Math.sin(m * Math.PI) * 1.6, .3 + 3.9 * m); o.rotation.x = -.25 * m })
        skip.visible = n === 1 ? p > .72 : n === 2; skip.position.set(money[1].x, 2.65, .8); skip.scale.setScalar(.7 * (n === 1 ? pop((p - .72) * l.d / .5) : 1))
      }
      if (v === 'ip' || (v === 'sum' && n > 1)) {
        const q = v === 'sum', gap = q || n === 2 ? 1 : n ? pop(lt / .9) : 0
        block.forEach((o, i) => { o.position.set((i - 1.5) * (4.68 + .72 * gap), 0, 0); o.show(q && i === 2 ? 255 : o.v); size(o.num, q ? (i === 2 ? 0 : 1) : n === 2 ? pop((p - .1 - i * .12) * l.d / .6) : 0); o.edge.visible = gap > 0 })
        dots.forEach((d, i) => { d.visible = gap > .5; d.position.set((i - 1) * 5.4, .35, .7) }); bad.visible = q; bad.position.set(block[2].position.x, 3, 0); no.visible = q && n === 3; no.position.set(block[2].position.x, 3, .8); no.scale.setScalar(.95 * pop(lt / .6))
      }
      if (v === 'sum' && n < 2) { fest2.tick(t);[1, n ? 1 : pop((p - .45) * l.d / .7), n ? pop((p - .4) * l.d / .7) : 0].forEach((k, i) => { size(pads[i], k); pads[i].parent.ring.visible = k > .01 }) }
    },
    overlay(l, lt, p, { pill, tag, head }) {
      const { v, n } = l
      if (v === 'bit') { head(['คอมจำเลขได้ยังไง?', 'สวิตช์ไฟ: ปิด = 0 เปิด = 1', 'bit = สวิตช์ไฟ 1 ตัว'][n]); if (n === 1) pill(p > .52 ? 'เปิด = 1' : 'ปิด = 0', 940, 330, 48, p > .52 ? GREEN : INK); if (n === 2) { tag('bit = สวิตช์ไฟ', -4.6, -.7, 2.4, HUE[0], 32); if (p > .45) tag('Switch = ไปรษณีย์หมู่บ้าน', 4.6, -.7, 2.4, HUE[3], 32) } }
      if (v === 'dbl') { head(['เพิ่มสวิตช์ = เพิ่มจำนวนแบบ', 'เพิ่ม 1 ตัว = 2 เท่า'][n]); if (!n) { tag('1 ตัว = 2 แบบ', -7.2, -.2, 1.6, HUE[0], 32); if (p > .45) tag('2 ตัว = 4 แบบ', 4.4, -.2, 1.6, HUE[1], 32) } else pill('3 ตัว = 8 แบบ', 640, 545, 38, HUE[2]) }
      if (v === 'val') { head(['ป้ายค่า: เพิ่มทีละ 2 เท่า', 'เปิดตัวไหน บวกค่าตัวนั้น'][n]); if (n && p > .62) pill('4 + 1 = 5', 640, 555, 40, GREEN) }
      if (v === 'cash') { head(['คิดเหมือนทอนเงิน', 'ต้องทอน 1,100 บาท', 'ครบ 1,100 พอดี'][n]); const left = n === 0 ? 'หยิบใบใหญ่สุดที่ไม่เกินก่อน' : n === 1 ? (p > .45 ? 'เหลือ 100' : 'ต้องทอน 1,100') : p > .5 ? 'เหลือ 0 ครบพอดี' : 'เหลือ 100'; pill(left, 640, 568, 32, n === 2 && p > .5 ? GREEN : INK) }
      if (v === 'n') { head(['อยากได้เลข 192', '128 + 64 = 192', 'เลขฐานสอง (binary)'][n]); pill(n === 0 ? (p > .6 ? 'เหลือ 192 - 128 = 64' : 'ต้องการ 192') : n === 1 ? 'เหลือ 64 - 64 = 0 ครบ' : '11000000 = 192', 640, 555, 40, n ? GREEN : INK) }
      if (v === 'byte') { head(['ต่ำสุด 0 สูงสุด 255', '1 byte = 8 bit', 'ตัว A = 65'][n]); pill(n === 0 ? (p < .38 ? 'ปิดหมด = 0' : 'เปิดหมด = 255') : n === 1 ? '0 ถึง 255 = 256 แบบ' : p > .5 ? 'A = 65 = 64 + 1' : 'A = ?', 640, 555, 40, [HUE[1], HUE[0], HUE[2]][n]) }
      if (v === 'ip') { head(['IPv4 = สวิตช์ 32 ตัว', '4 ก้อน ก้อนละ 1 byte', 'แต่ละก้อน 0 ถึง 255'][n]); if (!n) pill('32 bit', 640, 250, 48, HUE[0]); if (n === 1) [0, 1, 2, 3].forEach(i => tag('8 bit', (i - 1.5) * 5.4, -.2, 1.6, HUE[i], 30)) }
      if (v === 'sum') { if (n < 2) { head('สรุป'); [['bit = 1 สวิตช์', HUE[0]], ['byte = 8 bit', HUE[1]], ['IPv4 = 32 bit', HUE[2]]].forEach(([s, c], i) => { if (i === 0 || n === 1 && (i === 1 || p > .4) || i === 1 && p > .45) tag(s, (i - 1) * 7.4, 0, 4.2, c, 30) }) } else { head(n === 2 ? '192.168.300.1 ใช้ได้ไหม?' : 'คำตอบ: ใช้ไม่ได้'); if (n === 3) tag('มากสุดได้แค่ 255', 2.7, -.2, 1.6, RED, 32) } }
    },
  }
}
