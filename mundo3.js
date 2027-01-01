/* mundo maior: cada rota ganha troços novos entre o fim antigo e a terra seguinte, mais um desvio opcional.
   Os mapas antigos e as cenas da história ficam como estavam; só a saída do fim da rota passa a dar para o primeiro troço. */
const TROCOS=[];
const rngT=s=>{let a=0;for(const c of s)a=(a*31+c.charCodeAt(0))>>>0;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296}};
/* desenha um troço: pernas a subir (para -z) ligadas por desvios laterais, com erva alta, árvores, itens, tabuleta e treinadores */
/* linha suavizada por corte de cantos, com pontos de 1,5 em 1,5 */
const curva=(P,it=3)=>{let L=P.map(p=>[...p]);for(let k=0;k<it;k++){const N=[L[0]];for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]];N.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}N.push(L.at(-1));L=N}const O=[L[0]];for(const p of L){const q=O.at(-1),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>=1.5)O.push(p)}O.push(L.at(-1));return O};
/* fita à volta de uma linha, com a largura a variar um pouco, para o caminho não ter bordas direitas */
const fita=(L,w,R)=>{const E=[],D=[];let f=R()*6;for(let i=0;i<L.length;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;f+=.55;const we=w*(1+.16*Math.sin(f)+.1*Math.sin(f*2.3+1)),wd=w*(1+.16*Math.sin(f*1.4+2)+.1*Math.sin(f*.7));E.push(new T.Vector2(L[i][0]+nx*we,-(L[i][1]+nz*we)));D.push(new T.Vector2(L[i][0]-nx*wd,-(L[i][1]-nz*wd)))}const sh=new T.Shape([...E,...D.reverse()]);sh._eixo=[L,w];return sh};
function troco(d){TROCOS.push(d);const R0=rngT(d.id),N=d.pernas||5,P=[[0,0]];let x=0,z=0,s=R0()<.5?1:-1;
 for(let i=0;i<N;i++){z-=14+Math.floor(R0()*7);P.push([x,z]);if(i<N-1){x+=s*(8+Math.floor(R0()*6));P.push([x,z]);s=-s}}
 const fim=P.at(-1),H=4.6,des=d.desvio&&{i:d.desvio.perna??2};
 if(des){const a=P[des.i*2-1]||P[1],lado=(P[des.i*2]?.[0]??a[0])>a[0]?-1:1;des.a=a;des.c=[a[0]+lado*19,a[1]+2];des.lado=lado}
 d._P=P; d._fim=fim;d._ent=[0,-1.2];d._sai=[fim[0],fim[1]+1.4];
 MAPAS[d.id]=()=>{const R=rngT(d.id+'m'),o=typeof d.o=='function'?d.o():d.o,m=new Mapa(d.id,{nome:d.nome,mus:o.mus,luz:o.luz||'dia',cx:fim[0]/2,cz:fim[1]/2,base:d.base,sub:d.sub});m.fundo(...(o.fundo||[]));
  const C=curva([[0,6],...P,[fim[0],fim[1]-6]]),LIN=[C];for(const[x,z]of C)m.area(x,z,H);
  if(des){const[ax,az]=des.a,[cx_,cz_]=des.c,D=curva([[ax,az],[(ax+cx_)/2,az+des.lado*.0+1.6],[cx_,cz_]],2);LIN.push(D);for(const[x,z]of D)m.area(x,z,2.9);m.area(cx_,cz_,7)}
  LIN.forEach((l,i)=>{const sh=fita(l,i?.85:1.25,R);sh._org=1;sh._trilho=Trilhos.ativo;m.cam(sh,o.cam||'terra')});m.duro=(x,z)=>LIN.some((l,i)=>l.some(p=>Math.hypot(x-p[0],z-p[1])<(i?1.2:1.6)));
  /* erva alta ao lado do caminho, em cada perna a subir */
  for(let i=0;i<P.length-1;i+=2){const[a,b]=[P[i],P[i+1]],l=R()<.5?-1:1,zc=(a[1]+b[1])/2,c=l*2.9;m.alta(a[0]+Math.min(c-1.5,c+1.5),zc-4.4,a[0]+Math.max(c-1.5,c+1.5),zc+4.4,d.tab,4);if(R()<.6)m.alta(a[0]-l*2.9-1.4,zc-6+R()*3,a[0]-l*2.9+1.4,zc-1+R()*3,d.tab,3)}
  if(d.agua){const i=d.agua.perna*2,a=P[i]||P[2],l=d.agua.lado||1;m.charco(a[0]+l*1.6,a[1]-9.5,a[0]+l*4.3,a[1]-3.5,d.agua.tab,3,o.ac?.[0],o.ac?.[1])}
  /* árvores e arbustos junto às margens, sem tapar o caminho nem a erva */
  const K=o.arv||[0,1],L=[];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/5));for(let j=0;j<n;j++){const t=(j+.5)/n,px=a[0]+(b[0]-a[0])*t,pz=a[1]+(b[1]-a[1])*t,ver=a[0]==b[0],l=R()<.5?-1:1,q=3.6+R()*.7,tx=ver?px+l*q:px,tz=ver?pz:pz+l*q;if(m.erva.some(e=>tx>e.x0-.8&&tx<e.x1+.8&&tz>e.z0-.8&&tz<e.z1+.8))continue;if(R()<.55)L.push([tx,tz,.9+R()*.3,K[Math.floor(R()*K.length)]])}}
  m.arvs(L);
  m.placa(1.9,-2.2,d.placa||d.nome);if(d.placaFim)m.placa(fim[0]-1.9,fim[1]+3,d.placaFim);
  /* itens: um por cada dois cantos, encostados à margem */
  (d.itens||[]).forEach(([k,q,esc],i)=>{const p=P[Math.min(P.length-2,2+i*2)],l=i%2?1:-1;m.item(p[0]+l*3.5,p[1]+l*3.3,k,q||1,esc||0)});
  if(des){const[cx_,cz_]=des.c;m.alta(cx_-4.6,cz_-4.6,cx_-.6,cz_-.4,d.desvio.tab,4);m.alta(cx_+.8,cz_+.6,cx_+4.4,cz_+4.2,d.desvio.tab,3);if(d.desvio.item)m.item(cx_+3.4,cz_-3.6,d.desvio.item,1,1);m.placa(cx_-1.6,cz_+4.6,d.desvio.placa);if(d.desvio.casa)m.casa(cx_+2.2,cz_-5.2,d.desvio.casa)}
  /* ramal para um bairro que fica fora da terra (por exemplo, as muralhas de Obela) */
  {const bd=typeof BAIRROS!='undefined'&&Object.values(BAIRROS).find(b=>b.via==d.id);if(bd){const a=P[P.length-2],ant=P[P.length-3]||[a[0]-1,a[1]],l=a[0]>=ant[0]?1:-1,ex=a[0]+l*12,ez=a[1]-1,L=curva([[a[0],a[1]],[a[0]+l*6,a[1]-1.6],[ex,ez]],2);for(const[x,z]of L)m.area(x,z,2.8);const sh=fita(L,1,R);sh._org=1;sh._trilho=Trilhos.ativo;m.cam(sh,o.cam||'terra');LIN.push(L);m.placa(a[0]+l*3,a[1]+2.4,bd.seta);m.vai(l>0?ex-.6:ex-2.4,ez-2.8,l>0?ex+2.4:ex+.6,ez+2.8,bd.id,0,-1.2,PI);bd._volta=[a[0]+l*8.4,ez,l>0?-PI/2:PI/2];bd._porta=[ex,ez]}}
  m.vai(-H,3.2,H,5.4,d.de[0],d.de[1],d.de[2],d.de[3]);m.vai(fim[0]-H,fim[1]-5.4,fim[0]+H,fim[1]-3.2,d.para[0],d.para[1],d.para[2],d.para[3]);
  const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),bx0=Math.min(...xs,des?des.c[0]:0)-22,bx1=Math.max(...xs,des?des.c[0]:0)+22,bz0=Math.min(...zs)-22,bz1=18;
  if(o.ce)m.ce=o.ce;m.arb=o.arb;m.mata(bx0,bz0,bx1,bz1,...(o.mata||[]));m.relva(...(o.relva||[4200]));m.sp=[0,-1.2];if(o.montes!==0)m.montes(o.montes,bz0-6);return m.acaba()};
 /* treinadores: de pé ao lado do caminho, virados para ele; as equipas saem das criaturas da própria zona */
 GENTE[d.id]=()=>{const R=rngT(d.id+'g'),T_=TAB[d.tab]||[],[l0,l1]=d.niv,o=[];(d.gente||[]).forEach((g,i)=>{const ip=Math.min(P.length-2,1+i*2+(i>1?1:0)),a=P[ip],b=P[ip+1],t=.35+R()*.3,px=a[0]+(b[0]-a[0])*t,pz=a[1]+(b[1]-a[1])*t,ver=a[0]==b[0],l=i%2?1:-1,x=ver?px+l*2.3:px,z=ver?pz:pz+l*2.3,ry=ver?(l>0?-PI/2:PI/2):(l>0?PI:0);
   const n=g.n||2,eq=[],C_=T_.filter(r=>r[3]>=6&&!r[5]),U=C_.length?C_:T_;for(let j=0;j<n&&U.length;j++){const r=U[Math.floor(R()*U.length)];eq.push([g.eq?.[j]||r[0],Math.max(r[1],Math.min(l1,l0+Math.floor((i+j)/2)+(d.forte||0)))])}
   o.push({k:d.id+'_t'+i,id:g.id,n:g.nome,x,z,ry,f:()=>fala(g.nome,g.depois),tr:tr(d.id+'_'+i,g.antes,eq,g.fim,{ve:4.6,ia:.82})})});
  for(const p of d.outros||[])o.push(p(P));return o};
 return d}
