/* cidades maiores: cada terra ganha um bairro novo, ligado por um caminho que sai de um lado livre da terra.
   O mapa antigo e as cenas da história ficam como estavam. Cada bairro tem casas, um sítio próprio, gente e um pedido. */
const BAIRROS={};
/* pedido de um habitante: quer ver uma criatura apanhada, e dá um prémio uma só vez */
const pedido=(k,id,n,x,z,ry,o)=>({k,id,n,x,z,ry,q:()=>!f_()['q_'+k],f:async()=>{const f=f_();if(f['q_'+k])return fala(n,o.depois);if(J.dx[o.quer]!=2){for(const t of o.pede)await fala(n,t);return}for(const t of o.obrigado)await fala(n,t);f['q_'+k]=1;await MUNDO.recebe(o.premio[0],o.premio[1]||1);if(typeof grava=='function')grava()}});
function bairro(terra,d){d.id=terra+'_b';d.terra=terra;BAIRROS[terra]=d;
 MAPAS[d.id]=()=>{if(!d._volta){try{MAPAS[d.via||terra]()}catch(e){}}if(!d._volta)d._volta=[0,0,0];const R=rngT(d.id),m=new Mapa(d.id,{nome:d.nome,mus:d.mus||terra,luz:d.luz||'dia',cx:0,cz:-14,base:terra});m.fundo(...(d.fundo||[]));
  m.area(-3.4,-8,3.4,6);m.area(0,-17,10.5);m.area(-13,-21,13,-13);
  const rua=curva([[0,7],[0,0],[.6,-6],[0,-10]],2),sh=fita(rua,1.3,R);sh._org=1;m.cam(sh,d.piso||'terra');m.cam(cir(0,-17,6.2),d.piso2||'calc');m._lin=[[rua,1.6]];m.duro=(x,z)=>Math.hypot(x,z+17)<6.4||rua.some(p=>Math.hypot(x-p[0],z-p[1])<1.6);
  const C=d.cores||[['#f4efe6','#b5552c']],casas=[[-9.2,-24.6],[-3.2,-27.4],[3.4,-27.4],[9.4,-24.6],[-12.6,-17.4],[12.6,-17.4]].slice(0,d.casas||5);Vias.largo(m,d,casas);casas.forEach(([x,z],i)=>{const c=C[i%C.length];m.casa(x,z,Vias.ativo?{parede:c[0],telh:c[1],por:C[(i+1)%C.length][1]}:{})});
  m.arvs((d.arv||[[-6.4,-9.4,1,'b'],[6.4,-9.6,1,'b'],[0,-17,1.1,d.arvore??1]]));
  m.placa(1.9,-3,d.placa);if(d.placa2)m.placa(-4.6,-13.4,d.placa2);
  (d.itens||[]).forEach(([k,q,esc],i)=>m.item([-7.6,7.8,-10.4,10.6][i%4],[-13.6,-13.4,-20.4,-20.6][i%4],k,q||1,esc||0));
  m.vai(-3.4,3.4,3.4,5.6,d.via||terra,d._volta[0],d._volta[1],d._volta[2]);m.mata(-30,-44,30,18,...(d.mata||[]));m.relva(...(d.relva||[3200]));m.sp=[0,-1.2];if(d.montes!==0)m.montes(d.montes,-48);return m.acaba()};
 GENTE[d.id]=()=>[...(d.q?[pedido(d.id+'_q',d.q.id,d.q.n,-3.6,-14.6,.9,d.q)]:[]),...d.gente.map((g,i)=>pes(d.id+'_p'+i,g[0],g[1],[4.2,-5.4,6.6][i],[-15.4,-20.4,-20.8][i],[-.8,.6,-.5][i],g[2]))]}
/* a ligação: antes de a mata da terra ser plantada, abre-se um caminho num lado sem saídas e põe-se lá a porta para o bairro */
{const a0=Mapa.prototype.acaba;Mapa.prototype.acaba=function(...a){const d=BAIRROS[this.id];if(d&&!d.via&&!this._bairro){this._bairro=1;try{abreBairro(this,d)}catch(e){console.warn('bairro',this.id,e.message)}}return a0.apply(this,a)}}
function abreBairro(m,d){const livreP=(x,z)=>m.livre(x,z)&&!(m.nada&&m.nada(x,z))&&!m.col.some(c=>c.h>.3&&(c.x0!=null?x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1:Math.hypot(x-c.x,z-c.z)<c.r));
 /* zona a que se chega a pé a partir do ponto de entrada da terra */
 const S_=.5,kk=(x,z)=>Math.round(x/S_)+','+Math.round(z/S_),s0=m.sp||[0,0],Q=[[s0[0],s0[1]]],V=new Set([kk(s0[0],s0[1])]);while(Q.length){const[x,z]=Q.pop();for(const[dx,dz]of[[S_,0],[-S_,0],[0,S_],[0,-S_]]){const nx=x+dx,nz=z+dz,q=kk(nx,nz);if(!V.has(q)&&livreP(nx,nz)){V.add(q);Q.push([nx,nz])}}}
 const chega=(x,z)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(V.has(kk(x+a*S_,z+b*S_)))return true;return false};let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const a of m.areas){if(a.length==3){x0=Math.min(x0,a[0]-a[2]);x1=Math.max(x1,a[0]+a[2]);z0=Math.min(z0,a[1]-a[2]);z1=Math.max(z1,a[1]+a[2])}else{x0=Math.min(x0,a[0]);z0=Math.min(z0,a[1]);x1=Math.max(x1,a[2]);z1=Math.max(z1,a[3])}}
 const P=m.portas.filter(p=>p.x0!=null),perto=(x,z,f=1)=>P.some(p=>x>p.x0-7&&x<p.x1+7&&z>p.z0-7&&z<p.z1+7)||m.col.some(c=>c.x0!=null&&x>c.x0-2.2*f&&x<c.x1+2.2*f&&z>c.z0-2.2*f&&z<c.z1+2.2*f);
 const lados=d.lado?[d.lado]:['N','L','O','S'];for(const F of[1,.55,.3,.1])for(const L of lados){const ver=L=='N'||L=='S',lo=ver?x0:z0,hi=ver?x1:z1,mid=(lo+hi)/2;
  for(let k=0;k<(d.em!=null?.1:(hi-lo)/2-3);k+=1.5)for(const s of[1,-1]){const t=d.em!=null?d.em:mid+s*k,borda=L=='N'?z0:L=='S'?z1:L=='O'?x0:x1,dir=(L=='N'||L=='O')?-1:1;
   /* procura a borda real da zona de andar nesse ponto */
   let b=null;for(let q=0;q<22;q+=.5){const c=borda-dir*q,x=ver?t:c,z=ver?c:t;if(m.livre(x,z)){b=c;break}}if(b==null)continue;const bx=ver?t:b,bz=ver?b:t;if(perto(bx,bz,F))continue;if(!chega(ver?bx:bx-dir*1,ver?bz-dir*1:bz))continue;
   const ex=ver?t:b+dir*9,ez=ver?b+dir*9:t;if(m.nada&&(m.nada(ex,ez)||m.nada((bx+ex)/2,(bz+ez)/2)))continue;m.area(Math.min(bx,ex)-2.6,Math.min(bz,ez)-2.6,Math.max(bx,ex)+2.6,Math.max(bz,ez)+2.6);{const r=[Math.min(bx,ex)-3.4,Math.min(bz,ez)-3.4,Math.max(bx,ex)+3.4,Math.max(bz,ez)+(d.calc?6.4:3.4)],den=(x,z)=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3];for(const k in m.arv)m.arv[k]=m.arv[k].filter(a=>!den(a[0],a[1]));m.col=m.col.filter(c=>c.x0!=null||!den(c.x,c.z))}
   const so=d.calc?-.6:1.5,sh=fita(curva([[bx-(ver?0:dir*so),bz-(ver?dir*so:0)],[(bx+ex)/2+(ver?.5:0),(bz+ez)/2+(ver?0:.5)],[ex,ez]],2),1.15,rngT(m.id+'b'));sh._org=1;m.cam(sh,'terra');
   m.placa(bx+(ver?2.1:dir*2),bz+(ver?dir*2:2.1),d.seta);
   m.vai(ver?ex-2.6:(dir>0?ex-1.6:ex-.6),ver?(dir>0?ez-1.6:ez-.6):ez-2.6,ver?ex+2.6:(dir>0?ex+.6:ex+1.6),ver?(dir>0?ez+.6:ez+1.6):ez+2.6,d.id,0,-1.2,PI);
   d._volta=[ver?t:b+dir*5.4,ver?b+dir*5.4:t,L=='N'?0:L=='S'?PI:L=='O'?PI/2:-PI/2];d._porta=[ex,ez];return}}
 throw Error('sem lado livre')}
/* a volta do bairro precisa de saber onde fica o caminho na terra: constrói-se a terra uma vez, à primeira necessidade */
bairro('vianela',{lado:'L',em:2.85,nome:'The Kitchen Gardens',seta:'The Kitchen Gardens. Mind the cabbages.',placa:"The Kitchen Gardens. Everything in Vianela's soup starts here.",
 q:{id:914,n:'Gardener Silvano',quer:43,pista:"Small, green, with leaves for wings. It keeps landing on the bean poles.",pede:['Something keeps landing on my bean poles and leaving before I get a look at it.', 'Small, green, leaves for wings. If you ever catch one, come and show me.'],obrigado:["That's it! An Azetini! So that's who's been pruning my beans.", 'It did a better job than I do. Here. For the introduction.'],depois:'I leave a pole free for it now. It comes back every morning.',premio:['guia',5]},
 gente:[[916,'Old Lady','Three generations of my family have weeded this row. The weeds are winning.'],[912,'Girl',"If you pull a carrot and it has two legs, you have to put it back. That's the rule."],[911,'Boy',"I'm guarding the strawberries. From me, mostly."]],cores:[['#f4efe6','#b5552c'],['#e9d9b4','#8a5a3c']],itens:[['cha',2],['guia',2]]});
bairro('barcela',{nome:'Kiln Row',seta:'Kiln Row. Hot bricks. Hands off.',placa:'Kiln Row. The big oven bakes pots on weekdays and bread on Sundays.',
 q:{id:915,n:'Apprentice Benta',quer:79,pista:"I need a model for a clay pot. Something slow and soft that might melt before I finish.",pede:["Filomena wants a pot shaped like a Slumug. I've never seen one sit still long enough to copy.", 'If you catch one, bring it by. I only need a minute.'],obrigado:["Hold it there. Don't let it melt. Perfect.", "That's the best pot I've ever thrown. Take this before I get sentimental."],depois:"It's on the top shelf. Filomena hasn't said anything. That's high praise.",premio:['guia2',3]},
 gente:[[914,'Kiln Master','Too hot and it cracks. Too cold and it sulks. Clay is exactly like my wife.'],[916,'Bread Woman','Sunday loaves go in after the last pot comes out. They taste a little like a vase. Nobody minds.'],[911,'Boy',"I made a whistle shaped like a Rooscelos. It only plays one note. It's a good note."]],cores:[['#e7c9a0','#a4532e'],['#f1e2c6','#8a4a2c']],itens:[['cha',2],['broa',1,1]]});
bairro('ribera',{nome:'The Lookout',seta:'The Lookout and the Botanical Garden. Two hundred steps. Worth it.',placa:'The Lookout. All seven bridges, if the fog behaves.',
 q:{id:915,n:'Botanist Albertina',quer:52,pista:"My drawings include every thistle in the garden except the one that walks.",pede:['The garden has every thistle in Stella except the walking kind.', "A Cardy. If you catch one, I'd like to compare it to my drawings."],obrigado:['Remarkable. The spines are softer than I drew them.', "I'll correct the plate. And you take this, for science."],depois:'Page forty-one, revised. It has your name in the footnote.',premio:['guia2',3]},
 gente:[[908,'Tourist',"I counted six bridges. A man told me there are seven. I think he's selling something."],[912,'Student','We come up here to study. Nobody has ever studied up here.'],[914,'Gardener','That palm came from across the sea in a hatbox. It has outlived four directors.']],cores:[['#efe9dc','#7a8fa6'],['#f3d9b0','#a4532e'],['#dfe6ea','#5a6f86']],itens:[['guia',3],['caldo',1]]});
bairro('dourin',{lado:'L',em:-7.5,nome:'The Old Quinta',seta:'The Old Quinta. The gate is open. It always was.',placa:"The Old Quinta. Nobody has pressed grapes here in thirty years. The vines didn't get the message.",
 q:{id:916,n:'Vintner Leopoldina',quer:119,pista:"A little flame used to sit on the grape press at night and keep the must warm.",pede:['When I was a girl, a little flame used to sit on the press at night and keep the must warm.', "A Lumpiri. I haven't seen one since. Would you show me one, if you find it?"],obrigado:['There you are. Same little face.', "I thought I'd imagined it. Thank you, child. Take these. I won't be needing them."],depois:'I leave the cellar door open now. Just in case it wants to come in.',premio:['canela',2]},
 gente:[[914,'Caretaker',"I sweep the yard every morning. For whom? I couldn't tell you. It needs sweeping."],[911,'Boy',"There's a barrel in there bigger than my house. I shouted into it. It shouted back, but later."],[912,'Girl','The grapes here are free if nobody sees you. Somebody always sees you.']],cores:[['#efe4cc','#8f3f2c'],['#f6efdf','#a4532e']],itens:[['caldo',2],['guia2',1,1]]});
bairro('trasmonte',{nome:"The Bell-Maker's Yard",seta:"The Bell-Maker's Yard. You'll hear it before you see it.",placa:"The Bell-Maker's Yard. Every cowbell in the winter parade was hammered here.",
 q:{id:914,n:'Bell-Maker Aníbal',quer:72,pista:"My forge is cold. I need a spark from a creature that carries its own lightning.",pede:['A bell needs a spark at the very end, to set the voice. My forge has gone cold on me.', "There's a Stellamon that carries its own lightning. A Sparkoose. Bring one, and I'll finish Caetano's bell."],obrigado:['Stand back. One touch. There. Hear that?', "That's a bell that could wake February. Take this. It's been lucky for me."],depois:"Caetano rang it once and frightened himself. Best review I've ever had.",premio:['figa',1]},
 gente:[[916,'Old Lady','The red wool is for the devil masks. The green is for the ones that only look like devils.'],[911,'Boy','I wore a mask to school. The teacher wore a bigger one. I lost.'],[915,'Student',"Thirty bells on one belt. You don't walk in it. You negotiate."]],cores:[['#d9cdb8','#6a4a3a'],['#c9b79c','#7a3a2c']],fundo:['serra'],relva:[2800,'#7a7a35','#cdb85a'],itens:[['guia2',2],['caldo',1]]});
bairro('monte',{nome:"The Shepherd's Tarn",seta:"The Shepherd's Tarn. Deep, cold and none of your business.",placa:"The Shepherd's Tarn. They say the mountain keeps its sky in here over winter.",
 q:{id:908,n:'Shepherd Zeferino',quer:170,pista:"Something white circles the flock at night. It never takes a sheep, just counts them.",pede:["Something white has been walking around my flock at night. Doesn't take any. Just counts them.", "If it's a Nevulpe, I want to see it up close. Catch one and bring it here."],obrigado:['Look at that. It IS counting. It gets to the same number I do.', "Well. I've hired worse. Take the soup. You look frozen."],depois:'It comes by at dusk. We count together. Neither of us says anything.',premio:['canja',2]},
 gente:[[916,'Old Lady',"Ninety days of snow. On day ninety-one, I'm going to sit outside and do nothing, loudly."],[912,'Girl','If you shout your name at the tarn, it comes back wrong. Mine came back as "Dolores".'],[915,'Student',"The doctor says the water's good for the joints. He hasn't been in it."]],cores:[['#e9eef2','#5a6f86'],['#dfe6ea','#6a7f96']],fundo:['neve'],luz:'neve',relva:[1600,'#a9bcc8','#f2f8fb'],mata:[['n','n','j']],arvore:'n',itens:[['canja',1],['guia2',2]],montes:['#f2f7fb','#dce7f0','#c9d6e2']});
bairro('mondela',{nome:"Poets' Corner",seta:"Poets' Corner. Quiet, please. Somebody is nearly finished.",placa:"Poets' Corner. One bench per poet. They don't share.",
 q:{id:915,n:'Poet Clementino',quer:61,pista:"I saw it by the river. I counted nine tails, but I need another look before I finish my poem.",pede:['I wrote an ode to a Psychitsune I saw by the river. Nine tails, or I counted badly.', 'A Sorusune. I need to see it again. The fourth stanza is all guesswork.'],obrigado:['Six tails. SIX. The whole ode scans differently now.', "It's better. Shorter. Take this, and tell no one I counted wrong."],depois:'"Ode to a Psychitsune with Six Tails". Baltasar said it was "adequate". I wept.',premio:['guia3',2]},
 gente:[[916,'Old Lady','I knew a poet who rhymed "river" with "river". He\'s very respected now.'],[914,'Bookbinder','They bring me loose pages and big feelings. I only charge for the pages.'],[912,'Girl','If you sit on the wrong bench, a poem happens to you. I had one about soup.']],cores:[['#efe9dc','#8a5a6a'],['#e6ecef','#5a6f86'],['#f3ead2','#a4532e']],itens:[['guia2',3],['canja',1]]});
bairro('ondaria',{lado:'O',em:-2,nome:'Lighthouse Lane',seta:'Lighthouse Lane. The light is at the end. So is the wind.',placa:'Lighthouse Lane. The lamp has gone round every night for a hundred and twelve years.',
 q:{id:914,n:'Keeper Baltasar',quer:40,pista:"The old charts mark a rock off the point. Yesterday it moved.",pede:["There's a rock off the point that wasn't there last year. And it moves.", 'The old charts call it a Blokasea. If you ever catch one, I want it in the log.'],obrigado:["So it IS alive. I've been steering ships around a Stellamon.", "Logged, dated, signed. Take these. Keepers don't get many visitors."],depois:"It still sits off the point. I flash the lamp twice at it. It doesn't answer.",premio:['rebucado',2]},
 gente:[[911,'Boy','When the big wave comes, the whole lane gets wet. My room is the first one. I sleep in a raincoat.'],[916,'Net Mender','A net is mostly holes. The trick is which holes.'],[908,'Surfer','Tomé says the sea is a person. I asked which person. He said "a moody one".']],cores:[['#f6f6f2','#2f6f9a'],['#f6f6f2','#c9443a'],['#f3ead2','#2f6f9a']],fundo:['areia'],luz:'mar',relva:[1400,'#8fa04a','#d8d080'],mata:[['m','k',2],2.6],arvore:'m',montes:0,itens:[['guia3',2],['canja',1]]});
bairro('obela',{via:'r8c',nome:'The Ramparts',seta:"The Ramparts. Climb at your own risk. And everyone else's.",placa:'The Ramparts. You can walk all the way around Obela without touching the ground.',
 q:{id:915,n:'Squire Nuno',quer:113,pista:"Find me a noble mount in the King’s Forest. I hear it wears its own armour.",pede:["Every knight needs a noble mount. Mine is a broom. I've named it, but it doesn't help.", "They say a Henrice lives in the King's Forest. Armor and all. Catch one and let me bow to it."],obrigado:["My liege! It's shorter than I thought. It's magnificent.", 'I bowed. It nodded. That counts as a knighting. Take these, on behalf of the realm.'],depois:"I've retired the broom. With honors.",premio:['guia3',3]},
 gente:[[916,'Chocolate Seller','The cup is chocolate, the drink is cherry, and the regret is yours.'],[914,'Guard',"Halt! Sorry. Habit. It's Saturday. I'm very committed."],[912,'Girl',"I'm the princess this weekend. Last weekend I was a Calex. It's a rotation."]],cores:[['#d9d2c4','#7a5a4a'],['#cfc8ba','#6a4a3a']],piso2:'pedra',itens:[['guia3',2],['canja',2]]});
bairro('tagira',{lado:'N',em:32.1,nome:'The Rooftop Quarter',seta:'The Rooftop Quarter. Mind the laundry.',placa:'The Rooftop Quarter. The streets up here are too steep for trams and too narrow for arguments.',
 q:{id:915,n:'Tile Painter Isaura',quer:49,pista:"A long-legged bird lands on the rooftops of Tagira after dark. I need to sketch it for my tiles.",pede:["I'm painting a panel of the night birds of Tagira. One is missing. It lands on these roofs after dark and leaves before I can sketch it.", 'A Storker. Catch one and stand very still with it.'],obrigado:["Don't move. Either of you. Blue for the wing. A little white. Done.", "It's the best tile on the wall. Take these. You held still better than it did."],depois:'Third row, fifth tile. The one that looks slightly offended.',premio:['rebucado',2]},
 gente:[[916,'Old Lady','I hang the sheets at six, and by seven the whole street knows what I had for dinner.'],[914,'Guitarist',"Amelie practices with the window open. We all pretend we aren't listening."],[911,'Boy',"If you roll an orange from here, it gets to the river in fifty seconds. Don't tell the tram driver."]],cores:[['#f3ead2','#b5552c'],['#dfe9ef','#b5552c'],['#f6d9c9','#a4532e'],['#e9efe2','#b5552c']],piso2:'calc',itens:[['guia3',3],['canja',2]]});
bairro('almenda',{nome:'The Choir Yard',seta:'The Choir Yard. Singing after sundown. Listening any time.',placa:'The Choir Yard. Twelve men, one song, no hurry.',
 q:{id:914,n:'Choirmaster Jeremias',quer:160,pista:"Listen in the cork oaks for a small creature humming one low, steady note.",pede:['Our lowest voice moved to the city. Now the song has no floor.', "There's a little thing in the cork oaks that hums one note, low and steady. A Bolotim. Bring one and let it sit with us."],obrigado:['There. Hear that? Under everything.', "That's the floor back. Take this. It was my grandfather's, and he'd have liked you."],depois:'It sits on the wall and hums. It never comes in on time. Neither do we.',premio:['louca',1]},
 gente:[[916,'Old Lady','They sing about bread, the plain, and a girl named Mariana. Nobody remembers Mariana. The song does.'],[911,'Boy',"I'm not allowed in the choir until my voice breaks. I'm trying to break it."],[908,'Traveler','I came for one night. That was in March. The lunches here are very long.']],cores:[['#fbfaf5','#2f5f9a'],['#fbfaf5','#c9a23a']],fundo:['ouro'],luz:'seco',relva:[2200,'#b8902e','#f0d878'],mata:[['s','s','e'],3.4],arvore:'s',montes:['#d8b860','#c8a650','#e6cc7a'],itens:[['canja',2],['guia3',2]]});
bairro('algaria',{nome:"Fishermen's Row",seta:"Fishermen's Row. Nets drying. Don't trip.",placa:"Fishermen's Row. The boats go out at four and the stories come back at noon.",
 q:{id:914,n:'Fisherman Olegário',quer:90,pista:"Something in a shell winked at me from my fishing net. Help me prove it.",pede:["Thirty-six years I've pulled the same net. Once, one time, something in a shell winked at me and let go.", 'A Shrimshell. Nobody believes me. Fish one up and show this whole row.'],obrigado:['HA! Olegário was right! Thirty-six years! Everybody look!', "Nobody's looking. Doesn't matter. I saw. Take these, all of them."],depois:"I tell it every day now. With the Shrimshell and everything. They still don't believe me.",premio:['rebucado',3]},
 gente:[[916,'Net Mender','My husband goes to sea to get away from my advice. Then he comes back and asks for it.'],[912,'Girl','The Scarcat on that boat is the captain. The man just steers.'],[908,'Tourist','I asked for fish and got a whole one. It looked at me the entire meal.']],cores:[['#fbfaf5','#2f8f9a'],['#fbfaf5','#e0a23a'],['#fbfaf5','#c9443a']],fundo:['areia'],luz:'mar',relva:[1400,'#a8a050','#e0d890'],mata:[['m',4,'k'],2.8],arvore:'m',montes:0,itens:[['guia3',3],['canja',2]]});

/* a bolsa do Glamosaur: compra-se à costureira do Rooftop Quarter, em Tagira, e ela ajusta-a ao Glamosaur que levares na equipa */
{const g0=GENTE.tagira_b;GENTE.tagira_b=()=>[...g0(),{k:'bolsaG',id:916,n:'Seamstress Glória',x:-6.4,z:-12.4,ry:1.1,f:async()=>{const f=f_(),N='Seamstress Glória',gl=J.eq.find(m=>m.n==176||m.n==177);
  if(!gl)return fala(N,f.bolsaG?'Bring your Glamosaur by whenever it wants the pouch on or off.':'I sew pouches. Very large ones. For a very particular customer. You\'ll know if you ever need one.');
  if(!f.bolsaG){const q=await fala(N,'Well, look at that. I\'ve had this pouch on the shelf for eleven years, waiting for the right shoulders. 5000 stars, fitted while you wait.',{esc:['Buy it','Not now']});if(q)return;if(J.din<5000)return fala(N,'It\'s hand-stitched, dear. Come back with 5000.');J.din-=5000;f.bolsaG=1}
  gl.n=gl.n==176?177:176;J.dx[gl.n]=2;som.fx('captou');await fala(N,gl.n==177?'There. Strap over the left, buckle under the wing. Doesn\'t it look pleased with itself?':'Off it comes. I\'ll keep it pressed for next time.');if(typeof grava=='function')grava()}}]}

/* zonas fora do caminho: clareiras opcionais a que se chega por um ramal num troço. Criaturas mais raras, dois itens escondidos e um treinador forte. */
function zonaExtra(key,d){d.id=key;BAIRROS['z_'+key]=d;
 MAPAS[key]=()=>{if(!d._volta){try{MAPAS[d.via]()}catch(e){}}if(!d._volta)d._volta=[0,0,0];const R=rngT(key),o=typeof d.o=='function'?d.o():d.o,m=new Mapa(key,{nome:d.nome,mus:o.mus,luz:o.luz||'dia',cx:0,cz:-18,base:d.base});m.fundo(...(o.fundo||[]));
  const C=trilho(m,[[0,7],[0,0],[-2.4,-7],[1.6,-14],[-1,-21],[0,-27]],1.05,R,o.cam||'terra');linhaA(m,C,3);m.area(0,-30,9.5);m.area(-10.5,-13,5.2);m.area(10.5,-17,5);
  const E=trilho(m,[[-2.4,-7],[-7,-10],[-10.5,-13]],.6,R,'terra',2);linhaA(m,E,2);const D=trilho(m,[[1.6,-14],[6.6,-15],[10.5,-17]],.6,R,'terra',2);linhaA(m,D,2);
  m.alta(-14,-16.4,-7.4,-10,d.tab,4);m.alta(7.6,-20.4,13.6,-14,d.tab,4);m.alta(-7.4,-35.4,-1.4,-28.6,d.tab,4);if(d.agua)m.charco(1.4,-36,7.6,-30.4,d.agua,3);else m.alta(1.6,-35.6,7.4,-29.4,d.tab,3);
  m.arvs([[-4.6,-3,1,'b'],[4.4,-9,1,'b'],[-5,-18,1,'h'],[5.4,-23.6,1,'b']]);m.placa(1.9,-2.4,d.placa);
  m.item(-13,-11,d.itens[0],1,1);m.item(12.6,-19,d.itens[1],1,1);m.item(7.6,-27,d.itens[2]||'guia3',2);
  m.vai(-3.4,3.2,3.4,5.4,d.via,d._volta[0],d._volta[1],d._volta[2]);m.mata(-34,-52,34,18,...(o.mata||[]));m.relva(...(o.relva||[3800]));m.sp=[0,-1.2];if(o.montes!==0)m.montes(o.montes,-56);return m.acaba()};
 GENTE[key]=()=>[{k:key+'_t',id:d.t.id,n:d.t.nome,x:2.6,z:-25.4,ry:-PI/2,f:()=>fala(d.t.nome,d.t.depois),tr:tr(key+'_0',d.t.antes,d.t.eq,d.t.fim,{ve:4.6,ia:.86})}]}
zonaExtra('pedreira',{via:'r4c',base:'r4',nome:'The Old Quarry',tab:'zpedreira',seta:'The Old Quarry. Loose stone. No lifeguard.',placa:'The Old Quarry. Half of Trasmonte was cut out of this hole.',o:O_R4,itens:['louca','rebucado','guia2'],
 t:{id:908,nome:'Stonecutter Ezequiel',antes:'Thirty-two years I cut granite here. Then they closed it, and nobody told the stone. Or me.',fim:'Split clean. Good hands.',depois:'Listen. Hear that tapping? That\'s not me. It never was.',eq:[[38,24],[36,24],[63,25],[39,26]]}});
zonaExtra('jardimF',{via:'r6c',base:'r6',nome:'The Sunken Garden',tab:'zjardim',agua:'r6a',seta:'The Sunken Garden. Down the steps. Mind the moss.',placa:'The Sunken Garden. Someone planted this on purpose, a very long time ago.',o:O_R6,itens:['figa','rebucado','guia3'],
 t:{id:916,nome:'Gardener Perpétua',antes:'Nobody comes down here but me and the Bumbly. You\'re not a Bumbly. Explain yourself.',fim:'Explained. Thoroughly.',depois:'Pick nothing. Smell everything. Those are the rules.',eq:[[31,33],[169,33],[159,34],[181,35]]}});
zonaExtra('enseada',{via:'r8b',base:'r8',nome:'The Hidden Cove',tab:'zenseada',agua:'zenseadaA',seta:'A gap in the rocks. Somebody has been through recently.',placa:'The Hidden Cove. The tide keeps what it finds here.',o:O_R8,itens:['broa','rebucado','guia3'],
 t:{id:914,nome:'Smuggler Venâncio',antes:'You didn\'t see this cove. You didn\'t see me. And you\'re about to not see what hit you.',fim:'Fine. You saw everything.',depois:'It\'s only cheese. From across the water. Very good cheese. Don\'t tell the Page.',eq:[[86,40],[99,40],[101,41],[123,42]]}});
zonaExtra('pomar',{via:'r10c',base:'r10',nome:'The Lost Orchard',tab:'zpomar',seta:'An old cart track. It doesn\'t lead anywhere on the map.',placa:'The Lost Orchard. Nobody has picked these in years. They taste better for it.',o:O_R10,itens:['filigrana','rebucado','guia3'],
 t:{id:908,nome:'Hermit Celestino',antes:'I walked out of Almenda the day the song stopped, and I\'ve been listening for it ever since. You\'re making noise.',fim:'That was a good noise.',depois:'It\'s coming back. I can hear the first two notes. You\'re carrying the rest.',eq:[[33,47],[53,47],[130,48],[181,49]]}});

