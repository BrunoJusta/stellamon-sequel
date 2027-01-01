/* ---------- Os líderes da sequela: homenagens a figuras da cultura portuguesa ----------
   Ideias do Bruno: Joana Vasconcelos (Jacinta), António Variações (Leandro), Maria de Lourdes Sá Teixeira (Marisol),
   Mumadona Dias (já era), Vhils (Noitibó), Eunice Muñoz (Estadea) e Natália Correia (Vulcana).
   São homenagens: roupa, objetos e maneira de ser. Não são retratos, não usam o nome delas nem palavras que tenham dito. */
{const K=16000,CAB=[0,0,0,255],CORPO=[0,0,0,0],BR=[0,255,0,0],hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),perto=(c,a,d=30)=>(c[0]-a[0])**2+(c[1]-a[1])**2+(c[2]-a[2])**2<d*d;
/* muda(cor,x,y,z): nova cor, ou null para tirar essa parte; junta(G): peças novas, presas à cabeça, ao corpo ou ao braço */
const veste=(muda,junta)=>o=>{const P=Array.from(un(o.p,Int16Array),v=>v/K),N=Array.from(un(o.n,Int8Array)),C=Array.from(un(o.c,Uint8Array)),M=Array.from(un(o.m,Uint8Array)),W=Array.from(un(o.w,Uint8Array)),I0=un(o.i,Uint16Array),n=C.length/3,fora=new Uint8Array(n),I=[];
 for(let i=0;i<n;i++){const c=muda([C[i*3],C[i*3+1],C[i*3+2]],P[i*3],P[i*3+1],P[i*3+2],W[i*4+2]>128,W[i*4+3]>128);if(c===null)fora[i]=1;else if(c){for(let j=0;j<3;j++)C[i*3+j]=Math.max(0,Math.min(255,c[j]));if(c[3]){P[i*3+2]+=c[3];N[i*3]=Math.round(P[i*3]*400);N[i*3+1]=-10;N[i*3+2]=118}}}
 for(let t=0;t<I0.length;t+=3)if(!fora[I0[t]]&&!fora[I0[t+1]]&&!fora[I0[t+2]])I.push(I0[t],I0[t+1],I0[t+2]);
 const q=new T.Matrix4,v=new T.Vector3,nm=new T.Matrix3,E=new T.Euler,Q=new T.Quaternion;
 const poe=(g,c,w,p=[0,0,0],r=[0,0,0],s=[1,1,1])=>{if(typeof c=='string')c=hx(c);q.compose(new T.Vector3(...p),Q.setFromEuler(E.set(...r)),new T.Vector3(...s));nm.getNormalMatrix(q);const a=g.attributes.position,b=g.attributes.normal,z=P.length/3;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(q);P.push(v.x,v.y,v.z);const k=typeof c=='function'?c(v.x,v.y,v.z,i):c;v.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();N.push(Math.round(v.x*126),Math.round(v.y*126),Math.round(v.z*126));C.push(...k);W.push(...w);M.push(M[0],M[1],M[2],255)}const ix=g.index;if(ix)for(let i=0;i<ix.count;i++)I.push(z+ix.getX(i));else for(let i=0;i<a.count;i++)I.push(z+i);g.dispose()};
 const G={poe,bola:(x,y,z,r,c,w=CORPO,d=10)=>{const R=Array.isArray(r)?r:[r,r,r];poe(new T.SphereGeometry(1,d,Math.max(5,d*.7|0)),c,w,[x,y,z],[0,0,0],R)},aro:(x,y,z,R,r,c,w=CORPO,rot=[0,0,0],s=[1,1,1])=>poe(new T.TorusGeometry(R,r,6,26),c,w,[x,y,z],rot,s),pau:(a,b,r,c,w=CORPO,r2=r)=>{const A=new T.Vector3(...a),B_=new T.Vector3(...b),d=B_.clone().sub(A),l=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())),m=A.add(B_).multiplyScalar(.5);poe(new T.CylinderGeometry(r2,r,l,8),c,w,[m.x,m.y,m.z],[e.x,e.y,e.z])},
  fio:(pts,r,c,w=CORPO,s=24)=>poe(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),s,r,7,false),c,w)};
/* cabeça de outro modelo */G.cabeca=(id,cor)=>{const q=MODELS['e'+id],p=un(q.p,Int16Array),b=un(q.n,Int8Array),k=un(q.c,Uint8Array),w=un(q.w,Uint8Array),ix=un(q.i,Uint16Array),mp={},v=i=>mp[i]??=(()=>{const X=p[i*3]/K,Y=p[i*3+1]/K,Z=p[i*3+2]/K,[c,x=X,y=Y,z=Z]=cor([k[i*3],k[i*3+1],k[i*3+2]],X,Y,Z);P.push(x,y,z);N.push(b[i*3],b[i*3+1],b[i*3+2]);C.push(...c.map(v=>Math.max(0,Math.min(255,v))));W.push(...CAB);M.push(M[0],M[1],M[2],255);return P.length/3-1})();for(let t=0;t<ix.length;t+=3)if([0,1,2].every(j=>w[ix[t+j]*4+3]>128))I.push(v(ix[t]),v(ix[t+1]),v(ix[t+2]))};
 junta(G);
 return{p:Int16Array.from(P,v=>Math.round(v*K)),n:Int8Array.from(N),c:Uint8Array.from(C),m:Uint8Array.from(M),w:Uint8Array.from(W),i:Uint16Array.from(I)}};