/* liga uma rota aos seus troços: a saída do fim da rota passa a dar para o primeiro, e a entrada da terra seguinte para o último */
function ligaRota(rota,terra,ids,rs,ts){const T_=ids.map(i=>TROCOS.find(t=>t.id==i)),A=T_[0],Z=T_.at(-1),r0=MAPAS[rota],t0=MAPAS[terra];
 T_.forEach((t,i)=>{t.de=i?[T_[i-1].id,T_[i-1]._sai[0],T_[i-1]._sai[1],0]:[rota,...rs];t.para=i<T_.length-1?[T_[i+1].id,T_[i+1]._ent[0],T_[i+1]._ent[1],PI]:[terra,...ts]});
 MAPAS[rota]=()=>{const m=r0();for(const p of m.portas)if(p.m==terra&&Math.hypot(p.sx-ts[0],p.sz-ts[1])<1)Object.assign(p,{m0:terra,m:A.id,sx:A._ent[0],sz:A._ent[1],ry:PI});return m};
 MAPAS[terra]=()=>{const m=t0();for(const p of m.portas)if(p.m==rota&&Math.hypot(p.sx-rs[0],p.sz-rs[1])<1)Object.assign(p,{m0:rota,m:Z.id,sx:Z._sai[0],sz:Z._sai[1],ry:0});return m}}

/* ---------- Pumpkin Path ---------- */
const O_R1={mus:'caminho',arv:[0,1,4,'b','h'],mata:[[0,1]],relva:[5200]};
troco({id:'r1b',base:'r1',nome:'Pumpkin Path',sub:'The Brook',tab:'r1',niv:[4,7],o:O_R1,pernas:5,placa:'Pumpkin Path, by the brook. Barcela is north, past the old mill.',
 itens:[['guia',2],['cha',1],['guia',1,1]],agua:{perna:2,tab:'r1A'},
 desvio:{perna:3,tab:'r1moinho',item:'rebucado',placa:'The old mill. It hasn\'t turned in years. Something inside still hums.',casa:{c:'#d9c7a0',t:'#8a5a3c'}},
 gente:[{id:912,nome:'Lass Inês',antes:'I counted every pumpkin on this path! Then I lost count. Battle me while I start over!',fim:'Now I\'ve lost count AND the battle.',depois:'Four hundred and something. Don\'t quote me.'},
  {id:911,nome:'Youngster Rui',antes:'My brother says I\'m too small to train. You look about his size. Perfect.',fim:'Okay. Maybe a little too small.',depois:'I\'m growing. You\'ll see. Next year I\'ll be enormous.'},
  {id:914,nome:'Farmhand Zé',antes:'You walked across my seedlings! Probably. Somebody did. It might as well be you.',fim:'Fine. It was the Finchling. It\'s always the Finchling.',depois:'Stay on the dirt and we have no quarrel.',n:3}]});
troco({id:'r1c',base:'r1',nome:'Pumpkin Path',sub:'Potters\' Rise',tab:'r1',niv:[5,8],o:O_R1,pernas:4,placa:'Potters\' Rise. You can smell the kilns from here.',placaFim:'Barcela, land of potters. Mind the wet clay.',
 itens:[['cha',2],['c_folha',1]],
 gente:[{id:915,nome:'Apprentice Tomás',antes:'Filomena says clay teaches patience. I\'ve been patient all morning! I\'m done being patient!',fim:'Back to the wheel, then.',depois:'She\'s going to ask how it went. I\'ll say it was a draw.',n:3},
  {id:916,nome:'Granny Olinda',antes:'Sixty years I\'ve walked this road. Nobody passes without a proper hello. This is my hello.',fim:'Lovely manners. Go on, then.',depois:'Tell the potters Olinda says the bread was late again.'},
  {id:912,nome:'Twins Lia & Lua',antes:'We share everything! Snacks, shoes, Stellamon. Mostly snacks.',fim:'We\'re sharing the loss, too. Half each.',depois:'She took the bigger half of the loss. I checked.',n:3}]});
ligaRota('r1','barcela',['r1b','r1c'],[52.2,-27.8,-PI/2],[-19.4,2,PI/2]);

/* caminhos de terra e de areia de todos os mapas: os retângulos ganham cantos arredondados e bordas irregulares */
const ORG={liga(){const c0=Mapa.prototype.cam;Mapa.prototype.cam=function(sh,t='calc',e){if(!sh?._org&&(t=='terra'||t=='areia')&&sh?.getPoints){try{const pts=sh.getPoints(6);if(pts.length>=4&&pts.length<=12){let L=pts.map(p=>[p.x,p.y]);if(Math.hypot(L[0][0]-L.at(-1)[0],L[0][1]-L.at(-1)[1])<1e-6)L.pop();
   /* pontos de 1,3 em 1,3 ao longo do contorno */
   const D=[];for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/1.3));for(let j=0;j<n;j++)D.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}
   /* dois cortes de cantos e um desvio suave para dentro e para fora */
   let Q=D;for(let k=0;k<2;k++){const N=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];N.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}Q=N}
   let cx_=0,cz_=0;for(const p of Q){cx_+=p[0];cz_+=p[1]}cx_/=Q.length;cz_/=Q.length;const f0=(cx_*1.7+cz_*.9)%6.28;
   const O=Q.map((p,i)=>{const a=Q[(i-1+Q.length)%Q.length],b=Q[(i+1)%Q.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,u=i/Q.length*6.283,w=.2*Math.sin(u*7+f0)+.13*Math.sin(u*13+f0*2);return new T.Vector2(p[0]+dy/l*w,p[1]-dx/l*w)});sh=new T.Shape(O)}}catch(_){}}
  c0.call(this,sh,t,e);return this}}};

