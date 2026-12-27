// บท "DevTools": เปิดฝากระโปรง -> Elements -> Console -> Network -> ลำดับการไล่หา
import stage, { HUE, NEON, arrow, box, code, emoji, label, man, no, panel, web, word } from '../stage.js'
import { kit } from '../stage.js'

const TAB = ['Elements', 'Console', 'Network']
/** หน้าต่าง DevTools: แท็บ on สว่าง แล้วบรรทัดข้างล่าง [ข้อความ, สี] */
const dev = (on, rows, w = 10, h = 4.8) => panel(w, h, (g, W, H) => {
  const u = kit(g); g.fillStyle = '#20222B'; g.fillRect(0, 0, W, H); g.fillStyle = '#2E313D'; g.fillRect(0, 0, W, 84)
  TAB.forEach((t, i) => { const x = 24 + i * 270; u.t(t, x + 10, 44, 46, { c: i === on ? '#7FE3FF' : '#9aa0b4', b: i === on }); if (i === on) u.r(x, 76, 230, 8, '#28D8FF') })
  const q = Math.min(48, (H - 110) / rows.length * .55), step = (H - 100) / rows.length; g.textAlign = 'left'
  rows.forEach(([s, c, bg], i) => { const y = 96 + step * (i + .5); if (bg) u.r(12, y - step / 2 + 3, W - 24, step - 6, bg, 8); g.textAlign = 'left'; g.font = `600 ${q}px Consolas, Kanit`; g.fillStyle = c ?? '#E8E8F0'; g.fillText(s, 34, y + 3, W - 60) })
}, NEON.cyan)
const page = (c = '#0E7F48', s = 'บันทึก') => web(5.4, 4, (u, W) => { u.t('แจ้งซ่อม', W / 2, 80, 80, { b: 1, a: 'center' }); u.b(s, W / 2 - 160, 190, 320, 110, c, '#fff', 55) })
const R = '#FF8A80', RB = '#4A1D22'

