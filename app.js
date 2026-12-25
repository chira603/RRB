const PARTS=["Basic Science & Mathematics (30)","Data Analysis & Interpretation (30)","Logical Capability (20)","Mental Reasoning (20)"];
// [part, topic, notes split by |, solved example]
const T=[
[0,"Number System","Natural, whole, integers, rational (p/q), irrational (√2, π)|Divisibility: 3 and 9 use digit sum; 4 uses last two digits; 8 last three; 11 uses difference of alternate digit sums|Unit digit of powers repeats in cycles of 4 or less|Sum of first n numbers n(n+1)/2; squares n(n+1)(2n+1)/6|Dividend = Divisor × Quotient + Remainder","Unit digit of 7^23: cycle 7,9,3,1; 23 mod 4 = 3, so 3."],
[0,"LCM & HCF","HCF: lowest powers of common primes|LCM: highest powers of all primes|LCM × HCF = product of the two numbers|Fractions: HCF = HCF of numerators / LCM of denominators; LCM is the reverse","12=2²·3, 18=2·3²; HCF 6, LCM 36."],
[0,"Ratio & Proportion","a:b = c:d means ad = bc|Mean proportional of a,b is √(ab); third proportional is b²/a|Divide N in a:b as Na/(a+b) and Nb/(a+b)|Partnership: profit is split by capital × time","₹500 in 2:3 gives ₹200 and ₹300."],
[0,"Averages","Average = sum / count|First n natural numbers: (n+1)/2|New member = new average + old count × change in average|Equal distances at speeds x, y: 2xy/(x+y)","Average of 10 is 20; an 11th raises it to 21: new value 21+10 = 31."],
[0,"Percentages","x% of y = y% of x|Successive change a, b: a+b+ab/100|If price rises r%, cut use by r/(100+r)×100% to keep spending equal|Learn 1/8=12.5%, 1/6=16.67%, 1/3=33.33%","+20% then −20% = −4%."],
[0,"Profit, Loss & Discount","Profit % and loss % are on cost price (CP)|Discount % is on marked price (MP)|SP = CP(100±P)/100 = MP(100−D)/100|Two items at same SP, x% gain and x% loss: net loss x²/100 %","MP 800, discount 25%: SP 600. If CP 500, gain 20%."],
[0,"Time, Speed & Distance","D = S × T; km/h × 5/18 = m/s|Train passing a pole covers its length; a platform, train + platform|Boats: downstream b+s, upstream b−s|Same distance: speed is inversely proportional to time","150 m train at 54 km/h (15 m/s) passes a pole in 10 s."],
[0,"Time & Work","A in a days does 1/a per day|A and B together: ab/(a+b)|M1D1H1/W1 = M2D2H2/W2|Pipes: inlet positive, outlet negative|Wages follow work done","A 10 days, B 15 days: together 6 days."],
[0,"Algebra & Linear Equations","(a±b)² = a²±2ab+b²; a²−b² = (a+b)(a−b)|a³±b³ = (a±b)(a²∓ab+b²)|Two lines: one solution if a1/a2≠b1/b2; none if a1/a2=b1/b2≠c1/c2|Quadratic roots: sum −b/a, product c/a","x+y=10, x−y=4: x=7, y=3."],
[0,"Arithmetic Progression","nth term = a+(n−1)d|Sum = n/2 [2a+(n−1)d] = n/2 (first+last)|Three terms in AP: a−d, a, a+d","3, 7, 11…: 10th term = 39."],
[0,"Geometry","Triangle angles total 180°; exterior angle = sum of opposite interiors|Pythagoras: triples 3-4-5, 5-12-13, 8-15-17|Polygon interior sum (n−2)180°|Angle at centre = 2 × angle at circumference|Similar triangles: area ratio = side ratio²","Each angle of a regular hexagon = 120°."],
[0,"Trigonometry","sin = P/H, cos = B/H, tan = P/B|sin²θ+cos²θ=1; 1+tan²θ=sec²θ|sin 0,30,45,60,90 = 0, ½, 1/√2, √3/2, 1|Height = distance × tan(elevation)","20 m from a tower at 45°: height 20 m."],
[0,"Area & Volume","Rectangle lb; triangle ½bh; circle πr², circumference 2πr|Cube a³, surface 6a²; cuboid lbh|Cylinder πr²h; cone ⅓πr²h|Sphere 4/3 πr³, surface 4πr²","Cylinder r=7, h=10: 22/7×49×10 = 1540."],
[0,"Probability & Statistics","P = favourable / total, between 0 and 1; P(not A) = 1−P(A)|Cards 52: 4 suits of 13; two dice: 36 outcomes|Mean = sum/n; median = middle of sorted data; mode = most frequent|Mode ≈ 3 median − 2 mean|SD = √variance; range = max − min","P(sum 7 with two dice) = 6/36 = 1/6."],
[0,"Units, Mass, Weight & Density","SI base: m, kg, s, A, K, mol, cd|Mass is constant (kg); weight = mg (newton) changes with g|Density = mass/volume; water 1000 kg/m³|A body floats if less dense than the liquid","60 kg weighs 588 N when g = 9.8."],
[0,"Work, Power & Energy","Work = F·s·cosθ (joule)|KE = ½mv²; PE = mgh|Power = work/time (watt); 1 hp = 746 W|1 kWh = 3.6×10⁶ J; energy is conserved","2 kg at 3 m/s: KE = 9 J."],
[0,"Friction","Opposes relative motion; F = μN|Static > sliding > rolling|Depends on surface nature and normal force, hardly on contact area|Reduced by lubricants and ball bearings; needed for walking and braking","μ=0.2, N=50: F=10 N."],
[0,"Speed, Velocity & Relative Velocity","Speed is scalar; velocity has direction|v=u+at; s=ut+½at²; v²=u²+2as|Same direction: subtract speeds; opposite: add","Trains 60 and 40 km/h opposite: 100 km/h."],
[0,"Heat & Temperature","Heat is energy in transit; temperature is degree of hotness|C/5 = (F−32)/9; K = C+273.15|Q = mcΔT|Conduction, convection, radiation|−40° is equal on C and F","37°C = 98.6°F."],
[0,"Basic Electricity","V = IR; P = VI = I²R|Series: R adds; parallel: 1/R adds|Ammeter in series, voltmeter in parallel|Fuse has a low melting point; India supply 230 V, 50 Hz","6 Ω and 3 Ω in parallel = 2 Ω."],
[0,"Levers & Simple Machines","Effort × effort arm = load × load arm|Class I: fulcrum middle (scissors); II: load middle (wheelbarrow); III: effort middle (tongs)|MA = load/effort; efficiency = MA/VR|Others: pulley, inclined plane, wheel and axle, wedge, screw","Load 100 N, effort 25 N: MA = 4."],
[1,"Tables, Text & Multi-source Data","Read titles, units and footnotes first|Link sources by a common item (year, station, train)|% change = (new−old)/old × 100|Infer only what data supports; approximate when options are far apart","Passengers 400→500 is a 25% rise."],
[1,"Bar, Line & Pie Charts","Bar compares; line shows trend|Pie: 360° = 100%, so 1% = 3.6°|Check the axis start and whether values are % or actual","A 72° sector = 20%."],
[1,"Scatter Plots & Distribution Curves","Upward cloud: positive correlation; downward: negative|Correlation does not prove cause|Normal curve: about 68%, 95%, 99.7% within 1, 2, 3 SD|Right skew usually has mean > median","Mean 50, SD 5: about 68% lie in 45–55."],
[1,"Venn Diagrams","n(A∪B) = n(A)+n(B)−n(A∩B)|Three sets: add singles, subtract pairs, add all three|Neither = total − union","50 people, 30 tea, 25 coffee, 10 both: neither 5."],
[1,"Data Sufficiency","Test statement I alone, then II alone, then together|You only decide whether a unique answer exists|Do not carry data from I into II","x? I: x²=9 (two values). II: x>0. Both needed."],
[1,"Data Arrangement","Fix definite clues first, then draw cases|Linear rows: decide which way people face|Grids suit person–city–job matching","A left of B, C right of B: A B C."],
[2,"Binary Logic","Truth-tellers, liars, alternators|Assume one statement true and test for contradiction|AND needs both; OR needs at least one; NOT flips","Nobody can truthfully say 'I am a liar'."],
[2,"Syllogism","All, No, Some, Some-not|Draw Venn circles; a conclusion must hold in every diagram|Two negatives or two particulars give no definite conclusion","All A are B, all B are C, so all A are C."],
[2,"Clocks","Hour hand 0.5°/min; minute hand 6°/min|Angle = difference of 30H and 5.5M; use 360 minus it if over 180|Hands coincide 11 times in 12 hours","3:30 gives 75°."],
[2,"Calendars","Ordinary year 1 odd day, leap year 2|Leap: divisible by 4; centuries by 400|1 January 2026 is Thursday","100 days after Monday: 100 mod 7 = 2, Wednesday."],
[2,"Assumptions","An assumption is unstated but necessary|Negation test: if denying it breaks the argument, it is implicit|Reject extreme words like only, all, definitely","'Carry an umbrella' assumes it may rain."],
[2,"Blood Relations & Family Tree","Use □ male, ○ female, = couple, vertical line for child|Start from the speaker's own relation|Never guess gender from a name","My mother's only daughter (female speaker) is herself."],
[2,"Logic Puzzles","List variables, make a grid, mark ✓ and ✗|Use direct clues, then negatives, then either/or","With A not first and B first, A is second or third."],
[2,"Reading Comprehension","Main idea: what the whole passage argues|Supporting idea: stated facts|Application: extend the logic to a new case|Structure and style: cause–effect, contrast; analytical, critical, narrative","Read the questions first, then the passage."],
[3,"Analogy","Name the relation in one sentence, then apply it|Common: tool–work, part–whole, square, cube, letter shift","Doctor : Hospital :: Teacher : School."],
[3,"Series Completion","Check differences, then second differences, ratios, squares, cubes, primes, alternate series","2, 6, 12, 20: differences 4, 6, 8; next 30."],
[3,"Coding-Decoding","A=1 … Z=26; opposite letters total 27|Test shift, reverse order, position sum","CAT shifted by 1 = DBU."],
[3,"Ranking & Arrangement","Total = rank from left + rank from right − 1|Circle facing centre: right is anticlockwise","10th from left, 15th from right: 24 people."]];
const P1="Railways did more than move goods in nineteenth-century India. By linking distant markets they narrowed price differences and helped food travel to scarce regions. Yet lines were often planned to carry raw material to ports, so their benefits were uneven. A technology, then, serves the aims of those who design its network.";
const P2="Wetlands are often dismissed as wasteland and filled for construction. In fact they store floodwater, filter pollutants and shelter birds. Cities that lose them usually pay later through flooding and costlier water treatment. Protecting a wetland is therefore not charity to nature but prudent economics.";
// [topic, question, answer, wrong, wrong, wrong]
const Q=[
["Number System","Which is divisible by 11?","1331","1234","2221","5005.5"],
["Algebra & Linear Equations","If 2x+3=11, x is","4","3","5","7"],
["Geometry","Interior angle sum of a pentagon","540°","360°","720°","450°"],
["Trigonometry","sin30° + cos60° =","1","0","√3","½"],
["Area & Volume","Volume of a cube of side 5","125","150","25","100"],
["Probability & Statistics","Median of 3, 9, 4, 7, 5","5","4","7","5.6"],
["Friction","Which friction is smallest?","Rolling","Static","Sliding","Limiting"],
["Heat & Temperature","0°C in kelvin","273.15","100","32","−273.15"],
["Scatter Plots & Distribution Curves","Points falling from left to right show","negative correlation","positive correlation","no data","a normal curve"],
["Data Sufficiency","Ravi's age? I: He is 5 years older than Asha. II: Asha is 20.","Both together","I alone","II alone","Neither"],
["Data Arrangement","P sits left of Q; R sits right of Q. Who is in the middle of three?","Q","P","R","Cannot say"],
["Binary Logic","A says 'B lies'. B says 'We are the same type'. Each always lies or always tells truth. B is","a liar","truthful","either","neither"],
["Syllogism","All pens are books. Some books are bags. Which follows?","Some books are pens","Some pens are bags","No pen is a bag","All bags are books"],
["Assumptions","'Use the foot overbridge to cross tracks.' Assumption:","Crossing tracks directly is risky","Nobody can read","All stations are new","Trains never stop"],
["Blood Relations & Family Tree","A is B's brother. B is C's mother. A is C's","maternal uncle","father","paternal uncle","grandfather"],
["Logic Puzzles","A, B, C finish a race. A beats B; C beats A. Who is last?","B","A","C","Tie"],
["Reading Comprehension",P1+" — Main idea?","A network's design shapes who benefits","Railways only harmed India","Ports are unnecessary","Prices always rise"],
["Reading Comprehension",P1+" — Which is stated as a benefit?","Food could reach scarce regions","Equal gains for all","Fewer ports","Free travel"],
["Reading Comprehension",P2+" — The author's logic suggests a city should","count flood costs before filling a lake","fill all wetlands","ban all building","ignore water quality"],
["Reading Comprehension",P2+" — The style is best described as","persuasive argument","humorous story","poetic description","personal diary"],
["Analogy","Thermometer : Temperature :: Barometer : ?","Pressure","Humidity","Wind","Height"]];

;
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

;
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
else app.innerHTML=`<section class="hero home"><div class="sym">${[...'πΣ√∫Δθ%∞÷₹'].map((s,i)=>`<i style="--k:${i}">${s}</i>`).join('')}</div><div class="in"><p class="kick">RRB · Station Master</p><h1>Station Master exam<br><span>Smart Notes</span></h1><p class="lead">Maths, data interpretation, logic and mental reasoning with animated visuals, examples and practice.</p><div class="cta"><a class="btn b1" href="#notes">📚 All topics<small>${T.length} topics</small></a><a class="btn b3" href="#practice">📂 Topic Wise<small>Practice questions</small></a><a class="btn b2" href="mock.html">📝 Mock Test<small>Random paper</small></a></div></div></section>`+wrap(list('n'));
scrollTo(0,0)}
onhashchange=show;theme.onclick=()=>document.body.classList.toggle('dark');size.onclick=()=>document.body.classList.toggle('big');show();

;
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

