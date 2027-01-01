/* ---------- Stellamon 2: a história, das ilhas ao Gerês, à Galiza e à Liga ----------
   Vilã: Véspera (desenho do Bruno), a guardadora da Waiting House. Não rouba por maldade: tira a espera a quem ficou à porta.
   Nomes, falas e equipas são provisórios. */
const S2=(()=>{
const S={X:{}},D=S2D;
/* ---- caras novas, a partir dos modelos que já existem ---- */
{const nv=(id,b,c,e)=>{VARG[id]=[b,c,e??1];ROSTO[id]={...ROSTO[b]};RIG[id]=RIG[b]},CZ=[[40,40,72,92,98,98],[24,24,56,58,62,64],[248,200,72,214,222,230],[248,184,72,200,208,216]];
/* Véspera, a vilã: modelo próprio, feito a partir do desenho do Bruno */RIG[957]=[[.085,.6,0],[.14,1.01,0],[1.13,0]];ROSTO[957]={y:1.345,iris:'#c81e2c',iris2:'#5e0a14',sob:'#1a2a5c',cab:[.017,.051,.212],esp:.012,ang:.3,semi:.7,boca:'canto',pestana:1,pele:'#f3cdb8',lash:'#141a38'};nv(958,907,CZ);nv(959,928,CZ);nv(960,912,[[248,184,56,34,148,150],[248,200,104,70,180,176]],.9);nv(961,913,[[200,40,40,58,142,76]]);nv(962,914,[[248,248,232,250,206,70],[232,232,216,236,190,60]]);nv(963,908,[[24,152,120,58,118,220],[56,152,136,90,150,230]]);nv(964,913,[[200,40,40,92,106,126]]);nv(965,915,[[120,72,40,122,64,152]]);nv(966,907,[[40,40,72,226,222,238],[24,24,56,178,174,200],[248,200,72,150,118,214],[248,184,72,150,118,214]]);nv(967,913,[[200,40,40,44,38,44],[40,136,72,240,122,40]])}
const AM=957,SN=[958,959],MT=960,PV='Matilde';
/* ---- crachás ---- */
{const p=(d,f)=>`<path d="${d}" fill="${f}"/>`,s=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
[['Levada','#4fae6a','#1f6a44','#eaffd8',s('M24 40Q34 32 44 40T64 40T80 36','#dff6ff',5)+s('M24 54Q34 46 44 54T64 54T80 50','#9fe0f4',5)+p('M50 60C62 60 68 68 66 78C54 80 48 72 50 60Z','#ffd23f')+p('M48 60C36 60 30 68 32 78C44 80 50 72 48 60Z','#ff8ab0')],
['Beacon','#f2b61e','#b8700a','#fff6d0',p('M42 78L45 44H55L58 78Z','#fffaf0')+p('M41 40H59V46H41Z','#c8452f')+c(50,33,8,'#fff3a0')+s('M30 26L38 30M70 26L62 30M28 40H38M72 40H62','#fff3a0',4)],
['Sail','#5b95ea','#1f4a98','#e8f4ff',p('M52 24V66H28Q44 48 52 24Z','#fffaf0')+p('M56 32V66H74Q70 46 56 32Z','#ffd23f')+p('M24 70H78Q72 82 50 82T24 70Z','#c8452f')],
['Castle','#8a9aac','#46566a','#eef4fa',p('M28 80V40H36V46H44V40H56V46H64V40H72V80Z','#e8ecf2')+p('M44 80V66Q50 58 56 66V80Z','#46566a')+s('M50 40V24','#d9b45a',3)+p('M50 24L66 29L50 35Z','#c8452f')],
['Ember','#e8542a','#8a1c10','#ffe0b0',p('M50 22C66 40 72 52 66 66C62 78 38 78 34 66C30 54 42 48 50 22Z','#ffd23f')+p('M50 46C58 56 60 62 56 70C52 75 46 74 44 69C42 62 48 58 50 46Z','#fff6d8')],
['Night','#3a3468','#141230','#c8b8ff',p('M60 26A26 26 0 1 0 74 66A22 22 0 1 1 60 26Z','#ffe9a8')+c(68,40,3,'#fff')+c(76,52,2.2,'#fff')+c(62,54,2,'#fff')],
['Shell','#a58ad8','#4a2f8a','#f4ecff',p('M50 80L24 46Q28 28 50 26Q72 28 76 46Z','#fff3dc')+s('M50 76V32M50 76L36 34M50 76L64 34M50 76L28 44M50 76L72 44','#c9a878',3)],
['Crater','#5a3a44','#1c1418','#ffb070',p('M20 78L42 40H58L80 78Z','#8a7a78')+p('M42 40H58L62 50L54 47L50 58L45 48L38 50Z','#ff7a2a')+c(46,28,5,'#e8dcd4')+c(56,22,6,'#cfc4c0')]].forEach(([n,a,b,k,i],j)=>Object.assign(CRA[j],{n,a,b,k,i,fr:0}))}
/* ---- níveis e selvagens ---- */
const LIN1=n=>LIN.find(l=>l.includes(n));
/* a forma certa de uma linha para um nível: sobe se já tem idade para isso, desce se ainda não tem */
const idade=S.idade=(n,l)=>{const L=LIN1(n);if(!L)return n;let i=L.indexOf(n);while(i>0&&(EVO[L[i-1]]?.[1]||0)>l)i--;while(i<L.length-1&&(EVO[L[i]]?.[1]||99)+7<=l)i++;return L[i]};
const niv=t=>D.NIV[t]||[40,43];
{for(const k in D.NOVAS)TAB[k]=D.NOVAS[k].map(([n,p,b])=>[n,...niv(k),p,b||0]);
 const CEDO=new Set();for(const l of LIN)if(l.some(n=>[1,4,7,109,127].includes(n)))for(const n of l)CEDO.add(n);
 const LEND=new Set();for(const l of LIN)if(l.some(n=>LEN.includes(n)))for(const n of l)LEND.add(n);for(const n of LEN)LEND.add(n);for(const n of[195,196])LEND.add(n);
 for(const k in TAB){const z=D.NIV[k];if(!z||ZNJ().includes(k))continue;const T_=TAB[k];for(let i=T_.length-1;i>=0;i--)if(LEND.has(T_[i][0]))T_.splice(i,1);if(z[1]<45)for(let i=T_.length-1;i>=0;i--)if(CEDO.has(T_[i][0]))T_.splice(i,1);for(const r of T_){const topo=r[3]<=3;r[1]=z[0];r[2]=topo?z[1]+1:z[1];r[0]=idade(r[0],z[0])}}
 function ZNJ(){return['verdana','costaV','vd_soc','vd_are','vd_cin','vd_fal','vd_nev','vd_cra']}}
/* o dragão de camuflagem fica nos 5% em todo o lado */
for(const k in TAB){const c=TAB[k].filter(r=>r[0]==166),o=TAB[k].reduce((t,r)=>t+(r[0]==166?0:r[3]),0);if(c.length&&o)for(const r of c)r[3]=o*.05/.95/c.length}
/* ---- ajudas ---- */
const A=k=>MUNDO.npc(k)?.a,JS=()=>MUNDO.jg,ME=()=>J.mem?.hall||[],nm=m=>m.nick||B[m.n][0],sv=m=>(m.shiny?1:0)|(m.sex=='f'&&FEMF[m.n]?2:0)|((m.n===190?m.mask||0:0)<<2);
const livreP=(x,z,r=.5)=>{if(!MAPA.livre(x,z)||MAPA.nada?.(x,z)&&!MAPA.livre(x,z))return 0;for(const c of MAPA.col){if(c.off)continue;if(c.x0!=null?x>c.x0-r&&x<c.x1+r&&z>c.z0-r&&z<c.z1+r:Math.hypot(x-c.x,z-c.z)<c.r+r)return 0}for(const p of MAPA.portas)if(p.r?Math.hypot(x-p.x,z-p.z)<1.5:x>p.x0-1&&x<p.x1+1&&z>p.z0-1&&z<p.z1+1)return 0;return 1};
const perto=S.perto=(x,z,evita=[])=>{for(let r=0;r<9;r+=.6)for(let i=0;i<(r?12:1);i++){const X=x+Math.cos(i*PI/6)*r,Z=z+Math.sin(i*PI/6)*r;if(livreP(X,Z)&&!evita.some(p=>Math.hypot(p[0]-X,p[1]-Z)<.95))return[X,Z]}return[x,z]};
/* traz alguém para ao pé do Justa, já virado para ele */
const traz=async(k,id,n,dx,dz,o={})=>{const j=JS(),L=[[j.x,j.z],...(S._ev||=[])],[x,z]=perto(j.x+dx,j.z+dz,L);S._ev.push([x,z]);const q=await MUNDO.poeNpc({k,id,n,x,z,ry:Math.atan2(j.x-x,j.z-z),fixo:1,...o});return q.a};
const cena=f=>CENA(async()=>{S._ev=[];JS().v=0;const antes=[];await f();S._ev=[]});
const sai=(...ks)=>ks.forEach(k=>MUNDO.tiraNpc(k));
const T_=(l)=>Math.max(l,Math.min(l+3,Math.max(...J.eq.map(m=>m.l))-1));
const eqN=(L)=>L.map(([n,l,g])=>[idade(n,l),l,g]);
const barco=async(m,x,z,ry,t)=>{await cortina(1,.4);som.fx('Water');if(t)await legenda(t,2800);await MUNDO.vai(m,x,z,ry)};
const cria2=()=>f_().cria==127?109:127,linha2=l=>idade(cria2(),l);
const faisca=(a,c='#fff6c0')=>{for(let k=0;k<26;k++)part(a.x+(Math.random()-.5)*1.6,3+Math.random()*1.6,a.z+(Math.random()-.5)*1.6,{vy:-1.2,f:2.4,s:.16,c,v:1.6})};
const rouba=(a,b)=>{for(let k=0;k<34;k++)part(a.x+(Math.random()-.5)*.8,.4+Math.random()*1.4,a.z+(Math.random()-.5)*.8,{vx:(b.x-a.x)*.7,vz:(b.z-a.z)*.7,vy:.6+Math.random(),f:1,s:.26,c:k%3?'#ffe9a8':'#bfe6ff',v:1.3,t:-k*.02})};
/* ---- os amigos que voltam ---- */
const volta=async(i,l)=>{const m=ME()[i],n=m.n,a=A('fg'+i);if(a&&S.reencontro)await S.reencontro(a,m,i);
 const c=cria(n,l,{iv:22,s:m.shiny?1:0,sx:m.sex||undefined,na:m.nature||undefined});c.oldFriend=i+1;if(m.nick)c.ap=m.nick;c.onde=m.caught||'';if(n===190&&m.mask)c.mascara=m.mask;J.dx[n]=2;const cheia=J.eq.length>5;(cheia?J.cx:J.eq).push(c);f_()['fg'+i]=3;sai('fg'+i);await fala('',`${nm(m)} came back.${cheia?' Your team is full, so it will wait in the Box.':''}`);grava()};
const FG=[null,
{map:'r10b',l:21,onde:'Golden Plains',d:'Something cries among the sunflowers there. It won\'t come near people.',f:async()=>{const m=ME()[1],n=nm(m);await fala('',`${n} is hiding in the tall gold grass. When you step closer, it steps back. It looks hungry.`);const q=await fala('','What will you do?',{esc:[J.it.cha?'Leave some tea and sit down':'Sit down and wait','Step back']});if(q)return;if(!J.it.cha)return fala('','You sit for a long time. It watches you. It would come for something warm to drink. You have no Lemon Balm Tea. Try a striped awning in town.');J.it.cha--;await cena(async()=>{await cortina(1,.5);await legenda('You put the cup down, sat with your back to it, and talked about nothing. The weather. The road. Vianela.',4200);await cortina(0,.5);await fala('','The cup is empty. Something is breathing behind your shoulder.');await volta(1,21)})}},
{map:'r7d',l:31,onde:'Dune Boardwalk',d:'Two people in grey have been seen cornering a Stellamon between Cape Ondaria and Aveira.',f:async()=>{const m=ME()[2],n=nm(m);await cena(async()=>{const a=await traz('s1',SN[0],'Snuffer',-1.8,-1.2),b=await traz('s2',SN[1],'Snuffer',1.8,-1.2);await fala('Snuffer','Easy. It\'s nearly done. This one held on to its light harder than the others.');await fala('Snuffer','Who\'s that? Oh. It\'s HIM. It\'s the one it was holding on to.')});if(!await luta('Snuffers',SN,eqN([[94,30],[27,30],[157,31],[37,31]]),{mus:'ordem',fim:'It bit me. It doesn\'t know who you are and it still bit me for you.'})){sai('s1','s2');return}sai('s1','s2');await cena(async()=>{await fala('',`${n} stands between you and the path they ran down. It isn't sure why.`);await volta(2,31)})}},
{map:'cume',l:36,onde:'Summit Trail, on Mount Stella',d:'A strong Stellamon guards the snow up there and lets nobody past.',f:async()=>{const m=ME()[3],n=nm(m);await fala('',`${n} bars the path. It remembers how to fight. It doesn't remember what for.`);const q=await fala('','Battle it?',{esc:['Yes','Not yet']});if(q)return;const c=cria(m.n,36,{iv:22,s:m.shiny?1:0,sx:m.sex||undefined});if(m.nick)c.ap=m.nick;const r=await combate({tipo:'selvagem',eq:[c],semCaptura:'It\'s somebody\'s friend. It can\'t remember whose.',semFuga:1,mus:'andre'});if(r=='perdeu')return MUNDO.derrota();await cena(async()=>{await fala('',`${n} sits down in the snow. That last move was one you taught it.`);await volta(3,36)})}},
{map:'vm_b',l:47,onde:'Northern Ridge, above Vianela',d:'It runs from people, but it stops for Stellamon it used to know.',f:async()=>{const m=ME()[4],n=nm(m),am=J.eq.find(q=>[0,1,2,3].some(i=>ME()[i]&&q.n==ME()[i].n&&(f_()['fg'+i]||0)>=3));if(!am)return fala('',`${n} watches you from the rocks and won't come down. It keeps looking behind you, as if somebody were missing. Maybe an old friend from your team could reach it.`);await cena(async()=>{await fala('',`${NOM(am)} walks out in front of you, all by itself. ${n} comes down from the rocks one step at a time.`);som.cria(am.n);await pausa(.5);await legenda('They stood nose to nose for a while. Whatever they said, it wasn\'t for you.',3400);await volta(4,47)})}}];
const fgNpc=i=>P=>{const m=ME()[i];return{k:'fg'+i,id:m?m.n:16,n:m?nm(m):'',x:P?P[P.length-2][0]+1.4:0,z:P?(P[P.length-2][1]+P[P.length-1][1])/2:0,ry:0,shiny:m?sv(m):0,q:()=>1,longe:2.4,se:()=>!!(f_().fg0>=3&&ME()[i]&&(f_()['fg'+i]||0)<3),f:()=>FG[i].f()}};
S.X.cume=()=>{const[x,z]=perto(1,12);return[{...fgNpc(3)(null),x,z}].filter(n=>n.se())};
/* os da caixa: sem missão, reconhecem-se pelo nome */
const CXR=['r11b','r10c','r9b','r8b','r7b','r6b','r5b','r3b','r1c','ge_a'],cxNpc=(i,rota)=>P=>{const m=J.mem?.caixa?.[i];return{k:'cx'+i,id:m?m.n:16,n:m?nm(m):'',x:P[1][0]-1.5,z:P[1][1]+3,ry:.6,shiny:m?sv(m):0,longe:2.2,se:()=>!!(m&&f_().fg0>=3&&!f_()['cx'+i]),f:async()=>{const n=nm(m);await fala('',`A ${B[m.n][0]} looks up from the grass. It doesn't run. It tilts its head, as if you were a word it nearly knows.`);const q=await fala('','You know this one.',{esc:[`Call ${n}`,'Leave it be']});if(q)return;som.cria(m.n);faisca(A('cx'+i));som.fx('captou');const z=niv(TROCOS.find(t=>t.id==rota).tab),l=z[0],c=cria(idade(m.n,Math.max(l,m.lvl>l?40:l)),l,{s:m.shiny?1:0,sx:m.sex||undefined});if(m.nick)c.ap=m.nick;c.onde=m.caught||'';J.dx[c.n]=2;const ch=J.eq.length>5;(ch?J.cx:J.eq).push(c);f_()['cx'+i]=1;sai('cx'+i);await fala('',`${n} came back.${ch?' It will wait for you in the Box.':''}`);grava()}}};
/* ---- luzes caídas: cada uma dá uma Stellar Form ---- */
SF.TERRA[6]='Dourin Valley';
S.LUZ=[['geres',159,'A light resting in the heather with six smaller ones around it, all joined by a thread too thin to see. When you kneel down, they rearrange themselves to make room.'],['verdana',25,'A light no bigger than a crumb, buzzing against a drainpipe. It has the look of something small that has always wanted to be big.'],['almenda',3,'A light caught in the olive leaves, humming the tune the choir forgot to finish.'],['tagira',110,'A light floating over the river steps, warm as a street fire in June.'],['obela',121,'A light asleep in the crack of the old wall. It smells very faintly of bread.'],['alcoba',195,'A light resting in a white rose. It isn\'t in any hurry. It has waited longer than this.'],['alcoba',196,'A light beside the sword on the grass. It stands very straight, for a light.'],['ondaria',9,'A light turning in the foam, going out with each wave and coming back with the next.'],['mondela',183,'A light on the library step, blinking in a way that feels like somebody else\'s idea.'],['monte',128,'A light sitting on a fence post in the snow, facing the road.'],['trasmonte',190,'A light with a very small cowbell inside it. You\'re almost sure.'],['dourin',6,'A light curled around a vine stake, red at the middle.'],['barcela',80,'A light in the bottom of a cracked pot. The crack lets it out in stripes.'],['vianela',57,'A light in the pumpkin patch, grinning. You didn\'t know a light could grin.'],['compostella',82,'A light in the middle of the square. Everyone walks around it without looking. It\'s used to that.'],['ribera',75,'The light she took from Zékurog in front of you. It found its own way home, and then it waited for you to come and see.',()=>f_().qui]];
{const N={};for(const[mapa,n,t,se]of S.LUZ){const i=N[mapa]=(N[mapa]||0)+1,a=S2M.EX[mapa];S2M.EX[mapa]=m=>{a?.(m);const v=MUNDO.VP[mapa],on=()=>!!(f_().fr&&!J.luz?.[n]&&(!se||se()));let P=null;for(let r=2.4;r<13&&!P;r+=.7)for(let q=0;q<14&&!P;q++){const x=v[0]+Math.cos(q*.45+i*2.1)*r,z=v[1]+Math.sin(q*.45+i*2.1)*r;if(m.livre(x,z)&&m.livre(x,z+.7)&&!m.duro?.(x,z)&&!m.col.some(c=>c.x0!=null?x>c.x0-.6&&x<c.x1+.6&&z>c.z0-.6&&z<c.z1+.6:Math.hypot(x-c.x,z-c.z)<c.r+.6)&&!m.portas.some(p=>p.r&&Math.hypot(p.x-x,p.z-z)<1.6))P=[x,z]}if(!P)return;brilhoQ(m,P[0],P[1],'#c8b4ff',()=>!on(),1.1);m.ativ.push({x:P[0],z:P[1],verbo:'Touch',ligado:on,f:async()=>{await fala('',t);await SF.ganha(n);grava()}})}}}
/* ---- substituir a gente toda ---- */
const G0={...GENTE},pos0={};
const ESP=/^(Rita|André|Gaspar|Francisca|Gustavo|Edgar|Prof\. Nónio|The Traveler|Traveler|\?\?\?|Filomena|Ferreirinha|Caetano|Dr\. Anselmo|Baltasar|Tomé|Brites|Amelie|Cristian)$/;
const sitios=k=>{if(pos0[k])return pos0[k];let L=[];try{L=G0[k]?.()||[]}catch(e){}return pos0[k]=L.filter(n=>n&&n.id>900&&!ESP.test(n.n)&&!n.gelOk).map(n=>[n.x,n.z,n.ry||0])};
for(const k in D.VL)GENTE[k]=()=>{const P=sitios(k),o=D.VL[k].slice(0,Math.max(P.length,0)).map((v,i)=>{let[x,z,ry]=P[i];if(!livreP(x,z,.15)&&MAPA.id==k)[x,z]=perto(x,z);return{k:'v2_'+k+i,id:v.id,n:v.n,x,z,ry,civil:1,f:()=>fala(v.n,v.t)}});if(/^(estela|pinhela|piodela|mertela|luzia|aveira)$/.test(k)){try{for(const n of G0[k]())if(n.id<900)o.push(n)}catch(e){}}return[...o,...(S.X[k]?.()||[])]};
for(const k in D.CASA){const v=D.CASA[k];if(!v){GENTE[k]=()=>[];continue}const[id,n,t]=v.split('|');GENTE[k]=()=>{const p=sitios(k)[0]||[.7,-.3,0];return[{k:'c2_'+k,id:+id,n,x:p[0],z:p[1],ry:p[2],civil:1,f:()=>fala(n,t)}]}}
for(const k of['castelo','bosque','casteloV','torreE','pedreira','jardimF','enseada','pomar','abismo','sonho','lembranca0','lembranca2','fundo','cabana'])GENTE[k]=()=>S.X[k]?.()||[];
/* treinadores */
{const usa={},pega=(g,n)=>{const L=D.TR[g],i=usa[g]||0,o=[];for(let q=0;q<n&&i+q<L.length;q++)o.push(L[i+q]);usa[g]=i+o.length;return o};S.TRN={};
 const eqp=(tab,k,i,n)=>{const T=(TAB[tab]||[]).filter(r=>r[3]>=5),U=T.length?T:TAB[tab]||[[68,40,42,5]],R=rngT(k+i),z=niv(tab);return[...Array(n)].map((_,j)=>{const r=U[Math.floor(R()*U.length)];return[r[0],z[0]+1+Math.floor((i+j)/2)]})};
 const ordemM=['ve_a','vd1','vd2','vd4','vd5','ve_b','r11c','r11b','r11','r10c','r10b','r10','antas','r9c','r9b','r9','r8c','r8b','r8','r7c','r7','r6c','r6','r5c','r5','r4','r4b','r4c','r3c','r3b','r2c','r2b','r1c','r1b','vm_a','vm_b','ge_a','ga_a','ga_b','ni_a','nn1','nn3','vitoria','vitb','vitc'];
 const T2=new Set(['ga_a','ga_b','vitoria','vitb','ge_a','vm_a','r4','r4b','r4c','r2c','r2b','r10c','r10b','r8b','r8c','ve_a','vd1','vd2','vd4','vd5','ni_a','nn1','r11c','r11b']);
 for(const k of ordemM){const g=D.PARA(k);if(!g||!D.TR[g])continue;S.TRN[k]=pega(g,T2.has(k)||/^(r9|r3|r1|r5|r6|r7|antas)/.test(k)?2:1)}
 const f7=g=>g.id==907;
 for(const d of TROCOS){const L=S.TRN[d.id]||[],z=niv(d.tab);d.niv=[z[0]+1,z[1]+1];d.forte=0;const O=[];if(d.id=='vd1')O.push(P=>SEQ.fugitivo(P));FG.forEach((q,i)=>{if(q&&q.map==d.id)O.push(fgNpc(i))});const c=CXR.indexOf(d.id);if(c>=0)O.push(cxNpc(c,d.id));/* as estradas feitas à mão já trazem o sítio de cada pessoa: sem isto o jogo parava ao entrar (ecrã preto) */const SI=(d.gente||[]).map(g=>g.pos).filter(Boolean);d.outros=O;d.gente=L.slice(0,d.pernas==null?SI.length:99).map((g,i)=>({...(d.pernas==null?{pos:SI[i]}:{}),id:f7(g)?SN[i%2]:g.id,nome:g.nome,antes:g.antes,fim:g.fim,depois:g.depois,n:z[0]<8?1+i:z[0]<30?2:3}));
  const a=GENTE[d.id];GENTE[d.id]=()=>a().map(n=>{if(!livreP(n.x,n.z,.2)){const[x,z]=perto(n.x,n.z);n={...n,x,z}}return n.n=='Snuffer'&&n.tr?{...n,tr:{...n.tr,mus:'ordem'}}:n})}
 for(const k of['r1','r2','r3','r4','r5','r6','r7','r8','r9','r10','r11','antas','vitoria','cume','cumeA','cumeB','vulcao','mar1','mar2','mar3','mar4','mar5','mar6']){const L=S.TRN[k]||[];GENTE[k]=()=>{let P=[];try{P=(G0[k]?.()||[]).filter(n=>n&&n.tr&&n.id>900).map(n=>[n.x,n.z,n.ry||0])}catch(e){}const z=niv(k);return[...L.slice(0,P.length).map((g,i)=>({k:'t2_'+k+i,id:g.id==907?SN[i%2]:g.id,n:g.nome,x:P[i][0],z:P[i][1],ry:P[i][2],f:()=>fala(g.nome,g.depois),tr:tr('t2_'+k+i,g.antes,eqp(k,k,i,z[0]<30?2:3),g.fim,{ve:4.8,ia:.8,...(g.id==907?{mus:'ordem'}:{})})})),...(S.X[k]?.()||[])]}}}
/* ---- chegadas, portas e gatilhos: só os desta história ---- */
for(const k in CHEGA)delete CHEGA[k];for(const k in GATI)delete GATI[k];for(const k in BLOQ)if(!/^el\d$|^estadio$/.test(k))delete BLOQ[k];for(const k of['ginT','ginP','ginPa','ginF','ginD','uni','dourin','fundo'])delete ENTRA[k];
const fecha=(q,t)=>()=>fala(q,t);
const VELHOS={barcela:['ginB','The old gym is a pottery school now. A sign on the door reads: "Class in progress. If you hear a crash, that was on purpose."'],dourin:['ginD','Ferreirinha\'s gym has gone back to being a cellar. Through the window you can see barrels, and Ferreirinha, asleep on one.'],trasmonte:['ginT','Shut for the season. A row of masks hangs in the window. One of them follows you with its eyes.'],monte:['ginM','The ice has melted off the old gym floor. Somebody has planted cabbages.'],mondela:['ginP','A note on the door in five different handwritings: "We have gone to the League. All of us."'],ondaria:['ginO','A postcard is pinned to the door. It just says "WAVE".'],obela:['ginPa','The big oven is cold. There\'s flour on the step, and in the flour a drawing of a loaf, waving.'],tagira:['ginF','The fado house opens on Sundays. Through the shutters you can see the chairs, all turned to face the same corner.']};
const barra=(k,f)=>{const a=BLOQ[k];BLOQ[k]=p=>f(p)||a?.(p)||null};
for(const k in VELHOS)barra(k,p=>p.m==VELHOS[k][0]?fecha('',VELHOS[k][1]):null);
const ins=n=>J.ins>=n;
barra('verdana',p=>p.m=='mar1'&&!ins(3)?fecha('','The sea is dark, and lights move on it that aren\'t boats. This isn\'t the way.'):p.m=='mar2'&&!ins(7)?fecha('','The Nine Isles are a long way out. Without a proper boat, the current brings you straight back.'):null);
barra('tagira',p=>p.m=='mar1'&&!ins(3)?fecha('','The sea is too dark to cross on your own yet.'):null);
barra('algaria',p=>p.m=='vitoria'&&!(ins(8)&&f_().qui)?fecha('Ferry Captain','That road goes up to the League. Eight Badges, or a very good story. You\'ve got neither yet.'):null);
barra('luzia',p=>p.m=='r11b'&&!ins(2)?fecha('Pot Fisher','North? With grey folk on the road? Leandro\'s asking everyone to stop by the Algaria Gym first. It\'s back the way you came.'):null);
barra('aveira',p=>p.m=='r7c'&&!ins(3)?fecha('Boatwoman','The drawbridge to the woods is up. Marisol works the crank, and she only works it for people she\'s lost to.'):null);
barra('vimara',p=>p.m=='r4c'&&!ins(4)?fecha('Castle Guard','The south gate\'s shut. Captain\'s orders. You want it open, you ask her. She\'s in the castle, in the armour.'):null);
barra('ribera',p=>p.m=='r2c'&&!ins(5)?fecha('Student','Professor Gustavo says nobody leaves town without sitting his exam! I think he means you!'):p.m=='mar4'?fecha('','The current runs out to nothing here. Better not.'):null);
barra('nineisles',p=>p.m=='mar3'?fecha('Harbour Master','Out there the map stops. So do we.'):p.m=='mar2'&&0?null:null);
barra('monsara',p=>p.m=='mo_b'&&!ins(6)?fecha('River Guard','The border bridge is shut while they look for people in grey. If a Keeper from up in the park vouches for you, that\'s different.'):null);
barra('compostella',()=>null);barra('geres',p=>p.m=='quieto'&&!f_().cartaA?async()=>{await fala('','A door in the rock. It has no handle and no lock. When you put your ear to it, you can hear breathing. Hundreds of them, all together, all very quiet.');await fala('','It won\'t open.')}:null);
/* ---- barcos ---- */
S.barqueiro=async()=>{const f=f_();if(!f.mat1)return fala('Boatman','No crossings today. Not with lights walking on the water at night. Ask me again when the sea makes sense.');if(!ins(1))return fala('Boatman','My Matilde says you\'re the real thing. Win Jacinta\'s Badge and I\'ll take you across myself. I\'d like to see somebody sensible on that coast.');const L=['Algaria'];if(ins(7))L.push('The Nine Isles');const q=await fala('Boatman',f.alg?'Where to?':'Right then. Algaria, before dark. Sit in the middle and don\'t sing.',{esc:[...L,'Not yet']});if(q>=L.length)return;return q==1?barco('nineisles',0,14,PI,'A day and a night, and then green mountains standing in the sea.'):barco('algaria',16,7,-PI/2,f.alg?null:'Behind them, one by one, the windows of Verdana went out.')};
const cais=(k,n,id,x,z,ry,f)=>({k,id,n,x,z,ry,f});
S.X.algaria=()=>[];
/* ---- VERDANA ---- */
GENTE.verdana=()=>{const f=f_();if(!f.s2a)return[];const o=[];const outra=cria2();
 if(!f.mat1){for(const n of SEQ.gente())if(n.k!='s2b')o.push(n)}else o.push({k:'s2h',id:913,n:'Hotel Director',x:3.4,z:-6.4,ry:-.8,f:()=>fala('Hotel Director',f.fim2?'Champions stay free. It\'s a very small discount, because you live next door.':'Matilde carried a guest\'s suitcase up four floors to impress you. The guest was still inside the elevator.')},{k:'s2f',id:914,n:'Fruit Seller',x:-6.4,z:3.75,ry:0,longe:2.4,f:()=>fala('Fruit Seller','Take a passion fruit. If your face does that, it\'s ripe.')});
 o.push(cais('s2b','Boatman',914,-3.2,14.4,1,S.barqueiro));
 if(f.mat1&&!f.alg)o.push(cais('s2r','Rita',903,-12.6,12.6,.5,()=>fala('Rita','I\'m taking the morning boat. If anybody knows why lights would leave a Stellamon, it\'ll be in a library. Meet me on the south coast, and get there in one piece. I\'ve only got the one of you.')));
 if(f.fim2)o.push(...S.pos());return o};
CHEGA.verdana=()=>{const f=f_();if(f.fim2&&!f.epi)return S.epilogo;if((f.fg0||0)<3||f.mat1)return null;return async()=>{const l=T_(8);await cena(async()=>{const a=await traz('mt',MT,PV,1.6,-1),j=JS();const c=await traz('mc',cria2(),B[cria2()][0],2.6,-1.2);som.cria(cria2());
  await fala(PV,'You\'re him. You\'re HIM. You\'re the one with the statue.');await fala('Justa','There isn\'t a statue.');await fala(PV,'There should be! I\'m Matilde. My dad drives the boat. And THIS followed me home from your garden.');
  await fala(PV,`${B[cria2()][0]} sat outside my door all night. I said go home. It said no. With its eyes. So I think it's mine? Or I'm its.`);const r=await traz('r',903,'Rita',-1.8,-.4);await fala('Rita','That\'s the one nobody chose. Well. Somebody has now.');await fala('Rita','It decided on its own, Justa. I\'d leave it.');await fala(PV,'Is she your GIRLFRIEND?');await fala('Rita','Since before the statue.');await fala('Justa','There isn\'t a statue.');await fala('Rita','He leaves his tea on the stairs. I step over it every morning. I still like him.');
  await fala(PV,'I\'m going to be Champion. I\'m thirteen, so I\'ve got loads of time, but I\'d like to start now. With you. Right now. Please.')});
 if(!await luta(PV,MT,[[cria2(),Math.max(6,l-1)],...(l>8?[[16,l-2]]:[])],{mus:'andre',din:400,fim:'I LOST TO JUSTA! Did everybody see? I lost to him PROPERLY!'})){sai('mt','mc','r');return}
 f.mat1=1;await cena(async()=>{await fala(PV,'I\'m going to catch up. Then I\'m going to overtake. I\'ll wave when I do it.');await fala('Rita','I like her. She\'s like André, if André listened.');await fala('Rita',`One came back when you called it. That means the light isn't gone for good. It's somewhere. Your other friends went home to the mainland, so that's where we go.`);await fala('Rita','You\'ll need Badges again. The Leaders won\'t let anyone near the bad roads without them. Jacinta\'s gym is just there, on the road down to the dock.')});sai('mt','mc','r');await MUNDO.refaz();grava()}};
/* ---- Coast Road: a Shell Horn tem de chegar antes da água, porque o ginásio da Marisol fica do outro lado ---- */
{const da=async()=>{if(J.it.concha)return fala('Shell Collector','Walk straight in and hold on. It always comes. I\'ve never once seen it arrive tidy.');await fala('Shell Collector','Stop there. The road does carry on, but it carries on over THERE, and the sea\'s in the middle.');await fala('Shell Collector','Every shell on this beach, I\'ve turned over twice, looking for one that sings. Found it this morning. It doesn\'t sing. It shouts.');await fala('Shell Collector','Here, you have it. Blow it at the water\'s edge and something big will come and carry you. I\'ve got neighbours to think about.');await MUNDO.recebe('concha',1);await fala('','Just walk into the sea to ride across.');grava()};
 S.X.r8=()=>[{k:'s2c',id:912,n:'Shell Collector',x:.3,z:-4.6,ry:.5,q:()=>!J.it.concha,f:da}];
 /* quem chega à água sem a buzina é chamado por ela */
 MUNDO.semBuzina=()=>{const n=MAPA?.id=='r8'&&!CUT.on&&MUNDO.npc('s2c');if(!n)return 0;MUNDO.usa(n);return 1}}
/* ---- ginásios ---- */
const KEEP={};/* do 2.º ginásio em diante, cada líder tem uma Stellar Form na equipa */
const LUZL={2:25,3:121,4:190,5:75,6:183,7:57,8:9};const lider=(m,i,id,n,x,z,antes,eq,fim,dep,o)=>{const[t1,t2,t3]=o.tr||[];GENTE[m]=()=>{const f=f_(),L=[{k:'lider',id,n,x,z,ry:0,q:()=>!ins(i),f:()=>fala(n,dep),tr:!ins(i)?tr('lid2_'+i,antes,eq,fim,{ve:0,arena:o.arena,mus:'mestre',ia:.78,iv:12+i,din:1500+i*700,desafio:`${n}, ${o.tit}, accepts your challenge!`,luz:LUZL[i],f:()=>S.ganhou(i)}):undefined}];(o.tr||[]).forEach((q,j)=>L.push({k:o.pre+'_t'+(j+1),id:q[0],n:q[1],x:q[2],z:q[3],ry:q[4],f:()=>fala(q[1],q[8]),tr:tr(o.pre+'_t'+(j+1),q[5],q[6],q[7],{ve:q[9]??4,arena:o.arena,ia:.75})}));return L};KEEP[i]=o};
lider('gV',1,961,'Jacinta',0,-11.6,'Wipe your feet. Now again. I crocheted half of this garden. The other half grew, and it\'s jealous. Everything in here is bigger than it ought to be, and I like it that way. Let\'s see if your stitches hold.',[[10,11],[30,12],[13,13],[178,14]],'Well. You pulled one thread and the whole thing came undone. Good. I was bored of that colour.','If something looks too serious, knit it a hat. That goes for everything. I\'ve done the hedge.',{pre:'gv',arena:'ilha',tit:'Keeper of the Flowers',tr:[[912,'Bud Picker Olga',-3,-1.5,PI/2,'You\'re standing on a petal!',[[30,10],[10,10]],'It was already a bit squashed.','Jacinta knows every flower by name. She calls them all Maria.'],[914,'Gardener Tibério',3,-4,-PI/2,'I prune. That\'s all I\'ll say.',[[13,10],[43,11]],'Pruned.','If you talk to them, they grow. If you sing, they lean away.']]});
lider('gA',2,962,'Leandro',0,-11.6,'Sit down, sit down. No? People come in for a trim and go out with a thunderstorm. I cut hair until six and I make sparks after that. It\'s ten past six. Mind your fringe.',[[72,16],[36,17],[72,17],[25,19]],'Power cut! Ha! Look at that. I can see the stars from in here. And the cape still looks fantastic.','Moushock. It never grew into anything. It never wanted to. I respect that. Nobody ever got the Leandro they were expecting either.',{pre:'ga',arena:'ilha',tit:'Barber and Keeper of the Beacon',tr:[[911,'Bulb Boy Nelo',-3,-1.5,PI/2,'I change the lamps! All of them! ALWAYS!',[[72,15],[191,15]],'Darkness.','There are four hundred. By the time I finish, the first one\'s gone.'],[913,'Electrician Ausenda',3,-4,-PI/2,'Don\'t touch the green one. You touched the green one.',[[36,16],[72,16]],'I did warn you about the green one.','It\'s fine. Your hair will go down by Thursday.']]});
lider('gE',3,963,'Marisol',0,-11.6,'They told me girls didn\'t fly! So I went up and asked the sky, and the sky didn\'t mind! That\'s my plane behind me. Hold on to something. No, not the scarf!',[[47,28],[44,28],[192,29],[31,29],[18,31],[121,32]],'WOOO! Did you feel that? You turned my own wind round!','The wind doesn\'t remember anybody. It comes back anyway. I learned to fly on that.',{pre:'ge',arena:'praia',tit:'Keeper of the Sails',tr:[[914,'Rigger Tito',-3,-3,PI/2,'You got through the gusts! Most people end up in the shop next door!',[[37,27],[17,27]],'Blown it.','The shop next door sells hats. That\'s not an accident.'],[912,'Kite Flyer Benilde',3,-4.4,-PI/2,'Mine\'s the high one! No, higher!',[[185,28],[44,27]],'It came down! It never comes down!','I tie a letter to it every morning. I don\'t know who gets them.']]});
lider('gM',4,964,'Captain Mumadona',0,-11.6,'You. Ten years older and still walking into other people\'s towns. The king sends his regards. He sends them with steel.',[[90,39],[112,39],[138,40],[37,40],[190,41],[114,42]],'At ease, everyone. At ease, me.','Sixty years that Henrilord pretended to be a statue so that nobody would be sad. If anyone comes for ITS light, they\'ll meet me first.',{pre:'gm',arena:'castelo',tit:'Keeper of the Castle',tr:[[914,'Squire Ramiro',-3,-1.5,PI/2,'HALT! I\'ve never got to say that before!',[[113,38],[36,38]],'Un-halt.','It felt amazing. I might say it again tomorrow.'],[913,'Armourer Gontinha',3,-4,-PI/2,'If it squeaks, oil it. If it still squeaks, battle it.',[[138,39],[112,38]],'It still squeaks.','There are nine suits in here. Eight are empty. Nobody\'s sure which eight.']]});
lider('gR',5,935,'Gustavo',0,-11.6,'JUSTA! I\'m a TEACHER! Can you BELIEVE it? They gave me a room! I\'ve only burned a third of it! Okay. Lesson one. Fire, fists and dragons. There\'s no lesson two!',[[116,44],[167,45],[35,45],[165,46],[6,46],[75,48]],'YES! That\'s going on the exam! Question one: what just happened to Professor Gustavo?','I still use every part of the notes you gave me. Mostly as kindling. Emotionally, they\'re framed.',{pre:'gr',arena:'livros',tit:'Professor of Fire, Fists and Dragons',luz:75,tr:[[915,'Assistant Rogério',-3,-1.5,PI/2,'He\'s late with my thesis! He says it\'s "too cold"! I have to win something today!',[[110,44],[34,44],[188,43]],'Not today, then.','My thesis is on fire safety. I think he\'s doing it on purpose.'],[912,'Prodigy Constança',3,-4,-PI/2,'I skipped four years! I\'ll skip you as well!',[[140,45],[121,45]],'I\'ll have to go back and do one of the years.','I\'m nine. I\'ve got a pension plan.']]});
lider('gJ',6,965,'Noitibó',0,-11.6,'I heard you at the door. I\'ve been standing next to you the whole time. Sorry. I was working. I take a hammer to a wall until somebody\'s face turns up.',[[27,50],[157,50],[42,51],[107,51],[101,52],[183,53]],'Oh. So that\'s what losing looks like, in the light.','I do the people nobody makes statues of. The lady from the bread van. The man who fixed the lifts. In the dark I know where every one of them is.',{pre:'gj',arena:'noite',tit:'Keeper of the Night',tr:[[914,'Night Walker Elias',-3,-1.6,PI/2,'Boo. That\'s it. That\'s my whole technique.',[[84,49],[59,49],[51,49]],'Boo to me.','I sleep all day. I had a sandwich at midnight. It was breakfast.'],[916,'Night Granny Zita',3,-4.4,-PI/2,'Don\'t mind the wings on the ceiling. They like you. They like the lamp more.',[[27,50],[184,50]],'Now they really like you.','Sixty years I\'ve knitted in here with the lights off. Don\'t look too closely at the jumper.']]});
lider('gC',7,966,'Estadea',0,-11.6,'When everybody\'s gone home, a theatre leaves one lamp on. Ours is for the ones who walk at night. You have a line of people behind you. Did you know? They all look proud. Curtain up.',[[59,55],[94,55],[60,56],[164,56],[92,57],[57,58]],'The lamp went out. Ah. It was only the wind. It was only you. What an exit.','She came here once, the woman you\'re looking for. She asked us how to stop them waiting. We said: you go home. She didn\'t like the answer.',{pre:'gc',arena:'cinza',tit:'leading lady of the night procession',tr:[[908,'Candle Bearer Lua',-3,-1.8,PI/2,'I was handed this and now I can\'t let go. It\'s been two years. It\'s fine.',[[59,54],[58,54]],'Do you want it? No? Fine.','My gran warned me. Everybody\'s gran warned them.'],[914,'Bell Bearer Abel Pequeno',3,-4.4,-PI/2,'Ding.',[[94,55],[163,55]],'Dong.','No relation to the other one. I checked.']]});
lider('gN',8,967,'Vulcana',0,-14.6,'You crossed an ocean, three gates and my temper. I\'ve written a poem about each of them, and the one about my temper is the longest. Listen to the ground. It says it\'s bored. LET\'S FIX THAT.',[[130,59],[140,60],[155,60],[165,60],[144,61],[9,62]],'HA! It felt that! The whole island felt that! There\'ll be soup for a week!','Nine islands and not one of them is where it was last year. If you want to stay the same, don\'t live on a volcano. And don\'t lend me a pen.',{pre:'gn',arena:'cinza',tit:'Keeper of the Crater',tr:[[914,'Ember Guard Baltasar II',-2.4,9.6,PI/2,'First of three. Pace yourself.',[[167,58],[39,58],[110,58]],'Second one\'s worse.','No, not THAT Baltasar. I\'ve only got the one of me.'],[913,'Steam Guard Piedade',2.4,3,-PI/2,'I\'ve been boiling in here since noon! COME ON!',[[90,59],[46,59],[165,59]],'Ahh. That let some out.','Third one\'s my mother. Good luck.'],[916,'Magma Granny Conceição',-2.4,-4.6,PI/2,'My daughter says I\'m too old for this. I\'m older than the path you came in on. Sit up straight.',[[140,60],[130,60],[9,60]],'Straight enough. In you go, love.','I was here before the crater. It asked my permission.']]});
/* a luz do Zékurog do Gustavo acende na luta */
{const a=GENTE.gR;GENTE.gR=()=>a().map(n=>n.k=='lider'&&n.tr?{...n,tr:undefined,f:async()=>{const L=[[116,44],[167,45],[35,45],[165,46],[6,46],[75,48]];await fala('Gustavo','JUSTA! I\'m a TEACHER! Can you BELIEVE it? They gave me a room! I\'ve only burned a third of it! Okay. Lesson one. Fire, fists and dragons. There\'s no lesson two!');if(!await luta('Gustavo',935,L,{arena:'livros',mus:'mestre',ia:.8,iv:17,luz:75,din:5000,desafio:'Gustavo, Professor of Fire, Fists and Dragons, accepts your challenge!',fim:'YES! That\'s going on the exam! Question one: what just happened to Professor Gustavo?'}))return;J.tr.lid2_5=1;await S.ganhou(5)}}:n)}
S.BAD=[['Levada Badge','A little flag with water stitched across it. It\'s still damp.'],['Beacon Badge','A little flag with a lighthouse on it. It glows if you forget about it.'],['Sail Badge','A little flag that flutters even indoors.'],['Castle Badge','A little flag with a keep on it. It was ironed by a professional.'],['Ember Badge','A little flag, slightly burned along one edge. He says it\'s a design choice.'],['Night Badge','A little flag you can only see properly out of the corner of your eye.'],['Shell Badge','A little flag with a shell on it. You\'ve arrived.'],['Crater Badge','A little flag that\'s warm to the touch. All eight.']];
S.ganhou=async i=>{const f=f_();J.ins=i;som.toca('insignia');await insignia(...S.BAD[i-1]);MUNDO.musica();
 if(i==1){await fala('Jacinta','That\'s one. You had eight before, didn\'t you? Funny how they don\'t keep.');await fala('Jacinta','The Boatman\'s down by the harbour, pretending to fix a rope. Tell him I said it\'s fixed.');await MUNDO.recebe('canja',2)}
 if(i==2){await fala('Leandro','You saw that too, right? It went all... night-time. It\'s been doing it since the spring. I thought it was a power cut.');await fala('Leandro','Road north goes through Luzia. I\'ll tell the Pot Fisher to let you by.');await fala('Leandro','I had a visitor last week. Blue coat, gold stars all over it, lovely manners. She asked my Moushock if it ever got tired of waiting up for me. I threw her out, and I couldn\'t tell you why. She was so POLITE.');await MUNDO.recebe('guia2',5)}
 if(i==3){await fala('Marisol','Bridge is down! North, through the purple woods!');if(J.it.concha){await fala('Marisol','And take these. The wind left them on my roof last night. It does that when it likes somebody.');await MUNDO.recebe('guia3',3)}else{await fala('Marisol','And take this. It\'s a shell with a loud opinion. Blow it at the water\'s edge and something will come and carry you.');await MUNDO.recebe('concha',1)}}
 if(i==4){await fala('Captain Mumadona','South gate\'s open. Down through the chestnuts to the river, and the river to Ribera.');await fala('Captain Mumadona','Everyone I\'ve sent after these Snuffers comes back and says the same thing. "She listened to me." It\'s a hard thing to arrest a woman for.');await MUNDO.recebe('guia3',5)}
 if(i==5){grava();await S.ribera();return}
 if(i==6){await fala('Noitibó','You\'ll want to know what\'s behind the door in the rock, down on the margin. So do I. I\'ve listened at it. It\'s the only place in the park that\'s darker than I am.');await fala('Noitibó','Edgar\'s up there, on the High Moor. He\'s been looking at that door for longer than I\'ve been alive.');await MUNDO.recebe('guiaN',8)}
 if(i==7){grava();await S.bento();return}
 if(i==8){await fala('Vulcana','All eight! Again! Don\'t you ever sit down?');await fala('Vulcana','This came for you. By hand. The woman who brought it had walked a long way, in very good boots, and she wouldn\'t take any soup. Nobody turns down my soup.');await S.carta();return}
 grava()};
S.X.verdana=()=>[];
/* ---- ALGARIA ---- */
CHEGA.algaria=()=>{const f=f_();if(!f.mat1||f.alg)return null;return async()=>{f.alg=1;await cena(async()=>{await legenda('Algaria. Ten years on, the sand was still the same temperature as bread.',3000);const m=await traz('mn',911,'Boy',-2.2,1),c=await traz('mb',28,'Lazitty',-3.2,.4),s=await traz('s1',SN[1],'Snuffer',-3,-1.6);s.vira(c.x,c.z);
  await fala('Boy','Leave it ALONE! It\'s MINE!');await fala('Snuffer','I know it is. And where are you when it\'s dark? At school. Asleep. It sits up for you. Every night. Does that seem fair?');await fala('Boy','...I didn\'t know it sat up.');rouba(c,s);som.fx('baixa');await pausa(1.2);await fala('','The little Lazitty blinks. It looks at the boy the way you\'d look at a stranger on a bus.');await fala('Boy','...Hey. Hey, it\'s me.');JS().vira(s.x,s.z);s.vira(JS().x,JS().z);await fala('Snuffer','It stops hurting now. That\'s all we do. Please don\'t make this ugly.')});
 if(!await luta('Snuffer',SN[1],eqN([[26,12],[58,13]]),{mus:'ordem',din:300,fim:'You don\'t understand. I was the boy, once.'})){f.alg=0;sai('mn','mb','s1');return}
 await cena(async()=>{const s=A('s1'),c=A('mb'),m=A('mn');await fala('Snuffer','Fine. Take it. It\'s only one. There are so many.');if(s)await anda(s,s.x-6,s.z-3,4);sai('s1');await fala('','Something small and bright rolls out of the lantern he dropped. The boy picks it up in both hands.');await fala('Boy','Tico? Tico. It\'s me. I\'m back from school.');if(c)faisca(c);som.cria(28);await legenda('Lazitty\'s tail went up like a flag.',2600);const r=await traz('r',903,'Rita',2,.6);await fala('Rita','You\'ve been here ten minutes, and there\'s sand in your hair. Come here.');await S.abraco(JS(),r);await fala('Rita','I saw it from the pier. You call them by name, and the light goes back.');await fala('Rita','So somebody\'s doing this, one by one, on purpose. They call themselves Snuffers. Like for candles.');await fala('Rita','They think they\'re being KIND, Justa. That\'s what frightens me.');await fala('Rita','I\'m going ahead to Tagira. Leandro has the gym here, at the top of the beach. Don\'t let him show you the green switch.')});sai('mn','mb','r');await MUNDO.refaz();grava()}};
{const a=GENTE.algaria;GENTE.algaria=()=>a().map(n=>n.n=='Ferry Captain'?{...n,f:async()=>{const f=f_(),L=['Verdana'];if(ins(7))L.push('The Nine Isles');const q=await fala('Ferry Captain','The boats run again since the fog lifted, but only by day. Where to?',{esc:[...L,'Nowhere']});if(q>=L.length)return;return q==1?barco('nineisles',0,14,PI,'A day and a night, and then green mountains standing in the sea.'):barco('verdana',-2,13,PI)}}:n)}
/* ---- ALMENDA: a Francisca e a primeira Stellar Form ---- */
CHEGA.almenda=()=>{const f=f_();if(f.fr||!ins(2))return null;return async()=>{await cena(async()=>{await legenda('Almenda, in the middle of the plains. Forty voices, and a gap where one used to be.',3000);const a=await traz('s1',SN[0],'Snuffer',-2.4,-1.4),b=await traz('s2',SN[1],'Snuffer',2.4,-1.4);await fala('Snuffer','That\'s him. The one who puts them back.');await fala('Snuffer','She said to be gentle with you. She was very clear. So we\'ll be gentle, and there are two of us.');const fr=await traz('fr',930,'Francisca',.4,1.8);await fala('Francisca','Two against one? That\'s so rude! I was in the middle of an ICE CREAM!');await fala('Francisca','Hi, Justa! I got tall! I\'m in the Elite Four now! I\'ll tell you everything after we ruin their day!')});
 const p=cria2()==127?110:128,e=f_().cria;
 if(!await luta('Snuffers',SN,eqN([[84,18],[59,18],[70,18],[26,19]]),{mus:'francisca',din:900,aliado:{id:930,nome:'Francisca',eq:[cria(82,30,{iv:28}),cria(159,28,{iv:28})]},fim:'What was THAT? What did that Lidiare DO?'})){sai('s1','s2','fr');return}
 f.fr=1;sai('s1','s2');await cena(async()=>{const fr=A('fr');await fala('Francisca','You didn\'t see the good bit! She was saving it! Watch, watch, watch!');som.fx('alta');await SF.corte(82);await fala('','Lidiare is made of night sky, and all of the night sky is looking at you.');await fala('Francisca','I call it a Stellar Form! When the star broke, all those lights went home, right? Some of them moved in. With Stellamon who had somebody they really, really loved.');await fala('Justa','Leandro\'s Moushock does it. He thinks it\'s a power cut.');await fala('Francisca','He WOULD! And when they reach for it, it reaches back. Once a battle. Then she needs a nap and a biscuit.');await fala('Justa','And that\'s what they\'re taking.');await fala('Francisca','...Yeah. It\'s everything that happened to them since. If you pull it out, they still look the same, and there\'s nobody IN there.');await fala('Francisca','She drops some, though! She\'s got a whole country\'s worth, and only two hands. They fall down where they used to live. If you see something purple and twinkly, pick it up. It\'ll know who it\'s for.');
  await fala('Francisca',`I found this one in a hedge. It's been staring at your ${B[e][0]} the whole time.`);await SF.ganha(e==127?128:110);await fala('Francisca','It only works when they\'re all grown up. And NOT on Lazitty! Rita keeps asking! It has to wake up on its own!');await fala('Francisca','I\'m going back to the League. Say hi to your GIRLFRIEND! Tell her I found her other earring! Then come and lose to me when you\'ve got all eight!')});sai('fr');await MUNDO.recebe('bic',1);await fala('','Francisca\'s old bicycle. There\'s a ribbon on it and it squeaks.');await MUNDO.refaz();grava()}};
/* ---- TAGIRA: o André campeão ---- */
CHEGA.tagira=()=>{const f=f_();if(!f.fr||f.tag)return null;return async()=>{f.tag=1;await cena(async()=>{await legenda('Tagira, seven hills and one river. There was a queue outside the clinic that went twice round the block.',3400);const a=await traz('an',901,'André',-1.4,.8),r=await traz('r',903,'Rita',1.4,.8);await fala('André','Four hundred and eleven. That\'s how many since Monday. Trainers who woke up and their Stellamon were just... being polite to them.');await fala('André','I signed autographs for the queue. I told them I\'d fix it. I\'m the CHAMPION, Justa. I\'m supposed to be able to punch it.');await fala('Rita','He\'s been here for two days without shoes on.');await fala('André','I gave them to a lady. She was smiling, but she was crying. I didn\'t know what else to do.');
  await fala('Rita','I went through the clinic\'s books. Before each one, the same visitor. A woman. Blue coat, gold stars. She sits with them. She asks if their Stellamon waits up. And then she says thank you.');await fala('Rita','The oldest record is thirty years ago. It\'s one person, Justa. She started small.');await fala('André','North, then. Rita\'s got a library in mind. She\'s always got a library in mind.');await fala('André','Take the whistle. A Hounstar will come if you\'ve got nobody to ride. Mine had about nine pups.');await MUNDO.recebe('apito',1);r.vira(JS().x,JS().z);await fala('Rita','You look tired. Eat this on the way. I cut it in half and gave you the bigger half, and I\'d like you to notice.');await fala('Justa','I noticed.');await fala('André','I\'m standing RIGHT HERE. I also like sandwiches.')});sai('an','r');await MUNDO.refaz();grava()}};
/* ---- ONDARIA: o farol apagado ---- */
CHEGA.ondaria=()=>{const f=f_();if(!f.tag||f.onS)return null;return async()=>{await cena(async()=>{await legenda('Cape Ondaria. The lighthouse was dark, and the sea was getting ideas.',3000);const r=await traz('r',903,'Rita',-1.6,.8),a=await traz('s1',SN[0],'Snuffer',-1.6,-2),b=await traz('s2',SN[1],'Snuffer',1.6,-2);await fala('Snuffer','The keeper\'s Stellamon has lit that lamp every night for thirty years. Thirty years! Who asked it to?');await fala('Rita','Nobody asked it to! That\'s the POINT!');await fala('Snuffer','You\'ve never waited for anyone, have you?');await fala('Rita','...Justa. Would you mind if I hit them very hard?')});
 if(!await luta('Snuffers',SN,eqN([[27,26],[101,26],[37,27],[59,27]]),{mus:'rita',din:1200,aliado:{id:903,nome:'Rita',eq:[cria(28,28,{iv:26,s:shinyDe('Rita',28)}),cria(idade(83,28),28,{iv:26,s:shinyDe('Rita',83)}),cria(62,27,{iv:24})]},fim:'It doesn\'t matter. She has enough already. She\'s nearly got enough.'})){sai('r','s1','s2');return}
 f.onS=1;sai('s1','s2');await cena(async()=>{await fala('Rita','I waited eleven years for my brother to come home. And then he did, and it was a mess, and I\'d do every single day of it again.');await fala('Rita','You don\'t get to take that out of someone and call it a present.');await legenda('Behind them, the lamp coughed twice and came on.',2800);await fala('Rita','"She\'s nearly got enough." Enough for WHAT?');await fala('Rita','I\'m going to Mondela. If she\'s been at this for years, somebody wrote it down. You get Marisol\'s Badge. Aveira\'s just past the dunes.');await fala('Rita','And Justa? I liked that. Hitting them, with you. We should go out more.');await fala('Justa','Dinner, when this is over.');await fala('Rita','You\'ll be late.');await fala('Justa','I\'ll be late.');await S.abraco(JS(),A('r'),1.8)});sai('r');await MUNDO.refaz();grava()}};
/* ---- MONDELA: a biblioteca ---- */
GENTE.bib=()=>{const f=f_();return[{k:'bb1',id:913,n:'Librarian',x:-2.4,z:-2.2,ry:.4,civil:1,f:()=>fala('Librarian','Baltasar still sends his books back late. All five of him.')},...(ins(3)&&!f.via?[{k:'rtb',id:903,n:'Rita',x:1.6,z:-1.4,ry:-.3,q:()=>!f.bib,f:()=>f.bib?fala('Rita','Mount Stella. The house is up past the tarn. Take a scarf. Take several.'):S.biblio()}]:[])]};
S.biblio=async()=>{const f=f_();await cena(async()=>{await fala('Rita','I found her. Sit down. No, on the floor, the chair\'s full of 1996.');await fala('Rita','The Waiting House, Mount Stella. It took in Stellamon. People would leave one for a weekend while they moved house, or got married, or got tired.');await fala('Rita','This is the guest book. "Back Sunday." "Back Sunday." "Back in the spring." There are four hundred names, Justa. Do you know how many were collected?');await fala('Justa','How many?');await fala('Rita','Thirty-one.');await pausa(.8);await fala('Rita','And every page is signed at the bottom by the same person. "All fed. All well. All at the door." Every night for twenty-two years. "All at the door."');await fala('Rita','Her name\'s Véspera. She signed the first page when she was six. I started reading this so that I could hate her.');await fala('Rita','Go up there. I\'m going to stay and finish it. Somebody should read all of them.');await fala('Rita','Justa. If you ever wrote "back Sunday" somewhere, and it was Monday, I\'d come and get you.');await fala('Justa','I\'d already be on the road.');await fala('Rita','I know you would. On the wrong bus.');const rt=MUNDO.npcs.find(n=>n.n=='Rita')?.a;if(rt)await S.abraco(JS(),rt,2);await fala('Rita','Go on. Scarf. Both of them.')});f.bib=1;grava()};
CHEGA.mondela=()=>{const f=f_();if(f.bib||f.mdB||!ins(3))return null;return async()=>{await cena(async()=>{const j=JS();await legenda('Mondela, where the hill is made of books and the river pretends not to read.',3000);
  /* o rapaz chega mesmo a correr, entrega o bilhete e volta para a biblioteca */
  const a=await traz('md',911,'Boy',7.5,.3);a.vira(j.x,j.z);await anda(a,j.x+1.5,j.z+.1,5.2);a.vira(j.x,j.z);j.vira(a.x,a.z);await fala('Boy','Are you Justa? You ARE Justa. Hang on. I\'ve got to breathe first.');await fala('Boy','A lady in the library gave me this. She said to run. So I ran.');som.fx('captou');await fala('','He hands you a note. "Library. Bring biscuits. R." There\'s a small heart next to the R. It was crossed out, and then drawn again, bigger.');await fala('Boy','It\'s the big door at the top of the hill. I had the biscuits. I ate them. Don\'t tell her.');a.vira(j.x+9,j.z);await anda(a,j.x+8,j.z+.3,5.2)});sai('md');f.mdA=f.mdB=1;grava()}};
/* ---- MOUNT STELLA: o velho do lago ---- */
CHEGA.monte=()=>{const f=f_();if(!f.bib||f.mon)return null;return async()=>{await cena(async()=>{await legenda('Mount Stella. It had snowed on everything, and then snowed again to be sure.',3000);const v=await traz('am',AM,'Woman in Blue',1.8,-.6);v.vira(v.x+2,v.z-4);await fala('Woman in Blue','Mind the step. There\'s a bowl there. I keep meaning to move it.');v.vira(JS().x,JS().z);await fala('Woman in Blue','Have you come to see the house? Good coat for it. People do come, sometimes. They stand where you\'re standing, and they say, "I only meant to leave it for a weekend."');const q=await fala('Woman in Blue','Which one was yours?',{esc:['I didn\'t leave anyone','I\'m looking for Véspera']});if(q)await fala('Woman in Blue','Are you? What for?');else await fala('Woman in Blue','No. You didn\'t, did you? I\'m sorry. I\'ve got used to asking.');
  await fala('Woman in Blue','They choose a spot where they can see the road, and they sit. You bring food, and they thank you, and they look round you, because you\'re in front of the road.');await fala('Woman in Blue','There was one who waited nine years. I counted. She was very old, and she couldn\'t stand up, and a cart went by, and she stood up.');await pausa(.8);await fala('Woman in Blue','It wasn\'t the cart.');await fala('Justa','...What was her name?');await fala('Woman in Blue','You know, in all these years, you\'re the first person to ask me that.');await fala('Woman in Blue','Go home. It\'s cold. Whoever you\'re looking for, I expect she\'s tired.');await anda(v,v.x+1.5,v.z-6,2);sai('am');await fala('','She\'s left footprints up to the door of the empty house. On the step, four hundred bowls have been washed and stacked.');const m=await traz('mt',MT,PV,-1.8,.6);await fala(PV,'JUSTA! I climbed a MOUNTAIN! Who was THAT? Did you see that COAT? She gave me her scarf! She was so nice!');await fala('Justa','...Yeah. She was.');await fala(PV,'I\'ve got three Badges! I\'m catching up! Fight me before my toes fall off!')});
 const l=36;if(!await luta(PV,MT,eqN([[linha2(l),l],[17,l-2],[154,l-1],[158,l-1]]),{mus:'andre',din:1800,fim:'I can\'t feel my FACE! That was BRILLIANT!'})){sai('mt');f.mon=1;return}
 f.mon=1;await cena(async()=>{await fala(PV,'You look sad. When I\'m sad, I go down the hill really fast. There\'s a pass that way. Trasmonte, and then Vimara. There\'s a castle with a LADY in it who hits people with a DOOR.')});sai('mt');await MUNDO.refaz();grava()}};
/* ---- RIBERA ---- */
S.ribera=async()=>{const f=f_();await cena(async()=>{const g=A('lider'),j=JS();const z=await traz('zk',75,'Zékurog',-1.6,-.4);await fala('Gustavo','You SAW it, right? The sky thing? He\'s been doing it since the spring! I cried! In front of a class!');await fala('','Behind you, somebody closes the door very quietly, so as not to interrupt.');const v=await traz('am',AM,'Woman in Blue',0,2.4);j.vira(v.x,v.z);await fala('Woman in Blue','That was well taught, Professor. I stood at the back.');await fala('Gustavo','Thanks! Are you from the ministry? Is this about the roof?');await fala('Woman in Blue','No. I wanted to ask your Zékurog something. When you stay late, marking. Where does he sit?');await fala('Gustavo','By the door. Why?');await fala('Véspera','I thought so.');som.toca('ordem');await anda(v,z.x+1,z.z+1,2.6);await fala('Véspera','There, now. You can put it down.');rouba(z,v);som.fx('baixa');await pausa(1.4);som.cria(75,1);await fala('Gustavo','...Buddy? What are you... Hey. It\'s me. It\'s Gus.');await fala('','Zékurog looks at him. It\'s a perfectly friendly look.');await fala('Gustavo','No. No no no. ZÉ! It\'s ME! We skipped CALCULUS together!');await fala('','He calls the name again. And again. The light is already in the lantern, and the lantern is shut.');
  await fala('Véspera','It won\'t come back while I\'m holding it. Don\'t look at me like that. I did try to find a way that didn\'t need an audience.');await fala('Justa','You\'re Véspera.');await fala('Véspera','You asked me her name. On the mountain. I\'ve been thinking about that ever since.');await fala('Véspera','I washed four hundred bowls, Justa. I told every one of them that somebody was coming. Every night. I\'m the one who told them that. I LIED to them for twenty-two years. I was very good at it.');await fala('Véspera','Then the star broke, and I saw it. All of it, everything they were waiting for, sitting in them like a little lamp. And I thought, oh. It comes OUT.');await fala('Véspera','When I have the last of them, I can put them all together, and blow once. And nobody in Stella will ever sit by a door again.');await fala('Justa','They won\'t run to one, either.');await pausa(.8);await fala('Véspera','...No. I know. I did think about that. For a very long time.');await cortina(1,.5);sai('am');await pausa(.5);await cortina(0,.5);
  await fala('Gustavo','He\'s still here. He\'s right here, and he\'s so POLITE.');await fala('Gustavo','Go. Go and get it. I\'ll stay with him. I\'ll tell him who I am every morning. I\'ve got a really good slideshow.');await fala('Gustavo','Take the feather. It\'s from a Storker. It\'ll fly you anywhere you\'ve been. Just come BACK here with it, okay?');await MUNDO.recebe('pena',1)});sai('zk');f.rib2=1;grava()};
/* ---- VIANELA: casa ---- */
CHEGA.vianela=()=>{const f=f_();if(!f.rib2||f.via)return null;return async()=>{f.via=1;await cena(async()=>{await legenda('Vianela. The square was singing. It took him a moment to notice he\'d stopped walking.',3400);const d=await traz('da',916,'Dona Aurora',-1.6,.6),a=await traz('an',901,'André',1.6,.6);await fala('Dona Aurora','Look at you. You\'ve got your father\'s way of standing in a square as if it might leave.');await fala('Dona Aurora','And where\'s your Rita? I made the cake she likes. You can\'t have any until she\'s here.');await fala('André','I came home for clean socks. And to think. Don\'t tell anyone I think.');await fala('Dona Aurora','I heard about your woman in blue. I knew a woman who set a place at the table for forty years. When she was dying, I asked if she was sorry. She said, "He was late every day of his life. It gave me time to do my hair."');await fala('Dona Aurora','She laughed when she said it. I\'ve never forgotten that. She had very good hair.');await fala('André','...I need to hit something. Not YOU. Your Stellamon. In a friendly way. My real team\'s for the League, but I\'ve been raising some kids.')});
 const l=48;if(await luta('André',901,eqN([[127,l],[45,l-1],[34,l-1],[191,l],[38,l]]),{mus:'andre',din:3000,ia:.8,fim:'Okay. Okay! That helped. I hate how much that helped.'})){await cena(async()=>{await fala('André','My gran\'s got a cousin in Lindora, up past Monsara. She says there\'s an old fella there who\'s been following your Véspera for ten years. Always just about to leave.');await fala('Justa','Edgar.');await fala('André','That\'s the one! Up the ridge, through Monsara, north. I\'ll go and get Rita out of 1996.')})}sai('da','an');await MUNDO.refaz();grava()}};
S.X.vianela=()=>[{k:'v2a',id:914,n:'Fisherman',x:-6,z:9,ry:.4,civil:1,f:()=>fala('Fisherman','Your old man never caught a thing. Best company on the water.')},{k:'v2b',id:912,n:'Girl',x:5.4,z:-1.6,ry:-.6,civil:1,f:()=>fala('Girl','Are you the one from the song? You\'re older than in the song.')},{k:'v2c',id:916,n:'Neighbour',x:-9.6,z:-3.6,ry:.8,civil:1,f:()=>fala('Neighbour','We kept your house just as it was. Then the roof fell in. We kept that as well.')},{k:'v2d',id:913,n:'Dressmaker',x:9,z:1.6,ry:-.9,civil:1,f:()=>fala('Dressmaker','Red skirt, gold hearts, straight back. If the festival\'s on, you hold on to somebody.')}];
{const v=S.X.vianela;GENTE.vianela=()=>v()}
/* ---- LINDORA: o Edgar ---- */
GENTE.lindora=()=>{const f=f_();return[{k:'l1',id:914,n:'Miller',x:-3.6,z:4.6,ry:.6,civil:1,f:()=>fala('Miller','The maize gets the breeze, the view and the stone house. I get the shed. I don\'t blame the maize.')},{k:'l2',id:916,n:'Old Lady',x:6.6,z:3.6,ry:-.6,civil:1,f:()=>fala('Old Lady','Every family has a granary. You can tell who\'s quarrelling by who\'s got two locks.')},{k:'l3',id:912,n:'Girl',x:-8,z:2.8,ry:.3,civil:1,f:()=>fala('Girl','I hid in number fourteen for a whole afternoon. Nobody was looking for me. It was still good.')},...(!f.lin?[{k:'edL',id:926,n:'Edgar',x:3.4,z:2.8,ry:-.4,q:()=>1,f:()=>S.lindora()}]:[])]};
S.lindora=async()=>{const f=f_();await cena(async()=>{await fala('Edgar','There you are. I was just about to leave. I\'ve been just about to leave since Tuesday.');await fala('Edgar','You\'ve met her, then. You\'ve got the face people have after.');await fala('Edgar','I was the first, you know. Not the first she helped. The first she took from.');await fala('Edgar','I had a Donktor. Bento. Stubborn as a gate. I left him at the Waiting House, one weekend in October. I had a train to catch.');await fala('Edgar','I did come back. That\'s the bit nobody believes. I came back on the Sunday, just like I wrote in the book. I was four hours late.');await fala('Edgar','Bento had stopped eating, and Véspera couldn\'t bear it. She\'d worked out how, the night before. By the time I got there, he looked at my coat, and then at me, and he went and stood by the wall.');await pausa(.8);await fala('Edgar','She was so pleased, Véspera was. All smiles. She said, "Look. He\'s stopped crying."');await fala('Edgar','Bento walked off that winter. I\'ve been following ever since. People think I like travelling.');const p=await traz('pd',196,'Pedrocru',2.2,.6);await fala('Edgar','Pedrocru here can\'t be snuffed. Ghosts don\'t forget. It\'s the one thing they\'re no good at.');await fala('Edgar','Jurela\'s up the heather road, and after that it\'s the park. Get Noitibó\'s Badge, and find me on the High Moor. I\'ll show you a door.')});sai('pd','edL');f.lin=1;await MUNDO.refaz();grava()};
GENTE.jurela=()=>[{k:'j1',id:914,n:'Bath Keeper',x:-8.4,z:2.6,ry:-.9,civil:1,f:()=>fala('Bath Keeper','Hot water, no charge, no clocks. We found a man from 1983 in here last week. He said five more minutes.')},{k:'j2',id:913,n:'Hotel Keeper',x:7.4,z:4.6,ry:-.4,civil:1,f:()=>fala('Hotel Keeper','Every room has a view. Every view has a cloud in it.')},{k:'j3',id:908,n:'Hiker',x:3.4,z:3.4,ry:-2.4,civil:1,f:()=>fala('Hiker','There\'s no path in the park. There are about forty. Pick the one that looks at you.')},{k:'j4',id:911,n:'Boy',x:-3.4,z:-3.2,ry:.4,civil:1,f:()=>fala('Boy','The gym\'s so dark that my brother went in and came out as my OTHER brother!')}];
GENTE.pitela=()=>[{k:'p1',id:916,n:'Cheese Granny',x:-3.6,z:3.4,ry:.6,civil:1,f:()=>fala('Cheese Granny','The clouds come through the kitchen. I hang the washing in the living room and hope for the best.')},{k:'p2',id:914,n:'Bell Ringer',x:9.6,z:5.8,ry:PI,civil:1,f:()=>fala('Bell Ringer','The monks left in 1834. They said they\'d be back Sunday.')},{k:'p3',id:913,n:'Bread Baker',x:-6.4,z:-3.2,ry:.3,civil:1,f:async()=>{const f=f_();if(!f.pit){f.pit=1;await fala('Bread Baker','You WALKED up here? On purpose? Take bread. Take all of this bread.');await MUNDO.recebe('canja',6);return grava()}return fala('Bread Baker','One oven for the whole village. We bake on Saturdays, and everyone\'s loaf has a mark on it so that we can fight about it later.')}}];
/* ---- GERÊS ---- */
GENTE.geres=()=>{const f=f_(),o=[];o.push({k:'g1',id:915,n:'Ranger',x:3.4,z:6,ry:-2.6,civil:1,f:()=>fala('Ranger','Oak wood, falls, drowned village, High Moor, the margin. If you get lost, sit down. The park comes and finds you.')},{k:'g2',id:908,n:'Birdless Birdwatcher',x:33,z:-31,ry:0,civil:1,f:()=>fala('Quiet Watcher','Shh. I\'ve been here since dawn and I\'ve seen nothing at all. It\'s been one of my best days.')},{k:'g3',id:914,n:'Heather Cutter',x:-13,z:-46.6,ry:.8,civil:1,f:()=>fala('Heather Cutter','Down at the margin there\'s a door in the rock. My Stellamon won\'t go near it. It lies down and puts its paws over its eyes.')});o[1].n='Quiet Watcher';
 if(ins(6)&&!f.ger)o.push({k:'edG',id:926,n:'Edgar',x:4.4,z:-49.4,ry:-1.2,q:()=>1,f:()=>S.geres()});if(f.cartaA&&!f.qui)o.push({k:'rtG',id:903,n:'Rita',x:-11.4,z:-80,ry:-.6,f:()=>fala('Rita','I\'m not going in first. I\'m also not letting you go in alone. So. Give me your hand until the door. After that I\'ll need it for pointing.')},{k:'anG',id:901,n:'André',x:-16.6,z:-80,ry:.6,f:()=>fala('André','I\'ve got my shoes back. I\'m ready.')});if(f.fim2&&!f.neb)o.push({k:'neb',id:201,n:'Nebulursa',x:-3,z:-61,ry:.2,longe:3.4,q:()=>1,f:()=>S.nebula()});return o};
S.nebula=async()=>{const f=f_();await fala('','Nebulursa is lying in the heather with the whole of the night on its back. It lifts its head. It counts you. One.');const q=await fala('','It seems to be waiting for you to begin.',{esc:['Step closer','Not yet']});if(q)return;const c=cria(201,72,{iv:26});som.cria(201);const r=await combate({tipo:'selvagem',eq:[c],mus:'lenda',arena:'noite',ia:.9});if(r=='perdeu')return MUNDO.derrota();if(r!='captou')return fala('','Nebulursa walks off along the ridge. When you look back, it\'s lying in the same place, as if it had all the time there is.');f.neb=1;sai('neb');await fala('Justa','You don\'t have to come. You can stay here. It\'s your sky.');await fala('','Nebulursa looks at the hills for a while. Then it puts its enormous head on his shoulder and very nearly knocks him over.');await SF.ganha(201);await MUNDO.refaz();grava()};
S.geres=async()=>{const f=f_();await cena(async()=>{await fala('Edgar','You see the dark bit, down where the river bends? That\'s her. She used to come here to think. Then she started bringing things to keep.');await cortina(1,.5);JS().poe(-13,-80.5,PI);await traz('ed2',926,'Edgar',-1.4,.4);await cortina(0,.6);som.toca('santuario');await fala('Edgar','Put your ear to it.');await pausa(.8);await fala('','Breathing. Hundreds of small breaths, all in time, all facing the door.');await fala('Edgar','No handle. She doesn\'t lock it. It only opens for somebody she\'s expecting.');await fala('Justa','Then we make her expect us.');await fala('Edgar','She goes over the border, some weeks. To Compostella. Everyone who ever lost anything ends up in Compostella. If you want her attention, take the Badge there. She used to know the woman who walks at the front.');await fala('Edgar','The bridge is at Monsara. I\'ll come with you. I\'ve never looked for Bento in another country. I don\'t know why. I suppose I was saving it.')});sai('edG','ed2');f.ger=1;await MUNDO.refaz();grava()};
/* ---- GALIZA ---- */
CHEGA.combarra=()=>{const f=f_();if(f.com)return null;return async()=>{f.com=1;await cena(async()=>{await legenda('Galiza. The same rain fell on the other side, but it had a different accent.',3200);const e=await traz('ed',926,'Edgar',-1.4,.6);await fala('Edgar','Same stone. Same granaries. They\'ve put theirs by the sea so that the maize can have a holiday.');await fala('Edgar','I\'ve got a feeling, Justa. I haven\'t had one in years. It might be the stairs.');await fala('Edgar','Way of Shells, straight north. Follow the arrows.')});sai('ed');grava()}};
GENTE.combarra=()=>[{k:'q1',id:914,n:'Ferryman Xoán',x:7.6,z:8.2,ry:0,longe:2,f:async()=>{const L=ins(7)?['The Nine Isles','Verdana']:[];if(!L.length)return fala('Ferryman Xoán','I go to the Nine Isles when somebody worth taking turns up. Win Estadea\'s Badge. I\'m scared of her. If she likes you, I like you.');const q=await fala('Ferryman Xoán','Estadea nodded at me this morning. That means you. Where to?',{esc:[...L,'Not yet']});if(q>=L.length)return;return q==1?barco('verdana',-2,13,PI):barco('nineisles',0,14,PI,'A day and a night, and then green mountains standing in the sea.')}},{k:'q2',id:913,n:'Shell Raker',x:-6.6,z:4,ry:.6,civil:1,f:()=>fala('Shell Raker','You rake, they hide, you rake again. We\'ve all got something to do before lunch.')},{k:'q3',id:916,n:'Avoa Carme',x:3.6,z:-3.6,ry:-.5,civil:1,f:()=>fala('Avoa Carme','If you see a line of lights in the road at night, draw a circle and stand in it. If you see a line of tourists, same thing.')},{k:'q4',id:911,n:'Neno',x:-10.4,z:3.6,ry:.2,civil:1,f:()=>fala('Neno','We say it with an X! Everything\'s better with an X!')}];
GENTE.compostella=()=>{const f=f_(),o=[{k:'o1',id:908,n:'Pilgrim',x:4.4,z:1.6,ry:-1,civil:1,f:()=>fala('Pilgrim','I walked for thirty-three days to get here, and I can\'t remember what I was going to ask for. I think I got it on day nine.')},{k:'o2',id:914,n:'Piper',x:-4.8,z:-3,ry:.6,civil:1,f:()=>fala('Piper','I play in the arch because the arch plays back.')},{k:'o3',id:913,n:'Cake Seller',x:6.6,z:4.2,ry:-.8,civil:1,f:()=>fala('Cake Seller','Almond cake. With a sword on it, in sugar. Don\'t ask, just chew.')},{k:'o4',id:916,n:'Old Lady',x:-11.6,z:3.6,ry:.8,civil:1,f:()=>fala('Old Lady','There\'s an old Donktor who sleeps in the square. Came over the mountains by himself, years ago. He won\'t go indoors. He likes to see the road.')}];
 o.push({k:'bento',id:69,n:f.bent?'Bento':'Donktor',x:-3,z:7.4,ry:.5,f:()=>fala('',f.bent?'Bento is leaning on Edgar with his whole weight. Edgar is pretending that it isn\'t heavy.':'An old Donktor, grey round the nose. It looks at your face, politely, and then it looks past you, at the road.')});if(f.bent)o.push({k:'edC',id:926,n:'Edgar',x:-4,z:7.8,ry:.4,f:()=>fala('Edgar','I\'m not about to leave. I thought you\'d like to know. I\'ve told everybody.')});return o};
S.bento=async()=>{const f=f_();await MUNDO.vai('compostella',0,6.4,0);await cena(async()=>{som.toca('ternura');const b=A('bento'),e=await traz('ed',926,'Edgar',1.6,2.4);JS().vira(e.x,e.z);await fala('Edgar','You got it! Well done! I was only sitting over there with my...');await pausa(.8);e.vira(b.x,b.z);await fala('Edgar','...');await fala('Edgar','He\'s got a nick in his left ear. From the garden gate. I never fixed that gate.');await fala('Justa','Call him.');await fala('Edgar','It\'s been ten years. The light\'s gone. She\'s got it on a shelf somewhere. It won\'t work.');await fala('Justa','Call him anyway.');await pausa(1);await fala('Edgar','...Bento?');await pausa(1);await fala('','The old Donktor flicks an ear.');await fala('Edgar','It\'s Edgar. I\'m late. I\'m so late. I had a TRAIN, Bento, it was such a stupid...');som.cria(69);await anda(b,e.x-.9,e.z+.2,1.4);await legenda('He walked over, one hoof at a time. He smelled the coat. Then he put his whole head under the old man\'s arm and leaned.',4600);await fala('Edgar','He doesn\'t know me. Look at him. He hasn\'t got the faintest idea who I am.');await fala('Edgar','He\'s just decided to start again.');await pausa(1);const v=await traz('es',966,'Estadea',-2,-1);await fala('Estadea','I told Véspera that it grows back, if somebody sits with them long enough.');await fala('Estadea','She asked me how long. I said years. She said they\'d waited enough years already.');await fala('Edgar','You go on, Justa. The last Keeper\'s on the Nine Isles, and the boat goes from Combarra. I\'m going to stay here. I\'ve got nowhere to be.')});sai('ed','es');f.bent=1;await MUNDO.recebe('nata',2);await MUNDO.refaz();grava()};
/* ---- NOVE ILHAS ---- */
CHEGA.nineisles=()=>{const f=f_();if(f.ni2||!ins(7))return null;return async()=>{await cena(async()=>{await legenda('The Nine Isles. The ground was warm, the hedges were blue, and somebody was shouting.',3200);const m=await traz('mt',MT,PV,1.6,-.6);await fala(PV,'SEVEN! I\'ve got SEVEN! I told you I\'d wave! I\'m WAVING!');await fala(PV,`Look at ${B[linha2(58)][0]}! It evolved while I was asleep! I woke up and there was no room in the tent!`);await fala(PV,'And I met the scarf lady again. She was on the boat. She asked if mine sits by the door when I\'m at school.');await fala('Justa','What did you say?');await fala(PV,'I said it doesn\'t have to. I take it WITH me. And she laughed, and then she had to go and look at the sea for a bit.');await fala(PV,'Come on! Last one before the last one!')});
 const l=57;if(!await luta(PV,MT,eqN([[18,l-1],[155,l],[159,l],[142,l],[48,l],[linha2(60),l+1]]),{mus:'andre',din:4000,ia:.8,luz:linha2(60),fim:'It did the SKY THING! Did you SEE it? I don\'t even care that I lost!'})){sai('mt');f.ni2=1;return}
 f.ni2=1;await cena(async()=>{await fala(PV,'I nearly had you! I had you for about four whole seconds!');await fala(PV,'The gym\'s in the crater. It\'s three battles in a row, and then an angry lady. It\'s the BEST one.')});sai('mt');await MUNDO.refaz();grava()}};
{const a=GENTE.nineisles;GENTE.nineisles=()=>a().map(n=>n.n=='Harbour Master'?{...n,f:async()=>{const L=['Combarra','Verdana','Algaria'],q=await fala('Harbour Master','You came on a calm day. We had one of those in April, too. Where to?',{esc:[...L,'I\'ll stay']});if(q>2)return;return barco(...[['combarra',7.6,7.4,PI],['verdana',-2,13,PI],['algaria',16,7,-PI/2]][q])}}:n)}
S.carta=async()=>{const f=f_();await cena(async()=>{await fala('','The envelope has no name on it. Inside, in small careful letters:');await fala('','"I have all of them now except one. I would like you to be there. You asked what her name was, and I think that somebody who asks that ought to be there."');await fala('','"The door will be open. All fed. All well. A."');await fala('Vulcana','Is it bad?');await fala('Justa','I think it\'s an invitation.')});f.cartaA=1;grava()};
/* ---- A QUIET ROOM ---- */
GENTE.quieto=()=>{const f=f_(),o=[];if(f.qui)return[{k:'amQ',id:AM,n:'Véspera',x:1.4,z:-9,ry:0,f:()=>fala('Véspera','I\'m putting names on the shelves. The right ones. Rita\'s got the book. It\'s going to take us years. Isn\'t that good?')},{k:'brQ',id:59,n:'Bruma',x:-.2,z:-9.4,ry:.1,f:()=>fala('','Bruma is asleep across Véspera\'s boots. She isn\'t facing the door.')}];
 o.push({k:'q_t1',id:SN[0],n:'Snuffer',x:0,z:9.6,ry:0,f:()=>fala('Snuffer','She\'s at the end. She\'s been talking to them all night. She keeps smiling. I don\'t think she wants to do it.'),tr:tr('q_t1','She said to let you through. I can\'t. If you put mine back, it\'ll remember what I did.',eqN([[27,60],[59,60],[107,61],[37,61]]),'...Would it be angry with me? Do they get angry?',{ve:5,mus:'ordem',ia:.82,arena:'abismo'})},{k:'q_t2',id:SN[1],n:'Snuffer',x:0,z:1.4,ry:0,f:()=>fala('Snuffer','Third shelf, on the left. That\'s mine. It\'s the yellow one. I look at it every day.'),tr:tr('q_t2','I waited too, you know. People do it as well. Nobody ever built US a house.',eqN([[157,61],[94,61],[112,61],[101,62]]),'It\'s lighter, afterwards. It is. It\'s just that there\'s nothing in it.',{ve:5,mus:'ordem',ia:.82,arena:'abismo'})});
 o.push({k:'amQ',id:AM,n:'Véspera',x:0,z:-10.6,ry:0,q:()=>1,f:()=>S.final()});return o};
CHEGA.quieto=()=>{const f=f_();if(f.quA||f.qui)return null;return async()=>{f.quA=1;await cena(async()=>{await legenda('At the end of the passage there was a very tidy room.',2800);await legenda('Every light had a shelf, and every shelf had been dusted.',3000)});grava()}};
S.final=async()=>{const f=f_(),m5=ME()[5],n5=m5?nm(m5):'';if(!J.tr.q_t1||!J.tr.q_t2)return fala('Véspera','Let them speak to you first. They\'ve earned that.');
 await cena(async()=>{const v=A('amQ');await fala('Véspera','You came! Oh, good. I\'ve made tea. It\'s gone cold. I made it on Thursday.');await fala('Véspera','There are eleven thousand. I know which is which. That one\'s a Woofin from Barcela who liked thunder. That one used to bring a man his left shoe.');if(m5)await fala('Véspera',`And this one's yours. ${n5}. It was the only one of your six who didn't run. It sat down in the road, facing the way you'd gone. I hadn't the heart to leave it there.`);await fala('Justa','Give it back.');await fala('Véspera','It\'ll wait for you again. The next time you\'re late. You WILL be late, Justa. Everybody\'s late in the end.');await fala('Rita','So you\'ll make sure nobody\'s ever missed? Is that it? I read your book, Véspera! All of it! You wrote down what they liked to EAT!');await fala('Véspera','I know what I wrote.');await fala('Véspera','I\'m so tired of being the only one who remembers them. Stand back, please. I\'d like to finish.')});
 const r=await luta('Véspera',AM,eqN([[42,62],[94,62],[157,63],[27,63],[60,63],[57,65]]),{mus:'mestre',arena:'abismo',ia:.86,iv:20,luz:57,din:9000,semFuga:1,titulo:'Keeper of the Waiting House',desafio:'Véspera, Keeper of the Waiting House, has been expecting you.',fim:'...I never was any good at this. I only ever learned how to feed them.'});if(!r)return;
 await cena(async()=>{som.toca('abismo');const v=A('amQ'),j=JS();await fala('Véspera','It doesn\'t matter. Look. It\'s already started.');som.fx('baixa');E_tr?.(.3);
  /* as luzes juntam-se: ainda não é a criatura, é só o céu dela */
  const q=MAPA.luzes,g=new T.Group;MAPA.c.add(g);g.position.set(0,3.2,-12);const N=260,p=new T.InstancedMesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:'#fff'}),N),o=new T.Object3D,cc=new T.Color,P=[];for(let i=0;i<N;i++){const a=i*2.399,u=1-2*(i+.5)/N,s=Math.sqrt(1-u*u);P.push([Math.cos(a)*s,u,Math.sin(a)*s,Math.random()*9]);p.setColorAt(i,cc.set(['#ffe9a8','#bfe6ff','#d8c8ff','#ffd0dc'][i%4]))}g.add(p);const L=new T.PointLight('#b8a8ff',40,26,1.4);g.add(L);let t=0,k=0,alvo=S._alvo=1;const f_u=dt=>{t+=dt;alvo=S._alvo;k+=(alvo-k)*Math.min(1,dt*.9);for(let i=0;i<N;i++){const[x,y,z,h]=P[i],w=1.5*k+.16*Math.sin(t*2+h),b=(1-k)*7;o.position.set(x*(w+b),y*(w+b*.4),z*(w+b*.3));o.updateMatrix();p.setMatrixAt(i,o.matrix)}p.instanceMatrix.needsUpdate=true;g.rotation.y=t*.4};MAPA.sinc.push(f_u);if(q)q.visible=false;
  await MUNDO.cam(0,-9,1.15,.7,1.6);await legenda('Eleven thousand lights came off the shelves and stood up.',3200);await fala('Rita','That\'s not a pile of memories. Justa, that\'s... it\'s ALIVE. You\'ve made somebody.');await fala('Véspera','No. No, it was only supposed to go out.');await legenda('They turned, and they folded, and they grew a back, and shoulders, and four enormous feet.',3600);S._ceu={q,g,f_u};S.limpaF=()=>{MAPA.c.remove(g);const i=MAPA.sinc.indexOf(f_u);if(i>=0)MAPA.sinc.splice(i,1);if(q)q.visible=true;sai('neb')};S._alvo=.2;const nb=await MUNDO.poeNpc({k:'neb',id:201,n:'Nebulursa',x:0,z:-12.4,ry:0,fixo:1});nb.a.lampeja('#e8e0ff',1.4);som.cria(201);E_tr?.(.3);await SF.corte(201);await legenda('It was the whole night sky. It had only been alive for a minute, it was frightened, and it was looking for eleven thousand people at once.',4800);await fala('Véspera','Nebulursa. That\'s what they called the shape in the stars, when I was small. The one who walks round the sky all night, counting.');await fala('André','It\'s going to come down on us! What do we DO?');});
 const cn=cria(201,66,{iv:24,s:0,g:['noite','brilho','luar','sesta'].every(k=>G[k])?['noite','brilho','luar','sesta']:undefined});const rn=await combate({tipo:'selvagem',eq:[cn],semCaptura:'It isn\'t wild. It\'s made of other people\'s friends.',semFuga:1,mus:'lenda',arena:'abismo',luz:201,ia:.85});if(rn=='perdeu'){S.limpaF?.();return MUNDO.derrota()}
 await cena(async()=>{const v=A('amQ'),j=JS();const{q,g,f_u}=S._ceu;await fala('','Nebulursa sinks down onto its elbows. It isn\'t beaten. It\'s lost. It keeps lifting its head to look at the door.');await fala('Justa','It\'s waiting. Tell it who they are.');
  await fala('Justa',m5?`${n5}! I'm here! I'm late! I'm HERE!`:'I\'m here! We\'re all here!');som.cria(m5?m5.n:28);faisca(j);await pausa(.5);await fala('Rita','THUNDER WOOFIN! BARCELA! Page two hundred and six! His name\'s TROVÃO!');await fala('André','I don\'t know any names! I\'m just going to shout ALL the ones I know! MIGUEL! PIPOCA! BIG STEVE!');await legenda('And from outside, down the valley and over the hills, they heard it. Four hundred and eleven people outside a clinic. A professor with a slideshow. A lighthouse keeper. A boy on a beach. Everyone in Stella, out in the street, calling somebody home for dinner.',7600);S._alvo=.55;som.toca('titulo');await legenda('One by one, the lights turned round.',2800);
  await fala('Véspera','They\'re leaving. They\'re all going. They still want to.');const b=await traz('brQ',59,'Saudadoir',1.8,-3);await fala('','One light hasn\'t moved. It\'s old, and very small. Something grey and slow has come out from behind the last shelf to look at it.');await fala('Justa','Véspera. What was her name? The one who stood up.');await pausa(1.2);await fala('Véspera','...Bruma.');await fala('Véspera','She was mine. She was the first one I ever took in, and I was so busy with the others. I was across the YARD, and she was waiting for me, and I never even...');await fala('Véspera','I took hers out first. I told myself it was for her.');await fala('Justa','She\'s right there.');await pausa(.8);v.vira(b.x,b.z);await fala('Véspera','Bruma. Bruma, it\'s me. I\'ve finished work.');faisca(b,'#d8c8ff');som.cria(59);await anda(b,v.x+.9,v.z+.5,1.6);await legenda('She stood up.',2600);await legenda('It wasn\'t the cart.',2600);
  S._alvo=0;await MUNDO.cam(null);await legenda('Nebulursa counted them out, one at a time. When the last one had gone, it was still there. There was nobody left in it but itself.',4600);som.cria(201);const nb=A('neb');if(nb)await anima(1.6,k=>{nb.dy=k*k*6});await legenda('It went up through the roof as if it wasn\'t there, and out over the park. It didn\'t look frightened any more. It looked like somebody who\'d been given a very big house and wanted to see all the rooms.',6800);S.limpaF();
  if(m5){const c=cria(m5.n,62,{iv:26,s:m5.shiny?1:0,sx:m5.sex||undefined,na:m5.nature||undefined});c.oldFriend=6;if(m5.nick)c.ap=m5.nick;if(m5.n===190&&m5.mask)c.mascara=m5.mask;c.onde=m5.caught||'';J.dx[m5.n]=2;(J.eq.length<6?J.eq:J.cx).push(c);f.fg5=3;som.fx('captou');await fala('',`${n5} came back.${J.eq.includes(c)?'':' It will wait for you in the Box.'}`)}
  await fala('Rita','Did you see it? It had YOUR light in it, and mine, and everybody\'s. It\'s still out there.');await fala('André','So nobody\'s going to arrest her?');await fala('Rita','She\'s going to help me give back four hundred and one bowls. In person. With an apology for each. I\'d honestly rather be arrested.');await fala('André','Right! Good! So. Justa. Eight Badges. I\'ve been Champion for nine years, and every single day somebody says, "Yes, but did you ever beat HIM?"');await fala('André','Algaria. Up the hill. Bring everyone. I\'m going to be UNBEARABLE.')});
 f.qui=1;await MUNDO.refaz();grava()};
