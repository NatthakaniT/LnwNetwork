import type { Lesson } from '../../types'
import clip from '../../clips/w1-l3.json'
import { pre, q } from '../q'

export const lesson: Lesson = {
  id: 'w1-l3', part: 1, order: 3, status: 'ready',
  titleTh: 'JavaScript กับหน้าเว็บ (DOM)',
  analogyTh: 'ลูกค้ากดกริ่ง พนักงานได้ยิน แล้วเดินไปแก้ป้าย',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l4', useTh: 'ตัวแปร function และ console.log บทนี้เอามาสั่งหน้าเว็บจริง' },
    { lesson: 'w0-l3', useTh: 'selector ของ CSS บทนี้ใช้ selector แบบเดียวกันหยิบของบนหน้าเว็บ' },
  ],
  precheck: [
    pre('w0-l4', 'c1', 'function คืออะไร?', ['สูตรที่ตั้งชื่อไว้ เรียกใช้ซ้ำได้', 'กล่องเก็บตัวเลข', 'สีของปุ่ม'], 0, 'function คือ**สูตร** ยังไม่ทำงานจนกว่าจะมีคนเรียก\nบทนี้ คนที่เรียกคือการกดปุ่มของผู้ใช้'),
    pre('w0-l3', 'c2', 'จะเลือกทุกชิ้นที่ติด class="hot" เขียน selector ยังไง?', ['hot', '#hot', '.hot'], 2, '**.hot** คือชื่อกลุ่ม\nบทนี้จะเจอ # ด้วย #count คือชิ้นที่มี id="count" มีได้ชิ้นเดียวในหน้า'),
  ],
  videos: [
    { youtubeId: 'XjK3cRbjblw', durationSec: 4614, titleTh: 'จัดการหน้าเว็บผ่าน DOM และ Event ใน Javascript | Web development 101 - EP. 6', channel: 'mikelopster',
      noteTh: [
        '**เขาสอนหลายวิธี ให้จำแค่วิธีที่ใช้บ่อยสุดก่อน**',
        '- นาทีที่ 10:51 querySelector หยิบหนึ่งชิ้น',
        '- นาทีที่ 17:03 event คืออะไร',
        '- นาทีที่ 34:25 addEventListener ช่วงนี้สำคัญสุด',
        '- นาทีที่ 39:12 อ่านและแก้ข้อความบนหน้า',
      ].join('\n') },
  ],
  terms: ['dom', 'event', 'selector', 'function', 'console'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'ข้างบนคือ HTML ข้างล่างใน <script> คือ JavaScript\nพิมพ์คำสั่งใหม่ต่อท้าย ก่อน </script>\nกดปุ่มและพิมพ์ในหน้าเว็บข้าง ๆ ได้จริง',
    codeTh: 'โค้ด HTML และ JavaScript',
    wrap: '<style>body{font:18px sans-serif;margin:14px}button,input{font:inherit;padding:6px 12px}</style>{{code}}',
    start: `<h1 id="title">ร้านตามสั่ง</h1>
<button id="add">เพิ่มลงตะกร้า</button>
<p>ในตะกร้า <span id="count">0</span> จาน</p>
<input id="name" placeholder="พิมพ์ชื่อคุณ">
<p id="hello"></p>

<script>
const title = document.querySelector('#title')
console.log(title.textContent)
</script>
`,
    goals: [
      { taskTh: 'ใช้ JavaScript เปลี่ยนชื่อร้านเป็นชื่ออื่น ห้ามแก้ที่ HTML', hintTh: "พิมพ์ก่อน </script>\ntitle.textContent = 'ครัวป้าแดง'", doneTh: 'หน้าเว็บเปลี่ยนทันที แต่**ไฟล์ HTML ไม่ได้เปลี่ยน**\nเปลี่ยนแค่ DOM คือหน้าที่ browser ถืออยู่ตอนนี้',
        check: "/>ร้านตามสั่ง</.test(code)&&$('#title').textContent.trim()!==''&&$('#title').textContent.trim()!=='ร้านตามสั่ง'" },
      { taskTh: 'จ้างพนักงานรอฟังปุ่ม กดแล้วรายงานใน Console', hintTh: "พิมพ์ก่อน </script>\nconst add = document.querySelector('#add')\nadd.addEventListener('click', () => {\n  console.log('มีคนกด')\n})", doneTh: 'ลองกดปุ่มดู Console จะขึ้นทุกครั้งที่กด\n**() => { }** คือ function แบบสั้น ไม่ต้องตั้งชื่อ',
        check: "(()=>{const n=logs.length;$('#add').click();return logs.length>n})()" },
      { taskTh: 'กดหนึ่งครั้ง ให้เลขในตะกร้าเพิ่มหนึ่ง', hintTh: "เปลี่ยนข้างในปีกกาของปุ่ม และเพิ่มสองบรรทัดก่อนหน้า\nlet count = 0\nconst countEl = document.querySelector('#count')\nadd.addEventListener('click', () => {\n  count = count + 1\n  countEl.textContent = count\n})", doneTh: 'ครบสามขั้นแล้ว **หยิบ รอฟัง แล้วแก้**\nใช้ let เพราะค่า count ต้องเปลี่ยนได้',
        check: "(()=>{const s=$('#count'),a=+s.textContent;$('#add').click();$('#add').click();return +s.textContent===a+2})()" },
      { taskTh: 'พิมพ์ชื่อในช่อง แล้วขึ้นคำทักทายตามทุกตัวอักษร', hintTh: "พิมพ์ก่อน </script>\nconst nameBox = document.querySelector('#name')\nconst hello = document.querySelector('#hello')\nnameBox.addEventListener('input', () => {\n  hello.textContent = 'สวัสดี ' + nameBox.value\n})", doneTh: 'ช่องกรอกอ่านค่าด้วย **value** ส่วน tag อื่นอ่านด้วย textContent\nช่องค้นหาในเว็บจริงก็ใช้ท่านี้',
        check: "(type($('#name'),'บีม'),$('#hello').textContent.includes('บีม'))" },
      { taskTh: 'ลองหยิบของที่ไม่มีอยู่ แล้วรายงานใน Console ว่าได้อะไร', hintTh: "พิมพ์ก่อน </script>\nconsole.log(document.querySelector('#nothing'))", doneTh: 'ได้ **null** แปลว่าไม่เจอ ยังไม่ error\nแต่ถ้าสั่ง .textContent ต่อเมื่อไหร่ จะพังทันที',
        check: "logs.includes('null')" },
    ],
  },
  quiz: [
    q('q1', "document.querySelector('#total') หมายถึงอะไร?", ['สร้างกล่องใหม่ชื่อ total', 'หยิบทุกชิ้นที่ class เป็น total', 'หยิบชิ้นที่ id เป็น total', 'ลบชิ้นชื่อ total'], 2, '**#** คือ id **.** คือ class\nใช้กติกาเดียวกับ CSS ทุกอย่าง'),
    q('q2', "เขียน btn.addEventListener('click', save()) แล้ว save ทำงานทันทีที่เปิดหน้า เพราะอะไร?", ['ใส่วงเล็บหลัง save เลยเป็นการเรียกเดี๋ยวนั้น', 'browser ช้า', "ต้องใช้ 'press' แทน 'click'", 'ปุ่มไม่มี id'], 0, 'save() คือ**ทำเลย** ส่วน save เฉย ๆ คือ**ยื่นสูตรให้**\nตรงนี้ต้องยื่นสูตร พอมีคนกดค่อยทำ'),
    q('q3', 'ขึ้น error ว่า Cannot set properties of null ควรเช็กอะไรก่อน?', ['อินเทอร์เน็ต', 'ชื่อใน querySelector ตรงกับ id ในหน้าไหม', 'สีของตัวหนังสือ', 'ขนาดจอ'], 1, 'null คือ**หยิบไม่เจอ** ส่วนใหญ่สะกดไม่ตรง\nอีกสาเหตุคือ script ทำงานก่อนที่ชิ้นนั้นจะถูกวาด'),
    q('q4', 'อ่านข้อความที่ผู้ใช้พิมพ์ใน input ใช้อะไร?', ['.textContent', '.name', '.type', '.value'], 3, 'ช่องกรอกเก็บสิ่งที่พิมพ์ไว้ใน **value**\nใช้ textContent กับ input จะได้ค่าว่าง'),
    q('q5', 'หน้าเว็บมีข้อความที่ผู้ใช้คนอื่นพิมพ์ไว้ จะเอามาโชว์ ใช้อะไรปลอดภัยกว่า?', ['textContent', 'innerHTML', 'เหมือนกัน', 'alert'], 0, 'textContent โชว์เป็น**ตัวหนังสือเสมอ**\ninnerHTML อ่านเป็น tag ด้วย ถ้ามีคนแอบใส่โค้ดไว้ โค้ดนั้นจะทำงานในเครื่องคนอ่าน'),
  ],
  deepDives: [
    { titleTh: 'innerHTML กับช่องโหว่ XSS', bodyTh: [
      '**เรื่องนี้ต่อกับคอร์ส Cyber โดยตรง**',
      '- innerHTML เอาข้อความไปอ่านเป็น HTML',
      '- ถ้าข้อความมาจากคนอื่น เขาแอบใส่ tag ที่มีโค้ดมาด้วยได้',
      '- โค้ดนั้นทำงานในหน้าเว็บของเหยื่อ ช่องโหว่นี้ชื่อ XSS',
      'กติกาจำง่าย ข้อความจากคน ใช้ textContent เสมอ',
    ].join('\n') },
    { titleTh: 'ทำไมต้องวาง script ไว้ล่างสุด', bodyTh: [
      '**browser อ่านจากบนลงล่าง**',
      '- ถ้า script อยู่บนสุด ตอนนั้นปุ่มยังไม่ถูกวาด หยิบแล้วได้ null',
      '- วางไว้ก่อน </body> หรือเขียน <script src="app.js" defer> ใน head ก็ได้',
      '- defer แปลว่ารอให้อ่าน HTML จบก่อน ค่อยทำงาน',
    ].join('\n') },
  ],
}