export default stage({
  ask: { place: 'street', make: { p: page(), h: emoji('👆', 2), q: emoji('😶', 2.4), car: emoji('🚗', 4.6), m: man(0), w: emoji('🔧', 2.2), k: box('F12', 4, 2.6, HUE[0], NEON.cyan, 1.6), d: dev(1, [['พร้อมให้ดูข้างในแล้ว', '#8CFFC1'], ['> _']], 9.4, 4) }, lines: [
    { head: 'กดแล้วเงียบ เสียตรงไหน?', show: { p: [0, 3.5, 1.2], h: { from: [7, .4], to: [1.4, 1.6], a: .15, b: .45 }, q: [6.4, 4.6, 1, .5, 1] } },
    { head: 'ช่างไม่เดา เขาเปิดดู', show: { car: [2, 2.6, 1.3, .05, 0], m: [-5.6, 0, 1.4, .02, 1.6], w: [-2.4, 3.6, 1, .3, 1.8] } },
    { head: 'F12 = เปิดฝากระโปรงเว็บ', show: { k: [-7.4, 3.5, 1.15], d: [3.4, 3.6, 1.15, .3] } },
  ] },
  el: { place: 'city', make: { d: dev(0, [['<body>'], ['  <h1>แจ้งซ่อม</h1>'], ['  <button>บันทึก</button>', '#FFD15C', '#0B5B6B'], ['</body>']], 9, 4.6), p: page(), p2: page('#C4231B'), d2: dev(0, [['button {'], ['  background: red;', '#FFD15C', '#0B5B6B'], ['}']], 9, 4.6), a: emoji('🔄', 2) }, lines: [
    { head: 'Elements = ดู HTML ตอนนี้', show: { p: [-6.8, 3.5, 1.1], d: [4.4, 3.6, 1.1, .2] } },
    { head: 'ลองแก้ได้ แต่โหลดใหม่แล้วหาย', show: { p2: [-6.8, 3.5, 1.1], d2: [4.4, 3.6, 1.1], a: [-6.8, .4, 1, .55, 1.4] }, tags: [['โหลดใหม่ = กลับเป็นเดิม', -2.4, .3, 'bad', .6]] },
  ] },
  con: { place: 'fair', make: { d: dev(1, [['ReferenceError: pirce is not defined', R, RB], ['    app.js:12', '#9aa0b4']], 12, 3.6), n: dev(1, [['pirce is not defined', R, RB]], 10, 2.6), z: dev(1, [["TypeError: Cannot set properties of null", R, RB]], 12, 2.6), a: word('price', 4, 1.3), b: word('pirce', 4, 1.3), x: no(.45), e: code(10, 1.5, ["querySelector('#cuont')"], NEON.gold, 66) }, lines: [
    { head: 'Console = อ่าน error', show: { d: [0, 3.8, 1.2] }, tags: [['ผิดอะไร', 6.5, 6.4, 'bad', .3], ['ไฟล์ไหน บรรทัดไหน', -3, .9, 0, .5]] },
    { head: 'is not defined = ไม่มีชื่อนี้', show: { n: [0, 5.1, 1.1], a: [-4.4, 1.9, 1.1, .3], b: [4.4, 1.9, 1.1, .45], x: [8.6, 1.9, 1, .55, 1] }, tags: [['ชื่อที่สร้างไว้', -4.4, .4, 'good', .35], ['ชื่อที่เรียก', 4.4, .4, 'bad', .5]] },
    { head: 'of null = หยิบไม่เจอ', show: { z: [0, 5.1, 1.1], e: [0, 1.9, 1.1, .35] }, tags: [['ชื่อนี้ไม่มีบนหน้าเว็บ', 0, .4, 'bad', .45]] },
  ] },
  net: { place: 'temple', make: { d: dev(2, [['GET   index.html         200', '#8CFFC1'], ['GET   style.css          200', '#8CFFC1'], ['POST  /api/repiars       404', R, RB]], 12, 4.4), a: dev(2, [['POST  /api/repiars       404', R, RB]], 10.6, 2.5), b: dev(2, [['POST  /api/repairs       500', R, RB]], 10.6, 2.5) }, lines: [
    { head: 'Network = ดูทุกคำขอ', show: { d: [0, 3.7, 1.25] } },
    { head: '404 กับ 500 คนละเรื่อง', show: { a: [-1.6, 5.2, 1.05], b: [-1.6, 1.9, 1.05, .45] }, tags: [['ที่อยู่ผิด', 7.6, 5.2, 0, .2], ['server พัง', 7.6, 1.9, 1, .5]] },
  ] },
  way: { place: 'street', make: { a: box('1 Console', 5, 2.2, HUE[1], NEON.gold), b: box('2 Network', 5, 2.2, HUE[0], NEON.cyan), c: box('3 console.log', 5, 2.2, HUE[2], NEON.pink), r1: arrow(.9), r2: arrow(.9), l: code(9, 1.6, ['console.log(total)'], NEON.pink, 72), o: code(9, 1.6, ['> "15020"'], NEON.gold, 78), one: emoji('🔧', 2), ok: emoji('✅', 2), m: man(0), t: emoji('🔁', 2.2) }, lines: [
    { head: 'เริ่มที่ Console ก่อน', show: { a: [-7.4, 3.6], r1: [-3.9, 3.6, 1, .35], b: [0, 3.6, 1, .4] }, tags: [['มีสีแดงไหม', -7.4, 1.7, 1, .1], ['ส่งออกไปไหม', 0, 1.7, 0, .45]] },
    { head: 'ค่าระหว่างทางถูกไหม', show: { c: [0, 6, 1], l: [0, 3.7, 1.1, .15], o: [0, 1.4, 1.1, .4] }, tags: [['ควรได้ 170', 7.4, 1.4, 'bad', .5]] },
    { head: 'แก้ทีละจุด ลองทุกครั้ง', show: { m: [-8.4, 0, 1.3, .02, 1.6], one: [-3.6, 3.4, 1.3, .1, 1], r1: [-.4, 3.4, 1.2, .25], t: [2.8, 3.4, 1.3, .3, 1], r2: [5.6, 3.4, 1, .45], ok: [8.6, 3.4, 1.3, .5, 1] }, tags: [['แก้ 1 จุด', -3.6, 1.2, 0, .15], ['ลองใหม่', 2.8, 1.2, 1, .35], ['ได้ผล', 8.6, 1.2, 'good', .55]] },
  ] },
  sum: { place: 'fair', make: { a: box('Elements', 5.2, 2.4, HUE[2], NEON.pink), b: box('Console', 5.2, 2.4, HUE[1], NEON.gold), c: box('Network', 5.2, 2.4, HUE[0], NEON.cyan), p: page(), d: dev(1, [['ไม่มี error', '#8CFFC1']], 8, 2.6), q: emoji('🤔', 2.2), n: dev(2, [['POST  /api/repairs       500', R, RB]], 11, 2.8) }, lines: [
    { head: 'สามแท็บที่ใช้ทุกวัน', show: { a: [-7, 3.6], b: [0, 3.6], c: [7, 3.6] }, tags: [['หน้าตา', -7, 1.5, 2], ['error', 0, 1.5, 1], ['คำขอ', 7, 1.5, 0]] },
    { head: 'ไม่แดง แต่ข้อมูลไม่เข้า', show: { p: [-6.6, 3.5, 1.1], d: [3.6, 4.6, 1.1, .15], q: [3.6, 1.5, 1, .35, 1] } },
    { head: 'คำตอบ: Network', show: { n: [0, 4, 1.25] }, tags: [['เจอแล้ว', 0, 1.3, 'good', .35]] },
  ] },
})
