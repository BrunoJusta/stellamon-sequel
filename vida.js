/* Ciclo de doze minutos de jogo. A noite narrativa tem prioridade. */
const Vida=(()=>{
 const reduz=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const fase=()=>J.fl.noite?3:Math.floor((J.tp||0)/180)%4;
 const local=id=>!!(SITIO[id]||id.endsWith('_b')||VILAS[id]);
 function rotina(n,j,dt,bate){
   if(!n.civil||n.tr||n.q||n.pose||n.ronda||MAPA.dentro||!local(MAPA.id))return false;
   const a=n.a,t=J.tp||0,f=fase();
   if(Math.hypot(j.x-a.x,j.z-a.z)<1.9){a.v=0;return true}
   if(n.horario!==f){
     n.horario=f;
     const ang=n.id*2.39+n.x*.54+f*1.78;
     n.destino=[n.x,n.z];
     // Percursos curtos de ida e volta à posição de origem. Nunca atravessar portas.
     for(let i=1;i<=(f===3?0:10);i++){
       const x=n.x+Math.sin(ang)*i*.25,z=n.z+Math.cos(ang)*i*.25;
       if(bate(x,z,.35,n)||!MAPA.livre(x,z)||MAPA.portas.some(p=>p.r?Math.hypot(x-p.x,z-p.z)<1.45:x>p.x0-1&&x<p.x1+1&&z>p.z0-1&&z<p.z1+1))break;
       n.destino=[x,z];
     }
     n.regresso=true;
   }
   const [x,z]=n.regresso?[n.x,n.z]:n.destino,d=Math.hypot(x-a.x,z-a.z);
   a.v=0;
   if(d<.05){
     n.regresso=false;
     a.ry=n.ry0=(n.ry||0)+(f===3?0:Math.sin(t*.23+n.id)*.36);
   }else{
     const k=Math.min(dt*.94/d,1),u=a.x+(x-a.x)*k,v=a.z+(z-a.z)*k;
     if(!bate(u,v,.31,n)){a.ry=n.ry0=Math.atan2(x-a.x,z-a.z);a.poe(u,v);a.v=.94}
   }
   return true;
 }
 function margens(m){
   // Faixa de terra com opacidade decrescente e coordenadas iguais às do trilho.
   if(!m._faixas)return;
   const pos=[],uv=[],cores=[],idx=[];
   for(const [L,w,piso] of m._faixas.filter(q=>q[2]==='terra'))for(let i=0;i<L.length;i++){
     const [x,z]=L[i],a=L[Math.max(0,i-1)],b=L[Math.min(i+1,L.length-1)];
     const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;
     for(const lado of [-1,1]){
       let n=pos.length/3;
       for(const r of [.88,1.21,1.51+.16*Math.sin(x*3+z)]){
         const u=x-lado*dz*r*w/l,v=z+lado*dx*r*w/l;
         pos.push(u,.009,v);uv.push(u/3.4,v/3.4);
         cores.push(1,1,1,m.nada(u,v)?0:r<1?.74:r<1.3?.29:0);
         if(i&&r>.9)idx.push(n-7,n-6,n,n-7,n,n-1);n++;
       }
     }
   }
   if(!idx.length)return;
   const geo=new T.BufferGeometry();
   for(const [k,v,n] of [['position',pos,3],['uv',uv,2],['color',cores,4]])geo.setAttribute(k,new T.Float32BufferAttribute(v,n));
   geo.setIndex(idx);geo.computeVertexNormals();
   const q=mesh(geo,std({map:terT,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide}),0,0,0,m.g);
   q.userData.vivo=1;q.castShadow=false;
 }
 function monta(m){
   if(!m._f||m.dentro||m.semFecho||m.id.startsWith('ar_')||!m.areas.length||m.luz==='abismo')return;
   const vila=local(m.id),R=rngT('vida'+m.id),fumos=[],panos=[],aves=[],juntoAsArvores=[];
   margens(m);
   m.g.updateMatrixWorld(true);
   m.g.traverse(o=>{
     if(o.userData.chamine)fumos.push(o.getWorldPosition(new T.Vector3()));
     if(o.userData.pano){o.userData.vivo=1;panos.push(o)}
   });
   const arv=[];
   for(const k of ['0','1','2','3','4','n','c','p','m'])for(const [x,z,s] of m.arv[k]||[]){
     if(s<.74||m.dist(x,z)>1.9||m.nada(x,z)||m.erva.some(e=>e.on(x,z)))continue;
     if(m.portas.some(p=>p.r?Math.hypot(x-p.x,z-p.z)<2:x>p.x0-2&&x<p.x1+2&&z>p.z0-2&&z<p.z1+2))continue;
     arv.push([x,z]);
   }
   const noite=()=>J.fl.noite&&!m.semNoite||m.luz==='noite';
   // Carregar os animais só quando o mapa está no ecrã.
   let centro,iniciou=false;
   async function animal(id,voa,x,z,i){
     try{
       const a=await pele(id);
       if(!m.c.parent){a.tira();return}
       a.i.scale.setScalar(a.esc=(voa?(id===49?1.13:.66):.55)/a.geo.userData.h);
       a.alt=a.esc*a.geo.userData.h;
       a.o.userData.ambiente=true;m.c.add(a.o);
       a.voa=+voa;
       a.poe(x,z,voa?.43+i:.65-.32*i);
       if(voa){a.asa=1;aves.push({a,i})}
       else{juntoAsArvores.push({a,rumo:a.ry});a.o.position.y=m.alt?.(x,z)||0}
     }catch(e){console.warn('Fauna',id,e)}
   }
   function inicia(){
     centro={x:MUNDO.jg.x,z:MUNDO.jg.z};
     if(vila)[49,16,47].forEach((id,i)=>animal(id,true,0,0,i));
     if(!arv.length)return;
     const n=Math.min(arv.length,TOQUE?2:4);
     for(let i=0;i<n;i++){
       const [x,z]=arv[Math.floor(arv.length*(i+.3)/n)];
       animal([25,64,1,21][i],false,x+.37,z+.43,i);
     }
   }
   const nuvens=new T.Group();m.g.add(nuvens);
   // Silhuetas por camadas, com um vale aberto na direção do centro.
   let norte=Infinity,esq=Infinity,dir=-Infinity;
   for(const a of m.areas){
     const r=a.length===3?a[2]:0;
     norte=Math.min(norte,a[1]-r);esq=Math.min(esq,a[0]-r);dir=Math.max(dir,r?a[0]+r:a[2]);
   }
   const neve=m._f[0]==='neve';
   if(!/^mar/.test(m.id))for(let j=0;j<2;j++){
     const p=[],indices=[];
     for(let i=0;i<=40;i++){
       const x=esq-55+(dir-esq+110)*i/40,z=norte-35-j*18+R()*5;
       const h=(neve?13:7)+j*4+Math.sin(i*.68+j)*4+R()*5;
       p.push(x,-2,z+9,x,h*.53,z+3+R()*3,x,h,z);
       if(i)for(let k=i*3;k<i*3+2;k++)indices.push(k-3,k,k+1,k-3,k+1,k-2);
     }
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices);g.computeVertexNormals();
     mesh(g,cor(neve?'#bfd6ee':j?'#7b98b3':'#699696',{flatShading:true,side:T.DoubleSide}),0,0,0,m.g).castShadow=false;
   }
   const ceu=[];
   for(let i=0;i<8;i++){
     const q=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:nuvem(),opacity:.28,transparent:true,depthWrite:false,fog:false}));
     // O título não executa m.sinc. Evitar oito nuvens na origem antes da primeira atualização.
     q.visible=false;
     q.scale.set(14+R()*13,4+R()*3,1);q.userData.vivo=1;ceu.push([q,11+R()*13,R()*86]);nuvens.add(q);
   }
   let tempo=R()*20,proxima=4,fumo=0;
   m.sinc.push(dt=>{
     if(m!==MAPA||BAT||!MUNDO.jg)return;
     if(!iniciou&&m.c.parent){iniciou=true;inicia()}
     tempo+=dt;proxima-=dt;fumo-=dt;
     const j=MUNDO.jg,t=tempo,escuro=noite();
     if(!m.nev){cena.fog.near=neve?19:31;cena.fog.far=neve?82:108}
     for(const [q,y,d] of ceu){
       q.position.set(j.x+(d+(reduz?0:t*.61))%86-43,y,j.z-53);
       q.material.opacity=escuro?.08:.28;
       q.visible=true;
     }
     if(!reduz&&escuro&&proxima<0){
       proxima=9+R()*16;
       const x=j.x-7+R()*9;
       for(let i=0;i<24;i++)part(x+i*.21,6.1-i*.125,j.z-7,{vx:5,vy:-3,f:1,c:'#fff4c9',s:.08+i*.011,v:.37,t:-i*.012});
     }
     if(!reduz&&fumo<=0){
       fumo=.27;
       for(const p of fumos)if(Math.hypot(p.x-j.x,p.z-j.z)<19)part(p.x,p.y+.35,p.z,{vy:.82,vx:.19+Math.sin(t)*.12,s:.32,s1:1.55,v:2.7,a:.26,c:'#d2d0cb',f:0});
     }
     if(!reduz)panos.forEach((q,i)=>{
       const ang=.28*Math.sin(t*2.6+i*.79)+.18;
       q.rotation.x=-ang;q.userData.zBase??=q.position.z;
       q.position.z=q.userData.zBase+Math.sin(ang)*.16;
     });
     for(const {a,i} of aves){
       const u=t*.29-i*.21;
       a.o.visible=!escuro;
       a.poe(centro.x+Math.sin(u)*10+i*.46,centro.z-4+Math.cos(u)*4-i*.9,Math.atan2(10*Math.cos(u),-4*Math.sin(u)));
       a.up(dt);a.i.rotation.x=.39;
       if(a.R){
         const M=a.u.uM.value,batida=.54*Math.sin(t*7-i);
         E3(M[2],.91);E3(M[3],.91);E3(M[4],-.34);
         E3(M[0],0,0,.62+batida);E3(M[1],0,0,-.62-batida);
       }
       a.o.position.y=4.68+i*.36+Math.sin(u*2)*.47;a.o.rotation.z=.14*Math.sin(u);
     }
     for(const {a,rumo} of juntoAsArvores){
       // Conservar a postura e a altura naturais de cada espécie.
       if(!reduz)a.ry=rumo+.17*Math.sin(a.t*.67);
       a.up(dt);
     }
   });
 }
 let mapa;
 function nuvem(){
   return mapa??=tex(256,96,c=>{
     for(const [x,y,r] of [[48,60,28],[84,47,37],[124,45,43],[158,57,32],[198,62,24]]){
       const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.64,'#ffffffe5');g.addColorStop(1,'#ffffff00');
       c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
     }
   });
 }
 return {monta,rotina,fase};
})();
