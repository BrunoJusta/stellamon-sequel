/* luta2: habilidades por tipo, animações próprias por feitio de criatura, apresentação dos líderes */
const HAB=(()=>{
const T_={Fire:['brasa','Last Ember','Fire moves hit harder when it is nearly out of energy.'],Water:['mare','High Tide','Water moves hit harder when it is nearly out of energy.'],Grass:['raiz','Deep Roots','Grass moves hit harder when it is nearly out of energy.'],Bug:['enxame','Swarm Call','Bug moves hit harder when it is nearly out of energy.'],
Electric:['estatica','Static Coat','A foe that hits it up close may get paralyzed.'],Poison:['amargo','Bitter Skin','A foe that hits it up close may get poisoned.'],Ice:['geada','Frost Coat','A foe that hits it up close may get slower.'],
Rock:['casca','Thick Shell','Super effective hits hurt it a little less.'],Steel:['temperado','Tempered','It cannot be burned or poisoned.'],Ground:['firme','Steady','It never takes a critical hit.'],Flying:['olho','Sharp Eyes','Its moves never miss.'],
Fighting:['folego','Second Wind','It gets a little energy back each turn when it is below half.'],Fairy:['sorte','Lucky Charm','It sometimes shakes off a status problem by itself.'],Psychic:['mente','Clear Mind','It cannot be confused or put to sleep.'],
Ghost:['olhar','Cold Stare','When it comes in, the foe loses some Attack.'],Dark:['olhar','Cold Stare','When it comes in, the foe loses some Attack.'],Dragon:['orgulho','Pride','Its moves hit harder while it is at full energy.'],Normal:['teimoso','Stubborn','From full energy, it always survives one hit.']};
const ESP_={190:['disfarce','Disguise','Its mask takes the first hit of the battle and breaks. That hit does no damage.'],
189:['sonambulo','Sleepwalker','Awake, it can only use one move. After each turn awake, it sleeps for three, and its three dream moves only work then.']};globalThis.DSF=new Set();
const de=m=>ESP_[m.n>300?m.n-300:m.n]||T_[B[m.n][1][0]]||T_.Normal,k=s=>de(s.m)[0];
const pp={brasa:'Fire',mare:'Water',raiz:'Grass',enxame:'Bug'};
/* letras Z a subir enquanto dorme */
let zT=null;const zMat=()=>{if(!zT){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='800 58px Outfit,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=9;x.strokeStyle='#14213a';x.strokeText('Z',32,35);x.fillStyle='#fff';x.fillText('Z',32,35);zT=new T.CanvasTexture(c);zT.colorSpace=T.SRGBColorSpace}return new T.SpriteMaterial({map:zT,transparent:true,depthWrite:false,toneMapped:false})};
/* adormece ou acorda o modelo em campo */
const deita=(s,on)=>{const A=s.at;if(!A)return;try{const g=geoDe(s.m.n,(s.m.s?1:0)|(on?2:0));A.geo=A.corpo.geometry=g}catch(e){}A.dorme=on?2:0;if(on&&!A.zz){A.zz=[0,1,2].map(i=>{const q=new T.Sprite(zMat());q.userData.f=i/3;A.o.add(q);return q})}else if(!on&&A.zz){for(const q of A.zz){A.o.remove(q);q.material.dispose()}A.zz=null}};
return{de,k,deita,
 /* o Napanda tem um golpe para acordado e três para a dormir: os outros ficam à espera */
 pode:(s,g)=>k(s)!='sonambulo'||ehSonho(g.k)==!!s.sn,
 golpes(s){return s.m.g.filter(g=>this.pode(s,g))},
 nome:m=>de(m)[1],txt:m=>de(m)[2],
 mult(s,a,g,crit,ef){let d=1;const h=k(s),v=k(a);if(pp[h]==g[1]&&s.m.hp<=s.C.hp/3)d*=1.5;if(h=='orgulho'&&s.m.hp>=s.C.hp)d*=1.1;if(v=='casca'&&ef>1)d*=.8;if(v=='firme'&&crit)d/=1.5;if(typeof CLIMA!='undefined'&&CLIMA.chuva){if(g[1]=='Water')d*=1.2;if(g[1]=='Fire')d*=.8}return d},
 imune(s,e){const h=k(s);return(h=='sonambulo'&&e=='son')||(h=='temperado'&&(e=='que'||e=='ven'))||(h=='mente'&&(e=='cnf'||e=='son'))},
 async toque(s,a,g,X){if(g[2]!='f'||a.m.hp<=0||s.m.hp<=0)return;const v=k(a);if(Math.random()>.3)return;if(v=='estatica'&&!s.m.st){await X.diz(`${X.Quem(a)}'s ${de(a.m)[1]}!`,350);await X.poeEst(s,'par',1)}else if(v=='amargo'&&!s.m.st){await X.diz(`${X.Quem(a)}'s ${de(a.m)[1]}!`,350);await X.poeEst(s,'ven',1)}else if(v=='geada'&&s.ini.ve>-6){await X.diz(`${X.Quem(a)}'s ${de(a.m)[1]}!`,350);await X.degrau(s,'ve',-1)}},
 sem(s){try{const A=s.at,g=geoDe(s.m.n,(s.m.s?1:0)|2);A.geo=A.corpo.geometry=g}catch(e){}},
 async entra(s,X){if(k(s)=='disfarce'&&DSF.has(s.m))this.sem(s);if(k(s)!='olhar'||s.m.hp<=0)return;const L=X.inimigos(s).filter(t=>t.ini.at>-6&&k(t)!='mente');if(!L.length)return;await X.diz(`${X.Quem(s)}'s ${de(s.m)[1]}!`,350);for(const t of L)await X.degrau(t,'at',-1)},
 async fim(s,X){const h=k(s);if(h=='sonambulo'){/* um turno inteiro acordado, três a dormir, e volta ao princípio */if(!X.segue(s))return;if(s.sn){if(--s.sn<=0){s.sn=0;deita(s,0);X.hud.pinta();await X.diz(`${X.Quem(s)} woke up!`,500)}}else if(s.pres){s.sn=3;deita(s,1);som.fx('baixa');X.hud.pinta();await X.diz(`${X.Quem(s)} yawned and fell asleep!`,600)}return}if(h=='folego'&&s.m.hp<s.C.hp/2)await X.curaS(s,s.C.hp/16);else if(h=='sorte'&&s.m.st&&Math.random()<.3){s.m.st=null;X.hud.pinta();await X.diz(`${X.Quem(s)}'s ${de(s.m)[1]} shook it off!`,450)}}}})();
const ANI=(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* feitio: 0 normal, 1 voador, 2 pesado, 3 fantasma, 4 saltitão, 5 rastejante */
const feitio=n=>{const t=B[n][1],h=(typeof EXTRA!='undefined'&&EXTRA.t?.[n])||1;if(t.includes('Ghost'))return 3;if(t.includes('Flying')||(typeof FLUTUA!='undefined'&&FLUTUA[n]))return 1;if(t.includes('Rock')||t.includes('Steel')||t.includes('Ground')||h>1.7)return 2;if(t.includes('Bug')||t.includes('Poison')||t.includes('Dragon'))return 5;if(h<.75||t.includes('Electric')||t.includes('Fairy')||t.includes('Fighting'))return 4;return 0};
const po=(x,z,c,n=10)=>{for(let i=0;i<n;i++){const t=Math.random()*6.3;part(x+Math.cos(t)*.3,.08,z+Math.sin(t)*.3,{vx:Math.cos(t)*1.2,vz:Math.sin(t)*1.2,vy:.5,f:6,s:.4,s1:1,c,v:.5,a:.7})}};
return{feitio,
 /* antes do golpe: cada feitio prepara-se à sua maneira (curto: 160 a 240 ms) */
 async prep(s){const a=s.at;if(!a||RM||typeof TESTE!='undefined'&&TESTE)return;const f=feitio(s.m.n),e=a.esc,i=a.i,d=s.l?-1:1;
  if(f==1){await anima(.2,k=>{a.dy=Math.sin(k*PI)*.35;i.rotation.x=-Math.sin(k*PI)*.25*d})}
  else if(f==2){await anima(.22,k=>{const q=Math.sin(k*PI);i.scale.set(e*(1+q*.1),e*(1-q*.14),e*(1+q*.1))});po(a.x,a.z,'#cbb89a',8);E_tr(.12)}
  else if(f==3){await anima(.22,k=>{i.rotation.y=(i.rotation.y||0)+.5*(1-k);a.dy=Math.sin(k*PI)*.2})}
  else if(f==4){for(let n=0;n<2;n++)await anima(.09,k=>{a.dy=Math.sin(k*PI)*.22})}
  else if(f==5){await anima(.2,k=>{const q=Math.sin(k*PI);i.scale.set(e*(1-q*.08),e*(1-q*.08),e*(1+q*.2))})}
  else await anima(.16,k=>{i.rotation.x=Math.sin(k*PI)*.2*d});
  a.dy=0;i.rotation.x=0;i.scale.setScalar(e)},
 /* desmaiar: voadores caem do ar, fantasmas desfazem-se, pesados tombam de frente com pó */
 async cai(s){const a=s.at,f=feitio(s.m.n),e=a.esc,i=a.i,d=s.l?1:-1;if(RM)return anima(.3,k=>i.scale.setScalar(e*(1-k*.5)));
  if(f==1){await anima(.22,k=>{a.dy=k*.3;i.rotation.z=k*.5*d});await anima(.34,k=>{a.dy=.3-k*k*(a.alt*.7+.3);i.rotation.z=(.5+k*1.6)*d;i.scale.setScalar(e*(1-k*.4))});po(a.x,a.z,'#e8e0d0',10)}
  else if(f==3){await anima(.6,k=>{a.dy=k*.8;i.rotation.y+=.18;i.scale.set(e*(1-k*.7),e*(1+k*.5),e*(1-k*.7));if(Math.random()<.5)part(a.x+(Math.random()-.5)*.5,a.alt*.5+a.dy,a.z,{vy:1.2,f:6,s:.3,s1:.9,c:'#b9a6e8',v:.5,a:.6})})}
  else if(f==2){await anima(.16,k=>{i.rotation.x=-k*.12*d});await anima(.34,k=>{i.rotation.x=(-.12+k*k*1.5)*d;a.dy=-k*k*a.alt*.25});po(a.x,a.z,'#cbb89a',18);E_tr(.25);await anima(.2,k=>i.scale.setScalar(e*(1-k*.45)))}
  else if(f==4){await anima(.18,k=>{a.dy=Math.sin(k*PI)*.3;i.rotation.z=k*.6*d});await anima(.32,k=>{i.rotation.z=(.6+k*.7)*d;a.dy=-k*k*a.alt*.7;i.scale.setScalar(e*(1-k*.5))})}
  else if(f==5){await anima(.5,k=>{i.scale.set(e*(1+k*.25),e*(1-k*.75),e*(1+k*.25));a.dy=-k*a.alt*.1})}
  else await anima(.5,k=>{i.rotation.z=k*1.2*d;a.dy=-k*k*a.alt*.7;i.scale.setScalar(e*(1-k*.5))})},
 /* líderes, Liga e campeão: nome em grande e plano próximo antes do combate */
 async apresenta(o,adv,E){if(typeof TESTE!='undefined'&&TESTE)return;const a=adv[0];if(!a)return;const p=a.o.position,tit=o.titulo||(o.desafio||'').match(/,\s*([^,]+),/)?.[1]||(o.mus=='campeao'?'Champion of Stella':o.mus=='elite'?'Star League':'Gym Leader');
  const cor=o.mus=='campeao'?'#f2b632':o.mus=='elite'?'#8a5ad8':'#e0452f',dv=document.createElement('div');dv.style.cssText='position:fixed;left:0;right:0;top:50%;z-index:6;pointer-events:none;display:flex;flex-direction:column;align-items:flex-start;gap:6px;transform:translateY(40px)';
  dv.innerHTML=`<div style="background:${cor};color:#fff;font:800 ${Math.min(64,innerWidth*.11)}px/1 Outfit,system-ui,sans-serif;padding:14px 46px 14px 28px;clip-path:polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%);transform:translateX(-105%);transition:transform .32s cubic-bezier(.23,1,.32,1);text-shadow:0 3px 0 rgba(0,0,0,.25)">${o.nome}</div><div style="background:#14213a;color:#fff;font:600 ${Math.min(24,innerWidth*.05)}px/1 Outfit,system-ui,sans-serif;padding:9px 36px 9px 28px;clip-path:polygon(0 0,100% 0,calc(100% - 16px) 100%,0 100%);transform:translateX(-105%);transition:transform .32s cubic-bezier(.23,1,.32,1) .08s">${tit}</div>`;
  document.body.appendChild(dv);const c=E.cam;E.foca=RM?null:{f:26,p:V(p.x-1.5,1.7,p.z+3.6),a:V(p.x,1.25,p.z)};Cinema.entrada(E,a,o);a.pose={ar:[-1.2,0,.3]};som.fx?.('alta');requestAnimationFrame(()=>{for(const e of dv.children)e.style.transform='translateX(0)'});await esp(1500);
  for(const e of dv.children){e.style.transition='transform .2s cubic-bezier(.23,1,.32,1)';e.style.transform='translateX(-105%)'}await esp(200);dv.remove();E.foca=null;a.pose=null}}})();
let E_tr=()=>{};

/* ---------- estrela de captura: estrela clássica de cinco pontas numa só peça, com orla, anel e pedra; a cor muda com o tipo de estrela ---------- */
const CAPC={guia:['#ffcd19','#30cfd0','#ffffff'],guia2:['#e3ebf5','#4f9bff','#30cfd0'],guia3:['#ffab1a','#ff6571','#fff3b0'],guiaN:['#343a86','#a973ef','#ffe27a']};
function estrelaCap(k='guia',tipo){const[c1,c2,c3]=tipo?['#f4f1e8',tipo,tipo]:CAPC[k]||CAPC.guia,g=new T.Group,M=(c,e=.3,me=.35)=>new T.MeshStandardMaterial({color:c,metalness:me,roughness:.25,emissive:c,emissiveIntensity:e});
 /* estrela clássica de cinco pontas, gordinha como um emblema de esmalte: pontas e reentrâncias redondas, frente almofadada, orla da segunda cor, aro e gema ao centro */
 const es=(R,r,d,m,bs,bt)=>{const s=new T.Shape,p=[...Array(10)].map((_,i)=>{const q=i%2?r:R,a=PI/2+i*PI/5;return[Math.cos(a)*q,Math.sin(a)*q]}),L=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  s.moveTo(...L(p[0],p[1],.5));for(let i=1;i<=10;i++){const v=p[i%10],f=i%2?.3:.42;s.lineTo(...L(v,p[(i+9)%10],f));s.quadraticCurveTo(...v,...L(v,p[(i+1)%10],f))}s.closePath();
  const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,curveSegments:8,bevelEnabled:true,bevelSize:bs,bevelThickness:bt,bevelSegments:7}),m);e.position.z=-d/2;e.castShadow=true;return e};
 const m1=M(c1,k=='guiaN'&&!tipo?.1:.16,k=='guia3'||k=='guia2'?.55:.2),m2=M(c2,.3),m3=M(c3,.8,.1);m1.roughness=.3;
 g.add(es(.98,.6,.06,m2,.13,.1),es(.8,.5,.1,m1,.15,.2));
 for(const z of[.2,-.2]){const an=new T.Mesh(new T.TorusGeometry(.31,.065,10,32),m2);an.position.z=z;an.scale.z=.8;g.add(an);const p=new T.Mesh(new T.SphereGeometry(.21,18,14),m3);p.scale.z=.6;p.position.z=z*.98;g.add(p)}
 if(k=='guia3'&&!tipo)for(let i=0;i<5;i++){const a=PI/2+i*PI*2/5,p=new T.Mesh(new T.SphereGeometry(.07,8,6),m3);p.position.set(Math.cos(a)*.7,Math.sin(a)*.7,.2);g.add(p)}
 if(k=='guiaN'&&!tipo)for(let i=0;i<5;i++){const a=PI/2+i*PI*2/5,p=new T.Mesh(new T.SphereGeometry(.075,8,6),m3);p.position.set(Math.cos(a)*1.04,Math.sin(a)*1.04,0);g.add(p)}
 g.userData.m=m1;return g}
/* ícone 2D da mesma estrela, para a mochila e a loja */
const capIn=k=>{const[c1,c2,c3]=CAPC[k]||CAPC.guia,E=(R,r)=>'M'+[...Array(10)].map((_,i)=>{const q=i%2?r:R,a=-Math.PI/2+i*Math.PI/5;return(128+Math.cos(a)*q).toFixed(1)+' '+(134+Math.sin(a)*q).toFixed(1)}).join('L')+'Z';
 return`<path d="${E(118,58)}" fill="${c2}" stroke="#14203a" stroke-width="12" stroke-linejoin="round"/><path d="${E(92,45)}" fill="${c1}" stroke="${c1}" stroke-width="10" stroke-linejoin="round"/><circle cx="128" cy="134" r="36" fill="none" stroke="#14203a" stroke-width="20"/><circle cx="128" cy="134" r="36" fill="none" stroke="${c2}" stroke-width="10"/><circle cx="128" cy="134" r="19" fill="${c3}" stroke="#14203a" stroke-width="7"/><circle cx="122" cy="128" r="6" fill="#fff" opacity=".85"/>`};
const capIc=(k,s=22,st='')=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 256 256" style="flex:none;${st}">${capIn(k)}</svg>`;
