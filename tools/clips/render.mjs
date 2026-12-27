// node tools/clips/render.mjs <รหัสบท>             -> public/clips/<รหัสบท>.mp4 (มีเสียงพากย์ ถ้าสร้างไว้แล้วด้วย gemini-tts.mjs)
// node tools/clips/render.mjs <รหัสบท> preview      -> tools/clips/out/<รหัสบท>-0.png ... ภาพทุกประโยค
// node tools/clips/render.mjs <รหัสบท> 'preview&at=.3' -> ภาพ ณ 30% ของทุกประโยค (ปกติ 65%)
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'

const dir = import.meta.dirname, root = path.join(dir, '../..'), [lesson, mode = ''] = process.argv.slice(2)
if (!/^[\w-]+$/.test(lesson ?? '')) throw new Error('ใส่รหัสบท เช่น p0-l1')
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const script = path.join(root, `src/content/clips/${lesson}.json`)

// เวลาของแต่ละประโยค = ความยาวเสียงพากย์ (ไม่มีเสียงก็คิดจากความยาวข้อความ) แล้วเขียนกลับลงไฟล์ให้หน้าเว็บใช้
const clip = JSON.parse(fs.readFileSync(script, 'utf8'))
const wav = i => path.join(dir, 'audio-Achird', `${lesson}-${String(i).padStart(2, '0')}.wav`)
const wavSeconds = f => { const b = fs.readFileSync(f); return (b.length - 44) / b.readUInt32LE(28) } // ไฟล์จาก gemini-tts.mjs หัวยาว 44 ไบต์เสมอ
clip.voiced = clip.lines.every((_, i) => fs.existsSync(wav(i)))
let t = 0.6
clip.lines = clip.lines.map(({ v, n, c, s, w }, i, all) => {
  const d = (clip.voiced ? wavSeconds(wav(i)) : Math.max(3.5, 1.8 + c.length * 0.075)) + (w ?? 0) // w = เวลาให้คิดคำตอบ
  const line = { v, n, c, s, w, t: +t.toFixed(2), d: +d.toFixed(2) }
  t += d + (all[i + 1] && all[i + 1].v !== v ? 0.9 : 0.35)
  return line
})
clip.seconds = +(t + 1).toFixed(2)
fs.writeFileSync(script, `{\n  "seconds": ${clip.seconds},\n  "voiced": ${clip.voiced},\n  "chapters": ${JSON.stringify(clip.chapters)},\n  "lines": [\n${clip.lines.map(l => '    ' + JSON.stringify(l)).join(',\n')}\n  ]\n}\n`)

fs.mkdirSync(path.join(dir, 'out'), { recursive: true })
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json' }
let child
const srv = http.createServer((q, s) => {
  const name = new URL(q.url, 'http://x').pathname
  if (q.method === 'POST') {
    const parts = []
    q.on('data', d => parts.push(d))
    q.on('end', () => {
      s.end()
      if (name === '/done') { console.log(`${clip.seconds} s`, clip.voiced ? 'มีเสียง' : 'ไม่มีเสียง'); return stop(0) }
      if (name === '/error') { console.error(Buffer.concat(parts).toString()); return stop(1) }
      const f = name === '/mp4' ? path.join(root, `public/clips/${lesson}.mp4`) : path.join(dir, 'out', path.basename(name))
      fs.mkdirSync(path.dirname(f), { recursive: true })
      fs.writeFileSync(f, Buffer.concat(parts))
      console.log('saved', f, (fs.statSync(f).size / 1e6).toFixed(1) + ' MB')
    })
    return
  }
  const fonts = path.join(root, 'node_modules/@fontsource/kanit/files')
  const f = name === '/script.json' ? script : name.startsWith('/voice/') ? wav(+path.basename(name)) : name.startsWith('/fonts/') ? path.join(fonts, path.basename(name)) : path.join(dir, path.normalize(name))
  if (!(f === script || f.startsWith(dir) || f.startsWith(fonts)) || !fs.existsSync(f)) { s.statusCode = 404; return s.end() }
  s.setHeader('content-type', types[path.extname(f)] ?? 'application/octet-stream')
  fs.createReadStream(f).pipe(s)
})
const stop = code => { child.kill(); srv.close(); srv.closeAllConnections(); process.exitCode = code; clearTimeout(limit) }
const limit = setTimeout(() => { console.error('หมดเวลา 10 นาที'); stop(1) }, 600000)
srv.listen(0, '127.0.0.1', () => {
  // ใช้การ์ดจอในตัว CPU: โปรแกรมอื่นมักใช้การ์ดจอแยกจนเต็ม แล้ว render ช้าลงหลายเท่า
  child = spawn(chrome, ['--headless=new', '--no-first-run', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--force_low_power_gpu',
    `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), 'clip-'))}`, `http://127.0.0.1:${srv.address().port}/clip.html?lesson=${lesson}&${mode}`], { stdio: 'ignore' })
})