/* ===== ROTAS DE MAR: Tagira > Verdana > Nove Ilhas > Fim do Mapa > Ribera. Água salgada, ilhéus de areia e rochas a fechar o mapa todo à volta ===== */
Object.assign(TAB,{mar1:[[104,56,59,10,0],[8,56,59,9,0],[100,56,59,8,0],[98,56,59,8,0],[45,56,58,7,0],[105,60,62,3,0]],
 mar2:[[104,57,60,9,0],[105,60,63,6,0],[122,57,60,9,0],[101,59,62,5,0],[100,57,60,7,0],[123,61,63,3,0]],
 mar3:[[105,60,63,9,0],[104,58,61,8,0],[99,60,63,6,0],[93,58,61,8,0],[96,58,61,7,0],[9,62,64,2,0]],
 mar4:[[104,58,61,10,0],[8,58,61,9,0],[46,59,62,7,0],[86,58,61,8,0],[89,58,61,7,0],[154,58,60,6,0]]});
const MAR_L=86,MAR_W=20,MARES={};
const rochaM=(m,x,z,h,i)=>menir(m,x,z,h,['#8d949c','#7f868f','#9a8474','#8a8f98','#a08a78'][i%5]);
function marR(d){MARES[d.id]=d;d._ent=[0,-4];d._sai=[0,-MAR_L+4];
 MAPAS[d.id]=()=>{let sd=d.id.charCodeAt(3)*977+13;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const m=new Mapa(d.id,{nome:d.nome,mus:'mar',luz:'mar',cx:0,cz:-MAR_L/2,sub:d.sub});m.fundo('areia');m.mar(-MAR_W,-MAR_L,MAR_W,0);agua(m,-90,-MAR_L-60,90,60,d.cor,-.35);m.duro=()=>1;
  /* ilhéus de areia, com palmeiras */
  const IL=d.ilhas,ar=[];IL.forEach(([x,z,r],i)=>{m.cam(cir(x,z,r),'areia');m.cam(cir(x+r*.7,z-r*.3,r*.62),'areia');m.area(x-r*.72,z-r*.72,x+r*.72,z+r*.72).area(x+r*.3,z-r*.72,x+r*1.12,z+r*.1);ar.push([x-r*.5,z-r*.4,1.05,'m'],[x+r*.85,z-r*.55,.95,'m'],[x+r*.2,z+r*.55,.8,'k']);if(i%2)ar.push([x-r*.15,z-r*.75,.9,'m'])});m.arvs(ar);
  /* rochas a fechar o mapa: dois lados e as duas pontas, só com a passagem ao meio */
  let k=0;for(let z=2;z>=-MAR_L-2;z-=2.1)for(const s of[-1,1]){rochaM(m,s*(MAR_W+1.2+R()*.8),z+R()*.6,1.4+R()*1.2,k++);if(R()<.55)rochaM(m,s*(MAR_W+3.4+R()),z+1+R(),1.1+R(),k++)}
  for(const z of[1.6,-MAR_L-1.6])for(let x=-MAR_W;x<=MAR_W;x+=2.1){if(Math.abs(x)<4.6)continue;rochaM(m,x+R()*.5,z+(z>0?1:-1)*R()*.8,1.3+R()*1.1,k++)}
  for(const z of[2.2,-MAR_L-2.2])for(const s of[-1,1])rochaM(m,s*5.2,z,2.4,k++);
  /* rochas soltas no meio, longe dos ilhéus e do canal das pontas */
  for(let i=0,n=0;i<200&&n<(d.soltas||16);i++){const x=(R()-.5)*2*(MAR_W-2),z=-8-R()*(MAR_L-16);if(IL.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+3.6))continue;if(Math.abs(x)<3&&(z>-12||z<-MAR_L+12))continue;rochaM(m,x,z,.9+R()*.9,k++);n++}
  const zs=IL.map(q=>q[1]).sort((a,b)=>b-a);m.onda(-MAR_W+2,(zs[0]+zs[1])/2-7,MAR_W-2,(zs[0]+zs[1])/2+5,d.id,5);m.onda(-MAR_W+2,(zs[2]+zs[3])/2-7,MAR_W-2,(zs[2]+zs[3])/2+5,d.id,5);m.onda(-MAR_W+2,-MAR_L+5,MAR_W-2,-MAR_L+16,d.id,4);
  m.vai(-4,-.4,4,2.4,...d.de);m.vai(-4,-MAR_L-2.4,4,-MAR_L+.4,...d.para);
  m.placa(IL[0][0]+1.2,IL[0][1]+1.4,d.placa);(d.itens||[]).forEach(([i,key,n])=>m.item(IL[i][0]-.6,IL[i][1]+.4,key,n));m.sp=[0,-4];return m.acaba()};
 GENTE[d.id]=()=>d.gente.map((g,i)=>{const[x,z]=d.ilhas[g.i];return{k:d.id+'_t'+i,id:g.id,n:g.nome,x:x+(g.dx||0),z:z+(g.dz??-.8),ry:g.ry||0,f:()=>fala(g.nome,g.depois),tr:tr(d.id+'_'+i,g.antes,g.eq,g.fim,{ve:4.2,ia:.86,arena:'mar'})}})}
marR({id:'mar1',nome:'Sunset Crossing',sub:'Open Sea',cor:'#2590c0',de:['tagira',0,18.6,PI],para:['verdana',12,30.4,PI],placa:'Sunset Crossing. North: Verdana Island. Keep the rocks on both sides and you can\'t get lost.',
 ilhas:[[-9,-16,4.6],[8,-33,5.2],[-7,-52,4.8],[9,-70,4.4]],itens:[[1,'canja',3],[3,'guia3',3]],gente:[
 {i:0,id:911,nome:'Swimmer Kiko',eq:[[8,62],[100,62],[104,63]],antes:'I swam out here for a rest. That was Tuesday. Battle me, I\'m bored.',fim:'Worth the wait.',depois:'Verdana\'s straight ahead. Follow the rocks.'},
 {i:1,id:912,nome:'Sailor Olinda',dx:1.4,eq:[[46,63],[99,63],[105,64]],antes:'My boat\'s behind that rock. Somewhere. Battle first, boat later.',fim:'Found my form, lost my boat.',depois:'If you see a red boat, it\'s mine. If it\'s sinking, it\'s still mine.'},
 {i:3,id:914,nome:'Old Navigator Vasco',eq:[[9,64],[155,64],[87,65],[105,65]],antes:'Twenty-eight years on this crossing and I\'ve never once been early. Show me what you sail with.',fim:'Still got it. Still late.',depois:'The tide turns at noon. Or one. It turns.'}]});
marR({id:'mar2',nome:'The Long Blue',sub:'Open Sea',cor:'#1f86b8',de:['verdana',-12,30.4,PI],para:['nineisles',8,30.4,PI],placa:'The Long Blue. North: the Nine Isles. The big ones surface at dusk. Give them room.',
 ilhas:[[8,-15,4.8],[-9,-31,4.6],[7,-49,5.4],[-8,-69,4.6]],itens:[[0,'cafe',2],[2,'canja',3]],gente:[
 {i:1,id:912,nome:'Diver Marta',eq:[[123,63],[97,63],[101,64]],antes:'I\'ve been down there all morning. It\'s very blue. Up here is also blue. Battle?',fim:'Back down I go.',depois:'There\'s something huge under us right now. It\'s friendly. I think.'},
 {i:2,id:911,nome:'Rower Simão',dx:1.6,eq:[[105,64],[90,64],[9,64]],antes:'I rowed here. No, I don\'t know where the boat went either.',fim:'I can\'t row AND win.',depois:'My arms are fine. Everything else hurts.'},
 {i:3,id:914,nome:'Lookout Germano',eq:[[105,65],[105,65],[155,65],[99,66]],antes:'JETALE HO! Oh. It\'s a trainer. Same thing. Come here.',fim:'TRAINER HO.',depois:'I shout at everything that goes by. It\'s a calling.'}]});
marR({id:'mar3',nome:'The Dark Water',sub:'Open Sea',cor:'#1a6a98',soltas:22,de:['nineisles',-8,30.4,PI],para:['abismo',24,28.4,PI],placa:'The Dark Water. North: the Edge of the Map. The old charts stop two rocks from here.',
 ilhas:[[-8,-17,4.4],[9,-35,4.8],[-9,-53,4.4],[7,-71,5]],itens:[[1,'guia3',3],[3,'canja',4]],gente:[
 {i:0,id:914,nome:'Cartographer Bento',eq:[[94,64],[97,64],[99,65]],antes:'I\'m drawing the part of the map that isn\'t on the map. Hold still. No, battle. Battling helps me think.',fim:'I\'ll draw you as a small sea monster.',depois:'Past the last rock I just write "more water". It\'s been accurate so far.'},
 {i:2,id:912,nome:'Castaway Inês',eq:[[105,65],[101,65],[94,66]],antes:'I\'m not lost. I live here now. It\'s a choice. Battle me before I change my mind.',fim:'See? Thriving.',depois:'The palm tree and I have an understanding.'},
 {i:3,id:915,nome:'Storm Chaser Gaspar',dx:1.5,eq:[[9,66],[155,66],[105,66],[99,67]],antes:'The sky goes strange out here. I came to watch. You\'ll do until it starts.',fim:'Lightning would have been quicker.',depois:'When the horizon goes dark at noon, go home. Or don\'t. I never do.'}]});
marR({id:'mar4',nome:'Homeward Current',sub:'Open Sea',cor:'#2f8fbe',de:['abismo',-24,28.4,PI],para:['ribera',-33,12.4,-PI/2],placa:'Homeward Current. North: the mouth of the Dourin, and Ribera. The current does half the work.',
 ilhas:[[9,-16,4.6],[-8,-34,5],[8,-52,4.6],[-9,-70,4.8]],itens:[[0,'canja',3],[2,'filigrana',1]],gente:[
 {i:0,id:911,nome:'Surfer Tomás',eq:[[87,63],[8,63],[104,64]],antes:'The current brings you in for free. I\'ve gone round six times. Battle before the seventh?',fim:'Seventh time lucky.',depois:'You don\'t paddle. You just lean. Trust me.'},
 {i:1,id:912,nome:'Buoy Painter Zélia',dx:1.4,eq:[[46,64],[89,64],[155,65]],antes:'Red on the left coming home. I painted every one. Don\'t touch, they\'re wet. Battle instead.',fim:'And now there\'s paint on you.',depois:'If you hit a buoy, it\'s you. They don\'t move.'},
 {i:3,id:914,nome:'River Pilot Aurélio',eq:[[105,65],[9,65],[142,66],[155,66]],antes:'I bring the big boats up the Dourin. Nobody gets past me without showing they can steer.',fim:'Mind the sandbar.',depois:'Ribera\'s round the next bend. You\'ll smell the bonfires first.'}]});
/* ligações nas terras: só depois do campeão, que é quando as ilhas e o Fim do Mapa abrem */
{const boias=(m,x0,x1,z)=>{for(const x of[x0-.9,x1+.9]){rochaM(m,x,z,2.2,x>0?1:3);rochaM(m,x+(x<(x0+x1)/2?-1.5:1.5),z-.8,1.4,2)}};
 const lig=(k,fn)=>{const a=MAPAS[k];MAPAS[k]=()=>{const m=a();if(f_().campeao)fn(m,boias);return m}};
 lig('tagira',(m,B)=>{m.vai(-4,20.4,4,22.6,'mar1',0,-4,PI);B(m,-4,4,21.4);
  /* pontão de madeira a sair do cais, com placa na ponta, e duas filas de boias a marcar o canal até à passagem */
  m.area(-1.3,11.6,1.3,16.4);{const g=m.c,M1=cor('#9a6a3c'),M2=cor('#7a4f2a');cx(2.8,.16,5,M1,0,.02,14,g);for(let i=0;i<9;i++)cx(2.8,.03,.06,M2,0,.11,11.9+i*.56,g);for(const sx of[-1.3,1.3])for(const z of[12,14.2,16.3])cx(.22,1.5,.22,M2,sx,-.3,z,g);
   for(let i=0;i<4;i++)for(const sx of[-3.2,3.2]){const b=mesh(new T.SphereGeometry(.34,12,10),cor(i%2?'#ffffff':'#e0382a',{roughness:.5}),sx,-.72,17.2+i*1.05,g);b.castShadow=false}}
  m.placa(.9,15.6,'Sunset Crossing. Swim south from here, between the buoys and the two tall rocks, for Verdana Island.');m.placa(4.6,11.4,'The pontoon: Sunset Crossing, by sea to Verdana Island.')});
 const canal=(m,ax,az,bx,bz,c)=>{const L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,n=Math.floor(L/1.7);for(let i=0;i<=n;i++)for(const s of[-1,1]){const b=mesh(new T.SphereGeometry(.32,12,10),cor(i%2?'#ffffff':c,{roughness:.5}),ax+ux*i*1.7-uz*s*1.7,-.42,az+uz*i*1.7+ux*s*1.7,m.c);b.castShadow=false}};
 lig('verdana',(m,B)=>{m.vai(1,31.8,40,34.4,'mar1',0,-MAR_L+4,0);m.vai(-40,31.8,-1,34.4,'mar2',0,-4,PI);B(m,8,16,33.2);B(m,-16,-8,33.2);canal(m,4.6,21.6,12,31,'#e0382a');canal(m,-4.6,21.6,-12,31,'#f2b61e');m.placa(3,17.6,'Red buoys, south-east: Sunset Crossing, to Tagira. Yellow buoys, south-west: The Long Blue, to the Nine Isles. Swim to the end of the buoys.');m.placa(-3,17.6,'By sea. South-east: Sunset Crossing, to Tagira. South-west: The Long Blue, to the Nine Isles.')});
 lig('nineisles',(m,B)=>{m.vai(1,31.8,40,34.4,'mar2',0,-MAR_L+4,0);m.vai(-40,31.8,-1,34.4,'mar3',0,-4,PI);B(m,4,12,33.2);B(m,-12,-4,33.2);canal(m,4.2,23.6,8,31,'#e0382a');canal(m,-4.2,23.6,-8,31,'#f2b61e');m.placa(2.6,19.6,'Red buoys: The Long Blue, to Verdana. Yellow buoys: The Dark Water. Swim to the end of the buoys.');m.placa(-2.6,19.6,'By sea. South-east: The Long Blue, to Verdana. South-west: The Dark Water, to the Edge of the Map.')});
 lig('abismo',(m,B)=>{m.vai(8,30.6,40,33.4,'mar3',0,-MAR_L+4,0);m.vai(-40,30.6,-8,33.4,'mar4',0,-4,PI);B(m,20,28,32);B(m,-28,-20,32)});
 lig('ribera',(m,B)=>{m.vai(-41,9,-37.4,16,'mar4',0,-MAR_L+4,0);rochaM(m,-39.2,7.6,2.2,1);rochaM(m,-39.2,17.2,2.2,3);m.placa(-27.6,4.6,'West, down the river: Homeward Current, out to the Edge of the Map.')})}

/* ===== LIMITES SEMPRE FECHADOS: onde o chão acaba e não há nada à vista, nasce uma árvore, um arbusto ou uma rocha, conforme o terreno ===== */
function fecha(m){const t=(m._f&&m._f[0])||'relva',alto={areiaP:['m','k','k'],cinza:['k','c'],areia:['m','k','k'],xisto:['k'],serra:['k',1,'c'],neve:['n','j'],gelo:['j'],musgo:[0,1,2],escuro:['k']}[t]||[0,1],baixo={areiaP:['k'],cinza:['k'],areia:['k'],xisto:['k'],neve:['j'],gelo:['j'],escuro:['k']}[t]||['b','h'];
 const tem=[];for(const k in m.arv)for(const a of m.arv[k])tem.push(a);let sd=m.id.length*7919+m.id.charCodeAt(0)*31;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const b=m.areas.reduce((q,a)=>a.length==3?[Math.min(q[0],a[0]-a[2]),Math.min(q[1],a[1]-a[2]),Math.max(q[2],a[0]+a[2]),Math.max(q[3],a[1]+a[2])]:[Math.min(q[0],a[0]),Math.min(q[1],a[1]),Math.max(q[2],a[2]),Math.max(q[3],a[3])],[1e9,1e9,-1e9,-1e9]);if(b[0]>1e8)return 0;
 const agua=(x,z)=>m.nada(x,z)||(m._ag||[]).some(a=>z>a[0]-.4&&z<a[1]+.4)||(m._semArv||[]).some(a=>x>a[0]&&x<a[2]&&z>a[1]&&z<a[3]);
 const porta=(x,z)=>m.portas.some(p=>p.x0!=null?x>p.x0-1.8&&x<p.x1+1.8&&z>p.z0-1.8&&z<p.z1+1.8:Math.hypot(x-p.x,z-p.z)<2.4);
 const col=(x,z)=>m.col.some(c=>c.x0!=null?x>c.x0-1.1&&x<c.x1+1.1&&z>c.z0-1.1&&z<c.z1+1.1:Math.hypot(x-c.x,z-c.z)<c.r+1.2);
 let n=0;for(let x=b[0]-2;x<=b[2]+2;x+=1.7)for(let z=b[1]-2;z<=b[3]+2;z+=1.7){const px=x+(R()-.5)*.6,pz=z+(R()-.5)*.6,d=m.dist(px,pz);if(d<.8||d>1.9)continue;if(agua(px,pz)||porta(px,pz)||col(px,pz)||tem.some(a=>Math.abs(a[0]-px)<1.5&&Math.abs(a[1]-pz)<1.5))continue;
  const sul=[1.2,2,2.8].some(q=>m.livre(px,pz-q)),L=sul?baixo:alto,k=L[Math.floor(R()*L.length)],e=[px,pz,sul?1+R()*.5:.95+R()*.4];(m.arv[k]??=[]).push(e);tem.push(e);n++}
 return n}
/* ===== RELEVO: fora do caminho o chão sobe em colinas (mais nas serras), com as árvores assentes nele. O lado sul fica baixo para não tapar a câmara ===== */
function relevo(m){const t=(m._f&&m._f[0])||'relva',amp={serra:7.5,neve:7.5,gelo:6.5,xisto:6.5,cinza:7,musgo:3.4,relva:3,areia:1.1,areiaP:1.3}[t]??2.6;if(!m.areas.length)return 0;
 const b=m.areas.reduce((q,a)=>a.length==3?[Math.min(q[0],a[0]-a[2]),Math.min(q[1],a[1]-a[2]),Math.max(q[2],a[0]+a[2]),Math.max(q[3],a[1]+a[2])]:[Math.min(q[0],a[0]),Math.min(q[1],a[1]),Math.max(q[2],a[2]),Math.max(q[3],a[3])],[1e9,1e9,-1e9,-1e9]);
 const S=1.5,M=34,x0=b[0]-M,z0=b[1]-M,nx=Math.ceil((b[2]-b[0]+2*M)/S)+1,nz=Math.ceil((b[3]-b[1]+2*M)/S)+1;if(nx*nz>60000)return 0;
 const EX=[...(m._semArv||[]),...(m.aguas||[]),...(m._ag||[]).map(a=>[-1e4,a[0],1e4,a[1]]),...m.col.filter(c=>c.x0!=null&&(c.x1-c.x0)*(c.z1-c.z0)>6).map(c=>[c.x0,c.z0,c.x1,c.z1]),...m.portas.filter(p=>p.x0!=null).map(p=>[p.x0,p.z0,p.x1,p.z1])];
 const dEx=(x,z)=>{let d=1e9;for(const r of EX)d=Math.min(d,Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-z,0,z-r[3])));return d},sm=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
 const ru=(x,z)=>.55+.25*Math.sin(x*.21+Math.sin(z*.17)*1.7)+.2*Math.sin(z*.33+x*.12+1.3)*Math.cos(x*.09-z*.05);
 let H=new Float32Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+i*S,z=z0+j*S,d=Math.min(m.dist(x,z)-1.2,dEx(x,z)-1.5);if(d<=1){continue}let sul=0;for(let q=1.5;q<=16;q+=1.5)if(m.livre(x,z-q)||m.livre(x-2,z-q)||m.livre(x+2,z-q)){sul=1;break}
  // Encostas assimétricas com vales sinuosos entre os cumes.
  const vale=Math.abs(Math.sin(.108*x+.072*z+Math.sin(.19*z)));
  H[j*nx+i]=amp*sm((d-1)/(8+3*vale))*ru(x,z)*(.44+.96*sm(vale))*(sul?.1:1)}
 for(let p=0;p<2;p++){const N=new Float32Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){let q=0,n=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const I=i+a,K=j+c;if(I<0||K<0||I>=nx||K>=nz)continue;q+=H[K*nx+I];n++}N[j*nx+i]=H[j*nx+i]==0?0:q/n}H=N}
 const g=new T.PlaneGeometry((nx-1)*S,(nz-1)*S,nx-1,nz-1);g.rotateX(-PI/2);const P=g.attributes.position,U=g.attributes.uv,ox=x0+(nx-1)*S/2,oz=z0+(nz-1)*S/2;for(let k=0;k<P.count;k++){const i=k%nx,j=Math.floor(k/nx);P.setY(k,H[j*nx+i]-.06);U.setXY(k,(P.getX(k)+ox)/4.4,(P.getZ(k)+oz)/4.4)}{const I=g.index.array,N=[];for(let k=0;k<I.length;k+=3){const hA=H[Math.floor(I[k]/nx)*nx+I[k]%nx],hB=H[Math.floor(I[k+1]/nx)*nx+I[k+1]%nx],hC=H[Math.floor(I[k+2]/nx)*nx+I[k+2]%nx];if(hA>.001||hB>.001||hC>.001)N.push(I[k],I[k+1],I[k+2])}g.setIndex(N)}g.computeVertexNormals();
 const e=new T.Mesh(g,std({map:CHAO(t),roughness:.96}));e.position.set(ox,0,oz);e.receiveShadow=true;e.castShadow=false;e.userData.vivo=1;m.g.add(e);
 const alt=(x,z)=>{const fx=(x-x0)/S,fz=(z-z0)/S,i=Math.floor(fx),j=Math.floor(fz);if(i<0||j<0||i>=nx-1||j>=nz-1)return 0;const u=fx-i,v=fz-j,h=(a,c)=>H[c*nx+a];return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};m.alt=alt;
 for(const k in m.arv)for(const a of m.arv[k]){const y=alt(a[0],a[1]);if(y>.08)a[4]=y-.1}return 1}
{const A0=Mapa.prototype.acaba;Mapa.prototype.acaba=function(){try{if(!this.dentro&&!this.semFecho)this._fechou=fecha(this)}catch(e){console.warn('fecha',this.id,e)}try{if(!this.dentro&&!this.semFecho&&!this.semRelevo&&(TROCOS.some(t=>t.id==this.id)||/^r[0-9]+$/.test(this.id)))relevo(this)}catch(e){console.warn('relevo',this.id,e)}return A0.call(this)}}

/* ===== ROTAS DESENHADAS: cinco troços deixam de ser o caminho genérico e passam a ter planta própria (clareiras, pontes, lago e duas grutas) ===== */
const lagoM=(m,x0,z0,x1,z1,c='#3a90bd')=>{const g=new T.PlaneGeometry(x1-x0,z1-z0,1,1);g.rotateX(-PI/2);const w=new T.Mesh(g,matAgua(c));w.position.set((x0+x1)/2,.05,(z0+z1)/2);w.userData.vivo=1;m.g.add(w);(m._semArv??=[]).push([x0-.6,z0-.6,x1+.6,z1+.6])};
const ponteM=(m,x0,z0,x1,z1,y=.09,dir)=>{const g=m.g,w=x1-x0,d=z1-z0,ver=dir!=null?dir:d>w,M1=cor('#a8753f'),M2=cor('#7a4f2a');cx(w,.14,d,M1,(x0+x1)/2,y,(z0+z1)/2,g);const n=Math.round((ver?d:w)/.55);for(let i=1;i<n;i++)ver?cx(w,.03,.05,M2,(x0+x1)/2,y+.08,z0+i*d/n,g):cx(.05,.03,d,M2,x0+i*w/n,y+.08,(z0+z1)/2,g);
 for(const s of[0,1]){ver?cx(.14,.12,d,M2,s?x1:x0,y+.75,(z0+z1)/2,g):cx(w,.12,.14,M2,(x0+x1)/2,y+.75,s?z1:z0,g);for(const q of[0,.5,1])ver?cx(.16,.9,.16,M2,s?x1:x0,y+.38,z0+q*d,g):cx(.16,.9,.16,M2,x0+q*w,y+.38,s?z1:z0,g)}};
const caminhoT=d=>{const R0=rngT(d.id),N=d.pernas||5,P=[[0,0]];let x=0,z=0,s=R0()<.5?1:-1;for(let i=0;i<N;i++){z-=14+Math.floor(R0()*7);P.push([x,z]);if(i<N-1){x+=s*(8+Math.floor(R0()*6));P.push([x,z]);s=-s}}return P};
function estilo(id,tipo,O={}){const d=TROCOS.find(t=>t.id==id);if(!d)return;const P=caminhoT(d);
 const fim=P.at(-1);if(Math.abs(fim[0]-d._fim[0])>.01||Math.abs(fim[1]-d._fim[1])>.01)return console.warn('estilo: caminho diferente',id);
 const G=tipo=='gruta',E={clareiras:[3.3,8.5,6.4],pontes:[3.4,6.2,5],lago:[3.4,7,5.6],gruta:[3.1,5.6,4.6]}[tipo],[hw,rx,rz]=E;
 MAPAS[id]=()=>{const R=rngT(d.id+'e'),o=Object.assign({},typeof d.o=='function'?d.o():d.o,O.o||{}),m=new Mapa(id,{nome:O.nome||d.nome,mus:G?'gruta':o.mus,luz:G?(O.luz||'gruta'):o.luz||'dia',semNoite:G?1:0,cx:fim[0]/2,cz:fim[1]/2,base:d.base,sub:O.sub||d.sub});
  const chao=G?(O.chao||'xisto'):(o.fundo&&o.fundo[0])||'relva',piso=O.piso||(G?'terra':tipo=='lago'?'areia':(o.cam||'terra')),areia=O.areia||'areia';m.fundo(...(G?[chao]:(o.fundo||[])));if(G){m.nev=[9,40];m.semFecho=1}
  const natural=Trilhos.ativo;
  const W=[],add=(x0,z0,x1,z1,pinta=1)=>{m.area(x0,z0,x1,z1);W.push([x0,z0,x1,z1]);if(pinta&&!natural)m.cam(ret(x0+.5,z0+.5,x1-.5,z1-.5),piso)};
  add(-hw,-1,hw,6);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];add(Math.min(a[0],b[0])-hw,Math.min(a[1],b[1])-hw,Math.max(a[0],b[0])+hw,Math.max(a[1],b[1])+hw)}add(fim[0]-hw,fim[1]-6,fim[0]+hw,fim[1]+1);
  const salas=[];for(let i=1;i<P.length-1;i++){const[x,z]=P[i];m.area(x-rx,z-rz,x+rx,z+rz);W.push([x-rx,z-rz,x+rx,z+rz]);salas.push([x,z,i]);if(!natural&&(G||tipo=='lago'))m.cam(ret(x-rx+.5,z-rz+.5,x+rx-.5,z+rz-.5),piso)}
  m.duro=(x,z)=>W.slice(0,P.length+1).some(a=>x>a[0]+.4&&x<a[2]-.4&&z>a[1]+.4&&z<a[3]-.4);
  if(natural)Trilhos.percurso(m,P,piso);
  const naPerna=(x,z,f=.3)=>P.some((a,i)=>i<P.length-1&&x>Math.min(a[0],P[i+1][0])-hw-f&&x<Math.max(a[0],P[i+1][0])+hw+f&&z>Math.min(a[1],P[i+1][1])-hw-f&&z<Math.max(a[1],P[i+1][1])+hw+f);
  const erva=(x0,z0,x1,z1,n)=>{m.alta(x0,z0,x1,z1,d.tab,n);if(G)m.erva.at(-1).semErva=1};
  /* erva alta (nas grutas, zonas de cascalho sem erva): os cantos das salas que o caminho não atravessa */
  let nc=0;for(const[x,z,i]of salas)for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x0=sx<0?x-rx+.5:x+hw+.4,x1=sx<0?x-hw-.4:x+rx-.5,z0=sz<0?z-rz+.5:z+hw+.4,z1=sz<0?z-hw-.4:z+rz-.5;if(x1-x0<1.6||z1-z0<1.2)continue;const cxm=(x0+x1)/2,czm=(z0+z1)/2;if(naPerna(cxm,czm,.2))continue;if(O.canto&&O.canto(m,{x0,z0,x1,z1,x:cxm,z:czm,n:nc++},R))continue;if(R()<(G?.55:.8))erva(x0,z0,x1,z1,G?3:4)}
  if(d.agua){const i=d.agua.perna*2,a=P[i]||P[2],l=d.agua.lado||1;m.area(a[0]+l*1.2-(l<0?3.6:0),a[1]-10,a[0]+l*1.2+(l>0?3.6:0),a[1]-3);m.charco(a[0]+l*1.6,a[1]-9.5,a[0]+l*4.3,a[1]-3.5,d.agua.tab,3,G?'#8fd6ee':o.ac?.[0],G?undefined:o.ac?.[1])}
  if(tipo=='pontes'){/* ribeiros a atravessar as pernas a subir, com ponte de madeira */
   for(let i=0;i<P.length-1;i+=2){if(i==0&&P.length>4)continue;const a=P[i],b=P[i+1],zc=(a[1]+b[1])/2;agua(m,-90,zc-1.8,90,zc+1.8,'#3f9ad0',-.32);ponteM(m,a[0]-hw+.2,zc-2.3,a[0]+hw-.2,zc+2.3,.09,1);for(let k=0;k<7;k++){const x=a[0]+(R()<.5?-1:1)*(hw+2+R()*14);mesh(new T.IcosahedronGeometry(.45+R()*.4,0),cor('#8a8f98'),x,-.2,zc+(R()-.5)*2.4,m.g)}}}
  if(tipo=='lago'){/* lagos ao lado das salas, com margem de areia, ilhéu, ponte e um objeto no ilhéu */
   salas.filter((q,j)=>j%2==1).forEach(([x,z,i],j)=>{const prox=P[i+1]||P[i-1],ant=P[i-1],s=(prox[0]>x||ant[0]>x)?-1:1,x0=s>0?x+rx+.6:x+s*rx-13.6,x1=x0+13,z0=z-6,z1=z+6,ix=(x0+x1)/2,iz=(z0+z1)/2;m.cam(ret(x0-1.4,z0-1.4,x1+1.4,z1+1.4),areia);lagoM(m,x0,z0,x1,z1,O.corAgua||'#3a9ad0');if(O.aguaTab)m.onda(x0+1,z0+1,x1-1,z1-1,O.aguaTab,3);
    m.cam(cir(ix,iz,2.6),areia);m.area(ix,iz,2.3);const bx0=s>0?x+rx-.4:ix+1.8,bx1=s>0?ix-1.8:x-rx+.4;m.area(bx0,iz-1.1,bx1,iz+1.1);ponteM(m,bx0,iz-1.1,bx1,iz+1.1,.16);m.arvs([[ix+.9,iz-1,1,'m']]);m.item(ix-.6,iz+.6,j?'canja':'guia3',2,1);m.mar(x0,z0,x1,z1)})}
  if(G){/* paredes de rocha: estalagmites altas a toda a volta e cristais nos cantos */
   const cr=O.rocha||['#6f6a66','#7c756e','#5f5b58'];let k=0;const b=[Math.min(...W.map(a=>a[0]))-3,Math.min(...W.map(a=>a[1]))-3,Math.max(...W.map(a=>a[2]))+3,Math.max(...W.map(a=>a[3]))+3];
   for(let x=b[0];x<=b[2];x+=1.55)for(let z=b[1];z<=b[3];z+=1.55){const px=x+(R()-.5)*.7,pz=z+(R()-.5)*.7,dd=m.dist(px,pz);if(dd<.55||dd>4.4)continue;/* as duas bocas da gruta ficam abertas, sem rochas à frente */if((Math.abs(px)<hw+.5&&pz>5.4)||(Math.abs(px-fim[0])<hw+.5&&pz<fim[1]-5.4))continue;menir(m,px,pz,(dd<1.9?2.2:3.4)+R()*1.8,cr[k++%cr.length])}
   for(const[x,z]of salas)if(R()<.7){const sx=R()<.5?-1:1;m.arvs([[x+sx*(rx-1),z-(rz-1),1+R()*.4,O.cristal||'k']])}
   /* bocas da gruta: o chão continua para fora e vê-se a claridade do dia ao fundo */
   const luzB=O.luz=='grutaF'?'#eaf6ff':'#fff0cf';
   for(const[bx,bz,sg]of[[0,6,1],[fim[0],fim[1]-6,-1]]){m.cam(ret(bx-hw+.5,Math.min(bz,bz+sg*7),bx+hw-.5,Math.max(bz,bz+sg*7)),piso);
    const g1=new T.Mesh(new T.PlaneGeometry(hw*2+1.6,6.5),new T.MeshBasicMaterial({color:luzB,transparent:true,opacity:.92,fog:false,side:T.DoubleSide}));g1.position.set(bx,3.1,bz+sg*5.6);g1.userData.vivo=1;m.g.add(g1);
    const cv=document.createElement('canvas');cv.width=cv.height=64;const c2=cv.getContext('2d'),gr=c2.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');c2.fillStyle=gr;c2.fillRect(0,0,64,64);
    const g2=new T.Mesh(new T.PlaneGeometry(hw*2+3,9),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),color:luzB,transparent:true,depthWrite:false,fog:false}));g2.rotation.x=-PI/2;g2.position.set(bx,.07,bz+sg*2.2);g2.userData.vivo=1;m.g.add(g2);
    for(const sx of[-1,1])menir(m,bx+sx*(hw+1.1),bz+sg*4.6,4.6,cr[0])}}
  /* árvores junto às margens (não nas grutas) */
  if(!G){const K=o.arv||[0,1],L=[];for(const[x,z]of salas)for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]])if(R()<.6){const tx=x+sx*(rx-1.1),tz=z+sz*(rz-1.1);if(!naPerna(tx,tz,.8)&&!m.erva.some(e=>tx>e.x0-.7&&tx<e.x1+.7&&tz>e.z0-.7&&tz<e.z1+.7))L.push([tx,tz,.9+R()*.3,K[Math.floor(R()*K.length)]])}m.arvs(L)}
  O.extra?.(m,{P,salas,hw,rx,rz,R,naPerna,fim,erva,d});
  m.placa(1.9,-2.2,O.placa||d.placa||d.nome);if(d.placaFim)m.placa(fim[0]-1.9,fim[1]+3,d.placaFim);
  (d.itens||[]).forEach(([k,q,esc],i)=>{const p=P[Math.min(P.length-2,2+i*2)],l=i%2?1:-1;m.item(p[0]+l*3.5,p[1]+l*3.3,k,q||1,esc||0)});
  m.vai(-4.6,3.2,4.6,5.4,d.de[0],d.de[1],d.de[2],d.de[3]);m.vai(fim[0]-4.6,fim[1]-5.4,fim[0]+4.6,fim[1]-3.2,d.para[0],d.para[1],d.para[2],d.para[3]);
  if(!G){const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),mt=o.mata||[];if(o.ce)m.ce=o.ce;m.arb=o.arb;m.mata(Math.min(...xs)-26,Math.min(...zs)-22,Math.max(...xs)+26,18,mt[0]||[0,1],tipo=='clareiras'?1.75:(mt[1]||2.15),tipo=='clareiras'?10:7,.9);
   const S=[...(m._semArv||[]),...(m._ag||[]).map(a=>[-999,a[0]-.5,999,a[1]+.5])];for(const k in m.arv)m.arv[k]=m.arv[k].filter(a=>!S.some(r=>a[0]>r[0]&&a[0]<r[2]&&a[1]>r[1]&&a[1]<r[3])||m.livre(a[0],a[1]));
   m.relva(...(o.relva||[4200]));if(o.montes!==0)m.montes(o.montes,Math.min(...zs)-28)}
  m.sp=[0,-1.2];return m.acaba()}}
