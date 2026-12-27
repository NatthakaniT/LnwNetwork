import { describe, expect, it } from 'vitest'
import { validateCourse } from '../../index'
import { courseById } from '../../courses'
import { webParts } from '../parts'
import { webGlossary } from '../glossary'
import { lesson } from './w0-l1'

const web = courseById('web')!

describe('lesson w0-l1', () => {
  it('เป็นบทแรกของวิชา web พร้อมเรียน อยู่ในหัวข้อหลักของภาค 0 และวิชาผ่าน validateCourse', () => {
    const l = webParts[0].lessons[0]
    expect(l).toEqual(lesson)
    expect(l.status).toBe('ready')
    expect(l.groupTh).toBeUndefined()
    expect(validateCourse(web.parts, web.glossary, { requireEnglishQuiz: false })).toEqual([])
  })

  it('ศัพท์ทุกคำที่บทนี้สอนอยู่ในคลังศัพท์ของวิชา และไม่มีคำซ้ำ', () => {
    for (const t of lesson.terms!) expect(webGlossary.filter((g) => g.id === t), t).toHaveLength(1)
    expect(new Set(webGlossary.map((g) => g.en.toLowerCase())).size).toBe(webGlossary.length)
  })

  it('คลิปสรุป: ประโยคสั้น เปิดด้วยคำถาม สอนศัพท์ครบ และเล่าตามลำดับ', () => {
    const { lines } = lesson.clip!
    for (const l of lines) {
      expect([...l.c].length, l.c).toBeLessThanOrEqual(75)
      expect(l.s ?? l.c, l.c).not.toMatch(/[0-9:]/) // เสียงพากย์อ่านจาก s ตัวเลขต้องเขียนเป็นคำ
    }
    expect([...new Set(lines.map((l) => l.v))]).toEqual(['shop', 'who', 'req', 'code', 'front', 'back', 'api', 'job', 'sum'])
    expect(lines[0].c).toMatch(/\?$/)
    const all = lines.map((l) => l.c.toLowerCase()).join(' ')
    for (const t of lesson.terms!) expect(all, t).toContain(webGlossary.find((g) => g.id === t)!.en.toLowerCase())
  })
})
