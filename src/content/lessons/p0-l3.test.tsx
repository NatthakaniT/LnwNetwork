import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { course, glossary, validateCourse } from '../index'
import type { ActivityLab } from '../types'
import { LessonPage } from '../../pages/LessonPage'
import { memoryStorage } from '../../pages/fixture'
import { saveProgress } from '../../progress/progress'
import { ActivityView } from '../../lab/ActivityView'
import { lesson } from './p0-l3'

const lab = lesson.lab as ActivityLab
const textOf = (id: string) => lab.items.find((i) => i.id === id)!.textTh

/** เรียงรายการด้วยปุ่ม ⬆ อย่างเดียว ตามที่ผู้เรียนกดจริง */
async function solveWithButtons(u: ReturnType<typeof userEvent.setup>, root: HTMLElement) {
  const answer = lab.answer as string[]
  for (let i = 0; i < answer.length; i++) {
    const want = textOf(answer[i])
    const rows = () => within(root.querySelector('.activity-list') as HTMLElement).getAllByRole('listitem')
    let pos = rows().findIndex((r) => r.textContent?.includes(want))
    expect(pos).toBeGreaterThanOrEqual(0)
    while (pos > i) {
      await u.click(screen.getByLabelText(`เลื่อนขึ้น ${want}`))
      pos--
    }
  }
}

