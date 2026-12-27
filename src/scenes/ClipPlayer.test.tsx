import { expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { ClipPlayer } from './ClipPlayer'

const clip = { seconds: 20, chapters: { a: 'ต้น', b: 'ปลาย' }, lines: [{ v: 'a', n: 0, c: 'หนึ่ง', t: 1, d: 4 }, { v: 'b', n: 0, c: 'สอง', t: 9, d: 4 }] }

it('กดชื่อช่วงแล้วคลิปข้ามไปช่วงนั้น และปุ่มบอกว่าอยู่ช่วงไหน', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  const { container } = render(<ClipPlayer lessonId="x" clip={clip} onFinished={() => {}} />)
  const v = container.querySelector('video')!
  fireEvent.click(screen.getByRole('button', { name: '2 · ปลาย' }))
  expect(v.currentTime).toBe(9)
  fireEvent.timeUpdate(v)
  expect(screen.getByRole('button', { name: '2 · ปลาย' })).toHaveAttribute('aria-current', 'step')
})

it('คลิปมีเสียงพากย์ไม่ถูกปิดเสียง คลิปไม่มีเสียงบอกผู้เรียนตรง ๆ', () => {
  const { container, rerender } = render(<ClipPlayer lessonId="x" clip={{ ...clip, voiced: true }} onFinished={() => {}} />)
  expect(container.querySelector('video')!.muted).toBe(false)
  expect(screen.getByText(/มีเสียงพากย์ เปิดเสียง/)).toBeInTheDocument()
  rerender(<ClipPlayer lessonId="x" clip={clip} onFinished={() => {}} />)
  expect(screen.getByText(/คลิปนี้ไม่มีเสียง/)).toBeInTheDocument()
})

it('คลิปเปิดไม่ขึ้น: กางข้อความให้อ่าน และไม่ขังผู้เรียนไว้ที่ขั้นนี้', () => {
  const done = vi.fn()
  const { container } = render(<ClipPlayer lessonId="x" clip={clip} onFinished={done} />)
  fireEvent.error(container.querySelector('video')!)
  expect(done).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('status')).toHaveTextContent('คลิปเปิดไม่ขึ้น')
  expect(container.querySelector('details')).toHaveAttribute('open')
})

it('กดเล่นแล้วปุ่มเป็นหยุด และเลื่อนไปประโยคต่อไปได้จนถึงประโยคสุดท้าย', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  const { container } = render(<ClipPlayer lessonId="x" clip={clip} onFinished={() => {}} />)
  const v = container.querySelector('video')!
  fireEvent.play(v)
  expect(screen.getByRole('button', { name: /หยุด/ })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /ประโยคต่อไป/ }))
  expect(v.currentTime).toBe(9)
  expect(screen.getByRole('button', { name: /ประโยคต่อไป/ })).toBeDisabled()
})
