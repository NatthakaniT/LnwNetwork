// บท "npm": ตำซอสเอง -> ร้านของสำเร็จรูป -> package.json -> ส่งให้เพื่อน -> ปุ่มลัด -> ดูฉลาก
import stage, { HUE, NEON, arrow, box, code, emoji, label, man, no, word } from '../stage.js'

const pk = (s, i) => box(s, 3.6, 2.2, HUE[i % 4], NEON.gold, 1.6)
const json = hot => code(8.4, 4.4, ['{', '  "name": "repair-web",', '  "dependencies": {', '    "dayjs": "^1.11.0"', '  }', '}'], NEON.gold, 54, hot)
const term = (...l) => code(9.6, 1.1 + l.length * .7, l, NEON.green, 66)

export default stage({
  ask: { place: 'street', make: { m: man(0), mo: emoji('🥵', 2.2), h: word('ตำเองทุกขวด', 5.6, 1.4), c: code(8.4, 4, ['// 25 ธ.ค. 2569', 'const y = d.getFullYear() + 543', "const m = ['ม.ค.', 'ก.พ.', ...]", '// อีก 80 บรรทัด...'], NEON.pink, 52), s1: pk('🍶', 0), s2: pk('🧂', 1), s3: pk('🌶️', 2) }, lines: [
    { head: 'ต้องเขียนเองหมดเลยเหรอ?', show: { m: [-8, 0, 1.3, .02, 1.6], mo: [-8, 6, 1, .4, 1.4], c: [2.6, 3.6, 1.2, .15] } },
    { head: 'ของดีมีขาย ซื้อมาใช้ได้', show: { m: [-8, 0, 1.3, 0, 1.6], s1: [-2.6, 3], s2: [2.2, 3], s3: [7, 3] }, tags: [['น้ำปลา', -2.6, 1.1, 0, .15], ['เกลือ', 2.2, 1.1, 1, .25], ['พริก', 7, 1.1, 2, .35]] },
  ] },
  npm: { place: 'fair', make: { n: label('npm', 4.6, 1.6, NEON.red), a: pk('dayjs', 0), b: pk('chart.js', 1), c: pk('react', 2), d: pk('express', 3), big: box('dayjs', 6, 3.2, HUE[0], NEON.cyan, 2), v: word('รุ่น 1.11.0', 4.6, 1.2), nd: box('Node.js', 6, 2.8, '#0E7F48', NEON.green, 1.6), in: label('npm', 4, 1.4, NEON.red), t: code(7.4, 1.6, ['node app.js'], NEON.green, 80) }, lines: [
    { head: 'npm = ร้านโค้ดสำเร็จรูป', show: { n: [0, 6], a: [-7.2, 2.8], b: [-2.4, 2.8], c: [2.4, 2.8], d: [7.2, 2.8] } },
    { head: 'package = หนึ่งห่อ', show: { big: [0, 3.4, 1.1], v: [0, 1, 1, .4, 2] }, tags: [['ชื่อ', 5.6, 4.2, 0, .3], ['เลขรุ่น', 5.6, 1, 1, .5]] },
    { head: 'มากับ Node.js', show: { nd: [-5.4, 3.4, 1.15], in: [-5.4, 1.1, 1, .25, 2], t: [5.6, 3.4, 1.1, .4] }, tags: [['รันนอก browser ได้', 5.6, 1.8, 'good', .5]] },
  ] },
  init: { place: 'city', make: { t1: term('npm init -y'), t2: term('npm install dayjs'), j0: code(8.4, 3, ['{', '  "name": "repair-web"', '}'], NEON.gold, 58), j1: json([3]), a: arrow(1.2), f: emoji('📁', 3.6), t3: word('node_modules', 6.4, 1.3), p1: pk('dayjs', 0) }, lines: [
    { head: 'package.json = รายการของ', show: { t1: [-5.8, 3.6, 1], a: [0, 3.6, .8, .25], j0: [6, 3.6, 1.05, .35] } },
    { head: 'install = สั่งของ แล้วจดให้', show: { t2: [-5.8, 3.6, 1], a: [0, 3.6, .8], j1: [6, 3.6, 1.05, .35] }, tags: [['จดให้แล้ว', 6, .7, 'good', .5]] },
    { head: 'ของจริงอยู่ node_modules', show: { p1: { from: [-8, 5], to: [-1.4, 3.6], a: .1, b: .5, s: .8 }, f: [2.4, 3.6, 1.3, .05, 0], t3: [2.4, 1, 1, .2] }, tags: [['หลายหมื่นไฟล์', 8.4, 3.6, 'bad', .45]] },
  ] },
  team: { place: 'street', make: { f: emoji('📁', 3), x: no(.55), j: emoji('📄', 3), g: box('Git', 4.4, 2.6, HUE[1], NEON.gold), a: arrow(1.6), m: man(1, 1), t: term('npm install'), ok: emoji('📁', 3), l: code(9, 3, ['"dayjs": {', '  "version": "1.11.19"', '}'], NEON.gold, 62), c1: box('เครื่องเรา', 4.4, 1.7, HUE[0], NEON.cyan), c2: box('เครื่องเพื่อน', 4.4, 1.7, HUE[3], NEON.green) }, lines: [
    { head: 'ส่งแค่รายการ ไม่ส่งของ', show: { f: [-7, 5.1, 1], x: [-3.4, 5.1, 1, .3, 1], j: [-7, 1.8, 1, .1], a: [-2.2, 1.8, 1.3, .4], g: [5.4, 3.4, 1.2, .1] }, tags: [['node_modules', -10, 3.6, 'bad', .15], ['package.json', -7, .1, 'good', .3]] },
    { head: 'พิมพ์คำเดียว ได้ของครบ', show: { m: [-9, 0, 1.3, .02, 1.6], t: [-1.6, 3.6, 1.05, .15], a: [4.8, 3.6, .8, .4], ok: [8.4, 3.6, 1.1, .5, 1] }, tags: [['ครบทุกห่อ', 8.4, 1.4, 'good', .55]] },
    { head: 'lock = จดเลขรุ่นเป๊ะ ๆ', show: { l: [0, 5, 1.1], c1: [-5, 1.6, 1, .3], c2: [5, 1.6, 1, .4] }, tags: [['1.11.19', -5, 0, 0, .4], ['1.11.19', 5, 0, 0, .5]] },
  ] },
  run: { place: 'temple', make: { t: term('npm run dev', '> http://localhost:5173'), a: arrow(1.2), w: emoji('🌐', 4) }, lines: [
    { head: 'npm run dev = ปุ่มลัด', show: { t: [-4.6, 3.6, 1.15], a: [2.8, 3.6, 1, .35], w: [7.4, 3.6, 1.1, .45, 1] }, tags: [['ลองในเครื่องเรา', 7.4, .9, 'good', .55]] },
  ] },
  safe: { place: 'fair', make: { p: box('dayjs', 5, 2.6, HUE[0], NEON.green, 1.6), b: box('dayjss', 5, 2.6, '#7A1420', NEON.red, 1.6), q: emoji('🔎', 2.4) }, lines: [
    { head: 'ดูฉลากก่อนซื้อ', show: { p: [-5.6, 3.6, 1.15], b: [5.6, 3.6, 1.15, .3], q: [0, 3.6, 1, .15, 1] }, tags: [['ยอดโหลดหลายล้าน', -5.6, 1.4, 'good', .25], ['สะกดคล้าย ระวัง!', 5.6, 1.4, 'bad', .45]] },
  ] },
  sum: { place: 'street', make: { a: box('package.json', 5.8, 2.2, HUE[0], NEON.cyan), b: box('install', 5.8, 2.2, HUE[1], NEON.gold), c: box('run', 5.8, 2.2, HUE[2], NEON.pink), e: code(11.6, 1.7, ["Cannot find package 'dayjs'"], NEON.red, 66), q: emoji('🤔', 2.4), t: term('npm install'), ok: emoji('✅', 2) }, lines: [
    { head: 'สามอย่างของ npm', show: { a: [-7.4, 3.6], b: [0, 3.6], c: [7.4, 3.6] }, tags: [['รายการ', -7.4, 1.6, 0], ['สั่งของ', 0, 1.6, 1], ['ปุ่มลัด', 7.4, 1.6, 2]] },
    { head: 'หา package ไม่เจอ ทำไง?', show: { e: [0, 4.4, 1.15], q: [0, 1.7, 1, .3, 1] } },
    { head: 'คำตอบ: npm install', show: { e: [0, 5.6, .95], t: [0, 3.1, 1.15, .15], ok: [7.4, 3.1, 1, .4, 1] } },
  ] },
})