CEUS.gruta=['#17120e','#3d3028','#2c231c','#17120e','#ffdcae',2.5,'#3d3028',1.15];CEUS.grutaF=['#122036','#3f5f86','#2c4666','#16263c','#d6ebff',2.5,'#3f5f86',1.2];
estilo('r7c','clareiras');estilo('r1c','pontes');estilo('r11c','lago');
estilo('vitc','gruta',{sub:'The Deep Gallery',placa:'Victory Road, the Deep Gallery. Mind your head. And everything else.'});
estilo('r5b','gruta',{sub:'Frost Cavern',luz:'grutaF',chao:'gelo',rocha:['#9fb6c8','#b8ccd8','#8aa2b6'],cristal:'j',placa:'Snow Pass, Frost Cavern. Warmer than outside. Barely.'});

/* ===== ANÉIS DAS ILHAS: cinco rotas novas em Verdana e cinco nas Nine Isles, entre as duas que já lá estavam, a dar a volta à ilha ===== */
Object.assign(TAB,{vd_soc:[[180,61,63,10,0],[181,62,64,5,0],[52,61,63,9,0],[53,62,64,5,0],[32,61,63,8,0],[33,62,64,4,0],[30,61,63,8,0],[31,62,64,4,0],[43,61,63,6,0],[44,63,64,2,0]],
 vd_cin:[[167,61,64,10,0],[4,61,63,9,0],[109,61,63,9,0],[110,62,64,5,0],[119,61,63,8,0],[120,62,64,5,0],[63,61,63,7,0],[57,62,64,5,0]],
 vd_cra:[[167,62,65,10,0],[5,62,64,8,0],[110,62,65,8,0],[121,63,65,6,0],[139,62,64,8,0],[140,63,65,4,0],[38,62,64,7,0],[6,64,65,2,0],[173,63,65,2,0]],
 vd_are:[[19,61,63,10,0],[20,62,64,7,0],[79,61,63,9,0],[80,62,64,6,0],[152,61,63,7,0],[153,63,64,3,0]],
 vd_fal:[[17,61,63,9,0],[18,62,64,5,0],[161,61,64,7,0],[47,61,63,8,0],[36,61,63,8,0],[37,62,64,4,0],[137,61,63,7,0],[138,63,64,3,0]],
 vd_nev:[[156,61,63,10,0],[157,62,64,6,0],[58,61,63,8,0],[59,62,64,5,0],[164,61,64,6,0],[92,62,64,4,0],[64,61,63,7,0],[65,62,64,4,0]],
 ni_ter:[[119,61,63,9,0],[120,62,64,5,0],[76,61,63,9,0],[77,62,64,6,0],[158,61,63,8,0],[159,63,64,3,0],[28,61,63,7,0],[29,62,64,4,0]],
 ni_terA:[[141,61,63,10,0],[142,62,64,6,0],[85,61,63,9,0],[86,62,64,6,0],[96,61,63,7,0],[97,63,64,3,0]],
 ni_alt:[[68,61,63,9,0],[69,62,64,5,0],[83,61,63,9,0],[84,62,64,5,0],[72,61,63,8,0],[73,62,64,5,0],[172,61,64,6,0],[152,61,63,6,0]],
 ni_cas:[[21,61,63,9,0],[22,62,64,5,0],[129,61,63,9,0],[130,63,64,3,0],[178,61,63,8,0],[179,62,64,5,0],[111,61,63,7,0]],
 ni_casA:[[154,61,63,10,0],[155,63,64,3,0],[7,61,63,9,0],[8,62,64,6,0],[186,61,64,7,0]],
 ni_lag:[[54,61,63,9,0],[55,62,64,6,0],[182,61,63,9,0],[183,62,64,5,0],[10,61,63,7,0],[12,62,64,5,0]],
 ni_pra:[[19,61,63,9,0],[20,62,64,6,0],[117,61,63,9,0],[118,62,64,5,0],[79,61,63,7,0],[80,62,64,5,0]],
 ni_praA:[[168,61,64,10,0],[171,61,63,9,0],[88,61,63,8,0],[89,62,64,5,0],[45,61,63,7,0],[46,62,64,4,0]]});
CHAOS.areiaP=mancha_('#35312f',['#403b38','#2a2726','#48423e'],240,40,130,['#1b1919','#6e6862','#8e8780'],4200);
CEUS.vulc=['#190806','#5c2010','#3c150c','#170806','#ffb486',2.5,'#5c2010',1.15];
const O_VD={mus:'algaria',luz:'mar',fundo:['musgo'],arv:[0,2,'f','h'],mata:[[0,2,'f',1],2.1],relva:[4600,'#2f7a4a','#8fe07a'],montes:['#3f8a5a','#4f9a6a','#357a50']},
 O_CIN={mus:'serra',luz:'poente',fundo:['cinza'],cam:'terra',arv:['c','k','x'],mata:[['c','k','c','k'],2.7],relva:[1500,'#6a5a3a','#b08a4a'],montes:['#4a3a38','#5a4642','#6a524c']},
 O_NI={mus:'mar',luz:'mar',fundo:['relva'],arv:[0,'h','f',2],mata:[[0,2,'h'],2.3],relva:[4600,'#2f7a4a','#8fe07a'],montes:['#3f8a5a','#4f9a6a','#357a50']},
 O_ALT={mus:'serra',luz:'dia',fundo:['serra'],arv:['p','k','u'],mata:[['p','p','k'],2.4],relva:[3800,'#5f7a3e','#b8c070'],montes:['#6a8a6a','#7a9a7a','#8aaa8a']};
const NIV_I={niv:[61,64],forte:3,pernas:4};
troco({id:'vd1',base:'verdana',nome:'Terrace Road',sub:'The Green Steps',tab:'vd_soc',...NIV_I,o:O_VD,placa:'Terrace Road. Every step of this hill was built by hand. Mind the water channels.',itens:[['guia3',4],['canja',3]],
 gente:[{id:913,nome:'Terrace Farmer Noémia',antes:"My grandmother carried this soil up in baskets. I carry six Stellamon. We both get tired at the same step.",fim:'Carried all the way up. For this.',depois:'The channels run all year. If one stops, somebody upstream is in trouble. Usually me.',n:5,eq:[181,53,33,31,44]},
  {id:911,nome:'Channel Keeper Abílio',antes:"I walk the water channel every morning to clear the leaves. Today a Champion is standing in it. I'll clear you too.",fim:'Blocked. Completely blocked.',depois:'Water goes where it is told. Trainers, I am learning, do not.',n:5,eq:[180,22,130,65,3]}]});
troco({id:'vd2',base:'verdana',nome:'Cinder Slope',sub:'The Sleeping Mountain',tab:'vd_cin',...NIV_I,o:O_CIN,placa:'Cinder Slope. Mount Brasa is asleep. It has been asleep for six hundred years. Please walk quietly.',itens:[['guia3',4],['cafe',3],['filigrana',1,1]],
 gente:[{id:912,nome:'Vent Watcher Leonor',antes:"I count the steam vents twice a day. Seventeen this morning. If there are eighteen tonight, we all leave. Battle while I count?",fim:'Seventeen. Still seventeen. Good.',depois:'The mountain is open, you know. There is a way in from the north side of the first clearing. It is warm inside. That is the polite word.',n:5,eq:[167,110,120,57,63]},
  {id:915,nome:'Ash Painter Rúben',antes:"I paint with ash from this slope. Black, grey, and a darker grey. My Stellamon bring the other colors.",fim:'A masterpiece. Yours, sadly.',depois:'Red crystals grow where the ground stays hot. Pretty. Do not sit on one.',n:5,eq:[4,109,119,189,6]}]});
troco({id:'vd3',base:'verdana',nome:'Black Sand Bay',sub:'The Dark Shore',tab:'vd_are',...NIV_I,o:{...O_VD,fundo:['areiaP'],arv:['m','k','m'],mata:[['m','k','m',2],2.6],relva:[1600,'#4a5a4a','#8aa070'],montes:0},placa:'Black Sand Bay. The sand is black because the mountain made it. It is hot at noon. You were warned.',itens:[['guia3',4],['canja',3]],
 gente:[{id:914,nome:'Beach Sweeper Tomás',antes:"I rake this beach flat every dawn. Then trainers walk on it. I've stopped being sad about it. I battle instead.",fim:'Footprints everywhere. Fine.',depois:'Snanana only swims off this island. Nobody knows why. The Snanana are not saying.',n:5,eq:[20,80,153,91,46]},
  {id:916,nome:'Diver Marisa',antes:"The bay drops off ten steps from shore. Straight down, black all the way. My team trains at the bottom. Come and see the result.",fim:'Deeper than I thought. You, I mean.',depois:'The lake behind the dunes is seawater. It comes up through the sand at high tide.',n:5,eq:[123,155,91,105,99]}]});
troco({id:'vd4',base:'verdana',nome:'Cliff Skywalk',sub:'The High Edge',tab:'vd_fal',...NIV_I,o:{...O_VD,mus:'serra',fundo:['serra'],arv:['p','k','u'],mata:[['p','k','p'],2.5],relva:[3200,'#5f7a3e','#b8c070'],montes:['#6a6a80','#7a7a92','#8a8aa0']},placa:'Cliff Skywalk. Five hundred and eighty metres straight down. The railing is new. Trust it a little.',itens:[['guia3',4],['canja',3],['rebucado',1,1]],
 gente:[{id:911,nome:'Cable Operator Fausto',antes:"I ran the cable car down this cliff for thirty-four years. Never dropped a passenger. Dropped plenty of challengers.",fim:'First drop in thirty-four years.',depois:'On a clear day you can see the Nine Isles from the edge. On every other day you can see fog. It is nice fog.',n:5,eq:[18,161,37,138,47]},
  {id:915,nome:'Glider Pilot Vasco',antes:"I jump off this cliff for fun. With a wing, mostly. My Stellamon think I'm an idiot and fly next to me anyway.",fim:'Hard landing.',depois:'The wind comes up the cliff face warm. Flying Stellamon ride it for hours without a single wingbeat.',n:5,eq:[161,18,44,36,185]}]});
troco({id:'vd5',base:'verdana',nome:'Mist Hollow',sub:'The Old Laurels',tab:'vd_nev',...NIV_I,o:{...O_VD,mus:'gruta',luz:'madrug',arv:['f',2,'w',0],mata:[[2,'f',0,'f'],1.9]},placa:'Mist Hollow. The fog comes in at four. If you hear singing, it is the trees. Probably.',itens:[['guia3',4],['canja',3]],
 gente:[{id:914,nome:'Fog Collector Aurélio',antes:"I hang nets between the laurels and the fog fills my bottles. Slow work. You have time for a battle. So do I. So does the fog.",fim:'Evaporated.',depois:'The trees drink the mist. The island drinks from the trees. I drink from the bottles. It all works out.',n:5,eq:[157,59,164,65,92]},
  {id:913,nome:'Night Walker Olívia',antes:"I only walk this hollow after dark. My Stellamon prefer it. They say the daylight is rude.",fim:'Too bright. Much too bright.',depois:'Desfoco hide in the fog and copy your outline. If you see yourself between the trees, wave. It is polite.',n:5,eq:[59,157,164,183,84]}]});
troco({id:'nn1',base:'nineisles',nome:'Steam Garden',sub:'The Thermal Pools',tab:'ni_ter',...NIV_I,o:O_NI,placa:'Steam Garden. The pools are warm, the mud is hotter, and the yellow one is not for swimming.',itens:[['guia3',4],['cha',3]],
 gente:[{id:916,nome:'Bath Keeper Deolinda',antes:"Towels on the left, battles on the right. You're standing on the right.",fim:'Towel, then.',depois:'The water comes out of the ground at exactly the right temperature. Nobody adjusted anything. I check anyway.',n:5,eq:[142,77,120,97,159]},
  {id:912,nome:'Geologist Ivo',antes:"I came to study the hot springs for one summer. That was eleven summers ago. The data is very relaxing.",fim:'Unexpected result. Noted.',depois:'Fairy and Water Stellamon soak in the pools at dusk. Walk in up to your ankles and you will meet them.',n:5,eq:[86,29,76,121,142]}]});
troco({id:'nn2',base:'nineisles',nome:'Highland Camp',sub:'The Tents',tab:'ni_alt',...NIV_I,o:O_ALT,placa:'Highland Camp. Pitch where you like. The wind will move you where it likes.',itens:[['guia3',4],['canja',3],['cafe',2,1]],
 gente:[{id:915,nome:'Camp Leader Gaspar',antes:"Rule one of the camp: leave nothing behind. Rule two: nobody passes the fire without a battle. I made up rule two.",fim:'Rule three: I lose gracefully. Also new.',depois:'The plateau is the top of the old crater. You have been walking around its edge all day.',n:5,eq:[69,84,73,172,153]},
  {id:913,nome:'Stargazer Benedita',antes:"No town lights up here. You can see every star, and every star can see you. They'd like a good battle, I think.",fim:'The stars saw that.',depois:'Constelo come up here on clear nights to compare themselves with the sky. They always win. They are the judges.',n:5,eq:[159,73,84,62,172]}]});
troco({id:'nn3',base:'nineisles',nome:'Falls Way',sub:'The Three Bridges',tab:'ni_cas',...NIV_I,o:O_NI,agua:{perna:2,tab:'ni_casA'},placa:'Falls Way. Three bridges, one waterfall, no dry socks.',itens:[['guia3',4],['canja',3]],
 gente:[{id:911,nome:'Bridge Builder Hilário',antes:"I built all three bridges. The river took the first two twice. So I learned to battle the river. You look easier.",fim:'The river was easier.',depois:'The waterfall comes straight off the highland. Cold at the top, warm by the time it reaches the springs. This island cooks everything.',n:5,eq:[22,130,179,155,8]},
  {id:914,nome:'Fern Gatherer Lúcia',antes:"Tree ferns as tall as a house, and I know each one by name. This is Gertrudes. Gertrudes thinks you should battle me.",fim:'Gertrudes was wrong.',depois:'Corkle sleep in the spray under the falls. You can hear them snore if the water is low.',n:5,eq:[130,65,22,111,186]}]});
troco({id:'nn4',base:'nineisles',nome:'Chill Lagoon',sub:'The Quiet Water',tab:'ni_lag',...NIV_I,o:{...O_NI,fundo:['areia'],arv:['m',0,'h'],mata:[[0,'m',2],2.5],relva:[2400,'#8fa04a','#d8d080']},placa:'Chill Lagoon. One side is blue, the other is green. They do not mix. Nobody has asked them why.',itens:[['guia3',4],['canja',3],['louca',1,1]],
 gente:[{id:916,nome:'Rower Clotilde',antes:"I row across the lagoon every evening. Twenty minutes there, twenty back, and nobody talks to me. You talked to me. Battle.",fim:'Should have kept rowing.',depois:'Swim out to the islet. Somebody always leaves something there. I think it is the lagoon.',n:5,eq:[55,183,142,105,12]},
  {id:912,nome:'Painter Graciete',antes:"I've painted this lagoon four hundred times. Every time the color is different. Hold still, you're in it now.",fim:'I\'ll paint that out.',depois:'Blue from the sky, green from the weed on the bottom. The legend is better. Ask in town.',n:5,eq:[183,55,97,159,62]}]});
troco({id:'nn5',base:'nineisles',nome:'Shell Rock Shore',sub:'The Beach Hook',tab:'ni_pra',...NIV_I,o:{...O_NI,fundo:['areia'],arv:['m','k','m'],mata:[['m','k','m',2],2.7],relva:[1800,'#a8a050','#e0d890'],montes:0},agua:{perna:1,tab:'ni_praA'},placa:'Shell Rock Shore. The big rock looks like a heart from the east and like a rock from everywhere else.',itens:[['guia3',4],['canja',3]],
 gente:[{id:914,nome:'Shell Collector Zulmira',antes:"Nine islands, nine kinds of shell, and I'm missing one. A Conchelo is wearing it. I've been negotiating for a year.",fim:'It still says no.',depois:'The tide pools fill at noon. Polvinho hide in the pots the fishermen leave. Do not lift a pot unless you mean it.',n:5,eq:[168,118,171,80,90]},
  {id:915,nome:'Kite Runner Duarte',antes:"The hook of the beach catches every wind there is. Perfect for kites. Terrible for hats. Decent for battles.",fim:'Lost the hat too.',depois:'Follow the shore north and you are back at Crater Trail. That is the whole island. Nine of them, technically.',n:5,eq:[118,20,168,89,153]}]});
/* a volta completa: terra (leste) -> a -> cinco novas -> b -> terra (oeste) */
const anel=ids=>{const T_=ids.map(i=>TROCOS.find(t=>t.id==i));for(let i=0;i<T_.length-1;i++){const a=T_[i],b=T_[i+1];a.para=[b.id,b._ent[0],b._ent[1],PI];b.de=[a.id,a._sai[0],a._sai[1],0]}};
anel(['ve_a','vd1','vd2','vd3','vd4','vd5','ve_b']);anel(['ni_a','nn1','nn2','nn3','nn4','nn5','ni_b']);
/* peças de cenário */
const fumo=(m,x,z,c='#e8e2da',q=5)=>m.sinc.push(dt=>{if(Math.random()<dt*q)part(x+(Math.random()-.5)*.5,.5,z+(Math.random()-.5)*.5,{vy:1.3,f:0,s:.45,s1:1.3,c,a:.45,v:2})});
const fumarola=(m,x,z)=>{const g=m.g,c=mesh(new T.ConeGeometry(.75,.7,7),cor('#3e322e',{flatShading:true}),x,.35,z,g);mesh(new T.SphereGeometry(.26,10,8),new T.MeshBasicMaterial({color:'#ff7a2a'}),x,.66,z,g);m.roda(x,z,.6,1);fumo(m,x,z,'#d8d0c8',4);(m._semArv??=[]).push([x-1,z-1,x+1,z+1])};
const lavaMat=()=>{const a=new T.MeshStandardMaterial({color:'#e8500f',emissive:'#ff5a12',emissiveIntensity:.85,roughness:.55});a.onBeforeCompile=s=>{s.uniforms.uTm=U3.t;s.vertexShader='varying vec2 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;');
 s.fragmentShader='varying vec2 vW;uniform float uTm;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat w1=sin(vW.x*2.1+uTm*.45+sin(vW.y*1.9+uTm*.3)*1.9)*sin(vW.y*4.2-uTm*.35+sin(vW.x*1.3)*1.5);float w2=sin(vW.x*.83+sin(vW.y*.61+uTm*.11)*2.2)*sin(vW.y*1.07+sin(vW.x*.77-uTm*.09)*2.1);float cr=smoothstep(.28,.7,w2);diffuseColor.rgb=mix(diffuseColor.rgb+smoothstep(.6,.95,w1)*vec3(.5,.42,.05),vec3(.17,.06,.04),cr*.92);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance=totalEmissiveRadiance*(1.-cr*.94)*(.85+.15*sin(uTm*1.3+vW.x*.2))+smoothstep(.62,.95,w1)*(1.-cr)*vec3(.55,.4,.02)+smoothstep(.55,.28,abs(w2-.28)*4.)*cr*vec3(.5,.14,.0)*.0;')};a.customProgramCacheKey=()=>'lava';return a};
const lavaP=(m,x0,z0,x1,z1)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-PI/2);const w=new T.Mesh(g,lavaMat());w.position.set((x0+x1)/2,.05,(z0+z1)/2);w.userData.vivo=1;m.g.add(w);const b=new T.Mesh(new T.PlaneGeometry(x1-x0+.8,z1-z0+.8).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#7a2410'}));b.position.set((x0+x1)/2,.04,(z0+z1)/2);m.g.add(b);m.bloco(x0,z0,x1,z1,.4);(m._semArv??=[]).push([x0-1,z0-1,x1+1,z1+1]);
 m.sinc.push(dt=>{if(Math.random()<dt*3)part(x0+Math.random()*(x1-x0),.1,z0+Math.random()*(z1-z0),{vy:1.1,f:0,s:.2,s1:.5,c:'#ffc04a',a:.9,v:.9})})};
const tenda=(m,x,z,c)=>{const L=m._tendas??=[];if(L.some(q=>Math.hypot(q[0]-x,q[1]-z)<3.6))return 0;L.push([x,z]);const g=m.g,t=mesh(new T.ConeGeometry(1.5,1.9,4),cor(c,{flatShading:true}),x,.95,z,g);t.rotation.y=PI/4;cx(.5,.9,.06,cor('#2a2420'),x,.45,z+1.07,g);m.roda(x,z,1.25,2);(m._semArv??=[]).push([x-2,z-2,x+2,z+2]);return 1};
const fogoC=(m,x,z)=>{const g=m.g;for(let i=0;i<6;i++){const a=i/6*6.28;mesh(new T.IcosahedronGeometry(.16,0),cor('#8a8f98'),x+Math.cos(a)*.42,.1,z+Math.sin(a)*.42,g)}mesh(new T.ConeGeometry(.2,.5,6),new T.MeshBasicMaterial({color:'#ff9a2a'}),x,.3,z,g);m.roda(x,z,.5,1);m.sinc.push(dt=>{if(Math.random()<dt*7)part(x+(Math.random()-.5)*.2,.4,z,{vy:1.4,f:0,s:.14,s1:.05,c:Math.random()<.5?'#ffd04a':'#ff7a2a',a:.9,v:.7})})};
const cascata=(m,x,z,w=7,h=6.5)=>{const g=m.g,R1=cor('#5c6168',{flatShading:true});cx(w+5,h,2.4,R1,x,h/2,z-1.2,g);for(const s of[-1,1])mesh(new T.IcosahedronGeometry(1.9,0),R1,x+s*(w/2+1.2),1.2,z+.4,g);const q=mesh(new T.PlaneGeometry(w-2,h),new T.MeshBasicMaterial({color:'#bfeaff',transparent:true,opacity:.86}),x,h/2,z+.03,g);q.castShadow=false;const l=new T.Mesh(new T.PlaneGeometry(w+1,3.2).rotateX(-PI/2),matAgua('#4fb0dc'));l.position.set(x,.05,z+1.7);l.userData.vivo=1;g.add(l);
 m.bloco(x-w/2-3,z-2.6,x+w/2+3,z+3.3,3);(m._semArv??=[]).push([x-w/2-4,z-4,x+w/2+4,z+4.2]);let t=0;m.sinc.push(dt=>{t+=dt;q.material.opacity=.8+.08*Math.sin(t*9);if(Math.random()<dt*14)part(x+(Math.random()-.5)*(w-2),.25,z+.4+Math.random()*.6,{vy:1,vz:.5,f:0,s:.22,s1:.7,c:'#ffffff',a:.7,v:.7})})};
const livreN=(s,rz)=>s[2]%2?-1:1; /* lado sem caminho de uma sala: a norte nas ímpares, a sul nas pares */
const VULC=(()=>{const d=TROCOS.find(t=>t.id=='vd2'),P=caminhoT(d),[x,z]=P[1];return{x,z:z-6.4}})();
estilo('vd1','pontes');
estilo('vd2','clareiras',{canto:(m,c,R)=>{if(c.n%3==1){fumarola(m,c.x,c.z);m.arvs([[c.x+1.6,c.z-.6,.9,'x']]);return 1}if(c.n%3==2&&c.x1-c.x0>3){lavaP(m,c.x0+.6,c.z0+.4,c.x1-.6,c.z1-.4);fumo(m,c.x,c.z,'#cfc6be',3);return 1}},
 extra:(m,{salas})=>{/* o Monte Brasa: cone de basalto a norte da primeira clareira, com a boca aberta para o caminho */
  const x=VULC.x,z=VULC.z,g=m.g,B=cor('#352c2a',{flatShading:true}),B2=cor('#463a36',{flatShading:true});m.area(x-2.2,z-6.4,x+2.2,z+.6);m.cam(ret(x-1.7,z-6.2,x+1.7,z+1),'terra');
  mesh(new T.CylinderGeometry(3.4,11,12,9,3),B,x,6,z-19.6,g);mesh(new T.CylinderGeometry(5.2,13,5,9,1),B2,x,2.5,z-19.8,g);mesh(new T.CylinderGeometry(2.9,2.9,.3,9),new T.MeshBasicMaterial({color:'#ff7a2a'}),x,11.9,z-19.6,g);
  cx(3.4,3.4,1.4,cor('#0a0606'),x,1.7,z-6.6,g);for(const s of[-1,1]){menir(m,x+s*2.5,z-5.6,3.6,'#3e322e');menir(m,x+s*3.4,z-3.4,2.2,'#463a36')}cx(4.6,.7,1.2,B2,x,3.7,z-6.2,g);
  m.bloco(x-13,z-34,x-2.3,z-6.2,6);m.bloco(x+2.3,z-34,x+13,z-6.2,6);(m._semArv??=[]).push([x-14,z-35,x+14,z-1]);m.sinc.push(dt=>{if(Math.random()<dt*2.5)part(x+(Math.random()-.5)*3,12.4,z-19.6,{vy:1.2,f:0,s:1.1,s1:2.6,c:'#b8aea6',a:.4,v:3})});
  m.vai(x-1.7,z-6.6,x+1.7,z-4.9,'vulcao',0,13.4,PI);m.placa(x+2.9,z-1.2,'Mount Brasa. Asleep since before the first map. The way in is open. So is the way out. Remember which is which.')}});
