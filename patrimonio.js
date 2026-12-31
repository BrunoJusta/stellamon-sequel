/* Património local. A geometria é agrupada com o cenário estático. */
const Patrimonio=(()=>{
 const ativo=Arquitetura.ativo&&!new URLSearchParams(location.search).has('semPatrimonio');
 const lados=[-1,1],pi=Math.PI;
 function grupo(g,x,y,z,ang=0){
   const b=new T.Group();b.position.set(x,y,z);b.rotation.y=ang;g.add(b);return b;
 }
 function torno(g,x,y,z,p,m,n=16){
   return mesh(new T.LatheGeometry(p.map(([r,h])=>new T.Vector2(r,h)),n),m,x,y,z,g);
 }
 function disco(g,x,y,z,r,m){
   return mesh(new T.CircleGeometry(r,28),m,x,y,z,g);
 }
 function anel(g,x,y,z,r,t,m,arco=2*pi){
   return mesh(new T.TorusGeometry(r,t,6,24,arco),m,x,y,z,g);
 }
 function sino(g,y,z,metal,escala){
   const a=grupo(g,0,y,z);a.scale.setScalar(escala);
   torno(a,0,0,0,[[.01,0],[.45,0],[.46,.08],[.34,.16],[.27,.63],[.21,.7],[.06,.74],[.06,.9]],metal);
   mesh(new T.SphereGeometry(.103,10,7),metal,0,-.045,0,a);
 }
 function torre(m,x,z,pedra){
   const g=grupo(m.g,x,0,z),cal=cor('#f2dfbd'),esc=cor('#272232'),madeira=cor('#683328');
   const ouro=cor('#f4bd51',{metalness:.38,roughness:.36}),bronze=cor('#bc8037'),ardosia=cor('#4c6275');
   const cant=cor('#bba489'),marfim=cor('#fff1cf');
   const perfil=[[.17,0],[.17,.16],[.13,.21],[.104,.27],[.095,.92],[.14,.96],[.15,1]];
   function coluna(p,x,y,z,h,r=1){
     const a=torno(p,x,y,z,perfil,cal,10);a.scale.set(r,h,r);
   }
   function cornija(w,y){
     for(const [a,b,d,t] of [[.08,-.24,.14,cant],[.22,-.13,.09,cal],[.34,-.046,.09,cant],[.46,.04,.12,cal],[.29,.138,.08,pedra]])
       cx(w+a,d,w+a,t,0,y+b,0,g);
   }
   function vao(p,y,h,r,mat=esc){
     cx(2*r,h,.058,mat,0,y+h/2,.016,p);
     mesh(new T.CircleGeometry(r,20,0,pi),mat,0,y+h,.048,p);
     anel(p,0,y+h,.073,r+.044,.071,cal,pi);
     for(const s of lados)cx(.138,h,.143,cal,s*(r+.044),y+h/2,.076,p);
     cx(r*2+.42,.114,.28,cal,0,y,.09,p);
     cx(.156,.217,.18,marfim,0,y+h+r+.055,.125,p);
   }
   function pinaculo(p,X,Y,Z,k=1){
     const a=grupo(p,X,Y,Z);a.scale.setScalar(k);
     cx(.31,.24,.31,cal,0,.12,0,a);
     torno(a,0,.24,0,[[.17,0],[.105,.13],[.15,.22],[.06,.44],[.02,.68]],cal,8);
     mesh(new T.SphereGeometry(.066,8,6),ouro,0,.94,0,a);
   }
   for(const [w,y,h] of [[3.12,0,4.35],[2.71,4.45,3.98],[2.18,8.52,3.41],[1.55,12.05,1.94]]){
     cx(w,h,w,pedra,0,y+h/2,0,g);cornija(w,y+h);
     for(const sx of lados)for(const sz of lados){
       cx(.27,h-.2,.27,cant,sx*(w/2-.078),y+(h-.2)/2,sz*(w/2-.078),g);
       if(y>4)pinaculo(g,sx*(w/2+.24),y+.06,sz*(w/2+.24),y>10?1.08:.79);
     }
   }
   for(let j=0;j<4;j++){
     const face=grupo(g,0,0,0,j*pi/2);
     const a=grupo(face,0,0,1.56),b=grupo(face,0,0,1.355);
     const c=grupo(face,0,0,1.09),d=grupo(face,0,0,.775);
     for(const s of lados){
       for(const [p,X,y,h] of [[a,1.16,.22,3.76],[b,.984,4.62,3.42],[c,.813,8.73,2.88],[d,.58,12.24,1.44]])
         coluna(p,X*s,y,.059,h,.86);
       for(let i=0;i<8;i++)cx(.283,.34,.11,cal,s*1.436,.37+i*.464,.043,a);
       cx(.81,.106,.27,cal,s*.347,2.666,.13,a).rotation.z=-s*.422;
     }
     vao(a,.044,1.66,.61,j?esc:madeira);
     if(!j){
       cx(.042,2.23,.035,esc,0,1.165,.062,a);
       for(const s of lados){
         for(const y of [.48,1.26])cx(.411,.55,.061,cor('#462326'),s*.288,y,.079,a);
         disco(a,s*.099,1,.12,.064,ouro);
       }
     }
     disco(a,0,3.43,.05,.334,esc);anel(a,0,3.43,.079,.35,.075,cal);
     for(const r of [0,pi/2])cx(.044,.62,.066,ouro,0,3.43,.096,a).rotation.z=r;
     vao(b,4.87,.69,.274);
     for(let k=0;k<4;k++)cx(.49,.062,.1,cant,0,5+k*.15,.073,b);
     // Mostrador e moldura em relevo nas quatro faces.
     disco(b,0,7,.068,.745,marfim);
     anel(b,0,7,.079,.768,.093,esc);anel(b,0,7,.137,.706,.031,ouro);
     for(let k=0;k<12;k++){
       const t=k*pi/6;
       cx(.046,k%3?.114:.195,.04,esc,Math.sin(t)*.55,7+Math.cos(t)*.55,.113,b).rotation.z=-t;
     }
     for(const [ang,l] of [[-.94,.365],[1.047,.521]])
       cx(.062,l,.055,esc,l*Math.sin(ang)/2,7+l*Math.cos(ang)/2,.145,b).rotation.z=-ang;
     disco(b,0,7,.18,.086,ouro);
     vao(c,9.12,1.42,.51);sino(c,9.64,.184,bronze,.93);
     cx(.068,.533,.085,esc,0,10.72,.162,c);
     // Guarda de balaústres.
     for(const s of [-1,1])cx(2.06,.089,.235,cal,0,8.82+s*.195,.18,c);
     for(let k=-4;k<=4;k++)coluna(c,k*.212,8.65,.18,.344,.41);
     vao(d,12.36,.71,.286);sino(d,12.61,.131,ouro,.52);
   }
   torno(g,0,14.14,0,[[.98,0],[.98,.092],[.82,.16],[.72,.43],[.38,.755],[.31,.86],[.34,.94],[.2,1.14]],ardosia,24);
   for(let i=0;i<8;i++){
     const rib=grupo(g,0,14.14,0,i*pi/4);
     const pts=[[.97,.079],[.828,.18],[.738,.424],[.39,.77],[.32,.93]].map(([r,h])=>new T.Vector3(0,h,r));
     mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),10,.029,5),cal,0,0,0,rib);
   }
   torno(g,0,15.22,0,[[.27,0],[.28,.14],[.159,.27],[.19,.46],[.069,.58]],cal);
   mesh(new T.SphereGeometry(.174,12,8),ouro,0,15.88,0,g);
   cx(.068,.93,.068,ouro,0,16.365,0,g);cx(.51,.073,.073,ouro,0,16.49,0,g);
   m.bloco(x-1.75,z-1.75,x+1.75,z+1.75,8);
 }
 return {ativo,torre};
})();