/* ---- LIGA ---- */
S.EL=[['Filomena',902,['My little potter\'s boy! No, that was the other one. You were the one who broke the pot!','They asked me to join the League. I said, will there be a kiln? They built me a kiln.'],[[20,63],[118,63],[39,64],[78,64],[80,66]],'Cracked. Good. I\'ve got glue, and the whole afternoon.','Next one\'s Baltasar. Say hello to all of him.','barro',80],
['Baltasar',919,['I was four people this morning. The fifth one was late. He sends his apologies, in verse.','I used to forget my own poems. Now I remember everyone else\'s. It\'s worse. Some of them are very bad.'],[[62,64],[97,64],[159,64],[60,65],[183,67]],'And THAT, gentlemen, is a last line. Write it down. All of you.','She\'s singing next door. Don\'t knock. Wait for the end of the song.','livros',183],
['Amelie',922,['Shh. Sit. There.','Every song I know is about somebody being late. I heard what you did for the ones by the door. This one\'s for them.'],[[59,65],[42,65],[94,66],[49,66],[163,66],[121,67]],'...Good. That one hurt in the right place.','Go through. The next one\'s very pink. Don\'t let it fool you.','fado',121],
['Francisca',930,['YOU CAME! You came you came you came! I ironed my SKIRT!','I\'m the last one before him! They said, "Francisca, are you sure?" and I said, "I\'ve never lost a battle in this room!" That\'s true! It\'s a new room!'],[[189,66],[55,66],[62,66],[159,67],[142,67],[82,69]],'I LOST! In my new room! That was the best one yet!','He\'s been pacing for two hours. He\'s got a speech. Pretend it\'s a surprise.','estrela',82]];
S.EL.forEach(([n,id,an,eq,fim,dep,ar,lz],i)=>{GENTE['el'+(i+1)]=()=>[{k:'e',id,n,x:0,z:-5.4,ry:0,q:()=>(f_().el||0)<=i,f:async()=>{const f=f_();if((f.el||0)>i)return fala(n,dep);if(f.fim2)await fala(n,['You\'re back! Mind the shelf.','Ah. The sequel to the sequel.','Again? Sit, then.','AGAIN! Again again again!'][i]);else for(const t of an)await fala(n,t);const v=await luta(n,id,eq.map(([a,l])=>[a,l+(f.fim2?6:0)]),{mus:n=='Francisca'?'francisca':'elite',arena:ar,ia:.85,iv:22,luz:lz||undefined,din:7000+i*800,fim,desafio:`${n} of the Elite Four accepts your challenge!`});if(!v)return;f.el=i+1;await MUNDO.refaz();await fala(n,dep);som.fx('ok')}}];
 const a=MAPAS['el'+(i+1)];MAPAS['el'+(i+1)]=()=>{const m=a();m.nome=['Hall of the Potter','Hall of the Poet','Hall of the Voice','Hall of the Friend'][i];return m}});