estilo('vd3','lago',{areia:'areiaP',piso:'areiaP',aguaTab:'costaV',corAgua:'#2a7fae'});
estilo('vd4','pontes');
estilo('vd5','clareiras');
estilo('nn1','clareiras',{canto:(m,c,R)=>{if(c.n%2==0&&c.x1-c.x0>3&&c.z1-c.z0>2.4){m.charco(c.x0+.3,c.z0+.2,c.x1-.3,c.z1-.2,'ni_terA',3,c.n%4?'#62dcd0':'#8fe6b0','#e4dccb');fumo(m,c.x,c.z,'#ffffff',6);return 1}if(c.n%5==3){fumarola(m,c.x,c.z);return 1}}});
estilo('nn2','clareiras',{canto:(m,c,R)=>{if(c.n%3==0){if(!tenda(m,c.x,c.z-.3,['#e0563a','#3a7ac8','#e8b83a','#4aa06a'][c.n/3%4|0]))return;if(c.x1-c.x0>4.4)fogoC(m,c.x+(c.x-c.x0)*.62,c.z+.9);return 1}}});
estilo('nn3','pontes',{extra:(m,{salas,rz})=>{const s=salas.find(q=>q[2]%2)||salas[0];cascata(m,s[0],s[1]-rz-3.4)}});
estilo('nn4','lago',{aguaTab:'lagoa',corAgua:'#2f9a8e'});
estilo('nn5','clareiras',{canto:(m,c,R)=>{if(c.n%4==1&&c.x1-c.x0>3){m.charco(c.x0+.3,c.z0+.2,c.x1-.3,c.z1-.2,'ni_praA',3,'#4fb8dc','#e8d8a8');return 1}},
 extra:(m,{salas,rz})=>{const s=salas.filter(q=>q[2]%2).at(-1)||salas[0],x=s[0],z=s[1]-rz-3,g=m.g,C=cor('#c86a78',{flatShading:true});for(const sx of[-1,1]){const e=mesh(new T.IcosahedronGeometry(1.7,0),C,x+sx*1.05,1.9,z,g);e.scale.set(1,1.15,.8)}const b=mesh(new T.ConeGeometry(2.15,2.6,4),C,x,.75,z,g);b.rotation.set(PI,PI/4,0);b.scale.z=.8;m.roda(x,z,2.4,3);(m._semArv??=[]).push([x-4,z-3,x+4,z+3]);m.placa(x+3.4,z+2.6,'Heart Rock. Two people carved their names on it once. The sea took the names and kept the rock.')}});

/* basalto: placas rachadas, com brasa viva nalgumas rachas; repete sem costura e usa coordenadas do mundo */
const basT=(base,fenda,brasa)=>()=>{const t=tex(512,512,(x,w)=>{const N=6,S=w/N,J=[];for(let j=0;j<N;j++){J.push([]);for(let i=0;i<N;i++)J[j].push([(Math.random()-.5)*S*.62,(Math.random()-.5)*S*.62])}const P=(i,j)=>{const q=J[((j%N)+N)%N][((i%N)+N)%N];return[i*S+q[0],j*S+q[1]]};
 x.fillStyle=fenda;x.fillRect(0,0,w,w);for(let j=-1;j<=N;j++)for(let i=-1;i<=N;i++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1),mx=(a[0]+b[0]+c[0]+d[0])/4,my=(a[1]+b[1]+c[1]+d[1])/4,k=.9,l=((i*7+j*13)%5+5)%5;
  x.beginPath();for(const[q,r]of[a,b,c,d])x.lineTo(mx+(q-mx)*k,my+(r-my)*k);x.closePath();x.fillStyle=`hsl(${base[0]},${base[1]}%,${base[2]+l*1.6}%)`;x.fill();x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=2;x.stroke();
  if(brasa&&l==0){x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c[0],c[1]);x.strokeStyle='rgba(255,120,40,.85)';x.lineWidth=3.2;x.shadowColor='#ff7a2a';x.shadowBlur=10;x.stroke();x.shadowBlur=0}}
 for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.16)':'rgba(255,235,220,.06)';x.fillRect(Math.random()*w,Math.random()*w,2+Math.random()*3,2+Math.random()*3)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t};
const chaoW=(g,x0,z0,x1,z1,mat,y,esc=7)=>{const q=new T.PlaneGeometry(x1-x0,z1-z0).rotateX(-PI/2),p=q.attributes.position,u=q.attributes.uv,cx_=(x0+x1)/2,cz_=(z0+z1)/2;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+cx_)/esc,(p.getZ(i)+cz_)/esc);const e=new T.Mesh(q,mat);e.position.set(cx_,y,cz_);e.receiveShadow=true;e.userData.vivo=1;g.add(e);return e};
/* ===== MONTE BRASA, POR DENTRO: ilhas de basalto sobre a lava, ligadas por pontes de pedra ===== */
MAPAS.vulcao=()=>{const m=new Mapa('vulcao',{nome:'Mount Brasa',sub:'The Sleeping Crater',mus:'sombra',luz:'vulc',semNoite:1,base:'verdana',cx:0,cz:-4});m.fundo('xisto');m.nev=[14,52];m.semFecho=1;const g=m.g;
 {const l=new T.Mesh(new T.PlaneGeometry(120,110).rotateX(-PI/2),lavaMat());l.position.set(0,.03,-6);l.userData.vivo=1;g.add(l);m.sinc.push(dt=>{if(Math.random()<dt*10)part((Math.random()-.5)*50,.1,-28+Math.random()*44,{vy:1.2,f:0,s:.22,s1:.6,c:'#ffc04a',a:.9,v:1.1})})}
 const BAS=cor('#3a3230',{roughness:.95}),BAS2=cor('#4a3f3b',{roughness:.95}),W=[],TB=std({map:tx('basA',basT([14,10,17],'#120b09',1)),roughness:.92}),TP=std({map:tx('basB',basT([18,9,24],'#1a1210',0)),roughness:.95}),TG=std({map:tx('basC',basT([16,22,27],'#2a1a14',1)),roughness:1}),BR=new T.MeshBasicMaterial({color:'#ff9a3a'}),BR2=new T.MeshBasicMaterial({color:'#8a2a10'});
 const orla=(x0,z0,x1,z1)=>{chaoW(g,x0-.75,z0-.75,x1+.75,z1+.75,BR2,.036);chaoW(g,x0-.42,z0-.42,x1+.42,z1+.42,BR,.042)};
 const ilha=(x0,z0,x1,z1,mt=BAS)=>{m.area(x0,z0,x1,z1);W.push([x0,z0,x1,z1]);orla(x0,z0,x1,z1);cx(x1-x0+.5,.5,z1-z0+.5,mt,(x0+x1)/2,-.19,(z0+z1)/2,g);chaoW(g,x0-.25,z0-.25,x1+.25,z1+.25,TB,.064)};
 const ponte=(x0,z0,x1,z1)=>{m.area(x0,z0,x1,z1);W.push([x0,z0,x1,z1]);orla(x0+.2,z0+.2,x1-.2,z1-.2);cx(x1-x0,.36,z1-z0,BAS2,(x0+x1)/2,-.11,(z0+z1)/2,g);chaoW(g,x0,z0,x1,z1,TP,.074,4);const ver=z1-z0>x1-x0;for(const s of[0,1])for(let q=0;q<=1;q+=.25)ver?cx(.3,.5,.3,BAS,s?x1:x0,.3,z0+q*(z1-z0),g):cx(.3,.5,.3,BAS,x0+q*(x1-x0),.3,s?z1:z0,g)};
 ilha(-6,8,6,17);ponte(-1.3,1.5,1.3,8.4);ilha(-6.5,-9.5,6.5,2);ponte(-14.4,-5,-6.1,-2.4);ilha(-23,-12,-14,5);ponte(6.1,-5,14.4,-2.4);ilha(14,-10,23,7);ponte(-1.3,-17.4,1.3,-9.1);ilha(-9,-26,9,-17);ponte(-23,-22.6,-8.6,-20.2,BAS2);ponte(-20.4,-20.6,-17.8,-11.6);
 m.duro=()=>1;
 /* cascalho quente: onde vivem as criaturas da cratera */
 const erva=(x0,z0,x1,z1,n)=>{m.alta(x0,z0,x1,z1,'vd_cra',n);m.erva.at(-1).semErva=1;chaoW(g,x0,z0,x1,z1,TG,.082,3.2)};
 erva(-22,-11,-15,-3,4);erva(15,-1,22,6,4);erva(-8,-25,-2.5,-18.6,3);erva(-5.6,-8.6,-2.2,-5.6,3);
 /* paredes da cratera a toda a volta e rochas soltas na lava */
 {let k=0;const cr=['#3e322e','#463a36','#352c2a'];for(let a=0;a<6.283;a+=.085){const rx=31+Math.sin(a*5)*1.6,rz=27+Math.cos(a*3)*1.4,x=Math.cos(a)*rx,z=-5+Math.sin(a)*rz;if(Math.abs(x)<3.4&&z>16)continue;menir(m,x,z,6+Math.sin(a*7)*2,cr[k++%3]);menir(m,x*1.09,z*1.09-.4,8.5,cr[k%3])}
  for(const[x,z,s]of[[-11,11,1.2],[10.5,12,1],[-10,3,.9],[10,-8,1.1],[-12,-16,1],[12.5,-17,1.3],[9.5,2.5,.8],[-27,-17,1.2],[26,-14,1.1],[0,-30,1.4]])mesh(new T.IcosahedronGeometry(s,0),cor('#2e2624',{flatShading:true}),x,.3,z,g)}
 for(const[x,z]of[[-4.6,15.4],[4.6,15.4]])menir(m,x,z,3,'#463a36');fumarola(m,-21,3.4);fumarola(m,21.4,-8.4);fumarola(m,7,-24.4);fumarola(m,4.6,-.4);m.arvs([[-16,3.6,1.1,'x'],[16,5.6,1,'x'],[-7.4,-18.4,1.2,'x'],[5,-7.6,.9,'x'],[21.6,5.4,.9,'x']]);
 /* o coração: uma poça de lava viva no meio da ilha central, com o altar ao fundo */
 lavaP(m,-1.6,-5.4,1.6,-2.6);{const a=cx(3,.5,1.6,cor('#241c1a'),0,.25,-24.6,g);mesh(new T.OctahedronGeometry(.5,0),new T.MeshBasicMaterial({color:'#ffb04a'}),0,1.3,-24.6,g);m.bloco(-1.6,-25.5,1.6,-23.8,1);let t=0;m.sinc.push(dt=>{t+=dt;if(Math.random()<dt*5)part((Math.random()-.5)*1.2,1.2,-24.6,{vy:.9,f:0,s:.12,s1:.02,c:'#ffd27a',a:.9,v:.9})})}
 m.placa(3.2,14.6,'Mount Brasa, the crater. The stone paths were laid by somebody who was in no hurry. Stay on them.');m.placa(2.6,-22.6,'The ember stone. It has never gone out. Nobody has ever fed it.');
 m.item(-21.6,-10.6,'guia3',5,1);m.item(21.8,6,'cafe',4);m.item(7.6,-25,'filigrana',1,1);m.item(-22,-21.4,'rebucado',2,1);m.item(5.4,1,'canja',4);
 m.vai(-2.2,16.2,2.2,18.4,'vd2',VULC.x,VULC.z-3.4,PI);m.sp=[0,13.4];return m.acaba()};
GENTE.vulcao=()=>[{k:'vul_t0',id:912,n:'Crater Guard Honório',x:-18.6,z:.6,ry:PI/2,f:()=>fala('Crater Guard Honório','Six hundred years asleep. I intend to keep it that way. So no shouting your attacks.'),tr:tr('vulcao_0',"Somebody has to stand in a volcano and tell people not to touch the lava. Nineteen years, that's been me. You look like a toucher.",[[167,64],[110,64],[140,65],[121,65],[6,66]],'You didn\'t touch the lava. I\'ll allow the rest.',{ve:4.6,ia:.86})},
 {k:'vul_t1',id:915,n:'Ember Seeker Jacinta',x:18.4,z:-6.4,ry:-PI/2,f:()=>fala('Ember Seeker Jacinta','Drago nest in the hot gravel on the far ledges. Rare, and they bite the thermometer.'),tr:tr('vulcao_1',"They say a Drago hatches here once a decade. I've been waiting nine years. I get bored. Battle me.",[[173,64],[5,64],[139,64],[189,65],[174,66]],'Year ten will be better.',{ve:4.6,ia:.86})},
 {k:'vul_t2',id:911,n:'Stone Mason Albano',x:3.4,z:-19.6,ry:PI,f:()=>fala('Stone Mason Albano','My great-great-grandfather laid these paths. He left no notes. Just the paths. Good paths.'),tr:tr('vulcao_2',"I keep the stone paths. A path is only as good as the worst trainer who walks it. Let's see how the paths are doing today.",[[138,65],[140,65],[167,65],[39,65],[110,66],[6,67]],'The paths are in excellent condition.',{ve:4.6,ia:.9})}];

/* ===== VOAR: descolagem e aterragem com faixa do nome, linhas de velocidade e câmara, no espírito dos supers da Bulha ===== */
{const css=document.createElement('style');css.textContent='@keyframes voaF{0%{transform:translateX(-110%) skewX(-12deg)}18%{transform:translateX(0) skewX(-12deg)}82%{transform:translateX(0) skewX(-12deg)}100%{transform:translateX(110%) skewX(-12deg)}}@keyframes voaL{to{background-position:0 420px}}@keyframes voaI{0%{transform:translateX(70%) scale(.8);opacity:0}25%{transform:translateX(0) scale(1);opacity:1}80%{transform:translateX(0) scale(1.04);opacity:1}100%{transform:translateX(-40%) scale(1.1);opacity:0}}@media(prefers-reduced-motion:reduce){.voaX *{animation-duration:.01s!important}}';document.head.append(css);
 const faixa=(m,id,txt)=>{const o=document.createElement('div');o.className='voaX';o.style.cssText='position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden';
  o.innerHTML=`<div style="position:absolute;inset:0;background:repeating-linear-gradient(180deg,#ffffff00 0 26px,#ffffff38 26px 30px,#ffffff00 30px 64px);animation:voaL .35s linear infinite;opacity:.0;transition:opacity .4s" data-l></div><div style="position:absolute;left:-6%;right:-6%;top:34%;height:30%;background:linear-gradient(90deg,#163c7c,#2f6fe0 55%,#30cfd0);border-top:6px solid #ffcd19;border-bottom:6px solid #ffcd19;box-shadow:0 14px 40px #0b1a3a80;animation:voaF 1.9s cubic-bezier(.22,1,.36,1) both"></div><img src="${des(id,m&&m.s?1:0)}" alt="" style="position:absolute;right:8%;top:22%;height:54%;filter:drop-shadow(0 12px 14px #0b1a3a99);animation:voaI 1.9s cubic-bezier(.22,1,.36,1) both"><div style="position:absolute;left:9%;top:41%;font:italic 800 clamp(26px,6.4vw,64px)/1 Kanit,system-ui,sans-serif;color:#fff;text-shadow:0 4px 0 #0b1a3a;animation:voaI 1.9s cubic-bezier(.22,1,.36,1) both;animation-direction:normal">${txt}<div style="font:600 clamp(13px,2.6vw,24px)/1.3 Kanit,system-ui,sans-serif;color:#ffcd19;margin-top:8px">Fly</div></div>`;document.body.append(o);return o};
 const V0=MUNDO.viaja;MUNDO.viaja=async k=>{const M=MUNDO,p=M.VP[k];if(!(J.it.pena&&!MAPA.dentro)||CUT.salta)return V0(k);const jg=M.jg;let fx=null;
  await CENA(async()=>{if(M.mt)await M.monta(0);await M.monta('v');const t=M.mt;if(!t||!t.a)return;const mm=J.eq.find(q=>q.hp>0&&MONTA[q.n]=='v'),nome=mm?NB(mm):B[t.id][0];t.a.asa=t.a.asa||.8;t.a.voa=1;
   M.cam(jg.x,jg.z+.4,.8,.5,.5);fx=faixa(mm,t.id,nome);som.cria(t.id);await esp(1150);som.fx('Flying');fx.querySelector('[data-l]').style.opacity=1;
   for(let i=0;i<26;i++){const a=i/26*6.28;part(jg.x+Math.cos(a)*.5,.12,jg.z+Math.sin(a)*.5,{vx:Math.cos(a)*3.4,vz:Math.sin(a)*3.4,vy:.9,f:3,s:.3,s1:1.1,c:'#fff8e6',v:.7,a:.75})}
   const x0=jg.o.position.x,z0=jg.o.position.z;await anima(1.7,q=>{const e=q*q*q,y=e*16+Math.sin(Math.min(1,q*3)*1.57)*.5;if(t.a){t.a.dy=y;t.alt_=y}jg.dy=t.h+y;const dz=-e*7;jg.o.position.z=z0+dz;if(t.a)t.a.o.position.z=z0+dz-t.z0;t.voo=y;if(q>.25&&Math.random()<.6)part(x0+(Math.random()-.5)*.7,y*.8,z0+dz,{vy:-2.5,f:0,s:.3,s1:.8,c:'#ffffff',v:.5,a:.6})});
   await cortina(1,.3,'#eaf6ff');await M.monta(0)});
  fx?.remove();await M.vai(k,p[0],p[1],0);if(CUT.on)return;
  await CENA(async()=>{await M.monta('v');const t=M.mt;if(!t||!t.a)return;t.a.asa=t.a.asa||.8;t.a.voa=1;M.cam(jg.x,jg.z+.4,.7,.4,0);await anima(1.25,q=>{const e=1-(1-q)*(1-q),y=(1-e)*13;if(t.a){t.a.dy=y;t.alt_=y}jg.dy=t.h+y;t.voo=y});
   for(let i=0;i<22;i++){const a=i/22*6.28;part(jg.x+Math.cos(a)*.4,.1,jg.z+Math.sin(a)*.4,{vx:Math.cos(a)*2.8,vz:Math.sin(a)*2.8,vy:.7,f:3,s:.28,s1:1,c:'#f4ecd8',v:.6,a:.7})}som.fx('Water');await esp(260);await M.monta(0)})}}

/* ===== MASCARADOS: gente que anda com a máscara do Lazitty ou a cabeça do Cabeçouro posta ===== */
maisG('trasmonte',()=>[pes('msk1',931,'Masked Girl',-16,-2,.6,['In Trasmonte you wear a mask to chase the winter off. I picked Lazitty. Winter is scared of things that stare.','I can\'t see much through the eye holes. I\'ve walked into the fountain twice today. Worth it.']),
 pes('msk2',934,'Cabeçouro Head',-13,6,-.5,['MOOO. Sorry. It echoes in here.','I carved this head myself. The horns took a week each. A real Cabeçouro walked past, looked at me, and kept its own mask on. I\'m choosing to take that as respect.'])]);
maisG('barcela',()=>[pes('msk3',932,'Masked Boy',-16,0,.4,['The potters make these Lazitty masks out of clay. This one is the fourth. The first three met the floor.','Everyone asks what\'s under the mask. Another mask. I\'m joking. It\'s my face. It\'s shy.'])]);
maisG('r5',()=>[pes('msk4',933,'Cabeçouro Head',2,-1.6,.3,['Shh. I\'m waiting for a Cabeçouro. They only come near if they think you\'re one of them.','A tip, since you stopped: the first hit on a Cabeçouro only breaks the mask. Its Disguise takes the blow. The second hit is the one that counts. I learned that by losing.'])]);

/* mascarados de Trasmonte que desafiam quem passa, na Chestnut Road e no Snow Pass */
maisG('r4',()=>[{k:'mskT0',id:931,n:"Masked Girl Benedita",x:24,z:-32.6,ry:0,f:()=>fala("Masked Girl Benedita","The mask is quiet now. It does that when it loses."),tr:tr('mskT_0',"Stop there. The mask says you have to battle me. I don't make the rules. The mask does.",[[28, 21], [26, 21]],"The mask says well done. I say ow.",{ve:4.6})},
 {k:'mskT1',id:934,n:"Cabeçouro Head Zacarias",x:18.5,z:-16.6,ry:0,f:()=>fala("Cabeçouro Head Zacarias","Trasmonte is east. I knew that. The head didn't."),tr:tr('mskT_1',"I've worn this head since breakfast. I'm either a Cabeçouro or very lost. Battle me and we'll find out.",[[190, 22], [1, 21]],"Lost. Definitely lost. Which way is Trasmonte?",{ve:4.6})}]);
maisG('r4b',()=>[{k:'mskT2',id:932,n:"Masked Boy Tomé",x:-23.5,z:-47.7,ry:0,f:()=>fala("Masked Boy Tomé","My grandfather carved this mask. He lost in it too."),tr:tr('mskT_2',"You can't see my face, so you can't tell if I'm scared. I'm not. Probably.",[[28, 21], [81, 22], [25, 21]],"You still can't tell. Good.",{ve:4.6})},
 {k:'mskT3',id:933,n:"Cabeçouro Head Quitéria",x:-2,z:-83.7,ry:0,f:()=>fala("Cabeçouro Head Quitéria","During the festival, nobody knows who's who. That's the whole point."),tr:tr('mskT_3',"The festival starts with a chase. I'm practising. You're what I'm chasing.",[[190, 23], [26, 22]],"I'll chase something slower next time.",{ve:4.6})}]);
maisG('r4c',()=>[{k:'mskT4',id:931,n:"Masked Girl Leonor",x:-1.5,z:-46.7,ry:0,f:()=>fala("Masked Girl Leonor","Soup is the hard part. Don't ask."),tr:tr('mskT_4',"Three days of festival, and I haven't taken this off once. I eat through the mouth hole. Battle?",[[28, 22], [2, 22]],"Fine. But I'm keeping the mask on.",{ve:4.6})},
 {k:'mskT5',id:934,n:"Cabeçouro Head Abel",x:20,z:-50.7,ry:0,f:()=>fala("Cabeçouro Head Abel","Two Cabeçouro, and you got through both Disguises. Fair enough."),tr:tr('mskT_5',"Horns down, head first. That's how a Cabeçouro says hello.",[[190, 23], [190, 23]],"And that's how one says goodbye. Lying down.",{ve:4.6})}]);
maisG('r5',()=>[{k:'mskT6',id:932,n:"Masked Boy Simão",x:29.5,z:-33.1,ry:0,f:()=>fala("Masked Boy Simão","Warm face, cold feet. That's Snow Pass."),tr:tr('mskT_6',"The mask keeps my face warm. The rest of me is furious about it.",[[28, 25], [184, 25]],"Now my face is the only part of me that isn't embarrassed.",{ve:4.6})},
 {k:'mskT7',id:933,n:"Cabeçouro Head Ilda",x:18.5,z:-22.6,ry:0,f:()=>fala("Cabeçouro Head Ilda","Ninety days of snow. We keep walking anyway."),tr:tr('mskT_7',"We walk the pass in masks to scare the winter off. It hasn't worked yet. Maybe you scare easier.",[[190, 25], [36, 24], [81, 25]],"You don't scare at all. Winter and you would get along.",{ve:4.6})}]);
maisG('r5b',()=>[{k:'mskT8',id:931,n:"Masked Girl Custódia",x:-5.5,z:-79.2,ry:0,f:()=>fala("Masked Girl Custódia","I come here to practise my scary voice. It isn't going well."),tr:tr('mskT_8',"In a cave, a mask echoes. Listen. BATTLE. See?",[[28, 26], [36, 26]],"Ow. Ow. Ow. That's the echo.",{ve:4.6})},
 {k:'mskT9',id:934,n:"Cabeçouro Head Raimundo",x:-6.5,z:-43.7,ry:0,f:()=>fala("Cabeçouro Head Raimundo","Careful on the ice. The horns don't help with balance."),tr:tr('mskT_9',"The ice in here shows your reflection. Mine has horns. I like mine better.",[[190, 26], [184, 26]],"The reflection lost too. I checked.",{ve:4.6})}]);
maisG('r5c',()=>[{k:'mskT10',id:932,n:"Masked Boy Vicente",x:32.5,z:-31.2,ry:0,f:()=>fala("Masked Boy Vicente","The wind tried to take my mask twice. I held on. Priorities."),tr:tr('mskT_10',"Nobody comes up the Gorge without paying the mask. The price is one battle.",[[28, 27], [26, 27], [184, 26]],"Paid in full. Go on up.",{ve:4.6})},
 {k:'mskT11',id:933,n:"Cabeçouro Head Felismina",x:-6.5,z:-84.7,ry:0,f:()=>fala("Cabeçouro Head Felismina","Soup's at the top. Tell them Felismina sent you. It won't help, but tell them."),tr:tr('mskT_11',"Last mask before Mount Stella. I'm the tough one. They put the tough one last.",[[190, 28], [113, 27], [190, 28]],"They should have put someone tougher last.",{ve:4.6})}]);

/* ===== MARCOS DAS CIDADES: a praça amarela com arcadas e o arco em Tagira, a torre no rio, e a torre dos clérigos em Ribera ===== */
function arcada(m,x,z,w,d,h,ry=0,col=1){const g=new T.Group;g.position.set(x,0,z);g.rotation.y=ry;m.g.add(g);const AM=cor('#f3c63a',{roughness:.9}),BR=cor('#fbf6ea',{roughness:.9}),ES=cor('#3a2f2a'),TL=cor('#b5532f',{roughness:.9}),VD=std({color:'#9fc4d8',roughness:.2});
 cx(w,h,d,AM,0,h/2,0,g);cx(w+.16,.26,d+.16,BR,0,.13,0,g);cx(w+.24,.2,d+.24,BR,0,h+.1,0,g);cx(w+.1,.12,d+.1,BR,0,h*.56,0,g);cx(w-.3,.55,d-.3,TL,0,h+.47,0,g);cx(w-1.4,.3,d-1.4,TL,0,h+.9,0,g);
 const n=Math.max(2,Math.floor(w/1.35)),p=w/n,f=d/2;for(let i=0;i<n;i++){const ax=-w/2+p*(i+.5);cx(.92,1.55,.05,BR,ax,.78,f+.02,g);const a1=mesh(new T.CircleGeometry(.46,14,0,PI),BR,ax,1.55,f+.045,g);cx(.7,1.5,.05,ES,ax,.75,f+.05,g);const a2=mesh(new T.CircleGeometry(.35,14,0,PI),ES,ax,1.5,f+.076,g);a1.castShadow=a2.castShadow=false;
  cx(.56,.8,.05,BR,ax,h*.78,f+.02,g);cx(.42,.64,.05,VD,ax,h*.78,f+.05,g)}
 for(let i=0;i<=n;i++)cx(.16,h*.56,.1,BR,-w/2+p*i,h*.28,f+.03,g);
 if(col){const c=Math.abs(Math.cos(ry)),s_=Math.abs(Math.sin(ry)),ww=w*c+d*s_,dd=w*s_+d*c;m.bloco(x-ww/2-.15,z-dd/2-.15,x+ww/2+.15,z+dd/2+.15,5)}return g}
function arcoT(m,x,z){const g=m.g,ST=cor('#efe8d8',{roughness:.9}),ST2=cor('#d9cfb8',{roughness:.9}),ES=cor('#3a2f2a');for(const s of[-1,1]){cx(1.6,5.6,1.5,ST,x+s*3.85,2.8,z,g);cx(1.9,.4,1.8,ST2,x+s*3.85,.2,z,g);cx(.5,4.6,.5,ST2,x+s*3.0,2.3,z+.6,g);m.bloco(x+s*3.85-.9+(s<0?0:-.05),z-.85,x+s*3.85+.9,z+.85,6)}
 const t=mesh(new T.TorusGeometry(3.05,.42,8,18,PI),ST2,x,3.9,z,g);cx(9.3,1.5,1.5,ST,x,6.35,z,g);cx(9.7,.3,1.8,ST2,x,7.2,z,g);cx(4.2,1.7,1.3,ST,x,8.2,z,g);cx(4.6,.3,1.5,ST2,x,9.15,z,g);
 const k=mesh(new T.CylinderGeometry(.55,.55,.1,20),cor('#fbf6ea'),x,8.2,z+.68,g);k.rotation.x=PI/2;cx(.05,.42,.04,ES,x,8.36,z+.75,g);cx(.3,.05,.04,ES,x+.13,8.2,z+.75,g);
 for(const s of[-1,0,1]){mesh(new T.ConeGeometry(.3,1,8),ST2,x+s*1.5,9.8,z,g);mesh(new T.SphereGeometry(.2,10,8),ST2,x+s*1.5,10.4,z,g)}for(const s of[-1,1])mesh(new T.SphereGeometry(.38,10,8),ST2,x+s*4.2,7.7,z,g)}
function torreRio(m,x,z){const g=m.g,C=cor('#ece3cf',{roughness:.9}),C2=cor('#d6ccb4',{roughness:.9}),ES=cor('#3a2f2a');
 const b=mesh(new T.CylinderGeometry(2.5,2.7,2.6,6),C,x,.4,z+1.2,g);b.rotation.y=PI/6;mesh(new T.CylinderGeometry(2.7,2.7,.25,6),C2,x,1.8,z+1.2,g).rotation.y=PI/6;for(let i=0;i<6;i++){const a=i*PI/3+PI/6;cx(.5,.5,.3,C2,x+Math.sin(a)*2.45,2.15,z+1.2+Math.cos(a)*2.45,g).rotation.y=a;const q=mesh(new T.CylinderGeometry(.34,.3,.9,8),C,x+Math.sin(a+PI/6)*2.7,2.0,z+1.2+Math.cos(a+PI/6)*2.7,g);mesh(new T.SphereGeometry(.36,10,8,0,6.3,0,1.57),C2,x+Math.sin(a+PI/6)*2.7,2.45,z+1.2+Math.cos(a+PI/6)*2.7,g)}
 cx(2.6,6.4,2.6,C,x,3.2,z-.9,g);cx(3,.28,3,C2,x,3.4,z-.9,g);cx(3.1,.3,3.1,C2,x,6.4,z-.9,g);for(const s of[-1,0,1])cx(.5,.42,.2,C2,x+s*1.05,6.75,z+.45,g);
 cx(2.9,.16,.7,C2,x,4.5,z+.6,g);for(let i=0;i<5;i++)cx(.1,.5,.1,C2,x-1.3+i*.65,4.8,z+.9,g);cx(2.9,.1,.1,C2,x,5.05,z+.9,g);for(const s of[-1,0,1]){cx(.42,.8,.05,ES,x+s*.75,5.0,z+.42,g);const a=mesh(new T.CircleGeometry(.21,10,0,PI),ES,x+s*.75,5.4,z+.445,g);a.castShadow=false}
 cx(1.8,1.7,1.8,C,x,7.4,z-.9,g);cx(2.1,.22,2.1,C2,x,8.3,z-.9,g);for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){mesh(new T.CylinderGeometry(.3,.3,1,8),C,x+sx*1.45,6.9,z-.9+sz*1.45,g);mesh(new T.SphereGeometry(.34,10,8,0,6.3,0,1.57),C2,x+sx*1.45,7.4,z-.9+sz*1.45,g);mesh(new T.CylinderGeometry(.22,.22,.6,8),C,x+sx*.9,8.6,z-.9+sz*.9,g);mesh(new T.SphereGeometry(.25,10,8,0,6.3,0,1.57),C2,x+sx*.9,8.9,z-.9+sz*.9,g)}
 cx(.42,.9,.05,ES,x,7.3,z+.02,g);cx(.06,1.4,.06,cor('#6a4a30'),x,9.1,z-.9,g);cx(.7,.42,.02,cor('#c8202a',{side:T.DoubleSide}),x+.38,9.55,z-.9,g);m.bloco(x-2.9,z-2.4,x+2.9,z+3.9,6)}
