# Roadmap: Programmer สายเว็บ (Web · Frontend · Backend · Database)

แผนเรียนส่วนตัวสำหรับเตรียมฝึกงานตำแหน่ง Programmer ฝ่าย Digitalization
เวลา: **10 ชั่วโมง/สัปดาห์** · เริ่มฝึกงานเดือน ธ.ค. 2026 · ยังไม่รู้ว่าทีมใช้ภาษาอะไร

หลักของแผน:
- เรียน**หลักการ**ที่ใช้ได้ทุกภาษาก่อน ตัวอย่างใช้ **JavaScript** (ภาษาเดียวทำได้ทั้งหน้าและหลังบ้าน) กับ **SQL**
- ภาค 0 ต้องจบก่อนเริ่มงาน ส่วนภาคอื่นเรียนต่อไประหว่างฝึกงาน
- แต่ละข้อมี "ทำได้เมื่อ" ไว้เช็กตัวเอง ถ้ายังทำไม่ได้แปลว่ายังไม่ผ่านข้อนั้น

> ไฟล์นี้เขียนมือ ไม่ได้มาจาก `npm run roadmap:export` (ไฟล์ใน `docs/tutor/` ที่สคริปต์สร้างให้คือแผนที่คอร์สในแอป)

---

## ภาค 0 · ปูพื้นก่อนเริ่มงาน ⏱️ ~10 ชม. (1 สัปดาห์)

เรียนแต่ละเรื่องพอให้ไม่งงในวันแรก ยังไม่ต้องลึก

คลิปหลักใช้ซีรีส์ **Web development 101 ของ mikelopster** (12 ตอน) เพราะสอนยาว ค่อย ๆ อธิบายว่าทำไม และใช้ JS + Node + MySQL ตรงกับแผนนี้ทั้งชุด

