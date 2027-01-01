/* ---------- Stellamon 2: níveis, selvagens, treinadores e conversas de toda a Stella, dez anos depois ----------
   O mapa anda-se ao contrário do primeiro jogo: ilha, sul, centro, serra, norte, Gerês, Galiza, ilhas e Liga.
   Nomes e falas são provisórios. */
const S2D=(()=>{
const D={};
/* níveis por zona de selvagens */
D.NIV={verdana:[3,5],costaV:[4,6],vd_soc:[3,5],vd_are:[5,7],vd_cin:[6,9],vd_fal:[8,11],vd_nev:[9,12],vd_cra:[10,13],
costa:[12,15],r11:[14,17],r11sal:[16,18],antas:[18,20],r10:[17,21],r10monte:[20,22],zpomar:[20,22],tejo:[21,23],r9:[22,25],r9moinho:[24,26],bosque:[24,27],r8:[25,28],r8A:[25,28],r8a:[25,28],r8arco:[27,29],zenseada:[27,29],zenseadaA:[27,29],ondas:[27,30],romaria:[28,31],cova:[30,33],covaA:[30,33],mar1:[28,31],
r7:[30,33],r7p:[30,33],r7arvore:[32,34],jardim:[31,34],jardimA:[31,34],zjardim:[33,35],r6:[32,35],r6A:[32,35],r6a:[32,35],r6ilha:[34,36],cume:[35,38],r5:[35,38],r5A:[35,38],r5abrigo:[37,39],r4:[38,41],r4gruta:[40,42],zpedreira:[40,42],
vinha:[41,44],vinhaA:[41,44],r3capela:[43,45],r2:[44,47],r2A:[44,47],r2acude:[46,48],r1:[46,49],r1A:[46,49],r1moinho:[48,50],serraN:[47,50],monsara:[48,51],
ge_a:[49,52],ge_car:[50,53],ge_cas:[51,54],ge_ser:[52,55],ge_alb:[51,54],ge_rio:[53,56],ga:[53,56],
ilhas:[56,60],lagoa:[56,60],ni_ter:[56,59],ni_terA:[56,59],ni_alt:[57,60],ni_cas:[57,60],ni_casA:[57,60],ni_lag:[58,61],ni_pra:[56,59],ni_praA:[56,59],mar2:[54,57],mar3:[57,60],mar4:[57,60],mar5:[57,60],mar6:[58,61],faiola:[58,61],corva:[59,62],corvaL:[59,62],vitoria:[61,64],vitsala:[62,65]};
D.NOVAS={ge_a:[[68,9],[158,8],[54,6],[137,7],[129,5],[180,5]],ge_car:[[158,9],[43,8],[111,8],[64,7],[156,6],[68,6],[1,2],[127,2]],ge_cas:[[85,9],[141,7],[21,7],[96,5],[7,2]],ge_ser:[[137,9],[139,8],[113,7],[184,7],[38,5],[170,3],[109,2]],ge_alb:[[98,8],[102,8],[88,7],[154,6]],ge_rio:[[58,9],[26,7],[164,5],[61,6],[83,5],[4,2]],ga:[[117,9],[115,8],[81,8],[152,7],[61,6],[52,7],[199,5]]};
/* treinadores das rotas: modelo|nome|antes|ao perder|depois. A equipa sai das criaturas da zona */
const T=s=>s.trim().split('\n').map(l=>{const[id,nome,antes,fim,depois]=l.split('|');return{id:+id,nome,antes,fim,depois}});
D.TR={
ve:T(`
912|Lass Violeta|I water the whole levada before school. You're standing in my shift!|Fine. You can hold the bucket.|Ten years ago a hotel lost all its bags. My mum still tells it at dinner.
914|Terrace Farmer Abel|Everything on this island grows on a slope. Even the battles.|It rolled all the way down, that one.|Plant it crooked and it grows straight. That's farming.
913|Rambler Celeste|I only walk uphill. Downhill is somebody else's hobby.|I'm going to have to walk back down now, aren't I?|You're Justa! From the stadium! You look taller on the tiles.
911|Youngster Nico|My Stellamon and I practised in the bath! It's bigger outside!|We should've practised in a bigger bath.|I'm telling everybody I lost to a Champion. They won't believe me. I wouldn't.
915|Student Raul|I have an exam on volcanoes. This counts as studying.|I'll write that down as a small eruption.|Fun fact, this whole island is one volcano being polite.
916|Granny Filipa|I heard the lights the other night. I thought it was rain. Come here, let me see if you're awake.|Oh, you're awake.|My husband snored through the whole thing. He says so proudly.
908|Traveler Berta|I came for a week. That was in March.|I should probably call home.|Don't look at the clock here. It gets embarrassed.
914|Fisherman Zeca|The sea's been too quiet. Quiet makes me want to throw something.|Good throw. Yours, I mean.|Lights went over the water like a street at night. Nobody was walking it.
912|Lass Dina|Matilde says she'll be Champion before me. I'm practising on YOU.|Don't tell Matilde.|She practises on the boats. The boats are winning.
911|Youngster Tó|I've got a stone from the crater! It's still warm! Battle me for it!|You didn't even want the stone, did you?|It's my pocket that's warm. The stone's just a stone.`),
r11:T(`
914|Salt Worker Horácio Jr.|My father raked this salt and told jokes. I only got the rake.|He would have had a line for that.|He retired. He sits by the pans and tells the salt it's doing fine.
912|Tourist Pilar|The brochure said "quiet beach". It didn't say HOW quiet.|That's going in the review.|Two stars. The quiet was too much.
915|Student Benedito|I'm writing about ten years since the star. Hit me with something historic.|I'll put that in the footnotes.|You were there! Was it loud? Everybody says it was loud.
913|Net Mender Dulce|Knots are just arguments that somebody finished. Let's start one.|You finished it. Nice and tight.|If a knot comes loose on its own, somebody helped it.
911|Youngster Gil|My Stellamon forgot its name this morning! It remembered at lunch! Fight us!|It remembered how to lose, too.|It only forgot for a bit. Mum says I should watch the sky at night.`),
r10:T(`
914|Cork Cutter Isidro|Ten years I've had the word "cork" written on my arm. It's a tattoo now.|Cork. Still cork.|You never know when you'll need a word.
913|Sunflower Farmer Alda|They turn to face the sun again. Now they won't stop. Look at them. They're showing off.|They saw that. All of them.|Four thousand flowers watched you win. No pressure.
907|Snuffer|Stand still. It doesn't hurt. It's like blowing out a candle.|It went on burning. Why did it go on burning?|I had a Stellamon who waited for me for nine years. I didn't know. I didn't KNOW.
916|Granny Gertrudes|I've buried two husbands and one tractor. You don't scare me.|Neither did the tractor.|The tractor was the loyal one.
908|Balloonist Oriana|From up there you can see every light in Stella. There are fewer than last week.|You popped me.|I counted. A hundred and six went out over the plains on one night.
911|Shepherd Boy Quim|My flock's asleep, so this has to be a quiet battle! WHISPER!|(That was very good.)|(Thank you for keeping it down.)`),
r9:T(`
914|Miller Anselmo|The wind's been doing all the work for ten years. I'm bored out of my mind.|Finally. Exercise.|If you see a mill turning the wrong way, wave. That's my cousin.
915|Student Iria|I transferred here to study the walls. The walls are very good listeners.|They heard that.|I told a wall a secret and it echoed. We're not speaking.
913|Baker Tomásia|I'm carrying forty loaves and I'm in a hurry, so be quick about it!|Quick enough. Take the crumbs.|Brites runs the ovens at the League now. She sends the burnt ones back with notes.
907|Snuffer|You're the one from the island. She said you'd come. She said to be gentle.|I was gentle. You weren't.|We don't take them. We only take the waiting.
912|Lass Noa|I can hold my breath the whole way through a battle! Watch!|HAAAAH. Okay. I couldn't.|I saw purple. It was nice.`),
r8:T(`
908|Surfer Kai|The big waves come in winter. You'll do until then.|Wiped out. Classic.|Biggest one last year was as tall as the lighthouse. The lighthouse didn't like it.
914|Pot Setter Simão|I put empty pots in the sea every morning. That's all faith is.|Empty pot.|One day something will be in there and I'll have no idea what to do.
913|Kite Maker Aida|This one has a face on it. It looks a bit like you when you lose.|I'll have to redraw it.|It looks like me now. Fair is fair.
907|Snuffer|Do you know what they do when you don't come back? They sit by the door. All of them. The same way.|Then come back. That's what you're going to say, isn't it?|Some of us can't come back. Did you think of that?
916|Granny Hermínia|I wave at every boat. I don't know anyone on them. That isn't the point.|I'll wave at you too.|They always wave back. Every single one.
911|Youngster Duarte|I'm going to jump off the BIG rock! After this! Unless I win, then I have to go home!|Big rock it is.|I looked over the edge. I'm going home.`),
r7:T(`
915|Botanist Eulália|Nine kinds of fern and you've stepped on six of them.|Now it's seven.|The purple ones hum if you're nice to them. I'm rarely nice to them.
912|Lass Íris|I'm not lost! I'm exploring in a circle!|You found me. Again.|I've passed this tree eleven times. We're friends.
914|Charcoal Burner Elói|Smoke goes up, trouble comes down. Which one are you?|Trouble. Knew it.|I saw people in grey carry a lantern through here. It was full, and it was crying.
907|Snuffer|She sat with my mother on her last night. Nobody else came. So I don't care what you think of her.|I still don't care.|She held her hand. Then she held her Stellamon's paw, and it stopped shaking. Tell me that's evil.`),
r6:T(`
914|Raftsman Eliseu|The river does the walking. I just complain.|The river saw that.|Downstream is easy. It's coming home that takes a pole.
913|Slate Cutter Noémia|One tap and it splits clean. One tap. Ready?|Clean as you like.|Every roof in Piodela is mine. If it rains on you, it's personal.
915|Poet Lúcio|I write only about water. Drip. That was one.|Splash. That's the sequel.|Baltasar left for the League and took all his selves. The library's very empty without them.
916|Granny Doroteia|I walk to the next village every day to tell them they're wrong.|You're wrong too. But well done.|About what? I'll know when I get there.`),
r5:T(`
914|Snow Clearer Bento|I shovel it down, it comes back up. We understand each other.|Buried.|There was a house up here that took in Stellamon. I cleared its path for years. Then one winter nobody asked me to.
912|Skier Tessa|I don't know how to stop! That's not a figure of speech!|Oh, that's how.|I'm going to stand here. Standing is new. I like it.
913|Wool Spinner Adosinda|One scarf a week for ten years. I have no neck left to cover.|Take a scarf. Please. Take several.|André buys two every winter. He says they're for his rivals.
908|Climber Judite|Everybody wants the summit. I like the bit just before it.|And there's the summit.|The view's the same, but you still have something to look forward to.`),
r4:T(`
914|Chestnut Roaster Ivo|Hot chestnuts! Hot battles! No refunds!|All right, one refund.|Blow on it first. The chestnut. Not me.
911|Little Careto Zito|I'm the scariest one in Trasmonte! BOO! Why aren't you running?|Can you pretend? My brother's watching.|He saw. He says you ran a bit. Thank you.
915|Bell Student Aurélio|I'm learning the bells. So far I've learned that they're loud.|WHAT?|WHAT?
916|Granny Balbina|I danced on this road before it was a road.|I'd dance again. My knees have asked me not to.|The knees went first. The feet never forgave them.
907|Snuffer|You could give yours to us. They'd stop looking back at the door every time you leave a room.|They looked back. At you. The whole time.|Mine used to do that. I keep checking the door myself, now.
913|Granite Carver Leonilde|I'm carving a Champion. Turn your head. Now battle me with your head like that.|Lovely profile. Even when winning.|It's André. He sent the nose back twice.`),
r3:T(`
914|Grape Treader Fausto|Left foot, right foot, left foot, victory!|Wrong foot.|You can tell a good year by the socks.
912|Lass Glória|I can carry two baskets AND beat you!|Dropped the baskets.|They bounced. Grapes are braver than people think.
916|Granny Eufémia|The good bottle is for when somebody comes home. I've been keeping it eleven years.|I might open it today. Just to look at it.|He'll come. And if he doesn't, it'll be a very good bottle.
915|Student Gaspar Jr.|No relation. Everybody asks. Battle me before you ask.|You were going to ask.|He came to our school once. He read us a story and did every voice.`),
r2:T(`
911|Youngster Luca|Gustavo teaches my class! He told us never to skip a lecture! Then he winked!|I'm going to need a note for my parents.|He sets things on fire on Fridays. For education.
913|Postwoman Odete|Letter for you. It says "battle". I wrote it just now.|Return to sender.|People write to Stellamon who don't remember them. I deliver those as well.
914|Dune Keeper Baltar|These dunes used to be over there. They've always been trouble.|They moved while we were fighting. Did you see?|Good night, dune. That's how you do it. You have to be polite.
908|Tram Fan Noel|I've photographed every tram in Ribera! You're not a tram, but hold still!|Blurry. You move too much.|Number 22. That's my favourite. Don't tell 18.`),
r1:T(`
914|Farmhand Zé|You walked over my seedlings ten years ago. I never forgot. HA. That's a joke now, isn't it?|All forgiven.|Watch the edge of the path. There's always seedlings.
912|Lass Inês|I counted the pumpkins again! Four hundred and twelve! Then one rolled away!|Four hundred and eleven.|I'm going to be an accountant.
916|Granny Olinda|Seventy years on this road and still nobody says hello properly.|There. That was a hello.|You used to pull a little cart up here with your father. You sang. Badly. It was lovely.
911|Youngster Pepe|My brother says he beat you once! Did he?|He did NOT.|I'm going home to have a conversation with my brother.`),
vm:T(`
914|Wall Walker Damião|One foot in one valley, one foot in the other. I'm undefeated in both.|Defeated in both.|If the fog comes down, stand still. It gets bored.
913|Herb Picker Quitéria|This one cures headaches. This one causes them. I mix them up on purpose.|My own medicine.|Don't lick your fingers until Monsara.
908|Pilgrim Gaspara|I'm walking to Compostella. Then I'm walking back. People forget about that part.|I'll sit for a bit.|The shell's for drinking. And for showing off.
907|Snuffer|We're nearly finished. A few more, and nobody in Stella will ever have to wait again.|Nearly. We were so nearly.|She says it's like snow. Quiet, and then even quieter.`),
ge:T(`
914|Granary Guard Xisto|Forty granaries, one key, and I've lost it. So nobody passes.|You could've said you weren't here for the maize.|It was in my hat. It's always in my hat.
915|Ranger Student Lia|I'm supposed to count everything that lives here. You're number nine hundred and three.|I've lost my place.|One. Two. Three. It's fine. I have all summer.
913|Honey Keeper Zulmira|They're calm if you're calm. Are you calm?|I wasn't calm.|Heather honey. It tastes like being told off by a mountain.
908|Hiker Ramiro|My map says there's nothing here. I love that about it.|I'll draw you on it.|A dragon, a waterfall and you. Now it's a proper map.`),
ga:T(`
908|Pilgrim Uxía|Eight hundred kilometres in these shoes, and they've only got worse.|Eight hundred and one.|My feet and I will be talking about this for years.
914|Bagpiper Brais|I'll play you in, I'll play you out! Same song both times!|That was the sad version.|It's the same song. You just heard it differently.
913|Shell Seller Sabela|Everyone takes a shell home. Nobody asks the shell.|It says you win.|It says that to everybody.
911|Youngster Antón|My gran says there's a line of lights that walks at night! I'm not scared! Are you?|I'm a bit scared.|You hold the candle, then you can't put it down. That's what gran says. Don't take any candles.
907|Snuffer|I came all this way so that mine would forget me. It got here before I did. It was waiting at the gate.|What was I supposed to do? It was wagging.|It's asleep on my coat. I haven't told her.
915|Scholar Iago|There are four spellings of this road and a fight for each one.|You spell it better.|Compostella. Field of the star. One of the four, anyway.`),
ni:T(`
914|Tea Grower Bettencourt|The only tea in Stella grows on this hill. You may be impressed.|I need a cup of tea.|Two minutes. Not three. Three's a crime.
913|Steam Cook Natália|My stew's been underground since six. I've got time to kill.|Stew's ready.|You bury it, the ground cooks it, and you say thank you to the ground. That's the recipe.
912|Lass Graça|I've been to all nine! In one day! I was sick on six!|Seven.|The ninth one's the best. It was standing still.
915|Volcano Student Teo|It's not dangerous! It's just very, very warm underneath! ALL of it!|Warmer than I thought.|If it whistles, walk. If it stops whistling, run.
908|Lookout Rosália|I sit up here and shout when something big goes by. SOMETHING BIG!|Something big went by.|My grandfather shouted so they could chase them. I shout so they can be left alone.`),
vi:T(`
913|Veteran Carlota|Nineteen climbs. Nineteen losses. The chair's on its third set of legs.|Twenty.|Sophia retired before I could beat her. I sent her a very stern card.
914|Veteran Aníbal|My knees are at the bottom of the hill. I came up without them.|I can hear them laughing.|André runs up this. For fun. Something's wrong with him.
915|Scholar Leonor|You still do the thing with your eyebrow. I wrote a thesis on it.|Chapter four, confirmed.|Two hundred pages. One eyebrow.
911|Prodigy Xico|I'm twenty-one now and I still lost to Amelie. She's in the League. She remembered my name.|She made me cry in a completely new way.|I'm going to win one day. I've got the shoes.
912|Runner Alba|Whoever gets to the top second is lunch!|I'm not even hungry.|You're bringing the lunch. That's how second works.`)};
D.PARA=id=>/^(ve_|vd)/.test(id)?'ve':/^r11/.test(id)?'r11':/^(r10|antas)/.test(id)?'r10':/^r9/.test(id)?'r9':/^(r8|oc_|r7d)/.test(id)?'r8':/^r7/.test(id)?'r7':/^r6/.test(id)?'r6':/^(r5|cume)/.test(id)?'r5':/^r4/.test(id)?'r4':/^r3/.test(id)?'r3':/^r2/.test(id)?'r2':/^r1/.test(id)?'r1':/^(vm_|mo_)/.test(id)?'vm':/^ge/.test(id)?'ge':/^ga/.test(id)?'ga':/^(vit)/.test(id)?'vi':/^(ni_|nn|mar|corva)/.test(id)?'ni':null;
/* habitantes: modelo|nome|fala. Ocupam os sítios das pessoas do primeiro jogo, pela mesma ordem */
const V=s=>s.trim().split('\n').map(l=>{const[id,n,t]=l.split('|');return{id:+id,n,t}});
D.VL={
algaria:V(`913|Pastry Cook|Almond cakes shaped like fish. Ten years on, I finally got the tail right.
912|Girl|I built a sandcastle with a League in it. André's in it. He keeps falling over.
916|Sunbather|I've been on this towel since the last time you were here.
914|Ferry Captain|The boats run again since the fog lifted, but nobody wants to sail after dark.`),
algaria_b:V(`914|Old Fisherman|The nets come up with little lights in them, some nights. We put them back.
913|Net Mender|My Shrimpy looked at me on Monday as if I'd come to read the meter.
911|Boy|I'm guarding the boat. From the grey people. I've got a stick.`),
luzia:V(`914|Pot Fisher|The oven's still going. The village mascot hasn't moved since you left. Neither have I.
916|Old Lady|A lady in a starry blue coat asked if my Stellamon ever waits for me by the door. I said of course it does. She smiled, and it looked like it hurt.
913|Tile Painter|I painted the night the star broke. A thousand dots. I went through nine brushes.
911|Boy|My Stellamon still knows me! I ask it every hour!`),
almenda:V(`914|Choir Leader|We've got forty voices now. Thirty-eight can sing.
916|Old Lady|My husband's voice went last spring. The choir leaves a space where he stood. It's the loudest part.
911|Boy|I'm not a boy, I'm nineteen! I was the one with the ball! I've still got it.
913|Baker|I wrote the bread soup recipe on the wall. In paint. Never again.`),
almenda_b:V(`914|Singer|We practise in the yard so that nobody can say they didn't hear.
913|Seamstress|I set the table for two again. This time I know who it's for. She's late.
912|Girl|If you stand in the middle, the song goes all the way through you.`),
mertela:V(`913|Whitewasher|Every wall, every spring. The wall underneath is about this thin by now.
916|Old Lady|The mascot had a bad week. It looked at the village like a guest. Then the bell rang and it was itself.
914|Shepherd|Something runs through here at dusk. It won't come near people. It cries like it's lost its keys.`),
tagira:V(`913|Tram Driver|Seven hills, one brake. I've had the same brake for ten years. Don't think about it.
914|Guitar Maker|Amelie sings at the League now. Tagira gets her on Sundays. We count the Sundays.
916|Old Lady|My window still faces the river. I still wave at it. It's a good river.
911|Boy|The gym's shut! I climbed the fence! It's just chairs!
915|Student|There's a queue at the clinic. Trainers whose Stellamon don't know them. Nobody in it is talking.
912|Lass|I saw a Stellamon walk past its own trainer yesterday. It said sorry. With its face, I mean.`),
tagira_b:V(`916|Neighbour|From up here you see the lights come off the roofs, one by one. Like people going to bed.
914|Roofer|I fix the tiles. I'm not allowed to fix anything else.
912|Lass|I dance up here so the neighbours can't complain. They complain.`),
obela:V(`913|Baker|Brites took the big shovel to the League. We're on the small shovel now. Everything's a roll.
914|Gate Guard|The walls keep everything out. They didn't keep THAT out.
916|Old Lady|My cherry cups are the same size. It's your hand that got bigger.
911|Boy|I ran all the way round the walls! My Stellamon ran the other way! We met in the middle and it KNEW me!`),
obela_b:V(`914|Wall Painter|Blue at the bottom, white on top. If you do it the other way round, somebody writes to you.
915|Student|I count the stones. There's one missing. I think I'm standing on it.`),
alcoba:V(`913|Cook|Two swords on the wall, two plates on the table. He eats nothing and she leaves the crust.
914|Monk|They haven't been apart in ten years. Whatever is taking the lights, it hasn't dared to come in here.
916|Old Lady|Ghosts don't forget. That's the whole trouble with them. And the whole point.
912|Girl|I leave them a rose every Friday! On Saturday it's in water!`),
ondaria:V(`914|Fisherman|The waves are the same height. It's me who's shorter.
913|Dried Fish Seller|Seven skirts. I'm wearing nine. It's a cold year.
908|Surfer|Tomé's on the other side of the world. He sends one postcard a year. It just says "WAVE".
916|Old Lady|The lighthouse lamp went out on Tuesday. The bulb's fine. The keeper's Stellamon used to light it, and it forgot how.`),
ondaria_b:V(`914|Lighthouse Keeper|Thirty years it lit that lamp with me. Now it looks at the lamp, and then it looks at me, and it's so polite.
912|Lass|You can hear the sea in the shell. In this one you can hear my brother.`),
aveira:V(`914|Salt Raker|The canals are full again. Mind your feet. And your sandwich.
913|Boatwoman|Red prow, green stripe, rude picture. She's the prettiest boat in Aveira.
911|Boy|I fell in twice today! My record's nine!
913|Sweet Seller|Egg yolk and sugar in a little wafer shell. The nuns invented it. The nuns were having a good time.`),
mondela:V(`915|Student|Finals. I've read the same page four times. It's a lovely page.
914|Boat Punter|The serenades are back on Thursdays. Bring a cushion.
916|Widow|Baltasar left me his hat to look after. It writes, some nights. Only short ones.
913|Bookbinder|The library lends to anyone. It only asks that you come back.`),
mondela_b:V(`915|Poet|I'm waiting for a rhyme for "Stellamon". I've been waiting since second year.
912|Lass|I leave my poems on the bench and people correct them. It's a very rude bench.`),
piodela:V(`914|Slater|Dark roofs, dark walls, dark bread. We keep the light indoors.
916|Old Lady|There was a house, up on the snow. People dropped their Stellamon off for a weekend. Some weekends are very long.
913|Weaver|The mascot sleeps on my step. It checks if I'm home. I go out and come in again, just for it.`),
monte:V(`914|Shepherd|Dr. Anselmo still walks up here every morning. He doesn't treat anybody. He says he's looking at the view. He's treating the view.
913|Cheese Seller|It has to be cut with a spoon. If you used a knife, please leave.
912|Skier|I live here now! I couldn't find the way down!
916|Old Lady|The Waiting House is up past the tarn. It's been shut five winters. There are still bowls on the step.`),
monte_b:V(`914|Shepherd|My lad's gone to the city. His Stellamon stayed. It sits on that rock and faces the road.
913|Spinner|You could hear them at night, from that house. They never barked or cried. They just breathed, all together, facing the door.`),
trasmonte:V(`914|Mask Carver|Caetano retired. He says so every year. Then he hears a cowbell and he's off.
911|Little Careto|I'm in the parade this year! I'm the BACK HALF!
916|Granny|A mask doesn't hide who you are. It hides who you were this morning.
913|Baker|If the ground shakes, it's a dance. If it shakes twice, it's lunch.`),
trasmonte_b:V(`914|Bell Maker|Every bell has a name. I'm not telling you which one's named after me.
915|Apprentice|I tuned this one by ear. The ear's still ringing.`),
vimara:V(`914|Stonecutter|The king's still on his pedestal. He's put on weight. He's stone. I don't ask.
916|Old Lady|He never stepped on my beans, that statue. Ten years of beans.
911|Boy|There's a gym in the CASTLE now! With ARMOUR! And one of them BLINKS!
914|Castle Guard|The Captain's inside. She took the armour off for her wedding. Once.`),
dourin:V(`913|Grape Picker|Ferreirinha doesn't battle any more. She says the vines are winning.
914|Cooper|A barrel's only planks that learned to hold on to each other.
916|Old Lady|You trod our grapes the year the star broke. It's a very odd wine. Everybody who drinks it hums.`),
dourin_b:V(`914|Quinta Keeper|The house is for sale. The Stellamon in the yard isn't. It's waiting for the family. I bring it soup.
912|Girl|I sit with it after school. We wait together. It's not so bad with two.`),
pinhela:V(`914|Train Driver|The six-fifteen's late. It's been late since you were a boy.
913|Treader|Same feet, better grapes.
916|Old Lady|I sold my late husband's boat, and it sailed past my window the next day. It looked happy.`),
ribera:V(`914|Tram Driver|Six bridges, and everybody uses the same one.
915|Student|Professor Gustavo! He's the best one we've got! He's also the reason the west lab has no roof.
916|Old Lady|I hung a lantern on the balcony for every light that went over. I've run out of balcony.
913|Fish Seller|Fresh today! Everything's fresh today! Yesterday was somebody else's problem!
911|Boy|There's a gym at the university! You have to take an EXAM! On PURPOSE!`),
ribera_b:V(`914|Painter|I've been painting this view for twelve years. It keeps moving the boats.
912|Lass|We come up here to shout. AAAAH! See? Better.`),
estela:V(`914|Farmer|The dunes ate my fence again. I respect it.
916|Old Lady|We used to have a man here with a Pedrocru, always about to leave. Edgar. He finally left. North, he said. The mountains.
911|Boy|I'm from Estela! Like the STAR! No, not like the star, like HERE!
914|Seaweed Gatherer|The mascot hauled forty carts last week. It's showing off for you.`),
barcela:V(`913|Potter|Filomena's at the League. She sends the cracked ones back with a kiss drawn on.
914|Mr. Joaquim|You still walk like your father. Slowly, and into things.
915|Tomás|I was her apprentice! I run the wheel now! It mostly runs me!
916|Granny|Four hundred little clay birds, and each one whistles a bit flat. That's how you know they're ours.`),
vianela_b:V(`916|Old Lady|That's your window, up there. It still sticks. I open it on Sundays, to remind it.
912|Girl|My gran says you broke a lamp here with a ball. Ten years ago! It's FAMOUS!
911|Boy|I'm going to have six Stellamon, and they're all going to sleep on my bed. My mum doesn't know yet.`),
barcela_b:V(`914|Kiln Master|Never open it early. It's still thinking.
912|Lass|I dropped a bowl and it didn't break. I'm a bit scared of it now.`),
monsara:V(`914|River Guard|That's Galiza, across the water. Same rain. Different umbrella.
913|Vine Grower|We send them wine and they send it back in better bottles.
916|Old Lady|The dragon parade's in June. The dragon's cousin works at the post office.
911|Boy|I can throw a stone to another COUNTRY! Nearly!`),
cova:V(`916|Pilgrim|People light candles here for whoever they're waiting for. There've never been so many.
914|Candle Maker|I can't keep up. I've started making them shorter.`),
nineisles:V(`914|Harbour Master|You came on a calm day. We had one of those in April, too.
913|Stew Cook|Six hours in the ground. The ground's a better cook than my sister.
911|Boy|The lake's two colours! It's because a shepherd and a princess cried in it! That's GEOGRAPHY!
912|Lass|Our gym's in the crater! If you lose you get a free bath!`),
faiola:V(`914|Harbour Master|Paint your name on the wall, or the sea takes offence.
913|Café Owner|There's a letter here for you. No, wait. That's from nineteen years ago. Different Justa.
908|Sailor|I've crossed four times. The fifth one's my last. I say that every time.
911|Boy|There's a Coddle bigger than our house! My house is quite small!`),
corva:V(`914|Rock Keeper|Twelve people live here. I'm nine of them on a windy day.`),
liga:V(`910|League Clerk|Four masters, then the Champion. Same rules as your day. Better chairs.
911|Fan|I've been in line for ten years. I finally got a ticket. I sold it. I just like lines.
914|Scarf Seller|André scarves! They've got his face on them! He chose the face!`)};
/* casas: quem lá mora agora */
D.CASA={casaV:'916|Dona Aurora|Sit down, sit down. I remember the whole song now, last note and all. I sing it to the kettle.',casaA:'914|André\'s Grandpa|He\'s Champion, you know. He told me. Then he told me again. Then he sent a postcard.',casaB:'914|Mr. Joaquim\'s Nephew|He\'s out. He\'s always out. He says a house is for storing soup.',casaR:'913|Nurse|We still find them homes. Every baby Storker that hatches learns the way to this window.',casaD:'913|Harvester|Boots off! The floor\'s cleaner than the wine.',casaT1:'914|Mask Maker|This one\'s for you. It isn\'t finished. Neither are you.',casaT2:'914|Stick Dancer|Tap, tap, turn. If you lose a finger, you were on the wrong tap.',casaM:'914|Shepherd|The fire\'s on. It\'s always on. That\'s not me, that\'s the fire.',casaP:'913|Letter Writer|I write letters for people who\'ve lost the words. This month they all start the same way: "Do you remember me?"',casaO:'914|Fisherman|If the sea\'s flat, don\'t trust it. If it\'s rough, at least it\'s honest.',casaOb:'913|Chocolate Maker|Dark, milk, and one with salt. The salt one\'s for people who say they don\'t like chocolate.',casaTa:'914|Tile Painter|I did you. Third tile from the left. You\'re the blue one. Everybody\'s the blue one.',casaAl:'916|Seamstress|My sister came! She\'s in the garden. She says the soup needs salt. It\'s wonderful.',casaCo:'914|Coppersmith|Lid on. Don\'t peek. I\'ve been saying that for ten years, and you\'re peeking.',casaVm1:'914|Stonecutter\'s Son|He carved the broom. I carved the dustpan.',casaVm2:'914|Night Guard|The king and I keep the same hours. He tells better jokes.',casaAv1:'913|Boat Painter|I paint the rude side first. Then the paint\'s fresh.',casaAv2:'913|Sweet Cook|Forty yolks. Don\'t ask what I do with the whites. I bathe in them. That\'s a joke.',casaAl1:'913|Cook\'s Daughter|She\'s set two places for the ghosts every night of my life. I thought everybody\'s family did that.',casaAl2:'908|Pilgrim|One more stamp and the book\'s full. I might buy another book.',casaEs:'914|Farmer\'s Son|Everybody asks if the region\'s named after us. Yes. Obviously. Next.',casaPi:'914|Station Master|I announce the trains. Then I apologise for them.',casaPd:'916|Weaver|I\'m making a blanket big enough for the whole village. We\'ve all got to want the same colour.',casaMe:'913|Whitewasher|If you lean on that wall, you\'re part of it now.',casaLu:'914|Pot Fisher\'s Son|He\'s asleep. The pots are asleep. Even the oven\'s having a lie down.',capelaAlc:null,oficinaChv:'914|Blacksmith|Chavim\'s asleep behind the anvil. Every lock in Trasmonte\'s a bit loose tonight.'};
return D})();
