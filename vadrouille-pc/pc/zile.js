// L'île agrandie de 80 % : passe en dernier, quand tout le reste du jeu PC est assemblé
const fs=require('fs'),path=require('path'),decale=require('./ile/decale.js'),{X}=decale,lire=f=>fs.readFileSync(path.join(__dirname,'ile',f),'utf8');
module.exports=({r:R0,page})=>{
let h=page();const h0=h;
const r=(a,b,n=1)=>{const c=h.split(a).length-1;if(c!==n)throw Error(c+' fois (attendu '+n+') : '+a.slice(0,110));h=h.split(a).join(b)};
const rx=(a,b,n)=>{let c=0;h=h.replace(a,(...m)=>{c++;return typeof b==='function'?b(...m):b.replace(/\$(\d)/g,(_,i)=>m[i])});if(c!==n)throw Error(c+' fois (attendu '+n+') : '+a)};
const bloc=(a,z,f)=>{const i=h.indexOf(a),j=h.indexOf(z,i+1);if(i<0||j<0)throw Error('bloc '+a+' … '+z);h=h.slice(0,i)+f(h.slice(i,j))+h.slice(j)};
const P='\u0001',prot=s=>s.replace(/\d{3,}/g,d=>d[0]+P+d.slice(1)),fx=(a,b,n=1)=>r(a,prot(b),n);
const FER='/* ---------- Chemin de fer',DEM='/* ---------- Démarrage';
// ---- 1. positions que la règle générale ne sait pas lire ----
fx('CUM=[2400,2400,3400,5200]','CUM=[2400,2400,3400,5200]');
fx('seek(5080,5780,0,','seek(12280,5780,0,');fx('re(5600+cos(a)*860','re(12800+cos(a)*860');rx(/return\[5600([+-])/g,(m,s)=>prot('return[12800')+s,2);
fx('x=4160+rn()*1560','x=11360+rn()*1560');fx('x=nu?2100+rn()*5e3:4160+','x=nu?9300+rn()*5e3:11360+');fx('x=nu?2100+rn()*5e3:4330+','x=nu?9300+rn()*5e3:11530+');
fx('S0[0]-3468','S0[0]-10668');fx('(3470+S0[0])','(10670+S0[0])');fx('let u=3472;u<3582','let u=10672;u<10782');fx('let u=3474;u<3580','let u=10674;u<10780');fx('min(3580,u+9)','min(10780,u+9)');fx('[3500,3530,3560]','[10700,10730,10760]');
fx('const x=1668,z=258','const x=8868,z=258');fx('X=6510,Z=425','X=13710,Z=425');fx('x=6090+a*5','x=13290+a*5');
fx('i=floor((4980-O)/D);i<(6340-O)/D','i=floor((12180-O)/D);i<(13540-O)/D');fx('i=floor((4570-O)/D);i<=(5124-O)/D','i=floor((11770-O)/D);i<=(12324-O)/D');
fx('x0>6070','x0>13270');fx('X=6165+a','X=13365+a');fx('x=5030+rn()*1250','x=12230+rn()*1250');
fx('row(640,3160,4,2);row(3580,3620,4,2);row(3730,3880,4,2);row(7330,7640,3,1);row(4560,4580,4,1)','row(640,1080,4,2);row(8280,10360,4,2);row(10780,10820,4,2);row(10930,11080,4,2);row(14530,14840,3,1);row(11760,11780,4,1)');
fx('x=e?6140+rn()*1900:3180+','x=e?13340+rn()*1900:10380+');fx('hypot(v.x,v.z)<2300','(gD(v.x)?1e4:hypot(fX(v.x),v.z))<2300');
fx("3640-A('palais').x","10840-A('palais').x");fx('zx===5130','zx===12330',2);fx('zx===7560','zx===14760');
fx('lim=[-3800,7800];nx=clamp(nx,...lim);nz=clamp(nz,...lim)','lim=[-4600,19000],liz=[-4600,9600];nx=clamp(nx,...lim);nz=clamp(nz,...liz)');
fx("2600,1500,150],['#f2d27a'","9800,1500,150],['#f2d27a'");fx('4300,900,210]','11500,900,210]');fx('R1=[[5480,7430','R1=[[12680,7430');fx('],[3580,7380','],[10780,7380');
// tirages au sort sur toute l'île : les anciens tirages gardent leur place
fx('x=-1500+rn()*9300,z=-1000+rn()*7300','x=gX(-1500+rn()*9300),z=-1000+rn()*7300');fx('x=-1400+rn()*4400','x=gX(-1400+rn()*4400)');fx('x=-1450+rn()*4500','x=gX(-1450+rn()*4500)');
fx('x=nd?3980+rn()*3500:-1500+rn()*9280','x=gX(nd?3980+rn()*3500:-1500+rn()*9280)');fx('x=-1300+rn()*9e3,z=4100','x=gX(-1300+rn()*9e3),z=4100');
fx('x=o?(rn()-.5)*3700:-1200+rn()*9180','x=o?(rn()-.5)*3700:-1200+rn()*16400');fx('x=o?(rn()-.5)*3600:-1400+rn()*9380','x=o?(rn()-.5)*3600:-1400+rn()*16600');fx('g<9e3&&nf<90','g<2e4&&nf<180');fx('g<9e3&&(ns<40||nc<34)','g<2e4&&(ns<84||nc<76)');fx('ns<(o?9:40)','ns<(o?9:84)');fx('nc<(o?6:34)','nc<(o?6:76)');
fx('x=b?p[0]:-1400+r()*9480,z=b?p[1]:-1100+r()*8080;','x=b?p[0]:SH.length<340?gX(-1400+r()*9480):1200+r()*7e3,z=b?p[1]:-1100+r()*8080;if(SH.length>=340&&!gD(x))continue;');fx('SH.length<340&&g<6e4','SH.length<560&&g<12e4');
fx('const x=nX(old?-1900+q()*3700:-1500+q()*7600)','const x=gX(nX(old?-1900+q()*3700:-1500+q()*7600))');
fx('gz<6780;gz+=cel1)for(let gx=-1700;gx<8080','gz<6780;gz+=cel1)for(let gx=-1700;gx<15280');fx('gz<6830;gz+=c2)for(let gx=-1700;gx<8130','gz<6830;gz+=c2)for(let gx=-1700;gx<15330');
fx('j<667;j++)for(let i=0;i<765;i++){const x=-2250+','j<667;j++)for(let i=0;i<1280;i++){const x=-2250+');
fx('let c=-26;c<86;c++','let c=-26;c<150;c++');fx('r=floor(-4800/PRH)','r=floor(-7300/PRH)');
fx('const cx=3400,cz=2700','const cx=7000,cz=2700');
// ---- 2. chaque position écrite en dur rejoint la moitié est ----
{const i=h.indexOf(FER),j=h.indexOf(DEM);if(i<0||j<0)throw Error('repères');let t=h.slice(i,j),L=t.split('\n');const de=s=>{const k=L.findIndex(l=>l.includes(s));if(k<0)throw Error('repère '+s);return k};
 const A=[[de('const champN='),de('const PSL=')-1],[de('La côte ouest : monuments, plages'),de('if(c.x>-560||c.z<1200||c.z>6780)')]];
 t=decale(t,null,(l,n)=>A.some(([a,b])=>n>=a&&n<=b));h=h.slice(0,i)+t+h.slice(j)}
r('[x,z,r,h]=[3700,220,64,44]','[x,z,r,h]=[10900,220,64,44]');
h=h.split(P).join('');
// ---- 3. une grille plus large que haute ----
const O=3120,NX=5161,NZ=2801;
r('N=2681,D=4,O=-2320,W2=10720,XM=8400,',`N=${NX},NRW=${NZ},D=4,O=-${O},W2=${(NX-1)*4},WB=${(NZ-1)*4},XM=${(NX-1)*4-O},ZM=${(NZ-1)*4-O},`);
rx(/(?<![\w.$])N\*N(?!\w)/g,'N*NRW',23);rx(/N\*NRW-N(?!\w)/g,'N*NRW-N',2);
rx(/clamp\(round\(\((P\[i\]\.|p\.|)z-O\)\/D\),0,N-1\)\*N/g,'clamp(round(($1z-O)/D),0,NRW-1)*N',4);r('B[clamp(j+s2+v,0,N-1)*N','B[clamp(j+s2+v,0,NRW-1)*N');r('G[clamp(j*st+v*2,0,N-1)*N','G[clamp(j*st+v*2,0,NRW-1)*N');r('clamp(j,0,N-1)*N+','clamp(j,0,NRW-1)*N+');
r('G[min(N-1,j*s)*N','G[min(NRW-1,j*s)*N');r('G[min(N-1,j*4)*N','G[min(NRW-1,j*4)*N');r('i>=N-1||j>=N-1','i>=N-1||j>=NRW-1');r('u>=N-1||v>=N-1','u>=N-1||v>=NRW-1');r('j<=min(N-1,b+bw)','j<=min(NRW-1,b+bw)');r('W3=min(j,N-2)','W3=min(j,NRW-2)');r('i>N-2||j>N-2','i>N-2||j>NRW-2');r('i>=N||j>=N)','i>=N||j>=NRW)');r('v=clamp((z-O)/D,0,N-1.001)','v=clamp((z-O)/D,0,NRW-1.001)');
rx(/(let j=0,k=0;)j<N;/g,'$1j<NRW;',4);r('for(let j=floor((5030-O)/D);j<N;','for(let j=floor((5030-O)/D);j<NRW;');r('for(let j=8;j<N-8;','for(let j=8;j<NRW-8;');
r('(k%N>180&&k>N*700||k%N<820)','(k%N>380&&k>N*900||k%N<1020)');
bloc('const buildTiles=','\n',t=>t.replace('j<67','j<70').replace('i<67','i<129'));
bloc('const buildFar=','const lodTiles=',t=>{const e=(a,b)=>{const c=t.split(a).length-1;if(!c)throw Error('far '+a);t=t.split(a).join(b)};
 e('n=(N-1)/st,W=n+1,P=new Float32Array(W*W*3)','n=(N-1)/st,W=n+1,WZ=(NRW-1)/st+1,P=new Float32Array(W*WZ*3)');e('for(let j=0;j<W;j++)for(let i=0;i<W;i++){let a=0','for(let j=0;j<WZ;j++)for(let i=0;i<W;i++){let a=0');e('for(let j=0;j<n;j++)for(let i=0;i<n;i++)','for(let j=0;j<WZ-1;j++)for(let i=0;i<n;i++)');e('new Int8Array(W*W*3)','new Int8Array(W*WZ*3)');
 e('M=(N-1)/2+1|0,Q=new Uint8Array(M*M*2)','M=(N-1)/2+1|0,MZ=(NRW-1)/2+1|0,Q=new Uint8Array(M*MZ*2)');e('j<N-1?(G','j<NRW-1?(G');e('new Uint8Array(C.buffer),N,N,','new Uint8Array(C.buffer),N,NRW,');e('DataTexture(Q,M,M,','DataTexture(Q,M,MZ,');return t});
r('new T.DataTexture(d,N,N,T.RedFormat,T.HalfFloatType)','new T.DataTexture(d,N,NRW,T.RedFormat,T.HalfFloatType)');
// carte du calme de l'eau : 32 m par case
bloc(' expo=()=>{','const EAUF=',t=>{const nx=(NX-1)/8+1,nz=(NZ-1)/8+1,e=(a,b)=>{if(!t.includes(a))throw Error('expo '+a);t=t.split(a).join(b)};
 e('const n=336,E1=new Uint8Array(n*n)',`const n=${nx},m9=${nz},E1=new Uint8Array(n*m9)`);e('i<n&&j<n','i<n&&j<m9');e('for(let i=0;i<n;i++)for(const [a,b] of[[i,0],[i,n-1],[0,i],[n-1,i]])if(ok(a,b)','for(let i=0;i<n;i++)for(const [a,b] of[[i,0],[i,m9-1],[0,i],[n-1,i]])if(ok(a,b)');e('for(let j=0;j<n;j++)','for(let j=0;j<m9;j++)');e('D1=new Uint8Array(n*n)','D1=new Uint8Array(n*m9)');e('clamp(j+a,0,n-1)*n','clamp(j+a,0,m9-1)*n');e('DataTexture(D1,n,n,','DataTexture(D1,n,m9,');return t});
r('(p+2320.)/10720.*(2680./2681.)+.5/2681.',`(p+${O}.)/vec2(${(NX-1)*4}.,${(NZ-1)*4}.)*vec2(${NX-1}./${NX}.,${NZ-1}./${NZ}.)+.5/vec2(${NX}.,${NZ}.)`);
r('(wp.xz+2320.)/10720.*(2680./2681.)+.5/2681.',`(wp.xz+${O}.)/vec2(${(NX-1)*4}.,${(NZ-1)*4}.)*vec2(${NX-1}./${NX}.,${NZ-1}./${NZ}.)+.5/vec2(${NX}.,${NZ}.)`);
r('(w.xz+2320.)/10720.*(335./336.)+.5/336.',`(w.xz+${O}.)/vec2(${(NX-1)*4}.,${(NZ-1)*4}.)*vec2(645./646.,350./351.)+.5/vec2(646.,351.)`);
r('(o+2320.)*.25',`(o+${O}.)*.25`);
// ombres du relief : 16 m par case
r('const M=671,S=16,h=new Float32Array(M*M),q=new Uint8Array(M*M*4)',`const M=${(NX-1)/4+1},MZ=${(NZ-1)/4+1},S=16,h=new Float32Array(M*MZ),q=new Uint8Array(M*MZ*4)`);
bloc('const mkOmb=','const x=new T.DataTexture(q,M,M)',t=>t.replace(/j<M;j/g,'j<MZ;j').replace('c>=M)','c>=MZ)'));r('new T.DataTexture(q,M,M)','new T.DataTexture(q,M,MZ)');
r('(wp.xz+2328.)/10736.',`(wp.xz+${O+8}.)/vec2(${NX*4+12}.,${NZ*4+12}.)`);r('(wp.xz+2322.)/10724.',`(wp.xz+${O+2}.)/vec2(${NX*4}.,${NZ*4}.)`);
// paniers de dessins et semis d'herbes
r('floor((x+2320)/320)*64+floor((z+2320)/320)',`floor((x+${O})/320)*64+floor((z+${O})/320)`);rx(/floor\(\((e\[1\]|x|r\.x)\+2320\)\/RG\)\*200\+floor\(\((e\[2\]|z|r\.z)\+2320\)\/RG\)/g,`floor(($1+${O})/RG)*512+floor(($2+${O})/RG)`,3);
r('for(let j=0;j<96;j++)for(let i=0;i<107;i++){const x=-2270+i*RG,z=-2270+j*RG',`for(let j=0;j<112;j++)for(let i=0;i<206;i++){const x=${50-O}+i*RG,z=${50-O}+j*RG`);
r('new Uint8Array(1341*1341)','new Uint8Array(1401*2581)');r('j<=min(1340,','j<=min(1400,');r('i<=min(1340,','i<=min(2580,');r('OQ[j*1341+i]','OQ[j*2581+i]');r('OQ[floor((z-O)/8)*1341','OQ[floor((z-O)/8)*2581');
// bateaux : cases de navigation de 40 m
r('const s=40,n=216,ok=new Uint8Array(n*n);for(let j=0;j<n;j++)',`const s=40,n=516,nz=280,ok=new Uint8Array(n*nz);for(let j=0;j<nz;j++)`);r('NVG={s,n,ok}','NVG={s,n,nz,ok}');r('NVG.ok[clamp(j,0,215)*216+clamp(i,0,215)]','NVG.ok[clamp(j,0,279)*516+clamp(i,0,515)]');r('z=O+60+rn()*(W2-120)','z=O+60+rn()*(WB-120)');
// limites et carte
r('Z>XM-60','Z>ZM-60');r('z>XM-20','z>ZM-20');r('z>XM-8','z>ZM-8');r('z=clamp(z,O+20,XM-20)','z=clamp(z,O+20,ZM-20)');r('P.z=clamp(PZ[1],O+8,XM-8)','P.z=clamp(PZ[1],O+8,ZM-8)');
bloc('const mapClamp=','\n',t=>t.replace(/const v=W2\/MV\.s/,'const v=WB/MV.s').replace('MV.z=clamp(MV.z,O,O+W2-v)','MV.z=clamp(MV.z,O,O+WB-v)').replace(/([ab])\*W2\/MV\.s/g,'$1*WB/MV.s'));
r('m0=W2/MV.s*','m0=WB/MV.s*',2);r('*W2/MV.s;MV.z-=(p[1]-o[1])*W2/MV.s','*WB/MV.s;MV.z-=(p[1]-o[1])*WB/MV.s');r('(v-O)/W2*s','(v-O)/WB*s');r('k=MV.s*S1/W2','k=MV.s*S1/WB',2);r('MV.x=P.x-W2*MA/2','MV.x=P.x-WB*MA/2');r('r=W2/MV.s*.045','r=WB/MV.s*.045');r('MV.x=p.x-W2/s*MA/2;MV.z=p.z-W2/s/2','MV.x=p.x-WB/s*MA/2;MV.z=p.z-WB/s/2');
r('mapC.width=mapC.height=N;','mapC.width=N;mapC.height=NRW;');r('x.createImageData(N,N)','x.createImageData(N,NRW)');r('{const k=N/s;','{const k=NRW/s;');rx(/X\(O\),Y\(O\),N\*D\*k,N\*D\*k/g,'X(O),Y(O),N*D*k,NRW*D*k',2);
// ---- 4. la seconde ouverture : l'ancien monde parle ses propres coordonnées ----
const NOM='cityD|cityR|cityY|CTY|fwN|NRD|ALZ|LRZ|SAV|LGN|MIA|bassD|eS|eC|ecG|JUR|baseT|bioT',re9=new RegExp('(?<![\\w.$\'"])('+NOM+')(?![\\w\'":])','g');
{const i=h.indexOf(FER);let a=h.slice(0,i).split('\n').map(l=>l.startsWith('const TERRE=')?l:l.replace(re9,'$11')).join('\n');h=a+lire('terres.txt')+h.slice(i)}

r("const n=P.length,D1=P.map((p,i)=>{const q=P[(i+1)%n]","{for(let i=P.length-(c?0:1);i-->0;){const a=P[i],b=P[(i+1)%P.length];if(a.v2||b.v2)continue;const q=passe2(a,b);if(q.length)P.splice(i+1,0,...q.map(p=>Object.assign([p[0],p[1],null],{v2:1})))}for(const p of P)if(!p.v2)p[0]=gX(p[0])}\n const n=P.length,D1=P.map((p,i)=>{const q=P[(i+1)%n]");
r('return RR.p0?[nX(q.x),nZ(q.z)]:[q.x,q.z]','return RR.p0?[gX(nX(q.x)),nZ(q.z)]:[q.x,q.z]');
r('o.push(new T.Vector3(q[0],0,q[1]))});return o}','o.push(new T.Vector3(q[0],0,q[1]))});const o2=[];o.forEach((e,i)=>{const l=o[i-1];if(l&&l.x<=VX!==e.x<=VX){const f=e.z>2500?CSV:CNV,s=[];for(let x=VX+20;x<VE-10;x+=40)s.push(new T.Vector3(x,0,f(x)));o2.push(...l.x>e.x?s.reverse():s)}o2.push(new T.Vector3(gX(e.x),0,e.z))});return o2}');
r('o.mg=1}if(!(o.w>4))','o.mg=1}if(o.w>4&&o.w<9&&isFinite(o.x))o.x=gX(o.x);if(!(o.w>4))');r('o.w=8;S=','o.w=9;S=');r('({v:1,w:8,','({v:1,w:9,');
r('voies=()=>{for(const v of VOIE){','voies=()=>{for(const v of VOIE){for(const g of v.g)g[1]=gX(g[1]);');
rx(/DataTexture\(A,N,N,T\.RedFormat\)/g,'DataTexture(A,N,NRW,T.RedFormat)',1);
// sols nouveaux : 35 calcaire blond, 36 pelouse des volcans, 37 roche claire des gorges, 38 garrigue sèche
r('.76,.76,.76,.76,.86,.76,.76];','.76,.76,.76,.76,.86,.76,.76,.80,.70,.80,.72,.80,.62,.72];');r("['#97914f','#97785c']].map(p=>p.map(c=>{const q=new T.Color(c)","['#97914f','#97785c'],['#b8bb7c','#e6cb96'],['#93b862','#7b8a55'],['#d0c6a8','#d6cdbb'],['#c2b67f','#d3c4a2'],['#a6aa6c','#d58f74'],['#dd9d82','#d28b70'],['#c6bba8','#a99e8b']].map(p=>p.map(c=>{const q=new T.Color(c)");
r('V=VEG[b]','V=VEG[BA9(b)]');r('p=PR[b],','p=PR[BA9(b)],');rx(/K\[b\]\[floor\(k\*K\[b\]\.length\)\]/g,'K[BA9(b)][floor(k*K[BA9(b)].length)]',1);r('L=by[b]','L=by[BA9(b)]');r('L=TY[b]','L=TY[BA9(b)]');r('L=ST[near(B,x,z)]','L=ST[BA9(near(B,x,z))]');r('E=PLU[b]','E=PLU[BA9(b)]');r('!PLU[b]&&','!PLU[BA9(b)]&&');r('let b=near(B,x,z),h=lid','let b=BA9(near(B,x,z)),h=lid');
r('c.p=decL(c.p.map(q=>[...q]))','c.p=decL(c.p.map(q=>[...q])).map(q=>[gX(q[0]),q[1]])');r('if((B[k]===7||B[k]===0&&hsh','if(!gD(O+i*D)&&(B[k]===7||B[k]===0&&hsh');
// ---- 5. ponts et façons de bâtir ----
r('if(!FL[b]||h<1.2)return R9;','if(!FL[b]||h<1.2||PTK.has(k))return R9;');
r('terril();torrents();voies();bords(BST);','terril();torrents();voies();pontsV();bords(BST);');r('buildRails();buildJ();','buildRails();pontsB();buildJ();');
bloc('const buildDetails=()=>','{',t=>lire('ponts.txt')+t);
{const i=h.indexOf('/* ---------- Trois cathédrales');h=h.slice(0,i)+lire('styles.txt')+h.slice(i)}
r("ceris:.6,mirab:.6,","ceris:.6,mirab:.6,pommi:.6,");r("mirab:{leaf:[.3,.48,.14],p:round2('#7fa552','#e8c04a',2.700,1.600)},","mirab:{leaf:[.3,.48,.14],p:round2('#7fa552','#e8c04a',2.700,1.600)},pommi:{leaf:[.32,.5,.16],p:round2('#86ad58','#d5493a',2.500,1.650)},");
r(",mirab:()=>",",pommi:()=>[[cy(.18,.3,1.6,5),'#6f5a48',0,.75,0],[ic(1.5,1),'#86ad58',0,2.55,0,0,0,0,1.15,.8,1.15],[ic(1,1),'#97bd66',-.8,2.9,.4],...[0,1,2,3,4,5,6,7,8,9].map(i=>[ic(.14),'#d5493a',cos(i*2.4)*1.55,2.1+(i%4)*.32,sin(i*2.4)*1.55])],mirab:()=>");
r("jur:church(","nor:church('#efe3cb','#59636f',15,14),loi:church('#f6efdf','#56627a',17,14),auv:church('#6b6668','#7b4a3a',11,13),per:church('#e8cf9c','#7b5440',12,13),ver:church('#ecd2a2','#bd6f4c',4,13),malo:church('#c6bba8','#66707d',6,15),cor:church('#e6bfa2','#b5623f',4,17),jur:church(");
r("PAK={","PAK={nor:['#cdbda0','#b9a88c','#a8573f'],loi:['#ece0c6','#dccfb2','#b9b3a6'],auv:['#8f8a88','#7b7675','#a8a19b'],per:['#ead3a2','#d9bf8a','#c6a974'],ver:['#ecd9b4','#dcc496','#c98a68'],malo:['#cabfab','#b9ae9b','#a59b89'],cor:['#d9c0a6','#c9ab92','#b98a72'],");
r("T0={sud:","T0={nor:'pommi',loi:'platane',auv:'rond',per:'platane',ver:'platane',cor:'pinpar',malo:'platane',sud:");
// ---- 6. villages du milieu ----
r(',{n:"Lacanelle",',',{n:"Honfleurette",s:"nor",x:2421,z:WZ(2421,-997),c:15},{n:"Beuvronne",s:"nor",x:3396,z:WZ(3396,-671),c:0},{n:"Camembrey",s:"nor",x:4758,z:WZ(4758,-1029),c:15},{n:"Étretal",s:"nor",x:5423,z:WZ(5423,-1172),c:15},{n:"Lisiette",s:"nor",x:6532,z:WZ(6532,507),c:4},{n:"Pont-Audacieux",s:"nor",x:4104,z:WZ(4104,428),c:4},{n:"Amboiselle",s:"loi",x:2615,z:WZ(2615,1130),c:0},{n:"Chenonval",s:"loi",x:4494,z:WZ(4494,1859),c:0},{n:"Saumurette",s:"loi",x:6260,z:WZ(6260,1307),c:0},{n:"Salersac",s:"auv",x:3959,z:WZ(3959,3058),c:0},{n:"Orcival-le-Haut",s:"auv",x:2041,z:WZ(2041,3051),c:0},{n:"Bessières",s:"auv",x:5469,z:WZ(5469,3081),c:0},{n:"Murolet",s:"auv",x:6994,z:WZ(6994,3059),c:0},{n:"Beynague",s:"per",x:2657,z:WZ(2657,4636),c:43},{n:"Roquegeac",s:"per",x:2736,z:WZ(2736,5281),c:40},{n:"Sarladou",s:"per",x:4231,z:WZ(4231,4686),c:43},{n:"Dommefort",s:"per",x:1901,z:WZ(1901,5545),c:92},{n:"Moustière",s:"ver",x:5742,z:WZ(5742,5396),c:95},{n:"Rougonne",s:"ver",x:6920,z:WZ(6920,4832),c:95},{n:"Sainte-Cigale",s:"ver",x:7516,z:WZ(7516,5674),c:40},{n:"Aiguevive",s:"ver",x:5040,z:WZ(5040,6257),c:41},{n:"Saint-Marlo",s:"malo",x:-1960,z:-1120,c:97},{n:"Portu-Rosu",s:"cor",x:15540,z:3508,c:99},{n:"Santa-Rena",s:"cor",x:15600,z:4655,c:98},{n:"Pianella",s:"cor",x:16120,z:3402,c:98},{n:"Lacanelle",');
r('const Q={"Les Tuiles":','const Q={"Honfleurette":[5,6,2],"Beuvronne":[7,0,1],"Camembrey":[9,8,3],"Étretal":[8,5,0],"Lisiette":[6,1,4],"Pont-Audacieux":[4,7,5],"Amboiselle":[10,0,1],"Chenonval":[7,3,2],"Saumurette":[8,1,0],"Salersac":[9,4,3],"Orcival-le-Haut":[6,9,4],"Bessières":[5,5,5],"Murolet":[8,7,2],"Beynague":[6,12,1],"Roquegeac":[7,11,3],"Sarladou":[10,1,0],"Dommefort":[8,4,2],"Moustière":[9,0,4],"Rougonne":[6,10,5],"Sainte-Cigale":[7,8,1],"Aiguevive":[8,2,3],"Portu-Rosu":[6,9,1],"Saint-Marlo":[7,5,2],"Santa-Rena":[7,4,0],"Pianella":[6,8,2],"Les Tuiles":');
// ---- 7. lieux ----
bloc('const buildDetails=()=>','{',t=>lire('lieux.txt')+t);r('const buildDetails=()=>{mkPVI();','const buildDetails=()=>{mkPVI();lieuxV();');
// ---- 8. gares et autobus du milieu ----
// la rue de Montclair a glissé de quelques mètres : ses deux arrêts la suivent
r('["Montclair",808.7,510.7,-1.734,3.05,0,0]','["Montclair",808.7,506.8,-1.734,3.05,0,0]');r('["Montclair",811.6,516.1,1.408,3.05,0,0]','["Montclair",811.6,507.4,1.408,3.05,0,0]');
{const B9=[["Honfleurette",2367.1,-1157.3,1.944,3.05,0,0],["Camembrey",4677.3,-1526.7,1.72,3.05,0,0],["Étretal",5431.1,-1824.1,1.667,3.05,0,0],["Lisiette",6548.3,114.4,1.889,3.05,0,0],["Saumurette",6271.7,1055.1,-1.385,3.05,0,0],["Chenonval",4499.8,1992.4,-1.186,3.05,0,0],["Amboiselle",2606.3,1315.1,1.03,3.05,0,0],["Pont-Audacieux",4113.8,516.2,1.493,3.05,0,0],["Beuvronne",3388.2,-878.7,-1.202,3.05,0,0],["Orcival-le-Haut",2059.4,3216.8,1.043,3.05,0,0],["Salersac",4039.8,3320,1.502,3.05,0,0],["Bessières",5520.8,3316.8,1.866,3.05,0,0],["Murolet",7005,3006.3,-1.286,3.05,0,0],["Sarladou",4217,5048.6,-1.012,3.05,0,0],["Roquegeac",2660.8,5642.5,-1.835,3.05,0,0],["Beynague",2687.7,4945.7,-1.898,3.05,0,0],["Dommefort",1903.3,5780.1,-0.158,3.05,0,0],["Moustière",5723.5,5566.5,2.944,3.05,0,0],["Rougonne",6934.3,5049.7,1.578,3.05,0,0],["Sainte-Cigale",7510.5,5788,-1.038,3.05,0,0],["Aiguevive",5031.5,6677.6,-1.275,3.05,0,0],["Roquegeac",2660.8,5642.5,-1.835,3.05,0,0],["Sarladou",4217,5048.6,2.13,3.05,0,0],["Cap-Levant",14959.8,3920,2.34,3.05,0,0],["Pianella",16102.8,3424.6,2.506,3.05,0,0],["Les Calanques",16264.9,3181.5,2.471,3.05,0,0],["La Citadelle",16371.7,4192.5,-0.755,3.05,0,0],["Santa-Rena",15607.8,4654.7,-1.369,3.05,0,0],["Roque-Haute",-1339.5,-934.6,-0.532,3.05,0,0],["Saint-Marlo",-1961.5,-1121.7,-2.404,3.05,0,0],["La Ville close",-2328.2,-1230.1,-0.268,3.05,0,0],["Tour Solidor",-2321.2,-707.6,0.501,3.05,0,0]],L9=[["11","Normandie et Loire","#5a8f3c",[0,1,2,3,4,5,6,7,8],6],["12","Volcans et rivière","#4a4a52",[9,10,11,12,13,14,15,16],4],["13","Gorges et falaises","#8f6bb8",[17,18,19,20,21,22],2],["14","Tour de la presqu’île","#c2553f",[23,24,25,26,27],2],["15","Remparts et corsaires","#2f6f96",[28,29,30,31],2]];r(/\]\.map\(\(s,i\)=>\{const ux=sin\(s\[3\]\)/.exec(h)[0],','+B9.map(e=>JSON.stringify(e)).join()+'].map((s,i)=>{const ux=sin(s[3])');
const i=h.indexOf('BLI=[['),j=h.indexOf(']];',i),k=h.slice(h.indexOf('BSI=[['),i).split('].map((s,i)=>')[0].match(/\],\[/g).length+1-B9.length;h=h.slice(0,j)+'],'+L9.map(l=>JSON.stringify([l[0],l[1],l[2],l[3].map(q=>q+k),l[4]])).join()+h.slice(j+1)}
r('voies=()=>{for(const v of VOIE){for(const g of v.g)g[1]=gX(g[1]);','voies=()=>{for(const [vi,...g] of [[0,"Sainte-Cigale",7557,5958,-1],[0,"Aiguevive",4938,6165,1],[0,"Roquegeac",3425,6211,1],[0,"Beuvronne",3359,-648,1],[0,"Camembrey",5035,-1065,1],[1,"Amboiselle",2973,1067,1],[1,"Pont-Audacieux",4367,862,1],[1,"Saumurette",6043,626,1],[2,"Sarladou",3958,4421,-1],[2,"Bessières",5583,4033,-1]])VOIE[vi].g.push([...g,1]);for(const v of VOIE){for(const g of v.g)if(!g[4])g[1]=gX(g[1]);');
r('zone=p=>','zone=p=>gD(p.x)?["","Normandie","Val de Loire","Volcans d’Auvergne","Périgord","Gorges du Verdon"][payV(p.x,p.z)]:');
// ---- 9. la presqu'île ----
bloc('const buildDetails=()=>','{',t=>lire('presqu.txt')+t);r('buildDetails=()=>{mkPVI();lieuxV();','buildDetails=()=>{mkPVI();lieuxV();presquV();');
r('for(const f of PORTF)f();','for(const f of PORTF)f();marineV();');
r("voies=()=>{for(const [vi,","voies=()=>{VOIE.push({n:'Presqu’île',c:0,g:[['Portella',15262,4030,1,1],['Santa-Rena',15850,4345,-1,1],['La Citadelle',16330,4000,1,1],['Capu Rosu',16610,2985,1,1]],q:[[15130,4010],[15262,4030],[15400,4075],[15540,4390],[15700,4390],[15850,4345],[16000,4330],[16130,4240],[16240,4110],[16330,4000],[16430,3870],[16540,3740],[16630,3590],[16690,3420],[16710,3260],[16690,3110],[16610,2985],[16540,2935]].map(p=>[p[0]-GV,p[1]])});VOIE.push({n:'Remparts',c:0,g:[['Roque-Haute Bourg',-1432,-918,1,1],['Saint-Marlo',-2111,-1030,1,1]],q:[[-1400,-1000],[-1425,-935],[-1465,-850],[-1510,-770],[-1570,-705],[-1660,-672],[-1780,-690],[-1900,-755],[-2000,-830],[-2075,-915],[-2108,-1000],[-2113,-1060],[-2113,-1125]]});for(const [vi,");
r("'#cf231c'],LNOM","'#cf231c','#b5543a','#2f6f96'],LNOM");r('TRM.li=[0,1,2,3].map(','TRM.li=[0,1,2,3,4,5].map(');rx(/\bli===3\b/g,'li>2',3);r("mo=rg?'#cf231c'","mo=rg?k");r("'Ligne rouge des sommets']","'Ligne rouge des sommets','Petit train de la presqu’île','Ligne des remparts']");
r('zone=p=>','zone=p=>p.x>14900&&capD(p.x,p.z)>0&&capS===3?"La presqu’île":');
// ---- 10. Saint-Marlo ----
bloc('const buildDetails=()=>','{',t=>lire('malo.txt').replace('__MALO__',lire('malo.json').trim())+t);r('lieuxV();presquV();','lieuxV();presquV();maloV();');r('marineV();','marineV();portMaloV();');
r('zone=p=>','zone=p=>p.x<-1850&&p.z<-560?"Saint-Marlo":');
// les pavés de la vieille ville et des quais, dessinés de près sur le sol gris
r("'diffuseColor.rgb*=1.-.38*ssr(1.3,.3,wp.y);'","'diffuseColor.rgb*=1.-.38*ssr(1.3,.3,wp.y);if(wp.x>-2790.&&wp.x<-2040.&&wp.z>-1560.&&wp.z<-660.){vec3 dq=diffuseColor.rgb;float gs=(1.-smoothstep(.36,.46,(dq.r-dq.b)/max(.01,dq.r)))*step(dq.g,dq.r*1.03)*(1.-smoothstep(28.,85.,length(vFW)));if(gs>.01){float ig=step(0.,-(wp.x+2300.));vec2 pv=ig>.5?wp.xz*vec2(1.7,2.6):wp.xz*vec2(.62,.62);float rw=floor(pv.y);pv.x+=mod(rw,2.)*.5+fract(sin(rw*12.99)*43.7)*.25;vec2 fp=fract(pv),dd=min(fp,1.-fp),fw=fwidth(pv);float jt=smoothstep(.0,.09+fw.x*1.2,dd.x)*smoothstep(.0,.09+fw.y*1.2,dd.y),tn=fract(sin(dot(floor(pv),vec2(127.1,311.7)))*43758.5);diffuseColor.rgb*=mix(1.,(.80+.24*jt)*(.93+.14*tn),gs);}}'");
r("'La Boîte à chapeaux']","'La Boîte à chapeaux','Le Suroît','La Vareuse']");
r("u:1,x:-1625,z:-830,f:20,r:40","u:1,x:-1642,z:-808,f:20,r:40");
// les fenêtres collées à la maison voisine ne se voient pas : on ne les construit pas
r("const da=(dr-(n-1)/2)*(w/n),T1=sp.toit(","if(o.hid)for(let i=F.length;i-->0;){const f=F[i],p=L.w(...(f[3]===0?[f[0],0,E+.8]:f[3]===2?[f[0],0,-E-.8]:f[3]===1?[W+.8,0,f[2]]:[-W-.8,0,f[2]]));if(o.hid(p[0],p[2],y+f[1]))F.splice(i,1)}const da=(dr-(n-1)/2)*(w/n),T1=sp.toit(");
// les boutiques de Saint-Marlo prennent les derniers noms, les autres gardent le leur
r(" out.forEach((e,i)=>{const n=NBO[i]"," out.sort((a,b)=>(a.ml||0)-(b.ml||0));out.forEach((e,i)=>{const n=NBO[i]");
// une partie laissée là où la ville s'élève maintenant reprend sur la route du port
r("if(!rep)glis0();load();started=true","if(rep&&!S.m4&&S.x<-1840&&S.z<-520&&(H(S.x,S.z)<1.5||obbHit(S.x,S.z,3,3,0)||hitAt(S.x,S.z,1.5))){S.x=-2344;S.z=-934.71;S.a=3.1}S.m4=1;if(!rep)glis0();load();started=true");
// six départs de plus, dans le nouveau pays
r("];\nlet DP=DEP[0]",",['Le Port des gabares',2687.67,4900.55,1.13,5.73,9.5,3.2,-1,17.8],['Le Manoir du verger',4912.39,-732.08,2.37,.69,9.5,3.2,-1,11],['Amboiselle',2676.11,1357.93,3.09,1.02,9.5,3.2,-1,17.5],['Honfleurette',2506.13,-1116.93,3.03,.96,9.5,3.2,-1,10],['Sarladou',4171.46,5077.63,1.07,5.28,9.5,3.2,-1,18],['Murolet',6926.82,3032.33,.83,5.04,9.5,3.2,-1,10],['La Citadelle de Bonifara',16487.79,4101.86,5.49,3.81,9.5,3.2,-1,17.5],['Les Calanques roses',16155.27,2804.86,1.67,6.27,9.5,3.2,-1,18],['Portu-Rosu',15590.6,3511.52,3.51,1.83,9.5,3.2,-1,10],['Saint-Marlo',-2212.96,-1370.76,2.79,1.11,9.5,3.2,-1,10],['Le Port de Saint-Marlo',-2344,-934.71,1.79,6.39,9.5,3.2,-1,10],['La Plage du Sillon',-2371.27,-1543.56,5.97,4.29,9.5,3.2,-1,17.5]];\nlet DP=DEP[0]");
// la limite de la garrigue du sud ondule au lieu de suivre une ligne droite
r("G[k]<170&&(O+i*D>-960||","G[k]<170&&j*D+O>5030+vn(i*.0125,j*.0125)*560+(vn(i*.08,j*.08)-.5)*90&&(O+i*D>-960||");
r("lab('Belazur',X(5600)","X(12800)>0&&X(12800)<SL&&lab('Belazur',X(12800)");r("lab('Miarritze',X(-1400)","X(-1400)>0&&X(-1400)<SL&&lab('Miarritze',X(-1400)");r("lab('Cap-Boucarot',X(-1330)","X(-1330)>0&&X(-1330)<SL&&lab('Cap-Boucarot',X(-1330)");
// les lacs d'altitude en bleu sur la carte
r("x.putImageData(im,0,0);const g=(a)=>(a-O)/D;","x.putImageData(im,0,0);const g=(a)=>(a-O)/D;x.fillStyle='#58b3bd';for(const e of ETG){x.beginPath();x.arc(g(e[0]),g(e[1]),e[2]/D,0,7);x.fill()}");
// pas de palmiers sur les plages normandes : des tamaris
r("pl=(id,x,z,h,s,ry)=>{if(BZ.some(","pl=(id,x,z,h,s,ry)=>{if(id==='palm'&&z<3000&&gD(x)>-300&&x<8900)id='tamar';if(BZ.some(");
// le chemin d'accès va jusqu'à la placette de la gare
r("}else{const {p,e}=best;allee(","}else{const {p,e}=best,i9=S1.indexOf(e);if(i9>0&&!gr)af.push(()=>{bande(pas(...e,...A(i9<2?-13:13,fb+D1/2+5)),4.4,'#a8a098',.13)});allee(");
R0(h0,h)};