const supporters=[[926,'Edgar'],[930,'Francisca'],[903,'Rita'],[916,'Dona Aurora'],[935,'Gustavo']];
GENTE.estadio=()=>[...supporters.map(([id,n],i)=>({k:'fan'+i,id,n,x:(i-2)*1.19,z:-12.42,ry:0,fica:1,se:()=>true,fixo:1,_cp:1,_v:1,esc:1.08})),{k:'camp',id:901,n:'André',x:0,z:-6,ry:0,q:()=>1,f:()=>S.campeao()},{k:'cpS',id:128,n:'Hounstar',x:1.4,z:-6.2,ry:-.1,shiny:shinyDe('André',128),f:()=>fala('','Hounstar is wearing a very small Champion\'s cape. It looks at you, and it looks at the cape, and it asks for nothing.')}];
S.EQA=()=>{const r=f_().rival||7,l=LIN1(r)||[7,8,9];return[[18,69],[46,69],[35,70],[192,70],[l.at(-1),71],[128,73]]};
S.campeao=async()=>{const f=f_();if(!f.fim2)await cena(async()=>{const a=A('camp');await fala('André','Ladies and gentlemen! Boys and girls! Gran!');await fala('André','...I had a speech. It had a bit about destiny in it. It\'s gone.');await fala('André','When we were kids, I used to run ahead so that you\'d have to look for me. Every road. Every town. I\'d hide, and I\'d think, he\'s coming. Any minute now. He\'ll come round that corner.');await fala('André','And you always did, you slow, slow, SLOW man. You were late to everything, and you always came.');await fala('André','So I waited here. Nine years. It\'s a nice stadium. It\'s got a corner and everything.');await fala('André','NOW HIT ME WITH EVERYTHING YOU\'VE GOT!')});else await fala('André','Rematch! REMATCH! I\'ve been doing push-ups! With my EYES closed!');
 const v=await luta('André',901,S.EQA().map(([n,q])=>[n,q+(f.fim2?7:0)]),{mus:'campeao',arena:'estrela',ia:.92,iv:28,luz:[128,S.EQA()[4][0]],din:20000,titulo:'Champion of Stella',desafio:'André, Champion of Stella, accepts your challenge!',fim:'...HA! HAHAHA! You came round the CORNER!'});if(!v)return;
 if(f.fim2)return fala('André','One day! One day I\'ll win, and you\'ll be so proud, and I\'ll be so ANNOYING about it!');
 f.fim2=1;f.el=0;curaT();J.fama2=J.eq.map(m=>({n:m.n,ap:m.ap,l:m.l,s:m.s}));await cena(async()=>{const r=await traz('r',903,'Rita',-1.8,.4),m=await traz('mt',MT,PV,1.8,.8);await fala(PV,'THAT WAS THE BEST THING I\'VE EVER SEEN! I\'m next! I bagsied it! I bagsied it in the QUEUE!');await fala('Rita','I yelled at the referee. I don\'t know what about. It just came out.');await S.abraco(JS(),r,2.2);await fala('Rita','You did it. You\'re sweaty and you did it.');const L=await traz('lz',28,'Lazitty',-2.6,1.2,{shiny:shinyDe('Rita',28)});await fala('Rita','And somebody\'s been awake the whole time. He\'s NEVER awake.');som.fx('alta');await SF.corte(28);await legenda('For the first time in ten years, Lazitty opened both eyes at once. There was a star in each of them.',4200);await legenda('Then he yawned and went back to sleep.',2600);await fala('Rita','...That\'s it? That\'s all we get?');await fala('André','Three seconds! That\'s a personal best!')});
 await CENAS_.fama();await S.creditos();await MUNDO.vai('verdana',-13.6,10.7,0)};
