/* One family per line: id | name | years | where it ruled | story | rulers
   Where: country codes joined by +, * = only part of that country, then :from-to if different. Negative years are BC. "n" = still reigning. */
const DYN=`
sumer|Kings of Sumer|-2900--2334|IQ|The first kings we know by name ruled walled cities such as Ur and Uruk. Their list of rulers claims that the earliest reigned for thousands of years.|Gilgamesh,-2700,-2600,a king of Uruk who became the hero of the oldest great story;Enheduanna’s forebears,-2500,-2334,rulers of rival cities
early|First pharaohs of Egypt|-3100--2686|EG|Upper and Lower Egypt became one kingdom, usually credited to a king called Narmer or Menes.|Narmer,-3100,-3050,shown wearing the crowns of both halves of Egypt;Merneith,-2970,-2960,possibly the first woman to rule a country
oldk|Pyramid kings of the Old Kingdom|-2686--2181|EG|Four dynasties of god-kings who could put thousands of people to work on one tomb.|Djoser,-2670,-2650,built the first pyramid;Khufu,-2589,-2566,built the Great Pyramid;Pepi II,-2278,-2216,may have reigned for over 60 years
libyan|Libyan kings of Egypt|-943--716|EG|Families of Libyan soldiers who had settled in the Delta, then took the throne.|Shoshenq I,-943,-922,probably the Shishak of the Bible;Osorkon II,-872,-837,built a great festival hall at Bubastis
e17|17th Dynasty of Thebes|-1580--1550|EG*|Southern kings who began the war to drive out the Hyksos.|Seqenenre Tao,-1560,-1555,his mummy still shows the axe wounds;Ahhotep,-1560,-1530,a queen buried with medals for bravery
nect|30th Dynasty of Egypt|-380--343|EG|The last Egyptian-born pharaohs until modern times.|Nectanebo I,-380,-362,began a building boom;Nectanebo II,-360,-342,fled south from the Persians
repub|The Roman Republic|-509--27|IT*:-509--264 IT:-264--27 ES*:-206--27 TN*:-146--27 GR+MK:-146--27 AL:-168--27 TR*:-133--27 FR*:-121--50 FR+BE+LU:-50--27 SY:-63--27 CY:-58--27 PT*+HR*:-130--27 LY*:-74--27 DZ*:-46--27 CH:-50--27|Not a family and not a crown. Two elected consuls shared power for a year at a time, so that nobody could be king. It conquered the Mediterranean and then lost itself in civil war.|Scipio Africanus,-205,-201,beat Hannibal;Cicero,-63,-63,saved it once with a speech;Julius Caesar,-49,-44,made himself dictator and was murdered for it|r
calak|Snake kings of Calakmul (Maya)|520-736|MX*+GT*|The Kaanul family used a snake’s head as its emblem and surrounded its rival, Tikal, with allies.|Yuknoom the Great,636,686,the strongest Maya king of his century;Lady K’abel,672,692,a warrior queen who ruled El Perú for the family
yaxch|Maya kings of Yaxchilan|359-808|MX*|A river city remembered for its carved door beams.|Itzamnaaj Bahlam III,681,742,a conqueror into old age;Lady Xook,681,749,shown drawing her own blood to call an ancestor
mayapan|Cocom lords of Mayapan|1220-1441|MX*|The last capital to hold northern Yucatán together. A rival family killed nearly all of them in one night.|The Cocom lords,1220,1441,kept other noble families in the city as hostages
kiche|K’iche’ Maya kings|1225-1524|GT*|Highland kings whose people wrote the Popol Vuh, the great Maya story of creation.|K’iq’ab,1425,1475,the largest kingdom in the highlands;Tecún Umán,1524,1524,fell fighting the Spanish and is Guatemala’s national hero
athens|Tyrants of Athens (Peisistratids)|-561--510|GR*|The one family that ruled Athens alone. Throwing them out led to democracy.|Peisistratos,-561,-527,popular, and he paid for the arts;Hippias,-527,-510,thrown out
syrac|Greek tyrants of Syracuse|-485--212|IT*|Rulers of the richest Greek city in the west, on Sicily.|Dionysius I,-405,-367,hung a sword over Damocles;Hiero II,-270,-215,employed Archimedes
epirus|Kings of Epirus|-370--232|GR*+AL*|A family who claimed Achilles as an ancestor.|Olympias,-357,-316,mother of Alexander the Great;Pyrrhus,-297,-272,won battles at such a cost that we still say “Pyrrhic victory”
kings3|The Three Kingdoms|220-266|CN|Three families, Wei, Shu and Wu, each claimed all of China. The wars became one of the great Chinese novels.|Cao Pi,220,226,ended the Han;Liu Bei,221,223,the hero of the novel;Sun Quan,229,252,held the south
south|Southern Dynasties|420-589|CN*|Four short-lived families in Nanjing while nomads held the north.|Wu of Liang,502,549,gave himself to a monastery, and his ministers had to buy him back
fivedy|Five Dynasties and Ten Kingdoms|907-960|CN|Five families in 53 years in the north, and a patchwork in the south.|Li Cunxu,923,926,a warrior who preferred acting
rouran|Rouran khagans|402-552|MN|The first rulers known to use the title khagan, or great khan.|Shelun,402,410,the founder
oirat|Oirat and Dzungar rulers|1439-1758|MN*:1439-1691 CN*+KZ*:1634-1758|Western Mongols who were not of Genghis’s line and spent centuries fighting those who were.|Esen Taishi,1439,1455,captured a Ming emperor in battle;Galdan,1671,1697,fought the Qing for Mongolia
nborj|Later Mongol khans|1368-1634|MN|Genghis’s descendants, pushed back to the steppe, still claimed to be emperors.|Mandukhai,1470,1510,a queen who rode to war and reunited the Mongols;Dayan Khan,1479,1517,her husband, crowned as a child;Ligdan,1604,1634,the last
akkad|House of Sargon (Akkad)|-2334--2154|IQ SY*|Often called the first empire: one family ruling many peoples and languages.|Sargon,-2334,-2279,rose from cupbearer to conqueror;Naram-Sin,-2254,-2218,declared himself a god
elam|Kings of Elam|-2600--539|IR*|A long line of families in south-west Iran, rivals of Babylon for two thousand years.|Untash-Napirisha,-1275,-1240,built the ziggurat of Chogha Zanbil
ur3|Third Dynasty of Ur|-2112--2004|IQ|Remembered for careful record-keeping, great ziggurats and one of the oldest written law codes.|Ur-Nammu,-2112,-2095,his name is on that law code;Shulgi,-2094,-2047,boasted that he could run 100 miles
midk|Middle Kingdom pharaohs|-2055--1650|EG|Families from Thebes put Egypt back together after a century of rivals.|Mentuhotep II,-2055,-2004,reunited Egypt;Senusret III,-1870,-1831,pushed south into Nubia;Sobekneferu,-1806,-1802,the first pharaoh we can be sure was a woman
baby|Hammurabi’s dynasty of Babylon|-1894--1595|IQ SY*:-1760--1595|A small city’s ruling family took over all of Mesopotamia, then lost it within a few generations.|Hammurabi,-1792,-1750,set down 282 laws in stone
hitt|Hittite Great Kings|-1650--1178|TR SY*:-1350--1178|Rivals of Egypt with an early skill in iron. They signed the oldest peace treaty whose text survives, with Ramesses II.|Suppiluliuma I,-1344,-1322,built the empire;Puduhepa,-1267,-1230,a queen who wrote to pharaohs as an equal
hyk|The Hyksos|-1650--1550|EG*|Rulers of foreign origin who took the Nile Delta and brought the horse-drawn chariot.|Khyan,-1610,-1580,his name turns up as far away as Crete
kass|Kassite kings of Babylon|-1595--1155|IQ|The longest-ruling dynasty that Babylon ever had.|Burna-Buriash II,-1359,-1333,complained to the pharaoh about the quality of his gold
shang|Shang|-1600--1046|CN*|The first Chinese dynasty that left writing, scratched on bones to ask the ancestors for advice.|Wu Ding,-1250,-1192,his questions fill thousands of bones;Fu Hao,-1220,-1200,his wife and a general
mycen|Mycenaean kings|-1600--1100|GR|The palace rulers behind the legends of Agamemnon and Troy.|The lord of Mycenae,-1550,-1500,buried in a gold mask
e18|18th Dynasty of Egypt|-1550--1292|EG SD*:-1500--1292 IL+PS+LB:-1457--1292 SY*:-1457--1330|Egypt’s richest and best-known family drove out the Hyksos and built an empire.|Hatshepsut,-1479,-1458,ruled as king and sent ships to Punt;Thutmose III,-1458,-1425,fought about 17 campaigns;Akhenaten,-1353,-1336,tried to replace all the gods with one;Tutankhamun,-1332,-1323,became famous for his untouched tomb
rame|The Ramesses family|-1292--1077|EG SD*:-1292--1077 IL+PS:-1292--1150|Eleven kings took the name Ramesses, hoping for the luck of the second.|Ramesses II,-1279,-1213,reigned 66 years and had around 100 children;Ramesses III,-1186,-1155,beat the Sea Peoples and was murdered in a palace plot
kush|Kings and queens of Kush|-1070-350|SD EG:-747--656|Nubian rulers who conquered Egypt itself, and later built more pyramids than the Egyptians did.|Piye,-747,-714,took Egypt;Taharqa,-690,-664,built across both lands;Amanirenas,-40,-10,a one-eyed queen who fought Rome to a treaty
zhou|Zhou|-1046--256|CN*|China’s longest dynasty. It gave the idea that heaven withdraws its support from bad rulers.|King Wu,-1046,-1043,overthrew the Shang;King Ping,-770,-720,moved east as royal power faded
david|House of David|-1000--586|IL*+PS*|Kings of Judah. A stone found at Tel Dan names the family about a century after David’s time.|David,-1000,-970,known mostly from the Bible;Hezekiah,-715,-686,held out against Assyria;Josiah,-640,-609,reformed the religion
assy|Kings of Assyria|-911--609|IQ SY:-732--609 LB:-732--609 IL+PS:-722--609 EG:-671--655 TR*:-740--612|A military machine with a taste for libraries, gardens and frightening art.|Tiglath-Pileser III,-745,-727,built a standing army;Sennacherib,-705,-681,made Nineveh the greatest city of its day;Ashurbanipal,-669,-631,collected over 30000 clay tablets
sparta|Two royal houses of Sparta|-900--192|GR*|Sparta always had two kings at once, from two families, so that each could check the other.|Leonidas I,-489,-480,died at Thermopylae;Cleomenes III,-235,-222,tried to share out the land
sheba|Kings of Sheba|-800-275|YE|Lords of the incense trade, builders of the great dam at Marib.|Karib’il Watar,-685,-670,united much of Yemen
media|Kings of the Medes|-678--550|IR|A people of western Iran who helped to destroy Assyria.|Cyaxares,-625,-585,took Nineveh with Babylon’s help
romek|Kings of Rome|-753--509|IT*|Seven kings, half legend. Romans hated the memory so much that later emperors avoided the word “king”.|Romulus,-753,-716,the founder in legend;Tarquin the Proud,-535,-509,thrown out
argead|Argeads of Macedon|-700--309|GR:-338--309 MK TR:-334--309 EG:-332--309 SY+LB+IL+PS+JO:-332--311 IQ:-331--312 IR:-330--312 AF+TJ*+UZ*+TM*:-329--312 PK*:-326--317|A minor royal house on the edge of Greece conquered the Persian empire in ten years, then died out within fifteen.|Philip II,-359,-336,built the army;Alexander the Great,-336,-323,never lost a battle and died at 32
saite|Saite pharaohs|-664--525|EG|The last great family of Egyptian-born pharaohs.|Psamtik I,-664,-610,reunited Egypt;Necho II,-610,-595,sent a fleet that may have sailed round Africa
nbab|Nebuchadnezzar’s Babylon|-626--539|IQ SY+LB+IL+PS+JO*:-604--539|A short, dazzling revival that covered the city gates in blue tiles.|Nebuchadnezzar II,-605,-562,rebuilt Babylon and destroyed Jerusalem;Nabonidus,-556,-539,dug up old temples to study them
yamato|Imperial House of Japan|500-n|JP KR+KP:1910-1945 TW:1895-1945|The oldest reigning family in the world. Tradition begins it in 660 BC; historians are confident from around AD 500. For most of that time others held the real power.|Suiko,593,628,the first empress on record;Meiji,1867,1912,took back power from the shoguns;Hirohito,1926,1989,gave up his claim to be divine;Naruhito,2019,n,the present emperor
achae|Achaemenids of Persia|-550--330|IR IQ+SY+LB+IL+PS+JO*:-539--330 TR:-546--334 EG:-525--404/-343--332 AF+PK*:-518--330 TM*+UZ*+TJ*:-530--330 AM+AZ*:-530--330 CY:-526--333 BG*:-513--479 KW:-539--330|Ruled perhaps the largest share of humanity of any empire, with royal roads, standard coins and local customs left mostly alone.|Cyrus the Great,-559,-530,let exiled peoples go home;Darius I,-522,-486,organised the empire;Xerxes I,-486,-465,burned Athens and went home
nanda|Nanda|-345--322|IN*|A low-born family in the east of India whose army was big enough to turn Alexander’s soldiers back.|Mahapadma Nanda,-345,-329,conquered the kingdoms of the Ganges
maurya|Maurya|-321--185|IN PK+AF*:-305--200 BD:-300--185 NP*:-260--185|The first family to rule most of the Indian subcontinent.|Chandragupta,-321,-297,took elephants to war;Ashoka,-268,-232,horrified by his own conquest, he preached non-violence on pillars across India
ptol|Ptolemies|-305--30|EG CY:-294--58 LY*:-300--96 IL+PS+LB:-301--198|A Macedonian general’s family who ruled as pharaohs, married their siblings and collected the world’s books at Alexandria.|Ptolemy I,-305,-282,founded the Library;Arsinoe II,-279,-268,ruled beside her brother;Cleopatra VII,-51,-30,the last, and the first of them to learn Egyptian
seleu|Seleucids|-312--63|SY IQ:-312--141 IR:-312--148 TR*:-281--188 AF*:-312--255 TM*:-312--247 LB+IL+PS:-198--141|Heirs to the largest piece of Alexander’s empire, and to too many borders.|Seleucus I,-305,-281,swapped provinces for 500 war elephants;Antiochus III,-223,-187,rebuilt it and lost to Rome
antig|Antigonids of Macedon|-276--168|GR*+MK|The family that held Alexander’s homeland until Rome took it.|Philip V,-221,-179,lost to the legions
attal|Attalids of Pergamon|-282--133|TR*|Bankers turned kings. The last left his kingdom to Rome in his will.|Eumenes II,-197,-159,built a library to rival Alexandria;Attalus III,-138,-133,preferred gardening
bactr|Greek kings of Bactria|-256--10|AF:-256--125 UZ*+TJ*:-256--125 PK*:-180--10|Greek-speaking rulers in Central Asia, cut off from Greece and minting superb coins.|Menander,-155,-130,remembered in a Buddhist book of questions
parth|Arsacids of Parthia|-247-224|TM:-238-224 IR:-148-224 IQ:-141-224 AM*:12-224|Horse-archer kings who stopped Rome in the east for three centuries.|Mithridates I,-171,-132,made it an empire;Orodes II,-57,-37,destroyed the army of Crassus
anura|Kings of Anuradhapura|-437-1017|LK|Several families in one ancient capital with vast reservoirs. The early dates come from a chronicle.|Devanampiya Tissa,-247,-207,welcomed Buddhism;Kashyapa,477,495,built a palace on top of Sigiriya rock
qin|Qin|-221--206|CN|One king conquered all the others and called himself First Emperor. His dynasty lasted 15 years, and his standards for writing and weights lasted much longer.|Qin Shi Huang,-221,-210,buried with a clay army
han|Han|-202-220|CN VN*:-111-220 KP*:-108-220|Four centuries that shaped China so deeply that its largest people still call themselves Han.|Gaozu,-202,-195,born a peasant;Wu,-141,-87,opened the Silk Road;Wang Mang,9,23,a usurper in the middle
xiong|Chanyus of the Xiongnu|-209-93|MN|The first great steppe empire, and the reason for many of China’s walls.|Modu,-209,-174,made the Han send him silk and princesses
artax|Artaxiads of Armenia|-190-12|AM TR*:-95--66 SY*:-83--69|For a moment, the strongest kingdom between Rome and Parthia.|Tigranes the Great,-95,-55,styled himself King of Kings
himyar|Himyar|-110-525|YE|South Arabian kings whose rulers turned to Judaism before the coming of Islam.|Dhu Nuwas,517,525,the last
satav|Satavahana|-100-220|IN*|Kings of the Deccan who often named themselves after their mothers.|Gautamiputra Satakarni,106,130,the greatest of them
jclau|Julio-Claudians of Rome|-27-68|IT+FR+ES+PT+GR+TR*+CH+BE+HR+AL+MK+ME+BA+SI+CY+SY+LB+TN+LY+EG IL+PS:6-68 AT+RS*+HU*:-9-68 BG:46-68 DZ:-27-68 MA*:42-68 GB*:43-68 LU:-27-68|Rome went back to one-man rule while pretending that it had not.|Augustus,-27,14,the first emperor;Caligula,37,41,murdered by his guards;Claudius,41,54,invaded Britain;Nero,54,68,the last of the family
goguryeo|Goguryeo|-37-668|KP|A tough northern kingdom that beat off invasions from Sui China.|Gwanggaeto,391,413,his deeds cover a six-metre stone
silla|Silla|-57-935|KR KP*:668-935|One of Korea’s three kingdoms, and the one that united most of the peninsula.|Seondeok,632,647,a ruling queen who built an observatory;Munmu,661,681,completed unification
baekje|Baekje|-18-660|KR*|The seafaring kingdom that carried Buddhism to Japan.|Geunchogo,346,375,its greatest warrior king
kushan|Kushans|30-375|AF+PK UZ*+TJ*:30-300 IN*:60-300|Nomads who settled on the Silk Road and put Greek, Persian and Indian gods on the same coins.|Kanishka,127,150,spread Buddhism towards China
flav|Flavians of Rome|69-96|IT+FR+ES+PT+GR+TR+CH+BE+LU+HR+AL+MK+ME+BA+SI+CY+SY+LB+TN+LY+EG+IL+PS+AT+RS*+HU*+BG+DZ+MA*+GB*|A practical army family who tidied up after Nero.|Vespasian,69,79,taxed the public toilets;Titus,79,81,opened the Colosseum;Domitian,81,96,murdered in his palace
antonine|The adoptive emperors of Rome|96-192|IT+FR+ES+PT+GR+TR+CH+BE+LU+HR+AL+MK+ME+BA+SI+CY+SY+LB+TN+LY+EG+IL+PS+AT+RS+HU*+BG+DZ+MA*+GB* RO:106-192 JO:106-192 IQ:116-117 AM:114-118|Childless emperors adopted the best man they could find. It worked until one had a son.|Trajan,98,117,took the empire to its largest size;Hadrian,117,138,built a wall to stop it growing;Marcus Aurelius,161,180,wrote philosophy in his tent;Commodus,180,192,fought as a gladiator
sever|Severans of Rome|193-235|IT+FR+ES+PT+GR+TR+CH+BE+LU+HR+AL+MK+ME+BA+SI+CY+SY+LB+TN+LY+EG+IL+PS+JO+AT+RS+HU*+BG+DZ+MA*+GB*+RO|A family from Libya and Syria, often run by its women.|Septimius Severus,193,211,born in Leptis Magna;Julia Domna,193,217,an empress who gathered philosophers;Caracalla,211,217,made nearly all free people citizens
aksum|Kings of Aksum|100-940|ET*+ER YE:525-570|A trading power on the Red Sea with its own gold coins and giant stone towers.|Ezana,325,360,made his kingdom Christian;Kaleb,514,542,crossed the sea to take Yemen
champa|Champa|192-1832|VN*|Hindu, and later partly Muslim, sea-kings of the central Vietnamese coast.|Che Bong Nga,1360,1390,sacked Hanoi three times
sasan|Sasanians of Persia|224-651|IR IQ BH+KW*:240-633 AZ:252-651 AM*:428-651 TM*+AF*:230-651 AE*+OM*:240-630 YE:570-628 EG:619-628|Rome’s equal for four hundred years, with fire temples, polo and silk.|Shapur I,240,270,captured a Roman emperor alive;Khosrow I,531,579,welcomed the philosophers whom Athens had closed out;Boran,630,631,a queen in the chaos at the end
soldier|Soldier emperors of Rome|235-305|IT+FR+ES+PT+GR+TR+CH+BE+LU+HR+AL+MK+ME+BA+SI+CY+SY+LB+TN+LY+EG+IL+PS+JO+AT+RS+HU*+BG+DZ+MA*+GB* RO:235-275|Not a family at all. Around twenty-five men in fifty years, most raised and then killed by their own troops.|Aurelian,270,275,put the pieces back together;Diocletian,284,305,split the job in four and retired to grow cabbages|x
jin|Jin|266-420|CN|Reunited China after the Three Kingdoms, then lost the north to a family civil war and invasion.|Wu,266,290,had so many consorts that he let a goat cart choose
pallava|Pallavas|275-897|IN*|South Indian kings whose rock-cut temples and script travelled across South-east Asia.|Narasimhavarman I,630,668,built at Mahabalipuram
yax|Maya kings of Copán|426-822|HN*+GT*|One altar shows all sixteen kings of the family sitting in a ring, passing on power.|Yax K’uk’ Mo’,426,437,the founder;18 Rabbit,695,738,captured by a smaller neighbour
tikal|Maya kings of Tikal|90-869|GT|More than thirty rulers of one of the largest Maya cities.|Jasaw Chan K’awiil,682,734,beat the great rival, Calakmul
palen|Maya kings of Palenque|431-799|MX*|A small kingdom with some of the finest Maya art.|Pakal the Great,615,683,crowned at 12 and reigned 68 years;Yohl Ik’nal,583,604,a ruling queen
gupta|Gupta|319-550|IN BD*:350-550|A rich age for Sanskrit poetry, mathematics and astronomy.|Samudragupta,335,375,a conqueror who played the lute;Chandragupta II,375,415,the high point
const|House of Constantine|305-363|IT+FR+ES+PT+GR+TR+CH+BE+LU+HR+AL+MK+ME+BA+SI+CY+SY+LB+TN+LY+EG+IL+PS+JO+AT+RS+HU*+BG+DZ+MA*+GB*|Moved Rome’s centre east and ended the persecution of Christians.|Constantine the Great,306,337,founded Constantinople;Julian,361,363,tried to bring the old gods back
theod|Houses of Valentinian and Theodosius|364-455|IT GR+TR+BG+CY+SY+LB+EG+IL+PS+JO+AL+MK FR+ES+PT:364-418 GB*:364-410 TN+LY:364-435 DZ*:364-435 HR+BA+RS+ME+SI+AT+CH:364-430|The last families to rule both halves of the empire.|Theodosius I,379,395,made Christianity the state religion;Galla Placidia,425,437,captured by Goths, then ruled the west;Pulcheria,414,453,the real power in Constantinople
arsarm|Arsacids of Armenia|52-428|AM|A branch of the Parthian royal house, and the first to make a whole kingdom Christian.|Tiridates III,298,330,converted at the start of the 300s
sayfawa|Sayfawa of Kanem-Bornu|1075-1846|TD*+NG*:1075-1846|One family beside Lake Chad for almost eight hundred years.|Dunama Dabbalemi,1210,1259,ruled the desert trade;Idris Alooma,1571,1603,reformed the army with guns
licch|Licchavi of Nepal|400-750|NP|Made the Kathmandu Valley a centre of art between India and Tibet.|Manadeva,464,505,left the first dated inscription
wei|Northern Wei|386-535|CN*|A steppe family who learned Chinese ways and carved whole cliffs into Buddhas.|Xiaowen,471,499,ordered his nobles to change their names
visig|Visigoths of Spain|418-711|ES PT:585-711 FR*:418-507|Goths who took a Roman province. Their crown was usually elected and often stolen.|Euric,466,484,broke with Rome;Reccared,586,601,turned Catholic
vandal|Vandal kings (Hasding)|435-534|TN DZ*:435-534 LY*:455-534|Marched from Europe to Africa and built a pirate navy.|Genseric,428,477,sacked Rome by sea
leo|House of Leo, Constantinople|457-518|TR+GR+BG+CY+SY+LB+EG+IL+PS+JO+AL+MK|Kept the east alive while the west fell.|Zeno,474,491,thrown out and came back;Anastasius I,491,518,left a full treasury
ostro|Amal kings of the Ostrogoths|493-553|IT HR+BA*+SI:493-535|Goths who ruled Italy through Roman officials.|Theodoric the Great,493,526,built at Ravenna;Amalasuntha,526,535,a scholar queen, murdered in her bath
mero|Merovingians|481-751|FR+BE+LU CH*:534-751 NL*+DE*:500-751|Long-haired kings of the Franks. By the end they reigned and their managers ruled.|Clovis I,481,511,was baptised and united the Franks;Dagobert I,629,639,the last with real power
wessex|House of Wessex|519-1066|GB*:519-1013/1042-1066|Kings of one small realm who ended up inventing England.|Alfred the Great,871,899,held off the Vikings;Athelstan,924,939,first king of all the English;Edward the Confessor,1042,1066,died without an heir
justin|House of Justinian|518-602|TR+GR+BG+CY+SY+LB+EG+IL+PS+JO+AL+MK+RS* IT:540-602 TN+LY:534-602 ES*:552-602|A peasant’s nephew and an actress tried to put the Roman Empire back together.|Justinian I,527,565,rewrote Roman law and built Hagia Sophia;Theodora,527,548,saved his throne by refusing to run
chaluk|Chalukyas|543-753|IN*|Rulers of the Deccan who stopped the great northern king Harsha.|Pulakeshin II,610,642,received envoys from Persia
ashina|Ashina, khagans of the Türks|552-744|MN+KZ+KG UZ*:560-740|Former ironworkers who built the first empire to call itself Turkic.|Bumin,552,552,broke free;Bilge,716,734,left the oldest long texts in Turkic
lomb|Kings of the Lombards|568-774|IT|The reason a part of Italy is called Lombardy.|Rothari,636,652,wrote down the law;Liutprand,712,744,the strongest
sui|Sui|581-618|CN VN*:602-618|Reunited China after centuries, dug the Grand Canal and exhausted everyone.|Wen,581,604,the unifier;Yang,604,618,overspent it all
pandya|Pandyas|600-1345|IN*|Kings of Madurai in the far south, rich from pearls and horses.|Jatavarman Sundara,1251,1268,covered a temple roof with gold
vardh|House of Harsha|606-647|IN*|One brilliant reign, described by a visiting Chinese monk.|Harsha,606,647,wrote plays between campaigns
heracl|House of Heraclius|610-711|TR+GR+CY IT*:610-711 SY+LB+IL+PS+JO:610-638 EG:610-641 TN:610-698 LY:610-643|Saved the empire from Persia and then lost most of it to the Arabs.|Heraclius,610,641,won and lost everything;Justinian II,685,711,came back with a golden nose
yarlung|Yarlung kings of Tibet|618-842|CN*+NP*+BT|United the high plateau and once took the Chinese capital.|Songtsen Gampo,618,650,brought in writing and Buddhism;Trisong Detsen,755,797,founded the first monastery
tang|Tang|618-907|CN VN*:618-907|A confident, cosmopolitan age of poetry, polo and foreign fashions.|Taizong,626,649,killed his brothers and governed brilliantly;Wu Zetian,690,705,the only woman to rule China as emperor;Xuanzong,712,756,lost his heart and nearly his empire
rashid|The first four caliphs|632-661|SA+YE+OM+AE+QA+BH+KW IQ:637-661 SY+LB+IL+PS+JO:638-661 EG:641-661 IR:642-661 AM+AZ:645-661|Companions of Muhammad, chosen rather than born to it. Arguments about who should have come next still divide Sunni and Shia.|Abu Bakr,632,634,the first;Umar,634,644,took Jerusalem and Persia;Uthman,644,656,standardised the Quran;Ali,656,661,Muhammad’s cousin and son-in-law|x
umayy|Umayyads|661-750|SY+LB+IL+PS+JO+SA+YE+OM+AE+QA+BH+KW+IQ+IR+EG+AM+AZ LY:670-750 TN:698-750 DZ:700-750 MA:709-740 ES+PT:711-750 PK*:712-750 AF*+TM+UZ*:705-750 GE*:661-750|The first hereditary caliphs ruled from Spain to the Indus out of Damascus.|Muawiya I,661,680,made the caliphate a family business;Abd al-Malik,685,705,built the Dome of the Rock
srivi|Sailendra kings of Srivijaya|680-1025|ID+MY*+SG|Controlled the sea lane that every ship between India and China had to use.|Balaputra,850,870,paid for a monastery in India
isaur|Isaurians (Syrian dynasty)|717-802|TR+GR* IT*:717-751|Beat back a great Arab siege and banned religious images.|Leo III,717,741,used Greek fire;Irene,797,802,blinded her son and called herself emperor
uyghur|Uyghur khagans|744-840|MN|Allies of the Tang who took a Persian religion as their own.|Bögü,759,779,converted to Manichaeism
abbas|Abbasids|750-1258|IQ SY+LB+IL+PS+JO:750-878/905-945 EG:750-868/905-935 SA+YE*:750-900 IR:750-861 KW+BH*+QA*:750-890 AM+AZ:750-860 TM+UZ*+AF*:750-819 PK*:750-861 TN:750-800 DZ*:750-776 LY:750-800|Built Baghdad, where scholars translated the world’s books. For their last three centuries others gave the orders.|al-Mansur,754,775,founded Baghdad;Harun al-Rashid,786,809,the caliph of the Arabian Nights;al-Ma’mun,813,833,paid for the House of Wisdom
palas|Palas|750-1161|IN*+BD|A Buddhist dynasty of Bengal, said to have been chosen to end a time of chaos.|Gopala,750,770,the one they chose;Dharmapala,770,810,founded great universities
rashtra|Rashtrakutas|753-982|IN*|Cut an entire temple at Ellora out of one hill, from the top down.|Krishna I,756,774,began that temple;Amoghavarsha,814,878,a poet king
carol|Carolingians|751-987|FR+BE+NL+LU DE:751-911 CH+AT:751-911 IT:774-888 SI*:788-900 ES*:801-987|Managers who replaced their own kings and revived the title of Roman emperor in the west.|Pepin the Short,751,768,deposed the last Merovingian;Charlemagne,768,814,crowned emperor in 800;Charles the Bald,843,877,got the part that became France
cordoba|Umayyads of Córdoba|756-1031|ES PT:756-1031 MA*:931-1000|One prince escaped a massacre in Damascus and founded a kingdom in Spain.|Abd al-Rahman I,756,788,the survivor;Abd al-Rahman III,912,961,made Córdoba the largest city in western Europe
macbulg|House of Krum|803-971|BG+MK RO*:803-971 RS*:827-971|Bulgarian rulers who adopted Christianity and, soon after, the new Slavic alphabet.|Krum,803,814,drank from an emperor’s skull;Simeon the Great,893,927,called himself emperor too
tutong|Tu’i Tonga|950-1865|TO WS*:950-1250|A sacred line whose sea empire once collected tribute across the Pacific.|‘Aho‘eitu,950,980,the founder, son of a god in tradition
idris|Idrisids|788-974|MA|Descendants of the Prophet who founded Fez and the first Moroccan state.|Idris II,803,828,made Fez his capital
aghlab|Aghlabids|800-909|TN DZ*:800-909 LY*:800-909 IT*:831-909|Great builders of mosques and water basins at Kairouan.|Ziyadat Allah I,817,838,launched the conquest of Sicily
khmer|Khmer kings of Angkor|802-1431|KH TH*:1000-1238 LA*:900-1350 VN*:802-1431|Built the largest city of the pre-industrial world, and its largest temple.|Jayavarman II,802,835,declared himself universal king;Suryavarman II,1113,1150,built Angkor Wat;Jayavarman VII,1181,1218,built hospitals and the Bayon
samanid|Samanids|819-999|UZ+TJ+TM IR*+AF:875-999|Brought Persian back as a language of poetry and science.|Ismail,892,907,rests in a famous brick tomb at Bukhara
alpin|Kings of Scots|843-1286|GB*|From Kenneth MacAlpin to the last of the direct line.|Kenneth MacAlpin,843,858,joined Picts and Scots;Macbeth,1040,1057,reigned well for 17 years;David I,1124,1153,founded towns and abbeys
trpim|Trpimirović of Croatia|845-1091|HR BA*:925-1091|The kings of medieval Croatia.|Tomislav,910,928,by tradition its first king
chola|Cholas|848-1279|IN* LK*:993-1070 MV:1000-1050|A south Indian family with a navy that raided as far as Indonesia.|Rajaraja I,985,1014,built the great temple at Thanjavur;Rajendra I,1014,1044,sent fleets across the Bay of Bengal
rurik|Rurikids|862-1598|RU UA+BY:882-1240|Descended from a Viking chief, by tradition. Their feuding branches made Russia, Ukraine and Belarus.|Volodymyr the Great,980,1015,chose Christianity for Kyiv;Yaroslav the Wise,1019,1054,married his daughters to half of Europe;Ivan the Terrible,1533,1584,the first to be crowned tsar
macedo|Macedonian dynasty|867-1056|TR+GR AL*:867-1056 IT*:876-1056 CY:965-1056 BG+MK:1018-1056 RS*:1018-1056|Byzantium’s golden age, started by a stable hand who murdered his way up.|Basil I,867,886,the stable hand;Basil II,976,1025,doubled the empire;Zoe,1028,1050,made three husbands emperor
tulun|Tulunids|868-905|EG SY*+LB+IL+PS:878-905|A governor who stopped sending the taxes home.|Ahmad ibn Tulun,868,884,built Cairo’s oldest intact mosque
fairh|House of Fairhair|872-1319|NO:872-1000/1015-1028/1035-1319 IS:1262-1319 GL*:1261-1319|Traditionally the first kings of all Norway, though the family tree was tidied up later.|Harald Fairhair,872,930,the unifier in the sagas;Olaf II,1015,1028,the country’s saint;Haakon IV,1217,1263,added Iceland and Greenland
bagrat|Bagrationi of Georgia|888-1810|GE AM*:1123-1236|Over nine centuries on one throne or several.|David the Builder,1089,1125,drove out the Seljuks;Tamar,1184,1213,a woman crowned as “king of kings”
bagarm|Bagratuni of Armenia|885-1045|AM TR*:885-1045|Their capital, Ani, was called the city of a thousand and one churches.|Ashot I,885,890,restored the kingdom;Gagik I,990,1020,the high point
arpad|Árpáds of Hungary|895-1301|HU SK*:950-1301 RO*:1000-1301 HR:1102-1301|Led the Magyars over the Carpathians and turned raiders into a kingdom.|Stephen I,1000,1038,was crowned and later made a saint;Béla IV,1235,1270,rebuilt after the Mongols
unei|High kings of Ireland|450-1171|IE|A title fought over by many families, above all the Uí Néill.|Niall of the Nine Hostages,390,405,the semi-legendary founder;Brian Boru,1002,1014,broke the Uí Néill hold
premys|Přemyslids of Bohemia|870-1306|CZ PL:1300-1306|Descended, says the legend, from a ploughman and a prophetess.|Wenceslas,921,935,the “good king” was really a duke;Ottokar II,1253,1278,the iron and golden king
castile|Kings of León, Castile and Navarre|905-1369|ES*|The Jiménez and Burgundy families pushed south for over four centuries.|Urraca,1109,1126,queen in her own right;Alfonso X,1252,1284,a scholar who ran a translation school
fatim|Fatimids|909-1171|TN:909-1048 DZ*:909-1014 EG:969-1171 LY*:909-1050 IL+PS+LB:970-1099 SY*:970-1076 SA*:970-1100|Shia caliphs who claimed descent from Muhammad’s daughter Fatima, and founded Cairo.|al-Mu’izz,953,975,moved to Egypt;Sitt al-Mulk,1021,1023,ran the state after her brother vanished
wangk|Wang kings of Goryeo|918-1392|KR+KP|The dynasty that gave Korea its English name.|Taejo,918,943,the founder;Gongmin,1351,1374,broke from the Mongols
liao|Liao (Yelü)|916-1125|CN*+MN|Khitan nomads who ran farms one way and herders another.|Abaoji,916,926,the founder;Empress Chengtian,982,1009,led armies in person
otton|Ottonians|919-1024|DE NL+LU+BE*:925-1024 AT+CH:919-1024 IT*:961-1024|Saxon dukes who became Holy Roman emperors.|Otto I,936,973,stopped the Magyar raids;Theophanu,983,991,a Byzantine princess who ruled as regent
jelling|Jelling kings of Denmark|936-1042|DK NO*:970-995/1028-1035 GB*:1013-1042 SE*:1026-1035|A North Sea empire. Bluetooth technology is named after one of them.|Harald Bluetooth,958,986,made the Danes Christian;Cnut the Great,1016,1035,ruled three kingdoms
buyid|Buyids|934-1062|IR* IQ:945-1055|Three brothers from the Caspian who ran the caliphs like employees.|Adud al-Dawla,949,983,built a great hospital in Baghdad
piast|Piasts of Poland|960-1370|PL|Poland’s founding family.|Mieszko I,960,992,was baptised in 966;Casimir the Great,1333,1370,found a Poland of wood and left it in stone
sigt|House of Munsö, Sweden|970-1060|SE*|The first kings known to have ruled both Swedes and Geats.|Eric the Victorious,970,995,won at Uppsala;Olof Skötkonung,995,1022,struck Sweden’s first coins
song|Song|960-1279|CN|Paper money, printed books, gunpowder and the best-paid civil servants in history. It lost the north in 1127.|Taizu,960,976,retired his generals over dinner;Huizong,1100,1126,a superb painter and a poor emperor
ghaz|Ghaznavids|977-1186|AF PK*:1001-1186 IR*:999-1040 TM*:999-1040|From slave soldiers to sultans, with a poet for every occasion.|Mahmud,998,1030,raided India 17 times and hosted the poet Ferdowsi
capet|Capetians|987-1328|FR|Started with little more than Paris. For 300 years they never failed to have a son.|Hugh Capet,987,996,was elected;Philip II,1180,1223,tripled the kingdom;Louis IX,1226,1270,became a saint
ly|Lý|1009-1225|VN*|Moved the capital to what is now Hanoi.|Lý Thái Tổ,1009,1028,the founder;Lý Chiêu Hoàng,1224,1225,Vietnam’s only ruling empress
pagan|Kings of Pagan|1044-1297|MM|Covered one plain with thousands of temples.|Anawrahta,1044,1077,united Burma;Kyansittha,1084,1112,the builder
tanguts|Western Xia|1038-1227|CN*|Tanguts of the desert corridor, with a script of thousands of new characters.|Li Yuanhao,1038,1048,the founder
seljuk|Great Seljuks|1037-1194|IR:1040-1194 IQ:1055-1152 TM+AZ:1040-1157 AM*:1064-1120 SY*:1079-1117 UZ*:1089-1141 AF*:1040-1150|Turkic herders who became protectors of the caliph.|Alp Arslan,1063,1072,captured a Byzantine emperor;Malik-Shah,1072,1092,paid Omar Khayyam to fix the calendar
estrid|House of Estridsen|1047-1448|DK EE*:1219-1346 NO:1380-1448 SE:1397-1448 IS+GL*:1380-1448 FI:1397-1448|Held Denmark for four centuries. One of its queens joined all of Scandinavia.|Valdemar II,1202,1241,conquered Estonia;Margaret I,1387,1412,ruled three kingdoms with no title for it
salian|Salians|1024-1125|DE+AT+CH+NL+LU+IT* CZ:1024-1125|Remembered for a fight with the popes over who picks bishops.|Henry IV,1056,1105,stood in the snow at Canossa
almorav|Almoravids|1050-1147|MA+MR*+EH DZ*:1080-1147 ES*+PT*:1090-1147|Veiled desert reformers who founded Marrakesh.|Yusuf ibn Tashfin,1061,1106,crossed into Spain;Zaynab al-Nafzawiyya,1071,1117,his wife and adviser
savoy|House of Savoy|1003-1946|IT*:1003-1861 FR*:1003-1860 IT:1861-1946 ER:1882-1941 SO*:1908-1941 LY:1911-1943 ET:1936-1941 AL:1939-1943|Alpine counts who outlasted everybody and became kings of Italy.|Victor Emmanuel II,1849,1878,first king of united Italy;Victor Emmanuel III,1900,1946,let Mussolini in
norman|House of Normandy|1066-1154|GB* FR*:1066-1144|Five generations from Viking settlers to kings of England.|William the Conqueror,1066,1087,counted every cow in Domesday Book;Matilda,1141,1148,was nearly crowned queen
hautev|Hautevilles of Sicily|1071-1194|IT* MT:1091-1194 TN*:1148-1160|Norman adventurers whose court worked in Latin, Greek and Arabic.|Roger II,1130,1154,ordered the best world map of its age
rum|Seljuks of Rum|1077-1308|TR|The Turkic sultans of Anatolia.|Kayqubad I,1220,1237,filled it with roadside inns
komnen|House of Komnenos|1081-1185|TR*+GR+BG+MK+AL+CY RS*:1081-1185|A late recovery for Byzantium, told by a daughter who wrote history.|Alexios I,1081,1118,asked for help and got the Crusades;Manuel I,1143,1180,overreached
khwar|Khwarazmshahs|1077-1231|UZ*+TM IR:1194-1220 AF*+TJ*:1200-1220|Had just won a huge empire when they killed Genghis Khan’s ambassadors.|Muhammad II,1200,1220,made that mistake
barcel|House of Barcelona (Aragon)|1137-1410|ES* IT*:1282-1410|A sea power of merchants with an early parliament.|James I,1213,1276,took Majorca and Valencia;Peter IV,1336,1387,wrote rules for everything
hohens|Hohenstaufen|1138-1254|DE+AT+CH+NL+LU+CZ+IT*|Emperors who fought the popes and the cities of Italy, and lost both.|Frederick Barbarossa,1152,1190,drowned on crusade;Frederick II,1212,1250,spoke six languages and wrote a book on falcons
jerus|Crusader kings of Jerusalem|1099-1291|IL+PS*:1099-1187 LB*:1110-1291 IL*:1191-1291|French nobles in a Middle Eastern kingdom, held together by marriages.|Baldwin I,1100,1118,the first king;Melisende,1131,1153,ruled in her own right;Baldwin IV,1174,1185,led armies while dying of leprosy
burgpt|House of Burgundy (Portugal)|1139-1383|PT|Won Portugal’s independence and fixed the borders it still has.|Afonso I,1139,1185,the founder;Dinis,1279,1325,founded the university
almohad|Almohads|1121-1269|MA:1147-1269 DZ+TN:1152-1229 LY*:1160-1229 ES*:1150-1228 PT*:1150-1228|A stricter movement from the Atlas mountains that swept away the Almoravids.|Abd al-Mu’min,1130,1163,the conqueror;Yaqub al-Mansur,1184,1199,built the Giralda tower
jurchen|Jin (Wanyan)|1115-1234|CN*|Forest people who captured the Song emperor and his whole court.|Aguda,1115,1123,the founder
maldiv|Sultans of the Maldives|1117-1968|MV|Six dynasties, and several ruling queens, on islands that paid the world in cowrie shells.|Khadijah,1347,1380,ruled three times;Muhammad Fareed,1954,1968,the last
zagwe|Zagwe|1137-1270|ET* ER*:1137-1270|Carved churches down into solid rock at Lalibela.|Lalibela,1181,1221,gave the place his name
plant|Plantagenets|1154-1485|GB* FR*:1154-1453 IE*:1171-1485|Held more of France than the French king did. The family ended by fighting itself in the Wars of the Roses.|Henry II,1154,1189,built the common law;John,1199,1216,sealed Magna Carta;Edward III,1327,1377,started the Hundred Years War;Richard III,1483,1485,found under a car park in 2012
nemanj|Nemanjić of Serbia|1166-1371|RS+ME+XK MK*:1282-1371 AL*:1343-1371 GR*:1345-1371|Nearly every king of the family was made a saint.|Stefan Nemanja,1166,1196,became a monk;Stefan Dušan,1331,1355,wrote a law code as emperor
ayyub|Ayyubids|1171-1260|EG:1171-1250 SY:1174-1260 IL*+PS*+JO*:1187-1260 YE:1174-1229 LB*:1187-1260|Saladin’s Kurdish family, who shared out his empire among brothers.|Saladin,1171,1193,retook Jerusalem;Shajar al-Durr,1250,1250,ruled Egypt and ended the dynasty
wittel|Wittelsbachs|1180-1918|DE* GR:1832-1862|Bavaria’s rulers for over seven centuries, with a brief detour to Greece.|Ludwig IV,1314,1347,emperor;Ludwig II,1864,1886,built the fairy-tale castles
asen|Asen and Shishman of Bulgaria|1185-1396|BG MK*:1204-1330|A revolt over sheep taxes produced a second Bulgarian empire.|Ivan Asen II,1218,1241,reached three seas
kamak|Shoguns of Kamakura|1192-1333|JP|Japan’s first warrior government ruled in the emperor’s name. The Hōjō family soon ruled in the shogun’s.|Minamoto no Yoritomo,1192,1199,the first shogun;Hōjō Masako,1199,1225,the “nun shogun”;Hōjō Tokimune,1268,1284,faced the Mongol fleets
lusig|Lusignans of Cyprus|1192-1489|CY|French knights who lost Jerusalem and bought an island instead.|Peter I,1358,1369,toured Europe for a crusade;Catherine Cornaro,1474,1489,signed Cyprus over to Venice
benin|House of Eweka, Benin|1200-1897|NG*|The kings called Oba, whose bronze casters matched any in the world. The title survives today without rule.|Ewuare,1440,1473,rebuilt the city;Idia,1504,1550,the first queen mother, known from an ivory mask
kilwa|Sultans of Kilwa|1000-1513|TZ* KE*+MZ*:1200-1513|Swahili merchants who sold the gold of inland Africa to the Indian Ocean.|al-Hasan ibn Sulaiman,1310,1333,built a palace with a pool on the cliff
mongol|House of Genghis Khan (Borjigin)|1206-1271|MN CN*:1215-1271 KZ+UZ+TM+KG+TJ:1220-1260 IR:1221-1256 AF:1221-1260 RU*:1237-1260 UA*+BY*:1240-1260 GE+AM+AZ:1236-1256|An orphan united the steppe and his family built the largest land empire ever.|Genghis Khan,1206,1227,the founder;Töregene,1241,1246,ruled as regent;Möngke,1251,1259,the last whom all obeyed
delhi|Sultans of Delhi|1206-1526|IN* PK*:1206-1526 BD*:1206-1338|Five dynasties in a row, the first founded by a former slave.|Razia,1236,1240,a ruling sultana;Alauddin Khalji,1296,1316,fixed the price of bread;Muhammad bin Tughluq,1325,1351,moved a whole city and moved it back
mamluk|Mamluk sultans|1250-1517|EG SY+LB+IL+PS+JO:1260-1516 SA*:1260-1517|Bought as slave boys, trained as cavalry, and then rulers of Egypt. The throne went more often to the strongest than to a son.|Baybars,1260,1277,stopped the Mongols;Qalawun,1279,1290,built a famous hospital;Qaitbay,1468,1496,the great builder|x
majap|Rajasa of Majapahit|1222-1527|ID|Island kings whose story modern Indonesia treats as its first draft.|Raden Wijaya,1293,1309,tricked a Mongol army;Hayam Wuruk,1350,1389,the high point, with his minister Gajah Mada
tran|Trần|1225-1400|VN*|Beat the Mongols three times.|Trần Nhân Tông,1278,1293,won twice and became a monk
rasul|Rasulids of Yemen|1229-1454|YE|Sultans who wrote books on medicine, farming and stars.|al-Ashraf Umar,1295,1296,described the magnetic compass
nasrid|Nasrids of Granada|1230-1492|ES*|The last Muslim kingdom in Spain left the Alhambra behind.|Muhammad I,1238,1273,the founder;Muhammad XII (Boabdil),1482,1492,handed over the keys
hafsid|Hafsids|1229-1574|TN LY*+DZ*:1229-1500|Hosts to traders, exiles and the historian Ibn Khaldun.|Abu Zakariya,1229,1249,the founder
marinid|Marinids|1244-1465|MA|Builders of the finest colleges in Fez.|Abu Inan,1348,1358,sent for Ibn Battuta’s travel stories
keita|Keita of Mali|1235-1610|ML SN*+GM+GN*:1240-1500 MR*+NE*:1300-1430|Controlled so much gold that one king’s spending spree upset prices in Cairo.|Sundiata Keita,1235,1255,the founder, still sung about;Mansa Musa,1312,1337,perhaps the richest man of his age
sukho|Kings of Sukhothai|1238-1438|TH*|Remembered by Thais as the dawn of happiness.|Ramkhamhaeng,1279,1298,linked with the Thai alphabet
golden|Golden Horde|1242-1502|RU*:1242-1480 KZ*:1242-1465 UA*:1242-1362 MD:1242-1350|Genghis’s grandsons on the Volga, who taxed the Russian princes for over two centuries.|Batu,1242,1255,the founder;Özbeg,1313,1341,made it Muslim
bjelbo|House of Bjälbo|1250-1387|SE FI*:1250-1387 NO:1319-1387 IS:1319-1380|Founded Stockholm and briefly joined Sweden and Norway.|Birger Jarl,1250,1266,ruled for his young son;Magnus IV,1319,1364,king of both at the age of three
ilkhan|Ilkhans|1256-1335|IR+IQ+AZ+AM+GE TR*:1260-1335 TM*:1256-1335|The Mongol khans of Persia destroyed Baghdad, then paid for one of the first histories of the world.|Hulagu,1256,1265,took Baghdad;Ghazan,1295,1304,turned Muslim
palaio|House of Palaiologos|1259-1453|GR* TR*:1261-1453|The longest-lasting Byzantine dynasty ruled the shortest empire.|Michael VIII,1259,1282,took back Constantinople;Constantine XI,1449,1453,died on its walls
chagat|Chagatai khans|1260-1370|UZ+KG+TJ* KZ*:1260-1370|The middle share of Genghis’s inheritance.|Kebek,1318,1326,gave his name to the coin that became the kopek
angevin|Anjou of Naples and Hungary|1266-1442|IT* HU+HR*:1308-1395 SK*:1308-1395 PL:1370-1399 AL*:1272-1368|A French prince’s family that collected crowns from Italy to Poland.|Charles I,1266,1285,the founder;Louis the Great,1342,1382,king of Hungary and Poland;Jadwiga,1384,1399,crowned “king” of Poland aged about 10
solom|Solomonic dynasty|1270-1974|ET:1270-1936/1941-1974 ER*:1270-1889 ER:1952-1974|Claimed descent from King Solomon and the Queen of Sheba.|Yekuno Amlak,1270,1285,the founder;Zara Yaqob,1434,1468,a scholar and reformer;Menelik II,1889,1913,beat Italy at Adwa;Haile Selassie,1930,1974,the last
yuan|Yuan (Mongol)|1271-1368|CN+MN|Genghis’s grandson took all of China and used paper money across it.|Kublai Khan,1271,1294,hosted Marco Polo
adal|Walashma of Ifat and Adal|1285-1577|SO*+DJ+ET*|Muslim sultans on the Horn of Africa, long rivals of Ethiopia.|Sabr ad-Din II,1409,1415,founded Adal
kotrom|Kotromanić of Bosnia|1250-1463|BA|Bosnia’s only royal house.|Tvrtko I,1353,1391,its first king
visconti|Visconti and Sforza of Milan|1277-1535|IT*|One family bought the title of duke. The next was founded by a hired general.|Gian Galeazzo Visconti,1385,1402,almost united the north;Ludovico Sforza,1494,1499,employed Leonardo da Vinci
habs|Habsburgs of Austria|1282-1918|AT SI:1335-1918 HR:1527-1918 CZ:1526-1918 SK:1526-1918 HU*:1526-1699 HU:1699-1918 RO*:1699-1918 BE:1714-1794 LU:1714-1795 IT*:1714-1859 PL*+UA*:1772-1918 BA:1878-1918 DE*:1438-1740/1745-1806 RS*:1718-1739 MX:1864-1867|“Let others wage war; you, happy Austria, marry.” Weddings won them half of Europe.|Rudolf I,1273,1291,the first to matter;Maximilian I,1493,1519,the master matchmaker;Maria Theresa,1740,1780,had 16 children and sent them to school;Franz Joseph,1848,1916,reigned 68 years
ottom|House of Osman (Ottomans)|1299-1922|TR* TR:1453-1922 BG:1396-1878 MK:1392-1912 GR:1460-1830 AL:1479-1912 RS+XK:1459-1830 XK*:1830-1912 BA:1463-1878 HU*:1541-1699 RO*:1476-1877 MD*:1538-1812 CY:1571-1878 SY+LB+IL+PS+JO:1516-1918 EG:1517-1805 IQ:1534-1622/1638-1918 SA*:1517-1802/1813-1916 YE*:1538-1635/1872-1918 KW*:1550-1752 LY:1551-1711/1835-1911 TN:1574-1705 DZ*:1516-1830|Six centuries, one family, thirty-six sultans.|Osman I,1299,1324,dreamed of a tree that covered the world;Mehmed II,1451,1481,took Constantinople at 21;Suleiman,1520,1566,the lawgiver;Hürrem Sultan,1534,1558,rose from slave to his wife;Mehmed VI,1918,1922,the last
grim|House of Grimaldi|1297-n|MC|A Grimaldi took the fortress in 1297 dressed as a monk. The family has held it, with gaps, ever since.|François Grimaldi,1297,1301,the man in the habit;Rainier III,1949,2005,married the film star Grace Kelly;Albert II,2005,n,the present prince
luxem|House of Luxembourg|1308-1437|LU+CZ DE*:1308-1313/1346-1400/1411-1437 HU+SK*+HR*:1387-1437|Counts of a small forest who became emperors in Prague.|Charles IV,1346,1378,built a bridge and a university there;Sigismund,1411,1437,the last
basarab|Basarabs of Wallachia|1310-1659|RO*|They gave the world the real Dracula.|Vlad the Impaler,1448,1476,fought the Ottomans without mercy;Michael the Brave,1593,1601,briefly united the Romanian lands
gedim|Gediminids of Lithuania|1316-1386|LT+BY UA*:1362-1386|Europe’s last pagan rulers held its largest state.|Gediminas,1316,1341,founded Vilnius
valois|House of Valois|1328-1589|FR|Won the Hundred Years War, brought in the Renaissance and collapsed in religious war.|Charles VII,1422,1461,crowned thanks to Joan of Arc;Francis I,1515,1547,brought Leonardo to France;Catherine de’ Medici,1547,1589,mother of three kings
ashik|Ashikaga shoguns|1338-1573|JP|A cultured and quarrelsome house. Noh theatre, tea and civil war all come from their time.|Yoshimitsu,1368,1394,built the Golden Pavilion
vijay|Vijayanagara|1336-1646|IN*|A southern empire whose capital amazed Portuguese horse dealers.|Krishnadevaraya,1509,1529,a poet and general
bahman|Bahmani sultans|1347-1527|IN*|Broke from Delhi and filled the Deccan with Persian architecture.|Firuz Shah,1397,1422,built an observatory
ayutt|Kings of Ayutthaya|1351-1767|TH|Five families in an island city that traded with everyone.|Naresuan,1590,1605,won independence on elephant-back;Narai,1656,1688,swapped ambassadors with Louis XIV
lanxang|Kings of Lan Xang and Laos|1353-1975|LA|The land of a million elephants, later split into three.|Fa Ngum,1353,1372,the founder;Sisavang Vatthana,1959,1975,the last
bolkiah|House of Bolkiah|1363-n|BN MY*:1450-1888|Their empire once stretched over Borneo. Oil made what was left very rich.|Bolkiah,1485,1524,the “singing captain” who sailed everywhere;Hassanal Bolkiah,1967,n,the longest-reigning monarch alive
ming|Ming|1368-1644|CN VN*:1407-1427|Founded by an orphan monk. It built the Forbidden City and most of the Great Wall that we see.|Hongwu,1368,1398,the orphan;Yongle,1402,1424,sent treasure fleets to Africa;Wanli,1572,1620,went on strike for decades
trast|House of Trastámara|1369-1555|ES*:1369-1479 ES:1479-1516 IT*:1412-1516 CU*+DO*:1493-1516|Two cousins married, joined their kingdoms and paid for Columbus.|Isabella I,1474,1504,queen of Castile;Ferdinand II,1479,1516,king of Aragon;Joanna,1504,1555,locked up by her father and her son
timur|Timurids|1370-1507|UZ+TM+TJ* AF:1383-1507 IR:1381-1452 IQ:1393-1410 AZ+AM:1387-1405 PK*:1398-1410|A conqueror who left towers of skulls, and grandchildren who built observatories.|Timur,1370,1405,the conqueror;Ulugh Beg,1447,1449,an astronomer first;Gawhar Shad,1405,1457,a queen who built mosques and colleges
stuart|House of Stuart|1371-1714|GB*:1371-1603 GB+IE:1603-1649/1660-1714 US*:1607-1649/1660-1714 CA*:1670-1714 BB:1627-1649/1660-1714 JM:1660-1714|Kings of Scots who inherited England, and lost their heads over how much power a king should have.|Robert II,1371,1390,the first;Mary, Queen of Scots,1542,1567,executed by her cousin;James VI and I,1567,1625,joined the crowns;Charles I,1625,1649,beheaded;Anne,1702,1714,the last
aztec|Mexica (Aztec) emperors|1376-1521|MX*|Chosen from one family by a council, they ruled from a city on a lake.|Itzcoatl,1428,1440,built the alliance;Moctezuma II,1502,1520,met Cortés;Cuauhtémoc,1520,1521,the last
aviz|House of Aviz|1385-1580|PT CV:1462-1580 ST:1485-1580 MZ*:1505-1580 AO*:1575-1580 BR*:1532-1580 LK*:1518-1580 MY*:1511-1580 OM*:1507-1580|Sent ships down the coast of Africa until they reached India.|John I,1385,1433,the founder;Manuel I,1495,1521,sponsored Vasco da Gama;Sebastian,1557,1578,vanished in battle and was expected back for years
jagi|Jagiellonians|1386-1572|PL+LT+BY UA*:1386-1572 LV*:1561-1572 CZ:1471-1526 HU+SK+HR*:1490-1526|A Lithuanian duke married Poland’s young “king” and founded Europe’s largest state.|Władysław II Jagiełło,1386,1434,the bridegroom;Sigismund the Old,1506,1548,the Renaissance king
yi|Yi of Joseon|1392-1910|KR+KP|Over five hundred years of careful scholarship and very detailed diaries.|Taejo,1392,1398,the founder;Sejong,1418,1450,had an alphabet made for ordinary people;Gojong,1864,1907,called himself emperor
wadi|Wadiyars of Mysore|1399-1950|IN*|Lost their throne to generals, got it back, and brought in electric street lights.|Krishnaraja IV,1894,1940,a philosopher prince
malacca|Sultans of Malacca|1400-1511|MY* ID*:1450-1511 SG:1400-1511|One harbour where, a visitor said, 84 languages were spoken.|Parameswara,1400,1414,the founder
mutapa|Kings of Great Zimbabwe and Mutapa|1220-1760|ZW MZ*:1430-1760|Builders of great dry-stone walls, and later masters of the gold routes.|Nyatsimba Mutota,1430,1450,moved north and founded Mutapa
incas|Sapa Incas|1200-1572|PE*:1200-1438 PE:1438-1533 PE*:1533-1572 EC:1463-1533 BO:1450-1533 CL*:1471-1533 AR*:1480-1533 CO*:1490-1533|No wheels, no money and no writing as we know it, but 40000 km of road.|Manco Cápac,1200,1230,the legendary first;Pachacuti,1438,1471,turned a valley into an empire;Atahualpa,1532,1533,paid a room full of gold and was killed;Túpac Amaru,1571,1572,the last
chimu|Chimú lords|900-1470|PE*|Ruled the desert coast from the largest mud-brick city in the Americas.|Minchançaman,1440,1470,taken to Cusco by the Incas
kongo|Kings of Kongo|1390-1914|AO* CD*+CG*:1390-1700|A central African kingdom that sent its own ambassadors to the Pope.|Nzinga a Nkuwu,1470,1509,was baptised;Afonso I,1509,1543,wrote to Portugal to protest about the slave trade
hohenz|Hohenzollerns|1415-1947|DE*:1415-1871 DE:1871-1918 PL*:1525-1918 NA:1884-1915 TZ:1885-1916 CM:1884-1916 TG:1884-1914 PG*:1884-1914 RO:1866-1947 RW+BI:1890-1916 RU*:1618-1914|From a sandy province to a German empire in under two centuries of drill.|Frederick the Great,1740,1786,played the flute and seized Silesia;Wilhelm I,1861,1888,first German emperor;Wilhelm II,1888,1918,the last
wettin|Wettins of Saxony|1089-1918|DE* PL:1697-1706/1709-1763|Porcelain, silver mines and descendants on half of Europe’s thrones.|Frederick the Wise,1486,1525,protected Martin Luther;Augustus the Strong,1694,1733,collected china and countries
sho|Shō of Ryukyu|1429-1879|JP*|Island kings of Okinawa who grew rich by carrying everyone else’s goods.|Shō Hashi,1429,1439,united the island;Shō Tai,1848,1879,the last
le|Lê|1428-1789|VN|Drove out the Ming. For two of its three centuries, rival lords did the ruling.|Lê Lợi,1428,1433,the liberator, with a magic sword in legend;Lê Thánh Tông,1460,1497,wrote a famous law code
varman|Royal House of Cambodia|1431-n|KH:1431-1970/1993-n|Heirs of Angkor who survived between two strong neighbours. The throne came back in 1993.|Ang Duong,1841,1860,rebuilt the country;Norodom Sihanouk,1941,2004,king, prince, exile and king again;Norodom Sihamoni,2004,n,a former ballet teacher
medici|Medici of Florence|1434-1737|IT*|Bankers who produced popes, two queens of France and an astonishing art collection.|Cosimo the Elder,1434,1464,ruled without a title;Lorenzo the Magnificent,1469,1492,backed Michelangelo;Anna Maria Luisa,1691,1743,left it all to the city
kastri|House of Kastrioti|1443-1479|AL|Twenty-five years of holding off an empire from mountain castles.|Skanderbeg,1443,1468,Albania’s national hero
oldenb|House of Oldenburg|1448-1863|DK NO:1450-1814 SE+FI:1457-1464/1497-1501/1520-1521 IS+GL*:1450-1863|Four centuries of kings named, by turns, Christian and Frederick.|Christian IV,1588,1648,the great builder;Christian VII,1766,1808,ill, while his doctor governed
songh|Sonni and Askia of Songhai|1464-1591|ML NE*:1468-1591 NG*:1500-1550 GN*:1470-1591|West Africa’s largest empire, with a university town at Timbuktu.|Sonni Ali,1464,1492,the conqueror;Askia Muhammad,1493,1528,the organiser
kazakh|Kazakh khans|1465-1847|KZ|Descendants of Genghis who ruled the steppe as three hordes.|Kasym,1511,1521,unified it;Ablai,1771,1781,balanced Russia and China
giray|Giray khans of Crimea|1441-1783|UA*|A branch of Genghis’s family, and the heirs in waiting to the Ottomans.|Hacı I Giray,1441,1466,the founder
tudor|House of Tudor|1485-1603|GB* IE:1541-1603 IE*:1485-1541|Three generations, one break with Rome and a great deal of spin.|Henry VII,1485,1509,won a crown in battle;Henry VIII,1509,1547,six wives;Mary I,1553,1558,England’s first crowned queen;Elizabeth I,1558,1603,never married
aceh|Sultans of Aceh|1496-1903|ID*|Pepper sultans who had four ruling queens in a row.|Iskandar Muda,1607,1636,the high point;Taj ul-Alam,1641,1675,the first of the queens
safav|Safavids|1501-1736|IR AZ+AM*:1501-1578/1606-1722 IQ:1508-1534/1623-1638 TM*+AF*:1510-1709 GE*:1555-1722 BH:1602-1717|Made Iran Shia and Isfahan “half the world”.|Ismail I,1501,1524,king at 14;Abbas the Great,1588,1629,the builder of Isfahan
funj|Funj sultans|1504-1821|SD|The Black Sultanate on the Blue Nile.|Amara Dunqas,1504,1534,the founder
toung|Toungoo|1510-1752|MM TH*:1564-1584 LA*:1574-1584|For a few years, the largest empire in the history of South-east Asia.|Bayinnaung,1550,1581,the conqueror
kandy|Kings of Kandy|1469-1815|LK*|The mountain kingdom that held out against Portugal and the Netherlands.|Vimaladharmasuriya I,1591,1604,secured the Tooth Relic;Sri Vikrama Rajasinha,1798,1815,the last
habsp|Habsburgs of Spain|1516-1700|ES PT:1580-1640 NL:1516-1581 BE+LU:1516-1700 IT*:1516-1700 MX:1521-1700 GT+HN+SV+NI:1524-1700 CR:1560-1700 PA:1519-1700 PE:1533-1700 EC:1534-1700 CO:1538-1700 VE*:1523-1700 BO:1538-1700 CL*:1541-1700 AR*+PY+UY*:1537-1700 CU+DO+PR:1516-1700 HT:1516-1697 JM:1516-1655 PH:1565-1700 BR*+AO*+MZ*:1580-1640 US*:1565-1700|The first empire on which the sun never set. Marrying cousins finished the family.|Charles V,1516,1556,ruled too much and resigned;Philip II,1556,1598,ran it all from one desk;Charles II,1665,1700,the last
vasa|House of Vasa|1523-1668|SE+FI:1523-1654 EE:1561-1654 LV*:1621-1654 PL+LT+BY*+UA*:1587-1668|A nobleman escaped on skis, says the legend, and came back as king.|Gustav I,1523,1560,the founder;Gustavus Adolphus,1611,1632,changed how wars were fought;Christina,1632,1654,gave up the crown and moved to Rome
saadi|Saadis|1549-1659|MA ML*:1591-1612|Killed one king of Portugal and bought marble from Italy with sugar.|Ahmad al-Mansur,1578,1603,called “the golden”
mughal|Mughals|1526-1857|IN*:1526-1562 IN:1562-1757 IN*:1757-1857 PK:1526-1747 BD:1576-1757 AF*:1526-1738|Descended from Timur and Genghis. At its height the richest court on Earth.|Babur,1526,1530,the founder and diarist;Akbar,1556,1605,held debates between religions;Nur Jahan,1611,1627,an empress with coins in her name;Shah Jahan,1628,1658,built the Taj Mahal;Aurangzeb,1658,1707,took it to its largest size
perak|Royal houses of Malaysia|1528-n|MY*:1528-1957 MY:1957-n|Nine hereditary rulers take turns, five years each, to be king.|Tunku Abdul Rahman,1957,1960,the first modern king;Ibrahim of Johor,2024,n,the present king
orange|House of Orange-Nassau|1544-n|NL:1572-1650/1672-1702/1747-1795/1813-1940/1945-n BE:1815-1830 LU:1815-1890 ID:1815-1942/1945-1949 SR:1815-1975|Leaders of a revolt against a king who became kings themselves.|William the Silent,1544,1584,the founder;William III,1672,1702,also king of England;Wilhelmina,1890,1948,the voice of resistance on the radio;Willem-Alexander,2013,n,the present king
romanov|House of Romanov|1613-1917|RU UA*:1654-1795 UA:1795-1917 EE+LV:1710-1917 LT+BY:1795-1917 FI:1809-1917 PL*:1815-1915 MD:1812-1917 GE:1801-1917 AZ+AM:1828-1917 KZ:1847-1917 KG+TJ*+UZ*:1876-1917 TM:1881-1917|Three centuries that ran from a frightened boy to a cellar in Yekaterinburg.|Michael,1613,1645,crowned at 16;Peter the Great,1682,1725,built a capital on a swamp;Catherine the Great,1762,1796,born a German princess;Alexander II,1855,1881,freed the serfs;Nicholas II,1894,1917,the last
qing|Qing|1636-1912|CN*:1636-1644 CN:1644-1912 MN:1691-1911 TW:1683-1895|A Manchu family who doubled the size of China.|Kangxi,1661,1722,reigned 61 years;Qianlong,1735,1796,wrote over 40000 poems;Cixi,1861,1908,ruled from behind a curtain;Puyi,1908,1912,emperor at two
bourb|Bourbons of France|1589-1848|FR:1589-1792/1814-1848 CA*:1608-1763 HT:1697-1791 US*:1682-1763 SN*:1659-1758 DZ*:1830-1848|One of them said he was the state. A later one lost his head for it.|Henry IV,1589,1610,changed religion for Paris;Louis XIV,1643,1715,reigned 72 years;Louis XVI,1774,1792,went to the guillotine;Louis-Philippe,1830,1848,the “citizen king”
tokug|Tokugawa shoguns|1603-1868|JP|Two hundred and sixty years of peace, bought with a nearly closed door.|Ieyasu,1603,1605,the patient winner;Tsunayoshi,1680,1709,protected dogs by law;Yoshinobu,1866,1867,handed power back
rwanda|Nyiginya kings of Rwanda|1450-1961|RW|Kings called mwami, whose court kept long official poems by heart.|Ruganzu II,1510,1543,the hero of the stories;Kigeli V,1959,1961,the last
burundi|Ganwa kings of Burundi|1680-1966|BI|The royal drums were the kingdom itself.|Ntare IV,1796,1850,doubled it;Mwambutsa IV,1915,1966,king for fifty years
bugan|Kabakas of Buganda|1300-1966|UG*|A lakeside kingdom with fine roads and a canoe navy. It returned as a cultural kingdom in 1993.|Mutesa I,1856,1884,welcomed foreign visitors;Mutesa II,1939,1966,also Uganda’s first president
luba|Luba kings|1585-1889|CD*|Kept their history on carved boards studded with beads.|Ilunga Sungu,1780,1810,the expander
dahom|Kings of Dahomey|1600-1894|BJ|Known for palace art, a hard slave-trading economy and regiments of women soldiers.|Agaja,1718,1740,reached the coast;Ghezo,1818,1858,expanded the women’s army;Béhanzin,1890,1894,fought France
mbundu|Queens and kings of Ndongo and Matamba|1518-1740|AO*|Fought the Portuguese for a century.|Njinga,1624,1663,sat on a servant’s back when refused a chair
alaou|Alaouites|1666-n|MA|Descendants of the Prophet on the throne since before the United States existed.|Ismail,1672,1727,built Meknes and had hundreds of children;Mohammed V,1927,1961,led it to independence;Mohammed VI,1999,n,the present king
sikkim|Namgyals of Sikkim|1642-1975|IN*|A Himalayan kingdom that voted to join India.|Palden Thondup,1963,1975,the last
malla|Mallas of Nepal|1201-1769|NP*|Three rival cities, three kings, and the finest town squares in the Himalaya.|Jayasthiti,1382,1395,reformed the law;Siddhi Narsingh,1619,1661,the builder of Patan
qasim|Zaydi imams of Yemen|1597-1962|YE:1635-1849/1918-1962 YE*:1597-1635/1849-1918|Religious leaders and kings by turns, for over three centuries.|al-Mansur al-Qasim,1597,1620,rose against the Ottomans;Yahya,1904,1948,kept the world out
zweib|Palatine and Hessian kings of Sweden|1654-1751|SE+FI EE+LV*:1654-1710|Warrior kings who lost an empire in Ukraine.|Charles XII,1697,1718,at war for almost his whole reign;Ulrika Eleonora,1718,1720,gave power to parliament
maratha|Bhonsle Marathas|1674-1818|IN*|Hill-fort fighters who became the strongest power in India.|Shivaji,1674,1680,the founder;Tarabai,1700,1708,led the war as regent
manch|Zheng of Taiwan|1662-1683|TW|A pirate’s son took the island from the Dutch.|Koxinga,1662,1662,ruled for four months
ashanti|Asante kings|1701-1902|GH|Gold, bright kente cloth and a Golden Stool said to hold the nation’s soul. The title is still held today.|Osei Tutu,1701,1717,the founder;Prempeh I,1888,1931,exiled and returned;Yaa Asantewaa,1887,1921,a queen mother who led the last war
petrov|Petrović-Njegoš|1697-1918|ME|Bishops who passed power from uncle to nephew, then turned into kings.|Petar II,1830,1851,also the national poet;Nicholas I,1860,1918,the “father-in-law of Europe”
bourbs|Bourbons of Spain|1700-n|ES:1700-1808/1813-1868/1874-1931/1975-n MX+GT+HN+SV+NI+CR+PA:1700-1821 PE+EC+BO:1700-1822 CO+VE:1700-1819 CL:1700-1818 AR+PY+UY:1700-1811 CU+PR:1700-1898 DO:1700-1795/1809-1821 PH:1700-1898 GQ:1778-1931 US*:1763-1821|Thrown out three times and brought back three times.|Philip V,1700,1746,the first;Charles III,1759,1788,the reformer;Isabella II,1833,1868,exiled;Juan Carlos I,1975,2014,led the way to democracy;Felipe VI,2014,n,the present king
bourbn|Bourbons of Naples and Sicily|1734-1861|IT*|Dug up Pompeii and built Italy’s first railway.|Charles VII,1734,1759,left to be king of Spain;Francis II,1859,1861,the last
braga|House of Braganza|1640-1910|PT BR:1640-1889 AO*+MZ*+GW*:1640-1910 CV+ST:1640-1910 TL*:1702-1910|The only European royal family to rule its empire from the Americas.|John VI,1816,1826,moved the court to Rio;Pedro I,1822,1831,declared Brazil independent of his father;Pedro II,1831,1889,Brazil’s last emperor;Carlos I,1889,1908,assassinated
hanov|House of Hanover|1714-1901|GB+IE DE*:1714-1837 US*:1714-1776 CA*:1714-1763 CA:1763-1901 AU*:1788-1829 AU:1829-1901 NZ:1840-1901 IN+PK+BD:1858-1901 LK:1815-1901 MM*:1824-1886 MM:1886-1901 ZA*:1806-1901 JM+BB+BS:1714-1901 TT:1802-1901 GY:1814-1901 SL*+GM*:1808-1901 GH*:1821-1901 NG*:1861-1901 SG:1824-1901 FJ:1874-1901 KE+UG:1895-1901 BZ:1862-1901 ZW:1890-1901 BW:1885-1901 MW:1891-1901 MU:1810-1901|Fetched from Germany for being Protestant. They reigned while ministers learned to rule.|George I,1714,1727,barely spoke English;George III,1760,1820,lost America;Victoria,1837,1901,had nine children and 42 grandchildren
husain|Husainids of Tunis|1705-1957|TN|Governors for the Ottomans who became a dynasty.|Ahmad I,1837,1855,abolished slavery in 1846
karam|Karamanlis of Tripoli|1711-1835|LY|A cavalry officer’s family. Their quarrel with the United States gave the Marines a line about Tripoli.|Ahmad,1711,1745,the founder
asaf|Nizams of Hyderabad|1724-1948|IN*|One of them used a huge diamond as a paperweight.|Osman Ali Khan,1911,1948,once called the richest man alive
busaid|Al Said|1744-n|OM TZ*+KE*:1749-1964|An Oman that once ruled the East African coast from Zanzibar.|Said bin Sultan,1806,1856,moved his court to Zanzibar;Qaboos,1970,2020,modernised everything;Haitham,2020,n,the present sultan
saud|Al Saud|1744-n|SA*:1744-1818/1824-1891/1902-1932 SA:1932-n|Three Saudi states, each larger than the last. The third found oil.|Ibn Saud,1902,1953,retook Riyadh with a few dozen men;Faisal,1964,1975,used oil as a weapon;Salman,2015,n,the present king
dlamini|House of Dlamini|1745-n|SZ|One of the last absolute monarchies. The king reigns together with his mother.|Sobhuza II,1899,1982,reigned 82 years, a record;Mswati III,1986,n,the present king
durrani|Durrani and Barakzai|1747-1973|AF PK*:1747-1818|A cavalry commander chosen at a gathering of tribes founded modern Afghanistan.|Ahmad Shah,1747,1772,the founder;Amanullah,1919,1929,reformed too fast;Zahir Shah,1933,1973,the last
afshar|Afshars|1736-1796|IR:1736-1751 IR*:1751-1796 AF*+PK*:1738-1747|One shepherd boy rose to loot Delhi.|Nader Shah,1736,1747,took the Peacock Throne
zand|Zands|1751-1794|IR|Its founder refused to be called shah, only deputy of the people.|Karim Khan,1751,1779,remembered kindly
sabah|Al Sabah|1752-n|KW|A trading family chosen by other trading families.|Mubarak the Great,1896,1915,signed with Britain;Mishal,2023,n,the present emir
konb|Konbaung|1752-1885|MM|Destroyed Ayutthaya, fought Britain three times and lost.|Alaungpaya,1752,1760,the founder;Mindon,1853,1878,built Mandalay;Thibaw,1878,1885,the last
hameng|Mataram and its sultans|1587-1949|ID*|Central Java’s royal house, split in two in 1755. Yogyakarta’s sultan still serves as governor.|Agung,1613,1645,the high point;Hamengkubuwono IX,1940,1988,backed independence
gottorp|Holstein-Gottorp in Sweden|1751-1818|SE FI:1751-1809|Theatre, enlightenment and a murder at a masked ball.|Gustav III,1771,1792,shot at that ball
shah|Shahs of Nepal|1768-2008|NP|Joined the hill states into Nepal. A massacre at a family dinner in 2001 all but ended it.|Prithvi Narayan Shah,1768,1775,the unifier;Gyanendra,2001,2008,the last
nahyan|Ruling houses of the Emirates|1761-n|AE|Seven sheikhs lead one country together. Abu Dhabi’s is by custom the president.|Zayed,1971,2004,the founding father;Mohamed bin Zayed,2022,n,the present president
khalifa|Al Khalifa|1783-n|BH|Took the pearl islands from Persia.|Isa bin Salman,1961,1999,led it to independence;Hamad,1999,n,the present king
chakri|House of Chakri|1782-n|TH LA*:1782-1893|Kept Siam independent when all its neighbours were colonised.|Rama I,1782,1809,founded Bangkok;Chulalongkorn,1868,1910,ended slavery and built railways;Bhumibol,1946,2016,reigned 70 years;Vajiralongkorn,2016,n,the present king
bukhara|Manghits of Bukhara|1785-1920|UZ*+TJ*|The last emirs of Central Asia.|Alim Khan,1911,1920,photographed in colour, then exiled
qajar|Qajars|1789-1925|IR AZ*:1797-1828|Magnificent beards, large debts and Iran’s first constitution.|Fath-Ali Shah,1797,1834,had over 100 children;Naser al-Din,1848,1896,a keen photographer;Mozaffar ad-Din,1896,1907,signed the constitution
kameh|Kamehameha and Kalākaua of Hawaii|1795-1893|HWI|One chief united the islands. A queen lost them to a coup backed by sugar planters.|Kamehameha I,1795,1819,the unifier;Kalākaua,1874,1891,the first king to travel round the world;Liliʻuokalani,1891,1893,the last, and a songwriter
sikh|Ranjit Singh’s Sikh empire|1799-1849|PK*+IN*|Took Lahore at 20 and built an army trained by Napoleon’s veterans.|Ranjit Singh,1799,1839,the Lion of Punjab;Jind Kaur,1843,1846,the regent whom Britain feared
nguyen|Nguyễn|1802-1945|VN|Vietnam’s last dynasty built an imperial city at Huế.|Gia Long,1802,1820,the founder;Bảo Đại,1926,1945,the last
sokoto|House of dan Fodio, Sokoto|1804-1903|NG* NE*+CM*:1804-1903|A scholar’s movement that became West Africa’s biggest state. The title of sultan continues today.|Usman dan Fodio,1804,1815,the scholar;Nana Asma’u,1820,1864,his daughter, poet and teacher of women
napol|House of Bonaparte|1804-1870|FR:1804-1814/1815-1815/1852-1870 IT*:1805-1814 ES*:1808-1813 NL:1806-1813 DE*:1807-1813 DZ:1852-1870 PL*:1807-1813|A Corsican officer crowned himself and handed kingdoms to his brothers.|Napoleon I,1804,1814,the emperor;Napoleon III,1852,1870,rebuilt Paris
mali|House of Muhammad Ali|1805-1953|EG SD:1821-1885 SY*+IL+PS+LB:1831-1840|An Albanian officer made Egypt modern in one lifetime.|Muhammad Ali,1805,1848,the founder;Ismail,1863,1879,opened the Suez Canal and ran out of money;Farouk,1936,1952,sailed away on his yacht
christ|Kings and emperors of Haiti|1804-1859|HT:1804-1806 HT*:1811-1820 HT:1849-1859|Former slaves beat Napoleon’s army and wore crowns of their own.|Jean-Jacques Dessalines,1804,1806,the first emperor;Henri Christophe,1811,1820,built a mountain fortress;Faustin Soulouque,1849,1859,the last
obren|Obrenović and Karađorđević|1804-1945|RS:1817-1941 HR+SI+BA+MK+ME+XK:1918-1941|Two Serbian families took turns on one throne, by murder if needed.|Karađorđe,1804,1813,led the revolt;Miloš Obrenović,1815,1839,his rival;Alexander I,1921,1934,the first king of Yugoslavia
zulu|House of Zulu|1816-1897|ZA*|A small clan became a feared army in twelve years. The king still has a recognised role.|Shaka,1816,1828,the founder;Cetshwayo,1873,1884,beat the British at Isandlwana
bernad|House of Bernadotte|1818-n|SE NO:1818-1905|Sweden needed an heir and invited one of Napoleon’s generals.|Charles XIV John,1818,1844,the general;Carl XVI Gustaf,1973,n,the present king
moshoe|House of Moshoeshoe|1822-n|LS|Gathered refugees on a flat-topped mountain and made a nation of them.|Moshoeshoe I,1822,1870,the founder;Letsie III,1996,n,the present king
iturb|Agustín de Iturbide|1822-1823|MX|Ten months as emperor of Mexico, from California to Panama.|Agustín I,1822,1823,the only one
coburg|Saxe-Coburg and Gotha|1831-n|BE:1831-1940/1944-n CD:1885-1960 RW+BI:1922-1962 BG:1887-1946|A small German duchy with a talent for marriage put kings on several thrones. The Belgian one remains.|Leopold I,1831,1865,Queen Victoria’s uncle;Leopold II,1865,1909,his private rule of Congo cost a huge number of lives;Philippe,2013,n,the present king of the Belgians
makt|Tupou of Tonga|1845-n|TO|Its king freed the commoners and kept Tonga out of every empire.|George Tupou I,1845,1893,the founder;Sālote,1918,1965,won over London in an open carriage in the rain;Tupou VI,2012,n,the present king
liecht|House of Liechtenstein|1719-n|LI|A family rich enough to buy a country so as to get a vote. They did not visit it for over a century.|Franz Joseph II,1938,1989,the first to live there;Hans-Adam II,1989,n,the present prince
merina|Merina of Madagascar|1540-1897|MG*:1540-1817 MG:1817-1897|Highland rulers who united most of a giant island. The last four monarchs were almost all queens.|Andrianampoinimerina,1787,1810,the unifier;Ranavalona I,1828,1861,shut out Europe;Ranavalona III,1883,1897,the last
khum|Khumalo of the Ndebele|1840-1894|ZW*|Broke away from Shaka and trekked north.|Mzilikazi,1840,1868,the founder;Lobengula,1870,1894,the last
pomare|Pōmare of Tahiti|1788-1880|PF|United Tahiti with muskets and the Bible.|Pōmare IV,1827,1877,a queen who reigned 50 years
kinga|Māori King Movement|1858-n|NZ*|Not a ruler of a state, but a chosen royal line that speaks for many Māori tribes.|Pōtatau Te Wherowhero,1858,1860,the first;Te Atairangikaahu,1966,2006,the first queen;Nga wai hono i te po,2024,n,the present queen
glucks|House of Glücksburg|1863-n|DK GR:1863-1924/1935-1973 NO:1905-n IS:1863-1944 GL:1863-n|Married so well that its founder was called the father-in-law of Europe.|Christian IX,1863,1906,the father-in-law;George I of Greece,1863,1913,king at 17;Harald V,1991,2026,king of Norway for 35 years;Frederik X,2024,n,the present king of Denmark;Haakon VIII,2026,n,the present king of Norway
thani|Al Thani|1868-n|QA|A pearl-fishing coast that became a gas giant.|Hamad,1995,2013,founded Al Jazeera;Tamim,2013,n,the present emir
nassau|Nassau-Weilburg|1890-n|LU|Luxembourg would not have a queen in 1890, so the crown moved to a cousin. It had a grand duchess by 1912.|Charlotte,1919,1964,the best loved;Henri,2000,2025,stepped down;Guillaume V,2025,n,the present grand duke
windsor|House of Windsor|1901-n|GB+CA+AU+NZ IE:1901-1936 IN:1901-1950 PK:1901-1956 BD:1901-1956 LK:1901-1972 MM:1901-1948 ZA:1910-1961 ZA*:1901-1910 NG:1914-1963 GH:1901-1960 KE:1901-1964 UG:1901-1963 TZ:1919-1962 SL:1901-1971 GM:1901-1970 ZM:1911-1964 ZW:1901-1970 BW:1901-1966 MW:1901-1966 SD:1901-1956 IL+PS:1920-1948 CY:1914-1960 MT:1901-1974 MU:1901-1992 GY:1901-1970 TT:1901-1976 BB:1901-2021 FJ:1901-1987 SG:1901-1959 JM+BS+BZ+PG+SB+AG+GD+KN+LC+VC+TV PG:1914-n|Saxe-Coburg until 1917, when a German name became awkward. Its king is still head of state in fifteen countries.|George V,1910,1936,changed the name;Edward VIII,1936,1936,gave it up for love;Elizabeth II,1952,2022,reigned 70 years;Charles III,2022,n,the present king
wangch|House of Wangchuck|1907-n|BT|The fourth king decided that his people should have a democracy, and had to talk them into it.|Ugyen Wangchuck,1907,1926,the first;Jigme Singye,1972,2006,measured national happiness;Jigme Khesar,2006,n,the present king
bogd|Bogd Khan of Mongolia|1911-1924|MN|A Tibetan-born religious leader who became emperor when the Qing fell.|Bogd Khan,1911,1924,the only one
hashem|Hashemites|1916-n|SA*:1916-1925 IQ:1921-1958 JO:1921-n SY:1920-1920|Guardians of Mecca who were promised an Arab kingdom and got several smaller ones.|Hussein bin Ali,1916,1924,began the Arab Revolt;Faisal I,1921,1933,king of Syria, then Iraq;Hussein,1952,1999,kept Jordan steady;Abdullah II,1999,n,the present king
pahlavi|Pahlavis|1925-1979|IR|A soldier and his son modernised Iran by force and fell to a revolution.|Reza Shah,1925,1941,the soldier;Mohammad Reza,1941,1979,the last shah
zogu|House of Zogu|1928-1939|AL|A politician who made himself king and is said to have survived dozens of plots.|Zog I,1928,1939,the only one
senussi|Senussi of Libya|1951-1969|LY|Leaders of a desert brotherhood, and Libya’s only royal family.|Idris I,1951,1969,overthrown while abroad
sulu|Sultans of Sulu|1405-1915|PH* MY*:1658-1878|Sea lords between the Philippines and Borneo.|Sharif ul-Hashim,1405,1480,the founder;Jamalul Kiram II,1894,1936,gave up political power in 1915
jolof|Kings of Jolof|1350-1549|SN GM*:1350-1549|The Wolof empire on the Atlantic edge of West Africa.|Ndiadiane Ndiaye,1350,1370,the founder of legend
mossi|Mossi kings|1100-1896|BF|Kingdoms of horsemen that raided Mali and outlasted it. The Mogho Naba still holds court each Friday.|Ouédraogo,1100,1130,the founder, named after a stallion
ghana|Kings of Wagadou (Ghana)|700-1200|ML*+MR*|The first great gold kingdom of West Africa. Modern Ghana borrowed its name.|Tunka Manin,1062,1076,described by a writer in Spain
gonz|Gonzaga and Este|1240-1797|IT*|Two small courts, Mantua and Ferrara, with an outsized love of painters and music.|Isabella d’Este,1490,1539,the best-connected collector in Italy
mewar|Sisodias of Mewar|1326-1949|IN*|Rajput rulers proud of never bowing to the Mughals for long.|Maharana Pratap,1572,1597,fought Akbar from the hills
gwyn|Princes of Gwynedd|844-1283|GB*|The strongest of the Welsh kingdoms.|Rhodri the Great,844,878,united much of Wales;Llywelyn the Last,1246,1282,the last prince of Wales
taras|Purépecha kings|1350-1530|MX*|Metalworkers of west Mexico who beat the Aztecs in battle.|Tariacuri,1350,1400,the founder
`;
/* How families are related or replaced one another: a | b | kind | year | what happened */
const KIN=`
argead|ptol|heir|-305|One of Alexander’s generals took Egypt.
argead|seleu|heir|-312|Another general took the east.
argead|antig|heir|-276|A third general’s family ended up with Macedon.
carol|otton|heir|919|With no Carolingian left in Germany, the dukes chose a Saxon.
mero|carol|coup|751|The palace managers sent the last king to a monastery.
carol|capet|heir|987|The nobles passed over the last Carolingian.
capet|valois|branch|1328|The main line died out, so a cousin took over.
valois|bourb|branch|1589|Both descended from Saint Louis.
bourb|bourbs|branch|1700|Louis XIV’s grandson inherited Spain, and Europe fought about it for 13 years.
bourbs|bourbn|branch|1734|A younger son of the Spanish king got Naples.
capet|angevin|branch|1266|A brother of Saint Louis conquered Naples.
capet|burgpt|branch|1139|A distant Capetian cousin founded Portugal.
burgpt|aviz|branch|1385|An illegitimate half-brother won the crown.
aviz|braga|branch|1640|Another illegitimate branch of the same house.
norman|plant|marriage|1128|Matilda, the Conqueror’s granddaughter, married Geoffrey of Anjou.
wessex|norman|marriage|1100|Henry I married a descendant of Alfred the Great.
plant|tudor|marriage|1486|Henry VII married Elizabeth of York and ended the Wars of the Roses.
tudor|stuart|marriage|1503|Margaret Tudor married James IV. A century later their great-grandson got both crowns.
stuart|hanov|marriage|1658|A granddaughter of James I married the ruler of Hanover.
stuart|orange|marriage|1677|Mary Stuart married William of Orange. They took the throne together.
hanov|windsor|marriage|1840|Victoria married Albert of Saxe-Coburg.
coburg|windsor|branch|1840|Prince Albert came from the same small duchy as Belgium’s kings.
glucks|windsor|marriage|1947|Philip, born a prince of Greece and Denmark, married the future Elizabeth II.
hanov|hohenz|marriage|1858|Victoria’s eldest daughter married the heir to Prussia. Her son was Kaiser Wilhelm II.
hanov|romanov|marriage|1894|Victoria’s granddaughter Alix married Nicholas II.
glucks|romanov|marriage|1866|Dagmar of Denmark became Empress of Russia.
trast|habsp|marriage|1496|Joanna of Castile married Philip of Habsburg.
trast|tudor|marriage|1509|Catherine of Aragon married Henry VIII.
habs|habsp|branch|1556|Charles V gave Spain to his son and Austria to his brother.
habsp|aviz|marriage|1526|A Portuguese marriage let Philip II claim Portugal in 1580.
habsp|bourbs|heir|1700|The last Habsburg left Spain to a Bourbon.
habs|jagi|marriage|1515|A double wedding brought Bohemia and Hungary to the Habsburgs in 1526.
habs|bourb|marriage|1770|Marie Antoinette, daughter of Maria Theresa, married the future Louis XVI.
habs|napol|marriage|1810|Napoleon married the emperor’s daughter Marie Louise.
habs|braga|marriage|1817|Leopoldina of Austria became Brazil’s first empress.
medici|valois|marriage|1533|Catherine de’ Medici married the future Henry II.
medici|bourb|marriage|1600|Marie de’ Medici married Henry IV.
medici|habs|heir|1737|When the last Medici duke died, Florence went to a Habsburg husband.
gedim|jagi|branch|1386|A grandson of Gediminas took the Polish crown.
angevin|jagi|marriage|1386|Jadwiga of Anjou married Jogaila of Lithuania.
piast|angevin|marriage|1320|A Polish princess married the king of Hungary.
arpad|angevin|marriage|1270|An Árpád princess carried the claim to Hungary.
premys|luxem|marriage|1310|Elisabeth of Bohemia married John of Luxembourg.
luxem|habs|marriage|1422|Elisabeth of Luxembourg married a Habsburg.
vasa|jagi|marriage|1562|Catherine Jagiellon married John of Sweden.
vasa|zweib|branch|1654|Christina handed the crown to her cousin.
gottorp|bernad|heir|1810|A childless king adopted Marshal Bernadotte.
oldenb|glucks|branch|1863|A younger branch took over when the main line ended.
oldenb|romanov|branch|1762|After Peter III, the Romanovs were Oldenburgs on the father’s side.
rurik|capet|marriage|1051|Anna of Kyiv married Henry I of France.
rurik|romanov|marriage|1547|Ivan the Terrible’s first wife was Anastasia Romanovna.
palaio|rurik|marriage|1472|The last emperor’s niece Zoe married Ivan III of Moscow.
macedo|otton|marriage|972|Theophanu came from Constantinople to marry Otto II.
macedo|rurik|marriage|989|An emperor’s sister married Volodymyr of Kyiv.
hautev|hohens|marriage|1186|Constance of Sicily married Henry VI. Frederick II was their son.
barcel|hohens|marriage|1262|Constance of Hohenstaufen took the claim to Sicily to Aragon.
umayy|abbas|coup|750|The Abbasids invited the Umayyad princes to dinner and killed them.
umayy|cordoba|branch|756|The one who got away.
almorav|almohad|conquest|1147|Marrakesh fell.
fatim|ayyub|coup|1171|Saladin was their vizier.
ayyub|mamluk|coup|1250|Their own slave soldiers took over.
mongol|yuan|branch|1271|Kublai was Genghis’s grandson.
mongol|ilkhan|branch|1256|So was Hulagu.
mongol|golden|branch|1242|And Batu.
mongol|chagat|branch|1260|Chagatai was the second son.
golden|giray|branch|1441|A breakaway branch in Crimea.
golden|kazakh|branch|1465|Two sultans led their people away to found the Kazakh khanate.
timur|mughal|branch|1526|Babur was Timur’s great-great-great-grandson.
mongol|mughal|marriage|1483|Babur’s mother descended from Genghis Khan.
parth|arsarm|branch|52|A Parthian prince became king of Armenia.
artax|parth|conquest|12|The Parthian and Roman spheres closed in.
achae|argead|conquest|-330|Alexander burned Persepolis.
media|achae|conquest|-550|Cyrus overthrew the Medes. Ancient writers say that their king was his grandfather.
ptol|jclau|conquest|-30|Cleopatra lost to Augustus.
kush|assy|conquest|-656|Assyria pushed the Kushites out of Egypt.
goguryeo|silla|conquest|668|Silla and Tang China brought it down.
kamak|yamato|heir|1192|The emperor reigned and the shogun ruled.
tokug|yamato|heir|1868|The last shogun handed power back to the emperor.
yi|yamato|conquest|1910|Japan annexed Korea.
ming|qing|conquest|1644|The Manchus came through a gate opened by a Ming general.
sui|tang|coup|618|The first Tang emperor was a cousin of the last Sui.
aztec|habsp|conquest|1521|Cortés took Tenochtitlan with many local allies.
incas|habsp|conquest|1533|Pizarro arrived in the middle of an Inca civil war.
palaio|ottom|conquest|1453|Mehmed II took Constantinople.
mamluk|ottom|conquest|1517|Selim I took Egypt.
sasan|rashid|conquest|651|The last Persian king was killed in a mill.
nasrid|trast|conquest|1492|Granada surrendered in the same year that Columbus sailed.
safav|afshar|coup|1736|Nader Shah was their general.
ayutt|konb|conquest|1767|Burma destroyed the city.
kameh|hanov|friend|1862|Queen Victoria was godmother to the Hawaiian crown prince.
coburg|braga|marriage|1836|Ferdinand of Saxe-Coburg married Maria II of Portugal.
savoy|solom|conquest|1936|Italy invaded and Haile Selassie went into exile.
yuan|nborj|branch|1368|Driven out of China, the family went home to Mongolia.
nborj|qing|conquest|1634|The last khan’s son handed over his seal.
han|kings3|coup|220|The last Han emperor was made to step down.
kings3|jin|coup|266|A general’s family swallowed all three.
qin|han|coup|-206|A peasant rebel came out on top.
tang|fivedy|coup|907|A former salt smuggler killed the last Tang emperor.
fivedy|song|coup|960|His own troops put the yellow robe on the first Song emperor.
romek|repub|coup|-509|The Romans threw out their last king and swore never to have another.
repub|jclau|heir|-27|Julius Caesar’s adopted son ended it, politely.
calak|tikal|conquest|695|Tikal beat its great rival after a century and a half.
e17|e18|branch|-1550|The same family. Ahmose finished the war his father began.
epirus|argead|marriage|-357|Olympias married Philip II. Their son was Alexander.
nect|achae|conquest|-343|Persia took Egypt back.
khum|zulu|branch|1823|Mzilikazi had been one of Shaka’s commanders.
glucks|bourbs|marriage|1962|Sofia of Greece married Juan Carlos of Spain.
bernad|glucks|marriage|1935|Ingrid of Sweden married the future king of Denmark.
napol|bernad|marriage|1823|Josephine, granddaughter of Napoleon’s first wife, became queen of Sweden.
hashem|saud|conquest|1925|Ibn Saud drove the Hashemites out of Mecca.
tutong|makt|marriage|1845|The new line had long married into the sacred one.
abbas|mongol|conquest|1258|Baghdad fell to Genghis’s grandson.
`;
