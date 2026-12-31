/* Humanos originais por defeito. ?humanos=novos ativa os modelos alternativos. */
const Humanos=(()=>{
const enabled=new URLSearchParams(location.search).get('humanos')==='novos'
const pi=Math.PI,ink='#232036',navy='#253254',den='#405681',cream='#fff5de',gold='#ffb331',red='#cb3143'
const capped=new Set([901,907,908,910,911,914,919,922,925,926,927,936])
const cache=new Map()
function tint(hex,f){return '#'+hex.slice(1).match(/../g).map(k=>Math.round(parseInt(k,16)*(1-f)+255*f).toString(16).padStart(2,'0')).join('')}
function style(id){
 const b=id>=954?954:VARG[id]?.[0]||id, c=ROSTO[id]
 const girl=[902,903,906,908,909,912,913,916,921,922,925,927,929,930,937,954].includes(b)
 const skin=id>=940&&id!==954?c.pele:({903:'#ffbf9b',904:'#edaa78',906:'#99593c',912:'#c88758',954:'#c88758',917:'#ad6339',931:'#c88b67',932:'#c88b67',933:'#c88b67',934:'#c88b67'})[b]||tint(c.pele,.18)
 const hair=({903:'#271e36',904:'#302338',905:'#a19795',913:'#793925',920:'#db521c',922:'#271b31',924:'#928f9d',925:'#dfa749',927:'#d95415',930:'#a36739',936:'#312136'})[b]||c.sob
 return {b,girl,skin,hair,beard:[901,904,918,936].includes(b)}
}

function portrait(id,ex){
const {skin,hair,girl,b,beard}=style(id),c={...ROSTO[id],...ex}
let cv=document.createElement('canvas');cv.width=512;cv.height=256
let ctx=cv.getContext('2d');ctx.scale(.25,.25);ctx.translate(1024,0)
function oval(x,y,a,b,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*pi);ctx.fill()}
function draw(path,c,w){let p=new Path2D(path);ctx.lineCap='round';ctx.lineJoin='round';ctx.fillStyle=ctx.strokeStyle=c;ctx.lineWidth=w;if(w)ctx.stroke(p);else ctx.fill(p)}
let grad=ctx.createLinearGradient(0,0,0,1024);grad.addColorStop(0,skin);grad.addColorStop(.42,skin);grad.addColorStop(.75,tint(skin,.1));grad.addColorStop(1,skin);ctx.fillStyle=grad;ctx.fillRect(-1024,0,2048,1024)
if(beard)draw('M-1030 0 L-420 0 Q-350 805 -190 793 Q-80 755 0 771 Q80 755 190 793 Q350 805 420 0 L1030 0 V1100 H-1030Z',hair)
for(let s of [-1,1]){
ctx.save();ctx.scale(s,1);if(c.ruga){ctx.translate(0,96);ctx.scale(1,.84)}
let a=ctx.createRadialGradient(225,706,1,225,706,110);a.addColorStop(0,'#ef5d5380');a.addColorStop(1,'#ed5a4800');oval(225,706,110,110,a)
if(c.sardas||b===903)for(let [x,y] of [[191,698],[220,717],[251,687],[275,707]])oval(x,y,5,5,'#b35542')
if(c.fecha)draw('M65 614 Q160 556 253 611',ink,18)
else{
let eye='M65 612 Q100 477 204 515 Q255 530 251 609 Q221 691 122 664 Q80 651 65 612'
draw(eye,'#fff9ee');ctx.save();ctx.clip(new Path2D(eye))
ctx.save();ctx.translate(s*(c.olhar||0)*60,0);oval(146,585,68,95,'#251824');oval(146,587,60,84,c.iris);oval(146,618,55,48,tint(c.iris,.31));oval(146,580,40,68,'#231727')
draw('M40 535 Q180 559 270 533','#46233344',54)
oval(124,549,20,23,'#fff');oval(174,602,8,10,'#fff');oval(139,651,14,5,'#ffde81');ctx.restore();ctx.restore()
draw('M60 618 Q92 475 206 503 Q239 516 276 492 L252 553 Q260 582 250 609 Q240 517 156 524 Q92 530 60 618','#271927')
if(girl)draw('M234 540 L287 525 L248 566','#271927')
draw('M215 653 Q197 665 173 666','#72332f',5)
}
if(c.ruga){ctx.scale(1,1/.84);ctx.translate(0,-96)}
if(c.ruga)draw('M180 680 Q224 689 259 650','#924e4055',7)
ctx.translate(0,(s==1?-12:6)-(c.sobe||0)*1800);ctx.rotate(.09-(c.ang||0));draw(girl?'M61 456 Q177 358 276 438 Q179 403 77 474Z':'M60 426 Q196 345 285 434 Q207 404 79 465 Q60 466 60 426',hair)
ctx.restore()}
draw('M-21 715 Q0 732 22 718','#b05c46',7)

if(beard)oval(0,837,119,63,skin)
if(c.boca==='fala'){oval(0,831,66,42,'#652131');oval(0,853,38,14,'#e58176')}
else if(c.boca==='triste')draw('M-65 836 Q0 784 65 836','#78312c',11)
else if(c.boca==='serio')draw('M-65 819 Q0 803 65 819','#723132',10)
else if(ex.boca==='canto')oval(0,827,43,38,'#672432')
else if(c.boca==='riso'||b===904||b===901){
draw('M-86 817 Q8 840 96 797 Q29 906 -86 817','#6d302c');draw('M-73 822 Q8 841 85 805 Q26 866 -73 822','#fffaf0')}
else if(girl){draw('M-77 798 Q0 814 80 785 Q14 859 -77 798','#ad3945');draw('M-64 797 Q12 816 77 785','#792738',7)}
else draw('M-69 807 Q0 843 69 797','#79302b',10)
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;return tex
}
function build(id,original){
 const {b,skin,hair,girl}=style(id),hi=tint(hair,.085),coat=girl?'#242039':'#1c2742',trim=girl?'#923052':'#36486e'
 const hero=b===903||b===904,masked=b===917||(b>=931&&b<=934)
 const parts=[],v=(...a)=>new T.Vector3(...a)
 let joint=3,face
 function mesh(geo,col){
 const m=new T.Object3D()
 if(col===null)face=geo
 else parts.push({geo,col,m,joint})
 return m
 }
function ball(x,y,z,a,b,c,col,rot=0){let m=mesh(new T.SphereGeometry(1,12,8),col);m.position.set(x,y,z);m.scale.set(a,b,c);m.rotation.z=rot;return m}
function loft(col,rows,n=18){
let p=[],uv=[],ix=[],g=new T.BufferGeometry
for(let [i,[y,a,b,x=0,z=0]] of rows.entries()){
for(let j=0;j<=n;j++){
let t=(j/n-.5)*2*pi;p.push(x+a*Math.sin(t),y,z+b*Math.cos(t));uv.push(j/n,(y-1.11)/.5)
let k=i*(n+1)+j;if(i&&j)ix.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
}}
g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return mesh(g,col)
}
function line(col,w,...pts){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>v(...q))),9,w,6,false),col)}
function lock(col,w,d,...pts){
let path=new T.CatmullRomCurve3(pts.map(q=>v(...q))),a=[],ix=[]
for(let i=0;i<=12;i++){let t=i/12,p=path.getPoint(t),u=path.getTangent(t),b=v(0,0,1).cross(u).normalize(),c=u.clone().cross(b),f=(.04+Math.sin(Math.PI*(.18+t*.82)))**.68
for(let j=0;j<10;j++){let r=j*pi/5,q=p.clone().addScaledVector(b,w*Math.cos(r)*f).addScaledVector(c,d*Math.sin(r)*f);a.push(...q.toArray());let k=i*10+j,l=i*10+(j+1)%10;if(i)ix.push(k-10,l-10,l,k-10,l,k)}}
for(let j=1;j<9;j++){ix.push(120,120+j,121+j,0,j+1,j)}let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,col)}
function star(x,y,z,w,col){let sh=new T.Shape;for(let i=0;i<10;i++){let a=pi*i/5,r=i%2?w*.48:w;sh[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}sh.closePath();let m=mesh(new T.ExtrudeGeometry(sh,{depth:.003,bevelEnabled:false}),col);m.position.set(x,y,z)}
if(!masked){
loft(null,[[1.11,.01,.01,0,.06],[1.127,.075,.09,0,.053],[1.17,.142,.144,0,.034],[1.22,.19,.175,0,.018],[1.28,.215,.194],[1.38,.224,.205],[1.47,.207,.19],[1.55,.14,.14],[1.6,.01,.01]],48)
ball(0,1.081,0,.079,.119,.078,skin)
ball(0,1.262,.193,.015,.010,.009,skin)
ball(0,1.43,-.057,.248,capped.has(b)?.154:.232,.211,hair);ball(0,1.347,-.098,.213,.19,.139,hair)
for(let s of [-1,1]){
ball(.215*s,1.264,0,.041,.061,.033,skin);ball(.225*s,1.26,.025,.02,.031,.011,'#d27a61')
if((girl&&!capped.has(b))||(b===904&&s<0)){ball(.229*s,1.215,.024,.014,.014,.014,gold);if(girl)star(.23*s,1.181,.026,.026,gold)}
lock(hair,.044,.061,[.17*s,1.5,.04],[.212*s,1.412,.066],[.207*s,1.277,.068])
}
if(hero){
if(!girl){
for(let i=0;i<6;i++){
let x=-.185+.068*i
lock(i%2?hi:hair,.078,.09,[x,1.465,.09],[x+.035,1.56,.116],[x+.041,1.644+.053*Math.cos(i-2),.052],[x-.03,1.69+.06*Math.cos(i-2),-.044])}
lock(hair,.073,.043,[-.14,1.56,.115],[-.058,1.539,.19],[.075,1.509,.188],[.189,1.58,.145])
lock(hi,.043,.027,[-.125,1.567,.145],[-.095,1.489,.186],[-.158,1.411,.173])
}else{
ball(0,1.587,-.19,.151,.118,.145,red)
ball(0,1.37,-.289,.189,.326,.168,hair)
for(let s of [-1,1]){
lock('#a62847',.092,.06,[0,1.602,-.25],[.102*s,1.37,-.322],[.16*s,1.12,-.295],[.254*s,1.01,-.206])
lock(hair,.08,.063,[.02,1.61,.066],[.116*s,1.532,.158],[.203*s,1.414,.102],[.24*s,1.16,.104])}
lock(hi,.059,.046,[.092,1.585,.1],[.03,1.505,.201],[-.09,1.454,.197],[-.192,1.38,.13])
star(.165,1.475,.221,.039,gold)}
}else{
 // Acessórios de cabeça e penteados característicos de cada traje.
 const accent=({901:ink,908:'#318273',910:'#27744a',911:red,914:'#46373a',919:ink,926:'#168e97',936:'#48352e'})[b]
 if(accent){
 const base=b===908?cream:accent
 ball(0,1.553,-.01,.267,.131,.246,base)
 ball(0,1.501,b===901?-.18:.07,b===919||b===908?.333:.244,.023,b===919||b===908?.329:.229,base)
 loft(accent,[[1.5,.268,.252],[1.545,.267,.251]])
 if(b===919||b===908)ball(0,1.62,0,.224,.111,.217,base)
 if(![914,919,936].includes(b))star(0,1.541,.255,.033,gold)
 }else if(b===905||b===918){
 ball(0,1.481,-.01,.223,.165,.204,skin)
 for(const s of [-1,1])ball(s*.197,1.39,-.042,.059,.11,.11,hair)
 }else if([915,920,923,924,928,935].includes(b)){
 const count=b===920?7:5
 for(let j=0;j<count;j++){
 let t=j/(count-1)*2-1
 lock(j%2?hi:hair,.079,.075,[.147*t,1.48,.105],[.179*t,1.565,.131],[.2*t+.025,1.633,.062],[.225*t+(b===923?.081:-.035),1.69+(b===920?.12:.05)*(1-t*t),-.046])
 }
 if(b===920)loft('#197d78',[[1.456,.247,.218],[1.518,.249,.225]])
 }else{
 for(let s of [-1,1]){
 lock(s>0?hair:hi,.068,.056,[.012,1.61,.062],[s*.105,1.529,.161],[s*.201,1.429,.097],[s*.219,[916,902,925].includes(b)?1.204:1.291,.08])
 }
 }
 if([901,911,926,935].includes(b)){
  lock(hi,.036,.027,[-.09,1.512,.166],[-.059,1.491,.205],[.022,1.45,.205],[.09,1.479,.185])
 }
 if([906,902,916,929].includes(b))ball(0,1.598,-.162,.126,.133,.132,hair)
 if([908,909,921,927,954].includes(b)){
 const side=b===908?-.26:b===927?.235:0
 ball(side*.53,1.486,-.22,.13,.087,.103,gold)
 lock(hair,.111,.097,[side*.6,1.54,-.22],[side,1.384,-.25],[side,1.186,-.233],[side+.085,1.02,-.209])}
 if(b===912||b===930)for(let s of [-1,1]){
 ball(s*.244,1.421,-.061,.063,.071,.061,b===930?'#db6698':gold)
 lock(hair,.079,.073,[s*.243,1.438,-.07],[s*.302,1.353,-.082],[s*.314,1.17,-.078],[s*.27,b===912?1.09:.932,.032])}
 if(b===937)for(let s of [-1,1])ball(s*.182,1.34,-.037,.091,.204,.155,hair)
 if([907,922].includes(b)){
 let hood=b===907?navy:ink
 ball(0,1.407,-.129,.282,.312,.221,hood)
 for(let s of [-1,1])lock(hood,.072,.071,[0,1.658,.035],[s*.17,1.568,.128],[s*.238,1.339,.042],[s*.184,1.008,.013])
 ball(0,1.683,-.06,.076,.085,.081,b===922?red:'#8e829b')}
 if([910,914,918,919,936].includes(b))for(let s of [-1,1])lock(hair,.019,.016,[0,1.248,.193],[s*.039,1.246,.192],[s*.091,1.226,.183])
 if([905,919,930,935].includes(b)){
 const rim=b===930?red:b===919?ink:'#956041'
 for(let s of [-1,1]){
 let m=mesh(new T.TorusGeometry(.074,.007,6,24),rim);m.position.set(s*.094,1.322,.205);m.rotation.y=s*.28
 line(rim,.006,[s*.165,1.331,.184],[s*.223,1.348,.013])}
 line(rim,.006,[-.021,1.326,.224],[0,1.332,.229],[.021,1.326,.224])}
 if(b===925){
 loft(gold,[[1.523,.254,.227],[1.578,.251,.225]])
 for(let j=0;j<8;j++){
 const t=j*pi/4,x=.245*Math.sin(t),z=.22*Math.cos(t)
 loft(gold,[[1.559,.046,.039,x,z],[1.721,.003,.003,x*1.12,z*1.12]],8)
 ball(x*1.12,1.718,z*1.12,.017,.017,.017,cream)}
 star(0,1.587,.25,.041,red)}
 if(b===913){star(0,1.539,.224,.048,gold);for(let s of [-1,1])ball(s*.19,1.237,-.096,.074,.129,.072,red)}
 if(b===927){ball(0,1.595,.122,.161,.07,.111,cream);star(0,1.602,.235,.034,red)}
}


}
joint=-1
if(hero){
const pants=girl?'#39334e':den
ball(0,.626,0,.162,.083,.086,pants)
loft(coat,[[.604,0,0],[.61,.174,.123],[.66,.188,.132],[.756,girl?.14:.171,.12],[.914,.196,.137],[.99,.209,.118],[1.025,.151,.093],[1.04,.071,.068]])
loft(trim,[[.604,.168,.126],[.618,.183,.131],[.651,.19,.134]])
loft(girl?red:cream,[[.608,.056,.025,0,.122],[.76,.045,.02,0,.116],[.93,.061,.025,0,.126],[1.024,.078,.025,0,.085]])
ball(0,1.022,-.048,.196,.088,.156,trim)
for(let s of [-1,1]){
ball(.053*s,.939,.15,.024,.024,.024,trim);ball(.18*s,.947,0,.087,.078,.084,coat)
line(trim,.024,[s*.175,1.053,-.04],[s*.115,1.036,.109],[s*.053,.939,.15])
line(girl?gold:cream,.005,[s*.055,.944,.154],[s*.047,.794,.144],[s*.056,.615,.143])
line(trim,.009,[s*.101,.697,.114],[s*.151,.764,.074])
if(!girl)line('#a75a32',.026,[s*.149,.77,-.115],[s*.158,1.03,-.059],[s*.145,1.02,.087],[s*.139,.876,.111],[s*.174,.753,.02])
joint=0;let x=s*.112
loft(pants,[[.13,.061,.061,x],[.204,.077,.079,x],[.295,.073,.081,x],[.365,.082,.084,x,.012],[.391,.079,.087,x,.013],[.542,.093,.099,s*.089],[.651,.08,.096,s*.084]])
loft(girl?ink:navy,[[.131,.068,.07,x],[.179,.083,.086,x],[.196,.08,.084,x]])
loft(cream,[[.008,.001,.001,x,.045],[.005,.078,.131,x,.045],[.029,.085,.141,x,.045],[.054,.085,.139,x,.045]])
loft(girl?ink:coat,[[.051,.085,.137,x,.045],[.087,.083,.131,x,.043],[.121,.075,.096,x,.014],[.151,.074,.079,x]])
ball(x,.071,.13,.073,.036,.058,girl?trim:cream)
for(let j=0;j<3;j++)line(cream,.005,[x-.039,.108+j*.014,.117-j*.014],[x,.112+j*.014,.124-j*.014],[x+.039,.108+j*.014,.117-j*.014])
line(girl?gold:red,.009,[x+.081*s,.075,.081],[x+.078*s,.098,.02],[x+.072*s,.119,-.027])
joint=1;loft(coat,[[.588,.043,.043,.258*s,.04],[.626,.071,.07,.258*s,.034],[.69,.062,.07,.25*s,.015],[.77,.077,.079,.248*s],[.814,.071,.079,.238*s],[.948,.079,.085,.204*s],[.991,.065,.068,.184*s],[1.013,.018,.02,.17*s]])
ball(.255*s,.593,.044,.058,.044,.06,trim)
ball(.255*s,.537,.052,.044,.065,.044,skin)
ball(.227*s,.547,.079,.019,.04,.021,skin,-s*.43)
for(let j=0;j<4;j++)ball(.256*s,.503+Math.abs(j-1)*.006,.023+j*.019,.027,.039,.012,skin)
joint=-1
}
star(.094,.895,.133,.03,gold)
if(girl){line(gold,.005,[-.068,1.03,.102],[0,.932,.16],[.068,1.03,.102]);star(0,.925,.158,.031,gold)}
else{
loft('#935030',[[.606,.01,.01,0,-.17],[.62,.149,.081,0,-.175],[.697,.185,.108,0,-.175],[.927,.18,.11,0,-.175],[1.002,.145,.081,0,-.17],[1.022,.03,.021,0,-.165]])
ball(0,.894,-.266,.175,.1,.047,'#d88242')
ball(0,.72,-.265,.136,.069,.044,navy)
star(0,.894,-.32,.052,gold)
for(let s of [-1,1]){line('#67382a',.017,[.102*s,.965,-.273],[.102*s,.88,-.309],[.102*s,.812,-.29]);ball(.102*s,.835,-.307,.017,.017,.009,gold)}}
}else{
 if(b===954)loft('#252438',[[.305,.214,.157],[.322,.216,.16],[.502,.187,.134],[.67,.164,.118]])
 if(b===917){
  // Forro sob as franjas do careto, preso a cada perna.
  joint=0
  for(const s of [-1,1]){
   const x=s*.097
   loft('#862127',[[.105,.056,.06,x],[.269,.067,.067,x],[.542,.075,.076,x],[.68,.083,.086,x]])
  }
  joint=3
  for(const s of [-1,1]){
   line(gold,.009,[.183*s,1.457,.113],[.214*s,1.374,.118],[.201*s,1.269,.104])
   ball(.21*s,1.255,.115,.019,.027,.02,gold)
  }
  joint=-1
 }
 if(b>=931&&b<=934){
  for(const s of [-1,1]){
   joint=1
   ball(.284*s,.621,.009,.05,.024,.052,gold)
   joint=-1
   line(gold,.006,[0,.99,.176],[s*.085,1.01,.156],[s*.152,1.048,.101])
  }
 }
 if(b===901){
  // André: o centro do tornozelo é diferente do das crianças.
  joint=0
  for(const s of [-1,1]){
   const x=s*.119
   loft(cream,[[.085,.051,.05,x],[.157,.054,.056,x],[.178,.055,.056,x],[.18,.047,.048,x]],24)
   loft(red,[[.158,.055,.057,x],[.166,.056,.057,x]],24)
   loft(ink,[[0,0,0,x,.053],[.001,.069,.126,x,.053],[.012,.077,.135,x,.053]],28)
   loft(cream,[[.011,.077,.135,x,.053],[.019,.08,.137,x,.053],[.038,.079,.136,x,.053],[.043,.073,.131,x,.053]],28)
   loft('#dc293b',[[.04,.075,.132,x,.053],[.067,.075,.129,x,.052],[.086,.072,.118,x,.043],[.099,.068,.093,x,.022],[.119,.064,.071,x,-.002],[.128,.061,.063,x,-.004],[.125,.047,.048,x]],28)
   for(let j=0;j<3;j++){
    const y=.094+j*.011,z=.139-j*.027
    line(cream,.005,[x-.039,y-.01,z-.01],[x,y,z],[x+.039,y-.01,z-.01])
   }
   line(cream,.008,[x+.066*s,.056,.107],[x+.075*s,.069,.045],[x+.061*s,.093,-.012])
  }
  joint=-1
 }else if(b===911||b===912){
  joint=0
  for(const s of [-1,1]){
   const x=s*.089
   ball(x,.067,.041,.067,.057,.105,b===911?navy:red)
   ball(x,.03,.044,.069,.026,.107,cream)
   for(let j=0;j<2;j++)line(cream,.005,[x-.034,.099+j*.01,.109-j*.021],[x,.114+j*.007,.105-j*.021],[x+.034,.099+j*.01,.109-j*.021])
  }
  joint=-1
 }
 // Preservar os adereços narrativos, acrescentar pormenores de uniforme.
 const color=({901:red,902:'#984232',905:'#3c7b94',906:gold,907:gold,908:gold,909:cream,910:'#85bf63',911:cream,912:cream,913:gold,914:red,915:cream,916:'#e59a99',917:gold,918:'#629245',919:gold,920:'#42b3ad',921:'#ab5c28',922:'#b98ae0',923:gold,924:gold,925:gold,926:gold,927:cream,928:gold,929:gold,930:'#e78984',931:gold,932:gold,933:gold,934:gold,935:'#52b6b0',936:gold,937:'#ec92a7',954:cream})[b]
 if([907,928,929,922].includes(b)){
 loft(b===922?ink:navy,[[.986,.212,.149],[1.046,.202,.149],[1.114,.119,.115]])
 for(let s of [-1,1])line(color,.008,[0,.907,.161],[.148*s,1.008,.117],[.178*s,1.06,0])
 star(0,.91,.168,.044,color)
 }else if([915,919,924,954].includes(b)){
 for(let s of [-1,1])line('#535264',.012,[.125*s,1.024,.103],[.096*s,.928,.143],[.028*s,.813,.161])
 star(.098,.947,.153,.022,gold)
 }else if([931,932,933,934,917].includes(b)){
 loft(b===917?'#922131':'#6c293a',[[.974,.21,.156],[1.019,.219,.159],[1.094,.136,.128]])
 star(0,.995,.17,.052,color)
 }else if([902,910,921,909].includes(b)){
 for(let s of [-1,1])line(color,.011,[s*.113,1.038,.089],[s*.078,.944,.146],[s*.067,.891,.155])
 if(b!==909)star(0,.846,.175,.038,color)
 }else{
 for(let s of [-1,1])line(color,.007,[0,.949,.153],[.084*s,1.009,.12],[.098*s,1.06,.049])
 star(0,.944,.161,.032,color)
 }
}

// Agrupar as peças por modelo, mantendo os quatro pesos do shader do jogo.
const pos=[],normal=[],rgb=[],weights=[],indices=[]
if(!hero){
 const {P,C,I}=original.userData,N=original.attributes.normal.array,W=original.attributes.aW.array
 const used=new Map()
 function keep(i){
  if(used.has(i))return used.get(i)
  const k=pos.length/3;used.set(i,k)
  let x=P[i*3],y=P[i*3+1],z=P[i*3+2],s=Math.sign(x)
  if(![901,911,912].includes(b)&&y<.151&&Math.abs(x)<.197){
    const a=1-Math.max(0,(y-.09)/.061)
    x+=(x-s*.09)*.32*a;z+=(z+.041)*.31*a
  }
  if(Math.abs(x)>.22&&y<.62&&y>.423&&W[i*4+1]>100){
    x+=(x-s*.30)*.22;z*=1.23
  }
  pos.push(x,y,z)
  for(let j=0;j<3;j++){normal.push(N[i*3+j]);rgb.push(C[i*3+j])}
  for(let j=0;j<4;j++)weights.push(W[i*4+j])
  return k
 }
 for(let i=0;i<I.length;i+=3){
  let a=I[i],d=I[i+1],e=I[i+2]
  // Retirar só o calçado antigo da malha gerada, mantendo a fonte e os calções.
  if(b===901&&Math.min(P[a*3+1],P[d*3+1],P[e*3+1])<.121)continue
  if(!masked&&Math.max(P[a*3+1],P[d*3+1],P[e*3+1])>1.113&&!(b===921&&P[a*3]<-.227))continue
  indices.push(keep(a),keep(d),keep(e))
 }
}
for(const {geo,col,m,joint:j} of parts){
 m.updateMatrix();geo.applyMatrix4(m.matrix)
 const base=pos.length/3,p=geo.attributes.position.array,n=geo.attributes.normal.array,c=new T.Color(col)
 for(let i=0;i<p.length;i+=3){
  pos.push(p[i],p[i+1],p[i+2]);normal.push(Math.round(127*n[i]),Math.round(127*n[i+1]),Math.round(127*n[i+2]))
  weights.push(j===0?255:0,j===1?255:0,0,j===3?255:0)
  rgb.push(c.r,c.g,c.b)
 }
 if(geo.index)for(const k of geo.index.array)indices.push(base+k)
 else for(let i=0;i<p.length/3;i++)indices.push(base+i)
 geo.dispose()
}
const g=new T.BufferGeometry()
g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
g.setAttribute('normal',new T.Int8BufferAttribute(normal,3,true))
g.setAttribute('aW',new T.Uint8BufferAttribute(weights,4,true))
g.setIndex(indices);g.computeBoundingBox();g.boundingSphere=original.boundingSphere
g.userData={P:g.attributes.position.array,C:g.attributes.color.array,I:g.index.array,b:g.boundingBox,h:g.boundingBox.max.y}
if(face){
 const w=new Uint8Array(face.attributes.position.count*4)
 for(let i=3;i<w.length;i+=4)w[i]=255
 face.setAttribute('aW',new T.Uint8BufferAttribute(w,4,true))
 face.boundingSphere=g.boundingSphere
}
return {g,face}
}
function get(id,original){
 if(!enabled||!ROSTO[id])return
 if(!cache.has(id))cache.set(id,build(id,original))
 return cache.get(id)
}
return {get,portrait}
})()
