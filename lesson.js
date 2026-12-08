/* Lesson player: every interview question becomes a stepped, animated, voiced lesson (designed-to-scale style). */
{
const CH = window.CH || [];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
const plain = s => String(s).replace(/\*\*|`/g,'').replace(/[→·]/g,', ').replace(/\s+/g,' ').trim();
const store = {get(k,d){try{const v=localStorage.getItem('pwi_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('pwi_'+k,JSON.stringify(v))}catch(e){}}};
const COLORS = ['#c9a25a','#7aa35b','#d6894e','#5f86c4','#8a63d2','#c4566e','#3f9a8f','#9a8b3f','#6a7896'];
const EN = () => window.PWI_LANG==='en';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = store.get('seen', {}), rc = store.get('rc', {});

/* ---------- scaffold ---------- */
const lv = document.createElement('div'); lv.id = 'lv'; lv.setAttribute('role','dialog'); lv.setAttribute('aria-modal','true'); lv.setAttribute('aria-label','Question lesson');
lv.innerHTML = `
<header class="lbar"><span class="brand">Playwright Interview Prep · Lessons</span>
<select class="langsel" aria-label="Content language" style="font:600 13px 'JetBrains Mono',monospace;min-height:36px;border:1.5px solid var(--lln);border-radius:9px;background:var(--lpan);color:var(--lin)"><option value="both">English + తెలుగు</option><option value="en">English only</option></select><button class="pill" id="lvAll">Notebook</button><button id="lvClose" aria-label="Close lesson">✕ Close</button></header>
<div class="lgrid">
 <aside class="lcol lside" aria-label="Chapters and questions"><h4>Course <span>143 lessons</span></h4><div id="lvTree"></div><div class="lprog"><span>PROGRESS</span><span id="lvProg"></span></div></aside>
 <main class="lcol lmain">
  <div class="crumb" id="lvCrumb"></div>
  <div class="ltitle"><h2 id="lvTitle"></h2><div class="chips" id="lvChips"></div></div>
  <p class="lsub" id="lvSub"></p>
  <div class="stagebox"><div class="metrics" id="lvMet"></div>
   <div class="sctl"><button id="lvReplay">↻ Replay</button><button id="lvPlay">▶ Play</button></div>
   <div id="lvStage"></div>
   <div class="legend"><span><i style="background:#f1c27d"></i>request</span><span><i style="background:#a9d18e"></i>response</span><span><i style="background:var(--lgr)"></i>current step</span><span>👆 tap any block to zoom in</span></div><div class="zpanel" id="lvZ" hidden></div></div>
  <div class="stepper"><div class="hd"><span style="color:var(--lin);font-weight:700">IN THIS LESSON</span><span id="lvCount"></span></div><div class="track" id="lvTrack"></div></div>
 </main>
 <aside class="lcol lright">
  <div class="card" id="lvCard" aria-live="polite"></div>
  <div class="card"><div class="vrow"><select id="lvVoice" aria-label="Voice language"><option value="en">Voice: English</option><option value="both">English + తెలుగు</option><option value="te">తెలుగు only</option><option value="off">Voice off</option></select>
   <select id="lvRate" aria-label="Speaking speed"><option value="0.85">Slow</option><option value="1" selected>Normal</option><option value="1.15">Fast</option></select></div><p class="vnote" id="lvVnote"></p></div>
  <div class="card learn"><h5>YOU'LL LEARN</h5><div id="lvLearn"></div></div>
 </aside>
</div>`;
document.body.appendChild(lv);

/* ---------- steps from a question ---------- */
function sentences(t){
 const p = String(t).split(/(?<=[.!?])\s+(?=[A-Z"(*`\d])/).map(s=>s.trim()).filter(Boolean);
 const out=[]; p.forEach(s=>{ if(out.length && (out[out.length-1].length<60 || s.length<40)) out[out.length-1]+=' '+s; else out.push(s); });
 while(out.length>5){ let k=0,m=1e9; for(let i=0;i<out.length-1;i++){const L=out[i].length+out[i+1].length;if(L<m){m=L;k=i}} out.splice(k,2,out[k]+' '+out[k+1]); }
 return out;
}
const short0 = s => { const w = plain(s).replace(/^(The|A|An|In|It|Use|Yes|No)\s+/i,'').split(/[\s:,(]+/).filter(Boolean).slice(0,2).join(' '); return w.length>14?w.slice(0,13)+'…':w; };
const short=(s,i)=>{ const m=String(s).match(/\*\*([^*]{2,22})\*\*/)||String(s).match(/`([^`]{2,18})`/); if(m) return m[1].replace(/[:.]$/,''); return 'Point '+(i+1); };
function buildSteps(c,q){
 const S=[{lab:'Question',tag:'setup',title:'What are they asking?',html:`<p class="stext">${fmt(q.q)}</p><p class="stext" style="color:var(--lsoft)">Interviewers ask this to check you understand <b>${esc(c.t)}</b>. Listen to each step, then try saying the answer yourself.</p>`,say:plain(q.q)}];
 sentences(q.a).forEach((s,i)=>S.push({lab:short(s,i),tag:'answer',title:`Point ${i+1}`,html:`<p class="stext">${fmt(s)}</p>`,say:plain(s)}));
 if(q.code) S.push({lab:'Code',tag:'code',title:'See it in code',html:`<p class="stext">Type this yourself — don't copy. Each line does one job.</p><pre class="scode">${esc(q.code)}</pre>`,say:'Here is the code. Read it line by line, then type it yourself without copying.'});
 if(!EN()) S.push({lab:'తెలుగు',tag:'telugu',title:'తెలుగులో అర్థం',html:`<p class="stext te">${fmt(q.te)}</p>`,say:'Now the same idea in Telugu.',te:plain(q.te)});
 if(q.fu) S.push({lab:'Follow-up',tag:'follow-up',title:'Be ready for the follow-up',html:`<p class="stext">${fmt(q.fu)}</p>`,say:plain(q.fu)});
 S.push({lab:'Recap',tag:'recap',title:'Say it in one breath',html:`<p class="stext">${fmt(sentences(q.a)[0])}</p><p class="stext" style="color:var(--lsoft)">Close the lesson and answer it aloud in 30 seconds. Then open the next question.</p>`,say:'Recap. '+plain(sentences(q.a)[0])+' Now close your eyes and say it in your own words.'});
 return S;
}

