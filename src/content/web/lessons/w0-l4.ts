import type { Lesson } from '../../types'
import clip from '../../clips/w0-l4.json'
import { pre, q } from '../q'

export const lesson: Lesson = {
  id: 'w0-l4', part: 0, order: 4, status: 'ready',
  titleTh: 'JavaScript เบื้องต้น',
  analogyTh: 'ลูกมือในครัว ทำตามที่สั่งทีละบรรทัด',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l2', useTh: 'HTML คือโครงของหน้าเว็บ บทนี้เพิ่มภาษาที่ทำให้หน้าเว็บคิดและทำงานได้' },
    { lesson: 'w0-l3', useTh: 'วงเล็บปีกกา { } กับ ; ที่เคยเห็นใน CSS จะเจออีกในบทนี้ แต่ใช้คนละแบบ' },
  ],
  precheck: [
    pre('w0-l3', 'c1', 'CSS ทำหน้าที่อะไร?', ['แต่งหน้าตา เช่น สีและขนาด', 'คิดเลขและตัดสินใจ', 'เก็บข้อมูลลูกค้า'], 0, 'CSS **แต่งหน้าตา**อย่างเดียว\nงานคิดเลขและตัดสินใจ เป็นของ JavaScript ที่เรากำลังจะเรียน'),
    pre('w0-l2', 'c2', 'ปุ่มที่เขียนด้วย HTML อย่างเดียว กดแล้วยอดในตะกร้าเพิ่มเองไหม?', ['เพิ่ม เพราะ browser รู้เอง', 'เพิ่ม ถ้าตั้งสีปุ่ม', 'ไม่เพิ่ม HTML บอกแค่ว่ามีปุ่ม'], 2, 'HTML บอกแค่ว่า**มีอะไร**อยู่บนหน้า\nจะให้กดแล้วเกิดอะไรขึ้น ต้องเขียน JavaScript'),
  ],
  videos: [
    { youtubeId: 'XQdyV_x4UKA', durationSec: 4695, titleTh: 'เรียนรู้พื้นฐาน Javascript (และ Basic programming ของ Web) | Web development 101 - EP. 5', channel: 'mikelopster',
      noteTh: [
        '**ดูทีละหัวข้อ แล้วพิมพ์ตามในช่องทดลอง จะจำได้กว่าดูรวดเดียว**',
        '- นาทีที่ 6:59 ตัวแปร',
        '- นาทีที่ 18:21 เงื่อนไข if else',
        '- นาทีที่ 34:10 loop',
        '- นาทีที่ 40:30 array และนาทีที่ 51:33 object',
      ].join('\n') },
  ],
  terms: ['javascript', 'variable', 'function', 'array', 'loop', 'object', 'console'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'ช่องนี้เขียน JavaScript ล้วน ๆ ผลจะโผล่ในช่อง Console ข้างล่าง\nพิมพ์เสร็จแล้วรอแป๊บเดียว โค้ดจะรันเอง\nถ้าขึ้นตัวแดง คือ error อ่านดูว่ามันบ่นคำไหน แล้วแก้ตรงนั้น',
    codeTh: 'โค้ด JavaScript',
    wrap: '<p style="font:18px sans-serif;color:#555">บทนี้ยังไม่มีอะไรบนหน้าเว็บ ผลอยู่ในช่อง Console ข้างล่าง</p><script>{{code}}</script>',
    start: "const menu = 'ข้าวกะเพรา'\nconst price = 50\nconsole.log(menu, price)\n",
    goals: [
      { taskTh: 'สั่งข้าวกะเพรา 3 จาน ให้ลูกมือคิดยอดรวม แล้วรายงานออกมา', hintTh: 'พิมพ์ต่อท้าย\nconst total = price * 3\nconsole.log(total)', doneTh: 'ได้ 150 เพราะ price มีเลข 50 อยู่ข้างใน\nเครื่องหมาย * คือคูณ ถ้าร้านขึ้นราคา แก้ที่ price ที่เดียว ยอดเปลี่ยนตาม',
        check: "logs.some(l=>/(^|\\D)150(\\D|$)/.test(l))&&/price\\s*\\*|\\*\\s*price/.test(code)" },
      { taskTh: 'ถ้ายอดถึง 100 บาท ให้รายงานว่า ส่งฟรี ถ้าไม่ถึง ให้รายงานว่า คิดค่าส่ง', hintTh: "พิมพ์ต่อท้าย\nif (total >= 100) {\n  console.log('ส่งฟรี')\n} else {\n  console.log('คิดค่าส่ง')\n}", doneTh: 'ยอด 150 เข้าเงื่อนไข เลยได้ ส่งฟรี\nลองเปลี่ยน 3 จานเป็น 1 จาน จะเห็นมันเลือกอีกทาง',
        check: "/if\\s*\\(/.test(code)&&/else/.test(code)&&logs.some(l=>l.includes('ส่งฟรี')||l.includes('คิดค่าส่ง'))" },
      { taskTh: 'เขียนสูตรชื่อ calcTotal รับราคากับจำนวน แล้วส่งยอดรวมกลับมา', hintTh: 'พิมพ์ต่อท้าย\nfunction calcTotal(price, qty) {\n  return price * qty\n}\nconsole.log(calcTotal(45, 4))', doneTh: 'ใส่ 45 กับ 4 ได้ 180 ใส่เลขอื่นก็ได้ผลตามสูตร\nถ้าลืม return สูตรจะทำงาน แต่ไม่ส่งอะไรกลับมา ได้ undefined',
        check: 'calcTotal(50,3)===150&&calcTotal(20,2)===40' },
      { taskTh: 'ทำถาดชื่อ menus มีเมนู 3 อย่าง แล้ววนรายงานทีละอย่าง', hintTh: "พิมพ์ต่อท้าย\nconst menus = ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ']\nfor (const m of menus) {\n  console.log(m)\n}", doneTh: 'for of หยิบทีละช่องมาใส่ใน m จนครบ\nมีร้อยเมนูก็ยังเขียนเท่าเดิม',
        check: "/for\\s*\\(/.test(code)&&menus.length>=3&&menus.every(m=>logs.includes(m))" },
      { taskTh: 'ทำใบออเดอร์ชื่อ order มีหัวข้อ menu กับ qty แล้วรายงานเฉพาะชื่อเมนู', hintTh: "พิมพ์ต่อท้าย\nconst order = { menu: 'ต้มยำ', qty: 2 }\nconsole.log(order.menu)", doneTh: 'จุดแปลว่า**ของ** order.menu คือ menu ของ order\nข้อมูลจาก database ที่ส่งมาหน้าเว็บ ก็หน้าตาแบบนี้',
        check: "typeof order.menu==='string'&&'qty' in order&&/order\\.menu/.test(code)&&logs.includes(order.menu)" },
    ],
  },
  quiz: [
    q('q1', 'const กับ let ต่างกันยังไง?', ['const เก็บได้แค่ตัวเลข', 'let ใช้ได้ครั้งเดียว', 'const ใส่ของใหม่แทนไม่ได้ let ใส่ใหม่ได้', 'เหมือนกันทุกอย่าง'], 2, 'const คือกล่อง**ล็อก** let คือกล่องที่เปลี่ยนของได้\nใช้ const ไว้ก่อน จะเปลี่ยนค่าจริง ๆ ค่อยใช้ let'),
    q('q2', "const menus = ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ'] แล้ว menus[1] คืออะไร?", ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ', 'error'], 1, 'ช่องแรกคือ 0 **ช่อง 1 เลยเป็นอันที่สอง** คือต้มยำ\nนับพลาดหนึ่งช่องเป็นบั๊กที่ทุกคนเคยเจอ'),
    q('q3', "if (status = 'เสร็จ') เขียนผิดตรงไหน?", ['ต้องใช้ === เพื่อถามว่าเท่ากันไหม', 'ต้องไม่มีวงเล็บ', 'ห้ามใช้ภาษาไทย', 'ต้องใส่ else เสมอ'], 0, '= ตัวเดียวคือ**ใส่ของลงกล่อง** ไม่ใช่ถาม\nโค้ดแบบนี้เงื่อนไขเป็นจริงตลอด และค่าเดิมหายด้วย'),
    q('q4', 'เรียก calcTotal(50, 2) แล้วได้ undefined ควรดูอะไรก่อน?', ['อินเทอร์เน็ต', 'สีของปุ่ม', 'ชื่อไฟล์', 'ใน function มี return หรือยัง'], 3, 'undefined แปลว่า**ไม่มีอะไรส่งกลับมา**\nสูตรคิดเลขแล้ว แต่ลืม return ผลเลยไม่ออกมา'),
    q('q5', 'อยากรู้ว่าตอนนี้ตัวแปร total มีค่าเท่าไหร่ ทำยังไงเร็วสุด?', ['เดาจากโค้ด', 'console.log(total)', 'ลบโค้ดแล้วเขียนใหม่', 'เปลี่ยน const เป็น let'], 1, 'ให้โค้ด**รายงานค่าออกมา** ไม่ต้องเดา\nวิธีนี้ใช้หาบั๊กได้ทุกวันจนทำงานจริง'),
  ],
  deepDives: [
    { titleTh: "ทำไม '5' + 1 ได้ 51", bodyTh: [
      '**เลขในเครื่องหมายคำพูดคือข้อความ ไม่ใช่ตัวเลข**',
      "- '5' + 1 คือเอาข้อความมาต่อกัน ได้ '51'",
      "- Number('5') + 1 แปลงเป็นตัวเลขก่อน ได้ 6",
      'ค่าที่คนพิมพ์ในช่องกรอก มาเป็นข้อความเสมอ ต้องแปลงก่อนคิดเลข',
    ].join('\n') },
    { titleTh: 'อ่าน error สามแบบที่เจอบ่อย', bodyTh: [
      '**error ไม่ได้ด่าเรา มันบอกที่ผิดให้**',
      '- ReferenceError: x is not defined คือเรียกชื่อกล่องที่ยังไม่มี มักพิมพ์ชื่อผิด',
      '- TypeError: Assignment to constant variable คือพยายามใส่ของใหม่ลงกล่อง const',
      '- SyntaxError คือเขียนผิดรูปแบบ มักลืมวงเล็บหรือเครื่องหมายคำพูด',
    ].join('\n') },
  ],
}
