import { Fragment } from 'react'
import type { ReactNode } from 'react'
import { RichText } from './RichText'
import type { GlossaryTerm } from '../content/types'

/**
 * ข้อความบทเรียนแบบจัดรูปแบบเหมือนแชท (ใช้กับอยากรู้ลึก เฉลยคำถาม โน้ตก่อนดูคลิป คำโค้ชในห้องทดลอง)
 * บรรทัดขึ้นต้น "- " = bullet / "> " = กล่องเน้น / **คำ** = ตัวหนา / บรรทัดอื่น = ย่อหน้า
 * ข้อความเดิมที่ไม่มีเครื่องหมายพวกนี้ ได้ย่อหน้าเดียวเหมือนเดิม
 */
export type Block = { kind: 'p' | 'li' | 'note'; text: string }

export function parseBlocks(text: string): Block[] {
  return text.split('\n').map((l) => l.trim()).filter(Boolean).map((l): Block => {
    if (l.startsWith('- ')) return { kind: 'li', text: l.slice(2) }
    if (l.startsWith('> ')) return { kind: 'note', text: l.slice(2) }
    return { kind: 'p', text: l }
  })
}

function Inline({ text, termIds, terms }: { text: string; termIds: string[]; terms?: GlossaryTerm[] }) {
  // ตำแหน่งคี่ = ข้อความใน **...**
  return <>{text.split(/\*\*(.+?)\*\*/).map((s, i) => (i % 2
    ? <strong key={i}><RichText text={s} termIds={termIds} terms={terms} /></strong>
    : <Fragment key={i}><RichText text={s} termIds={termIds} terms={terms} /></Fragment>))}</>
}

interface Props { text: string; termIds: string[]; lead?: ReactNode; terms?: GlossaryTerm[] }

/** lead = ข้อความนำหน้าบรรทัดแรก เช่น 📌 หรือ "ถูกต้อง! 🎉" */
export function RichBlock({ text, termIds, lead, terms }: Props) {
  const blocks = parseBlocks(text)
  const out: ReactNode[] = []
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]
    const first = i === 0 && lead ? <>{lead} </> : null
    if (b.kind === 'li') {
      const items: Block[] = []
      while (blocks[i]?.kind === 'li') items.push(blocks[i++])
      i--
      if (first) out.push(<p key={`lead${i}`}>{lead}</p>)
      out.push(<ul key={i}>{items.map((it, j) => <li key={j}><Inline text={it.text} termIds={termIds} terms={terms} /></li>)}</ul>)
    } else if (b.kind === 'note') {
      out.push(<div key={i} className="rich-note">{first}<Inline text={b.text} termIds={termIds} terms={terms} /></div>)
    } else {
      out.push(<p key={i}>{first}<Inline text={b.text} termIds={termIds} terms={terms} /></p>)
    }
  }
  return <div className="rich">{out}</div>
}
