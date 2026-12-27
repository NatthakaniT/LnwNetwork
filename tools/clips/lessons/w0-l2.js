// บท "HTML เบื้องต้น": ข้างในหน้าเว็บคือข้อความ -> ติดฉลาก (tag) -> เปิดกล่องปิดฝา -> tag ที่ใช้บ่อย -> สติกเกอร์ (attribute) -> ทั้งไฟล์
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, along, chedi, city, clamp, cross, cyl, ease, face, fair, grp, lanterns, mesh, mountains, neon, person, pop, rb, sign, size, street, tex } from '../lib.js'

const MONO = 'Consolas, Kanit', PINK = '#FF8CC6', GOLD = '#FFD15C'
/** แผ่นป้ายใหญ่ มีขอบนีออน */
const panel = (p, w, h, draw, glow = NEON.cyan) => { const o = grp(p); mesh(rb(w + .24, h + .24, .2, .1), neon(glow, 1.3), 0, 0, 0, o); face(w, h, tex(w * 110, h * 110, draw), 0, 0, .11, o, .96); return o }
/** จอโค้ด: tag สีชมพู ค่าในเครื่องหมายคำพูดสีทอง ข้อความสีครีม */
const code = (p, w, h, lines, glow, q = 62) => panel(p, w, h, (g, W, H) => {
  g.fillStyle = '#1B1036'; g.fillRect(0, 0, W, H); g.textAlign = 'left'; g.font = `700 ${q}px ${MONO}`
  const k = Math.min(1, (W - 70) / Math.max(...lines.map(l => g.measureText(l).width))); g.font = `700 ${q * k}px ${MONO}`
  lines.forEach((l, i) => { let x = 36; for (const s of l.split(/(<[^>]*>)/).flatMap(a => a[0] === '<' ? a.split(/("[^"]*")/) : [a])) { g.fillStyle = s[0] === '"' ? GOLD : /[<>]/.test(s) ? PINK : CREAM; g.fillText(s, x, H * (i + .5) / lines.length + 4); x += g.measureText(s).width } })
}, glow)
/** หน้าเว็บที่ browser วาด แบบไม่มี CSS */
const web = (p, w, h, items, glow = NEON.gold) => panel(p, w, h, (g, W) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, 2000); g.fillStyle = '#D5D0E6'; g.fillRect(0, 0, W, 62); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 34, 31, 10, 0, 7); g.fill() })
  g.textAlign = 'left'; let y = 62
  for (const [t, s] of items) { const big = t === 'h1', q = big ? 84 : t === 'img' ? 190 : 54; y += q * .85; g.font = `${big ? 800 : 500} ${q}px Kanit,"Segoe UI Emoji"`; g.fillStyle = t === 'a' ? '#1a4fd6' : '#111'; const x = t === 'li' ? 92 : 36; if (t === 'li') { g.beginPath(); g.arc(58, y, 9, 0, 7); g.fill() } g.fillText(s, x, y, W - x - 20); if (t === 'a') g.fillRect(x, y + 32, g.measureText(s).width, 5); y += q * .8 }
}, glow)
/** กล่องเปิดหน้า มีฝาพับด้านบน: lid(0 = เปิด 1 = ปิด) */
function crate(p, w, h, d, c, glow) {
  const o = grp(p); mesh(rb(w, .16, d, .04), c, 0, .08, 0, o); mesh(rb(w, h, .16, .04), c, 0, h / 2, -d / 2, o); for (const s of [-1, 1]) mesh(rb(.16, h, d, .04), c, s * w / 2, h / 2, 0, o); mesh(rb(w + .1, .3, .16, .04), c, 0, .15, d / 2, o); mesh(rb(w + .14, .08, .08), neon(glow), 0, .32, d / 2 + .06, o)
  const hinge = grp(o, 0, h, -d / 2); mesh(rb(w + .2, .18, d + .2, .04), c, 0, .05, d / 2, hinge); mesh(rb(w + .24, .08, .08), neon(glow), 0, .05, d + .1, hinge); o.lid = k => { hinge.rotation.x = -(1 - k) * 1.9 }; o.lid(1); return o
}
const word = (p, s, w, h = 1.1, bold = 1) => panel(p, w, h, (g, W, H) => { g.fillStyle = '#FFF8E4'; g.fillRect(0, 0, W, H); g.fillStyle = INK; const q = H * .62; g.font = `${bold ? 800 : 500} ${q}px Kanit,"Segoe UI Emoji"`; g.fillText(s, W / 2, H / 2 + q * .05, W - 24) }, NEON.gold)
const label = (p, s, w, h, c = NEON.pink) => { const o = grp(p); sign(o, s, w, h, c); return o }

