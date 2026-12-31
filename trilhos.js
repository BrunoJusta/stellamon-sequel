/* Pontos de passagem em coordenadas do mapa. Cada linha é um caminho
   contínuo. As travessias de água e mudanças de piso dividem a linha. */
const Trilhos=(()=>{
 const rotas={
  vitoria:[[[0,32],[.55,23],[-.42,16],[.2,11],[6,10.7],[14,11.4],[19,11],[18.65,4],[19.4,-5],[18.8,-11],[10,-10.65],[1,-11.3],[-8,-10.8],[-16,-11.1],[-15.6,-18],[-16.45,-26],[-16,-33],[-8,-32.6],[0,-33],[0,-42]]],
  cume:[[[0,34],[-.33,26],[.47,17],[-.19,7],[8,7.2],[15,6.45],[18.8,6.8],[18.4,0],[19.13,-9],[18.8,-19],[9,-18.68],[1,-19.4],[-8.2,-19],[-7.85,-27],[-8.5,-35],[-8,-43],[-8.2,-50]]],
  bosque:[[[26,0],[15,.18],[7,-.35],[-2,.5],[-9.6,0],[-9.2,-7],[-10,-14],[-9.6,-20],[-9,-24]]],
  r1:[[[-6,.5],[1,.5],[6,.02],[10,.42],[14,1.14],[18,.45],[22.8,.12],[23.9,-3],[22.6,-7.3],[23.7,-12],[24.4,-16.2],[22.3,-21],[22.9,-26.4],[26,-28.5],[30,-28],[35,-27.5],[40,-28.7],[45,-27.1],[51,-28],[58,-28]]],
  r2:[[[0,34],[0,28],[-1.1,24],[.64,18],[-.82,13],[.4,7],[5,6.12],[11,7.44],[16,5.77],[21,6.28],[21.5,2],[19.9,-3],[20.7,-8],[20.5,-13],[20.5,-20],[19.8,-24],[20.5,-29],[20.5,-34]],
      [[-5,-8.6],[0,-8.5],[5,-9.6],[11,-8.1],[15,-8.9],[20.6,-8.6]]],
  r3:[[[-6,0],[1,.05],[6,-.72],[12,.58],[16,-.3],[17,3.8],[15.4,8],[16,12],[22,12.24],[28,10.93],[33,12.5],[39,11.86],[42,10.3],[43.2,6],[41.4,0],[42.75,-6],[41.9,-10.7],[46,-10.6],[52,-9.35],[58,-10.2],[64,-10.1]]],
  r4:[[[-6,.5],[.5,.5],[5,-.05],[10,.9],[15,.08],[20.8,1.12],[22,-3.3],[20.6,-8],[21.6,-12],[20.7,-17],[22.7,-22.3],[20.5,-27.4],[24,-28.5],[31,-27.4],[37,-28.55],[43,-27.6],[50,-27.8]]],
  r5:[[[-6,.5],[1,.5],[5,-.2],[10,1.35],[15,.15],[16,-4],[14.5,-9],[16,-15],[15,-20],[11,-22],[5,-20.4],[-1.5,-21.6],[-.49,-27],[-2,-32],[-1,-37],[4,-37.4],[11,-36.38],[18,-38],[24,-36.26],[31,-37],[38,-37]]],
  r6:[[[0,-38],[0,-32],[.8,-28],[-.9,-22],[.72,-17],[-.5,-12.1],[-6,-13.7],[-12,-11.9],[-18.6,-13.3],[-20.45,-8],[-18.84,-2],[-19.8,5.65],[-25,6.66],[-31,5.14],[-36,6.78],[-43,6],[-50,6]]],
  r7:[[[8,.4],[0,.4],[-6,-.14],[-12,.88],[-17.85,.35],[-16.9,-6],[-18.01,-11],[-17,-17.35],[-22,-16.6],[-28,-17.8],[-33,-16.84],[-37.8,-17.29],[-36.86,-11],[-38,-5],[-36.88,.5],[-37.7,6.6],[-40,7.8]],
      [[-39.6,7.74],[-44,7.1],[-50,8.35],[-56,7.76],[-64,7.8]]],
  r8:[[[0,-38],[0,-32],[-1.04,-27],[.6,-23],[0,-18.6]],
      [[0,-5.6],[.26,-1],[1.2,1.8],[6,1],[11,2.4],[18,.83],[24,2.25],[30,1],[31,6],[29.24,11],[30.9,17],[30.1,23],[30.1,28]]],
  r9:[[[-6,.5],[1,.5],[5,1.34],[10,-.44],[16,1.14],[19.6,.33],[18.38,6],[20.3,12],[18.8,17.4],[24,18.1],[29,16.45],[36,18.37],[42,16.84],[48,17.4],[54,17.4]]],
  r10:[[[-6,.3],[1,.3],[7,-.99],[14,1.26],[20,-.61],[24.72,.4],[26,5],[23.97,12],[25.98,18],[24.29,25.86],[29,26.77],[35,24.76],[42,26.86],[48,25.54],[54,26],[58,26]]],
  r11:[[[0,-22],[0,-16],[.99,-11],[-1.14,-5],[.42,1.9],[6,3],[12,1.2],[18,3.17],[24,1.28],[29,2.3],[28,9],[30,15],[28.13,21],[29,28],[29,34]]]
 };
 const ativo=Patrimonio.ativo&&!new URLSearchParams(location.search).has('semTrilhos');
 function desenha(m){
   if(!ativo||!rotas[m.id])return false;
   const rand=rngT('trilho-'+m.id);
   m._trilhos=rotas[m.id].map((p,j)=>{
     const curva=new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(x,0,z)));
     const linha=curva.getSpacedPoints(Math.ceil(curva.getLength()/.53)).map(v=>[v.x,v.z]);
     const piso=m.id==='vitoria'?'xisto':m.id==='r7'?(j?'areia':'lilasC'):'terra';
     const sh=fita(linha,j&&m.id==='r2'?.89:1.04,rand);
     sh._org=1;sh._trilho=true;m.cam(sh,piso);return linha;
   });
   return true;
 }
 // Os geradores de troços e ilhas têm larguras e pisos próprios.
 function percurso(m,P,piso){
   const pontos=[[0,6],...P,[P.at(-1)[0],P.at(-1)[1]-6]];
   const linha=curva(pontos,3),R=rngT('piso-'+m.id);
   const sh=fita(linha,1.24,R);
   sh._org=1;m.cam(sh,piso);
   m.duro=(x,z)=>linha.some(([u,v])=>(x-u)**2+(z-v)**2<2.1);
 }
 function margens(m){
   if(!m._faixas)return;
   const original=!!rotas[m.id]&&!!m._trilhos;
   if(!original)m._trilhos=m._faixas.map(([L])=>L);
   // Pesquisa local para cortar relva só na faixa percorrida.
   const zonas=new Map(),rand=rngT('margem-'+m.id);
   const corPedra=/^r5|^cume/.test(m.id)?['#ccd9dc','#8f9dad']:['#c19968','#bd875d','#e3c69d'];
   const frio=/^r5|^cume/.test(m.id)||m.luz?.startsWith('gruta'),flor=m.id==='r7'?'#ff8bdf':m.id==='r4'?'#ff9b27':'#fff4c2';
   for(const [L,w,piso] of m._faixas)for(let i=0;i<L.length;i++){
     const [x,z]=L[i],a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)];
     const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;
     for(let u=Math.floor(x-1.6);u<=x+1.6;u++)for(let v=Math.floor(z-1.6);v<=z+1.6;v++){
       const k=u*1024+v;if(!zonas.has(k))zonas.set(k,[]);zonas.get(k).push(L[i]);
     }
     if(!m.livre(x,z)||m.nada(x,z)||m._ag?.some(([u,v])=>z>u-.4&&z<v+.4)||m.id==='r2'&&z<-13&&z>-21)continue;
     const s=rand()<.5?1:-1,r=s*w*(.87+.47*rand());
     const px=x-dz/l*r,pz=z+dx/l*r;
     if(!m.livre(px,pz)||m.nada(px,pz)||m._semArv?.some(([a,b,c,d])=>px>a&&px<c&&pz>b&&pz<d))continue;
     if(rand()<.52){
       const g=mesh(new T.IcosahedronGeometry(.042+.088*rand(),0),cor(corPedra[Math.floor(rand()*corPedra.length)]),px,.023,pz,m.g);
       g.scale.set(1.47,.38,.78);g.rotation.y=rand()*6.28;
     }
     if(rand()>.16||frio||!["lilasC","terra"].includes(piso)||m.id==='r8'||m.id==='r11')continue;
     for(let j=0;j<4;j++){
       const X=px-s*dz/l*.47+rand()*.56-.28,Z=pz+s*dx/l*.47+rand()*.56-.28;
       const h=.12+.1*rand();
       const f=mesh(new T.IcosahedronGeometry(.104,0),cor(j%2?'#708d37':'#508943'),X,h*.43,Z,m.g);
       f.scale.set(1.25,h*5,.7);f.rotation.y=rand()*6;
       if(j<3)mesh(new T.IcosahedronGeometry(.057,0),cor(j?flor:'#ffbe24'),X,h,Z,m.g);
     }
   }
   if(original)m.duro=(x,z)=>m.nada(x,z)||m.id==='bosque'&&Math.hypot(x+7,z+26.6)<4.8||m.id==='cume'&&Math.hypot(x+6,z+52.6)<5.6||!!zonas.get(Math.floor(x)*1024+Math.floor(z))?.some(([u,v])=>(x-u)**2+(z-v)**2<1.46);
 }
 // Pequena variação de altura na transição entre mato e relva.
 function mato(m,e,im,pts){
   if(!ativo||!/^r[0-9]/.test(m.id))return;
   const a=new T.Matrix4(),v=new T.Vector3();
   pts.forEach(([x,,z],i)=>{
     const borda=Math.max(Math.abs((x-e.cx)/e.rx),Math.abs((z-e.cz)/e.rz));
     const onda=.14*Math.sin(x*2+z)+.11*Math.sin(z*1.7-x*.59);
     const k=1-Math.max(0,Math.min(.62,(borda-.69+onda)*1.51));
     im.getMatrixAt(i,a);a.scale(v.set(1,k,1));im.setMatrixAt(i,a);
   });
   im.instanceMatrix.needsUpdate=true;
 }
 function mini(m){
   if(!m._trilhos)return '';
   return m._trilhos.map(L=>{
     const linha=L.filter((p,i)=>!(i%2)||i===L.length-1)
       .map(([x,z])=>x.toFixed(2)+','+z.toFixed(2)).join(' ');
     return `<polyline points="${linha}" stroke="#f4d797" stroke-width="1.97" fill="none" stroke-linejoin="round"/>`;
   }).join('');
 }
 return {ativo,percurso,desenha,margens,mato,mini};
})();
