/* Space. Worlds: id | name | distance from the Sun in millions of km | year length in days | degrees round the Sun on 1 Jan 2000 | drawn size | colour | in a few words */
const WORLDS=`
sun|The Sun|0|1|0|26|#ffcf4a|Holds 99.8 per cent of everything in the solar system.
mercury|Mercury|58|88|252|5|#b8a89a|A year of 88 days, and mornings hot enough to melt lead.
venus|Venus|108|224.7|182|9|#f0c98a|Our twin in size, with rain of acid and the pressure of a deep ocean.
earth|Earth|150|365.25|100|10|#4aa8ff|The only place known to have anyone looking back.
mars|Mars|228|687|355|7|#ff6a3c|The only planet populated entirely by robots.
ceres|Asteroids|414|1682|160|4|#a59d92|Left-over building material, mostly spread very thin.
jupiter|Jupiter|778|4333|34|20|#e8b98a|Heavier than all the other planets put together, twice over.
saturn|Saturn|1434|10759|50|17|#f2dca0|Rings a few hundred thousand kilometres across and, in places, ten metres thick.
uranus|Uranus|2871|30687|314|13|#9fe8ea|Lies on its side, and has had one visitor.
neptune|Neptune|4495|60190|304|13|#5b82ff|Found with a pencil before it was seen, and has also had one visitor.
pluto|Pluto and beyond|5906|90560|238|4|#dbc3b0|Has a heart-shaped glacier of frozen nitrogen.
`;
const WHO={us:['United States','#4d8dff'],ru:['Soviet Union and Russia','#ff4d4d'],eu:['Europe','#ffd23f'],cn:['China','#ff8a3c'],jp:['Japan','#ff9ec7'],in:['India','#5fe08a'],x:['Others and together','#c9b8ff']};
/* id | name | launched | ended (blank = still going) | who | where to | crew: 1 if people flew | in a few words */
const MIS=`
sputnik|Sputnik 1|1957|1958|ru|earth||A metal ball that beeped for three weeks and frightened a superpower.
laika|Sputnik 2|1957|1958|ru|earth||Carried Laika, a stray dog from Moscow. There was never a plan to bring her back.
luna2|Luna 2|1959|1959|ru|moon||The first thing from Earth to touch another world, at high speed.
luna3|Luna 3|1959|1960|ru|moon||Showed people the far side of the Moon for the first time.
vostok|Vostok 1|1961|1961|ru|earth|1|Yuri Gagarin went once round the world in 108 minutes, and landed by parachute in a field.
friend7|Friendship 7|1962|1962|us|earth|1|John Glenn’s orbit, on numbers that he asked Katherine Johnson to check by hand.
mariner2|Mariner 2|1962|1963|us|venus||The first success at another planet.
telstar|Telstar 1|1962|1963|x|earth||Live television across the Atlantic, and a hit record named after it.
vostok6|Vostok 6|1963|1963|ru|earth|1|Valentina Tereshkova, a textile worker, spent longer up there than all the American astronauts so far together.
mariner4|Mariner 4|1964|1967|us|mars||First close pictures of Mars. No canals and no Martians.
voskhod2|Voskhod 2|1965|1965|ru|earth|1|Alexei Leonov floated outside, and his suit swelled so much that he barely got back in.
venera3|Venera 3|1965|1966|ru|venus||The first craft to strike another planet.
luna9|Luna 9|1966|1966|ru|moon||The first soft landing, which proved that the Moon was not deep dust.
apollo8|Apollo 8|1968|1968|us|moon|1|Three men went round the Moon at Christmas and photographed the Earth rising.
apollo11|Apollo 11|1969|1969|us|moon|1|Two people walked on the Moon, and one waited in orbit.
apollo13|Apollo 13|1970|1970|us|moon|1|An explosion, a lifeboat built from the lander and four days of clever people being calm.
venera7|Venera 7|1970|1970|ru|venus||The first landing on another planet. It lasted 23 minutes.
lunokhod|Lunokhod 1|1970|1971|ru|moon||A Soviet rover shaped like a bath, driven from Earth for ten months.
salyut|Salyut 1|1971|1971|ru|earth|1|The first space station. Its only crew died on the way home.
mars3|Mars 3|1971|1972|ru|mars||The first soft landing on Mars, followed by about 20 seconds of signal.
pioneer10|Pioneer 10|1972|2003|us|jupiter||First through the asteroids and first to Jupiter, with a picture of us on the side.
apollo17|Apollo 17|1972|1972|us|moon|1|The last people on the Moon, so far.
skylab|Skylab|1973|1979|us|earth|1|A station made out of a spare Moon rocket. Bits of it fell on Australia.
mariner10|Mariner 10|1973|1975|us|mercury||Used Venus as a slingshot to reach Mercury.
venera9|Venera 9|1975|1975|ru|venus||The first picture from the surface of another planet: flat rocks under an orange sky.
soyuzap|Apollo-Soyuz|1975|1975|x|earth|1|Two rival countries docked and shook hands.
viking|Viking 1 and 2|1975|1982|us|mars||Landed on Mars and tested the soil for life. People still argue about the results.
voyager2|Voyager 2|1977||us|neptune||The only craft to visit all four giant planets.
voyager1|Voyager 1|1977||us|out||The furthest thing people have ever made. Its signal takes almost a day to arrive.
shuttle|Space Shuttle|1981|2011|us|earth|1|135 flights, two terrible losses and most of a space station carried up.
vega|Vega 1 and 2|1984|1987|ru|venus||Dropped balloons into the clouds of Venus, and went on to Halley’s Comet.
giotto|Giotto|1985|1992|eu|comet||Flew within 600 km of Halley’s Comet and was sandblasted.
mir|Mir|1986|2001|ru|earth|1|Lived in for ten years without a break. One cosmonaut stayed 437 days.
magellan|Magellan|1989|1994|us|venus||Mapped Venus through the clouds with radar.
galileo|Galileo|1989|2003|us|jupiter||Found signs of an ocean under the ice of Europa, and was crashed on purpose to protect it.
hubble|Hubble Space Telescope|1990||x|scope||Launched with blurred sight, and then given spectacles by astronauts.
ulysses|Ulysses|1990|2009|eu|sun||Went over the poles of the Sun.
soho|SOHO|1995||eu|sun||Watches the Sun, and has found over 5000 comets by accident.
pathf|Mars Pathfinder|1996|1997|us|mars||Bounced to a stop on airbags and let out Sojourner, the first rover on Mars.
cassini|Cassini-Huygens|1997|2017|x|saturn||Thirteen years at Saturn, a landing on Titan and a final dive.
iss|International Space Station|1998||x|earth|1|Someone has been living there every day since November 2000.
stardust|Stardust|1999|2006|us|comet||Brought back dust from the tail of a comet.
near|NEAR Shoemaker|1996|2001|us|ceres||The first landing on an asteroid, by a craft never meant to land.
hayabusa|Hayabusa|2003|2010|jp|ceres||Almost everything broke, and it still brought home grains of an asteroid.
marsex|Mars Express|2003||eu|mars||Europe’s first mission to Mars, and still working.
spirit|Spirit and Opportunity|2003|2018|us|mars||Built for 90 days. One of them lasted nearly 15 years.
rosetta|Rosetta|2004|2016|eu|comet||Orbited a comet, and dropped a lander that bounced into a shadow.
messenger|MESSENGER|2004|2015|us|mercury||Found ice at the poles of the planet nearest the Sun.
newhor|New Horizons|2006||us|pluto||Nine years to Pluto, and through in a few hours.
dawn|Dawn|2007|2018|us|ceres||Orbited two different worlds, Vesta and Ceres, on a gentle blue ion engine.
chandra1|Chandrayaan-1|2008|2009|in|moon||India’s first trip to the Moon helped to find water there.
kepler|Kepler|2009|2018|us|scope||Showed that there are more planets than stars.
curiosity|Curiosity|2011||us|mars||Lowered from a hovering crane. It has been climbing a mountain ever since.
juno|Juno|2011||us|jupiter||Runs on sunlight five times further out than we are.
mangal|Mars Orbiter Mission|2013|2022|in|mars||India reached Mars at the first attempt, for less than some films cost.
yutu|Chang’e 3|2013||cn|moon||China’s first Moon landing, with a rover called Jade Rabbit.
hayabusa2|Hayabusa2|2014||jp|ceres||Shot a crater into an asteroid, collected the dust and set off for another.
osiris|OSIRIS-REx|2016||us|ceres||Brought back a handful of Bennu, with the ingredients of life in it.
insight|InSight|2018|2022|us|mars||Listened to more than a thousand marsquakes.
parker|Parker Solar Probe|2018||us|sun||The fastest thing ever built. It flies through the Sun’s outer air.
bepi|BepiColombo|2018||x|mercury||Two orbiters, one European and one Japanese, on the slow road to Mercury.
change4|Chang’e 4|2018||cn|moon||The first landing on the far side of the Moon.
hope|Hope|2020||x|mars||The Arab world’s first mission to another planet.
tianwen|Tianwen-1|2020||cn|mars||China orbited, landed and drove at the first try.
persev|Perseverance and Ingenuity|2020||us|mars||A rover collecting samples, and a helicopter that made 72 flights where five were planned.
change5|Chang’e 5|2020||cn|moon||The first Moon rocks brought home since 1976.
tiangong|Tiangong|2021||cn|earth|1|China’s own space station.
dart|DART|2021|2022|us|ceres||Hit an asteroid on purpose and changed its path. A good trick to know.
lucy|Lucy|2021||us|jupiter||On its way to asteroids that share Jupiter’s orbit. Named after the fossil.
webb|James Webb Space Telescope|2021||x|scope||A folded golden mirror that sees galaxies as they were over 13 billion years ago.
artemis1|Artemis I|2022|2022|us|moon||An empty capsule round the Moon and back.
juice|JUICE|2023||eu|jupiter||Going to live at Ganymede, a moon bigger than Mercury.
chandra3|Chandrayaan-3|2023|2023|in|moon||The first landing near the Moon’s south pole.
psyche|Psyche|2023||us|ceres||On its way to an asteroid that seems to be largely metal.
slim|SLIM|2023|2024|jp|moon||Landed within about 55 metres of its target, upside down.
change6|Chang’e 6|2024|2024|cn|moon||The first samples from the far side.
clipper|Europa Clipper|2024||us|jupiter||Will fly past Europa about fifty times to ask whether something could live there.
hera|Hera|2024||eu|ceres||Going to inspect the dent that DART made.
ghost|Blue Ghost|2025|2025|us|moon||The first fully successful Moon landing by a private company.
tianwen2|Tianwen-2|2025||cn|ceres||Off to collect a piece of a tiny asteroid that keeps the Earth company.
artemis2|Artemis II|2026|2026|us|moon|1|Four people went round the Moon in April 2026, the first since 1972, and further from home than anybody before them.
roman|Roman Space Telescope|2026||us|scope||Launched in August 2026. Sees a hundred times as much sky at once as Hubble.
mmx|MMX|2026||jp|mars||Launched to bring back a sample of Phobos, a moon of Mars.
`;
const PLANS=[['Plato','2027','Europe’s search for planets like ours.'],['Chang’e 7','2027','China’s search for ice at the Moon’s south pole.'],['Artemis III','2027','Practises docking with Moon landers, in orbit round the Earth.'],['Artemis IV','2028','Meant to put people back on the Moon.'],['Dragonfly','2028','A nuclear-powered drone for Titan.']];
