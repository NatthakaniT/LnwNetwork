import type { Lesson } from '../../types'
import clip from '../../clips/w1-l4.json'
import { pre, q } from '../q'

// API จำลอง: แทน fetch ด้วยตัวปลอมที่ตอบช้า 200ms เหมือนของจริง ไม่ต้องต่ออินเทอร์เน็ต
const wrap = `<style>body{font:16px sans-serif;margin:12px}table{border-collapse:collapse}td{border:1px solid #ccc;padding:5px 12px}</style>
<p id="status">ยังไม่ได้โหลด</p><table><tbody id="rows"></tbody></table>
<script>
window.fetch = (url) => new Promise((done) => setTimeout(() => {
  const data = [['ปั๊มน้ำ','รอซ่อม'],['พัดลม','เสร็จ'],['สายพาน','เสร็จ'],['เครื่องพิมพ์','รอซ่อม'],['มอเตอร์','รอซ่อม']].map(([machine, status], i) => ({ id: i + 1, machine, status }))
  const status = url === '/api/repairs' ? 200 : url === '/api/broken' ? 500 : 404
  done({ ok: status === 200, status, json: async () => { if (status !== 200) throw new SyntaxError('คำตอบนี้ไม่ใช่ JSON'); return data } })
}, 200))
</script>
<script>{{code}}</script>`

const table = "  const rows = document.querySelector('#rows')\n  for (const r of repairs) {\n    const tr = rows.insertRow()\n    tr.insertCell().textContent = r.machine\n    tr.insertCell().textContent = r.status\n  }"

