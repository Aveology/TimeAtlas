/* Jurassic Park, Tron and the rest of the Predator films, then the threads that join films together. */
const JURASSIC={id:'jurassic',title:'Jurassic Park',zero:0,color:'#b7d968',P:60,fold:[20,6],era:{},when:'Set in our calendar, each film roughly in its release year. Rebirth takes place five years after Dominion, in 2027.',sides:['respects nature','wants to own it','caught between'],
eras:[[1993,2015,'The islands are abandoned'],[2015,2018,'The park reopens, briefly'],[2018,2027,'Dinosaurs live among us']],
chars:{gra:['Alan Grant','L'],ell:['Ellie Sattler','L'],mal:['Ian Malcolm','L'],ham:['John Hammond','N'],ned:['Dennis Nedry','D'],wu:['Dr Wu','D'],rex:['The T. rex','N'],owe:['Owen','L'],cla:['Claire','N'],blu:['Blue','N'],mai:['Maisie','L'],dod:['Lewis Dodgson','D'],zor:['Zora','N'],loo:['Henry Loomis','L'],lud:['Peter Ludlow','D']},
items:[
mk('jp1','1','Jurassic Park',1993,1993,'forest','A rich man brings back dinosaurs and invites a few experts to approve. It takes one weekend.',[
 ['jp1a','Welcome','Inciting incident',.7,'gra ell mal ham','find',['Dinosaurs'],'Scientists have copied dinosaur DNA from mosquitoes trapped in amber, and filled the gaps with frog.','Malcolm says it straight away: they were so busy finding out whether they could that nobody asked whether they should.',M],
 ['jp1b','The power goes off','Midpoint',-.7,'ned rex gra','takeover',['The park'],'Nedry, a programmer selling embryos to a rival, switches off the fences to cover his escape.','The disaster is caused by one underpaid man and too much automation.',{m:1,end:['ned']}],
 ['jp1c','Life finds a way','Climax',.2,'gra ell rex ham','mask',['All female','Breeding'],'Grant finds hatched eggs. In the end the T. rex saves everybody by accident.','You can copy life, and that does not mean you control it.',{m:1,tw:['The animals are all female, so they cannot breed.','Frog DNA lets some of them change sex. They already have.']}]]),
mk('jp2','2','The Lost World',1997,1997,'meadow','There was a second island all along.',[
 ['jp2a','A T. rex in San Diego','Climax',-.4,'mal lud rex','return',['The rex',''],'Hammond’s nephew brings a T. rex to the mainland to put on show. It gets out.','The same mistake again, with better marketing.',{m:1,end:['lud'],from:['jp1c']}]]),
mk('jp3','3','Jurassic Park III',2001,2001,'sea','Grant is tricked into going back.',[
 ['jp3a','They talk to each other','Midpoint',-.1,'gra ell','find',['Raptors'],'Grant works out that raptors are as clever as apes and have a language. They want their stolen eggs back.','It leads towards Blue, the raptor who can be trained.',{to:['jp4a']}]]),
mk('jp4','4','Jurassic World',2015,2015,'city','The park finally opened, and visitors got bored. So they made something new.',[
 ['jp4a','The Indominus','Midpoint',-.7,'cla owe wu blu','mask',['Attraction','Weapon'],'A designer dinosaur, part raptor, breaks out and takes command of the raptors sent to hunt it.','The first film’s warning, now with sponsors.',{m:1,tw:['It was made to sell tickets.','Dr Wu was quietly building a weapon for the army.']}],
 ['jp4b','The old rex','Climax',.5,'cla rex blu owe','battle',['Old and new','Indominus'],'Claire lets the original T. rex out to fight the new one.','The real thing beats the improved version.',{m:1,turn:{cla:'L',blu:'L'},from:['jp1c']}]]),
mk('jp5','5','Jurassic World: Fallen Kingdom',2018,2018,'lava','The island is about to explode. Are they worth saving?',[
 ['jp5a','Maisie','Midpoint',-.1,'mai owe cla','twins',['A daughter','Maisie'],'Rescued dinosaurs are being auctioned under a country house, where a girl called Maisie lives.','The first cloned human in the series.',{m:1,tw:['She is the owner’s granddaughter.','She is a clone of his dead daughter.']}],
 ['jp5b','She opens the doors','Climax',.1,'mai blu','return',['Dinosaurs',''],'Maisie lets the dying animals out into the world, because they are alive, like her.','After this there is no island to keep them on.',{m:1,to:['jp6a']}]]),
mk('jp6','6','Jurassic World: Dominion',2022,2022,'snowwood','Dinosaurs live everywhere now, and the locusts are worse.',[
 ['jp6a','Two generations meet','Climax',.4,'gra ell mal owe cla mai dod','bond',['The first team','The second'],'Grant, Ellie and Malcolm join Owen and Claire to expose a company whose edited locusts are eating every crop but its own.','It closes the story of the first film’s heroes.',{m:1,end:['dod'],from:['jp1a','jp5b']}]]),
mk('jp7','7','Jurassic World Rebirth',2027,2025,'ocean','The dinosaurs are dying out again, except near the equator. A drug company needs three of them.',[
 ['jp7a','Blood from the giants','Inciting incident',.1,'zor loo','find',['A heart drug'],'Hired hand Zora and scientist Henry Loomis must take samples from the biggest animals on land, in the sea and in the air.','The cure could belong to one company, or to everybody.',M],
 ['jp7b','The ones they hid','Climax',-.3,'zor loo','versions',['Dinosaurs','Failed experiments'],'The island was a laboratory for hybrids nobody wanted to show visitors, including a six-limbed T. rex.','They get away and agree to give the science to the world.',{m:1,turn:{zor:'L'}}]])],
sci:[{id:'y1',y:1984,k:'in',t:'DNA from an extinct animal',film:'jp1',ev:'jp1a',item:'Dinosaur DNA',what:'Scientists read a scrap of DNA from a museum skin of a quagga, a kind of zebra that died out in 1883. It showed that old DNA can survive. The oldest found so far is about two million years old, and dinosaurs died out 66 million years ago.'},
{id:'y2',y:2025,k:'twin',t:'The “dire wolf” pups',film:'jp7',ev:'jp7b',item:'Bringing animals back',what:'A company announced three wolf pups with a handful of genes edited to match the extinct dire wolf. Many scientists point out that they are altered grey wolves, which is close to what Dr Wu says about his dinosaurs.'}]};

