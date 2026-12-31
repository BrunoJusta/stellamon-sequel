/* Os dados do cartão pertencem à gravação atual, como a equipa. */
const Atlas=(()=>{
 const paletas=[['Atlantic','#146493','#0c294d'],['Vineyard','#168067','#133b40'],['Sunset','#c05242','#542454'],['Night','#5b55ba','#141738']];
 const titulos=['Explorer','Collector','Ranger','Star chaser','Strategist'];
 const estilo=document.createElement('style');
 estilo.textContent=`
 .atl{color:#fff;font-family:Outfit,system-ui;background:#102842}
 .atl button{font:inherit;cursor:pointer;color:inherit}
 .atl .painel{position:absolute;box-sizing:border-box;overflow:auto;touch-action:pan-y;scrollbar-width:thin}
 .atl .folha{border-radius:24px;padding:24px;background:#102a47e6;border:1px solid #ffffff37}
 .atl .sob{font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:14px;color:#ffdc87}
 .atl .linha{display:flex;align-items:center;justify-content:space-between;gap:12px}
 .atl .lote{display:flex;gap:10px;flex-wrap:wrap}
 #ui .atl .escolha{padding:9px 11px;border-radius:12px;background:#ffffff14;border:1px solid #ffffff38;font-weight:600}
 #ui .atl .escolha.marca{background:#ffce61;color:#102842}
 #ui .atl .escolha:focus-visible,#ui .atl .escolha.foco{outline:3px solid white;outline-offset:2px}
 .atl .pedido{display:flex;align-items:center;gap:16px;padding:16px;border-radius:15px;background:#fff9eb;color:#172e47;margin:10px 0}
 .atl .pedido img{object-fit:contain;flex:none}
 .atl .pedido b{display:block;font-size:1.13em}
 .atl .pedido small{display:block;margin-top:5px;font-weight:600;color:#48607c}
 .atlasGrade .az{border-radius:16px!important;border:1px solid #ffffff40;overflow:hidden}
 .atlasGrade .az img{filter:drop-shadow(0 5px 4px #182e4938)}
 .atlasGrade .rol{border-radius:16px;background:#11284a52}
 .atlasGrade .ab{border-radius:14px;display:inline-flex;flex-direction:column;justify-content:center;align-items:center;gap:3px}
 .atlasGrade .ab small{font:700 12px Outfit,system-ui}
 .atlasGrade .tx2{border-radius:12px}
 .atlasModelo{height:100%;width:100%;background:radial-gradient(ellipse at 50% 84%,#14213a50,transparent 34%),radial-gradient(ellipse,#ffffff26,transparent 68%)}
 .atlasModelo canvas{touch-action:none}
 `;
 document.head.append(estilo);
 function fundo(a,b){
   return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at left top,${a},${b} 76%)"></div>`+azl(.06);
 }
 function cartao(){
   const p={cor:0,titulo:0,par:0,...J.cartao};
   new Tela({cls:'atl',sel:'cor0',semHover:true,html(s){
     const [,a,b]=paletas[p.cor],m=J.eq.find(m=>m.id===p.par);
     const btn=(k,t,ok)=>`<button data-a="${k}" class="escolha ${ok?'marca':''} ${s===k?'foco':''}">${t}</button>`;
     const sec=(t,L)=>`<div class="sob" style="margin:18px 0 10px">${t}</div><div class="lote">${L}</div>`;
     const tempo=Math.floor(J.tp/60);
     const stats=[['Stars',num(J.din)],['Caught',Object.keys(B).filter(n=>+n!==177&&J.dx[n]===2).length],['Time',Math.floor(tempo/60)+'h '+tempo%60+'m'],['Wins',J.ga||0]];
     return fundo(a,b)+topo('Trainer card','identification-card')+voltarB()+`
     <div data-rol class="painel" style="inset:${PE?'90px 16px 16px':'130px 6% 40px'};display:grid;grid-auto-rows:max-content;grid-template-columns:${PE?'1fr':'1.22fr 1fr'};gap:20px;align-content:start">
       <div class="folha" style="position:relative;overflow:hidden;padding:${PE?18:32}px;background:linear-gradient(130deg,${a},${b});box-shadow:inset 0 0 0 4px #ffffff18">
       ${estrelao(-45,0,320,.12)}
       <div class="sob">Stella • Trainer licence</div>
       <div style="position:relative;height:${PE?154:236}px;display:flex;flex-direction:column;justify-content:center">
         <strong style="font:italic 700 ${PE?44:70}px Kanit,sans-serif">Justa</strong>
         <b style="font-size:${PE?18:26}px">${titulos[p.titulo]}</b>
         <img alt="Justa" src="${DES.justa||'d/justa.webp'}" style="position:absolute;right:0;height:100%;max-width:48%;object-fit:contain">
         ${m?`<img alt="${B[m.n][0]}" src="${des(m.n,SV(m))}" style="position:absolute;right:28%;bottom:0;width:20%;height:49%;object-fit:contain">`:''}
       </div>
       <div class="linha" style="border-top:1px solid #ffffff46;padding:16px 0">${stats.map(([n,v])=>`<div><small>${n}</small><br><b style="font-size:${PE?15:24}px">${v}</b></div>`).join('')}</div>
       ${bandeiras(PE?28:40,J.ins)}
       <div style="margin-top:12px">${J.fl.rita?'André & Rita':J.fl.andre1?'André':'Solo journey'}</div></div>
       <div class="folha" style="font-size:${PE?15:20}px">
       ${sec('Colour',paletas.map(([n],i)=>btn('cor'+i,n,p.cor===i)).join(''))}
       ${sec('Title',titulos.map((n,i)=>btn('tit'+i,n,p.titulo===i)).join(''))}
       ${sec('Partner',btn('par0','Solo',!m)+J.eq.map((q,i)=>btn('par'+(i+1),B[q.n][0],m===q)).join(''))}
       </div></div>`;
   },on(k){
     const i=+k.slice(3);
     if(k.startsWith('cor'))p.cor=i;
     if(k.startsWith('tit'))p.titulo=i;
     if(k.startsWith('par'))p.par=J.eq[i-1]?.id||0;
     this.sel=k;J.cartao={...p};this.pinta();
   },volta(){this.fecha()}});
 }
 function diario(registo){
   let filtro='open';
   const missoes=Object.values(BAIRROS).filter(d=>d.q&&(J.vi[d.id]||J.reg?.[d.id]||J.fl['q_'+d.id+'_q']));
   new Tela({cls:'atl',sel:filtro,semHover:true,html(s){
     const jornadas=Jornadas.diario(filtro);
     const lista=missoes.filter(d=>!!J.fl['q_'+d.id+'_q']===(filtro==='done'));
     const tabs=[['open','Requests'],['stories','Side Stories'],['legends','Legends of Stella'],['done','Completed'],['log','Area log']];
     return fundo('#136680','#101b39')+topo('Journal','book-open')+voltarB()+`
     <div class="painel" data-rol style="inset:${PE?'96px 14px 18px':'128px 12% 44px'};font-size:${PE?16:22}px">
     <div class="folha"><div class="sob">Main story · ${J.ins}/8 badges</div>
     <div style="margin-top:10px;font-weight:600;font-size:1.2em">${objetivo()||'Explore Stella.'}</div></div>
     <div class="lote" style="margin:21px 5px;font-size:${PE?13:19}px">${tabs.map(([k,t])=>`<button data-a="${k}" class="escolha ${k===filtro?'marca':''} ${s===k?'foco':''}" style="padding:10px">${t}</button>`).join('')}</div>
     ${jornadas}${filtro==='done'?(J.fl.alc===3?Historias.diario('legends'):'')+(J.fl.chv===3?Historias.diario('stories'):''):''}${Historias.diario(filtro)||lista.map(d=>{
       const q=d.q,feito=filtro==='done';
       return `<div class="pedido">${feito?`<img alt="" src="${des(q.quer)}" width="${PE?52:88}" height="${PE?52:88}">`:''}
       <div><b>${d.nome}</b><small>${q.n}${feito?' · '+B[q.quer][0]:''}</small>
       <div style="margin:7px 0">${feito?q.depois:q.pista||'Ask the local resident for a clue.'}</div><small>${IT[q.premio[0]]?.[0]||q.premio[0]} × ${q.premio[1]||1}</small></div></div>`;
     }).join('')||(filtro==='done'&&(jornadas||J.fl.chv===3||J.fl.alc===3)?'':`<p class="folha">${filtro==='open'?'Visit new neighbourhoods to discover requests.':'Completed requests will appear here.'}</p>`)}</div>`;
   },on(a){if(a==='log')return registo();this.sel=filtro=a;this.pinta()},volta(){this.fecha()}});
 }
 function mapa(){
   const R=sem(368);
   let arte='';
   for(let j=0;j<90;j++){
     const x=450+R()*510,y=60+R()*985;
     const serra=y<380&&x>710;
     arte+=`<g transform="translate(${x},${y})" opacity=".58">${serra?
       '<path fill="#646c83" d="M-19 8L0 -23 20 8Z"/><path fill="#fff" d="M-7 -12L0 -23 8 -11 1 -14Z"/>':
       '<path fill="#287259" d="M-7 6L0 -12 7 6Z"/><path fill="#438556" d="M1 8L9 -8 16 8Z"/>'}</g>`;
   }
   return `<defs><clipPath id="stellaTerra"><path d="${TERRA}"/></clipPath></defs>
     <g clip-path="url(#stellaTerra)">${arte}<path d="M570 270Q622 241 658 268T758 265T862 238" fill="none" stroke="#62bfc6" stroke-width="7"/></g>
     <g stroke="#c4eeff" fill="none" stroke-width="3" opacity=".65">${[160,330,480,750,916].map((y,i)=>`<path transform="translate(${320+i%2*92} ${y})" d="M-34 0q8 9 16 0q8 9 16 0q8 9 16 0"/>`).join('')}</g>`;
 }
 return {cartao,diario,mapa};
})();
