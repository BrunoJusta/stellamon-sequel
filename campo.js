/* Interações no mapa. A gravação guarda apenas passos e escolhas, nunca objetos 3D. */
const Campo=(()=>{
 const F=()=>J.fl;
 const ouro='#ffca58',madeira='#77432d',azul='#47cdd6';
 function grupo(p,x,y,z){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
 function tubo(g,x,y,z,r,h,c,b=r){
  return mesh(new T.CylinderGeometry(r,b,h,16),cor(c),x,y,z,g);
 }
 function aro(g,x,y,z,r,c){
  return mesh(new T.TorusGeometry(r,.038,7,24),cor(c),x,y,z,g);
 }
 function banco(g){
  cx(1.38,.13,.8,cor('#a86439'),0,.78,0,g);
  for(const s of [-1,1])cx(.13,.75,.6,cor(madeira),s*.55,.375,0,g);
  cx(1.2,.09,.16,cor(madeira),0,.27,0,g);
 }
 function ponto(m,x,z,verbo,ligado,acao,raio=.46){
  const g=grupo(m.c,x,0,z),col={x,z,r:raio,h:1};
  if(raio)m.col.push(col);
  const a={x,z,verbo,ligado,f:async()=>{if(ligado())await acao()}};
  m.ativ.push(a);
  const luz=mesh(new T.OctahedronGeometry(.088),new T.MeshBasicMaterial({color:ouro}),0,1.8,0,g);
  function atualiza(){
   g.visible=ligado();col.off=!g.visible;
   luz.rotation.y=U3.t.value*2;luz.position.y=1.77+.08*Math.sin(U3.t.value*3+x);
  }
  atualiza();m.sinc.push(atualiza);return g;
 }
 function nota(i){som.notaMemoria([330,440,554][i],.52)}
 function sinos(m){
  const ordem=[0,2,1,0];
  const nomes=['Low','Middle','High'];
  [-3.6,-1.6,.4].forEach((x,i)=>{
   let balanco=0;
   const g=ponto(m,x,-3.35,nomes[i]+' bell',()=>F().vim===2,async()=>{
    const f=F(),n=f.toque||0;
    nota(i);balanco=1;
    f.toque=ordem[n]===i?n+1:i===0?1:0;
    if(f.toque===4){f.toque=0;return CENAS_.vimSino(true)}
    aviso(ordem[n]===i?nomes[i]+' · '+f.toque+'/4':'Listen again at the rope.',ordem[n]===i?'sim':'x');
   });
   for(const s of [-1,1])cx(.1,2.1,.14,cor(madeira),s*.7,1.05,0,g);
   cx(1.58,.15,.22,cor(madeira),0,2.06,0,g);
   const b=grupo(g,0,1.97,0);b.scale.setScalar(1-i*.15);
   tubo(b,0,-.52,0,.24,.84,'#c88336',.47);
   tubo(b,0,-.98,0,.47,.16,ouro,.59);
   tubo(b,0,-.16,0,.1,.18,ouro,.26);
   tubo(b,0,-1.12,0,.1,.22,'#67422d');
   m.sinc.push(dt=>{balanco=Math.max(0,balanco-dt);b.rotation.x=Math.sin(balanco*12)*balanco*.75});
  });
 }
 function rodas(m){
  const f=F();
  if(f.ave!==2)return;
  // Um clique por dente. O segundo canal recebe o excesso do primeiro.
  const nivel=i=>i?+(f.mare===3):Math.min(1,(f.mare||0)*.5);
  for(const [i,x,z] of [[0,19,-1.55],[1,8,2.65]]){
   let giro=0;
   const g=ponto(m,x,z,'Turn wheel',()=>f.ave===2,async()=>{
    const n=f.mare||0;if(n===3)return CENAS_.aveComporta();
    if(i===1&&n<2)return aviso('Fill the north canal first.','x');
    if(!i&&n>=2)return aviso('Turn the blue wheel by the south canal.','sim');
    f.mare=n+1;giro=1;som.fx('Water');
    await anima(.86,t=>{wheel.rotation.z=-PI*t});
    if(i)return CENAS_.aveComporta();
    aviso(n?'South canal · Find the blue wheel.':'The tide is rising. Turn once more.','sim');
   },.32);
   cx(.16,1.3,.16,cor(madeira),0,.65,0,g);
   const wheel=grupo(g,0,1.08,.14);
   aro(wheel,0,0,0,.46,i?azul:ouro);
   for(let j=0;j<3;j++)cx(.92,.065,.09,cor('#cf8546'),0,0,0,wheel).rotation.z=j*PI/3;
   tubo(wheel,0,.4,.1,.075,.22,ouro).rotation.x=PI/2;
   let h=nivel(i);
   const agua=m.canais[i],barcos=m.barcos.filter(b=>i?b.position.z>0:b.position.z<0);
   m.sinc.push(dt=>{
    h+=(nivel(i)-h)*Math.min(1,dt*4);
    agua.position.y=.035+h*.125;
    for(const b of barcos){b.position.y=-.09+h*(.19+.017*Math.sin(U3.t.value*2+b.position.x));b.rotation.x=.1*(1-h)}
    if(!i)m.comporta.position.y=.5+h;
    if(giro>0){giro-=dt;part(x,.25,z+(i?1:-1),{vy:1.3,v:.7,s:.2,c:'#b7f9ff',f:1})}
   });
  }
 }
 function mascara(m){
  const f=F(),ativo=()=>f.cab===2;
  const bases=[-10,-8.25,-6.5];
  const preview=grupo(m.c,-8.25,.84,6.1);
  let visto,ator;
  m.sinc.push(dt=>{
   preview.visible=ativo();if(!preview.visible)return;
   const k=f.tintaCab||1;
   if(visto!==k){
    visto=k;ator?.tira();
    pele(190,{shiny:1+4*k}).then(a=>{
     if(k!==visto){a.tira();return}
     ator=a;preview.add(a.o);a.poe(0,0,0);
    });
   }
   ator?.up(dt);
  });
  const cores=['#cc2840','#218ba8','#963582'];
  bases.forEach((x,i)=>{
   const g=ponto(m,x,6.1,['Paint','Pattern','Bells'][i],ativo,()=>{
    let n=(f.tintaCab||1)-1;
    if(i===0)n=n-n%3+(n+1)%3;
    else if(i===1)n+=Math.floor(n/3)%2?-3:3;
    else n+=n>=6?-6:6;
    f.tintaCab=n+1;nota(i);
    aviso([['Poppy','Ocean','Plum'][n%3],Math.floor(n/3)%2?'Chevrons':'Stripes',n>=6?'Gold bells':'No bells'][i]+' · Visit Cabeçouro to finish.','sim');
   },.58);
   banco(g);
   if(!i)cores.forEach((c,j)=>{tubo(g,(j-1)*.39,.98,0,.17,.27,'#ede2bb');tubo(g,(j-1)*.39,1.13,0,.15,.05,c)});
   if(i===2)for(const s of [-1,1])tubo(g,.26*s,1.05,0,.09,.35,ouro,.2);
  });
 }
 function vitral(m){
  const f=F(),nomes=['Rose','Sword','Veil'],cores=['#e84977','#4d91ed','#48dca4'];
  const ligado=()=>f.alc===1&&!f.alc2&&!!f.janela;
  [-2.65,0,2.65].forEach((x,i)=>{
   const g=ponto(m,x,-2.7,'Rotate',ligado,async()=>{
    const v=f.janela;v[i]=(v[i]+1)%3;nota(v[i]);await anima(.32,t=>pane.rotation.y=t*PI*2);
    if(v.join()==='1,2,0'){
     await MUNDO.vai('alcoba',-17.6,10.6,0);
     return Historias.memoria(2);
    }
    aviso(v.map(j=>nomes[j]).join(' · '),'sim');
   });
   for(const s of [-1,1])cx(.12,2.3,.2,cor('#594235'),s*.75,1.15,0,g);
   const pane=grupo(g,0,1.33,0);
   aro(g,0,2.24,0,.73,ouro);
   for(const lado of [-1,1]){
    cx(.14,2.5,.18,cor('#ede0ba'),lado*.83,1.24,0,g);
    cx(.33,.31,.36,cor('#c4ad8b'),lado*.83,.16,0,g);
   }
   for(let j=0;j<7;j++){
    const a=PI*j/6;
    mesh(new T.OctahedronGeometry(.15),cor(ouro),Math.cos(a)*.72,2.24+Math.sin(a)*.72,.1,g);
   }
   const vidro=cx(1.35,1.86,.09,cor(cores[0]),0,0,0,pane);
   aro(pane,0,.06,.085,.54,ouro);
   const reflexos=[-1,0,1].map(j=>{
    const a=cx(.43,.012,2.5-.44*Math.abs(j),cor(cores[0]),j*.47+.19,.04,1.45,g);
    a.rotation.y=.15;return a;
   });
   const tintas=cores.map(c=>cor(c)),focos=cores.map(c=>cor(c,{transparent:true,opacity:.43}));
   const topo=mesh(new T.CircleGeometry(.7,24,0,PI),tintas[0],0,2.24,0,g);
   const motivos=nomes.map(()=>grupo(pane,0,.06,.14));
   for(let j=0;j<6;j++)tubo(motivos[0],.22*Math.cos(j*PI/3),.22*Math.sin(j*PI/3),0,.15,.04,'#ffecbc').rotation.x=PI/2;
   cx(.1,.8,.04,cor('#fff'),0,.04,0,motivos[1]);cx(.47,.08,.05,cor(ouro),0,-.17,0,motivos[1]);
   for(let j=-1;j<=1;j++)cx(.13,.65,.05,cor('#fff6de'),j*.18,0,0,motivos[2]).rotation.z=j*.2;
   let prev=-1;
   m.sinc.push(()=>{const n=f.janela?.[i];if(!ligado()||prev===n)return;
    prev=n;vidro.material=topo.material=tintas[n];reflexos.forEach(a=>a.material=focos[n]);
    motivos.forEach((o,j)=>o.visible=j===n);
   });
  });
 }
 function fecho(m){
  const f=F();
  [-2.4,0,2.4].forEach((x,i)=>{
   const g=ponto(m,x,1,'Turn pin',()=>f.chv===1,async()=>{
    f.pinos??=[1,0,2];const v=f.pinos;
    v[i]=(v[i]+1)%3;nota(v[i]);
    if(v.join()==='2,0,1')return Historias.resgate();
    aviso(v.map(n=>['I','II','III'][n]).join(' · '),'sim');
   });
   tubo(g,0,.44,0,.38,.86,'#503a31',.5);
   const pin=tubo(g,0,.9,0,.24,.77,ouro);
   const marcas=[0,1,2].map(j=>cx(.24,.065,.06,cor('#fff1bd'),0,.3+j*.16,.47,g));
   m.sinc.push(()=>{const n=(f.pinos||[1,0,2])[i];pin.position.y=.6+n*.24;marcas.forEach((o,k)=>o.visible=k<=n)});
  });
 }
 const rondas=[[1,0],[0,2,1],[2,1,0],[0,1,2,0],[1,2,0,1]];
 const nomes=['shield','lance','brazier'];
 function dica(){
  const f=F(),r=f.dr||0;
  return f['treino'+r]?'Ready! Talk to Sir Jorge.':'Train Drago at the '+nomes[rondas[r]?.[f.passoDragao||0]]+'.';
 }
 function arena(m){
  const f=F(),ativo=()=>!!J.drago&&!f['treino'+(f.dr||0)]&&f.dr!==5;
  let guia;
  const g=grupo(m.c,0,0,0);
  m.sinc.push(dt=>{
   g.visible=ativo();if(!g.visible)return;
   if(!guia){guia=true;pele(173).then(a=>{g.add(a.o);a.poe(0,-4,0);guia=a})}
   else if(guia!==true)guia.up(dt);
  });
  [[-3,-3],[0,-.4],[2,-5.7]].forEach(([x,z],i)=>{
   const p=ponto(m,x,z,['Brace','Dodge','Breathe'][i],ativo,async()=>{
    const r=f.dr||0,n=f.passoDragao||0;
    if(rondas[r][n]!==i||!guia?.o)return aviso(dica(),'x');
    const a=guia;
    await anda(a,x,z+1,4.2);a.vira(x,z);
    await anima(.64,t=>{
     const u=Math.sin(t*PI);
     if(!i)a.i.rotation.x=-.48*u;
     if(i===1){a.o.position.x=x+u*1.35;p.rotation.x=u*1.25}
     if(i===2)part(x,.45+u,z+.55,{vy:1,v:.55,c:ouro,s:.25,f:1});
    });
    nota(i);f.passoDragao=n+1;
    if(n+1===rondas[r].length){
     f['treino'+r]=1;f.passoDragao=0;som.cria(173);
     await Jornadas.treino(r);
    }
    aviso(dica(),'sim');
   });
   tubo(p,0,.14,0,.5,.28,madeira);
   if(i===0){
    tubo(p,0,.84,0,.59,.14,'#ac3744').rotation.x=PI/2;
    aro(p,0,.84,.09,.55,ouro);cx(.15,.83,.07,cor(ouro),0,.84,.09,p);
   }else if(i===1){
    tubo(p,0,.82,0,.06,1.58,madeira);tubo(p,0,1.53,0,.01,.46,'#b3c3cc',.15);
    cx(.44,.21,.03,cor('#ac3744'),.22,1.23,0,p);
   }else{
    tubo(p,0,.45,0,.45,.46,'#49302d',.2);
    const fogo=mesh(new T.OctahedronGeometry(.31),cor('#ff9325'),0,.92,0,p);
    m.sinc.push(()=>fogo.scale.y=1.35+.25*Math.sin(U3.t.value*10));
   }
  });
 }
 function verdana(m){
  const f=F();
  // Provas junto ao estúdio, à banca e ao hotel.
  [[5,1.8],[-4.7,3.2],[-2.8,-7.8]].forEach(([x,z],i)=>{
   const g=ponto(m,x,z,['Photo','Receipt','Ledger'][i],()=>!temL(176)&&!f[['bagD','bagE','bagF'][i]],async()=>{
    f['provaV'+i]=1;await fala('',Jornadas.pistas[i]);
   });
   banco(g);cx(.82,.1,.56,cor(i===2?'#92343e':'#ffefc9'),0,.91,0,g);
   if(i===0)cx(.64,.02,.42,cor('#ed86b4'),0,.98,0,g);
   else for(let j=0;j<4;j++)cx(.48,.02,.03,cor(i===2?ouro:madeira),0,.98,-.18+j*.1,g);
  });
  const ordem=['Body','Silk','Mirror','Handles','Clasp'];
  [3,0,4,1,2].forEach((i,j)=>{
   const g=ponto(m,-4+j*2,-2.1,ordem[i],()=>f.bag>=6&&!f.costura&&!temL(176),()=>{
    const n=f.pontoMala||0;
    if(i!==n)return aviso('Next · '+ordem[n],'x');
    f.pontoMala=n+1;som.fx('item');
    if(i===4)f.costura=1;
    aviso(f.costura?'Find the gold spotlight west of the runway!':'Next · '+ordem[i+1],'sim');
   },.58);
   banco(g);const o=grupo(g,0,.88,0);
   if(i===0)cx(.81,.48,.42,cor('#d15881'),0,.24,0,o);
   if(i===1)for(let k=0;k<3;k++)cx(.75,.1,.48,cor(k===1?'#de6a99':'#ffadc9'),0,.06+k*.11,0,o);
   if(i===2){tubo(o,0,.36,0,.31,.06,'#caefff').rotation.x=PI/2;aro(o,0,.36,.04,.32,ouro)}
   if(i===3)for(const s of [-1,1])aro(o,s*.18,.24,0,.22,madeira);
   if(i===4)mesh(new T.OctahedronGeometry(.26),cor(ouro),0,.28,0,o);
   m.sinc.push(()=>o.visible=(f.pontoMala||0)<=i);
  });
 }
 function desfile(m){
  const f=F();
  const marcas=[[-2,-4.4],[2,-3.1],[0,.6]];
  marcas.forEach(([x,z],i)=>{
   const ligado=()=>!!f.costura&&!temL(176)&&(f.passarela||0)===i;
   const g=ponto(m,x,z,['Pose','Spin','Roar'][i],ligado,async()=>{
    const a=jus(),ry=a.ry;
    if(i===2)som.cria(176);
    await anima(.78,t=>{
     if(i===1)a.ry=ry+2*PI*t;
     else a.i.rotation.x=Math.sin(t*PI)*(i===0?.46:-.32);
     if(i===2)part(x+Math.random()*2-1,2,z,{vy:.9,v:1,s:.24,f:1,c:ouro});
    });
    a.ry=ry;a.i.rotation.x=0;f.passarela=i+1;
    aviso(['Cross to the second spotlight!','The crowd wants a roar!','Return to Glamosaur.'][i],'sim');
   },0);
   aro(g,0,.064,0,.83,ouro).rotation.x=PI/2;
   tubo(g,0,.045,0,.79,.023,'#a13e64');
   for(let j=0;j<5;j++)mesh(new T.OctahedronGeometry(.14),cor(ouro),Math.sin(j*PI*.4)*.41,.09,Math.cos(j*PI*.4)*.41,g);
  });
 }
 function provas(m){
  if(F().nd!==2)return;
  ND_P.forEach(([,,,x,z],i)=>{
   const g=grupo(m.c,x,0,z);
   if(i===0){
    cx(.85,.45,.56,cor(madeira),0,.23,0,g);
    cx(.83,.08,.56,cor('#b77a43'),0,.58,-.18,g).rotation.x=.6;
    for(let k=0;k<6;k++)tubo(g,k*.13,.06,.36+.15*Math.sin(k),.085,.06,ouro);
   }else if(i===1){
    tubo(g,0,.52,0,.22,.59,'#919caf');
    for(const y of [.23,.83])tubo(g,0,y,0,.28,.13,madeira);
    aro(g,0,1,0,.17,madeira);
   }else{
    cx(.12,1.1,.12,cor(madeira),0,.55,0,g);
    cx(.55,.7,.04,cor('#ffedbd'),0,.95,.1,g);
    for(let k=0;k<4;k++)cx(.34,.026,.02,cor('#96412a'),0,.83+k*.1,.14,g);
   }
   brilhoQ(m,x,z,ouro,()=>F()['ndE'+(i+1)],1.5);
  });
 }
 function sonho(m){
  const f=F();
  [-2.4,.4].forEach((x,i)=>{
   const g=ponto(m,x,-7.6,i?'Recipe':'Star',()=>!!(f.dA&&f.dG&&!f.dPai&&!f.recordacao),()=>{
    f.recordacao=i+1;som.fx('item');aviso('Go to the boat.','sim');
   });
   if(i){banco(g);cx(.6,.05,.45,cor('#ffecbe'),0,.89,0,g)}
   else mesh(new T.OctahedronGeometry(.35),cor(ouro),0,1,0,g);
  });
  for(let i=0;i<16;i++){
   const luz=mesh(new T.OctahedronGeometry(.09),cor(i%2?ouro:'#ffacdf'),.9+2.6*(i%2),.5,-25-i*.86,m.c);
   m.sinc.push(()=>{luz.visible=!!(f.dPai||f.recordacao);luz.position.y=.6+.24*Math.sin(U3.t.value*2+i)});
  }
 }
 function memoria(i){
  const id='lembranca'+i;
  MAPAS[id]=()=>{
   const f=F(),m=sala(id,{nome:i?'The night before':'Sunday lunch',w:9,d:7,par:'#ebc58a',mus:'ternura',sai:['cume',LYM[i][0],LYM[i][1]+1,0]});
   janela(m.g,0,1.8,-3.39,2.4,1.65);estante(m.g,-3,-3.16,1.8,2.5);
   m.bloco(-4,-3.5,-2,-2.75);
   cx(4,.03,3,cor('#a64d37'),0,.02,.1,m.g);
   if(i)cama(m,3.4,-1.7,'#32577d');else{
    mesa(m,0,-1.95,2.4,1.1);
    for(const x of [-.7,.7]){
     tubo(m.g,x,.88,-1.9,.26,.18,'#fff6dc',.14);
     tubo(m.g,x,.97,-1.9,.22,.02,'#df7e28');
    }
    tubo(m.g,0,1,-2,.11,.4,'#287988');
    for(const x of [-.12,0,.12])mesh(new T.IcosahedronGeometry(.105),cor(x?ouro:'#ff7070'),x,1.26,-2,m.g);
   }
   m.acaba();
   [-1.6,1.6].forEach((x,q)=>{
    const g=ponto(m,x,.1,(i?['Photo','Scarf']:['Pull','Sit down'])[q],()=>!f['lyM'+i],async()=>{
     if(!i&&!q)await anima(.65,t=>{g.position.z=.1-t});
     await Jornadas.neve(i,q);f['lyM'+i]=1;som.fx('ok');
     await MUNDO.vai('cume',LYM[i][0],LYM[i][1]+1,0);
    });
    if(!i){
     cx(.7,.12,.7,cor(madeira),0,.52,0,g);cx(.68,.75,.1,cor(madeira),0,.92,-.34,g);
     for(const a of [-.25,.25])for(const b of [-.25,.25])cx(.09,.5,.09,cor(madeira),a,.25,b,g);
    }else{
     banco(g);
     if(q){for(let j=0;j<6;j++)cx(.18,.1,.6,cor(j%2?'#bf3842':'#efe7cd'),-.45+j*.18,.91,0,g)}
     else{cx(.7,.68,.08,cor(ouro),0,1.2,0,g);cx(.59,.55,.09,cor('#97c2e0'),0,1.2,0,g);tubo(g,0,1.2,.06,.15,.06,madeira).rotation.x=PI/2}
    }
   });
   return m;
  };
  GENTE[id]=()=>[];
 }
 MAPAS.capelaAlc=()=>{
  const m=sala('capelaAlc',{nome:'The west chapel',w:10,d:8,par:'#806752',piso:'laje',mus:'santuario',sai:['alcoba',-17.6,10.6,0]});
  cx(2,.03,3.8,cor('#962b47'),0,.02,1.9,m.g);
  for(const s of [-1,1]){
   for(const z of [1.1,2.6]){
    cx(2.6,.15,.57,cor(madeira),s*3,.5,z,m.g);
    cx(2.6,.55,.12,cor(madeira),s*3,.8,z+.23,m.g);
    for(const a of [-1,1])cx(.15,.55,.5,cor(madeira),s*3+a, .25,z,m.g);
    m.bloco(s*3-1.3,z-.3,s*3+1.3,z+.3);
   }
   for(const x of [1.34,4.1]){
    tubo(m.g,s*x,1.8,-3.3,.16,3.6,'#dbc996');
    for(const y of [.22,3.2])tubo(m.g,s*x,y,-3.3,.29,.34,ouro);
   }
  }
  m.acaba();vitral(m);return m;
 };
 GENTE.capelaAlc=()=>[];
 memoria(0);memoria(2);
 for(const [id,montar] of Object.entries({casteloV:sinos,aveira:rodas,trasmonte:mascara,oficinaChv:fecho,monsara:arena,verdana:m=>{verdana(m);desfile(m)},sonho,barcela:provas})){
  const base=MAPAS[id];MAPAS[id]=()=>{const m=base();montar(m);return m};
 }
 return {dica};
})();
