// node gemini-tts.mjs <lesson> [voice]  -> audio-<voice>/<lesson>-NN.wav   |   node gemini-tts.mjs test  -> checks the splitter, no API call
// node gemini-tts.mjs <lesson> <voice> reviewed  -> also cut the sections marked CHECK, after looking at their pauses
// Needs GEMINI_API_KEY in the environment. Free tier: 3 requests a minute, 10 a day, so one request reads up to 12 lines (whole sections), cut at the pauses.
// Re-run to continue: finished lines are skipped, and a saved raw-NN.wav is cut again without a new request.
import fs from 'node:fs';import path from 'node:path';
const [lesson,voice='Achird',mode]=process.argv.slice(2),key=process.env.GEMINI_API_KEY,dir=import.meta.dirname;
const lines=lesson==='test'?[]:JSON.parse(fs.readFileSync(path.join(dir,'../../src/content/clips',`${lesson}.json`),'utf8')).lines;
const say=l=>l.s??l.c;
const style='พี่ชายใจดีติวหนังสือให้น้อง พูดภาษาไทยเป็นธรรมชาติ อบอุ่น ชัดเจน จังหวะสบาย ๆ ไม่เร่ง เว้นเงียบ 2 วินาทีระหว่างย่อหน้า';
const nn=i=>String(i).padStart(2,'0');
function readWav(b){if(b.toString('latin1',0,4)!=='RIFF')throw Error('not a WAV');let p=12,rate,ch,bits;for(;;){const id=b.toString('latin1',p,p+4),n=b.readUInt32LE(p+4);if(id==='fmt '){ch=b.readUInt16LE(p+10);rate=b.readUInt32LE(p+12);bits=b.readUInt16LE(p+22)}if(id==='data'){if(ch!==1||bits!==16)throw Error(`unexpected WAV: ${ch} channels, ${bits} bit`);return{rate,pcm:b.subarray(p+8,Math.min(b.length,p+8+n))}}p+=8+n+n%2}}
function writeWav({rate,pcm}){const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);return Buffer.concat([h,pcm])}
// Returns the pieces and how long the chosen pauses are, next to the longest pause that was left inside a sentence.
// Which pauses are the line breaks: long ones, placed so that every piece is about as long as its text needs.
function split({rate,pcm},texts){const n=texts.length;
  const f=rate/50,loud=[];for(let i=0;(i+f)*2<=pcm.length;i+=f){let s=0;for(let k=0;k<f;k++)s+=pcm.readInt16LE((i+k)*2)**2;loud.push(Math.sqrt(s/f)>250)}
  const a=loud.indexOf(true),z=loud.lastIndexOf(true),gaps=[];for(let i=a,q=0;i<=z;i++){if(!loud[i])q++;else{if(q)gaps.push([i-q,i]);q=0}}
  const len=g=>g?(g[1]-g[0])/50:0,chars=texts.map(s=>s.length),unit=(z+1-a-gaps.reduce((s,g)=>s+g[1]-g[0],0))/chars.reduce((s,c)=>s+c,0);
  // best[j] = cheapest way to end line k at pause j
  const cost=(f0,t0,k)=>{let d=t0-f0;for(const g of gaps)if(g[0]>=f0&&g[1]<=t0)d-=g[1]-g[0];return 12*Math.log(Math.max(d,1)/(chars[k]*unit))**2};
  const cand=gaps.filter(g=>len(g)>=.2);let best=cand.map((g,j)=>({c:cost(a,g[0],0)-14*Math.min(len(g),1.2),path:[j]}));
  for(let k=1;k<n-1;k++)best=cand.map((g,j)=>{let b={c:Infinity,path:[]};for(let i=0;i<j;i++){const c=best[i].c+cost(cand[i][1],g[0],k)-14*Math.min(len(g),1.2);if(c<b.c)b={c,path:[...best[i].path,j]}}return b});
  const end=n>1?best.map((b,j)=>({...b,c:b.c+cost(cand[j][1],z+1,n-1)})).sort((x,y)=>x.c-y.c)[0]:{path:[]},cut=end.path.map(j=>cand[j]),rest=gaps.filter(g=>!cut.includes(g)).map(len);
  const from=[a,...cut.map(g=>g[1])],to=[...cut.map(g=>g[0]),z+1];
  return{shortest:Math.min(...cut.map(len)),next:Math.max(0,...rest),parts:from.map((s,i)=>({rate,pcm:pcm.subarray(Math.max(0,s-4)*f*2,Math.min(pcm.length,(to[i]+6)*f*2))}))}}
