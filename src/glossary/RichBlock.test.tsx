import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RichBlock, parseBlocks } from './RichBlock'
import type { GlossaryTerm } from '../content/types'

const terms: GlossaryTerm[] = [{ id: 'ram', en: 'RAM', th: 'แรม', explainTh: 'โต๊ะเตรียมของ' }]

describe('RichBlock', () => {
  it('แยกบรรทัดเป็นย่อหน้า bullet และกล่องเน้น ข้ามบรรทัดว่าง', () => {
    expect(parseBlocks('**สรุป**\n\n- 🗂️ ข้อหนึ่ง\n- ⚡ ข้อสอง\n> ⚠️ ระวัง')).toEqual([
      { kind: 'p', text: '**สรุป**' },
      { kind: 'li', text: '🗂️ ข้อหนึ่ง' },
      { kind: 'li', text: '⚡ ข้อสอง' },
      { kind: 'note', text: '⚠️ ระวัง' },
    ])
  })

  it('ข้อความเดิมที่ไม่มีเครื่องหมาย ได้ย่อหน้าเดียวเหมือนเดิม และยังกดศัพท์ได้', () => {
    const { container } = render(<RichBlock text="งานอยู่บน RAM" termIds={['ram']} terms={terms} />)
    expect(container.querySelectorAll('p')).toHaveLength(1)
    expect(container.textContent).toBe('งานอยู่บน RAM')
    expect(screen.getByRole('button', { name: 'RAM' })).toBeInTheDocument()
  })

  it('bullet ติดกันรวมเป็น list เดียว ตัวหนาเป็น strong กล่องเน้นแยกออกมา และ lead อยู่หน้าบรรทัดแรก', () => {
    const { container } = render(
      <RichBlock text={'**สรุป:** งานหาย\n- ข้อหนึ่ง\n- ข้อสอง\n> ระวัง'} termIds={[]} terms={terms} lead="📌" />,
    )
    expect(container.querySelector('p')!.textContent).toBe('📌 สรุป: งานหาย')
    expect(container.querySelector('strong')!.textContent).toBe('สรุป:')
    expect(container.querySelectorAll('ul')).toHaveLength(1)
    expect(container.querySelectorAll('li')).toHaveLength(2)
    expect(container.querySelector('.rich-note')!.textContent).toBe('ระวัง')
  })
})
