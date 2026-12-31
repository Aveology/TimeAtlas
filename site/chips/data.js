/* Chips and systems. CHIPS: id | name | year first released or shown | kind | maker | lon,lat of the maker | lane on the board, 0 to 8 | grew out of | language it speaks (cpu only, see LANG) | level within that language, for the rules in FAM | size: transistors, or qubits for quantum. Empty means not found | in a few words | source
   SYS: id | name | year first released | maker | lon,lat | lane, 0 or 1 | grew out of | in a few words | source
   RUNS, one system on one chip: system | chip | how (see HOW) | from | until: a year, x for “older versions only”, empty for no end found | in a few words | source
   FAM, one system on a whole family, used when RUNS has nothing: system | language | lowest level | highest level | how | from | until | in a few words | source. The first line that fits wins
   Only processors (cpu) can start an operating system. A pair with no line in either means that no version was found, and the page says so. Never add a yes without a source.
   Levels. x86: 1 8086, 2 286, 3 386, 4 486, 5 Pentium, 6 later 32-bit, 10 and up 64-bit. ARM: 2 to 7 are the 32-bit versions, 8 and up 64-bit. 68000: 0, 30. PowerPC: 1 601, 3 G3, 5 64-bit. Others: any rising number */
const KIND={cpu:['Processor','#ffb070'],gpu:['Graphics chip','#ff8fb8'],ai:['AI chip','#c9b6ff'],quantum:['Quantum processor','#8fe9ff'],sys:['Operating system','#fff2c9']};
const LANG={i7090:'IBM 7090',s360:'System/360',pdp7:'PDP-7',pdp10:'PDP-10',ge645:'GE-645',pdp11:'PDP-11',vax:'VAX',i4004:'Intel 4004',i8008:'Intel 8008',i8080:'Intel 8080',m6800:'6800',m6502:'6502',x86:'x86',m68k:'68000',arm:'ARM',mips:'MIPS',sparc:'SPARC',alpha:'Alpha',ppc:'PowerPC',sh4:'SuperH',ia64:'Itanium',riscv:'RISC-V',e2k:'Elbrus',z:'z/Architecture'};
/* how: label | does it run? 1 yes, .5 partly, 0 no, null not found */
const HOW={made:['Made for it',1],port:['Has its own version',1],fam:['Has a version for this family',1],old:['Still understands it',1],cut:['Only a cut-down version',.5],sib:['Only on a close relative',.5],maybe:['In principle',.5],trans:['Through built-in translation',.5],vm:['Only as a guest of another system',0],no:['Does not run',0],else:['No version found',null]};
const SRC={w:'https://en.wikipedia.org/wiki/',k:'https://github.com/torvalds/linux/blob/'};
/* systems for which a missing answer says very little */
const NOTE={itron:'ITRON is a specification. Many makers built their own versions for their own chips, so a missing answer here says very little.',unix:'This is the Unix of Bell Labs. Its many descendants have entries of their own.'};
const CHIPS=`
ibm7090|IBM 7090|1959|cpu|IBM|-73.94,41.7|1||i7090|1||A room full of separate transistors, for science. In 1960 the rent was about 63,500 dollars a month.|w:IBM_7090
s360|IBM System/360|1964|cpu|IBM|-73.94,41.7|0||s360|1||One family of machines, small to huge, that all ran the same programs. That was a new idea.|w:IBM_System/360
pdp7|PDP-7|1965|cpu|DEC|-71.4,42.43|2||pdp7|1||A cheap 18-bit machine. One that was hardly used at Bell Labs became the birthplace of Unix.|w:PDP-7
ge645|GE-645|1965|cpu|General Electric|-112.07,33.45|1||ge645|1||Built with special hardware to protect and share memory, for the Multics project. Only about six sites ever ran it.|w:GE_645
pdp10|PDP-10|1966|cpu|DEC|-71.4,42.43|3||pdp10|1||The big shared machine of early university computing, with 36-bit words.|w:PDP-10
pdp11|PDP-11|1970|cpu|DEC|-71.4,42.43|2||pdp11|1||About 600,000 were sold, and Unix grew up on it.|w:PDP-11
i4004|Intel 4004|1971|cpu|Intel|-121.95,37.35|1||i4004|1|2250|The first microprocessor anybody could buy. It worked on four bits at a time.|w:Intel_4004
i8008|Intel 8008|1972|cpu|Intel|-121.95,37.35|1||i8008|1|3500|Designed for a computer terminal, whose maker let Intel sell it to everybody else.|w:Intel_8008
i8080|Intel 8080|1974|cpu|Intel|-121.95,37.35|1|i8008|i8080|1|4500|The chip that early home computers were built around. Sources disagree on its size: some say 4,500 transistors and some 6,000.|w:Intel_8080
m6800|Motorola 6800|1974|cpu|Motorola|-97.74,30.27|0||m6800|1|4100|It needed only one power supply when most rivals needed three.|w:Motorola_6800
m6502|MOS 6502|1975|cpu|MOS Technology|-75.47,40.1|0|m6800|m6502|1|4528|Designed by people who had left the 6800 team, and sold for less than a sixth of the price of bigger rivals. It ended up in the Apple II and the BBC Micro.|w:MOS_Technology_6502
z80|Zilog Z80|1976|cpu|Zilog|-121.89,37.34|1|i8080|i8080|2|8500|Made to run everything written for the 8080, and to do more.|w:Zilog_Z80
vax|VAX|1977|cpu|DEC|-71.4,42.43|2|pdp11|vax|1||The name means “virtual address extension”: programs could use more memory than the machine had.|w:VAX
i8086|Intel 8086|1978|cpu|Intel|-121.95,37.35|1|i8080|x86|1|29000|The start of the x86 family. Programs for the 8080 could be translated for it, but did not run unchanged.|w:Intel_8086
m68000|Motorola 68000|1979|cpu|Motorola|-97.74,30.27|0|m6800|m68k|0|68000|The brain of the first Macintosh, and of the first HP LaserJet printer. It works on 32-bit numbers, 16 bits at a time.|w:Motorola_68000
upd7220|NEC µPD7220|1981|gpu|NEC|139.74,35.65|6||||40000|It drew lines, circles and letters by itself. NEC made it so that computers could show Japanese kanji.|w:NEC_%CE%BCPD7220
i286|Intel 286|1982|cpu|Intel|-121.95,37.35|1|i8086|x86|2|134000|The first x86 with hardware to manage memory and keep programs apart.|w:Intel_80286
i386|Intel 386|1985|cpu|Intel|-121.95,37.35|1|i286|x86|3|275000|The first 32-bit x86. The step that let ordinary computers run systems like Linux and Windows NT.|w:I386
r2000|MIPS R2000|1986|cpu|MIPS Computer Systems|-122.03,37.37|4||mips|1||One of the first chips on sale built on a radical idea: do less in each step, and take more steps.|w:R2000_microprocessor
sparc|SPARC MB86900|1986|cpu|Sun and Fujitsu|-122.08,37.39|4||sparc|7|110000|Sun designed the language and Fujitsu made the chip. Its ideas came from a university project in Berkeley.|w:SPARC
arm2|ARM2|1986|cpu|Acorn|0.12,52.2|3||arm|2|30000|About a ninth of the transistors of a 386, and by one test twice as fast as one at 16 MHz.|w:ARM_architecture_family
tms34010|TMS34010|1986|gpu|Texas Instruments|-96.8,32.9|6|||||The first programmable graphics chip, and the picture-maker in more than twenty-five arcade games.|w:TMS34010
m68030|Motorola 68030|1987|cpu|Motorola|-97.74,30.27|0|m68000|m68k|30|273000|The 68000 grown up, with memory protection built in. It ran the NeXT Computer.|w:Motorola_68030
i486|Intel 486|1989|cpu|Intel|-121.95,37.35|1|i386|x86|4|1180235|The first x86 with more than a million transistors.|w:I486
alpha|Alpha 21064|1992|cpu|DEC|-71.4,42.43|2|vax|alpha|1|1680000|Built to replace the VAX, with 64 bits when almost everybody else had 32.|w:Alpha_21064
pentium|Intel Pentium|1993|cpu|Intel|-121.95,37.35|1|i486|x86|5|3100000|Two instructions at once, and the first Intel processor with a name instead of a number.|w:Pentium_(original)
ppc601|PowerPC 601|1993|cpu|Apple, IBM and Motorola|-97.74,30.27|0||ppc|1|2800000|Three rivals built a chip together to take on Intel. Apple’s Power Macintosh used it from 1994.|w:PowerPC_600
strongarm|StrongARM|1996|cpu|DEC and ARM|-71.4,42.43|3|arm2|arm|4||The fastest chip for portable devices in its year, from the makers of the giant VAX.|w:StrongARM
voodoo|3dfx Voodoo Graphics|1996|gpu|3dfx|-121.89,37.34|6||||1000000|It did only 3D. You still needed another card to see your desktop.|w:3dfx
g3|PowerPC 750 (G3)|1997|cpu|IBM and Motorola|-97.74,30.27|0|ppc601|ppc|3|6350000|The chip in the coloured iMacs.|w:PowerPC_7xx
riva128|Nvidia RIVA 128|1997|gpu|Nvidia|-121.95,37.35|6|||||The chip that made Nvidia’s name, after a first try that sold badly.|w:RIVA_128
sh4|Hitachi SH-4|1998|cpu|Hitachi|139.76,35.68|4||sh4|1|3200000|Designed for Sega’s Dreamcast games console.|w:SuperH
athlon|AMD Athlon|1999|cpu|AMD|-122.04,37.37|1|pentium|x86|6|22000000|The first desktop processor to reach one gigahertz, and it was not from Intel.|w:Athlon
geforce|GeForce 256|1999|gpu|Nvidia|-121.95,37.35|6|riva128|||17000000|Sold as “the world’s first GPU”, by a definition Nvidia wrote itself. It took the geometry sums away from the main processor.|w:GeForce_256
itanium|Intel Itanium|2001|cpu|Intel and HP|-121.95,37.35|5||ia64|1||Meant to replace x86. It never sold well outside big servers, and x86 replaced it.|w:Itanium
rad750|RAD750|2001|cpu|BAE Systems|-77.48,38.75|0|g3|ppc|3|10400000|A G3 hardened against radiation. It drives rovers on Mars.|w:RAD750
godson|Godson-1|2002|cpu|Chinese Academy of Sciences|116.33,39.98|4|r2000|mips|32||The first of the Loongson processors, China’s own line. It spoke a version of MIPS.|w:Loongson
g5|PowerPC 970 (G5)|2002|cpu|IBM|-73.94,41.7|0|g3|ppc|5||The 64-bit chip in Apple’s Power Mac G5. Three years later Apple said that it was leaving for Intel.|w:PowerPC_970
r300|ATI R300|2002|gpu|ATI|-79.38,43.84|6||||107000000|A Canadian company’s chip, and the first for home computers to handle everything in Direct3D 9.|w:Radeon_R300_series
opteron|AMD Opteron|2003|cpu|AMD|-122.04,37.37|1|athlon|x86|10|105900000|The first x86 chip with 64 bits. It still wakes up behaving like an 8086.|w:Opteron
xenos|Xenos|2005|gpu|ATI|-79.38,43.84|6|r300|||232000000|The graphics chip of the Xbox 360. Its cores could switch between shapes and colours as needed, which later became normal.|w:Xenos_(graphics_chip)
cell|Cell|2006|cpu|Sony, Toshiba and IBM|139.74,35.63|0|g5|ppc|6|250000000|One ordinary PowerPC core with helpers around it, for the PlayStation 3. Fast, and hard to program.|w:Cell_(processor)
yonah|Intel Core Duo|2006|cpu|Intel|-121.95,37.35|1|pentium|x86|6|151000000|The chip in the first Intel Macs. It still had only 32 bits.|w:Yonah_(microprocessor)
g80|Nvidia G80|2006|gpu|Nvidia|-121.95,37.35|6|geforce|||681000000|Nvidia’s first design with one kind of core for every job, in the GeForce 8 cards.|w:Tesla_(microarchitecture)
nehalem|Intel Core i7|2008|cpu|Intel|-121.95,37.35|1|yonah|x86|11|731000000|The first Core i7, code name Nehalem, after a river in Oregon.|w:Nehalem_(microarchitecture)
a4|Apple A4|2010|cpu|Apple|-122.03,37.32|3|strongarm|arm|7||Apple’s first chip designed in-house, for the first iPad and the iPhone 4.|w:Apple_A4
gf110|Nvidia GTX 580|2010|gpu|Nvidia|-121.95,37.35|6|g80|||3000000000|A card for games. Two of them trained AlexNet in under a week in 2012, and AI research changed direction.|w:AlexNet
dwave1|D-Wave One|2011|quantum|D-Wave|-122.98,49.25|8||||128|The first quantum computer on sale. It can solve only one kind of puzzle, and experts argued about whether it was quantum enough.|w:D-Wave_Systems
bcm2835|Broadcom BCM2835|2012|cpu|Broadcom|-117.83,33.68|3|strongarm|arm|6||The chip of the first Raspberry Pi, a computer meant for teaching that people put into everything.|w:Raspberry_Pi
a7|Apple A7|2013|cpu|Apple|-122.03,37.32|3|a4|arm|8|1000000000|The first 64-bit chip in a phone.|w:Apple_A7
truenorth|IBM TrueNorth|2014|ai|IBM|-121.8,37.21|7||||5400000000|A million imitation nerve cells that use hardly any power. An experiment that was never sold widely.|w:Cognitive_computer
tpu1|Google TPU v1|2015|ai|Google|-122.08,37.42|7|||||It does one thing, multiplying large grids of small numbers. Google used it for over a year before telling anybody.|w:Tensor_Processing_Unit
elbrus|Elbrus-8S|2016|cpu|MCST|37.62,55.75|5||e2k|1||A Russian design with its own language, and a translator that lets it run software for x86.|w:Elbrus-8S
u54|SiFive U54-MC|2017|cpu|SiFive|-121.95,37.35|5||riscv|1||Reported as the first four-core 64-bit chip for RISC-V, a language that anybody may use without paying.|w:SiFive
zen|AMD Ryzen (Zen)|2017|cpu|AMD|-121.95,37.35|1|opteron|x86|12|4800000000|A completely new design, not a repair of the one before.|w:Zen_(first_generation)
gv100|Nvidia Volta|2017|gpu|Nvidia|-121.95,37.35|6|gf110|||21100000000|The first Nvidia chip with cores made only for AI.|w:Volta_(microarchitecture)
tpu2|Google TPU v2|2017|ai|Google|-122.08,37.42|7|tpu1||||The first could only use what a network had learnt. This one could do the learning too.|w:Tensor_Processing_Unit
loihi|Intel Loihi|2017|ai|Intel|-121.95,37.35|7|||||A chip that imitates nerve cells, lent to universities to see what it is good for.|w:Cognitive_computer
dwave2000|D-Wave 2000Q|2017|quantum|D-Wave|-122.98,49.25|8|dwave1|||2000|Many qubits, but of a kind that settles into an answer. They cannot be compared with those of Google or IBM.|w:List_of_quantum_processors
graviton|AWS Graviton|2018|cpu|Amazon|-122.33,47.61|3|a7|arm|9||Amazon rents out computers, and began to design processors of its own for them.|w:AWS_Graviton
tu102|Nvidia Turing|2018|gpu|Nvidia|-121.95,37.35|6|gv100|||18600000000|It could follow rays of light as a game was played, for real reflections and shadows.|w:GeForce_RTX_20_series
tpu3|Google TPU v3|2018|ai|Google|-122.08,37.42|7|tpu2||||The third in four years.|w:Tensor_Processing_Unit
gc2|Graphcore Colossus|2018|ai|Graphcore|-2.59,51.45|7||||23600000000|A British chip that keeps the whole AI model inside itself.|w:Graphcore
ascend|Huawei Ascend 910|2018|ai|Huawei|114.06,22.54|7|||||China’s answer to the big training chips, designed by Huawei’s HiSilicon.|w:HiSilicon
bristlecone|Google Bristlecone|2018|quantum|Google|-119.7,34.42|8||||72|More qubits than its famous successor.|w:List_of_quantum_processors
a64fx|Fujitsu A64FX|2019|cpu|Fujitsu|139.65,35.58|3|a7|arm|9|8786000000|It powers Fugaku in Japan, the fastest supercomputer in the world from 2020 to 2022.|w:Fujitsu_A64FX
edgetpu|Google Edge TPU|2019|ai|Google|-122.08,37.42|7|tpu1||||A tiny TPU for cameras and gadgets. It works with a small computer such as a Raspberry Pi.|w:Tensor_Processing_Unit
wse1|Cerebras WSE|2019|ai|Cerebras|-122.04,37.37|7||||1200000000000|Other makers cut a silicon wafer into many chips. This company left it whole.|w:Cerebras
ibmq|IBM Q System One|2019|quantum|IBM|-73.94,41.7|8||||20|The first quantum computer of its type made for business, in a sealed glass cube.|w:IBM_Q_System_One
sycamore|Google Sycamore|2019|quantum|Google|-119.7,34.42|8|bristlecone|||53|Google claimed the first evidence that a quantum computer could beat ordinary ones at a task. Others disputed the size of the gap.|w:Sycamore_processor
m1|Apple M1|2020|cpu|Apple|-122.03,37.32|3|a7|arm|9|16000000000|A distant descendant of Acorn’s chip, with processor and graphics on one piece of silicon.|w:Apple_M1
ga100|Nvidia A100|2020|gpu|Nvidia|-121.95,37.35|6|gv100|||54200000000|More than twice the transistors of Volta, three years later.|w:Ampere_(microarchitecture)
navi21|AMD Navi 21|2020|gpu|AMD|-121.95,37.35|6|r300|||26800000000|AMD bought ATI, and this is where that family had got to by 2020.|w:Transistor_count
advantage|D-Wave Advantage|2020|quantum|D-Wave|-122.98,49.25|8|dwave2000|||5000|The most qubits here, though of the kind that solves only one type of puzzle.|w:List_of_quantum_processors
jiuzhang|Jiuzhang|2020|quantum|USTC|117.26,31.84|8|||||Made of light, not metal: up to 76 photons at a time. It is named after a Chinese mathematics book about two thousand years old.|w:Jiuzhang_(quantum_computer)
telum|IBM Telum|2021|cpu|IBM|-73.94,41.7|0|s360|z|1|45000000000|The great-grandchild of System/360. It can check a payment for fraud with AI while the payment is happening. The size is for a pair of chips.|w:IBM_Telum
tpu4|Google TPU v4|2021|ai|Google|-122.08,37.42|7|tpu3||||It came three years after the one before.|w:Tensor_Processing_Unit
wse2|Cerebras WSE-2|2021|ai|Cerebras|-122.04,37.37|7|wse1|||2600000000000|850,000 cores on one piece of silicon.|w:Cerebras
eagle|IBM Eagle|2021|quantum|IBM|-73.94,41.7|8|ibmq|||127|IBM’s first with more than a hundred qubits.|w:IBM_Eagle
zuchongzhi|Zuchongzhi 2.1|2021|quantum|USTC|117.26,31.84|8||||66|Named after a Chinese mathematician of the fifth century who worked out pi.|w:List_of_quantum_processors
h100|Nvidia H100|2022|gpu|Nvidia|-121.95,37.35|6|ga100|||80000000000|Named after Grace Hopper, a pioneer of programming languages, and made for data centres.|w:Hopper_(microarchitecture)
arc|Intel Arc|2022|gpu|Intel|-121.95,37.35|6|||||A maker of processors launched its own line of separate graphics cards.|w:Intel_Arc
mtt|Moore Threads S80|2022|gpu|Moore Threads|116.4,39.9|6|||||A gaming card from a Beijing company founded by the former head of Nvidia in China.|w:Moore_Threads
osprey|IBM Osprey|2022|quantum|IBM|-73.94,41.7|8|eagle|||433|It has to be kept at about a fiftieth of a degree above absolute zero.|w:IBM_Osprey
aquila|QuEra Aquila|2022|quantum|QuEra|-71.06,42.36|8||||256|Its qubits are single atoms held in place by light. Anybody can rent time on it.|w:QuEra
borealis|Xanadu Borealis|2022|quantum|Xanadu|-79.38,43.65|8||||216|A Canadian quantum computer that works with light.|w:List_of_quantum_processors
mi300|AMD Instinct MI300A|2023|gpu|AMD|-121.95,37.35|6|navi21|||146000000000|Processor cores and graphics cores in one package, so this one can be its own host. Here it counts as a graphics chip.|w:AMD_Instinct
tpu5|Google TPU v5p|2023|ai|Google|-122.08,37.42|7|tpu4||||From here on each generation came in more than one kind.|w:Tensor_Processing_Unit
h2|Quantinuum H2|2023|quantum|Quantinuum|-105.09,39.91|8||||56|Charged atoms that shuttle around a track. It began with 32 and grew to 56 in 2024. Few qubits, but good ones.|w:Quantinuum
condor|IBM Condor|2023|quantum|IBM|-73.94,41.7|8|osprey|||1121|Over a thousand qubits, and not as good as a smaller chip shown on the same day.|w:IBM_Condor
heron|IBM Heron|2023|quantum|IBM|-73.94,41.7|8|eagle|||133|The smaller chip. Fewer errors turned out to matter more than more qubits.|w:IBM_Heron
atomc|Atom Computing|2023|quantum|Atom Computing|-122.27,37.87|8||||1180|A grid of 1,225 places for single atoms, of which 1,180 were filled.|w:List_of_quantum_processors
m4|Apple M4|2024|cpu|Apple|-122.03,37.32|3|m1|arm|9|28000000000|It appeared first in an iPad, not in a Mac.|w:Apple_M4
blackwell|Nvidia Blackwell|2024|gpu|Nvidia|-121.95,37.35|6|h100|||208000000000|Named after the mathematician David Blackwell. The size counts the parts of one package together.|w:Blackwell_(microarchitecture)
wse3|Cerebras WSE-3|2024|ai|Cerebras|-122.04,37.37|7|wse2|||4000000000000|Four trillion transistors. The first microprocessor had 2,250.|w:Cerebras
trillium|Google Trillium|2024|ai|Google|-122.08,37.42|7|tpu5||||The sixth TPU, and the first to have a name.|w:Tensor_Processing_Unit
willow|Google Willow|2024|quantum|Google|-119.7,34.42|8|sycamore|||105|Google claims that it did in five minutes what would take a supercomputer ten septillion years. The task has no practical use yet.|w:Willow_processor
zuchongzhi3|Zuchongzhi 3.0|2024|quantum|USTC|117.26,31.84|8|zuchongzhi|||105|Shown in the same month as Willow, with the same number of qubits.|w:List_of_quantum_processors
ironwood|Google Ironwood|2025|ai|Google|-122.08,37.42|7|trillium||||The seventh TPU. Up to 9,216 of them work as one machine.|w:Tensor_Processing_Unit
majorana|Microsoft Majorana 1|2025|quantum|Microsoft|-122.12,47.67|8||||8|A bet on a different kind of qubit. It has met with a good deal of doubt.|w:Majorana_1
helios|Quantinuum Helios|2025|quantum|Quantinuum|-105.09,39.91|8|h2|||98|Charged atoms wait in a ring, and are sent out along two legs to work.|w:List_of_quantum_processors
rubin|Nvidia Rubin|2026|gpu|Nvidia|-121.95,37.35|6|blackwell||||In full production from May 2026, and working in data centres by September.|w:Rubin_(microarchitecture)
tpu8|Google TPU 8t|2026|ai|Google|-122.08,37.42|7|ironwood||||The first generation split in two: this one for learning and the 8i for answering. Both have Google’s own ARM processors as hosts.|w:Tensor_Processing_Unit
`;
const SYS=`
ctss|CTSS|1961|MIT|-71.09,42.36|1||The first system to let many people use one computer at once.|w:Compatible_Time-Sharing_System
os360|OS/360|1966|IBM|-73.94,41.7|0||The system for IBM’s new family of machines, announced with them in 1964.|w:OS/360_and_successors
multics|Multics|1969|MIT, GE and Bell Labs|-71.09,42.36|1|ctss|Large, clever and influential. Bell Labs lost patience with it, and some of the people who left wrote Unix.|w:Multics
unix|Unix|1969|Bell Labs|-74.4,40.68|0|multics|Ken Thompson began it on a little-used machine, after writing a space game for it.|w:Unix
cpm|CP/M|1974|Digital Research|-121.92,36.62|1||Gary Kildall wrote it for a development machine with a floppy disk drive. By 1982 it had been licensed for more than 450 types of computer.|w:CP/M
tops20|TOPS-20|1976|DEC|-71.4,42.43|1||Began as TENEX, written by a company called BBN.|w:TOPS-20
appledos|Apple DOS|1978|Apple|-122.03,37.32|0||The first disk system for any Apple computer, a year after the computer itself.|w:Apple_DOS
vms|OpenVMS|1978|DEC|-71.4,42.43|1||Announced with the VAX, and moved to three more families of chip since.|w:OpenVMS
xenix|Xenix|1980|Microsoft|-122.2,47.61|0|unix|Microsoft’s own Unix, sold before MS-DOS existed.|w:Xenix
msdos|MS-DOS|1981|Microsoft|-122.2,47.61|1|cpm|Grew from a system written in about six weeks, closely modelled on CP/M. IBM sold it as PC DOS.|w:MS-DOS
qnx|QNX|1982|Quantum Software Systems|-75.7,45.42|0|unix|A Canadian system for things that must react in time, such as cars and medical devices.|w:QNX
macos9|Classic Mac OS|1984|Apple|-122.03,37.32|0||Windows, icons and a mouse on the first Macintosh.|w:Classic_Mac_OS
itron|ITRON|1984|Ken Sakamura and others|139.76,35.71|1||A Japanese plan for the hidden computers in phones, faxes and machines. In 2003 it was one of the most used systems in the world.|w:TRON_project
win|Windows 1 to 3|1985|Microsoft|-122.12,47.67|1|msdos|At first a layer on top of MS-DOS more than a system of its own.|w:Windows_1.0
amiga|AmigaOS|1985|Commodore|-75.55,40.01|0||Came with the Amiga 1000. New versions still appear.|w:AmigaOS
minix|MINIX|1987|Andrew Tanenbaum|4.9,52.37|0|unix|A small Unix-like system for teaching. One student who used it, Linus Torvalds, went on to write his own.|w:Minix
os2|OS/2|1987|IBM and Microsoft|-80.1,26.37|1|msdos|Meant to replace DOS, until its two parents fell out.|w:OS/2
riscos|RISC OS|1987|Acorn|0.12,52.2|0||Came with the Acorn Archimedes, and was called Arthur at first.|w:RISC_OS
vxworks|VxWorks|1987|Wind River|-122.27,37.78|1||The system inside rovers on Mars, and many machines nobody thinks of as computers.|w:VxWorks
nextstep|NeXTSTEP|1989|NeXT|-122.23,37.5|0|unix|Made by the company Steve Jobs founded between his two spells at Apple. It became macOS.|w:NeXTSTEP
linux|Linux|1991|Linus Torvalds and many others|24.94,60.17|1|minix|“Just a hobby, won’t be big”, its author wrote. He also said that it was not portable.|w:History_of_Linux
plan9|Plan 9|1992|Bell Labs|-74.4,40.68|0|unix|The people behind Unix started again, and got further. Hardly anybody followed, but it gave the world UTF-8, the way most text is stored.|w:Plan_9_from_Bell_Labs
solaris|Solaris|1992|Sun Microsystems|-122.08,37.39|0|unix|The Unix of the early internet’s servers.|w:Oracle_Solaris
nt|Windows NT|1993|Microsoft|-122.12,47.67|1||Planned from the start to move between kinds of chip. Today’s Windows descends from it.|w:Windows_NT
freebsd|FreeBSD|1993|The FreeBSD Project|-122.27,37.87|0|unix|Grown from the Unix of the university in Berkeley, and still run by volunteers.|w:FreeBSD
netbsd|NetBSD|1993|The NetBSD Foundation|-74,40.71|0|unix|Its aim is to run on nearly everything, from a VAX to a Dreamcast.|w:NetBSD
win95|Windows 95|1995|Microsoft|-122.12,47.67|1|win|The Start button, and still a good deal of MS-DOS underneath.|w:Windows_95
beos|BeOS|1995|Be|-122.19,37.45|0||Built for sound and video from the start. Admired, and hardly bought.|w:BeOS
palm|Palm OS|1996|Palm|-122.03,37.37|0||The system of the pocket organiser, with a stylus.|w:Palm_OS
symbian|Symbian|1997|Psion, then Symbian|-0.13,51.51|1||It grew from the system of Psion’s pocket computers, and was used mostly by Nokia.|w:Symbian
zos|z/OS|2001|IBM|-73.94,41.7|0|os360|The system of today’s mainframes, with much in it that goes back to the 1960s.|w:Z/OS
macosx|macOS|2001|Apple|-122.03,37.32|0|nextstep|Built on the NeXT system, and moved from one family of chips to another twice.|w:MacOS
ios|iOS|2007|Apple|-122.03,37.32|0|macosx|The system of the iPhone. Those of the iPad, the watch and the television box grew from it.|w:IOS
android|Android|2008|Google|-122.08,37.42|1|linux|The most used operating system in the world, with Linux at its heart.|w:Android_(operating_system)
chromeos|ChromeOS|2011|Google|-122.08,37.42|1|linux|A laptop system that is mostly a web browser.|w:ChromeOS
harmony|HarmonyOS|2019|Huawei|114.06,22.54|1||At first it was built on Android’s code. The version launched in 2024 left Android and Linux behind.|w:HarmonyOS
fuchsia|Fuchsia|2021|Google|-122.08,37.42|0||Not built on Linux, unlike Google’s others. Its first product was a small kitchen screen that was already in people’s homes.|w:Fuchsia_(operating_system)
`;
const RUNS=`
ctss|ibm7090|made|1962||Shown first on an IBM 709 in 1961. A specially changed 7090 replaced that in 1962, and a 7094 after it.|w:Compatible_Time-Sharing_System
os360|s360|made|1966||Written for this family.|w:OS/360_and_successors
os360|telum|else|||Not itself, but its descendant z/OS does.|w:Z/OS
multics|ge645|made|1969||Developed on this machine, which was built for it.|w:Multics
unix|pdp7|made|1969|x|Where it was written, in the machine’s own language.|w:Unix
unix|pdp11|port|1970||Moved to this machine in 1970, and rewritten in C in 1973.|w:Unix
unix|vax|port|1978||The first version for it was called UNIX/32V.|w:History_of_Unix
tops20|pdp10|made|1976||Made for the later machines of this family.|w:TOPS-20
cpm|i8080|made|1974||The chip it was first written for.|w:CP/M
cpm|z80|old|||The Z80 understands everything the 8080 does.|w:Zilog_Z80
cpm|m6502|no|||An Apple II could run CP/M only with a plug-in card that carried a second processor, a Zilog Z80. The 6502 itself could not.|w:Z-80_SoftCard
cpm|i8086|port|1981||A separate version, CP/M-86.|w:CP/M-86
cpm|m68000|port|1982||A separate version, CP/M-68K.|w:CP/M
appledos|m6502|made|1978||Made for the Apple II, which had this chip.|w:Apple_DOS
vms|vax|made|1978|x|The two were designed together. New versions no longer support it.|w:OpenVMS
vms|alpha|port|1992|x|DEC worked on the move for three years.|w:OpenVMS
vms|itanium|port|2003||First started on this family on 31 January 2003.|w:OpenVMS
xenix|pdp11|port|1980||Microsoft said that the first version stayed very close to the Unix of this machine.|w:Xenix
xenix|i8086|port|1982||The first was for a computer by Altos, not for the IBM PC.|w:Xenix
msdos|i8080|no|||It borrowed its ideas from CP/M on the 8080, but was written for the 8086.|w:MS-DOS
msdos|i8086|made|1981||Its forerunner, 86-DOS, was named after this chip.|w:MS-DOS
msdos|elbrus|trans|||The chip’s translator for x86 can start it.|w:Elbrus_2000
qnx|i8086|made|1982|x|The first version was for the 8088, the 8086 with a narrower connection to memory.|w:QNX
qnx|elbrus|trans|||The chip’s translator for x86 can start it.|w:Elbrus_2000
win|i8086|made|1985|1992|The first versions asked for an 8088, a close relative. Windows 3.1 dropped both.|w:Windows_3.1
macos9|m68000|made|1984|1997|System 7.5.5 was the last for this chip. Mac OS 7.6 dropped it in 1997.|w:System_7
macos9|m68030|port||1997|Mac OS 7.6 still ran on it. Mac OS 8 asked for a 68040.|w:Classic_Mac_OS
macos9|ppc601|port|1994||System 7.1.2 was the first for PowerPC, in time for the first Power Macintosh.|w:Classic_Mac_OS
macos9|g3|port|1997||Support for this chip came with Mac OS 8.|w:Classic_Mac_OS
macos9|rad750|else|||The same family as the G3, but no Macintosh was ever built around this one.|w:RAD750
macos9|cell|else|||It ran only on Apple’s computers, and ended before this chip existed.|w:Classic_Mac_OS
macos9|g5|else|||Its last version came out in 2001, before this chip.|w:Classic_Mac_OS
amiga|m68000|made|1985||The first Amiga had this chip.|w:AmigaOS
minix|i8086|made|1987|x|Written so that students could run it on cheap computers with this chip.|w:Minix
minix|m68000|port|1991|x|Versions for the Atari ST, the Amiga and the Macintosh.|w:Minix
os2|i286|made|1987|1992|Designed for this chip, which held it back. Version 2.0 needed a 386.|w:OS/2
os2|i8086|no|||It needs memory protection, which began with the 286.|w:OS/2
riscos|arm2|made|1987|x|The Archimedes had this chip, and the system was made for it.|w:RISC_OS
riscos|strongarm|port||x|Offered as an upgrade for Acorn’s Risc PC. Some older programs had to be patched.|w:RISC_OS
riscos|bcm2835|port|2012||One of the first systems ready for the Raspberry Pi.|w:Raspberry_Pi
vxworks|rad750|port|||The pair that drives the rovers Curiosity and Perseverance.|w:Perseverance_(rover)
nextstep|m68030|made|1989||The NeXT Computer had this chip.|w:NeXT_Computer
linux|i8086|cut|||Not Linux itself. A relative called ELKS is a cut-down version for 16-bit chips. Full Linux began with the 386.|w:Embeddable_Linux_Kernel_Subset
linux|i286|cut|||Not Linux itself. ELKS, a cut-down relative, is for early x86 chips. Full Linux began with the 386.|w:Embeddable_Linux_Kernel_Subset
linux|m68000|cut|1998||Without protection between programs, because the chip has no hardware for it. That version, μClinux, began on a relative of this chip used in the PalmPilot.|w:%CE%9CClinux
linux|i386|made|1991|2012|Written on a 386, for the 386. In December 2012 it became too much trouble to keep, and support was removed.|w:Linux_kernel
linux|i486|port|1991|2025|Listed as dropped in version 6.15.|w:List_of_Linux-supported_computer_architectures
linux|arm2|port||2007|A branch for Acorn’s Archimedes computers. It was in the main source in 2005, and version 2.6.22 of 2007 is the last listed as supporting the original machines.|k:v2.6.12/arch/arm26/Kconfig
linux|m68030|port|1999||The 68000 family joined the main source with version 2.2.|w:Linux_kernel
linux|itanium|port|2001|2024|The code came from a group of companies in 2000. It was dropped in version 6.7.|w:Itanium
linux|opteron|port|2003||Ready before the chip was: the 64-bit version ran in 2001.|w:X86-64
linux|godson|port|||The Godson processors were designed mainly around Linux.|w:Loongson
linux|cell|port|||IBM offered a Linux kit for programming it.|w:Cell_(processor)
linux|sh4|port|||People have put it on the Dreamcast.|w:List_of_Linux-supported_computer_architectures
linux|sparc|port||2012|Support for Sun’s early SPARC computers was dropped in version 3.5.|w:List_of_Linux-supported_computer_architectures
linux|elbrus|port|||It runs directly on this chip, without translation.|w:Elbrus_2000
linux|u54|port|2017||The first four-core chip of its family that could run it.|w:SiFive
linux|telum|port|||IBM sells mainframes for Linux alone.|w:List_of_Linux-supported_computer_architectures
linux|bcm2835|port|2012||The usual system of the Raspberry Pi.|w:Raspberry_Pi
linux|m1|port|2021||Worked out by volunteers of the Asahi Linux project.|w:Apple_M1
linux|m4|maybe|||Apple’s chips are supported one generation at a time, by volunteers. We found no source for how far this one has got.|w:Asahi_Linux
nt|i286|no|||Too small. The first version needed at least a 386.|w:Windows_NT_3.1
nt|i8086|no|||Too small. The first version needed at least a 386.|w:Windows_NT_3.1
nt|i386|port|1993|1996|The first version ran on a 25 MHz 386. Windows NT 4.0 asked for a 486 in 1996.|w:Windows_NT
nt|i486|port|1993|x|Windows NT 4.0 was the last that asked for no more than this.|w:Windows_NT
nt|r2000|no|||There was a version for MIPS, but it needed the newer R4000.|w:Windows_NT_3.1
nt|alpha|port|1993|x|It arrived two months after the others, and ended with Windows NT 4.0.|w:Windows_NT_3.1
nt|ppc601|port|1995|x|Windows NT 3.51 ran on a few PowerPC computers that were not Macs. Windows 2000 dropped them.|w:Windows_NT
nt|itanium|port|2001|x|Windows Server 2008 R2 was the last for it.|w:Itanium
nt|opteron|port|||In 32 bits at first. The 64-bit editions came in 2005.|w:X86-64
nt|m1|vm|||Windows for ARM runs on it only inside a virtual machine, as a guest of macOS.|w:Mac_transition_to_Apple_silicon
nt|elbrus|trans|||The chip’s translator for x86 can start Windows 2000, XP and 7.|w:Elbrus_2000
netbsd|m68000|no|||NetBSD needs hardware to manage memory, and this chip has none.|w:NetBSD
netbsd|sh4|port|||It runs on the Dreamcast.|w:NetBSD
netbsd|vax|port|||One of the few systems that still look after this machine.|w:NetBSD
netbsd|itanium|else|||Somebody began, but there is no formal release.|w:Itanium
win95|i386|made|1995|x|The least it asked for, and slow with it.|w:Windows_95
win95|elbrus|trans|||The chip’s translator for x86 can start it.|w:Elbrus_2000
solaris|itanium|no|||A version was planned, and cancelled before it was sold.|w:Itanium
palm|m68000|sib|1996|2002|It ran on Motorola’s DragonBall, a small relative of this chip, until version 5.|w:Palm_OS
beos|ppc601|else|||The first BeOS was for PowerPC, but we found no source for this exact chip.|w:BeOS
zos|telum|made|||Mainframes with this chip run it.|w:Z/OS
zos|s360|no|||It needs a mainframe made since about 2000. The other way round works better: many old programs still run.|w:Z/OS
macosx|ppc601|no|||Too old. It asked for at least a G3.|w:MacOS
macosx|g3|port|2001|2007|Mac OS X 10.4 was the last for it.|w:MacOS
macosx|rad750|else|||The same family as the G3, but no Mac was ever built around this one.|w:RAD750
macosx|g5|port||2009|Mac OS X 10.5 was the last for PowerPC.|w:MacOS
macosx|i386|no|||Same family, but far too old. Versions for x86 began with Mac OS X 10.4.4, for Apple’s own Intel computers.|w:MacOS
macosx|yonah|port|2006|2011|The first Intel Macs had this chip. Mac OS X 10.6 was the last for 32 bits.|w:Mac_transition_to_Intel_processors
macosx|m1|port|2020||macOS Big Sur was the first version for Apple’s own chips.|w:MacOS_Big_Sur
macosx|m4|port|2024||It came to Macs a few months after the iPad.|w:Apple_M4
macosx|a7|else|||The same family as the chips in today’s Macs, but Apple gave this one only to phones and tablets.|w:Apple_A7
ios|a4|port|2010|2014|iOS 7 was the last for it.|w:Apple_A4
ios|a7|port|2013|2019|iOS 12 was the last for it. Small repairs still came out in 2026.|w:Apple_A7
ios|m1|sib|||iPadOS, which split from iOS in 2019, does.|w:Apple_M1
ios|m4|sib|||iPadOS, which split from iOS in 2019, does.|w:Apple_M4
android|bcm2835|maybe|||Not from Google, but there are systems based on Android for the Raspberry Pi.|w:Raspberry_Pi
`;
const FAM=`
cpm|x86|2|99|maybe|||CP/M-86 should. The chip can still work as an 8086, but the computer around it may not suit.|w:X86-64
xenix|x86|2|6|fam||x|There were versions for PCs from the 8086 on. It ended in 1991.|w:Xenix
xenix|x86|10|99|maybe|||It was for PCs, and 64-bit chips still understand them. It ended in 1991, so nobody promised anything.|w:Xenix
xenix|m68k|0|30|fam||x|The 68000 family is listed among its platforms.|w:Xenix
msdos|x86|2|99|old|||The chip can still work as an 8086. The computer around it has to help.|w:X86-64
qnx|x86|2|6|fam||x|Older versions ran on 32-bit and earlier x86. Today’s need 64 bits.|w:QNX
qnx|x86|10|99|fam|||One of the families it supports today.|w:QNX
qnx|arm|4|99|maybe|||It supports ARM chips, in products built for the purpose. That does not mean this one.|w:QNX
qnx|ppc|1|6|maybe||x|Older versions had PowerPC among their platforms.|w:QNX
qnx|mips|1|99|maybe||x|Older versions had MIPS among their platforms.|w:QNX
qnx|sh4|1|1|port||x|Older versions were made for this chip.|w:QNX
win|x86|2|6|fam||x|Windows 3.1 needed a 286 or better, and for everything it could do, a 386.|w:Windows_3.1
win|x86|10|99|maybe|||It sits on top of MS-DOS, which these chips can still start. Drivers are another matter.|w:Windows_3.1
amiga|m68k|1|30|fam|||Versions 1 to 3 are for this family.|w:AmigaOS
amiga|ppc|1|5|maybe|2006||Version 4 is for PowerPC, but only on certain Amiga boards.|w:AmigaOS
minix|x86|2|2|fam|1987|x|The first versions were for the PC and the PC/AT, which had this chip.|w:Minix
minix|x86|3|6|fam|1991||The 386 family is its main home.|w:Minix
minix|x86|10|99|maybe|||As a 32-bit system.|w:Minix
minix|sparc|7|7|maybe|1991|x|Version 1.5 ran on Sun’s SPARCstation, which was a little newer than this chip.|w:Minix
minix|m68k|30|30|maybe|1991|x|Version 1.5 was for the 68000, whose programs this chip understands.|w:Minix
minix|arm|2|99|else|||There are ARM versions, but we found none for this chip.|w:Minix
os2|x86|3|6|fam|1992|x|Version 2.0 of 1992 was the first in 32 bits. The last came out in 2001.|w:OS/2
os2|x86|10|99|maybe|||It ended in 2001, but these chips can still work in 32 bits.|w:OS/2
os2|ppc|1|1|maybe|1995|x|There was a PowerPC edition. We found no source for this exact chip.|w:OS/2
riscos|arm|7|7|else|||It supports some chips of this generation, but Apple’s devices are closed to it.|w:RISC_OS
riscos|arm|8|99|no|||RISC OS is 32-bit, and even the Raspberry Pi 5 is beyond it.|w:RISC_OS
vxworks|x86|3|99|fam|||One of the families it supports.|w:VxWorks
vxworks|ppc|1|6|fam|||One of the families it supports.|w:VxWorks
vxworks|arm|4|99|maybe|||It supports ARM chips, in products built for the purpose. That does not mean this one.|w:VxWorks
vxworks|mips|1|99|fam|||One of the families it supports.|w:VxWorks
vxworks|sh4|1|1|port|||One of the chips it supports by name.|w:VxWorks
vxworks|sparc|7|7|maybe|||It has been moved to SPARC. We found no source for this exact chip.|w:VxWorks
vxworks|riscv|1|1|maybe|||It supports RISC-V. We found no source for this exact chip.|w:VxWorks
nextstep|m68k|0|0|no|||It was made for the 68030 and 68040. The first 68000 cannot manage memory for it.|w:NeXTSTEP
nextstep|x86|4|6|fam||x|It was sold for PCs in its later years.|w:NeXTSTEP
nextstep|x86|3|3|maybe||x|It was sold for 32-bit PCs. We found no source for the smallest chip.|w:NeXTSTEP
nextstep|sparc|7|7|maybe|1995|x|There was a version for SPARC in 1995. We found no source for a chip as old as this.|w:NeXTSTEP
linux|x86|5|99|fam|||The family it began with.|w:Linux_kernel
linux|ppc|1|6|fam|1999||PowerPC joined the main source with version 2.2. Most older Macs are listed.|w:List_of_Linux-supported_computer_architectures
linux|mips|1|99|maybe|||MIPS is supported. We found no source for a chip as old as this.|w:List_of_Linux-supported_computer_architectures
linux|alpha|1|1|port|||The first chip besides x86 in the main source. So much for “not portable”.|w:Linux_kernel
linux|arm|4|4|port|||StrongARM is on the list of supported chips.|w:List_of_Linux-supported_computer_architectures
linux|arm|7|8|maybe|||Apple’s A chips are on the list, but the devices are locked, so it takes special tricks.|w:List_of_Linux-supported_computer_architectures
linux|arm|9|9|fam|||Servers with ARM chips normally run Linux.|w:List_of_Linux-supported_computer_architectures
plan9|x86|3|6|fam|||One of the families it was made for.|w:Plan_9_from_Bell_Labs
plan9|x86|10|99|fam|||One of the families it was made for.|w:Plan_9_from_Bell_Labs
plan9|m68k|30|30|maybe||x|Early versions were for the 68020, whose programs this chip understands.|w:Plan_9_from_Bell_Labs
plan9|mips|1|99|maybe|||It has a version for MIPS. We found no source for this exact chip.|w:Plan_9_from_Bell_Labs
plan9|sparc|7|7|maybe||x|Early versions had SPARC among their platforms.|w:Plan_9_from_Bell_Labs
plan9|alpha|1|1|port||x|Among its older platforms.|w:Plan_9_from_Bell_Labs
plan9|ppc|1|6|maybe||x|Among its older platforms. We found no source for this exact chip.|w:Plan_9_from_Bell_Labs
plan9|arm|4|9|maybe|||It has a version for ARM. We found no source for this exact chip.|w:Plan_9_from_Bell_Labs
plan9|riscv|1|1|maybe|||It has a version for RISC-V. We found no source for this exact chip.|w:Plan_9_from_Bell_Labs
solaris|sparc|7|7|maybe|1992|x|Made for SPARC, but by then Sun had newer ones. We found no source for a chip as old as this.|w:Oracle_Solaris
solaris|x86|3|3|maybe|1993|x|The version for x86 arrived in 1993. We found no source for the smallest chip.|w:Oracle_Solaris
solaris|x86|4|6|fam|1993|x|The version for x86 arrived in 1993. Today’s needs 64 bits.|w:Oracle_Solaris
solaris|x86|10|99|fam|2005||In 64 bits since Solaris 10.|w:Oracle_Solaris
solaris|ppc|1|1|maybe||x|One older version was for PowerPC. We found no source for this exact chip.|w:Oracle_Solaris
nt|x86|5|6|fam|1993|x|Windows 11 dropped 32-bit chips, and Windows 10 was the last for them.|w:Windows_11
nt|x86|11|12|fam|||In 64 bits. Windows 11 officially asks for a newer chip than this one.|w:Windows_11
nt|arm|2|7|else|||There have been Windows versions for ARM, but we found none for this chip.|w:Windows_NT
nt|arm|8|99|else|||Windows 10 and 11 have a version for 64-bit ARM, first for chips by Qualcomm. We found none for this one.|w:Windows_NT
nt|ppc|3|6|else|||The version for PowerPC was short-lived and not for this chip, as far as we found.|w:Windows_NT
freebsd|x86|3|6|fam|1993|x|It began as a system for 32-bit x86, which is now being given up.|w:FreeBSD
freebsd|x86|10|99|fam|2003||Its main family today.|w:X86-64
freebsd|arm|6|6|fam|||32-bit ARM chips are supported as a second rank.|w:FreeBSD
freebsd|arm|9|9|maybe|||64-bit ARM is a main family, but that does not cover every computer. We found no source for this chip.|w:FreeBSD
freebsd|riscv|1|1|fam|||64-bit RISC-V is supported.|w:FreeBSD
freebsd|ppc|5|5|fam|||64-bit PowerPC is supported.|w:FreeBSD
freebsd|ppc|1|3|maybe||x|32-bit PowerPC was supported as a second rank. We found no source for this exact chip.|w:FreeBSD
freebsd|alpha|1|1|port||x|Up to version 6.|w:DEC_Alpha
freebsd|ia64|1|1|port||2018|Unsupported since 31 October 2018.|w:Itanium
freebsd|mips|1|99|maybe||x|MIPS was supported once. We found no source for this exact chip.|w:FreeBSD
netbsd|x86|3|3|maybe||x|It began on 32-bit x86. We found no source for the smallest chip today.|w:NetBSD
netbsd|x86|4|6|fam|||One of its sixteen families.|w:NetBSD
netbsd|x86|10|99|fam|||One of its sixteen families.|w:NetBSD
netbsd|m68k|30|30|port|||It keeps old Amigas and their relatives running.|w:NetBSD
netbsd|alpha|1|1|port|||One of its sixteen families.|w:DEC_Alpha
netbsd|sparc|7|7|fam|||One of its sixteen families.|w:NetBSD
netbsd|mips|1|99|fam|||One of its sixteen families.|w:NetBSD
netbsd|ppc|1|5|fam|||One of its sixteen families.|w:NetBSD
netbsd|arm|4|6|fam|||One of its sixteen families. It runs on Raspberry Pis.|w:NetBSD
netbsd|arm|9|9|maybe|||It has a version for 64-bit ARM. We found no source for this exact chip.|w:NetBSD
netbsd|riscv|1|1|maybe|||It has a version for RISC-V. We found no source for this exact chip.|w:NetBSD
win95|x86|4|6|fam||x|It needed a 386 or better.|w:Windows_95
win95|x86|1|2|no|||It needed at least a 386.|w:Windows_95
win95|x86|10|99|maybe|||These chips can still work in 32 bits, but nobody made it for them.|w:Windows_95
beos|x86|5|6|maybe|1998|x|The version for Intel PCs arrived in 1998. Which of them worked depended on their parts.|w:BeOS
beos|ppc|3|6|else|||The first BeOS was for PowerPC, but we found no source for this chip.|w:BeOS
palm|arm|4|4|maybe|2002|x|From version 5 it ran on ARM chips. We found no source for this exact one.|w:Palm_OS
symbian|arm|4|4|maybe|1997|x|It ran mostly on ARM chips. We found no source for this exact one.|w:Symbian
symbian|x86|6|12|else|||There was a version for x86, used in one phone by Fujitsu that could also start Windows 7.|w:Symbian
vms|x86|10|12|maybe|2020||There is a version for 64-bit x86 since 2020, for chosen servers and virtual machines.|w:OpenVMS
macosx|x86|10|10|no|||The language is right, but Apple allowed macOS only on its own computers, and the ones with x86 used Intel chips. People have forced it on to others.|w:MacOS
macosx|x86|12|12|no|||The language is right, but Apple allowed macOS only on its own computers, and the ones with x86 used Intel chips. People have forced it on to others.|w:MacOS
macosx|x86|11|11|maybe||x|Only inside Apple’s own computers. The last macOS for Intel chips is version 26.|w:MacOS_Tahoe
macosx|x86|4|6|no|||Versions for x86 began in 2006, for Apple’s own Intel computers.|w:MacOS
macosx|arm|9|9|no|||The language is right, but Apple allows macOS only on its own computers.|w:MacOS
macosx|ppc|6|6|no|||The family is right, but Apple allowed macOS only on its own computers.|w:MacOS
ios|arm|2|9|no|||Apple offers iOS only on its own devices.|w:IOS
android|arm|7|8|else|||The language is right, but Apple’s devices are closed to it.|w:Android_(operating_system)
android|arm|9|9|maybe|||64-bit ARM is its main family, but it is made for phones and tablets, not for this.|w:Android_(operating_system)
android|x86|6|6|maybe||x|Through Android-x86, a project by volunteers.|w:Android_(operating_system)
android|x86|10|12|maybe|||It has a version for 64-bit x86. On an ordinary PC it takes help from volunteers.|w:Android_(operating_system)
android|riscv|1|1|maybe|2021|x|An unofficial experiment appeared in 2021. Google supported the family for a time, and stopped.|w:Android_(operating_system)
chromeos|x86|10|12|maybe|2020||It comes on Chromebooks. Since 2020 there has been a version to install on other computers.|w:ChromeOS
chromeos|x86|6|6|else|||32-bit x86 is on its list, but we found no source for this chip.|w:ChromeOS
chromeos|arm|6|9|else|||Some Chromebooks have ARM chips. This is not one of them.|w:ChromeOS
harmony|arm|8|9|no|||The language is right, but Huawei offers it only on its own devices.|w:HarmonyOS
fuchsia|arm|8|9|maybe|2021||Its code supports 64-bit ARM, but the only product we found is Google’s Nest Hub.|w:Fuchsia_(operating_system)
fuchsia|x86|10|12|maybe|2021||Its code supports 64-bit x86, but the only product we found is Google’s Nest Hub.|w:Fuchsia_(operating_system)
`;
/* The question this topic exists for: does system s run on chip c? Used by the page and by tools/export.js, so that both give the same answer.
   v: 1 yes, .5 partly, 0 no, null not found. past: it used to. l: a short label. w: why. src: where that comes from */
