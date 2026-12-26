// Nature : prairie dense calculée par la carte graphique, arbres variés et plus nombreux, lointains plus riches, fondus par distance
// ---------- code ajouté au jeu ----------
const JEU=String.raw`/* ---------- NAT : prairie, sous-bois, bosquets, rivages d'eau douce ---------- */
const NAT=(()=>{
 const ceil9=Math.ceil,hx9=c=>{CO.set(c);return[CO.r,CO.g,CO.b]};
 // par milieu : [herbe, hauteur, teintes d'herbe, fleurs (part, 3 couleurs), trèfle, fougère, bruyère, lavande, roseau, feuilles qui tombent]
 const FL={
  0:[1,.50,'#b5c95f','#93b34c',.55,'#e8604a','#ffffff','#ffd24a',.4,0,0,0,0,0],2:[.5,.62,'#c9c081','#b0b06a',.12,'#f0d25a','#e7b7cf','#ffffff',0,0,0,0,0,0],3:[.16,.35,'#b7a35c','#c9b266',.08,'#f2c94c','#e08bb0','#ffffff',0,0,.12,.06,0,0],4:[.14,.28,'#a5a877','#93996a',.06,'#ffffff','#8fa6e0','#f4d35e',0,0,0,0,0,0],
  7:[.62,.36,'#6fa86f','#8abb74',.10,'#ffffff','#a88fd8','#ffe08a',.35,.55,0,0,0,.05],8:[.42,.34,'#a9b86a','#b9c07c',.10,'#ffffff','#f0c94a','#c9a5e6',0,0,0,.95,0,0],9:[.85,.42,'#b9cf7d','#a5c26c',.6,'#f7b6cf','#ffffff','#ffd9e6',.45,0,0,0,0,0],11:[.62,.40,'#cf9a4c','#b99a4a',.06,'#e2a13c','#ffffff','#c9603a',0,.42,0,0,0,1],
  12:[.85,.46,'#9aa35c','#b0a25f',.22,'#ffffff','#f5d24a','#d98fc0',0,.12,.95,0,0,0],13:[1,.42,'#8fb85c','#a9ca66',.95,'#5f7fe0','#ffd24a','#ffffff',.4,0,0,0,0,0],14:[.5,.40,'#a89a56','#8f9a52',.18,'#ffffff','#f0c94a','#e08bb0',0,0,.25,.16,0,0],15:[.72,.44,'#aab36a','#c6c484',.34,'#e8604a','#f4d35e','#ffffff',.1,0,.06,.28,0,0],
  18:[.95,.42,'#8fb060','#a5bf6c',.55,'#ffffff','#f4d35e','#a88fd8',.35,.16,0,0,0,0],19:[.10,.28,'#a9a57c','#b5b08a',.05,'#ffffff','#e7b7cf','#f4d35e',0,0,0,0,0,0],20:[.40,.62,'#d9b85c','#e6ca78',.05,'#e8604a','#5f7fe0','#e8604a',0,0,0,0,0,0],21:[.40,.55,'#a9b548','#c9c84a',.10,'#ecd84a','#f5e46a','#ecd84a',0,0,0,0,0,0],
  23:[.95,.32,'#a8c566','#bcd07a',.32,'#ffffff','#ffd24a','#ffffff',.75,0,0,0,0,0],24:[1,.58,'#9dba55','#86a848',.5,'#ffffff','#e7a3cc','#ffd24a',.25,.12,0,0,0,0],26:[.5,.38,'#a5a860','#8f9a52',.05,'#ffffff','#f4d35e','#d98fc0',0,.75,.35,0,0,0],27:[.35,.24,'#a9b56a','#b9c07c',.12,'#ffffff','#ffd24a','#ffffff',.2,0,0,0,0,0],
  28:[.48,.32,'#5f9a5f','#7cae66',.05,'#ffffff','#a88fd8','#ffffff',.12,.75,0,0,0,.03],32:[.92,.56,'#a9b26a','#c4bd80',.36,'#ffffff','#f5d24a','#e7a3cc',.05,0,.4,0,0,0],33:[.45,.30,'#8d9a5c','#a5a56a',.4,'#ffffff','#f5d24a','#a88fd8',0,0,0,0,0,0],34:[.92,.55,'#a3a55c','#8f9a52',.12,'#ffffff','#d98fc0','#ffffff',0,.1,.45,0,.35,0],
  40:[.9,.62,'#8fae5a','#a3b76a',.12,'#f0d25a','#ffffff','#a88fd8',0,0,0,0,1,0],41:[0,.2,'#8fae5a','#8fae5a',0,'#ffffff','#ffffff','#ffffff',0,0,0,0,0,0]},
  TB=48,DN=[.17,.40,.68,1],DX=[62,105,165,216],SZ=[.55,.75,1,1.1],TS=8,NC=[416,40,52,26,72,72,84,1,9,14];
 // cases autour de la caméra, de la plus proche à la plus lointaine
 const QL=[],DISQ=[];let qx=1e9,qz=0,qd=-1,qi=0;for(let j=-29;j<=29;j++)for(let i=-29;i<=29;i++)DISQ.push([i*i+j*j,i,j]);DISQ.sort((a,b)=>a[0]-b[0]);
 // étangs et lacs : [x, z, demi-largeur, demi-longueur, nénuphars]
 const EAU=[[-170,-29,250,108,1],[3466,1275,282,152,1],[256,2008,108,264,1],[2741,2917,1182,702,0],[-637,2823,74,144,1],[4429,3640,100,82,1],[327,4780,152,92,1]];
 const tB=new Uint8Array(256*256*4),tH=new Float32Array(128*128),tK=new Int32Array(4096).fill(-1),tM=new Uint16Array(4096),tY=new Float32Array(4096),bits=new Uint16Array(TB);
 let xB,xH,hx0=1e9,hz0=1e9,ME=[],qv=2,jg=null,jm=1e9,lx=1e9,lz=0,NOH=null,LX9=[],lt=0;const PN=Array.from({length:6},()=>new T.Plane),FR=new T.Frustum,MX=new T.Matrix4;
 const bil=(A,x,z)=>{const u=clamp((x-O)/D,0,N-1.001),v=clamp((z-O)/D,0,N-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*N+i;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+N]*(1-a)+A[k+N+1]*a)*b};
 // sol des maisons de village, en cases de 2 m
 const noh=()=>{NOH=new Set;for(const o of self.BXS9||[]){const c=cos(o.ry),s=sin(o.ry),w=o.w+1.1,d=o.d+1.1,q=hypot(w,d);for(let x=floor((o.x-q)/2);x<=(o.x+q)/2;x++)for(let z=floor((o.z-q)/2);z<=(o.z+q)/2;z++){const a=x*2+1-o.x,b=z*2+1-o.z;if(abs(a*c-b*s)<w&&abs(a*s+b*c)<d)NOH.add(pvk(x*2+1,z*2+1))}}};
 // ce qui pousse sur une case de 2 m : [milieu, densité, hauteur]
 const R9=[0,0,0],cas=(x,z)=>{R9[1]=0;if(x<O+8||z<O+8||x>XM-8||z>XM-8)return R9;const i=floor((x-O)/D),j=floor((z-O)/D),k=j*N+i,lid=LID.has(k)&&LID.has(k+1)&&LID.has(k+N)&&LID.has(k+N+1);let b=near(B,x,z),h=lid?LID.get(k):H(x,z);if(h<1.5){if(h<-2.2)return R9;for(const e of EAU)if(abs(x-e[0])<e[2]+30&&abs(z-e[1])<e[3]+30){if(h>.12)b=40;else if(h<-.3&&e[4])b=41;else return R9;if(near(RD,x,z)<9||near(HD,x,z)<16||ldN(x,z)<5||obbHit(x,z,3,3,0)||pave(x,z)||PL.some(p=>hypot(p.x-x,p.z-z)<16))return R9;R9[0]=b;R9[1]=1;R9[2]=1;return R9}}
  if(!FL[b]||h<1.2)return R9;let rd=20;if(!lid){rd=bil(RD,x,z);if(rd<6.7||bil(HD,x,z)<14.5)return R9;const l=ldN(x,z);if(l<4.6||l<9&&lidY(x,z)>-90)return R9}else if(ldN(x,z)<21&&lidY(x,z)<-90)return R9;
  if(inG(x,z,8)||pave(x,z)||abs(x-AIR[0])<AIR[2]+5&&abs(z-AIR[1])<AIR[3]+3||NOH.has(pvk(x,z))||obbHit(x,z,2.5,2.5,0)||prS(x,z,2).some(s=>hypot(s.x-x,s.z-z)<s.r*.8)||hitAt(x,z,.15))return R9;
  const pr=prH(x,z,9).some(p=>hypot(p[0]-x,p[1]-z)<(p[2]||9.5)+7),am=prA(x,z,1).some(p=>hypot(p[0]-x,p[1]-z)<p[2]);R9[0]=b;R9[1]=min(1,(rd-6.4)/1.2)*(am?.75:1);R9[2]=min(1,(rd-5.5)/5.5)*(pr||am?.4:1);R9[2]=max(R9[2],pr||am?.3:.45);return R9};
 const tuile=(tx,tz)=>{let m=0,y=-99;for(let b=0;b<4;b++)for(let a=0;a<4;a++){const x=(tx*4+a)*2+1,z=(tz*4+b)*2+1,c=cas(x,z),k=((((tz*4+b)&255)<<8)+((tx*4+a)&255))*4;tB[k]=c[0];tB[k+1]=max(0,c[1])*255;tB[k+2]=c[2]*255;if(c[1]>0){m|=bits[c[0]];y=max(y,H(x,z))}}{const L=LID.size?lidY(tx*8+4,tz*8+4):-99;if(L>-90)y=max(y,L)}const i=(tz&63)*64+(tx&63);tK[i]=(tz+2048)*4096+tx+2048;tM[i]=m;tY[i]=y};
 const haut=(x,z)=>{const ci=floor((x-O)/D),cj=floor((z-O)/D);if(abs(ci-hx0)<5&&abs(cj-hz0)<5)return;hx0=ci;hz0=cj;for(let j=cj-64;j<cj+64;j++)for(let i=ci-64;i<ci+64;i++){const k=clamp(j,0,N-1)*N+clamp(i,0,N-1);tH[(j&127)*128+(i&127)]=G[k]}if(LID.size)for(let j=cj-64;j<cj+64;j++)for(let i=ci-64;i<ci+64;i++){const k=j*N+i;if(RD[k]<40||ldN(O+i*D,O+j*D)<21){const l=LID.get(k);if(l!==undefined)tH[(j&127)*128+(i&127)]=l}}xH.needsUpdate=true};
 // modèles des petites plantes, répartis dans une tuile de 8 m ; le rang permet d'éclaircir sans saute
 const plante=(s,n)=>{const F=[],p=[],A=[],C=[],w=(i,x,y,z,c)=>{F.push([i,x,y,z,c])};const rn=rng(77+s*131);
  for(let i=0;i<n;i++){const T3=(...v)=>{for(const q of v)w(i,...q)},lame=(a,q,l,h,e,c0,c1)=>{const x=cos(a)*q,z=sin(a)*q,dx=-sin(a+e)*l,dz=cos(a+e)*l;T3([x-dx,0,z-dz,c0],[x+dx,0,z+dz,c0],[x+cos(a)*h*.34,h,z+sin(a)*h*.34,c1])};const r0=rn()*6.28;
   if(s===0)for(let k=0;k<6;k++)lame(r0+k*1.047+rn()*.7,.10+rn()*.34,.034+rn()*.022,.62+rn()*.62,rn()-.5,.02,.96);
   if(s===1)for(let k=0;k<3;k++){const a=r0+k*2.1,q=.15+rn()*.4,x=cos(a)*q,z=sin(a)*q,h=.42+rn()*.32,R=.085+rn()*.04,tx=(rn()-.5)*.5,tz=(rn()-.5)*.5;T3([x-.012,0,z,4],[x+.012,0,z,4],[x,h,z,4]);for(let e=0;e<5;e++){const u=e*1.2566+a,v=u+.98,f=(c,q)=>[x+cos(c)*q,h+.035+cos(c)*q*tx+sin(c)*q*tz,z+sin(c)*q];T3([x,h,z,2],[...f(v,R),2],[...f(u,R),2])}for(let e=0;e<3;e++){const u=e*2.094,v=u+2.094;T3([x,h+.075,z,3],[x+cos(v)*.036,h+.035,z+sin(v)*.036,3],[x+cos(u)*.036,h+.035,z+sin(u)*.036,3])}}
   if(s===2){for(let k=0;k<5;k++){const a=r0+k*1.257,q=.12+rn()*.3,x=cos(a)*q,z=sin(a)*q,y=.09+rn()*.07;for(let e=0;e<3;e++){const u=a+e*2.094;T3([x,y,z,10],[x+cos(u+.5)*.10,y+.02,z+sin(u+.5)*.10,10],[x+cos(u-.5)*.10,y+.02,z+sin(u-.5)*.10,10])}}for(let k=0;k<2;k++){const a=r0+k*2.6,x=cos(a)*.2,z=sin(a)*.2,y=.2+rn()*.06,R=.045;for(let e=0;e<4;e++){const u=e*1.571,v=u+1.571;T3([x,y+R*1.5,z,11],[x+cos(v)*R,y,z+sin(v)*R,11],[x+cos(u)*R,y,z+sin(u)*R,11])}}}
   if(s===3)for(let k=0;k<7;k++){const a=r0+k*.898,l=.55+rn()*.25,c=cos(a),d=sin(a),g=.10;const P0=[0,.02,0,5],P1=[c*l*.55-d*g,.42,d*l*.55+c*g,5],P2=[c*l*.55+d*g,.42,d*l*.55-c*g,5],P3=[c*l,.30,d*l,.6];T3(P0,P1,P2);T3(P1,P3,P2)}
   if(s===4){for(let k=0;k<11;k++)lame(r0+k*.571,.08+rn()*.34,.06,.26+rn()*.16,rn()-.5,.05,7);for(let k=0;k<4;k++)lame(r0+k*1.571+.3,.06+rn()*.1,.07,.36+rn()*.08,rn()-.5,.05,7)}
   if(s===5)for(let k=0;k<9;k++){const a=r0+k*.698,q=.06+rn()*.16,h=.42+rn()*.16,x=cos(a)*q,z=sin(a)*q,X=x*2.3,Z=z*2.3,e=.028;T3([x-.01,0,z,9],[x+.01,0,z,9],[X,h,Z,9]);T3([X-e,h,Z,6],[X+e,h,Z,6],[X*1.08,h+.2,Z*1.08,6]);T3([X,h,Z-e,6],[X,h,Z+e,6],[X*1.08,h+.2,Z*1.08,6]);T3([X-e,h,Z,6],[X+e,h,Z,6],[X,h-.05,Z,6])}
   if(s===6){for(let k=0;k<7;k++)lame(r0+k*.9,.06+rn()*.3,.03,1.15+rn()*.75,rn()-.5,9,9);for(let k=0;k<1;k++){const a=r0+k*2.7,x=cos(a)*.2,z=sin(a)*.2,h=1.2+rn()*.5,R=.045;T3([x-.012,0,z,9],[x+.012,0,z,9],[x,h,z,9]);for(let e=0;e<3;e++){const u=e*2.094,v=u+2.094,f=(c,y)=>[x+cos(c)*R,y,z+sin(c)*R,8];T3(f(u,h),f(u,h+.3),f(v,h));T3(f(v,h),f(u,h+.3),f(v,h+.3))}}}
   if(s===7)for(const e of[-1,1]){T3([0,0,.09,12],[0,0,-.03,12],[e*.17,0,.13,12]);T3([0,0,.02,12],[0,0,-.09,12],[e*.12,0,-.10,12])}
   if(s===8){T3([-.09,0,0,13],[0,0,.07,13],[.10,0,0,13]);T3([-.09,0,0,13],[.10,0,0,13],[0,0,-.07,13])}
   if(s===9){const R=.42+rn()*.2;for(let e=0;e<6;e++){const u=r0+e*.95,v=u+.95;T3([0,0,0,14],[cos(v)*R,0,sin(v)*R,14],[cos(u)*R,0,sin(u)*R,14])}if(i%3===0)for(let e=0;e<5;e++){const u=e*1.257;T3([0,.02,0,15],[cos(u+.5)*.16,.13,sin(u+.5)*.16,15],[cos(u-.5)*.16,.13,sin(u-.5)*.16,15])}}
  }for(const [i,x,y,z,c] of F){p.push(x,y,z);A.push((i*.7548776662+.37)%1*TS,(i*.569840296+.11)%1*TS,(i+.5)/n,(i*.618034)%1);C.push(c,s)}
  return{n:F.length,vp:F.length/n,p:new T.Float32BufferAttribute(p,3),q:new T.BufferAttribute(new Int8Array(F.length*3).fill(127),3,true),A:new T.Float32BufferAttribute(A,4),C:new T.Float32BufferAttribute(C,2)}};
 const NR9=[430,720,800,1200],RM9=[165,165,200,300],BO9=[2600,3000,4800,9e3];
 const X={NR:817,RM:200,nr:817,rm:200,jr:null,BO:[],ms:0,mx:0,
  init(){const t=new Float32Array(TB*8*4),S9=(b,j,v,a)=>t.set([...v,a],(j*TB+b)*4);for(const b in FL){const f=FL[b],P=PAL[+b===40?0:+b===41?0:+b];S9(+b,0,P[0].map(v=>v/255),PSL[b]??PSL[0]);S9(+b,1,P[1].map(v=>v/255),f[1]);S9(+b,2,hx9(f[2]),f[0]);S9(+b,3,hx9(f[3]),f[4]);S9(+b,4,hx9(f[5]),f[8]);S9(+b,5,hx9(f[6]),f[9]);S9(+b,6,hx9(f[7]),f[10]);S9(+b,7,[f[11],f[12],f[13]],+b===41?1:0);
    bits[b]=[f[0],f[4],f[8],f[9],f[10],f[11],f[12],f[4]>.3?1:0,f[13],+b===41?1:0].reduce((a,v,i)=>a|(v>0?1<<i:0),0)}
   const tex=(d,w,h,f,y)=>{const x=new T.DataTexture(d,w,h,f,y);x.needsUpdate=true;return x};U.sGt.value=tex(t,TB,8,T.RGBAFormat,T.FloatType);xB=U.sGb.value=tex(tB,256,256,T.RGBAFormat,T.UnsignedByteType);xH=U.sGh.value=tex(tH,128,128,T.RedFormat,T.FloatType);
   const mt=world(new T.MeshLambertMaterial({side:T.DoubleSide}),'grass');NC.forEach((n,s)=>{const g=plante(s,n);for(let l=0;l<(s>6?1:3);l++){const e=new T.InstancedBufferGeometry;e.setAttribute('position',g.p);e.setAttribute('normal',g.q);e.setAttribute('aR',g.A);e.setAttribute('aC',g.C);const o=new T.InstancedBufferAttribute(new Float32Array(2048),2);o.setUsage(T.DynamicDrawUsage);e.setAttribute('aO',o);e.instanceCount=0;const m=new T.Mesh(e,mt);m.frustumCulled=false;m.matrixAutoUpdate=false;m.receiveShadow=l===0;m.visible=false;m.name='herbe'+s;scene.add(m);ME.push({m,o,s,l,n:0,N:n,vp:g.vp})}});
   scene.onBeforeRender=(R9,s,c)=>{if(s===scene&&c.isPerspectiveCamera)X.image(c)};X.niv(NG())},
  niv(q){qv=q;X.NR=NR9[q];X.RM=RM9[q];U.sBo.value=BO9[q];U.sGr.value.set(DX[q],DN[q],SZ[q],0);for(const e of X.BO)e.m.count=q>1?e.n:ceil9(e.n*(q?.7:.45));for(const e of ME){const k=[1,.5,.19][e.l]*min(1,(e.s?SZ[q]*(e.l?1.35:1):DN[q]));e.m.geometry.setDrawRange(0,max(1,ceil9(e.N*min(1,k)))*e.vp)}},
  // avance le travail en cours : cases d'herbe autour de la caméra, puis région d'arbres ; quelques millisecondes au plus
  pousse(c){const p=c||cam?.position||P,far=hypot(p.x-P.x,p.z-P.z)>150&&!DK.cam,x=far?P.x:p.x,z=far?P.z:p.z;if(!NOH)noh();const t0=performance.now(),jump=hypot(x-lx,z-lz)>60;lx=x;lz=z;haut(x,z);
   const Dm=DX[qv],bud=jump||!c?70:1.3,A=c?c.y-H(x,z):0;let ch=0;if(A<Dm){const tx=floor(x/TS),tz=floor(z/TS),R=min(29,ceil9(Dm/TS)+1);if(tx!==qx||tz!==qz||qd!==qv){qx=tx;qz=tz;qd=qv;qi=0;QL.length=0;for(const [d,i,j] of DISQ){if(d>R*R)break;const a=tx+i,b=tz+j;if(tK[(b&63)*64+(a&63)]!==(b+2048)*4096+a+2048)QL.push(d,a,b)}}
    while(qi<QL.length){tuile(QL[qi+1],QL[qi+2]);const d=QL[qi];qi+=3;if((++ch&3)===0&&performance.now()-t0>(d<30?max(bud,4):bud))break}}
   if(ch)xB.needsUpdate=true;
   if(jg){const b=jm<330?4.5:2.2,t1=performance.now();while(performance.now()-t1<b)if(jg.next().done){jg=X.jr=null;break}}X.ms=performance.now()-t0;X.mx=max(X.mx,jump?0:X.ms)},
  lance(r,far,m){if(jg){jm=min(jm,m);return}X.jr=r;jm=m;jg=bReg(r,far)},fini(){if(jg){const g=jg;jg=X.jr=null;for(const _ of g);}},
  image(c){const p=c.position,now=performance.now(),dt=min(.1,(now-lt)/1000);lt=now;if(!DK.fige)X.pousse(p);const k=1-exp(-dt*2.2),a9=(u,v)=>abs(u.value-v)>4e3||abs(u.value-v)<1?u.value=v:u.value+=(v-u.value)*k;a9(U.sNr,X.nr);a9(U.sRm,X.rm);
   for(const e of X.BO)e.m.visible=hypot(e.x-p.x,e.z-p.z)<U.sBo.value+e.R&&hypot(e.x-p.x,e.z-p.z)>U.sNr.value-110-e.R;
   MX.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);FR.setFromProjectionMatrix(MX);const F=FR.planes,Dm=DX[qv],R=min(29,ceil9(Dm/TS)),tx=floor(p.x/TS),tz=floor(p.z/TS);for(const e of ME)e.n=0;
   if(!VUE.on||VUE.on)for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const a=tx+i,b=tz+j,q=(b&63)*64+(a&63);const m=tM[q];if(!m||tK[q]!==(b+2048)*4096+a+2048)continue;const X0=a*TS+4,Z0=b*TS+4,y=tY[q],dx=X0-p.x,dy=y-p.y,dz=Z0-p.z,d=sqrt(dx*dx+dy*dy+dz*dz)-6.5;if(d>Dm)continue;let ok=1;for(let f=0;f<5;f++){const n=F[f].normal;if(n.x*X0+n.y*y+n.z*Z0+F[f].constant<-9){ok=0;break}}if(!ok)continue;const f0=max(0,1-max(0,d)/Dm)**2.2,l=f0>.5?0:f0>.19?1:2;for(const e of ME)if(m>>e.s&1&&(e.s>6?d<76:e.l===l)&&e.n<1024){e.o.array[e.n*2]=a*TS;e.o.array[e.n*2+1]=b*TS;e.n++}}
   for(const e of ME){e.m.visible=e.n>0;e.m.geometry.instanceCount=e.n;if(e.n){e.o.clearUpdateRanges();e.o.addUpdateRange(0,e.n*2);e.o.needsUpdate=true}}},
  // silhouettes et teintes : choisies d'après la place de l'arbre, donc toujours les mêmes
  va(id,x,z){const v=VRT[id];return v?v[floor(hsh(x*3.1,z*1.7)*v.length)]:id},T9:[1,1,1,1],
  tn(x,z,n){const t=X.T9;if(n<60){t[0]=t[1]=t[2]=t[3]=1;return t}const v=.88+hsh(x*.7,z*.9)*.25,w=.94+hsh(z*1.3,x*.4)*.12;t[0]=v*w;t[1]=v;t[2]=v*(2-w);t[3]=.90+hsh(x*1.9,z*2.3)*.28;return t},
  // arbres et sous-bois en plus, région par région, avec les mêmes interdits que le décor d'origine
  *plus(r,pl){const rn=rng(9001+r.i*977+r.j*6151);let c=0;const ok=(x,z,h,g)=>!(near(RD,x,z)<(g?13:9.5)||near(HD,x,z)<(g?24:19)||inG(x,z,g?14:9)||g&&ldN(x,z)<9||ldN(x,z)<5.5||abs(H(x+2,z)-h)+abs(H(x,z+2)-h)>3.6||VOK(x,z,g?6:4)||hitAt(x,z,g?1.7:1)||pave(x,z)||obbHit(x,z,3.2,3.2,0)||PL.some(p=>hypot(p.x-x,p.z-z)<max(p.f,24)*1.1)||prH(x,z,24).some(v=>hypot(v[0]-x,v[1]-z)<(v[2]||9.5)+(g?3:0))||SITES.some(s=>hypot(s.x-x,s.z-z)<s.r+4)||prA(x,z,3).some(s=>hypot(s[0]-x,s[1]-z)<s[2]+2)||SH.some(s=>abs(s.x-x)<5&&abs(s.z-z)<5)||BUMPS.some(k=>hypot(k.x-x,k.z-z)<24)||VIL.some(v=>hypot(v.x-x,v.z-z)<70)||OB.some(o=>!o.deb&&abs(o.h[0]-x)<3&&abs(o.h[2]-z)<3)||AIR&&abs(x-AIR[0])<AIR[2]+30&&abs(z-AIR[1])<AIR[3]+20);
   for(let q=0;q<185;q++){if(!(q&7))yield;const x=r.x+(rn()-.5)*RG,z=r.z+(rn()-.5)*RG,u=rn(),k=rn(),s=.75+rn()*.75,ry=rn()*6.28,b=near(B,x,z),E=PLU[b];if(!E)continue;const h=H(x,z);if(h<2.6||h>330)continue;const g=E[2]&&vn(x*.013+7,z*.013)<.60?E[0]*.12:E[0];let id,gr=u<g;if(gr)id=E[1][floor(k*E[1].length)];else if(u<g+(1-g)*E[3])id=E[4][floor(k*E[4].length)];else continue;if(id==='meule'&&c++>1||!ok(x,z,h,gr))continue;pl(id,x,z,h,gr?s:s*.95,ry)}
   // arbres au bord des torrents et des étangs
   for(const t of torL())for(let i=2;i<t.L.length-2;i+=2){const p=t.L[i];if(abs(p.x-r.x)>50||abs(p.z-r.z)>50)continue;const e=t.L[i+1],l=hypot(e.x-p.x,e.z-p.z)||1;for(const sd of[-1,1]){if(hsh(p.x*.7+sd,p.z*.3)>.34)continue;const o=(t.w||3)+3+hsh(p.z,p.x)*5,x=p.x-(e.z-p.z)/l*o*sd,z=p.z+(e.x-p.x)/l*o*sd,h=H(x,z),b=near(B,x,z);if(!PLU[b]&&b!==25||h<2||h>260||!ok(x,z,h,1))continue;pl(['saule','bouleau','peup'][floor(hsh(x,z)*2.99)],x,z,h,.8+hsh(z,x)*.5,x)}}
   for(const e of EAU){if(abs(r.x-e[0])>e[2]+80||abs(r.z-e[1])>e[3]+80)continue;for(let q=0;q<26;q++){const x=r.x+(rn()-.5)*RG,z=r.z+(rn()-.5)*RG,h=H(x,z),u=rn();if(h<1.3||h>4.2||!ok(x,z,h,1))continue;pl(u<.5?'saule':u<.75?'bouleau':'peup',x,z,h,.8+u*.5,u*40)}}}};
 // [part d'arbres, essences, en bosquets, part de sous-bois, plantes du sous-bois]
 const PLU={0:[.36,['rond','rond','bouleau','peup','rond'],1,.10,['buis','noiset','rocm','buis']],7:[.52,['pin','pin2','pin','bouleau','rond'],0,.34,['pinj','noiset','rocm','fougere','pinj','buis']],9:[.20,['ceris','ceris','bouleau'],0,.10,['buis']],11:[.50,['autom','autp','autom','bouleau','pin2'],0,.26,['noiset','rocm','fougere','buis']],12:[.04,['pin','bouleau'],1,.10,['ajonc','rocm','bruy']],13:[.34,['pin','pin2','bouleau'],1,.09,['pinj','rocm','buis']],
  14:[.24,['pinp','oliv','pinp'],0,.22,['buis','ajonc']],15:[.24,['oliv','pinp','cypr','rond'],0,.22,['buis','buis','lav']],18:[.40,['pin','pin2','bouleau'],1,.18,['pinj','rocm','buis']],23:[.02,['meule'],0,.03,['buis']],26:[.42,['pinmar'],0,.30,['fougere','bruy','ajonc','buis']],28:[.62,['pin','pin2','pin','pin2','bouleau'],0,.34,['pinj','rocm','fougere','pinj']],32:[.10,['bouleau','rond'],1,.12,['ajonc','buis','rocm']],34:[.10,['bouleau'],0,.12,['bruy','jonc']],4:[.10,['pin2'],1,.05,['rocm','pinj']]},
  VRT={rond:['rond','rond2','rond3','rond4'],peup:['peup','peup2','peup3'],pin:['pin','pin3','pin4','pin5'],pin2:['pin2','pin3','pin6','pin4'],bouleau:['bouleau','boul2','boul3'],autom:['autom','autom2','autom3'],autp:['autp','autp2'],buis:['buis','buis2','noiset']};
 KIND.saule=KIND.rond;return X})();
`;
module.exports=({r,entre,page})=>{
// ---------- shaders ----------
r("sSun:v3(),sSunC:v3(),","sGh:{value:null},sGb:{value:null},sGt:{value:null},sGr:{value:new T.Vector4(160,1,1,0)},sBo:{value:2600},sRm:{value:1e6},sSj:{value:new T.Vector4(0,-1e4,0,0)},sSun:v3(),sSunC:v3(),");
r("const world=(m,k)=>{",`// herbe et petites plantes : la position, la hauteur du sol et l'espèce sont lues dans des cartes autour de la caméra
const NATG=\`{vec2 r9=aR.xy;float h9=fract(sin(dot(aO,vec2(.1271,.3117)))*4375.5);if(h9<.25)r9=vec2(8.-r9.y,r9.x);else if(h9<.5)r9=8.-r9;else if(h9<.75)r9=vec2(r9.y,8.-r9.x);
vec2 o=aO+r9;int sp=int(aC.y+.5);float sd=fract(aR.w+h9);if(sp==7)o+=vec2(sin(t*.5+sd*40.),cos(t*.37+sd*70.))*2.;else if(sp==8)o+=vec2(sin(t*.9+sd*30.),cos(t*.7+sd*50.))*.8;
vec4 q=texelFetch(sGb,ivec2(floor(o*.5))&255,0);int b=int(q.r*255.+.5);vec2 uv=(o+2320.)*.25,fu=floor(uv),f=uv-fu;ivec2 c=ivec2(fu)&127,e=(c+1)&127;
float h0=texelFetch(sGh,c,0).r,h3=texelFetch(sGh,e,0).r,h;vec2 g;if(f.x>f.y){float a=texelFetch(sGh,ivec2(e.x,c.y),0).r;h=h0+(a-h0)*f.x+(h3-a)*f.y;g=vec2(a-h0,h3-a);}else{float a=texelFetch(sGh,ivec2(c.x,e.y),0).r;h=h0+(a-h0)*f.y+(h3-a)*f.x;g=vec2(h3-a,a-h0);}g*=.25;
vec3 N=normalize(vec3(-g.x,1.,-g.y));vec4 A0=texelFetch(sGt,ivec2(b,0),0),A1=texelFetch(sGt,ivec2(b,1),0),A2=texelFetch(sGt,ivec2(b,2),0),A3=texelFetch(sGt,ivec2(b,3),0),A4=texelFetch(sGt,ivec2(b,4),0),A5=texelFetch(sGt,ivec2(b,5),0),A6=texelFetch(sGt,ivec2(b,6),0),A7=texelFetch(sGt,ivec2(b,7),0);
if(sp==9)h=.07;vec3 w=vec3(o.x,h,o.y);float d=distance(w,cameraPosition),f0=pow(max(0.,1.-d/sGr.x),2.2),cl=textureLod(sNt,o*.0113,0.).b,c2=textureLod(sNt,o*.031+.37,0.).b;
float dn=sp==0?A2.a*mix(.62,1.,smoothstep(.36,.56,c2)):sp==1?A3.a*smoothstep(.45,.60,cl):sp==2?A4.a*smoothstep(.47,.58,c2):sp==3?A5.a*smoothstep(.40,.54,c2):sp==4?A6.a*smoothstep(.44,.58,cl):sp==5?A7.r*smoothstep(.38,.5,c2):sp==6?A7.g*smoothstep(.40,.52,c2):sp==7?A3.a*smoothstep(.4,.5,cl)*(1.-night)*step(d,60.):sp==8?A7.b*step(d,75.):A7.a*smoothstep(.45,.55,c2);
dn*=sp==0?q.g*sGr.y:step(.6,q.g)*sGr.z;if(sp!=9&&N.y<.72)dn=0.;float k=dn>0.?smoothstep(0.,sp==0?.05:.12,dn*(sp==0?f0:pow(f0,.7))-aR.z):0.;
vec3 v=position;float hs=(sp==0?A1.a*mix(.62,1.3,sd)*(.35+.65*q.b)*mix(.8,1.25,smoothstep(.35,.62,cl)):mix(.8,1.25,sd))*k,y0=v.y;v.xz*=k*(1.+d*(sp==0?.016:.009));v.y*=hs;
float gu=sin(t*1.15-o.x*.055-o.y*.035)*.6+.6,wi=(sin(t*2.1+o.x*.4+o.y*.3)*.045+.03+gu*.085*sin(t*1.3+o.x*.11+sd*2.));
if(sp==7){float fl=sin(t*15.+sd*60.);v.y=abs(position.x)*fl*1.1*k+.9+.4*sin(t*1.2+sd*20.);}else if(sp==8){float a=t*1.7+sd*40.;v.y=position.x*sin(a)*k+4.6*(1.-fract(t*.075+sd*9.));}else if(sp!=9){vec2 aw=o-sCar.xz;float n=max(0.,1.-length(aw)/3.)*step(abs(h-sCar.y),2.5);v.xz+=v.y*(vec2(wi,wi*.45)*(.5+v.y)+n*1.1*sign(aw));v.y*=1.-n*.5;v.y+=dot(v.xz,g)-.03;}
transformed=w+v;if(k<=0.)transformed=vec3(0.,-1e4,0.);
vec4 na=textureLod(sNt,o*.021,0.),nb=textureLod(sNt,o*.13,0.);vec3 gr=(N.y<A0.a?A1.rgb:A0.rgb)*(1.+((na.b-.5)*.34+(nb.b-.5)*.42)*(1.-smoothstep(40.,260.,d)*.7)),tp=mix(A2.rgb,A3.rgb,smoothstep(.40,.60,cl)*.7+.3*fract(sd*5.));
int cd=int(aC.x+.001);vec3 co=cd==0?mix(gr,mix(tp,gr,smoothstep(.35,1.,d/sGr.x)*.6),fract(aC.x)):cd==2?(fract(sd*7.)<.42?A4.rgb:fract(sd*7.)<.76?A5.rgb:A6.rgb):cd==3?vec3(.93,.52,.05):cd==4?mix(gr,tp,.4)*.75:cd==5?mix(gr,tp,.5)*vec3(.62,.80,.60):cd==6?vec3(.33,.23,.62):cd==7?vec3(.46,.17,.37):cd==8?vec3(.17,.085,.04):cd==9?vec3(.27,.36,.12):cd==10?gr*vec3(.55,.85,.55):cd==11?vec3(.86,.62,.72):cd==12?(sd<.4?vec3(.95):sd<.65?vec3(.95,.75,.16):sd<.85?vec3(.28,.42,.90):vec3(.92,.36,.10)):cd==13?(sd<.4?vec3(.80,.25,.05):sd<.75?vec3(.85,.42,.07):vec3(.55,.09,.05)):cd==14?vec3(.10,.27,.10):vec3(.93,.70,.82);
vGc=co*(.90+.2*fract(sd*13.+aR.w*7.));vGn=N;}\`,
 // arbres : passage doux entre le modèle fin, le modèle simple et les silhouettes lointaines ; ce qui passe entre la caméra et le sujet s'estompe
 NATV='varying float vSm;uniform float sRm,sNr,sPk;uniform vec4 sSj;',
 NATD='{float n9=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),d9=length(vFW.xz);if(sPk>.5){if(sPk<1.5){if(smoothstep(sRm-34.,sRm,d9)>n9||vSm>.5&&smoothstep(sRm*.55,sRm*.72,d9)>n9)discard;}else{if(sPk<2.5&&smoothstep(sRm-34.,sRm,d9)<=n9)discard;if(sNr>0.&&smoothstep(sNr-110.,sNr,d9)>n9)discard;}}if(sSj.w>.0){vec3 a9=sSj.xyz-cameraPosition;float l9=dot(a9,a9),u9=dot(vFW,a9)/l9;if(u9>0.&&u9<.97&&smoothstep(1.9,.7,length(vFW-a9*u9))*sSj.w*step(u9,1.-2.2/sqrt(l9))>n9)discard;}}';
const world=(m,k)=>{`);
r("(k==='plant'?'{float a=sw*sw*.0042,","(k==='plant'?'{float s9=sw>50.?sw-100.:sw;vSm=step(50.,sw);float a=s9*s9*.0042,");
r("transformed.x+=sw*h*.14*sin(t*26.);transformed.z+=sw*h*.1*cos","transformed.x+=s9*h*.14*sin(t*26.);transformed.z+=s9*h*.1*cos");
r("k==='plant'?'attribute float sw;':","k==='plant'?'attribute float sw;varying float vSm;':k==='grass'?'attribute vec4 aR;attribute vec2 aC,aO;uniform highp sampler2D sGh,sGt;uniform sampler2D sGb,sNt;uniform vec4 sGr;uniform float night;varying vec3 vGc,vGn;':");
r("uniform float t,sNr,sFr;uniform vec3 sCar;","uniform float t,sNr,sFr,sBo;uniform vec3 sCar;");
r("'if(distance(instanceMatrix[3].xz,sCar.xz)<sNr)transformed*=0.;'","'{float d9=distance(instanceMatrix[3].xz,cameraPosition.xz);transformed*=smoothstep(sNr-110.,sNr,d9)*(1.-smoothstep(sBo*.82,sBo,d9));}'");
entre("k==='grass'?'{vec3 o=instanceMatrix","':''));\n  s.fragmentShader","k==='grass'?NATG+'");
r("s.fragmentShader='varying vec3 vFW;'+","s.fragmentShader='varying vec3 vFW;'+(k==='plant'?NATV:k==='grass'?'varying vec3 vGc,vGn;':'')+");
r("vec3 wp=cameraPosition+vFW;'+","vec3 wp=cameraPosition+vFW;'+(k==='plant'?NATD:k==='grass'?'diffuseColor.rgb=vGc;':'')+");
r("k==='grass'?'\\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);'","k==='grass'?'\\nnormal=normalize((viewMatrix*vec4(vGn,0.)).xyz);'");
r("MATP=lam('plant'),","MPK=(m,v)=>{const o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);s.uniforms.sPk={value:v}};return m},MATP=MPK(lam('plant'),0),MATM=MPK(lam('plant'),1),MATPF=MPK(lam('plant'),2),MATPG=MPK(lam('plant'),3),");
// ---------- modèles : plusieurs silhouettes par essence ----------
r("/* ---------- Collisions : table de hachage ---------- */",`Object.assign(TP,{
 rond2:()=>[[cy(.18,.33,2.6,6),'#86654f',0,1.2,0],[cy(.07,.11,1.3,4),'#86654f',.45,2.3,.1,0,0,-.8],[ic(1.25,1),'#86b463',0,3.7,0,.3,0,0,1,1.05,1],[ic(.95),'#93c06d',.95,3.1,.35,.4],[ic(.85),'#7aa858',-.85,3.05,-.35,.2,.8],[ic(.7),'#a0ca79',.1,4.75,.1,.6]],
 rond3:()=>[[cy(.24,.42,1.9,7),'#7d5d4b',0,.8,0],[ic(1.3,1),'#7fae5b',-.75,2.75,.2,.2,0,0,1.05,.85,1],[ic(1.25,1),'#8cba66',.85,2.95,-.15,.9,0,0,1,.85,1.05],[ic(1),'#9ac774',.05,3.65,.2,.5,.3,0,1.1,.8,1.1],[ic(.75),'#75a352',.1,2.45,-1.05,.3]],
 rond4:()=>[[cy(.13,.2,2.3,5),'#8b6a5c',.18,1,0,0,0,-.16],[cy(.11,.18,2.1,5),'#7f5f50',-.2,.95,.1,.08,0,.2],[ic(1.1,1),'#98c26f',.5,2.9,0,.2,.5,0,1,1.15,1],[ic(.9,1),'#86b05e',-.6,2.65,.25,.7,.2,0,1,1.1,1],[ic(.6),'#a9d07f',.1,3.75,-.2,.4]],
 peup2:()=>[[cy(.16,.27,1.7,6),'#8b6a5c',0,.7,0],[ic(.95,1),'#9bbd62',0,2.5,0,.2,0,0,1,1.25,1],[ic(.85,1),'#a9c96e',.12,4.1,.05,.6,0,0,1,1.45,1],[ic(.55),'#b6d47d',0,5.6,.05,.2,0,0,1,1.5,1]],
 peup3:()=>[[cy(.15,.25,1.4,6),'#84644f',0,.6,0],[co(.95,2.2,7),'#93b65c',0,1.95,0,PI],[ic(1.02,1),'#a0c166',0,3.7,0,.3,0,0,1,1.7,1],[ic(.62,1),'#aecb74',.05,5.35,0,.4,0,0,1,1.55,1]],
 pin3:()=>[[cy(.18,.27,1.6,5),'#6a4c42',0,.6,0],...[[1.35,1.7,1.7],[1.15,1.65,2.75],[.93,1.55,3.75],[.7,1.4,4.7],[.45,1.3,5.6]].map(([a,h,y],i)=>[co(a,h,7),i%2?'#4f9d7c':'#3b8469',0,y,0,.03*(i%2?1:-1),i*.6,0])],
 pin4:()=>[[cy(.24,.36,1.5,6),'#6a4c42',0,.6,0],...[[2.05,1.5,1.75],[1.75,1.5,2.65],[1.35,1.5,3.6],[.85,1.7,4.6]].map(([a,h,y],i)=>[co(a,h,8),i%2?'#46926f':'#377c62',0,y,0,0,i*.4,0]),[co(1.1,.5,6),'#2f6d57',.7,1.35,.5,.2,0,-.2]],
 pin5:()=>[[cy(.16,.3,3.6,6),'#8d5f45',0,1.6,0,0,0,.05],[ic(1.15),'#4f967a',-.35,3.6,.1,.2,0,0,1.15,.6,1.1],[ic(1),'#5aa386',.55,4.4,-.1,.8,0,0,1.1,.62,1],[ic(.75),'#458a6e',-.15,5.2,.05,.4,0,0,1,.75,1],[cy(.06,.09,1.1,4),'#7a5240',.4,3.4,0,0,0,-.9]],
 pin6:()=>[[cy(.2,.3,1.4,5),'#5f463d',0,.5,0],[co(1.6,2.6,6),'#3a7f68',.05,2,0],[co(1.25,2.4,6),'#4b957a',-.04,3.35,0,.04,.5],[co(.85,2.5,6),'#5aa588',.03,4.8,0,-.03,.2]],
 boul2:()=>[[cy(.09,.14,3.2,5),'#f1ede4',.18,1.5,0,0,0,-.12],[cy(.08,.13,2.9,5),'#e6e0d4',-.22,1.35,.12,.06,0,.16],[bx(.2,.09,.2),'#4b4550',.13,1.2,0],[bx(.18,.08,.18),'#4b4550',-.26,1.55,.14],[ic(.85,1),'#bdd381',.45,3.7,0,.2,0,0,.95,1.35,.95],[ic(.75,1),'#a9c56b',-.5,3.3,.2,.6,0,0,.95,1.3,.95],[ic(.45),'#cadd92',.1,4.7,.1]],
 boul3:()=>[[cy(.1,.18,4,6),'#f4f0e8',0,1.9,0],[bx(.24,.1,.24),'#4b4550',0,1.3,0],[bx(.2,.08,.2),'#4b4550',0,2.4,0],[ic(.9),'#b3cb76',-.25,3.4,.2,.3,0,0,1,.8,1],[ic(.85),'#c2d788',.3,4.2,-.1,.7,0,0,1,.85,1],[ic(.6),'#cfe09a',-.05,5,.05,.2,0,0,1,1,1]],
 autom2:()=>[[cy(.18,.33,2.5,6),'#6f5146',0,1.1,0],[ic(1.2,1),'#e6a03f',0,3.6,0,.3,0,0,1,1.05,1],[ic(.95),'#efb850',.95,3.05,.35,.4],[ic(.85),'#d98a34',-.85,3,-.35,.2,.8],[ic(.65),'#f3c766',.1,4.65,.1,.6]],
 autom3:()=>[[cy(.22,.38,1.8,6),'#64493f',0,.8,0],[ic(1.25,1),'#c2502f',-.7,2.7,.2,.2,0,0,1.05,.85,1],[ic(1.2,1),'#d2643a',.8,2.9,-.15,.9,0,0,1,.85,1.05],[ic(.95),'#de7b48',.05,3.55,.2,.5,.3,0,1.1,.8,1.1]],
 autp2:()=>[[cy(.15,.25,1.6,5),'#6f5146',0,.7,0],[ic(.95,1),'#dba13f',0,2.5,0,.2,0,0,1,1.25,1],[ic(.8,1),'#e6b552',.1,4,.05,.6,0,0,1,1.45,1],[ic(.5),'#f0c96a',0,5.3,.05,.2,0,0,1,1.4,1]],
 saule:()=>[[cy(.2,.4,2,6),'#8a7560',0,.9,0,0,0,.08],[ic(1.35,1),'#a3bf72',0,3.1,0,.2,0,0,1.15,.75,1.15],...[0,1,2,3,4,5,6].map(i=>[co(.42,1.9,4),i%2?'#93b164':'#b0ca80',cos(i*.898)*1.2,2.1,sin(i*.898)*1.2,PI,0,0])],
 buis2:()=>[[ic(.62),'#6f9a4e',0,.4,0,.3,0,0,1.1,1,1],[ic(.5),'#7fa85a',.5,.3,-.25,0,.6],[ic(.4),'#8db868',-.45,.3,.3,.5],[ic(.13),'#f3d5e2',.3,.85,.3],[ic(.12),'#fff',-.2,.9,.1],[ic(.12),'#f3d5e2',.55,.65,-.3]],
 noiset:()=>[[cy(.05,.09,1.3,4),'#7a604c',.2,.5,0,0,0,-.35],[cy(.05,.09,1.3,4),'#7a604c',-.2,.5,.1,0,0,.35],[ic(.75),'#7ba457',.45,1.45,0,.2],[ic(.7),'#8bb466',-.45,1.35,.15,.7],[ic(.55),'#9ac274',0,2,-.05,.4]],
 pinj:()=>[[co(.55,.9,6),'#4f9d7c',0,.5,0],[co(.36,.85,6),'#5fae8b',0,1.05,0,0,.5]],
 rocm:()=>[[ic(.62),'#97949f',0,.12,0,.4,.3,0,1.3,.8,1],[ic(.5),'#7fa25a',.03,.34,0,.4,.3,0,1.25,.55,.95],[ic(.26),'#8b8893',.75,.05,.35,1]]});
Object.assign(RAD,{saule:.6});Object.assign(SML,{pinj:1,rocm:1});
/* ---------- Collisions : table de hachage ---------- */`);
r("id=med(id,x,z,h);const g=TP[id],","id=med(id,x,z,h);const iv=NAT.va(id,x,z),g=TP[iv],");r("SML[id]||0,id]);n+=g.n;","SML[id]||0,iv]);n+=g.n;");
// ---------- fabrication des régions par petits morceaux ----------
r("let MHR;const buildReg=r=>{MHR=","let MHR;const bReg=function*(r,far){MHR=");
r("r.done=1;if(r.mk){r.mk();return}","r.done=1;if(r.mk){yield*r.mk(far);return}");
r("*1.300;q++){const x=r.x+(rn()-.5)*RG,","*1.300;q++){if(!(q&7))yield;const x=r.x+(rn()-.5)*RG,");
r("if(!n)return;L.sort((a,b)=>a[7]-b[7])","yield*NAT.plus(r,pl);if(!n)return;yield;L.sort((a,b)=>a[7]-b[7])");
r("const make=(L,n,lo)=>{const P=","const make=function*(L,n,lo){let i9=0;const P=");
r("for(const [g,x,y,z,ry,s,ref] of L){if(ref&&!lo)","for(const [g,x,y,z,ry,s,ref,sm] of L){if(!(++i9%24))yield;const t9=NAT.tn(x,z,g.n),sy=t9[3];if(ref&&!lo)");
r("W[o/3+i]=max(0,g.P[i*3+1]*s);const c=cos(ry)","W[o/3+i]=max(0,g.P[i*3+1]*s)+(sm?100:0);const c=cos(ry)");
r("P[o+i+1]=y+g.P[i+1]*s;P[o+i+2]=z+(e*c-a*d)*s;Q[o+i]=f*c+k*d;Q[o+i+1]=g.Q[i+1];Q[o+i+2]=k*c-f*d}C.set(g.C,o);o+=g.n*3}\n const m=new T.Mesh(geom(n,P,Q,C),MATP);","P[o+i+1]=y+g.P[i+1]*s*sy;P[o+i+2]=z+(e*c-a*d)*s;Q[o+i]=f*c+k*d;Q[o+i+1]=g.Q[i+1];Q[o+i+2]=k*c-f*d}for(let i=0,C9=g.C;i<g.n*3;i+=3){C[o+i]=min(255,C9[i]*t9[0]);C[o+i+1]=min(255,C9[i+1]*t9[1]);C[o+i+2]=min(255,C9[i+2]*t9[2])}o+=g.n*3}yield;\n const m=new T.Mesh(geom(n,P,Q,C),lo?MATPF:MATM);m.visible=false;");
r("r.mk=()=>{if(!r.m&&!RFAR)r.m=make(L,n,0);","r.mk=function*(far){if(!r.m&&!far){r.m=yield*make(L,n,0);yield}");
r("{r.f=make(F,F.reduce((a,e)=>a+e[0].n,0),1);r.f.castShadow=false}};r.mk()};","{r.f=yield*make(F,F.reduce((a,e)=>a+e[0].n,0),1);r.f.castShadow=false}};yield*r.mk(far)},buildReg=r=>{NAT.fini();for(const _ of bReg(r,RFAR));};");
entre("const lodRegsH=(x,z,all)=>{","// change de niveau sans redémarrer",`const lodRegsH=(x,z,all)=>{const A=max(0,P.y-H(x,z)),lo=A>70*KD,vx=F.sky?sin(P.a)*F.sp:P.vx||0,vz=F.sky?cos(P.a)*F.sp:P.vz||0,ax=x+clamp(vx*3.5,-240,240),az=z+clamp(vz*3.5,-240,240),RM=NAT.RM*min(1,KD/1.9),R1=RM+95,RF=NAT.NR+75;NAT.rm=lo?0:RM;if(all)NAT.fini();let b=null,m=1e9;for(const r of regs){if(abs(r.x-x)>2600||abs(r.z-z)>2600)continue;const d=hypot(r.x-x,r.z-z),e=min(d,hypot(r.x-ax,r.z-az));if(r===NAT.jr)continue;if(e>RF+240){for(const q of['m','f'])if(r[q]){scene.remove(r[q]);r[q].geometry.dispose();r[q]=null}if(r.mk)r.done=0}else if(e>R1+150&&r.m&&r.mk&&r.f){scene.remove(r.m);r.m.geometry.dispose();r.m=null}
 if(!r.done?e<RF&&A<230*KD:r.mk&&!r.m&&r.n&&e<R1&&!lo){if(all){if(e<260){RFAR=e>R1;buildReg(r);RFAR=false}}else if(e<m){m=e;b=r}}
 const v=!!r.m&&!lo&&d<RM+78;if(r.m){r.m.visible=v;if(v)r.m.geometry.drawRange.count=d<RM*.72+78?r.n:r.n1}if(r.f){r.f.visible=!(v&&d<RM-135)&&d<RF&&A<260*KD;r.f.material=r.m?MATPF:MATPG}}
 if(b&&!all)NAT.lance(b,m>R1,m)};
`);
r("U.sNr.value=A>230*KD?0:430*KD;","NAT.nr=A>230*KD?0:NAT.NR;");
r("if(d>1100&&r.m&&r.mk){","if(d>1100&&(r.m||r.f)&&r.mk&&r!==NAT.jr){");
r("const lodRegs=(x,z,all)=>{if(KD>1)return lodRegsH(x,z,all);","const lodRegs=(x,z,all)=>{if(KD>1)return lodRegsH(x,z,all);NAT.rm=1e6;");
r("if(r.f)r.f.visible=!q&&d<470&&A<260}}if(b)buildReg(b)};","if(r.f){r.f.visible=!q&&d<470&&A<260;r.f.material=MATPG}}}if(b){if(all)buildReg(b);else NAT.lance(b,false,m)}};");
// ---------- niveaux de détail plus lointains en Élevé et en Ultra ----------
r("const KDM=1.9;","let KDM=1.9,CUM=2400;const KDN=()=>{const q=NG();CUM=[2400,2400,3400,5200][q];NAT.niv(q);return KDM=[1.9,1.9,2.25,3][q]};");
r("k=q?KDM:1;KD=k;","k=(KDN(),q?KDM:1);KD=k;");
r("if(S.hq&&!S.eco)KD=KDM;","KDN();if(S.hq&&!S.eco)KD=KDM;"); // texte posé par lumiere.js
r("max(c.R,min(c.R*KD,2400))","max(c.R,min(c.R*KD,CUM))");
// morceaux cassés : Three.js récent a remplacé updateRange
entre("const rng1=(a,o,n)=>{","\n","const rng1=(a,o,n)=>{a.addUpdateRange(o,n);a.needsUpdate=true};");
// ---------- forêts lointaines : plus denses, deux silhouettes ----------
entre("const buildBois=()=>{","/* ---------- Lieux du sud",`const buildBois=()=>{const rn=rng(5150),Z=new Map,MB=lam('bois'),
 g2=[tpl([[new T.ConeGeometry(1,.62,5,1,true).translate(0,.40,0),'#e9e9e9'],[new T.ConeGeometry(.68,.56,5,1,true).translate(0,.72,0),'#ffffff',0,0,0,0,.6]]),tpl([[new T.IcosahedronGeometry(1,0).scale(1,.42,1).translate(0,.60,0),'#fff'],[new T.CylinderGeometry(.10,.13,.42,3,1,true).translate(0,.18,0),'#8a7a70']])].map(t=>geom(t.n,t.P,t.Q,t.C)),
 add=(x,h,z,w,q,c,s=0)=>{const e=floor((x+2320)/800)*99+floor((z+2320)/800)+s*1e5;(Z.get(e)||Z.set(e,[]).get(e)).push([x,h-.4,z,w,q,c])},
 K={7:[['#3f7f62',2,6.6],['#4c8f6c',1.8,5.8],['#4a8a68',2.2,6.2],['#83ab60',2.2,4.8,1]],11:[['#d9853c',2.3,4.8,1],['#c9603a',1.7,6,1],['#e0a045',2.1,5.2,1],['#43826a',2,6]],14:[['#5d8a52',2.6,4,1],['#4c7f4e',2.8,5.4,1]],15:[['#4a7a52',1.1,6.5],['#8ea06c',2.2,3.6,1],['#5d8a52',2.9,5.4,1]],18:[['#43826a',2,6],['#4b8d70',2.2,6.4],['#8ab065',2.2,5,1]],9:[['#efaec2',2.3,4.2,1],['#f6c9d6',2.1,4,1]],0:[['#7faa5c',2.4,5,1],['#8fbb6a',2.1,4.6,1],['#9ab862',1.4,6,1]],13:[['#43826a',2,6]],26:[['#4c7f4e',2.5,8,1],['#5a9058',2.2,7.4,1]],28:[['#2f6f58',2,7],['#3d7d62',1.9,6.2],['#357760',2.2,6.6]],32:[['#7faa5c',2,4.4,1]],23:[['#7faa5c',2.3,4.8,1]]},PR={28:.9,7:.9,11:.85,14:.5,15:.42,18:.42,9:.5,0:.28,13:.3,26:.75,32:.12,23:.05};
 for(let j=0;j<667;j++)for(let i=0;i<765;i++){const x=-2250+(i+rn())*14,z=-2250+(j+rn())*14,u=rn(),k=rn(),b=near(B,x,z),p=PR[b],s=.72+rn()*.7;if(!p||u>p)continue;if((b===0||b===13)&&vn(x*.013+7,z*.013)<.60&&u>p*.22)continue;const h=H(x,z);if(h<2.500||near(RD,x,z)<13||near(HD,x,z)<22||abs(H(x+4,z)-h)>5||prH(x,z,24).some(q=>abs(q[0]-x)<12&&abs(q[1]-z)<12))continue;let [c,w,q,e]=K[b][floor(k*K[b].length)];if(z>5030&&h<170&&b!==26){[c,w,q,e]=k<.2?['#3f6b48',1.1,6]:k<.6?['#47744a',2.9,5,1]:['#7f9a5c',2.4,3.8,1]}add(x,h,z,w*s*1.2,q*s*1.2,c,e||0)}for(const [x,z] of FAR1)add(x,H(x,z),z,2.6,5.6,'#7faa5c',1);
 for(const [e,L] of Z){const m=new T.InstancedMesh(g2[e>=1e5?1:0],MB,L.length);L.forEach(([x,y,z,w,h,c],i)=>{m.setMatrixAt(i,M4.makeRotationY(hsh(z,x)*6).scale(V1.set(w,h,w)).setPosition(x,y,z));const v=.86+hsh(x,z)*.28,a=.95+hsh(z*.7,x)*.1;CO.set(c);CO.r*=v*a;CO.g*=v;CO.b*=v/a;m.setColorAt(i,CO)});m.receiveShadow=false;m.matrixAutoUpdate=false;scene.add(m);m.computeBoundingSphere();const b=m.boundingSphere;NAT.BO.push({m,n:L.length,x:b.center.x,z:b.center.z,R:b.radius})}NAT.niv(NG())};
`);
// ---------- l'ancien tapis d'herbe laisse la place ----------
entre(" // herbe : un tapis de touffes","\n const bg=new T.BufferGeometry",' // herbe et petites plantes : voir NAT\n NAT.init();');
r("const GN=700,gr=[],TRN=260;let grM,grI=0,birds,","const TRN=260;let birds,");
r("const grass=()=>{let ch=false;","const grass=()=>{NAT.pousse()};const NATX=()=>{let ch=false;");
entre("const NATX=()=>{","const tracks=()=>{",JEU+'\n');
r("if(self.TEST)self.TEST({","if(self.TEST)self.TEST({NAT,");
};
