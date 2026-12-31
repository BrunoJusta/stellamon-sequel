/* Luz de Stella. ?v3=0 repõe o aspeto anterior. */
const StellaLuz=(()=>{
 const ativo=V2.ON && new URLSearchParams(location.search).get('v3')!=='0';
 const contacto=ativo&&!matchMedia('(pointer:coarse)').matches&&ren.capabilities.isWebGL2;
 // Amostras opostas anulam o declive de superfícies planas.
 const filtro=`
 uniform sampler2D zScene;
 uniform vec4 proj;
 float distZ(vec2 uv){
   float d=texture2D(zScene,uv).r;
   return proj.x*proj.y/mix(proj.y,proj.x,d);
 }
 float parZ(vec2 off,float z,float r){
   vec2 dz=z-vec2(distZ(vUv+off),distZ(vUv-off));
   vec2 a=dz*inversesqrt(dz*dz+r*r);
   return max(0.,a.x+a.y-.09)*(1.-smoothstep(.38,1.3,max(abs(dz.x),abs(dz.y))));
 }
 float contacto(){
   float z=distZ(vUv);
   vec2 r=proj.zw/max(z,2.);
   float a=parZ(r*vec2(.075,0.),z,.075)+parZ(r*vec2(0.,.075),z,.075);
   a+=parZ(r*vec2(.12,.12),z,.17)+parZ(r*vec2(-.12,.12),z,.17);
   a+=parZ(r*vec2(.3,.08),z,.31)+parZ(r*vec2(-.08,.3),z,.31);
   return min(.48,a*.105)*(1.-smoothstep(20.,40.,z));
 }`;
 const cor=`
 // Verdes de sombra mais frescos e meios tons dourados.
 float verde=smoothstep(.04,.44,c.g-max(c.r,c.b));
 c=mix(c,c*vec3(.62,.85,.96)+vec3(.0,.0,.053),verde);
 float luz=smoothstep(.07,.82,dot(c,vec3(.24,.68,.08)));
 c*=mix(vec3(.86,.95,1.09),vec3(1.035,1.,.96),luz);
 c+=vec3(.006,.009,.021)*(1.-luz);
 `;
 // Uma única malha para as folhas e margaridas do jardim.
 function jardim(m){
   if(!ativo)return;
   let seed=43;
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const p=[],cores=[],k=new T.Color();
   function tri(a,b,c,tinta){
     p.push(...a,...b,...c);k.set(tinta);
     for(let i=0;i<3;i++)cores.push(k.r,k.g,k.b);
   }
   for(const [cx,cz] of [[-2.45,8.35],[2.45,8.4],[-3,7],[-4.8,9.7],[4.5,9.9],[6.8,8.2],[-4,2],[-5,4.4],[-2.2,2.7],[2.35,3.8],[3.1,-1.1],[-3,-1.1],[-9,6.6],[11,8]]){
     for(let i=0;i<48;i++){
       let a=rand()*6.283,r=.22+rand()**1.5*1.12,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r*.69;
       if(Math.abs(x)<1.68||z>10.65)continue;
       const h=.12+rand()*.16;
       for(let j=0;j<5;j++){
         a+=2.4;const u=Math.cos(a),v=Math.sin(a),l=.09+rand()*.13;
         tri([x-v*.042,0,z+u*.042],[x+v*.042,0,z-u*.042],[x+l*u,h*.8,z+l*v],['#268455','#559e3e','#99c649'][j%3]);
       }
       if(i%3)continue;
       tri([x-.014,0,z],[x+.014,0,z],[x,h,z],'#327747');
       const col=['#fff9df','#ff7692','#ffbc24','#fff9df'][i%4];
       const pt=(a,r,y)=>[x+Math.cos(a)*r,h+y-Math.sin(a)*r*.36,z+Math.sin(a)*r];
       for(let j=0;j<5;j++){
         a+=Math.PI*.4;
         tri(pt(a,0,0),pt(a+.52,.073,.02),pt(a-.52,.073,.02),col);
         tri(pt(a,0,.026),pt(a+.63,.032,.01),pt(a-.63,.032,.01),'#ff9912');
       }
     }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('color',new T.Float32BufferAttribute(cores,3));g.computeVertexNormals();
   const flores=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
   flores.receiveShadow=true;m.c.add(flores);
 }
 return {ativo,contacto,filtro,cor,jardim};
})();

// O sol e as nuvens usam a direção da câmara, sem alterar a luz dos interiores.
if(StellaLuz.ativo){
 const clima={value:0}, original=ceu;
 ceu=function(n){
   original(n);
   clima.value=n==='tarde'||n==='poente'?2:['dia','mar','seco'].includes(n)?1:0;
 };
 ceuM.material.onBeforeCompile=s=>{
   s.uniforms.clima=clima;
   s.fragmentShader='uniform float clima;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   if(clima>.5){
     vec3 dir=normalize(vWp-cameraPosition);
     float h=max(dir.y,0.);
     bool tarde=clima>1.5;
     vec3 topo=tarde?vec3(.17,.23,.62):vec3(.036,.34,.86);
     vec3 base=tarde?vec3(1.,.51,.25):vec3(.65,.91,1.);
     vec3 sky=mix(base,topo,smoothstep(.01,.47,h));
     float d=distance(dir,normalize(vec3(-.50,.22,-1.)));
     vec2 uv=dir.xz/(h+.19)*vec2(1.7,2.4)+uV2t*vec2(.021,0.);
     float f=v2f(uv)+.07*v2n(uv*8.);
     float mask=smoothstep(.51,.56,f)*smoothstep(.0,.11,h);
     vec3 cloud=mix(tarde?vec3(1.1,.64,.36):vec3(1.),tarde?vec3(.66,.36,.48):vec3(.6,.81,1.),smoothstep(.55,.79,f));
     sky=mix(sky,cloud,mask*.9);
     sky+=vec3(1.,.59,.18)*(.64*exp(-d*6.)+1.6*(1.-smoothstep(.051,.055,d)))*(1.-mask*.67);
     diffuseColor.rgb=sky;
   }`);
 };
}