/* ---------- River Road ---------- */
const O_R2={mus:'caminho',arv:[0,1,2,'b','h'],mata:[[0,1,2]],relva:[5200]};
/* troço desenhado à mão: caminhos em curva, bolsas de erva, rio e pontes */
const linhaA=(m,L,r)=>{for(const[x,z]of L)m.area(x,z,r)};
const trilho=(m,P,w,R,t='terra',it=3)=>{const L=curva(P,it),sh=fita(L,w,R);sh._org=1;sh._trilho=Trilhos.ativo;m.cam(sh,t);(m._lin??=[]).push([L,w+.35]);return L};
const ponteZ=(m,x,z0,z1,w=4.2)=>{const g=m.g,M=cor('#a8733f'),n=Math.round((z1-z0)/.36);for(let i=0;i<n;i++)cx(w,.12,.34,cor(i%2?'#b5814b':'#a8733f'),x,.1,z0+.18+i*.36,g);for(const s of[-1,1]){const k=Math.max(2,Math.round((z1-z0)/1.35));for(let i=0;i<=k;i++)cx(.14,.95,.14,M,x+s*(w/2-.05),.5,z0+(z1-z0)*i/k,g);cx(.1,.1,z1-z0,M,x+s*(w/2-.05),.92,(z0+z1)/2,g);m.bloco(x+s*(w/2+.1)-.15,z0,x+s*(w/2+.1)+.15,z1,1)}m.area(x-w/2+.3,z0-.6,x+w/2-.3,z1+.6);(m._pt??=[]).push([x-w/2,z0,x+w/2,z1])};
function trocoFeito(d){TROCOS.push(d);d._fim=d.fim;d._ent=[0,-1.2];d._sai=[d.fim[0],d.fim[1]+1.4];
 MAPAS[d.id]=()=>{const R=rngT(d.id+'m'),o=typeof d.o=='function'?d.o():d.o,m=new Mapa(d.id,{nome:d.nome,mus:o.mus,luz:o.luz||'dia',cx:d.fim[0]/2,cz:d.fim[1]/2,base:d.base,sub:d.sub});m.fundo(...(o.fundo||[]));
  d.feito(m,R);m.duro=(x,z)=>(m._lin||[]).some(([L,w])=>L.some(p=>Math.hypot(x-p[0],z-p[1])<w))||(m._pt||[]).some(c=>x>c[0]&&x<c[2]&&z>c[1]-.4&&z<c[3]+.4);
  const H=4.2,f=d.fim;m.vai(-H,3.2,H,5.4,d.de[0],d.de[1],d.de[2],d.de[3]);m.vai(f[0]-H,f[1]-5.4,f[0]+H,f[1]-3.2,d.para[0],d.para[1],d.para[2],d.para[3]);
  if(o.ce)m.ce=o.ce;m.arb=o.arb;m.mata(...d.lim,...(d.mata||o.mata||[]));m.relva(...(o.relva||[4200]));m.sp=[0,-1.2];if(o.montes!==0)m.montes(o.montes,d.lim[1]-6);return m.acaba()};
 GENTE[d.id]=()=>{const T_=TAB[d.tab]||[],[l0,l1]=d.niv,C_=T_.filter(r=>r[3]>=6&&!r[5]),U=C_.length?C_:T_,R=rngT(d.id+'g');return[...(d.gente||[]).map((g,i)=>{const eq=[];for(let j=0;j<(g.n||2)&&U.length;j++){const r=U[Math.floor(R()*U.length)];eq.push([r[0],Math.max(r[1],Math.min(l1,l0+Math.floor((i+j)/2)))])}return{k:d.id+'_t'+i,id:g.id,n:g.nome,x:g.pos[0],z:g.pos[1],ry:g.pos[2],f:()=>fala(g.nome,g.depois),tr:tr(d.id+'_'+i,g.antes,eq,g.fim,{ve:4.6,ia:.82})}}),...(d.outros||[]).map(f=>f())]};return d}

/* River Road, primeiro troço: pinhal fechado, com o caminho de areia a serpentear e carreiros para bolsas de erva escondidas */
trocoFeito({id:'r2b',base:'r2',nome:'River Road',sub:'The Pinewood',tab:'r2',niv:[8,12],o:{mus:'caminho',mata:[['p','p',0,1],1.75,9,.9],relva:[5600,'#3f8a42','#8fd05f']},fim:[-6,-60],lim:[-34,-78,32,18],
 feito(m,R){
  const C=trilho(m,[[0,7],[0,0],[3.4,-8],[-2.4,-16],[4,-24],[1,-32],[-5.4,-40],[-3,-50],[-6,-58],[-6,-67]],1.5,R,'areia');linhaA(m,C,3.1);
  /* carreiro da esquerda: sai aos 16, passa por duas bolsas e volta ao caminho aos 40 */
  const E=trilho(m,[[-2.4,-16],[-9,-15],[-15,-19],[-17,-27],[-14.6,-34],[-9.6,-38.6],[-5.4,-40]],.7,R);linhaA(m,E,2.1);
  /* carreiro da direita: sai aos 24, dá a volta por duas bolsas e volta aos 32 */
  const D=trilho(m,[[4,-24],[10,-21],[16,-23],[18,-31],[13.6,-37.6],[7,-36.4],[1,-32]],.7,R);linhaA(m,D,2.1);
  /* carreiros sem saída: um ao pé da entrada, outro perto do fim */
  const S=trilho(m,[[3.4,-8],[9,-6.4],[13.6,-9]],.65,R,'terra',2);linhaA(m,S,2);const N=trilho(m,[[-3,-50],[4,-51.6],[10,-49]],.65,R,'terra',2);linhaA(m,N,2);
  for(const[x,z,r]of[[-15.6,-20.4,5],[-15,-33,4.6],[16.4,-24.4,4.8],[14.6,-36,4.4],[14.4,-9.6,4.4],[11,-48.4,4.6]])m.area(x,z,r);
  m.alta(-19.4,-23.4,-13,-17.6,'r2',4);m.alta(-18.4,-36.4,-12.6,-30.6,'r2acude',4);m.alta(13.4,-27.6,19.6,-21.6,'r2',4);m.alta(11.6,-39.2,17.4,-33.6,'r2',3);m.alta(11.6,-12.4,17,-7.4,'r2',3);m.alta(8.2,-51.4,13.6,-46,'r2',3);
  m.alta(-5.2,-30,-2,-25,'r2',2);m.alta(5.2,-14.6,7.6,-10.4,'r2',2);
  m.arvs([[-1.4,-9.6,1,'b'],[6.6,-17.6,1,'b'],[-6.4,-22,1,'h'],[-0.6,-36.4,1,'b'],[2.4,-44,1,'h'],[-9.4,-45.4,1,'b'],[-11.6,-26,1.1,'p'],[11.6,-30,1.1,'p'],[-1.6,-55,1,'b']]);
  m.placa(1.9,-2.4,'River Road, the pinewood. The wide path goes north. The narrow ones go wherever they like.');m.placa(-13.4,-29.6,'The hollow. Quiet enough to hear something thinking.');m.placa(-8,-56,'North: the meadow, then Ribera.');
  m.item(-18,-18.6,'guia',2);m.item(-16.6,-35.4,'guia2',1,1);m.item(18.4,-25.6,'cha',2);m.item(16,-37.6,'caldo',1);m.item(16.4,-9,'guia',2);m.item(12.6,-47,'canela',1,1)},
 gente:[{id:914,nome:'Fisherman Abel',pos:[2.6,-12,-PI/2],antes:'I\'ve been here since dawn and caught one boot. You\'re the most interesting thing to happen all day.',fim:'And now I\'ve lost to the interesting thing.',depois:'The other boot is out there somewhere. I can feel it.'},
  {id:912,nome:'Picnicker Marta',pos:[4.4,-28.6,-PI/2],antes:'We came for a quiet lunch. Then my Stellamon ate the lunch. Now it has energy to burn!',fim:'It burned the energy. And the lunch is still gone.',depois:'Next time I\'m packing two baskets and hiding one.'},
  {id:915,nome:'Sophomore Vicente',pos:[-6.6,-45,PI/2],n:3,antes:'First-years battle on the bridge. Second-years battle in the pinewood. It\'s tradition. I just made it up.',fim:'Tradition says I buy you a coffee now. Also made up.',depois:'Don\'t tell the first-years I lost. I have a reputation. A small one.'}]});
