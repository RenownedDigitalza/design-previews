const GR='#0b5a42',GD='#d8a62a',CR='#f3ecdb';
const SHADES=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="a-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".35" stop-color="#d8a62a"/><stop offset=".6" stop-color="#a87512"/><stop offset="1" stop-color="#f2cf6a"/></linearGradient>
<symbol id="a-crest" viewBox="0 0 40 48"><path d="M20 1.5 38 6v18c0 12-8 19-18 22.5C10 43 2 36 2 24V6z" fill="${GR}" stroke="url(#a-gold)" stroke-width="2.6"/><path d="M6 27 15 14l6 8 5-6 8 11z" fill="${GD}"/><path d="M10 32q5-3 10 0 5-3 10 0M12 36.500q4-2.500 8 0 4-2.500 8 0" fill="none" stroke="${CR}" stroke-width="1.800"/></symbol>
</defs></svg>`;
const FIT=['XS','S','M','L','XL'],NUM=['30','32','34','36','38'];
const it=(sec,n,p,img,x={})=>({sec,n,p,img,...x});
const SHOP={
gear:[
it('Wear it','Hoodie',420,'1685354218056-cb10c98b8c88',{sizes:FIT,name:1}),it('Wear it','Beanie',120,'1576529598261-96e376f6aabb'),it('Wear it','Cap',160,'1663280419473-f650ee0fd0b9'),it('Wear it','Supporters\' scarf',180,'1609803384069-19f3e5a70e75'),it('Wear it','Crest socks',75,'1640026199235-c24aa417b552',{sizes:['2–5','6–8','9–12']}),
it('Pins','Crest pin',35,'crestPin'),it('Pins','Matric 2026 pin',45,'classPin'),it('Pins','Choir pin',35,'choirPin'),it('Pins','Hockey pin',35,'hockeyPin'),it('Pins','Rugby pin',35,'rugbyPin'),
it('Carry it','Steel bottle',190,'1602143407151-7111542de6e8',{name:1}),it('Carry it','Mug',110,'1650959858546-d09833d5317b',{name:1}),it('Carry it','Tag and lanyard',45,'1783120947325-56ae2d32b98e'),it('Carry it','Keyring',40,'1727154085760-134cc942246e'),it('Carry it','Notebook',85,'1672928386554-c48b7bba5268'),it('Carry it','Graduation bear',220,'1784985623861-62e41c638a23')],
honours:[
it('Prefects','Prefect blazer',780,'1517598024396-46c53fb391a1',{sizes:NUM,need:'prefect'}),it('Prefects','Prefect tie',140,'1598033129183-c4f50c736f10',{need:'prefect'}),it('Prefects','Prefect badge',95,'1566827886031-7d0f288f76ed',{need:'prefect'}),it('Prefects','House captain badge',95,'houseBadge',{need:'prefect'}),
it('Academic colours','Colours blazer',820,'1593032580308-d4bafafc4f28',{sizes:NUM,need:'colours'}),it('Academic colours','Colours tie',140,'1777457728473-c6e76ae2a90f',{need:'colours'}),it('Academic colours','Colours badge',95,'coloursBadge',{need:'colours'}),it('Academic colours','Top 10% pin',60,'topPin',{need:'top'}),
it('Sport colours','Sport colours badge',95,'sportBadge',{need:'sport'})],
uniform:[
it('Every day','Blazer',650,'1727300805079-9c9ef920c75a',{sizes:NUM}),it('Every day','School shirt',180,'1621773881532-fe65715b5137',{sizes:NUM}),it('Every day','School jersey',290,'1786539468825-46c3b2b22f77',{sizes:FIT}),it('Every day','School trousers',260,'1718252540511-e958742e4165',{sizes:NUM}),it('Every day','School tie',95,'1665409859384-b71a8a0b5a2c'),it('Every day','School bag',420,'1765516833058-c322c800fee1'),
it('Sport','Match jersey',340,'1776269025192-b812d8793d89',{sizes:FIT,name:1}),it('Sport','Sport socks',75,'1640025867572-f6b3a8410c81',{sizes:['2–5','6–8','9–12']})],
cafe:[
it('Meals','Burger and chips',62,'1551782450-a2132b4ba21d'),it('Meals','Chicken wrap',38,'1626700051175-6818013e1d4f'),it('Meals','Toasted cheese',25,'1528736235302-52922df5c122'),
it('Snacks','Chocolate muffin',22,'1616151030755-76f6cd987a06'),it('Snacks','Fruit cup',18,'1568308853224-1f17b4084076'),
it('Drinks','Berry smoothie',32,'1582885225026-fd83adcca406'),it('Drinks','Orange juice',12,'1587015990127-424b954e38b5'),it('Drinks','Water',10,'1616118132534-381148898bb4')],
stationery:[
it('Basics','Maths set',65,'1789369136673-1d585b2cfa62'),it('Basics','Exam pad',35,'1531346878377-a5be20888e57'),it('Basics','Black pens, pack of 5',25,'1583485088034-697b5bc54ccd'),it('Basics','Calculator',340,'1587145820266-a5951ee6f620')]
};
const NEED={prefect:'Prefects only',colours:'Colours holders only',top:'Top 10% only',sport:'Sport colours only'};
const SHOPCATS=[['stationery','Stationery','1789369136673-1d585b2cfa62'],['uniform','Uniform','1727300805079-9c9ef920c75a'],['gear','Merch','1685354218056-cb10c98b8c88'],['cafe','Cafe','1551782450-a2132b4ba21d'],['honours','Honours','coloursBadge']];
const SHOPHUE={stationery:'#3f5878',uniform:'#3b4759',gear:'#1f5241',cafe:'#7a4b35',honours:'#6b323d'};
