/* London. id | name | lat,lon | opened or happened | gone (blank = still there) | kind | in a few words */
const KIND={water:['Rivers and bridges','#1d6fa5'],power:['Kings and Parliament','#7a2a8c'],pray:['Churches','#8a6a1f'],trade:['Money and trade','#1f6b46'],fun:['Out for the evening','#d3222a'],mind:['Museums and ideas','#c2570c'],live:['Homes and parks','#4d7c0f'],go:['Stations and roads','#1f2f5c'],bad:['Fire, plague and war','#111827']};
const SITES=`
londinium|Londinium|51.5128,-0.0880|47||trade|Roman traders bridged the river at the first firm ground, and a town followed.
bridge|London Bridge|51.5079,-0.0877|50||water|There has been one here for most of 2000 years. For five centuries it had houses on it. The 1831 one is in Arizona.
boudica|Boudica burns London|51.5118,-0.0855|60|61|bad|She burnt it so well that there is still a red layer of ash under the City.
amphi|Roman amphitheatre|51.5155,-0.0920|70|300|fun|Held 7000 people. Found by accident in 1988, under the Guildhall art gallery.
mithras|Temple of Mithras|51.5124,-0.0906|240|400|pray|A dark, secret temple for soldiers. Now under a bank’s headquarters.
wall|Roman wall|51.5181,-0.0968|200||live|Six metres high, and it still decides where the City ends.
lunden|Lundenwic|51.5117,-0.1230|650|886|trade|The Saxons ignored the Roman ruins and lived where Covent Garden is now.
alfred|Alfred moves back inside|51.5110,-0.0935|886||power|King Alfred refounded the city within the walls, against the Vikings.
stpauls|St Paul’s Cathedral|51.5138,-0.0984|604||pray|This is at least the fourth. Wren’s opened in stages up to 1710.
abbey|Westminster Abbey|51.4993,-0.1273|1065||pray|Every coronation since 1066.
whall|Westminster Hall|51.4994,-0.1254|1097||power|The roof beams from the 1390s are still holding.
tower|Tower of London|51.5081,-0.0759|1078||power|Fortress, palace, mint, prison and, for 600 years, a zoo.
barts|St Bartholomew’s Hospital|51.5177,-0.1000|1123||mind|Still treating people on the spot where it began.
smith|Smithfield|51.5190,-0.1010|1174||trade|Meat market, jousting ground and place of execution.
borough|Borough Market|51.5055,-0.0905|1014||trade|People have been buying food by the bridge for about a thousand years.
lambeth|Lambeth Palace|51.4955,-0.1200|1200||power|Home of the Archbishop of Canterbury.
guild|Guildhall|51.5159,-0.0920|1411||power|Where the City’s merchants ran the City.
death|The Black Death|51.5190,-0.0990|1348|1350|bad|Killed perhaps half of London. Crossrail’s builders found a burial ground at Charterhouse.
hampton|Hampton Court|51.4036,-0.3378|1514||power|Cardinal Wolsey’s house, until Henry VIII admired it too much.
hydepark|Hyde Park|51.5073,-0.1657|1637||live|Henry VIII’s hunting ground, opened to everyone by Charles I.
deptford|Deptford Dockyard|51.4860,-0.0290|1513|1869|trade|Henry VIII’s shipyard. Drake was knighted beside it.
exchange|Royal Exchange|51.5136,-0.0871|1571||trade|The first shopping arcade, with the first gossip about prices.
theatre|The Theatre|51.5246,-0.0797|1576|1598|fun|When the lease ran out, the actors took it apart one night and carried it over the river.
rose|The Rose|51.5067,-0.0957|1587|1605|fun|Bankside’s first playhouse. Its foundations are kept under water in a basement.
globe|The Globe|51.5067,-0.0945|1599|1644|fun|Shakespeare’s stage. A cannon set the roof alight in 1613.
covent|Covent Garden|51.5120,-0.1229|1631||trade|Piazza, then vegetables, then opera, then shoppers.
queens|Queen’s House|51.4812,-0.0037|1635||power|The first truly classical house in England.
execut|Charles I is beheaded|51.5046,-0.1258|1649|1649|bad|Outside his own Banqueting House. He wore two shirts so as not to shiver.
coffee|The first coffee house|51.5130,-0.0862|1652|1666|trade|News, insurance and science all came out of coffee houses.
plague|The Great Plague|51.5160,-0.1250|1665|1666|bad|It began in the parish of St Giles and killed around 100,000 people.
fire|The Great Fire|51.5096,-0.0864|1666|1666|bad|A baker’s oven in Pudding Lane, four days of east wind, and 13,000 houses gone.
monument|The Monument|51.5101,-0.0859|1677||mind|As tall as its distance from the baker’s shop. Wren and Hooke also meant it to be a telescope.
obs|Royal Observatory|51.4779,-0.0015|1675||mind|The world sets its clocks and its maps from here.
lloyds|Lloyd’s|51.5131,-0.0822|1688||trade|A coffee house where sailors talked, and then insured the world.
boe|Bank of England|51.5142,-0.0885|1694||trade|Eight levels of vault and a very large amount of gold.
spital|Spitalfields|51.5196,-0.0748|1682||live|Huguenots, then Irish, then Jewish, then Bangladeshi families. One building has been a church, a synagogue and a mosque.
buck|Buckingham Palace|51.5014,-0.1419|1703||power|Built as a duke’s town house.
kensing|Kensington Palace|51.5050,-0.1877|1689||power|William III had asthma, and wanted cleaner air.
bm|British Museum|51.5194,-0.1270|1759||mind|Free from the first day, though you had to apply in writing. Much in it is claimed by somewhere else.
kew|Kew Gardens|51.4787,-0.2956|1759||live|The largest collection of living plants anywhere.
westbr|Westminster Bridge|51.5009,-0.1219|1750||water|Until this opened, London had managed with one bridge.
lords|Lord’s|51.5294,-0.1729|1814||fun|The third ground that Thomas Lord laid out.
regents|Regent’s Park|51.5313,-0.1570|1818||live|Meant to be villas for the Prince Regent’s friends.
docks|West India Docks|51.5060,-0.0200|1802|1980|trade|Built for sugar grown by enslaved people. Now Canary Wharf.
katha|St Katharine Docks|51.5066,-0.0715|1828||trade|Eleven thousand people lost their homes to make room.
traf|Trafalgar Square|51.5080,-0.1281|1844||live|Nelson’s column has a police box and a lot of history at its foot.
zoo|London Zoo|51.5353,-0.1534|1828||mind|The first scientific zoo.
nat|National Gallery|51.5089,-0.1283|1824||mind|It began as 38 paintings in a house on Pall Mall.
ucl|University College London|51.5246,-0.1340|1826||mind|The first in England to take students of any religion. Its founder’s dressed skeleton is on show.
tunnel|Thames Tunnel|51.5030,-0.0530|1843||water|The first tunnel under any navigable river. The Overground still runs through it.
euston|Euston|51.5282,-0.1337|1837||go|The first main-line station in the capital.
kingsx|King’s Cross|51.5308,-0.1238|1852||go|Boudica is not under platform 10. People still ask.
parl|Houses of Parliament|51.4995,-0.1248|1840||power|Rebuilt after the old palace burnt down in 1834, thanks to a stove full of tally sticks.
bigben|Big Ben|51.5007,-0.1246|1859||power|The name of the bell, which cracked within months and still sounds slightly off.
crystal|Crystal Palace, Hyde Park|51.5025,-0.1720|1851|1852|mind|The Great Exhibition: a glass hall three times as long as St Paul’s.
cp2|Crystal Palace, Sydenham|51.4222,-0.0756|1854|1936|fun|Moved piece by piece, and burnt in a single night. The dinosaurs survived.
broad|The Broad Street pump|51.5133,-0.1366|1854|1854|bad|John Snow drew the cholera deaths on a map, and the pump was in the middle.
sewer|Bazalgette’s sewers|51.5300,0.0050|1865||water|The Great Stink moved Parliament to pay. He guessed at the population and doubled the pipes.
va|Victoria and Albert Museum|51.4966,-0.1722|1857||mind|The first museum with a restaurant.
nhm|Natural History Museum|51.4967,-0.1764|1881||mind|Look up: every arch has an animal on it.
rah|Royal Albert Hall|51.5009,-0.1774|1871||fun|The echo was so bad that people said you heard every piece twice.
met|The first underground|51.5203,-0.1750|1863||go|Steam trains in a tunnel, from Paddington to Farringdon.
towbr|Tower Bridge|51.5055,-0.0754|1894||water|In 1952 a bus had to jump the gap as it opened.
ripper|Whitechapel|51.5170,-0.0650|1888|1888|live|Newspapers made the murders famous. Reformers made the poverty famous.
harrods|Harrods|51.4994,-0.1632|1849||trade|Offered brandy to customers shaken by its first moving staircase.
tate|Tate Britain|51.4911,-0.1278|1897||mind|Stands where a huge prison used to be.
olym1|The 1908 Olympics|51.5136,-0.2270|1908|1985|fun|White City was built because Vesuvius erupted and Rome dropped out.
sufg|The Suffragettes|51.5133,-0.1148|1906|1914|power|Their headquarters was at Clement’s Inn, near the Strand.
selfr|Selfridges|51.5144,-0.1526|1909||trade|Put a real aeroplane on show and sold perfume at the front door.
cable|Cable Street|51.5110,-0.0590|1936|1936|power|The East End stopped a Fascist march with barricades and chamber pots.
blitz|The Blitz|51.5100,-0.0700|1940|1941|bad|Bombed on 57 nights in a row. People slept on the platforms.
cwr|Churchill War Rooms|51.5021,-0.1293|1939|1945|power|The lights were switched off in 1945, and it was left as it was.
wemb|Wembley|51.5560,-0.2796|1923||fun|The twin towers went in 2003. The arch can be seen from half of London.
windrush|Windrush arrivals|51.4530,-0.1390|1948||live|Many from the ship were first housed in a deep shelter at Clapham, and looked for work in nearby Brixton.
rfh|Royal Festival Hall|51.5058,-0.1167|1951||fun|What is left of the Festival of Britain.
smog|The Great Smog|51.5070,-0.1000|1952|1952|bad|Five days of yellow dark killed as many as 12,000 people and led to the Clean Air Act.
heath|Heathrow|51.4700,-0.4543|1946||go|Began with army tents for terminals.
carnaby|Carnaby Street|51.5130,-0.1389|1958||fun|Where the sixties went to buy trousers.
notting|Notting Hill Carnival|51.5170,-0.2050|1966||fun|Grew from Trinidadian carnival and from a community answering riots with music.
abbeyrd|Abbey Road|51.5320,-0.1779|1931||fun|A recording studio with the most photographed zebra crossing in the world.
bt|BT Tower|51.5215,-0.1389|1965||go|It was an official secret and left off maps, although it was the tallest building in London.
barbi|Barbican|51.5200,-0.0938|1969||live|Built on ground flattened in one night in 1940.
nt|National Theatre|51.5070,-0.1140|1976||fun|Loved by some, and compared to a power station by a future king.
barrier|Thames Barrier|51.4970,0.0367|1982||water|Closed over 200 times so far to keep the sea out of the city.
brix|Brixton uprising|51.4613,-0.1156|1981|1981|power|Three days that changed how Britain talked about policing and race.
canary|Canary Wharf|51.5049,-0.0195|1991||trade|Banks where the bananas used to land.
chan|Channel Tunnel trains|51.5031,-0.1132|1994||go|Paris in under three hours, from Waterloo first and St Pancras since 2007.
eye|London Eye|51.5033,-0.1196|2000||fun|Put up for five years. It is still there.
modern|Tate Modern|51.5076,-0.0994|2000||mind|A power station full of ideas.
millb|Millennium Bridge|51.5096,-0.0985|2000||water|Wobbled so much that it shut after two days.
gherkin|The Gherkin|51.5145,-0.0803|2004||trade|Only one piece of its glass is curved, at the very top.
bombs|The 7 July bombings|51.5246,-0.1290|2005|2005|bad|Fifty-two people were killed on three Tube trains and a bus.
shard|The Shard|51.5045,-0.0865|2012||live|The tallest building in Britain, sketched first on a restaurant menu.
olym3|Olympic Park|51.5430,-0.0166|2012||fun|The first city to hold the Games three times, on land that had been rubbish and railways.
grenf|Grenfell Tower|51.5140,-0.2158|2017|2017|bad|Seventy-two people died. The inquiry found that all of the deaths were avoidable.
batter|Battersea Power Station|51.4820,-0.1445|1933||go|Made a fifth of London’s electricity, and now has shops.
eliz|Elizabeth line|51.5174,-0.0830|2022||go|The diggers found 68 million years of things on the way.
tideway|The super sewer|51.4850,-0.0700|2025||water|Twenty-five kilometres long, finished to do what Bazalgette’s could no longer manage.
`;
/* Old rivers, now mostly in pipes under the streets (rough courses) */
const RIVERS={Fleet:'51.562,-0.165 51.548,-0.148 51.538,-0.137 51.531,-0.125 51.525,-0.113 51.518,-0.105 51.511,-0.104',Walbrook:'51.524,-0.084 51.518,-0.088 51.513,-0.090 51.510,-0.091',Tyburn:'51.553,-0.165 51.535,-0.160 51.520,-0.152 51.510,-0.147 51.502,-0.141 51.496,-0.134 51.489,-0.130',Westbourne:'51.553,-0.182 51.535,-0.188 51.516,-0.180 51.507,-0.172 51.499,-0.160 51.491,-0.156 51.485,-0.154',Effra:'51.425,-0.085 51.437,-0.095 51.452,-0.106 51.465,-0.112 51.478,-0.113 51.486,-0.123',Neckinger:'51.496,-0.105 51.496,-0.090 51.499,-0.078 51.502,-0.073',Lea:'51.600,-0.045 51.575,-0.045 51.553,-0.030 51.535,-0.018 51.520,-0.008 51.507,0.005'};
const THAMES='51.405,-0.340 51.394,-0.318 51.411,-0.308 51.431,-0.325 51.446,-0.318 51.457,-0.307 51.470,-0.322 51.484,-0.306 51.487,-0.287 51.476,-0.268 51.470,-0.254 51.484,-0.252 51.489,-0.237 51.481,-0.227 51.469,-0.215 51.464,-0.200 51.463,-0.188 51.472,-0.179 51.481,-0.170 51.484,-0.155 51.484,-0.140 51.487,-0.127 51.496,-0.1235 51.503,-0.121 51.508,-0.117 51.510,-0.104 51.509,-0.096 51.508,-0.088 51.5055,-0.075 51.503,-0.062 51.504,-0.050 51.509,-0.038 51.505,-0.029 51.494,-0.030 51.485,-0.022 51.4845,-0.008 51.492,-0.002 51.502,-0.003 51.507,0.003 51.499,0.012 51.495,0.025 51.496,0.037 51.494,0.052 51.496,0.066 51.506,0.078 51.513,0.095';
const WALL='51.5080,-0.0760 51.5113,-0.0760 51.5142,-0.0768 51.5163,-0.0815 51.5170,-0.0890 51.5180,-0.0925 51.5180,-0.0968 51.5160,-0.0975 51.5150,-0.1010 51.5118,-0.1030 51.5108,-0.0970 51.5097,-0.0880 51.5085,-0.0800 51.5080,-0.0760';
const FIRE='51.5095,-0.0800 51.5120,-0.0812 51.5140,-0.0845 51.5155,-0.0900 51.5172,-0.0960 51.5180,-0.1010 51.5165,-0.1070 51.5135,-0.1100 51.5112,-0.1085 51.5108,-0.0970 51.5095,-0.0880 51.5090,-0.0830';
/* Roughly how far the built-up city reached: year, then west, east, north, south in degrees, and people */
const GROW=[[60,-.093,-.080,51.514,51.508,1e4],[150,-.104,-.075,51.518,51.504,45e3],[450,-.094,-.082,51.513,51.509,500],[700,-.129,-.113,51.516,51.509,8e3],[900,-.103,-.078,51.516,51.506,1e4],[1100,-.108,-.074,51.518,51.503,18e3],[1300,-.128,-.070,51.520,51.500,8e4],[1400,-.126,-.072,51.520,51.501,4e4],[1550,-.130,-.066,51.522,51.499,12e4],[1666,-.142,-.050,51.525,51.496,46e4],[1750,-.156,-.040,51.529,51.492,675e3],[1801,-.168,-.030,51.535,51.486,11e5],[1850,-.200,-.010,51.552,51.468,24e5],[1900,-.262,.035,51.590,51.425,65e5],[1939,-.40,.14,51.655,51.365,86e5],[1988,-.44,.17,51.668,51.352,67e5],[2026,-.45,.18,51.670,51.350,9.1e6]];
/* Railways under the ground. Name | opened | colour | stops as lat,lon (a sketch of the first stretches, not every station) */
const TUBE=`
Metropolitan|1863|#9b0056|51.5154,-0.1755 51.5203,-0.1630 51.5226,-0.1571 51.5238,-0.1439 51.5256,-0.1360 51.5308,-0.1238 51.5203,-0.1053 51.5180,-0.0977 51.5178,-0.0823
District|1868|#007d32|51.4945,-0.1829 51.4941,-0.1738 51.4924,-0.1565 51.4965,-0.1447 51.4994,-0.1335 51.5010,-0.1254 51.5074,-0.1223 51.5111,-0.1141 51.5120,-0.1031 51.5113,-0.0904 51.5098,-0.0766
Northern|1890|#1b1b1b|51.4653,-0.1300 51.4723,-0.1229 51.4819,-0.1130 51.4884,-0.1053 51.4943,-0.1001 51.5011,-0.0943 51.5052,-0.0864 51.5133,-0.0886 51.5186,-0.0886 51.5256,-0.0875 51.5322,-0.1058
Central|1900|#dc241f|51.5046,-0.2187 51.5071,-0.2057 51.5094,-0.1967 51.5107,-0.1870 51.5117,-0.1755 51.5136,-0.1586 51.5142,-0.1494 51.5152,-0.1418 51.5165,-0.1310 51.5174,-0.1200 51.5183,-0.1111 51.5149,-0.0973 51.5133,-0.0886
Bakerloo|1906|#b36305|51.5226,-0.1571 51.5234,-0.1466 51.5152,-0.1418 51.5098,-0.1342 51.5074,-0.1223 51.5031,-0.1132 51.4991,-0.1115 51.4943,-0.1001
Piccadilly|1906|#0019a8|51.4902,-0.2132 51.4945,-0.1829 51.4941,-0.1738 51.5015,-0.1607 51.5027,-0.1527 51.5067,-0.1428 51.5098,-0.1342 51.5113,-0.1281 51.5129,-0.1243 51.5174,-0.1200 51.5230,-0.1244 51.5308,-0.1238 51.5463,-0.1033 51.5642,-0.1065
Victoria|1968|#0098d8|51.5828,-0.0199 51.5882,-0.0594 51.5642,-0.1065 51.5463,-0.1033 51.5308,-0.1238 51.5282,-0.1337 51.5152,-0.1418 51.5067,-0.1428 51.4965,-0.1447 51.4893,-0.1334 51.4861,-0.1228 51.4723,-0.1229 51.4627,-0.1145
Jubilee|1979|#7b868c|51.5226,-0.1571 51.5142,-0.1494 51.5067,-0.1428 51.5010,-0.1254 51.5031,-0.1132 51.5037,-0.1048 51.5052,-0.0864 51.4979,-0.0637 51.4982,-0.0495 51.5033,-0.0187 51.5005,0.0039 51.5138,0.0085 51.5416,-0.0033
Elizabeth|2022|#6950a1|51.5154,-0.1755 51.5142,-0.1494 51.5165,-0.1310 51.5203,-0.1053 51.5178,-0.0823 51.5195,-0.0598 51.5060,-0.0180 51.5095,0.0279 51.4915,0.0716
`;