/* ---------- isometric stage ---------- */
const T=32, C30=Math.cos(Math.PI/6);
const iso=(x,y,z)=>[(x-y)*C30*T,(x+y)*0.5*T-z*T];
const pts=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
function block(x,y,w,d,h,cls){
 const P=(a,b,c)=>iso(a,b,c);
 const top=[P(x,y,h),P(x+w,y,h),P(x+w,y+d,h),P(x,y+d,h)], left=[P(x,y+d,0),P(x+w,y+d,0),P(x+w,y+d,h),P(x,y+d,h)], right=[P(x+w,y,0),P(x+w,y+d,0),P(x+w,y+d,h),P(x+w,y,h)];
 return `<path class="fl" d="M${pts(left)}Z"/><path class="fr" d="M${pts(right)}Z"/><g class="lid"><path class="ft" d="M${pts(top)}Z"/></g>`;
}
function labelLines(s){ const t=plain(s).split(/\s*[·(?]/)[0].replace(/^\d+\s*/,''); const L=[]; let cur=''; for(const x of t.split(' ')){ if((cur+' '+x).trim().length>14 && cur){L.push(cur);cur=x}else cur=(cur+' '+x).trim(); } if(cur)L.push(cur); if(L.length>3){L.length=3;L[2]=L[2].slice(0,9)+'…'} return L; }
let geo=null;
function buildStage(c){
 const n=Math.min(c.flow.length,6), N=[];
 for(let i=0;i<n;i++){ const z=(i%2)?1.3:-0.2; N.push({x:i*2.9+z,y:-i*2.9+z,first:i===0}); }
 let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9; const grow=(p)=>{minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1])};
 N.forEach(o=>{o.w=o.first?2.7:1.9;o.d=o.first?2.7:1.9;o.h=o.first?0.35:1.45;o.x-=o.first?0.45:0;o.y-=o.first?0.45:0;[[0,0,0],[o.w,0,0],[0,o.d,0],[o.w,o.d,0],[0,0,o.h+2.2]].forEach(([a,b,z])=>grow(iso(o.x+a,o.y+b,z)));o.cx=o.x+o.w/2;o.cy=o.y+o.d/2;o.top=iso(o.cx,o.cy,o.h);o.mid=iso(o.x+o.w,o.y+o.d,0)});
 const vb=[minX-130,minY-60,maxX-minX+260,maxY-minY+150];
 const wires=[]; for(let i=0;i<n-1;i++){ const a=N[i],b=N[i+1]; const A=iso(a.cx,a.cy,a.first?a.h:0.02),B=iso(b.cx,b.cy,0.02); wires.push(`M${A[0].toFixed(1)} ${A[1].toFixed(1)} L${B[0].toFixed(1)} ${B[1].toFixed(1)}`); }
 const people=(o)=>{ let s=''; [[0.6,0.7,'#f1c27d'],[1.3,0.5,'#a9d18e'],[1.0,1.5,'#d6894e'],[1.9,1.4,'#a9d18e'],[0.5,1.8,'#f1c27d']].forEach(([a,b,col])=>{const p=iso(o.x+a,o.y+b,o.h);s+=`<g class="person"><rect class="bd" x="${(p[0]-4.5).toFixed(1)}" y="${(p[1]-15).toFixed(1)}" width="9" height="14" rx="4" fill="${col}"/><circle class="hd" cx="${p[0].toFixed(1)}" cy="${(p[1]-19).toFixed(1)}" r="4.5"/></g>`}); return s; };
 const FDc=(window.FD||{})[c.id]||[];
 const blocks=N.map((o,i)=>{ const L=labelLines(FDc[i]?FDc[i][0]:c.flow[i]); const m=o.mid; const sp=[0.3,0.55,0.8].map((f,j)=>{const p=iso(o.x+o.w*f,o.y+o.d*(1-f),o.h);return `<circle class="spark" style="animation-delay:${j*0.35}s" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3"/>`}).join('');
 return `<g class="blk${o.first?' plate':''}" data-i="${i}" role="button" tabindex="0" aria-label="Zoom in: ${esc(FDc[i]?FDc[i][0]:c.flow[i])}">${sp}<ellipse class="ring" cx="${o.top[0].toFixed(1)}" cy="${o.top[1].toFixed(1)}" rx="${(T*1.4).toFixed(0)}" ry="${(T*0.8).toFixed(0)}"/>${block(o.x,o.y,o.w,o.d,o.h)}${o.first?people(o):''}${L.map((t,j)=>`<text class="bt" x="${m[0].toFixed(1)}" y="${(m[1]+18+j*13).toFixed(1)}">${esc(t)}</text>`).join('')}</g>`; }).join('');
 const lastTop=N[n-1].top, firstTop=N[0].top;
 const ui=`<g transform="translate(${(vb[0]+12).toFixed(0)},${(vb[1]+vb[3]-112).toFixed(0)})"><g class="ui float"><rect class="win" width="112" height="70" rx="8"/><circle cx="11" cy="10" r="3" fill="#e0457b"/><circle cx="21" cy="10" r="3" fill="#f1c27d"/><circle cx="31" cy="10" r="3" fill="#a9d18e"/><rect class="ln k" x="10" y="22" width="34" height="5" rx="2"/><rect class="ln" x="48" y="22" width="50" height="5" rx="2"/><rect class="ln s" x="18" y="34" width="62" height="5" rx="2"/><rect class="ln" x="18" y="46" width="44" height="5" rx="2"/><rect class="ln k" x="10" y="58" width="28" height="5" rx="2"/></g></g>
 <g transform="translate(${(vb[0]+vb[2]-100).toFixed(0)},${(vb[1]+vb[3]-104).toFixed(0)})"><g class="ui float d2"><rect class="win" width="88" height="62" rx="8"/><rect class="bar" x="12" y="18" width="12" height="34" rx="2"/><rect class="bar b2" x="30" y="10" width="12" height="42" rx="2"/><rect class="bar b3" x="48" y="24" width="12" height="28" rx="2"/><rect class="bar" x="66" y="14" width="12" height="38" rx="2"/></g></g>`;
 const pill=`<g transform="translate(${(lastTop[0]-48).toFixed(0)},${(lastTop[1]-118).toFixed(0)})"><g class="pct float d3"><rect width="96" height="28" rx="14"/><rect class="tr" x="12" y="11" width="40" height="6" rx="3"/><rect class="fi" id="lvFill" x="12" y="11" width="4" height="6" rx="3"/><text id="lvPct" x="60" y="19">0%</text></g></g>`;
 $('#lvStage').innerHTML=`<svg viewBox="${vb.map(v=>v.toFixed(0)).join(' ')}" role="img" aria-label="Animated isometric diagram of ${esc(c.t)}">
 <defs>${wires.map((d,i)=>`<path id="lw${i}" d="${d}"/>`).join('')}</defs>
 ${wires.map((d,i)=>`<path class="wire" data-w="${i}" d="${d}"/>`).join('')}
 <g id="lvPk"></g>${blocks}${ui}${pill}
 <g id="lvLab" style="opacity:0;transition:transform .5s"><g class="lab float"><rect x="-80" y="-15" width="160" height="28" rx="14"/><text id="lvLabT" y="4">step</text></g></g>
 <g class="chk" id="lvChk" style="opacity:0" transform="translate(${(firstTop[0]+70).toFixed(0)},${(firstTop[1]-70).toFixed(0)})"><circle r="13"/><path d="M-6 0l4 4 8-8"/></g>
 <g class="cur" id="lvCur"><g class="arrow"><path d="M0 0 L0 18 L5 13 L9 22 L12 20 L8 12 L15 12 Z" fill="var(--lpan)" stroke="var(--lin)" stroke-width="1.4" stroke-linejoin="round"/></g><circle class="rip" cx="0" cy="0" r="12"/></g>
 </svg>`;
 geo={N,n,vb,FDc};
}
function paintStage(k,total){
 if(!geo) return; const {N,n}=geo; const a=Math.round(k*(n-1)/Math.max(1,total-1));
 document.querySelectorAll('#lvStage .blk').forEach((b,i)=>{b.classList.toggle('on',i===a);b.classList.toggle('done',i<a)});
 document.querySelectorAll('#lvStage .wire').forEach((w,i)=>w.classList.toggle('on',i<a));
 const pk=$('#lvPk'); let s='';
 if(!reduce) for(let i=0;i<Math.max(a,1)&&i<n-1;i++){ s+=`<circle class="pkt req" r="5"><animateMotion dur="${1.5+i*0.1}s" repeatCount="indefinite"><mpath href="#lw${i}"/></animateMotion></circle>`; if(i<a) s+=`<circle class="pkt res" r="5"><animateMotion dur="1.7s" begin="0.7s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#lw${i}"/></animateMotion></circle>`; }
 pk.innerHTML=s;
 const t=N[a].top, lab=$('#lvLab'); lab.setAttribute('transform',`translate(${t[0].toFixed(0)},${(t[1]-(N[a].first?44:30)).toFixed(0)})`); lab.style.opacity=1;
 $('#lvLabT').textContent=STEPS[k].lab.length>18?STEPS[k].lab.slice(0,17)+'…':STEPS[k].lab;
 const pct=Math.round((k+1)/total*100); $('#lvPct').textContent=pct+'%'; $('#lvFill').setAttribute('width',Math.max(4,40*pct/100));
 const cur=$('#lvCur'); cur.style.transform=`translate(${(t[0]+10).toFixed(0)}px,${(t[1]+4).toFixed(0)}px)`; cur.classList.remove('click'); void cur.getBBox(); setTimeout(()=>cur.classList.add('click'),reduce?0:900);
 const chk=$('#lvChk'); const last=k===total-1; chk.style.opacity=last?1:0; chk.classList.remove('pop'); if(last){void chk.getBBox();chk.classList.add('pop')}
}

