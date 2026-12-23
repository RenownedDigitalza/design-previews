{
const NOW=dt(2026,11,2,9,30);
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
const PIC=(id,w=480)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces,center&w=${w}&h=${w}&q=70`;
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
exams:[['mat',dt(2026,11,12,8,0),'3 h','School hall','Desk 31'],['phy',dt(2026,11,16,8,0),'3 h','School hall','Desk 31'],['eng',dt(2026,11,18,8,0),'2.5 h','School hall','Desk 31'],['lif',dt(2026,11,20,8,0),'2.5 h','School hall','Desk 31'],['afr',dt(2026,11,24,8,0),'2 h','School hall','Desk 31']],
events:[[dt(2026,10,16,8,0),'Sports day','Sports field','event'],[dt(2026,10,30,18,0),'Grade 12 valedictory','School hall','event'],[dt(2026,11,6),'Civvies day','All grades','event'],[dt(2026,11,12),'Final exams begin','Until 26 Nov','event'],[dt(2026,11,27,18,0),'Prize-giving evening','School hall','event'],[dt(2026,12,1,7,30),'Sports awards breakfast','School hall','event'],[dt(2026,12,3,18,30),'Carols evening','Quad','event'],[dt(2026,12,4,12,0),'Report cards','From the class teacher','event'],[dt(2026,12,9,12,0),'School closes','','closed'],[dt(2027,1,14,7,30),'School opens for 2027','','closed'],[dt(2027,1,29),'Grade 9 camp','Magaliesberg, 3 days','event'],[dt(2027,2,4,18,0),'Parents\' evening','Classrooms','event']]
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
exams:[['m9',dt(2026,11,12,11,0),'2 h','School hall','Desk 74'],['n9',dt(2026,11,16,11,0),'2 h','School hall','Desk 74'],['e9',dt(2026,11,18,11,0),'2 h','School hall','Desk 74'],['t9',dt(2026,11,20,11,0),'1.5 h','School hall','Desk 74'],['a9',dt(2026,11,24,11,0),'1.5 h','School hall','Desk 74'],['c9',dt(2026,11,25,11,0),'1 h','School hall','Desk 74']]
};

const FIRST=['Ayanda','Kabelo','Zanele','Thabo','Pieter','Amahle','Sibusiso','Lindiwe','Ruan','Keabetswe','Jayden','Mpho','Tshepo','Nomsa','Liam','Palesa','Karabo','Refilwe','Bongani','Michelle','Lwazi','Neo','Ofentse','Tumelo','Boitumelo','Kgothatso','Hannah','Siyabonga','Precious','Dineo','Johan','Aaliyah','Lesedi'];
const SUR=['Mokoena','Nkosi','Khumalo','Molefe','Sithole','van der Merwe','Ndlovu','Dube','Mahlaba','Botha','Moloi','Naidoo','Pretorius','Zulu','Mabaso','Masilela','Mthembu','Nel','Radebe','Shabalala','Kekana','Maseko','Tshabalala','Coetzee'];
const mates=(n,seed)=>Array.from({length:n},(_,i)=>FIRST[(i*7+seed)%FIRST.length]+' '+SUR[(i*5+seed*3)%SUR.length]).sort();
const CLASS={lerato:{name:'Class 11B',teacher:'Ms T. Mahlangu',mates:mates(30,2)},sipho:{name:'Class 9D',teacher:'Ms Ferreira',mates:mates(33,5)}};
const mask=n=>{const p=n.split(' '),f=p.shift(),s=p.join(' ');return f+' '+s.slice(0,3)+'•'.repeat(Math.max(2,s.length-3))};

const KIDS=[{id:'lerato',name:'Lerato',grade:'Grade 11 · 11B',data:SCHOOL,att:[96,1,'Absent Mon 19 Oct, sick note received'],late:0,rank:{cls:[4,31],gr:[18,186],star:'Top 10% of Grade 11'},honours:['colours','top']},
{id:'sipho',name:'Sipho',grade:'Grade 9 · 9D',data:SIPHO,att:[89,4,'Absent 4 days this term, 1 without a note'],late:2,rank:{cls:[14,34],gr:[96,212],star:''},honours:[]}];
const FAMILY={fees:{owe:1850,rows:[['Term 4 · Lerato',1250],['Term 4 · Sipho',1100],['Paid 15 Oct',-500]],ref:'DLAMINI0417'},hero:'family',
awards:[{k:'lerato',t:'Top 3 in Grade 11 English',d:'Term 3, 2026'},{k:'sipho',t:'Best Technology project',d:'Term 2, 2026'},{k:'lerato',t:'Academic colours',d:'Prize-giving 2025'}],
albums:[
{cat:'events',k:['lerato','sipho'],t:'Sports day',d:dt(2026,10,16),place:'Ridgeview sports field',imgs:['race','finish','hug','race2','race5','race4','race3']},
{cat:'events',k:['lerato','sipho'],t:'First day of school',d:dt(2026,1,14),place:'Ridgeview High',imgs:['mates1','class1','girl','mates3','desk','hands','mates4']},
{cat:'events',k:['lerato'],t:'Prize-giving evening',d:dt(2025,11,28),place:'School hall',imgs:['hall','trophy','crowd']},
{cat:'events',k:['sipho'],t:'Grade 7 class photos',d:dt(2024,8,22),place:'Witpoort Primary',imgs:['mates2','class2','class3','pals1','class4','pals2']},
{cat:'events',k:['sipho'],t:'Grade 5 fun day',d:dt(2022,9,16),place:'Witpoort Primary',imgs:['fun3','fun2','fun5','fun4','fun1']},
{cat:'events',k:['lerato'],t:'Grade 4 fun day',d:dt(2019,9,13),place:'Witpoort Primary',imgs:['fun4','fun1','fun2','fun3','fun5']},
{cat:'grad',k:['sipho'],t:'Grade 7 graduation',d:dt(2024,11,27),place:'Witpoort Primary',imgs:['party','hats']},
{cat:'grad',k:['lerato'],t:'Grade 7 graduation',d:dt(2022,11,25),place:'Witpoort Primary',imgs:['toss','hats']},
{cat:'grad',k:['lerato'],t:'Grade R graduation',d:dt(2015,11,27),place:'Witpoort Primary',imgs:['gradr1','gradr2','gradr3','gradr4','gradr5']},
{cat:'extra',act:'Choir',k:['lerato'],t:'Spring concert',d:dt(2026,9,12),place:'School hall',imgs:['choir1','choir5','choir4','choir2','choir3','choir7','choir6']},
{cat:'extra',act:'Hockey',k:['lerato'],t:'1st team vs St Mary\'s',d:dt(2026,8,9),place:'St Mary\'s (away)',imgs:['hockey2','hockey4','hockey3','hockey5','hockey6','hockey7']},
{cat:'extra',act:'Rugby',k:['sipho'],t:'U14 festival',d:dt(2026,5,2),place:'Ridgeview (home)',imgs:['huddle','line','fend','pickup']},
{cat:'extra',act:'Rugby',k:['sipho'],t:'U14A vs Waterkloof',d:dt(2026,3,14),place:'Waterkloof (away)',imgs:['maul','ruck','carry','tackle1','tackle2']}]};
const CATS={events:'Events',grad:'Graduations',extra:'Extracurricular'};

let P=store.get('who','parent')==='parent'?'parent':'learner';
let D=SCHOOL;
const SEEDPAY=[{id:'P-1056',what:'Athletics club · Sipho',amt:120,when:'Today 08:12',status:'pending'},{id:'P-1055',what:'Maths set',kid:'sipho',amt:65,when:'Sat 31 Oct',status:'failed',note:'The bank declined the card. No money was taken.'},{id:'P-1051',what:'Chicken wrap, Orange juice',kid:'lerato',amt:50,when:'Fri 30 Oct',status:'paid'},{id:'P-1048',what:'Black pens, pack of 5',kid:'sipho',amt:25,when:'Tue 27 Oct',status:'paid'},{id:'P-1042',what:'School fees · Term 4',amt:500,when:'15 Oct',status:'paid'},{id:'P-1040',what:'Exam pad',kid:'lerato',amt:35,when:'14 Oct',status:'paid'}];
const SEEDASK=[{id:'RQ-SEED1',kid:'sipho',what:'Rugby pin, Crest socks (size 6–8)',lines:[['Rugby pin',35],['Crest socks (size 6–8)',75]],amt:110,cafe:false,at:'Today 07:50',status:'waiting'}];
const S={ctab:{},topic:{},quiz:{},kid:P==='learner'?store.get('who','parent'):store.get('kid','lerato'),home:store.get('home',''),last:store.get('who','parent'),pins:store.get('pin6',{parent:'246810',lerato:'111111',sipho:'222222'}),photos:store.get('photos',{}),signin:store.get('signin',{}),asks:store.get('asks',SEEDASK),m:{},cart:{},size:{},cname:{},slot:0,shopc:null,fav:store.get('fav',[]),calf:'all',sub:store.get('subs',{}),ext:store.get('ext',{}),req:store.get('req',[]),set:store.get('set',{app:true,email:true,wa:true,sms:false,digest:true,lowdata:false,calm:false}),read:store.get('read',false),pay:store.get('pay5',SEEDPAY),paid:store.get('paid',{}),docs:store.get('docs',{}),feesPaid:store.get('feesPaid',0),forms:store.get('forms',{}),med:store.get('med',null),pick:store.get('pick',null),reports:store.get('reports',{})};
const save=()=>{store.set('subs',S.sub);store.set('ext',S.ext);store.set('req',S.req);store.set('set',S.set);store.set('read',S.read);store.set('pay5',S.pay);store.set('asks',S.asks);store.set('paid',S.paid);store.set('docs',S.docs);store.set('feesPaid',S.feesPaid);store.set('forms',S.forms);store.set('med',S.med);store.set('pick',S.pick);store.set('reports',S.reports)};
const C=id=>D.courses.find(c=>c.id===id);
const cname=c=>c.short||c.name;
const T=id=>D.tasks.find(t=>t.id===id);
const st=t=>S.sub[t.id]?'submitted':S.ext[t.id]?'extension':t.status;
const tIcon={assignment:'file',test:'pen',quiz:'quiz',practical:'zap',project:'layers'};
const LONGD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],LONGM=['January','February','March','April','May','June','July','August','September','October','November','December'];
const longDay=d=>`${LONGD[d.getDay()]} ${d.getDate()} ${LONGM[d.getMonth()]}`;
const due=d=>{const n=daysBetween(NOW,d);if(n===0)return'Today '+ftime(d);if(n===1)return'Tomorrow '+ftime(d);if(n===-1)return'Yesterday';if(n<0)return`${-n} days ago`;if(n<7)return`${DAYS[d.getDay()]} ${ftime(d)}`;return fday(d)};
const whenS=d=>{const n=daysBetween(NOW,d);if(n===0)return'today '+ftime(d);if(n===1)return'tomorrow '+ftime(d);if(n>1&&n<7)return DAYS[d.getDay()]+' '+ftime(d);return fday(d)};
const mins=s=>{const [h,m]=s.split(':');return +h*60+ +m};
const shortName=t=>t.name.split(':')[0];
const isUp=t=>!!t.opens&&t.opens>NOW&&!S.sub[t.id];
const aState=t=>{const s=st(t);if(s==='marked')return'marked';if(s==='submitted')return t.due>NOW?'done':'marking';if(isUp(t))return'up';if(s==='extension'||s==='overdue')return t.late&&t.late>NOW||s==='extension'?'late':'closed';return t.due>=NOW?'open':'closed'};
const stateInfo=t=>{const a=aState(t),s=st(t);
if(a==='open')return{pill:'Open',cls:daysBetween(NOW,t.due)<=1?'warn':'ok',line:'Closes '+whenS(t.due)};
if(a==='late')return s==='extension'?{pill:'Extension asked',cls:'gold',line:'Was due '+fdate(t.due)}:{pill:'Overdue',cls:'bad',line:'Late submission closes '+whenS(t.late)};
if(a==='up')return{pill:'Upcoming',cls:'info',line:'Opens '+fday(t.opens)+' · closes '+fday(t.due)};
if(a==='done')return{pill:'Submitted',cls:'ok',line:'Closes '+whenS(t.due)};
if(a==='marking')return{pill:'Being marked',cls:'gold',line:'Submitted · closed '+fdate(t.due)};
if(a==='marked')return{pill:'Marked',cls:'',line:'Marked '+fdate(t.rel)};
return{pill:'Closed',cls:'',line:'Closed '+fdate(t.due)}};
const markPill=t=>`<span class="pill ${t.mark>=50?'ok':'bad'} num">${t.mark}%</span>`;
const sem=(c,d=D)=>{const ts=d.tasks.filter(t=>t.c===c.id&&t.w>0);const m=ts.filter(t=>t.mark!=null);const w=m.reduce((a,t)=>a+t.w,0);const earned=m.reduce((a,t)=>a+t.mark*t.w/100,0);const left=ts.filter(t=>t.mark==null).reduce((a,t)=>a+t.w,0);return{mark:w?earned/w*100:null,earned,w,left,total:w+left}};
const track=m=>m==null?{cls:'',txt:'No marks yet'}:m>=50?{cls:'ok',txt:'On track'}:{cls:'bad',txt:'Off track'};
const latest=()=>D.tasks.filter(t=>t.mark!=null).sort((a,b)=>b.rel-a.rel)[0];
const open=()=>D.tasks.filter(t=>['open','late'].includes(aState(t))).sort((a,b)=>a.due-b.due);
const hot=c=>open().some(t=>t.c===c.id);
App.acts.fees=()=>{const f=FAMILY.fees,owe=Math.max(0,f.owe-S.feesPaid);modal(`${dlgHead('School fees','2026')}<div class="tblwrap"><table><tbody>${f.rows.map(r=>`<tr><td>${r[0]}</td><td class="r num">${money(r[1]).replace('R -','− R ')}</td></tr>`).join('')}${S.feesPaid?`<tr><td>Paid in the app</td><td class="r num">− ${money(S.feesPaid)}</td></tr>`:''}<tr><td><b>Owing</b></td><td class="r num"><b>${money(owe)}</b></td></tr></tbody></table></div>${owe?`<div class="btnrow" style="margin-top:16px"><button class="btn pri" data-act="payfees">${ic('card','sm')} Settle fees</button></div>`:''}`)};

const KINDS={assignment:'Assignment',test:'Test',quiz:'Quiz',practical:'Practical'};
const kindOf=t=>t.name.includes(': ')?t.name.split(': ')[0]:KINDS[t.type];
const keyDay=t=>aState(t)==='up'?t.opens:lastDay(t);
const byDay=ts=>{const now=t=>['open','late','up'].includes(aState(t));return[...ts.filter(now).sort((a,b)=>keyDay(a)-keyDay(b)),...ts.filter(t=>!now(t)).sort((a,b)=>(b.rel||b.due)-(a.rel||a.due))]};
const VERB={open:'Closes',late:'Last chance',up:'Opens',done:'Closes',marking:'Closed',marked:'Marked',closed:'Closed'};
function taskRow(t){const a=aState(t),i=stateInfo(t),h=a==='open'||a==='late',live=h||a==='up';
return `<a class="ev" href="#task-${t.id}" data-g="task-${t.id}"><span class="tile ${h?'att':''}" style="color:${C(t.c).hue}">${ic(tIcon[t.type])}</span><span class="grow"><b>${esc(t.name.split(': ').pop())}</b><span class="when ${live?'':'was'}">${VERB[a]} ${a==='marked'?fday(t.rel):stamp(keyDay(t))}</span><small>${esc(kindOf(t))}</small></span><span class="evr">${a==='marked'?markPill(t):`<span class="pill ${i.cls}">${i.pill}</span>`}${live?`<small>${away(keyDay(t))}</small>`:''}</span></a>`}

const R={};
const sart=c=>`<img src="img/s-${c}.webp" alt="">`;
const scard=c=>`<a class="scard" href="#course-${c.id}" data-g="course-${c.id}" style="--hue:${c.hue}"><span class="sin"><span class="spic">${sart(c.pic)}</span><span class="spk"><small>${esc(c.lect)}</small><b>${esc(c.name)}</b><span class="sbar"><i style="width:${Math.round(c.done/c.total*100)}%"></i></span></span></span>${hot(c)?`<span class="salert only" role="img" aria-label="Something needs attention"><i></i></span>`:''}</a>`;
R.home=()=>{App.title='Home';
const mon=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate()-(NOW.getDay()+6)%7);
const days=[0,1,2,3,4].map(i=>new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i));
const nowMin=NOW.getHours()*60+NOW.getMinutes();
const more=D.courses.slice(1).some(hot);
return `<section class="home-sec"><div class="sh"><h2>${of('Daily timetable')}</h2></div>
<div class="week" data-g="home-week">${days.map(d=>{const dn=d.getDay(),isNow=daysBetween(NOW,d)===0;return `<div class="day ${isNow?'now':''}"><h3><b>${d.getDate()}</b>${isNow?'Today':DAYS[dn]}</h3>${D.classes.filter(x=>x[0]===dn).map(x=>{const c=C(x[1]);return `<a class="cls ${isNow&&mins(x[3])<=nowMin?'past':''}" href="#course-${c.id}" style="--hue:${c.hue}"><time>${x[2]}</time><span>${esc(cname(c))}</span><small>${esc(x[4])} · ${esc(c.venue)}</small></a>`}).join('')}</div>`}).join('')}</div></section>
<section class="home-sec"><div class="sh"><h2>Subjects</h2><button class="expand" data-act="subs" data-g="subs" aria-expanded="${!!S.sopen}" aria-controls="subs">${S.sopen?'Show fewer':`All ${D.courses.length}`}${more&&!S.sopen?'<span class="tdot" role="img" aria-label="something needs attention"></span>':''}${ic('down','sm')}</button></div><div class="sgrid ${S.sopen?'':'shut'}" id="subs">${D.courses.map(scard).join('')}</div></section>
<section class="home-sec">${annHome()}</section>`};

R.course=id=>{const c=C(id);if(!c)return R.home();App.title=c.name;const cl=CLASS[S.kid],UL='Topic',tab=S.ctab[id]||'units';const units=D.units[id];const cu=units.findIndex(u=>u[2]<u[1]&&!u[3]);const ts=D.tasks.filter(t=>t.c===id);
return `<section class="folder" style="--hue:${c.hue}"><div class="fpic">${sart(c.pic)}<a class="fback" href="#home" aria-label="Back to Home">${ic('left')}</a></div>
<header class="spk"><small><button data-act="ctab" data-c="${id}" data-v="people">${esc(c.lect)}</button></small><div class="fhd"><h1>${esc(c.name)}</h1><span>${ic('mappin','sm')}${esc(c.venue)}</span></div><span class="sbar" role="img" aria-label="${c.done} of ${c.total} lessons done"><i style="width:${Math.round(c.done/c.total*100)}%"></i></span>
<div class="ftabs" role="tablist">${[['units','Topics'],['work','Assessments'],['notices','Notices'],['people','People']].map(([k,v])=>`<button class="${tab===k?'on':''}" role="tab" aria-selected="${tab===k}" data-act="ctab" data-c="${id}" data-v="${k}" data-g="ctab-${k}">${v}${k==='work'&&hot(c)?'<span class="tdot" role="img" aria-label="needs attention"></span>':''}</button>`).join('')}</div></header><div class="fpaper">
${tab==='units'?`<div class="path">${units.map((u,i)=>{const lock=!!u[3],done=u[2]>=u[1];return lock?`<div class="urow lock"><span class="n">${ic('lock','sm')}</span><span class="grow"><span class="t">${UL} ${i+1} · ${esc(u[0])}</span><span class="s">${esc(u[3])}</span></span></div>`:`<a class="urow ${done?'past':''} ${i===cu?'cur':''}" href="#unit-${c.id}-${i+1}" data-g="${i===cu?'unit-next':'unit-'+c.id+'-'+(i+1)}"><span class="n ${done?'done':''}">${done?ic('check','sm'):i+1}</span><span class="grow"><span class="t">${UL} ${i+1} · ${esc(u[0])}</span><span class="s">${u[2]} of ${u[1]} done</span>${i===cu?`<span class="sbar"><i style="width:${Math.round(u[2]/u[1]*100)}%"></i></span>`:''}</span>${i===cu?`<span class="go">Continue</span>`:ic('right','sm')}</a>`}).join('')}</div>`:''}
${tab==='work'?`<div data-g="work-list" class="evs">${byDay(ts).map(taskRow).join('')}</div>`:''}
${tab==='notices'?`<div class="nts" data-g="subject-notices">${byWhen(SNOTES[id]).map((n,i)=>ncard({...n,by:c.lect},c.hue,i===0&&soon(n))).join('')}</div>`:''}
${tab==='people'?`${tcard(c.lid,c.lect,c.name,c.hue,c.venue,P==='parent')}<h3 class="grp" style="margin-top:28px">${cl.name} · class teacher ${cl.teacher}</h3><div class="mates" data-g="class-mates">${cl.mates.map(n=>`<div>${esc(mask(n))}</div>`).join('')}</div>`:''}</div></section>`};
App.acts.subs=()=>{S.sopen=!S.sopen;keepY(()=>App.render())};
App.acts.ctab=a=>{S.ctab[a.dataset.c]=a.dataset.v;keepY(()=>App.render())};

const segs=(l,on)=>`<span class="segs" aria-hidden="true">${l.map((d,i)=>`<i class="${d?'d':''} ${i===on?'c':''}"></i>`).join('')}</span>`;
const leaf=(c,tab,title,meta,side,extra,body)=>`<section class="folder leaf" style="--hue:${c.hue}"><header class="spk"><small>${tab}</small><div class="fhd"><div><h1 data-g="page-top">${esc(title)}</h1><p>${meta}</p></div>${side}</div>${extra}</header>${body}</section>`;
const toSubj=c=>`<a href="#course-${c.id}" data-act="toassess" data-c="${c.id}">${ic('left','sm')}${esc(cname(c))}</a>`;
const TOPICS=['Why trigonometry?','The three ratios','Special angles','Angles of any size','Reduction formulae','Identities','Solving equations','Sine and cosine rules','Check yourself'];
R.unit=arg=>{const [cid,ns,ss]=arg.split('-');const n=+ns,c=C(cid);const units=c&&D.units[cid];const u=units&&units[n-1];if(!c||!u||u[3])return R.course(cid);
const UL='Topic',tk=cid+n,vw=cid==='mat'&&n===6;
const names=vw?TOPICS:Array.from({length:u[1]},(_,i)=>i===0?'Overview':i===u[1]-1?'Check yourself':`${u[0]} · part ${i}`);
const cur=ss?Math.min(u[1]-1,Math.max(0,+ss-1)):Math.min(S.topic[tk]??u[2],u[1]-1);S.topic[tk]=cur;
const done=i=>i<u[2]||!!S.topic[tk+'d'+i];App.title=names[cur];App.cur='course';
const topic=esc(vw?'trigonometry':u[0]);
return leaf(c,`<a href="#course-${c.id}">${ic('left','sm')}${esc(cname(c))}</a>`,names[cur],`${UL} ${n} · ${esc(u[0])}`,done(cur)?`<span class="fst">${ic('check','sm')} Completed</span>`:'',segs(names.map((_,i)=>done(i)),cur),`<div class="lbar"><button class="cbtn" data-act="toc" data-g="toc" aria-haspopup="dialog">${ic('panel')}<span>Contents<small>${cur+1} of ${u[1]}</small></span></button><div class="lmove">${cur>0?`<a class="btn" href="#unit-${cid}-${n}-${cur}">${ic('left','sm')} Back</a>`:''}${P==='parent'?(cur<u[1]-1?`<a class="btn pri" data-g="lesson-next" href="#unit-${cid}-${n}-${cur+2}">Next ${ic('right','sm')}</a>`:''):`<button class="btn pri" data-act="tnext" data-g="lesson-next" data-k="${tk}" data-i="${cur}" data-h="${cur<u[1]-1?`unit-${cid}-${n}-${cur+2}`:'course-'+cid}">${cur<u[1]-1?'Next '+ic('right','sm'):'Finish '+ic('check','sm')}</button>`}</div></div><div class="fpaper"><div class="lesson ${S.toch?'hide':''}" style="--hue:${c.hue}"><aside class="toc"><div class="thead"><span>${UL} ${n} of ${units.length}</span><b>${esc(u[0])}</b><i><i style="width:${Math.round(names.filter((_,i)=>done(i)).length/u[1]*100)}%"></i></i><small>${names.filter((_,i)=>done(i)).length} of ${u[1]} done</small></div><div class="tl">${names.map((t,i)=>`<a class="trow ${i===cur?'on':''}" href="#unit-${cid}-${n}-${i+1}" ${i===cur?'aria-current="page"':''}><span class="k ${done(i)?'done':''}">${done(i)?ic('check','sm'):i+1}</span><span>${esc(t.replace(u[0]+' · part','Part'))}</span></a>`).join('')}</div><h3>Other topics</h3><div class="tl">${units.map((x,i)=>i+1===n?'':x[3]?`<span class="trow lock"><span class="k">${ic('lock','sm')}</span><span>${esc(x[0])}</span></span>`:`<a class="trow" href="#unit-${cid}-${i+1}"><span class="k ${x[2]>=x[1]?'done':''}">${x[2]>=x[1]?ic('check','sm'):i+1}</span><span>${esc(x[0])}</span></a>`).join('')}</div></aside>
<article>${docCard(unitDoc(c,u,cur,names[cur]),`data-u="${cid}-${n}-${cur}-${esc(names[cur])}"`)}
<div class="row vid"><span class="tile">${ic('video')}</span><span class="grow"><span class="t">Worked example video</span><span class="s">7 min · ${S.set.lowdata?'low-data, 6 MB':'38 MB'}</span></span><button class="btn sm" data-act="video" data-c="${c.id}" data-u="${n}">${ic('play','sm')} Play</button></div>
${done(cur)||P==='parent'?'':`<div class="lnav"><button class="btn" data-act="tdone" data-k="${tk}" data-i="${cur}">${ic('check','sm')} I’m finished with this</button></div>`}
${P==='parent'?'':`<section class="helper" data-g="ai-help"><h2>${ic('spark')} Study helper</h2><div class="chips" style="margin-top:12px"><button class="chip" data-act="ai" data-k="simple" data-u="${topic}">Explain it simpler</button><button class="chip" data-act="ai" data-k="q" data-u="${topic}">Practice question</button><button class="chip" data-act="ai" data-k="cards" data-u="${topic}">3 flashcards</button></div><div id="aiout" style="margin-top:12px"></div></section>`}
</article></div></div>`)};
App.acts.toc=()=>{const ls=$('.lesson');if(matchMedia('(max-width:1100px)').matches){const el=layer('drawer left',`<button class="iconbtn dx" data-act="close" aria-label="Close">${ic('x')}</button><div class="toc">${$('.lesson .toc').innerHTML}</div>`);el.style.setProperty('--hue',ls.style.getPropertyValue('--hue'));el.setAttribute('aria-label','Contents');let x=0;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX},{passive:true});el.addEventListener('touchend',e=>{if(x-e.changedTouches[0].clientX>60)closeLayer()})}else{S.toch=!S.toch;ls.classList.toggle('hide',S.toch)}};
const unitDoc=(c,u,i,name)=>{const l=LESSONS[u[0]],last=i===u[1]-1,t=last?u[0]+' questions':name==='Overview'?u[0]+' overview':name,q=[{h:'Practice',l:l.q.map(x=>x[0]),n:1},{h:'Answers',l:l.q.map(x=>x[1]),n:1}];return{id:'u-'+c.id+'-'+t,t,sub:c.name+' · '+c.lect,pages:last?q:[{h:'Key ideas',l:l.k},...(i?q:[])]}};
const taskDoc=t=>{const c=C(t.c),[u,own]=TASKDOC[t.id];return{id:'t-'+t.id,t:t.name,sub:c.name+' · '+c.lect,pages:[{h:'What to do',l:own||['Answer every question on the next page.','Show how you got each answer.','Give units where they are needed.']},...(own?[]:[{h:'Questions',l:LESSONS[u].q.map(q=>q[0]),n:1}])]}};
const paper=(d,p,i)=>`<div class="paper"><header><span>${esc(d.sub)}</span><span>Ridgeview High School</span></header>${i?'':`<h3>${esc(d.t)}</h3>`}<h4>${p.h}</h4><${p.n?'ol':'ul'}>${p.l.map(x=>`<li>${esc(x)}</li>`).join('')}</${p.n?'ol':'ul'}><footer><span>© Ridgeview High School</span><span>${i+1} / ${d.pages.length}</span></footer></div>`;
const pagesN=d=>d.pages.length+(d.pages.length===1?' page':' pages');
const docCard=(d,attr)=>`<button class="doccard" data-act="doc" ${attr} data-g="doc-open"><span class="docpeek" aria-hidden="true">${paper(d,d.pages[0],0)}</span><span class="docbar">${ic('file')}<span class="grow"><b>${esc(d.t)}</b><small>PDF · ${pagesN(d)}</small></span><span class="docgo">Open ${ic('right','sm')}</span></span></button>`;
const docFrom=a=>{if(a.dataset.t)return taskDoc(T(a.dataset.t));const [c,n,i,...t]=a.dataset.u.split('-');return unitDoc(C(c),D.units[c][n-1],+i,t.join('-'))};
const viewDoc=d=>{const el=modal(`<div class="dh"><h2 class="grow">${esc(d.t)}</h2><small>Illegal to share</small><button class="iconbtn" id="docdl" data-g="doc-download"></button><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></div><div class="docpages" tabindex="0">${d.pages.map((p,i)=>paper(d,p,i)).join('')}</div>`,{wide:true,cls:'docview'});
const b=$('#docdl',el),mark=()=>{const on=!!S.docs[d.id];b.classList.toggle('on',on);b.innerHTML=ic(on?'check':'download');b.ariaLabel=on?'Saved. Open Downloads':'Download'};mark();
b.onclick=async()=>{if(S.docs[d.id]){App.go('downloads');return}b.disabled=true;try{await Vault.save(d);S.docs[d.id]={t:d.t,sub:d.sub,n:pagesN(d)};save();toast('Saved in Downloads','lock')}catch(e){toast('Could not save. Check the space on your device.','alert')}b.disabled=false;mark()}};
App.acts.doc=a=>viewDoc(docFrom(a));
const Vault={
db:()=>new Promise((ok,no)=>{const r=indexedDB.open('lantern',1);r.onupgradeneeded=()=>['docs','keys'].forEach(n=>r.result.createObjectStore(n));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),
async run(store,fn){const db=await this.db();try{return await new Promise((ok,no)=>{const t=db.transaction(store,'readwrite'),r=fn(t.objectStore(store));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}},
async key(){const k=await this.run('keys',s=>s.get('main'));if(k)return k;const n=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);await this.run('keys',s=>s.put(n,'main'));return n},
async save(d){const k=await this.key(),iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(d)));await this.run('docs',s=>s.put({iv,data},d.id))},
async open(id){const f=await this.run('docs',s=>s.get(id));return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:f.iv},await this.key(),f.data)))},
drop(id){return this.run('docs',s=>s.delete(id))}};
R.downloads=()=>{App.title='Downloads';App.cur='profile';const l=Object.entries(S.docs);
return `<div class="crumbs"><a href="#profile">Profile</a>${ic('right','sm')}<span>Downloads</span></div><div class="head"><div><h1>Downloads</h1></div></div>${l.length?`<section class="card"><div class="list">${l.map(([id,d])=>`<div class="row"><button class="trowb" data-act="opendl" data-id="${esc(id)}"><span class="tile">${ic('file')}</span><span class="grow"><span class="t">${esc(d.t)}</span><span class="s">${esc(d.sub)} · ${d.n}</span></span></button><button class="iconbtn" data-act="dropdl" data-id="${esc(id)}" aria-label="Remove ${esc(d.t)}">${ic('x','sm')}</button></div>`).join('')}</div></section>`:`<p class="muted">Nothing downloaded yet</p>`}`};
App.acts.opendl=async a=>{try{viewDoc(await Vault.open(a.dataset.id))}catch(e){toast('This file is damaged. Remove it and download it again.','alert')}};
App.acts.dropdl=async a=>{await Vault.drop(a.dataset.id);delete S.docs[a.dataset.id];save();toast('Removed from this device');App.render()};
App.acts.video=a=>{const c=C(a.dataset.c),u=D.units[c.id][a.dataset.u-1][0],q=LESSONS[u].q,f=[[u,c.lect],...q.flatMap((x,i)=>[['Example '+(i+1),x[0]],['Answer',x[1]]])],SEC=4;let t=0,on=true;
const el=modal(`${dlgHead('Worked example',u)}<div class="vscr" style="--hue:${c.hue}"><small></small><p></p></div><div class="vbar"><button class="iconbtn" id="vpp"></button><input type="range" min="0" max="${f.length*SEC}" step=".1" value="0" aria-label="Position in the video"><span class="num"></span></div>`),b=$('#vpp',el),r=$('input',el),box=$('.vscr',el);let shown=-1;
const draw=()=>{const i=Math.min(f.length-1,Math.floor(t/SEC));if(i!==shown){shown=i;$('small',box).textContent=f[i][0];$('p',box).textContent=f[i][1];box.classList.remove('in');void box.offsetWidth;box.classList.add('in')}r.value=t;$('.vbar span',el).textContent=`0:${String(Math.floor(t)).padStart(2,'0')}`};
const icon=()=>{b.innerHTML=ic(on?'pause':'play');b.ariaLabel=on?'Pause':'Play'};
b.onclick=()=>{if(t>=f.length*SEC)t=0;on=!on;icon();draw()};r.oninput=()=>{t=+r.value;draw()};
const tm=setInterval(()=>{if(!el.isConnected){clearInterval(tm);return}if(!on)return;t=Math.min(f.length*SEC,t+.1);if(t>=f.length*SEC){on=false;icon()}draw()},100);icon();draw()};
App.acts.tdone=a=>{S.topic[a.dataset.k+'d'+a.dataset.i]=1;toast('Completed');App.render()};
App.acts.tnext=a=>{S.topic[a.dataset.k+'d'+a.dataset.i]=1;if(a.dataset.h.startsWith('course'))toast('Finished. Well done.');App.go(a.dataset.h)};
App.acts.toast=a=>toast(a.dataset.m,'play');
const AIDEMO={simple:'Every right-angled triangle has a longest side, the hypotenuse. Sin, cos and tan are just ways of saying how big one side is compared to another, for a given angle. Choose the ratio that uses the side you know and the side you want, then solve.',q:'Practice: a ladder 6 m long leans against a wall at 60° to the ground. How high up the wall does it reach? (Answer: 6 × sin 60° ≈ 5.2 m.)',cards:'1) Sine: opposite ÷ hypotenuse. 2) Cosine: adjacent ÷ hypotenuse. 3) Tangent: opposite ÷ adjacent.'};
App.acts.ai=async a=>{const o=$('#aiout');const k=a.dataset.k;o.innerHTML=`<p class="muted small">${ic('spark','sm')} Thinking…</p>`;
const u=a.dataset.u,lv='a '+kid().grade.split(' · ')[0]+' learner';const prompts={simple:`Explain ${u} for ${lv} in 3 short sentences, plain English.`,q:`Write one short practice question on ${u} for ${lv}, then the answer in one line.`,cards:`Write 3 flashcards (term: meaning) on ${u} for ${lv}, one line each, numbered.`};
let txt=null;if(AI){try{const r=await AI(prompts[k]+' Plain text, no markdown.',{modelTier:'quick'});txt=r.text}catch(e){}}
const demo=u==='trigonometry'?AIDEMO[k]:`The helper ${k==='simple'?'explains '+u+' in plain words':k==='q'?'writes a practice question on '+u:'makes flashcards on '+u} from your teacher's notes.`;
o.innerHTML=`<div class="notice gold">${ic('spark')}<div><p>${esc(txt||demo)}</p></div></div>`};