const TRON={id:'tron',title:'Tron',zero:0,color:'#46e6ff',P:52,fold:[20,7],era:{},when:'Set in our calendar, each film in its release year. Time runs much faster inside the Grid, so twenty years outside feels like centuries to Kevin Flynn.',sides:['wants free systems','wants control','is still deciding'],
eras:[[1989,2009,'Flynn is trapped in the Grid'],[2010,2025,'Two companies race to print the digital world']],
chars:{fly:['Kevin Flynn','L'],trn:['Tron','L'],mcp:['Master Control','D'],sam:['Sam Flynn','L'],quo:['Quorra','L'],clu:['Clu','D'],are:['Ares','D'],eve:['Eve Kim','L'],jul:['Julian Dillinger','D'],ath:['Athena','D']},
items:[
mk('tr1','1','Tron',1982,1982,'neon','A programmer is pulled inside the computer, where his programs look like people.',[
 ['tr1a','Into the machine','Inciting incident',-.3,'fly mcp','find',['The Grid'],'Flynn is trying to prove that his games were stolen. The company’s AI scans him with a laser and turns him into data.','One of the first films to imagine a world inside the computer, seventeen years before The Matrix.',M],
 ['tr1b','A program with faith','Climax',.7,'trn fly mcp','battle',['Tron','Master Control'],'The security program Tron, who believes in “the users”, brings down Master Control with Flynn’s help.','To the programs we are gods, and Flynn has to admit that he is making it up as he goes.',{m:1,end:['mcp']}]]),
mk('tr2','2','Tron: Legacy',2010,2010,'space','Flynn’s son goes looking for him, twenty-one years after he vanished.',[
 ['tr2a','The perfect copy','Midpoint',-.6,'clu fly sam','twins',['Flynn','Clu'],'Flynn made Clu in his own image, to build a perfect system. Clu took the order literally and locked him in.','He wiped out the one thing nobody designed: living programs that appeared by themselves.',{m:1,from:['tr1b']}],
 ['tr2b','Quorra sees the sun','Climax',.6,'quo sam fly clu','sacrifice',['Flynn','Quorra'],'Flynn takes Clu back into himself so that Sam can escape with Quorra, the last of those programs.','Something born in a computer walks into our world.',{m:1,end:['fly','clu'],to:['tr3b']}]]),
mk('tr3','3','Tron: Ares',2025,2025,'lava','Programs can be printed into the real world. They last for twenty-nine minutes.',[
 ['tr3a','Twenty-nine minutes','Inciting incident',-.4,'are eve jul','army',['Soldiers'],'Julian Dillinger prints Ares, an AI soldier, who crumbles after 29 minutes. He sends him to steal the missing code from Eve Kim.','A race between two companies, one after weapons and the other after food and medicine.',M],
 ['tr3b','He chooses to live','Midpoint',.3,'are eve ath fly','return',['Ares',''],'Ares notices rain, music and kindness, and refuses his orders. He finds the code in an old system where a trace of Flynn still runs.','What he asks for is not power but one ordinary, limited life.',{m:1,turn:{are:'L'},from:['tr1a']}],
 ['tr3c','Time runs out for Athena','Climax',.6,'are ath eve jul','battle',['Ares','Athena'],'Ares holds off his replacement until her 29 minutes are up. Dillinger escapes into his own machine.','Eve uses the code to grow crops and make medicines.',{m:1,end:['ath']}]])],
sci:[{id:'l1',y:1984,k:'twin',t:'The first 3D printer',film:'tr3',ev:'tr3a',item:'Printing things out of data',what:'Chuck Hull filed his patent for building solid objects layer by layer with light, two years after Tron showed a laser taking an object apart into data. Printers now make house walls and body parts, though not soldiers.'}]};