/* ---------- voice ---------- */
const synth=window.speechSynthesis; let voices=[];
const loadVoices=()=>{try{voices=synth?synth.getVoices():[]}catch(e){voices=[]} vnote()};
if(synth){loadVoices(); synth.onvoiceschanged=loadVoices;}
const pick=lang=>voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith(lang==='te'?'te':'en-in'))||(lang==='en'?voices.find(v=>/^en[-_](gb|us)/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang)):null);
function voiceOpts(){ const v=$('#lvVoice'); if(!v)return; [...v.options].forEach(o=>{ if(o.value==='both'||o.value==='te'){o.disabled=EN();o.hidden=EN()} }); if(EN()&&(v.value==='both'||v.value==='te')) v.value='en'; }
function vnote(){ voiceOpts(); const m=$('#lvVoice')?.value; let t=''; if(!synth) t='This browser has no speech voice — captions only.'; else if((m==='both'||m==='te')&&!pick('te')) t='No Telugu voice on this device, so Telugu shows as text. (Android/Chrome usually has one under Settings › Text-to-speech.)'; else t='Press ▶ Play: each step is read aloud and moves on by itself.'; const e=$('#lvVnote'); if(e) e.textContent=t; }
let playing=false, utterTimer=null, token=0;
function stopVoice(){ token++; clearTimeout(utterTimer); try{synth&&synth.cancel()}catch(e){} $('#lvCard')?.classList.remove('speak'); }
function say(parts,done){ const my=++token; const mode=$('#lvVoice').value; const rate=+$('#lvRate').value;
 const q=parts.filter(p=>p.text&&(mode==='off'?false:mode==='en'?p.lang==='en':mode==='te'?p.lang==='te':true)).filter(p=>p.lang==='en'||pick('te'));
 const fallback=()=>{const len=parts.reduce((s,p)=>s+(p.text||'').length,0);utterTimer=setTimeout(()=>{if(my===token)done()},Math.max(3500,len*55/rate))};
 if(!synth||!q.length){fallback();return}
 $('#lvCard').classList.add('speak'); let i=0;
 const next=()=>{ if(my!==token)return; if(i>=q.length){$('#lvCard').classList.remove('speak');done();return}
  const p=q[i++]; const u=new SpeechSynthesisUtterance(p.text); const v=pick(p.lang); if(v){u.voice=v;u.lang=v.lang}else u.lang=p.lang==='te'?'te-IN':'en-IN'; u.rate=rate;
  u.onend=()=>setTimeout(next,250); u.onerror=()=>setTimeout(next,250); synth.speak(u); };
 next();
}

