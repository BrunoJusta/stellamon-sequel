/* ---------- Stellamon 2: sítios novos ----------
   Oito ginásios, cinco terras novas (Lindora, Jurela, Pitela, Combarra, Compostella), o Gerês, a ponte da fronteira e a Quiet Room.
   Nomes provisórios. */
const S2M=(()=>{
const M={};
/* acrescentos às terras que já existem: correm antes de o mapa ser cozido, por isso ficam na mesma malha */
M.EX={};{const a0=Mapa.prototype.acaba;Mapa.prototype.acaba=function(){if(!this._s2){this._s2=1;M.EX[this.id]?.(this)}return a0.call(this)}}
const limpaArv=(m,x0,z0,x1,z1)=>{for(const k in m.arv)if(Array.isArray(m.arv[k]))m.arv[k]=m.arv[k].filter(([x,z])=>!(x>x0&&x<x1&&z>z0&&z<z1));m.col=m.col.filter(c=>!(c.r!=null&&c.h>=.6&&c.x>x0&&c.x<x1&&c.z>z0&&c.z<z1));(m._semArv??=[]).push([x0,z0,x1,z1])};
/* casa do ginásio: duas bandeiras, a placa com o emblema por cima da porta */
/* os ginásios novos usam o edifício dos ginásios do primeiro jogo (telhado da cor do tipo, medalhão e marco com a estrela) */
Object.assign(GIN_TIPO,{gV:'Bug',gA:'Electric',gE:'Flying',gM:'Steel',gR:'Fighting',gJ:'Dark',gC:'Ghost',gN:'Dragon'});Object.assign(GIN_TELH,{Bug:'#7fa82e',Electric:'#f0b41e',Flying:'#7aa4f0',Steel:'#6f93a6',Fighting:'#c4502e',Dragon:'#3f4fc0'});
const casaGin=M.casaGin=(m,x,z,id,n,o={})=>{const w=o.w||6.4,d=o.d||4;limpaArv(m,x-w/2-1,z-d/2-1,x+w/2+1,z+d/2+2.4);casa(m.g,{x,z,w,d,pisos:1,rise:1.9,parede:o.parede||'#fffaf0',por:o.cor||'#c8452f',telh:GIN_TELH[GIN_TIPO[id]]});ginDeco(m,x,z,w,d,id);m.bloco(x-w/2-.2,z-d/2-.2,x+w/2+.2,z+d/2+.12,5);
 m.portas.push({x:x-w*.22,z:z+d/2+.3,r:.62,m:id,sx:0,sz:o.sz??11.6});m.cam(ret(x-w*.22-.8,z+d/2,x-w*.22+.8,z+d/2+2.6),'pedra');return m};
/* ---- interiores dos ginásios ---- */
const grade=(m,z,c)=>{const q={x0:-7.2,x1:7.2,z0:z-.35,z1:z+.35,h:3};m.col.push(q);return{z,c:q,cor:c}};
const gin=(id,o)=>{MAPAS[id]=()=>{const d=o.d||30,m=sala(id,{nome:o.nome,mus:'ginasio',w:14,d,piso:o.piso||'laje',par:o.par||'#fbf1dc',sai:o.sai,...(o.luz?{luz:o.luz}:{})});m.semMonta=1;
  const G_=o.grades.map(([z,f])=>({...grade(m,z,o.cor),f}));cx(2.4,.02,d-4,cor(o.tapete||'#c8452f'),0,.012,0,m.g);chao(m.g,cir(0,-d/2+3.4,2.6),tx('ch_marmore',CHAOS.marmore),3,.02);
  o.deco?.(m);if(o.nev)m.nev=o.nev;m.acaba();if(m.levada)m.c.add(m.levada);
  for(const q of G_){const g=new T.Group;g.position.z=q.z;for(let i=0;i<=24;i++)cx(.09,1.7,.09,cor(o.cor),-6.9+i*.575,.85,0,g);for(const y of[.35,1.5])cx(14,.1,.12,cor(o.cor),0,y,0,g);const e=mesh(new T.CylinderGeometry(.42,.42,.12,5),std({color:'#ffd23f',emissive:'#ffb020',emissiveIntensity:.5}),0,1.05,.1,g);e.rotation.x=PI/2;m.c.add(g);q.g=g}
  m.sinc.push(()=>{for(const q of G_){const a=!!q.f();if(q.c.off!=a){q.c.off=a;q.g.visible=!a}}});for(const q of G_){q.c.off=!!q.f();q.g.visible=!q.c.off}
  return m}};
const vence=(...k)=>()=>k.every(i=>J.tr[i]);
/* mecanismo: pontos a tocar por uma ordem. PT: [x,z,nome], ord: índices */
const ordem=M.ordem=(m,k,PT,ord,o={})=>{m['_'+k]=0;PT.forEach(([x,z,n],i)=>{const g=o.faz?.(m,x,z,i);brilhoQ(m,x,z,o.c||'#7fe0ff',()=>!!J.fl[k],o.y||1.7);m.ativ.push({x,z:z+.2,verbo:o.verbo||'Turn',f:async()=>{const f=f_();if(f[k])return fala('',o.feito||'It stays where you left it.');som.notaMemoria?.(300+i*90,.5);const s=typeof ord=='function'?ord():ord;if(s[m['_'+k]]==i){m['_'+k]++;for(let j=0;j<12;j++)part(x+(Math.random()-.5),.8+Math.random(),z+(Math.random()-.5),{vy:1.2,f:1,s:.24,c:o.c||'#7fe0ff',v:.7});if(m['_'+k]==s.length){f[k]=1;som.fx('porta');await fala('',o.fim);grava()}else aviso(`${m['_'+k]} of ${s.length}`,'sim')}else{m['_'+k]=s[0]==i?1:0;som.fx('nao');await fala('',o.erro||'Wrong one. Everything goes back to the start.')}}})})};
const roda3=(m,x,z,i,c='#8a5a34')=>{const g=m.g;cx(.24,1.1,.24,cor('#7a7268'),x,.55,z-.2,g);const t=mesh(new T.TorusGeometry(.42,.06,8,20),cor(c),x,1.15,z-.02,g);for(let k=0;k<3;k++){const b=cx(.8,.06,.06,cor(c),x,1.15,z-.02,g);b.rotation.z=k*PI/3}m.roda(x,z-.2,.35,1.2)};
const lamp=(m,x,z,c='#ffd36b')=>{cx(.3,1,.3,cor('#4a4250'),x,.5,z,m.g);m.roda(x,z,.34,1.2);const e=mesh(new T.SphereGeometry(.24,14,10),new T.MeshBasicMaterial({color:c}),x,1.25,z,m.g);e.userData.vivo=1;return e};
/* 1. Verdana: as três comportas da levada */
gin('gV',{nome:'Verdana Gym',par:'#dff0d8',piso:'laje',cor:'#3f8a5a',tapete:'#3f9fc4',sai:['verdana',5,11],grades:[[3,()=>f_().gV1],[-6,vence('gv_t1','gv_t2')]],
 deco(m){
  m.levada=new T.Group;
  const g=m.g,brass=cor('#eeb854'),iron=cor('#166066'),rim=cor('#fff1bd'),pool=cor('#23babb'),wood=['#bd7743','#cc8a50','#d99c67','#c48452'].map(c=>cor(c));
  const box=(w,h,d,c,x,y,z,p=g)=>cx(w,h,d,c,x,y,z,p);
  const gem=(x,y,z,a,b,d,c,p=g)=>{const e=mesh(new T.IcosahedronGeometry(1,1),c,x,y,z,p);e.scale.set(a,b,d);return e};
  const ring=(x,y,z,r,c,p=g)=>mesh(new T.TorusGeometry(r,.052,6,56),c,x,y,z,p);
  const leaves=['#126358','#399a54','#7ac548','#9cdb56'].map(c=>cor(c)),flowers=['#ff5470','#fff2c4','#ff9340','#d96ff1'].map(c=>cor(c));
  function bloom(p,x,y,z,k,size){
   for(let j=0;j<7;j++){const a=j*PI*2/7;
    const e=gem(x+Math.cos(a)*size,y,z+Math.sin(a)*size,size*.86,size*.45,size*.5,flowers[k%4],p);e.rotation.y=-a}
   gem(x,y+.06,z,size*.72,size*.65,size*.72,brass,p)
  }
  function bush(x,y,z,k,h,p=g){
   for(let j=0;j<9;j++){const a=j*2.4+k,r=h*(.3+j*.034);
    const e=gem(x+Math.cos(a)*r,y+h*(.68-j*.043),z+Math.sin(a)*r,h*.18,h*.66,h*.085,leaves[(j+k)%4],p);
    e.rotation.order='YXZ';e.rotation.y=PI/2-a;e.rotation.x=.45+j*.114}
   bloom(p,x,y+h*1.04,z,k,h*.21)
  }
  for(let i=0;i<75;i++){
   const z=-14.8+i*.4;
   box(11.32,.05,.391,wood[(i*7+Math.floor(i/3))%4],0,.024,z);
   for(const s of [-1,1])box(.04,.012,.39,brass,s*1.65,.054,z)
  }
  for(const s of [-1,1]){
   const x=s*6.2;m.bloco(x-.5,-13,x+.5,13,.6);
   box(1.34,.12,29,pool,x,.07,0);
   box(.12,.22,29,iron,s*5.58,.1,0);
   for(let j=0;j<21;j++)bush(s*(5.72+.35*Math.sin(j*4)),.15,-13.7+j*1.34,j,.77+.38*Math.cos(j*2.8));
   for(let i=0;i<8;i++){
    const z=-14+i*4;
    box(.22,5,.25,iron,s*6.56,2.5,z);
    box(.33,.22,.35,brass,s*6.56,2.7,z);
    box(.19,3,.22,iron,s*5.67,3.98,z).rotation.z=s*.69;
    box(.11,.88,.11,brass,s*5.18,3.12,z);
    gem(s*5.18,2.58,z,.23,.38,.23,new T.MeshBasicMaterial({color:'#fff4a8'}));
    for(let j=0;j<6;j++)gem(s*6.68,3-j*.24,z+j*.09,.24,.31,.16,leaves[j%4])
   }
   for(let i=0;i<5;i++){
    const z=-11+i*5.2;
    for(let j=0;j<3;j++)bush(s*(5.9-j*.17),.18,z+j*.55,i+j,1.55-j*.25)
   }
  }
  // Arched glazing and twin falls above the leader's garden
  for(let i=-6;i<=6;i++){
   box(.96,5.4,.08,cor(i%2?'#7ccfc2':'#9ae2d4'),i,2.7,-14.85);
   box(.09,5.6,.15,iron,i+.5,2.8,-14.72);
   bush(i,.18,-14.25,i+6,1.1+.44*Math.cos(i*4))
  }
  for(const y of [.5,2.9,4.6])box(13.8,.1,.2,iron,0,y,-14.63);
  const falls=[];
  for(const s of [-1,1]){
   const x=s*3.86;
   box(2.5,.4,1.58,iron,x,.2,-14);
   box(2.32,.05,1.55,pool,x,.4,-13.94);
   box(2.2,.27,.87,brass,x,3.06,-14.32);
   box(1.9,2.71,.12,pool,x,1.74,-13.83);
   for(let j=0;j<13;j++){
    const u=x-.9+j*.15;
    gem(u,.46+.11*Math.cos(j),-13.69,.2,.17,.22,rim);
    falls.push(box(.055,.54,.055,rim,u,2,-13.74,m.levada))
   }
  }
  ring(0,2.7,-14.35,1.5,brass);
  function butterfly(p,x,y,z,r){
   for(const s of [-1,1])for(const j of [0,1]){
    const e=gem(x+s*.5*r,y+(j?-.33:.28)*r,z,(j?.28:.36)*r,(j?.47:.68)*r,.1,j?brass:flowers[0],p);
    e.rotation.z=s*(j?.88:-.87);
    gem(x+s*.65*r,y+(j?-.42:.44)*r,z+.11,.12*r,.12*r,.06,rim,p)
   }
   gem(x,y,z+.13,.12*r,.55*r,.1,iron,p)
  }
  butterfly(g,0,2.7,-14.2,1.12);
  for(const [r,c,h] of [[3,iron,.06],[2.83,brass,.066],[2.68,rim,.072],[2.51,iron,.078]])
   mesh(new T.CylinderGeometry(r,r,.012,64),c,0,h,-11.3,g);
  const emblem=new T.Group;g.add(emblem);emblem.position.set(0,.1,-11.3);emblem.rotation.x=-PI/2;emblem.scale.z=.05;butterfly(emblem,0,0,0,2);
  for(let i=0;i<24;i++){const a=i*PI/12;box(.17,.015,.17,brass,2.56*Math.cos(a),.093,-11.3+2.56*Math.sin(a)).rotation.y=a}
  const gardens=[],streams=[];
  for(let i=0;i<3;i++){
   const x=(i-1)*3.6;
   const bed=new T.Group;m.levada.add(bed);gardens.push(bed);
   box(2.84,.12,1.06,iron,x,.11,5.05);
   box(2.68,.04,.89,pool,x,.18,5.05);
   for(let j=-1;j<=1;j++)bush(x+j*.92,.17,5.05,i+j+2,.77,bed);
   for(const s of [-1,1])box(.065,.07,2.36,brass,x+s*.16,.096,6.17);
   streams.push(box(.28,.04,2.3,pool,x,.12,6.17,m.levada));
   ring(x,1.15,7.36,.52,brass);
   const disk=mesh(new T.CylinderGeometry(.41,.41,.06,32),iron,x,1.15,7.38,g);disk.rotation.x=PI/2;
   for(let j=-1;j<=1;j++){
    if(i===0)gem(x+j*.15,1.15+(j?0:.09),7.5,.14,.12,.07,rim);
    if(i===1)gem(x+j*.13,1.18-(j?.09:0),7.5,.08,.2,.055,leaves[3]).rotation.z=-j*.82;
    if(i===2)for(let k=0;k<2;k++)box(.19,.052,.04,rim,x+j*.16,1.06+k*.16+(j?.04:0),7.52).rotation.z=j*.43
   }
  }
  let time=0;
  m.sinc.push(dt=>{
   time+=dt;
   falls.forEach((v,i)=>v.position.y=.6+(i*.71+time*2.6)%2.18);
   gardens.forEach((v,i)=>{
    const wet=J.fl.gV1||m._gV1>i;
    streams[i].visible=!!wet;v.scale.y+=((wet?1.18:.09)-v.scale.y)*Math.min(1,dt*4)
   })
  });
  ordem(m,'gV1',[[-3.6,7.4,'Cloud'],[0,7.4,'Fern'],[3.6,7.4,'Sea']],[0,1,2],{faz:roda3,fim:'The water runs down from the clouds, through the ferns, all the way to the sea. The gate swings open.',erro:'The water backs up and drips on your shoes. Start again.'});
  m.placas.push({x:-3.6,z:8.9,t:'First wheel. A cloud is painted on it.'},{x:3.6,z:8.9,t:'Third wheel. A wave is painted on it.'});m.placa(-5,11.6,'How to run a levada: water starts where the clouds are, waters the ferns, and ends in the sea. Turn the wheels in that order.')}});
/* 2. Algaria: cinco candeeiros, cada um mexe nos vizinhos */
gin('gA',{nome:'Algaria Gym',par:'#fff3d0',piso:'xad',cor:'#e0a50c',tapete:'#ffcf3a',sai:['algaria',3.5,-2.8],grades:[[3,()=>f_().gA1],[-6,vence('ga_t1','ga_t2')]],
 deco(m){const L=[0,0,0,0,0],E=[];const pinta=()=>E.forEach((e,i)=>e.material.color.set(L[i]||f_().gA1?'#fff1a0':'#5a5446'));for(let i=0;i<5;i++){const x=-5+i*2.5,z=7;E.push(lamp(m,x,z,'#5a5446'));m.ativ.push({x,z:z+.3,verbo:'Switch',f:async()=>{const f=f_();if(f.gA1)return fala('','All five are lit. It hums a little.');for(const j of[i-1,i,i+1])if(j>=0&&j<5)L[j]^=1;som.fx('Electric');pinta();if(L.every(v=>v)){f.gA1=1;pinta();som.fx('porta');await fala('','Five lamps, all awake. The gate opens with a small, satisfied click.');grava()}}})}pinta();
  m.placa(-5,11.6,'Every lamp is wired to the ones beside it. Light all five and come in. Do not lick anything.');for(const s of[-1,1])for(let i=0;i<5;i++){cx(1.1,.08,1.6,cor('#24457a',{metalness:.5,roughness:.25}),s*6,1,-10+i*3,m.g).rotation.z=-s*.5;m.bloco(s*6-.6,-10.8+i*3,s*6+.6,-9.2+i*3,1)}}});
/* 3. Aveira: o vento empurra-te para trás; os mastros abrigam */
gin('gE',{nome:'Aveira Gym',par:'#d8ecf6',piso:'mad',cor:'#5b95ea',tapete:'#e8e0cc',sai:['aveira',6,2.4],grades:[[-6,vence('ge_t1','ge_t2')]],
 deco(m){const g=m.g,A=[[-3.4,8],[2.6,6],[-2,4],[3.4,2],[-3,0]];for(const[x,z]of A){mesh(new T.CylinderGeometry(.3,.36,4,12),cor('#8a5a34'),x,2,z,g);const v=mesh(new T.PlaneGeometry(1.5,2.2,1,1),cor(['#c8452f','#f2b61e','#2f6fe0'][Math.abs(z)%3],{side:T.DoubleSide}),x,2.6,z+.34,g);m.roda(x,z,.42,3)}
  m.placa(-5.4,12,'The wind comes in gusts. Stand behind a mast until it passes. Count to three. Then run like you left something in the oven.');let t=0;
  m.sinc.push(dt=>{const j=MUNDO.jg;if(!j||MAPA!==m||CUT.on)return;t+=dt;const c=t%4.4,on=c>2.4;if(on&&Math.random()<.7)part((Math.random()-.5)*13,.5+Math.random()*2,-2,{vz:11,f:3,s:.2,s1:.5,c:'#ffffff',v:.8,a:.7});if(on&&j.z<9&&j.z>-2&&!A.some(([x,z])=>Math.abs(j.x-x)<.75&&j.z-z>0&&j.z-z<1.7)){const nz=j.z+dt*6.5;if(!MUNDO.bate(j.x,nz))j.poe(j.x,nz)}})}});
/* 4. Vimara: três armaduras, só uma tem alguém honesto lá dentro */
const ARM=[['The first helmet says: "It is not me who holds the key."',0],['The second helmet says: "It is the third one."',0],['The third helmet says: "The second one is lying."',0]];
gin('gM',{nome:'Vimara Gym',par:'#b8b2a6',piso:'laje',cor:'#7390a0',tapete:'#8f1512',sai:['vimara',7.6,-.8],grades:[[3,()=>f_().gM1],[-6,vence('gm_t1','gm_t2')]],
 deco(m){const g=m.g,A=cor('#8d9aa8',{metalness:.7,roughness:.3}),armadura=(x,z,q)=>{const e=new T.Group;e.position.set(x,0,z);g.add(e);cx(.7,.12,.6,cor('#5a544c'),0,.06,0,e);for(const s of[-1,1])mesh(new T.CylinderGeometry(.11,.13,.75,10),A,s*.16,.5,0,e);mesh(new T.CylinderGeometry(.34,.24,.8,12),A,0,1.25,0,e);for(const s of[-1,1]){mesh(new T.SphereGeometry(.17,12,8),A,s*.4,1.55,0,e);mesh(new T.CylinderGeometry(.08,.09,.7,10),A,s*.44,1.18,.04,e)}mesh(new T.SphereGeometry(.24,14,10),A,0,1.9,0,e);cx(.3,.05,.1,cor('#14161c'),0,1.92,.2,e);if(q)cx(.06,.4,.06,cor(q),0,2.3,-.05,e);m.roda(x,z,.42,2)};
  [[-3.6,'#c8452f'],[0,'#2f6fe0'],[3.6,'#2f9a5a']].forEach(([x,c],i)=>{armadura(x,6,c);m.ativ.push({x,z:6.9,verbo:'Knock',f:async()=>{const f=f_();if(f.gM1)return fala('','Empty. Or very, very still.');await fala('',ARM[i][0]);const q=await fala('','Ask this one for the key?',{esc:['Yes','Not yet']});if(q)return;if(i==1){f.gM1=1;som.fx('porta');await fala('','The visor opens. A guard passes you a key and a biscuit. "The third one can\'t know that," he says. "But it\'s right."');return grava()}await fala('','The visor snaps up. "WRONG!" shouts somebody who has been waiting all day to say it.');if(!J.tr['gmx'+i]&&await luta('Suit of Armour',914,[[113,39],[62,39]],{arena:'castelo',din:900,fim:'Clang. That was the sound of my pride.'}))J.tr['gmx'+i]=1}})});
  for(const s of[-1,1])for(let i=0;i<4;i++)armadura(s*6,-10.5+i*3.4,'#d9b45a');m.placa(-5.4,11.6,'Three guards. One holds the key. Two of them tell the truth and one lies. The one with the key is the liar.')}});
/* 5. Ribera: o exame do Gustavo */
const EXAME=[['Question one. Which type laughs at Fire?',['Water','Grass','Ice'],0],['Question two. A Dragon move hits a Fairy. What happens?',['A lot','A little','Nothing at all'],2],['Question three. Your Stellamon is tired and the next gym is far away. What do you do?',['Keep going','Stop and make it soup','Skip a lecture'],1]];
gin('gR',{nome:'Ribera Gym',par:'#e9dcc0',piso:'mad',cor:'#c8452f',tapete:'#2a2a30',sai:['ribera',12.6,6.4],grades:[[3,()=>f_().gR1],[-6,vence('gr_t1','gr_t2')]],
 deco(m){const g=m.g;for(const s of[-1,1])for(const z of[-10,-6.4,-2.8,.8,4.6])for(const x of[5.6])estante(g,s*x,z,2.2,3),m.bloco(s*x-1.2,z-.3,s*x+1.2,z+.4,3);for(const x of[-3.4,3.4])for(const z of[6.2,8.6]){cx(1.6,.08,.7,cor('#a8733f'),x,.8,z,g);cx(.08,.8,.5,cor('#7a4f2a'),x-.7,.4,z,g);cx(.08,.8,.5,cor('#7a4f2a'),x+.7,.4,z,g);m.bloco(x-.8,z-.35,x+.8,z+.35,1)}cx(5,1.8,.1,cor('#24453a'),0,2.2,3.6,g);
  m.ativ.push({x:0,z:4.6,verbo:'Sit the exam',f:async()=>{const f=f_();if(f.gR1)return fala('','Your exam is pinned to the board. Somebody drew a small flame next to the mark.');await fala('','A sheet of paper. "Three questions. No talking. If you get one wrong, you have to battle the invigilator. I love this job. G."');for(const[t,E,c]of EXAME){const r=await fala('',t,{esc:E});if(r!=c){await fala('Invigilator','Pencils down!');const v=await luta('Invigilator',915,[[110,44],[34,44]],{arena:'livros',din:900,fim:'You may resit.'});return}som.fx('ok')}f.gR1=1;som.fx('porta');await fala('','Full marks. The gate behind the blackboard rolls up.');grava()}})}});
/* 6. Jurela: às escuras, três lanternas */
gin('gJ',{nome:'Jurela Gym',par:'#2a2634',piso:'laje',cor:'#8a7ac0',tapete:'#3a3050',sai:['jurela',12.2,-4.6],luz:'abismo',nev:[3,15],grades:[[1,()=>f_().gJ0&&f_().gJ1&&f_().gJ2],[-7,vence('gj_t1','gj_t2')]],
 deco(m){const g=m.g,C=cor('#4a4458',{roughness:1});for(const[x,z,s]of[[-2,9,1.2],[3,8.4,1],[-4.6,6,1.1],[.6,5.6,1.3],[5,4.6,1],[-2.6,3,1.1],[2.4,2.8,.9]]){const r=mesh(new T.IcosahedronGeometry(s,1),C,x,s*.5,z,g);r.scale.y=1.3;m.roda(x,z,s*.92,2)}
  [[-6,3.4],[6,7.4],[3.9,2.2]].forEach(([x,z],i)=>{const e=lamp(m,x,z,J.fl['gJ'+i]?'#ffe9a0':'#3a3446');m.ativ.push({x,z:z+.3,verbo:'Light',f:async()=>{const f=f_();if(f['gJ'+i])return fala('','It burns quietly. It isn\'t afraid of anything.');f['gJ'+i]=1;e.material.color.set('#ffe9a0');som.fx('Fire');const n=[0,1,2].filter(q=>f['gJ'+q]).length;await fala('',n<3?`A small flame. ${n} of 3 lanterns.`:'Three flames. Somewhere ahead, a gate lets go of its breath.');grava()}})});
  m.placa(-5.4,12,'Night Gym. Three lanterns are hiding in the dark. So is everybody else.')}});
/* 7. Compostella: a procissão. As velas acendem-se por uma ordem e repete-se */
gin('gC',{nome:'Compostella Gym',par:'#8f8a9a',piso:'laje',cor:'#7a5bb5',tapete:'#e9e2f4',sai:['compostella',12.2,-4.6],luz:'abismo',grades:[[2,()=>f_().gC1],[-6,vence('gc_t1','gc_t2')]],
 deco(m){const PT=[[-4.4,6],[-1.6,4.4],[1.6,4.4],[4.4,6],[0,8]],E=[];m.seqC=null;const nova=()=>{m.seqC=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,4)};
  PT.forEach(([x,z],i)=>{cx(.4,.7,.4,cor('#6a6478'),x,.35,z,m.g);vela_(m.g,x,.7,z,1.6);const l=mesh(new T.SphereGeometry(.2,12,10),new T.MeshBasicMaterial({color:'#4a4460'}),x,1.42,z,m.g);l.userData.vivo=1;E.push(l);m.roda(x,z,.35,1)});
  const acende=async(i,c)=>{E[i].material.color.set(c);som.notaMemoria?.(260+i*70,.5);await esp(420);E[i].material.color.set('#4a4460');await esp(140)};let at=0;
  m.ativ.push({x:0,z:10.2,verbo:'Watch',f:async()=>{if(f_().gC1)return fala('','The bell rope. The procession has already gone by.');nova();at=0;await fala('','You ring the little bell. The candles light one after another, as if somebody were walking past them.');await esp(300);for(const i of m.seqC)await acende(i,'#d8c8ff')}});brilhoQ(m,0,10.2,'#d8c8ff',()=>!!f_().gC1,1.5);cx(.06,2.6,.06,cor('#c9a05a'),0,2.6,10,m.g);
  PT.forEach(([x,z],i)=>m.ativ.push({x,z:z+.3,verbo:'Touch',f:async()=>{if(f_().gC1)return fala('','Lit. It won\'t go out now.');if(!m.seqC)return fala('','A cold candle. There\'s a small bell by the door.');if(m.seqC[at]==i){at++;acende(i,'#fff2c0');if(at==m.seqC.length){f_().gC1=1;som.fx('porta');await fala('','Four steps, in the same order. The procession lets you through.');grava()}}else{at=0;som.fx('nao');await fala('','The flame bends away from you. Ring the bell and watch again.')}}}));
  m.placa(-5.4,12,'They walk at night and they never look back. Watch where they step, then step there.')}});
/* 8. Nove Ilhas: sem truques, três combates seguidos */
gin('gN',{nome:'Crater Gym',par:'#5a4a48',piso:'barro',cor:'#e07a2a',tapete:'#3a2a2a',d:36,sai:['nineisles',4.2,-2.2],grades:[[7,vence('gn_t1')],[0,vence('gn_t2')],[-8,vence('gn_t3')]],
 deco(m){const g=m.g;for(const s of[-1,1])for(let i=0;i<8;i++){const z=-14+i*4,e=mesh(new T.IcosahedronGeometry(1.1,1),cor('#3a3436',{roughness:1}),s*6.4,.4,z,g);m.roda(s*6.4,z,1,1.4);mesh(new T.CylinderGeometry(.5,.6,.12,14),std({color:'#ff7a2a',emissive:'#ff5a10',emissiveIntensity:1}),s*6.1,.9,z,g)}m.sinc.push(()=>{if(Math.random()<.35)part((Math.random()<.5?-1:1)*(5.6+Math.random()),.9,-14+Math.random()*28,{vy:1.4,f:6,s:.4,s1:1.3,c:'#e8dcd4',v:1.6,a:.4})});m.placa(-5,15,'Crater Gym. No riddles. The ground is hot, the wind is loud, and there are three of us before the Keeper.')}});

/* ---- acrescentos às terras antigas ---- */
M.EX.verdana=m=>{m.erva=m.erva.filter(e=>!(e.x0==4.6&&e.z0==9));casaGin(m,6.4,7.4,'gV',0,{cor:'#3f8a5a'});m.cam(ret(1.4,10,5.8,11.4),'calc');m.placa(2.9,12,'Verdana Gym. Keeper Jacinta. "Wipe your feet. Then wipe them again."')};
M.EX.algaria=m=>{casaGin(m,4.7,-6.6,'gA',1,{w:5.6,cor:'#e0a50c'});m.cam(ret(2.7,-3,4.3,1),'pedra');m.placa(2.4,-2.6,'Algaria Gym. Keeper Leandro. "Bring your own shade."')};
M.EX.aveira=m=>{casaGin(m,7,-.6,'gE',2,{w:5.6,d:3.4,cor:'#5b95ea'});m.placa(4,2,'Aveira Gym. Keeper Marisol. "If your hat is gone, it was a good hat."')};
M.EX.nineisles=m=>{casaGin(m,5.4,-6,'gN',7,{w:5.6,cor:'#e07a2a',parede:'#e8e0d8',telh:'#3a3436'});m.cam(ret(3.4,-2.6,5,1),'terra');m.placa(2.6,-2.2,'Crater Gym. Keeper Vulcana. "Knock loudly. The mountain is louder."')};
/* as portas do castelo de Vimara e da universidade de Ribera dão para os ginásios */
const troca=(id,de,para,sx,sz)=>{const a=MAPAS[id];MAPAS[id]=()=>{const m=a();for(const p of m.portas){let q;try{q=p.m}catch(e){}if(q==de)Object.assign(p,{m:para,sx,sz})}return m}};
/* o castelo e a universidade ficam como monumentos, de porta fechada; o ginásio é o edifício ao lado */
const fecha=(m,q)=>{m.portas=m.portas.filter(p=>{let k;try{k=p.m}catch(e){}return k!=q})};
M.EX.vimara=m=>{fecha(m,'casteloV');casaGin(m,9,-4.6,'gM',3,{cor:'#5a7a8a'});m.placa(5.2,-1.6,'Vimara Gym. Captain Mumadona. "The first king learned to fight here. He lost a lot."')};
M.EX.ribera=m=>{fecha(m,'uni');casaGin(m,14,2.6,'gR',4,{cor:'#c8452f'});m.placa(10.2,5.6,'Ribera Gym. Professor Gustavo. "Lessons at eight. Fire drill at nine."')};

/* ---- terras novas ---- */
/* espigueiro: celeiro de pedra em cima de pés, com frinchas para o vento */
const espig=M.espig=(m,x,z,ry=0,L=3.4)=>{const g=new T.Group,P=cor('#b3aca0',{roughness:.95}),P2=cor('#948d82',{roughness:.95});g.position.set(x,0,z);g.rotation.y=ry;m.g.add(g);for(const a of[-1,1])for(const s of[-1,1]){cx(.22,.9,.22,P2,a*(L/2-.4),.45,s*.38,g);mesh(new T.CylinderGeometry(.32,.32,.1,12),P,a*(L/2-.4),.95,s*.38,g)}cx(L,.14,1.15,P,0,1.06,0,g);for(const s of[-1,1])for(let i=0;i<Math.round(L/.24);i++)cx(.13,1.05,.09,i%4?cor('#9a6a42'):P2,-L/2+.14+i*.24,1.65,s*.5,g);for(const a of[-1,1])cx(.14,1.2,1.1,P,a*L/2,1.7,0,g);
 const t=new T.Shape([[-.72,0],[.72,0],[0,.62]].map(v=>new T.Vector2(...v))),e=new T.ExtrudeGeometry(t,{depth:L+.3,bevelEnabled:false});e.translate(0,0,-(L+.3)/2);const r=mesh(e,P2,0,2.25,0,g);r.rotation.y=PI/2;for(const a of[-1,1]){mesh(new T.ConeGeometry(.12,.5,4),P,a*(L/2),3.05,0,g)}const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry)),w=(L*c+1.2*s)/2,d=(L*s+1.2*c)/2;m.bloco(x-w,z-d,x+w,z+d,3);return m};
