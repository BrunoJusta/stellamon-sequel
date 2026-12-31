/* Sinalética e prolongamentos cénicos. Nenhuma peça altera a zona transitável. */
const Vias=(()=>{
 const ativo=Patrimonio.ativo&&!new URLSearchParams(location.search).has('semVias');
 const azul='#174474',ouro='#f8b745',cal='#fff6d8';
 function grupo(p,x,y,z){
   const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;
 }
 function legenda(m,t){
   const dir=/^(North|South|East|West)(?: gate)?:\s*(.*)/i.exec(t);
   const seta=dir?{north:'↑',south:'↓',east:'→',west:'←'}[dir[1].toLowerCase()]:'✦';
   const nome=(dir?dir[2]:String(t)).split(/[.,!?;:\n]| and | to /)[0].trim();
   const titulo=nome.length>23||!nome?m.nome:nome;
   return tex(512,192,(c,w,h)=>{
     c.fillStyle=azul;c.fillRect(0,0,w,h);
     c.strokeStyle=cal;c.lineWidth=5;c.strokeRect(9,9,w-18,h-18);
     for(const x of [25,487])for(const y of [25,167]){
       c.fillStyle=ouro;c.beginPath();c.arc(x,y,6,0,7);c.fill();
     }
     c.textAlign='center';c.textBaseline='middle';
     c.fillStyle=ouro;c.font='bold 83px sans-serif';c.fillText(seta,67,95);
     c.fillStyle=cal;
     const a=titulo.split(' ');
     let k=1;
     while(k<a.length-1&&a.slice(0,k+1).join(' ').length<=titulo.length*.6)k++;
     if(titulo.length>11&&a.length>1){
       c.font='bold 68px sans-serif';
       c.fillText(a.slice(0,k).join(' '),295,63,350);
       c.fillText(a.slice(k).join(' '),295,131,350);
     }else{
       c.font='bold 85px sans-serif';c.fillText(titulo,295,99,354);
     }
   });
 }
 function placa(m,x,z,t){
   const g=grupo(m.g,x,0,z),p=grupo(g,0,1.22,0),madeira=cor('#704128');
   g.scale.set(.65,.71,.65);
   cx(.39,.21,.39,cor('#958979'),0,.105,0,g);
   cx(.29,.16,.29,cor('#ded3b8'),0,.28,0,g);
   cx(.155,1.04,.16,madeira,0,.68,-.06,g);
   for(const y of [.44,.8])cx(.19,.064,.19,cor(ouro),0,y,0,g);
   p.rotation.x=-.36;
   cx(1.76,.73,.15,madeira,0,0,0,p);
   cx(1.7,.67,.06,cor(ouro),0,0,.084,p);
   mesh(new T.PlaneGeometry(1.63,.61),std({map:legenda(m,t),roughness:.72}),0,0,.117,p);
   cx(1.86,.068,.28,cor('#ad4728'),0,.391,0,p);
   cx(1.74,.043,.245,cor('#f18c48'),0,.445,0,p);
   cx(.17,.17,.19,cor(ouro),0,.45,0,p).rotation.z=Math.PI/4;
 }
 // Micro-relevo pintado uma vez por tela, sem consumir o gerador do mapa.
 const feitas=new WeakSet();
 function textura(t,n){
   if(!t?.image?.getContext||feitas.has(t.image))return;
   const c=t.image.getContext('2d'),w=t.image.width,R=sem(3421);
   c.save();
   for(let i=0;i<n;i++){
     const x=R()*w,y=R()*w,s=.45+R()*1.75;
     c.fillStyle='rgba(65,39,26,.17)';c.fillRect(x,y,s*1.6,s);
     c.fillStyle='rgba(255,255,231,.28)';c.fillRect(x,y+s,s*1.3,s*.75);
   }
   c.restore();feitas.add(t.image);t.needsUpdate=true;
 }
 function marco(g,x,y,z){
   const p=grupo(g,x,y,z);
   for(const [w,h,b,c] of [[.54,.21,.1,'#938879'],[.4,.75,.54,'#efe3c9'],[.415,.24,.71,azul],[.49,.08,.92,ouro],[.55,.105,1,'#fff2cd']])
     cx(w,h,w,cor(c),0,b,0,p);
   mesh(new T.OctahedronGeometry(.15),cor(ouro),0,1.16,0,p);
   for(let i=0;i<4;i++){
     const f=grupo(p,0,.71,0);f.rotation.y=i*Math.PI/2;
     cx(.113,.113,.018,cor(cal),0,0,.21,f).rotation.z=Math.PI/4;
   }
 }
 function saidas(m){
   if(!ativo||m.dentro||!m._f)return;
   for(const t of [calcT,terT,relT,MAT.ch_areia])textura(t,15500);
   for(const t of [granT,MAT.lj,...Object.values(calT._c||{})])textura(t,3200);
   recantos(m);
   if(m.semFecho||/^mar\d/.test(m.id))return;
   for(const p of m.portas){
     if(p.x0==null)continue;
     const w=p.x1-p.x0,h=p.z1-p.z0;
     if(Math.max(w,h)>16||Math.max(w,h)<3.5||Math.min(w,h)>5)continue;
     const x=(p.x0+p.x1)/2,z=(p.z0+p.z1)/2;
     const dx=w<h?1:0,dz=1-dx;
     const d=s=>m.dist(x+s*dx,z+s*dz);
     const s=d(9)>d(-9)?1:-1;
     if(d(9*s)<.1||m.nada(x,z))continue;
     estrada(m,p,x,z,dx*s,dz*s);
   }
 }
 function estrada(m,p,x,z,dx,dz){
   const R=rngT(m.id+'-'+x+','+z),t=m._f[0]||'relva',praia=t.startsWith('areia'),neve=t==='neve';
   const rua=!/^r\d|^[a-z]{2}_|^(nn|vd)\d/.test(m.id)&&!p.m.endsWith('_b')&&!m.id.endsWith('_b');
   let largura=rua?1.85:1.13,piso=rua?'calc':t==='lilas'?(m.id==='r7'&&x<0?'areia':'lilasC'):'terra',offset=0;
   // Acertar o eixo com o piso original mesmo em portas descentradas.
   for(const [sh,tipo] of m._cams||[]){
     const [a,b,c,d]=sh._r;
     if(x<a-1||x>c+1||z<b-1||z>d+1)continue;
     const l=(dx?d-b:c-a)/2;
     if(l<.65||l>3.5)continue;
     offset=dx*((b+d)/2-z)-dz*((a+c)/2-x);
     largura=l;piso=tipo;
   }
   for(const l of m._trilhos||[])for(const [a,b] of [l[0],l.at(-1)])
     if(Math.hypot(a-x,b-z)<5){offset=dx*(b-z)-dz*(a-x);largura=1.04}
   const lado=R()<.5?1:-1;
   const curva=q=>offset+lado*(1-Math.cos(Math.max(0,q-2)*.24))*2.35;
   const ponto=(q,u)=>{
     const v=curva(q)+u,a=x+dx*q-dz*v,b=z+dz*q+dx*v;
     return [a,m.alt?.(a,b)||0,b];
   };
   const agua=(a,b)=>m.nada(a,b)||m._ag?.some(([lo,hi])=>b>lo&&b<hi);
   let fim=21;
   for(let q=1;q<=fim;q++){
     const [a,,b]=ponto(q,0);
     if(agua(a,b)||q>6&&m.livre(a,b)){fim=q-1;break}
   }
   if(fim<4)return;
   const faixa=q=>largura*(1-.38*Math.max(0,q-2)/fim);
   // Só limpar elementos de cenário fora da área jogável.
   for(const k in m.arv)m.arv[k]=m.arv[k].filter(([a,b])=>{
     const q=(a-x)*dx+(b-z)*dz,u=(b-z)*dx-(a-x)*dz;
     return q<0||q>fim||Math.abs(u-curva(q))>faixa(q)+.55||m.livre(a,b);
   });
   const geo=new T.PlaneGeometry(1,1,6,fim*2+2),pos=geo.attributes.position,uv=geo.attributes.uv;
   const escala=piso==='calc'?2.6:3.4;
   for(let i=0;i<pos.count;i++){
     const q=Math.floor(i/7)*.5-1,u=(3-i%7)/3;
     const [a,y,b]=ponto(q,u*(faixa(q)+.075*Math.sin(q*2+u)));
     pos.setXYZ(i,a,y+.033,b);uv.setXY(i,a/escala,b/escala);
   }
   geo.computeVertexNormals();
   const map=piso==='calc'?calcT:piso==='pedra'&&MAT.lj?MAT.lj:MAT['ch_'+piso]||terT;
   mesh(geo,std({map,roughness:.96}),0,0,0,m.g).castShadow=false;
   // As dunas dão profundidade às saídas sobre areia plana.
   if(praia&&!m.alt&&dz!==1){
     const dunas=rngT(m.id+x+z);
     for(const u of [-16,-8,9,16]){
       const [a,,b]=ponto(24+dunas()*6,u);
       if(agua(a,b)||m.dist(a,b)<10)continue;
       const monte=mesh(new T.SphereGeometry(1,16,8),cor(u<0?'#ead598':'#d6c48c'),a,-.55,b,m.g);
       monte.scale.set(9,1.48+dunas()*1.75,7);
       for(let j=0;j<4;j++){
         const [ax,,bz]=ponto(14+dunas()*4,u*.8+dunas()*3);
         if(!agua(ax,bz)&&m.dist(ax,bz)>3)(m.arv[j?'b':'m']??=[]).push([ax,bz,.88+dunas()*.54]);
       }
     }
   }
   for(const s of [-1,1]){
     marco(m.g,...ponto(2.35,s*(largura+.43)));
     for(let q=3;q<fim+3;q+=1.55+R()){
       const [a,y,b]=ponto(q,s*(faixa(q)+1+R()*2));
       if(m.livre(a,b)||agua(a,b))continue;
       const alto=dz!==1&&q>4&&R()>.38;
       const k=alto?(praia?'m':neve?'n':R()<.5?0:1):neve?'j':R()<.35?'k':'b';
       (m.arv[k]??=[]).push([a,b,.77+R()*.53,0,y-.045]);
     }
   }
 }
 // As ruas transversais das aldeias terminam num banco e num fontanário.
 function recantos(m){
   const tinta={estela:'#146c71',pinhela:'#763561',piodela:'#214893',mertela:'#cf8620',luzia:'#1969b2'}[m.id];
   if(!tinta)return;
   const pedra=cor(m.id==='piodela'?'#736d72':'#e0d5bf'),borda=cor(tinta);
   for(const s of [-1,1]){
     const g=grupo(m.g,s*14.64,0,0);
     g.rotation.y=-s*Math.PI/2;
     chao(m.g,cir(s*12.98,0,1.82),calcT,2.6,.03);
     if(s>0){
       for(const a of [-.82,.82])cx(.26,.46,.49,pedra,a,.23,0,g);
       for(let i=0;i<3;i++)cx(2.4,.085,.15,cor('#99542a'),0,.49,i*.17-.17,g);
       for(const a of [-.94,.94])cx(.08,.92,.08,borda,a,.55,-.24,g);
       for(const y of [.72,.93])cx(2.4,.16,.09,cor('#ab6635'),0,y,-.19,g);
     }else{
       cx(1.86,2.05,.42,pedra,0,1.025,-.18,g);
       cx(2.02,.12,.58,borda,0,2.05,-.18,g);
       cx(2.15,.12,.68,pedra,0,2.17,-.18,g);
       const azulejo=tex(512,512,c=>{
         c.fillStyle=cal;c.fillRect(0,0,512,512);
         for(let j=0;j<8;j++)for(let i=0;i<8;i++){
           c.save();c.translate(i*64+32,j*64+32);
           c.strokeStyle='#ac9779';c.strokeRect(-32,-32,64,64);
           for(let k=0;k<4;k++){
             c.rotate(Math.PI/2);c.fillStyle=tinta;
             c.beginPath();c.ellipse(17,0,14,7,0,0,7);c.fill();
           }
           c.fillStyle=ouro;c.fillRect(-5,-5,10,10);c.restore();
         }
       });
       mesh(new T.PlaneGeometry(1.55,1.55),std({map:azulejo}),0,1.12,.036,g);
       cx(1.8,.47,.86,pedra,0,.235,.36,g);
       cx(1.56,.04,.62,cor('#48b7bc'),0,.47,.38,g);
       cx(.17,.13,.4,cor('#ba8029'),0,1.19,.24,g);
       cx(.042,.68,.042,cor('#a5f2fb'),0,.8,.39,g);
     }
     for(const z of [-1.62,1.62])(m.arv.h??=[]).push([s*14.57,z,1.21]);
   }
 }
 // Rosácea cerâmica e arraial nas praças dos bairros.
 function largo(m,d,casas){
   if(!ativo)return;
   const cores=[d.cores[0][1],cal,azul,d.cores[1][1],ouro];
   const R=rngT('largo-'+m.id);
   const painel=tex(512,512,c=>{
     c.translate(256,256);
     const disco=(r,cor)=>{c.fillStyle=cor;c.beginPath();c.arc(0,0,r,0,7);c.fill()};
     disco(256,azul);disco(247,cal);disco(237,cores[0]);disco(201,cal);disco(192,azul);disco(181,cal);
     for(let i=0;i<16;i++){
       c.rotate(Math.PI/8);
       c.fillStyle=i%2?cal:ouro;c.fillRect(-10,210,20,18);
       for(const s of [-1,1]){
         c.fillStyle=s<0?azul:i%2?ouro:cores[0];
         c.beginPath();c.moveTo(0,0);c.lineTo(0,i%2?133:178);c.lineTo(s*21,81);c.fill();
       }
     }
     disco(71,azul);disco(64,ouro);
     for(let i=-256;i<256;i+=16){
       c.fillStyle='rgba(45,34,25,.22)';c.fillRect(i,-256,1,512);c.fillRect(-256,i,512,1);
     }
   });
   mesh(new T.CircleGeometry(2.4,64),std({map:painel}),0,.043,-17,m.g).rotation.x=-Math.PI/2;
   for(const [x,z] of casas){
     const a=x-.92,b=z+1.85,l=Math.hypot(a,b+17);
     for(let j=6.45;j<l;j+=.55){
       const laje=cx(.97+R()*.22,.025,.46,cor(R()<.5?'#dcd0b6':'#bcb6a6'),a*j/l,.018,-17+(b+17)*j/l,m.g);
       laje.rotation.y=Math.atan2(a,b+17)+R()*.12;
     }
   }
   for(let j=1;j<Math.min(4,casas.length);j++){
     const [a,b]=casas[j-1],[x,z]=casas[j];
     const fio=u=>new T.Vector3(a+(x-a)*u,3.98-.87*Math.sin(u*Math.PI),b+(z-b)*u+2.42);
     const curva=new T.CatmullRomCurve3(Array.from({length:10},(_,i)=>fio(i/9)));
     mesh(new T.TubeGeometry(curva,18,.018,4),cor('#4c352d'),0,0,0,m.g);
     for(let i=1;i<13;i++){
       const v=fio(i/13),g=grupo(m.g,v.x,v.y,v.z);
       g.rotation.y=-Math.atan2(z-b,x-a);
       g.rotation.z=-.42*Math.cos(i*Math.PI/13);
       const forma=new T.Shape();
       forma.moveTo(-.18,0);forma.lineTo(0,-.44);forma.lineTo(.18,0);
       mesh(new T.ShapeGeometry(forma),cor(cores[(i+j)%5],{side:T.DoubleSide}),0,0,0,g);
     }
   }
 }
 return {ativo,placa,saidas,largo};
})();