;
(()=>{const O='#f59f00',G='#12b886',P='#e64980',B='#228be6',K='var(--ink)',M='var(--c)';
const at=d=>`class="a" style="animation-delay:${d}s"`;
const t=(x,y,s,d=0,f=16,c=K,an='middle')=>`<text x="${x}" y="${y}" font-size="${f}" fill="${c}" text-anchor="${an}" ${at(d)}>${s}</text>`;
const r=(x,y,w,h,c=M,d=0)=>`<g ${at(d)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" fill-opacity=".3" stroke="${c}" stroke-width="2"/></g>`;
const o=(x,y,R,c=M,d=0)=>`<g ${at(d)}><circle cx="${x}" cy="${y}" r="${R}" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2"/></g>`;
const p=(D,c=K,d=0,w=3)=>`<path d="${D}" pathLength="1" fill="none" stroke="${c}" stroke-width="${w}" class="d" style="animation-delay:${d}s"/>`;
const box=(x,y,w,s,c,d,f=15)=>r(x,y,w,36,c,d)+t(x+w/2,y+23,s,d,f);
const mv=(s,v,dur,type='translate')=>`<g>${s}<animateTransform attributeName="transform" type="${type}" values="${v}" dur="${dur}s" repeatCount="indefinite"/></g>`;
const each=(a,f)=>[...a].map(f).join('');
const arrow=(x1,y1,x2,y2,c,d)=>p(`M${x1} ${y1}L${x2} ${y2}`,c,d)+o(x2,y2,4,c,d+.6);
const S=[
// 0 Number system
()=>each(['Natural 1,2,3','Whole 0,1,2','Integers −2,−1,0','Rational p/q'],(s,i)=>r(20+i*18,15+i*30,250-i*36,200-i*45,[B,G,O,P][i],.3*(3-i))+t(145,32+i*30,s,.3*(3-i),13))+t(145,240,'Irrational √2, π: outside p/q',1.2,13)+t(440,30,'Is 2728 divisible by 11?',1.5)+each('2728',(n,i)=>box(350+i*48,45,40,n,i%2?O:B,2+i*.2))+t(440,108,'(7+8) − (2+2) = 11 ✓',3,16,G)+t(440,138,'3, 9: digit sum · 4: last 2 · 8: last 3',3.5,13)+t(440,170,'Unit digit of 7ⁿ cycles',4)+each([7,9,3,1],(n,i)=>o(380+i*40,200,16,M,4.3+i*.3)+t(380+i*40,206,n,4.3+i*.3))+t(300,268,'1+…+n = n(n+1)/2     1²+…+n² = n(n+1)(2n+1)/6',5.5)+t(300,292,'Dividend = Divisor × Quotient + Remainder',6),
// 1 LCM HCF
()=>t(150,30,'12 = 2 × 2 × 3',0)+t(450,30,'18 = 2 × 3 × 3',.4)+o(240,135,90,B,.8)+o(360,135,90,O,1)+t(195,142,'2',1.6,24)+t(300,120,'2',2,24,G)+t(300,165,'3',2.4,24,G)+t(405,142,'3',2.8,24)+t(300,250,'HCF = overlap = 2×3 = 6     LCM = everything = 36',3.4,17)+t(300,275,'HCF × LCM = 12 × 18 = 216',4)+t(300,296,'Fractions: HCF = HCF(num)/LCM(den), LCM = LCM(num)/HCF(den)',4.6,13),
// 2 Ratio
()=>t(300,28,'Divide ₹500 in 2 : 3',0,18)+each([0,1,2,3,4],i=>box(75+i*90,45,84,'₹100',i<2?B:O,.5+i*.3))+t(160,108,'2 parts = ₹200',2)+t(390,108,'3 parts = ₹300',2.3)+t(300,145,'Share = N×a/(a+b)',2.8,18,M)+t(150,185,'a : b = c : d  ⇔  ad = bc',3.3)+p('M95 200L205 230M205 200L95 230',P,3.6)+t(80,220,'a  c',3.6)+t(220,220,'b  d',3.6)+t(440,190,'Mean proportional √(ab)',4.2)+t(440,218,'Third proportional b²/a',4.6)+t(300,268,'Partnership: profit ∝ capital × time',5.2,17),
// 3 Averages
()=>each([10,20,30],(v,i)=>mv(r(80+i*70,200-v*4,44,v*4,[B,G,O][i],i*.3),`0 0;0 ${(v-20)*4};0 ${(v-20)*4};0 0`,6)+t(102+i*70,222,v,i*.3))+p('M60 120H280',P,1.2)+t(170,248,'Levelled height = average = 60/3 = 20',1.8,14)+t(440,50,'Average = Sum ÷ Count',.5,18,M)+t(440,90,'1…n average = (n+1)/2',2.5)+t(440,130,'New member =',3)+t(440,152,'new avg + old count × change',3,14)+t(440,174,'21 + 10×1 = 31',3.5,16,G)+t(440,215,'Equal distances: 2xy/(x+y)',4)+t(300,285,'40 and 60 km/h over equal distances → 48, not 50',4.6),
// 4 Percentages
()=>each([...Array(100).keys()],i=>r(30+i%10*20,30+(i/10|0)*20,18,18,i<25?P:B,(i<25?i*.05:0)))+t(130,255,'25 squares of 100 = 25% = 1/4',1.6)+t(430,45,'x% of y = y% of x',2,18,M)+box(280,75,80,'100',B,2.5)+box(385,75,80,'120',G,3)+box(490,75,80,'96',P,3.5)+t(372,98,'➜',3)+t(477,98,'➜',3.5)+t(430,135,'+20% then −20% = −4%',4)+t(430,165,'Net = a + b + ab/100',4.4,18)+t(430,205,'Price ↑ r% → cut use r/(100+r)×100%',5,13)+t(300,286,'1/8 = 12.5%   1/6 = 16.67%   1/3 = 33.33%',5.6),
// 5 Profit loss
()=>box(30,180,100,'CP ₹500',B,0)+box(230,60,100,'MP ₹800',O,1)+box(430,130,100,'SP ₹600',G,2)+arrow(100,178,240,100,O,.5)+t(130,120,'mark up',.8)+arrow(335,85,450,128,P,1.5)+t(455,75,'25% discount (on MP)',1.8,14)+arrow(135,205,430,160,G,2.6)+t(290,210,'Gain ₹100 = 20% of CP',3,15,G)+t(300,250,'SP = CP(100±P)/100 = MP(100−D)/100',3.8,17)+t(300,280,'Same SP, +x% and −x% → net loss x²/100 %',4.6),
// 6 TSD
()=>p('M20 110H580')+r(360,112,200,14,O,0)+t(460,145,'platform 300 m',.3)+mv(r(20,70,150,38,M)+t(95,95,'train 200 m'),'0 0;390 0',5)+t(300,35,'Distance = 200 + 300 = 500 m,  Time = 500 ÷ 20 = 25 s',1,15)+t(300,185,'D = S × T',1.5,22,M)+t(300,215,'km/h × 5/18 = m/s  (72 km/h = 20 m/s)',2)+t(150,252,'Boat downstream: b + s ➜',2.8,15,G)+t(450,252,'⬅ upstream: b − s',3.2,15,P)+t(300,286,'Same distance: speed ∝ 1 / time',3.8),
// 7 Time work
()=>[['A (10 days)',60,B],['B (15 days)',40,G],['Together (6 days)',100,O]].map(([n,h,c],i)=>r(50+i*130,40,80,150,K,0)+`<rect x="${52+i*130}" y="190" width="76" height="0" fill="${c}" opacity=".6"><animate attributeName="height" values="0;${h*1.5};${h*1.5}" keyTimes="0;.8;1" dur="5s" repeatCount="indefinite"/><animate attributeName="y" values="190;${190-h*1.5};${190-h*1.5}" keyTimes="0;.8;1" dur="5s" repeatCount="indefinite"/></rect>`+t(90+i*130,212,n,.2,13)).join('')+t(500,60,'1 day: 1/10 + 1/15',1)+t(500,85,'= 1/6 of work',1.4)+t(500,125,'ab / (a+b)',2,20,M)+t(500,165,'Outlet pipe: −',2.6,15,P)+t(300,250,'M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂',3.2,18)+t(300,280,'Wages are shared in the ratio of work done',3.8),
// 8 Algebra
()=>r(40,30,130,130,B,0)+r(170,30,60,130,O,.6)+r(40,160,130,60,O,1.2)+r(170,160,60,60,P,1.8)+t(105,100,'a²',.3,22)+t(200,100,'ab',.9,20)+t(105,197,'ab',1.5,20)+t(200,197,'b²',2.1,20)+t(135,248,'(a+b)² = a² + 2ab + b²',2.6,17)+t(430,40,'(a−b)² = a² − 2ab + b²',3)+t(430,70,'a² − b² = (a+b)(a−b)',3.4)+t(430,100,'a³±b³ = (a±b)(a²∓ab+b²)',3.8)+p('M360 210L520 130M370 135L530 205',M,4.2)+o(445,168,6,P,5)+t(445,230,'a₁/a₂ ≠ b₁/b₂: one solution',5.2,14)+t(445,250,'= b₁/b₂ ≠ c₁/c₂: parallel, none',5.6,14)+t(300,288,'Quadratic roots: sum = −b/a, product = c/a',6.2),
// 9 AP
()=>each([3,7,11,15,19],(v,i)=>r(50+i*70,220-v*8,55,v*8,M,i*.5)+t(77+i*70,240,v,i*.5)+(i?t(42+i*70,208-v*8,'+4',i*.5+.2,14,P):''))+t(500,70,'a = 3, d = 4',2.8)+t(500,105,'Tₙ = a+(n−1)d',3.2,18,M)+t(500,130,'T₁₀ = 3+36 = 39',3.6)+t(300,268,'Sum = n/2 [2a+(n−1)d] = n/2 (first + last)',4.2,16)+t(300,292,'Three terms: a−d, a, a+d',4.8),
// 10 Geometry
()=>p('M30 140L100 30L190 140Z',B,0)+p('M190 140H240',P,.8)+t(100,165,'∠A+∠B+∠C = 180°',1,14)+t(115,185,'exterior = two far angles',1.3,13)+p('M270 140H350V80Z',O,1.6)+t(310,160,'4',2)+t(365,115,'3',2)+t(295,100,'5',2)+t(315,185,'3-4-5, 5-12-13, 8-15-17',2.3,13)+p('M450 40L500 40L525 85L500 130L450 130L425 85Z',G,2.8)+t(475,90,'120°',3.3)+t(475,160,'sum = (n−2)×180°',3.5,14)+o(150,245,48,M,4)+p('M108 268L150 245L192 268M108 268L150 197L192 268',P,4.4,2)+t(320,235,'centre angle = 2 × edge angle',5,15)+t(400,275,'similar triangles: area ratio = side²',5.6,15),
// 11 Trig
()=>p('M50 220H270V60Z',M,0)+t(160,240,'Base (B)',.8)+t(302,145,'P',1)+t(140,125,'H',1.2)+t(95,213,'θ',1.4,20,P)+t(455,40,'sin θ = P/H',1.8,18)+t(455,68,'cos θ = B/H',2.1,18)+t(455,96,'tan θ = P/B',2.4,18)+t(455,135,'sin²θ + cos²θ = 1',3,16,M)+t(455,160,'1 + tan²θ = sec²θ',3.4,16,M)+t(455,195,'Height = distance × tan θ',3.8,15)+each(['0°|0','30°|½','45°|1/√2','60°|√3/2','90°|1'],(s,i)=>{const[a,v]=s.split('|');return box(40+i*108,252,100,`sin ${a} = ${v}`,O,4.4+i*.3,13)}),
// 12 Area volume
()=>r(20,40,110,65,B,0)+t(75,78,'l × b',.2)+p('M160 105L215 35L270 105Z',G,.6)+t(215,130,'½ b h',.9)+o(350,72,38,O,1.2)+t(350,77,'πr²',1.4)+t(350,130,'round: 2πr',1.6)+r(450,45,60,60,P,2)+p('M450 45l25-20h60v60l-25 20M510 45l25-20',P,2)+t(495,130,'a³, surface 6a²',2.3,14)+p('M40 180v70a45 14 0 0 0 90 0v-70a45 14 0 0 0-90 0a45 14 0 0 0 90 0',B,2.8)+t(85,290,'πr²h',3.2)+p('M180 250L225 165L270 250a45 14 0 0 1-90 0',G,3.4)+t(225,290,'⅓πr²h',3.8)+o(360,220,45,O,4)+p('M315 220a45 14 0 0 0 90 0',O,4.3)+t(360,290,'4/3 πr³ · 4πr²',4.5,14)+t(515,210,'Cuboid = lbh',5)+t(515,240,'Radius ×2:',5.4)+t(515,262,'area ×4, volume ×8',5.6,13),
// 13 Probability
()=>t(170,28,'Two dice: ways to make 7',0)+each([...Array(36).keys()],i=>{const a=i/6|0,b=i%6,h=a+b==5;return r(60+b*36,45+a*32,32,28,h?P:B,h?1+a*.3:0)+t(76+b*36,64+a*32,a+b+2,h?1+a*.3:0,13)})+t(440,50,'P = favourable / total',3,17,M)+t(440,80,'= 6/36 = 1/6',3.4,18,P)+t(440,110,'P(not A) = 1 − P(A)',3.8)+t(440,140,'52 cards = 4 suits × 13',4.2)+t(440,185,'Mean = sum/n · Median = middle',4.6,14)+t(440,210,'Mode = most frequent',5,14)+t(440,235,'Mode ≈ 3 Median − 2 Mean',5.4,14)+t(440,260,'SD = √variance · Range = max−min',5.8,14)+t(170,270,'0 ≤ P ≤ 1',6),
// 14 Density
()=>r(40,80,220,160,B,0)+mv(r(70,50,60,55,O)+t(100,82,'wood'),'0 0;0 25;0 0',3)+mv(r(170,40,45,45,P)+t(192,68,'iron'),'0 0;0 155;0 155',4)+t(150,265,'water 1000 kg/m³',.5)+t(150,288,'less dense floats, denser sinks',1,14)+t(440,50,'Density = Mass / Volume',1.5,19,M)+t(440,80,'270 g / 30 cm³ = 9 g/cm³',2,15)+t(440,120,'Weight = m × g (newton)',2.6,18)+t(440,148,'60 kg × 9.8 = 588 N',3)+t(440,175,'mass stays, weight changes',3.4,14)+each(['m','kg','s','A','K','mol','cd'],(u,i)=>o(335+i*36,225,16,G,4+i*.2)+t(335+i*36,230,u,4+i*.2,13))+t(440,265,'7 SI base units',5.5),
// 15 Work power energy
()=>p('M40 40Q170 390 300 40',K,0)+`<circle r="14" fill="${O}"><animateMotion dur="3s" repeatCount="indefinite" path="M40 40Q170 390 300 40" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"/></circle>`+t(55,25,'PE max',.3)+t(170,250,'KE max',.6)+t(285,25,'PE max',.9)+t(450,45,'W = F s cos θ',1.4,19,M)+t(450,85,'KE = ½mv²',1.9,19)+t(450,120,'PE = mgh',2.4,19)+t(450,160,'Power = Work / Time',2.9,18)+t(450,195,'1 hp = 746 W',3.4)+t(450,225,'1 kWh = 3.6×10⁶ J',3.8)+t(300,285,'Energy only changes form: PE ⇄ KE. Double speed → 4× KE',4.4,15),
// 16 Friction
()=>p('M20 160H580')+each([...Array(28).keys()],i=>p(`M${30+i*20} 162l-8 10`,K,0,1))+mv(r(70,100,90,58,M)+t(115,135,'10 kg')+arrow(160,128,240,128,G,.4)+arrow(70,152,20,152,P,.8),'0 0;180 0;180 0',4)+t(330,60,'push ➜',1,16,G)+t(330,90,'⬅ friction',1.3,16,P)+t(480,60,'F = μN',1.8,26,M)+t(480,95,'0.3 × 100 = 30 N',2.2)+box(60,195,130,'Static',P,2.8)+t(210,219,'>',3.2,22)+box(235,195,130,'Sliding',O,3.2)+t(385,219,'>',3.6,22)+box(410,195,130,'Rolling',G,3.6)+t(300,265,'Depends on surface and normal force, hardly on area',4.4,15)+t(300,290,'Reduce with oil and ball bearings; needed to walk and brake',5,14),
// 17 Velocity
()=>mv(r(20,30,90,34,B)+t(65,52,'60 km/h ➜'),'0 0;400 0',4)+mv(r(490,75,90,34,O)+t(535,97,'⬅ 40 km/h'),'0 0;-400 0',6)+p('M20 120H580')+t(300,145,'Opposite: 60+40 = 100    Same way: 60−40 = 20 km/h',1,16,M)+p('M50 270V165M50 270H250',K,1.5)+p('M50 250L240 180',G,2)+t(150,292,'velocity-time: slope = a',2.5,14)+t(430,185,'v = u + at',3,20)+t(430,215,'s = ut + ½at²',3.4,20)+t(430,245,'v² = u² + 2as',3.8,20)+t(430,280,'Velocity has direction, speed does not',4.4,14),
// 18 Heat
()=>each(['°C|100|0','°F|212|32','K|373|273'],(s,i)=>{const[u,h,l]=s.split('|'),x=50+i*75;return r(x,30,18,220,K,0)+`<rect x="${x+3}" y="200" width="12" height="50" fill="${P}"><animate attributeName="y" values="220;40;220" dur="6s" repeatCount="indefinite"/><animate attributeName="height" values="30;210;30" dur="6s" repeatCount="indefinite"/></rect>`+t(x+9,20,u,0)+t(x+42,45,h,.5,13)+t(x+42,225,l,.8,13)})+t(435,40,'C/5 = (F−32)/9',1.2,20,M)+t(435,70,'K = C + 273.15',1.7,18)+t(435,100,'−40° C = −40° F',2.2)+t(435,135,'Q = m c ΔT',2.7,22)+t(435,180,'Conduction: through solids 🥄',3.3,15)+t(435,210,'Convection: moving fluid 🍲',3.8,15)+t(435,240,'Radiation: no medium ☀️',4.3,15)+t(300,285,'Heat = energy moving; temperature = how hot',5),
// 19 Electricity
()=>p('M30 40H250V150H30Z',K,0)+box(100,22,80,'R',O,.5)+t(140,155,'┤├ battery',.8)+[0,1,2,3,4].map(i=>`<circle r="5" fill="${B}"><animateMotion dur="4s" begin="-${i*.8}s" repeatCount="indefinite" path="M30 40H250V150H30Z"/></circle>`).join('')+t(440,45,'V = I R',1.2,26,M)+t(440,80,'P = V I = I²R',1.7,20)+t(440,115,'Ammeter: series',2.2)+t(440,140,'Voltmeter: parallel',2.5)+box(40,190,90,'6 Ω',G,3)+p('M130 208H165',K,3)+box(165,190,90,'3 Ω',G,3)+t(150,250,'Series: 6+3 = 9 Ω',3.4)+box(370,180,100,'6 Ω',P,4)+box(370,222,100,'3 Ω',P,4)+p('M335 220H355V198H370M355 220V240H370M470 198H485V240H470M485 220H505',K,4)+t(420,280,'1/R = 1/6+1/3 → 2 Ω',4.5)+t(150,285,'Fuse melts early · 230 V, 50 Hz',5,14),
// 20 Levers
()=>[['I: scissors','F',O],['II: wheelbarrow','L',G],['III: tongs','E',P]].map(([n,m,c],i)=>{const x=30+i*190,q={F:['E','F','L'],L:['E','L','F'],E:['F','E','L']}[m];return mv(p(`M${x} 80H${x+160}`,c,i*.6,6)+each(q,(s,j)=>o(x+j*80,62,15,c,i*.6)+t(x+j*80,68,s,i*.6)),`-4 ${x+80} 80;4 ${x+80} 80;-4 ${x+80} 80`,3,'rotate')+t(x+80,115,n,i*.6,15)+t(x+80,138,({F:'fulcrum',L:'load',E:'effort'})[m]+' in middle',i*.6,13)}).join('')+t(300,185,'Effort × effort arm = Load × load arm',2.4,19,M)+t(300,215,'20 × 3 m = 60 × 1 m',3)+t(300,245,'MA = Load/Effort · Efficiency = MA/VR',3.6,17)+t(300,280,'Also: pulley, inclined plane, wheel & axle, wedge, screw',4.2,14),
// 21 Tables
()=>t(150,28,'Table: passengers',0)+each(['Year|Count','2024|400','2025|500'],(s,i)=>each(s.split('|'),(c,j)=>box(40+j*110,45+i*40,104,c,i?B:O,.4*i)))+t(450,50,'Note: new platform',1.4)+t(450,72,'opened in 2025 📝',1.4)+arrow(260,142,370,85,P,2)+t(360,130,'link by year',2.4,14,P)+t(300,200,'% change = (new − old) / old × 100',3,19,M)+t(300,228,'(500−400)/400 × 100 = 25% rise',3.6,16,G)+t(300,262,'Read title, units, footnotes first',4.2)+t(300,288,'Conclude only what the data supports',4.8),
// 22 Charts
()=>each([60,100,80],(h,i)=>`<g transform="translate(${40+i*48} 180) scale(1 -1)">${r(0,0,34,h,B,i*.3)}</g>`)+t(110,205,'Bar: compare',1)+p('M220 170L265 120L310 145L370 60',G,1.4,4)+t(295,205,'Line: trend',2)+o(485,115,70,O,2.5)+p('M485 115V45A70 70 0 0 1 552 93Z',P,3,4)+t(515,88,'72°',3.4)+t(485,205,'Pie: parts of whole',3.5)+t(300,245,'360° = 100%  ·  1% = 3.6°  ·  72° = 20%',4.2,19,M)+t(300,280,'Check the axis start, and % versus actual numbers',5),
// 23 Scatter
()=>each([0,1,2,3,4,5,6],i=>o(30+i*22,130-i*14+i%2*12,5,G,i*.15)+o(220+i*22,46+i*14+i%2*12,5,P,1+i*.15))+t(100,165,'positive ↗',1)+t(285,165,'negative ↘',2)+t(500,60,'Correlation ≠ cause',2.6,16,M)+t(500,100,'Right skew:',3)+t(500,125,'mean > median',3.2)+p('M60 280C220 280 230 180 300 180S380 280 540 280',B,3.6)+each([1,2,3],i=>p(`M${300-i*55} 280V190M${300+i*55} 280V190`,[G,O,P][i-1],4+i*.5,1)+t(300+i*55,190,['68%','95%','99.7%'][i-1],4+i*.5,13))+t(300,297,'mean ± 1, 2, 3 SD',6,13),
// 24 Venn
()=>mv(o(230,120,85,B),'-60 0;0 0;0 0',5)+mv(o(330,120,85,O),'60 0;0 0;0 0',5)+t(190,125,'tea 20',1.5,18)+t(280,125,'both 10',2,16,P)+t(370,125,'coffee 15',2.5,16)+t(520,60,'neither 5',3,18,G)+t(300,235,'n(A∪B) = n(A) + n(B) − n(A∩B) = 30+25−10 = 45',3.5,16,M)+t(300,262,'Neither = 50 − 45 = 5',4)+t(300,290,'Three sets: + singles − pairs + all three',4.6),
// 25 Data sufficiency
()=>t(300,30,'What is x?',0,20,M)+box(60,60,200,'I:  x² = 9',B,.6)+box(340,60,200,'II:  x > 0',O,1.4)+t(160,125,'x = 3 or −3  ❌',2.2,16,P)+t(440,125,'many values  ❌',2.8,16,P)+arrow(160,140,290,185,B,3.4)+arrow(440,140,310,185,O,3.4)+box(180,198,240,'Together: x = 3  ✅',G,4.2,17)+t(300,265,'Test I alone → II alone → together',5,17)+t(300,290,'Only check if ONE definite answer exists (a sure “No” counts)',5.6,14),
// 26 Arrangement
()=>t(300,30,'Clues: C in middle · A at left end · E just right of C',0,16)+each([0,1,2,3,4],i=>r(60+i*100,120,70,60,K,.3)+t(95+i*100,205,i+1,.3))+t(295,158,'C',1.4,30,P)+t(95,158,'A',2.6,30,B)+t(395,158,'E',3.8,30,G)+t(195,158,'?',4.6,30)+t(495,158,'?',4.6,30)+t(300,250,'Fix sure clues first, then draw cases for the gaps',5.2,17,M)+t(300,280,'Decide facing direction: their right may be your left',5.8,14),
// 27 Binary logic
()=>each(['X: “Y lies”','Y: “Z lies”','Z: “X, Y lie”'],(s,i)=>o(110+i*190,70,40,[B,G,O][i],i*.4)+t(110+i*190,80,'🧑',i*.4,30)+t(110+i*190,135,s,i*.4))+t(300,175,'Suppose Z true → X false → Y true → Z false  💥',1.8,16,P)+t(110,220,'X lies ✗',3,20,P)+t(300,220,'Y true ✓',3.5,20,G)+t(490,220,'Z lies ✗',4,20,P)+t(300,270,'AND: both true · OR: at least one · NOT: flips',4.8,16),
// 28 Syllogism
()=>o(190,130,110,B,1.6)+o(170,140,70,G,.8)+o(160,150,35,O,0)+t(160,155,'A',.2)+t(170,95,'B',1)+t(190,42,'C',1.8)+t(455,45,'All A are B',2.4)+t(455,70,'All B are C',2.8)+t(455,100,'∴ All A are C',3.3,19,G)+o(420,175,40,P,3.8)+o(530,175,40,B,3.8)+t(475,235,'No A is B: apart',4.2,14)+t(300,265,'Some = overlap. A conclusion must hold in EVERY diagram',4.8,15,M)+t(300,290,'Two negatives or two “some” → nothing definite',5.4,14),
// 29 Clocks
()=>o(150,140,110,M,0)+each([...Array(12).keys()],i=>t(150+92*Math.sin((i+1)*Math.PI/6),146-92*Math.cos((i+1)*Math.PI/6),i+1,0,14))+mv(p('M150 140V85',B,0,7),'0 150 140;160 150 140;160 150 140',4,'rotate')+mv(p('M150 140V55',P,0,4),'0 150 140;120 150 140;120 150 140',4,'rotate')+t(150,285,'5:20 → 160° − 120° = 40°',2,16,G)+t(440,50,'Minute hand 6° / min',.8)+t(440,80,'Hour hand 0.5° / min',1.2)+t(440,130,'θ = |30H − 5.5M|',2.4,22,M)+t(440,158,'over 180°? use 360 − θ',3,14)+t(440,205,'In 12 hours:',3.6)+t(440,232,'hands meet 11 times',4)+t(440,258,'right angle 22 times',4.4),
// 30 Calendars
()=>each(['Thu','Fri','Sat','Sun','Mon','Tue','Wed'],(d,i)=>box(30+i*78,70,70,d,i==2?P:B,i*.25))+mv(o(65,45,10,O),'0 0;78 0;156 0;156 0',4)+t(300,25,'15 Aug 2026 = day 227; 1 Jan 2026 = Thursday',0)+t(300,145,'226 ÷ 7 leaves remainder 2 → Saturday',2,18,G)+t(300,185,'Ordinary year 365 = 52 weeks + 1 odd day',2.8)+t(300,212,'Leap year 366 = 52 weeks + 2 odd days',3.4)+t(300,250,'Leap: divisible by 4; centuries by 400',4,17,M)+t(300,282,'2000 leap ✓    1900 not ✗',4.6),
// 31 Assumptions
()=>box(160,20,280,'“Hire more staff to cut queues”',B,0)+box(160,210,280,'Queues become shorter',G,.8)+p('M190 60V208M410 60V208',K,1.2)+mv(box(175,115,250,'Staff numbers affect queues',O,1.8),'0 0;0 0;330 60;330 60',6)+t(300,100,'hidden pillar (unstated)',2.4,14)+t(300,272,'Negation test: pull it out. Argument falls → implicit',3.2,17,M)+t(300,295,'Distrust “only, all, definitely”; a restated fact is not an assumption',4,13),
// 32 Family tree
()=>r(250,15,60,36,B,0)+t(280,38,'GF',0)+o(370,33,19,P,0)+t(370,38,'GM',0)+p('M310 33H350M330 33V85',K,.8)+r(300,85,60,36,B,1.4)+t(330,108,'Father',1.4,14)+o(440,103,19,P,1.4)+t(440,108,'Mom',1.4,13)+p('M360 103H420M390 103V150M290 150H490M290 150V175M490 150V175',K,2)+r(260,175,60,36,G,3)+t(290,198,'Me',3)+r(460,175,60,36,O,3.4)+t(490,198,'Bro',3.4)+t(115,60,'□ male  ○ female',.3,15)+t(115,90,'— couple  | child',.6,15)+t(300,245,'“Son of my grandfather’s only son” (male speaker)',4,16,M)+t(300,270,'only son = my father → brother or myself',4.6)+t(300,294,'Never guess gender from a name',5.2,13),
// 33 Logic puzzle
()=>t(300,28,'A is not red. B has blue. Who has what?',0,17)+each(['|Red|Blue|Green','A|✗|✗|✓','B|✗|✓|✗','C|✓|✗|✗'],(row,i)=>each(row.split('|'),(c,j)=>r(120+j*90,45+i*45,86,42,c=='✓'?G:c=='✗'?P:K,i&&j?1+(i==2?0:i==1?1.5:3)+j*.2:0)+t(163+j*90,73+i*45,c,i&&j?1+(i==2?0:i==1?1.5:3)+j*.2:0,20)))+t(300,258,'1. direct clue  2. negatives  3. either/or',5,17,M)+t(300,286,'Each row and column gets exactly one ✓',5.6),
// 34 Reading
()=>r(30,20,260,230,K,0)+t(160,45,'Passage: trees cool cities',.3)+each([70,95,120,145,170,195,220],(y,i)=>p(`M50 ${y}H${i%3==2?220:270}`,i==1?O:i==4?G:K,.5+i*.2,i==1||i==4?9:2))+box(320,30,260,'Main idea: the whole point',O,2.2)+box(320,80,260,'Supporting: stated facts',G,2.8)+box(320,130,260,'Application: new case',B,3.4)+box(320,180,260,'Style: analytical, narrative…',P,4)+t(300,275,'Read questions first → read passage → reject too-narrow and outside facts',4.8,14),
// 35 Analogy
()=>box(40,50,120,'Book',B,0)+box(240,50,120,'Pages',B,.6)+p('M160 68H240',M,.4)+t(200,40,'made of',1)+t(410,75,'∷',1.3,34)+box(40,160,120,'Ladder',O,1.8)+box(240,160,120,'?  Rungs',G,3.2)+p('M160 178H240',M,2.2)+t(200,150,'made of',2.6)+t(480,130,'1. name the link',3.8,15,M)+t(480,160,'2. apply it',4.2,15,M)+t(480,190,'3. keep the order',4.6,15,M)+t(300,245,'tool–work · part–whole · square · cube · letter shift',5,16)+t(300,278,'7 : 49 :: 12 : 144',5.6,20),
// 36 Series
()=>each([3,5,9,17,'33'],(n,i)=>o(70+i*115,110,32,i==4?G:B,i==4?4:i*.4)+t(70+i*115,118,n,i==4?4:i*.4,22))+each([2,4,8,16],(n,i)=>p(`M${80+i*115} 75Q${127+i*115} 20 ${175+i*115} 75`,P,1.8+i*.4)+t(127+i*115,35,'+'+n,1.8+i*.4,18,P))+t(300,185,'Gaps double each time: 17 + 16 = 33',4.4,18,M)+t(300,225,'Check: differences → 2nd differences → ratios',5,16)+t(300,255,'squares · cubes · primes · alternate series',5.6,16),
// 37 Coding
()=>each('CAT',(c,i)=>box(70+i*70,40,58,c,B,i*.3)+arrow(99+i*70,80,99+i*70,125,O,1+i*.3)+box(70+i*70,135,58,'DBU'[i],G,1.8+i*.3))+t(40,108,'+1',1,20,P)+t(450,55,'A=1 … Z=26',2.8,20,M)+t(450,90,'opposite = 27 − position',3.2)+t(450,120,'CAB → X Z Y → 24 26 25',3.6)+each(['E5','J10','O15','T20','Y25'],(s,i)=>o(120+i*90,225,28,P,4+i*.3)+t(120+i*90,231,s,4+i*.3))+t(300,285,'EJOTY anchors · also test reverse order and position sum',5.6,15),
// 38 Ranking
()=>each([...Array(24).keys()],i=>o(31+i*23.4,80,9,i==9?P:B,i*.08))+p('M31 115H242',G,2.2)+t(135,140,'10th from left',2.4)+p('M569 115H242',O,3)+t(405,140,'15th from right',3.2)+t(242,55,'Ravi',2,15,P)+t(300,185,'Total = L + R − 1 = 10 + 15 − 1 = 24',4,19,M)+t(300,212,'−1 because Ravi was counted twice',4.5,14)+o(100,255,35,K,5)+t(100,230,'●',5,18,P)+t(380,250,'Circle, facing centre:',5.2)+t(380,278,'your right = anticlockwise',5.6)];
const base=topic;
topic=function(k){base(k);document.getElementById('anim')?.remove();
let v=document.getElementById('viz');if(!v){document.getElementById('th').insertAdjacentHTML('afterend','<section id="viz"></section>');v=document.getElementById('viz')}
v.innerHTML=`<h2>🎬 ${T[k][1]} in motion</h2><div class="sc"><svg viewBox="0 0 600 300" role="img" aria-label="Animated diagram of ${T[k][1]}">${S[k]()}</svg></div><button id="again">▶ Replay</button> <button id="pause">⏸ Pause</button><p class="hint">On a phone, turn it sideways for larger writing.</p>`;
const sc=v.querySelector('.sc'),svg=sc.querySelector('svg'),ps=v.querySelector('#pause');
const play=()=>{sc.classList.remove('play','stop');void sc.offsetWidth;sc.classList.add('play');svg.setCurrentTime(0);svg.unpauseAnimations();ps.textContent='⏸ Pause'};
v.querySelector('#again').onclick=play;ps.onclick=()=>{const s=sc.classList.toggle('stop');s?svg.pauseAnimations():svg.unpauseAnimations();ps.textContent=s?'▶ Resume':'⏸ Pause'};
new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){play();ob.disconnect()}},{threshold:.2}).observe(sc);
if(location.hash[1]&&location.hash[0]=='#'&&location.hash[1]=='p')document.getElementById('pr').scrollIntoView()};
show()})();

