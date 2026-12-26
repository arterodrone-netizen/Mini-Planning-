// Caméra jamais cachée : vrai lancer de rayon contre les triangles du décor solide, rangés par cases de 16 m
const JEU=String.raw` camMur=dt=>{if(DK.cam){cam.position.set(...DK.cam.slice(0,3));cam.lookAt(...DK.cam.slice(3));U.sSj.value.w=0;return}if(!started||VUE.on){U.sSj.value.w=0;return}CMB.voir(dt)},
 CMB=(()=>{
 // R : maillages du décor connus ; chacun range ses triangles utiles (hauts, larges) dans ses cases, un peu à chaque image
 const R=new Map,CS=16,kc=(x,z)=>floor(x/CS)*4096+floor(z/CS),NR=3e4;let L=[],nC=-1,tc=0,job=null,near9=[];
 const OKM={'w-place':1,'w-obj':1,'w-ville':1,'w-road':1},liste=()=>{const C=scene.children;nC=C.length;L=[];if(!hs){hs=new Set;for(const e of VHO){hs.add(e.h);hs.add(e.l);if(!e.M.length)continue;const E=new Float32Array(e.M.length*16);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;e.M.forEach((q,i)=>{q.toArray(E,i*16);x0=min(x0,E[i*16+12]);x1=max(x1,E[i*16+12]);z0=min(z0,E[i*16+14]);z1=max(z1,E[i*16+14])});const q={parent:1,geometry:e.l.geometry,E,nn:e.M.length};HV.push([q,(x0+x1)/2,(z0+z1)/2,hypot(x1-x0,z1-z0)/2+12])}}L.push(...HV);
  for(const m of C){if(!m.isMesh||m.matrixAutoUpdate||m.frustumCulled===false)continue;let w9=VUS.get(m);if(w9===undefined)VUS.set(m,w9=fiche(m));if(w9)L.push(w9)}},HV=[],VUS=new WeakMap;let hs=null;const fiche=m=>{if(hs.has(m))return 0;const k=m.material.customProgramCacheKey?.();if(!OKM[k])return 0;const g=m.geometry;let s;if(m.isInstancedMesh){if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,w=max(b.max.x-b.min.x,b.max.z-b.min.z);if(w<.9||b.max.y-b.min.y<.9||w>60||g.attributes.position.count*m.count>9e5)return 0;s=m.boundingSphere}else{if(!g.boundingSphere)g.computeBoundingSphere();s=g.boundingSphere}return s&&s.radius<4e3?[m,s.center.x,s.center.z,s.radius]:0};
 // un triangle compte s'il dépasse 60 cm et s'élève à plus de 90 cm du sol
 const range=function*(m,r){const tmp=new Map,g=m.geometry,p=g.attributes.position.array,ix=g.index?.array,n=ix?ix.length:p.length/3,put=(c,o,v)=>{const x0=floor(min(v[0],v[3],v[6])/CS),x1=floor(max(v[0],v[3],v[6])/CS),z0=floor(min(v[2],v[5],v[8])/CS),z1=floor(max(v[2],v[5],v[8])/CS);if((x1-x0+1)*(z1-z0+1)>400)return;for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){const k=i*4096+j;let e=c.get(k);if(!e)c.set(k,e=[]);let q=e[e.length-1];if(!q||q.o!==o)e.push(q={o,a:[]});q.a.push(...v)}},v=new Array(9),E=m.E||(m.isInstancedMesh?m.instanceMatrix.array:null),nn=E?m.nn||m.instanceMatrix.count:1;
  for(let i=0,w=0;i<nn;i++){for(let t=0;t<n;t+=3){if(!(++w&255))yield;for(let q=0;q<3;q++){const a=(ix?ix[t+q]:t+q)*3,X=p[a],Y=p[a+1],Z=p[a+2];if(E){const o=i*16;v[q*3]=E[o]*X+E[o+4]*Y+E[o+8]*Z+E[o+12];v[q*3+1]=E[o+1]*X+E[o+5]*Y+E[o+9]*Z+E[o+13];v[q*3+2]=E[o+2]*X+E[o+6]*Y+E[o+10]*Z+E[o+14]}else{v[q*3]=X;v[q*3+1]=Y;v[q*3+2]=Z}}
    if(max(max(v[0],v[3],v[6])-min(v[0],v[3],v[6]),max(v[1],v[4],v[7])-min(v[1],v[4],v[7]),max(v[2],v[5],v[8])-min(v[2],v[5],v[8]))<.3)continue;const y=max(v[1],v[4],v[7]);if(y<H((v[0]+v[3]+v[6])/3,(v[2]+v[5]+v[8])/3)+.9)continue;put(tmp,E&&!m.E?i:-1,v)}}
  for(const e of tmp.values()){for(const q of e)q.a=new Float32Array(q.a);if((++nC9&31)===0)yield}r.c=tmp};let nC9=0;
 // prépare le décor proche ; ms : temps accordé
 const prepare=(x,z,ms)=>{const t0=performance.now();if(++tc%80===1||!L.length||abs(scene.children.length-nC)>60){liste();for(const [m,r] of R)if(hypot(r.x-x,r.z-z)>r.R+700||!m.parent)R.delete(m)}
  if(tc%10===1||ms>5)near9=L.filter(e=>hypot(e[1]-x,e[2]-z)<e[3]+45).sort((a,b)=>hypot(a[1]-x,a[2]-z)-a[3]-hypot(b[1]-x,b[2]-z)+b[3]);
  do{if(!job){const e=near9.find(e=>!R.has(e[0]));if(!e)return;const r={x:e[1],z:e[2],R:e[3],c:null};R.set(e[0],r);job=range(e[0],r)}if(job.next().done)job=null}while(performance.now()-t0<ms)};
 // toutes les distances où le segment o→o+d rencontre un triangle
 const HT=[[],[],[],[],[]],lance=(I,ox,oy,oz,dx,dy,dz,out)=>{out.length=0;for(const it of I){const a=it.a;for(let i=0;i<a.length;i+=9){const ax=a[i],ay=a[i+1],az=a[i+2],ux=a[i+3]-ax,uy=a[i+4]-ay,uz=a[i+5]-az,vx=a[i+6]-ax,vy=a[i+7]-ay,vz=a[i+8]-az,px=dy*vz-dz*vy,py=dz*vx-dx*vz,pz=dx*vy-dy*vx,det=ux*px+uy*py+uz*pz;if(det>-1e-9&&det<1e-9)continue;const f=1/det,sx=ox-ax,sy=oy-ay,sz=oz-az,u=(sx*px+sy*py+sz*pz)*f;if(u<0||u>1)continue;const qx=sy*uz-sz*uy,qy=sz*ux-sx*uz,qz=sx*uy-sy*ux,w=(dx*qx+dy*qy+dz*qz)*f;if(w<0||u+w>1)continue;const t=(vx*qx+vy*qy+vz*qz)*f;if(t>0&&t<1)out.push(t)}}return out},IT=[];
 // première part libre du segment, sans compter ce qui fait moins de 60 cm de large ou de haut
 const libre=(ox,oy,oz,x,y,z,e,mail)=>{let t=camT0(ox,oy,oz,x,y,z);const dx=x-ox,dy=y-oy,dz=z-oz,l=hypot(dx,dy,dz),lh=hypot(dx,dz)||.01;
  {let p=0,l0=lidY(ox,oz);p=l0>-90?(oy<l0-1?-1:1):0;for(let i=1;i<=8;i++){const s=i/8;if(s>t)break;const X=ox+dx*s,Z=oz+dz*s,q=lidY(X,Z);if(q<-90)continue;const Y=oy+dy*s,c=Y<q-2?-1:Y>q+.6?1:p;if(p&&c!==p){t=min(t,(i-1)/8);break}p=c}}
  if(!mail||l<.5)return t;IT.length=0;const n=ceil9(lh/6)+1,vu=new Set;for(let i=0;i<=n;i++)for(const [a,b] of[[-e,-e],[e,e],[-e,e],[e,-e]])vu.add(kc(ox+dx*i/n+a,oz+dz*i/n+b));for(const E of near9){const r=R.get(E[0]);if(!r||!r.c||!E[0].parent)continue;for(const k of vu){const c=r.c.get(k);if(c)for(const it of c)if(it.o<0||E[0].instanceMatrix.array[it.o*16+5]!==0)IT.push(it)}}
  if(!IT.length||!lance(IT,ox,oy,oz,dx,dy,dz,HT[0]).length)return t;const rx=-dz/lh*e,rz=dx/lh*e,ux=-dx*dy/l/lh*e,uy=lh/l*e,uz=-dz*dy/l/lh*e;[[rx,0,rz],[-rx,0,-rz],[ux,uy,uz],[-ux,-uy,-uz]].forEach(([a,b,c],i)=>lance(IT,ox+a,oy+b,oz+c,dx,dy,dz,HT[i+1]));
  const pr=(L,s)=>{for(const q of L)if(abs(q-s)*l<2.2)return true;return false};for(const s of HT[0].sort((a,b)=>a-b)){if(s>=t)break;if(s*l>.5&&pr(HT[1],s)&&pr(HT[2],s)&&(pr(HT[3],s)||pr(HT[4],s)))return s}return t};
 let jx=1e9,jz=0;const ceil9=Math.ceil,QA=new T.Quaternion,X={mp:0,ms:0,mx:0,tot:0,n:0,R,libre,prepare,
  voir(dt){const t0=performance.now(),p=cam.position,bu=RIDE&&RIDE.bu,ox=bu?bu.x:P.x,oz=bu?bu.z:P.z,oy=(bu?bu.y+1.2:P.y)+1.3,ped=PED.on&&!bu,m=ped?1.1:2.6,e=ped?.22:.34,ot=oy-(ped?0:.4),mail=!(ped&&(hmIn(P.x,P.z,10)||salA(P.x,P.z,P.y)))&&!(RIDE&&RIDE.asc);
   if(mail){prepare(ox,oz,hypot(ox-jx,oz-jz)>60?60:.35);X.mp=max(X.mp,hypot(ox-jx,oz-jz)>60?0:performance.now()-t0);jx=ox;jz=oz}U.sSj.value.set(ox,oy-.2,oz,F.sky?0:.86);
   // entrée et sortie de tunnel : la caméra reste dans l'axe de la route au lieu de sauter sur la montagne
   let pt=0;if(!ped&&!F.sky&&p.y>P.y+4.6&&cos(atan2(ox-p.x,oz-p.z)-P.a)>.8){for(let i=-2;i<=4&&!pt;i++)if(lidY(lerp(ox,p.x,i/4),lerp(oz,p.z,i/4))>P.y-1)pt=1;if(pt&&P.y<H(ox,oz)+2.5)p.y=P.y+4.6;else pt=0}
   let l=hypot(p.x-ox,p.y-oy,p.z-oz)||1,hb=DK.hb||0;const e0=Math.asin(clamp((p.y-oy)/l,-1,1)),ya=atan2(p.x-ox,p.z-oz),pos=(h,L)=>{const a=lerp(e0,max(e0,1.02),h);return[ox+sin(ya)*cos(a)*L,oy+sin(a)*L,oz+cos(ya)*cos(a)*L]};
   let A=hb>.002?pos(hb,l):[p.x,p.y,p.z],t=libre(ox,ot,oz,...A,e,mail);
   // en roulant, un linteau ou une arche qui ne fait que passer (moins d'un huitième de seconde) ne compte pas
   DK.ct=t<(DK.c??1)-.02?(DK.ct||0)+dt:0;if(!ped&&!snap&&abs(P.v)>6&&DK.ct<.13)t=max(t,DK.c??1);
   // trop serré derrière : la caméra monte et regarde d'en haut
   DK.hw=max(0,(DK.hw||0)-dt);if(!ped){const court=t*l<4.4&&l>5;if(!DK.hv&&court&&DK.hw<=0){const h=min(l,8),q=libre(ox,ot,oz,...pos(1,h),e,mail);if(q*h>t*l+1.2){DK.hv=1;DK.hw=1}}else if(DK.hv&&DK.hw<=0){if(libre(ox,ot,oz,p.x,p.y,p.z,e,mail)*l>6||l<5)DK.hv=0;DK.hw=.4}}else DK.hv=0;
   hb=DK.hb=snap?0:lerp(hb,DK.hv?1:0,1-exp(-dt*4.5));
   if(t<1)t=min(1,max(t-.35/l,m/l));let c=DK.c??1;if(snap)c=t;else if(t<c){c=lerp(c,t,1-exp(-dt*20));DK.co=.3}else if((DK.co=(DK.co||0)-dt)<=0)c=lerp(c,t,1-exp(-dt*2.4));DK.c=c;X.d=[t,l,A[1]-P.y,pt,hb];
   if(c<.995||hb>.002){p.x=ox+(A[0]-ox)*c;p.y=oy+(A[1]-oy)*c+(m>2?max(0,3.6-l*c)*.5*(1-hb):0);p.z=oz+(A[2]-oz)*c;if(hb>.002){QA.copy(cam.quaternion);cam.lookAt(ox,oy-.1,oz);cam.quaternion.slerp(QA,1-min(1,hb*1.6))}}
   // une bosse du terrain entre les deux : la caméra se hausse doucement
   {const lv=lidY(ox,oz),su=lv>-90&&P.y<lv-2;let k=0;if(!su&&!pt&&mail)for(let i=2;i<=8;i++){const s=i/8,X9=lerp(ox,p.x,s),Z9=lerp(oz,p.z,s);if(lidY(X9,Z9)>-90)continue;k=max(k,(H(X9,Z9)+(ped?.35:.55)-lerp(oy,p.y,s))/s)}k=min(k,7);const b=DK.te||0;DK.te=snap?k:lerp(b,k,1-exp(-dt*(k>b?11:2.2)));if(DK.te>.01){p.y+=DK.te;if(DK.te>.3){QA.copy(cam.quaternion);cam.lookAt(ox,oy,oz);cam.quaternion.slerp(QA,1-min(.8,DK.te*.3))}}}
   if(ped&&PED.g)PED.g.visible=PED.g.visible&&l*c>.95;const q=performance.now()-t0;X.ms=q;X.mx=max(X.mx,q);X.tot+=q;X.n++}};return X})();
`;
module.exports=({r,entre})=>{
entre(" camMur=dt=>{if(DK.cam)","// rappel des touches",JEU);
r("if(self.TEST)self.TEST({","if(self.TEST)self.TEST({CMB,");
};