/* ---------- state + render ---------- */
let cI=0,qI=0,k=0,STEPS=[];
const C=()=>CH[cI], Q=()=>C().qs[qI];
function tree(){ $('#lvTree').innerHTML=CH.map((c,ci)=>{ const sn=c.qs.filter((_,i)=>seen[c.id+':'+i]).length; return `<button class="lch" data-cg="${ci}" aria-expanded="${ci===cI}"><span>${ci===cI?'▾':'▸'}</span><span class="fd" style="background:${COLORS[ci%COLORS.length]}"></span>${String(c.id).padStart(2,'0')}. ${esc(c.t.split(/[&(]/)[0].trim())}<span class="ct">${sn}/${c.qs.length}</span></button>${ci===cI?`<div class="lqs">${c.qs.map((q,i)=>`<button class="lq${i===qI?' cur':''}" data-qg="${i}"><span class="ok">${seen[c.id+':'+i]?'✓':'·'}</span><span>${esc(q.q.length>46?q.q.slice(0,44)+'…':q.q)}</span></button>`).join('')}</div>`:''}`}).join('');
 const tot=CH.reduce((s,c)=>s+c.qs.length,0), sn=Object.keys(seen).length; $('#lvProg').textContent=`${sn} / ${tot}`;
 const cur=$('#lvTree .lq.cur'); if(cur) cur.scrollIntoView({block:'nearest'}); }