const poe=(id,base,muda,junta,ro,esc)=>{VARG[id]=[base,[],esc??1,veste(muda,junta)];ROSTO[id]={...ROSTO[base],ruga:0,...ro};RIG[id]=RIG[base]};
const troca=(L,f,pr)=>(c,x,y,z,o)=>{const q=f?.(c,x,y,z,o);if(q!==undefined)return q;/* pr: no corpo, cada ponto fica com a cor mais próxima da lista, para não sobrarem manchas da roupa antiga */if(pr&&y<1.13){let m=1e9,b=L[0];for(const l of L){const d=(c[0]-l[0][0])**2+(c[1]-l[0][1])**2+(c[2]-l[0][2])**2;if(d<m){m=d;b=l}}return b[1]}for(const[a,b,d]of L)if(perto(c,a,d))return b===null?null:[0,1,2].map(j=>b[j]+(c[j]-a[j])*.7);return c};
const PELE=[238,194,160];
/* à volta da saia (um cone): f recebe o sítio, o ângulo e a inclinação */
const saia=(n,y,r0,f,z0=0)=>{for(let i=0;i<n;i++){const a=i/n*2*Math.PI;f(Math.sin(a)*r0,y,Math.cos(a)*r0+z0,a,i)}};

/* 1. Jacinta: croché e cor por todo o lado, agulhas no cabelo e um novelo na mão */
{const LA=['#ffd23f','#35c4b5','#ff7a3a','#fff6e4','#7a5bd0','#ff4f7c'];
poe(961,906,troca([[[115,43,85],[214,40,108],40],[[160,104,69],PELE],[[155,101,67],PELE],[[39,34,35],[70,38,26],22],[[145,137,141],[255,210,63]],[[229,173,52],[53,196,181]]],(c,x,y,z,mao)=>mao?null:y>1.03&&y<1.15&&z<-.03?[214,40,108]:c[0]>225&&c[1]>215&&y>.5&&y<1.1&&Math.abs(x)<.27?[214,40,108]:undefined,1),G=>{
 /* rosetas de croché na saia */
 const roseta=(x,y,z,a,t,k)=>{const r=.052*t,dx=Math.sin(a),dz=Math.cos(a),c1=LA[k%6],c2=LA[(k+3)%6];for(let j=0;j<8;j++){const b=j/8*2*Math.PI;G.poe(new T.SphereGeometry(1,7,5),c1,CORPO,[x+Math.cos(b)*r*dz+dx*.004,y+Math.sin(b)*r,z-Math.cos(b)*r*dx+dz*.004],[0,a,0],[r*.42,r*.42,.009])}G.poe(new T.SphereGeometry(1,10,6),c2,CORPO,[x+dx*.006,y,z+dz*.006],[0,a,0],[r*.72,r*.72,.014]);G.poe(new T.SphereGeometry(1,8,6),'#fff6e4',CORPO,[x+dx*.012,y,z+dz*.012],[0,a,0],[r*.28,r*.28,.014])};
 saia(12,.17,.292,(x,y,z,a,i)=>roseta(x,y,z,a,1.25,i));saia(10,.33,.262,(x,y,z,a,i)=>roseta(x,y,z,a+.3*0,1.1,i+2));saia(9,.48,.228,(x,y,z,a,i)=>roseta(x,y,z,a,.95,i+4));
 /* franja de pompons na bainha */
 saia(22,.055,.312,(x,y,z,a,i)=>G.bola(x,y,z,.024,LA[i%6],CORPO,8));
 /* xaile de renda e colar de pompons */
 for(let k=0;k<3;k++)saia(16+k*3,1.1-k*.045,.125+k*.032,(x,y,z,a,i)=>G.aro(x*(1.15+k*.16),y,z*.92+.012,.024,.007,'#fff6e4',CORPO,[-.9,a,0]));
 for(let i=0;i<9;i++){const a=-1.35+i*.34;G.bola(Math.sin(a)*.135,1.075-Math.cos(a)*.055,.035+Math.cos(a)*.115,.033,LA[(i*5+1)%6],CORPO,10)}
 /* agulhas no carrapito, com um fio a cair */
 G.pau([-.17,1.5,-.1],[.15,1.72,-.06],.011,'#35c4b5',CAB);G.bola(.155,1.725,-.06,.026,'#ffd23f',CAB);G.pau([.17,1.5,-.12],[-.14,1.73,-.08],.011,'#ff7a3a',CAB);G.bola(-.145,1.735,-.08,.026,'#ff4f7c',CAB);
 for(const[x,c]of[[-.07,'#ff4f7c'],[0,'#ffd23f'],[.07,'#35c4b5']])G.bola(x,1.565-Math.abs(x)*.3,.045,.036,c,CAB,12);
 for(const s of[-1,1]){G.aro(s*.205,1.185,.005,.032,.009,'#ffd23f',CAB,[0,.25*s,0]);G.bola(s*.205,1.145,.005,.018,'#ff4f7c',CAB,8)}
 /* novelo */
 G.bola(-.375,.47,.085,.085,'#35c4b5',BR,14);for(let k=0;k<7;k++)G.aro(-.375,.47,.085,.083,.008,k%2?'#8ae0d6':'#22a396',BR,[k*.45,k*.9,0]);G.fio([[-.33,.41,.12],[-.28,.3,.2],[-.2,.22,.27],[-.14,.1,.32],[-.22,.02,.36]],.007,'#35c4b5')
},{pele:'#e6b48e',iris:'#6a4428',iris2:'#351d10',sob:'#4a2816',cab:[.075,.022,.01],boca:'riso',pestana:1,lash:'#24140c'})}

