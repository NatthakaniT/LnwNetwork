// บท "Vue": HTML เดิมเติมคำสั่ง -> data กับปีกกาคู่ -> v-for v-if -> @click v-model -> เทียบ React
import stage, { HUE, NEON, arrow, box, code, emoji, label, man, web, word } from '../stage.js'

const list = (n, free) => web(6.4, 4.8, (u, W) => { ['กะเพรา 50', 'ต้มยำ 60', 'ส้มตำ 40'].slice(0, n).forEach((s, i) => { u.r(24, 20 + i * 104, W - 48, 90, i % 2 ? '#F1EEF9' : '#E3EDFF', 12); u.t(s, 54, 67 + i * 104, 52) }); if (free) u.b('ส่งฟรี!', W / 2 - 160, 350, 320, 90, '#0E7F48') })
const inp = s => web(6.6, 3.8, (u, W) => { u.r(30, 40, W - 60, 92, '#fff', 14, '#42b883'); u.t(s + '|', 56, 88, 56); u.t('สวัสดี ' + s, 40, 240, 70, { b: 1 }) })
const sign = p => word(p, 7, 1.6)

export default stage({
  ask: { place: 'street', make: { js: code(8.4, 3, ['return (', '  <h1>{shop}</h1>', ')'], NEON.cyan, 66), h: code(8.4, 2.4, ['<h1>{{ shop }}</h1>', '<p v-if="open">เปิดอยู่</p>'], NEON.green, 60), q: emoji('🤔', 2.2), v: label('Vue', 4.6, 1.8, NEON.green), a: sign('ข้าวผัด  ____ บาท'), b: sign('ข้าวผัด  45 บาท'), m: man(3) }, lines: [
    { head: 'อยากเขียนแบบ HTML เดิม', show: { js: [-2, 3.6, 1.2], q: [7, 3.8, 1.1, .3, 1] }, tags: [['React เขียนใน JavaScript', -2, 1.2, 0, .2]] },
    { head: 'Vue = HTML + คำสั่งพิเศษ', show: { v: [0, 6, 1], h: [0, 2.9, 1.35, .2] } },
    { head: 'ป้ายที่มีช่องให้เติม', show: { m: [-8.4, 0, 1.3, .02, 1.6], a: [2, 5, 1.1, .1], b: [2, 2.2, 1.1, .45] }, tags: [['เติมแล้ว', 8.8, 2.2, 'good', .5]] },
  ] },
  data: { place: 'fair', make: { d: code(7.6, 4, ['data() {', '  return {', "    shop: 'ครัวป้าแดง',", '    count: 0', '  }', '}'], NEON.gold, 56, [2, 3]), h: code(7.6, 1.6, ['<h1>{{ shop }}</h1>'], NEON.green, 66), a: arrow(1.2), w: web(6.4, 3, (u, W) => u.t('ครัวป้าแดง', W / 2, 140, 100, { b: 1, a: 'center' })) }, lines: [
    { head: 'data = ที่เก็บค่า', show: { d: [0, 3.6, 1.3] } },
    { head: '{{ }} = ช่องเติมค่า', show: { d: [-7, 4.6, .75], h: [-6.6, 1.6, 1.05, .1], a: [.4, 3, 1, .3], w: [6.4, 3.4, 1.1, .4] } },
  ] },
  dir: { place: 'city', make: { a: box('v-for', 4.6, 2, HUE[0], NEON.cyan), b: box('v-if', 4.6, 2, HUE[1], NEON.gold), c: box('v-model', 4.6, 2, HUE[2], NEON.pink), f: code(9.4, 1.5, ['<li v-for="m in menus">'], NEON.cyan, 62), l: list(3), i: code(9.4, 1.5, ['<p v-if="count >= 3">'], NEON.gold, 62), l2: list(3, 1) }, lines: [
    { head: 'v-  = คำสั่งพิเศษ', show: { a: [-6.4, 3.6, 1.1], b: [0, 3.6, 1.1], c: [6.4, 3.6, 1.1] }, tags: [['ทำซ้ำ', -6.4, 1.7, 0], ['เลือกโชว์', 0, 1.7, 1], ['ผูกช่องกรอก', 6.4, 1.7, 2]] },
    { head: 'v-for = ทำซ้ำตามรายการ', show: { f: [-5.6, 3.7, 1.05], l: [6, 3.6, 1.05, .3] } },
    { head: 'v-if = โชว์เมื่อจริง', show: { i: [-5.6, 3.7, 1.05], l2: [6, 3.6, 1.05, .2] }, tags: [['ครบ 3 จาน', -5.6, 2.2, 'good', .35]] },
  ] },
  click: { place: 'temple', make: { c: code(11, 1.5, ['<button @click="count++">'], NEON.pink, 64), a: web(5, 3, (u, W) => { u.t('0', W / 2, 90, 120, { a: 'center', b: 1 }); u.b('เพิ่ม', W / 2 - 110, 170, 220, 80, '#42b883') }), b: web(5, 3, (u, W) => { u.t('1', W / 2, 90, 120, { a: 'center', b: 1 }); u.b('เพิ่ม', W / 2 - 110, 170, 220, 80, '#42b883') }), h: emoji('👆', 1.6), r: arrow(1.2, NEON.green), m: code(8.6, 1.5, ['<input v-model="name">'], NEON.pink, 62), i1: inp('บี'), i2: inp('บีม') }, lines: [
    { head: '@click = กดแล้วทำอะไร', show: { c: [0, 6.1, 1.05], a: [-5, 2.7, 1.1, .1], h: { from: [-1, 0], to: [-4, .9], a: .2, b: .4, z: 1.6 }, r: [0, 2.7, 1, .45], b: [5, 2.7, 1.1, .5] } },
    { head: 'v-model = ผูกช่องกับค่า', show: { m: [0, 6.1, 1.05], i1: [-5, 2.6, 1.05, .1], r: [0, 2.6, .8, .4], i2: [5, 2.6, 1.05, .45] } },
  ] },
  same: { place: 'street', make: { r: label('React', 5, 1.6, NEON.cyan), v: label('Vue', 5, 1.6, NEON.green), a: box('component', 5.4, 1.5, HUE[2], NEON.pink), b: box('props', 5.4, 1.5, HUE[0], NEON.cyan), c: box('จอเปลี่ยนตามค่า', 5.4, 1.5, HUE[1], NEON.gold), x: code(8.4, 1.6, ['{open && <p>เปิดอยู่</p>}'], NEON.cyan, 60), y: code(8.4, 1.6, ['<p v-if="open">เปิดอยู่</p>'], NEON.green, 60) }, lines: [
    { head: 'หลักเดียวกัน', show: { r: [-8, 3.6, 1.05], a: [0, 5.6, 1, .15], b: [0, 3.6, 1, .25], c: [0, 1.6, 1, .35], v: [8, 3.6, 1.05] } },
    { head: 'ต่างกันที่วิธีเขียน', show: { r: [-5.8, 5.6, 1.05], x: [-5.8, 3, 1.15, .1], v: [5.8, 5.6, 1.05], y: [5.8, 3, 1.15, .35] } },
  ] },
  sum: { place: 'fair', make: { a: box('{{ }}', 4.4, 2.2, HUE[0], NEON.cyan), b: box('v-for', 4.4, 2.2, HUE[1], NEON.gold), c: box('v-if', 4.4, 2.2, HUE[2], NEON.pink), d: box('@click', 4.4, 2.2, HUE[3], NEON.green), w: inp('ปั๊ม'), q: emoji('🤔', 2.2), m: code(10, 1.6, ['<input v-model="search">'], NEON.green, 66), r: box('ช่องกรอก', 4.6, 2, HUE[0], NEON.cyan), s: box('ค่าใน data', 4.6, 2, HUE[1], NEON.gold), r1: arrow(1.6, NEON.green), r2: arrow(1.6, NEON.pink, 180) }, lines: [
    { head: 'สี่คำของ Vue', show: { a: [-8.2, 3.6], b: [-2.75, 3.6], c: [2.75, 3.6], d: [8.2, 3.6] }, tags: [['โชว์ค่า', -8.2, 1.6, 0], ['ทำซ้ำ', -2.75, 1.6, 1], ['เลือกโชว์', 2.75, 1.6, 2], ['รอกด', 8.2, 1.6, 3]] },
    { head: 'พิมพ์แล้วค่าเปลี่ยนทันที ใช้?', show: { w: [-1, 3.6, 1.2], q: [6.6, 3.8, 1, .3, 1] } },
    { head: 'คำตอบ: v-model', show: { m: [0, 5.8, 1.1], r: [-6, 2.4, 1.1, .1], r1: [0, 2.9, 1, .25], r2: [0, 1.9, 1, .4], s: [6, 2.4, 1.1, .15] }, tags: [['ไปกลับสองทาง', 0, .5, 'good', .45]] },
  ] },
})
