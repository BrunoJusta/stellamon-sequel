// resolve um chão de gelo: devolve sequência de direções
const L=process.argv[2].split('/');const T=(i,j)=>L[j]?.[i]??' ';const W=L[0].length,H=L.length;
function slide(i,j,dx,dz){let a=i,b=j;while(1){const c=T(a+dx,b+dz);if(c=='#')break;if(c==' '){a+=dx;b+=dz;break}a+=dx;b+=dz;if(c!='.')break}return[a,b]}
const S=[];for(let i=0;i<W;i++)if(T(i,H-1)=='s')S.push([i,H-1]);const V={},F=S.map(s=>[s,[]]);S.forEach(s=>V[s]=1);let ok=null;while(F.length){const[[i,j],p]=F.shift();if(j==0){ok=p;break}for(const[n,dx,dz]of[['L',-1,0],['R',1,0],['U',0,-1],['D',0,1]]){let q;if(T(i,j)=='s'){const c=T(i+dx,j+dz);if(c=='#'||c==' ')continue;q=c=='s'?[i+dx,j+dz]:slide(i+dx,j+dz,dx,dz);}else q=slide(i,j,dx,dz);if(T(...q)==' ')continue;if(V[q])continue;V[q]=1;F.push([q,[...p,n]])}}
console.log(ok?ok.length+' '+ok.join(''):'SEM SOLUÇÃO',Object.keys(V).length);
