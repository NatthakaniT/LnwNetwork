import type { Lesson } from '../../types'
import clip from '../../clips/w1-l5.json'
import { pre, q } from '../q'

// server จำลอง: มีที่อยู่ /api/repairs ที่เดียว ที่อยู่อื่นตอบ 404
const wrap = `<style>body{font:18px sans-serif;margin:14px}button{font:inherit;padding:6px 14px}</style>
<script>window.fetch = async (url) => ({ ok: url === '/api/repairs', status: url === '/api/repairs' ? 201 : 404 })</script>
{{code}}`

export const lesson: Lesson = {
  id: 'w1-l5', part: 1, order: 5, status: 'ready',
  titleTh: 'DevTools',
  analogyTh: 'ช่างรถเปิดฝากระโปรงดู ไม่เดาจากเสียง',
  ciscoModules: [],
  requires: [
    { lesson: 'w1-l3', useTh: 'การหยิบของบนหน้าเว็บ และ error คำว่า null บทนี้จะไล่หาต้นเหตุของมัน' },
    { lesson: 'w1-l4', useTh: 'การส่งคำขอด้วย fetch บทนี้ดูว่าคำขอไปถึงไหม และได้เลขอะไรกลับมา' },
  ],
  precheck: [
    pre('w1-l3', 'c1', 'querySelector หาของไม่เจอ จะได้อะไร?', ['ข้อความว่าง', 'null', 'เลข 0'], 1, 'ได้ **null** พอสั่งงานต่อก็ error\nบทนี้จะเห็น error นี้เป็นตัวแดงใน Console'),
    pre('w1-l4', 'c2', 'res.status เป็น 404 แปลว่าอะไร?', ['สำเร็จ', 'server พัง', 'ไม่มีของที่ที่อยู่นี้'], 2, '404 คือ**ไม่เจอ** มักเป็นเพราะเขียนที่อยู่ผิด\nถ้า server พังจะเป็น 500'),
  ],
  videos: [
    { youtubeId: 'GICQ5RDr88k', durationSec: 1373, titleTh: 'รวบตึงทุกฟีเจอร์ ! ‘DevTools’ มือใหม่หัดเขียนเว็บต้องดู !', channel: 'BorntoDev',
      noteTh: [
        '**เปิด F12 ในหน้าเว็บไหนก็ได้ แล้วกดตามไปด้วย**',
        '- นาทีที่ 0:36 Elements',
        '- นาทีที่ 4:55 Network',
        '- นาทีที่ 12:30 Console',
        '- ส่วนที่เหลือดูผ่าน ๆ ได้ ยังไม่ต้องใช้ตอนนี้',
      ].join('\n') },
  ],
  terms: ['devtools', 'console', 'dom', 'http'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'หน้าเว็บนี้มีบั๊กซ่อนอยู่ 4 ตัว ซ่อมทีละตัว\nกดปุ่มในหน้าเว็บ แล้วอ่านช่อง Console ข้างล่างก่อนแก้ทุกครั้ง\nอย่าเพิ่งไล่อ่านโค้ดทั้งหมด ให้ error พาไปหาจุดที่เสีย',
    codeTh: 'โค้ด HTML และ JavaScript',
    wrap,
    start: `<h2>แจ้งซ่อม</h2>
<p>ค่าซ่อม <span id="price">150</span> ค่าส่ง <span id="ship">20</span></p>
<button id="sum">รวมยอด</button>
<p>รวม <b id="total"></b> บาท</p>
<button id="save">บันทึก</button>
<p id="msg"></p>

<script>
consol.log('หน้าเว็บพร้อม')

document.querySelector('#sum').addEventListener('click', () => {
  const price = document.querySelector('#price').textContent
  const ship = document.querySelector('#ship').textContent
  const total = price + ship
  document.querySelector('#totel').textContent = total
})

document.querySelector('#save').addEventListener('click', async () => {
  const res = await fetch('/api/repiars', { method: 'POST' })
  console.log('สถานะ', res.status)
  document.querySelector('#msg').textContent = res.ok ? 'บันทึกแล้ว' : 'บันทึกไม่ได้'
})
</script>
`,
    goals: [
      { taskTh: 'บั๊กที่ 1: เปิดหน้ามาก็แดงเลย กดปุ่มไหนก็เงียบ', hintTh: 'Console บอกว่า consol is not defined คือไม่มีชื่อนี้\nแก้เป็น console.log', doneTh: 'error บรรทัดแรก ทำให้โค้ดข้างล่าง**ไม่ได้ทำงานเลย**\nปุ่มทั้งสองปุ่มเลยเงียบ ทั้งที่ตัวมันไม่ได้ผิด',
        check: "logs.includes('หน้าเว็บพร้อม')" },
      { taskTh: 'บั๊กที่ 2: กด รวมยอด แล้วขึ้น error คำว่า null', hintTh: 'null คือหยิบไม่เจอ เทียบชื่อใน querySelector กับ id ใน HTML\n#totel ต้องเป็น #total', doneTh: 'สะกดผิดตัวเดียว หาด้วยตาเปล่ายากมาก\nแต่ error บอกให้แล้วว่า**หยิบไม่เจอ** เหลือแค่เทียบชื่อ',
        check: "($('#sum').click(),$('#total').textContent.trim()!=='')" },
      { taskTh: 'บั๊กที่ 3: ยอดรวมขึ้น 15020 ทั้งที่ต้องเป็น 170 รอบนี้ไม่มี error', hintTh: 'ค่าที่อ่านจากหน้าเว็บเป็นข้อความ เอามาบวกกันเลยกลายเป็นต่อกัน\nแก้เป็น const total = Number(price) + Number(ship)', doneTh: 'บั๊กที่**ไม่มีสีแดง**หายากกว่า\nท่าที่ใช้ได้เสมอคือ console.log ค่าระหว่างทางออกมาดู',
        check: "($('#sum').click(),$('#total').textContent.trim()==='170')" },
      { taskTh: 'บั๊กที่ 4: กด บันทึก แล้วขึ้นว่า บันทึกไม่ได้', hintTh: 'Console บอกสถานะ 404 คือที่อยู่ผิด\nแก้ /api/repiars เป็น /api/repairs', doneTh: '404 พาไปดู**ที่อยู่** ไม่ต้องไปไล่โค้ดส่วนอื่น\nใน DevTools จริง แท็บ Network จะโชว์แถวนี้เป็นสีแดง',
        check: "($('#save').click(),await wait(200),$('#msg').textContent==='บันทึกแล้ว')" },
    ],
  },
  quiz: [
    q('q1', 'กดปุ่มแล้วไม่มีอะไรเกิดขึ้น เปิด DevTools ดูแท็บไหนก่อน?', ['Network', 'Elements', 'Console', 'ปิดแล้วเปิดเครื่องใหม่'], 2, 'เริ่มที่ **Console** ถ้ามีสีแดง มันบอกไฟล์และบรรทัดให้เลย\nถ้าไม่แดง ค่อยไป Network'),
    q('q2', 'แก้สีปุ่มในแท็บ Elements จนสวยแล้ว กดโหลดหน้าใหม่ สีหาย เพราะอะไร?', ['แก้แค่ในเครื่องเราชั่วคราว ไฟล์จริงไม่เปลี่ยน', 'browser เสีย', 'CSS หมดอายุ', 'ต้องกดสองครั้ง'], 0, 'Elements ใช้**ลอง**เท่านั้น\nถูกใจแล้วต้องคัดลอกค่าไปใส่ในไฟล์ CSS เอง'),
    q('q3', 'แท็บ Network ขึ้นว่า POST /api/repairs 500 ควรไปดูที่ไหนต่อ?', ['CSS ของปุ่ม', 'ความเร็วเน็ต', 'ชื่อ class', 'log ของ server ฝั่ง backend'], 3, 'เลข 5 นำหน้าคือ **server พัง**\nคำขอไปถึงแล้ว ปัญหาอยู่ฝั่งโน้น'),
    q('q4', 'Console ขึ้น price is not defined ที่ app.js:12 เลข 12 คืออะไร?', ['จำนวน error', 'บรรทัดที่ 12 ของไฟล์', 'ค่าของ price', 'เวลา'], 1, 'บอกทั้ง**ไฟล์และบรรทัด** กดที่ชื่อไฟล์ได้ด้วย มันจะพาไปตรงนั้นเลย'),
    q('q5', 'มี error สีแดงเรียงกัน 6 อัน เริ่มแก้อันไหน?', ['อันบนสุด ที่เกิดก่อน', 'อันล่างสุด', 'อันที่ยาวที่สุด', 'แก้ทุกอันพร้อมกัน'], 0, 'อันแรกมักเป็น**ต้นเหตุ** ที่เหลือล้มตามกันมา\nแก้อันแรกแล้วโหลดใหม่ อาจหายไปหลายอันเลย'),
  ],
  deepDives: [
    { titleTh: 'ลองกับเว็บจริงสามนาที', bodyTh: [
      '**เปิดเว็บไหนก็ได้ แล้วกด F12**',
      '- แท็บ Elements กดรูปลูกศรมุมซ้ายบน แล้วชี้ที่หัวข้อ ดูว่าเป็น tag อะไร',
      '- แท็บ Network กดโหลดหน้าใหม่ ดูว่าหน้าเดียวส่งคำขอกี่ครั้ง',
      '- กดที่แถวไหนก็ได้ แล้วเลือก Response จะเห็นของที่ server ส่งมา',
      'ห้ามวางโค้ดที่คนแปลกหน้าส่งให้ลงใน Console มันทำอะไรก็ได้ในชื่อบัญชีเรา',
    ].join('\n') },
    { titleTh: 'เล่าบั๊กให้รุ่นพี่ฟังยังไงให้ได้คำตอบไว', bodyTh: [
      '**บอกสี่อย่าง เขาช่วยได้ทันที**',
      '- ทำอะไรไป เช่น กรอกครบแล้วกดบันทึก',
      '- อยากให้เกิดอะไร',
      '- เกิดอะไรขึ้นจริง พร้อมข้อความ error เต็ม ๆ',
      '- ลองแก้อะไรไปแล้วบ้าง',
    ].join('\n') },
  ],
}
