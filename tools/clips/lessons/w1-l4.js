// บท "JSON และ fetch": เดลิเวอรี -> fetch/await -> JSON -> loop/filter -> res.ok -> กำลังโหลด
import { tuktuk } from '../lib.js'
import stage, { HUE, NEON, arrow, box, code, emoji, lap, man, no, rack, table, web, word } from '../stage.js'

const R = [['ปั๊มน้ำ', 'รอซ่อม'], ['พัดลม', 'เสร็จ'], ['สายพาน', 'เสร็จ'], ['เครื่องพิมพ์', 'รอซ่อม']]
const page = (rows, msg) => web(6.8, 5, (u, W) => { u.t('รายการแจ้งซ่อม', 30, 55, 56, { b: 1 }); if (msg) u.t(msg, W / 2, 250, 56, { a: 'center', c: msg.includes('ไม่') ? '#C4231B' : '#555' }); rows.forEach((r, i) => { u.r(30, 105 + i * 92, W - 60, 82, i % 2 ? '#F1EEF9' : '#E3EDFF', 10); u.t(r[0], 56, 148 + i * 92, 44); u.t(r[1], W - 56, 148 + i * 92, 44, { a: 'right', c: r[1] === 'เสร็จ' ? '#0E7F48' : '#C2401A', b: 1 }) }) })
const json = code(7.6, 4, ['{', '  "machine": "ปั๊มน้ำ",', '  "status": "รอซ่อม",', '  "cost": 1500', '}'], NEON.gold, 58)
const tuk = p => { const o = tuktuk(p); return o }

