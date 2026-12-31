/* Energy.
   RIVER: energy used in the whole world in a year, in terawatt-hours: year, then the streams in the order of STREAM. Our World in Data, from the Energy Institute and Smil. Wood is assumed to be unchanged since 2015.
   WAYS, ways to make, move or store energy: id | name | group, see GROUP | year it began, BC is negative, empty if nobody can say | the year in words | stream it feeds, see STREAM | grams of carbon dioxide for each unit of electricity over a lifetime | deaths for each terawatt-hour | grew out of | what turns into what | in a few words | source
   TURNS, turning points: id | name | date, as exact as the source is | stream, or grid or pact | way it belongs to | in a few words | source
   LANDS, countries: code | name | part of the world, see PART | terawatt-hours in each of YEARS, - if unknown | kilowatt-hours for each person in each of YEARS
   FLOW, final use in 2022 in exajoules: use, then coal, oil, gas, wood and waste, electricity, heat
   THINGS, everyday uses: id | name | kilowatt-hours | how it is worked out | source
   Never fill a gap with a guess. An empty figure is shown as not known */
const SRC={w:'https://en.wikipedia.org/wiki/',o:'https://ourworldindata.org/',u:'https://unstats.un.org/unsd/energystats/pubs/documents/',c:'#'};
const FROM={mix:['Global primary energy use by source, Our World in Data, from the Energy Institute (2026) and Smil (2017)','o:grapher/global-primary-energy-by-source'],land:['Total energy supply, Our World in Data, from the Energy Institute and the US Energy Information Administration','o:grapher/primary-energy-cons'],elec:['Electricity by source, Our World in Data, from Ember and the Energy Institute','o:grapher/electricity-prod-source-stacked'],safe:['Death rates for each unit of electricity, Our World in Data','o:safest-sources-of-energy'],carbon:['Life-cycle emissions, middle figures from the IPCC, 2014','w:Life-cycle_greenhouse_gas_emissions_of_energy_sources'],use:['Energy Statistics Pocketbook 2025, United Nations Statistics Division, table 78','u:2025pb-web.pdf']};
const STREAM={wood:['Wood and dung','#7a4a1c'],coal:['Coal','#231a1c'],oil:['Oil','#8c1d3f'],gas:['Gas','#1f62d1'],nuke:['Nuclear','#7434c9'],hydro:['Falling water','#0b8291'],wind:['Wind','#ffffff'],solar:['Sun','#ffe14a'],bio:['Fuel crops','#3f8f1f'],rest:['Earth heat, waste and tides','#f7b9d3'],grid:['Wires and light','#ffffff'],pact:['Agreements','#ffffff']};
const GROUP={old:'The old ways',burn:'Things we burn',atom:'Atoms and hot rock',water:'Water and wind',sun:'The sun',keep:'Ways to keep it'};
const PART={af:['Africa','#c2185b'],as:['Asia','#231a1c'],me:['Middle East','#7a4a1c'],eu:['Europe and Russia','#1f62d1'],na:['North and Central America','#ffe14a'],sa:['South America','#3f8f1f'],oc:['Oceania','#7434c9']};
/* electricity made in 2025, terawatt-hours */
const ELEC={coal:10472,gas:6921,hydro:4435,nuke:2812,solar:2779,wind:2713,oil:842};
const WAYS=`
muscle|Muscle|old||Older than writing|||||Food becomes movement|A labourer can keep up about 75 watts through an eight-hour shift, enough for a few light bulbs. A horse can keep up about ten times that.|w:Human_power
wood|Wood|old||Older than writing|wood||||Wood becomes heat|Still the fuel in the stove for a great many homes. It grows back, if people cut it no faster than that.|w:Firewood
peat|Peat|old||Nobody knows when|||||Bog becomes heat|Half-rotted plants, cut from wet ground and dried. The world’s peat holds more carbon than all its living plants, so it matters a lot when bogs are drained or burnt.|w:Peat
mill|Watermill|old|-250|About 250 BC|||||Falling water turns a stone|The first ones probably stood in the Greek world. They ground flour, sawed wood and worked hammers for 2,000 years before anybody made electricity.|w:Watermill
sail|Windmill|old|850|In the 800s|||||Wind turns a stone|The first known windmills stood in Persia and turned flat, like a roundabout. The upright kind appeared in Europe in the 1100s.|w:Windmill
whale|Whale oil|old||In use by the 1700s|||||Blubber becomes light|In the 1740s it lit 5,000 street lamps in London. Paraffin and other lamp oils from the ground took its place.|w:Whale_oil
steamcoal|Coal power|burn|1882|1882|coal|820|24.62||Coal boils water, steam turns a wheel|Between a quarter and half of the coal’s energy comes out as electricity. It still makes about a third of the world’s, more than anything else.|w:Coal-fired_power_station
oilway|Oil|burn|1846|1846|oil||18.43||Oil becomes heat and movement|Mostly it is not turned into electricity at all. It moves things: cars, lorries, ships and planes.|w:Petroleum
gasway|Gas power|burn||No single date|gas|490|2.82||Gas burns in a jet engine, then its heat boils water|The best plants use the same flame twice, first in a turbine and then to raise steam. Those built since 2010 turn about half of the gas into electricity.|w:Gas-fired_power_plant
biogas|Biogas|burn||No single date|rest||||Dung and scraps rot into gas|Microbes in a sealed tank make methane, the same gas as in the pipes. What is left over is fertiliser.|w:Biogas
cane|Fuel from crops|burn|1975|1975, in Brazil|bio||||Sugar becomes alcohol, alcohol moves a car|Brazil ran cars on sugar cane after the first oil crisis. Critics ask whether good land should grow food instead.|w:Ethanol_fuel_in_Brazil
trash|Power from waste|burn|1874|1874, in Nottingham|rest|||steamcoal|Rubbish boils water|An early furnace in Nottingham was called the Destructor. It shrinks what goes to the tip, but the smoke needs careful cleaning.|w:Waste-to-energy
fission|Nuclear power|atom|1951|1951|nuke|12|0.03|steamcoal|Atoms split, and the heat boils water|The atoms do the same job as a coal fire: they heat water. The death rate here includes Chernobyl and Fukushima, and it is still among the lowest.|w:Nuclear_power
rocks|Earth heat|atom|1904|1904, in Italy|rest|38|||Hot rock makes steam|It works day and night, but only where hot rock is near the surface. The first try lit a handful of bulbs.|w:Geothermal_power
rtg|Space battery|atom|1954|1954||||fission|Decaying metal becomes electricity|A lump of plutonium stays warm for decades, and that warmth makes a small current with no moving parts. Voyager still runs on one.|w:Radioisotope_thermoelectric_generator
fusion|Fusion|atom||Not yet|||||Atoms join, and the heat would boil water|It is what powers the Sun. In 2022 a laser shot in California gave out more energy than the light that hit the fuel, but no power station works this way.|w:Fusion_power
dam|Hydropower|water|1882|1882|hydro|24|1.3|mill|Falling water spins a generator|The biggest source of clean electricity today. Dams can also drown valleys and move people, and the worst failures have killed thousands.|w:Hydroelectricity
turbine|Wind on land|water|1887|1887, in Scotland|wind|11|0.04|sail|Wind spins a generator|It began with cloth sails in a cottage garden. Now it makes about one unit in twelve of the world’s electricity.|w:Wind_power
sea|Wind at sea|water|1991|1991, in Denmark|wind|12||turbine|Sea wind spins a generator|The wind is stronger and steadier out there, and fewer people mind the view. It has usually cost more to build.|w:Offshore_wind_power
tide|Tides|water|1966|1966, in France|rest|17||mill|The Moon pulls the sea, the sea spins a wheel|Tides are easier to predict than wind or sunshine. Few coasts have big enough ones.|w:Tidal_power
wave|Waves|water|2000|2000, in Scotland|rest|17|||Waves squeeze air through a turbine|The first patent dates from 1799, and it is still mostly experiments. The sea is hard on machines.|w:Wave_power
pv|Solar panels|sun|1954|1954|solar|48|0.02||Light becomes electricity|There is nothing to turn and nothing to boil. Light knocks electrons loose inside a thin slice of silicon.|w:Solar_cell
mirror|Solar mirrors|sun|1913|1913, in Egypt|solar|27||steamcoal|Mirrors gather heat, heat boils water|Some plants keep the heat in tanks of melted salt, and go on working after sunset.|w:Concentrated_solar_power
pump|Pumped water|keep|1907|1907, in Switzerland||||dam|Pump it uphill, let it fall later|The oldest big battery, and still the largest kind. You get back 70 to 80 units for every 100 you put in.|w:Pumped-storage_hydroelectricity
cells|Big batteries|keep|2017|2017 at full size|||||Electricity rests as chemistry|They can go from asleep to full power in less than a second. Two fifths of all there is was built in 2025 alone.|w:Battery_energy_storage_system
hydrogen|Hydrogen|keep||Tiny so far|||||Electricity splits water, the gas keeps the energy|Making it wastes at least a fifth of the electricity. It may suit steel, ships and other jobs that batteries do badly.|w:Green_hydrogen
`;
const TURNS=`
gaslight|Gas lights for London|1812|gas||The first public gasworks made its gas from coal. Seven years later 290 miles of pipe fed 51,000 burners.|w:Gas_Light_and_Coke_Company
faraday|Faraday spins a disc|1831|grid||A copper disc turning between the poles of a magnet makes a current. Nearly every power station still works on this.|w:Electric_generator
becquerel|Light makes a current|1839|solar|pv|Edmond Becquerel put two plates of metal in acid and shone light on them.|w:Photovoltaic_effect
baku|The first drilled oil well|1846|oil|oilway|It was at Bibiheybət, beside Baku, and 21 metres deep. Until then people dug for oil by hand.|w:Bibiheybət
lamp|The kerosene lamp|1853|oil|oilway|Ignacy Łukasiewicz, a chemist in Lviv, learnt to distil lamp oil from crude, and built a lamp to burn it.|w:Ignacy_Łukasiewicz
drake|Drake strikes oil|1859|oil|oilway|A well 21 metres deep in Pennsylvania set off America’s first oil rush.|w:Drake_Well
holborn|The first public coal power station|1882-01-12|coal|steamcoal|Edison’s plant on Holborn Viaduct in London burnt coal to light 968 lamps.|w:Holborn_Viaduct_power_station
pearl|Pearl Street lights up|1882-09-04|coal|steamcoal|Edison’s first power station in New York began with 400 lamps and 82 customers.|w:Pearl_Street_Station
vulcan|A river lights a town|1882-09-30|hydro|dam|A plant on the Fox River in Wisconsin sold power made by falling water, 26 days after Pearl Street.|w:Vulcan_Street_Plant
fritts|Solar cells on a roof|1884|solar|pv|Charles Fritts covered selenium with a skin of gold. About one part in a hundred of the light became electricity.|w:Charles_Fritts
blyth|A cottage runs on wind|1887-07|wind|turbine|James Blyth built a windmill with cloth sails in his garden in Marykirk, Scotland. It charged the batteries for his lights.|w:James_Blyth_(engineer)
brush|Brush’s giant windmill|1888|wind|turbine|Charles Brush’s machine ran itself and kept 12 batteries charged in the cellar of his mansion in Cleveland.|w:Charles_F._Brush
niagara|Niagara goes to work|1895|hydro|dam|The first big plant to make alternating current, the kind that can travel far.|w:Adams_Power_Plant_Transformer_House
spindle|Spindletop blows|1901-01-10|oil|oilway|A well in Texas threw out some 100,000 barrels a day for nine days. Oil had been for lamps. Now there was enough for engines.|w:Spindletop
larder|Steam from the ground lights bulbs|1904-07-04|rest|rocks|Prince Piero Ginori Conti tried it at Larderello in Italy. Seven years later a real power station stood there.|w:Larderello
courr|The Courrières disaster|1906-03-10|coal|steamcoal|Coal dust exploded in a mine in northern France and 1,099 people died. It is still Europe’s worst mining accident.|w:Courrières_mine_disaster
maadi|Shuman’s sun engine|1913|solar|mirror|Mirrors in Maadi, Egypt, made steam from sunshine. It was the first solar heat power station.|w:Frank_Shuman
haber|Bread from gas|1913|gas||The first Haber–Bosch factory made ammonia for fertiliser. The process now takes 1 to 2% of the world’s energy, and at least two billion people depend on it for food.|w:Haber_process
goelro|A plan to wire Russia|1920|grid||About 200 scientists and engineers planned it. H. G. Wells met Lenin and thought it could not be done.|w:GOELRO
gridgb|Britain gets a grid|1933|grid||It linked the 122 best power stations. Five years later one network covered the country.|w:National_Grid_(Great_Britain)
hoover|Hoover Dam|1936|hydro|dam|Thousands built it during the Great Depression, and more than 96 of them died.|w:Hoover_Dam
rea|Power for American farms|1936-05-20|grid||Government loans let farmers set up their own electricity companies. Hundreds of them are still running.|w:Rural_Electrification_Act
smith|The first megawatt windmill|1941|wind|turbine|It stood on a hill in Vermont. It ran for 1,100 hours before a blade broke. Nothing bigger was built until 1979.|w:Smith–Putnam_wind_turbine
benxi|The Benxihu disaster|1942-04-26|coal|steamcoal|The worst coal mining accident known. About 1,549 people died in occupied China, where Chinese miners were made to work under guard.|w:Benxihu_Colliery
pile|The first reactor|1942-12-02|nuke|fission|Enrico Fermi’s team started it in Chicago, under the stand of a football ground.|w:Chicago_Pile-1
ghawar|The biggest oil field|1948|oil|oilway|Ghawar in Saudi Arabia is 280 kilometres long. It has given more than 65 billion barrels.|w:Ghawar_Field
ebr|Atoms light four bulbs|1951-12-20|nuke|fission|A test reactor in Idaho lit four 200-watt bulbs. Soon it ran its own building.|w:Experimental_Breeder_Reactor_I
smog|London’s Great Smog|1952-12-05|coal||Coal smoke sat on the city for five days. Doctors counted up to 4,000 deaths, and later work puts it at 10,000 or more. A Clean Air Act followed in 1956.|w:Great_Smog_of_London
bell|The first useful solar cell|1954|solar|pv|Bell Labs made it from silicon. It turned 6% of the light into electricity.|w:Solar_cell
obninsk|A reactor joins a grid|1954-06|nuke|fission|It was at Obninsk, near Moscow, and it ran until 2002.|w:Obninsk_Nuclear_Power_Plant
calder|The Queen opens Calder Hall|1956-10-17|nuke|fission|Its first job was plutonium for British bombs. Electricity was a by-product.|w:Calder_Hall_nuclear_power_station
gedser|The Gedser windmill|1957|wind|turbine|Johannes Juul’s design in Denmark was a breakthrough for the turbines that came later.|w:Gedser_wind_turbine
vang|Solar power reaches space|1958-03-17|solar|pv|Vanguard 1 was the first satellite with solar cells. It fell silent in 1964 and is still up there.|w:Vanguard_1
wairakei|Steam power in New Zealand|1958|rest|rocks|Wairakei was the second country’s turn at earth heat, after Italy had been alone for almost 50 years.|w:Geothermal_power
groningen|Gas under Groningen|1959|gas|gasway|The largest gas field in Europe. Almost every home in the Netherlands was joined to it.|w:Groningen_gas_field
pioneer|Gas goes to sea|1959|gas|gasway|Methane Pioneer, an old cargo ship, was the first to carry gas chilled into liquid across an ocean.|w:Methane_Pioneer
kariba|Kariba Dam|1960-05-17|hydro|dam|It holds back the Zambezi, between Zambia and Zimbabwe, and still powers parts of both. Eighty-six workers died building it.|w:Kariba_Dam
opec|Five countries form OPEC|1960-09-14|oil|oilway|Iran, Iraq, Kuwait, Saudi Arabia and Venezuela met in Baghdad to bargain together over oil.|w:OPEC
akosombo|Akosombo Dam|1965|hydro|dam|Ghana’s dam made one of the world’s largest lakes. It brought power, and moved many people from their land.|w:Akosombo_Dam
dark65|The north-east goes dark|1965-11-09|grid||Over 30 million people in Canada and the United States lost power, some for 13 hours.|w:Northeast_blackout_of_1965
rance|The first tidal power station|1966|rest|tide|It crosses the Rance in Brittany. Nothing larger of its kind was built for 45 years.|w:Rance_Tidal_Power_Station
aberfan|Aberfan|1966-10-21|coal|steamcoal|A heap of mine waste slid onto a Welsh village and its school. It killed 116 children and 28 adults.|w:Aberfan_disaster
aswan|The Aswan High Dam|1970|hydro|dam|It holds back the Nile’s floods, stores water for the fields and makes electricity. It was the tallest earth dam in the world.|w:Aswan_Dam
oklo|A reactor two billion years old|1972|nuke||In Gabon, French scientists found uranium that had split by itself, long before people. Ground water had kept it going.|w:Natural_nuclear_fission_reactor
embargo|The oil shock|1973-10|oil|oilway|Arab oil states stopped selling to countries that had backed Israel in the war of that month.|w:1973_oil_crisis
threeday|The three-day week|1974-01-01|coal||British firms could use electricity on three days a week only, because miners had cut the supply of coal.|w:Three-Day_Week
cane75|Brazil turns to sugar|1975|bio|cane|The Pró-Álcool programme set out to replace petrol with alcohol made from sugar cane.|w:Ethanol_fuel_in_Brazil
banqiao|Banqiao Dam fails|1975-08|hydro|dam|A typhoon brought down 62 dams in Henan, China. Estimates of the dead run from 26,000 to 240,000.|w:1975_Banqiao_Dam_failure
tmi|Three Mile Island|1979-03-28|nuke|fission|Part of a reactor in Pennsylvania melted. No effect on anybody’s health was found.|w:Three_Mile_Island_accident
olkaria|Kenya taps the Rift Valley|1981|rest|rocks|The first turbine at Olkaria made 15 megawatts. By 2020 the whole field could make 810.|w:Olkaria_I_Geothermal_Power_Station
dinorwig|The electric mountain|1984|hydro|pump|A lake above and a lake below, with turbines inside a Welsh mountain. It can go from nothing to full power in about 16 seconds, for when everybody puts the kettle on.|w:Dinorwig_Power_Station
itaipu|Itaipu Dam|1984|hydro|dam|Brazil and Paraguay built it together. It drowned the Guaíra Falls and moved 10,000 families.|w:Itaipu_Dam
cherno|Chernobyl|1986-04-26|nuke|fission|A safety test went wrong and reactor 4 exploded. Dozens of people died directly, and a whole region was emptied. The worst nuclear accident there has been.|w:Chernobyl_disaster
valdez|Exxon Valdez|1989-03-24|oil|oilway|A tanker hit a reef in Alaska and spilt some 37,000 tonnes of oil.|w:Exxon_Valdez_oil_spill
vindeby|Windmills go to sea|1991|wind|sea|The first wind farm in the sea stood off Vindeby, in Denmark. It was taken down in 2017.|w:Vindeby_Offshore_Wind_Farm
kyoto|The Kyoto Protocol|1997-12-11|pact||The first treaty to set limits on the gases that warm the planet. It began to count in 2005.|w:Kyoto_Protocol
limpet|A machine that runs on waves|2000-11|rest|wave|It was on the Scottish island of Islay. Waves pushed air through a turbine there until 2011.|w:Islay_LIMPET
dark03|The great blackout|2003-08-14|grid||Much of the north-eastern United States and Ontario lost power on a summer afternoon.|w:Northeast_blackout_of_2003
deep|Deepwater Horizon|2010-04-20|oil|oilway|An oil platform exploded in the Gulf of Mexico. It became the largest spill at sea in the history of oil.|w:Deepwater_Horizon_oil_spill
fuku|Fukushima|2011-03-11|nuke|fission|A tsunami cut the power that cooled the reactors, and they melted. The UN’s experts have found no harm to residents that they can pin on radiation.|w:Fukushima_nuclear_accident
three|Three Gorges|2012-07|hydro|dam|The world’s largest power station of any kind. More than a million people had to move.|w:Three_Gorges_Dam
india12|India’s blackouts|2012-07-31|grid||Power failed for more than 620 million people, about half the country.|w:2012_India_blackouts
paris|The Paris Agreement|2015-12|pact||Written by 196 parties. Each says how far it will cut its own emissions.|w:Paris_Agreement
noor|Mirrors in the Sahara|2016|solar|mirror|Two million mirrors near Ouarzazate in Morocco make the largest plant of its kind.|w:Ouarzazate_Solar_Power_Station
horns|The giant battery|2017|grid|cells|It stands beside a wind farm in South Australia, and was the largest of its kind for about three years.|w:Hornsdale_Power_Reserve
turkana|Wind from Lake Turkana|2019-07|wind|turbine|Kenya’s 365 turbines stood finished for more than two years, waiting for the line that would carry their power away.|w:Lake_Turkana_Wind_Power_Station
texas|Texas freezes|2021-02|grid||Three winter storms knocked out the power for more than 4.5 million homes and businesses. At least 246 people died.|w:2021_Texas_power_crisis
nord|Nord Stream is blown up|2022-09-26|gas|gasway|Explosions under the Baltic Sea broke three of the four pipes that ran from Russia to Germany.|w:Nord_Stream_pipelines_sabotage
nif|Fusion gives more than it took|2022-12-05|nuke|fusion|A laser shot in California gave out one and a half times the energy of the light that hit the fuel. The lasers themselves used far more.|w:National_Ignition_Facility
german|Germany leaves nuclear power|2023-04|nuke|fission|The last three reactors were switched off. In 1990 they and others had made a quarter of its electricity.|w:Nuclear_power_in_Germany
ratcliffe|Britain burns its last coal for power|2024-09-30|coal|steamcoal|Ratcliffe-on-Soar shut, 142 years after Holborn Viaduct opened.|w:Ratcliffe-on-Soar_Power_Station
iberia|Spain and Portugal go dark|2025-04-28|grid||Most of both countries was without power for about ten hours.|w:2025_Iberian_Peninsula_blackout
gerd|Ethiopia dams the Blue Nile|2025|hydro|dam|Fourteen years in the building. It is meant to end Ethiopia’s shortage of electricity.|w:Grand_Ethiopian_Renaissance_Dam
`;
const FLOW=`
Industry|33.2|12.1|29.4|10.5|37.4|8.1
Transport|0.1|100.4|5.3|4.3|1.7|0.05
Homes|1.9|11.3|20.5|21.7|24.5|5.3
Shops, offices and farms|1.8|13.3|9.2|3.9|24.8|2.2
Turned into things|4.5|31.4|7.4|0|0|0
`;
const THINGS=`
phone|Charge a phone|0.015|A battery of 4,000 milliamp-hours at 3.8 volts holds 15 watt-hours. The charger wastes a little more.|c:
led|A light for an evening|0.05|A 10-watt LED lamp for five hours. An old bulb as bright takes about six times as much.|w:Incandescent_light_bulb
kettle|Boil a litre of water|0.093|Warming a litre from 20 to 100 degrees takes 335 kilojoules. Heat lost on the way is not counted.|c:
fridge|Keep a fridge cold for a day|0.5|One of the most frugal in the United States. A very large one with a freezer can use eight times as much.|w:Refrigerator
body|Keep a person alive for a day|1.9|About 80 watts, day and night, doing nothing at all. It comes from food.|w:Human_power
sea1|Make 1,000 litres of sea water fit to drink|3|The usual figure for a modern plant. In 1970 it took up to ten times as much.|w:Desalination
bike|Cycle 100 kilometres|3.1|This is energy from food, at 16 kilometres an hour.|w:Energy_efficiency_in_transport
shower|A ten-minute shower|3.3|95 litres, the most a new American shower may use, warmed by 30 degrees.|w:Shower
ecar|Drive an electric car 100 kilometres|15|A Tesla Model 3 from 2020, in the official American test.|w:Energy_efficiency_in_transport
alu|Make a kilogram of aluminium|15.4|All of it electricity. Melting old cans skips this step.|w:Hall–Héroult_process
car|Drive a petrol car 100 kilometres|40|A Toyota Prius from 2017, which is a frugal one: 4.2 litres of petrol.|w:Energy_efficiency_in_transport
share|One person’s share of a day|55.5|All the energy the world uses, shared out equally. Most of it is used by factories, lorries and power stations on your behalf.|o:grapher/per-capita-energy-use
scrap|Melt a tonne of old steel|440|In an electric furnace. Steel by all methods together takes about 5,600 for a tonne.|w:Electric_arc_furnace
fly|Fly from London to New York|1800|One seat, one way: 3.4 litres for each 100 kilometres, over 5,550 kilometres, at 35 megajoules a litre.|w:Fuel_economy_in_aircraft
year|One person’s share of a year|20258|The world’s energy in 2025, shared out equally. In Qatar it is ten times this, and in Somalia about a sixtieth.|o:grapher/per-capita-energy-use
data|Run the world’s data centres for a year|415000000000|An estimate for 2024 by the International Energy Agency, about 1.5% of all electricity.|w:Data_center
`;
const RIVER=`
1800 5556 97 0 0 0 0 0 0 0 0
1810 5833 128 0 0 0 0 0 0 0 0
1820 6111 153 0 0 0 0 0 0 0 0
1830 6389 264 0 0 0 0 0 0 0 0
1840 6944 356 0 0 0 0 0 0 0 0
1850 7222 569 0 0 0 0 0 0 0 0
1860 6944 1061 0 0 0 0 0 0 0 0
1870 6944 1642 6 0 0 0 0 0 0 0
1880 6944 2542 33 0 0 0 0 0 0 0
1890 6667 3856 89 33 0 14 0 0 0 0
1900 6111 5728 181 64 0 17 0 0 0 0
1910 6389 8656 397 142 0 33 0 0 0 0
1920 6944 9833 889 233 0 64 0 0 0 0
1930 7222 10125 1756 603 0 131 0 0 0 0
1940 7222 11586 2653 875 0 192 0 0 0 0
1950 7500 12603 5444 2092 0 333 0 0 0 0
1960 8889 15442 11097 4472 0 689 0 0 0 0
1965 9162 16178 18008 6304 77 923 0 0 9 83
1966 9218 16359 19423 6869 104 984 0 0 9 89
1967 9274 16096 20775 7374 124 1006 0 0 9 89
1968 9331 16333 22507 8044 158 1059 0 0 10 98
1969 9387 16847 24441 8833 187 1122 0 0 10 104
1970 9444 17087 26680 9615 239 1175 0 0 14 111
1971 9499 16988 28112 10293 332 1227 0 0 14 118
1972 9553 17168 30332 10862 461 1285 0 0 15 130
1973 9608 17684 32726 11378 618 1303 0 0 14 141
1974 9663 17696 32226 11660 808 1431 0 0 14 155
1975 9718 18045 31997 11660 1121 1449 0 0 14 164
1976 9774 18700 34062 12354 1311 1443 0 0 14 182
1977 9830 19267 35195 12760 1632 1492 0 0 18 188
1978 9886 19467 36713 13294 1896 1614 0 0 23 194
1979 9943 20371 37184 14118 1972 1695 0 0 28 218
1980 10000 20878 35569 14237 2157 1732 0 0 33 247
1981 10106 21158 34290 14396 2548 1769 0 0 30 277
1982 10213 21395 33267 14470 2764 1801 0 0 38 300
1983 10321 22051 33101 14704 3133 1878 0 0 49 334
1984 10430 23008 33627 15903 3802 1941 0 0 58 377
1985 10541 23997 33681 16263 4512 1979 0 0 68 397
1986 10653 24264 34711 16422 4833 2006 0 0 84 437
1987 10765 25228 35506 17282 5257 2033 0 0 85 467
1988 10879 25983 36634 18089 5731 2098 0 0 90 476
1989 10995 26231 37234 18889 5894 2088 3 0 96 548
1990 11111 25926 37663 19482 6062 2159 4 0 107 610
1991 11243 25684 37727 19973 6352 2209 4 1 111 635
1992 11376 25581 38254 20063 6401 2208 5 0 109 670
1993 11511 25706 38091 20265 6621 2341 6 1 114 690
1994 11647 25812 38945 20390 6745 2356 7 1 124 709
1995 11785 25996 39497 21104 7038 2483 8 1 131 716
1996 11925 26614 40393 22159 7293 2517 9 1 126 746
1997 12066 26560 41472 22030 7243 2561 12 1 130 789
1998 12209 26392 41629 22434 7367 2581 16 1 133 832
1999 12414 26505 42310 23072 7648 2600 21 1 135 883
2000 12500 27453 42987 23994 7820 2647 31 1 123 925
2001 12500 27876 43388 24317 8041 2579 38 1 122 944
2002 12470 28978 43718 25052 8170 2626 52 2 140 995
2003 12329 31459 44654 25729 8004 2623 63 2 160 1043
2004 12160 33611 46419 26782 8368 2817 86 3 192 1110
2005 12076 36223 46891 27439 8390 2911 105 4 226 1173
2006 11993 38155 47462 28179 8494 3022 134 6 289 1233
2007 11911 40315 48010 29339 8321 3072 172 8 389 1323
2008 11829 40799 47600 30052 8295 3252 221 13 533 1405
2009 11747 40149 46564 29403 8178 3246 277 21 598 1488
2010 11667 41981 48191 31593 8390 3432 347 34 676 1602
2011 11553 43923 48617 32350 8037 3494 441 66 714 1662
2012 11441 44112 49345 33231 7492 3661 531 102 744 1768
2013 11330 44754 49865 33703 7546 3789 636 139 816 1868
2014 11220 44868 50270 33900 7702 3890 706 197 864 2011
2015 11111 43692 51281 34705 7806 3880 832 257 896 2152
2016 11111 42719 52248 35552 7921 4018 963 328 937 2208
2017 11111 43127 53143 36561 7991 4070 1142 445 955 2293
2018 11111 43898 53727 38288 8181 4190 1271 576 1037 2450
2019 11111 43412 53768 39041 8475 4244 1422 708 1124 2530
2020 11111 41867 48859 38693 8155 4358 1596 861 1067 2626
2021 11111 44229 51643 40233 8493 4290 1862 1061 1127 2737
2022 11111 44745 53405 40040 8122 4336 2109 1338 1193 2777
2023 11111 45501 54656 40152 8293 4265 2322 1678 1320 2806
2024 11111 45931 55289 41312 8531 4473 2515 2167 1412 2863
2025 11111 46120 55826 41860 8622 4479 2714 2811 1415 2907
`;
const YEARS=[1965,1970,1975,1980,1985,1990,1995,2000,2005,2010,2015,2020,2024];
/* the whole world, for each person, in the same years */
const EACH=[12470,14865,15832,16830,16615,17270,16839,17172,18728,19403,19477,18763,20154];
const LANDS=`
CHN|China|as|1493 2315 3595 4714 5970 7691 9981 11367 20299 27707 32891 37624 44107|2064 2811 3924 4794 5633 6667 8180 8954 15495 20500 23559 26383 31076
USA|United States|na|14050 17716 18777 20286 19766 22261 23958 26255 26718 25743 25425 23940 25568|71812 85255 85689 88254 81783 87859 89329 93272 90349 82758 77959 70530 74018
IND|India|as|582 704 895 1111 1484 2172 2815 3574 4420 6026 7613 8349 10783|1187 1290 1464 1616 1920 2511 2931 3379 3828 4846 5733 5952 7432
RUS|Russia|eu|- - - - 9262 9773 7377 6919 7227 7585 7736 7839 8717|- - - - 64510 65597 49743 47156 49983 52696 53238 53553 60190
JPN|Japan|as|1683 3274 3974 4150 4359 5124 5854 6186 6317 5973 5210 4639 4613|16677 30679 35072 35059 36071 41523 46582 48702 49388 46598 40933 36730 37278
IRN|Iran|me|93.9 161 319 395 632 797 1042 1389 1913 2440 2742 3384 3667|3751 5531 9435 9917 12754 13649 16745 20914 26636 31515 33186 38577 40046
KOR|South Korea|as|73.4 165 262 451 621 1080 1788 2274 2677 3101 3380 3417 3660|2507 5073 7311 11823 15096 24495 39408 48622 55949 63584 66289 65886 70773
CAN|Canada|na|1158 1559 1895 2227 2274 2443 2746 2961 3144 3152 3366 3188 3300|58823 72728 81867 90786 87723 87920 93200 95859 96909 92179 93600 83528 83032
SAU|Saudi Arabia|me|235 263 253 420 730 928 1130 1335 1811 2451 3057 2887 3280|80286 73785 55585 69431 89518 87244 85032 82513 88089 97432 101970 93148 96567
BRA|Brazil|sa|224 388 661 905 1020 1158 1416 1768 1941 2469 2888 2654 3048|2672 4070 6141 7470 7525 7766 8753 10162 10508 12746 14321 12720 14378
IDN|Indonesia|as|80.9 98.8 156 303 408 596 870 1179 1445 1777 1948 2190 3041|799 854 1186 2035 2444 3245 4352 5459 6258 7215 7439 7969 10728
DEU|Germany|eu|2938 3578 3736 4212 4283 4188 3959 3953 3916 3770 3587 3207 2795|38669 45749 47466 53787 55003 52539 48269 48327 47727 46636 43708 38345 33062
FRA|France|eu|1256 1722 1920 2203 2337 2605 2833 3067 3183 3028 2875 2436 2501|25744 33880 36396 40838 42137 45703 48691 51569 51656 47740 44294 36958 37576
MEX|Mexico|na|276 375 570 880 1091 1333 1458 1651 1875 2058 2186 1985 2190|6392 7373 9657 13073 14532 16095 16045 16736 17722 18116 18056 15657 16733
TUR|Türkiye|me|87.2 141 222 276 363 517 641 804 923 1161 1480 1711 1946|2694 3841 5410 6084 7153 9222 10506 12282 13313 15827 18503 19873 22246
GBR|United Kingdom|eu|2310 2547 2387 2381 2395 2511 2560 2668 2720 2465 2218 1848 1771|42497 45760 42451 42296 42306 43769 44013 45178 44882 39123 33927 27433 25611
ITA|Italy|eu|864 1343 1519 1655 1577 1788 1881 2015 2161 1982 1720 1537 1548|16786 25154 27541 29331 27733 31359 32773 35175 36935 32945 28394 25652 26094
AUS|Australia|oc|411 550 695 818 869 1022 1124 1273 1378 1473 1546 1486 1542|36158 43665 49999 55554 54872 59678 62089 66512 67917 66547 64576 57711 57727
THA|Thailand|as|29.1 63.8 103 143 183 344 602 730 1010 1169 1385 1377 1437|933 1774 2527 3130 3642 6290 10189 11587 15303 17050 19632 19216 20050
ESP|Spain|eu|299 475 687 830 866 1029 1184 1470 1713 1550 1443 1277 1413|9308 14036 19199 22115 22444 26336 29565 35835 38976 33082 30914 26776 29492
ARE|UAE|me|0.855 9.61 23.9 108 202 345 485 536 705 972 1223 1175 1411|5113 33521 43950 106483 146332 181724 199153 153362 151046 140157 140936 124379 127935
ZAF|South Africa|af|354 421 551 644 914 1029 1119 1186 1326 1436 1411 1332 1402|18553 18915 21456 21814 26093 25262 25115 25141 26785 27430 24872 21991 21910
MYS|Malaysia|as|31.9 41.9 58.7 124 165 233 386 597 824 921 1090 1149 1324|3527 4117 5117 9539 10786 13070 18975 26014 31885 32157 34913 33895 37247
VNM|Vietnam|as|28.8 89.5 67.4 51.2 58.8 66.6 106 186 339 490 686 1055 1259|775 2157 1449 976 995 1017 1477 2407 4181 5597 7392 10760 12463
TWN|Taiwan|as|65.3 102 168 311 391 578 780 1019 1212 1300 1337 1277 1200|4975 6889 10255 17169 19986 28068 36211 45647 53099 55985 56836 53983 51712
EGY|Egypt|af|88.3 82.3 111 192 311 372 416 541 675 869 949 948 1077|2882 2376 2855 4379 6129 6368 6335 7397 8322 9740 9524 8674 9246
POL|Poland|eu|774 984 1216 1491 1463 1184 1119 1015 1057 1148 1080 1106 1059|24747 30251 35814 41909 39320 31122 29158 26542 27734 30137 28219 28963 27478
SGP|Singapore|as|47.9 87.2 86 112 142 273 389 443 542 816 934 930 1022|25597 41694 37904 45773 51880 89844 110057 109776 127034 160693 169083 165444 175199
ARG|Argentina|sa|326 350 393 444 447 480 580 649 734 825 922 812 887|14749 14676 15184 15854 14727 14664 16542 17434 18723 19991 21200 17974 19404
NLD|Netherlands|eu|414 660 823 873 824 930 1003 1046 1141 1164 1013 951 875|33652 50557 60187 61629 56642 61857 64426 65113 69322 69380 59200 53908 48020
KAZ|Kazakhstan|as|- - - - 786 845 582 355 490 597 620 717 858|- - - - 49019 49260 34812 22902 30685 35455 34279 36779 41661
PAK|Pakistan|as|77.9 97.2 99.3 137 193 272 366 449 585 697 774 898 850|1493 1616 1430 1669 1962 2343 2721 2902 3333 3501 3562 3820 3382
DZA|Algeria|af|24 35.6 69.7 177 261 315 313 300 365 439 617 648 781|1945 2584 4447 9493 11861 12402 10986 9702 11031 12122 15421 14706 16693
PHL|Philippines|as|59.5 92.3 120 156 160 215 290 376 375 400 509 575 730|1823 2454 2838 3249 2896 3416 4114 4719 4266 4151 4838 5128 6300
IRQ|Iraq|me|22.9 38.8 51.9 100 142 229 343 316 299 397 477 535 672|2788 3987 4499 7357 9057 13003 16458 12953 10531 12772 12704 12695 14599
QAT|Qatar|me|1.41 11.5 23.4 53.4 66.1 78.8 156 135 224 335 595 515 632|22020 99043 121414 193423 180653 179102 303593 209063 270981 196225 245283 183715 207339
UKR|Ukraine|eu|- - - - 2770 3189 1844 1578 1607 1436 1031 949 632|- - - - 54198 61260 35689 31848 33781 30914 22512 21233 16687
BEL|Belgium|eu|412 539 519 568 550 624 674 746 765 777 653 651 627|43874 55980 53235 57757 55714 62609 66463 72773 73009 71070 57952 56426 53428
UZB|Uzbekistan|as|- - - - 455 507 495 580 543 505 464 530 574|- - - - 25478 24758 21590 23411 20610 17793 15075 15781 15787
VEN|Venezuela|sa|189 216 279 428 459 531 627 649 706 821 843 415 571|19469 19007 21147 28029 26312 26791 28238 26458 26340 28490 27560 14586 20112
KWT|Kuwait|me|79.2 73.4 69 84.7 121 91.5 151 218 341 405 469 420 522|152004 90725 62457 56303 63642 54304 89532 111608 152612 137626 122229 95384 105707
COL|Colombia|sa|90.7 122 137 162 183 199 261 254 261 352 428 437 516|4994 5842 5850 6222 6263 6123 7291 6493 6196 7869 9120 8634 9758
NGA|Nigeria|af|- - - 117 169 195 231 215 305 241 469 483 515|- - - 1586 1994 2012 2088 1704 2102 1445 2459 2256 2213
BGD|Bangladesh|as|- - 20.5 33.6 46.8 72.1 106 135 189 250 383 455 510|- - 263 382 467 646 868 1002 1305 1641 2404 2737 2940
SWE|Sweden|eu|302 405 419 531 564 515 534 495 566 521 488 462 469|39067 50396 51133 63873 67506 60203 60545 55762 62648 55513 49844 44648 44190
OMN|Oman|me|0.0974 0.936 12.9 17.1 32.9 46.6 63.9 111 156 237 337 361 452|166 1412 16568 17037 24839 26429 30119 48621 63470 85979 80628 79888 85659
CHL|Chile|sa|64.7 81.3 74.3 91.6 88.2 138 196 270 309 324 367 386 418|7178 8259 6964 7955 7116 10272 13485 17404 18923 18868 20360 19947 21134
CZE|Czechia|eu|464 524 586 616 629 554 485 474 522 520 475 449 409|47844 53414 58395 59963 61009 53772 47021 46346 50817 49726 45135 42544 38116
TKM|Turkmenistan|as|- - - - 143 157 106 119 180 253 332 414 384|- - - - 44064 41724 25184 26013 35544 45395 53356 59631 51293
ROU|Romania|eu|277 427 559 707 690 710 510 396 424 365 343 336 322|14789 21317 26293 31917 30524 30931 22517 17962 20008 17856 17254 17350 16957
BLR|Belarus|eu|- - - - 408 466 251 255 284 306 267 285 319|- - - - 41029 45741 24581 25517 29380 32253 28109 30526 35233
PER|Peru|sa|49.9 65.4 82.9 93.1 84.2 86.5 108 116 130 190 240 234 313|4240 4845 5408 5364 4285 3930 4435 4349 4632 6518 7877 7121 9145
AUT|Austria|eu|158 212 234 264 255 272 295 313 359 349 323 316 310|21735 28459 30945 34962 33767 35415 37082 39051 43665 41709 37360 35396 33976
NOR|Norway|eu|119 165 185 215 235 262 274 308 310 294 309 314 305|31867 42518 46181 52690 56613 61823 62763 68543 67067 60114 59631 58327 54736
FIN|Finland|eu|97.1 163 187 246 265 305 315 334 340 361 308 286 298|21274 35401 39769 51474 54108 61162 61582 64460 64841 67270 56197 51709 53056
ISR|Israel|me|41 63.5 75.1 92.6 98.2 129 195 227 245 265 273 278 293|17589 22179 22646 24875 23932 28411 36446 37196 36351 36100 33889 31613 31167
GRC|Greece|eu|77.6 111 194 194 215 284 309 365 388 360 287 249 284|9104 12712 21553 20143 21463 27672 29338 33845 35321 32367 26518 23294 28236
HKG|Hong Kong|as|26.3 46 55.1 76.4 101 139 181 197 270 321 326 258 273|6822 12295 12421 15395 18685 25062 29250 29453 39095 45224 44314 34451 36761
CHE|Switzerland|eu|135 192 214 245 265 278 280 297 289 305 280 255 267|23105 31114 33754 38689 41000 41376 39745 41362 38876 38940 33750 29464 29956
MAR|Morocco|af|15.4 27.7 40.1 57.8 64.4 80.4 101 116 159 188 213 231 263|1162 1834 2339 2971 2910 3297 3836 4079 5242 5779 6166 6316 6900
NZL|New Zealand|oc|75.3 90.1 104 106 125 157 176 202 207 231 265 257 258|28548 31936 33636 33553 38239 46156 47966 52402 50010 53158 57347 50746 49488
HUN|Hungary|eu|185 214 269 322 334 323 291 283 311 284 256 273 252|18226 20743 25619 30071 31698 31156 28214 27759 30923 28482 26017 27984 26053
LBY|Libya|af|- - - 118 124 149 162 213 231 264 180 181 246|- - - 34383 31721 33494 33060 40141 39425 40569 27587 25646 33363
BHR|Bahrain|me|- - - 40.2 59.8 75.1 83.1 112 150 172 204 229 244|- - - 111908 138920 145870 140103 167083 160842 141962 148644 154316 152038
PRT|Portugal|eu|42 65.5 93.2 113 130 185 229 272 286 260 255 224 214|4726 7555 10155 11581 12992 18484 22787 26441 27267 24556 24577 21582 20572
AZE|Azerbaijan|eu|- - - - 232 257 158 129 161 122 169 183 202|- - - - 34175 35583 20417 15787 18754 13373 17331 17967 19577
ECU|Ecuador|sa|8.17 14 26.3 45.3 53.4 59.6 75 85 108 140 166 143 194|1540 2271 3699 5544 5737 5693 6467 6699 7808 9274 10199 8169 10714
PRK|North Korea|as|- - - 275 268 256 317 304 293 220 122 218 193|- - - 15083 13664 12123 13967 12859 12027 8815 4767 8332 7301
BGR|Bulgaria|eu|116 205 261 330 335 324 272 216 233 207 217 194 190|14144 24161 29921 37238 37397 36730 32513 26965 30323 27817 30251 28009 28047
SVK|Slovakia|eu|102 138 179 216 237 247 203 206 220 201 182 180 178|23479 30466 37813 43303 46074 46908 37946 38217 40989 37349 33592 33052 32357
SRB|Serbia|eu|- - - - - - - - - 179 171 178 170|- - - - - - - - - 24183 23760 25791 25219
TTO|Trinidad and Tobago|na|33.6 44.7 47.9 47.9 59.1 69.6 89 119 187 234 222 169 162|36218 45065 45479 42742 49773 55577 68691 90186 138474 168400 155071 114324 107142
IRL|Ireland|eu|65.8 74.2 82.1 98.8 97.9 116 130 173 189 176 161 156 160|22908 25067 25823 28925 27723 33041 36093 45370 45541 38634 34333 31263 30413
DNK|Denmark|eu|166 243 210 233 218 201 243 228 220 220 175 146 153|34916 49292 41538 45456 42561 39085 46347 42739 40640 39590 30752 25079 25567
MMR|Myanmar|as|- - - 18.6 23.7 22.7 31.2 44.3 72.7 60.2 96.8 157 140|- - - 561 648 570 733 979 1533 1229 1895 2963 2574
DOM|Dominican Republic|na|- - - 24.1 27 39.9 45.1 85 79.6 85.4 95.4 99.7 140|- - - 4209 4203 5574 5714 9898 8632 8695 9146 9057 12253
TUN|Tunisia|af|- - - 37.6 50.1 58.7 62.5 88.9 106 88.4 111 113 123|- - - 5698 6759 7048 6825 9105 10375 8216 9754 9408 10024
SYR|Syria|me|- - - 75.5 106 158 173 211 276 296 121 108 117|- - - 8429 9985 12599 11823 12709 14674 13154 6245 5133 4726
BOL|Bolivia|sa|- - - 19.7 17.3 24.5 33.7 39.7 51.8 63.4 84.7 79.3 116|- - - 3414 2699 3436 4281 4613 5536 6231 7688 6709 9380
GHA|Ghana|af|- - - 14.5 11.2 17.8 22 28.6 31.8 41.9 72.2 94.2 112|- - - 1218 820 1153 1263 1457 1419 1645 2515 2953 3263
JOR|Jordan|me|- - - 22.8 35.6 42.1 56.1 66.3 86 89.1 109 99.4 108|- - - 10209 12823 11628 11804 12299 14256 12214 11396 9151 9316
PAN|Panama|na|- - - 51.9 44.5 48.3 57.7 60.3 62.1 83.6 101 85.1 104|- - - 26529 20213 19662 21170 20032 18730 23042 25494 19830 23110
AGO|Angola|af|- - - 16 20.4 21.9 23.7 30.7 35 76.4 108 77.8 101|- - - 1970 2084 1880 1730 1893 1815 3279 3853 2326 2660
GTM|Guatemala|na|- - - 18.3 16.2 19.1 28.2 42.1 46.5 52.6 72.4 89.3 100|- - - 2659 2065 2115 2736 3602 3555 3626 4535 5145 5430
LKA|Sri Lanka|as|9.74 18.3 17.5 20.1 21 23.7 31.9 47.3 55.3 59.5 80.5 92.9 95.8|892 1491 1289 1355 1351 1451 1816 2450 2737 2849 3705 4116 4147
KEN|Kenya|af|- - - 27.3 26.2 30.4 33.5 41.4 45.1 60.2 78.7 81.7 94.6|- - - 1702 1365 1326 1261 1351 1260 1447 1672 1565 1677
ETH|Ethiopia|af|- - - 7.86 11.8 13.2 11 16 23.3 32.7 55.4 68.7 90.6|- - - 228 296 278 192 238 297 361 533 578 686
KHM|Cambodia|as|- - - 1.22 1.76 1.91 6.06 8.87 12 22.8 32 60.6 87.6|- - - 235 291 260 605 712 890 1574 2046 3623 4968
ISL|Iceland|eu|6.33 7.43 9.35 10.7 12.5 15.9 17.3 31.3 35.6 66.8 74.9 81.2 86.7|32906 36312 42894 46928 51647 62507 64799 111425 120029 210081 226416 221611 220265
HRV|Croatia|eu|- - - - - 93.2 76.7 83.9 96.2 91.8 78.7 79.8 86.2|- - - - - 19266 16610 19399 22289 21345 18814 20172 22247
CUB|Cuba|na|- - - 133 142 145 121 110 103 133 128 93.4 84.3|- - - 13585 14000 13685 11109 9865 9174 11788 11315 8355 7674
CIV|Ivory Coast|af|- - - 18.7 19.9 20 20 33.3 35.5 35.3 48.2 55.8 83.4|- - - 2272 1979 1643 1348 1881 1769 1568 1910 1931 2612
TZA|Tanzania|af|- - - 9.02 10.4 12.8 11.2 13.4 25.6 33.2 48.8 57.3 79.2|- - - 470 460 491 368 391 653 742 939 940 1155
MNG|Mongolia|as|- - - 18.6 23.6 24.3 18.8 17 20.4 33.1 46.8 62.5 76.8|- - - 10923 12269 11232 8032 6922 7940 12244 15731 18993 22107
LBN|Lebanon|me|- - - 28.5 30.1 20.3 51.9 59.7 60.6 77.6 101 99.6 71.4|- - - 9695 9353 5639 13113 13794 12968 15402 15547 17467 12290
ZWE|Zimbabwe|af|- - - 33.4 36.6 53.6 49 51.8 41.5 35.4 45.9 33.2 67.5|- - - 4737 4213 5285 4469 4353 3326 2653 3187 2136 4059
LTU|Lithuania|eu|- - - - 182 199 101 79.5 96.4 64.8 62 67 65.7|- - - - 51019 53732 27824 22700 29021 20924 21320 23956 22973
SDN|Sudan|af|- - - 14.2 16.4 16.7 17.3 28.8 49.8 76.5 76.7 80.3 64.7|- - - 832 825 758 701 1034 1593 2159 1915 1716 1282
YEM|Yemen|me|- - - 28 42.8 47.1 44.2 60.1 83.3 99.7 52.2 61.7 61.6|- - - 2933 3736 3389 2639 3064 3654 3728 1675 1708 1518
MOZ|Mozambique|af|- - - 21.4 8.24 4.89 5.33 10.2 18.8 23.7 52.9 45.5 61|- - - 1887 657 373 334 564 925 1031 1991 1478 1762
PRY|Paraguay|sa|- - - 6.74 8.17 12 17.5 19.9 21.9 30.5 42.1 49.9 54.8|- - - 2209 2326 2969 3821 3894 4013 5319 6839 7561 7908
URY|Uruguay|sa|- - - 27.1 18.5 25.2 24.5 34.3 36 45.1 48.9 45.5 53.5|- - - 9164 6135 8123 7677 10487 10971 13576 14522 13379 15801
NPL|Nepal|as|- - - 1.84 2.34 3.75 6.14 11.5 13 17.7 21.1 45.6 52.7|- - - 118 134 192 276 468 495 647 758 1575 1776
ZMB|Zambia|af|- - - 20.6 17.6 17.1 14 13.8 18 18.9 28.4 38.5 51|- - - 3549 2590 2198 1589 1377 1537 1352 1732 2020 2391
SEN|Senegal|af|- - - 10.2 11.4 10.6 16.2 19.9 24.4 26.4 36.5 38.5 50|- - - 1753 1709 1378 1831 1997 2171 2088 2501 2296 2700
CRI|Costa Rica|na|- - - 11.9 11.8 14.9 22.7 29.1 34.2 38.3 41.2 40.8 49.4|- - - 4973 4320 4780 6422 7388 8036 8398 8542 8103 9627
AFG|Afghanistan|as|- - - 6.34 9.63 30.2 6.6 5.29 5.01 32.2 31 46.9 39.5|- - - 481 843 2507 386 263 205 1140 915 1201 925
JAM|Jamaica|na|- - - 33.8 19.8 29.7 39.2 43.3 45.6 32.7 35.9 28.9 35.5|- - - 15738 8625 12464 15671 16600 16972 11906 12817 10215 12504
CMR|Cameroon|af|- - - 11 14.4 17.4 16.8 17 18 29.8 36.1 37.9 35|- - - 1297 1472 1538 1288 1140 1052 1516 1584 1444 1203
COD|DR Congo|af|- - - 17.7 18.2 19.8 17.1 9.47 13.5 16.3 22.7 27.4 34.1|- - - 662 583 539 384 187 229 238 280 285 312
PNG|Papua New Guinea|oc|- - - 7.87 9.21 10.3 11.4 13.3 19.9 19.4 25 28.1 32.7|- - - 2513 2647 2631 2460 2395 3044 2537 2864 2867 3096
UGA|Uganda|af|- - - 3.39 2.9 4.15 5.09 7.27 10.2 16.7 23 27.3 31.9|- - - 255 193 236 246 303 366 515 612 614 637
MLI|Mali|af|- - - 1.88 2.11 2.11 2.26 4.09 4.28 9.58 15.6 26.5 29|- - - 250 252 230 222 354 316 601 838 1222 1186
BWA|Botswana|af|- - - 4.32 5.53 8.95 11.1 14.3 16.9 18.6 23.4 22 24.7|- - - 4611 4928 6856 7412 8544 9164 9158 10640 9293 9811
GAB|Gabon|af|- - - 7.81 8.04 11.2 10.6 9.9 11.6 14.1 18.9 15.9 17.2|- - - 10436 9386 11399 9421 7758 7925 8195 9274 6859 6763
FJI|Fiji|oc|- - - 4.43 3.71 4.65 4.84 7.04 7.91 7.44 7.71 6.75 10.2|- - - 6899 5131 6010 6064 8368 8964 8167 8396 7372 10950
RWA|Rwanda|af|- - - 0.834 2.93 3.18 3.11 2.68 2.62 3.15 4.55 5.75 7.86|- - - 156 464 432 548 326 290 305 391 440 552
TCD|Chad|af|- - - 1.21 0.663 1.42 0.73 1.03 1.1 1.56 4.22 7.4 7.77|- - - 268 130 237 103 121 106 126 288 430 383
HTI|Haiti|na|- - - 4.28 3.83 3.39 4.05 6.43 8.75 8.75 13.4 14.2 7.09|- - - 763 619 494 536 775 966 893 1276 1265 602
SOM|Somalia|af|- - - 4.83 5.54 4.07 2.37 2.97 3.29 3.41 3.54 5.68 6.79|- - - 813 828 574 326 336 309 278 256 341 357
`;
const READ=s=>s.trim().split('\n').map(l=>l.split('|'));
