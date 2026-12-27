import type { Lesson } from '../../types'
import clip from '../../clips/w0-l5.json'
import { pre, q } from '../q'

// database จริงตัวเล็ก (SQLite) ทำงานใน browser: สร้างตารางตัวอย่างใหม่ทุกครั้ง แล้วรันคำสั่งของผู้เรียน ผลของคำสั่งสุดท้ายอยู่ใน window.result
const wrap = `<style>body{font:16px sans-serif;margin:12px}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:5px 10px;text-align:left}th{background:#e8f0ff}</style>
<div id="out">กำลังเปิด database…</div>
<script src="https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-asm.js"></script>
<script type="text/plain" id="sql">{{code}}</script>
<script>
initSqlJs().then((SQL) => {
  const db = new SQL.Database(), out = document.getElementById('out')
  db.run("CREATE TABLE repairs (id INTEGER PRIMARY KEY, machine TEXT, dept TEXT, status TEXT, cost INTEGER)")
  db.run("INSERT INTO repairs VALUES (1,'ปั๊มน้ำ','ผลิต','รอซ่อม',1500),(2,'พัดลม','บัญชี','เสร็จ',300),(3,'สายพาน','ผลิต','เสร็จ',4200),(4,'เครื่องพิมพ์','บัญชี','รอซ่อม',900),(5,'มอเตอร์','ผลิต','รอซ่อม',800),(6,'แอร์','คลัง','กำลังซ่อม',2500)")
  try {
    window.result = db.exec(document.getElementById('sql').textContent).at(-1)
    out.textContent = window.result ? '' : 'คำสั่งทำงานแล้ว แต่ไม่มีแถวตอบกลับมา'
    if (window.result) {
      const t = out.appendChild(document.createElement('table'))
      for (const [i, r] of [result.columns, ...result.values].entries()) { const tr = t.insertRow(); for (const c of r) tr.appendChild(document.createElement(i ? 'td' : 'th')).textContent = c }
      out.append(result.values.length + ' แถว')
    }
  } catch (e) { out.textContent = 'คำสั่งผิด อ่านในช่อง Console'; console.error(e.message) }
  window.ready = true
})
</script>`

