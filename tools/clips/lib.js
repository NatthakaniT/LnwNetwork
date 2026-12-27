// ของกลางสำหรับทุกคลิป: เวที 3D "เมืองไทยยามค่ำ" ตัวหนังสือ โมเดล และตัวเล่น ทุกอย่างคิดจากเวลา t อย่างเดียว
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

export { THREE }
export const W = 1280, VH = 600, INK = '#170C33', CREAM = '#FFF1CF', FOG = '#5A2478', RED = '#C4231B', GREEN = '#0E7F48'
export const HUE = ['#1767C4', '#C2401A', '#9A2FB8', '#0A766C']
export const NEON = { pink: '#ff3d9a', cyan: '#28d8ff', gold: '#ffbe3d', green: '#35f08a', red: '#ff4538' }
const F = (s, b) => `${b ? 800 : 500} ${s}px Kanit,"Segoe UI Emoji",sans-serif`
export const clamp = x => Math.max(0, Math.min(1, x))
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x) }
export const pop = x => { x = clamp(x); return x >= 1 ? 1 : Math.max(.001, 1 - Math.pow(2, -9 * x) * Math.cos(x * 8) * (1 - x)) }
const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s) }

// ---------- วัสดุและรูปทรงพื้นฐาน
const cache = new Map(), keep = (k, f) => cache.get(k) ?? (cache.set(k, f()), cache.get(k))
export const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, ...o })
/** หลอดนีออน: สว่างเกิน 1 เพื่อให้ฟุ้ง */
export const neon = (c, k = 2.2) => keep(`n${c}${k}`, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }))
export function mesh(geo, m, x = 0, y = 0, z = 0, p) {
  const o = new THREE.Mesh(geo, typeof m === 'string' ? keep(m, () => mat(m)) : m)
  o.position.set(x, y, z); o.castShadow = o.receiveShadow = !o.material.isMeshBasicMaterial; p?.add(o); return o
}
export const rb = (w, h, d, r = .08) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01))
export const cyl = (a, b, h, n = 32) => new THREE.CylinderGeometry(a, b, h, n)
export const sph = r => new THREE.SphereGeometry(r, 28, 20)
export const grp = (p, x = 0, y = 0, z = 0) => { const o = new THREE.Group(); o.position.set(x, y, z); p?.add(o); return o }
export function tex(w, h, fn) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d')
  x.textBaseline = 'middle'; x.textAlign = 'center'; fn(x, w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
}
export function face(w, h, t, x, y, z, p, glow = 1) {
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, color: new THREE.Color(glow, glow, glow) }))
  o.position.set(x, y, z); p.add(o); return o
}
const tube = (pts, r, m, p) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), 40, r, 6), m, 0, 0, 0, p)

/** ป้ายไฟนีออน */
export function sign(p, s, w, h, c = NEON.pink, x = 0, y = 0, z = 0) {
  const o = grp(p, x, y, z), k = 160
  mesh(rb(w, h, .16, .05), INK, 0, 0, 0, o)
  face(w, h, tex(w * k, h * k, (g, W, H) => {
    g.fillStyle = INK; g.fillRect(0, 0, W, H); g.strokeStyle = c; g.lineWidth = 9; g.beginPath(); g.roundRect(12, 12, W - 24, H - 24, 14); g.stroke()
    const rows = w < h ? [...s] : [s], q = Math.min(H / rows.length * .62, 150); g.font = F(q, 1)
    const fit = Math.min(1, (W - 50) / Math.max(...rows.map(r => g.measureText(r).width))); g.font = F(q * fit, 1)
    g.shadowColor = c; g.shadowBlur = 14; g.fillStyle = '#fff6e4'; rows.forEach((r, i) => g.fillText(r, W / 2, H * (i + .5) / rows.length + q * .05))
  }), 0, 0, .09, o, .98)
  return o
}
/** กันสาดลายทาง */
export function awning(p, w, c, x, y, z) {
  const n = Math.round(w / .35), o = grp(p, x, y, z); o.rotation.x = .5
  for (let i = 0; i < n; i++) { const X = (i - (n - 1) / 2) * w / n; mesh(rb(w / n, .06, .95, .01), i % 2 ? CREAM : c, X, 0, 0, o); mesh(sph(w / n / 2), i % 2 ? CREAM : c, X, -.02, .47, o).scale.set(1, .8, .2) }
  return o
}
/** ผนังตึกแถว: วาดหน้าต่างลงผ้าใบ ไฟที่เปิดอยู่เรืองได้เอง */
function facade(w, h, c, rows, cols, seed) {
  const paint = lit => tex(cols * 96, rows * 110, (g, W, H) => {
    g.fillStyle = lit ? '#000' : c; g.fillRect(0, 0, W, H)
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const x = k * 96 + 20, y = r * 110 + 18, on = rnd(seed + r * 7.3 + k * 3.1) > .42
      if (!lit) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x - 6, y - 6, 68, 78); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - 12, y + 72, 80, 8) }
      if (!lit || on) { g.fillStyle = on ? ['#ffc873', '#ffdf9e', '#ff9d6b', '#8fe4ff'][Math.floor(rnd(seed + r + k * 9) * 4)] : '#231845'; g.fillRect(x, y, 56, 66) }
      g.fillStyle = lit ? '#000' : c; g.fillRect(x + 26, y, 4, 66)
    }
  })
  return new THREE.MeshStandardMaterial({ map: paint(false), emissiveMap: paint(true), emissive: '#ffffff', emissiveIntensity: .38, roughness: .8 })
}
const block = (p, w, h, d, c, rows, cols, seed) => {
  const o = grp(p), m = keep(c, () => mat(c)), f = facade(w, h, c, rows, cols, seed); mesh(new THREE.BoxGeometry(w, h, d), [f, f, m, m, f, f], 0, h / 2, 0, o)
  mesh(rb(w + .16, .18, d + .16, .03), CREAM, 0, h, 0, o); return o
}