const terra=c=>{MAPAS[c.id]=()=>{const m=new Mapa(c.id,{nome:c.nome,mus:c.mus,luz:c.luz||'dia'});m.fundo(c.chao||'relva');m.area(-20,-11,20,12);if(c.S)m.area(-3,11,3,18);if(c.N)m.area(-3,-18,3,-10);if(c.E)m.area(19,-2,27,3);
  m.cam(ret(-20,-.8,20,2),c.piso||'pedra').cam(ret(-1.4,c.N?-20:-8,1.4,c.S?20:10),c.piso||'pedra').cam(cir(0,.6,c.praca||5),c.piso||'pedra');if(c.E)m.cam(ret(18,-.8,30,2),c.piso||'pedra');m.duro=(x,z)=>z>-1&&z<2.2||Math.abs(x)<1.6||Math.hypot(x,z-.6)<(c.praca||5)+.2;if(c.ce)m.ce=c.ce;
  cura_(m,...(c.cura||[-11.6,-6]));loja_(m,...(c.loja||[4.6,-6.6]));c.deco(m);
  if(c.S)m.vai(-3,17.2,3,21,...c.S);if(c.N)m.vai(-3,-21,3,-17.2,...c.N);if(c.E)m.vai(26,-2,30,3,...c.E);
  m.mata(-36,-34,38,30,c.mata||[0,1],2.8);m.relva(...(c.relva||[3600]));m.sp=[0,9];if(c.montes)m.montes(c.montes,-38);return m.acaba()};
 SITIO[c.id]=c.nome;DITO[c.id]=c.dito;NPOS[c.id]=c.np;MUNDO.VP[c.id]=[0,9]};
