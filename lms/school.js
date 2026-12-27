const NOW=dt(2026,11,2,9,30);
const PHOTOS={};
const src=(id,q)=>`https://images.unsplash.com/${id.includes('/')?id:'photo-'+id}?auto=format&${q}`;
const PH=(id,tall)=>({id,tall,src:w=>src(id,`fit=crop&crop=faces,entropy&w=${w}&h=${Math.round(tall?w*1.4:w*.7)}&q=72`),full:w=>src(id,`fit=max&w=${w}&q=78`)});
const IMG={family:PH('1786926274332-9864f14cf55d'),lerato:PH('1729691031378-d63d7e81bb38',1),sipho:PH('1695131497209-a38aeace9b9a'),trophy:PH('1578269174936-2709b6aeb913'),hall:PH('1695131497815-931e70a5d8bc'),
line:PH('1613332331877-8a47030be80b',1),
carry:PH('1709372349201-3c0cdd6a4eed'),
fend:PH('1613425295165-dc4a15a98bbf'),
pickup:PH('1613332331768-5041274064fa'),
ruck:PH('flagged/photo-1552803516-06cc17c06ab3'),
maul:PH('flagged/photo-1552803516-2c5e71dad4d3'),
huddle:PH('1643130083953-a34f369b612a'),
race:PH('1700914299961-d8f91559d85d'),
finish:PH('1720799359333-974848b7dd8b'),
hug:PH('1646743934941-d5808d1fd351',1),
fun1:PH('1791035526063-bcafe85861d9',1),
fun2:PH('1791035579650-5c2da8187601',1),
fun3:PH('1791034347509-6ef18fde9702'),
fun4:PH('1764791485255-39c3d07bf243'),
fun5:PH('1763639700458-38a0fd25335d',1),
choir1:PH('1793104842657-3c6eacf0b975'),
choir2:PH('1793104843261-97effe0e2fab'),
choir3:PH('1793104843484-23855813e7a4'),
choir4:PH('1793104843784-c29540e2a151',1),
choir5:PH('1793104843226-3c058f585219',1),
choir6:PH('1793104842523-a056f529ae6b'),
choir7:PH('1793104843079-c39b568c7fce',1),
toss:PH('1570897234456-a6d0a709574f',1),
party:PH('1796517573895-ef13195afdfb'),
gradr1:PH('1628198661856-102874fb9d82'),
gradr2:PH('1789699374188-95f08e9dd363',1),
gradr3:PH('1789699298586-86805268ec59',1),
hats:PH('1635038726688-6c5d78b6d0ef'),
mates1:PH('1632215865645-3efa9af21424'),
mates2:PH('1548102268-3d7dc56b01e1'),
class1:PH('1551241681-2aae145af5df'),
class2:PH('1567057419565-4349c49d8a04'),
class3:PH('1473649085228-583485e6e4d7'),
girl:PH('1783379592903-ba36d4156750',1),
crowd:PH('1687794504223-8bdc02e25ef6'),
hockey2:PH('1734159319354-b9ead78dd441'),
hockey3:PH('1734158756511-56a9dd003eba'),
hockey4:PH('1680010090687-6a5e4fe855b8'),
race2:PH('1763639700456-e243b444c974'),
race3:PH('1779488392416-e4e5e5b8250a'),
race4:PH('1790337610451-9601882f0451'),
race5:PH('1546418172-f9c9b6ab0c4a'),
mates3:PH('1632215863153-0dae7657d0a9'),
mates4:PH('1632215863479-201029d93143'),
desk:PH('1536337005238-94b997371b40'),
hands:PH('1627423896085-e3e694d88e40'),
pals1:PH('1548102245-c79dbcfa9f92'),
pals2:PH('1548102249-acdce64fffbd'),
class4:PH('1567057420215-0afa9aa9253a'),
hockey5:PH('1734158661120-a0605f0cee48'),
hockey6:PH('1604292466471-e204b93276ce'),
hockey7:PH('1554539484-e4fab56d4a5c'),
tackle1:PH('1574618500275-a5d3458db385'),
tackle2:PH('1574618519056-4f25ec2711f4'),
gradr4:PH('1591852651348-20f2255cb64b'),
gradr5:PH('1591850356360-067508ab570b')};
const PIC=(id,w=480)=>PHOTOS[id]?PHOTOS[id].d:`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces,center&w=${w}&h=${w}&q=70`;
const TEACH={
pillay:{img:'1774437678715-fb40846dc252',help:'Tue and Thu · 13:00',about:'I\'ve taught maths at Ridgeview for eleven years. My favourite moment is when a problem that looked impossible suddenly makes sense. Ask me anything, twice if you need to.'},
venter:{img:'1580489944761-15a19d654956',help:'Mon · 14:00',about:'I studied chemistry and never got tired of a good experiment. In my class we test things first and write the formula after.'},
mahlangu:{img:'1573496799436-5c34ef41818d',help:'Wed · 13:30',about:'I love stories, and I believe everyone has one worth writing down. I also run the debating team, so come and argue with me.'},
bruyn:{img:'1472099645785-5658abf4ff4e',help:'Fri · 13:00',about:'Ek gee al twintig jaar Afrikaans. We read, we talk and we laugh at my jokes. Mistakes are welcome in my class.'},
ndlovu:{img:'1573496527892-904f897eb744',help:'Thu · 14:00',about:'Life Sciences is about you, your body and the world outside the window. I look after the school garden and the science club.'},
ferreira:{img:'1494790108377-be9c29b29330',help:'Tue · 13:30',about:'I teach Grade 9 Maths and look after Class 9D. We go step by step, and nobody gets left behind.'},
mokoena:{img:'1784651988955-06615101bb6a',help:'Wed · 14:00',about:'I grew up taking radios apart to see how they work. Now I teach Natural Sciences and coach the U14 rugby team.'},
smit:{img:'1568602471122-7832951cc4c5',help:'Mon · 13:30',about:'We design it, build it, break it and build it again. My workshop is open on Mondays after school.'},
botha:{img:'1573497019940-1c28c88b4f3e',help:'Thu · 13:00',about:'Paint, music, drama: there is something here for everyone. I also run the school choir.'}};
const money=n=>'R '+n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,' ');


const SCHOOL={
person:{first:'Lerato',last:'Dlamini',no:'RHS 21-0417',prog:'Grade 11 · Class 11B',inst:'Ridgeview High School',short:'Ridgeview High',id:'0904220433081',dob:'22 Apr 2009',phone:'071 555 0921',email:'lerato.d@ridgeview.example',addr:'8 Acacia Close, Witpoort'},
courses:[
{id:'mat',name:'Mathematics',hue:'#3e60ab',pic:'mat',lect:'Mr K. Pillay',lid:'pillay',done:52,total:64,venue:'Room 14'},
{id:'phy',name:'Physical Sciences',hue:'#226775',pic:'phy',lect:'Mrs L. Venter',lid:'venter',done:40,total:56,venue:'Lab 2'},
{id:'eng',name:'English Home Language',short:'English HL',hue:'#735eb1',pic:'eng',lect:'Ms T. Mahlangu',lid:'mahlangu',done:30,total:36,venue:'Room 7'},
{id:'afr',name:'Afrikaans First Additional',short:'Afrikaans FAL',hue:'#925135',pic:'afr',lect:'Mnr P. de Bruyn',lid:'bruyn',done:28,total:34,venue:'Room 9'},
{id:'lif',name:'Life Sciences',hue:'#2e6b47',pic:'lif',lect:'Mrs B. Ndlovu',lid:'ndlovu',done:35,total:49,venue:'Lab 1'}],
tasks:[
{id:'mat-t1',c:'mat',name:'Term 3 test: Functions',type:'test',w:30,mark:58,due:dt(2026,8,20,8,0),status:'marked',rel:dt(2026,8,27)},
{id:'mat-inv',c:'mat',name:'Investigation: Measurement',type:'assignment',w:30,mark:64,due:dt(2026,9,10,8,0),status:'marked',rel:dt(2026,9,18)},
{id:'mat-hw',c:'mat',name:'Homework: Probability ex 6.3',type:'assignment',w:0,mark:null,due:dt(2026,11,3,7,30),status:'todo'},
{id:'mat-ex',c:'mat',name:'Exam preparation quiz',type:'quiz',w:40,mark:null,due:dt(2026,11,5,20,0),status:'todo',mins:30,att:'0 of 1'},
{id:'mat-q',c:'mat',name:'Probability quiz',type:'quiz',w:0,mark:null,opens:dt(2026,11,9,7,30),due:dt(2026,11,10,20,0),status:'todo',mins:20,att:'0 of 1'},
{id:'phy-pr',c:'phy',name:'Practical: Ohm\'s law',type:'practical',w:30,mark:71,due:dt(2026,8,14,8,0),status:'marked',rel:dt(2026,8,24)},
{id:'phy-t1',c:'phy',name:'Control test',type:'test',w:40,mark:47,due:dt(2026,9,3,8,0),status:'marked',rel:dt(2026,9,14),fb:'Show your formula and units every time.'},
{id:'phy-hw',c:'phy',name:'Worksheet: Electric circuits',type:'assignment',w:30,mark:null,due:dt(2026,10,28,7,30),status:'overdue',late:dt(2026,11,4,7,30)},
{id:'phy-rev',c:'phy',name:'Revision worksheet: Electricity',type:'assignment',w:0,mark:null,opens:dt(2026,11,6,7,30),due:dt(2026,11,11,7,30),status:'todo'},
{id:'eng-es',c:'eng',name:'Essay: Narrative',type:'assignment',w:35,mark:72,due:dt(2026,8,28,8,0),status:'marked',rel:dt(2026,9,7)},
{id:'eng-or',c:'eng',name:'Oral: Prepared speech',type:'practical',w:25,mark:80,due:dt(2026,10,9,8,0),status:'marked',rel:dt(2026,10,16)},
{id:'eng-lit',c:'eng',name:'Literature: Poetry essay',type:'assignment',w:40,mark:null,due:dt(2026,11,4,8,0),status:'todo'},
{id:'afr-t1',c:'afr',name:'Toets: Begripstoets',type:'test',w:50,mark:55,due:dt(2026,9,2,8,0),status:'marked',rel:dt(2026,9,9)},
{id:'afr-mo',c:'afr',name:'Mondeling',type:'practical',w:50,mark:62,due:dt(2026,10,29,8,0),status:'marked',rel:dt(2026,10,30,12,0)},
{id:'lif-pr',c:'lif',name:'Practical: Photosynthesis',type:'practical',w:40,mark:68,due:dt(2026,8,21,8,0),status:'marked',rel:dt(2026,8,31)},
{id:'lif-t1',c:'lif',name:'Control test',type:'test',w:60,mark:63,due:dt(2026,9,8,8,0),status:'marked',rel:dt(2026,9,15)}],
units:{mat:[['Exponents and surds',8,8],['Equations and inequalities',9,9],['Number patterns',6,6],['Analytical geometry',10,10],['Functions',10,10],['Trigonometry',9,7],['Measurement',6,2],['Probability',6,0,'Opens after Trigonometry']],
phy:[['Vectors in two dimensions',7,7],['Newton\'s laws',10,10],['Atomic combinations',8,8],['Intermolecular forces',7,7],['Electrostatics',5,5],['Electric circuits',9,3],['Energy and chemical change',10,0,'Opens after Electric circuits']],
eng:[['Comprehension',6,6],['Summary writing',5,5],['Narrative essays',7,7],['Language structures',6,6],['Poetry',8,6],['Setwork drama',4,0,'Opens after Poetry']],
afr:[['Begrip',6,6],['Opsomming',5,5],['Taalstrukture',8,8],['Mondeling',5,5],['Letterkunde',6,4],['Opstel',4,0,'Opens after Letterkunde']],
lif:[['Microorganisms',7,7],['Plant diversity',7,7],['Photosynthesis',8,8],['Animal nutrition',7,7],['Cellular respiration',8,6],['Human impact',12,0,'Opens after Cellular respiration']]},
classes:[[1,'mat','07:45','08:30','Lesson'],[1,'eng','08:30','09:15','Lesson'],[1,'phy','10:00','11:30','Double lesson'],[2,'afr','07:45','08:30','Les'],[2,'lif','09:15','10:00','Lesson'],[2,'mat','11:30','12:15','Lesson'],[3,'phy','07:45','08:30','Lesson'],[3,'eng','10:00','10:45','Lesson'],[4,'mat','07:45','09:15','Double lesson'],[5,'lif','08:30','10:00','Practical']],
exams:[['mat',dt(2026,11,12,8,0),'3 h','School hall','Desk 31'],['phy',dt(2026,11,16,8,0),'3 h','School hall','Desk 31'],['eng',dt(2026,11,18,8,0),'2.5 h','School hall','Desk 31'],['lif',dt(2026,11,20,8,0),'2.5 h','School hall','Desk 31'],['afr',dt(2026,11,24,8,0),'2 h','School hall','Desk 31'],['phy',dt(2026,11,4,7,45),'45 min','Lab 2','','test']],
events:[[dt(2026,10,16,8,0),'Sports day','Sports field','event'],[dt(2026,10,30,18,0),'Grade 12 valedictory','School hall','event'],[dt(2026,11,6),'Civvies day','All grades','event'],[dt(2026,11,12),'Final exams begin','Until 26 Nov','event'],[dt(2026,11,27,18,0),'Prize-giving evening','School hall','event'],[dt(2026,12,1,7,30),'Sports awards breakfast','School hall','event'],[dt(2026,12,3,18,30),'Carols evening','Quad','event'],[dt(2026,12,4,12,0),'Report cards','From the class teacher','event'],[dt(2026,12,9,12,0),'School closes','','closed'],[dt(2027,1,14,7,30),'School opens for 2027','','closed'],[dt(2027,1,29),'Grade 9 camp','Magaliesberg, 3 days','event'],[dt(2027,2,4,18,0),'Parent evening','Classrooms','event']]
};