/* River Road, segundo troço: um prado fechado pelo rio, com o caminho em anel à volta de um campo de erva alta, um charco no meio e duas pontes */
trocoFeito({id:'r2c',base:'r2',nome:'River Road',sub:'The Meadow',tab:'r2',niv:[9,13],o:{mus:'caminho',mata:[[0,1,2,'p'],2.1,8,1.1],relva:[6200]},fim:[5,-62],lim:[-38,-80,42,16],
 feito(m,R){
  /* o rio dá duas voltas: passa a sul e a norte do prado, e a mata fecha os lados */
  agua(m,-60,-10.4,60,-5.6);agua(m,-60,-52.4,60,-47.6);
  m.area(-4,-5.4,4,7);ponteZ(m,0,-10.6,-5.4);m.area(-17,-47.4,22.4,-10.6);ponteZ(m,5,-52.6,-47.4);m.area(.6,-69,9.4,-52.6);
  trilho(m,[[0,7],[0,-5]],1.4,R,'areia',1);
  const A=trilho(m,[[0,-11],[-7,-13.4],[-12.4,-19],[-13.4,-30],[-10,-40.6],[-1,-44.4],[5,-45.6],[13,-42.6],[17.4,-33],[17,-21.6],[11.6,-14],[4,-11.6],[0,-11]],1.15,R,'areia');
  trilho(m,[[5,-45.6],[5,-47]],1.2,R,'areia',1);trilho(m,[[5,-53],[5,-60],[5,-69]],1.4,R,'areia',2);
  /* o campo de erva alta ocupa o miolo do anel, com um charco ao centro e duas clareiras */
  m.alta(-9.6,-39.6,-1.6,-29.4,'r2',5);m.alta(-9.4,-28,-2.6,-17.6,'r2',5);m.alta(-.4,-40.6,12.6,-33.2,'r2',5);m.alta(7.6,-31.6,14,-18.6,'r2',5);m.alta(-.6,-21.6,6.4,-15,'r2',4);
  m.charco(-.4,-31.4,6.2,-24.6,'r2A',3);
  /* faixa de erva do outro lado do rio, à vista mas fora de alcance */
  m.alta(-15.6,-17.4,-14,-13,'r2',1);
  m.casa(-13.6,-43.4,{c:'#d9c7a0',t:'#8a5a3c'});
  m.arvs([[-15.4,-14.4,1.1,1],[-15.6,-36,1.1,2],[19.6,-44.6,1.1,1],[20.2,-13.4,1.1,2],[-4.6,-12.6,1,'b'],[9,-12.4,1,'b'],[20,-27,1,'h'],[-15.4,-25,1,'b'],[2.6,-56,1,'b'],[7.6,-64,1.1,1]]);
  m.placa(1.9,-2.6,'The Meadow. Stay on the sand or wade in. The grass is taller than it looks.');m.placa(-10.4,-41.6,'Ferryman\'s hut. No ferry. Use the bridges.');m.placa(7,-58,'Ribera. Seven bridges, one university, and far too many stairs.');
  m.item(-15,-45.6,'broa',1,1);m.item(20,-36,'guia2',2);m.item(3,-22.6,'cha',2);m.item(-12,-27,'guia',3);m.item(8.2,-66,'caldo',1)},
 gente:[{id:908,nome:'Hiker Salomé',pos:[-10.6,-22,PI/2],antes:'I walk this river end to end every spring. My knees have opinions about it.',fim:'My knees and I both yield.',depois:'The reeds whistle when the wind turns. Stay and listen, if you have a minute.'},
  {id:911,nome:'Bug Catcher Nuno',pos:[15,-27.6,-PI/2],n:3,antes:'I\'m looking for a Lovebug with a perfect heart on its back. Yours aren\'t Lovebug, but I\'ll battle them anyway.',fim:'Not a single heart. Just heartbreak.',depois:'There was one on that reed. It flew off when you showed up. Thanks.'},
  {id:916,nome:'Washerwoman Custódia',pos:[7.4,-55.6,-PI/2],antes:'I wash sheets in this river for half of Ribera. I know everyone\'s secrets. I\'ll trade you one for a battle.',fim:'The baker waters down the milk. There. A deal\'s a deal.',depois:'Don\'t repeat it. Well. Repeat it a little.'}]});
ligaRota('r2','ribera',['r2b','r2c'],[20.5,-27.6,0],[0,18,PI]);

/* ---------- The Terraces ---------- */
const O_R3={mus:'dourin',arv:[3,2,0],mata:[[3,3,2],2.6],relva:[5000],montes:['#a8a060','#8fa65a','#b5b27a']};
troco({id:'r3b',base:'r3',nome:'The Terraces',sub:'The Old Press',tab:'vinha',niv:[13,17],o:O_R3,placa:'The Terraces, lower rows. Grapes on both sides. Hands off.',pernas:5,itens:[['guia',2],['caldo',1],['cha',2,1]],agua:{perna:2,tab:'vinhaA'},
 gente:[{id:914,nome:'Picker Amadeu',antes:"Thirty rows before lunch, and you come strolling through like it's a garden. Put your back into something!",fim:'That was more work than the thirty rows.',depois:"Lunch is bread, cheese and complaining. You're welcome to the bread.",n:2},
  {id:912,nome:'Picker Joana',antes:"My Stellamon carries the baskets. It also eats from the baskets. We're working on it.",fim:'It ate while we battled. I saw it.',depois:"Half a basket. Gone. I'm docking its pay.",n:3},
  {id:915,nome:'Taster Vasco',antes:"I can tell the year of a wine by the smell. I can tell a weak team by the look. Let's check my nose.",fim:'I was wrong. It happens with the reds, too.',depois:'Hints of oak, a long finish, and total defeat.',n:2}]});
troco({id:'r3c',base:'r3',nome:'The Terraces',sub:'High Terraces',tab:'vinha',niv:[14,18],o:O_R3,placa:'High Terraces. The valley is all downhill from here. So are your knees.',pernas:5,placaFim:'Dourin Valley. The harvest waits for no one.',itens:[['guia',3],['canela',1]],desvio:{perna:2,tab:'r3capela',item:'rebucado',placa:'The hilltop chapel. Someone still leaves candles.',casa:{c:'#f4efe6',t:'#b5552c'}},
 gente:[{id:916,nome:'Widow Engrácia',antes:'I climb to the chapel every day. Eighty-one years old. If I can do the hill, you can do a battle.',fim:'Well fought. Light a candle on your way.',depois:'My husband planted that row. It still gives the sweetest grapes.',n:2},
  {id:911,nome:'Runaway Tiago',antes:"I'm supposed to be picking. I'm hiding instead. If you win, you never saw me.",fim:'You never saw me. That was the deal either way, right?',depois:'If my uncle asks, I went that way. Point anywhere.',n:2},
  {id:908,nome:'Painter Leonor',antes:"I've been trying to paint this valley for a week. The light keeps moving. You hold still, at least!",fim:"You didn't hold still at all.",depois:"I'll paint the battle instead. You'll be the blurry one.",n:3}]});
ligaRota('r3','dourin',['r3b','r3c'],[57.8,-10,-PI/2],[-18.6,4,PI/2]);

/* ---------- Chestnut Road ---------- */
const O_R4={mus:'caminho',luz:'tarde',fundo:['serra'],arv:['c','k','t','w',1],mata:[['c','c','p',1]],relva:[5200,'#7a7a35','#cdb85a'],montes:['#8a7a55','#a08a5a','#7a8a70']};
troco({id:'r4b',base:'r4',nome:'Chestnut Road',sub:'Calex Track',tab:'r4',niv:[19,23],o:O_R4,placa:'Chestnut Road, upper stretch. The Calex have right of way.',pernas:5,itens:[['guia2',2],['caldo',2],['canela',1,1]],desvio:{perna:3,tab:'r4gruta',item:'figa',placa:'Metabat Hollow. Dark at noon. Bring a friend.'},
 gente:[{id:914,nome:'Goatherd Bento',antes:'You scattered my Calex! Twelve of them! I can see eleven. Find the twelfth or fight me.',fim:"It was behind me the whole time. Don't say anything.",depois:"Twelve. All twelve. I count them every hour. It doesn't help.",n:2},
  {id:912,nome:'Chestnut Seller Rosa',antes:'Roasted chestnuts, a dozen for ten stars! Or a battle, free of charge. Your choice. Choose the battle.',fim:'I should stick to chestnuts.',depois:"Take a handful. They're better hot.",n:3},
  {id:911,nome:'Bell Ringer Xico',antes:'I ring the cowbells for the winter parade. I can ring them for a battle, too. LOUDLY.',fim:'My ears are ringing, and I lost. Bad day.',depois:'Caetano says the bells scare winter off. They mostly scare my mother.',n:2}]});
troco({id:'r4c',base:'r4',nome:'Chestnut Road',sub:'The Last Farm',tab:'r4',niv:[20,24],o:O_R4,placa:"The last farm before Trasmonte. After this, it's masks and mountains.",pernas:4,placaFim:"Trasmonte. If something with horns runs at you, it's probably a neighbor.",itens:[['guia2',2],['cha',3]],
 gente:[{id:916,nome:'Grandmother Felismina',antes:"I've sewn masks for sixty winters. Red wool, tin bells, and a face that frightens the devil. Want to see what frightens ME?",fim:'Nothing, apparently. Not even losing.',depois:"I'll sew you one for next winter. You have the right kind of nerve.",n:2},
  {id:915,nome:'Folklorist Henrique',antes:'I\'m writing a thesis on mountain traditions. Chapter six is "Battles with Strangers on Roads". Help me with my research.',fim:'Excellent data. Humbling data.',depois:'Footnote nineteen: the stranger won.',n:3},
  {id:908,nome:'Shepherd Lourenço',antes:"Wild packs in these hills, they say. I've never seen one. I've seen worse. I've seen trainers.",fim:"You're worse than the wild packs. I mean that kindly.",depois:'Keep to the track after dark. The hills move around at night.',n:3}]});
ligaRota('r4','trasmonte',['r4b','r4c'],[44,-27.8,-PI/2],[-19.2,3,PI/2]);