const PINHO={fundo:['musgo'],mus:'serra',arv:[0,1,'p','k','f'],mata:[[0,1,'p','p']],relva:[5200,'#3f7a42','#8fc05f'],montes:['#6f8a7a','#8aa08f','#5f7a70']};
/* Lindora: a aldeia dos espigueiros, a caminho da fronteira */
terra({id:'lindora',nome:'Lindora',mus:'monsara',luz:'tarde',chao:'serra',np:[672,72],loja:[11.6,-6.4],mata:['c','p',1,0],montes:['#8a8a90','#9a9aa0','#7a8078'],relva:[3400,'#7a7a35','#cdb85a'],dito:'A granite village where the maize sleeps in better houses than the people.',S:['mo_a',0,0,0],N:['ge_a',0,-1.2,PI],
 deco(m){for(const[x,z,r]of[[-15,5,.1],[-10.6,5.6,-.1],[-6.4,6.6,.2],[-15.4,8.8,0],[-10.4,9.2,.12],[14.6,6,.1],[9.6,6.4,-.15],[14,9.4,0]])espig(m,x,z,r,3.2);for(const[x,z]of[[-5,-6.6],[5,-6.6]])m.casa(x,z,{w:3.8,d:3.2,pisos:1,parede:'#b8b0a2',por:'#7a4a2a',telh:'#6a6460'});mesh(new T.IcosahedronGeometry(2.2,1),cor('#a59d90',{roughness:1}),-17.4,-1.4,-3.4,m.g);m.roda(-17.4,-3.4,1.8,1);
  m.arvs([[18.4,-9,1.1,'c'],[-18.6,-9.4,1,'p'],[18.4,10,1,'p'],[-3.4,10,1,'k'],[4,9.8,1,'k']]);m.placa(2.4,12.6,'Lindora. The granaries stand on mushrooms of stone so that nothing small can climb in. Nothing small has given up yet.');m.placa(2.4,-9,'North: Heather Road, to Jurela and the great park.');m.item(17.8,-3.6,'canja',3);m.item(-18.4,2.6,'guia3',5)}});
