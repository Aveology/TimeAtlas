/* Thinking machines. MODELS, in date order: id | name | date, as exact as the source is | switched off, empty if still going | tape, see TAPE | made by | what it gives back, see MAKES | grew out of | sums done in training, empty if not published | how sure Epoch AI is of that: c confident, l likely, s speculative, u does not say | score in tests, empty if Epoch AI gives none | the version Epoch AI measured, for training;for tests, when its name is different | in a few words | source
   PRICE, what one dollar makes, from the makers’ own price lists: model | how many | of what | the price in words | how it is worked out | source
   Training figures: Epoch AI, ‘Data on AI models’. Scores: Epoch AI, ‘Capabilities & benchmarking’, the Epoch Capabilities Index, rounded. Both CC BY, read on CHECKED.
   Never fill a gap with a guess. An empty figure is shown as not published */
const MAKES={words:['Words','#4a2496'],pictures:['Pictures','#c2255c'],sound:['Voice and music','#00705f'],video:['Video','#b8400b'],sees:['Recognises things','#1f5fbf'],games:['Plays games','#7a4a00'],science:['Shapes of proteins','#3d6b00'],idea:['Idea or turning point','#1d1238'],lab:['A lab opens','#54467a']};
const TAPE={ideas:'Ideas and turning points',early:'Universities and early labs',google:'Google',openai:'OpenAI',anthropic:'Anthropic',pic:'Picture makers',film:'Film makers',sound:'Voice and music',meta:'Meta',xai:'xAI',mistral:'Mistral',deepseek:'DeepSeek',alibaba:'Alibaba',china:'More labs in China',other:'Other makers'};
const SRC={w:'https://en.wikipedia.org/wiki/',a:'https://arxiv.org/abs/',h:'https://',g:'https://ai.google.dev/gemini-api/docs/',o:'https://developers.openai.com/api/docs/'};
const CHECKED='31 December 2026';
const MODELS=`
theseus|Theseus|1950||early|Bell Laboratories|games||40|c|||A wooden mouse with copper whiskers that learnt its way through a maze. The thinking was done under the floor, by telephone parts.|h:www.technologyreview.com/2018/12/19/138508/mighty-mouse/
turing|The Turing test|1950||ideas|University of Manchester|idea||||||Alan Turing called it the imitation game. If you cannot tell from its answers that you are talking to a machine, the machine passes.|w:Turing_test
dartmouth|Artificial intelligence gets its name|1956||ideas|Dartmouth workshop|idea||||||A summer of brainstorming that lasted six to eight weeks. The name was chosen partly because it was neutral.|w:Dartmouth_workshop
perceptron|Perceptron|1957||early|Cornell Aeronautical Laboratory|sees||6.95e+05|l||Perceptron Mark I|A machine with 400 light sensors for an eye. The New York Times reported the US Navy’s hope that it would one day walk, talk, see and write.|w:Perceptron
adaline|ADALINE|1960||early|Stanford University|sees|perceptron|6.6e+03|c|||It learnt by turning its own knobs, each one an adjustable resistor. It was later used to take noise out of signals.|w:ADALINE
eliza|ELIZA|1966||early|MIT|words||||||It played a therapist by turning your words back into questions. Its maker’s secretary reportedly asked him to leave the room so that they could talk in private.|w:ELIZA
lighthill|The Lighthill report|1973||ideas|British Science Research Council|idea||||||It said that no part of the field had yet had the impact it promised. Britain stopped paying for most of its AI research.|w:Lighthill_report
neocog|Neocognitron|1980||early|NHK, in Japan|sees||2.74e+08|c|||Modelled on two kinds of cell in the part of the brain that sees. It learnt to read handwritten Japanese characters.|w:Neocognitron
hopfield|Hopfield network|1982||early|California Institute of Technology|sees||||||A network that can finish a pattern from a damaged piece of it. It won a share of a Nobel Prize 42 years later.|w:Hopfield_network
backprop|Backpropagation|1986||ideas|Rumelhart, Hinton and Williams|idea||||||Work out how wrong the answer was, then pass the blame back through the layers. Others had found it earlier, but this is when it caught on.|w:Backpropagation
nettalk|NETtalk|1987||early|Sejnowski and Rosenberg|sound|backprop|2.77e+10|c||NetTalk (dictionary)|It taught itself to read English aloud, through a speaking machine, and appeared on the American morning show “Today”.|w:NETtalk_(artificial_neural_network)
moe|Mixture of experts|1991||ideas|Jacobs, Jordan, Nowlan and Hinton|idea||||||Instead of one big network, several small ones and a switch that picks who should answer. It was an idea waiting for much bigger models.|w:Mixture_of_experts
tdgammon|TD-Gammon|1992||early|IBM|games||1.82e+13|s|||It learnt backgammon by playing itself. Expert players took up some of its odd opening moves.|w:TD-Gammon
lstm|LSTM|1997||early|Hochreiter and Schmidhuber|words||3.15e+13|c|||A network with a memory that chooses what to keep and what to forget. By 2016 it was inside Google Translate.|w:Long_short-term_memory
deepblue|Deep Blue|1997-05||early|IBM|games||||||It beat the world chess champion, Garry Kasparov, over six games. It searched for moves. It did not learn them as later machines did.|w:Deep_Blue_(chess_computer)
lenet|LeNet-5|1998||early|AT&T|sees|neocog|2.81e+12|c|||It read the handwriting on bank cheques, and could manage millions of them a day.|w:LeNet
imagenet|ImageNet|2009||ideas|ImageNet project|idea||||||Millions of photos, each labelled by hand by 49,000 people in 167 countries. Machines finally had enough to look at.|w:ImageNet
l_deepmind|DeepMind opens|2010-11||google|DeepMind, in London|lab||||||Three founders who wanted to make one AI that would be good at almost anything. Google bought it in 2014.|w:Google_DeepMind
alexnet|AlexNet|2012-09-30||early|University of Toronto|sees|imagenet|4.7e+17|c|||It won a contest for naming what is in a photo by more than ten points, after less than a week of learning on two graphics cards.|w:AlexNet
word2vec|Word2vec|2013||google|Google|words||3.89e+16|l||Word2Vec (large)|It turned each word into a list of numbers, worked out from the words around it. Words that mean similar things end up close together.|w:Word2vec
l_meta|Facebook AI Research opens|2013||meta|Meta|lab||||||The research lab behind Meta’s models until 2025, when a new one took over.|w:Meta_AI
dqn|DQN|2013-12-19||google|DeepMind|games||2.85e+15|c|||Shown nothing but the screen, it learnt seven Atari games and beat an expert at three of them.|a:1312.5602
gan|GAN|2014-06-10||early|Université de Montréal|pictures||5.18e+17|s||GANs|Two networks play against each other. One invents pictures, and the other tries to catch it out.|w:Generative_adversarial_network
seq2seq|Seq2seq|2014-09-10||google|Google|words|lstm|5.6e+19|c||Seq2Seq LSTM|One network squeezes a sentence into numbers, and a second unpacks it in another language.|a:1409.3215
diffusion|Diffusion|2015||ideas|Sohl-Dickstein and others|idea||||||Teach a machine to undo noise, then hand it nothing but noise. The method was borrowed from the physics of heat, and Stable Diffusion is named after it.|w:Diffusion_model
l_openai|OpenAI opens|2015-12||openai|OpenAI, in San Francisco|lab||||||It began as a non-profit lab, and spent its first years on robots and games.|w:OpenAI
resnet|ResNet|2015-12-10||other|Microsoft|sees||1.04e+19|c||ResNet-152 (ImageNet)|Deep networks used to get worse as they got deeper. This one lets signals skip over layers, so it could go to 152 of them.|a:1512.03385
alphago|AlphaGo|2016-03||google|DeepMind|games||1.9e+21|s||AlphaGo Lee|It beat Lee Sedol at Go by four games to one. Its move 37 looked strange and was admired. So was the move with which Lee won the fourth game.|w:AlphaGo_versus_Lee_Sedol
wavenet|WaveNet|2016-09-12||google|DeepMind, in London|sound||||||It learnt to speak from recordings of real voices, and was far too slow to use. A year later it was a thousand times faster, and was the voice of Google Assistant.|w:WaveNet
rlhf|Learning from people’s choices|2017-06-12||ideas|OpenAI and DeepMind|idea||||||Show a person two attempts and ask which is better. It first taught simulated robots, and later taught chatbots their manners.|a:1706.03741
transformer|Transformer|2017-06-12||google|Google|words||7.42e+18|c|||Eight people wrote it up. The title of their paper nods to a Beatles song, and the name was picked because one of them liked the sound of it.|w:Attention_Is_All_You_Need
alphazero|AlphaZero|2017-12-05||google|DeepMind|games|alphago|1.06e+20|l|||Given only the rules, it taught itself chess in hours and then beat the best chess program without losing a game.|w:AlphaZero
gpt1|GPT-1|2018-06||openai|OpenAI|words|transformer|1.76e+19|l|||First it read, with nobody marking its work. Then it was taught the task. That order is where the P in GPT comes from: pre-trained.|w:GPT-1
bert|BERT|2018-10-11||google|Google|words|transformer|2.85e+20|c||BERT-Large|It learnt by filling in missing words. The study of what goes on inside it is called BERTology.|w:BERT_(language_model)
stylegan|StyleGAN|2018-12-12||other|Nvidia|pictures|gan|3.93e+16|c|||It drew the faces of people who had never lived. A website showed a new one each time you loaded the page.|w:StyleGAN
gpt2|GPT-2|2019-02-14||openai|OpenAI|words|gpt1|1.92e+21|s||GPT-2 (1.5B)|OpenAI held back the full version for nine months, in case people misused it. Some researchers thought that the danger was exaggerated.|w:GPT-2
musenet|MuseNet|2019-04-25||openai|OpenAI|sound||2.21e+20|l|||It guessed the next note. Its tunes started well, and tended to fall into chaos.|w:Products_and_applications_of_OpenAI
t5|T5|2019-10-23||google|Google|words|transformer|3.3e+22|c||T5-11B|It treated every job as text in and text out, whether translating or summing up.|w:T5_(language_model)
scaling|Scaling laws|2020-01-23||ideas|OpenAI|idea||||||Make the model, the reading and the computing bigger, and the mistakes fall along a smooth line.|a:2001.08361
jukebox|Jukebox|2020-04-30||openai|OpenAI|sound|transformer|||||It made songs with singing in them, but its makers admitted that they lacked a chorus that comes back.|a:2005.00341
gpt3|GPT-3|2020-05-28||openai|OpenAI|words|gpt2 transformer|3.14e+23|c||GPT-3 175B (davinci)|It has 175 billion adjustable numbers inside. People found it hard to tell its news stories from ones written by a person.|w:GPT-3
alphafold|AlphaFold 2|2020-11-30||google|DeepMind|science||2.99e+21|l|||It works out the shape of a protein from its recipe. Sixty years of lab work had found about 170,000 shapes, of more than 200 million proteins.|w:AlphaFold
l_anthropic|Anthropic opens|2021-01||anthropic|Anthropic, in San Francisco|lab||||||Started by people who left OpenAI after disagreeing about safety.|w:Anthropic
dalle|DALL·E|2021-01-05||openai|OpenAI|pictures|transformer|4.7e+22|l|||Type a sentence, get a picture. It handles an image as a string of small pieces, much as GPT-3 handles a sentence.|w:DALL-E
clip|CLIP|2021-01-05||openai|OpenAI|sees||1.05e+22|c||CLIP (ViT L/14@336px)|It learnt from 400 million pictures and their captions which words go with which picture. Later picture makers used that as their guide.|w:Contrastive_Language-Image_Pre-training
codex|Codex|2021-07-07||openai|OpenAI|words|gpt3|7.34e+22|l|||GPT-3 after reading 54 million public code projects. It was the first engine of GitHub Copilot, and finished about 37% of the tasks it was tested on.|w:OpenAI_Codex_(language_model)
cot|Thinking step by step|2022-01-28||ideas|Google|idea||||||Show a model worked examples instead of just answers, and it gets better at sums and puzzles.|a:2201.11903
lamda|LaMDA|2022-02-10||google|Google|words|transformer|3.55e+23|c|||A Google engineer said that it had become conscious. Most scientists did not agree.|w:LaMDA
chinchilla|Chinchilla|2022-03-29||google|DeepMind|words|scaling|5.76e+23|c|||It showed that the giants of the day had read too little for their size. Double the model, it said, and double the reading.|a:2203.15556
palm|PaLM|2022-04-04||google|Google|words|transformer|2.53e+24|c||PaLM (540B)|It could explain jokes. It learnt on 6,144 of Google’s own chips at once.|w:PaLM
imagen|Imagen|2022-05-23||google|Google|pictures|diffusion|1.46e+22|l|||At first it was only a paper with some pictures. Later versions were open to anybody with a Google account, and the line has since ended.|w:Imagen_(text-to-image_model)
bloom|BLOOM|2022-07-11||other|BigScience, led by Hugging Face|words|transformer|3.66e+23|c||BLOOM-176B|Hundreds of volunteers built it in the open, with help from the French government. It writes 46 human languages and 13 for computers.|w:BLOOM_(language_model)
midjourney|Midjourney|2022-07-12||pic|Midjourney, in San Francisco|pictures||||||A picture made with it won an art prize at the Colorado State Fair that summer. Disney and Universal sued in 2025.|w:Midjourney
glm|GLM-130B|2022-08-04||china|Tsinghua University, in Beijing|words||3.55e+23|c|||It reads and writes both Chinese and English, and was given away. The university’s spin-out company is now called Z.ai.|a:2210.02414
stable|Stable Diffusion|2022-08-22||pic|LMU Munich, Runway and Stability AI|pictures|diffusion|5e+22|c||Stable Diffusion 1.4|Anybody could download it and run it on a modest home computer. It learnt from pictures and captions collected from the web.|w:Stable_Diffusion
whisper|Whisper|2022-09-21||openai|OpenAI|words|transformer|4.21e+21|l|||It writes down what people say, after listening to 680,000 hours of speech. Now and then it writes things that nobody said.|w:Whisper_(speech_recognition_system)
makeavideo|Make-A-Video|2022-09-29||meta|Meta|video||||||It learnt what things look like from pictures with captions, and how they move from video that nobody had labelled.|a:2209.14792
imagenvideo|Imagen Video|2022-10-05||google|Google|video|diffusion|||||One model makes a small, rough film. A chain of others makes it bigger, sharper and smoother.|a:2210.02303
chatgpt|ChatGPT|2022-11-30||openai|OpenAI|words|gpt3 rlhf|||105|;GPT-3.5 Turbo (Jun 2023)|A million people came in five days, and a hundred million in two months. The engineers who made it had not expected much.|w:ChatGPT
riffusion|Riffusion|2022-12-15||sound|Forsgren and Martiros|sound|stable|||||A picture maker taught to draw pictures of sound, which are then turned back into music.|w:Riffusion
eleven1|ElevenLabs|2023-01||sound|ElevenLabs, in London|sound||||||Its founders grew up in Poland with badly dubbed American films. Their voices can be copied from a short recording.|w:ElevenLabs
l_mistral|Mistral opens|2023||mistral|Mistral AI, in Paris|lab||||||Europe’s best-known AI company. In 2025 the Dutch maker of chip machines, ASML, bought 11% of it.|w:Mistral_AI
musiclm|MusicLM|2023-01-26||google|Google|sound||||||Ask for a calming violin over a distorted guitar, or just hum the tune that you want.|a:2301.11325
llama|LLaMA|2023-02-24||meta|Meta|words||5.5e+23|c|100|LLaMA-65B;LLaMA-65B|Meant for researchers only. Within about a week it had leaked, and anybody could have it.|w:Llama_(language_model)
l_xai|xAI opens|2023-03||xai|xAI|lab||||||Started by Elon Musk and 11 researchers. In February 2026 it became part of SpaceX.|w:XAI_(company)
claude|Claude|2023-03-14||anthropic|Anthropic|words|rlhf transformer|||||Reportedly named after Claude Shannon, who built the maze-solving mouse at the start of these tapes.|w:Claude_(language_model)
gpt4|GPT-4|2023-03-14|2026-10-23|openai|OpenAI|words|gpt3|2.1e+25|l|123|GPT-4 (Mar 2023);GPT-4 (Mar 2023)|It passed a practice law exam with a score around the top tenth. OpenAI would not say how big it was.|a:2303.08774
ernie|Ernie Bot|2023-03-16||china|Baidu|words||||||Baidu’s shares fell 10% after reports that its first demonstration had been recorded, and rose 14% the next day.|w:Ernie_Bot
firefly|Firefly|2023-03-21||pic|Adobe|pictures||||||Adobe trained it on its own photo library and on work free to use, so that businesses would not be afraid of it.|h:news.adobe.com/news/news-details/2023/Adobe-Unveils-Firefly-a-Family-of-new-Creative-Generative-AI/default.aspx
gen2|Gen-2|2023-06||film|Runway, in New York|video||||||The version before could only restyle a film that you gave it. This one could start from words.|w:Runway_(company)
musicgen|MusicGen|2023-06-08||meta|Meta|sound|transformer|||||Give it a description, or a melody to follow.|a:2306.05284
l_deepseek|DeepSeek opens|2023-07||deepseek|DeepSeek, in Hangzhou|lab||||||Paid for by a hedge fund, which had already bought thousands of chips for AI.|w:DeepSeek
llama2|Llama 2|2023-07-18||meta|Meta|words|llama|8.1e+23|c|105|Llama 2-70B;Llama 2-70B|This time Meta let businesses use it too, and launched it together with Microsoft.|w:Llama_(language_model)
ideogram|Ideogram|2023-08-22||pic|Ideogram|pictures||||||Early picture makers could not spell. This one was built to put words you can read into a picture.|w:Ideogram_(text-to-image_model)
qwen|Qwen|2023-09||alibaba|Alibaba|words|llama|2.5e+23|c|101|Qwen-14B;Qwen-14B|It began on a design adapted from Meta’s LLaMA. By 2026 it was the most downloaded family of open models.|w:Qwen
falcon|Falcon 180B|2023-09-06||other|Technology Innovation Institute, in Abu Dhabi|words||3.76e+24|c|106||From a research centre paid for by the government of Abu Dhabi. It read 3.5 trillion pieces of words, mostly from the web.|a:2311.16867
stableaudio|Stable Audio|2023-09-13||sound|Stability AI|sound|diffusion|||||The free version made tracks of up to 45 seconds. You say how long you want it to be.|h:stability.ai/news/stable-audio-using-ai-to-generate-music
mistral7|Mistral 7B|2023-09-27||mistral|Mistral AI|words|transformer|||102|;Mistral 7B v0.1|Small, but better in its makers’ tests than a Llama almost twice its size.|a:2310.06825
bletchley|The Bletchley summit|2023-11||ideas|British government|idea||||||The first world summit on the safety of AI, held where codebreakers worked in the Second World War.|w:AI_Safety_Summit
grok1|Grok-1|2023-11-04||xai|xAI|words||2.9e+24|l|||Named after a word from a science fiction novel, meaning to understand something deeply. The model was later given away.|w:Grok_(chatbot)
kimi|Kimi|2023-11-16||china|Moonshot AI, in Beijing|words||||||The company opened on the 50th birthday of the album “The Dark Side of the Moon”, and is named after it.|w:Kimi_(chatbot)
nyt|A newspaper sues|2023-12||ideas|The New York Times|idea||||||The New York Times sued OpenAI and Microsoft, saying that their models had been trained on its articles without permission.|w:Artificial_intelligence_and_copyright
gemini1|Gemini 1.0|2023-12-06||google|Google DeepMind|words|lamda palm transformer|5e+25|s|115|Gemini 1.0 Ultra;Gemini 1.0 Pro|Trained from the start on pictures, sound, video and code as well as words.|w:Gemini_(language_model)
mixtral|Mixtral 8x7B|2023-12-11||mistral|Mistral AI|words|mistral7 moe|7.74e+23|s|114||Eight experts inside, but only two work on each piece of a word. The other six rest.|a:2401.04088
suno|Suno|2023-12-20||sound|Suno, in Cambridge, Massachusetts|sound||||||Songs with singing and a band, made by a computer. Record companies sued in 2024. By September 2026 Warner and BMG had settled, and Universal and Sony had not.|w:Suno_(platform)
gemma|Gemma|2024-02||google|Google DeepMind|words|gemini1|3.07e+23|c|103|Gemma 7B;Gemma 7B|A light version of Gemini that anybody can download.|w:Gemma_(language_model)
genie|Genie|2024-02-23||google|Google DeepMind|video games|transformer|6.6e+22|c|||It watched 30,000 hours of platform games, and then drew new ones that you can play.|w:Genie_(AI_model)
claude3|Claude 3 Opus|2024-03-04||anthropic|Anthropic|words||||126||In a test that hid one odd sentence in a long text, it found the sentence, and remarked that this looked like a test.|w:Claude_(language_model)
voice|Voice Engine|2024-03-29||openai|OpenAI|sound||||||It copies a voice from 15 seconds of speech. OpenAI showed it to a few partners and wrote about the risks.|h:openai.com/blog/navigating-the-challenges-and-opportunities-of-synthetic-voices/
commandr|Command R+|2024-04-04||other|Cohere, in Toronto|words||||||Made for businesses. One of the company’s founders helped to write the Transformer paper.|w:Cohere
udio|Udio|2024-04-10||sound|Udio|sound||||||A parody made with it was heard millions of times in the middle of a quarrel between two rappers.|w:Udio
phi3|Phi-3 mini|2024-04-22||other|Microsoft|words||7.52e+22|c|110|phi-3-mini 3.8B;phi-3-mini 3.8B|Small enough to run on a phone, and in tests about as good as the first ChatGPT.|a:2404.14219
gpt4o|GPT-4o|2024-05-13||openai|OpenAI|words pictures sound||||129|;GPT-4o (May 2024)|The o is for “omni”: one model for words, pictures and sound. When it left ChatGPT in February 2026, some of its users grieved.|w:GPT-4o
kling|Kling|2024-06||film|Kuaishou, in Beijing|video|transformer diffusion|||||From the company behind a popular Chinese app for short videos, and first tried out inside its editing app.|w:Kling_AI
dream|Dream Machine|2024-06-12||film|Luma Labs, in San Francisco|video||||||People used it to bring famous paintings and old internet jokes to life.|w:Dream_Machine_(text-to-video_model)
nemotron|Nemotron-4 340B|2024-06-14||other|Nvidia|words||1.8e+25|c|||The chip maker’s own model. One of its jobs is to write practice material for other models to learn from.|w:Nemotron
sonnet35|Claude 3.5 Sonnet|2024-06-20||anthropic|Anthropic|words||2.7e+25|s|130||The middle-sized model beat the big one before it, by its makers’ own tests. That autumn it learnt to use a mouse and keyboard.|w:Claude_(language_model)
llama31|Llama 3.1 405B|2024-07-23||meta|Meta|words||3.8e+25|c|128||405 billion adjustable numbers, free for anybody with enough computers to run it.|w:Llama_(language_model)
aiact|The EU’s AI Act|2024-08-01||ideas|European Union|idea||||||It sorts uses of AI by how much harm they could do. The riskiest are banned.|w:Artificial_Intelligence_Act
flux|FLUX.1|2024-08||pic|Black Forest Labs, in Freiburg|pictures|transformer|||||From a new company started by people who had worked on Stable Diffusion. For four months it drew the pictures for Grok.|w:Flux_(text-to-image_model)
hailuo|Hailuo video-01|2024-09||film|MiniMax, in Shanghai|video||||||A Chinese start-up’s film maker. Three Hollywood studios sued over it a year later.|w:MiniMax_(company)
o1|o1|2024-09-12||openai|OpenAI|words|cot|||133|;o1-preview|It spends time thinking before it answers. More thinking gave better answers, so there was now a second way to improve a model.|w:OpenAI_o1
nobel|Two Nobel Prizes|2024-10||ideas|Nobel committees|idea|hopfield alphafold|||||Physics went to Hopfield and Hinton for neural networks. Half of the Chemistry prize went to two of the people behind AlphaFold.|h:www.nobelprize.org/prizes/physics/2024/press-release/
mcp|Model Context Protocol|2024-11||ideas|Anthropic|idea||||||A shared way to plug AI models into other programs and files. OpenAI and Google took it up as well.|w:Model_Context_Protocol
hunyuanvideo|HunyuanVideo|2024-12-03||china|Tencent|video||1.48e+23|c|||The best film makers were kept private. This one was given away, code and all.|a:2412.03603
sora|Sora|2024-12-09|2026-09-24|openai|OpenAI|video|transformer dalle diffusion|||||Short films from a sentence, named after the Japanese word for sky. The app closed in April 2026, and the last of it was switched off that September.|w:Sora_(text-to-video_model)
dsv3|DeepSeek-V3|2024-12-26||deepseek|DeepSeek|words|moe|3.3e+24|c|132||It has 671 billion numbers inside, but uses only 37 billion of them at a time.|a:2412.19437
r1|DeepSeek-R1|2025-01-20||deepseek|DeepSeek|words||3.3e+24|c|139||It passed ChatGPT as the most downloaded free iPhone app in the United States. On 27 January Nvidia’s shares fell by 18%.|w:DeepSeek_(chatbot)
l_tml|Thinking Machines opens|2025-02||other|Thinking Machines Lab, in San Francisco|lab||||||Started by OpenAI’s former head of technology. It raised 2 billion dollars before it had a model to show.|w:Thinking_Machines_Lab
grok3|Grok 3|2025-02-17||xai|xAI|words||2.3e+26|l|138||Trained in a data centre called Colossus, with around 200,000 graphics chips.|w:Grok_(chatbot)
wan|Wan 2.1|2025-02-25||alibaba|Alibaba|video|transformer diffusion|2.5e+23|l||Wan 2.1 14B I2V|A whole family of film makers, large and small, given away.|a:2503.20314
gpt45|GPT-4.5|2025-02-27|2026-06-27|openai|OpenAI|words||2.5e+26|l|137||The head of OpenAI called it giant and expensive. It did not stay in ChatGPT for long.|w:GPT-4.5
gptimage|ChatGPT’s pictures|2025-03-25||openai|OpenAI|pictures|gpt4o|||||The internet redrew itself in the style of a Japanese animation studio. OpenAI said that its chips were melting.|w:GPT_Image
gen4|Gen-4|2025-03-31||film|Runway, in New York|video|gen2|||||It could keep the same person and place looking the same from one shot to the next.|w:Runway_(company)
o3|o3|2025-04-16||openai|OpenAI|words|o1|||147||There is no o2. That is the name of a phone company.|w:OpenAI_o3
qwen3|Qwen3|2025-04-28||alibaba|Alibaba|words|qwen|4.75e+24|l|138|Qwen3-235B-A22B;Qwen3-235B-A22B|A family from tiny to very large, all of it free to use and change.|w:Qwen
veo3|Veo 3|2025-05||google|Google DeepMind|video sound||||||AI video that came with voices, effects and background noise. The head of Google DeepMind said the silent film era was over.|w:Veo_(text-to-video_model)
claude4|Claude Opus 4|2025-05-22||anthropic|Anthropic|words||||143||It arrived on the same day that Claude Code, which writes and runs programs by itself, opened to everybody.|h:www.anthropic.com/news/claude-4
eleven3|Eleven v3|2025-06-03||sound|ElevenLabs, in London|sound|eleven1|||||You can write stage directions into the text, and it acts them out, in more than 70 languages.|h:elevenlabs.io/v3
grok4|Grok 4|2025-07-09||xai|xAI|words|grok3|3e+26|s|147||Its largest version was the first, by its makers’ account, to get half of a famously hard exam right.|h:x.ai/news/grok-4
kimik2|Kimi K2|2025-07-11||china|Moonshot AI, in Beijing|words|kimi moe|2.98e+24|c|140|;Kimi K2 (Jul 2025)|A trillion numbers inside, given away.|w:Kimi_(chatbot)
nano1|Nano Banana|2025-08||google|Google DeepMind|pictures||||||A nickname used in secret testing, and it stuck. There was a craze for turning yourself into a toy figure.|w:Nano_Banana
gptoss|gpt-oss|2025-08-05||openai|OpenAI|words||4.94e+24|c|140|gpt-oss-120b;gpt-oss-120b|Models from OpenAI that anybody could download. The smaller one needs 16 gigabytes of memory.|w:GPT-OSS
genie3|Genie 3|2025-08-05||google|Google DeepMind|video games|genie|||||A world that is drawn while you walk through it. Self-driving taxis have practised in one.|w:Genie_(AI_model)
gpt5|GPT-5|2025-08-07||openai|OpenAI|words|gpt4|6.6e+25|s|150||It decides for itself whether a question needs quick or slow thinking. Some people missed being able to choose.|w:GPT-5
suno5|Suno v5|2025-09||sound|Suno, in Cambridge, Massachusetts|sound|suno|||||It came with a studio, where you can move the instruments about on separate tracks.|w:Suno_(platform)
gemini3|Gemini 3 Pro|2025-11-18||google|Google DeepMind|words|gemini1|||153||Google called it its most intelligent model so far, as makers tend to.|h:blog.google/products/gemini/gemini-3/
opus45|Claude Opus 4.5|2025-11-24||anthropic|Anthropic|words||||151||Over the winter holidays people who had never programmed used it to build things, by describing what they wanted.|w:Claude_(language_model)
flux2|FLUX.2|2025-11-25||pic|Black Forest Labs, in Freiburg|pictures|flux|||||Better at copying the look of a picture you give it, and at lettering. The smallest one is free for anybody to use.|w:Flux_(text-to-image_model)
seedance2|Seedance 2.0|2026-02-12||film|ByteDance|video||||||Clips of film stars fighting each other spread everywhere, and none of it was real. Disney sent a legal letter the day after launch.|w:Seedance_2.0
mythos|Claude Mythos Preview|2026-04||anthropic|Anthropic|words||||||It was very good at finding holes in software, so it was not released. Chosen companies used it to mend theirs first.|w:Claude_Mythos
muse|Muse Spark|2026-04-08||meta|Meta|words|llama31|||152||The end of the Llamas. Meta’s new lab started again from the ground up, and at first kept the model to itself.|w:Muse_Spark
dsv4|DeepSeek-V4 Pro|2026-04-24||deepseek|DeepSeek|words||9.7e+24|l|150||After it came out, one marketplace for AI models sent more traffic to DeepSeek than to anybody else.|w:DeepSeek
fable5|Claude Fable 5|2026-06-09||anthropic|Anthropic|words|mythos|||164||The same model as Mythos 5, with guards on it. Risky questions are passed to a less able model.|w:Claude_Mythos
seedance25|Seedance 2.5|2026-07||film|ByteDance|video|seedance2|||||Clips of 30 seconds. If one detail is wrong, such as the colour of somebody’s hair, you can change just that.|w:Seedance_2.0
inkling|Inkling|2026-07-15||other|Thinking Machines Lab, in San Francisco|words|moe|1.1e+25|l|148||It listens and looks as well as reads. Its makers said plainly that it was not the strongest model around.|h:thinkingmachines.ai/news/introducing-inkling/
kimik3|Kimi K3|2026-07-16||china|Moonshot AI, in Beijing|words|kimik2|2e+25|s|158||2.8 trillion numbers inside, and still open for anybody to download. Big sellers have to share what they earn from it.|w:Kimi_(chatbot)
flux3|FLUX.3|2026-07-23||pic|Black Forest Labs, in Freiburg|pictures video|flux2|||||It makes films as well as pictures. A sister model called Action is meant for robots.|w:Flux_(text-to-image_model)
gpt6|GPT-6 Astra|2026-09-04||openai|OpenAI|words|gpt5|9.4e+26|l|170||OpenAI’s largest training run up to then, on more than 100,000 chips in Texas. A new way of thinking makes it quicker, and harder to look inside.|w:GPT-6
gptimage25|GPT Image 2.5|2026-09-08||openai|OpenAI|pictures|gptimage|||||Draw something roughly, and it turns your sketch into a finished picture.|w:GPT_Image
suno6|Suno v6|2026-09-09||sound|Suno, in Cambridge, Massachusetts|sound|suno5|||||Made with help from record companies, and all the older versions were switched off the same day. You can change one line of a song and leave the rest alone.|w:Suno_(platform)
eleven4|Eleven v4|2026-09-28||sound|ElevenLabs, in London|sound|eleven3|||||Speech in more than 90 languages, with laughs, whispers and slamming doors written into the script.|h:elevenlabs.io/blog/eleven-v4
large4|Mistral Large 4|2026-10||mistral|Mistral AI|words|moe|1.24e+25|c|154||A trillion numbers, trained in the company’s own data centres in Europe. Its nickname is “le Chonk”.|h:mistral.ai/news/mistral-large-4/
kling4|Kling 4.0|2026-10||film|Kuaishou, in Beijing|video sound|kling|||||Half a minute of very sharp video in one go, with sound in stereo.|w:Kling_AI
hy4|Tencent Hy4|2026-11-04||china|Tencent|words||||160||It can look closely at pictures and charts, and answers in words.|h:www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/
omni|Gemini Omni 1.2 Flash|2026-11-05||google|Google|video sound||||||Up to 15 seconds of video with its own sound. If you do not like a part of it, you ask for a change.|g:changelog#11-05-2026
carbon|Gemini 4 Carbon|2026-11-10||google|Google DeepMind|words|gemini3|||170||Google’s strongest for long jobs and for computer security. In December an intruder copied some of its code.|w:Gemini_(language_model)
qwen4|Qwen4-Max|2026-11-16||alibaba|Alibaba|words|qwen3|||160||It understands pictures and video, and answers in words.|h:www.qwencloud.com/models/qwen4-max
sol|GPT-6.2 Sol|2026-11-17||openai|OpenAI|words|gpt6|||170||You can give it words and pictures, and it answers in words only.|o:models/gpt-6.2-sol
niji8|Niji V8|2026-11-24||pic|Midjourney, in San Francisco|pictures|midjourney|||||Midjourney’s sister model, for pictures in the style of Japanese animation.|w:Midjourney
nano|Nano Banana 3|2026-12-08||google|Google|pictures|nano1|||||It makes and changes pictures, up to 8,192 dots on a side, and can take one apart into layers.|g:models/gemini-nano-banana-3
midjourney9|Midjourney V9|2026-12-09||pic|Midjourney, in San Francisco|pictures|midjourney|||||The fourth new version in nine months.|w:Midjourney
lyria|Lyria 4|2026-12-15||google|Google|sound||||||Whole songs of up to five minutes, which can then be changed piece by piece.|g:models/lyria-4
opus56|Claude Opus 5.6|2026-12-21||anthropic|Anthropic|words||||176||Its makers say it is better at building things in 3D. They held it back for a while to strengthen its guards.|h:www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
ada|GPT-Ada|2026-12-21||openai|OpenAI|words||||178||Only chosen companies and researchers can use it for now. It has the highest score here.|h:openai.com/index/voyager
`;
const PRICE=`
sol|300|pages of words|$10 for a million tokens|OpenAI counts 100 tokens as about 75 words, so a dollar is about 75,000 words. A page here is 250 words. What you send costs extra, and so does the model’s own hidden thinking.|o:pricing
carbon|140|pages of words|$20 for a million tokens|Google counts 100 tokens as 60 to 80 words. We used 70, which makes 35,000 words, and a page here is 250 words. What you send costs extra, and so does the model’s own thinking.|g:pricing#gemini-4-carbon
opus56|115|pages of words|$20 for a million tokens|A rough figure. We took 75 words for 100 tokens, as for GPT, and then allowed for Anthropic’s note that its newer models use about 30% more tokens for the same text. A page here is 250 words. What you send costs extra.|h:platform.claude.com/docs/en/about-claude/pricing
qwen4|670|pages of words|$4.50 for a million tokens|We took 75 words for 100 tokens, as for GPT, because Alibaba’s own figure was not on the page. A page here is 250 words. What you send costs extra.|h:www.qwencloud.com/models/qwen4-max
nano|29|pictures|about 3.4 cents each|That is for pictures of 1,024 by 1,024 dots. Bigger ones cost more: the largest are 34 cents.|g:pricing#gemini-nano-banana-3
omni|14|seconds of video|about 7 cents a second|That is at 720p, with sound. At 4K it is about 21 cents, so a dollar lasts under five seconds.|g:pricing#gemini-omni-1.2-flash
lyria|10|whole songs|10 cents each|The price is the same however long the song is, up to about five minutes. Asking for a change costs the same again.|g:pricing#lyria-4
eleven4|8|pages read aloud|8 cents for 1,000 characters|A dollar pays for 12,500 letters, spaces and marks. We counted a page as 250 words, or about 1,500 characters.|h:elevenlabs.io/pricing/api
`;
const READ=s=>s.trim().split('\n').map(l=>l.split('|'));