// ---------- โมเดล
/** การ์ดข้อมูลที่บินไปมา: icon + คำ */
export function card(p, icon, s, c = HUE[0]) {
  const o = grp(p)
  mesh(rb(2, 1.35, .1), neon(NEON.gold, 1.5), 0, 0, 0, o)
  face(1.88, 1.23, tex(520, 340, (x, w, h) => { x.fillStyle = CREAM; x.fillRect(0, 0, w, h); x.fillStyle = c; x.fillRect(0, h - 122, w, 122); x.font = F(140); x.fillText(icon, w / 2, 112); x.font = F(88, 1); x.fillStyle = '#fff'; x.fillText(s, w / 2, h - 56) }), 0, 0, .056, o)
  return o
}
/** คนตัวกลมหัวโต แบบตัวละครในเกม */
export function person(p, { shirt = HUE[1], pants = '#2B3566', hair = '#1D1420', skin = '#E3A06F', long = false, helmet } = {}) {
  const o = grp(p); o.legs = grp(o)
  for (const s of [-1, 1]) { mesh(cyl(.17, .15, .6), pants, s * .2, .32, 0, o.legs); mesh(rb(.3, .16, .44), CREAM, s * .2, .08, .06, o.legs) }
  mesh(new THREE.CapsuleGeometry(.38, .42, 6, 20), shirt, 0, 1.02, 0, o)
  const h = o.head = grp(o, 0, 1.92, 0); mesh(sph(.52), skin, 0, 0, 0, h)
  const cap = mesh(new THREE.SphereGeometry(.56, 28, 14, 0, Math.PI * 2, 0, Math.PI * .5), helmet ?? hair, 0, .04, -.03, h); cap.rotation.x = -.3
  if (long) mesh(rb(.95, .95, .4, .2), hair, 0, -.28, -.32, h)
  for (const s of [-1, 1]) { mesh(sph(.065), INK, s * .18, .02, .49, h).scale.y = 1.35; mesh(sph(.08), '#F0846A', s * .32, -.13, .4, h).scale.set(1, .6, .4) }
  mesh(new THREE.TorusGeometry(.11, .022, 6, 14, Math.PI), INK, 0, -.12, .485, h).rotation.z = Math.PI
  o.arms = [-1, 1].map(s => { const a = grp(o, s * .42, 1.28, 0); mesh(new THREE.CapsuleGeometry(.11, .4, 4, 12), shirt, 0, -.24, 0, a); mesh(sph(.13), skin, 0, -.55, 0, a); a.rotation.z = s * .25; return a })
  /** k = 0 แขนลง 1 ยกแขนโบก */
  o.wave = (t, k = 1) => { o.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (.25 + k * (i ? 2.3 + Math.sin(t * 7) * .3 : 0)) }); h.rotation.z = Math.sin(t * 1.7) * .06; o.position.y = (o.base ??= o.position.y) + Math.abs(Math.sin(t * 3)) * .06 * k }
  return o
}
/** ห้องแถวสองชั้น มีป้ายไฟหน้าร้าน */
export function house(p, c = HUE[1], name = '', glow = NEON.gold) {
  const o = block(p, 3.6, 4, 2.6, c, 1, 3, name.length + 3); o.children[0].scale.y = .5; o.children[0].position.y = 3
  mesh(rb(3.6, 2, 2.6, .03), c, 0, 1, 0, o)
  face(3, 1.6, tex(480, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffd98a'); q.addColorStop(1, '#e08a45'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#7a3a22'; for (const y of [70, 140]) g.fillRect(20, y, 250, 9); ['#d8433b', '#2f9e8f', '#f0b429', '#3b74c9', '#c43e86', '#5aa845'].forEach((k, i) => { g.fillStyle = k; g.fillRect(32 + i * 39, 36, 26, 34); g.fillRect(32 + i * 39, 106, 26, 34) }); g.fillStyle = '#5b2c1c'; g.fillRect(310, 40, 140, 216); g.fillStyle = '#ffe9b8'; g.fillRect(328, 60, 104, 90) }), 0, .85, 1.31, o, .95)
  awning(o, 3.6, c === HUE[0] ? '#2B7BE0' : '#E2473A', 0, 2, 1.7)
  if (name) sign(o, name, 2.9, .95, glow, 0, 2.95, 1.5)
  mesh(rb(3.7, .07, .07), neon(glow), 0, 4.12, 1.36, o)
  return o
}
/** ตึกสำนักงาน */
export function office(p, c = '#33508F', glow = NEON.cyan, name = '') {
  const o = block(p, 3.2, 5, 2.6, c, 5, 4, c.length + glow.charCodeAt(2))
  for (const s of [-1, 1]) mesh(rb(.08, 5, .08), neon(glow), s * 1.62, 2.5, 1.32, o)
  if (name) sign(o, name, 2.9, .95, glow, 0, 5.6, .6)
  return o
}
export function laptop(p, icon = '🙂', c = HUE[0]) {
  const o = grp(p)
  mesh(rb(2.3, .12, 1.5), '#3A3166', 0, .06, 0, o)
  face(1.95, .75, tex(390, 150, (x, w, h) => { x.fillStyle = '#1b1338'; x.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) { x.fillStyle = `hsl(${k * 32} 90% 65%)`; x.fillRect(8 + k * 34.5, 8 + r * 36, 27, 27) } }), 0, .125, -.12, o).rotation.x = -Math.PI / 2
  const l = grp(o, 0, .1, -.7); l.rotation.x = -.18
  mesh(rb(2.3, 1.55, .1), '#3A3166', 0, .78, 0, l)
  face(2.14, 1.39, tex(620, 400, (x, w, h) => { const q = x.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#fff6df'); q.addColorStop(1, '#bfeaff'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.fillStyle = c; x.fillRect(0, 0, w, 54); x.font = F(210); x.fillText(icon, w / 2, h / 2 + 38) }), 0, .78, .056, l, 1.05)
  return o
}
export function desk(p, c = '#D9434E') { mesh(rb(3, .14, 2), CREAM, 0, .9, 0, p); for (const s of [-1, 1]) mesh(rb(.14, .9, 1.7), c, s * 1.3, .45, 0, p); mesh(rb(2.6, .5, .08), c, 0, .6, .85, p) }
export function printer(p) {
  const o = grp(p)
  mesh(rb(2.2, 1, 1.6), CREAM, 0, .5, 0, o); mesh(rb(1.7, .12, 1.2), '#3A3166', 0, 1.02, -.1, o)
  mesh(rb(1.5, .08, .9, .02), '#3A3166', 0, .35, .95, o); mesh(sph(.08), neon(NEON.green, 3), .85, .8, .8, o)
  o.paper = mesh(rb(1.3, .03, 1, .01), neon('#ffffff', 1), 0, .42, 1, o)
  return o
}
export const parcel = p => { const o = grp(p); mesh(rb(1, .8, .8), '#D9914E', 0, .4, 0, o); mesh(rb(.2, .82, .82, .02), neon(NEON.pink, 1.1), 0, .4, 0, o); return o }
/** ตุ๊กตุ๊กส่งของ หันไปทาง +x */
export function tuktuk(p) {
  const o = grp(p), blue = '#1D4FC4', red = '#D92B2B', gold = '#F7B928'
  mesh(rb(2.7, .22, 1.3), blue, 0, .5, 0, o); mesh(rb(.55, .95, 1.15, .2), red, 1.25, .95, 0, o); mesh(rb(1.35, .55, 1.36), blue, -.62, .85, 0, o); mesh(rb(1.37, .1, 1.38, .02), gold, -.62, .92, 0, o)
  for (const x of [-1.22, 1.08]) for (const z of [-.56, .56]) mesh(cyl(.04, .04, 1.3, 10), gold, x, 1.65, z, o)
  mesh(rb(2.75, .16, 1.5), gold, -.05, 2.32, 0, o); mesh(rb(2.8, .08, 1.54), red, -.05, 2.2, 0, o)
  sign(o, 'ส่งของ', 1.5, .5, NEON.cyan, -.1, 2.66, .1)
  o.wheels = [[1.25, 0], [-.85, -.62], [-.85, .62]].map(([x, z]) => { const w = grp(o, x, .34, z); mesh(cyl(.34, .34, .2), '#17131F', 0, 0, 0, w).rotation.x = Math.PI / 2; mesh(rb(.42, .1, .22, .02), '#D8DEE8', 0, 0, 0, w); return w })
  mesh(sph(.16), neon('#fff3c4', 3), 1.52, 1.05, 0, o); mesh(rb(2.2, .06, 1.2), neon(NEON.pink), -.1, .36, 0, o)
  const d = person(o, { shirt: '#F2711C', helmet: gold }); d.scale.setScalar(.6); d.position.set(.45, .55, 0); d.rotation.y = Math.PI / 2 - .5; d.legs.visible = false
  const b = parcel(o); b.position.set(-.65, 1.1, 0); b.scale.setScalar(.95)
  return o
}
export function globe(p, r = 2.8) {
  const o = grp(p), g = grp(o); o.spin = g
  mesh(sph(r), mat('#2536A8', { roughness: .5, emissive: '#1B1470', emissiveIntensity: .7 }), 0, 0, 0, g)
  const pos = new THREE.SphereGeometry(r * 1.004, 28, 14)
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(pos, 1), new THREE.LineBasicMaterial({ color: '#4f8dff', transparent: true, opacity: .45 })))
  const pt = Array.from({ length: 14 }, (_, i) => { const y = 1 - (i + .5) / 7, a = i * 2.39996, q = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q) })
  const col = Object.values(NEON).slice(0, 4)
  pt.forEach((v, i) => { const h = i % 2 ? house(g, HUE[i % 3], '', col[i % 4]) : office(g, ['#33508F', '#6B3A8C'][i / 2 % 2], col[i % 4]); h.scale.setScalar(r * .075); h.position.copy(v).multiplyScalar(r * .985); h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v) })
  o.dots = []
  pt.forEach((a, i) => { for (const b of [pt[(i + 1) % 14], pt[(i + 3) % 14]]) {
    const mid = a.clone().add(b).normalize().multiplyScalar(r * 1.35), cv = new THREE.QuadraticBezierCurve3(a.clone().multiplyScalar(r), mid, b.clone().multiplyScalar(r))
    mesh(new THREE.TubeGeometry(cv, 24, r * .012, 6), neon(col[i % 3], 1.6), 0, 0, 0, g)
    const d = mesh(sph(r * .035), neon('#ffffff', 2.5), 0, 0, 0, g); o.dots.push([d, cv])
  } })
  o.tick = t => { g.rotation.y = t * .25; o.dots.forEach(([d, cv], i) => d.position.copy(cv.getPoint((t * .45 + i * .37) % 1))) }
  return o
}
/** สายระหว่างสองจุด: grow(0..1) ยืดออกจากจุดแรก */
export function cable(p, a, b, c = NEON.cyan, r = .09) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B), o = mesh(cyl(r, r, 1, 14), neon(c, 1.7), 0, 0, 0, p)
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())
  o.grow = (k, from = 0) => { o.visible = k > .001; o.scale.set(1, Math.max(.001, len * k), 1); o.position.copy(A).lerp(B, from + k / 2) }
  o.at = k => A.clone().lerp(B, k)
  o.grow(1); return o
}
/** เม็ดข้อมูลที่วิ่งในสาย */
export const bead = (p, r = .2) => mesh(sph(r), neon(NEON.gold, 2.6), 0, 0, 0, p)
export const cross = p => { const o = grp(p); for (const s of [-1, 1]) { mesh(rb(2, .42, .3), CREAM, 0, 0, 0, o).rotation.z = s * Math.PI / 4; mesh(rb(1.86, .28, .34), neon(NEON.red, 1.5), 0, 0, 0, o).rotation.z = s * Math.PI / 4 } return o }