const SIPHO={...SCHOOL,
person:{...SCHOOL.person,first:'Sipho',no:'RHS 24-0912',prog:'Grade 9 · Class 9D',id:'1203155123087',dob:'15 Mar 2012',phone:'071 555 0934',email:'sipho.d@ridgeview.example'},
courses:[
{id:'m9',name:'Mathematics',hue:'#3e60ab',pic:'mat',lect:'Ms Ferreira',lid:'ferreira',done:29,total:36,venue:'Room 3'},
{id:'n9',name:'Natural Sciences',hue:'#226775',pic:'nat',lect:'Mr Mokoena',lid:'mokoena',done:20,total:32,venue:'Lab 3'},
{id:'e9',name:'English Home Language',short:'English HL',hue:'#735eb1',pic:'eng',lect:'Ms T. Mahlangu',lid:'mahlangu',done:22,total:28,venue:'Room 7'},
{id:'a9',name:'Afrikaans First Additional',short:'Afrikaans FAL',hue:'#925135',pic:'afr',lect:'Mnr P. de Bruyn',lid:'bruyn',done:17,total:25,venue:'Room 9'},
{id:'t9',name:'Technology',hue:'#424c59',pic:'tec',lect:'Mr Smit',lid:'smit',done:15,total:21,venue:'Workshop'},
{id:'c9',name:'Creative Arts',hue:'#84333d',pic:'art',lect:'Ms Botha',lid:'botha',done:16,total:20,venue:'Art room'}],
tasks:[
{id:'m9-t1',c:'m9',name:'Term 3 test: Exponents',type:'test',w:30,mark:58,due:dt(2026,8,21,8,0),status:'marked',rel:dt(2026,8,28)},
{id:'m9-inv',c:'m9',name:'Investigation: Integers',type:'assignment',w:30,mark:64,due:dt(2026,9,11,8,0),status:'marked',rel:dt(2026,9,18)},
{id:'m9-hw',c:'m9',name:'Exercise 4.2: Algebraic expressions',type:'assignment',w:0,mark:null,due:dt(2026,11,3,7,30),status:'todo'},
{id:'m9-q',c:'m9',name:'Equations quiz',type:'quiz',w:40,mark:null,opens:dt(2026,11,9,7,30),due:dt(2026,11,10,20,0),status:'todo',mins:20,att:'0 of 1'},
{id:'n9-t1',c:'n9',name:'Control test',type:'test',w:40,mark:41,due:dt(2026,9,4,8,0),status:'marked',rel:dt(2026,9,15),fb:'Read each question twice and label your diagrams.'},
{id:'n9-pr',c:'n9',name:'Practical: Looking at cells',type:'practical',w:30,mark:48,due:dt(2026,8,19,8,0),status:'marked',rel:dt(2026,8,27)},
{id:'n9-po',c:'n9',name:'Poster: Food chains',type:'assignment',w:30,mark:null,due:dt(2026,10,29,7,30),status:'overdue',late:dt(2026,11,5,7,30)},
{id:'e9-es',c:'e9',name:'Essay: Narrative',type:'assignment',w:35,mark:64,due:dt(2026,8,27,8,0),status:'marked',rel:dt(2026,9,4)},
{id:'e9-or',c:'e9',name:'Oral: Prepared speech',type:'practical',w:25,mark:69,due:dt(2026,10,14,8,0),status:'marked',rel:dt(2026,10,21)},
{id:'e9-bk',c:'e9',name:'Assignment: Book review',type:'assignment',w:40,mark:null,due:dt(2026,11,10,8,0),status:'todo'},
{id:'a9-t1',c:'a9',name:'Toets: Begripstoets',type:'test',w:50,mark:46,due:dt(2026,9,3,8,0),status:'marked',rel:dt(2026,9,10)},
{id:'a9-mo',c:'a9',name:'Mondeling',type:'practical',w:50,mark:52,due:dt(2026,10,22,8,0),status:'marked',rel:dt(2026,10,28,12,0)},
{id:'t9-t1',c:'t9',name:'Term 3 test: Structures',type:'test',w:30,mark:70,due:dt(2026,8,26,8,0),status:'marked',rel:dt(2026,9,2)},
{id:'t9-pr',c:'t9',name:'Practical: Lever model',type:'practical',w:40,mark:77,due:dt(2026,10,8,8,0),status:'marked',rel:dt(2026,10,15)},
{id:'t9-br',c:'t9',name:'Bridge design sketch',type:'assignment',w:30,mark:null,due:dt(2026,11,6,7,30),status:'todo'},
{id:'c9-ar',c:'c9',name:'Artwork: Self-portrait',type:'practical',w:50,mark:84,due:dt(2026,9,8,8,0),status:'marked',rel:dt(2026,9,16)},
{id:'c9-pe',c:'c9',name:'Performance: Short scene',type:'practical',w:50,mark:78,due:dt(2026,10,20,8,0),status:'marked',rel:dt(2026,10,27)}],
units:{m9:[['Integers',7,7],['Exponents',8,8],['Algebraic expressions',9,9],['Equations',7,5],['Straight-line geometry',5,0,'Opens after Equations']],
n9:[['Cells',8,8],['Atoms and compounds',8,8],['Food chains',8,4],['Forces',8,0,'Opens after Food chains']],
e9:[['Comprehension',6,6],['Summary writing',5,5],['Narrative essays',7,7],['Language structures',6,4],['Drama',4,0,'Opens after Language structures']],
a9:[['Begrip',6,6],['Opsomming',5,5],['Taalstrukture',8,6],['Letterkunde',6,0,'Opens after Taalstrukture']],
t9:[['Structures',7,7],['Levers and gears',7,7],['Electrical systems',7,1]],
c9:[['Colour and shade',6,6],['Rhythm and beat',7,7],['Drama skills',7,3]]},
classes:[[1,'n9','07:45','08:30','Lesson'],[1,'m9','08:30','09:15','Lesson'],[1,'e9','10:00','10:45','Lesson'],[2,'m9','07:45','08:30','Lesson'],[2,'t9','10:00','11:30','Workshop'],[3,'a9','07:45','08:30','Les'],[3,'c9','09:15','10:45','Studio'],[3,'n9','11:30','12:15','Lesson'],[4,'e9','07:45','08:30','Lesson'],[4,'m9','10:00','10:45','Lesson'],[5,'t9','07:45','08:30','Lesson'],[5,'a9','10:00','10:45','Les']],
exams:[['m9',dt(2026,11,12,11,0),'2 h','School hall','Desk 74'],['n9',dt(2026,11,16,11,0),'2 h','School hall','Desk 74'],['e9',dt(2026,11,18,11,0),'2 h','School hall','Desk 74'],['t9',dt(2026,11,20,11,0),'1.5 h','School hall','Desk 74'],['a9',dt(2026,11,24,11,0),'1.5 h','School hall','Desk 74'],['c9',dt(2026,11,25,11,0),'1 h','School hall','Desk 74'],['m9',dt(2026,11,5,10,0),'45 min','Room 3','','test']]
};

