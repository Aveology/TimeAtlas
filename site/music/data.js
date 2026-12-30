/* Music. Genres: id | name | began | city | lon,lat | family | grew out of | in a few words */
const FAM={roots:['Blues, jazz and gospel','#4aa3ff'],rock:['Rock and metal','#ff4f4f'],soul:['Soul, funk and disco','#ffb52e'],hip:['Hip-hop','#ff7ad1'],elec:['Electronic','#7df0c8'],carib:['Caribbean','#6fdc4a'],latin:['Latin and Brazilian','#ff8a3c'],africa:['African','#e8e04a'],folk:['Folk, country and classical','#c9a2ff'],asia:['Asian and Middle Eastern','#56e0ff']};
const GEN=`
opera|Opera|1600|Florence|11.25,43.77|folk||Florentine gentlemen tried to bring back Greek drama and invented something else.
classical|Western classical|1750|Vienna|16.37,48.21|folk|opera|The orchestra, the symphony and the idea of a concert where you sit still.
gamelan|Gamelan|1300|Central Java|110.4,-7.6|asia||Bronze orchestras tuned to themselves and to nobody else. Debussy heard one in 1889 and was never the same.
qawwali|Qawwali|1300|Delhi|77.24,28.65|asia||Sufi devotional singing, built to lift a whole room.
hindust|Indian classical|1500|Gwalior|78.18,26.22|asia||Ragas for the time of day and the season, passed from teacher to pupil.
flamenco|Flamenco|1780|Seville|-5.98,37.39|latin||Roma, Moorish, Jewish and Andalusian music met in the south of Spain.
fado|Fado|1820|Lisbon|-9.14,38.71|latin||Songs of longing from the harbour bars.
tango|Tango|1890|Buenos Aires|-58.38,-34.6|latin|flamenco|Began among migrants and dockworkers, and shocked Paris.
spirit|Spirituals|1800|Charleston|-79.93,32.78|roots||Songs of enslaved Africans in America, some said to carry messages.
ragtime|Ragtime|1895|Sedalia, Missouri|-93.23,38.7|roots|spirit classical|The left hand marches while the right hand dodges.
blues|Blues|1900|Clarksdale, Mississippi|-90.57,34.2|roots|spirit|Twelve bars that most of modern pop still stands on.
jazz|Jazz|1905|New Orleans|-90.07,29.95|roots|ragtime blues|Marching bands, blues and ragtime, made up on the spot.
calypso|Calypso|1912|Port of Spain|-61.52,10.65|carib||News and insults, sung at carnival.
son|Son cubano|1910|Santiago de Cuba|-75.83,20.02|latin||Spanish guitar on African rhythm. Half of Latin dance music comes from it.
samba|Samba|1917|Rio de Janeiro|-43.17,-22.91|latin||From the houses of Bahian women in Rio to the whole country’s carnival.
highlife|Highlife|1920|Accra|-0.19,5.6|africa|jazz calypso|Named by people outside the smart dance halls, looking in.
country|Country|1927|Bristol, Tennessee|-82.19,36.6|folk|blues|Two weeks of recordings in a hat warehouse started an industry.
gospel|Gospel|1930|Chicago|-87.63,41.88|roots|spirit blues|A blues pianist took his skills to church.
swing|Swing|1932|New York|-73.95,40.81|roots|jazz|Jazz for dancing, by the roomful.
rai|Raï|1930|Oran|-0.64,35.7|africa||Blunt songs from Algeria’s port, later with synthesisers and trouble.
filmi|Film songs of India|1935|Mumbai|72.88,19.08|asia|hindust|Almost every Indian film sings, and almost everybody knows the words.
mambo|Mambo|1940|Havana|-82.38,23.13|latin|son swing|Cuban rhythm with a big band’s brass.
cumbia|Cumbia|1940|Barranquilla|-74.8,10.97|latin||Colombian courtship dance that became the shared pop of Latin America.
bebop|Bebop|1944|New York|-73.95,40.8|roots|swing|Too fast to dance to, on purpose.
rnb|Rhythm and blues|1947|New York|-74,40.73|soul|blues swing gospel|The industry’s new name for records it used to call something worse.
chicago|Electric blues|1948|Chicago|-87.65,41.85|roots|blues|Delta players moved north and plugged in to be heard over the bar.
soukous|Congolese rumba and soukous|1950|Kinshasa|15.3,-4.32|africa|son highlife|Cuban records came back across the Atlantic and were answered with guitars.
rocknroll|Rock and roll|1951|Memphis|-90.05,35.15|rock|rnb country chicago|Rhythm and blues met country, and parents were alarmed.
skiffle|Skiffle|1955|London|-0.13,51.51|folk|blues country|Tea chests and washboards got thousands of British teenagers into bands.
soul|Soul|1957|Memphis|-90.03,35.12|soul|gospel rnb|Church singing with the subject changed.
bossa|Bossa nova|1958|Rio de Janeiro|-43.19,-22.98|latin|samba jazz|Samba, whispered.
motown|Motown|1959|Detroit|-83.09,42.36|soul|soul|One house, one band and a hit factory modelled on a car plant.
ska|Ska|1959|Kingston|-76.79,17.99|carib|calypso rnb jazz|American radio heard from Jamaica, with the beat turned inside out.
folkrev|Folk revival|1960|New York|-74,40.72|folk|country blues|Old songs, new politics and a lot of coffee.
beat|British beat|1963|Liverpool|-2.98,53.41|rock|rocknroll skiffle motown|Sold America its own music back, with better haircuts.
funk|Funk|1965|Cincinnati|-84.51,39.1|soul|soul jazz|Everything lands on the one.
rocksteady|Rocksteady|1966|Kingston|-76.77,18.01|carib|ska soul|Ska slowed down, by legend because of a very hot summer.
psych|Psychedelic rock|1966|San Francisco|-122.45,37.77|rock|beat folkrev|Longer songs, backwards tapes and Indian scales.
salsa|Salsa|1968|New York|-73.92,40.82|latin|mambo son|Cuban and Puerto Rican New York gave old rhythms a new name.
tropic|Tropicália|1967|Salvador|-38.5,-12.97|latin|bossa psych|Brazil under dictatorship answered with everything at once.
reggae|Reggae|1968|Kingston|-76.78,18|carib|rocksteady|The bass takes over from the guitar, and the message from the dance.
metal|Heavy metal|1969|Birmingham|-1.9,52.48|rock|psych chicago|A guitarist lost two fingertips in a factory and tuned his strings down.
prog|Progressive rock|1969|London|-0.17,51.49|rock|psych classical|Rock goes to music college.
kraut|Krautrock|1970|Düsseldorf|6.78,51.23|elec|psych|Young Germans who wanted neither American rock nor their parents’ songs.
afrobeat|Afrobeat|1970|Lagos|3.38,6.52|africa|highlife funk jazz|Twenty-minute songs with a government in their sights.
glam|Glam rock|1971|London|-0.14,51.52|rock|beat rocknroll|Stamping beats and borrowed make-up.
dub|Dub|1971|Kingston|-76.8,18.01|carib|reggae|The mixing desk becomes an instrument, and the remix is born.
disco|Disco|1973|New York|-73.99,40.72|soul|soul funk|Black, Latin and gay clubs built the modern dance floor.
hiphop|Hip-hop|1973|The Bronx|-73.92,40.85|hip|funk dub disco|A DJ with two copies of a record kept the best bit going.
punk|Punk|1974|New York|-73.99,40.73|rock|glam beat|Three chords, no solos.
mbalax|Mbalax|1975|Dakar|-17.45,14.7|africa|son|Senegalese sabar drums pushed to the front of a dance band.
citypop|City pop|1977|Tokyo|139.7,35.66|asia|disco motown|Bright, expensive-sounding night drives through a booming Tokyo.
postpunk|Post-punk|1978|Manchester|-2.24,53.48|rock|punk dub kraut|Punk’s energy, with space and doubt let in.
synth|Synth-pop|1978|Sheffield|-1.47,53.38|elec|kraut disco|Machines cheap enough for teenagers.
bhangra|British bhangra|1980|Southall|-0.38,51.51|asia|disco reggae|Punjabi harvest drums, turned into a British club sound.
zouk|Zouk|1980|Pointe-à-Pitre|-61.53,16.24|carib|calypso funk|The name just means party.
dancehall|Dancehall|1980|Kingston|-76.76,18.02|carib|reggae dub|After 1985 one keyboard’s preset rhythm changed it overnight.
electro|Electro|1982|New York|-73.9,40.83|elec|hiphop kraut|The Bronx heard Kraftwerk.
house|House|1984|Chicago|-87.64,41.88|elec|disco synth|Disco was declared dead, so a club called the Warehouse rebuilt it from machines.
indie|Indie|1984|Manchester|-2.25,53.47|rock|postpunk|Small labels, big feelings.
techno|Techno|1985|Detroit|-83.05,42.33|elec|house electro kraut funk|Three school friends from Belleville imagined the city after the factories.
gangsta|West Coast rap|1986|Compton|-118.22,33.9|hip|hiphop funk|Reports from the street over slow, heavy funk.
grunge|Grunge|1987|Seattle|-122.33,47.61|rock|punk metal indie|Metal’s weight, punk’s temper and a cardigan.
kwaito|Kwaito|1993|Johannesburg|28.04,-26.2|africa|house hiphop|House slowed down for a newly free South Africa.
triphop|Trip hop|1991|Bristol|-2.59,51.45|elec|hiphop dub|Hip-hop on a rainy night.
kpop|K-pop|1992|Seoul|126.98,37.57|asia|hiphop rnb2 synth|A talent show’s lowest marks went to the group that started it.
rnb2|Modern R&B|1987|New York|-73.94,40.81|soul|soul hiphop|Soul singing over hip-hop drums.
jungle|Jungle and drum and bass|1992|London|-0.06,51.55|elec|hiphop dub techno|One six-second drum break, chopped and sped up for ever.
trance|Trance|1992|Frankfurt|8.68,50.11|elec|techno house|The long climb and the big release.
reggaeton|Reggaeton|1994|San Juan|-66.1,18.46|latin|dancehall hiphop|Jamaican rhythm, Panamanian Spanish and Puerto Rican nerve.
garage|UK garage|1995|London|-0.1,51.48|elec|house jungle rnb2|House with a skip in its step.
grime|Grime|2002|London|0.0,51.52|hip|garage dancehall|Made on game consoles and phones in east London flats.
dubstep|Dubstep|2002|Croydon|-0.1,51.37|elec|garage dub|Half the speed, twice the bass.
trap|Trap|2003|Atlanta|-84.39,33.75|hip|gangsta|Rattling hi-hats that ended up under nearly everything.
afropop|Afrobeats|2004|Lagos|3.42,6.45|africa|afrobeat highlife dancehall hiphop|One letter away from Afrobeat, and a generation younger.
drill|Drill|2011|Chicago|-87.62,41.77|hip|trap|Went from Chicago to London, and from there to Brooklyn.
hyper|Hyperpop|2014|London|-0.05,51.54|elec|garage synth trance|Pop with every dial past the end.
amapiano|Amapiano|2014|Pretoria|28.19,-25.75|africa|kwaito house jazz|A log-drum bass, a slow shaker and all the time in the world.
`;
/* Artists: id | name | genre | from | in a few words */
const ART=`
bach|Johann Sebastian Bach|classical|1703|Known in his day mostly as an organist. Has since been borrowed by almost everyone.
beethoven|Ludwig van Beethoven|classical|1795|Wrote some of his greatest music after he could no longer hear it.
debussy|Claude Debussy|classical|1884|Heard a gamelan at the Paris exhibition and let the air into European music.
tansen|Tansen|hindust|1562|Star of Akbar the Great’s court. He was said to light lamps by singing.
shankar|Ravi Shankar|hindust|1939|Took the sitar to the world’s concert halls, and taught a Beatle.
nusrat|Nusrat Fateh Ali Khan|qawwali|1971|One of the great voices of the century, from a family with 600 years in the trade.
gardel|Carlos Gardel|tango|1917|The voice of tango.
piazz|Astor Piazzolla|tango|1946|Remade tango for listening, and got into fights over it.
joplin|Scott Joplin|ragtime|1895|The King of Ragtime wrote an opera that was staged only after his death.
rjohnson|Robert Johnson|blues|1936|Twenty-nine songs, and a legend about a crossroads.
bessie|Bessie Smith|blues|1923|The Empress of the Blues, and the best-paid Black entertainer of her day.
tharpe|Sister Rosetta Tharpe|gospel|1938|Played electric guitar in church like rock and roll, before there was any.
mahalia|Mahalia Jackson|gospel|1927|Called out “tell them about the dream” to Martin Luther King.
armstrong|Louis Armstrong|jazz|1923|Made jazz a soloist’s art.
ellington|Duke Ellington|swing|1924|Wrote for his players by name.
holiday|Billie Holiday|swing|1933|Sang behind the beat and in front of everybody.
parker|Charlie Parker|bebop|1940|Bird. Everything after him had to deal with him.
miles|Miles Davis|bebop|1945|Changed jazz about five times.
coltrane|John Coltrane|bebop|1955|Practised until his reeds were red, and then went further.
rodgers|Jimmie Rodgers|country|1927|The Singing Brakeman put blues and yodels into country.
carter|The Carter Family|country|1927|Maybelle’s guitar style is under half of country music.
hank|Hank Williams|country|1937|Gone at 29, with the songs already standards.
cash|Johnny Cash|country|1955|Country, gospel and prison concerts, in black.
dolly|Dolly Parton|country|1967|Wrote two of her most famous songs around the same time, by some accounts on one day.
muddy|Muddy Waters|chicago|1941|Took the Delta to Chicago and gave a British band its name.
wolf|Howlin’ Wolf|chicago|1951|A voice like gravel in a bucket.
guthrie|Woody Guthrie|folkrev|1935|Wrote a warning to fascists on his guitar.
dylan|Bob Dylan|folkrev|1961|Went electric, won a Nobel Prize and explained neither.
mitchell|Joni Mitchell|folkrev|1964|Tuned her guitar in dozens of ways of her own.
makeba|Miriam Makeba|highlife|1954|Mama Africa. She sang against apartheid from three decades of exile.
arsenio|Arsenio Rodríguez|son|1935|Blind bandleader who rebuilt Cuban son.
prado|Pérez Prado|mambo|1943|Grunted, kicked and sold mambo to the world.
celia|Celia Cruz|salsa|1948|The Queen of Salsa, and her cry was “sugar!”
puente|Tito Puente|salsa|1946|King of the timbales.
shakira|Shakira|cumbia|1991|Colombian pop with Lebanese roots.
jobim|Antônio Carlos Jobim|bossa|1956|Wrote the tunes that the world hums in lifts.
gilgil|Gilberto Gil|tropic|1965|Jailed and exiled by one government, and minister of culture in another.
veloso|Caetano Veloso|tropic|1965|Brazil’s other great troublemaker poet.
little|Little Richard|rocknroll|1951|Said he was the architect of rock and roll. Few argued.
berry|Chuck Berry|rocknroll|1953|Wrote the grammar of the electric guitar song.
elvis|Elvis Presley|rocknroll|1954|Walked into a studio to make a record for his mother, he said.
donegan|Lonnie Donegan|skiffle|1955|One hit made thousands of British teenagers buy guitars.
charles|Ray Charles|soul|1949|Put gospel and blues together and was told off for it.
aretha|Aretha Franklin|soul|1956|Asked for respect, and spelled it out.
cooke|Sam Cooke|soul|1951|Left the church choir and invented the soul star.
jb|James Brown|funk|1956|The most sampled man in music, on the one.
sly|Sly and the Family Stone|funk|1966|Men and women, Black and white, on one stage in 1967.
pfunk|Parliament-Funkadelic|funk|1968|Landed a spaceship on stage every night.
stevie|Stevie Wonder|motown|1961|Signed at 11, and won three Album of the Year awards out of four in the 1970s.
marvin|Marvin Gaye|motown|1961|Fought his own label to release his masterpiece.
supremes|The Supremes|motown|1959|Twelve American number ones.
jackson|Michael Jackson|motown|1964|From child star to the best-selling album ever made.
beatles|The Beatles|beat|1960|Eight years of records. Pop is still working through the ideas.
stones|The Rolling Stones|beat|1962|Blues fans from the London suburbs, still at it.
bowie|David Bowie|glam|1964|Killed off his own characters while they were winning.
hendrix|Jimi Hendrix|psych|1963|Four years at the front, and the guitar has not recovered.
velvet|The Velvet Underground|psych|1964|Few bought the first album, the joke goes, but they all started bands.
floyd|Pink Floyd|prog|1965|One album stayed in the American chart for over 900 weeks.
sabbath|Black Sabbath|metal|1968|Bells, rain and one very heavy chord.
zeppelin|Led Zeppelin|metal|1968|Blues at the size of a cathedral.
metallica|Metallica|metal|1981|Faster and louder, and then everywhere.
bush|Kate Bush|prog|1975|First woman to reach number one in Britain with a song she wrote herself.
kraft|Kraftwerk|kraut|1970|Dressed as robots and wrote the instructions for the next fifty years.
can|Can|kraut|1968|Two pupils of Stockhausen in search of a groove.
eno|Brian Eno|glam|1971|Calls himself a non-musician, and is on everybody’s records.
moroder|Giorgio Moroder|disco|1969|One pulsing synthesiser track in 1977 and the future arrived.
donna|Donna Summer|disco|1968|The voice on it.
chic|Chic|disco|1976|One bass line that launched rap on record.
toots|Toots and the Maytals|ska|1962|A 1968 single of theirs gave reggae its name.
marley|Bob Marley|reggae|1963|Carried Jamaica to the world.
perry|Lee “Scratch” Perry|dub|1961|Blew smoke on the tapes, and buried some in the garden.
tubby|King Tubby|dub|1968|An electrician who fixed amplifiers and invented the remix.
sleng|Prince Jammy|dancehall|1974|His 1985 rhythm made the band optional.
fela|Fela Kuti|afrobeat|1958|Declared his house an independent republic.
youssou|Youssou N’Dour|mbalax|1975|Senegal’s greatest voice, later a minister.
franco|Franco Luambo|soukous|1953|The Sorcerer of the Guitar.
khaled|Khaled|rai|1974|The King of Raï.
ramones|Ramones|punk|1974|Fourteen songs in under half an hour.
patti|Patti Smith|punk|1974|Poetry with a guitar behind it.
pistols|Sex Pistols|punk|1975|One album, and one argument about it that never ended.
clash|The Clash|punk|1976|Punk that had been listening to reggae.
joyd|Joy Division|postpunk|1976|Became New Order after the death of their singer.
neworder|New Order|synth|1980|Made the best-selling twelve-inch single ever, and lost money on the sleeve.
heads|Talking Heads|postpunk|1975|Art students who found African rhythm.
depeche|Depeche Mode|synth|1980|Four lads from Basildon who filled stadiums with synthesisers.
smiths|The Smiths|indie|1982|Five years that shaped British guitar music.
radiohead|Radiohead|indie|1985|Kept taking their own sound apart.
prince|Prince|funk|1976|Played nearly everything himself.
madonna|Madonna|disco|1979|Turned change itself into a career.
herc|DJ Kool Herc|hiphop|1973|Threw a back-to-school party in the Bronx with his sister. It is counted as hip-hop’s birthday.
flash|Grandmaster Flash|hiphop|1974|Turned the turntable into an instrument.
bam|Afrika Bambaataa|electro|1977|Put Kraftwerk under a rap in 1982.
rundmc|Run-DMC|hiphop|1983|Took rap to the rock charts.
penemy|Public Enemy|hiphop|1985|Dozens of samples to a song, and all of them shouting.
nwa|N.W.A|gangsta|1987|Got a warning letter from the FBI.
dre|Dr. Dre|gangsta|1985|Built the sound of the West Coast out of Parliament records.
tupac|Tupac Shakur|gangsta|1987|Rapper, actor and poet, killed at 25.
kendrick|Kendrick Lamar|gangsta|2003|The first rapper to win a Pulitzer Prize.
lauryn|Lauryn Hill|rnb2|1993|One solo studio album was enough.
beyonce|Beyoncé|rnb2|1997|Has won more Grammys than anyone.
missy|Missy Elliott|rnb2|1991|Made the radio sound like the future.
knuckles|Frankie Knuckles|house|1977|The Godfather of House.
atkins|Juan Atkins|techno|1981|The first of the three from Belleville.
daft|Daft Punk|house|1993|Two Parisians in helmets who loved Chicago.
aphex|Aphex Twin|techno|1985|Hid his own face in the sound waves of a track.
massive|Massive Attack|triphop|1988|Came out of a Bristol sound system.
portis|Portishead|triphop|1991|Pressed their own playing to vinyl so that they could sample it.
goldie|Goldie|jungle|1991|Graffiti artist who took drum and bass to the album charts.
nirvana|Nirvana|grunge|1987|Knocked Michael Jackson off number one.
bjork|Björk|triphop|1977|Volcanoes, choirs and beats, all from Iceland.
yellow|Yellow Magic Orchestra|citypop|1978|Tokyo’s answer to Düsseldorf, with jokes.
taeji|Seo Taiji and Boys|kpop|1992|Changed Korean pop in one television appearance.
bts|BTS|kpop|2013|The first Korean act to top the main American singles chart.
blackpink|Blackpink|kpop|2016|Headlined Coachella, a first for a Korean group.
lata|Lata Mangeshkar|filmi|1942|Recorded thousands of film songs in dozens of languages.
rahman|A. R. Rahman|filmi|1992|Two Oscars for one film.
asha|Asha Bhosle|filmi|1943|Lata’s sister, and the adventurous one.
panjabi|Panjabi MC|bhangra|1993|Put a Punjabi song over a television theme and got a hit from Berlin to New York.
yankee|Daddy Yankee|reggaeton|1994|Took reggaeton worldwide in 2004.
badb|Bad Bunny|reggaeton|2016|The world’s most streamed artist, without switching to English.
dizzee|Dizzee Rascal|grime|2001|Won the Mercury Prize at 18.
skepta|Skepta|grime|2003|Won it again for grime in 2016.
burial|Burial|dubstep|2005|Stayed anonymous for years while everybody argued about who he was.
outkast|OutKast|trap|1992|Told New York in 1995 that the South had something to say.
sophie|SOPHIE|hyper|2013|Built every sound from scratch, like a sculptor.
charli|Charli XCX|hyper|2008|Took the club’s strangest corners into the charts.
burna|Burna Boy|afropop|2010|Calls it Afro-fusion.
wizkid|Wizkid|afropop|2009|Lagos to the top of the charts.
kabza|Kabza De Small|amapiano|2009|Known as the King of the Piano.
winehouse|Amy Winehouse|soul|2003|Sang 1960s soul as if it had happened to her, because it had.
gaga|Lady Gaga|disco|2005|Took her name from a Queen song.
queen|Queen|glam|1970|Opera, music hall and heavy metal, sometimes in one song.
simone|Nina Simone|jazz|1954|Trained for Bach, and sang for civil rights.
`;
/* Who shaped whom: earlier > later | how */
const INF=`bach>simone|She studied to be a classical pianist and wove Bach into her solos.
bach>jobim|
beethoven>debussy|He was reacting against him.
debussy>jobim|Jobim loved French harmony.
debussy>miles|French harmony runs through “cool” jazz.
tansen>shankar|Shankar’s teacher traced his school back to Tansen.
shankar>beatles|Taught George Harrison the sitar.
shankar>coltrane|Coltrane studied his records and named his son Ravi.
nusrat>rahman|They recorded together in the 1990s.
nusrat>massive|Massive Attack remixed him in 1990.
gardel>piazz|As a boy, Piazzolla played for Gardel in New York.
bach>piazz|He put fugues into tango.
joplin>armstrong|
bessie>holiday|
bessie>mahalia|
bessie>aretha|
rjohnson>muddy|
rjohnson>stones|They recorded two of his songs.
rjohnson>zeppelin|
rjohnson>dylan|Dylan wrote that hearing him was a shock.
tharpe>little|She invited him on stage when he was 14.
tharpe>berry|
tharpe>elvis|
tharpe>cash|He named her as his favourite singer as a child.
mahalia>aretha|A family friend.
armstrong>holiday|
armstrong>ellington|
ellington>miles|Miles recorded a long tribute when he died.
ellington>stevie|His song “Sir Duke” is about him.
holiday>simone|
parker>miles|Miles joined his band at 19.
miles>coltrane|Hired him in 1955.
coltrane>hendrix|
miles>fela|
armstrong>fela|
jb>fela|Fela heard funk in America in 1969. Brown’s band later came to hear him in Lagos.
fela>heads|
fela>burna|Burna Boy’s grandfather was once Fela’s manager.
fela>beyonce|
fela>eno|
rodgers>hank|
carter>cash|He married into the family.
carter>guthrie|He borrowed their tunes.
hank>dylan|
hank>cash|
guthrie>dylan|Dylan went to New York to visit him in hospital.
cash>dylan|Friends who recorded together.
dylan>beatles|
dylan>hendrix|Hendrix made one Dylan song his own.
dylan>patti|
dylan>bowie|
mitchell>prince|He wrote her fan letters as a teenager.
mitchell>bjork|
dolly>beyonce|She covered “Jolene” in 2024.
muddy>stones|The band is named after one of his songs.
muddy>hendrix|
wolf>zeppelin|
wolf>stones|They insisted that he appear with them on American television.
muddy>berry|Sent him to Chess Records.
arsenio>puente|
arsenio>franco|Cuban records were loved in Congo.
prado>puente|
puente>celia|
celia>shakira|
jobim>gilgil|
veloso>gilgil|Friends, and arrested together.
beatles>veloso|
beatles>gilgil|
gilgil>heads|
marley>gilgil|Gil recorded his songs in Portuguese.
little>beatles|Toured with them in 1962.
little>jb|Brown filled in for him on tour in the 1950s.
little>prince|
little>bowie|Bowie said that hearing him was like hearing God.
berry>beatles|
berry>stones|
elvis>beatles|
elvis>bowie|They share a birthday.
donegan>beatles|Lennon started with a skiffle group.
donegan>zeppelin|Jimmy Page first played on television in a skiffle group.
charles>stevie|An early album was a tribute to him.
charles>aretha|
cooke>aretha|
cooke>marvin|
charles>beatles|
jb>jackson|Jackson studied his footwork.
jb>prince|
jb>sly|
jb>herc|Herc looped his drum breaks.
jb>penemy|Sampled again and again.
sly>prince|
sly>miles|
sly>pfunk|
pfunk>dre|The base of his early 1990s sound.
pfunk>outkast|
pfunk>atkins|
pfunk>kendrick|George Clinton is on his album.
hendrix>prince|
hendrix>pfunk|
hendrix>miles|They planned to record together.
stevie>jackson|
marvin>lauryn|
supremes>beyonce|
jackson>beyonce|
jackson>bts|
prince>beyonce|They performed together in 2004.
stevie>prince|
beatles>floyd|Recorded next door to each other in 1967.
beatles>bowie|John Lennon co-wrote “Fame”.
beatles>queen|
beatles>yellow|
stones>ramones|
hendrix>queen|
velvet>bowie|He produced Lou Reed.
velvet>patti|One of them produced her first album.
velvet>joyd|
velvet>eno|
velvet>can|
bowie>joyd|Their first name, Warsaw, came from a Bowie track.
bowie>madonna|Her first concert.
bowie>gaga|
bowie>smiths|
bowie>bush|
bowie>depeche|Their singer was hired after they heard him sing “Heroes”.
queen>gaga|Her name comes from “Radio Ga Ga”.
queen>metallica|
eno>bowie|Worked together in Berlin.
eno>heads|Produced three of their albums.
bush>bjork|
floyd>radiohead|
sabbath>metallica|
sabbath>nirvana|
zeppelin>nirvana|
kraft>bowie|
kraft>bam|“Planet Rock” is built on two of their tunes.
kraft>moroder|
kraft>depeche|
kraft>neworder|
kraft>atkins|
kraft>yellow|
kraft>daft|
kraft>joyd|
can>radiohead|
can>portis|
moroder>donna|He produced her.
moroder>neworder|
moroder>daft|He tells his life story on their last album.
donna>madonna|
donna>beyonce|
chic>flash|
chic>daft|Nile Rodgers plays on “Get Lucky”.
chic>madonna|Nile Rodgers produced “Like a Virgin”.
chic>bowie|And “Let’s Dance”.
toots>clash|They covered “Pressure Drop”.
perry>marley|Produced some of his best early work.
perry>clash|Produced one of their singles.
tubby>perry|
tubby>sleng|Jammy was his apprentice.
tubby>massive|
marley>lauryn|
marley>clash|He answered with a song called “Punky Reggae Party”.
marley>youssou|
marley>burna|
sleng>yankee|Reggaeton’s beat comes from Jamaican dancehall.
sleng>dizzee|
ramones>pistols|
ramones>clash|
ramones>nirvana|
pistols>joyd|Members met at a Sex Pistols concert in Manchester in 1976.
pistols>smiths|Their singer was at the same small concert.
patti>smiths|The two songwriters first met at a concert of hers.
clash>massive|
joyd>neworder|The same band, after 1980.
neworder>daft|
smiths>radiohead|
heads>radiohead|The band took its name from a Talking Heads song.
depeche>atkins|
herc>flash|
herc>bam|
flash>rundmc|
bam>missy|
rundmc>penemy|
rundmc>nwa|
penemy>nirvana|
nwa>dre|A founding member.
dre>kendrick|Signed him.
dre>tupac|Produced “California Love”.
tupac>kendrick|
lauryn>beyonce|
lauryn>winehouse|
holiday>winehouse|
missy>beyonce|
missy>charli|
atkins>knuckles|Chicago and Detroit swapped machines and records.
knuckles>daft|
atkins>aphex|
atkins>daft|
massive>portis|One of Portishead was a tape operator on their first album.
massive>burial|
bjork>sophie|
goldie>burial|
bjork>goldie|Shared the same mid-1990s London scene.
yellow>bam|
yellow>aphex|
rundmc>taeji|
taeji>bts|They remade one of his songs.
bts>blackpink|
lata>asha|Sisters.
lata>rahman|
asha>rahman|
yankee>badb|
dizzee>skepta|
outkast>kendrick|
aphex>sophie|
sophie>charli|Made some of her most daring records with her.
madonna>gaga|
gaga>charli|
wizkid>kabza|
burna>wizkid|Rivals who recorded together.
makeba>youssou|
makeba>simone|Friends.
franco>youssou|
celia>badb|
simone>lauryn|
aretha>winehouse|
stones>smiths|
prince>charli|
jackson>blackpink|`;
/* Original sixteen-step drum patterns, written to show how a style moves. k kick, s snare, h hat, o open hat, c clave or rim, b bass (letters are notes) */
const BEATS={blues:[92,.62,'x.....x.x.....x.','....x.......x...','x.x.x.x.x.x.x.x.','','','c...c...e...g...'],swing:[170,.66,'x...x...x...x...','....x.......x...','x...x.x.x...x.x.','','','c...e...g...a...'],samba:[104,.1,'x..xx..xx..xx..x','','xxxxxxxxxxxxxxxx','','x.x..x.x.x..x.x.','c..gc..gc..gc..g'],son:[96,0,'...x...x...x...x','','x.xxx.xxx.xxx.xx','','x..x..x...x.x...','c..e..g...c.....'],bossa:[132,0,'x..xx..xx..xx..x','','x.x.x.x.x.x.x.x.','','x..x..x...x..x..','c...g..gc...g..g'],rocknroll:[168,.3,'x...x...x...x...','....x.......x...','x.x.x.x.x.x.x.x.','','','c.c.e.e.g.g.a.g.'],motown:[122,0,'x..x..x.x..x..x.','x...x...x...x...','x.x.x.x.x.x.x.x.','','','c..c..e.g..a..g.'],funk:[104,.12,'x.x....x..x..x..','....x..x.x..x...','xxxxxxxxxxxxxxxx','','','c.....e.c..g.c..'],ska:[134,0,'....x.......x...','....x.......x...','..x...x...x...x.','','..x...x...x...x.','c.e.g.e.c.e.g.e.'],reggae:[74,.1,'........x.......','........x.......','x.x.x.x.x.x.x.x.','','..x...x...x...x.','c..c..e.....g...'],metal:[126,0,'x.xxx.x.x.xxx.x.','....x.......x...','x...x...x...x...','','','c.ccc.c.d.ddd.d.'],disco:[118,0,'x...x...x...x...','....x.......x...','x.x.x.x.x.x.x.x.','..x...x...x...x.','','c.C.c.C.a.A.g.G.'],hiphop:[92,.28,'x..x...x..x.....','....x.......x...','x.x.x.x.x.x.x.x.','','','c......c..e.....'],electro:[112,0,'x.....x...x..x..','....x.......x...','xxx.xxx.xxx.xxx.','','..x..x....x..x..','c..c..c.e..e..g.'],house:[122,.06,'x...x...x...x...','....x.......x...','','..x...x...x...x.','','c..c..c...e..g..'],techno:[132,0,'x...x...x...x...','','x.xxx.xxx.xxx.xx','..x...x...x...x.','......x.......x.','cccccccccccccccc'],triphop:[80,.3,'x.....x...x.....','....x.......x..x','x.x.x.xxx.x.x.x.','','','c.........a.....'],jungle:[168,0,'x.x.......xx....','....x..x.x..x..x','x.x.x.x.x.x.x.x.','','','c...........g...'],garage:[132,.32,'x.........x.....','....x.......x...','..x.x.x...x.x.xx','..x...x...x...x.','.......x........','c..c......e.g...'],reggaeton:[94,0,'x...x...x...x...','...x..x....x..x.','x.x.x.x.x.x.x.x.','','','c...c...g...g...'],dubstep:[140,0,'x..........x....','........x.......','x.x..x.xx.x..x.x','','','c.........c...e.'],trap:[140,0,'x......x..x.....','........x.......','x.x.xxxxx.x.x.xx','','','c.........c.....'],grime:[140,0,'x.....x.....x...','........x.....x.','x..x..x.x..x..x.','','','c.c...e.....g...'],afrobeat:[108,.08,'x..x..x...x..x..','....x..x....x..x','x.xxx.xxx.xxx.xx','','x..x..x..x..x.x.','c.c.e.c.g.e.c...'],amapiano:[112,.1,'x...x...x...x...','','xxxxxxxxxxxxxxxx','','...x..x....x..x.','...c..c..e....gc'],bhangra:[100,.2,'x..x..x.x..x..x.','..x...x...x...x.','x.x.x.x.x.x.x.x.','','','c.....c.g.....g.'],salsa:[96,0,'...x...x...x...x','','x.xxx.xxx.xxx.xx','','..x.x...x..x..x.','......c...g.....']};
const LIKE={jazz:'swing',bebop:'swing',ragtime:'swing',chicago:'blues',rnb:'rocknroll',soul:'motown',country:'rocknroll',skiffle:'rocknroll',beat:'rocknroll',punk:'rocknroll',glam:'motown',rocksteady:'reggae',dub:'reggae',mambo:'son',tropic:'samba',cumbia:'reggaeton',dancehall:'reggaeton',synth:'disco',citypop:'disco',trance:'house',kwaito:'house',gangsta:'hiphop',rnb2:'hiphop',kpop:'trap',drill:'trap',afropop:'reggaeton',highlife:'afrobeat',soukous:'afrobeat',grunge:'metal',hyper:'garage',kraut:'techno',calypso:'son',zouk:'reggaeton',indie:'motown',postpunk:'motown',psych:'motown',prog:'metal'};
/* Map positions for each genre’s city (made from the longitudes and latitudes above) */
const XY={"opera":[979.4,270.2],"classical":[1005.5,240.3],"gamelan":[1547.8,622.2],"qawwali":[1344.1,373.4],"hindust":[1351.7,390.1],"flamenco":[887,313.5],"fado":[870.6,304.5],"tango":[601.9,807.4],"spirit":[482,345.1],"ragtime":[421.5,304.6],"blues":[426.6,335.4],"jazz":[421.8,364.5],"calypso":[563.6,496.9],"son":[488.6,432.6],"samba":[674.5,727.2],"highlife":[913.9,531.6],"country":[476.4,318.9],"gospel":[458.4,283],"swing":[528.4,290.2],"rai":[915.2,325.1],"filmi":[1327.6,439.1],"mambo":[455,411.3],"cumbia":[487.9,494.7],"bebop":[528.4,290.3],"rnb":[528,290.8],"chicago":[458.2,283.2],"soukous":[1002.8,599.6],"rocknroll":[431.2,328.9],"skiffle":[922.4,218.5],"soul":[431.3,329.1],"bossa":[674.4,727.7],"motown":[483.4,279.7],"ska":[481.3,446.5],"folkrev":[527.9,290.9],"beat":[909.1,206],"funk":[468.9,301.9],"rocksteady":[481.4,446.4],"psych":[262.8,311],"salsa":[528.6,290.2],"tropic":[695.9,659],"reggae":[481.4,446.5],"metal":[914,212.1],"prog":[922.2,218.6],"kraut":[957,220.3],"afrobeat":[934.4,525.3],"glam":[922.4,218.4],"dub":[481.3,446.4],"disco":[528,290.9],"hiphop":[528.6,290],"punk":[528,290.8],"mbalax":[816.3,469.1],"citypop":[1673.4,325.4],"postpunk":[912.8,205.6],"synth":[916.5,206.2],"bhangra":[921.2,218.5],"zouk":[566.5,458.5],"dancehall":[481.5,446.3],"electro":[528.7,290.1],"house":[458.3,283],"indie":[912.7,205.6],"techno":[483.5,279.9],"gangsta":[275.7,337.4],"grunge":[295.2,244.3],"kwaito":[1072.9,749.8],"triphop":[910.1,218.9],"kpop":[1600.3,312.3],"rnb2":[528.4,290.2],"jungle":[922.8,218.2],"trance":[966.4,227.7],"reggaeton":[542.2,443.3],"garage":[922.6,218.7],"grime":[923.1,218.4],"dubstep":[922.5,219.4],"trap":[459.3,338.4],"afropop":[934.6,525.7],"drill":[458.2,283.7],"hyper":[922.8,218.3],"amapiano":[1073.8,746.7]};