const READ=t=>t.trim().split('\n').map(l=>l.split('|')),PAIR={},RULE={};READ(RUNS).forEach(r=>PAIR[r[0]+' '+r[1]]=r.slice(2));READ(FAM).forEach(r=>(RULE[r[0]+' '+r[1]]=RULE[r[0]+' '+r[1]]||[]).push(r));
function willRun(s,c,today=9999){
 if(c.k!='cpu')return{v:0,l:'Needs a computer around it',w:c.k=='quantum'?'A quantum processor does not start an operating system. An ordinary computer runs one, sends the quantum chip its instructions and reads the answers.':c.id=='mi300'?'The graphics cores do not start an operating system. In this package the ordinary processor cores beside them can.':`${c.k=='gpu'?'A graphics chip':'An AI chip'} does not start an operating system. The system runs on an ordinary processor beside it, and hands over work through a driver.`};
 const R=RULE[s.id+' '+c.isa],f=R?.find(r=>c.lv>=+r[2]&&c.lv<=+r[3]),p=PAIR[s.id+' '+c.id]||f?.slice(4);
 if(p){const[how,a,b,w,src]=p,[l,v]=HOW[how],past=v>0&&(b=='x'||b&&+b<=today);return{v,past:!!past,l:past?b=='x'?'Older versions only':'Until '+b:l,w,src,how,since:a?+a:null,a:Math.max(a?+a:0,s.y,c.y),b:b&&b!='x'?+b:null,x:b=='x',exact:!!PAIR[s.id+' '+c.id]}}
 return{v:null,l:'No version found',w:NOTE[s.id]||(R?`${s.n} has been made for other chips that speak ${LANG[c.isa]}, but we found no record of this one.`:`This chip speaks ${LANG[c.isa]}. ${s.n} would have to be rebuilt for it, and we found no version that was.`)}}
