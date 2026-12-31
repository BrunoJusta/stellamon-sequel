/* Estados alc e chv mantêm o significado das gravações anteriores. */
const Historias=(()=>{
 const f=()=>J.fl;
 const sinais=['Rose','Sword','Veil'];
 const notas=[392,493.88,440,587.33];
 const melodia=n=>notas.slice(0,n).forEach((hz,i)=>som.notaMemoria(hz,.45,i*.43));
 const perto=(x,z)=>Math.hypot(jus().x-x,jus().z-z);
 const brilha=(x,z,c)=>{for(let i=0;i<12;i++)part(x+Math.sin(i)*.45,.15,z+Math.cos(i)*.45,{vy:.9,v:1.55,c,s:.15,f:1,t:-i*.05})};
 function flor(m,x,z){
  const g=new T.Group();g.position.set(x,0,z);m.c.add(g);
  cx(.03,.24,.03,cor('#4c8756'),0,.12,0,g);
  for(let i=0;i<5;i++)mesh(new T.IcosahedronGeometry(.076,0),cor('#fff9eb'),Math.sin(i*1.257)*.089,.24,Math.cos(i*1.257)*.089,g);
  mesh(new T.IcosahedronGeometry(.055,0),cor('#faba45'),0,.29,0,g);return g;
 }
 function jardim(m){
  if(f().alc>=3){
   for(let i=0;i<54;i++){const a=i*2.4,r=2.1+i%6*.34;flor(m,-13.6+Math.cos(a)*r,7.7+Math.sin(a)*r*.77)}
  }else if(f().alc===1){
   ALC.forEach(([x,z],i)=>{
    brilhoQ(m,x,z,'#fee291',()=>f()['alc'+i]);flor(m,x,z);
    m.ativ.push({x,z,f:()=>memoria(i)});
   });
   if(!f().alc0){
    const trilho=[[-15.4,7.4],[-16.4,8.5],[-14.8,10.6],[-12.6,10.7]];
    for(let i=1;i<trilho.length;i++){
     const [x,z]=trilho[i];brilhoQ(m,x,z,'#fffbea',()=>f().alc0||f().rastoRosa!==i);
     m.ativ.push({x,z,f:async()=>{
      if(f().alc0||f().rastoRosa!==i)return fala('','A petal, almost transparent.');
      brilha(x,z,'#fffac7');som.notaMemoria(notas[i],.5);
      if(i===3){await fala('','A memory surfaces. He laid his sword on the grass so the two of them could dance. The blade left a line in the lawn.');return recolhe(0)}
      f().rastoRosa=i+1;grava();
     }});
    }
   }
  }
 }
 async function recolhe(i){
  f()['alc'+i]=1;som.fx('item');aviso(alcN()+' of 3 memories','sim');grava();
  if(alcN()===3)await fala('','Three white flowers. Take them to Inesvéu on her plinth.');
 }
 async function memoria(i){
  if(f()['alc'+i])return fala('',sinais[i]+' · The memory is safe.');
  const tela=ren.domElement,anterior=tela.style.filter;
  try{
   tela.style.filter='sepia(.46) saturate(.68)';
   const [x,z]=ALC[i];brilha(x,z,'#ffdc84');
   if(i===0){
    await fala('','A white rose. An inscription reads “Where she walked, petals stayed.” Follow the lights around the garden.');
    if(!f().rastoRosa){
     f().rastoRosa=1;grava();
     await CENA(async()=>{
      const eco=await pele(195);MAPA.c.add(eco.o);eco.poe(x,z);(MUNDO.extra??=[]).push(eco);
      try{await anda(eco,-16.4,8.5,1.9);brilha(eco.x,eco.z,'#ffffff')}
      finally{MUNDO.extra=MUNDO.extra.filter(a=>a!==eco);eco.tira()}
     });
    }
    return;
   }
   if(i===1){
    await fala('','A broken blade under the flower. In its reflection a blue cloak raises a sword. The night of the raid begins again.');
    const r=await combate({tipo:'selvagem',eq:[cria(196,42,{s:0})],mus:'ordem',arena:'noite',semCaptura:'This is a reflection.'});
    if(r==='perdeu')return MUNDO.derrota();
    if(r!=='ganhou')return;
    await fala('','Across the cloister she called, “Go. I will still be here.” He went to the gate without looking back.');
   }else{
    if(!f().janela||f().janela.join()!=='1,2,0'){
     f().janela??=[2,1,0];
     await fala('','The flower opens a way into the west chapel. The sword stood guard, the veil waited in the middle and a rose grew at the end. Turn the glass to restore the memory.');
     return MUNDO.vai('capelaAlc',0,2.4,PI);
    }
    await fala('','In the coloured light you see two hands tying a knot. Three flowers meant “come home”. Only her thread made the message true.');
   }
   await recolhe(i);
  }finally{tela.style.filter=anterior}
 }
 async function guardiao(){
  if(f().dueloAlc)return true;
  await fala('','The thread is caught in your sleeve. Hold your ground until Pedrocru sees it. Bring his strength down to half.');
  const r=await combate({tipo:'selvagem',eq:[cria(196,45,{s:0})],mus:'lenda',arena:'castelo',lenda:1,veu:true,semCaptura:'He is still on duty.'});
  if(r==='perdeu')await MUNDO.derrota();
  if(r!=='veu')return false;
  f().dueloAlc=1;grava();return true;
 }
 async function regresso(a,x,z){
  await anda(a,x,z,3);flor(MAPA,x,z);brilha(x,z,'#fff7cd');
 }
 async function convite(n){
  if(!J.it.promessa){J.it.promessa=1;grava();await fala('','You received Eternal Promise. With both guardians on your team, each takes 10% less direct damage.')}
  if(temL(n))return fala('','Two shadows still meet here at dusk, even when their owners are far away.');
  if(await fala('',B[n][0]+' offers a friendly challenge. Invite this guardian to travel with you?',{esc:['Challenge','Later']})!==0)return;
  await lendaC(n,48,{arena:'castelo',s:0});grava();
 }
 const relatos=[
  ['tm2','Granny','I saw a green shape on the roofs. It stopped at every chimney to listen.'],
  ['tm4','Bell Maker','Tracks in the snow under my window. Two feet. I heard tapping from below the floor.'],
  ['tm3','Boy','He’s my friend! He brings me keys. He only comes out after dark.']
 ];
 const vistos=()=>relatos.filter(([k])=>f()['vi_'+k]).length;
 function testemunhas(L){
  if(f().chv!==1)return L;
  for(const [k,n,t] of relatos){
   const a=L.find(q=>q.k===k);if(!a)continue;
   a.civil=false;a.ronda=0;a.q=()=>!f()['vi_'+k];
   a.f=async()=>{await fala(n,t);f()['vi_'+k]=1;grava();if(vistos()===3)aviso('Return to Serafim','sim')};
  }
  return L;
 }
 // A vigília é local a Trasmonte. Não se altera a noite da história.
 const trilho=[[6.2,3],[3.6,3],[.6,3],[-2.8,3],[-5.8,3],[-8.5,3],[-10.6,1.3]];
 async function vigilia(){
  const m=MAPA;
  if(m.vigia)return fala('Locksmith Serafim','Walk west. Stand still when it looks back.');
  if(await fala('Locksmith Serafim','Wait for night? Follow the green trail west. Freeze when it turns. If you lose it, come back to me.',{esc:['Wait','Later']})!==0)return;
  const a=await pele(165,{shiny:1});a.poe(...trilho[0],-PI/2);m.c.add(a.o);ceu('noite');m.vigia=true;
  const pegadas=[];
  for(let i=0;i<trilho.length-1;i++){
   const [x,z]=trilho[i],[u,v]=trilho[i+1];
   for(let j=0;j<6;j++){
    const p=mesh(new T.CircleGeometry(.099,8),new T.MeshBasicMaterial({color:'#99ffbf'}),le(x,u,j/6),.055,le(z,v,j/6)+.11*(j%2?1:-1),m.c);
    p.rotation.x=-PI/2;p.visible=false;pegadas.push(p);
   }
  }
  let etapa=1,pausa=0,ultimo=0;
  function fim(){
   m.c.removeEventListener('removed',fim);m.vigia=false;m.sinc=m.sinc.filter(q=>q!==passo);a.tira();
   for(const p of pegadas){m.c.remove(p);p.geometry.dispose();p.material.dispose()}
   if(m===MAPA)ceu(f().noite?'noite':m.luz);
   removeEventListener('keydown',cancelar);
  }
  function cancelar(e){if(e.key==='Escape'&&m===MAPA&&!BAT&&!CUT.on)fim()}
  function passo(dt){
   if(m!==MAPA||!m.c.parent){fim();return}
   if(CUT.on||BAT||topoP()||MUNDO.ocup)return;
   const d=perto(a.x,a.z);a.up(dt);
   if(d>11){fim();aviso('Trail lost. Return to Serafim.','x');return}
   if(pausa>0){
    pausa-=dt;a.vira(jus().x,jus().z);
    if(pausa<1.1&&jus().v>.1){fim();aviso('Spotted! Speak to Serafim to retry.','x')}
    return;
   }
   if(d>4.8){a.v=0;return}
   if(etapa===trilho.length){
    a.v=0;
    if(d<2.1){fim();f().passagem=1;grava();aviso('Inspect the green hatch.','sim')}
    return;
   }
   const [x,z]=trilho[etapa],q=Math.hypot(a.x-x,a.z-z);
   a.vira(x,z);a.v=1.95;
   const k=Math.min(1,dt*1.95/(q||1));a.poe(le(a.x,x,k),le(a.z,z,k));
   while(ultimo<pegadas.length&&Math.hypot(pegadas[ultimo].position.x-a.x,pegadas[ultimo].position.z-a.z)<.65)pegadas[ultimo++].visible=true;
   if(q<.11){
    if(etapa===2||etapa===4){a.v=0;pausa=2.1;aviso('Freeze!','x');som.fx('alerta')}
    etapa++;
   }
  }
  m.c.addEventListener('removed',fim);m.sinc.push(passo);addEventListener('keydown',cancelar);
  aviso('Follow the green tracks. Stop when it turns.','sim');
 }
 async function serafim(){
  const n='Locksmith Serafim',F=f();
  if(F.chv===3)return fala(n,'I stopped locking the shop. Every morning there’s a little green scale on the doorstep.');
  if(!F.chv){
   await fala(n,'Every lock in town opens by morning. Nothing stolen. Last night I heard a knock. From UNDER my bench.');
   await fala(n,'Ask Granny, the Bell Maker and the boy by the benches. Examine the open locks to the west, east and south.');
   F.chv=1;grava();return vRefaz('trasmonte');
  }
  if(F.chv===1){
   if(vistos()<3||chvN()<3)return fala(n,'Ask Granny, the Bell Maker and the boy. Check the locks west, east and south. '+vistos()+'/3 witnesses · '+chvN()+'/3 locks.');
   if(F.passagem)return fala(n,'The green hatch is west of the bonfire. Lift it and look below.');
   return vigilia();
  }
  await fala(n,'It opened every door in town trying to find that little voice. Now it keeps looking in your bag. I think it wants to come along.');
  const v=await combate({tipo:'selvagem',eq:[cria(165,27,{iv:20,s:1})],mus:'selvagem',entra:false,lenda:1});
  if(v==='perdeu')return MUNDO.derrota();
  if(v!=='captou'){curaT();return fala(n,'It’s under my workbench. Come back when you’re ready.')}
  F.chv=3;grava();await fala(n,'Take it to the sealed doors near the bonfire and the cloister. Some doors just need asking.');
  await vRefaz('trasmonte');
 }
 function alcapao(m){
  const [x,z]=trilho.at(-1),g=new T.Group();g.position.set(x,.04,z);m.c.add(g);
  for(let i=-2;i<=2;i++)cx(.27,.055,1.14,cor(i%2?'#69503f':'#906844'),i*.28,0,0,g);
  cx(1.38,.06,.12,cor('#67deb2'),0,.036,.25,g);
  const visivel=()=>!!f().passagem&&f().chv===1;
  g.visible=visivel();brilhoQ(m,x,z,'#78ffac',()=>!visivel());
  const alvo={x,z,f:()=>MUNDO.vai('oficinaChv',0,2.4,PI)};
  m.sinc.push(()=>{
   g.visible=visivel();
   if(g.visible&&!m.ativ.includes(alvo))m.ativ.push(alvo);
  });
 }
 MAPAS.oficinaChv=()=>{
  const m=sala('oficinaChv',{nome:'Under the Forge',mus:'gruta',w:10,d:8,piso:'laje',par:'#82654e',sai:['trasmonte',-10.6,2.5,0]});
  const madeira=cor('#58332a'),latao=cor('#eeb857'),ferro=cor('#354053');
  cx(2.4,.02,3.8,cor('#b9864a'),0,.013,1.05,m.g);
  cx(2.2,.02,3.6,cor('#23615a'),0,.026,1.05,m.g);
  for(const s of [-1,1]){
   const x=s*3.35;
   mesa(m,x,-2,2.4,1.1);
   cx(2.55,1.65,.14,madeira,x,1.86,-3.85,m.g);
   for(const y of [1.08,2.65])cx(2.75,.12,.32,cor('#946041'),x,y,-3.7,m.g);
   for(let i=-2;i<=2;i++){
    const u=x+i*.46,h=.34+((i+2)*3%5)*.09,c=i%2?latao:cor('#c78252');
    mesh(new T.TorusGeometry(.119,.038,6,14),c,u,2.3,-3.69,m.g);
    cx(.065,h,.075,c,u,2.2-h/2,-3.69,m.g);
    cx(.135,.08,.08,c,u+.07,2.24-h,-3.69,m.g);
   }
   for(let i=0;i<3;i++){
    const u=x+s*(i*.53-.08);
    cx(.48,.38,.55,cor('#965b3a'),u,1,-2,m.g);
    cx(.12,.14,.05,latao,u,1,-1.71,m.g);
   }
   cx(.15,.16,.52,madeira,x-s*.66,.89,-2,m.g);
   cx(.4,.22,.21,ferro,x-s*.66,.92,-2.25,m.g);
   cx(.16,2,.15,madeira,s*1.4,1,-1.7,m.g);
   for(let j=0;j<6;j++)cx(.055,1.9,.05,ferro,s*1.4,.95,-2-j*.34,m.g);
   cx(.16,.18,2.3,madeira,s*1.4,2,-2.85,m.g);
   m.bloco(s*1.4-.08,-4,s*1.4+.08,-1.7,2);
  }
  cx(2.85,.06,2.3,cor('#433432'),0,.035,-2.85,m.g);
  cx(3,.19,.16,cor('#b08853'),0,2,-1.7,m.g);
  const grade=new T.Group();
  for(let i=-3;i<=3;i++)cx(.055,1.9,.05,cor('#49464c'),i*.36,.95,-1.7,grade);
  cx(.44,.38,.12,latao,0,1,-1.61,grade);cx(.08,.15,.06,ferro,0,1,-1.53,grade);
  m.bloco(-1.5,-1.84,1.5,-1.56,2);m.grade=grade;
  m.acaba();m.c.add(grade);return m;
 };
 GENTE.oficinaChv=()=>[pes('chvGuia',165,'Chavim',0,-.8,0,resgate,{shiny:1,q:()=>true}),pes('chvPreso',16,B[16][0],0,-2.55,0,resgate)];
 async function resgate(){
  if(f().chv===1){
   if(f().pinos?.join()!=='2,0,1')return fala('','Three brass pins line the workshop floor. Turn each pin to adjust its height. The middle must be shortest. The first is one notch taller than the last.');
   await CENA(async()=>{MAPA.grade.visible=false;await anda(A_('chvPreso'),.55,-.92,2.8);await anda(A_('chvPreso'),1.8,.4,2.8);som.cria(16);
    await fala('Justa','You weren’t trying to get in. You were trying to get someone out.');
    await fala('','The little bird flies up the stairs. The dragon waits for you at the top.');MUNDO.tiraNpc('chvPreso')});
   f().chv=2;
  }
  await MUNDO.vai('trasmonte',-10.6,2.5,0);aviso('Return to Serafim','sim');
 }
 function porta(m,x,z,id,premio){
  const g=new T.Group();g.position.set(x,0,z);m.c.add(g);
  for(const s of [-1,1])cx(.14,1.7,.35,cor('#645145'),s*.65,.85,0,g);
  cx(1.54,.18,.4,cor('#72523a'),0,1.74,0,g);
  const painel=cx(1.2,1.65,.18,cor('#246853'),0,.825,0,g);
  const chave=mesh(new T.OctahedronGeometry(.15),cor('#ffd768'),0,.93,.14,g);
  m.roda(x,z,.58,1.9);
  const abrir=()=>{painel.visible=chave.visible=!f()[id]};abrir();
  m.ativ.push({x,z,f:async()=>{
   if(f()[id])return fala('','An empty hiding place.');
   if(!J.eq.some(a=>a.n===165))return fala('','A sealed cache. The keyhole is shaped like a dragon’s tail.');
   som.cria(165);f()[id]=1;abrir();brilha(x,z,'#9bffae');await MUNDO.recebe(premio,2);grava();
  }});
 }
 for(const id of ['trasmonte','alcoba']){
  const base=MAPAS[id];MAPAS[id]=()=>{
   const m=base();
   if(id==='trasmonte'){
    alcapao(m);porta(m,4,-3.3,'cofreT','guia3');
    if(f().chv===3){m.roda(9.8,4.8,.46,1);cx(.86,.64,.86,cor('#86796a'),9.8,.32,4.8,m.c);
     pele(165,{shiny:1}).then(a=>{a.poe(9.8,4.8,-1);a.o.position.y=.64;a.i.scale.multiplyScalar(.72);m.c.add(a.o);a.up(0)}).catch(()=>{})}
   }else {jardim(m);porta(m,-8.4,12,'cofreA','rebucado')}
   return m;
  };
 }
 function diario(k){
  const F=f(),a=k==='legends';
  if(!a&&k!=='stories')return '';
  const n=a?F.alc:F.chv;
  if(!n)return '<p class="folha">'+(a?'Ask the monk by the cloister in Alcoba.':'Meet the locksmith in Trasmonte after the third badge.')+'</p>';
  const lista=a?sinais.map((q,i)=>[q+' · '+['Follow the petals west of the plinths','Face the reflection east of the plinths','Visit the western flower to enter the chapel'][i],F['alc'+i]]):
    relatos.map(([id,n,t])=>[n+(F['vi_'+id]?' · '+t:''),F['vi_'+id]]).concat(CHV.map((q,i)=>[['West lock','East lock','South lock'][i],F['chv'+i]]));
  const meta=a?(n>=3?(!J.it.promessa?'Visit either guardian for your keepsake.':temL(195)&&temL(196)?'Both guardians have joined you.':'Return to the plinths to challenge the guardians.'):n===2?'Bring the thread to the south gate.':alcN()===3?'Return to Inesvéu.':'Explore the cloister garden. Look for three white flowers.'):
    n===3?'Bring Chavim to the green doors in Trasmonte and Alcoba.':n===2?'Return to Serafim.':F.passagem?'Enter the green hatch west of the fire.':chvN()===3&&vistos()===3?'Wait with Serafim. Follow the tracks and freeze when it turns.':'Interview the villagers and examine three open locks.';
  const arte=n===3?(a?[195,196]:[165]).map(id=>'<img alt="" width="58" height="58" src="'+des(id,id===165)+'">').join(''):
   '<svg aria-hidden="true" width="62" height="78" viewBox="0 0 62 78"><path fill="'+(a?'#773759':'#176853')+'" stroke="#edba62" stroke-width="3" d="M3 75V32Q3 13 31 3Q59 13 59 32V75Z"/><g stroke="#ffe0a2" stroke-width="3" fill="none">'+
   (a?'<path d="M31 70V45M31 62Q16 62 16 51Q31 51 31 62M31 55Q46 55 46 44Q31 44 31 55"/><path d="M31 44Q10 35 20 24L27 28L31 20L35 28L42 24Q52 35 31 44Z"/>':'<rect x="16" y="35" width="30" height="25" rx="4"/><path d="M22 35V26A9 9 0 0 1 40 26M31 44V52"/><circle cx="31" cy="44" r="2"/>')+'</g></svg>';
  return '<div class="folha"><div style="float:right;margin-left:8px">'+arte+'</div><div class="sob">'+(a?'Alcoba':'Trasmonte')+' · '+(n>=3?'Completed':'In progress')+'</div><h2>'+(a?'Until Eternity':'The Open Doors')+'</h2><p>'+meta+'</p>'+
    (n===1?lista.map(([t,ok])=>'<p>'+(ok?'✓ ':'○ ')+t+'</p>').join(''):'')+
    (n===3&&(!a||J.it.promessa)?'<small>'+(a?'Eternal Promise · Pair both guardians for 10% less direct damage.':'Green Chavim · Secret caches unlocked with Chavim in your team.')+'</small>':'')+'</div>';
 }
 return {jardim,memoria,melodia,guardiao,regresso,convite,testemunhas,serafim,diario,resgate};
})();