R.task=id=>{const t=T(id);if(!t)return R.home();const c=C(t.c);App.title=t.name;App.cur='course';const s=st(t),a=aState(t),i=stateInfo(t),L=P==='learner',canHand=L&&(a==='open'||a==='late')&&t.type!=='quiz';
return leaf(c,toSubj(c),t.name.split(': ').pop(),`${esc(kindOf(t))} · ${esc(i.line)}${t.w?` · ${t.w}% of the mark`:''}`,a==='marked'?'':`<span class="fst">${i.pill}</span>`,'',`<div class="fpaper"><div class="split"><div class="stackv">
${s==='overdue'&&a==='late'?`<div class="notice bad">${ic('alert')}<div><b>Was due ${fday(t.due)}.</b> Late submission closes ${fday(t.late)}, ${ftime(t.late)}. 10% penalty.</div></div>`:''}
${s==='extension'?`<div class="notice gold">${ic('clock')}<div><b>Extension asked ${fday(NOW)}</b></div></div>`:''}
${a==='marked'?`<section class="card"><div style="display:flex;gap:18px;align-items:center">${ring(t.mark,t.mark+'%','lg',c.hue)}<div><h2>${esc(c.lect)}</h2>${t.fb?`<p style="margin-top:4px">“${esc(t.fb)}”</p>`:''}</div></div></section>`:''}
${t.type==='quiz'&&(a==='open'||a==='up')?`<section class="card"><h2>${a==='up'?'Opens '+fday(t.opens)+', '+ftime(t.opens):'Before you start'}</h2><div class="grid g3 keep" style="margin:16px 0 0"><div class="stat"><b>${t.mins} min</b><span>Time limit</span></div><div class="stat"><b>${esc(t.att)}</b><span>Attempts</span></div><div class="stat"><b>5</b><span>Questions</span></div></div>${L&&a==='open'?`<div class="btnrow" style="margin-top:20px"><a class="btn pri" href="#quiz-${t.id}" data-g="btn-quiz">Start quiz</a></div>`:''}</section>`:''}
${t.type!=='quiz'?docCard(taskDoc(t),`data-t="${t.id}"`):''}
</div><div class="stackv">
${canHand?`<section class="card"><h2>Submit</h2><form class="form" style="margin-top:14px" id="subf"><label class="drop" for="file" data-g="btn-upload">${ic('upload','lg')}<span style="display:block;margin-top:6px;font-weight:500;color:var(--ink)" id="fname">Choose a file</span><span class="xs">PDF or Word · up to 20 MB</span><input type="file" id="file" class="sr" accept=".pdf,.doc,.docx" data-chg="file"></label><label class="f">Note to your teacher <small>Optional</small><textarea class="in" id="note" rows="3"></textarea></label><label class="check"><input type="checkbox" id="own" required> This is my own work</label><button class="btn pri" type="submit" data-g="btn-submit">${a==='late'?'Submit late':'Submit'}</button>${s==='overdue'?`<button class="btn" type="button" data-act="ext" data-t="${t.id}" data-g="btn-extension">${ic('clock','sm')} Ask for an extension</button>`:''}</form></section>`:''}
${L?'':`<section class="card"><div class="ch" style="margin:0;align-items:center"><div><h3>${esc(c.lect)}</h3><p class="small muted">${esc(c.name)}</p></div>${msgBtn(c.lid)}</div></section>`}
${L&&a==='up'&&t.type!=='quiz'?`<section class="card"><h2>Submit</h2><p class="muted" style="margin-top:6px">Opens ${fday(t.opens)}, ${ftime(t.opens)}</p></section>`:''}
${s==='submitted'?`<section class="card"><div class="notice ok">${ic('check')}<div><b>Submitted</b><br>${fday(S.sub[t.id]?new Date(S.sub[t.id].at):t.sub)} at ${ftime(S.sub[t.id]?new Date(S.sub[t.id].at):t.sub)}<br><span class="small">Receipt ${esc(S.sub[t.id]?.ref||'RHS-7F3A-91C2')}</span></div></div></section>`:''}
</div></div></div>`)};
App.acts.toassess=(a,e)=>{e.preventDefault();S.ctab[a.dataset.c]='work';App.go('course-'+a.dataset.c)};
App.after.task=id=>{const f=$('#subf');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();if(!$('#file').files.length&&!$('#note').value.trim()){toast('Add a file first','alert');return}const ref='RHS-'+Math.random().toString(16).slice(2,6).toUpperCase()+'-'+Math.random().toString(16).slice(2,6).toUpperCase();S.sub[id]={at:Date.now(),ref};save();
modal(`${dlgHead('Submitted')}<div style="text-align:center;padding:10px 0 4px">${ring(100,'✓','lg')}<h2 style="margin-top:14px">${esc(T(id).name)}</h2><p class="muted" style="margin-top:6px">${fday(new Date())} at ${ftime(new Date())}</p><p class="small" style="margin-top:12px">Receipt <b class="num">${ref}</b></p><div class="btnrow" style="justify-content:center;margin-top:18px"><button class="btn pri" data-act="close">Done</button></div></div>`);App.render()})};
App.acts.file=a=>{const f=a.files[0];if(f)$('#fname').textContent=f.name};
App.acts.ext=a=>{const t=T(a.dataset.t);modal(`${dlgHead('Ask for an extension',t.name)}<form class="form" id="extf"><label class="f">Reason<select class="in" id="why"><option>I was ill</option><option>Family emergency</option><option>Funeral</option><option>Data or device problems</option><option>Something else</option></select></label><label class="f">New date<input class="in" type="date" id="nd" value="2026-11-09" min="2026-11-02" required></label><label class="f">More detail <small>Optional</small><textarea class="in" id="more"></textarea></label><label class="f">Proof <small>Optional</small><input class="in" type="file"></label><div class="btnrow"><button class="btn pri" type="submit">Send request</button><button class="btn ghost" type="button" data-act="close">Cancel</button></div></form>`);
$('#extf').addEventListener('submit',e=>{e.preventDefault();S.ext[t.id]={why:$('#why').value,to:$('#nd').value};save();closeLayer(true);toast('Request sent to '+C(t.c).lect);App.render()})};

