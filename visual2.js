/* visual2: aspeto novo (luz, sombras de nuvens, chão, água, folhas, rochas, montes, noite). Desliga-se com ?v2=0. */
const V2=(()=>{const T=THREE;
const ON=!/[?&]v2=0/.test(location.search);if(!ON)return{ON,liga(){}};const LEVE=matchMedia('(pointer:coarse)').matches;
const U={t:{value:0},n:{value:new T.Vector4(1,1,1,0)},rim:{value:new T.Color('#cfe6ff')},m:{value:new T.Vector4(1,0,0,0)},j:{value:new T.Vector4(0,0,-99,0)}};
/* ---------- 1. ganchos globais: uniformes em todos os materiais ---------- */
Object.defineProperty(T.Material.prototype,'onBeforeCompile',{configurable:true,get(){const m=this;return m._w??=function(s,r){const L=m._obcs||[];if(m._di==null){s.uniforms.uV2t=U.t;s.uniforms.uV2n=U.n;s.uniforms.uV2rim=U.rim;s.uniforms.uV2m=U.m;s.uniforms.uV2j=U.j}const i=(m._di??L.length)-1;if(i<0)return;const g=m._di;m._di=i;try{L[i].call(m,s,r)}finally{m._di=g}}},set(f){(this._obcs??=[]).push(f)}});
T.Material.prototype.customProgramCacheKey=function(){return(this._obcs||[]).map(f=>f.toString()).join('')+'|v2'};
const C=T.ShaderChunk;
C.common+=`
#ifndef V2_DEF
#define V2_DEF
varying vec3 vWp;uniform float uV2t;uniform vec4 uV2n;uniform vec3 uV2rim;uniform vec4 uV2m;uniform vec4 uV2j;
float v2h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float v2n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(v2h(i),v2h(i+vec2(1.,0.)),f.x),mix(v2h(i+vec2(0.,1.)),v2h(i+vec2(1.,1.)),f.x),f.y);}
float v2f(vec2 p){return v2n(p)*.5+v2n(p*2.03+11.)*.3+v2n(p*4.1+27.)*.2;}
#endif
`;
C.color_pars_vertex+='\n#ifdef V2_FOLHA\nattribute vec3 aL;varying vec3 vL;\n#endif\n';C.color_vertex+='\n#ifdef V2_FOLHA\nvL=aL;\n#endif\n';C.color_pars_fragment+='\n#ifdef V2_FOLHA\nvarying vec3 vL;\n#endif\n';
C.project_vertex=C.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;','vWp=(modelMatrix*mvPosition).xyz;\n#ifdef V2_ERVA\n{vec2 d=vWp.xz-uV2j.xy;float l=length(d),k=smoothstep(1.15,.1,l)*position.y;float g=smoothstep(.55,1.,sin(dot(vWp.xz,vec2(.22,.16))-uV2t*1.5))*position.y;vec2 o=(l>.001?d/l:vec2(0.))*k*.42+vec2(.16,.05)*g;mvPosition.xz+=o;mvPosition.y-=k*.12;vWp.xz+=o;}\n#endif\nmvPosition = modelViewMatrix * mvPosition;');
for(const k of['standard','physical']){let f=T.ShaderLib[k].fragmentShader;
 f=f.replace('#include <color_fragment>',`#include <color_fragment>
#ifdef V2_CHAO
{float m=v2f(vWp.xz*.11);diffuseColor.rgb*=mix(.82,1.12,m);float y=smoothstep(.5,.78,v2f(vWp.xz*.29+7.3));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.04,.78),y*.6);diffuseColor.rgb*=.95+.1*v2n(vWp.xz*7.);}
#endif
#ifdef V2_ORLA
{diffuseColor.a=smoothstep(.05,.6,diffuseColor.a-(v2n(vWp.xz*3.3)-.5)*.55);}
#endif
#ifdef V2_MONTE
{float cl=v2n(vWp.xz*1.1+vWp.y*.9),c2=v2n(vWp.xz*3.1+vWp.y*2.7+9.);diffuseColor.rgb*=mix(.82,1.1,cl)*(.93+.14*c2);diffuseColor.rgb=mix(diffuseColor.rgb,uV2rim,.2*(1.-smoothstep(-1.,5.,vWp.y)));}
#endif
#ifdef V2_FOLHA
{float hs=v2h(floor(vWp.xz*3.)+floor(vWp.y*3.));
 if(vL.z>.5){vec2 u=vL.xy-.5;float a=atan(u.y,u.x),rr=length(u*vec2(1.,.85));if(rr>.39+.07*sin(a*5.+hs*6.28)+.035*sin(a*11.+hs*20.))discard;
  diffuseColor.rgb*=mix(.7,1.12,smoothstep(.0,.42,rr))*mix(.88,1.1,vL.y)*(.92+.12*smoothstep(.2,.8,abs(sin(a*5.+hs*6.28))));
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.14,1.06,.66),hs*.3);}
 else if(vColor.g>vColor.r*1.08)diffuseColor.rgb*=.62;
 else diffuseColor.rgb*=.8+.4*v2n(vec2((vWp.x+vWp.z)*16.,vWp.y*1.6));}
#endif`);
 f=f.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
#ifdef V2_ROCHA
{vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 q=vWp;
 float big=v2f(q.xz*.35+q.y*.6),st=v2n(vec2(q.y*5.+v2n(q.xz*.6)*2.,2.3)),gr=v2n(q.xz*11.+q.y*13.),ck=smoothstep(.018,.0,abs(v2n(q.xz*1.1+q.y*1.7)-.5));
 vec3 c=diffuseColor.rgb*mix(.78,1.14,big)*mix(.88,1.07,st)*(.93+.14*gr)*(1.-ck*.2);
 float top=smoothstep(.4,.85,wn.y);
 c=mix(c,c*1.14+vec3(.02,.03,.0),top*.55);
 c=mix(c,vec3(.33,.47,.2)*(.8+.4*gr),top*smoothstep(.42,.7,v2f(q.xz*.9+3.))*uV2m.x*.5);
 c=mix(c,vec3(.95,.97,1.),smoothstep(.55,.85,wn.y)*uV2m.y);
 c*=mix(.7,1.,smoothstep(-.1,.8,q.y));diffuseColor.rgb=c;}
#endif`);
 f=f.replace('vec3 totalDiffuse = reflectedLight.directDiffuse',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);
 float cl=smoothstep(.3,.78,v2f(vWp.xz*.028+vec2(uV2t*.011,uV2t*.006)));
 reflectedLight.directDiffuse*=mix(1.,.72,cl*uV2n.x);reflectedLight.directSpecular*=mix(1.,.5,cl*uV2n.x);
 float ao=mix(1.,mix(.62,1.,smoothstep(-.02,.8,vWp.y)),(1.-smoothstep(.35,.85,wn.y))*uV2n.y);
 reflectedLight.indirectDiffuse*=ao;reflectedLight.directDiffuse*=mix(1.,ao,.55);}
#ifdef V2_JANELA
 totalEmissiveRadiance*=step(.42,v2h(vec2(floor((vWp.x+vWp.z)*.55),floor(vWp.y*.43))));
#endif
 vec3 totalDiffuse = reflectedLight.directDiffuse`);
 f=f.replace('#include <opaque_fragment>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);float rim=pow(1.-saturate(dot(normalize(normal),normalize(vViewPosition))),3.5);
 outgoingLight+=rim*uV2rim*uV2n.z*(.3+.7*saturate(wn.y*.5+.5))*(1.-smoothstep(.9,.99,wn.y))*(.25+.75*diffuseColor.rgb);}
 #include <opaque_fragment>`);
 T.ShaderLib[k].fragmentShader=f}