describe('lesson p0-l3', () => {
  it('อยู่ใน course เป็นบทที่สาม และ validateCourse ผ่าน', () => {
    const l = course[0].lessons[2]
    expect(l).toEqual({ ...lesson, videos: [...lesson.videos, ...l.videos.slice(lesson.videos.length)] })
    expect(l.status).toBe('ready')
    expect(l.titleTh).toBe('ข้อมูลเดินทางยังไง')
    expect(l.ciscoModules).toEqual(['ITN 3'])
    expect(l.videos[0]).toMatchObject({ youtubeId: 'jjs02wLiXmQ', channel: '9hua Training' })
    expect(validateCourse(course, glossary)).toEqual([])
  })

  it('ศัพท์ใหม่ packet, source, destination, DNS อยู่ในคลังศัพท์ และอยู่ใน terms ของบท', () => {
    for (const id of ['packet', 'source', 'destination', 'dns', 'gateway', 'domain-name', 'lan', 'end-device']) {
      expect(glossary.some((g) => g.id === id)).toBe(true)
      expect(lesson.terms).toContain(id)
    }
    // ใช้ gateway เดิม ไม่สร้างคำซ้ำ
    expect(glossary.some((g) => g.id === 'default-gateway')).toBe(false)
  })

  it('ยังไม่ใช้เรื่องที่สอนบทหลัง (MAC, OSI, port, TCP)', () => {
    const texts: string[] = []
    const walk = (v: unknown) => {
      if (typeof v === 'string') texts.push(v)
      else if (v && typeof v === 'object') Object.values(v).forEach(walk)
    }
    walk(lesson)
    const all = texts.join('\n')
    for (const w of [/\bMAC\b/, /\bOSI\b/, /\bTCP\b/, /\bports?\b/i, /พอร์ต/, /\blayers?\b/i, /เลเยอร์/]) expect(all).not.toMatch(w)
  })

  it('บอกก่อนดูคลิปว่าช่วง Subnet mask ดูผ่าน ๆ ได้ (โน้ตเหนือคลิป)', () => {
    expect(lesson.videos[0].noteTh).toBe('คลิปนี้มีเรื่องเลข IP กับ Subnet mask แบบละเอียดด้วย ช่วงนั้นดูผ่าน ๆ ได้เลย ไม่ต้องเข้าใจตอนนี้ เดี๋ยวบท ที่อยู่ 2 แบบ กับภาค 1 เล่าให้ฟังทีละขั้น')
  })

  it('คลิปสรุป: ประโยคสั้น สอนศัพท์ใหม่ครบ และบอกว่าที่อยู่ผู้รับไม่เปลี่ยน', () => {
    const lines = lesson.clip!.lines.map((l) => l.c)
    for (const c of lines) expect([...c].length, c).toBeLessThanOrEqual(75)
    const all = lines.join(' ')
    for (const t of ['packet', 'source', 'destination', 'Gateway', 'DNS', 'IP address']) expect(all).toContain(t)
    expect(all).toContain('ที่อยู่ผู้รับบนกล่องไม่เปลี่ยน')
  })

  it('คำถาม: th 3-4 ข้อ, en 2-3 ข้อ มีคำแปลและ keywords ครบ', () => {
    const th = lesson.quiz!.filter((q) => q.layer === 'th')
    const en = lesson.quiz!.filter((q) => q.layer === 'en')
    expect(th.length).toBeGreaterThanOrEqual(3)
    expect(th.length).toBeLessThanOrEqual(4)
    expect(en.length).toBeGreaterThanOrEqual(2)
    expect(en.length).toBeLessThanOrEqual(3)
    for (const q of en) {
      expect(q.promptTh).toBeTruthy()
      expect(q.keywords?.length).toBeGreaterThan(0)
      for (const c of q.choices) expect(c.textTh).toBeTruthy()
      for (const k of q.keywords!) expect(q.prompt).toContain(k)
    }
  })

  describe('กิจกรรมเรียงขั้นตอน', () => {
    it('เป็นแบบ order มี 5-7 ขั้น คำตอบใช้ครบทุกขั้น ไม่ซ้ำ', () => {
      expect(lab.kind).toBe('order')
      expect(lab.items.length).toBeGreaterThanOrEqual(5)
      expect(lab.items.length).toBeLessThanOrEqual(7)
      const answer = lab.answer as string[]
      expect([...answer].sort()).toEqual(lab.items.map((i) => i.id).sort())
      expect(new Set(lab.items.map((i) => i.textTh)).size).toBe(lab.items.length)
    })

    it('คำอธิบายสอนหลักคิด ไม่ได้ไล่คำตอบทั้งหมด', () => {
      const listed = lab.items.filter((i) => lab.explainTh.includes(i.textTh))
      expect(listed).toHaveLength(0)
    })

    it('เรียงถูกได้ด้วยปุ่ม ⬆/⬇ (เริ่มจากกลับหัว)', async () => {
      const onDone = vi.fn()
      const u = userEvent.setup()
      const { container } = render(<ActivityView lab={lab} onDone={onDone} shuffle={(a) => [...a].reverse()} termIds={lesson.terms} />)
      await u.click(screen.getByRole('button', { name: 'ตรวจคำตอบ' }))
      expect(onDone).not.toHaveBeenCalled()
      // ลองปุ่ม ⬇ ด้วย: เลื่อนข้อบนสุดลงหนึ่งที แล้วค่อยเรียง
      const top = within(container.querySelector('.activity-list') as HTMLElement).getAllByRole('listitem')[0]
      await u.click(within(top).getByRole('button', { name: /เลื่อนลง/ }))
      await solveWithButtons(u, container)
      await u.click(screen.getByRole('button', { name: 'ตรวจคำตอบ' }))
      expect(screen.getByText(/ถูกต้อง!/)).toBeInTheDocument()
      expect(onDone).toHaveBeenCalledTimes(1)
    })
  })

  describe('เล่นทั้งบท', () => {
    let errSpy: ReturnType<typeof vi.spyOn>
    beforeEach(() => { window.location.hash = ''; errSpy = vi.spyOn(console, 'error') })
    afterEach(() => { errSpy.mockRestore() })

    it('เล่นได้ครบ: คลิป → คลิปสรุป → กิจกรรม → คำถาม', async () => {
      const u = userEvent.setup()
      const storage = memoryStorage()
      saveProgress({ version: 1, completed: ['p0-l1', 'p0-l2'] }, storage)
      const { container } = render(<LessonPage id="p0-l3" storage={storage} />)

      // 0. เช็กพื้นฐาน (ไม่บังคับตอบ) แล้วเริ่มเรียน
      expect(screen.getByRole('button', { name: /1. เช็กพื้นฐาน/ })).toHaveAttribute('aria-current', 'step')
      await u.click(screen.getByRole('button', { name: 'เริ่มเรียน' }))

      // 1. คลิป (มีโน้ตเหนือคลิป)
      expect(screen.getByTitle(lesson.videos[0].titleTh)).toBeInTheDocument()
      expect(container.querySelector('.video-note')).toHaveTextContent(lesson.videos[0].noteTh!)
      await u.click(screen.getByRole('button', { name: 'ไปขั้นต่อไป' }))

      // 2. คลิปสรุป: ดูจบแล้วไปต่อได้
      expect(screen.getAllByRole('button', { name: 'DNS' }).length).toBeGreaterThan(0) // ศัพท์ในข้อความกดได้
      fireEvent.ended(container.querySelector('video')!)
      await u.click(screen.getByRole('button', { name: 'ไปขั้นต่อไป' }))

      // 3. กิจกรรมเรียงขั้นตอน: ยังไม่เรียง ไปขั้นต่อไปไม่ได้
      expect(screen.getByRole('button', { name: 'ไปขั้นต่อไป' })).toBeDisabled()
      for (const it of lab.items) expect(container.querySelector('.activity-list')).toHaveTextContent(it.textTh)
      await solveWithButtons(u, container)
      await u.click(screen.getByRole('button', { name: 'ตรวจคำตอบ' }))
      expect(screen.getByText(/ถูกต้อง!/)).toBeInTheDocument()
      await u.click(screen.getByRole('button', { name: 'ไปขั้นต่อไป' }))

      // 4. คำถาม: ข้อแรกเป็นชั้น th
      const firstTh = lesson.quiz!.find((q) => q.layer === 'th')!
      expect(container.querySelector('.quiz-prompt')).toHaveTextContent(firstTh.prompt)
      expect(errSpy).not.toHaveBeenCalled()
    }, 20000)
  })
})

describe('lesson p0-l3 foundations', () => {
  it('มี requires และเช็กพื้นฐาน 2 ข้อชี้กลับบทใน requires', () => {
    expect(lesson.requires!.map((r) => r.lesson)).toEqual(['p0-l2'])
    for (const r of lesson.requires!) expect(r.useTh.trim()).not.toBe('')
    expect(lesson.precheck).toHaveLength(2)
    for (const q of lesson.precheck!) {
      expect(q.layer).toBe('th')
      expect(['p0-l2']).toContain(q.reviewLesson)
      expect(q.explainTh.trim()).not.toBe('')
    }
    expect(validateCourse(course, glossary)).toEqual([])
  })
})
