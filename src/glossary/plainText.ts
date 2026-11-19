/**
 * ข้อความแบบแชท (RichBlock) → ข้อความล้วนสำหรับอ่านออกเสียง
 * ตัด "- " "> " ** และ emoji ออก รวมทุกบรรทัดเป็นประโยคเดียว และอ่าน " = " ว่า "คือ"
 */
export function plainText(s: string): string {
  return s.split('\n').map((l) => l.trim().replace(/^[->]\s+/, '')).filter(Boolean).join(' ')
    .replace(/\*\*/g, '')
    .replace(/\s=\s/g, ' คือ ')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}
