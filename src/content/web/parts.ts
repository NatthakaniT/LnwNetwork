import type { Lesson, Part } from '../types'
import { build } from '../parts'
import { lesson as w0l1 } from './lessons/w0-l1'
import { lesson as w0l2 } from './lessons/w0-l2'
import { lesson as w0l3 } from './lessons/w0-l3'
import { lesson as w0l4 } from './lessons/w0-l4'
import { lesson as w0l5 } from './lessons/w0-l5'
import { lesson as w1l1 } from './lessons/w1-l1'
import { lesson as w1l2 } from './lessons/w1-l2'
import { lesson as w1l3 } from './lessons/w1-l3'
import { lesson as w1l4 } from './lessons/w1-l4'
import { lesson as w1l5 } from './lessons/w1-l5'
import { lesson as w1l6 } from './lessons/w1-l6'
import { lesson as w1l7 } from './lessons/w1-l7'
import { lesson as w1l8 } from './lessons/w1-l8'
import { lesson as w1l9 } from './lessons/w1-l9'
import { lesson as w1l10 } from './lessons/w1-l10'
import { lesson as w1l11 } from './lessons/w1-l11'

// ภาคและบทตาม docs/study/roadmap-programmer.md: ปูพื้น → Frontend → Backend → Database → โปรเจกต์รวม → ปรับตามทีม
// กลุ่ม '' = หัวข้อหลักของภาค, กลุ่มอื่น = หัวข้อย่อยที่แตกกิ่งออกไป / บทที่ยังไม่เขียนเป็นโครง (building)
type Group = [groupTh: string, titles: string[]]

/** บทที่เขียนเสร็จแล้ว แทนที่โครงบทที่รหัสเดียวกัน */
const readyLessons: Lesson[] = [w0l1, w0l2, w0l3, w0l4, w0l5, w1l1, w1l2, w1l3, w1l4, w1l5, w1l6, w1l7, w1l8, w1l9, w1l10, w1l11]

// shortcut: รหัสบทนับตามลำดับในภาค (w<ภาค>-l<ลำดับ>) แทรกบทกลางภาคแล้วรหัสบทหลังจากนั้นจะเลื่อน จึงเช็กชื่อบทที่พร้อมแล้วตอนโหลด (เหมือน security/parts.ts)
function part(n: number, titleTh: string, en: string, groups: Group[]): Part {
  const rows = groups.flatMap(([g, ts]) => ts.map((t) => ({ g, t })))
  const lessons = build(n, rows.map((r, i) => [`w${n}-l${i + 1}`, r.t])).map((l) => {
    const r = readyLessons.find((x) => x.id === l.id)
    if (r && (r.titleTh !== l.titleTh || r.order !== l.order)) throw new Error(`บท ${l.id}: ชื่อหรือลำดับไม่ตรงกับผัง (${r.titleTh} ≠ ${l.titleTh}) รหัสบทเลื่อนหรือเปล่า`)
    return r ?? l
  })
  return { part: n, titleTh, examDomain: en, lessons: lessons.map((l, i) => (rows[i].g ? { ...l, groupTh: rows[i].g } : l)) }
}

export const webParts: Part[] = [
  part(0, 'ปูพื้นก่อนเริ่มงาน', 'Before Day One', [
    ['', ['เว็บทำงานยังไง', 'HTML เบื้องต้น', 'CSS เบื้องต้น', 'JavaScript เบื้องต้น', 'SQL เบื้องต้น']],
  ]),
  part(1, 'Frontend', 'Frontend', [
    ['', ['HTML ฟอร์ม', 'CSS จัดหน้า', 'JavaScript กับหน้าเว็บ (DOM)', 'JSON และ fetch', 'DevTools', 'npm']],
    ['CSS framework', ['Bootstrap', 'Tailwind CSS']],
    ['รู้จัก framework', ['React', 'Vue', 'Angular']],
  ]),
  part(2, 'Backend', 'Backend', [
    ['', ['Backend มีไว้ทำอะไร', 'Node.js และ Express', 'REST API', 'ตรวจข้อมูลที่ส่งเข้ามา (Validation)', 'Login เบื้องต้น', 'ค่า config และ secret', 'Log และ error', 'เอกสาร API และ Postman', 'Testing เบื้องต้น']],
    ['คำสั่งของ REST', ['GET', 'POST', 'PUT', 'DELETE']],
  ]),
  part(3, 'Database', 'Database', [
    ['', [
      'ออกแบบตาราง', 'Constraint และ Normalization', 'SQL ครบชุด', 'Subquery และ View', 'SQL ทำรายงาน',
      'Stored Procedure', 'ต่อ database จาก backend', 'ORM', 'Index และ Transaction',
    ]],
    ['ยี่ห้อ database', ['MySQL', 'PostgreSQL', 'SQL Server', 'Oracle']],
  ]),
  part(4, 'โปรเจกต์รวม: ระบบแจ้งซ่อม', 'Capstone Project', [
    ['', ['ฟอร์มแจ้งซ่อม ส่งผ่าน API ลงตาราง', 'หน้ารายการ ค้นหา และเปลี่ยนสถานะ', 'Login แยกสิทธิ์ผู้แจ้งกับช่าง', 'หน้า Dashboard', 'ขึ้น GitHub พร้อม README']],
  ]),
  part(5, 'ปรับตามทีมจริง', 'On the Job', [
    ['', ['สัปดาห์แรกของการฝึกงาน', 'อ่านโค้ดคนอื่น']],
    ['ภาษา backend อื่น', ['C# และ ASP.NET', 'PHP และ Laravel', 'Python', 'Java และ Spring']],
    ['Low-code', ['Power Apps', 'Power Automate', 'Power BI']],
  ]),
]
