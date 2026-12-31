/* Motivos locais. Os cenários exteriores respeitam os limites originais. */
const Identidade=(()=>{
 const ativo=Patrimonio.ativo&&!new URLSearchParams(location.search).has('semIdentidade');
 const pi=Math.PI,dupla=[-1,1],cal='#fff6dd',azul='#194a89',mel='#efad38',pau='#774328',ferro='#34353c',telha='#bc5030';
 function grupo(g,x,y,z,ry=0){
   const a=new T.Group();a.position.set(x,y,z);a.rotation.y=ry;g.add(a);return a;
 }
 const material=c=>typeof c==='string'?cor(c):c;
 const bloco=(g,c,x,y,z,w,h,d)=>cx(w,h,d,material(c),x,y,z,g);
 const cilindro=(g,c,x,y,z,r,h,b=r,n=12)=>mesh(new T.CylinderGeometry(r,b,h,n),material(c),x,y,z,g);
 const bola=(g,c,x,y,z,w,h,d)=>{const a=mesh(new T.SphereGeometry(1,9,6),material(c),x,y,z,g);a.scale.set(w,h,d);return a};
 function fio(g,c,r,...p){
   const l=new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a)));
   mesh(new T.TubeGeometry(l,p.length*3,r,5),material(c),0,0,0,g);
 }
 function letreiro(g,t,x,y,z,w,h,fundo=azul){
   const map=tex(512,128,c=>{
     c.fillStyle=fundo;c.fillRect(0,0,512,128);
     c.strokeStyle=mel;c.lineWidth=6;c.strokeRect(6,6,500,116);
     c.textAlign='center';c.fillStyle=cal;c.font='bold 76px serif';c.fillText(t,256,89,468);
   });
   mesh(new T.PlaneGeometry(w,h),std({map}),x,y,z,g);
 }
 function pedra(base,altura=16){
   const R=sem(417);
   return std({map:tex(512,512,c=>{
     c.fillStyle='#48403e';c.fillRect(0,0,512,512);
     const h=512/altura;
     for(let j=0;j<altura;j++)for(let i=0;i<5;i++){
       const x=102.4*(i-(j%2)*.5),y=j*h;
       const tinta=new T.Color(base).multiplyScalar(.59+R()*.83);
       for(const a of [x,x+512]){
         c.fillStyle='#'+tinta.getHexString();c.fillRect(a+1,y+1,100,h-2);
         c.fillStyle='#ffffff38';c.fillRect(a+1,y+1,99,2);
         c.fillStyle='#26140835';c.fillRect(a+1,y+h-4,100,3);
       }
     }
   }),roughness:1});
 }
 function reboco(g,mat){
   const parede=g.children.find(a=>a.isMesh&&Array.isArray(a.material)&&a.geometry.type==='BoxGeometry');
   if(parede)parede.material=parede.material.map(()=>mat);
 }
 function preparar(m){
   if(!ativo)return;
   const zonas={
     luzia:(x,z)=>x>14&&Math.abs(z)<12,
     pinhela:(x,z)=>z< -8&&z> -18&&x>3&&x<17,
     mertela:(x,z)=>z< -8&&z> -13&&Math.abs(x)<17,
     piodela:(x,z)=>z< -8&&z> -16&&Math.abs(x)<9,
     nineisles:(x,z)=>z< -25&&Math.abs(x)<16
   };
   const zona=zonas[m.id];
   if(zona)for(const k in m.arv)m.arv[k]=m.arv[k].filter(([x,z])=>m.livre(x,z)||!zona(x,z));
   if(m.id==='luzia')(m._semArv??=[]).push([14,-14,54,14]);
 }
 function aveira(m){
   const g=m.g,seco=(f_().ave||0)<3;
   for(const a of g.children)if(a.userData.vivo&&a.geometry?.type==='PlaneGeometry'&&a.geometry.parameters.width===42){
     a.material.color.set(seco?'#438b90':'#107791');
     a.material.roughness=.29;
     a.material.envMapIntensity=.69;
   }
   const cais=pedra('#b5aa90',4);
   for(const [z,d] of [[-3.6,1],[4.6,1.2]]){
     for(const s of dupla)for(let i=-20;i<=20;i++){
       bloco(g,cais,i,.087,z+s*(d-.04),.99,.23,.13);
       if(i%4||Math.abs(i)<3||Math.abs(i)===12)continue;
       cilindro(g,ferro,i,.26,z+s*d,.068,.25);
       cilindro(g,ferro,i,.4,z+s*d,.11,.07);
     }
     for(const [x,w] of [[0,4.2],[-13,2.6],[13,2.6]])for(const s of dupla){
       const a=x+s*(w/2+.02);
       bloco(g,azul,a,.79,z,.22,.11,d*2+1.18);
       for(const v of dupla)bola(g,mel,a,.99,z+v*(d+.48),.115,.15,.115);
     }
   }
   for(const [x,z,c,a] of [[-7.4,4.6,telha,0],[8,4.6,mel,pi],[-17.4,-3.6,azul,pi],[7.4,-3.6,telha,0],[17.6,4.6,'#268569',0]]){
     const b=grupo(g,x,seco?-.1:-.04,z,a);
     b.rotation.set(seco?.1:0,a,0);
     for(let i=0;i<7;i++)bloco(b,i%2?'#cd9051':'#dba563',i*.254-.78,.43,0,.24,.055,.61);
     for(const s of dupla){
       fio(b,mel,.037,[-1.53,.61,.345*s],[-.83,.38,.345*s],[.83,.38,.345*s],[1.38,.58,.345*s],[1.71,1.23,.345*s]);
       for(let j=0;j<6;j++)bloco(b,cal,j*.27-.72,.295,.355*s,.088,.088,.02).rotation.z=pi/4;
       const p=grupo(b,1.1,.62,s*.398,s<0?pi:0);
       bloco(p,c,0,0,0,.42,.26,.02);
       for(let j=0;j<6;j++)bola(p,cal,.085*Math.cos(j*pi/3),.085*Math.sin(j*pi/3),.02,.036,.036,.015);
       bola(p,mel,0,0,.031,.053,.053,.015);
     }
     bloco(b,pau,-.1,.5,0,2.35,.05,.06).rotation.y=.34;
     for(let i=0;i<3;i++)bloco(b,c,-.63+i*.58,.49,0,.17,.073,.74);
     fio(b,'#c59859',.022,[-1.46,.57,0],[-1.76,.18,.26],[-2,.32,.82]);
   }
 }
 function pinhela(m,casas){
   const g=m.g;
   for(const a of casas)if(a.position.x>8&&a.position.z<0){
     letreiro(a,'ADEGA',0,2.18,1.92,1.94,.34,'#692d47');
     for(const s of dupla)bloco(a,pau,s*1.6,1.17,1.62,.155,2.34,.16);
     bloco(a,pau,0,2.56,1.73,3.8,.14,.31);
   }
   for(const [x,z] of [[4.6,-4.2],[5.6,-4.6]]){
     for(const d of [-.45,-.26,.26,.45])cilindro(g,ferro,x+d,.5,z,.519,.071).rotation.z=pi/2;
     for(const s of dupla)cilindro(g,'#ae743f',x+s*.559,.5,z,.434,.03).rotation.z=pi/2;
     bloco(g,pau,x,.14,z,1.15,.22,.93);
   }
   const muro=pedra('#887469',7);
   const videiras=[];for(let j=0;j<4;j++){
     const y=.86+j*1.15,z=-8.9-j*2.35;
     for(let i=0;i<6;i++){
       const x=4.8+i*2.18;
       bloco(g,muro,x,y/2-.14,z,2.18,y-.18,2.33);
       bloco(g,'#97a047',x,y-.16,z,2.19,.13,2.34);
       videiras.push([x,z+.32,1,0,y-.1]);
     }
   }
   planta(g,'v',videiras);
 }
 function mertela(m,casas){
   const g=m.g,taipa=pedra('#c49462',9);
   for(const s of dupla){
     for(let i=0;i<5;i++){
       const x=s*(4.4+i*2.55);
       bloco(g,taipa,x,1.77,-11,2.55,3.54,1);
       bloco(g,'#d9b786',x,3.55,-11,2.56,.16,1.13);
       for(const v of [-1,0,1])bloco(g,taipa,x+v*.85,3.9,-11,.53,.67,1);
     }
     for(const x of [3.15,14.4]){
       const t=grupo(g,s*x,0,-10.65);
       bloco(t,taipa,0,2.66,0,2.22,5.32,2.2);
       bloco(t,'#dab381',0,5.36,0,2.54,.34,2.5);
       for(const i of [-1,0,1])for(const v of dupla)bloco(t,taipa,i*.94,5.9,v*.95,.59,.79,.53);
       bloco(t,ferro,0,4.29,1.12,.18,.82,.04);
     }
   }
   mesh(new T.TorusGeometry(2.35,.4,5,24,pi),cor('#d8b27d'),0,2.9,-10.5,g);
   for(const a of casas){
     for(const s of dupla)bloco(a,azul,s*1.69,1.32,1.612,.14,2.45,.09);
     bloco(a,azul,0,2.52,1.65,3.58,.12,.1);
     for(let j=0;j<11;j++)bloco(a,pau,1,4.43+.06*Math.sin(j),0,1.16,.061,.16).rotation.y=j*1.43;
   }
   // Os ninhos partilham a malha do Storker, sem a tinta da estátua da praça.
   const ninhos=casas.map(a=>{a.updateMatrix();return new T.Vector3(1,4.51,0).applyMatrix4(a.matrix)});
   carrega(49).then(()=>{
     const geo=geoDe(49,0),b=geo.boundingBox,escala=1.28/(b.max.y-b.min.y);
     const aves=new T.InstancedMesh(geo.clone(),std({vertexColors:true,roughness:.62,envMapIntensity:.6}),ninhos.length);
     ninhos.forEach((p,i)=>{
       const angulo=p.x<0?.85:-.85;
       p.y-=b.min.y*escala;
       aves.setMatrixAt(i,new T.Matrix4().makeRotationY(angulo).scale(new T.Vector3().setScalar(escala)).setPosition(p));
     });
     aves.castShadow=aves.receiveShadow=true;
     aves.name='Storker';
     m.c.add(aves);
   }).catch(e=>console.warn('Storker de Mertela',e));
 }
 function piodela(m,casas){
   const g=m.g,xisto=pedra('#635d58',21);
   for(const a of casas)reboco(a,xisto);
   // A rua sobe depois das portas. O plano volta a encontrar a estrada fora do mapa.
   const altura=(x,z)=>Math.max(0,Math.min(1.65,(-z-8)*.25,(z+22)*.33));
   m.altA=altura;
   for(let j=0;j<56;j++){
     const z=-8.125-j*.25,h=altura(0,z);
     bloco(g,j%2?'#94877a':'#aa9c89',0,h/2,z,3.05,h+.049,.255);
     for(const s of dupla)bloco(g,'#57504b',s*1.55,h/2+.075,z,.2,h+.19,.255);
   }
   for(const s of dupla)for(let j=0;j<2;j++){
     const z=-10.3-j*4.4,h=altura(0,z);
     bloco(g,xisto,s*4.32,h/2,z,5.55,h,4.4);
     const a=casa(g,{x:s*5.03,z,w:3.72,d:3.2,pisos:1,parede:'#64594d',por:'#285ec6',telh:'#474347',flor:0});
     a.position.y=h;reboco(a,xisto);
   }
 }
 function luzia(m){
   const g=m.g;
   lagoM(m,14.18,-17,112,25,'#137997');
   const R=sem(651);
   for(let j=0;j<20;j++){
     const x=18+j*4;
     for(const s of dupla){
       const z=s*(15+3*Math.sin(j*.72)+R()*2);
       bola(g,j%2?'#e7c889':'#f1da9f',x,-.44,z,6,1.3+R()*2.9,5.6);
       if(j%3===0)mesh(new T.IcosahedronGeometry(1.7,0),cor('#987254'),x,.09,z-s*5,g);
     }
   }
   for(let j=0;j<52;j++)bloco(g,j%2?'#b47a49':'#a66e42',14.82,.14,-12+j*.47,1.53,.29,.45);
   for(const z of [-5,4]){
     for(let i=0;i<20;i++)bloco(g,i%2?'#ac723e':'#c18552',15.78+i*.34,.18,z,.328,.2,1.78);
     for(const s of dupla)for(let i=0;i<4;i++){
       const x=15.6+i*2.15;
       cilindro(g,pau,x,.45,z+s*.82,.1,1.03);
       cilindro(g,cal,x,.84,z+s*.82,.108,.13);
     }
   }
   for(const [x,z,c,a] of [[18,-2.5,telha,.2],[19.4,1.65,azul,-.23],[24,-6,mel,.85]]){
     const b=grupo(g,x,.24,z,a);
     bola(b,c,0,0,0,2.16,.52,.79);bola(b,cal,0,.2,0,2.03,.41,.76);
     bola(b,'#845031',0,.31,0,1.89,.34,.65);
     for(const u of [-.91,0,.91])bloco(b,'#cf985b',u,.65,0,.24,.082,1.09);
     cilindro(b,pau,-.63,1.84,0,.044,2.58);
     fio(b,cal,.015,[-1.88,.45,0],[-.63,3.06,0],[1.87,.45,0]);
     bloco(b,c,-.35,2.93,0,.57,.27,.036);
   }
   for(const z of [-2.35,-8.7,7]){
     const a=grupo(g,14.3,.27,z,-pi/2);
     for(const s of dupla)cilindro(a,pau,1.48*s,1.11,0,.073,2.3);
     const pt=(i,j)=>[i*.184,1.89+.31*(i/8)**2-j*.15,Math.sin(j*.63)*.07];
     for(let i=-8;i<=8;i++){
       for(const s of dupla){
         const end=Math.min(9,8-i*s);
         if(end>0)fio(a,'#49544d',.011,pt(i,0),pt(i+s*end/2,end/2),pt(i+s*end,end));
         if(i===-8*s)for(let j=1;j<9;j++)fio(a,'#49544d',.011,pt(i,j),pt(i+s*(9-j),9));
       }
       if(i%2===0)bola(a,i%4?cal:telha,...pt(i,0),.09,.09,.09);
     }
     fio(a,'#d7ad69',.028,pt(-8,0),pt(0,0),pt(8,0));
   }
 }
 function estela(m){
   const g=m.g,R=sem(41);
   for(const [x,z] of [[8.6,5.4],[11.2,2.4]]){
     const a=grupo(g,x,0,z);
     for(let i=0;i<4;i++)for(const s of dupla){
       const b=grupo(a,-1.4+i*.93,.12,s*.6);
       for(let j=0;j<7;j++){
         const t=grupo(b,0,0,0,j*.897);
         bola(t,j%2?'#548c39':'#93bf4e',.17,.085,0,.205,.095,.135).rotation.z=.62;
       }
       bola(b,'#c7e477',0,.23,0,.15,.15,.15);
     }
     for(const s of dupla){
       for(let j=0;j<20;j++){
         const u=j*.217-2.06;
         bola(a,'#edcd90',u,.46,s*1.5,.23,.09+R()*.12,.25);
         if(j%3===0)cilindro(a,pau,u,.59,s*1.5,.038,.62);
       }
       bloco(a,'#ae743e',0,.79,s*1.5,4.35,.065,.052);
     }
   }
   const t=grupo(g,-9.6,0,5.4);
   for(let j=0;j<16;j++){
     const a=grupo(t,0,0,0,j*pi/8);
     bloco(a,azul,0,4.25,1.42,.565,.16,.056);
     if(j%4===0){
       bloco(a,azul,0,2.87,1.57,.65,.85,.11);
       bloco(a,'#2b424b',0,2.87,1.64,.52,.72,.07);
       bloco(a,cal,0,2.87,1.7,.54,.055,.045);
       bloco(a,cal,0,2.87,1.7,.05,.72,.045);
     }
   }
   for(const vela of m.velas||[])vela.rotation.z=.54;
   for(const vela of m.velas||[])for(const a of vela.children){
     for(const y of [1.05,2.57])bloco(a,azul,.36,y,.05,.8,.108,.04);
     for(let j=0;j<5;j++)bloco(a,pau,.37,1+j*.45,.072,.85,.033,.03);
   }
   for(let i=0;i<3;i++){
     const a=grupo(g,4.55+i*.52,.31,-4.55-i*.45);
     cilindro(a,'#8e5d35',0,.41,0,.046,1.5);
     for(let j=0;j<14;j++)bola(a,j%2?'#596130':'#77652a',0,.048*j,0,.62-j*.031,.072,.55-j*.029);
   }
 }
 function monte(m,casas){
   const mat=pedra('#887265',7);
   for(const a of casas){
     const {w,d,pisos,rise,loja}=a.userData.fachada;
     if(loja||w>4.7||pisos!==2)continue;
     const h=pisos*2.45+.25;
     for(const s of dupla){
       bloco(a,pau,s*(w/2-.16),h/2,d/2+.116,.21,h,.18);
       for(let j=0;j<5;j++)bola(a,'#f1f8ff',s*(w*.43+.16*Math.sin(j)),.09,j*.63-1,.53,.27,.7);
     }
     for(const y of [2.57,h-.21])bloco(a,pau,0,y,d/2+.16,w,.2,.26);
     bloco(a,pau,0,2.65,d/2+.37,w,.16,.78);
     for(let i=0;i<=16;i++)bloco(a,'#925636',w*(i/16-.5),3.02,d/2+.69,.095,.64,.082);
     bloco(a,pau,0,3.36,d/2+.69,w+.13,.12,.17);
     for(let i=0;i<=13;i++){
       const x=(w+.34)*(i/13-.5);
       bola(a,'#f9fcff',x,h-.19,d/2+.39,.34,.13+.07*Math.cos(i),.22);
       if(i%3)cilindro(a,'#d4f4ff',x,h-.4,d/2+.43,.054,.21+(i%4)*.1,.004,6);
     }
     bloco(a,mat,w*.28,h+rise,0,.61,1.7,.64);
     bloco(a,cal,w*.28,h+rise+.89,0,.77,.15,.77);
   }
 }
 function lareira(m){
   const g=grupo(m.g,-1.02,0,-2.94),mat=pedra('#946754',8);
   bloco(g,ferro,0,.55,.13,1.21,1,.21);
   for(const s of dupla)bloco(g,mat,s*.54,.64,.17,.22,1.28,.51);
   bloco(g,mat,0,1.84,.12,1.31,1.64,.37);
   bloco(g,pau,0,1.23,.23,1.5,.15,.55);
   for(let j=0;j<5;j++){
     const t=mesh(new T.ConeGeometry(.15,.43+.25*Math.sin(j*.84),7),std({color:'#ff9037',emissive:'#ff6811'}),j*.14-.28,.35,.32,g);
     t.rotation.z=.22*Math.cos(j*2);
   }
   cilindro(g,pau,0,.14,.42,.085,.89).rotation.z=pi/2;
   let tempo=0;
   const luz=new T.PointLight(0xff9437,2.1,3.8);luz.position.set(-1.02,.66,-2.3);
   m.sinc.push(dt=>{
     if(!luz.parent)m.c.add(luz);
     tempo+=dt;luz.intensity=2.1+.36*Math.sin(tempo*9)+.14*Math.sin(tempo*17);
   });
 }
 function tagira(m){
   const g=m.g,t=grupo(g,-15,0,6);
   for(const s of dupla){
     const a=grupo(t,0,0,s*.938,s<0?pi:0);
     for(let i=0;i<5;i++){
       const x=-1.72+i*.86;
       bloco(a,pau,x,1.94,-.066,.72,.72,.067);
       bloco(a,'#6797a9',x,1.94,-.021,.61,.6,.038);
       bloco(a,cal,x,2.07,.008,.62,.042,.03);
       bloco(a,pau,x,1.94,.008,.03,.61,.03);
     }
     letreiro(a,'28   TAGIRA',0,2.63,.045,2.09,.39,'#253933');
     bloco(a,ferro,0,2.62,-.08,2.15,.42,.21);
     const f=grupo(t,2.34*s,0,0,s*pi/2);
     letreiro(f,'28',0,2.48,.093,.65,.32,ferro);
     for(const v of dupla)bola(f,cal,v*.6,.86,.084,.085,.085,.044);
     const p=grupo(g,s*15,0,12.37);
     bloco(p,'#ded1b1',0,.1,0,10,.26,1.18);
     for(let i=-5;i<=5;i++){
       bloco(p,cal,i,.63,0,.21,.97,.21);
       if(i<5)for(let j=1;j<=3;j++)bloco(p,ferro,i+j*.25,.64,0,.04,.72,.045);
     }
     bloco(p,azul,0,1.13,0,10.32,.11,.29);
     for(const u of dupla){
       cilindro(p,'#b45936',u*4.52,.46,0,.37,.54,.24);
       for(let j=0;j<11;j++)bola(p,j%2?'#ca3369':'#537233',u*4.52+.25*Math.sin(j),.82+.14*Math.cos(j*3),.2*Math.cos(j),.156,.16,.159);
     }
     const b=grupo(p,s*2.75,.12,-.2);
     cilindro(b,ferro,0,.78,0,.069,1.56);
     for(const u of dupla)cilindro(b,mel,u*.115,1.5,0,.116,.52,.082).rotation.x=pi*.46;
   }
   // Linha de casario e cabos da ponte na outra margem.
   const cores=['#efb679','#f9d79d','#c2d7df','#f19878',cal];
   for(let j=-15;j<=15;j++){
     const x=j*4.4,h=3.1+2*Math.cos(j*.8)+1.4*Math.cos(j*2.7);
     bloco(g,cores[(j+15)%5],x,h/2,36,4.35,h,4);
     for(const s of dupla)bloco(g,telha,x,h+.36,36+s,4.56,.16,2.4).rotation.x=.38*s;
     for(let i=1;i<h;i+=1.46)for(const u of [-1.4,0,1.4])bloco(g,azul,x+u,i,33.94,.64,.96,.15);
   }
   for(let j=-8;j<8;j++){
     const x=9*j;
     fio(g,'#9b3425',.088,[x,6.51,25.4],[x+4.5,4.6,25.4],[x+9,6.51,25.4]);
     for(let i=1;i<=5;i++){
       const h=1.04+2.35*((i-3)/3)**2;
       bloco(g,'#a43d2e',x+i*1.5,3.6+h/2,25.4,.046,h,.045);
     }
   }
   for(const z of [-3,9.4])fio(g,ferro,.018,[-22,3.32,z],[-15,3.82,6],[-10,3.32,z]);
 }
 function ilhas(m){
   const g=m.g,R=sem(652);
   const agua=g.children.find(a=>a.geometry?.type==='ShapeGeometry'&&a.position.z===-18.6);
   if(agua){
     agua.material=matAgua('#097962');agua.userData.vivo=1;
     agua.material.envMapIntensity=.52;agua.castShadow=false;
   }
   for(let j=0;j<2;j++){
     const x=j?11:-5,z=j?-36:-44,h=j?6:11;
     const a=grupo(g,x,0,z);
     const anel=[],n=36;
     for(let i=0;i<n;i++){
       const u=i*pi*2/n;
       anel.push([Math.cos(u),Math.sin(u),.75+R()*.38,.85+R()*.19]);
     }
     const pontos=[],indices=[],cores=[];
     const perfil=[[1.64,-.1,'#577653'],[1.23,.23,'#516c4e'],[.76,.49,'#525357'],[.48,.8,'#52434a'],[.33,1,'#302d39'],[.24,.82,'#a75238'],[0,.7,'#ad4127']];
     perfil.forEach(([r,y,c],k)=>{
       for(let i=0;i<n;i++){
         const [u,v,l,f]=anel[i],b=h*r*l;
         pontos.push(u*b+y*.8,h*y*f,v*b);
         const corV=new T.Color(c).multiplyScalar(.74+R()*.36);
         cores.push(corV.r,corV.g,corV.b);
         const q=k*n+i,t=k*n+(i+1)%n;
         if(k)indices.push(q-n,q,t,t,t-n,q-n);
       }
     });
     const geo=new T.BufferGeometry();
     geo.setAttribute('position',new T.Float32BufferAttribute(pontos,3));
     geo.setAttribute('color',new T.Float32BufferAttribute(cores,3));geo.setIndex(indices);geo.computeVertexNormals();
     mesh(geo,std({vertexColors:true,side:T.DoubleSide,flatShading:true}),0,0,0,a);
   }
   const hortensias=[];
   for(let i=0;i<52;i++){
     const t=pi*i/51,x=10.4*Math.cos(t),z=-18.6-6.5*Math.sin(t);
     if(R()<.66)hortensias.push([x,z,1.16+R()*.6,0,.142+R()*.2]);
     for(let j=0;j<4;j++)cilindro(g,'#86a855',x+R()*.6,.41,z+R(),.012,.6+R()*.65,.066,4).rotation.z=R()-.5;
   }
   planta(g,'h',hortensias);
   for(let i=0;i<55;i++){

     const a=i/54*pi,x=13.7*Math.cos(a),z=-19.5-9.6*Math.sin(a);
     if(m.livre(x,z))continue;
     const h=.94+R()*1.76+1.26*Math.sin(i*.27)**2;
     cilindro(g,i%2?'#484454':'#555560',x,h/2,z,.79,h,.9,6);
     bola(g,'#68864a',x,h,z,.78,.18,.81);
     mesh(new T.IcosahedronGeometry(.66+R()*.83,0),cor('#494653'),x,.56,z+1.03,g);
   }
   for(const s of dupla){
     const a=grupo(g,s*16,.07,-20);
     bola(a,'#148f91',0,0,0,3.14,.11,4.36);
     for(let j=0;j<23;j++){
       const t=j*2*pi/23;
       mesh(new T.IcosahedronGeometry(.6,0),cor('#42474d'),Math.sin(t)*3.2,.09,Math.cos(t)*4.4,a);
     }
   }
 }
 function decorar(m){
   if(!ativo)return;
   const fn={aveira,pinhela,mertela,piodela,luzia,estela,monte,casaM:lareira,tagira,nineisles:ilhas}[m.id];
   if(fn)fn(m,m.g.children.filter(a=>a.userData.fachada));
 }
 return {ativo,preparar,decorar};
})();