const PAGE = [['h1', 'ร้านตามสั่ง'], ['p', 'เปิดทุกวัน'], ['li', 'ข้าวกะเพรา'], ['li', 'ข้าวผัด']]
const SRC = ['<h1>ร้านตามสั่ง</h1>', '<p>เปิดทุกวัน</p>', '<li>ข้าวกะเพรา</li>', '<li>ข้าวผัด</li>']

export default function build(scene) {
  // ---- ข้างในหน้าเว็บ
  const ask = grp(scene); street(ask, -12)
  const src = code(ask, 8.4, 5, SRC, NEON.pink, 78), shots = [1, 2, 3, 4].map(k => web(ask, 7.6, 5, PAGE.slice(0, k))), blank = web(ask, 7.6, 5, []), kid = person(ask, LOOK[0]); kid.position.set(-8.6, 0, 2.4); kid.rotation.y = .5
  const scan = mesh(rb(8.7, 1.2, .06), neon(NEON.cyan, 1), 0, 0, 0, ask); scan.material = scan.material.clone(); scan.material.transparent = true; scan.material.opacity = .28

  // ---- กล่องติดฉลาก
  const bx = grp(scene); city(bx, -24); lanterns(bx, [-15, 8.6, -5], [15, 8.6, -5], 1.4, 13); mesh(rb(21, .5, 4, .1), '#7A4B2C', 0, .25, 0, bx); mesh(rb(21.1, .08, .08), neon(NEON.gold), 0, .5, 2, bx)
  const four = [['<h1>', 'หัวข้อ', '#1767C4'], ['<p>', 'ย่อหน้า', '#C2401A'], ['<ul>', 'รายการ', '#9A2FB8'], ['<img>', 'รูป', '#0A766C']].map(([t, th, c], i) => {
    const o = grp(bx, -7.2 + i * 4.8, .5, 0); mesh(rb(3.3, 2.3, 2.4, .12), '#D9914E', 0, 1.15, 0, o); mesh(rb(3.4, .3, 2.5, .08), '#B97237', 0, 2.35, 0, o)
    const q = face(1.7, 1.7, tex(200, 200, (g, w) => { g.fillStyle = INK; g.font = '800 180px Kanit'; g.fillText('?', w / 2, w / 2 + 10) }), 0, 1.15, 1.22, o), tag = label(o, t, 2.8, 1.2, [NEON.cyan, NEON.gold, NEON.pink, NEON.green][i]); tag.position.set(0, 1.15, 1.3)
    const out = panel(o, 3.7, 2.5, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; if (i === 0) { g.font = '800 104px Kanit'; g.fillText('หัวข้อ', w / 2, h / 2 + 8) } if (i === 1) { g.font = '500 46px Kanit'; ['ข้อความทั่วไป', 'อ่านต่อกัน', 'หลายบรรทัด'].forEach((s, k) => g.fillText(s, w / 2, 62 + k * 74)) } if (i === 2) { g.font = '500 58px Kanit'; g.textAlign = 'left'; ['ข้อแรก', 'ข้อสอง', 'ข้อสาม'].forEach((s, k) => { g.beginPath(); g.arc(76, 62 + k * 74, 10, 0, 7); g.fill(); g.fillText(s, 112, 64 + k * 74) }) } if (i === 3) { g.font = '180px "Segoe UI Emoji"'; g.fillText('🍛', w / 2, h / 2 + 12) } }, NEON.gold)
    out.position.set(0, 4.35, .4); return { q, tag, out, th, c }
  })
  const cooks = person(bx, LOOK[1]); cooks.position.set(-10.9, 0, 3); cooks.rotation.y = .5

  // ---- เปิดกล่อง ปิดฝา
  const tg = grp(scene); street(tg, -13)
  const big = crate(tg, 8, 3.2, 3.4, '#1767C4', NEON.cyan), a1 = label(tg, '<h1>', 3.3, 1.5, NEON.green), a2 = label(tg, '</h1>', 3.7, 1.5, NEON.pink), inn = word(tg, 'ร้านตามสั่ง', 4.6, 1.5), next = word(tg, 'เปิดทุกวัน', 3.6, 1.15, 0), nextBig = word(tg, 'เปิดทุกวัน', 4.6, 1.5), oops = cross(tg)

  // ---- tag ที่ใช้บ่อย
  const kd = grp(scene), fest = fair(kd, -13)
  const cs = [code(kd, 9, 2.2, ['<h1>ร้านตามสั่ง</h1>'], NEON.cyan, 100), code(kd, 9, 2.2, ['<p>เปิดทุกวัน</p>'], NEON.pink, 100)], ws = [web(kd, 7.4, 4, PAGE.slice(0, 1)), web(kd, 7.4, 4, PAGE.slice(0, 2))]
  const ul = crate(kd, 11, 3, 3.6, '#7A2A96', NEON.pink); ul.lid(0); const ulS = label(kd, '<ul>', 2.8, 1.2, NEON.pink)
  const lis = ['ข้าวกะเพรา', 'ข้าวผัด', 'ต้มยำ'].map((s, i) => { const o = grp(kd); mesh(rb(3.1, 1.9, 1.6, .1), ['#C2401A', '#0A766C', '#1767C4'][i], 0, .95, 0, o); const w = word(o, s, 2.7, .8); w.position.set(0, .6, .86); const t = label(o, '<li>', 1.7, .75, NEON.gold); t.position.set(0, 1.55, .86); return o })

  // ---- สติกเกอร์ = attribute
  const at = grp(scene); city(at, -26); mountains(at, 0, -18); mesh(cyl(5.2, 5.4, .4), '#2F6B5E', -5.2, .2, 0, at); mesh(cyl(5.45, 5.45, .08, 60), neon(NEON.green), -5.2, .3, 0, at)
  const pk = grp(at, -5.2, .4, 0); mesh(rb(6.6, 4.4, 2.6, .14), '#D9914E', 0, 2.2, 0, pk); mesh(rb(6.7, .16, 2.7), neon(NEON.pink, 1.2), 0, 4.2, 0, pk)
  const tA = label(at, '<a>', 2.6, 1.2, NEON.cyan), tI = label(at, '<img>', 3.1, 1.2, NEON.green); for (const o of [tA, tI]) o.position.set(-5.2, 3.8, 1.5)
  const stick = [['href="menu.html"', NEON.pink], ['src="kaprao.jpg"', NEON.cyan], ['alt="ข้าวกะเพรา"', NEON.gold], ['รายละเอียดเพิ่ม', NEON.gold]].map(([s, c]) => panel(at, 5.7, .95, (g, W, H) => { g.fillStyle = '#FFF8E4'; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.font = `700 62px ${MONO}`; g.fillText(s, W / 2, H / 2 + 3, W - 30) }, c))
  const wa = web(at, 7.4, 4.4, [['h1', 'ร้านตามสั่ง'], ['a', 'ดูเมนู']]), wm = web(at, 7.4, 4.4, [['h1', 'เมนูของร้าน'], ['li', 'ข้าวกะเพรา'], ['li', 'ข้าวผัด']]), wi = web(at, 7.4, 4.4, [['img', '🍛'], ['p', 'ข้าวกะเพรา 50 บาท']]), one = code(at, 12.4, 1.5, ['<img src="kaprao.jpg" alt="ข้าวกะเพรา">'], NEON.cyan, 70), noEnd = label(at, '</img>', 3.4, 1.2, NEON.red), noX = cross(at)
  const hand = face(1.5, 1.5, tex(256, 256, (g, w) => { g.font = '200px "Segoe UI Emoji"'; g.fillText('👆', w / 2, w / 2 + 10) }), 0, 0, 0, at)

  // ---- ทั้งไฟล์: กล่องซ้อนกล่อง
  const pg = grp(scene); city(pg, -26); { const c = chedi(pg); c.position.set(-12, 0, -13); const e = chedi(pg); e.position.set(12, 0, -13) }
  const layer = (w, h, y, z, c, glow, s, sw) => { const o = grp(pg, 0, y, z); mesh(rb(w, h, .4, .12), c, 0, 0, 0, o); mesh(rb(w + .14, h + .14, .16, .12), neon(glow, 1.4), 0, 0, -.16, o); const t = label(o, s, sw, .85, glow); t.position.set(-w / 2 + sw / 2 + .25, h / 2 - .55, .3); return o }
  const L1 = layer(14, 7, 3.75, -1, '#2A1B5C', NEON.pink, '<html>', 2.5), L2 = layer(13, 1.7, 5.05, -.4, '#0A5B6C', NEON.cyan, '<head>', 2.5), L3 = layer(13, 3.6, 2.2, -.4, '#7A3A12', NEON.gold, '<body>', 2.5)
  const ti = word(L2, 'ชื่อบนแท็บ: ร้านตามสั่ง', 7, .85); ti.position.set(1.9, -.1, .3); const inB = [['ร้านตามสั่ง', 6.4, 1, 1], ['เปิดทุกวัน', 4.6, .75, 0], ['• ข้าวกะเพรา   • ข้าวผัด', 7, .75, 0]].map(([s, w, h, b], i) => { const o = word(L3, s, w, h, b); o.position.set(1.6, 1.05 - i * 1.12, .3); return o })

  // ---- สรุป
  const sm = grp(scene), fest2 = fair(sm, -13), sc = crate(sm, 7.6, 3, 3.2, '#C2401A', NEON.gold), s1 = label(sm, '<tag>', 3.2, 1.3, NEON.green), s2 = label(sm, '</tag>', 3.5, 1.3, NEON.pink), sw = word(sm, 'ข้อความ', 4, 1.3), sa = label(sm, 'attribute', 3.6, 1, NEON.cyan), pals = [-1, 1].map((s, i) => { const o = person(sm, LOOK[i * 2 + 1]); o.position.set(s * 9.4, 0, 2.2); o.rotation.y = -s * .4; return o })

  return {
    sets: { ask, bx, tg, kd, at, pg, sm },
    ground: { kd: ['#4A2A52', 0], at: ['#1C2A66', 1], sm: ['#4A2A52', 0], pg: ['#2A2A78', 0] },
    shot: l => ({
      ask: ['ask', ...(l.n < 2 ? [0, 4.2, 16, 0, 3.1, 0] : [0, 4.6, 19.5, 0, 3, 0])], box: ['bx', ...(l.n === 2 ? [0, 5.6, 20.5, 0, 3, 0] : [0, 5, 18.5, 0, 2.3, 0])],
      tag: ['tg', ...(l.n === 1 ? [0, 4.2, 15, 0, 3, 0] : [0, 6.4, 18, 0, 2.7, 0])], kind: ['kd', ...(l.n < 2 ? [0, 4.4, 19.5, 0, 3.2, 0] : [0, 7, 18.5, 0, 2.3, 0])], attr: ['at', 0, 4.8, 20.5, 0, 3, 0], page: ['pg', 0, 4.2, 18.5, 0, 3.5, 0],
      sum: l.n < 2 ? ['sm', 0, 6, 18.5, 0, 2.6, 0] : ['tg', 0, 6.4, 18, 0, 2.7, 0],
    })[l.v],
    frame(l, lt, p, t) {
      const { v, n } = l
      if (v === 'ask') {
        const two = n === 2, flip = n === 1 ? ease((p - .08) / .16) : 0, row = Math.min(3, Math.floor((p - .1) / .2)); kid.visible = n === 0; kid.wave(t, 1)
        src.visible = two || n === 1 && flip > .5; src.position.set(two ? -5 : 0, 3.3, 0); src.rotation.y = n === 1 ? (1 - flip) * -Math.PI : 0; src.scale.setScalar(two ? 1 : 1.12)
        shots.forEach((o, i) => { o.visible = two ? i === row : i === 3 && n < 2 && flip <= .5; o.position.set(two ? 5 : 0, 3.3, 0); o.rotation.y = two ? 0 : flip * Math.PI; o.scale.setScalar(two ? 1 : 1.12 * (n ? 1 : pop(lt / .8))) }); blank.visible = two && p < .1; blank.position.set(5, 3.3, 0)
        scan.visible = two && p > .08 && p < .94; scan.position.set(-5, 5.17 - Math.max(0, row) * 1.25, .2)
      }
      if (v === 'box') { cooks.visible = n < 2; cooks.wave(t, n === 0 ? .5 : 1); four.forEach(({ q, tag, out }, i) => { const k = n === 0 ? 0 : n === 1 ? pop((p - .15 - i * .13) * l.d / .6) * (p > .15 + i * .13) : 1; size(tag, k); q.visible = k < .3; size(out, n === 2 ? pop((p - .1 - i * .15) * l.d / .6) * (p > .1 + i * .15) : 0) }) }
      if (v === 'tag' || (v === 'sum' && n > 1)) {
        const m = v === 'sum' ? n + 1 : n, bad = m > 1
        big.visible = m !== 1; big.lid(m === 0 ? ease((p - .68) / .16) : 0); inn.visible = m !== 1; if (m === 0) along(inn, [[0, 6.6, .4], [0, 1.45, .4]], (p - .3) / .22); else inn.position.set(0, bad ? 2.45 : 1.45, .4); inn.scale.setScalar(bad ? .82 : 1); inn.scale.setScalar(bad ? .8 : 1)
        size(a1, m === 1 ? 1.6 : pop((p - .12) * l.d / .6) * (p > .12) || Number(bad)); a1.position.set(m === 1 ? -3.6 : -6.4, m === 1 ? 3.2 : 2, m === 1 ? 1 : 1.4)
        size(a2, m === 1 ? 1.6 * pop((p - .15) * l.d / .7) * (p > .15) : bad ? 0 : pop((p - .66) * l.d / .6) * (p > .66)); a2.position.set(m === 1 ? 3.6 : 6.5, m === 1 ? 3.2 : 2, m === 1 ? 1 : 1.4)
        const k = m === 4 ? 1 : m === 3 ? 0 : clamp((p - .3) / .3); next.visible = bad && k < 1; along(next, [[7.6, 3, 1.6], [4.6, 5, 1.2], [2, 1.5, .8]], k); nextBig.visible = bad && k >= 1; nextBig.position.set(0, .95, .6); nextBig.scale.setScalar(.82); nextBig.scale.setScalar(.8 * (m === 4 ? 1 + .06 * Math.sin(t * 4) : pop((p - .6) * l.d / .6)))
        size(oops, bad && m !== 4 ? pop((p - (m === 3 ? .05 : .12)) * l.d / .5) * .6 : 0); oops.position.set(6.6, m === 3 ? 1.2 : 1, 2)
      }
      if (v === 'kind') {
        fest.tick(t); const a = n < 2; cs.forEach((o, i) => { size(o, i === n ? pop(lt / .7) : 0); o.position.set(-5.2, 3.3, .6) }); ws.forEach((o, i) => { size(o, i === n ? pop((p - .3) * l.d / .7) * (p > .3) || 0 : 0); o.position.set(5.8, 3.3, 0) })
        ul.visible = !a; size(ulS, a ? 0 : 1); ulS.position.set(-7.4, 1.9, 1.5); lis.forEach((o, i) => { o.visible = !a; const q = n === 3 ? 1 : clamp((p - .25 - i * .18) / .14); o.visible = !a && q > 0; o.position.set(-3.5 + i * 3.5, .18 + (1 - ease(q)) * 5, .3); o.rotation.y = n === 3 ? Math.sin(t * 2 + i) * .06 : 0 })
      }
      if (v === 'attr') {
        const link = n === 1, img = n > 1, last = n === 3; pk.visible = !last; size(tA, n < 2 ? 1 : 0); size(tI, n === 2 ? 1 : 0)
        const on = [link ? .1 : 9, n === 2 ? .15 : 9, n === 2 ? .5 : 9, n === 0 ? .35 : 9]; stick.forEach((o, i) => { size(o, p > on[i] ? pop((p - on[i]) * l.d / .6) : 0); o.position.set(-5.2, i === 2 ? 1.15 : i === 3 ? 2 : 2.45, 1.5); o.rotation.z = -.03 })
        const click = p > .75; size(wa, link && !click ? 1 : 0); size(wm, link && click ? 1 : 0); size(wi, n === 2 ? pop((p - .3) * l.d / .7) * (p > .3) : 0); for (const o of [wa, wm, wi]) o.position.set(5.8, 3.2, 0)
        hand.visible = link; const k = ease((p - .4) / .28); hand.position.set(7.5 - 3.8 * k, .6 + 1.2 * k, .6); size(one, last ? pop(lt / .7) * 1.2 : 0); one.position.set(0, 4.2, 0); size(noEnd, last && p > .35 ? pop((p - .35) * l.d / .6) * 1.1 : 0); noEnd.position.set(0, 1.7, .6); size(noX, last && p > .55 ? pop((p - .55) * l.d / .5) * .8 : 0); noX.position.set(0, 1.7, 1.2)
      }
      if (v === 'page') { size(L1, n ? 1 : pop(lt / .8)); size(L2, n ? 1 + (p < .5 ? .03 * Math.sin(t * 5) : 0) : pop((p - .35) * l.d / .7) * (p > .35)); size(L3, n ? 1 + (p >= .6 ? .02 * Math.sin(t * 5) : 0) : pop((p - .6) * l.d / .7) * (p > .6)); size(ti, n ? pop((p - .1) * l.d / .6) * (p > .1) : 0); inB.forEach((o, i) => size(o, n ? pop((p - .55 - i * .08) * l.d / .6) * (p > .55 + i * .08) : 0)) }
      if (v === 'sum' && n < 2) { fest2.tick(t); pals.forEach((o, i) => o.wave(t + i, 1)); sc.lid(n ? 1 - ease((p - .02) / .1) + ease((p - .3) / .12) : 0); sw.position.set(0, 1.35, .4); size(s1, n ? 1 : pop((p - .45) * l.d / .6) * (p > .45)); s1.position.set(-5.9, 1.9, 1.4); size(s2, n ? pop((p - .28) * l.d / .6) * (p > .28) : 0); s2.position.set(6, 1.9, 1.4); size(sa, n ? pop((p - .68) * l.d / .6) * (p > .68) : 0); sa.position.set(-5.9, .75, 1.7) }
    },
    overlay(l, lt, p, { pill, tag, head }) {
      const { v, n } = l
      if (v === 'ask') { head(['ข้างในหน้าเว็บ เป็นยังไง?', 'HTML = ข้อความธรรมดา', 'browser อ่าน แล้ววาด'][n]); if (n === 2) { tag('HTML', -5, .2, 0, HUE[2]); tag('หน้าเว็บ', 5, .2, 0, HUE[1]) } }
      if (v === 'box') { head(['ไม่มีฉลาก ไม่รู้ว่าอะไร', 'tag = ฉลาก', 'เห็นฉลาก ก็วาดถูก'][n]); if (n) four.forEach(({ th, c }, i) => { if (n === 2 || p > .15 + i * .13) tag(th, -7.2 + i * 4.8, 0, 3, c, 28) }) }
      if (v === 'tag') { head(['ตัวเปิด กับ ตัวปิด', 'ตัวปิด มีเครื่องหมาย /', 'ลืมปิด = ไหลรวมกัน'][n]); if (n === 0) { if (p > .12) tag('เปิดกล่อง', -6.4, .7, 1.6, GREEN, 28); if (p > .66) tag('ปิดฝา', 6.5, .7, 1.6, HUE[2], 28) } if (n === 1) { tag('ตัวเปิด', -3.6, 1.2, 1, GREEN); if (p > .15) tag('ตัวปิด', 3.6, 1.2, 1, HUE[2]) } if (n === 2) { tag('ไม่มีตัวปิด', 6.6, 0, 2.4, RED, 28); if (p > .7) tag('ตัวใหญ่ไปด้วย', 2, .2, 2.6, RED, 28) } }
      if (v === 'kind') { head(['h1 = หัวข้อใหญ่สุด', 'p = ย่อหน้า', 'ul = รายการ  li = ทีละข้อ', 'ซ้อน tag = กล่องในกล่อง'][n]); if (n < 2) { tag('เขียนแบบนี้', -5.2, 1.2, .6, HUE[2]); if (p > .3) tag('ได้แบบนี้', 5.8, .5, 0, HUE[1]) } if (n === 3) pill('ปิดกล่องเล็กก่อน แล้วค่อยปิดกล่องใหญ่', 640, 555, 30, GREEN) }
      if (v === 'attr') { head(['attribute = สติกเกอร์บนกล่อง', 'href = กดแล้วไปไหน', 'src = รูปอยู่ไหน  alt = รูปอะไร', 'img ไม่มีตัวปิด'][n]); if (n === 1 && p > .75) tag('ไปหน้าเมนูแล้ว', 5.8, .3, 0, GREEN) }
      if (v === 'page') { head(['ทั้งไฟล์ = กล่องซ้อนกัน', 'head = ข้อมูลของหน้า  body = ที่เราเห็น'][n]) }
      if (v === 'sum') { head(['HTML = ข้อความติดฉลาก', 'เปิด ปิด ซ้อน ติดเพิ่ม', 'ลืมปิด h1 จะเป็นยังไง?', 'คำตอบ: ตัวใหญ่ไปด้วย'][n]); if (n > 1) tag(n === 2 ? 'ไม่มีตัวปิด' : 'ยังอยู่ในกล่อง h1', n === 2 ? 6.6 : 2, n === 2 ? 0 : .2, 2.5, RED, 28) }
    },
  }
}
