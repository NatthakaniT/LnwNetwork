import { describe, expect, it } from 'vitest'
import { plainText } from './plainText'

describe('plainText', () => {
  it('ตัดเครื่องหมายแบบแชทและ emoji ออก รวมเป็นประโยคเดียว และอ่าน = ว่า คือ', () => {
    expect(plainText('**🧠 ซีพียู = พ่อครัว**\n- 📜 อ่านคำสั่ง\n- 👨‍🍳 มีพ่อครัว\n> ⚠️ ระวัง'))
      .toBe('ซีพียู คือ พ่อครัว อ่านคำสั่ง มีพ่อครัว ระวัง')
  })
  it('ข้อความธรรมดาเหมือนเดิม', () => {
    expect(plainText('ลองนึกถึงครัว มีตู้เย็น')).toBe('ลองนึกถึงครัว มีตู้เย็น')
  })
})