// ---------- ของที่หลายบทใช้
export const size = (o, k) => { o.visible = k > .002; o.scale.setScalar(Math.max(.001, k)) }
export const LOOK = [{ shirt: '#2B7BE0' }, { shirt: '#E2473A', long: true, hair: '#4A2418' }, { shirt: '#9A4FD0' }, { shirt: '#1F9E77', long: true }]
export const FACE = ['🙂', '😎', '😄', '🤓']
/** เดินตามทางหลายจุด k = 0..1 */
export const along = (o, pts, k, up = 0) => { const s = clamp(k) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), f = ease(s - i); o.position.set(...pts[i].map((a, j) => a + (pts[i + 1][j] - a) * f)); o.position.y += up }

/** Switch: กล่องแบนมีช่องเสียบเรียงแถว ไฟเขียวทุกช่อง */
export function switchBox(p, name = 'Switch') {
  const o = grp(p); mesh(rb(3.4, .9, 1.8), '#1B8A7E', 0, .45, 0, o); mesh(rb(3.45, .08, 1.85), neon(NEON.green), 0, .06, 0, o)
  for (let i = 0; i < 6; i++) { mesh(rb(.36, .3, .06, .03), INK, -1.2 + i * .48, .36, .92, o); mesh(sph(.05), neon(NEON.green, 3), -1.2 + i * .48, .66, .92, o) }
  sign(o, name, 3, .8, NEON.green, 0, 1.4, 0); return o
}
/** Router: กล่องมีเสาอากาศกับลูกศรสี่ทิศ */
export function routerBox(p, name = 'Router') {
  const o = grp(p); mesh(cyl(1.5, 1.6, .9), '#C2401A', 0, .45, 0, o); mesh(cyl(1.63, 1.63, .08), neon(NEON.gold), 0, .06, 0, o)
  face(2.4, 2.4, tex(300, 300, (g, w) => { g.strokeStyle = g.fillStyle = '#FFF1CF'; g.lineWidth = 20; for (let i = 0; i < 4; i++) { g.save(); g.translate(w / 2, w / 2); g.rotate(i * Math.PI / 2); g.beginPath(); g.moveTo(0, -28); g.lineTo(0, -88); g.stroke(); g.beginPath(); g.moveTo(-32, -84); g.lineTo(32, -84); g.lineTo(0, -128); g.fill(); g.restore() } }), 0, .92, 0, o).rotation.x = -Math.PI / 2
  for (const s of [-1, 1]) { mesh(cyl(.06, .08, 1.5), INK, s * 1.2, 1.5, -.5, o); mesh(sph(.13), neon(NEON.red, 2.5), s * 1.2, 2.3, -.5, o) }
  sign(o, name, 2.6, .8, NEON.gold, 0, 1.75, .3); return o
}
/** โต๊ะ + โน้ตบุ๊ก + คน */
export function pc(p, i, x, z, who = 1) {
  const o = grp(p, x, 0, z); desk(o, ['#2B7BE0', '#E2473A', '#9A4FD0', '#1F9E77'][i % 4]); const l = laptop(o, FACE[i % 4], HUE[i % 4]); l.position.y = .97
  if (who) { o.who = person(o, LOOK[i % 4]); o.who.position.set(who * 2.1, 0, .1); o.who.rotation.y = -who * .35 }
  return o
}
/** วิ่งตามทางด้วยความเร็วคงที่ k = 0..1 */
export const ride = (o, pts, k) => {
  const v = pts.map(a => new THREE.Vector3(...a)), d = v.slice(1).map((b, i) => b.distanceTo(v[i])); let s = clamp(k) * d.reduce((a, b) => a + b, 0), i = 0
  while (i < d.length - 1 && s > d[i]) s -= d[i++]
  o.position.lerpVectors(v[i], v[i + 1], Math.min(1, s / d[i]))
}
/** กล่องติดใบปะหน้า 2 บรรทัด */
export function letter(p, top, bottom) {
  const o = grp(p); mesh(rb(2.7, 1.7, 1), '#D9914E', 0, 0, 0, o); mesh(rb(2.74, .1, 1.04, .02), neon(NEON.pink, 1.2), 0, .8, 0, o)
  face(2.45, 1.4, tex(490, 280, (g, w, h) => { g.fillStyle = CREAM; g.fillRect(0, 0, w, h); g.fillStyle = '#C2401A'; g.fillRect(0, h / 2, w, h / 2); g.font = '800 74px Kanit'; g.fillStyle = INK; g.fillText(top, w / 2, 74, w - 30); g.fillStyle = '#fff'; g.fillText(bottom, w / 2, 214, w - 30) }), 0, -.06, .51, o); return o
}
/** เครื่องเว็บ: ตู้สูงมีไฟกะพริบ */
export function server(p, name = 'เว็บ', w = 2.8) {
  const o = grp(p); mesh(rb(2.8, 4, 2), '#3A3166', 0, 2, 0, o); mesh(rb(2.85, .08, 2.05), neon(NEON.cyan), 0, .06, 0, o)
  for (let i = 0; i < 4; i++) { mesh(rb(2.4, .68, .08), '#231845', 0, .75 + i * .82, 1, o); mesh(rb(1.1, .09, .05), neon(NEON.cyan, 1.4), .45, .75 + i * .82, 1.05, o); for (let k = 0; k < 3; k++) mesh(sph(.07), neon([NEON.green, NEON.gold, NEON.green][k], 2.6), -.95 + k * .24, .75 + i * .82, 1.06, o) }
  sign(o, name, w, .95, NEON.cyan, 0, 4.6, .3); return o
}
/** สมุดโทรศัพท์เปิดกาง */
export function book(p, name, c, glow, rows) {
  const o = grp(p); mesh(rb(3.6, .5, 1.8), '#8A5633', 0, .25, 0, o); mesh(rb(3.64, .08, 1.84), neon(glow), 0, .5, 0, o)
  for (const s of [-1, 1]) {
    const q = grp(o, 0, 2, .1); q.rotation.y = -s * .22; mesh(rb(2.3, 3, .16), c, s * 1.15, 0, -.1, q); mesh(rb(2.1, 2.8, .14, .03), CREAM, s * 1.08, 0, 0, q)
    face(2, 2.7, tex(400, 540, (g, w, h) => { g.fillStyle = '#FFF8E4'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 0, w, 90); g.fillStyle = '#fff'; g.font = '800 72px Kanit'; g.fillText(rows[0][s < 0 ? 0 : 1], w / 2, 50); rows.slice(1).forEach((r, i) => { g.fillStyle = INK; g.font = '800 82px Kanit'; g.fillText(r[s < 0 ? 0 : 1], w / 2, 170 + i * 145, w - 24); g.fillStyle = '#d9c9a0'; g.fillRect(20, 236 + i * 145, w - 40, 5) }) }), s * 1.08, 0, .08, q)
  }
  sign(o, name, 3.8, .95, glow, 0, 4.15, 0); return o
}
/** ซุ้มประตูหมู่บ้าน */
export function gateway(p) { const o = grp(p); for (const z of [-1.5, 1.5]) mesh(cyl(.2, .24, 3.4), '#F2B02E', 0, 1.7, z, o); mesh(rb(.5, .45, 3.9), '#C4231B', 0, 3.4, 0, o); mesh(rb(.3, .3, 3.2), neon(NEON.gold), 0, 3.85, 0, o); return o }