const QS=[{q:'In a right-angled triangle, sin θ equals:',o:['adjacent ÷ hypotenuse','opposite ÷ hypotenuse','opposite ÷ adjacent','hypotenuse ÷ opposite'],a:1},{q:'What is the value of cos 60°?',o:['0','½','√3⁄2','1'],a:1},{q:'sin²θ + cos²θ equals:',o:['0','tan θ','1','2'],a:2},{q:'A fair die is rolled once. P(a number greater than 4) is:',o:['1⁄6','1⁄3','1⁄2','2⁄3'],a:1},{q:'The turning point of y = (x − 2)² + 3 is:',o:['(2; 3)','(−2; 3)','(2; −3)','(3; 2)'],a:0}];
R.quiz=id=>{const t=T(id);if(!t)return R.home();if(P==='parent'||aState(t)==='up'&&!S.quiz[id])return R.task(id);App.title='Quiz';App.cur='course';const q=S.quiz[id]||(S.quiz[id]={ans:{},i:0,left:t.mins*60,done:false});
if(q.done){const sc=QS.filter((x,i)=>q.ans[i]===x.a).length;return leaf(C(t.c),toSubj(C(t.c)),'Quiz submitted',esc(t.name),'','',`<div class="fpaper"><div class="qdone"><div style="display:flex;gap:18px;align-items:center">${ring(sc/QS.length*100,sc+'/'+QS.length,'lg',C(t.c).hue)}<div><h2>${Math.round(sc/QS.length*100)}%</h2><p class="muted">1 attempt left</p></div></div><div class="list" style="margin-top:16px">${QS.map((x,i)=>`<div class="row"><span class="tile" style="width:30px;height:30px;${q.ans[i]===x.a?'background:var(--em-soft);color:var(--em)':'background:var(--red-soft);color:var(--red)'}">${ic(q.ans[i]===x.a?'check':'x','sm')}</span><span class="grow small">${esc(x.q)}<br><span class="muted">Answer: ${esc(x.o[x.a])}</span></span></div>`).join('')}</div></div></div>`)}
const x=QS[q.i];
return leaf(C(t.c),`<span>${esc(cname(C(t.c)))}</span>`,t.name,`Question ${q.i+1} of ${QS.length} · <span id="saved">Saved</span>`,`<span class="fst num" id="timer" role="timer">${ic('clock','sm')} --:--</span>`,segs(QS.map((_,i)=>q.ans[i]!=null),q.i),`<div class="fpaper"><div class="split" style="grid-template-columns:minmax(0,1fr) minmax(0,260px)"><section class="qq"><p>${esc(x.q)}</p><div class="form" style="margin-top:16px;gap:10px" role="radiogroup">${x.o.map((o,i)=>`<label class="check qo ${q.ans[q.i]===i?'on':''}"><input type="radio" name="qa" value="${i}" ${q.ans[q.i]===i?'checked':''} data-chg="qa" data-t="${id}"> ${esc(o)}</label>`).join('')}</div><div class="btnrow" style="margin-top:20px;justify-content:space-between"><button class="btn ghost" data-act="qnav" data-t="${id}" data-i="${q.i-1}" ${q.i?'':'disabled'}>${ic('left','sm')} Back</button>${q.i<QS.length-1?`<button class="btn pri" data-act="qnav" data-t="${id}" data-i="${q.i+1}">Next ${ic('right','sm')}</button>`:`<button class="btn pri" data-act="qsub" data-t="${id}">Submit quiz</button>`}</div></section>
<aside class="card"><h3>Questions</h3><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px">${QS.map((_,i)=>`<button class="btn sm qn ${i===q.i?'c':''} ${q.ans[i]!=null?'d':''}" data-act="qnav" data-t="${id}" data-i="${i}">${i+1}</button>`).join('')}</div><p class="xs muted" style="margin-top:14px">${Object.keys(q.ans).length} of ${QS.length} answered</p></aside></div></div>`)};
App.after.quiz=id=>{const q=S.quiz[id];if(!q||q.done)return;clearInterval(S.qt);const tick=()=>{const el=$('#timer');if(!el){clearInterval(S.qt);return}q.left=Math.max(0,q.left-1);el.innerHTML=ic('clock','sm')+' '+String(Math.floor(q.left/60)).padStart(2,'0')+':'+String(Math.floor(q.left%60)).padStart(2,'0');if(q.left<=0){clearInterval(S.qt);q.done=true;App.render()}};tick();S.qt=setInterval(tick,1000)};
App.acts.qa=a=>{const q=S.quiz[a.dataset.t];q.ans[q.i]=+a.value;App.render();const s=$('#saved');if(s)s.textContent='Saved '+ftime(new Date())};
App.acts.qnav=a=>{S.quiz[a.dataset.t].i=+a.dataset.i;App.render()};
App.acts.qsub=a=>{const q=S.quiz[a.dataset.t];const un=QS.length-Object.keys(q.ans).length;modal(`${dlgHead('Submit the quiz?')}<p>${un?`${un} unanswered. `:''}You can't change answers after this.</p><div class="btnrow" style="margin-top:18px"><button class="btn pri" data-act="qfin" data-t="${a.dataset.t}">Submit</button><button class="btn ghost" data-act="close">Keep working</button></div>`)};
App.acts.qfin=a=>{S.quiz[a.dataset.t].done=true;S.sub[a.dataset.t]={at:Date.now(),ref:'QZ-'+Date.now().toString(16).slice(-6).toUpperCase()};save();closeLayer(true);App.render()};

R.grades=id=>{if(id&&C(id))return gradeDetail(C(id));App.title='Grades';const l=latest();
return `<div class="head"><div><h1>${of('Grades')}</h1>${P==='parent'?rankHtml(kid()):''}</div></div><div class="grid g2" data-g="grades-list">${D.courses.map(c=>{const s=sem(c),tr=track(s.mark),m=D.tasks.filter(t=>t.c===c.id&&t.mark!=null).length;return `<a class="card row" style="border:1px solid var(--line);padding:18px;gap:16px" href="#grades-${c.id}" data-g="grades-course-${c.id}">${ring(s.mark||0,s.mark!=null?Math.round(s.mark)+'%':'–','lg',c.hue)}<span class="grow"><span class="t" style="font-size:17px">${esc(c.name)}</span><span class="s">${m} marks in · ${s.left}% still to come</span><span class="pill ${tr.cls}" style="margin-top:8px">${tr.txt}</span></span>${ic('right')}</a>`}).join('')}</div>
${l?`<section class="sec" style="margin-top:32px;max-width:640px"><div class="sh"><h2>Newest mark</h2><span class="xs faint">${due(l.rel)}</span></div><a class="bigmark" href="#task-${l.id}"><b>${l.mark}<small>%</small></b><span><strong>${esc(l.name)}</strong>${esc(cname(C(l.c)))}</span></a>${l.fb?`<p class="quote">“${esc(l.fb)}”<cite>${esc(C(l.c).lect)}</cite></p>`:''}</section>`:''}`};
function gradeDetail(c){App.title=c.name+' marks';App.cur='grades';const s=sem(c),tr=track(s.mark);const ts=D.tasks.filter(t=>t.c===c.id&&t.w>0);const ex=S.exam??60;
return `<div class="crumbs"><a href="#grades">Grades</a>${ic('right','sm')}<span>${esc(c.name)}</span></div><div class="head"><div><h1>${esc(c.name)}</h1><p>${esc(c.lect)}</p></div><div class="btnrow" style="align-items:center"><span class="pill ${tr.cls}" data-g="exam-entry-${c.id}">${tr.txt}</span>${P==='parent'?msgBtn(c.lid):''}</div></div>
<div class="split"><section class="tblwrap"><table class="stack"><thead><tr><th>Assessment</th><th class="r">Weight</th><th class="r">Mark</th><th class="r">Adds</th></tr></thead><tbody>${ts.map(t=>`<tr data-g="grade-row-${t.id}"><td data-l=""><a href="#task-${t.id}" style="color:var(--ink);text-decoration:none;font-weight:500">${esc(t.name)}</a><br><span class="xs muted">${esc(stateInfo(t).line)}</span></td><td class="r num" data-l="Weight">${t.w}%</td><td class="r num" data-l="Mark">${t.mark!=null?`<b>${t.mark}%</b>`:'–'}</td><td class="r num" data-l="Adds">${t.mark!=null?(t.mark*t.w/100).toFixed(1):'–'}</td></tr>`).join('')}<tr><td data-l=""><b>Term mark so far</b></td><td class="r num" data-l="Marked">${s.w}%</td><td class="r num" data-l="Mark"><b>${s.mark!=null?s.mark.toFixed(1)+'%':'–'}</b></td><td class="r num" data-l="Points">${s.earned.toFixed(1)}</td></tr></tbody></table></section>
<section class="card" data-g="calc"><h2>Exam calculator</h2>
<div class="stat" style="margin:18px 0"><b id="fin">–</b><span>Final mark with this exam</span></div>
<label class="f">Exam mark <span class="num" id="exv" style="font-size:20px;font-weight:600">${ex}%</span><input type="range" min="0" max="100" value="${ex}" data-inp="exam" data-c="${c.id}" aria-label="Exam mark"></label><p class="xs muted" style="margin-top:10px">Final = 50% term mark + 50% exam</p></section></div>`}
App.acts.exam=a=>{S.exam=+a.value;const c=C(a.dataset.c),s=sem(c);const f=0.5*(s.mark||0)+0.5*S.exam;$('#exv').textContent=S.exam+'%';$('#fin').textContent=f.toFixed(0)+'%';$('#fin').style.color=f>=50?'var(--em-text)':'var(--red)'};
App.after.grades=id=>{const r=$('input[data-inp="exam"]');if(r)App.acts.exam(r)};

const dkey=d=>`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const lastDay=t=>aState(t)==='late'&&t.late?t.late:t.due;
const calItems=d=>{const k=dkey(d),out=[];
D.events.filter(e=>dkey(e[0])===k).forEach(e=>out.push({k:e[3],g:'events',time:e[0].getHours()?ftime(e[0]):'',t:e[1],s:e[2]}));
D.exams.filter(e=>dkey(e[1])===k).forEach(e=>out.push({k:'exam',g:'assess',time:ftime(e[1]),t:C(e[0]).name+' exam',s:`${e[2]} · ${e[3]} · ${e[4]}`}));
D.tasks.filter(t=>['open','late','up','done'].includes(aState(t))&&dkey(lastDay(t))===k).forEach(t=>out.push({k:'due',g:'assess',time:ftime(lastDay(t)),t:t.name,s:cname(C(t.c))+(aState(t)==='late'?' · overdue, last chance':' · closes'),h:'task-'+t.id}));
D.tasks.filter(t=>aState(t)==='up'&&dkey(t.opens)===k).forEach(t=>out.push({k:'due',g:'assess',time:ftime(t.opens),t:t.name,s:cname(C(t.c))+' · opens',h:'task-'+t.id}));
return out.sort((a,b)=>(a.time||'00:00').localeCompare(b.time||'00:00'))};
const CATK={event:'Event',exam:'Exam',due:'Assessment',closed:'School closed'};
const away=d=>{const n=daysBetween(NOW,d);return n<0?'Past':n===0?'Today':n===1?'Tomorrow':`In ${n} days`};
const stamp=d=>fday(d)+(d.getHours()?' · '+ftime(d):'');
const evRow=i=>`<${i.h?`a href="#${i.h}"`:'div'} class="ev"><span class="grow"><b>${esc(i.t)}</b><span class="when">${ic('cal','sm')}${stamp(i.d)}</span>${i.s?`<small>${esc(i.s)}</small>`:''}</span><span class="evr"><span class="cat"><i class="k-${i.k}"></i>${CATK[i.k]}</span><small>${away(i.d)}</small></span></${i.h?'a':'div'}>`;
const dayList=(from,n,filt)=>{const l=[];for(let i=0;i<n;i++){const d=new Date(from.getFullYear(),from.getMonth(),from.getDate()+i);calItems(d).filter(x=>filt==='all'||x.g===filt).forEach(x=>{const [h,m]=(x.time||'0:0').split(':');l.push({...x,d:new Date(d.getFullYear(),d.getMonth(),d.getDate(),+h,+m)})})}return l.map(evRow).join('')};
R.calendar=()=>{App.title='Calendar';App.cur='calendar';const tab=S.caltab||'cal';
const head=`<div class="head"><div><h1>${of('Calendar')}</h1></div><div class="tabs" style="margin:0;border:0">${[['cal','Calendar','cal-month'],['assess','Assessments','cal-assess']].map(([k,v,g])=>`<button class="tab ${tab===k?'on':''}" data-act="cal" data-v="${k}" data-g="${g}">${v}</button>`).join('')}</div></div>`;
if(tab==='assess'){return head+`<section data-g="assess-list" style="max-width:760px">${dayList(NOW,60,'assess')||'<p class="muted">Nothing scheduled</p>'}</section>`}
const m=S.cm||0,first=new Date(NOW.getFullYear(),NOW.getMonth()+m,1),off=(first.getDay()+6)%7,dim=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),cells=Math.ceil((off+dim)/7)*7;const sel=S.cday?new Date(S.cday):NOW;const f=S.calf;
const grid=Array.from({length:cells},(_,i)=>{const d=new Date(first.getFullYear(),first.getMonth(),1-off+i);const it=calItems(d).filter(x=>f==='all'||x.g===f);const kinds=[...new Set(it.map(x=>x.k))];return `<button class="cday ${d.getMonth()!==first.getMonth()?'out':''} ${daysBetween(NOW,d)===0?'today':''} ${dkey(d)===dkey(sel)?'sel':''}" data-act="cday" data-d="${d.getTime()}" aria-label="${longDay(d)}${it.length?', '+it.length+' on':''}"><b>${d.getDate()}</b><span class="cdots">${kinds.map(k=>`<i class="k-${k}"></i>`).join('')}</span></button>`}).join('');
return head+`<div class="callay"><section data-g="cal-grid"><div class="calhead"><button class="iconbtn" data-act="cmon" data-v="-1" aria-label="Previous month" ${m<=-2?'disabled':''}>${ic('left')}</button><h2>${LONGM[first.getMonth()]} ${first.getFullYear()}</h2><button class="iconbtn" data-act="cmon" data-v="1" aria-label="Next month" ${m>=3?'disabled':''}>${ic('right')}</button></div><div class="cal">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span class="wd">${d}</span>`).join('')}${grid}</div>
<div class="chips" style="margin-top:14px">${[['all','All'],['events','Events'],['assess','Assessments']].map(([k,v])=>`<button class="chip ${f===k?'on':''}" data-act="calf" data-v="${k}">${v}</button>`).join('')}</div>
<div class="chips xs muted" style="margin-top:10px;gap:14px">${[['event','Event'],['exam','Exam'],['due','Assessment'],['closed','Closed']].map(([k,v])=>`<span style="display:inline-flex;align-items:center;gap:6px"><i class="k-${k}" style="width:7px;height:7px;border-radius:50%;display:inline-block"></i>${v}</span>`).join('')}</div></section>
<section class="agenda" id="agenda" data-g="cal-list"><h3>Next 30 days${daysBetween(NOW,sel)?' from '+fdate(sel):''}</h3>${dayList(sel,30,f)||'<p class="muted small" style="padding:12px 0">Nothing on</p>'}</section></div>`};
App.acts.cal=a=>{S.caltab=a.dataset.v;App.render()};
App.acts.calf=a=>{S.calf=a.dataset.v;App.render()};
App.acts.cday=a=>{S.cday=+a.dataset.d;App.render();if(matchMedia('(max-width:1100px)').matches)$('#agenda').scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})};
App.acts.cmon=a=>{S.cm=(S.cm||0)+ +a.dataset.v;const f=new Date(NOW.getFullYear(),NOW.getMonth()+S.cm,1);S.cday=S.cm===0?NOW.getTime():f.getTime();App.render()};