/* ---------- 2. água ---------- */
const aguaV2=(cor1,tipo,sh,prof,rt,rb)=>{const base=new T.Color(cor1),raso=base.clone().lerp(new T.Color('#9af2e2'),.6),fundo=base.clone().multiplyScalar(.7).lerp(new T.Color('#0b4f9a'),.38);
 const a=new T.MeshStandardMaterial({color:'#fff',roughness:.1,metalness:0,envMapIntensity:1.15,transparent:true});a.userData.rt=rt;a.userData.rb=rb;
 a.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTm:U3.t,uSh:{value:sh},uTipo:{value:tipo},uRaso:{value:raso},uFundo:{value:fundo},uProf:{value:prof},uRt:{value:a.userData.rt||preto},uRb:{value:a.userData.rb||new T.Vector4(0,0,1,1)}});
  s.vertexShader='varying vec2 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xz;');
  s.fragmentShader='varying vec2 vW;uniform float uTm,uTipo,uProf;uniform vec4 uSh,uRb;uniform vec3 uRaso,uFundo;uniform sampler2D uRt;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 p=vW;float t=uTm;float d;
 if(uTipo>.5){vec2 q=(p-uSh.xy)/uSh.zw;float r=pow(pow(abs(q.x),4.)+pow(abs(q.y),4.),.25);d=(1.-r)*min(uSh.z,uSh.w);}else d=min(p.y-uSh.x-uSh.z*(.5+.3*sin(p.x*.43+uSh.x*1.3)+.2*sin(p.x*1.07+uSh.x*2.1)),uSh.y-uSh.w*(.5+.3*sin(p.x*.43+uSh.y*1.3)+.2*sin(p.x*1.07+uSh.y*2.1))-p.y);
 d+=(v2n(p*1.3+vec2(t*.2,0.))-.5)*.22*(uProf/2.4);
 vec2 w=p+vec2(v2n(p*.7+t*.11),v2n(p*.7+31.-t*.09))*1.1;
 vec2 g=floor(w*.85),fr=fract(w*.85);float f1=9.,f2=9.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j));vec2 h=vec2(v2h(g+o),v2h(g+o+17.3));h=.5+.5*sin(t*.7+6.2831*h);float dd=length(o+h-fr);if(dd<f1){f2=f1;f1=dd;}else if(dd<f2)f2=dd;}
 float ca=smoothstep(.13,.02,f2-f1);
 float k=smoothstep(.05,uProf,d);
 vec3 col=mix(uRaso,uFundo,k);col+=ca*mix(.2,.08,k);
 col+=pow(v2n(w*5.+t*.6),16.)*1.6;
 float onda=.5+.5*sin(d*8./(uProf/2.4)-t*1.5);
 float e=uProf/2.4;float fo=smoothstep(.36*e,.1*e,d)+smoothstep(.55,.92,onda)*smoothstep(1.5*e,.3*e,d)*.4;fo*=.7+.6*v2n(p*5.+t*.3);fo=saturate(fo);
 {vec2 ru=(p-uRb.xy)/uRb.zw;float rk=(ru.x>0.&&ru.x<1.&&ru.y>0.&&ru.y<1.)?texture2D(uRt,ru).r:0.;float an=smoothstep(.25,.6,rk)*(1.-smoothstep(.86,.97,rk));an=max(an*(.6+.6*v2n(p*6.+t*.5)),smoothstep(.35,.5,rk)*(.5+.5*sin(rk*18.-t*2.))*.35*(1.-smoothstep(.8,.9,rk)));fo=saturate(fo+an);}
 col=mix(col,vec3(.96),fo*.85);
 diffuseColor.rgb=col;diffuseColor.a=saturate(mix(.5,.97,smoothstep(.0,.9*(uProf/2.4),d))+fo*.5);`)};
 a.customProgramCacheKey=()=>'agua2';return a};
/* ---------- 3. pós-processamento: brilho suave, curva de cor, vinheta ---------- */
let preto,rt,b0,b1,b2,W=0,H=0,cq,sq,mq,mB,mG,mC,R0;
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const sm=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:'precision highp float;varying vec2 vUv;'+fs,uniforms:u,depthTest:false,depthWrite:false});
function alvos(){const v=ren.getDrawingBufferSize(new T.Vector2);if(v.x==W&&v.y==H)return;W=v.x;H=v.y;for(const r of[rt,b0,b1,b2])r?.dispose();
 rt=new T.WebGLRenderTarget(W,H,{type:TIPO,samples:LEVE&&devicePixelRatio>=2.5?0:4});if(StellaLuz.contacto)rt.depthTexture=new T.DepthTexture(W,H);const q=(d)=>new T.WebGLRenderTarget(Math.max(2,W>>d),Math.max(2,H>>d),{type:TIPO,depthBuffer:false});b0=q(1);b1=q(2);b2=q(2)}
function pos(){cq=new T.OrthographicCamera(-1,1,1,-1,0,1);sq=new T.Scene;mq=new T.Mesh(new T.PlaneGeometry(2,2));mq.frustumCulled=false;sq.add(mq);
 mB=sm('uniform sampler2D tS;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px;c+=texture2D(tS,vUv+o).rgb;}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.2,2.4,l),1.);}',{tS:{value:null},px:{value:new T.Vector2}});
 mG=sm('uniform sampler2D tS;uniform vec2 d;void main(){vec3 c=texture2D(tS,vUv).rgb*.227;c+=(texture2D(tS,vUv+d*1.385).rgb+texture2D(tS,vUv-d*1.385).rgb)*.316;c+=(texture2D(tS,vUv+d*3.231).rgb+texture2D(tS,vUv-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}',{tS:{value:null},d:{value:new T.Vector2}});
 mC=sm(`uniform sampler2D tS,tB;uniform float ex,noite;
 ${StellaLuz.contacto?StellaLuz.filtro:''}
 void main(){vec3 c=texture2D(tS,vUv).rgb+texture2D(tB,vUv).rgb*${StellaLuz.ativo?'0.36':'0.55'};c*=ex;
 ${StellaLuz.contacto?'c*=1.-contacto()*vec3(1.,.92,.78);':''}
 ${StellaLuz.ativo?StellaLuz.cor:''}
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c*vec3(.96,.99,1.05),c*vec3(1.02,1.005,.985),smoothstep(.08,.7,l));
 vec3 sh=max(c-.72,0.);c=min(c,.72)+.28*(1.-exp(-sh*3.2));c=pow(c,vec3(1.07));
 float g=dot(c,vec3(.299,.587,.114));c=mix(vec3(g),c,${StellaLuz.ativo?"1.065":"1.2"});
 vec2 q=vUv-.5;c*=1.-dot(q,q)*mix(.45,.8,noite);
 gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`,{tS:{value:null},tB:{value:null},zScene:{value:null},proj:{value:new T.Vector4()},ex:{value:1},noite:{value:0}})}
const passa=(m,dst)=>{mq.material=m;ren.setRenderTarget(dst);R0(sq,cq)};
let TIPO,semPos=false,brilho=!LEVE,tU=0,tS=0,tN=0;
function desenha(s,c){prepara();U.t.value=U3.t.value;{const j=typeof MUNDO!='undefined'&&MUNDO.jg;if(j&&!(typeof BAT!='undefined'&&BAT))U.j.value.set(j.x,j.z,0,0);else U.j.value.set(0,-999,0,0)}
 /* telemóvel: se não acompanhar, primeiro tira o brilho, depois o pós-processamento todo */
 if(LEVE&&!s.userData.pos){const a=performance.now(),d=a-tU;tU=a;if(d<250){tS+=d;if(++tN>=150){const m=tS/tN;tS=tN=0;if(m>42&&!semPos)semPos=true}}}
 if(semPos){ren.setRenderTarget(null);return R0(s,c)}
 alvos();
 if(StellaLuz.contacto){
   mC.uniforms.zScene.value=rt.depthTexture;
   const a=c.projectionMatrix.elements;
   mC.uniforms.proj.value.set(c.near,c.far,a[0]*.5,a[5]*.5);
 }
 ren.setRenderTarget(rt);R0(s,c);
 if(!brilho&&!s.userData.pos){mC.uniforms.tS.value=rt.texture;mC.uniforms.tB.value=preto;mC.uniforms.ex.value=ren.toneMappingExposure*EX;mC.uniforms.noite.value=U.n.w;return passa(mC,null)}
 mB.uniforms.tS.value=rt.texture;mB.uniforms.px.value.set(1/W,1/H);passa(mB,b0);
 mG.uniforms.tS.value=b0.texture;mG.uniforms.d.value.set(2/W,0);passa(mG,b1);
 mG.uniforms.tS.value=b1.texture;mG.uniforms.d.value.set(0,4/H);passa(mG,b2);
 mG.uniforms.tS.value=b2.texture;mG.uniforms.d.value.set(6/W,0);passa(mG,b1);
 mG.uniforms.tS.value=b1.texture;mG.uniforms.d.value.set(0,6/H);passa(mG,b2);
 mC.uniforms.tS.value=rt.texture;mC.uniforms.tB.value=b2.texture;mC.uniforms.ex.value=ren.toneMappingExposure*EX;mC.uniforms.noite.value=U.n.w;passa(mC,null)}
let EX=1.16;
/* ---------- 4. preparar cada mapa: marcar chão, rochas, paredes; trocar a água; luzes da noite ---------- */
/* o que está dentro de água (rochas, troncos, estacas) fica desenhado numa textura; a água usa-a para pôr espuma à volta */
function obst(w,bx){const y=bx.max.y,z0=bx.min.z,z1=bx.max.z,cx=MAPA.cx||0,x0=cx-48,x1=cx+48,L=[],v=new T.Vector3,m4=new T.Matrix4;
 MAPA.c.traverse(o=>{if(!o.isMesh||o===w||o.userData.v2n)return;const g=o.geometry,p=g.attributes.position;if(!p)return;
  if(o.isInstancedMesh){const aL=g.attributes.aL;if(!aL)return;const sc=new T.Vector3,ps=new T.Vector3,qt=new T.Quaternion,cache=g.userData.cor??={};const af=o.userData.af??=new Set;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);{const e=m4.elements;v.set(e[12],e[13],e[14]).applyMatrix4(o.matrixWorld);if(!af.has(i)&&v.z>z0+.2&&v.z<z1-.2&&v.y>y-.3){af.add(i);e[13]-=.5;o.setMatrixAt(i,m4);o.instanceMatrix.needsUpdate=true}}m4.premultiply(o.matrixWorld);m4.decompose(ps,qt,sc);const yl=Math.round((y-ps.y)/sc.y*4)/4,b=cache[yl]??=(()=>{let X=0,Z=0,n=0;for(let k=0;k<p.count;k++)if(aL.getZ(k)<.5&&Math.abs(p.getY(k)-yl)<.45){X+=p.getX(k);Z+=p.getZ(k);n++}return n?new T.Vector3(X/n,yl,Z/n):null})();if(!b)continue;v.copy(b).applyMatrix4(m4);if(v.z>z0+.2&&v.z<z1-.2&&v.x>x0&&v.x<x1)L.push([v.x,v.z,.34])}return}
  if(p.count>60000||g.type=='PlaneGeometry'||g.type=='ShapeGeometry')return;const G=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);if(v.y<y-.7||v.y>y+.9||v.z<z0+.15||v.z>z1-.15||v.x<x0||v.x>x1)continue;let c=G.find(c=>v.x>c.x0-.45&&v.x<c.x1+.45&&v.z>c.z0-.45&&v.z<c.z1+.45);if(!c)G.push(c={x0:1e9,x1:-1e9,z0:1e9,z1:-1e9});c.x0=Math.min(c.x0,v.x);c.x1=Math.max(c.x1,v.x);c.z0=Math.min(c.z0,v.z);c.z1=Math.max(c.z1,v.z)}
  for(const c of G){const r=Math.max(c.x1-c.x0,c.z1-c.z0)/2;if(r<4)L.push([(c.x0+c.x1)/2,(c.z0+c.z1)/2,Math.max(.2,r+.05)])}});
 if(!L.length)return[null,null];const N=1024,cv=document.createElement('canvas');cv.width=N;cv.height=Math.max(16,Math.min(1024,Math.round(N*(z1-z0)/(x1-x0))));const x=cv.getContext('2d'),sx=N/(x1-x0),sz=cv.height/(z1-z0);x.fillStyle='#000';x.fillRect(0,0,N,cv.height);x.globalCompositeOperation='lighten';
 for(const [a,b,r] of L){const R=(r+.55)*sx,g=x.createRadialGradient((a-x0)*sx,(b-z0)*sz,r*sx*.75,(a-x0)*sx,(b-z0)*sz,R);g.addColorStop(0,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.beginPath();x.ellipse((a-x0)*sx,(b-z0)*sz,R,R*sz/sx,0,0,7);x.fill()}
 const t=new T.CanvasTexture(cv);t.flipY=false;t.colorSpace=T.NoColorSpace;return[t,new T.Vector4(x0,z0,x1-x0,z1-z0)]}
let feito=null;/* a poça de luz é calculada número a número. Num canvas transparente, alguns browsers estragam pontos soltos (falta-lhes o vermelho, o verde ou o azul) e a luz enchia-se de pintas de cor */
const halo=(()=>{let t;return()=>{if(t)return t;const n=128,d=new Uint8Array(n*n*4).fill(255);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.min(1,Math.hypot(x-63.5,y-63.5)/63.5),a=r<.35?1-r/.35*.55:.45*(1-(r-.35)/.65);d[(y*n+x)*4+3]=Math.round(a*255)}t=new T.DataTexture(d,n,n);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t}})();
function prepara(){if(typeof MAPA=='undefined'||!MAPA)return;const N=typeof J!='undefined'&&J.fl?.noite&&!MAPA.dentro&&!MAPA.semNoite?1:0,k=MAPA.id+N;if(k==feito)return;feito=k;
 const def=(m,d)=>{if(m.defines?.[d]!=null)return;m.defines={...(m.defines||{}),[d]:''};m.needsUpdate=true};const lamp=[],jan=[],bx=new T.Box3;
 MAPA.c.updateMatrixWorld(true);MAPA.c.traverse(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];
  ms.forEach((m,i)=>{if(!m?.isMeshStandardMaterial)return;
   if(Object.hasOwn(m,'customProgramCacheKey')&&m.customProgramCacheKey()=='agua'){bx.setFromObject(o);const c=bx.getCenter(new T.Vector3),z=bx.getSize(new T.Vector3);const ch=o.geometry.type=='ShapeGeometry';
    const [rt,rb]=ch?[null,null]:obst(o,bx);const n=aguaV2(m.color,ch?1:0,ch?new T.Vector4(c.x,c.z,z.x/2*.97,z.z/2*.97):new T.Vector4(bx.min.z,bx.max.z,o.userData.marg||0,o.userData.marg||0),ch?.8:2.4,rt,rb);if(Array.isArray(o.material))o.material[i]=n;else o.material=n;return}
   if(Object.hasOwn(m,'customProgramCacheKey')&&m.customProgramCacheKey()=='agua2')return;
   if(o.isInstancedMesh&&m.vertexColors&&m.side==T.DoubleSide){def(m,'V2_CHAO');if(!o.geometry.attributes.aL)def(m,'V2_ERVA')}
   else if(m.map&&m.roughness>=.92&&!m.vertexColors)def(m,'V2_CHAO');
   if(m.emissive&&m.emissive.getHexString()=='ffd77a')lamp.push([o,m]);
   if(m.map&&m.map.source===vidT.source){def(m,'V2_JANELA');jan.push(m)}})});
 /* noite: candeeiros acesos com poça de luz, janelas iluminadas */
 {const f=MAPA._f?.[0];if(typeof BAT=='undefined'||!BAT)U.m.value.set(['relva','musgo','serra','lilas'].includes(f)?1:0,f=='neve'?1:0,0,0)}
 MAPA._v2n?.forEach(e=>{e.parent?.remove(e)});MAPA._v2n=[];
 for(const [o,m] of lamp){m.emissiveIntensity=N?6:.5;if(!N)continue;const P=o.geometry.attributes.position,v=new T.Vector3,cl=[];for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);let c=cl.find(c=>Math.hypot(c.x/c.n-v.x,c.z/c.n-v.z)<.7);if(!c)cl.push(c={x:0,y:0,z:0,n:0});c.x+=v.x;c.y+=v.y;c.z+=v.z;c.n++}
  for(const c of cl){const p=new T.Vector3(c.x/c.n,c.y/c.n,c.z/c.n);const d=new T.Mesh(new T.CircleGeometry(3.8,28),new T.MeshBasicMaterial({map:halo(),color:'#ffb45e',transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));d.rotation.x=-Math.PI/2;d.position.set(p.x,p.y-2.97,p.z);d.renderOrder=3;MAPA.c.add(d);MAPA._v2n.push(d)}}
 for(const m of new Set(jan)){if(N){m.emissive=new T.Color('#ffb24a');m.emissiveMap=m.map;m.emissiveIntensity=3.2}else{m.emissive=new T.Color(0);m.emissiveMap=null}m.needsUpdate=true}}
/* ---------- 5. ligar ---------- */
const nz=(x,y)=>{const f=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return(f(i,j)*(1-a)+f(i+1,j)*a)*(1-b)+(f(i,j+1)*(1-a)+f(i+1,j+1)*a)*b};
const defM=(m,d)=>{if(m.defines?.[d]!=null)return;m.defines={...(m.defines||{}),[d]:''};m.needsUpdate=true};
/* cartões de folha: marca cada retângulo com coordenadas próprias para o recorte */
function marca(g){const p=g.attributes.position,n=p.count,L=new Float32Array(n*3),a=new T.Vector3,b=new T.Vector3,c=new T.Vector3,d=new T.Vector3,e=new T.Vector3,UV=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];
 for(let i=0;i+5<n;){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);d.fromBufferAttribute(p,i+3);e.fromBufferAttribute(p,i+5);
  const ok=a.distanceTo(d)<1e-5&&c.distanceTo(new T.Vector3().fromBufferAttribute(p,i+4))<1e-5&&Math.abs(b.clone().sub(a).normalize().dot(e.clone().sub(a).normalize()))<.08&&b.clone().add(e).sub(a).distanceTo(c)<1e-3;
  if(ok){for(let k=0;k<6;k++){L[(i+k)*3]=UV[k][0];L[(i+k)*3+1]=UV[k][1];L[(i+k)*3+2]=1}i+=6}else i+=3}
 g.setAttribute('aL',new T.BufferAttribute(L,3));return g}
function liga(){pos();{const gl=ren.getContext();TIPO=ren.capabilities.isWebGL2&&(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'))?T.HalfFloatType:T.UnsignedByteType}preto=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);preto.needsUpdate=true;
 defM(matF,'V2_FOLHA');const planta0=planta;planta=function(p,k,L,s){if(L.length&&!ARVG[k])ARVG[k]=marca(FEITIO[k]());return planta0(p,k,L,s)};
 const cozer0=cozer;cozer=function(grp){grp.traverse(m=>{if(!m.isMesh)return;const a=m.material;if(m.isInstancedMesh){if(m.geometry.type=='PlaneGeometry'&&!m.geometry.attributes.aL&&a.side==T.DoubleSide){const u=m.geometry.attributes.uv,L=new Float32Array(u.count*3);for(let i=0;i<u.count;i++){L[i*3]=u.getX(i);L[i*3+1]=u.getY(i);L[i*3+2]=1}m.geometry.setAttribute('aL',new T.BufferAttribute(L,3));a.vertexColors=true;defM(a,'V2_FOLHA')}return}
   if(!Array.isArray(a)&&a.isMeshStandardMaterial&&a.vertexColors&&a.roughness==.95&&!a.map){m.userData.vivo=1;if(!a.defines?.V2_ROCHA&&a.defines?.V2_ROCHA!==''){tapa(a)}defM(a,'V2_ROCHA')}});return cozer0(grp)};
 const cam0=Mapa.prototype._cam;Mapa.prototype._cam=function(sh,t='calc',e){cam0.call(this,sh,t,e);if(t=='calc'||t=='pedra'||typeof t!='string')return this;try{
   const pts=sh.getPoints(10),n=pts.length;if(n<3)return this;let A=0;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];A+=a.x*b.y-b.x*a.y}const sg=A>0?1:-1,W=.55,esc=e||3.4,P=[],C=[],Uv=[],nm=i=>{const a=pts[(i-1+n)%n],b=pts[(i+1)%n],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return[dy/l*sg,-dx/l*sg]};
   for(let i=0;i<n;i++){const j=(i+1)%n,a=pts[i],b=pts[j],na=nm(i),nb=nm(j),q=[[a.x-na[0]*.08,a.y-na[1]*.08,1],[b.x-nb[0]*.08,b.y-nb[1]*.08,1],[b.x+nb[0]*W,b.y+nb[1]*W,0],[a.x-na[0]*.08,a.y-na[1]*.08,1],[b.x+nb[0]*W,b.y+nb[1]*W,0],[a.x+na[0]*W,a.y+na[1]*W,0]];for(const v of q){P.push(v[0],0,-v[1]);C.push(1,1,1,v[2]*(sh._trilho?.72:1));Uv.push(v[0]/esc,-v[1]/esc)}}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,4));g.setAttribute('uv',new T.Float32BufferAttribute(Uv,2));g.computeVertexNormals();const nn=g.attributes.normal;for(let i=0;i<nn.count;i++)nn.setXYZ(i,0,1,0);
   // As fitas dos trilhos podem vir no sentido contrário ao dos polígonos.
   if(sh._trilho||this.base||this._feito){
     const idx=[];
     for(let i=0;i<P.length/3;i+=3){
       const j=3*i;
       const up=(P[j+5]-P[j+2])*(P[j+6]-P[j])-(P[j+3]-P[j])*(P[j+8]-P[j+2]);
       if(up<0)idx.push(i,i+2,i+1);else idx.push(i,i+1,i+2);
     }
     g.setIndex(idx);
   }
   const mt=new T.MeshStandardMaterial({map:t=='terra'?terT:CHAO(t),roughness:.92,vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,envMapIntensity:.6});defM(mt,'V2_ORLA');const m=new T.Mesh(g,mt);m.position.y=(t=='terra'?.006:.014)+.004;m.receiveShadow=true;m.userData.vivo=1;m.renderOrder=1;this.g.add(m)}catch(err){}return this};
 Mapa.prototype.montes=function(c=['#5f9a5a','#79ac66','#8fbaa0'],z0){const R=this.R,cx0=this.cx||0,P=[],K=[],neve=this._f?.[0]=='neve',a=new T.Color,k=new T.Color,cl=new T.Color('#efe6c4'),rc=new T.Color('#b3ab9a'),br=new T.Color('#f4f8fc');
  for(let i=0;i<16;i++){const r=9+R()*11,x=cx0-75+i*10+R()*5,z=z0-r*.7-R()*26,sy=.42+R()*.22,H=r*sy*1.5,g=new T.SphereGeometry(r,18,9,0,6.284,0,1.5).toNonIndexed(),p=g.attributes.position;a.set(c[i%c.length]);
   for(let j=0;j<p.count;j++){const X=p.getX(j),Y=p.getY(j),Z=p.getZ(j),t=Math.max(0,Y/r),an=Math.atan2(Z,X),d=(1-.42*t)*(.78+.5*nz(an*2.4+i*7.3,t*3.2+i)),y=H*Math.pow(t,1.15)*(.86+.3*nz(an*1.3+i*3.1,7.7));p.setXYZ(j,X*d,y,Z*d)}
   g.computeVertexNormals();const q=g.attributes.position,n=g.attributes.normal;for(let j=0;j<q.count;j+=3){const ym=(q.getY(j)+q.getY(j+1)+q.getY(j+2))/3,t=ym/H,inc=n.getY(j);k.copy(a).offsetHSL(0,.12,-.04).multiplyScalar(.74+.4*t);if(neve)k.lerp(br,Math.min(1,Math.max(0,(t-.45)*2.2)));else{k.lerp(cl,Math.max(0,t-.55)*.5);if(H>10&&inc<.55)k.lerp(rc,Math.min(.4,Math.max(0,(t-.68)*2)))}
    for(let e=0;e<3;e++){P.push(q.getX(j+e)+x,q.getY(j+e)-1,q.getZ(j+e)+z);K.push(k.r,k.g,k.b)}}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.computeVertexNormals();const mt=new T.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.25,fog:false});defM(mt,'V2_MONTE');const m=new T.Mesh(g,mt);m.receiveShadow=false;m.castShadow=false;m.userData.vivo=1;this.g.add(m);return this};
R0=ren.render.bind(ren);ren.render=(s,c)=>(s===cena||s.userData.pos)&&!ren.getRenderTarget()?desenha(s,c):R0(s,c);
 const ceu0=ceu;ceu=function(n){ceu0(n);const C=CEUS[n],fora=n!='dentro',noite=n=='noite'||n=='abismo'||n=='sonho';
  sol.intensity=C[5]*(noite?.8:1.22);
  if(StellaLuz.ativo&&n==='tarde'){sol.color.set('#ffddac');sol.intensity=3.15;hemi.color.set('#9dcaff');cena.fog.color.set('#ffb68f')}hemi.color.lerp(new T.Color(C[0]),.45);hemi.groundColor.set(noite?'#3a4660':'#b39a7c');hemi.intensity=C[7]*(noite?.55:.9);
  U.rim.value.set(C[1]).lerp(new T.Color('#fff'),.3);U.n.value.set(fora&&!noite&&n!='nevao'?1:noite?.25:0,fora?1:.6,noite?.5:.85,noite?1:0);cena.fog.near=32;cena.fog.far=110};
 sol.shadow.mapSize.set(4096,4096);sol.shadow.radius=2;sol.shadow.bias=-.0004}
return{ON,liga,U,set EX(v){EX=v},get EX(){return EX}}})();
