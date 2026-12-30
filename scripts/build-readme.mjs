import {readFileSync, writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const root = new URL('../', import.meta.url)
const input = readFileSync(new URL('docs/data.js',root),'utf8')
const papers = JSON.parse(input.slice(input.indexOf('['),input.lastIndexOf(']')+1))
const updated = process.argv[2] ?? '2026-12-30'
assert(/^\d{4}-\d{2}-\d{2}$/.test(updated),'Use YYYY-MM-DD for the review date')
const reviewDate = new Date(updated+'T00:00:00Z')
assert.equal(reviewDate.toISOString().slice(0,10),updated)
const dateLabel = reviewDate.toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})
const repo = 'https://github.com/xarryon/Awesome-Visual-Security-Papers'
const email = 'solaryang9@gmail.com'
const types = {d:'AI-Generated Content Detection',p:'Privacy Protection',w:'Visual Watermarking'}
const dots = {d:'🔵',p:'🟢',w:'🟣'}
const clean = s => s.replaceAll('|','\\|').replaceAll('[','\\[').replaceAll(']','\\]').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link = (label,url) => '['+clean(label)+']('+url.replaceAll('(','%28').replaceAll(')','%29')+')'
const key = s => s.toLowerCase().replace(/[^a-z0-9]/g,'')
const tally = n => n+' '+(n===1?'paper':'papers')
const venues = ['ACM MM','CVPR','ICCV','ECCV','NeurIPS','ICML','ICLR','AAAI','IJCAI','USENIX Security','ACM CCS','IEEE S&P','NDSS']
const years = [...new Set(papers.map(r=>r.year))].sort((a,b)=>b-a)
const ids = new Set(), urls = new Set(), grouped = new Map()
for(const p of papers){
  assert(p.venue && p.title && p.authors && Number.isInteger(p.year) && Object.hasOwn(types,p.topic) && p.id && p.url && p.source && Array.isArray(p.tags),'Incomplete record for '+p.title)
  assert(!ids.has(p.id) && !urls.has(p.url),'Duplicate ID or URL for '+p.title)
  for(const u of [p.url,p.source,p.code,p.pdf].filter(Boolean))assert(new URL(u).protocol==='https:' && !/[\s<>|]/.test(u),u)
  ids.add(p.id)
  urls.add(p.url)
  if(!venues.includes(p.venue))venues.push(p.venue)
  const k = key(p.venue)+p.year
  if(!grouped.has(k))grouped.set(k,[])
  grouped.get(k).push(p)
}
const current = venues.filter(v=>papers.some(p=>p.venue===v))
const lines=[]
const put=(...s)=>lines.push(...s)
const anchor=k=>'<a name="'+k+'"></a>'
const nav=(label,k)=>link(label,'#'+k)
put(anchor('top'),'','# Awesome Visual Security Papers&nbsp;<a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome" width="79"></a>','',
  '**Explore research on AI-generated image and video detection, privacy protection, and visual watermarking.**','',
  '![A magnifying glass examines a digital image, a robot holds a privacy shield, and a fingerprint marks a photo.](./docs/visual-security.png)','',
  '**'+tally(papers.length)+'** across **'+current.length+' conferences** · '+years.at(-1)+'–'+years[0]+' · Updated '+dateLabel,'',
  [nav('📚 Browse conferences','venues'),nav('🙌 Suggest a paper','contribute'),nav('✉️ Contact Us','contact'),nav('⭐ Star History','star-history')].join('　·　'),'',
  '| 🔍 AI Detection | 🛡️ Privacy Protection | 💧 Visual Watermarking |','| :--- | :--- | :--- |',
  '| Detect synthetic images and videos, spot deepfakes, and trace edits. | Hide identities and protect sensitive visual and training data. | Embed and detect watermarks, test robustness, and trace ownership. |','')
put(anchor('venues'),'','## 📚 Conference Index','',
  'Pick a paper count to jump to a conference. Open the conference, then choose a topic to see its papers. A dash means we haven’t indexed any papers for that edition yet.','',
  '| Conference | '+years.join(' | ')+' | Total |','| :--- | '+years.map(()=>':---:').join(' | ')+' | ---: |')
for(const v of [...current].sort((a,b)=>a.localeCompare(b,'en'))){
  const cells=years.map(y=>{const k=key(v)+y;return grouped.has(k)?nav(String(grouped.get(k).length),k):'—'})
  put('| **'+v+'** | '+cells.join(' | ')+' | '+papers.filter(x=>x.venue===v).length+' |')
}
for(const y of years){
 put('','## '+y,'')
 for(const v of current){
  const k=key(v)+y,rows=grouped.get(k)
  if(!rows)continue
  const title=v.replaceAll('&','&amp;')+' '+y
  put(anchor(k),'','<details>','<summary><strong>'+title+'</strong> · '+tally(rows.length)+'</summary>','')
  for(const [t,label] of Object.entries(types)){
    const subset=rows.filter(p=>p.topic===t)
    put(anchor(k+'-'+t),'','<details>','<summary>　'+dots[t]+' <strong>'+label+'</strong> · '+tally(subset.length)+'</summary>','')
    if(subset.length)put('| Paper | Keywords | Resources |','| :--- | :--- | :--- |')
    else put('No papers indexed here yet. '+nav('Suggest one','contribute')+'.')
    for(const r of subset){
      const res=[r.pdf&&link('PDF',r.pdf),r.code&&link('Code',r.code)].filter(Boolean)
      put('| '+link(r.title,r.url)+' | '+clean(r.tags.join(', '))+' | '+(res.join(' · ')||'—')+' |')
    }
    put('','</details>','')
  }
  put('</details>','')
 }
 put(nav('↑ Back to the conference index','venues'),'')
}
put('---','',anchor('contribute'),'','## 🙌 Suggest a Paper','',
  'Did we miss your paper or a favorite read? '+link('Open an issue',repo+'/issues/new')+' or send a '+link('pull request',repo+'/pulls')+'. Please include the title, authors, conference, year, topic, and a link to the paper or its conference listing. Code links are welcome too!','',
  anchor('contact'),'','## ✉️ Contact Us','',
  'Have a question, a correction, or an idea for a collaboration? Write to '+link(email,'mailto:'+email)+'.','',
  nav('↑ Back to Top','top'),'','---','',
  anchor('star-history'),'','## ⭐ Star History','',
  '[![GitHub stars over time for Awesome Visual Security Papers](./docs/star-history.svg)]('+repo+'/stargazers)','',
  nav('↑ Back to Top','top'),'')
const md=lines.join('\n')
assert.equal((md.match(/^<details>$/gm)||[]).length,grouped.size*4)
assert.equal((md.match(/^\| \[/gm)||[]).length,papers.length)
const anchors=[...md.matchAll(/<a name="([^"]+)"><\/a>/g)].map(m=>m[1])
assert(new Set(anchors).size===anchors.length)
for(const [,target] of md.matchAll(/\]\(#([^)]+)\)/g))assert(anchors.includes(target),'Missing anchor '+target)
assert(Buffer.byteLength(md)<500*1024,'Split the README by year before publishing')
const dest=new URL('README.md',root)
writeFileSync(dest,md)
console.log(fileURLToPath(dest),papers.length,'papers,',anchors.length,'anchors,',Buffer.byteLength(md),'bytes')
