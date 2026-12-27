// บท "JavaScript กับหน้าเว็บ (DOM)": กริ่งในร้าน -> DOM -> querySelector -> textContent -> event -> null
import stage, { HUE, NEON, arrow, box, code, emoji, label, man, no, web, word } from '../stage.js'

const shop = (n, t = 'ร้านตามสั่ง', hot) => web(6.6, 4.8, (u, W) => { u.t(t, W / 2, 80, 78, { b: 1, a: 'center' }); if (hot) u.r(W / 2 - 200, 140, 400, 96, '#FFE08A', 14, '#E2473A'); u.t(`ตะกร้า ${n} จาน`, W / 2, 190, 60, { a: 'center' }); u.b('เพิ่ม 1 จาน', W / 2 - 180, 290, 360, 104, '#0E7F48', '#fff', 52) })
const node = (s, i) => box(s, 3.2, 1.3, HUE[i], NEON.gold, .8)
const find = (q, r) => web(6.8, 5, (u, W) => { u.r(30, 30, W - 60, 84, '#fff', 42, '#0d6efd'); u.t('🔍 ' + q, 60, 74, 48); r.forEach((s, i) => { u.r(30, 150 + i * 104, W - 60, 90, '#F1EEF9', 12); u.t(s, 60, 197 + i * 104, 50) }) })