S.creditos=async()=>{if(TESTE)return;som.toca('epilogo');for(const[t,ms]of[['Stellamon: A Sky of Memories',3200],['Creatures and drawings: Bruno Justa',3200],['Story, sculptures and music: Claude, with Bruno',3200],['Justa, Rita, André and Matilde',3000],['Jacinta, Leandro, Marisol, Captain Mumadona, Gustavo, Noitibó, Estadea, Vulcana',4200],['Filomena, Baltasar, Amelie, Francisca',3000],['Edgar and Bento. Véspera and Bruma.',3400],['For everybody who was late, and came anyway',4200]])await legenda(t,ms)};
S.epilogo=async()=>{const f=f_();f.epi=1;await cena(async()=>{await legenda('Verdana, the next evening. Somebody had fixed the garden gate.',3200);const L=J.eq.slice(0,5),P=[[-1.8,.8],[1.8,.8],[-2.6,-.4],[2.6,-.4],[0,1.8]];for(const[i,m]of L.entries())await traz('ep'+i,m.n,NOM(m),P[i][0],P[i][1],{shiny:SV(m)});const r=await traz('r',903,'Rita',-.9,-1.6);await fala('Rita','I put the kettle on. André\'s bringing cake. He says he made it. He didn\'t make it.');await fala('Rita','You\'re looking at the sky.');await fala('Justa','It\'s bigger than it was.');await fala('Rita','It went over the park last night. People saw it from Lindora. It stopped above the Waiting House for a while, and then it went on.');await fala('Rita','I think it\'s deciding where to live.');await fala('Rita','We need a second chair out here.');await fala('Justa','For André?');await fala('Rita','For me. I\'m always on the arm of yours, and it\'s giving me a dent.');await S.abraco(JS(),r,2.4);await legenda('He left the door open, just in case.',3600);await legenda('Nobody was waiting by it. They were all inside.',3600)});for(let i=0;i<5;i++)sai('ep'+i);sai('r');await MUNDO.refaz();grava();await fala('','You are the Champion of Stella. The League, the Keepers\' roads and the lights you haven\'t found yet are still out there. Rita and Matilde will battle you at full strength here in Verdana.')};
/* pós-jogo: as equipas inteiras */
S.pos=()=>[{k:'pr',id:903,n:'Rita',x:-12.6,z:12.6,ry:.5,q:()=>!f_().pRi,f:async()=>{const q=await fala('Rita','The kettle\'s on, and I\'m not holding back this time. Want to see everything I\'ve got?',{esc:['Yes','Just tea']});if(q){curaT();som.fx('cura');return fala('Rita','Tea it is. Your team looks better already.')}if(await luta('Rita',903,[[28,76,,shinyDe('Rita',28)],[84,77,,shinyDe('Rita',84)],[62,77],[189,77],[163,77],[110,79,,shinyDe('Rita',110)]],{mus:'rita',arena:'ilha',ia:.94,iv:30,luz:[28,110],din:18000,fim:'I\'m a researcher! That was RESEARCH!'}))f_().pRi=1}},{k:'pm',id:MT,n:PV,x:-15.4,z:12.9,ry:-.4,q:()=>!f_().pMa,f:async()=>{const q=await fala(PV,'I\'ve got a plan! It\'s got ARROWS on it! Battle?',{esc:['Yes','Later']});if(q)return;if(await luta(PV,MT,eqN([[18,75],[155,76],[159,76],[142,76],[48,76],[linha2(60),78]]),{mus:'andre',arena:'ilha',ia:.94,iv:30,luz:linha2(60),din:18000,fim:'ARROWS! They were pointing the wrong WAY!'}))f_().pMa=1}}];
/* ---- objetivo e diário ---- */
objetivo=()=>{for(const f of OBJ){const t=f();if(t)return t}return''};
OBJ.length=0;OBJ.push(()=>{const f=f_();if(!J.s2)return;if(!f.s2a)return;const m=ME()[0];
 if((f.fg0||0)<3)return`Find ${m?nm(m):'your friend'} on Terrace Road. Leave Verdana to the east, along Levada Walk.`;
 if(!f.mat1)return'Go back to Verdana and tell the others.';if(!ins(1))return'Win the Levada Badge from Jacinta. Her gym is by the road down to the dock in Verdana.';if(!f.alg)return'Ask the Boatman in Verdana to take you to Algaria.';
 if(!ins(2))return'Win the Beacon Badge from Leandro, at the top of the beach in Algaria.';if(!f.fr)return'Go north along Salt Road, through Luzia, to Almenda.';if(!f.tag)return'Cross the Golden Plains to Tagira.';if(!f.onS)return J.it.concha?'Follow Coast Road across the water to Cape Ondaria.':'Take Windmill Road and Coast Road, through Alcoba and Obela, to the sea. The Shell Collector on the beach can help you across.';
 if(!ins(3))return'Follow the Dune Boardwalk to Aveira and win the Sail Badge from Marisol.';if(!f.bib)return'Go through Fern Woods and find Rita in the Mondela Library.';if(!f.mon)return'Climb River Trail to Mount Stella and look for the Waiting House.';if(!ins(4))return'Take Snow Pass to Trasmonte, then Granite Lane to Vimara. Win the Castle Badge.';
 if(!ins(5))return'Go down Chestnut Road and The Terraces to Ribera. Gustavo\'s gym is by the river.';if(!f.via)return'Go home. Follow River Road and Pumpkin Path to Vianela.';if(!f.lin)return'Leave Vianela by the lane on the west side and cross the Northern Ridge to Monsara, then take Border Road, east of town, to Lindora.';if(!ins(6))return'Take Heather Road to Jurela and win the Night Badge from Noitibó.';
 if(!f.ger)return'Meet Edgar on the High Moor, in the Great Park.';if(!ins(7))return'Cross the border bridge at Monsara and follow the Way of Shells to Compostella. Win the Shell Badge.';if(!ins(8))return'Sail from Combarra to the Nine Isles and win the Crater Badge from Vulcana.';if(!f.qui)return'Go to the door in the rock, on the river margin in the Great Park.';if(!f.fim2)return'Climb Victory Road, east of Algaria, and challenge the Elite Four and André.';
 return f.neb?'Find the lights that are left, and the friends who haven\'t come home yet.':'People have seen something enormous walking the High Moor in the Great Park at night.'});
{const cart=(b,s,t)=>`<div class="pedido"><div><b>${b}</b><small>${s}</small><div style="margin:7px 0">${t}</div></div></div>`;
 Jornadas.diario=()=>'';Historias.diario=q=>{const f=f_();if(!J.s2||(f.fg0||0)<3)return'';if(q=='stories'||q=='open')return ME().map((m,i)=>i&&FG[i]?[i,m]:null).filter(e=>e&&(f['fg'+e[0]]||0)<3).map(([i,m])=>cart(nm(m),FG[i].onde,FG[i].d)).join('');if(q=='legends')return S.LUZ.filter(l=>!J.luz?.[l[1]]&&(!l[3]||l[3]())).map(l=>cart(f.fr?`A light in ${SITIO[l[0]]}`:'A light',f.fr?'Stellar Form':'','Something purple and twinkling, somewhere in town.')).join('');if(q=='done')return ME().map((m,i)=>(f['fg'+i]||0)>=3?cart(nm(m),'Came home',`${B[m.n][0]} remembers you.`):'').join('');return''}}
