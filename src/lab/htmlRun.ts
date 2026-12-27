import type { HtmlLab } from '../content/types'

const js = (s: string) => JSON.stringify(s).replace(/</g, '\\u003c')

// ส่งข้อความ console.log และ error จากหน้าเว็บของผู้เรียนออกมาให้แอปโชว์
const REPORT = `const logs=[],say=(k,a)=>{const t=a.map(x=>{if(typeof x==='string')return x;if(x instanceof Error)return String(x);try{return JSON.stringify(x)??String(x)}catch{return String(x)}}).join(' ');logs.push(t);parent.postMessage({kind:k,text:t},'*')};
for(const k of['log','error']){const o=console[k];console[k]=(...a)=>{o.apply(console,a);say(k,a)}}
addEventListener('error',e=>{if(e.message)say('error',[e.message]);else if(/^(SCRIPT|LINK)$/.test(e.target.tagName))say('error',['โหลดไฟล์จากอินเทอร์เน็ตไม่ได้ ห้องทดลองนี้ต้องต่อเน็ต'])},true);
addEventListener('unhandledrejection',e=>say('error',['Uncaught (in promise) '+e.reason]));`

/** หน้าเว็บของโค้ดผู้เรียน (ใส่ใน iframe ที่ sandbox แล้วเท่านั้น) / base _blank ทำให้กดลิงก์แล้วไม่หลุดออกจากช่องนี้ */
export function labPage(lab: HtmlLab, code: string, extra = ''): string {
  const body = lab.wrap ? lab.wrap.split('{{code}}').join(code) : code
  return `<base target="_blank">${lab.wrap || extra ? `<script>{${REPORT}${extra}}</script>` : ''}${body}`
}

/** หน้าเดียวกัน แต่พอโหลดเสร็จจะรัน check แล้วส่ง { ok } กลับมา ตัวตรวจอยู่ก่อนโค้ดผู้เรียน โค้ดที่ลืมปิด tag จึงกลืนมันไม่ได้
 *  ใน check ใช้ได้: code, logs, $, $$, css(el, prop), type(el, ข้อความ), wait(ms), until(fn) */
export function checkPage(lab: HtmlLab, code: string, check: string): string {
  return labPage(lab, code, `
const code=${js(code)},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],css=(e,p)=>getComputedStyle(e).getPropertyValue(p),wait=ms=>new Promise(r=>setTimeout(r,ms));
const type=(e,v)=>{Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),'value').set.call(e,v);for(const n of['input','change'])e.dispatchEvent(new Event(n,{bubbles:true}))};
const until=async f=>{for(const end=Date.now()+4000;;await wait(100)){const v=f();if(v)return v;if(Date.now()>end)return false}};
addEventListener('load',async()=>{await wait(60);let ok=false;try{ok=!!(await(async()=>(${check}))())}catch{}parent.postMessage({ok},'*')});`)
}

/** รันโค้ดในหน้าเว็บใหม่ที่มองไม่เห็น แล้วตอบว่าผ่านไหม (undefined = รอเกิน 20 วินาที) */
export function runCheck(lab: HtmlLab, code: string, check: string): Promise<boolean | undefined> {
  return new Promise((resolve) => {
    const f = document.createElement('iframe')
    f.setAttribute('sandbox', 'allow-scripts allow-forms') // ไม่มี allow-same-origin: โค้ดในนี้แตะข้อมูลของแอปไม่ได้
    f.setAttribute('aria-hidden', 'true')
    f.tabIndex = -1
    f.style.cssText = 'position:fixed;left:-2000px;top:0;width:800px;height:600px;border:0'
    const end = (ok?: boolean) => {
      clearTimeout(limit)
      window.removeEventListener('message', onMessage)
      f.remove()
      resolve(ok)
    }
    const onMessage = (e: MessageEvent) => {
      if (e.source === f.contentWindow && typeof e.data?.ok === 'boolean') end(e.data.ok)
    }
    const limit = setTimeout(end, 20000)
    window.addEventListener('message', onMessage)
    f.srcdoc = checkPage(lab, code, check)
    document.body.append(f)
  })
}
