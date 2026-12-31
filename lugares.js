/* Identidade local. Peças estáticas sem colisão incorporadas por cozer. */
const Lugares=(()=>{
 const ativo=Arquitetura.ativo&&!new URLSearchParams(location.search).has('semLugares');
 const lados=[-1,1], tau=2*Math.PI;
 function grupo(g,x,y,z,ang=0){
   const b=new T.Group();b.position.set(x,y,z);b.rotation.y=ang;g.add(b);return b;
 }
 function bola(g,x,y,z,r,m){
   return mesh(new T.IcosahedronGeometry(r,0),m,x,y,z,g);
 }
 function cilindro(g,x,y,z,r,h,m,n=16){
   return mesh(new T.CylinderGeometry(r,r,h,n),m,x,y,z,g);
 }
 function friso(g,x,y,z,r,m){
   mesh(new T.TorusGeometry(r,.024,4,20),m,x,y,z,g).rotation.x=Math.PI/2;
 }
 // Canteiros de granito, com hortênsias de pequenas inflorescências.
 function vianela(g){
   const pedra=gran(), branco=cor('#fff3cf'), anil=cor('#214a91');
   const cores=['#6063c0','#8c9aff','#c8d6ff','#b783e6','#efa8da'].map(k=>cor(k));
   for(const s of lados){
     for(const [x,z,n] of [[3.52,-2.16,4],[5.52,-8.72,5],[2.98,-14.95,6],[2.94,8.35,3]]){
       const b=grupo(g,s*x,0,z);
       cx(n*.41,.24,.63,pedra,0,.12,0,b);
       cx(n*.41+.08,.075,.71,branco,0,.25,0,b);
       for(let i=0;i<n;i++){
         const a=(i-(n-1)/2)*.41,h=.54+.085*Math.cos(3*i+x);
         bola(b,a,.39,0,.346,cor(i%2?'#285f46':'#408646'));
         for(let j=0;j<12;j++){
           const t=j*2.4,r=Math.sqrt(j/12)*.215;
           bola(b,a+Math.cos(t)*r,h+.15-j*.013,Math.sin(t)*r,.101,cores[(i%3===0?3:0)+j%2]);
         }
       }
     }
   }
   // Revestimento octogonal do chafariz e estrela de latão em cada face.
   for(let i=0;i<8;i++){
     const a=grupo(g,0,0,-6.4,(i+.5)*tau/8);
     cx(1.088,.325,.043,anil,0,.411,1.371,a);
     for(const s of lados)cx(1.09,.035,.04,branco,0,.41+s*.138,1.402,a);
     for(let j=-2;j<=2;j++)cx(.121,.121,.038,j?branco:cor('#ffc14a'),j*.212,.41,1.406,a).rotation.z=.785;
   }
   cilindro(g,0,.661,-6.4,1.545,.075,pedra,8);
   cilindro(g,0,.704,-6.4,1.337,.018,cor('#69cef0',{roughness:.16}),8);
 }
 function barcela(g){
   const telha=cor('#bd492c'),mel=cor('#ffb325'),cal=cor('#fff1cc'),jade=cor('#08756a'),preto=cor('#252536');
   // Rosácea de barro vidrado embutida na praça do Galo.
   const t=tex(768,768,c=>{
     c.translate(384,384);
     function circulo(x,y,r,k){
       c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
     }
     ['#942e27','#ef9734','#fff0cb','#147675','#ffebbb','#b73226'].forEach((k,i)=>circulo(0,0,[384,372,355,345,244,227][i],k));
     for(let i=0;i<24;i++){
       c.rotate(tau/24);
       circulo(0,330,6,'#ffe7a4');
       c.fillStyle=i%2?'#ffbf2f':'#fc4938';
       c.beginPath();c.moveTo(0,255);c.bezierCurveTo(-75,312,-15,340,0,302);
       c.bezierCurveTo(15,340,75,312,0,255);c.fill();
     }
   });
   mesh(new T.CircleGeometry(2.97,64),std({map:t}),0,.043,-1.4,g).rotation.x=-Math.PI/2;
   for(const y of [.12,.65,.79])cilindro(g,0,y,-1.4,1.52-y*.23,.073,y===.65?jade:mel,8);
   for(const s of lados){
     // Asas pintadas e olho da escultura de cerâmica.
     const asa=grupo(g,s*.604,2.44,-1.4,s*Math.PI/2);
     const olho=grupo(g,s*.334,4.094,-.572,s*Math.PI/2);
     mesh(new T.CircleGeometry(.048,12),preto,0,0,.027,olho);
     mesh(new T.CircleGeometry(.015,8),cal,.012,.014,.029,olho);
     for(const [r,m,z] of [[.58,jade,.02],[.497,cal,.037],[.453,telha,.054]]){
       mesh(new T.CircleGeometry(r,28),m,0,0,z,asa);
     }
     for(let j=0;j<8;j++){
       const q=j*tau/8;
       const flor=mesh(new T.CircleGeometry(.077,10),cal,.29*Math.sin(q),.29*Math.cos(q),.065,asa);
       flor.scale.y=1.69;flor.rotation.z=-q;
     }
     mesh(new T.CircleGeometry(.125,16),mel,0,0,.078,asa);
     const x=s*6.6;
     for(const z of [-3.6,5.6]){
       for(let i=-2;i<=2;i++){
         const p=grupo(g,x+i*.42,.45,z+.663);
         mesh(new T.CircleGeometry(.142,14),i%2?jade:telha,0,0,0,p);
         mesh(new T.TorusGeometry(.142,.017,4,14),cal,0,0,.008,p);
         for(let j=0;j<6;j++)bola(p,.07*Math.cos(j*tau/6),.07*Math.sin(j*tau/6),.018,.034,mel);
         bola(p,0,0,.03,.046,cal);
       }
     }
     // Estandartes recortados de cada lado do mercado.
     const a=grupo(g,s<0?-9.6:3.6,0,s<0?-7.2:-7.4);
     cx(1.66,.08,.08,preto,-s*.71,3.04,0,a);
     const b=grupo(a,-s*.84,2.1,0);
     cx(1.08,1.8,.044,s>0?jade:telha,0,0,0,b);
     for(const y of [-.77,.77])cx(1.08,.054,.06,mel,0,y,0,b);
     for(let i=0;i<8;i++){
       const q=i*tau/8;
       const flor=bola(b,.283*Math.sin(q),.283*Math.cos(q),.056,.109,cal);
       flor.scale.y=1.58;flor.rotation.z=-q;
     }
     bola(b,0,0,.08,.168,mel);
   }
   for(const [x,z,r] of [[4.2,-9.4,1.5],[12.4,-9.2,1.8]]){
     const p=grupo(g,x,0,z);p.scale.setScalar(r);
     for(const y of [.085,.15])friso(p,0,y,0,.42,mel);
   }
 }
 function ribera(g){
   const ferro=cor('#22405a'),ouro=cor('#e4aa54'),cal=cor('#fff2d6'),vidro=cor('#244461');
   // Fileiras de janelas e sacadas nos andares altos, antes cegos.
   function sacada(x,z,pisos,w){
     for(let i=2;i<pisos;i++){
       const b=grupo(g,x,.24+i*2.45,z+1.81);
       for(const s of lados){
         const a=grupo(b,s*w*.222,0,0);
         cx(1.02,1.85,.13,cal,0,1.12,0,a);
         cx(.82,1.64,.06,vidro,0,1.12,.082,a);
         cx(.048,1.62,.061,cal,0,1.12,.12,a);
         for(const y of [.89,1.38])cx(.84,.056,.055,cal,0,y,.12,a);
         cx(1.23,.113,.28,gran(),0,2.05,.08,a);
       }
       cx(w-.27,.125,.64,gran(),0,.22,.28,b);
       for(const y of [.39,.99])cx(w-.29,.058,.056,ferro,0,y,.58,b);
       for(let j=-7;j<=7;j++)cx(.035,.76,.038,ferro,j*(w-.34)/14,.64,.58,b);
       for(const s of lados)cx(.045,.047,.55,ferro,s*(w-.34)/2,.99,.31,b);
     }
   }
   for(const x of [-22.6,-18.8,20.2,24])sacada(x,-10.6,3,3.5);
   for(let i=0;i<13;i++)sacada(-27+i*4.4,-19.5-(i%2)*1.2,4+i%3,4);
   // Ponte em treliça, com rosetas e remates de pedra.
   for(const s of lados){
     const p=grupo(g,s*3.6,0,12.2,Math.PI/2);
     mesh(new T.TorusGeometry(3.77,.082,6,36,Math.PI),ferro,0,0,0,p);
     for(let i=0;i<32;i++){
       const t=(i+.5)*Math.PI/32;
       const q=cx(.052,.541,.052,ferro,3.98*Math.cos(t),3.98*Math.sin(t),0,p);
       q.rotation.z=t-Math.PI/2+(i%2?.72:-.72);
     }
     for(const j of lados){
       cx(.88,.16,.88,gran(),4.2*j,2.63,0,p);
       bola(p,4.2*j,2.9,0,.261,ouro);
     }
     for(let i=-4;i<=4;i++)cx(.45,.45,.037,ferro,i*.85,.57,0,p).rotation.z=.785;
   }
 }
 // Xisto sobreposto com juntas irregulares e reflexos ocres.
 function xisto(){
   return tex(512,256,c=>{
     c.fillStyle='#534538';c.fillRect(0,0,512,256);
     const pal=['#927868','#746352','#837162','#a58669','#605955'];
     for(let i=0;i<10;i++){
       let x=-37*i%95;
       for(let j=0;x<512;j++){
         const w=46+(j*67+i*31)%89,y=i*25.6;
         c.fillStyle=pal[(i*3+j*7)%5];c.fillRect(x,y,w-3,23);
         c.fillStyle='#d3b392';c.fillRect(x,y,w-4,2);x+=w;
       }
     }
   });
 }
 function dourin(g){
   const cal=cor('#fff2d5'),ameixa=cor('#80345e'),telha=cor('#ad4629'),pinheiro=cor('#27553e');
   // Quinta no cimo do socalco, com duas alas e uma torre central.
   for(const s of lados){
     const terreno=grupo(g,13*s,5.02,-20.4);
     for(let i=-1;i<=1;i++){
       const b=grupo(terreno,i*3.8,0,i?0:.35),h=i?2.45:3.85;
       cx(3.79,h,2.6,cal,0,h/2,0,b);
       for(const lado of lados){
         cx(4.14,.18,1.85,telha,0,h+.31,lado*.77,b).rotation.x=lado*.42;
         cx(.56,.88,.082,ameixa,lado*1.12,1.38,1.32,b);
         cx(.72,.085,.16,cal,lado*1.12,.93,1.39,b);
       }
       cx(.83,1.83,.106,ameixa,0,.92,1.31,b);
       const cantaria=cor('#ddac68'),vidro=cor('#283e52');
       cx(3.78,.16,.13,cantaria,0,h-.14,1.32,b);
       for(const l of lados){
         cx(.13,h,.15,cantaria,l*1.79,h/2,1.32,b);
         cx(.37,.73,.053,vidro,l*1.12,1.38,1.39,b);
         cx(.043,.75,.045,cal,l*1.12,1.38,1.43,b);
         cx(.4,.046,.045,cal,l*1.12,1.42,1.43,b);
         cx(.088,1.9,.13,cantaria,l*.46,.95,1.37,b);
       }
       cx(1.13,.14,.31,cantaria,0,1.92,1.38,b);
       cx(.031,1.78,.05,vidro,0,.92,1.36,b);
       for(const y of [.5,1.28])cx(.64,.53,.071,cor('#632b46'),0,y,1.388,b);
       if(!i){
         mesh(new T.CircleGeometry(.416,18),vidro,0,2.92,1.32,b);
         mesh(new T.TorusGeometry(.426,.074,6,24),cantaria,0,2.92,1.37,b);
         for(const a of [0,Math.PI/2])cx(.062,.81,.053,cal,0,2.92,1.39,b).rotation.z=a;
       }
     }
     for(const x of [-7,-6.3,6.6,7.6,8.5]){
       const h=2.8+Math.abs(Math.sin(x*5))*2.2;
       cilindro(terreno,x,.48,0,.105,1.1,telha,6);
       mesh(new T.IcosahedronGeometry(.55,1),pinheiro,x,h*.53,0,terreno).scale.y=h*.86;
     }
   }
   // Parreira no acesso ao miradouro. Deixa livre a passagem entre postes.
   const viga=cor('#663d29'),uva=cor('#643668');
   for(const z of [-9.4,-12.1]){
     for(const s of lados)cx(.15,3.5,.15,viga,s*(z===-9.4?1.9:3.14),1.74,z,g);
     cx(z===-9.4?4.54:6.64,.18,.23,viga,0,3.52,z,g);
   }
   for(let i=-4;i<=4;i++){
     cx(.11,.14,3.24,viga,i*.48,3.68,-10.75,g);
     for(let j=0;j<6;j++){
       const p=bola(g,i*.48+.1*Math.sin(j),3.78+.07*Math.cos(i*j),-9.36-j*.54,.423,cor(['#688330','#aebe42','#497439'][(j+i+6)%3]));
       p.scale.y=.61;
     }
     if(i%2)for(let k=0;k<8;k++)bola(g,i*.46+.102*Math.cos(k*2.4),3.5-k*.064,-9.28+.09*Math.sin(k*2.4),.117-k*.005,uva);
   }
 }
 const locais={vianela,barcela,ribera,dourin};
 return {decorar(m){if(ativo)locais[m.id]?.(m.g)},muro(m){
   const laje=tx('lj',lajeT);
   return ativo&&m.id==='dourin'?(m._xisto??=xisto()):laje;
 }};
})();