;
(()=>{
// દરેક લીટી: નામ;સૂત્ર;સમજૂતી અને ઉદાહરણ;ચિત્ર પ્રકાર:વિગત
const W=[`પ્રથમ n પ્રાકૃતિક સંખ્યાનો સરવાળો;n(n+1)/2;પહેલી અને છેલ્લી સંખ્યાની જોડી બનાવો. 1 થી 10: 10×11/2 = 55.;s:1+10=11,5 જોડી,55
પ્રથમ n બેકી સંખ્યાનો સરવાળો;n(n+1);2 થી 10 સુધી: 5×6 = 30. ટપકાંની 5×6 ગોઠવણી જુઓ.;n:5x6
પ્રથમ n એકી સંખ્યાનો સરવાળો;n²;દરેક નવી એકી સંખ્યા ચોરસને એક પડ મોટો કરે છે. 1+3+5+7+9 = 25.;q:5x5
વર્ગોનો સરવાળો;n(n+1)(2n+1)/6;n=5 માટે 5×6×11/6 = 55.;b:1²=1,2²=4,3²=9,4²=16,5²=25
ઘનનો સરવાળો;[n(n+1)/2]²;પ્રાકૃતિક સંખ્યાના સરવાળાનો વર્ગ. n=4: 10² = 100.;b:1³=1,2³=8,3³=27,4³=64
ભાગાકારનો નિયમ;ભાજ્ય = ભાજક × ભાગફળ + શેષ;47 = 5×9 + 2. શેષ હંમેશાં ભાજકથી નાની હોય.;s:5×9,45+2,47
3 અને 9 ની ચાવી;અંકોનો સરવાળો જુઓ;729 માં 7+2+9 = 18, જે 3 અને 9 બંનેથી ભાગી શકાય.;s:729,7+2+9,18 ✓
4 અને 8 ની ચાવી;છેલ્લા 2 અંક / છેલ્લા 3 અંક;1324 માં 24 ÷ 4 = 6. 5120 માં 120 ÷ 8 = 15.;s:5120,120,120÷8=15 ✓
11 ની ચાવી;એકાંતર અંકોના સરવાળાનો તફાવત 0 અથવા 11 નો ગુણક;2728: (8+7) − (2+2) = 11.;w:8+7=15,2+2=4
6 ની ચાવી;2 અને 3 બંનેથી વિભાજ્ય;સંખ્યા બેકી હોય અને અંકોનો સરવાળો 3 થી ભગાય. દા.ત. 114.;v:2,6,3
એકમના અંકનું ચક્ર;ઘાત ÷ 4 ની શેષ જુઓ;7²³: ચક્ર 7,9,3,1. 23 ÷ 4 માં શેષ 3, તેથી અંક 3.;c:7,9,3,1
અવયવોની સંખ્યા;(a+1)(b+1);N = pᵃ×qᵇ હોય ત્યારે. 72 = 2³×3²: 4×3 = 12 અવયવ.;n:3x4
અવયવોનો સરવાળો;(1+p+…+pᵃ)(1+q+…+qᵇ);12 = 2²×3: (1+2+4)(1+3) = 28.;w:1+2+4=7,1+3=4
n! ના અંતે શૂન્ય;[n/5] + [n/25] + …;100! માટે 20 + 4 = 24 શૂન્ય.;s:100÷5=20,100÷25=4,24`,
`મુખ્ય સંબંધ;લ.સા.અ. × ગુ.સા.અ. = a × b;12 અને 18: 36 × 6 = 216 = 12 × 18.;w:36×6,12×18
અવિભાજ્ય અવયવની રીત;ગુ.સા.અ. = સામાન્ય અવયવની નાની ઘાત;12 = 2²×3 અને 18 = 2×3². ગુ.સા.અ. = 2×3 = 6, લ.સા.અ. = 36.;v:2,2×3,3
યુક્લિડની ભાગાકાર રીત;શેષ 0 થાય ત્યાં સુધી ભાગો;48 અને 18: શેષ 12, પછી 6, પછી 0. ગુ.સા.અ. = 6.;s:48÷18,18÷12,12÷6,6 ✓
અપૂર્ણાંકનો ગુ.સા.અ.;અંશનો ગુ.સા.અ. / છેદનો લ.સા.અ.;2/3 અને 4/9 નો ગુ.સા.અ. = 2/9.;w:ગુ.સા.અ. 2,લ.સા.અ. 9
અપૂર્ણાંકનો લ.સા.અ.;અંશનો લ.સા.અ. / છેદનો ગુ.સા.અ.;2/3 અને 4/9 નો લ.સા.અ. = 4/3.;w:લ.સા.અ. 4,ગુ.સા.અ. 3
સમાન પણ અજ્ઞાત શેષ;તફાવતોનો ગુ.સા.અ.;43, 91, 183: તફાવત 48, 92, 140. જવાબ 4.;l:43,91,183
આપેલ શેષ r;ગુ.સા.અ. (a−r, b−r);38 અને 62 ને ભાગતાં શેષ 2: ગુ.સા.અ. (36, 60) = 12.;s:38−2=36,62−2=60,12
દરેક વખતે શેષ r;લ.સા.અ. + r;12 અને 15 થી ભાગતાં શેષ 3 આપતી નાની સંખ્યા 60+3 = 63.;l:0,60,63
ભાજક અને શેષનો સમાન તફાવત k;લ.સા.અ. − k;5 થી શેષ 4 અને 6 થી શેષ 5: 30 − 1 = 29.;l:0,29,30
ઘંટડી ક્યારે સાથે વાગે;સમયગાળાનો લ.સા.અ.;6, 8, 12 સેકન્ડ: 24 સેકન્ડ પછી ફરી સાથે.;c:6 સે,8 સે,12 સે,24 સે
મોટામાં મોટી ચોરસ ટાઇલ;બાજુ = ગુ.સા.અ. (લંબાઈ, પહોળાઈ);120×180 ના ઓરડામાં 60 ની ટાઇલ, કુલ 6 ટાઇલ.;n:2x3
ગુણોત્તરવાળી સંખ્યાઓ;લ.સા.અ. = H × a × b;ગુણોત્તર 3:4 અને ગુ.સા.અ. 5: સંખ્યા 15, 20 અને લ.સા.અ. 60.;b:H=5,a×H=15,b×H=20,LCM=60
સહ-અવિભાજ્ય સંખ્યા;ગુ.સા.અ. = 1, લ.સા.અ. = a×b;8 અને 15 માં કોઈ સામાન્ય અવિભાજ્ય અવયવ નથી. લ.સા.અ. 120.;v:8,1,15
નાનામાં નાની પૂર્ણ વર્ગ સંખ્યા;લ.સા.અ. ની દરેક ઘાત બેકી કરો;8 અને 12: લ.સા.અ. 24 = 2³×3. 6 વડે ગુણતાં 144.;s:24,×6,144=12²`,
`પ્રમાણ;a:b = c:d ⇒ ad = bc;અંત્ય પદોનો ગુણાકાર = મધ્ય પદોનો ગુણાકાર. 2:3 = 4:6.;w:2×6=12,3×4=12
ભાગ વહેંચણી;N×a/(a+b) અને N×b/(a+b);₹500 ને 2:3 માં વહેંચતાં ₹200 અને ₹300.;b:પહેલો=200,બીજો=300
મધ્યમ પ્રમાણપદ;√(ab);4 અને 9 નું √36 = 6.;l:4,6,9
તૃતીય પ્રમાણપદ;b²/a;4 અને 6 માટે 36/4 = 9.;s:4,6,9
ચતુર્થ પ્રમાણપદ;bc/a;2, 3, 4 માટે 3×4/2 = 6.;s:2:3,4:?,6
વર્ગ ગુણોત્તર;a² : b²;2:3 નો વર્ગ ગુણોત્તર 4:9. વર્ગમૂળ ગુણોત્તર √a:√b.;b:2²=4,3²=9
મિશ્ર ગુણોત્તર;ac : bd;2:3 અને 4:5 નો 8:15.;w:2×4=8,3×5=15
વ્યસ્ત ગુણોત્તર;1/a : 1/b = b : a;ઝડપ 2:3 હોય તો સમાન અંતરનો સમય 3:2.;w:ઝડપ 2:3,સમય 3:2
બે ગુણોત્તર જોડવા;B ને સમાન બનાવો;A:B=2:3, B:C=4:5 તેથી A:B:C = 8:12:15.;b:A=8,B=12,C=15
યોગ-વિયોગ પ્રમાણ;(a+b)/(a−b) = (c+d)/(c−d);6:4 = 3:2 લો. બંને બાજુ 5 મળે.;w:10/2=5,5/1=5
ભાગીદારી;નફો ∝ મૂડી × સમય;₹5000×12 અને ₹6000×8 નો ગુણોત્તર 5:4.;b:A=60,B=48
મિશ્રણ (એલિગેશન);સસ્તું:મોંઘું = (d−m):(m−c);₹20 અને ₹30 ભેળવી ₹24: 6:4 = 3:2.;l:20,24,30
સિક્કાના પ્રશ્નો;કિંમત = સંખ્યા × મૂલ્ય;₹1, 50 પૈસા, 25 પૈસા 1:2:4 માં હોય તો કિંમત 1:1:1.;v:₹1,50 પૈ,25 પૈ
આવક, ખર્ચ, બચત;બચત = આવક − ખર્ચ;આવક 5:4, ખર્ચ 3:2, દરેકની બચત ₹1000: આવક ₹2500 અને ₹2000.;s:2500−1500,2000−1000,બચત 1000`,
`મૂળ સૂત્ર;સરેરાશ = સરવાળો ÷ સંખ્યા;10, 20, 30 ની સરેરાશ 60/3 = 20.;b:a=10,b=20,c=30
કુલ સરવાળો;સરવાળો = સરેરાશ × સંખ્યા;5 વિદ્યાર્થીની સરેરાશ 27 તો કુલ 135.;n:5x5
પ્રથમ n પ્રાકૃતિક સંખ્યા;(n+1)/2;1 થી 10 ની સરેરાશ 5.5.;l:1,5.5,10
પ્રથમ n બેકી અને એકી સંખ્યા;બેકી: n+1, એકી: n;પહેલી 5 બેકીની 6 અને એકીની 5.;w:બેકી 6,એકી 5
વર્ગોની સરેરાશ;(n+1)(2n+1)/6;n=5: 6×11/6 = 11.;b:1=1,2=4,3=9,4=16,5=25
ઘનની સરેરાશ;n(n+1)²/4;n=3: 3×16/4 = 12.;b:1=1,2=8,3=27
ક્રમિક સંખ્યાઓ;(પહેલી + છેલ્લી)/2;11, 12, 13, 14, 15 ની સરેરાશ 13.;l:11,13,15
નવો સભ્ય ઉમેરાય;નવી સરેરાશ + જૂની સંખ્યા × વધારો;10 ની સરેરાશ 20, 11 મો આવતાં 21: નવી કિંમત 31.;s:20×10=200,21×11=231,31
સભ્ય દૂર થાય;જૂનો સરવાળો − નવો સરવાળો;5 ની 27, એક જતાં 25: ગયેલી કિંમત 135−100 = 35.;w:135,100+35
સભ્ય બદલાય;નવો = જૂનો + n × વધારો;8 જણની સરેરાશ 2 વધે, 60 કિલો વાળો જાય: નવો 76 કિલો.;s:60,+8×2,76
સંયુક્ત સરેરાશ;(n₁a₁+n₂a₂)/(n₁+n₂);20 ની 50 અને 30 ની 60: કુલ સરેરાશ 56.;l:50,56,60
સમાન અંતર, બે ઝડપ;2xy/(x+y);40 અને 60 કિમી/કલાક: 48, 50 નહીં.;l:40,48,60
સમાન અંતર, ત્રણ ઝડપ;3xyz/(xy+yz+zx);2, 3, 6 માટે 108/36 = 3.;b:x=2,y=3,z=6,સરેરાશ=3
દરેકમાં સમાન ફેરફાર;+k તો +k, ×k તો ×k;દરેક સંખ્યામાં 5 ઉમેરો તો સરેરાશ પણ 5 વધે.;w:+5 દરેકમાં,+5 સરેરાશ
બેટ્સમેનની સરેરાશ;નવી = સ્કોર − જૂના દાવ × વધારો;10 દાવ પછી 85 રન કરતાં સરેરાશ 5 વધે: નવી 35.;s:85,−10×5,35`];
const C=['#1971c2','#e8590c','#0f9d8a','#ae3ec9','#e64980'];
const d=i=>`class="a" style="animation-delay:${i*.45}s"`;
const tx=(x,y,s,i,f=14)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" fill="var(--ink)" ${d(i)}>${s}</text>`;
const sh=(tag,a,c,i)=>`<g ${d(i)}><${tag} ${a} fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="2"/></g>`;
function draw(spec){const[k,v]=spec.split(':'),a=v.split(','),n=a.length;
if(k=='t')return '<path d="M10 112H350" stroke="var(--ink)" stroke-width="4"/><g><rect x="0" y="62" width="90" height="40" rx="8" fill="#9d1c2b"/><circle cx="20" cy="104" r="8" fill="#777"/><circle cx="70" cy="104" r="8" fill="#777"/><animateTransform attributeName="transform" type="translate" values="-90 0;360 0" dur="4s" repeatCount="indefinite"/></g>'+tx(180,35,v,0,18);
if(k=='s'){const w=340/n;return a.map((s,i)=>sh('rect',`x="${10+i*w}" y="${35+i*(60/n)}" width="${w-14}" height="44" rx="8"`,C[i%5],i)+tx(10+i*w+(w-14)/2,62+i*(60/n),s,i,13)+(i<n-1?tx(w+i*w+3,62+i*(60/n),'➜',i+.5):'')).join('')}
if(k=='b'){const p=a.map(x=>x.split('=')),m=Math.max(...p.map(x=>+x[1])),w=340/n;return p.map(([l,q],i)=>{const h=12+90*q/m;return `<g transform="translate(${10+i*w} 120) scale(1 -1)">${sh('rect',`width="${w-12}" height="${h}" rx="5"`,C[i%5],i)}</g>`+tx(10+i*w+(w-12)/2,113-h,q,i)+tx(10+i*w+(w-12)/2,140,l,i,12)}).join('')}
if(k=='c'){return a.map((s,i)=>{const t=i*6.283/n-1.571,x=180+80*Math.cos(t),y=75+50*Math.sin(t);return sh('circle',`cx="${x}" cy="${y}" r="23"`,C[i%5],i)+tx(x,y+5,s,i,13)}).join('')+`<circle r="7" fill="#f59f00"><animateMotion dur="4s" repeatCount="indefinite" path="M180 25A80 50 0 1 1 179.9 25"/></circle>`}
if(k=='n'||k=='q'){const[r,c]=v.split('x').map(Number);let o='';for(let i=0;i<r;i++)for(let j=0;j<c;j++){const L=k=='q'?Math.max(i,j):i;o+=sh('circle',`cx="${180-(c-1)*15+j*30}" cy="${75-(r-1)*13+i*26}" r="10"`,C[L%5],L+j*.15)}return o}
if(k=='v')return sh('circle','cx="140" cy="75" r="68"',C[0],0)+sh('circle','cx="220" cy="75" r="68"',C[1],1)+tx(108,80,a[0],.5)+tx(252,80,a[2],1.5)+tx(180,80,a[1],2.5,16);
if(k=='w')return `<g><path d="M55 55H305" stroke="var(--ink)" stroke-width="5"/>${a.map((s,i)=>sh('rect',`x="${20+i*190}" y="60" width="130" height="42" rx="8"`,C[i],i)+tx(85+i*190,86,s,i,13)).join('')}<animateTransform attributeName="transform" type="rotate" values="-6 180 55;6 180 55;-3 180 55;0 180 55;0 180 55" dur="4s" repeatCount="indefinite"/></g><path d="M180 55l-22 80h44Z" fill="#f59f00"/>`+tx(180,28,'=',2,28);
return `<path d="M25 85H335" stroke="var(--ink)" stroke-width="3"/>`+a.map((s,i)=>sh('circle',`cx="${40+i*280/(n-1)}" cy="85" r="10"`,C[i],i)+tx(40+i*280/(n-1),120,s,i,16)).join('')+`<circle cy="62" r="8" fill="#f59f00"><animate attributeName="cx" values="40;320;180;180" dur="5s" repeatCount="indefinite"/></circle>`}
['સંખ્યા પદ્ધતિ','લ.સા.અ. અને ગુ.સા.અ.','ગુણોત્તર અને પ્રમાણ','સરેરાશ'].forEach((name,k)=>{const old=T[k][1];Q.forEach(q=>{if(q[0]==old)q[0]=name});T[k][1]=name});
const G0=G.slice(0,3);[1,2,3].forEach(k=>{const f=G0[k==1?0:k==2?1:2];G[k-1]=()=>({...f(),t:T[k][1]})});
const EX=[['7²³ નો એકમનો અંક શોધો','ચક્ર: 7, 9, 3, 1','23 ÷ 4 માં શેષ 3, તેથી અંક 3'],['12 અને 18 નો લ.સા.અ. શોધો','12 = 2²×3, 18 = 2×3²','લ.સા.અ. = 2²×3² = 36'],['₹500 ને 2:3 માં વહેંચો','કુલ ભાગ 5, એક ભાગ ₹100','જવાબ: ₹200 અને ₹300'],['10 સંખ્યાની સરેરાશ 20, 11 મી ઉમેરતાં 21','જૂનો સરવાળો 200, નવો 231','11 મી સંખ્યા = 31']];
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target.querySelector('svg');if(e.isIntersecting){e.target.classList.add('play');s.unpauseAnimations()}else s.pauseAnimations()}),{threshold:.3});
const base=topic;
topic=function(k){io.disconnect();base(k);if(!W[k])return;const $=i=>document.getElementById(i),L=W[k].split('\n');
['viz','lab','anim'].forEach(i=>$(i)?.remove());
$('th').classList.remove('rv');$('th').innerHTML=`<h2>📖 સૂત્રો અને સમજૂતી (${L.length})</h2>`+L.map((l,i)=>{const[n,f,x,p]=l.split(';');return `<div class="fc"><h3>${i+1}. ${n}</h3><p class="fm2">${f}</p><div class="sc"><svg viewBox="0 0 360 150" role="img" aria-label="${n}">${draw(p)}</svg></div><p>${x}</p><button>▶ ફરી જુઓ</button></div>`}).join('');
$('th').querySelectorAll('.fc').forEach(c=>{const s=c.querySelector('.sc');io.observe(s);c.querySelector('button').onclick=()=>{s.classList.remove('play');void s.offsetWidth;s.classList.add('play');s.querySelector('svg').setCurrentTime(0)}});
$('ex').innerHTML=`<h2>✍️ ઉકેલેલું ઉદાહરણ</h2>`+(EX[k]||EXG[k]||L[0].split(";").slice(0,3)).map((s,i)=>`<div class="box step" style="animation-delay:${i}s"><b>${i?'પગલું '+i:'પ્રશ્ન'}:</b> ${s}</div>`).join('');
$('pr').querySelector('h2').textContent='🎯 અભ્યાસ';
document.querySelector('.toc').innerHTML='<b>અનુક્રમ</b>'+[['th','📖 સૂત્રો'],['ex','✍️ ઉદાહરણ'],['pr','🎯 અભ્યાસ']].map(x=>`<a href="" data-go="${x[0]}">${x[1]}</a>`).join('');
document.querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.dataset.go).scrollIntoView()})};
window.GU=W;show()})();