/* 2. Leandro: barba alourada, um só brinco comprido, fato amarelo e a tesoura sempre no cinto */
poe(962,936,troca([[[160,32,40],[250,196,26],34],[[135,28,35],[238,86,150]],[[212,161,52],[28,150,196],26],[[227,172,133],[236,188,150]],[[82,63,49],[232,70,140],14],[[67,61,56],[238,240,246],16],[[211,201,181],[28,150,196]],[[97,67,47],[30,30,40]],[[68,68,66],[250,246,236]]],(c,x,y,z)=>{
  const capa=perto(c,[129,112,70],34)||perto(c,[87,76,49],16);if(capa&&z<.05&&y<1.14)return[28,150,196].map((v,j)=>v*(y<.9?.9+.1*Math.sin(y*40):1)+(j?0:8));
  if(y>1.13||y>1.05&&z>.05&&perto(c,[52,44,40],24)){const q=Math.max(0,Math.min(1,(c[0]-90)/90)),h=y<1.3&&z>.02?[226,166,62]:[168,106,42];return h.map((v,j)=>v+([236,188,150][j]-v)*q)}},1),G=>{
 /* raios na capa e no peito */
 const raio=(x,y,z,s,ry,c)=>{const h=new T.Shape([[.1,1],[-.55,-.12],[-.08,-.08],[-.3,-1],[.55,.22],[.06,.16],[.5,1]].map(p=>new T.Vector2(...p)));G.poe(new T.ExtrudeGeometry(h,{depth:.25,bevelEnabled:false}),c,CORPO,[x,y,z],[0,ry,0],[s,s,s*.25])};
 raio(0,.62,-.292,.2,PI,'#ffe25a');
 /* barba em bico */
 G.poe(new T.ConeGeometry(.088,.21,14),'#e2a63e',CAB,[0,1.055,.105],[PI-.16,0,0],[1,1,.72]);G.poe(new T.ConeGeometry(.045,.1,10),'#ffd98a',CAB,[0,.995,.108],[PI-.16,0,0],[1,1,.72]);
 /* poupa */
 for(const[x,y,z,r]of[[-.08,1.5,.07,.07],[0,1.535,.06,.085],[.085,1.5,.05,.072],[0,1.52,-.05,.1],[-.1,1.47,-.03,.085],[.11,1.47,-.03,.085]])G.bola(x,y,z,[r,r*.82,r],'#a86a2a',CAB,12);
 /* brinco comprido só de um lado */
 G.aro(.205,1.19,.01,.022,.007,'#eef2f8',CAB);for(let i=0;i<4;i++)G.bola(.207,1.16-i*.03,.01,.011,'#eef2f8',CAB,7);G.poe(new T.OctahedronGeometry(.032),'#1c96c4',CAB,[.207,1.02,.01],[0,0,0],[.7,1.5,.5]);
 /* óculos escuros no alto da testa */
 for(const s of[-1,1])G.bola(s*.072,1.435,.155,[.058,.04,.02],'#1b1b28',CAB,14);G.pau([-.02,1.44,.17],[.02,1.44,.17],.008,'#ffd23f',CAB);
 /* tesoura na mão e pente no cinto */
 G.pau([-.37,.5,.07],[-.355,.3,.13],.009,'#dfe6ee',BR,.016);G.pau([-.37,.5,.07],[-.395,.3,.12],.009,'#dfe6ee',BR,.016);for(const s of[-1,1])G.aro(-.372+s*.026,.545,.07,.024,.008,'#ee5696',BR);
 G.poe(new T.BoxGeometry(.13,.03,.014),'#1b1b28',CORPO,[.1,.72,.185],[0,.3,.35]);for(let i=0;i<7;i++)G.poe(new T.BoxGeometry(.008,.05,.01),'#1b1b28',CORPO,[.052+i*.0155,.683+i*.0056,.187-i*.004],[0,.3,.35])
},{sob:'#7a4a1c',cab:[.38,.14,.03],iris:'#3f7fa8',iris2:'#1c3f5c',boca:'canto',pele:'#e0a67c',lash:'#4a2c14',ang:.12})

/* 3. Marisol: touca de couro, óculos de voo e um cachecol que nunca assenta */
poe(963,937,troca([[[32,29,32],[126,74,40],11],[[40,39,42],[156,98,52],9],[[241,174,203],[156,98,52],22],[[161,210,236],[156,98,52],20],[[157,206,231],[70,42,26],22],[[245,227,160],[156,98,52],22],[[245,241,236],[255,246,226],14],[[129,97,67],[84,50,32],22],[[52,58,64],[140,86,46],14],[[74,90,101],[70,42,26],20]],(c,x,y,z)=>{if(Math.abs(x)>.19&&y>.63&&y<1.1)return[156,98,52];if(y>=.8&&y<1.13)return perto(c,[245,241,236],24)?[255,246,226]:y<.84?[70,42,26]:z>.04&&Math.abs(x)<.09&&y>1&&perto(c,[243,206,183],26)?undefined:[156,98,52];if(y<.8&&y>.09&&Math.abs(x)<.33)return[150-20*Math.cos(x*60)**8,94,50];if(y>1.14&&c[0]<48&&c[1]<48)return[126,74,40];if(y<1.14&&y>.1&&c[0]<58&&c[1]<66&&Math.abs(x)<.3)return[156,98,52]}),G=>{
 /* óculos de voo na testa */
 G.aro(0,1.415,-.012,.188,.016,'#4a2c1c',CAB,[PI/2-.1,0,0],[1,.98,1.4]);for(const s of[-1,1]){G.aro(s*.075,1.43,.17,.056,.015,'#e8b04a',CAB,[-.25,s*.3,0]);G.bola(s*.075,1.43,.17,[.05,.05,.018],'#8fd8ee',CAB,14);G.bola(s*.075-.016,1.448,.186,[.014,.01,.006],'#ffffff',CAB,8)}G.pau([-.02,1.43,.185],[.02,1.43,.185],.01,'#e8b04a',CAB);
 /* fivela da touca e madeixas que fugiram */
 for(const s of[-1,1]){G.bola(s*.195,1.22,.03,[.03,.05,.04],'#6a3c20',CAB);G.bola(s*.212,1.22,.045,.014,'#e8b04a',CAB,8)}
 G.fio([[-.03,1.5,.13],[.03,1.47,.17],[.1,1.475,.155]],.014,'#3a2018',CAB,10);
 /* cachecol branco ao vento */
 G.aro(0,1.105,.0,.125,.045,'#fff6e2',CORPO,[PI/2,0,0],[1.06,.95,1]);const tira=(pts,c)=>{const q=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),g=new T.PlaneGeometry(1,.13,18,1),a=g.attributes.position,t=new T.Vector3;for(let i=0;i<a.count;i++){const u=a.getX(i)+.5,y=a.getY(i);q.getPoint(u,t);a.setXYZ(i,t.x,t.y+y*(1+u*.25),t.z+Math.sign(y)*.012)}g.computeVertexNormals();const h=g.clone(),ix=h.index.array;for(let i=0;i<ix.length;i+=3){const k=ix[i];ix[i]=ix[i+1];ix[i+1]=k}const n_=h.attributes.normal.array;for(let i=0;i<n_.length;i++)n_[i]*=-1;G.poe(g,c,CORPO);G.poe(h,c,CORPO)};
 const lista=x=>x>.5&&x<.57||x>.6&&x<.63?hx('#e0503a'):hx('#fff6e2');tira([[.08,1.1,-.1],[.2,1.13,-.2],[.34,1.06,-.24],[.48,1.14,-.3],[.64,1.08,-.3]],lista);tira([[.06,1.07,-.11],[.17,1.02,-.2],[.3,.96,-.27],[.42,1.0,-.36],[.55,.9,-.38]],'#fff6e2');
 /* asas douradas ao peito, cinto e fivela */
 G.bola(.1,.99,.135,[.016,.016,.01],'#ffd23f');for(const s of[-1,1])for(let k=0;k<3;k++)G.bola(.1+s*(.025+k*.014),.99+k*.005,.135-k*.003*(s>0?1.6:.4),[.016,.007,.006],'#ffd23f',CORPO,7);
 G.poe(new T.BoxGeometry(.07,.055,.02),'#e8b04a',CORPO,[0,.815,.155]);G.fio([[0,1.05,.12],[.012,.9,.145],[0,.72,.17],[0,.5,.205],[0,.3,.235],[0,.14,.255]],.007,'#6a3c20');
 for(const y of[.98,.9,.68,.56])G.bola(-.05,y,y>.8?.135:.17+(.72-y)*.16,.013,'#e8b04a',CORPO,8)
},{sob:'#3a2018',cab:[.24,.083,.025],boca:'riso',pele:'#eab68f',iris:'#3f8a7a',iris2:'#1c4a40',lash:'#2a1610'});

