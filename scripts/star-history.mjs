// Build a self-contained chart from GitHub's timestamps for current stars.
// No names, profiles, credentials or API responses are written to disk.
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const start = '2026-12-30'
const dateString = iso => new Date(iso).toLocaleDateString('en-US',{
  month:'short', day:'numeric', year:'numeric', timeZone:'UTC'
})
const label=(x,y,value,style='')=>'<text x="'+x+'" y="'+y+'" '+style+'>'+value+'</text>'

export async function getStars(repo, token, request=fetch){
  assert(/^[\w.-]+\/[\w.-]+$/.test(repo),'Expected owner/repo')
  const headers={Accept:'application/vnd.github.star+json','User-Agent':'PaperScope-Star-History'}
  if(token) headers.Authorization='Bearer '+token
  const timestamps=[]
  for(let page=1;;page++){
    const res=await request('https://api.github.com/repos/'+repo+'/stargazers?per_page=100&page='+page,
      {headers,redirect:'error',signal:AbortSignal.timeout(20000)})
    if(!res.ok)throw Error('GitHub returned HTTP '+res.status+'. The existing chart has been kept.')
    const items=await res.json()
    assert(Array.isArray(items))
    for(const item of items){
      assert(typeof item.starred_at==='string'&&Number.isFinite(Date.parse(item.starred_at)),'Missing star timestamp')
      timestamps.push(item.starred_at)
    }
    if(items.length<100||!res.headers.get('link')?.includes('rel="next"'))break
  }
  return timestamps
}

export function chart(stars){
  const n=stars.length
  const counts=new Map()
  for(const iso of stars){
    const day=new Date(iso).toISOString().slice(0,10)
    counts.set(day,(counts.get(day)||0)+1)
  }
  const days=[...counts.keys()].sort()
  const first=days[0]<start?days[0]:start
  const last=days.at(-1)||first
  const total=n.toLocaleString('en-US')+' GitHub '+(n===1?'star':'stars')
  const parts=[
    '<svg xmlns="http://www.w3.org/2000/svg" width="840" height="260" viewBox="0 0 840 260" role="img" aria-labelledby="chart-title desc">',
    '<title id="chart-title">Awesome Visual Security Papers · '+total+'</title>',
    '<desc id="desc">'+(n?'GitHub stars by date, grouped by UTC day. Only current stars count.':'The collection has no stars yet. The first star will start the curve.')+'</desc>',
    '<style>text{font-family:system-ui,Arial,sans-serif;font-size:20px;fill:#536586}.bold{font-size:27px;font-weight:700;fill:#14264b}.line{stroke:#d8e2f3;stroke-width:1.4}.bg{fill:#f6f9ff;stroke:#dbe5f6}@media(prefers-color-scheme:dark){text{fill:#afbed9}.bold{fill:#f3f6ff}.line{stroke:#30405c}.bg{fill:#121d32;stroke:#2a3b55}}</style>',
    '<rect x="1" y="1" width="838" height="258" rx="20" class="bg"/>',
    '<path d="m46 19 5 11 12 1.5-9 8.3 2.4 12-10.4-6-10.5 6 2.5-12-9-8.3L41 30Z" fill="#ffbf36"/>',
    label(77,46,total,'class="bold"'),
    label(805,44,'Awesome Visual Security Papers','text-anchor="end"')
  ]
  const x0=76,x1=796,y0=202,top=82
  const steps=Math.min(n||1,3), tick=Math.ceil((n||1)/steps)
  const y=v=>+(y0-(y0-top)*v/(steps*tick)).toFixed(2)
  for(let i=0;i<=steps;i++){
    const level=i*tick, yPos=y(level)
    parts.push('<path d="M76 '+yPos+'H796" class="line"'+(i?' stroke-dasharray="5 6"':'')+'/>',
      label(60,yPos+7,level,'text-anchor="end"'))
  }
  const point=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="12" fill="#ff715c" opacity=".18"/><circle cx="'+x+'" cy="'+y+'" r="5.5" fill="#f85c4a"/>'
  if(!n){
    parts.push(point(x0,y0),label(435,135,'Waiting for the first star','text-anchor="middle" class="bold"'),
        label(435,165,'Star the collection on GitHub to start the curve.','text-anchor="middle"'))
  }else{
    const span=Date.parse(last)-Date.parse(first)
    let value=0,d='M76 202',endX=x0
    for(const day of days){
      value+=counts.get(day)
      endX=span?Math.round(x0+(x1-x0)*(Date.parse(day)-Date.parse(first))/span):x0
      d+='H'+endX+'V'+y(value)
    }
    parts.push('<path d="'+d+'V202H76Z" fill="#ff715c" opacity=".10"/>',
       '<path d="'+d+'" fill="none" stroke="#fa6352" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>',point(endX,y(n)))
    if(!span)parts.push(label(435,147,'First day of stars','text-anchor="middle"'))
  }
  parts.push(label(76,237,dateString(first)))
  if(last!==first)parts.push(label(796,237,dateString(last),'text-anchor="end"'))
  parts.push('</svg>','')
  return parts.join('\n')
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const repo=process.env.GITHUB_REPOSITORY||'xarryon/Awesome-Visual-Security-Papers'
  const times=await getStars(repo,process.env.GITHUB_TOKEN)
  writeFileSync(new URL('../docs/star-history.svg',import.meta.url),chart(times))
  console.log('Chart updated from '+times.length+' current stars.')
}
