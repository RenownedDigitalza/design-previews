const NOW=dt(2026,11,2,9,30);
const PHOTOS={};
const src=(id,q)=>`https://images.unsplash.com/${id.includes('/')?id:'photo-'+id}?auto=format&${q}`;
const PH=(id,tall)=>({id,tall,src:w=>src(id,`fit=crop&crop=faces,entropy&w=${w}&h=${Math.round(tall?w*1.4:w*.7)}&q=72`),full:w=>src(id,`fit=max&w=${w}&q=78`)});
const IMG={family:PH('1786926274332-9864f14cf55d'),lerato:PH('1729691031378-d63d7e81bb38',1),sipho:PH('1695131497209-a38aeace9b9a'),kamo:PH('1628198661856-102874fb9d82',1),neo:PH('1596369229153-67fab7097a1e',1),play:PH('1761208663763-c4d30657c910'),trophy:PH('1578269174936-2709b6aeb913'),hall:PH('1695131497815-931e70a5d8bc'),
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
person:{first:'Lerato',last:'Dlamini',no:'RS 21-0417',prog:'Grade 11 · Class 11B',inst:'Ridgeview School',short:'Ridgeview School',id:'0904220433081',dob:'22 Apr 2009',phone:'071 555 0921',email:'lerato.d@ridgeview.example',addr:'8 Acacia Close, Witpoort'},
courses:[
{id:'mat',name:'Mathematics',hue:'#3e60ab',pic:'mat',lect:'Mr K. Pillay',lid:'pillay',done:52,total:64,venue:'Room 14'},
{id:'phy',el:'A',name:'Physical Sciences',hue:'#226775',pic:'phy',lect:'Mrs L. Venter',lid:'venter',done:40,total:56,venue:'Lab 2'},
{id:'eng',name:'English Home Language',short:'English HL',hue:'#735eb1',pic:'eng',lect:'Ms T. Mahlangu',lid:'mahlangu',done:30,total:36,venue:'Room 7'},
{id:'afr',name:'Afrikaans First Additional',short:'Afrikaans FAL',hue:'#925135',pic:'afr',lect:'Mnr P. de Bruyn',lid:'bruyn',done:28,total:34,venue:'Room 9'},
{id:'lif',el:'B',name:'Life Sciences',hue:'#2e6b47',pic:'lif',lect:'Mrs B. Ndlovu',lid:'ndlovu',done:35,total:49,venue:'Lab 1'},
{id:'acc',el:'A',name:'Accounting',hue:'#7a6a2f',pic:'acc',lect:'Ms Ferreira',lid:'ferreira',done:0,total:14,venue:'Room 3'},
{id:'geo',el:'B',name:'Geography',hue:'#2f6f8a',pic:'geo',lect:'Mr Mokoena',lid:'mokoena',done:0,total:13,venue:'Lab 3'}],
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
{id:'lif-t1',c:'lif',name:'Control test',type:'test',w:60,mark:63,due:dt(2026,9,8,8,0),status:'marked',rel:dt(2026,9,15)},
{id:'acc-t1',c:'acc',name:'Control test',type:'test',w:100,mark:null,due:dt(2026,9,4,8,0),status:'overdue',released:true,rel:dt(2026,9,11)},
{id:'geo-t1',c:'geo',name:'Control test',type:'test',w:100,mark:null,due:dt(2026,9,7,8,0),status:'overdue',released:true,rel:dt(2026,9,14)}],
units:{acc:[['Debtors and creditors',7,0],['Financial statements',7,0]],geo:[['Climate and weather',7,0],['Maps and scale',6,0]],mat:[['Exponents and surds',8,8],['Equations and inequalities',9,9],['Number patterns',6,6],['Analytical geometry',10,10],['Functions',10,10],['Trigonometry',9,7],['Measurement',6,2],['Probability',6,0,'Opens after Trigonometry']],
phy:[['Vectors in two dimensions',7,7],['Newton\'s laws',10,10],['Atomic combinations',8,8],['Intermolecular forces',7,7],['Electrostatics',5,5],['Electric circuits',9,3],['Energy and chemical change',10,0,'Opens after Electric circuits']],
eng:[['Comprehension',6,6],['Summary writing',5,5],['Narrative essays',7,7],['Language structures',6,6],['Poetry',8,6],['Setwork drama',4,0,'Opens after Poetry']],
afr:[['Begrip',6,6],['Opsomming',5,5],['Taalstrukture',8,8],['Mondeling',5,5],['Letterkunde',6,4],['Opstel',4,0,'Opens after Letterkunde']],
lif:[['Microorganisms',7,7],['Plant diversity',7,7],['Photosynthesis',8,8],['Animal nutrition',7,7],['Cellular respiration',8,6],['Human impact',12,0,'Opens after Cellular respiration']]},
classes:[[1,'mat','07:45','08:30','Lesson'],[1,'eng','08:30','09:15','Lesson'],[1,'phy','10:00','11:30','Double lesson'],[2,'afr','07:45','08:30','Les'],[2,'lif','09:15','10:00','Lesson'],[2,'mat','11:30','12:15','Lesson'],[3,'phy','07:45','08:30','Lesson'],[3,'eng','10:00','10:45','Lesson'],[4,'mat','07:45','09:15','Double lesson'],[5,'lif','08:30','10:00','Practical'],[1,'acc','10:00','11:30','Double lesson'],[3,'acc','07:45','08:30','Lesson'],[2,'geo','09:15','10:00','Lesson'],[5,'geo','08:30','10:00','Double lesson']],
exams:[['mat',dt(2026,11,12,8,0),'3 h','School hall','Desk 31'],['phy',dt(2026,11,16,8,0),'3 h','School hall','Desk 31'],['eng',dt(2026,11,18,8,0),'2.5 h','School hall','Desk 31'],['lif',dt(2026,11,20,8,0),'2.5 h','School hall','Desk 31'],['afr',dt(2026,11,24,8,0),'2 h','School hall','Desk 31'],['acc',dt(2026,11,16,8,0),'3 h','School hall',''],['geo',dt(2026,11,20,8,0),'2.5 h','School hall',''],['phy',dt(2026,11,4,7,45),'45 min','Lab 2','','test']],
events:[[dt(2026,10,16,8,0),'Sports day','Sports field','event'],[dt(2026,10,30,18,0),'Grade 12 valedictory','School hall','event'],[dt(2026,11,6),'Civvies day','All grades','event'],[dt(2026,11,12),'Final exams begin','Until 26 Nov','event'],[dt(2026,11,27,18,0),'Prize-giving evening','School hall','event'],[dt(2026,12,1,7,30),'Sports awards breakfast','School hall','event'],[dt(2026,12,3,18,30),'Carols evening','Quad','event'],[dt(2026,12,4,12,0),'Report cards','From the class teacher','event'],[dt(2026,12,9,12,0),'School closes','','closed'],[dt(2027,1,14,7,30),'School opens for 2027','','closed'],[dt(2027,1,29),'Grade 9 camp','Magaliesberg, 3 days','event','Grade 9'],[dt(2027,2,4,18,0),'Parent evening','Classrooms','event']]
};