/* 6. Noitibó: cabelo escuro penteado para trás, barba, camisola preta de botões, máscara de pó ao pescoço e martelo na mão. Esculpe caras nas paredes, de noite */
poe(965,914,(c,x,y,z,o,cab)=>{if(cab)return null;const[r,g,b]=c,lum=(r+g+b)/3;if(Math.abs(x)>.25&&y<.68&&r-b>40&&r>120)return[226,166,130];if(y<.09)return lum>150?[222,222,228]:[150,146,140];if(y<.72)return[54,60,82];return[30,32,44]},G=>{
 G.cabeca(936,(c,x,y,z)=>{const q=Math.max(0,Math.min(1,(c[0]-90)/90)),n=[40,29,26].map((v,j)=>v+([226,166,130][j]-v)*q);/* barba mais curta */if(y<1.2&&q<.6)return[n,x*.97,1.2-(1.2-y)*.72,z*.95];return[n]});
 G.poe(new T.CylinderGeometry(.075,.085,.12,14),[226,166,130],CORPO,[0,1.12,-.01]);
 /* cabelo: ondas puxadas para trás e caracóis na nuca */
 for(const[x,y,z,a,b,d]of[[-.1,1.475,.07,.075,.06,.13],[-.03,1.505,.07,.07,.065,.14],[.045,1.51,.065,.075,.068,.14],[.115,1.475,.06,.072,.06,.13],[-.06,1.5,-.07,.11,.07,.12],[.07,1.5,-.07,.11,.07,.12],[-.168,1.39,-.02,.035,.09,.1],[.168,1.39,-.02,.035,.09,.1]])G.bola(x,y,z,[a,b,d],'#2a1f1c',CAB,13);
 for(let i=0;i<7;i++)G.bola(-.15+i*.05,1.15+(i%2)*.025,-.125-Math.cos((i-3)*.5)*.035,[.036,.05,.03],'#2a1f1c',CAB,9);for(const s of[-1,1])G.bola(s*.155,1.2,-.08,[.03,.05,.035],'#2a1f1c',CAB,9);
 /* gola aberta com botões */
 G.fio([[-.075,1.09,.11],[-.03,1.02,.145],[0,.97,.155],[.03,1.02,.145],[.075,1.09,.11]],.011,'#3c4056',CORPO,18);G.fio([[0,.97,.156],[0,.88,.168],[0,.82,.172]],.009,'#3c4056');for(const y of[.94,.885,.83])G.bola(.014,y,.172,[.011,.011,.006],'#d8d4cc',CORPO,8);
 /* pó de parede e tinta */
 for(const[x,y,z,r,c]of[[-.13,.93,.13,.024,'#e8e2d4'],[.13,.76,.155,.03,'#e8e2d4'],[-.1,.7,.165,.018,'#87ecff'],[.15,.9,.115,.014,'#ff8ab0'],[.11,.34,.09,.022,'#e8e2d4'],[-.1,.26,.09,.026,'#e8e2d4']])G.bola(x,y,z,[r,r*.8,.01],c,CORPO,9);
 /* máscara de pó, pendurada ao peito */
 G.fio([[-.13,1.12,-.02],[-.13,1.04,.1],[-.07,.79,.14]],.007,'#f4f2ee');G.fio([[.13,1.12,-.02],[.13,1.04,.1],[.07,.79,.14]],.007,'#f4f2ee');G.bola(0,.76,.18,[.07,.052,.045],'#d8dae2',CORPO,14);for(const s of[-1,1]){G.poe(new T.CylinderGeometry(.03,.03,.03,14),'#ff8a3a',CORPO,[s*.062,.745,.2],[PI/2,0,s*-.5]);G.poe(new T.CylinderGeometry(.019,.019,.036,12),'#2a2838',CORPO,[s*.063,.745,.203],[PI/2,0,s*-.5])}
 /* martelo pneumático */
 G.poe(new T.BoxGeometry(.075,.19,.085),'#ff8a3a',BR,[-.365,.5,.1]);G.pau([-.42,.585,.1],[-.31,.585,.1],.016,'#23212e',BR);G.pau([-.365,.41,.1],[-.365,.17,.1],.016,'#c8ccd6',BR,.022);G.poe(new T.ConeGeometry(.018,.05,8),'#eef2f8',BR,[-.365,.15,.1],[PI,0,0])
},{sob:'#211816',cab:[.02,.01,.008],iris:'#5a3a26',iris2:'#2a180e',boca:'riso',pele:'#d8966e',lash:'#1c1210',esp:.018,ang:.06});VARG[965][4]=[936];

