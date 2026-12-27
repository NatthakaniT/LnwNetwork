// บท "ที่อยู่ 2 แบบ": ย้ายบ้าน -> โรงงานการ์ดแลน -> หมู่บ้าน -> ร้านกาแฟ -> ตะโกนถาม (ARP) -> ประตูหมู่บ้าน
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, THREE, along, book, cable, card, city, clamp, cyl, ease, face, fair, gateway, grp, house, laptop, letter, mesh, mountains, neon, pc, person, pop, rb, routerBox, server, sign, size, sph, street, switchBox, tex } from '../lib.js'

const MAC = '02:1A:4B:7C:30:5E', HEX = MAC.replaceAll(':', ''), FMAC = '02:55:0C:9D:41:B3'
/** บัตรประชาชน (ของคนหรือของเครื่อง) */
function idCard(p, title, num, icon, c = HUE[0]) {
  const o = grp(p); mesh(rb(4.6, 2.5, .14, .06), neon(NEON.gold, 1.3), 0, 0, 0, o)
  face(4.4, 2.3, tex(880, 460, (g, w, h) => { g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 0, w, 130); g.fillStyle = '#fff'; g.font = '800 84px Kanit'; g.fillText(title, w / 2, 72, w - 40); g.font = '190px "Segoe UI Emoji"'; g.fillStyle = INK; g.fillText(icon, 140, 305); g.font = '800 92px Kanit'; g.fillText(num, 565, 300, 580) }), 0, 0, .08, o); return o
}
/** การ์ดแลน (NIC) */
function nic(p) {
  const o = grp(p); mesh(rb(3, .18, 1.9, .04), '#1F9E57', 0, .1, 0, o); mesh(rb(.8, .3, .8), INK, -.2, .3, 0, o); mesh(rb(.8, .6, .9, .05), '#D8DEE8', 1.1, .45, 0, o); mesh(rb(.1, .35, .55, .02), INK, 1.5, .42, 0, o)
  for (let i = 0; i < 7; i++) mesh(rb(.16, .06, .35, .01), neon(NEON.gold, 1.2), -1.2 + i * .27, .2, .85, o); mesh(sph(.08), neon(NEON.green, 3), .4, .28, -.6, o)
  o.tag = face(1.5, .5, tex(450, 150, (g, w, h) => { g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = '800 88px Kanit'; g.fillText('MAC', w / 2, h / 2 + 6) }), -.75, .22, .35, o); o.tag.rotation.x = -Math.PI / 2; return o
}
const plate = (p, s, c, w = 4) => { const o = grp(p); sign(o, s, w, .85, c); return o }

