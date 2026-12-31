const Cinema=(()=>{
 const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tipos={
   Normal:[1,'#fffae7',1,1],Fire:[0,'#ffcb42',2.4,-1],Water:[0,'#a5efff',1,4],
   Grass:[2,'#bde655',1.8,1],Electric:[1,'#fff86c',.4,0],Ice:[1,'#cbfaff',2,5],
   Fighting:[3,'#ffb96a',.6,2],Poison:[0,'#df9afa',1.6,-.6],Ground:[5,'#ecc183',1,6],
   Flying:[2,'#ebffff',.5,-1],Psychic:[3,'#ffbbf8',.8,-1],Bug:[2,'#e1f54f',1.6,2],
   Rock:[5,'#cbbc94',2.2,8],Ghost:[0,'#b894ff',1,-2],Dragon:[1,'#ff8595',1.9,-1],
   Dark:[3,'#a082ca',.1,1],Steel:[5,'#e8ffff',1.3,5],Fairy:[1,'#fff1c0',1.5,-.4]
 };
 function ambiente(m){
   if(m.dentro)return m.arena||'vila';
   const j=MUNDO.jg;
   if(j&&m.nada(j.x,j.z))return 'mar';
   if(m.arena&&m.arena!=='campo')return m.arena;
   if(/^r3($|[a-z])|^pinhela|^dourin/.test(m.id))return 'vinha';
   if(/^r2($|[a-z])|^r6($|[a-z])/.test(m.id))return 'rio';
   return ({neve:'neve',gelo:'gelo',serra:'serra',areia:'praia',areiaP:'praia',ouro:'planicie',cinza:'cinza',musgo:'ilha',lilas:'fetos',xisto:'castelo'})[m._f?.[0]]||'campo';
 }
 ARE2.fetos=m=>{
   m.luz='fetos';arFora(m,{chao:'lilas',k:['fr','fm','fv'],piso:'lilasC',relva:['#6d7196','#8d99bc']});
   for(let i=0;i<14;i++)m.arvs([[(i%7-3)*2.6,-7.7-Math.floor(i/7)*4+Math.sin(i),1.25,['fr','fv','fm'][i%3]]]);
 };
 function ataque(E,a,b,tipo){
   if(TESTE||!a||!b)return;
   if(!reduz)E.plano={t:E.T,a:a.o.position.clone(),b:b.o.position.clone()};
   const [f,c,vy,g]=tipos[tipo]||tipos.Normal;
   for(let i=0;i<(reduz?3:12);i++){
     const u=i*2.4,r=.43+.19*Math.sin(i),x=Math.sin(u),z=Math.cos(u);
     part(a.x+x*r,a.alt*.55,a.z+z*r,{vx:x*.84,vy,vz:z*.84,g,f,c:i%2?c:TT[tipo][1],s:.23,v:.46,gi:u*.21,t:-i*.012});
   }
 }
 // Sobrepor a panorâmica apenas à câmara base. Os golpes com realização própria mantêm o enquadramento.
 function cam(E,c){
   const q=E.plano;
   if(!q||E.foca)return c;
   const t=(E.T-q.t)/1.18;
   if(t>=1){E.plano=null;return c}
   const w=Math.sin(t*PI)**2,p=c.p.clone(),a=c.a.clone();
   p.x+=w*(q.b.x-q.a.x)*.42;p.y-=w*.47;p.z-=w*.46;
   a.lerp(q.a.clone().lerp(q.b,sua(t)).add(V(0,.68,0)),w*.36);
   return {p,a,f:c.f-2*w};
 }
 function golpe(s,ef){
   if(!s.at||reduz)return;
   s.at.recuo=.32;
   const a=s.at;
   part(a.x,a.alt*.55,a.z+.24,{f:3,c:ef>1?'#ffd04b':'#fff3cf',s:.14,s1:ef>1?2:1.2,v:.23});
 }
 function postura(s,dt){
   const a=s.at;
   if(!a)return;
   a.up(dt);
   if(reduz||s.caiu)return;
   const baixo=s.m.hp>0&&s.m.hp<=s.C.hp*.28;
   const choque=Math.max(0,(a.recuo||0)-dt);
   a.recuo=choque;
   const peso=baixo?.5+.5*Math.sin(a.t*4.8):0;
   // Grupo exterior separado da pose da técnica e da escala de captura.
   a.o.rotation.x=.075*peso-.29*Math.sin(PI*choque/.32);
   a.o.scale.y=1-.054*peso;
   if(baixo&&a.R)E3(a.u.uM.value[4],.24+peso*.13,.09*Math.sin(a.t),-.08);
   if(baixo&&Math.floor(a.t/1.6)!==Math.floor((a.t-dt)/1.6))
     part(a.x+.18,a.alt*.88,a.z,{c:'#9ae2ff',s:.14,vy:.52,g:2.6,v:.56});
 }
 function entrada(E,a,o){
   if(reduz||TESTE)return;
   const f=E.foca;if(!f)return;
   const p=a.o.position,c=TT[B[o.eq[0].n][1][0]][1];
   for(let i=0;i<34;i++){
     const u=i*2.4;
     part(p.x+Math.sin(u)*.86,.02,p.z+Math.cos(u)*.86,{c:i%3?c:'#fff8af',f:1,s:.22,v:1.1,t:-i*.016,vy:1.9});
   }
   anima(1.34,k=>{
     if(E.foca!==f)return;
     const ang=-.82+sua(k)*.57;
     f.p.set(p.x+Math.sin(ang)*3.95,.83+sua(k)*.84,p.z+Math.cos(ang)*3.95);
     f.f=35-sua(k)*9;
   });
 }
 function evolucao(E,t){
   if(reduz||!E.foca)return;
   const u=cl(t/3.9,0,1),ang=Math.sin(u*PI)*1.24;
   const raio=(PE?6.6:6)-1.12*Math.sin(u*PI);
   E.foca.p.set(Math.sin(ang)*raio,1.7+Math.sin(u*PI*2)*.49,.6+Math.cos(ang)*raio);
   if(u<1)for(const d of [-1,1])part(Math.cos(t*6)*d*1.1,t*.51,.6+Math.sin(t*6)*d*1.1,{vy:.54,f:1,s:.16,c:d>0?'#99f7ff':'#ffce61',v:.44});
 }
 return {ataque,ambiente,cam,golpe,postura,entrada,evolucao};
})();
