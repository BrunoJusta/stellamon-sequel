/* mais2: hora do dia, chuva, pesca, torre, prémios da Stelladex, registo, limite de nível, combates rápidos, sons de ambiente */
const CLIMA={chuva:0,id:null};
const MAIS=(()=>{
const CAP=[14,22,29,34,40,45,50,55,100],capN=()=>CAP[Math.min(8,J.ins||0)];
const PREM=[[10,'guia2',5],[25,'rebucado',2],[50,'guia3',5],[80,'rebucado',4],[120,'guia3',10],[176,'rebucado',15]];
const apanhadas=()=>Object.values(J.dx).filter(v=>v==2).length;
const CHOVE=['r2','r6','r7','r9','r3','r4','dourin','ribera','mondela'];
/* ---------- hora do dia: a luz muda com o tempo de jogo; a noite continua a ser só a da história ---------- */
const fase=()=>['dia','dia','dia','tarde','poente'][Math.floor(((J?.tp||0)+performance.now()/1000)/200)%5];
/* ---------- chuva ---------- */
const chuva=(dt,j)=>{if(!CLIMA.chuva||CLIMA.id!=MAPA.id)return;const M=MAPA;if(!M._chL){const N=typeof PE!='undefined'&&PE?170:260,g=new THREE.BufferGeometry,p=new Float32Array(N*6);M._chP=[];for(let i=0;i<N;i++)M._chP.push([(Math.random()-.5)*22,Math.random()*9,(Math.random()-.5)*18,11+Math.random()*5]);g.setAttribute('position',new THREE.BufferAttribute(p,3));M._chL=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#dcefff',transparent:true,opacity:.42,depthWrite:false,fog:false}));M._chL.frustumCulled=false;M._chL.renderOrder=5;M.c.add(M._chL)}
 const a=M._chL.geometry.attributes.position,p=a.array;M._chP.forEach((d,i)=>{d[1]-=d[3]*dt;d[0]-=1.6*dt;if(d[1]<0){d[1]=8+Math.random()*2;d[0]=(Math.random()-.5)*22;d[2]=(Math.random()-.5)*18}const x=j.x+d[0],z=j.z+d[2]-1;p[i*6]=x;p[i*6+1]=d[1];p[i*6+2]=z;p[i*6+3]=x+.07;p[i*6+4]=d[1]+.5;p[i*6+5]=z});a.needsUpdate=true;
 if(Math.random()<dt*14)part(j.x+(Math.random()-.5)*12,.07,j.z+(Math.random()-.5)*10,{f:3,s:.1,s1:.6,c:'#e6f4ff',v:.35,a:.45})};
let ult=null;
function mudou(){ult=MAPA;const fora=!MAPA.dentro&&!J.fl.noite,bloco=Math.floor(((J.tp||0)+performance.now()/1000)/300),h=(MAPA.id.length*7+MAPA.id.charCodeAt(1)*13+bloco*31)%10;
 CLIMA.chuva=fora&&CHOVE.includes(MAPA.base||MAPA.id)&&h<3?1:0;CLIMA.id=MAPA.id;
 if(CLIMA.chuva){if(!MAPA._ch){MAPA._ch=1;MAPA.sinc.push(dt=>chuva(dt,MUNDO.jg))}ceu('chuva')}
 AMB.muda()}
function tique(){if(typeof MAPA=='undefined'||!MAPA||typeof J=='undefined'||!J)return;if(MAPA!==ult)mudou();
 /* registo do que falta em cada zona visitada */
 if(typeof MUNDO!='undefined'&&MUNDO.npcs&&!(typeof BAT!='undefined'&&BAT)){(J.reg??={})[MAPA.id]=[(MAPA.itens||[]).filter(t=>!J.ap[t.id]&&(typeof veF=='undefined'||veF(t.k))).length,MUNDO.npcs.filter(n=>n.tr&&!J.tr[n.k]).length,MAPA.nome]}
 AMB.vol()}
/* ---------- pesca ---------- */
const pertoAgua=()=>{const j=MUNDO.jg;for(let a=0;a<16;a++){const r=a<8?1.4:2.6,x=j.x+Math.cos(a*.785)*r,z=j.z+Math.sin(a*.785)*r;if(MAPA.nada?.(x,z)||MAPA.erva.some(e=>e.ag&&e.on(x,z)))return true}return MAPA.nada?.(j.x,j.z)||false};
async function pesca(){while(PILHA.length)PILHA[0].fecha();const L=[];for(const e of MAPA.erva)if(e.ag&&TAB[e.tab])L.push(...TAB[e.tab].filter(l=>COND(l,1)));
 const nv=Math.max(4,Math.round(J.eq.reduce((a,m)=>a+m.l,0)/J.eq.length)-3),T_=L.length?L:[[21,nv,nv+2,10]];
 await fala('','You cast the line and wait.');await esp(900);
 if(Math.random()<.3){await fala('','Not even a nibble.');return}
 let tot=T_.reduce((a,t)=>a+(t[3]||1),0),r=Math.random()*tot,t=T_[0];for(const q of T_){r-=q[3]||1;if(r<=0){t=q;break}}
 const l=t[1]+Math.floor(Math.random()*(t[2]-t[1]+1)),m=cria(t[0],l);som.fx('captou');await fala('','Something is pulling.');
 const v=await combate({tipo:'selvagem',eq:[m]});if(v=='perdeu')await MUNDO.derrota();grava()}
/* ---------- Star Tower: dentro da Torre dos Clérigos, em Ribera ---------- */
/* a mesma decoração na sala e na arena do combate: z é a parede do fundo, h a altura, w a meia largura */
const decoTorre=(g,z,h,w)=>{const PE_=cor('#c9b79a',{roughness:.9}),OR=cor('#e2b13c',{metalness:.55,roughness:.35}),AZ_=cor('#22366e',{roughness:.6}),k=h/4.2;
 /* chão: ringue azul com aro dourado e uma estrela ao centro */
 const plano=(geo,c,y,o={})=>{const q=mesh(geo,std({color:c,roughness:.55,...o}),0,y,0,g);q.rotation.x=-PI/2;q.castShadow=false;return q};
 plano(new T.CircleGeometry(4.34,64),'#2c4488',.024);plano(new T.RingGeometry(4.34,4.52,64),'#e2b13c',.028,{metalness:.5,roughness:.35});plano(new T.RingGeometry(1.42,1.5,48),'#e2b13c',.028,{metalness:.5,roughness:.35});
 const es=new T.Shape;for(let i=0;i<10;i++){const a=i*PI/5,q=i%2?.5:1.2;es[i?'lineTo':'moveTo'](Math.sin(a)*q,Math.cos(a)*q)}plano(new T.ShapeGeometry(es),'#ffd45a',.032,{metalness:.35,roughness:.4});
 /* janelas em arco com o céu lá fora */
 const ceuT=tex(128,256,c=>{const q=c.createLinearGradient(0,0,0,256);q.addColorStop(0,'#16245c');q.addColorStop(.62,'#6a5aa8');q.addColorStop(1,'#ffb98a');c.fillStyle=q;c.fillRect(0,0,128,256);c.fillStyle='#fff6d0';const R=sem(77);for(let i=0;i<34;i++){c.globalAlpha=.4+R()*.6;c.beginPath();c.arc(R()*128,R()*170,.8+R()*1.6,0,7);c.fill()}});
 const VI=new T.MeshBasicMaterial({map:ceuT});
 for(const x of[-w*.36,0,w*.36]){const a=new T.Group;a.position.set(x,1.35*k,z+.05);a.scale.setScalar(k);g.add(a);const s=new T.Shape;s.moveTo(-.55,0);s.lineTo(.55,0);s.lineTo(.55,1.25);s.absarc(0,1.25,.55,0,PI,false);s.lineTo(-.55,0);const G=new T.ShapeGeometry(s,20),p=G.attributes.position,u=G.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+.55)/1.1,p.getY(i)/1.8);a.add(new T.Mesh(G,VI));const o=mesh(new T.TorusGeometry(.6,.07,8,28,PI),PE_,0,1.25,.03,a);for(const q of[-1,1])cx(.14,1.3,.14,PE_,q*.6,.62,.03,a);cx(1.5,.14,.26,PE_,0,-.04,.08,a);cx(.05,1.75,.05,OR,0,.88,.03,a);cx(1.08,.05,.05,OR,0,1.05,.03,a)}
 /* colunas e estandartes */
 for(const x of[-w*.18,w*.18,-w*.545,w*.545]){mesh(new T.CylinderGeometry(.17*k,.2*k,h-.3,14),PE_,x,h/2,z+.22,g);cx(.52*k,.22*k,.5*k,PE_,x,.11*k,z+.22,g);cx(.52*k,.2*k,.5*k,PE_,x,h-.2,z+.22,g)}
 for(const s of[-1,1]){const x=s*w*.72;cx(1.02*k,2.1*k,.05,AZ_,x,2.45*k,z+.06,g);cx(1.02*k,.1*k,.07,OR,x,3.5*k,z+.07,g);const e=mesh(new T.ExtrudeGeometry(es,{depth:.08,bevelEnabled:false}),OR,x,2.55*k,z+.09,g);e.scale.set(.26*k,.26*k,.5)}
 /* friso de azulejo e sinos pendurados */
 const a=azT();a.repeat.set(w*2/1.4,.8);cx(w*2,.95*k,.04,std({map:a,roughness:.35}),0,.475*k,z+.03,g);
 for(const[x,q]of[[-w*.27,.8],[w*.27,.8]]){const b=new T.Group;b.position.set(x,h-.35*k,z+1);b.scale.setScalar(q*k);g.add(b);mesh(new T.LatheGeometry([[.02,.1],[.2,.06],[.27,-.14],[.32,-.42],[.46,-.62],[.44,-.68],[.02,-.6]].map(v=>new T.Vector2(...v)),24),cor('#c8862f',{metalness:.6,roughness:.35}),0,0,0,b);mesh(new T.SphereGeometry(.09,10,8),cor('#7a4a1a'),0,-.72,0,b);cx(.06,.5,.06,cor('#6a4a30'),0,.3,0,b)}
 for(const x of[-w*.86,w*.86]){mesh(new T.CylinderGeometry(.07*k,.12*k,1.3*k,10),cor('#3a3440',{metalness:.5,roughness:.5}),x,.65*k,z+1.2,g);mesh(new T.CylinderGeometry(.3*k,.16*k,.2*k,14),OR,x,1.36*k,z+1.2,g);const f=mesh(new T.ConeGeometry(.19*k,.5*k,10),std({color:'#ffd36b',emissive:'#ff9a2a',emissiveIntensity:1.1}),x,1.68*k,z+1.2,g);f.castShadow=false}};
ARE2.torre=m=>{const g=m.g;chao(g,ret(-26,-13,26,14),tx('lj',lajeT),3,0);{const P=std({map:calT('#e9dcc6')});cx(56,7,.3,P,0,3.5,-11.5,g);for(const x of[-13.5,13.5]){cx(.9,7,.7,cor('#c9b79a',{roughness:.9}),x,3.5,-11.1,g)}}decoTorre(g,-11.34,7,9)};
MAPAS.torreE=()=>{const m=sala('torreE',{nome:'Star Tower',mus:'ribera',w:14,d:13,piso:'laje',par:'#e9dcc6',sai:['ribera',8.6,-7.8,0]}),g=m.g;decoTorre(g,-6.5,4.2,7);
 /* escada em caracol, por onde descem os adversários */
 {const x=-5.1,z=-4.2,PE_=cor('#b9a684',{roughness:.9});mesh(new T.CylinderGeometry(.16,.16,4.2,12),PE_,x,2.1,z,g);for(let i=0;i<13;i++){const a=.9-i*.42,q=new T.Group;q.position.set(x,.14+i*.31,z);q.rotation.y=a;g.add(q);cx(1.15,.12,.5,PE_,.62,0,0,q);cx(.05,.62,.05,cor('#3a3440',{metalness:.5}),1.14,.36,0,q)}m.roda(x,z,1.1,3)}
 /* bancos de pedra dos lados e o quadro das marcas */
 for(const s of[-1,1]){cx(.7,.42,3.6,cor('#c9b79a'),s*6.3,.21,1.4,g);cx(.8,.08,3.7,cor('#e9dcc6'),s*6.3,.45,1.4,g);m.bloco(Math.min(s*5.9,s*6.8),-.5,Math.max(s*5.9,s*6.8),3.3,1)}
 {const x=5.2,z=-5.4;cx(1.7,1.15,.08,cor('#22366e'),x,1.5,z,g);cx(1.84,.09,.12,cor('#e2b13c',{metalness:.5,roughness:.4}),x,2.1,z,g);cx(1.84,.09,.12,cor('#e2b13c',{metalness:.5,roughness:.4}),x,.9,z,g);for(const s of[-1,1])cx(.09,2.1,.09,cor('#7a5236'),x+s*.9,1.05,z,g);for(let i=0;i<4;i++)cx(1.1-i*.14,.05,.02,cor('#fff3d0'),x-.1,1.86-i*.22,z+.05,g);m.bloco(4.2,-5.7,6.2,-5.2,2);m.ativ.push({x,z:-4.7,f:()=>fala('',J.torre?`The board of best runs. Your name is on it, next to the number ${J.torre}.`:'The board of best runs. There is an empty line with your name already written in.')})}
 m.roda(6,-5.3,.4,2);m.roda(-6,-5.3,.4,2);return m.acaba()};
NPOS.torreE=NPOS.ribera;
GENTE.torreE=()=>[pes('torK',916,'Star Keeper',2.6,-4.6,0,async()=>{if(await fala('Star Keeper',`Welcome to the Star Tower. One floor, one battle, three Stellamon each time. Your team is healed before every fight. Lose once, and it\'s back to the bottom.${J.torre?` Your best run is ${J.torre}.`:''}`,{esc:['Start climbing','Not now']})===0)await torre()})];
{const b0=BLOQ.ribera;BLOQ.ribera=p=>p.m=='torreE'&&!J.fl.campeao?()=>fala('','The door is locked. A small sign reads: "Star Tower. Champions only."'):b0?.(p)}
/* o adversário desce a escada e vai até ao ringue */
const desceT=(n,id)=>CENA(async()=>{const j=MUNDO.jg;MUNDO.tiraNpc('torX');await anda(j,0,2.3,3);j.ry=PI;const r=await MUNDO.poeNpc({k:'torX',id,n:`Tower Trainer ${n}`,x:-3.7,z:-3.2,ry:.6});som.fx('passo');await anda(r.a,-1.2,-2.4,3);await anda(r.a,0,-1.9,3);r.a.ry=0;await fala(`Tower Trainer ${n}`,[`Floor ${n}. Let\'s see what you\'ve got!`,`Nobody gets past floor ${n} for free.`,`I heard you coming up the stairs. Floor ${n}!`,`Floor ${n}. Mind the bells.`][n%4])});
async function torre(){const pool=Object.keys(B).map(Number).filter(n=>!EVO[n]&&!(typeof LEN!='undefined'&&LEN.includes(n))&&n!=137&&n!=139);let n=0;
 
 for(;;){curaT();const lv=Math.min(100,58+n*2),eq=[];while(eq.length<3){const k=pool[Math.random()*pool.length|0];if(!eq.some(m=>m.n==k))eq.push(cria(k,lv,{iv:Math.min(31,12+n*2)}))}
  await desceT(n+1,911+n%4);const v=await combate({tipo:'treinador',nome:`Tower Trainer ${n+1}`,gente:[911+n%4],eq,mus:n%5==4?'mestre':'treinador',arena:'torre',din:0,ia:Math.min(.95,.7+n*.03),entra:false,fim:'Up you go.'});
  MUNDO.tiraNpc('torX');if(v!='ganhou')break;n++;const st=300+n*100;J.din+=st;J.torre=Math.max(J.torre||0,n);grava();
  if(await fala('',`Floor ${n} cleared. You got ${st} stars. Best run: ${J.torre}.`,{esc:['Next floor','Stop here']}))break}
 curaT();MUNDO.musica();await fala('',n?`The run ended at ${n}. Best run: ${J.torre||n}.`:'The run ended before it started. The tower will still be here.');grava()}
/* ---------- prémios da Stelladex ---------- */
async function premios(){while(PILHA.length)PILHA[0].fecha();const c=apanhadas();let d=0;J.fl.dxp??=0;
 /* evento da Fatimis: só quando todas as outras criaturas estão apanhadas */
 
 while(J.fl.dxp<PREM.length&&c>=PREM[J.fl.dxp][0]){const p=PREM[J.fl.dxp];J.fl.dxp++;d++;await MUNDO.recebe(p[1],p[2])}
 if(!d)await fala('',J.fl.dxp>=PREM.length?'Every Stelladex prize is yours.':`${c} caught. The next prize comes at ${PREM[J.fl.dxp][0]}.`);grava()}
/* ---------- ecrãs ---------- */
function registo(){const R=J.reg||{},a=R[MAPA.id]||[0,0,MAPA.nome],ti=Object.values(R).reduce((s,v)=>s+v[0],0),tt=Object.values(R).reduce((s,v)=>s+v[1],0),fal=Object.values(R).filter(v=>v[0]+v[1]>0).sort((x,y)=>y[0]+y[1]-x[0]-x[1]).slice(0,PE?7:8);
 new Tela({sel:'x',html(){const w=PE?W-40:760,x=PE?20:60,f=PE?17:23,lin=(t,v)=>`<div style="display:flex;justify-content:space-between;gap:16px;padding:${PE?9:12}px 0;border-bottom:1px solid #ffffff22"><span>${t}</span><span style="font-weight:700">${v}</span></div>`;
  return fnd()+topo('Journal','book-open')+voltarB()+`<div style="position:absolute;left:${x}px;top:${PE?108:140}px;width:${w}px;color:#fff;font-size:${f}px;font-weight:500">${lin(`${a[2]}: items left`,a[0])+lin(`${a[2]}: trainers left`,a[1])+lin('All visited areas: items left',ti)+lin('All visited areas: trainers left',tt)+lin('Stelladex: caught',`${apanhadas()} of 176`)+lin('Star Tower: best run',J.torre||0)}<div style="margin-top:${PE?16:22}px;opacity:.8;font-size:${f*.86}px">${fal.length?'Where there is still something to find':'Nothing left in the areas you have visited.'}</div>${fal.map(v=>lin(v[2],`${v[0]} items, ${v[1]} trainers`)).join('')}</div>`+dicas([['Esc','Back']])},volta(){this.fecha()},on(){}})}
function extras(){const L=()=>[...(J.s2?[['link','StellaLink','','sparkle']]:[]),['pesca','Fish here',pertoAgua()?'':'No water nearby','fish'],['torre','Star Tower',J.fl.campeao?`In Ribera. Best run: ${J.torre||0}`:'After the League','crown'],['prem','Stelladex prizes',`${apanhadas()} caught`,'gift'],['reg','Journal','','book-open']];
 new Tela({sel:'pesca',html(s){const w=PE?W-40:640,h=PE?66:82;return fnd()+topo('Extras','sparkle')+voltarB()+L().map(([k,t,v,i],n)=>placa(PE?20:60,(PE?110:140)+n*(h+16),w,h,t,i,k==s?VM:AZ,k==s?OU:NO2,PE?21:28,k,{dir:v})).join('')+dicas([['Enter','Choose'],['Esc','Back']])},volta(){this.fecha()},
  async on(a){this.sel=a;if(a==='link')return StellaLink.open(this);if(a=='reg')return Atlas.diario(registo);if(a=='prem')return premios();if(a=='pesca'){if(!pertoAgua()||!J.eq.some(m=>m.hp>0)){som.fx('falha');return aviso('Stand next to water to fish','fish')}return pesca()}if(a=='torre'){if(!J.fl.campeao){som.fx('falha');return aviso('The tower opens after the League','crown')}return aviso('Go to the Clerics\' Tower, in Ribera','crown')}}})}
/* ---------- sons de ambiente ---------- */
const AMB=(()=>{let A,g,ru,tipo='',alvo=0,pross=0;const liga=()=>{if(A)return;try{A=new(window.AudioContext||webkitAudioContext)}catch(e){return}g=A.createGain();g.gain.value=0;g.connect(A.destination);const n=A.sampleRate*2,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.98+(Math.random()*2-1)*.02;d[i]=l*6}ru=b;muda()};
 let nos=[];const para=()=>{for(const x of nos)try{x.stop?.();x.disconnect()}catch(e){}nos=[]};
 const ruido=(tp,f,q,lfo,vol)=>{const s=A.createBufferSource();s.buffer=ru;s.loop=true;const fl=A.createBiquadFilter();fl.type=tp;fl.frequency.value=f;fl.Q.value=q;const v=A.createGain();v.gain.value=vol;const o=A.createOscillator(),og=A.createGain();o.frequency.value=lfo;og.gain.value=vol*.6;o.connect(og);og.connect(v.gain);s.connect(fl);fl.connect(v);v.connect(g);s.start();o.start();nos.push(s,o,fl,v,og)};
 const pio=(f0,f1,t,d,v)=>{const o=A.createOscillator(),e=A.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+d*.3);e.gain.linearRampToValueAtTime(0,t+d);o.connect(e);e.connect(g);o.start(t);o.stop(t+d+.02)};
 const muda=()=>{if(!A||typeof MAPA=='undefined'||!MAPA)return;const f=MAPA._f?.[0],n=J.fl.noite&&!MAPA.dentro,k=MAPA.dentro?'':CLIMA.chuva?'chuva':n?'noite':(MAPA.aguas||MAPA.luz=='mar')?'mar':(f=='neve'||f=='serra'||MAPA.luz=='neve')?'vento':'campo';if(k==tipo)return;tipo=k;para();
  if(k=='mar')ruido('lowpass',520,.4,.11,.9);else if(k=='vento')ruido('bandpass',380,.7,.07,.8);else if(k=='chuva')ruido('highpass',1800,.3,.5,.5)};
 const vol=()=>{if(!A)return;const b=typeof BAT!='undefined'&&BAT,v=[0,.33,.66,1][OPC.fx??2]*(b||!tipo?0:.11);g.gain.setTargetAtTime(v,A.currentTime,.4);if(A.state!='running')A.resume().catch(()=>{});const t=A.currentTime;
  if(!b&&t>pross){if(tipo=='campo'){const f=2400+Math.random()*1800,q=1+(Math.random()*3|0);for(let i=0;i<q;i++)pio(f,f*(1.1+Math.random()*.3),t+.05+i*.16,.09,.5);pross=t+2+Math.random()*5}/* a noite fica em silêncio: só a música */else pross=t+3}};
 return{liga,muda,vol}})();
function liga(){CEUS.chuva=['#7f93a6','#b9c6d2','#9fb0a8','#6f8478','#dfe8f2',1.05,'#b6c4cf',1.05];TEMPO.chuva=chuva;
 const ceu0=ceu;ceu=function(n){const f=n=='dia'&&typeof J!='undefined'&&J&&typeof MAPA!='undefined'&&MAPA&&!MAPA.dentro;ceu0(f?(CLIMA.chuva&&CLIMA.id==MAPA.id?'chuva':fase()):n)};
 setInterval(tique,500);for(const e of['pointerdown','keydown'])addEventListener(e,()=>AMB.liga(),{once:true})}
return{liga,extras,capN,CAP,fase}})();