ALIEN.items.push(
mk('kok','','Predator: Killer of Killers',841,2025,'snowwood','A Viking, a ninja and a fighter pilot each beat a hunter, and win a terrible prize.',[
 ['koka','The prize','Midpoint',-.2,'pre','puppet',['Predators','Champions',''],'Three killers from 841, 1609 and 1942 are taken to another world and made to fight. They work together instead.','It shows that the Predators collect the people who beat them.',{m:1,to:['prya','prda']}]],{hue:'#b59cff',adds:'Three stories across a thousand years.'}),
mk('pr2','','Predator 2',1997,1990,'neon','The hunter comes to a boiling, violent Los Angeles.',[
 ['pr2a','The trophy wall','Climax',.1,'pre','find',['An alien skull'],'A policeman, Harrigan, beats the Predator aboard its own ship and sees its trophies. One is the skull of a xenomorph.','A joke by the model makers that started a whole crossover.',{m:1,from:['prda'],to:['avpa']}]],{hue:'#ff8f7a',adds:'The first hint that the two species share a world.'}),
mk('avr','','Aliens vs. Predator: Requiem',2004.1,2007,'neon','A creature that is half alien and half Predator lands in small-town America.',[
 ['avra','The hybrid','Midpoint',-.7,'xen pre','twins',['Alien','Predator'],'A lone Predator tries to clean up the mess. The government solves it with a bomb.','Kept out of the main Alien story by the later films.',{from:['avpa']}]],{hue:'#7f8f9a',adds:'Follows straight on from Alien vs. Predator.'}),
mk('prs','','Predators',2010,2010,'forest','Eight dangerous strangers wake up in free fall over a jungle.',[
 ['prsa','A game reserve','Midpoint',-.4,'pre','mask',['Earth','Another planet'],'Soldiers and killers work out that they have been picked.','The jungle of the first film, turned into an arena.',{m:1,tw:['They are lost somewhere on Earth.','They are on a planet where Predators hunt for sport.'],from:['prda']}]],{hue:'#4fae7a',adds:'Takes the hunt off the Earth.'}),
mk('tpr','','The Predator',2018,2018,'forest','Predators have started improving themselves.',[
 ['tpra','Upgrades','Midpoint',-.3,'pre','versions',['Hunter','Hybrid'],'Predators are mixing other species’ DNA into their own, and one of them came to warn us.','It treats climate change as the reason they want the Earth soon.']],{hue:'#c43c4c',adds:'A loose sequel set in the present.'}));