/* ---------- Snow Pass ---------- */
const O_R5={mus:'serra',luz:'neve',fundo:['neve'],arv:['n','j'],mata:[['n','n','n','j']],relva:[2400,'#a9bcc8','#f2f8fb'],montes:['#f2f7fb','#dce7f0','#c9d6e2']};
troco({id:'r5b',base:'r5',nome:'Snow Pass',sub:'The Frozen Lake',tab:'r5',niv:[23,27],o:O_R5,placa:'Snow Pass. The lake is frozen. Mostly. Walk around it.',pernas:5,itens:[['guia2',2],['caldo',2],['louca',1,1]],agua:{perna:2,tab:'r5A'},
 gente:[{id:911,nome:'Sledder Duarte',antes:'I came down that slope in eleven seconds! Nobody saw! Battle me so SOMETHING I do today has a witness!',fim:'Great. A witness to that.',depois:'Eleven seconds. Write it down somewhere. Please.',n:2},
  {id:914,nome:'Ice Fisher Gervásio',antes:"You cut a hole, you drop a line, you wait. I've been waiting since breakfast. A battle would warm me up.",fim:'Warmer now. Poorer, but warmer.',depois:'Something big is under that ice. It bumps the line and leaves. Rude.',n:3},
  {id:912,nome:'Skater Matilde',antes:"The ice near the shore holds. The ice in the middle doesn't. Ask me how I know. Actually, battle me first.",fim:"I fell in. Last week. That's how I know.",depois:"Stay near the shore. I'm not pulling anybody out today.",n:2}]});
troco({id:'r5c',base:'r5',nome:'Snow Pass',sub:'The Gorge',tab:'r5',niv:[24,28],o:O_R5,placa:'The Gorge. Mount Stella is at the top. So is the wind.',pernas:5,placaFim:'Mount Stella. Ninety days of snow, and the doctor is counting.',itens:[['guia2',3],['canja',1]],desvio:{perna:2,tab:'r5abrigo',item:'canja',placa:'Mountain shelter. Firewood inside. Leave some for the next one.',casa:{c:'#8a6a4a',t:'#e8eef2'}},
 gente:[{id:908,nome:'Mountain Guide Albano',antes:"I've taken two hundred people over this pass. Lost none. Argued with all of them. Your turn.",fim:'Two hundred and one, and the first one who won the argument.',depois:'If the wind drops all at once, get low and wait. It comes back angry.',n:3},
  {id:915,nome:'Medical Student Íris',antes:"Dr. Anselmo sent me to check the shelter. He didn't say I couldn't battle on the way. He didn't say I could, either.",fim:"I'm not putting this in my report.",depois:"Frostbite starts in the fingers. Keep them moving. Doctor's orders. Student's orders.",n:2},
  {id:916,nome:'Knitter Balbina',antes:'Every scarf in Mount Stella came off these needles. I can knit and battle at the same time. Watch.',fim:'Dropped a stitch. Dropped the battle.',depois:"Here. Your neck looks cold. No, I won't take it back.",n:3}]});
ligaRota('r5','monte',['r5b','r5c'],[32,-37,-PI/2],[-17.2,4,PI/2]);

/* ---------- River Trail ---------- */
const O_R6={mus:'caminho',fundo:['musgo'],arv:[0,1,2,'p','f'],mata:[[0,1,2,'p']],relva:[5200,'#3f8a42','#8fd05f'],montes:['#e8f0f6','#9fb8b0','#7fa888']};
troco({id:'r6b',base:'r6',nome:'River Trail',sub:'The Falls',tab:'r6',niv:[29,33],o:O_R6,placa:'River Trail. Three waterfalls. The third one is the loud one.',pernas:5,itens:[['guia2',2],['caldo',2],['guia3',1,1]],agua:{perna:1,tab:'r6a'},desvio:{perna:3,tab:'r6ilha',item:'guia3',placa:'The islet. The river goes around it out of respect.'},
 gente:[{id:914,nome:'Rafter Evaristo',antes:"I rode a log down all three falls once. Once. Now I battle instead. It's safer. Usually.",fim:'Not safer today.',depois:'The log is still in Mondela. They put a plaque on it. It says "Don\'t".',n:2},
  {id:912,nome:'Birdwatcher Graça',antes:"Shh. There's a Chavim on that rock. It's been there an hour. If you scare it, we battle.",fim:'It flew off during the battle anyway.',depois:"An hour. A whole hour. It didn't even blink.",n:3},
  {id:915,nome:'Poetry Student Simão',antes:'I came to the river for inspiration. So far I have one line. It\'s "Water." Let me try a battle instead.',fim:'Second line: "I lost."',depois:"It's becoming a very sad poem. Baltasar will love it.",n:2}]});
troco({id:'r6c',base:'r6',nome:'River Trail',sub:'Watermill Bend',tab:'r6',niv:[30,34],o:O_R6,placa:'Watermill Bend. The river slows down here. So should you.',pernas:4,placaFim:'Mondela. Speak softly. Someone is always writing.',itens:[['guia2',3],['canja',1]],
 gente:[{id:916,nome:'Miller Deolinda',antes:"This wheel has turned since my grandmother's grandmother. It has seen better trainers than you. Prove it wrong.",fim:"The wheel is impressed. It doesn't show it.",depois:"Flour's in the sack by the door. Take a cup. You earned it.",n:3},
  {id:908,nome:'Wanderer Jacinto',antes:"I follow rivers. They always go somewhere, and they never ask where I'm from. You look like you ask questions.",fim:'No questions. Fair enough.',depois:"This one ends in Mondela, then the sea. I'll get there by autumn.",n:2},
  {id:911,nome:'Paper Boy Quim',antes:"I deliver poems. Folded, sealed, one per house. Nobody tips. Maybe you'll tip if I win.",fim:'No tip. Obviously.',depois:"Number twelve gets a love poem every day. From number fourteen. They've never spoken.",n:3}]});
ligaRota('r6','mondela',['r6b','r6c'],[-43.6,6,PI/2],[21.4,3,-PI/2]);

/* ---------- Fern Woods ---------- */
const O_R7={mus:'gruta',cam:'lilasC',luz:'fetos',fundo:['lilas'],arv:['fr','fv','fm','fo','gw','gv','gp','w','k'],mata:[['fr','fr','fr','fv','fv','fm','fm','fp','fo','fr','fv','fm','ft','ft','ft','ft','ft','fr','fv','gw','gp'],1.9],arb:['fh','fb'],ce:['#8a4a8e','#e6a0c4'],ac:['#8f9ee0','#b9c2e2'],relva:[4800,'#566aa6','#93a2d4'],montes:['#8a6a80','#9a7890','#7a6a9a']};
troco({id:'r7b',base:'r7',nome:'Fern Woods',sub:'The Clearing',tab:'r7',niv:[32,36],o:O_R7,placa:'Fern Woods. The path is the part with fewer ferns.',pernas:5,itens:[['guia3',1],['canja',1],['figa',1,1]],desvio:{perna:2,tab:'r7arvore',item:'rebucado',placa:'The old tree. It was here before the road. It will be here after.'},
 gente:[{id:908,nome:'Mushroom Hunter Aurélio',antes:'Step where I step. Half of these are dinner and half are a funeral. I know which is which. Mostly.',fim:"You stepped on a good one. I'll let it go.",depois:'The red ones with spots? Never. The brown ones? Also never. Just buy mushrooms.',n:3},
  {id:912,nome:'Lost Girl Clarinha',antes:"I'm not lost. I know exactly where I am. I'm in the woods. Battle me and stop looking worried!",fim:'Okay. A little lost.',depois:'The sea is that way. I can smell it. I think. Is that the sea?',n:2},
  {id:914,nome:'Woodcutter Hilário',antes:"I don't cut the old ones. Only what's already down. The woods notice who takes what. Let's see what you take.",fim:'You took the win. The woods noticed.',depois:"Leave the ferns alone, and the woods will leave you alone. That's the whole arrangement.",n:3}]});
troco({id:'r7c',base:'r7',nome:'Fern Woods',sub:'The Marsh',tab:'r7',niv:[33,37],o:O_R7,placa:'The Marsh. Boards over the wet parts. Mind the gaps.',pernas:4,placaFim:'Cape Ondaria. The biggest waves in the world, weather permitting.',itens:[['guia3',2],['canja',1]],agua:{perna:1,tab:'r7p'},
 gente:[{id:915,nome:'Biology Student Rute',antes:"There are sixty species in this marsh, and I've catalogued fifty-nine. The sixtieth bit me. I'm in a mood.",fim:'Fifty-nine and a loss. Wonderful week.',depois:"If you see something small, green and smug, that's the sixtieth. Tell it I said hello.",n:3},
  {id:911,nome:'Pond Catcher Mico',antes:"I'm not catching Ojiiduck. I'm catching Toadelly. There's a difference. One is warm. Want to see?",fim:'It burned my net. Again.',depois:"Don't pick them up with bare hands. I have the blisters to show for it.",n:2},
  {id:916,nome:'Herb Woman Zulmira',antes:"Fern root for the cough, marsh mint for the stomach, and a good battle for the nerves. I've run out of the first two.",fim:'My nerves feel better. My pride needs mint.',depois:"Chew this. No, don't ask what it is. Chew.",n:3}]});