export default stage({
  ask: { place: 'street', make: { w: page([], 'ว่างเปล่า'), db: rack('database', 4), q: emoji('🤔', 2.2), t: tuk, bag: emoji('🛍️', 2.2), h: emoji('🏪', 3), m: man(0) }, lines: [
    { head: 'ข้อมูลอยู่อีกที่หนึ่ง', show: { w: [-5.4, 3.5, 1.05], q: [.6, 3.8, 1, .3, 1], db: [7, 0, 1.2, .15, 0] } },
    { head: 'เหมือนสั่งเดลิเวอรี', show: { m: [-9, 0, 1.3, .02, 1.6], h: [8.4, 3.4, 1.2, .05, 0], t: { from: [6, 0], to: [-3.4, 0], a: .15, b: .75, up: 0, z: 1.5, s: 1.1 }, bag: [-3.4, 4.6, 1, .75, 1.4] } },
  ] },
  fetch: { place: 'river', make: { c: code(11, 1.5, ["fetch('/api/repairs')"], NEON.pink, 72), w: box('หน้าเว็บ', 4.6, 2.2, HUE[0], NEON.cyan), a: rack('API', 3), t: tuk, clock: emoji('⏳', 2.4), k: code(11.6, 1.5, ["const res = await fetch('/api/repairs')"], NEON.gold, 56), f: code(11.6, 3.2, ['async function load() {', "  const res = await fetch('/api/repairs')", '}'], NEON.pink, 56, [0]) }, lines: [
    { head: 'fetch = ส่งไรเดอร์ไปรับ', show: { c: [0, 6.2, 1.02], w: [-8.4, 1.8, 1], a: [8.4, 0, 1, .05, 0], t: { from: [-5, 0], to: [4.6, 0], a: .25, b: .85, up: 0, z: 1.5 } } },
    { head: 'await = รอให้กลับมาก่อน', show: { k: [0, 6.2, 1.02], w: [-8.4, 1.8, 1], a: [8.4, 0, 1, 0, 0], t: { from: [4.6, 0], to: [-4.6, 0], a: .2, b: .85, up: 0, z: 1.5 }, clock: [0, 4, 1, .15, .3] } },
    { head: 'async ต้องอยู่หน้า function', show: { f: [0, 3.6, 1.25] }, tags: [['มี async ถึงใช้ await ได้', 0, .7, 'good', .4]] },
  ] },
  json: { place: 'city', make: { bag: emoji('🛍️', 3.4), a: arrow(1.4), j: json, o: code(6.6, 4, ['{', "  machine: 'ปั๊มน้ำ',", "  status: 'รอซ่อม',", '  cost: 1500', '}'], NEON.cyan, 56), c: code(10.4, 1.5, ['const data = await res.json()'], NEON.pink, 60), t: word('"ข้อความ"', 4.6, 1.8), b: box('data', 4.4, 2.6, HUE[3], NEON.green) }, lines: [
    { head: 'JSON = ข้อความในถุง', show: { bag: [-6.6, 3.6, 1, .02, 1], a: [-2.6, 3.6, 1, .2], j: [4, 3.6, 1.2, .3] } },
    { head: 'หัวข้อต้องมี " " เสมอ', show: { o: [-5.8, 3.6, 1.1, .05], j: [5.4, 3.6, 1.1] }, tags: [['object ใน JavaScript', -5.8, .9, 0, .15], ['JSON', 5.4, .9, 1, .3]] },
    { head: 'res.json() = แกะถุง', show: { c: [0, 6, 1.02], t: [-6, 2.6, 1.1, .1], a: [0, 2.6, 1.2, .35], b: [6, 2.6, 1.05, .5] }, tags: [['ยังเป็นข้อความ', -6, .8, 0, .2], ['ใช้ในโค้ดได้แล้ว', 6, .8, 'good', .55]] },
  ] },
  show: { place: 'temple', make: { d: box('data', 4.2, 2.4, HUE[3], NEON.green), a: arrow(1.4), p: page(R), p2: page(R.filter(r => r[1] === 'รอซ่อม')), c: code(9, 3, ["data.filter((r) =>", "  r.status === 'รอซ่อม'", ')'], NEON.pink, 62) }, lines: [
    { head: 'วน loop ทีละใบ', show: { d: [-7, 3.5], a: [-2.8, 3.5, 1, .2], p: [4.2, 3.5, 1.15, .3] }, tags: [['4 ใบ', -7, 1.6, 0, .1], ['4 แถว', 4.2, .1, 'good', .45]] },
    { head: 'filter = คัดเฉพาะที่ตรง', show: { c: [-5.8, 3.6, 1.1], p2: [5.6, 3.5, 1.1, .35] }, tags: [['เหลือ 2 แถว', 5.6, .2, 'good', .5]] },
  ] },
  fail: { place: 'street', make: { w: box('หน้าเว็บ', 4.6, 2.2, HUE[0], NEON.cyan), t: tuk, n4: box('404', 4, 2.2, '#C4231B', NEON.red), n5: box('500', 4, 2.2, '#C4231B', NEON.red), c: code(9.4, 3.4, ['if (!res.ok) {', "  บอกว่า 'โหลดไม่สำเร็จ'", '  return', '}'], NEON.pink, 60, [0]), p: page([], 'โหลดไม่สำเร็จ'), l: page([], '⏳ กำลังโหลด…'), z: page([]) }, lines: [
    { head: 'กลับมาแล้ว แต่ไม่ได้ของ', show: { w: [-8, 3.2, 1], t: { from: [5, 0], to: [-3.4, 0], a: .05, b: .5, up: 0, z: 1.5 }, n4: [3, 3.6, 1.1, .4], n5: [8.2, 3.6, 1.1, .6] }, tags: [['หาไม่เจอ', 3, 1.7, 'bad', .45], ['server พัง', 8.2, 1.7, 'bad', .65]] },
    { head: 'เช็ก res.ok ก่อนแกะถุง', show: { c: [-5.4, 3.6, 1.1], p: [6, 3.5, 1.05, .35] } },
    { head: 'บอกว่ากำลังโหลด', show: { z: [-5.4, 3.5, 1.05], l: [5.4, 3.5, 1.05, .25] }, tags: [['ค้างหรือเปล่า?', -5.4, .3, 'bad', .15], ['อ๋อ รอแป๊บ', 5.4, .3, 'good', .35]] },
  ] },
  sum: { place: 'fair', make: { a: box('fetch', 4.4, 2.2, HUE[0], NEON.cyan), b: box('await', 4.4, 2.2, HUE[1], NEON.gold), c: box('json', 4.4, 2.2, HUE[2], NEON.pink), d: box('loop', 4.4, 2.2, HUE[3], NEON.green), k: code(11.4, 1.5, ["const res = fetch('/api/repairs')"], NEON.gold, 60), q: emoji('🤔', 2.6), r: code(9, 1.7, ['> Promise {<pending>}'], NEON.red, 66), bill: emoji('🧾', 2.8), x: no(.5) }, lines: [
    { head: 'ไปรับ รอ แกะ จัด', show: { a: [-8.2, 3.6], b: [-2.75, 3.6], c: [2.75, 3.6], d: [8.2, 3.6] }, tags: [['ไปรับ', -8.2, 1.6, 0], ['รอ', -2.75, 1.6, 1], ['แกะถุง', 2.75, 1.6, 2], ['จัดลงตาราง', 8.2, 1.6, 3]] },
    { head: 'ลืม await จะได้อะไร?', show: { k: [0, 4.4, 1.15], q: [0, 1.8, 1, .3, 1] } },
    { head: 'คำตอบ: ได้แค่ใบรับออเดอร์', show: { k: [0, 5.6, 1], r: [1.6, 2.8, 1.15, .15], bill: [-6.4, 2.8, 1, .3, 1] }, tags: [['ของยังไม่มา', 1.6, 1.1, 'bad', .35]] },
  ] },
})