export const lesson: Lesson = {
  id: 'w1-l4', part: 1, order: 4, status: 'ready',
  titleTh: 'JSON และ fetch',
  analogyTh: 'ส่งไรเดอร์ไปรับของ รอเขากลับมา แล้วแกะถุงจัดลงจาน',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l1', useTh: 'request กับ response และเลข 404 กับ 500 บทนี้เราเป็นคนส่ง request เอง' },
    { lesson: 'w0-l4', useTh: 'array, object และ for of ข้อมูลที่ได้กลับมาหน้าตาแบบนี้' },
    { lesson: 'w1-l3', useTh: 'การหยิบของบนหน้าเว็บแล้วแก้ข้อความ ใช้ตอนเอาข้อมูลมาโชว์' },
  ],
  precheck: [
    pre('w0-l4', 'c1', "มี const r = { machine: 'ปั๊มน้ำ' } อยากได้คำว่า ปั๊มน้ำ เขียนยังไง?", ['r.machine', 'machine.r', 'r[0]'], 0, 'จุดแปลว่า**ของ** r.machine คือ machine ของ r\nข้อมูลจาก API เป็น object แบบนี้หลายใบเรียงกัน'),
    pre('w1-l3', 'c2', 'จะเปลี่ยนข้อความในชิ้นที่หยิบมาแล้ว ใช้อะไร?', ['.color', '.textContent', '.addEventListener'], 1, '**textContent** ใช้ทั้งอ่านและแก้\nบทนี้ใช้ใส่ข้อมูลลงในตาราง'),
  ],
  videos: [
    { youtubeId: 'zuz-Zmx5e4A', durationSec: 245, titleTh: 'EP 1. JSON คืออะไร ? ใช้มันยังไง ? - สาระเดฟใน 3 นาที', channel: 'BorntoDev',
      noteTh: '**คลิปสั้น ดูให้จำหน้าตาของ JSON ได้ก่อน**\n- สังเกตว่าหัวข้ออยู่ในเครื่องหมายคำพูดคู่ทุกตัว' },
    { youtubeId: 'D0HzE0Xyl3A', durationSec: 1180, titleTh: 'วิธีการ Loop JSON Response ใน JavaScript แบบเซียน', channel: 'MilerDev',
      noteTh: [
        '**ดูตอนเขาขอข้อมูลจริง แล้ววนเอามาใช้**',
        '- นาทีที่ 0:38 ทวนว่า JSON คืออะไร',
        '- นาทีที่ 8:55 ใช้ fetch ขอข้อมูล ช่วงนี้สำคัญสุด',
        '- นาทีที่ 11:46 ได้ array กลับมาแล้วทำยังไงต่อ',
      ].join('\n') },
  ],
  terms: ['json', 'fetch', 'api', 'array', 'object', 'loop'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'หน้านี้มี API จำลองอยู่ที่ /api/repairs ตอบรายการแจ้งซ่อม 5 ใบ\nมีป้าย id="status" และตาราง id="rows" รอไว้ให้แล้ว\nพิมพ์คำสั่งใหม่ไว้ข้างในปีกกาของ load ต่อจากบรรทัดเดิม',
    codeTh: 'โค้ด JavaScript',
    wrap,
    start: "async function load() {\n  const res = await fetch('/api/repairs')\n  console.log(res.status)\n}\nload()\n",
    goals: [
      { taskTh: 'แกะถุง แล้วรายงานข้อมูลใน Console', hintTh: 'พิมพ์ต่อจาก console.log(res.status)\n  const repairs = await res.json()\n  console.log(repairs)', doneTh: 'เห็นข้อมูล 5 ใบแล้ว วงเล็บเหลี่ยมคือ array ปีกกาคือ object\n**ต้องมี await ทั้งสองที่** เพราะแกะถุงก็ใช้เวลา',
        check: "(await wait(600),logs.some(l=>l.includes('ปั๊มน้ำ')))" },
      { taskTh: 'บอกผู้ใช้ที่ป้าย status ว่ามีกี่ใบ โดยนับจากข้อมูลจริง', hintTh: "พิมพ์ต่อท้ายใน load\n  document.querySelector('#status').textContent = 'มี ' + repairs.length + ' ใบ'", doneTh: 'length คือจำนวนช่องใน array\nพรุ่งนี้มี 80 ใบ โค้ดเดิมก็ขึ้น 80 เอง',
        check: "(await wait(600),/\\.length/.test(code)&&$('#status').textContent.includes('5'))" },
      { taskTh: 'วนใส่ทุกใบลงตาราง หนึ่งใบต่อหนึ่งแถว', hintTh: 'พิมพ์ต่อท้ายใน load\n' + table, doneTh: 'insertRow เพิ่มแถว insertCell เพิ่มช่อง\nนี่คือหน้ารายการแจ้งซ่อมของจริง **ย่อส่วน**',
        check: "(await wait(600),$$('#rows tr').length===5&&$('#rows').textContent.includes('สายพาน'))" },
      { taskTh: 'โชว์เฉพาะงานที่รอซ่อม ด้วย filter', hintTh: "เพิ่มบรรทัดนี้ก่อน for\n  const waiting = repairs.filter((r) => r.status === 'รอซ่อม')\nแล้วเปลี่ยน for (const r of repairs) เป็น for (const r of waiting)", doneTh: 'เหลือ 3 แถว **filter ได้ array ใหม่** ของเดิมไม่หาย\nเลยเปลี่ยนเงื่อนไขกลับไปมาได้ โดยไม่ต้องโหลดใหม่',
        check: "(await wait(600),/\\.filter\\(/.test(code)&&$$('#rows tr').length===3&&$$('#rows tr').every(r=>r.textContent.includes('รอซ่อม')))" },
      { taskTh: 'ลองให้ server พัง: เปลี่ยนที่อยู่เป็น /api/broken แล้วบอกผู้ใช้ว่า โหลดไม่สำเร็จ', hintTh: "เปลี่ยนที่อยู่ใน fetch แล้วพิมพ์ต่อจาก console.log(res.status)\n  if (!res.ok) {\n    document.querySelector('#status').textContent = 'โหลดไม่สำเร็จ'\n    return\n  }", doneTh: 'return คือ**หยุดตรงนี้** ไม่ไปแกะถุงที่ไม่มีของ\nfetch ไม่ error เองตอนเจอ 404 หรือ 500 เราต้องเช็ก res.ok',
        check: "(await wait(600),/broken/.test(code)&&$('#status').textContent.includes('ไม่สำเร็จ')&&!logs.some(l=>l.includes('Uncaught')))" },
    ],
  },
  quiz: [
    q('q1', 'ข้อไหนเป็น JSON ที่ถูกต้อง?', ["{ 'name': 'บีม' }", '{ "name": "บีม" }', '{ name: "บีม" }', '{ "name" = "บีม" }'], 1, 'JSON ใช้**เครื่องหมายคำพูดคู่**ทั้งหัวข้อและข้อความ\nแบบไม่มีคำพูดใช้ได้ใน JavaScript แต่ไม่ใช่ JSON'),
    q('q2', "const res = fetch('/api/repairs') ลืม await แล้ว res คืออะไร?", ['รายการแจ้งซ่อม', 'null', 'ใบรับออเดอร์ ของยังมาไม่ถึง', 'ข้อความ JSON'], 2, 'ได้ของที่ชื่อ **Promise** คือสัญญาว่าจะมาส่ง\nเห็น [object Promise] เมื่อไหร่ ให้มองหา await ที่หายไป'),
    q('q3', 'fetch ไปที่ที่อยู่ผิด server ตอบ 404 โค้ดบรรทัดต่อไปจะเป็นยังไง?', ['ทำงานต่อปกติ จนกว่าเราจะเช็ก res.ok', 'หยุดเองทันที', 'ลองใหม่ให้เอง', 'หน้าเว็บปิดตัว'], 0, 'สำหรับ fetch การได้คำตอบกลับมา**ถือว่าสำเร็จ** ถึงคำตอบจะเป็น 404\nมันจะ error เองเฉพาะตอนไปไม่ถึง เช่น เน็ตหลุด'),
    q('q4', "repairs.filter((r) => r.dept === 'บัญชี') ได้อะไร?", ['ใบแรกที่เป็นบัญชี', 'จำนวนใบของบัญชี', 'true หรือ false', 'array ใหม่ มีแต่ใบของบัญชี'], 3, 'filter ถามทุกใบ ใบไหนตอบจริงก็**เก็บไว้**\nถ้าไม่มีเลยจะได้ array ว่าง ไม่ใช่ error'),
    q('q5', 'ใช้ await แล้วขึ้น error ว่า await is only valid in async functions ต้องแก้ตรงไหน?', ['ลบ await ออก', 'ใส่ async หน้า function ที่ครอบอยู่', 'เปลี่ยน const เป็น let', 'ใส่ ; ท้ายบรรทัด'], 1, 'await อยู่ได้ใน function ที่มี **async**\nถ้าลบ await ออก error หาย แต่จะไม่ได้ข้อมูล'),
  ],
  deepDives: [
    { titleTh: 'ทำช่องค้นหาจากของที่เรียนแล้ว', bodyTh: [
      '**รวมบทนี้กับบท DOM ได้ช่องค้นหาพอดี**',
      '- เก็บรายการทั้งหมดไว้ในตัวแปร โหลดครั้งเดียวพอ',
      "- รอฟัง event ชื่อ input ที่ช่องค้นหา",
      '- ใช้ repairs.filter((r) => r.machine.includes(ช่อง.value))',
      '- ล้างตารางด้วย rows.replaceChildren() แล้ววนใส่ใหม่',
    ].join('\n') },
    { titleTh: 'ทำไมขึ้น error คำว่า CORS', bodyTh: [
      '**browser ไม่ให้หน้าเว็บหนึ่งอ่านข้อมูลจากอีกเว็บ ถ้าเว็บนั้นไม่อนุญาต**',
      '- เหมือนไรเดอร์ไปถึงร้านแล้ว แต่ร้านไม่มีชื่อเราในรายการที่อนุญาต',
      '- แก้ที่ฝั่ง server ให้ส่งคำอนุญาตกลับมา แก้ที่หน้าเว็บอย่างเดียวไม่ได้',
      'เจอบ่อยตอน frontend กับ backend รันคนละ port ในเครื่องเรา',
    ].join('\n') },
  ],
}