function torreClerigos(m,x,z){const g=m.g,GR=std({map:(()=>{const t=tx('lj',lajeT).clone();t.repeat.set(2,5);t.needsUpdate=true;return t})(),color:'#a59c8e'}),CL=cor('#e2d9c6',{roughness:.9}),ES=cor('#2e2622'),DO=cor('#d8b04a',{metalness:.5,roughness:.4});
 if(Patrimonio.ativo)return Patrimonio.torre(m,x,z,GR);
 const an=(w,h,y)=>{cx(w,h,w,GR,x,y+h/2,z,g);for(const sx of[-1,1])for(const sz of[-1,1])cx(.3,h,.3,CL,x+sx*(w/2-.1),y+h/2,z+sz*(w/2-.1),g)};const corn=(w,y)=>{cx(w+.5,.22,w+.5,CL,x,y,z,g);cx(w+.25,.16,w+.25,CL,x,y+.19,z,g)};
 an(3.1,4.2,0);corn(3.1,4.3);cx(1,1.9,.06,ES,x,.95,z+1.56,g);mesh(new T.CircleGeometry(.5,14,0,PI),ES,x,1.9,z+1.585,g).castShadow=false;cx(.7,1.1,.06,ES,x,3.2,z+1.56,g);
 an(2.7,3.8,4.6);corn(2.7,8.5);for(const[dx,dz,ry]of[[0,1.36,0],[1.36,0,PI/2],[-1.36,0,-PI/2]]){const k=mesh(new T.CylinderGeometry(.62,.62,.08,22),CL,x+dx,7.1,z+dz,g);k.rotation.set(PI/2,0,ry?PI/2:0);if(!ry){cx(.05,.44,.04,ES,x,7.28,z+dz+.07,g);cx(.3,.05,.04,ES,x+.13,7.1,z+dz+.07,g)}}cx(.6,1,.06,ES,x,5.6,z+1.36,g);
 an(2.3,3.2,8.8);corn(2.3,12.1);for(const[dx,dz]of[[0,1.16],[1.16,0],[-1.16,0],[0,-1.16]]){cx(dx?.06:.7,1.7,dx?.7:.06,ES,x+dx,10.2,z+dz,g)}mesh(new T.SphereGeometry(.3,12,10),DO,x,10.2,z,g);
 an(1.7,1.6,12.4);corn(1.7,14.05);for(const sx of[-1,1])for(const sz of[-1,1]){mesh(new T.ConeGeometry(.2,.9,8),CL,x+sx*1.05,12.9,z+sz*1.05,g)}
 mesh(new T.SphereGeometry(.95,16,12,0,6.3,0,1.57),CL,x,14.2,z,g);mesh(new T.CylinderGeometry(.3,.4,.7,10),CL,x,15.3,z,g);mesh(new T.SphereGeometry(.26,12,10),DO,x,15.85,z,g);cx(.07,.9,.07,DO,x,16.5,z,g);cx(.46,.07,.07,DO,x,16.6,z,g);m.bloco(x-1.75,z-1.75,x+1.75,z+1.75,8)}

/* ===== ALTURAS A SÉRIO: mapas com patamares, escadas e pontes. O jogador fica à cota zero e é o mapa que desce ou sobe com ele, para a câmara e os efeitos não mudarem ===== */
{const U0=Ator.prototype.up;Ator.prototype.up=function(dt){const r=U0.call(this,dt);const o=this.o;if(typeof MAPA!='undefined'&&MAPA&&MAPA.altA&&!BAT){o.position.y=MAPA.altA(o.position.x,o.position.z)-(o.parent===MAPA.c?0:(MAPA._ya||0));this._alt=1}else if(this._alt&&!BAT){o.position.y=0;this._alt=0}return r}}
function serra(m,O={}){const g=m.g,PC=[],NV=std({map:CHAO(O.chao||'neve'),roughness:.95}),RO=std({map:tx('rochaS',basT([18,22,33],'#33241d',0)),roughness:1}),RO2=cor(O.rocha||'#6a4c3e',{roughness:1,flatShading:true}),DG=cor('#b9bec8',{roughness:.9}),MD=cor('#8a5f3a'),MD2=cor('#6a4628');let sd=m.id.length*131+7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const A={
  plat(x0,z0,x1,z1,h){m.area(x0,z0,x1,z1);PC.push({t:'p',x0,z0,x1,z1,h});if(h>.05){const b=cx(x1-x0,h+1.2,z1-z0,RO,(x0+x1)/2,(h-1.2)/2-.03,(z0+z1)/2,g);cx(x1-x0+.7,h*.45+1,z1-z0+.7,RO2,(x0+x1)/2,(h*.45-1)/2,(z0+z1)/2,g)}chaoW(g,x0-.18,z0-.18,x1+.18,z1+.18,NV,h+.012,4.4);
   /* borda menos direita: montes de neve em cima e pedras soltas ao pé da falésia */
   const per=2*(x1-x0+z1-z0);for(let i=0;i<per/2.2;i++){let t=R()*per,x,z;if(t<x1-x0){x=x0+t;z=z0}else if((t-=x1-x0)<z1-z0){x=x1;z=z0+t}else if((t-=z1-z0)<x1-x0){x=x1-t;z=z1}else{x=x0;z=z1-(t-(x1-x0))}
    const e=mesh(new T.SphereGeometry(.5+R()*.5,9,7),cor('#f4f8fc',{roughness:1}),x+(R()-.5)*.3,h-.05,z+(R()-.5)*.3,g);e.scale.y=.38;e.castShadow=false;if(h>.5&&R()<.7)mesh(new T.IcosahedronGeometry(.55+R()*.7,0),RO2,x+(x==x0?-1:x==x1?1:0)*(.5+R()*.5),R()*h*.5,z+(z==z0?-1:z==z1?1:0)*(.5+R()*.5),g)}return A},
  esc(x0,z0,x1,z1,eixo,ha,hb){m.area(x0,z0,x1,z1);PC.unshift({t:'e',x0,z0,x1,z1,eixo,ha,hb});const L=(eixo=='z'?z1-z0:x1-x0)-.8,n=Math.max(2,Math.round(Math.abs(hb-ha)/.3));for(let i=0;i<n;i++){const k=(i+.5)/n,hh=ha+(hb-ha)*((i+1)/n),c=(eixo=='z'?z0:x0)+.4+L*k,lo=Math.min(ha,hb);
    eixo=='z'?cx(x1-x0,hh-lo+.6,L/n+.02,DG,(x0+x1)/2,lo-.6+(hh-lo+.6)/2,c,g):cx(L/n+.02,hh-lo+.6,z1-z0,DG,c,lo-.6+(hh-lo+.6)/2,(z0+z1)/2,g)}
   for(const s of[0,1])eixo=='z'?cx(.3,Math.abs(hb-ha)+1.4,z1-z0,RO2,s?x1+.1:x0-.1,(ha+hb)/2-.3,(z0+z1)/2,g):cx(x1-x0,Math.abs(hb-ha)+1.4,.3,RO2,(x0+x1)/2,(ha+hb)/2-.3,s?z1+.1:z0-.1,g);return A},
  pon(x0,z0,x1,z1,h){m.area(x0,z0,x1,z1);PC.unshift({t:'p',x0,z0,x1,z1,h});const w=x1-x0,d=z1-z0,ver=d>w;cx(w,.16,d,MD,(x0+x1)/2,h-.07,(z0+z1)/2,g);const n=Math.round((ver?d:w)/.6);for(let i=1;i<n;i++)ver?cx(w,.03,.06,MD2,(x0+x1)/2,h+.02,z0+i*d/n,g):cx(.06,.03,d,MD2,x0+i*w/n,h+.02,(z0+z1)/2,g);
   for(const s of[0,1]){ver?cx(.1,.1,d,MD2,s?x1:x0,h+.8,(z0+z1)/2,g):cx(w,.1,.1,MD2,(x0+x1)/2,h+.8,s?z1:z0,g);const q=Math.max(2,Math.round((ver?d:w)/2.4));for(let i=0;i<=q;i++){const k=i/q;ver?cx(.16,h+1.4,.16,MD2,s?x1:x0,(h+.9)/2-.25,z0+k*d,g):cx(.16,h+1.4,.16,MD2,x0+k*w,(h+.9)/2-.25,s?z1:z0,g)}}return A},
  alt(x,z){for(const p of PC){if(x<p.x0||x>p.x1||z<p.z0||z>p.z1)continue;if(p.t=='p')return p.h;const a=p.eixo=='z'?p.z0:p.x0,b=p.eixo=='z'?p.z1:p.x1,v=p.eixo=='z'?z:x,k=Math.max(0,Math.min(1,(v-a-.4)/(b-a-.8)));return p.ha+(p.hb-p.ha)*k}let d=1e9,h=0;for(const p of PC){const q=Math.hypot(Math.max(p.x0-x,0,x-p.x1),Math.max(p.z0-z,0,z-p.z1));if(q<d){d=q;h=p.t=='p'?p.h:Math.max(p.ha,p.hb)}}return d<1.2?h:0},
  /* tudo o que foi posto no mapa desde n0 sobe para a cota h (placas, postes, pedras) */
  n(){return g.children.length},sobe(n0,h){for(let i=n0;i<g.children.length;i++)g.children[i].position.y+=h},
  erva(x0,z0,x1,z1,tab,n=4){m.alta(x0,z0,x1,z1,tab,n);m.erva.at(-1).semErva=1;const h=A.alt((x0+x1)/2,(z0+z1)/2),P=[];for(let i=0;i<(x1-x0)*(z1-z0)*16;i++)P.push([x0+R()*(x1-x0),h,z0+R()*(z1-z0)]);tufos(g,P,.48,'#8fa8b8','#e8f2f8',.06)},
  arv(L){for(const[x,z,s=1,k='n']of L){(m.arv[k]??=[]).push([x,z,s,0,A.alt(x,z)]);m.roda(x,z,.4*s,3)}},
  gelo(x0,z0,x1,z1){const h=A.alt((x0+x1)/2,(z0+z1)/2);chaoW(g,x0,z0,x1,z1,std({color:'#bfe2f4',roughness:.15,metalness:.1}),h+.03,3);chaoW(g,x0-.3,z0-.3,x1+.3,z1+.3,cor('#e9f4fb'),h+.022,3)},
  poste(x,z){const h=A.alt(x,z);cx(.08,1.3,.08,cor('#c8372c'),x,h+.65,z,g);cx(.1,.2,.1,cor('#fff'),x,h+1.1,z,g)},
  fim(){m.altA=A.alt;m.semFecho=1;m.semRelevo=1;m._ya=0;m.sinc.push(dt=>{const j=MUNDO.jg;if(!j||MAPA!==m)return;const a=A.alt(j.x,j.z);m._ya+=(a-m._ya)*Math.min(1,dt*14);if(Math.abs(a-m._ya)<.002)m._ya=a;if(m.c)m.c.position.y=-m._ya;for(const ch of (m.c?.children||[]))if(ch.userData&&ch.userData.e&&!ch.userData._al){ch.position.y=A.alt(ch.position.x,ch.position.z);ch.userData._al=1}})}};return A}
/* ---- Trilho do Cume, por baixo: os degraus ---- */
MAPAS.cumeA=()=>{const m=new Mapa('cumeA',{nome:'Summit Trail',sub:'The Lower Steps',mus:'serra',cx:0,cz:-8,luz:'neve',base:'monte'});m.fundo('neve');m.ce=['#8fa8b8','#e8f2f8'];const S=serra(m);
 S.plat(-6,18,6,32,0).esc(-2,12.6,2,18.4,'z',1.8,0).plat(-14,4,10,13,1.8).esc(5.6,-1.4,9.6,4.4,'z',3.6,1.8).plat(2,-13,22,-1,3.6).pon(-10.4,-9,2.4,-6,3.6).plat(-24,-14,-10,-2,3.6)
  .esc(-19,-19.4,-15,-13.6,'z',5.4,3.6).plat(-24,-31,-4,-19,5.4).pon(-4.4,-27,8.4,-24,5.4).plat(8,-33,22,-20,5.4).esc(13,-38.4,17,-32.6,'z',7.2,5.4).plat(4,-49,22,-38,7.2)
  .esc(17.6,6,23.4,10,'x',1.8,0).plat(23,2,31,14,0);
 S.erva(-13.4,4.6,-4,12.4,'cume',4);S.erva(11,-12.4,21.4,-7,'cume',4);S.erva(-23.4,-13.4,-15,-8,'cume',4);S.erva(-23.4,-30.4,-12,-25,'cume',4);S.erva(15,-26,21.4,-20.6,'cume',3);S.erva(24,3,30.4,8,'cume',3);
 S.gelo(12,-5.6,19,-2.4);S.gelo(-12,-23.6,-6.4,-20);S.arv([[-4.4,29,1.1],[4.6,22,1.2],[-5,20,1,'j'],[8.6,5.4,1],[3.4,-11.6,1.1],[20.8,-2.2,1],[-11.4,-3.2,1,'j'],[-23,-3,1.1],[-22.6,-20.4,1.1],[-5.4,-30,1,'j'],[9.4,-21.4,1.1],[20.6,-32,1.1],[5.4,-39.4,1.2],[20.8,-47.6,1.1,'j'],[29.6,12.6,1.1]]);
 for(const[x,z]of[[1.7,26],[-2.6,15],[4.6,10.6],[10.4,1.4],[4.6,-4],[-11.6,-5],[-14.2,-16],[-6,-22.4],[9.6,-27.6],[12.2,-35],[11.6,-42]])S.poste(x,z);
 let n=S.n();m.placa(2.2,28,'Summit Trail, the Lower Steps. Count them on the way up. Nobody has ever agreed on the number.');S.sobe(n,0);n=S.n();m.placa(11,-44.6,'Up: the High Bridges. Hold the rope. The rope is doing its best.');S.sobe(n,7.2);
 m.item(29,12,'guia3',3);m.item(-22.6,-12.4,'canja',2);m.item(20.6,-12,'cafe',2,1);m.item(-22.6,-29.4,'caldo',2,1);m.item(20.4,-21.4,'rebucado',1,1);
 m.vai(-6,31.4,6,34,'monte',0,-18,0);m.vai(4,-51,22,-47.4,'cumeB',0,29,PI);m.mata(-46,-66,50,46,['n','n','j'],2.3,12,2.2);m.tempo('neve');m.sp=[0,29];m.montes(['#f6fafd','#e2ebf3','#cfdbe6'],-70);S.fim();return m.acaba()};
/* ---- Trilho do Cume, por cima: as pontes ---- */
MAPAS.cumeB=()=>{const m=new Mapa('cumeB',{nome:'Summit Trail',sub:'The High Bridges',mus:'serra',cx:-2,cz:-16,luz:'neve',base:'monte'});m.fundo('neve');m.ce=['#8fa8b8','#e8f2f8'];const S=serra(m);
 S.plat(-6,18,6,32,2.4).pon(-1.7,7.6,1.7,18.4,2.4).plat(-10,-3,10,8,2.4).esc(-15.4,.6,-9.6,4.6,'x',4.2,2.4).plat(-27,-8,-15,10,4.2).esc(-23,-13.4,-19,-7.6,'z',6,4.2).plat(-27,-27,-8,-13,6)
  .pon(-8.4,-21.6,6.4,-18.4,6).plat(6,-29,24,-12,6).esc(13,-34.4,17,-28.6,'z',7.8,6).plat(0,-47,22,-34,7.8).pon(-12.4,-42,.4,-39,7.8).plat(-27,-49,-12,-34,7.8).esc(-21.4,-54.4,-17.4,-48.6,'z',9.6,7.8).plat(-27,-64,-10,-54,9.6)
  .esc(9.6,1,15.4,5,'x',2.4,.6).plat(15,-5,27,9,.6);
 S.erva(-9.4,-2.4,-2,2,'cume',4);S.erva(-26.4,2,-17,9.4,'cume',4);S.erva(-26.4,-26.4,-16,-21,'cume',4);S.erva(14,-18,23.4,-12.6,'cume',4);S.erva(1,-46.4,9,-41,'cume',4);S.erva(-26.4,-41,-19,-34.6,'cume',3);S.erva(17,-4,26,2,'cume',4);
 S.gelo(3.6,2.4,8.6,6.6);S.gelo(9,-27,15,-23);S.gelo(-24.6,-47.6,-19,-44);S.arv([[-4.6,29.6,1.1],[4.6,21,1.2],[-8.4,6.4,1,'j'],[8.6,-1.4,1.1],[-25.6,-6.4,1.1],[-16.6,8.6,1,'j'],[-9.6,-14.4,1.1],[-25.4,-14.6,1],[22.6,-27.4,1.1],[7.4,-13.6,1,'j'],[20.6,-35.4,1.1],[1.4,-35.6,1],[-13.4,-47.6,1.1,'j'],[-25.6,-62.6,1.2],[-11.4,-55.4,1.1],[25.6,7.6,1.1]]);
 for(const[x,z]of[[2.2,26],[2.4,13],[-2.4,6],[-12.4,-.6],[-16.6,-6],[-17.4,-11],[-9.6,-17.2],[7.6,-22.6],[11.6,-31],[2.6,-37.4],[-13.6,-43.4],[-16,-51.4],[-13.6,-57]])S.poste(x,z);
 let n=S.n();m.placa(2.4,28.4,'Summit Trail, the High Bridges. One at a time on the planks. The wind counts as one.');S.sobe(n,2.4);n=S.n();m.placa(-13.4,-58.6,'Up: the summit, the cabin, and the old stones. Mind the last step. There is always a last step.');S.sobe(n,9.6);
 {const n0=S.n();menir(m,-25.4,-61.4,2.6,'#9aa3ae');menir(m,-11.6,-61.6,2.2,'#8f98a4');S.sobe(n0,9.6)}
 m.item(25.6,-3.4,'guia3',3);m.item(-25.6,8.4,'canja',2);m.item(22.6,-13.4,'cafe',2,1);m.item(21,-46,'caldo',2,1);m.item(-25.4,-35.4,'filigrana',1,1);
 m.vai(-6,31.4,6,34,'cumeA',13,-40.4,0);m.vai(-27,-66,-10,-62.4,'cume',0,29,PI);m.mata(-48,-80,46,46,['n','n','j'],2.3,12,2.2);m.tempo('neve');m.sp=[0,29];m.montes(['#f6fafd','#e2ebf3','#cfdbe6'],-84);S.fim();return m.acaba()};
GENTE.cumeA=()=>[{k:'cuA0',id:912,n:'Step Counter Idalina',x:-9,z:9.4,ry:PI/2,f:()=>fala('Step Counter Idalina','Four hundred and twelve. Or thirteen. I lost it when you said hello.'),tr:tr('cumeA_0',"I count the steps every morning. Four hundred and... you made me lose count. That's a battle, that is.",[[126,27],[184,27],[81,28]],'Four hundred and twelve. I remember now. Thanks, I think.',{ve:4.4})},
 {k:'cuA1',id:915,n:'Bridge Tester Raul',x:-12.6,z:-7.4,ry:PI/2,f:()=>fala('Bridge Tester Raul','Every plank holds. I jumped on each one. Twice on the loud one.'),tr:tr('cumeA_1',"I test the bridges by standing on them. So far, so good. Now I test trainers the same way.",[[170,27],[127,28],[63,28]],'You hold. Better than plank nine.',{ve:4.4})},
 {k:'cuA2',id:914,n:'Snow Shoveller Custódio',x:14.6,z:-22.6,ry:PI,f:()=>fala('Snow Shoveller Custódio','I clear the steps. The mountain puts it back. We have an understanding.'),tr:tr('cumeA_2',"Thirty years shovelling this trail and the snow is still winning. Let me win something today.",[[184,28],[36,28],[127,28],[81,29]],'The snow and now you. Fine.',{ve:4.4})}];
GENTE.cumeB=()=>[{k:'cuB0',id:911,n:'Rope Maker Belmiro',x:-6.4,z:4.6,ry:PI/2,f:()=>fala('Rope Maker Belmiro','The rails are my rope. If one feels thin, it is thin. Tell me on the way down.'),tr:tr('cumeB_0',"Every bridge up here hangs from my rope. I'd like to see what you hang from.",[[63,28],[170,28],[126,29]],'Good knots. Yours, I mean.',{ve:4.4})},
 {k:'cuB1',id:913,n:'Wind Listener Amélia',x:-11.4,z:-18.6,ry:PI/2,f:()=>fala('Wind Listener Amélia','West wind today. It carries bells from the valley. And complaints.'),tr:tr('cumeB_1',"You can hear the whole valley from this ledge. Right now it says somebody is about to lose.",[[127,28],[184,29],[36,29],[81,29]],'The valley was wrong. It often is.',{ve:4.4})},
 {k:'cuB2',id:916,n:'Summit Runner Leandro',x:9.4,z:-38.6,ry:-PI/2,f:()=>fala('Summit Runner Leandro','Bottom to top in fifty minutes. Top to bottom in twelve, once. Not on purpose.'),tr:tr('cumeB_2',"I run this trail before breakfast. You're between me and my best time. Quick battle, then.",[[170,29],[126,29],[63,29],[184,30]],'Slowest lap of my life. Worth it.',{ve:4.4})}];
/* a ligação: depois da cabana (e sem nevão) sobe-se e desce-se pelos dois troços novos; durante a história o caminho antigo fica como estava */
{const novo=()=>{try{return !!(f_().cab&&!f_().nevao)}catch(e){return false}},M1=MAPAS.monte,M2=MAPAS.cume,din=(p,o)=>{for(const k in o)Object.defineProperty(p,k,{get:()=>novo()?o[k][1]:o[k][0],enumerable:true,configurable:true})};
 MAPAS.monte=()=>{const m=M1();const p=m.portas.find(q=>q.m=='cume');if(p){p.m0='cume';din(p,{m:['cume','cumeA']})}return m};
 MAPAS.cume=()=>{const m=M2();const p=m.portas.find(q=>q.m=='monte');if(p){p.m0='monte';din(p,{m:['monte','cumeB'],sx:[p.sx,-18.6],sz:[p.sz,-58]})}return m}}

/* casas onde se entra, nas vilas e aldeias novas: a casa em (x,z) passa a ter porta para um interior com uma pessoa lá dentro */
const ENTC={},abreCasas=(m,id)=>{const E=ENTC[id];if(!E)return;const c0=m.casa.bind(m);m.casa=(x,z,o={})=>c0(x,z,E[x+','+z]?{...o,vai:{m:E[x+','+z],sx:0,sz:2.4}}:o)};
function casaDe(terra,x,z,id,nome,mus,c,olha,gid,gn,gf,d=3.4){(ENTC[terra]??={})[x+','+z]=id;casinha2(id,nome,mus,[terra,x,z+d/2+1.3,0],c,olha);GENTE[id]=()=>[pes(id+'_p',gid,gn,.8,-.3,0,gf)];NPOS[id]=NPOS[terra]}
/* ===== TRÊS VILAS A MEIO DO CAMINHO: Vimara (rota 4), Aveira (rota 7) e Alcoba (rota 8). Cada uma tem uma missão; em jogo novo a saída só abre depois dela. Quem já tem o crachá seguinte passa livremente ===== */
const VILAS={};
const vAberta=c=>!!(f_()[c.flag]>=c.fim||J.ins>=c.ins||(typeof TESTE!='undefined'&&TESTE));
const vRefaz=async id=>{const j=MUNDO.jg;await MUNDO.esquece(id);await MUNDO.vai(id,j.x,j.z,j.ry,{rapido:1,semMus:1})};
/* marca de coisa a ver: um brilho a rodar por cima, que se apaga depois de vista */
const brilhoQ=(m,x,z,c,feito,y=1.05)=>{const es=mesh(new T.OctahedronGeometry(.16),new T.MeshBasicMaterial({color:c}),x,y,z,m.c);es.scale.set(.7,1.2,.25);es.userData.vivo=1;m.sinc.push(dt=>{const f=feito()||!!MUNDO.filme;/* nas cenas não aparece nem solta brilho */es.visible=!f;es.rotation.y+=dt*2.4;es.position.y=y+Math.sin(performance.now()/380+x)*.08;if(!f&&Math.random()<dt*5)part(x+(Math.random()-.5)*.5,.5,z+(Math.random()-.5)*.3,{vy:1.1,f:0,s:.3,s1:.7,c,a:.7,v:1.2})})};
function vila(c){VILAS[c.id]=c;const Z=TROCOS.find(t=>t.id==c.ult),ts=Z.para.slice(1);Z.para=[c.id,0,15.6,PI];Z.placaFim=c.placaAntes;
 const R=troco({id:c.rid,base:c.base,nome:c.rnome,sub:c.rsub,tab:c.tab,niv:Z.niv,o:c.o,placa:c.rplaca,placaFim:c.rplacaFim,pernas:2,itens:c.ritens,gente:c.rgente});R.de=[c.id,0,-15.6,0];R.para=[c.terra,...ts];
 const t0=MAPAS[c.terra];MAPAS[c.terra]=()=>{const m=t0();for(const p of m.portas){let pm;try{pm=p.m}catch(e){}if(pm==c.ult)Object.assign(p,{m:c.rid,sx:R._sai[0],sz:R._sai[1],ry:0})}return m};
 MAPAS[c.id]=()=>{const m=new Mapa(c.id,{nome:c.nome,mus:c.mus,luz:c.luz||'dia'});m.fundo(c.chao||'relva');m.area(-20,-11,20,12).area(-3,-18,3,-10).area(-3,11,3,18);
  m.cam(ret(-20,-.8,20,2),c.piso||'pedra').cam(ret(-1.4,-20,1.4,20),c.piso||'pedra').cam(cir(0,.6,c.praca||5),c.piso||'pedra');m.duro=(x,z)=>z>-1&&z<2.2||Math.abs(x)<1.6||Math.hypot(x,z-.6)<(c.praca||5)+.2;if(c.ce)m.ce=c.ce;
  cura_(m,...(c.cura||[-11.6,-6]));loja_(m,...(c.loja||[11.4,-6]));abreCasas(m,c.id);c.deco(m);
  m.vai(-3,17.2,3,21,c.ult,Z._sai[0],Z._sai[1],0);m.vai(-3,-21,3,-17.2,c.rid,0,-1.2,PI);
  m.mata(-36,-34,38,30,c.mata||[0,1],2.8);m.relva(...(c.relva||[3600]));m.sp=[0,14];if(c.montes)m.montes(c.montes,-38);return m.acaba()};
 GENTE[c.id]=()=>c.gente();
 BLOQ[c.id]=p=>{let pm;try{pm=p.m}catch(e){}return pm==c.rid&&!vAberta(c)?()=>c.bloq():null};
 SITIO[c.id]=c.nome;DITO[c.id]=c.dito;NPOS[c.id]=c.np;MUNDO.VP[c.id]=[0,12]}

