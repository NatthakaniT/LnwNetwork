import { useRef, useState } from 'react'
import type { Clip } from '../content/types'
import { RichText } from '../glossary/RichText'
import './ScenePlayer.css'

interface Props { lessonId: string; clip: Clip; onFinished: () => void; termIds?: string[] }

/** คลิปสรุปบท (คำบรรยายอยู่ในภาพ) + ปุ่มกระโดดไปแต่ละช่วง + ข้อความเต็มไว้อ่านทวน */
export function ClipPlayer({ lessonId, clip, onFinished, termIds = [] }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const chapters = Object.entries(clip.chapters).map(([id, titleTh]) => {
    const lines = clip.lines.filter((l) => l.v === id)
    return { id, titleTh, lines, start: lines[0]?.t ?? 0 }
  })
  const line = clip.lines.reduce((at, l, i) => (time >= l.t ? i : at), 0)
  const now = chapters.reduce((at, c, i) => (time >= c.start ? i : at), 0)

  const play = () => { video.current?.play()?.catch(() => { /* เบราว์เซอร์ไม่ให้เล่นเอง ผู้เรียนกดเล่นได้ */ }) }
  const toggle = () => { if (playing) video.current?.pause(); else play() }
  const seek = (to: number) => { if (video.current) { video.current.currentTime = to; setTime(to) } }
  const jump = (to: number) => { seek(to); play() }

  return (
    <section aria-label="คลิปสรุปบทเรียน" className="sp">
      {failed ? (
        <p role="status">คลิปเปิดไม่ขึ้น อ่านข้อความด้านล่างแทนได้เลย แล้วไปขั้นต่อไปได้</p>
      ) : (
        <>
          <ol className="sp-chips" aria-label="เลือกช่วงของคลิป">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button type="button" className={i === now ? 'on' : i < now ? 'done' : undefined} aria-current={i === now ? 'step' : undefined} onClick={() => jump(c.start)}>
                  {`${i + 1} · ${c.titleTh}`}
                </button>
              </li>
            ))}
          </ol>
          <video
            ref={video}
            className="sp-clip"
            src={`${import.meta.env.BASE_URL}clips/${lessonId}.mp4`}
            muted={!clip.voiced}
            playsInline
            preload="metadata"
            aria-label={`คลิปสรุปบทเรียน ${clip.voiced ? 'มีเสียงพากย์' : 'ไม่มีเสียง'}`}
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onEnded={onFinished}
            onError={() => { setFailed(true); onFinished() }}
          />
          {/* ปุ่มอยู่นอกภาพ เพราะแถบควบคุมของเบราว์เซอร์ทับคำบรรยายตอนกดหยุดอ่าน */}
          <input type="range" className="sp-clip-bar" aria-label="เลื่อนตำแหน่งคลิป" min={0} max={clip.seconds} step={0.1} value={time} onChange={(e) => seek(Number(e.target.value))} />
          <div className="sp-controls">
            <button type="button" className="sp-btn sp-btn-primary" onClick={toggle}>{playing ? '⏸ หยุด' : '▶ เล่น'}</button>
            <button type="button" className="sp-btn" disabled={line === 0} onClick={() => jump(clip.lines[line - 1].t)}>⏮ ประโยคก่อน</button>
            <button type="button" className="sp-btn" disabled={line === clip.lines.length - 1} onClick={() => jump(clip.lines[line + 1].t)}>⏭ ประโยคต่อไป</button>
            <button type="button" className="sp-btn" onClick={() => { video.current?.requestFullscreen?.()?.catch(() => { /* เครื่องไม่รองรับ */ }) }}>⛶ เต็มจอ</button>
          </div>
          <p className="sp-clip-hint">{clip.voiced ? 'คลิปนี้มีเสียงพากย์ เปิดเสียงฟังได้เลย ตามไม่ทันกดหยุดหรือย้อนประโยคได้' : 'คลิปนี้ไม่มีเสียง คำอธิบายอยู่ในภาพ อ่านไม่ทันกดหยุดได้เลย'}</p>
        </>
      )}
      <details className="sp-text" open={failed}>
        <summary>อ่านเป็นข้อความ</summary>
        {chapters.map((c) => (
          <div key={c.id}>
            <h3>{c.titleTh}</h3>
            {c.lines.map((l) => <p key={l.t}><RichText text={l.c} termIds={termIds} /></p>)}
          </div>
        ))}
      </details>
    </section>
  )
}