const FIRST=['Ayanda','Kabelo','Zanele','Thabo','Pieter','Amahle','Sibusiso','Lindiwe','Ruan','Keabetswe','Jayden','Mpho','Tshepo','Nomsa','Liam','Palesa','Karabo','Refilwe','Bongani','Michelle','Lwazi','Neo','Ofentse','Tumelo','Boitumelo','Kgothatso','Hannah','Siyabonga','Precious','Dineo','Johan','Aaliyah','Lesedi'];
const SUR=['Mokoena','Nkosi','Khumalo','Molefe','Sithole','van der Merwe','Ndlovu','Dube','Mahlaba','Botha','Moloi','Naidoo','Pretorius','Zulu','Mabaso','Masilela','Mthembu','Nel','Radebe','Shabalala','Kekana','Maseko','Tshabalala','Coetzee'];
const KNOWN={'8A':['Johan van der Merwe'],'9A':['Lindiwe Zulu'],'10B':['Hannah van der Merwe','Hannah Pretorius'],'11A':['Karabo Molefe','Bongani Zulu'],'11B':['Ayanda Mokoena','Kabelo Molefe'],'12A':['Aaliyah Naidoo'],'12B':['Ruan Pretorius','Ruan Nel']};
const USED=new Set(Object.values(KNOWN).flat());
const mates=(n,seed,k)=>{const l=[...(KNOWN[k]||[])];for(let i=0;l.length<n;i++){let j=i*5+seed*3,x;do x=FIRST[(i*7+seed)%FIRST.length]+' '+SUR[j++%SUR.length];while(USED.has(x));USED.add(x);l.push(x)}return l.sort()};
const CLASSES={'8A':['Mrs L. Venter','Room 1',31,9],'8B':['Mr Smit','Workshop',29,12],'9A':['Mr Mokoena','Lab 3',32,15],'9D':['Ms Ferreira','Room 3',33,5],'10A':['Mrs B. Ndlovu','Lab 1',30,18],'10B':['Mnr P. de Bruyn','Room 9',28,21],'11A':['Mr K. Pillay','Room 14',36,24],'11B':['Ms T. Mahlangu','Room 7',30,2],'12A':['Mrs L. Venter','Lab 2',27,27],'12B':['Ms Botha','Art room',25,30]};
Object.entries(CLASSES).forEach(([k,v])=>{CLASSES[k]={name:'Class '+k,teacher:v[0],room:v[1],mates:mates(v[2],v[3],k),tt:[]}});
const mask=n=>{const p=n.split(' '),f=p.shift(),s=p.join(' ');return f+' '+s.slice(0,3)+'•'.repeat(Math.max(2,s.length-3))};