/* Jurela: as termas à porta do parque. Tem o sexto ginásio */
terra({id:'jurela',nome:'Jurela',mus:'dourin',luz:'dia',chao:'musgo',np:[708,94],loja:[4.8,-6.6],mata:[0,1,2,'p'],montes:['#6f8a7a','#8aa08f','#5f7a70'],relva:[3800,'#3f8a42','#8fd05f'],dito:'A spa town at the gate of the park. People come for the water and stay because the water made them sleepy.',S:['ge_a',0,0,0],N:['geres',0,11,PI],
 deco(m){casaGin(m,13.4,-7.4,'gJ',5,{cor:'#6a5aa0',parede:'#d8d2e4',telh:'#4a4458'});const g=m.g,B=cor('#f4ecdc');/* colunata em meia-lua com a fonte quente */
  for(let i=0;i<9;i++){const a=PI*.15+i*PI*.7/8,x=-12.4+Math.cos(a)*4.6,z=5+Math.sin(a)*3.4;mesh(new T.CylinderGeometry(.18,.22,2.8,12),B,x,1.4,z,g);m.roda(x,z,.26,3)}for(let i=0;i<8;i++){const a=PI*.15+(i+.5)*PI*.7/8;const e=cx(1.7,.3,.6,B,-12.4+Math.cos(a)*4.6,2.95,5+Math.sin(a)*3.4,g);e.rotation.y=-Math.atan2(Math.cos(a)*3.4,-Math.sin(a)*4.6)}
  mesh(new T.CylinderGeometry(2.1,2.3,.5,26),cor('#cfc6b6'),-12.4,.25,5,g);const w=mesh(new T.CylinderGeometry(1.8,1.8,.06,26),matAgua('#6fd0c8'),-12.4,.5,5,g);w.userData.vivo=1;m.roda(-12.4,5,2.2,.6);m.sinc.push(()=>{if(Math.random()<.2)part(-12.4+(Math.random()-.5)*3,.6,5+(Math.random()-.5)*3,{vy:.7,f:6,s:.4,s1:1.4,c:'#ffffff',v:1.8,a:.35})});
  m.casa(9.6,7.6,{w:5.6,d:3.4,pisos:3,parede:'#f3d9c2',por:'#7a3a3a',telh:'#8a4a34'});m.casa(16,7.8,{w:4,d:3.4,parede:'#e4ecd8',por:'#2f7a5a'});m.casa(-5,-6.8,{w:3.8,d:3.2,parede:'#fbf1dc',por:'#2f5fb0'});
  m.arvs([[-18.6,-9,1.2,0],[-18.4,9.8,1.2,1],[18.6,2.8,1.1,0],[-3.6,9.8,1,'h'],[3.8,9.8,1,'r'],[-17.8,.2,1,2]]);m.placa(2.4,12.6,'Jurela. The water is hot, free, and tastes of coins.');m.placa(2.4,-9,'The Great Park. No walls from here on. Take a coat, take soup, tell somebody.');m.placa(10.2,-4.4,'Jurela Gym. Keeper Noitibó. "Mind the step. I won\'t tell you which."');m.item(18.4,10.4,'rebucado',3);m.item(-18.4,-4,'cafe',2)}});
/* Pitela: a aldeia do alto, com as ruínas do mosteiro */
terra({id:'pitela',nome:'Pitela',mus:'santuario',luz:'poente',chao:'serra',np:[772,86],loja:[11.6,-6.4],piso:'terra',mata:['c','p','k'],montes:['#7a7a8a','#8a8a9a','#9a9aa8'],relva:[3400,'#7a7035','#c8b060'],dito:'The highest village in Stella. The clouds come in without knocking.',S:['geres',38,-52,0],
 deco(m){for(const[x,z,c]of[[-6,-6.6,'#7a4a2a'],[4.6,-6.8,'#4a5a3a'],[-15.6,6.6,'#7a4a2a'],[14.8,7,'#5a3a2a'],[-9.6,8.2,'#4a5a3a']])m.casa(x,z,{w:3.8,d:3.2,pisos:1,parede:'#a8a094',por:c,telh:'#8a7440'});const g=m.g,P=cor('#9a9488',{roughness:1});/* arcos partidos */
  for(let i=0;i<4;i++){const x=7+i*2.6;cx(.5,2.8-(i%2)*.9,.5,P,x,1.4-(i%2)*.45,8.6,g);m.roda(x,8.6,.4,3);if(i<3&&i!=1){const a=mesh(new T.TorusGeometry(1.3,.22,6,14,PI),P,x+1.3,2.7,8.6,g)}}espig(m,-15.6,1.2+3,.1,2.8);
  m.arvs([[-18.6,-9.6,1,'p'],[18.4,-9.6,1,'c'],[18.6,4,.9,'k'],[-3.6,10,1,'k']]);m.placa(2.4,12.6,'Pitela. If you can read this, the cloud has lifted. Welcome to Tuesday.');m.item(18.2,1.4+2.4,'guia3',6);m.item(-18.4,-3.4,'canja',4)}});
/* Combarra: a vila de costa do outro lado */
terra({id:'combarra',nome:'Combarra',mus:'ondaria',luz:'mar',chao:'areia',np:[566,-38],loja:[11.6,-6.4],piso:'pedra',mata:['m',2,'k'],montes:0,relva:[2200,'#7fa04a','#d0d080'],dito:'A Galician harbour where the granaries have their feet in the sea.',E:['ponteI',0,-46,0],N:['ga_a',0,-1.2,PI],
 deco(m){agua(m,-90,13,90,50,'#2f8fb8',-.5,1);for(let i=0;i<6;i++)espig(m,-15+i*5.4+(i>2?3:0),10.4,PI/2*0+.04*(i-3),2.8);for(const[x,z,c]of[[-5.4,-6.6,'#2f6fe0'],[5.4,-6.6,'#c8452f'],[-16.8,-3+8,'#2f8a5a'],[14.6,5.4,'#f2b61e']])m.casa(x,z,{w:3.8,d:3.2,pisos:2,parede:'#d8d2c6',por:c,telh:'#b8552f'});
  for(const[x,c]of[[-9.6,'#c8452f'],[2.6,'#2f8a5a'],[10,'#2f6fe0']]){const b=mesh(new T.SphereGeometry(1,16,8,0,6.3,PI/2,PI/2),cor(c),x,.15,15.2,m.g);b.scale.set(1.7,.8,.7)}m.arvs([[-18.6,-9.6,1.1,2],[18.4,-9.6,1.1,2],[-9,-2.6-6,1,'h']]);m.placa(2.4,-9,'North: the Way of Shells, to Compostella.');m.placa(16.6,3,'East: the border bridge, to Monsara.');m.placa(-2.6,8,'Combarra. Harbour side. The boats answer to first names only.');m.item(-18.2,8,'canja',5);m.item(17.8,-3.2,'cafe',3)}});
/* Compostella: a cidade da estrela. Tem o sétimo ginásio */
terra({id:'compostella',nome:'Compostella',mus:'tagira',luz:'poente',chao:'serra',np:[640,-88],loja:[-5,8.4-15],cura:[-11.8,-6],praca:7,mata:[0,2,'c'],montes:['#7f8a80','#90a08a','#6f7a78'],relva:[2600,'#5f8a42','#b0c060'],dito:'The city at the end of every road. People arrive on their knees, laughing, and ask where to eat.',S:['ga_b',0,0,0],
 deco(m){casaGin(m,13.4,-7.4,'gC',6,{cor:'#6a4aa8',parede:'#cfc8d8',telh:'#5a5468'});const g=m.g,P=std({map:(()=>{const t=tx('lj',lajeT).clone();t.repeat.set(3,3);t.needsUpdate=true;return t})(),color:'#cdbd9a'}),P2=cor('#b09a72',{roughness:.95});
  /* fachada da catedral: duas torres, corpo com janela em estrela e escadaria */
  cx(9,8,2.4,P,3.2,4,-13,g);for(const s of[-1,1]){cx(2.4,12.5,2.4,P,3.2+s*4.6,6.25,-13,g);cx(2.7,.4,2.7,P2,3.2+s*4.6,9.2,-13,g);cx(1.7,2.6,1.7,P,3.2+s*4.6,13.6,-13,g);mesh(new T.SphereGeometry(.95,16,10,0,6.3,0,PI/2),P2,3.2+s*4.6,14.9,-13,g);mesh(new T.ConeGeometry(.3,1.6,8),P2,3.2+s*4.6,16.4,-13,g)}
  {const st=new T.Shape;for(let i=0;i<16;i++){const a=i*PI/8,q=i%2?.5:1.25;st[i?'lineTo':'moveTo'](Math.sin(a)*q,Math.cos(a)*q)}const e=mesh(new T.ExtrudeGeometry(st,{depth:.1,bevelEnabled:false}),std({color:'#ffe9a8',emissive:'#ffcf5a',emissiveIntensity:.7}),3.2,5.6,-11.75,g)}cx(2.6,3.6,.2,cor('#4a3224'),3.2,1.8,-11.75,g);for(let i=0;i<4;i++)cx(6-i*.7,.18*(i+1),2.2-i*.5,P2,3.2,.09*(i+1),-11+(-i*.25),g);m.bloco(-3,-14.4,9.4,-10,9);
  m.casa(-14.6,7.6,{w:4.6,d:3.4,pisos:3,parede:'#d8cfc0',por:'#4a5a7a',telh:'#a8562f'});m.casa(-8.8,8.2,{w:4.4,d:3.4,pisos:2,parede:'#e4dccb',por:'#7a3a3a',telh:'#a8562f'});m.casa(9.4,8,{w:4.8,d:3.4,pisos:3,parede:'#cfc6b4',por:'#2f6a4a',telh:'#a8562f'});m.casa(15.4,7.4,{w:4,d:3.4,pisos:2,parede:'#e0d6c4',por:'#4a4a7a',telh:'#a8562f'});
  for(const[x,z]of[[-6,4],[6,4],[-6,-2.6],[6.6,-2.6]]){poste(g,x,z);m.roda(x,z,.2)}{const v=mesh(new T.CylinderGeometry(1.1,1.25,.5,8),P2,0,.25,2.2+2.6,g);mesh(new T.CylinderGeometry(.12,.16,1.4,10),P2,0,1.1,4.8,g);mesh(new T.SphereGeometry(.34,12,8,0,6.3,0,PI/2),std({color:'#f4ead2'}),0,1.8,4.8,g);m.roda(0,4.8,1.2,1)}
  m.placa(2.6,12.6,'Compostella. Field of the star. You have arrived. Sit down.');m.placa(10,-4.4,'Compostella Gym. Keeper Estadea. "Bring no candle. We have plenty."');m.item(18.4,2.8+1,'guia3',6);m.item(-18.4,-9.6,'filigrana',1,1);m.item(-18.2,3.6,'canja',5)}});