const reviewer=()=>'the principal';
const others=()=>[...new Set(Object.values(CLASS).flatMap(c=>c.mates.map(m=>m.split(' ')[0])))];
const scan=t=>{if(/\d{1,3}\s?%/.test(t)||/\b(mark|marks|result|results|got|scored)\b[^.?!]*\d/i.test(t))return'a mark';if(/\b\d{13}\b/.test(t))return'an ID number';if(/(\+27|\b0)\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/.test(t))return'a phone number';if(/\b(address|lives at)\b/i.test(t))return'an address';if(others().some(n=>new RegExp('\\b'+n+'\\b','i').test(t)))return'another learner';return null};
const kidTeachers=k=>k.data.courses.map(c=>({sub:c.name,who:c.lect,id:c.lid}));
const SEEDP={mahlangu:[['them','Lerato did very well in her oral.','Thu 10:12']],pillay:[['me','Good day, is there extra help for maths?','Mon 07:40','sent'],['them','Extra lessons are on Wednesdays at 14:30.','Mon 12:05']],mokoena:[['them','The food chain poster is still outstanding.','Fri 13:20']]};
const PTHREADS=()=>{const m=new Map();KIDS.forEach(k=>kidTeachers(k).forEach(t=>{const x=m.get(t.id);if(x)x.role+=` · ${t.sub} (${k.name})`;else m.set(t.id,{id:t.id,who:t.who,role:`${t.sub} (${k.name})`,msgs:SEEDP[t.id]||[]})}));return [...m.values(),{id:'office',who:'Principal\'s office',role:'Ridgeview High',msgs:[]}]};
const threads=PTHREADS;
const bubble=m=>`<div class="bub ${m[0]} ${m[3]==='held'?'held':''}"><p>${esc(m[1])}</p><p class="xs">${esc(m[2])}${m[3]==='checking'?' · Checking…':m[3]==='held'?` · Held: mentions ${esc(m[4])}. ${reviewer()[0].toUpperCase()+reviewer().slice(1)} checks it first.`:m[0]==='me'?' · Sent':''}</p></div>`;
const msgPage=id=>{App.title='Messages';App.cur='messages';const th=threads(),cur=th.find(t=>t.id===id);
return `<div class="head"><div><h1>Messages</h1></div><button class="btn pri" data-act="newmsg" data-g="msg-new">${ic('edit','sm')} New message</button></div>
<div class="split" style="grid-template-columns:minmax(0,320px) minmax(0,1fr)"><section class="card" style="padding:8px 10px"><div class="list">${th.map(t=>{const all=t.msgs.concat(S.m[t.id]||[]),last=all[all.length-1];return `<a class="row" href="#messages-${t.id}" style="${t.id===id?'background:var(--sunk);border-radius:10px':''}"><span class="av">${esc(t.who.replace(/^(Dr|Mr|Mrs|Ms|Mnr) /,'').split(' ').filter(w=>/^[A-Z]/.test(w)).slice(-2).map(w=>w[0]).join(''))}</span><span class="grow"><span class="t">${esc(t.who)}</span><span class="s">${esc(last?last[1]:t.role)}</span></span></a>`}).join('')}</div></section>
<section class="card" style="min-height:360px;display:flex;flex-direction:column" id="thread">${cur?`<div class="ch"><div><h3>${esc(cur.who)}</h3><p class="xs muted">${esc(cur.role)}</p></div></div><div style="flex:1;display:flex;flex-direction:column;gap:10px">${cur.msgs.concat(S.m[cur.id]||[]).map(bubble).join('')}</div><form class="btnrow" style="margin-top:14px;flex-wrap:nowrap" id="mf"><textarea class="in grow" rows="1" id="mtext" placeholder="Write a message" aria-label="Message"></textarea><button class="btn pri" type="submit" aria-label="Send">${ic('send','sm')}</button></form><p class="xs faint" style="margin-top:8px;display:flex;gap:6px;align-items:center">${ic('shield','sm')} Every message is checked before it's sent</p>`:`<div class="empty" style="margin:auto">${ic('msg')}<p>Pick a conversation</p></div>`}</section></div>`};
const sendMsg=(id,text)=>{const m=['me',text,'Now','checking'];(S.m[id]=S.m[id]||[]).push(m);if(location.hash==='#messages-'+id)App.render();else App.go('messages-'+id);
setTimeout(()=>{const r=scan(text);m[3]=r?'held':'sent';m[4]=r;if(location.hash==='#messages-'+id)App.render();toast(r?'Held for checking':'Sent',r?'shield':'check')},900)};
App.after.messages=id=>{const f=$('#mf');if(f){f.addEventListener('submit',e=>{e.preventDefault();const v=$('#mtext').value.trim();if(v)sendMsg(id,v)});if(id&&matchMedia('(max-width:900px)').matches)$('#thread').scrollIntoView({block:'start'})}};
App.acts.newmsg=()=>{modal(`${dlgHead('New message')}<form class="form" id="nmf"><label class="f">To<select class="in" id="nmto">${threads().map(t=>`<option value="${t.id}">${esc(t.who)} · ${esc(t.role)}</option>`).join('')}</select></label><label class="f">Message<textarea class="in" id="nmtx" required></textarea></label><button class="btn pri" type="submit">Send</button></form>`);$('#nmf').addEventListener('submit',e=>{e.preventDefault();const id=$('#nmto').value,v=$('#nmtx').value.trim();closeLayer(true);if(v)sendMsg(id,v)})};

const soon=n=>n.when&&n.when>=NOW;
const byWhen=l=>[...l.filter(soon).sort((a,b)=>a.when-b.when),...l.filter(n=>!soon(n)).sort((a,b)=>b.at-a.at)];
const NOTICES=()=>byWhen([
{cat:'Exams',icon:'pen',t:'Final exams begin',by:'Principal',at:dt(2026,10,30,8,15),when:dt(2026,11,12,8,0),x:'Your exam days and desks are in the calendar. Bring two black pens and a calculator.',h:'calendar'},
{cat:'Enrolment',icon:'form',t:'Re-enrolment for 2027 closes',by:'Principal',at:dt(2026,10,30,7,45),when:dt(2026,11,30,16,0),x:'Parents confirm each child\'s place in the app.',h:P==='parent'?'form-reenrol':''},
{cat:'Event',icon:'award',t:'Prize-giving evening',by:'Principal',at:dt(2026,10,28,10,0),when:dt(2026,11,27,18,0),x:'School hall. Families are welcome.'},
{cat:'Fundraiser',icon:'shirt',t:'Civvies day',by:'Learner council',at:dt(2026,10,27,13,20),when:dt(2026,11,6,7,30),x:P==='parent'?'R10 each, under Payments. The money goes to the library fund.':'The money goes to the library fund.',h:P==='parent'?'payments':''},
{cat:'Volunteers',icon:'users',t:'Helpers for the carols evening',by:'Parents\' association',at:dt(2026,10,26,15,0),when:dt(2026,12,3,18,30),x:'We need 12 parents to help with refreshments. Reply to the email we sent if you can help.'}]);
const EXN=(id,x)=>{const e=[...SCHOOL.exams,...SIPHO.exams].find(e=>e[0]===id);return{cat:'Exam',icon:'pen',t:'Final exam',at:dt(2026,10,19,9,0),when:e[1],x:`${e[3]}, ${e[4].toLowerCase()}. ${x}`,h:'calendar'}};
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
const ncard=(n,hue,next)=>`<${n.h?`a href="#${n.h}"`:'article'} class="nt ${next?'next':''}" style="--hue:${hue}"><span class="nti">${ic(n.icon)}</span><span class="grow"><span class="ntop"><span>${esc(n.cat)}</span>${soon(n)?`<b>${away(n.when)}</b>`:''}</span><strong>${esc(n.t)}</strong>${n.when?`<span class="when">${ic('cal','sm')}${stamp(n.when)}</span>`:''}<span class="nx">${esc(n.x)}</span><small>${esc(n.by)} · posted ${fdate(n.at)}, ${ftime(n.at)}</small></span></${n.h?'a':'article'}>`;
const annHome=()=>{const l=NOTICES();return `<div class="sh"><h2>Announcements</h2></div><div data-g="home-notices">${l.slice(0,3).map(n=>`<a class="ann" href="#notices"><span class="nti">${ic(n.icon)}</span><span class="grow"><b>${esc(n.t)}</b><span class="when">${stamp(n.when)}</span></span><span class="evr"><span class="cat">${esc(n.cat)}</span><small>${away(n.when)}</small></span></a>`).join('')}</div><a class="btn wide" href="#notices" data-g="all-notices">All announcements · ${l.length} ${ic('right','sm')}</a>`};
R.notices=()=>{App.title='Announcements';return `<div class="head"><div><h1>Announcements</h1></div></div><div class="nts">${NOTICES().map((n,i)=>ncard(n,'var(--em)',i===0)).join('')}</div>`};
const tcard=(id,name,sub,hue,room,msg)=>{const t=TEACH[id];return `<article class="tcard" style="--hue:${hue}" data-g="teacher-card"><div class="tband"><span>${esc(sub)} teacher</span><h3>${esc(name)}</h3></div><img class="tpic" src="${PIC(t.img,320)}" alt="${esc(name)}"><div class="tbody"><h4>About me</h4><p>${esc(t.about)}</p><div class="tinfo">${room?`<span>${ic('mappin','sm')}${esc(room)}</span>`:''}<span>${ic('clock','sm')}Extra help ${esc(t.help)}</span></div>${msg?`<a class="btn pri wide" href="#messages-${id}" data-act="close">${ic('msg','sm')} Message</a>`:''}</div></article>`};

R.support=()=>{App.title='Support';const items=[['extra','book','Extra lessons','Maths and Science, Wednesdays 14:30','Book a class','extra']];
return `<div class="head"><div><h1>Support</h1></div></div>
<div class="grid g2">${items.map(i=>`<section class="card" data-g="support-${i[0]}" style="display:flex;flex-direction:column;gap:10px"><span class="tile">${ic(i[1])}</span><h3>${i[2]}</h3><p class="muted small" style="flex:1">${i[3]}</p><button class="btn sm" data-act="sup" data-k="${i[5]}">${i[4]}</button></section>`).join('')}</div>
<section class="card" style="margin-top:20px"><div class="ch"><h2>My requests</h2></div>${S.req.length?`<div class="list">${S.req.map(r=>`<div class="row"><span class="tile">${ic('inbox')}</span><span class="grow"><span class="t">${esc(r.t)}</span><span class="s">Sent ${esc(r.d)} · ref ${esc(r.ref)}</span></span><span class="pill gold">${esc(r.s)}</span></div>`).join('')}</div>`:`<div class="empty">${ic('inbox')}<p>No requests yet</p></div>`}</section>`};
App.acts.sup=a=>{const k=a.dataset.k;const add=(t,s)=>{S.req.unshift({t,s,d:fdate(NOW),ref:'SR-'+Math.random().toString(16).slice(2,7).toUpperCase()});save();closeLayer(true);toast('Request sent');App.render()};
if(k==='extra'){modal(`${dlgHead('Book a class')}<form class="form" id="bkf"><label class="f">Subject<select class="in"><option>Mathematics</option><option>Physical Sciences</option></select></label><label class="f">Day<select class="in"><option>Wed 4 Nov · 14:30</option><option>Wed 11 Nov · 14:30</option></select></label><button class="btn pri" type="submit">Book</button></form>`);$('#bkf').addEventListener('submit',e=>{e.preventDefault();add('Extra lesson booked','Booked')});return}};

const starB=`<span class="star" role="img" aria-label="Top performer">${ic('star')}</span>`;
const phead=(img,cover,name,sub,star,set=true)=>`<header class="pro"><button class="pcover" data-act="pview" data-k="${img}-cover" data-p="${cover}" aria-label="Cover photo"><img src="${S.photos[img+'-cover']||IMG[cover].full(1400)}" alt=""></button><button class="pface" data-act="pview" data-k="${img}" data-p="${img}" aria-label="Profile photo of ${esc(name)}"><img src="${S.photos[img]||PIC(IMG[img].id,420)}" alt=""></button>${set?`<a class="hgear" href="#settings" data-g="prof-settings" aria-label="Settings">${ic('gear')}</a>`:''}<h1>${esc(name)}</h1><p>${esc(sub)}</p>${star?`<span class="hstar">${ic('star','sm')}${esc(star)}</span>`:''}</header>`;
App.acts.pview=a=>{const{k,p}=a.dataset,el=modal(`<header><span>${k.endsWith('-cover')?'Cover photo':'Profile photo'}</span><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></header><div class="pvw"><img src="${S.photos[k]||IMG[p].full(1800)}" alt=""></div><footer class="pvf">${S.photos[k]?'<button class="btn ghost" id="pvr">Undo change</button>':''}<label class="btn">${ic('image','sm')} Change photo<input class="sr" type="file" accept="image/*" id="pvi"></label></footer>`,{cls:'lb'});
const keep=()=>{store.set('photos',S.photos);App.render()};
if(S.photos[k])$('#pvr',el).onclick=()=>{delete S.photos[k];keep()};
$('#pvi',el).onchange=async e=>{const b=await createImageBitmap(e.target.files[0]).catch(()=>null);if(!b){toast('Pick a photo','alert');return}const m=Math.min(1,1280/Math.max(b.width,b.height)),v=document.createElement('canvas');v.width=b.width*m;v.height=b.height*m;v.getContext('2d').drawImage(b,0,0,v.width,v.height);S.photos[k]=v.toDataURL('image/jpeg',.82);keep();toast('Photo changed')}};
const albums=()=>FAMILY.albums.filter(x=>x.k.includes(S.kid)).sort((a,b)=>b.d-a.d);
const aday=d=>fdate(d)+' '+d.getFullYear();
const mem=(h,im,t,n)=>`<a class="mem" href="#gallery-${h}" data-g="gal-${h}"><img src="${IMG[im].full(700)}" alt=""><span><b>${t}</b><small>${n} ${n===1?'photo':'photos'}</small></span></a>`;
const gallery=()=>{const as=albums(),favs=as.flatMap(x=>x.imgs).filter(p=>S.fav.includes(p)),cats=Object.entries(CATS).map(([k,v])=>[k,as.filter(x=>x.cat===k).flatMap(x=>x.imgs),v]);if(favs.length)cats.push(['fav',favs,'Favourites']);
return `<h2 class="ptitle">Awards</h2><div class="medals">${FAMILY.awards.map((x,i)=>x.k===S.kid?`<button class="medal" data-act="cert" data-i="${i}"><i>${ic('award')}</i><b>${esc(x.t)}</b><small>${esc(x.d)}</small></button>`:'').join('')}</div><h2 class="ptitle">Gallery</h2><div class="mems" data-g="prof-moments">${cats.map(([k,ph,v])=>mem(k,ph[0],v,ph.length)).join('')}</div>`};
App.acts.cert=a=>{const x=FAMILY.awards[+a.dataset.i],p=D.person;modal(`<div class="cert"><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button><svg viewBox="0 0 40 48" aria-hidden="true"><use href="#a-crest"/></svg><small>Ridgeview High School</small><h2>${esc(p.first+' '+p.last)}</h2><p>${esc(x.t)}</p><small>${esc(x.d)}</small><i>Principal</i></div>`)};
R.gallery=a=>{let[k,n]=(a||'').split('-');const fav=k==='fav',one=FAMILY.albums[n];if(!fav&&!CATS[k])k='events';App.title=fav?'Favourites':CATS[k];App.cur='profile';const as=one?[one]:albums().filter(x=>fav||x.cat===k);
const groups=fav?[['',as]]:k==='extra'?[...new Set(as.map(x=>x.act))].map(a=>[a,as.filter(x=>x.act===a)]):[['',as]];
S.gitems=[];const shot=(p,x)=>{const i=S.gitems.push({p,x})-1;return `<button class="shot ${IMG[p].tall?'tall':''}" data-act="photo" data-i="${i}" aria-label="${esc(x.t)}"><img src="${IMG[p].full(700)}" alt="" loading="lazy">${S.fav.includes(p)?ic('heart','sm'):''}</button>`};
const wall=x=>{const h=x.imgs.map(p=>shot(p,x)),m=one?h:h.slice(0,3);return `${m[0].replace('class="shot','class="lead shot')}<div class="wall">${m.slice(1).join('')}</div>${h.length>m.length?`<a class="btn wide" href="#gallery-${k}-${FAMILY.albums.indexOf(x)}" aria-label="See all ${esc(x.t)}">See all</a>`:''}`};
if(one){S.galb=n;App.title=one.t;return `<a class="gback" href="#gallery-${k}">${ic('left','sm')} ${CATS[k]}</a><h1 class="gtitle one">${esc(one.t)}</h1><p class="gsub">${aday(one.d)} · ${esc(one.place)}</p>${wall(one)}`}
const body=fav?`<div class="wall">${as.flatMap(x=>x.imgs.filter(p=>S.fav.includes(p)).map(p=>shot(p,x))).join('')||'<p class="muted">No favourites yet</p>'}</div>`:groups.map(([g,l])=>`<section class="gsec">${g?`<h2 class="gact">${g}</h2>`:''}${l.map(x=>`<section class="album" id="alb-${FAMILY.albums.indexOf(x)}"><header><h3>${esc(x.t)}</h3><p>${aday(x.d)} · ${esc(x.place)}</p></header>${wall(x)}</section>`).join('')}</section>`).join('');
return `<a class="gback" href="#profile">${ic('left','sm')} ${P==='parent'?esc(kid().name):'Profile'}</a><h1 class="gtitle">${App.title}</h1>${body}`};
App.after.gallery=a=>{if(S.galb&&!a?.includes('-')){const e=$('#alb-'+S.galb);S.galb=null;if(e)e.scrollIntoView({behavior:'instant'})}};
App.acts.photo=a=>{const l=S.gitems;let i=+a.dataset.i,dirty=0;
const el=modal(`<header><span id="lbn"></span><button class="iconbtn" id="lbf" aria-label="Favourite">${ic('heart')}</button><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></header>
<div class="lbt" tabindex="0">${l.map((g,n)=>`<figure><img src="${IMG[g.p].full(1600)}" ${Math.abs(n-i)<2?'':'loading="lazy"'} alt="${esc(g.x.t)}"></figure>`).join('')}</div>
<button class="lba prev" aria-label="Previous photo">${ic('left')}</button><button class="lba next" aria-label="Next photo">${ic('right')}</button>
<footer><b id="lbh"></b><p id="lbp"></p><div class="lbs">${l.map((g,n)=>`<button data-n="${n}" aria-label="Photo ${n+1}"><img src="${IMG[g.p].src(160)}" alt="" loading="lazy"></button>`).join('')}</div></footer>`,{cls:'lb'});
el.setAttribute('aria-label','Photo viewer');
const t=$('.lbt',el),go=(n,b='smooth')=>t.scrollTo({left:Math.max(0,Math.min(l.length-1,n))*t.clientWidth,behavior:calm()?'auto':b});
const show=()=>{const g=l[i],on=S.fav.includes(g.p);$('#lbn',el).textContent=`${i+1} of ${l.length}`;$('#lbh',el).textContent=g.x.t;$('#lbp',el).textContent=`${aday(g.x.d)} · ${g.x.place}`;$('#lbf',el).classList.toggle('on',on);$('#lbf',el).setAttribute('aria-pressed',on);$('.prev',el).disabled=!i;$('.next',el).disabled=i===l.length-1;
const s=$('.lbs',el);$$('button',s).forEach((b,n)=>b.classList.toggle('on',n===i));const c=s.children[i];s.scrollTo({left:c.offsetLeft-s.clientWidth/2+c.offsetWidth/2,behavior:calm()?'auto':'smooth'})};
t.addEventListener('scroll',()=>{const n=Math.round(t.scrollLeft/t.clientWidth);if(n!==i&&l[n]){i=n;show()}},{passive:true});
$('.prev',el).onclick=()=>go(i-1);$('.next',el).onclick=()=>go(i+1);
$$('.lbs button',el).forEach(b=>b.onclick=()=>go(+b.dataset.n));
$('#lbf',el).onclick=()=>{const p=l[i].p;S.fav=S.fav.includes(p)?S.fav.filter(x=>x!==p):[...S.fav,p];store.set('fav',S.fav);dirty=1;show()};
el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}});
App.onClose=()=>{if(dirty)keepY(()=>App.render())};
go(i,'instant');show();t.focus({preventScroll:true})};
R.profile=()=>{App.title='Profile';const p=D.person,k=kid();
return '<div class="fit">'+phead(k.id,albums().find(x=>x.act).imgs[0],p.first+' '+p.last,[k.grade.split(' · ')[0],...new Set(albums().filter(x=>x.act).map(x=>x.act))].join(' · '),k.rank.star,P==='learner')+gallery()+'</div>'};

const learnerSettings=()=>{App.title='Settings';const p=D.person,s=S.set;const mask2=v=>S.reveal?v:v.slice(0,2)+'•'.repeat(Math.max(0,v.length-4))+v.slice(-2);const sw=(k,t,g)=>`<div class="setrow" ${g?`data-g="${g}"`:''}><p class="grow" style="font-weight:500">${t}</p><input type="checkbox" class="sw" aria-label="${t}" data-chg="set" data-k="${k}" ${s[k]?'checked':''}></div>`;
return `<div class="crumbs"><a href="#profile">Profile</a>${ic('right','sm')}<span>Settings</span></div><div class="head"><div><h1>Settings</h1></div></div>
<div class="grid g2"><section class="card" data-g="prof-details"><div class="ch"><h2>My details</h2><button class="btn sm" data-act="reveal">${ic(S.reveal?'lock':'eye','sm')} ${S.reveal?'Hide':'Show'}</button></div><div class="list">${[['Learner number',p.no],['ID number',mask2(p.id)],['Date of birth',S.reveal?p.dob:'•• ••• ••••'],['Cellphone',mask2(p.phone.replace(/ /g,''))],['Email',p.email],['Home address',S.reveal?p.addr:'Hidden']].map(r=>`<div class="row"><span class="grow s">${r[0]}</span><span class="small" style="text-align:right;overflow-wrap:anywhere">${esc(r[1])}</span></div>`).join('')}</div></section>
<section class="card"><h2>Notifications</h2>${sw('app','In the app')}${sw('wa','WhatsApp','set-whatsapp')}${sw('email','Email')}${sw('sms','SMS, urgent only')}${sw('digest','One daily summary at 18:00')}</section>
<section class="card"><h2>Data and display</h2>${sw('lowdata','Low-data mode','set-lowdata')}${sw('calm','Calm motion')}</section>
<section class="card"><h2>Privacy</h2><div class="list" style="margin-top:8px"><button class="row" data-act="export" data-g="set-export">${ic('download')}<span class="grow">Download my data</span>${ic('right','sm')}</button><button class="row" data-act="consentlog">${ic('shield')}<span class="grow">What I've agreed to</span>${ic('right','sm')}</button><button class="row" data-act="persona">${ic('users')}<span class="grow">Switch profile</span>${ic('right','sm')}</button></div></section></div>`};
App.acts.reveal=()=>{if(S.reveal){S.reveal=false;App.render();return}modal(`${dlgHead('Enter your PIN')}<form id="pinf" class="form"><input class="in" id="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="6 digits" required pattern="[0-9]{6}"><button class="btn pri" type="submit">Show details</button></form>`);$('#pinf').addEventListener('submit',e=>{e.preventDefault();if(!pinOk(S.kid,$('#pin').value)){toast('Wrong PIN','alert');return}S.reveal=true;closeLayer(true);App.render();setTimeout(()=>{S.reveal=false;if(location.hash==='#settings')App.render()},300000)})};
App.acts.set=a=>{S.set[a.dataset.k]=a.checked;save();applySet();toast(a.checked?'Turned on':'Turned off')};
App.acts.export=()=>{const data={person:{...D.person,id:'(hidden)'},marks:D.tasks.filter(t=>t.mark!=null).map(t=>({task:t.name,mark:t.mark})),payments:payLog()};modal(`${dlgHead('Download my data')}<pre style="background:var(--sunk);padding:14px;border-radius:10px;max-height:300px;overflow:auto;font-size:13px">${esc(JSON.stringify(data,null,2))}</pre><div class="btnrow" style="margin-top:14px"><button class="btn pri" id="cp">${ic('copy','sm')} Copy</button></div>`);$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(data,null,2));toast('Copied')}catch(e){toast('Copy blocked here','alert')}}};
App.acts.consentlog=()=>modal(`${dlgHead('What I\'ve agreed to')}<div class="list">${[['Terms of use and privacy notice','12 Jan 2026'],['WhatsApp messages','3 Feb 2026'],['Study helper AI on my subject content','3 Feb 2026'],['Anonymous use data','3 Feb 2026']].map(r=>`<div class="row"><span class="grow"><span class="t">${r[0]}</span><span class="s">${r[1]}</span></span><button class="btn sm ghost danger" data-act="toast" data-m="Consent withdrawn">Withdraw</button></div>`).join('')}</div>`);
function applySet(){const h=document.documentElement;h.classList.toggle('calm',!!S.set.calm);h.classList.toggle('lowdata',!!S.set.lowdata);let st2=$('#lowcss');if(!st2){st2=document.createElement('style');st2.id='lowcss';st2.textContent='.lowdata svg.pat{display:none}';document.head.append(st2)}}

