const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b)[a,b]=[b,a%b];return a};
let D={};try{D=JSON.parse(localStorage.getItem('cp-gu')||'{}')}catch(e){}
const sv=()=>{try{localStorage.setItem('cp-gu',JSON.stringify(D))}catch(e){}};
addEventListener('scroll',()=>{const h=document.documentElement;$('#sp').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv,.vis').forEach(el=>io.observe(el));
$$('.vis svg').forEach(s=>[...s.children].forEach((c,i)=>c.style.setProperty('--i',i)));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.toc a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});
$$('.page>section').forEach(s=>spy.observe(s));
$$('.lab').forEach(l=>{const ins=JSON.parse(l.dataset.ins),outs=JSON.parse(l.dataset.outs),v={};
const cells=outs.map(([lab])=>{const c=document.createElement('div');c.className='o';c.innerHTML=`<small>${lab}</small><strong>0</strong>`;$('.out',l).append(c);return $('strong',c)});
const calc=()=>outs.forEach(([,ex],i)=>{let r;try{r=new Function(...Object.keys(v),'g','with(Math){return '+ex+'}')(...Object.values(v),gcd)}catch(e){r=NaN}
cells[i].textContent=Number.isFinite(r)?+r.toFixed(3):'—';cells[i].classList.remove('pulse');void cells[i].offsetWidth;cells[i].classList.add('pulse')});
ins.forEach(([n,d,mn,mx,st])=>{v[n]=d;const r=document.createElement('label');r.innerHTML=`<span>${n}</span><input type="range" min="${mn}" max="${mx}" step="${st||1}" value="${d}" aria-label="${n}"><b>${d}</b>`;
const inp=$('input',r),b=$('b',r);inp.oninput=()=>{v[n]=+inp.value;b.textContent=inp.value;calc()};$('.inp',l).append(r)});calc()});
let score=0;$$('.q').forEach(q=>{const a=+q.dataset.a,bs=$$('button',q);bs.forEach((b,i)=>b.onclick=()=>{if(q.classList.contains('d'))return;q.classList.add('d');b.classList.add(i===a?'ok':'no');bs[a].classList.add('ok');$('.ex',q).hidden=false;if(i===a){score++;$('#sc').textContent=score}})});
const dn=$('#done');if(dn){const k=dn.dataset.k,u=()=>{dn.classList.toggle('on',!!D[k]);dn.textContent=D[k]?'✔ પૂર્ણ (પાછું લેવા ટૅપ કરો)':'✔ આ વિષય પૂરો કર્યો'};u();dn.onclick=()=>{D[k]=!D[k];sv();u()}}
const c=$('#cnt');if(c){const t=$$('.card:not(.lock)').length,n=Object.values(D).filter(Boolean).length;c.textContent=`${n} / ${t} વિષય પૂર્ણ`;setTimeout(()=>$('#bar').style.width=n/t*100+'%',300);$$('.card').forEach(a=>D[a.dataset.i]&&a.classList.add('on'));
$('#s').oninput=e=>{const q=e.target.value.toLowerCase();$$('.card').forEach(a=>a.style.display=a.textContent.toLowerCase().includes(q)?'':'none')}}

const M=$('#m');if(M&&window.FX){let cur=0;const open=k=>{cur=k;const[a,b]=FL[k],[w,e]=FX[k];$('#mc').innerHTML=`<p class="lb">સૂત્ર ${k+1} / ${FL.length} · ${a}</p><div class="fm">${b}</div><h4>💡 આ સૂત્ર કેમ બને છે?</h4><div class="bx">${w}</div><h4>✍️ ઉદાહરણ</h4><div class="bx ex2">${e}</div><h4>📌 યાદ રાખો</h4><div class="bx">પ્રશ્નમાં એકમ (km/h, m/s, ટકા) પહેલા સરખા કરો, પછી સૂત્રમાં મૂકો. ${$('#why')?'<a href="#why" onclick="closeM()">આ વિષયની સ્ટેપ-બાય-સ્ટેપ સમજૂતી →</a>':''}</div>`;$('#mp').disabled=k===0;$('#mx').disabled=k===FL.length-1;M.hidden=false;document.body.style.overflow='hidden'};
window.closeM=()=>{M.hidden=true;document.body.style.overflow=''};$$('.f').forEach(b=>b.onclick=()=>open(+b.dataset.k));$('.x').onclick=closeM;M.onclick=e=>{if(e.target===M)closeM()};$('#mp').onclick=()=>open(cur-1);$('#mx').onclick=()=>open(cur+1);
addEventListener('keydown',e=>{if(M.hidden)return;if(e.key==='Escape')closeM();if(e.key==='ArrowRight'&&cur<FL.length-1)open(cur+1);if(e.key==='ArrowLeft'&&cur>0)open(cur-1)})}
