/* ---------- Stellamon: A Sky of Memories. A noite da Véspera ----------
   A cena final refeita como filme: a Rita e o André estão mesmo na sala, as luzes saem das prateleiras e formam a Nebulursa,
   o combate tem duas metades, e depois as luzes voltam para casa. O Véspera deixa rever a noite depois de acabar. */
(()=>{const S=S2,{traz,cena,sai,faisca,eqN,A,JS,MT,PV}=S.u,V3=(x,y,z)=>new T.Vector3(x,y,z),su=k=>k*k*(3-2*k),AM_=957;
const ME=()=>J.mem?.hall||[],nm=m=>m.nick||B[m.n][0],F=S.filme={};
/* ---- câmara de cinema: corta() muda de plano, move() leva a câmara, treme() abana ---- */
let K=null,tr=0;const aber=f=>PE?Math.min(74,f*1.42):f;
const liga=()=>{MUNDO.filme=dt=>{if(!K)return;K.t+=dt;const k=K.d?su(cl(K.t/K.d,0,1)):1;tr*=Math.pow(.12,dt);const p=K.p0.clone().lerp(K.p1,k),a=K.a0.clone().lerp(K.a1,k),l=K.t*K.der;p.x+=Math.sin(l*.7)*.09+(Math.random()-.5)*tr;p.y+=Math.sin(l*.5)*.05+(Math.random()-.5)*tr;lente.fov=aber(le(K.f0,K.f1,k));lente.position.copy(p);lente.lookAt(a)}};
/* ao alto, a câmara recua nos planos abertos para caberem as duas pessoas */
const recua=(p,a,f)=>{const e=!PE?1:f>=44?1.25:f>=31?1.55:1.08;const X=a[0]+(p[0]-a[0])*e;/* na sala da Véspera não entra pelas prateleiras dentro */return[MAPA.id=='quieto'?cl(e==1?p[0]:X,-3.9,3.9):e==1?p[0]:X,...(e==1?[p[1],p[2]]:[Math.max(.35,a[1]+(p[1]-a[1])*e),a[2]+(p[2]-a[2])*e])]};
F.corta=(p,a,f=36)=>{p=recua(p,a,f);K={t:0,d:0,der:1,p0:V3(...p),p1:V3(...p),a0:V3(...a),a1:V3(...a),f0:f,f1:f};liga();document.body.classList.add('filme')};
F.move=(p,a,f,d)=>{p=recua(p,a,f);const k=K.d?su(cl(K.t/K.d,0,1)):1;K={t:0,d,der:1,p0:K.p0.lerp(K.p1,k),a0:K.a0.lerp(K.a1,k),f0:le(K.f0,K.f1,k),p1:V3(...p),a1:V3(...a),f1:f}};
F.treme=v=>{tr=Math.max(tr,v)};F.solta=()=>{MUNDO.filme=null};F.sos=v=>{MUNDO.semSeg=MUNDO.semComp=v?1:0};F.fim=()=>{F.sos(0);MUNDO.filme=null;K=null;document.body.classList.remove('filme')};
const clarao=(c='#fff',t=.7)=>{if(CUT.salta||TESTE)return;const d=document.createElement('i');d.style.cssText=`position:fixed;inset:0;z-index:1;pointer-events:none;background:${c};opacity:1;transition:opacity ${t}s ease-out`;document.body.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.style.opacity=0));setTimeout(()=>d.remove(),t*1000+200)};
/* o nome, ao fundo do ecrã, como num filme */
const titulo=async(n,s)=>{if(CUT.salta||TESTE)return;const d=document.createElement('div'),q=Math.min(118,innerWidth*(PE?.145:.088));d.style.cssText=`position:fixed;left:0;right:0;bottom:${innerHeight*.15}px;z-index:2;pointer-events:none;text-align:center;color:#fff;opacity:0;transition:opacity .5s;font:italic 900 ${q}px/.95 Outfit,Kanit,system-ui,sans-serif;text-shadow:0 2px 0 #2a1a86,0 0 30px #7a8cff`;d.innerHTML=`${n}<div style="font:600 ${Math.max(15,q*.2)}px/1.3 Outfit,system-ui,sans-serif;letter-spacing:.06em;color:#cfe4ff;margin-top:.5em;text-shadow:0 1px 6px #0b0c22">${s}</div>`;document.body.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.style.opacity=1));await pausa(2.9);d.style.opacity=0;setTimeout(()=>d.remove(),600)};
/* duas pessoas abraçam-se, com um coração ou dois */
S.abraco=F.abraco=async(a,b,t=1.7)=>{if(!a||!b)return;const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1,x=(a.x+b.x)/2,z=(a.z+b.z)/2,w=.19;a.vira(b.x,b.z);b.vira(a.x,a.z);await Promise.all([anda(a,x-dx/d*w,z-dz/d*w,2.6),anda(b,x+dx/d*w,z+dz/d*w,2.6)]);a.vira(b.x,b.z);b.vira(a.x,a.z);const pa=a.pose,pb=b.pose;a.pose={ar:[-1.25,0,.42],al:[-1.25,0,-.42],hd:[.12,0,.12]};b.pose={ar:[-1.05,0,.5],al:[-1.05,0,-.5],hd:[.05,0,-.14]};for(let i=0;i<5;i++)part(x+(Math.random()-.5)*.5,1.72+Math.random()*.2,z+(Math.random()-.5)*.3,{f:4,s:.1,s1:.17,c:i%2?'#ff8fb0':'#ff5a86',vy:.42,v:1.7,t:-i*.22});await pausa(t);a.pose=pa||null;b.pose=pb||null;await anda(b,x+dx/d*.42,z+dz/d*.42,1.6);b.vira(a.x,a.z)};
S.maos=(a,b)=>{a.pose={ar:[-.1,0,-.5],al:[0,0,.06]};b.pose={ar:[0,0,-.06],al:[-.1,0,.5]}};