/* bairros antigos: os pedidos do primeiro jogo saem do diário */
if(typeof BAIRROS!='undefined')for(const k in BAIRROS)delete BAIRROS[k].q;
/* limite de nível do modo difícil, pela ordem nova */
[15,21,32,43,49,54,59,63,100].forEach((v,i)=>{try{MAIS.CAP?MAIS.CAP[i]=v:0}catch(e){}});
/* ---- mundo já resolvido: o que se fez no primeiro jogo fica feito ---- */
const FEITO='ab ag al and4 and5 and6 andF andre1 andre2 andre3 aveV bagA bagB bagC bar bibl bolsaG c2 c5 c6 camp campeao capA capL carta2 cerv cha choc co cop costura dA dG dex es1 est fadA fadoP farol fimT gas joaq lyA lyn1 m1 masc md1 mo ndG ni o1 ob1 ond padA pao passeio praca queijo rAmeep rToad ritaZ roubo rouboA t1 ta1 vale ve vindima rita'.split(' ');
const ar0=SEQ.arranja;SEQ.arranja=()=>{ar0?.();if(!J?.s2)return;const f=J.fl;/* quem gravou onde agora há um ginásio acorda à porta dele */for(const[k,x0,x1,z0,z1,x,z]of[/* a saída norte de Vianela fechou */['vianela',-7,0,-22,-14.6,-3.5,-12],['verdana',2.6,10.2,4.8,10.4,5,11.2],['algaria',1.2,8.2,-9.4,-3.9,3.5,-2.8],['nineisles',1.9,8.9,-8.8,-3.4,4.2,-2.2],['aveira',3.6,10.4,-3,2,5.7,2.2],['vimara',5.2,12.8,-7.4,-1.9,7.6,-.8],['ribera',10.2,17.8,0,5.4,12.6,6.4],['jurela',9.6,17.2,-10,-4.9,12,-3.6],['compostella',9.6,17.2,-10,-4.9,12,-3.6]]){const p=J.pos;if(p&&p[0]==k&&p[1]>x0&&p[1]<x1&&p[2]>z0&&p[2]<z1){p[1]=x;p[2]=z}}SF.limpa();if(f._w!=2){for(const k of FEITO)f[k]??=1;Object.assign(f,{alc:3,alc0:1,alc1:1,alc2:1,ave:3,vim:3,vim0:1,vim1:1,vim2:1,nd:3,chv:3,cab:3,mare:3,_w:2});delete f.festa;delete f.noite;delete f.calada;f.ini??=4;f.rival??=7}J.luz??={}};
const mo0=SEQ.monta;SEQ.monta=M=>{mo0(M);SEQ.arranja()};
/* mapa: a Galiza por cima da região */
/* Ten years on. Reuse non-enterable lots, keeping their footprints. */
{
 const towns={
 vianela:['Sails','The sail loft closed when Mum retired. My twins make kites upstairs now.','#277878'],
 ribera:['Letters','Our last letterpress. Dad taught me here. My daughter prints the university paper next door.','#923e42'],
 aveira:['Salt','Grandad sold his last sack here. My boys turned the storehouse into a rowing school.','#30699a'],
 algaria:['Citrus','The marmalade shop is closed. My sisters and I opened a nursery for young Stellamon.','#c37529'],
 vimara:['Thread','The loom is quiet. My sons opened a music school with the money Gran left us.','#617545'],
 barcela:['Clay','No more pots for sale. My girls built a kiln for the whole neighbourhood.','#ad5039'],
 tagira:['Tickets','Tickets now sold on board. My grandchildren run the tram workshop.','#aa7423'],
 ondaria:['Nets','The net shop shut last winter. Our daughter built a rescue station for stranded swimmers.','#276f83']};
 const build=Mapa.prototype.casa;
 Mapa.prototype.casa=function(x,z,o={}){
  const t=towns[this.id];
  if(!t||o.vai||o.loja||o.simb||o.ry||o.rise||this.legacyLots>=2)return build.call(this,x,z,o);
  const i=this.legacyLots||0;this.legacyLots=i+1;
  const front=z+(o.d||3.6)/2,g=this.g;
  const result=build.call(this,x,z,{...o,pisos:i?3:1,parede:i?'#fff1c8':'#cabdaf',por:t[2],telh:i?t[2]:'#804e42',az:i});
  if(!i){
   for(let j=0;j<9;j++)cx(1.48,.168,.1,cor(j%2?'#63534b':'#776b60'),x,.13+j*.18,front+.16,g);
   cx(1.17,.4,.09,cor('#963c35'),x,1.14,front+.25,g);
   cx(.82,.08,.04,cor('#fff1cc'),x,1.14,front+.31,g);
   this.ativ.push({x,z:front+.48,verbo:'Read',t:t[0]+' · CLOSED. '+t[1]});
  }else{
   for(let j=-3;j<=3;j++)cx(.39,.14,.78,cor(j%2?t[2]:'#fff3df'),x+j*.39,2.1,front+.28,g);
   this.ativ.push({x,z:front+.55,verbo:'Visit',f:async()=>{
    const p=J.eq[0];if(!p)return;
    const k='family_'+this.id;
    som.cria(p.n);faisca(JS());
    if(f_()[k])return fala('',NOM(p)+' knows the knock. The children answer it from upstairs.');
    f_()[k]=1;await fala('',t[1]+' '+NOM(p)+' taps twice. Two small hands tap back.');
    await MUNDO.recebe('cha',1);
   }});
  }
  return result
 };
 for(const [id,t] of Object.entries(towns)){
  const residents=GENTE[id];
  GENTE[id]=()=>{
   const list=residents?.()||[];
   if(MAPA?.id!==id)return list;
   const door=MAPA.ativ.find(a=>a.verbo==='Visit');if(!door)return list;
   const used=list.map(n=>[n.x,n.z]).concat([[door.x,door.z]]);
   const add=(k,model,name,side,line)=>{
    const [x,z]=perto(door.x+side*1.6,door.z+.45,used);
    if(!livreP(x,z,.35)||used.some(([u,v])=>Math.hypot(u-x,v-z)<1))return;
    used.push([x,z]);list.push({k:'years_'+k,id:model,n:name,x,z,ry:-side*.8,fixo:1,
     f:()=>fala(name,line())})
   };
   add('adult',914,'Grandparent',-1,()=>t[1]);
   add('child',id.length%2?911:912,'Grandchild',1,()=>f_()['family_'+id]?'I know that knock! Can we play again?':'Try our striped awning. Your partner can knock too!');
   return list
  }
 }
 /* Sky prints appear before the creature has a body. */
 for(const [id,line] of Object.entries({
 verdana:'Four warm hollows in the grass. The stars reflected in them are moving together.',
 algaria:'The sand is dry except for one giant paw print. Your partner hears a heartbeat under it.',
 aveira:'The canal mirrors two round ears. There is only empty sky above the roofs.',
 vianela:'A child has drawn the same four stars on every step. Underneath, one word. Counting.'})){
  const prev=S2M.EX[id];S2M.EX[id]=m=>{
   prev?.(m);
   const v=MUNDO.VP[id]||[0,0];
   for(let r=2;r<12;r++)for(let a=0;a<16;a++){
    const x=v[0]+r*Math.cos(a*.4),z=v[1]+r*Math.sin(a*.4);
    if(!m.livre(x,z)||m.col.some(c=>c.x0!=null?x>c.x0-1&&x<c.x1+1&&z>c.z0-1&&z<c.z1+1:Math.hypot(x-c.x,z-c.z)<c.r+1)||m.ativ.some(p=>Math.hypot(p.x-x,p.z-z)<2))continue;
    const done=()=>f_().qui||f_()['sky_'+id];
    for(const [dx,dz] of [[0,0],[-.32,-.32],[0,-.46],[.32,-.32]])brilhoQ(m,x+dx,z+dz,'#bfadff',done,.24);
    m.ativ.push({x,z,verbo:'Listen',ligado:()=>!done(),f:async()=>{
     f_()['sky_'+id]=1;som.cria(201);await fala('',line);
     if(J.eq[0]){som.cria(J.eq[0].n);await fala('',NOM(J.eq[0])+' answers. A tiny star rises from the print.')}
    }});return
   }
  }
 }
}
/* Field memories. Save the stages, rebuild the local trail after a map change. */
{
 const tasks=[
 ['Show it you can be still. Stand by the gold light for three seconds.','Wait','It takes a step towards you. Call it now.'],
 ['Ask your partner to sniff out two sprigs of lemon balm. Follow the green lights.','Sniff','Your partner brings back enough leaves for a cup.'],
 ['Two little warning bells in the dunes. Muffle both before the guards hear you.','Muffle','The last bell falls silent. Now face the guards.'],
 ['Echo the mountain call. Touch one crystal, then the pair, then one again.','Echo','A familiar challenge rolls down the mountain.'],
 ['Walk the ridge together. Follow the pink lights with an old friend.','Guide','Two sets of tracks meet in the dust.'],
 ['Three shelves still glow. Listen for your friend. The other lights know its name too.','Listen','The shelves hum your old team song. Speak to Véspera.']];
 const counts=[1,2,2,3,3,3],colours=['#ffd250','#75ff98','#ff8566','#64ceff','#ff9dce','#dfb0ff'];
 function trial(i,next){
  return async()=>{
   const m=MAPA,f=f_(),k='trail_'+i,goal=counts[i],t=tasks[i];
   if(!ME()[i]||f[k]>=goal)return next();
   if(i===4&&!J.eq.some(p=>ME().slice(0,4).some((q,j)=>q.n===p.n&&f['fg'+j]>=3)))return next();
   if(m.memoryTrail===k)return fala('',t[0]+' ('+(f[k]||0)+'/'+goal+')');
   const j=JS(),spots=[],n=i===3?2:goal;
   for(let a=0;a<32&&spots.length<n;a++){
    const angle=a*2.4,r=2.3+(a%4)*.52,x=j.x+r*Math.cos(angle),z=j.z+r*Math.sin(angle);
    if([.25,.5,.75,1].every(b=>livreP(j.x+b*(x-j.x),j.z+b*(z-j.z),.33))&&!spots.some(([u,v])=>Math.hypot(x-u,z-v)<1.9)&&!m.ativ.some(p=>Math.hypot(x-p.x,z-p.z)<1.5))spots.push([x,z])
   }
   if(spots.length<n)return next();
   m.memoryTrail=k;
   const step=()=>f_()[k]||0,active=a=>step()<goal&&(i===3||step()===a);
   spots.forEach(([x,z],a)=>{
    brilhoQ(m,x,z,i===3&&a?'#ffd250':colours[i],()=>!active(a),.8);
    // Small field props follow the same visibility rule as the interaction.
    const prop=new T.Group;prop.position.set(x,.12,z);m.c.add(prop);
    const piece=(geo,c,u,y,v)=>mesh(geo,new T.MeshBasicMaterial({color:c}),u,y,v,prop);
    if(i===1){
     for(let q=0;q<5;q++){
      const leaf=piece(new T.SphereGeometry(.14,6,4),q%2?'#619946':'#a7d651',0,.1,0);
      leaf.scale.set(.55,1.8,.42);leaf.rotation.z=(q-2)*.58;leaf.rotation.y=q*1.6
     }
    }else if(i===2){
     piece(new T.CylinderGeometry(.11,.24,.31,12),'#d98d32',0,.25,0);
     piece(new T.TorusGeometry(.09,.025,5,12),'#ffdf89',0,.48,0);
     piece(new T.SphereGeometry(.07,8,6),'#623623',0,.07,0);
    }else if(i===3){
     for(let q=0;q<=a;q++)piece(new T.OctahedronGeometry(.2),a?'#ffcd59':'#60c4ff',q*.46-a*.23,.2,0);
    }else if(i===4){
     for(const [u,v] of [[0,0],[-.16,-.19],[0,-.25],[.16,-.19]])
      piece(new T.SphereGeometry(v?.07:.14,8,6),'#ffabc9',u,.05,v).scale.y=.38
    }else{
     piece(new T.TorusGeometry(i?.32:.84,.032,5,32),colours[i],0,.04,0).rotation.x=PI/2
    }
    m.sinc.push(()=>{prop.visible=active(a)});
    let elapsed=0;
    const advance=()=>{
     if(!active(a))return;
     if(i===3&&a!==step()%2){f_()[k]=0;aviso('Try again. One, two, one.');return}
     f_()[k]=step()+1;faisca(JS());
     const p=i===5?ME()[[0,1,5][a]]:J.eq[0];if(p)som.cria(p.n);
     if(i===2) som.fx('captou');
     if(i===5&&p)aviso(nm(p)+' · '+step()+'/'+goal);
     if(i===1&&step()===goal)J.it.cha=(J.it.cha||0)+1;
     if(i!==5||step()===goal)aviso(step()===goal?t[2]:t[1]+' · '+step()+'/'+goal);grava()
    };
    if(!i)m.sinc.push(dt=>{
     if(MAPA!==m||!active(a)||CUT.on||BAT)return;
     const p=JS();if(!p||Math.hypot(x-p.x,z-p.z)>1||p.v>.1){elapsed=0;return}
     elapsed+=dt;if(elapsed>=3)advance()
    });
    else m.ativ.push({x,z,verbo:t[1],ligado:()=>active(a),f:advance})
   });
   await fala('',t[0])
  }
 }
 const call=SEQ.chama;SEQ.chama=()=>f_().fg0>=2?trial(0,call)():call();
 for(let i=1;i<=4;i++)FG[i].f=trial(i,FG[i].f);
 const end=S.final;S.final=()=>J.tr.q_t1&&J.tr.q_t2?trial(5,end)():end();
}
S.u={idade,traz,cena,sai,eqN,perto,faisca,rouba,ins,A,JS,SN,MT,PV};S.linha=linha2;
return S})();