/* 7. Estadea: veludo preto, estola vermelha, pérolas e as rosas da última noite */
poe(966,916,troca([[[129,82,97],[38,30,52],30],[[108,69,82],[30,24,42],20],[[67,61,74],[38,30,52],12],[[51,47,56],[176,26,48],12],[[216,216,220],[238,236,244],20],[[211,156,120],[234,194,168]]],(c,x,y,z)=>{if(y<.095&&y>.05&&c[0]>40)return[201,160,90];if(y>1.15&&c[0]>190&&c[1]>190)return undefined;if(y<1.15&&y>.76&&c[0]<66)return[176+(c[0]-51)*2,26,48]}),G=>{
 /* ondas no cabelo */
 for(const s of[-1,1])for(const[x,y,z,r]of[[.06,1.53,.085,.05],[.125,1.49,.07,.052],[.17,1.42,.04,.05],[.185,1.34,.01,.046],[.18,1.27,-.01,.04]])G.bola(s*x,y,z,[r,r*.85,r],'#eceaf4',CAB,11);G.bola(0,1.545,-.03,[.12,.07,.12],'#eceaf4',CAB,14);
 /* pérolas: duas voltas, e brincos */
 for(let k=0;k<2;k++)for(let i=0;i<13+k*4;i++){const a=-1.5+i*3/(12+k*4);G.bola(Math.sin(a)*(.105+k*.022),1.1-Math.cos(a)*(.035+k*.05),.02+Math.cos(a)*(.115+k*.014),.0135,'#fffaf0',CORPO,8)}for(const s of[-1,1]){G.bola(s*.198,1.2,.015,.02,'#fffaf0',CAB);G.bola(s*.198,1.165,.015,.026,'#fffaf0',CAB)}
 /* estola de veludo, com franja dourada */
 for(const s of[-1,1]){G.fio([[s*.06,1.12,-.1],[s*.17,1.1,-.03],[s*.17,1.03,.1],[s*.115,.86,.155],[s*.13,.62,.2],[s*.15,.4,.235]],.042,(x,y)=>hx(y<.44?'#e0b45a':'#b01a30'),CORPO,26);for(let j=-2;j<=2;j++)G.pau([s*.15+j*.016,.38,.24],[s*.152+j*.018,.31,.25],.005,'#e0b45a')}
 /* estrelinhas de palco na saia */
 for(let i=0;i<34;i++){const a=i*2.4,y=.13+(i*.137)%.52,r=.262-(y-.09)*.13;G.bola(Math.sin(a)*r,y,Math.cos(a)*r,.007+(i%3)*.003,i%4?'#d8c8ff':'#ffe2a0',CORPO,6)}
 /* ramo de rosas */
 for(let i=0;i<7;i++){const a=i*2.4,r=i?.05:0,x=-.355+Math.cos(a)*r,y=.66+Math.sin(a)*r*.7,z=.14+(i%3)*.012;G.pau([-.36+Math.cos(a)*.012,.44,.085],[x,y,z],.006,'#3f7a3a',BR);G.bola(x,y+.012,z,.034,'#c81e3c',BR,10);G.aro(x,y+.02,z+.014,.018,.008,'#ff5a70',BR,[-.5,.2,0]);G.bola(x+.02,y-.026,z-.004,[.026,.011,.014],'#3f7a3a',BR,6)}G.aro(-.36,.52,.095,.022,.011,'#fff6e2',BR,[PI/2,0,0])
},{ruga:1,sob:'#b8b4c4',cab:[.83,.81,.9],iris:'#5a6ab0',iris2:'#2a3060',boca:'doce',pestana:1,pele:'#dcae92',lash:'#4a4050'});

/* 8. Vulcana: cabelo apanhado que parece uma erupção, colares pesados e uma pena de escrever em brasa */
poe(967,929,troca([[[35,39,77],[74,16,30],20],[[27,30,60],[232,92,30],16],[[255,195,67],[255,150,40],24],[[250,191,67],[255,150,40],24],[[212,163,70],[255,110,30],20],[[216,216,220],[40,24,28],20],[[211,156,120],[234,190,156]]],(c,x,y,z)=>{if(y>1.15&&c[0]>190&&Math.abs(c[0]-c[2])<16)return[40,24,28]}),G=>{
 /* cabelo */
 for(const[x,y,z,r]of[[0,1.56,-.04,.15],[-.1,1.52,.03,.1],[.1,1.52,.03,.1],[0,1.68,-.06,.125],[-.075,1.64,.01,.085],[.08,1.65,0,.085],[.01,1.74,-.07,.085],[-.17,1.42,-.02,.075],[.17,1.42,-.02,.075],[0,1.53,.1,.07]])G.bola(x,y,z,[r,r*.88,r],(X,Y)=>{const k=Math.max(0,(Y-1.62)/.24);return[40+k*190,24+k*62,28+k*4]},CAB,16);
 for(const[a,b,c]of[[[-.12,1.5,.11],[-.05,1.6,.13],[.03,1.7,.06]],[[.13,1.5,.1],[.1,1.62,.1],[.0,1.75,.02]],[[0,1.56,.14],[.05,1.66,.08],[-.02,1.79,0]]])G.fio([a,b,c],.014,'#ff8a2a',CAB,12);
 /* hortênsia da ilha */
 for(let i=0;i<13;i++){const a=i*2.4,r=.014*Math.sqrt(i)*1.5;G.bola(.175+Math.cos(a)*r*.6,1.47+Math.sin(a)*r,.09+Math.cos(a)*r*-.5,.021,i%3?'#7fa0f0':'#b9c8ff',CAB,8)}G.bola(.2,1.4,.075,[.035,.016,.02],'#3f8a4a',CAB,8);
 /* argolas e colares */
 for(const s of[-1,1])G.aro(s*.212,1.165,.01,.045,.011,'#ffd23f',CAB,[0,.3,0]);for(let k=0;k<3;k++)for(let i=0;i<9+k*3;i++){const a=-1.25+i*2.5/(8+k*3);G.bola(Math.sin(a)*(.12+k*.02),1.07-Math.cos(a)*(.035+k*.055),.035+Math.cos(a)*(.12+k*.016),.019-k*.001,['#ffd23f','#2a1a1e','#ff5a2a'][(i+k)%3],CORPO,9)}
 /* lava a escorrer pela saia */
 saia(9,0,1,(x,y,z,a,i)=>{const y0=.5+(i%3)*.1,P=[];for(let k=0;k<=5;k++){const Y=y0+(.09-y0)*k/5,r=.178+(.9-Y)*.143,b=a+Math.sin(k*1.7+i)*.09;P.push([Math.sin(b)*r,Y,Math.cos(b)*r])}G.fio(P,.0105,(X,Y)=>[255,90+Y*220,30+Y*60],CORPO,18)});
 /* pena em brasa */
 G.pau([-.365,.5,.1],[-.41,.86,.15],.006,'#fff0d0',BR);G.poe(new T.SphereGeometry(1,14,10),(x,y)=>[255,Math.min(235,60+(y-.55)*420),30],BR,[-.398,.76,.138],[.13,.3,.13],[.04,.15,.009]);G.poe(new T.ConeGeometry(.01,.05,7),'#2a1a1e',BR,[-.362,.475,.097],[PI,0,0])
},{ruga:0,sob:'#2a181c',cab:[.022,.008,.011],iris:'#c8742a',iris2:'#5e2a0c',boca:'riso',pestana:1,ang:.16,esp:.012,pele:'#dba682',lash:'#1c1014'})}

