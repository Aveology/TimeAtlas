/* Inventions. id | name | year (minus = BC) | field | needs these first | who | where as lon,lat | in a few words */
const FIELD={mat:['Materials','#7a4a1e'],power:['Power and engines','#c4231c'],move:['Getting around','#0a6b4f'],info:['Words and signals','#1f4fb8'],comp:['Computing','#5b2a9d'],see:['Seeing and measuring','#0b7f93'],body:['Health','#c2357a'],home:['Food and home','#3f6212']};
const INV=`
fire|Control of fire|-400000|power|||20,-28|Warmth, cooking, light and every metal that came after.
rope|Rope|-50000|mat||Neanderthals|4.6,44.3|The oldest known scrap was made by Neanderthals.
sew|Needle and thread|-40000|home|rope||85,51|Fitted clothes let people live through an ice age.
pottery|Pottery|-18000|mat|fire||116,28|The first thing people made by changing one material into another.
farm|Farming|-9500|home|||39,37|Stay put, plant and store.
beer|Beer and bread|-7000|home|farm pottery||35,32|A useful accident with wet grain.
weave|Weaving|-6000|home|rope sew||35,38|Threads crossing threads, and much later the pattern for computer punch cards.
copper|Smelting metal|-5000|mat|fire pottery||21,44|A potter’s kiln was hot enough.
wheel|Wheel and axle|-3500|move|copper|| 45,31|The wheel is easy. The axle that fits it is the invention.
sail|Sail|-3400|move|weave||31,26|The first engine, with free fuel.
write|Writing|-3300|info|pottery||45.6,31.3|Began as receipts.
glass|Glass|-2500|mat|fire copper||44,34|Sand, ash and heat. Nearly everything we see through or into comes from this.
lock|Lock and key|-2000|home|copper||43,36|Wooden at first, with pins that fell into place.
iron|Iron|-1200|mat|copper||34,40|Common ore, difficult fire.
lens|Lens|-700|see|glass||43,36|Polished crystal, perhaps for starting fires or for show.
crank|Gears|-300|power|wheel iron||31,31|Teeth that turn one motion into another.
concrete|Concrete|-200|mat|fire||12.5,41.9|Rome’s harbours have been getting harder for 2000 years.
antik|Antikythera mechanism|-100|see|crank write||23.3,35.9|A Greek computer of the heavens, with at least 30 bronze gears.
watermill|Water mill|-100|power|crank||29,40|The first machine to do a person’s work while the person slept.
paper|Paper|105|info|write weave|Cai Lun|112.4,34.6|Light, cheap and foldable.
steel|Good steel|300|mat|iron||78,12|South Indian furnaces made the metal later famous in Damascus blades.
print1|Block printing|700|info|paper||108.9,34.3|One carving, thousands of copies.
windmill|Windmill|700|power|sail watermill||62,33|A sail that goes round.
powder|Gunpowder|850|power|fire||108.9,34.3|Found by people looking for eternal life.
compass|Compass|1088|see|iron|Shen Kuo|114.3,34.8|A needle that always knows.
specs|Spectacles|1286|see|lens||10.4,43.7|Doubled a craftsman’s working life.
clock|Mechanical clock|1283|see|crank iron||-0.5,51.9|A falling weight and something to stop it falling all at once.
press|Printing press|1450|info|print1 steel crank|Johannes Gutenberg|8.27,50|Movable type, oily ink and a wine press.
micro|Microscope|1590|see|specs||3.6,51.5|A whole world in a drop of water.
tele|Telescope|1608|see|specs|Hans Lipperhey|3.6,51.5|Two lenses in a tube, and the Earth stopped being the centre.
calc|Mechanical calculator|1642|comp|clock|Blaise Pascal|1.1,49.4|Built by a teenager to help his father with tax.
vacuum|Vacuum pump|1650|see|clock steel|Otto von Guericke|11.6,52.1|Sixteen horses could not pull two halves of a ball apart.
steam|Steam engine|1712|power|vacuum steel|Thomas Newcomen|-2.1,52.5|A pump for flooded mines that ended up moving the world.
thermo|Thermometer|1714|see|glass vacuum|Daniel Fahrenheit|4.9,52.4|Hot and cold became numbers.
rod|Lightning rod|1752|power|iron|Benjamin Franklin|-75.2,40|Proof that the bolt was only electricity.
watt|Better steam engine|1769|power|steam|James Watt|-4.25,55.86|A separate condenser, thought of on a Sunday walk.
balloon|Hot-air balloon|1783|move|fire weave paper|Montgolfier brothers|4.7,45.2|The first passengers were a sheep, a duck and a rooster.
vaccine|Vaccination|1796|body||Edward Jenner|-2.46,51.69|A milkmaid, a cow and a small boy.
battery|Battery|1800|power|rod|Alessandro Volta|9.1,45.2|A pile of metal discs, and suddenly a steady current.
loom|Punch-card loom|1804|comp|weave paper crank|Joseph-Marie Jacquard|4.8,45.8|Cards with holes told a machine what to do.
can|Tinned food|1810|home|iron|Nicolas Appert|2.2,48.7|The tin opener took another 48 years.
train|Steam railway|1825|move|watt|George Stephenson|-1.5,54.5|Coal first, and then everybody.
photo|Photography|1826|see|lens|Nicéphore Niépce|4.9,46.8|The first photo needed hours of sunlight.
magnet|Electric motor and dynamo|1831|power|battery|Michael Faraday|-0.14,51.51|A bookbinder’s apprentice joined magnetism to motion.
engine|Analytical Engine|1837|comp|calc loom|Charles Babbage and Ada Lovelace|-0.15,51.52|Never finished. Lovelace saw that it could work with more than numbers.
telegraph|Telegraph|1837|info|battery magnet||-0.13,51.53|The first message faster than a horse.
bike|Bicycle|1885|move|wheel steel rubber|John Kemp Starley|-1.5,52.4|Did more for ordinary people’s freedom than many laws.
rubber|Tough rubber|1839|mat|fire|Charles Goodyear|-71.1,42.5|Dropped on a hot stove, the story goes.
fridge|Refrigerator|1856|home|vacuum watt|James Harrison|144.4,-38.1|Built to cool beer in Australia.
anaes|Anaesthetic|1846|body||Hanaoka Seishū, and later William Morton|-71.07,42.36|Before this, a good surgeon was a fast one.
germ|Antiseptic surgery|1867|body|micro anaes|Joseph Lister|-4.25,55.86|Lister sprayed carbolic acid at everything.
oil|Oil refining|1853|mat|fire|Ignacy Łukasiewicz|21.4,49.7|For lamps. The petrol was thrown away.
dynamite|Dynamite|1867|power|powder|Alfred Nobel|10.4,53.4|A newspaper printed his obituary early, and he did not like it.
phone|Telephone|1876|info|telegraph|Alexander Graham Bell|-71.06,42.36|His patent beat a rival’s by hours.
sound|Recorded sound|1877|info|phone|Thomas Edison|-74.3,40.6|He recited a nursery rhyme and it answered.
icengine|Petrol engine|1876|power|watt oil battery|Nikolaus Otto|6.96,50.9|Suck, squeeze, bang, blow.
bulb|Light bulb|1879|power|glass vacuum magnet|Joseph Swan and Thomas Edison|-74.3,40.6|The hard part was the vacuum.
grid|Power station|1882|power|magnet watt bulb|Thomas Edison|-74,40.7|Light sold by the hour.
car|Motor car|1886|move|icengine bike|Karl and Bertha Benz|8.5,49.5|Hers was the first long drive.
cinema|Cinema|1895|see|photo bulb|Lumière brothers|4.87,45.75|A train arrives, and the audience is astonished.
radio|Radio|1895|info|telegraph wave|Guglielmo Marconi|11.3,44.4|And several others at the same time.
wave|Radio waves found|1888|see|magnet|Heinrich Hertz|8.4,49|Asked what use they were, he said none.
xray|X-ray|1895|body|vacuum photo grid|Wilhelm Röntgen|9.9,49.8|The first picture was of his wife’s hand.
valve|Electronic valve|1904|comp|bulb radio|John Ambrose Fleming|-0.13,51.52|A light bulb that could switch.
plane|Aeroplane|1903|move|icengine bike|Wright brothers|-75.7,36|Built by two bicycle makers.
plastic|Plastic|1907|mat|oil|Leo Baekeland|-73.9,40.9|Will not burn, break or go away.
fertil|Fertiliser from air|1909|home|steel|Fritz Haber|8.4,49|Feeds nearly half of the world. Haber also ran Germany’s poison gas.
relativ|Relativity|1915|see|tele|Albert Einstein|13.4,52.5|Pure theory, and your satnav would be kilometres out without it.
tv|Television|1926|see|valve radio photo|John Logie Baird|-0.13,51.51|His first star was a ventriloquist’s dummy.
rocket|Liquid-fuel rocket|1926|move|powder oil steel|Robert Goddard|-71.8,42.2|Went as high as a house, in a cabbage field.
penic|Penicillin|1928|body|micro germ|Alexander Fleming and the Oxford team|-0.17,51.52|He went on holiday and left the dishes.
quantum|Quantum physics|1925|see|xray|Heisenberg, Schrödinger and others|10,51.5|Nobody quite understands it, and every chip depends on it.
jet|Jet engine|1937|move|icengine steel|Frank Whittle|-1.2,52.4|His employers said that it could not work.
radar|Radar|1935|see|radio valve|Robert Watson-Watt|-1.1,52.2|He was asked for a death ray, and offered this instead.
turing|The idea of a computer|1936|comp|engine|Alan Turing|0.12,52.2|One machine that can imitate any other, on paper.
nuke|Nuclear reactor|1942|power|quantum xray|Enrico Fermi’s team|-87.6,41.8|Built under a sports stand in Chicago.
eniac|Electronic computer|1945|comp|valve turing|Tommy Flowers, Eckert and Mauchly|-75.2,39.95|The size of a room, programmed mostly by six women.
micwave|Microwave oven|1945|home|radar|Percy Spencer|-71.2,42.4|The chocolate in his pocket melted.
trans|Transistor|1947|comp|quantum valve|Bardeen, Brattain and Shockley|-74.4,40.7|The most manufactured object in history.
info2|Information theory|1948|info|telegraph turing|Claude Shannon|-74.4,40.7|Everything can be said in ones and zeros.
dna|Structure of DNA|1953|body|xray micro|Franklin, Watson, Crick and Wilkins|0.12,52.2|A photograph, a cardboard model and an argument over credit.
solar|Solar cell|1954|power|trans|Bell Labs|-74.4,40.7|The first one ran a toy windmill.
box|Shipping container|1956|move|steel car|Malcom McLean|-74.1,40.7|A plain box that made almost everything you own cheaper.
sat|Satellite|1957|move|rocket trans|Sergei Korolev’s team|63.3,45.9|Beep.
chip|Microchip|1958|comp|trans photo|Jack Kilby and Robert Noyce|-96.8,32.9|A whole circuit printed like a photograph.
laser|Laser|1960|see|quantum bulb|Theodore Maiman|-118.7,34|“A solution looking for a problem”, people said.
pill|Contraceptive pill|1960|body||Pincus, Rock and others|-71.8,42.3|Began with a Mexican yam. Changed work, family and law.
led|LED|1962|power|quantum trans|Nick Holonyak|-76.1,43|Red first. Blue took thirty more years and a Nobel Prize.
ai1|Neural networks|1958|comp|eniac|Frank Rosenblatt|-76.5,42.4|Promised far too much, and then waited fifty years to be right.
fibre|Optical fibre|1966|info|laser glass|Charles Kao|0.13,51.78|A thread of glass that carries the world.
mouse|Mouse and windows|1968|comp|chip tv|Douglas Engelbart|-122.2,37.5|Shown all at once in one 90-minute demonstration.
net|Internet|1969|info|eniac info2 phone|ARPANET team|-118.4,34.1|The first message was “LO”. It crashed before “GIN”.
mri|MRI scanner|1977|body|magnet quantum eniac|Damadian, Lauterbur and Mansfield|-1.15,52.95|Magnets that see inside you without a cut.
cpu|Microprocessor|1971|comp|chip|Intel team|-121.9,37.4|A computer the size of a fingernail, for a calculator.
touch|Touchscreen|1965|see|tv chip|E. A. Johnson|-2.3,52.1|Made for air traffic control.
email|Email|1971|info|net|Ray Tomlinson|-71.1,42.4|He chose the @ sign because nobody was using it.
digcam|Digital camera|1975|see|photo cpu|Steve Sasson|-77.6,43.2|Took 23 seconds. His bosses asked him to keep it quiet.
mobile|Mobile phone|1973|info|radio cpu phone|Martin Cooper|-74,40.76|Weighed over a kilo.
lion|Lithium-ion battery|1985|power|battery plastic|Goodenough, Whittingham and Yoshino|139.7,35.7|Three people on three continents, each solving a part.
gps|GPS|1978|see|sat clock2 relativ|US military|-104.5,38.8|Free for everyone since 1983.
clock2|Atomic clock|1955|see|quantum radio|Louis Essen|-0.34,51.42|Loses a second in millions of years.
print3|3D printer|1984|mat|laser cpu|Chuck Hull|-118.1,34.1|Built from light and liquid plastic.
web|World Wide Web|1989|info|net mouse|Tim Berners-Lee|6.05,46.23|His boss wrote “vague but exciting” on the proposal.
wifi|Wi-Fi|1997|info|radio net chip|CSIRO and others|151.1,-33.8|Part of the maths came from looking for black holes.
bluetooth|Bluetooth|1999|info|radio chip|Jaap Haartsen and team|13.2,55.7|Named after a Viking king.
search|Web search|1998|info|web|Larry Page and Sergey Brin|-122.2,37.4|Counted links as votes.
crispr|Gene editing (CRISPR)|2012|body|dna|Charpentier and Doudna|-122.3,37.9|Borrowed from the way bacteria remember viruses.
smart|Smartphone|2007|comp|mobile touch digcam gps wifi web lion led|Apple team, after many others|-122,37.3|Hardly anything in it was new. Putting it together was.
deep|Deep learning|2012|comp|ai1 gpu search|Hinton, Krizhevsky and Sutskever|-79.4,43.7|Old idea, big data, gaming chips.
gpu|Graphics chip|1999|comp|cpu tv|Nvidia team|-121.9,37.4|Made for games, and turned out to be good at thinking.
mrna|mRNA vaccine|2020|body|vaccine dna|Karikó, Weissman and many others|8.27,50|Thirty years of being ignored, and then eleven months.
llm|AI you can talk to|2022|comp|deep web info2|Many teams|-122.4,37.8|Learnt from a large part of what people have written down.
`;
/* Positions: x and y in the machine, then x and y on the map (generated) */
const POS={"fire":[0,-131,1027.9,762.2],"rope":[46,-171,944.8,266.6],"sew":[92,161,1349.6,221.8],"pottery":[138,-211,1559.3,377.8],"farm":[184,239,1128.6,316.2],"beer":[230,200,1109.4,350.4],"weave":[276,161,1106.6,309.4],"copper":[322,-202,1030.3,268.6],"wheel":[368,-70,1164.7,357.3],"sail":[414,-109,1089.4,391.6],"write":[460,-30,1167.8,355.2],"glass":[506,-251,1157.4,336.7],"lock":[552,158,1150.8,323],"iron":[598,-213,1100.3,295.8],"lens":[644,52,1150.8,323],"crank":[690,-97,1087.9,357.3],"concrete":[736,-175,986,282.8],"antik":[782,92,1044.5,323.7],"watermill":[828,-136,1073.7,295.8],"paper":[874,-49,1528,332.6],"steel":[920,-203,1360.5,487.6],"print1":[966,-9,1509.6,334.7],"windmill":[1012,-124,1256.2,343.6],"powder":[1058,-163,1509.6,334.7],"compass":[1104,103,1537.9,331.3],"clock":[1150,64,920.7,215.9],"specs":[1196,23,975,270.6],"press":[1242,-40,964.3,228.4],"micro":[1288,138,941.1,218.5],"tele":[1334,62,941.1,218.5],"calc":[1380,21,927.9,232.4],"vacuum":[1426,100,981.1,214.6],"steam":[1472,-151,913,212],"thermo":[1518,61,947.8,212.6],"rod":[1564,-189,520.2,295.8],"watt":[1610,-112,904.2,190.2],"balloon":[1656,-72,945.4,260.5],"vaccine":[1702,132,910.9,217.3],"battery":[1748,-152,968.3,260.5],"loom":[1794,27,946.1,256.5],"can":[1840,175,933.3,237.1],"train":[1886,-93,916.9,199],"photo":[1932,87,946.7,249.8],"magnet":[1978,-140,922.4,218.5],"engine":[2024,27,922.3,218.4],"telegraph":[2070,-37,922.4,218.3],"rubber":[2116,-227,546.7,278.8],"anaes":[2162,161,546.6,279.7],"oil":[2208,-187,1030.7,230.4],"fridge":[2254,201,1692.2,831.3],"germ":[2300,121,904.2,190.2],"dynamite":[2346,-147,975.2,206.1],"phone":[2392,-53,546.6,279.7],"icengine":[2438,-204,957.8,222.5],"sound":[2484,-14,526.1,291.7],"bulb":[2530,-128,526.1,291.7],"grid":[2576,-166,527.9,291],"bike":[2622,-90,915.9,212.6],"car":[2668,-52,965.5,231.7],"wave":[2714,93,964.9,235.1],"cinema":[2760,53,946.4,256.8],"radio":[2806,-12,979.7,265.9],"xray":[2852,135,972.6,229.8],"plane":[2898,-100,510.3,323],"valve":[2944,30,922.4,218.4],"plastic":[2990,-208,528.8,289.6],"fertil":[3036,171,964.9,235.1],"relativ":[3082,120,990,212],"quantum":[3128,82,973.1,218.5],"tv":[3174,43,922.4,218.5],"rocket":[3220,-102,542.4,280.8],"penic":[3266,149,922.2,218.4],"radar":[3312,89,917.9,213.9],"turing":[3358,-12,923.9,213.9],"jet":[3404,-92,917.4,212.6],"nuke":[3450,-135,458.4,283.5],"eniac":[3496,26,520.1,296.1],"micwave":[3542,199,546,279.4],"trans":[3588,65,525.8,291],"info2":[3634,-28,525.8,291],"dna":[3680,150,923.9,213.9],"solar":[3726,-140,525.8,291],"clock2":[3772,85,921.3,219.1],"box":[3818,-61,527.4,291],"sat":[3864,-100,1248.5,255.8],"chip":[3910,35,390.2,344.3],"ai1":[3956,-4,518.1,279.4],"laser":[4002,74,273.3,336.7],"pill":[4048,155,542.6,280.1],"led":[4094,-125,521.5,275.4],"touch":[4140,114,911.8,214.6],"fibre":[4186,-49,923.8,216.7],"mouse":[4232,29,263.4,312.8],"net":[4278,-9,275.2,336],"cpu":[4324,67,264.7,313.5],"email":[4370,-46,546.5,279.4],"mobile":[4416,-85,528,290.6],"digcam":[4462,108,514,274],"mri":[4508,147,917.9,209],"gps":[4554,68,361.5,303.9],"print3":[4600,-190,276.8,336],"lion":[4646,-146,1673.3,325.1],"web":[4692,-71,952.6,253.6],"wifi":[4738,-107,1739.9,801.9],"search":[4784,-1,263.1,313.5],"bluetooth":[4830,-36,988.8,191.2],"gpu":[4876,109,264.7,313.5],"smart":[4922,35,263.9,314.2],"crispr":[4968,171,264,310.1],"deep":[5014,72,505.7,270.6],"mrna":[5060,132,964.3,228.4],"llm":[5106,26,263.2,310.7]};
