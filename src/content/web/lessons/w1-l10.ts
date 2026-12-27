import type { Lesson } from '../../types'
import clip from '../../clips/w1-l10.json'
import { pre, q } from '../q'

// Vue แจ้งชื่อค่าที่สะกดผิดทาง console.warn จึงส่งต่อเข้าช่อง Console ให้ผู้เรียนเห็น
const wrap = `<style>body{font:17px sans-serif;margin:14px}button,input{font:inherit;padding:6px 12px}</style>
<script>console.warn=(m)=>console.error(m)</script>
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.26/dist/vue.global.js"></script>
{{code}}`

export const lesson: Lesson = {
  id: 'w1-l10', part: 1, order: 10, status: 'ready',
  titleTh: 'Vue',
  analogyTh: 'ป้ายเมนูที่มีช่องว่างให้เติมราคา ราคาเปลี่ยน ป้ายก็เปลี่ยน',
  ciscoModules: [],
  requires: [
    { lesson: 'w0-l2', useTh: 'tag กับ attribute เพราะคำสั่งของ Vue เขียนเป็น attribute' },
    { lesson: 'w1-l9', useTh: 'ความคิดเรื่อง state คือเปลี่ยนค่าที่เดียว จอเปลี่ยนตาม Vue คิดเหมือนกัน' },
  ],
  precheck: [
    pre('w1-l9', 'c1', 'state คืออะไร?', ['ค่าที่ชิ้นส่วนจำไว้และเปลี่ยนได้', 'ชื่อไฟล์', 'สีของการ์ด'], 0, 'พอ state เปลี่ยน **จอวาดใหม่เอง**\nใน Vue ค่าพวกนี้อยู่ใน data'),
    pre('w1-l9', 'c2', 'ใน React เราวาดรายการจาก array ด้วยอะไร?', ['if', 'fetch', 'map'], 2, 'React ใช้ **map** ซึ่งเป็น JavaScript\nVue ใช้ v-for เขียนไว้ใน tag เลย'),
  ],
  videos: [
    { youtubeId: 'AjtTYArQAMQ', durationSec: 1897, titleTh: 'เรียนรู้พื้นฐาน VueJS 3 | The Progressive JavaScript Framework', channel: 'MilerDev',
      noteTh: [
        '**ข้ามช่วงติดตั้งไปก่อน เริ่มดูที่นาทีที่ 6:07**',
        '- นาทีที่ 6:07 ทำซ้ำตามรายการ',
        '- นาทีที่ 8:44 เลือกโชว์ตามเงื่อนไข',
        '- นาทีที่ 10:58 รับค่าจากช่องกรอก',
        '- นาทีที่ 16:13 รับการกดปุ่ม',
      ].join('\n') },
  ],
  terms: ['vue', 'component', 'props', 'attribute', 'event', 'framework'],
  clip,
  lab: {
    kind: 'html',
    introTh: 'Vue ของจริงทำงานในหน้านี้ ห้องนี้ต้องต่ออินเทอร์เน็ต\nข้างบนคือ HTML ข้างล่างคือ data ที่มีค่าเตรียมไว้ให้ครบแล้ว\nแก้เฉพาะ HTML ใน div ที่ id="app" ก็พอ',
    codeTh: 'โค้ด HTML และ Vue',
    wrap,
    start: `<div id="app">
  <h2>ชื่อร้าน</h2>
</div>

<script>
Vue.createApp({
  data() {
    return {
      shop: 'ครัวป้าแดง',
      menus: ['ข้าวผัด', 'ต้มยำ', 'ส้มตำ'],
      count: 0,
      name: '',
    }
  },
}).mount('#app')
</script>
`,
    goals: [
      { taskTh: 'ให้หัวข้อโชว์ชื่อร้านจาก data', hintTh: 'แก้เป็น <h2>{{ shop }}</h2>', doneTh: 'ปีกกาคู่คือ**ช่องเติมค่า**\nลองเปลี่ยนชื่อร้านใน data ดู หัวข้อเปลี่ยนตาม',
        check: "await until(()=>/\\{\\{\\s*shop\\s*\\}\\}/.test(code)&&window.Vue&&$('#app h2').textContent.includes('ครัวป้าแดง'))" },
      { taskTh: 'วาดเมนูทั้งหมดเป็นรายการ ด้วย v-for', hintTh: 'พิมพ์ใต้ h2\n<ul>\n  <li v-for="m in menus">{{ m }}</li>\n</ul>', doneTh: 'เขียน li **บรรทัดเดียว** ได้สามแถว\nเติมเมนูใน data แถวก็เพิ่มเอง',
        check: "await until(()=>/v-for/.test(code)&&$$('#app li').length===3&&$('#app').textContent.includes('ส้มตำ'))" },
      { taskTh: 'เพิ่มปุ่มที่กดแล้ว count เพิ่มหนึ่ง และโชว์จำนวน', hintTh: 'พิมพ์ใต้รายการ\n<button @click="count++">เพิ่ม</button>\n<p>{{ count }} จาน</p>', doneTh: 'count++ แปลว่า**บวกเพิ่มหนึ่ง**\nค่าใน data เปลี่ยน ทุกที่ที่ใช้ค่านี้เปลี่ยนพร้อมกัน',
        check: "await (async()=>{const b=await until(()=>/@click/.test(code)&&$('#app button'));if(!b)return false;const t=$('#app').textContent;b.click();await wait(80);return $('#app').textContent!==t})()" },
      { taskTh: 'ครบ 3 จาน ให้ขึ้นคำว่า ส่งฟรี', hintTh: 'พิมพ์ใต้จำนวน\n<b v-if="count >= 3">ส่งฟรี</b>', doneTh: 'ยังไม่ครบ tag นี้**ไม่อยู่ในหน้าเลย** ไม่ใช่แค่ซ่อน\nเปิดแท็บ Elements ดูจะไม่เจอ',
        check: "await (async()=>{const b=await until(()=>$('#app button'));if(!b||$('#app').textContent.includes('ส่งฟรี'))return false;for(let i=0;i<3;i++){b.click();await wait(50)}return $('#app').textContent.includes('ส่งฟรี')})()" },
      { taskTh: 'เพิ่มช่องกรอกชื่อ พิมพ์แล้วขึ้นคำทักทายตามทันที', hintTh: 'พิมพ์ต่อใน div\n<input v-model="name">\n<p>สวัสดี {{ name }}</p>', doneTh: 'เทียบกับบท DOM ที่ต้องหยิบช่อง รอฟัง แล้วแก้ป้าย\n**v-model ทำให้ครบในคำเดียว**',
        check: "await (async()=>{const i=await until(()=>/v-model/.test(code)&&$('#app input'));if(!i)return false;type(i,'บีม');await wait(80);return $('#app').textContent.includes('บีม')})()" },
    ],
  },
  quiz: [
    q('q1', 'ใน Vue อยากโชว์ค่า price ในหน้า เขียนยังไง?', ['<p>price</p>', '<p>{{ price }}</p>', '<p>#price</p>', '<p>.price</p>'], 1, '**ปีกกาคู่**บอกว่าตรงนี้ให้เติมค่า\nถ้าไม่ใส่ จะได้คำว่า price ตรง ๆ'),
    q('q2', '<li v-for="r in repairs"> มีข้อมูล 20 ใบ จะได้กี่ li?', ['1', '2', 'ขึ้นกับขนาดจอ', '20'], 3, 'v-for ทำซ้ำ**ทั้ง tag** ตามจำนวนข้อมูล\nงานจริงใส่ :key="r.id" ด้วย ให้ Vue จำได้ว่าใบไหน'),
    q('q3', 'อยากให้ป้าย งานด่วน ขึ้นเฉพาะใบที่ด่วน ใช้อะไร?', ['v-if', 'v-for', 'v-model', '@click'], 0, '**v-if** ตามด้วยเงื่อนไข จริงถึงโชว์\nมี v-else ให้ใช้คู่กันด้วย'),
    q('q4', 'v-model ต่างจาก {{ }} ยังไง?', ['เหมือนกัน', 'v-model ใช้กับหัวข้อ', 'v-model ผูกสองทาง พิมพ์ในช่องแล้วค่าใน data เปลี่ยนด้วย', 'v-model เร็วกว่า'], 2, 'ปีกกาคู่ส่งค่าไปหน้าจอ**ทางเดียว**\nv-model ส่งกลับด้วย เลยใช้กับช่องกรอก'),
  ],
  deepDives: [
    { titleTh: 'โค้ด Vue ที่เจอในงานจริงหน้าตาไม่เหมือนนี้', bodyTh: [
      '**มีวิธีเขียนสองแบบ หลักการเดียวกัน**',
      '- แบบในบทนี้ชื่อ Options API มี data() เก็บค่า อ่านง่ายสำหรับเริ่มต้น',
      '- แบบใหม่ชื่อ Composition API เขียน const count = ref(0) แทน',
      '- ไฟล์งานจริงลงท้ายด้วย .vue ข้างในแบ่งเป็น template, script และ style',
      'ส่วนใน HTML เช่น v-for กับ v-if เขียนเหมือนกันทั้งสองแบบ',
    ].join('\n') },
  ],
}
