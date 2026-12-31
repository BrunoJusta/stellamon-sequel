/* Desafios opcionais. As cenas e recompensas continuam nos respetivos capítulos. */
const Jornadas=(()=>{
 const F=()=>J.fl;
 const paletas=[['Poppy','#bc243b','#ffc839'],['Ocean','#164683','#56e2c1'],['Plum','#6a245d','#ffae69']];
 function pintar(P,C,codigo){
  const [,a,b]=paletas[(codigo-1)%3],cores=[a,b,'#fff4cd'].map(c=>new T.Color(c));
  for(let i=0;i<P.length;i+=3){
   const x=P[i],y=P[i+1];
   if(y<.352||Math.max(C[i],C[i+1],C[i+2])<.045)continue;
   const faixa=codigo>3?Math.abs(x)*12+y*9:y*12;
   const cor=cores[y>.84?2:Math.floor(faixa)%2];
   cor.toArray(C,i);
  }
 }
 async function oficina(){
  const f=F();
  if(!f.tintaCab){
   await fala('Mask Carver Olímpio','Try the paints on the left bench, the patterns in the middle and the bells on the right. Then come back here.');
   f.tintaCab=1;return false;
  }
  const q=await fala('Mask Carver Olímpio','Which mask should Cabeçouro wear? It stays shiny either way.',{esc:['Original shiny','My design','Keep working']});
  if(q!==0&&q!==1)return false;
  f.mascara=q?f.tintaCab:0;return true;
 }
 function fragmentos(m){
  const partes=[[-4.4,-20.6,'crown'],[5,-21.6,'left horn'],[-1,-30,'right horn']];
  partes.forEach(([x,z,n],i)=>{
   const key='papel'+i,feito=()=>!!F()[key]||F().cab!==1;
   brilhoQ(m,x,z,'#ffb960',feito);
   const p=mesh(i?new T.ConeGeometry(.15,.43,8):new T.IcosahedronGeometry(.22,0),cor('#b83636'),x,.13,z,m.c);
   p.rotation.z=i===1?-.7:.7;m.sinc.push(()=>p.visible=!feito());
   m.ativ.push({x,z,f:async()=>{
    if(feito())return;
    const f=F();f[key]=1;som.fx('item');
    const total=partes.filter((_,k)=>f['papel'+k]).length;
    if(total===3)f.cab=2;grava();
    await fala('','The '+n+' of a festival mask. ('+total+'/3) '+(total===3?'Take the pieces to the little one. Olímpio will meet you there.':'Check the bend west of the first slope and the trail north of it.'));
   }});
  });
 }
 async function canais(){
  if(F().mare!==3)return false;
  await CENA(async()=>{
   const a=A_('aveB3');
   if(a){
    await MUNDO.cam(a.x,a.z,1,0,.4);
    await anda(a,0,-10,3);await anda(a,0,-5,3);
    await MUNDO.cam(3,-4,1,0,.4);await anda(a,3,-3.6,3);som.cria(88);
    await anda(a,7,-3.6,3);MUNDO.tiraNpc('aveB3');
   }
  });return true;
 }
 // A confiança do Drago cresce entre rondas. Falhar uma deixa não custa HP.
 async function treino(r){
  await fala('',[
   'Drago used to close its eyes before every blow. This time it watched the lance.',
   'A child copies the little sidestep. Drago shows her how to do it again.',
   'The herald shouts “Down!” Drago takes one long breath instead.',
   'Drago nudges your hand away. It wants to try the last turn alone.',
   'You wait for the bell. Drago steps forward before it rings.'
  ][r]);
 }
 const pistas=[
  'A contact sheet shows three portraits. Only the middle one has a pink cast. At its edge a loose thread catches the light.',
  'An orchard receipt reads “One bag, returned.” On the back is a perfect little circle of face powder.',
  'Hotel register, Tuesday. “One guest, two handles.” The departure photo shows a single handle on the right.'
 ];
 async function deduz(j){
  if(F()['provaV'+j])return true;
  await fala('', ['Check the photo beside the eastern road.','Look at the receipt by the fruit stall.','Read the ledger left of the hotel entrance.'][j]);return false;
 }
 function eco(m,i){
  const a=m.lam[i].position;
  for(let j=0;j<20;j++){
   const t=j*PI/10;
   part(a.x,.65,a.z,{vx:Math.sin(t)*2,vz:Math.cos(t)*2,vy:.18,v:1,s:.16,s1:.02,c:m.lamC[i],f:1});
  }
 }
 function vento(m){
  let t=0;
  m.sinc.push(dt=>{
   const f=F(),p=PEG[f.peg||0];if(!p||!f.pao||!f.c6||temL(147)||CUT.on||BAT)return;
   t+=dt;if(t<.2)return;t=0;
   const a=jus(),dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz)||1;
   for(let i=0;i<3;i++){
    const r=.4+i*.44;
    part(a.x+dx/d*r,.43,a.z+dz/d*r,{vx:dx/d*1.6,vz:dz/d*1.6,vy:.28,v:1.28,s:.13,s1:.03,c:i===1?'#fff5cd':'#ffb963',f:1});
   }
  });
 }
 async function neve(i,q){
  const f=F();
  f['lem'+i]=q+1;
  await legenda((i===0?['The legs scrape the floor. From upstairs you hear “Lift it, Justa!” You had forgotten the sound of his voice.','You put your elbows on the table. For once nobody tells you to take them off.']:
   ['In the photo he is looking at you, not at the camera. You turn it face up.','You wrap it twice around your neck. There is a name sewn inside. Yours.'])[q],3400);
  return true;
 }
 async function saudade(){
  const f=F();
  const estrela=f.recordacao===1;
  for(let i=0;i<32;i++)part(3+Math.sin(i)*2,.4,-8+Math.cos(i)*2,{vy:1,v:2,s:.2,f:1,c:estrela?'#ffdf76':'#ffab98'});
  await fala('Dad',estrela?'He kept throwing it into the river. I spent half that summer with wet socks.':'She left the salt off the list. She always said there would be enough in the tears.');
 }
 function estrelas(m){
  const g=new T.Group();m.c.add(g);
  const pts=VEL_P.map(pos=>{const [x,z]=m.vela[pos];return new T.Vector3(x,1.8,z)});
  const acesas=pts.map((p,i)=>{
   const a=new T.Group();g.add(a);
   mesh(new T.OctahedronGeometry(.15),new T.MeshBasicMaterial({color:'#fff1ac'}),p.x,p.y,p.z,a);
   if(i)a.add(new T.Line(new T.BufferGeometry().setFromPoints([pts[i-1],p]),new T.LineBasicMaterial({color:'#ffd780'})));
   return a;
  });
  m.sinc.push(()=>acesas.forEach((a,i)=>a.visible=i<(F().vl||0)));
 }
 const recordacoes=['The empty chair faces the table again.','A loaf steams in a forest of flowers.','The boat rocks once against the pier.','A shadow swallows the sun.','Three weather vanes turn towards the square.','A little dragon refuses to fall.','Four shells answer one another.','A silk flower trembles under the lights.'];
 function diario(k){
  if(!['stories','legends','done'].includes(k))return '';
  const f=F(),lista=[];
  const ficha=(lenda,nome,aberta,fim,desc)=>{
   if(k==='done'?!fim:(!aberta||fim||lenda!==(k==='legends')))return;
   lista.push(`<div class="folha" style="margin-top:12px"><div class="sob">${nome}</div><p>${fim?'Completed':desc}</p></div>`);
  };
  ficha(false,'Trasmonte · Behind the mask',f.cab,f.cab===3,f.cab===2?'Use the three benches beside Cabeçouro, then choose a mask.':'Search Snow Pass · '+[0,1,2].filter(i=>f['papel'+i]).length+'/3 pieces');
  ficha(false,'Vimara · The night watch',f.vim,f.vim===3,f.vim===2?'Listen at the rope, then ring the three castle bells.':'Inspect the pedestal, fountain and castle door · '+vimN()+'/3');
  ficha(false,'Aveira · A way home',f.ave,f.ave===3,f.ave===2?(f.mare>=2?'Turn the blue wheel on the south bank.':'Turn the north wheel twice.'):'Find the crank in the salt pans.');
  if(f.c6){
   ficha(true,'Monsara · Stand tall',J.drago,temL(174),(J.drago?Campo.dica():'Train with Sir Jorge')+' · '+(f.dr||0)+'/5 rounds');
   ficha(true,'Verdana · Lost property',f.bag,temL(176),f.bag===6?(f.costura?(f.passarela===3?'Return to Glamosaur.':'Follow the gold marks on the runway.'):'Assemble the bag on the five benches in the hotel square.'):'Reconstruct the bag · '+(f.bag||0)+'/6 pieces');
   ficha(true,'Lake · Echoes',f.concha||J.vi.fundo,temL(175),'Answer the shells · '+(f.concha||0)+'/4 melodies');
   ficha(true,'Summit · Snowbound',LYM.some((_,i)=>f['lyM'+i]),temL(146),'Find the chair, medal and suitcase · '+LYM.filter((_,i)=>f['lyM'+i]).length+'/3');
   ficha(true,'Forest · Fresh bread',f.pao,temL(147),'Follow the golden crumbs · '+(f.peg||0)+'/'+PEG.length);
   ficha(true,'Dream · The crossing',f.dA||f.dG,temL(148),f.dPai?'Walk to the far shore.':'Say goodbye to André and Grandmother. Pick a keepsake on the shore.');
   ficha(true,'Barcela · Before dawn',f.nd,temL(149)&&temL(150),f.nd>=3?'Return to the Edge of the Map.':'Test the three stories · '+ndV()+'/3 · '+ND_T.filter((_,i)=>f['ndE'+(i+1)]).map(t=>t[6]).join(' '));
   ficha(true,'Cova · The constellation',LEN.every(temL),temL(151),'Light the candles · '+(f.vl||0)+'/8. '+recordacoes.slice(0,f.vl||0).join(' '));
  }
  return lista.join('');
 }
 return {pintar,fragmentos,oficina,canais,treino,pistas,deduz,eco,vento,neve,saudade,estrelas,recordacoes,diario};
})();