/* ---------- VIMARA (Guimarães): o rei que anda de noite ---------- */
const VIM=[[0,.6,'The pedestal is empty, and the stone is still warm. A trail of granite crumbs leads away from it, north-east, toward the castle.'],[-7.6,4.4,'Two grooves in the paving, one stride apart. Whatever made them is very heavy and takes small, careful steps. Statues don\'t take steps.'],[12.4,-7.4,'The castle door is ajar. The bolt was drawn from the inside. On the step, somebody has swept the dust into one neat little pile.']];
const vimN=()=>VIM.filter((_,i)=>f_()['vim'+i]).length,VIMC={id:'vimara',flag:'vim',fim:3,ins:3};
vila({...VIMC,nome:'Vimara',ult:'r4c',terra:'trasmonte',rid:'r4d',base:'r4',rnome:'Granite Lane',rsub:'The Old Wall',tab:'r4',o:O_R4,mus:'barcela',luz:'tarde',chao:'serra',np:[868,188],loja:[12.4,8.6],
 dito:'A granite town under a castle. Everyone will tell you that Stella was born here. Everyone is very sure.',
 placaAntes:'Vimara. The gate shuts at dusk. So does everything else.',rplaca:'Granite Lane. North: Trasmonte. The wall on your left is older than the road.',rplacaFim:'Trasmonte. Knock before entering. Then knock louder.',
 ritens:[['canja',1],['guia3',1]],rgente:[{id:914,nome:'Wall Mender Olegário',antes:'One stone falls out every winter. I put it back every spring. Battle me while the mortar dries.',fim:'Solid. Unlike my wall.',depois:'Twenty springs, twenty stones. The wall and I are even.'}],
 relva:[3800,'#7a7a35','#cdb85a'],mata:['c','c','p',1],montes:['#8a7a55','#a08a5a','#7a8a70'],
 deco(m){const f=f_(),G='#a9a296';
  /* castelo a nordeste: muralha em escudo com quatro torres quadradas de ameias, torre de menagem alta ao centro, porta em arco e bandeiras. Entra-se pela porta */
  {const g=m.g,MP=std({map:tx('lj',lajeT),color:G}),MP2=std({map:tx('lj',lajeT),color:'#958e82'}),am=(x,y,z,w,d)=>{for(let i=0;i<Math.round(w/.8);i++)for(const sz of[-1,1])cx(.42,.5,.3,cor(G),x-w/2+.4+i*.8,y+.25,z+sz*(d/2-.15),g);for(let i=0;i<Math.round(d/.8);i++)for(const sx of[-1,1])cx(.3,.5,.42,cor(G),x+sx*(w/2-.15),y+.25,z-d/2+.4+i*.8,g)};
   cx(9.6,4,.9,MP,14.2,2,-9.45,g);cx(9.6,4,.9,MP,14.2,2,-13.4,g);cx(.9,4,4.4,MP,9.6,2,-11.4,g);cx(.9,4,4.4,MP,18.8,2,-11.4,g);for(let i=0;i<11;i++)if(Math.abs(i-5)>0)cx(.44,.5,.3,cor(G),9.9+i*.86,4.25,-9.1,g);
   for(const[x,z]of[[9.6,-9.4],[18.8,-9.4],[9.6,-13.4],[18.8,-13.4]]){cx(1.9,6,1.9,MP2,x,3,z,g);am(x,6,z,1.9,1.9)}
   cx(3.2,9.4,3,MP,14.2,4.7,-11.8,g);am(14.2,9.4,-11.8,3.2,3);cx(.9,1.4,.1,cor('#3a342e'),14.2,6.6,-10.28,g);cx(.5,.9,.1,cor('#3a342e'),13.3,4.4,-10.28,g);cx(.5,.9,.1,cor('#3a342e'),15.1,4.4,-10.28,g);
   /* porta em arco */
   cx(2.2,3.2,.3,MP2,14.2,1.6,-8.9,g);cx(1.4,2.2,.12,cor('#5a3d28'),14.2,1.1,-8.72,g);mesh(new T.CylinderGeometry(.7,.7,.12,14,1,false,0,PI),cor('#5a3d28'),14.2,2.2,-8.72,g).rotation.set(PI/2,0,PI/2);for(const sx of[-.35,.35])cx(.05,2.2,.14,cor('#2a2420'),14.2+sx,1.1,-8.7,g);
   for(const[x,c]of[[9.6,'#b8262e'],[18.8,'#2f7a44'],[14.2,'#b8262e']]){const y=x==14.2?9.9:6.5,z=x==14.2?-11.8:-9.4;cx(.08,2.4,.08,cor('#6a5a48'),x,y+1.2,z,g);const b=cx(1,.62,.04,cor(c),x+.55,y+2,z,g);b.userData.vivo=1;m.sinc.push(()=>{b.rotation.y=Math.sin(performance.now()/500+x)*.25})}
   m.bloco(8.8,-14.2,19.6,-9.2);m.vai(13.4,-9.2,15,-8.3,'casteloV',0,3,PI)}
  muralha(m,-20.4,-11.6,-4.2,-10.6,3.2,G);muralha(m,4.2,-11.6,8.6,-10.6,3.2,G);torre(m,-4.4,-11,1.1,4.4,G,0);torre(m,4.4,-11,1.1,4.4,G,0);m.bloco(-21,-12.2,-3.4,-10.2);m.bloco(3.4,-12.2,9,-10.2);
  /* pedestal no meio da praça */
  if((f.vim||0)<2){const PD=std({color:'#8f8b84',roughness:.95});pele(114).then(e=>{e.o.traverse(q=>{if(q.isMesh){q.material=PD;q.customDepthMaterial=undefined;q.castShadow=true}});e.o.position.set(6.4,0,-3.6);e.o.rotation.y=-.6;e.o.scale.multiplyScalar(1.7);(m.c||m.g).add(e.o);m._estatua=e.o}).catch(()=>{});m.roda(6.4,-3.6,.7,2);
   m.ativ.push({x:6.4,z:-2.5,f:()=>fala('',f_().vim?'A stone Henrilord, grey from crest to heel, with moss on one shoulder. It is standing in a flower bed. It does not blink while you are looking.':'The statue of the First King, a Henrilord in grey stone, standing in a flower bed. A sign around its neck reads: "Found here this morning. Please do not move. AGAIN."')})}
  m.sinc.push(()=>{const a=MUNDO.npc('vimS')?.a;if(a&&f_().vim>=3)a.o.position.y=1})
;  mesh(new T.CylinderGeometry(1.15,1.3,.7,8),cor('#8f887c'),0,.35,.6,m.g);mesh(new T.CylinderGeometry(.9,1,.3,8),cor('#a9a296'),0,.85,.6,m.g);m.roda(0,.6,1.35,1);
  [[-12.6,8.6,'#b8262e'],[-5.8,-7.4,'#b8262e'],[-17,-6.8,'#2f7a44'],[6.4,8.8,'#b8262e'],[-6.6,9,'#2f7a44']].forEach(([x,z,c])=>m.casa(x,z,{w:4,d:3.4,parede:'#c9c2b4',por:c,telh:'#8a4a34'}));
  mesh(new T.CylinderGeometry(1,1.1,.5,18),cor('#9a938a'),-8.4,.25,5.2,m.g);m.roda(-8.4,5.2,1.1,.6);
  m.arvs([[-18.6,-9,1.1,'c'],[18.6,10.6,1.1,'c'],[-18,10.4,1.1,'c'],[18.8,3.4,1,'c'],[-3.4,9.6,1,'t'],[3.6,-8.6,.9,'k'],[-17.6,4.6,1,'p']]);
  m.placa(2.6,10.6,'Vimara. "Stella was born here." The sign is older than the wall it hangs on.');m.placa(-2.4,3,'The First King. "He drew his blade once, to draw a border, and never needed it again."');m.placa(2.6,-9,'North gate: Granite Lane, to Trasmonte.');m.placa(11.6,-7,'The Castle. Come in. The bell at the top is rung at dawn. It used to come with a song.');
  m.item(18.6,-6.6,'guia3',3);m.item(-18.8,8,'canja',2);
  if(f.vim==1)VIM.forEach((q,i)=>{brilhoQ(m,q[0],q[1],'#ffd45a',()=>f_()['vim'+i],i?1.05:1.6);m.ativ.push({x:q[0],z:q[1]+(i?0:1.5),f:async()=>{await fala('',q[2]);if(!f_()['vim'+i]){f_()['vim'+i]=1;som.fx('item');aviso(`${vimN()} of 3 clues`,'sim');if(vimN()==3)await fala('','Crumbs, careful steps and a bolt drawn from the inside. Captain Mumadona will want to hear this.');grava()}}})});
  if(f.vim==2)brilhoQ(m,14.2,-7.6,'#ffd45a',()=>f_().vim>2,3.4)},
 gente(){const f=f_(),o=[pes('vimC',913,'Captain Mumadona',2.6,-6.6,-.4,()=>CENAS_.vimara(),{q:()=>(f_().vim||0)<3}),
   pes('vim1',914,'Stonecutter',-10,-2.4,.6,f.vim>=3?'I carved a little broom into the base of the pedestal. Seemed only right.':'I\'d know our king anywhere. A Henrilord in granite, a little moss on the left shoulder, and a look like he\'s waiting for someone to finish talking.'),
   pes('vim2',916,'Old Lady',9.8,4.4,-1.2,f.vim>=3?'I leave a saucer of gravel on the step now. It\'s gone by morning.':'Yesterday he was outside the bakery. The day before, in my vegetable patch. He never steps on the beans. A very polite statue.'),
   pes('vim3',911,'Boy',-4.6,6.4,1,f.vim>=3?'I said he blinked. I SAID. Nobody listens to me.':'I saw him blink. Nobody believes me. Statues can blink if they want to.'),
   pes('vim4',914,'Castle Guard',16.4,-7.2,-1.4,'Go on in. Mind the stairs. They were built for people in a hurry to stop being in a hurry.')];
  if(f.vim>=3)o.push({k:'vimS',id:114,n:'Henrilord',x:0,z:.6,ry:0,esc:1.7,f:()=>fala('','Henrilord stands on the pedestal with its blade pointed at the ground. One eye opens, looks you over, and closes again.')});
  else if(f.vim==2)o.push({k:'vimS',id:114,n:'Henrilord',x:6,z:2.4,ry:-.6,esc:1.7,f:()=>fala('','Henrilord is standing in the middle of the street, looking at every house in turn. It has no idea which way is home.')});
  return o},
 bloq:()=>fala('Captain Mumadona','The north gate stays shut. Somebody moves our king every night, and nobody leaves Vimara until I know who. Come and talk to me if you have eyes in your head.')});
CENAS_.vimara=async()=>{const f=f_(),n='Captain Mumadona';
 if(f.vim>=3)return fala(n,'Gate\'s open, Trainer. He was on his pedestal at sunrise. First time in a month.');
 if(!f.vim){await fala(n,'You. You\'re not from here, so you can\'t be in on it. Good.');await fala(n,'Every morning the statue of the First King is somewhere new. The bakery. The well. A flower bed. It weighs more than the bakery. Nobody hears a thing.');await fala(n,'I\'ve shut the north gate until it stops. Look around. The empty pedestal, the paving by the fountain, the castle door. There\'s a glint over anything my guards thought was odd. Tell me what you see.');f.vim=1;grava();return vRefaz('vimara')}
 if(f.vim==1&&vimN()<3)return fala(n,`The pedestal, the fountain, the castle door. You've looked at ${vimN()} of 3.`);
 if(f.vim==1){await CENA(async()=>{await fala(n,'Crumbs, small steps, and a door bolted from the inside. Thieves don\'t sweep. We wait for dark.');await cortina(1,.4);ceu('noite');await legenda('That night you waited behind the fountain. A little after two, the statue in the flower bed got up.',3400);if(MAPA._estatua)MAPA._estatua.visible=false;const s=await MUNDO.poeNpc({k:'vimW',id:114,n:'Henrilord',x:6.4,z:-3.6,ry:PI,esc:1.7});await cortina(0,.4);som.cria(114);await legenda('Sixty years of granite dust slid off it as it moved. Underneath, it was every colour a Henrilord should be.',3600);
   await anda(s.a,14.2,-7,2.2);await legenda('It pushed the castle door shut. It swept the step with its tail. Then it stood in the middle of the street and looked at every house in turn.',4200);await fala(n,'That\'s no statue. That\'s a Henrilord. A live one, under all that dust.');
   await fala(n,'My grandmother said the real king went away to be mended, sixty years ago, and never came back. I thought she was confused. This one must have climbed onto the empty pedestal so that we wouldn\'t be sad.');await fala('Justa','Sixty years. Why is it getting lost now?');
   await fala(n,'The bell ringer used to sing it home at dawn. He lost the tune the day everyone lost theirs. So it tidies the town all night, and then it stops wherever the morning finds it.');await fala('Justa','Does the bell still ring?');await fala(n,'The chimes remember the notes. The rope is inside the castle, at the back of the hall. The door\'s the one it just closed. Go on.');MUNDO.tiraNpc('vimW')});f.vim=2;grava();return vRefaz('vimara')}
 return fala(n,'Into the castle, Trainer, and up to the rope. Ring the bell.')};
CENAS_.vimSino=async(resolvido=false)=>{const f=f_();if(f.vim>=3)return fala('','The bell rope. It has been pulled twice a day ever since.');if(f.vim!=2)return fala('','A rope goes up through a hole in the ceiling, to the bell. The Bell Ringer would rather you asked first.');
 if(!resolvido){
  [330,554,440,330].forEach((hz,i)=>som.notaMemoria(hz,.45,.52*i));
  return fala('Bell Ringer','The biggest bell sings lowest. Start low, climb straight to the highest note, then come down one step at a time.');
 }
 await legenda('Four notes rolled over the roofs. A little broom stopped halfway across a doorstep.',3200);som.fx('ok');await MUNDO.vai('vimara',14.2,-6.6,0,{rapido:1,semMus:1});
 await CENA(async()=>{const a=A_('vimS');som.cria(114);if(a){await anda(a,3.4,2.2,2.4);await anda(a,1.9,1.4,2.4)}
  await legenda('Henrilord turned its head toward the sound. It walked straight to the square, climbed onto the pedestal, and went back to being a king.',4200);await fala('Captain Mumadona','Home. Sixty years it has looked after us, and all it needed was somebody to ring.');await fala('Captain Mumadona','The gate is open. Take this. And Trainer, if you pass through a town that looks lost, find its bell.')});
 f.vim=3;await MUNDO.recebe('rebucado',1);await MUNDO.recebe('canja',3);grava();return vRefaz('vimara')};

/* ---------- AVEIRA (Aveiro): os canais e a estrada tapada ---------- */
const AVE=[[-15.6,9,'Just salt. A great deal of salt.'],[-12.2,7.6,'Something moves inside the mound. A small Shrimpy sneezes, looks at you, and digs itself in deeper.'],[-17.6,7.4,'Your hand closes on something cold. An iron crank, with a tooth mark on the handle.']];
const AVEC={id:'aveira',flag:'ave',fim:3,ins:6};
vila({...AVEC,nome:'Aveira',ult:'r7c',terra:'ondaria',rid:'r7d',base:'r8',rnome:'Dune Boardwalk',rsub:'The Striped Houses',tab:'r8',o:O_R8,mus:'ondaria',luz:'mar',chao:'areia',piso:'calc',np:[566,502],praca:2.5,cura:[-11.6,-8.6],loja:[11.4,-8.6],
 dito:'A town of canals, painted boats and white hills of salt. The houses wear stripes so that fishermen can find the right one in the fog.',
 placaAntes:'Aveira. Mind the canals. The boats have right of way, and so does everything in the water.',rplaca:'Dune Boardwalk. West: Cape Ondaria. Stay on the boards. The dunes move.',rplacaFim:'Cape Ondaria. The biggest waves in the world, weather permitting.',
 ritens:[['canja',1],['cafe',1]],rgente:[{id:913,nome:'Boat Painter Rosalina',antes:'Every prow in Aveira has a picture on it. Yours would be a Trainer losing. Hold still.',fim:'I\'ll paint you winning. Smaller.',depois:'Red, yellow, blue, and something rude under the waterline. That\'s tradition.'}],
 relva:[1800,'#8fa04a','#d8d080'],mata:['m','k','t',2],
 deco(m){const f=f_(),seco=(f.ave||0)<3,C=seco?'#9fc4c2':'#2f9fc8';
  /* dois canais de ponta a ponta, com muretes de pedra, e pontes de pedra onde as ruas passam */
  const PED=cor('#d9d2c2'),PE2=cor('#bdb5a3');m.canais=[];m.barcos=[];for(const[z0,z1]of[[-4.6,-2.6],[3.4,5.8]]){lagoM(m,-21,z0,21,z1,C);m.canais.push(m.g.children.at(-1));for(const z of[z0-.1,z1+.1])cx(42,.2,.22,PED,0,.1,z,m.g);
   for(const[bx,bw]of[[0,4.2],[-13,2.6],[13,2.6]]){const zc=(z0+z1)/2,L=z1-z0+1.2;cx(bw,.22,L,PED,bx,.16,zc,m.g);cx(bw-.5,.12,L-1,PE2,bx,.3,zc,m.g);for(const sx of[-1,1]){cx(.24,.62,L,PED,bx+sx*(bw/2+.02),.42,zc,m.g);for(const ez of[-1,1])cx(.36,.86,.36,PE2,bx+sx*(bw/2+.02),.5,zc+ez*(L/2-.12),m.g);m.bloco(bx+sx*(bw/2+.12)-.14,z0-.5,bx+sx*(bw/2+.12)+.14,z1+.5)}
    const ar=mesh(new T.TorusGeometry((z1-z0)/2-.1,.14,6,14,PI),PE2,bx,.0,zc,m.g);ar.rotation.y=PI/2;ar.scale.set(1,.42,bw*3.2)}
   for(const[x0,x1]of[[-20.6,-14.4],[-11.6,-2.2],[2.2,11.6],[14.4,20.6]])m.bloco(x0,z0-.1,x1,z1+.1)}
  /* moliceiros: casco preto fino, proa alta em crescente, painel pintado e faixa de cor */
  {const pf=new T.Shape;pf.moveTo(-1.55,.62);pf.quadraticCurveTo(-1.3,.02,-.6,0);pf.lineTo(.7,0);pf.quadraticCurveTo(1.5,.05,1.75,1.25);pf.quadraticCurveTo(1.62,1.34,1.5,1.2);pf.quadraticCurveTo(1.36,.5,.9,.36);pf.lineTo(-.9,.36);pf.quadraticCurveTo(-1.3,.4,-1.42,.7);pf.closePath();
   const gH=new T.ExtrudeGeometry(pf,{depth:.62,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:8});gH.translate(0,0,-.31);
   for(const[x,z,c,ry]of[[-7.4,4.6,'#e0382a',0],[8,4.6,'#f2b61e',PI],[-17.4,-3.6,'#2f6fe0',PI],[7.4,-3.6,'#e0382a',0],[17.6,4.6,'#2f9a5a',0]]){const g=new T.Group;g.position.set(x,seco?-.1:-.04,z);g.rotation.set(seco?.1:0,ry,0);m.barcos.push(g);mesh(gH,cor('#22222a',{roughness:.6}),0,0,0,g);
    cx(1.9,.07,.74,cor(c),0,.38,0,g);cx(1.7,.05,.5,cor('#c9a56a'),0,.2,0,g);for(const s of[-1,1]){cx(.5,.34,.02,cor('#fffaf0'),1.1,.62,s*.37,g);cx(.3,.2,.025,cor(c),1.1,.62,s*.375,g);cx(1.6,.07,.02,cor(c),-.1,.3,s*.37,g)}cx(.5,.05,.56,cor('#8a5d3b'),-.3,.34,0,g);cx(.5,.05,.56,cor('#8a5d3b'),.45,.34,0,g)}}
  m.sinc.push(()=>{if(!m.barcosPresos){m.barcosPresos=true;for(const b of m.barcos)m.c.add(b)}});
  /* casas às riscas, como as da praia */
  [[-6.6,9.4,'#e58a8a'],[6.8,9.4,'#f0c04a'],[12,9.4,'#6ab890'],[17,9.4,'#7fa6d8'],[-5.4,-8.6,'#7fa6d8'],[-17.4,-8.6,'#e58a8a'],[5.4,-8.6,'#6ab890'],[17.4,-8.6,'#f0c04a']].forEach(([x,z,c])=>m.casa(x,z,{w:3.6,d:3.2,riscas:c,por:c,flor:0,telh:'#d88a3a'}));
  /* salinas: montes brancos e a comporta */
  for(const[x,z,s]of[[-15.6,9,1.1],[-12.2,7.6,.9],[-17.6,7.4,1],[-18.8,10,.7]]){mesh(new T.ConeGeometry(1*s,1.5*s,12),cor('#fbfbf6',{roughness:.9}),x,.75*s,z+.9,m.g);m.roda(x,z+.9,.9*s,1)}
  cx(.3,1.8,.3,cor('#6a4a34'),18.4,.9,-2.5,m.g);cx(.3,1.8,.3,cor('#6a4a34'),19.6,.9,-2.5,m.g);m.comporta=cx(1.5,.9,.14,cor('#7a5a3c'),19,seco?.5:1.5,-2.5,m.g);m.comporta.userData.vivo=1;if(f.ave!==2)mesh(new T.TorusGeometry(.3,.06,8,14),cor('#4a4a52'),19,1.9,-2.3,m.g);m.roda(19,-2.2,.5,1);
  m.arvs([[-18.6,-9,1,'m'],[18.6,10.6,1,'m'],[3.6,-8.8,.9,'k'],[-3.6,9.8,.9,'t'],[18.8,7.6,.9,'t']]);
  m.placa(2.6,10.6,'Aveira. Count the bridges on the way in. Count them again on the way out. It never matches.');m.placa(2.6,-9,'North gate: Dune Boardwalk, to Cape Ondaria.');m.placa(16.8,-1.6,'Sluice gate. Opens the salt pans to the canals. Turn the wheel gently. It is older than you.');
  m.item(19.4,-6,'guia3',3);m.item(-19.4,1,'cafe',2);
  if(f.ave==1)AVE.forEach((q,i)=>{brilhoQ(m,q[0],q[1]+.9,'#7fe6ff',()=>f_()['ave'+i],2);m.ativ.push({x:q[0],z:q[1]+2,f:async()=>{await fala('',q[2]);if(!f_()['ave'+i]){f_()['ave'+i]=1;som.fx('item');if(i==2){f_().ave=2;await fala('','You got the sluice crank. Marnoto Júlio said the wheel is at the east end of the north canal.');grava();return vRefaz('aveira')}grava()}}})});
  if(f.ave==2)brilhoQ(m,19,-1.4,'#7fe6ff',()=>f_().ave>2,2.6);
  if(f.ave!==2)m.ativ.push({x:19,z:-1.3,f:()=>CENAS_.aveComporta()})},
 gente(){const f=f_(),t=(f.ave||0)<3,x0=vAberta(AVEC)&&t?5.2:0,o=[pes('aveM',914,'Marnoto Júlio',-10.2,6.8,.8,()=>CENAS_.aveira(),{q:()=>(f_().ave||0)<3}),
   pes('ave1',913,'Boatwoman',-8,.6,1.2,t?'I haven\'t poled a boat in a week. The canal\'s so low that the hull sits on the mud and sulks.':'Listen to that. Water under the hull. I\'d forgotten it makes a sound.'),
   pes('ave2',911,'Boy',6.6,7,-1,t?'They\'re not sad, they\'re THIRSTY. I tried to give one my juice. It looked at me like I was the problem.':'They waved at me from the canal. With the whole tail.'),
   pes('ave3',913,'Sweet Seller',9.6,-6,-.6,'Soft eggs in a wafer shell shaped like a boat. Don\'t ask what\'s in the middle. It\'s eggs. It\'s all eggs.')];
  if(t)[[x0-.9,-13.4,85,.4],[x0+.8,-13.8,85,-.5],[x0,-14.8,86,0],[x0+1.4,-15.2,88,-1],[x0-1.3,-15.4,85,1]].forEach(([x,z,id,ry],i)=>o.push({k:'aveB'+i,id,n:B[id][0],x,z,ry,f:()=>CENAS_.aveOlha()}));
  return o},
 bloq:()=>CENAS_.aveOlha()});
CENAS_.aveOlha=async()=>{const f=f_();await fala('','A heap of Wodrip, a Wodive and one very small Shrimpy, lying right across the road. They aren\'t angry. Their skin is dry and white at the edges, and they keep turning to look at the canal.');if(!f.aveV){f.aveV=1;await fala('Justa','They didn\'t come here to block anyone. They came here because it\'s the only shade next to water that isn\'t all salt.');grava()}if((f.ave||0)<1)await fala('','Somebody in town must know what happened to the canals.')};
CENAS_.aveira=async()=>{const f=f_(),n='Marnoto Júlio';
 if(f.ave>=3)return fala(n,'Tide in, tide out, and everybody back where they belong. I oil the wheel every morning now. And I\'ve hung the crank on a nail. A high one.');
 if(!f.ave){await fala(n,'You\'ve seen the road, then. They\'re not being difficult. I am. Well. My sluice is.');await fala(n,'The gate between the salt pans and the canals has been stuck shut for a week. No fresh tide comes in. The canals are half mud and twice as salty as the sea, so they climbed out and lay down in the first shade they found.');await fala(n,'I had the crank for the wheel right here on my belt. Then I didn\'t. I set it down by one of my salt mounds, and something small has been digging in them ever since. Would you look? My back doesn\'t bend that way any more.');f.ave=1;grava();return vRefaz('aveira')}
 if(f.ave==1)return fala(n,'Three mounds, there, with the blue glint. It\'s in one of them. Mind your fingers.');
 return fala(n,'That\'s the one. The wheel\'s at the east end of the north canal. Give it two turns. Then open the blue wheel by the south canal.')};
CENAS_.aveComporta=async()=>{const f=f_();if(f.ave>=3)return fala('','The sluice gate is open. The tide comes and goes as it likes.');if(f.ave!=2)return fala('','A sluice gate with an iron wheel. The square hole in the middle is missing its crank.');
 if(!await Jornadas.canais())return;
 await CENA(async()=>{await legenda('The two canals are level. The last of the mud washes out to sea.',3800);som.fx('Water');for(let i=0;i<26;i++)part(19-Math.random()*12,.3,-2.6+Math.random()*.8,{vy:1.6,f:0,s:.4,s1:1,c:'#bfeeff',a:.7,v:1.4});
  await legenda('At the north gate, four more heads came up at once. The road emptied in less time than it takes to say so.',3400);som.cria(85);await fala('Marnoto Júlio','Hear that? That\'s Aveira breathing in. A week I\'ve been holding my breath with it.');await fala('Marnoto Júlio','Road\'s yours, Trainer. Take these. And if a Shrimpy ever offers you an iron crank, say thank you and bring it straight back.')});
 f.ave=3;await MUNDO.recebe('rebucado',1);await MUNDO.recebe('canja',3);grava();return vRefaz('aveira')};

/* ---------- ALCOBA (Alcobaça): os dois que esperam ---------- */
const ALC=[[-15.4,7.4],[-9.2,9.6],[-17.6,10]];
const alcN=()=>ALC.filter((_,i)=>f_()['alc'+i]).length,ALCC={id:'alcoba',flag:'alc',fim:3,ins:7};
vila({...ALCC,nome:'Alcoba',ult:'r8c',terra:'obela',rid:'r8d',base:'r8',rnome:'Monks\' Walk',rsub:'The Orchard Wall',tab:'r8',o:O_R8,mus:'obela',chao:'relva',np:[574,567],
 dito:'A quiet town around a very large monastery. Two stone figures have faced each other across its cloister for longer than anyone has kept count.',
 placaAntes:'Alcoba. Silence in the cloister, please. The kitchen is another matter.',rplaca:'Monks\' Walk. South: Obela. The orchard on your right belongs to the monastery. So do the apples.',rplacaFim:"Obela. It's always the Middle Ages here on weekends.",
 ritens:[['canja',1],['broa',1]],rgente:[{id:914,nome:'Brother Cellarer',antes:'I am under a vow of silence. It ends at lunch. It is lunch. BATTLE ME.',fim:'Back to silence. Gladly.',depois:'I talk for one hour a day. I used most of it on you.'}],
 relva:[4200],mata:[0,1,2],montes:['#9aa860','#b0b870','#8fa060'],
 deco(m){const f=f_(),G='#e2d8c0',t=(f.alc||0)<3;
  /* fachada do mosteiro a norte, de um lado ao outro, com a porta para a estrada ao meio */
  for(const s of[-1,1]){cx(13.6,6.4,3,std({map:tx('lj',lajeT),color:G}),s*10.6,3.2,-12,m.g);for(let i=0;i<4;i++){cx(.9,2.2,.1,cor('#6a7a94'),s*(6+i*3),3.6,-10.46,m.g);mesh(new T.CylinderGeometry(.45,.45,.1,12,1,false,0,PI),cor('#6a7a94'),s*(6+i*3),4.7,-10.46,m.g).rotation.x=PI/2}torre(m,s*4.2,-11.4,1.2,8.6,G);m.bloco(s>0?3.2:-17.6,-13.6,s>0?17.6:-3.2,-10.3)}
  cx(8.4,1.2,3,std({map:tx('lj',lajeT),color:G}),0,7.4,-12,m.g);mesh(new T.ConeGeometry(.5,1.6,4),cor('#8a4a34'),-4.2,9.6,-11.4,m.g);mesh(new T.ConeGeometry(.5,1.6,4),cor('#8a4a34'),4.2,9.6,-11.4,m.g);
  /* claustro a oeste: canteiro com flores brancas e os dois plintos, frente a frente */
  (m._semArv??=[]).push([-22,3,-5,17]);for(const[x,z]of[[-13.6,6.6],[-13.6,8.8]]){cx(1.5,.36,1.5,cor('#cfc6b2'),x,.18,z,m.g);m.roda(x,z,.95,1)}
  cerca(m,-19.4,5,-7.6,5,'#cfc6b2');for(let i=0;i<16;i++){const a=i*2.4,x=-13.6+Math.cos(a)*(2.4+i%3*.8),z=7.7+Math.sin(a)*2.6;mesh(new T.IcosahedronGeometry(.1,1),cor('#ffffff'),x,.22,z,m.g);cx(.03,.2,.03,cor('#4f9a4a'),x,.1,z,m.g)}
  [[12.6,9.2,'#2f6fe0'],[7.4,9.2,'#c8452f'],[-5.8,-7.4,'#2f6fe0'],[17.2,-6.8,'#c8452f'],[17.4,4.6,'#2f6fe0']].forEach(([x,z,c])=>m.casa(x,z,{w:4,d:3.4,parede:'#fffaf0',por:c,telh:'#c8452f'}));
  m.arvs([[18.6,10.6,1.1,0],[-18.6,-8.8,1.1,1],[3.6,9.8,1,2],[18.8,-.4,1,0],[-3.6,-8.6,.9,'k'],[-4.4,9.8,.9,'h']]);
  m.placa(2.6,10.6,'Alcoba. The monastery kitchen has a river running through it. The fish swim in by themselves.');m.placa(2.6,-9,'South gate, through the monastery: Monks\' Walk, to Obela.');m.placa(-9.6,3.8,'The Cloister. Two plinths, foot to foot, "so that on the last day the first thing each of them sees is the other".');
  m.item(18.6,7.6,'guia3',3);m.item(-18.8,-6.6,'canja',2);
  },
 gente(){const f=f_(),t=(f.alc||0)<3,px=vAberta(ALCC)&&t?-2.6:0,o=[pes('alcB',914,'Brother Bernardo',-9.4,2.6,.9,()=>CENAS_.alcoba(),{q:()=>(f_().alc||0)<3}),
   pes('alc1',913,'Cook',9.6,4.6,-1.1,t?'I cook for ninety monks and one stone lady. She never eats. I leave a plate anyway. It\'s manners.':'Two plates now. They don\'t eat those either. I\'ve never been happier to waste food.'),
   pes('alc2',914,'Novice',5.6,-6.4,.5,t?'Bernardo swears she never moved. Then who left white petals by the gate last night?':'They stand so close that you can\'t get a broom between them. I\'ve stopped trying.'),
   pes('alc3',908,'Pilgrim',-6.4,7,1.4,'I\'m walking to the end of the land. Everyone tells me it\'s that way. Everyone points somewhere different.'),
   {k:'alcI',id:195,n:'Inesvéu',x:-13.6,z:6.6,ry:0,f:()=>CENAS_.alcInes()},{k:'alcP',id:196,n:'Pedrocru',x:t?px:-13.6,z:t?(px?-9.2:-13):8.8,ry:t?0:PI,f:()=>CENAS_.alcPedro()}];return o},
 bloq:()=>CENAS_.alcPedro()});
CENAS_.alcoba=async()=>{const f=f_(),n='Brother Bernardo';
 if(f.alc>=3)return fala(n,'Face to face again. I\'ve told the abbot that if anyone moves that plinth a second time, he can carry it back himself.');
 if(!f.alc){Historias.melodia(3);await fala(n,'You want the south gate. So does everybody. He won\'t let a soul through, and it\'s our fault.');await fala(n,'Inesvéu and Pedrocru have stood in this cloister, facing each other, since before the monastery had a roof. Then the people in blue capes came down the coast. We were frightened. We asked him to guard the gate. He went at once.');
  await fala(n,'The capes are long gone. He is still at his post, because nobody he trusts has told him it\'s over. And she won\'t leave her plinth, because she promised to be exactly there when he came back. So they each wait, forty paces apart, round one corner.');await fala(n,'He won\'t listen to me. He\'d listen to her. She used to send him the white flowers from the cloister, three at a time. Three blooms kept the memories of a rose, a blade and a veil. Find them in the garden.');f.alc=1;grava();return vRefaz('alcoba')}
 if(f.alc==1)return fala(n,alcN()<3?`Look for the three memories in the garden. You have ${alcN()} of 3. Take them to her first. They mean nothing from anyone else.`:'Take them to her. They mean nothing from anyone else.');
 return fala(n,'She gave you the veil thread? Then go to the gate. And stand to one side. He is not small.')};
