import type { Lesson } from '../../types'
import clip from '../../clips/w1-l2.json'
import { pre, q } from '../q'

export const lesson: Lesson = {
  id: 'w1-l2', part: 1, order: 2, status: 'ready',
  titleTh: 'CSS จัดหน้า',
  analogyTh: 'คนจัดแผงขายของ เราบอกแค่กติกา เขาจัดให้ทั้งแผง',
  ciscoModules: [],
  requires: [{ lesson: 'w0-l3', useTh: 'การเขียนกฎ CSS กับการเรียก class ด้วยจุด บทนี้ใช้กฎแบบเดิม แต่สั่งเรื่องตำแหน่ง' }],
  precheck: [
    pre('w0-l3', 'c1', 'ใน CSS คำว่า .card หมายถึงใคร?', ['tag ชื่อ card', 'ทุกชิ้นที่ติด class="card"', 'ไฟล์ชื่อ card'], 1, 'จุดนำหน้าคือ**ชื่อกลุ่ม**\nบทนี้เราจะติดชื่อให้กล่องแม่ แล้วสั่งที่แม่'),
    pre('w0-l3', 'c2', 'padding คือที่ว่างตรงไหน?', ['ข้างในกล่อง', 'ข้างนอกกล่อง', 'ระหว่างบรรทัด'], 0, 'padding อยู่**ข้างใน** margin อยู่ข้างนอก\nบทนี้มีตัวที่สาม ชื่อ gap คือช่องไฟระหว่างลูก'),
  ],
  videos: [
    { youtubeId: '4f5Nd0AtLp0', durationSec: 4032, titleTh: 'CSS กับการทำ Responsive | Web development 101 - EP. 4', channel: 'mikelopster',
      noteTh: [
        '**บทนี้ใช้ช่วงครึ่งหลังของคลิป เริ่มที่นาทีที่ 30:47**',
        '- นาทีที่ 34:00 วิธีลองดูหน้าเว็บขนาดมือถือในคอม',
        '- นาทีที่ 36:12 breakpoint คือความกว้างที่หน้าเปลี่ยนการจัดวาง',
        '- นาทีที่ 41:21 flex กับ grid ตอนย่อจอ ช่วงนี้สำคัญสุด',
        '- นาทีที่ 47:32 ตัวอย่างแถบเมนู',
      ].join('\n') },
  ],
  terms: ['flexbox', 'grid', 'responsive', 'class'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'หน้าร้านนี้ของกองเรียงลงมาหมด จัดให้เข้าที่\nทำแถบเมนูด้วย flexbox แล้วทำชั้นการ์ดด้วย grid\nสั่งที่กล่องแม่ คือ .menu กับ .shelf ไม่ใช่ที่ลูก',
    codeTh: 'โค้ด CSS และ HTML',
    start: `<style>
.menu {
  background: #223;
  color: white;
  padding: 12px;
}
.shelf {
  margin-top: 12px;
}
.card {
  background: gold;
  padding: 12px;
}
</style>

<div class="menu">
  <div>หน้าแรก</div>
  <div>เมนู</div>
  <div>ตะกร้า</div>
</div>

<div class="shelf">
  <div class="card">ข้าวผัด</div>
  <div class="card">ต้มยำ</div>
  <div class="card">ส้มตำ</div>
  <div class="card">กะเพรา</div>
  <div class="card">ผัดไทย</div>
  <div class="card">ข้าวต้ม</div>
</div>
`,
    goals: [
      { taskTh: 'ให้แถบเมนูเรียงเป็นแถวเดียว', hintTh: 'เพิ่มในกฎ .menu\n  display: flex;', doneTh: 'สั่งที่**แม่**บรรทัดเดียว ลูกทั้งสามขยับเอง',
        check: "css($('.menu'),'display')==='flex'" },
      { taskTh: 'เมนูติดกันไป ใส่ช่องไฟระหว่างชิ้น อย่างน้อย 12px', hintTh: 'เพิ่มในกฎ .menu\n  gap: 16px;', doneTh: 'gap ใส่ที่ระหว่างลูกเท่านั้น ไม่เกินออกมาที่ขอบ\nเลยง่ายกว่าไล่ใส่ margin ทีละชิ้น',
        check: "parseFloat(css($('.menu'),'gap'))>=12" },
      { taskTh: 'กระจายเมนูให้เต็มแถว ชิ้นแรกชิดซ้าย ชิ้นท้ายชิดขวา', hintTh: 'เพิ่มในกฎ .menu\n  justify-content: space-between;', doneTh: 'justify-content คุม**แนวนอน**ของแถว\nลองเปลี่ยนเป็น center ดู ทุกชิ้นจะมารวมกันตรงกลาง',
        check: "css($('.menu'),'justify-content')==='space-between'" },
      { taskTh: 'จัดการ์ดใน .shelf เป็นตาราง 3 ช่องเท่ากัน', hintTh: 'เพิ่มในกฎ .shelf\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 12px;', doneTh: 'หกใบ แถวละสาม **แถวที่สองเกิดเอง**\nเพิ่มการ์ดอีกกี่ใบก็ไม่ต้องแก้ CSS',
        check: "css($('.shelf'),'display')==='grid'&&css($('.shelf'),'grid-template-columns').trim().split(/\\s+/).length===3" },
      { taskTh: 'ถ้าจอแคบกว่า 600px ให้การ์ดเหลือช่องเดียว', hintTh: 'พิมพ์ก่อน </style>\n@media (max-width: 600px) {\n  .shelf {\n    grid-template-columns: 1fr;\n  }\n}', doneTh: 'max-width: 600px แปลว่า **กว้างไม่เกิน 600** ถึงจะใช้กฎนี้\nช่องหน้าเว็บข้าง ๆ ถ้าแคบกว่า 600 การ์ดจะลงมาเรียงช่องเดียวให้เห็นเลย',
        check: "[...document.styleSheets].some(s=>[...s.cssRules].some(r=>r.media&&/max-width/.test(r.media.mediaText)&&/\\.shelf/.test(r.cssText)&&/grid-template-columns:\\s*1fr\\s*[;}]/.test(r.cssText)))" },
    ],
  },
  quiz: [
    q('q1', 'อยากให้ปุ่มสามปุ่มเรียงข้างกันในแถวเดียว ใส่ display: flex ที่ไหน?', ['ที่ปุ่มทุกปุ่ม', 'ที่ปุ่มแรก', 'ที่กล่องแม่ที่ครอบปุ่ม', 'ที่ body เท่านั้น'], 2, 'flex สั่งที่**แม่** แล้วลูกเรียงตาม\nใส่ที่ลูก ลูกจะไม่ได้เรียงข้างกัน'),
    q('q2', 'หน้ารวมสินค้า การ์ดเป็นตารางแถวละ 4 ใบ ใช้อะไรเหมาะสุด?', ['grid', 'margin', 'font-size', 'float'], 0, 'มีทั้ง**แถวและคอลัมน์** ใช้ grid\nถ้าเป็นแถวเดียว เช่น แถบเมนู ค่อยใช้ flexbox'),
    q('q3', 'grid-template-columns: 2fr 1fr แปลว่าอะไร?', ['สองแถว หนึ่งคอลัมน์', 'สองช่อง ช่องแรกกว้างเป็นสองเท่าของช่องที่สอง', 'สองช่องเท่ากัน', 'ช่องแรก 2px ช่องสอง 1px'], 1, 'แบ่งความกว้างเป็น 3 ส่วน ช่องแรกได้ 2 ช่องสองได้ 1\n**fr คือส่วนแบ่ง** ไม่ใช่ขนาดตายตัว'),
    q('q4', 'กฎใน @media (max-width: 600px) ทำงานตอนไหน?', ['จอกว้างไม่เกิน 600px', 'จอกว้างกว่า 600px', 'ทุกขนาดจอ', 'เฉพาะตอนพิมพ์กระดาษ'], 0, 'max แปลว่า**มากสุด** กว้างสุดได้แค่ 600\nถ้าอยากได้จอกว้าง ใช้ min-width'),
    q('q5', 'รูปสูง 80px วางข้างข้อความบรรทัดเดียวใน flex อยากให้ข้อความอยู่กึ่งกลางแนวตั้ง ใช้อะไร?', ['justify-content: center', 'gap: 40px', 'text-align: center', 'align-items: center'], 3, 'ในแถวปกติ justify-content คุมแนวนอน ส่วน **align-items คุมแนวตั้ง**\nจำสลับกันบ่อยมาก ลองทีละตัวแล้วดูผลได้'),
  ],
  deepDives: [
    { titleTh: 'ตารางที่นับช่องเองตามความกว้าง', bodyTh: [
      '**บรรทัดเดียว ไม่ต้องเขียน media query**',
      '- grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));',
      '- minmax(200px, 1fr) คือแต่ละช่องแคบสุด 200px ที่เหลือแบ่งเท่ากัน',
      '- auto-fit คือวางได้กี่ช่องก็วางเท่านั้น จอแคบก็เหลือช่องเดียวเอง',
    ].join('\n') },
    { titleTh: 'ทำไมเปิดในมือถือแล้วตัวเล็กจิ๋ว', bodyTh: [
      '**ลืมบอกมือถือว่าหน้านี้ปรับตามจอได้**',
      '- ใส่ใน <head> ว่า <meta name="viewport" content="width=device-width, initial-scale=1">',
      '- ถ้าไม่ใส่ มือถือจะทำเหมือนจอกว้างเท่าคอม แล้วย่อทั้งหน้าลงมา media query เลยไม่ทำงาน',
    ].join('\n') },
  ],
}
