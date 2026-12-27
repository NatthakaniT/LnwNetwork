// ชุดฉากของวิชาเว็บ: บอกแค่ว่าประโยคไหนมีของอะไรอยู่ตรงไหน ที่เหลือ (เด้งเข้า เลื่อน หายไป) ทำให้เอง
// stage({ ช่วง: { place, cam?, make: { ชื่อ: p => ของ }, lines: [{ head, show: { ชื่อ: [x, y, scale?, delay?, z?] }, tags: [[ข้อความ, x, y, สี?, delay?]], move? }] } })
//   ของที่อยู่ต่อจากประโยคก่อนจะเลื่อนไปที่ใหม่ ของใหม่เด้งเข้า ของที่ไม่อยู่แล้วหดหาย / delay = สัดส่วนเวลาในประโยค 0..1
//   show แบบ { from: [x, y], to: [x, y], s, a, b, up } = ของที่บินจากจุดหนึ่งไปอีกจุด ระหว่าง a..b ของประโยค
//   พื้นที่เห็นที่ z=0: x -12..12, y 0..7 (หัวเรื่องอยู่เหนือ y 7.3)
import { CREAM, GREEN, HUE, INK, LOOK, NEON, RED, card, city, clamp, cross, chedi, cyl, ease, face, fair, grp, lanterns, laptop, mesh, mountains, neon, person, pop, prang, rb, server, sign, size, street, tex } from './lib.js'

const MONO = 'Consolas, Kanit', PINK = '#FF8CC6', GOLD = '#FFD15C', CYAN = '#7FE3FF', GREY = '#9C8FC4'
const EMO = 'Kanit,"Segoe UI Emoji"'

/** แผ่นป้ายใหญ่ มีขอบนีออน draw(g, W, H) วาดที่ 110 px ต่อหน่วย */
export const panel = (w, h, draw, glow = NEON.cyan) => p => { const o = grp(p); mesh(rb(w + .24, h + .24, .2, .1), neon(glow, 1.3), 0, 0, 0, o); face(w, h, tex(w * 110, h * 110, draw), 0, 0, .11, o, .96); return o }