function load(ci,qi,autoplay){ stopVoice(); cI=ci;qI=qi;k=0; const c=C(),q=Q(); STEPS=buildSteps(c,q);
 $('#lvCrumb').textContent=`${String(c.id).padStart(2,'0')}. ${c.t}  /  Question ${qi+1} of ${c.qs.length}`;
 $('#lvTitle').textContent=q.q;
 const mins=Math.max(2,Math.round(STEPS.reduce((s,x)=>s+(x.say||'').length+(x.te||'').length,0)/700));
 $('#lvChips').innerHTML=`<span class="chip">⏱ ${mins} min</span><span class="chip g">${c.p===3?'Must-know':'High priority'}</span><span class="chip p">${STEPS.length} steps</span>`;
 $('#lvSub').textContent=`Ref ${q.r} in your question bank photos · ${EN()?'English':'English + తెలుగు'} · voice narration`;
 $('#lvMet').innerHTML=`<div class="met">CHAPTER<b>${c.id} / ${CH.length}</b></div><div class="met">QUESTION<b>${qi+1} / ${c.qs.length}</b></div><div class="met">REF<b>${esc(q.r)}</b></div><div class="met">HAS CODE<b>${q.code?'Yes':'No'}</b></div>`;
 $('#lvLearn').innerHTML=c.rev.map((r,ri)=>`<label><input type="checkbox" data-lr="c${c.id}r${ri}"${rc['c'+c.id+'r'+ri]?' checked':''}>${fmt(r)}</label>`).join('');
 zI=-1; buildStage(c); tree(); go(0); if(autoplay) play(true); }
