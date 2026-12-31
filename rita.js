/* três lutas contra a Rita ao longo da história. O Lazitty nunca evolui. Perder não manda para a Healing House: ela cura a equipa e a história segue. */
const RITA_L={
 1:{eq:[[28,17],[52,16]],mus:'treinador',din:600,
  antes:['Wait. Before you go in.','Cardy has been practicing on the grapes. I\'d like to see what it does to something that fights back.'],
  ganhou:['Huh. So that\'s what losing feels like. I\'m writing it down.','Go on. Ferreirinha won\'t be this polite about it.'],
  perdeu:['I won? I won. Don\'t tell Cardy, it\'ll be unbearable.','Here, let me patch them up. You have a Gym to get through.']},
 2:{eq:[[28,38],[53,37],[84,37],[109,36]],mus:'treinador',din:2200,
  antes:['The sea is flat, the Gym is right there, and you look far too calm.','I have four now. One of them is still warm from the forest. Humor me.'],
  ganhou:['Four against you, and it still wasn\'t enough. I\'m not annoyed. I\'m taking notes, angrily.','Tomé rides waves for a living. Don\'t let him talk you into the water.'],
  perdeu:['That\'s one for me. I\'m going to be insufferable for an hour, at least.','Hold still. They\'ll be fine in a minute. Then go and win the one that counts.']},
 3:{eq:[[28,54],[53,53],[84,53],[110,53],[189,52],[82,52]],mus:'mestre',din:5400,
  antes:['You\'re not walking up that road yet.','Everyone up there is going to throw six at you. I want to be the first one who does, and I want you to remember it was me.','Lazitty stays the way it is. Don\'t say a word about it.'],
  ganhou:['Six. All of them. And Lazitty didn\'t even pretend to try.','Okay. You\'re ready. I knew that already, but I wanted to see it.','Go. I\'ll be in the front row.'],
  perdeu:['I beat you. Right before the League. This is the worst timing I\'ve ever had.','Sit down. I\'m healing all of them, and then you\'re going up that road anyway.','You\'re ready. One bad afternoon doesn\'t change that.']}};
async function ritaLuta(n){const f=f_(),L=RITA_L[n],j=MUNDO.jg;if(f['rL'+n])return;
 let r=null;try{r=await MUNDO.poeNpc({k:'rLuta',id:903,n:'Rita',x:j.x+1.3,z:j.z+.6,ry:-PI/2})}catch(e){}
 try{r?.a?.vira(j.x,j.z);j.vira?.(j.x+1.3,j.z+.6)}catch(e){}
 for(const t of L.antes)await fala('Rita',t);
 const eq=L.eq.map(([id,l])=>cria(id,l,{iv:n==3?22:16,s:id==84?shinyDe('Rita',83):id==110||id==109?shinyDe('Rita',109):0}));
 const v=await combate({tipo:'treinador',nome:'Rita',titulo:'Stellamon Trainer',gente:[903],eq,mus:L.mus,din:L.din,ia:n==3?.85:.78,entra:false,fim:''});
 f['rL'+n]=v=='perdeu'?2:1;curaT();try{MUNDO.musica()}catch(e){}
 for(const t of L[v=='perdeu'?'perdeu':'ganhou'])await fala('Rita',t);
 try{MUNDO.tiraNpc('rLuta')}catch(e){}if(typeof grava=='function')grava()}
/* onde cada luta acontece: à porta do ginásio de Dourin, à porta do de Ondaria, e à saída de Algaria para a Victory Road */
for(const[mapa,alvo,n,cond]of[['dourin','ginD',1,f=>f.vindima],['ondaria','ginO',2,f=>f.rToad],['algaria','vitoria',3,f=>f.ag]]){const b=BLOQ[mapa];BLOQ[mapa]=p=>{const f=f_();if(p.m==alvo&&cond(f)&&!f['rL'+n]){const antes=b?.(p);return antes||(()=>ritaLuta(n))}return b?b(p):null}}
