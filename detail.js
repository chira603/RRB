// per topic, same order as T: [visual, worked steps, exam trap or shortcut]
const D=`line;Is 2728 divisible by 11?|Alternate sums: 8+7=15 and 2+2=4|15−4=11, so yes;1 is neither prime nor composite, 2 is the only even prime
venn;Largest number dividing 43, 91, 183 with equal remainder|Take differences: 48, 92, 140|HCF = 4;"Same remainder" means HCF of differences, "bells together" means LCM
bars;A:B=2:3 and B:C=4:5|Make B equal: 8:12 and 12:15|A:B:C = 8:12:15;Never add ratios before making the common term equal
bars;Average of 5 numbers is 27, one removed gives 25|Old sum 135, new sum 100|Removed number = 35;Average speed is total distance / total time
pie;Population 8000 grows 10% then 20%|8000 × 1.1 = 8800|8800 × 1.2 = 10560;Check the base: A 25% more than B means B is 20% less than A
bars;Two discounts 20% and 10% on ₹1000|After 20%: 800|After 10%: 720, so single discount 28%;Successive discounts are never simply added
train;200 m train, 300 m platform, 72 km/h|Speed = 20 m/s|Time = 500/20 = 25 s;Convert units before dividing
bars;12 men finish in 10 days, how long for 8 men?|Work = 120 man-days|120/8 = 15 days;Take total work as the LCM of days
line;3x+2y=16 and x−y=2|x=y+2, so 5y+6=16|y=2, x=4;Put the options into the equation to save time
bars;Sum of 20 terms of 5, 8, 11…|a=5, d=3|10 × (10+57) = 670;Number of terms = (last−first)/d + 1
tri;Ladder 13 m, foot 5 m from wall|h² = 169−25|h = 12 m;Do not trust a figure to be drawn to scale
tri;Shadow of a pole is √3 × its height|tanθ = 1/√3|Sun's elevation = 30°;Add the observer's eye height if it is given
pie;Sphere of radius 3 recast into wire of radius 1|Volume 36π = π × 1² × h|h = 36;Radius doubled: area ×4, volume ×8
dice;Probability of at least one head in two tosses|No head = 1/4|1 − 1/4 = 3/4;"At least one" is easiest as 1 minus none
bars;Block 2 cm × 3 cm × 5 cm, mass 270 g|Volume = 30 cm³|Density 9 g/cm³;1 g/cm³ = 1000 kg/m³
swing;Pump lifts 100 kg by 10 m in 5 s, g=10|Work = 100×10×10 = 10000 J|Power = 2000 W;Doubling speed makes KE four times
block;10 kg block, μ=0.3, g=10|N = 100 N|Friction = 30 N;Rolling friction is far smaller than sliding friction
train;Car goes from 10 to 30 m/s in 5 s|a = 4 m/s²|s = (10+30)/2 × 5 = 100 m;Uniform circular motion has constant speed but changing velocity
thermo;Convert 50°C to Fahrenheit|F = 9×50/5 + 32|122°F;Kelvin has no degree sign
circuit;100 W bulb used 5 h daily for 30 days|Energy = 100×5×30 = 15000 Wh|15 units;1 unit = 1 kWh
lever;Load 60 kg-wt at 1 m, effort arm 3 m|Effort × 3 = 60 × 1|Effort = 20 kg-wt;Class II always has MA above 1, class III below 1
bars;Sales 2024: 400, 2025: 500|Change = 100|100/400 = 25% rise;Watch units such as lakh and crore
pie;Pie total ₹72000, rent sector 50°|1° = ₹200|Rent = ₹10000;Percentages of different totals cannot be compared directly
line;Scores have mean 60, SD 10|70 is 1 SD above|About 16% score above 70;An outlier moves the mean more than the median
venn;100 people: Hindi 70, English 50, neither 10|Union = 90|Both = 70+50−90 = 30;"Only A" excludes the overlap
;Is n even? I: 3n is even. II: n+1 is odd|I alone proves n even|II alone too: either is enough;A definite "No" is also sufficient
circle;Five in a row: C middle, A left end|E is immediately right of C|_ order A _ C E _ is partly fixed;Note left/right from the sitter's view
;X says "Y is a liar", Y says "Z is a liar", Z says "X and Y are liars"|Suppose Z true: then X false, so Y true, so Z false|So Z lies, Y tells truth, X lies;Test the statement that says most first
venn;Some cats are dogs, all dogs are cows|The shared cats lie inside cows|So some cats are cows;Possibility conclusions need only one valid diagram
clock;Angle at 5:20|30×5 = 150;5.5×20 = 110|Angle = 40°;Right angles occur 22 times in 12 hours
line;Day on 15 August 2026|1 January is Thursday;15 August is day 227|226 mod 7 = 2, so Saturday;1900 was not a leap year, 2000 was
;Argument: "Hire more staff to cut queues"|Negate: staff numbers do not affect queues|Argument fails, so the link is assumed;A restated fact is not an assumption
tree;"He is the son of my grandfather's only son" (male speaker)|Grandfather's only son = my father|He is my brother or myself;"Only" matters in every clue
circle;A, B, C own red, blue, green;A not red, B blue|B is blue, so A is green|C is red;Fill the grid after every clue
;Passage: trees cool cities|Main idea covers the whole passage|Reject options that are true but too narrow;Do not use outside knowledge
;Book : Pages :: Ladder : ?|Relation: whole made of parts|Rungs;Keep the same order in the second pair
bars;3, 5, 9, 17, ?|Differences 2, 4, 8|Next difference 16: 33;Try alternate terms when numbers rise and fall
line;If A=26, B=25, find code of CAB|Code = 27 − position|24, 26, 25;Remember EJOTY = 5,10,15,20,25
circle;Six round a table facing centre: A opposite D|B is immediately right of A|B is anticlockwise next to A;Draw facing direction first`.split('\n').map(x=>x.split(';'));
const an=(a,v,d,x='')=>`<animate attributeName="${a}" values="${v}" dur="${d}s" repeatCount="indefinite" ${x}/>`,mv=(v,d,t='translate')=>`<animateTransform attributeName="transform" type="${t}" values="${v}" dur="${d}s" repeatCount="indefinite"/>`;
const V={
train:`<path d="M0 120H400"/><g>${mv('-110 0;400 0',4)}<rect x="0" y="70" width="100" height="38" rx="8"/><circle cx="22" cy="112" r="8"/><circle cx="78" cy="112" r="8"/></g>`,
bars:[50,80,35,105].map((h,i)=>`<rect x="${70+i*70}" width="40" y="${130-h}" height="${h}">${an('height',`0;${h};${h}`,3)}${an('y',`130;${130-h};${130-h}`,3)}</rect>`).join(''),
pie:`<circle cx="200" cy="75" r="60" fill-opacity=".2"/><circle cx="200" cy="75" r="30" style="fill:none;stroke:var(--c);stroke-width:60" transform="rotate(-90 200 75)" stroke-dasharray="0 189">${an('stroke-dasharray','0 189;66 189;66 189',3)}</circle>`,
venn:`<g fill-opacity=".5"><circle cx="170" cy="75" r="60">${an('cx','90;170;170',4)}</circle><circle cx="230" cy="75" r="60" style="fill:#ffb703">${an('cx','310;230;230',4)}</circle></g><text x="185" y="80">both</text>`,
line:`<path d="M40 10V130H380"/><path style="fill:none;stroke:var(--c);stroke-width:4" d="M40 125L100 100L160 108L220 70L290 50L370 20" stroke-dasharray="420">${an('stroke-dashoffset','420;0;0',4)}</path>`,
tri:`<path fill-opacity=".25" d="M100 130H300V20Z" stroke-dasharray="520">${an('stroke-dashoffset','520;0;0',4)}</path><text x="185" y="147">base</text><text x="310" y="80">height</text><text x="130" y="125">θ</text>`,
dice:`<g>${mv('0 200 75;360 200 75',3,'rotate')}<rect x="165" y="40" width="70" height="70" rx="12"/><circle style="fill:#fff" cx="182" cy="57" r="6"/><circle style="fill:#fff" cx="200" cy="75" r="6"/><circle style="fill:#fff" cx="218" cy="93" r="6"/></g>`,
swing:`<g>${mv('40 200 10;-40 200 10;40 200 10',2.5,'rotate')}<path d="M200 10V110"/><circle cx="200" cy="120" r="16"/></g><text x="30" y="140">top: PE, bottom: KE</text>`,
block:`<path d="M20 110H380"/><g>${mv('0 0;160 0;160 0',3)}<rect x="60" y="60" width="70" height="50"/><text x="60" y="50">push →</text></g><text x="150" y="135">← friction</text>`,
thermo:`<rect x="188" y="10" width="24" height="115" rx="12" style="fill:none"/><circle cx="200" cy="130" r="18"/><rect x="194" width="12" y="40" height="80">${an('height','20;100;20',5)}${an('y','100;20;100',5)}</rect>`,
circuit:`<path id="w" style="fill:none" d="M80 30H320V120H80Z"/><circle cx="200" cy="30" r="14">${an('fill-opacity','.2;1;.2',1)}</circle><text x="180" y="142">battery</text>`+[0,1,2,3].map(i=>`<circle r="6" style="fill:#ffb703"><animateMotion dur="4s" begin="-${i}s" repeatCount="indefinite" path="M80 30H320V120H80Z"/></circle>`).join(''),
lever:`<path d="M200 90L180 130H220Z"/><g>${mv('-10 200 90;10 200 90;-10 200 90',3,'rotate')}<path d="M60 90H340"/><rect x="60" y="60" width="30" height="30"/><text x="300" y="80">effort</text></g>`,
clock:`<circle cx="200" cy="75" r="68" style="fill:none"/><path stroke-width="5" d="M200 75V35">${mv('0 200 75;360 200 75',24,'rotate')}</path><path d="M200 75V15">${mv('0 200 75;360 200 75',2,'rotate')}</path>`,
circle:`<circle cx="200" cy="75" r="50" style="fill:none"/><g>${mv('0 200 75;360 200 75',12,'rotate')}${[0,1,2,3,4,5].map(i=>`<circle cx="${200+50*Math.cos(i*1.047)}" cy="${75+50*Math.sin(i*1.047)}" r="12"/>`).join('')}</g>`,
tree:`<path d="M160 30H240M200 30V80M130 80H270M130 80V105M270 80V105"/><rect x="135" y="15" width="30" height="30"/><circle cx="250" cy="30" r="16"/><rect x="115" y="105" width="30" height="30">${an('fill-opacity','1;.2;1',2)}</rect><circle cx="270" cy="120" r="16"/>`};
