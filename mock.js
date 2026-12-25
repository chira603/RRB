const {T,S,Q}=QB,$=s=>document.querySelector(s),A=$('#app'),L='ABCD';
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const fmt=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(s%60).padStart(2,'0')};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const QA=Q.filter(q=>q.s.length||!(q.im||q.oi));
let H=[];try{H=JSON.parse(localStorage.getItem('mock-hist')||'[]')}catch(e){}
let tmr=null,st=null;
const byShift=n=>Q.filter(q=>q.s.includes(n)),byTopic=t=>Q.filter(q=>q.t===t);
function home(){clearInterval(tmr);const sh=Object.keys(S).map(Number);
A.innerHTML=`<div class="hero"><h1>📝 મોક ટેસ્ટ સેન્ટર</h1><p>RRB NTPC Graduate 2025 CBT-1 ગણિતના ${QA.length} પ્રશ્નો · સત્તાવાર ઉત્તરકુંજી · વિગતવાર વિશ્લેષણ</p></div>
<div class="cards"><button class="bigc act" onclick="setup()"><span class="i">🚉</span><b>RRB સ્ટેશન માસ્ટર એક્ચ્યુઅલ ટેસ્ટ</b><small>નામ અને પ્રશ્ન સંખ્યા આપો · પ્રતિ પ્રશ્ન 1 મિનિટ · દર વખતે રેન્ડમ પ્રશ્નો · ઓરિજિનલ CBT ફોર્મેટ · ચાર્ટ સાથે વિશ્લેષણ</small></button>
<button class="bigc" style="--c:#5b4bd5" onclick="startP('બધા પ્રશ્નો · મોક ટેસ્ટ',QA)"><span class="i">📝</span><b>બધા પ્રશ્નો મોક ટેસ્ટ</b><small>${QA.length} પ્રશ્નો · પ્રેક્ટિસ મોડ (તરત જવાબ દેખાય)</small></button>
<button class="bigc" style="--c:#0b6fcf" onclick="shifts()"><span class="i">🗓️</span><b>શિફ્ટ-વાઈઝ પેપર</b><small>${sh.length} શિફ્ટ · દરેકના 30 પ્રશ્નો</small></button>
<button class="bigc" style="--c:#00876c" onclick="topics()"><span class="i">📚</span><b>ટોપિક-વાઈઝ પેપર</b><small>${T.length-1} ચેપ્ટર</small></button></div>
<div class="box"><h3>📈 તમારા છેલ્લા પ્રયાસો</h3>${hist()}</div>`}
function hist(){if(!H.length)return'<p>હજુ કોઈ ટેસ્ટ આપી નથી. પહેલો ટેસ્ટ શરૂ કરો!</p>';const h=H.slice(-10),w=60;
return`<svg viewBox="0 0 ${h.length*w+20} 150" style="width:100%;max-width:640px">${h.map((x,i)=>{const p=Math.max(0,x.pct),ht=p*1.0;return`<rect x="${10+i*w+8}" y="${115-ht}" width="${w-16}" height="${ht}" rx="5" fill="${p>=60?'#27a56b':p>=40?'#f0a000':'#e5534b'}"/><text x="${10+i*w+w/2}" y="${110-ht}" text-anchor="middle" font-size="11" font-weight="700">${Math.round(x.pct)}%</text><text x="${10+i*w+w/2}" y="132" text-anchor="middle" font-size="9">${esc(x.name).slice(0,8)}</text><text x="${10+i*w+w/2}" y="144" text-anchor="middle" font-size="8" fill="#778">${x.d}</text>`}).join('')}</svg>`}
function shifts(){const sh=Object.keys(S).map(Number),ds=[...new Set(sh.map(n=>S[n][0]))];
A.innerHTML=`<button class="btn g back" onclick="home()">← પાછા</button><div class="box"><h2>🗓️ શિફ્ટ-વાઈઝ પેપર</h2>${ds.map(d=>`<div class="dt">${d}</div><div class="chips">${sh.filter(n=>S[n][0]===d).map(n=>`<button class="chip" onclick="startP('શિફ્ટ ${n} · ${d} · ${S[n][1]}',byShift(${n}))">શિફ્ટ ${n} <small>${S[n][1].split(' - ')[0]} · ${byShift(n).length} પ્ર.</small></button>`).join('')}</div>`).join('')}</div>`}
function topics(){A.innerHTML=`<button class="btn g back" onclick="home()">← પાછા</button><div class="box"><h2>📚 ટોપિક-વાઈઝ પેપર</h2><div class="chips">${T.map((n,i)=>({n,i,c:byTopic(i).length})).filter(x=>x.c).map(x=>`<button class="chip" onclick="startP('${x.n}',byTopic(${x.i}))">${x.n} <small>${x.c} પ્ર.</small></button>`).join('')}</div></div>`}
function setup(){const mx=QA.length;A.innerHTML=`<button class="btn g back" onclick="home()">← પાછા</button><div class="box"><h2>🚉 RRB સ્ટેશન માસ્ટર એક્ચ્યુઅલ ટેસ્ટ</h2><p>સૂચના: દરેક સાચા જવાબ પર <b>+1 ગુણ</b>, દરેક ખોટા જવાબ પર <b>−1/3 ગુણ (નેગેટિવ માર્કિંગ)</b>; છોડેલા પ્રશ્નના 0 ગુણ. સમય = પ્રશ્ન સંખ્યા × 1 મિનિટ. સમય પૂરો થતાં ટેસ્ટ આપમેળે સબમિટ થશે.</p>
<label class="f"><span>તમારું નામ</span><input type="text" id="nm" placeholder="નામ લખો" maxlength="30"></label><label class="f"><span>પ્રશ્નોની સંખ્યા (1 – ${mx})</span><input type="number" id="nq" min="1" max="${mx}" value="30"></label><p>⏱️ કુલ સમય: <b id="tt">30 મિનિટ</b></p><button class="btn r" onclick="go()">▶ ટેસ્ટ શરૂ કરો</button></div>`;
const u=()=>{const n=Math.min(mx,Math.max(1,+$('#nq').value||1));$('#tt').textContent=n+' મિનિટ ('+fmt(n*60)+')'};$('#nq').oninput=u;
window.go=()=>{const nm=$('#nm').value.trim(),n=Math.min(mx,Math.max(1,+$('#nq').value||0));if(!nm)return alert('કૃપા કરી નામ લખો');
const qs=shuf(QA).slice(0,n).map(q=>{const p=shuf([0,1,2,3]);return{...q,o:p.map(i=>q.o[i]),oi:q.oi&&p.map(i=>q.oi[i]),a:p.indexOf(q.a),p}});run({title:'RRB સ્ટેશન માસ્ટર એક્ચ્યુઅલ ટેસ્ટ',name:nm,qs,mode:'act',secs:n*60})}}
function startP(title,qs){run({title,name:'પ્રેક્ટિસ',qs:[...qs],mode:'pr',secs:0})}
function run(c){clearInterval(tmr);const n=c.qs.length;st={...c,n,cur:0,an:Array(n).fill(null),vis:Array(n).fill(0),mk:Array(n).fill(0),tm:Array(n).fill(0),el:0,t0:Date.now()};st.vis[0]=1;draw();
let last=Date.now();tmr=setInterval(()=>{const d=Math.floor((Date.now()-last)/1000);if(d<1)return;last+=d*1000;const add=st.mode==='act'?Math.min(d,st.secs-st.el):d;st.el+=add;st.tm[st.cur]+=add;window.save&&save();if(st.mode==='act'&&st.el>=st.secs){clearInterval(tmr);alert('સમય પૂરો! ટેસ્ટ સબમિટ થઈ રહ્યો છે.');fin()}$('#tm')&&($('#tm').textContent=st.mode==='act'?fmt(st.secs-st.el):fmt(st.el))},1000)}
const stat=i=>st.an[i]!=null?(st.mk[i]?'am':'an'):st.mk[i]?'mk':st.vis[i]?'na':'';
function draw(){const q=st.qs[st.cur],i=st.cur,pr=st.mode==='pr',sel=st.an[i],done=pr&&sel!=null;
A.innerHTML=`<div class="tb"><b>${esc(st.title)}${st.mode==='act'?' · '+esc(st.name):''}</b><span class="en" style="margin:0">✔ +1 &nbsp; ✘ −1/3</span><span>${pr?'⏱️ પસાર સમય':'⏳ બાકી સમય'} <span class="tm ${pr?'pr':''}" id="tm">${pr?fmt(st.el):fmt(st.secs-st.el)}</span></span><button class="btn ${pr?'ok':'r'}" onclick="submit()">${pr?'✔ પૂર્ણ કરો':'સબમિટ'}</button></div>
<div class="tl"><div class="box"><div class="qn">પ્ર. ${i+1} / ${st.n} · ${esc(T[q.t])}${q.e?'<span class="en">English</span>':''}</div>${q.q?`<div class="qt">${esc(q.q)}</div>`:''}${q.im?`<img class="qi" src="${q.im}" alt="પ્રશ્ન ${i+1}">`:''}
${q.o.map((o,k)=>`<button class="op ${done?(k===q.a?'ok':k===sel?'no':''):sel===k?'sel':''}" data-k="${k}"><i>${L[k]}</i>${q.oi?`<img class="qi" src="${q.oi[k]}" alt="${L[k]}">`:`<span>${esc(o)}</span>`}</button>`).join('')}
${done?`<p class="ans">${sel===q.a?'✅ સાચો જવાબ!':'❌ સાચો જવાબ: <b>'+L[q.a]+(q.oi?'':'. '+esc(q.o[q.a]))+'</b>'}</p>`:''}
<div class="nav"><button class="btn g" onclick="mv(-1)" ${i?'':'disabled'}>← પાછળ</button>${pr?'':`<button class="btn" onclick="sn(0)">સેવ અને આગળ</button><button class="btn pu" onclick="sn(1)">માર્ક ફોર રીવ્યુ અને આગળ</button><button class="btn g" onclick="clr()">જવાબ સાફ કરો</button>`}<button class="btn g" onclick="mv(1)" ${i<st.n-1?'':'disabled'}>આગળ →</button></div></div>
<div class="box"><b>પ્રશ્ન પેલેટ</b><div class="pal">${st.qs.map((_,k)=>`<button class="pb ${pr?(st.an[k]==null?'':(st.an[k]===st.qs[k].a?'c1':'c0')):stat(k)} ${k===i?'cur':''}" onclick="jmp(${k})">${k+1}</button>`).join('')}</div>
<div class="lg">${pr?'<span><i style="background:#27a56b"></i>સાચા</span><span><i style="background:#e5534b"></i>ખોટા</span><span><i style="background:#cfd3e6"></i>બાકી</span>':'<span><i style="background:#cfd3e6"></i>જોયું નથી</span><span><i style="background:#e5534b"></i>જવાબ નથી</span><span><i style="background:#27a56b"></i>જવાબ આપ્યો</span><span><i style="background:#7b3fe4"></i>રીવ્યુ માટે</span>'}</div></div></div>`;
document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{if(done)return;st.an[i]=+b.dataset.k;draw()})}
const jmp=k=>{st.cur=k;st.vis[k]=1;draw();scrollTo(0,0)},mv=d=>jmp(Math.min(st.n-1,Math.max(0,st.cur+d)));
const sn=m=>{st.mk[st.cur]=m;mv(1)},clr=()=>{st.an[st.cur]=null;draw()};
function submit(){const a=st.an.filter(x=>x!=null).length;if(confirm(`તમે ${a} / ${st.n} પ્રશ્નોના જવાબ આપ્યા છે. શું સબમિટ કરવું છે?`))fin()}
// Result analysis (CCE 2.0 mock design)
function fin(){clearInterval(tmr);const q=st.qs,n=st.n,act=st.mode==='act';
const R=q.map((x,i)=>st.an[i]==null?2:st.an[i]===x.a?1:0),cnt=v=>R.filter(r=>r===v).length,c=cnt(1),w=cnt(0),s=cnt(2),at=c+w;
const neg=w/3,score=c-neg,pct=score/n*100,acc=at?c/at*100:0,used=st.el,avg=used/n,marked=st.mk.filter(Boolean).length;
const col=p=>p>=70?'#2f9e44':p>=40?'#f08c00':'#e03131';
const add=(m,k,i)=>{const t=m[k]=m[k]||{k,n:0,c:0,w:0,s:0,tm:0};t.n++;t.tm+=st.tm[i];t[['w','c','s'][R[i]]]++};
const gm={},tm={};q.forEach((x,i)=>{add(gm,(GRP.find(g=>x.t>=g[1]&&x.t<=g[2])||GRP[GRP.length-1])[0],i);add(tm,T[x.t],i)});
const fill=m=>Object.values(m).map(v=>({...v,acc:v.c/v.n*100,sc:v.c-v.w/3})),secs=fill(gm),tops=fill(tm).sort((a,b)=>b.acc-a.acc);
H.push({name:st.name==='પ્રેક્ટિસ'?st.title.slice(0,18):st.name,pct,d:new Date().toLocaleDateString('en-GB').slice(0,5),sc:score.toFixed(2)+' / '+n});try{localStorage.setItem('mock-hist',JSON.stringify(H.slice(-30)))}catch(e){}
const V=pct>=75?['ઉત્કૃષ્ટ','#2f9e44','ખૂબ સરસ તૈયારી. આ ઝડપ અને ચોકસાઈ જાળવી રાખો.']:pct>=55?['સારું','#0b7285','મજબૂત દેખાવ. નબળા ટોપિક સુધારશો તો સ્કોર વધુ ઊંચો જશે.']:pct>=35?['મધ્યમ','#f08c00','પાયો બની રહ્યો છે. ખોટા જવાબ ઘટાડો અને નબળા ટોપિક ફરી કરો.']:['વધુ મહેનત જરૂરી','#e03131','પહેલાં સૂત્રો રિવાઇઝ કરો, પછી ટોપિક પ્રમાણે પેપર આપો.'];
const R2=62,C=2*Math.PI*R2;let off=0;
const donut=`<svg viewBox="0 0 160 160" style="width:100%;max-width:230px;margin:auto;display:block" role="img" aria-label="સાચા ${c}, ખોટા ${w}, છોડેલા ${s}"><g transform="translate(80 80) rotate(-90)">${[[c,'#2f9e44'],[w,'#e03131'],[s,'#868e96']].map(([v,k])=>{const l=v/n*C,e=`<circle r="${R2}" fill="none" stroke="${k}" stroke-width="24" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}"/>`;off+=l;return e}).join('')}</g><text x="80" y="82" text-anchor="middle" font-size="26" font-weight="800">${Math.round(acc)}%</text><text x="80" y="100" text-anchor="middle" font-size="11">ચોકસાઈ</text></svg><div class="lg" style="justify-content:center"><span><i class="g"></i>સાચા ${c}</span><span><i class="r"></i>ખોટા ${w}</span><span><i class="n"></i>છોડેલા ${s}</span></div>`;
const br=(l,p,k,r)=>`<div class="br"><span>${esc(l)}</span><div class="tr"><i style="width:${Math.max(0,Math.min(100,p))}%;background:${k}"></i></div><b>${r}</b></div>`;
const table=(head,rows)=>`<div class="tbl"><table><tr><th>${head}</th><th>કુલ</th><th>સાચા</th><th>ખોટા</th><th>છોડેલા</th><th>ગુણ</th><th>ચોકસાઈ</th><th>સમય/પ્ર.</th><th>સ્તર</th></tr>${rows.map(x=>{const a=x.c+x.w?x.c/(x.c+x.w)*100:0,L3=x.acc>=70?['g','મજબૂત']:x.acc>=40?['a','સુધારો']:x.c+x.w?['r','નબળું']:['n','પ્રયાસ નથી'];return`<tr><td>${esc(x.k)}</td><td>${x.n}</td><td>${x.c}</td><td>${x.w}</td><td>${x.s}</td><td><b>${x.sc.toFixed(2)}</b></td><td>${Math.round(a)}%</td><td>${Math.round(x.tm/x.n)}s</td><td><span class="tg2 ${L3[0]}">${L3[1]}</span></td></tr>`}).join('')}</table></div>`;
const avR=v=>{const k=st.tm.filter((_,i)=>R[i]===v);return k.length?k.reduce((a,b)=>a+b,0)/k.length:0};
const mx=Math.max(72,...st.tm),line=`<div class="tl">${st.tm.map((v,i)=>`<div class="col ${['r','g','n'][R[i]]}" style="height:${Math.max(2,v/mx*100)}%" title="પ્ર.${i+1}: ${v}s"></div>`).join('')}<div class="l50" style="bottom:${60/mx*100}%"><span>60s</span></div></div>`;
const tips=[],strong=tops.filter(x=>x.acc>=70).slice(0,3),weak=[...tops].reverse().filter(x=>x.acc<50).slice(0,3),slow=st.tm.filter(v=>v>90).length,rush=R.filter((r,i)=>r===0&&st.tm[i]<15).length;
if(strong.length)tips.push(['good','💪 મજબૂત ટોપિક: <b>'+strong.map(x=>esc(x.k)).join(', ')+'</b>']);
if(weak.length)tips.push(['bad','⚠️ પહેલાં આ ટોપિક કરો: <b>'+weak.map(x=>esc(x.k)).join(', ')+'</b>']);
if(w)tips.push(['bad',`➖ ખોટા જવાબથી ${neg.toFixed(2)} ગુણ કપાયા. ખાતરી ન હોય તો વિકલ્પો ઘટાડ્યા વગર અંદાજ ન લગાવો.`]);
if(rush>2)tips.push(['bad',`⚡ ${rush} ખોટા જવાબ 15 સેકન્ડથી ઓછા સમયમાં આપ્યા. પ્રશ્ન પૂરો વાંચો.`]);
if(slow)tips.push(['',`🐢 ${slow} પ્રશ્નમાં 90 સેકન્ડથી વધુ સમય ગયો. અઘરો પ્રશ્ન માર્ક કરી આગળ વધો.`]);
if(s>n*.3)tips.push(['',`📝 ${s} પ્રશ્ન છોડ્યા. સમયનું આયોજન કરી વધુ પ્રશ્નો અજમાવો.`]);
if(!tips.length)tips.push(['good','✅ સમય અને ચોકસાઈ બંને સંતુલિત રહ્યાં.']);
const kp=(v,l,k)=>`<div class="kpi" style="--c:${k}"><b>${v}</b><small>${l}</small></div>`,panel=(h,b)=>`<div class="panel"><h2>${h}</h2>${b}</div>`;
A.innerHTML=`<div class="cr"><div class="hero"><div class="in"><p class="kick">પરિણામ વિશ્લેષણ · Result Analysis</p><h1>${act?esc(st.name)+' નું પરિણામ':'તમારું પરિણામ'}</h1><div class="by">Made by Chirag Patel</div><div class="meta"><span>${esc(st.title)}</span><span>${n} પ્રશ્નો</span><span>⏱ ${fmt(used)}${act?' / '+fmt(st.secs):''}</span><span>📅 ${new Date().toLocaleDateString('en-GB')}</span></div></div></div>
<div class="panel score"><div class="big">${score.toFixed(2)}<small> / ${n}</small></div><div class="verdict"><span class="vb" style="background:${V[1]}">${V[0]}</span><br>${V[2]}<br>સ્કોર <b>${pct.toFixed(1)}%</b> · નેગેટિવ <b>−${neg.toFixed(2)}</b></div></div>
<div class="panel"><div class="kpis">${kp(c,'સાચા જવાબ','#2f9e44')}${kp(w,'ખોટા જવાબ','#e03131')}${kp(s,'છોડેલા','#868e96')}${kp(at+' / '+n,'પ્રયાસ','#0b6fcf')}${kp(acc.toFixed(1)+'%','ચોકસાઈ','#7c3aed')}${kp(marked,'રિવ્યૂ માટે માર્ક','#6741d9')}${kp(fmt(used),'કુલ સમય','#0f9d8a')}${kp(Math.round(avg)+'s','સરેરાશ / પ્રશ્ન','#e8590c')}</div></div>
${panel('🎯 એકંદર દેખાવ',`<div class="two"><div>${donut}</div><div class="bars"><h3>વિભાગ પ્રમાણે ચોકસાઈ</h3>${secs.map(x=>br(x.k,x.acc,col(x.acc),Math.round(x.acc)+'%')).join('')}<h3>સરેરાશ સમય</h3>${[[1,'સાચા','#2f9e44'],[0,'ખોટા','#e03131'],[2,'છોડેલા','#868e96']].map(([v,l,k])=>br(l,avR(v)/90*100,k,Math.round(avR(v))+'s')).join('')}</div></div>`)}
${panel('📚 વિભાગ પ્રમાણે વિશ્લેષણ',table('વિભાગ',secs))}
${panel('🧩 ટોપિક પ્રમાણે વિશ્લેષણ',table('ટોપિક',tops))}
${panel('⏱️ પ્રશ્ન પ્રમાણે સમય',line+'<div class="lg"><span><i class="g"></i>સાચા</span><span><i class="r"></i>ખોટા</span><span><i class="n"></i>છોડેલા</span></div>')}
${panel('💡 સુધારા માટે સૂચનો',`<ul class="ins">${tips.map(([k,t])=>`<li class="${k}">${t}</li>`).join('')}</ul>`)}
${panel('🔍 પ્રશ્ન પ્રમાણે સમીક્ષા',`<div class="flt">${[['a','બધા',n],['0','ખોટા',w],['2','છોડેલા',s],['1','સાચા',c],['m','માર્ક કરેલા',marked]].map(([f,l,v])=>`<button data-f="${f}">${l} (${v})</button>`).join('')}</div><div id="rl"></div>`)}
${panel('📈 તમારા ગયા પ્રયત્નો','<div class="hrow"><b>નામ</b><b>ગુણ</b><b>ટકા</b><b>તારીખ</b></div>'+H.slice(-8).reverse().map(h=>`<div class="hrow"><span>${esc(h.name)}</span><span>${h.sc||'—'}</span><span>${h.pct.toFixed(1)}%</span><span>${h.d}</span></div>`).join(''))}
<div class="acts2"><button class="o" id="again">🔁 નવી ટેસ્ટ</button><button id="hm">🏠 મોક હોમ</button><button onclick="print()">🖨️ પ્રિન્ટ</button></div></div>`;
const show=f=>{document.querySelectorAll('.flt button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));
$('#rl').innerHTML=q.map((x,i)=>({x,i})).filter(({i})=>f==='a'||(f==='m'?st.mk[i]:R[i]==f)).map(({x,i})=>`<div class="rq ${['no','ok',''][R[i]]}"><div class="qm"><b>પ્ર. ${i+1}</b><span class="tg2 ${['r','g','n'][R[i]]}">${['ખોટો','સાચો','છોડેલો'][R[i]]}</span><span>${esc(T[x.t])}</span><span>⏱ ${st.tm[i]}s</span></div>${x.q?`<div class="qt2">${esc(x.q)}</div>`:''}${x.im?`<img class="qi" loading="lazy" src="${x.im}" alt="પ્રશ્ન ${i+1}">`:''}${x.o.map((o,k)=>`<div class="ro ${k===x.a?'c':k===st.an[i]?'w':''}">${L[k]}. ${x.oi?`<img class="qi" loading="lazy" src="${x.oi[k]}" alt="${L[k]}">`:esc(o)}${k===st.an[i]?' <small>(તમારો જવાબ)</small>':''}</div>`).join('')}</div>`).join('')||'<p>કોઈ પ્રશ્ન નથી.</p>'};
document.querySelectorAll('.flt button').forEach(b=>b.onclick=()=>show(b.dataset.f));show(w?'0':'a');
$('#again').onclick=()=>act&&PAPER?paper(PAPER.title,PAPER.pool,PAPER.n):home();$('#hm').onclick=()=>home();scrollTo(0,0)}
home();

