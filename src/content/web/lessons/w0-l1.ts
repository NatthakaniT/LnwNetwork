import type { Actor, Lesson, SceneAction } from '../../types'

// ฉากแบบ v2: ทุกอย่างซ่อนไว้ก่อน แต่ละฉากโชว์ของที่ตัวเองใช้ใน setup (เวทีเริ่มใหม่ทุกฉาก)
const h = (a: Actor): Actor => ({ ...a, hidden: true })
const show = (...ids: string[]): SceneAction[] => ids.map((actor) => ({ type: 'show', actor }))
const glow = (actor: string): SceneAction => ({ type: 'glow', actor })

const ABOVE = { dx: 0, dy: -110 }
const pair = ['me', 'shop', 'wire']

const actors: Actor[] = [
  // ฉาก 1: ร้านอาหารตามสั่ง
  h({ id: 'tTitle', kind: 'label', x: 480, y: 70, label: '🍜 เปิดเว็บ = สั่งอาหารที่ร้านตามสั่ง' }),
  h({ id: 'cust', kind: 'person', x: 260, y: 250, label: 'ลูกค้า' }),
  h({ id: 'kitchen', kind: 'house', x: 700, y: 250, label: 'ร้านอาหาร' }),
  h({ id: 'tLbl', kind: 'label', x: 480, y: 450, label: 'ลูกค้าสั่ง → ร้านทำ → ร้านส่งจานกลับ' }),

  // ฉาก 2-4: client, server, request, response
  h({ id: 'me', kind: 'laptop', x: 180, y: 230, label: 'Browser\nฝั่งเรา (client)' }),
  h({ id: 'shop', kind: 'server', x: 780, y: 230, label: 'Server\nเครื่องของเว็บ' }),
  h({ id: 'wire', kind: 'cable', x: 180, y: 230, to: 'shop' }),
  h({ id: 'roles', kind: 'label', x: 480, y: 440, label: 'Browser = ลูกค้า · Server = ร้านที่เปิดรอออเดอร์' }),
  h({ id: 'req', kind: 'card', x: 180, y: 120, lines: ['🧾 Request', 'GET /menu'], tone: 'bcast' }),
  h({ id: 'reqLbl', kind: 'label', x: 480, y: 440, label: 'Request = ใบสั่ง บอกว่าอยากได้อะไร' }),
  h({ id: 'res', kind: 'card', x: 780, y: 120, lines: ['🍜 Response', '200 OK + หน้าเว็บ'], tone: 'reply' }),
  h({ id: 'status', kind: 'table', x: 480, y: 420, titleTh: 'เลขสถานะที่เจอบ่อย', columns: ['เลข', 'แปลว่า'], rows: [] }),

  // ฉาก 5: frontend
  h({ id: 'fe', kind: 'card', x: 480, y: 110, lines: ['🪟 Frontend', 'หน้าร้าน ส่วนที่ผู้ใช้เห็นและกดได้'] }),
  h({ id: 'html', kind: 'card', x: 200, y: 290, lines: ['HTML', 'โครง: หัวข้อ ตาราง ฟอร์ม'] }),
  h({ id: 'css', kind: 'card', x: 480, y: 290, lines: ['CSS', 'หน้าตา: สี ขนาด ระยะ'] }),
  h({ id: 'js', kind: 'card', x: 760, y: 290, lines: ['JavaScript', 'กดแล้วมีอะไรเกิดขึ้น'] }),
  h({ id: 'feLbl', kind: 'label', x: 480, y: 460, label: 'ทำงานในเบราว์เซอร์ของผู้ใช้' }),

  // ฉาก 6: backend + database
  h({ id: 'be', kind: 'card', x: 300, y: 200, lines: ['🍳 Backend', 'ครัวหลังร้าน ผู้ใช้มองไม่เห็น'] }),
  h({ id: 'db', kind: 'card', x: 700, y: 200, lines: ['🗄️ Database', 'ห้องเก็บของ เก็บข้อมูลเป็นตาราง'] }),
  h({ id: 'beLbl', kind: 'label', x: 480, y: 400, label: 'รับคำขอ → ตรวจ → หยิบหรือบันทึกข้อมูล → ตอบกลับ' }),

  // ฉาก 7: API
  h({ id: 'aFe', kind: 'card', x: 170, y: 220, lines: ['🪟 Frontend', 'หน้าร้าน'] }),
  h({ id: 'aApi', kind: 'card', x: 480, y: 220, lines: ['🔁 API', 'ช่องส่งออเดอร์'] }),
  h({ id: 'aBe', kind: 'card', x: 790, y: 220, lines: ['🍳 Backend', 'ครัว'] }),
  h({ id: 'json', kind: 'card', x: 480, y: 400, lines: ['ข้อมูลที่ส่งกันมักเป็น JSON', '{ "menu": "กะเพรา", "qty": 2 }'] }),

  // ฉาก 8: งานจริงในบริษัท
  h({ id: 'j1', kind: 'card', x: 160, y: 220, lines: ['1. ฟอร์มแจ้งซ่อม', 'Frontend'] }),
  h({ id: 'j2', kind: 'card', x: 480, y: 220, lines: ['2. ส่งผ่าน API', 'Backend ตรวจข้อมูล'] }),
  h({ id: 'j3', kind: 'card', x: 800, y: 220, lines: ['3. บันทึกลงตาราง', 'Database'] }),
  h({ id: 'jLbl', kind: 'label', x: 480, y: 420, label: '🏭 ระบบในบริษัทเกือบทุกตัว ไหลแบบนี้' }),

  // ฉากสรุป
  h({ id: 'sum1', kind: 'label', x: 480, y: 80, label: 'Browser ส่ง Request → Server ตอบ Response' }),
  h({ id: 'sum2', kind: 'label', x: 480, y: 170, label: 'Frontend = หน้าร้าน (HTML, CSS, JavaScript)' }),
  h({ id: 'sum3', kind: 'label', x: 480, y: 260, label: 'Backend = ครัว · Database = ห้องเก็บของ' }),
  h({ id: 'sum4', kind: 'label', x: 480, y: 350, label: 'API = ช่องส่งออเดอร์ระหว่างหน้าร้านกับครัว' }),
  h({ id: 'sum5', kind: 'label', x: 480, y: 440, label: '200 สำเร็จ · 404 หาไม่เจอ · 500 ครัวพัง' }),
]

