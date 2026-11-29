const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b)[a,b]=[b,a%b];return a};
let D={};try{D=JSON.parse(localStorage.getItem('cp-sm')||'{}')}catch(e){}
const sv=()=>{try{localStorage.setItem('cp-sm',JSON.stringify(D))}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv,.vis').forEach(el=>io.observe(el));
$$('.vis svg').forEach(s=>[...s.children].forEach((c,i)=>c.style.setProperty('--i',i)));
$$('.lab').forEach(l=>{const ins=JSON.parse(l.dataset.ins),outs=JSON.parse(l.dataset.outs),v={};
const cells=outs.map(([lab])=>{const c=document.createElement('div');c.className='o';c.innerHTML=`<small>${lab}</small><strong>0</strong>`;$('.out',l).append(c);return $('strong',c)});
const calc=()=>outs.forEach(([,ex],i)=>{let r;try{r=new Function(...Object.keys(v),'g','with(Math){return '+ex+'}')(...Object.values(v),gcd)}catch(e){r=NaN}
cells[i].textContent=Number.isFinite(r)?+r.toFixed(3):'undefined';cells[i].classList.remove('pulse');void cells[i].offsetWidth;cells[i].classList.add('pulse')});
ins.forEach(([n,d,mn,mx,st])=>{v[n]=d;const r=document.createElement('label');r.innerHTML=`<span>${n}</span><input type="range" min="${mn}" max="${mx}" step="${st||1}" value="${d}" aria-label="${n}"><b>${d}</b>`;
const inp=$('input',r),b=$('b',r);inp.oninput=()=>{v[n]=+inp.value;b.textContent=inp.value;calc()};$('.inp',l).append(r)});calc()});
$$('.q').forEach(q=>{const a=+q.dataset.a,bs=$$('button',q);bs.forEach((b,i)=>b.onclick=()=>{if(q.classList.contains('d'))return;q.classList.add('d');b.classList.add(i===a?'ok':'no');bs[a].classList.add('ok');$('.ex',q).hidden=false})});
const dn=$('#done');if(dn){const k=dn.dataset.k,u=()=>{dn.classList.toggle('on',!!D[k]);dn.textContent=D[k]?'Completed ✔ (tap to undo)':'Mark topic complete'};u();dn.onclick=()=>{D[k]=!D[k];sv();u()}}
const c=$('#cnt');if(c){const n=Object.values(D).filter(Boolean).length;c.textContent=`${n} of 25 topics complete`;setTimeout(()=>$('#bar').style.width=n/25*100+'%',300);$$('.card').forEach(a=>D[a.dataset.i]&&a.classList.add('on'));
$('#s').oninput=e=>{const q=e.target.value.toLowerCase();$$('.card').forEach(a=>a.style.display=a.textContent.toLowerCase().includes(q)?'':'none')}}
