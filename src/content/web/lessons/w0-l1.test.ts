import { describe, expect, it } from 'vitest'
import { validateCourse } from '../../index'
import { courseById } from '../../courses'
import { webParts } from '../parts'
import { webGlossary } from '../glossary'
import { lesson } from './w0-l1'
import { plainText } from '../../../glossary/plainText'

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

  it('บทพูด: 6-10 ฉาก ข้อความที่อ่านออกเสียงไม่เกิน 170 ตัวอักษร ไม่มีตัวเลข วงเล็บ และ emoji', () => {
    const scenes = lesson.scenes!.scenes
    expect(scenes.length).toBeGreaterThanOrEqual(6)
    expect(scenes.length).toBeLessThanOrEqual(10)
    for (const s of scenes) {
      const spoken = plainText(s.narrationTh)
      expect([...spoken].length, s.id).toBeLessThanOrEqual(170)
      expect(spoken, s.id).not.toMatch(/[*>=]|\p{Extended_Pictographic}/u)
      expect(spoken, s.id).not.toMatch(/[0-9()]/)
    }
  })
})
