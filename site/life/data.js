/* Life on Earth. id | name | parent line | branched off (million years ago) | died out (0 = alive) | group | length in metres | fossil or home as lon,lat | in a few words
   A line's shared ancestor with its neighbour lived when the older of the two branched off. Dates are rounded estimates. */
const GROUPS={mic:['Microbes','#b9a7e8'],pla:['Plants','#7ccf72'],fun:['Fungi','#e0c49a'],inv:['Animals without backbones','#ff9d6b'],fis:['Fish','#5cc4ea'],amp:['Amphibians','#4fd6b0'],rep:['Reptiles','#c9d64f'],din:['Dinosaurs','#ff6a5a'],bir:['Birds','#ffd45e'],mam:['Mammals','#f29cc0'],hum:['Humans and apes','#ffffff']};
const LIFE=`
bact|Bacteria|life|3900|0|mic|||Still the most numerous living things. There are roughly as many in your body as there are cells of your own.
cyano|Cyanobacteria|bact|2900|0|mic|0.00001|118,-26|Invented making food from sunlight, and filled the air with oxygen, which poisoned much of what lived then.
arch|Archaea|life|3900|0|mic|0.000001|-110.8,44.5|Microbes that look like bacteria and are not. Many love boiling springs and salt.
euk|Complex cells|arch|2000|0|mic|||One cell swallowed another and they kept each other alive. Every plant, fungus and animal comes from that.
plant|Plants and green algae|euk|1600|0|pla|||A complex cell took in a cyanobacterium. Its descendants are the green parts of every leaf.
seaweed|Green algae|plant|1200|0|pla|0.3|-4,50|The closest living relatives of land plants still live in ponds.
moss|Mosses|plant|480|0|pla|0.05|-20,64|Among the first plants to stand on dry land, without real roots or veins.
lepido|Scale tree (Lepidodendron)|plant|360|299|pla|40|-85,38|Forty metres tall, with bark like snakeskin. Buried forests of them became coal.
fern|Ferns|plant|390|0|pla|1|150,-35|Took over burnt ground after the asteroid, which leaves a “fern spike” in the rock.
seed|Seed plants|plant|385|0|pla|||Packing a baby plant with its own lunch meant that trees no longer needed swamps.
gink|Ginkgo|seed|270|0|pla|30|119,30|One species is left of a whole group. Six trees survived about a kilometre from the Hiroshima bomb.
conif|Conifers|seed|310|0|pla|80|-124,41|Includes the tallest, the heaviest and some of the oldest trees alive.
flower|Flowering plants|seed|200|0|pla|||Paid insects in nectar and took over the world. Fossils become common about 130 million years ago.
magn|Magnolias|flower|125|0|pla|20|110,25|So old a design that beetles pollinate them: they were here before most bees.
grass|Grasses|flower|70|0|pla|1|35,0|Wheat, rice, maize, sugar and most of the world’s grazing.
oak|Oaks|flower|60|0|pla|30|-1,52|One mature tree can feed hundreds of kinds of insects.
fungi|Fungi|euk|1200|0|fun|||Closer relatives of ours than of any plant.
mushroom|Mushrooms|fungi|400|0|fun|0.1|14,47|The mushroom is only the fruit. The body is a web of threads that can spread for kilometres.
yeast|Yeast|fungi|500|0|fun|0.00001|44,33|Bread, beer and a great deal of modern biology.
anim|Animals|euk|1200|0|inv|||Bodies made of many cells that move, eat and cooperate. Fungi split from the same branch.
sponge|Sponges|anim|700|0|inv|1|-157,21|No brain, nerves or stomach, and 600 million years of success.
jelly|Jellyfish and corals|anim|650|0|inv|2|145,-16|Nerves, but no brain. Corals build the largest structures made by living things.
bilat|Animals with a front and a back|anim|600|0|inv|||A head that meets the world first, a tail that leaves last, and a left and a right.
proto|The line of insects, snails and worms|bilat|570|0|inv|||Most animals that have ever lived are on this side.
mollusc|Molluscs|proto|550|0|inv|||Snails, clams, squid and octopuses.
ammon|Ammonites|mollusc|409|66|inv|0.3|-2.9,50.7|Coiled shells so common and quick to change that geologists use them to date rocks.
octo|Octopuses|mollusc|330|0|inv|1.5|-123,48|Three hearts, blue blood and arms that can taste. Intelligence, built separately from ours.
snail|Snails|mollusc|500|0|inv|0.05|2,47|Among the few animals to leave the sea many separate times.
worm|Earthworms|proto|540|0|inv|0.2|10,50|Darwin spent forty years on them and thought few animals had mattered more.
arthro|Arthropods|proto|550|0|inv|||Jointed legs and armour. More than four in five known animal species.
anom|Anomalocaris|arthro|520|499|inv|0.4|-116.4,51.4|An early top predator with a mouth like a pineapple ring. Its parts were first described as three different animals.
trilo|Trilobites|arthro|521|252|inv|0.05|-4,31|Over 20000 species in 270 million years, some with eyes of crystal.
crab|Crabs and lobsters|arthro|450|0|inv|0.3|-70,43|Evolution has made something crab-shaped at least five separate times.
spider|Spiders|arthro|480|0|inv|0.03|133,-20|Silk stronger, weight for weight, than steel.
insect|Insects|arthro|480|0|inv|||The first animals to fly, 150 million years before anything else.
mega|Giant dragonfly (Meganeura)|insect|305|299|inv|0.7|2.8,46.3|A wingspan like a seagull’s. High oxygen in the air may have made it possible.
beetle|Beetles|insect|300|0|inv|0.02|-60,-3|About one in four named animal species is a beetle.
butter|Butterflies|insect|100|0|inv|0.05|-100,19|Moths that took up the day shift.
bee|Bees|insect|125|0|inv|0.015|35,32|Wasps that turned vegetarian when flowers arrived.
ant|Ants|insect|140|0|inv|0.005|-65,-10|Farmed fungus tens of millions of years before we farmed wheat.
deut|The line of starfish and backbones|bilat|570|0|fis|||A starfish is a closer cousin of yours than any insect.
star|Starfish and sea urchins|deut|540|0|inv|0.2|-125,49|Begin life with a left and a right, and then rebuild themselves in fives.
vert|Animals with backbones|deut|540|0|fis|||A stiff rod down the back, and later a skull.
lamp|Lampreys|vert|500|0|fis|0.6|-84,45|Never got jaws. They have managed with a sucker full of teeth.
jaw|Animals with jaws|vert|460|0|fis|||The front gill supports swung forward and became a mouth that could bite.
dunk|Dunkleosteus|jaw|382|358|fis|4|-81.8,41.4|Armour plates sharpened into blades in place of teeth.
shark|Sharks and rays|jaw|450|0|fis|||Older than trees, and have lived through all five mass extinctions.
megal|Megalodon|shark|23|3.6|fis|18|-80,32.8|The largest shark ever. Its teeth were as big as your hand.
gwhite|Great white shark|shark|10|0|fis|5|18.5,-34.5|Can sense the electric field of a beating heart.
bony|Bony fish|jaw|430|0|fis|||Includes nearly every fish you can name, and, by strict accounting, you.
ray|Ray-finned fish|bony|420|0|fis|||Half of all animals with backbones.
salmon|Salmon|ray|90|0|fis|0.8|-123,50|Crosses an ocean and finds its home stream by smell.
horsef|Seahorse|ray|50|0|fis|0.15|120,10|The father carries the eggs and gives birth.
coel|Coelacanth|bony|410|0|fis|1.8|43.3,-11.7|Known only as a fossil until one was landed in a South African fishing port in 1938.
tik|Tiktaalik|bony|376|374|fis|2|-86,77.5|A fish with a neck, elbows and wrists. Its finders worked out where to look, and went there.
tetra|Four-limbed animals|bony|390|0|amp|||Wrists, fingers and lungs. Snakes and whales are included: they simply lost some of it.
frog|Frogs|tetra|340|0|amp|0.08|-61,5|Breathe partly through the skin, which is why pollution hits them first.
axol|Salamanders and the axolotl|frog|270|0|amp|0.25|-99.1,19.3|Can regrow a leg, part of its heart and part of its brain.
amnio|Animals with a waterproof egg|tetra|340|0|rep|||A private pond in a shell meant that the whole land was open.
synap|The mammal line|amnio|320|0|mam|||Our side of the family split from the reptiles’ long before the dinosaurs.
dimet|Dimetrodon|synap|295|272|mam|3.5|-99,33.6|Sold in dinosaur sets, but it is nearer to you than to any dinosaur.
gorgo|Gorgonopsids|synap|265|252|mam|3|22,-32|Sabre teeth, 200 million years before the famous cats.
lystro|Lystrosaurus|synap|255|248|mam|1|26,-30|Survived the worst extinction of all, and for a while was most of the large animals on Earth.
mamm|Mammals|synap|225|0|mam|||Spent two thirds of their history small and nocturnal, under the dinosaurs’ feet.
platy|Platypus|mamm|187|0|mam|0.5|148,-36|Lays eggs, sweats milk, senses electricity and glows under ultraviolet light.
marsu|Marsupials|mamm|160|0|mam|||Born tiny and finished in a pouch.
kang|Kangaroos|marsu|20|0|mam|1.6|140,-28|The largest animals that get around by hopping.
thyl|Thylacine|marsu|35|0.00009|mam|1.1|146.5,-42|A pouched predator shaped like a dog. The last known one died in Hobart zoo in 1936.
diprot|Diprotodon|marsu|1.6|0.04|mam|3|138,-31|A wombat the size of a rhinoceros.
plac|Mammals with a placenta|mamm|160|0|mam|||The baby is fed inside for longer. Nine in ten living mammals do it this way.
afro|Elephants and their cousins|plac|100|0|mam|||From Africa when it was an island continent.
eleph|African elephant|afro|7|0|mam|6|37,-2.5|Recognise themselves in a mirror and visit the bones of their dead.
mammoth|Woolly mammoth|afro|0.7|0.004|mam|5|180,71.2|The last ones lived on Wrangel Island while the pyramids were already old.
manatee|Manatees|afro|60|0|mam|3|-82,28|The elephant’s sea-going relatives, and the likely source of some mermaids.
sloth|Giant ground sloth (Megatherium)|plac|5|0.01|mam|6|-60,-36|As heavy as an elephant, and still walked partly on its hind legs.
bat|Bats|plac|65|0|mam|0.1|-109,42|One in five mammal species. Many see by shouting.
carni|Carnivores|plac|78|0|mam|||Cats and dogs share a weasel-like grandparent.
smilo|Sabre-toothed cat (Smilodon)|carni|2.5|0.01|mam|2|-118.4,34.1|Hundreds have been dug out of the tar in Los Angeles.
cat|Domestic cat|carni|10|0|mam|0.5|38,35|Moved in with the first farmers to eat the mice, and has not changed much since.
dog|Dog|carni|45|0|mam|1|90,55|A wolf that chose us at least 15000 years ago.
seal|Seals and walruses|carni|50|0|mam|2|-20,78|Went back to the sea, and still come ashore to argue.
hoof|Whales and hoofed animals|plac|78|0|mam|||Whales sit inside this group: a hippo is closer to a whale than to a horse.
eohip|Dawn horse (Eohippus)|hoof|56|45|mam|0.5|-108,44|As small as a fox, with four toes on each front foot.
horse|Horse|hoof|55|0|mam|2.4|45,50|Runs on one toenail per leg.
para|Paraceratherium|hoof|34|23|mam|7.4|68,29|A hornless rhinoceros as tall as a giraffe, and among the largest land mammals ever.
hippo|Hippopotamus|hoof|55|0|mam|4|31,-14|Cannot really swim. It walks along the bottom.
paki|Pakicetus|hoof|49|48|mam|1.5|72.5,33.5|A whale with legs, about the size of a wolf.
whale|Blue whale|hoof|53|0|mam|28|-150,-62|The largest animal known to have lived, unless a fossil surprises us. Its heart weighs about as much as a piano.
giraffe|Giraffe|hoof|20|0|mam|5|35,-3|Has seven neck bones, exactly like you.
rodrab|Rodents and primates|plac|90|0|mam|||Mice are closer relatives of ours than dogs are.
mouse|Mouse|rodrab|75|0|mam|0.09|70,30|Shares about 85 per cent of our protein-coding DNA.
capy|Capybara|mouse|40|0|mam|1.2|-57,-17|The largest rodent alive, and friends with everybody.
prim|Primates|rodrab|75|0|mam|||Grasping hands, forward eyes and nails in place of claws.
lemur|Lemurs|prim|60|0|mam|0.4|47,-19|Probably reached Madagascar on floating trees.
monkey|Monkeys|prim|43|0|mam|0.6|30,5|Apes split from the African monkeys about 25 million years ago.
orang|Orangutans|prim|14|0|hum|1.4|113,0|Mothers and young stay together for around eight years.
gorilla|Gorillas|hom|9|0|hum|1.7|29.5,-1.5|Gentle, vegetarian and able to bend iron bars.
giganto|Gigantopithecus|orang|2|0.3|hum|3|107,22.5|The largest ape ever is known from jaws and teeth, many bought as “dragon bones”.
hom|African apes and people|prim|14|0|hum|||The branch that stayed in Africa’s forests, and then partly left them.
chimp|Chimpanzees and bonobos|homi|7|0|hum|1.2|18,1|Our closest living relatives. Neither of us descends from the other.
homi|The human and chimpanzee line|hom|9|0|hum|||Here the question of who counts as a person starts to blur.
lucy|Lucy (Australopithecus)|homi|3.9|2.9|hum|1.1|40.6,11.2|Walked upright a million years before big brains. She was named after a Beatles song.
erect|Homo erectus|homi|1.9|0.11|hum|1.7|111.2,-7.4|The longest-lasting human species. It used fire and reached Java.
neand|Neanderthals|homi|0.6|0.04|hum|1.65|7,51.2|Buried their dead and wore jewellery. If your family is from outside Africa, you probably carry a little of their DNA.
flores|The “hobbit” (Homo floresiensis)|homi|0.7|0.05|hum|1.1|120.4,-8.5|A metre tall, on an island with small elephants and giant rats.
human|People (Homo sapiens)|homi|0.6|0|hum|1.7|36,5|About 300000 years old. All of written history is the last fiftieth of that.
sauro|The reptile and bird line|amnio|320|0|rep|||Lizards, crocodiles, dinosaurs and sparrows.
turtle|Turtles|sauro|260|0|rep|1|-77,18|The shell is their own ribs, grown outside the shoulders.
lizard|Lizards and snakes|sauro|280|0|rep|||Over 11000 species.
komodo|Komodo dragon|lizard|100|0|rep|2.6|119.5,-8.6|Females can have young without a male.
snake|Snakes|lizard|150|0|rep|3|-70,-5|Pythons still have the stumps of hips.
titano|Titanoboa|snake|60|58|rep|13|-72.6,11.1|A snake as long as a bus, from the hot world after the dinosaurs.
mosa|Mosasaurs|lizard|94|66|rep|13|5.7,50.8|Giant sea lizards. One found in 1764 helped to prove that extinction happens.
ichthy|Ichthyosaurs|sauro|249|90|rep|3|-2.9,50.7|Reptiles shaped like dolphins. Mary Anning and her brother found the first famous one in 1811.
plesi|Plesiosaurs|sauro|203|66|rep|4|-0.6,54.5|Four flippers and, in some, a neck longer than all the rest.
archo|Ruling reptiles|sauro|255|0|rep|||Crocodiles on one side, dinosaurs and birds on the other.
croc|Crocodiles|archo|250|0|rep|4|131,-13|Closer to birds than to lizards. They guard their nests and carry their young.
deino|Deinosuchus|croc|82|73|rep|10.5|-103,29.3|A crocodile relative that ate dinosaurs.
ptero|Pterosaurs|archo|245|66|rep|||The first animals with backbones to fly. Not dinosaurs, but close.
pteran|Pteranodon|ptero|88|80|rep|6|-100,39|No teeth, a huge crest, and wings six metres across.
quetz|Quetzalcoatlus|ptero|68|66|rep|10.5|-103.3,29.4|As tall as a giraffe, and able to fly.
dino|Dinosaurs|archo|245|0|din|||Ruled the land for over 130 million years. One branch still visits your garden.
orni|The plant-eaters’ branch|dino|233|66|din|||Horns, plates, crests and beaks.
stego|Stegosaurus|orni|155|145|din|7|-105.2,39.7|Further from T. rex in time than T. rex is from us.
ankyl|Ankylosaurus|orni|68|66|din|7|-107,47.6|Armoured even on its eyelids, with a club for a tail.
iguan|Iguanodon|orni|126|122|din|9|-0.2,51|One of the first three dinosaurs ever named. Its thumb spike was first put on its nose.
trice|Triceratops|orni|68|66|din|8|-105,46.9|Among the last dinosaurs, with a skull longer than you are tall.
parasa|Parasaurolophus|orni|77|73|din|9|-111.5,50.7|Its hollow crest worked like a trombone.
sauri|The giants’ and hunters’ branch|dino|233|0|din|||Long necks on one side, sharp teeth on the other. Birds come from the second.
plateo|Plateosaurus|sauri|214|204|din|7|9,48.5|One of the first big plant-eaters.
diplo|Diplodocus|sauri|154|152|din|26|-109.3,40.4|Mostly neck and tail. The tail tip may have cracked like a whip.
brachi|Brachiosaurus|sauri|154|150|din|21|-108.6,39.1|Built like a giraffe, with front legs longer than the back.
patago|Patagotitan|sauri|102|100|din|34|-68,-43.7|As heavy as about ten elephants. A farm worker found the first bone.
thero|The hunters|sauri|231|0|din|||Walked on two legs, most of them with feathers somewhere.
allo|Allosaurus|thero|155|145|din|9|-110.7,39.3|The lion of the Jurassic.
spino|Spinosaurus|thero|99|93|din|14|-4.3,31.3|Longer than T. rex, with a sail, a crocodile’s jaw and a paddle for a tail.
trex|Tyrannosaurus rex|thero|68|66|din|12|-106.9,47.6|The strongest bite of any land animal known. Its closest living relatives include chickens.
veloc|Velociraptor|thero|75|71|din|2|103.7,44.1|The size of a turkey, and feathered.
bird|Birds|thero|160|0|bir|||The dinosaurs that made it.
archaeo|Archaeopteryx|bird|150|148|bir|0.5|11,48.9|Teeth, claws and a bony tail, but also flight feathers. Found two years after Darwin published.
ostrich|Ostrich|bird|100|0|bir|2.1|24,-24|The fastest thing on two legs.
moa|Giant moa|bird|58|0.0006|bir|2|170.5,-44|Up to three metres when reaching up. Gone within about 150 years of people arriving in New Zealand.
terror|Terror birds|bird|62|1.8|bir|2|-70,-47|Flightless hunters that ruled South America.
chick|Chicken|bird|95|0|bir|0.4|101,17|The commonest bird on Earth, at over 20 billion.
penguin|Penguins|bird|66|0|bir|1.1|166,-77|Fly beautifully, but only under water. Some early ones were as tall as a person.
dodo|Dodo|bird|20|0.00035|bir|1|57.5,-20.3|A giant pigeon. Gone less than a century after sailors landed on Mauritius.
eagle|Eagles and hawks|bird|60|0|bir|0.9|-150,60|See roughly four times as sharply as we do.
parrot|Parrots|bird|55|0|bir|0.4|-60,-8|Some use tools, and a few seem to use names.
hummer|Hummingbirds|bird|42|0|bir|0.09|-78,0|The only birds that can fly backwards.
`;
const EXT=[[444,'End of the Ordovician',85,'Ice spread, the sea dropped, and then it all melted again.'],[372,'Late Devonian',75,'Oceans lost their oxygen, perhaps partly because the first forests fed them too well.'],[252,'The Great Dying',90,'Volcanoes in Siberia cooked the air and the sea. The closest that life has come to ending.'],[201,'End of the Triassic',80,'More volcanoes, as Pangaea split. The dinosaurs came out on top.'],[66,'The asteroid',76,'A rock about ten kilometres wide hit Mexico on what is thought to have been a spring day in the north.']];
/* when (million years ago) | title | what happened | who to look at */
const EVENTS=`4000|The first life|Something begins to copy itself, probably in hot water or a warm pool.|bact
3480|Slime cities|Mats of microbes build layered domes in Australia, among the oldest clear fossils.|cyano
2400|The air changes|Oxygen builds up. Iron in the sea rusts and sinks. Much of what lived without oxygen dies.|cyano
2000|A cell inside a cell|A swallowed bacterium becomes a power station. Complex life begins.|euk
1200|The first sex we have evidence of|A red seaweed fossil shows cells made for mixing genes.|seaweed
700|Snowball Earth|Ice reaches the tropics, perhaps more than once.|sponge
539|The Cambrian explosion|In about 20 million years most kinds of animal body appear, along with eyes, teeth and shells.|anom
470|Green lands|Small plants creep on to bare rock.|moss
420|Fish get jaws and spread|The sea gets dangerous.|dunk
375|A fish does a press-up|Tiktaalik’s fins have elbows and wrists.|tik
335|Pangaea comes together|Nearly all land joins into one continent.|lepido
305|Coal forests|Swamps of scale trees and very large insects.|mega
252|The Great Dying|About nine in ten sea species vanish.|lystro
233|Dinosaurs spread|It rains for perhaps a million years, and dinosaurs come out of it everywhere.|plateo
201|Pangaea splits|Lava fills the crack that will become the Atlantic.|dino
150|The first birds|Feathers, which began as insulation, turn out to fly.|archaeo
125|Flowers and bees|Colour comes to the land.|bee
100|The age of giants|The heaviest land animals ever live in what is now Argentina.|patago
66|The asteroid|A bad day for everything bigger than a cat.|trex
56|A sudden heatwave|The world warms by about five degrees. Horses and primates spread.|eohip
50|Whales wade in|A wolf-sized hunter takes to the rivers of Pakistan, as India meets Asia.|paki
34|Antarctica freezes|It breaks away from its neighbours and a cold current shuts it in.|penguin
7|We part from chimpanzees|One African ape species slowly becomes two.|homi
3.3|Stone tools|Older than our own genus.|lucy
0.3|People like us|Homo sapiens, in Africa.|human
0.0117|The ice melts|Mammoths dwindle and farming begins.|mammoth
0.0003|The age of people|The dodo is an early casualty.|dodo`;