/* ---- a ponte da fronteira ---- */
MAPAS.ponteI=()=>{const m=new Mapa('ponteI',{nome:'Border Bridge',mus:'r3',luz:'tarde',base:'r3',cz:-20});m.fundo('relva');agua(m,-90,-36,90,-8,'#3a86a8',-1.6);m.area(-2.1,-52,2.1,8).area(-7,-2,7,5).area(-7,-52,7,-42);m.cam(ret(-1.4,-54,1.4,10),'pedra');m.duro=(x,z)=>Math.abs(x)<2;
 const g=m.g,P=cor('#c4bba8',{roughness:.95}),P2=cor('#a39a88',{roughness:.95});cx(4.8,.5,32,P,0,-.2,-22,g);for(const s of[-1,1]){cx(.36,.9,32,P2,s*2.3,.45,-22,g);for(let i=0;i<5;i++){const e=mesh(new T.CylinderGeometry(.5,.7,3.4,10),P2,s*1.9,-1.5,-10-i*6,g)}m.bloco(s*2.3-.3,-38,s*2.3+.3,-6,1)}for(let i=0;i<5;i++){const a=mesh(new T.TorusGeometry(2.6,.4,8,16,PI),P2,0,-2,-13-i*6+3,g);a.rotation.y=PI/2}
 cx(.5,1.6,.5,P2,2.9,.8,-22,g);m.placa(2.9,-3,'South: Monsara. "Come back soon." Somebody has added: "and bring bread."');m.placa(-2.9,-44,'North: Galiza. "Same rain, different umbrella."');m.vai(-7,6.6,7,10,'mo_b',0,0,0);m.vai(-7,-56,7,-50.4,'combarra',24,.6,-PI/2);
 m.arvs([[-5.6,3,1.1,0],[5.8,3.4,1.1,1],[-5.8,-46,1.1,2],[5.8,-47,1.1,0]]);m.mata(-34,-74,34,24,[0,1,2],2.8);m.relva(3000);m.sp=[0,0];m.montes(['#7f9a80','#90a88a','#6f8a78'],-76);return m.acaba()};
/* rotas novas */
const O_GA={mus:'caminho',luz:'dia',fundo:['musgo'],arv:[0,2,'c','h','f'],mata:[[0,2,'c',1]],relva:[5200,'#4a8a3a','#a0d060'],montes:['#7f9a80','#90a88a','#6f8a78']};
const poeT=(d,de,para)=>{const t=troco(d);t.de=de;t.para=para;return t};
poeT({id:'ge_a',base:'r5',nome:'Heather Road',sub:'The Pass',tab:'ge_a',niv:[50,53],o:{...PINHO,fundo:['serra'],mus:'serra',luz:'dia'},pernas:5,placa:'Heather Road. North: Jurela. If the ground is purple, you\'re on the right path.',placaFim:'Jurela. You can smell the hot water from here.',itens:[['canja',2],['cafe',1],['guia3',3]],gente:[{},{},{}]},['lindora',0,-15.6,0],['jurela',0,15.6,PI]);
poeT({id:'ga_a',base:'r2',nome:'Way of Shells',sub:'The Eucalypts',tab:'ga',niv:[54,56],o:O_GA,pernas:5,placa:'Way of Shells. Follow the yellow arrows. They have never been wrong. They have been rude.',itens:[['canja',2],['guia3',3]],gente:[{},{},{}]},['combarra',0,-15.6,0],['ga_b',0,-1.2,PI]);
poeT({id:'ga_b',base:'r2',nome:'Way of Shells',sub:'Hill of Joy',tab:'ga',niv:[55,57],o:O_GA,pernas:4,placa:'Hill of Joy. From the top you can see the towers. People cry here. It\'s allowed.',placaFim:'Compostella. Nearly there. Then there.',itens:[['rebucado',2],['cafe',2]],gente:[{},{},{}]},['ga_a',0,0,0],['compostella',0,15.6,PI]);
{const A=TROCOS.find(t=>t.id=='ga_a'),B_=TROCOS.find(t=>t.id=='ga_b'),G_=TROCOS.find(t=>t.id=='ge_a');B_.de=['ga_a',A._sai[0],A._sai[1],0];M.saiGe=G_._sai;M.saiGb=B_._sai}
/* Monsara: a estrada da fronteira deixa de dar a volta. Um lado sobe a Lindora, o outro vai à ponte */
{const A=TROCOS.find(t=>t.id=='mo_a'),B_=TROCOS.find(t=>t.id=='mo_b');A.para=['lindora',0,15.6,PI];A.placaFim='Lindora, village of granaries. North from there, the great park.';B_.de=['ponteI',0,4,PI];B_.placa='The border bridge. One foot in each country is allowed. Three is not.';M.saiMo=A._sai}
{const a=MAPAS.lindora;MAPAS.lindora=()=>{const m=a();for(const p of m.portas)if(p.m=='mo_a'){p.sx=M.saiMo[0];p.sz=M.saiMo[1]}return m};const b=MAPAS.jurela;MAPAS.jurela=()=>{const m=b();for(const p of m.portas)if(p.m=='ge_a'){p.sx=M.saiGe[0];p.sz=M.saiGe[1]}return m};const c=MAPAS.compostella;MAPAS.compostella=()=>{const m=c();for(const p of m.portas)if(p.m=='ga_b'){p.sx=M.saiGb[0];p.sz=M.saiGb[1]}return m}}

/* ---- Gerês: uma zona só, aberta, com cinco paisagens ---- */
M.GER={bosque:[0,-8],quedas:[-38,-22],lago:[38,-20],alto:[0,-46],rio:[-14,-74]};
MAPAS.geres=()=>{const m=new Mapa('geres',{nome:'The Great Park',mus:'serra',luz:'dia',cz:-34,base:'r5'});m.fundo('musgo',230);const R=sem(77),g=m.g;
 m.area(-3,2,3,16).area(0,-8,22).area(-38,-22,17).area(38,-20,18).area(-22,-52,24,-30).area(0,-46,24).area(-20,-14,20,-4).area(-30,-26,30,-12).area(-14,-72,14).area(-8,-68,8,-50).area(22,-54,42,-46).area(30,-56,9);
 for(const[x,z,r,t]of[[0,-46,21,'serra'],[30,-51,8,'serra'],[38,-20,15,'areia'],[-14,-73,11,'cinza']])m.cam(cir(x,z,r),t);
 const cam_=(...P)=>{const L=curva(P);const s=fita(L,1.3,R);s._org=1;s._trilho=Trilhos.ativo;m.cam(s,'terra');(m._L??=[]).push(L)};cam_([0,15],[0,2],[-3,-10],[2,-22],[0,-36],[0,-50]);cam_([-1,-12],[-16,-16],[-32,-20]);cam_([1,-16],[16,-17],[27,-20]);cam_([0,-48],[14,-52],[36,-52]);cam_([0,-50],[-4,-60],[-12,-70],[-14,-80]);
 m.duro=(x,z)=>(m._L||[]).some(l=>l.some(p=>Math.hypot(x-p[0],z-p[1])<1.5));
 /* cascata a poente: parede de rocha, três quedas e poço */
 for(let i=0;i<16;i++){const a=PI*.75+i*PI*.62/15,x=-38+Math.cos(a)*17,z=-22+Math.sin(a)*16,s=2.2+R()*1.6;const e=mesh(new T.IcosahedronGeometry(s,1),cor(i%2?'#8a8f8a':'#767d78',{roughness:1}),x,1.4+R(),z,g);e.scale.y=1.7;m.roda(x,z,s*.9,5)}
 for(const[x,z]of[[-50.4,-29],[-48.6,-32]]){const w=mesh(new T.PlaneGeometry(2.4,6),matAgua('#bfe8f4'),x,3,z,g);w.rotation.y=.9;w.userData.vivo=1}m.charco(-49,-30,-40,-22,'ge_cas',4,'#4fb0c8');m.sinc.push(()=>{if(MAPA===m&&Math.random()<.6)part(-48+Math.random()*2,.4,-28+Math.random()*2,{vy:1,f:3,s:.4,s1:1.4,c:'#eafaff',v:.7,a:.6})});
 /* albufeira a nascente, com a aldeia que ficou debaixo de água: só se vê o telhado do campanário */
 m.charco(36,-28,50,-13,'ge_alb',5,'#2f86a8');cx(1.2,1.6,1.2,cor('#a59d90'),44,.5,-21,g);mesh(new T.ConeGeometry(1,1.1,4),cor('#8a4a34'),44,1.8,-21,g).rotation.y=PI/4;m.roda(44,-21,1,2);
 for(const[x0,z0,x1,z1,t,n]of[[-16,-6,-8,2,'ge_car',4],[8,-10,17,-2,'ge_car',4],[-14,-24,-6,-15,'ge_car',4],[-34,-14,-26,-9,'ge_car',3],[24,-12,32,-6,'ge_car',3],[-18,-44,-9,-34,'ge_ser',4],[8,-46,18,-37,'ge_ser',4],[-14,-60,-7,-53,'ge_ser',3],[26,-60,36,-56,'ge_ser',3],[-25,-76,-18,-66,'ge_rio',4],[-10,-80,-3,-72,'ge_rio',4]])m.alta(x0,z0,x1,z1,t,n);
 lagoa(m);
 /* pedras grandes no alto e carvalhos no bosque */
 for(const[x,z,s]of[[-4,-40,1.6],[5,-56,2],[-19,-50,1.7],[20,-50,1.8],[12,-32,1.5],[-10,-31,1.3]]){const e=mesh(new T.IcosahedronGeometry(s,1),cor('#a09a92',{roughness:1}),x,s*.4,z,g);e.rotation.y=x;m.roda(x,z,s*.95,2)}
 const L=[];for(let i=0;i<150;i++){const x=-52+R()*106,z=-82+R()*94;if(!m.livre(x,z)||m.duro(x,z)||m.erva.some(e=>x>e.x0-1&&x<e.x1+1&&z>e.z0-1&&z<e.z1+1)||m.col.some(c=>c.r!=null&&Math.hypot(c.x-x,c.z-z)<c.r+1.2)||L.some(p=>Math.hypot(p[0]-x,p[1]-z)<3.4)||Math.abs(x)<4&&z>-4)continue;const alto=z<-30&&z>-62;L.push([x,z,.9+R()*.4,alto?['k','p','k'][i%3]:['c',0,1,'f','k'][i%5]])}m.arvs(L.slice(0,72));
 /* porta selada da Quiet Room, na margem ao fundo */
 cx(5.4,4.4,1.4,cor('#6a6670',{roughness:1}),-14,2.2,-86,g);cx(2,3,.2,cor('#3a3640'),-14,1.5,-85.2,g);m.area(-15.4,-86,-12.6,-78);m.bloco(-17,-87,-15,-84.8,4);m.bloco(-13,-87,-11,-84.8,4);m.portas.push({x:-14,z:-84.6,r:.9,m:'quieto',sx:0,sz:14});for(const s of[-1,1])vela_(g,-14+s*1.7,0,-84.6,1.6);
 m.placa(2.4,8,'The Great Park. Oak wood ahead, falls to the west, the drowned village to the east, the High Moor north. There is no right way round.');m.placa(-22,-19.6,'The Falls. If you want to talk, you will have to shout.');m.placa(24,-21.6,'The Drowned Village. They moved the people. They forgot to move the bell.');m.placa(2.6,-47,'The High Moor. East: Pitela. North: the river margin, where the path stops being sure of itself.');m.placa(-11,-68,'The Margin. Whoever painted this sign has gone home.');
 for(const[x,z,k,q,e]of[[-16.6,-12.6,'guia3',5],[17,-13,'canja',4],[-28,-30,'cafe',3],[-40,-9,'c_neve',1],[30,-8,'rebucado',3],[48,-9.6,'filigrana',1,1],[-20,-38,'nata',2],[20,-34,'guiaN',6],[36,-58,'canja',5],[-24,-64,'cafe',4],[-4,-66,'nata',2,1]])if(IT[k])m.item(x,z,k,q,e||0);
 m.vai(-3,14.4,3,18,'jurela',0,-15.6,0);m.vai(41,-55,46,-45,'pitela',0,15.6,PI);m.mata(-64,-98,64,26,[0,1,'c','p'],3,6);m.relva(6500,'#3f7a3a','#9fc860');m.sp=[0,8];m.montes(['#6f8a7a','#8aa08f','#7a7a90'],-104);return m.acaba()};