- [ ] **เว็บทำงานยังไง** (2 ชม.) — browser, server, URL, DNS, HTTP request/response
  - คลิป: [EP.1 แนะนำโลกของการพัฒนาเว็บ](https://www.youtube.com/watch?v=LSzYxSiZxNs) (17 นาที) · [HTTP Request แบบไว ๆ — BorntoDev](https://www.youtube.com/watch?v=xbGMS3LSr88) (3 นาที)
  - ทำได้เมื่อ: อธิบายได้ว่าพิมพ์ URL แล้วเกิดอะไรขึ้นบ้างจนหน้าเว็บขึ้น (ใช้ความรู้ DNS กับ IP จากคอร์ส CCNA ต่อได้เลย)
- [ ] **HTML + CSS เบื้องต้น** (3 ชม.) — tag หลัก, ฟอร์ม, class, สี, ระยะห่าง
  - คลิป: [EP.2 First step with HTML](https://www.youtube.com/watch?v=bPsj3DP98Uc) (31 นาที) · [EP.3 พื้นฐาน CSS](https://www.youtube.com/watch?v=KCYxFXIAn_4) (1:32 ชม.)
  - ทำได้เมื่อ: ทำหน้าเว็บ 1 หน้าที่มีหัวข้อ ตาราง และฟอร์มกรอกชื่อได้
- [ ] **JavaScript เบื้องต้น** (3 ชม.) — ตัวแปร, if, loop, function, array, object
  - คลิป: [EP.5 พื้นฐาน JavaScript](https://www.youtube.com/watch?v=XQdyV_x4UKA) (1:18 ชม.) · [EP.6 DOM และ Event](https://www.youtube.com/watch?v=XjK3cRbjblw) (1:17 ชม.)
  - ทำได้เมื่อ: กดปุ่มในหน้าเว็บแล้วข้อความในหน้าเปลี่ยนได้
- [ ] **SQL เบื้องต้น** (1 ชม.) — ตาราง แถว คอลัมน์, `SELECT ... WHERE ... ORDER BY`
  - คลิป: [EP.8 พื้นฐาน MySQL และคำสั่ง SQL](https://www.youtube.com/watch?v=ofWRV8dpVqo) (23 นาที)
  - ทำได้เมื่อ: ดึงข้อมูลจากตารางตัวอย่างตามเงื่อนไขที่กำหนดได้
- [ ] **Git** (1 ชม.) — ทวนคอร์ส Git & GitHub ในแอป: clone, commit, push, pull, branch
  - ทำได้เมื่อ: clone repo มาแก้ไฟล์แล้ว push ขึ้นไปได้

---

## ภาค 1 · Frontend ⏱️ ~20 ชม. (2 สัปดาห์)

- [ ] **HTML ฟอร์มให้ครบ** — input แบบต่าง ๆ, select, checkbox, ปุ่ม submit, label
- [ ] **CSS จัดหน้า** — box model, Flexbox, Grid, หน้าจอมือถือ (responsive)
- [ ] **JavaScript กับหน้าเว็บ (DOM)** — หา element, เปลี่ยนข้อความ, รับ event คลิกหรือพิมพ์
- [ ] **JSON และ fetch** — ขอข้อมูลจาก API มาแสดงเป็นตาราง
- [ ] **เปิด DevTools เป็น** — ดู Console, ดู Network, หาว่า error มาจากไหน
- [ ] **(ถ้ามีเวลา) รู้จัก framework** — ดูว่า React, Vue หรือ Angular ต่างจาก JS ธรรมดายังไง ยังไม่ต้องเขียนเป็น
- คลิป: [EP.4 CSS กับ Responsive](https://www.youtube.com/watch?v=4f5Nd0AtLp0) (1:07 ชม.) · เรียนละเอียดขึ้น: [JavaScript 8 ชม. — KongRuksiam](https://www.youtube.com/watch?v=AbjY-ajKgSI&list=PLltVQYLz1BMDsB7SrMh8x6uDTfl7LdNlP)
- ทำได้เมื่อ: ทำหน้า "รายการแจ้งซ่อม" ที่ดึงข้อมูลจาก API ตัวอย่างมาแสดงเป็นตาราง และมีช่องค้นหาได้

---

## ภาค 2 · Backend ⏱️ ~20 ชม. (2 สัปดาห์)

- [ ] **Backend มีไว้ทำอะไร** — ทำไมไม่ให้หน้าเว็บคุยกับ database เอง
- [ ] **Node.js + Express** — รัน server, สร้าง route, รับและตอบ JSON
- [ ] **REST API** — GET, POST, PUT, DELETE และ status code ที่เจอบ่อย (200, 201, 400, 401, 404, 500)
- [ ] **ตรวจข้อมูลที่ส่งเข้ามา (validation)** — ห้ามเชื่อข้อมูลจากหน้าเว็บ
- [ ] **Login เบื้องต้น** — authentication กับ authorization ต่างกันยังไง, session กับ token, ทำไมต้อง hash รหัสผ่าน (เชื่อมกับคอร์ส Cyber)
- [ ] **ค่า config และ secret** — ไฟล์ `.env`, ทำไมห้าม commit รหัสผ่านขึ้น Git
- [ ] **Log และ error** — อ่าน error ยังไง, log อะไรบ้าง
- คลิป: [EP.7 แนะนำ Node.js](https://www.youtube.com/watch?v=sn1UUN4ADFE) (13 นาที) · [EP.9 REST API ด้วย Express](https://www.youtube.com/watch?v=C5kv44Srv7w) (54 นาที) · [EP.11 เชื่อมหน้าเว็บเข้ากับ API](https://www.youtube.com/watch?v=A_fo3sRr_Go) (55 นาที)
- ทำได้เมื่อ: มี API ที่เพิ่ม ดู แก้ และลบ "รายการแจ้งซ่อม" ได้ ลองยิงด้วย Postman หรือ curl แล้วได้ผลถูก

---

## ภาค 3 · Database ⏱️ ~20 ชม. (2 สัปดาห์)

- [ ] **ออกแบบตาราง** — Primary Key, Foreign Key, ความสัมพันธ์แบบ 1 ต่อหลาย
- [ ] **SQL ครบชุด** — `INSERT`, `UPDATE`, `DELETE`, `JOIN`, `GROUP BY`, `COUNT/SUM/AVG`
- [ ] **SQL ทำรายงาน** — ยอดรวมรายวันหรือรายเดือน, 10 อันดับแรก (เด็กฝึกงานมักได้งานแบบนี้)
- [ ] **ต่อ database จาก backend** — ใช้ parameterized query เสมอ เพื่อกัน SQL Injection
- [ ] **Index และ Transaction** — ทำไม query ช้า และทำยังไงให้ข้อมูลไม่หายครึ่งทาง
- [ ] **รู้จักหลายยี่ห้อ** — MySQL, PostgreSQL, SQL Server, Oracle (SQL พื้นฐานเขียนเกือบเหมือนกัน)
- คลิป: [EP.10 REST API กับ MySQL](https://www.youtube.com/watch?v=Gjwnucvv3iY) (42 นาที) · เรียนละเอียดขึ้น: [SQL 6 ชม. — KongRuksiam](https://www.youtube.com/watch?v=sgQiJ-8Ra8c) · ถ้าทีมใช้ SQL Server: [สอน Microsoft SQL Server — prasertcbs](https://www.youtube.com/watch?v=kh3MfhTiyQk&list=PLoTScYm9O0GH8gYuxpp-jqu5Blc7KbQVn) (86 ตอน)
- ทำได้เมื่อ: API จากภาค 2 เก็บข้อมูลลง database จริง และเขียน SQL สรุปยอดแจ้งซ่อมแยกตามแผนกได้

---

## ภาค 4 · โปรเจกต์รวม ⏱️ ~20 ชม. (2 สัปดาห์)

ทำ **ระบบแจ้งซ่อมเครื่องจักร** แบบที่ฝ่าย Digitalization มักทำให้หน่วยงานในบริษัท

- [ ] ฟอร์มแจ้งซ่อม (frontend) → API (backend) → ตาราง (database)
- [ ] หน้ารายการ: ค้นหา กรอง และเปลี่ยนสถานะได้ (รอซ่อม → กำลังซ่อม → เสร็จ)
- [ ] Login แยกสิทธิ์ ผู้แจ้งกับช่าง
- [ ] หน้า dashboard: จำนวนงานแยกตามสถานะและแผนก
- [ ] เก็บโค้ดบน GitHub มี README บอกวิธีรัน
- ทำได้เมื่อ: คนอื่น clone ไปแล้วรันตาม README ได้ และใช้งานได้ครบทุกข้อข้างบน

---

## ภาค 5 · ปรับตามทีมจริง ⏱️ ระหว่างฝึกงาน

ทำในสัปดาห์แรกของการฝึกงาน:

- [ ] ถามพี่เลี้ยง: ทีมใช้ภาษาอะไร, framework อะไร, database อะไร, เก็บโค้ดที่ไหน
- [ ] ลงเครื่องมือให้รันโปรเจกต์ของทีมบนเครื่องตัวเองได้
- [ ] อ่านโค้ดระบบที่มีอยู่ 1 ระบบ ไล่ตั้งแต่หน้าจอ → API → ตาราง
- [ ] ของานเล็ก ๆ 1 งานแรก เช่น แก้ข้อความ เพิ่มคอลัมน์ หรือแก้บั๊กง่าย ๆ

พอรู้ว่าทีมใช้อะไร ให้ย้ายความรู้จากภาค 1–4 ไปใช้ตามตารางนี้:

| ส่วน | ที่เรียนในแผนนี้ | ถ้าทีมใช้แบบนี้ ให้เรียนต่อ |
|---|---|---|
| Frontend | HTML, CSS, JS | React / Vue / Angular, หรือหน้าเว็บจาก server (Razor, Blade) |
| Backend | Node.js + Express | C# + ASP.NET, PHP + Laravel, Python + Django/FastAPI, Java + Spring |
| Database | SQL ทั่วไป | SQL Server, Oracle, MySQL, PostgreSQL |
| Low-code | — | Power Apps, Power Automate, Power BI (หลายบริษัทใช้ทำฟอร์มกับ dashboard) |

หลักการเหมือนเดิมทุกภาษา: route รับ request → ตรวจข้อมูล → query database → ตอบ JSON หรือหน้าเว็บ

---

## ช่อง YouTube ไทยที่ใช้ในแผนนี้

คัดจากช่องที่คนจริงสอนมาหลายปี ไม่ใช้ช่องเล็กที่ตรวจไม่ได้ว่าทำด้วย AI หรือไม่

> ⚠️ คลิปบางตอนของ mikelopster ขึ้นป้าย **Auto-dubbed** (YouTube ทำเสียงพากย์ด้วย AI ให้) ถ้าได้ยินเป็นภาษาอังกฤษ ให้กด ⚙️ → Audio track → เลือกเสียงต้นฉบับภาษาไทย

| ช่อง | สไตล์ | ใช้ตอนไหน |
|---|---|---|
| [mikelopster](https://www.youtube.com/@mikelopster) | สอนยาว อธิบายเหตุผล ทำให้ดูทีละขั้น | คลิปหลักทุกภาค |
| [KongRuksiam Official](https://www.youtube.com/watch?v=0hfeNPM7piw) | คอร์สเต็ม 4–8 ชม. ช้า ละเอียดทุกคำสั่ง | ตอนอยากทวนเรื่องไหนให้แน่น |
| [prasertcbs](https://www.youtube.com/watch?v=e-FXVKvYDak&list=PLoTScYm9O0GEi5TcWdFY-X2XqXcEdvQiO) | อาจารย์สอนแบบในห้อง แบ่งตอนสั้น ทีละเรื่อง | SQL และ SQL Server |
| [9arm](https://www.youtube.com/@9arm.) | เล่าเรื่องเทคให้เห็นภาพ ไม่ได้สอนเขียนโค้ด | ดูตอนพัก เช่น [ทำเว็บยังไงไม่ให้ล่ม](https://www.youtube.com/watch?v=U8VqHJhfwbI) |
| [9hua Training](https://www.youtube.com/@9huatraining132) | อัดจากคลาสสด สายเครือข่าย | ทวน network ที่เว็บต้องใช้ |

---

## สรุปเวลา

| ภาค | ชั่วโมง | สัปดาห์ |
|---|---|---|
| 0 ปูพื้น | 10 | 1 (ก่อนเริ่มงาน) |
| 1 Frontend | 20 | 2 |
| 2 Backend | 20 | 2 |
| 3 Database | 20 | 2 |
| 4 โปรเจกต์รวม | 20 | 2 |
| 5 ปรับตามทีม | ต่อเนื่อง | ระหว่างฝึกงาน |
| **รวม** | **~90** | **~9** |