CENAS_.alcInes=async()=>{const f=f_();if(f.alc===3)return Historias.convite(195);
 if(f.alc==1&&alcN()==3){await CENA(async()=>{som.cria(195);await legenda('Inesvéu looked at the three white flowers for a long time. Then she drew one thread from her veil and wound it round the stems.',4000);await fala('Justa','For him?');await legenda('She did not nod. She turned, very slightly, to face the corner he had gone round.',3200)});f.alc=2;grava();return fala('','You got the flowers tied with a veil thread. Pedrocru is at the south gate.')}
 if(f.alc==2)return fala('','Inesvéu is looking at the corner. She has been looking at it for a month.');
 return fala('','Inesvéu stands on her plinth, facing an empty one. There is dust on her veil, except where she has turned her head, again and again, toward the gate.')};
CENAS_.alcPedro=async()=>{const f=f_();if(f.alc===3)return Historias.convite(196);
 if(f.alc!=2){await fala('','Pedrocru stands across the gate with his sword arm level. He isn\'t threatening anyone. He was asked to guard, and nobody he trusts has told him to stop.');if(!f.alc)await fala('','One of the monks in the square might know why.');return}
 if(!await Historias.guardiao())return;
 await CENA(async()=>{const p=A_('alcP'),i=A_('alcI');som.cria(196);await legenda('Pedrocru looked at the flowers. He looked at the thread. The sword arm came down, a little at a time, as if it had forgotten how.',4200);
  if(p){await Historias.regresso(p,0,-2,3);await Historias.regresso(p,-6,3,3);await Historias.regresso(p,-6.6,8.8,3);await Historias.regresso(p,-12.4,8.8,3);if(i)p.vira(i.x,i.z)}await legenda('He walked through the square without looking at anyone, round the corner, and onto his plinth. They stood foot to foot.',3800);som.cria(195);Historias.melodia(4);
  await legenda('Nothing else happened. It was the most that had happened in Alcoba in a month.',3000);await fala('Brother Bernardo','There. Now it\'s a cloister again.');await fala('Brother Bernardo','The gate is yours. Take this from the kitchen. And if somebody you love goes round a corner, Trainer, send word. Don\'t make them guess.')});
 f.alc=3;await MUNDO.recebe('promessa',1);await MUNDO.recebe('rebucado',1);await MUNDO.recebe('broa',3);grava();return vRefaz('alcoba')};

/* ===== PÓS-JOGO: duas rotas novas por terra (Vianela > Monsara e Ondaria > Cova) e duas ilhas novas ao largo das Nove Ilhas ===== */
const SAIDAS={};
{const a1=Mapa.prototype.acaba;Mapa.prototype.acaba=function(...a){const L=SAIDAS[this.id];if(L&&!this._saidas){this._saidas=1;for(const d of L){if(d.se&&!d.se())continue;const n0=this.portas.length;try{try{abreBairro(this,d)}catch(e){if(!d.lado)throw e;abreBairro(this,{...d,lado:null,get _volta(){return d._volta},set _volta(v){d._volta=v},set _porta(v){d._porta=v}})}const p=this.portas[n0];if(p&&d.chega){const c=d.chega();Object.assign(p,{sx:c[0],sz:c[1],ry:c[2]})}}catch(e){console.warn('saida',this.id,d.id,e.message)}}}return a1.apply(this,a)}}
function rotaPos(c){const A={id:c.ids[0],seta:c.setaA,lado:c.ladoA,em:c.emA,calc:c.calcA,se:()=>!!(typeof J!='undefined'&&J&&J.fl&&J.fl.campeao)},Bz={id:c.ids.at(-1),seta:c.setaB,lado:c.ladoB,em:c.emB,se:()=>!!(typeof J!='undefined'&&J&&J.fl&&J.fl.campeao)};
 const T_=c.troços.map((t,i)=>troco({id:c.ids[i],base:c.base,nome:c.nome,tab:c.tab,niv:c.niv,forte:2,o:c.o,pernas:4,...t}));
 T_.forEach((t,i)=>{if(i)t.de=[T_[i-1].id,T_[i-1]._sai[0],T_[i-1]._sai[1],0];if(i<T_.length-1)t.para=[T_[i+1].id,0,-1.2,PI]});
 const volta=(terra,d)=>{if(!d._volta&&typeof J!='undefined'&&J&&J.fl){try{MAPAS[terra]()}catch(e){}}return[terra,...(d._volta||[0,0,0])]};
 Object.defineProperty(T_[0],'de',{get:()=>volta(c.a,A)});Object.defineProperty(T_.at(-1),'para',{get:()=>volta(c.b,Bz)});
 Bz.chega=()=>[T_.at(-1)._sai[0],T_.at(-1)._sai[1],0];(SAIDAS[c.a]??=[]).push(A);(SAIDAS[c.b]??=[]).push(Bz)}
Object.assign(TAB,{serraN:[[10,58,60,10,0],[23,58,60,9,0],[16,58,61,8,-1],[178,59,61,7,-1],[143,59,61,6,1],[20,59,62,6],[199,58,60,6,0],[200,60,63,3,0],[26,59,61,6,-1,'n']],
 romaria:[[106,58,60,9],[107,59,61,7],[117,58,60,8,1],[60,59,61,7],[169,59,62,4,-1],[43,58,60,7],[194,60,62,4,0,'n'],[195,60,63,3],[196,60,63,3]]});
rotaPos({a:'vianela',b:'monsara',ids:['vm_a','vm_b'],base:'r1',nome:'Northern Ridge',tab:'serraN',niv:[60,63],o:O_R1,setaA:'Northern Ridge. Out of the back lane and over the hills, to Monsara.',setaB:'Northern Ridge. South-west, over the hills, to Vianela.',/* a rua sem saída entre as duas casas passa a ter saída (ideia do Bruno) */ladoA:'O',emA:-6.5,calcA:1,ladoB:'O',
 troços:[{sub:'The Shepherds\' Climb',placa:'Northern Ridge. The old shepherds\' way from Vianela to the border. Nobody had walked it in years.',itens:[['guia3',3],['canja',2]],gente:[
   {id:914,nome:'Shepherd Lourenço',antes:'This path was closed my whole life. Then one morning the brambles just weren\'t here. Battle me before they change their minds.',fim:'The brambles would have gone easier on me.',depois:'My grandfather drove his flock over this ridge every spring. I thought he made it up.'},
   {id:913,nome:'Hiker Matilde',antes:'I can see Vianela from here. And my house. And my washing, which I left out. Quick, before it rains.',fim:'It\'s raining on my washing, isn\'t it.',depois:'You can see the sea from the next bend. Stop there. Everybody stops there.'}]},
  {sub:'The Watchtower',placa:'The Watchtower. Monsara\'s walls are the white line on the next hill.',placaFim:'Monsara. Walls first, questions later.',itens:[['canja',3],['rebucado',1,1]],gente:[
   {id:914,nome:'Border Guard Anselmo',antes:'Nobody has come up this side in my whole career. I have a form for it somewhere. Battle while I look.',fim:'I\'ll put "passed".',depois:'Monsara\'s through there. Tell them the south post is still manned. They forget.'},
   {id:913,nome:'Bell Founder Custódia',antes:'I\'m carrying a bell to Monsara on my back. I\'d love to put it down. Give me a reason.',fim:'Good reason.',depois:'It rings a little when I walk. That\'s how the hills know I\'m coming.'}]}]});
rotaPos({a:'ondaria',b:'cova',ids:['oc_a','oc_b'],base:'r6',nome:'Pilgrims\' Way',tab:'romaria',niv:[60,63],o:O_R6,setaA:'Pilgrims\' Way. East, inland, to Cova.',setaB:'Pilgrims\' Way. West, to the sea and Cape Ondaria.',ladoA:'N',ladoB:'O',
 troços:[{sub:'The Pine Hills',placa:'Pilgrims\' Way. From the sea to Cova, on foot. People have always walked it. The path only showed up again this year.',itens:[['guia3',3],['cafe',2]],gente:[
   {id:913,nome:'Pilgrim Fernanda',antes:'I\'m walking to Cova with a candle as tall as I am. It\'s heavy. Hold it. No, battle me. THEN hold it.',fim:'You can hold the candle now.',depois:'My grandmother walked this barefoot. I\'m wearing two pairs of socks. Times change.'},
   {id:914,nome:'Water Seller Tiago',antes:'Water! Cold water for pilgrims! Free if you beat me, double if you don\'t.',fim:'Free it is.',depois:'Everybody\'s thirsty by the second hill. It\'s the best job on the whole road.'}]},
  {sub:'The Candle Road',placa:'The Candle Road. At night the whole hillside is a line of small lights, walking.',placaFim:'Cova. Stone walls, an old tree, and nobody in a hurry.',itens:[['canja',3],['rebucado',1,1]],gente:[
   {id:911,nome:'Candle Maker\'s Son',antes:'My mother makes the candles. I carry them. Nobody asked me which job I wanted. Battle?',fim:'I should have asked for the other job.',depois:'She says the flames light themselves. I\'ve watched all night. She\'s right, and I hate it.'},
   {id:914,nome:'Old Pilgrim Joaquim',antes:'Thirty times I\'ve walked to Cova. Thirty times I\'ve met a young person in a hurry. Slow down. Battle an old man.',fim:'Thirty-one.',depois:'The tree is older than the road. The road is older than the walking. Go gently.'}]}]});
/* ---------- duas ilhas novas: Faiola (uma vila pequena) e Corva Rock (só selvagem), cada uma com a sua rota de mar a partir das Nove Ilhas ---------- */
Object.assign(TAB,{mar5:[[104,58,61,10,0],[122,58,61,8,0],[101,59,62,6,0],[197,58,60,8,0],[198,60,63,5,0],[105,61,63,3,0]],mar6:[[105,60,63,9,0],[123,60,63,7,0],[99,60,63,6,0],[94,59,62,6,0],[198,61,64,6,0],[9,62,64,2,0]],
 faiola:[[58,58,60,9],[70,58,60,10],[141,59,61,6],[186,59,62,6],[21,58,60,6],[142,61,63,3]],
 corva:[[71,61,64,8],[59,61,64,8,1],[167,61,64,7,1],[140,62,65,3],[138,62,65,3],[194,62,64,5,0,'n'],[51,61,63,7],[6,63,65,2]],corvaL:[[105,62,65,8],[97,62,65,7],[142,62,64,6,-1],[155,63,66,3],[175,64,66,1]]});
marR({id:'mar5',nome:'Whale Road',sub:'Open Sea',cor:'#1c7fb4',de:['nineisles',50,30.4,PI],para:['faiola',0,30.4,PI],placa:'Whale Road. North: Faiola, the harbour island. The big ones pass here in spring. Wave back.',
 ilhas:[[-8,-16,4.6],[9,-34,5],[-8,-52,4.6],[8,-70,4.8]],itens:[[1,'canja',3],[2,'cafe',2]],gente:[
 {i:0,id:914,nome:'Whale Watcher Duarte',eq:[[104,63],[122,63],[105,64]],antes:'I\'ve been watching that patch of sea since breakfast. It hasn\'t done anything. You\'ll do.',fim:'And THAT\'S when the big one surfaced, I bet.',depois:'Don\'t tell me if you see one. I want to see it first.'},
 {i:1,id:913,nome:'Yacht Skipper Leonor',dx:1.4,eq:[[198,64],[101,64],[9,65]],antes:'Three weeks alone across open water. You\'re the first person I\'ve seen. I\'ve forgotten small talk. Battle?',fim:'I\'ve forgotten how to win, too.',depois:'There\'s a wall in Faiola harbour. You paint your boat\'s name on it or the sea takes offence.'},
 {i:3,id:914,nome:'Old Harpooner Baltazar',eq:[[105,65],[123,65],[155,65],[198,66]],antes:'I hunted them once. Now I count them, and I\'m prouder of the counting. Show me what you travel with.',fim:'Good crew.',depois:'Twenty-seven this spring. I name every one. They don\'t come when called.'}]});
marR({id:'mar6',nome:'The Far Swell',sub:'Open Sea',cor:'#176a9a',soltas:22,de:['nineisles',-50,30.4,PI],para:['corva',0,30.4,PI],placa:'The Far Swell. North: Corva Rock. No harbour, no shop, no people. Bring what you need.',
 ilhas:[[8,-17,4.4],[-9,-35,4.8],[8,-53,4.4],[-7,-71,5]],itens:[[0,'guia3',3],[3,'canja',4]],gente:[
 {i:1,id:913,nome:'Bird Counter Graça',eq:[[186,64],[161,64],[192,65]],antes:'Nine thousand four hundred and... no. Gone. You owe me a battle for that.',fim:'One. Two. Three...',depois:'They all nest on Corva. Nobody lives there, so nobody bothers them. I only count from the boat.'},
 {i:2,id:914,nome:'Storm Sailor Rui',dx:1.5,eq:[[105,65],[99,65],[123,66]],antes:'The swell out here is twice the height of my boat. I love it. Come on, before the next one.',fim:'Bigger than the swell.',depois:'Corva has one beach the size of a blanket. Aim for it.'},
 {i:3,id:914,nome:'Lighthouse Inspector Hélio',eq:[[9,66],[155,66],[105,66],[198,67]],antes:'There\'s no lighthouse on Corva. I come every year to check that there still isn\'t. Battle me. It\'s a long trip.',fim:'Still no lighthouse. One fine Trainer, though.',depois:'Some places are better left dark. I\'ll put that in the report.'}]});
{const a=MAPAS.nineisles;MAPAS.nineisles=()=>{const m=a();if(f_().campeao){m.vai(42,31.8,60,34.4,'mar5',0,-4,PI);m.vai(-60,31.8,-42,34.4,'mar6',0,-4,PI);for(const s of[-1,1]){for(const x of[45.4,54.6])rochaM(m,s*x,33.2,2.3,x>50?1:3);rochaM(m,s*41,32.6,1.8,2);
   for(let i=0;i<5;i++){const b=mesh(new T.SphereGeometry(.32,12,10),cor(i%2?'#ffffff':s>0?'#2f9a5a':'#8a5ad0',{roughness:.5}),s*(22+i*5.2),-.42,27+i*.8,m.c);b.castShadow=false}}
  m.placa(6.4,17.6,'More sea roads. Green buoys, far east: Whale Road, to Faiola. Purple buoys, far west: The Far Swell, to Corva Rock.')}return m}}
const beiraMar=(m)=>{let k=0;for(let x=-60;x<=60;x+=2.3){if(Math.abs(x)<41)continue;rochaM(m,x,33+Math.sin(x)*.8,1.5+(k%3)*.4,k++)}for(const s of[-1,1]){for(let z=20;z<=36;z+=2.2)rochaM(m,s*(43+Math.sin(z)*.8),z,1.5+(k%3)*.4,k++);for(const x of[-40.6,40.6])rochaM(m,x,35.6,2.2,k++)}};
MAPAS.faiola=()=>{const m=new Mapa('faiola',{nome:'Faiola',mus:'mar',luz:'mar',cz:0});m.fundo('relva');m.area(-18,-10,18,14).area(-4,12,4,20);m.mar(-60,19.4,60,34.6);agua(m,-90,22.4,90,46,'#1f8fc0',-.5,1);
 m.cam(ret(-1.4,-9,1.4,21),'pedra').cam(ret(-16,1,16,3.6),'pedra').cam(cir(0,2.3,3.4),'pedra');m.duro=(x,z)=>Math.abs(x)<1.6&&z>-9.4||z>.8&&z<3.8||Math.hypot(x,z-2.3)<3.6;
 cura_(m,-11.4,-3.6);loja_(m,11.4,-3.6);
 /* casas brancas com cantos de basalto e portas de cor */
 [[-12.6,9.4,'#2f6fe0'],[-6.8,9.4,'#c8452f'],[6.8,9.4,'#2f9a5a'],[12.6,9.4,'#f2b61e'],[-5.6,-6.4,'#2f6fe0'],[5.6,-6.4,'#c8452f']].forEach(([x,z,c])=>{m.casa(x,z,{w:3.8,d:3.2,pisos:1,parede:'#fffdf6',por:c,telh:'#b8452f'});for(const s of[-1,1])cx(.22,2.6,.22,cor('#2a2c32'),x+s*1.92,1.3,z+1.62,m.g)});
 /* muro do porto, pintado por quem passa: um quadrado por barco */
 cx(30,.9,.5,cor('#3a3d44'),0,.45,15.4,m.g);m.bloco(-15,15.1,-4.2,15.7);m.bloco(4.2,15.1,15,15.7);{const C=['#e0382a','#f2b61e','#2f6fe0','#2f9a5a','#ffffff','#e58a8a','#8a5ad0','#f08a3a'];for(let i=0;i<22;i++){const x=-14.4+i*1.33;if(Math.abs(x)<4.4)continue;cx(1,.62,.04,cor(C[(i*5+3)%8]),x,.5,15.67,m.g);cx(.4,.2,.05,cor(C[(i*3+1)%8]),x,.5,15.69,m.g)}}
 /* farol pequeno */
 torre(m,15.4,-7.6,1.1,6.2,'#fffdf6',0);mesh(new T.CylinderGeometry(.7,.9,1,12),cor('#c8452f'),15.4,6.9,-7.6,m.g);mesh(new T.ConeGeometry(.9,.8,12),cor('#2a2c32'),15.4,7.8,-7.6,m.g);
 m.alta(-17.6,4.6,-9.4,7.2,'faiola',4);m.alta(8.8,-9.6,13,-8,'faiola',3);
 m.arvs([[-17,-8.6,1.1,'h'],[-14,-9.2,1,'h'],[-17.4,-1,1,'h'],[17,3,1.1,'h'],[17.4,12.6,1.1,'h'],[-17.2,12.6,1.1,'h'],[-3,18.6,1,'h'],[3,18.6,1,'h'],[9,-4.6,1,'h'],[-8.6,-8.8,1,'h'],[3.4,-8.8,1,0]]);
 m.placa(2.6,16.6,'Faiola. Every boat that crosses the ocean stops here. Paint your name on the wall, or the sea takes offence.');m.placa(2.6,-7.6,'The lighthouse path. Closed in high wind, which is most days.');m.placa(-9.8,14,'The Harbour Wall. One square per boat. Please do not paint over the Coddle.');
 m.item(16.6,9.6,'guia3',4);m.item(-16.6,-6.6,'canja',4);m.item(16.8,-9.6,'rebucado',1,1);beiraMar(m);
 m.vai(-40,31.8,40,34.4,'mar5',0,-MAR_L+4,0);m.mata(-34,-44,34,21.4,[0,2,'h','h'],2.4);m.relva(4600,'#2f7a4a','#8fe07a');m.sp=[0,16];m.montes(['#3f8a5a','#4f9a6a','#357a50'],-46);return m.acaba()};
GENTE.faiola=()=>[pes('fa1',914,'Harbour Master',3.4,13.4,-2.4,'Every boat signs the wall before it leaves. The one that didn\'t is the one nobody talks about.'),
 pes('fa2',913,'Café Owner',-7.4,4.6,.9,'Sailors leave letters here for other sailors. Some have been waiting twenty years. I dust them on Thursdays.'),
 pes('fa3',912,'Girl',6.4,5.4,-1,'I painted a Coddle on the wall. It has legs. My dad says they don\'t have legs. Mine does.'),
 pes('fa4',914,'Sailor',-3.6,-3.4,.6,'I only stopped for water. That was eleven years ago. The blue flowers get you.'),
 pes('fa5',914,'Lighthouse Keeper',12.6,-4.6,-.8,'On a clear day you can see Corva Rock. On an unclear day you can hear it. It\'s mostly wings.'),
 {k:'fa_t',id:913,n:'Regatta Champion Íris',x:-12.4,z:2.4,ry:PI/2,f:()=>fala('Regatta Champion Íris','First across the ocean, last to the café. Every year.'),tr:tr('fa_t','I\'ve crossed this ocean nine times. I\'ve lost to it eight. You look easier.',[[198,66],[105,66],[9,67],[155,67],[142,67]],'Nine losses. I\'m in good company.',{ve:4.6,ia:.88,arena:'mar'})}];
MAPAS.corva=()=>{const m=new Mapa('corva',{nome:'Corva Rock',mus:'mar',luz:'mar',cz:-4});m.fundo('musgo');m.area(-19,-22,19,15).area(-4,13,4,20);m.mar(-8,-19,8,-9);m.mar(-60,19.4,60,34.6);agua(m,-90,22.4,90,46,'#1a7fb0',-.5,1);
 m.cam(ret(-1.2,-6,1.2,21),'terra');m.duro=(x,z)=>Math.abs(x)<1.4&&z>-6.4||Math.hypot(x/8.6,(z+14)/5.4)<1;
 /* lago da cratera */
 {const s=new T.Shape;for(let i=0;i<40;i++){const a=i/40*6.283,r=1+Math.sin(a*3)*.06;s[i?'lineTo':'moveTo'](Math.cos(a)*8.4*r,Math.sin(a)*5.2*r)}const q=mesh(new T.ShapeGeometry(s),std({color:'#2a7ac0',roughness:.08,metalness:.15}),0,.05,-14,m.g);q.rotation.x=-PI/2;for(let i=0;i<26;i++){const a=i/26*6.283;if(Math.abs(a-1.57)<.3)continue;mesh(new T.IcosahedronGeometry(.6+.2*(i%3),1),cor(i%2?'#3a3d44':'#4c5058'),Math.cos(a)*9.2,.2,-14+Math.sin(a)*5.9,m.g)}}
 for(const[x,z,h]of[[-16,-19,3.4],[16,-19.4,3],[-18,-6,2.6],[18,-4,2.8],[-12,12,2],[13,11.6,2.2],[-7,-3,1.6],[9,2,1.8]])rochaM(m,x,z,h,Math.abs(x)|0);
 m.alta(-17.6,2,-4,9.4,'corva',5);m.alta(4,3.6,17.6,10,'corva',5);m.alta(-17.6,-8,-10.4,-1,'corva',4);m.alta(10.6,-9,17.6,-2,'corva',4);m.onda(-7,-17.4,7,-10.6,'corvaL',5);
 m.arvs([[-14,13,1,'f'],[14.6,13.2,1,'f'],[-3,18.6,.9,'k'],[3,18.6,.9,'k'],[-17,-13,1,'f'],[17,-13,1,'f'],[-9.6,-22,1,'k'],[9.6,-22,1,'k'],[5,-5,.9,'f'],[-5,-6,.9,'f']]);
 m.placa(2.4,16.4,'Corva Rock. No harbour, no houses, no shop. Everything here was here first.');m.placa(2.4,-7.6,'The crater. The water is fresh, and deeper than the island is tall.');
 m.item(-17.4,-20.4,'rebucado',1,1);m.item(17.2,-20.6,'guia3',5);m.item(-16.8,11,'canja',5);m.item(17,-.6,'cafe',3,1);beiraMar(m);
 m.vai(-40,31.8,40,34.4,'mar6',0,-MAR_L+4,0);m.mata(-34,-46,34,21.4,['f','k','f'],3);m.relva(5200,'#2f6a4a','#7fd08a');m.tempo('brilhos');m.sp=[0,16];m.montes(['#3a4a52','#4a5a60','#30404a'],-48);return m.acaba()};
GENTE.corva=()=>[{k:'co_t',id:914,n:'Hermit Zacarias',x:-3.4,z:4.6,ry:PI/2,f:()=>fala('Hermit Zacarias','I came here to be alone. Then you came. Then you left. It worked out.'),tr:tr('co_t','Fifteen years, no visitors. I\'ve had a lot of time to train. And to talk to the rocks. They say hello.',[[140,67],[138,67],[167,67],[59,68],[6,68]],'The rocks are impressed. I can tell.',{ve:4.6,ia:.9,arena:'mar'})}];
Object.assign(SITIO,{faiola:'Faiola',corva:'Corva Rock'});Object.assign(DITO,{faiola:'The harbour island. White houses, blue flowers, and a wall painted by every boat that ever crossed the ocean.',corva:'A wild rock at the edge of the charts. Nobody lives here except everything else.'});
Object.assign(NPOS,{faiola:[120,205],corva:[262,170],mar5:[150,220],mar6:[230,195]});Object.assign(MUNDO.VP,{faiola:[0,12],corva:[0,12]});

/* ===== CINCO ALDEIAS DE PASSAGEM, a meio de cinco rotas (entre o troço 2 e o 3). Sem missão: gente que fala da terra, uma criatura mascote à solta e a estátua dela na praça ===== */
function aldeia(c){VILAS[c.id]={id:c.id,ult:c.b,rid:c.c};const Zb=TROCOS.find(t=>t.id==c.b),Zc=TROCOS.find(t=>t.id==c.c);Zb.para=[c.id,0,12.4,PI];Zc.de=[c.id,0,-12.4,0];if(c.placaAntes)Zb.placaFim=c.placaAntes;
 MAPAS[c.id]=()=>{const o=typeof c.o=='function'?c.o():c.o,m=new Mapa(c.id,{nome:c.nome,mus:o.mus,luz:o.luz||'dia',base:c.base});m.fundo(c.chao||(o.fundo||[])[0]||'relva');m.area(-14,-8,14,9).area(-3,-15,3,-7).area(-3,8,3,15);
  m.cam(ret(-1.3,-17,1.3,17),c.piso||'terra').cam(ret(-12,-.9,12,.9),c.piso||'terra').cam(cir(0,0,3.8),c.piso2||'pedra');m.duro=(x,z)=>Math.abs(x)<1.5||Math.abs(z)<1.1&&Math.abs(x)<12.2||Math.hypot(x,z)<4;if(o.ce)m.ce=o.ce;
  /* a estátua da mascote, em pedra, no meio da praça */
  {const g=m.g,P1=cor(c.pedra||'#b9b2a4'),P2=cor('#8f887c');mesh(new T.CylinderGeometry(1.25,1.4,.4,10),P2,0,.2,0,g);mesh(new T.CylinderGeometry(.95,1.05,.7,10),P1,0,.75,0,g);m.roda(0,0,1.45,2);const ME=std({color:c.metal||'#8a9a92',roughness:.5,metalness:.45});
   pele(c.masc).then(e=>{e.o.traverse(q=>{if(q.isMesh){q.material=ME;q.customDepthMaterial=undefined;q.castShadow=true}});e.o.position.set(0,1.1,0);e.o.scale.multiplyScalar(c.esc||1.7);(m.c||m.g).add(e.o)}).catch(()=>{})}
  m.placa(2.4,2.6,c.placaE);abreCasas(m,c.id);c.deco(m);
  m.vai(-3,14.2,3,18,c.b,Zb._sai[0],Zb._sai[1],0);m.vai(-3,-18,3,-14.2,c.c,0,-1.2,PI);
  m.mata(-30,-32,30,28,...(o.mata||[]));m.relva(...(o.relva||[3000]));m.sp=[0,11];if(o.montes)m.montes(o.montes,-36);return m.acaba()};
 GENTE[c.id]=()=>[...c.gente.map((g,i)=>pes(c.id+'_p'+i,g[0],g[1],g[2],g[3],g[4],g[5])),{k:c.id+'_m',id:c.masc,n:B[c.masc][0],x:c.mx,z:c.mz,ry:c.mry||0,f:()=>{som.cria(c.masc);return fala('',c.mfala)}}];
 SITIO[c.id]=c.nome;DITO[c.id]=c.dito;NPOS[c.id]=c.np;MUNDO.VP[c.id]=[0,10]}
const casasA=(m,L,o)=>L.forEach(([x,z,por,ex])=>m.casa(x,z,{w:3.6,d:3.1,pisos:1,...o,por:por||o.por,...(ex||{})}));

/* Estela: a aldeia do mar e das masseiras, no caminho de Barcela para Ribera */
aldeia({id:'estela',nome:'Estela',b:'r2b',c:'r2c',base:'r2',o:O_R2,chao:'areia',piso:'terra',np:[640,234],masc:187,esc:1.5,metal:'#7f9a96',mx:6.4,mz:2.6,mry:-1,
 dito:'A village between the dunes and the sea. They farm in fields dug down into the sand, and they will tell you the whole region was named after them.',
 placaAntes:'Estela. Mind the wind. It was here first.',placaE:'Sargaruga of Estela. "It came in with the seaweed one winter and has pulled the carts ever since."',
 mfala:'Sargaruga is chewing seaweed, slowly, with its eyes shut. It smells like low tide. It seems very pleased with everything.',
 deco(m){casasA(m,[[-9.4,-4.8,'#2f8a5a'],[9.4,-4.8,'#2f6fe0'],[-5.2,-5,'#c8452f']],{parede:'#fffdf6',telh:'#c8452f'});
  /* masseiras: campos cavados na areia, com o valado à volta e as couves em filas */
  for(const[x,z]of[[8.6,5.4],[11.2,2.4]]){cx(4.4,.5,.5,cor('#e9d6a4'),x,.25,z-1.5,m.g);cx(4.4,.5,.5,cor('#e9d6a4'),x,.25,z+1.5,m.g);cx(.5,.5,3.5,cor('#e9d6a4'),x-2.2,.25,z,m.g);cx(.5,.5,3.5,cor('#e9d6a4'),x+2.2,.25,z,m.g);cx(3.8,.04,2.5,cor('#6a4a30'),x,.03,z,m.g);for(let i=0;i<8;i++)mesh(new T.IcosahedronGeometry(.17,1),cor(i%2?'#4f9a4a':'#6ab85a'),x-1.4+(i%4)*.93,.16,z-.6+Math.floor(i/4)*1.2,m.g);m.bloco(x-2.3,z-1.7,x+2.3,z+1.7)}
  moinho(m,-9.6,5.4);
  /* sargaço a secar em montes baixos */
  for(const[x,z]of[[4.6,-4.4],[6.2,-5.2],[5.4,-6.2]]){mesh(new T.SphereGeometry(.7,10,6,0,6.3,0,1.57),cor('#4a5a2f',{roughness:1}),x,0,z,m.g).scale.y=.5;m.roda(x,z,.6,.4)}
  m.arvs([[-13,-7,1,'m'],[13,8,1,'m'],[12.6,-7.2,.9,'t'],[-12.8,8.2,.9,'t'],[3.6,7.4,.9,'k']]);
  m.placa(2.4,10.6,'Estela. "Stella" is how people from away say it. We let them.');m.placa(9.6,8.2,'Masseiras. Dig down to where the sand is wet, pile what you dug around the edge, and the wind can\'t find your cabbages.');m.item(12.6,-2,'canja',1);m.item(-12.6,-1.6,'guia3',1,1)},
 gente:[[914,'Farmer',6,5.4,-1.2,'My grandfather dug this field by hand, down to the wet sand. The banks keep the sea wind off. Sweetest cabbages in Stella, and they grow in a hole.'],
  [914,'Seaweed Gatherer',3.4,-3.6,.6,'After a storm the whole beach turns green. We rake it up, dry it, and dig it into the fields. The sea feeds the land here. It always has.'],
  [911,'Boy',-4.4,3.4,1,'The region is called Stella because of US. My teacher says nobody knows that for sure. My teacher isn\'t from here.'],
  [916,'Old Lady',-7.2,-2.6,.8,'On a clear night you can count more stars from our dunes than anywhere on the coast. That\'s the name. Estela. It isn\'t complicated.']]});