// ---------- ฉากหลัง
const sag = (a, b, n, d) => Array.from({ length: n }, (_, i) => { const k = i / (n - 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * d, a[2] + (b[2] - a[2]) * k] })
/** ธงราวงานวัด */
export function bunting(p, a, b, d = 1.2, n = 22) {
  const q = sag(a, b, n, d), geo = keep('flag', () => new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-.2, 0), new THREE.Vector2(.2, 0), new THREE.Vector2(0, -.5)])))
  tube(q, .02, INK, p); q.forEach((v, i) => { if (i && i < n - 1) mesh(geo, keep('f' + i % 5, () => new THREE.MeshBasicMaterial({ color: ['#ff5b5b', '#ffd23f', '#3fd0a5', '#4aa8ff', '#ff7ac0'][i % 5], side: THREE.DoubleSide })), ...v, p) })
}
/** ราวหลอดไฟ */
export function bulbs(p, a, b, d = 1.2, n = 18) { const q = sag(a, b, n, d); tube(q, .02, INK, p); q.forEach(v => mesh(keep('bulb', () => sph(.1)), neon('#ffd27a', 2.4), v[0], v[1] - .1, v[2], p)) }
/** โคมแดงเยาวราช */
export function lanterns(p, a, b, d = 1, n = 9) { const q = sag(a, b, n, d); tube(q, .02, INK, p); q.forEach((v, i) => { if (!i || i === n - 1) return; const o = grp(p, v[0], v[1] - .4, v[2]); mesh(sph(.34), neon('#ff4a2e', 1.25), 0, 0, 0, o).scale.y = .8; for (const s of [-1, 1]) mesh(cyl(.15, .15, .1), '#F7B928', 0, s * .28, 0, o) }) }
/** แถวตึกเยาวราช ป้ายไฟเต็มสองข้าง */
export function street(p, z = -11) {
  const o = grp(p), wall = ['#8A3B6B', '#2F6F8F', '#B0533C', '#5A4AA0', '#2F7F6A', '#9C4460'], col = Object.values(NEON), word = ['ก๋วยเตี๋ยว', 'ชาเย็น', 'ร้านทอง', 'หมูปิ้ง', 'ข้าวต้ม', 'ลูกชิ้น', 'ขนมหวาน', 'ผลไม้', 'กาแฟ']
  for (let i = 0; i < 9; i++) {
    const h = 5.4 + rnd(i) * 3, b = block(o, 4.2, h, 3, wall[i % 6], Math.round(h / 1.5), 4, i * 5); b.position.set((i - 4) * 4.4, 0, z)
    face(3.8, 1.7, keep('shop', () => tex(380, 170, (g, w, k) => { g.fillStyle = '#ffb865'; g.fillRect(0, 0, w, k); for (let q = 0; q < 34; q++) { g.fillStyle = ['#d8433b', '#fff0c9', '#2f9e8f', '#7a3a22'][q % 4]; g.fillRect(8 + q % 17 * 22, 20 + Math.floor(q / 17) * 60, 15, 40) } })), 0, .95, 1.52, b, .6)
    awning(b, 4, ['#E2473A', '#2B7BE0', '#1F9E77'][i % 3], 0, 2.1, 1.9); sign(b, word[i], 3, .85, col[i % 5], 0, 3, 1.7)
    if (i % 2) sign(b, '金茶福藥'[(i - 1) / 2], .8, .95, NEON.gold, 1.9, 4.4, 2)
  }
  city(o, z - 14); lanterns(o, [-20, 8.6, z + 5], [20, 8.6, z + 5], 1.6, 15); return o
}
/** เส้นขอบฟ้าตึกสูง */
export function city(p, z = -26, count = 15) { for (let i = 0; i < count; i++) { const h = 7 + rnd(i + 40) * 11; block(p, 3.4, h, 3, ['#2A1B5C', '#3B2170', '#231A52'][i % 3], Math.round(h / 1.1), 4, i * 3 + 90).position.set((i - 7) * 4.6, 0, z - rnd(i) * 5) } }
/** งานวัด: ชิงช้าสวรรค์ ซุ้ม ธงราว เจดีย์ทอง */
export function fair(p, z = -12) {
  const o = grp(p), wheel = grp(o, 0, 6.2, z - 3), col = Object.values(NEON)
  for (const r of [4.6, 3.9]) mesh(new THREE.TorusGeometry(r, .07, 8, 80), neon(r > 4 ? NEON.pink : NEON.cyan, 1.8), 0, 0, 0, wheel)
  const cab = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, s = mesh(cyl(.035, .035, 4.6, 6), neon(col[i % 5], 1.5), Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0, wheel); s.rotation.z = a - Math.PI / 2; const c = grp(wheel, Math.cos(a) * 4.6, Math.sin(a) * 4.6, .2); mesh(rb(.8, .6, .6, .2), ['#E2473A', '#F7B928', '#2B7BE0', '#1F9E77'][i % 4], 0, -.4, 0, c); return c })
  for (const s of [-1, 1]) { const l = mesh(cyl(.14, .14, 7), '#5A4AA0', s * 1.6, 3, z - 3.4, o); l.rotation.z = s * .48 }
  ;[['ปาโป่ง', -12, NEON.pink, '#E2473A'], ['น้ำแข็งไส', -6.6, NEON.cyan, '#2B7BE0'], ['สายไหม', 6.6, NEON.gold, '#1F9E77'], ['ยิงปืน', 12, NEON.green, '#E2473A']].forEach(([s, x, c, a]) => {
    const b = grp(o, x, 0, z + 1); mesh(rb(4, 1.1, 1.6), a, 0, .55, 0, b); mesh(rb(4, 3, .2), '#7A2F5C', 0, 1.5, -.9, b); for (const k of [-1, 1]) mesh(rb(.16, 3, .16), CREAM, k * 1.9, 1.5, .7, b)
    for (let i = 0; i < 8; i++) mesh(sph(.24), neon(col[i % 5], .9), -1.4 + i % 4 * .93, 1.5 + Math.floor(i / 4) * .62, -.7, b)
    awning(b, 4.2, a, 0, 3, .8); sign(b, s, 3.4, .95, c, 0, 3.85, .5) })
  const ch = chedi(o); ch.position.set(-15.5, 0, z - 9); ch.scale.setScalar(1.5); const c2 = chedi(o); c2.position.set(15.5, 0, z - 9); c2.scale.setScalar(1.2)
  for (const [a, b] of [[[-19, 9, z + 2], [0, 10.5, z + 1]], [[0, 10.5, z + 1], [19, 9, z + 2]]]) bunting(o, a, b, 1.8, 24)
  for (const s of [-1, 1]) bulbs(o, [s * 19, 7.6, z + 4], [s * 3, 9.4, z], 1.6)
  o.tick = t => { wheel.rotation.z = t * .12; cab.forEach(c => { c.rotation.z = -wheel.rotation.z }) }
  return o
}
const lathe = (pts, m, p) => mesh(new THREE.LatheGeometry(pts.map(a => new THREE.Vector2(...a)), 28), m, 0, 0, 0, p)
/** เจดีย์ทอง */
export const chedi = p => { const o = grp(p); lathe([[2.4, 0], [2.4, .5], [2, .5], [2, 1], [1.6, 1], [1.6, 1.4], [1.3, 1.5], [1.25, 2.2], [.9, 2.9], [.45, 3.2], [.5, 3.5], [.3, 3.7], [.22, 4.6], [.06, 6.2], [0, 6.6]], mat('#F2B02E', { metalness: .35, roughness: .35, emissive: '#C46A10', emissiveIntensity: .55 }), o); return o }
/** พระปรางค์วัดอรุณ */
export const prang = p => {
  const o = grp(p), m = mat('#B98F62', { emissive: '#7A3F1C', emissiveIntensity: .25, roughness: .8, flatShading: true })
  const one = (x, z, k) => { const g = grp(o, x, 0, z); g.scale.setScalar(k); lathe([[2.3, 0], [2.3, .5], [1.9, .6], [1.9, 1.2], [1.5, 1.3], [1.5, 2], [1.15, 2.1], [1.15, 2.8], [.85, 2.9], [.9, 3.6], [.85, 4.6], [.6, 5.5], [.2, 6], [0, 6.1]], m, g); mesh(cyl(.02, .07, .9, 8), neon(NEON.gold, 1.6), 0, 6.5, 0, g); for (const [y, r] of [[.5, 2.3], [1.2, 1.9], [2, 1.5], [2.8, 1.15], [3.6, .92], [4.6, .87], [5.5, .62]]) mesh(new THREE.TorusGeometry(r, .035, 6, 40), neon('#ffca6b', 1.5), 0, y, 0, g).rotation.x = Math.PI / 2 }
  one(0, 0, 1.15); for (const x of [-1, 1]) for (const z of [-1, 1]) one(x * 2.7, z * 1.6, .5); return o
}
export function mountains(p, x, z) { [[0, 7, 8], [-7, 4.6, 6.4], [7, 5.4, 7]].forEach(([dx, h, r], i) => mesh(new THREE.ConeGeometry(r, h, 7), keep('mt' + i, () => mat(['#2F5C6E', '#2A4570', '#35507A'][i], { flatShading: true, roughness: 1 })), x + dx, h / 2 - .1, z - i, p)) }
/** โคมลอย ลอยขึ้นช้า ๆ */
export function skyLamps(p, x, z, n = 9) {
  const a = Array.from({ length: n }, (_, i) => { const o = mesh(cyl(.3, .22, .6, 12), neon('#ffab4a', 1.7), 0, 0, 0, p); o.scale.setScalar(.6 + rnd(i) * .6); return o })
  return t => a.forEach((o, i) => o.position.set(x + (rnd(i + 5) - .5) * 13 + Math.sin(t * .4 + i) * .4, 5 + (rnd(i + 9) * 8 + t * .35) % 8, z + rnd(i + 2) * 3))
}