SITIO.geres='The Great Park';DITO.geres='Oak, water, heather and stone, with no walls between them. Nobody has ever seen all of it.';NPOS.geres=[742,118];MUNDO.VP.geres=[0,9];NPOS.ge_a=[690,82];NPOS.ga_a=[600,-60];NPOS.ga_b=[620,-74];NPOS.ponteI=[596,8];NPOS.quieto=[742,118];for(const k of['ge_car','ge_cas','ge_ser','ge_alb','ge_rio'])ZDE[k]='geres';ZDE.ge_a='ge_a';ZDE.ga='ga_a';
/* ---- a Quiet Room: prateleiras cheias de luzes ---- */
MAPAS.quieto=()=>{const m=sala('quieto',{nome:'The Quiet Room',mus:'santuario',w:20,d:32,piso:'laje',par:'#26243a',sai:['geres',-14,-82.4,0],luz:'abismo'});m.semMonta=1;const g=m.g,W_=cor('#3a3448'),R=sem(5);cx(2.6,.02,28,cor('#4a4670'),0,.012,0,g);const N=420,q=new T.InstancedMesh(new T.SphereGeometry(.075,8,6),new T.MeshBasicMaterial({color:'#fff'}),N),o=new T.Object3D,cc=new T.Color;let n=0;
 for(const s of[-1,1])for(let i=0;i<7;i++){const x=s*(i%2?8.6:6.2),z=-12+i*3.6;cx(4,.1,.7,W_,x,.5,z,g);for(let k=0;k<4;k++)cx(4,.08,.7,W_,x,.5+k*.75,z,g);for(const e of[-1,1])cx(.1,3,.7,W_,x+e*2,1.5,z,g);m.bloco(x-2.1,z-.4,x+2.1,z+.4,3);for(let k=0;k<4;k++)for(let j=0;j<7&&n<N;j++){o.position.set(x-1.7+j*.56+(R()-.5)*.1,.68+k*.75,z+(R()-.5)*.3);o.updateMatrix();q.setMatrixAt(n,o.matrix);q.setColorAt(n++,cc.set(['#ffe9a8','#bfe6ff','#d8c8ff','#ffd0dc'][R()*4|0]))}}q.count=n;q.userData.vivo=1;g.add(q);m.luzes=q;
 for(const x of[-2.6,2.6])for(const z of[9,3,-3,-9])vela_(g,x,0,z,1.3);cx(1.1,.5,1,W_,0,.25,-13.4,g);m.nev=[12,40];m.acaba();return m};
