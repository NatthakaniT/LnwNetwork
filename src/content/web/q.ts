import type { LessonId, PrecheckQuestion, QuizQuestion } from '../types'

/** คำถามท้ายบทแบบย่อ: right = ลำดับข้อที่ถูก เริ่มนับจาก 0 */
export const q = (id: string, prompt: string, texts: string[], right: number, explainTh: string): QuizQuestion => ({
  id, layer: 'th', prompt, choices: texts.map((text, i) => ({ id: 'abcd'[i], text })), correct: ['abcd'[right]], explainTh,
})

/** คำถามเช็กพื้นฐานก่อนเรียน: reviewLesson = บทที่ควรกลับไปทวน */
export const pre = (reviewLesson: LessonId, id: string, prompt: string, texts: string[], right: number, explainTh: string): PrecheckQuestion => ({
  ...q(id, prompt, texts, right, explainTh), layer: 'th', reviewLesson,
})