export const lesson: Lesson = {
  id: 'w0-l1',
  part: 0,
  order: 1,
  status: 'ready',
  titleTh: 'เว็บทำงานยังไง',
  analogyTh: 'ร้านอาหารตามสั่ง',
  ciscoModules: [],
  videos: [
    { youtubeId: 'LSzYxSiZxNs', durationSec: 1039, titleTh: 'Introduction to Web dev (แนะนำโลกของการพัฒนาเว็บ) | Web Development 101 EP.1', channel: 'mikelopster',
      noteTh: [
        '**ดูภาพใหญ่ก่อน ว่าเว็บหนึ่งเว็บแบ่งเป็นส่วนไหนบ้าง**',
        '- 🪟 นาทีที่ 4:49 แยกให้เห็น frontend กับ backend ตรงนี้สำคัญสุด',
        '- 🔁 นาทีที่ 10:12 เล่าไอเดียของ API ดูคู่กับฉากช่องส่งออเดอร์',
        '> 🎧 ถ้าได้ยินเสียงภาษาอังกฤษ แปลว่า YouTube พากย์ให้อัตโนมัติ กด ⚙️ → Audio track → เลือกเสียงไทยต้นฉบับ',
      ].join('\n') },
    { youtubeId: 'xbGMS3LSr88', durationSec: 203, titleTh: 'มาทำความรู้จัก HTTP Request แบบไว ๆ ! - สาระเดฟใน 3 นาที', channel: 'BorntoDev',
      noteTh: [
        '**คลิปเสริมสั้น ๆ ซูมเข้าไปดูว่าใบสั่ง (request) หน้าตาจริงเป็นยังไง**',
        '- 🧾 บรรทัดแรกบอกว่าขออะไร ที่เหลือเป็นรายละเอียดของคนสั่ง',
        '> 💡 ยังไม่ต้องจำทุกบรรทัด แค่เห็นว่ามันเป็นข้อความธรรมดาก็พอ',
      ].join('\n') },
  ],
  terms: ['browser', 'server', 'http', 'frontend', 'backend', 'api', 'database'],
  deepDives: [
    {
      titleTh: 'พิมพ์ชื่อเว็บแล้ว เครื่องรู้ได้ยังไงว่าร้านอยู่ไหน',
      bodyTh: [
        '**สรุป: ถาม DNS ก่อน ได้ IP ของเซิร์ฟเวอร์ แล้วค่อยส่งใบสั่งไป**',
        '- 📖 ชื่ออย่าง google.com คนจำง่าย แต่เครื่องต้องใช้ IP',
        '- ☎️ เบราว์เซอร์ถาม DNS ว่าชื่อนี้คือ IP อะไร เหมือนเปิดสมุดหาเบอร์ร้าน',
        '- 🚚 ได้ IP แล้วจึงส่ง request ไปที่เซิร์ฟเวอร์ตัวนั้น',
        '> 🗺️ ถ้าเรียนคอร์ส CCNA มาแล้ว นี่คือเรื่อง DNS กับ IP ที่รู้จักแล้ว',
      ].join('\n'),
    },
    {
      titleTh: 'HTTP กับ HTTPS ต่างกันตรงไหน',
      bodyTh: [
        '**สรุป: HTTPS คือ HTTP ที่ใส่ซองปิดผนึก คนระหว่างทางอ่านไม่ได้**',
        '- 📮 HTTP ธรรมดาเหมือนส่งโปสการ์ด ใครถือผ่านมือก็อ่านได้',
        '- 🔒 HTTPS เข้ารหัสก่อนส่ง รหัสผ่านและข้อมูลส่วนตัวจึงไม่หลุดระหว่างทาง',
        '> 🏭 ระบบในบริษัทที่มีหน้า login ควรเป็น HTTPS เสมอ',
      ].join('\n'),
    },
  ],

  scenes: {
    style: 'v2',
    legend: false, // การ์ดในบทนี้เป็นป้ายอธิบาย ไม่ได้สอนสีของการส่งแบบบทเครือข่าย
    stage: { width: 960, height: 540 },
    actors,
    scenes: [
      {
        id: 's1', chipTh: 'ร้านตามสั่ง', lifeIcon: '🍜',
        lifeTh: '🍜 ไปร้านตามสั่ง **เราสั่ง ร้านทำ แล้วยกจานมาให้** เปิดเว็บก็เป็นแบบนี้ทุกครั้ง',
        narrationTh: [
          '**ลองนึกถึงร้านอาหารตามสั่ง**',
          '- 🙋 เราบอกว่าอยากกินอะไร',
          '- 🍳 ร้านทำให้',
          '- 🍜 แล้วยกจานมาส่ง',
          '> 💻 ทุกครั้งที่เปิดเว็บ ก็เกิดเรื่องแบบนี้ขึ้นเหมือนกัน',
        ].join('\n'),
        setup: show('tTitle'),
        actions: [...show('cust', 'kitchen'), ...show('tLbl')],
      },
      {
        id: 's2', chipTh: 'Client กับ Server', lifeIcon: '🏪',
        lifeTh: '🏪 ร้านเปิดรอลูกค้าทั้งวัน ลูกค้าเดินมาสั่งเมื่อไรก็ได้ **ร้าน = server · ลูกค้า = browser**',
        narrationTh: [
          '**ฝั่งเรา กับ ฝั่งร้าน**',
          '- 🙋 เบราว์เซอร์ในเครื่องเรา = ลูกค้า เรียกว่า ไคลเอนต์',
          '- 🏪 เซิร์ฟเวอร์ = ร้านที่เปิดรอออเดอร์ตลอดเวลา',
          '> 🔌 สองฝั่งคุยกันผ่านอินเทอร์เน็ต',
        ].join('\n'),
        setup: show(...pair),
        actions: [glow('me'), glow('shop'), ...show('roles')],
      },
      {
        id: 's3', chipTh: 'Request ใบสั่ง', lifeIcon: '🧾',
        lifeTh: '🧾 เขียนใบสั่งว่า **กะเพราไก่ ไข่ดาว หนึ่งจาน** ร้านถึงรู้ว่าต้องทำอะไร',
        narrationTh: [
          '**🧾 รีเควสต์ = ใบสั่ง**',
          '- ✍️ เบราว์เซอร์เขียนใบสั่งว่าอยากได้หน้าไหน',
          '- 🚚 ส่งไปที่เซิร์ฟเวอร์ ด้วยกติกาชื่อ เอชทีทีพี',
          '> 💡 กดลิงก์หนึ่งครั้ง ก็คือส่งใบสั่งหนึ่งใบ',
        ].join('\n'),
        setup: show(...pair, 'req'),
        actions: [
          { type: 'trail', path: ['me', 'shop'], tone: 'bcast' },
          { type: 'moveAlong', actor: 'req', path: ['me', 'shop'], msPerHop: 2500, offset: ABOVE },
          glow('shop'),
          ...show('reqLbl'),
        ],
      },
      {
        id: 's4', chipTh: 'Response จานอาหาร', lifeIcon: '🍽️',
        lifeTh: '🍽️ ร้านยกจานมา หรือบอกว่า **เมนูนี้ไม่มี** หรือ **วันนี้ครัวเสีย** ลูกค้าก็รู้ทันที',
        narrationTh: [
          '**🍜 เรสพอนส์ = ของที่ร้านส่งกลับ**',
          '- ✅ ได้หน้าเว็บกลับมา พร้อมเลขบอกผล',
          '- ❓ ถ้าหาหน้านั้นไม่เจอ ร้านก็บอกว่าไม่มี',
          '- 🔥 ถ้าครัวพัง ร้านก็บอกว่าฝั่งเซิร์ฟเวอร์มีปัญหา',
        ].join('\n'),
        setup: show(...pair, 'res', 'status'),
        actions: [
          { type: 'trail', path: ['shop', 'me'], tone: 'reply' },
          { type: 'moveAlong', actor: 'res', path: ['shop', 'me'], msPerHop: 2500, offset: ABOVE },
          { type: 'setRows', actor: 'status', rows: [['200', 'สำเร็จ ได้ของ']] },
          { type: 'setRows', actor: 'status', rows: [['200', 'สำเร็จ ได้ของ'], ['404', 'หาไม่เจอ ไม่มีเมนูนี้']] },
          { type: 'setRows', actor: 'status', rows: [['200', 'สำเร็จ ได้ของ'], ['404', 'หาไม่เจอ ไม่มีเมนูนี้'], ['500', 'ฝั่งเซิร์ฟเวอร์พัง ครัวเสีย']] },
        ],
      },
      {
        id: 's5', chipTh: 'Frontend หน้าร้าน', lifeIcon: '🪟',
        lifeTh: '🪟 หน้าร้านมี **ป้าย เมนู และโต๊ะ** ลูกค้าเห็นและจับได้ แต่ไม่เห็นว่าในครัวทำอะไร',
        narrationTh: [
          '**🪟 ฟรอนต์เอนด์ = หน้าร้าน**',
          '- 🧱 เอชทีเอ็มแอล เป็นโครง',
          '- 🎨 ซีเอสเอส แต่งหน้าตา',
          '- 👆 จาวาสคริปต์ ทำให้กดแล้วมีอะไรเกิดขึ้น',
          '> 💻 ทั้งหมดทำงานในเบราว์เซอร์ของผู้ใช้',
        ].join('\n'),
        setup: show('fe'),
        actions: [...show('html', 'css', 'js'), glow('js'), ...show('feLbl')],
      },
      {
        id: 's6', chipTh: 'Backend ครัว', lifeIcon: '🍳',
        lifeTh: '🍳 ในครัวมีคนเช็กออเดอร์ หยิบของจาก **ห้องเก็บของ** แล้วลงมือทำ ลูกค้าไม่ต้องเดินเข้าไปเอง',
        narrationTh: [
          '**🍳 แบ็กเอนด์ = ครัวหลังร้าน**',
          '- ✅ รับคำขอ แล้วตรวจว่าถูกต้องไหม',
          '- 🗄️ ไปหยิบหรือบันทึกข้อมูลในดาต้าเบส',
          '- 📤 แล้วตอบกลับไปที่หน้าร้าน',
          '> 🔐 ผู้ใช้ไม่ได้แตะดาต้าเบสตรง ๆ ต้องผ่านครัวเสมอ',
        ].join('\n'),
        setup: [],
        actions: [...show('be'), ...show('db'), glow('db'), ...show('beLbl')],
      },
      {
        id: 's7', chipTh: 'API ช่องส่งออเดอร์', lifeIcon: '🔁',
        lifeTh: '🔁 ร้านใหญ่มี **ช่องส่งออเดอร์** ระหว่างหน้าร้านกับครัว เขียนใบสั่งตามแบบฟอร์มเดียวกันทุกครั้ง',
        narrationTh: [
          '**🔁 เอพีไอ = ช่องส่งออเดอร์**',
          '- 🪟 หน้าร้านขอข้อมูลผ่านช่องนี้',
          '- 📋 ต้องเขียนตามแบบที่ตกลงกันไว้',
          '- 🍳 ครัวทำแล้วส่งข้อมูลกลับมาทางเดิม',
          '> 📦 ข้อมูลที่ส่งกันมักอยู่ในรูปแบบ เจสัน',
        ].join('\n'),
        setup: show('aFe', 'aBe'),
        actions: [...show('aApi'), glow('aApi'), ...show('json')],
      },
      {
        id: 's8', chipTh: 'งานจริงในบริษัท', lifeIcon: '🏭',
        lifeTh: '🏭 ช่างกรอกฟอร์ม **แจ้งเครื่องจักรเสีย** ข้อมูลวิ่งจากหน้าจอ ผ่าน API ไปเก็บลงตาราง',
        narrationTh: [
          '**🏭 ระบบในบริษัท ก็ไหลแบบเดียวกัน**',
          '- 📝 พนักงานกรอกฟอร์มแจ้งซ่อม คือฟรอนต์เอนด์',
          '- 🔁 ส่งผ่านเอพีไอ ให้แบ็กเอนด์ตรวจ',
          '- 🗄️ บันทึกลงตารางในดาต้าเบส',
          '> 💼 งานโปรแกรมเมอร์ คือทำให้ทางนี้ใช้ได้จริง',
        ].join('\n'),
        setup: [],
        actions: [...show('j1'), ...show('j2'), ...show('j3'), ...show('jLbl')],
      },
      {
        id: 's9', chipTh: 'สรุป', lifeIcon: '📝',
        lifeTh: '🍜 ร้านตามสั่ง: **ลูกค้า ใบสั่ง หน้าร้าน ครัว ห้องเก็บของ และช่องส่งออเดอร์**',
        narrationTh: [
          '**📝 สรุป**',
          '- 🧾 เบราว์เซอร์ส่งรีเควสต์ เซิร์ฟเวอร์ตอบเรสพอนส์',
          '- 🪟 ฟรอนต์เอนด์คือหน้าร้าน',
          '- 🍳 แบ็กเอนด์คือครัว ดาต้าเบสคือห้องเก็บของ',
          '- 🔁 เอพีไอคือช่องส่งออเดอร์',
        ].join('\n'),
        setup: [],
        actions: show('sum1', 'sum2', 'sum3', 'sum4', 'sum5'),
      },
    ],
  },

  lab: {
    kind: 'match',
    introTh: 'จับคู่ส่วนของเว็บทางซ้าย กับของในร้านตามสั่งทางขวา ให้ครบทั้งหกข้อ',
    items: [
      { id: 'cBrowser', textTh: 'Browser' },
      { id: 'cServer', textTh: 'Server' },
      { id: 'cRequest', textTh: 'Request' },
      { id: 'cFrontend', textTh: 'Frontend' },
      { id: 'cBackend', textTh: 'Backend' },
      { id: 'cDatabase', textTh: 'Database' },
      { id: 'rCustomer', textTh: 'ลูกค้าที่มาสั่งอาหาร' },
      { id: 'rShop', textTh: 'ร้านที่เปิดรอออเดอร์ตลอดเวลา' },
      { id: 'rOrder', textTh: 'ใบสั่งที่บอกว่าอยากได้อะไร' },
      { id: 'rFront', textTh: 'หน้าร้าน ป้ายกับเมนูที่ลูกค้าเห็น' },
      { id: 'rKitchen', textTh: 'ครัวหลังร้าน ตรวจออเดอร์แล้วลงมือทำ' },
      { id: 'rStore', textTh: 'ห้องเก็บของที่จัดไว้เป็นระเบียบ' },
    ],
    answer: { cBrowser: 'rCustomer', cServer: 'rShop', cRequest: 'rOrder', cFrontend: 'rFront', cBackend: 'rKitchen', cDatabase: 'rStore' },
    explainTh: [
      '**ถามตัวเองทีละคำ: ถ้าอยู่ในร้านตามสั่ง มันคืออะไร**',
      '- 🙋 ใครเป็นคนสั่ง',
      '- 🏪 ใครเปิดรอรับออเดอร์',
      '- 🧾 อะไรบอกว่าอยากได้อะไร',
      '- 🪟 ส่วนไหนลูกค้าเห็น',
      '- 🍳 ส่วนไหนลงมือทำแต่ลูกค้าไม่เห็น',
      '- 🗄️ ของถูกเก็บไว้ที่ไหน',
    ].join('\n'),
    rightTh: [
      'ถูกหมดเลย',
      '> 🍜 จำภาพร้านตามสั่งไว้ ทุกภาคต่อจากนี้จะลงรายละเอียดทีละส่วนของร้าน',
    ].join('\n'),
  },

  quiz: [
    {
      id: 'q1',
      layer: 'th',
      prompt: 'กดลิงก์แล้วหน้าเว็บขึ้นว่า 404 แปลว่าอะไร',
      choices: [
        { id: 'a', text: 'เซิร์ฟเวอร์ได้รับใบสั่งแล้ว แต่หาหน้าที่ขอไม่เจอ' },
        { id: 'b', text: 'เน็ตของเราหลุด ใบสั่งไปไม่ถึงเซิร์ฟเวอร์' },
        { id: 'c', text: 'เซิร์ฟเวอร์พัง ทำงานต่อไม่ได้' },
        { id: 'd', text: 'สำเร็จ ได้หน้าเว็บแล้ว' },
      ],
      correct: ['a'],
      explainTh: [
        '**404 = ร้านได้ใบสั่งแล้ว แต่ไม่มีเมนูนี้**',
        '- ✅ ใบสั่งไปถึงร้าน ร้านถึงตอบกลับมาได้',
        '- ❓ แค่หาหน้าที่ขอไม่เจอ เช่น ลิงก์พิมพ์ผิดหรือหน้าถูกลบ',
        '- 🔥 ถ้าครัวพังจะได้ 500 · ถ้าสำเร็จจะได้ 200',
        '> 📡 ถ้าเน็ตหลุดจริง จะไม่มีเลขจากร้านเลย เพราะใบสั่งไปไม่ถึง',
      ].join('\n'),
    },
    {
      id: 'q2',
      layer: 'th',
      prompt: 'ปุ่ม "บันทึก" บนหน้าฟอร์มแจ้งซ่อม ที่ผู้ใช้เห็นและกดได้ เป็นส่วนไหนของเว็บ',
      choices: [
        { id: 'a', text: 'Database' },
        { id: 'b', text: 'Backend' },
        { id: 'c', text: 'Frontend' },
        { id: 'd', text: 'Server' },
      ],
      correct: ['c'],
      explainTh: [
        '**ปุ่มที่ผู้ใช้เห็นและกดได้ อยู่หน้าร้าน = Frontend**',
        '- 🪟 Frontend ทำงานในเบราว์เซอร์ของผู้ใช้',
        '- 🍳 พอกดแล้ว ข้อมูลถึงจะวิ่งไปให้ Backend ตรวจ',
        '- 🗄️ แล้วค่อยไปเก็บใน Database',
      ].join('\n'),
    },
    {
      id: 'q3',
      layer: 'th',
      prompt: 'ทำไมหน้าเว็บไม่ควรต่อเข้า database ตรง ๆ แต่ต้องผ่าน backend ก่อน',
      choices: [
        { id: 'a', text: 'เพราะ database อยู่ไกล ส่งตรงแล้วช้า' },
        { id: 'b', text: 'เพราะหน้าเว็บอยู่ในเครื่องผู้ใช้ ใครก็แก้ได้ ต้องให้ backend ตรวจก่อนทุกครั้ง' },
        { id: 'c', text: 'เพราะ database อ่าน HTML ไม่ออก' },
        { id: 'd', text: 'ต่อตรงได้เลย ไม่มีปัญหา' },
      ],
      correct: ['b'],
      explainTh: [
        '**ลูกค้าไม่ควรเดินเข้าห้องเก็บของเอง ต้องผ่านครัว**',
        '- 🪟 หน้าเว็บทำงานในเครื่องผู้ใช้ จึงถูกแก้หรือปลอมได้',
        '- 🍳 Backend อยู่บนเซิร์ฟเวอร์ของเรา ตรวจได้ว่าใครขออะไร ถูกต้องไหม',
        '- 🔐 ถ้าเปิดให้ต่อตรง ใครก็ลบหรือแก้ข้อมูลทั้งตารางได้',
      ].join('\n'),
    },
    {
      id: 'q4',
      layer: 'th',
      prompt: 'ข้อไหนเรียงลำดับตอนเปิดเว็บได้ถูกต้อง',
      choices: [
        { id: 'a', text: 'Server ส่ง Response → Browser ส่ง Request → หน้าเว็บขึ้น' },
        { id: 'b', text: 'Browser ส่ง Request → Server ส่ง Response → หน้าเว็บขึ้น' },
        { id: 'c', text: 'Database ส่งหน้าเว็บ → Browser แสดงผล' },
        { id: 'd', text: 'Browser สร้างหน้าเว็บเองทั้งหมด ไม่ต้องคุยกับใคร' },
      ],
      correct: ['b'],
      explainTh: [
        '**ลูกค้าสั่งก่อน ร้านถึงทำแล้วส่งกลับ**',
        '- 🧾 Browser ส่ง Request (ใบสั่ง)',
        '- 🍜 Server ตอบ Response (ของที่ทำเสร็จ)',
        '- 🖥️ Browser เอาของที่ได้มาวาดเป็นหน้าเว็บ',
        '> 🗄️ Database ไม่ได้คุยกับ Browser ตรง ๆ',
      ].join('\n'),
    },
  ],
}