/* Interiors of Stella. Geometry in local map coordinates, no new blockers on the puzzle routes. */
const halls={
 gA:['#17658a','#fff2c3','#ffbd27',12],gE:['#15537a','#f7eee0','#49d7d4',8],
 gM:['#81273c','#526477','#e6bc72',4],gR:['#672b22','#402831','#ffc674',8],
 gJ:['#17143b','#352761','#87ecff',7],gC:['#352352','#615387','#ffacde',12],
 gN:['#371c29','#241d2c','#ff772c',6],
 el1:['#187488','#f9ca91','#fff1b6',10],el2:['#19544f','#673926','#ffd383',8],
 el3:['#661632','#181b39','#ffce83',12],el4:['#a32a70','#ffc3c8','#fff29a',5]
};
function interior(m){
 const id=m.id,[base,wall,light,n]=halls[id],elite=id.startsWith('el'),d=elite?10:id==='gN'?18:15,z=elite?-5.4:3.4-d,g=m.g;
 const ink=cor(base),stone=cor(wall),gold=cor('#eeb458'),milk=cor('#fff1cd'),oak=cor('#633422'),glow=new T.MeshBasicMaterial({color:light});
 const box=(x,y,b,w,h,l,c,p=g)=>cx(w,h,l,c,x,y,b,p);
 function orb(x,y,b,w,h,r,c,p=g){const e=mesh(new T.SphereGeometry(1,12,8),c,x,y,b,p);e.scale.set(w,h,r);return e}
 function disc(x,y,b,r,c){return mesh(new T.CylinderGeometry(r,r,.012,64),c,x,y,b,g)}
 function hoop(x,y,b,r,c){return mesh(new T.TorusGeometry(r,.052,6,48),c,x,y,b,g)}
 const post=(x,b,h,c)=>{mesh(new T.CylinderGeometry(.2,.3,h,10),c,x,h/2,b,g);for(const y of [.23,h-.23])box(x,y,b,.65,.25,.65,gold)};
 const flag=(x,b,c)=>{box(x,2.38,b,1.42,3,.09,c);box(x,3.98,b,1.8,.12,.19,gold);box(x,1,b,.98,.98,.08,c).rotation.z=PI/4;box(x,2.4,b+.08,.73,.73,.06,gold).rotation.z=PI/4;box(x,2.4,b+.13,.45,.45,.06,ink).rotation.z=PI/4};
 const back=.24-d;
 box(0,2.32,back,elite?14.95:13.9,4.64,.18,stone);
 for(let i=-3;i<=3;i++)post(i*2.15,back+.16,4.65,ink);
 for(const side of [-1,1]){
  const x=side*1.52;
  box(side*.76,.031,0,1.52,.012,d*2-2,ink);
  for(const u of [0,.16])box(x-side*u,.041,0,.053,.01,d*2-2,gold);
  for(let j=1-d;j<d-1;j++){
   box(x-side*.32,.045,j,.13,.01,.13,glow).rotation.y=PI/4;
   if(j%3===0)post(side*(elite?7.1:6.78),j,4.2,ink)
  }
  for(const y of [.32,3.62])box(side*(elite?7.26:6.9),y,0,.12,.15,d*2,gold)
 }
 for(const [r,y,c] of [[2.93,.055,ink],[2.78,.066,gold],[2.66,.076,stone],[2.27,.086,ink]])disc(0,y,z,r,c);
 for(let j=0;j<n*2;j++){const a=j*PI/n;
  box(2.46*Math.sin(a),.092,z+2.46*Math.cos(a),.21,.012,.21,j%2?gold:ink).rotation.y=PI/4+a;
  if(j%2)continue;
  const u=Math.sin(a),v=Math.cos(a);
  if(id==='gE'||id==='gM'||id==='gN'){
   const shape=new T.Shape();shape.moveTo(0,2.18);shape.lineTo(-.39,.8);shape.lineTo(0,1.08);shape.lineTo(.39,.8);shape.closePath();
   const arrow=mesh(new T.ShapeGeometry(shape),glow,0,.105,z,g);arrow.rotation.order='YXZ';arrow.rotation.x=-PI/2;arrow.rotation.y=a
  }else if(id==='el3'){
   orb(u*1.52,.1,z+v*1.52,.18,.01,.15,glow);
   box(u*1.13,.1,z+v*1.13,.055,.012,.82,glow).rotation.y=a
  }else if(id==='el2'||id==='gR'){
   box(u*1.4,.1,z+v*1.4,.62,.012,1.12,glow).rotation.y=a+.24;
   for(let h=0;h<3;h++)box(u*(1.16+h*.16),.112,z+v*(1.16+h*.16),.38,.009,.05,ink).rotation.y=a+.24
  }else if(id==='gJ'){
   orb(u*1.48,.1,z+v*1.48,.44,.009,.44,glow);
   orb(u*1.34+.1,.112,z+v*1.34,.4,.008,.4,ink)
  }else if(id==='el4'){
   for(const side of [-1,1])orb(u*1.55+side*v*.23,.1,z+v*1.55-side*u*.23,.3,.01,.59,glow).rotation.y=a+side*.59
  }else orb(u*1.32,.1,z+v*1.32,.28,.009,.78,glow).rotation.y=a
 }
 disc(0,.115,z,.66,gold);disc(0,.124,z,.53,ink);
 let phase=0;
 m.sinc.push(dt=>{
  phase+=dt;
  if(MAPA!==m||phase<.16)return;
  phase=0;
  if(['gN','gC','gJ','el1','el4','gA','el3'].includes(id)){
   const side=Math.random()<.5?1:-1;
   part(side*(2.6+Math.random()*1.7),.45,z-1+Math.random()*2,{vy:.84,vx:side*.12,s:.15,s1:.02,c:light,v:2.6,a:.85,f:1})
  }
 });
 const b=back+.55;
 function sun(x,y,b,r){
  hoop(x,y,b,r,gold);orb(x,y,b,r*.64,r*.64,.12,glow);
  for(let i=0;i<16;i++){const a=i*PI/8;box(x+Math.sin(a)*r*1.22,y+Math.cos(a)*r*1.22,b,.09,r*(i%2?.28:.65),.14,gold).rotation.z=-a}
 }
 function books(x,b,w){
  box(x,1.92,b,w,3.84,.5,oak);
  for(let j=0;j<5;j++){
   box(x,.24+j*.7,b+.34,w,.09,.38,gold);
   for(let i=0;i<Math.floor(w*5);i++){const h=.39+.18*Math.abs(Math.sin(i*12+j));box(x-w/2+.11+i*.2,.28+j*.7+h/2,b+.3,.17,h,.3,[ink,milk,stone,cor('#338581'),cor('#a74731')][(j*2+i*3)%5])}
  }
 }
 function vase(x,y,b,k){
  const v=mesh(new T.LatheGeometry([[0,0],[.3,0],[.46,.38],[.43,.68],[.2,.88],[.19,1.04],[.27,1.09],[.19,1.12]].map(p=>new T.Vector2(...p)),20),k%2?milk:cor('#c4653a'),x,y,b,g);
  for(const [h,r]of[[.38,.46],[.6,.45],[1.08,.27]])hoop(x,y+h,b,r,k%2?ink:gold).rotation.x=PI/2
 }
 if(id==='gA'){
  sun(0,2.4,b,1.35);
  for(let i=-2;i<=2;i++)if(i){const x=i*2.15;box(x,1.28,b,1.68,2.56,.12,ink);orb(x,2.53,b,.84,.84,.08,ink);hoop(x,2.4,b+.1,.54,gold)}
  for(const s of [-1,1])for(let j=-12;j<=12;j+=3){box(s*6.66,1.96,j, .12,2.62,2.12,ink);orb(s*6.47,2.25,j,.17,.67,.67,glow)}
 }
 if(id==='gE'){
  for(let i=-3;i<=3;i++){box(i*2,1.9,b,1.91,3.76,.12,cor('#80d8ea'));box(i*2,.68,b+.1,1.96,1.36,.1,ink)}
  for(const s of [-1,1]){
   box(s*6.31,.048,0,1.22,.025,28,cor('#2fc7cc'));
   for(let i=-12;i<=12;i+=2){box(s*6.6,.6,i,.22,1.2,.22,oak);box(s*6.6,1.17,i,.27,.15,.27,milk)}
   for(let j=0;j<3;j++)orb(s*3.35,1.3+j*.11,b+.4,.9-j*.12,.16,.3,[ink,gold,milk][j]);
   box(s*3.35,2.63,b+.4,.09,2.67,.08,oak);
   for(let j=0;j<12;j++){const w=1.28-j*.1;box(s*(3.46+w/2),1.81+j*.16,b+.42,w,.17,.08,j%4?milk:cor('#ee6141'))}
  }
  hoop(0,2.56,b+.3,1,gold);for(let i=0;i<4;i++)box(0,2.56,b+.3,.1,2.52,.1,oak).rotation.z=i*PI/4
 }
 if(id==='gM'){
  for(let j=0;j<8;j++)for(let i=-5;i<=5;i++)box(i*1.26+(j%2)*.6,.29+j*.57,b,1.23,.54,.24,cor(j%2?'#65758c':'#77899b'));
  for(const x of [-4,0,4])flag(x,b+.24,ink);
  for(const s of [-1,1]){
   box(0,2.36,b+.48,.15,2,.08,milk).rotation.z=s*.71;
   box(s*.48,1.8,b+.55,.62,.12,.09,gold).rotation.z=s*.71
  }
  for(const s of [-1,1])for(let i=-12;i<=12;i+=4){box(s*6.58,2.5,i,.2,3,1.76,ink);box(s*6.43,2.5,i,.13,.85,.85,gold).rotation.x=PI/4}
 }
 if(id==='gR'||id==='el2'){
  for(const x of [-4.54,4.54])books(x,b,4.2);
  if(id==='el2')for(const s of [-1,1]){
   const x=s*2.95;
   box(x,2.25,b+.82,.078,3,.12,gold).rotation.z=-s*.39;
   for(let i=0;i<9;i++)orb(x+s*(i-4)*.11,2.4+i*.13-.5,b+.75,.52-.036*i,.12,.08,milk).rotation.z=s*.62
  }
  if(id==='el2')for(const s of [-1,1])for(const k of [-5,1,6])books(s*6,k,2);
  for(const s of [-1,1]){
   const page=box(s*.82,2.33,b+.32,1.58,2,.19,milk);page.rotation.z=s*.13;
   for(let j=0;j<6;j++)box(s*(.82+.13*(j-3)*.22),1.8+j*.22,b+.45,1.06,.04,.05,oak).rotation.z=s*.13
  }
  hoop(0,2.3,b,1.92,gold)
 }
 if(id==='gJ'||id==='gC'){
  for(let i=-2;i<=2;i++){
   const x=i*2.55;box(x,2,b,1.92,4,.13,ink);
   if(id==='gC'){
    for(let j=0;j<8;j++){const a=j*PI/4;orb(x+.47*Math.sin(a),2.6+.47*Math.cos(a),b+.14,.14,.34,.06,j%2?glow:cor('#9082ef')).rotation.z=-a}
    hoop(x,2.6,b+.14,.9,gold);orb(x,2.6,b+.16,.17,.17,.09,gold)
   }else for(let j=0;j<12;j++)orb(x+.84*Math.cos(j*7),.4+(j*1.37)%3.4,b+.14,.045,.045,.04,glow)
  }
  if(id==='gJ'){orb(0,2.54,b+.36,1.26,1.26,.11,glow);orb(.45,2.84,b+.5,1.09,1.09,.1,ink)}
  for(const s of [-1,1])for(let i=-12;i<=12;i+=3){
   if(id==='gC')for(let j=0;j<3;j++)vela_(g,s*6.48,.08,i+j*.36,1+j*.35);
   else for(let j=0;j<3;j++)mesh(new T.OctahedronGeometry(.28),cor('#7460af'),s*6.65,.32,i+j*.48,g).scale.y=2+j
  }
 }
 if(id==='gN'){
  for(const s of [-1,1])for(let j=-16;j<=16;j++){
   box(s*6.35,.055,j,1.26,.026,1.01,glow);
   const h=1.4+1.12*Math.cos(j*3.4);mesh(new T.CylinderGeometry(.44,.55,h,6),stone,s*6.74,h/2,j,g)
  }
  for(let j=-6;j<=6;j++){const h=2+1.28*Math.sin(j*4);mesh(new T.CylinderGeometry(.55,.66,h,6),ink,j,h/2,b,g);box(j,1.94,b-.18,.16,3.8,.14,glow)}
  sun(0,2.76,b+.6,1.12)
 }
 if(id==='el1'){
  for(const x of [-5.6,5.6])for(const k of [-6,-1,4]){box(x,.42,k,1.36,.84,2.27,oak);for(let j=-1;j<=1;j++)vase(x,.85,k+j*.71,j)}
  for(const x of [-4,4]){box(x,1.42,b,3.2,2.84,.62,cor('#b65534'));orb(x,2.82,b,1.6,1.38,.4,cor('#b65534'));orb(x,1.36,b+.42,1.08,1.14,.11,ink);orb(x,1.18,b+.56,.8,.82,.11,glow)}
 }
 if(id==='el3'){
  for(let j=-13;j<=13;j++)if(Math.abs(j)>3)orb(j*.52,2.12,b,.36,2.74,.35,j%2?ink:cor('#9e2645'));
  for(const s of [-1,1]){
   for(let j=0;j<3;j++)box(s*(5+j*.9),.24*(j+1),-1,1.5,.48*(j+1),12,oak);
   for(let j=-5;j<=4;j+=2)vela_(g,s*5,.51,j,1.7)
   orb(s*3.12,1.66,b+.4,.79,1.05,.23,gold);orb(s*3.12,1.8,b+.64,.33,.33,.04,ink);box(s*3.12,3,b+.4,.23,2.25,.2,oak)
  }
 }
 if(id==='el4'){
  for(const s of [-1,1])for(const k of [-7,-3,1,5]){
   post(s*5.4,k,3,ink);
   for(let j=0;j<5;j++)orb(s*5.4+.55*Math.sin(j*2.4),3.12+.48*Math.cos(j*2.4),k,.51,.61,.48,[glow,stone,ink,milk,gold][j])
  }
  for(const x of [-4.5,4.5]){hoop(x,2.3,b,1.48,milk);for(const s of [-1,1])orb(x+s*.43,2.44,b+.2,.61,1,.12,ink).rotation.z=-s*.69}
 }
 if(elite){box(0,1.19,b+.2,2.25,2.38,.24,ink);hoop(0,2.28,b+.38,1.16,gold);orb(0,2.26,b+.33,1.1,1.13,.06,ink)}
}
for(const id of Object.keys(halls)){
 if(!id.startsWith('el')){M.EX[id]=interior;continue}
 const i=+id[2];
 MAPAS[id]=()=>{
  const m=sala(id,{nome:'Hall '+i,mus:'elite',w:15,d:20,piso:'mad',sai:['liga',0,-9.4,0],par:halls[id][1]});
  interior(m);
  if(i===1)for(const x of [-5.6,5.6])for(const z of [-6,-1,4])m.bloco(x-.7,z-1.2,x+.7,z+1.2,.9);
  if(i===2)for(const x of [-6,6])for(const z of [-5,1,6])m.bloco(x-1,z-.26,x+1,z+.55,4);
  if(i===3)for(const s of [-1,1])m.bloco(s*5.85-1.65,-7,s*5.85+1.65,5,1);
  if(i===4)for(const x of [-5.4,5.4])for(const z of [-7,-3,1,5])m.roda(x,z,.5,4);
  mesh(new T.CylinderGeometry(1,1.1,.1,5),cor('#ffd23f'),0,.12,-8.6,m.g);
  m.vai(-.8,-9.6,.8,-8,i<4?'el'+(i+1):'estadio',0,i<4?8:12,PI);
  m.acaba();return m
 }
}
for(const id of ['liga','estadio'])M.EX[id]=m=>{
 const g=m.g,night=id==='estadio',z=night?-6:0,blue=cor('#142863'),gold=new T.MeshBasicMaterial({color:'#ffcb52'}),white=new T.MeshBasicMaterial({color:'#fffbd2'});
 for(const [r,c] of [[4.8,gold],[4.62,blue],[4.2,white],[4.08,blue]])mesh(new T.RingGeometry(r-.12,r,72),c,0,.068,z,g).rotation.x=-PI/2;
 for(let j=0;j<16;j++){
  const a=j*PI/8;
  cx(.26,.018,.26,gold,3.8*Math.sin(a),.068,z+3.8*Math.cos(a),g).rotation.y=a+PI/4;
  if(j%2===0)cx(.64,.02,2.4,j%4?white:gold,1.55*Math.sin(a),.072,z+1.55*Math.cos(a),g).rotation.y=a
 }
 for(const s of [-1,1]){
  const x=s*5.6,b=night?-12.6:-10.6;
  for(let i=0;i<4;i++){const u=x+s*i*2.15;
   cx(1.84,4.7,.26,blue,u,2.5,b,g);cx(1.4,1.4,.15,gold,u,2.85,b+.2,g).rotation.z=PI/4;
   mesh(new T.CylinderGeometry(.63,.63,.24,5),cor(['#8ad151','#ff922b','#31bbe7','#a389ea','#f15267','#5c5b9c','#ec9acc','#e24e21'][s<0?i:7-i]),u,2.85,b+.34,g).rotation.x=PI/2;
   for(let j=0;j<3;j++)cx(.38,.28,.2,white,u+(j-1)*.52,4.6,b+.2,g)
  }
  for(let j=0;j<(night?13:8);j++)cx(.17,.02,.78,gold,s*1.35,.065,z+5+j,g)
 }
};

