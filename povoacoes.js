/* Motivos da região. O grupo de cada casa já inclui a sua orientação.
   As peças ficam nas fachadas, nos telhados ou sobre estruturas existentes. */
const Povoacoes=(()=>{
 const pi=Math.PI,lados=[-1,1];
 const temas={
   trasmonte:['serra','#8d3926'],monte:['neve','#476982'],mondela:['livro','#8c2c3c'],
   ondaria:['mar','#2352a3'],obela:['flores','#b52d79'],tagira:['telhados','#bd4539'],
   almenda:['cal','#e2a330'],algaria:['renda','#2d9698'],nineisles:['basalto','#292e43'],
   verdana:['flores','#ed713a'],monsara:['cal','#3460a5'],cova:['livro','#624695'],
   faiola:['basalto','#30333b'],vimara:['castelo','#912736'],aveira:['mar','#148590'],
   alcoba:['livro','#315a93'],estela:['mar','#36816b'],pinhela:['vinha','#67427e'],
   piodela:['serra','#225cc2'],mertela:['cal','#3257a2'],luzia:['renda','#2a6ca3']
 };
 function grupo(g,x,y,z,ang=0){
   const b=new T.Group();b.position.set(x,y,z);b.rotation.y=ang;g.add(b);return b;
 }
 function bola(g,x,y,z,r,m){
   return mesh(new T.IcosahedronGeometry(r,0),m,x,y,z,g);
 }
 function aro(g,x,y,z,r,t,m){
   return mesh(new T.TorusGeometry(r,t,5,20),m,x,y,z,g);
 }
 function fachada(id,g,{w,d,pisos,rise,leve,loja,por}){
   if(!temas[id]||leve||loja||w<3)return;
   const [tipo,c]=temas[id],tinta=cor(c),cal=cor('#fff4d8'),ouro=cor('#efb748'),ferro=cor('#293449');
   const h=pisos*2.45+.25,beiral=h-.84*rise/d;
   const p=grupo(g,0,0,d/2+.065);
   const madeira=cor('#79432b');
   const porta=-w*.22;
   // Os pisos superiores das casas altas também têm vãos para a rua.
   if(pisos>2){
     const vidro=cor('#30506a');
     for(let i=2;i<pisos;i++)for(const s of lados){
       const b=grupo(p,s*.225*w,1.35+i*2.45,0);
       cx(.96,1.47,.102,cal,0,0,0,b);
       cx(.82,1.34,.04,vidro,0,0,.065,b);
       cx(.041,1.36,.029,cal,0,0,.093,b);
       cx(.84,.05,.029,cal,0,.164,.093,b);
       cx(1.13,.098,.252,cal,0,-.776,.046,b);
     }
   }
   if(tipo==='serra'||tipo==='neve'){
     // Cachorros de madeira e tesoura na empena. Na serra a neve acumula-se no beiral.
     for(const s of lados){
       const a=grupo(g,s*(w/2+.047),0,0,s*pi/2);
       for(const y of [.48,2.51])cx(d+.16,.135,.14,madeira,0,y,0,a);
       for(const k of lados){
         const v=cx(Math.hypot(d/2,rise),.126,.12,madeira,k*d/4,h+rise/2,0,a);
         v.rotation.z=-k*Math.atan2(rise,d/2);
         cx(.14,h-.13,.14,madeira,k*(d/2-.078),h/2,0,a);
       }
       cx(.113,rise*.55,.11,madeira,0,h+rise*.71,0,a);
     }
     for(let i=0;i<9;i++){
       const x=(i-4)*w/8;
       cx(.13,.135,.44,madeira,x,beiral-.183,.153,p);
       if(tipo==='neve'){
         const n=.21+.31*Math.abs(Math.sin(i*17+g.position.x));
         mesh(new T.ConeGeometry(.061,n,6),cor('#caedff'),x,beiral-n*.5,.402,p).rotation.x=pi;
       }
     }
     if(tipo==='neve')cx(w+.75,.147,.207,cor('#f3fcff'),0,beiral+.036,.343,p);
     else{
       const a=grupo(p,porta,2.27,.25);
       cx(1.69,.105,.56,tinta,0,.033,0,a).rotation.x=.23;
       for(const s of lados)cx(.095,.41,.098,madeira,s*.699,-.15,-.04,a).rotation.x=.73;
     }
   }
   if(tipo==='mar'){
     // Lambrequim de recorte ondulado e boia entre a porta e a janela.
     const y=beiral-.216;
     for(let i=0;i<12;i++){
       const x=(i-5.5)*w/12;
       cx(w/12,.146,.11,i%2?cal:tinta,x,y,.245,p);
       mesh(new T.CircleGeometry(w/24,10,pi,pi),i%2?cal:tinta,x,y-.067,.303,p);
     }
     const a=grupo(p,0,1.36,.13);
     aro(a,0,0,0,.207,.057,cal);
     for(let i=0;i<4;i++){
       const t=i*pi/2;
       cx(.092,.123,.123,cor('#d84432'),.207*Math.sin(t),.207*Math.cos(t),0,a).rotation.z=-t;
     }
     for(const s of lados)cx(.09,.43,.09,tinta,s*(w/2-.096),.269,.018,p);
   }
   if(tipo==='renda'||tipo==='cal'||tipo==='basalto'){
     const pedra=tipo==='basalto'?tinta:cal;
     for(const s of lados){
       const a=grupo(g,s*(w/2+.06),0,0,s*pi/2);
       cx(d+.08,.45,.06,tinta,0,.256,0,a);
       for(const k of lados)cx(.17,h-.13,.066,pedra,k*(d/2-.05),h/2,0,a);
       cx(.16,beiral-.13,.085,tipo==='cal'?cal:tinta,s*(w/2-.067),beiral/2,0,p);
     }
     for(const [x,l] of [[(porta-.71-w/2)/2,w/2+porta-.71],[(porta+.71+w/2)/2,w/2-porta-.71]])
       if(l>0)cx(l,.44,.066,tinta,x,.26,.033,p);
     if(tipo==='renda'){
       const a=grupo(g,w*.3,h+rise*.75+.875,-d*.2);
       for(const y of [0,.45,.82])cx(.53,.07,.53,cal,0,y,0,a);
       for(let j=0;j<4;j++){
         const b=grupo(a,0,0,0,j*pi/2);
         for(let i=-1;i<=1;i++)cx(.048,.81,.068,cal,i*.187,.41,.19,b);
         for(const i of [-1,1])cx(.041,.407,.053,cal,0,.619,.197,b).rotation.z=i*.94;
       }
       mesh(new T.ConeGeometry(.35,.38,8),cal,0,1.035,0,a);bola(a,0,1.267,0,.063,tinta);
     }else if(tipo==='cal'){
       cx(1.52,.092,.211,tinta,porta,2.281,.104,p);
       for(const s of lados)cx(.105,2.13,.14,tinta,porta+s*.657,1.113,.073,p);
       if(id==='mertela'){
         const n=grupo(g,1,4.435,0);
         for(let i=0;i<13;i++){
           const a=grupo(n,0,0,0,i*2.4);
           cx(.76,.044,.054,madeira,0,i*.012,.457,a).rotation.z=.145*Math.sin(i);
         }
         for(const s of lados)bola(n,s*.125,.091,.13,.115,cal).scale.y=1.28;
       }
     }
   }
   if(tipo==='flores'||tipo==='vinha'){
     const verde=cor('#327246'),fruto=cor(tipo==='vinha'?'#533675':'#ffb1ad');
     for(const s of lados){
       for(let i=0;i<23;i++){
         const u=i/22,dy=Math.max(0,.63-u),x=s*(w/2-.135-.5*w*Math.max(0,u-.63));
         const y=beiral-.33-dy*5.4+.12*Math.sin(30*u);
         if(y<.08)continue;
         bola(p,x,y,.167,.195+.051*Math.cos(i),verde);
         for(let j=0;j<3;j++)bola(p,x+.106*Math.sin(i+j*3),y-j*.079,.29,.089,j===0?fruto:tinta);
       }
     }
   }
   if(tipo==='livro'||tipo==='castelo'){
     for(const s of lados){
       const a=grupo(p,s*(w/2-.31),beiral-.67,.135);
       cx(.53,.062,.1,ouro,0,.55,0,a);
       cx(.41,.9,.042,tinta,0,.072,0,a);
       cx(.29,.29,.04,tinta,0,-.38,0,a).rotation.z=pi/4;
       cx(.222,.222,.036,ouro,0,.142,.043,a).rotation.z=pi/4;
       if(tipo==='castelo')cx(.092,.372,.042,cal,0,.143,.071,a);
       else aro(a,0,.142,.066,.132,.022,cal);
     }
   }
   if(tipo==='telhados'||id==='aveira'){
     // Um estendal preso à fachada, a uma altura segura sobre a rua.
     const y=pisos>1?2.846:2.16;
     const a=grupo(p,0,y,.581);
     cx(w-.4,.025,.025,ferro,0,0,0,a);
     for(const s of lados)cx(.045,.044,.616,ferro,s*(w/2-.21),0,-.282,a);
     for(let i=-2;i<=2;i++){
       const x=i*.548;
       const pano=cx(.463,.34+.06*(i%2),.027,[tinta,cal,ouro,cal,cor('#337fb1')][i+2],x,-.154,0,a);pano.rotation.z=.034*i;pano.userData.pano=true;
       for(const s of lados)cx(.031,.102,.049,madeira,x+s*.16,.008,.02,a);
     }
   }
 }
 function farol(g,x,z,y,r){
   const ferro=cor('#253548'),latão=cor('#d0a153'),jan=cor('#153047');
   const a=grupo(g,x,y,z);
   for(const h of [.11,.59])aro(a,0,h,0,r,.032,ferro).rotation.x=pi/2;
   for(let j=0;j<16;j++){
     const b=grupo(a,0,0,0,j*pi/8);
     cx(.042,.65,.042,ferro,0,.307,r,b);
     if(j%2===0)cx(.071,1.28,.071,ferro,0,.683,r*.61,b);
   }
   for(const h of [-.17,1.27])aro(a,0,h,0,r*.8,.057,latão).rotation.x=pi/2;
   if(r>1)for(let j=0;j<4;j++){
     const b=grupo(a,0,0,0,j*pi/2);
     for(const h of [-1.4,-3.95]){
       const Z=1.118-h*.057;
       cx(.42,.729,.075,jan,0,h,Z,b);
       cx(.059,.729,.056,latão,0,h,Z+.059,b);
       cx(.436,.054,.06,latão,0,h,Z+.061,b);
     }
   }
 }
 function decorar(m){
   if(!Patrimonio.ativo)return;
   const g=m.g,id=m.id;
   const terra=Vias.ativo?id.replace(/_b$/,''):id;
   if(temas[terra])for(const a of g.children)if(a.userData.fachada)fachada(terra,a,a.userData.fachada);
   if(id==='ondaria'){
     farol(g,-18.4,-11.4,11.27,1.337);
     // A arriba acompanha o perímetro do bloco de colisão original.
     const R=rngT('ondaria-cabo'),tijolo=cor('#c53325');
     for(const [x,z,ang] of [[-18.7,-8.56,0],[-15.72,-11.16,pi/2],[-21.74,-11.16,-pi/2]]){
       const a=grupo(g,x,0,z,ang);
       for(let j=-3;j<=3;j++){
         for(let k=0;k<3;k++){
           const p=mesh(new T.IcosahedronGeometry(1,1),cor(['#a77347','#cb9258','#e4b46e'][k]),j*.974,k*1.41+.58,R()*.34,a);
           p.scale.set(.74+R()*.38,1.14+R()*.36,.57+R()*.37);p.rotation.z=(R()-.5)*.49;
         }
         const b=bola(a,j*.98,4.244,-.06,.56+R()*.21,cor(j%2?'#829438':'#77883f'));
         b.scale.set(1.4,.455,1.18);
       }
     }
     for(const y of [6.01,8.48]){
       const r=1.5-(y-4.1)*.4/7;
       mesh(new T.CylinderGeometry(r+.007,r+.075,1.04,24),tijolo,-18.4,y,-11.4,g);
     }
   }
   if(id==='faiola')farol(g,15.4,-7.6,6.32,1.16);
   if(id==='tagira'){
     const a=grupo(g,-15,0,6),ferro=cor('#263849'),bordo=cor('#962f24'),cal=cor('#fff4d5');
     for(const s of lados){
       const f=grupo(a,s*2.32,0,0,s*pi/2);
       for(const v of lados){
         cx(.635,.685,.055,ferro,v*.365,1.96,0,f);
         cx(.528,.562,.041,cor('#94c5d5'),v*.365,1.96,.044,f);
       }
       cx(1.79,.142,.133,bordo,0,1.399,0,f);
       cx(1.86,.13,.2,ferro,0,.474,0,f);
       aro(f,0,.885,.076,.186,.044,ferro);
       mesh(new T.CircleGeometry(.17,16),cal,0,.885,.082,f);
       const lado=grupo(a,0,0,s*.903,s<0?pi:0);
       for(const v of lados){
         for(let i=0;i<5;i++)cx(.08,.51,.041,cal,v*(.66+i*.258),.957,.014,lado);
         cx(.75,.078,.062,bordo,v*1.26,.623,.014,lado);
       }
       aro(lado,0,.974,.042,.252,.035,cal);
       mesh(new T.CircleGeometry(.227,20),bordo,0,.974,.037,lado);
       for(const rot of [0,pi/4])cx(.199,.199,.037,cal,0,.974,.071,lado).rotation.z=rot;
       cx(4.59,.094,.072,bordo,0,1.38,s*.868,a);
       for(const v of lados)mesh(new T.CylinderGeometry(.293,.293,.156,12),ferro,v*1.52,.297,s*.726,a).rotation.x=pi/2;
     }
     cx(3.43,.169,1.42,cal,0,2.651,0,a);
     for(const s of lados)for(const v of lados)
       cx(.045,.681,.06,ferro,s*.394,3.255+v*.268,0,a).rotation.z=s*v*.903;
     cx(1.49,.065,.09,ferro,0,3.803,0,a);
   }
   if(id==='mondela'){
     const a=grupo(g,0,0,-11.819),pedra=gran(),ouro=cor('#d2a041');
     for(const s of lados){
       for(const x of [1.73,3.12]){
         const u=s*x;
         mesh(new T.CylinderGeometry(.164,.216,5.48,10),pedra,u,3.012,.133,a);
         cx(.654,.27,.68,pedra,u,.134,.137,a);
         for(const y of [.41,5.69])cx(.584,.332,.56,pedra,u,y,.137,a);
       }
       cx(3.875,.254,.534,pedra,s*1.77,6.877,.1,a).rotation.z=-s*.337;
       cx(2.83,.21,2.99,pedra,s*4.9,8.265,-1.37,a);
       for(const y of [1.46,4.638,7.77])cx(2.786,.14,.192,pedra,s*4.9,y,.073,a);
       for(let i=0;i<4;i++)cx(.79,.032,.04,cor('#9e6637'),s*.554,4.62+i*.163,.153,a).rotation.z=s*.21;
     }
     cx(7.46,.288,.568,pedra,0,6.136,.09,a);
     const frontao=new T.Shape([new T.Vector2(-3.59,6.18),new T.Vector2(0,7.47),new T.Vector2(3.59,6.18)]);
     mesh(new T.ExtrudeGeometry(frontao,{depth:.26,bevelEnabled:false}),cor('#31496c'),0,0,-.087,a);
     aro(a,0,6.707,.224,.3,.059,ouro);
     for(const ang of [0,pi/4])cx(.246,.246,.04,ouro,0,6.707,.22,a).rotation.z=ang;
   }
   if(id==='obela'||id==='monsara'||id==='vimara'){
     const x=id==='obela'?4.6:id==='monsara'?4.4:4.6;
     for(const s of lados){
       const a=grupo(g,id==='vimara'?14.2+x*s:x*s,0,id==='obela'?-13.65:id==='monsara'?15.33:-8.39);
       const vinho=cor(s<0?'#ab2c3a':'#164b57'),ouro=cor('#efbe53');
       cx(1.28,.099,.149,ouro,0,5.425,0,a);
       cx(.954,2.36,.071,vinho,0,4.217,0,a);
       cx(.673,.673,.066,vinho,0,3.036,0,a).rotation.z=pi/4;
       for(const t of [0,pi/4])cx(.496,.496,.057,ouro,0,4.427,.059,a).rotation.z=t;
       aro(a,0,4.427,.099,.178,.047,vinho);
     }
   }
 }
 function muros(g){
   // Cantaria de Piodela. Os degraus deixam livres as portas e a posição do ardósieiro.
   const cores=['#554d47','#635e5c','#84786f','#736865'].map(c=>cor(c));
   for(const [x,z,n] of [[-8.43,-2.73,4],[-4.36,-2.87,4],[-7.6,4.01,8],[7.2,4.01,8]]){
     for(let i=0;i<n;i++)for(let j=0;j<4;j++){
       const a=x+(i-(n-1)/2)*.516+(j%2)*.116;
       cx(.503,.106,.363,cores[(i*3+j)%4],a,.059+j*.108,z,g);
     }
     cx(.516*n+.088,.065,.431,cores[2],x+.058,.46,z,g);
   }
 }
 // Folhas contínuas, nervura central e recortes na margem.
 function palmeira(){
   const b=copa([[.11,3.89,0,.24]],'#617c37','#49743c',0,.1);
   for(let i=0;i<7;i++)cil(b,.13-.006*i,.16-.006*i,.6,.3+i*.55,i%2?'#a08058':'#8f6f4a',Math.sin(i*.25)*.12);
   for(let i=0;i<14;i++){
     const a=i*2.4,r=1.81+.23*Math.cos(i*7),h=i<8?1.06:1.55,queda=i<8?1.84:1.39;
     const pt=(t,s)=>{
       const w=.34*Math.sin(t*pi)**.69;
       const u=s*w,v=t*r+Math.abs(s)*w*.66;
       return [.11+u*Math.cos(a)+v*Math.sin(a),3.93+2*h*t-1.6*queda*t*t-.47*Math.abs(u),v*Math.cos(a)-u*Math.sin(a)];
     };
     for(const s of lados){
       const pos=[];
       for(let j=0;j<10;j++){
         const t=j/10,u=(j+1)/10;
         const A=pt(t,0),B=pt(u,0),C=pt(t,s),D=pt(u,s),E=pt((j+.78)/10,s*(j%3===0?.97:.56));
         pos.push(...A,...C,...E,...A,...E,...B,...B,...E,...D);
       }
       const g=new T.BufferGeometry();
       g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
       b.t0(g,s>0?(i<8?'#509b42':'#8abf43'):(i<8?'#3e803c':'#6aa739'));
     }
   }
   for(let i=0;i<5;i++){
     const g=new T.IcosahedronGeometry(.143,1);
     g.translate(.1+Math.sin(i*1.25)*.2,3.73,Math.cos(i*1.25)*.2);b.t0(g,'#ae7135');
   }
   return geo3(b);
 }
 return {decorar,muros,palmeira};
})();