/* StellaLink and field life. All per-save data is optional for old saves. */
const StellaLink=(()=>{
 const phase=()=>Vida.fase(),day=()=>Math.floor((J.tp||0)/720);
 const buddy=()=>J.eq.find(q=>q.hp>0);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function forecast(m,offset=0){
  if(m.dentro)return 'Indoors';
  const i=Math.floor((J.tp||0)/90)+offset;
  const night=J.fl.noite||Math.floor(i/2)%4===3;
  const high=['geres','cume','monte','pitela','ge_a'].includes(m.id);
  const a=(i+(J.sem||0)%19+m.id.length)%7;
  if(night&&a%2===0)return high?'Aurora':'Shooting stars';
  return ['Clear','Breeze',high?'Snow':'Rain','Clear',high?'Mist':'Rain','Thunder','Clear'][a]
 }
 // Only ring in free exploration. Declined calls stay in the log.
 const contacts=[
  ['rita','Rita',()=>J.fl.fg0>=3,'Did it know your voice?',['It did.','It took a while.'],['I knew it. I kept saying your name to the kettle while you were away.','Good. You waited for it. I\'d have run at it, shouting.']],
  ['rita2','Rita',()=>J.ins>=4&&!J.fl.via,'I\'m on page three hundred. Say something to me that isn\'t from 1996.',['I miss you.','The soup here is good.'],['Oh. Well. I miss you too. Now I\'ve lost my place.','That\'s the most romantic thing you\'ve said since March. Bring me some.']],
  ['rita3','Rita',()=>J.fl.com&&!J.fl.qui,'André snores. I\'m telling you because you\'re the only person I can tell.',['He always has.','Are you eating?'],['You could have warned me in school. Hurry up with that Badge. I sleep better when you\'re the one snoring.','I had cake for dinner. Don\'t be jealous. Come and have cake for dinner with me.']],
  ['andre','André',()=>J.ins>=1,'First badge! Do you still polish them on your sleeve?',['Every time.','I have a case now.'],['Good. Mine still has a bit of your shirt stuck in it.','A CASE? You\'ve changed, Justa. I\'m telling Gran.']],
  ['aurora','Dona Aurora',()=>J.fl.via,'I heard the square singing. Did you go to the fountain?',['I did.','Not yet.'],['Your father always said the echo was the best singer in town.','Bring an old friend. Stand by the south edge and listen.']],
  ['edgar','Edgar',()=>J.vi.geres,'I can barely hear you over the falls. Which way are you heading?',['West','East'],['Look for blue stone beside the western pool. There\'s a way in.','Take a Water partner to the reservoir. The bell is still down there.']],
  ['francisca','Francisca',()=>J.fl.fim2,'I have a very serious League question. Rematch?',['Absolutely!','Give me a minute.'],['YES! I\'ve already ironed the skirt!','Fine. One minute. I\'m counting VERY slowly.']]
 ];
 let ringing=false;
 async function call(c,incoming){
  if(ringing||CUT.on||BAT)return;
  ringing=true;const [key,name,,line,choices,answers]=c;
  const log=J.linkCalls??={};MUNDO.pausa(1);
  try{
   if(incoming){
    log[key]='missed';J.lastRing=J.tp||0;
    som.notaMemoria?.(659,.23);
    if(await fala('StellaLink',name+' is calling.',{esc:['Answer','Call back later']})!==0)return
   }
   const reply=await fala(name,line,{esc:choices});
   if(reply===0||reply===1){await fala(name,answers[reply]);log[key]='answered'}
  }finally{ringing=false;MUNDO.pausa(0);grava()}
 }
 function ring(){
  if(!J.s2||ringing||CUT.on||BAT||topoP()||MAPA.dentro||!J.fl.s2a||J.fl.fg0!==3||J.fl.calada||MUNDO.mt||MUNDO.jg.v>0||J.tp-(J.lastRing??-90)<90)return;
  const pending=contacts.find(([key,,ready])=>!J.linkCalls?.[key]&&ready());
  if(pending)void call(pending,true)
 }
 // Regional visitors never replace ordinary species or occupy a water tile.
 const visitors={Rain:[85,87],Thunder:[72,25],Breeze:[47,16],Mist:[60,58],Snow:[126,184],Aurora:[170,61],'Shooting stars':[92,54]};
 function visitor(m,wx=forecast(m)){
  if(!J.s2||m.dentro||!visitors[wx]||!m.erva.some(e=>!e.ag))return;
  return visitors[wx].find(n=>!m.erva.some(e=>TAB[e.tab]?.some(row=>row[0]===n)))
 }
 // Field visitors use the existing NPC interaction, then the normal wild battle.
 const guestKey='link_weather';
 let poll=0,quiet=0,where=null;
 function field(m,dt,wx){
  const slot=Math.floor(J.tp/90),j=MUNDO.jg;
  if(where!==m){where=m;quiet=0;poll=0}
  const a=MUNDO.npc(guestKey);
  if(a&&(a.slot!==slot||a.wx!==wx||Math.hypot(j.x-a.x,j.z-a.z)>26))MUNDO.tiraNpc(guestKey);
  if(CUT.on||BAT||MUNDO.ocup||topoP()||J.fl.calada||!J.fl.s2a||J.fl.fg0!==3){quiet=0;return}
  quiet=j.v>0?0:quiet+dt;
  if(quiet>2.5&&!MUNDO.mt){quiet=0;ring();if(ringing)return}
  if(a){
   if(a.a&&!reduced&&Math.random()<dt*3)part(a.x,a.a.alt+.25,a.z,{f:1,s:.22,c:'#80efff',vy:.36,v:.64});
   return
  }
  poll-=dt;if(poll>0||J.lastWeatherCatch===slot||!buddy())return;
  poll=1;
  const n=visitor(m,wx);if(!n)return;
  for(const e of m.erva){
   if(e.ag||Math.hypot(Math.max(e.x0-j.x,0,j.x-e.x1),Math.max(e.z0-j.z,0,j.z-e.z1))>13)continue;
   const level=TAB[e.tab]?.find(row=>COND(row,0));if(!level)continue;
   for(let i=0;i<24;i++){
    const x=e.x0+Math.random()*(e.x1-e.x0),z=e.z0+Math.random()*(e.z1-e.z0),d=Math.hypot(x-j.x,z-j.z);
    if(d<4||d>14||!e.on(x,z)||MUNDO.bate(x,z,.45)||!m.livre(x,z))continue;
    const p=cria(n,rnd1(level[1],level[2]));p.weatherMet=wx;
    void MUNDO.poeNpc({k:guestKey,id:n,n:B[n][0],x,z,ry:Math.atan2(j.x-x,j.z-z),slot,wx,fixo:1,shiny:SV(p),longe:1.9,
     f:async()=>{
      if(!buddy()||MAPA!==m||forecast(m)!==wx||Math.floor(J.tp/90)!==slot||J.lastWeatherCatch===slot)return;
      MUNDO.tiraNpc(guestKey);J.lastWeatherCatch=slot;
      const result=await combate({tipo:'selvagem',eq:[p]});
      if(result==='perdeu')return MUNDO.derrota();
      await MUNDO.segue()
     }});
    return
   }
  }
 }
 function sky(m){
  if(m.dentro)return;
  let clock=0,wx='',aura=null;
  m.sinc.push(dt=>{
   if(!J?.s2||MAPA!==m||BAT||!MUNDO.jg)return;
   if(J.stellaPin?.id===m.id){
    if(!m.linkStar){m.linkStar=estrela3D('#ffc74e');m.linkStar.scale.setScalar(.23);m.c.add(m.linkStar)}
    m.linkStar.visible=true;m.linkStar.position.set(J.stellaPin.x,1.6,J.stellaPin.z)
   }else if(m.linkStar)m.linkStar.visible=false;
   const now=forecast(m),j=MUNDO.jg;field(m,dt,now);
   if(now!==wx){
    if(wx&&!CUT.on&&!topoP())aviso(now,'sparkle');
    wx=now;
    if(!aura&&wx==='Aurora'){
     aura=new T.Group;m.c.add(aura);
     for(let i=0;i<16;i++){
      const mat=new T.MeshBasicMaterial({color:i%2?'#80ffcf':'#969dff',transparent:true,opacity:.115,depthWrite:false,side:T.DoubleSide});
      const e=mesh(new T.PlaneGeometry(1.7,5+Math.cos(i)),mat,i*1.35-10,4+Math.sin(i*.62),0,aura);e.castShadow=false;e.rotation.z=-.22
     }
    }
    if(aura)aura.visible=wx==='Aurora';
   }
   if(aura?.visible)aura.position.set(j.x,0,j.z-8);
   if(CUT.on||reduced||wx==='Clear'||wx==='Aurora')return;
   clock+=dt;const rain=wx==='Rain'||wx==='Thunder';
   if(clock<(rain?.045:wx==='Shooting stars'?2.8:.14))return;
   clock=0;
   for(let i=0;i<(rain?6:1);i++){
    const x=j.x+Math.random()*16-8,z=j.z+Math.random()*12-8;
    if(rain){
     part(x,4,z,{vy:-9,vx:-1,s:.08,s1:.045,c:'#aee7ff',v:.44,f:3,a:.7});
     if(!i)part(x,.08,z,{vy:.15,f:3,s:.1,s1:.38,v:.28,c:'#c5f3ff',a:.48})
    }else if(wx==='Snow')part(x,4,z,{vy:-1.3,vx:.36,s:.13,c:'#fffafa',v:3,f:3});
    else if(wx==='Mist')part(x,.2,z,{vx:.45,s:1.6,s1:2.6,a:.16,c:'#d7eeff',v:3,f:3});
    else if(wx==='Breeze')part(x,1.6,z,{vx:2.5,vy:-.8,s:.13,c:'#d5ca65',v:1.8,f:1});
    else for(let h=0;h<12;h++)part(j.x-5-h*.17,4+h*.05,j.z-6,{vx:7,vy:-2,s:.2-h*.014,c:'#fff7c0',v:1.35,f:3})
   }
   if(wx==='Thunder'&&Math.random()<.008){
    const l=new T.PointLight('#acd4ff',12,13);m.c.add(l);l.position.set(j.x,6,j.z-4);setTimeout(()=>m.c.remove(l),200)
   }
  })
 }
 const moments=['The first call','Tea in the sunflowers','The rescue','The old move','Two sets of tracks','The last shelf'];
 function memories(){return moments.filter((_,i)=>J.fl['fg'+i]>=3)}
 async function timeTogether(action){
  const p=buddy(),j=MUNDO.jg;
  if(!p||MUNDO.mt||MUNDO.semSeg)return aviso('Walk with a healthy partner first.');
  const snack=action==='tea',k=snack?'teaAt':'petAt';
  if(snack&&!J.it.cha)return aviso('You need Lemon Balm Tea.');
  if((J.tp||0)-(p[k]??-100)<45)return aviso('Give your partner a moment.');
  await CENA(async()=>{
   const spot=[1,-1].map(s=>[j.x+s*1.15,j.z]).find(([x,z])=>!MUNDO.bate(x,z,.35));
   if(!spot)return fala('','Find a little more room for the two of you.');
   if(snack)J.it.cha--;
   MUNDO.segPos=spot;j.vira(...spot);await MUNDO.cam((j.x+spot[0])/2,j.z,.68,.56,.7);
   j.pose={ar:[-1.1,0,.2]};await pausa(.45);som.cria(p.n);
   const fav=(p.n%2===0)===snack;
   p[k]=J.tp||0;p.bond=Math.min(100,(p.bond||0)+(fav?6:3));
   for(let i=0;i<12;i++)part(spot[0]+Math.random()-.5,1,spot[1],{vy:1,s:.19,c:'#ff99bb',f:1,v:1});
   await fala('',NOM(p)+(snack?' takes a careful sip.':' leans into your hand.')+(fav?' That is a favourite.':'')+' Bond '+p.bond+'/100.')
  })
 }
 const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const wxIcon={Clear:'star',Breeze:'wind',Snow:'snowflake',Rain:'drop',Mist:'waves',Thunder:'lightning',Aurora:'sparkle','Shooting stars':'star-four',Indoors:'door-open'};
 function open(parent){
  let page='home';
  new Tela({sel:'friend',html(s){
   const p=buddy(),f=forecast(MAPA),w=PE?W-40:640,h=PE?66:82,x=PE?20:60;let y=PE?110:140;
   const missed=Object.values(J.linkCalls||{}).filter(v=>v==='missed').length,pin=J.stellaPin,here=pin?.id===MAPA.id;
   let title=MAPA.nome,lines=[['Morning','Afternoon','Evening','Night'][phase()]+' · '+f+(MAPA.dentro?'':', then '+forecast(MAPA,1).toLowerCase())],icon=wxIcon[f]||'star',rows;
   if(page==='home'){
    if(J.fl.fg0===3&&J.lastWeatherCatch!==Math.floor(J.tp/90)&&visitor(MAPA))lines.push('Rare visitor in the grass');
    if(pin)lines.push('Marker: '+pin.name+(here?', '+Math.round(Math.hypot(pin.x-MUNDO.jg.x,pin.z-MUNDO.jg.z))+' m away':''));
    rows=[['friend','Partner','paw-print',p?'Bond '+(p.bond||0):''],['calls','Calls','chat-circle-dots',missed?missed+' missed':''],['pin',here?'Clear marker':'Mark this spot',here?'x':'map-pin','']]
   }else if(page==='calls'){
    title='Calls';icon='chat-circle-dots';
    rows=contacts.filter(([key])=>J.linkCalls?.[key]).map(([key,name])=>['dial_'+key,name,J.linkCalls[key]==='missed'?'bell':'chat-circle-dots',J.linkCalls[key]==='missed'?'Missed':'Call']);
    lines=[rows.length?'Choose who to call back':'No calls yet']
   }else{
    title=p?NOM(p):'Team';icon='heart';lines=p?['Bond '+(p.bond||0)+'/100','Loves '+(p.n%2?'head pats':'tea')]:['No active partner'];
    rows=[['pet','Head pat','hand-grabbing',''],['tea','Share tea','coffee','×'+(J.it.cha||0)]]
   }
   const fs=PE?17:23,ih=(PE?48:62)+lines.length*fs*1.35;
   const info=caixa(x,y,w,ih,'cor',NO2,'<span style="display:flex;flex-direction:column;gap:3px;min-width:0;color:#fff;text-align:left"><span style="font-weight:700;font-size:'+(PE?23:31)+'px;line-height:1.1">'+esc(title)+'</span>'+lines.map(t=>'<span style="font-weight:500;font-size:'+fs+'px;line-height:1.25">'+esc(t)+'</span>').join('')+'</span>',{a:14,lin:'#fff',lw:2.2,pad:'0 18px 0 '+(PE?68:92)+'px',mais:'<g transform="translate('+(PE?20:28)+' '+(ih/2-(PE?16:21))+') scale('+(PE?32:42)/256+')" fill="'+OU+'">'+(IC[icon]||'')+'</g>'});
   y+=ih+(PE?20:24);
   return fnd()+topo('StellaLink','sparkle')+voltarB()+info+rows.map(([k,t,i,v],n)=>placa(x,y+n*(h+16),w,h,esc(t),i,k===s?VM:AZ,k===s?OU:NO2,PE?21:28,k,{dir:v})).join('')+dicas([['Enter','Choose'],['Esc','Back']])
  },volta(){if(page==='home')this.fecha();else{this.sel=page;page='home';this.pinta()}},
  async on(k){
   if(k.startsWith('dial_')){
    const c=contacts.find(([key])=>'dial_'+key===k);
    if(c&&J.linkCalls?.[c[0]]){await call(c,false);this.pinta()}return
   }
   if(k==='pin'){this.sel='pin';J.stellaPin=J.stellaPin?.id===MAPA.id?null:{id:MAPA.id,name:MAPA.nome,x:MUNDO.jg.x,z:MUNDO.jg.z};grava()}
   else if(k==='pet'||k==='tea'){this.fecha();parent.fecha();if(topoP()?.el.classList.contains('men'))topoP().volta();return timeTogether(k)}
   else if(k==='friend'||k==='calls'){page=k;this.sel=k==='friend'?'pet':'dial_'+contacts.find(([key])=>J.linkCalls?.[key])?.[0]}
   this.pinta()
  }})
 }
 function spot(m,x,z,verbo,f,on=()=>true){
  brilhoQ(m,x,z,'#ffe09a',()=>!on(),.9);m.ativ.push({x,z,verbo,f,ligado:on})
 }
 // Travelling stalls and pairs practising in the squares.
 const markets={verdana:[-6.4,5.86],vianela:[-9,9],aveira:[3,6],ribera:[6,3],combarra:[-6,3],lindora:[5,4]};
 for(const [id,[x,z]] of Object.entries(markets)){
  const people=GENTE[id];
  GENTE[id]=()=>{
   const list=people?.()||[];
   if(MAPA?.id!==id||!J.fl.fg0||J.fl.fg0<3)return list;
   const occupied=list.map(q=>[q.x,q.z]);
   const safe=(a,b)=>MAPA.livre(a,b)&&!MAPA.nada(a,b)&&!MAPA.col.some(c=>c.x0!=null?a>c.x0-.55&&a<c.x1+.55&&b>c.z0-.55&&b<c.z1+.55:Math.hypot(a-c.x,b-c.z)<c.r+.55)&&!occupied.some(([u,v])=>Math.hypot(a-u,b-v)<1.65)&&!MAPA.portas.some(p=>p.r?Math.hypot(a-p.x,b-p.z)<2:a>p.x0-1&&a<p.x1+1&&b>p.z0-1&&b<p.z1+1);
   const find=(u,v)=>{
    for(let i=0;i<28;i++){
     const a=u+Math.cos(i*2.4)*i*.12,b=v+Math.sin(i*2.4)*i*.12;
     if(safe(a,b)){occupied.push([a,b]);return [a,b]}
    }
   };
   const pitch=find(x,z);
   if(pitch)list.push({k:'teaStand',id:913,n:'Tea seller',x:pitch[0],z:pitch[1],ry:0,fica:1,_v:1,q:()=>1,f:async()=>{
    if(phase()===3)return fala('Tea seller','Back at dawn. The kettle needs sleep too.');
    if(J.linkTea===day())return fala('Tea seller','Come back tomorrow for another sample.');
    const cold=['Snow','Rain','Thunder'].includes(forecast(MAPA));
    J.linkTea=day();await MUNDO.recebe('cha',cold?2:1)
   }});
   if(id==='verdana')return list;
   const one=find(-x,z),two=one&&find(one[0]+2.1,one[1]);
   if(one&&two&&Math.hypot(two[0]-one[0],two[1]-one[1])<3){
    for(const [i,[u,v]] of [one,two].entries()){
     const other=i?one:two;
     list.push({k:'play'+i,id:i?16:56,n:B[i?16:56][0],x:u,z:v,ry:Math.atan2(other[0]-u,other[1]-v),fica:1,f:()=>fala('',phase()===3?'They are resting after a long day.':'They take turns practising their feints.')})
    }
   }
   return list
  }
 }
 function street(m){
  if(!markets[m.id])return;
  let clock=0,turn=0;
  m.sinc.push(dt=>{
   if(MAPA!==m||BAT||CUT.on||topoP())return;
   const seller=MUNDO.npc('teaStand')?.a;
   if(seller)seller.ry=phase()===3?PI:0;
   if(phase()===3||reduced)return;
   clock+=dt;
   if(clock>3){
    clock=0;
    const a=MUNDO.npc('play'+turn)?.a,b=MUNDO.npc('play'+(1-turn))?.a;
    if(!a||!b)return;
    turn=1-turn;a.vira(b.x,b.z);b.vira(a.x,a.z);
    for(let i=0;i<6;i++)part(a.x,.65,a.z,{vx:(b.x-a.x)*2,vy:.04+i*.12,vz:(b.z-a.z)*2,s:.13,c:turn?'#fff189':'#8de6ff',f:1,v:.48})
   }
  })
 }
 const hook=Mapa.prototype.acaba;
 Mapa.prototype.acaba=function(...args){
  if(!this.hasLink&&!this.id.startsWith('ar_')){
   this.hasLink=true;sky(this);street(this);
   if(this.id==='verdana')spot(this,-13.6,10.96,'Home',()=>MUNDO.vai('casaJusta2',0,2.4,Math.PI),()=>J.fl.fg0>=3);
   if(this.id==='geres'){
    spot(this,-41,-28,'Explore',()=>MUNDO.vai('eco2',0,3.8,Math.PI));
    spot(this,-39.5,-57.7,'Look out',()=>CENA(async()=>{await MUNDO.cam(-39,-50,1.72,1.1,1.3);await legenda('Nobody else about. You can see every star twice, once up there and once in the lake.',2600)}));
    spot(this,35,-20,'Dive',async()=>{
     if(!J.eq.some(p=>p.hp&&B[p.n][1].includes('Water')))return fala('','Bring a Water partner to explore the drowned village.');
     await MUNDO.vai('sino2',0,3.8,Math.PI)
    });
   }
   if(this.id==='vianela')spot(this,0,-3.9,'Remember',async()=>{
    const p=buddy();if(!p||!J.mem?.hall.some((q,i)=>q.n===p.n&&J.fl['fg'+i]>=3))return fala('','Bring an old friend from Verdana.');
    await CENA(async()=>{MUNDO.segPos=[1.35,-4.18];await MUNDO.cam(0,-5,.84,.7,1);som.cria(p.n);await legenda('Ten years ago, everybody sang here. Today it only takes two.',3800);if(!J.fl.duet){J.fl.duet=1;p.bond=Math.min(100,(p.bond||0)+10)}})
   });
  }
  return hook.apply(this,args)
 };
 MAPAS.casaJusta2=()=>{
  const m=sala('casaJusta2',{nome:'Home by the water',w:11,d:8,piso:'mad',mus:'vianela',sai:['verdana',-13.6,11.65,0],par:'#ffedce'}),g=m.g;
  const wood=cor('#895033'),cloth=cor('#167e87');
  cx(7,.09,.75,wood,0,1,-3.36,g);m.bloco(-3.6,-4,3.6,-2.9);
  for(let i=0;i<6;i++){
   const x=-2.75+i*1.1;cx(.91,1,.12,wood,x,2.1,-3.82,g);cx(.76,.85,.12,cor('#162f51'),x,2.1,-3.72,g);
   if(J.fl['fg'+i]>=3){const star=estrela3D('#ffc353');star.position.set(x,2.1,-3.5);star.scale.setScalar(.29);g.add(star)}
  }
  for(let i=0;i<J.ins&&i<8;i++)mesh(new T.CylinderGeometry(.24,.24,.1,6),cor('#ffd865'),i*.82-2.85,1.14,-3.32,g);
  cx(3.2,.46,1.4,cloth,-3.46,.3,1,g);cx(3.2,.78,.28,cloth,-3.46,.79,.43,g);m.bloco(-5,0,-1.85,1.73);
  const rugs=['#af4541','#267e81','#704c99'],rug=cor(rugs[J.rug||0]);cx(3.2,.04,3.55,rug,0,.024,.33,g).userData.vivo=1;
  m.sinc.push(()=>rug.color.set(rugs[J.rug||0]));
  for(let i=0;i<2;i++){
   const x=i?4.5:-4.5;
   cx(1.38,1.77,.12,cloth,x,2.13,-3.82,g);
   for(const s of [-1,1])for(const a of [-1,1])cx(.53,.69,.08,cor('#a5e3f4'),x+s*.31,2.13+a*.39,-3.72,g);
   cx(1.58,.1,.36,wood,x,1.2,-3.64,g)
  }
  cx(1.86,.11,1.32,wood,3.8,.78,2.29,g);m.bloco(2.85,1.61,4.75,2.95);
  for(const x of [3.04,4.56])for(const z of [1.79,2.79])cx(.11,.76,.11,wood,x,.38,z,g);
  for(const x of [3.5,4.12])mesh(new T.CylinderGeometry(.13,.1,.21,12),cor('#f3e8cd'),x,.94,2.29,g);
  spot(m,1.75,.7,'Decorate',async()=>{J.rug=((J.rug||0)+1)%3;await fala('','New rug. The best spot in the house.')});
  spot(m,-1.55,1,'Rest',async()=>{curaT();MUNDO.segue();J.tp=Math.ceil(((J.tp||0)+1)/180)*180;await fala('','You rest until the light changes.')});
  spot(m,0,-2.55,'Memories',()=>fala('',memories().join(' · ')||'Six empty frames.'));
  return m.acaba()
 };
 GENTE.casaJusta2=()=>J.cx.slice(0,3).map((p,i)=>({k:'guest'+i,n:NOM(p),id:p.n,shiny:SV(p),x:[-3.85,3.05,3.7][i],z:[-1.5,-1.45,.65][i],ry:0,f:()=>fala('',NOM(p)+' picked a sunny spot.')})); 
 for(const id of ['eco2','sino2']){
  const wet=id==='sino2';
  MAPAS[id]=()=>{
   const m=sala(id,{nome:wet?'The sunken bell':'Behind the falls',mus:'santuario',luz:'abismo',w:12,d:10,piso:'laje',par:wet?'#175775':'#374259',sai:wet?['geres',34,-20,Math.PI]:['geres',-40,-27,Math.PI]});
   for(const s of [-1,1])for(let i=0;i<8;i++){
    const x=s*(4.8+.44*Math.sin(i)),z=i-4;
    mesh(new T.IcosahedronGeometry(1,1),cor('#36495f'),x,0,z,m.g).scale.y=1.6;m.roda(x,z,.95,2);
    mesh(new T.OctahedronGeometry(.38),cor('#58cfdf',{emissive:'#216788'}),x,1.57,z,m.g).scale.y=1.9
   }
   const g=m.g,brass=cor('#d89944'),rock=cor('#486478');
   if(wet){
    for(const x of [-4.3,0,4.3]){
     for(const side of [-1,1])mesh(new T.CylinderGeometry(.24,.34,2.4,10),rock,x+side*1.94,1.2,-4.65,g);
     mesh(new T.TorusGeometry(1.94,.26,8,24,PI),rock,x,2.4,-4.65,g);
    }
    for(const x of [-3.6,0,3.6]){
     const y=x?1.62:2.16;
     const bell=mesh(new T.LatheGeometry([[.08,1.18],[.47,1],[.58,.84],[.72,.24],[.94,.06],[.94,0],[.64,0]].map(q=>new T.Vector2(...q)),18),brass,x,y,-4.08,g);
     bell.scale.setScalar(x?.7:1);mesh(new T.SphereGeometry(.19,10,8),brass,x,y-.06,-4.08,g);
    }
    for(let i=0;i<8;i++)cx(8.7,.015,.29,cor(i%2?'#20879c':'#175c7e'),0,.03,-3.6+i,g);
    m.sinc.push(dt=>{if(MAPA===m&&Math.random()<dt*4)part(Math.random()*7-3.5,.1,-3.7,{vy:1,s:.12,v:3,f:3,c:'#8cfaff'})})
   }else{
    for(const x of [-3,3]){
     for(let i=0;i<6;i++)cx(.33,4,.11,cor(i%2?'#47b9d1':'#97edfa'),x+i*.32-.8,2,-4.82,g);
     mesh(new T.CylinderGeometry(1.46,1.46,.06,24),matAgua('#28afca'),x,.04,-3.8,g).userData.vivo=1;
     m.sinc.push(dt=>{if(MAPA===m&&Math.random()<dt*8)part(x+Math.random()-.5,.2,-4.1,{vy:.54,s:.3,s1:.8,v:.9,c:'#baf6ff',f:3})})
    }
    for(let i=-6;i<=6;i++)mesh(new T.ConeGeometry(.42,.8+Math.cos(i*3)*.65,7),rock,i*.74,3.56,-4.52,g).rotation.z=PI
   }

   for(let i=0;i<3;i++){
    const x=(wet?[0,-2.7,2.7]:[-2.7,2.7,0])[i],z=x===0?-3:0;
    mesh(new T.CylinderGeometry(.46,.51,.5,8),cor('#5298a2'),x,.25,z,m.g);
    spot(m,x,z,wet?'Ring':'Echo',async()=>{
     const f=J.fl;if(f[id]>=3)return;
     if(i!==(f[id]||0))return fala('',wet?'Start under the largest bell. Then west, then east.':'Follow the echoes from left to right, then north.');
     f[id]=i+1;som.notaMemoria?.(320+i*96,.6);
     if(i===2){await MUNDO.recebe(wet?'guia':'cha',2);await fala('',wet?'The bell rings over the village again.':'The echo follows you out into daylight.')}
    },()=>!(J.fl[id]>i))
   }
   return m.acaba()
  };GENTE[id]=()=>[]
 }
 return {open,forecast,ring,visitor}
})();
