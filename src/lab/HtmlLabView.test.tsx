import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { HtmlLabView, checkHtmlGoal } from './HtmlLabView'
import { lesson } from '../content/web/lessons/w0-l2'

const lab = lesson.lab!
if (lab.kind !== 'html') throw new Error('บท w0-l2 ต้องเป็นช่องลองโค้ด HTML')
const { goals, start } = lab

// คำตอบของแต่ละข้อ เรียงตามโจทย์ในบทจริง
const named = start.replace('ร้านตามสั่ง', 'ครัวป้าแดง')
const broken = named.replace('</h1>', '')
const list = named + '<ul>\n  <li>ข้าวกะเพรา</li>\n  <li>ข้าวผัด</li>\n</ul>\n'
const link = list + '<a href="https://example.com">ดูแผนที่ร้าน</a>'
const answers = [named, broken, named, list, link]
// โค้ดที่ยังไม่ถูกของแต่ละข้อ
const wrong = [start, named, broken, named + '<ul><li>ข้อเดียว</li><li></li></ul>', list + '<a>ลืม href</a>']

describe('HtmlLabView', () => {
  it('โจทย์ทุกข้อในบทจริง: คำตอบถูกผ่าน โค้ดที่ยังไม่ถูกไม่ผ่าน', () => {
    expect(goals).toHaveLength(answers.length)
    goals.forEach((g, i) => {
      expect(checkHtmlGoal(answers[i], g), g.taskTh).toBe(true)
      expect(checkHtmlGoal(wrong[i], g), g.taskTh).toBe(false)
    })
  })

  it('ทำครบทุกข้อแล้วเรียก onDone ครั้งเดียว ตอบผิดไม่ข้ามข้อ', () => {
    const onDone = vi.fn()
    render(<HtmlLabView lab={lab} termIds={[]} onDone={onDone} />)
    const check = () => fireEvent.click(screen.getByRole('button', { name: 'ตรวจโค้ด' }))
    check()
    expect(screen.getByText(`ข้อ 1 จาก ${goals.length}`)).toBeInTheDocument()
    for (const a of answers) {
      expect(onDone).not.toHaveBeenCalled()
      fireEvent.change(screen.getByRole('textbox'), { target: { value: a } })
      check()
    }
    expect(onDone).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('button', { name: 'ตรวจโค้ด' })).toBeNull()
  })

  it('โค้ดของผู้เรียนอยู่ใน iframe ที่ห้ามรัน script', () => {
    render(<HtmlLabView lab={lab} termIds={[]} onDone={() => {}} />)
    expect(screen.getByTitle('หน้าเว็บที่ browser วาด')).toHaveAttribute('sandbox', '')
  })
})