if(lesson==='test'){ // three 'sentences' of tone, each with a short inner pause, 1.5 s apart
  const rate=24000,tone=s=>{const b=Buffer.alloc(Math.round(rate*s)*2);for(let i=0;i<b.length/2;i++)b.writeInt16LE(Math.round(8000*Math.sin(i/9)),i*2);return b},quiet=s=>Buffer.alloc(rate*s*2);
  const r=split({rate,pcm:Buffer.concat([1,2,3].flatMap(s=>[tone(s),quiet(.4),tone(s),quiet(1.5)]))},['a','aa','aaa']);
  const got=r.parts.map(p=>p.pcm.length/rate/2);console.log(got);[2.4,4.4,6.4].forEach((w,i)=>{if(Math.abs(got[i]-w)>.25)throw Error('part '+i+' was cut in the wrong place')});
  console.log('ok');process.exit()}
if(!key){console.error('GEMINI_API_KEY is not set');process.exit(1)}
const out=path.join(dir,'audio-'+voice);fs.mkdirSync(out,{recursive:true});
const file=i=>path.join(out,`${lesson}-${nn(i)}.wav`),groups=[];
for(const v of new Set(lines.map(l=>l.v))){const ids=lines.flatMap((l,i)=>l.v===v&&!fs.existsSync(file(i))?[i]:[]),last=groups.at(-1);if(last&&last.length+ids.length<=12)last.push(...ids);else if(ids.length)groups.push(ids)}
let bad=0;
for(const ids of groups){
  const raw=path.join(out,`raw-${lesson}-${nn(ids[0])}.wav`),text=ids.map(i=>say(lines[i])).join('\n\n');
  const body={model:'gemini-3.8-flash-tts',input:[{type:'user_input',content:[{type:'text',text,annotations:[{type:'speech_metadata',style}]}]}],response_format:{type:'audio'},generation_config:{speech_config:[{voice}]}};
  for(let tries=1;!fs.existsSync(raw);tries++){
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'x-goog-api-key':key,'content-type':'application/json'},body:JSON.stringify(body)});
    if(r.ok){
      const audio=(await r.json()).steps?.filter(s=>s.type==='model_output').flatMap(s=>s.content).filter(c=>c.type==='audio').at(-1);
      const wav=Buffer.from(audio?.data??'','base64');readWav(wav);fs.writeFileSync(raw,wav);await new Promise(s=>setTimeout(s,21000));break}
    const msg=(await r.text()).slice(0,500);
    if((r.status===429&&!msg.includes('per day')||r.status>=500)&&tries<3){await new Promise(s=>setTimeout(s,40000));continue}
    console.error(`lines ${ids}: HTTP ${r.status}`,msg);process.exit(1)}
  const r=split(readWav(fs.readFileSync(raw)),ids.map(i=>say(lines[i])));
  const secs=r.parts.map(p=>p.pcm.length/p.rate/2),speed=secs.map((s,k)=>say(lines[ids[k]]).length/s),mid=[...speed].sort((a,b)=>a-b)[speed.length>>1];
  // a wrong cut shows up as a piece far too short or too long for its text
  if(mode!=='reviewed'&&(r.parts.length!==ids.length||(ids.length>1&&r.shortest<r.next+.15)||speed.some(s=>s>mid*1.8||s<mid/1.8))){bad++;console.log(`CHECK lines ${ids}: breaks ${r.shortest}s, inner ${r.next}s, seconds ${secs.map(s=>s.toFixed(1))} (kept ${path.basename(raw)}, not cut)`);continue}
  r.parts.forEach((p,k)=>fs.writeFileSync(file(ids[k]),writeWav(p)));console.log(`lines ${ids}: seconds ${secs.map(s=>s.toFixed(1))}`)}
console.log('done',fs.readdirSync(out).filter(f=>f.startsWith(lesson)).length,'files, sections to check:',bad);process.exit(bad?1:0);
