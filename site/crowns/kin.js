/* People. id | m or f | name | born | died (blank = living) | father mother (- = not listed) | family id in dynasties.js | reign as Title:from:to | how they died, if it was not natural | in a few words | adopted by
   Lines starting with # open a tree: # id | name | about | people from other trees to show here. Lines starting with = are marriages without children listed here. Early birth years are estimates. */
const PEOPLE=`
#ces|The first Caesars|One family, five emperors and a great deal of poison gossip. Blood mattered less than adoption: no emperor here was succeeded by his own son.|
cjul|m|Gaius Julius Caesar the Elder|-140|-85||repub|||Governor of Asia, and father of the man everybody remembers.
aurelia|f|Aurelia|-120|-54||repub|||Ran the household and raised her famous son.
caesar|m|Julius Caesar|-100|-44|cjul aurelia|repub|Dictator of Rome:-49:-44|murdered|Conquered Gaul, crossed the Rubicon and was stabbed by senators who feared that he wanted to be king.
juliamin|f|Julia, sister of Caesar|-101|-51|cjul aurelia|repub|||Grandmother of Augustus, whom she brought up.
atius|m|Marcus Atius Balbus|-105|-51||repub|||A senator from a country town.
atia|f|Atia|-85|-43|atius juliamin|repub|||Caesar’s niece, and mother of the first emperor.
octavius|m|Gaius Octavius|-100|-59||repub|||The first of his family to reach the Senate.
augustus|m|Augustus|-63|14|octavius atia|jclau|Emperor of Rome:-27:14||Born Octavian. Caesar’s great-nephew was adopted in his will, won the civil wars at 32 and ruled for 40 years.|caesar
octavia|f|Octavia|-69|-11|octavius atia|jclau|||Brought up her ex-husband Mark Antony’s children by three women, Cleopatra included.
antony|m|Mark Antony|-83|-30||repub|||Caesar’s right-hand man. Lost the Roman world to Octavian at Actium and died in Egypt.
cleo|f|Cleopatra VII|-69|-30|ptol12 -|ptol|Queen of Egypt:-51:-30||Allied herself with Caesar and then Antony to keep her kingdom. She was the last of the Ptolemies to rule.
ptol12|m|Ptolemy XII|-117|-51|ptol9 -|ptol|King of Egypt:-80:-51||Nicknamed the Flute Player. He paid Rome heavily for his throne.
caesarion|m|Caesarion|-47|-30|caesar cleo|ptol|King of Egypt:-44:-30|executed|Caesar’s son, if Cleopatra was right. Octavian decided that one Caesar was enough.
selene|f|Cleopatra Selene|-40|-5|antony cleo|ptol|Queen of Mauretania:-25:-5||Paraded through Rome as a captive child, then made a queen in north Africa.
juba|m|Juba II|-48|23|||King of Mauretania:-25:23||A captured prince who became one of the most learned men in the empire.
ptolm|m|Ptolemy of Mauretania|-9|40|juba selene||King of Mauretania:20:40|executed|Cleopatra’s grandson, killed on the orders of his cousin Caligula.
cornelia|f|Cornelia|-97|-69||repub|||Caesar’s first wife. He refused an order to divorce her.
juliac|f|Julia, daughter of Caesar|-76|-54|caesar cornelia|repub||childbirth|Her marriage to Pompey held the peace between him and Caesar. When she died, it broke.
pompey|m|Pompey the Great|-106|-48||repub||murdered|Caesar’s ally, son-in-law and then enemy.
=pompey juliac
livia|f|Livia|-59|29||jclau|||Married to Augustus for 51 years. Later writers blamed her for nearly every death in the family, with little proof.
=augustus livia
tibnero|m|Tiberius Claudius Nero|-85|-33||repub|||Livia’s first husband. He gave the bride away at her second wedding.
tiberius|m|Tiberius|-42|37|tibnero livia|jclau|Emperor of Rome:14:37||A fine general and an unhappy emperor, who ran Rome from an island.|augustus
drusus1|m|Drusus the Elder|-38|-9|tibnero livia|jclau||accident|The favourite, who reached the Elbe and died after falling from his horse.
scribonia|f|Scribonia|-68|16||jclau|||Augustus divorced her on the day their daughter was born.
juliae|f|Julia the Elder|-39|14|augustus scribonia|jclau|||Married three times for her father’s plans, then exiled by him for her affairs.
marc1|m|Gaius Claudius Marcellus|-88|-40||repub|||Consul, and Octavia’s first husband.
marcellus|m|Marcellus|-42|-23|marc1 octavia|jclau|||The first heir. He died at 19 and a theatre was named after him.
=marcellus juliae
agrippa|m|Marcus Agrippa|-63|-12||jclau|||Won Augustus’s battles and built his Rome, including the first Pantheon.
gaiusc|m|Gaius Caesar|-20|4|agrippa juliae|jclau||died of wounds|The second heir, adopted by his grandfather.|augustus
luciusc|m|Lucius Caesar|-17|2|agrippa juliae|jclau|||The third heir, dead at 18.|augustus
postumus|m|Agrippa Postumus|-12|14|agrippa juliae|jclau||murdered|The last grandson. Killed as soon as Augustus died.|augustus
juliay|f|Julia the Younger|-19|28|agrippa juliae|jclau|||Exiled like her mother.
agripp1|f|Agrippina the Elder|-14|33|agrippa juliae|jclau|||Went on campaign with her husband and brought his ashes home. She died in exile.
antoniamin|f|Antonia the Younger|-36|37|antony octavia|jclau|||Daughter of Antony, niece of Augustus, mother of Claudius and grandmother of Caligula.
antoniamaj|f|Antonia the Elder|-39|5|antony octavia|jclau|||Through her, Mark Antony was Nero’s great-grandfather.
ahen1|m|Lucius Domitius Ahenobarbus|-49|25||jclau|||Took a Roman army further into Germany than anyone before him.
ahen2|m|Gnaeus Domitius Ahenobarbus|-2|40|ahen1 antoniamaj|jclau|||Nero’s father. Ancient writers have nothing good to say of him.
germanicus|m|Germanicus|-15|19|drusus1 antoniamin|jclau|||The people’s hero. Many were sure that he was poisoned.|tiberius
claudius|m|Claudius|-10|54|drusus1 antoniamin|jclau|Emperor of Rome:41:54|probably poisoned|Kept out of sight for his limp and stammer, he was found behind a curtain and made emperor.
livilla|f|Livilla|-13|31|drusus1 antoniamin|jclau||executed|Accused of helping to poison her husband.
vipsania|f|Vipsania|-36|20|agrippa -|jclau|||Tiberius loved her. Augustus made him divorce her to marry Julia.
=tiberius juliae
drusus2|m|Drusus the Younger|-14|23|tiberius vipsania|jclau||probably poisoned|Tiberius’s only son.
=drusus2 livilla
caligula|m|Caligula|12|41|germanicus agripp1|jclau|Emperor of Rome:37:41|murdered|The nickname means “little boot”. Loved for six months and feared for three years.
drusilla|f|Drusilla|16|38|germanicus agripp1|jclau|||Caligula’s favourite sister, and the first Roman woman declared a goddess.
agripp2|f|Agrippina the Younger|15|59|germanicus agripp1|jclau||murdered|Sister, wife and mother of emperors. Her son had her killed.
nero|m|Nero|37|68|ahen2 agripp2|jclau|Emperor of Rome:54:68||Emperor at 16, performer at heart. He was declared a public enemy, and the dynasty died with him.|claudius
=claudius agripp2
messalina|f|Messalina|20|48||jclau||executed|Went through a wedding with another man while married to the emperor.
britannicus|m|Britannicus|41|55|claudius messalina|jclau||probably poisoned|Claudius’s own son collapsed at dinner beside Nero.
octaviac|f|Claudia Octavia|40|62|claudius messalina|jclau||executed|Nero’s wife and stepsister. The crowd rioted in her favour.
=nero octaviac
poppaea|f|Poppaea Sabina|30|65||jclau|||Nero’s second wife. How she died was already argued over in ancient times.
=nero poppaea
#ant|From Vespasian to the Severans|The best century of the empire came from adoption, and ended as soon as an emperor had a son to leave it to.|
vespasian|m|Vespasian|9|79||flav|Emperor of Rome:69:79||A tax collector’s son who came out on top in the year of four emperors.
domitilla|f|Domitilla|5|66||flav|||Died before her husband took power.
titus|m|Titus|39|81|vespasian domitilla|flav|Emperor of Rome:79:81||Took Jerusalem. His two years held Vesuvius, a plague, a fire and the Colosseum.
domitian|m|Domitian|51|96|vespasian domitilla|flav|Emperor of Rome:81:96|murdered|A careful manager who trusted nobody, for good reason.
juliaf|f|Julia Flavia|64|91|titus -|flav|||The daughter of Titus.
nerva|m|Nerva|30|98||antonine|Emperor of Rome:96:98||Old, childless and wise enough to adopt a general.
trsr|m|Marcus Ulpius Traianus|25|100||antonine|||A commander from Spain.
trajan|m|Trajan|53|117|trsr -|antonine|Emperor of Rome:98:117||The first emperor from outside Italy. The Senate later wished new ones to be “better than Trajan”.|nerva
plotina|f|Plotina|62|121||antonine|||Some said that she arranged Hadrian’s adoption at her husband’s deathbed.
=trajan plotina
marciana|f|Marciana|48|112|trsr -|antonine|||Trajan’s sister, given the title Augusta.
matidia|f|Matidia|68|119|- marciana|antonine|||Trajan’s niece. Hadrian gave her funeral speech.
sabina|f|Sabina|83|137|- matidia|antonine|||An unhappy marriage took her all over the empire.
hadrian|m|Hadrian|76|138||antonine|Emperor of Rome:117:138||Traveller, architect and wall builder. Trajan’s cousin.|trajan
=hadrian sabina
aelius|m|Lucius Aelius|101|138||antonine|||Chosen as heir and dead within two years.|hadrian
antpius|m|Antoninus Pius|86|161||antonine|Emperor of Rome:138:161||Reigned 23 years and hardly left Italy.|hadrian
faust1|f|Faustina the Elder|100|140||antonine|||Her temple still stands in the Forum, with a church inside.
faust2|f|Faustina the Younger|130|175|antpius faust1|antonine|||Had at least 13 children and travelled with the army.
marcus|m|Marcus Aurelius|121|180||antonine|Emperor of Rome:161:180||The philosopher emperor. His private notes to himself are still in print.|antpius
verus|m|Lucius Verus|130|169|aelius -|antonine|Co-emperor of Rome:161:169||The junior partner. His army brought home a plague.|antpius
lucilla|f|Lucilla|148|182|marcus faust2|antonine||executed|Plotted to kill her brother, and failed.
=verus lucilla
commodus|m|Commodus|161|192|marcus faust2|antonine|Emperor of Rome:180:192|murdered|The first son in a century to inherit. He preferred the arena.
bassianus|m|Julius Bassianus|130|187||sever|||High priest of the sun god at Emesa, now Homs in Syria.
severus|m|Septimius Severus|145|211||sever|Emperor of Rome:193:211||Born in Libya, died in York. He claimed that Marcus Aurelius was his father.
domna|f|Julia Domna|160|217|bassianus -|sever|||Ran the empire’s letters while her son ran its wars.
maesa|f|Julia Maesa|165|224|bassianus -|sever|||Put two grandsons on the throne, and helped to remove the first.
caracalla|m|Caracalla|188|217|severus domna|sever|Emperor of Rome:211:217|murdered|Had his brother killed in their mother’s arms.
geta|m|Geta|189|211|severus domna|sever|Co-emperor of Rome:211:211|murdered|His face was scratched off paintings across the empire.
soaemias|f|Julia Soaemias|180|222|- maesa|sever||murdered|Said that her son was Caracalla’s, to win over the army.
mamaea|f|Julia Mamaea|180|235|- maesa|sever||murdered|Regent in all but name for her son.
elagabalus|m|Elagabalus|204|222|- soaemias|sever|Emperor of Rome:218:222|murdered|A teenage priest who tried to put his Syrian god above Jupiter.
alexsev|m|Severus Alexander|208|235|- mamaea|sever|Emperor of Rome:222:235|murdered|Killed beside his mother by troops who wanted a soldier.
#con|Constantine to the last western emperors|Two houses joined by marriage. The women held power as often as the men.|
chlorus|m|Constantius Chlorus|250|306||const|Emperor in the West:305:306||Died at York with his son beside him.
helena|f|Saint Helena|246|330||const|||An innkeeper’s daughter, it was said. In her seventies she went to look for the True Cross.
theodora|f|Theodora, wife of Constantius|275|310||const|||The well-connected second wife.
constantine|m|Constantine the Great|272|337|chlorus helena|const|Emperor of Rome:306:337||Won an empire, moved its capital and was baptised on his deathbed.
minervina|f|Minervina|275|307||const|||Constantine’s first partner.
crispus|m|Crispus|300|326|constantine minervina|const||executed|A successful commander, killed on his father’s orders for reasons never explained.
maximian|m|Maximian|250|310||soldier|Emperor in the West:286:305||Retired with Diocletian, then could not stay away.
maxentius|m|Maxentius|283|312|maximian -|soldier|Emperor at Rome:306:312|killed in battle|Lost the battle of the Milvian Bridge to his brother-in-law.
fausta|f|Fausta|289|326|maximian -|const||executed|Died soon after Crispus. The two deaths may be linked.
constantine2|m|Constantine II|316|340|constantine fausta|const|Emperor in the West:337:340|killed in battle|Fell while invading his brother’s share.
constantius2|m|Constantius II|317|361|constantine fausta|const|Emperor of Rome:337:361||Outlived his brothers, having had most of his cousins killed.
constans|m|Constans|323|350|constantine fausta|const|Emperor in the West:337:350|murdered|The last ruling emperor to visit Britain.
constantina|f|Constantina|320|354|constantine fausta|const|||Her tomb in Rome is one of its loveliest churches.
constantia|f|Constantia|293|330|chlorus theodora|const|||Pleaded with her brother for her husband’s life.
licinius|m|Licinius|265|325||soldier|Emperor in the East:308:324|executed|Shared the empire with Constantine until neither wished to.
=licinius constantia
jconst|m|Julius Constantius|289|337|chlorus theodora|const||murdered|Constantine’s half-brother, killed in the purge after his death.
basilina|f|Basilina|310|332||const|||Died when Julian was a baby.
gallus|m|Gallus|326|354|jconst -|const||executed|Made junior emperor, and removed three years later.
=gallus constantina
julian|m|Julian the Apostate|331|363|jconst basilina|const|Emperor of Rome:361:363|killed in battle|Survived the purge as a child, and turned against its religion.
gratsr|m|Gratian the Elder|290|350||theod|||A rope-seller’s son famous for his strength.
val1|m|Valentinian I|321|375|gratsr -|theod|Emperor in the West:364:375||Died of a stroke while shouting at ambassadors.
valens|m|Valens|328|378|gratsr -|theod|Emperor in the East:364:378|killed in battle|Lost to the Goths at Adrianople, and his body was never found.
marinas|f|Marina Severa|330|375||theod|||Valentinian’s first wife.
justina|f|Justina|340|388||theod|||Fought Bishop Ambrose for control of Milan’s churches.
gratian|m|Gratian|359|383|val1 marinas|theod|Emperor in the West:375:383|murdered|Gave up the title of chief priest of the old gods.
constpost|f|Constantia, daughter of Constantius II|361|383|constantius2 -|const|||Born after her father died. Her marriage joined the two dynasties.
=gratian constpost
val2|m|Valentinian II|371|392|val1 justina|theod|Emperor in the West:375:392||Emperor at four. Found dead at 21, and nobody knows how.
galla|f|Galla|370|394|val1 justina|theod||childbirth|Theodosius is said to have gone to war for her family because he fell for her.
theod1|m|Theodosius I|347|395||theod|Emperor of Rome:379:395||The last to rule both halves.
flaccilla|f|Aelia Flaccilla|356|386||theod|||Remembered for visiting hospitals in person.
arcadius|m|Arcadius|377|408|theod1 flaccilla|theod|Emperor in the East:383:408||Ruled by his ministers and his wife.
honorius|m|Honorius|384|423|theod1 flaccilla|theod|Emperor in the West:393:423||Emperor when Rome was sacked in 410.
gallap|f|Galla Placidia|392|450|theod1 galla|theod|Regent in the West:425:437||Princess, hostage, queen of the Goths, exile, and then ruler of the west.
ataulf|m|Ataulf|372|415||visig|King of the Visigoths:411:415|murdered|A Goth who married a Roman princess in a Roman dress.
=ataulf gallap
constantius3|m|Constantius III|370|421||theod|Emperor in the West:421:421||A general who won Placidia against her will, and was emperor for seven months.
eudoxia|f|Aelia Eudoxia|380|404||theod||childbirth|Fell out spectacularly with the bishop John Chrysostom.
pulcheria|f|Pulcheria|399|453|arcadius eudoxia|theod|Augusta in the East:414:453||Regent at 15. She later married an emperor on condition that she kept her vow of chastity.
marcian|m|Marcian|392|457||theod|Emperor in the East:450:457||Stopped paying Attila the Hun.
=marcian pulcheria
theod2|m|Theodosius II|401|450|arcadius eudoxia|theod|Emperor in the East:408:450||Built the walls of Constantinople, which held for a thousand years.
eudocia|f|Aelia Eudocia|401|460||theod|||A philosopher’s daughter from Athens and a published poet.
eudoxial|f|Licinia Eudoxia|422|493|theod2 eudocia|theod|||Married to one emperor and forced to marry his successor. Some say that she sent for the Vandals.
honoria|f|Honoria|418|455|constantius3 gallap|theod|||Sent her ring to Attila the Hun, who took it as a proposal and asked for half the empire.
val3|m|Valentinian III|419|455|constantius3 gallap|theod|Emperor in the West:425:455|murdered|Killed his best general with his own hands, and was killed for it.
eudociay|f|Eudocia|439|472|val3 eudoxial|theod|||Carried off to Africa and married to a Vandal prince.
genseric|m|Genseric|389|477||vandal|King of the Vandals:428:477||Sacked Rome in 455.
huneric|m|Huneric|430|484|genseric -|vandal|King of the Vandals:477:484||Married the emperor’s captive daughter, and persecuted Africa’s Catholics.
hilderic|m|Hilderic|460|533|huneric eudociay|vandal|King of the Vandals:523:530|murdered|A Vandal king whose mother was the daughter, granddaughter and great-granddaughter of Roman emperors.
#eng|Alfred the Great to the Wars of the Roses|Vikings, Normans and Plantagenets. Nearly every quarrel here is between cousins.|henry7 henry8 margt
alfred|m|Alfred the Great|849|899||wessex|King of Wessex:871:899||Held off the Vikings, and learnt Latin in his late thirties so that he could translate books.
edwardel|m|Edward the Elder|874|924|alfred -|wessex|King of Wessex:899:924||Took back the midlands with his sister Æthelflæd.
aethelfl|f|Æthelflæd|870|918|alfred -|wessex|Lady of the Mercians:911:918||Led armies and built fortress towns.
athelstan|m|Athelstan|894|939|edwardel -|wessex|King of the English:924:939||The first king of all England.
edmund1|m|Edmund I|921|946|edwardel -|wessex|King of the English:939:946|murdered|Stabbed at a feast.
edgar|m|Edgar the Peaceful|943|975|edmund1 -|wessex|King of the English:959:975||His coronation service is still the basis of the one used today.
aethelred|m|Æthelred the Unready|966|1016|edgar -|wessex|King of the English:978:1016||The nickname means “badly advised”.
emma|f|Emma of Normandy|984|1052||norman|||Married two kings of England and was mother of two more.
cnut|m|Cnut the Great|990|1035||jelling|King of England:1016:1035||Ruled England, Denmark and Norway.
harthacnut|m|Harthacnut|1018|1042|cnut emma|jelling|King of England:1040:1042||Collapsed while drinking at a wedding.
confessor|m|Edward the Confessor|1003|1066|aethelred emma|wessex|King of England:1042:1066||Built Westminster Abbey, left no child, and may have promised the crown to several people.
ironside|m|Edmund Ironside|990|1016|aethelred -|wessex|King of the English:1016:1016||Fought Cnut to a draw, and died within months.
edwex|m|Edward the Exile|1016|1057|ironside -|wessex|||Grew up in Hungary. He died days after coming home.
margs|f|Saint Margaret of Scotland|1045|1093|edwex -|wessex|||The last Saxon princess carried Alfred’s blood into Scotland.
malcolm3|m|Malcolm III|1031|1093||alpin|King of Scots:1058:1093|killed in battle|The Malcolm who defeats Macbeth in Shakespeare.
matildas|f|Matilda of Scotland|1080|1118|malcolm3 margs|alpin|||Her wedding joined the Norman and Saxon lines.
robertn|m|Robert, Duke of Normandy|1000|1035||norman|||Died on the way home from Jerusalem.
herleva|f|Herleva|1003|1050||norman|||A tanner’s daughter, by tradition.
wm1|m|William the Conqueror|1028|1087|robertn herleva|norman|King of England:1066:1087|accident|Duke at seven, king at 38. Emma of Normandy was his great-aunt.
matildaf|f|Matilda of Flanders|1031|1083||norman|||Ruled Normandy while her husband took England.
wm2|m|William Rufus|1056|1100|wm1 matildaf|norman|King of England:1087:1100|hunting accident, or not|Killed by an arrow in the New Forest.
henry1|m|Henry I|1068|1135|wm1 matildaf|norman|King of England:1100:1135||Had over 20 children, but only two by his queen.
adela|f|Adela of Blois|1067|1137|wm1 matildaf|norman|||Ran her husband’s lands while he was on crusade.
stephen|m|Stephen|1096|1154|- adela|norman|King of England:1135:1154||Swore to back his cousin Matilda, then took the crown himself.
matilda|f|Empress Matilda|1102|1167|henry1 matildas|norman|Lady of the English:1141:1148||Escaped a siege across the snow, dressed in white.
geoffrey|m|Geoffrey of Anjou|1113|1151||plant|||Wore a sprig of broom, planta genista, which named a dynasty.
henry2|m|Henry II|1133|1189|geoffrey matilda|plant|King of England:1154:1189||His temper got an archbishop killed. His courts gave England its common law.
eleanora|f|Eleanor of Aquitaine|1122|1204||plant|||Queen of France, then of England. She lived to about 80 and outlasted eight of her ten children.
louis7|m|Louis VII|1120|1180||capet|King of France:1137:1180||Lost Eleanor and half of France with her.
=louis7 eleanora
richard1|m|Richard the Lionheart|1157|1199|henry2 eleanora|plant|King of England:1189:1199|died of wounds|Spent perhaps six months of his reign in England.
john|m|John|1166|1216|henry2 eleanora|plant|King of England:1199:1216||Lost Normandy, his treasure and the argument over Magna Carta.
isabang|f|Isabella of Angoulême|1188|1246||plant|||Married John as a child, and went home when he died.
eleanorc|f|Eleanor, Queen of Castile|1161|1214|henry2 eleanora|plant|||Daughter of one Eleanor and ancestor of another.
alfonso8|m|Alfonso VIII|1155|1214||castile|King of Castile:1158:1214||Won the battle that opened southern Spain.
blanche|f|Blanche of Castile|1188|1252|alfonso8 eleanorc|castile|Regent of France:1226:1234||Picked by her grandmother Eleanor of Aquitaine, who crossed the Pyrenees at nearly 80 to fetch her.
henry3|m|Henry III|1207|1272|john isabang|plant|King of England:1216:1272||King at nine. He kept a polar bear at the Tower.
eleanorp|f|Eleanor of Provence|1223|1291||plant|||Londoners pelted her barge.
edward1|m|Edward I|1239|1307|henry3 eleanorp|plant|King of England:1272:1307||Conquered Wales and hammered Scotland.
eleanorcs|f|Eleanor of Castile|1241|1290||castile|||Her husband put up twelve crosses along the road of her funeral.
edward2|m|Edward II|1284|1327|edward1 eleanorcs|plant|King of England:1307:1327|probably murdered|Removed by his own wife.
isabf|f|Isabella of France|1295|1358|philip4f -|capet|Regent of England:1327:1330||Invaded England to depose her husband.
edward3|m|Edward III|1312|1377|edward2 isabf|plant|King of England:1327:1377||Claimed France through his mother, and started the Hundred Years War.
philippah|f|Philippa of Hainault|1310|1369||plant|||Begged for the lives of the burghers of Calais.
blackp|m|Edward, the Black Prince|1330|1376|edward3 philippah|plant|||The best soldier of his age died a year before his father.
joank|f|Joan of Kent|1328|1385||plant|||Had two husbands living at the same time, briefly.
richard2|m|Richard II|1367|1400|blackp joank|plant|King of England:1377:1399|died in prison|Faced down the Peasants’ Revolt at 14, and lost his crown to his cousin at 32.
lionel|m|Lionel of Antwerp|1338|1368|edward3 philippah|plant|||The second surviving son. The Yorkist claim comes through him.
philippac|f|Philippa of Clarence|1355|1378|lionel -|plant|||Through her, York could claim to be senior to Lancaster.
rmort|m|Roger Mortimer|1374|1398|- philippac|plant||killed in battle|Richard II’s likely heir.
annem|f|Anne Mortimer|1388|1411|rmort -|plant|||Joined two Yorkist lines in one son.
gaunt|m|John of Gaunt|1340|1399|edward3 philippah|plant|||Never a king, and ancestor of every English one since 1399.
blanchel|f|Blanche of Lancaster|1342|1368||plant|||Chaucer wrote his first big poem in her memory.
constc|f|Constance of Castile|1354|1394||castile|||Brought Gaunt a claim to Spain.
swynford|f|Katherine Swynford|1350|1403||plant|||Gaunt’s mistress for 25 years and then his duchess.
henry4|m|Henry IV|1367|1413|gaunt blanchel|plant|King of England:1399:1413||Took the crown and never slept well again, says Shakespeare.
henry5|m|Henry V|1386|1422|henry4 -|plant|King of England:1413:1422|illness on campaign|Won at Agincourt and died two months before he would have been king of France.
henry6|m|Henry VI|1421|1471|henry5 catherinev|plant|King of England:1422:1471|probably murdered|King of two countries as a baby, and of neither at his death.
margan|f|Margaret of Anjou|1430|1482||plant|||Led the Lancastrian side when her husband could not.
edwlanc|m|Edward of Westminster|1453|1471|henry6 margan|plant||killed in battle|The only Prince of Wales to die in battle.
jbeau|m|John Beaufort|1371|1410|gaunt swynford|plant|||Born outside marriage and made legitimate later, but barred from the throne.
jbeau2|m|John Beaufort, Duke of Somerset|1404|1444|jbeau -|plant|||A failed general.
margbeau|f|Margaret Beaufort|1443|1509|jbeau2 -|tudor|||A mother at 13. She spent 28 years getting her son a crown.
owent|m|Owen Tudor|1400|1461||tudor||executed|A Welsh servant of the queen’s household who married the queen.
edmundt|m|Edmund Tudor|1430|1456|owent catherinev|tudor|||Died before his son was born.
edmundy|m|Edmund, Duke of York|1341|1402|edward3 philippah|plant|||Founder of the house of York.
richcam|m|Richard of Cambridge|1385|1415|edmundy -|plant||executed|Plotted against Henry V on the eve of Agincourt.
richyork|m|Richard, Duke of York|1411|1460|richcam annem|plant||killed in battle|His head was set on the gates of York in a paper crown.
joanb|f|Joan Beaufort|1379|1440|gaunt swynford|plant|||Had 14 children who married into everything.
cecily|f|Cecily Neville|1415|1495|- joanb|plant|||Mother of two kings, and called Proud Cis.
edward4|m|Edward IV|1442|1483|richyork cecily|plant|King of England:1461:1483||Six foot four. He married for love and lost half his friends.
elizw|f|Elizabeth Woodville|1437|1492||plant|||A widow from the losing side who became queen.
richard3|m|Richard III|1452|1485|richyork cecily|plant|King of England:1483:1485|killed in battle|Found under a Leicester car park in 2012 and identified through his sister’s descendants.
edward5|m|Edward V|1470|1483|edward4 elizw|plant|King of England:1483:1483|disappeared|One of the two princes in the Tower.
elizy|f|Elizabeth of York|1466|1503|edward4 elizw|plant||childbirth|Daughter, sister, niece, wife and mother of kings.
#stu|Tudors, Stuarts and Hanoverians|Three families, one crown, and a long search for a Protestant heir.|elizy henry4f marmed isab1 ferd2 henri2 cathmed
henry7|m|Henry VII|1457|1509|edmundt margbeau|tudor|King of England:1485:1509||Won a battle, married the other side and checked every page of the accounts.
arthur|m|Arthur, Prince of Wales|1486|1502|henry7 elizy|tudor|||Married to Catherine of Aragon for less than five months.
=arthur catha
henry8|m|Henry VIII|1491|1547|henry7 elizy|tudor|King of England:1509:1547||Six wives, three children who reigned and one new church.
catha|f|Catherine of Aragon|1485|1536|ferd2 isab1|trast|||Served as her father’s ambassador and as regent during a Scottish invasion. She and Henry were both descended from John of Gaunt.
anneb|f|Anne Boleyn|1501|1536||tudor||executed|The reason for the break with Rome. Beheaded after three years as queen.
janes|f|Jane Seymour|1508|1537||tudor||childbirth|The one Henry chose to be buried beside.
mary1|f|Mary I|1516|1558|henry8 catha|tudor|Queen of England:1553:1558||The first crowned queen of England. She burned about 280 Protestants.
eliz1|f|Elizabeth I|1533|1603|henry8 anneb|tudor|Queen of England:1558:1603||Never married, and never named her heir until, perhaps, the last day.
edward6|m|Edward VI|1537|1553|henry8 janes|tudor|King of England:1547:1553||King at nine, dead at 15.
maryft|f|Mary Tudor, Queen of France|1496|1533|henry7 elizy|tudor|||Widowed after three months, and then married the man she wanted.
brandon|m|Charles Brandon|1484|1545||tudor|||Henry’s best friend, who married his sister without asking.
frances|f|Frances Brandon|1517|1559|brandon maryft|tudor|||Mother of Lady Jane Grey.
jane|f|Lady Jane Grey|1537|1554|- frances|tudor|Queen of England:1553:1553|executed|Queen for nine days at about 16.
margt|f|Margaret Tudor|1489|1541|henry7 elizy|tudor|||Married the king of Scots at 13. Every British monarch since 1603 descends from her.
james4|m|James IV|1473|1513||stuart|King of Scots:1488:1513|killed in battle|Died at Flodden fighting his wife’s brother.
james5|m|James V|1512|1542|james4 margt|stuart|King of Scots:1513:1542||King at 17 months.
maryg|f|Mary of Guise|1515|1560||stuart|Regent of Scotland:1554:1560||Turned down Henry VIII, saying that her neck was small.
angus|m|Archibald Douglas, Earl of Angus|1489|1557||stuart|||Margaret’s second husband, and a mistake.
margd|f|Margaret Douglas|1515|1578|angus margt|stuart|||Sent to the Tower three times, always for somebody’s marriage.
darnley|m|Henry, Lord Darnley|1545|1567|- margd|stuart||murdered|His house blew up. He was found unmarked in the garden.
maryqs|f|Mary, Queen of Scots|1542|1587|james5 maryg|stuart|Queen of Scots:1542:1567|executed|Queen at six days old. She and Darnley were half first cousins.
francis2|m|Francis II|1544|1560|henri2 cathmed|valois|King of France:1559:1560||King for 17 months, and Mary’s first husband.
=francis2 maryqs
james6|m|James VI and I|1566|1625|darnley maryqs|stuart|King of Scots:1567:1625;King of England:1603:1625||Joined the crowns, sponsored a Bible and hated tobacco.
annedk|f|Anne of Denmark|1574|1619||oldenb|||Loved masques, architecture and Inigo Jones.
charles1|m|Charles I|1600|1649|james6 annedk|stuart|King of England and Scotland:1625:1649|executed|Lost a war and then his head, still sure he was right.
henmar|f|Henrietta Maria|1609|1669|henry4f marmed|bourb|||Sold her jewels to buy her husband an army.
elizb|f|Elizabeth of Bohemia|1596|1662|james6 annedk|stuart|Queen of Bohemia:1619:1620||The Winter Queen reigned for one winter. The crown came to her grandson.
fredpal|m|Frederick V of the Palatinate|1596|1632||wittel|King of Bohemia:1619:1620||Accepting that crown started the Thirty Years War.
karllud|m|Charles Louis of the Palatinate|1617|1680|fredpal elizb|wittel|||Won back half of what his father lost.
sophia|f|Sophia of Hanover|1630|1714|fredpal elizb|hanov|||Chosen by Parliament as heir. She missed the crown by less than two months.
ernsta|m|Ernest Augustus of Hanover|1629|1698||hanov|||Turned a small duchy into a serious one.
charles2|m|Charles II|1630|1685|charles1 henmar|stuart|King of England and Scotland:1660:1685||At least a dozen children, none by his wife.
cathbr|f|Catherine of Braganza|1638|1705||braga|||Brought Bombay as her dowry, and made tea fashionable.
=charles2 cathbr
james7|m|James VII and II|1633|1701|charles1 henmar|stuart|King of England and Scotland:1685:1688||Thrown out for being Catholic, and for having a son.
anneh|f|Anne Hyde|1637|1671||stuart|||A commoner whose two daughters reigned.
marymod|f|Mary of Modena|1658|1718||stuart|||Gossips said that her baby was smuggled in inside a warming pan.
maryro|f|Mary, Princess Royal|1631|1660|charles1 henmar|stuart|||The first to hold the title of Princess Royal.
wm2o|m|William II of Orange|1626|1650||orange|||Died of smallpox eight days before his son was born.
wm3|m|William III|1650|1702|wm2o maryro|orange|King of England and Scotland:1689:1702|accident|Dutch, invited, and first cousin to his own wife.
mary2|f|Mary II|1662|1694|james7 anneh|stuart|Queen of England and Scotland:1689:1694||Wept for a day and a half when told whom she would marry. It became a good match.
=wm3 mary2
anne|f|Queen Anne|1665|1714|james7 anneh|stuart|Queen of Great Britain:1702:1714||Seventeen pregnancies, and no child who outlived her.
pretender|m|James Francis Edward Stuart|1688|1766|james7 marymod|stuart|||The Old Pretender, king across the water for 64 years.
bonnie|m|Bonnie Prince Charlie|1720|1788|pretender -|stuart|||Got as far as Derby in 1745.
george1|m|George I|1660|1727|ernsta sophia|hanov|King of Great Britain:1714:1727||Over 50 people were closer in line, and all of them were Catholic.
sophdor|f|Sophia Dorothea of Celle|1666|1726||hanov|||Locked in a castle for 32 years for a love affair.
george2|m|George II|1683|1760|george1 sophdor|hanov|King of Great Britain:1727:1760||The last British king to lead troops in battle.
sophdorp|f|Sophia Dorothea of Hanover|1687|1757|george1 sophdor|hanov|||Mother of Frederick the Great.
carolinea|f|Caroline of Ansbach|1683|1737||hanov|||Friend of Newton and Leibniz, and the cleverest person at court.
annehan|f|Anne, Princess of Orange|1709|1759|george2 carolinea|hanov|Regent of the Netherlands:1751:1759||Taught music by Handel.
fredw|m|Frederick, Prince of Wales|1707|1751|george2 carolinea|hanov|||His parents could not stand him.
augusta|f|Augusta of Saxe-Gotha|1719|1772||hanov|||Started Kew Gardens.
george3|m|George III|1738|1820|fredw augusta|hanov|King of the United Kingdom:1760:1820||Lost America, defeated Napoleon and suffered terribly from mental illness.
charlotte|f|Queen Charlotte|1744|1818||hanov|||Met her husband on their wedding day and had 15 children.
george4|m|George IV|1762|1830|george3 charlotte|hanov|King of the United Kingdom:1820:1830||Great taste, enormous bills.
wm4|m|William IV|1765|1837|george3 charlotte|hanov|King of the United Kingdom:1830:1837||The sailor king.
edwkent|m|Edward, Duke of Kent|1767|1820|george3 charlotte|hanov|||Hurried home from abroad so that his child would be born in England.
#vic|Victoria, Christian IX and today’s thrones|Two grandparents of Europe. The seven kings and one grand duke shown here are all cousins.|edwkent wm5 fw2 nich1 charpr mariacr josephine napoleon leoporl louisphil alf12 isab2
francob|m|Francis of Saxe-Coburg|1750|1806||coburg|||A minor duke who collected prints. His grandchildren took over Europe.
ernst1|m|Ernest I of Saxe-Coburg|1784|1844|francob -|coburg|||Albert’s father, and Victoria’s uncle.
vicsax|f|Victoria of Saxe-Coburg, Duchess of Kent|1786|1861|francob -|coburg|||Kept her daughter under such strict control that Victoria’s first act as queen was to have an hour alone.
leopold1b|m|Leopold I|1790|1865|francob -|coburg|King of the Belgians:1831:1865||Turned down Greece, took Belgium and arranged his niece Victoria’s marriage to his nephew Albert.
victoria|f|Queen Victoria|1819|1901|edwkent vicsax|hanov|Queen of the United Kingdom:1837:1901||Proposed to Albert, who was her first cousin. Their 42 grandchildren sat on half the thrones of Europe.
albert|m|Prince Albert|1819|1861|ernst1 -|coburg|||Ran the Great Exhibition and made Christmas trees popular in Britain.
vicky|f|Victoria, Princess Royal|1840|1901|albert victoria|hanov|||Hoped to make Germany liberal. Her husband reigned for 99 days.
edward7|m|Edward VII|1841|1910|albert victoria|windsor|King of the United Kingdom:1901:1910||Heir for nearly 60 years, and a good king for nine.
alice|f|Princess Alice|1843|1878|albert victoria|hanov|||Nursed her family through diphtheria and died of it.
leopalb|m|Leopold, Duke of Albany|1853|1884|albert victoria|hanov||haemophilia, after a fall|The one son who had the illness his sisters carried.
arthurc|m|Arthur, Duke of Connaught|1850|1942|albert victoria|hanov|||Governor General of Canada.
beatrice|f|Princess Beatrice|1857|1944|albert victoria|hanov|||The youngest. She spent 30 years editing, and burning, her mother’s diaries.
henryb|m|Henry of Battenberg|1858|1896||hanov|||Allowed to marry Beatrice if they lived with Victoria.
charlesed|m|Charles Edward of Coburg|1884|1954|leopalb -|coburg|||An English prince sent to rule a German duchy. He later joined the Nazis.
wm1g|m|Wilhelm I|1797|1888|fw3 -|hohenz|German Emperor:1871:1888||Did not want to be emperor, and cried the night before.
fred3g|m|Frederick III of Germany|1831|1888|wm1g -|hohenz|German Emperor:1888:1888||Dying of throat cancer when he inherited.
wm2g|m|Kaiser Wilhelm II|1859|1941|fred3g vicky|hohenz|German Emperor:1888:1918||Victoria’s first grandchild. He was at her deathbed, and 13 years later at war with her country.
sophiagr|f|Sophia of Prussia|1870|1932|fred3g vicky|hohenz|||The Kaiser’s sister was queen of Greece, on the other side.
chr9|m|Christian IX|1818|1906||glucks|King of Denmark:1863:1906||Began in a yellow house without much money. Four of his six children wore crowns.
louisehk|f|Louise of Hesse-Kassel|1817|1898||glucks|||The matchmaker behind it all.
fred8|m|Frederick VIII|1843|1912|chr9 louisehk|glucks|King of Denmark:1906:1912||Waited 43 years to reign for six.
alexdk|f|Alexandra of Denmark|1844|1925|chr9 louisehk|glucks|||Made her own clothes as a girl. As queen, she was copied by everyone.
george1gr|m|George I of Greece|1845|1913|chr9 louisehk|glucks|King of Greece:1863:1913|assassinated|Elected at 17. He heard about it from the newspaper round his lunch.
dagmar|f|Dagmar, Empress Maria Feodorovna|1847|1928|chr9 louisehk|glucks|||Married the brother of her dead fiancé, and escaped the revolution on a British warship.
george5|m|George V|1865|1936|edward7 alexdk|windsor|King of the United Kingdom:1910:1936||Looked so like his cousin Nicholas II that people mixed them up. He changed the family name to Windsor.
maryteck|f|Mary of Teck|1867|1953||windsor|||Engaged to one brother, and after his death to the next.
maud|f|Maud of Wales|1869|1938|edward7 alexdk|windsor|||A British princess who became Norway’s first modern queen.
edward8|m|Edward VIII|1894|1972|george5 maryteck|windsor|King of the United Kingdom:1936:1936||Gave up the crown after 326 days to marry Wallis Simpson.
wallis|f|Wallis Simpson|1896|1986||windsor|||Twice divorced, American, and never called Her Royal Highness.
=edward8 wallis
george6|m|George VI|1895|1952|george5 maryteck|windsor|King of the United Kingdom:1936:1952||Never wanted it. He conquered a stammer and stayed in London through the Blitz.
elizbl|f|Queen Elizabeth the Queen Mother|1900|2002||windsor|||Turned the future king down twice.
eliz2|f|Elizabeth II|1926|2022|george6 elizbl|windsor|Queen of the United Kingdom:1952:2022||Reigned 70 years, the longest in British history.
margr|f|Princess Margaret|1930|2002|george6 elizbl|windsor|||Gave up the man she loved in 1955.
ludwig4|m|Louis IV of Hesse|1837|1892||hanov|||Grand duke of a small state with famous daughters.
vichesse|f|Victoria of Hesse|1863|1950|ludwig4 alice|hanov|||Changed her name from Battenberg to Mountbatten in 1917.
louisbat|m|Louis of Battenberg|1854|1921||hanov|||Head of the Royal Navy until his German name cost him the job.
alicebat|f|Alice of Battenberg|1885|1969|louisbat vichesse|glucks|||Born deaf, she became a nun and hid a Jewish family in Athens during the war.
mountb|m|Louis Mountbatten|1900|1979|louisbat vichesse|windsor||assassinated|Last viceroy of India.
alixh|f|Empress Alexandra of Russia|1872|1918|ludwig4 alice|romanov||executed|Victoria’s granddaughter. Fear for her sick son drew her to Rasputin.
andrewgr|m|Andrew of Greece|1882|1944|george1gr olgar|glucks|||Banished from Greece with his baby son in an orange crate.
olgar|f|Olga of Russia|1851|1926|konst -|romanov|||Married at 16, and brought her dolls.
konst|m|Konstantin of Russia|1827|1892|nich1 charpr|romanov|||A naval reformer who pressed for freeing the serfs.
philip|m|Prince Philip|1921|2021|andrewgr alicebat|windsor|||Descended from both Victoria and Christian IX, like his wife.
charles3|m|Charles III|1948||philip eliz2|windsor|King of the United Kingdom:2022:n||Waited longer than any heir before him.
diana|f|Diana, Princess of Wales|1961|1997||windsor||accident|Changed how the world saw people with AIDS by shaking hands.
camilla|f|Queen Camilla|1947|||windsor|||Married Charles in 2005 and was crowned with him in 2023.
=charles3 camilla
annepr|f|Anne, Princess Royal|1950||philip eliz2|windsor|||Rode in the Olympics.
william|m|William, Prince of Wales|1982||charles3 diana|windsor|||Heir to the British throne.
kate|f|Catherine, Princess of Wales|1982|||windsor|||Met William at university.
=william kate
george1etc|m|Constantine I of Greece|1868|1923|george1gr olgar|glucks|King of Greece:1913:1922||Married the Kaiser’s sister and lost his throne twice.
=george1etc sophiagr
paulgr|m|Paul of Greece|1901|1964|george1etc sophiagr|glucks|King of Greece:1947:1964||King through the end of the civil war.
frederica|f|Frederica of Hanover|1917|1981||glucks|||A great-granddaughter of Victoria who got into politics more than was wise.
const2|m|Constantine II of Greece|1940|2023|paulgr frederica|glucks|King of Greece:1964:1973||Olympic champion, and Greece’s last king.
sofia|f|Sofía of Greece, Queen of Spain|1938||paulgr frederica|glucks|||Daughter, sister, wife and mother of kings.
chr10|m|Christian X|1870|1947|fred8 louisesw|glucks|King of Denmark:1912:1947||Rode through occupied Copenhagen each day without a guard.
haakon7|m|Haakon VII|1872|1957|fred8 louisesw|glucks|King of Norway:1905:1957||Asked for a vote before accepting the throne, and refused to hand it to the Nazis.
ingebsw|f|Ingeborg of Denmark|1878|1958|fred8 louisesw|glucks|||Grandmother of a Norwegian and a Belgian king.
louisesw|f|Louise of Sweden|1851|1926|charles15 -|bernad|||The only child of her father to survive.
bernadotte|m|Charles XIV John (Bernadotte)|1763|1844||bernad|King of Sweden:1818:1844||A lawyer’s son from Pau and a marshal of France, offered a crown by a stranger.
oscar1|m|Oscar I|1799|1859|bernadotte -|bernad|King of Sweden:1844:1859||Napoleon was his godfather and picked the name.
eugene|m|Eugène de Beauharnais|1781|1824|- josephine|napol|||Napoleon’s loyal stepson.
josephinel|f|Josephine of Leuchtenberg|1807|1876|eugene -|bernad|||Brought Empress Josephine’s jewels to Stockholm, where they are still worn.
charles15|m|Charles XV|1826|1872|oscar1 josephinel|bernad|King of Sweden:1859:1872||A poet and painter who signed away most of his power.
oscar2|m|Oscar II|1829|1907|oscar1 josephinel|bernad|King of Sweden:1872:1907||Lost Norway without a war.
gustaf5|m|Gustaf V|1858|1950|oscar2 -|bernad|King of Sweden:1907:1950||Played tennis into his eighties under the name of Mr G.
gustaf6|m|Gustaf VI Adolf|1882|1973|gustaf5 -|bernad|King of Sweden:1950:1973||A respected archaeologist.
margconn|f|Margaret of Connaught|1882|1920|arthurc -|bernad|||Met Gustaf in Cairo and was engaged within weeks.
gustafad|m|Gustaf Adolf of Sweden|1906|1947|gustaf6 margconn|bernad||air crash|Died when his son was nine months old.
sibylla|f|Sibylla of Coburg|1908|1972|charlesed -|bernad|||Her husband was her second cousin.
carl16|m|Carl XVI Gustaf|1946||gustafad sibylla|bernad|King of Sweden:1973:n||Hands out the Nobel Prizes.
silvia|f|Queen Silvia|1943|||bernad|||A German interpreter he met at the Munich Olympics.
victoriasw|f|Victoria of Sweden|1977||carl16 silvia|bernad|||Became heir when the law changed to put the eldest first.
carlsw|m|Prince Carl of Sweden|1861|1951|oscar2 -|bernad|||Turned down the chance to be king of Norway.
marthasw|f|Märtha of Sweden|1901|1954|carlsw ingebsw|bernad|||Spent the war as a guest of President Roosevelt.
astrid|f|Astrid, Queen of the Belgians|1905|1935|carlsw ingebsw|bernad||accident|Loved across Belgium. Her husband was driving.
ingrid|f|Ingrid, Queen of Denmark|1910|2000|gustaf6 margconn|bernad|||Pushed a pram round occupied Copenhagen.
olav5|m|Olav V|1903|1991|haakon7 maud|glucks|King of Norway:1957:1991||Olympic sailor who paid for his own tram ticket in the oil crisis. He and Märtha were first cousins.
harald5|m|Harald V|1937|2026|olav5 marthasw|glucks|King of Norway:1991:2026||Waited nine years for permission to marry a shopkeeper’s daughter.
sonja|f|Queen Sonja|1937|||glucks|||A keen walker, printmaker and photographer.
haakon8|m|Haakon VIII|1973||harald5 sonja|glucks|King of Norway:2026:n||Became king on 28 August 2026.
mette|f|Queen Mette-Marit|1973|||glucks|||Travelled Norway with a library train.
ingrida|f|Ingrid Alexandra of Norway|2004||haakon8 mette|glucks|||Will be Norway’s first reigning queen in over 600 years.
fred9|m|Frederick IX|1899|1972|chr10 -|glucks|King of Denmark:1947:1972||Tattooed sailor and part-time conductor.
margr2|f|Margrethe II|1940||fred9 ingrid|glucks|Queen of Denmark:1972:2024||Illustrated The Lord of the Rings, and stepped down after 52 years.
annemar|f|Anne-Marie of Denmark|1946||fred9 ingrid|glucks|||Greece’s last queen, married at 18.
=const2 annemar
henrikdk|m|Prince Henrik|1934|2018||glucks|||A French diplomat who never forgave Denmark for not making him king.
fred10|m|Frederik X|1968||henrikdk margr2|glucks|King of Denmark:2024:n||Finished an Ironman and a sledge patrol across Greenland.
maryd|f|Queen Mary of Denmark|1972|||glucks|||An Australian who met him in a Sydney pub.
christdk|m|Christian of Denmark|2005||fred10 maryd|glucks|||Heir to the Danish throne.
=haakon7 maud
leopold2b|m|Leopold II|1835|1909|leopold1b leoporl|coburg|King of the Belgians:1865:1909||Built much of Brussels on the profits of a brutal private rule over Congo.
philfl|m|Philippe, Count of Flanders|1837|1905|leopold1b leoporl|coburg|||Said no to the thrones of Greece and Romania.
albert1b|m|Albert I|1875|1934|philfl -|coburg|King of the Belgians:1909:1934|climbing accident|Led his army in the trenches.
elisbav|f|Elisabeth of Bavaria|1876|1965||wittel|||Nursed the wounded, and lent her name to a music competition. She was Empress Sisi’s niece.
leopold3|m|Leopold III|1901|1983|albert1b elisbav|coburg|King of the Belgians:1934:1951||His surrender in 1940 split the country so badly that he gave up the crown.
baudouin|m|Baudouin|1930|1993|leopold3 astrid|coburg|King of the Belgians:1951:1993||Stepped aside for one day in 1990 rather than sign an abortion law.
albert2b|m|Albert II|1934||leopold3 astrid|coburg|King of the Belgians:1993:2013||Abdicated at 79.
paola|f|Queen Paola|1937|||coburg|||An Italian princess and the subject of a hit song.
philippeb|m|Philippe|1960||albert2b paola|coburg|King of the Belgians:2013:n||A trained fighter pilot.
mathilde|f|Queen Mathilde|1973|||coburg|||A speech therapist, and the first Belgian-born queen.
elisabethb|f|Elisabeth of Belgium|2001||philippeb mathilde|coburg|||Will be the country’s first reigning queen.
joschar|f|Joséphine-Charlotte|1927|2005|leopold3 astrid|coburg|||Belgium’s princess became Luxembourg’s grand duchess.
wm4l|m|William IV of Luxembourg|1852|1912||nassau|Grand Duke of Luxembourg:1905:1912||Had six daughters, and changed the law so that they could inherit.
charlottel|f|Charlotte of Luxembourg|1896|1985|wm4l -|nassau|Grand Duchess of Luxembourg:1919:1964||Confirmed in a referendum, and heard on the radio from exile.
jeanl|m|Jean of Luxembourg|1921|2019|- charlottel|nassau|Grand Duke of Luxembourg:1964:2000||Landed in Normandy with the Irish Guards.
henril|m|Henri of Luxembourg|1955||jeanl joschar|nassau|Grand Duke of Luxembourg:2000:2025||Stepped down after 25 years.
guil5|m|Guillaume V|1981||henril -|nassau|Grand Duke of Luxembourg:2025:n||Europe’s newest grand duke.
wm1n|m|William I of the Netherlands|1772|1843|wm5 wilhpr|orange|King of the Netherlands:1815:1840||Lost Belgium and abdicated so that he could marry a Belgian.
wm2n|m|William II of the Netherlands|1792|1849|wm1n -|orange|King of the Netherlands:1840:1849||Turned from conservative to liberal in one night in 1848.
annap|f|Anna Pavlovna|1795|1865|paul1 mariaf|romanov|||A tsar’s daughter who turned down Napoleon.
wm3n|m|William III of the Netherlands|1817|1890|wm2n annap|orange|King of the Netherlands:1849:1890||Outlived all three sons, and had a daughter at 63.
emmaw|f|Emma of Waldeck|1858|1934||orange|Regent of the Netherlands:1890:1898||Saved the monarchy by taking her little girl round the country.
wilh|f|Wilhelmina|1880|1962|wm3n emmaw|orange|Queen of the Netherlands:1890:1948||Queen at ten. Churchill called her the only real man among the governments in exile.
juliana|f|Juliana|1909|2004|- wilh|orange|Queen of the Netherlands:1948:1980||Rode a bicycle and preferred to be called Mrs.
bernhard|m|Prince Bernhard|1911|2004||orange|||Helped to found the World Wildlife Fund, and was caught in a bribery scandal.
beatrix|f|Beatrix|1938||bernhard juliana|orange|Queen of the Netherlands:1980:2013||Handed over at 75.
claus|m|Prince Claus|1926|2002||orange|||Won over a country that had thrown smoke bombs at his wedding.
willemalex|m|Willem-Alexander|1967||claus beatrix|orange|King of the Netherlands:2013:n||Flew passenger jets as a co-pilot in his spare time.
maxima|f|Queen Máxima|1971|||orange|||An Argentine banker.
amalia|f|Catharina-Amalia|2003||willemalex maxima|orange|||Heir to the Dutch throne.
viceug|f|Victoria Eugenie of Battenberg|1887|1969|henryb beatrice|bourbs|||A bomb hidden in flowers was thrown at her wedding.
alf13|m|Alfonso XIII|1886|1941|alf12 mariacrau|bourbs|King of Spain:1886:1931||King from the day he was born, and left for exile in 1931.
juanb|m|Juan, Count of Barcelona|1913|1993|alf13 viceug|bourbs|||The king who never was. Franco skipped him.
mariamer|f|María de las Mercedes|1910|2000||bourbs|||Wife of one almost-king, and mother of a real one.
juanc|m|Juan Carlos I|1938||juanb mariamer|bourbs|King of Spain:1975:2014||Chosen by a dictator, and brought in democracy. Later scandals sent him abroad.
felipe6|m|Felipe VI|1968||juanc sofia|bourbs|King of Spain:2014:n||Carried the Spanish flag at the 1992 Olympics.
letizia|f|Queen Letizia|1972|||bourbs|||A television news presenter.
leonor|f|Leonor of Spain|2005||felipe6 letizia|bourbs|||Trained with the army, navy and air force in turn.
#bou|Capetians, Valois, Bourbons and Medici|France went from cousin to cousin for eight centuries. Two of its queens were bankers’ daughters.|louis7 blanche isabf edward3 anneau mariats marieant ferd1 annab
philip2a|m|Philip II Augustus|1165|1223|louis7 -|capet|King of France:1180:1223||Took most of France back from the Plantagenets.
louis8|m|Louis VIII|1187|1226|philip2a -|capet|King of France:1223:1226||Was offered the English throne, and very nearly took it.
louis9|m|Saint Louis IX|1214|1270|louis8 blanche|capet|King of France:1226:1270|illness on crusade|Gave justice under an oak tree. The only French king to be made a saint.
philip3f|m|Philip III|1245|1285|louis9 -|capet|King of France:1270:1285||Known as the Bold.
philip4f|m|Philip IV the Fair|1268|1314|philip3f -|capet|King of France:1285:1314||Destroyed the Knights Templar and quarrelled with the Pope.
charlesv|m|Charles of Valois|1270|1325|philip3f -|valois|||Son, brother and father of kings, and never one himself.
philip6|m|Philip VI|1293|1350|charlesv -|valois|King of France:1328:1350||Chosen over Edward III, whose claim came through his mother.
john2|m|John II|1319|1364|philip6 -|valois|King of France:1350:1364||Captured by the English. He went back to prison when his ransom was not paid.
charles5f|m|Charles V the Wise|1338|1380|john2 -|valois|King of France:1364:1380||Built a library that became the national one.
charles6f|m|Charles VI|1368|1422|charles5f -|valois|King of France:1380:1422||Had long spells of illness in which he believed that he was made of glass.
catherinev|f|Catherine of Valois|1401|1437|charles6f -|valois|||Married the victor of Agincourt, and then her Welsh servant.
charles7|m|Charles VII|1403|1461|charles6f -|valois|King of France:1422:1461||Joan of Arc got him crowned. He did little to save her.
louis11|m|Louis XI|1423|1483|charles7 -|valois|King of France:1461:1483||The Universal Spider.
charles8|m|Charles VIII|1470|1498|louis11 -|valois|King of France:1483:1498|accident|Hit his head on a door frame on his way to a tennis match.
louisorl|m|Louis, Duke of Orléans|1372|1407|charles5f -|valois||murdered|His murder split France in two.
charlesorl|m|Charles, Duke of Orléans|1394|1465|louisorl -|valois|||A prisoner in England for 25 years, where he became a great poet.
louis12|m|Louis XII|1462|1515|charlesorl -|valois|King of France:1498:1515||Father of the People at home, invader in Italy. His last wife was Mary Tudor.
=louis12 maryft
annebr|f|Anne of Brittany|1477|1514||valois|||Married two kings of France in a row to protect Brittany.
=charles8 annebr
johnang|m|John, Count of Angoulême|1399|1467|louisorl -|valois|||Another long-term prisoner in England.
charlesang|m|Charles, Count of Angoulême|1459|1496|johnang -|valois|||Father of a king and of a famous writer.
louisesav|f|Louise of Savoy|1476|1531||savoy|Regent of France:1515:1526||Negotiated the Ladies’ Peace of 1529 with Margaret of Austria.
francis1f|m|Francis I|1494|1547|charlesang louisesav|valois|King of France:1515:1547||Invited Leonardo to France and wrestled Henry VIII.
claude|f|Claude of France|1499|1524|louis12 annebr|valois|||The greengage plum is named after her: reine claude.
margnav|f|Marguerite of Navarre|1492|1549|charlesang louisesav|valois|||Wrote the Heptaméron and sheltered reformers.
henrinav|m|Henry II of Navarre|1503|1555|||King of Navarre:1517:1555||King of what was left of a mountain kingdom.
jeanne|f|Jeanne d’Albret|1528|1572|henrinav margnav||Queen of Navarre:1555:1572||Leader of France’s Protestants.
antoine|m|Antoine of Bourbon|1518|1562||bourb||died of wounds|Changed religion several times.
cosimo|m|Cosimo de’ Medici|1389|1464||medici|||A banker who ran Florence without holding the job.
pierog|m|Piero the Gouty|1416|1469|cosimo -|medici|||Ruled five years, mostly from bed.
lorenzo|m|Lorenzo the Magnificent|1449|1492|pierog -|medici|||Poet, diplomat and the man who took in the young Michelangelo.
piero2|m|Piero the Unfortunate|1472|1503|lorenzo -|medici||drowned|Lost Florence within two years.
lorenzo2|m|Lorenzo, Duke of Urbino|1492|1519|piero2 -|medici|||Machiavelli dedicated The Prince to him.
cathmed|f|Catherine de’ Medici|1519|1589|lorenzo2 -|medici|Regent of France:1560:1563||Orphaned at three weeks, then mother of three kings and two queens through 30 years of civil war.
henri2|m|Henry II of France|1519|1559|francis1f claude|valois|King of France:1547:1559|jousting accident|A splinter from a lance went through his visor.
charles9|m|Charles IX|1550|1574|henri2 cathmed|valois|King of France:1560:1574||King during the St Bartholomew’s Day massacre.
henry3f|m|Henry III of France|1551|1589|henri2 cathmed|valois|King of France:1574:1589|assassinated|Left the throne of Poland by night to take this one. The last Valois.
elizval|f|Elisabeth of Valois|1545|1568|henri2 cathmed|valois||childbirth|Philip II’s third wife, and the one he loved best.
margval|f|Margaret of Valois|1553|1615|henri2 cathmed|valois|||Her wedding was followed within days by a massacre. She wrote lively memoirs.
henry4f|m|Henry IV of France|1553|1610|antoine jeanne|bourb|King of France:1589:1610|assassinated|Swapped religion to end a civil war, and then granted tolerance.
=henry4f margval
fmed|m|Francesco I de’ Medici|1541|1587||medici|Grand Duke of Tuscany:1574:1587||Preferred his laboratory to his duchy.
joanau|f|Joanna of Austria|1547|1578|ferd1 annab|habs|||A courtyard in Florence was painted with Austrian towns to cheer her up.
marmed|f|Marie de’ Medici|1575|1642|fmed joanau|medici|Regent of France:1610:1617||Had Rubens paint her life story in 24 pictures. Her son exiled her.
louis13|m|Louis XIII|1601|1643|henry4f marmed|bourb|King of France:1610:1643||Left the ruling to Cardinal Richelieu.
isabbou|f|Elisabeth of France, Queen of Spain|1602|1644|henry4f marmed|bourb|||Swapped at the border for her brother’s bride.
louis14|m|Louis XIV|1638|1715|louis13 anneau|bourb|King of France:1643:1715||Reigned 72 years. He outlived his son and his grandson.
philo|m|Philippe, Duke of Orléans|1640|1701|louis13 anneau|bourb|||Won a battle so well that his brother never gave him another.
liselotte|f|Liselotte of the Palatinate|1652|1722|karllud -|wittel|||Wrote about 60000 letters, very few of them polite about Versailles.
elischo|f|Élisabeth Charlotte of Orléans|1676|1744|philo liselotte|bourb|||Grandmother of Marie Antoinette.
regent|m|Philippe II, Regent of France|1674|1723|philo liselotte|bourb|Regent of France:1715:1723||Moved the government back to Paris and enjoyed it.
louiso1|m|Louis, Duke of Orléans (the Pious)|1703|1752|regent -|bourb|||Retired to an abbey.
louiso2|m|Louis Philippe, Duke of Orléans|1725|1785|louiso1 -|bourb|||Lived for the theatre.
egalite|m|Philippe Égalité|1747|1793|louiso2 -|bourb||executed|Voted for his cousin the king’s death, and followed him within the year.
louisphil|m|Louis-Philippe|1773|1850|egalite -|bourb|King of the French:1830:1848||Taught in a school in Switzerland while in exile. The Citizen King left for England as “Mr Smith”.
leoporl|f|Louise of Orléans|1812|1850|louisphil -|bourb|||The first queen of the Belgians.
louisdau|m|Louis, the Grand Dauphin|1661|1711|louis14 mariats|bourb|||Son of a king and father of a king, and never king.
louisbur|m|Louis, Duke of Burgundy|1682|1712|louisdau -|bourb|||Measles killed him, his wife and his eldest son within weeks.
louis15|m|Louis XV|1710|1774|louisbur -|bourb|King of France:1715:1774||Saved from the doctors by his governess, who locked the door.
louisf|m|Louis, Dauphin of France|1729|1765|louis15 -|bourb|||Father of three kings.
louis16|m|Louis XVI|1754|1793|louisf -|bourb|King of France:1774:1792|executed|Loved locks, maps and hunting.
louis17|m|Louis XVII|1785|1795|louis16 marieant|bourb||died in prison|Never reigned. DNA tests on his heart in 2000 ended two centuries of impostors.
louis18|m|Louis XVIII|1755|1824|louisf -|bourb|King of France:1814:1824||The last French monarch to die on the throne.
charles10|m|Charles X|1757|1836|louisf -|bourb|King of France:1824:1830||Learnt nothing and was thrown out.
#hab|Habsburgs, Castile and Spain|They married for land until they were marrying their nieces.|gaunt constc charles2 maryqs louis14 isabbou philo elischo elizval napoleon henri2
juan1c|m|John I of Castile|1358|1390||trast|King of Castile:1379:1390|accident|Lost his claim to Portugal in one battle.
cathlan|f|Catherine of Lancaster|1373|1418|gaunt constc|trast|Regent of Castile:1406:1418||John of Gaunt’s daughter settled the war over Castile by marrying into it.
enrique3|m|Henry III of Castile|1379|1406|juan1c -|trast|King of Castile:1390:1406||Began the conquest of the Canary Islands.
juan2c|m|John II of Castile|1405|1454|enrique3 cathlan|trast|King of Castile:1406:1454||Loved poetry and left the work to a favourite.
ferd1a|m|Ferdinand I of Aragon|1380|1416|juan1c -|trast|King of Aragon:1412:1416||Chosen by a committee of nine.
juan2a|m|John II of Aragon|1398|1479|ferd1a -|trast|King of Aragon:1458:1479||Had his cataracts operated on at 70, and it worked.
isab1|f|Isabella I of Castile|1451|1504|juan2c -|trast|Queen of Castile:1474:1504||Chose her own husband, funded Columbus, and expelled Spain’s Jews.
ferd2|m|Ferdinand II of Aragon|1452|1516|juan2a -|trast|King of Aragon:1479:1516||Isabella’s second cousin. He disguised himself as a mule driver to get to the wedding.
joanna|f|Joanna of Castile|1479|1555|ferd2 isab1|trast|Queen of Castile:1504:1555||Shut away for 46 years while her father and then her son ruled. How ill she really was is still argued over.
mariaar|f|Maria of Aragon|1482|1517|ferd2 isab1|trast|||Married the king of Portugal after her elder sister died.
manuel1|m|Manuel I of Portugal|1469|1521||aviz|King of Portugal:1495:1521||Sent Vasco da Gama to India.
john3p|m|John III of Portugal|1502|1557|manuel1 mariaar|aviz|King of Portugal:1521:1557||Outlived all ten of his children.
fred3|m|Frederick III|1415|1493||habs|Holy Roman Emperor:1452:1493||Wrote A.E.I.O.U. on everything he owned, and never said clearly what it meant.
max1|m|Maximilian I|1459|1519|fred3 -|habs|Holy Roman Emperor:1493:1519||Always broke, and won more by weddings than wars.
charlesb|m|Charles the Bold of Burgundy|1433|1477||||killed in battle|The richest duke in Europe died in the snow at Nancy.
maryb|f|Mary of Burgundy|1457|1482|charlesb -||Duchess of Burgundy:1477:1482|riding accident|The greatest heiress of her day brought the Netherlands to the Habsburgs.
philiph|m|Philip the Handsome|1478|1506|max1 maryb|habs|King of Castile:1506:1506||King of Castile for a few months.
charles5|m|Charles V|1500|1558|philiph joanna|habsp|King of Spain:1516:1556;Holy Roman Emperor:1519:1556||Inherited so much from four grandparents that he spent a quarter of his reign travelling. He retired to a monastery.
isabp|f|Isabella of Portugal|1503|1539|manuel1 mariaar|aviz||childbirth|Charles V’s first cousin. He wore black for the rest of his life.
ferd1|m|Ferdinand I|1503|1564|philiph joanna|habs|Holy Roman Emperor:1556:1564||Born in Spain, and founder of the Austrian line.
annab|f|Anna of Bohemia and Hungary|1503|1547||jagi|||Brought two kingdoms and 15 children.
cathau|f|Catherine of Austria|1507|1578|philiph joanna|habs|||Grew up locked in with her mother Joanna.
mariamp|f|Maria Manuela of Portugal|1527|1545|john3p cathau|aviz||childbirth|Double first cousin of her husband.
philip2|m|Philip II of Spain|1527|1598|charles5 isabp|habsp|King of Spain:1556:1598||Married a cousin, a cousin, a Valois and a niece. He sent the Armada against his former sister-in-law.
=philip2 mary1
doncarlos|m|Don Carlos|1545|1568|philip2 mariamp|habsp||died locked up|Had only four great-grandparents instead of eight.
=philip2 elizval
mariaau|f|Maria of Austria|1528|1603|charles5 isabp|habsp|||Married her first cousin and had 16 children.
max2|m|Maximilian II|1527|1576|ferd1 annab|habs|Holy Roman Emperor:1564:1576||Kept everybody guessing about his religion.
annaau|f|Anna of Austria, Queen of Spain|1549|1580|max2 mariaau|habs|||Philip II’s fourth wife, and his niece.
philip3|m|Philip III of Spain|1578|1621|philip2 annaau|habsp|King of Spain:1598:1621||God gave him many kingdoms, his father said, and not the ability to rule them.
charlesst|m|Charles II of Inner Austria|1540|1590|ferd1 annab|habs|||Founded the stud farm at Lipizza.
annabav|f|Anna of Austria, Duchess of Bavaria|1528|1590|ferd1 annab|habs|||Her daughter married her brother.
mariabav|f|Maria Anna of Bavaria|1551|1608|- annabav|wittel|||Married her uncle and had 15 children.
margau|f|Margaret of Austria|1584|1611|charlesst mariabav|habs||childbirth|Queen of Spain, and a rival to her husband’s favourite.
ferd2e|m|Ferdinand II, Emperor|1578|1637|charlesst mariabav|habs|Holy Roman Emperor:1619:1637||His quarrel with Bohemia became the Thirty Years War.
anneau|f|Anne of Austria|1601|1666|philip3 margau|habsp|Regent of France:1643:1651||The queen in The Three Musketeers, and mother of Louis XIV.
mariaann|f|Maria Anna of Spain|1606|1646|philip3 margau|habsp|||Nearly married Charles I of England.
philip4|m|Philip IV of Spain|1605|1665|philip3 margau|habsp|King of Spain:1621:1665||Painted again and again by Velázquez.
=philip4 isabbou
ferd3|m|Ferdinand III|1608|1657|ferd2e -|habs|Holy Roman Emperor:1637:1657||Ended the Thirty Years War, and wrote good music.
marianaau|f|Mariana of Austria|1634|1696|ferd3 mariaann|habs|Regent of Spain:1665:1675||Engaged to a prince who died, so she married his father, her uncle.
mariats|f|Maria Theresa of Spain|1638|1683|philip4 isabbou|habsp|||Married Louis XIV, her cousin on both sides.
margter|f|Margarita Teresa|1651|1673|philip4 marianaau|habsp|||The little girl in the middle of Velázquez’s Las Meninas. She married her uncle.
charles2s|m|Charles II of Spain|1661|1700|philip4 marianaau|habsp|King of Spain:1665:1700||Badly disabled from birth and the last of his line. Generations of cousin marriage are the likely reason.
leopold1|m|Leopold I|1640|1705|ferd3 mariaann|habs|Holy Roman Emperor:1658:1705||Saw Vienna survive the Turkish siege of 1683.
=leopold1 margter
eleonore|f|Eleonore of Neuburg|1655|1720||habs|||Leopold’s third wife.
joseph1|m|Joseph I|1678|1711|leopold1 eleonore|habs|Holy Roman Emperor:1705:1711||Died of smallpox at 32.
charles6|m|Charles VI|1685|1740|leopold1 eleonore|habs|Holy Roman Emperor:1711:1740||Spent 27 years getting Europe to promise to accept his daughter. It did not.
marth|f|Maria Theresa|1717|1780|charles6 -|habs|Ruler of Austria and Hungary:1740:1780||Took over at 23 with four enemies at the door, and had 16 children along the way.
leoplor|m|Leopold of Lorraine|1679|1729||habs|||Duke of a small country between two large ones.
francis1|m|Francis I, Emperor|1708|1765|leoplor elischo|habs|Holy Roman Emperor:1745:1765||Swapped Lorraine for a wife. He was the business brain of the family.
joseph2|m|Joseph II|1741|1790|francis1 marth|habs|Holy Roman Emperor:1765:1790||Freed the serfs, tolerated religions and told Mozart that there were too many notes, by legend.
leopold2|m|Leopold II, Emperor|1747|1792|francis1 marth|habs|Holy Roman Emperor:1790:1792||In Tuscany he was the first ruler in modern Europe to abolish the death penalty.
marieant|f|Marie Antoinette|1755|1793|francis1 marth|habs||executed|Sent to France at 14. She never said the line about cake. Mary, Queen of Scots was an ancestor.
=louis16 marieant
francis2e|m|Francis II, Emperor|1768|1835|leopold2 -|habs|Emperor:1792:1835||Closed down the Holy Roman Empire after a thousand years.
marielou|f|Marie Louise|1791|1847|francis2e -|habs|||Handed to her family’s worst enemy, and found that she liked him.
napoleon|m|Napoleon Bonaparte|1769|1821||napol|Emperor of the French:1804:1815||Divorced Josephine for an heir with proper ancestors.
josephine|f|Empress Josephine|1763|1814||napol|||From Martinique. Napoleon left her, and her descendants sit on the thrones of Sweden, Norway, Denmark, Belgium and Luxembourg.
=napoleon josephine
napoleon2|m|Napoleon II|1811|1832|napoleon marielou|napol|||King of Rome at birth, and a prisoner of his grandfather’s court.
ferdau|m|Ferdinand I of Austria|1793|1875|francis2e -|habs|Emperor of Austria:1835:1848||Epileptic, gentle and thought incapable. He spoke five languages.
franzk|m|Franz Karl|1802|1878|francis2e -|habs|||Persuaded by his wife to let their son be emperor.
max1bav|m|Maximilian I of Bavaria|1756|1825||wittel|King of Bavaria:1806:1825||Got a crown from Napoleon.
sophiebav|f|Sophie of Bavaria|1805|1872|max1bav -|wittel|||Called the only man at court.
ludovika|f|Ludovika of Bavaria|1808|1892|max1bav -|wittel|||Thought that she had married the least of the sisters.
franzjos|m|Franz Joseph|1830|1916|franzk sophiebav|habs|Emperor of Austria:1848:1916||Lost a brother, a son, a wife and an heir to violent deaths, and got up at four each morning.
sisi|f|Empress Elisabeth (Sisi)|1837|1898|- ludovika|wittel||assassinated|Franz Joseph’s first cousin. He was meant to marry her sister.
maxmex|m|Maximilian of Mexico|1832|1867|franzk sophiebav|habs|Emperor of Mexico:1864:1867|executed|Talked into a throne that nobody in Mexico had offered.
rudolf|m|Crown Prince Rudolf|1858|1889|franzjos sisi|habs|||Died at Mayerling with Mary Vetsera, and the court hid what had happened.
karlludw|m|Karl Ludwig|1833|1896|franzk sophiebav|habs|||Heir for seven years.
franzferd|m|Franz Ferdinand|1863|1914|karlludw -|habs||assassinated|His murder in Sarajevo started the First World War.
otto|m|Otto Franz|1865|1906|karlludw -|habs|||The scandalous brother.
karl1|m|Karl I|1887|1922|otto -|habs|Emperor of Austria:1916:1918||The last emperor tried to make peace in secret.
#bbs|Bourbons of Spain|Louis XIV’s grandson crossed the Pyrenees in 1700, and the family has been leaving and coming back ever since.|louisdau louis14 mariats alf13 juanb juanc sofia felipe6 letizia leonor viceug
philip5|m|Philip V|1683|1746|louisdau -|bourbs|King of Spain:1700:1746||A great-grandson of Philip IV. Deep depression lifted only when the castrato Farinelli sang to him.
elisfar|f|Elisabeth Farnese|1692|1766||bourbs|||Fought half of Europe to find thrones for her sons.
ferd6|m|Ferdinand VI|1713|1759|philip5 -|bourbs|King of Spain:1746:1759||Kept Spain out of wars.
charles3s|m|Charles III of Spain|1716|1788|philip5 elisfar|bourbs|King of Spain:1759:1788||Dug up Pompeii as king of Naples, then rebuilt Madrid.
charles4s|m|Charles IV of Spain|1748|1819|charles3s -|bourbs|King of Spain:1788:1808||Painted with his family by Goya, not kindly.
marialp|f|Maria Luisa of Parma|1751|1819||bourbs|||Her husband’s first cousin.
ferd7|m|Ferdinand VII|1784|1833|charles4s marialp|bourbs|King of Spain:1808:1833||Lost an empire and tore up a constitution, twice.
mariacr|f|Maria Christina of Naples|1806|1878||bourbn|Regent of Spain:1833:1840||Ferdinand’s fourth wife, and his niece.
franpaula|m|Francisco de Paula|1794|1865|charles4s marialp|bourbs|||As a boy, his removal by the French set off the Madrid rising of 1808.
isab2|f|Isabella II|1830|1904|ferd7 mariacr|bourbs|Queen of Spain:1833:1868||Queen at three, and married at 16 to her double first cousin.
franasis|m|Francisco de Asís|1822|1902|franpaula -|bourbs|||A husband chosen because no other country objected.
alf12|m|Alfonso XII|1857|1885|franasis isab2|bourbs|King of Spain:1874:1885||A cadet at Sandhurst when he was called back.
mariacrau|f|Maria Christina of Austria|1858|1929||habs|Regent of Spain:1885:1902||Pregnant when the king died, she held the throne for an unborn child.
#rom|Romanovs, Prussians and Orange|A Russian boy, a drill sergeant and a Dutch stadtholder, all joined in the end.|wm3 chr9 louisehk alixh dagmar vicky annehan sophdorp wm1n annap wm1g
mikhail|m|Michael I of Russia|1596|1645||romanov|Tsar of Russia:1613:1645||Found hiding in a monastery at 16, and elected tsar.
alexis|m|Alexis|1629|1676|mikhail -|romanov|Tsar of Russia:1645:1676||Reformed the church and split it.
mariamil|f|Maria Miloslavskaya|1624|1669||romanov|||The first wife, with 13 children.
natalia|f|Natalia Naryshkina|1651|1694||romanov|||Brought up in a house that owned mirrors and telescopes.
sophiaa|f|Sophia Alekseyevna|1657|1704|alexis mariamil|romanov|Regent of Russia:1682:1689||Whispered answers to her brothers through a hole in the back of the double throne.
ivan5|m|Ivan V|1666|1696|alexis mariamil|romanov|Co-tsar of Russia:1682:1696||Shared the throne, and little else, with Peter.
peter1|m|Peter the Great|1672|1725|alexis natalia|romanov|Emperor of Russia:1682:1725||Over two metres tall. He worked in a Dutch shipyard under a false name.
eudoxial2|f|Eudoxia Lopukhina|1669|1731||romanov|||Sent to a convent when Peter tired of her.
alexeip|m|Tsarevich Alexei|1690|1718|peter1 eudoxial2|romanov||died in prison|Ran away from his father, was tricked home, and died after torture.
cath1|f|Catherine I|1684|1727||romanov|Empress of Russia:1725:1727||An orphaned servant taken in war who became empress.
annai|f|Anna of Russia|1693|1740|ivan5 -|romanov|Empress of Russia:1730:1740||Had an ice palace built for a cruel joke of a wedding.
peter2|m|Peter II|1715|1730|alexeip -|romanov|Emperor of Russia:1727:1730||Died of smallpox on the day he was due to be married.
elizr|f|Elizabeth of Russia|1709|1762|peter1 cath1|romanov|Empress of Russia:1741:1762||Took power at the head of the guards. She owned about 15000 dresses.
annapet|f|Anna Petrovna|1708|1728|peter1 cath1|romanov|||Died after giving birth to a future tsar.
karlfh|m|Charles Frederick of Holstein-Gottorp|1700|1739||oldenb|||From here on the Romanovs are Oldenburgs in the male line.
peter3|m|Peter III|1728|1762|karlfh annapet|romanov|Emperor of Russia:1762:1762|murdered|Adored Prussia. His wife removed him after six months.
cath2|f|Catherine the Great|1729|1796||romanov|Empress of Russia:1762:1796||A German princess and Peter’s second cousin. She taught herself Russian at night, took the throne and doubled the art collection every few years.
paul1|m|Paul I|1754|1801|peter3 cath2|romanov|Emperor of Russia:1796:1801|murdered|Changed the law so that no woman could rule again.
mariaf|f|Maria Feodorovna (Sophie Dorothea)|1759|1828||romanov|||Had ten children and a talent for carving ivory.
alex1|m|Alexander I|1777|1825|paul1 mariaf|romanov|Emperor of Russia:1801:1825||Beat Napoleon. Some believed that he faked his death to become a hermit.
nich1|m|Nicholas I|1796|1855|paul1 mariaf|romanov|Emperor of Russia:1825:1855||Began with a revolt and ended in the Crimean War.
charpr|f|Charlotte of Prussia|1798|1860|fw3 -|hohenz|||A happy marriage in a gold cage.
alex2|m|Alexander II|1818|1881|nich1 charpr|romanov|Emperor of Russia:1855:1881|assassinated|Freed 23 million serfs, and was killed by a bomb on the day he approved a step towards a parliament.
marhesse|f|Maria of Hesse|1824|1880||romanov|||Founded the Russian Red Cross.
alex3|m|Alexander III|1845|1894|alex2 marhesse|romanov|Emperor of Russia:1881:1894||Could bend a poker, and gave his wife the first Fabergé egg.
=alex3 dagmar
nich2|m|Nicholas II|1868|1918|alex3 dagmar|romanov|Emperor of Russia:1894:1917|executed|First cousin of George V, and married to a first cousin of George V.
alexein|m|Alexei|1904|1918|nich2 alixh|romanov||executed|Haemophilia came to him from Victoria through his mother.
anastasia|f|Anastasia|1901|1918|nich2 alixh|romanov||executed|The one people hoped had escaped. DNA settled it in the 1990s and 2000s.
fwi|m|Frederick William I|1688|1740||hohenz|King in Prussia:1713:1740||Collected very tall soldiers.
fredgr|m|Frederick the Great|1712|1786|fwi sophdorp|hohenz|King of Prussia:1740:1786||Forced to watch his best friend’s execution at 18. He wrote over 100 flute sonatas.
augwm|m|Augustus William of Prussia|1722|1758|fwi sophdorp|hohenz|||His childless brother’s heir.
fw2|m|Frederick William II|1744|1797|augwm -|hohenz|King of Prussia:1786:1797||Played the cello well enough for Mozart and Haydn to write for him.
fw3|m|Frederick William III|1770|1840|fw2 -|hohenz|King of Prussia:1797:1840||Shy, and married to the most admired queen in Europe.
wilhpr|f|Wilhelmina of Prussia|1751|1820|augwm -|hohenz|||Stopped by rebels on a Dutch road, for which her brother sent an army.
wm4o|m|William IV of Orange|1711|1751||orange|Stadtholder of the Netherlands:1747:1751||The first stadtholder of all seven provinces.
wm5|m|William V of Orange|1748|1806|wm4o annehan|orange|Stadtholder of the Netherlands:1751:1795||Left for England in a fishing boat.
#pyr|The pyramid builders|Four generations of one family built the largest pyramids in the world. Dates this early can be out by decades.|
sneferu|m|Sneferu|-2640|-2589||oldk|Pharaoh of Egypt:-2613:-2589||Built three huge pyramids while working out how. One changes angle halfway up.
hetep1|f|Hetepheres I|-2635|-2570||oldk|||Her gilded bed and carrying chair were found; her body was not.
khufu|m|Khufu|-2620|-2566|sneferu hetep1|oldk|Pharaoh of Egypt:-2589:-2566||Built the Great Pyramid. The only certain portrait of him is seven centimetres tall.
ankhhaf|m|Ankhhaf|-2610|-2540|sneferu -|oldk|||Vizier and overseer of works, known for a strikingly lifelike bust.
meritites|f|Meritites I|-2618|-2550||oldk|||Khufu’s wife, and probably his half-sister.
henutsen|f|Henutsen|-2612|-2540||oldk|||Has one of the three small pyramids beside Khufu’s.
kawab|m|Kawab|-2600|-2567|khufu meritites|oldk|||The crown prince died before his father.
djedefre|m|Djedefre|-2598|-2558|khufu -|oldk|Pharaoh of Egypt:-2566:-2558||The first to call himself Son of Ra. He built away from Giza.
hetep2|f|Hetepheres II|-2597|-2510|khufu -|oldk|||Married two of her brothers, and outlived nearly everybody.
=djedefre hetep2
khafre|m|Khafre|-2592|-2532|khufu henutsen|oldk|Pharaoh of Egypt:-2558:-2532||Built the second pyramid at Giza, and very probably the Sphinx.
meresankh|f|Meresankh III|-2572|-2520|kawab hetep2|oldk|||Her painted tomb is one of the loveliest at Giza.
=khafre meresankh
khamer1|f|Khamerernebty I|-2588|-2525||oldk|||Mother of Menkaure.
menkaure|m|Menkaure|-2565|-2503|khafre khamer1|oldk|Pharaoh of Egypt:-2532:-2503||The third Giza pyramid. His sarcophagus sank with a ship in 1838.
shepses|m|Shepseskaf|-2540|-2498|menkaure -|oldk|Pharaoh of Egypt:-2503:-2498||Gave up on pyramids and built a giant bench.
#egy|Hatshepsut, Tutankhamun and Ramesses|Kings often married their sisters, as the gods did. Mummies and DNA have settled some old arguments and started others.|
senakht|m|Senakhtenre Ahmose|-1605|-1560||e17|Pharaoh at Thebes:-1561:-1560||A king known mostly from a doorway found in 2012.
tetisheri|f|Tetisheri|-1600|-1530||e17|||A commoner, honoured by her grandson as the grandmother of the dynasty.
tao|m|Seqenenre Tao|-1585|-1555|senakht tetisheri|e17|Pharaoh at Thebes:-1560:-1555|killed in battle|His skull carries wounds that match foreign axes.
ahhotep|f|Ahhotep|-1583|-1525|senakht tetisheri|e17|||Held the army together after her husband’s death, and was buried with golden flies, a medal for bravery.
kamose|m|Kamose|-1575|-1550||e17|Pharaoh at Thebes:-1555:-1550||Raided to the gates of the Hyksos capital. Whose son he was is uncertain.
ahmose1|m|Ahmose I|-1560|-1525|tao ahhotep|e18|Pharaoh of Egypt:-1550:-1525||Threw out the Hyksos and reunited Egypt.
ahmnef|f|Ahmose-Nefertari|-1562|-1495|tao ahhotep|e18|||Worshipped as a goddess for centuries by the men who dug the royal tombs.
amen1|m|Amenhotep I|-1541|-1504|ahmose1 ahmnef|e18|Pharaoh of Egypt:-1525:-1504||His mummy was so prettily garlanded that for years nobody would unwrap it.
thut1|m|Thutmose I|-1535|-1492||e18|Pharaoh of Egypt:-1504:-1492||A soldier with no known royal father. The first king buried in the Valley of the Kings, or close to it.
ahmoseq|f|Queen Ahmose|-1530|-1480||e18|||Mother of Hatshepsut.
mutnof|f|Mutnofret|-1528|-1480||e18|||A lesser wife whose son became king.
thut2|m|Thutmose II|-1510|-1479|thut1 mutnof|e18|Pharaoh of Egypt:-1492:-1479||Married his half-sister. His own tomb was identified only in 2025.
hatsh|f|Hatshepsut|-1507|-1458|thut1 ahmoseq|e18|Pharaoh of Egypt:-1479:-1458||Regent, and then king, with the false beard to match. Her stepson later had her name chiselled away.
neferure|f|Neferure|-1491|-1468|thut2 hatsh|e18|||Taught by her mother’s favourite, the architect Senenmut.
iset|f|Iset|-1500|-1450||e18|||A minor wife who gave the king his only son.
thut3|m|Thutmose III|-1481|-1425|thut2 iset|e18|Pharaoh of Egypt:-1479:-1425||King at two and commander at 24. He took the empire to its largest size.
meryt|f|Merytre-Hatshepsut|-1470|-1415||e18|||Not a daughter of the famous Hatshepsut, despite the name.
amen2|m|Amenhotep II|-1445|-1400|thut3 meryt|e18|Pharaoh of Egypt:-1427:-1400||Said that nobody else was strong enough to draw his bow.
tiaa|f|Tiaa|-1440|-1385||e18|||Made a great queen only by her son.
thut4|m|Thutmose IV|-1420|-1390|amen2 tiaa|e18|Pharaoh of Egypt:-1400:-1390||The Sphinx promised him the throne in a dream if he would clear away the sand.
mutem|f|Mutemwiya|-1420|-1370||e18|||Shown being visited by the god Amun, to explain her son.
amen3|m|Amenhotep III|-1403|-1353|thut4 mutem|e18|Pharaoh of Egypt:-1390:-1353||The richest reign of all, in peace, with about 250 statues of himself still surviving.
yuya|m|Yuya|-1430|-1370||e18|||A chariot officer whose tomb was the best preserved until his great-grandson’s was opened.
thuya|f|Thuya|-1428|-1365||e18|||Her golden mask and her chairs are in Cairo.
tiye|f|Tiye|-1398|-1338|yuya thuya|e18|||A commoner whom foreign kings wrote to directly. A lock of her hair was buried with Tutankhamun.
akhen|m|Akhenaten|-1378|-1336|amen3 tiye|e18|Pharaoh of Egypt:-1353:-1336||Closed the temples, moved the capital and worshipped only the sun’s disc.
nefert|f|Nefertiti|-1370|-1330||e18|||Shown smiting enemies like a king. She may have reigned briefly after her husband.
younger|f|The Younger Lady|-1372|-1338|amen3 tiye|e18|||Name unknown. DNA published in 2010 pointed to this mummy as Tutankhamun’s mother, and his father’s full sister.
meritat|f|Meritaten|-1356|-1334|akhen nefert|e18|||The eldest of six daughters.
ankhes|f|Ankhesenamun|-1348|-1322|akhen nefert|e18|||Tutankhamun’s half-sister and wife. A desperate letter asking the Hittites for a husband was probably hers.
tut|m|Tutankhamun|-1341|-1323|akhen younger|e18|Pharaoh of Egypt:-1332:-1323||King at about nine, dead at about 18, and forgotten so well that his tomb survived until 1922.
=tut ankhes
ay|m|Ay|-1390|-1319||e18|Pharaoh of Egypt:-1323:-1319||An old courtier, perhaps Tiye’s brother, who took the throne after Tutankhamun.
horem|m|Horemheb|-1365|-1292||e18|Pharaoh of Egypt:-1319:-1292||A general who wiped out the memory of the four kings before him.
rames1|m|Ramesses I|-1350|-1290||rame|Pharaoh of Egypt:-1292:-1290||Horemheb’s vizier. His mummy spent over a century in a museum at Niagara Falls.
sitre|f|Sitre|-1345|-1280||rame|||The first queen buried in the Valley of the Queens.
seti1|m|Seti I|-1323|-1279|rames1 sitre|rame|Pharaoh of Egypt:-1290:-1279||The deepest and most beautiful tomb in the valley.
tuya|f|Tuya|-1322|-1258||rame|||Wrote to the Hittite queen after the peace treaty.
rames2|m|Ramesses II|-1303|-1213|seti1 tuya|rame|Pharaoh of Egypt:-1279:-1213||Reigned 66 years. In 1976 his mummy was flown to Paris for treatment.
nefertari|f|Nefertari|-1300|-1255||rame|||Has a temple of her own at Abu Simbel, at the same scale as the king.
isetnof|f|Isetnofret|-1299|-1250||rame|||The other great wife. Her son inherited in the end.
amunher|m|Amun-her-khepeshef|-1284|-1254|rames2 nefertari|rame|||The first crown prince of many.
meritam|f|Meritamen|-1280|-1220|rames2 nefertari|rame|||The White Queen of a famous statue.
khaem|m|Khaemwaset|-1281|-1224|rames2 isetnof|rame|||Restored the pyramids and labelled them. He is sometimes called the first Egyptologist.
bintan|f|Bintanath|-1282|-1215|rames2 isetnof|rame|||Became her own father’s queen, at least in title.
merne|m|Merneptah|-1273|-1203|rames2 isetnof|rame|Pharaoh of Egypt:-1213:-1203||The thirteenth son. He was about 60 when he finally got his turn.
seti2|m|Seti II|-1240|-1197|merne -|rame|Pharaoh of Egypt:-1203:-1197||Fought a rival, perhaps his own son, for the south.
twosret|f|Twosret|-1235|-1189||rame|Pharaoh of Egypt:-1191:-1189||The last queen to reign as pharaoh for over a thousand years.
=seti2 twosret
setnakht|m|Setnakhte|-1240|-1186||rame|Pharaoh of Egypt:-1189:-1186||Started the next dynasty. How he was related to the last one is unknown.
rames3|m|Ramesses III|-1217|-1155|setnakht -|rame|Pharaoh of Egypt:-1186:-1155|murdered|Stopped the Sea Peoples. A scan in 2012 showed that his throat had been cut.
isetta|f|Iset Ta-Hemdjert|-1210|-1140||rame|||Mother of a later king.
tiyep|f|Tiye, the plotter|-1205|-1155||rame|||Wanted her own son on the throne. The trial record survives.
pentaw|m|Pentawere|-1178|-1155|rames3 tiyep|rame||condemned to death|The prince at the centre of the plot.
rames4|m|Ramesses IV|-1188|-1149|rames3 -|rame|Pharaoh of Egypt:-1155:-1149||Punished his father’s killers and prayed for a long reign. He got six years.
rames5|m|Ramesses V|-1170|-1145|rames4 -|rame|Pharaoh of Egypt:-1149:-1145||His face is marked, probably by smallpox.
rames6|m|Ramesses VI|-1185|-1137|rames3 isetta|rame|Pharaoh of Egypt:-1145:-1137||The builders of his tomb piled rubble over Tutankhamun’s door, and so saved it.
#pto|Cleopatra and the Ptolemies|Nearly everyone is called Ptolemy, Cleopatra, Berenice or Arsinoe, and most of them married each other.|ptol12 cleo caesarion caesar antony selene
lagus|m|Lagus|-395|-320||ptol|||A Macedonian officer. Rumour said that the real father was Philip II.
ptol1|m|Ptolemy I Soter|-367|-282|lagus -|ptol|King of Egypt:-305:-282||Alexander’s boyhood friend. He stole the conqueror’s body and founded the Library.
bere1|f|Berenice I|-340|-275||ptol|||Came to Egypt with the wife and stayed as the wife.
eurydice|f|Eurydice|-345|-287||ptol|||The one she replaced.
keraunos|m|Ptolemy Keraunos|-319|-279|ptol1 eurydice|ptol|King of Macedon:-281:-279|killed in battle|The name means Thunderbolt. Passed over in Egypt, he murdered his way to Macedon.
magas|m|Magas of Cyrene|-317|-250|- bere1|ptol|King of Cyrene:-276:-250||Received Buddhist envoys, according to Ashoka’s pillars.
arsi2|f|Arsinoe II|-316|-268|ptol1 bere1|ptol|Queen of Egypt:-279:-268||Queen three times. Her last husband was her full brother.
=keraunos arsi2
ptol2|m|Ptolemy II Philadelphus|-308|-246|ptol1 bere1|ptol|King of Egypt:-282:-246||The nickname means “sibling-loving”. He finished the Lighthouse of Alexandria.
arsi1|f|Arsinoe I|-305|-248||ptol|||Banished for plotting when her husband’s sister arrived.
=ptol2 arsi2
ptol3|m|Ptolemy III Euergetes|-280|-222|ptol2 arsi1|ptol|King of Egypt:-246:-222||Marched as far as Babylon. He took books from every ship in port and kept the originals.
bere2|f|Berenice II|-267|-221|magas -|ptol||murdered|Cut off her hair for her husband’s safe return. Astronomers found it in the sky.
ptol4|m|Ptolemy IV Philopator|-244|-204|ptol3 bere2|ptol|King of Egypt:-222:-204||Had a ship built for 4000 rowers that hardly moved.
arsi3|f|Arsinoe III|-246|-204|ptol3 bere2|ptol||murdered|Rallied the troops at Raphia, and was killed by courtiers.
ptol5|m|Ptolemy V Epiphanes|-210|-180|ptol4 arsi3|ptol|King of Egypt:-204:-180||The Rosetta Stone is a thank-you note from his priests.
antio3|m|Antiochus III the Great|-241|-187||seleu|Seleucid king:-223:-187|killed|Married his daughter to the enemy in the hope of a spy.
laod3|f|Laodice III|-240|-190||seleu|||A princess of Pontus.
cleo1|f|Cleopatra I|-204|-176|antio3 laod3|ptol|Regent of Egypt:-180:-176||The first Cleopatra in Egypt. She sided with her husband.
ptol6|m|Ptolemy VI Philometor|-186|-145|ptol5 cleo1|ptol|King of Egypt:-180:-145|died of wounds|The decent one.
cleo2|f|Cleopatra II|-185|-116|ptol5 cleo1|ptol|Queen of Egypt:-175:-116||Married both her brothers, and led a rebellion against the second.
ptol8|m|Ptolemy VIII Physcon|-184|-116|ptol5 cleo1|ptol|King of Egypt:-170:-116||“Potbelly”. He married his sister and then her daughter as well, and killed his own son.
cleo3|f|Cleopatra III|-160|-101|ptol6 cleo2|ptol|Queen of Egypt:-141:-101|perhaps murdered|Married her uncle, who was also her stepfather.
=ptol8 cleo2
cleothea|f|Cleopatra Thea|-164|-121|ptol6 cleo2|seleu|Queen of Syria:-125:-121|poisoned|Queen to three Seleucid kings. Her son made her drink the cup that she had poured for him.
ptol9|m|Ptolemy IX Lathyros|-143|-81|ptol8 cleo3|ptol|King of Egypt:-116:-81||“Chickpea”. His mother drove him out in favour of his brother.
ptol10|m|Ptolemy X|-140|-88|ptol8 cleo3|ptol|King of Egypt:-107:-88|killed in battle|Melted down Alexander’s golden coffin to pay his troops.
cleo4|f|Cleopatra IV|-138|-112|ptol8 cleo3|ptol||murdered|Raised her own army after a forced divorce.
=ptol9 cleo4
cleosel|f|Cleopatra Selene of Syria|-135|-69|ptol8 cleo3|ptol||executed|Married two brothers in Egypt and three kings in Syria.
bere3|f|Berenice III|-120|-80|ptol9 cleosel|ptol|Queen of Egypt:-81:-80|murdered|Popular, and killed by her new husband within 19 days. The crowd killed him.
ptol11|m|Ptolemy XI|-105|-80|ptol10 -|ptol|King of Egypt:-80:-80|killed by a crowd|That husband.
=ptol11 bere3
=ptol10 bere3
cleo5|f|Cleopatra V Tryphaena|-95|-57||ptol|||Probably the famous Cleopatra’s mother, but nobody recorded it.
bere4|f|Berenice IV|-77|-55|ptol12 cleo5|ptol|Queen of Egypt:-58:-55|executed|Took the throne while her father was away. He came back.
arsi4|f|Arsinoe IV|-66|-41|ptol12 -|ptol||murdered|Led an army against Caesar, was marched through Rome, and was killed at her sister’s request.
ptol13|m|Ptolemy XIII|-62|-47|ptol12 -|ptol|King of Egypt:-51:-47|drowned|Cleopatra’s brother and first co-ruler, lost in the Nile in his armour.
ptol14|m|Ptolemy XIV|-60|-44|ptol12 -|ptol|King of Egypt:-47:-44|perhaps poisoned|Cleopatra’s other brother, gone soon after her son was born.
#ott|The House of Osman|For two centuries a new sultan had his brothers killed. After that they were shut in the palace instead. Mothers often held the real power.|
ertug|m|Ertuğrul|1200|1281||ottom|||A tribal chief, and more legend than record.
osman1|m|Osman I|1258|1324|ertug -|ottom|Ottoman ruler:1299:1324||Dreamed of a tree growing out of his chest until it shaded the world.
orhan|m|Orhan|1281|1362|osman1 -|ottom|Ottoman ruler:1324:1362||Took Bursa and the first foothold in Europe.
nilufer|f|Nilüfer|1283|1363||ottom|||A Greek bride, by tradition.
murad1|m|Murad I|1326|1389|orhan nilufer|ottom|Sultan:1362:1389|killed after battle|Stabbed on the field of Kosovo.
bayezid1|m|Bayezid I|1360|1403|murad1 -|ottom|Sultan:1389:1402|died in captivity|Called the Thunderbolt. Captured by Timur.
mehmed1|m|Mehmed I|1386|1421|bayezid1 -|ottom|Sultan:1413:1421||Beat three brothers and put the state back together.
murad2|m|Murad II|1404|1451|mehmed1 -|ottom|Sultan:1421:1444;Sultan again:1446:1451||Retired to a life of poetry and was called back to win a battle.
huma|f|Hüma Hatun|1410|1449||ottom|||A slave whose son took Constantinople.
mehmed2|m|Mehmed II the Conqueror|1432|1481|murad2 huma|ottom|Sultan:1444:1446;Sultan again:1451:1481||Took Constantinople at 21, and made it lawful to kill one’s brothers for the peace of the world.
bayezid2|m|Bayezid II|1447|1512|mehmed2 -|ottom|Sultan:1481:1512||Sent ships to bring in the Jews whom Spain had expelled.
cem|m|Cem Sultan|1459|1495|mehmed2 -|ottom||died in captivity|Lost to his brother, and spent 13 years as a valuable guest of knights and popes.
selim1|m|Selim I|1470|1520|bayezid2 -|ottom|Sultan:1512:1520||The Grim. He took Egypt, Syria and the holy cities in two years.
hafsa|f|Hafsa Sultan|1479|1534||ottom|||The first to hold the title of queen mother.
suleiman|m|Suleiman the Magnificent|1494|1566|selim1 hafsa|ottom|Sultan:1520:1566|illness on campaign|Lawgiver, poet and goldsmith. He reached the walls of Vienna.
hurrem|f|Hürrem Sultan (Roxelana)|1504|1558||ottom|||Taken as a slave from what is now Ukraine. The sultan broke all custom, freed her and married her.
mahid|f|Mahidevran|1500|1581||ottom|||Mother of the prince everyone expected to rule.
mustafap|m|Şehzade Mustafa|1515|1553|suleiman mahid|ottom||executed|Strangled in his father’s tent on suspicion of plotting. The army wept.
mihrimah|f|Mihrimah Sultan|1522|1578|suleiman hurrem|ottom|||Adviser to three sultans. She offered to pay for 400 warships.
selim2|m|Selim II|1524|1574|suleiman hurrem|ottom|Sultan:1566:1574||The first sultan who stayed away from the army.
bayezidp|m|Şehzade Bayezid|1525|1561|suleiman hurrem|ottom||executed|Rebelled, fled to Persia and was sold back.
cihangir|m|Şehzade Cihangir|1531|1553|suleiman hurrem|ottom|||Said to have died of grief for Mustafa.
nurbanu|f|Nurbanu Sultan|1525|1583||ottom|||Probably Venetian. She kept her husband’s death secret until her son reached the capital.
murad3|m|Murad III|1546|1595|selim2 nurbanu|ottom|Sultan:1574:1595||Over 100 children. He collected clocks and painted books.
safiye|f|Safiye Sultan|1550|1619||ottom|||Exchanged gifts with Elizabeth I, who sent her a coach.
mehmed3|m|Mehmed III|1566|1603|murad3 safiye|ottom|Sultan:1595:1603||Had 19 brothers killed on one day. The horror helped to end the custom.
handan|f|Handan Sultan|1570|1605||ottom|||Regent in practice for her young son.
ahmed1|m|Ahmed I|1590|1617|mehmed3 handan|ottom|Sultan:1603:1617||Built the Blue Mosque, and spared his brother.
mustafa1|m|Mustafa I|1600|1639|mehmed3 -|ottom|Sultan:1617:1618;Sultan again:1622:1623||Years shut away had broken him. He was made sultan twice and removed twice.
osman2|m|Osman II|1604|1622|ahmed1 -|ottom|Sultan:1618:1622|murdered|Tried to replace his own guards at 17, and they got to him first.
kosem|f|Kösem Sultan|1589|1651||ottom|Regent:1623:1632|murdered|Wife, mother and grandmother of sultans, and the most powerful woman in the empire’s history.
murad4|m|Murad IV|1612|1640|ahmed1 kosem|ottom|Sultan:1623:1640||Banned coffee and tobacco, and walked the streets at night to catch people at it.
ibrahim|m|Ibrahim|1615|1648|ahmed1 kosem|ottom|Sultan:1640:1648|executed|The only male Ottoman left alive in 1640. Everyone alive in the family today descends from him.
turhan|f|Turhan Sultan|1627|1683||ottom|Regent:1651:1656||Won a deadly contest with her mother-in-law, then handed power to a good minister.
mehmed4|m|Mehmed IV|1642|1693|ibrahim turhan|ottom|Sultan:1648:1687||Sultan at six. He was out hunting while Vienna was lost.
suleiman2|m|Suleiman II|1642|1691|ibrahim -|ottom|Sultan:1687:1691||After 40 years shut away, he thought the men at the door had come to kill him. They had come to crown him.
ahmed2|m|Ahmed II|1643|1695|ibrahim -|ottom|Sultan:1691:1695||A calligrapher with a losing war.
gulnus|f|Gülnuş Sultan|1642|1715||ottom|||Born on Crete. She was mother of two sultans.
mustafa2|m|Mustafa II|1664|1703|mehmed4 gulnus|ottom|Sultan:1695:1703||The last to lead his army in person.
ahmed3|m|Ahmed III|1673|1736|mehmed4 gulnus|ottom|Sultan:1703:1730||The Tulip Period: gardens, poetry and the first Turkish printing press.
mahmud1|m|Mahmud I|1696|1754|mustafa2 -|ottom|Sultan:1730:1754||Took back Belgrade, and died in the saddle on his way home from prayers.
osman3|m|Osman III|1699|1757|mustafa2 -|ottom|Sultan:1754:1757||Wore iron-soled shoes so that the women of the palace could hear him coming and keep away.
mustafa3|m|Mustafa III|1717|1774|ahmed3 -|ottom|Sultan:1757:1774||Asked Frederick the Great for the loan of his astrologers.
abdulh1|m|Abdulhamid I|1725|1789|ahmed3 -|ottom|Sultan:1774:1789||Lost Crimea to Catherine the Great.
selim3|m|Selim III|1761|1808|mustafa3 -|ottom|Sultan:1789:1807|murdered|A fine composer who tried to build a modern army.
mustafa4|m|Mustafa IV|1779|1808|abdulh1 -|ottom|Sultan:1807:1808|executed|Ordered his cousin and his brother killed. The brother escaped over the roof.
naksidil|f|Nakşidil Sultan|1768|1817||ottom|||A legend makes her a cousin of Empress Josephine. There is no evidence for it.
mahmud2|m|Mahmud II|1785|1839|abdulh1 naksidil|ottom|Sultan:1808:1839||The one on the roof. He destroyed the Janissaries and swapped turbans for the fez.
abdulm1|m|Abdulmejid I|1823|1861|mahmud2 -|ottom|Sultan:1839:1861||Promised equal rights to all his subjects, and built Dolmabahçe Palace on credit.
abdulaziz|m|Abdulaziz|1830|1876|mahmud2 -|ottom|Sultan:1861:1876||The first sultan to visit western Europe in peace. He died days after being deposed, and how is still disputed.
murad5|m|Murad V|1840|1904|abdulm1 -|ottom|Sultan:1876:1876||Reigned 93 days. He wrote waltzes and polkas in 28 years of confinement.
abdulh2|m|Abdulhamid II|1842|1918|abdulm1 -|ottom|Sultan:1876:1909||Suspended the constitution, built railways and schools, and made fine furniture. Massacres of Armenians in the 1890s blackened his name.
mehmed5|m|Mehmed V|1844|1918|abdulm1 -|ottom|Sultan:1909:1918||Reigned while others ruled. The Armenian genocide took place under his government.
mehmed6|m|Mehmed VI|1861|1926|abdulm1 -|ottom|Sultan:1918:1922||The last sultan left by the back door on a British warship.
abdulm2|m|Abdulmejid II|1868|1944|abdulaziz -|ottom|Caliph:1922:1924||The last caliph was a talented painter. He was put on a train to Switzerland.
durru|f|Dürrüşehvar|1914|2006|abdulm2 -|ottom|||The last caliph’s daughter was married in Nice to the heir of Hyderabad.
osmanali|m|Osman Ali Khan, Nizam of Hyderabad|1886|1967||asaf|Nizam of Hyderabad:1911:1948||The richest man in the world, who knitted his own socks.
azamj|m|Azam Jah|1907|1970|osmanali -|asaf|||Passed over by his father in favour of his son.
mukar|m|Mukarram Jah|1933|2023|azamj durru|asaf|||Grandson of the last caliph and of the last ruling Nizam. He ran a sheep station in Australia.
#mon|Genghis Khan’s family|Four sons, four shares of the largest land empire ever, and about a century of cousins at war. The daughters-in-law ran much of it.|
yesugei|m|Yesugei|1134|1171||mongol||poisoned|A minor chief who stole his wife from her new husband.
hoelun|f|Hoelun|1142|1210||mongol|||Abandoned on the steppe with five small children, and kept them alive on roots and fish.
genghis|m|Genghis Khan|1162|1227|yesugei hoelun|mongol|Great Khan:1206:1227|illness on campaign|Born Temüjin. An outcast who united the Mongols and killed millions in building an empire.
hasar|m|Qasar|1164|1220|yesugei hoelun|mongol|||The best archer, and sometimes suspected by his brother.
borte|f|Börte|1161|1230||mongol|||Kidnapped soon after her wedding. Her rescue was the start of everything.
jochi|m|Jochi|1182|1227|genghis borte|golden|||Born after his mother’s captivity. Genghis always called him his son, and his brothers did not.
chagatai|m|Chagatai|1183|1242|genghis borte|chagat|||Keeper of the law, with a temper.
ogedei|m|Ögedei|1186|1241|genghis borte|mongol|Great Khan:1229:1241||The peacemaker who was chosen. His death, after a drinking bout, turned the armies back from Vienna’s door.
tolui|m|Tolui|1191|1232|genghis borte|mongol|Regent of the Mongols:1227:1229||The youngest son got the homeland, and the best wife.
alaqai|f|Alaqai Beki|1191|1230|genghis borte|mongol|||Ruled in northern China while her father campaigned.
torege|f|Töregene|1185|1248||mongol|Regent of the Mongols:1241:1246||Governed the largest empire on Earth for five years, and got her son elected.
guyuk|m|Güyük|1206|1248|ogedei torege|mongol|Great Khan:1246:1248||Wrote to tell the Pope to come and submit.
kashin|m|Kashin|1208|1235|ogedei -|mongol|||Drank himself to death young.
kaidu|m|Kaidu|1230|1301|kashin -|mongol|Khan in Central Asia:1271:1301||Fought his cousin Kublai for 30 years.
khutulun|f|Khutulun|1260|1306|kaidu -|mongol|||Said that she would marry any man who could beat her at wrestling, and won thousands of horses.
sorgh|f|Sorghaghtani Beki|1190|1252||mongol|||Could not write, and had her sons taught four languages. All four became rulers.
mongke|m|Möngke|1209|1259|tolui sorgh|mongol|Great Khan:1251:1259|illness on campaign|The last khan whom the whole family obeyed, more or less.
kublai|m|Kublai Khan|1215|1294|tolui sorgh|yuan|Great Khan and emperor of China:1260:1294||Conquered China, failed to land in Japan and hosted Marco Polo.
hulagu|m|Hulagu|1217|1265|tolui sorgh|ilkhan|Ilkhan of Persia:1256:1265||Destroyed Baghdad in 1258 and built an observatory in 1259.
ariq|m|Ariq Böke|1219|1266|tolui sorgh|mongol|Rival Great Khan:1260:1264|died in captivity|Lost a four-year war to his brother Kublai.
chabi|f|Chabi|1225|1281||yuan|||Kublai’s partner in government. She designed a hat with a brim to keep the sun out of his eyes.
zhenjin|m|Zhenjin|1243|1286|kublai chabi|yuan|||The heir with a Chinese education died before his father.
temur|m|Temür|1265|1307|zhenjin -|yuan|Emperor of China:1294:1307||Made peace with his cousins.
darma|m|Darmabala|1264|1292|zhenjin -|yuan|||Father of two emperors.
khaysh|m|Khayishan|1281|1311|darma -|yuan|Emperor of China:1307:1311||A generous soldier who emptied the treasury.
ayur|m|Ayurbarwada|1285|1320|darma -|yuan|Emperor of China:1311:1320||Brought back the exams for the civil service.
kusala|m|Kusala|1300|1329|khaysh -|yuan|Emperor of China:1329:1329|probably poisoned|Emperor for six months, until he met his brother.
toghon|m|Toghon Temür|1320|1370|kusala -|yuan|Emperor of China:1333:1368||The last Mongol emperor of China rode home to the steppe.
empki|f|Empress Gi|1315|1369||yuan|||A Korean tribute girl who served tea, and rose to empress.
ayush|m|Ayushiridara|1340|1378|toghon empki|nborj|Khan of the Mongols:1370:1378||Kept the title of emperor in Mongolia.
orda|m|Orda|1204|1251|jochi -|golden|||The eldest brother stepped aside for Batu without a fight, a rare thing here.
batu|m|Batu|1207|1255|jochi -|golden|Khan of the Golden Horde:1242:1255||Took Kyiv, Hungary and Poland, and chose Möngke as Great Khan.
berke|m|Berke|1209|1266|jochi -|golden|Khan of the Golden Horde:1257:1266||Became a Muslim, and went to war with his cousin Hulagu over Baghdad.
toqoq|m|Toqoqan|1228|1256|batu -|golden|||Son of Batu.
mtemur|m|Möngke Temür|1246|1280|toqoq -|golden|Khan of the Golden Horde:1266:1280||Freed the Russian church from tax.
toghr|m|Toghrilcha|1265|1301|mtemur -|golden|||Helped to put his brother on the throne.
ozbeg|m|Özbeg|1282|1341|toghr -|golden|Khan of the Golden Horde:1313:1341||The Golden Horde at its height. The Uzbeks may take their name from him.
janibeg|m|Jani Beg|1310|1357|ozbeg -|golden|Khan of the Golden Horde:1342:1357||His siege of Kaffa is part of the story of how plague reached Europe.
doquz|f|Doquz Khatun|1210|1265||ilkhan|||A Christian who had the churches of Baghdad spared.
abaqa|m|Abaqa|1234|1282|hulagu -|ilkhan|Ilkhan of Persia:1265:1282||Married a Byzantine emperor’s daughter.
teguder|m|Tegüder|1246|1284|hulagu -|ilkhan|Ilkhan of Persia:1282:1284|executed|The first Muslim Ilkhan, overthrown by his nephew.
=hulagu doquz
arghun|m|Arghun|1258|1291|abaqa -|ilkhan|Ilkhan of Persia:1284:1291||Wrote to the kings of France and England to suggest a joint crusade. He died after drinking an elixir of life.
gaykh|m|Gaykhatu|1259|1295|abaqa -|ilkhan|Ilkhan of Persia:1291:1295|murdered|Introduced paper money. The markets shut.
ghazan|m|Ghazan|1271|1304|arghun -|ilkhan|Ilkhan of Persia:1295:1304||Turned Muslim, reformed the taxes and ordered a history of the world.
kokej|f|Kököchin|1277|1296||ilkhan|||The bride whom Marco Polo says he escorted by sea from China. Her intended had died, so she married his son.
=ghazan kokej
oljei|m|Öljaitü|1280|1316|arghun -|ilkhan|Ilkhan of Persia:1304:1316||Built one of the largest brick domes in the world.
abusaid|m|Abu Said|1305|1335|oljei -|ilkhan|Ilkhan of Persia:1316:1335||Died without a son, and Mongol Persia fell apart.
mutukan|m|Mutukan|1200|1221|chagatai -|chagat||killed in battle|Genghis’s favourite grandson, killed at Bamiyan. The city was wiped out in revenge.
qarahul|m|Qara Hülegü|1219|1252|mutukan -|chagat|Chagatai khan:1242:1246||Removed, restored, and dead on the way home.
orghana|f|Orghana|1225|1266||chagat|Regent of the Chagatai Khanate:1252:1260||Kept Central Asia calm for nine years.
=qarahul orghana
yesunto|m|Yesünto’a|1220|1255|mutukan -|chagat|||Exiled for backing the wrong cousin.
baraq|m|Baraq|1240|1271|yesunto -|chagat|Chagatai khan:1266:1271||Attacked Persia and lost badly.
duwa|m|Duwa|1260|1307|baraq -|chagat|Chagatai khan:1282:1307||Ended the family war by agreement.
#mug|Timur and the Mughals|From a conqueror’s tent to the Taj Mahal in nine generations. Babur also descended from Genghis Khan, through his mother.|duwa
emilk|m|Emil Khoja|1290|1331|duwa -|chagat|||The link that let a new line of khans claim Genghis’s blood. Some doubted it even then.
tughl|m|Tughlugh Timur|1329|1363|emilk -|chagat|Khan of Moghulistan:1347:1363||Briefly Timur’s overlord.
khizr|m|Khizr Khoja|1350|1399|tughl -|chagat|Khan of Moghulistan:1389:1399||Hidden as a boy when his family was killed.
sherali|m|Sher Ali|1378|1405|khizr -|chagat|||Died young.
vais|m|Vais Khan|1400|1428|sherali -|chagat|Khan of Moghulistan:1418:1428|killed in battle|Captured by the Oirats three times and let go each time.
yunus|m|Yunus Khan|1416|1487|vais -|chagat|Khan of Moghulistan:1462:1487||Preferred city life and poetry to tents.
qutlugh|f|Qutlugh Nigar Khanum|1459|1505|yunus -|chagat|||Rode with her son through his worst years.
timur|m|Timur (Tamerlane)|1336|1405||timur|Amir:1370:1405|illness on campaign|Lame in the right leg. He took everything from Delhi to Damascus and never called himself khan, because he was not of Genghis’s blood.
jahangt|m|Jahangir, son of Timur|1356|1376|timur -|timur|||The favourite, dead at 20.
umart|m|Umar Shaikh|1356|1394|timur -|timur||killed in battle|Shot by an arrow from a small fort.
miranshah|m|Miran Shah|1366|1408|timur -|timur||killed in battle|Erratic after a fall from his horse. The Mughals come from him.
shahrukh|m|Shah Rukh|1377|1447|timur -|timur|Timurid ruler:1405:1447||Chose peace, books and Herat.
gawhar|f|Gawhar Shad|1378|1457||timur||executed|Built mosques and colleges, and was put to death at about 80 by a rival branch of the family.
ulugh|m|Ulugh Beg|1394|1449|shahrukh gawhar|timur|Timurid ruler:1447:1449|murdered|Mapped over 1000 stars. His son had him killed.
baysun|m|Baysunghur|1397|1433|shahrukh gawhar|timur|||Ran the finest book workshop of the century.
abdlat|m|Abd al-Latif|1420|1450|ulugh -|timur|Timurid ruler:1449:1450|murdered|Known as the father-killer. He lasted six months.
sultmuh|m|Sultan Muhammad Mirza|1390|1445|miranshah -|timur|||Babur’s great-grandfather, and otherwise obscure.
abusaidt|m|Abu Said Mirza|1424|1469|sultmuh -|timur|Timurid ruler:1451:1469|executed|Reunited most of the lands for a few years. He ordered Gawhar Shad’s death.
umar2|m|Umar Shaikh II|1456|1494|abusaidt -|timur|Ruler of Fergana:1469:1494|accident|Fell off a cliff with his dovecote.
khanzada|f|Khanzada Begum|1478|1545|umar2 qutlugh|mughal|||Given to an enemy so that her brother could escape. She came home ten years later.
babur|m|Babur|1483|1530|umar2 qutlugh|mughal|Mughal emperor:1526:1530||Lost Samarkand three times, so he took India. His diary complains about the lack of melons.
maham|f|Maham Begum|1490|1534||mughal|||Babur’s chief wife.
gulrukh|f|Gulrukh Begum|1492|1530||mughal|||Mother of Humayun’s most troublesome brother.
dildar|f|Dildar Begum|1495|1550||mughal|||Mother of a historian.
humayun|m|Humayun|1508|1556|babur maham|mughal|Mughal emperor:1530:1540;Mughal emperor again:1555:1556|accident|Lost the empire, won it back, and fell down his library stairs.
kamran|m|Kamran Mirza|1509|1557|babur gulrukh|mughal|||Rebelled so often that his brother finally had him blinded.
hindal|m|Hindal Mirza|1519|1551|babur dildar|mughal||killed in battle|The loyal one, in the end.
gulbadan|f|Gulbadan Begum|1523|1603|babur dildar|mughal|||Wrote the family’s story from the inside, and led a women’s pilgrimage to Mecca.
hamida|f|Hamida Banu Begum|1527|1604||mughal|||Gave birth to Akbar while fleeing across a desert.
akbar|m|Akbar the Great|1542|1605|humayun hamida|mughal|Mughal emperor:1556:1605||Emperor at 13. He could not read, and held debates between all the religions he could find.
ruqaiya|f|Ruqaiya Begum|1542|1626|hindal -|mughal|||Akbar’s cousin and first wife. She brought up Shah Jahan.
=akbar ruqaiya
mariamz|f|Mariam-uz-Zamani|1542|1623||mughal|||A Rajput princess who stayed Hindu, and owned one of the largest ships on the Indian Ocean.
jahangir|m|Jahangir|1569|1627|akbar mariamz|mughal|Mughal emperor:1605:1627||Loved painting, animals and wine. He let his wife get on with it.
daniyal|m|Daniyal Mirza|1572|1605|akbar -|mughal|||Drink killed him, as it had his brother Murad.
ghiyas|m|Ghiyas Beg|1545|1622||mughal|||A penniless Persian migrant who became chief minister.
asmat|f|Asmat Begum|1548|1621||mughal|||Credited with discovering rose oil.
nurjah|f|Nur Jahan|1577|1645|ghiyas asmat|mughal|||Coins were struck in her name. She shot tigers and commanded from an elephant.
=jahangir nurjah
asafk|m|Asaf Khan|1569|1641|ghiyas asmat|mughal|||Nur Jahan’s brother picked the other side when it mattered.
manbh|f|Man Bai|1570|1605||mughal|||Worn down by the quarrel between her husband and her son.
khusrau|m|Khusrau Mirza|1587|1622|jahangir manbh|mughal||murdered|Rebelled against his father and was partly blinded.
jagat|f|Jagat Gosain|1573|1619||mughal|||A Rajput princess, and a crack shot.
shahjah|m|Shah Jahan|1592|1666|jahangir jagat|mughal|Mughal emperor:1628:1658||Built the Taj Mahal, and spent his last eight years locked up where he could see it.
mumtaz|f|Mumtaz Mahal|1593|1631|asafk -|mughal||childbirth|Died having her fourteenth child. The Taj Mahal is her tomb.
jahanara|f|Jahanara Begum|1614|1681|shahjah mumtaz|mughal|||First lady of the empire at 17. She laid out Old Delhi’s great market.
dara|m|Dara Shikoh|1615|1659|shahjah mumtaz|mughal||executed|Translated Hindu scripture and lost a war of succession.
shuja|m|Shah Shuja|1616|1661|shahjah mumtaz|mughal|||Fled to Burma and vanished.
roshan|f|Roshanara Begum|1617|1671|shahjah mumtaz|mughal|||Backed the winner.
aurang|m|Aurangzeb|1618|1707|shahjah mumtaz|mughal|Mughal emperor:1658:1707||Defeated three brothers, jailed his father and took the empire to its limits. He sewed caps to pay for his plain grave.
muradb|m|Murad Bakhsh|1624|1661|shahjah mumtaz|mughal||executed|Trusted Aurangzeb.
dilras|f|Dilras Banu Begum|1622|1657||mughal||after childbirth|Her tomb looks like a smaller Taj Mahal.
nawab|f|Nawab Bai|1623|1691||mughal|||Mother of the next emperor.
zebun|f|Zeb-un-Nissa|1638|1702|aurang dilras|mughal|||A poet who wrote under the name of “the hidden one”. Her father locked her up for 20 years.
azam|m|Azam Shah|1653|1707|aurang dilras|mughal|Mughal emperor:1707:1707|killed in battle|Emperor for three months.
bahad1|m|Bahadur Shah I|1643|1712|aurang nawab|mughal|Mughal emperor:1707:1712||Waited until he was 63.
jahand|m|Jahandar Shah|1661|1713|bahad1 -|mughal|Mughal emperor:1712:1713|murdered|Let a dancer run the court.
azimush|m|Azim-ush-Shan|1664|1712|bahad1 -|mughal||killed in battle|Swallowed with his elephant by quicksand.
farrukh|m|Farrukhsiyar|1683|1719|azimush -|mughal|Mughal emperor:1713:1719|murdered|Gave the East India Company its trading rights.
jahans|m|Jahan Shah|1674|1712|bahad1 -|mughal||killed in battle|Lost the next war of brothers.
muhshah|m|Muhammad Shah|1702|1748|jahans -|mughal|Mughal emperor:1719:1748||Patron of music and food. Nader Shah of Persia carried off his Peacock Throne.
ahmshah|m|Ahmad Shah Bahadur|1725|1775|muhshah -|mughal|Mughal emperor:1748:1754||Removed and blinded.
alam2g|m|Alamgir II|1699|1759|jahand -|mughal|Mughal emperor:1754:1759|murdered|Lured to his death by news of a holy man.
shalam2|m|Shah Alam II|1728|1806|alam2g -|mughal|Mughal emperor:1760:1806||“From Delhi to Palam is the realm of Shah Alam”, people joked. Palam is now Delhi’s airport.
akbar2|m|Akbar II|1760|1837|shalam2 -|mughal|Mughal emperor:1806:1837||An emperor on a British pension.
bahad2|m|Bahadur Shah Zafar|1775|1862|akbar2 -|mughal|Mughal emperor:1837:1857||A poet made figurehead of the 1857 uprising at 81. The British shot his sons and sent him to die in Rangoon.
zinat|f|Zinat Mahal|1823|1886||mughal|||Went into exile with him.
=bahad2 zinat
`;
