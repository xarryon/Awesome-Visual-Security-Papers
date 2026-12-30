(() => {
'use strict';
const $ = id => document.getElementById(id);
const text = s => String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const path={
 mail:'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-1 2 9 6 9-6',
 star:'m12 2.2 3 6.25 6.9 1-5 4.85 1.18 6.85L12 18l-6.08 3.15L7.1 14.3l-5-4.85 6.9-1Z',
 layers:'M12 3 2 8l10 5 10-5-10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18',
 search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16.4 16.4 22 22',
 down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',x:'M6 6l12 12M6 18 18 6',
 bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z',
 download:'M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
 d:'M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M6 12s2.4-4 6-4 6 4 6 4-2.4 4-6 4-6-4-6-4Zm6 0h.01',
 p:'m12 2 8 3v6c0 5-3.2 8.7-8 11-4.8-2.3-8-6-8-11V5l8-3ZM8.5 12l2.5 2.5 4.5-5',
 w:'M12 2C9 6 4.5 10.4 4.5 14.5a7.5 7.5 0 0 0 15 0C19.5 10.4 15 6 12 2Zm-3.8 13a4 4 0 0 0 3.8 3.6',
 paper:'M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM13 2v6h6M8 12h7m-7 4h7',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 copy:'M9 8h11v13H9zM15 5V3H4v12h2',
 quote:'M4 5h6v8c0 3-2 5-5 6m-1-14v7h6m4-7h6v8c0 3-2 5-5 6m-1-14v7h6'
};
function icon(name,size=18){
 if(name==='github')return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .4A11.85 11.85 0 0 0 8.25 23.5c.6.1.81-.26.81-.57v-2.22c-3.32.72-4.02-1.4-4.02-1.4-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.72.08-.72 1.2.08 1.84 1.23 1.84 1.23 1.07 1.82 2.81 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.65-.3-5.44-1.33-5.44-5.9 0-1.31.47-2.38 1.23-3.21-.12-.3-.54-1.52.12-3.17 0 0 1-.32 3.28 1.23a11.4 11.4 0 0 1 5.97 0c2.27-1.55 3.28-1.23 3.28-1.23.65 1.65.24 2.87.12 3.17a4.6 4.6 0 0 1 1.22 3.2c0 4.59-2.8 5.6-5.46 5.9.43.37.81 1.1.81 2.23v3.25c0 .31.22.68.82.57A11.85 11.85 0 0 0 12 .4Z"/></svg>`;
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path[name]}"/></svg>`
}
document.querySelectorAll('[data-ico]').forEach(x=>x.innerHTML=icon(x.dataset.ico));
function draw(){
 const c=$('wave'),w=c.clientWidth,h=c.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
 if(!w||!h)return;
 c.width=w*dpr;c.height=h*dpr;
 const g=c.getContext('2d');g.scale(dpr*w/820,dpr*h/250);
 const sin=Math.sin,exp=Math.exp;
 const tone=x=>Math.max(0,Math.min(1,(x-180)/560));
 function surface(x,v){
   const t=x/820;
   const a=85*exp(-((t-.6-.13*v)**2)/.019);
   const b=57*exp(-((t-.96+.04*v)**2)/.018);
   const y=150+v*81-a*(1.34-.8*v)-b+sin(t*9.8+v*4.3-.9)*32-21*v;
   return y;
 }
 for(let j=0;j<52;j++){
   const v=j/51;
   g.beginPath();
   for(let x=0;x<830;x+=3)g.lineTo(x,surface(x,v));
   let grad=g.createLinearGradient(0,0,820,0);
   grad.addColorStop(.01,'rgba(0,154,171,0)');grad.addColorStop(.45,'rgba(27,119,222,.18)');grad.addColorStop(.7,'rgba(134,77,207,.18)');grad.addColorStop(.99,'rgba(236,85,44,.12)');
   g.strokeStyle=grad;g.lineWidth=.58;g.stroke();
   for(let i=0;i<135;i++){
    const x=i*6.55+v*14+10*sin(v*3+i*.04),y=surface(x,v);
    const a=Math.min(1,Math.max(0,(x-60)/320))*Math.min(1,Math.max(0,(255-y)/70));
    const weight=.48+.5*sin((i/135)*9-v*4.3+1.9);
    g.beginPath();g.arc(x,y,(.72+.65*weight)*(.75+.35*v),0,Math.PI*2);
    g.fillStyle=`hsla(${178+174*tone(x)+16*v},79%,${43+13*v}%,${a*(.47+.45*weight)})`;g.fill()
   }
 }
 for(let j=0;j<23;j++){
   const v=j/22;
   for(let i=0;i<132;i++){
     const x=i*6.9+9*v,t=x/820,y=128+42*v+53*sin(8.7*t-4.65+v*1.3)-34*Math.cos(t*6.3+v*.7);
     const a=Math.min(1,Math.max(0,(x-95)/360));
     g.beginPath();g.arc(x,y,.72+.45*(1-v),0,2*Math.PI);g.fillStyle=`hsla(${188+185*tone(x)},81%,54%,${a*(.22+.43*(1-v))})`;g.fill();
   }
 }
}
new ResizeObserver(draw).observe($('wave'));draw();
const topics={all:'All topics',d:'AI-Generated Content Detection',p:'Privacy Protection',w:'Visual Watermarking'};
const shortTopics={all:'All',d:'AI Detection',p:'Privacy',w:'Watermarking'};
const paperCount=n=>n+' '+(n===1?'paper':'papers');
const keys=['d','p','w'],data=window.PAPERS;
const venues=[...new Set(data.map(x=>x.venue))],years=[...new Set([2027,...data.map(x=>x.year)])].sort((a,b)=>b-a);
const order=['ACM MM','CVPR','ICCV','ECCV','NeurIPS','ICML','ICLR','AAAI','IJCAI','USENIX Security','ACM CCS','IEEE S&P','NDSS'];
venues.sort((a,b)=>order.indexOf(a)-order.indexOf(b));
const aliases={'ACM MM':'acmmm mm multimedia acmmultimedia 多媒体','CVPR':'计算机视觉','ICCV':'计算机视觉','ECCV':'计算机视觉','NeurIPS':'nips','IEEE S&P':'sp oakland','ACM CCS':'ccs','USENIX Security':'usenixsecurity uss'};
const normalize=s=>String(s).normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,'');
function haystack(r){
 let s=[r.venue,aliases[r.venue]||'',r.year,r.title,r.authors,...r.tags,topics[r.topic]].join(' ').toLowerCase();
 if(r.topic==='d')s+=' aigc ai detection synthetic media 生成式人工智能检测 ai视觉生成检测 ai生成检测';
 if(r.topic==='w'||/watermark/.test(s))s+=' watermark watermarking 视觉水印 图像水印';
 if(r.topic==='p')s+=' privacy 隐私保护';
 for(const [re,label] of [[/deep.?fake|face forgery|伪造/,'deepfake 深伪 深度伪造 换脸'],[/diffusion/,'扩散模型'],[/video/,'视频'],[/image/,'图像 图片'],[/face|facial/,'人脸 面部'],[/localization/,'定位'],[/zero.shot/,'零样本'],[/benchmark|dataset/,'评测 基准 数据集'],[/anonym|de.ident/,'匿名化 去标识'],[/robust/,'鲁棒性'],[/explain/,'解释性'],[/training.free/,'免训练'],[/attribution/,'归因 溯源']])if(re.test(s))s+=' '+label;
 return normalize(s)+' '+normalize(r.venue+r.year)+' '+(r.venue==='ACM MM'?'mm'+r.year+' acmmm'+r.year:'')
}
const index=new Map(data.map(r=>[r.id,haystack(r)])), byId=new Map(data.map(r=>[r.id,r]));
let saved=new Set(),persist=true;
try{saved=new Set(JSON.parse(localStorage.getItem('paperscope.saved.v1')||'[]').filter(id=>byId.has(id)))}catch{persist=false}
const defaults=()=>({view:'papers',venue:'',year:'',topic:'all',q:''});
let state=defaults(),filtered=[],toastTimer;
const form=$('search'),q=$('q'),dialog=$('dialog');
function readHash(){
 const p=new URLSearchParams(location.hash.slice(1));state=defaults();
 if(['saved','venues'].includes(p.get('view')))state.view=p.get('view');
 if(venues.includes(p.get('venue')))state.venue=p.get('venue');
 if(years.includes(+p.get('year')))state.year=p.get('year');
 if(keys.includes(p.get('topic')))state.topic=p.get('topic');
 state.q=p.get('q')||'';q.value=state.q;render()
}
function storeHash(push=false){
 const p=new URLSearchParams();
 for(const [k,v] of Object.entries(state))if(v&&v!==defaults()[k])p.set(k,v);
 try{history[push?'pushState':'replaceState'](null,'',p.size?'#'+p.toString():location.pathname+location.search)}catch{}
}
function change(patch,push=true){
 state={...state,...patch};q.value=state.q;storeHash(push);render()
}
function setView(view){change({...defaults(),view});window.scrollTo(0,0)}
function parseQuery(s){
 let venue='',year='';
 let str=s.trim().replace(/(20(?:2[0-9]|3\d))年?/i,(_,n)=>{year=n;return ' '});
 for(const v of venues){
   const pattern={'ACM MM':'acm\\s*(?:mm|multimedia)|mm','ACM CCS':'(?:acm\\s*)?ccs','IEEE S&P':'(?:ieee\\s*)?s\\s*&\\s*p','USENIX Security':'usenix(?:\\s*security)?','NeurIPS':'neurips|nips'}[v]||v;
   const u=new RegExp('(?:^|(?<=[^a-z]))(?:'+pattern+')(?![a-z])','i');
   if(u.test(str)){venue=v;str=str.replace(u,' ');break}
 }
 return {venue,year,remainder:str.trim(),words:str.split(/[\s,，/]+/).map(normalize).filter(Boolean)}
}
const link=(url,body,css='',title='')=>`<a class="${css}" href="${text(url)}" target="_blank" rel="noopener noreferrer" title="${text(title)}">${body}</a>`;
function count(rows,t){return rows.filter(x=>x.topic===t).length}
function topicTag(r,button=true){
 const el=button?'button':'span';
 return `<${el} class="tag ${r.topic}" ${button?'data-topic="'+r.topic+'"':''}>${icon(r.topic)}${button?shortTopics[r.topic]:topics[r.topic]}</${el}>`
}
function tags(r,button=true){
 return `<div class="tags">${topicTag(r,button)}${r.tags.slice(0,button?2:3).map(t=>button?`<button class="tag" data-tag="${text(t)}">${text(t)}</button>`:`<span class="tag">${text(t)}</span>`).join('')}</div>`
}
function bookmark(r){
 const on=saved.has(r.id),label=on?'Unsave':'Save paper';
 return `<button class="icon bookmark" aria-label="${label}" title="${label}" aria-pressed="${on}" data-save="${r.id}">${icon('bookmark',20)}</button>`
}
function paper(r){
 return `<article>
 <div class="content">
 <h3><button class="paper-title" data-paper="${r.id}">${text(r.title)}</button></h3>
 <p class="authors" title="${text(r.authors)}">${text(r.authors)}</p>
 <div class="meta">${tags(r)}${r.pdf?link(r.pdf,icon('paper')+'PDF','related','Open PDF'):''}${r.code?link(r.code,icon('github')+'Code','related','View code'):''}</div>
 </div>${bookmark(r)}</article>`
}
function group([k,rows]){
 const sections=keys.filter(t=>state.topic==='all'||state.topic===t).map(t=>{
   const papers=rows.filter(r=>r.topic===t);
   return `<details class="track" data-track="${t}" data-ids="${papers.map(r=>r.id).join(' ')}">
    <summary><span class="track-title ${t}">${icon(t,18)}${topics[t]}</span><span class="total">${paperCount(papers.length)}</span>${icon('down',16)}</summary>
    <div class="entries"></div></details>`
 }).join('');
 return `<details class="group" data-session="${text(k)}">
  <summary class="group-head"><span class="group-title">${text(k)}</span><span class="total">${paperCount(rows.length)}</span>${icon('down')}</summary>
  ${sections}</details>`
}
// Only render the papers when their research direction is opened.
$('results').addEventListener('toggle',e=>{
 const box=e.target;
 if(box.matches('.group')&&!box.open){
   box.querySelectorAll('.track[open]').forEach(item=>item.open=false)
 }
 if(!box.matches('.track')||!box.open)return;
 const list=box.querySelector('.entries');
 const rows=box.dataset.ids.split(' ').filter(Boolean).map(id=>byId.get(id));
 list.innerHTML=rows.length?rows.map(paper).join(''):'<p class="no-papers">No papers match these filters in this topic.</p>'
},true);
function overview(groups,soon){
 const rows=groups.map(([k,a])=>`<tr><td><button data-jump="${text(k)}">${text(k)}</button></td>${keys.map(t=>`<td>${count(a,t)?`<button data-topic="${t}" data-jump="${text(k)}">${count(a,t)}</button>`:'–'}</td>`).join('')}<td><button data-jump="${text(k)}">${a.length}</button></td></tr>`).join('');
 return `<h2>Conference overview</h2><p class="guide">Choose a conference to explore its topics, or select a count to go straight to the papers. Each paper appears under one primary topic.</p>
 <div class="table-wrap"><table><thead><tr><th>Conference &amp; year</th><th>AI Detection</th><th>Privacy</th><th>Watermarking</th><th>Total</th></tr></thead><tbody>${soon?'<tr><td><button data-act="soon">ACM MM 2027</button></td><td colspan="4" class="pending"><button data-act="soon">Accepted papers pending</button></td></tr>':''}${rows}</tbody></table></div>`
}