// ---------- พื้นเงาสะท้อน: ถนนเปียก หรือ น้ำ
const FLOOR = {
  name: 'wet', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, base: { value: new THREE.Color() }, fog: { value: new THREE.Color(FOG) }, water: { value: 0 }, t: { value: 0 } },
  vertexShader: 'uniform mat4 textureMatrix; varying vec4 u; varying vec3 w; varying float d; void main(){ u=textureMatrix*vec4(position,1.); w=(modelMatrix*vec4(position,1.)).xyz; vec4 v=modelViewMatrix*vec4(position,1.); d=-v.z; gl_Position=projectionMatrix*v; }',
  fragmentShader: `uniform vec3 color,base,fog; uniform sampler2D tDiffuse; uniform float water,t; varying vec4 u; varying vec3 w; varying float d;
    void main(){ vec2 p=u.xy/u.w, r=vec2(sin(w.z*3.1+t*1.6+sin(w.x*.9+t)),cos(w.z*4.7-t*1.3+w.x*1.3))*.045*water/max(d,8.); vec3 c=vec3(0.); float s=0.;
      for(int i=-5;i<=5;i++){ float k=1.-abs(float(i))/6.; c+=min(texture2D(tDiffuse,p+r+vec2(float(i)*.0006,float(i)*.0045)).rgb,vec3(2.5))*k; s+=k; } c/=s;
      vec2 q=abs(fract(w.xz/1.6)-.5); float line=(1.-water)*smoothstep(.47,.49,max(q.x,q.y)); float chk=(1.-water)*mod(floor(w.x/1.6)+floor(w.z/1.6),2.);
      vec3 b=base*(1.-.45*line+.22*chk)+water*base*.35*sin(w.z*2.6+t*1.4+sin(w.x*.7)*2.);
      gl_FragColor=vec4(mix(b+c*(.42-.2*line),fog,smoothstep(30.,62.,d)),1.); }`,
}
const sky = () => tex(2048, 1024, (g, w, h) => {
  const q = g.createLinearGradient(0, 0, 0, h * .53); [[0, '#0B0828'], [.55, '#231056'], [.82, '#54227C'], [.95, '#7A2C82'], [1, FOG]].forEach(a => q.addColorStop(...a)); g.fillStyle = q; g.fillRect(0, 0, w, h)
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${.2 + rnd(i) * .7})`; const s = 1 + rnd(i + 3) * 1.6; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h * .42, s, s) }
})

// ---------- ตัวเล่น
export async function player(cv, clip, build) {
  await Promise.all([500, 800].flatMap(b => ['thai', 'latin'].map(s => {
    const f = new FontFace('Kanit', `url(/fonts/kanit-${s}-${b}-normal.woff2)`, { weight: String(b), unicodeRange: s === 'thai' ? 'U+0E01-0E5B,U+200C-200D,U+25CC' : 'U+0000-00FF,U+2000-206F' }); document.fonts.add(f); return f.load()
  })))
  const g = cv.getContext('2d'), L = clip.lines
  const R3 = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true })
  R3.setSize(W, VH, false); R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFShadowMap; R3.toneMapping = THREE.NeutralToneMapping; R3.toneMappingExposure = 1.05
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(FOG, 24, 62)
  scene.environment = new THREE.PMREMGenerator(R3).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .35
  const dome = new THREE.Mesh(new THREE.SphereGeometry(150, 48, 32), new THREE.MeshBasicMaterial({ map: sky(), side: THREE.BackSide, fog: false })); scene.add(dome)
  scene.add(new THREE.HemisphereLight('#a99bff', '#7a3a6a', 1.1))
  const sun = new THREE.DirectionalLight('#ffdcb0', 1.55); sun.position.set(6, 14, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 14, bottom: -10, far: 50 }); sun.shadow.normalBias = .03; scene.add(sun, sun.target)
  for (const [c, x] of [[NEON.pink, -13], [NEON.cyan, 13]]) { const l = new THREE.PointLight(c, 160, 34); l.position.set(x, 6, 5); scene.add(l) }
  const floor = new Reflector(new THREE.PlaneGeometry(200, 200), { textureWidth: W, textureHeight: VH, shader: FLOOR }); floor.rotation.x = -Math.PI / 2; scene.add(floor)
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .4, color: '#0B0424' })); shade.rotation.x = -Math.PI / 2; shade.position.y = .01; shade.receiveShadow = true; scene.add(shade)
  const cam = new THREE.PerspectiveCamera(35, W / VH, .5, 320)
  const fx = new EffectComposer(R3, new THREE.WebGLRenderTarget(W, VH, { type: THREE.HalfFloatType, samples: 4 }))
  fx.addPass(new RenderPass(scene, cam)); fx.addPass(new UnrealBloomPass(new THREE.Vector2(W, VH), .2, .4, 1.05)); fx.addPass(new OutputPass())

  const seg = new Intl.Segmenter('th', { granularity: 'word' })
  const wrap = (s, max) => { const out = []; let l = ''; for (const w of seg.segment(s)) { if (l && g.measureText(l + w.segment).width > max) { out.push(l.trim()); l = w.segment } else l += w.segment } out.push(l.trim()); return out }
  const text = (s, x, y, size, { c = '#fff', b, w, edge } = {}) => {
    g.font = F(size, b); g.textAlign = 'center'; g.textBaseline = 'middle'; const ls = w ? wrap(s, w) : [s]
    ls.forEach((l, i) => { const Y = y + (i - (ls.length - 1) / 2) * size * 1.4; if (edge) { g.lineJoin = 'round'; g.lineWidth = size * .28; g.strokeStyle = edge; g.strokeText(l, x, Y) } g.fillStyle = c; g.fillText(l, x, Y) })
  }
  /** หัวเรื่องแบบตัวหนังสือในเกม: เหลืองขอบเข้ม */
  const head = s => { g.save(); g.shadowColor = NEON.pink; g.shadowBlur = 24; text(s, 640, 50, 46, { b: 1, edge: INK }); g.restore(); text(s, 640, 50, 46, { b: 1, c: '#FFE08A' }) }
  /** ป้ายตั๋ว: ขอบครีม มุมเหลี่ยม */
  const pill = (s, x, y, size = 30, f = INK) => {
    g.font = F(size, 1); const w = g.measureText(s).width + size * 1.1, h = size * 1.65
    x = Math.max(w / 2 + 12, Math.min(W - w / 2 - 12, x)); g.fillStyle = f; g.strokeStyle = CREAM; g.lineWidth = 3.5; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 9); g.fill(); g.stroke(); text(s, x, y + size * .04, size, { b: 1 })
  }
  const v3 = new THREE.Vector3()
  /** ป้ายติดกับจุดในเวที 3D */
  const tag = (s, x, y, z, f, size = 30) => { v3.set(x, y, z).project(cam); pill(s, (v3.x + 1) / 2 * W, Math.min(560, (1 - v3.y) / 2 * VH), size, f) }

  const { sets, ground = {}, shot, frame, overlay } = build(scene)
  return t => {
    let i = L.findIndex(l => t < l.t + l.d + .2); if (i < 0) i = L.length - 1
    const l = L[i], lt = Math.max(0, t - l.t), p = clamp(lt / l.d), [set, ...to] = shot(l), prev = i ? shot(L[i - 1]) : null, same = prev?.[0] === set
    const from = same ? prev.slice(1) : to, m = ease(lt / 1.1), c = to.map((x, k) => from[k] + (x - from[k]) * m)
    cam.position.set(c[0] + Math.sin(t * .35) * .6, c[1] + Math.sin(t * .27) * .15, c[2]); cam.lookAt(c[3], c[4], c[5]); cam.updateMatrixWorld()
    for (const k in sets) sets[k].visible = k === set
    const [base, water] = ground[set] ?? ['#2A1B4A', 0], u = floor.material.uniforms; u.base.value.set(base); u.water.value = water; u.t.value = t
    frame(l, lt, p, t); fx.render()
    g.drawImage(R3.domElement, 0, 0, W, VH); overlay(l, lt, p, { text, pill, tag, head })
    const cut = same ? 0 : 1 - clamp((t - (l.t - .4)) / .5); if (cut > 0) { g.globalAlpha = cut; g.fillStyle = INK; g.fillRect(0, 0, W, VH); g.globalAlpha = 1 }
    g.fillStyle = INK; g.fillRect(0, VH, W, 120)
    const q = g.createLinearGradient(0, 0, W, 0); [NEON.pink, NEON.gold, NEON.cyan].forEach((k, n) => q.addColorStop(n / 2, k)); g.fillStyle = q; g.fillRect(0, VH, W, 4)
    text(l.c, W / 2, 658, 37, { w: 1200 }); g.fillStyle = '#FFC23D'; g.fillRect(0, 713, W * clamp(t / clip.seconds), 7)
  }
}
