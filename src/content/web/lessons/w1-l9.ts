import type { Lesson } from '../../types'
import clip from '../../clips/w1-l9.json'
import { pre, q } from '../q'

// React 18 เพราะเป็นรุ่นสุดท้ายที่มีไฟล์แบบวางใน browser ได้เลย (UMD) สิ่งที่สอนในบทนี้เขียนเหมือนกันในรุ่น 19
const wrap = `<style>body{font:17px sans-serif;margin:14px}button{font:inherit;padding:6px 14px}</style>
<div id="root">กำลังโหลด React…</div>
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.28.5/babel.min.js"></script>
<script type="text/babel" data-presets="react">const { useState } = React;
{{code}}
ReactDOM.createRoot(document.getElementById('root')).render(<App />)</script>`

export const lesson: Lesson = {
  id: 'w1-l9', part: 1, order: 9, status: 'ready',
  titleTh: 'React',
  analogyTh: 'ร้านที่มีจออัตโนมัติ แก้ตัวเลขที่เดียว ทุกจอเปลี่ยนตาม',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l4', useTh: 'function, array และ object เพราะ component คือ function ธรรมดา' },
    { lesson: 'w1-l3', useTh: 'การหยิบป้ายมาแก้ทีละอัน บทนี้จะเห็นว่า React ทำแทนให้ยังไง' },
    { lesson: 'w1-l6', useTh: 'npm เพราะโปรเจกต์ React จริงติดตั้งผ่าน npm' },
  ],
  precheck: [
    pre('w0-l4', 'c1', 'function ที่มี return จะเกิดอะไรขึ้น?', ['ส่งผลกลับไปให้คนเรียก', 'ลบตัวเอง', 'ทำงานซ้ำไม่หยุด'], 0, 'return คือ**ส่งผลกลับ**\nใน React สิ่งที่ส่งกลับคือหน้าตาของชิ้นส่วน'),
    pre('w1-l3', 'c2', 'แบบเดิม จะให้เลขบนหน้าเว็บเปลี่ยน ต้องทำยังไง?', ['รอเฉย ๆ', 'หยิบป้ายนั้นมา แล้วแก้ textContent', 'แก้ไฟล์ CSS'], 1, 'ต้องสั่ง**ทุกป้าย**ที่เกี่ยวข้อง ลืมหนึ่งป้ายเลขก็ไม่ตรงกัน\nปัญหานี้แหละที่ React มาแก้'),
  ],
  videos: [
    { youtubeId: 'gNg_pKbH0os', durationSec: 151, titleTh: 'EP 31. เรียนรู้ React ใน 180 วินาที !! - สาระเดฟ ใน 3 นาที', channel: 'BorntoDev',
      noteTh: '**ดูเอาภาพรวมก่อน ว่า React แบ่งหน้าเว็บเป็นชิ้น ๆ**' },
    { youtubeId: 'hfS8C4TThyU', durationSec: 1724, titleTh: 'เรียนพื้นฐาน ReactJS ใน 30 นาที | ในปี 2023', channel: 'MilerDev',
      noteTh: '**ดูหลังทำช่องทดลองแล้ว จะตามทันกว่า**\n- สังเกตสามคำ component, props และ state\n- คำสั่งสร้างโปรเจกต์ในคลิปอาจเก่าแล้ว ตอนเริ่มจริงให้ดูจากเว็บ react.dev' },
  ],
  terms: ['react', 'component', 'props', 'state', 'function', 'array', 'framework'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'React ของจริงทำงานในหน้านี้ ห้องนี้ต้องต่ออินเทอร์เน็ต ครั้งแรกโหลดหลายวินาที\nโค้ดที่หน้าตาคล้าย HTML ใน JavaScript เรียกว่า JSX\nใน JSX ปีกกา { } คือช่องสำหรับใส่ค่าจาก JavaScript',
    codeTh: 'โค้ด React',
    wrap,
    start: `function MenuCard() {
  return <h3>ข้าวผัด</h3>
}

function App() {
  return (
    <div>
      <MenuCard />
    </div>
  )
}
`,
    goals: [
      { taskTh: 'ใช้แม่พิมพ์ MenuCard ให้ได้การ์ด 3 ใบ', hintTh: 'ใน App พิมพ์ <MenuCard /> เพิ่มอีกสองบรรทัด ใต้อันเดิม', doneTh: 'ได้สามใบจากแม่พิมพ์เดียว แต่**ชื่อซ้ำกันหมด**\nข้อต่อไปจะใส่ไส้ให้ต่างกัน',
        check: "await until(()=>$$('#root h3').length>=3)" },
      { taskTh: 'ส่งชื่อเมนูเข้าไปทาง props ให้การ์ดทั้งสามไม่ซ้ำกัน', hintTh: 'แก้แม่พิมพ์\nfunction MenuCard({ name }) {\n  return <h3>{name}</h3>\n}\nแล้วตอนใช้เขียน <MenuCard name="ต้มยำ" />', doneTh: 'name เหมือน attribute ที่**เราตั้งชื่อเอง**\nในแม่พิมพ์รับด้วย { name } แล้วเอามาวางด้วย {name}',
        check: "await until(()=>{const t=$$('#root h3').map(e=>e.textContent.trim()).filter(Boolean);return t.length>=3&&new Set(t).size>=3})" },
      { taskTh: 'เพิ่มปุ่มที่กดแล้วเลขจำนวนเพิ่มขึ้น ด้วย state', hintTh: 'ใน App ก่อน return\n  const [count, setCount] = useState(0)\nแล้วใน div เพิ่ม\n  <button onClick={() => setCount(count + 1)}>เพิ่ม</button>\n  <p>{count} จาน</p>', doneTh: 'ไม่มี querySelector เลยสักคำ\nเรา**เปลี่ยนค่า** React เป็นคนไปแก้หน้าจอ',
        check: "await (async()=>{const b=await until(()=>$('#root button'));if(!b||!/useState\\(/.test(code))return false;const t=$('#root').textContent;b.click();await wait(100);return $('#root').textContent!==t})()" },
      { taskTh: 'ครบ 3 จาน ให้ขึ้นคำว่า ส่งฟรี', hintTh: "ใน div เพิ่ม\n  {count >= 3 && <b>ส่งฟรี</b>}", doneTh: '&& แปลว่า ถ้าข้างหน้าจริง ค่อยโชว์ข้างหลัง\nค่าเดียวคุม**ทั้งเลขและป้าย** ไม่มีทางลืมแก้ที่ใดที่หนึ่ง',
        check: "await (async()=>{const b=await until(()=>$('#root button'));if(!b||$('#root').textContent.includes('ส่งฟรี'))return false;for(let i=0;i<3;i++){b.click();await wait(80)}return $('#root').textContent.includes('ส่งฟรี')})()" },
      { taskTh: 'เก็บเมนูไว้ใน array แล้วใช้ map วาดการ์ดแทนการพิมพ์ทีละใบ', hintTh: "บนสุดของไฟล์\nconst menus = ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ']\nใน App แทนการ์ดเดิมทั้งสามใบด้วย\n  {menus.map((m) => <MenuCard key={m} name={m} />)}", doneTh: 'เติมเมนูใน array ช่องเดียว การ์ดเพิ่มเอง\n**key** ต้องไม่ซ้ำ งานจริงใช้ id จาก database',
        check: "await until(()=>/\\.map\\(/.test(code)&&/key=/.test(code)&&$$('#root h3').length>=3)" },
    ],
  },
  quiz: [
    q('q1', 'component ใน React คืออะไร?', ['ไฟล์ CSS', 'ตารางใน database', 'function ที่ส่งหน้าตากลับมา', 'คำสั่งของ npm'], 2, 'component คือ**แม่พิมพ์** เขียนเป็น function\nชื่อต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่ React ถึงจะรู้ว่าไม่ใช่ tag ธรรมดา'),
    q('q2', 'เขียน count = count + 1 แล้วหน้าจอไม่เปลี่ยน เพราะอะไร?', ['ต้องเปลี่ยนผ่าน setCount React ถึงจะรู้', 'ต้องโหลดหน้าใหม่', 'count เป็นคำต้องห้าม', 'ลืมใส่ CSS'], 0, 'React **ไม่ได้เฝ้าดูตัวแปร** มันรู้ก็ต่อเมื่อเราเรียก set\nเรียก setCount แล้วมันจะวาดชิ้นนั้นใหม่'),
    q('q3', 'การ์ดสินค้าได้ชื่อและราคามาจากหน้าแม่ ค่าพวกนี้คืออะไร?', ['state', 'props', 'key', 'event'], 1, 'ค่าที่**ส่งเข้ามาจากข้างนอก**คือ props การ์ดเอาไปโชว์อย่างเดียว ห้ามแก้\nค่าที่ชิ้นนั้นจำเองและเปลี่ยนได้ ถึงเป็น state'),
    q('q4', 'ทำไมต้องใส่ key ตอนใช้ map?', ['ให้ตัวหนังสือหนา', 'กันคนขโมยโค้ด', 'ให้โหลดเร็วขึ้นสองเท่า', 'ให้ React จำได้ว่าใบไหนเป็นใบไหน'], 3, 'พอลบใบกลาง React ต้องรู้ว่า**ใบไหนหายไป**\nไม่มี key มันเดาจากลำดับ ข้อมูลอาจไปโผล่ผิดใบ'),
    q('q5', 'หน้าเว็บมีแค่ข้อความกับรูป ไม่มีอะไรเปลี่ยนเลย ควรใช้ React ไหม?', ['ต้องใช้ ทุกเว็บต้องมี', 'ไม่จำเป็น HTML กับ CSS พอ', 'ใช้ เพราะรูปจะชัดขึ้น', 'ใช้ ถ้ามีเกินสองหน้า'], 1, 'React เก่งเรื่อง**ค่าที่เปลี่ยนแล้วกระทบหลายที่**\nไม่มีอะไรเปลี่ยน ก็ไม่ต้องแบกเครื่องมือเพิ่ม'),
  ],
  deepDives: [
    { titleTh: 'เริ่มโปรเจกต์ React จริงยังไง', bodyTh: [
      '**งานจริงไม่แปลง JSX ใน browser แต่แปลงไว้ก่อนด้วยเครื่องมือชื่อ Vite**',
      '- npm create vite@latest my-app -- --template react',
      '- cd my-app แล้ว npm install',
      '- npm run dev แล้วเปิดที่อยู่ที่มันบอก',
      '- แก้ไฟล์ src/App.jsx แล้วกดบันทึก หน้าเว็บเปลี่ยนเอง',
      'แอปที่คุณกำลังใช้เรียนอยู่นี้ ก็เขียนด้วย React กับ Vite',
    ].join('\n') },
    { titleTh: 'React เป็น framework หรือ library', bodyTh: [
      '**React เรียกตัวเองว่า library คือชุดเครื่องมือ ไม่ใช่โครงทั้งบ้าน**',
      '- มันดูแลแค่เรื่องวาดหน้าจอ',
      '- เรื่องเปลี่ยนหน้า หรือโหลดข้อมูล ต้องหา package มาเพิ่มเอง',
      '- คนเลยใช้คู่กับ framework ที่ครอบอีกชั้น เช่น Next.js',
    ].join('\n') },
  ],
}