const SIPHO={...SCHOOL,
person:{...SCHOOL.person,first:'Sipho',no:'RS 24-0912',prog:'Grade 9 · Class 9D',id:'1203155123087',dob:'15 Mar 2012',phone:'071 555 0934',email:'sipho.d@ridgeview.example'},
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
const GN=g=>+g===-2?'RRR':+g===-1?'RR':+g===0?'R':String(g);
const gOf=c=>{const m=/^(RRR(?=[A-Z ])|RR(?=[A-Z ])|R|\d+)/.exec(c||'');return m?m[1]==='RRR'?-2:m[1]==='RR'?-1:m[1]==='R'?0:+m[1]:NaN};
const nmOf=c=>CLASSES[c].nm||c.slice(GN(gOf(c)).length);
const CN=c=>{const n=CLASSES[c]?.nm;return n?GN(gOf(c))+(n.length>1?' ':'')+n:c||''};
const gradeSay=k=>k.cls?`Grade ${GN(gOf(k.cls))}`:'Finished school';
const byCls=(a,b)=>gOf(a)-gOf(b)||CN(a).localeCompare(CN(b));
const whoLab=w=>/^Class /.test(w)&&CLASSES[w.slice(6)]?'Class '+CN(w.slice(6)):w;
const clsAll=()=>Object.keys(CLASSES).sort(byCls);
const ALLG=ECD?[-2,-1]:Array.from({length:13},(_,i)=>i);
const isEcd=c=>gOf(c)<0;
const SUBJ={'English Home Language':['English HL','#735eb1','eng'],'Afrikaans First Additional':['Afrikaans FAL','#925135','afr'],'Mathematics':['','#3e60ab','mat'],'Life Skills':['','#84333d','art'],'Natural Sciences and Technology':['Science and Tech','#226775','nat'],'Social Sciences':['','#2e6b47','geo'],'Natural Sciences':['','#226775','nat'],'Technology':['','#424c59','tec'],'Economic and Management Sciences':['EMS','#7a6a2f','acc'],'Life Orientation':['','#2e6b47','lif'],'Creative Arts':['','#84333d','art'],'Mathematical Literacy':['Maths Lit','#3e60ab','mat'],'Physical Sciences':['','#226775','phy'],'Life Sciences':['','#2e6b47','lif'],'Accounting':['','#7a6a2f','acc'],'Business Studies':['','#424c59','acc'],'Economics':['','#7a6a2f','acc'],'Geography':['','#925135','geo'],'History':['','#735eb1','geo'],'Computer Applications Technology':['CAT','#424c59','tec'],'Tourism':['','#226775','geo'],'Consumer Studies':['','#925135','art'],'Visual Arts':['','#84333d','art']};
const CORE=['English Home Language','Afrikaans First Additional','Mathematics'];
const GSUB=g=>g<0?[]:g<1?['English Home Language','Mathematics','Life Skills']:g<4?[...CORE,'Life Skills']:g<7?[...CORE,'Natural Sciences and Technology','Social Sciences','Life Skills']:g<10?[...CORE,'Natural Sciences','Social Sciences','Technology','Economic and Management Sciences','Life Orientation','Creative Arts']:[...CORE,'Life Orientation','Mathematical Literacy','Physical Sciences','Life Sciences','Accounting','Business Studies','Economics','Geography','History','Computer Applications Technology','Tourism','Consumer Studies','Visual Arts'];
const CLASSES={'8A':['Mrs L. Venter','Room 1',31,9],'8B':['Mr Smit','Workshop',29,12],'9A':['Mr Mokoena','Lab 3',32,15],'9D':['Ms Ferreira','Room 3',33,5],'10A':['Mrs B. Ndlovu','Lab 1',30,18],'10B':['Mnr P. de Bruyn','Room 9',28,21],'11A':['Mr K. Pillay','Room 14',36,24],'11B':['Ms T. Mahlangu','Room 7',30,2],'12A':['Mrs L. Venter','Lab 2',27,27],'12B':['Ms Botha','Art room',25,30],'7A':['Mrs Z. Cele','Room 12',30,14]};
Object.entries(CLASSES).forEach(([k,v])=>{CLASSES[k]={teacher:v[0],room:v[1],mates:mates(v[2],v[3],k),tt:[]}});
const BASE=c=>gOf(c)>9?SCHOOL:SIPHO;
const KAMO={},NEO={};
const dataOf=c=>c==='11B'?SCHOOL:c==='9D'?SIPHO:c==='2A'?KAMO:c==='RRRA'?NEO:CLASSES[c].d;
const partCls=c=>c==='11B'?'lerato':c==='9D'?'sipho':c==='2A'?'kamo':c==='RRRA'?'neo':'classes';
const PERIODS=[['07:45','08:30'],['08:30','09:15'],['09:15','10:00'],['10:00','10:45'],['10:45','11:30'],['11:30','12:15'],['12:15','13:00']];
const meets=(a,b,c,d)=>a<d&&c<b;
const blankClass=c=>{const b=BASE(c);return{courses:b.courses.map(x=>({...x,id:c+x.id,done:0})),tasks:[],units:Object.fromEntries(b.courses.map(x=>[c+x.id,b.units[x.id].map(u=>[u[0],u[1],0])])),classes:[],exams:[]}};
const TASKDOC={};
{const busy=[];[SCHOOL,SIPHO].forEach(b=>b.classes.forEach(r=>busy.push([b.courses.find(c=>c.id===r[1]).lid,r[0],r[2],r[3]])));
Object.keys(CLASSES).forEach((k,ki)=>{if(['11B','9D'].includes(k))return;const b=BASE(k),d=CLASSES[k].d=blankClass(k);if(k==='7A')Object.assign(d.courses[0],{lid:'cele',lect:'Mrs Z. Cele',venue:'Room 12'});const sets=b===SCHOOL?[['mat'],['phy','acc'],['eng'],['afr'],['lif','geo']]:b.courses.map(c=>[c.id]),got=[];
[0,1].forEach(w=>sets.forEach((l,si)=>{const cs=l.map(id=>d.courses.find(c=>c.id===k+id));for(let i=0;i<35;i++){const day=(si+w*2+ki+i)%5+1,[a,z]=PERIODS[(Math.floor(i/5)+si)%7];if(got.some(g=>g[0]===day&&(g[1]===si||g[2]===a))||cs.some(c=>busy.some(y=>y[0]===c.lid&&y[1]===day&&meets(a,z,y[2],y[3]))))continue;got.push([day,si,a]);cs.forEach(c=>{busy.push([c.lid,day,a,z]);d.classes.push([day,c.id,a,z,c.pic==='afr'?'Les':'Lesson'])});break}}));
d.classes.sort((x,y)=>x[0]-y[0]||x[2].localeCompare(y[2]));
d.courses.forEach((c,i)=>{const us=d.units[c.id],af=c.pic==='afr',add=(id,name,type,w,due,u,rel)=>{d.tasks.push({id:c.id+id,c:c.id,name,type,w,mark:null,due,...(rel?{released:true,rel,status:'overdue'}:{status:'todo'})});TASKDOC[c.id+id]=[u]};
add('-t1',af?'Toets':'Control test','test',60,dt(2026,8,24+(i+ki)%5,8,0),us[0][0],dt(2026,9,4+(i+ki)%5,12,0));
add('-a1','Assignment: '+us[1][0],'assignment',40,dt(2026,9,7+(i+ki)%5,8,0),us[1][0],dt(2026,9,17+(i+ki)%5,12,0));
if(i===ki%d.courses.length)add('-hw','Homework: '+us[1][0],'assignment',0,dt(2026,11,3+ki%4,7,30),us[1][0])});
d.exams=b.exams.filter(e=>e[5]!=='test').map(e=>[k+e[0],e[1],e[2],e[3],''])})}
const YOUNG={RRA:['Mrs A. Fourie','fourie','Rainbow room',16,3],RA:['Ms N. Sithebe','sithebe','Sunshine room',20,7],'1A':['Mrs P. Maluleke','maluleke','Room 20',24,11],'1B':['Ms C. Jansen','jansen','Room 21',23,19],'2A':['Mrs D. Mahlangu','dmahlangu','Room 22',25,22],'3A':['Ms R. Govender','govender','Room 23',26,6],'4A':['Mr T. Modise','modise','Room 24',27,10],'5A':['Mrs E. Swart','swart','Room 25',26,16],'6A':['Mr V. Zwane','zwane','Room 26',28,28],RRRA:['Ms K. Motaung','motaung','Butterfly room',13,13]};
const TOPICS0={r:{'English Home Language':[['Listening to stories',6],['Sounds and rhymes',8],['My name',4]],'Mathematics':[['Counting to 10',8],['Shapes around us',5],['Big and small',5]],'Life Skills':[['All about me',6],['Healthy food',4],['Playing together',5]]},
f:{'English Home Language':[['Phonics',10],['Reading together',8],['Writing sentences',6]],'Afrikaans First Additional':[['Klanke',6],['My gesin',5],['Kleure en diere',5]],'Mathematics':[['Counting and number names',8],['Adding and taking away',9],['Time and money',6]],'Life Skills':[['My body',5],['Weather and seasons',5],['Road safety',4]]},
i:{'English Home Language':[['Reading for meaning',7],['Nouns, verbs and adjectives',6],['Writing a story',6]],'Afrikaans First Additional':[['Luister en praat',5],['Lees met begrip',6],['Woordeskat',5]],'Mathematics':[['Whole numbers',8],['Common fractions',8],['Measuring length',5]],'Natural Sciences and Technology':[['Plants and animals',7],['Matter and materials',6],['Energy around us',6]],'Social Sciences':[['Maps and directions',6],['Local history',6],['Transport through time',5]],'Life Skills':[['Feelings and friends',5],['Staying safe',5],['Music and movement',6]]}};
Object.entries(YOUNG).forEach(([k,[lect,lid,venue,n,seed]],ki)=>{const g=gOf(k),ph=g<1?'r':g<4?'f':'i',top=TOPICS0[ph],names=GSUB(g),
courses=names.map((name,i)=>{const[short,hue,pic]=SUBJ[name];return{id:k+'y'+i,name,...(short?{short}:{}),hue,pic,lect,lid,venue,done:0,total:top[name].reduce((a,u)=>a+u[1],0)}}),d={courses,tasks:[],units:Object.fromEntries(courses.map(c=>[c.id,top[c.name].map(u=>[...u,0])])),classes:[],exams:[]};
CLASSES[k]={teacher:lect,room:venue,mates:mates(n,seed,k),tt:[],d};
[1,2,3,4,5].forEach(day=>PERIODS.slice(0,g<0?0:g<1?4:g<4?5:6).forEach(([a,z],p)=>{const c=courses[(p+(ph==='i'?day:0))%courses.length];d.classes.push([day,c.id,a,z,c.pic==='afr'?'Les':'Lesson'])}));
if(g>0)courses.forEach((c,i)=>{const us=d.units[c.id];[['-t1',ph==='f'?'Class activity: ':'Class test: ',ph==='f'?'practical':'test',60,24,9,4],['-a1','Worksheet: ','assignment',40,7,9,17]].forEach(([x,l,type,w,day,rm,rd],j)=>{const id=c.id+x;d.tasks.push({id,c:c.id,name:l+us[j][0],type,w,mark:null,due:dt(2026,j?9:8,day+(i+ki)%5,8,0),released:true,rel:dt(2026,rm,rd+(i+ki)%5,12,0),status:'overdue'});TASKDOC[id]=[us[j][0]]});
if(i===ki%courses.length){d.tasks.push({id:c.id+'-hw',c:c.id,name:'Homework: '+us[1][0],type:'assignment',w:0,mark:null,due:dt(2026,11,3+ki%4,7,30),status:'todo'});TASKDOC[c.id+'-hw']=[us[1][0]]}
if(ph==='i')d.exams.push([c.id,dt(2026,11,[12,16,18,20,24,25][i],9,0),'1 h',venue,''])})});
Object.assign(KAMO,CLASSES['2A'].d,{person:{...SCHOOL.person,first:'Kamo',no:'RS 25-0138',prog:'Grade 2 · Class 2A',id:'1809120412086',dob:'12 Sep 2018',phone:'',email:''}});delete CLASSES['2A'].d;
KAMO.tasks.forEach((x,i)=>{if(x.released){x.status='marked';x.mark=[78,71,64,69,82,75,88,80][i%8]}});Object.values(KAMO.units).forEach(u=>{u[0][2]=u[0][1];u[1][2]=3});KAMO.courses.forEach(c=>{c.done=KAMO.units[c.id].reduce((a,u)=>a+u[2],0)});
Object.assign(NEO,CLASSES.RRRA.d,{person:{...SCHOOL.person,first:'Neo',no:'RS 26-0211',prog:'Grade RRR · Class RRRA',id:'2208195387084',dob:'19 Aug 2022',phone:'',email:''}});delete CLASSES.RRRA.d;
[['dlomo','Mr L. Dlomo'],['peters','Mrs J. Peters']].forEach(([lid,lect],i)=>Object.assign(CLASSES.RA.d.courses[i+1],{lid,lect}));
const mask=n=>{const p=n.split(' '),f=p.shift(),s=p.join(' ');return f+' '+s.slice(0,3)+'•'.repeat(Math.max(2,s.length-3))};

const KIDS=[{id:'lerato',name:'Lerato',cls:'11B',data:SCHOOL,abs:[9],why:{9:'Sick note received'},lates:[],report:'A hard-working term. Keep the same focus in Physical Sciences.',rank:{cls:[4,31],gr:[6,67],star:'Top 10% of Grade 11'},honours:['colours','top']},
{id:'sipho',name:'Sipho',cls:'9D',data:SIPHO,abs:[2,5,11,16],why:{2:'Sick note received',5:'Doctor or dentist',11:'Family matter'},lates:[7,13],report:'Sipho is settling in well. More effort with homework, please.',rank:{cls:[14,34],gr:[31,67],star:''},honours:[]},
{id:'kamo',name:'Kamo',cls:'2A',data:KAMO,abs:[6],why:{6:'Sick note received'},lates:[],report:'Kamo reads with confidence and is kind to her friends. Keep reading together at home.',rank:{cls:[7,26],gr:[7,26],star:''},honours:[]},
{id:'neo',name:'Neo',cls:'RRRA',data:NEO,abs:[10],why:{10:'Sick note received'},lates:[],report:'',rank:{cls:[0,0],gr:[0,0],star:''},honours:[]}];
const FAMILY={
awards:[{k:'lerato',t:'Top 3 in Grade 11 English',d:'Term 3, 2026'},{k:'sipho',t:'Best Technology project',d:'Term 2, 2026'},{k:'lerato',t:'Academic colours',d:'Prize-giving 2025'},{k:'kamo',t:'Reading star',d:'Term 3, 2026'}],
albums:[
{cat:'events',who:'Neo Dlamini',t:'First day at school',d:dt(2026,1,14),place:'Butterfly room',imgs:['play','neo']},
{cat:'events',who:'Lerato Dlamini',t:'Sports day',d:dt(2026,10,16),place:'Ridgeview sports field',imgs:['finish','hug','race2','race5']},
{cat:'events',who:'Sipho Dlamini',t:'Sports day',d:dt(2026,10,16),place:'Ridgeview sports field',imgs:['race','race4','race3']},
{cat:'events',who:'Lerato Dlamini',t:'First day of school',d:dt(2026,1,14),place:'Ridgeview School',imgs:['mates1','girl','mates3','hands']},
{cat:'events',who:'Sipho Dlamini',t:'First day of school',d:dt(2026,1,14),place:'Ridgeview School',imgs:['class1','desk','mates4']},
{cat:'events',who:'Lerato Dlamini',t:'Prize-giving evening',d:dt(2025,11,28),place:'School hall',imgs:['hall','trophy','crowd']},
{cat:'events',who:'Sipho Dlamini',t:'Grade 7 class photos',d:dt(2024,8,22),place:'Witpoort Primary',imgs:['mates2','class2','class3','pals1','class4','pals2']},
{cat:'events',who:'Sipho Dlamini',t:'Grade 5 fun day',d:dt(2022,9,16),place:'Witpoort Primary',imgs:['fun3','fun2','fun5','fun4','fun1']},
{cat:'events',who:'Lerato Dlamini',t:'Grade 4 fun day',d:dt(2019,9,13),place:'Witpoort Primary',imgs:['fun4','fun1','fun2','fun3','fun5']},
{cat:'grad',who:'Sipho Dlamini',t:'Grade 7 graduation',d:dt(2024,11,27),place:'Witpoort Primary',imgs:['party','hats']},
{cat:'grad',who:'Lerato Dlamini',t:'Grade 7 graduation',d:dt(2022,11,25),place:'Witpoort Primary',imgs:['toss','hats']},
{cat:'grad',who:'Lerato Dlamini',t:'Grade R graduation',d:dt(2015,11,27),place:'Witpoort Primary',imgs:['gradr2','gradr3','gradr4','gradr5']},
{cat:'grad',who:'Kamo Dlamini',t:'Grade R graduation',d:dt(2024,11,28),place:'School hall',imgs:['gradr1']},
{cat:'events',who:'Kamo Dlamini',t:'Fun day',d:dt(2026,9,11),place:'Ridgeview sports field',imgs:['fun2','fun4','fun1']},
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
Object.values(SHOP).flat().forEach((x,i)=>{x.q={'Rugby pin':2,'Beanie':0,'Fruit cup':0,'School bag':3}[x.n]??8+i*7%33});
const stock=(c,n)=>SHOP[c]?.find(x=>x.n===n);
const inStock=x=>!x||x.off?0:x.q;
const tooFew=l=>l.map(([c,n,q])=>[n,inStock(stock(c,n)),q]).find(y=>y[1]<y[2]);
const moveStock=(l,s)=>{DB.load();l.forEach(([c,n,q])=>{const x=stock(c,n);if(x)x.q=Math.max(0,x.q+s*q)});DB.save('shop')};
const fewSay=([n,q])=>q?`Only ${q} left: ${n}`:`Sold out: ${n}`;
const SHOPCATS=[['stationery','Stationery','1789369136673-1d585b2cfa62'],['uniform','Uniform','1727300805079-9c9ef920c75a'],['gear','Merch','1685354218056-cb10c98b8c88'],['cafe','Cafe','1551782450-a2132b4ba21d'],['honours','Honours','coloursBadge']];
const SHOPHUE={stationery:'#3f5878',uniform:'#3b4759',gear:'#1f5241',cafe:'#7a4b35',honours:'#6b323d'};
const LESSONS={
'Exponents and surds':{q:[['Simplify 3² × 3³.','3 to the power 5, which is 243.'],['Simplify the square root of 50.','5 times the square root of 2.'],['Work out 7 to the power 0, plus 4².','1 + 16 = 17.']]},
'Equations and inequalities':{q:[['Solve x² - 5x + 6 = 0.','x = 2 or x = 3.'],['Solve 2x + 3 > 11.','x > 4.'],['Solve -3x < 9.','x > -3. The sign turns around.']]},
'Number patterns':{q:[['Give the next term: 4, 7, 10, 13.','16.'],['Find the second difference: 2, 5, 10, 17.','The first differences are 3, 5, 7, so the second difference is 2.'],['Find the 10th term of n² + 1.','101.']]},
'Analytical geometry':{q:[['Find the gradient from (1; 2) to (3; 8).','6 ÷ 2 = 3.'],['Find the midpoint of (0; 4) and (6; 10).','(3; 7).'],['A line has gradient 2. What is the gradient of a line perpendicular to it?','-½.']]},
'Functions':{q:[['Give the turning point of y = (x - 2)² + 3.','(2; 3).'],['Find the y-intercept of y = x² - 4x + 1.','1.'],['Does y = -2x² + 5 open up or down?','Down, because a is negative.']]},
'Trigonometry':{q:[['The hypotenuse is 10 cm and the angle is 30°. Find the opposite side.','10 × sin 30° = 5 cm.'],['A 6 m ladder leans at 60° to the ground. How high does it reach?','6 × sin 60° = 5.2 m.'],['What is tan 45°?','1.']]},
'Measurement':{q:[['Find the volume of a box 4 cm by 3 cm by 5 cm.','60 cm³.'],['Find the volume of a cylinder with r = 2 cm and h = 7 cm.','About 88 cm³.'],['Find the surface area of a cube with sides of 3 cm.','6 × 9 = 54 cm².']]},
'Probability':{q:[['A die is rolled once. Find the probability of a number greater than 4.','2 out of 6, which is 1 in 3.'],['A coin is tossed twice. Find the probability of two heads.','½ × ½ = ¼.'],['A bag has 3 red and 5 blue balls. Find the probability of picking blue.','5 in 8.']]},
'Vectors in two dimensions':{q:[['A 10 N force acts at 60° to the horizontal. Find the horizontal part.','10 × cos 60° = 5 N.'],['Is speed a vector or a scalar?','A scalar.'],['Forces of 3 N east and 4 N north act together. Find the resultant size.','5 N.']]},
'Newton\'s laws':{q:[['A 5 kg box accelerates at 2 m/s². Find the net force.','10 N.'],['A net force of 12 N acts on 4 kg. Find the acceleration.','3 m/s².'],['Why do you move forward when a car brakes?','Your body keeps moving until a force stops it. That is the first law.']]},
'Atomic combinations':{q:[['How many bonds does carbon form?','Four.'],['Is the bond in O2 polar?','No. Both atoms pull equally.'],['What shape is a water molecule?','Bent, or angular.']]},
'Intermolecular forces':{q:[['Which has the higher boiling point, water or methane?','Water, because it has hydrogen bonds.'],['Name the force between non-polar molecules.','London forces.'],['Why does ice float?','Hydrogen bonds hold the molecules further apart, so ice is less dense.']]},
'Electrostatics':{q:[['The distance between two charges is doubled. What happens to the force?','It becomes 4 times smaller.'],['Two negative charges are close together. What happens?','They repel.'],['Give the unit of charge.','The coulomb, C.']]},
'Electric circuits':{q:[['A 12 V battery is connected to a 4 ohm resistor. Find the current.','I = V ÷ R = 3 A.'],['Resistors of 2, 3 and 5 ohms are in series. Find the total.','10 ohms.'],['Two 6 ohm resistors are in parallel. Find the total.','3 ohms.']]},
'Comprehension':{q:[['What is the difference between a fact and an opinion?','A fact can be proved. An opinion is what someone believes.'],['What does it mean to infer?','To work something out from clues in the text.'],['A question is worth 3 marks. How many points should you make?','Three.']]},
'Summary writing':{q:[['Should a summary include your opinion?','No.'],['What should you leave out?','Examples, repetition and quotations.'],['How many points are usually needed for a 7-point summary?','Seven, one for each main idea.']]},
'Narrative essays':{q:[['Rewrite so that it shows: She was nervous.','For example: She folded the paper until it would not fold again.'],['What is a first-person narrator?','A character who tells the story using I.'],['Name the three parts of a story.','Beginning, middle and end.']]},
'Language structures':{q:[['Correct this: The boys is here.','The boys are here.'],['Change to passive: Thabo kicked the ball.','The ball was kicked by Thabo.'],['Which is right: its colour or it\'s colour?','Its colour.']]},
'Poetry':{q:[['What is a metaphor?','It says one thing is another, without like or as.'],['What is the effect of short lines?','They can slow the reader down or make a moment feel sudden.'],['What is the tone of a poem?','The poet\'s attitude or feeling.']]},
'Begrip':{q:[['Wat is \'n feit?','Iets wat bewys kan word.'],['Wat beteken die woord vlugtig?','Vinnig, of kort van duur.'],['Gee \'n sinoniem vir bly.','Gelukkig.']]},
'Opsomming':{q:[['Mag jy voorbeelde insluit?','Nee.'],['Mag jy jou eie mening gee?','Nee.'],['Waar skryf jy die getal woorde?','Onderaan die opsomming.']]},
'Taalstrukture':{q:[['Skryf in die verlede tyd: Ek speel sokker.','Ek het sokker gespeel.'],['Skryf in die ontkenning: Sy is hier.','Sy is nie hier nie.'],['Gee die meervoud van boek.','Boeke.']]},
'Mondeling':{q:[['Hoe begin jy \'n toespraak?','Met \'n vraag, \'n feit of \'n kort storie.'],['Hoe lank moet jy praat?','Twee tot drie minute.'],['Wat doen jy as jy iets vergeet?','Haal asem, kyk na jou notas en gaan aan.']]},
'Letterkunde':{q:[['Wat is die tema van \'n verhaal?','Die boodskap of hoofgedagte.'],['Wat is die ruimte?','Waar en wanneer die storie gebeur.'],['Wat is \'n verteller?','Die een wat die storie vertel.']]},
'Microorganisms':{q:[['Why will antibiotics not cure flu?','Flu is caused by a virus.'],['Name one useful bacterium.','For example, the bacteria that turn milk into yoghurt.'],['How does washing your hands help?','It removes germs before they can enter the body.']]},
'Plant diversity':{q:[['Which group has seeds inside a fruit?','Flowering plants.'],['Why do mosses stay small?','They have no veins to carry water.'],['Name one plant that makes cones.','A pine tree.']]},
'Photosynthesis':{q:[['Name the gas that plants give off in the light.','Oxygen.'],['Which chemical tests for starch?','Iodine. It turns blue-black.'],['Why is a plant kept in the dark before a starch test?','So that it uses up the starch already in its leaves.']]},
'Animal nutrition':{q:[['Where does the digestion of starch begin?','In the mouth.'],['What does bile do?','It breaks fat into small drops.'],['How do villi help?','They give more surface for food to be absorbed.']]},
'Cellular respiration':{q:[['Name the part of the cell where it mostly happens.','The mitochondrion.'],['Why do muscles burn during a sprint?','They make lactic acid when there is too little oxygen.'],['What is the energy carrier called?','ATP.']]},
'Integers':{q:[['Work out -7 + 12.','5.'],['Work out -4 × -6.','24.'],['Work out 3 - (-5).','8.']]},
'Exponents':{q:[['Work out 2 to the power 5.','32.'],['Simplify x² × x³.','x to the power 5.'],['Work out 9 to the power 0.','1.']]},
'Algebraic expressions':{q:[['Simplify 3a + 5b + 2a.','5a + 5b.'],['Expand 4(x - 3).','4x - 12.'],['Factorise 6y + 9.','3(2y + 3).']]},
'Equations':{q:[['Solve x + 7 = 12.','x = 5.'],['Solve 3x - 4 = 11.','x = 5.'],['Solve 2(x + 1) = 10.','x = 4.']]},
'Cells':{q:[['Which part controls the cell?','The nucleus.'],['Name one thing only plant cells have.','A cell wall, or chloroplasts.'],['What instrument do we use to see cells?','A microscope.']]},
'Atoms and compounds':{q:[['Is water an element or a compound?','A compound.'],['Which atoms are in CO2?','One carbon and two oxygen.'],['Give the symbol for sodium.','Na.']]},
'Food chains':{q:[['Name the producer: grass, zebra, lion.','Grass.'],['What does the arrow show?','Where the energy goes.'],['What happens to lions if the zebras disappear?','They have less food, so there will be fewer lions.']]},
'Structures':{q:[['Why do bridges use triangles?','Triangles do not change shape easily.'],['Which force acts in a rope that is pulled?','Tension.'],['Name one shell structure.','For example, an egg or a helmet.']]},
'Levers and gears':{q:[['What is the fixed point of a lever called?','The fulcrum.'],['A small gear drives a big gear. Does the big gear turn faster or slower?','Slower.'],['Name a lever in your kitchen.','For example, a bottle opener.']]},
'Electrical systems':{q:[['What does a switch do?','It opens and closes the circuit.'],['What does a cell give the circuit?','Energy.'],['Why does a bulb go off when a wire is loose?','The circuit is open.']]},
'Colour and shade':{q:[['Which colours make green?','Blue and yellow.'],['What is a tint?','A colour mixed with white.'],['What is the opposite of blue on the wheel?','Orange.']]},
'Rhythm and beat':{q:[['What is tempo?','The speed of the music.'],['How many beats are in a bar of 4/4?','Four.'],['What is the difference between beat and rhythm?','The beat stays steady. The rhythm changes.']]},
'Drama skills':{q:[['Name three tools an actor uses.','Voice, face and body.'],['What is a monologue?','A long speech by one character.'],['Why should you not turn your back on the audience?','They cannot see your face or hear you well.']]}
};
Object.assign(TASKDOC,{
'acc-t1':['Debtors and creditors'],'geo-t1':['Climate and weather'],'mat-t1':['Functions'],'mat-inv':['Measurement'],'mat-hw':['Probability'],'phy-pr':['Electric circuits',['Connect a battery, a resistor, an ammeter and a voltmeter as shown by your teacher.','Take five readings of voltage and current.','Draw a graph of voltage against current, and find the gradient.']],'phy-t1':['Newton\'s laws'],'phy-hw':['Electric circuits'],'phy-rev':['Electrostatics'],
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
'c9-pe':['Drama skills',['Work in a group of three or four.','Perform a scene of 3 minutes with a clear beginning and end.']]});
Object.assign(LESSONS,{
'Debtors and creditors':{q:[['Who is a debtor?','Someone who owes the business money.'],['Who is a creditor?','Someone the business owes money to.'],['Is a debtor an asset or a liability?','An asset.']]},
'Financial statements':{q:[['Which statement shows the profit?','The income statement.'],['Which statement shows what a business owns and owes?','The balance sheet.'],['Give the accounting equation.','Assets = equity + liabilities.']]},
'Climate and weather':{q:[['What is the difference between weather and climate?','Weather is one day. Climate is the pattern over many years.'],['Which instrument measures rainfall?','A rain gauge.'],['Why is the coast milder than inland?','The sea heats and cools slowly.']]},
'Maps and scale':{q:[['On a 1:50 000 map, how far is 2 cm?','1 km.'],['What do close contour lines show?','A steep slope.'],['Which direction is a bearing of 90°?','East.']]}});
const DOCS=new Set(Object.keys(LESSONS));
const lessonAt=(cid,topic,name)=>{const l=lesson(cid,topic),x=l.ls?.[name]||{},d=l.doc||topic;return{files:x.files||(DOCS.has(d)?[docOf(d)]:[]),yt:x.yt||''}};
const ytId=v=>/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/.exec(v||'')?.[1]||'';
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const docOf=t=>({n:t,u:'doc/'+slug(t),p:2,t:'application/pdf'});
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
const PACKS={neo:{g:'Grade RR',l:[['Wax crayons, pack of 12',2,32],['Glue stick',2,22],['Playdough, pack of 4',1,60],['Plastic apron',1,45],['Scrapbook',1,38],['Tissues, box',4,20],['Wet wipes, pack',4,30]]},lerato:{g:'Grade 12',l:[['A4 hardcover books, 192 pages',7,42],['Exam pads',3,35],['Ring binder with dividers',2,68],['Black pens, pack of 5',2,25],['Pencils and eraser set',1,48],['Highlighters, pack of 4',1,55],['Maths set',1,65],['Scientific calculator',1,340],['Graph paper pad',1,38],['Glue stick',2,22],['Book covers, pack of 10',1,45]]},
sipho:{g:'Grade 10',l:[['A4 hardcover books, 192 pages',9,42],['Exam pads',2,35],['Ring binder with dividers',1,68],['Black pens, pack of 5',2,25],['Pencils and eraser set',1,48],['Colouring pencils, pack of 24',1,85],['Maths set',1,65],['Scientific calculator',1,340],['Glue stick',2,22],['Scissors',1,28],['Book covers, pack of 10',1,45]]},
kamo:{g:'Grade 3',l:[['A4 exercise books, 72 pages',8,14],['Pencils and eraser set',2,48],['Colouring pencils, pack of 24',1,85],['Wax crayons, pack of 12',1,32],['Glue stick',4,22],['Scissors',1,28],['Scrapbook',2,38],['Book covers, pack of 10',1,45]]}};
const DUES=[
{id:'bus',g:'transport',icon:'bus',t:'Transport',s:'Term 1 2027',each:1200,who:'Transport users',kids:['lerato','sipho'],by:dt(2027,1,14)},
{id:'scard',g:'school',icon:'card',t:'Student card',s:'One per child',each:50,who:'All learners',by:dt(2027,1,14),pc:35},
{id:'lib',g:'school',icon:'book',t:'Library fine',s:'Book 12 days late',each:24,who:'Lerato Dlamini',kids:['lerato'],by:dt(2026,11,20)},
{id:'win',g:'school',icon:'alert',t:'Damage fine',s:'Broken window',each:180,who:'Sipho Dlamini',kids:['sipho'],by:dt(2026,11,30)},
{id:'civ',g:'event',icon:'shirt',t:'Civvies day',s:'Fundraiser',each:10,who:'All learners',kids:['lerato','sipho','kamo','neo'],by:dt(2026,11,6)},
{id:'choir',g:'event',icon:'bus',t:'Choir festival in Pretoria',s:'Trip',each:180,who:'Choir',kids:['lerato'],by:dt(2026,11,9)},
{id:'camp',ref:'CAMP',g:'event',icon:'bus',t:'Grade 9 camp',s:'Trip',each:1450,who:'Grade 9',kids:['sipho'],by:dt(2026,11,13),form:'camp'}];
const MED0={neo:[['Allergies',''],['Conditions and medicine',''],['Medical aid',''],['Doctor','']],lerato:[['Allergies',''],['Conditions and medicine',''],['Medical aid',''],['Doctor','']],sipho:[['Allergies',''],['Conditions and medicine',''],['Medical aid',''],['Doctor','']],kamo:[['Allergies',''],['Conditions and medicine',''],['Medical aid',''],['Doctor','']]};
const EMERG0=[];
const PICK0=[];
const SEEDPAY=[{id:'P-1056',parts:[['event',180,'main','CHOIR']],what:'Choir festival in Pretoria · Lerato',amt:180,when:'Today 08:12',status:'pending'},{id:'P-1055',parts:[['stationery',65,'main','STAT']],what:'Maths set',kid:'sipho',amt:65,when:'Sat 31 Oct',status:'failed',note:'The bank declined the card. No money was taken.'},{id:'P-1051',parts:[['cafe',50,'main','CAFE']],what:'Chicken wrap, Orange juice',kid:'lerato',amt:50,when:'Fri 30 Oct',status:'paid'},{id:'P-1048',parts:[['stationery',25,'main','STAT']],what:'Black pens, pack of 5',kid:'sipho',amt:25,when:'Tue 27 Oct',status:'paid'},{id:'P-1042',parts:[['fees',500,'main','FEES']],what:'School fees · Term 4',amt:500,when:'15 Oct',status:'paid'},{id:'P-1040',parts:[['stationery',35,'main','STAT']],what:'Exam pad',kid:'lerato',amt:35,when:'14 Oct',status:'paid'}];
const SEEDASK=[{id:'RQ-SEED1',sums:{gear:110},kid:'sipho',what:'Rugby pin, Crest socks (size 6–8)',items:[['gear','Rugby pin',1],['gear','Crest socks',1]],lines:[['Rugby pin',35],['Crest socks (size 6–8)',75]],amt:110,cafe:false,at:'Today 07:50',status:'waiting'}];
{const T=t=>PERIODS.findIndex(p=>p[0]===t);new Set(Object.keys(CLASSES).map(k=>dataOf(k).classes)).forEach(l=>{l.push(...[2,4,1,3,5].flatMap((from,i)=>l.filter(r=>r[0]===from).map(r=>{const p=T(r[2]),q=p>=0&&p<2&&PERIODS[p][1]===r[3]?PERIODS[p^1]:[r[2],r[3]];return[6+i,r[1],...q,r[4]]})));l.sort((x,y)=>x[0]-y[0]||x[2].localeCompare(y[2]))})}
const EVENTS=SCHOOL.events;
const INFO={name:'Ridgeview School',full:'Ridgeview School',brand:'',crest:'',feesWarn:'Can’t pay by the due date? Please talk to the school office about a payment plan.',slots:['10:00 break','12:15 break'],collect:'12 Jan 2027',extra:'Maths and Science, Wednesdays 14:30',extraSubs:['Mathematics','Physical Sciences'],extraDays:['Wed 4 Nov · 14:30','Wed 11 Nov · 14:30'],nameFee:60,cardFee:50,latePct:10,staffIn:'07:15',mail:'office@ridgeview.example',hours:'Mon to Fri, 07:30 to 14:30'};
const FORMS=[
{id:'reenrol',icon:'form',t:'Re-enrolment for 2027',from:'Principal',x:'Is your child coming back to Ridgeview School next year?',who:'All learners',cd:dt(2026,11,30),pc:58,yn:true},
{id:'camp',icon:'bus',t:'Grade 9 camp',from:'Mr Mokoena · Grade 9 head',x:'Magaliesberg, 29–31 Jan 2027. The bus leaves school at 07:00 on Friday. The camp costs R 1 450 per child, under Payments. May your child go?',who:'Grade 9',cd:dt(2026,11,13),pc:85,yn:true},
{id:'subjects',icon:'book',t:'Grade 10 subject choices',from:'Principal',x:'Every learner also takes Mathematics, English and Afrikaans.',who:'Grade 9',cd:dt(2026,11,20),pc:59,sub:true},
{id:'sport',icon:'award',t:'Summer sport',from:'Sports office',x:'Athletics, swimming, tennis or cricket. Does your child want to join? Write which one below.',who:'All learners',cd:dt(2026,11,6),pc:72,yn:true},
{id:'transport',icon:'bus',t:'School transport for 2027',from:'Transport office',x:'R 1 200 per child per term, under Payments. Will your child use the school bus? Write your suburb below.',who:'All learners',cd:dt(2026,11,30),pc:46,yn:true},
{id:'phones',icon:'shield',t:'New cellphone rule for 2027',from:'Principal',x:'From January, cellphones stay in school bags from 07:30 to 13:00. Teachers may allow them for a lesson.',who:'All learners',cd:dt(2026,11,15),pc:76}];
INFO.words=['stupid','idiot','moron','dumb','shut up','hate you','hit you','kill you','damn','crap','bullshit','shit','fuck','fok','bitch','bastard','asshole','kak','voetsek','bliksem','moer','poes'];
const LEET={'@':'a','4':'a','$':'s','5':'s','0':'o','1':'i','3':'e'};
const badWord=t=>{const s=` ${t.toLowerCase().split(/[^\p{L}\d@$]+/u).map(w=>/\p{L}/u.test(w)?w.replace(/[@4$5013]/g,c=>LEET[c]).replace(/(.)\1{2,}/gu,'$1'):w).join(' ')} `;return INFO.words.find(w=>new RegExp(` ${w.toLowerCase().trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(s|es|ed|er|ers|ing)? `,'u').test(s))};
const ansOf=(f,n)=>{if(!f.yn)return'';const k=kidOf(n),v=store.get('forms',{})[f.id];return k?v?.a?.[k.id]||'':hash(n+f.id+'a')%100<82?'Yes':'No'};
const FAMS=[{id:'f1',n:'van der Merwe',m:['Hannah van der Merwe','Johan van der Merwe'],email:'vandermerwe.family@gmail.com',tel:'082 555 0164',in:'2026-01-12'},{id:'f2',n:'Zulu',m:['Bongani Zulu','Lindiwe Zulu'],email:'zulu.family@gmail.com',tel:'073 555 0138',in:'2026-01-13'}];
const DONORS=[['Pretorius Motors',15000],['Old Ridgeviewians Club',12000],['Coetzee Attorneys',7500],['The Naidoo family',3000],['Anonymous',2000],['The Khumalo family',1500],['The Molefe family',800]].map(([n,a])=>({n,a}));
const donate=(n,a)=>{const d=DONORS.find(x=>x.n.toLowerCase()===n.trim().toLowerCase());if(d)d.a+=a;else DONORS.push({n:n.trim(),a})};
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
const CONSENT=[{id:'acc',t:'Learning platform account',must:true,each:true},{id:'photos',t:'Photos in the school gallery and newsletter',each:true},{id:'wa',t:'WhatsApp messages about my children'}];
const CONSENT0={'photos-lerato':true,'photos-sipho':true,'photos-kamo':true,'photos-neo':true,wa:true};
const CONLOG0=[['Gallery photos turned on','3 Mar 2026 · 07:15'],['WhatsApp messages turned on','12 Jan 2026 · 19:44'],['Consent given for the children’s accounts','12 Jan 2026 · 19:42']];
const agreed=(id,kid)=>{const c=CONSENT.find(x=>x.id===id);return c.must||!!store.get('consent',CONSENT0)[c.each?id+'-'+kid:id]};
const ACCTS=[{id:'main',n:'School fund',bank:'FNB',no:'4821',own:'school'}];
const PAYT=[['fees','School fees','wallet','FEES'],['transport','Transport','bus','TRANSPORT'],['school','Others','receipt','OTHERS'],['event','Trips and events','cal','EVENT'],['stationery','','book','STAT'],['uniform','','shirt','UNIFORM'],['gear','','bag','MERCH'],['cafe','','clock','CAFE'],['honours','','award','HONOURS'],['donate','Donations','heart','DONATE']].map(x=>({id:x[0],t:x[1],icon:x[2],r:x[3],a:'main'}));
const payT=id=>PAYT.find(x=>x.id===id);
const payN=x=>x.t||'Shop: '+SHOPCATS.find(c=>c[0]===x.id)[1];
const refCode=v=>v.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10);
const dueCode=d=>d.ref||refCode(d.t.split(' ')[0]);
const partsFor=(sums,code)=>Object.entries(sums).map(([k,v])=>[k,v,payT(k).a,code||payT(k).r]);
const payRef=r=>r.parts.map(x=>x[3]+'-'+refCode(famNo('home'))).join(', ');
const PERMS=[['classes','Classes and attendance'],['learners','Learner records'],['private','Medical, contact and ID details'],['subjects','Subjects and lessons'],['marks','Marking and marks'],['up','Moving learners up a grade'],['plan','Calendar, exams/tests and timetable'],['news','Announcements'],['talk','Messages'],['watch','Read everyone’s messages'],['gallery','Gallery, groups and awards'],['forms','Forms'],['gate','Gate scanning'],['extra','Extra lessons'],['access','Extensions and exam support'],['pay','Payments and school fees'],['accounts','Bank accounts and references'],['shop','Shop and stationery'],['orders','Orders'],['auto','Automations'],['reports','Reports'],['clock','Staff clock-in and hours'],['staff','Staff and roles'],['school','School details']];
const REACH=['classes','learners','subjects','marks','up','plan','news','talk','gallery','forms','access','reports'];
const LEVELS=[['','Off'],['own','Own'],...(ECD?[]:[['dept','Department']]),['all','School']];
const DEPTS=['Languages','Maths and science','Arts and technology','Sport','Foundation phase','Intermediate phase'];
const upto=(v,...l)=>Object.fromEntries(l.map(p=>[p,REACH.includes(p)?v:'all']));
const ROLES={principal:{n:'Principal',p:upto('all',...PERMS.map(x=>x[0]))},
hod:{n:'Head of department',p:upto('dept','classes','learners','subjects','marks','up','plan','news','talk','gallery','extra','access','auto','reports')},
teacher:{n:'Teacher',p:upto('own','classes','learners','subjects','marks','up','plan','news','talk','gallery','forms','gate','extra','access','reports')},
office:{n:'Office',p:upto('all','classes','learners','private','plan','news','talk','gallery','forms','gate','extra','clock')},
finance:{n:'Finance',p:upto('all','pay','accounts','orders','talk')},
shop:{n:'Shop and cafe',p:upto('all','shop','orders')},
coach:{n:'Sport and culture',p:upto('own','learners','plan','news','gallery','forms','talk')}};
const OWNFROM=()=>store.get('ownfrom',7);
const signOutAll=h=>{const t=store.get('trust',{});t[h]=0;store.set('trust',t);store.set('kick',{h,at:Date.now()});return t};
const ownSign=k=>gOf(k.cls)>=OWNFROM();
const GRADES=()=>[...new Set(clsAll().map(gOf))].sort((a,b)=>a-b);
const STAFF=[{id:'khoza',n:'Mrs N. Khoza',r:'principal'},{id:'jacobs',n:'Mr R. Jacobs',r:'hod',dept:'Maths and science'},{id:'mbele',n:'Ms S. Mbele',r:'office'},{id:'naidoo',n:'Mr A. Naidoo',r:'finance'},{id:'grobler',n:'Mrs H. Grobler',r:'shop'},{id:'tau',n:'Coach L. Tau',r:'coach',dept:'Sport'},...[...new Map([...SCHOOL.courses,...SIPHO.courses].map(c=>[c.lid,c.lect]))].map(([id,n])=>({id,n,r:'teacher',dept:DEPTS[['mahlangu','bruyn'].includes(id)?0:['botha','smit'].includes(id)?2:1]})),...Object.entries(YOUNG).map(([k,[n,id]])=>({id,n,r:'teacher',dept:DEPTS[gOf(k)<4?4:5]})),{id:'cele',n:'Mrs Z. Cele',r:'teacher',dept:DEPTS[1]},{id:'dlomo',n:'Mr L. Dlomo',r:'teacher',dept:DEPTS[4]},{id:'peters',n:'Mrs J. Peters',r:'teacher',dept:DEPTS[4]}];
const HOMECLS={lerato:'11B',sipho:'9D',kamo:'2A',neo:'RRRA'};
const cardFiles=(n,c)=>c.files?.length?c.files:c.doc?[{n:`Report card, ${n}, Term ${c.t} ${c.y}`,u:'doc/'+c.doc,p:1,t:'application/pdf'}]:[];
const personOf=k=>({lerato:SCHOOL,sipho:SIPHO,kamo:KAMO,neo:NEO})[k.id].person;
const KIDNAME=k=>personOf(k).first+' '+personOf(k).last;
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const roster=c=>[...KIDS.filter(k=>k.cls===c).map(KIDNAME),...CLASSES[c].mates].sort();
const everyone=()=>clsAll().flatMap(roster);
const kidOf=n=>KIDS.find(k=>KIDNAME(k)===n);
let CLSMAP=null;
const clsOf=n=>(CLSMAP=CLSMAP||new Map(Object.keys(CLASSES).flatMap(c=>roster(c).map(x=>[x,c])))).get(n);
const TEAMS=[['Choir','star','Ms Botha','Wed 14:00',9],['Hockey','flag','Mrs L. Venter','Tue and Thu 14:30',13],['Rugby','flag','Mr Mokoena','Mon and Wed 15:00',11],['Athletics','trend','Coach L. Tau','Fri 14:00',10],['Debating','msg','Ms T. Mahlangu','Tue 14:00',17],['Transport users','bus','Ms S. Mbele','Every school day',4]].map(([n,icon,lead,when,k])=>({n,icon,lead,when,kind:icon==='bus'?'service':'activity',m:everyone().filter(x=>kidOf(x)?({Choir:'lerato',Hockey:'lerato',Rugby:'sipho',Athletics:'sipho'}[n]||kidOf(x).id)===kidOf(x).id&&n!=='Debating':(icon==='bus'||gOf(clsOf(x))>7)&&hash(x+n)%k===0)}));
const UP={rule:{year:40,must:false,exam:40},stay:{},moved:{}};
const WEIGHT={'-1':100,0:100,1:100,2:100,3:100,4:75,5:75,6:75,7:40,8:40,9:40,10:25,11:25,12:25};
const finalOf=(g,y,e)=>(y*WEIGHT[g]+e*(100-WEIGHT[g]))/100;
const splitBar=g=>`<div class="wsp"><span>Year work <b class="num">${WEIGHT[g]}%</b></span><span>${WEIGHT[g]===100?'No exam':`Exam <b class="num">${100-WEIGHT[g]}%</b>`}</span><i><u style="width:${WEIGHT[g]}%"></u></i></div>`;
const yearCls=n=>UP.moved[n]?.from||clsOf(n);
const TAKE={};
const takes=(n,c)=>!c.el||(TAKE[n]?.some(x=>x===c.name)??hash(n+c.el)%2===(['phy','lif'].includes(c.pic)?1:0));
const CHOICES=[];
const CHANGES=[];
const choiceSets=g=>{const cs=clsAll().filter(c=>gOf(c)===g).flatMap(c=>dataOf(c).courses);return[...new Set(cs.filter(c=>c.el).map(c=>c.el))].sort().map(e=>({e,l:[...new Set(cs.filter(c=>c.el===e).map(c=>c.name))]}))};
const viewOf=k=>{const n=KIDNAME(k),c=yearCls(n)||HOMECLS[k.id],d=dataOf(c),own=HOMECLS[k.id]===c,courses=d.courses.filter(x=>takes(n,x)),has=new Set(courses.map(x=>x.id)),tasks=d.tasks.filter(t=>has.has(t.c));
return{person:personOf(k),cls:c,courses,units:d.units,classes:d.classes.filter(x=>has.has(x[1])),exams:d.exams.filter(x=>has.has(x[0])),events:EVENTS.filter(e=>!e[4]||namesIn(e[4]).includes(n)),
tasks:own?tasks:tasks.map(t=>{const m=MARKS[t.id]?.[n];return t.released&&m?.m!=null?{...t,mark:m.m,fb:m.fb,status:'marked'}:{...t,mark:null}})}};
Object.assign(TAKE,{'Lerato Dlamini':['Physical Sciences','Life Sciences'],'Ayanda Mokoena':['Physical Sciences','Life Sciences'],'Kabelo Molefe':['Accounting','Geography']});
const CARDS={};
const TERMDAY=[dt(2026,3,27),dt(2026,6,26),dt(2026,10,2),dt(2026,12,4)];
{const SAY=['A steady start to the year.','Good progress this term. Keep reading at home.','A hard-working term with better results.','A good year. Well done.'],TCH=['Mrs L. Venter','Mr Smit','Ms Ferreira','Ms Botha'],G7=['Mathematics','Natural Sciences','English Home Language','Afrikaans First Additional','Technology','Creative Arts'],G10=['Mathematics','Physical Sciences','English Home Language','Afrikaans First Additional','Life Sciences'];
[['lerato',66,9],['sipho',58,7],['kamo',74,0]].forEach(([id,base,g0])=>{const k=KIDS.find(x=>x.id===id),n=KIDNAME(k),l=CARDS[n]=[];[2024,2025,2026].forEach((y,i)=>{const g=g0+i;if(g<1)return;[1,2,3,4].forEach(t=>{if(y===2026&&t===4)return;const m=(g>9?G10:g>6?G7:GSUB(g)).map(s=>[s,Math.max(35,Math.min(92,base+hash(s+id)%19-9+hash(s+y+t+id)%9-4+i))]);l.push({y,t,g,m,abs:hash(id+y+t)%4,c:y===2026&&t===3?k.report:SAY[t-1],by:y===2026?CLASSES[k.cls].teacher:g<4?'Mrs P. Maluleke':TCH[(y+t+g0)%4],...(t===4?{f:m.map(x=>[x[0],Math.max(35,x[1]+hash(x[0]+y)%7-3)])}:{}),doc:'r-'+id+'-'+y+'-'+t})})})})}
const cardAvg=l=>l.length?Math.round(l.reduce((a,x)=>a+x[1],0)/l.length):null;
{const l=roster('9A');[[3,['Accounting','Geography']],[8,['Physical Sciences','Life Sciences']]].forEach(([i,subs],j)=>CHOICES.push({id:'c'+(j+1),n:l[i],g:10,subs,at:dt(2026,10,30,9+j,15),st:'wait'}));
CHANGES.push({id:'x1',cls:'11B',c:'eng',on:dt(2026,11,4),a:'10:00',st:'off',why:'Teacher training'},{id:'x2',cls:'9D',c:'m9',on:dt(2026,11,5),a:'10:00',st:'move',to:dt(2026,11,6),ta:'12:15',tb:'13:00',where:'Room 3',why:''})}
const CYCLE=[];
const isoD=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>String(v).padStart(2,'0')).join('-');
const shutDay=day=>EVENTS.some(e=>e[3]==='closed'&&!e[4]&&!e[0].getHours()&&sameD(e[0],day));
const cycAt=day=>CYCLE.filter(x=>x.on<=isoD(day)).at(-1);
const dayNo=day=>{const w=day.getDay(),c=cycAt(day),end=isoD(day);if(!(w%6)||shutDay(day))return 0;if(!c?.n)return w;let k=0;for(const d=new Date(c.on+'T00:00');isoD(d)<end;d.setDate(d.getDate()+1))if(d.getDay()%6&&(c.off==='run'||!shutDay(d)))k++;return(c.no-1+k)%c.n+1};
const cycTag=day=>{const n=cycAt(day)?.n&&dayNo(day);return n?' · Day '+n:''};
const cycN=()=>CYCLE.at(-1)?.n||0;
const lessonsOn=(d,day)=>{const no=dayNo(day);const at=x=>CHANGES.filter(h=>h.cls===d.cls&&h.c===x[1]&&sameD(h.on,day)&&h.a===x[2])[0];return[...d.classes.filter(x=>x[0]===no).map(x=>{const h=at(x);return{c:x[1],a:x[2],b:x[3],k:x[4],i:d.classes.indexOf(x),st:h?.st||'',h}}),...CHANGES.filter(h=>h.cls===d.cls&&h.st==='move'&&sameD(h.to,day)&&d.courses.some(c=>c.id===h.c)).map(h=>({c:h.c,a:h.ta,b:h.tb,k:'Moved here',st:'here',where:h.where,h}))].sort((x,y)=>x.a.localeCompare(y.a))};
const sameD=(a,b)=>a.toDateString()===b.toDateString();
const famOf=n=>FAMS.find(f=>f.m.includes(n));
const careOf=n=>{const c=CLASSES[clsOf(n)];c.care=c.care||{};return c.care[n]=c.care[n]||{}};
const famSync=f=>f.m.forEach(n=>{const c=careOf(n);c.home={...c.home,name:f.n,email:f.email,parents:f.parents||c.home?.parents||[]}});
const team=n=>TEAMS.find(t=>t.n===n);
[['Choir','Spring concert',dt(2026,9,12),'School hall',['choir1','choir5','choir4','choir2','choir3','choir7','choir6']],['Hockey','1st team vs St Mary\'s',dt(2026,8,9),'St Mary\'s (away)',['hockey2','hockey4','hockey3','hockey5','hockey6','hockey7']],['Rugby','U14 festival',dt(2026,5,2),'Ridgeview (home)',['huddle','line','fend','pickup','maul','ruck']]].forEach(([g,t,d,place,p])=>team(g).m.filter(n=>!kidOf(n)&&hash(n)%5<2).forEach(n=>{const i=hash(n+g)%p.length;FAMILY.albums.push({cat:'extra',act:g,who:n,t,d,place,imgs:[p[i],p[(i+2)%p.length]]})}));
const namesIn=w=>Array.isArray(w)?w:w==='All learners'?everyone():/^Grade (RRR|RR|R|\d+)$/.test(w)?clsAll().filter(c=>GN(gOf(c))===w.slice(6)).flatMap(roster):/^Class /.test(w)?CLASSES[w.slice(6)]?roster(w.slice(6)):[]:team(w)?team(w).m:[w];
const kidsIn=w=>{const l=new Set(namesIn(w));return KIDS.filter(k=>l.has(KIDNAME(k))).map(k=>k.id)};
const whoText=w=>Array.isArray(w)?w.length>2?w.length+' learners':w.map(whoLab).join(' and '):whoLab(w);
const FEE0={'-2':800,'-1':850,0:900,1:950,2:950,3:950,4:1000,5:1000,6:1000,7:1050,8:1100,9:1100,10:1250,11:1250,12:1400};
const FEES=[{id:'t4',t:'Term 4 2026',at:dt(2026,10,6),due:dt(2026,11,30),g:{...FEE0},sib:0}];
const LEDGER={};
const accounts=()=>{const f=[{id:'home',n:HOME.name,m:KIDS.map(KIDNAME)},...FAMS],in_=new Set(f.flatMap(x=>x.m));return[...f,...[...everyone(),...Object.keys(UP.moved).filter(n=>!UP.moved[n].to)].filter(n=>!in_.has(n)).map(n=>({id:n,n:lastOf(n),m:[n]}))]};
const NUMS={f:{},l:{},b:{},lastF:140,lastL:1000};
const bareN=n=>n.replace(/ \(RS [\d-]+\)$/,'');
const lastOf=n=>bareN(n).split(' ').slice(1).join(' ');
const famNo=id=>NUMS.f[id];
const learnNo=n=>{const k=kidOf(n);return k?personOf(k).no:NUMS.l[n]};
const bornOf=n=>{const k=kidOf(n);if(k)return personOf(k).dob;const d=NUMS.b[n];return d?`${+d.slice(8)} ${MONTHS[+d.slice(5,7)-1]} ${d.slice(0,4)}`:''};
const accId=n=>kidOf(n)?'home':famOf(n)?.id||n;
const nextL=()=>`RS 26-${++NUMS.lastL}`;
const numbering=()=>{const was=NUMS.lastF+NUMS.lastL;everyone().forEach(n=>{if(!kidOf(n)&&!NUMS.l[n])NUMS.l[n]=nextL()});accounts().forEach(x=>{const own=x.m.filter(n=>n!==x.id&&NUMS.f[n]);if(!NUMS.f[x.id])NUMS.f[x.id]=own.length?NUMS.f[own[0]]:'F-'+String(++NUMS.lastF).padStart(4,'0');own.forEach(n=>delete NUMS.f[n])});return was!==NUMS.lastF+NUMS.lastL};
const payDay=w=>w.startsWith('Today')?NOW:new Date(w.replace(/^[A-Z][a-z]{2} /,'')+' 2026');
const feeLines=x=>{const h=hash(x.id+'fees')%100,l=FEES.flatMap(f=>x.m.flatMap((n,i)=>{const c=gOf(yearCls(n)),a=f.g[c]||0,o=[{t:f.t+' · '+n.split(' ')[0],a,d:f.at}];if(i&&f.sib)o.push({t:'Sibling discount · '+n.split(' ')[0],a:-Math.round(a*f.sib/100),d:f.at});return o}));
if(x.id==='home')store.get('pay7',SEEDPAY).filter(r=>r.status==='paid').forEach(r=>r.parts.filter(p=>p[0]==='fees').forEach(p=>l.push({t:'Paid online',a:-p[1],d:payDay(r.when),how:'Card'})));
else{const t=x.m.reduce((a,n)=>a+(FEE0[gOf(yearCls(n))]||0),0),d=schoolDay(1+hash(x.id+'day')%(TERMDAYS-2));if(h<56)l.push({t:'Paid online',a:-t,d,how:'Card'});else if(h<74)l.push({t:'Bank transfer',a:-t/2,d,how:'EFT'});else if(h<80)l.push({t:'Bursary',a:-t/2,d:dt(2026,10,7)});else if(h>91)l.unshift({t:'Term 3 balance',a:t/2,d:dt(2026,7,21),old:1})}
return[...l,...(LEDGER[x.id]||[])].sort((a,b)=>a.d-b.d)};
const feeOwed=x=>feeLines(x).reduce((a,l)=>a+l.a,0);
const feeDue=()=>FEES.at(-1).due;
const homeAcc=()=>accounts()[0];
const duePaid=(d,n)=>{const p=store.get('paid',{}),k=kidOf(n);if(k)return!!p[d.id+'-'+k.id];return p[d.id+'-'+n]??hash(n+d.id)%100<(d.pc??(d.by<dt(2026,11,12)?64:28))};
const formDone=(f,n)=>kidOf(n)?!!store.get('forms',{})[f.id]:hash(n+f.id)%100<(f.pc||0);
const STATED=(n,r)=>`I state that this form was submitted by me${n?', '+n:''}${r?', '+r:''}. The school keeps the date, time and my IP address with it.`;
const sampleIp=n=>'203.0.113.'+(hash(n)%250+1);
const FORMLOG0=[['parents','Parents/guardians',12,[['Family name','Dlamini']]],['home','Home address',12,[['Address','Sent']]],['child','Your children',14,[['Children','Sent']]],['payer','Who pays the fees',14,[['Name','Themba Dlamini']]]].map(([f,t,d,rows])=>({id:'r0'+f,kind:'det',f,t,rows,kids:KIDS.map(KIDNAME),n:'Naledi Dlamini',r:'Mother',say:STATED('Naledi Dlamini','Mother'),ip:sampleIp('Naledi Dlamini'),at:dt(2026,1,d,19,42).getTime()})).reverse();
const formlog=()=>store.get('formlog',FORMLOG0);
const logForm=(o,by)=>{const c=new Date(),at=new Date(NOW);at.setHours(c.getHours(),c.getMinutes(),c.getSeconds());store.set('formlog',[{id:'r'+Date.now().toString(36),...o,...by,say:STATED(by.n,by.r),ip:sampleIp(by.n),at:at.getTime()},...formlog()])};
const recWhen=r=>{const d=new Date(r.at);return`${fdate(d)} ${d.getFullYear()}, ${ftime(d)}`};
const doubles=(d,t)=>t.type==='test'&&d.exams.some(e=>e[0]===t.c&&e[5]==='test'&&sameD(e[1],t.due));
const exKind=e=>e[5]==='test'?'test':'exam';
const regKey=(d,c)=>d+'-'+c;
const regDone=(d,c)=>REG.done?.[regKey(d,c)]||(d<TERMDAYS-1||!isEcd(c)&&!['11B','10B','9D'].includes(c)?{by:CLASSES[c].teacher,at:new Date(schoolDay(d).getTime()+(7*60+46+hash(c+d)%14)*6e4)}:null);
const TERMDAYS=20;
const schoolDay=i=>{const d=new Date(NOW);d.setHours(0,0,0,0);for(let n=TERMDAYS-1-i;n>0;){d.setDate(d.getDate()-1);if(d.getDay()%6)n--}return d};
const attOf=k=>Math.floor((TERMDAYS-k.abs.length)/TERMDAYS*100);
const lesson=(cid,n)=>LESSONS[cid+':'+n]||LESSONS[n]||{};
const lessonNames=(cid,u)=>lesson(cid,u[0]).names||Array.from({length:u[1]},(_,i)=>i===0?'Overview':i===u[1]-1?'Check yourself':`${u[0]} · part ${i}`);
const qsOf=t=>t.qs||QS;
const pict=(id,w=480)=>/^(data|https):/.test(id)?id:PHOTOS[id]||/^\d/.test(id)?PIC(id,w):`img/${id}.webp`;
const PLAN0=[{a:'07:00',t:'Arrival',k:'in'},{a:'08:00',t:'Breakfast',k:'meal'},{a:'08:30',t:'Morning ring',k:'do'},{a:'09:00',t:'Creative time',k:'do'},{a:'10:00',t:'Snack',k:'meal'},{a:'10:30',t:'Outside play',k:'do'},{a:'11:30',t:'Story time',k:'do'},{a:'12:00',t:'Lunch',k:'meal'},{a:'12:30',t:'Nap',k:'nap'},{a:'14:30',t:'Home time',k:'out'}];
const planOf=c=>CLASSES[c].plan||PLAN0;
const LASTDAY=TERMDAYS-1,hm=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
const SCANS={'Neo Dlamini':{19:{in:'07:25',inBy:'Naledi Dlamini'},18:{in:'07:20',inBy:'Naledi Dlamini',out:'14:35',outBy:'Themba Dlamini'}}};
const adultsOf=n=>{const k=kidOf(n),c=k?{home:HOME,pick:store.get('pick',PICK0)}:CLASSES[clsOf(n)].care?.[n];return[...(c?.home?.parents||[]).map(p=>[p.n,p.r,p.p]),...(c?.pick||[]).map(p=>[p[0],p[1]])]};
const logOf=(n,d)=>{const x=SCANS[n]?.[d];if(x)return x;const h=hash(n+'day'+d),two=v=>String(v).padStart(2,'0'),by=adultsOf(n)[(h>>3)%3?0:1]?.[0];if(d===LASTDAY&&h%5===0)return{};return{in:'07:'+two(5+h%50),inBy:by,...(d===LASTDAY?{}:{out:'14:'+two(30+h%25),outBy:(h>>5)%4?by:adultsOf(n)[2]?.[0]||by})}};
const AREAS=[['Language and Literacy','msg',['Recognises own name','Identifies alphabet letters','Knows letter sounds','Recognises common sight words','Listens attentively during stories','Answers questions about stories','Retells a story in sequence'],['Speaks clearly','Uses complete sentences','Vocabulary development','Follows one-step instructions','Follows two-step instructions'],['Rhyming words','Writes own name','Holds a pencil correctly'],['Draws recognisable pictures','Attempts independent writing']],
['Mathematics','layers',['Counts orally','Counts objects accurately','Recognises numbers','Matches numbers to quantities','Identifies shapes','Names shapes','Identifies colours'],['Sorts objects by colour','Sorts by size','Sorts by shape','Understands patterns','Completes patterns','Compares quantities (more or less)'],['Understands same and different','Understands big and small','Understands long and short','Basic measurement concepts'],['Simple addition with objects','Simple subtraction with objects']],
['Cognitive Development','compass',['Problem-solving','Memory recall','Concentration'],['Matches pictures','Matches objects','Sequences events'],['Classifies objects','Predicts outcomes','Identifies missing objects'],['Independent thinking']],
['Emotional Development','heart',['Identifies emotions','Independence'],['Perseveres with difficult tasks'],[],[]],
['Creativity','pen',['Drawing','Painting'],['Imaginative play','Music participation','Singing'],['Dancing','Builds creatively'],['Storytelling']],
['Classroom Behaviour','users',['Arrives ready to learn','Completes tasks','Stays on task'],['Moves between activities','Listens to instructions','Asks questions'],['Works independently','Works in groups'],['Shows respect for classroom materials']],
['Well-being','shirt',['Washes hands without help','Uses the toilet without help','Eats without help'],['Dresses without help','Runs, jumps and climbs','Throws and catches a ball'],['Balances on one foot','Stays safe while playing'],['Names healthy foods']],
['Knowledge of the World','mappin',['Knows own family members','Names parts of the body','Names common animals'],['Talks about the weather','Knows who helps us'],['Knows the days of the week','Cares for plants and animals'],['Names the seasons','Knows basic road safety']]];
const SKILLS=AREAS.flatMap((x,i)=>[1,2,3,4].flatMap(q=>x[q+1].map(t=>({t,q,i})))).map((k,j)=>({...k,j}));
const SCORES=['Not yet','Emerging','Developing','Proficient'],GOAL=80,TERM=4;
const ELEVELS=[['On Track','ok'],['Progressing','gold'],['Needs Support','bad']];
const PROG={};
Object.keys(CLASSES).filter(isEcd).flatMap(roster).forEach(n=>{const a=n==='Neo Dlamini'?3.7:[0,1,2,3,3,4,4,2][hash(n+'able')%8];PROG[n]={};[1,2,3,4].forEach(t=>{PROG[n][t]={c:'',s:SKILLS.map(k=>k.q>t||t===TERM&&k.q===t&&k.i>1?'-':Math.min(3,Math.max(0,Math.floor(.55+a*.42+(t-k.q)*.35-.3+hash(k.t+n)%97/97+(n==='Neo Dlamini'&&k.i===4?.6:0))))).join('')}})});
['Neo is getting used to a new class and is starting to make friends.','Neo joins in with songs now and listens well at story time.','Neo loves building and counts the blocks out loud. Reading together at home will help with longer sentences.','Neo waits for a turn now and helps to pack away.'].forEach((c,i)=>{PROG['Neo Dlamini'][i+1].c=c});
Object.keys(CLASSES).filter(isEcd).forEach(k=>roster(k).forEach(n=>{CARDS[n]=[1,2,3].map(t=>({y:2026,t,g:gOf(k),by:CLASSES[k].teacher,at:TERMDAY[t-1],files:[],s:PROG[n][t].s,c:PROG[n][t].c}))}));
const progOf=(n,t)=>PROG[n]?.[t]||{s:'-'.repeat(SKILLS.length),c:''};
const scoreOf=(n,t,i,s=progOf(n,t).s)=>{const l=SKILLS.filter(k=>k.q<=t&&(i==null||k.i===i)).map(k=>({...k,v:s[k.j]==='-'?null:+s[k.j]})),d=l.filter(k=>k.v!=null);return{l,d,top:d.filter(k=>k.v===3).length,pc:d.length?Math.floor(d.reduce((a,k)=>a+k.v,0)/d.length/3*100):null}};
const eLevel=pc=>pc==null?['Not scored yet','']:ELEVELS[pc>=GOAL?0:pc>=50?1:2];
const levelOf=(n,t=TERM)=>eLevel(scoreOf(n,t).pc);
const cover3=id=>PHOTOS[id]?PHOTOS[id].d:`img/s-${id}.svg`;
const crest=()=>INFO.crest?PHOTOS[INFO.crest].d:'img/crest.svg';
const paint=()=>{const r=document.documentElement.style,b=INFO.brand;[['--em',b],['--em-soft',`color-mix(in srgb,${b} 10%,#fff)`],['--em-text',`color-mix(in srgb,${b} 85%,#000)`]].forEach(([k,v])=>b?r.setProperty(k,v):r.removeProperty(k))};
const only=(l,f)=>{l.splice(0,l.length,...l.filter(f))};
const PARTS=['subjects','access','extra','up','auto'];
const OFF=ECD?PARTS:['gate'];
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',newCode=()=>{let c;do c=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>ABC[b%32]).join('');while([IDCARDS,STAFFCARDS].some(x=>x.off[c]||Object.values(x.on).includes(c)));return c};
const sampleCode=n=>{let a=hash(n),b=hash(n+'card');return Array.from({length:12},()=>{a=Math.imul(a^a>>>15,0x2c1b3c6d)+b>>>0;b=Math.imul(b^b>>>13,0x297a2d39)+a>>>0;return ABC[(a^b>>>11)>>>27]}).join('')};
const IDCARDS={on:{},off:{}},STAFFCARDS={on:{},off:{}},STAFFLOG={},LREG={};
{Object.keys(CLASSES).forEach(c=>{if(isEcd(c)!==ECD)delete CLASSES[c]});
only(KIDS,k=>CLASSES[k.cls]);CLSMAP=null;
const names=new Set(everyone()),here=o=>Object.keys(o).forEach(n=>{if(!names.has(n))delete o[n]}),kid=id=>KIDS.some(k=>k.id===id);
only(STAFF,s=>s.r==='teacher'?clsAll().some(c=>CLASSES[c].teacher===s.n||dataOf(c).courses.some(x=>x.lid===s.id)):!ECD||!['hod','coach'].includes(s.r));
only(FAMILY.awards,x=>kid(x.k)||names.has(x.k));only(FAMILY.albums,x=>names.has(x.who));
only(ACCESS,x=>names.has(x.n));only(CHOICES,x=>names.has(x.n));only(CHANGES,x=>CLASSES[x.cls]);
[CARDS,SCANS,PROG,TAKE].forEach(here);Object.keys(PACKS).forEach(k=>{if(!kid(k))delete PACKS[k]});
TEAMS.forEach(t=>only(t.m,n=>names.has(n)));FAMS.forEach(f=>only(f.m,n=>names.has(n)));only(FAMS,f=>f.m.length);
only(SEEDPAY,r=>r.kid?kid(r.kid):!ECD||r.parts[0][0]==='fees');only(SEEDASK,r=>kid(r.kid));
only(PERMS,p=>!OFF.includes(p[0]));
if(ECD){Object.assign(INFO,{name:'Ridgeview Pre-school',full:'Ridgeview Pre-school',staffIn:'07:00',hours:'Mon to Fri, 06:30 to 17:00'});
PERMS.find(p=>p[0]==='plan')[1]='Calendar';CLASSES.RRA.nm='Ladybug';CLASSES.RRRA.nm='Penguin';delete ROLES.hod;delete ROLES.coach;STAFF.forEach(s=>{delete s.dept});only(TEAMS,t=>t.kind==='service');
only(EVENTS,e=>/^(Civvies|Carols|School)/.test(e[1]));EVENTS.push([dt(2026,11,26,10,0),'Year-end concert','Butterfly room','event'],[dt(2026,12,4,12,0),'Progress reports','From the class teacher','event']);EVENTS.sort((a,b)=>a[0]-b[0]);
only(NEWS,n=>['Enrolment','Fundraiser'].includes(n.cat));NEWS.push({cat:'Event',icon:'star',t:'Year-end concert',by:'Principal',at:dt(2026,10,28,10,0),when:dt(2026,11,26,10,0),x:'Families are welcome.'});NEWS.forEach(n=>{if(n.by==='Learner council')Object.assign(n,{by:'Principal',x:'The money goes to new outdoor toys.',px:'R10 each, under Payments. The money goes to new outdoor toys.'})});
only(FORMS,f=>['reenrol','transport'].includes(f.id));FORMS[0].x=`Is your child coming back to ${INFO.name} next year?`;
only(DUES,d=>['civ','scard','bus'].includes(d.id));
Object.keys(SHOP).forEach(k=>{if(!['uniform','stationery'].includes(k))delete SHOP[k]});only(SHOP.stationery,()=>false);only(SHOP.uniform,x=>['School jersey','School bag'].includes(x.n));only(SHOPCATS,c=>['stationery','uniform'].includes(c[0]));only(PAYT,p=>!['gear','cafe','honours'].includes(p.id));
const MOMS=['Nomvula','Thandi','Anele','Lerato','Priya','Chantel','Busisiwe','Zinhle'],DADS=['Sizwe','Mandla','Johan','Kagiso','Vusi','Riaan','Themba','Lunga'],GRANS=['Gogo Maria','Gogo Esther','Ouma Anna','Gogo Grace','Gogo Ruth'],tel=h=>`0${72+h%12} 555 ${String(1000+h%9000)}`;
clsAll().forEach(c=>CLASSES[c].mates.forEach(n=>{const h=hash(n+'home'),last=n.split(' ').slice(1).join(' ');Object.assign(careOf(n),{home:{name:last,email:'',parents:[{n:MOMS[h%8]+' '+last,r:'Mother',p:tel(h)},{n:DADS[(h>>3)%8]+' '+last,r:'Father',p:tel(h>>4)}]},pick:[[GRANS[(h>>6)%5]+' '+last,'Grandmother',null]]})}));
}
everyone().forEach(n=>{IDCARDS.on[n]=sampleCode(n)});STAFF.forEach(s=>{STAFFCARDS.on[s.id]=sampleCode(s.id+'staff')})}
const WORK0=INFO.staffIn,STAFF0=new Set(STAFF.map(s=>s.id));
if(!ECD)['11B','9D','2A'].forEach(k=>CLASSES[k].mates.forEach(n=>{const b=45+hash(n+'base')%38,way=hash(n+'way')%7-3;CARDS[n]=[1,2,3].map(t=>({y:2026,t,g:gOf(k),by:CLASSES[k].teacher,files:[],abs:hash(n+t)%4,c:'',m:dataOf(k).courses.filter(x=>takes(n,x)).map(x=>[x.name,Math.max(28,Math.min(96,b+way*t+hash(n+x.name)%17-8+hash(n+x.name+t)%7-3))])}))}));
const repMarks=(n,c)=>c.s?AREAS.map((x,i)=>[x[0],scoreOf(n,c.t,i,c.s).pc]):c.m;
const repAvg=(n,c)=>c.s?scoreOf(n,c.t,null,c.s).pc:cardAvg(c.m);
const yearOf=(n,y=2026)=>{const l=(CARDS[n]||[]).filter(c=>!c.draft&&c.y===y&&repAvg(n,c)!=null).sort((a,b)=>a.t-b.t),m=l.map(c=>new Map(repMarks(n,c))),d=v=>{const x=v.filter(z=>z!=null);return x.length>1?x.at(-1)-x.at(-2):null},all=l.map(c=>repAvg(n,c));return{ts:l.map(c=>c.t),all,d:d(all),rows:[...new Set(m.flatMap(x=>[...x.keys()]))].map(t=>{const v=m.map(x=>x.get(t)??null);return{t,v,d:d(v)}})}};
const wayPill=(d,say)=>d==null?'':`<span class="pill ${d>0?'ok':d<0?'bad':''}">${say?d>0?'Went up':d<0?'Went down':'Same':d>0?'+'+d:d<0?'−'+-d:'Same'}</span>`;
const yearTable=(n,pc=v=>v+'%',say)=>{const z=yearOf(n);return z.ts.length?`<section class="tblwrap yeart" data-g="year-table"><table><thead><tr><th></th>${z.ts.map(t=>`<th class="r">Term ${t}</th>`).join('')}<th class="r">Change</th></tr></thead><tbody>${[...z.rows,{t:'Average',v:z.all,d:z.d}].map((x,i)=>`<tr${i===z.rows.length?' class="tot"':''}><td>${esc(x.t)}</td>${x.v.map(v=>`<td class="r num">${v==null?'–':pc(v)}</td>`).join('')}<td class="r">${wayPill(x.d,say)}</td></tr>`).join('')}</tbody></table></section>`:'<p class="muted">No reports yet</p>'};
const DB={parts:{lerato:SCHOOL,sipho:SIPHO,kamo:KAMO,neo:NEO,evs:EVENTS,kids:KIDS,classes:CLASSES,family:FAMILY,fams:FAMS,teams:TEAMS,fees:FEES,ledger:LEDGER,teach:TEACH,news:NEWS,snotes:SNOTES,dues:DUES,packs:PACKS,shop:SHOP,lessons:LESSONS,taskdoc:TASKDOC,info:INFO,forms:FORMS,donors:DONORS,marks:MARKS,reg:REG,access:ACCESS,rules:RULES,reach:ROLES,up:UP,weight:WEIGHT,take:TAKE,choices:CHOICES,changes:CHANGES,cards:CARDS,people:STAFF,home:HOME,details:DETAILS,consent:CONSENT,cats:SHOPCATS,accts:ACCTS,payt:PAYT,photos:PHOTOS,scans:SCANS,scores:PROG,idcards:IDCARDS,staffcards:STAFFCARDS,stafflog:STAFFLOG,lreg:LREG,cycle:CYCLE,nums:NUMS},seed:{},
text:v=>JSON.stringify(v,(k,x)=>k==='data'||k==='events'?undefined:x),
read:t=>JSON.parse(t,(k,x)=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x)?new Date(x):x),
load(){CLSMAP=null;Object.entries(this.parts).forEach(([k,p])=>{const v=this.read(LS.get('db11.'+k)||this.seed[k]);if(Array.isArray(p))p.splice(0,p.length,...v);else{Object.keys(p).forEach(x=>delete p[x]);Object.assign(p,v)}});
KIDS.forEach(k=>Object.defineProperty(k,'data',{configurable:true,get:()=>viewOf(k)}));
FAMILY.albums.forEach(x=>{if(x.who)x.k=kidsIn(x.who)});[...FORMS,...DUES].forEach(x=>{x.kids=kidsIn(x.who)});
Object.entries(PHOTOS).forEach(([k,v])=>{IMG[k]={id:k,tall:v.tall,src:()=>v.d,full:()=>v.d}});paint()},
save(...ks){CLSMAP=null;if(store.held()){this.load();return false}numbering();try{[...new Set([...ks,'nums'])].forEach(k=>LS.set('db11.'+k,this.text(this.parts[k])));return true}catch(e){this.load();toast('No space left for more photos in this demo','alert');return false}},
reset(){LS.keys().filter(k=>k.startsWith('db11.')).forEach(k=>LS.del(k));this.load()}};
numbering();
Object.keys(NUMS.l).forEach(n=>{const h=hash(n+'born'),g=gOf(clsOf(n)),two=v=>String(v).padStart(2,'0');NUMS.b[n]=`${2020-g}-${two(1+h%12)}-${two(1+(h>>4)%28)}`;NUMS.l[n]=NUMS.l[n].replace('26-',two(26-h%Math.min(6,g+4))+'-')});
Object.entries(DB.parts).forEach(([k,p])=>{DB.seed[k]=DB.text(p)});
if(LS.keys().some(k=>/^db\d/.test(k)&&!k.startsWith('db11.')))LS.keys().forEach(k=>LS.del(k));
DB.load();
