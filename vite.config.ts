/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Node 25+ มี localStorage ของตัวเองเป็น global ซึ่งบัง localStorage ของ jsdom ในเทสต์
// จึงปิดมันใน worker ของ vitest (Node ที่เก่ากว่าไม่รู้จัก flag นี้ เลยใส่เฉพาะ 25 ขึ้นไป)
// (อ่าน process ผ่าน globalThis เพราะ tsconfig ไม่ได้โหลด type ของ Node)
const nodeVersion =
  (globalThis as { process?: { versions?: { node?: string } } }).process?.versions?.node ?? '0'
const nodeMajor = Number(nodeVersion.split('.')[0])
const testExecArgv = nodeMajor >= 25 ? ['--no-experimental-webstorage'] : []

export default defineConfig(({ mode }) => ({
  // GitHub Pages เสิร์ฟใต้ /LnwNetwork/ (build ด้วย --mode pages); start.bat ใช้ '/'
  base: mode === 'pages' ? '/LnwNetwork/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    css: false,
    poolOptions: {
      forks: { execArgv: testExecArgv },
    },
  },
}))
