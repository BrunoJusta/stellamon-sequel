/* musicas: troca os temas feitos por código pelos ficheiros em mus/, um por zona. O que não tiver ficheiro continua a tocar por código. */
const MUSF=(()=>{
const F=new Set('r1 r2 r3 r4 r5 r6 r7 r8 r9 r10 r11 cume viavitoria santuario abismo vianela vianela_calma barcela ribera dourin trasmonte serra mondela ondaria obela tagira almenda algaria liga interior elite campeao selvagem treinador andre mestre ordem careto lenda titulo ternura sombra festa noite epilogo venceu rita edgar francisca gustavo aurora'.split(' '));
const AL={vianelaQ:'vianela_calma',gruta:'abismo',monte:'serra',vitoria:'venceu',caminho:'r1',mar:'r8',cura:'interior',ginasio:'interior'},GEN=new Set(['caminho','serra','mar','dourin','algaria','campeao']),IDS={vitoria:'viavitoria',monte:'serra',nineisles:'r8',estadio:'liga'};
const VO=[0,.33,.66,1],BAT_=new Set(['selvagem','treinador','andre','mestre','ordem','careto','lenda','elite','campeao','rita','edgar','francisca','gustavo','aurora']),
/* quem tem música de combate própria, pelo nome do adversário */
TEMA={Rita:'rita',Edgar:'edgar',Francisca:'francisca',Gustavo:'gustavo','Dona Aurora':'aurora'},tema=n=>TEMA[n]||null;
let cur=null,k=null,du=1,pos={},pend=null,tk=null,mapa=0;
const vol=()=>VO[OPC.mus??2]*.5*du;
const fich=p=>{if(!p)return null;if(mapa&&MAPA&&p===MAPA.mus){if(MAPA.dentro)return MAPA.mus=='elite'?'liga':'interior';const i=IDS[MAPA.id]||(F.has(MAPA.base)?MAPA.base:IDS[MAPA.base])||MAPA.id;if((GEN.has(p)||p=='gruta'&&(MAPA.id=='r7'||MAPA.base&&!(MAPA.base=='r10'&&J.fl.calada)))&&F.has(i))return i}const a=AL[p]||p;return F.has(a)?a:null};
const some=(a,t=.6)=>{if(!a)return;const v0=a.volume,t0=performance.now();a._f&&clearInterval(a._f);a._f=setInterval(()=>{const q=(performance.now()-t0)/(t*1000);if(q>=1){clearInterval(a._f);a.pause();a.src='';return}a.volume=v0*(1-q)},50)};
const entra=(a,t=.5)=>{const t0=performance.now();a.volume=0;a._f&&clearInterval(a._f);a._f=setInterval(()=>{const q=Math.min(1,(performance.now()-t0)/(t*1000));a.volume=vol()*q;if(q>=1){clearInterval(a._f);a._f=null}},50)};
const novo=(n,de=0)=>{const a=new Audio('mus/'+n+'.mp3');a.preload='auto';a._n=n;if(de)a.addEventListener('loadedmetadata',()=>{try{if(de<a.duration-8)a.currentTime=de}catch(e){}},{once:true});const p=a.play();if(p)p.catch(()=>{pend=n});return a};
const para=()=>{if(cur){if(!BAT_.has(k))pos[k]=[cur.currentTime,performance.now()];some(cur);cur=null}k=null;pend=null};
const poe=n=>{if(n==k&&cur)return;para();k=n;const r=pos[n],de=!BAT_.has(n)&&r&&performance.now()-r[1]<3e5?r[0]:0;cur=novo(n,de);entra(cur)};
/* dá a volta: perto do fim, a mesma música recomeça por baixo e as duas cruzam-se */
const passo=()=>{if(!cur||cur._f||!cur.duration||cur.paused)return;if(cur.duration-cur.currentTime<2.6){const v=cur;cur=novo(k);entra(cur,2.2);some(v,2.4)}else cur.volume=vol()};
function liga(){if(typeof TESTE!='undefined'&&TESTE)return;const t0=som.toca,v0=som.volume,d0=som.duck;
 som.toca=(p,...r)=>{const n=fich(p);if(n){t0(null);poe(n)}else{para();t0(p,...r)}};
 som.volume=(...a)=>{v0(...a);if(cur&&!cur._f)cur.volume=vol()};
 som.duck=v=>{du=v?.45:1;d0(v);if(cur&&!cur._f)cur.volume=vol()};
 try{const g=Object.getOwnPropertyDescriptor(som,'qual')?.get;Object.defineProperty(som,'qual',{get:()=>k||g?.call(som)})}catch(e){}
 const m0=MUNDO.musica;MUNDO.musica=(...x)=>{mapa=1;try{return m0(...x)}finally{mapa=0}};
 tk=setInterval(passo,200);for(const e of['pointerdown','keydown','touchend'])addEventListener(e,()=>{if(pend&&pend==k){pend=null;cur=novo(k);entra(cur)}});
 document.addEventListener('visibilitychange',()=>{if(!cur)return;if(document.hidden)cur.pause();else cur.play().catch(()=>{})})}
return{liga,fich,tema,get k(){return k},F}})();
