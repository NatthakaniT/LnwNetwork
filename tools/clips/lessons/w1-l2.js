// บท "CSS จัดหน้า": ของกองลงมา -> flexbox -> grid -> เลือกตัวไหน -> จอมือถือ
import stage, { HUE, NEON, arrow, box, code, emoji, label, man, web, word } from '../stage.js'

const F = ['🍛', '🍜', '🍲', '🧋', '🍧', '🍡', '🥭', '🍢', '🍤', '🥗', '🍳', '🍚']
const b = (i, h = 2.2, w = 2.6) => box(F[i], w, h, HUE[i % 4], NEON.gold, 1)
const many = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['b' + i, b(i, 1.7, 2.2)]))
const at = (n, cols, x0, y0, dx, dy, s = 1) => Object.fromEntries(Array.from({ length: n }, (_, i) => ['b' + i, [x0 + (i % cols) * dx, y0 - Math.floor(i / cols) * dy, s]]))
const phone = (cols, w = 3.4, h = 6) => web(w, h, (u, W, H) => { const cw = (W - 20 * (cols + 1)) / cols; F.slice(0, cols === 1 ? 3 : 9).forEach((f, i) => { const x = 20 + (i % cols) * (cw + 20), y = 20 + Math.floor(i / cols) * 190; u.r(x, y, cw, 170, ['#CFE2FF', '#FFE3D3', '#EBD3F7'][i % 3], 14); u.t(f, x + cw / 2, y + 70, cols === 1 ? 90 : 56, { a: 'center' }); u.t('45 บาท', x + cw / 2, y + 140, cols === 1 ? 40 : 18, { a: 'center' }) }) })