/* ---- um toque de cada um no seu ginásio, encostado às paredes: não tapa caminhos nem muda os enigmas ---- */
{const M_=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.75,...o}),me=(g,m,x,y,z,p)=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;p.add(e);return e},cena_=(id,f)=>{const a=MAPAS[id];MAPAS[id]=()=>{const m=a(),g=new T.Group;m.c.add(g);f(g,m);return m}};
const LA=['#ffd23f','#35c4b5','#ff7a3a','#fff6e4','#7a5bd0','#ff4f7c'].map(c=>M_(c,{roughness:.95}));
/* Jacinta: uma roseta gigante de croché, novelos maiores do que pessoas e grinaldas de pompons */
cena_('gV',g=>{const R=new T.Group;R.position.set(0,2.75,-14.1);g.add(R);for(const[n,r,t,k]of[[8,.42,.3,5],[14,.95,.3,0],[20,1.5,.27,1]])for(let i=0;i<n;i++){const a=i/n*2*PI,e=me(new T.TorusGeometry(t*.72,t*.25,7,16),LA[(k+(i%2)*3)%6],Math.sin(a)*r,Math.cos(a)*r,0,R);e.scale.z=.6}me(new T.SphereGeometry(.24,16,12),LA[0],0,0,.05,R);
 for(const s of[-1,1]){const n=new T.Group;n.position.set(s*4.9,.95,-13);g.add(n);me(new T.SphereGeometry(.92,24,18),LA[s>0?5:1],0,0,0,n);for(let k=0;k<9;k++){const e=me(new T.TorusGeometry(.91,.05,6,30),LA[s>0?2:3],0,0,0,n);e.rotation.set(k*.4,k*.8,0)}for(const[a,c]of[[.45,2],[-.5,4]]){const q=me(new T.CylinderGeometry(.05,.05,3,8),LA[c],a*.9,.9,-.2,n);q.rotation.z=-a;me(new T.SphereGeometry(.15,12,9),LA[0],a*1.6,2.28,-.2,n)}
  for(let i=0;i<44;i++){const z=-13+i*.58;me(new T.SphereGeometry(.15,9,7),LA[(i*5)%6],s*6.72,3.5-.55*Math.abs(Math.sin(i*PI/8)),z,g)}}});
/* Leandro: barbearia. Dois postes às riscas que rodam, espelhos com lâmpadas e a cadeira */
cena_('gA',(g,m)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,64,64);for(const[i,k]of['#e8468c','#1c96c4'].entries()){x.fillStyle=k;for(const d of[-64,0,64]){x.beginPath();x.moveTo(0,i*32+d);x.lineTo(64,i*32+64+d);x.lineTo(64,i*32+78+d);x.lineTo(0,i*32+14+d);x.fill()}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,2);t.colorSpace=T.SRGBColorSpace;const ou=M_('#eeb458',{metalness:.5,roughness:.35}),P=M_('#fff',{map:t});
 for(const s of[-1,1]){me(new T.CylinderGeometry(.3,.3,1.9,20),P,s*2.35,1.75,-13.3,g);for(const y of[.72,2.78])me(new T.CylinderGeometry(.4,.4,.2,20),ou,s*2.35,y,-13.3,g);me(new T.CylinderGeometry(.14,.3,.7,14),ou,s*2.35,.32,-13.3,g);me(new T.SphereGeometry(.3,16,12),new T.MeshBasicMaterial({color:'#fff1a0'}),s*2.35,3.1,-13.3,g);
  const x0=s*4.5;me(new T.BoxGeometry(1.8,2.1,.1),ou,x0,2.1,-13.7,g);me(new T.BoxGeometry(1.55,1.85,.06),M_('#cfe8f2',{metalness:.7,roughness:.15}),x0,2.1,-13.63,g);for(let i=0;i<5;i++)for(const q of[-1,1])me(new T.SphereGeometry(.08,9,7),new T.MeshBasicMaterial({color:'#fff3b0'}),x0+q*.86,1.25+i*.42,-13.6,g);
  const k=M_('#e8468c');me(new T.BoxGeometry(.9,.2,.8),k,x0,.75,-12.7,g);me(new T.BoxGeometry(.9,1,.18),k,x0,1.3,-13.1,g);me(new T.CylinderGeometry(.12,.35,.65,14),ou,x0,.33,-12.7,g);for(const q of[-1,1])me(new T.BoxGeometry(.12,.12,.7),ou,x0+q*.5,1.05,-12.7,g)}
 m.sinc.push(dt=>{t.offset.y=(t.offset.y+dt*.16)%1})});
