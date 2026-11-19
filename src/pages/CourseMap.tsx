import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ccna } from '../content/courses'
import type { Course, Lesson, Part } from '../content/types'
import { firstOpenLesson, isUnlocked, loadProgress, percentComplete, progressText, totalLessons } from '../progress/progress'
import { PART_COLORS } from '../ui/contrast'
import { stickerText } from '../ui/sticker'
import { studyTime } from '../ui/studyTime'
import { clearedParts, courseXp, levelOf, stars } from '../game/game'

/** ★★☆ ของบทที่ผ่านแล้ว */
function Stars({ n }: { n: 1 | 2 | 3 }) {
  return (
    <span className="stars" aria-label={`${n} ดาว`}>
      {'★'.repeat(n)}<span className="off" aria-hidden="true">{'★'.repeat(3 - n)}</span>
    </span>
  )
}
import './map.css'

interface Props {
  course?: Course
  parts?: Part[]
  storage?: Storage
  notice?: string | null
  onDismissNotice?: () => void
}

type ChipState = 'done' | 'now' | 'lock' | 'building'

/** แบ่งบทของภาคเป็นกลุ่มตาม groupTh เรียงตามที่เจอครั้งแรก ('' = หัวข้อหลักของภาค) */
export function roadmapGroups(ls: Lesson[]): [string, Lesson[]][] {
  const m = new Map<string, Lesson[]>()
  for (const l of ls) m.set(l.groupTh ?? '', [...(m.get(l.groupTh ?? '') ?? []), l])
  return [...m]
}

/** แยกหัวข้อหลักไว้ตรงกลาง แล้วแจกกลุ่มหัวข้อย่อยไปซ้ายหรือขวา ฝั่งไหนมีบทน้อยกว่าได้กลุ่มถัดไป (กลุ่มแรกไปขวา) */
export function roadmapSides(ls: Lesson[]) {
  const groups = roadmapGroups(ls)
  const main = groups.find(([g]) => g === '')?.[1] ?? []
  const left: [string, Lesson[]][] = []
  const right: [string, Lesson[]][] = []
  const size = (gs: [string, Lesson[]][]) => gs.reduce((n, [, xs]) => n + xs.length, 0)
  for (const g of groups) if (g[0]) (size(right) <= size(left) ? right : left).push(g)
  return { main, left, right }
}