export const lesson: Lesson = {
  id: 'w0-l5', part: 0, order: 5, status: 'ready',
  titleTh: 'SQL เบื้องต้น',
  analogyTh: 'เขียนใบเบิก ให้คนเฝ้าห้องเก็บของไปหยิบมาให้',
  ciscoModules: [],
  requires: [{ lesson: 'w0-l1', useTh: 'database คือห้องเก็บของหลังครัว บทนี้หัดเขียนใบเบิกของจากห้องนั้น' }],
  precheck: [
    pre('w0-l1', 'c1', 'ข้อมูลของระบบ เช่น รายการแจ้งซ่อม เก็บไว้ที่ไหน?', ['ใน CSS', 'ใน database', 'ในปุ่มบนหน้าเว็บ'], 1, '**database** คือห้องเก็บของ เก็บข้อมูลเป็นตาราง\nบทนี้เราจะสั่งมันเอง'),
    pre('w0-l1', 'c2', 'ในระบบจริง ใครเป็นคนสั่ง database?', ['ลูกค้าสั่งเองจากหน้าเว็บ', 'browser', 'backend'], 2, 'ลูกค้าเข้าห้องเก็บของเองไม่ได้ **backend** เป็นคนสั่งให้\nบทนี้เราสวมบทเป็น backend'),
  ],
  videos: [
    { youtubeId: 'ofWRV8dpVqo', durationSec: 1409, titleTh: 'พื้นฐาน MySQL (Database) และคำสั่ง SQL | Web development 101 - EP.8', channel: 'mikelopster',
      noteTh: [
        '**ดูให้เห็นว่าตารางจริงหน้าตาเป็นยังไง แล้วสั่งมันยังไง**',
        '- นาทีที่ 5:22 สร้างตาราง ดูว่าหนึ่งคอลัมน์ต้องบอกชนิดข้อมูลด้วย',
        '- นาทีที่ 13:30 SELECT กับ WHERE ช่วงนี้สำคัญสุด',
        '- นาทีที่ 17:19 UPDATE และ DELETE ดูไว้ก่อน มีบทเต็มในภาค 3',
      ].join('\n') },
  ],
  terms: ['sql', 'query'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'มีตารางชื่อ repairs คือใบแจ้งซ่อม 6 ใบ อยู่ใน database จริงตัวเล็ก ๆ ในหน้านี้\nคอลัมน์มี id, machine (เครื่อง), dept (แผนก), status (สถานะ), cost (ค่าซ่อม)\nพิมพ์คำสั่งแทนของเดิมได้เลย ตารางจะเริ่มใหม่ทุกครั้ง พังไม่ได้ ห้องนี้ต้องต่ออินเทอร์เน็ต',
    codeTh: 'คำสั่ง SQL',
    wrap,
    start: 'SELECT * FROM repairs;\n',
    goals: [
      { taskTh: 'เอาแค่สองคอลัมน์ คือ machine กับ status', hintTh: 'เปลี่ยน * เป็นชื่อคอลัมน์ คั่นด้วยลูกน้ำ\nSELECT machine, status FROM repairs;', doneTh: 'ได้ครบทุกแถว แต่เหลือสองคอลัมน์\n**SELECT เลือกคอลัมน์** ไม่ได้เลือกแถว',
        check: "await until(()=>window.ready)&&result.columns.join()==='machine,status'&&result.values.length===6" },
      { taskTh: 'หางานที่ยังรอซ่อม เอาทุกคอลัมน์', hintTh: "SELECT * FROM repairs WHERE status = 'รอซ่อม';\nข้อความต้องอยู่ในเครื่องหมายคำพูดเดี่ยว", doneTh: 'เหลือ 3 แถว **WHERE เลือกแถว**\nถ้าเขียนไม่ตรงตัว เช่น รอ ซ่อม มีเว้นวรรค จะได้ 0 แถว',
        check: "await until(()=>window.ready)&&result.values.length===3&&result.values.every(r=>r.includes('รอซ่อม'))" },
      { taskTh: 'เรียงทุกงาน จากค่าซ่อมแพงสุดไปถูกสุด', hintTh: 'SELECT * FROM repairs ORDER BY cost DESC;', doneTh: 'สายพาน 4200 ขึ้นมาอยู่บนสุด\nถ้าไม่ใส่ DESC จะเรียงจากน้อยไปมาก',
        check: "await until(()=>window.ready)&&result.values.length===6&&result.values.map(r=>r[result.columns.indexOf('cost')]).join()==='4200,2500,1500,900,800,300'" },
      { taskTh: 'หางานของแผนก ผลิต ที่ค่าซ่อมเกิน 1000 บาท', hintTh: "ใช้ AND เชื่อมสองเงื่อนไข\nSELECT * FROM repairs WHERE dept = 'ผลิต' AND cost > 1000;", doneTh: 'ได้ปั๊มน้ำกับสายพาน **AND แปลว่าต้องตรงทั้งสองข้อ**\nมอเตอร์ก็แผนกผลิต แต่ค่าซ่อมแค่ 800 เลยไม่ติดมา',
        check: "await until(()=>window.ready)&&result.values.length===2&&['ปั๊มน้ำ','สายพาน'].every(m=>result.values.some(r=>r.includes(m)))" },
      { taskTh: 'เพิ่มใบแจ้งซ่อมใหม่ 1 ใบ แล้วดูทั้งตาราง ให้เห็นว่ามี 7 แถว', hintTh: "เขียนสองคำสั่งต่อกัน\nINSERT INTO repairs (machine, dept, status, cost)\nVALUES ('โคมไฟ', 'คลัง', 'รอซ่อม', 200);\nSELECT * FROM repairs;", doneTh: 'ใบใหม่ได้ id เป็น 7 โดยที่เราไม่ต้องใส่ database นับให้เอง\nปุ่มบันทึกในเว็บแจ้งซ่อม ข้างหลังก็คือคำสั่งนี้',
        check: "await until(()=>window.ready)&&/insert/i.test(code)&&result.values.length===7" },
    ],
  },
  quiz: [
    q('q1', 'SELECT machine FROM repairs; ได้อะไรกลับมา?', ['ชื่อเครื่องของทุกแถว', 'ทุกคอลัมน์ของแถวแรก', 'ลบคอลัมน์ machine', 'เครื่องที่ยังไม่ซ่อม'], 0, 'SELECT เลือก**คอลัมน์** ไม่มี WHERE เลยได้ครบทุกแถว'),
    q('q2', 'หัวหน้าขอดูงานของแผนกบัญชีเท่านั้น เขียนยังไง?', ['SELECT บัญชี FROM repairs;', 'SELECT * FROM บัญชี;', "SELECT * FROM repairs WHERE dept = 'บัญชี';", 'SELECT * FROM repairs ORDER BY บัญชี;'], 2, 'บัญชีเป็น**ค่าในคอลัมน์ dept** ไม่ใช่ชื่อคอลัมน์หรือชื่อตาราง\nจะเลือกแถวจากค่า ต้องใช้ WHERE'),
    q('q3', 'ข้อไหนใส่เครื่องหมายคำพูดถูก?', ["WHERE cost > '1000 บาท'", 'WHERE status = เสร็จ', "WHERE 'status' = เสร็จ", "WHERE status = 'เสร็จ' AND cost > 1000"], 3, 'ข้อความใส่คำพูดเดี่ยว ตัวเลขใส่ตรง ๆ\nชื่อคอลัมน์ไม่ต้องใส่คำพูด'),
    q('q4', 'อยากได้งานที่ค่าซ่อมน้อยสุดขึ้นก่อน เขียนต่อท้ายว่าอะไร?', ['ORDER BY cost DESC', 'ORDER BY cost', 'WHERE cost', 'SELECT cost'], 1, 'ไม่ใส่อะไรต่อท้าย จะเรียง**น้อยไปมาก**ให้เอง\nDESC คือมากไปน้อย'),
    q('q5', 'ทำไม DELETE FROM repairs; ถึงน่ากลัว?', ['มันช้ามาก', 'มันลบแค่แถวแรก', 'ไม่มี WHERE เลยลบทุกแถว', 'มันเปลี่ยนชื่อตาราง'], 2, 'ไม่บอกว่าแถวไหน = **ทุกแถว**\nก่อนลบของจริง ให้ลอง SELECT ด้วย WHERE เดียวกันดูก่อน ว่าได้แถวที่คิดไว้ไหม'),
  ],
  deepDives: [
    { titleTh: 'ทำไมแต่ละแถวต้องมี id', bodyTh: [
      '**id คือเลขประจำใบ ไว้ชี้แถวเดียวได้แน่นอน**',
      '- ปั๊มน้ำอาจแจ้งซ่อมสิบครั้ง ชื่อซ้ำ แต่ id ไม่ซ้ำ',
      '- จะแก้ใบไหน ก็บอก WHERE id = 7 ไม่โดนใบอื่น',
      'คอลัมน์แบบนี้มีชื่อเรียกว่า Primary Key จะเรียนเต็ม ๆ ในภาค 3',
    ].join('\n') },
    { titleTh: 'MySQL, PostgreSQL, SQL Server ใช้คำสั่งเดียวกันไหม', bodyTh: [
      '**คำสั่งพื้นฐานในบทนี้ ใช้ได้เหมือนกันทุกยี่ห้อ**',
      '- ในช่องทดลองเราใช้ SQLite ซึ่งเล็กพอจะอยู่ใน browser',
      '- ต่างกันที่รายละเอียด เช่น การจำกัดจำนวนแถว MySQL ใช้ LIMIT ส่วน SQL Server ใช้ TOP',
    ].join('\n') },
  ],
}