/* Pinhela: a aldeia do cais do rio, a meio dos socalcos */
aldeia({id:'pinhela',nome:'Pinhela',b:'r3b',c:'r3c',base:'r3',o:O_R3,np:[702,268],masc:32,esc:3.4,metal:'#7a6a9a',mx:-5.6,mz:2.8,mry:1,
 dito:'A river village at the foot of the terraces. The station wall is covered in blue tiles that tell the story of the harvest, one picture per week.',
 placaAntes:'Pinhela. The train stops here whether you want it to or not.',placaE:'Buva of Pinhela. "The first bunch of every harvest is left here. It is always gone by morning."',
 mfala:'Buva is rolling down the street, very slowly, on purpose. It leaves a faint purple line behind it.',
 deco(m){casasA(m,[[9.4,-4.8,'#7a2f4a'],[-9.6,5.6,'#2f5fb0'],[9.4,5.6,'#7a2f4a']],{parede:'#fbf3e2',telh:'#b5552c'});
  /* a estação: fachada toda em azulejo */
  m.casa(-8.6,-4.8,{w:6.2,d:3.2,pisos:1,az:1,por:'#2f5fb0',telh:'#8a4a34'});cx(7,.12,1.2,cor('#cfc6b2'),-8.6,.06,-2.4,m.g);
  /* cestos de uvas e pipas */
  for(const[x,z]of[[4.6,-4.2],[5.6,-4.6]]){const p=mesh(new T.CylinderGeometry(.5,.5,1.1,12),cor('#7a5236'),x,.5,z,m.g);p.rotation.z=PI/2;m.roda(x,z,.6,.6)}
  for(const[x,z]of[[-4.4,5.2],[-3.6,5.8]]){mesh(new T.CylinderGeometry(.42,.34,.4,10),cor('#b98a4a'),x,.2,z,m.g);for(let i=0;i<5;i++)mesh(new T.IcosahedronGeometry(.13,1),cor('#5a2f7a'),x+Math.cos(i*1.3)*.2,.44,z+Math.sin(i*1.3)*.2,m.g)}
  m.arvs([[-13,-7,1,3],[13,8,1,3],[12.6,-7.2,1,2],[-12.8,8.2,1,3],[4.2,7.6,.9,2]]);
  m.placa(2.4,10.6,'Pinhela. One river, one station, one bridge. The wine does the rest.');m.placa(-4.6,-2.4,'Pinhela Station. Twenty-four tile panels: the pruning, the picking, the treading, the boats.');m.item(12.6,2,'canja',1);m.item(-12.6,-1.6,'cafe',1,1)},
 gente:[[914,'Station Master',-5.4,-2.2,.4,'Every panel on that wall is a week of the harvest. People miss their train reading them. I\'ve stopped apologizing.'],
  [913,'Grape Treader',6.6,-2.6,-.8,'We tread the grapes to an accordion. When the songs went quiet, we trod in silence for a week. The wine came out sad. You can taste it.'],
  [912,'Girl',3.6,4,-1.2,'The boats used to carry the barrels down to Ribera. Now they carry tourists. The tourists are louder than the barrels.'],
  [914,'Old Man',-7,3.4,1,'Up there, every wall was built by hand, stone on stone, no mortar. Count the terraces. Then thank somebody.']]});

/* Piodela: a aldeia de xisto na encosta, a caminho de Mondela */
aldeia({id:'piodela',nome:'Piodela',b:'r6b',c:'r6c',base:'r6',o:O_R6,piso:'pedra',np:[706,432],masc:83,esc:3,metal:'#6a7078',pedra:'#6a6460',mx:5.8,mz:-2.6,mry:-1.4,
 dito:'A village of dark stone folded into the hillside. Every door and window is painted the same blue, because the only shop only ever stocked one colour.',
 placaAntes:'Piodela. If you can\'t see it, you\'re looking straight at it.',placaE:'Ameep of Piodela. "The flock goes up in spring and comes down in autumn. The village counts the year by it."',
 mfala:'Ameep looks at you, looks at the statue, and looks at you again. It would like you to notice the resemblance.',
 deco(m){casasA(m,[[-9.4,-4.8],[9.4,-4.8],[-9.6,5.6],[9.4,5.6],[-5.2,-5]],{parede:'#5c5650',por:'#2f6fe0',telh:'#3a3a42',flor:0});
  if(Patrimonio.ativo)Povoacoes.muros(m.g);else for(const[x,z,w]of[[-7,2.2,8],[7.4,2.2,8],[-7,-1.8,6]])cx(w,.5,.4,cor('#4a4540'),x,.25,z+(z>0?.2:-.2)+(z>0?1.6:-.6),m.g);
  mesh(new T.CylinderGeometry(.6,.7,.6,12),cor('#4a4540'),4.4,.3,4.6,m.g);m.roda(4.4,4.6,.7,.6);
  m.arvs([[-13,-7,1,'p'],[13,8,1,'p'],[12.6,-7.2,1,'p'],[-12.8,8.2,1,'k'],[3.8,7.6,.9,'f']]);
  m.placa(2.4,10.6,'Piodela. Stone walls, stone roofs, stone streets. The doors are blue.');m.item(12.6,2,'canja',1);m.item(-12.6,1.6,'guia3',1,1)},
 gente:[[914,'Slater',-5.6,-2.6,.5,'Walls, roofs, steps, the bench you\'ll sit on. All the same stone, split by hand. From across the valley you can\'t see the village at all. That was the idea.'],
  [913,'Shopkeeper',6.4,3.6,-1,'My great-grandfather ordered blue paint once. It was all they sent. Nobody has asked for another colour since. I wouldn\'t know where to get one.'],
  [911,'Shepherd Boy',-4.2,3.6,1.2,'The Ameep go up the mountain when the snow melts. I go with them. They know the way better than I do, but I carry the lunch.'],
  [916,'Old Lady',7.6,-2.4,-.6,'When the lights go on at night, the whole hillside looks like someone spilled stars down it. People drive two hours to look. We just live here.']]});

/* Mertela: a aldeia branca da planície, com ninhos nas chaminés */
aldeia({id:'mertela',nome:'Mertela',b:'r10b',c:'r10c',base:'r10',o:O_R10,piso:'pedra',np:[652,724],masc:49,esc:1.9,metal:'#8a8f98',mx:-6,mz:-2.8,mry:.8,
 dito:'A white village in the plains, with a blue stripe round every house and a nest on every chimney.',
 placaAntes:'Mertela. Shade is on the left side of the street until noon. Then it moves.',placaE:'Storker of Mertela. "A nest on the chimney means the house will stand another year. No nest, no promises."',
 mfala:'Storker stands on one leg and watches the road. It has been doing this since before you arrived, and it will be doing it after you leave.',
 deco(m){const L=[[-9.4,-4.8],[9.4,-4.8],[-9.6,5.6],[9.4,5.6]];casasA(m,L,{parede:'#ffffff',por:'#2f6fe0',telh:'#c8452f'});
  for(const[x,z]of L){cx(3.66,.42,.05,cor('#2f6fe0'),x,.24,z+1.58,m.g);cx(.5,1.5,.5,cor('#ffffff'),x+1,3.4,z,m.g);mesh(new T.CylinderGeometry(.62,.4,.3,10),cor('#8a6a40',{roughness:1}),x+1,4.3,z,m.g)}
  mesh(new T.CylinderGeometry(.8,.9,.8,16),cor('#fffaf0'),-4.6,.4,4.6,m.g);m.roda(-4.6,4.6,.95,1);
  m.arvs([[-13,-7,1,'s'],[13,8,1,'s'],[12.6,-7.2,1,'e'],[-12.8,8.2,1,'s'],[4,7.6,.9,'e']]);
  m.placa(2.4,10.6,'Mertela. White against the heat, blue against the flies. That is what they say about the stripe.');m.item(12.6,2,'canja',2);m.item(-12.6,1.6,'cafe',1,1)},
 gente:[[913,'Whitewasher',-6.4,3.6,.9,'Every spring we paint every wall, lime and a brush on a long pole. White keeps the house cool. The blue stripe keeps the bad luck at ankle height.'],
  [914,'Old Man',6.6,-2.6,-.8,'Same pair on my chimney for eleven years. They leave in autumn and come back to the day. I have never lit a fire in that hearth, and I never will.'],
  [912,'Girl',4,3.6,-1.2,'They clack their beaks instead of singing. When the songs went, they didn\'t even notice. Clack, clack, clack. It was kind of nice.'],
  [914,'Baker',-6.8,-2.4,.6,'Bread here is made to last a week. On day five you put it in soup. On day seven it IS the soup.']]});

/* Luzia: a aldeia dos potes de barro, na estrada do sal */
aldeia({id:'luzia',nome:'Luzia',b:'r11b',c:'r11c',base:'r11',o:O_R11,chao:'areia',piso:'calc',np:[716,892],masc:171,esc:3.4,metal:'#9a7a8a',mx:5.6,mz:2.8,mry:-1,
 dito:'A fishing village on the lagoon. They catch with clay pots on a rope, and every chimney in the street is carved like lace.',
 placaAntes:'Luzia. Clay pots on the left are drying. Clay pots on the right are occupied.',placaE:'Polvinho of Luzia. "Leave it an empty pot and it will move in by morning. That is the whole trick, and we are not ashamed of it."',
 mfala:'Polvinho is sitting in a clay pot that is slightly too small for it. It has decorated the rim with shells. It will not be coming out.',
 deco(m){const L=[[-9.4,-4.8,'#2f6fe0'],[9.4,-4.8,'#f2b61e'],[-9.6,5.6,'#2f9a5a'],[9.4,5.6,'#2f6fe0']];casasA(m,L,{parede:'#ffffff',telh:'#e8e2d6'});
  /* chaminés rendilhadas */
  for(const[x,z]of L){cx(.5,1.1,.5,cor('#ffffff'),x-1,3.2,z,m.g);for(let i=0;i<3;i++)cx(.56-i*.12,.18,.56-i*.12,cor(i%2?'#e8e2d6':'#ffffff'),x-1,3.85+i*.18,z,m.g);mesh(new T.ConeGeometry(.2,.3,6),cor('#ffffff'),x-1,4.5,z,m.g)}
  /* potes de barro empilhados */
  for(const[x,z,n]of[[4.4,-4.4,6],[-4.6,5,5],[6,5.6,4]]){for(let i=0;i<n;i++){const p=mesh(new T.SphereGeometry(.26,10,8),cor('#c8683a',{roughness:.9}),x+(i%3)*.5-(i>2?.25:0),.24+(i>2?.42:0),z+(i%2)*.1,m.g);p.scale.y=1.15}m.roda(x+.5,z,.9,.6)}
  cx(2.4,.3,.9,cor('#2f6fe0'),-5.6,.15,-4.4,m.g);cx(2.3,.08,.8,cor('#ffffff'),-5.6,.32,-4.4,m.g);m.roda(-5.6,-4.4,1.2,.5);
  m.arvs([[-13,-7,1,'m'],[13,8,1,'m'],[12.6,-7.2,.9,'t'],[-12.8,8.2,1,'m'],[3.8,7.6,.9,'k']]);
  m.placa(2.4,10.6,'Luzia. Population: four hundred people and a number of Polvinho we have agreed not to count.');m.item(12.6,2,'canja',2);m.item(-12.6,1.6,'guia3',2,1)},
 gente:[[914,'Pot Fisher',3.4,-3.4,-.5,'Two hundred pots on one rope. No bait, no hook. You sink them in the evening and they move in overnight, happy as anything. We take a few and thank the rest.'],
  [914,'Chimney Carver',-6.4,3.2,.9,'A plain chimney means you were in a hurry. A lace one means you had a good year. Mine took nine days. I had a very good year.'],
  [911,'Boy',4.4,4,-1.2,'One of them stole my sandal and took it into a pot. I can see it in there. It\'s wearing it like a hat.'],
  [914,'Old Fisherman',-6.6,-2.2,.6,'When the tide goes out, the lagoon is a mile of mud and the boats lie down for a nap. So do we. You plan your day around the water here, not the clock.']]});

/* ===== INTERIORES: o castelo de Vimara e uma dúzia de casas onde se pode entrar, nas vilas e aldeias novas ===== */
MAPAS.casteloV=()=>{const m=sala('casteloV',{nome:'Vimara Castle',mus:'barcela',w:12,d:9,piso:'laje',sai:['vimara',14.2,-7.4,0],par:'#a9a296'}),g=m.g;
 for(const[x,c]of[[-4.4,'#b8262e'],[-1.5,'#2f7a44'],[1.5,'#b8262e'],[4.4,'#2f7a44']]){cx(1,2.4,.05,cor(c),x,2.6,-4.4,g);cx(.5,.5,.06,cor('#e8c860'),x,2.9,-4.36,g)}
 cx(3.4,.02,6.4,cor('#8a2a2a'),0,.012,.4,g);
 /* armaduras de cada lado */
 for(const x of[-4.9,4.9]){cx(.7,.3,.7,cor('#5a5248'),x,.15,-1.4,g);cx(.5,1,.3,cor('#9aa0aa',{metalness:.6,roughness:.4}),x,.9,-1.4,g);mesh(new T.SphereGeometry(.24,10,8),cor('#9aa0aa',{metalness:.6,roughness:.4}),x,1.62,-1.4,g);cx(.06,1.9,.06,cor('#6a5a48'),x+(x<0?.45:-.45),1,-1.4,g);m.roda(x,-1.4,.5,2)}
 /* mesa com o mapa das fronteiras */
 mesa(m,-3.2,1.6,2,1.1);cx(1.5,.02,.8,cor('#e9dcae'),-3.2,.93,1.6,g);
 /* a corda do sino, a subir por um buraco no teto */
 cx(.08,4.2,.08,cor('#c9a56a'),3.4,2.1,-3.4,g);mesh(new T.TorusGeometry(.16,.05,6,12),cor('#c9a56a'),3.4,1.1,-3.4,g);m.roda(3.4,-3.4,.3,2);
 if(f_().vim==2)brilhoQ(m,3.4,-3.4,'#ffd45a',()=>f_().vim>2,2.2);m.ativ.push({x:3.4,z:-2.7,f:()=>CENAS_.vimSino()});
 m.ativ.push({x:-3.2,z:2.5,t:'A map of the first border of Stella, drawn on hide. Somebody has corrected it in three different inks.'});m.ativ.push({x:-4.9,z:-.6,t:'A suit of armour for a Henrilord. It has four sleeves. Nobody alive knows how it was put on.'});
 return m.acaba()};
GENTE.casteloV=()=>[pes('cvS',914,'Bell Ringer',1.8,-2.6,.6,f_().vim>=3?'I ring it twice now. Once for the town, once for him.':'I ring the bell at dawn. There was a tune that went with it. I had it for fifty years, and then one morning I didn\'t. The rope still works. The rope always works.'),
 pes('cvG',914,'Keeper of the Castle',-1.6,.6,-.8,'They say Stella began in this hall. One border, drawn once, and then everybody went home to dinner. That is the part I like.')];
NPOS.casteloV=NPOS.vimara;
casaDe('vimara',-12.6,8.6,'casaVm1','Stonecutter\'s House','barcela','#7a5a3c','A row of chisels, smallest to largest. The smallest is worn down to the size of a nail.',913,'Stonecutter\'s Wife','He talks to the granite before he cuts it. I asked what it says back. He said, "Mostly no."');
casaDe('vimara',-5.8,-7.4,'casaVm2','Guard House','barcela','#b8262e','A duty roster. Every night for a month reads: "Watch the statue." Every morning reads: "Missed it."',914,'Off-Duty Guard','A month of night shifts and I never saw it move. I blinked ONE time. I\'m sure that was when.');
casaDe('aveira',-6.6,9.4,'casaAv1','Boatwoman\'s House','ondaria','#e58a8a','Paint pots in every colour, and a sketch for a new prow panel. It shows a very small Trainer and a very large Wodive.',916,'Boat Painter\'s Mother','Every boat here has a painting on the prow, and every painting is a joke about the owner. Mine has been the same joke for thirty years. It\'s still true.',3.2);
casaDe('aveira',5.4,-8.6,'casaAv2','Sweet Kitchen','ondaria','#f0c04a','A copper pan of egg yolks and sugar, and a tray of wafer shells shaped like shells, fish and little barrels.',913,'Sweet Maker','The nuns invented these to use up yolks. They used the whites to starch their collars. Nothing wasted. That\'s Aveira all over.',3.2);
casaDe('alcoba',12.6,9.2,'casaAl1','Cook\'s House','obela','#2f6fe0','A recipe written in a very careful hand: "Feeds ninety. Halve it for guests. Never halve the garlic."',914,'Cook\'s Husband','She cooks for ninety monks. Then she comes home and asks what\'s for dinner. I\'ve learned to have an answer.');
casaDe('alcoba',7.4,9.2,'casaAl2','Pilgrims\' Hostel','obela','#c8452f','A guest book. Every entry ends the same way: "My feet hurt. It was worth it."',916,'Hostel Keeper','They come in limping and go out singing. Well. They used to go out singing. Now they go out humming and looking annoyed.');
casaDe('estela',-9.4,-4.8,'casaEs','Farmer\'s House','caminho','#2f8a5a','A calendar of tides, pinned next to a calendar of cabbages. Somebody has drawn lines between the two.',912,'Farmer\'s Daughter','Dad says the sea and the field are one farm with a wall of sand in the middle. He says it every single dinner.',3.1);
casaDe('pinhela',9.4,-4.8,'casaPi','Treader\'s House','dourin','#7a2f4a','A pair of very purple boots by the door. They are not boots. They are feet-shaped stains on the floor.',914,'Accordion Player','I play while they tread. Slow tune, slow wine. Fast tune, and somebody falls over. It\'s a responsibility.',3.1);
casaDe('piodela',-9.4,-4.8,'casaPd','Slater\'s House','caminho','#2f6fe0','The walls are stone, the floor is stone, the shelf is stone. The cushion is also quite firm.',916,'Slater\'s Mother','Cool in summer, warm in winter, and it will still be standing when your grandchildren have grandchildren. You don\'t get that from brick.',3.1);
casaDe('mertela',9.4,-4.8,'casaMe','Whitewasher\'s House','almenda','#2f6fe0','A bucket of lime and a brush on a pole twice as tall as the door. It has to be carried in sideways.',914,'Whitewasher\'s Husband','You know it\'s spring when your wife is on the roof with a brush and the whole street smells of lime. I hold the ladder. It\'s a good marriage.',3.1);
casaDe('luzia',-9.4,-4.8,'casaLu','Pot Fisher\'s House','algaria','#2f6fe0','A clay pot on the kitchen table with a note: "Occupied. Do not move. He knows where we live."',913,'Pot Fisher\'s Wife','One moved into the flour jar last winter. We bought a new flour jar. It seemed rude to argue.',3.1);

/* ===== TRASMONTE: o Cabeçouro que perdeu a máscara =====
   Depois do ginásio. Um Cabeçouro shiny sem máscara esconde a cara na vila; a máscara está meio enterrada na neve do Snow Pass.
   Devolvida a máscara, ele junta-se à equipa. Passos: f.cab 0 (por começar) 1 (procurar) 2 (máscara na mão) 3 (feito) */
function cabecouroNu(o){const K=16000,P0=un(o.p,Int16Array),N0=un(o.n,Int8Array),C0=un(o.c,Uint8Array),M0=un(o.m,Uint8Array),W0=un(o.w,Uint8Array),I0=un(o.i,Uint16Array);
 const P=Array.from(P0,v=>v/K),N=Array.from(N0),C=Array.from(C0),M=Array.from(M0),W=Array.from(W0),I=[],sh=EXTRA.s[190],mt=[M[0],M[1],M[2],255];
 /* o corpo fica, já nas cores shiny; a máscara, os cornos e a coleira saem */
 for(let i=0;i<C.length/3;i++){let m=1e9,j=0;for(let k=0;k<sh.length;k++){const c=sh[k],d=(c[0]-C[i*3])**2+(c[1]-C[i*3+1])**2+(c[2]-C[i*3+2])**2;if(d<m){m=d;j=k}}const c=sh[j];for(let k=0;k<3;k++)C[i*3+k]=cl(c[3+k]+(C[i*3+k]-c[k])*.8,0,255)}
 for(let t=0;t<I0.length;t+=3){const a=I0[t],b=I0[t+1],c=I0[t+2];if(Math.max(P[a*3+1],P[b*3+1],P[c*3+1])>.3)continue;I.push(a,b,c)}
 const eli=(cx,cy,cz,rx,ry,rz,cor,o={})=>{const U=o.u||12,V=o.v||8,b=P.length/3,ca=Math.cos(o.rz||0),sa=Math.sin(o.rz||0),cb=Math.cos(o.rx||0),sb=Math.sin(o.rx||0);for(let v=0;v<=V;v++){const t=v/V*Math.PI,st=Math.sin(t),ct=Math.cos(t);for(let u=0;u<=U;u++){const f=u/U*2*Math.PI;let x=Math.cos(f)*st,y=ct,z=Math.sin(f)*st,nx=x/rx,ny=y/ry,nz=z/rz;x*=rx;y*=ry*(o.pico&&y>0?1+o.pico*(1-st):1);z*=rz;
    let x1=x*ca-y*sa,y1=x*sa+y*ca;x=x1;y=y1;x1=nx*ca-ny*sa;y1=nx*sa+ny*ca;nx=x1;ny=y1;let y2=y*cb-z*sb,z2=y*sb+z*cb;y=y2;z=z2;y2=ny*cb-nz*sb;z2=ny*sb+nz*cb;ny=y2;nz=z2;const L=Math.hypot(nx,ny,nz)||1;
    P.push(cx+x,cy+y,cz+z);N.push(Math.round(nx/L*127),Math.round(ny/L*127),Math.round(nz/L*127));C.push(...cor);W.push(0,0,0,255);M.push(...mt)}}
   for(let v=0;v<V;v++)for(let u=0;u<U;u++){const a=b+v*(U+1)+u,c=a+U+1;I.push(a,a+1,c,a+1,c+1,c)}};
 const G=[96,96,96],GE=[82,82,82],CL=[204,204,204],RO=[192,172,168],ES=[36,36,36];
 eli(0,.345,0,.105,.07,.095,G);                         /* pescoço */
 eli(0,.56,.01,.25,.215,.215,G,{u:18,v:12});             /* cabeça */
 eli(0,.5,.185,.115,.07,.07,CL,{u:14});                  /* focinho */
 for(const s of[-1,1]){eli(s*.045,.512,.25,.02,.012,.012,ES,{u:8,v:5,rz:s*.5});            /* narinas */
  eli(s*.145,.775,.0,.04,.055,.04,CL,{u:8,v:6,rz:-s*.35,pico:.5});                        /* corninhos */
  eli(s*.36,.6,-.01,.15,.05,.08,GE,{u:10,v:6,rz:s*.16});eli(s*.365,.588,.012,.12,.03,.062,RO,{u:10,v:6,rz:s*.16}); /* orelhas caídas */
  eli(s*.118,.6,.196,.034,.044,.02,[62,100,200],{u:10,v:6});eli(s*.118,.612,.203,.031,.03,.017,[34,40,82],{u:10,v:6});eli(s*.126,.622,.214,.011,.011,.008,[255,255,255],{u:6,v:4})} /* olhos azuis */
 eli(-.02,.745,.13,.09,.045,.06,GE,{u:10,v:6,rx:.5});eli(.05,.73,.15,.05,.04,.04,GE,{u:8,v:5,rx:.5}); /* franja */
 return{p:Int16Array.from(P,v=>Math.round(v*K)),n:Int8Array.from(N),c:Uint8Array.from(C),m:Uint8Array.from(M),w:Uint8Array.from(W),i:Uint16Array.from(I)}}
/* só a máscara, já nas cores shiny, pousada no chão */
function cabecouroMasc(o){const K=16000,P0=un(o.p,Int16Array),N0=un(o.n,Int8Array),C0=un(o.c,Uint8Array),M0=un(o.m,Uint8Array),I0=un(o.i,Uint16Array),sh=EXTRA.s[190],P=[],N=[],C=[],M=[],W=[],I=[],mp={};
 const v=i=>{if(mp[i]!=null)return mp[i];let m=1e9,j=0;for(let k=0;k<sh.length;k++){const c=sh[k],d=(c[0]-C0[i*3])**2+(c[1]-C0[i*3+1])**2+(c[2]-C0[i*3+2])**2;if(d<m){m=d;j=k}}const c=sh[j];P.push(P0[i*3],P0[i*3+1]-Math.round(.355*K),P0[i*3+2]);N.push(N0[i*3],N0[i*3+1],N0[i*3+2]);for(let k=0;k<3;k++)C.push(cl(c[3+k]+(C0[i*3+k]-c[k])*.8,0,255));M.push(M0[i*4],M0[i*4+1],M0[i*4+2],M0[i*4+3]);W.push(0,0,0,0);return mp[i]=P.length/3-1};
 for(let t=0;t<I0.length;t+=3){const a=I0[t],b=I0[t+1],c=I0[t+2];if(Math.min(P0[a*3+1],P0[b*3+1],P0[c*3+1])<.352*K)continue;I.push(v(a),v(b),v(c))}
 return{p:Int16Array.from(P),n:Int8Array.from(N),c:Uint8Array.from(C),m:Uint8Array.from(M),w:Uint8Array.from(W),i:Uint16Array.from(I)}}
VARG[290]=[190,[],1,cabecouroNu];RG[290]=RG[190];EXTRA.t[290]=EXTRA.t[190];VARG[291]=[190,[],1,cabecouroMasc];RG[291]=0;EXTRA.t[291]=EXTRA.t[190]*.7;
{const G0=GENTE.trasmonte,CX=-6,CZ=8;
 const juntaCab=async()=>{const lv=cl(Math.max(...J.eq.map(m=>m.l))-3,22,70),d=cria(190,lv,{s:1,iv:20,onde:'Trasmonte'});d.mascara=J.fl.mascara;const nova=J.dx[190]!=2;J.dx[190]=2;if(nova&&J.fl.dex)await mostraDex(d);if(J.eq.length<6)J.eq.push(d);else J.cx.push(d);som.fx('captou');await fala('',J.eq.includes(d)?'Cabeçouro joined your team!':'Your team is full. Cabeçouro was sent to the Box.')};
 CENAS_.cabFala=async()=>{const f=f_();
  if(!f.cab){await fala('','A small grey Stellamon is crouched in the grass with both hooves over its face. The bell on its tail is trembling.');await fala('Festival Girl','That\'s a Cabeçouro. I\'ve never seen one that colour. I\'ve never seen one without its head on, either.');await fala('Festival Girl','The wind took its mask on the last night of the festival. Straight over the roofs and up toward Snow Pass. It hasn\'t looked at anybody since.');await fala('Festival Girl','Without the mask it isn\'t brave. Without the mask it\'s just small.');f.cab=1;await MUNDO.esquece('r5');aviso('Find three mask pieces on Snow Pass','sim');grava();return MUNDO.refaz()}
  if(f.cab==1)return fala('','It peeks at you between its hooves, sees you looking, and hides again.');
  if(f.cab==2){if(!await Jornadas.oficina())return;await CENA(async()=>{const n=MUNDO.npc('cabS'),a=n?.a;await fala('','You hold out the mask. The ringing stops.');if(a){a.ry=(a.ry||0)+PI;await esp(700)}await fala('','It takes the mask in both hooves, turns its back on you, and wriggles for a while.');const x=a?a.x:CX,z=a?a.z:CZ;MUNDO.tiraNpc('cabS');som.fx('abre');part(x,.6,z,{f:3,s:.3,s1:2.4,c:'#fff',v:.4});await MUNDO.poeNpc({k:'cabM',id:190,shiny:1+4*f.mascara,n:'Cabeçouro',x,z,ry:0});som.cria(190);await anda(A_('cabM'),-6,5,2);await anda(A_('cabM'),-4.8,4,2);await anda(A_('cabM'),-6,7.6,2);await fala('','Cabeçouro turns around very slowly, chin up, horns high. It is now the bravest Stellamon in Trasmonte, and it would like everyone to know.');await fala('Festival Girl','There he is. Look at that walk.');await fala('','It stomps up to you, rings its bell once, and stands next to your foot. It is not asking.');MUNDO.tiraNpc('cabM')});await juntaCab();f.cab=3;grava();return MUNDO.refaz()}};
 GENTE.trasmonte=()=>{const f=f_(),L=G0();if(J.ins<3)return L;
  if((f.cab||0)<3)L.push({k:'cabS',id:290,n:'Cabeçouro',x:CX,z:CZ,ry:PI,q:()=>!f.cab||f.cab==2,f:()=>CENAS_.cabFala()});
  L.push({k:'cabG',id:912,n:'Festival Girl',x:CX+1.5,z:CZ+.5,ry:-1.2,q:()=>!f.cab,f:()=>f.cab==3?fala('Festival Girl','It walked past the whole festival with its chin up. I think it was showing you off.'):f.cab==2?fala('Festival Girl','Olímpio is here. Show the pieces to our little friend!'):f.cab==1?fala('Festival Girl','Snow Pass is east of here, past the gate. Look for horns sticking out of a drift.'):CENAS_.cabFala()});return L};
 /* a máscara, meio enterrada num monte de neve */
 const R0=MAPAS.r5;MAPAS.r5=()=>{const m=R0();if(typeof J=='undefined'||!J||!J.fl||J.fl.cab!=1)return m;
  Jornadas.fragmentos(m);return m}}

/* Edgar: saiu da Liga quando o Vasco chegou e ficou em Estela. Uma desforra por dia, depois do campeão */
FORTE('edg','Edgar',926,'estela',-2.6,2.6,.5,[[196,0],[51,0],[181,0],[110,1],[78,1],[130,2]],{arena:'serra',
 antes:'They gave my room at the League to a sailor! Fine. I\'ve crossed two deserts and a swamp. I can cross a beach.',outra:'You again! Good. The dunes are lovely, but they don\'t fight back.',
 pergunta:'Loser does the winner\'s laundry! Kidding! Mostly! Battle?',nao:'Then I\'ll go and look at the sea. It\'s the only thing here I haven\'t walked across.',
 fim:'HA! That\'s an adventure!',ganhou:'I\'m putting you in my book. You\'re going to be taller in it.',ganhouN:'Another chapter! At this rate you get your own book.',
 amanha:['One battle a day. My boots need to dry.','Tomorrow! I\'m writing today\'s battle down while I still remember it my way.','Come back tomorrow. The wind stole my hat and I have to go and argue with it.']});