/* A second way up from the falls. Reserve both shores before scattering trees. */
function lagoa(m){
 const g=m.g,R=sem(736);
 m.area(-39,-37,16).area(-39,-49,17).area(-38,-51,-16,-41);
 m.charco(-47,-56,-32,-44,'ge_cas',4,'#21a5a4');
 const path=[[-36,-30],[-36,-37],[-44,-40],[-50,-44],[-50,-53],[-46,-59],[-36,-60],[-29,-55],[-28,-47],[-23,-46],[-17,-46]];
 const L=curva(path),track=fita(L,1.22,R);track._org=1;track._trilho=Trilhos.ativo;m.cam(track,'terra');m._L.push(L);
 const rock=(x,z,r,h)=>{
  const e=mesh(new T.IcosahedronGeometry(r,1),cor(['#717778','#90918a','#808889'][Math.floor(R()*3)]),x,h*.26,z,g);
  e.scale.y=h/r;e.rotation.y=R()*6;m.roda(x,z,r*.95,h)
 };
 for(let i=0;i<18;i++)rock(-52+i*1.52,-64+Math.sin(i*.65)*.75,1.5+R(), .7+R()*1.7);
 for(let i=0;i<8;i++)rock(-54,-52+i*1.4,1+R(),1+R()*2);
 for(let i=0;i<13;i++){
  const x=-42+i*.42;
  cx(.39,.1,3.55,cor(i%2?'#b68454':'#a67447'),x,.04,-57.55,g)
 }
 for(const x of [-42,-36.96])for(const z of [-58.9,-56.1])cx(.18,.84,.18,cor('#785235'),x,.39,z,g);
 m.placa(-34,-37.4,'Lagoa da Urze · Take the western shore to the lookout. East for the High Moor.');
 m.placa(-25,-47.9,'Heather Lake · The long way down to the falls.');
 m.item(-39.5,-57,'cafe',1);
 m.sinc.push(dt=>{if(MAPA===m&&Math.random()<dt*4)part(-46+Math.random()*13,.15,-55+Math.random()*10,{vy:.27,vx:.18,f:3,s:.32,s1:1.35,c:'#d4f7ea',v:2,a:.36})})
}
const extra=(id,fn)=>{const prev=M.EX[id];M.EX[id]=m=>{prev?.(m);fn(m)}};
function heather(m){
 const R=sem(340),g=m.g,petals=['#a257ac','#dc8cd4','#75468f','#efbd4c'].map(c=>cor(c)),leaf=cor('#538245');
 const paths=m._L||[];
 const add=(x,z,j)=>{
  if(!m.livre(x,z)||m.duro?.(x,z)||m.nada?.(x,z)||m.erva.some(e=>e.ag&&x>e.x0-1&&x<e.x1+.5&&z>e.z0-1&&z<e.z1+.5))return;
  for(let i=0;i<5;i++){
   const h=.2+R()*.38,u=x+R()*.65,v=z+R()*.55;
   mesh(new T.ConeGeometry(.15,h,5),leaf,u,h*.5,v,g);
   const p=mesh(new T.IcosahedronGeometry(.11,0),petals[j%4],u,h,v,g);p.scale.y=1.6
  }
 };
 for(const L of paths)for(let j=0;j<L.length;j+=5){
  const [x,z]=L[j];for(const s of [-1,1])add(x+s*(1.9+R()),z+R(),j+s+1)
 }
 if(m.id==='geres')for(let j=0;j<52;j++)add(-51+R()*23,-62+R()*1.1,j);
 const count=m.id==='geres'?210:38;
 for(let j=0;j<count;j++){
  const z=m.id==='geres'?12-R()*70:12-R()*24;
  add((R()-.5)*(m.id==='geres'?99:32),z,j)
 }
}
for(const id of ['lindora','pitela','jurela','ge_a','geres'])extra(id,heather);
extra('geres',m=>{
 for(const s of [-1,1]){
  for(let j=0;j<14;j++){
   const x=s*(2.5+.32*Math.sin(j*.52)),z=4+j*.65;
   for(let h=0;h<2;h++){
    const e=mesh(new T.IcosahedronGeometry(.45,1),cor(h?'#818578':'#676962'),x,h*.33+.14,z,m.g);
    e.scale.set(.87,.64,1.14);e.rotation.y=.35*Math.sin(j)
   }
  }
  for(const z of [4,12])for(let i=0;i<5;i++){
   const r=.54-i*.082;
   const e=mesh(new T.IcosahedronGeometry(r,1),cor('#999990'),s*2.52,.62+i*.29,z,m.g);e.scale.y=.52
  }
 }
});
function shell(m,x,z,s=.55){
 const g=m.g;
 mesh(new T.CylinderGeometry(.56*s,.56*s,.025,20),cor('#225684'),x,.052,z,g);
 for(let j=-4;j<=4;j++){
  const a=j*.29;
  cx(.055*s,.022,.59*s,cor('#ffcf50'),x+Math.sin(a)*.294*s,.074,z+(.26-Math.cos(a)*.294)*s,g).rotation.y=-a
 }
}
for(const id of ['ga_a','ga_b','combarra','compostella'])extra(id,m=>{
 const g=m.g;
 const hydrangea=(x,z)=>{
  for(let i=0;i<8;i++){
   const a=i*2.4,u=x+Math.sin(a)*.47,v=z+Math.cos(a)*.47;
   const e=mesh(new T.IcosahedronGeometry(.42,0),cor(i%2?'#307054':'#428358'),u,.32,v,g);e.scale.y=.74;
   for(let j=0;j<4;j++)mesh(new T.IcosahedronGeometry(.17,0),cor(['#8795ef','#6e78c2','#c0b9f4','#769bda'][j]),u+.11*Math.cos(j*2),.6+.1*Math.sin(j),v+.12*Math.sin(j*2),g)
  }
 };
 if(id.startsWith('ga_')){
  const path=m._L?.[0];
  if(path?.length>2)for(let i=2;i<path.length;i+=18)shell(m,...path[i].slice(0,2));
  else for(const z of [-4,-12,-20,-28,-36,-44,-52,-60]){
   for(let j=0;j<40;j++){const x=Math.ceil(j/2)*(j%2?1:-1);if(m.livre(x,z)&&m.duro?.(x,z)){shell(m,x,z);for(const s of [-1,1])if(m.livre(x+s*2.55,z)&&!m.duro(x+s*2.55,z))hydrangea(x+s*2.55,z);break}}
  }
  return
 }
 const port=id==='combarra';
 const lots=port?[[-5.4,-4.94],[5.4,-4.94],[-16.8,6.66],[14.6,7.06]]:[[-14.6,9.37],[-8.8,9.97],[9.4,9.75]];
 const white=cor('#fff6de'),marine=cor('#17647c'),glass=cor('#7fbcca');
 for(const [x,z]of lots){
  cx(3.55,1.43,.44,marine,x,3.04,z,g);
  for(let i=-3;i<=3;i++){
   cx(.42,1.15,.06,glass,x+i*.48,3.05,z+.23,g);
   cx(.047,1.34,.08,white,x+i*.48+.22,3.05,z+.27,g)
  }
  for(const y of [2.4,3.15,3.69])cx(3.6,.083,.15,white,x,y,z+.27,g);
  cx(3.8,.14,.67,white,x,3.79,z+.05,g)
 }
 for(const z of [10.6,7.8,1,-2.4])shell(m,0,z,.7);
 if(!port)for(const x of [-.9,7.3])hydrangea(x,-9.6);
 if(port){
  for(const x of [-7,-3.9,3.8,7])hydrangea(x,-4.46);
  for(const [x,c]of[[-9.6,'#cb4639'],[2.6,'#2d9779'],[10,'#3582ae']]){
   cx(.09,3.35,.09,marine,x,1.8,15.2,g);
   for(let j=0;j<15;j++){
    const w=1.55-j*.098;cx(w,.16,.07,j%5?white:cor(c),x+w/2+.1,1.04+j*.16,15.2,g)
   }
  }
 }else{
  for(const s of [-1,1]){
   const x=3.2+s*2.74;
   for(let j=0;j<3;j++){
    const y=2+j*1.84;
    cx(1.11,1.4,.15,marine,x,y,-11.68,g);
    mesh(new T.TorusGeometry(.56,.075,6,24,PI),white,x,y+.67,-11.58,g);
    cx(.09,1.86,.12,white,x,y+.15,-11.54,g)
   }
  }
  for(let i=0;i<16;i++){
   const a=i*PI/8;
   cx(.09,.58,.09,cor('#ffd569'),3.2+1.68*Math.sin(a),5.6+1.68*Math.cos(a),-11.52,g).rotation.z=-a
  }
 }
});
/* Existing reception desks, exits, PC and staff stay in place. */
for(const id of ['loja','cura'])extra(id,m=>{
 const care=id==='cura',g=m.g,w=care?4.5:4.2,b=care?-3.22:-3.03;
 const cream=cor('#fff5d9'),trim=cor(care?'#167e91':'#25684e'),accent=cor(care?'#ee624c':'#f6b944'),dark=cor(care?'#225578':'#80482f');
 const box=(x,y,z,a,h,d,c)=>cx(a,h,d,c,x,y,z,g);
 for(const s of [-1,1]){
  for(let j=0;j<8;j++)box(s*(w-.045),.6,b+.41+j*.8,.08,1.2,.76,trim);
  box(s*(w-.1),1.23,0,.19,.1,6,accent);
  box(s*(w-.14),3,0,.26,.23,6,trim)
 }
 box(0,3.11,b,w*2,.49,.18,trim);
 for(let j=-8;j<=8;j++)box(j*.47,3.1,b+.14,.21,.21,.08,cream).rotation.z=PI/4;
 const rugX=care?0:-1.6;
 box(rugX,.024,.76,3.2,.026,2.52,trim);
 box(rugX,.043,.76,3.03,.012,2.35,cream);
 box(rugX,.054,.76,2.93,.009,2.25,trim);
 const counter=care?0:-2,front=care?-1.31:-1.105;
 box(counter,.46,front,care?3.96:2.96,.79,.07,trim);
 for(const y of [.15,.84])box(counter,y,front+.05,care?4:3,.06,.05,accent);
 if(care){
  for(const y of [.48,2.1]){
   const z=y<1?front+.12:-3.08;
   box(0,y,z,.73,.19,.06,cream);box(0,y,z,.19,.68,.06,cream)
  }
  for(const s of [-1,1]){
   box(s*2.87,2.18,b+.08,2.32,1.14,.08,trim);
   for(let i=-2;i<=2;i++)box(s*2.87+i*.4,2.2,b+.15,.36,.95,.08,cor('#b6e9eb'));
   for(let i=0;i<3;i++)box(s*3.5+(i-1)*.43,.49,1,.4,.12,.58,cor('#69c9ce'));
  }
  box(0,2.1,b+.02,2.47,1.34,.07,accent);
  for(let j=0;j<6;j++){
   const x=-1.52+j*.61;
   mesh(new T.CylinderGeometry(.205,.205,.075,16),dark,x,1.065,-1.62,g);
   mesh(new T.SphereGeometry(.144,12,8),new T.MeshBasicMaterial({color:'#86ffff'}),x,1.14,-1.62,g)
  }
  // Storage bay floor marker.
  for(const s of [-1,1])box(2.75+s*.16,.04,-1.53,.42,.02,.092,accent).rotation.y=-s*.55;
  for(const s of [-1,1])box(0,.067,.76,s===1?1.18:.34,.014,s===1?.34:1.18,cream)
 }else{
  // Checkout register and receipt roll.
  box(-3.03,1.1,-1.47,.56,.16,.49,dark);
  box(-3.03,1.34,-1.55,.5,.38,.12,trim);
  box(-3.03,1.36,-1.48,.41,.22,.025,cor('#a1f2cf'));
  for(let j=0;j<4;j++)box(-3.2+j*.11,1.2,-1.32,.08,.04,.09,cream);
  const labels=['#d54d40','#eda92f','#5baf82','#4784ab'].map(c=>cor(c));
  for(let j=0;j<4;j++){
   const y=.42+j*.61;
   box(2.07,y,b+.26,3.97,.1,.52,dark);
   for(let i=0;i<10;i++){
    const x=.34+i*.38;
    box(x,y+.27,b+.26,.3,.43,.27,labels[(j+i)%4]);
    box(x,y+.28,b+.408,.21,.15,.025,cream)
   }
  }
  for(let i=0;i<11;i++){const x=-3.78+i*.345;
   box(x,2.73,b+.44,.345,.14,.92,i%2?cream:trim).rotation.x=.17;
   box(x,2.51,b+.89,.345,.28,.064,i%2?cream:trim)
  }
  for(const z of [-1.22,1.27]){
   box(4.01,1.84,z,.12,1.68,1.83,trim);
   for(let i=0;i<4;i++)box(3.91,1.85,z-.62+.41*i,.09,1.38,.35,cream)
  }
  for(const y of [.48,.071]){const e=estrela3D('#ffcf56');e.scale.setScalar(y>.1?.26:.48);e.position.set(y>.1?-2:rugX,y,y>.1?front+.14:.76);if(y<.1)e.rotation.x=-PI/2;g.add(e)}
 }
});
extra('estadio',m=>{
 const g=m.g;
 cx(9,.88,1.14,cor('#172e5c'),0,.44,-12.84,g);
 cx(9.12,.1,1.15,cor('#ffc755'),0,.91,-12.84,g);
 let t=0;m.sinc.push(dt=>{
  if(MAPA!==m)return;t+=dt;
  for(let i=0;i<5;i++){
   const a=MUNDO.npc('fan'+i)?.a;if(a)a.dy=.96+.14*Math.max(0,Math.sin(t*5+i*1.7))
  }
 })
});

return M})();