const KIDS=[{id:'lerato',name:'Lerato',grade:'Grade 11 · 11B',cls:'11B',data:SCHOOL,abs:[9],why:{9:'Sick note received'},lates:[],report:'A hard-working term. Keep the same focus in Physical Sciences.',rank:{cls:[4,31],gr:[6,67],star:'Top 10% of Grade 11'},honours:['colours','top']},
{id:'sipho',name:'Sipho',grade:'Grade 9 · 9D',cls:'9D',data:SIPHO,abs:[2,5,11,16],why:{2:'Sick note received',5:'Doctor or dentist',11:'Family matter'},lates:[7,13],report:'Sipho is settling in well. More effort with homework, please.',rank:{cls:[14,34],gr:[31,67],star:''},honours:[]}];
const FAMILY={
awards:[{k:'lerato',t:'Top 3 in Grade 11 English',d:'Term 3, 2026'},{k:'sipho',t:'Best Technology project',d:'Term 2, 2026'},{k:'lerato',t:'Academic colours',d:'Prize-giving 2025'}],
albums:[
{cat:'events',who:'Lerato Dlamini',t:'Sports day',d:dt(2026,10,16),place:'Ridgeview sports field',imgs:['finish','hug','race2','race5']},
{cat:'events',who:'Sipho Dlamini',t:'Sports day',d:dt(2026,10,16),place:'Ridgeview sports field',imgs:['race','race4','race3']},
{cat:'events',who:'Lerato Dlamini',t:'First day of school',d:dt(2026,1,14),place:'Ridgeview High',imgs:['mates1','girl','mates3','hands']},
{cat:'events',who:'Sipho Dlamini',t:'First day of school',d:dt(2026,1,14),place:'Ridgeview High',imgs:['class1','desk','mates4']},
{cat:'events',who:'Lerato Dlamini',t:'Prize-giving evening',d:dt(2025,11,28),place:'School hall',imgs:['hall','trophy','crowd']},
{cat:'events',who:'Sipho Dlamini',t:'Grade 7 class photos',d:dt(2024,8,22),place:'Witpoort Primary',imgs:['mates2','class2','class3','pals1','class4','pals2']},
{cat:'events',who:'Sipho Dlamini',t:'Grade 5 fun day',d:dt(2022,9,16),place:'Witpoort Primary',imgs:['fun3','fun2','fun5','fun4','fun1']},
{cat:'events',who:'Lerato Dlamini',t:'Grade 4 fun day',d:dt(2019,9,13),place:'Witpoort Primary',imgs:['fun4','fun1','fun2','fun3','fun5']},
{cat:'grad',who:'Sipho Dlamini',t:'Grade 7 graduation',d:dt(2024,11,27),place:'Witpoort Primary',imgs:['party','hats']},
{cat:'grad',who:'Lerato Dlamini',t:'Grade 7 graduation',d:dt(2022,11,25),place:'Witpoort Primary',imgs:['toss','hats']},
{cat:'grad',who:'Lerato Dlamini',t:'Grade R graduation',d:dt(2015,11,27),place:'Witpoort Primary',imgs:['gradr1','gradr2','gradr3','gradr4','gradr5']},
{cat:'extra',act:'Choir',who:'Lerato Dlamini',k:['lerato'],t:'Spring concert',d:dt(2026,9,12),place:'School hall',imgs:['choir1','choir5','choir4','choir2','choir3','choir7','choir6']},
{cat:'extra',act:'Hockey',who:'Lerato Dlamini',k:['lerato'],t:'1st team vs St Mary\'s',d:dt(2026,8,9),place:'St Mary\'s (away)',imgs:['hockey2','hockey4','hockey3','hockey5','hockey6','hockey7']},
{cat:'extra',act:'Rugby',who:'Sipho Dlamini',k:['sipho'],t:'U14 festival',d:dt(2026,5,2),place:'Ridgeview (home)',imgs:['huddle','line','fend','pickup']},
{cat:'extra',act:'Rugby',who:'Sipho Dlamini',k:['sipho'],t:'U14A vs Waterkloof',d:dt(2026,3,14),place:'Waterkloof (away)',imgs:['maul','ruck','carry','tackle1','tackle2']}]};
const CATS={events:'Events',grad:'Graduations',extra:'Extracurricular'};
const FIT=['XS','S','M','L','XL'],NUM=['30','32','34','36','38'];
const it=(sec,n,p,img,x={})=>({sec,n,p,img,...x});
const SHOP={
gear:[
it('Wear it','Hoodie',420,'1685354218056-cb10c98b8c88',{sizes:FIT,name:1,promo:{tag:'New for 2026'}}),it('Wear it','Beanie',120,'1576529598261-96e376f6aabb'),it('Wear it','Cap',160,'1663280419473-f650ee0fd0b9'),it('Wear it','Supporters\' scarf',180,'1609803384069-19f3e5a70e75'),it('Wear it','Crest socks',75,'1640026199235-c24aa417b552',{sizes:['2–5','6–8','9–12']}),
it('Pins','Crest pin',35,'crestPin'),it('Pins','Matric 2026 pin',45,'classPin'),it('Pins','Choir pin',35,'choirPin'),it('Pins','Hockey pin',35,'hockeyPin'),it('Pins','Rugby pin',35,'rugbyPin'),
it('Carry it','Steel bottle',190,'1602143407151-7111542de6e8',{name:1}),it('Carry it','Mug',110,'1650959858546-d09833d5317b',{name:1}),it('Carry it','Tag and lanyard',45,'1783120947325-56ae2d32b98e'),it('Carry it','Keyring',40,'1727154085760-134cc942246e'),it('Carry it','Notebook',85,'1672928386554-c48b7bba5268'),it('Carry it','Graduation bear',220,'1784985623861-62e41c638a23')],
honours:[
it('Prefects','Prefect blazer',780,'1517598024396-46c53fb391a1',{sizes:NUM,need:'prefect'}),it('Prefects','Prefect tie',140,'1598033129183-c4f50c736f10',{need:'prefect'}),it('Prefects','Prefect badge',95,'1566827886031-7d0f288f76ed',{need:'prefect'}),it('Prefects','House captain badge',95,'houseBadge',{need:'prefect'}),
it('Academic colours','Colours blazer',820,'1593032580308-d4bafafc4f28',{sizes:NUM,need:'colours',promo:{tag:''}}),it('Academic colours','Colours tie',140,'1777457728473-c6e76ae2a90f',{need:'colours'}),it('Academic colours','Colours badge',95,'coloursBadge',{need:'colours'}),it('Academic colours','Top 10% pin',60,'topPin',{need:'top'}),
it('Sport colours','Sport colours badge',95,'sportBadge',{need:'sport'})],
uniform:[
it('Every day','Blazer',650,'1727300805079-9c9ef920c75a',{sizes:NUM}),it('Every day','School shirt',180,'1621773881532-fe65715b5137',{sizes:NUM}),it('Every day','School jersey',290,'1786539468825-46c3b2b22f77',{sizes:FIT}),it('Every day','School trousers',260,'1718252540511-e958742e4165',{sizes:NUM}),it('Every day','School tie',95,'1665409859384-b71a8a0b5a2c'),it('Every day','School bag',420,'1765516833058-c322c800fee1'),
it('Sport','Match jersey',340,'1776269025192-b812d8793d89',{sizes:FIT,name:1}),it('Sport','Sport socks',75,'1640025867572-f6b3a8410c81',{sizes:['2–5','6–8','9–12']})],
cafe:[
it('Meals','Burger and chips',62,'1551782450-a2132b4ba21d',{promo:{tag:'Today’s special'}}),it('Meals','Chicken wrap',38,'1626700051175-6818013e1d4f'),it('Meals','Toasted cheese',25,'1528736235302-52922df5c122'),
it('Snacks','Chocolate muffin',22,'1616151030755-76f6cd987a06'),it('Snacks','Fruit cup',18,'1568308853224-1f17b4084076'),
it('Drinks','Berry smoothie',32,'1582885225026-fd83adcca406'),it('Drinks','Orange juice',12,'1587015990127-424b954e38b5'),it('Drinks','Water',10,'1616118132534-381148898bb4')],
stationery:[
it('Basics','Maths set',65,'1789369136673-1d585b2cfa62'),it('Basics','Exam pad',35,'1531346878377-a5be20888e57'),it('Basics','Black pens, pack of 5',25,'1583485088034-697b5bc54ccd'),it('Basics','Calculator',340,'1587145820266-a5951ee6f620')]
};
const NEED={prefect:'Prefects only',colours:'Colours holders only',top:'Top 10% only',sport:'Sport colours only'};
const SHOPCATS=[['stationery','Stationery','1789369136673-1d585b2cfa62'],['uniform','Uniform','1727300805079-9c9ef920c75a'],['gear','Merch','1685354218056-cb10c98b8c88'],['cafe','Cafe','1551782450-a2132b4ba21d'],['honours','Honours','coloursBadge']];
const SHOPHUE={stationery:'#3f5878',uniform:'#3b4759',gear:'#1f5241',cafe:'#7a4b35',honours:'#6b323d'};
const LESSONS={
'Exponents and surds':{k:['When you multiply powers with the same base, add the exponents: 2³ × 2² = 2 to the power 5.','When you divide powers with the same base, subtract the exponents.','A power of zero always gives 1, as long as the base is not zero.','A surd is a root that does not work out exactly. Simplify it by taking out the largest perfect square.'],q:[['Simplify 3² × 3³.','3 to the power 5, which is 243.'],['Simplify the square root of 50.','5 times the square root of 2.'],['Work out 7 to the power 0, plus 4².','1 + 16 = 17.']]},
'Equations and inequalities':{k:['Get everything on one side first, so the equation equals zero.','Factorise if you can. If you cannot, use the quadratic formula.','When you multiply or divide an inequality by a negative number, turn the sign around.','Always check your answers in the first equation.'],q:[['Solve x² - 5x + 6 = 0.','x = 2 or x = 3.'],['Solve 2x + 3 > 11.','x > 4.'],['Solve -3x < 9.','x > -3. The sign turns around.']]},
'Number patterns':{k:['In a linear pattern, the first difference is always the same.','In a quadratic pattern, the second difference is always the same.','The general term of a quadratic pattern is an² + bn + c, where a is half the second difference.'],q:[['Give the next term: 4, 7, 10, 13.','16.'],['Find the second difference: 2, 5, 10, 17.','The first differences are 3, 5, 7, so the second difference is 2.'],['Find the 10th term of n² + 1.','101.']]},
'Analytical geometry':{k:['Gradient is the change in y divided by the change in x.','Parallel lines have equal gradients.','The gradients of perpendicular lines multiply to give -1.','The midpoint is the average of the two x values and the average of the two y values.'],q:[['Find the gradient from (1; 2) to (3; 8).','6 ÷ 2 = 3.'],['Find the midpoint of (0; 4) and (6; 10).','(3; 7).'],['A line has gradient 2. What is the gradient of a line perpendicular to it?','-½.']]},
'Functions':{k:['The graph of y = a(x - p)² + q turns at the point (p; q).','If a is positive the parabola opens up. If a is negative it opens down.','Find the y-intercept by letting x = 0, and the x-intercepts by letting y = 0.'],q:[['Give the turning point of y = (x - 2)² + 3.','(2; 3).'],['Find the y-intercept of y = x² - 4x + 1.','1.'],['Does y = -2x² + 5 open up or down?','Down, because a is negative.']]},
'Trigonometry':{k:['Sine is the opposite side divided by the hypotenuse.','Cosine is the adjacent side divided by the hypotenuse.','Tangent is the opposite side divided by the adjacent side.','Pick the ratio that links the side you know with the side you want.'],q:[['The hypotenuse is 10 cm and the angle is 30°. Find the opposite side.','10 × sin 30° = 5 cm.'],['A 6 m ladder leans at 60° to the ground. How high does it reach?','6 × sin 60° = 5.2 m.'],['What is tan 45°?','1.']]},
'Measurement':{k:['Volume of a prism is the area of the base times the height.','Volume of a cylinder is pi × r² × h.','Surface area is the total area of every outside face.','If every side is doubled, the area is 4 times bigger and the volume 8 times bigger.'],q:[['Find the volume of a box 4 cm by 3 cm by 5 cm.','60 cm³.'],['Find the volume of a cylinder with r = 2 cm and h = 7 cm.','About 88 cm³.'],['Find the surface area of a cube with sides of 3 cm.','6 × 9 = 54 cm².']]},
'Probability':{k:['Probability is the number of ways you want, divided by all the ways possible.','Two events are mutually exclusive when they cannot happen together.','Two events are independent when one does not change the other. Then you multiply their probabilities.'],q:[['A die is rolled once. Find the probability of a number greater than 4.','2 out of 6, which is 1 in 3.'],['A coin is tossed twice. Find the probability of two heads.','½ × ½ = ¼.'],['A bag has 3 red and 5 blue balls. Find the probability of picking blue.','5 in 8.']]},
'Vectors in two dimensions':{k:['A vector has a size and a direction. A scalar only has a size.','Break a slanted vector into a horizontal part and a vertical part.','The horizontal part is F cos of the angle, and the vertical part is F sin of the angle.'],q:[['A 10 N force acts at 60° to the horizontal. Find the horizontal part.','10 × cos 60° = 5 N.'],['Is speed a vector or a scalar?','A scalar.'],['Forces of 3 N east and 4 N north act together. Find the resultant size.','5 N.']]},
'Newton\'s laws':{k:['First law: an object keeps doing what it is doing until a net force acts on it.','Second law: net force = mass × acceleration.','Third law: every force has an equal force in the opposite direction, on the other object.'],q:[['A 5 kg box accelerates at 2 m/s². Find the net force.','10 N.'],['A net force of 12 N acts on 4 kg. Find the acceleration.','3 m/s².'],['Why do you move forward when a car brakes?','Your body keeps moving until a force stops it. That is the first law.']]},
'Atomic combinations':{k:['Atoms bond to fill their outer energy level.','In a covalent bond, two atoms share electrons.','Electronegativity tells you how strongly an atom pulls the shared electrons.'],q:[['How many bonds does carbon form?','Four.'],['Is the bond in O2 polar?','No. Both atoms pull equally.'],['What shape is a water molecule?','Bent, or angular.']]},
'Intermolecular forces':{k:['Intermolecular forces act between molecules. They are weaker than the bonds inside them.','Hydrogen bonds are the strongest kind.','Stronger forces mean a higher boiling point.'],q:[['Which has the higher boiling point, water or methane?','Water, because it has hydrogen bonds.'],['Name the force between non-polar molecules.','London forces.'],['Why does ice float?','Hydrogen bonds hold the molecules further apart, so ice is less dense.']]},
'Electrostatics':{k:['Like charges repel and unlike charges attract.','Coulomb\'s law: the force gets smaller with the square of the distance.','An electric field points in the direction a positive charge would move.'],q:[['The distance between two charges is doubled. What happens to the force?','It becomes 4 times smaller.'],['Two negative charges are close together. What happens?','They repel.'],['Give the unit of charge.','The coulomb, C.']]},
'Electric circuits':{k:['Ohm\'s law: V = I × R.','In series, the current is the same everywhere and the resistances add up.','In parallel, the voltage is the same across every branch.','Always write the formula first, and give units with your answer.'],q:[['A 12 V battery is connected to a 4 ohm resistor. Find the current.','I = V ÷ R = 3 A.'],['Resistors of 2, 3 and 5 ohms are in series. Find the total.','10 ohms.'],['Two 6 ohm resistors are in parallel. Find the total.','3 ohms.']]},
'Comprehension':{k:['Read the questions before you read the passage.','Answer in full sentences unless the question says otherwise.','The marks tell you how many points to make.'],q:[['What is the difference between a fact and an opinion?','A fact can be proved. An opinion is what someone believes.'],['What does it mean to infer?','To work something out from clues in the text.'],['A question is worth 3 marks. How many points should you make?','Three.']]},
'Summary writing':{k:['Find the main idea of each paragraph.','Use your own words and leave out examples.','Write the number of words you used at the end.'],q:[['Should a summary include your opinion?','No.'],['What should you leave out?','Examples, repetition and quotations.'],['How many points are usually needed for a 7-point summary?','Seven, one for each main idea.']]},
'Narrative essays':{k:['Start in the middle of the action.','Show how a character feels through what they do.','Keep the same tense from beginning to end.','End with a change: something your character now knows or feels.'],q:[['Rewrite so that it shows: She was nervous.','For example: She folded the paper until it would not fold again.'],['What is a first-person narrator?','A character who tells the story using I.'],['Name the three parts of a story.','Beginning, middle and end.']]},
'Language structures':{k:['The subject and the verb must agree.','Active voice says who does the action first.','Use an apostrophe for possession and for letters left out.'],q:[['Correct this: The boys is here.','The boys are here.'],['Change to passive: Thabo kicked the ball.','The ball was kicked by Thabo.'],['Which is right: its colour or it\'s colour?','Its colour.']]},
'Poetry':{k:['Read the poem aloud twice before you answer anything.','Imagery paints a picture. Ask which of your senses it uses.','Say what the poet does, then what effect it has.','Quote the exact words, and keep quotations short.'],q:[['What is a metaphor?','It says one thing is another, without like or as.'],['What is the effect of short lines?','They can slow the reader down or make a moment feel sudden.'],['What is the tone of a poem?','The poet\'s attitude or feeling.']]},
'Begrip':{k:['Lees eers die vrae en dan die teks.','Antwoord in volsinne.','Soek sleutelwoorde in die vraag en in die teks.'],q:[['Wat is \'n feit?','Iets wat bewys kan word.'],['Wat beteken die woord vlugtig?','Vinnig, of kort van duur.'],['Gee \'n sinoniem vir bly.','Gelukkig.']]},
'Opsomming':{k:['Soek die hoofgedagte van elke paragraaf.','Skryf in jou eie woorde.','Tel jou woorde en skryf die getal onderaan.'],q:[['Mag jy voorbeelde insluit?','Nee.'],['Mag jy jou eie mening gee?','Nee.'],['Waar skryf jy die getal woorde?','Onderaan die opsomming.']]},
'Taalstrukture':{k:['In die verlede tyd kry die meeste werkwoorde ge-.','Die ontkenning gebruik twee keer nie.','Die lydende vorm gebruik word of is.'],q:[['Skryf in die verlede tyd: Ek speel sokker.','Ek het sokker gespeel.'],['Skryf in die ontkenning: Sy is hier.','Sy is nie hier nie.'],['Gee die meervoud van boek.','Boeke.']]},
'Mondeling':{k:['Praat stadig en duidelik.','Kyk na jou gehoor.','Gebruik kort notas en moenie alles lees nie.'],q:[['Hoe begin jy \'n toespraak?','Met \'n vraag, \'n feit of \'n kort storie.'],['Hoe lank moet jy praat?','Twee tot drie minute.'],['Wat doen jy as jy iets vergeet?','Haal asem, kyk na jou notas en gaan aan.']]},
'Letterkunde':{k:['Weet wie die hoofkarakters is en wat hulle wil hê.','Die tema is die boodskap van die storie.','Gebruik altyd bewyse uit die teks.'],q:[['Wat is die tema van \'n verhaal?','Die boodskap of hoofgedagte.'],['Wat is die ruimte?','Waar en wanneer die storie gebeur.'],['Wat is \'n verteller?','Die een wat die storie vertel.']]},
'Microorganisms':{k:['Viruses are not cells. They need a host to multiply.','Bacteria are single cells without a nucleus.','Antibiotics work against bacteria, not against viruses.'],q:[['Why will antibiotics not cure flu?','Flu is caused by a virus.'],['Name one useful bacterium.','For example, the bacteria that turn milk into yoghurt.'],['How does washing your hands help?','It removes germs before they can enter the body.']]},
'Plant diversity':{k:['Mosses have no true roots and need water to reproduce.','Ferns have veins but no seeds.','Pine trees have seeds in cones. Flowering plants have seeds inside fruit.'],q:[['Which group has seeds inside a fruit?','Flowering plants.'],['Why do mosses stay small?','They have no veins to carry water.'],['Name one plant that makes cones.','A pine tree.']]},
'Photosynthesis':{k:['Plants use light, carbon dioxide and water to make glucose and oxygen.','It happens in the chloroplasts, which hold green chlorophyll.','More light, carbon dioxide or warmth speeds it up, but only to a point.'],q:[['Name the gas that plants give off in the light.','Oxygen.'],['Which chemical tests for starch?','Iodine. It turns blue-black.'],['Why is a plant kept in the dark before a starch test?','So that it uses up the starch already in its leaves.']]},
'Animal nutrition':{k:['Digestion breaks large molecules into small ones that can enter the blood.','Most food is absorbed in the small intestine.','Villi give the intestine a very large surface.'],q:[['Where does the digestion of starch begin?','In the mouth.'],['What does bile do?','It breaks fat into small drops.'],['How do villi help?','They give more surface for food to be absorbed.']]},
'Cellular respiration':{k:['Cells break down glucose to release energy.','With oxygen, the cell gets much more energy, and makes carbon dioxide and water.','Without oxygen, muscles make lactic acid.','It mostly happens in the mitochondria.'],q:[['Name the part of the cell where it mostly happens.','The mitochondrion.'],['Why do muscles burn during a sprint?','They make lactic acid when there is too little oxygen.'],['What is the energy carrier called?','ATP.']]},
'Integers':{k:['Integers are whole numbers, and they can be negative.','Two negatives multiplied together give a positive.','Subtracting a negative is the same as adding.'],q:[['Work out -7 + 12.','5.'],['Work out -4 × -6.','24.'],['Work out 3 - (-5).','8.']]},
'Exponents':{k:['An exponent tells you how many times to multiply a number by itself.','When you multiply powers with the same base, add the exponents.','Any number except zero to the power 0 is 1.'],q:[['Work out 2 to the power 5.','32.'],['Simplify x² × x³.','x to the power 5.'],['Work out 9 to the power 0.','1.']]},
'Algebraic expressions':{k:['Only add terms that have the same letters and powers.','Multiply every term in the bracket by the number outside it.','To factorise, take out what every term has in common.'],q:[['Simplify 3a + 5b + 2a.','5a + 5b.'],['Expand 4(x - 3).','4x - 12.'],['Factorise 6y + 9.','3(2y + 3).']]},
'Equations':{k:['Do the same thing to both sides.','Get the letters on one side and the numbers on the other.','Put your answer back in to check it.'],q:[['Solve x + 7 = 12.','x = 5.'],['Solve 3x - 4 = 11.','x = 5.'],['Solve 2(x + 1) = 10.','x = 4.']]},
'Cells':{k:['All living things are made of cells.','The nucleus controls the cell.','Plant cells have a cell wall and chloroplasts. Animal cells do not.'],q:[['Which part controls the cell?','The nucleus.'],['Name one thing only plant cells have.','A cell wall, or chloroplasts.'],['What instrument do we use to see cells?','A microscope.']]},
'Atoms and compounds':{k:['Everything is made of atoms.','An element has only one kind of atom.','A compound has two or more kinds of atoms joined together.'],q:[['Is water an element or a compound?','A compound.'],['Which atoms are in CO2?','One carbon and two oxygen.'],['Give the symbol for sodium.','Na.']]},
'Food chains':{k:['A food chain shows who eats whom, and the arrow points to the eater.','It always starts with a plant, called the producer.','Energy is lost at every step, so chains are short.'],q:[['Name the producer: grass, zebra, lion.','Grass.'],['What does the arrow show?','Where the energy goes.'],['What happens to lions if the zebras disappear?','They have less food, so there will be fewer lions.']]},
'Structures':{k:['A structure must be strong, stiff and stable.','Triangles make a frame much stiffer.','Tension pulls and compression pushes.'],q:[['Why do bridges use triangles?','Triangles do not change shape easily.'],['Which force acts in a rope that is pulled?','Tension.'],['Name one shell structure.','For example, an egg or a helmet.']]},
'Levers and gears':{k:['A lever turns on a fixed point called the fulcrum.','A longer effort arm makes the work easier.','Two gears that touch turn in opposite directions.'],q:[['What is the fixed point of a lever called?','The fulcrum.'],['A small gear drives a big gear. Does the big gear turn faster or slower?','Slower.'],['Name a lever in your kitchen.','For example, a bottle opener.']]},
'Electrical systems':{k:['A circuit must be closed before current can flow.','A switch opens and closes the circuit.','Resistors limit the current.'],q:[['What does a switch do?','It opens and closes the circuit.'],['What does a cell give the circuit?','Energy.'],['Why does a bulb go off when a wire is loose?','The circuit is open.']]},
'Colour and shade':{k:['The primary colours are red, yellow and blue.','Add white to make a tint and black to make a shade.','Colours opposite each other on the wheel stand out most.'],q:[['Which colours make green?','Blue and yellow.'],['What is a tint?','A colour mixed with white.'],['What is the opposite of blue on the wheel?','Orange.']]},
'Rhythm and beat':{k:['The beat is steady, like a heartbeat.','Rhythm is the pattern of long and short sounds.','Tempo is how fast or slow the music goes.'],q:[['What is tempo?','The speed of the music.'],['How many beats are in a bar of 4/4?','Four.'],['What is the difference between beat and rhythm?','The beat stays steady. The rhythm changes.']]},
'Drama skills':{k:['Your voice, face and body all tell the story.','Face the audience and speak to the back row.','Listen to the other actors and react.'],q:[['Name three tools an actor uses.','Voice, face and body.'],['What is a monologue?','A long speech by one character.'],['Why should you not turn your back on the audience?','They cannot see your face or hear you well.']]}
};
const TASKDOC={
'mat-t1':['Functions'],'mat-inv':['Measurement'],'mat-hw':['Probability'],'phy-pr':['Electric circuits',['Connect a battery, a resistor, an ammeter and a voltmeter as shown by your teacher.','Take five readings of voltage and current.','Draw a graph of voltage against current, and find the gradient.']],'phy-t1':['Newton\'s laws'],'phy-hw':['Electric circuits'],'phy-rev':['Electrostatics'],
'eng-es':['Narrative essays',['Write a story of 300 to 350 words. Choose ONE topic.','Topic 1: The door was never locked before.','Topic 2: A promise I could not keep.','Topic 3: The last taxi home.']],'eng-or':['Language structures',['Prepare a speech of 2 to 3 minutes on a topic you care about.','You may bring one small card with notes.','Speak to the class. Do not read to them.']],'eng-lit':['Poetry',['Choose ONE poem that we studied this term.','Explain how the poet uses imagery to show a feeling.','Write one and a half pages, and quote at least twice from the poem.','End with your own response to the poem.']],
'afr-t1':['Begrip'],'afr-mo':['Mondeling',['Berei \'n toespraak van 2 tot 3 minute voor.','Onderwerp: \'n Dag wat ek nooit sal vergeet nie.','Jy mag een klein kaartjie met notas gebruik.']],'lif-pr':['Photosynthesis',['Test a leaf that was kept in the light for starch.','Test a leaf that was kept in the dark for starch.','Draw both leaves, and explain the difference.']],'lif-t1':['Plant diversity'],
'm9-t1':['Exponents'],
'm9-inv':['Integers'],
'm9-hw':['Algebraic expressions'],
'n9-t1':['Atoms and compounds'],
'n9-pr':['Cells',['Look at an onion skin cell and a cheek cell under the microscope.','Draw both cells and label the parts.','Write down two differences.']],
'n9-po':['Food chains',['Choose a place in South Africa, such as the bushveld or the sea.','Draw a food chain with at least four living things.','Label the producer and every consumer.','Explain what happens if one of them disappears.']],
'e9-es':['Narrative essays',['Write a story of 200 to 250 words. Choose ONE topic.','Topic 1: The day the lights went out.','Topic 2: My best mistake.']],
'e9-or':['Language structures',['Prepare a speech of 2 minutes about someone you admire.','You may bring one small card with notes.']],
'e9-bk':['Comprehension',['Choose any book you read this year.','Say what it is about, without giving away the ending.','Say what you liked, what you did not like, and why.','Write one page.']],
'a9-t1':['Begrip'],
'a9-mo':['Taalstrukture',['Berei \'n toespraak van 2 minute voor.','Onderwerp: My gunsteling plek.']],
't9-t1':['Structures'],
't9-pr':['Levers and gears',['Build a working lever from cardboard and split pins.','Mark the fulcrum, the load and the effort.']],
't9-br':['Structures',['Design a bridge that can cross a gap of 40 cm.','Draw it from the front and from the side, with measurements.','Show where you use triangles, and say why.']],
'c9-ar':['Colour and shade',['Draw or paint your own face on A3 paper.','Use at least three tints and three shades.']],
'c9-pe':['Drama skills',['Work in a group of three or four.','Perform a scene of 3 minutes with a clear beginning and end.']]};
const TOPICS=['Why trigonometry?','The three ratios','Special angles','Angles of any size','Reduction formulae','Identities','Solving equations','Sine and cosine rules','Check yourself'];
LESSONS.Trigonometry.names=TOPICS;
const QS=[{q:'In a right-angled triangle, sin θ equals:',o:['adjacent ÷ hypotenuse','opposite ÷ hypotenuse','opposite ÷ adjacent','hypotenuse ÷ opposite'],a:1},{q:'What is the value of cos 60°?',o:['0','½','√3⁄2','1'],a:1},{q:'sin²θ + cos²θ equals:',o:['0','tan θ','1','2'],a:2},{q:'A fair die is rolled once. P(a number greater than 4) is:',o:['1⁄6','1⁄3','1⁄2','2⁄3'],a:1},{q:'The turning point of y = (x − 2)² + 3 is:',o:['(2; 3)','(−2; 3)','(2; −3)','(3; 2)'],a:0}];
const NEWS=[
{cat:'Exams',icon:'pen',t:'Final exams begin',by:'Principal',at:dt(2026,10,30,8,15),when:dt(2026,11,12,8,0),x:'Your exam days and desks are in the calendar. Bring two black pens and a calculator.',h:'calendar'},
{cat:'Enrolment',icon:'form',t:'Re-enrolment for 2027 closes',by:'Principal',at:dt(2026,10,30,7,45),when:dt(2026,11,30,16,0),x:'Parents/guardians confirm each child\'s place in the app.',ph:'form-reenrol'},
{cat:'Event',icon:'award',t:'Prize-giving evening',by:'Principal',at:dt(2026,10,28,10,0),when:dt(2026,11,27,18,0),x:'School hall. Families are welcome.'},
{cat:'Fundraiser',icon:'shirt',t:'Civvies day',by:'Learner council',at:dt(2026,10,27,13,20),when:dt(2026,11,6,7,30),x:'The money goes to the library fund.',px:'R10 each, under Payments. The money goes to the library fund.',ph:'payments'},
{cat:'Volunteers',icon:'users',t:'Helpers for the carols evening',by:'Parents and guardians\' association',at:dt(2026,10,26,15,0),when:dt(2026,12,3,18,30),x:'We need 12 parents/guardians to help with refreshments. Reply to the email we sent if you can help.'}];
const EXN=(id,x)=>({exam:id,x,at:dt(2026,10,19,9,0)});
const SNOTES={
mat:[{cat:'Extra class',icon:'users',t:'Extra lesson: Probability',at:dt(2026,10,30,13,10),when:dt(2026,11,4,14,30),x:'Room 14. Bring your exercise 6.3 homework.',h:'support'},{cat:'Quiz',icon:'quiz',t:'Exam preparation quiz closes',at:dt(2026,10,30,8,0),when:dt(2026,11,5,20,0),x:'30 minutes, one attempt.',h:'task-mat-ex'},EXN('mat','Topics 1 to 8. Formula sheet provided.'),{cat:'Marks',icon:'chart',t:'Investigation marks are out',at:dt(2026,9,18,14,0),x:'The memo is under Topic 7, Measurement.',h:'grades-mat'}],
phy:[{cat:'Homework',icon:'file',t:'Last chance: Electric circuits worksheet',at:dt(2026,10,29,7,50),when:dt(2026,11,4,7,30),x:'Late worksheets are still marked until then.',h:'task-phy-hw'},{cat:'Homework',icon:'file',t:'Revision worksheet opens',at:dt(2026,10,28,12,0),when:dt(2026,11,6,7,30),x:'Electricity, two pages.',h:'task-phy-rev'},EXN('phy','Data sheet provided.'),{cat:'Marks',icon:'chart',t:'Control test marks are out',at:dt(2026,9,14,15,30),x:'Show your formula and units every time.',h:'grades-phy'}],
eng:[{cat:'Homework',icon:'file',t:'Poetry essay is due',at:dt(2026,10,26,8,30),when:dt(2026,11,4,8,0),x:'One and a half pages. Quote at least twice from the poem.',h:'task-eng-lit'},EXN('eng','Bring your setwork.'),{cat:'Marks',icon:'chart',t:'Oral marks are out',at:dt(2026,10,16,13,0),x:'Well done, everyone. The class average went up.',h:'grades-eng'}],
afr:[EXN('afr','Begrip, taal en opstel.'),{cat:'Marks',icon:'chart',t:'Mondeling marks are out',at:dt(2026,10,30,12,0),x:'Baie goed gedoen!',h:'grades-afr'}],
lif:[{cat:'Practical',icon:'zap',t:'Lab practical: Osmosis',at:dt(2026,10,29,11,0),when:dt(2026,11,6,8,30),x:'Lab 1. Closed shoes, please.'},EXN('lif','Diagrams in pencil.'),{cat:'Marks',icon:'chart',t:'Control test marks are out',at:dt(2026,9,15,10,0),x:'The memo is on the class wall.',h:'grades-lif'}],
m9:[{cat:'Homework',icon:'file',t:'Exercise 4.2 is due',at:dt(2026,10,30,9,0),when:dt(2026,11,3,7,30),x:'Show every step.',h:'task-m9-hw'},{cat:'Quiz',icon:'quiz',t:'Equations quiz opens',at:dt(2026,10,30,9,5),when:dt(2026,11,9,7,30),x:'20 minutes, one attempt.',h:'task-m9-q'},EXN('m9','No calculators in section A.')],
n9:[{cat:'Homework',icon:'file',t:'Last chance: Food chains poster',at:dt(2026,10,30,13,20),when:dt(2026,11,5,7,30),x:'Late posters are still marked until then.',h:'task-n9-po'},EXN('n9','Bring a ruler and a pencil.'),{cat:'Marks',icon:'chart',t:'Control test marks are out',at:dt(2026,9,15,14,0),x:'We go through the memo in class.',h:'grades-n9'}],
e9:[{cat:'Homework',icon:'file',t:'Book review is due',at:dt(2026,10,28,8,30),when:dt(2026,11,10,8,0),x:'One page on any book you read this year.',h:'task-e9-bk'},EXN('e9','Comprehension, language and one essay.')],
a9:[EXN('a9','Begrip en taal.'),{cat:'Marks',icon:'chart',t:'Mondeling marks are out',at:dt(2026,10,28,12,0),x:'Goeie werk, almal.',h:'grades-a9'}],
t9:[{cat:'Homework',icon:'file',t:'Bridge design sketch is due',at:dt(2026,10,27,11,0),when:dt(2026,11,6,7,30),x:'A3 paper, with measurements.',h:'task-t9-br'},EXN('t9','Bring drawing equipment.')],
c9:[EXN('c9','Theory only.'),{cat:'Marks',icon:'chart',t:'Performance marks are out',at:dt(2026,10,27,10,0),x:'Brave work on stage.',h:'grades-c9'}]};
const SEEDP={mahlangu:[['them','Lerato did very well in her oral.','Thu 10:12']],pillay:[['me','Good day, is there extra help for maths?','Mon 07:40','sent'],['them','Extra lessons are on Wednesdays at 14:30.','Mon 12:05']],mokoena:[['them','The food chain poster is still outstanding.','Fri 13:20']]};
const PACKS={lerato:{g:'Grade 12',l:[['A4 hardcover books, 192 pages',7,42],['Exam pads',3,35],['Ring binder with dividers',2,68],['Black pens, pack of 5',2,25],['Pencils and eraser set',1,48],['Highlighters, pack of 4',1,55],['Maths set',1,65],['Scientific calculator',1,340],['Graph paper pad',1,38],['Glue stick',2,22],['Book covers, pack of 10',1,45]]},
sipho:{g:'Grade 10',l:[['A4 hardcover books, 192 pages',9,42],['Exam pads',2,35],['Ring binder with dividers',1,68],['Black pens, pack of 5',2,25],['Pencils and eraser set',1,48],['Colouring pencils, pack of 24',1,85],['Maths set',1,65],['Scientific calculator',1,340],['Glue stick',2,22],['Scissors',1,28],['Book covers, pack of 10',1,45]]}};
const DUES=[
{id:'bus',g:'school',icon:'bus',t:'Transport',s:'Term 1 2027',each:1200,who:'Transport users',kids:['lerato','sipho'],by:dt(2027,1,14)},
{id:'lib',g:'school',icon:'book',t:'Library fine',s:'Book 12 days late',each:24,who:'Lerato Dlamini',kids:['lerato'],by:dt(2026,11,20)},
{id:'win',g:'school',icon:'alert',t:'Damage fine',s:'Broken window',each:180,who:'Sipho Dlamini',kids:['sipho'],by:dt(2026,11,30)},
{id:'civ',g:'event',icon:'shirt',t:'Civvies day',s:'Fundraiser',each:10,who:'All learners',kids:['lerato','sipho'],by:dt(2026,11,6)},
{id:'choir',g:'event',icon:'bus',t:'Choir festival in Pretoria',s:'Trip',each:180,who:'Choir',kids:['lerato'],by:dt(2026,11,9)},
{id:'camp',ref:'CAMP',g:'event',icon:'bus',t:'Grade 9 camp',s:'Trip',each:1450,who:'Grade 9',kids:['sipho'],by:dt(2026,11,13),form:'camp'},
{id:'hockey',g:'event',icon:'award',t:'Hockey club',s:'Club fee',each:350,who:'Hockey',kids:['lerato'],by:dt(2027,1,22)},
{id:'rugby',g:'event',icon:'award',t:'Rugby club',s:'Club fee',each:350,who:'Rugby',kids:['sipho'],by:dt(2027,1,22)}];
const MED0={lerato:[['Allergies',''],['Conditions and medicine',''],['Medical aid',''],['Doctor','']],sipho:[['Allergies',''],['Conditions and medicine',''],['Medical aid',''],['Doctor','']]};
const EMERG0=[];
const PICK0=[];
const SEEDPAY=[{id:'P-1056',parts:[['event',120,'main','ATHLETICS']],what:'Athletics club · Sipho',amt:120,when:'Today 08:12',status:'pending'},{id:'P-1055',parts:[['stationery',65,'main','STAT']],what:'Maths set',kid:'sipho',amt:65,when:'Sat 31 Oct',status:'failed',note:'The bank declined the card. No money was taken.'},{id:'P-1051',parts:[['cafe',50,'main','CAFE']],what:'Chicken wrap, Orange juice',kid:'lerato',amt:50,when:'Fri 30 Oct',status:'paid'},{id:'P-1048',parts:[['stationery',25,'main','STAT']],what:'Black pens, pack of 5',kid:'sipho',amt:25,when:'Tue 27 Oct',status:'paid'},{id:'P-1042',parts:[['fees',500,'main','FEES']],what:'School fees · Term 4',amt:500,when:'15 Oct',status:'paid'},{id:'P-1040',parts:[['stationery',35,'main','STAT']],what:'Exam pad',kid:'lerato',amt:35,when:'14 Oct',status:'paid'}];
const SEEDASK=[{id:'RQ-SEED1',sums:{gear:110},kid:'sipho',what:'Rugby pin, Crest socks (size 6–8)',lines:[['Rugby pin',35],['Crest socks (size 6–8)',75]],amt:110,cafe:false,at:'Today 07:50',status:'waiting'}];
const EVENTS=SCHOOL.events;
const INFO={name:'Ridgeview High',full:'Ridgeview High School',brand:'',crest:'',feesWarn:'Can’t pay by the due date? Please talk to the school office about a payment plan.',slots:['10:00 break','12:15 break'],collect:'12 Jan 2027',extra:'Maths and Science, Wednesdays 14:30',extraSubs:['Mathematics','Physical Sciences'],extraDays:['Wed 4 Nov · 14:30','Wed 11 Nov · 14:30'],nameFee:60,latePct:10,mail:'office@ridgeview.example',hours:'Mon to Fri, 07:30 to 14:30'};
const FORMS=[
{id:'reenrol',icon:'form',t:'Re-enrolment for 2027',from:'Principal',who:'All learners',kids:['lerato','sipho'],cd:dt(2026,11,30),pc:58,q:[{t:'Next year',k:'pick',o:['Returning in 2027','Leaving at the end of 2026'],each:true},{t:'Our contact details and address are still correct',k:'tick',o:[]}]},
{id:'camp',icon:'bus',t:'Grade 9 camp',from:'Mr Mokoena · Grade 9 head',x:'Magaliesberg, 29–31 Jan 2027. The bus leaves school at 07:00 on Friday. The price covers the bus, meals, activities and 2 nights’ stay.',who:'Grade 9',kids:['sipho'],cd:dt(2026,11,13),pay:1450,pc:85,q:[{t:'May your child go?',k:'yn',o:[],each:true},{t:'Anything the teachers should know',k:'text',o:[]},{t:'I have read the indemnity and the camp rules',k:'tick',o:[]}]},
{id:'subjects',icon:'book',t:'Grade 10 subject choices',from:'Mrs Botha · Grade 9 head',x:'English HL, Afrikaans FAL and Life Orientation are compulsory.',who:'Grade 9',kids:['sipho'],cd:dt(2026,11,20),pc:59,q:[{t:'Maths',k:'pick',o:['Mathematics','Mathematical Literacy']},{t:'Group A',k:'pick',o:['Physical Sciences','History','Accounting']},{t:'Group B',k:'pick',o:['Life Sciences','Geography','Business Studies']},{t:'Group C',k:'pick',o:['Computer Applications Technology','Visual Arts','Tourism']}]},
{id:'sport',icon:'award',t:'Summer sport and clubs',from:'Sports office',who:'All learners',kids:['lerato','sipho'],cd:dt(2026,11,6),pc:72,q:[{t:'Sport and clubs',k:'many',o:['Athletics','Swimming','Tennis','Cricket','Choir','Debating','Chess','Robotics club'],each:true}]},
{id:'report',icon:'file',t:'Term 3 reports',from:'Class teachers',who:'All learners',kids:['lerato','sipho'],cd:dt(2026,11,9),report:true,pc:84,q:[{t:'I have read this report',k:'tick',o:[],each:true},{t:'Message to the class teacher',k:'text',o:[]}]},
{id:'transport',icon:'bus',t:'School transport for 2027',from:'Transport office',x:'R 1 200 per child per term, under Payments.',who:'All learners',kids:['lerato','sipho'],cd:dt(2026,11,30),pc:46,q:[{t:'Route',k:'pick',o:['Route 1 · Witpoort and Die Heuwel','Route 2 · Reyno Ridge and Del Judor','Route 3 · Kwa-Guqa','Not using school transport'],each:true},{t:'Trips',k:'many',o:['Morning','Afternoon'],each:true}]},
{id:'poll',icon:'chart',t:'School start time in 2027',from:'School governing body',who:'All learners',kids:['lerato','sipho'],cd:dt(2026,11,15),pc:76,q:[{t:'Should school start at 07:30 or 07:45 next year?',k:'pick',o:['07:30','07:45','No preference'],res:[58,31,11]},{t:'How useful was the parent evening?',k:'rate',o:[]}]}];
const formRes=f=>f.q.filter(q=>q.res).map(q=>`<h3 style="margin-top:18px">${esc(q.t)}</h3><div style="display:grid;gap:10px;margin-top:10px">${q.o.map((o,i)=>`<div><div class="small" style="display:flex;justify-content:space-between"><span>${esc(o)}</span><b class="num">${q.res[i]}%</b></div><div class="bar"><i style="width:${q.res[i]}%"></i></div></div>`).join('')}</div>`).join('');
const FAMS=[{id:'f1',n:'van der Merwe',m:['Hannah van der Merwe','Johan van der Merwe']},{id:'f2',n:'Zulu',m:['Bongani Zulu','Lindiwe Zulu']}];
const DONORS=['The Naidoo family','Pretorius Motors','The Khumalo family','Anonymous','Coetzee Attorneys','The Molefe family','Old Ridgeviewians Club'];
const MARKS={},REG={};
const ACCESS=[{n:'Ayanda Mokoena',w:'25% extra time',r:'Learner support, since February'},{n:'Kabelo Molefe',w:'Large-print papers',r:'Learner support, since March'}];
const RULES=[{on:true,w:'A learner hasn’t signed in for 7 days',t:'Remind the learner in the app and the parents/guardians by email',n:18},{on:true,w:'A learner scores under 50% on a quiz',t:'Send the extra lesson times',n:23},{on:true,w:'Work is due in 48 hours and not handed in',t:'Remind the learner in the app',n:41},{on:false,w:'A term mark drops below 40%',t:'Tell the parents/guardians and the class teacher',n:0}];
const HOME={name:'Dlamini',email:'naledi.dlamini@gmail.com',parents:[{n:'Naledi Dlamini',r:'Mother',p:'082 555 0112'},{n:'Themba Dlamini',r:'Father',p:'083 555 0177'}],payer:{n:'Themba Dlamini',p:'083 555 0177',e:'themba.dlamini@gmail.com'}};
const TWO0={lerato:'lerato.dlamini@gmail.com',sipho:'sipho.dlamini@gmail.com'};
const DETAILS=[{id:'parents',icon:'users',t:'Parents/guardians',on:true},{id:'home',icon:'home',t:'Home address',on:true},{id:'child',icon:'user',t:'Your children',on:true},{id:'payer',icon:'wallet',t:'Who pays the fees',on:true},{id:'medical',icon:'heart',t:'Medical',on:true},{id:'emerg',icon:'alert',t:'Emergency contacts',on:true},{id:'pick',icon:'shield',t:'Who may collect your children',on:true}];
const DST0={parents:{asked:'2026-01-10',at:'2026-01-12'},home:{asked:'2026-01-10',at:'2026-01-12'},child:{asked:'2026-01-10',at:'2026-01-14'},payer:{asked:'2026-01-10',at:'2026-01-14'},medical:{asked:'2026-10-21'},emerg:{asked:'2026-10-21'},pick:{asked:'2026-10-21'}};
const dstate=(c,d={})=>{const all=(c.k||0)>(d.k||0);return all||!d.at?{open:true,on:all?c.asked:d.asked||'2026-01-10'}:{open:false,on:d.at,by:d.by}};
const dday=v=>new Date(v+'T00:00');
const dlen=v=>{const n=daysBetween(dday(v),NOW),f=(x,u)=>`${x} ${u}${x===1?'':'s'}`;return n<1?'today':n<14?f(n,'day'):n<61?f(Math.round(n/7),'week'):f(Math.round(n/30.4),'month')};
const dsay=x=>{const l=dlen(x.on),d=dday(x.on);return x.open?l==='today'?'Asked today':'Open for '+l:`Sent ${fdate(d)} ${d.getFullYear()}`+(l==='today'?'':` · ${l} ago`)+(x.by?' · by the office':'')};
const CONSENT=[{id:'acc',t:'Learning platform account',must:true,each:true},{id:'photos',t:'Photos in the school gallery and newsletter',each:true},{id:'wa',t:'WhatsApp messages about my children'},{id:'ai',t:'Study helper AI',each:true}];
const CONSENT0={'photos-lerato':true,'photos-sipho':true,wa:true,'ai-lerato':true};
const CONLOG0=[['Gallery photos turned on','3 Mar 2026 · 07:15'],['WhatsApp messages turned on','12 Jan 2026 · 19:44'],['Consent given for Lerato’s and Sipho’s accounts','12 Jan 2026 · 19:42']];
const agreed=(id,kid)=>{const c=CONSENT.find(x=>x.id===id);return c.must||!!store.get('consent',CONSENT0)[c.each?id+'-'+kid:id]};
const ACCTS=[{id:'main',n:'School fund',bank:'FNB',no:'4821',own:'school'}];
const PAYT=[['fees','School fees','wallet','FEES'],['school','Transport and fines','bus','TRANSPORT'],['event','Trips, clubs and civvies','cal','EVENT'],['stationery','','book','STAT'],['uniform','','shirt','UNIFORM'],['gear','','bag','MERCH'],['cafe','','clock','CAFE'],['honours','','award','HONOURS'],['donate','Donations','heart','DONATE']].map(x=>({id:x[0],t:x[1],icon:x[2],r:x[3],a:'main'}));
const payT=id=>PAYT.find(x=>x.id===id);
const payN=x=>x.t||'Shop: '+SHOPCATS.find(c=>c[0]===x.id)[1];
const refCode=v=>v.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10);
const dueCode=d=>d.ref||refCode(d.t.split(' ')[0]);
const partsFor=(sums,code)=>Object.entries(sums).map(([k,v])=>[k,v,payT(k).a,code||payT(k).r]);
const payRef=(r,name)=>r.parts.map(x=>x[3]+'-'+refCode(name)).join(', ');
const PERMS=[['classes','Classes and attendance'],['learners','Learner records'],['private','Medical, contact and ID details'],['subjects','Subjects and lessons'],['marks','Marking and marks'],['up','Moving learners up a grade'],['plan','Calendar, exams/tests and timetable'],['news','Announcements'],['talk','Messages'],['held','Held messages'],['gallery','Gallery, groups and awards'],['forms','Forms'],['extra','Extra lessons'],['access','Extensions and exam support'],['pay','Payments and school fees'],['accounts','Bank accounts and references'],['shop','Shop and stationery'],['orders','Orders'],['auto','Automations'],['reports','Reports'],['staff','Staff and roles'],['school','School details']];
const REACH=['classes','learners','subjects','marks','up','news','talk','gallery','forms','access','reports'];
const LEVELS=[['','Off'],['own','Own'],['dept','Department'],['all','School']];
const DEPTS=['Languages','Maths and science','Arts and technology','Sport'];
const upto=(v,...l)=>Object.fromEntries(l.map(p=>[p,REACH.includes(p)?v:'all']));
const ROLES={principal:{n:'Principal',p:upto('all',...PERMS.map(x=>x[0]))},
hod:{n:'Head of department',p:upto('dept','classes','learners','subjects','marks','up','plan','news','talk','gallery','extra','access','auto','reports')},
teacher:{n:'Teacher',p:upto('own','classes','learners','subjects','marks','up','news','talk','forms','extra','access','reports')},
office:{n:'Office',p:upto('all','classes','learners','private','plan','news','talk','gallery','forms','extra')},
finance:{n:'Finance',p:upto('all','pay','accounts','orders','talk')},
shop:{n:'Shop and cafe',p:upto('all','shop','orders')},
coach:{n:'Sport and culture',p:upto('own','learners','plan','news','gallery','forms','talk')}};
const OWNFROM=()=>store.get('ownfrom',7);
const signOutAll=h=>{const t=store.get('trust',{});t[h]=0;store.set('trust',t);store.set('kick',{h,at:Date.now()});return t};
const ownSign=k=>parseInt(k.cls)>=OWNFROM();
const GRADES=()=>[...new Set(Object.keys(CLASSES).map(c=>parseInt(c)))].sort((a,b)=>a-b);
const STAFF=[{id:'khoza',n:'Mrs N. Khoza',r:'principal'},{id:'jacobs',n:'Mr R. Jacobs',r:'hod',dept:'Maths and science'},{id:'mbele',n:'Ms S. Mbele',r:'office'},{id:'naidoo',n:'Mr A. Naidoo',r:'finance'},{id:'grobler',n:'Mrs H. Grobler',r:'shop'},{id:'tau',n:'Coach L. Tau',r:'coach',dept:'Sport'},...[...new Map([...SCHOOL.courses,...SIPHO.courses].map(c=>[c.lid,c.lect]))].map(([id,n])=>({id,n,r:'teacher',dept:DEPTS[['mahlangu','bruyn'].includes(id)?0:['botha','smit'].includes(id)?2:1]}))];
const KIDNAME=k=>k.data.person.first+' '+k.data.person.last;
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const roster=c=>[...KIDS.filter(k=>k.cls===c).map(KIDNAME),...CLASSES[c].mates].sort();
const everyone=()=>Object.keys(CLASSES).flatMap(roster);
const kidOf=n=>KIDS.find(k=>KIDNAME(k)===n);
let CLSMAP=null;
const clsOf=n=>(CLSMAP=CLSMAP||new Map(Object.keys(CLASSES).flatMap(c=>roster(c).map(x=>[x,c])))).get(n);
const TEAMS=[['Choir','star','Ms Botha','Wed 14:00',9],['Hockey','flag','Mrs L. Venter','Tue and Thu 14:30',13],['Rugby','flag','Mr Mokoena','Mon and Wed 15:00',11],['Athletics','trend','Coach L. Tau','Fri 14:00',10],['Debating','msg','Ms T. Mahlangu','Tue 14:00',17],['Transport users','bus','Ms S. Mbele','Every school day',4]].map(([n,icon,lead,when,k])=>({n,icon,lead,when,kind:icon==='bus'?'service':'activity',m:everyone().filter(x=>kidOf(x)?({Choir:'lerato',Hockey:'lerato',Rugby:'sipho',Athletics:'sipho'}[n]||kidOf(x).id)===kidOf(x).id&&n!=='Debating':hash(x+n)%k===0)}));
const UP={rule:{year:40,must:false,exam:40},stay:{},moved:{}};
const WEIGHT={1:100,2:100,3:100,4:75,5:75,6:75,7:40,8:40,9:40,10:25,11:25,12:25};
const finalOf=(g,y,e)=>(y*WEIGHT[g]+e*(100-WEIGHT[g]))/100;
const splitBar=g=>`<div class="wsp"><span>Year work <b class="num">${WEIGHT[g]}%</b></span><span>Exam <b class="num">${100-WEIGHT[g]}%</b></span><i><u style="width:${WEIGHT[g]}%"></u></i></div>`;
const yearCls=n=>UP.moved[n]?.from||clsOf(n);
const team=n=>TEAMS.find(t=>t.n===n);
[['Choir','Spring concert',dt(2026,9,12),'School hall',['choir1','choir5','choir4','choir2','choir3','choir7','choir6']],['Hockey','1st team vs St Mary\'s',dt(2026,8,9),'St Mary\'s (away)',['hockey2','hockey4','hockey3','hockey5','hockey6','hockey7']],['Rugby','U14 festival',dt(2026,5,2),'Ridgeview (home)',['huddle','line','fend','pickup','maul','ruck']]].forEach(([g,t,d,place,p])=>team(g).m.filter(n=>!kidOf(n)&&hash(n)%5<2).forEach(n=>{const i=hash(n+g)%p.length;FAMILY.albums.push({cat:'extra',act:g,who:n,t,d,place,imgs:[p[i],p[(i+2)%p.length]]})}));
const namesIn=w=>Array.isArray(w)?w:w==='All learners'?everyone():/^Grade \d+$/.test(w)?Object.keys(CLASSES).filter(c=>parseInt(c)===+w.slice(6)).flatMap(roster):/^Class /.test(w)?CLASSES[w.slice(6)]?roster(w.slice(6)):[]:team(w)?team(w).m:[w];
const kidsIn=w=>{const l=new Set(namesIn(w));return KIDS.filter(k=>l.has(KIDNAME(k))).map(k=>k.id)};
const whoText=w=>Array.isArray(w)?w.length>2?w.length+' learners':w.join(' and '):w;
const FEES=[{id:'t4',t:'Term 4 2026',at:dt(2026,10,6),due:dt(2026,11,30),g:{8:1100,9:1100,10:1250,11:1250,12:1400},sib:0}];
const LEDGER={};
const accounts=()=>{const f=[{id:'home',n:HOME.name,m:KIDS.map(KIDNAME)},...FAMS],in_=new Set(f.flatMap(x=>x.m));return[...f,...[...everyone(),...Object.keys(UP.moved).filter(n=>!UP.moved[n].to)].filter(n=>!in_.has(n)).map(n=>({id:n,n:n.split(' ').slice(1).join(' '),m:[n]}))]};
const payDay=w=>w.startsWith('Today')?NOW:new Date(w.replace(/^[A-Z][a-z]{2} /,'')+' 2026');
const feeLines=x=>{const h=hash(x.id+'fees')%100,l=FEES.flatMap(f=>x.m.flatMap((n,i)=>{const c=parseInt(yearCls(n)),a=f.g[c]||0,o=[{t:f.t+' · '+n.split(' ')[0],a,d:f.at}];if(i&&f.sib)o.push({t:'Sibling discount · '+n.split(' ')[0],a:-Math.round(a*f.sib/100),d:f.at});return o}));
if(x.id==='home')store.get('pay6',SEEDPAY).filter(r=>r.status==='paid').forEach(r=>r.parts.filter(p=>p[0]==='fees').forEach(p=>l.push({t:'Paid online',a:-p[1],d:payDay(r.when),how:'Card'})));
else{const t=x.m.reduce((a,n)=>a+({8:1100,9:1100,10:1250,11:1250,12:1400}[parseInt(yearCls(n))]||0),0),d=schoolDay(1+hash(x.id+'day')%(TERMDAYS-2));if(h<56)l.push({t:'Paid online',a:-t,d,how:'Card'});else if(h<74)l.push({t:'Bank transfer',a:-t/2,d,how:'EFT'});else if(h<80)l.push({t:'Bursary',a:-t/2,d:dt(2026,10,7)});else if(h>91)l.unshift({t:'Term 3 balance',a:t/2,d:dt(2026,7,21),old:1})}
return[...l,...(LEDGER[x.id]||[])].sort((a,b)=>a.d-b.d)};
const feeOwed=x=>feeLines(x).reduce((a,l)=>a+l.a,0);
const feeDue=()=>FEES.at(-1).due;
const homeAcc=()=>accounts()[0];
const duePaid=(d,n)=>{const p=store.get('paid',{}),k=kidOf(n);if(k)return!!p[d.id+'-'+k.id]||!!(d.form&&store.get('forms',{})[d.form]);return p[d.id+'-'+n]??hash(n+d.id)%100<(d.pc??(d.by<dt(2026,11,12)?64:28))};
const formDone=(f,n)=>kidOf(n)?!!store.get('forms',{})[f.id]:hash(n+f.id)%100<(f.pc||0);
const exKind=e=>e[5]==='test'?'test':'exam';
const regKey=(d,c)=>d+'-'+c;
const regDone=(d,c)=>REG.done?.[regKey(d,c)]||(d<TERMDAYS-1||!['11B','10B','9D'].includes(c)?{by:CLASSES[c].teacher,at:new Date(schoolDay(d).getTime()+(7*60+46+hash(c+d)%14)*6e4)}:null);
const TERMDAYS=20;
const schoolDay=i=>{const d=new Date(NOW);d.setHours(0,0,0,0);for(let n=TERMDAYS-1-i;n>0;){d.setDate(d.getDate()-1);if(d.getDay()%6)n--}return d};
const attOf=k=>Math.floor((TERMDAYS-k.abs.length)/TERMDAYS*100);
const lesson=(cid,n)=>LESSONS[cid+':'+n]||LESSONS[n];
const lessonNames=(cid,u)=>lesson(cid,u[0]).names||Array.from({length:u[1]},(_,i)=>i===0?'Overview':i===u[1]-1?'Check yourself':`${u[0]} · part ${i}`);
const qsOf=t=>t.qs||QS;
const pict=(id,w=480)=>/^(data|https):/.test(id)?id:PHOTOS[id]||/^\d/.test(id)?PIC(id,w):`img/${id}.webp`;
const cover3=id=>PHOTOS[id]?PHOTOS[id].d:`img/s-${id}.svg`;
const crest=()=>INFO.crest?PHOTOS[INFO.crest].d:'img/crest.svg';
const paint=()=>{const r=document.documentElement.style,b=INFO.brand;[['--em',b],['--em-soft',`color-mix(in srgb,${b} 10%,#fff)`],['--em-text',`color-mix(in srgb,${b} 85%,#000)`]].forEach(([k,v])=>b?r.setProperty(k,v):r.removeProperty(k))};
const DB={parts:{lerato:SCHOOL,sipho:SIPHO,events:EVENTS,kids:KIDS,classes:CLASSES,family:FAMILY,fams:FAMS,teams:TEAMS,fees:FEES,ledger:LEDGER,teach:TEACH,news:NEWS,snotes:SNOTES,dues:DUES,packs:PACKS,shop:SHOP,lessons:LESSONS,taskdoc:TASKDOC,info:INFO,forms:FORMS,donors:DONORS,marks:MARKS,reg:REG,access:ACCESS,rules:RULES,reach:ROLES,up:UP,weight:WEIGHT,people:STAFF,home:HOME,details:DETAILS,consent:CONSENT,cats:SHOPCATS,accts:ACCTS,payt:PAYT,photos:PHOTOS},seed:{},
text:v=>JSON.stringify(v,(k,x)=>k==='data'||k==='events'?undefined:x),
read:t=>JSON.parse(t,(k,x)=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x)?new Date(x):x),
load(){CLSMAP=null;Object.entries(this.parts).forEach(([k,p])=>{const v=this.read(localStorage.getItem('lantern.db3.'+k)||this.seed[k]);if(Array.isArray(p))p.splice(0,p.length,...v);else{Object.keys(p).forEach(x=>delete p[x]);Object.assign(p,v)}});
SCHOOL.events=SIPHO.events=EVENTS;KIDS.forEach(k=>{k.data=k.id==='lerato'?SCHOOL:SIPHO});
FAMILY.albums.forEach(x=>{if(x.who)x.k=kidsIn(x.who)});[...FORMS,...DUES].forEach(x=>{x.kids=kidsIn(x.who)});
Object.entries(PHOTOS).forEach(([k,v])=>{IMG[k]={id:k,tall:v.tall,src:()=>v.d,full:()=>v.d}});paint()},
save(...ks){CLSMAP=null;if(store.held()){this.load();return false}try{ks.forEach(k=>localStorage.setItem('lantern.db3.'+k,this.text(this.parts[k])));return true}catch(e){this.load();toast('No space left for more photos in this demo','alert');return false}},
reset(){Object.keys(localStorage).filter(k=>k.startsWith('lantern.db3.')).forEach(k=>localStorage.removeItem(k));this.load()}};
Object.entries(DB.parts).forEach(([k,p])=>{DB.seed[k]=DB.text(p)});
DB.load();
