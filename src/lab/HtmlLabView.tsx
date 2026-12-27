import { useEffect, useRef, useState } from 'react'
import type { HtmlGoal, HtmlLab } from '../content/types'
import { RichBlock } from '../glossary/RichBlock'
import { RichText } from '../glossary/RichText'
import { labPage, runCheck } from './htmlRun'
import './lab.css'
import './htmllab.css'

/** โค้ดตรงเป้าหมายไหม: อ่านแบบเดียวกับที่ browser อ่าน แล้วนับ tag ที่ตรง (tag ว่างไม่นับ ยกเว้น img) */
export function checkHtmlGoal(code: string, g: HtmlGoal): boolean {
  const doc = new DOMParser().parseFromString(code, 'text/html')
  const hit = [...doc.querySelectorAll(g.selector!)].filter((el) => {
    const text = el.textContent?.trim() ?? ''
    return (el.tagName === 'IMG' || text !== '') && text !== g.textNot
  })
  return hit.length >= (g.count ?? 1)
}

export function HtmlLabView({ lab, termIds, onDone }: { lab: HtmlLab; termIds: string[]; onDone: () => void }) {
  const [code, setCode] = useState(lab.start)
  const [idx, setIdx] = useState(0)
  const [hint, setHint] = useState(false)
  const [result, setResult] = useState<{ ok: boolean; text: string; no: number }>()
  const [shown, setShown] = useState(lab.start)
  const [logs, setLogs] = useState<{ kind: string; text: string }[]>([])
  const [busy, setBusy] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  const finished = idx >= lab.goals.length
  const goal = lab.goals[Math.min(idx, lab.goals.length - 1)]

  // โค้ดที่มี script รอให้หยุดพิมพ์ก่อนค่อยรัน จะได้ไม่ error ทุกตัวอักษร
  useEffect(() => {
    if (code === shown) return
    const t = setTimeout(() => { setLogs([]); setShown(code) }, lab.wrap ? 600 : 0)
    return () => clearTimeout(t)
  }, [code, shown, lab.wrap])

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data?.text !== 'string') return
      const line = { kind: e.data.kind === 'error' ? 'error' : 'log', text: e.data.text }
      setLogs((old) => [...old, line].slice(-50))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  const check = async () => {
    let ok: boolean | undefined
    if (goal.check) {
      setBusy(true)
      ok = await runCheck(lab, code, goal.check)
      setBusy(false)
    } else ok = checkHtmlGoal(code, goal)
    const wrong = ok === undefined ? 'ตรวจนานเกินไป เช็กว่าต่ออินเทอร์เน็ตอยู่ แล้วกดตรวจอีกครั้ง' : 'ยังไม่ตรงโจทย์ ลองเทียบโค้ดกับโจทย์อีกที หรือกด ขอตัวช่วย'
    setResult({ ok: !!ok, text: ok ? goal.doneTh : wrong, no: (result?.no ?? 0) + 1 })
    if (!ok) return
    setHint(false)
    setIdx(idx + 1)
    if (idx + 1 >= lab.goals.length) onDone()
  }

  return (
    <section className="lab html-lab">
      <p className="lab-intro"><RichText text={lab.introTh} termIds={termIds} /></p>
      <div className="lab-goal">
        <strong>{finished ? 'ครบทุกข้อแล้ว 🎉' : `ข้อ ${idx + 1} จาก ${lab.goals.length}`}</strong>
        <p className="lab-task">{finished ? 'ลองแก้เล่นต่อได้ตามใจเลย' : goal.taskTh}</p>
        {!finished && <button type="button" onClick={() => setHint(true)}>ขอตัวช่วย</button>}
        {hint && !finished && <p className="lab-hint">{goal.hintTh}</p>}
      </div>
      {result && <div key={result.no} className={`lab-result ${result.ok ? 'ok' : 'bad'} pop-in`} role="status"><RichBlock text={result.text} termIds={termIds} lead={result.ok ? 'ผ่าน! 🎉' : undefined} /></div>}
      <div className="html-grid">
        <label>
          <span>{lab.codeTh ?? 'โค้ด HTML'} (พิมพ์แก้ได้เลย)</span>
          <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
        </label>
        <div>
          <span>หน้าเว็บที่ browser วาด</span>
          {/* ไม่มี allow-same-origin: โค้ดผู้เรียนแตะข้อมูลของแอปไม่ได้ / ไม่มี wrap = ห้ามรัน script ด้วย
              shortcut: loop ไม่รู้จบในโค้ดผู้เรียนทำให้หน้าค้างได้ ถ้าวันไหนสอน while ต้องใส่ตัวจับเวลา */}
          <iframe ref={frame} title="หน้าเว็บที่ browser วาด" sandbox={lab.wrap ? 'allow-scripts allow-forms' : ''} srcDoc={labPage(lab, shown)} />
        </div>
      </div>
      {lab.wrap && (
        <div className="html-console" role="log" aria-label="Console">
          <span>Console</span>
          {logs.length === 0 ? <p className="empty">ยังไม่มีข้อความ</p> : logs.map((l, i) => <p key={i} className={l.kind}>{l.text}</p>)}
        </div>
      )}
      <p className="html-actions">
        {!finished && <button type="button" className="html-check" disabled={busy} onClick={() => void check()}>{busy ? 'กำลังตรวจ…' : 'ตรวจโค้ด'}</button>}
        <button type="button" onClick={() => { setCode(lab.start); setResult(undefined) }}>คืนโค้ดเริ่มต้น</button>
      </p>
    </section>
  )
}