function go(n){ if(zI>=0) zoomOut(); stopVoice(); k=Math.max(0,Math.min(STEPS.length-1,n)); const s=STEPS[k], last=k===STEPS.length-1;
 $('#lvTrack').innerHTML=STEPS.map((x,i)=>`<button class="stp${i<k?' done':''}${i===k?' cur':''}" data-st="${i}" aria-label="Step ${i+1}: ${esc(x.lab)}"><b>${i+1}</b><span>${esc(x.lab)}</span></button>`).join('');
 $('#lvCount').textContent=`Step ${k+1} of ${STEPS.length}`;
 const nextQ=qI<C().qs.length-1?'Next question':(cI<CH.length-1?'Next chapter':'Finish');
 $('#lvCard').innerHTML=`<div class="stephd"><span>STEP ${k+1} / ${STEPS.length}</span><span class="tagx">${esc(s.tag)}</span></div><h3>${esc(s.title)}</h3>${s.html}
 <div class="keyidea"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><div>${EN()?`<p class="ki">KEY IDEA</p><p style="margin:0;font-size:13.5px">${fmt(sentences(Q().a)[0])}</p>`:`<p class="ki">KEY IDEA · తెలుగు</p><p class="te" style="margin:0;font-size:13.5px">${fmt(Q().te)}</p>`}</div></div>
 <div class="nav2"><button id="lvBack"${k===0?' disabled':''}>← Back</button><button class="nx" id="lvNext"><span>${last?nextQ:'Next: '+esc(STEPS[k+1].lab)}</span><span>→</span></button></div>
 <div class="keys"><kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause</div>`;
 paintStage(k,STEPS.length);
 if(last){ seen[C().id+':'+qI]=1; store.set('seen',seen); tree(); }
 if(playing) speakStep(); }
function speakStep(){ const s=STEPS[k]; say([{lang:'en',text:s.say},{lang:'te',text:s.te}],()=>{ if(!playing)return; if(k<STEPS.length-1) setTimeout(()=>{if(playing)go(k+1)},reduce?0:600); else { playing=false; $('#lvPlay').textContent='▶ Play'; } }); }
function play(on){ playing=on; $('#lvPlay').textContent=on?'❚❚ Pause':'▶ Play'; if(on) speakStep(); else stopVoice(); }
function nextQ(){ if(qI<C().qs.length-1) load(cI,qI+1,playing); else if(cI<CH.length-1) load(cI+1,0,playing); else close(); }
function open(ci,qi){ lv.classList.add('open'); document.body.style.overflow='hidden'; load(ci,qi,false); $('#lvClose').focus({preventScroll:true}); }
function close(){ play(false); lv.classList.remove('open'); document.body.style.overflow=''; }


/* ---------- zoom into a block ---------- */
let zI=-1, zAnim=0;
function tweenVB(to){ const svg=$('#lvStage svg'); if(!svg)return; const from=svg.getAttribute('viewBox').split(' ').map(Number); cancelAnimationFrame(zAnim);
 if(reduce){svg.setAttribute('viewBox',to.map(v=>v.toFixed(1)).join(' '));return}
 const t0=performance.now(), D=650, ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 const step=now=>{ const t=Math.min(1,(now-t0)/D), e=ease(t); svg.setAttribute('viewBox',from.map((f,i)=>(f+(to[i]-f)*e).toFixed(1)).join(' ')); if(t<1) zAnim=requestAnimationFrame(step); }; zAnim=requestAnimationFrame(step); }
function zoomTo(i){ if(!geo)return; play(false); const {N,n,vb,FDc}=geo; zI=(i+n)%n; const o=N[zI], d=FDc[zI]||[plain(C().flow[zI]),plain(C().flow[zI]),'',''];
 const t=o.top, w=vb[2]*0.42, h=w*vb[3]/vb[2]; tweenVB([t[0]-w*0.34,t[1]-h*0.42,w,h]);
 document.querySelectorAll('#lvStage .blk').forEach((b,j)=>{b.classList.toggle('dim',j!==zI);b.classList.toggle('open',j===zI)});
 const p=$('#lvZ'); p.hidden=false; p.classList.remove('in'); void p.offsetWidth; p.classList.add('in');
 p.innerHTML=`<div class="zh"><span class="tagx">Block ${zI+1} / ${n}</span><button id="lvZx" aria-label="Zoom out">✕ Zoom out</button></div>
 <h4>${esc(d[0])}</h4><p class="zl">${esc(C().flow[zI])}</p>
 <p class="zd l1"><b>Definition.</b> ${esc(d[1])}</p>
 ${EN()?'':`<div class="ztl l2"><p class="ki">తెలుగు</p><p class="te">${esc(d[2])}</p></div>`}
 ${d[3]?`<pre class="zex l3">${esc(d[3])}</pre>`:''}
 <div class="znav"><button id="lvZp">← Prev block</button><button id="lvZr">🔊 Read</button><button id="lvZn">Next block →</button></div>`;
 p.querySelector('#lvZx').focus({preventScroll:true}); }
