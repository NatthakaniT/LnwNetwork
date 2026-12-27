// @vitest-environment node
import { describe, expect, it } from 'vitest'
// @ts-expect-error jsdom มากับ vitest แต่ไม่มีไฟล์ type
import { JSDOM, VirtualConsole } from 'jsdom'
import { checkPage } from '../../lab/htmlRun'
import type { HtmlLab } from '../types'
import { labAnswers, steps } from './labAnswers'
import { webParts } from './parts'

const lessons = webParts.flatMap((p) => p.lessons).filter((l) => l.lab?.kind === 'html' && l.id !== 'w0-l2') // w0-l2 ใช้ selector ตรวจใน HtmlLabView.test.tsx

/** รันหน้าตรวจใน jsdom แล้วรอคำตอบ { ok } */
const run = (lab: HtmlLab, code: string, check: string) => new Promise<boolean>((resolve) => {
  const { window } = new JSDOM(checkPage(lab, code, check), { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: new VirtualConsole() })
  window.addEventListener('message', (e: { data?: { ok?: boolean } }) => {
    if (typeof e.data?.ok !== 'boolean') return
    resolve(e.data.ok)
    window.close()
  })
})

describe('ช่องลองโค้ดของวิชาเว็บ', () => {
  it('ทุกบทมีเฉลยครบทุกข้อ', () => {
    for (const l of lessons) expect(labAnswers[l.id]?.length, l.id).toBe((l.lab as HtmlLab).goals.length)
  })

  // บทที่โหลดไลบรารีจากอินเทอร์เน็ต ตรวจใน browser จริงแทน (เปิดหน้าเว็บตอน npm run dev แล้วเรียก runCheck กับ labAnswers)
  const offline = lessons.filter((l) => !(l.lab as HtmlLab).wrap?.includes('https://cdn'))
  it.each(offline.map((l) => [l.id, l.lab as HtmlLab] as const))('%s: เฉลยผ่านทุกข้อ และโค้ดก่อนทำข้อนั้นยังไม่ผ่าน', async (id, lab) => {
    const { good, bad } = steps(lab.start, ...labAnswers[id])
    for (const [i, g] of lab.goals.entries()) {
      expect(await run(lab, good[i], g.check!), `ผ่าน: ${g.taskTh}`).toBe(true)
      expect(await run(lab, bad[i], g.check!), `ไม่ผ่าน: ${g.taskTh}`).toBe(false)
    }
  }, 60000)
})
