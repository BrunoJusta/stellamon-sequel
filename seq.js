/* ---------- Stellamon 2: camada da sequela por cima do primeiro jogo ----------
   Carrega depois de todos os outros ficheiros. O que está aqui substitui, terra a terra, a história do primeiro jogo.
   Terras ainda não convertidas ficam fora de alcance. Nomes e falas são provisórios. */
const SEQ=(()=>{
 const S={};
 /* forma de base de cada linha, para as zonas do início terem criaturas pequenas */
 const BASE={};for(const l of LIN)for(const n of l)BASE[n]??=l[0];
 const base=n=>BASE[n]||n;
 /* níveis da sequela por zona. A ordem do jogo é ao contrário do primeiro: começa-se na ilha */
 const ZN={verdana:[3,5],costaV:[4,6],vd_soc:[3,5],vd_are:[5,7],vd_cin:[6,9],vd_fal:[8,11],vd_nev:[9,12],vd_cra:[10,13]};
 /* linhas dos lendários: nunca aparecem como selvagens na sequela */
 const LEND=new Set();for(const l of LIN)if(typeof LEN!='undefined'&&l.some(n=>LEN.includes(n)))for(const n of l)LEND.add(n);if(typeof LEN!='undefined')for(const n of LEN)LEND.add(n);
 /* os iniciais do primeiro jogo e as duas crias da escolha ficam para as zonas do fim: nas zonas do início não aparecem */
 const TARDE=new Set();for(const l of LIN)if(l.some(n=>[1,4,7,109,127].includes(n)))for(const n of l)TARDE.add(n);
 const RARO=166;
 S.nivela=()=>{
  for(const k in TAB){const T_=TAB[k];for(let i=T_.length-1;i>=0;i--)if(LEND.has(T_[i][0]))T_.splice(i,1)}
  /* o Monte Brasa tapava a Cinder Slope: o cone passa para oeste, fora do caminho, e a cratera fica fechada por agora */
  if(typeof VULC!='undefined')VULC.x-=30;
  for(const k in ZN){const T_=TAB[k];if(!T_)continue;const[a,b]=ZN[k];for(let i=T_.length-1;i>=0;i--)if(TARDE.has(T_[i][0]))T_.splice(i,1);for(const r of T_){r[0]=base(r[0]);r[1]=a;r[2]=r[3]<=3?b+1:b}}
  /* o dragão de camuflagem é raro: 5% em cada zona onde aparece */
  for(const k in TAB){const T_=TAB[k],c=T_.filter(r=>r[0]==RARO);if(!c.length)continue;const o=T_.reduce((t,r)=>t+(r[0]==RARO?0:r[3]),0);if(!o)continue;for(const r of c)r[3]=o*.05/.95/c.length}
  for(const d of TROCOS){if(d.base!='verdana')continue;const z=ZN[d.tab]||ZN.verdana;d.niv=[z[0]+1,z[1]+1];d.forte=0;(d.gente||[]).forEach((g,i)=>{g.n=i?2:1;if(g.eq)g.eq=g.eq.map(base)})}
 };
 /* ---- memória do primeiro jogo ---- */
 const OMISSAO=[6,18,73,42,44,24].map(n=>({n,name:B[n][0],nick:'',lvl:70,shiny:0,sex:'',caught:''}));
 const valida=o=>o&&typeof o=='object'&&/^Stellamon/.test(o.game||'')&&Array.isArray(o.hallOfFame)&&o.hallOfFame.length&&o.hallOfFame.every(m=>B[m.n]);
 const limpaM=m=>({n:m.n,nick:String(m.nick||'').slice(0,14),lvl:m.lvl||50,shiny:m.shiny?1:0,sex:m.sex||'',nature:m.nature||null,iv:m.iv||null,caught:String(m.caught||'').slice(0,40),mask:m.mask||0});
 S.pedeMemoria=()=>new Promise(res=>{let modo='ini';
  const tenta=t=>{let o=null;try{o=JSON.parse(t)}catch(e){}if(!valida(o)){aviso('That is not a Stellamon memory','x');return}som.fx('captou');T_.fecha();res(o)};
  const ficheiro=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json,text/plain';i.style.display='none';i.onchange=()=>{const f=i.files&&i.files[0];i.remove();if(!f)return;const r=new FileReader();r.onload=()=>tenta(String(r.result||''));r.onerror=()=>aviso('Could not read that file','x');r.readAsText(f)};document.body.appendChild(i);i.click()};
  const T_=new Tela({sel:'fi',html(s){const w=PE?W-40:640,x=PE?20:60,h=PE?66:82,f=PE?16:21,y0=PE?110:140,P=(k,t,i,n)=>placa(x,y0+(PE?120:110)+n*(h+16),w,h,t,i,k==s?VM:AZ,k==s?OU:NO2,PE?21:28,k);
   const txt=modo=='ini'?'If you finished The Missing Note, open Options there and choose Export memory. Your team and your choices carry on from where you left them':'Paste the memory text below, then choose Use this text';
   return fnd()+topo('Your memory','envelope')+`<div style="position:absolute;left:${x}px;top:${y0}px;width:${w}px;font-weight:500;font-size:${f}px;line-height:1.35;color:#fff">${txt}</div>`+(modo=='ini'?P('fi','Load file','floppy-disk',0)+P('co','Paste text','notes',1)+P('sem','Start without it','star',2):`<textarea id="memin" aria-label="Memory text" style="position:absolute;left:${x}px;top:${y0+(PE?70:64)}px;width:${w}px;height:${PE?150:190}px;box-sizing:border-box;resize:none;border:2px solid #fff;border-radius:10px;background:${NO};color:#fff;font:500 ${PE?12:14}px/1.3 ui-monospace,monospace;padding:8px;user-select:text;-webkit-user-select:text;pointer-events:auto"></textarea>`+placa(x,y0+(PE?240:280),w,h,'Use this text','check','usa'==s?VM:AZ,'usa'==s?OU:NO2,PE?21:28,'usa')+placa(x,y0+(PE?240:280)+h+16,w,h,'Back','arrow-u-up-left','tras'==s?VM:AZ,'tras'==s?OU:NO2,PE?21:28,'tras'))},
   volta(){if(modo!='ini'){modo='ini';this.sel='fi';this.pinta()}},
   async on(a){if(a=='fi')return ficheiro();if(a=='sem'){this.fecha();return res(null)}
    if(a=='co'){let t='';try{t=await navigator.clipboard.readText()}catch(e){}if(t&&valida((()=>{try{return JSON.parse(t)}catch(e){return null}})()))return tenta(t);modo='cola';this.sel='usa';return this.pinta()}
    if(a=='usa')return tenta(this.el.querySelector('#memin')?.value||'');if(a=='tras')return this.volta()}})});
  const SAIDA=['verdana',-11.6,-2.55];
 /* jogo novo: o mundo fica como ficou no fim do primeiro jogo, dez anos depois, e a equipa parte */
 S.monta=M=>{const f={campeao:1,c6:1,praca:1,ini:4,rival:7,andre1:1,dex:1,rita:1,ve:1,...(M?.flags||{})};
  delete f.calada;delete f.noite;Object.assign(f,{bagD:1,bagE:1,bagF:1,bag:0,costura:0,s2:1});
  J.fl=f;J.s2=1;J.sem=M?.seed||1+Math.floor(Math.random()*1e6);J.eq=[];J.cx=[];J.ins=0;J.din=3000;J.it={cha:3,guia:6,dex:1};J.vi={verdana:1};J.tr={};J.ap={};J.dx={};
  for(const n of M?.caught||[])if(B[n])J.dx[n]=2;
  J.mem={de:M?(M.hallFrom||'team'):'nenhuma',hall:(M?M.hallOfFame:OMISSAO).slice(0,6).map(limpaM),caixa:(M?.box||[]).filter(m=>B[m.n]).sort((a,b)=>(b.lvl||0)-(a.lvl||0)).slice(0,12).map(limpaM)};
  for(const m of J.mem.hall)J.dx[m.n]=2;
  J.cura=['cura',0,.6,SAIDA.slice()]};
 /* gravações da primeira versão: a saída da Healing House ficava em cima da soleira e prendia o Justa */
 S.arranja=()=>{if(!J?.s2)return;const mau=p=>p&&p[0]=='verdana'&&Math.abs(p[1]+11.6)<.05&&Math.abs(p[2]+3.4)<.05;if(mau(J.cura?.[3]))J.cura[3]=SAIDA.slice();if(mau(J.sai))J.sai=SAIDA.slice();if(mau(J.pos))J.pos[2]=SAIDA[2]};
 const nomeM=m=>m.nick||B[m.n][0],svM=m=>(m.shiny?1:0)|(m.sex=='f'&&typeof FEMF!='undefined'&&FEMF[m.n]?2:0)|((m.n===190?m.mask||0:0)<<2);
 S.novo=async()=>{await cortina(0,.25);const M=await S.pedeMemoria();S.monta(M);await cortina(1,.3);await MUNDO.vai('verdana',-13.6,10.7,0);await S.abertura();grava();
  await fala('',TECL?'Move with the arrow keys or WASD. Press E to talk and to look at things.':'Drag on the left side of the screen to walk. Tap the big button to talk and to look at things.')};
 /* escolha entre as duas crias, no molde da escolha do inicial do primeiro jogo */
 const CRIAS=[127,109];
 S.escolhe=()=>TESTE?Promise.resolve(TESTE.cria||127):new Promise(res=>{const D={127:'André brought it. Loyal and stubborn. It guards whoever it sleeps next to.',109:'Rita brought it. Cheerful and a little bit on fire. It warms up fast.'};
  const t=new Tela({sel:127,html(s){s=+s;const c=TT[B[s][1][0]][1],q=PE?(W-40)/2:260;return`<div style="position:absolute;inset:0;background:${c};transition:background .3s"></div><svg aria-hidden="true" width="${W}" height="${H}" style="position:absolute;inset:0"><rect width="${W}" height="${H}" fill="url(#esc)"/></svg>${azl(.1)}${estrelao(W/2-Math.min(W,H)*.5,H*.04,Math.min(W,H),.16)}${topo('Who goes with you?','sim')}<div style="position:absolute;left:0;right:0;top:${PE?96:110}px;height:${H*.36}px;display:flex;justify-content:center">${foto(s,0,'height:100%;max-width:84%;object-fit:contain')}</div><div style="position:absolute;left:28px;right:28px;top:${PE?H*.36+118:H*.36+130}px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><span style="display:flex;gap:12px;align-items:center">${nome(B[s][0],PE?38:54)}${gemas(s,PE?34:44)}</span><span style="font-weight:500;font-size:${PE?18:26}px;line-height:1.4">${D[s]}</span></div>${CRIAS.map((n,i)=>{const x=W/2-q+i*q,y=H-(PE?250:240);return caixa(x+6,y,q-12,q*(PE?.7:.5),'cor',n==s?OU:NO2,`<span style="margin:auto;width:74%;height:88%;display:flex;align-items:center;justify-content:center">${foto(n,0,'max-width:100%;max-height:100%')}</span>`,{a:12,lin:n==s?OU:'#fff',lw:n==s?2.4:1.2,act:n,rot:B[n][0],br:0})}).join('')}${caixa(W/2-(PE?140:190),H-(PE?100:92),PE?280:380,PE?62:66,'flam',VM,nome(`Choose ${B[s][0]}`,PE?24:30,'#fff','margin:auto'),{a:16,lw:2,act:'ok'})}`},
   async on(a){if(a=='ok'||a==this.sel&&TECL){const n=+this.sel;this.mudo=1;const r=await fala(n==127?'André':'Rita',n==127?`${B[n][0]}. Good. Are you sure?`:`${B[n][0]}? Really? Are you sure?`,{esc:['That\'s the one','Let me look again']});this.mudo=0;if(r==0){t.fecha();res(n)}return}som.cria(+a);this.foca(+a,0)}});som.cria(127)});
 /* abertura: a noite em que a equipa esquece o Justa, e a manhã seguinte */
 const LUG=[[-16.2,11.6],[-15,12.5],[-13.6,12.8],[-12.2,12.5],[-11.2,11.6],[-15.6,10.2]];
 S.abertura=async()=>{const f=f_(),H_=J.mem.hall,j=jus(),p0=H_[0];
  await CENA(async()=>{ceu('noite');som.toca('santuario');j.poe(-13.6,10.7,0);j.ry=0;
   const at=[];for(let i=0;i<H_.length;i++){const m=H_[i],[x,z]=LUG[i];const n=await MUNDO.poeNpc({k:'h'+i,id:m.n,n:nomeM(m),x,z,ry:Math.atan2(j.x-x,j.z-z),shiny:svM(m)});at.push(n.a)}
   await cortina(0,.8);
   await legenda('Verdana Island. Ten years after the song came back.',3000);
   await legenda('Justa gave the title away and bought a small house by the water with Rita, his girlfriend. Six old friends moved in with them.',4800);
   await legenda('One night, while Rita was on the mainland arguing with a library, somebody came ashore without a boat.',4200);
   const v=await MUNDO.poeNpc({k:'vil',id:907,n:'???',x:0,z:17.6,ry:PI});som.toca('ordem');
   await anda(v.a,-6.4,12.6,2.2);v.a.vira(j.x,j.z);j.vira(v.a.x,v.a.z);for(const a of at)a.vira(v.a.x,v.a.z);
   await fala('???','Six lights, all in one garden. You made this easy.');
   som.fx('explode');await cortina(1,.12,'#fff');
   for(const a of at)for(let k=0;k<14;k++)part(a.x+(Math.random()-.5)*.6,.6+Math.random()*.8,a.z+(Math.random()-.5)*.6,{vx:(v.a.x-a.x)*.5,vz:(v.a.z-a.z)*.5,vy:.6+Math.random(),f:2.2,s:.16,c:'#fff6c0',v:2.4});
   await cortina(0,.6);
   await legenda('One by one, the lights left them. And with the lights went ten years.',3800);
   at[0].vira(j.x,j.z);j.vira(at[0].x,at[0].z);
   await fala('Justa',`${nomeM(p0)}? ...It's me.`);som.cria(p0.n);MUNDO.exclama(at[0]);await pausa(.7);
   await legenda(`${nomeM(p0)} looked at Justa the way you look at a stranger. Then it ran.`,3800);
   await Promise.all(at.map((a,i)=>anda(a,(i%2?1:-1)*(.6+i*.3),18+i*.2,5+i*.5)));for(let i=0;i<H_.length;i++)MUNDO.tiraNpc('h'+i);
   v.a.vira(j.x,j.z);await fala('???','Don\'t take it hard. Nobody misses what they don\'t remember.');
   await anda(v.a,0,18,2.6);MUNDO.tiraNpc('vil');
   await cortina(1,.8);ceu(MAPA.luz);MUNDO.musica?.();j.poe(-13.6,10.7,0);j.ry=0;
   const r=await MUNDO.poeNpc({k:'r',id:903,n:'Rita',x:-.6,z:17.8,ry:PI}),a=await MUNDO.poeNpc({k:'an',id:901,n:'André',x:.8,z:18.2,ry:PI});
   await cortina(0,.8);
   await legenda('By morning the garden was empty. A boat came in from the mainland.',3600);
   await Promise.all([anda(r.a,-12.6,12.6,4),anda(a.a,-14.9,12.7,4)]);r.a.vira(j.x,j.z);a.a.vira(j.x,j.z);
   await fala('Rita','Justa! Are you hurt? Look at me. Are you HURT?');await fala('Justa','I\'m fine. They\'re gone, Rita. All six.');if(!TESTE)await S2.abraco(j,r.a,2);await fala('Rita','I\'ve got you. Half of Stella saw lights crossing the sea last night, and I knew it was our house. I ran for the boat in my socks.');
   await fala('André','Mine are fine. I counted. Twice. Then I counted yours, and that went much quicker.');
   await fala('Rita','André.');
   await fala('André','Sorry. That was the Champion talking. He\'s terrible.');
   await fala('Rita','They didn\'t vanish. They went home. Each one back to the place where you first met it. They just don\'t know why.');
   await fala('André','You can\'t cross Stella on your own with empty hands. So we brought help.');
   const c1=await MUNDO.poeNpc({k:'c127',id:127,n:B[127][0],x:-15.9,z:12,ry:.6}),c2=await MUNDO.poeNpc({k:'c109',id:109,n:B[109][0],x:-11.6,z:12,ry:-.6});som.cria(127);
   await fala('André',`My Hounstar had a pup this spring. This is ${B[127][0]}. It already bites.`);som.cria(109);
   await fala('Rita',`And my Toadelleat had this one. ${B[109][0]} is on fire, a little. That's normal. I think.`);
   await fala('André','Pick mine. It\'s the obvious choice.');
   await fala('Rita','Pick mine. He always says that.');
   const n=await S.escolhe(),m=cria(n,5,{iv:22,s:0});m.onde='Verdana Island';J.eq=[m];J.dx[n]=2;J.dx[n==127?109:127]=1;f.cria=n;MUNDO.tiraNpc(n==127?'c127':'c109');MUNDO.segue();som.fx('captou');
   await fala('',`${B[n][0]} is now your partner!`);
   if(n==127){await fala('André','HA! I knew it. I always know.');await fala('Rita','Fine. This one stays with me until somebody deserves it.')}
   else{await fala('Rita','Yes! I mean. Good choice. Very sensible.');await fala('André','Unbelievable. This one stays with me until somebody deserves it.')}
   await fala('Rita',`One of yours didn't get far. People saw a ${B[p0.n][0]} up on Terrace Road, running from everything that moves. Go east along Levada Walk and keep climbing.`);
   await fala('Rita','And Justa? When you find it, don\'t chase it. Call it. By its name.');
   f.s2a=1;MUNDO.tiraNpc(n==127?'c109':'c127');MUNDO.tiraNpc('r');MUNDO.tiraNpc('an');await MUNDO.refaz()})};
 /* ---- Verdana, dez anos depois ---- */
 S.gente=()=>{const f=f_(),o=[];if(!f.s2a)return o;const outra=f.cria==127?109:127;
  o.push(pes('s2r',903,'Rita',-12.6,12.6,.5,async()=>{await fala('Rita',(f.fg0||0)>=3?'It came back? It really came back! Then the others can, too.':'Levada Walk starts east of town, and Terrace Road is past it. Go on, love. I\'ll keep the kettle warm.')}));
  o.push(pes('s2a',901,'André',-14.9,12.7,-.4,async()=>{await fala('André',(f.fg0||0)>=3?'One down. I\'d say five to go, but I\'m not counting. I\'m counting.':'I have a League to run and I\'m standing in your garden, watching you two hold hands. That\'s friendship. Remember it.')}));
  o.push({k:'s2c',id:outra,n:B[outra][0],x:outra==127?-15.9:-11.6,z:12,ry:outra==127?.6:-.6,f:async()=>{som.cria(outra);await fala('',`${B[outra][0]} is waiting for somebody. It doesn't know who yet.`)}});
  o.push(pes('s2b',914,'Boatman',-3.2,14.4,1,'No crossings today. Not with lights walking on the water at night. Ask me again when the sea makes sense.'));
  o.push(pes('s2h',913,'Hotel Director',3.4,-6.4,-.8,'Ten years of fashion shows and not one lost bag. I almost miss the panic. Almost.'));
  o.push(pes('s2f',914,'Fruit Seller',-6.4,3.75,0,'Your garden was full of lights last night. I thought it was a party. I was a little hurt.',{longe:2.4}));
  return o};
 /* ---- o primeiro que foge: três paragens na Terrace Road, e à terceira chama-se pelo nome ---- */
 const FG={P:null,ocup:0};
 const fgPos=e=>{const P=FG.P;if(!P)return[0,-6];const p=e>=2?P.at(-1):P[e?4:2];return[p[0]+(e>=2?0:1.3),p[1]+(e>=2?3.2:0)]};
 S.fugitivo=P=>{FG.P=P;const f=f_(),m=J.mem?.hall[0],e=Math.min(2,f.fg0||0),[x,z]=fgPos(e);
  return{k:'fg0',id:m?m.n:16,n:m?nomeM(m):'',x,z,ry:0,shiny:m?svM(m):0,se:()=>!!(J.s2&&f_().s2a&&(f_().fg0||0)<3&&J.mem),longe:2.6,f:()=>S.chama()}};
 S.vigia=()=>{const f=J?.fl;if(!f||!J.s2||!f.s2a||FG.ocup||CUT.on||(f.fg0||0)>=2||typeof BAT!='undefined'&&BAT)return;const n=MUNDO.npc('fg0'),j=MUNDO.jg;if(!n?.a||!j)return;
  if(Math.hypot(n.a.x-j.x,n.a.z-j.z)>3.6)return;FG.ocup=1;const e=(f.fg0||0)+1,[x,z]=fgPos(e),m=J.mem.hall[0];som.cria(m.n);MUNDO.exclama(n.a);
  anda(n.a,x,z,7).then(()=>{f.fg0=e;n.x=x;n.z=z;n.a.vira(j.x,j.z);FG.ocup=0;aviso(e<2?`${nomeM(m)} ran further up the road`:`${nomeM(m)} has nowhere left to run`,'sim',2600);grava()})};
 S.chama=async()=>{const f=f_(),m=J.mem.hall[0],nm=nomeM(m);if((f.fg0||0)<2)return;
  await CENA(async()=>{const n=MUNDO.npc('fg0'),j=jus();n.a.vira(j.x,j.z);j.vira(n.a.x,n.a.z);
   await fala('',`${nm} has stopped. It\'s shaking. It doesn\'t know you.`);
   const q=await fala('','What will you do?',{esc:[`Call ${nm}`,'Step back']});if(q!=0)return;
   await fala('Justa',`${nm}.`);await pausa(.6);som.cria(m.n);
   for(let k=0;k<26;k++)part(n.a.x+(Math.random()-.5)*1.6,3+Math.random()*1.6,n.a.z+(Math.random()-.5)*1.6,{vy:-1.2,f:2.4,s:.16,c:'#fff6c0',v:1.6});
   await legenda('Something small and bright drifted down out of the sky and settled on its back.',3600);som.fx('captou');
   const c=cria(m.n,8,{iv:20,s:m.shiny?1:0,sx:m.sex||undefined,na:m.nature||undefined});if(m.nick)c.ap=m.nick;c.onde=m.caught||'';if(m.n===190&&m.mask)c.mascara=m.mask;J.dx[m.n]=2;
   (J.eq.length<6?J.eq:J.cx).push(c);f.fg0=3;MUNDO.tiraNpc('fg0');
   await fala('',`${nm} remembers you. ${nm} came back.`);
   await fala('','It\'s weaker than it was. The rest will come back with time.');
   await fala('Justa','Come on. Let\'s go and show them.')});grava()};
 /* ---- ligar tudo ---- */
 S.liga=()=>{S.nivela();
  GENTE.verdana=S.gente;CHEGA.verdana=()=>null;GATI.verdana=[];
  const d=TROCOS.find(t=>t.id=='vd1');if(d){d.outros=[...(d.outros||[]),P=>S.fugitivo(P)];const b=MAPAS.vd1;MAPAS.vd1=()=>{const m=b();m.sinc.push(S.vigia);return m}}
  OBJ.length=0;OBJ.push(()=>{const f=f_();if(!J.s2||!f.s2a)return;const m=J.mem?.hall[0];if((f.fg0||0)<3)return`Find ${m?nomeM(m):'your friend'} on Terrace Road. Leave Verdana to the east, along Levada Walk.`;return''})};
 S.liga();return S})();