;
(()=>{
const N='સંખ્યા પદ્ધતિ|લ.સા.અ. અને ગુ.સા.અ.|ગુણોત્તર અને પ્રમાણ|સરેરાશ|ટકાવારી|નફો, ખોટ અને વળતર|સમય, ઝડપ અને અંતર|સમય અને કાર્ય|બીજગણિત|સમાંતર શ્રેણી|ભૂમિતિ|ત્રિકોણમિતિ|ક્ષેત્રફળ અને ઘનફળ|સંભાવના અને આંકડાશાસ્ત્ર|એકમ, દળ અને ઘનતા|કાર્ય, પાવર અને ઊર્જા|ઘર્ષણ|વેગ અને સાપેક્ષ વેગ|ઉષ્મા અને તાપમાન|વિદ્યુત|ઉચ્ચાલન અને સાદાં યંત્રો|કોષ્ટક અને માહિતી|આલેખ અને પાઇ ચાર્ટ|સ્કેટર પ્લોટ અને વિતરણ|વેન આકૃતિ|માહિતીની પર્યાપ્તતા|માહિતી ગોઠવણી|બાઇનરી તર્ક|સિલોજિઝમ|ઘડિયાળ|કેલેન્ડર|ધારણાઓ|લોહીના સંબંધ|તર્ક કોયડા|વાચન સમજ|સામ્યતા|શ્રેણી પૂર્ણ કરો|સાંકેતિક ભાષા|ક્રમ અને ગોઠવણી'.split('|');
const R2=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
G[3]=()=>{const p=R2(2,9)*5,n=R2(2,20)*20;return num(T[4][1],`${n} ના ${p}% કેટલા?`,p*n/100,'n × p/100')};
G[4]=()=>{const c=R2(2,30)*20,p=R2(1,8)*5;return num(T[5][1],`મૂળ કિંમત ₹${c}, નફો ${p}%. વેચાણ કિંમત?`,c*(100+p)/100,'CP×(100+P)/100')};
G[5]=()=>{const s=R2(2,8)*18,t=R2(2,9)*2;return num(T[6][1],`${s} કિમી/કલાકે ${t} સેકન્ડમાં કેટલા મીટર?`,s*5/18*t,'ઝડપ×5/18×સમય')};
const map={};T.forEach((x,i)=>{map[x[1]]=N[i]});
for(let i=Q.length-1;i>=0;i--)if([4,5,6].some(k=>T[k][1]==Q[i][0]))Q.splice(i,1);else Q[i][0]=map[Q[i][0]]||Q[i][0];
G.forEach((f,i)=>G[i]=()=>{const x=f();return{...x,t:map[x.t]||x.t}});
T.forEach((x,i)=>x[1]=N[i]);
PARTS.splice(0,4,'મૂળ વિજ્ઞાન અને ગણિત (30)','માહિતી વિશ્લેષણ (30)','તાર્કિક ક્ષમતા (20)','માનસિક તર્ક (20)');
GU[4]=`ટકાવારી શોધવી;(ભાગ ÷ કુલ) × 100;ટકા એટલે દર સો એ. 60 માંથી 45 ગુણ = 75%.;s:45÷60,×100,75%
ટકાની અદલાબદલી;x% of y = y% of x;25 ના 16% ગણવા કરતાં 16 ના 25% સહેલા: જવાબ 4.;w:25 ના 16%,16 ના 25%
ટકા વધારો;(વધારો ÷ મૂળ) × 100;400 મુસાફરો વધીને 500 થાય: 100÷400 = 25% વધારો.;b:જૂના=400,નવા=500
ટકા ઘટાડો;(ઘટાડો ÷ મૂળ) × 100;500 થી ઘટીને 400: 100÷500 = 20% ઘટાડો.;b:જૂના=500,નવા=400
ક્રમિક ફેરફાર;a + b + ab/100;10% પછી 20% વધારો: 10+20+2 = 32%. ઘટાડા માટે ઋણ નિશાની મૂકો.;s:100,110,132
સમાન વધારો અને ઘટાડો;હંમેશાં x²/100 % ઘટાડો;20% વધારી 20% ઘટાડો તો ચોખ્ખો 4% ઘટાડો.;s:100,120,96
ભાવ વધે, ખર્ચ સરખો;વપરાશ ઘટાડો = r/(100+r) × 100;ભાવ 25% વધે તો વપરાશ 20% ઘટાડવો.;w:ભાવ +25%,વપરાશ −20%
A, B કરતાં r% વધુ;B ઓછો = r/(100+r) × 100;A = 125 અને B = 100 હોય તો B, A કરતાં 20% ઓછો.;b:A=125,B=100
વસ્તી વધારો;P(1 + r/100)ⁿ;8000 ની વસ્તી 10% ના દરે 2 વર્ષ પછી 9680.;s:8000,8800,9680
ભિન્નથી ટકા;1/n = 100/n %;આ કિંમતો મોઢે રાખો, ગણતરી ઝડપી થશે.;c:½=50%,¼=25%,⅕=20%,⅛=12.5%`;
GU[5]=`નફો;વે.કિં. − મૂ.કિં.;₹500 માં ખરીદી ₹600 માં વેચો તો ₹100 નફો.;b:ખરીદી=500,વેચાણ=600
ખોટ;મૂ.કિં. − વે.કિં.;₹500 ની વસ્તુ ₹450 માં વેચો તો ₹50 ખોટ.;b:ખરીદી=500,વેચાણ=450
નફાના ટકા;(નફો ÷ મૂ.કિં.) × 100;ટકા હંમેશાં મૂળ કિંમત પર ગણાય: 100÷500 = 20%.;s:100÷500,×100,20%
વેચાણ કિંમત;મૂ.કિં. × (100+નફો%)/100;₹400 પર 15% નફો: ₹460. ખોટ હોય તો બાદ કરો.;s:400,+15%,460
મૂળ કિંમત;વે.કિં. × 100/(100+નફો%);₹600 માં 20% નફો હોય તો મૂળ કિંમત ₹500.;s:600,×100÷120,500
વળતરના ટકા;(છાપેલી − વેચાણ) ÷ છાપેલી × 100;વળતર છાપેલી કિંમત પર: 800 થી 600 એટલે 25%.;b:છાપેલી=800,વેચાણ=600
વળતર પછી કિંમત;છા.કિં. × (100−D)/100;₹1000 પર 10% વળતર: ₹900 ચૂકવવા.;s:1000,−10%,900
બે ક્રમિક વળતર;a + b − ab/100;20% અને 10% મળીને 28% થાય, 30% નહીં.;s:1000,800,720
સમાન વે.કિં., નફો-ખોટ;ખોટ = x²/100 %;એક પર 10% નફો, બીજા પર 10% ખોટ: કુલ 1% ખોટ.;w:+10% નફો,−10% ખોટ
ખોટું વજન;ભૂલ ÷ (સાચું − ભૂલ) × 100;1 કિલોને બદલે 900 ગ્રામ આપે તો 11.11% નફો.;w:આપ્યું 900g,લીધા 1000g`;
GU[6]=`અંતર;ઝડપ × સમય;60 કિમી/કલાકે 2 કલાકમાં 120 કિમી.;t:60 × 2 = 120 કિમી
ઝડપ;અંતર ÷ સમય;300 કિમી 5 કલાકમાં કાપે તો 60 કિમી/કલાક.;t:300 ÷ 5 = 60
કિમી/કલાક થી મી/સે;× 5/18;72 કિમી/કલાક = 20 મી/સે.;s:72,×5÷18,20
મી/સે થી કિમી/કલાક;× 18/5;15 મી/સે = 54 કિમી/કલાક.;s:15,×18÷5,54
થાંભલો પસાર કરવો;સમય = ટ્રેનની લંબાઈ ÷ ઝડપ;150 મી ટ્રેન, 15 મી/સે: 10 સેકન્ડ.;t:150 ÷ 15 = 10 સે
પ્લેટફોર્મ પસાર કરવું;(ટ્રેન + પ્લેટફોર્મ) ÷ ઝડપ;200 મી ટ્રેન, 300 મી પ્લેટફોર્મ, 20 મી/સે: 25 સેકન્ડ.;t:500 ÷ 20 = 25 સે
સામસામે બે ટ્રેન;(L₁+L₂) ÷ (s₁+s₂);150 મી ની બે ટ્રેન, 20 અને 10 મી/સે: 10 સેકન્ડ.;w:20 મી/સે →,← 10 મી/સે
એક દિશામાં બે ટ્રેન;(L₁+L₂) ÷ (s₁−s₂);કુલ લંબાઈ 300 મી, ઝડપ તફાવત 10: 30 સેકન્ડ.;s:300,÷10,30 સે
સાપેક્ષ ઝડપ;સામસામે સરવાળો, એક દિશામાં બાદબાકી;60 અને 40 સામસામે 100, એક દિશામાં 20 કિમી/કલાક.;b:સામસામે=100,એક દિશા=20
સરેરાશ ઝડપ;2xy/(x+y);જતાં 40, આવતાં 60: સરેરાશ 48 કિમી/કલાક.;l:40,48,60
મોડું અને વહેલું;s₁s₂/(s₁−s₂) × સમય તફાવત;60 અને 40 ની ઝડપે 30 મિનિટનો ફેર: અંતર 60 કિમી.;s:2400÷20,×½,60 કિમી
પ્રવાહ સાથે અને સામે;b + s અને b − s;હોડી 12, પ્રવાહ 3: સાથે 15, સામે 9.;b:સાથે=15,સામે=9
હોડીની ઝડપ;(સાથે + સામે) ÷ 2;(15 + 9) ÷ 2 = 12 કિમી/કલાક.;l:9,12,15
મળ્યા પછીનો સમય;s₁ : s₂ = √t₂ : √t₁;મળ્યા પછી 4 અને 9 કલાક લે તો ઝડપ 3:2.;w:√9 = 3,√4 = 2`;
window.EXG={4:['8000 ની વસ્તી 10% પછી 20% વધે તો?','8000 × 1.1 = 8800','8800 × 1.2 = 10560'],5:['₹1000 પર 20% અને 10% વળતર પછી કિંમત?','20% પછી ₹800','10% પછી ₹720'],6:['200 મી ટ્રેન 72 કિમી/કલાકે 300 મી પ્લેટફોર્મ ક્યારે પસાર કરે?','72 × 5/18 = 20 મી/સે','(200+300) ÷ 20 = 25 સેકન્ડ']};
const coach=x=>`<rect x="${x}" y="170" width="180" height="75" rx="8" fill="#9d1c2b"/><path d="M${x} 222h180" stroke="#ffd400" stroke-width="7"/>`+[0,1,2,3].map(i=>`<rect x="${x+14+i*42}" y="182" width="28" height="26" rx="4" fill="#cdeeff"/>`).join('')+[35,145].map(d=>`<circle cx="${x+d}" cy="250" r="14" fill="#222" stroke="#bbb" stroke-width="3"/>`).join('');
const scene=`<svg class="scene" viewBox="0 0 800 300" role="img" aria-label="સ્ટેશન પર આવતી ટ્રેન અને લીલી ઝંડી બતાવતા સ્ટેશન માસ્ટર"><path d="M0 266H800" stroke="#ddd" stroke-width="5"/><g class="tr">${coach(20)}${coach(208)}<path d="M396 150h110q55 20 60 95H396Z" fill="#e8590c"/><rect x="420" y="168" width="60" height="30" rx="5" fill="#cdeeff"/><circle cx="556" cy="228" r="7" fill="#fff3a0"/><circle cx="430" cy="250" r="14" fill="#222"/><circle cx="525" cy="250" r="14" fill="#222"/><circle class="pf" cx="470" cy="135" r="14" fill="#fff"/></g><rect y="272" width="800" height="28" fill="#8a8178"/><path d="M745 272V110" stroke="#222" stroke-width="7"/><rect x="730" y="70" width="30" height="55" rx="8" fill="#111"/><circle cx="745" cy="85" r="9" fill="#ff3b30"/><circle class="go" cx="745" cy="110" r="9" fill="#2ee66b"/><g stroke="#111" stroke-width="3"><path d="M650 245l-10 45M666 245l10 45" stroke-width="9"/><rect x="636" y="195" width="44" height="55" rx="10" fill="#fff"/><circle cx="658" cy="178" r="17" fill="#e8b48a"/><path d="M638 170q20-30 40 0Z" fill="#14213d"/><g class="fl"><path d="M640 205l-35-20v-40" fill="none" stroke-width="6"/><path d="M605 145h-42l8 14-8 14h42Z" fill="#16a34a"/></g></g></svg>`;
const s0=show;show=function(){s0();const h=app.querySelector('.hero.home');if(h){h.innerHTML=`<div class="board">🚉 સ્ટેશન માસ્ટર જંકશન</div><h1>RRB સ્ટેશન માસ્ટર તૈયારી</h1><p>સૂત્રો, ઍનિમેશન અને પ્રેક્ટિસ — તમારી સફળતાની ટ્રેન અહીંથી ઊપડે છે</p><div class="cta"><a class="btn b1" href="#notes">📚 બધા વિષય</a><a class="btn b3" href="#practice">📂 વિષયવાર પ્રેક્ટિસ</a><a class="btn b2" href="mock.html">📝 મોક ટેસ્ટ</a></div>${scene}`}};
onhashchange=show;
show()})();

;
(()=>{
Object.assign(GU,{
7:`એક દિવસનું કામ;1/a;A 10 દિવસમાં કામ કરે તો રોજ 1/10 ભાગ.;s:10 દિવસ,રોજ 1/10
બે સાથે કામ કરે;ab/(a+b);10 અને 15 દિવસ વાળા સાથે 6 દિવસ.;b:A=10,B=15,સાથે=6
માણસ અને દિવસ;M₁D₁ = M₂D₂;12 માણસ 10 દિવસ, તો 8 માણસ 15 દિવસ.;w:12×10,8×15
ભરતી અને ખાલી કરતી નળી;xy/(y−x);6 કલાકમાં ભરે, 12 કલાકમાં ખાલી કરે: 12 કલાકમાં ભરાય.;l:0,6,12
મજૂરીની વહેંચણી;કામના પ્રમાણમાં;કામ 3:2 હોય તો ₹500 માંથી ₹300 અને ₹200.;b:A=300,B=200`,
8:`સરવાળાનો વર્ગ;(a+b)² = a²+2ab+b²;103² = 10000+600+9 = 10609.;s:10000,+600,+9,10609
તફાવતનો વર્ગ;(a−b)² = a²−2ab+b²;98² = 10000−400+4 = 9604.;s:10000,−400,+4,9604
વર્ગોનો તફાવત;a²−b² = (a+b)(a−b);53×47 = 2500−9 = 2491.;w:53×47,50²−3²
દ્વિઘાત સૂત્ર;x = (−b±√(b²−4ac))/2a;x²−5x+6=0 ના ઉકેલ 2 અને 3.;l:0,2,3
બીજનો સરવાળો અને ગુણાકાર;−b/a અને c/a;x²−5x+6 માં સરવાળો 5, ગુણાકાર 6.;w:2+3=5,2×3=6`,
9:`n મું પદ;a+(n−1)d;5, 8, 11 નું 10મું પદ 32.;s:5,8,11,32
પ્રથમ n પદનો સરવાળો;n/2 [2a+(n−1)d];5, 8, 11 ના 20 પદનો સરવાળો 670.;s:n=20,a=5,d=3,670
પહેલા અને છેલ્લા પદથી;n/2 (a+l);1 થી 100 નો સરવાળો 5050.;w:1+100,50 જોડી
સમાંતર મધ્યક;(a+c)/2;4 અને 10 ની વચ્ચે 7.;l:4,7,10
પદોની સંખ્યા;(l−a)/d + 1;5 થી 50 સુધી 5 ના ગુણક 10 છે.;l:5,25,50`,
10:`બહુકોણના ખૂણા;(n−2)×180°;ષટ્કોણના ખૂણાનો સરવાળો 720°.;c:120°,120°,120°,120°,120°,120°
બહિષ્કોણ;360°/n;નિયમિત ષટ્કોણનો બહિષ્કોણ 60°.;c:60°,60°,60°,60°,60°,60°
પાયથાગોરસ;કર્ણ² = પાયો² + લંબ²;3, 4, 5 કાટકોણ ત્રિકોણ.;b:3²=9,4²=16,5²=25
વિકર્ણની સંખ્યા;n(n−3)/2;ષટ્કોણને 9 વિકર્ણ.;s:n=6,6×3,÷2,9
વર્તુળનો પરિઘ;2πr;r = 7 હોય તો 44.;s:r=7,×2π,44`,
11:`સાઇન;લંબ ÷ કર્ણ;3, 4, 5 માં sinθ = 3/5.;b:લંબ=3,કર્ણ=5
કોસાઇન;પાયો ÷ કર્ણ;cosθ = 4/5.;b:પાયો=4,કર્ણ=5
ટેન્જેન્ટ;લંબ ÷ પાયો;tanθ = 3/4.;b:લંબ=3,પાયો=4
મૂળ નિત્યસમ;sin²θ + cos²θ = 1;9/25 + 16/25 = 1.;w:9/25+16/25,1
ઊંચાઈ;અંતર × tanθ;20 મી દૂર, ખૂણો 45°: ઊંચાઈ 20 મી.;s:20 મી,tan45=1,20 મી`,
12:`લંબચોરસ;લંબાઈ × પહોળાઈ;8 × 5 = 40.;n:5x8
ત્રિકોણ;½ × પાયો × ઊંચાઈ;પાયો 10, ઊંચાઈ 6: 30.;s:10×6,÷2,30
વર્તુળ;πr²;r = 7: ક્ષેત્રફળ 154.;s:r²=49,×22/7,154
નળાકારનું ઘનફળ;πr²h;r = 7, h = 10: 1540.;s:154,×10,1540
ગોળાનું ઘનફળ;(4/3)πr³;r = 3: 36π.;s:r³=27,×4/3,36π`,
13:`સંભાવના;અનુકૂળ ÷ કુલ;પાસામાં બેકી અંક: 3/6 = 1/2.;c:1,2,3,4,5,6
પૂરક ઘટના;1 − P(A);બે સિક્કામાં ઓછામાં ઓછો એક છાપ: 3/4.;w:કોઈ નહીં 1/4,બાકી 3/4
મધ્યક;સરવાળો ÷ સંખ્યા;3, 5, 10 નો મધ્યક 6.;b:a=3,b=5,c=10,મધ્યક=6
મધ્યસ્થ;ક્રમમાં ગોઠવી વચ્ચેનું;3, 5, 10 નો મધ્યસ્થ 5.;l:3,5,10
વિસ્તાર;મોટી − નાની;3, 5, 10 નો વિસ્તાર 7.;l:3,5,10`,
14:`ઘનતા;દળ ÷ કદ;270 g અને 30 cm³: 9 g/cm³.;s:270 g,÷30,9
દળ;ઘનતા × કદ;પાણી 2 m³: 2000 kg.;s:1000,×2,2000 kg
કદ;દળ ÷ ઘનતા;270 g ÷ 9 = 30 cm³.;s:270,÷9,30
એકમ રૂપાંતર;1 g/cm³ = 1000 kg/m³;પાણીની ઘનતા 1000 kg/m³.;w:1 g/cm³,1000 kg/m³
સાપેક્ષ ઘનતા;પદાર્થની ઘનતા ÷ પાણીની ઘનતા;તાંબાની સાપેક્ષ ઘનતા 8.9, એકમ નથી.;b:પાણી=1,તાંબું=8.9`,
15:`કાર્ય;બળ × સ્થાનાંતર;10 N થી 5 મી: 50 J.;t:10 × 5 = 50 J
પાવર;કાર્ય ÷ સમય;10000 J, 5 સેકન્ડ: 2000 W.;s:10000 J,÷5,2000 W
ગતિ ઊર્જા;½mv²;2 kg, 3 મી/સે: 9 J.;t:½ × 2 × 9 = 9 J
સ્થિતિ ઊર્જા;mgh;2 kg, 5 મી ઊંચે, g=10: 100 J.;s:2×10,×5,100 J
હોર્સ પાવર;1 HP = 746 W;2 HP મોટર = 1492 W.;w:1 HP,746 W`,
16:`ઘર્ષણ બળ;μ × N;μ = 0.3, N = 100: 30 N.;s:100 N,×0.3,30 N
લંબ પ્રતિક્રિયા;N = mg;10 kg, g=10: 100 N.;w:વજન 100,N 100
પ્રવેગ;(F − f) ÷ m;(50−30) ÷ 10 = 2 મી/સે².;s:50−30,÷10,2
વિશ્રામ કોણ;tanθ = μ;μ = 1 હોય તો θ = 45°.;l:0°,30°,45°
રોકાવાનું અંતર;v² ÷ (2μg);v = 20, μ = 0.5: 40 મી.;t:400 ÷ 10 = 40 મી`,
17:`પ્રથમ સમીકરણ;v = u + at;u=10, a=4, t=5: v=30.;t:10 + 20 = 30
બીજું સમીકરણ;s = ut + ½at²;50 + 50 = 100 મી.;t:s = 100 મી
ત્રીજું સમીકરણ;v² = u² + 2as;900 = 100 + 800.;w:30²,10²+800
એક દિશામાં સાપેક્ષ વેગ;v₁ − v₂;60 અને 40: 20 કિમી/કલાક.;b:A=60,B=40,સાપેક્ષ=20
સામસામે સાપેક્ષ વેગ;v₁ + v₂;60 અને 40: 100 કિમી/કલાક.;b:A=60,B=40,સાપેક્ષ=100`,
18:`સેલ્સિયસથી ફેરનહીટ;F = 9C/5 + 32;50°C = 122°F.;s:50°C,×9/5,+32,122°F
કેલ્વિન;K = C + 273;27°C = 300 K.;s:27,+273,300 K
ઉષ્મા;Q = mcΔT;1 kg પાણી 10° ગરમ કરવા 42000 J.;s:1 kg,×4200,×10,42000
ગુપ્ત ઉષ્મા;Q = mL;2 kg બરફ પીગળવા 668 kJ.;s:2 kg,×334,668 kJ
સમાન વાંચન;C = F;−40° પર બંને માપ સરખાં.;w:−40°C,−40°F`,
19:`ઓહ્મનો નિયમ;V = IR;2 A × 10 Ω = 20 V.;t:2 × 10 = 20 V
વિદ્યુત પાવર;P = VI;230 V × 2 A = 460 W.;s:230 V,×2 A,460 W
શ્રેણી જોડાણ;R₁ + R₂;4 અને 6 Ω: 10 Ω.;s:4 Ω,+6 Ω,10 Ω
સમાંતર જોડાણ;R₁R₂/(R₁+R₂);6 અને 3 Ω: 2 Ω.;b:R₁=6,R₂=3,કુલ=2
વીજ એકમ;વોટ × કલાક ÷ 1000;100 W, 150 કલાક: 15 યુનિટ.;s:100×150,÷1000,15`});
const ids=Array.from({length:16},(_,i)=>i+4),names=ids.map(k=>T[k][1]);
for(let i=G.length-1;i>=0;i--)if(ids.slice(3).some(k=>T[k][1]==G[i]().t))G.splice(i,1);
for(let i=Q.length-1;i>=0;i--)if(names.includes(Q[i][0]))Q.splice(i,1);
ids.forEach(k=>{const L=GU[k].split('\n').map(l=>l.split(';'));L.forEach((l,i)=>Q.push([T[k][1],`“${l[0]}” માટે સાચું સૂત્ર કયું?`,l[1],...[1,2,3].map(d=>L[(i+d)%L.length][1])]))});
show()})();