function zoomOut(){ if(zI<0||!geo)return; zI=-1; stopVoice(); tweenVB(geo.vb); document.querySelectorAll('#lvStage .blk').forEach(b=>b.classList.remove('dim','open')); const p=$('#lvZ'); p.hidden=true; p.innerHTML=''; }
function readZoom(){ if(zI<0)return; const d=geo.FDc[zI]; if(!d)return; say([{lang:'en',text:d[0]+'. '+d[1]},{lang:'te',text:EN()?'':d[2]}],()=>{}); }
lv.addEventListener('click',e=>{ const t=e.target;
 if(t.closest('#lvZx')) return zoomOut();
 if(t.closest('#lvZp')) return zoomTo(zI-1);
 if(t.closest('#lvZn')) return zoomTo(zI+1);
 if(t.closest('#lvZr')) return readZoom();
 const b=t.closest('#lvStage .blk'); if(b){ e.stopPropagation(); zoomTo(+b.dataset.i); } });
lv.addEventListener('keydown',e=>{ const b=e.target.closest&&e.target.closest('#lvStage .blk'); if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();zoomTo(+b.dataset.i)} },true);

/* ---------- events ---------- */
document.addEventListener('click',e=>{ const b=e.target.closest('[data-lesson]'); if(!b)return; e.preventDefault(); e.stopPropagation(); const [c,q]=b.dataset.lesson.split(':').map(Number); open(CH.findIndex(x=>x.id===c),q); },true);
lv.addEventListener('click',e=>{ const t=e.target;
 if(t.closest('#lvClose')||t.closest('#lvAll')) return close();
 if(t.closest('#lvNext')) return k<STEPS.length-1?go(k+1):nextQ();
 if(t.closest('#lvBack')) return go(k-1);
 if(t.closest('#lvReplay')){ play(false); go(0); return play(true); }
 if(t.closest('#lvPlay')) return play(!playing);
 const st=t.closest('[data-st]'); if(st) return go(+st.dataset.st);
 const cg=t.closest('[data-cg]'); if(cg) return load(+cg.dataset.cg,0,false);
 const qg=t.closest('[data-qg]'); if(qg) return load(cI,+qg.dataset.qg,false);
});
lv.addEventListener('change',e=>{ const r=e.target.dataset.lr; if(r){ rc[r]=e.target.checked; store.set('rc',rc); const o=document.querySelector(`input[data-r="${r}"]`); if(o)o.checked=e.target.checked; } if(e.target.id==='lvVoice'){ vnote(); if(playing){stopVoice();speakStep()} } });
window.addEventListener('keydown',e=>{ if(!lv.classList.contains('open'))return; if(/SELECT|INPUT|TEXTAREA/.test(e.target.tagName))return; e.stopImmediatePropagation();
 if(zI>=0){ if(e.key==='Escape'||e.key==='z'){zoomOut();return} if(e.key==='ArrowRight'){e.preventDefault();zoomTo(zI+1);return} if(e.key==='ArrowLeft'){e.preventDefault();zoomTo(zI-1);return} }
 if(e.key==='ArrowRight'){e.preventDefault(); k<STEPS.length-1?go(k+1):nextQ();}
 else if(e.key==='ArrowLeft'){e.preventDefault();go(k-1)}
 else if(e.key==='r'||e.key==='R'){play(false);go(0);play(true)}
 else if(e.key===' '){e.preventDefault();play(!playing)}
 else if(e.key==='Escape')close(); },true);
vnote();
document.addEventListener('pwi-lang',()=>{ vnote(); if(lv.classList.contains('open')){ const keep=k; load(cI,qI,false); go(Math.min(keep,STEPS.length-1)); } });
lv.querySelectorAll('.langsel').forEach(x=>x.value=window.PWI_LANG||'both');
}
