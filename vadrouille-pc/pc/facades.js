// FAÇADES : matière des murs (calculée par la carte graphique), vraies fenêtres, et détails posés à l'approche
// sur tous les murs nus ou presque : encadrements, volets, soubassements, corniches, gouttières, treilles.
const HAB=String.raw`/* ---------- Façades : habillage des murs nus, à l'approche ---------- */
let mur2=true;const murR=(m,W)=>{for(let i=0;i<W.length;i+=4){const k=floor((W[i+1]+2400)/DCS)*200+floor((W[i+2]+2400)/DCS);let c=DTL.get(k);if(!c){det(W[i+1],W[i+2],()=>{});c=DTL.get(k)}(c.W||(c.W=[])).push(m,W[i],W[i+3])}},
// rangement des triangles par carreaux de 5 m : on ne regarde que ce qui touche le mur
murT=(P,n,g)=>{for(let i=0;i<n;i+=3){const o=i*3,x0=min(P[o],P[o+3],P[o+6]),x1=max(P[o],P[o+3],P[o+6]),z0=min(P[o+2],P[o+5],P[o+8]),z1=max(P[o+2],P[o+5],P[o+8]);if(x1-x0>60||z1-z0>60)continue;for(let a=floor(x0/5);a<=floor(x1/5);a++)for(let b=floor(z0/5);b<=floor(z1/5);b++){const k=a*8192+b,L=g.get(k);L?L.push(i):g.set(k,[i])}}return g},
murO=(x,z,top,own,g=.3)=>{const k=bk(x,z);for(const L of[BX.get(k),camV.get(k)])if(L)for(const e of L){if(e===own||e[7]||e[6]+(L!==BX.get(k)?7:0)<top)continue;const a=x-e[0],b=z-e[1];if(abs(a*e[2]-b*e[3])<e[4]+g&&abs(a*e[3]+b*e[2])<e[5]+g)return e}return null},
MVOL=['#5f7f96','#7c9a78','#a8423c','#3f6b62','#8a5a3c','#7f8fb0','#b98a4a','#e9e2d2','#54698c'],
// une fenêtre complète ; q : 0 neuve, 1 on habille une vitre déjà là ; clos : volets fermés
murF=(L,a,e,w,h,S,q,clos,vo,jar)=>{const f=q||.03,b=(x,y,W,H1,d,k,z=0)=>L.b(a+x,e+y,f+z+d/2-.02,W,H1,d,k);if(!q&&!clos)L.q([a-w/2,e,f],[a+w/2,e,f],[a+w/2,e+h,f],[a-w/2,e+h,f],[0,0,1],'#2c2460');
 for(const s of[-1,1])b(s*(w/2+.07),0,.14,h,.1,S.tr);b(0,h,w+.34,.17,.13,S.tr);b(0,-.13,w+.42,.13,.24,S.tr);
 if(clos)for(const s of[-1,1]){b(s*w/4,.02,w/2-.03,h-.04,.07,S.vo);for(const y of[.18,.74])b(s*w/4,h*y,w/2-.08,.07,.1,S.vb)}
 else{b(0,0,.06,h,.05,S.ca);b(0,h*.62,w,.05,.05,S.ca);if(vo)for(const s of[-1,1]){b(s*(w/2+.17+w/4),-.03,w/2-.02,h+.06,.08,S.vo);for(const y of[.2,.76])b(s*(w/2+.17+w/4),h*y,w/2-.08,.07,.11,S.vb)}}
 if(jar){b(0,-.05,w+.1,.2,.26,'#8a5a45',.07);const u=floor(a*7+e*13+99);for(let i=0;i<4;i++)b((i-1.5)*w*.25,.11,w*.23,.17,.22,FL3[(i*3+u)%5]==='#ffffff'?'#fbf8f2':i%3?FL3[(i+u)%5]:'#6f9a5c',.09)}},
habM=(c,V)=>{if(!camV)camVi();const nV=V.P.length/3,gV=murT(V.P,nV,new Map),done=[];
 for(let wi=0;wi<c.W.length;wi+=3){const mh=c.W[wi],i0=c.W[wi+1],mt=c.W[wi+2],G0=mh.geometry.attributes,P0=G0.position.array,C0=G0.color.array;if(!P0.length)continue;const at=i=>[P0[i*3],P0[i*3+1],P0[i*3+2]],A=at(i0),B1=at(i0+1),C1=at(i0+2),D1=at(i0+5),l=hypot(B1[0]-A[0],B1[2]-A[2]);if(l<1.8)continue;
  const tx=(B1[0]-A[0])/l,tz=(B1[2]-A[2])/l,nx=-tz,nz=tx,N0=G0.normal.array;if(nx*N0[i0*3]+nz*N0[i0*3+2]<0)continue;
  const y0=A[1],top=max(C1[1],D1[1])-y0,mx=(A[0]+B1[0])/2,mz=(A[2]+B1[2])/2,g0=H(A[0]+nx*.4,A[2]+nz*.4),g1=H(B1[0]+nx*.4,B1[2]+nz*.4),gm=max(g0,g1,H(mx+nx*.4,mz+nz*.4)),gr=a=>lerp(g0,g1,clamp(a/l+.5,0,1))-y0,yb=max(0,gm-y0);
  if(min(g0,g1)<.4||top-yb<1.2)continue;const own=murO(mx-nx*.9,mz-nz*.9,y0+top*.55,null)||murO(mx-nx*.9,mz-nz*.9,y0+top*.55,null,7);if(!own||own[6]-gm<2.3||SITES.some(s=>(s.t==='cath'||s.t==='abbaye'||s.t==='chateau'||s.t==='chatr'||s.t==='chaussee')&&hypot(s.x-mx,s.z-mz)<s.r+4))continue;
  // au bord d'une autre bâtisse : rien
  if(murO(mx+nx*.9,mz+nz*.9,gm+2.2,own)&&murO(mx+nx*.9-tx*l*.35,mz+nz*.9-tz*l*.35,gm+2.2,own)&&murO(mx+nx*.9+tx*l*.35,mz+nz*.9+tz*l*.35,gm+2.2,own))continue;
  // carte d'occupation du mur, par carreaux de 20 cm
  const R1=.2,nw=Math.ceil(l/R1),nh=Math.ceil(top/R1),oc=new Uint8Array(nw*nh),mark=(a0,a1,e0,e1)=>{for(let j=max(0,floor(e0/R1));j<=min(nh-1,floor(e1/R1));j++)for(let i=max(0,floor((a0+l/2)/R1));i<=min(nw-1,floor((a1+l/2)/R1));i++)oc[j*nw+i]=1},pan=new Map,deco=[];
  const gi=mh.murI||(mh.murI=murT(P0,P0.length/3,new Map));
  const scan=(P,C,g)=>{const vu=new Set,q=[A,B1].map(p=>[p[0]+nx,p[2]+nz]).concat([[A[0],A[2]],[B1[0],B1[2]]]),x0=min(q[0][0],q[1][0],q[2][0],q[3][0]),x1=max(q[0][0],q[1][0],q[2][0],q[3][0]),z0=min(q[0][1],q[1][1],q[2][1],q[3][1]),z1=max(q[0][1],q[1][1],q[2][1],q[3][1]);
   for(let u=floor(x0/5);u<=floor(x1/5);u++)for(let v=floor(z0/5);v<=floor(z1/5);v++)for(const i of g.get(u*8192+v)||[]){const o=i*3,X0=P[o]-mx,Z0=P[o+2]-mz,X1=P[o+3]-mx,Z1=P[o+5]-mz,X2=P[o+6]-mx,Z2=P[o+8]-mz,q0=X0*nx+Z0*nz,q1=X1*nx+Z1*nz,q2=X2*nx+Z2*nz;if(q0<.012&&q1<.012&&q2<.012||q0>.95&&q1>.95&&q2>.95)continue;
    const r0=X0*tx+Z0*tz,r1=X1*tx+Z1*tz,r2=X2*tx+Z2*tz,a0=min(r0,r1,r2),a1=max(r0,r1,r2);if(a1<-l/2||a0>l/2)continue;const e0=min(P[o+1],P[o+4],P[o+7])-y0,e1=max(P[o+1],P[o+4],P[o+7])-y0;if(e1<0||e0>top||vu.has(i))continue;vu.add(i);const f0=min(q0,q1,q2),f1=max(q0,q1,q2),isP=abs(C[o]-PB[0])<2&&abs(C[o+1]-PB[1])<2&&abs(C[o+2]-PB[2])<2;if(isP&&f1-f0<.02&&f1<.4&&a1-a0>.35&&e1-e0>.35){const k=round(a0*9)+','+round(e0*9)+','+round(a1*9);if(!pan.has(k))pan.set(k,[a0,a1,e0,e1,f1])}else if(!isP)deco.push([a0,a1,e0,e1,f1]);if(a1-a0<1||e1-e0<1)mark(a0+.02,a1-.02,e0+.02,e1-.02);else{const q=[0,1,2].map(j=>{const o=(i+j)*3;return[(P[o]-mx)*tx+(P[o+2]-mz)*tz,P[o+1]-y0]});for(let j=max(0,floor(e0/R1));j<=min(nh-1,floor(e1/R1));j++)for(let t=max(0,floor((a0+l/2)/R1));t<=min(nw-1,floor((a1+l/2)/R1));t++){if(oc[j*nw+t])continue;const X=(t+.5)*R1-l/2,Y=(j+.5)*R1;let sg=0,de=9;for(let k=0;k<3;k++){const A=q[k],B=q[(k+1)%3],dx=B[0]-A[0],dy=B[1]-A[1],s=dx*(Y-A[1])-dy*(X-A[0]);sg+=s>0?1:-1;const u=clamp(((X-A[0])*dx+(Y-A[1])*dy)/(dx*dx+dy*dy+1e-9),0,1);de=min(de,hypot(A[0]+dx*u-X,A[1]+dy*u-Y))}if(abs(sg)===3||de<.16)oc[j*nw+t]=1}}}};
  scan(P0,C0,gi);scan(V.P,V.C,gV);
  // sommet du mur à l'abscisse a (pignons)
  const ca=(C1[0]-mx)*tx+(C1[2]-mz)*tz,da=(D1[0]-mx)*tx+(D1[2]-mz)*tz,ht=a=>a>ca?(l/2-ca<.05?C1[1]-y0:(C1[1]-y0)*(l/2-a)/(l/2-ca)):a<da?(da+l/2<.05?D1[1]-y0:(D1[1]-y0)*(a+l/2)/(da+l/2)):lerp(D1[1],C1[1],ca-da<.01?.5:(a-da)/(ca-da))-y0,
  free=(a0,a1,e0,e1)=>{if(a0<-l/2+.05||a1>l/2-.05||e0<0||ht(a0)<e1||ht(a1)<e1)return false;for(let j=floor(e0/R1);j<=min(nh-1,floor(e1/R1));j++)for(let i=floor((a0+l/2)/R1);i<=min(nw-1,floor((a1+l/2)/R1));i++)if(oc[j*nw+i])return false;return true};
  const hk1=hsh(own[0]*.31+own[1]*.17,own[1]*.23),u=n=>hsh(hk1*91+n,own[0]*.13),pignon=abs(ca-l/2)>.1||abs(da+l/2)>.1,m=floor(mt),kw=(C0[i0*3]+C0[i0*3+1]+C0[i0*3+2])/3,bois=m===5||m===6,
  S={tr:bois?(kw>90?'#5b3d2b':'#d9cbb0'):m===4?'#efe5d2':m===2||m===3?'#d6cdbd':kw>170?['#d8cbb2','#cfc3ae','#e3d3b4'][floor(u(1)*3)]:'#f1e8d6',ca:'#fbf8f2',vo:bois?['#7a3f32','#4f6b52','#e9e2d2'][floor(u(2)*3)]:MVOL[floor(u(2)*MVOL.length)],vb:'#efe7d8'};if(S.vo==='#e9e2d2')S.vb='#b9ab92';
  const X9=[],tour=max(own[4],own[5])<4.2&&own[6]-gm>10,add=f=>X9.push(f);
  // 1. les vitres toutes nues reçoivent cadre, appui, croisée et volets
  const rows=[];for(const [a0,a1,e0,e1,f] of pan.values()){const w=a1-a0,h=e1-e0,a=(a0+a1)/2;if(w>1.8||h>2.5||w<.4)continue;rows.push([e0,h,w]);let n=0;for(const d of deco)if(d[1]-d[0]<3&&d[3]-d[2]<2.6&&d[4]>f-.06&&d[4]<f+.5&&d[1]>a0-.35&&d[0]<a1+.35&&d[3]>e0-.35&&d[2]<e1+.35)n++;if(n>2||ht(a0-.2)<e1+.1||ht(a1+.2)<e1+.1)continue;
   const vo=w<1.3&&free(a0-.2-w/2,a0-.12,e0,e1)&&free(a1+.12,a1+.2+w/2,e0,e1)&&u(3)<.8&&!tour;add(L=>murF(L,a,e0,w,h,S,f+.005,0,vo,hsh(a,e0+hk1)<.22));mark(a0-.3-(vo?w/2:0),a1+.3+(vo?w/2:0),e0-.2,e1+.25)}
  const bf=tour&&SITES.some(s=>s.t==='beffroi'&&hypot(s.x-mx,s.z-mz)<8);
  // 2. les grands vides reçoivent des fenêtres alignées sur les étages
  if(!bf&&(m!==7||top>3)){let E1=[...new Set(rows.map(r=>round(r[0]*4)/4))].sort((a,b)=>a-b);const w=pignon?.7:rows.length?clamp(rows[0][2],.65,1):.9,h=pignon?.9:rows.length?clamp(rows[0][1],.8,1.4):bois?.95:1.25;if(!E1.length)for(let e=pignon?.45:yb+1.05;e+h+.3<top;e+=2.75)E1.push(e);else{for(let e=E1[E1.length-1]+2.75;e+h+.3<top&&!pignon;e+=2.75)E1.push(e);for(let e=E1[0]-2.75;e>yb+.7;e-=2.75)E1.push(e)}
   const vo=!pignon&&u(3)<.8&&!tour,pa=vo?w*2+.55:w+.5,n=max(1,round(l/(bois?3.1:2.7)));for(const e of E1){if(e<yb+.55)continue;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*l/n,z=hsh(a*3.7+e,hk1*47+nx);if(murO(mx+tx*a+nx*.9,mz+tz*a+nz*.9,y0+e+.4,own))continue;let ok=0;for(const v of[vo,0]){const q=v?pa/2:w/2+.25;if(free(a-q,a+q,e-.2,e+h+.28)){ok=1;
     if(pignon&&l<5.5&&z<.5&&!bois)add(L=>{const R=.36;for(let k=0;k<10;k++){const t=k*PI/5,t1=t+PI/5;L.q([a,e+.45,.05],[a+cos(t)*R,e+.45+sin(t)*R,.05],[a+cos(t1)*R,e+.45+sin(t1)*R,.05],[a,e+.45,.05],[0,0,1],'#2c2460');L.b(a+cos(t+.31)*(R+.06),e+.38+sin(t+.31)*(R+.06),.05,.24,.15,.12,S.tr)}});
     else if(z>.93&&!rows.length)add(L=>{L.b(a,e+.1,.05,.62,.9,.1,S.tr);L.b(a,e+.22,.09,.42,.62,.06,m===4?'#8f3f30':'#8d8273')});
     else add(L=>murF(L,a,e,w,h,S,0,z<.2&&!tour,v,z>.74&&!tour));mark(a-q,a+q,e-.2,e+h+.28);break}}}}}
  // 3. au rez-de-chaussée, une treille là où il reste un vide
  if(!pignon&&!bois&&top>2.4&&gm-y0>-.3)for(let i=0,k=0;i<4&&!k;i++){const a=(hsh(hk1*7+i,nx*3+l)-.5)*(l-1.6),e=max(0,gr(a));if(hsh(i+l,hk1*13+nz)<.55&&free(a-.55,a+.55,e+.25,e+2.1)){k=1;const t1=hk1*50;add(L=>{for(const s of[-.4,0,.4])L.b(a+s,e-.1,.05,.05,2.2,.05,'#8a6a4c');for(const y of[.6,1.2,1.8])L.b(a,e+y,.08,1,.05,.05,'#8a6a4c');for(let j=0;j<11;j++){const y=.15+j*.18,x=(hsh(j,t1)-.5)*.85;L.re(a+x,e+y,.09,[[.02,-.16],[.18+.07*hsh(j,3),.04],[.02,.26]],j%4===3?FL3[1+floor(t1)%4]:j%2?'#5f8f4a':'#77a35c',5)}});mark(a-.6,a+.6,e,e+2.3)}}
  // 4. soubassement, corniche, descente d'eau
  const run=(e0,e1,f)=>{let s=null;for(let i=0;i<=nw;i++){const a=min(l/2,i*R1-l/2);let ok=i<nw&&ht(a)>=e1;if(ok)for(let j=max(0,floor(e0/R1));j<=min(nh-1,floor(e1/R1));j++)if(oc[j*nw+i])ok=false;if(ok){if(s===null)s=a}else if(s!==null){if(a-s>.7)f((s+a)/2,a-s);s=null}}};
  if(!pignon&&!bois&&m!==7&&gm-y0>-.3){const hp=.55+u(5)*.3;run(yb+.05,yb+hp-.1,(a,w)=>w<l*.4&&w<3||yb-min(gr(a-w/2),gr(a+w/2))>.8?0:add(L=>L.b(a,min(gr(a-w/2),gr(a+w/2),yb)-.3,.035,w,yb+hp-min(gr(a-w/2),gr(a+w/2),yb)+.3,.07,m===4?'#6f6a70':kw>150?'#b5a88f':'#8f877a','#c9bda6')))}
  if(!pignon&&top-yb>2.5&&abs(C1[1]-D1[1])<.05){run(top-.3,top-.06,(a,w)=>add(L=>{L.b(a,top-.26,.05,w,.16,.1,S.tr);L.b(a,top-.12,.08,w,.1,.16,S.tr)}));const s=u(6)<.5?-1:1,a=s*(l/2-.32);if(l>4&&free(a-.07,a+.07,yb+.2,top-.4))add(L=>{L.b(a,gr(a),.1,.1,top-.15-gr(a),.1,bois?'#6f5a4a':'#8d9299');for(const y of[.25,.7])L.b(a,lerp(gr(a),top,y),.08,.16,.07,.16,'#6d7278')})}
  if(X9.length)done.push([[mx,y0,mz,atan2(nx,nz)],X9])}
 V.nm=1;for(const [q,X9] of done){const L=LRP(V,...q);for(const f of X9)f(L)}V.nm=0};
`;
module.exports=({r})=>{
r("U={t:{value:0},","U={mNq:{value:2},t:{value:0},");
// ---- matière : 1 enduit, 2 pierre de taille, 3 moellons, 4 briques, 5 bardage couché, 6 bardage debout, 7 panneaux ; décimale = variante
r("const VIF=`{",`const MURG=\`
uniform float mNq;vec3 mT=vec3(0.);
float mH(vec2 p){p=mod(p,vec2(241.,199.));return fract(sin(dot(p,vec2(12.98,78.23)))*4375.85);}
vec3 murC(vec3 c,float code,vec3 P,vec3 F,vec3 N,vec2 bo){vec2 tg=normalize(vec2(N.z,-N.x)+1e-5);vec2 fw=vec2(fwidth(dot(F.xz,tg)),fwidth(F.y))+1e-4;
 if(mNq<.5||code<.5||abs(N.y)>.35)return c;float m=floor(code+.001),v=floor(fract(code+.0005)*10.+.5);vec2 p=vec2(dot(P.xz,tg),P.y);
 float n1=texture2D(sNt,p*.10).b-.5,n2=texture2D(sNt,p*vec2(.55,.8)+.37).b-.5;vec3 T3=vec3(tg.x,0.,tg.y),cp=vec3(0.),mp=vec3(0.);float pk=1.;
 if(m<1.5){float s=texture2D(sNt,vec2(p.x*.4,p.y*.025)).b-.5;c*=1.+n1*.20+n2*.13+s*.10;vec2 g=texture2D(sNt,p*.42).rg*2.-1.;mT=(T3*g.x+vec3(0.,g.y,0.))*.16*(1.-smoothstep(.02,.12,max(fw.x,fw.y)));
  if(v>7.5){float r0=floor(p.y/.46);vec2 e=(.5-abs(vec2(fract(p.x/1.1+.5*mod(r0,2.)),fract(p.y/.46))-.5))*vec2(1.1,.46);vec2 l=(1.-smoothstep(vec2(0.),vec2(.016)+fw,e))*min(vec2(1.),vec2(.03)/fw);c*=1.-max(l.x,l.y)*.13;}
  if(v>2.5&&v<5.5&&bo.y>1.2&&bo.y<30.){float r0=floor(p.y/.40),w=mod(r0,2.)<.5?.56:.36,a=bo.y-abs(bo.x),k=1.-smoothstep(w-fw.x,w+fw.x,a),e=min(fract(p.y/.40),1.-fract(p.y/.40))*.40,l=(1.-smoothstep(0.,.018+fw.y,e))*min(1.,.04/fw.y);vec3 q=mix(c,vec3(.74,.66,.54)*(.93+.14*mH(vec2(r0,3.))),.62);c=mix(c,q*(1.-.28*l),k);c*=1.-.22*(1.-smoothstep(0.,.03+fw.x,abs(a-w)))*min(1.,.04/fw.x);}
  if(v>2.5)return c;float z=texture2D(sNt,p*.052+v*.31).b+n1*.10;if(z<.60)return c;pk=smoothstep(.62-fw.x*.1,.635+fw.x*.1,z)*(1.-smoothstep(.05,.2,max(fw.x,fw.y)));cp=c*(1.-.25*smoothstep(.605,.62,z)*(1.-pk));mp=mT*(1.-pk);c=mix(c,vec3(.47,.41,.32),.6);m=3.;}
 vec2 s=vec2(1.05,.42);float j=.010,am=.13,ir=0.,tl=.10;vec3 jc=c*.62;
 if(m>2.5&&m<3.5){s=vec2(.62,.31);j=.017;am=.30;ir=1.;tl=.34;jc=mix(c,vec3(.56,.51,.43),.35)*.74;}
 else if(m>3.5&&m<4.5){s=vec2(.34,.115);j=.009;am=.24;tl=.12;jc=mix(c,vec3(.62,.50,.40),.34);}
 else if(m>4.5&&m<6.5){s=vec2(3.4,.21);j=.010;am=.24;tl=.07;jc=c*.42;if(m>5.5){p=p.yx;fw=fw.yx;}}
 else if(m>6.5){s=vec2(2.4,1.2);j=.012;am=.07;tl=.03;jc=c*.70;}
 p.y+=ir*.045*sin(p.x*1.7+p.y*.6);float r0=floor(p.y/s.y),o=m>6.5?0.:m>4.5?mH(vec2(r0,5.)):.5*mod(r0,2.);float x=p.x/s.x+o+ir*mH(vec2(r0,3.))*.7;x+=ir*.20*sin(x*2.3+r0*4.);
 vec2 id=vec2(floor(x),r0),f=vec2(fract(x),fract(p.y/s.y))-.5,e=(.5-abs(f))*s,l=(1.-smoothstep(vec2(j)-fw*.7,vec2(j)+fw*.7,e))*min(vec2(1.),vec2(j*3.)/fw);
 float fd=1.-smoothstep(.14,.46,max(fw.x/s.x,fw.y/s.y)),ln=max(l.x,l.y);c*=1.+(mH(id)-.5)*am*fd+n1*.16+n2*.07;c=mix(c,jc,mix(min(.35,2.*j*(1./s.x+1./s.y)),ln,fd));
 vec2 q=(vec2(mH(id+7.),mH(id+13.))-.5)*tl+sign(f)*(1.-smoothstep(vec2(j),vec2(j+.03)+fw,e))*.27;q*=fd;if(m>5.5&&m<6.5)q=q.yx;mT=(T3*q.x+vec3(0.,q.y,0.))*pk+mp;return mix(cp,c,pk);}
vec3 murW(vec3 n){return normalize((vec4(n,0.)*viewMatrix).xyz);}\`;
const VIF=\`{`);
// ---- villes : la baie a une embrasure, un cadre, des meneaux, des rideaux ; le mur a sa matière
r("float bl=smoothstep(-.30+aa.y,-.30-aa.y,f.y);diffuseColor.rgb=mix(diffuseColor.rgb,st>2.5?vec3(.93,.91,.87):vec3(.20,.20,.24),bl*(st>2.5?.8:.5*step(.35,fract(q.x*3.)))*dt);",
 "float bl=smoothstep(-.30+aa.y,-.30-aa.y,f.y);if(st>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.91,.87),bl*.8*dt);");
r(" w=mix(av,w,dt);float lit=step(.52,rnd);vLi=w*mix(.42,lit,dt)*.95;",` float cw=0.;if(mNq>.5&&(st<1.5||st>2.5)){vec2 g=f*pr,hm=hs*pr,fm=fwidth(q)+1e-4;float nr=1.-smoothstep(.03,.11,max(fm.x,fm.y));vec2 ed=hm-abs(g);
  float hz=st>2.5&&st<3.5?1.:0.,mx=hz>.5?abs(abs(g.x)-hm.x*.36):abs(g.x),my=hz>.5?9.:abs(g.y-hm.y*.42);
  float ln=max(max(1.-smoothstep(.055-fm.x*.6,.055+fm.x*.6,ed.x),1.-smoothstep(.055-fm.y*.6,.055+fm.y*.6,ed.y)),max(1.-smoothstep(.028-fm.x*.6,.028+fm.x*.6,mx),1.-smoothstep(.024-fm.y*.6,.024+fm.y*.6,my)))*nr*w;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.18,.24),w*nr*.8);float r2=fract(rnd*7.31+sd*3.),cu=step(.45,r2)*smoothstep(hm.x*(.30+.4*fract(r2*9.)),hm.x*(.30+.4*fract(r2*9.))+.05+fm.x,abs(g.x+hm.x*.12*(r2-.7)))*w*nr*(hz>.5?.35:1.);cu*=.82+.18*sin(g.x*34.)*(1.-smoothstep(.02,.07,fm.x));
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.62,.58,.52),vec3(.50,.42,.40),step(.8,r2)),cu*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.77,.71),ln);cw=max(ln,cu*.62);
  float sh=max((1.-smoothstep(.0,.20,ed.y))*step(0.,g.y),(1.-smoothstep(.0,.12,ed.x))*step(g.x,0.)*.8)*w*nr;diffuseColor.rgb*=1.-sh*.55;cw=max(cw,sh*.45);
  float si=smoothstep(hm.x+.17+fm.x,hm.x+.17-fm.x,abs(g.x)),sy=-g.y-hm.y;float ap=si*smoothstep(-fm.y,fm.y,sy-.02)*smoothstep(.15+fm.y,.15-fm.y,sy);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.73,.64),ap*nr*.85);
  float us=si*smoothstep(.15-fm.y,.15+fm.y,sy)*(1.-smoothstep(.15,.30,sy));diffuseColor.rgb*=1.-us*.24*nr;
  float li=si*smoothstep(.02-fm.y,.02+fm.y,g.y-hm.y)*smoothstep(.20+fm.y,.20-fm.y,g.y-hm.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.75,.66),li*nr*.7);sx0=max(sx0,max(ap,li)*nr);}
 float mw0=w;w=mix(av,w,dt);float lit=step(.52,rnd);vLi=w*mix(.42,lit,dt)*.95*(1.-cw*.35);`);
r("*mix(.55,1.,dt);\n if(gf>.5)","*mix(.55,1.,dt)*(1.-cw)*(.80+.28*fract(rnd*5.7));\n if(mNq>.5){float cd=st<1.5?(sd>.58?2.:q.y<4.4&&sd>.2?2.:sd<.3?1.1:1.):st<2.5?0.:st<3.5?7.:sd<.16?3.:1.;vec3 mc=murC(diffuseColor.rgb,cd,wp,vFW,murW(vNormal),vec2(0.));float ko=max(max(mw0,sx0),gf>.5&&st<1.5?1.:0.);diffuseColor.rgb=mix(mc,diffuseColor.rgb,ko);mT*=1.-ko;}\n if(gf>.5)");
r("if(st<1.5){vGl=sw*.75;vLi=sw*.9;diffuseColor.rgb=mix(diffuseColor.rgb,ac*(.75+.5*step(.5,fract(q.x*1.8))),aw);}",
 "if(st<1.5){vGl=sw*.75;vLi=sw*.9;if(mNq>.5){vec2 fm=fwidth(q)+1e-4;float nr=1.-smoothstep(.04,.14,max(fm.x,fm.y));vec3 b0=diffuseColor.rgb;diffuseColor.rgb=murC(b0,2.,wp,vFW,murW(vNormal),vec2(0.));mT*=1.-sw;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.18,.24),sw);float gx=(fract(sx)-.5)*4.4,sd2=min(min(1.87-abs(gx),3.02-q.y),q.y-.52),kp=smoothstep(.98+fm.y,.98-fm.y,q.y)*sw,fr=max(1.-smoothstep(.08-fm.x,.08+fm.x,sd2),max(1.-smoothstep(.035-fm.x,.035+fm.x,abs(abs(gx)-.62)),1.-smoothstep(.03-fm.y,.03+fm.y,abs(q.y-2.45))))*sw*nr,pn=kp*nr*(1.-smoothstep(.03,.05+fm.x,abs(fract(gx/.62)-.5)*.62-.22));float k=max(fr,kp*nr);diffuseColor.rgb=mix(diffuseColor.rgb,ac*(.55-.12*pn),k);vGl*=1.-k;vLi*=1.-k;}diffuseColor.rgb=mix(diffuseColor.rgb,ac*(.75+.5*step(.5,fract(q.x*1.8))),aw);}");
r(" diffuseColor.rgb*=mix(.80,1.,smoothstep(-.5,3.5,q.y));}}`;"," diffuseColor.rgb*=mix(.80,1.,smoothstep(-.5,3.5,q.y));}else if(st<-.5)diffuseColor.rgb=murC(diffuseColor.rgb,-vW.z,wp,vFW,murW(vNormal),vW.xw);}`;");
r("if(st>7.5&&st<8.5){vGl=.72;vLi=sd;}","if(st>7.5&&st<8.5){bool nu=vW.z>8.1&&vW.z<8.45&&mNq<1.5;vGl=nu?.22:.72;vLi=sd;if(mNq>.5&&!nu)diffuseColor.rgb=vec3(.11,.17,.24);}");
r("vec2 aa=fw*.7+.01;","vec2 aa=fw*.7+.01;float sx0=0.;if(gf>.5&&st<1.5)f=vec2(.5);");
r("vc,vx*.85*dt);}","vc,vx*(mNq>.5?1.:.85)*dt);if(mNq>.5){float ly=fwidth(q.y);diffuseColor.rgb*=1.-vx*dt*.20*smoothstep(.45,.75,abs(fract(q.y/.13)-.5)*2.)*(1.-smoothstep(.03,.08,ly));sx0=vx;}}");
// ---- branchement dans les deux matériaux de bâtiments
r("'attribute vec4 wu;varying vec4 vW;':'';","'attribute vec4 wu;varying vec4 vW;':k==='place'?'attribute float mw;varying float vMw;':'';");
r("k==='ville'?'vW=wu;':","k==='ville'?'vW=wu;':k==='place'?'vMw=mw;':");
r("(k==='ville'?'varying vec4 vW;float vGl=0.,vLi=0.;':'')+","(k==='ville'?'varying vec4 vW;float vGl=0.,vLi=0.;':k==='place'?'varying float vMw;':'')+");
r("+'\\n'+SKYG+'\\n'+s.fragmentShader.replace(","+'\\n'+SKYG+(k==='ville'||k==='place'?MURG:'')+'\\n'+s.fragmentShader.replace(");
r("(k==='ville'?VIF:'')","(k==='ville'?VIF:k==='place'?'diffuseColor.rgb=murC(diffuseColor.rgb,vMw,wp,vFW,murW(vNormal),vec2(0.));':'')");
r("'#include <normal_fragment_begin>'+(k==='grass'?","'#include <normal_fragment_begin>'+(k==='ville'||k==='place'?'\\nif(dot(mT,mT)>0.)normal=normalize(normal+(viewMatrix*vec4(mT,0.)).xyz);':k==='grass'?");
// ---- quelle matière pour quelle couleur ; s = graine de la maison
r("const tpl=parts=>{",`const MURM=new Map,murK=(k,s=0)=>{let m=MURM.get(k);if(m===undefined){CO.set(k);const o=CO.getHSL({},T.SRGBColorSpace),h=o.h*360,q=o.s,l=o.l;m=k==='#2c2460'||l<.07?0:k==='#d08a72'||k==='#c07a64'?3:l<.31&&h>7&&h<42&&q>.17?6:l<.13?0:q>.3&&(h<18.5||h>345)&&l>.24&&l<.53?4:h>13&&h<46&&q>.17&&l<.535?(l*997|0)%3?5:6:q<.42&&h<18.5&&l>.55&&l<.67?2:(q<.30&&h>10&&h<62||q<.13)&&l>.36&&l<.765?h>170&&h<300?7:q<.13?3:2:l<.42&&q>.15?6:h>170&&h<260&&q<.2&&l<.9?7:1;if(m===1&&q>.6&&l>.5)m=1.6;MURM.set(k,m)}if(m===1)return 1+(floor(hsh(s*7.3,s*1.9+.3)*10)%10)/10;return m},
// un volume de bâtiment : grande boîte droite, grosse tour ronde, ou pignon de la même couleur qu'un mur
mSd=k=>{let a=7;for(const c of String(k))a=(a*31+c.charCodeAt(0))%9973;return a/97},
murP=(g,col,rx,rz,sx,W)=>{if(g.userData.s||rx||rz||sx!==1)return 0;const p=g.parameters||{};if(g.type==='BoxGeometry'){if(p.height<2.05||p.width<1.9||p.depth<1.9)return 0;W.add(col);return murK(col,mSd(col))}if(g.type==='CylinderGeometry')return p.height>=2.9&&p.radiusTop>=1.7&&p.radiusTop<8&&p.radiusTop>p.radiusBottom*.72?murK(col,mSd(col)):0;return g.type==='ExtrudeGeometry'&&W.has(col)?murK(col,mSd(col)):0};
const tpl=parts=>{const A=[],WK=new Set;let AK=0;`);
r("g.applyMatrix4(M4);if(!g0.userData.s)g.computeVertexNormals();CO.set(col);","g.applyMatrix4(M4);if(!g0.userData.s)g.computeVertexNormals();const am=murP(g0,col,rx,rz,sx,WK);if(am)AK=1;CO.set(col);");
r("for(let j=0;j<3;j++)C.push(CO.r*255,CO.g*255,CO.b*255)}}return{n:P.length/3,","for(let j=0;j<3;j++){C.push(CO.r*255,CO.g*255,CO.b*255);A.push(am)}}}return{A:AK?new Float32Array(A):null,n:P.length/3,");
r("const mk=(parts,mt=MAT)=>{const t=tpl(parts),m=new T.Mesh(geom(t.n,t.P,t.Q,t.C),mt);","const geoA=(g,A)=>{if(A)g.setAttribute('mw',new T.BufferAttribute(A,1));return g},mk=(parts,mt=MAT)=>{const t=tpl(parts),m=new T.Mesh(geoA(geom(t.n,t.P,t.Q,t.C),t.A),mt);");
r("C.set(g.C,o);if(AUD&&mt===MAT)","C.set(g.C,o);if(g.A)(AM||(AM=new Float32Array(n))).set(g.A,o/3);if(AUD&&mt===MAT)");
r("const mrg=(L,mt=MAT)=>{const N0=[];","const mrg=(L,mt=MAT)=>{let AM=null;const N0=[];");
r("const m=new T.Mesh(geom(n,P,Q,C),mt);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;scene.add(m);const b=m.geometry.boundingSphere;cull(m,b.center.x,b.center.z,b.radius+560);return m};","const m=new T.Mesh(geoA(geom(n,P,Q,C),mt===MAT?AM:null),mt);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;scene.add(m);const b=m.geometry.boundingSphere;cull(m,b.center.x,b.center.z,b.radius+560);return m};");
r("g:geom(t.n,t.P,t.Q,t.C),l:geom(u.n,u.P,u.Q,u.C)}","g:geoA(geom(t.n,t.P,t.Q,t.C),t.A),l:geoA(geom(u.n,u.P,u.Q,u.C),u.A)}");
r("if(i%2===0||n<3)win(x,y,-d/2-.02,-1,0)}","if(i%2===0||n<3){const q=e?9:abs(x+w*.18);if(lo||q>1.12)win(x,y,-d/2-.02,-1,lo?0:q<1.6?2:1)}else if(!lo&&e)p.push([bx(.5,.7,.1),PANE,x,y+.1,-d/2-.02],[bx(.7,.1,.18),'#f3eee4',x,y-.3,-d/2-.05],[bx(.7,.12,.14),'#f3eee4',x,y+.5,-d/2-.03],...[-1,1].map(k=>[bx(.1,.7,.12),'#f3eee4',x+k*.3,y+.1,-d/2-.03]))}");
r(" if(o.an&&!o.at){const a=o.an,x=(w/2+1.7)*a;",` if(!lo){const T1=st==='alp'?'#d9cbb0':'#f3eee4',zb=-d/2-.03,y1=f>1?3.05:h-.2;p.push([bx(w+.1,.14,.1),qcF(st),0,y1,zb],[bx(.1,h,.1),'#8d8791',-w/2+.05,h/2,-d/2-.09],...[-1,1].flatMap(s=>[[bx(w+.06,.16,.14),T1,0,h-.1,s*(d/2+.04)]]));
  for(const k of[-1,1]){const x=k*(w/2+.03);if(f>1)p.push([bx(.1,.14,d+.1),qcF(st),x,2.98,0]);if(ph>2.2){const e=h+ph*.3;p.push([bx(.16,.1,1.1),T1,x,e-.5,0],[bx(.14,.12,1.05),T1,x,e+.5,0],[bx(.13,.9,.05),T1,x+k*.02,e,0],...[-1,1].map(q=>[bx(.12,.9,.1),T1,x,e,q*.45]));}else p.push([cy(.3,.3,.1,10),PANE,x,h+ph*.38,0,0,0,PI/2],[cy(.4,.4,.06,10),T1,x,h+ph*.38,0,0,0,PI/2]);if(o.an!==k||!o.at&&!o.an)for(let e=0;e<f;e++){const z=e%2?-d*.29:d*.29,y=e*2.65+1.65;if(d>6.5)p.push([bx(.1,.8,.55),PANE,x,y+.1,z],[bx(.2,.1,.85),T1,x,y-.35,z],[bx(.15,.12,.8),T1,x,y+.56,z],...[-1,1].map(q=>[bx(.13,.8,.1),T1,x,y+.1,z+q*.32]))}}
  if(o.an&&!(o.at>=2)){const a=o.an,g=!o.at,x=(w/2+1.7)*a+a*(1.8+.02),zz=g?-.3:-.1,Z=d-(g?1.2:.9),yb=1.45;for(const q of Z>4.8?[-1,1]:[0])p.push([bx(.1,.85,.75),PANE,x,yb+.1,zz+q*Z*.24],[bx(.2,.1,1.1),T1,x,yb-.38,zz+q*Z*.24],[bx(.15,.13,1.05),T1,x,yb+.6,zz+q*Z*.24],[bx(.13,.85,.05),T1,x+a*.02,yb+.1,zz+q*Z*.24],...[-1,1].map(j=>[bx(.12,.85,.1),T1,x,yb+.1,zz+q*Z*.24+j*.43]));const xb=(w/2+1.7)*a,z0=zz-Z/2-.03;p.push([bx(.95,2,.12),sh,xb-.6*a,1,z0],[bx(1.2,.14,.16),T1,xb-.6*a,2.07,z0],[bx(.75,.7,.1),PANE,xb+.85*a,1.55,z0],[bx(1.05,.1,.2),T1,xb+.85*a,1.15,z0-.03],[bx(1.05,.12,.15),T1,xb+.85*a,1.96,z0],[bx(3.66,.5,Z+.06),'#9d958b',xb,.05,zz])}}
 if(o.an&&!o.at){const a=o.an,x=(w/2+1.7)*a;`);
r("for(const k of[-1,1])p.push([bx(.46,1.350,.09),sh,","if(b<2)for(const k of[-1,1])p.push([bx(.46,1.350,.09),sh,");
r("const house=o=>{","const qcF=s=>s==='bret'?'#8f877c':s==='alp'?'#8a5a3c':s==='sud'?'#c9b183':'#efe7d8',house=o=>{");
// ---- murs des gros maillages : reconnus à la fabrication (verticaux, assez grands), et notés pour l'habillage
r("this.U=[]}\n q(a,b,c,d,n,k,u){CO.set(k);",`this.U=[]}
 q(a,b,c,d,n,k,u){if(n[1]===0&&(!u||u[4]===0)&&(!this.nm||k==='#2c2460')){const hh=max(c[1],d[1])-min(a[1],b[1]),ll=hypot(b[0]-a[0],b[2]-a[2]);if(k==='#2c2460'){const w=ll/2;u=[[-w,0],[w,0],[w,hh],[-w,hh],8.3,hsh(a[0]*.7+a[1],a[2]*.7)<.55?.9:.04]}else if(ll>1.5&&hh>.8&&max(abs(d[1]-a[1]),abs(c[1]-b[1]))>.75){const cx=this.cx,pr=cx!==undefined&&abs(cx-a[0])+abs(this.cz-a[2])<45,m0=murK(k,pr?cx*.37+this.cz*.11:.31),m=this.th<.36?(m0<1||m0>=5&&m0<7?m0:hh>1.6&&ll<4.2&&hh<4&&m0>1.95?6:0):m0;if(m){const w=u?abs(u[0][0]):0;u=u?[u[0],u[1],u[2],u[3],-m,w]:[[0,0],[0,0],[0,0],[0,0],-m,0];if(hh*ll>4&&ll>1.8&&hh>1.3&&!(this.th<1.5))(this.W||(this.W=[])).push(this.P.length/3,pr?cx:(a[0]+b[0])/2-n[0]*2,pr?this.cz:(a[2]+b[2])/2-n[2]*2,m)}}}CO.set(k);`);
r("scene.add(m);const b=m.geometry.boundingSphere;cull(m,b.center.x,b.center.z,b.radius+R);return m}}","scene.add(m);if(this.W)murR(m,this.W);const b=m.geometry.boundingSphere;cull(m,b.center.x,b.center.z,b.radius+R);return m}}");
r("const c=cos(ry),s=sin(ry),g=(a,e,f)=>[x+a*c+f*s,y+e,z+f*c-a*s],nn=(a,f)=>[a*c+f*s,0,f*c-a*s],W=w/2,E=d/2;for(const [a0,","const c=cos(ry),s=sin(ry),g=(a,e,f)=>[x+a*c+f*s,y+e,z+f*c-a*s],nn=(a,f)=>[a*c+f*s,0,f*c-a*s],W=w/2,E=d/2;this.th=min(w,d);for(const [a0,");
r("h-bt],st,sd]);if(rf)this.q(g(-W,h,E),g(W,h,E),g(W,h,-E),g(-W,h,-E),[0,1,0],rf)}","h-bt],st,sd]);this.th=9;if(rf)this.q(g(-W,h,E),g(W,h,E),g(W,h,-E),g(-W,h,-E),[0,1,0],rf)}");
r("const LRP=(V,x,y,z,ry)=>{","const LRP=(V,x,y,z,ry)=>{V.cx=x;V.cz=z;");
// pas de fenêtre posée sur les grandes portes de grange
r("mzF(M,F,W,E,{","mzF(M,F.filter(f=>o.sh||f[3]!==0||f[1]>2.4||!({jur:3,eng:2.3,lac:q(13)<.6?1.7:0}[rg])||abs(f[0]-(da>0?-1:1)*W*(rg==='lac'?.55:.42))>{jur:3,eng:2.3,lac:1.7}[rg]/2+.75),W,E,{");
// péniches : pas de maçonnerie sur une coque
r("[k%4];L.b(0,-.5,-1,3.4,1.5,13,c,'#8a6a4a');","[k%4];V.nm=1;L.b(0,-.5,-1,3.4,1.5,13,c,'#8a6a4a');");
r("if(!M)obox(x,z,3.4,13,a,y+1.1,0,'sol')};","V.nm=0;if(!M)obox(x,z,3.4,13,a,y+1.1,0,'sol')};");
// la rosace de l'abbaye était posée à plat dans le mur
r("V.re(...L.w(-14,9.2,19.15),[[1.5,0],[1.5,.1],[.02,.12]],'#5a7fae',14);","cD(L,0,-14,9.2,19.05,1.95,'#c4b795',18);cD(L,0,-14,9.2,19.08,1.6,'#2c2460',18);for(let i=0;i<6;i++){const a=i*PI/3;cD(L,0,-14+cos(a)*1.02,9.2+sin(a)*1.02,19.12,.42,i%2?'#5a7fae':'#8fb3cf',10)}cD(L,0,-14,9.2,19.13,.34,K1,10);");
// le dessous des toits à quatre pentes : on ne voit plus le ciel entre le mur et l'avancée
r("const [p,q]=r>=r2?[L,R]:[L,R];if(r>=r2){","if(ov>.25&&!this.nm)this.q(D1,C1,B1,A,[0,-1,0],'#6b5444');if(r>=r2){");
// ---- à l'approche
r("mkDet=c=>{const V=new VB;for(const f of c.f)f(V);","mkDet=c=>{const V=new VB;for(const f of c.f)f(V);if(NG()>1&&c.W)try{habM(c,V)}catch(e){if(self.G)console.log('habM',e.stack)}");
r("const lodDet=(x,z,all)=>{","const lodDet=(x,z,all)=>{U.mNq.value=NG();if(mur2!==NG()>1){mur2=NG()>1;for(const c of DTL.values())if(c.W&&c.m){scene.remove(c.m);c.m.geometry.dispose();c.m=null}}");
r("/* pièces de façade */",HAB+'/* pièces de façade */');
};
