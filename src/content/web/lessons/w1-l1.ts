import type { Lesson } from '../../types'
import clip from '../../clips/w1-l1.json'
import { pre, q } from '../q'

// กดส่งแล้วไม่ออกจากหน้า แต่รายงานข้อมูลที่จะถูกส่งในช่อง Console
const wrap = `<style>body{font:16px sans-serif;margin:12px}label,input,select,textarea,button{font:inherit}form{display:grid;gap:8px;max-width:280px}</style>
{{code}}
<script>addEventListener('submit',(e)=>{e.preventDefault();console.log('ข้อมูลที่ส่งไป '+JSON.stringify(Object.fromEntries(new FormData(e.target))))})</script>`

export const lesson: Lesson = {
  id: 'w1-l1', part: 1, order: 1, status: 'ready',
  titleTh: 'HTML ฟอร์ม',
  analogyTh: 'ใบแจ้งซ่อมหนึ่งใบ มีช่องให้กรอก และมีหัวข้อกำกับทุกช่อง',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l2', useTh: 'tag กับ attribute บทนี้ใช้ tag ชุดใหม่สำหรับรับข้อมูลจากคน' },
    { lesson: 'w0-l1', useTh: 'ข้อมูลที่กรอกจะเดินทางไปหา backend ก่อนเก็บลง database' },
  ],
  precheck: [
    pre('w0-l2', 'c1', 'attribute เขียนไว้ตรงไหน?', ['หลัง tag ปิด', 'ใน tag เปิด', 'ในไฟล์อื่น'], 1, 'attribute อยู่ใน **tag เปิด** เช่น <img src="cat.jpg">\nบทนี้จะเจอ attribute ใหม่หลายตัว เช่น name และ type'),
    pre('w0-l1', 'c2', 'กดบันทึกบนหน้าเว็บ ใครเป็นคนเอาข้อมูลไปเก็บใน database?', ['backend', 'CSS', 'ตัวปุ่มเอง'], 0, '**backend** รับข้อมูลแล้วเอาไปเก็บ\nฟอร์มมีหน้าที่แค่รวบรวมข้อมูลแล้วส่ง'),
  ],
  videos: [
    { youtubeId: 'lNGkSbk6xkw', durationSec: 1133, titleTh: 'สอน HTML #21 - Form part 1 - ไข่ย้อย คอยรัก', channel: 'Zinglecode',
      noteTh: [
        '**ดูตอนเขาพิมพ์แต่ละช่อง แล้วสังเกตว่าใส่ name ทุกช่อง**',
        '- เริ่มคลิป เรื่อง form ช่องข้อความ และปุ่มส่ง',
        '- นาทีที่ 5:25 เรื่อง label ป้ายชื่อช่อง',
        '- นาทีที่ 10:23 เรื่อง textarea ช่องข้อความยาว',
        '- นาทีที่ 14:22 เรื่องวิธีส่ง ดูผ่าน ๆ ได้ มีบทเต็มในภาค 2',
      ].join('\n') },
  ],
  terms: ['form', 'input', 'label', 'attribute'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'ทำใบแจ้งซ่อมให้ใช้ได้จริง\nกดปุ่ม ส่ง ในหน้าเว็บข้าง ๆ ได้เลย ช่อง Console จะบอกว่าข้อมูลอะไรถูกส่งไป\nลองกดส่งก่อนเริ่มทำ จะเห็นว่าได้ {} คือไม่มีอะไรไปเลย',
    wrap,
    start: '<form>\n  <label>ชื่อเครื่อง</label>\n  <input id="machine">\n\n  <button>ส่ง</button>\n</form>\n',
    goals: [
      { taskTh: 'ใส่ name ให้ช่องชื่อเครื่อง ข้อมูลจะได้ถูกส่งไปด้วย', hintTh: 'แก้เป็น <input id="machine" name="machine">\nแล้วลองกรอก กดส่ง ดูช่อง Console', doneTh: 'name คือ**หัวข้อ**ของข้อมูล ไม่มีหัวข้อ browser ก็ไม่ส่งช่องนั้น\nid กับ name คนละหน้าที่ id ใช้ในหน้าเว็บ name ใช้ตอนส่ง',
        check: "!!$('form input').name" },
      { taskTh: 'ผูกป้ายกับช่อง ให้กดที่ป้ายแล้วเคอร์เซอร์ไปอยู่ในช่อง', hintTh: 'แก้เป็น <label for="machine">ชื่อเครื่อง</label>\nคำใน for ต้องตรงกับ id ของช่อง', doneTh: 'for ชี้ไปหา **id** ลองกดที่คำว่า ชื่อเครื่อง ดู\nคนที่ใช้โปรแกรมอ่านหน้าจอ ก็รู้ว่าช่องนี้ให้กรอกอะไร',
        check: "$$('label').some(l=>l.htmlFor&&document.getElementById(l.htmlFor))" },
      { taskTh: 'บังคับว่าต้องกรอกชื่อเครื่อง', hintTh: 'เติมคำว่า required ใน tag input\n<input id="machine" name="machine" required>', doneTh: 'ลองกดส่งทั้งที่ช่องว่าง browser จะไม่ยอมส่ง\nแต่ backend ต้องตรวจซ้ำเสมอ เพราะคนข้ามการตรวจนี้ได้',
        check: "$('form input').required" },
      { taskTh: 'เพิ่มตัวเลือกแผนก ชื่อ dept มีให้เลือกอย่างน้อย 2 แผนก', hintTh: 'พิมพ์ก่อนปุ่ม\n<label for="dept">แผนก</label>\n<select id="dept" name="dept">\n  <option>ผลิต</option>\n  <option>บัญชี</option>\n</select>', doneTh: 'ใช้ select เมื่อคำตอบ**มีจำกัด**\nไม่มีใครพิมพ์ชื่อแผนกผิด ข้อมูลเอาไปสรุปยอดได้เลย',
        check: "$('form select[name=dept]').options.length>=2" },
      { taskTh: 'เพิ่มช่องวันที่พบปัญหา และช่องเล่าอาการแบบหลายบรรทัด อย่าลืม name', hintTh: 'พิมพ์ก่อนปุ่ม\n<input type="date" name="date">\n<textarea name="detail"></textarea>', doneTh: 'ได้ใบแจ้งซ่อมครบใบแล้ว ลองกรอกทุกช่องแล้วกดส่ง\nดู Console จะเห็นข้อมูลเป็นคู่ หัวข้อกับค่า',
        check: "!!($('form input[type=date]').name&&$('form textarea').name)" },
    ],
  },
  quiz: [
    q('q1', 'กรอกครบทุกช่องแล้วกดส่ง แต่ backend ไม่ได้รับเบอร์โทร ควรดูอะไรก่อน?', ['สีของช่อง', 'ช่องเบอร์โทรมี name หรือยัง', 'ขนาดของปุ่ม', 'ชื่อไฟล์ HTML'], 1, 'ช่องที่ไม่มี **name** จะไม่ถูกส่ง และไม่มีคำเตือน\nเจออาการนี้ให้ดู name เป็นอย่างแรก'),
    q('q2', 'อยากให้กดที่ป้ายแล้วเคอร์เซอร์ไปอยู่ในช่อง ต้องทำยังไง?', ['ให้ for ของ label ตรงกับ name ของ input', 'ใส่ required', 'วาง label ไว้หลัง input', 'ให้ for ของ label ตรงกับ id ของ input'], 3, 'for จับคู่กับ **id** ไม่ใช่ name\nสะกดต้องตรงกันทุกตัว'),
    q('q3', 'สถานะงานมีแค่ รอซ่อม กำลังซ่อม และเสร็จ ควรใช้ช่องแบบไหน?', ['select', 'textarea', 'input ธรรมดา', 'input type="date"'], 0, 'คำตอบมีจำกัด ให้**เลือก**ดีกว่าให้พิมพ์\nไม่งั้นจะได้ทั้ง เสร็จ เสร็จแล้ว และ เส็จ ปนกัน'),
    q('q4', 'ใส่ required ครบแล้ว backend ยังต้องตรวจข้อมูลอีกไหม?', ['ไม่ต้อง browser ตรวจให้แล้ว', 'ไม่ต้อง ถ้าใช้ select', 'ต้อง เพราะคนข้ามการตรวจบนหน้าเว็บได้', 'ต้อง เฉพาะช่องตัวเลข'], 2, 'คนแก้ HTML ในเครื่องตัวเองได้ หรือยิงข้อมูลตรงไปที่ backend ก็ได้\n**required ช่วยคนกรอก ไม่ได้กันคนร้าย**'),
    q('q5', 'ช่องจำนวนเครื่อง อยากให้กรอกได้แค่ตัวเลข ใช้อะไร?', ['type="text"', 'type="number"', 'type="date"', 'type="checkbox"'], 1, 'type="number" รับแค่ตัวเลข และมือถือจะขึ้น**แป้นตัวเลข**ให้เลย'),
  ],
  deepDives: [
    { titleTh: 'ทำไมกดปุ่มธรรมดา แล้วฟอร์มส่งเฉยเลย', bodyTh: [
      '**ปุ่มที่อยู่ใน form ถ้าไม่บอกชนิด จะเป็นปุ่มส่งเสมอ**',
      '- ปุ่มส่ง เขียน <button> หรือ <button type="submit">',
      '- ปุ่มที่ไม่ได้ใช้ส่ง เช่น เพิ่มแถว ต้องเขียน <button type="button">',
      'ถ้ากดปุ่มแล้วหน้าเว็บโหลดใหม่เอง สาเหตุมักเป็นเรื่องนี้',
    ].join('\n') },
    { titleTh: 'GET กับ POST ตอนส่งฟอร์ม', bodyTh: [
      '**method บอกว่าจะส่งข้อมูลไปแบบไหน**',
      '- get ข้อมูลต่อท้ายที่อยู่เว็บ ใครมองจอก็เห็น เหมาะกับช่องค้นหา',
      '- post ข้อมูลอยู่ในตัวคำขอ ไม่ขึ้นบนที่อยู่ เหมาะกับการบันทึก',
      'รหัสผ่านห้ามส่งแบบ get เพราะจะค้างอยู่ในประวัติของ browser',
    ].join('\n') },
  ],
}