export function CourseMap({ course = ccna, parts = course.parts, storage, notice, onDismissNotice }: Props) {
  const [progress] = useState(() => loadProgress(storage, course.storageKey))
  const pct = percentComplete(parts, progress)
  const started = !!progress.lastLesson || progress.completed.length > 0
  const continueId = started ? firstOpenLesson(parts, progress) : undefined
  const lv = levelOf(courseXp(parts, progress))
  const readyIn = (p: Part) => p.lessons.filter((l) => l.status === 'ready').length
  const readyCount = totalLessons(parts)
  const starCount = progress.completed
    .filter((id) => parts.some((p) => p.lessons.some((l) => l.id === id)))
    .reduce((s, id) => s + stars(progress.scores?.[id]), 0)

  const stateOf = (l: Lesson): ChipState => {
    if (l.status !== 'ready') return 'building'
    if (progress.completed.includes(l.id)) return 'done'
    return isUnlocked(l.id, parts, progress) ? 'now' : 'lock'
  }

  const label = (l: Lesson) => (l.analogyTh ? `${l.titleTh} (${l.analogyTh})` : l.titleTh)

  const time = (l: Lesson) => <small className="l-time">⏱ {studyTime([l])}</small>

  const chip = (l: Lesson) => {
    const s = stateOf(l)
    if (s === 'done') return <a key={l.id} className="l done" href={`#/lesson/${l.id}`}>✅ {label(l)} <Stars n={stars(progress.scores?.[l.id])} />{time(l)}</a>
    if (s === 'now') return <a key={l.id} className="l now" href={`#/lesson/${l.id}`}>▶ {label(l)}{time(l)}</a>
    if (s === 'building') {
      return <span key={l.id} className="l building">{label(l)} <small>กำลังทำ</small></span>
    }
    return <span key={l.id} className="l lock">🔒 {label(l)}{time(l)}</span>
  }

  /** ผังแบบ roadmap: ซ้าย = กลุ่มหัวข้อย่อย, กลาง = ชื่อภาคบนเส้นหลัก + หัวข้อหลัก, ขวา = กลุ่มหัวข้อย่อย */
  const roadmapBody = (p: Part, head: ReactNode) => {
    const { main, left, right } = roadmapSides(p.lessons)
    const side = (gs: [string, Lesson[]][], cls: string) => (
      <div className={`rm-side ${cls}`}>
        {gs.map(([g, ls]) => <div className="rm-group" key={g}><h3>{g}</h3><div className="ls">{ls.map(chip)}</div></div>)}
      </div>
    )
    return (
      <div className={`rm-body${left.length + right.length ? '' : ' rm-body--solo'}`}>
        {side(left, 'rm-left')}
        <div className="rm-center">
          {head}
          {main.length > 0 && <div className="ls rm-main">{main.map(chip)}</div>}
        </div>
        {side(right, 'rm-right')}
      </div>
    )
  }

  const partStyle = (n: number) => {
    const c = PART_COLORS[n] ?? PART_COLORS[((n % 7) + 7) % 7]
    return { '--part': c.bg, '--part-fg': c.fg } as CSSProperties
  }

  return (
    <main className="map-page map-page--home tech-bg">
      {notice && (
        <p className="notice pop-in" role="status">
          <span>{notice}</span>
          <button type="button" className="btn small" onClick={onDismissNotice}>ปิด</button>
        </p>
      )}
      <header className="map-head">
        <span className="sticker">{stickerText(parts, progress)}</span>
        <p className="hud-tag rise"><span className="dot" aria-hidden="true" />Stage select // {course.id}</p>
        <h1 className="rise">เรียน {course.titleTh} <span className="h1-line">{course.taglineTh}</span></h1>
        <p className="map-progress-text rise d1">{progressText(parts, progress)}</p>
        <div className="bar rise d1" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <div style={{ width: `${pct}%` }} />
        </div>
        <p className="map-actions rise d2">
          {continueId && <a className="btn primary" href={`#/lesson/${continueId}`}>เรียนต่อ</a>}
          <a className="btn" href="#/">← เลือกวิชา</a>
          <a className="btn" href={`#/c/${course.id}/glossary`}>📖 คลังศัพท์</a>
        </p>
      </header>
      <section className="hud-stats rise d2" aria-label={`สถานะในวิชา ${course.titleTh}`}>
        <div className="stat stat-level">
          <span className="stat-label">Level</span>
          <strong className="stat-value">LV {lv.level}</strong>
          <span className="stat-sub">{lv.into} / {lv.need} XP ไปเลเวลถัดไป</span>
        </div>
        <div className="stat">
          <span className="stat-label">Stars</span>
          <strong className="stat-value">★ {starCount}/{readyCount * 3}</strong>
          <span className="stat-sub">เต็มได้ 3 ดาว · 90% ได้ 2 ดาว</span>
        </div>
        <div className="stat">
          <span className="stat-label">Stages cleared</span>
          <strong className="stat-value">{clearedParts(parts, progress)}/{parts.filter(readyIn).length}</strong>
          <span className="stat-sub">ภาคที่ผ่านครบทุกบทที่เปิดแล้ว</span>
        </div>
      </section>
      <div className={course.layout === 'roadmap' ? 'map map--roadmap' : 'map'}>
        {parts.map((p) => {
          const states = p.lessons.map(stateOf)
          const locked = !states.some((s) => s === 'done' || s === 'now')
          const cleared = states.includes('done') && !states.some((s) => s === 'now' || s === 'lock')
          const head = (
            <>
              <div className="part-top">
                <small className="part-no">Stage {String(p.part).padStart(2, '0')} · ภาค {p.part}</small>
                {locked && <span className="lock-pill">🔒 ยังไม่ถึง</span>}
                {cleared && <span className="clear-pill">✓ Cleared</span>}
              </div>
              <h2>{p.titleTh}</h2>
              <div className="why">{p.examDomain}</div>
              {readyIn(p) > 0 && <div className="part-time">⏱ {studyTime(p.lessons)}</div>}
            </>
          )
          return (
            <section className={`part part-card rise${locked ? ' locked' : ''}`} key={p.part} style={partStyle(p.part)}>
              {course.layout !== 'roadmap' && head}
              {course.layout === 'roadmap' ? roadmapBody(p, head) : <div className="ls">{p.lessons.map(chip)}</div>}
            </section>
          )
        })}
      </div>
    </main>
  )
}