export default function build(scene) {
  // ---- คนย้ายบ้าน
  const life = grp(scene); street(life, -12); const oldH = house(life, HUE[0], '99/1', NEON.cyan), newH = house(life, HUE[1], '12/7', NEON.gold); oldH.position.set(-7.6, 0, 0); newH.position.set(7.6, 0, 0)
  const me = person(life, LOOK[0]), my = idCard(life, 'บัตรประชาชน', 'เลขเดิม', '🙂'), lap = laptop(life, '🙂', HUE[0]); lap.scale.setScalar(1.7)
  const ask = [card(life, '🪪', 'MAC', HUE[0]), card(life, '🏠', 'IP', HUE[1])], adr = [plate(life, 'บ้านเลขที่ 99/1', NEON.cyan, 5), plate(life, 'บ้านเลขที่ 12/7', NEON.gold, 5)]

  // ---- โรงงาน
  const fac = grp(scene); street(fac, -13); const belt = grp(fac, 0, 0, 1); mesh(rb(24, .9, 3, .1), '#3A3166', 0, .45, 0, belt); for (const z of [-1.5, 1.5]) mesh(rb(24, .1, .1), neon(NEON.cyan), 0, .9, z, belt)
  const marks = Array.from({ length: 12 }, () => mesh(rb(.14, .03, 2.8, .01), neon('#8f7be0', 1), 0, .92, 0, belt)), nics = [0, 1, 2, 3].map(() => { const o = nic(belt); o.scale.setScalar(1.25); return o })
  const press = grp(fac, 0, 0, 1); for (const s of [-1, 1]) mesh(rb(.4, 5.4, .6), '#E2473A', s * 2.9, 2.7, -1.2, press); mesh(rb(6.6, .8, 1.4), '#E2473A', 0, 5.3, -.8, press); sign(press, 'โรงงานการ์ดแลน', 5.6, 1, NEON.gold, 0, 6.1, .6); const head2 = grp(press); mesh(rb(1.9, .7, 1.5), CREAM, 0, 0, 0, head2); mesh(cyl(.25, .25, 1.6), '#D8DEE8', 0, 1, -.6, head2)
  const comp = pc(fac, 0, -4.8, 0, -1), mid = idCard(fac, 'MAC address', MAC, '💻')
  const nib = Array.from({ length: 12 }, (_, i) => {
    const o = grp(fac, (i - 5.5) * 1.62 + (Math.floor(i / 2) - 2.5) * .22, 0, 1), v = parseInt(HEX[i], 16); mesh(rb(1.36, 1.5, .5, .12), HUE[Math.floor(i / 2) % 4], 0, 3.5, 0, o)
    for (let k = 0; k < 4; k++) mesh(sph(.24), v >> (3 - k) & 1 ? neon('#ffd27a', 1.7) : '#231845', (k % 2 - .5) * .62, 3.82 - (k >> 1) * .62, .3, o)
    o.ch = face(1.3, 1.5, tex(200, 230, (g, w, h) => { g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = '800 170px Kanit'; g.fillText(HEX[i], w / 2, h / 2 + 12) }), 0, 1.5, .2, o); return o
  })

  // ---- หมู่บ้าน: สี่เครื่องรอบ Switch
  const vil = grp(scene); street(vil, -15); const spot = [[-8.6, .6], [-4.6, -4.6], [4.6, -4.6], [8.6, .6]], pcs = spot.map(([x, z], i) => pc(vil, i, x, z, x < 0 ? -1 : 1)), sw = switchBox(vil); sw.position.set(0, 0, 1)
  const port = [[-1.7, .45, 1], [-.8, .45, .2], [.8, .45, .2], [1.7, .45, 1]], end = [[-7.1, .6, 1], [-4, .6, -3.5], [4, .6, -3.5], [7.1, .6, 1]]; port.forEach((a, i) => cable(vil, a, end[i]))
  const IPS = ['192.168.1.10', '192.168.1.11', '192.168.1.12', '192.168.1.13'], ips = IPS.map((s, i) => { const o = plate(vil, s, [NEON.cyan, NEON.gold, NEON.pink, NEON.green][i], 3.9); o.position.set(spot[i][0], 3.55, spot[i][1]); return o })
  const twin = [1, 3].map(i => { const o = plate(vil, IPS[3], NEON.red, 3.9); o.position.copy(ips[i].position); return o })
  const top = spot.map(([x, z]) => [x * .92, 3.3, z + 1.3]), hub = [0, 2.7, 2.2], half = grp(vil); const need = [letter(half, 'IP ✓ รู้แล้ว', 'MAC ? ไม่รู้')]; need[0].scale.setScalar(1.5)
  const shout = [0, 1, 2, 3].map(() => card(vil, '📢', 'ใครใช้ IP นี้', HUE[2])), rings = [0, 1, 2].map(() => mesh(new THREE.TorusGeometry(1, .07, 8, 48), neon(NEON.pink, 1.8), -8, 2.2, 1.6, vil))
  const reply = [0, 1].map(() => card(vil, '🪪', 'MAC ของฉัน', HUE[3])), memo = book(vil, 'สมุดของคอมเรา', '#9A2FB8', NEON.pink, [['IP', 'MAC'], ['...1.13', '02:55:..'], ['', ''], ['', '']]), given = letter(vil, 'IP ...1.13', 'MAC 02:55..')

  // ---- บ้าน กับ ร้านกาแฟ
  const mv = grp(scene); street(mv, -12); const hm = house(mv, HUE[0], 'บ้านเรา', NEON.cyan), cafe = house(mv, HUE[3], 'ร้านกาแฟ', NEON.pink); hm.position.set(-7.6, 0, -.6); cafe.position.set(7.6, 0, -.6); for (const h of [hm, cafe]) h.scale.setScalar(1.15)
  const walker = person(mv, LOOK[0]), own = laptop(mv, '🙂', HUE[0]), mTag = plate(mv, `MAC ${MAC}`, NEON.gold, 6.6), iTag = [plate(mv, 'IP 192.168.1.10', NEON.cyan, 5.4), plate(mv, 'IP 10.0.5.23', NEON.pink, 5.4)]
  const waves = [0, 1, 2].map(i => { const m = mesh(new THREE.TorusGeometry(.7 + i * .55, .09, 8, 30, 1.4), neon(NEON.pink, 1.8), 7.6, 5.4, .8, mv); m.rotation.z = Math.PI / 2 - .7; return m })

  // ---- สองหมู่บ้าน มี Router กลาง
  const two = grp(scene); city(two, -26); mountains(two, 0, -17); const plot = [-1, 1].map(s => { const o = grp(two, s * 7.8); mesh(rb(9.4, .5, 9, .1), s > 0 ? '#2F6B5E' : '#5B3F8C', 0, 0, 0, o); mesh(rb(9.5, .08, .08), neon(s > 0 ? NEON.green : NEON.pink), 0, .27, 4.5, o); return o })
  const src = pc(two, 0, -8.6, 0, -1); src.position.y = .25; const vh = grp(two, 7.8, .25, 0), web = server(two); { const a = switchBox(vh); a.position.set(-1.6, 0, 2); a.scale.setScalar(.8); pc(vh, 3, 1.2, -1.2, 1) } web.position.set(8.4, .25, 0); web.scale.setScalar(.95)
  { const o = grp(two, 0, 0, 1.6); mesh(rb(4.4, .5, 4.4, .1), '#7A4B2C', 0, 0, 0, o); mesh(rb(4.5, .08, .08), neon(NEON.gold), 0, .27, 2.2, o); routerBox(o).position.y = .25 }
  cable(two, [-7.1, .6, .8], [-1.4, .6, 1.8], NEON.gold); cable(two, [1.4, .6, 1.8], [6.6, .6, 1.4], NEON.gold); const gate = gateway(two); gate.position.set(-3.7, .2, 1.6); gate.rotation.y = -.75
  const far = letter(two, 'ถึง IP', '192.168.1.13'), out = letter(two, 'IP เครื่องเว็บ', 'MAC Gateway'), gAsk = letter(two, 'ขอถามหน่อย', 'MAC Gateway?'), gAns = letter(two, 'Gateway ตอบ', 'MAC ของฉัน')

  // ---- สรุป
  const sum = grp(scene), fest = fair(sum, -13), pads = [-5.4, 5.4].map((x, i) => { const o = grp(sum, x); mesh(cyl(3.9, 4, .3), '#4B3A78', 0, .15, 0, o); o.ring = mesh(cyl(4.04, 4.04, .1, 48), neon(i ? NEON.cyan : NEON.gold), 0, .22, 0, o); return grp(o, 0, .3) })
  { const a = idCard(pads[0], 'MAC address', MAC, '💻'); a.position.set(0, 3.1, 0); const b = laptop(pads[0], '🙂', HUE[0]); b.position.set(0, 0, .8); const h = house(pads[1], HUE[1], 'IP', NEON.gold); h.position.set(0, 0, -.4); h.scale.setScalar(1.1) }

  return {
    sets: { life, fac, vil, mv, two, sum },
    ground: { two: ['#1C2A66', 1], sum: ['#4A2A52', 0] },
    shot: l => ({
      two: ['life', ...(l.n ? [0, 4.8, 20.5, 0, 2.6, 0] : [0, 4, 16.5, 0, 2.5, 0])], mac: ['fac', ...(l.n === 1 ? [0, 6.6, 18.5, 0, 2.2, 0] : l.n ? [0, 3.6, 19.5, 0, 2.6, 0] : [0, 4, 16, 0, 2.3, 0])], ip: ['vil', 0, 7, 21, 0, 1.6, 0], move: ['mv', 0, 4.6, 20, 0, 2.6, 0],
      why: l.n ? ['vil', 0, 7, 21, 0, 1.6, 0] : ['two', 0, 6, 21.5, 0, 2.1, 0], arp: ['vil', 0, 7, 21, 0, 1.6, 0], gw: ['two', 0, 6, 21.5, 0, 2.1, 0], sum: l.n < 2 ? ['sum', 0, 5.2, 20, 0, 2.6, 0] : ['vil', 0, 7, 21, 0, 1.6, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'two') {
        const k = ease((p - .15) / .7), x = n === 0 ? -4.6 : n === 1 ? -4.4 + 8.4 * k : 4; oldH.visible = newH.visible = n > 0; lap.visible = n === 0; lap.position.set(0, 0, .6); me.position.x = x; me.position.z = n ? 2.4 : .8; me.scale.setScalar(1.15); me.base = 0; me.wave(t, n === 2 ? 1 : 0); if (n === 1) me.position.y = Math.abs(Math.sin(k * 26)) * .22
        ask.forEach((o, i) => { size(o, n ? 0 : 1.3 * pop((p - .15 - i * .2) * l.d / .6)); o.position.set(i ? 5.6 : 0, i ? 2.3 : 4.8, .8) }); size(my, n === 1 ? .85 : 0); my.position.set(x, 4.3, 2.4)
        adr.forEach((o, i) => { size(o, n === 2 ? (i ? pop((p - .4) * l.d / .6) : 1) : 0); o.position.set(i ? 7.6 : -7.6, 5.1, 1) })
      }
      if (v === 'mac') {
        belt.visible = press.visible = n === 1; size(comp, n ? 0 : 1.35); comp.position.set(-4.4, 0, 0); comp.who.wave(t, 0); size(mid, n ? 0 : 1.35 * pop((p - .25) * l.d / .7)); mid.position.set(3.6, 3, .6)
        const s = t * .45, f = s % 1; marks.forEach((m, i) => { m.position.x = ((i + s * 3) % 12) * 2 - 12 }); nics.forEach((o, i) => { const k = ((i + s) % 4) * 6 - 12; o.position.set(k, .95, 0); o.tag.visible = k > .1 }); head2.position.set(0, 1.9 + 1.7 * Math.min(1, Math.abs(f - (f > .5 ? 1 : 0)) * 5), 0)
        nib.forEach((o, i) => { size(o, n === 2 ? 1 : 0); size(o.ch, n === 2 ? pop((p - .15 - i * .03) * l.d / .5) : 0) })
      }
      if (v === 'move') {
        const k = n ? 1 : ease((p - .15) / .7), x = -4 + 8 * k; walker.scale.setScalar(1.1); walker.position.set(x, n ? 0 : Math.abs(Math.sin(k * 24)) * .2, 2.4); walker.rotation.y = n ? 0 : .5; own.position.set(x + .1, 1.05 + walker.position.y, 3.2); own.scale.setScalar(.75)
        mTag.position.set(Math.max(-1.8, Math.min(1.8, x)), 4.1, 2.4); iTag.forEach((o, i) => { size(o, i ? (n ? pop((p - .1) * l.d / .7) : 0) : n ? 0 : 1); o.position.set(Math.max(-1.8, Math.min(1.8, x)), 5.15, 2.4) }); waves.forEach((m, i) => { m.visible = k > .8 && (t * 2.2 - i + 9) % 3 < 2 })
      }
      if (v === 'why' && !n || v === 'gw') {
        const g = v === 'gw', PATH = [[-8.6, 3.8, 1.2], [-4, 3.4, 2.6], [0, 3.9, 3], [6.2, 3.2, 3]]; web.visible = gate.visible = g; vh.visible = !g; far.visible = !g; along(far, PATH, (p - .1) / .75); src.who.wave(t, 0)
        const G = [[-8.4, 3.8, 1.4], [-3.4, 2.4, 2.8], [-.4, 3.7, 2.8]]; gAsk.visible = g && !n && p < .5; along(gAsk, G, (p - .08) / .36); gAns.visible = g && !n && p >= .52; along(gAns, [...G].reverse(), (p - .54) / .34); out.visible = g && n === 1; along(out, G, (p - .1) / .6); for (const o of [gAsk, gAns]) o.scale.setScalar(1.15)
      }
      if (v === 'ip' || v === 'arp' || v === 'why' && n || v === 'sum' && n > 1) {
        const arp = v === 'arp', dup = v === 'sum', no = v === 'ip' && n === 1; pcs.forEach((o, i) => o.who.wave(t + i, v === 'ip' && !n || arp && n === 2 && i === 3 && p < .6 || v === 'why' && i === 3 && p > .85 || dup && n === 3 && i % 2 && p < .5 ? 1 : 0))
        ips.forEach((o, i) => size(o, (dup || no) && i % 2 ? 0 : v === 'ip' && !n ? pop((p - .1 - i * .12) * l.d / .6) : arp && n === 3 && i % 3 ? 0 : 1)); twin.forEach(o => size(o, dup || no ? 1.12 + Math.sin(t * 6) * .08 : 0))
        half.visible = arp && !n; half.position.set(0, 3.7, 2.4); half.scale.setScalar(pop((lt - .5) / .7))
        const asking = arp && n === 1; rings.forEach((m, i) => { const k = (t * .8 + i / 3) % 1; m.visible = asking && p < .4; m.scale.setScalar(.8 + k * 2.4) })
        shout.forEach((o, i) => { o.visible = asking && (i ? p > .4 : p < .4); along(o, i ? [hub, top[i]] : [top[0], hub], i ? (p - .42) / .25 : (p - .1) / .28); o.scale.setScalar(1.15) })
        reply.forEach((o, i) => { const from = i ? 1 : 3; o.visible = arp && n === 2 && !i || dup && n === 3; along(o, dup ? [top[from], [from === 1 ? -4 : 0, 2.6, 3], [i ? -5.6 : -2.6, .95, 5.4]] : [top[from], hub, [-6, 1.9, 3.8]], (p - .12) / .5); o.scale.setScalar(1.2) })
        size(memo, arp && n === 3 ? 1.35 * pop(lt / .8) : 0); memo.position.set(0, 0, 3); sw.visible = !(arp && n === 3); given.visible = v === 'why'; along(given, [[0, 4.4, -3], hub, [3.4, 1.5, 4.4], [6.4, 2.2, 3.6]], (p - .1) / .7)
      }
      if (v === 'sum' && n < 2) { fest.tick(t); [1, n ? pop(lt / .8) : 0].forEach((k, i) => { size(pads[i], k); pads[i].parent.ring.visible = i === n }) }
    },
    overlay(l, lt, p, { pill, tag, head }) {
      const { v, n } = l
      const names = () => ['คอมเรา', 'คอม 1', 'คอม 2', 'คอม 3'].forEach((s, i) => tag(s, spot[i][0], i % 3 ? -.1 : -.3, spot[i][1] + 1.9, HUE[i], 26))
      if (v === 'two') head(['ทำไมมีที่อยู่ 2 แบบ?', 'เลขบัตรประชาชน ไม่เปลี่ยน', 'บ้านเลขที่ เปลี่ยนตามบ้าน'][n])
      if (v === 'mac') { head(['MAC = เลขบัตรประชาชนของเครื่อง', 'ฝังมาจากโรงงาน', '48 bit = 12 ตัว'][n]); if (n === 1) tag('การ์ดแลน (NIC)', 0, -.3, 3.4, HUE[3], 34); if (n === 2) pill('ไฟ 4 ดวง (4 bit) = 1 ตัว', 640, 560, 34, HUE[0]) }
      if (v === 'ip') { head(['IP = บ้านเลขที่ของเครื่อง', 'IP ห้ามซ้ำในหมู่บ้านเดียวกัน'][n]); names(); if (n && p > .3) pill('เลขซ้ำกัน!', 640, 560, 34, RED) }
      if (v === 'move') { head(['ย้ายไปต่อไวไฟที่ร้านกาแฟ', 'IP เปลี่ยน แต่ MAC เดิม'][n]); if (n) pill('IP ใหม่ / MAC เลขเดิม', 640, 560, 34, GREEN) }
      if (v === 'why') { head(['ข้ามหมู่บ้าน: ดู IP', 'ในหมู่บ้าน: ดู MAC'][n]); if (n) names(); else { tag('หมู่บ้านอื่น', -7.8, -.2, 5, HUE[2], 28); tag('หมู่บ้านปลายทาง', 7.4, -.2, 5, HUE[3], 28) } }
      if (v === 'arp') { head(['รู้ IP แต่ไม่รู้ MAC', 'broadcast = ถามทุกเครื่อง', 'unicast = ตอบเครื่องเดียว', 'ARP = ตะโกนถามหา MAC'][n]); if (n < 3) names(); if (n === 1) pill('ใครใช้ 192.168.1.13 ?', 640, 560, 34, HUE[2]) }
      if (v === 'gw') { head(['นอกหมู่บ้าน: ถามหา MAC ของ Gateway', 'ยื่นกล่องให้ Gateway'][n]); tag('หมู่บ้านเรา', -7.8, -.2, 5, HUE[2], 28); tag('นอกหมู่บ้าน', 7.8, -.2, 5, HUE[3], 28); tag('Gateway', -3.7, 5, 1.6, RED, 28); if (n) pill('IP ผู้รับ = เครื่องเว็บ เหมือนเดิม', 640, 560, 30, GREEN) }
      if (v === 'sum') { if (n < 2) { head('สรุป'); tag('MAC = ยื่นของในหมู่บ้าน', -5.4, 0, 4.6, HUE[0], 30); if (n) tag('IP = ส่งข้ามหมู่บ้าน', 5.4, 0, 4.6, HUE[1], 30) } else { head(n === 2 ? 'ถ้า IP ซ้ำกัน จะเกิดอะไรขึ้น?' : 'คำตอบ: ไม่รู้ว่าใครตัวจริง'); names(); if (n === 3) pill('ตอบมา 2 เครื่อง ส่งให้ใครดี?', 640, 560, 34, RED) } }
    },
  }
}