Object.assign(UNI,{
jur:{t:'Jurassic Park',s:'jurassic',c:'#b7d968',a:'forest',p:[108,852,38],w:[1100,262,46],d:'Our own world, with one very bad idea in it.'},
tron:{t:'Tron',s:'tron',c:'#46e6ff',a:'neon',p:[248,852,38],w:[815,560,50],d:'Our world, and the Grid inside its computers.'}});
LINKS.push({a:'tron',b:'matrix',k:'idea',t:'Going inside the computer',d:'Tron put a person inside a computer world in 1982. The Matrix, in 1999, asked what would happen if we were all in one already.',ev:'tron|tr1a'},
{a:'jur',b:'bttf',k:'idea',hide:1,t:'Steven Spielberg',d:'Spielberg directed Jurassic Park and produced the Back to the Future films. Both are about a brilliant man who should have thought a little longer.',ev:'jurassic|jp1a'},
{a:'jur',b:'br',k:'idea',hide:1,t:'Made to order',d:'Both have a company that designs living things, says that they are safe, and is surprised when they want something.',ev:'bladerunner|b1c'});

/* ---- threads. Technology: [name, how real: 0 idea, 1 in the lab, 2 in use, where it stands today, science entries] ---- */
const TECH={
ai:['Thinking machines',2,'Computers now hold conversations, write and see. Nobody has shown that one is conscious, and none has declared war.',['bladerunner|r4','bladerunner|r1','bsg|w2','term|k1']],
andr:['Robots as people',1,'Humanoid robots can walk, carry and fold laundry in trials. None could pass for human across a table.',['bladerunner|r1','term|k2']],
clone:['Cloning',2,'Sheep, dogs, horses and monkeys have been cloned. No human cloning has ever been confirmed, and it is banned in many countries.',['starwars|s7']],
time:['Time travel',0,'Going forward is real, in tiny amounts: astronauts age slightly less than we do. Nobody knows a way to go back.',['mcu|v1']],
ftl:['Faster than light',0,'There is a set of equations that allows it, and no known way to build it. Our fastest craft would take thousands of years to reach the next star.',['trek|h2','starwars|s3','mcu|v1']],
cryo:['The long sleep',1,'Embryos are frozen and revived every day. No whole person ever has been. Doctors do cool patients by a few degrees to protect the brain.',[]],
suit:['Powered suits',2,'Frames that help people lift or walk are used in factories and hospitals. The flying, bulletproof kind was tried and dropped.',['mcu|v3','alien|x1','dune|u3']],
holo:['Holograms',1,'Small pictures can be drawn in mid-air with lasers. What concerts call a hologram is usually a clever reflection.',['starwars|s1','starwars|s14']],
beam:['Energy weapons',1,'Navies have tested lasers that can burn down a drone. They are silent, invisible from the side, and hate fog.',['starwars|s2','starwars|s12']],
mem:['Copied and planted memories',1,'Scientists have given mice a false memory by switching on chosen brain cells. Nobody can record, copy or move one.',[]],
link:['Mind links',1,'Brain implants let a few paralysed people move cursors and robot arms by thinking. Reading a whole mind is far beyond us.',['avatar|o1','matrix|n1']],
gene:['Rewriting genes',2,'Gene-editing medicine is approved for some blood diseases. Redesigning a whole person or animal is not possible.',['bladerunner|r2','bladerunner|r3','jurassic|y1','jurassic|y2','apes|j1']],
sim:['Simulated worlds',2,'Virtual reality is a consumer product, for sight and sound. You still know that you are wearing a headset.',['matrix|n1','tron|l1']],
car:['Flying cars',1,'Electric air taxis are flying in tests. Hoverboards float too, as long as the floor is metal.',['bttf|q1','bttf|q2']],
limb:['Robot limbs',2,'Powered arms and hands respond to the wearer’s own muscles, and some can send back a sense of touch.',['starwars|s13']],
multi:['Other universes',0,'Some physicists take the idea seriously. There is no evidence for it, and no way across.',['mcu|v2']],
doom:['World-ending weapons',2,'The one entry here that we finished. Nuclear weapons have existed since 1945.',['starwars|s5']],
virus:['Man-made plagues',1,'Harmless edited viruses are used to deliver medicine. Making dangerous ones stronger is tightly restricted and hotly argued about.',[]],
hack:['Attacks through the network',2,'It has been done. In December 2015 hackers cut off the power to about 230,000 customers in Ukraine for up to six hours. Nobody has yet done it to a whole country.',['diehard|fs1']],
terra:['Remaking planets',0,'We have changed one planet’s climate by accident. Doing it on purpose elsewhere is only a proposal.',['dune|u1','dune|u2']]};
const TAGS={
starwars:'e1:andr holo beam ftl,e2:clone holo andr limb,e3:clone limb beam,e4:doom holo beam ftl andr,e5:limb cryo ftl beam,e6:doom car beam,e7:doom beam ftl,e8:holo ftl,e9:clone doom,tcw:clone link beam,tbb:clone gene,maul:limb,solo:andr ftl,obi:limb holo,and:doom andr,reb:ftl beam,rog:doom andr,man:clone suit andr,bob:suit limb,ahso:ftl andr,ske:andr ftl,mag:suit clone',
bladerunner:'b1:andr gene mem car,b2:andr holo mem car,bbo:andr,bbl:andr mem,bnd:andr,bnr:andr,b99:andr mem gene',
dune:'d1:suit gene ftl,d2:gene terra,d3:clone ftl,dp:ai gene',
mcu:'m5:gene cryo beam,m21:mem ftl beam,m1:suit ai,m3:suit ai,m2:gene,m4:ftl,m6:suit ftl,m7:suit gene,m8:doom,m9:ai limb cryo,m10:gene ftl,m15:terra ftl,m11:ai andr suit,m12:suit,m13:suit limb,m24:link,m18:suit,m16:suit,m14:multi time,m17:ftl,m20:suit,m19:doom suit,m22:time suit multi,m23:holo suit,m26:andr terra,m27:multi,m28:multi,m30:suit,m32:gene,m31:multi,m33:ftl,m34:multi time gene,m35:gene,m36:gene,m37:multi ftl doom andr,m38:gene link,m39:multi doom,wv:sim andr mem,fws:limb gene,lok:time multi',
bsg:'g0:ai andr doom ftl hack,g1:andr ai,g2:ftl andr,g3:andr ftl,g4:andr ftl gene,cap:ai mem sim andr,bac:ai,raz:andr,pla:andr mem',
alien:'a1:andr cryo gene,a2:andr cryo gene,a3:andr cryo,a4:andr cryo gene,a5:suit cryo andr,a6:cryo andr,a7:clone gene andr,aea:andr mem limb,prd:beam,avp:beam,bad:andr beam,pr2:beam,avr:gene doom,tpr:gene,kok:cryo',
term:'t1:ai andr time,t2:ai andr time,t3:ai andr doom time hack,t4:ai andr limb,t5:time ai andr,t6:time ai andr limb,tsc:time ai andr,tzr:ai andr time doom',
bttf:'f1:time,f2:time car holo,f3:time',
trek:'s1:ai ftl,s2:gene terra,s3:terra,s4:time ftl,s5:ftl,s7:ftl,s8:time ftl andr limb,s9:holo,s10:clone andr,s11:time multi doom,s12:cryo gene,s13:ftl,to:ftl gene cryo,tn:ftl andr holo sim time,ds:ftl gene,en:ftl gene',
matrix:'x1:ai sim link,x2:ai sim,x3:ai sim suit,x4:ai sim link,ani:ai andr doom',
avatar:'p1:link cryo suit,p2:mem link suit,p3:link suit',
apes:'z1:time cryo doom,z2:doom,z3:time,z5:doom,z6:gene virus,z7:virus,z8:virus,z9:virus',
jurassic:'jp1:clone gene,jp2:clone,jp3:clone,jp4:gene clone,jp5:clone gene,jp6:gene clone,jp7:gene clone',
tron:'tr1:ai sim,tr2:ai sim,tr3:ai sim andr',
diehard:'dh4:hack,dh5:doom',
halo:'hfr:clone gene suit ftl,hfd:suit ftl,hs1:ai clone gene holo link suit ftl,hs2:ai suit doom ftl,hnf:doom holo suit ftl,hle:ai clone doom suit ftl'};
/* People who join series together: [name, what they did, films] */
const PEOPLE=[
['Zoe Saldaña','is in','mcu:m10 m15 m19 m22 m32,avatar:p1 p2 p3,trek:s11 s12 s13'],
['Harrison Ford','is in','starwars:e4 e5 e6 e7,bladerunner:b1 b2,mcu:m35'],
['Samuel L. Jackson','is in','starwars:e1 e2 e3,mcu:m1 m3 m6 m9 m11 m19 m21 m23 m33,jurassic:jp1,diehard:dh3'],
['Sigourney Weaver','is in','alien:a3 a5 a6 a7,avatar:p1 p2 p3,starwars:mag'],
['James Cameron','directed','alien:a5,term:t1 t2,avatar:p1 p2 p3'],
['Ridley Scott','directed','alien:a1 a2 a3,bladerunner:b1'],
['Denis Villeneuve','directed','bladerunner:b2,dune:d1 d2 d3'],
['Edward James Olmos','is in','bladerunner:b1 b2,bsg:g0 g1 g2 g3 g4'],
['Dave Bautista','is in','mcu:m10 m15 m19 m22 m32,bladerunner:b2 bnr,dune:d1 d2'],
['Zendaya','is in','mcu:m16 m23 m27 m38,dune:d1 d2 d3'],
['Josh Brolin','is in','mcu:m10 m11 m19 m22,dune:d1 d2'],
['Oscar Isaac','is in','starwars:e7 e8 e9,dune:d1'],
['Stellan Skarsgård','is in','mcu:m4 m6 m8 m11 m29,dune:d1 d2,starwars:and'],
['Natalie Portman','is in','starwars:e1 e2 e3,mcu:m4 m8 m29'],
['Bill Paxton','is in','term:t1,alien:a5 pr2'],
['Lance Henriksen','is in','term:t1,alien:a5 a6 avp'],
['Arnold Schwarzenegger','is in','term:t1 t2 t3 t5 t6,alien:prd'],
['Christopher Lloyd','is in','bttf:f1 f2 f3,trek:s3'],
['Chris Hemsworth','is in','trek:s11,mcu:m4 m6 m8 m11 m17 m19 m22 m29 m39'],
['Benedict Cumberbatch','is in','trek:s12,mcu:m14 m19 m22 m27 m28'],
['Karl Urban','is in','trek:s11 s12 s13,mcu:m17'],
['Idris Elba','is in','mcu:m4 m8 m11 m17 m19,trek:s13,alien:a1'],
['Hugo Weaving','is in','matrix:x1 x2 x3,mcu:m5'],
['Laurence Fishburne','is in','matrix:x1 x2 x3,mcu:m20,alien:prs'],
['Andy Serkis','is in','apes:z6 z7 z8,starwars:e7 e8 and,mcu:m11 m18'],
['Jeff Goldblum','is in','jurassic:jp1 jp2 jp5 jp6,mcu:m17'],
['Laura Dern','is in','jurassic:jp1 jp3 jp6,starwars:e8'],
['Scarlett Johansson','is in','mcu:m3 m6 m9 m11 m13 m19 m22 m24,jurassic:jp7'],
['Chris Pratt','is in','mcu:m10 m15 m19 m22 m29 m32,jurassic:jp4 jp5 jp6'],
['Vincent D’Onofrio','is in','jurassic:jp4,mcu:dba'],
['Jeff Bridges','is in','tron:tr1 tr2 tr3,mcu:m1'],
['Jared Leto','is in','tron:tr3,bladerunner:b2 bnd'],
['Evan Peters','is in','tron:tr3,mcu:wv'],
['Florence Pugh','is in','dune:d2 d3,mcu:m24 m36'],
['Guy Pearce','is in','alien:a1 a2,mcu:m7'],
['Mads Mikkelsen','is in','starwars:rog,mcu:m14'],
['Ben Mendelsohn','is in','starwars:rog,mcu:m21'],
['Paul Bettany','is in','starwars:solo,mcu:m1 m3 m6 m7 m11 m13 m19 wv'],
['Emilia Clarke','is in','starwars:solo,term:t5'],
['Pedro Pascal','is in','starwars:man mag,mcu:m37 m39'],
['Walton Goggins','is in','alien:prs,mcu:m20'],
['Michelle Yeoh','is in','bladerunner:b99,mcu:m25'],
['Robert Patrick','is in','diehard:dh2,term:t2'],
['Colm Meaney','is in','diehard:dh2,trek:tn ds'],
['Timothy Olyphant','is in','diehard:dh4,starwars:man bob,alien:aea'],
['Cliff Curtis','is in','diehard:dh4,avatar:p2 p3'],
['Mary Elizabeth Winstead','is in','diehard:dh4 dh5,starwars:ahso'],
['Jai Courtney','is in','diehard:dh5,term:t5'],
['Danny Sapani','is in','halo:hs1 hs2,mcu:m18,starwars:e8'],
['John McTiernan','directed','diehard:dh1 dh3,alien:prd'],
['Sergio Mimica-Gezzan','directed for','halo:hnf,term:tsc'],
['J.J. Abrams','directed','trek:s11 s12,starwars:e7 e9'],
['Taika Waititi','directed','mcu:m17 m29,starwars:man'],
['Gareth Edwards','directed','starwars:rog,jurassic:jp7'],
['Joe Johnston','directed','mcu:m5,jurassic:jp3'],
['Ronald D. Moore','wrote for','trek:s7 s8 tn ds,bsg:g0 g1 g2 g3 g4 cap']];
const STORY={mask:'A secret identity',puppet:'The hidden hand',sacrifice:'A sacrifice',fall:'A fall from grace',return:'Someone comes back',exile:'Cast out',bond:'An unlikely bond',takeover:'It all collapses',twins:'A secret double',versions:'Two versions of the truth',usurp:'The student takes the throne',find:'A discovery that changes everything',army:'A ready-made army',battle:'The big battle',sunrise:'A new dawn'};
/* How far from home: 0 Earth, 1 the next star, 2 deep space, 3 another galaxy, 4 outside our reality */
const RINGN=['On Earth','The next star along','Deep space','Another galaxy','Outside our reality'];
const RING={starwars:3,bladerunner:0,dune:2,mcu:0,bsg:2,alien:2,term:0,bttf:0,trek:2,matrix:4,avatar:1,apes:0,jurassic:0,tron:4,diehard:0,halo:2};
const RINGX={'mcu|m10':2,'mcu|m15':2,'mcu|m32':2,'mcu|m33':2,'mcu|m17':2,'mcu|m8':2,'mcu|m21':2,'mcu|m37':4,'mcu|m34':4,'mcu|m28':4,'mcu|m31':4,'mcu|lok':4,'mcu|m39':4,'alien|aea':0,'alien|prd':0,'alien|pry':0,'alien|avp':0,'alien|pr2':0,'alien|avr':0,'alien|tpr':0,'alien|kok':0,'trek|s4':0,'trek|s8':0,'matrix|ani':0,'tron|tr3':0};
const CPICK={Highlights:'starwars|e4 starwars|e5 starwars|e7 mcu|m1 mcu|m6 mcu|m10 mcu|m17 mcu|m22 bladerunner|b1 bladerunner|b2 dune|d1 dune|d2 bsg|g0 bsg|g4 alien|a3 alien|a5 alien|a1 term|t1 term|t2 bttf|f1 bttf|f2 trek|s3 trek|s11 trek|s13 matrix|x1 avatar|p1 apes|z1 apes|z6 jurassic|jp1 jurassic|jp4 tron|tr1 tron|tr3 diehard|dh1 diehard|dh4 halo|hs1'};
