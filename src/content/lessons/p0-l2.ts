import type { Device, Lesson } from '../types'
import clip from '../clips/p0-l2.json'

// ห้องทดลอง (เวที 800x480): หมู่บ้านเอ ซ้าย / หมู่บ้านบี ขวา / Router ตรงกลางล่าง
const pc = (id: string, label: string, x: number, ip: string, gateway: string, mac: string): Device => ({
  id, kind: 'pc', label, x, y: 90, gateway, ifaces: [{ name: 'eth0', ip, prefix: 24, mac }],
})
const labDevices: Device[] = [
  pc('pc1', 'คอม 1', 100, '192.168.1.10', '192.168.1.1', '02:00:00:aa:01:00'),
  pc('pc2', 'คอม 2', 300, '192.168.1.11', '192.168.1.1', '02:00:00:aa:02:00'),
  { id: 'swA', kind: 'switch', label: 'Switch หมู่บ้านเอ', x: 200, y: 250, ifaces: [{ name: 'p1', mac: '02:00:00:aa:03:01' }] },
  {
    id: 'router', kind: 'router', label: 'Router', x: 400, y: 380,
    ifaces: [
      { name: 'g0/0', ip: '192.168.1.1', prefix: 24, mac: '02:00:00:aa:04:00' },
      { name: 'g0/1', ip: '192.168.2.1', prefix: 24, mac: '02:00:00:aa:04:01' },
    ],
  },
  { id: 'swB', kind: 'switch', label: 'Switch หมู่บ้านบี', x: 600, y: 250, ifaces: [{ name: 'p1', mac: '02:00:00:aa:05:01' }, { name: 'p2', mac: '02:00:00:aa:05:02' }] },
  pc('pc3', 'คอม 3', 500, '192.168.2.10', '192.168.2.1', '02:00:00:aa:06:00'),
  pc('pc4', 'คอม 4', 700, '192.168.2.11', '192.168.2.1', '02:00:00:aa:07:00'),
]

