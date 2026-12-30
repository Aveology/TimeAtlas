/* Myths. Cultures: id | name | where | x,y in the sky | first written or recorded | in a few words | year for the timeline, a rough date for the first surviving record | what was recorded then */
const ROLE={sky:['Sky and storm','#8fc7ff'],sun:['Sun, moon and light','#ffe27a'],sea:['Sea and rivers','#4fe0d0'],earth:['Earth and harvest','#a5e06a'],love:['Love and home','#ff9ec7'],war:['War','#ff6b5a'],wise:['Wisdom and craft','#c7a6ff'],trick:['Tricksters','#ffae4a'],death:['Death and the underworld','#b9b3c9'],make:['Creators and first beings','#ffffff'],hero:['Heroes and mortals','#f2d3a0'],beast:['Monsters and beasts','#e0705a']};
const CUL=`
greek|Greek|Greece|0,60|around 700 BC, though much older|A quarrelling family on a mountain. The Romans borrowed nearly all of them and changed the names.|-700|Hesiod and Homer set the family quarrels down in verse.
norse|Norse|Scandinavia and Iceland|-120,-620|written down in Iceland around AD 1220|Gods who know exactly how they will die, and feast anyway.|1220|Snorri Sturluson, an Icelander and a Christian, writes the old stories out for poets.
egypt|Egyptian|Egypt|330,610|around 2400 BC, on pyramid walls|Each great city told it differently. This is mainly the version from Heliopolis.|-2400|Spells naming the gods are carved inside a king’s pyramid.
meso|Mesopotamian|Iraq|880,170|around 2500 BC, on clay|The oldest stories we can still read.|-2500|Hymns and myths are pressed into clay in Sumer.
hindu|Hindu|India|1500,450|from around 1200 BC, and still growing|A living religion with over a billion followers. Different traditions tell these stories differently, and see many gods as forms of one.|-1200|The hymns of the Rig Veda take shape. They were kept by heart for many centuries before being written.
irish|Irish|Ireland|-760,-330|written by monks from around AD 1100|A tribe of magicians who lost Ireland and moved under its hills.|1100|Monks copy the old tales into great books.
slav|Slavic|Eastern Europe|640,-520|recorded in scraps, mostly by people who disapproved|Pieced together from church complaints, place names and folk tales.|1110|A chronicle in Kyiv lists the idols a prince once put up, Perun first.
japan|Japanese (Shinto)|Japan|2420,-60|AD 712|Part of a living faith. The imperial family claims descent from the sun.|712|The Kojiki is presented to the empress.
china|Chinese|China|1980,-420|from around 300 BC, collected over many centuries|Gods, immortals and heroes, organised in heaven like a civil service.|-300|Old gods surface in poems and books of wonders.
aztec|Aztec|Mexico|-1650,60|painted and written down in the 1500s|The world has ended four times already. This is the fifth sun.|1540|After the conquest, Nahua elders and scribes put their gods on paper with Spanish friars.
maya|Maya|Guatemala and Mexico|-1330,560|the Popol Vuh, written around 1550, from much older tales|Heroes who beat Death at a ball game.|1550|K’iche’ nobles write out the Popol Vuh in secret.
yoruba|Yoruba|Nigeria and Benin|-420,640|passed on by word of mouth|A living religion that crossed the Atlantic and became part of Santería and Candomblé.|1843|Samuel Crowther, himself Yoruba, prints a book of Yoruba words in London. Fuller accounts of the gods came later.
maori|Māori|Aotearoa New Zealand|2350,640|passed on by word of mouth, written from the 1840s|Told differently by different tribes, and still part of daily life.|1849|Te Rangikāheke begins filling hundreds of pages with the traditions of his people.
inuit|Inuit|The Arctic|-1250,-700|passed on by word of mouth|Everything depends on the sea, and on staying on good terms with her.|1866|Hinrich Rink prints a large collection of tales from Greenland.
`;
/* id | name | culture | role | parents | partners | in a few words */
const GODS=`
chaos|Chaos|greek|make|||The gap that was there before anything else.
gaia|Gaia|greek|earth|chaos||The Earth herself, and the grandmother of nearly everybody.
ouranos|Ouranos|greek|sky|gaia|gaia|The sky. Hid his children until one of them had a sickle.
kronos|Kronos|greek|earth|gaia ouranos|rhea|Swallowed his children in case one replaced him. One did.
rhea|Rhea|greek|earth|gaia ouranos||Wrapped a stone in baby clothes, and saved the youngest.
iapetos|Iapetos|greek|make|gaia ouranos||A Titan, and father of troublemakers.
prometheus|Prometheus|greek|trick|iapetos||Stole fire for people, and paid with his liver, daily.
atlas|Atlas|greek|make|iapetos||Holds up the sky, not the Earth.
zeus|Zeus|greek|sky|kronos rhea|hera leto demeter|King of the gods, thrower of thunder, unreliable husband.
hera|Hera|greek|love|kronos rhea||Goddess of marriage, with good reason to be angry.
poseidon|Poseidon|greek|sea|kronos rhea||Sea, horses and earthquakes.
hades|Hades|greek|death|kronos rhea|persephone|Runs the underworld. Strict, but not evil.
demeter|Demeter|greek|earth|kronos rhea||When her daughter goes below, nothing grows. That is winter.
hestia|Hestia|greek|love|kronos rhea||The hearth. She stayed out of every quarrel.
persephone|Persephone|greek|death|zeus demeter||Ate a few pomegranate seeds, and so spends part of each year below.
athena|Athena|greek|wise|zeus||Sprang fully armed from her father’s headache.
apollo|Apollo|greek|sun|zeus leto||Music, medicine, prophecy and plague.
artemis|Artemis|greek|earth|zeus leto||The hunt, wild places and the moon.
leto|Leto|greek|love|||Hunted across the world while expecting twins.
ares|Ares|greek|war|zeus hera||War at its worst. Nobody liked him much, except Aphrodite.
hephaistos|Hephaistos|greek|wise|zeus hera|aphrodite|The smith, thrown off Olympus and called back for his skill.
aphrodite|Aphrodite|greek|love|ouranos||Rose from the sea foam.
hermes|Hermes|greek|trick|zeus||Stole Apollo’s cattle on the day he was born. Guides the dead, too.
dionysos|Dionysos|greek|earth|zeus||Wine, theatre and losing yourself.
herakles|Herakles|greek|hero|zeus||Twelve impossible jobs as punishment for a terrible crime.
perseus|Perseus|greek|hero|zeus||Cut off Medusa’s head by looking at her reflection.
orpheus|Orpheus|greek|hero|apollo||Sang his way into the underworld, and looked back.
typhon|Typhon|greek|beast|gaia||A hundred snake heads. Zeus dropped a volcano on him.
deucalion|Deukalion|greek|hero|prometheus||Built a chest and floated out the flood.
ymir|Ymir|norse|make|||A giant of frost. The world was made out of him.
odin|Odin|norse|wise||frigg|Gave an eye for wisdom and hung nine nights on a tree for the runes.
frigg|Frigg|norse|love|||Knows everyone’s fate and says nothing.
thor|Thor|norse|sky|odin jord|sif|Hammer, goats and a short temper. The people’s favourite.
jord|Jörð|norse|earth|||The Earth, and Thor’s mother.
sif|Sif|norse|earth|||Loki cut off her hair, so the dwarves made her some in gold.
baldr|Baldr|norse|sun|odin frigg||Loved by everyone, and safe from everything except mistletoe.
hodr|Höðr|norse|war|odin frigg||The blind brother, tricked into throwing it.
tyr|Týr|norse|war|odin||Put his hand in a wolf’s mouth as a promise he knew to be false.
loki|Loki|norse|trick||angrboda|Friend, joker and in the end the enemy.
angrboda|Angrboða|norse|beast|||A giantess, and mother of three problems.
hel|Hel|norse|death|loki angrboda||Rules those who die of age and sickness.
fenrir|Fenrir|norse|beast|loki angrboda||A wolf held by a ribbon made of impossible things.
jorm|The Midgard Serpent|norse|beast|loki angrboda||So long that it circles the world and bites its own tail.
njord|Njörðr|norse|sea|||Harbours and fair winds. His marriage to a mountain giantess did not last.
freyr|Freyr|norse|earth|njord||Sunshine and good harvests. Gave away his sword for love.
freyja|Freyja|norse|love|njord||Love, magic, a chariot pulled by cats, and first pick of the fallen.
heimdall|Heimdall|norse|sky|odin||The watchman who can hear grass grow.
atum|Atum-Ra|egypt|sun|||Rose from the dark water and made everything from himself. Sails across the sky by day and through danger by night.
shu|Shu|egypt|sky|atum|tefnut|Air. He holds the sky up off the ground.
tefnut|Tefnut|egypt|sky|atum||Moisture.
geb|Geb|egypt|earth|shu tefnut|nut|The Earth is a man here. Earthquakes were his laughter.
nut|Nut|egypt|sky|shu tefnut||Swallows the sun each evening and gives birth to it each morning.
osiris|Osiris|egypt|death|geb nut|isis|Murdered, put back together and made king of the dead.
isis|Isis|egypt|wise|geb nut||Searched the world for the pieces of her husband. Worshipped as far away as London.
set|Set|egypt|trick|geb nut|nephthys|Desert, storm and jealousy. Also the one who defends the sun at night.
nephthys|Nephthys|egypt|death|geb nut||Stands beside her sister and mourns.
horus|Horus|egypt|sky|osiris isis||The falcon. Every living pharaoh was him.
anubis|Anubis|egypt|death|osiris nephthys||Jackal-headed. Invented the mummy and weighs the heart.
thoth|Thoth|egypt|wise|||Moon, writing and arithmetic. Won five extra days in a game.
hathor|Hathor|egypt|love|atum||Music, joy and motherhood, with a lioness inside.
maat|Maat|egypt|wise|atum||Truth, order and a single feather.
apep|Apep|egypt|beast|||The serpent who tries to swallow the sun every night.
nammu|Nammu|meso|sea|||The first sea, who gave birth to heaven and Earth.
an|An|meso|sky|nammu|ki|The sky, distant and rarely helpful.
ki|Ki|meso|earth|nammu||The Earth.
enlil|Enlil|meso|sky|an ki|ninlil|Wind and orders. Sent the flood because people were too noisy.
ninlil|Ninlil|meso|sky|||The lady of the wind.
enki|Enki (Ea)|meso|wise|an nammu||Fresh water, cunning and kindness. Warned one man through a reed wall.
nanna|Nanna (Sin)|meso|sun|enlil ninlil||The moon, whose great temple was at Ur.
utu|Utu (Shamash)|meso|sun|nanna||The sun sees everything, so he is also justice.
inanna|Inanna (Ishtar)|meso|love|nanna|dumuzi|Love and war in one goddess. Went to the underworld and came back.
eresh|Ereshkigal|meso|death|nanna||Her sister, queen of the place without return.
dumuzi|Dumuzi (Tammuz)|meso|earth|enki||The shepherd who takes Inanna’s place below for half of each year.
tiamat|Tiamat|meso|beast|||The salt sea as a dragon, in the Babylonian telling. The sky is half of her.
marduk|Marduk|meso|sky|enki||Babylon’s own god, promoted for killing Tiamat.
gilgamesh|Gilgamesh|meso|hero|||A king who lost his best friend, and went looking for a way not to die.
utnap|Utnapishtim|meso|hero|||The man with the boat, and the only one given eternal life.
brahma|Brahma|hindu|make||saraswati|Creates each universe in turn.
vishnu|Vishnu|hindu|sky||lakshmi|Keeps the world going, and comes down in person when it goes wrong.
shiva|Shiva|hindu|make||parvati|Destroyer, dancer and meditator. An ending makes room.
saraswati|Saraswati|hindu|wise|||Learning, music and a white swan.
lakshmi|Lakshmi|hindu|love|||Fortune and beauty, who rose from an ocean of milk.
parvati|Parvati|hindu|love|himavat||Won Shiva by out-meditating him.
himavat|Himavat|hindu|earth|||The Himalaya, as a king.
ganga|Ganga|hindu|sea|himavat||The river Ganges, caught in Shiva’s hair so that her fall would not break the Earth.
ganesha|Ganesha|hindu|wise|shiva parvati||Remover of obstacles, prayed to first of all.
kartik|Kartikeya (Murugan)|hindu|war|shiva parvati||Commander of the gods’ army, and very dear to the Tamils.
durga|Durga|hindu|war|||Made from the combined power of all the gods, for a demon none of them could beat.
kali|Kali|hindu|war|durga||Time and fury, and to her devotees a mother.
rama|Rama|hindu|hero|vishnu|sita|A form of Vishnu. The perfect king crosses the sea to bring home his wife.
sita|Sita|hindu|love|||Found in a furrow, and stolen by a ten-headed king.
krishna|Krishna|hindu|hero|vishnu||A form of Vishnu: butter thief, flute player and teacher on a battlefield.
hanuman|Hanuman|hindu|hero|vayu||Leapt to Lanka in one bound. Strength in the service of love.
vayu|Vayu|hindu|sky|||The wind.
indra|Indra|hindu|sky|||King of the gods in the oldest hymns. Killed the dragon who was holding back the water.
vritra|Vritra|hindu|beast|||That dragon.
manu|Manu|hindu|hero|||Kind to a small fish, which turned out to be Vishnu, with news of a flood.
surya|Surya|hindu|sun|||The sun, in a chariot with seven horses.
yama|Yama|hindu|death|surya||The first to die, and so the king of the dead.
danu|Danu|irish|earth|||The mother after whom the whole tribe is named.
dagda|The Dagda|irish|earth|danu|morrigan|A huge, jolly god with a pot that never empties and a club that can also bring you back.
morrigan|The Morrígan|irish|war|||A crow over the battlefield.
brigid|Brigid|irish|wise|dagda||Poetry, healing and smithing. Later remembered as a saint too.
oengus|Óengus|irish|love|dagda||Young love, with birds for kisses.
lugh|Lugh|irish|sun|||Master of every skill at once. August is still named after him in Irish.
balor|Balor|irish|beast|||One eye that kills what it sees. His grandson Lugh knocked it out.
cu|Cú Chulainn|irish|hero|lugh||Held off an army alone, tied to a stone at the end so as to die standing.
lir|Lir|irish|sea|||The sea.
manannan|Manannán|irish|sea|lir||Rides across the waves as if they were a field, and gave his name to the Isle of Man.
children|The Children of Lir|irish|hero|||Four children turned into swans for 900 years. Their father is a different Lir.
rod|Rod|slav|make|||Birth, kin and fate, perhaps the oldest of them.
svarog|Svarog|slav|wise|||The heavenly smith.
dazhbog|Dazhbog|slav|sun|svarog||The sun, giver of gifts.
perun|Perun|slav|sky||mokosh|Thunder, oak trees and axes.
veles|Veles|slav|trick|||Cattle, magic and the wet places below. Steals from Perun, and gets chased by lightning.
mokosh|Mokosh|slav|earth|||The damp Earth, spinning and women’s work.
morana|Morana|slav|death|perun mokosh||Winter. Her straw figure is still burnt or drowned in spring.
yarilo|Yarilo|slav|earth|perun mokosh||Spring, who dies at harvest and returns.
baba|Baba Yaga|slav|trick|||A hut on chicken legs. She may help you, or eat you.
izanagi|Izanagi|japan|make||izanami|Stirred the sea with a spear, and the drops became Japan.
izanami|Izanami|japan|death|||Died giving birth to fire, and became the queen below.
amaterasu|Amaterasu|japan|sun|izanagi||The sun. Once hid in a cave, and was brought out by a joke and a mirror.
tsuku|Tsukuyomi|japan|sun|izanagi||The moon. He and the sun no longer speak.
susanoo|Susanoo|japan|sky|izanagi||Storms. Thrown out of heaven, he then killed an eight-headed serpent.
orochi|Yamata no Orochi|japan|beast|||Eight heads, eight tails and a weakness for rice wine.
okuni|Ōkuninushi|japan|earth|susanoo||Kind to a skinned rabbit, and rewarded with a country.
ninigi|Ninigi|japan|hero|amaterasu||The sun’s grandson came down with rice, a mirror and a sword.
inari|Inari|japan|earth|susanoo||Rice, business and foxes. About a third of Japan’s shrines are hers, or his.
kagut|Kagutsuchi|japan|beast|izanagi izanami||Fire. His birth killed his mother.
pangu|Pangu|china|make|||Hatched from an egg and pushed the sky up for 18000 years.
nuwa|Nüwa|china|make||fuxi|Made people from yellow clay, and mended a hole in the sky.
fuxi|Fuxi|china|wise|||Taught fishing, writing and how to read the future.
jade|The Jade Emperor|china|sky||xiwang|Head of the heavenly government.
xiwang|Queen Mother of the West|china|love|||Grows peaches that ripen every 3000 years and make you immortal.
yi|Hou Yi|china|hero||change|Shot down nine of ten suns.
change|Chang’e|china|sun|||Drank her husband’s potion and floated to the Moon. China’s lunar probes are named after her.
wukong|Sun Wukong|china|trick|||The Monkey King. Stole the peaches, fought heaven and ended up enlightened.
gun|Gun|china|hero|||Stole magic soil to stop the flood, and failed.
yu|Yu the Great|china|hero|gun||Dug channels for 13 years instead, and walked past his own door three times.
long|Yinglong|china|beast|||A winged dragon who brings rain. Dragons here are mostly good news.
ometeotl|Ometeotl|aztec|make|||Two in one: the father and mother of the gods.
tezca|Tezcatlipoca|aztec|trick|ometeotl||The Smoking Mirror. He lost a foot to the Earth monster.
quetzal|Quetzalcoatl|aztec|wise|ometeotl||The Feathered Serpent. Fetched the bones of the dead to make us.
xipe|Xipe Totec|aztec|earth|ometeotl||Sheds his skin like a seed, so that spring can come.
huitzi|Huitzilopochtli|aztec|war|coatlicue||Born fully armed. Led the Aztecs to an eagle on a cactus.
coatlicue|Coatlicue|aztec|earth|||Mother Earth in a skirt of snakes.
coyol|Coyolxauhqui|aztec|sun|coatlicue||The moon, defeated by her brother each morning.
tlaloc|Tlaloc|aztec|sky||chalchi|Rain, with goggle eyes and fangs.
chalchi|Chalchiuhtlicue|aztec|sea|||Rivers and lakes. Her flood ended the fourth world.
mictl|Mictlantecuhtli|aztec|death|||Keeps the bones, and tried to get them back.
cipac|Cipactli|aztec|beast|||A crocodile monster floating in the dark. The Earth is her back.
heart|Heart of Sky|maya|make|||Also called Huracan, which may be where “hurricane” comes from.
kukul|Q’uq’umatz|maya|make|||The feathered serpent in the still water. Made people from mud, then wood, then maize.
xpiya|Xpiyacoc|maya|wise||xmuc|The first grandfather, and a counter of days.
xmuc|Xmucane|maya|love|||The first grandmother. Ground the maize that became us.
hunhun|One Hunahpu|maya|earth|xpiya xmuc|xquic|Lost a ball game in the underworld, and his head. The Maize God in many paintings.
xquic|Xquic|maya|love|||Daughter of a lord of death. Spoke to a skull in a tree, and had twins.
hunah|Hunahpu|maya|hero|hunhun xquic||One of the Hero Twins. He became the sun, or by some accounts Venus.
xbal|Xbalanque|maya|hero|hunhun xquic||The other. He became the moon.
onedeath|One Death and Seven Death|maya|death|||Lords of Xibalba, the place of fear, who cheat at ball games.
vucub|Seven Macaw|maya|beast|||A vain bird who said that he was the sun.
olodu|Olodumare|yoruba|make|||The owner of heaven, too great to have a shrine.
obatala|Obatala|yoruba|make|olodu|yemoja|Shaped people from clay. Protects those who are born different.
oduduwa|Oduduwa|yoruba|make|olodu||Climbed down a chain with soil, a chicken and a palm nut, and made dry land.
orunmila|Orunmila|yoruba|wise|olodu||Knows every fate, and can be asked.
eshu|Eshu|yoruba|trick|olodu||Messenger at the crossroads. Always greet him first.
yemoja|Yemoja|yoruba|sea|||Mother of waters, and in Brazil of the sea.
shango|Shango|yoruba|sky|yemoja|oshun oya|Thunder, drums and an axe with two heads.
ogun|Ogun|yoruba|war|yemoja||Iron, from swords to surgery to car engines.
oshun|Oshun|yoruba|love|||Sweet water, honey and gold. Once saved the world after being left out of a meeting.
oya|Oya|yoruba|sky|||Wind, and the gate of the graveyard.
ranginui|Ranginui|maori|sky||papa|The sky father, pushed away from the Earth. Rain is his tears.
papa|Papatūānuku|maori|earth|||The Earth mother. Mist is her sigh.
tane|Tāne|maori|earth|ranginui papa||Lay on his back and pushed his parents apart. Forests and birds are his.
tanga|Tangaroa|maori|sea|ranginui papa||The sea, always at war with the forest.
tawhiri|Tāwhirimātea|maori|sky|ranginui papa||Winds. The only son who took his father’s side.
tu|Tūmatauenga|maori|war|ranginui papa||War, and the ancestor of people.
rongo|Rongo|maori|earth|ranginui papa||Peace and sweet potatoes.
hine|Hine-nui-te-pō|maori|death|tane||Guards the dead like a mother. Māui tried to cheat her, and a bird laughed.
maui|Māui|maori|trick|||Fished up the North Island, slowed the sun and stole fire from fingernails.
mahuika|Mahuika|maori|death|||The keeper of fire, in her fingernails.
sedna|Sedna|inuit|sea|||Her fingers became seals and whales. When people break the rules, she keeps the animals back.
anguta|Sedna’s father|inuit|death|||Threw her from the boat, and now lives with her below.
siku|Sun (Siqiniq)|inuit|sun|||Runs across the sky with a torch.
aning|Moon (Aningaaq)|inuit|sun|||Her brother, always chasing her.
sila|Sila|inuit|sky|||Air, weather and mind, and not quite a person.
raven|Raven|inuit|trick|||Brought daylight to the dark north, in tales of the western Arctic.
nanuq|Nanuq|inuit|beast|||Master of the polar bears, who decides whether a hunter deserves one.
`;
/* Stories told in many places: id | name | what they share */
const TALES=[['flood','The great flood','The world is drowned, and somebody is warned. Many early cities stood on rivers that flooded, which may be reason enough. The Mesopotamian version is older than the Bible’s and close to it in detail.'],['below','Going down to the land of the dead','Someone goes below to fetch or free a person they love. There is nearly always a rule, and it is nearly always broken.'],['fire','Stealing fire','Fire belongs to somebody else, and a trickster takes it for us.'],['dragon','The hero and the serpent','A storm god fights a giant snake, often over water. Some scholars think that several of these come from one story, thousands of years old.'],['clay','People made from clay','Potters imagining a potter.'],['body','A world made from a body','Something enormous dies or is cut up, and becomes the land and sky.'],['parents','Pushing the sky off the Earth','Sky and Earth are parents lying too close together, and their children need room.'],['sunhide','The sun goes missing','The light hides, is stolen or misbehaves, and someone clever puts it right.'],['spring','The one who goes and comes back','A god dies or goes below, and the plants go too. Then spring.'],['twins','Brothers at odds, twins at work','Pairs who build the world or break it.'],['trick','The trickster','Breaks the rules, starts the trouble and gives us our best things.'],['end','How the world ends','Some worlds end once, and some go round again.'],['bird','The world on a tree or a chain','A road between above and below.'],['weigh','Judged after death','Somebody checks what sort of person you were.'],['thunder','The thunderer','Axe, hammer or bolt: storms look like somebody hitting something.']];
/* story | god | how it goes there */
const TOLD=`flood|deucalion|Zeus floods the world. Deukalion floats in a chest for nine days, and then throws stones over his shoulder that turn into people.
flood|utnap|Told through a wall to build a boat. He sends out a dove, a swallow and a raven, and the raven does not come back.
flood|manu|A little fish he saved grows huge, and tows his boat to a mountain.
flood|yu|Nobody escapes this one by boat. Yu beats the water with engineering.
flood|chalchi|She weeps until the fourth world drowns, and the people become fish.
flood|kukul|The clumsy wooden people are washed away. Monkeys are what is left of them.
below|orpheus|He may lead his wife out if he does not look back. He looks back.
below|inanna|She gives up one garment at each of seven gates, and arrives with nothing.
below|izanagi|He lights a torch to see his wife, and wishes that he had not.
below|persephone|She ate there, so she has to return.
below|hunah|The twins go down to avenge their father, and win by letting themselves be killed.
below|quetzal|He tricks the lord of the dead out of the bones, then drops them. That is why people come in different sizes.
below|baldr|Hel will free him if everything in the world weeps. One giantess will not.
below|maui|He crawls into the goddess of death to win us eternal life. A bird laughs, and she wakes.
fire|prometheus|He hides it in a fennel stalk, and is chained to a mountain.
fire|maui|He tricks Mahuika out of her burning fingernails, one by one.
fire|kagut|Fire is born here, not stolen, and it costs his mother her life.
fire|raven|In many northern tales it is daylight that he steals.
dragon|zeus|He buries Typhon under a volcano, usually Etna.
dragon|indra|He splits Vritra open, and the rivers run free.
dragon|marduk|He fills Tiamat with wind and shoots her.
dragon|thor|He hooks the Serpent on a fishing trip. At the end of the world they kill each other.
dragon|susanoo|He gets it drunk first.
dragon|perun|He chases Veles from tree to tree with lightning.
dragon|set|He stands at the front of the sun’s boat and spears Apep, every night.
dragon|apollo|He kills Python, and takes over her oracle at Delphi.
clay|nuwa|She shapes the first people by hand, then gets tired and flicks mud off a rope.
clay|obatala|He drank palm wine while working, and so protects everybody he made differently.
clay|enki|Clay mixed with a god’s blood, to make people who would do the work.
clay|prometheus|In later tellings he models us from clay, and Athena breathes life in.
clay|kukul|Mud falls apart, and wood has no heart. Maize works.
body|ymir|Skull for the sky, blood for the sea, brains for the clouds.
body|pangu|His breath becomes the wind, his eyes the sun and moon, and his fleas, some say, us.
body|tiamat|Marduk splits her like a dried fish. Half of her is the sky.
body|cipac|Two gods tear her apart, and she still gets hungry.
body|sedna|Not the world, but its animals: her fingers become seals, walruses and whales.
parents|tane|He pushes with his legs until they part.
parents|shu|He stands between them for ever, with the sky as the woman above.
parents|kronos|His sickle does it, more brutally.
parents|enlil|The wind carries off the Earth and leaves the sky above.
parents|pangu|He is the push. He grows three metres a day.
sunhide|amaterasu|She shuts herself in a cave until a dance makes the other gods laugh.
sunhide|yi|Ten suns come up at once, so he shoots nine.
sunhide|maui|He beats the sun until it promises to go slower.
sunhide|raven|He lets it out of a box.
sunhide|vucub|He only pretends to be the sun, and the twins shoot him down.
sunhide|atum|He travels twelve dangerous hours every night to get back.
spring|persephone|Half a year above, half a year below.
spring|dumuzi|He takes turns in the underworld with his sister.
spring|osiris|His body, buried like seed, turns green.
spring|yarilo|He is welcomed in spring and buried at harvest.
spring|xipe|He sheds an old skin for a new one.
spring|hunhun|He sprouts again out of a cracked turtle shell: the Earth.
twins|hunah|Two brothers who cannot be told apart, and cannot be beaten.
twins|artemis|She was born first, and helped to deliver her brother.
twins|set|He murders one brother, and fights his nephew for eighty years.
twins|quetzal|He and Tezcatlipoca take turns making and wrecking the world.
twins|hodr|One brother kills the other without meaning to.
twins|siku|A sister runs from her brother, and that is day and night.
trick|loki|He gets the gods their best treasures, and then their doom.
trick|eshu|He walks between two friends in a hat of two colours, and they fight over what they saw.
trick|wukong|He signs his name on a pillar at the end of the world, which turns out to be the Buddha’s finger.
trick|hermes|Born in the morning, thief by the afternoon.
trick|maui|He is thrown away as a baby, and comes back to show everyone.
trick|raven|Hungry, greedy and the reason we have light.
trick|tezca|He gives a wise king a mirror and a drink.
trick|baba|She sets impossible tasks, and respects good manners.
end|odin|Ragnarök: the wolf swallows him. Then a green world rises, and two people step out of a tree.
end|vishnu|His last form will ride in on a white horse, and it all starts again.
end|huitzi|This fifth sun will end in earthquakes, unless it is fed.
end|utnap|The world has already ended once, and the gods regretted it.
bird|odin|Yggdrasil, an ash tree with a squirrel carrying insults up and down.
bird|oduduwa|A chain let down from heaven.
bird|xiwang|A sacred mountain with the garden of peaches.
bird|xquic|A tree of skulls in the underworld, which bears fruit.
bird|perun|He sits at the top of the oak, and Veles coils at the root.
weigh|anubis|Your heart goes on the scales against a feather.
weigh|yama|He has your whole life written down.
weigh|hades|Three judges sit at a fork in the road.
weigh|hel|She takes those who did not die in battle, good or bad.
thunder|zeus|Bolts, made by one-eyed giants.
thunder|thor|A hammer that comes back.
thunder|indra|A thunderbolt made from a holy man’s bones, given willingly.
thunder|perun|Axes and arrows. Fossils and old stone axes were taken for his.
thunder|shango|Two-headed axes, dropped from the sky.
thunder|tlaloc|Four jars of rain, and one of them is bad.
thunder|heart|One leg, and a storm.`;
/* Star positions inside each constellation (generated) */
const STAR={"chaos":[-401,-60],"gaia":[-248,-37],"ouranos":[-145,109],"kronos":[-69,-124],"rhea":[-98,-14],"iapetos":[-276,112],"prometheus":[-213,258],"atlas":[-411,106],"zeus":[146,-40],"hera":[31,-1],"poseidon":[-205,-147],"hades":[-190,-260],"demeter":[55,-132],"hestia":[-12,123],"persephone":[-26,-245],"athena":[294,66],"apollo":[398,-57],"artemis":[170,-169],"leto":[278,-248],"ares":[144,107],"hephaistos":[96,260],"aphrodite":[-66,259],"hermes":[113,-261],"dionysos":[406,194],"herakles":[261,-83],"perseus":[260,253],"orpheus":[411,-217],"typhon":[-377,-234],"deucalion":[-387,259],"ymir":[-232,178],"odin":[-123,66],"frigg":[1,-83],"thor":[-95,183],"jord":[-202,290],"sif":[18,256],"baldr":[23,63],"hodr":[-253,-49],"tyr":[-257,129],"loki":[72,-159],"angrboda":[257,-128],"hel":[138,-64],"fenrir":[84,-286],"jorm":[239,-282],"njord":[68,117],"freyr":[197,132],"freyja":[118,258],"heimdall":[-141,-97],"atum":[-71,-129],"shu":[52,-41],"tefnut":[-138,10],"geb":[58,68],"nut":[3,197],"osiris":[-82,98],"isis":[-112,224],"set":[198,125],"nephthys":[133,223],"horus":[-223,146],"anubis":[191,-83],"thoth":[223,-197],"hathor":[-212,-147],"maat":[81,-199],"apep":[-50,-223],"nammu":[-278,-113],"an":[-86,-64],"ki":[-132,-207],"enlil":[46,-167],"ninlil":[215,-168],"enki":[-167,52],"nanna":[92,80],"utu":[204,206],"inanna":[225,13],"eresh":[-26,200],"dumuzi":[9,17],"tiamat":[-22,72],"marduk":[-249,180],"gilgamesh":[245,97],"utnap":[279,-71],"brahma":[-238,-118],"vishnu":[217,-58],"shiva":[-166,-41],"saraswati":[-122,-117],"lakshmi":[337,-111],"parvati":[13,84],"himavat":[-231,104],"ganga":[-333,14],"ganesha":[-95,96],"kartik":[-1,-48],"durga":[12,131],"kali":[124,136],"rama":[90,-36],"sita":[-5,-135],"krishna":[179,-198],"hanuman":[-284,163],"vayu":[-173,163],"indra":[-68,193],"vritra":[-188,34],"manu":[42,200],"surya":[-221,-186],"yama":[-108,-182],"danu":[-184,40],"dagda":[-53,11],"morrigan":[-26,116],"brigid":[-86,-119],"oengus":[70,-38],"lugh":[57,39],"balor":[81,95],"cu":[160,32],"lir":[66,-111],"manannan":[181,-99],"children":[-135,-60],"rod":[44,79],"svarog":[20,-44],"dazhbog":[137,-43],"perun":[-130,43],"veles":[81,-102],"mokosh":[-5,14],"morana":[-54,118],"yarilo":[-79,-52],"baba":[-25,-117],"izanagi":[-10,20],"izanami":[205,127],"amaterasu":[-131,103],"tsuku":[-164,-126],"susanoo":[108,-24],"orochi":[-110,-16],"okuni":[74,-165],"ninigi":[-249,81],"inari":[245,-81],"kagut":[12,163],"pangu":[-122,-69],"nuwa":[-18,-23],"fuxi":[90,-23],"jade":[-148,23],"xiwang":[-35,26],"yi":[36,-81],"change":[148,-80],"wukong":[-144,79],"gun":[-44,87],"yu":[61,83],"long":[64,39],"ometeotl":[-77,-6],"tezca":[33,-40],"quetzal":[-85,103],"xipe":[-137,-68],"huitzi":[-20,-121],"coatlicue":[96,-117],"coyol":[97,11],"tlaloc":[32,70],"chalchi":[142,69],"mictl":[-122,-132],"cipac":[34,130],"heart":[126,-90],"kukul":[95,59],"xpiya":[-108,122],"xmuc":[77,134],"hunhun":[-27,50],"xquic":[-4,-71],"hunah":[102,-14],"xbal":[-129,-37],"onedeath":[13,-135],"vucub":[-94,-127],"olodu":[-91,-102],"obatala":[36,-72],"oduduwa":[-190,-16],"orunmila":[-190,-188],"eshu":[-14,-213],"yemoja":[80,51],"shango":[-42,101],"ogun":[196,-8],"oshun":[21,217],"oya":[-174,173],"ranginui":[-100,-29],"papa":[15,3],"tane":[-40,142],"tanga":[-144,-134],"tawhiri":[32,-146],"tu":[138,-60],"rongo":[-150,116],"hine":[107,147],"maui":[157,61],"mahuika":[157,-142],"sedna":[-41,10],"anguta":[29,-42],"siku":[49,45],"aning":[-62,-63],"sila":[-73,58],"raven":[79,-96],"nanuq":[9,98]};