const payLog=()=>P==='parent'?S.pay:S.pay.filter(r=>r.kid===S.kid&&r.status==='paid');
const addPay=r=>{S.pay.unshift(r);save()};
const newId=()=>'P-'+String(1100+S.pay.length*7+Math.floor(Math.random()*5));
const cafeCode=()=>Math.random().toString(36).slice(2,6).toUpperCase();
const asks=(st,k)=>S.asks.filter(a=>a.status===st&&(!k||a.kid===k));
const buy=(title,amt,what,opt,done)=>P==='parent'?payModal(title,amt,what,done,opt):askModal(amt,what,opt,done);
const slip=(rows,total,head='')=>`<div class="slip">${head}${rows.map(l=>`<div class="srow"><span>${esc(l[0])}</span><i></i><strong>${money(l[1])}</strong></div>`).join('')}<div class="srow tot"><span>Total</span><i></i><strong>${money(total)}</strong></div></div>`;
const tix=(body,stub,cls='',attr='')=>`<div class="tix ${cls}" ${attr}><div class="tbod">${body}</div><div class="stub">${stub}</div></div>`;
const askModal=(amt,what,opt,done)=>{modal(`${dlgHead('Send to parents')}${slip(opt.lines,amt)}<div class="btnrow" style="margin-top:16px"><button class="btn pri" id="askgo">${ic('send','sm')} Send</button></div>`);
$('#askgo').onclick=()=>{S.asks.unshift({id:'RQ-'+Date.now().toString(36).slice(-5).toUpperCase(),kid:S.kid,what,lines:opt.lines,amt,cafe:!!opt.code,slot:opt.slot,at:'Today '+ftime(new Date()),status:'waiting'});save();done&&done();closeLayer(true);App.render();scrollTo({top:0});toast('Sent to your parents','send')}};
App.acts.askpay=a=>{const x=S.asks.find(y=>y.id===a.dataset.id);payModal('For '+nameOf(x.kid),x.amt,x.what,()=>{x.status='paid';save()},{lines:x.lines,kid:x.kid,slot:x.slot,code:x.cafe?cafeCode():null})};
App.acts.askno=a=>{const x=S.asks.find(y=>y.id===a.dataset.id);x.status='declined';save();keepY(()=>App.render());toast(nameOf(x.kid)+' will see "Maybe later"')};
App.acts.askdel=a=>{S.asks=S.asks.filter(y=>y.id!==a.dataset.id);save();App.render()};
const askInbox=()=>{const l=asks('waiting');return l.length?`<section class="dk-a" data-g="pay-asks"><h2>From the kids</h2><div class="tixs">${l.map(x=>tix(`${face(KIDS.find(k=>k.id===x.kid),120)}<span><b>${esc(nameOf(x.kid))}</b><span>${esc(x.what)}</span><button class="tlink" data-act="askno" data-id="${x.id}">Maybe later</button></span>`,`<strong>${money(x.amt)}</strong><button class="btn sm pri" data-act="askpay" data-id="${x.id}">Approve</button>`)).join('')}</div></section>`:''};
const orderList=()=>{const rows=[...S.asks.filter(x=>x.kid===S.kid&&x.status!=='paid').map(x=>tix(`<span><b>${esc(x.what)}</b><span>${esc(x.at)}</span><button class="tlink" data-act="askdel" data-id="${x.id}">Remove</button></span>`,`<em>${x.status==='waiting'?'With parents':'Maybe later'}</em>`,x.status==='waiting'?'wait':'off')),...payLog().slice(0,2).map(r=>tix(`<span><b>${esc(r.what)}</b><span>${esc(r.when)}${r.code?` · ${SLOTS[r.slot]}`:''}</span></span>`,r.code?`<small>Code</small><b class="ocode">${r.code}</b>`:`<em>${ic('check','sm')} Paid</em>`))];return rows.length?`<section class="dk-a"><h2>Your orders</h2><div class="tixs" data-g="my-orders">${rows.join('')}</div></section>`:''};
const NAMEFEE=60;
const item=k=>{const [c,i]=k.split(':');return SHOP[c][+i]};
const pic=(img,w)=>`<img src="${/^\d/.test(img)?PIC(img,w):`img/${img}.webp`}" alt="" loading="lazy">`;
const price=k=>item(k).p+(S.cname[k]?NAMEFEE:0);
const locked=x=>x.need&&!kid().honours.includes(x.need);
const cartList=()=>Object.entries(S.cart).filter(([,q])=>q>0).map(([k,q])=>{const x=item(k),o=[S.size[k]&&'size '+S.size[k],S.cname[k]&&'“'+S.cname[k]+'”'].filter(Boolean).join(', ');return{cat:k.split(':')[0],name:x.n+(o?` (${o})`:''),price:price(k),q}});
const cartTotal=()=>cartList().reduce((a,x)=>a+x.price*x.q,0);
const keepY=f=>{const y=scrollY;f();scrollTo({top:y,behavior:'instant'})};
const pctl=(k,x)=>{const q=S.cart[k]||0;return locked(x)?`<span class="plock" role="img" aria-label="${NEED[x.need]}">${ic('lock','sm')}</span>`:q?`<span class="pqty"><button data-act="qty" data-k="${k}" data-v="-1" aria-label="Remove one ${esc(x.n)}">${ic('minus','sm')}</button><b>${q}</b><button data-act="qty" data-k="${k}" data-v="1" aria-label="Add one ${esc(x.n)}">${ic('plus','sm')}</button></span>`:`<button class="padd" data-act="${x.sizes||x.name?'item':'qty'}" data-k="${k}" data-v="1" aria-label="Add ${esc(x.n)}">${ic('plus')}</button>`};
const prod=(k,x)=>`<div class="prod"><div class="pwrap"><button class="pimg" data-act="item" data-k="${k}" aria-label="${esc(x.n)}">${pic(x.img,480)}</button><span class="ptag">${money(price(k))}</span>${pctl(k,x)}</div><b>${esc(x.n)}</b>${S.cart[k]&&S.size[k]?`<span>Size ${S.size[k]}</span>`:''}${locked(x)?`<small>${NEED[x.need]}</small>`:x.need?`<small class="won">${ic('award','sm')} Earned</small>`:''}</div>`;
const mrow=(k,x)=>`<div class="mrow"><button class="mpic" data-act="item" data-k="${k}" aria-label="${esc(x.n)}">${pic(x.img,240)}</button><span class="mtx"><b>${esc(x.n)}</b><i></i><span>${money(x.p)}</span></span>${pctl(k,x)}</div>`;
const SLOTS=['10:00 break','12:15 break'];
const promo=(k,tag,t,sub,btn)=>`<button class="promo ${k.split(':')[0]}" data-act="item" data-k="${k}"><span class="ptext"><small>${tag}</small><b>${t}</b><span>${sub}</span><em>${btn}</em></span>${pic(item(k).img,600)}</button>`;
const PROMO={gear:()=>promo('gear:0','New for 2026','The school hoodie',money(item('gear:0').p),'Get yours'),
honours:()=>kid().honours.includes('colours')?promo('honours:4','Earned by '+kid().name,'Academic colours',money(820),'Get the blazer'):'',
cafe:()=>promo('cafe:0','Today’s special','Burger and chips',money(62),'Order')};
const shelf=cat=>{const l=SHOP[cat].map((x,i)=>[cat+':'+i,x]);return `${PROMO[cat]?PROMO[cat]():''}${cat==='cafe'?`<div class="board"><div class="slots" role="group" aria-label="Pick-up time">${SLOTS.map((t,i)=>`<button class="chip ${S.slot===i?'on':''}" data-act="slot" data-v="${i}" aria-pressed="${S.slot===i}">${ic('clock','sm')}${t}</button>`).join('')}</div>`:''}${[...new Set(l.map(([,x])=>x.sec))].map(s=>{const g=l.filter(([,x])=>x.sec===s);return `<h3 class="shelf">${s}</h3>${cat==='cafe'?`<div class="menu">${g.map(([k,x])=>mrow(k,x)).join('')}</div>`:`<div class="pgrid">${g.map(([k,x])=>prod(k,x)).join('')}</div>`}`}).join('')}${cat==='cafe'?'</div>':''}`};
App.acts.slot=a=>{S.slot=+a.dataset.v;keepY(()=>App.render())};
App.acts.item=a=>{const k=a.dataset.k,x=item(k),no=locked(x);let z=S.size[k]||'';
const el=modal(`<button class="iconbtn itx" data-act="close" aria-label="Close">${ic('x')}</button><div class="itpic">${pic(x.img,900)}</div><form class="itbody" id="itf"><div class="ithead"><h2>${esc(x.n)}</h2><b class="num" id="itp">${money(price(k))}</b></div>
${x.need?`<span class="pill ${no?'':'gold'}">${ic(no?'lock':'award','sm')} ${no?NEED[x.need]:'Earned by '+esc(kid().name)}</span>`:''}
${x.sizes&&!no?`<fieldset><legend>Size</legend><div class="sizes">${x.sizes.map(s=>`<label class="chip ${s===z?'on':''}"><input class="sr" type="radio" name="z" value="${s}" ${s===z?'checked':''} required>${s}</label>`).join('')}</div></fieldset>`:''}
${x.name?`<label class="f">Name on it <small>+ ${money(NAMEFEE)}</small><input class="in" id="itn" maxlength="12" autocomplete="off" value="${esc(S.cname[k]||'')}" placeholder="${esc(D.person.last)}"></label>`:''}
${no?'':`<button class="btn pri wide" type="submit">${S.cart[k]?'Update':'Add'}</button>`}</form>`,{cls:'itemd'});
$$('.sizes input',el).forEach(i=>i.onchange=()=>{z=i.value;$$('.sizes .chip',el).forEach(c=>c.classList.toggle('on',c.contains(i)))});
const n=$('#itn',el);if(n)n.oninput=()=>{$('#itp',el).textContent=money(x.p+(n.value.trim()?NAMEFEE:0))};
$('#itf',el).addEventListener('submit',e=>{e.preventDefault();if(z)S.size[k]=z;if(n)S.cname[k]=n.value.trim();S.cart[k]=S.cart[k]||1;closeLayer(true);keepY(()=>App.render())})};
const PACKS={lerato:{g:'Grade 12',l:[['A4 hardcover books, 192 pages',7,42],['Exam pads',3,35],['Ring binder with dividers',2,68],['Black pens, pack of 5',2,25],['Pencils and eraser set',1,48],['Highlighters, pack of 4',1,55],['Maths set',1,65],['Scientific calculator',1,340],['Graph paper pad',1,38],['Glue stick',2,22],['Book covers, pack of 10',1,45]]},
sipho:{g:'Grade 10',l:[['A4 hardcover books, 192 pages',9,42],['Exam pads',2,35],['Ring binder with dividers',1,68],['Black pens, pack of 5',2,25],['Pencils and eraser set',1,48],['Colouring pencils, pack of 24',1,85],['Maths set',1,65],['Scientific calculator',1,340],['Glue stick',2,22],['Scissors',1,28],['Book covers, pack of 10',1,45]]}};
const packSum=(l,on=()=>true)=>l.reduce((a,x,i)=>a+(on(i)?x[1]*x[2]:0),0);
const packRow=k=>{const p=PACKS[k.id];return `<button class="pad" data-act="pack" data-k="${k.id}" data-g="pack-${k.id}"><b>${p.g}</b><span>${P==='parent'?esc(k.name):'Stationery list'}</span><small>${p.l.length} items</small><strong>${money(packSum(p.l))}</strong></button>`};
App.acts.pack=a=>{const k=KIDS.find(x=>x.id===a.dataset.k),p=PACKS[k.id];const el=modal(`${dlgHead(p.g+' stationery list','Untick what you already have. Collect from 12 Jan 2027.')}<form id="pkl"><div class="packl">${p.l.map((x,i)=>`<label class="check"><input type="checkbox" value="${i}" checked><span class="grow">${esc(x[0])}${x[1]>1?` <small>× ${x[1]}</small>`:''}</span><span class="num">${money(x[1]*x[2])}</span></label>`).join('')}</div><button class="btn pri wide" type="submit"></button></form>`);
const f=$('#pkl',el),on=i=>f.elements[i].checked,b=$('[type=submit]',f),upd=()=>{const t=packSum(p.l,on);b.textContent=t?(P==='parent'?'Buy · ':'Send to parents · ')+money(t):'Nothing ticked';b.disabled=!t};upd();f.addEventListener('change',upd);
f.addEventListener('submit',e=>{e.preventDefault();const n=p.l.filter((_,i)=>on(i)).length,t=packSum(p.l,on);buy('Checkout',t,`${p.g} stationery list, ${n} items`,{kid:k.id,lines:[[`${p.g} list, ${n} items`,t]]})})};
const DUES=[
{id:'bus',g:'school',icon:'bus',t:'Transport',s:'Term 1 2027',each:1200,kids:['lerato','sipho'],by:dt(2027,1,14)},
{id:'lib',g:'school',icon:'book',t:'Library fine',s:'Book 12 days late',each:24,kids:['lerato'],by:dt(2026,11,20)},
{id:'win',g:'school',icon:'alert',t:'Damage fine',s:'Broken window',each:180,kids:['sipho'],by:dt(2026,11,30)},
{id:'civ',g:'event',icon:'shirt',t:'Civvies day',s:'Fundraiser',each:10,kids:['lerato','sipho'],by:dt(2026,11,6)},
{id:'choir',g:'event',icon:'bus',t:'Choir festival in Pretoria',s:'Trip',each:180,kids:['lerato'],by:dt(2026,11,9)},
{id:'camp',g:'event',icon:'bus',t:'Grade 9 camp',s:'Trip',each:1450,kids:['sipho'],by:dt(2026,11,13),form:'camp'},
{id:'hockey',g:'event',icon:'award',t:'Hockey club',s:'Extracurricular',each:350,kids:['lerato'],by:dt(2027,1,22)},
{id:'rugby',g:'event',icon:'award',t:'Rugby club',s:'Extracurricular',each:350,kids:['sipho'],by:dt(2027,1,22)}];
const duesOf=g=>DUES.filter(d=>d.g===g&&!(d.form&&S.forms[d.form])).map(d=>{const ks=d.kids.filter(k=>!S.paid[d.id+'-'+k]);return{...d,ks,names:ks.map(k=>KIDS.find(x=>x.id===k).name),amt:d.each*ks.length}}).filter(d=>d.ks.length).sort((a,b)=>a.by-b.by);
App.acts.dues=a=>{const g=a.dataset.v,l=duesOf(g),go=d=>d.form?`data-act="go" data-h="form-${d.form}"`:`data-act="paydue" data-id="${d.id}"`;
modal(`${dlgHead(g==='school'?'Transport and fines':'Events')}${l.length?`<div class="tixs duel">${l.map(d=>tix(`<span class="tico2">${ic(d.icon)}</span><span><b>${d.t}</b><span>${[d.s,d.names.join(' and ')].join(' · ')}</span><small>By ${fdate(d.by)}</small></span>`,`<strong>${money(d.amt)}</strong><button class="btn sm pri" ${go(d)}>${g==='school'?'Settle':'Join in'}</button>`)).join('')}</div>`:'<p class="muted">All settled</p>'}`)};
App.acts.paydue=a=>{const d=DUES.find(x=>x.id===a.dataset.id),x=duesOf(d.g).find(y=>y.id===d.id);payModal(x.t,x.amt,x.t+' · '+x.names.join(' and '),()=>{x.ks.forEach(k=>{S.paid[x.id+'-'+k]=1});save()},{lines:x.names.map(n=>[n,x.each])})};
R.payments=()=>{const PA=P==='parent';App.title=PA?'Payments':'Orders';App.cur='payments';const cat=S.shopc||SHOPCATS[0][0],cl=cartList(),n=cl.reduce((a,x)=>a+x.q,0),owe=Math.max(0,FAMILY.fees.owe-S.feesPaid);
const sum=l=>l.reduce((a,x)=>a+x.amt,0),sc=sum(duesOf('school')),el=duesOf('event'),ev=sum(el),tot=owe+sc+ev;
const srow=(g,act,v,t,sub,amt)=>`<button class="srow" data-act="${act}" data-v="${v}" data-g="${g}"><span>${t}<small>${sub}</small></span><i></i><strong>${amt}</strong>${ic('right','sm')}</button>`;
const money0=n=>n?money(n):'Settled';
return `<div class="head"><div><h1>${App.title}</h1></div><a class="btn" href="#receipts" data-g="shop-history">${ic('receipt','sm')} Receipts</a></div>
<div class="desk ${PA?'':'solo'}">${PA?`${askInbox()}<section class="dk-s"><div class="slip big" data-g="shop-pay"><header><img src="img/crest.svg" alt=""><span>Ridgeview High</span><b>${tot?money(tot):'All settled'}</b><small>${tot?'to settle':'Thank you'}</small></header>
${srow('pay-fees','fees','','School fees',owe?'Due 30 Nov · not paid by 31 Jan 2027: no entry to school grounds':'Up to date',money0(owe))}${srow('pay-school','dues','school','Transport and fines',sc?'Next one by '+fdate(duesOf('school')[0].by):'Nothing open',money0(sc))}${srow('pay-events','dues','event','Events',el.length?el.length+' coming up':'Trips, clubs and civvies',money0(ev))}${srow('pay-donate','donate','','Donations','Ridgeview High','Any amount')}</div></section>`:orderList()}
<section class="dk-p"><h2>Back to school</h2><div class="pads">${KIDS.filter(k=>PA||k.id===S.kid).map(packRow).join('')}</div></section></div>
<section class="store" data-g="shop-items" style="--sh:${SHOPHUE[cat]}"><h2 class="sign">${PA?'Buy for '+esc(kid().name):'The school shop'}</h2><div class="awn" aria-hidden="true"></div><div class="floor"><div class="shopcats">${SHOPCATS.map(([k,v,img])=>`<button class="shopcat ${cat===k?'on':''}" data-act="shopc" data-v="${k}" data-g="shop-${k}" aria-pressed="${cat===k}"><span>${pic(img,200)}</span>${v}</button>`).join('')}</div>
${shelf(cat)}</div></section>
${n?`<div class="cartbar"><span class="cbag">${ic('bag')}</span><span class="grow"><b>${n} ${n===1?'item':'items'} · ${money(cartTotal())}</b>${PA?`<br><small style="opacity:.8">For ${esc(kid().name)}</small>`:''}</span><button class="btn pri" data-act="checkout" data-g="btn-checkout">${PA?'Checkout':'Send to parents'}</button></div>`:''}`};
App.acts.shopc=a=>{S.shopc=a.dataset.v;keepY(()=>App.render())};
App.acts.qty=a=>{const k=a.dataset.k;S.cart[k]=Math.max(0,(S.cart[k]||0)+ +a.dataset.v);keepY(()=>App.render())};
const payModal=(title,amt,what,done,opt={})=>{modal(`${dlgHead(title)}${slip(opt.lines||[[what,amt]],amt)}
<p class="small muted" style="margin-top:12px;display:flex;gap:8px;align-items:center">${ic('card','sm')} Card · paid through Paystack</p>
<div class="btnrow" style="margin-top:16px"><button class="btn pri" id="paygo">Confirm · ${money(amt)}</button><button class="btn ghost" data-act="close">Cancel</button></div>`);
$('#paygo').onclick=()=>{$('#paygo').disabled=true;$('#paygo').textContent='Waiting for the bank…';setTimeout(()=>{const r={id:newId(),what,amt,when:'Today '+ftime(new Date()),status:'paid'};if(opt.kid)r.kid=opt.kid;if(opt.code){r.code=opt.code;r.slot=opt.slot}addPay(r);done&&done(r);closeLayer(true);App.render();
modal(`${dlgHead('Receipt')}${slip(opt.lines||[[what,amt]],amt,'<span class="stamp">Paid</span>')}${r.code?`<p style="margin-top:16px;font-weight:600;text-align:center">Cafe code for ${esc(nameOf(r.kid))}</p><div class="code">${r.code}</div><p class="small muted" style="text-align:center">${SLOTS[r.slot]}</p>`:''}<p class="xs faint" style="margin-top:12px;text-align:center">Ref ${r.id}</p><div class="btnrow" style="justify-content:center;margin-top:14px"><a class="btn" href="#receipts" data-act="close">Receipts</a><button class="btn pri" data-act="close">Close</button></div>`)},1100)}};
App.acts.checkout=()=>{const cl=cartList(),tot=cartTotal(),cafe=cl.some(x=>x.cat==='cafe');
buy('Checkout',tot,cl.map(x=>x.q>1?x.q+'× '+x.name:x.name).join(', '),{kid:S.kid,slot:S.slot,lines:cl.map(x=>[(x.q>1?x.q+'× ':'')+x.name,x.price*x.q]),code:cafe?cafeCode():null},()=>{S.cart={};S.size={};S.cname={}})};
App.acts.payfees=()=>{const owe=Math.max(0,FAMILY.fees.owe-S.feesPaid);if(!owe){App.acts.fees();return}closeLayer(true);modal(`${dlgHead('School fees')}<form class="form" id="pff"><label class="f">Amount<input class="in num" id="pfa" type="number" min="50" max="${owe}" step="0.01" value="${owe}" required></label><button class="btn pri" type="submit">Continue</button></form>`);$('#pff').addEventListener('submit',e=>{e.preventDefault();const v=Math.min(owe,+$('#pfa').value);payModal('School fees',v,'School fees · Term 4',()=>{S.feesPaid+=v;save()})})};
App.acts.donate=()=>{modal(`${dlgHead('Donate to Ridgeview High')}<form class="form" id="dnf"><div class="amts">${[100,250,500,1000].map(v=>`<label class="chip ${v===250?'on':''}"><input type="radio" name="dna" value="${v}" ${v===250?'checked':''} class="sr">${money(v)}</label>`).join('')}</div><label class="f">Other amount <small>Optional</small><input class="in num" id="dno" type="number" min="20" step="1"></label><label class="check"><input type="checkbox" id="dnshow"> Show my name on the school website's donor wall</label><button class="btn pri" type="submit">Continue</button></form>`);
$$('#dnf .chip').forEach(c=>c.addEventListener('click',()=>{$$('#dnf .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on')}));
$('#dnf').addEventListener('submit',e=>{e.preventDefault();const v=+$('#dno').value||+$('#dnf input[name=dna]:checked').value,show=$('#dnshow').checked;payModal('Donation',v,'Donation'+(show?' · on the donor wall':''),()=>toast(show?'Thank you. Your name goes on the donor wall.':'Thank you for your donation','heart'))})};
const PSTAT={paid:['Paid','ok'],pending:['Pending','gold'],failed:['Failed','bad']};
R.receipts=()=>{App.title='Receipts';const l=payLog();
return `<div class="crumbs"><a href="#payments">${P==='parent'?'Payments':'Orders'}</a>${ic('right','sm')}<span>Receipts</span></div><div class="head"><div><h1>Receipts</h1></div></div>
<div class="slips" data-g="pay-log">${l.map(r=>`<article class="slip"><span class="stamp ${r.status}">${PSTAT[r.status][0]}</span><small>${esc(r.when)}${P==='parent'&&r.kid?' · '+esc(nameOf(r.kid)):''}</small><h3>${esc(r.what)}</h3>${r.note?`<p class="${r.status==='failed'?'bad':''}">${esc(r.note)}</p>`:''}${r.code?`<p>Code <b class="ocode">${r.code}</b> ${SLOTS[r.slot]}</p>`:''}<div class="srow tot"><span>Total</span><i></i><strong>${money(r.amt)}</strong></div><footer><span>Ref ${esc(r.id)}</span>${P==='learner'?'':S.reports[r.id]?`<span class="warn">Problem reported · ${esc(S.reports[r.id])}</span>`:`<button class="tlink" data-act="report" data-id="${r.id}" data-g="pay-report">Report a problem</button>`}</footer></article>`).join('')}</div>`};
App.acts.report=a=>{const id=a.dataset.id;modal(`${dlgHead('Report a problem',`Receipt ${id}`)}<form class="form" id="rpf"><label class="f">What happened?<select class="in" id="rpw"><option>Money left my account but this says failed</option><option>I was charged twice</option><option>The amount is wrong</option><option>I didn't make this payment</option><option>Something else</option></select></label><label class="f">Bank statement or proof of payment<input class="in" type="file" id="rpp" accept=".pdf,image/*" required></label><label class="f">Details <small>Optional</small><textarea class="in" rows="3"></textarea></label><button class="btn pri" type="submit">Send report</button></form>`);
$('#rpf').addEventListener('submit',e=>{e.preventDefault();const ref='RP-'+Math.random().toString(16).slice(2,6).toUpperCase();S.reports[id]=ref+' · finance office replies within 2 working days';save();closeLayer(true);toast('Report sent to the finance office');App.render()})};

