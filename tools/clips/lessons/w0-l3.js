// บท "CSS เบื้องต้น": ร้านเปล่า -> ใบสั่งช่างแต่งร้าน -> สี ขนาด -> class -> padding/margin -> กฎไหนชนะ
import stage, { HUE, NEON, arrow, box, code, emoji, man, no, web, word } from '../stage.js'

const bare = web(7.6, 5, u => { u.t('ร้านตามสั่ง', 40, 90, 84, { b: 1 }); u.t('เปิดทุกวัน', 40, 190, 50); u.b('สั่งเลย', 40, 260, 190, 64, '#ddd', '#111', 6) })
const nice = (c = '#E2473A') => web(7.6, 5, (u, W, H) => { u.r(0, 0, W, H, '#FFF3DC'); u.r(0, 0, W, 170, c); u.t('ร้านตามสั่ง', W / 2, 90, 96, { b: 1, a: 'center', c: '#fff' }); u.t('เปิดทุกวัน', W / 2, 240, 54, { a: 'center', c: '#5a3a1a' }); u.b('สั่งเลย', W / 2 - 160, 310, 320, 100, '#0E7F48', '#fff', 50) })
const rule = hot => code(9.4, 5, ['h1 {', '  color: red;', '  font-size: 48px;', '}'], NEON.pink, 84, hot)
const mini = f => web(6.6, 4, f)
const menu = (hot, tagged) => web(7.4, 5, (u, W) => ['ข้าวผัด', 'กะเพราไข่ดาว', 'ต้มจืด', 'ต้มยำกุ้ง'].forEach((s, i) => { const h = i % 2; if (h && hot) u.r(20, 20 + i * 118, W - 40, 104, '#E2473A', 16); u.t(s, 50, 75 + i * 118, 60, { b: h && hot ? 1 : 0, c: h && hot ? '#fff' : '#111' }); if (h && tagged) u.b('hot', W - 190, 40 + i * 118, 140, 62, '#170C33', '#FFD15C', 31) }))

