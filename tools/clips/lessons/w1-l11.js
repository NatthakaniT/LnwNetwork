// บท "Angular": แฟรนไชส์ -> TypeScript -> component แยกหน้าที่ -> วงเล็บสามแบบ -> service -> เลือกตัวไหน
import stage, { HUE, NEON, arrow, box, code, emoji, label, man, no, web, word } from '../stage.js'

const shop = (n, c) => web(4.6, 3.6, (u, W) => { u.r(0, 0, W, 90, c); u.t(n, W / 2, 48, 52, { a: 'center', b: 1, c: '#fff' }); u.t('🍜', W / 2, 210, 150, { a: 'center' }) })

export default stage({
  ask: { place: 'street', make: { a: man(0), b: man(1), c: man(2), d: man(3), w1: word('แบบ A', 3.6, 1.1), w2: word('แบบ ข', 3.6, 1.1), w3: word('แบบ 3', 3.6, 1.1), w4: word('แบบ ?', 3.6, 1.1), bk: emoji('📕', 3), s1: shop('สาขา 1', '#C4231B'), s2: shop('สาขา 2', '#C4231B'), s3: shop('สาขา 3', '#C4231B'), l: label('Angular', 6, 2, NEON.red), k1: box('🔧 เครื่องมือครบ', 6, 2, HUE[0], NEON.cyan), k2: box('📋 กติกาชัด', 6, 2, HUE[2], NEON.pink) }, lines: [
    { head: 'ต่างคนต่างเขียน', show: { a: [-8, 0, 1.2, .02, 1], b: [-2.7, 0, 1.2, .06, 1], c: [2.7, 0, 1.2, .1, 1], d: [8, 0, 1.2, .14, 1], w1: [-8, 5.6, 1, .2], w2: [-2.7, 5.6, 1, .28], w3: [2.7, 5.6, 1, .36], w4: [8, 5.6, 1, .44] } },
    { head: 'แฟรนไชส์ ทุกสาขาเหมือนกัน', show: { bk: [-9, 3.4, 1.1, .02, 1], s1: [-3.4, 3.4, 1, .15], s2: [2.6, 3.4, 1, .28], s3: [8.6, 3.4, 1, .4] }, tags: [['คู่มือ', -9, 1.1, 0, .1]] },
    { head: 'Angular = ครบ พร้อมกติกา', show: { l: [0, 5.5, 1.1], k1: [-4.6, 2.2, 1.15, .25], k2: [4.6, 2.2, 1.15, .4] } },
  ] },
  ts: { place: 'fair', make: { t: label('TypeScript', 6.4, 1.7, NEON.cyan), c: code(9.4, 1.6, ['price: number = 50'], NEON.cyan, 76), b: code(9.4, 1.6, ["price = 'ห้าสิบ'"], NEON.red, 76), x: no(.55), o: code(9.4, 1.6, ['price = 60'], NEON.green, 76), k: emoji('✅', 1.6) }, lines: [
    { head: 'TypeScript = บอกชนิดได้', show: { t: [0, 5.8, 1.05], c: [0, 2.8, 1.25, .2] }, tags: [['ต้องเป็นตัวเลข', 0, .9, 0, .4]] },
    { head: 'ใส่ผิดชนิด เตือนเลย', show: { b: [-1, 5, 1.1], x: [6.4, 5, 1, .3, 1], o: [-1, 2.2, 1.1, .45], k: [6.4, 2.2, 1, .55, 1] } },
  ] },
  comp: { place: 'city', make: { a: box('โค้ด .ts', 5.4, 2.4, HUE[0], NEON.cyan), b: box('หน้าตา .html', 5.4, 2.4, HUE[1], NEON.gold), c: box('แต่ง .css', 5.4, 2.4, HUE[2], NEON.pink), l: label('component', 6, 1.5, NEON.green), t: code(11, 3.4, ['<h2>{{ shop }}</h2>', '<button (click)="add()">เพิ่ม</button>'], NEON.gold, 60) }, lines: [
    { head: 'หนึ่งชิ้น แบ่ง 3 หน้าที่', show: { l: [0, 6, 1], a: [-7, 2.9, 1.05, .1], b: [0, 2.9, 1.05, .22], c: [7, 2.9, 1.05, .34] } },
    { head: 'template = ส่วนหน้าตา', show: { t: [0, 3.7, 1.3] } },
  ] },
  bind: { place: 'temple', make: { a: code(9, 1.6, ['{{ shop }}'], NEON.gold, 90), w: web(6, 2.6, (u, W) => u.t('ครัวป้าแดง', W / 2, 115, 96, { b: 1, a: 'center' })), r: arrow(1), b: code(10, 1.6, ['<img [src]="photo">'], NEON.cyan, 74), c: code(10, 1.6, ['<button (click)="add()">'], NEON.pink, 66), f: code(10, 1.8, ['@for (m of menus; track m.id) { }'], NEON.cyan, 58), i: code(10, 1.8, ['@if (count >= 3) { }'], NEON.gold, 66) }, lines: [
    { head: '{{ }} = โชว์ค่า', show: { a: [-5.6, 3.6, 1.05], r: [.4, 3.6, 1, .3], w: [6.4, 3.6, 1.1, .4] } },
    { head: '[ ] ส่งเข้า   ( ) รอฟัง', show: { b: [-2.4, 5.2, 1.1], c: [-2.4, 2.2, 1.1, .45] }, tags: [['ส่งค่าเข้าไป', 7.4, 5.2, 0, .2], ['รอฟัง event', 7.4, 2.2, 2, .55]] },
    { head: '@for ทำซ้ำ   @if เลือกโชว์', show: { f: [0, 5.2, 1.15], i: [0, 2.2, 1.15, .4] } },
  ] },
  svc: { place: 'street', make: { s: box('service', 5.4, 2.2, HUE[3], NEON.green), a: box('หน้ารายการ', 4.8, 1.8, HUE[0], NEON.cyan), b: box('หน้าสรุปยอด', 4.8, 1.8, HUE[2], NEON.pink), c: box('หน้าค้นหา', 4.8, 1.8, HUE[1], NEON.gold), l1: arrow(1.2, NEON.green, -145), l2: arrow(.7, NEON.green, -90), l3: arrow(1.2, NEON.green, -35) }, lines: [
    { head: 'service = งานที่ใช้ร่วมกัน', show: { s: [0, 5.6, 1.1], l1: [-3.8, 3.7, 1, .25], l2: [0, 3.65, 1, .3], l3: [3.8, 3.7, 1, .35], a: [-6.6, 1.7, 1, .3], b: [0, 1.7, 1, .4], c: [6.6, 1.7, 1, .5] }, tags: [['ขอข้อมูลจาก API', 7, 5.6, 'good', .2]] },
  ] },
  pick: { place: 'fair', make: { r: box('React', 5, 2.4, HUE[0], NEON.cyan), v: box('Vue', 5, 2.4, '#0E7F48', NEON.green), a: box('Angular', 5, 2.4, '#C4231B', NEON.red), t: emoji('🏢', 3), m: man(0), c: box('component  props  state', 13, 1.7, HUE[2], NEON.gold) }, lines: [
    { head: 'สามตัว เด่นคนละแบบ', show: { r: [-7, 3.6, 1.05], v: [0, 3.6, 1.05], a: [7, 3.6, 1.05] }, tags: [['คนใช้เยอะ', -7, 1.5, 0], ['เริ่มง่าย', 0, 1.5, 'good'], ['ระบบใหญ่', 7, 1.5, 'bad']] },
    { head: 'ใช้ตัวที่ทีมใช้', show: { r: [-6.6, 5.2, .85], v: [0, 5.2, .85], a: [6.6, 5.2, .85], c: [0, 2, 1.1, .3] }, tags: [['หลักข้างในเหมือนกัน', 0, .4, 'good', .45]] },
  ] },
  sum: { place: 'city', make: { a: box('ของครบ', 5, 2.4, HUE[0], NEON.cyan), b: box('กติกาชัด', 5, 2.4, HUE[2], NEON.pink), c: box('TypeScript', 5, 2.4, HUE[1], NEON.gold), x: code(6.4, 2, ['(click)'], NEON.pink, 110), y: code(6.4, 2, ['[src]'], NEON.cyan, 110), q: emoji('🤔', 2) }, lines: [
    { head: 'Angular = แฟรนไชส์', show: { a: [-7, 3.6, 1.05], b: [0, 3.6, 1.05], c: [7, 3.6, 1.05] } },
    { head: 'อันไหนรอฟัง event?', show: { x: [-5.4, 3.6, 1.15], y: [5.4, 3.6, 1.15], q: [0, 3.6, 1, .3, 1] } },
    { head: 'คำตอบ: ( ) วงเล็บกลม', show: { x: [-5.4, 3.6, 1.35], y: [5.4, 3.6, .95] }, tags: [['รอฟัง', -5.4, 1.5, 'good', .2], ['ส่งค่าเข้า', 5.4, 1.9, 0, .35]] },
  ] },
})