const kid=()=>KIDS.find(k=>k.id===S.kid);
const kidSubj=k=>k.data.courses.map(c=>[c.name,Math.round(sem(c,k.data).mark)]);
const kidHw=k=>k.data.tasks.filter(t=>['open','late'].includes(aState(t)));
const missing=k=>kidHw(k).filter(t=>aState(t)==='late').length;
const kidAvg=k=>Math.round(kidSubj(k).reduce((a,x)=>a+x[1],0)/k.data.courses.length);
const useKid=id=>{S.kid=id;D=kid().data;if(P==='parent')store.set('kid',id);guideUp()};
const face=(k,w)=>`<img src="${S.photos[k.id]||PIC(IMG[k.id].id,w)}" alt="">`;
const of=t=>P==='parent'?`${esc(kid().name)}’s ${t.toLowerCase()}`:t;
const rankHtml=k=>`<div class="rank" data-g="kid-rank"><span><b>${k.rank.cls[0]}</b> of ${k.rank.cls[1]} in class</span><span><b>${k.rank.gr[0]}</b> of ${k.rank.gr[1]} in grade</span></div>`;
App.acts.pick=a=>{useKid(a.dataset.v);App.go('home')};
App.acts.see=a=>{if(a.dataset.v)useKid(a.dataset.v);closeLayer(true)};
const msgBtn=id=>`<a class="btn sm" href="#messages-${id}" data-g="msg-${id}">${ic('msg','sm')} Message</a>`;
const kidCard=(k,act)=>{const m=missing(k),tr=track(kidAvg(k));return `<button class="kid ${k.id===S.kid?'on':''}" aria-pressed="${k.id===S.kid}" data-act="${act}" data-v="${k.id}" data-g="kid-${k.id}"><span class="kav">${face(k,160)}${k.rank.star?starB:''}</span><span class="grow"><span class="t">${esc(k.name)}</span><span class="s">${esc(k.grade)}</span><span class="kpills"><span class="pill ${tr.cls}">${kidAvg(k)}% · ${tr.txt}</span>${m?`<span class="pill bad">${m} overdue</span>`:''}</span></span>${ic('right','sm')}</button>`};
const frow=(h,i,t,sub,end,g)=>`<a class="row" href="#${h}" data-g="${g}"><span class="tile">${ic(i)}</span><span class="grow"><span class="t">${t}</span>${sub?`<span class="s">${sub}</span>`:''}</span>${end}${ic('right','sm')}</a>`;
R.family=()=>{App.title='Family';
if(P==='learner'){const f=FORMS.filter(x=>x.kids&&x.kids.includes(S.kid));
return `<div class="head"><div><h1>Family</h1></div></div>
<section class="home-sec"><div class="sh"><h2>Linked parents</h2></div><div class="list" data-g="fam-parents">${EMERG0.slice(0,2).map(r=>`<div class="row"><span class="av">${r[0].split(' ').map(w=>w[0]).join('')}</span><span class="grow"><span class="t">${r[0]}</span><span class="s">${r[1]}</span></span><span class="pill ok">Linked</span></div>`).join('')}</div></section>
<section class="home-sec"><div class="sh"><h2>Forms</h2></div><div class="list">${f.map(x=>`<div class="row"><span class="tile">${ic(x.icon)}</span><span class="grow"><span class="t">${esc(x.t)}</span><span class="s">Closes ${x.close}</span></span>${S.forms[x.id]?'<span class="pill ok">Done</span>':'<span class="pill gold">With parents</span>'}</div>`).join('')}</div></section>
<section class="home-sec"><div class="list">${frow('attendance','check','Attendance',kid().att[0]+'% this term','','fam-att')}</div></section>`}
const o=openForms().length;
return phead('family','mates1','The Dlamini family','Ridgeview High','')+`<div class="kids" data-g="prof-ranks">${KIDS.map(k=>kidCard(k,'pick')).join('')}</div>
<div class="list">${frow('forms','form','Forms',o?o+' to fill in':'All done','','fam-forms')}${frow('messages','msg','Messages','','','fam-msg')}${frow('attendance','check','Attendance',KIDS.map(k=>`${esc(k.name)} ${k.att[0]}%`).join(' · '),'','fam-att')}<button class="row" data-act="absent" data-g="btn-absent"><span class="tile">${ic('alert')}</span><span class="grow t">Report an absence</span>${ic('right','sm')}</button>${frow('support','book','Extra lessons','','','fam-support')}</div>`};
R.attendance=()=>{App.title='Attendance';const k=kid();const days=Array.from({length:30},(_,i)=>i);return `<div class="crumbs"><a href="#family">Family</a>${ic('right','sm')}<span>Attendance</span></div><div class="head"><div><h1>${of('Attendance')}</h1><p>Term 4 · ${k.att[0]}% present</p></div></div><section class="card"><div style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px">${days.map(i=>{const ab=k.id==='lerato'?i===14:[6,15,21,26].includes(i);return `<div title="School day ${i+1}" style="aspect-ratio:1;border-radius:8px;background:${ab?'var(--red-soft)':'var(--em-soft)'};display:grid;place-items:center;font-size:13px;color:${ab?'var(--red)':'var(--em-text)'}">${i+1}</div>`}).join('')}</div><p class="small muted" style="margin-top:12px">${esc(k.att[2])}${k.late?` · Late ${k.late} times`:''}</p>${P==='parent'?`<div class="btnrow" style="margin-top:14px"><button class="btn pri" data-act="absent">Report an absence</button></div>`:''}</section>`};
App.acts.absent=()=>{const k=kid();modal(`${dlgHead('Report an absence')}<form class="form" id="abf"><label class="f">Child<select class="in">${KIDS.map(x=>`<option ${x===k?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label><label class="f">Day<input class="in" type="date" value="2026-11-02" required></label><label class="f">Reason<select class="in"><option>Sick</option><option>Doctor or dentist</option><option>Family matter</option><option>Other</option></select></label><label class="f">Note or doctor's letter <small>Optional</small><input class="in" type="file"></label><button class="btn pri" type="submit">Send to class teacher</button></form>`);$('#abf').addEventListener('submit',e=>{e.preventDefault();closeLayer(true);toast('Sent to the class teacher')})};
R.messages=id=>msgPage(id);

const radio=(n,v,l,c)=>`<label class="check"><input type="radio" name="${n}" value="${esc(v)}" ${c?'checked':''}> ${esc(l)}</label>`;
const tick=(n,l,c,req)=>`<label class="check"><input type="checkbox" name="${n}" value="${esc(l)}" ${c?'checked':''} ${req?'required':''}> ${esc(l)}</label>`;
const fset=(legend,html)=>`<fieldset style="border:0;padding:0;display:grid;gap:10px"><legend style="font-weight:600;margin-bottom:8px">${legend}</legend>${html}</fieldset>`;
const hr='<hr style="border:0;border-top:1px solid var(--line);margin:8px 0">';
const val=n=>$(`#formf input[name="${n}"]:checked`)?.value;
const vals=n=>$$(`#formf input[name="${n}"]:checked`).map(x=>x.value);
const SPORT={lerato:['Athletics','Swimming','Tennis','Choir','Debating','Chess'],sipho:['Cricket','Athletics','Swimming','Chess','Robotics club']};
const ROUTES=['Route 1 · Witpoort and Die Heuwel','Route 2 · Reyno Ridge and Del Judor','Route 3 · Kwa-Guqa','Not using school transport'];
const ELECT=[['Group A',['Physical Sciences','History','Accounting']],['Group B',['Life Sciences','Geography','Business Studies']],['Group C',['Computer Applications Technology','Visual Arts','Tourism']]];
const POLLQ=[['07:30',58],['07:45',31],['No preference',11]];
const FORMS=[
{id:'reenrol',kids:['lerato','sipho'],t:'Re-enrolment for 2027',from:'Principal',close:'30 Nov',icon:'form',
body:()=>KIDS.map(k=>fset(`${esc(k.name)} · ${esc(k.grade.split(' · ')[0])} → ${k.id==='lerato'?'Grade 12':'Grade 10'}`,radio('re-'+k.id,'returning','Returning in 2027',1)+radio('re-'+k.id,'leaving','Leaving at the end of 2026'))).join(hr)+tick('ok','Our contact details and address are still correct',0,1),
get:()=>KIDS.map(k=>k.name+': '+val('re-'+k.id)).join(' · ')},
{id:'camp',t:'Grade 9 camp · Sipho',from:'Mr Mokoena · Grade 9 head',close:'13 Nov',icon:'bus',pay:1450,
body:()=>`<div class="list"><div class="row">${ic('mappin')}<span class="grow"><span class="t">Magaliesberg, 29–31 Jan 2027</span><span class="s">Bus leaves school at 07:00 on Friday</span></span></div><div class="row">${ic('wallet')}<span class="grow"><span class="t">${money(1450)}</span><span class="s">Bus, meals, activities and 2 nights' stay</span></span></div></div>`+fset('May Sipho go?',radio('go','yes','Yes, Sipho may go',1)+radio('go','no','No'))+`<label class="f">Anything the teachers should know <small>Optional</small><textarea class="in" name="note" rows="2"></textarea></label>`+tick('ind','I have read the indemnity and the camp rules',0,1),
get:()=>val('go')==='yes'?'Sipho is going':'Sipho is not going',payIf:()=>val('go')==='yes'},
{id:'subjects',t:'Grade 10 subject choices · Sipho',from:'Mrs Botha · Grade 9 head',close:'20 Nov',icon:'book',
body:()=>`<p class="small muted">English HL, Afrikaans FAL and Life Orientation are compulsory.</p>`+fset('Maths',radio('maths','Mathematics','Mathematics',1)+radio('maths','Mathematical Literacy','Mathematical Literacy'))+ELECT.map(([g,l],i)=>fset(g,l.map((x,j)=>radio('el'+i,x,x,!j)).join(''))).join(''),
get:()=>[val('maths'),...ELECT.map((_,i)=>val('el'+i))].join(', ')},
{id:'sport',kids:['lerato','sipho'],t:'Summer sport and clubs',from:'Sports office',close:'6 Nov',icon:'award',
body:()=>KIDS.map(k=>fset(esc(k.name),`<div class="amts">${SPORT[k.id].map(x=>`<label class="chip ${k.id==='lerato'&&x==='Choir'?'on':''}"><input type="checkbox" class="sr" name="sp-${k.id}" value="${x}" ${k.id==='lerato'&&x==='Choir'?'checked':''}>${x}</label>`).join('')}</div>`)).join(hr),
get:()=>KIDS.map(k=>k.name+': '+(vals('sp-'+k.id).join(', ')||'none')).join(' · ')},
{id:'report',kids:['lerato','sipho'],t:'Term 3 reports',from:'Class teachers',close:'9 Nov',icon:'file',
body:()=>KIDS.map(k=>fset(esc(k.name)+' · '+esc(CLASS[k.id].name),`<button type="button" class="btn sm" data-act="report3" data-k="${k.id}" style="justify-self:start">${ic('eye','sm')} View report</button>`+tick('ack-'+k.id,'I have read '+k.name+'\'s report',0,1))).join(hr)+`<label class="f">Message to the class teachers <small>Optional</small><textarea class="in" name="note" rows="2"></textarea></label>`,
get:()=>'Both reports read'},
{id:'transport',kids:['lerato','sipho'],t:'School transport for 2027',from:'Transport office',close:'30 Nov',icon:'bus',
body:()=>KIDS.map(k=>fset(esc(k.name),`<label class="f">Route<select class="in" name="rt-${k.id}">${ROUTES.map((r,i)=>`<option ${i===0?'selected':''}>${r}</option>`).join('')}</select></label><div class="amts">${['Morning','Afternoon'].map(x=>`<label class="chip on"><input type="checkbox" class="sr" name="tm-${k.id}" value="${x}" checked>${x}</label>`).join('')}</div>`)).join(hr)+`<p class="small muted">${money(1200)} per child per term, paid under Payments.</p>`,
get:()=>KIDS.map(k=>k.name+': '+$(`#formf select[name="rt-${k.id}"]`).value.split(' · ')[0]).join(' · ')},
{id:'poll',t:'School start time in 2027',from:'School governing body',close:'15 Nov',icon:'chart',
body:()=>fset('Should school start at 07:30 or 07:45 next year?',POLLQ.map((q,i)=>radio('vote',q[0],q[0],!i)).join(''))+fset('How useful was parents\' evening?',`<div class="amts">${[1,2,3,4,5].map(v=>`<label class="chip ${v===4?'on':''}"><input type="radio" class="sr" name="rate" value="${v}" ${v===4?'checked':''}>${v}</label>`).join('')}</div>`),
get:()=>'You voted '+val('vote')}];
const openForms=()=>FORMS.filter(f=>!S.forms[f.id]);
R.forms=()=>{App.title='Forms';const o=openForms(),d=FORMS.filter(f=>S.forms[f.id]);
const row=f=>`<a class="row" href="#form-${f.id}" data-g="form-${f.id}"><span class="tile ${S.forms[f.id]?'':'att'}">${ic(f.icon)}</span><span class="grow"><span class="t">${esc(f.t)}</span><span class="s">${esc(f.from)} · ${S.forms[f.id]?'sent '+esc(S.forms[f.id].split(' | ')[1]||''):'closes '+f.close}</span></span>${S.forms[f.id]?'<span class="pill ok">Done</span>':ic('right','sm')}</a>`;
return `<div class="crumbs"><a href="#family">Family</a>${ic('right','sm')}<span>Forms</span></div><div class="head"><div><h1>Forms</h1></div></div>${o.length?`<section class="card" data-g="forms-open"><div class="ch"><h2>To fill in <span class="muted">${o.length}</span></h2></div><div class="list">${o.map(row).join('')}</div></section>`:''}
<section class="card" style="margin-top:20px" data-g="forms-yearly"><div class="ch"><h2>Yearly check</h2></div><div class="list"><a class="row" href="#settings" data-g="form-medical">${ic('heart')}<span class="grow"><span class="t">Medical, allergies and emergency contacts</span><span class="s">Checked 12 Jan 2026</span></span>${ic('right','sm')}</a><a class="row" href="#settings">${ic('shield')}<span class="grow"><span class="t">Who may collect your children</span><span class="s">${S.pick.length} people</span></span>${ic('right','sm')}</a></div></section>
${d.length?`<section class="card" style="margin-top:20px"><div class="ch"><h2>Sent</h2></div><div class="list">${d.map(row).join('')}</div></section>`:''}`};
R.form=id=>{const f=FORMS.find(x=>x.id===id)||FORMS[0];App.title=f.t;App.cur='forms';const done=S.forms[f.id];
return `<div class="crumbs"><a href="#forms">Forms</a>${ic('right','sm')}<span>${esc(f.t)}</span></div><div class="head"><div><h1>${esc(f.t)}</h1><p>${esc(f.from)} · closes ${f.close}</p></div>${done?'<span class="pill ok">Sent</span>':''}</div>
${done?`<section class="card" style="max-width:640px"><div class="notice ok">${ic('check')}<div><b>Thank you. Your answers are with the school.</b><br>${esc(done.split(' | ')[0])}</div></div>${f.id==='poll'?`<h3 style="margin-top:18px">Results so far · 412 parents</h3><div style="display:grid;gap:10px;margin-top:10px">${POLLQ.map(q=>`<div><div class="small" style="display:flex;justify-content:space-between"><span>${q[0]}</span><b class="num">${q[1]}%</b></div><span class="sbar" style="display:block;margin-top:4px"><span><i style="width:${q[1]}%"></i></span></span></div>`).join('')}</div>`:''}</section>`:`<form class="form card" id="formf" data-f="${f.id}" style="max-width:640px">${f.body()}<button class="btn pri" type="submit" data-g="form-submit">${f.pay?'Submit · '+money(f.pay):'Submit'}</button></form>`}`};
App.after.form=()=>{const fm=$('#formf');if(!fm)return;const f=FORMS.find(x=>x.id===fm.dataset.f);
$$('#formf .chip input').forEach(i=>i.addEventListener('change',()=>{if(i.type==='radio')$$(`#formf input[name="${i.name}"]`).forEach(x=>x.closest('.chip').classList.toggle('on',x.checked));else i.closest('.chip').classList.toggle('on',i.checked)}));
fm.addEventListener('submit',e=>{e.preventDefault();const sum=f.get()+' | '+fdate(NOW);const fin=()=>{S.forms[f.id]=sum;save();App.render()};if(f.pay&&f.payIf()){payModal(f.t,f.pay,f.t,fin)}else{fin();toast('Sent to the school')}})};
App.acts.report3=a=>{const k=KIDS.find(x=>x.id===a.dataset.k);modal(`${dlgHead(k.name+' · Term 3 report',CLASS[k.id].name+' · '+CLASS[k.id].teacher)}<div class="tblwrap"><table><tbody>${kidSubj(k).map(s=>`<tr><td>${esc(s[0])}</td><td class="r num"><b>${s[1]}%</b></td></tr>`).join('')}<tr><td>Days absent</td><td class="r num">${k.att[1]}</td></tr></tbody></table></div><p class="quote" style="margin-top:14px">“${k.id==='lerato'?'A hard-working term. Keep the same focus in Physical Sciences.':'Sipho is settling in well. More effort with homework, please.'}”<cite>${esc(CLASS[k.id].teacher)}</cite></p>`)};
const MED0={lerato:[['Allergies','None'],['Conditions','Mild asthma · inhaler in school bag'],['Medical aid','Discovery Health · ••4417'],['Doctor','Dr S. Moodley · 013 555 0142']],sipho:[['Allergies','Peanuts (severe) · EpiPen at the office'],['Conditions','None'],['Medical aid','Discovery Health · ••4417'],['Doctor','Dr S. Moodley · 013 555 0142']]};
const EMERG0=[['Naledi Dlamini','Mother','082 555 0112'],['Themba Dlamini','Father','083 555 0177'],['Grace Dlamini','Grandmother','072 555 0190']];
const PICK0=[['Naledi Dlamini','Mother'],['Themba Dlamini','Father'],['Grace Dlamini','Grandmother'],['Mpho Nkosi','Lift club · Mon to Wed']];
App.acts.medit=a=>{const k=KIDS.find(x=>x.id===a.dataset.k);modal(`${dlgHead('Medical details',k.name)}<form class="form" id="mef">${S.med[k.id].map((r,i)=>`<label class="f">${r[0]}<textarea class="in grow" rows="1" name="m${i}">${esc(r[1])}</textarea></label>`).join('')}<button class="btn pri" type="submit">Save</button></form>`);$('#mef').addEventListener('submit',e=>{e.preventDefault();S.med[k.id]=S.med[k.id].map((r,i)=>[r[0],$(`#mef [name=m${i}]`).value.trim()||'None']);save();closeLayer(true);toast('Saved. The school office sees the change.');App.render()})};
App.acts.pickadd=()=>{modal(`${dlgHead('Add someone who may collect')}<form class="form" id="pkf"><label class="f">Full name<input class="in" id="pkn" required></label><label class="f">Relationship<textarea class="in grow" rows="1" id="pkr" required placeholder="Aunt, neighbour, lift club"></textarea></label><label class="f">ID or passport photo<input class="in" type="file"></label><p class="small muted">Security checks their ID at the gate.</p><button class="btn pri" type="submit">Add</button></form>`);$('#pkf').addEventListener('submit',e=>{e.preventDefault();S.pick.push([$('#pkn').value.trim(),$('#pkr').value.trim()]);save();closeLayer(true);toast('Added to the pick-up list');App.render()})};
App.acts.pickdel=a=>{S.pick.splice(+a.dataset.i,1);save();toast('Removed from the pick-up list');App.render()};
const familyCards=()=>`<section class="card" data-g="set-medical"><div class="ch"><h2>Medical and emergency</h2><span class="xs faint">Checked 12 Jan 2026</span></div>${KIDS.map(k=>`<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:center"><h3>${esc(k.name)}</h3><button class="btn sm" data-act="medit" data-k="${k.id}">${ic('edit','sm')} Edit</button></div><div class="list">${S.med[k.id].map(r=>`<div class="row"><span class="grow s">${r[0]}</span><span class="small" style="text-align:right">${esc(r[1])}</span></div>`).join('')}</div></div>`).join('')}<h3 style="margin-top:16px">Emergency contacts</h3><div class="list">${EMERG0.map(r=>`<div class="row"><span class="grow"><span class="t">${r[0]}</span><span class="s">${r[1]}</span></span><span class="small num">${r[2]}</span></div>`).join('')}</div></section>
<section class="card" data-g="set-pickup"><div class="ch"><h2>Pick-up list</h2><button class="btn sm" data-act="pickadd">${ic('plus','sm')} Add</button></div><div class="list">${S.pick.map((r,i)=>`<div class="row"><span class="av">${esc(r[0].split(' ').map(w=>w[0]).join('').slice(0,2))}</span><span class="grow"><span class="t">${esc(r[0])}</span><span class="s">${esc(r[1])}</span></span>${i?`<button class="btn sm ghost" data-act="pickdel" data-i="${i}">Remove</button>`:''}</div>`).join('')}</div></section>`;
R.settings=()=>{if(P==='learner')return learnerSettings();App.title='Settings';return `<div class="crumbs"><a href="#family">Family</a>${ic('right','sm')}<span>Settings</span></div><div class="head"><div><h1>Settings</h1></div></div>
<div class="grid g2">${pinCard()}${familyCards()}<section class="card"><h2>Account</h2><div class="list" style="margin-top:8px">${[['Name','Parents'],['Cellphone','08••••••12'],['Email','na••••@gmail.com']].map(r=>`<div class="row"><span class="grow s">${r[0]}</span><span class="small">${r[1]}</span></div>`).join('')}</div></section>
<section class="card"><h2>Family</h2><div class="list" style="margin-top:8px"><a class="row" href="#summary" data-g="set-summary">${ic('mega')}<span class="grow">Weekly summary</span>${ic('right','sm')}</a><a class="row" href="#consent" data-g="set-consent">${ic('shield')}<span class="grow">Consent and privacy</span>${ic('right','sm')}</a><button class="row" data-act="persona">${ic('users')}<span class="grow">Switch profile</span>${ic('right','sm')}</button></div></section></div>`};
R.summary=()=>{App.title='Weekly summary';App.cur='family';return `<div class="crumbs"><a href="#settings">Settings</a>${ic('right','sm')}<span>Weekly summary</span></div><div class="head"><div><h1>Weekly summary</h1></div></div><div class="grid g2"><section class="card"><h2>Send it by</h2>${[['WhatsApp',true],['Email',true],['SMS',false]].map(r=>`<div class="setrow"><span class="grow">${r[0]}</span><input type="checkbox" class="sw" ${r[1]?'checked':''} aria-label="${r[0]}" data-chg="toastchg"></div>`).join('')}<label class="f" style="margin-top:12px">Day and time<select class="in"><option>Sunday 17:00</option><option>Friday 15:00</option><option>Monday 06:30</option></select></label><label class="check" style="margin-top:14px"><input type="checkbox" checked> Tell me straight away about missing work</label></section><section class="card flat"><h2>Preview</h2>${KIDS.map(k=>`<div class="wa"><p><b>Ridgeview High · ${esc(k.name)}</b></p><p>${kidHw(k).length} homework tasks, ${missing(k)} overdue. Attendance ${k.att[0]}%.</p><time>17:00</time></div>`).join('')}</section></div>`};
App.acts.toastchg=a=>toast(a.checked?'Turned on':'Turned off');
R.consent=()=>{App.title='Consent and privacy';App.cur='family';const rows=[['Lerato · learning platform account','Required',true,true],['Sipho · learning platform account','Required',true,true],['Photos in the school gallery and newsletter','Optional',true,false],['WhatsApp messages about my children','Optional',true,false],['Study helper AI for Lerato','Optional',true,false]];
return `<div class="crumbs"><a href="#settings">Settings</a>${ic('right','sm')}<span>Consent</span></div><div class="head"><div><h1>Consent and privacy</h1></div></div><section class="card" data-g="consent-list">${rows.map(r=>`<div class="setrow"><div class="grow"><p style="font-weight:500">${r[0]}</p><p class="muted small">${r[1]}</p></div><input type="checkbox" class="sw" ${r[2]?'checked':''} ${r[3]?'disabled':''} aria-label="${r[0]}" data-chg="toastchg"></div>`).join('')}</section><section class="card" style="margin-top:20px"><h2>Change log</h2><div class="list" style="margin-top:8px">${[['Consent given for Lerato\'s and Sipho\'s accounts','12 Jan 2026 · 19:42'],['WhatsApp messages turned on','12 Jan 2026 · 19:44'],['Gallery photos turned on','3 Mar 2026 · 07:15']].map(r=>`<div class="row"><span class="grow small">${r[0]}</span><span class="xs faint nowrap">${r[1]}</span></div>`).join('')}</div><div class="btnrow" style="margin-top:14px"><button class="btn sm" data-act="toast" data-m="Request sent">${ic('download','sm')} Request my family's data</button></div></section>`};

const step=(g,name,say,html)=>({g,name,say,html});
const navPay=()=>P==='parent'?step('nav-payments','Payments','Open Payments'):step('nav-payments','Orders','Open Orders');
const dests=()=>{const cc=id=>cname(C(id));return [
{id:'mark',title:'Your assignment and test marks',phrases:['assignment mark','test mark','my marks','my results','results','how did i do','grade','grades','score','punte','marks for','mark for class test','what did i get'],needs:'course',defaultCtx:()=>latest().c,note:c=>{const l=D.tasks.filter(t=>t.c===c&&t.mark!=null).sort((a,b)=>b.rel-a.rel)[0];return l?`Newest ${cc(c)} mark: ${l.name}, ${l.mark}%`:''},steps:c=>{const l=D.tasks.filter(t=>t.c===c&&t.mark!=null).sort((a,b)=>b.rel-a.rel)[0];return[step('nav-grades','Grades','Open Grades'),step('grades-course-'+c,cc(c),'Open '+cc(c)),step('grade-row-'+l.id,l.name,'',`${esc(l.name)}: <b>${l.mark}%</b>`)]}},
{id:'due',title:'Work that is due',phrases:['due','deadline','deadlines','homework','what do i have to do','to do','assignments due','upcoming work','my work'],steps:()=>[step('nav-calendar','Calendar','Tap Calendar'),step('cal-assess','Assessments','Tap Assessments'),step('assess-list','Assessments','','Everything <b>due</b>, soonest first. Tap one to open it')]},
{id:'ext',title:'Ask for an extension on overdue work',phrases:['extension','more time','late submission','submit late','missed deadline','overdue','i was sick'],steps:()=>{const o=D.tasks.find(t=>t.status==='overdue');return[step('course-'+o.c,cc(o.c),'Open '+cc(o.c)),step('ctab-work','Assessments','Tap Assessments'),step('task-'+o.id,o.name,'Open '+o.name),step('btn-extension','Ask for an extension','','Tap here to <b>ask for more time</b>')]}},
{id:'submit',title:'Submit an assignment',phrases:['submit assignment','upload assignment','hand in','upload file','submit my work','where do i submit'],steps:()=>{const t=open().find(x=>x.type==='assignment'&&aState(x)==='open')||open()[0];return[step('course-'+t.c,cc(t.c),'Open '+cc(t.c)),step('ctab-work','Assessments','Tap Assessments'),step('task-'+t.id,t.name,'Open '+t.name),step('btn-upload','Submit','','Choose your file, then <b>Submit</b>')]}},
{id:'quiz',title:'Write a quiz that is open',phrases:['quiz','online test','write test','start quiz','active quiz'],steps:()=>{const t=open().find(x=>x.type==='quiz'&&aState(x)==='open')||D.tasks.find(x=>x.type==='quiz');return[step('course-'+t.c,cc(t.c),'Open '+cc(t.c)),step('ctab-work','Assessments','Tap Assessments'),step('task-'+t.id,t.name,'Open '+t.name),step('btn-quiz','Start quiz','','<b>Start quiz</b> when you\'re ready')]}},
{id:'upcoming',title:'When the next assessment opens',phrases:['when does it open','opens','next quiz','upcoming quiz','coming up','scheduled','not open yet','scheduled assessments'],steps:()=>[step('nav-calendar','Calendar','Open Calendar'),step('cal-assess','Assessments','Tap Assessments'),step('assess-list','Assessments','','Every <b>test, quiz and exam</b>, by date')]},
{id:'continue',title:'Carry on with your subject work',phrases:['study material','notes','lecture notes','content','continue','where did i stop','unit','topic','slides','video lecture'],needs:'course',defaultCtx:()=>D.courses[0].id,steps:c=>[step('course-'+c,cc(c),'Open '+cc(c)),step('unit-next','Continue','','<b>Continue</b> where you stopped')]},
{id:'entry',title:'Whether you\'re on track',phrases:['exam entry','dp','duly performed','can i write the exam','admission','am i passing','passing','on track','qualify for exam'],needs:'course',defaultCtx:()=>(D.courses.find(c=>track(sem(c).mark).cls==='bad')||D.courses[0]).id,steps:c=>[step('nav-grades','Grades','Open Grades'),step('grades-course-'+c,cc(c),'Open '+cc(c)),step('exam-entry-'+c,'Status','',`<b>${track(sem(C(c)).mark).txt}</b>`)]},
{id:'need',title:'Work out your final mark',phrases:['what mark do i need','what do i need','calculator','how much do i need','need to pass','final mark'],needs:'course',defaultCtx:()=>D.courses[1].id,steps:c=>[step('nav-grades','Grades','Open Grades'),step('grades-course-'+c,cc(c),'Open '+cc(c)),step('calc','Exam calculator','','Drag the slider to <b>try exam marks</b>')]},
{id:'exams',title:'Your exam timetable, venue and seat',phrases:['exam timetable','exam venue','exam date','when is my exam','where is my exam','seat number','exam hall','exams'],steps:()=>[step('nav-calendar','Calendar','Open Calendar'),step('cal-assess','Assessments','Tap Assessments'),step('assess-list','Assessments','','Your <b>days, venues and seats</b>')]},
{id:'events',title:'School events',phrases:['events','event','sports day','prize giving','prizegiving','concert','careers fair','function','open day','when is','school trip','camp'],steps:()=>[step('nav-calendar','Calendar','Open Calendar'),step('cal-list','Next 30 days','','Everything in the <b>next 30 days</b>')]},
{id:'class',title:'Daily timetable and rooms',phrases:['timetable','class venue','where is my class','lecture venue','which room','classes today','schedule'],steps:()=>[step('home-week','Daily timetable','','The <b>classes and rooms</b> for each day')]},
{id:'bell',title:'Your notifications',phrases:['notifications','new notifications','what is new','alerts','bell'],steps:()=>[step('bell','Notifications','','Tap the <b>bell</b>')]},
{id:'fees',title:'School fees',phrases:['fees','school fees','owe','balance','pay fees','statement'],steps:()=>[navPay(),step('pay-fees','School fees','','What is <b>owed</b>. Tap it to settle')]},
{id:'payevents',title:'Trips, clubs and events',phrases:['pay for trip','pay for event','civvies','civvies day','club fees','sport fees','pay for sport','tour'],steps:()=>[navPay(),step('pay-events','Events','','Tap <b>Events</b> to see them all')]},
{id:'fines',title:'Fines',phrases:['fine','fines','library fine','penalty'],steps:()=>[navPay(),step('pay-school','Transport and fines','','Fines are under <b>Transport and fines</b>')]},
{id:'donate',title:'Donate to the school',phrases:['donate','donation','give'],steps:()=>[navPay(),step('pay-donate','Donations','','Tap <b>Donate</b>')]},
{id:'pack',title:'Buy the full stationery list',phrases:['stationery list','back to school','full list','school supplies'],steps:()=>[navPay(),step('pack-'+S.kid,'Stationery list','','Tap to see <b>every item</b>')]},
{id:'shop',title:'Pre-order from the cafe',phrases:['cafe','canteen','tuck shop','food','pre-order','order lunch'],steps:()=>[navPay(),step('shop-cafe','Cafe','','Tap <b>Cafe</b>, pick your food, then '+(P==='parent'?'Checkout':'Send to parents'))]},
{id:'uniform',title:'Buy uniform',phrases:['shop','buy','uniform','blazer','school shirt','jersey','trousers'],steps:()=>[navPay(),step('shop-uniform','Uniform','','Tap <b>Uniform</b>')]},
{id:'merch',title:'Buy school merch',phrases:['merch','hoodie','cap','beanie','scarf','pin','pins','tag','mug','bottle','keyring','accessories'],steps:()=>[navPay(),step('shop-gear','Merch','','Tap <b>Merch</b>')]},
{id:'honours',title:'Prefect and colours uniform',phrases:['prefect','prefect blazer','prefect badge','colours blazer','academic colours','honours','badge','badges'],steps:()=>[navPay(),step('shop-honours','Honours','','Tap <b>Honours</b>')]},
{id:'pay',title:'Your receipts',phrases:['payments','receipt','receipts','paid','payment history','payment failed','charged twice','refund','report payment'],steps:()=>[navPay(),step('shop-history','Receipts','','Every <b>receipt</b>')]},
{id:'extra',title:'Book an extra class',phrases:['extra lessons','extra class','book a class','help with maths'],steps:()=>[step('nav-support','Support','Open Support'),step('support-extra','Extra lessons','','Tap <b>Book a class</b>')]},
{id:'wa',title:'WhatsApp notifications',phrases:['whatsapp','sms','stop emails','too many notifications','email notifications'],steps:()=>[step('nav-profile','Profile','Open Profile'),step('prof-settings','Settings','Tap Settings'),step('set-whatsapp','WhatsApp','','Switch <b>WhatsApp</b> on or off')]},
{id:'low',title:'Save data (low-data mode)',phrases:['data','save data','low data','data costs','offline','slow internet','zero rated'],steps:()=>[step('nav-profile','Profile','Open Profile'),step('prof-settings','Settings','Tap Settings'),step('set-lowdata','Low-data mode','','Switch on <b>Low-data mode</b>')]},
{id:'details',title:'Your personal details',phrases:['personal details','id number','student number','change address','my details','cellphone number','settings'],steps:()=>[step('nav-profile','Profile','Open Profile'),step('prof-settings','Settings','Tap Settings'),step('prof-details','My details','','Your <b>details</b>. Tap Show to see hidden ones')]},
{id:'export',title:'Download your data (POPIA)',phrases:['download my data','popia','delete my data','privacy','my information'],steps:()=>[step('nav-profile','Profile','Open Profile'),step('prof-settings','Settings','Tap Settings'),step('set-export','Download my data','','Tap <b>Download my data</b>')]},
{id:'downloads',title:'Your downloaded documents',phrases:['downloads','downloaded','saved documents','saved notes','my files'],steps:()=>[step('me','Your account','Tap your initials'),step('me-downloads','Downloads','','Everything you <b>saved</b>')]},
{id:'photos',title:'Your photos and awards',phrases:['photos','pictures','gallery','moments','awards','certificates','profile','graduation'],steps:()=>[step('nav-profile','Profile','Open Profile'),step('prof-moments','Gallery','','Your <b>photos</b>, by category')]},
{id:'teacher',title:'About your teacher',phrases:['teacher','my teacher','who is my teacher','about my teacher','teacher profile','extra help times'],needs:'course',defaultCtx:()=>D.courses[0].id,steps:c=>[step('course-'+c,cc(c),'Open '+cc(c)),step('ctab-people','People','Tap People'),step('teacher-card','Teacher','','Your <b>teacher</b>')]},
{id:'snotices',title:'Notices from your teacher',phrases:['subject notices','teacher notices','class notices'],needs:'course',defaultCtx:()=>D.courses[0].id,steps:c=>[step('course-'+c,cc(c),'Open '+cc(c)),step('ctab-notices','Notices','Tap Notices'),step('subject-notices','Notices','','<b>Soonest</b> first')]},
{id:'notices',title:'School announcements',phrases:['announcements','announcement','notices','news','updates from school'],steps:()=>[step('all-notices','All announcements','Tap All announcements'),{g:'page-top',name:'Announcements',say:'',html:'Every <b>announcement</b>'}]}]};
const fam=(g,name,html)=>[step('nav-family','Family','Open Family'),step(g,name,'',html)];
const famForm=(id,name,html)=>[step('nav-family','Family','Open Family'),step('fam-forms','Forms','Tap Forms'),step('form-'+id,name,'',html)];
const famSet=(g,name,html)=>[step('nav-family','Family','Open Family'),step('prof-settings','Settings','Tap Settings'),step(g,name,'',html)];
const attend=()=>({id:'att',title:'Attendance history',phrases:['attendance','days absent','late coming','was my child at school'],steps:()=>fam('fam-att','Attendance','Every <b>school day</b> this term')});
const NOTL=['fees','payevents','fines','donate'];
const destsLearner=()=>[...dests().filter(d=>!NOTL.includes(d.id)&&(d.id!=='quiz'||open().some(t=>t.type==='quiz'))),{id:'asks',title:'Your orders',phrases:['my orders','my request','ask parent','cafe code','pay'],steps:()=>[navPay(),step('my-orders','Orders','','Your <b>orders</b> and cafe codes')]},attend(),{id:'family',title:'Your linked parents',phrases:['parents','family','my parents','linked'],steps:()=>fam('fam-parents','Linked parents','The <b>parents</b> linked to you')}];
const NOTP=['ext','submit','quiz','continue','wa','low','details','export','extra'];
const destsParent=()=>[...dests().filter(d=>!NOTP.includes(d.id)).map(d=>({...d,title:d.title.replace(/^Your (?!receipts|notifications)/,kid().name+'\'s ').replace('Work out your','Work out the')})),attend(),
{id:'switch',title:'Switch between your children',phrases:['other child','switch child','change child','sipho','lerato','second child'],steps:()=>[step('nav-family','Family','Open Family'),step('prof-ranks','Children','','Tap a <b>child</b> to switch')]},
{id:'rank',title:'Rank in class and grade',phrases:['rank','position','top of class','how is my child doing','progress'],steps:()=>[step('nav-grades','Grades','Open Grades'),step('kid-rank','Rank','','<b>Rank</b> in class and grade')]},
{id:'msg',title:'Message a teacher',phrases:['message teacher','contact teacher','talk to teacher','email teacher','message','chat'],steps:()=>[step('top-msg','Messages','','Tap <b>Messages</b>')]},
{id:'classlist',title:'Class list',phrases:['class list','classmates','who is in','class teacher'],steps:()=>[step('course-'+D.courses[0].id,cname(D.courses[0]),'Open '+cname(D.courses[0])),step('ctab-people','People','Tap People'),step('class-mates','Class','','The <b>class list</b>')]},
{id:'transport',title:'School transport',phrases:['transport','bus','school bus','lift'],steps:()=>[navPay(),step('pay-school','Transport and fines','','Tap here, then <b>Transport</b>')]},
{id:'extra',title:'Book an extra class',phrases:['extra lessons','extra class','book a class','help with maths'],steps:()=>fam('fam-support','Extra lessons','Book <b>extra lessons</b> here')},
{id:'pins',title:'PINs and who can sign in',phrases:['pin','change pin','forgot pin','password','sign in','login','childs pin'],steps:()=>famSet('set-pins','PINs and sign-in','Change a <b>PIN</b> or switch sign-in on and off')},
{id:'forms',title:'Forms from the school',phrases:['form','forms','re-enrol','reenrol','re enrol','enrol','next year','registration','permission','consent form','indemnity'],steps:()=>fam('fam-forms','Forms','Every <b>form</b> waiting for you')},
{id:'camp',title:'Grade 9 camp consent and payment',phrases:['camp','trip','excursion','outing','tour'],steps:()=>famForm('camp','Grade 9 camp','Give <b>consent</b> and pay')},
{id:'subjects',title:'Grade 10 subject choices',phrases:['subject choice','subject choices','choose subjects','grade 10 subjects','electives'],steps:()=>famForm('subjects','Subject choices','Pick Sipho\'s <b>Grade 10 subjects</b>')},
{id:'sport',title:'Sign up for sport and clubs',phrases:['sport','sports','club','clubs','cricket','athletics','swimming','sign up','extramural'],steps:()=>famForm('sport','Sport and clubs','Pick <b>sports and clubs</b>')},
{id:'report',title:'Read and sign the report',phrases:['report card','report cards','reports','sign report','acknowledge'],steps:()=>famForm('report','Term 3 reports','<b>Read</b> and acknowledge')},
{id:'tform',title:'School transport routes for 2027',phrases:['transport route','bus route','pick up point','transport next year'],steps:()=>famForm('transport','School transport','Choose a <b>route</b>')},
{id:'poll',title:'Vote in a school poll',phrases:['poll','vote','survey','questionnaire','feedback'],steps:()=>famForm('poll','Poll','Cast your <b>vote</b>')},
{id:'absent',title:'Report an absence',phrases:['absent','absence','sick','not at school','sick note','report absence'],steps:()=>fam('btn-absent','Report an absence','Tap <b>Report an absence</b>')},
{id:'medical',title:'Medical details and emergency contacts',phrases:['medical','allergy','allergies','medical aid','emergency contact','asthma','epipen','chronic'],steps:()=>famSet('set-medical','Medical and emergency','Tap <b>Edit</b> to change')},
{id:'pickup',title:'Who may collect your children',phrases:['pick up','pickup','collect','fetch my child','who can fetch','authorised','authorized'],steps:()=>famSet('set-pickup','Pick-up list','<b>Add</b> or remove people')},
{id:'sum',title:'Weekly WhatsApp summary',phrases:['weekly summary','whatsapp','summary','updates'],steps:()=>famSet('set-summary','Weekly summary','Tap <b>Weekly summary</b>')},
{id:'consent',title:'Consent and privacy (POPIA)',phrases:['consent','privacy','popia','permission','data'],steps:()=>famSet('set-consent','Consent','Tap <b>Consent and privacy</b>')}];
function guideUp(){const ctx=D.courses.map(c=>({id:c.id,short:cname(c),names:[c.name,cname(c)].concat(c.name==='Mathematics'?['maths','math']:c.id==='phy'?['science','physics','physical science']:c.id==='n9'?['science']:[])}));
if(P==='parent')Guide.setup(destsParent(),ctx,['How do I message the maths teacher?','What did my child get for maths?','How much do we owe in school fees?','How do I switch to my other child?','How do I report that my child is sick?']);
else Guide.setup(destsLearner(),ctx,['Where can I find my maths test mark?','When does the maths quiz open?','How do I pre-order from the cafe?','When is prize-giving?','I missed a deadline. Can I get more time?'])}

App.acts.notifs=()=>{S.read=true;save();App.chrome();let L;
if(P==='parent')L=[...asks('waiting').map(x=>['bag',`From ${nameOf(x.kid)}`,`${x.what} · ${money(x.amt)}`,'payments']),['form',openForms().length+' forms to fill in','Re-enrolment, camp, subject choices and more','forms'],['alert','Sipho: Food chains poster is overdue','Natural Sciences · last chance Thu 07:30','task-n9-po','sipho'],['wallet','School fees: '+money(Math.max(0,FAMILY.fees.owe-S.feesPaid))+' owing','Due 30 Nov','payments'],['chart','Lerato: new mark in Afrikaans FAL, 62%','Fri','grades-afr','lerato'],['cal','Prize-giving evening','Fri 27 Nov · 18:00','calendar']];
else{L=payLog().filter(r=>r.when.startsWith('Today')).map(r=>['bag','Paid: '+r.what,r.code?`Cafe code ${r.code} · ${SLOTS[r.slot]}`:r.when,'payments']);const q=open().find(t=>t.type==='quiz'&&aState(t)==='open');if(q)L.push(['quiz',`${shortName(q)} is open`,`${cname(C(q.c))} · closes ${whenS(q.due)}`,'task-'+q.id]);open().filter(t=>aState(t)==='late').forEach(t=>L.push(['alert',`${shortName(t)} is overdue`,`Late submission closes ${whenS(t.late)}`,'task-'+t.id]));const l=latest();if(l)L.push(['chart',`New mark: ${l.name}, ${l.mark}%`,cname(C(l.c))+' · '+due(l.rel),'grades-'+l.c]);const u=D.tasks.filter(t=>aState(t)==='up').sort((a,b)=>a.opens-b.opens)[0];if(u)L.push(['clock',`${shortName(u)} opens ${fday(u.opens)}`,cname(C(u.c)),'task-'+u.id]);L.push(['mega',NOTICES()[0].t,stamp(NOTICES()[0].when),'notices'])}
drawer(`<div class="dh"><h2>Notifications</h2><button class="iconbtn" data-act="close" aria-label="Close">${ic('x')}</button></div><div class="db"><div class="list">${L.map(n=>`<a class="row" href="#${n[3]}" data-act="see" data-v="${n[4]||''}"><span class="tile">${ic(n[0])}</span><span class="grow"><span class="t">${esc(n[1])}</span><span class="s">${esc(n[2])}</span></span></a>`).join('')}</div></div>`)};
App.acts.me=()=>{const p=P==='parent'?{n:'Parents',s:'The Dlamini family'}:{n:D.person.first+' '+D.person.last,s:D.person.inst};modal(`${dlgHead(p.n,p.s)}<div class="list">${P==='parent'?`<a class="row" href="#family">${ic('users')}<span class="grow">Family</span>${ic('right','sm')}</a>`:`<a class="row" href="#profile">${ic('user')}<span class="grow">Profile</span>${ic('right','sm')}</a>`}<a class="row" href="#downloads" data-g="me-downloads">${ic('download')}<span class="grow">Downloads</span>${ic('right','sm')}</a><a class="row" href="#settings">${ic('gear')}<span class="grow">Settings</span>${ic('right','sm')}</a><button class="row" data-act="persona">${ic('users')}<span class="grow">Switch profile</span>${ic('right','sm')}</button><button class="row" data-act="signout">${ic('lock')}<span class="grow">Sign out</span>${ic('right','sm')}</button></div>`)};

const PARENT={id:'parent',name:'Parents',email:'naledi.dlamini@gmail.com',hint:'na••••@gmail.com'};
const who=()=>P==='parent'?'parent':S.kid;
const nameOf=id=>id==='parent'?PARENT.name:KIDS.find(k=>k.id===id).name;
const canSign=k=>S.signin[k.id]!==false;
const pinOk=(id,v)=>v===S.pins[id]||v===S.pins.parent;
const avatar=id=>id==='parent'?`<span class="pfa">${ic('users')}</span>`:`<span class="pfa">${face(KIDS.find(k=>k.id===id),240)}</span>`;
function enterAs(id){P=id==='parent'?'parent':'learner';if(P==='learner')S.kid=id;S.reveal=false;S.ctab={};S.last=id;store.set('who',id);sessionStorage.setItem('lantern.in',id);Guide.stop();closeLayer(true);boot();$('#gate').remove();document.body.style.overflow='';if(location.hash.slice(1)==='home')App.render();else location.hash='home'}
function gate(){let g=$('#gate');if(!g){g=document.createElement('div');g.id='gate';g.className='gate';document.body.append(g)}document.body.style.overflow='hidden';sessionStorage.removeItem('lantern.in');
const card=html=>{g.onkeydown=null;g.innerHTML=`<div class="gbox"><div class="mark">${ic('logo')}</div>${html}</div>`};
const email=()=>{card(`<h1>Ridgeview High</h1><form class="form" id="g1"><input class="in" type="email" id="gmail" value="${PARENT.email}" aria-label="Email" autocomplete="email" required><button class="btn pri" type="submit">Continue</button></form>`);$('#g1').addEventListener('submit',e=>{e.preventDefault();const m=$('#gmail').value.trim().toLowerCase(),k=KIDS.find(x=>x.data.person.email===m);if(k&&!canSign(k)){toast('Ask a parent to switch on your sign-in','alert');return}code(k?k.id:'all')})};
const code=home=>{card(`<h1>Enter the code</h1><p class="muted">Sent to ${home==='all'?PARENT.hint:'your parent'}</p><form class="form" id="g3"><input class="in num gcode" id="gcode" inputmode="numeric" maxlength="6" placeholder="Any 6 digits" aria-label="6-digit code" autocomplete="one-time-code"></form><button class="btn ghost" id="gback">Back</button>`);$('#gback').onclick=email;$('#g3').onsubmit=e=>e.preventDefault();$('#gcode').focus();$('#gcode').oninput=e=>{if(/^\d{6}$/.test(e.target.value)){S.home=home;store.set('home',home);unlock()}}};
const unlock=()=>{const list=S.home==='all'?['parent',...KIDS.filter(canSign).map(k=>k.id)]:[S.home];let id=list.includes(S.last)?S.last:list[0],v='';
card(`<div class="faces">${list.map(x=>`<button data-who="${x}">${avatar(x)}<b>${nameOf(x)}</b></button>`).join('')}</div><div class="pdots" role="status">${'<i></i>'.repeat(6)}</div><p class="pmsg"></p><div class="pkeys">${[1,2,3,4,5,6,7,8,9,'','0','x'].map(k=>k===''?'<span></span>':k==='x'?'<button data-k="x" aria-label="Delete">⌫</button>':`<button data-k="${k}">${k}</button>`).join('')}</div>`);
const dots=$('.pdots',g),msg=$('.pmsg',g),show=()=>{$$('i',dots).forEach((d,i)=>d.classList.toggle('on',i<v.length));dots.setAttribute('aria-label',`PIN, ${v.length} of 6 digits`)};
const choose=x=>{id=x;v='';show();msg.textContent='Demo PIN '+S.pins[id];msg.classList.remove('bad');$$('.faces button',g).forEach(b=>{const on=b.dataset.who===id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
const press=k=>{if(k==='x')v=v.slice(0,-1);else if(v.length<6)v+=k;show();if(v.length<6)return;if(pinOk(id,v)){enterAs(id);return}v='';msg.textContent='Wrong PIN';msg.classList.add('bad');dots.classList.remove('no');void dots.offsetWidth;dots.classList.add('no');show()};
$$('.faces button',g).forEach(b=>b.onclick=()=>choose(b.dataset.who));$$('[data-k]',g).forEach(b=>b.onclick=()=>press(b.dataset.k));
g.onkeydown=e=>{if(/^\d$/.test(e.key))press(e.key);if(e.key==='Backspace')press('x')};choose(id);$('[data-k]',g).focus({preventScroll:true})};
S.home?unlock():email()}
App.acts.persona=()=>{closeLayer(true);Guide.stop();gate()};
App.acts.signout=()=>{S.home='';store.set('home','');closeLayer(true);Guide.stop();gate()};
const pinCard=()=>`<section class="card" data-g="set-pins"><h2>PINs and sign-in</h2><div class="list" style="margin-top:8px"><div class="row"><span class="grow"><span class="t">${PARENT.name}</span><span class="s">Opens every profile</span></span><button class="btn sm" data-act="pinset" data-id="parent">Change PIN</button></div>${KIDS.map(k=>`<div class="row"><span class="grow"><span class="t">${esc(k.name)}</span><span class="s" style="overflow-wrap:anywhere">${esc(k.data.person.email)}</span></span>${canSign(k)?`<button class="btn sm" data-act="pinset" data-id="${k.id}">Change PIN</button>`:''}<input type="checkbox" class="sw" aria-label="${esc(k.name)} can sign in" data-chg="signin" data-id="${k.id}" ${canSign(k)?'checked':''}></div>`).join('')}</div></section>`;
App.acts.signin=a=>{S.signin[a.dataset.id]=a.checked;store.set('signin',S.signin);keepY(()=>App.render());toast(nameOf(a.dataset.id)+(a.checked?' can sign in':' can no longer sign in'))};
App.acts.pinset=a=>{const id=a.dataset.id;modal(`${dlgHead('New PIN for '+nameOf(id))}<form class="form" id="npf"><input class="in num" id="np" type="password" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required placeholder="6 digits" autocomplete="off" aria-label="New PIN"><button class="btn pri" type="submit">Save</button></form>`);$('#npf').addEventListener('submit',e=>{e.preventDefault();const v=$('#np').value;if(Object.entries(S.pins).some(([k,p])=>k!==id&&p===v)){toast('Someone in the family uses that PIN','alert');return}S.pins[id]=v;store.set('pin6',S.pins);closeLayer(true);toast('PIN changed','lock')})};
function boot(){
S.med=S.med||JSON.parse(JSON.stringify(MED0));S.pick=S.pick||PICK0.map(r=>r.slice());
S.cday=0;S.cm=0;S.caltab='cal';S.calf='all';S.cart={};S.size={};S.cname={};S.shopc=null;
const L=P==='learner';
const tico=(h,l,i,g)=>`<a class="iconbtn ${App.cur===h?'on':''}" href="#${h}" aria-label="${l}" title="${l}" data-g="${g}">${ic(i)}</a>`;
App.cfg.topExtra=()=>(L?'':tico('messages','Messages','msg','top-msg'))+tico('calendar','Calendar','cal','nav-calendar')+(L?tico('support','Support','headset','nav-support'):'');
App.routes=L?Object.fromEntries(Object.entries(R).filter(([k])=>!['messages','forms','form','summary','consent'].includes(k))):R;
App.nav=[{id:'home',label:'Home',icon:'home',hash:'home',match:['home','course','unit','task','quiz','notices']},{id:'grades',label:'Grades',icon:'chart',hash:'grades'},{id:'payments',label:L?'Orders':'Payments',icon:L?'bag':'card',hash:'payments',match:['payments','receipts'],get badge(){return L?'':String(asks('waiting').length||'')},badgeCls:'bad'},{id:'profile',label:'Profile',icon:'user',hash:'profile',match:['profile','gallery','downloads',...(L?['settings']:[])]},{id:'family',label:'Family',icon:'users',hash:'family',match:['family','forms','form','attendance','summary','consent',...(L?[]:['settings'])],get badge(){return L?'':String(openForms().length||'')},badgeCls:'bad'}];
App.tabs=['payments','grades','home',...(L?['profile','family']:['family','profile'])];App.nav.sort((a,b)=>App.tabs.indexOf(a.id)-App.tabs.indexOf(b.id)||0);App.nav.unshift(...App.nav.splice(App.nav.findIndex(n=>n.id==='home'),1));
App.cfg.brand='Ridgeview High';useKid(L?S.kid:store.get('kid','lerato'));
App.cfg.sub=L?`${D.person.first} · ${kid().grade.split(' · ')[0]}`:'Parents';App.cfg.initials=()=>L?D.person.first[0]+D.person.last[0]:'P';
App.chrome();
}
App.cfg={onGuide:()=>{S.ctab={};S.caltab='cal';if(!S.sopen){S.sopen=true;if(App.cur==='home')App.render()}},brand:'',sub:'',titleSuffix:'Lantern',initials:()=>'',unread:()=>!S.read,foot:'Lantern · working name<br>Sample data for a demo',askLabel:'Where is…?'};
App.mount({...App.cfg,nav:[],tabs:[]});
document.body.insertAdjacentHTML('beforeend',SHADES);
boot();
applySet();
App.render();
if(sessionStorage.getItem('lantern.in')!==who())gate();

new MutationObserver(()=>{const h=$('#page .head h1');if(h&&!h.dataset.g){h.dataset.g='page-top'}}).observe($('#page'),{childList:true});
}