function render(){
 const mode=state.view,overviewMode=mode==='venues',savedMode=mode==='saved';
 const query=parseQuery(state.q);
 const venue=query.venue||state.venue,year=query.year||state.year;
 $('clear').hidden=!state.q;$('shortcut').hidden=!!state.q;
 document.querySelectorAll('[data-view]').forEach(x=>x.dataset.view===mode?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
 $('saved-count').textContent=saved.size||'';
 $('year').innerHTML=['',...years].map(y=>`<option value="${y}" ${String(y)===year?'selected':''}>${y||'All years'}</option>`).join('');
 $('topics').innerHTML=Object.entries(topics).map(([k,v])=>`<button data-topic="${k}" aria-pressed="${k===state.topic}" title="${v}">${icon(k)}${shortTopics[k]}</button>`).join('');
 const soonScope=(!venue||venue==='ACM MM')&&!savedMode;
 const pending=soonScope&&year==='2027'&&!data.some(x=>x.venue==='ACM MM'&&x.year===2027);
 $('summary').innerHTML=savedMode?'Search and export the papers you saved in this browser.':`Explore <strong>${paperCount(data.length)}</strong> from <strong>${venues.length} conferences</strong> on AI-generated content detection, privacy protection and visual watermarking.`;
 document.querySelector('h1').textContent=savedMode?'Saved Papers':'Visual Security Papers';
 const pool=data.filter(r=>(!savedMode||saved.has(r.id))&&(!year||r.year===+year)&&(state.topic==='all'||r.topic===state.topic)&&query.words.every(w=>index.get(r.id).includes(w)));
 const venueScroll=$('venues').scrollLeft;
 $('venues').innerHTML=['',...venues].map(v=>`<button aria-pressed="${venue===v}" data-venue="${text(v)}">${text(v||'All venues')}<small>${year==='2027'?(v==='ACM MM'?'Pending':'–'):pool.filter(r=>!v||r.venue===v).length}</small></button>`).join('');
 $('venues').scrollLeft=venueScroll;
 $('venue-mobile').innerHTML=['',...venues].map(v=>`<option value="${text(v)}" ${v===venue?'selected':''}>${text(v||'All venues')}${year==='2027'?'':'  ('+pool.filter(r=>!v||r.venue===v).length+')'}</option>`).join('');
 document.querySelector('.soon').classList.toggle('active',pending);
 filtered=pool.filter(r=>!venue||r.venue===venue);
 $('export').disabled=!filtered.length;
 const grouped=new Map();
 for(const r of filtered){
   const k=r.venue+' '+r.year;
   if(!grouped.has(k))grouped.set(k,[]);
   grouped.get(k).push(r)
 }
 const groups=[...grouped];
 const active=state.q||venue||state.topic!=='all'||year;
 $('status').textContent=pending?'ACM MM 2027 accepted papers pending':`${paperCount(filtered.length)} found`;
 $('active').innerHTML=active?`<span>${[text(venue),text(year),state.topic==='all'?'':topics[state.topic],query.words.length?'“'+text(query.remainder)+'”':''].filter(Boolean).join(' · ')}${pending?'':' · <strong>'+paperCount(filtered.length)+'</strong>'}</span><button data-act="reset">Clear filters</button>`:'';
 if(pending){
  $('results').innerHTML=`<div class="empty">${icon('calendar')}<h2>ACM MM 2027 · Accepted papers pending</h2><p>Hong Kong · November 8–12, 2027<br>As of December 30, 2026, the conference has yet to announce accepted papers. Topic counts will be available after the list is published.</p>
  <div class="detail-actions"><button class="primary" data-jump="ACM MM 2026">Browse ACM MM 2026</button>${link('https://2027.acmmm.org/','Conference website','ghost')}</div></div>`;
 }else if(overviewMode&&groups.length){
  $('results').innerHTML=overview(groups,soonScope&&!year&&!state.q);
 }else if(!groups.length){
  const empty=savedMode&&!saved.size;
  $('results').innerHTML=`<div class="empty">${icon(empty?'bookmark':'search')}<h2>${empty?'No saved papers yet':'No matches in this collection'}</h2><p>${empty?'Select the bookmark beside a paper to keep it here.':'Try a different keyword, conference or year. Coverage varies by conference.'}</p><div class="detail-actions"><button class="ghost" data-act="${empty?'home':'reset'}">${empty?'Browse papers':'Clear filters'}</button></div></div>`;
 }else $('results').innerHTML=groups.map(group).join('');
}
function toast(s){
 clearTimeout(toastTimer);const node=$('toast');
 if(dialog.open)dialog.appendChild(node);else document.body.appendChild(node);
 node.textContent=s;node.hidden=false;toastTimer=setTimeout(()=>node.hidden=true,2100)
}
function exportCSV(){
 if(!filtered.length)return;
 let rows=[['Conference','Year','Topic','Title','Authors','Keywords','Paper URL','PDF','Code','Source','Notes'],...filtered.map(r=>[r.venue,r.year,topics[r.topic],r.title,r.authors,r.tags.join(' / '),r.url,r.pdf,r.code,r.source,r.note])];
 const escape=x=>'"'+String(x??'').replace(/^([=+@-])/,"'$1").replaceAll('"','""')+'"';
 const blob=new Blob(['\uFEFF',rows.map(row=>row.map(escape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.download='PaperScope-'+filtered.length+'.csv';a.href=URL.createObjectURL(blob);
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 toast('Exported '+paperCount(filtered.length)+' to CSV')
}
function show(content){
 document.body.appendChild($('toast'));$('toast').hidden=true;
 dialog.innerHTML=content;dialog.showModal();dialog.scrollTop=0
}
function closeButton(){return `<button class="icon" data-act="close" aria-label="Close">${icon('x',21)}</button>`}
function about(){
 show(`<div class="hline"><h2 id="dialog-title">About PaperScope</h2>${closeButton()}</div>
 <div class="info"><p>PaperScope collects visual security papers from 2023 to 2026. Choose a conference and year, then open a topic to browse the papers.</p>
 <h3>Research topics</h3>
 <p><strong>AI-Generated Content Detection</strong> covers synthetic images and videos, deepfakes, tamper localization and model attribution.</p>
 <p><strong>Privacy Protection</strong> covers face anonymization, identity protection and privacy risks in visual data and generative models.</p>
 <p><strong>Visual Watermarking</strong> covers watermark embedding and detection, robustness and copyright tracing.</p>
 <h3>Coverage and sources</h3>
 <p>We drew inspiration from ${link('https://github.com/ant-research/Awesome-AIGC-Image-Video-Detection','Awesome AIGC Image/Video Detection')}. Our records come from conference proceedings, ${link('https://openaccess.thecvf.com/','CVF')}, ${link('https://dblp.org/','DBLP')}, ${link('https://openreview.net/','OpenReview')}, ${link('https://github.com/papercopilot/paperlists','Paper Copilot')}, ${link('https://github.com/Calvin1989/still-coming-soon','Still Coming Soon')} and author preprints.</p>
 <p>We select papers from main tracks and official dataset and benchmark tracks. Each paper counts once, under its primary topic. Coverage varies by year and venue. Open the title in a paper’s details to check the original record. Preprints may differ from published versions.</p>
 <h3>Search and save</h3>
 <p>Try “ACM MM 2026 watermark” or combine an author and a keyword. Bookmarks stay in this browser. The CSV export includes every filtered paper, even when its topic is collapsed.</p>
 <p>We last updated this collection on December 30, 2026. We add future editions after the conferences announce accepted papers.</p>
 </div>`)
}
function bib(r){
 const clean=s=>s.replace(/([&%#_$])/g,'\\$1');
 const key=(r.authors.split(',')[0].trim().split(' ').pop()||'author').replace(/[^a-zA-Z]/g,'')+r.year+r.id.slice(-5);
 return `@inproceedings{${key},
  title = {{${clean(r.title)}}},
  author = {${clean(r.authors).split(/,\s*/).join(' and ')}},
  booktitle = {${clean(r.venue)}},
  year = {${r.year}},
  ${r.url.includes('doi.org/')?'doi = {'+r.url.split('doi.org/')[1]+'},\n  ':''}url = {${r.url}}
}`
}
function detail(r){
 show(`<div class="hline"><span>${text(r.venue)} · ${r.year}</span>${closeButton()}</div>
 <h2 id="dialog-title">${link(r.url,text(r.title),'paper-link','Open paper page')}</h2><p class="authors">${text(r.authors)}</p>
 ${tags(r,false)}
 <div class="detail-actions">${r.pdf?link(r.pdf,icon('paper')+'PDF','primary'):''}${r.code?link(r.code,icon('github')+'Code','ghost'):''}<button class="ghost" data-save="${r.id}">${saved.has(r.id)?'Unsave':'Save'}</button></div>
 <details><summary>BibTeX citation</summary><pre id="bib">${text(bib(r))}</pre><button class="ghost" data-act="copy">${icon('copy',16)}Copy BibTeX</button></details>`)
}
async function copy(){
 try{await navigator.clipboard.writeText($('bib').textContent);toast('BibTeX copied')}
 catch{const sel=getSelection();sel.removeAllRanges();sel.selectAllChildren($('bib'));toast('Citation selected. Use the copy shortcut.')}
}
function jump(k,topic){
 const year=k.slice(-4),venue=k.slice(0,-5);
 const wasPending=parseQuery(state.q).year==='2027'||state.year==='2027';
 change({venue,year,view:state.view==='saved'?'saved':'papers',topic:topic||(wasPending?'all':state.topic),q:wasPending?'':parseQuery(state.q).remainder});
 const block=$('results').querySelector('.group');
 if(block){
  block.open=true;
  if(topic){
   const track=block.querySelector('[data-track="'+topic+'"]');
   if(track)track.open=true
  }
 }
 $('workspace').scrollIntoView({block:'start'})
}
function clearQueryFilter(field,value){
 const parsed=parseQuery(state.q);
 let patch={[field]:value};
 if(parsed[field]){
   if(field==='venue')patch.year=parsed.year||state.year;
   else patch.venue=parsed.venue||state.venue;
   patch.q=parsed.remainder;
 }
 change(patch)
}
function toggleSave(id,button){
 const adding=!saved.has(id);
 if(adding)saved.add(id);else saved.delete(id);
 try{localStorage.setItem('paperscope.saved.v1',JSON.stringify([...saved]));persist=true}catch{persist=false}
 if(dialog.open)button.textContent=adding?'Unsave':'Save';
 if(state.view==='saved'){
   const opened=new Map([...$('results').querySelectorAll('.group[open]')].map(box=>[box.dataset.session,[...box.querySelectorAll('.track[open]')].map(x=>x.dataset.track)]));
   render();
   for(const box of $('results').querySelectorAll('.group')){
     const tracks=opened.get(box.dataset.session);
     if(tracks){
       box.open=true;
       for(const sub of box.querySelectorAll('.track'))sub.open=tracks.includes(sub.dataset.track)
     }
   }
 }
 else{
   $('saved-count').textContent=saved.size||'';
   const b=document.querySelector('article [data-save="'+id+'"]');
   if(b){b.setAttribute('aria-pressed',String(adding));b.title=adding?'Unsave':'Save paper';b.setAttribute('aria-label',b.title)}
 }
 toast((adding?'Paper saved':'Removed from saved papers')+(persist?'':' (this session only)'))
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,[data-act]');if(!el)return;
 const d=el.dataset;
 if(d.act){
   e.preventDefault();
   switch(d.act){
    case 'clear':change({q:''});q.focus();break;
    case 'home':setView('papers');break;
    case 'about':about();break;
    case 'close':dialog.close();break;
    case 'copy':copy();break;
    case 'soon':change({...defaults(),year:'2027',venue:'ACM MM'});$('workspace').scrollIntoView();break;
    case 'reset':change({...defaults(),view:state.view});break;
    case 'contact':case 'star-history':
     $(d.act).focus({preventScroll:true});
     $(d.act).scrollIntoView({block:'start'});break;
    case 'back':document.querySelector('.logo').focus({preventScroll:true});window.scrollTo(0,0);break;
    case 'export':exportCSV();break
   }return
 }
 if(d.view){setView(d.view);return}
 if(d.jump){jump(d.jump,d.topic);return}
 if(d.topic){const topBar=!!el.closest('.toolbar');change({topic:d.topic});if(!topBar)$('workspace').scrollIntoView();return}
 if(d.venue!=null){clearQueryFilter('venue',d.venue);if(innerWidth>940&&$('workspace').getBoundingClientRect().top<0)$('workspace').scrollIntoView();return}
 if(d.paper){detail(byId.get(d.paper));return}
 if(d.tag){const filters=parseQuery(state.q);change({q:d.tag,venue:filters.venue||state.venue,year:filters.year||state.year});$('workspace').scrollIntoView();return}
 if(d.save){toggleSave(d.save,el);return}
});
$('year').addEventListener('change',e=>clearQueryFilter('year',e.target.value));
$('venue-mobile').addEventListener('change',e=>clearQueryFilter('venue',e.target.value));
form.addEventListener('submit',e=>{e.preventDefault();change({q:q.value.trim()});q.blur();$('workspace').scrollIntoView()});
let timer;
q.addEventListener('input',e=>{clearTimeout(timer);if(!e.isComposing)timer=setTimeout(()=>{if(q.value!==state.q)change({q:q.value},false)},135)});
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus();q.select()}
 if(e.key==='Escape'&&document.activeElement===q){q.blur()}
});
dialog.addEventListener('close',()=>{if(dialog.contains($('toast'))){$('toast').hidden=true;document.body.appendChild($('toast'))}});
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()});
window.addEventListener('popstate',()=>{dialog.close();readHash()});
window.addEventListener('scroll',()=>document.querySelector('.back').hidden=window.scrollY<500,{passive:true});
readHash();
})();