const TOKEN = /(\/\*.*?\*\/|\/\/.*$|--.*$|"[^"]*"|'[^']*'|`[^`]*`|<\/?[A-Za-z][\w.-]*|\/?>|\b(?:const|let|if|else|for|of|function|return|await|async|import|from|export|default|SELECT|FROM|WHERE|ORDER BY|DESC|INSERT INTO|VALUES|AND|npm|install|run)\b|\b\d+(?:px|rem|fr|%)?|[A-Za-z-]+(?=:\s))/
/** จอโค้ด: ย่อให้พอดีกรอบเอง lines = บรรทัด, hot = บรรทัดที่กำลังพูดถึง (มีแถบไฮไลต์) */
export const code = (w, h, lines, glow = NEON.pink, q = 58, hot = []) => panel(w, h, (g, W, H) => {
  g.fillStyle = '#1B1036'; g.fillRect(0, 0, W, H); g.textAlign = 'left'; g.font = `700 ${q}px ${MONO}`
  const k = Math.min(1, (W - 70) / Math.max(...lines.map(l => g.measureText(l).width)), H / lines.length / (q * 1.25)); g.font = `700 ${q * k}px ${MONO}`
  const step = Math.min(H / lines.length, q * k * 1.75), top = (H - step * lines.length) / 2
  lines.forEach((l, i) => {
    const y = top + step * (i + .5)
    if (hot.includes(i)) { g.fillStyle = '#0B7A8F'; g.fillRect(0, y - step / 2, W, step) }
    let x = 36
    for (const s of l.split(TOKEN)) { if (!s) continue; g.fillStyle = /^(\/\*|\/\/|--.)/.test(s) ? GREY : /^["'`]/.test(s) || /^\d/.test(s) ? GOLD : /^(<\/?[A-Za-z]|\/?>$)/.test(s) ? PINK : TOKEN.test(s) && /^[A-Za-z]/.test(s) ? CYAN : CREAM; g.fillText(s, x, y + 4); x += g.measureText(s).width }
  })
}, glow)

/** หน้าเว็บ: วาดเองด้วยตัวช่วย u: u.t(ข้อความ, x, y, ขนาด, {c, b, a}) u.r(x, y, w, h, สี, มุม, ขอบ) u.b(ข้อความ, x, y, w, h, สีพื้น, สีตัวอักษร) */
export const web = (w, h, draw, glow = NEON.gold) => panel(w, h, (g, W, H) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = '#D5D0E6'; g.fillRect(0, 0, W, 54);['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 32, 27, 9, 0, 7); g.fill() })
  g.save(); g.translate(0, 54); draw(kit(g), W, H - 54); g.restore()
}, glow)
export const kit = g => {
  const u = {
    g, t: (s, x, y, q, { c = '#111', b = 0, a = 'left', w } = {}) => { g.textAlign = a; g.font = `${b ? 800 : 500} ${q}px ${EMO}`; g.fillStyle = c; g.fillText(s, x, y, w) },
    r: (x, y, w, h, c, r = 0, edge) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (c) { g.fillStyle = c; g.fill() } if (edge) { g.strokeStyle = edge; g.lineWidth = 5; g.stroke() } },
    b: (s, x, y, w, h, c = '#0d6efd', f = '#fff', r = 14) => { u.r(x, y, w, h, c, r); u.t(s, x + w / 2, y + h / 2 + 3, h * .5, { c: f, b: 1, a: 'center', w: w - 16 }) },
  }
  return u
}
/** ตาราง: rows[0] = หัวตาราง, hot = แถวที่ไฮไลต์ (นับหัวเป็น 0), dim = แถวที่จาง */
export const table = (w, h, rows, { hot = [], dim = [], cols, glow = NEON.cyan } = {}) => panel(w, h, (g, W, H) => {
  const u = kit(g), rh = H / rows.length, n = rows[0].length, cw = cols ?? rows[0].map(() => 1 / n)
  rows.forEach((r, i) => {
    g.globalAlpha = 1; g.fillStyle = i === 0 ? HUE[0] : hot.includes(i) ? '#FFD15C' : i % 2 ? '#FFF8E4' : '#F1E6CB'; g.fillRect(0, i * rh, W, rh); g.globalAlpha = dim.includes(i) ? .25 : 1
    let x = 0; r.forEach((c, j) => { u.t(String(c), (x + cw[j] / 2) * W, (i + .5) * rh + 3, Math.min(rh * .55, 62), { a: 'center', b: i === 0 ? 1 : 0, c: i === 0 ? '#fff' : INK, w: cw[j] * W - 16 }); x += cw[j] })
  }); g.globalAlpha = 1
}, glow)

/** กระดาษข้อความสีครีม */
export const word = (s, w = 4, h = 1.1, bold = 1) => panel(w, h, (g, W, H) => { g.fillStyle = '#FFF8E4'; g.fillRect(0, 0, W, H); kit(g).t(s, W / 2, H / 2 + H * .03, H * .6, { b: bold, a: 'center', c: INK, w: W - 24 }) }, NEON.gold)
/** ป้ายไฟนีออน */
export const label = (s, w = 3.4, h = 1.2, c = NEON.pink) => p => { const o = grp(p); sign(o, s, w, h, c); return o }
export const emoji = (s, w = 2.4) => p => { const o = grp(p); face(w, w, tex(300, 300, (g, W) => { g.font = `220px ${EMO}`; g.fillText(s, W / 2, W / 2 + 14) }), 0, 0, 0, o); return o }
export const no = (k = .6) => p => { const o = grp(p); cross(o).scale.setScalar(k); return o }
/** คน (จุดยืน = เท้า) โบกมือเอง side: -1 หันขวา, 1 หันซ้าย */
export const man = (i = 0, side = -1) => p => { const o = grp(p), m = person(o, LOOK[i]); m.rotation.y = -side * .45; o.tick = t => m.wave(t + i, 1); return o }
export const pcard = (icon, s, c = HUE[0]) => p => card(p, icon, s, c)
export const rack = (name, w) => p => server(p, name, w)
export const lap = (icon, c) => p => laptop(p, icon, c)
/** กล่องทึบติดป้ายหน้า (จุดวาง = กลางกล่อง) */
export const box = (s, w, h, c = HUE[1], glow = NEON.gold, d = 1.4) => p => { const o = grp(p); mesh(rb(w, h, d, .12), c, 0, 0, 0, o); mesh(rb(w + .1, .08, d + .1), neon(glow, 1.3), 0, h / 2, 0, o); if (s) face(w * .92, h * .8, tex(w * 110, h * 90, (g, W, H) => { const q = Math.min(H * .7, 260); g.font = `800 ${q}px ${EMO}`; g.fillStyle = '#fff'; const k = Math.min(1, (W - 20) / g.measureText(s).width); g.font = `800 ${q * k}px ${EMO}`; g.fillText(s, W / 2, H / 2 + 5) }), 0, 0, d / 2 + .02, o); return o }
/** ลูกศรชี้ขวา (turn = องศาหมุนทวนเข็ม) */
export const arrow = (len = 2.4, c = NEON.gold, turn = 0) => p => { const o = grp(p), q = grp(o); q.rotation.z = turn * Math.PI / 180; mesh(rb(len, .2, .2), neon(c, 1.6), 0, 0, 0, q); const a = mesh(cyl(0, .42, .8, 4), neon(c, 1.6), len / 2 + .2, 0, 0, q); a.rotation.z = -Math.PI / 2; return o }

const PLACE = {
  street: p => { street(p, -13) }, fair: p => fair(p, -13), city: p => { city(p, -25); lanterns(p, [-15, 8.8, -6], [15, 8.8, -6], 1.4, 13) },
  sea: p => { city(p, -27); mountains(p, 0, -18) }, temple: p => { city(p, -27); for (const x of [-10, 10]) chedi(p).position.set(x, 0, -13) },
  river: p => { city(p, -27, 9); const w = prang(p); w?.position.set(0, 0, -17) },
}
const GROUND = { fair: ['#4A2A52', 0], sea: ['#1C2A66', 1], river: ['#1C2A66', 1], temple: ['#2A2A78', 0] }
const COLOR = { good: GREEN, bad: RED }

export default function stage(spec) {
  return scene => {
    const sets = {}, ground = {}, objs = {}, ticks = {}
    for (const [v, c] of Object.entries(spec)) {
      const g = sets[v] = grp(scene); const tick = PLACE[c.place](g); ticks[v] = tick?.tick
      if (GROUND[c.place]) ground[v] = GROUND[c.place]
      objs[v] = Object.fromEntries(Object.entries(c.make).map(([k, f]) => [k, f(g)]))
      for (const [n, l] of c.lines.entries()) for (const k of Object.keys(l.show ?? {})) if (!objs[v][k]) throw new Error(`${v}.${n}: ไม่มีของชื่อ ${k}`)
    }
    /** ตำแหน่งตอนจบประโยค */
    const rest = s => Array.isArray(s) ? { x: s[0], y: s[1], s: s[2] ?? 1, z: s[4] ?? .5 } : { x: s.to[0], y: s.to[1], s: s.s ?? 1, z: s.z ?? 1.4 }
    return {
      sets, ground,
      shot: l => { const c = spec[l.v]; return [l.v, ...(c.lines[l.n].cam ?? c.cam ?? [0, 4.7, 18.6, 0, 3.05, 0])] },
      frame(l, lt, p, t) {
        const c = spec[l.v], now = c.lines[l.n].show ?? {}, old = c.lines[l.n - 1]?.show ?? {}; ticks[l.v]?.(t)
        const fresh = Object.keys(now).filter(k => !old[k])
        for (const [k, o] of Object.entries(objs[l.v])) {
          const a = now[k], b = old[k]; o.tick?.(t)
          if (!a) { if (b) { const r = rest(b); o.position.set(r.x, r.y, r.z); size(o, r.s * (1 - ease(lt / .3))) } else o.visible = false; continue }
          const to = rest(a)
          if (!Array.isArray(a)) {
            const q = ease((p - (a.a ?? .15)) / ((a.b ?? .7) - (a.a ?? .15))); o.position.set(a.from[0] + (to.x - a.from[0]) * q, a.from[1] + (to.y - a.from[1]) * q + Math.sin(q * Math.PI) * (a.up ?? .8), to.z); size(o, to.s * (b ? 1 : pop(clamp((p - (a.a ?? .15) + .08) * l.d / .5)) * (p > (a.a ?? .15) - .08))); continue
          }
          if (b) { const f = rest(b), q = ease((p - (a[3] ?? 0)) * l.d / .9); o.position.set(f.x + (to.x - f.x) * q, f.y + (to.y - f.y) * q, f.z + (to.z - f.z) * q); size(o, f.s + (to.s - f.s) * q); continue }
          const at = a[3] ?? .03 + fresh.indexOf(k) * Math.min(.13, .5 / fresh.length); o.position.set(to.x, to.y, to.z); size(o, p > at ? to.s * pop((p - at) * l.d / .7) : 0)
        }
      },
      overlay(l, lt, p, { tag, head }) {
        const s = spec[l.v].lines[l.n]; if (s.head) head(s.head)
        for (const [i, [text, x, y, c = i % 4, at = .1 + i * .08]] of (s.tags ?? []).entries()) if (p > at) tag(text, x, y, 1, COLOR[c] ?? HUE[c], 29)
      },
    }
  }
}
export { NEON, HUE }
