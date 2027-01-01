/* ---------- Stellamon: A Sky of Memories. A Rita e o Justa ----------
   Duas noites só para os dois: as termas de Jurela, a meio do jogo, e a véspera da Liga. Cada uma acontece uma vez, ao chegar. */
(()=>{const S=S2,{traz,cena,sai,JS}=S.u;
/* sentados lado a lado, virados para a câmara */
const senta=(a,x,z,l,y)=>{a.poe(x,z,l*-.16);a.dy=y;a.pose={pe:[-1.42,.1],ar:[-.5,0,-.12],al:[-.5,0,.12],hd:[0,l*-.35,l*-.06]}};
const noite=async(k,x,z,y,f)=>{const j=JS();await cortina(1,.5);f_()[k]=1;ceu('noite');MUNDO.semSeg=1;for(const n of[...MUNDO.npcs])if(n.a&&Math.hypot(n.a.x-x,n.a.z-z)<3.6)MUNDO.tiraNpc(n.k);j.poe(x+.4,z,0);const r=await traz('rtN',903,'Rita',-.8,0);senta(j,x+.42,z,1,y);senta(r,x-.42,z,-1,y);const q=y+.4,P=(a,b,d,h=1.15,t=.72)=>[[x+a,h+q,z+d],[x+b,t+q,z]];S.filme.corta(...P(1.3,0,4.4,1.5,.8),36);S.filme.move(...P(.5,0,3.5,1.2,.75),32,7);som.toca('ternura');await cortina(0,.7);
 const S0=MAPA.sinc,vp=S0.filter(q=>!/s1:1\.4,c:'#ffffff'/.test(String(q)));MAPA.sinc=vp;/* o vapor da fonte não tapa as caras */
 try{const fim=await f(r,j,P);await cortina(1,.35);for(const a of[j,r]){a.dy=0;a.pose=null}const zz=y>0?z-1:z;j.poe(x+.5,zz,-PI/2);r.poe(x-.5,zz,PI/2);S.filme.corta([x+.7,1.5,zz+(y>0?3.4:2.7)],[x,1.2,zz],32);await cortina(0,.35);await S.abraco(j,r,2.6);await legenda(fim,3600)}finally{MAPA.sinc=S0;j.dy=0;j.pose=null;MUNDO.semSeg=0}
 curaT();await cortina(1,.6);S.filme.fim();sai('rtN');ceu(MAPA.luz);MUNDO.musica();await cortina(0,.5)};
const junta=(id,se,f)=>{const a=CHEGA[id];CHEGA[id]=()=>a?.()||(se(f_())?async()=>{try{await cena(f)}finally{S.filme.fim();sai('rtN');await MUNDO.refaz();grava()}}:null)};
junta('jurela',f=>f.lin&&!f.rtJ&&!f.fim2,()=>noite('rtJ',-12.4,3.05,.1,async(r,j,P)=>{
 await legenda('Jurela, after dark. André had got Rita out of 1996, as promised.',3200);
 await fala('Rita','Put your feet in. It\'s like soup.');
 await fala('Justa','Where are your shoes?');
 await fala('Rita','I had them in Monsara.');
 await fala('Rita','I finished the guest book. All four hundred. I kept getting to "back Sunday" and thinking about you getting off at the wrong stop.');
 await fala('Justa','That was one time.');
 await fala('Rita','It was four times. And you ran the rest of the way, every time. I could hear you coming from the corner.');
 await pausa(.6);S.filme.move(...P(-.3,0,2.7),30,5);
 await fala('Rita','I bought a mug. It says "I WAS WARM IN JURELA". It\'s mine, but you can have it on Tuesdays.');
 return'They stayed until the lamps went out and their fingers had gone wrinkly.'}));
junta('liga',f=>f.qui&&!f.fim2&&!f.rtL,()=>noite('rtL',-9.5,7.6,-.4,async(r,j,P)=>{
 await legenda('Star Summit, the night before. Somebody had brought a blanket.',3200);
 await fala('Rita','You can\'t sleep either.');
 await fala('Justa','No.');
 await fala('Rita','Look. Over the hill. It walks past at about this time. I\'ve been waving.');
 /* agora vê-se mesmo passar */const ur=await S.filme.ursaCeu(-22,21,-44,10,1.2);S.filme.move([-9.5,.8,11.4],[-10.5,9.5,-14],50,2.6);await pausa(3.6);S.filme.move(...P(-.3,0,2.8),30,2.6);await pausa(1.4);ur.tira();
 await fala('Rita','I was proud of you before all this, you know. I was proud of you when you couldn\'t get into the shop in Vianela, because the door said "pull".');
 await fala('Justa','It was stiff.');
 await fala('Rita','It said "pull", Justa.');
 await fala('Rita','Win or lose, I get the big slice of cake. Come on. Bed.');
 return'In the morning, everybody on the team was as good as new.'}));
})();