// formal exam papers: full mixed, subject group and single topic (timer, -1/3 marking, shuffled)
const GRP=[['અંકગણિત',1,10],['બીજગણિત',11,14],['ભૂમિતિ અને ક્ષેત્રમિતિ',15,23],['ત્રિકોણમિતિ',24,26],['સંખ્યા પદ્ધતિ અને આંકડાશાસ્ત્ર',27,31],['સામાન્ય ગણિત',0,0]];
const inT=(a,b)=>QA.filter(q=>q.t>=a&&q.t<=b);
// takes questions from every topic in turn, so a mixed paper covers all of them
function mix(pool,n){const by={};shuf(pool).forEach(q=>(by[q.t]=by[q.t]||[]).push(q));const L2=shuf(Object.values(by)),out=[];while(out.length<n&&L2.some(a=>a.length))L2.forEach(a=>{if(a.length&&out.length<n)out.push(a.pop())});return shuf(out)}
let PAPER=null;
function paper(title,pool,n){n=Math.min(n,pool.length);PAPER={title,pool,n};
A.innerHTML=`<button class="btn g back" onclick="home()">← પાછા</button><div class="box sheet"><div class="ph"><small>RRB સ્ટેશન માસ્ટર · મોક ટેસ્ટ પેપર</small><h2>${title}</h2></div>
<table><tr><th>પ્રશ્નો</th><td>${n}</td></tr><tr><th>કુલ ગુણ</th><td>${n}</td></tr><tr><th>સમય</th><td>${n} મિનિટ</td></tr><tr><th>સાચો જવાબ</th><td>+1</td></tr><tr><th>ખોટો જવાબ</th><td>−1/3</td></tr></table>
<ol class="ins"><li>દરેક પ્રશ્નનો એક જ સાચો વિકલ્પ પસંદ કરો.</li><li>છોડેલા પ્રશ્નના 0 ગુણ.</li><li>સમય પૂરો થતાં પેપર આપમેળે જમા થશે.</li></ol>
<label class="f"><span>ઉમેદવારનું નામ</span><input type="text" id="nm" maxlength="30"></label><p id="er"></p><button class="btn r" onclick="begin()">▶ ટેસ્ટ શરૂ કરો</button></div>`;scrollTo(0,0)}
function begin(){const nm=$('#nm').value.trim();if(!nm){$('#er').textContent='કૃપા કરી નામ લખો';return}
const qs=mix(PAPER.pool,PAPER.n).map(q=>{const p=shuf([0,1,2,3]);return{...q,o:p.map(i=>q.o[i]),oi:q.oi&&p.map(i=>q.oi[i]),a:p.indexOf(q.a),p}});run({title:PAPER.title,name:nm,qs,mode:'act',secs:qs.length*60})}
const card=(i,t,s,on,c)=>`<button class="bigc" style="--c:${c}" onclick="${on}"><span class="i">${i}</span><b>${t}</b><small>${s}</small></button>`;
home=function(){clearInterval(tmr);A.innerHTML=`<div class="hero"><h1>📝 મોક ટેસ્ટ પેપર</h1><p>${QA.length} પ્રશ્નો · ${T.filter((x,i)=>byTopic(i).length).length} ટોપિક · ઔપચારિક CBT ફોર્મેટ</p></div>
<h3>1. મિક્સ પેપર (બધા ટોપિક)</h3><div class="cards">${[[30,'ટૂંકું પેપર'],[50,'અર્ધ પેપર'],[100,'પૂર્ણ પેપર']].map(([n,t])=>card('🚉',t,`${n} પ્રશ્નો · ${n} મિનિટ`,`paper('મિક્સ ${t}',QA,${n})`,'#c62828')).join('')}</div>
<h3>2. વિભાગ પ્રમાણે પેપર</h3><div class="cards">${GRP.map(([g,a,b])=>inT(a,b).length?card('📘',g,`${Math.min(30,inT(a,b).length)} પ્રશ્નો`,`paper('${g}',inT(${a},${b}),30)`,'#12306b'):'').join('')}</div>
<h3>3. અન્ય</h3><div class="cards">${card('📚','ટોપિક પ્રમાણે પેપર','દરેક ટોપિકનું અલગ પેપર','topics()','#00876c')}${card('🗓️','શિફ્ટ પ્રમાણે પેપર',`${Object.keys(S).length} શિફ્ટ`,'shifts()','#0b6fcf')}${card('✏️','પ્રેક્ટિસ મોડ','તરત જવાબ દેખાય',"startP('બધા પ્રશ્નો · પ્રેક્ટિસ',QA)",'#7b3fe4')}${card('🔢','તમારી સંખ્યા પ્રમાણે','પ્રશ્ન સંખ્યા જાતે પસંદ કરો','setup()','#e65100')}${card('📖','સૂત્ર રિવિઝન ટેસ્ટ','નોટ્સનાં સૂત્રો પર',"location.href='index.html#mock'",'#b7791f')}</div>
<div class="box"><h3>📈 તમારા છેલ્લા પ્રયાસો</h3>${hist()}</div>`;scrollTo(0,0)};
topics=function(){A.innerHTML=`<button class="btn g back" onclick="home()">← પાછા</button><div class="box"><h2>📚 ટોપિક પ્રમાણે પેપર</h2>${GRP.map(([g,a,b])=>{const l=T.map((n,i)=>({n,i,c:byTopic(i).length})).filter(x=>x.c&&x.i>=a&&x.i<=b);return l.length?`<div class="dt">${g}</div><div class="chips">${l.map(x=>`<button class="chip" onclick="paper(T[${x.i}],byTopic(${x.i}),30)">${x.n} <small>${Math.min(30,x.c)} પ્ર.</small></button>`).join('')}</div>`:''}).join('')}</div>`;scrollTo(0,0)};
home();
