import { describe, expect, it } from 'vitest'
import { validateCourse } from '../../index'
import { courseById } from '../../courses'
import { webParts } from '../parts'
import { webGlossary } from '../glossary'
import { lesson } from './w0-l2'

const web = courseById('web')!

describe('lesson w0-l2', () => {
  it('เป็นบทที่ 2 ของภาค 0 พร้อมเรียน และวิชาผ่าน validateCourse', () => {
    expect(webParts[0].lessons[1]).toEqual(lesson)
    expect(validateCourse(web.parts, web.glossary, { requireEnglishQuiz: false })).toEqual([])
  })

  it('คลิปสรุป: ประโยคสั้น เปิดด้วยคำถาม และสอนศัพท์ใหม่ของบทครบ', () => {
    const { lines } = lesson.clip!
    for (const l of lines) {
      expect([...l.c].length, l.c).toBeLessThanOrEqual(75)
      expect(l.s ?? l.c, l.c).not.toMatch(/[0-9:]/)
    }
    expect([...new Set(lines.map((l) => l.v))]).toEqual(['ask', 'box', 'tag', 'kind', 'attr', 'page', 'sum'])
    expect(lines[0].c).toMatch(/\?$/)
    const all = lines.map((l) => l.c.toLowerCase()).join(' ')
    for (const t of ['html', 'tag', 'attribute']) expect(all, t).toContain(webGlossary.find((g) => g.id === t)!.en.toLowerCase())
  })
})