ligaRota('r7','ondaria',['r7b','r7c'],[-57.6,8,PI/2],[20.4,2,-PI/2]);

/* ---------- Coast Road ---------- */
const O_R8={mus:'mar',luz:'mar',fundo:['areia'],arv:['m','k','t',2],mata:[['m','k',2],2.6],relva:[2200,'#8fa04a','#d8d080'],montes:0};
troco({id:'r8b',base:'r8',nome:'Coast Road',sub:'The Dunes',tab:'r8',niv:[37,41],o:O_R8,placa:'Coast Road, the dunes. The sand moves. The road tries to keep up.',pernas:5,itens:[['guia3',2],['canja',1]],agua:{perna:2,tab:'r8A'},desvio:{perna:3,tab:'r8arco',item:'guia3',placa:'The stone arch. At low tide you can walk right under it.'},
 gente:[{id:914,nome:'Kite Flyer Raimundo',antes:'The wind here could lift a house. It lifted my hat. And my other hat. Battle me before it takes my trousers.',fim:'At least I kept the trousers.',depois:"If you see two hats heading for Obela, they're mine.",n:2},
  {id:912,nome:'Shell Collector Mariana',antes:"Every shell on this beach, I've turned over. Twice. I'm looking for one that sings. Do your Stellamon sing?",fim:"They don't sing. They win.",depois:"The singing one washes up after storms. I'll be here.",n:3},
  {id:908,nome:'Fossil Hunter Leopoldo',antes:"Lena thinks she finds all the good bones. She finds the ones I point at. Don't tell her I said that. Battle?",fim:"Fine. Tell her. I don't care anymore.",depois:'The cliffs drop something new every winter. Mind your head.',n:3}]});
troco({id:'r8c',base:'r8',nome:'Coast Road',sub:'Castle Road',tab:'r8',niv:[38,42],o:O_R8,placa:'Castle Road. You can see the walls of Obela from the next rise.',pernas:4,placaFim:"Obela. It's always the Middle Ages on weekends.",itens:[['guia3',2],['canja',2]],
 gente:[{id:915,nome:'Squire Lopo',antes:"I'm a squire! Weekends only. The knight I serve sells insurance on weekdays. Have at thee!",fim:'I yield! Forsooth! Is that how you say it?',depois:"I get to hold the Cavalince. It's a wooden Cavalince. It still bit me.",n:2},
  {id:916,nome:'Chocolate Seller Benedita',antes:"Obela makes cups out of chocolate and fills them with cherry liquor. I sell the cups. I drink the liquor. Battle me while I'm brave.",fim:'The bravery wore off.',depois:'Take a cup. Empty. I told you, I drink the liquor.',n:3},
  {id:911,nome:'Page Martim',antes:"The Page at the gate says nobody gets into the forest hungry. I say nobody gets into OBELA without battling me. I'm his assistant.",fim:"He's going to be so disappointed in me.",depois:"He's not actually my boss. I just stand near him.",n:3}]});
ligaRota('r8','obela',['r8b','r8c'],[30,21.6,PI],[0,-17.4,0]);

/* ---------- Windmill Road ---------- */
const O_R9={mus:'caminho',fundo:['serra'],arv:['e','h','k','r','t',0,1,2],mata:[[0,2,4,1],2.3],relva:[4400,'#7a8a35','#d0c860'],montes:['#9aa860','#b0b870','#8fa060']};
troco({id:'r9b',base:'r9',nome:'Windmill Road',sub:'Wheat Fields',tab:'r9',niv:[41,45],o:O_R9,placa:"Windmill Road, the wheat fields. The capital is a day's walk. Or an hour, if you stop reading signs.",pernas:5,itens:[['guia3',2],['canja',2],['rebucado',1,1]],desvio:{perna:3,tab:'r9moinho',item:'guia3',placa:'The working mill. The miller grinds for the whole capital and thanks nobody.',casa:{c:'#f2ede0',t:'#3c5f8a'}},
 gente:[{id:914,nome:'Reaper Anacleto',antes:"Scythe in the morning, battles in the afternoon. It's afternoon. Lucky you.",fim:'Back to the scythe. It never beats me.',depois:"The wheat's late this year. Everything's been late since the song went quiet.",n:3},
  {id:912,nome:"Baker's Girl Pilar",antes:"I carry flour to Tagira twice a day. That's four trips past every trainer on this road. I've beaten all of them. Twice.",fim:'Well. Not all of them anymore.',depois:"Brites in Obela bakes better. Don't tell my mother I said it.",n:3},
  {id:908,nome:'Pilgrim Onofre',antes:"I'm walking to the Standing Stones. Barefoot. It was a promise. I regret the promise. Distract me.",fim:'Thank you. I forgot my feet for a whole minute.',depois:'Three more days. The stones had better be worth it.',n:3}]});
troco({id:'r9c',base:'r9',nome:'Windmill Road',sub:"The King's Highway",tab:'r9',niv:[42,46],o:O_R9,placa:"The King's Highway. Paved by a king who never walked it.",pernas:4,placaFim:'Tagira, capital of Stella. Mind the trams.',itens:[['guia3',3],['canja',2]],
 gente:[{id:915,nome:'Law Student Ricardina',antes:"Article nine of the road code says travelers must yield to faster travelers. I'm faster. I move that we battle.",fim:'Motion denied. By you. Rudely.',depois:"I'm appealing this. To whom, I don't know yet.",n:3},
  {id:916,nome:'Tram Driver Hermínia',antes:"Thirty years on the twenty-eight line. Brakes, bell, hill, repeat. On my day off I want something that doesn't run on rails.",fim:"That didn't run on rails. That ran me over.",depois:'Sit on the left side going up. Better view. Worse company.',n:3},
  {id:911,nome:'Messenger Dário',antes:"I have a letter for the capital, and it's urgent. It's been urgent for three days. One battle won't make it worse.",fim:'It made it worse.',depois:'If anyone asks, the road was flooded. All three days.',n:3}]});
ligaRota('r9','tagira',['r9b','r9c'],[47.6,17.4,-PI/2],[-55.4,6,PI/2]);

/* ---------- Golden Plains ---------- */
const O_R10=()=>{const Q=cala();return{mus:Q?'gruta':'almenda',luz:Q?'nevao':'seco',fundo:[Q?'cinza':'ouro'],arv:Q?['q','k']:['s','e','k'],mata:[Q?['q','q','k']:['s','s','s','e'],3.4],relva:[3800,Q?'#5a524a':'#b8902e',Q?'#8a7a68':'#f0d878'],montes:Q?['#6a6460','#5a5450','#7a7068']:['#d8b860','#c8a650','#e6cc7a']}};
troco({id:'r10b',base:'r10',nome:'Golden Plains',sub:'The Montado',tab:'r10',niv:[44,48],o:O_R10,placa:'Golden Plains, the cork oaks. Shade is rare. Share it.',pernas:5,itens:[['guia3',2],['canja',2],['broa',1,1]],desvio:{perna:2,tab:'r10monte',item:'rebucado',placa:'The lone hill. From the top you can see tomorrow\'s weather.'},
 gente:[{id:914,nome:'Cork Stripper Valdemar',antes:"Nine years between harvests. You learn to wait. I've been waiting for a trainer since nine this morning.",fim:'Nine years of patience, gone in a minute.',depois:"The tree doesn't mind the stripping. It minds being rushed.",n:3},
  {id:916,nome:'Singer Eufrásia',antes:'We sing slow here. One voice starts, the others follow a step behind. You fight like you sing fast.',fim:'Fast won. This once.',depois:"Come to the choir house in Almenda. Sit at the back. Don't hum.",n:3},
  {id:908,nome:'Cavalince Breeder Fausto',antes:"My Cavalince won't cross a field with a nervous trainer in it. They're looking at you. Let's settle them.",fim:"They've settled. I haven't.",depois:"That grey one likes you. It doesn't like anyone. Don't let it go to your head.",n:3}]});
