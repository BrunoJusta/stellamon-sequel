/* Vegetação e afloramentos. Só a apresentação usa estas sementes. */
const Natureza=(()=>{
 const ativo=Patrimonio.ativo&&!new URLSearchParams(location.search).has('semNatureza');
 const exterior=m=>ativo&&m._f&&!m.dentro&&!m.semFecho&&m.areas.length&&!/^mar\d/.test(m.id);
 function copas(m,k,im){
   if(!im||!exterior(m)||!['0','1','2','p','n','c','m','s'].includes(k))return;
   const R=rngT('copas'+m.id+k),mat=new T.Matrix4(),esc=new T.Vector3(),c=new T.Color();
   m.arv[k].forEach(([x,z],i)=>{
     const livre=m.livre(x,z),r=R(),a=livre?.06:.22;
     im.getMatrixAt(i,mat);
     mat.scale(esc.set(1+a*(2*r-1),1+a*(R()*2.2-1),1+a*(R()*2-1)));
     im.setMatrixAt(i,mat);
     im.setColorAt(i,c.setRGB(.73+.34*r,.83+.17*R(),.99-.29*r));
   });
   im.computeBoundingSphere();
 }
 // Construção em triângulos, com a cor integrada nos vértices.
 function modelo(){
   const p=[],cores=[],c=new T.Color();
   function tri(a,b,d,tom,l=1){
     p.push(...a,...b,...d);c.set(tom).multiplyScalar(l);
     for(let i=0;i<3;i++)cores.push(c.r,c.g,c.b);
   }
   function fim(){
     const g=new T.BufferGeometry();
     g.setAttribute('position',new T.Float32BufferAttribute(p,3));
     g.setAttribute('color',new T.Float32BufferAttribute(cores,3));
     g.computeVertexNormals();return g;
   }
   return {tri,fim};
 }
 function lote(m,g,lista,ventoLeve=false){
   if(!lista.length){g.dispose();return}
   const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96});
   if(ventoLeve)vento(mat,.028);
   tapa(mat);// as rochas e os tufos também se afastam quando tapam o jogador ou um plano de filme
   const im=new T.InstancedMesh(g,mat,lista.length),matriz=new T.Matrix4(),esc=new T.Vector3();
   lista.forEach(([x,y,z,a,w,h,d],i)=>{
     matriz.makeRotationY(a).scale(esc.set(w,h,d)).setPosition(x,y,z);
     im.setMatrixAt(i,matriz);
   });
   im.receiveShadow=true;m.g.add(im);
 }
 function ervas(tipo,flor){
   const {tri,fim}=modelo(),R=sem(125),seca=tipo==='areia'||tipo==='ouro',frio=tipo==='neve';
   const folhas=frio?['#498282','#75a7a4','#b9dada']:seca?['#92a344','#d8bc5c','#adc563']:
     tipo==='lilas'?['#276570','#5d9c9b','#8574be']:['#20724b','#53983c','#98c843'];
   for(let i=0;i<22;i++){
     const a=i*2.4,r=.08+R()*.23,l=.15+R()*.39,h=.16+R()*.36,w=seca?.023:.056;
     const pt=(d,y,b=0)=>[(r+d)*Math.cos(a)-b*Math.sin(a),y,(r+d)*Math.sin(a)+b*Math.cos(a)];
     const raiz=pt(0,-.045),u=pt(l*.47,h*.75,w),v=pt(l*.47,h*.75,-w),ponta=pt(l,h*(seca?1.35:.89));
     tri(raiz,u,v,folhas[i%3],.66);tri(v,u,ponta,folhas[i%3]);
     if(!seca&&!frio&&i%3===0)for(let j=1;j<=4;j++)for(const s of [-1,1]){
       const f=j*.16;
       tri(pt(l*f,h*f*1.14),pt(l*(f+.16),h*(f+.16)*1.14),pt(l*(f+.27),h*(f+.1),s*.145*(1-f)),folhas[1+j%2]);
     }
   }
   if(flor)for(let i=0;i<7;i++){
     const x=R()*.69-.345,z=R()*.66-.33,h=.31+R()*.32;
     tri([x-.017,0,z],[x+.017,0,z],[x,h,z],folhas[0]);
     const petala=(a,r)=>[x+r*Math.cos(a),h+r*.52+Math.sin(a)*r*.44,z+r*Math.sin(a)];
     for(let j=0;j<5;j++){
       const a=j*1.257;
       tri([x,h,z],petala(a-.49,.079),petala(a+.49,.079),i%3?flor:'#ffcc44');
       tri([x,h+.045,z],petala(a-.64,.034),petala(a+.64,.034),'#ff9627');
     }
   }
   return fim();
 }
 // Secções irregulares sobrepostas dão continuidade às camadas da pedra.
 function rocha(tipo,seed){
   const {tri,fim}=modelo(),R=sem(seed),n=8;
   const tons=tipo==='areia'?['#996c51','#bb855f','#d7976b','#e6b781','#d5ba78']:
     tipo==='neve'?['#556981','#70879a','#91a3b6','#b0c1d5','#f9ffff']:
     tipo==='lilas'?['#443559','#625384','#7e7397','#9687ad','#63978b']:
     ['#56535a','#776e6a','#968e80','#b2ab97','#81a24a'];
   const lados=Array.from({length:n},(_,i)=>[i*6.283/n+R()*.31,.64+R()*.49,R()*.22]);
   let ant;
   for(const [y,r,k] of [[-.46,1.21,0],[.21,1,1],[.28,.94,0],[.32,.97,2],[.72,.8,2],[.84,.77,3],[.96,.5,4]]){
     const anel=lados.map(([a,l,h])=>[Math.cos(a)*r*l+y*.29,y+h+.28*Math.cos(a)*y,Math.sin(a)*r*l+.18*y]);
     if(ant)for(let i=0;i<n;i++){
       const j=(i+1)%n,f=.78+R()*.28;
       tri(ant[i],anel[i],anel[j],tons[k],f);tri(ant[i],anel[j],ant[j],tons[k],f*.94);
     }
     ant=anel;
   }
   for(let i=0;i<n;i++)tri(ant[i],[.34,1.18,.18],ant[(i+1)%n],tons[4],.9+R()*.14);
   return fim();
 }
 function decorar(m){
   if(!exterior(m))return;
   const tipo=m._f[0]||'relva',praia=tipo.startsWith('areia'),frio=tipo==='neve',serra=frio||tipo==='serra';
   const R=rngT('flora-'+m.id),tapete=[],flores=[],pedras=[],altos=[],longe=[];
   const terra=(x,z)=>!m.nada(x,z)&&!m._ag?.some(([a,b])=>z>a-.4&&z<b+.4)
     &&!m._semArv?.some(([a,b,c,d])=>x>a&&x<c&&z>b&&z<d);
   const altura=(x,z)=>m.alt?.(x,z)||0;
   const piso=(x,z)=>m.duro?.(x,z)||m.erva.some(e=>e.on(x,z))||m._trilhos?.some(l=>l.some(([a,b])=>(x-a)**2+(z-b)**2<2.1));
   const locais=Object.entries(m.arv).filter(([k])=>['0','1','2','3','4','p','n','k','m','b','s','h','c','fr','j'].includes(k)).flatMap(([,a])=>a);
   const passo=Math.max(1,locais.length/(TOQUE?155:295));
   for(let i=0;i<locais.length;i+=passo){
     const [a,b]=locais[Math.floor(i)];
     if(R()<.22)continue;
     const f=R()<.43;
     for(let j=0;j<3;j++){
       const x=a+(R()-.5)*1.97,z=b+(R()-.5)*1.97;
       if(!terra(x,z)||m.livre(x,z)&&(!m.duro&&!m._trilhos||piso(x,z)))continue;
       const s=.45+R()*.72;
       if(j===2||frio&&j===1)pedras.push([x,altura(x,z),z,R()*6,s*.38,s*.24,s*.31]);
       else (f&&!frio&&j===0?flores:tapete).push([x,altura(x,z),z,R()*6,s,s*(frio?.67:1),s]);
     }
   }
   // Clareiras entre a orla das árvores e os trilhos, sem ocupar a erva de encontros.
   if(/^r[0-9]/.test(m.id)){
     const borda=rngT('borda-'+m.id);
     for(const [a,b] of locais){
       if(borda()<.31||flores.length+tapete.length>(TOQUE?320:640))continue;
       const x=a+6*borda()-3,z=b+6*borda()-3;
       if(!m.livre(x,z)||!terra(x,z)||piso(x,z))continue;
       if(m.placas.some(p=>Math.hypot(x-p.x,z-p.z)<1))continue;
       for(let j=0;j<3;j++){
         const px=x+borda()-.5,pz=z+borda()-.5;
         if(!terra(px,pz)||piso(px,pz))continue;
         const w=.43+borda()*.52;
         (frio?pedras:j?tapete:flores).push([px,altura(px,pz),pz,6*borda(),w*.87,w*(frio?.28:.72),w*.61]);
       }
     }
   }
   // Cordões descontínuos no exterior, sempre para lá da continuação das saídas.
   const portas=m.portas.filter(p=>p.x0!=null);
   const aberto=(x,z,r)=>portas.every(p=>{
     const dx=Math.abs(x-(p.x0+p.x1)/2),dz=Math.abs(z-(p.z0+p.z1)/2);
     return (p.x1-p.x0>p.z1-p.z0?dx:dz)>6+r||Math.max(dx,dz)>24+r;
   });
   const blocos=new Set();
   for(const [a,b] of locais){
     const x=a+R()*12-6,z=b-3-R()*11,k=Math.floor(x/5)+','+Math.floor(z/5);
     if(blocos.has(k)||!terra(x,z)||!aberto(x,z,3)||m.dist(x,z)<4.4)continue;
     if([5,10,15].some(d=>m.livre(x,z-d)))continue;
     blocos.add(k);
     const alto=serra?3.4:praia?1.95:1.55;
     for(let j=0;j<3;j++){
       const px=x+j*1.38-1.38,pz=z+R()*1.5;
       if(!terra(px,pz)||m.dist(px,pz)<3.1)continue;
       altos.push([px,altura(px,pz)-.18,pz,R()*6,1.4+R(),alto*(.44+R()*.77),1.4+R()]);
     }
     if(altos.length>105)break;
   }
   if(!serra&&!m.aguas?.length&&!m._ag?.length){
     let norte=Infinity,esq=Infinity,dir=-Infinity;
     for(const a of m.areas){
       const r=a.length===3?a[2]:0;
       norte=Math.min(norte,a[1]-r);esq=Math.min(esq,a[0]-r);dir=Math.max(dir,r?a[0]+r:a[2]);
     }
     for(let x=esq-28;x<dir+30;x+=5+R()*6){
       const z=norte-28-R()*14;
       longe.push([x,-.75,z,R()*6,8+R()*6,(praia?2.75:4.7)*(.62+R()),8]);
     }
   }
   lote(m,ervas(tipo),tapete,true);
   lote(m,ervas(tipo,praia?'#ff8086':tipo==='lilas'?'#ff86df':tipo==='serra'?'#bb91ef':'#fff8df'),flores,true);
   lote(m,rocha(tipo,812),pedras);
   lote(m,rocha(tipo,313),altos);
   lote(m,rocha(tipo,119),longe);
 }
 return {decorar,copas};
})();