;
(()=>{
const D={
20:`યાંત્રિક લાભ;ભાર ÷ બળ;240 N ભાર, 60 N બળ: લાભ 4.;b:ભાર=240,બળ=60
ઉચ્ચાલનનો નિયમ;ભાર × ભારભુજા = બળ × બળભુજા;60×1 = 20×3.;w:60×1,20×3
વેગ ગુણોત્તર;બળનું અંતર ÷ ભારનું અંતર;5 મી દોરડું ખેંચતાં ભાર 1 મી ઊંચકાય: 5.;b:બળ=5,ભાર=1
કાર્યક્ષમતા;(યાંત્રિક લાભ ÷ વેગ ગુણોત્તર) × 100;4 ÷ 5 = 80%.;s:4÷5,×100,80%`,
21:`કુલ;બધી કિંમતોનો સરવાળો;200, 300, 400 નો કુલ 900.;b:2023=200,2024=300,2025=400
સરેરાશ;કુલ ÷ વર્ષની સંખ્યા;900 ÷ 3 = 300.;s:900,÷3,300
ટકાવાર હિસ્સો;(ભાગ ÷ કુલ) × 100;900 માં 300 એટલે 33.33%.;s:300÷900,×100,33.33%
કોષ્ટક વાંચન;પહેલાં શીર્ષક અને એકમ જુઓ;લાખ, હજાર કે કરોડ તે પહેલાં તપાસો.;s:શીર્ષક,એકમ,ગણતરી`,
22:`પાઇ ચાર્ટનો ખૂણો;(કિંમત ÷ કુલ) × 360°;કુલનો 25% ભાગ = 90°.;s:25%,×360,90°
ખૂણાથી કિંમત;(ખૂણો ÷ 360) × કુલ;₹72000 માં 50° = ₹10000.;s:50°,÷360,₹10000
વૃદ્ધિ દર;(નવું − જૂનું) ÷ જૂનું × 100;400 થી 500: 25%.;b:2024=400,2025=500
રેખા આલેખ;વધુ ઢાળ = ઝડપી ફેરફાર;સૌથી ઊભી રેખા સૌથી મોટો ફેરફાર બતાવે.;l:200,250,400`,
23:`ધન સહસંબંધ;x વધે તો y વધે;અભ્યાસ કલાક વધે તો ગુણ વધે.;b:1=20,2=40,3=60
ઋણ સહસંબંધ;x વધે તો y ઘટે;ઝડપ વધે તો મુસાફરીનો સમય ઘટે.;b:1=60,2=40,3=20
સામાન્ય વિતરણ;68 – 95 – 99.7 નિયમ;મધ્યકથી 1 SD માં લગભગ 68% માહિતી.;b:1SD=68,2SD=95,3SD=99.7
Z સ્કોર;(x − મધ્યક) ÷ SD;70, મધ્યક 60, SD 10: Z = 1.;s:70−60,÷10,1`,
24:`બે સમૂહ;A + B − બંને;70 + 50 − 30 = 90.;v:40,30,20
ફક્ત A;A − બંને;70 − 30 = 40.;w:A=70,બંને=30
એક પણ નહીં;કુલ − સંયોગ;100 − 90 = 10.;s:100,−90,10
ત્રણ સમૂહ;A+B+C − જોડીઓ + ત્રણેય;બે વાર ગણાયેલું બાદ કરો, ત્રણેય પાછું ઉમેરો.;c:A,B,C`,
25:`ફક્ત વિધાન I;I પૂરતું, II નહીં;દરેક વિધાન પહેલાં અલગ તપાસો.;s:I ✓,II ✗
બંને સાથે;એકલાં અપૂરતાં, ભેગાં પૂરતાં;x+y=10 અને x−y=2 સાથે x=6 આપે.;w:x+y=10,x−y=2
બંને અલગ અલગ;I પણ પૂરતું, II પણ;3n બેકી અથવા n+1 એકી, બંનેથી n બેકી.;w:I ✓,II ✓
ચોક્કસ ના;“ના” પણ જવાબ છે;નિશ્ચિત ના મળે તો માહિતી પૂરતી છે.;s:પ્રશ્ન,ચોક્કસ ના,પૂરતું`,
26:`સીધી હરોળ;ઉત્તર તરફ મોં તો ડાબે = તમારું ડાબે;પહેલાં નિશ્ચિત સ્થાન ભરો.;l:A,B,C,D,E
ગોળ ટેબલ, અંદર મોં;ડાબે = ઘડિયાળની દિશા;એક વ્યક્તિને સ્થિર રાખીને ગોઠવો.;c:A,B,C,D,E,F
ગોળ ટેબલ, બહાર મોં;જમણે = ઘડિયાળની દિશા;અંદર મોં કરતાં ઊલટું.;c:P,Q,R,S
સામસામે સ્થાન;n/2 સ્થાન દૂર;8 ની ગોળ ગોઠવણીમાં 4 સ્થાન છોડીને સામે.;s:8 જણ,÷2,4`,
27:`AND (અને);બંને સાચા તો જ સાચું;1 AND 0 = 0.;w:1 AND 0,= 0
OR (અથવા);એક સાચું તો પણ સાચું;1 OR 0 = 1.;w:1 OR 0,= 1
NOT (નહીં);સાચું ↔ ખોટું;NOT 1 = 0.;s:1,NOT,0
પ્રતિપરિવર્તન;p→q એટલે ¬q→¬p;વરસાદ તો ભીનું. ભીનું નથી તો વરસાદ નથી.;s:¬q,➜,¬p`,
28:`બધા + બધા;બધા A, C છે;બધા A B અને બધા B C હોય ત્યારે.;s:A,B,C
બધા + કોઈ નહીં;કોઈ A, C નથી;બધા A B અને કોઈ B C નથી.;w:A ⊂ B,B ≠ C
કેટલાક + બધા;કેટલાક A, C છે;કેટલાક A B અને બધા B C.;v:A,AC,C
બધા + કેટલાક;A અને C વિશે નિશ્ચિત તારણ નથી;વેન આકૃતિની બધી શક્યતા તપાસો.;c:A,B,C`,
29:`કાંટા વચ્ચેનો ખૂણો;|30H − 5.5M|;3:30 વાગ્યે 75°.;s:90,−165,75°
મિનિટ કાંટો;દર મિનિટે 6°;15 મિનિટમાં 90°.;c:12,3,6,9
કલાક કાંટો;દર મિનિટે 0.5°;60 મિનિટમાં 30°.;s:60,×0.5,30°
કાંટા ભેગા થવા;દર 720/11 મિનિટે;12 કલાકમાં 11 વાર ભેગા થાય.;s:12 કલાક,11 વાર`,
30:`વધારાના દિવસ;n ને 7 વડે ભાગતાં શેષ;100 દિવસમાં શેષ 2.;s:100,÷7,શેષ 2
લીપ વર્ષ;4 થી ભાગાય, સદી 400 થી;2000 લીપ વર્ષ, 1900 નહીં.;w:2000 ✓,1900 ✗
વર્ષના વિષમ દિવસ;સામાન્ય 1, લીપ 2;2026 સામાન્ય વર્ષ છે, 1 દિવસ ખસે.;b:સામાન્ય=1,લીપ=2
100 વર્ષ;5 વિષમ દિવસ;76 સામાન્ય અને 24 લીપ વર્ષ.;s:76+48,÷7,શેષ 5`,
31:`ધારણા;કહ્યા વગર માની લીધેલી વાત;“લાઇનમાં ઊભા રહો” માં લોકો સૂચના માનશે તે ધારણા.;s:વિધાન,છુપી વાત,ધારણા
નકાર કસોટી;ધારણા ઊંધી કરતાં વિધાન તૂટે;વિધાન નિરર્થક બને તો ધારણા સાચી.;s:ઊંધું કરો,વિધાન તૂટે
અતિશય શબ્દો;ફક્ત, બધા, ક્યારેય: સાવધાન;આવી ધારણા ઘણીવાર ખોટી હોય.;c:ફક્ત,બધા,હંમેશાં
વિધાનનું પુનરાવર્તન;તે ધારણા નથી;સીધી કહેલી વાત ધારણા ગણાતી નથી.;w:કહેલું,ધારેલું`,
32:`પિતાના ભાઈ;કાકા;પિતાની બહેન ફોઈ.;s:હું,પિતા,કાકા
માતાના ભાઈ;મામા;માતાની બહેન માસી.;s:હું,માતા,મામા
ભાઈનો દીકરો;ભત્રીજો;બહેનનો દીકરો ભાણેજ.;s:હું,ભાઈ,ભત્રીજો
વંશવૃક્ષ;પેઢી ઊભી, દંપતી આડું;પુરુષ +, સ્ત્રી − નિશાની મૂકો.;c:દાદા,પિતા,પુત્ર`,
33:`કોષ્ટક રીત;વ્યક્તિ × ગુણ ની જાળ;✓ અને ✗ ભરતા જાઓ.;n:3x4
નિશ્ચિત સંકેત;સીધી માહિતી પહેલાં;પછી જોડાયેલા સંકેત લો.;s:નિશ્ચિત,જોડાયેલ,બાકી
ધારીને તપાસો;વિરોધ આવે તો ધારણા ખોટી;સાચા-ખોટા કોયડામાં ઉપયોગી.;s:ધારો,તપાસો,નક્કી કરો
સાચું અને ખોટું;જૂઠાનું વિધાન ઊંધું લો;“હું જૂઠો છું” કોઈ કહી શકે નહીં.;w:સાચો,જૂઠો`,
34:`મુખ્ય વિચાર;પહેલો અને છેલ્લો ફકરો;આખા લખાણને આવરે તે શીર્ષક.;s:શરૂઆત,વિકાસ,નિષ્કર્ષ
પ્રશ્ન પહેલાં;મુખ્ય શબ્દ શોધો;પછી લખાણમાં તે ભાગ વાંચો.;s:પ્રશ્ન,શબ્દ,જવાબ
અનુમાન;લખાણ પરથી તાર્કિક તારણ;બહારની જાણકારી ઉમેરશો નહીં.;w:લખાણ,તારણ
લેખકનો સૂર;પ્રશંસા, ટીકા કે તટસ્થ;વિશેષણો પરથી સૂર ઓળખો.;c:પ્રશંસા,ટીકા,તટસ્થ`,
35:`વર્ગ સંબંધ;n : n²;4 : 16 :: 7 : 49.;w:4→16,7→49
ઘન સંબંધ;n : n³;3 : 27 :: 4 : 64.;w:3→27,4→64
સાધન અને કામ;વ્યક્તિ : સાધન;ડ્રાઇવર : એન્જિન :: ગાર્ડ : ઝંડી.;s:ગાર્ડ,ઝંડી
ભાગ અને આખું;ભાગ : સમૂહ;ડબ્બો : ટ્રેન :: પાનું : પુસ્તક.;s:ડબ્બો,ટ્રેન`,
36:`સમાંતર શ્રેણી;સરખો તફાવત;3, 7, 11, 15.;l:3,7,11,15
ગુણોત્તર શ્રેણી;સરખો ગુણક;2, 6, 18, 54.;l:2,6,18,54
બીજો તફાવત;તફાવતનો તફાવત તપાસો;2, 3, 5, 8, 12.;l:2,3,5,8,12
વર્ગ શ્રેણી;n² ± k;2, 5, 10, 17 = n²+1.;l:2,5,10,17`,
37:`અક્ષર ક્રમાંક;A=1 થી Z=26;EJOTY = 5, 10, 15, 20, 25.;l:E,J,O,T,Y
વિરુદ્ધ અક્ષર;ક્રમાંકનો સરવાળો 27;A↔Z, B↔Y.;w:A=1,Z=26
ખસેડવાનો કોડ;દરેક અક્ષર +k;RAIL ને +1 કરતાં SBJM.;s:RAIL,+1,SBJM
ઊલટો કોડ;અક્ષરો ઊંધા ક્રમે;TRAIN → NIART.;s:TRAIN,ઊલટું,NIART`,
38:`કુલ સંખ્યા;ડાબેથી + જમણેથી − 1;10 મો અને 15 મો: કુલ 24.;s:10+15,−1,24
બીજી બાજુથી ક્રમ;કુલ − ક્રમ + 1;40 માં ઉપરથી 8 મો, નીચેથી 33 મો.;s:40−8,+1,33
વચ્ચેના વ્યક્તિ;કુલ − (ડાબો + જમણો);ઓવરલેપ ન હોય ત્યારે: 30−(10+12)=8.;b:ડાબે=10,વચ્ચે=8,જમણે=12
સ્થાન અદલાબદલી;નવો ક્રમ બીજાના જૂના સ્થાને;સ્થાનના તફાવતથી કુલ શોધો.;w:A નું સ્થાન,B નું સ્થાન`};
Object.assign(GU,D);
const gen=[4,5,6].map(k=>T[k][1]);
for(let i=G.length-1;i>=0;i--)if(!gen.includes(G[i]().t))G.splice(i,1);
Q.length=0;
T.forEach((t,k)=>{const L=GU[k].split('\n').map(l=>l.split(';')),n=L.length;L.forEach((l,i)=>{const o=j=>[1,2,3].map(d=>L[(i+d)%n][j]);Q.push([t[1],`“${l[0]}” માટે સાચો નિયમ કયો?`,l[1],...o(1)]);Q.push([t[1],`“${l[1]}” શાના માટે છે? (${t[1]})`,l[0],...o(0)])})});
show()})();