troco({id:'r10c',base:'r10',nome:'Golden Plains',sub:'The Dam',tab:'r10',niv:[45,49],o:O_R10,placa:'The dam road. Almenda is past the white wall on the horizon.',pernas:4,placaFim:'Almenda. Whitewash, shade and the longest lunch in Stella.',itens:[['guia3',3],['canja',2]],
 gente:[{id:915,nome:'Surveyor Graciano',antes:"I'm measuring the plain. All of it. I'm on my fourth notebook. A battle counts as a break, legally.",fim:"Break's over. So is my streak.",depois:"It's flat. I could have told them that without the notebooks.",n:3},
  {id:912,nome:'Storker Watcher Benvinda',antes:"There's a nest on every pole from here to Almenda. I've named all the Storker. That one's Alberto. Don't upset Alberto.",fim:"Alberto saw that. He's embarrassed for me.",depois:"Alberto's been gone since the song stopped. I keep the name ready.",n:3},
  {id:914,nome:'Shepherd Belchior',antes:'A hundred Ameep and one Hounstar, and the Hounstar does all the thinking. I only do the battling.',fim:'The Hounstar would have done better.',depois:"He counts them at night. I've checked. He's never wrong.",n:3}]});
ligaRota('r10','almenda',['r10b','r10c'],[51.6,26,-PI/2],[-18.4,.6,PI/2]);

/* ---------- Salt Road ---------- */
const O_R11={mus:'algaria',luz:'mar',fundo:['areia'],arv:['m','s','k',4],mata:[['m',4,'t','k'],2.8],relva:[2600,'#a8a050','#e0d890'],montes:0};
troco({id:'r11b',base:'r11',nome:'Salt Road',sub:'The Salt Pans',tab:'r11',niv:[48,51],o:O_R11,placa:'Salt Road, the pans. White as snow and nothing like it.',pernas:5,itens:[['guia3',3],['canja',2],['louca',1,1]],desvio:{perna:3,tab:'r11sal',item:'guia3',placa:'The salt warehouse. Lick the wall if you don\'t believe it.',casa:{c:'#f6f3ea',t:'#c9642c'}},
 gente:[{id:914,nome:'Salt Raker Domingos',antes:'You rake, the sun does the rest. It leaves me a lot of time to think. Mostly I think about battles.',fim:'More time to think, then.',depois:"Take a pinch. It's better than the stuff in the shops. It's the same stuff, but still.",n:3},
  {id:912,nome:'Flaminker Counter Odete',antes:"Pink ones on the left pan, pinker ones on the right. I count them for the university. You're standing in my count.",fim:'Now I have to start again. And I lost.',depois:'Three hundred and twelve. Or three hundred and thirteen. One of them moved.',n:3},
  {id:911,nome:'Barefoot Runner Tino',antes:"First to the beach wins! I've already started! You can't catch me, so battle me instead!",fim:'You caught me. Unfair. You have Stellamon.',depois:"The sand's too hot after noon. I learned that today. On both feet.",n:3}]});
troco({id:'r11c',base:'r11',nome:'Salt Road',sub:'Beach Road',tab:'r11',niv:[49,52],o:O_R11,placa:'Beach Road. Algaria is where the road gives up and becomes sand.',pernas:4,placaFim:'Algaria Coast. Where the land runs out and nobody minds.',itens:[['guia3',3],['canja',3]],
 gente:[{id:908,nome:'Tourist Wilhelmina',antes:"I was told this country has four seasons. I've been here a month. I have seen one. Battle me. I need to do SOMETHING besides sweat.",fim:'Marvelous. I shall write home about losing.',depois:'Do you know where one buys a hat? A large one. Enormous.',n:3},
  {id:916,nome:'Fig Seller Assunção',antes:"Dried figs, almonds inside, a little honey. And if you don't buy, you battle. Those are the rules of this basket.",fim:"The basket has spoken. You're free to go.",depois:"Take three. One for now, one for the road, one for whoever you're trying to impress.",n:3},
  {id:915,nome:'Lifeguard Baltazar',antes:"No running, no diving, no battling on my beach. This isn't my beach yet. So.",fim:'Right. Rules are rules. Even when I lose.',depois:"Swim between the flags. The sea here looks friendly. It's lying.",n:3}]});
ligaRota('r11','algaria',['r11b','r11c'],[29,27.6,PI],[0,-10.6,0]);

/* ---------- Victory Road ---------- */
const O_VIT={mus:'serra',luz:'poente',fundo:['serra'],arv:['p','k'],mata:[['p','p','k'],2.5],relva:[4400,'#5f7a3e','#c0b060'],montes:['#6a6a80','#7a7a92','#8a8aa0']};
troco({id:'vitb',base:'vitoria',nome:'Victory Road',sub:'The Cave Mouth',tab:'vitoria',niv:[52,56],o:O_VIT,placa:'Victory Road, second stage. Nobody here is on their first try.',pernas:5,itens:[['guia3',3],['canja',3],['rebucado',1,1]],desvio:{perna:2,tab:'vitsala',item:'rebucado',placa:'A sealed chamber. Someone has been training in here for a very long time.'},forte:1,
 gente:[{id:908,nome:'Veteran Leandro',antes:"Eight Badges. Nine years ago. I got this far and turned back. I come here to see who doesn't.",fim:"You won't turn back. I can tell.",depois:"I'll be watching the final from the cheap seats. Make it worth the ticket.",n:4},
  {id:912,nome:'Ace Trainer Catarina',antes:"I beat every Gym twice, just to be sure. I'm still not sure. Let's find out together.",fim:"Now I'm sure. I'm not ready. You are.",depois:'Go on up. Tell the Nurse I said the tea was cold.',n:4},
  {id:914,nome:'Ace Trainer Rodrigo',antes:"Four doors up there, and a fifth one nobody talks about. You don't get to the first without getting past me.",fim:'Past me, then. Like the rest of them this week.',depois:"The fourth one hides. That's all I'll say.",n:4}]});
troco({id:'vitc',base:'vitoria',nome:'Victory Road',sub:'The Ridge',tab:'vitoria',niv:[53,57],o:O_VIT,placa:'The Ridge. Star Summit is the lit building at the top. Breathe.',pernas:4,placaFim:"Star Summit. Heal up. There's no door back once the first one closes.",itens:[['guia3',4],['canja',3]],forte:1,
 gente:[{id:915,nome:'League Scout Amélia',antes:"The League pays me to watch this road and write down names. I haven't written yours yet. Give me a reason.",fim:"That's a reason. Underlined twice.",depois:"I put a star next to it. I don't do that often.",n:4},
  {id:916,nome:'Old Champion Guiomar',antes:"I held that title for one summer, thirty years ago. One summer is enough. It's also not nearly enough. Show me yours.",fim:'There it is. I remember that look.',depois:'Hold it lightly, child. It leaves either way.',n:5},
  {id:911,nome:'Rival Fan Beto',antes:"André said he'd sign my cap if I slowed you down! I'm slowing you down! Is this slow enough?",fim:"He's not going to sign the cap.",depois:'Can YOU sign the cap? Just in case you win.',n:3}]});
ligaRota('vitoria','liga',['vitb','vitc'],[0,-40,0],[0,17,PI]);

/* ---------- rotas das ilhas e de Monsara: uma volta de dois troços que sai pela estrada de chegada e volta pelo outro lado, com treinadores fortes ---------- */
const ILH={nineisles:['ni_a','ni_b','Crater Trail','East: Crater Trail. Strong trainers. They moved here for the quiet and regret it.',[1,3.6,18,'terra']],verdana:['ve_a','ve_b','Levada Walk','East: Levada Walk. Strong trainers, steep drops, excellent views of both.',[-.6,2.4,19,'calc']],monsara:['mo_a','mo_b','Border Road','East: Border Road. Strong trainers. The other country is that way. They are also strong.']};
const ilhaR=m=>{const T=ILH[m.id];if(!T)return;m.area(3,15.6,25.4,19.2).area(-25.4,15.6,-3,19.2);m.cam(ret(2.4,16.7,25.4,18.3),'terra').cam(ret(-25.4,16.7,-2.4,18.3),'terra');const A=TROCOS.find(t=>t.id==T[0]),B=TROCOS.find(t=>t.id==T[1]);
 m.vai(23.2,15.6,25.6,19.2,A.id,A._ent[0],A._ent[1],PI);m.vai(-25.6,15.6,-23.2,19.2,B.id,B._sai[0],B._sai[1],0);m.placa(6.4,19.6,T[3]);
 /* a rua principal também dá para as rotas: leste para a primeira, oeste para o fim da última */
 if(T[4]){const[z0,z1,xe,ch]=T[4];m.area(xe-1.5,z0-.5,25.6,z1+.5).area(-25.6,z0-.5,-xe+1.5,z1+.5);m.cam(ret(xe-2.4,z0,25.6,z1),ch).cam(ret(-25.6,z0,-xe+2.4,z1),ch);m.vai(23.4,z0-.5,25.8,z1+.5,A.id,A._ent[0],A._ent[1],PI);m.vai(-25.8,z0-.5,-23.4,z1+.5,B.id,B._sai[0],B._sai[1],0);m.placa(xe-1,z1+1,`East: ${T[2]}. Strong trainers.`);m.placa(-xe+1,z1+1,`West: ${T[2]}, the far end.`)}m.placa(-6.4,19.6,`West: ${T[2]}, the far end.`)};
