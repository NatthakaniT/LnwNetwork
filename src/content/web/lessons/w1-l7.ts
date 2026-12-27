import type { Lesson } from '../../types'
import clip from '../../clips/w1-l7.json'
import { pre, q } from '../q'

export const lesson: Lesson = {
  id: 'w1-l7', part: 1, order: 7, status: 'ready',
  titleTh: 'Bootstrap',
  analogyTh: 'เฟอร์นิเจอร์สำเร็จรูป ไม่ต้องเลื่อยไม้ แค่ยกมาวาง',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l3', useTh: 'class คือชื่อกลุ่มที่ CSS เรียกใช้ บทนี้ใช้ชื่อที่คนอื่นเขียน CSS ไว้ให้แล้ว' },
    { lesson: 'w1-l2', useTh: 'การแบ่งช่องกับหน้าจอมือถือ Bootstrap ทำให้ผ่านชื่อ class' },
  ],
  precheck: [
    pre('w0-l3', 'c1', 'ติด class ให้ปุ่ม แต่ไม่มีกฎ CSS ของ class นั้นเลย ปุ่มจะเป็นยังไง?', ['หน้าตาเหมือนเดิม', 'หายไป', 'กลายเป็นสีแดง'], 0, 'class เป็นแค่**ชื่อ** ต้องมีกฎ CSS รออยู่ถึงจะเปลี่ยน\nBootstrap คือกฎที่เขียนรอไว้ให้แล้วเป็นร้อย ๆ ข้อ'),
    pre('w1-l2', 'c2', 'หน้าเว็บแบบ responsive คืออะไร?', ['โหลดเร็ว', 'ปรับการจัดวางตามขนาดจอ', 'มีภาพเคลื่อนไหว'], 1, 'จอกว้างวางข้างกัน จอแคบ**เรียงลงมา**\nBootstrap มี class ที่ทำเรื่องนี้ให้'),
  ],
  videos: [
    { youtubeId: '6X1F-3JNppE', durationSec: 1001, titleTh: 'พัฒนาเว็บด้วย Bootstrap 5 แบบง่ายๆ ไม่ต้องเขียนโค้ดสักตัวสุดยอด!!', channel: 'MilerDev',
      noteTh: '**ดูวิธีหยิบชิ้นส่วนจากเว็บ Bootstrap มาวางในหน้าเรา**\n- งานจริงไม่มีใครจำ class ได้หมด เปิดเว็บเขาแล้วคัดลอกมาแก้' },
  ],
  terms: ['bootstrap', 'framework', 'class', 'responsive'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'หน้านี้ใส่ link ของ Bootstrap ไว้ให้แล้ว ห้องนี้ต้องต่ออินเทอร์เน็ต\nห้ามเขียน CSS เองสักบรรทัด ติดแค่ class ให้ถูก\nหน้าแจ้งซ่อมจะค่อย ๆ ดูดีขึ้นทีละข้อ',
    wrap: '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"><div class="p-3">{{code}}</div>',
    start: `<h2>แจ้งซ่อม</h2>
<button id="send">ส่งใบแจ้งซ่อม</button>
<button id="del">ลบ</button>

<table>
  <tr><th>เครื่อง</th><th>สถานะ</th></tr>
  <tr><td>ปั๊มน้ำ</td><td>รอซ่อม</td></tr>
  <tr><td>พัดลม</td><td>เสร็จ</td></tr>
</table>

<div id="info">
  <div>
    <h5>ปั๊มน้ำ</h5>
    <p>แผนกผลิต มีเสียงดัง</p>
  </div>
</div>
`,
    goals: [
      { taskTh: 'ทำปุ่มส่งให้เป็นปุ่มหลักสีน้ำเงิน', hintTh: 'แก้เป็น <button id="send" class="btn btn-primary">', doneTh: 'ต้องมี**สองชื่อ** btn คือรูปทรงปุ่ม btn-primary คือสี\nใส่แค่ btn-primary จะได้สีแต่ทรงไม่ครบ',
        check: "$('#send').matches('.btn.btn-primary')" },
      { taskTh: 'ปุ่มลบเป็นงานอันตราย ทำให้เป็นสีแดง', hintTh: 'แก้เป็น <button id="del" class="btn btn-danger">', doneTh: 'Bootstrap ตั้งชื่อตาม**ความหมาย** ไม่ใช่ตามสี\ndanger คืออันตราย ใครอ่านโค้ดก็เข้าใจ',
        check: "$('#del').matches('.btn.btn-danger')" },
      { taskTh: 'ทำตารางให้อ่านง่าย มีเส้นคั่นและแถวสลับสี', hintTh: 'แก้เป็น <table class="table table-striped">', doneTh: 'ชื่อเดียวจัดให้ทั้งตาราง ลองเติม table-hover ดู แล้วเอาเมาส์ชี้ที่แถว',
        check: "$('table').matches('.table.table-striped')" },
      { taskTh: 'ทำกล่อง info ให้เป็นการ์ด', hintTh: 'กล่องนอก <div id="info" class="card">\nกล่องใน <div class="card-body">', doneTh: 'ชิ้นใหญ่มักมี**ชื่อของชั้นใน**ด้วย\ncard คือกรอบ card-body คือที่ว่างข้างใน',
        check: "$('#info').matches('.card')&&!!$('#info > .card-body')" },
      { taskTh: 'เพิ่มแถวใหม่ท้ายหน้า แบ่งครึ่งซ้ายขวาเท่ากัน', hintTh: 'พิมพ์ต่อท้าย\n<div class="row">\n  <div class="col-6">ซ้าย</div>\n  <div class="col-6">ขวา</div>\n</div>', doneTh: 'หก บวก หก ได้**สิบสอง** เต็มแถวพอดี\nลองเปลี่ยนเป็น col-md-6 ถ้าช่องหน้าเว็บแคบกว่า 768px มันจะเรียงลงมาเอง',
        check: "$$('.row > .col-6').length===2" },
    ],
  },
  quiz: [
    q('q1', 'อยากได้ 4 การ์ดเท่ากันในหนึ่งแถว แต่ละใบใช้ col เลขอะไร?', ['col-4', 'col-3', 'col-12', 'col-1'], 1, 'หนึ่งแถวมี 12 ช่อง **12 หาร 4 ได้ 3**\ncol-4 จะได้แถวละ 3 ใบ เพราะเลขคือจำนวนช่องที่กิน ไม่ใช่จำนวนใบ'),
    q('q2', 'ติด class="btn btn-primary" แล้ว แต่ปุ่มหน้าตาเหมือนเดิม ควรเช็กอะไรก่อน?', ['มี link ของ Bootstrap ใน head หรือยัง', 'ต้องลง Node.js', 'ต้องเขียน JavaScript', 'ปุ่มใหญ่ไป'], 0, 'ไม่มีไฟล์ CSS ก็**ไม่มีกฎ** ชื่อ class เลยไม่มีผล\nเปิดแท็บ Network ดูว่าไฟล์ bootstrap โหลดได้ 200 ไหม'),
    q('q3', 'class="col-md-6" แปลว่าอะไร?', ['ครึ่งแถวทุกขนาดจอ', 'ครึ่งแถวเฉพาะบนมือถือ', 'ครึ่งแถวเมื่อจอกว้างตั้งแต่ขนาดกลาง แคบกว่านั้นเต็มแถว', 'กว้าง 6 พิกเซล'], 2, 'md คือ**จอขนาดกลางขึ้นไป** ตั้งแต่ 768px\nมือถือแคบกว่านั้น เลยเรียงลงมาทีละชิ้น'),
    q('q4', 'งานแบบไหนเหมาะกับ Bootstrap ที่สุด?', ['เว็บแบรนด์ที่ต้องไม่เหมือนใคร', 'เกม 3 มิติ', 'งานที่ห้ามใช้ class', 'ระบบภายในบริษัท ที่ต้องเสร็จเร็วและเรียบร้อย'], 3, 'ระบบภายในเน้น**ใช้ได้ อ่านง่าย เสร็จไว**\nเว็บที่ขายความต่าง ต้องแก้ทับเยอะจนไม่คุ้ม'),
  ],
  deepDives: [
    { titleTh: 'อยากเปลี่ยนสีน้ำเงินเป็นสีบริษัท', bodyTh: [
      '**อย่าแก้ไฟล์ของ Bootstrap ให้เขียนกฎทับในไฟล์เรา**',
      '- โหลดไฟล์ Bootstrap ก่อน แล้วค่อยโหลด style.css ของเรา',
      '- เขียน .btn-primary { --bs-btn-bg: #0a7d4f; } ปุ่มหลักทุกปุ่มจะเปลี่ยน',
      'ถ้าไปแก้ไฟล์ของเขา พออัปเดตรุ่นใหม่ ที่แก้ไว้หายหมด',
    ].join('\n') },
  ],
}