export default stage({
  ask: { place: 'street', make: { s: shop(0), js: box('JavaScript', 5, 2, '#B98A00', NEON.gold), q: emoji('🤔', 2.2), bell: emoji('🔔', 2.6), c: man(0), st: man(1, 1), sign: word('วันนี้มี ต้มยำ', 5, 1.4) }, lines: [
    { head: 'จะไปแก้หน้าเว็บได้ยังไง?', show: { js: [-6.4, 3.6], q: [-1.2, 3.8, 1, .25, 1], s: [5.4, 3.5, 1.1, .1] } },
    { head: 'กดกริ่ง ได้ยิน ไปแก้ป้าย', show: { c: [-9, 0, 1.3, .02, 1.6], bell: [-4.6, 3, 1, .15, 1.4], st: [0, 0, 1.3, .35, 1.6], sign: [6.4, 3.4, 1.2, .55] }, tags: [['กด', -4.6, 1.2, 0, .2], ['ได้ยิน', 0, 5.4, 1, .4], ['แก้ป้าย', 6.4, 2, 'good', .6]] },
  ] },
  dom: { place: 'fair', make: { c: code(6.6, 3.4, ['<h1>ร้าน</h1>', '<p>ตะกร้า</p>', '<button>เพิ่ม</button>'], NEON.pink, 62), a: arrow(1.2), n0: node('body', 2), n1: node('h1', 0), n2: node('p', 1), n3: node('button', 3), l1: arrow(1.2, NEON.cyan, -145), l2: arrow(.9, NEON.cyan, -90), l3: arrow(1.2, NEON.cyan, -35) }, lines: [
    { head: 'DOM = หน้าเว็บที่หยิบได้', show: { c: [-6.6, 3.6, 1.05], a: [-1.4, 3.6, 1, .25], n1: [4.6, 5.6, 1.2, .35], n2: [4.6, 3.6, 1.2, .45], n3: [4.6, 1.6, 1.2, .55] } },
    { head: 'ซ้อนกันเป็นต้นไม้', show: { n0: [0, 5.8, 1.3, .02], l1: [-3.2, 4.1, 1, .2, .2], l2: [0, 4.2, 1, .25, .2], l3: [3.2, 4.1, 1, .3, .2], n1: [-6, 2.2, 1.3], n2: [0, 2.2, 1.3], n3: [6, 2.2, 1.3] } },
  ] },
  find: { place: 'city', make: { h: emoji('🤏', 2.4), s: shop(0, undefined, 1), c: code(11.4, 1.5, ["document.querySelector('#count')"], NEON.pink, 60), k: code(8, 3, ['#count   id ชื่อ count', '.hot     class ชื่อ hot', 'button   tag ปุ่ม'], NEON.gold, 58) }, lines: [
    { head: 'querySelector = หยิบชิ้นนี้', show: { c: [0, 6.2, 1.02], s: [0, 2.7, .95, .15], h: { from: [9, 5], to: [3.6, 3.2], a: .3, b: .6, z: 1.6 } } },
    { head: 'ใช้ selector แบบ CSS', show: { c: [0, 6.2, 1.02], k: [0, 2.8, 1.25, .2] } },
  ] },
  edit: { place: 'temple', make: { c: code(9, 1.5, ["title.textContent = 'เปิดแล้ว'"], NEON.pink, 62), a: shop(0), b: shop(0, 'เปิดแล้ว'), ar: arrow(1.4, NEON.green) }, lines: [
    { head: 'textContent = แก้ข้อความ', show: { c: [0, 6.3, 1.05], a: [-5, 2.7, .9, .1], ar: [0, 2.7, 1, .4], b: [5, 2.7, .9, .5] } },
  ] },
  event: { place: 'street', make: { bell: emoji('🔔', 2.4), b1: box('click', 4, 1.9, HUE[0], NEON.cyan), b2: box('input', 4, 1.9, HUE[1], NEON.gold), b3: box('submit', 4, 1.9, HUE[2], NEON.pink), c: code(11.4, 3.2, ["btn.addEventListener('click', () => {", '  count.textContent = n', '})'], NEON.pink, 60, [0]), st: man(1, 1), s0: shop(0), s1: shop(1), hand: emoji('👆', 2), f0: find('ปั๊', ['ปั๊มน้ำ', 'ปั๊มลม']) }, lines: [
    { head: 'event = มีเรื่องเกิดขึ้น', show: { bell: [0, 5.6, 1, .05, 1], b1: [-6, 2.8, 1.1, .15], b2: [0, 2.8, 1.1, .3], b3: [6, 2.8, 1.1, .45] }, tags: [['คลิก', -6, 1, 0, .2], ['พิมพ์', 0, 1, 1, .35], ['ส่งฟอร์ม', 6, 1, 2, .5]] },
    { head: 'addEventListener = รอฟัง', show: { st: [-9, 0, 1.3, .05, 1.6], c: [1.6, 3.6, 1.15, .1] } },
    { head: 'กดหนึ่งครั้ง ทำหนึ่งครั้ง', show: { s0: [-5, 3.4], hand: { from: [-1, .6], to: [-4.2, 1.6], a: .1, b: .35 }, s1: [5, 3.4, 1, .45] }, tags: [['ก่อนกด', -5, .3, 0, .1], ['หลังกด', 5, .3, 'good', .5]] },
    { head: 'input = ตอนพิมพ์', show: { f0: [0, 3.5, 1.15] }, tags: [['พิมพ์แค่ ปั๊ ก็เจอ', 7, 2, 'good', .35]] },
  ] },
  null: { place: 'fair', make: { a: code(10.6, 1.5, ["querySelector('#cuont')"], NEON.gold, 66), n: box('null', 4, 1.8, '#C4231B', NEON.red), e: code(12.6, 1.5, ['Cannot set properties of null'], NEON.red, 60), h: code(8, 1.5, ['<span id="count">'], NEON.cyan, 62), x: no(.5) }, lines: [
    { head: 'หยิบไม่เจอ = null', show: { a: [0, 5.8, 1.05], n: [0, 3.4, 1.1, .25], e: [0, 1.2, 1, .5] } },
    { head: 'เช็กชื่อให้ตรงกัน', show: { h: [0, 5.4, 1.15], x: [0, 3.7, 1, .4, 1], a: [0, 2, 1.05] }, tags: [['count', 7, 5.4, 'good', .25], ['cuont สลับตัว!', 8.4, 2, 'bad', .4]] },
  ] },
  sum: { place: 'city', make: { a: box('หยิบ', 4.6, 2.4, HUE[0], NEON.cyan), b: box('รอฟัง', 4.6, 2.4, HUE[1], NEON.gold), c: box('แก้', 4.6, 2.4, HUE[2], NEON.pink), r1: arrow(1), r2: arrow(1), s: shop(0), z: emoji('😴', 2.4), st: man(1, 1), q: emoji('❓', 2.4) }, lines: [
    { head: 'สามขั้นของทุกหน้าเว็บ', show: { a: [-7, 3.6], r1: [-3.6, 3.6], b: [0, 3.6], r2: [3.4, 3.6], c: [7, 3.6] }, tags: [['querySelector', -7, 1.5, 0], ['addEventListener', 0, 1.5, 1], ['textContent', 7, 1.5, 2]] },
    { head: 'กดแล้วเงียบ ขาดอะไร?', show: { s: [-1.4, 3.4, 1.1], q: [6, 3.6, 1, .3, 1] } },
    { head: 'คำตอบ: ไม่มีคนรอฟัง', show: { a: [-7, 3.6, .9], b: [0, 3.6, 1.25], c: [7, 3.6, .9] }, tags: [['ขาดตัวนี้', 0, 1.2, 'bad', .2]] },
  ] },
})