const ilhaT=(k,a,b)=>{a.de=[k,21.6,17.5,-PI/2];a.para=[b.id,b._ent[0],b._ent[1],PI];b.de=[a.id,a._sai[0],a._sai[1],0];b.para=[k,-21.6,17.5,PI/2]};
ilhaT('nineisles',troco({id:'ni_a',base:'nineisles',nome:'Crater Trail',sub:'The Rim',tab:'ilhas',niv:[60,63],forte:2,o:O_R8,placa:'Crater Trail, the rim. The ground is warm. That is normal here. Mostly.',pernas:5,itens:[['guia3',4],['canja',3],['cafe',2,1]],agua:{perna:2,tab:'lagoa'},
 gente:[{id:914,nome:'Tea Grower Belmiro',antes:"The only tea grown in all of Stella grows on this slope. I've guarded it from Calex for thirty years. You're taller than a Calex. Same rules.",fim:'Thirty years. Never lost to a Calex.',depois:"Take a leaf. Chew it. No, don't swallow it. Why does everybody swallow it?",n:5,eq:[39,3,78,130,181]},
  {id:912,nome:'Volcano Student Íris',antes:"I measure the crater every morning. It's four millimeters wider than last year. I need to stop thinking about that. Battle me.",fim:'Still four millimeters. Still thinking about it.',depois:"It's fine. It's a very slow volcano. Probably.",n:5,eq:[63,40,168,140,167]},
  {id:915,nome:'Jetale Spotter Germano',antes:"See that tower? I sit in it and shout when a Jetale goes by. Nobody's hunted one in fifty years. I just like shouting. HEY! BATTLE!",fim:'THERE SHE BLOWS! No. That was me, losing.',depois:'Two Sardigon this morning, heading west. I shouted. They ignored me.',n:5,eq:[48,46,142,90,94]}]}),
 troco({id:'ni_b',base:'nineisles',nome:'Crater Trail',sub:'Hot Springs',tab:'ilhas',niv:[61,64],forte:3,o:O_R8,placa:'Crater Trail, the hot springs. Stew is cooked underground here. Dig carefully.',pernas:4,itens:[['guia3',4],['canja',3]],
 gente:[{id:916,nome:'Stew Keeper Natália',antes:"There are six pots buried along this path, and they've been cooking since dawn. If you step on one, I will know. Battle first, apologize later.",fim:'The stew forgives you. I need a minute.',depois:'Come back at one. Bring bread. Bring your own spoon.',n:5,eq:[39,121,167,118,78]},
  {id:908,nome:'Retired Champion Honório',antes:"I won the League before your mother was born. Then I came here to grow pineapples. The pineapples take eighteen months. I have a great deal of patience and a team that doesn't.",fim:'Hm. Faster than the pineapples.',depois:"You stand like somebody who has stopped being afraid of losing. Keep that. It's rarer than Badges.",n:6,eq:[145,130,15,6,97,87]}]}));
ilhaT('verdana',troco({id:'ve_a',base:'verdana',nome:'Levada Walk',sub:'The Water Channel',tab:'verdana',niv:[60,63],forte:2,o:O_R11,placa:'Levada Walk. Follow the water. The water knows the way down. You go up.',pernas:5,itens:[['guia3',4],['canja',3],['filigrana',1,1]],
 gente:[{id:913,nome:'Flower Seller Dulce',antes:"Strelitzia, orchid, hydrangea, and a Stellamon team I raised between the buckets. Which would you like to see first? Too slow. The team.",fim:'Take a flower anyway. You earned the big one.',depois:'The blue ones change color with the soil. So do the Stellamon. Nobody believes me.',n:5,eq:[48,3,78,55,130]},
  {id:911,nome:'Basket Sled Driver Zeca',antes:"Two men, one wicker basket, a very steep street, and no brakes. That's my job. You think a battle scares me?",fim:'That was scarier than the hill.',depois:"Want a ride down? It's only terrifying for the first four minutes. It lasts four minutes.",n:5,eq:[114,116,186,49,185]},
  {id:916,nome:'Embroidery Master Graciete',antes:"Forty thousand stitches in one tablecloth. My eyes are gone, my back is gone, and my Stellamon have never lost on this path. Sit down. This won't take long.",fim:'Forty thousand and one. I miscounted.',depois:"Your collar's crooked. Come here. There. Now you look like a Champion.",n:5,eq:[121,118,142,97,29]}]}),
 troco({id:'ve_b',base:'verdana',nome:'Levada Walk',sub:'Laurel Forest',tab:'verdana',niv:[61,64],forte:3,o:O_R7,placa:'Laurel Forest. These trees are older than the map. Whisper.',pernas:4,itens:[['guia3',4],['canja',3]],
 gente:[{id:915,nome:'Forest Warden Simão',antes:"Shh. This forest was here before people were. I keep it quiet. You've been crunching leaves for ten minutes. We settle this quietly.",fim:'...Well fought. Quietly.',depois:"If the fog comes down, stand still and wait. The path comes back. It always comes back.",n:5,eq:[92,164,181,130,60]},
  {id:912,nome:'Wine Taster Leonor',antes:"The wine here crossed the sea twice in a ship before anyone drank it. It came back better. So did I. I've battled on four continents. Let's see what this island grows.",fim:'Complex. Surprising finish. I lost.',depois:'Seventy years in a barrel and it still tastes like burnt sugar. Some things only get better. Not my knees.',n:6,eq:[9,145,78,97,48,185]}]}));
ilhaT('monsara',troco({id:'mo_a',base:'monsara',nome:'Border Road',sub:'Cork Oaks',tab:'monsara',niv:[60,63],forte:2,o:O_R9,placa:'Border Road. Cork oaks on both sides. The numbers on the trunks are the year they were last peeled.',pernas:5,itens:[['guia3',4],['canja',3],['canela',2,1]],
 gente:[{id:914,nome:'Cork Cutter Arlindo',antes:"You take the bark, you wait nine years, you take it again. One bad cut and the tree remembers. I've never made a bad cut. I don't make them in battle, either.",fim:'A clean cut. Yours, not mine.',depois:'This one says 7. Next harvest, I\'ll be eighty-one. I\'ve asked the tree to hurry.',n:5,eq:[78,168,130,110,39]},
  {id:915,nome:'Border Guard Fausto',antes:"Halt! Papers! ...I'm joking. There hasn't been a border post here in thirty years. They forgot to tell me, and I forgot to leave. Battle?",fim:'You may pass. You could always pass.',depois:"The other side looks exactly like this side. I've checked. Many times.",n:5,eq:[187,114,6,51,161]},
  {id:913,nome:'Shepherdess Inácia',antes:"My Ameep have bells so I can find them. My Stellamon have bells so YOU can hear them coming. It seems only fair.",fim:'The bells stopped. That is never a good sign.',depois:"You sing while you walk, here. Slow songs, a lot of voices, nobody in a hurry. You should try it. You walk too fast.",n:5,eq:[130,3,181,73,163]}]}),
 troco({id:'mo_b',base:'monsara',nome:'Border Road',sub:'The Standing Stones',tab:'monsara',niv:[61,64],forte:3,o:O_R4,placa:'The Standing Stones. Seven thousand years old. Please do not lean.',pernas:4,itens:[['guia3',4],['canja',3]],
 gente:[{id:916,nome:'Stargazer Felismina',antes:"This is the darkest sky in the country. You can see every star there is. And one that wasn't there last year. I'll tell you about it if you win.",fim:"It's over Cova. Low, and very patient. That's all I know.",depois:'Lie down on the stone. Look up. Stay until you feel small. It helps.',n:5,eq:[92,145,121,42,62]},
  {id:908,nome:'Old Knight Dom Rodrigo',antes:"Sir Jorge fights the dragon in the square for the children. I held this road for twenty-five years, for nobody. Draw, Champion. I've been waiting for someone worth it.",fim:'At last. Thank you.',depois:"Tell Jorge I said the dragon deserves better. He'll know who it's from.",n:6,eq:[87,159,185,97,71,3]}]}));