/* ---- as luzes: cada uma sai da prateleira dela ---- */
const ALT=5.2,UP=[0,0,-12.2];let L=null;
const luzes=async()=>{await carrega(201);const q=MAPA.luzes,M=new T.Matrix4,P=[],N=TOQUE?760:1100,g=geoDe(201,0),e=ALT/g.userData.h,pv=g.attributes.position,nq=q.count;for(let i=0;i<N;i++){q.getMatrixAt(i%nq,M);const o=M.elements,j=i<nq?0:.22,v=Math.floor((i*7919+31)%pv.count);P.push({s:[o[12]+(Math.random()-.5)*j,o[13]+(Math.random()-.5)*j,o[14]+(Math.random()-.5)*j],b:[pv.getX(v)*e,pv.getY(v)*e,pv.getZ(v)*e],a:i*2.399,r:1+Math.pow(Math.random(),.6)*3.1,h:(i*.618%1)*5.4,f:Math.random(),w:.7+Math.random()*.9})}
 const m=new T.InstancedMesh(new T.SphereGeometry(.062,7,5),new T.MeshBasicMaterial({color:'#fff'}),N),o=new T.Object3D,c=new T.Color;for(let i=0;i<N;i++)m.setColorAt(i,c.set(['#ffe9a8','#bfe6ff','#d8c8ff','#ffd0dc'][i%4]).multiplyScalar(1.35));m.frustumCulled=false;const gr=new T.Group,pl=new T.PointLight('#b8a8ff',0,30,1.3);pl.position.set(0,3.4,-10.6);gr.add(m,pl);MAPA.c.add(gr);q.visible=false;
 const X={t:0,ag:0,voo:0,corpo:0,some:0,vai:0,cai:0,luz:0,gr,m,P};L=X;X.up=dt=>{X.t+=dt;const t=X.t;pl.intensity=X.luz;for(let i=0;i<N;i++){const p=P[i],kv=su(cl(X.voo*1.7-p.f*.7,0,1)),kc=su(cl(X.corpo*1.5-p.f*.5,0,1)),ks=su(cl(X.vai*2.1-p.f*1.1,0,1));const an=p.a+t*p.w*1.25,ru=p.r*(1+.12*Math.sin(t*2+p.a));let x=p.s[0]+Math.sin(t*31+p.a)*.02*X.ag,y=p.s[1]+Math.abs(Math.sin(t*9+p.a))*.07*X.ag,z=p.s[2];const vx=Math.cos(an)*ru,vy=.5+p.h,vz=UP[2]+Math.sin(an)*ru*.72;const arco=Math.sin(kv*PI)*1.6;x=le(x,vx,kv);y=le(y,vy,kv)+arco;z=le(z,vz,kv);x=le(x,p.b[0]+UP[0],kc);y=le(y,p.b[1],kc);z=le(z,p.b[2]+UP[2],kc);if(ks){const s=p.a+ks*5;x=le(x,Math.cos(s)*(1+ks*5),ks);z=le(z,-9+Math.sin(s)*(1+ks*5),ks);y+=ks*ks*17}const e=(1+.35*Math.sin(t*5+p.a*3))*(1-X.some*(1-ks))*(ks>.97?0:1);o.position.set(x,y,z);o.scale.setScalar(Math.max(.0001,e));o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true};MAPA.sinc.push(X.up);return X};
const luzesFora=()=>{if(!L)return;const i=MAPA.sinc.indexOf(L.up);if(i>=0)MAPA.sinc.splice(i,1);L.gr.parent?.remove(L.gr);L.m.geometry.dispose();L.m.material.dispose();L.m.dispose();L=null};
const vai=(k,v,d)=>{if(CUT.salta||TESTE){L[k]=v;return Promise.resolve()}const a=L[k];return anima(d,q=>{if(L)L[k]=le(a,v,q)})};
/* ---- a Nebulursa na sala, do tamanho dela ---- */
let U=null;const ursa=async()=>{const a=await pele(201,{}),h=a.geo.userData.h;a.i.scale.setScalar(a.esc=ALT/h);a.poe(UP[0],UP[2],0);const u={a,up:dt=>a.up(dt),esc:a.esc};MAPA.c.add(a.o);MAPA.sinc.push(u.up);return U=u};
const ursaFora=()=>{if(!U)return;const i=MAPA.sinc.indexOf(U.up);if(i>=0)MAPA.sinc.splice(i,1);U.a.tira();U=null};
const limpa_=S.limpaF=()=>{const q=MAPA.luzes;luzesFora();ursaFora();if(q)q.visible=true;F.fim();ceu(MAPA.luz)};
const ruge=async v=>{som.cria(201);F.treme(v||.35);if(U)U.a.lampeja('#cfd0ff',.7);for(let i=0;i<46;i++){const a=Math.random()*6.283;part(Math.cos(a)*1.2,1+Math.random()*3,UP[2]+2,{vx:Math.cos(a)*6,vz:3+Math.random()*7,vy:Math.sin(a)*2.5,f:11,dir:1,ad:.5,s:.5,s1:.1,c:i%2?'#bfc8ff':'#ffe9a8',v:.8})}await pausa(.6)};
const sitios=()=>({j:[0,-3.3],r:[-.62,-3.25],a:[1.5,-3],v:[3.1,-6.3]});
/* os dois Snuffers saem do meio da passadeira e ficam a ver, encostados às prateleiras */
const testemunhas=()=>{const a=A('q_t1'),b=A('q_t2');if(a){a.poe(-3.7,2.2);a.vira(0,-12)}if(b){b.poe(3.7,.6);b.vira(0,-12)}};
/* põe toda a gente no lugar, sem andar: serve para recomeçar e para rever */
const poeTodos=async()=>{const q=sitios(),j=JS();j.poe(...q.j,PI);const r=await MUNDO.poeNpc({k:'ritaF',id:903,n:'Rita',x:q.r[0],z:q.r[1],ry:PI,fixo:1,_v:1}),a=await MUNDO.poeNpc({k:'andF',id:901,n:'André',x:q.a[0],z:q.a[1],ry:PI,fixo:1,_v:1});MUNDO.segPos=[-1.9,-2.4];const v=A('amQ');if(v){v.poe(0,-10.6);v.ry=0}testemunhas();return{r:r.a,a:a.a,v,j}};

S.final=async op=>{const f=f_(),rever=!!op?.rever,m5=ME()[5],n5=m5?nm(m5):'';
 if(!rever&&(!J.tr.q_t1||!J.tr.q_t2))return fala('Véspera','Let them speak to you first. They\'ve earned that.');
 const fecha=()=>{limpa_();sai('ritaF','andF','brF','amF')};
 try{
 if(!rever&&!f.vesp){
  await cena(async()=>{const j=JS(),v=A('amQ');som.toca('santuario');testemunhas();
   j.poe(0,2.6,PI);const r=(await MUNDO.poeNpc({k:'ritaF',id:903,n:'Rita',x:-1.1,z:3.3,ry:PI,fixo:1,_v:1})).a,a=(await MUNDO.poeNpc({k:'andF',id:901,n:'André',x:1.2,z:3.7,ry:PI,fixo:1,_v:1})).a;if(v)v.ry=PI;
   F.sos(1);F.corta([0,1.1,7.4],[0,1.5,-6],40);F.move([0,1.5,1.2],[0,1.5,-10],34,7);
   await Promise.all([anda(j,0,-7.2,1.9),anda(r,-1.15,-6.7,1.9),anda(a,1.25,-6.5,1.85),legenda('She was dusting the last shelf.',3600)]);for(const q of[j,r,a])q.vira(v.x,v.z);v.vira(0,-7);await pausa(.3);F.solta();F.sos(0);
   await fala('Véspera','You came! Oh, good. I\'ve made tea. It\'s gone cold. I made it on Thursday.');
   await fala('Véspera','There are eleven thousand. I know which is which. That one\'s a Woofin from Barcela who liked thunder. That one used to bring a man his left shoe.');
   if(m5)await fala('Véspera',`And this one's yours. ${n5}. It was the only one of your six who didn't run. It sat down in the road, facing the way you'd gone. I hadn't the heart to leave it there.`);
   await fala('Justa','Give it back.');
   await fala('Véspera','It\'ll wait for you again. The next time you\'re late. You WILL be late, Justa. Everybody\'s late in the end.');
   await anda(r,-.62,-7.15,2);r.vira(v.x,v.z);
   await fala('Rita','He was forty minutes late to our first date. I had two hot chocolates and read the menu until I knew it by heart.');
   await fala('Véspera','And if he hadn\'t come?');
   await fala('Rita','Then I\'d have had a horrible evening, and it would have been mine. You don\'t get to come round and tidy it away.');
   await fala('Rita','I read your book, Véspera. All of it. You wrote down what they liked to EAT.');
   await fala('Véspera','I know what I wrote.');await pausa(.5);
   await fala('Véspera','I\'m so tired of being the only one who remembers them. Stand back, please. I\'d like to finish.')});F.fim();
  const r=await luta('Véspera',AM_,eqN([[42,62],[94,62],[157,63],[27,63],[60,63],[57,65]]),{mus:'mestre',arena:'abismo',ia:.86,iv:20,luz:57,din:9000,semFuga:1,titulo:'Keeper of the Waiting House',desafio:'Véspera, Keeper of the Waiting House, has been expecting you.',fim:'...I never was any good at this. I only ever learned how to feed them.'});if(!r)return;
  f.vesp=1;grava()}

 /* ---- as luzes levantam-se ---- */
 await cena(async()=>{const{r,a,v,j}=await poeTodos();som.toca('abismo');await luzes();
  F.corta([2.2,1.5,-6.6],[0,1.35,-10.6],32);v.vira(2,-6);if(!rever)await fala('Véspera','It doesn\'t matter. Look. It\'s already started.');
  /* plano 1: uma prateleira a tremer, muito perto */
  F.corta([-3.6,1.5,-3.2],[-6.2,1.35,-4.9],30);F.move([-4.1,1.6,-4],[-6.2,1.5,-4.9],26,4);som.fx('sfDesce');vai('ag',1,2.6);await pausa(1.9);await fala('André','Why are they all shaking?');
  /* plano 2: saem todas */
  F.sos(1);F.corta([0,.7,4.6],[0,2.2,-9],46);F.move([0,1.4,1.4],[0,3.4,-11],52,6);som.fx('sfSobe');vai('luz',46,5);vai('voo',1,6);F.treme(.1);await legenda('Eleven thousand lights came off the shelves.',3800);await pausa(1.2);
  F.corta([-.3,1.35,-6.3],[-.35,1.25,-3.2],34);for(const q of[r,a,j])q.pose={ar:[-1.9,0,-.5],al:[-1.1,0,.3]};F.treme(.06);await pausa(.9);j.pose=null;r.pose=null;S.maos(j,r);await fala('Rita','Give me your hand. Now, please.');
  F.corta([1.9,1.5,-4.6],[3.1,1.45,-6.3],30);await anda(v,3.1,-6.3,2.6);v.vira(0,-12);await fala('Véspera','No. No, they were only supposed to go out.');
  /* plano 3: a forma */
  ceu('noite');F.corta([5.4,.6,-5.4],[0,2.6,-12.2],50);F.move([-4.4,1.1,-5.8],[0,2.7,-12.2],46,8.5);som.fx('sfSuga');vai('corpo',1,5);await legenda('They found a back, and shoulders, and four enormous feet.',4300);await pausa(.8);som.fx('sfCoro');
  const u=await ursa();u.a.o.visible=false;F.corta([0,.45,-5.6],[0,3.1,-12.2],58);await pausa(.9);som.fx('sfBum');clarao('#e8e4ff',1.3);u.a.o.visible=true;u.a.lampeja('#fff',1.2);F.treme(.5);vai('some',1,.8);vai('luz',26,2);F.move([0,.7,-3.6],[0,2.7,-12.2],50,4);await pausa(.8);await ruge(.45);som.fx('sfGrito');await titulo('Nebulursa','Eleven thousand lights, one minute old');
  F.sos(0);F.corta([3.9,1.45,-4.7],[3.1,1.5,-6.3],30);v.vira(2,-4);await fala('Véspera','Nebulursa. When I was small, that\'s what we called the shape in the stars. She walks round the sky all night, counting.');
  F.corta([-1.9,3.9,-7.6],[-.2,.9,-3.1],44);F.move([-1.2,3.2,-7.2],[-.2,1,-3.1],38,7);await fala('Rita','It\'s alive, Justa. It\'s been alive for one minute and it\'s looking for eleven thousand people.');
  F.treme(.25);som.cria(201);await fala('André','It\'s going to bring the whole mountain down! What do we DO?');
  F.corta([.7,1.45,-4.9],[0,1.3,-3.3],26);await fala('Justa','We keep it here until it can hear us.');
  faisca(j,'#ffe9a8');curaT();som.fx('cura');await legenda('The lights in your own team answered. Everybody stood up again.',3000)});

 /* ---- o combate: duas metades ---- */
 for(;;){const mx=Math.max(...J.eq.map(m=>m.l)),l=cl(mx,70,100),cn=cria(201,l,{iv:30,s:0,g:['capa','romaria','x_Dragon_e','tremor']});cn.pvx=1.8;cn.hp=conta(cn).hp;
  const rn=await combate({tipo:'selvagem',eq:[cn],semCaptura:'It\'s made of other people\'s friends. They have homes to go to.',semFuga:1,mus:'lenda',arena:'abismo',luz:null,ia:.97,chefe:{pv2:1.25,abre:'Nebulursa is looking for everybody at once!',meio:'Nebulursa won\'t sit down. It\'s pulling in the rest of the sky.',meio2:'Every star in the room is looking at you now.',fim:'Nebulursa\'s legs are shaking. It can\'t hold up the whole sky any more.'}});
  if(rn!='perdeu')break;curaT();if(rever)break;
  const q=await fala('','Nebulursa knocked you flat, and then it stood there, looking sorry. Rita has already pulled you up.',{esc:['Try again now','Rest and come back']});if(q==1){fecha();return MUNDO.derrota()}}

 /* ---- as luzes voltam para casa ---- */
 await cena(async()=>{const{r,a,v,j}=await poeTodos();v.poe(3.1,-6.3);v.vira(0,-12);if(!L)await luzes();Object.assign(L,{ag:0,voo:1,corpo:1,some:1,vai:0,luz:22});if(!U)await ursa();ceu('noite');som.toca('santuario');const u=U.a;u.o.visible=true;
  F.corta([-5,1.3,-6.2],[0,1.9,-12],46);F.move([-2.6,1.2,-6.6],[0,1.7,-12],42,7);if(!CUT.salta)anima(2.2,k=>{u.dy=-.55*su(k);u.i.rotation.x=.1*su(k)});else u.dy=-.55;await pausa(1.2);await legenda('Nebulursa sank down onto its elbows. It kept lifting its head to look at the door.',4200);
  F.corta([.9,1.4,-5],[-.1,1.3,-3.3],28);await fala('Justa','It doesn\'t know where they live. Tell it.');
  F.corta([-.9,1.1,-1.4],[0,2.1,-12],44);j.pose={ar:[-2.5,0,.25],al:[-2.5,0,-.25]};await fala('Justa',m5?`${n5}! I'm here! I'm late! I'm HERE!`:'We\'re here! We\'re all HERE!');if(m5)som.cria(m5.n);faisca(j);j.pose=null;
  F.corta([-1.5,1.35,-5],[-.62,1.35,-3.25],26);r.pose={ar:[-2.2,0,.5],al:[-2.2,0,-.5]};await fala('Rita','THUNDER WOOFIN! BARCELA! Page two hundred and six! His name\'s TROVÃO!');r.pose=null;
  F.corta([2.4,1.35,-4.8],[1.5,1.35,-3],26);a.pose={ar:[-2.7,0,.2],al:[-2.7,0,-.2]};await fala('André','I don\'t know any names! I\'m just going to shout ALL the ones I know! MIGUEL! PIPOCA! BIG STEVE!');a.pose=null;
  F.corta([0,.5,-7.4],[0,2.1,-12],40);F.move([0,.8,-8.2],[0,2.5,-12],34,5);som.cria(201);anima(1.4,k=>{if(U)u.i.rotation.x=.1*(1-su(k))});await legenda('It stopped shaking. One by one, the lights turned round.',3400);
  som.toca('titulo');F.sos(1);F.corta([-1.2,.8,-4.4],[0,3.2,-11],58);F.move([-.3,1.1,-1.2],[0,7.5,-9.6],60,7);L.some=.35;vai('vai',1,8);vai('luz',8,8);await legenda('Then they went home, and everybody in Stella came out into the street to shout them in.',5200);await pausa(1);

  /* ---- três sítios, três regressos ---- */
  const volta={id:MAPA.id};await cortina(1,.6);const guarda=[J.pos&&J.pos.slice(),MUNDO.ultimo];limpaParcial();MUNDO.semChega=MUNDO.tapa=1;
  try{for(const c of CASAS)await regresso(c)}finally{MUNDO.semChega=0}
  await MUNDO.vai('quieto',0,-3.3,PI,{semMus:1,rapido:1});MUNDO.tapa=0;MUNDO.ultimo=guarda[1];

  /* ---- a Bruma ---- */
  const q=await poeTodos(),V_=q.v;V_.poe(1.3,-7.3);V_.vira(2.7,-10.3);q.a.poe(2.4,-2);await luzes();Object.assign(L,{voo:1,corpo:1,some:1,vai:0,luz:16});await ursa();MAPA.luzes.visible=false;L.m.visible=false;ceu('noite');
  MUNDO.tiraNpc('brQ');const b=(await MUNDO.poeNpc({k:'brF',id:59,n:'Saudadoir',x:5.2,z:-11.2,ry:-1.2,fixo:1})).a,lz=new T.Mesh(new T.SphereGeometry(.085,12,9),new T.MeshBasicMaterial({color:'#fff3c8'})),lp=new T.PointLight('#ffe2a0',5,5,1.6);lz.add(lp);lz.position.set(2.7,1.15,-10.3);MAPA.c.add(lz);let tt=0;const pa=dt=>{tt+=dt;lz.position.y=1.15+Math.sin(tt*2)*.05};MAPA.sinc.push(pa);som.toca('ternura');
  F.corta([.2,1.5,-6.4],[2.2,1.15,-9.8],34);F.move([.9,1.4,-7.3],[2.5,1.1,-10.1],28,8);await cortina(0,.9);
  await fala('Véspera','They\'re leaving. They\'re all going. They still want to.');
  await legenda('One light hadn\'t moved. It was old, and very small.',3000);
  F.corta([2.2,1.25,-6.5],[4,.85,-10.6],38);F.move([2.5,1.15,-7.1],[3.3,.85,-10.4],32,5);await anda(b,3.1,-10.9,1);b.vira(lz.position.x,lz.position.z);await legenda('Something grey and slow came out from behind the last shelf to look at it.',3400);F.corta([1.3,1.45,-5.2],[.1,1.3,-3.3],28);
  await fala('Justa','Véspera. What was her name? The one who stood up when the cart went by.');V_.vira(0,-4);F.corta([.5,1.5,-5.3],[1.3,1.35,-7.3],30);F.move([.7,1.45,-5.7],[1.3,1.38,-7.3],26,14);await pausa(1.3);await fala('Véspera','...Bruma.');
  await fala('Véspera','She was mine. She was the first one I ever took in, and I was so busy with the others. I was across the YARD, and she was waiting for me, and I never even...');
  await fala('Véspera','I took hers out first. I told myself it was for her.');F.corta([1.3,1.45,-5.2],[.1,1.3,-3.3],28);await fala('Justa','She\'s right there.');await pausa(.9);
  F.corta([4.2,1.25,-8.3],[2.4,.8,-10.5],42);F.move([4,1.1,-8.7],[2.45,.75,-10.55],38,10);V_.vira(b.x,b.z);await anda(V_,1.9,-10.3,1.5);V_.vira(b.x,b.z);V_.pose={ar:[-.9,0,.15],al:[-.9,0,-.15],hd:[.3,0,0]};await fala('Véspera','Bruma. Bruma, it\'s me. I\'ve finished work.');
  if(!CUT.salta){const p0=lz.position.clone();MAPA.sinc.splice(MAPA.sinc.indexOf(pa),1);await anima(2.1,k=>{lz.position.set(le(p0.x,b.x,su(k)),le(p0.y,.55,su(k))+Math.sin(k*PI)*.5,le(p0.z,b.z,su(k)))})}MAPA.c.remove(lz);{const i=MAPA.sinc.indexOf(pa);if(i>=0)MAPA.sinc.splice(i,1)}
  b.lampeja('#ffe9c0',1);faisca(b,'#ffe2a0');som.cria(59);await pausa(1);await legenda('She stood up.',2200);await anda(b,V_.x+.62,V_.z-.42,1.5);b.vira(V_.x,V_.z);await legenda('This time it was for Véspera.',3000);V_.pose=null;

  /* ---- a Nebulursa fica, e vai ---- */
  F.corta([-3.4,.7,-5.2],[0,2.7,-12.2],48);F.move([-1.6,1,-5.4],[0,2.9,-12.2],42,8);som.toca('titulo');som.cria(201);await legenda('When the last light had gone, Nebulursa was still there, with nobody left in it but itself.',4400);
  const u2=U.a;q.j.vira(0,-12);F.corta([3.7,1.3,-5.4],[0,1.7,-5.6],46);if(!CUT.salta)await anima(1.5,k=>{u2.poe(0,le(UP[2],-8.2,su(k)));u2.dy=-.5*su(k);u2.i.rotation.x=.16*su(k)});await pausa(.5);faisca(q.j,'#cfd8ff');await legenda('It put its nose against Justa\'s head, and breathed in.',3400);
  F.corta([-3.5,.7,-4.7],[0,2.6,-9],56);F.move([-3.3,.7,-4.2],[0,10.5,-11.5],60,5.5);som.fx('sfSobe');for(const e of[q.r,q.a,q.j,V_])e.vira(0,-12);if(!CUT.salta)anima(5,k=>{if(!U)return;u2.i.rotation.x=.16*(1-k)-.32*su(k);u2.dy=-.5*(1-k)+k*k*13;u2.poe(0,le(-8.2,-13,k));u2.i.scale.setScalar(U.esc*(1-.35*k))});for(let i=0;i<30;i++)part((Math.random()-.5)*5,Math.random()*3,-10+(Math.random()-.5)*4,{vy:2+Math.random()*3,f:1,ad:.5,s:.26,c:i%2?'#cfd0ff':'#ffe9a8',v:2.4,t:-i*.06});await legenda('It climbed out through the roof, one step at a time, and on up over the park.',4600);await pausa(.7);ursaFora();luzesFora();

  /* ---- o sexto amigo ---- */
  await cortina(1,.5);F.corta([2.5,1.3,-6.1],[.2,.85,-3.6],36);V_.poe(3.1,-6.3);V_.vira(0,-3);b.poe(3.8,-6.4);b.vira(V_.x,V_.z);let am=null;if(m5)am=(await MUNDO.poeNpc({k:'amF',id:m5.n,n:n5,x:2.4,z:-8.4,ry:0,fixo:1,shiny:S.sv?.(m5)??(m5.shiny?1:0)})).a;q.j.vira(am?.x??0,am?.z??-9);q.r.vira(0,-8);q.a.poe(2.4,-2);q.a.vira(0,-8);await cortina(0,.6);
  if(am){som.cria(m5.n);await pausa(.5);await anda(am,.55,-4.25,4.4);am.vira(q.j.x,q.j.z);for(let i=0;i<3;i++)await anima(.24,k=>{am.dy=Math.sin(k*PI)*.28});faisca(q.j);
   if(!rever&&f.fg5!=3){const c=cria(m5.n,62,{iv:26,s:m5.shiny?1:0,sx:m5.sex||undefined,na:m5.nature||undefined});c.oldFriend=6;if(m5.nick)c.ap=m5.nick;if(m5.n===190&&m5.mask)c.mascara=m5.mask;c.onde=m5.caught||'';J.dx[m5.n]=2;(J.eq.length<6?J.eq:J.cx).push(c);f.fg5=3;som.fx('captou');await fala('',`${n5} came back.${J.eq.includes(c)?'':' It will wait for you in the Box.'}`)}else await fala('',`${n5} came back.`);
   await fala('Justa',`I'm sorry I'm late, ${n5}.`)}
  F.corta([-1.7,1.45,-5.3],[-.35,1.2,-3.3],32);q.r.vira(q.j.x,q.j.z);await fala('Rita','You\'re shaking.');await fala('Justa','So are you.');await S.abraco(q.j,q.r,2.3);await fala('Rita','I shouted myself hoarse at a cloud for you. I want that remembered.');
  q.a.vira(q.r.x,q.r.z);F.corta([1.25,1.45,-3.9],[2.4,1.35,-2],32);await fala('André','I\'m going to look at this wall until you two have finished.');await pausa(.4);await fala('André','So nobody\'s going to arrest her?');
  F.corta([-1.5,1.4,-5.2],[-.55,1.35,-3.25],27);await fala('Rita','She\'s going to help me give back four hundred and one bowls. In person. With an apology for each. I\'d honestly rather be arrested.');
  q.a.vira(q.j.x,q.j.z);F.corta([1.25,1.45,-3.9],[2.4,1.35,-2],32);await fala('André','Right! Good! So. Justa. Eight Badges. I\'ve been Champion for nine years, and every single day somebody says, "Yes, but did you ever beat HIM?"');
  await fala('André','Algaria. Up the hill. Bring everyone. I\'m going to be UNBEARABLE.')});
 if(!rever)f.qui=1;
 }finally{if(MUNDO.tapa){MUNDO.tapa=0;cortina(0,.2)}fecha();MUNDO.segPos=null;if(MAPA.id=='quieto'){JS().pose=null;if(Math.abs(JS().z)>14)JS().poe(0,-3.3,PI);await MUNDO.refaz()}grava()}};
const limpaParcial=()=>{luzesFora();ursaFora()};

/* ---- os regressos: gente a receber a luz dela ---- */
const CASAS=[
 {m:'ribera',p:[-.6,2.4],id:935,n:'Gustavo',s:75,nome:'Zékurog',t:'In Ribera, Zékurog looked up from a page of calculus.',d:'ZÉ! It\'s ME! It\'s GUS!'},
 {m:'tagira',p:[9,7],id:913,n:'Trainer',s:'Woofin',nome:'',t:'Outside the clinic in Tagira, four hundred and eleven people started running.',d:'She knows me! She KNOWS me!',mais:1},
 {m:'algaria',p:[2,9],id:911,n:'Boy',s:'Ameep',nome:'',t:'On the beach in Algaria, somebody was five years late for dinner.',d:'You\'re home! MUM! He\'s HOME!'}];
const regresso=async c=>{if(CUT.salta)return;if(typeof c.s=='string')c.s=+Object.keys(B).find(k=>B[k]?.[0]==c.s)||39;await MUNDO.vai(c.m,c.p[0],c.p[1],0,{semMus:1,rapido:1});const j=JS(),seg=MUNDO.seg;j.o.visible=false;MUNDO.semSeg=1;ceu('noite');const[x,z]=S.perto(c.p[0],c.p[1]),[x2,z2]=S.perto(x+2.4,z-.3,[[x,z]]);for(const n of[...MUNDO.npcs])if(n.a&&Math.hypot(n.a.x-x,n.a.z-z)<3.4)MUNDO.tiraNpc(n.k);
 const a=(await MUNDO.poeNpc({k:'rgA',id:c.id,n:c.n,x,z,ry:PI/2,fixo:1,_cp:1,_v:1})).a,b=(await MUNDO.poeNpc({k:'rgB',id:c.s,n:c.nome,x:x2,z:z2,ry:.6,fixo:1,shiny:0})).a,ex=[];if(c.mais)for(const[i,d]of[[912,-1.1],[914,-2.2]].entries()){const[X,Z]=S.perto(x+d[1],z-1-i*.5,[[x,z],[x2,z2]]);ex.push((await MUNDO.poeNpc({k:'rgC'+i,id:d[0],n:'Trainer',x:X,z:Z,ry:PI/2,fixo:1,_v:1})).a)}
 const mx=(x+x2)/2,mz=(z+z2)/2,g=new T.Mesh(new T.SphereGeometry(.1,12,9),new T.MeshBasicMaterial({color:'#fff3c8'})),l=new T.PointLight('#ffe2a0',9,7,1.5);g.add(l);g.position.set(x2-1,8,z2-2);MAPA.c.add(g);const e=PE?6.2:4.9;F.corta([mx+.9,1.5,mz+e],[mx,1.5,mz],36);F.move([mx+.3,1.25,mz+e*.84],[mx,.85,mz],33,5.5);await cortina(0,.5);const lg=legenda(c.t,4300);await anima(2.3,k=>{g.position.set(le(x2-1,x2,k),le(7,b.alt*.6,su(k)),le(z2-2,z2,k));if(Math.random()<.5)part(g.position.x,g.position.y,g.position.z,{f:1,ad:.5,s:.2,c:'#ffe9a8',v:.6,vy:.3})});MAPA.c.remove(g);b.lampeja('#ffe9c0',.9);faisca(b,'#ffe2a0');som.cria(c.s);await pausa(.45);a.pose={ar:[-1.2,0,.5],al:[-1.2,0,-.5]};await Promise.all([anda(b,le(x2,x,.7),z+.05,3.6),...ex.map(q=>anda(q,q.x+1.1,q.z,2.4))]);for(let i=0;i<2;i++)await anima(.22,k=>{b.dy=Math.sin(k*PI)*.22});await lg;await fala(c.n,c.d);await cortina(1,.4);sai('rgA','rgB','rgC0','rgC1');MUNDO.semSeg=0};

/* ---- rever a noite, com a Véspera, depois de acabar ---- */
const gq=GENTE.quieto;GENTE.quieto=()=>{const L_=gq();if(!f_().qui)return L_;return L_.map(n=>n.k!='amQ'?n:{...n,f:async()=>{const q=await fala('Véspera','I\'m putting names on the shelves. The right ones. Rita\'s got the book. It\'s going to take us years. Isn\'t that good?',{esc:['Remember that night','It is good']});if(q==0)await S.final({rever:1})}})};
window.S2FIM={F};
})();
