import type { Lesson } from '../../types'
import clip from '../../clips/w1-l8.json'
import { pre, q } from '../q'

export const lesson: Lesson = {
  id: 'w1-l8', part: 1, order: 8, status: 'ready',
  titleTh: 'Tailwind CSS',
  analogyTh: 'ตัวต่อชิ้นเล็ก ชิ้นละหนึ่งหน้าที่ ต่อเป็นอะไรก็ได้',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l3', useTh: 'padding, margin และสี เพราะชื่อ class ของ Tailwind ย่อมาจากคำพวกนี้' },
    { lesson: 'w1-l2', useTh: 'flex, grid และ gap Tailwind มี class ชื่อเดียวกันให้ใช้เลย' },
    { lesson: 'w1-l7', useTh: 'Bootstrap คือของสำเร็จรูป บทนี้เทียบกับแบบประกอบเอง' },
  ],
  precheck: [
    pre('w0-l3', 'c1', 'อยากเพิ่มที่ว่างข้างในปุ่ม ใช้ property ไหน?', ['margin', 'padding', 'color'], 1, '**padding** คือข้างใน ใน Tailwind ย่อเหลือตัว p'),
    pre('w1-l7', 'c2', 'ใน Bootstrap ปุ่มสีน้ำเงินได้มาจากไหน?', ['เราเขียน CSS เอง', 'browser ให้มา', 'ติด class ที่เขาเตรียมไว้'], 2, 'btn-primary ชื่อเดียว**ได้ทั้งปุ่ม**\nTailwind กลับกัน หนึ่งชื่อได้แค่หนึ่งเรื่อง ต้องต่อเอง'),
  ],
  videos: [
    { youtubeId: 'OD8ckD1P-Jk', durationSec: 866, titleTh: 'ทำความเข้าใจ Tailwind CSS | CSS Framework ยอดนิยมสำหรับ Front-end Developer', channel: 'MilerDev',
      noteTh: '**ดูให้เข้าใจแนวคิด ว่าทำไมต้องเป็น class เล็ก ๆ**\n- ขั้นตอนติดตั้งในคลิปอาจต่างจากรุ่นใหม่ ตอนลงจริงให้ดูจากเว็บ tailwindcss.com' },
  ],
  terms: ['tailwind', 'framework', 'padding', 'margin', 'class', 'responsive'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'หน้านี้โหลด Tailwind ไว้ให้แล้ว ห้องนี้ต้องต่ออินเทอร์เน็ต\nต่อ class ทีละชิ้น แล้วดูหน้าเว็บเปลี่ยนตาม\nคั่นแต่ละ class ด้วยเว้นวรรค',
    wrap: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.18/dist/index.global.js"></script><div class="p-3">{{code}}</div>',
    start: `<button class="">สั่งเลย</button>

<div id="shelf" class="">
  <div class="bg-amber-200 p-4">ข้าวผัด</div>
  <div class="bg-amber-200 p-4">ต้มยำ</div>
  <div class="bg-amber-200 p-4">ส้มตำ</div>
</div>
`,
    goals: [
      { taskTh: 'ใส่สีพื้นให้ปุ่ม และเปลี่ยนตัวหนังสือเป็นสีขาว', hintTh: '<button class="bg-orange-600 text-white">', doneTh: 'bg คือพื้น text คือตัวหนังสือ เลขคือความเข้ม\nลองเปลี่ยน 600 เป็น 300 จะอ่อนจนอ่านตัวขาวไม่ออก',
        check: "/\\bbg-[a-z]+-\\d+/.test($('button').className)&&$('button').classList.contains('text-white')" },
      { taskTh: 'เพิ่มที่ว่างข้างในปุ่ม อย่างน้อย 16px ทุกด้าน', hintTh: 'ต่อท้ายด้วย p-4\nหนึ่งหน่วยเท่ากับ 4px สี่หน่วยได้ 16px', doneTh: 'p-4 คือ **4 คูณ 4 ได้ 16px**\nอยากได้เฉพาะซ้ายขวาใช้ px-4 เฉพาะบนล่างใช้ py-4',
        check: "await until(()=>['top','right','bottom','left'].every(s=>parseFloat(css($('button'),'padding-'+s))>=16))" },
      { taskTh: 'ทำมุมปุ่มให้มน', hintTh: 'ต่อท้ายด้วย rounded-lg', doneTh: 'ครบสี่ชิ้น ได้ปุ่มที่ไม่เหมือนใคร โดย**ไม่ได้ตั้งชื่อ class เองเลย**',
        check: "await until(()=>parseFloat(css($('button'),'border-top-left-radius'))>=4)" },
      { taskTh: 'ให้ปุ่มเข้มขึ้น เฉพาะตอนเอาเมาส์ชี้', hintTh: 'ต่อท้ายด้วย hover:bg-orange-800\nห้ามเว้นวรรคหลัง :', doneTh: 'คำก่อน : คือ**เงื่อนไข** คำหลังคือสิ่งที่จะทำ\nเอาเมาส์ไปชี้ที่ปุ่มดูได้เลย',
        check: "/(^|\\s)hover:bg-[a-z]+-\\d+/.test($('button').className)" },
      { taskTh: 'จัดชั้นสินค้าเป็น grid มือถือ 1 ช่อง จอกว้าง 3 ช่อง', hintTh: 'ใน div ที่ id="shelf"\nclass="grid grid-cols-1 md:grid-cols-3 gap-4"', doneTh: 'ที่ไม่มีคำนำหน้าคือ**มือถือ** md: คือจอกว้างตั้งแต่ 768px\nไม่ต้องเขียน media query เองสักบรรทัด',
        check: "$('#shelf').classList.contains('grid')&&/(^|\\s)grid-cols-1(\\s|$)/.test($('#shelf').className)&&/(^|\\s)md:grid-cols-3(\\s|$)/.test($('#shelf').className)" },
    ],
  },
  quiz: [
    q('q1', 'class="p-2" ได้ที่ว่างข้างในเท่าไหร่?', ['2px', '4px', '8px', '20px'], 2, 'หนึ่งหน่วยเท่ากับ 4px **2 คูณ 4 ได้ 8px**\nพลาดบ่อยเพราะคิดว่าเลขคือพิกเซลตรง ๆ'),
    q('q2', 'เขียน class="text-sm md:text-xl" บนมือถือตัวหนังสือจะเป็นขนาดไหน?', ['sm', 'xl', 'ทั้งสองอย่าง', 'ไม่มีขนาด'], 0, 'md: ทำงานเมื่อจอ**กว้างพอ**เท่านั้น มือถือเลยได้ sm\nคิดแบบมือถือก่อน แล้วค่อยเติมของจอใหญ่'),
    q('q3', 'การ์ดสองใบติดกัน อยากดันให้ห่างกัน ใช้ตัวไหน?', ['p-4 ที่การ์ด', 'text-4', 'rounded-4', 'gap-4 ที่กล่องแม่ที่เป็น grid หรือ flex'], 3, 'gap คือช่องไฟ**ระหว่างลูก** สั่งที่แม่ทีเดียว\np-4 ทำให้การ์ดอ้วนขึ้น แต่ยังติดกันเหมือนเดิม'),
    q('q4', 'Bootstrap กับ Tailwind ต่างกันตรงไหนชัดที่สุด?', ['Bootstrap ใช้ class แต่ Tailwind ไม่ใช้', 'Bootstrap ให้ชิ้นส่วนสำเร็จ Tailwind ให้ class ย่อยมาประกอบเอง', 'Tailwind ใช้ได้เฉพาะมือถือ', 'ไม่ต่างกัน'], 1, 'ตู้สำเร็จรูป กับ ตัวต่อ\nรีบและไม่ซีเรียสหน้าตา ใช้ตู้ **มีแบบของตัวเอง ใช้ตัวต่อ**'),
  ],
  deepDives: [
    { titleTh: 'class ยาวมาก แล้วถ้าปุ่มมี 50 ที่', bodyTh: [
      '**ไม่ต้องคัดลอก 50 รอบ ให้ทำปุ่มเป็นชิ้นส่วนใช้ซ้ำ**',
      '- เขียน class ยาว ๆ ไว้ในที่เดียว แล้วเรียกชิ้นนั้นมาใช้',
      '- แก้ที่เดียว ปุ่มทั้ง 50 เปลี่ยนตาม',
      'วิธีทำชิ้นส่วนแบบนี้ คือเรื่องของบทถัดไป',
    ].join('\n') },
    { titleTh: 'งานจริงไม่ได้โหลดแบบในช่องทดลอง', bodyTh: [
      '**ในช่องนี้ browser แปลง class เป็น CSS เองทุกครั้งที่เปิด มันช้า**',
      '- งานจริงติดตั้งผ่าน npm แล้วแปลงไว้ล่วงหน้า',
      '- มันเก็บเฉพาะ class ที่เราใช้ ไฟล์ CSS เลยเล็กมาก',
      '- ห้ามต่อชื่อ class จากตัวแปร เช่น bg- บวกชื่อสี เพราะมันหาชื่อเต็มไม่เจอ',
    ].join('\n') },
  ],
}