/* Marisol: o avião dela, pendurado por cima do fundo da sala, com a hélice a rodar */
cena_('gE',(g,m)=>{const a=new T.Group;a.position.set(0,2.2,-13.1);a.rotation.set(.1,0,-.06);a.scale.setScalar(.86);g.add(a);const V=M_('#d8452f'),C=M_('#fff6e2'),W=M_('#7a4a2a'),I=M_('#33363f',{metalness:.5,roughness:.4});
 const f=me(new T.CylinderGeometry(.42,.2,3.4,16),V,0,0,-.3,a);f.rotation.x=PI/2;me(new T.CylinderGeometry(.46,.46,.5,18),I,0,0,1.5,a).rotation.x=PI/2;for(const y of[-.32,.78])me(new T.BoxGeometry(5.6,.07,.95),C,0,y,.7,a);for(const s of[-1,1]){for(const x of[1.1,2.4])for(const z of[.35,1.05])me(new T.CylinderGeometry(.03,.03,1.1,6),W,s*x,.23,z,a);me(new T.BoxGeometry(.55,.075,.96),V,s*2.3,.785,.7,a);me(new T.BoxGeometry(.55,.075,.96),V,s*2.3,-.315,.7,a);const r=me(new T.TorusGeometry(.2,.08,8,18),I,s*.5,-.85,.9,a);r.rotation.y=PI/2;me(new T.CylinderGeometry(.03,.03,.6,6),W,s*.38,-.58,.9,a).rotation.z=-s*.4}
 me(new T.BoxGeometry(1.7,.05,.5),C,0,.1,-1.9,a);me(new T.BoxGeometry(.06,.7,.5),V,0,.42,-1.95,a);const h=new T.Group;h.position.set(0,0,1.82);a.add(h);me(new T.BoxGeometry(1.9,.16,.05),W,0,0,0,h);me(new T.SphereGeometry(.13,12,9),C,0,0,.02,h);for(const x of[-2,2])me(new T.CylinderGeometry(.015,.015,3,5),I,x,2.2,.7,a);let t=0;
 m.sinc.push(dt=>{t+=dt;h.rotation.z+=dt*5;a.rotation.z=-.06+Math.sin(t*.8)*.05;a.position.y=2.2+Math.sin(t*1.1)*.06})});
