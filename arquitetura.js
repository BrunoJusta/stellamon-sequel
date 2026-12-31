/* Peças estáticas para o agrupamento por material de cozer().
   Todas as medidas são locais. Não altera SD, portas ou colisões. */
const Arquitetura=(()=>{
 const ativo=!/[?&]v[34]=0(?:&|$)/.test(location.search)&&V2.ON;
 const lados=[-1,1], pi=Math.PI;
 function grupo(p,x,y,z,ang=0){
   const g=new T.Group();
   g.position.set(x,y,z);g.rotation.y=ang;p.add(g);return g;
 }
 function chapa(g,pontos,esp,m,x,y,z){
   const s=new T.Shape(pontos.map(([a,b])=>new T.Vector2(a,b)));
   return mesh(new T.ExtrudeGeometry(s,{depth:esp,bevelEnabled:false}),m,x,y,z,g);
 }
 function aro(g,r,t,m,x,y,z,n=20){
   return mesh(new T.TorusGeometry(r,t,5,n),m,x,y,z,g);
 }
 function disco(g,r,m,x,y,z){
   return mesh(new T.CircleGeometry(r,24),m,x,y,z,g);
 }
 function casa(g,{x,z,w,d,h,pisos,rise,leve,por,telh,loja,simb,az}){
   if(!ativo||leve||w<3||d<2.2)return;
   const cal=cor('#fff1d2'),pedra=gran(),barro=cor(telh||'#c65a33');
   const azul=cor('#254971'),latão=cor('#e9ac45'),ferro=cor('#263849');
   const tinta=cor(loja?(simb==='cura'?'#bd3341':'#255da7'):por);
   const escura=cor(tinta.color.clone().multiplyScalar(.48));
   const frente=d/2+.03,beiral=h-.42*rise/(d/2)+.05;
   const tipo=Math.abs(Math.round(x*13+z*7))%3;
   // Forro, testeira e remate sob as telhas nas duas águas.
   for(const s of lados){
     const a=grupo(g,0,beiral,s*(d/2+.42),s<0?pi:0);
     cx(w+.62,.105,.41,cal,0,-.045,-.205,a);
     cx(w+.69,.065,.09,barro,0,.01,-.02,a);
     cx(w+.23,.08,.19,pedra,0,-.13,-.34,a);
   }
   const ch=grupo(g,w*.3,h+rise*.75+.6,-d*.2);ch.userData.chamine=true;
   for(const s of lados)cx(.095,.21,.4,cal,s*.155,.09,0,ch);
   cx(.22,.15,.29,ferro,0,.08,0,ch);
   cx(.57,.065,.55,barro,0,.21,0,ch);
   cx(.43,.055,.43,cal,0,.265,0,ch);
   // Águas-furtadas com empena, telhado e óculo envidraçado.
   if(rise>=1.05&&w>=3.8&&pisos<=3&&(az||loja||tipo!==0)){
     const a=grupo(g,loja?0:-w*.16,h+rise*.31,d*.36);
     const fim=Math.min(.94,d*.29);
     chapa(a,[[-.48,-.17],[.48,-.17],[.48,.5],[0,.8],[-.48,.5]],fim,cal,0,0,-fim);
     for(const s of lados){
       const q=cx(.72,.1,fim+.15,barro,s*.29,.655,-fim/2,a);
       q.rotation.z=-s*.54;
       cx(.085,.56,.095,tinta,s*.45,.22,.022,a);
     }
     cx(1.11,.09,.19,pedra,0,.005,.05,a);
     disco(a,.215,azul,0,.322,.012);
     aro(a,.217,.043,tinta,0,.322,.045);
     for(const ang of [0,pi/2])cx(.033,.38,.034,cal,0,.322,.05,a).rotation.z=ang;
   }
   // Portadas de madeira com travessas. Janelas laterais usam o mesmo módulo.
   function portadas(p,X,Y,Z,H){
     const a=grupo(p,X,Y,Z);
     for(const s of lados){
       const b=grupo(a,s*.53,0,.054,-s*.18);
       cx(.264,H,.064,escura,s*.132,0,0,b);
       cx(.228,H-.09,.038,tinta,s*.132,0,.045,b);
       for(const y of [-.35,0,.35])cx(.254,.048,.045,escura,s*.132,y*H,.082,b);
     }
     cx(1.18,.075,.22,cal,0,H*.5+.14,.06,a);
   }
   for(const s of lados){
     const face=grupo(g,s*w/2,0,0,s*pi/2);
     for(let i=0;i<Math.min(pisos,3);i++)portadas(face,0,1.42+i*2.33,.03,1);
     if(rise>.85){
       disco(face,.21,escura,0,h+.37,.014);
       aro(face,.217,.045,cal,0,h+.37,.02,12);
       for(const y of [-.1,0,.1])cx(.33,.034,.04,tinta,0,h+.37+y,.04,face);
     }
   }
   if(!loja){
     if(w>=4){
       portadas(g,w*.24,1.42,frente,1.07);
       if(pisos>1){
         portadas(g,w*.24,3.75,frente,1.13);
         portadas(g,-w*.22,3.75,frente,1.23);
       }
     }
     const entrada=grupo(g,-w*.22,0,frente);
     cx(1.42,.083,.32,cal,0,2.2,.09,entrada);
     cx(1.27,.055,.24,tinta,0,2.13,.09,entrada);
     for(const s of lados)cx(.092,.23,.17,cal,s*.565,2.02,.08,entrada);
     aro(entrada,.073,.018,latão,-.21,1.36,.117,10);
     if(pisos>1){
       // Mísulas sob a varanda e losangos no gradeamento.
       for(const s of lados)cx(.13,.33,.15,pedra,s*.52,2.93,.26,entrada).rotation.x=.74;
       for(const x of [-.45,0,.45])aro(entrada,.19,.018,ferro,x,3.37,.494,4);
     }
   }else if(pisos>1){
     const placa=grupo(g,0,3.5,frente+.146);
     for(const s of lados){
       cx(2.56,.058,.12,latão,0,s*.542,-.045,placa);
       cx(.058,1.08,.12,latão,s*1.25,0,-.045,placa);
       for(const v of lados)disco(placa,.043,latão,s*1.04,v*.35,.012);
       cx(.055,.055,.92,ferro,s*w*.42,-1.29,.29,placa);
     }
     if(simb!=='cura')for(const s of lados)for(const y of [-.08,.08])
       cx(.38,.032,.044,cal,s*.68,y,.013,placa);
   }
 }
 // Painel de Vianela: a estrela da lenda desce sobre três colinas.
 function painel(){
   return tex(768,384,c=>{
     const papel='#fff9e6',azul='#19458b',tinta='#112f70',claro='#719bce';
     c.fillStyle=papel;c.fillRect(0,0,768,384);
     c.fillStyle=azul;c.fillRect(15,15,738,354);
     function estrela(x,y,r,cor,n=4){
       c.beginPath();
       for(let i=0;i<2*n;i++){
         const a=i*Math.PI/n,k=i%2?r*.41:r;
         c.lineTo(x+k*Math.sin(a),y-k*Math.cos(a));
       }
       c.closePath();c.fillStyle=cor;c.fill();
     }
     function curva(y,h,cor,fase){
       c.beginPath();c.moveTo(16,368);
       for(let x=16;x<=752;x+=4)c.lineTo(x,y+h*Math.cos((x-16)*Math.PI*6/736+fase));
       c.lineTo(752,368);c.fillStyle=cor;c.fill();
     }
     for(const s of lados){
       c.save();c.translate(384,0);c.scale(s,1);
       for(let i=0;i<3;i++){
         c.strokeStyle=i===1?papel:claro;c.lineWidth=7;
         c.beginPath();c.moveTo(80,177+i*19);
         c.bezierCurveTo(180,100+i*30,238,246+i*17,357,96+i*21);c.stroke();
       }
       for(const [x,y,r] of [[121,79,16],[205,118,20],[294,65,21],[280,266,11],[61,247,11]])
         estrela(x,y,r,papel);
       c.restore();
     }
     estrela(384,147,114,papel,5);estrela(384,147,89,claro,5);estrela(384,147,67,papel,5);
     curva(282,27,claro,0);curva(305,27,papel,1);curva(321,24,tinta,1);
     for(const x of [138,384,630])estrela(x,267,27,papel);
     c.strokeStyle=tinta;c.lineWidth=8;c.strokeRect(4,4,760,376);
     c.strokeStyle='rgba(110,122,139,.56)';c.lineWidth=2;c.beginPath();
     for(let i=0;i<768;i+=64){c.moveTo(i,0);c.lineTo(i,384);c.moveTo(0,i);c.lineTo(768,i)}
     c.stroke();
   });
 }
 function igreja(g){
   if(!ativo)return;
   const ouro=cor('#efb54b'),cal=cor('#fff1d5'),azul=cor('#183969'),pedra=gran();
   const bronze=cor('#c48738'),noite=cor('#142444');
   const mural=mesh(new T.PlaneGeometry(3.66,1.83),std({map:painel(),roughness:.36}),0,4.22,.496,g);
   mural.castShadow=false;
   for(const s of lados){
     cx(3.77,.066,.094,cal,0,4.22+s*.95,.516,g);
     cx(.066,1.91,.094,cal,s*1.865,4.22,.516,g);
   }
   // Rosácea em oito pétalas e cantaria do portal.
   const ros=grupo(g,0,5.95,.64);
   disco(ros,.51,azul,0,0,0);
   for(let i=0;i<8;i++){
     const a=i*pi/4;
     const r=aro(ros,.131,.021,cal,Math.sin(a)*.292,Math.cos(a)*.292,.028,12);
     r.scale.y=1.48;r.rotation.z=-a;
   }
   disco(ros,.12,ouro,0,0,.056);aro(ros,.508,.033,ouro,0,0,.021);
   for(const s of lados){
     cx(.2,2.5,.24,pedra,s*.924,1.25,.586,g);
     cx(.32,.17,.35,cal,s*.924,2.42,.61,g);
     cx(.3,.34,.34,pedra,s*.924,.17,.61,g);
     cx(1.35,.13,.34,cal,s*.58,2.88,.62,g).rotation.z=-s*.4;
   }
   cx(2.48,.14,.38,pedra,0,2.62,.61,g);
   disco(g,.135,azul,0,2.85,.669);aro(g,.14,.027,ouro,0,2.85,.69);
   // Mostradores e sinos nas duas torres.
   for(const s of lados){
     const torre=grupo(g,s*3.6,0,-.5);
     for(const y of [.29,3.2,5.34,6.99])cx(1.91,.127,1.91,pedra,0,y,0,torre);
     const relogio=grupo(torre,0,6.16,.94);
     disco(relogio,.577,cal,0,0,0);
     aro(relogio,.584,.068,azul,0,0,.015);aro(relogio,.514,.019,ouro,0,0,.04);
     for(let i=0;i<12;i++){
       const a=i*pi/6;
       cx(.033,i%3?.07:.125,.029,azul,Math.sin(a)*.419,Math.cos(a)*.419,.027,relogio).rotation.z=-a;
     }
     for(const [a,l] of [[-pi/3,.25],[pi/3,.37]])
       cx(.048,l,.044,noite,Math.sin(a)*l/2,Math.cos(a)*l/2,.055,relogio).rotation.z=-a;
     disco(relogio,.06,ouro,0,0,.087);
     for(let j=0;j<4;j++){
       const face=grupo(torre,0,0,0,j*pi/2);
       const b=grupo(face,0,8,.805);
       mesh(new T.TorusGeometry(.343,.052,5,14,pi),pedra,0,.18,0,b);
       for(const v of lados)cx(.108,.71,.13,pedra,v*.344,-.166,0,b);
       mesh(new T.CylinderGeometry(.13,.235,.35,12),bronze,0,-.016,.031,b);
       mesh(new T.CylinderGeometry(.25,.265,.06,12),ouro,0,-.2,.031,b);
       mesh(new T.SphereGeometry(.068,8,6),ouro,0,-.28,.055,b);
       cx(.055,.25,.055,bronze,0,.26,.04,b);
     }
     mesh(new T.SphereGeometry(.113,10,6),ouro,0,10.52,0,torre);
     for(const v of lados)cx(.18,1.74,.19,cal,v*.62,1.64,.94,torre);
     cx(.96,1.8,.07,azul,0,1.64,.94,torre);
     const t=azT();t.repeat.set(1,2);
     mesh(new T.PlaneGeometry(.86,1.7),std({map:t}),0,1.64,.982,torre);
   }
 }
 function banca(g,c1,c2){
   if(!ativo)return;
   const esc=cor('#7c422a'),madeira=cor('#bc7841');
   for(let i=0;i<7;i++){
     const x=-1.11+i*.37;
     const pontos=[[-.185,.03],[.185,.03]];
     for(let j=0;j<=8;j++)pontos.push([.185*Math.cos(j*pi/8),-.06-.125*Math.sin(j*pi/8)]);
     chapa(g,pontos,.032,cor(i%2?c2:c1),x,2.055,.813);
     cx(.312,.58,.051,i%2?madeira:esc,x*.87,.45,.602,g);
   }
   for(const y of [.15,.74])cx(2.35,.08,.09,madeira,0,y,.628,g);
   for(const s of lados){
     cx(.074,.69,.08,esc,s*.866,1.865,.6,g).rotation.z=s*.74;
     cx(2.65,.075,.075,esc,0,2.15-s*.116,s*.73,g);
   }
 }
 function poste(g,f){
   if(!ativo)return;
   const dourado=cor('#daa54a');
   for(const [y,r,h] of [[.42,.13,.065],[.57,.081,.05],[2.78,.082,.05],[2.86,.132,.066],[3.23,.183,.043]])
     mesh(new T.CylinderGeometry(r,r,h,8),y===2.86?f:dourado,0,y,0,g);
   for(let i=0;i<6;i++){
     const a=grupo(g,0,0,0,i*pi/3);
     cx(.018,.38,.018,f,0,3.05,.14,a).rotation.x=.19;
   }
 }
 return {ativo,casa,igreja,banca,poste};
})();