export default stage({
  ask: { place: 'street', make: { a: bare, b: nice(), m: man(0), m2: man(1, 1), brush: emoji('🎨') }, lines: [
    { head: 'ร้านเปล่า ยังไม่ได้แต่ง', show: { a: [0, 3.4, 1.12], m: [-8.6, 0, 1, .1, 2] } },
    { head: 'CSS = ภาษาแต่งหน้าตา', show: { a: [-5.2, 3.4, .95], brush: [0, 3.5, 1, .15, 1], b: [5.2, 3.4, .95, .3] }, tags: [['มีแต่ HTML', -5.2, .3, 0, .1], ['ใส่ CSS แล้ว', 5.2, .3, 1, .35]] },
  ] },
  rule: { place: 'fair', make: { slip: word('ใบสั่งช่าง', 5, 1.2), l1: word('แต่งตรงไหน:  ป้ายหน้าร้าน', 9, 1.2, 0), l2: word('แต่งแบบไหน:  สีแดง ตัวใหญ่', 9, 1.2, 0), m: man(2), c0: rule([0]), c1: rule([1]), c2: rule([1, 2]) }, lines: [
    { head: 'ใบสั่งช่าง บอก 2 อย่าง', show: { slip: [0, 6, 1, .05], l1: [0, 4.2, 1, .25], l2: [0, 2.5, 1, .5], m: [-8.6, 0, 1, .1, 2] } },
    { head: 'selector = แต่งใคร', show: { c0: [0, 3.5] }, tags: [['selector: ทุก h1', 6.9, 5.2, 0, .4]] },
    { head: 'property = เปลี่ยนอะไร', show: { c1: [0, 3.5] }, tags: [['property', -3, .4, 2, .2], ['ค่า', 1.5, .4, 1, .5]] },
    { head: 'อย่าลืม  ;  ท้ายบรรทัด', show: { c2: [0, 3.5] }, tags: [['ปิดด้วย ; ทุกบรรทัด', 0, .4, 'good', .3]] },
  ] },
  look: { place: 'city', make: { c: code(7.6, 3, ['h1 {', '  color: white;', '  background: red;', '}'], NEON.cyan, 60), w: mini((u, W) => { u.r(0, 60, W, 200, '#E2473A'); u.t('ร้านตามสั่ง', W / 2, 165, 100, { b: 1, c: '#fff', a: 'center' }) }), s: mini(u => { u.t('16px', 30, 70, 32); u.t('32px', 30, 160, 64); u.t('64px', 30, 290, 128, { b: 1 }) }), c2: code(7.6, 1.6, ['font-size: 64px;'], NEON.gold, 74) }, lines: [
    { head: 'สีตัวหนังสือ กับ สีพื้น', show: { c: [-5.4, 3.5, 1.1], w: [5.4, 3.5, 1.1, .3] }, tags: [['color = ตัวหนังสือสีขาว', 5.4, .7, 0, .45], ['background = พื้นสีแดง', -5.4, .7, 1, .55]] },
    { head: 'font-size = ขนาดตัวหนังสือ', show: { c2: [-5.4, 3.5, 1.1], s: [5.4, 3.5, 1.1, .25] } },
  ] },
  cls: { place: 'street', make: { a: menu(0, 1), b: menu(1, 1), h: code(9.6, 1.4, ['<p class="hot">ต้มยำกุ้ง</p>'], NEON.gold, 60), c: code(8.2, 3.6, ['.hot {', '  background: red;', '  color: white;', '}'], NEON.pink, 74, [0]) }, lines: [
    { head: 'class = ชื่อกลุ่ม', show: { a: [-5, 3.7, .95], h: [6, 3.7, 1, .3] }, tags: [['ติดชื่อกลุ่ม hot', 6, 2.2, 1, .45]] },
    { head: 'เรียกด้วยจุด  .hot', show: { a: [-5.6, 3.7, .95], c: [5.4, 3.7, 1.1, .2] }, tags: [['จุด = ชื่อกลุ่ม', 5.4, .9, 0, .4]] },
    { head: 'แก้ที่เดียว เปลี่ยนทั้งกลุ่ม', show: { b: [-5.6, 3.7, .95, .15], c: [5.4, 3.7, 1.1] }, tags: [['เปลี่ยนพร้อมกัน', -5.6, .5, 'good', .4]] },
  ] },
  space: { place: 'temple', make: {
    o: box('', 9, 4.4, '#E9A15A', NEON.gold, .6), i: box('สั่งเลย', 5, 2, '#0A766C', NEON.green, 1), s1: box('🍜', 4, 3.6, HUE[1]), s2: box('🧋', 4, 3.6, HUE[0]), s3: box('🍧', 4, 3.6, HUE[2]), r1: arrow(1, NEON.gold), r2: arrow(1, NEON.gold) }, lines: [
    { head: 'ทุกชิ้นคือกล่อง', show: { s1: [-6.5, 2.6], s2: [0, 2.6], s3: [6.5, 2.6] }, tags: [['กล่อง', -6.5, .2, 0], ['กล่อง', 0, .2, 0], ['กล่อง', 6.5, .2, 0]] },
    { head: 'padding = ที่ว่างข้างใน', show: { o: [0, 3.4, 1, .05, 0], i: [0, 3.4, 1, .15, .5] }, tags: [['padding', 0, 1.7, 1, .35], ['padding', 0, 5.15, 1, .4]] },
    { head: 'margin = ที่ว่างข้างนอก', show: { s1: [-7, 2.6], r1: [-3.75, 2.6, 1, .35], s2: [0, 2.6], r2: [3.1, 2.6, 1, .45], s3: [7, 2.6] }, tags: [['margin', -3.5, .6, 2, .4], ['margin', 3.5, .6, 2, .5]] },
  ] },
  win: { place: 'fair', make: { a: code(6.6, 1.6, ['p { color: blue; }'], NEON.cyan, 62), b: code(6.6, 1.6, ['.hot { color: red; }'], NEON.pink, 62), c: code(6.6, 1.6, ['p { color: green; }'], NEON.green, 62), r: web(6, 3, (u, W) => u.t('ต้มยำกุ้ง', W / 2, 140, 110, { b: 1, c: '#E2231A', a: 'center' }), NEON.pink), g: web(6, 3, (u, W) => u.t('ข้าวผัด', W / 2, 140, 110, { b: 1, c: '#0E7F48', a: 'center' }), NEON.green), cup: emoji('🏆', 1.8) }, lines: [
    { head: 'เจาะจงกว่า ชนะ', show: { a: [-5.4, 5, 1.1], b: [-5.4, 2.6, 1.1], cup: [-10.6, 2.6, 1, .4, 1], r: [5.6, 3.7, 1.1, .5] }, tags: [['class เจาะจงกว่า', -5.2, .8, 'good', .45]] },
    { head: 'เท่ากัน ตัวหลังชนะ', show: { a: [-5.4, 5, 1.1], c: [-5.4, 2.6, 1.1, .1], cup: [-10.6, 2.6, 1, 0, 1], g: [5.6, 3.7, 1.1, .4] }, tags: [['เขียนทีหลัง', -5.2, .8, 'good', .35]] },
  ] },
  sum: { place: 'street', make: { c: code(7.4, 3.6, ['.btn {', '  color: white;', '  background: green;', '}'], NEON.pink, 70), n: nice(), tight: box('สั่งเลย', 4.2, 1.3, '#0E7F48', NEON.green, 1), wide: box('', 8.4, 3.6, '#0E7F48', NEON.green, 1), txt: word('สั่งเลย', 4.2, 1.3), q: emoji('🤔', 3), m: man(3, 1), ok: emoji('✅', 2) }, lines: [
    { head: 'CSS = ใบสั่งแต่งร้าน', show: { c: [-5.5, 3.6, 1.1], n: [5.3, 3.6, .95, .2] } },
    { head: 'padding หรือ margin?', show: { tight: [0, 3.2, 1.5], q: [-7, 3.4, 1, .2, 1], m: [8, 0, 1, .1, 2] } },
    { head: 'คำตอบ: padding', show: { wide: [0, 3.4, 1, .05, 0], txt: [0, 3.4, 1, .1, .8], ok: [7, 3.4, 1, .3, 1], m: [10, 0, 1, 0, 2] }, tags: [['ที่ว่างข้างในปุ่ม', 0, .7, 'good', .25]] },
  ] },
})
