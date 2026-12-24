const app=document.getElementById('app'),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const num=(t,q,a,why='')=>{const s=new Set([a]);while(s.size<4){const v=a+R(-9,9);if(v>0)s.add(v)}return{t,q,a:String(a),o:mix([...s].map(String)),why}};
const L=c=>String.fromCharCode(65+(c.charCodeAt(0)-65+1)%26),days="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(' ');
const word=(t,q,a,o,why)=>({t,q,a,o:mix(o),why});
const bars=v=>v.map((x,i)=>`<div class="bar" style="width:${x/6}%">${2021+i}: ${x}</div>`).join('');
const di=k=>()=>{const v=[1,2,3,4].map(()=>R(10,30)*20),s=v.reduce((a,b)=>a+b),h='Passengers (thousands)'+bars(v);
return k==0?num('Tables, Text & Multi-source Data',h+'Average per year?',s/4,'Total ÷ 4'):k==1?num('Bar, Line & Pie Charts',h+'Highest minus lowest?',Math.max(...v)-Math.min(...v)||0):num('Bar, Line & Pie Charts',h+'Total for all four years?',s)};
const G=[
()=>{const a=R(2,9)*6,b=R(2,9)*4;let x=a,y=b;while(y)[x,y]=[y,x%y];return num('LCM & HCF',`LCM of ${a} and ${b}?`,a*b/x,'Product ÷ HCF')},
()=>{const k=R(10,60);return num('Ratio & Proportion',`Divide ${5*k} in 2:3. Larger share?`,3*k)},
()=>{const m=R(20,60);return num('Averages',`Average of ${m-4}, ${m}, ${m+1}, ${m+3}?`,m)},
()=>{const p=R(2,9)*5,n=R(2,20)*20;return num('Percentages',`${p}% of ${n}?`,p*n/100)},
()=>{const c=R(2,30)*20,p=R(1,8)*5;return num('Profit, Loss & Discount',`CP ₹${c}, profit ${p}%. SP?`,c*(100+p)/100,'CP×(100+P)/100')},
()=>{const s=R(2,8)*18,t=R(2,9)*2;return num('Time, Speed & Distance',`Distance in metres at ${s} km/h for ${t} s?`,s*5/18*t)},
()=>{const k=R(1,9);return num('Time & Work',`A takes ${3*k} days, B ${6*k}. Together?`,2*k,'ab/(a+b)')},
()=>{const a=R(2,9),d=R(2,7),n=R(8,20);return num('Arithmetic Progression',`${n}th term of ${a}, ${a+d}, ${a+2*d}…?`,a+(n-1)*d)},
()=>{const v=R(2,20),d=R(2,9);return num('Units, Mass, Weight & Density',`Mass ${v*d} g, volume ${v} cm³. Density (g/cm³)?`,d)},
()=>{const m=R(1,10)*2,v=R(2,9);return num('Work, Power & Energy',`KE (J) of ${m} kg at ${v} m/s?`,m*v*v/2,'½mv²')},
()=>{const a=R(40,90),b=R(20,39);return num('Speed, Velocity & Relative Velocity',`Relative speed of ${a} and ${b} km/h, same direction?`,a-b)},
()=>{const i=R(2,9),r=R(3,30);return num('Basic Electricity',`Voltage for ${i} A through ${r} Ω?`,i*r,'V=IR')},
()=>{const e=R(10,40),m=R(2,8);return num('Levers & Simple Machines',`Load ${e*m} N lifted by ${e} N. Mechanical advantage?`,m)},
di(0),di(1),di(2),
()=>{const a=R(30,60),b=R(30,60),c=R(5,20);return num('Venn Diagrams',`${a} read A, ${b} read B, ${c} read both. At least one?`,a+b-c)},
()=>{const h=R(1,11),m=R(0,11)*5;let x=Math.abs(30*h-5.5*m);x=Math.min(x,360-x);return word('Clocks',`Angle at ${h}:${String(m).padStart(2,'0')}?`,x+'°',[0,15,30,45].map(d=>(x+d)%195+'°'),'Difference of 30H and 5.5M')},
()=>{const d=R(0,6),n=R(20,300),a=days[(d+n)%7];return word('Calendars',`Today is ${days[d]}. Day after ${n} days?`,a,[0,1,2,3].map(i=>days[(d+n+i)%7]),'Use n mod 7')},
()=>{const s=R(1,30),d=R(2,9);return num('Series Completion',`${s}, ${s+d}, ${s+2*d+1}, ${s+3*d+3}, ?`,s+4*d+6,'Differences rise by 1')},
()=>{const w=mix(['RAIL','TRAIN','SIGNAL','TRACK','COACH','GUARD'])[0],f=x=>[...x].map(L).join(''),a=f(w);return word('Coding-Decoding',`If each letter moves one forward, ${w} is`,a,[a,f(a),w.split('').reverse().join(''),f(f(a))],'+1 shift')},
()=>{const l=R(8,30),r=R(8,30);return num('Ranking & Arrangement',`Ravi is ${l}th from left and ${r}th from right. Total?`,l+r-1)},
()=>{const a=R(3,9),b=R(11,19);return num('Analogy',`${a} : ${a*a} :: ${b} : ?`,b*b,'Square')}];
const part=n=>T.find(x=>x[1]==n)[0];
const fixed=()=>Q.map(([t,q,a,...w])=>({t,q,a,o:mix([a,...w]),why:''}));
function set(filter,n){const m=new Map();fixed().filter(filter).forEach(x=>m.set(x.q,x));const g=G.filter(f=>filter(f()));for(let i=0;g.length&&m.size<n&&i<2000;i++){const x=g[i%g.length]();m.set(x.q,x)}return mix([...m.values()]).slice(0,n)}
function quiz(list,box,exam){const pick=[];box.innerHTML=list.map((x,i)=>`<div class="box"><b>Q${i+1}.</b> ${x.q}${x.o.map((o,j)=>`<button class="opt" data-i="${i}" data-j="${j}">${o}</button>`).join('')}<small></small></div>`).join('')+(exam?'<button id="end">ટેસ્ટ જમા કરો</button><div id="res"></div>':'');
const cards=[...box.querySelectorAll('.box')];
const mark=i=>{const x=list[i];cards[i].querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(x.o[j]==x.a)b.classList.add('ok');else if(pick[i]==j)b.classList.add('no')});cards[i].querySelector('small').textContent='જવાબ: '+x.a+(x.why?' — '+x.why:'')};
box.onclick=e=>{const d=e.target.dataset;if(!d.j)return;const i=+d.i;pick[i]=+d.j;if(exam){cards[i].querySelectorAll('.opt').forEach(b=>b.classList.remove('sel'));e.target.classList.add('sel')}else mark(i)};
if(!exam)return;let left=90*60;clearInterval(window.tm);
const end=()=>{clearInterval(window.tm);let c=0,w=0;const by=PARTS.map(()=>[0,0]);list.forEach((x,i)=>{const p=part(x.t);by[p][1]++;if(pick[i]!=null){if(x.o[pick[i]]==x.a){c++;by[p][0]++}else w++}mark(i)});
document.getElementById('res').innerHTML=`<div class="box"><h2>ગુણ: ${(c-w/3).toFixed(2)} / ${list.length}</h2>સાચા ${c}, ખોટા ${w}<br>${PARTS.map((n,i)=>n+': '+by[i][0]+'/'+by[i][1]).join('<br>')}</div>`;document.getElementById('end').remove()};
document.getElementById('end').onclick=end;
window.tm=setInterval(()=>{const t=document.getElementById('time');left--;t.textContent=`બાકી સમય ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(left<=0)end()},1000)}
const C=['#e8590c','#0b6fcf','#0f9d8a','#7c3aed'],ICO=['🧮','📊','🧠','🧩'];
const list=base=>PARTS.map((p,i)=>`<h2 class="gh">${ICO[i]} ${p}</h2><div class="grid">${T.map((t,k)=>t[0]==i?`<a class="card" style="--c:${C[i]}" href="#${base}${k}"><em>${k+1}</em><span class="ico">${ICO[i]}</span><b>${t[1]}</b><small>${base=='p'?'પ્રેક્ટિસ પ્રશ્નો':'સૂત્રો, ઍનિમેશન, ઉદાહરણ'}</small></a>`:'').join('')}</div>`).join('');
const hero=(title,sub,c)=>`<section class="hero t" style="--c:${c}"><div class="in"><p class="kick">${sub}</p><h1>${title}</h1></div></section>`;
const sec=(id,i,h,body)=>`<section id="${id}"><h2><em>${i}</em>${h}</h2>${body}</section>`;
function topic(k){const [p,n,s,ex]=T[k],[v,steps,trap]=D[k],c=C[p];
app.innerHTML=hero(n,PARTS[p],c)+`<div class="layout" style="--c:${c}"><aside class="toc"><b>Contents</b>${[['th','📖 Theory'],['viz','🎬 Visual'],['ex','✍️ Examples'],['pr','🎯 Practice']].map(x=>`<a href="" data-go="${x[0]}">${x[1]}</a>`).join('')}</aside><div class="page" style="--c:${c}">`
+sec('th','📖','Theory and formulas',`<ul class="th">${s.split('|').map((x,i)=>`<li class="step" style="animation-delay:${i*.2}s">${x}</li>`).join('')}</ul><div class="box">⚠️ <b>Exam tip:</b> ${trap}</div>`)
+(v?sec('viz','🎬','Visual',`<div class="vis"><svg viewBox="0 0 400 150">${V[v]}</svg></div>`):'')
+sec('ex','✍️','Solved examples',`<div class="box">${ex}</div><h3>Step by step</h3><div id="steps"></div><button id="replay">▶ Replay steps</button>`)
+sec('pr','🎯','Practice','<div id="qz"></div>')+'</div></div>';
const play=()=>document.getElementById('steps').innerHTML=steps.split('|').map((x,i)=>`<div class="box step" style="animation-delay:${i*1.2}s"><b>${i?'Step '+i:'Question'}:</b> ${x}</div>`).join('');play();document.getElementById('replay').onclick=play;
quiz(set(x=>x.t==n,8),document.getElementById('qz'));
app.querySelectorAll('[data-go]').forEach(l=>l.onclick=e=>{e.preventDefault();const t=document.getElementById(l.dataset.go);t&&t.scrollIntoView()})}
function show(){clearInterval(window.tm);app.onclick=null;const h=location.hash.slice(1),k=+h.slice(1),wrap=x=>`<div class="wrapi">${x}</div>`;
if(h=='notes')app.innerHTML=hero('બધા વિષય','સ્માર્ટ નોટ્સ','#0f9d8a')+wrap(list('n'));
else if(h=='practice')app.innerHTML=hero('વિષયવાર પ્રેક્ટિસ','વિષય પસંદ કરો','#0b6fcf')+wrap(list('p'));
else if(/^[np]\d+$/.test(h)){topic(k);if(h[0]=='p')document.getElementById('pr').scrollIntoView();return}
else if(h=='mock'){app.innerHTML=hero('મોક ટેસ્ટ','100 પ્રશ્નો સુધી, 90 મિનિટ, ખોટા જવાબ માટે −⅓','#7c3aed')+wrap('<div id="time">બાકી સમય 90:00</div><div id="qz"></div>');
quiz([30,30,20,20].flatMap((n,i)=>set(x=>part(x.t)==i,n)),document.getElementById('qz'),true)}
else app.innerHTML=`<section class="hero home"><div class="sym">${[...'πΣ√∫Δθ%∞÷₹'].map((s,i)=>`<i style="--k:${i}">${s}</i>`).join('')}</div><div class="in"><p class="kick">RRB · Station Master</p><h1>Station Master exam<br><span>Smart Notes</span></h1><p class="lead">Maths, data interpretation, logic and mental reasoning with animated visuals, examples and practice.</p><div class="cta"><a class="btn b1" href="#notes">📚 All topics<small>${T.length} topics</small></a><a class="btn b3" href="#practice">📂 Topic Wise<small>Practice questions</small></a><a class="btn b2" href="#mock">📝 Mock Test<small>Random paper</small></a></div></div></section>`+wrap(list('n'));
scrollTo(0,0)}
onhashchange=show;theme.onclick=()=>document.body.classList.toggle('dark');size.onclick=()=>document.body.classList.toggle('big');show();