/* Noitibó: caras de gente comum esculpidas nas paredes. São inventadas */
const cara_=(n,w=256,h=320)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(n*977+13),L=['#c9bfae','#a99d8c','#6d6474','#3b3650','#201d33'];x.fillStyle=L[0];x.fillRect(0,0,w,h);const E=(a,b,p,q,k,r=0)=>{x.fillStyle=L[k];x.beginPath();x.ellipse(a,b,p,q,r,0,7);x.fill()},cx_=w/2+(R()-.5)*14,lg=70+R()*14,fem=n%2;
 E(cx_,150,lg+(fem?32:12),118+(fem?24:0),3);if(fem)x.fillRect(cx_-lg-30,150,lg*2+60,150);E(cx_,304,104,52,2);x.fillStyle=L[1];x.fillRect(cx_-28,220,56,60);E(cx_,164,lg,100,0);E(cx_+lg*.42,178,lg*.56,84,1,.12);E(cx_,82+(n%3)*4,lg*.98,38,3,.1);
 for(const s of[-1,1]){E(cx_+s*31,150,19,10,2);E(cx_+s*31,151,14,7,0);E(cx_+s*31,151,7,7.5,4);x.strokeStyle=L[4];x.lineWidth=7;x.beginPath();x.moveTo(cx_+s*14,132);x.quadraticCurveTo(cx_+s*32,120-R()*6,cx_+s*52,134);x.stroke();if(n%3==0){x.lineWidth=5;x.beginPath();x.arc(cx_+s*31,151,24,0,7);x.stroke()}}
 x.fillStyle=L[2];x.beginPath();x.moveTo(cx_+4,150);x.lineTo(cx_+18,196);x.lineTo(cx_-8,200);x.fill();x.strokeStyle=L[4];x.lineWidth=6;x.beginPath();x.moveTo(cx_-25,224);x.quadraticCurveTo(cx_,236+R()*6,cx_+27,221);x.stroke();if(n%4==2){E(cx_,214,30,8,3)}if(n%3==1)for(const s of[-1,1]){x.lineWidth=3;x.strokeStyle=L[2];x.beginPath();x.moveTo(cx_+s*20,200);x.lineTo(cx_+s*34,226);x.stroke()}
 /* marcas do martelo */for(let i=0;i<520;i++){x.fillStyle=L[R()*5|0];x.globalAlpha=.5;const a=R()*w,b=R()*h,q=1+R()*5;x.fillRect(a,b,q*(1+R()*2),q*.7)}x.globalAlpha=1;x.globalCompositeOperation='destination-out';for(let i=0;i<150;i++){const t=R()*4|0,u=R(),q=6+R()*17;x.beginPath();x.ellipse(t<2?u*w:t==2?0:w,t<2?(t?h:0):u*h,q,q*.8,0,0,7);x.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
cena_('gJ',g=>{const p=(n,x,y,z,ry,e)=>{const t=cara_(n),o=me(new T.PlaneGeometry(2*e,2.5*e),new T.MeshStandardMaterial({map:t,transparent:true,roughness:1,emissive:'#8f88b8',emissiveMap:t,emissiveIntensity:.5}),x,y,z,g);o.rotation.y=ry;o.castShadow=false};[[1,-2.65],[2,2.65],[11,-5.2],[12,5.2]].forEach(([n,x])=>p(n,x,1.5,-13.75,0,1.08));for(const s of[-1,1])[-10.6,-6.2,-1.8,3.4,8].forEach((z,i)=>p(3+i+(s>0?5:0),s*6.5,1.75,z,-s*PI/2,1.1));
 const lz=new T.PointLight('#a8e4ff',9,6,1.4);lz.position.set(.6,2.7,-9.9);g.add(lz);const K=M_('#9a92a8',{roughness:1});for(let i=0;i<26;i++){const s=i%2?1:-1;me(new T.DodecahedronGeometry(.08+(i%4)*.045),K,s*(5.9+(i%5)*.14),.06,-13+i*.95,g)}});
/* Estadea: um teatro vazio. Cortinas, luzes de ribalta e uma lâmpada que fica sempre acesa */
cena_('gC',(g,m)=>{const V=M_('#a01830',{roughness:.9,side:T.DoubleSide}),O=M_('#e0b45a',{metalness:.4,roughness:.4}),pano=(x,y,z,w,h,n)=>{const q=new T.PlaneGeometry(w,h,n*8,8),a=q.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin((a.getX(i)/w+.5)*n*2*PI)*.14);q.computeVertexNormals();return me(q,V,x,y,z,g)};
 for(const s of[-1,1]){pano(s*4.25,2.25,-13.5,4.9,4.5,9);}for(let i=-3;i<=3;i++){const e=me(new T.SphereGeometry(1.15,18,10,0,2*PI,PI/2,PI/2),V,i*2,4.75,-13.35,g);e.scale.set(.95,.62,.25);me(new T.SphereGeometry(.1,9,7),O,i*2+1,4.55,-13.1,g)}me(new T.BoxGeometry(14,.22,.3),O,0,4.85,-13.35,g);
 for(let i=-4;i<=4;i++)if(Math.abs(i)>1)me(new T.SphereGeometry(.12,10,8),new T.MeshBasicMaterial({color:'#ffe2a0'}),i*1.1,.16,-12.7,g);
 /* a luz que fica */const l=new T.Group;l.position.set(2.7,0,-12.4);g.add(l);me(new T.CylinderGeometry(.3,.36,.08,18),O,0,.04,0,l);me(new T.CylinderGeometry(.035,.035,1.9,8),O,0,1,0,l);const b=me(new T.SphereGeometry(.16,14,10),new T.MeshBasicMaterial({color:'#fff3c8'}),0,2.06,0,l),lu=new T.PointLight('#ffe2a8',7,7,1.5);lu.position.set(0,2.06,.2);l.add(lu);for(let k=0;k<3;k++){const e=me(new T.TorusGeometry(.22,.012,5,18),O,0,2.06,0,l);e.rotation.y=k*PI/3}
 /* cadeiras de plateia, encostadas às paredes */for(const s of[-1,1])for(let i=0;i<4;i++){const c=new T.Group;c.position.set(s*6.05,0,-9.6+i*1.1+(i>1?9.4:0));c.rotation.y=-s*PI/2;g.add(c);me(new T.BoxGeometry(.8,.16,.6),V,0,.5,0,c);me(new T.BoxGeometry(.8,.85,.14),V,0,.95,-.3,c);for(const q of[-1,1])me(new T.BoxGeometry(.1,.7,.62),O,q*.45,.4,0,c)}const fr=new T.PointLight('#ffdcc0',6,6,1.4);fr.position.set(-.8,2.6,-9.9);g.add(fr);let t=0;m.sinc.push(dt=>{t+=dt;lu.intensity=7+Math.sin(t*9)*.3+Math.sin(t*2.3)*.5;b.scale.setScalar(1+Math.sin(t*9)*.02)})});
/* Vulcana: hortênsias a crescer na lava, pilhas de livros e um livro aberto do tamanho de uma mesa */
cena_('gN',g=>{const F=['#6f8ff0','#9fb4ff','#b58ae8'].map(c=>M_(c)),V=M_('#3f8a4a'),C=['#8a1c30','#e07a2a','#2a5a7a','#fff0cf','#4a2a3a'].map(c=>M_(c)),P=M_('#fff6e0');
 for(const[x,z,e]of[[-4.7,-15.6,1.2],[4.7,-15.6,1.2],[-5.4,-11.4,.8],[5.4,-11.4,.8],[-5.4,-3,.8],[5.4,-3,.8],[-5.4,5,.8],[5.4,5,.8]]){for(let i=0;i<6;i++){const a=i*1.9,r=i?.55*e:0,X=x+Math.cos(a)*r,Y=(.75+(i?0:.3))*e,Z=z+Math.sin(a)*r*.7;me(new T.SphereGeometry(.34*e,9,7),F[(i+(x>0?1:0))%3],X,Y,Z,g);for(let k=0;k<7;k++)me(new T.SphereGeometry(.1*e,6,5),F[(i+k)%3],X+Math.cos(k*2.4)*.27*e,Y+.12*e+Math.sin(k*1.7)*.12*e,Z+Math.sin(k*2.4)*.27*e,g)}for(let k=0;k<5;k++){const l=me(new T.SphereGeometry(.34*e,9,6),V,x+Math.cos(k*1.26)*.6*e,.34*e,z+Math.sin(k*1.26)*.5*e,g);l.scale.y=.4}}
 for(const s of[-1,1])for(let i=0;i<7;i++){const b=me(new T.BoxGeometry(.95-(i%3)*.1,.17,.7),C[(i*2+(s>0?1:0))%5],s*2.9,.1+i*.18,-16,g);b.rotation.y=(i%2?1:-1)*.14}
 const l=new T.Group;l.position.set(0,2.5,-16.7);l.rotation.x=.25;g.add(l);for(const s of[-1,1]){const p=me(new T.BoxGeometry(1.5,1.9,.12),P,s*.76,0,0,l);p.rotation.y=-s*.22;for(let i=0;i<7;i++){const t=me(new T.BoxGeometry(1-.25*((i*3)%4)/3,.045,.02),C[4],s*.76,.62-i*.2,.09+.0,l);t.rotation.y=-s*.22}}me(new T.BoxGeometry(3.3,2.1,.08),C[0],0,0,-.28,l)});}
