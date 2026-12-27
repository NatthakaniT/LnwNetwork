import { existsSync } from 'node:fs'
import { expect, it } from 'vitest'
import { courses } from '../src/content/courses'

it('ทุกบทที่มีคลิปสรุป มีไฟล์ mp4 จริงใน public/clips', () => {
  const ids = courses.flatMap((c) => c.parts).flatMap((p) => p.lessons).filter((l) => l.clip).map((l) => l.id)
  expect(ids.length).toBeGreaterThan(0)
  expect(ids.filter((id) => !existsSync(`public/clips/${id}.mp4`))).toEqual([])
})
