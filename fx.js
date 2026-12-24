// per topic, same order as T: emoji, then the idea as an animated flow
const F=`🔢 2728|alternate sums 15, 4|difference 11|divisible
🔗 12 = 2²·3|18 = 2·3²|HCF 6|LCM 36
⚖️ A:B 2:3|B:C 4:5|make B = 12|8:12:15
📏 values|add them|divide by count|average
💯 8000|+10% → 8800|+20% → 10560
🏷️ cost price|mark up|discount|selling price
🚆 train + platform|500 m|÷ 20 m/s|25 s
👷 12 men × 10 days|120 man-days|÷ 8 men|15 days
🧮 x − y = 2|x = y + 2|substitute|x=4, y=2
🪜 5|+3 → 8|+3 → 11|nth = a+(n−1)d
📐 base 5|hypotenuse 13|13² − 5²|height 12
🔭 angle θ|tan θ|height ÷ base|30°
🧊 sphere|same volume|wire|h = 36
🎲 all outcomes 4|no head 1|1 − 1/4|3/4
🧱 mass 270 g|volume 30 cm³|divide|9 g/cm³
⚡ work mgh|10000 J|÷ 5 s|2000 W
🛑 weight 100 N|normal force|× μ 0.3|30 N
🏎️ u = 10|a = 4|t = 5|v = 30
🌡️ 50 °C|× 9/5|+ 32|122 °F
💡 100 W|× 150 h|15000 Wh|15 units
🛠️ load × arm|60 × 1|= effort × 3|20
🗂️ table|text note|link by year|inference
📊 total 360°|1% = 3.6°|50° sector|₹10000
📈 mean 60|+1 SD = 70|68% inside|16% above
⭕ Hindi 70|English 50|union 90|both 30
❓ question|test I alone|test II alone|then both
🪑 clue: C middle|A at left end|E right of C|arrange
🤖 assume true|follow each statement|contradiction?|accept or reject
🐾 some cats are dogs|all dogs are cows|overlap|some cats are cows
🕔 5:20|hour 160°|minute 120°|angle 40°
📅 day 227|226 days after|mod 7 = 2|Saturday
🤔 argument|negate the idea|does it collapse?|assumption
👨‍👩‍👦 speaker|grandfather|only son = father|brother or self
🧩 list items|mark ✓ ✗|eliminate|solve
📖 read questions|read passage|find main idea|match option
🔁 book : pages|whole : part|ladder : ?|rungs
➕ 3, 5, 9, 17|gaps 2, 4, 8|next gap 16|33
🔐 C A B|27 − position|X Z Y|24 26 25
🏅 rank from left|+ rank from right|− 1|total`.split('\n').map(x=>x.split('|'));
// sliders: topic index -> [label A, min, max, label B, min, max, result]
const g=(a,b)=>b?g(b,a%b):a,fx=n=>+n.toFixed(2),LAB={
1:['a',2,60,'b',2,60,(a,b)=>`HCF ${g(a,b)}, LCM ${a*b/g(a,b)}`],
3:['First value',0,100,'Second value',0,100,(a,b)=>`Average ${(a+b)/2}`],
4:['Percent',0,100,'Of number',0,1000,(a,b)=>fx(a*b/100)],
5:['Cost price',100,1000,'Profit %',0,100,(a,b)=>`SP ₹${fx(a*(100+b)/100)}`],
6:['Speed km/h',18,180,'Seconds',1,60,(a,b)=>`${fx(a*5/18*b)} m`],
7:['A days',1,30,'B days',1,30,(a,b)=>`Together ${fx(a*b/(a+b))} days`],
9:['Difference',1,10,'n',1,30,(d,n)=>`nth term from 5: ${5+(n-1)*d}`],
10:['Side a',1,30,'Side b',1,30,(a,b)=>`Hypotenuse ${fx(Math.hypot(a,b))}`],
11:['Angle °',1,89,'Distance m',1,100,(a,b)=>`Height ${fx(b*Math.tan(a*Math.PI/180))} m`],
12:['Radius',1,20,'Height',1,30,(r,h)=>`Cylinder volume ${fx(Math.PI*r*r*h)}`],
14:['Mass g',1,500,'Volume cm³',1,100,(m,v)=>`Density ${fx(m/v)} g/cm³`],
15:['Mass kg',1,50,'Speed m/s',0,30,(m,v)=>`KE ${m*v*v/2} J`],
16:['Normal force N',0,500,'μ × 100',0,100,(n,u)=>`Friction ${fx(n*u/100)} N`],
17:['Speed A',0,120,'Speed B',0,120,(a,b)=>`Same way ${Math.abs(a-b)}, opposite ${a+b}`],
18:['Celsius',-40,100,'',0,0,c=>`${fx(c*9/5+32)} °F, ${fx(c+273.15)} K`],
19:['Current A',1,10,'Resistance Ω',1,100,(i,r)=>`${i*r} V, ${i*i*r} W`],
20:['Load',1,200,'Load arm ÷ effort arm ×10',1,20,(l,r)=>`Effort ${fx(l*r/10)}`],
24:['Only-set sizes A',0,50,'Overlap',0,30,(a,o)=>`Set A total ${a+o}`],
29:['Hour',1,12,'Minute',0,59,(h,m)=>{const x=Math.abs(30*(h%12)-5.5*m);return `Angle ${Math.min(x,360-x)}°`}],
38:['Rank from left',1,50,'Rank from right',1,50,(a,b)=>`Total ${a+b-1}`]};
const basic=topic;
topic=function(k){basic(k);const th=document.getElementById('th');if(!th||!th.insertAdjacentHTML)return;
const [first,...rest]=F[k],icon=first.split(' ')[0],steps=[first.slice(icon.length+1),...rest],lab=LAB[k];
th.insertAdjacentHTML('afterend',`<section id="anim"><h2><em>${icon}</em>See the idea move</h2><div class="flow">${steps.map((s,i)=>`<span style="animation-delay:${i}s">${s}</span>`).join('<i>➜</i>')}</div><div class="track"><b>${icon}</b></div></section>`+(lab?`<section id="lab"><h2><em>🧪</em>Try it yourself</h2><div class="lab">${[0,3].filter(j=>lab[j]).map(j=>`<label>${lab[j]}: <b></b><input type="range" min="${lab[j+1]}" max="${lab[j+2]}" value="${Math.round((lab[j+1]+lab[j+2])/3)}"></label>`).join('')}<strong></strong></div></section>`:''));
document.querySelector('.hero.t').insertAdjacentHTML('afterbegin',`<div class="sym">${Array.from({length:8},(_,i)=>`<i style="--k:${i}">${icon}</i>`).join('')}</div>`);
if(lab){const box=document.querySelector('.lab'),inp=[...box.querySelectorAll('input')],run=()=>{inp.forEach(x=>x.previousElementSibling.textContent=x.value);box.querySelector('strong').textContent=lab[6](...inp.map(x=>+x.value))};box.oninput=run;run()}
if(window.IntersectionObserver){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));app.querySelectorAll('.page>section').forEach(s=>{s.classList.add('rv');o.observe(s)})}};
addEventListener('scroll',()=>{const d=document.documentElement,b=document.getElementById('sp');if(b)b.style.width=100*d.scrollTop/(d.scrollHeight-d.clientHeight||1)+'%'});
show();
