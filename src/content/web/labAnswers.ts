// เฉลยของช่องลองโค้ดทุกบท ใช้ตรวจว่าโจทย์ทำได้จริง (ไม่ได้โชว์ผู้เรียน)
// good[i] = โค้ดที่ข้อ i ต้องผ่าน / bad[i] = โค้ดที่ข้อ i ต้องไม่ผ่าน (ปกติ = โค้ดก่อนทำข้อนั้น)
// ต่อโค้ดสะสมแบบผู้เรียนจริง: แต่ละขั้นแก้จากขั้นก่อน
type Step = (code: string) => string
export const steps = (start: string, ...fs: Step[]) => {
  const good: string[] = []
  const bad: string[] = []
  let code = start
  for (const f of fs) { bad.push(code); code = f(code); good.push(code) }
  return { good, bad }
}
const add = (s: string): Step => (c) => c + s + '\n'
const swap = (a: string, b: string): Step => (c) => {
  if (!c.includes(a)) throw new Error(`ไม่เจอ ${a}`)
  return c.replace(a, () => b)
}
const js = (s: string): Step => swap('</script>', s + '\n</script>')
const load = (s: string): Step => swap('\n}\nload()', '\n' + s + '\n}\nload()')
const only = (s: string): Step => () => s

export const labAnswers: Record<string, Step[]> = {
  'w0-l3': [
    swap('black', 'tomato'),
    swap('tomato;', 'tomato;\n  font-size: 48px;'),
    swap('</style>', '.hot {\n  background: gold;\n}\n</style>'),
    swap('</style>', 'button {\n  padding: 12px;\n}\n</style>'),
    (c) => swap('gold;', 'gold;\n  color: red;')(swap('.hot {', 'p {\n  color: gray;\n}\n.hot {')(c)),
  ],
  'w0-l4': [
    add('const total = price * 3\nconsole.log(total)'),
    add("if (total >= 100) {\n  console.log('ส่งฟรี')\n} else {\n  console.log('คิดค่าส่ง')\n}"),
    add('function calcTotal(price, qty) {\n  return price * qty\n}\nconsole.log(calcTotal(45, 4))'),
    add("const menus = ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ']\nfor (const m of menus) {\n  console.log(m)\n}"),
    add("const order = { menu: 'ต้มยำ', qty: 2 }\nconsole.log(order.menu)"),
  ],
  'w0-l5': [
    only('SELECT machine, status FROM repairs;'),
    only("SELECT * FROM repairs WHERE status = 'รอซ่อม';"),
    only('SELECT * FROM repairs ORDER BY cost DESC;'),
    only("SELECT * FROM repairs WHERE dept = 'ผลิต' AND cost > 1000;"),
    only("INSERT INTO repairs (machine, dept, status, cost)\nVALUES ('โคมไฟ', 'คลัง', 'รอซ่อม', 200);\nSELECT * FROM repairs;"),
  ],
  'w1-l1': [
    swap('<input id="machine">', '<input id="machine" name="machine">'),
    swap('<label>', '<label for="machine">'),
    swap('name="machine">', 'name="machine" required>'),
    swap('  <button>', '  <label for="dept">แผนก</label>\n  <select id="dept" name="dept">\n    <option>ผลิต</option>\n    <option>บัญชี</option>\n  </select>\n  <button>'),
    swap('  <button>', '  <input type="date" name="date">\n  <textarea name="detail"></textarea>\n  <button>'),
  ],
  'w1-l2': [
    swap('.menu {', '.menu {\n  display: flex;'),
    swap('.menu {', '.menu {\n  gap: 16px;'),
    swap('.menu {', '.menu {\n  justify-content: space-between;'),
    swap('.shelf {', '.shelf {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 12px;'),
    swap('</style>', '@media (max-width: 600px) {\n  .shelf {\n    grid-template-columns: 1fr;\n  }\n}\n</style>'),
  ],
  'w1-l3': [
    js("title.textContent = 'ครัวป้าแดง'"),
    js("const add = document.querySelector('#add')\nadd.addEventListener('click', () => {\n  console.log('มีคนกด')\n})"),
    swap("add.addEventListener('click', () => {\n  console.log('มีคนกด')\n})", "let count = 0\nconst countEl = document.querySelector('#count')\nadd.addEventListener('click', () => {\n  count = count + 1\n  countEl.textContent = count\n})"),
    js("const nameBox = document.querySelector('#name')\nconst hello = document.querySelector('#hello')\nnameBox.addEventListener('input', () => {\n  hello.textContent = 'สวัสดี ' + nameBox.value\n})"),
    js("console.log(document.querySelector('#nothing'))"),
  ],
  'w1-l4': [
    load('  const repairs = await res.json()\n  console.log(repairs)'),
    load("  document.querySelector('#status').textContent = 'มี ' + repairs.length + ' ใบ'"),
    load("  const rows = document.querySelector('#rows')\n  for (const r of repairs) {\n    const tr = rows.insertRow()\n    tr.insertCell().textContent = r.machine\n    tr.insertCell().textContent = r.status\n  }"),
    swap('  for (const r of repairs)', "  const waiting = repairs.filter((r) => r.status === 'รอซ่อม')\n  for (const r of waiting)"),
    (c) => swap('/api/repairs', '/api/broken')(swap('  console.log(res.status)', "  console.log(res.status)\n  if (!res.ok) {\n    document.querySelector('#status').textContent = 'โหลดไม่สำเร็จ'\n    return\n  }")(c)),
  ],
  'w1-l5': [
    swap('consol.log', 'console.log'),
    swap('#totel', '#total'),
    swap('price + ship', 'Number(price) + Number(ship)'),
    swap('/api/repiars', '/api/repairs'),
  ],
  'w1-l7': [
    swap('id="send"', 'id="send" class="btn btn-primary"'),
    swap('id="del"', 'id="del" class="btn btn-danger"'),
    swap('<table>', '<table class="table table-striped">'),
    swap('id="info">\n  <div>', 'id="info" class="card">\n  <div class="card-body">'),
    add('<div class="row">\n  <div class="col-6">ซ้าย</div>\n  <div class="col-6">ขวา</div>\n</div>'),
  ],
  'w1-l8': [
    swap('<button class="">', '<button class="bg-orange-600 text-white">'),
    swap('text-white', 'text-white p-4'),
    swap('text-white p-4', 'text-white p-4 rounded-lg'),
    swap('rounded-lg', 'rounded-lg hover:bg-orange-800'),
    swap('id="shelf" class=""', 'id="shelf" class="grid grid-cols-1 md:grid-cols-3 gap-4"'),
  ],
  'w1-l9': [
    swap('      <MenuCard />', '      <MenuCard />\n      <MenuCard />\n      <MenuCard />'),
    (c) => swap('      <MenuCard />\n      <MenuCard />\n      <MenuCard />', '      <MenuCard name="ข้าวผัด" />\n      <MenuCard name="ต้มยำ" />\n      <MenuCard name="ส้มตำ" />')(swap('MenuCard() {\n  return <h3>ข้าวผัด</h3>', 'MenuCard({ name }) {\n  return <h3>{name}</h3>')(c)),
    (c) => swap('    </div>', '      <button onClick={() => setCount(count + 1)}>เพิ่ม</button>\n      <p>{count} จาน</p>\n    </div>')(swap('function App() {', 'function App() {\n  const [count, setCount] = useState(0)')(c)),
    swap('    </div>', '      {count >= 3 && <b>ส่งฟรี</b>}\n    </div>'),
    (c) => "const menus = ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ']\n" + swap('      <MenuCard name="ข้าวผัด" />\n      <MenuCard name="ต้มยำ" />\n      <MenuCard name="ส้มตำ" />', '      {menus.map((m) => <MenuCard key={m} name={m} />)}')(c),
  ],
  'w1-l10': [
    swap('ชื่อร้าน', '{{ shop }}'),
    swap('</div>', '  <ul>\n    <li v-for="m in menus">{{ m }}</li>\n  </ul>\n</div>'),
    swap('</div>', '  <button @click="count++">เพิ่ม</button>\n  <p>{{ count }} จาน</p>\n</div>'),
    swap('</div>', '  <b v-if="count >= 3">ส่งฟรี</b>\n</div>'),
    swap('</div>', '  <input v-model="name">\n  <p>สวัสดี {{ name }}</p>\n</div>'),
  ],
}
