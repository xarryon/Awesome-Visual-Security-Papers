import {readFileSync, writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const root = new URL('.', import.meta.url)
const input = readFileSync(new URL('data.js',root),'utf8')
const papers = JSON.parse(input.slice(input.indexOf('['),input.lastIndexOf(']')+1))
const updated = process.argv[2] ?? '2026-12-30'
assert(/^\d{4}-\d{2}-\d{2}$/.test(updated),'请使用 YYYY-MM-DD 格式的更新日期')
const types = {d:'AI 生成检测', p:'隐私保护', w:'图像水印'}
const clean = s => s.replaceAll('|','\\|').replaceAll('[','\\[').replaceAll(']','\\]').replaceAll('<','&lt;').replaceAll('>','&gt;')
const link = (label,url) => '['+clean(label)+']('+url.replaceAll('(','%28').replaceAll(')','%29')+')'
const key = s => s.toLowerCase().replace(/[^a-z0-9]/g,'')
const counts = (a,t) => a.filter(x=>x.topic===t).length
const venues = ['ACM MM','CVPR','ICCV','ECCV','NeurIPS','ICML','ICLR','AAAI','IJCAI','USENIX Security','ACM CCS','IEEE S&P','NDSS']
const years = [...new Set(papers.map(r=>r.year))].sort((a,b)=>b-a)
const ids = new Set(), urls = new Set(), grouped = new Map()
for(const p of papers){
  assert(p.venue && p.title && p.authors && Number.isInteger(p.year) && Object.hasOwn(types,p.topic) && p.id && p.url && p.source && Array.isArray(p.tags),'请补全题录 '+p.title)
  assert(!ids.has(p.id) && !urls.has(p.url),'重复的 id 或论文链接 '+p.title)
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
put('# PaperScope · 视觉安全论文库','',
  '**AI 生成检测 · 隐私保护 · 图像水印**','',
  '按会议和年份整理图像与视频安全研究，收录论文原文、作者公开的代码和可核对的会议来源。','',
  '**'+papers.length+' 篇论文**　·　'+current.length+' 个会议　·　'+grouped.size+' 届　·　'+papers.filter(p=>p.code).length+' 条代码或项目链接　·　更新于 '+updated,'',
  '**[在线检索论文](https://xarryon.github.io/Awesome-Visual-Security-Papers/)**　·　'+nav('会议目录','venues')+'　·　'+nav('收录说明','scope')+'　·　'+nav('补充论文','contribute'),'',
  '| AI 生成检测 | 隐私保护 | 图像水印 |','| :--- | :--- | :--- |',
  '| '+Object.keys(types).map(t=>'**'+counts(papers,t)+' 篇**').join(' | ')+' |',
  '| 生成图像与视频检测、深度伪造、篡改定位和溯源 | 人脸匿名化、身份保护、视觉数据与生成模型隐私 | 水印嵌入与检测、鲁棒性和版权追踪 |','')
if(!grouped.has('acmmm2027'))put('> **[ACM MM 2027](https://2027.acmmm.org/) · 录用名单待公布**','>','> 会议将于 2027 年 11 月 8–12 日在香港举行。可先查看 '+nav('ACM MM 2026','acmmm2026')+' 的三个研究方向。','')
put(anchor('venues'),'','## 会议目录','','点击年份列中的篇数可跳到对应会议。表中仅统计本库收录量，横线表示本库暂无该届记录。','',
  '| 会议 | '+years.join(' | ')+' | 合计 |','| :--- | '+years.map(()=>':---:').join(' | ')+' | ---: |')
for(const v of current){
  const cells=years.map(y=>{const k=key(v)+y;return grouped.has(k)?nav(String(grouped.get(k).length),k):'—'})
  put('| **'+v+'** | '+cells.join(' | ')+' | '+papers.filter(x=>x.venue===v).length+' |')
}
put('',anchor('scope'),'','## 收录说明','',
  '每篇论文按主要方向计数一次，关键词可体现交叉研究。收录范围包括主会论文和正式数据集与评测赛道。各届覆盖程度不同，最终题名和作者信息以正式论文集为准。','',
  '整理参考 [Awesome AIGC Image/Video Detection](https://github.com/ant-research/Awesome-AIGC-Image-Video-Detection)。题录来自各会议论文集、[CVF](https://openaccess.thecvf.com/)、[DBLP](https://dblp.org/)、[OpenReview](https://openreview.net/)、[Paper Copilot](https://github.com/papercopilot/paperlists)、[Still Coming Soon](https://github.com/Calvin1989/still-coming-soon) 和作者预印本。','',
  anchor('contribute'),'','## 补充论文','','欢迎通过 Issue 或 Pull Request 补充论文。请附会议和年份、完整标题、作者、研究方向、论文链接及录用依据。如有公开代码，也欢迎一并提供。','')
for(const y of years)for(const v of current){
  const k=key(v)+y,rows=grouped.get(k)
  if(!rows)continue
  const tabs=Object.keys(types).filter(t=>counts(rows,t))
  put('---','',anchor(k),'','## '+v+' '+y,'',
    tabs.map(t=>nav(types[t]+' '+counts(rows,t)+' 篇',k+'-'+t)).join('　·　')+'　·　'+nav('回到会议目录','venues'),'')
  for(const t of tabs){
    put(anchor(k+'-'+t),'','### '+types[t]+' · '+counts(rows,t)+' 篇','','| 论文 | 关键词 | 资源 |','| :--- | :--- | :--- |')
    for(const r of rows.filter(p=>p.topic===t)){
      const res=[r.pdf&&link('PDF',r.pdf),r.code&&link('代码',r.code),r.source!==r.url&&link('出处',r.source)].filter(Boolean)
      put('| '+link(r.title,r.url)+' | '+clean(r.tags.join('、'))+' | '+(res.join(' · ')||'—')+' |')
    }
    put('')
  }
}
put(nav('回到会议目录','venues'),'')
const md=lines.join('\n')
const anchors=[...md.matchAll(/<a name="([^"]+)"><\/a>/g)].map(m=>m[1])
assert(new Set(anchors).size===anchors.length)
for(const [,target] of md.matchAll(/\]\(#([^)]+)\)/g))assert(anchors.includes(target),'缺少锚点 '+target)
assert(Buffer.byteLength(md)<500*1024,'README 超出 GitHub 展示上限，请按年份拆分')
const dest=new URL('README.md',root)
writeFileSync(dest,md)
console.log(fileURLToPath(dest),papers.length,'papers,',anchors.length,'anchors,',Buffer.byteLength(md),'bytes')