export const lesson: Lesson = {
  id: 'p0-l2',
  part: 0,
  order: 2,
  status: 'ready',
  titleTh: 'อุปกรณ์มีอะไรบ้าง',
  analogyTh: 'คอม สาย Switch Router = บ้าน ถนน ไปรษณีย์ในหมู่บ้าน ไปรษณีย์กลาง',
  ciscoModules: ['ITN 1', 'ITN 11'],
  requires: [{ lesson: 'p0-l1', useTh: 'network คือเครื่องที่ต่อถึงกันจนส่งข้อมูลหากันได้ บทนี้ดูว่าต่อกันด้วยอุปกรณ์อะไรบ้าง' }],
  precheck: [
    {
      id: 'c1',
      layer: 'th',
      reviewLesson: 'p0-l1',
      prompt: 'บ้านสองหลังอยู่ห่างกัน อยากส่งของถึงกัน ต้องมีอะไรก่อน?',
      choices: [
        { id: 'a', text: 'ต้องมีถนนต่อถึงกันก่อน รถถึงจะวิ่งไปส่งได้' },
        { id: 'b', text: 'ไม่ต้องมีอะไร ของไปถึงเอง' },
        { id: 'c', text: 'แค่เขียนชื่อบ้านให้ตัวใหญ่ ๆ' },
      ],
      correct: ['a'],
      explainTh: 'ไม่มีถนน รถก็ไปส่งไม่ได้ คอมก็เหมือนกัน ต้องมี**สายหรือไวไฟ**ต่อกันก่อน\nบทนี้มาดูกันว่าระหว่างทางมีอุปกรณ์อะไรบ้าง',
    },
    {
      id: 'c2',
      layer: 'th',
      reviewLesson: 'p0-l1',
      prompt: 'คอมกับโน้ตบุ๊กในบ้านเราต่อไวไฟวงเดียวกัน แบบนี้เรียกว่าอะไร?',
      choices: [
        { id: 'a', text: 'LAN เพราะอยู่ในที่เดียว ใกล้กัน' },
        { id: 'b', text: 'WAN เพราะไม่ได้ใช้สาย' },
        { id: 'c', text: 'ยังไม่ใช่ network เพราะไม่มีสาย' },
      ],
      correct: ['a'],
      explainTh: '**LAN คือ network ในที่เดียว** เช่น ในบ้านหรือออฟฟิศ\nต่อด้วยไวไฟก็นับ ไม่จำเป็นต้องมีสาย ให้ดูที่ระยะทาง',
    },
  ],
  videos: [
    { youtubeId: 'WunDlV89wpQ', durationSec: 2991, titleTh: 'Basic Network ตอนที่ 3 ทำความรู้จักกับ Router', channel: '9hua Training' },
    { youtubeId: 'q0t7Wtux-VM', titleTh: 'Basic Network ตอนที่ 5 ทำความรู้จักกับ Switch', channel: '9hua Training' },
  ],
  terms: ['end-device', 'cable', 'switch', 'router', 'gateway', 'ip-address', 'network', 'lan', 'internet'],

  clip,

  lab: {
    kind: 'network',
    introTh: 'หมู่บ้านเออยู่ซ้าย คอม 1 กับคอม 2 ยังไม่ได้เสียบสาย ส่วนหมู่บ้านบีอยู่ขวา เสียบสายครบแล้ว Router อยู่ตรงกลาง ตอนนี้ต่อกับหมู่บ้านเอฝั่งเดียว\n'
      + 'ไม่ต้องพิมพ์อะไรเลย IP address (เลขที่อยู่ของเครื่อง) ตั้งไว้ให้แล้ว คอมจด Gateway ไว้ให้ด้วย คือประตูออกหมู่บ้าน\n'
      + 'วิธีต่อสาย: กดปุ่ม 🔌 ต่อสาย แล้วกดสองเครื่องที่อยากต่อเข้าหากัน มี 3 เป้าหมาย ทำทีละข้อ',
    start: {
      devices: labDevices,
      links: [
        { a: { device: 'router', iface: 'g0/0' }, b: { device: 'swA', iface: 'p1' } },
        { a: { device: 'pc3', iface: 'eth0' }, b: { device: 'swB', iface: 'p1' } },
        { a: { device: 'pc4', iface: 'eth0' }, b: { device: 'swB', iface: 'p2' } },
      ],
    },
    palette: [],
    goals: [
      {
        type: 'deliver',
        from: 'pc1',
        toIp: '192.168.1.11',
        taskTh: 'ต่อคอม 1 กับคอม 2 เข้า Switch หมู่บ้านเอ แล้วส่งของจากคอม 1 ไปคอม 2',
        hintTh: 'กด 🔌 ต่อสาย แล้วกดคอม 1 ตามด้วย Switch หมู่บ้านเอ จากนั้นทำแบบเดียวกันกับคอม 2 แล้วกด ส่งข้อมูล อย่าต่อคอม 1 ตรงไปคอม 2 นะ คอมมีช่องเสียบสายช่องเดียว ถ้าต่อตรง ช่องจะเต็ม แล้วไปหา Router ไม่ได้',
      },
      {
        type: 'fail',
        from: 'pc1',
        toIp: '192.168.2.10',
        reasonIncludes: 'มีช่องสำหรับหมู่บ้านของ 192.168.2.10 แล้ว แต่ช่องนั้นยังไม่มีสายต่อไปถึง คอม 3',
        taskTh: 'ลองส่งไปคอม 3 ที่หมู่บ้านบี ยังไม่ต้องต่อสายเพิ่ม ดูว่าของไปติดตรงไหน',
        hintTh: 'กด ส่งข้อมูล ได้เลย ของจะไปถึง Router แล้วติดอยู่ตรงนั้น เพราะ Router ยังไม่มีสายไปหมู่บ้านบี ถ้ายังไม่ผ่าน เช็กสองอย่าง ข้อแรก คอม 1 ต้องเสียบเข้า Switch หมู่บ้านเอ ไม่ใช่ต่อตรงกับคอม 2 ข้อสอง ถ้าเผลอต่อ Router เข้าหมู่บ้านบีไปแล้ว ให้กดสายเส้นนั้น แล้วกด ถอดสาย',
      },
      {
        type: 'deliver',
        from: 'pc1',
        toIp: '192.168.2.10',
        taskTh: 'ต่อสายให้ Router ไปถึงหมู่บ้านบี แล้วส่งของจากคอม 1 ไปคอม 3 ให้ถึง',
        hintTh: 'ขาดถนนอีกเส้นเดียว ต่อสายจาก Router ไป Switch หมู่บ้านบี แล้วกด ส่งข้อมูล อีกที Router จะรับของจากหมู่บ้านเอ แล้วส่งต่อไปหมู่บ้านบีให้',
      },
    ],
  },

  quiz: [
    {
      id: 'q1',
      layer: 'th',
      prompt: 'ออฟฟิศมีคอม 10 เครื่องใน network เดียวกัน (หมู่บ้านเดียวกัน) อยากส่งไฟล์หากัน ต้องใช้อะไรเป็นตัวกลาง?',
      choices: [
        { id: 'a', text: 'Switch เพราะส่งของในหมู่บ้านเดียวกันได้เลย' },
        { id: 'b', text: 'Router เพราะส่งอะไรก็ต้องผ่าน Router ทุกครั้ง' },
        { id: 'c', text: 'ไม่ต้องมี ต่อสายจากคอมไปคอมเรียงเป็นแถวก็พอ' },
        { id: 'd', text: 'เซิร์ฟเวอร์ เพราะเซิร์ฟเวอร์เป็นคนส่งของให้ทุกเครื่อง' },
      ],
      correct: ['a'],
      explainTh: 'ถามตัวเองก่อนว่า ของไป**ในหมู่บ้านเดียวกัน** หรือข้ามหมู่บ้าน?\n- หมู่บ้านเดียวกัน ใช้ Switch\n- ข้ามหมู่บ้าน ใช้ Router\nส่วนการต่อเรียงเป็นแถว ทำจริงไม่ได้ เพราะคอมส่วนมากมีช่องเสียบสายช่องเดียว',
    },
    {
      id: 'q2',
      layer: 'th',
      prompt: 'คอม 1 อยู่หมู่บ้านเอ จะส่งของไปคอม 3 ที่หมู่บ้านบี แต่ไม่มี Router เลย จะเกิดอะไรขึ้น?',
      choices: [
        { id: 'a', text: 'ส่งไม่ถึง เพราะ Switch ส่งของข้ามหมู่บ้านเองไม่ได้' },
        { id: 'b', text: 'ส่งถึง เพราะ Switch ส่งไปได้ทุกหมู่บ้าน' },
        { id: 'c', text: 'ส่งถึง แต่ช้าลงนิดหน่อย' },
        { id: 'd', text: 'ส่งไม่ถึง แถมคอม 1 ส่งหาคอม 2 ในหมู่บ้านเอไม่ได้ด้วย' },
      ],
      correct: ['a'],
      explainTh: '**Switch ดูแลแค่หมู่บ้านตัวเอง** จะไปหมู่บ้านอื่นต้องมี Router ส่งต่อให้\nแต่ส่งกันในหมู่บ้านเดียวกันยังได้ปกตินะ เพราะใช้แค่ Switch',
    },
    {
      id: 'q3',
      layer: 'th',
      prompt: 'ทำไมเสียบคอมทุกเครื่องเข้า Switch ถึงดีกว่าต่อคอมเรียงกันเป็นแถว?',
      choices: [
        { id: 'a', text: 'ทุกเครื่องมีสายของตัวเอง เส้นไหนขาดก็หลุดแค่เครื่องนั้น' },
        { id: 'b', text: 'Switch ทำให้คอมเปิดเครื่องเร็วขึ้น' },
        { id: 'c', text: 'ต่อ Switch แล้วไม่ต้องใช้สายอีกเลย' },
        { id: 'd', text: 'Switch ส่งข้ามหมู่บ้านได้ ไม่ต้องมี Router' },
      ],
      correct: ['a'],
      explainTh: 'นึกถึงถนนในหมู่บ้าน\n- ต่อเรียงเป็นแถว: ถนนขาดช่วงเดียว สองฝั่งไปหากันไม่ได้เลย\n- ทุกบ้านมีถนนไปไปรษณีย์ของตัวเอง: เส้นไหนขาด ก็เดือดร้อนแค่**บ้านหลังนั้น**',
    },
    {
      id: 'q4',
      layer: 'th',
      prompt: 'Router เสีย แต่ Switch หมู่บ้านเอยังดีอยู่ คอม 1 กับคอม 2 ในหมู่บ้านเอยังส่งของหากันได้ไหม?',
      choices: [
        { id: 'a', text: 'ได้ เพราะอยู่หมู่บ้านเดียวกัน ใช้แค่ Switch' },
        { id: 'b', text: 'ไม่ได้ เพราะส่งอะไรก็ต้องผ่าน Router' },
        { id: 'c', text: 'ไม่ได้ เพราะ Router เสียแล้วสายทุกเส้นจะเสียตาม' },
        { id: 'd', text: 'ได้ แต่ต้องย้ายคอมไปหมู่บ้านบีก่อน' },
      ],
      correct: ['a'],
      explainTh: 'Router ใช้ตอน**ส่งข้ามหมู่บ้าน**เท่านั้น\nส่งกันในหมู่บ้านเดียวกันผ่านแค่ Switch เลยไม่เกี่ยวกัน ที่ทำไม่ได้คือส่งของออกนอกหมู่บ้าน',
    },
    {
      id: 'q5',
      layer: 'en',
      prompt: 'Which network device is used to forward data between different networks?',
      promptTh: 'อุปกรณ์ตัวไหนใช้ส่งข้อมูลต่อระหว่าง network ที่ต่างกัน (ข้ามหมู่บ้าน)',
      keywords: ['between different networks'],
      choices: [
        { id: 'a', text: 'Router', textTh: 'Router (เราเตอร์)' },
        { id: 'b', text: 'Switch', textTh: 'Switch (สวิตช์)' },
        { id: 'c', text: 'Laptop', textTh: 'โน้ตบุ๊ก' },
        { id: 'd', text: 'Server', textTh: 'เซิร์ฟเวอร์' },
      ],
      correct: ['a'],
      explainTh: 'คำสำคัญคือ **between different networks** แปลว่า ข้ามไปคนละ network\n- ข้ามหมู่บ้าน ใช้ Router\n- ในหมู่บ้านเดียวกัน ใช้ Switch\nส่วนโน้ตบุ๊กกับเซิร์ฟเวอร์เป็นแค่คนส่งกับคนรับ',
    },
    {
      id: 'q6',
      layer: 'en',
      prompt: 'Which two devices are end devices? (Choose two.)',
      promptTh: 'อุปกรณ์ 2 ตัวไหนเป็น end device (เลือก 2 ข้อ)',
      keywords: ['two', 'end devices'],
      choices: [
        { id: 'a', text: 'Laptop', textTh: 'โน้ตบุ๊ก' },
        { id: 'b', text: 'Server', textTh: 'เซิร์ฟเวอร์' },
        { id: 'c', text: 'Switch', textTh: 'Switch (สวิตช์)' },
        { id: 'd', text: 'Router', textTh: 'Router (เราเตอร์)' },
      ],
      correct: ['a', 'b'],
      explainTh: '**End device** คือเครื่องที่เป็นคนส่งหรือคนรับข้อมูล เหมือนบ้านแต่ละหลัง\nSwitch กับ Router แค่ช่วยส่งต่อ เหมือนไปรษณีย์ เลยไม่นับ',
    },
    {
      id: 'q7',
      layer: 'en',
      prompt: 'What is the purpose of the default gateway on a PC?',
      promptTh: 'Default gateway ที่ตั้งไว้ในคอมมีไว้ทำอะไร',
      keywords: ['default gateway'],
      choices: [
        { id: 'a', text: 'It is the router address that the PC uses to send data to other networks.', textTh: 'เป็นที่อยู่ของ Router ที่คอมใช้ส่งข้อมูลออกไป network อื่น' },
        { id: 'b', text: 'It is needed for every message to a PC in the same LAN.', textTh: 'ต้องใช้ทุกครั้งที่ส่งหาคอมใน LAN เดียวกัน' },
        { id: 'c', text: 'It is the cable that connects the PC to the switch.', textTh: 'เป็นสายที่ต่อคอมเข้ากับ Switch' },
        { id: 'd', text: 'It stores web pages for the PC.', textTh: 'ใช้เก็บหน้าเว็บให้คอม' },
      ],
      correct: ['a'],
      explainTh: '**Gateway คือประตูออกหมู่บ้าน** ก็คือ Router ฝั่งหมู่บ้านเรานั่นเอง\nจะไปหมู่บ้านอื่น ต้องผ่านประตูนี้ก่อน แต่ส่งในหมู่บ้านเดียวกันไม่ต้องผ่าน',
    },
  ],
}
