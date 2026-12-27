import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { course, glossary, validateCourse } from '../index'
import type { ActivityLab } from '../types'
import { LessonPage } from '../../pages/LessonPage'
import { memoryStorage } from '../../pages/fixture'
import { lesson } from './p0-l1'

// smoke test ไม่ mock component: ใช้ course จริง + LessonPage จริง
let errSpy: ReturnType<typeof vi.spyOn>
beforeEach(() => { window.location.hash = ''; errSpy = vi.spyOn(console, 'error') })
afterEach(() => { errSpy.mockRestore() })

describe('lesson p0-l1', () => {
  it('อยู่ใน course เป็นบทแรก และ validateCourse ผ่าน', () => {
    const l = course[0].lessons[0]
    expect(l).toEqual({ ...lesson, videos: [...lesson.videos, ...l.videos.slice(lesson.videos.length)] })
    expect(l.status).toBe('ready')
    expect(l.ciscoModules).toEqual(['ITN 1'])
    expect(validateCourse(course, glossary)).toEqual([])
  })

  it('คลิปสรุป: ประโยคสั้น และสอนศัพท์ของบทครบทุกคำ', () => {
    const lines = lesson.clip!.lines.map((l) => l.c)
    for (const c of lines) expect([...c].length, c).toBeLessThanOrEqual(75)
    const all = lines.join(' ').toLowerCase()
    for (const t of lesson.terms!) expect(all, t).toContain(t)
  })

  it('เล่นได้ครบ: คลิป → คลิปสรุป → กิจกรรม → คำถาม', async () => {
    const u = userEvent.setup()
    const { container } = render(<LessonPage id="p0-l1" storage={memoryStorage()} />)

    // 1. คลิป
    expect(screen.getByTitle(lesson.videos[0].titleTh)).toBeInTheDocument()
    await u.click(screen.getByRole('button', { name: 'ไปขั้นต่อไป' }))

    // 2. คลิปสรุป: ดูจบแล้วไปต่อได้
    expect(screen.getByRole('button', { name: 'ไปขั้นต่อไป' })).toBeDisabled()
    expect(screen.getAllByRole('button', { name: 'LAN' }).length).toBeGreaterThan(0)
    fireEvent.ended(container.querySelector('video')!)
    await u.click(screen.getByRole('button', { name: 'ไปขั้นต่อไป' }))

    // 3. กิจกรรมจับคู่
    const lab = lesson.lab as ActivityLab
    for (const it of lab.items) expect(screen.getAllByText(it.textTh).length).toBeGreaterThan(0)
    for (const [left, right] of Object.entries(lab.answer as Record<string, string>)) {
      const l = lab.items.find((i) => i.id === left)!
      await u.selectOptions(screen.getByLabelText(`จับคู่ ${l.textTh}`), right)
    }
    await u.click(screen.getByRole('button', { name: 'ตรวจคำตอบ' }))
    expect(screen.getByText(/ถูกต้อง!/)).toBeInTheDocument()
    await u.click(screen.getByRole('button', { name: 'ไปขั้นต่อไป' }))

    // 4. คำถาม: ข้อแรกเป็นชั้น th
    const firstTh = lesson.quiz!.find((q) => q.layer === 'th')!
    expect(screen.getByText(firstTh.prompt)).toBeInTheDocument()
    expect(errSpy).not.toHaveBeenCalled()
  })
})