;
(()=>{
const B='#228be6',O='#f59f00',G='#12b886',P='#e64980',I='var(--ink)',PI=Math.PI;
const cl=x=>Math.max(0,Math.min(1,x)),s=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},L=(a,b,t)=>a+(b-a)*t,N=n=>[...Array(n).keys()];
const poly=(p,c,o,x='')=>`<polygon points="${p.join(' ')}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="1" ${x}/>`;
// extruded prism: back face, lit side faces, then front face
const g=(p,c,o=.4)=>{if(o<=0)return poly(p,c,o);const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),z=Math.max(2,Math.min(12,.35*Math.min(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)))),up=([x,y])=>[x+z,y-z*.7],k=Math.min(1,o+.15);
return poly(p.map(up),c,o*.6)+p.map((q,i)=>{const r=p[(i+1)%p.length],f=[q,r,up(r),up(q)];return poly(f,c,k)+poly(f,i%2?'#000':'#fff',.22,'style="stroke:none"')}).join('')+poly(p,c,Math.min(1,o+.2))};
const R=(x,y,w,h,c,o)=>g([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c,o);
const T=(x,y,v,o=1,c=I,f=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="700" fill="${c}" opacity="${o}">${v}</text>`;
const l=(a,b,c,d,col=I,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="2" ${x}/>`;
const E=(x,y,rx,ry,c,o=.3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="1.5"/>`;
const C=(x,y,r,c,o=.3)=>{if(o<=0)return E(x,y,r,r,c,o);const z=Math.min(8,r*.3);
return r>30?E(x+z,y-z*.6,r,r,c,o*.7)+E(x,y,r,r,c,o):E(x+z,y+r,r,r*.3,'#000',.18)+E(x,y,r,r,c,Math.min(1,o+.3))+`<circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.3}" fill="#fff" opacity=".65" style="stroke:none"/>`},dash='stroke-dasharray="4"';
const rot=(p,[x,y],a)=>p.map(([u,v])=>[x+(u-x)*Math.cos(a)-(v-y)*Math.sin(a),y+(u-x)*Math.sin(a)+(v-y)*Math.cos(a)]);
const mix=(p,q,t)=>p.map(([x,y],i)=>[L(x,q[i][0],t),L(y,q[i][1],t)]);
const grid=(c,r,t)=>N(c*r).map(i=>i<t*c*r?R(180-c*12+i%c*24,30+(i/c|0)*24,22,22,(i/c|0)%2?G:B):'').join('');
// isometric unit cubes
const cube=(x,y,c)=>g([[x,y],[x+18,y-9],[x+36,y],[x+18,y+9]],c,.7)+g([[x,y],[x+18,y+9],[x+18,y+29],[x,y+20]],c,.45)+g([[x+36,y],[x+18,y+9],[x+18,y+29],[x+36,y+20]],c,.25);
const boxes=(a,b,h,t)=>N(a*b*h).filter(i=>i<t*a*b*h).map(i=>{const k=i/(a*b)|0,j=(i%(a*b))/a|0,q=i%a;return cube(150+q*18-j*18,70+q*9+j*9-k*20,[B,G,O,P][k])}).join('');
const cyl=(x,y,r,h,c,o)=>`<path d="M${x-r} ${y}v${-h}a${r} ${r/4} 0 0 1 ${2*r} 0v${h}a${r} ${r/4} 0 0 1 ${-2*r} 0" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="1.5"/>`;
const stair=(t,n)=>{const u=26,x=180-u*(n+1)/2,y=20,q=s(t,.45,.9);let o='';
for(let i=0;i<n;i++)for(let j=0;j<=i;j++)if(i<t*3*n)o+=R(x+j*u,y+i*u,u-2,u-2,B,.6);
for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++)if(t>.4)o+=R(x+j*u+(1-q)*60,y+i*u,u-2,u-2,O,.6*s(t,.4,.6));return o};
const sectors=t=>{const r=55,h=PI/16,w=2*r*Math.sin(h);return N(16).map(i=>{const q=s(t,.2,.8),up=i%2==0;let a=(i+.5)*2*h,to=up?-PI/2:PI/2;while(to-a>PI)to-=2*PI;while(a-to>PI)to+=2*PI;
const x=L(180,95+(i>>1)*w+(up?0:w/2),q),y=L(85,up?115:60,q),m=L(a,to,q),p=d=>`${x+r*Math.cos(m+d)} ${y+r*Math.sin(m+d)}`;
return `<path d="M${x} ${y}L${p(-h)}A${r} ${r} 0 0 1 ${p(h)}Z" fill="${up?B:O}" fill-opacity=".6" stroke="${I}" stroke-width=".7"/>`}).join('')};

// name, formula, draw(t), derivation steps
const D={
rect:['લંબચોરસ','A = લંબાઈ × પહોળાઈ',t=>grid(8,5,t),['1×1 ના ચોરસ ગોઠવો','દરેક હરોળમાં 8 ચોરસ, કુલ 5 હરોળ','કુલ = 8×5, એટલે A = l×b']],
sq:['ચોરસ','A = a², પરિમિતિ 4a',t=>grid(5,5,t),['દરેક બાજુ a એકમ','a હરોળ, દરેકમાં a ચોરસ','A = a×a = a²']],
para:['સમાંતરબાજુ ચતુષ્કોણ','A = પાયો × ઊંચાઈ',t=>{const q=s(t,.3,.8)*170;return g([[110,40],[280,40],[230,140],[110,140]],B)+g([[60,140],[110,40],[110,140]].map(([x,y])=>[x+q,y]),O,.6)+l(110,40,110,140,P,dash)+T(175,160,'પાયો b')+T(96,95,'h',1,P)},['ઊંચાઈ દોરી ત્રિકોણ કાપો','ત્રિકોણને બીજી બાજુ ખસેડો','લંબચોરસ બન્યો: A = b×h']],
tri:['ત્રિકોણ','A = ½ × b × h',t=>{const p=[[60,140],[220,140],[110,40]];return g(p,B,.55)+g(rot(p,[165,90],PI*s(t,.25,.75)),O,.45)+l(110,40,110,140,P,dash)+T(140,160,'b')+T(100,95,'h',1,P)},['ત્રિકોણની નકલ બનાવો','નકલને 180° ફેરવો','સમાંતરબાજુ = b×h, એક ત્રિકોણ = ½bh']],
trap:['સમલંબ ચતુષ્કોણ','A = ½ (a + b) × h',t=>{const p=[[30,140],[170,140],[130,50],[60,50]];return g(p,B,.55)+g(rot(p,[150,95],PI*s(t,.25,.75)),O,.45)+T(100,158,'a')+T(95,44,'b')+T(135,174,'કુલ પાયો = a+b',s(t,.75,.9))},['સમાંતર બાજુઓ a અને b','બીજો સમલંબ 180° ફેરવી જોડો','(a+b)×h નું અડધું']],
rhom:['સમબાજુ ચતુષ્કોણ','A = ½ × d₁ × d₂',t=>{const q=PI*s(t,.3,.85),m=[[180,30],[280,90],[180,150],[80,90]],c=[[80,30],[280,30],[280,150],[80,150]];return R(80,30,200,120,I,0)+g(m,B)+N(4).map(i=>{const a=m[(i+3)%4],b=m[i];return g(rot([a,c[i],b],[(a[0]+b[0])/2,(a[1]+b[1])/2],q),O,.45)}).join('')+T(180,170,'d₁')+T(68,94,'d₂')},['d₁×d₂ નો લંબચોરસ','4 ખૂણા અંદર ફેરવો','તે વિકર્ણવાળા આકારને બરાબર ઢાંકે: અડધું']],
circ:['વર્તુળનો પરિઘ','C = 2πr = πd',t=>{const q=s(t,.1,.85),r=40,x=60+2*PI*r*q,a=PI/2+2*PI*q;return l(20,130,340,130)+l(60,130,x,130,P,'style="stroke-width:5"')+C(x,90,r,B)+l(x,90,x+r*Math.cos(a),90+r*Math.sin(a),O)+N(3).map(i=>T(100+i*80,150,'d',q*2*PI*r>(i+1)*80?1:0)+l(140+i*80,122,140+i*80,138)).join('')+T(316,168,'+ 0.14d',s(t,.8,.9))},['પૈડાને એક આંટો ફેરવો','લાલ રેખા = પરિઘ','તે 3.14 વ્યાસ જેટલી: C = πd']],
carea:['વર્તુળનું ક્ષેત્રફળ','A = πr²',t=>sectors(t)+T(190,140,'લંબાઈ ≈ πr (અડધો પરિઘ)',s(t,.8,.9))+T(70,95,'r',s(t,.8,.9)),['વર્તુળના 16 ટુકડા કાપો','ઊંધા-ચત્તા ગોઠવો','≈ લંબચોરસ πr × r = πr²']],
sector:['વૃત્તાંશ અને ચાપ','A = θ/360 × πr², ચાપ = θ/360 × 2πr',t=>{const a=Math.max(.01,s(t,.1,.9)*1.999*PI),x=180+70*Math.cos(a-PI/2),y=90+70*Math.sin(a-PI/2);return C(180,90,70,I,0)+`<path d="M180 90V20A70 70 0 ${a>PI?1:0} 1 ${x} ${y}Z" fill="${O}" fill-opacity=".5" stroke="${P}" stroke-width="3"/>`+T(300,90,'θ = '+Math.round(a*180/PI)+'°')},['આખું વર્તુળ = 360°','θ° એટલે θ/360 ભાગ','ક્ષેત્રફળ અને ચાપ બંને એ જ ભાગ']],
cuboid:['ઘનાભનું ઘનફળ','V = l × b × h',t=>boxes(4,3,3,t),['એક હરોળ: l ઘન','એક થર: l×b ઘન','h થર: V = lbh (ઘન માટે a³)']],
net:['ઘનાભનું પૃષ્ઠફળ','2(lb + bh + hl), ઘન: 6a²',t=>[[120,70,90,50,'lb',B],[120,30,90,40,'lh',G],[120,120,90,40,'lh',G],[80,70,40,50,'bh',O],[210,70,40,50,'bh',O],[250,70,90,50,'lb',B]].map(([x,y,w,h,n,c],i)=>{const q=s(t,i*.13,i*.13+.2);return q?R(x,y,w,h,c,.5*q)+T(x+w/2,y+h/2+4,n,q):''}).join(''),['ખોખું ખોલીને સપાટ કરો','6 લંબચોરસ, 3 સરખી જોડી','સરવાળો = 2(lb+bh+hl)']],
cylv:['નળાકારનું ઘનફળ','V = πr²h',t=>N(10).filter(i=>i<t*12).map(i=>cyl(180,150-i*11,60,11,i%2?B:G,.5)).join('')+T(270,100,'h')+T(180,175,'પાયો = πr²'),['પાયો વર્તુળ: πr²','પાતળી તકતીઓ એક પર એક મૂકો','પાયાનું ક્ષેત્રફળ × ઊંચાઈ']],
cyls:['નળાકારનું પૃષ્ઠફળ','વક્ર 2πrh, કુલ 2πr(r+h)',t=>{const q=s(t,.2,.7),w=188*q;return cyl(60,140,30,90,B,.35)+(q?R(130,50,w,90,O,.5):'')+T(130+w/2,160,'2πr',q)+T(340,100,'h',q)+(t>.75?C(224,22,22,G,.5)+C(224,165,12,G,.5):'')},['લેબલ ઊભું કાપો','ખોલતાં 2πr × h નો લંબચોરસ','બે ઢાંકણ 2πr² ઉમેરો']],
conev:['શંકુનું ઘનફળ','V = ⅓ πr²h',t=>{const f=N(3).reduce((a,i)=>a+s(t,i*.3,i*.3+.22),0)/3,k=cl(t/.3%1*1.4);return R(220,140-100*f,90,100*f,B,.6)+cyl(265,140,45,100,I,0)+g([[50,50],[140,50],[95,150]],I,0)+(t<.9?g([[95-45*(1-k),50+100*k],[95+45*(1-k),50+100*k],[95,150]],B,.6):'')+T(180,95,'➜',1,P,26)+T(265,162,Math.round(f*3)+'/3 ભરાયું')},['સરખા પાયા અને ઊંચાઈવાળા શંકુ, નળાકાર','શંકુથી 3 વાર પાણી રેડો (પ્રયોગ)','3 શંકુ = 1 નળાકાર: V = ⅓πr²h']],
cones:['શંકુનું પૃષ્ઠફળ','વક્ર πrl, કુલ πr(l+r), l² = r²+h²',t=>{const a=Math.max(.01,s(t,.2,.8)*.7*PI),p=d=>`${250+100*Math.sin(d)} ${40+100*Math.cos(d)}`;return g([[35,140],[105,140],[70,46]],B)+E(70,140,35,9,B)+T(100,90,'l')+`<path d="M250 40L${p(-a/2)}A100 100 0 0 0 ${p(a/2)}Z" fill="${O}" fill-opacity=".5" stroke="${O}"/>`+T(250,165,'ચાપ = 2πr',s(t,.7,.85))},['ત્રાંસી ઊંચાઈ l પર કાપો','ખોલતાં l ત્રિજ્યાનો વૃત્તાંશ','A = ½ × ચાપ × l = πrl']],
sphv:['ગોળાનું ઘનફળ','V = 4/3 πr³ (અર્ધગોળો ⅔πr³)',t=>{const r=70,y=r*(.05+.9*(.5-.5*Math.cos(t*2*PI))),a=Math.sqrt(r*r-y*y),Y=140-y;return `<path d="M20 140A70 70 0 0 1 160 140Z" fill="${B}" fill-opacity=".25" stroke="${B}"/>`+R(200,70,140,70,I,0)+g([[200,70],[340,70],[270,140]],O,.25)+E(90,Y,a,a/5,P,.7)+`<path fill-rule="evenodd" fill="${P}" fill-opacity=".7" d="M200 ${Y}a70 14 0 1 0 140 0a70 14 0 1 0-140 0M${270-y} ${Y}a${y} ${y/5} 0 1 0 ${2*y} 0a${y} ${y/5} 0 1 0 ${-2*y} 0"/>`+T(90,165,'π(r²−y²)')+T(270,165,'πr² − πy²')},['અર્ધગોળો અને (નળાકાર − શંકુ) સરખાવો','દરેક ઊંચાઈએ કાપનું ક્ષેત્રફળ સરખું','અર્ધગોળો = πr³ − ⅓πr³ = ⅔πr³, બમણું = 4/3πr³']],
sphs:['ગોળાનું પૃષ્ઠફળ','4πr² (અર્ધગોળો: વક્ર 2πr², કુલ 3πr²)',t=>{const i=Math.min(5,t*6|0),y=30+i*20,w=v=>Math.sqrt(Math.max(0,3600-(v-90)**2));return C(90,90,60,B)+R(210,30,120,120,I,0)+g([[90-w(y),y],[90+w(y),y],[90+w(y+20),y+20],[90-w(y+20),y+20]],P,.8)+R(210,y,120,20,P,.8)+T(270,170,'2πr × 2r')},['ગોળાને ઘેરતો નળાકાર લો','સરખી ઊંચાઈના પટ્ટાનું ક્ષેત્રફળ સરખું (આર્કિમિડીઝ)','ગોળો = 2πr × 2r = 4πr²']],
nsum:['1 + 2 + … + n','n(n+1)/2',t=>stair(t,5),['1,2,3,4,5 ની સીડી','બીજી સીડી ઊંધી જોડો','n×(n+1) નું અડધું']],
even:['2 + 4 + … + 2n','n(n+1)',t=>stair(t,5),['હરોળ 1 થી 5 = વાદળી સીડી','બે સીડી = 2,4,6,8,10 નો સરવાળો','લંબચોરસ n × (n+1)']],
odd:['1 + 3 + 5 + …','n²',t=>N(36).map(i=>{const x=i%6,y=i/6|0,k=Math.max(x,y);return k<t*7?R(108+x*24,20+y*24,22,22,[B,O,G,P][k%4],.6):''}).join(''),['1 ચોરસથી શરૂ કરો','દરેક L પડ = આગલી એકી સંખ્યા','n પડ પછી n×n ચોરસ']],
ap:['સમાંતર શ્રેણીનો સરવાળો','n/2 (પહેલું + છેલ્લું)',t=>N(5).map(i=>{const h=20+i*18,x=75+i*44;return R(x,155-h,36,h,B,.6)+R(x,155-h-(140-h)*1,36,140-h,O,.6*s(t,.3+i*.08,.5+i*.08))}).join('')+T(180,172,'દરેક સ્તંભ = a + l',s(t,.8,.9)),['પદોને સ્તંભ તરીકે દોરો','ઊંધા ક્રમની નકલ ઉપર મૂકો','2S = n(a+l)']],
avg:['સરેરાશ','સરવાળો ÷ સંખ્યા',t=>[40,70,130].map((v,i)=>R(90+i*65,160-L(v,80,s(t,.3,.8)),50,L(v,80,s(t,.3,.8)),[B,G,O][i],.6)+T(115+i*65,175,Math.round(L(v,80,s(t,.3,.8))/4))).join('')+l(80,80,290,80,P,dash),['અસમાન કિંમતો','ઊંચામાંથી લઈ નીચામાં ઉમેરો','બધા સરખા = સરેરાશ']],
sum2:['(a + b)²','a² + 2ab + b²',t=>{const q=s(t,.2,.7)*14;return R(100,10,100,100,B)+R(200+q,10,60,100,O)+R(100,110+q,100,60,O)+R(200+q,110+q,60,60,P)+T(150,65,'a²')+T(230+q,65,'ab')+T(150,145+q,'ab')+T(230+q,145+q,'b²')},['(a+b) બાજુનો ચોરસ','ચાર ભાગમાં કાપો','a² + ab + ab + b²']],
dif2:['(a − b)²','a² − 2ab + b²',t=>R(100,10,160,160,B,.3)+R(210,10,50,160,P,.5*s(t,.15,.35))+R(100,120,160,50,O,.5*s(t,.4,.6))+R(210,120,50,50,G,.8*s(t,.65,.8))+T(155,70,'(a−b)²'),['a² માંથી ab પટ્ટી બાદ કરો','બીજી ab પટ્ટી બાદ કરો','b² બે વાર ગયો, એક વાર પાછો ઉમેરો']],
sqd:['a² − b²','(a + b)(a − b)',t=>{const q=s(t,.3,.8),p=[[40,20],[130,20],[130,70],[40,70]],z=rot(p,[85,45],q*PI/2).map(([x,y])=>[x+q*120,y+q*70]);return R(40,70,140,90,B)+g(z,O,.55)+R(130,20,50,50,P,.5*(1-q))+T(155,50,'b²',1-q)+T(140,176,'a + b',s(t,.8,.9))},['a² માંથી b² કાપો','ઉપરનો ટુકડો ફેરવી બાજુમાં જોડો','લંબચોરસ (a+b) × (a−b)']],
pyth:['પાયથાગોરસ','c² = a² + b²',t=>{const q=s(t,.3,.8);return R(100,10,160,160,I,0)+[[[0,0],[60,0],[0,100],100,0],[[60,0],[160,0],[160,60],-60,100],[[160,60],[160,160],[100,160],0,-60],[[100,160],[0,160],[0,100],0,0]].map(([a,b,c,x,y])=>g([a,b,c].map(([u,v])=>[100+u+x*q,10+v+y*q]),B,.6)).join('')+T(180,95,'c²',1-s(t,.2,.35))+T(150,65,'b²',s(t,.8,.9))+T(230,145,'a²',s(t,.8,.9))},['4 સરખા કાટકોણ ત્રિકોણ, વચ્ચે c²','ત્રિકોણ ફક્ત ખસેડો','ખાલી જગ્યા હવે a² + b²']],
poly:['બહુકોણના ખૂણા','(n − 2) × 180°',t=>{const n=4+Math.min(4,t*5|0),p=N(n).map(i=>[180+75*Math.cos(i*2*PI/n-PI/2),82+75*Math.sin(i*2*PI/n-PI/2)]);return N(n-2).map(i=>g([p[0],p[i+1],p[i+2]],[B,O,G,P][i%4])).join('')+T(180,176,`n=${n}: ${n-2} × 180° = ${(n-2)*180}°`)},['એક શિરોબિંદુથી વિકર્ણ દોરો','n−2 ત્રિકોણ બને','દરેકના ખૂણા 180°']],
succ:['ક્રમિક ટકા વધારો','a + b + ab/100',t=>R(100,50,110,110,B)+R(210,50,44*s(t,.1,.35),110,O,.6)+R(100,50-33*s(t,.4,.65),110,33*s(t,.4,.65),G,.6)+R(210,17,44,33,P,.8*s(t,.7,.85))+T(155,110,'100')+T(232,110,'a',s(t,.1,.35))+T(155,38,'b',s(t,.4,.65))+T(232,38,'ab/100',s(t,.7,.85),I,11),['મૂળ 100% × 100%','એક બાજુ a%, બીજી b% વધારો','ખૂણાનો ટુકડો ab/100 પણ ગણો']],
sut:['ગતિનું બીજું સમીકરણ','s = ut + ½at²',t=>{const q=s(t,.05,.4),p=s(t,.5,.85);return l(70,20,70,150)+l(70,150,320,150)+R(70,110,220*q,40,B,.5)+g([[70,110],[70+220*p,110],[70+220*p,110-70*p]],O,.5)+T(180,135,'ut',q)+T(235,95,'½at²',p)+T(55,114,'u')+T(195,170,'સમય t')},['વેગ-સમય આલેખનું ક્ષેત્રફળ = અંતર','લંબચોરસ = u×t','ત્રિકોણ = ½ × t × at']]};

const run=new Map(),io=new IntersectionObserver(es=>es.forEach(e=>{const c=run.get(e.target);if(c)c.see=e.isIntersecting}),{threshold:.3});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let last=0;requestAnimationFrame(function f(now){const d=Math.min(.1,(now-last)/1000);last=now;run.forEach(c=>{if(c.see&&c.on){c.t=(c.t+d/7)%1.3;c.show()}});requestAnimationFrame(f)});
function mount(card,key,no){const [n,f,draw,st]=D[key];
card.innerHTML=`<h3>${no}. ${n}</h3><p class="fm2">${f}</p><div class="dv"><svg viewBox="0 0 360 180" role="img" aria-label="${n}"></svg></div><p class="ctl"><button></button><input type="range" min="0" max="100" aria-label="${n}"></p><ol>${st.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const svg=card.querySelector('svg'),b=card.querySelector('button'),r=card.querySelector('input'),li=card.querySelectorAll('li');
const c={t:still?1:0,on:!still,show(){const t=Math.min(1,c.t);svg.innerHTML=draw(t);r.value=t*100;li.forEach((x,i)=>x.className=i==Math.min(2,t*3|0)?'now':'');b.textContent=c.on?'⏸ રોકો':'▶ ચલાવો'}};
b.onclick=()=>{c.on=!c.on;c.show()};r.oninput=()=>{c.t=r.value/100;c.on=false;c.show()};c.show();run.set(card,c);io.observe(card)}

const MAP={0:{0:'nsum',1:'even',2:'odd'},3:{0:'avg'},4:{4:'succ'},8:{0:'sum2',1:'dif2',2:'sqd'},9:{1:'ap'},10:{0:'poly',2:'pyth',4:'circ'},17:{1:'sut'}};
// bar model: "label:value=text,…/…"
const bar=spec=>t=>{const rows=spec.split(/\/(?=[^\/=,]*:)/).map(r=>{const[n,v]=r.split(':');return[n,v.split(',').map(x=>x.split('='))]}),m=Math.max(...rows.map(r=>r[1].reduce((a,x)=>a+ +x[0],0))),n=rows.length;
return rows.map(([name,segs],i)=>{const q=s(t,i*.8/n,(i+1)*.8/n),y=(180-n*48)/2+i*48+6;let x=80;return T(40,y+22,name,q?1:0,I,11)+segs.map(([v,txt],j)=>{const w=v/m*270,o=q?R(x,y,w*q,32,[B,O,G,P][j%4],.5)+T(x+w/2,y+21,txt||'',s(q,.7,1),I,11):'';x+=w;return o}).join('')}).join('')};
// moving objects: "width,from,to,label/…"
const move=spec=>t=>l(10,165,350,165)+spec.split(/\/(?=\d+,)/).map((o,i)=>{const[w,a,b,n]=o.split(','),x=L(+a,+b,s(t,.05,.95));return R(x,20+i*52,+w,30,[B,O,G][i],.6)+T(x+w/2,40+i*52,n,1,I,11)}).join('');
const trig=h=>t=>{const c=k=>h.includes(k)?P:I,w=k=>h.includes(k)?`style="stroke-width:${2+5*s(t,.2,.6)}"`:'';return l(70,150,290,150,c('B'),w('B'))+l(290,150,290,30,c('P'),w('P'))+l(70,150,290,30,c('H'),w('H'))+T(180,170,'પાયો 4',1,c('B'))+T(322,95,'લંબ 3',1,c('P'))+T(160,75,'કર્ણ 5',1,c('H'))+T(112,143,'θ')};
const M={b:bar,m:move,g:trig};
`4.0|b|કુલ:60=60/ગુણ:45=45,15=/%:75=75%,25=|60 ભાગને 100 માનો|ભાગ/કુલ = 45/60 = ¾|×100 = 75%
4.1|b|25 ના 16%:4=4,21=/16 ના 25%:4=4,12=|x% of y = x×y/100|y% of x = y×x/100|x×y = y×x, તેથી સરખા
4.2|b|જૂના:400=400/નવા:400=400,100=+100|વધારો = 500−400|100 ને મૂળ 400 સાથે સરખાવો|100/400×100 = 25%
4.3|b|જૂના:500=500/નવા:400=400,100=−100|ઘટાડો = 500−400|મૂળ હવે 500 છે|100/500×100 = 20%
4.5|b|મૂળ:100=100/+20%:100=100,20=+20/−20%:96=96,24=−24|100 → 120|120 ના 20% = 24|96: ઘટાડો 20²/100 = 4%
4.6|b|ભાવ:100=100,25=+25/વપરાશ:100=80,25=−20|ખર્ચ = ભાવ×વપરાશ|(100+r) × નવો = 100×100|ઘટાડો = r/(100+r)×100
4.7|b|B:100=100/A:100=100,25=+25|A = 100+r = 125|B, A થી r ઓછો|r/(100+r) = 25/125 = 20%
4.8|b|P:8000=8000/1 વર્ષ:8000=8000,800=+800/2 વર્ષ:8800=8800,880=+880|P(1+r/100)|ફરી ×(1+r/100)|n વાર: P(1+r/100)ⁿ
4.9|b|1:100=100%/½:50=50%,50=/¼:25=25%,75=|આખું = 100%|n સરખા ભાગ કરો|એક ભાગ = 100/n %
5.0|b|મૂ.કિં.:500=500/વે.કિં.:500=500,100=નફો|500 માં ખરીદ્યું|600 માં વેચ્યું|વધારાનો ભાગ = વે.કિં.−મૂ.કિં.
5.1|b|મૂ.કિં.:500=500/વે.કિં.:450=450,50=ખોટ|500 માં ખરીદ્યું|450 માં વેચ્યું|ઘટતો ભાગ = મૂ.કિં.−વે.કિં.
5.2|b|મૂ.કિં.:500=100%/નફો:100=20%,400=|નફો = 100|મૂ.કિં. ને 100% ગણો|100/500×100 = 20%
5.3|b|મૂ.કિં.:400=100%/વે.કિં.:400=100%,60=+15%|નફો = મૂ.×P/100|વે. = મૂ.+નફો|= મૂ.(100+P)/100
5.4|b|વે.કિં.:500=100%,100=20%/મૂ.કિં.:500=?|વે. = મૂ.(100+P)/100|બંને બાજુ ×100/(100+P)|મૂ. = 600×100/120 = 500
5.5|b|છાપેલી:800=800/વેચાણ:600=600,200=વળતર|વળતર = 200|છાપેલી કિંમત પર ગણો|200/800 = 25%
5.6|b|છાપેલી:1000=100%/ચૂકવો:900=90%,100=10%|વળતર = છા.×D/100|કિંમત = છા.−વળતર|= છા.(100−D)/100
5.7|b|છાપેલી:1000=1000/−20%:800=800,200=200/−10%:720=720,80=80,200=|1000 → 800|800 ના 10% = 80|કુલ 28% = a+b−ab/100
5.8|b|વેચાણ 1:100=100,10=+10/વેચાણ 2:90=90,20=−10|મૂ.કિં. = SP/1.1 અને SP/0.9|કુલ ખરીદી > કુલ વેચાણ|ખોટ = x²/100 %
5.9|b|દાવો:1000=1000 g/આપ્યું:900=900 g,100=ભૂલ|900 g ની પડતર લે|1000 g ના પૈસા લે|નફો = 100/900 = 11.11%
6.0|m|60,20,280,60 કિમી/ક|અંતર દર કલાકે 60|2 કલાક: 60+60|d = s × t
6.1|m|60,20,280,કાર|d = s × t|બંને બાજુ t વડે ભાગો|s = d/t
6.2|m|60,20,280,72 કિમી/ક|1 કિમી = 1000 મી|1 કલાક = 3600 સે|1000/3600 = 5/18
6.3|m|60,20,280,20 મી/સે|1 મી/સે = 3600 મી/કલાક|= 3.6 કિમી/કલાક|3.6 = 18/5
6.4|m|100,30,250,ટ્રેન L/8,250,250,|એન્જિન થાંભલે પહોંચે|છેલ્લો ડબ્બો પસાર થાય|અંતર = L, t = L/s
6.5|m|80,20,260,ટ્રેન L₁/160,100,100,પ્લેટફોર્મ L₂|એન્જિન પ્લેટફોર્મ પર પ્રવેશે|આખી ટ્રેન બહાર નીકળે|t = (L₁+L₂)/s
6.6|m|90,10,210,L₁ →/90,260,60,← L₂|બંને નજીક આવે: s₁+s₂|કાપવાનું અંતર L₁+L₂|t = (L₁+L₂)/(s₁+s₂)
6.7|m|90,10,250,ઝડપી s₁/90,100,200,ધીમી s₂|અંતર ઘટે s₁−s₂ દરે|કાપવાનું L₁+L₂|t = (L₁+L₂)/(s₁−s₂)
6.8|m|60,20,280,A 60/60,280,120,B 40|સામસામે 1 કલાકમાં 60+40|એક દિશામાં તફાવત 60−40|દિશા પ્રમાણે + કે −
6.9|b|જતાં:3=d/x સમય/આવતાં:2=d/y સમય/કુલ:3=d/x,2=d/y|કુલ અંતર = 2d|કુલ સમય = d/x + d/y|2d ÷ કુલ સમય = 2xy/(x+y)
6.10|m|50,10,300,ઝડપી s₁/50,10,220,ધીમી s₂|d/s₂ − d/s₁ = T|d(s₁−s₂)/(s₁s₂) = T|d = s₁s₂T/(s₁−s₂)
6.11|m|60,20,290,સાથે b+s/60,290,160,સામે b−s/340,10,10,પ્રવાહ s →|પ્રવાહ સાથે: ઝડપ ઉમેરાય|સામે: પ્રવાહ રોકે|b+s અને b−s
6.12|b|સાથે:12=b,3=s/સામે:9=b−s|D = b+s, U = b−s|D+U = 2b|b = (D+U)/2
6.13|m|40,10,310,s₁ →/40,310,10,← s₂|t સમય પછી મળે|s₂t = s₁t₁ અને s₁t = s₂t₂|ભાગતાં s₁/s₂ = √(t₂/t₁)
7.0|b|કામ:10=આખું કામ = 1/1 દિવસ:1=1/a,9=|a દિવસમાં 1 કામ|રોજ સરખું કામ|રોજ = 1/a
7.1|b|A:3=1/10,27=/B:2=1/15,28=/સાથે:3=A,2=B,25=|રોજ 1/a + 1/b|= (a+b)/ab|દિવસ = ઊલટું: ab/(a+b)
7.2|b|12×10:120=120 માણસ-દિવસ/8×15:120=120 માણસ-દિવસ|કામ = માણસ × દિવસ|કામ બદલાતું નથી|M₁D₁ = M₂D₂
7.3|b|ભરે:2=1/x/ખાલી:1=1/y/ચોખ્ખું:1=1/x−1/y,1=|કલાકે ભરાય 1/x|ખાલી થાય 1/y|સમય = xy/(y−x)
7.4|b|કામ:3=A 3 ભાગ,2=B 2 ભાગ/પૈસા:3=₹300,2=₹200|કુલ 5 ભાગ|1 ભાગ = ₹100|પૈસા ∝ કામ
11.0|g|PH|θ સામેની બાજુ = લંબ|સૌથી લાંબી = કર્ણ|sin θ = 3/5
11.1|g|BH|θ પાસેની બાજુ = પાયો|કર્ણ સાથે સરખાવો|cos θ = 4/5
11.2|g|PB|લંબ અને પાયો લો|tan θ = sin θ / cos θ|= 3/4
11.3|g|PBH|P² + B² = H²|બંને બાજુ H² વડે ભાગો|sin²θ + cos²θ = 1
11.4|g|PB|પાયો = અંતર, લંબ = ઊંચાઈ|tan θ = ઊંચાઈ/અંતર|ઊંચાઈ = અંતર × tan θ`.split('\n').forEach(row=>{const[id,m,spec,...st]=row.split('|'),[k,i]=id.split('.'),[n,f]=GU[k].split('\n')[i].split(';');D[id]=[n,f,M[m](spec),st];(MAP[k]=MAP[k]||{})[i]=id});
// formula-specific derivations: statistics, physics, levers, clocks
{const ar=(a,b,c,d,col,n='',o=1)=>{const q=Math.atan2(d-b,c-a),h=z=>`${c-9*Math.cos(q+z)},${d-9*Math.sin(q+z)}`;return `<g opacity="${o}">${l(a,b,c,d,col)}<polygon points="${c},${d} ${h(.45)} ${h(-.45)}" fill="${col}"/>${T((a+c)/2,(b+d)/2-7,n,1,col,12)}</g>`};
const say=(v,o=1,y=172,c=I)=>T(180,y,v,o,c,14);
const dots=(t,n,k)=>N(n).map(i=>C(50+i*(260/(n-1)),80,15,i<k&&t>.45?O:B,i<t*2*n?.7:0)).join('')+say(k+' અનુકૂળ / '+n+' કુલ = '+k+'/'+n,s(t,.7,1));
const dense=(f)=>t=>{const q=s(t,.1,.7);return R(120,35,110,110,B,.15)+N(Math.round(36*q)).map(i=>C(132+i%6*17,133-(i/6|0)*17,6,O,.8)).join('')+T(75,95,'કદ V',1,B)+T(285,95,'દળ m',q,O)+say(f,s(t,.7,1))};
const block=(x,y=100)=>R(x,y,60,40,B,.6)+l(20,140,340,140);
const thermo=(x,q,n,v)=>R(x,30,16,110,I,.08)+R(x,140-100*q,16,100*q,P,.8)+C(x+8,148,13,P,.9)+T(x+8,22,n,1,I,12)+T(x+50,143-100*q,v,1,I,12);
const clock=(h,m,t,msg)=>{const hand=(a,r,c)=>l(180,80,180+r*Math.sin(a),80-r*Math.cos(a),c);return C(180,80,68,B,.12)+N(12).map(i=>T(180+56*Math.sin(i*PI/6),84-56*Math.cos(i*PI/6),i||12,1,I,10)).join('')+hand(h*PI/180,34,P)+hand(m*PI/180,48,O)+say(msg,s(t,.5,.9))};
const circuit=(t,parts,msg)=>`<rect x="50" y="35" width="260" height="100" fill="none" stroke="${I}" stroke-width="2"/>`+parts+N(8).map(i=>C(50+((i/8+t)%1)*260,135,4,O,1)).join('')+say(msg,s(t,.5,.9));
const res=(x,y,n)=>R(x,y-11,54,22,G,.8)+T(x+27,y+5,n,1,I,12);
const lever=(t,a,b,m,n,msg)=>{const q=(1-s(t,.2,.7))*.22,P0=[180,110],p=rot([[180-a,110],[180+b,110]],P0,-q);return g([[180,112],[165,145],[195,145]],I,.3)+l(...p[0],...p[1])+R(p[0][0]-17,p[0][1]-34,34,34,O,.7)+T(p[0][0],p[0][1]-13,m)+ar(p[1][0],p[1][1]-50,p[1][0],p[1][1]-3,P,n)+T(180-a/2,132,'ભારભુજા',1,I,11)+T(180+b/2,132,'બળભુજા',1,I,11)+say(msg,s(t,.6,1))};
const X={
'13.0':[t=>dots(t,6,2),'બધાં શક્ય પરિણામ ગોઠવો|અનુકૂળ પરિણામ રંગો|P = અનુકૂળ ÷ કુલ'],
'13.1':[bar('કુલ:1=1/ભાગ:0.3=P(A),0.7=P(A નહીં)'),'બધી સંભાવનાનો સરવાળો 1|P(A) ભાગ અલગ કરો|બાકી = 1 − P(A)'],
'13.2':[t=>{const q=s(t,.3,.8);return [2,8,5].map((v,i)=>{const h=L(v,5,q)*18;return R(100+i*60,140-h,40,h,B,.6)+T(120+i*60,156,v)}).join('')+l(90,50,280,50,P,dash)+say('(2+8+5) ÷ 3 = 5',s(t,.7,1))},'જુદી ઊંચાઈના સ્તંભ|વધારો ખસેડી સરખા કરો|સરખી ઊંચાઈ = સરવાળો ÷ સંખ્યા'],
'13.3':[t=>{const v=[9,3,7,1,5],q=s(t,.2,.6);return v.map((n,i)=>{const x=L(60+i*60,60+[...v].sort().indexOf(n)*60,q);return C(x,80,20,t>.7&&n==5?O:B,.6)+T(x,85,n)}).join('')+say('મધ્યસ્થ = 5',s(t,.7,1))},'આપેલી સંખ્યાઓ|ચઢતા ક્રમમાં ગોઠવો|વચ્ચેની સંખ્યા લો'],
'13.4':[t=>{const q=s(t,.3,.8);return l(40,100,320,100)+[1,3,5,7,9].map(n=>C(40+n*28,100,7,B,.9)+T(40+n*28,125,n)).join('')+ar(68,70,68+224*q,70,P,'9 − 1 = 8')},'સંખ્યારેખા પર મૂકો|સૌથી નાની અને મોટી શોધો|અંતર = મોટી − નાની'],
'14.0':[dense('ρ = m ÷ V'),'એક નિશ્ચિત કદ લો|તેમાં દ્રવ્ય ભરો|એક એકમ કદનું દળ = m/V'],
'14.1':[dense('m = ρ × V'),'દરેક એકમ કદમાં ρ દળ|આવા V એકમ|કુલ દળ = ρ×V'],
'14.2':[dense('V = m ÷ ρ'),'કુલ દળ m લો|એક એકમ કદમાં ρ દળ|જરૂરી કદ = m/ρ'],
'14.3':[bar('1 cm³:1000=1 g/1 m³:1000=10⁶ g એટલે 1000 kg'),'1 m³ = 10⁶ cm³|10⁶ g = 1000 kg|g/cm³ ×1000 = kg/m³'],
'14.4':[bar('પાણી:1=1000/લોખંડ:7.8=7800'),'સમાન કદ લો|પાણી સાથે દળ સરખાવો|સાપેક્ષ ઘનતા = 7.8 (એકમ નથી)'],
'15.0':[t=>{const x=L(30,220,s(t,.1,.8));return block(x)+ar(x-45,120,x,120,P,'F')+ar(60,160,60+190*s(t,.1,.8),160,G,'s')+T(180,40,'W = F × s',s(t,.7,1))},'બ્લોક પર બળ F લગાવો|બળની દિશામાં s ખસે|કાર્ય = F×s'],
'15.1':[bar('ધીમું:10=100 J ÷ 10 s/ઝડપી:2=100 J ÷ 2 s'),'બંને સરખું કાર્ય કરે|સમય જુદો|પાવર = કાર્ય ÷ સમય'],
'15.2':[t=>{const q=s(t,.1,.7);return l(70,145,310,145)+l(70,145,70,25)+g([[70,145],[70+200*q,145],[70+200*q,145-100*q]],B)+T(322,45,'v',q)+T(190,162,'સમય t')+say('s = ½vt, F = mv/t ⇒ W = ½mv²',s(t,.7,1),18)},'સ્થિરથી વેગ v સુધી|ત્રિકોણનું ક્ષેત્રફળ = અંતર ½vt|F×s = (mv/t)(vt/2) = ½mv²'],
'15.3':[t=>{const y=L(100,35,s(t,.1,.7));return block(120,y)+ar(150,y,150,y-28,P,'mg')+ar(225,140,225,y+40,G,'h',s(t,.15,.3))+say('W = mg × h',s(t,.7,1))},'ઉપાડવા mg બળ જોઈએ|h ઊંચાઈ સુધી ખસેડો|સંગ્રહિત ઊર્જા = mgh'],
'15.4':[bar('1 HP:746=746 W/1 kW:1000=1000 W'),'1 HP = 550 ft·lb/s|તેને SI માં ફેરવો|≈ 746 W'],
'16.0':[t=>block(150)+ar(180,100,180,100-60*s(t,0,.3),G,'N')+ar(80,120,150,120,P,'F',s(t,.2,.4))+ar(265,135,210,135,O,'f = μN',s(t,.4,.7))+say('દબાણ N વધે તો ઘર્ષણ વધે',s(t,.7,1)),'સપાટી N બળે ટેકો આપે|ઘર્ષણ ગતિનો વિરોધ કરે|f ∝ N, એટલે f = μN'],
'16.1':[t=>block(150)+ar(180,120,180,170,P,'mg',s(t,0,.3))+ar(180,100,180,40,G,'N',s(t,.3,.6))+T(280,60,'N = mg',s(t,.7,1)),'વજન નીચે mg|સપાટી ઉપર તરફ N|ઊભી ગતિ નથી: N = mg'],
'16.2':[t=>{const x=40+200*s(t,.4,1)**2;return block(x)+ar(x+60,110,x+140*s(t,0,.2)+60,110,P,'F')+ar(x,130,x-45,130,O,'f',s(t,.2,.4))+say('F − f = ma ⇒ a = (F − f)/m',s(t,.5,.8),30)},'આગળ F, પાછળ f|ચોખ્ખું બળ F − f|ન્યૂટન: a = (F−f)/m'],
'16.3':[t=>{const a=.5*s(t,.1,.7),p=(x,y)=>rot([[x,y]],[60,150],-a)[0],c=p(190,135);return l(60,150,320,150)+l(60,150,...p(310,150))+g([p(160,150),p(220,150),p(220,118),p(160,118)],B)+ar(...c,c[0],c[1]+45,P,'mg')+say('mg sinθ = μ mg cosθ ⇒ tanθ = μ',s(t,.7,1))},'ઢાળ ધીમે ધીમે વધારો|સરકવાની હદે બળ સરખાં|tan θ = μ'],
'16.4':[t=>{const q=s(t,.1,.8),x=30+210*(1-(1-q)**2);return block(x)+ar(x+60,120,x+60+60*(1-q),120,G,'v')+ar(x,130,x-40,130,O,'μg')+say('0 = v² − 2μg·s ⇒ s = v²/2μg',s(t,.7,1),35)},'વેગ v થી સરકે|ઘર્ષણ મંદન μg|v² = 2μgs'],
'18.0':[t=>{const q=s(t,.1,.8);return thermo(90,q,'°C',Math.round(100*q))+thermo(230,q,'°F',Math.round(32+180*q))+say('100 ભાગ = 180 ભાગ ⇒ F = 9C/5 + 32',s(t,.6,.9))},'બરફ: 0°C = 32°F|વરાળ: 100°C = 212°F|1°C = 9/5°F, પછી 32 ઉમેરો'],
'18.1':[t=>{const q=s(t,.2,.8);return thermo(90,.3+.4*q,'°C',Math.round(-273+373*q))+thermo(230,.3+.4*q,'K',Math.round(373*q))+say('K = C + 273',s(t,.6,.9))},'નિરપેક્ષ શૂન્ય −273°C|ત્યાંથી K શરૂ|કાપા સરખા, 273 નો ફરક'],
'18.2':[bar('1 kg 1°:1=c/m kg 1°:3=m × c/m kg ΔT°:6=m × c × ΔT'),'1 kg ને 1° માટે c ઉષ્મા|m kg માટે m ગણી|ΔT માટે ΔT ગણી'],
'18.3':[t=>{const q=s(t,.2,.9);return R(130,50+80*q,100,80*(1-q),B,.45)+R(100,130-15*q,160,15*q,B,.8)+ar(180,170,180,138,P,'ઉષ્મા')+say('તાપમાન 0°C સ્થિર, Q = mL',s(t,.5,.9),25)},'બરફને ઉષ્મા આપો|તાપમાન બદલાતું નથી|1 kg માટે L, m kg માટે mL'],
'18.4':[t=>{const q=s(t,.2,.8),x=L(0,-40,q);return thermo(90,(x+50)/100,'°C',Math.round(x))+thermo(230,(9*x/5+32+90)/180,'°F',Math.round(9*x/5+32))+say('x = 9x/5 + 32 ⇒ x = −40',s(t,.7,1))},'C = F = x ધારો|x = 9x/5 + 32|x = −40'],
'19.0':[t=>circuit(t,res(153,35,'R')+T(180,90,'V દબાણ, I પ્રવાહ'),'I = V/R ⇒ V = IR'),'વોલ્ટેજ ચાર્જને ધકેલે|અવરોધ R રોકે|પ્રવાહ I = V/R'],
'19.1':[t=>circuit(t,res(153,35,'બલ્બ'),'P = (ઊર્જા/ચાર્જ) × (ચાર્જ/સે) = V×I'),'V = દરેક કુલંબની ઊર્જા|I = દર સેકન્ડે કુલંબ|ગુણાકાર = દર સેકન્ડે ઊર્જા'],
'19.2':[t=>circuit(t,res(90,35,'R₁')+res(215,35,'R₂'),'IR = IR₁ + IR₂ ⇒ R = R₁+R₂'),'એક જ પ્રવાહ બંનેમાં|વોલ્ટેજ વહેંચાય|અવરોધ ઉમેરાય'],
'19.3':[t=>circuit(t,l(100,85,260,85)+l(100,35,100,85)+l(260,35,260,85)+res(153,35,'R₁')+res(153,85,'R₂'),'1/R = 1/R₁ + 1/R₂'),'પ્રવાહ બે રસ્તે વહેંચાય|I = V/R₁ + V/R₂|R = R₁R₂/(R₁+R₂)'],
'19.4':[bar('1 યુનિટ:10=1000 W × 1 h/100 W બલ્બ:10=100 W × 10 h'),'ઊર્જા = વોટ × કલાક|1000 Wh = 1 kWh|1000 વડે ભાગો'],
'20.0':[t=>lever(t,60,120,'200N','100N','MA = 200 ÷ 100 = 2'),'ભાર મૂકો|નાના બળથી ઊંચકો|MA = ભાર ÷ બળ'],
'20.1':[t=>lever(t,60,120,'W','F','W × 60 = F × 120'),'ફેરવવાની અસર = બળ × ભુજા|બંને બાજુ સરખી અસર|સંતુલન'],
'20.2':[t=>{const q=s(t,.1,.8)*.35,p=rot([[120,90],[300,90]],[180,90],-q);return l(...p[0],...p[1])+C(180,90,5,I,1)+ar(120,90,...p[0],O,'',1)+ar(300,90,...p[1],P,'',1)+T(90,70,'ભાર ખસે 1')+T(320,140,'બળ ખસે 2')+say('VR = 2',s(t,.7,1))},'ભુજા 1 : 2|લાંબો છેડો બમણું ખસે|VR = બળનું અંતર ÷ ભારનું'],
'20.3':[bar('આપેલું:100=100 J/મળેલું:80=80 J ઉપયોગી,20=ઘર્ષણ'),'ઊર્જા આપો|ઘર્ષણમાં થોડી વેડફાય|η = MA/VR × 100'],
'29.0':[t=>{const q=s(t,0,.6);return clock(90*q+10*q,120*q,t,'3:20 → |30×3 − 5.5×20| = 20°')},'કલાક કાંટો: 30H + 0.5M|મિનિટ કાંટો: 6M|તફાવત ∣30H − 5.5M∣'],
'29.1':[t=>clock(0,360*t,t,'360° ÷ 60 = 6° / મિનિટ'),'60 મિનિટમાં એક ચક્કર|360°|દર મિનિટે 6°'],
'29.2':[t=>clock(30*t,360*t,t,'30° ÷ 60 = 0.5° / મિનિટ'),'60 મિનિટમાં 1 આંકડો|30°|દર મિનિટે 0.5°'],
'29.3':[t=>{const m=t*720/11;return clock(m/2,m*6,t,'360 ÷ (6 − 0.5) = 720/11 મિનિટ')},'બંને 12 પર સાથે|મિનિટ કાંટો 5.5°/મિ. આગળ|360° વધે ત્યારે ફરી ભેગા']};
Object.entries(X).forEach(([id,[draw,st]])=>{const[k,i]=id.split('.'),[n,f]=GU[k].split('\n')[i].split(';');D[id]=[n,f,draw,st.split('|')];(MAP[k]=MAP[k]||{})[i]=id});}
// batch 2: maths formulas as example-driven bar models
{const Y=`0.3;1²:1=1/2²:4=4/3²:9=9/કુલ:1=1,4=4,9=9;(k+1)³−k³ → 3k²+3k+1;k 1 થી n સુધી સરવાળો કરો;Σk² → n(n+1)(2n+1)÷6
0.4;1³:1=1/2³:8=8 → 3²−1²/3³:27=27 → 6²−3²/કુલ:1=1,8=8,27=27;દરેક ઘન બે વર્ગનો તફાવત;ઉમેરતાં વચ્ચેના પદ કપાય;બાકી (1+2+3)² → 36
0.5;47:47=47/ભાગ:9=9,9=9,9=9,9=9,9=9,2=2;47 માંથી 9 વારંવાર કાઢો;5 વખત નીકળે;47 → 9×5 + 2
0.6;729:700=700,20=20,9=9/ભાગ:693=7×99,18=2×9,18=7+2+9;700 → 7×99 + 7;99 અને 9 તો 9 થી ભાગાય;બાકી અંકોનો સરવાળો જ તપાસો
0.7;1324:1300=13×100,24=24;100 એ 4 થી ભાગાય;સેંકડા છોડી દો;24 ભાગાય તો 1324 પણ
0.8;10:11=11,1=−1/100:99=99,1=+1/1000:1001=1001,1=−1;10 ની ઘાત 11 ના ગુણક ∓1;નિશાની વારાફરતી;એકાંતર સરવાળાનો તફાવત તપાસો
0.9;18:2=2,16=બાકી બેકી/18:3=3,15=બાકી 3×5/6:6=2×3;છેલ્લો અંક બેકી → 2;અંક સરવાળો 9 → 3;2 અને 3 સહઅવિભાજ્ય → 6
0.10;7¹:7=7/7²:9=9/7³:3=3/7⁴:1=1;એકમ અંક 7,9,3,1;દર 4 પછી ફરી;ઘાત÷4 ની શેષથી અંક
0.11;2ᵃ:1=1,1=2,1=4/3ᵇ:1=1,1=3;12 → 2² × 3¹;2 ની ઘાતના 3 અને 3 ના 2 વિકલ્પ;અવયવો 3×2 → 6
0.12;×1:1=1,2=2,4=4/×3:3=3,6=6,12=12;12 ના અવયવ કોઠામાં;(1+2+4)(1+3) ગુણો;સરવાળો 28
0.13;÷5:20=20 વખત/÷25:4=4 વધુ/કુલ:20=20,4=4;100! માં 5 ગણો;25 માં બે 5 છે;શૂન્ય 20+4 → 24
1.0;12:6=HCF 6,6=2/18:6=HCF 6,12=3/LCM:6=6,6=2,12=3;a → H×m, b → H×n;LCM → H×m×n;HCF×LCM → a×b
1.1;12:4=2×2,3=3/18:2=2,3=3,3=3/HCF:2=2,3=3;અવિભાજ્ય અવયવ પાડો;બંનેમાં હોય તે લો;નાની ઘાત → HCF 6
1.2;48:18=18,18=18,12=12/18:12=12,6=6/12:6=6,6=6;48 → 2×18 + 12;18 → 1×12 + 6;12 → 2×6, HCF 6
1.3;⅔:10=10÷15/⅘:12=12÷15/HCF:2=2÷15;સમાન છેદ કરો;અંશ 10,12 નો HCF 2;જવાબ 2÷15
1.4;⅔:2=⅔/⅘:2.4=⅘/LCM:2=⅔,2=⅔,2=⅔,2=⅔,2=⅔,2=⅔;બંનેનો સામાન્ય ગુણક શોધો;4 → ⅔×6 → ⅘×5;LCM(2,4)÷HCF(3,5)
1.5;25:6=6,6=6,6=6,6=6,1=r/37:6=6,6=6,6=6,6=6,6=6,6=6,1=r;બંનેમાં સરખી શેષ r;બાદ કરતાં r કપાય;ભાજક તફાવત 12 નો અવયવ
1.6;23:20=5×4,3=r 3/38:35=5×7,3=r 3;દરેકમાંથી r કાઢો;હવે પૂરું ભાગાય;HCF(20,35) → 5
1.7;4 થી:24=24,3=r/6 થી:24=24,3=r;પહેલો સામાન્ય ગુણક 24;r ઉમેરો;27 ને બંને શેષ 3
1.8;5 થી:27=27,3=k/6 થી:27=27,3=k;શેષ કરતાં k ખૂટે;LCM 30 માંથી k બાદ;27 → 30−3
1.9;ઘંટ A:4=4,4=8,4=12/ઘંટ B:6=6,6=12;દરેક ઘંટ પોતાના ગાળે;પહેલી વાર સાથે 12 પર;LCM(4,6)
1.10;18 cm:6=6,6=6,6=6/12 cm:6=6,6=6;ટાઇલ બંને બાજુમાં પૂરી બેસે;સૌથી મોટી બાજુ HCF 6;ટાઇલ 3×2 → 6
1.11;a:5=H,5=H/b:5=H,5=H,5=H/LCM:5=H,25=a×b વાર;સંખ્યા Ha અને Hb;a,b સહઅવિભાજ્ય;LCM → H×a×b
1.12;8:8=2×2×2/9:9=3×3/LCM:72=8×9;કોઈ સામાન્ય અવયવ નથી;HCF 1;LCM પૂરો ગુણાકાર
1.13;12:4=2²,3=3¹/×3:4=2²,6=3²;વર્ગમાં દરેક ઘાત બેકી;3 ની ઘાત એક ઉમેરો;36 → 6²
2.0;2÷3:2=a,3=b/4÷6:4=c,6=d;બે ગુણોત્તર સરખા k;બંને બાજુ bd વડે ગુણો;ad → bc
2.1;500:100=100,100=100,100=100,100=100,100=100/2 અને 3:200=A,300=B;કુલ a+b ભાગ;એક ભાગ N÷(a+b);A ને a ભાગ, B ને b
2.2;a:4=4/x:6=6/b:9=9;a÷x → x÷b;x² → ab;x → √36 → 6
2.3;a:4=4/b:6=6/c:9=9;a÷b → b÷c;c → b²÷a;36÷4 → 9
2.4;a:2=2/b:3=3/c:4=4/d:6=6;a÷b → c÷d;ad → bc;d → 12÷2 → 6
2.5;a÷b:2=2,3=3/a² b²:4=4,9=9;ગુણોત્તરને પોતાથી ગુણો;a²÷b²;2,3 → 4,9
2.6;a÷b:2=2,3=3/c÷d:4=4,5=5/ગુણ:8=ac,15=bd;બે ગુણોત્તર લખો;અંશ ગુણ અંશ, છેદ ગુણ છેદ;ac અને bd
2.7;a અને b:2=2,3=3/ઊલટા:3=½,2=⅓;1÷a અને 1÷b લો;ab વડે ગુણો;b અને a
2.8;A અને B:2=A 2,3=B 3/B અને C:4=B 4,5=C 5/A B C:8=8,12=12,15=15;B બંનેમાં જુદો;B ને 12 કરો;8,12,15
2.9;a અને b:6=a,2=b/a+b:8=a+b/a−b:4=a−b;a÷b → c÷d → k;બંને બાજુ +1 અને −1;બંનેને ભાગો
2.10;A:12=₹1000×12 મહિના/B:12=₹2000×6 મહિના;રકમ × સમય;બંને સરખા 12000;નફો સરખો વહેંચો
2.11;સસ્તું:10=₹10/મધ્ય:14=₹14/મોંઘું:20=₹20;સસ્તામાં નફો m−c;મોંઘામાં ઘટ d−m;સંતુલન 6 અને 4
2.12;નોટ:10=10,10=10,10=10/કુલ:30=₹30;એક નોટનું મૂલ્ય;સંખ્યા વખત ઉમેરો;કિંમત મળે
2.13;આવક:100=100/વહેંચણી:70=ખર્ચ,30=બચત;આખી પટ્ટી આવક;ખર્ચ કાપો;બાકી બચત
3.1;જુદા:2=2,8=8,5=5/સરખા:5=5,5=5,5=5;સરેરાશ એટલે સરખી વહેંચણી;કુલ બદલાતું નથી;સરવાળો 3×5
3.2;1..5:1=1,2=2,3=3,4=4,5=5/સરખા:3=3,3=3,3=3,3=3,3=3;છેડાની જોડી બનાવો;દરેક જોડી n+1;સરેરાશ (n+1)÷2
3.3;બેકી:2=2,4=4,6=6/એકી:1=1,3=3,5=5;બેકી સરવાળો n(n+1);એકી સરવાળો n²;n વડે ભાગો
3.4;વર્ગ:1=1,4=4,9=9/સરખા:4.67=14÷3,4.67= ,4.67= ;વર્ગ સરવાળો n(n+1)(2n+1)÷6;n વડે ભાગો;(n+1)(2n+1)÷6
3.5;ઘન:1=1,8=8,27=27/સરખા:12=12,12=12,12=12;ઘન સરવાળો [n(n+1)÷2]²;n વડે ભાગો;n(n+1)²÷4
3.6;છેડા:3=3,11=11/જોડી:7=7,7=7;શ્રેણી 3,5,7,9,11;સામસામા પદ સરખું જોડે;(3+11)÷2 → 7
3.7;જૂના 4:20=20,20=20,20=20,20=20/નવા 5:22=22,22=22,22=22,22=22,22=22;નવો સરેરાશ A, વધારો d;જૂના n ને d જોઈએ;નવો સભ્ય A + n×d
3.8;જૂનો:50=50,10=બહાર/નવો:50=50;બંને કુલ લખો;બાદ કરો;બહારની કિંમત મળે
3.9;જૂનો:20=20,20=20,20=20/નવો:20=20,2=+2,20=20,2=+2,20=20,2=+2;દરેકમાં d વધે;n સભ્ય;કુલ n×d વધે
3.10;A:40=40,40=40/B:70=70/ભેગા:50=50,50=50,50=50;દરેક સમૂહનું કુલ;કુલ ઉમેરો;n₁+n₂ વડે ભાગો
3.11;x 40:3=3 કલાક/y 60:2=2 કલાક/સરે 48:2.5=2.5,2.5=2.5;અંતર 120 બંને તરફ;કુલ 240÷5 કલાક;2xy÷(x+y)
3.12;x:6=6 કલાક/y:4=4 કલાક/z:3=3 કલાક;ત્રણ સરખા અંતર d;સમય d÷x + d÷y + d÷z;3d ÷ કુલ સમય
3.13;મૂળ:2=2,4=4,6=6/+2:2=2,2=+2,4=4,2=+2,6=6,2=+2;દરેકમાં k ઉમેરો;કુલ nk વધે;સરેરાશ k વધે
3.14;જૂની:30=30,30=30,30=30/નવી:32=32,32=32,32=32,32=32;સ્કોર S, વધારો d;જૂના n દાવને d આપો;નવી → S − n×d
8.3;x²:9=(x+b÷2a)²/જમણે:4=b²÷4a²,5=−c÷a;a વડે ભાગો;પૂર્ણ વર્ગ બનાવો;વર્ગમૂળ લો
8.4;(x−2):1=x²,5=−5x,6=+6/મૂળ:2=2,3=3;a(x−α)(x−β) ખોલો;x નો સહગુણક −a(α+β);સરખાવો → −b÷a, c÷a
9.0;T1:2=a/T2:2=a,3=d/T3:2=a,3=d,3=d/T4:2=a,3=d,3=d,3=d;પહેલું પદ a;દરેક પગલે d;n મા પદમાં n−1 વાર
9.2;સીધી:1=1,2=2,3=3,4=4/ઊલટી:4=4,3=3,2=2,1=1;શ્રેણી બે વાર લખો;દરેક જોડી a+l;n(a+l)÷2
9.3;a:3=3/b:7=7/c:11=11;b−a → c−b;2b → a+c;b → (a+c)÷2
9.4;l:3=a,4=d,4=d,4=d;a થી l સુધી કૂદકા;દરેક કૂદકો d;પદ → કૂદકા + 1
10.1;360°:72=72,72=72,72=72,72=72,72=72;બહુકોણ ફરતે ચાલો;કુલ વળાંક 360°;દરેક 360÷n
10.3;જોડ:5=બાજુ 5,5=વિકર્ણ 5;દરેક શિરોબિંદુથી n−3 વિકર્ણ;દરેક બે વાર ગણાય;n(n−3)÷2
17.0;શરૂ:10=u/1 s:10=u,2=a/2 s:10=u,2=a,2=a;વેગ u થી શરૂ;દર સેકન્ડે a વધે;v → u + at
17.2;લંબચોરસ:40=u×t/ત્રિકોણ:12=½at²;s → (u+v)÷2 × t;t → (v−u)÷a મૂકો;v² → u² + 2as
17.3;A:60=60 kmph/B:40=40 kmph/તફાવત:20=20;એક જ દિશા;1 કલાક પછી અંતર;v₁ − v₂
17.4;A:60=60/B:40=40/ભેગા:60=60,40=40;સામસામે દિશા;બંને અંતર ઘટાડે;v₁ + v₂`;
for(const row of Y.split('\n')){const[id,spec,...st]=row.split(';'),[k,i]=id.split('.'),[n,f]=GU[k].split('\n')[i].split(';');D[id]=[n,f,bar(spec),st];(MAP[k]=MAP[k]||{})[i]=id}}
// batch 3: data, logic and reasoning diagrams
{const flow=spec=>t=>{const rows=spec.split('/').map(r=>r.split('>')),all=rows.flat().length;let k=0;return rows.map((r,i)=>{const w=340/r.length,y=90-rows.length*26+i*52;return r.map((v,j)=>{const q=s(t,k*.85/all,++k*.85/all),x=10+j*w;return `<g opacity="${q}">`+R(x+5,y+8,w-14,34,[B,O,G,P][(i+j)%4],.3)+T(x+w/2-2,y+29,v,1,I,v.length>16?10:12)+(j?T(x,y+29,'›',1,I,18):'')+'</g>'}).join('')}).join('')};
// venn: "mode,label A,label B"
const venn=spec=>t=>{const[m,a,b]=spec.split(','),q=s(t,.2,.8);let ax=130,bx=230,r=65,br=65;if(m=='sub'){ax=180;bx=180;r=35;br=75}if(m=='none'){ax=L(150,95,q);bx=L(210,265,q)}
const lens=`<path d="M180 ${90-r*.77}A${r} ${r} 0 0 1 180 ${90+r*.77}A${r} ${r} 0 0 1 180 ${90-r*.77}Z" fill="${P}" opacity="${q}"/>`;
return C(ax,90,r,B,m=='or'||m=='only'?.3+.4*q:.3)+C(bx,90,br,O,m=='or'?.3+.4*q:.25)+(m=='and'||m=='only'?lens:'')+(m=='only'?`<g opacity="${q}">${T(100,95,'ફક્ત A',1,I,14)}</g>`:'')+T(m=='sub'?180:ax-25,m=='sub'?95:45,a)+T(m=='sub'?180:bx+25,m=='sub'?35:45,b)};
const Y=`21.0;f;2020: 40>2021: 60>2022: 50/કુલ: 150;દરેક વર્ષની કિંમત વાંચો;એક પછી એક ઉમેરો;કુલ 150
21.1;f;કુલ: 150>÷ 3 વર્ષ>સરેરાશ: 50;કુલ શોધો;વર્ષ ગણો;ભાગાકાર કરો
21.2;f;ભાગ 60>÷ કુલ 150>× 100>40%;ભાગ અને કુલ લો;અપૂર્ણાંક બનાવો;100 વડે ગુણો
21.3;f;શીર્ષક>એકમ>હરોળ અને સ્તંભ>પ્રશ્ન;શેની માહિતી છે તે જુઓ;હજાર કે લાખ તપાસો;પછી ગણતરી
22.0;f;કિંમત 25>÷ કુલ 100>× 360°>90°;આખું વર્તુળ 360°;ભાગનું પ્રમાણ લો;તેટલો ખૂણો
22.1;f;90°>÷ 360°>× કુલ 100>25;ખૂણો વાંચો;વર્તુળનો કેટલો ભાગ;કુલથી ગુણો
22.2;f;જૂનું 40>નવું 50/ફેરફાર 10>÷ 40>× 100 = 25%;તફાવત કાઢો;જૂની કિંમતથી ભાગો;ટકા મેળવો
22.3;f;ચપટી રેખા>ધીમો ફેરફાર/ઊભી રેખા>ઝડપી ફેરફાર;બે વિભાગ જુઓ;ઢાળ સરખાવો;વધુ ઢાળ = ઝડપી
23.0;f;x: 1>x: 2>x: 3/y: 2>y: 4>y: 6;x વધારો;y પણ વધે;ધન સંબંધ
23.1;f;x: 1>x: 2>x: 3/y: 6>y: 4>y: 2;x વધારો;y ઘટે;ઋણ સંબંધ
23.2;f;±1 SD: 68%/±2 SD: 95%/±3 SD: 99.7%;મધ્યકની આસપાસ;પટ્ટો પહોળો કરો;વધુ માહિતી સમાય
23.3;f;x = 70>− મધ્યક 60>÷ SD 5>z = 2;મધ્યકથી અંતર;SD ના એકમમાં માપો;2 SD ઉપર
24.0;v;or,A,B;બંને વર્તુળ ઉમેરો;વચ્ચેનો ભાગ બે વાર;એક વાર બાદ કરો
24.1;v;only,A,B;A આખું લો;સામાન્ય ભાગ કાઢો;બાકી ફક્ત A
24.2;v;or,A,B;કુલ સમૂહ લો;A અથવા B કાઢો;બહાર રહે તે એક પણ નહીં
24.3;f;A+B+C>− જોડીઓ>+ ત્રણેય;જોડી ભાગ બે વાર ગણાય;બાદ કરતાં મધ્ય ભાગ ગાયબ;મધ્ય પાછો ઉમેરો
25.0;f;I એકલું ✓>II એકલું ✗>જવાબ: I;I ચકાસો;II ચકાસો;ફક્ત I પૂરતું
25.1;f;I ✗>II ✗>I + II ✓;દરેક એકલું તપાસો;બંને જોડો;ભેગાં પૂરતાં
25.2;f;I ✓>II ✓>દરેક પૂરતું;I થી જવાબ મળે;II થી પણ મળે;બંને સ્વતંત્ર
25.3;f;x = 5?>x = 7 મળ્યું>જવાબ: ના ✓;હા કે ના પ્રશ્ન;ચોક્કસ ના મળે;માહિતી પૂરતી છે
26.0;f;ઉત્તર તરફ મોં/તેનું ડાબું>તમારું ડાબું;નકશો ઉપરથી જુઓ;દિશા એક જ;ડાબે = ડાબે
26.1;f;કેન્દ્ર તરફ મોં>ડાબે>ઘડિયાળની દિશા;ગોળ ટેબલ દોરો;ડાબો હાથ જુઓ;ઘડિયાળ મુજબ ખસો
26.2;f;બહાર તરફ મોં>જમણે>ઘડિયાળની દિશા;મોં બહાર ફેરવો;ડાબું જમણું ઊલટાય;ઘડિયાળ મુજબ જમણે
26.3;f;બેઠક 1>બેઠક 2>બેઠક 3/બેઠક 6>બેઠક 5>બેઠક 4;6 ને ગોળ ગોઠવો;3 ડગલાં ગણો;1 ની સામે 4
27.0;v;and,p,q;p અને q વર્તુળ;બંને એક સાથે;ફક્ત સામાન્ય ભાગ સાચો
27.1;v;or,p,q;p અથવા q;કોઈ એક પણ ચાલે;આખો સંયોગ સાચો
27.2;f;p: સાચું>NOT>ખોટું/p: ખોટું>NOT>સાચું;વિધાન લો;NOT લગાવો;કિંમત ઊલટાય
27.3;v;sub,p,q;p નો સમૂહ q ની અંદર;q ની બહાર હોય;તો p ની પણ બહાર
28.0;f;બધા A → B>બધા B → C>બધા A → C;A ને B માં મૂકો;B ને C માં મૂકો;A પણ C માં
28.1;v;none,A,C;A બધા B માં;B અને C અલગ;તેથી A, C અલગ
28.2;v;and,A,C;કેટલાક A, B છે;બધા B, C છે;તે A પણ C
28.3;f;કેટલાક A → B>કેટલાક B → C>A ? C;પહેલો ભાગ જોડાય;બીજો કદાચ જુદો;નિશ્ચિત તારણ નથી
30.0;f;10 દિવસ>÷ 7>1 અઠવાડિયું + 3>3 વિષમ દિવસ;પૂરાં અઠવાડિયાં કાઢો;વાર બદલાતો નથી;શેષ જ ગણો
30.1;f;2024 ÷ 4 ✓>લીપ/1900 ÷ 400 ✗>લીપ નહીં/2000 ÷ 400 ✓>લીપ;4 થી તપાસો;સદી હોય તો;400 થી તપાસો
30.2;f;365>52×7 + 1/366>52×7 + 2;વર્ષના દિવસ;7 થી ભાગો;શેષ 1 કે 2
30.3;f;76 સાદાં: 76>24 લીપ: 48>કુલ 124>÷7 શેષ 5;100 વર્ષ વહેંચો;વિષમ દિવસ ઉમેરો;શેષ 5
31.0;f;વિધાન>છુપી ધારણા>તારણ;જે કહ્યું તે વાંચો;વચ્ચેની કડી શોધો;તે જ ધારણા
31.1;f;ધારણા ઊંધી કરો>વિધાન તૂટે?>હા: ધારણા ✓;નકાર કરો;અસર જુઓ;તૂટે તો જરૂરી
31.2;f;ફક્ત>બધા>ક્યારેય/અતિશય દાવો>ફરી તપાસો;કડક શબ્દ શોધો;અપવાદ વિચારો;સાવધાની
31.3;f;વિધાન>તોડ્યા વગર નકાર ચાલે>ધારણા નથી;નકાર કરો;વિધાન ટકે;જરૂરી નથી
32.0;f;દાદા/પિતા>કાકા/હું;પિતા પર જાઓ;તેમના ભાઈ લો;તે કાકા
32.1;f;નાના/માતા>મામા/હું;માતા પર જાઓ;તેમના ભાઈ લો;તે મામા
32.2;f;હું>ભાઈ/ભાઈનો દીકરો = ભત્રીજો;ભાઈ પર જાઓ;એક પેઢી નીચે;તે ભત્રીજો
32.3;f;દાદા = દાદી/પિતા = માતા>કાકા/પુત્ર>પુત્રી;પેઢી ઉપરથી નીચે;દંપતી = થી જોડો;ભાઈ-બહેન એક હરોળ
33.0;f;નામ>ડૉક્ટર>શિક્ષક/A>✓>✗/B>✗>✓;કોઠો બનાવો;✓ મળે ત્યાં;હરોળ-સ્તંભમાં ✗
33.1;f;સીધી માહિતી>સંબંધિત માહિતી>શરતો;પાકી વાત ભરો;જોડાયેલી ઉમેરો;બાકી ચકાસો
33.2;f;ધારણા>વિરોધ ✗>ધારણા બદલો;એક માની લો;શરતો તપાસો;વિરોધ હોય તો ખોટી
33.3;f;જૂઠો કહે: A>સત્ય: A નહીં;બોલનાર ઓળખો;જૂઠું હોય તો;અર્થ ઊલટો
34.0;f;પહેલો ફકરો>વચ્ચેનું>છેલ્લો ફકરો;વિષય જાણો;વિગત સમજો;નિષ્કર્ષ લો
34.1;f;પ્રશ્ન>મુખ્ય શબ્દ>લખાણમાં શોધો>જવાબ;પ્રશ્ન વાંચો;શબ્દ પકડો;તે લીટી વાંચો
34.2;f;લખેલી હકીકત>તર્ક>અનુમાન;પુરાવો લો;એક પગલું વિચારો;બહારની વાત નહીં
34.3;f;વખાણના શબ્દ>પ્રશંસા/ખામી>ટીકા/હકીકત>તટસ્થ;શબ્દો જુઓ;વલણ ઓળખો;સૂર પસંદ કરો
35.0;f;3 : 9>4 : 16>5 : 25;સંખ્યા લો;વર્ગ કરો;એ જ નિયમ લગાવો
35.1;f;2 : 8>3 : 27>4 : 64;સંખ્યા લો;ઘન કરો;એ જ નિયમ લગાવો
35.2;f;ડૉક્ટર>સ્ટેથોસ્કોપ/સુથાર>કરવત;પહેલી જોડી જુઓ;વાપરે છે તે સાધન;બીજી જોડી બનાવો
35.3;f;પાનું>પુસ્તક/ખેલાડી>ટીમ;ભાગ ઓળખો;સમૂહ ઓળખો;સંબંધ સરખાવો
36.0;f;2>5>8>11/+3>+3>+3;તફાવત કાઢો;સરખો છે;આગળ 14
36.1;f;2>6>18>54/×3>×3>×3;ગુણોત્તર કાઢો;સરખો છે;આગળ 162
36.2;f;1>3>7>13/+2>+4>+6;તફાવત કાઢો;તેનો તફાવત 2;આગળ 21
36.3;f;2>5>10>17/1²+1>2²+1>3²+1>4²+1;વર્ગ સાથે સરખાવો;+1 દેખાય;આગળ 26
37.0;f;A = 1>E = 5>J = 10/O = 15>T = 20>Z = 26;અક્ષરને ક્રમ આપો;EJOTY યાદ રાખો;5 ના કૂદકા
37.1;f;A 1 ↔ Z 26/B 2 ↔ Y 25/C 3 ↔ X 24;બે છેડેથી ચાલો;જોડી બનાવો;સરવાળો 27
37.2;f;R>A>I>L/S>B>J>M;દરેક અક્ષર લો;+1 ખસો;RAIL → SBJM
37.3;f;T>R>A>I>N/N>I>A>R>T;અક્ષર લખો;છેલ્લેથી વાંચો;NIART
38.0;f;ડાબેથી 10>જમણેથી 15>−1 = 24;બંને ક્રમ ઉમેરો;વ્યક્તિ બે વાર ગણાય;1 બાદ કરો
38.1;f;કુલ 40>− ઉપરથી 8>+1 = 33;ઉપરના 8 કાઢો;પોતે પાછો ઉમેરો;નીચેથી 33
38.2;f;ડાબે 10>વચ્ચે 8>જમણે 12;કુલ 30 લો;બે છેડા કાઢો;વચ્ચેના 8
38.3;f;A: 8 મો>B: 15 મો/B: 8 મો>A: 15 મો;જૂના સ્થાન;અદલાબદલી;નવો ક્રમ તે સ્થાનનો`;
for(const row of Y.split('\n')){const[id,type,spec,...st]=row.split(';'),[k,i]=id.split('.'),[n,f]=GU[k].split('\n')[i].split(';');D[id]=[n,f,(type=='v'?venn:flow)(spec),st];(MAP[k]=MAP[k]||{})[i]=id}}
const ALL='rect sq para tri trap rhom circ carea sector cuboid net cylv cyls conev cones sphv sphs'.split(' ');
const base=topic;
topic=function(k){io.disconnect();run.clear();base(k);const th=document.getElementById('th');if(!th)return;
if(k==12){th.innerHTML=`<h2>📐 બધા આકાર: સૂત્ર કેવી રીતે બને? (${ALL.length})</h2>`+ALL.map(()=>'<div class="fc"></div>').join('');th.querySelectorAll('.fc').forEach((c,i)=>mount(c,ALL[i],i+1))}
else Object.entries(MAP[k]||{}).forEach(([i,key])=>{const c=th.querySelectorAll('.fc')[i];if(c)mount(c,key,+i+1)})};
show()})();

// drag any scene to turn it in 3D
document.addEventListener('pointermove',e=>{const v=e.target.closest&&e.target.closest('.dv');if(!v||!e.buttons&&e.pointerType=='mouse')return;const b=v.getBoundingClientRect(),s=v.querySelector('svg');s.style.animation='none';s.style.transform=`rotateY(${((e.clientX-b.left)/b.width-.5)*50}deg) rotateX(${(.5-(e.clientY-b.top)/b.height)*40}deg)`});

;

;(()=>{const tabs=document.querySelector('.tabs'),up=document.getElementById('up');
const mark=()=>{const h=location.hash.slice(1),k=h=='mock'?3:(h=='practice'||/^p\d/.test(h))?2:(h=='notes'||/^n\d/.test(h))?1:0;[...tabs.children].forEach((a,i)=>a.classList.toggle('on',i==k))};
addEventListener('hashchange',mark);mark();
addEventListener('scroll',()=>up.style.display=scrollY>600?'block':'none',{passive:true});up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// tapping the tab you are already on returns to its top
tabs.onclick=e=>{const a=e.target.closest('a');if(a&&(a.hash.slice(1)==location.hash.slice(1)))scrollTo(0,0)}})();
// Home and menu links are handled here, so they also work inside file viewers and app previews
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href').slice(1);
if(location.hash.slice(1)!=h)location.hash=h;else{if(!h)show();scrollTo(0,0)}},true);

// one-screen study view: section tabs + one card at a time (arrows, list or swipe)
;(()=>{const app=document.getElementById('app'),$$=(s,r=app)=>[...r.querySelectorAll(s)],el=(t,c,h='')=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;return e};
function pager(box,items,label){if(items.length<2)return;let i=0,all=false;
const bar=el('div','pager','<button>‹</button><select aria-label="પસંદ કરો"></select><button>›</button><button class="all">બધા</button>'),[prev,sel,next,show]=bar.children;
items.forEach((x,n)=>sel.add(new Option(`${n+1}/${items.length} · ${label(x,n)}`,n)));
const go=(n,move)=>{i=(n+items.length)%items.length;items.forEach((x,j)=>x.classList.toggle('off',!all&&j!=i));sel.value=i;if(move&&bar.getBoundingClientRect().top<70)bar.scrollIntoView()};
prev.onclick=()=>go(i-1,1);next.onclick=()=>go(i+1,1);sel.onchange=()=>go(+sel.value,1);
show.onclick=()=>{all=!all;show.textContent=all?'એક':'બધા';go(i)};
let x0,y0;box.addEventListener('touchstart',e=>{x0=e.target.closest('.dv,input')?null:e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
box.addEventListener('touchend',e=>{if(x0==null||all)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-y0))go(i+(dx<0?1:-1),1)},{passive:true});
items[0].before(bar);go(0)}
function enrich(c){const h=c.querySelector('h3'),dv=c.querySelector('.dv'),r=c.querySelector('input'),ol=c.querySelector('ol');if(!h||!dv||!ol)return;
const name=h.textContent.replace(/^\d+\.\s*/,''),f=(c.querySelector('.fm2')||{}).textContent;
const row=Object.values(window.GU||{}).flatMap(v=>v.split('\n')).map(l=>l.split(';')).find(l=>l[0]==name&&l[1]==f);
const steps=el('div','steps',[0,1,2].map(n=>`<button>પગલું ${n+1}</button>`).join(''));
[...steps.children].forEach((b,n)=>b.onclick=()=>{r.value=[30,62,100][n];r.dispatchEvent(new Event('input'))});
const mark=()=>{const a=$$('li',ol).findIndex(l=>l.className=='now');[...steps.children].forEach((b,n)=>b.classList.toggle('on',n==a))};
new MutationObserver(mark).observe(ol,{subtree:true,attributes:true});dv.after(steps,ol);mark();
const k=+location.hash.slice(2),all=(window.GU||{})[k],lines=all?all.split('\n'):[],at=$$('.fc').indexOf(c);
const why=row||(lines.length==$$('.fc').length?lines[at].split(';'):null);
// zoom the stage to the drawing so it is large on a phone
const svg=dv.querySelector('svg');let box;const fit=()=>{if(!svg.getClientRects().length)return;const b=svg.getBBox();if(!b.width)return;
const x=Math.min(b.x,box?box[0]:1e4),y=Math.min(b.y,box?box[1]:1e4),X=Math.max(b.x+b.width,box?box[2]:-1e4),Y=Math.max(b.y+b.height,box?box[3]:-1e4);box=[x,y,X,Y];
const w=Math.max(X-x+16,220),h=Math.max(Y-y+16,110);svg.setAttribute('viewBox',`${(x+X-w)/2} ${(y+Y-h)/2} ${w} ${h}`)};
new MutationObserver(fit).observe(svg,{childList:true});
if(why&&why[2])c.querySelector('.fm2').after(el('p','why','💡 '+why[2].replace(/</g,'&lt;')))}
function setup(){const page=app.querySelector('.layout .page');
if(page){const secs=$$(':scope>section',page),names={th:'📖 સૂત્રો',ex:'✍️ ઉદાહરણ',pr:'🎯 અભ્યાસ'},tabs=el('div','seg');
const pick=n=>{secs.forEach((s,j)=>s.classList.toggle('off',j!=n));[...tabs.children].forEach((b,j)=>b.classList.toggle('on',j==n))};
secs.forEach((s,n)=>{const b=el('button','',names[s.id]||s.id);b.onclick=()=>{pick(n);scrollTo(0,0)};tabs.append(b)});page.prepend(tabs);
$$('.fc').forEach(enrich);
secs.forEach(s=>{const items=s.id=='th'?$$('.fc',s):$$('.box',s);if(items.length)pager(s,items,(x,n)=>s.id=='th'?x.querySelector('h3').textContent.replace(/^\d+\.\s*/,''):(s.id=='ex'?'ઉદાહરણ':'પ્રશ્ન'))});
pick(location.hash[1]=='p'?secs.length-1:0);scrollTo(0,0)}
else{const qz=app.querySelector('#qz');if(qz)pager(qz,$$(':scope>.box',qz),()=>'પ્રશ્ન')}}
addEventListener('hashchange',()=>setTimeout(setup,60));setTimeout(setup,60)})();