export default stage({
  ask: { place: 'street', make: { b0: b(0, 1.7), b1: b(1, 1.7), b2: b(2, 1.7), q: emoji('🤔', 2.4), m: man(2) }, lines: [
    { head: 'ปกติ เรียงลงมาทีละชิ้น', show: { b0: [0, 5.9], b1: [0, 3.7, 1, .12], b2: [0, 1.5, 1, .24], q: [6, 4, 1, .4, 1] } },
    { head: 'บอกกติกา แล้วให้เขาจัด', show: { m: [-8, 0, 1.3, .02, 1.6], b0: [-2.6, 3], b1: [1.8, 3], b2: [6.2, 3] } },
  ] },
  flex: { place: 'fair', make: { c: code(7.6, 1.4, ['display: flex;'], NEON.pink, 70), g: code(7.6, 1.4, ['gap: 16px;'], NEON.gold, 70), j: code(9.6, 1.4, ['justify-content: center;'], NEON.cyan, 66), j2: code(12, 1.4, ['justify-content: space-between;'], NEON.cyan, 66), a: code(9, 1.4, ['align-items: center;'], NEON.green, 66), b0: b(0), b1: b(1), b2: b(2), s0: b(3, 1.4), s1: b(4, 3.2), s2: b(5, 2.2) }, lines: [
    { head: 'display: flex  เรียงเป็นแถว', show: { c: [0, 6], b0: [-2.7, 2.6], b1: [0, 2.6], b2: [2.7, 2.6] } },
    { head: 'gap = ช่องไฟ', show: { g: [0, 6], b0: [-4.2, 2.6], b1: [0, 2.6], b2: [4.2, 2.6] }, tags: [['gap', -2.1, .7, 1, .3], ['gap', 2.1, .7, 1, .35]] },
    { head: 'แนวนอน: justify-content', show: { j2: [0, 6], b0: [-9, 2.6], b1: [0, 2.6], b2: [9, 2.6] }, tags: [['กระจายเต็มแถว', 0, .7, 0, .35]] },
    { head: 'แนวตั้ง: align-items', show: { a: [0, 6], s0: [-4, 2.6], s1: [0, 2.6], s2: [4, 2.6] }, tags: [['สูงไม่เท่ากัน แต่กลางตรงกัน', 0, .2, 'good', .35]] },
  ] },
  grid: { place: 'city', make: { c: code(7.6, 1.3, ['display: grid;'], NEON.pink, 66), r: code(12, 1.3, ['grid-template-columns: 1fr 1fr 1fr;'], NEON.gold, 60), ...many(9) }, lines: [
    { head: 'grid = แบ่งแผงเป็นช่อง', show: { c: [0, 6.3], ...at(6, 3, -3.4, 3.9, 3.4, 2.4) } },
    { head: '1fr = หนึ่งส่วน', show: { r: [0, 6.3], ...at(3, 3, -3.9, 3.2, 3.9, 2.4, 1.3) }, tags: [['1 ส่วน', -3.9, 1.3, 0, .2], ['1 ส่วน', 0, 1.3, 1, .3], ['1 ส่วน', 3.9, 1.3, 2, .4]] },
    { head: 'เกินช่อง ขึ้นแถวใหม่เอง', show: { ...at(9, 3, -3.4, 5.6, 3.4, 2.2) } },
  ] },
  pick: { place: 'temple', make: { n: web(8.4, 1.7, (u, W) => ['หน้าแรก', 'เมนู', 'ติดต่อ'].forEach((s, i) => u.b(s, 24 + i * 300, 26, 270, 84, HUE[i]))), g: web(8.4, 4.2, (u, W) => F.slice(0, 6).forEach((f, i) => { const x = 24 + (i % 3) * 300, y = 20 + Math.floor(i / 3) * 192; u.r(x, y, 270, 172, '#FFE3D3', 16); u.t(f, x + 135, y + 92, 96, { a: 'center' }) })), l1: label('flexbox', 4.4, 1.3, NEON.pink), l2: label('grid', 4.4, 1.3, NEON.cyan) }, lines: [
    { head: 'แถวเดียว หรือ ตาราง', show: { l1: [-5.8, 5.8], n: [-5.8, 3.4, 1.15, .15], l2: [5.8, 5.8, 1, .45], g: [5.8, 2.6, 1.1, .5] } },
  ] },
  phone: { place: 'street', make: { pc: web(8.4, 5, (u, W) => F.slice(0, 6).forEach((f, i) => { const x = 24 + (i % 3) * 300, y = 20 + Math.floor(i / 3) * 236; u.r(x, y, 270, 214, ['#CFE2FF', '#FFE3D3', '#EBD3F7'][i % 3], 16); u.t(f, x + 135, y + 86, 100, { a: 'center' }); u.t('45 บาท', x + 135, y + 176, 44, { a: 'center' }) })), p3: phone(3), p1: phone(1), c: code(10.6, 3.6, ['@media (max-width: 600px) {', '  .menu {', '    grid-template-columns: 1fr;', '  }', '}'], NEON.pink, 56, [0]) }, lines: [
    { head: 'มือถือ เบียดจนอ่านไม่ออก', show: { pc: [-4.6, 3.5, 1.1], p3: [6.6, 3.5, 1, .3] }, tags: [['จอคอม', -4.6, .2, 'good', .15], ['มือถือ', 6.6, -.1, 'bad', .4]] },
    { head: 'media query = ถ้าจอแคบ', show: { c: [-3.6, 3.6, 1.15], p1: [7.4, 3.5, 1, .35] }, tags: [['เหลือช่องเดียว', 7.4, -.1, 'good', .45]] },
    { head: 'responsive = ปรับตามจอ', show: { pc: [-4.6, 3.5, 1.1], p1: [6.6, 3.5] }, tags: [['3 ช่อง', -4.6, .2, 'good', .2], ['1 ช่อง', 6.6, -.1, 'good', .3]] },
  ] },
  sum: { place: 'fair', make: { a: box('flexbox', 5.4, 2.4, HUE[2], NEON.pink), g: box('grid', 5.4, 2.4, HUE[0], NEON.cyan), m: box('media query', 5.4, 2.4, HUE[3], NEON.green), q: emoji('🤔', 2.4), ...many(12) }, lines: [
    { head: 'สามเครื่องมือจัดหน้า', show: { a: [-7, 3.6], g: [0, 3.6], m: [7, 3.6] }, tags: [['แถวเดียว', -7, 1.5, 2], ['ตาราง', 0, 1.5, 0], ['ปรับตามจอ', 7, 1.5, 3]] },
    { head: '12 ใบ แถวละ 4 ใช้ตัวไหน?', show: { ...at(12, 12, -9.9, 2.4, 1.8, 0, .75), q: [0, 5.2, 1, .4, 1] } },
    { head: 'คำตอบ: grid', show: { ...at(12, 4, -4.5, 5.6, 3, 2.2) } },
  ] },
})
