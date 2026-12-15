// Précalcul Hillaire 2020 : diffusion multiple isotrope Psi_ms(h, mu_s)
const RG=6360,RT=6460,HR=8,HM=1.2,BR=[6.6e-3,13.558e-3,30.0e-3],BMS=3.996e-3,BME=4.4e-3,BO=[1.6e-3,1.881e-3,0.12e-3],G=0.8,ALB=0.3;
const pR=mu=>3/(16*Math.PI)*(1+mu*mu);
const pM=mu=>{const g2=G*G;return 3/(8*Math.PI)*(1-g2)*(1+mu*mu)/((2+g2)*Math.pow(1+g2-2*G*mu,1.5))};
const dens=h=>[Math.exp(-h/HR),Math.exp(-h/HM),Math.max(0,1-Math.abs(h-25)/15)];
function inter(p,d,R){const b=p[0]*d[0]+p[1]*d[1]+p[2]*d[2];const c=p[0]**2+p[1]**2+p[2]**2-R*R;const disc=b*b-c;if(disc<0)return null;const s=Math.sqrt(disc);return[-b-s,-b+s]}
function od(p,d,n){const it=inter(p,d,RT);const tMax=it?it[1]:0;const ds=tMax/n;let r=0,m=0,o=0;for(let i=0;i<n;i++){const t=(i+.5)*ds;const q=[p[0]+d[0]*t,p[1]+d[1]*t,p[2]+d[2]*t];const h=Math.hypot(...q)-RG;const D=dens(h);r+=D[0]*ds;m+=D[1]*ds;o+=D[2]*ds}return[r,m,o]}
const ext=(o,k)=>Math.exp(-(BR[k]*o[0]+BME*o[1]+BO[k]*o[2]));
function shadowed(q,s){const it=inter(q,s,RG);return it&&it[0]>0}
function rayInt(p,d,s){ // renvoie L (rgb), fms (rgb)
  let it=inter(p,d,RT);let tMax=it[1];const g=inter(p,d,RG);let ground=false;if(g&&g[0]>0){tMax=g[0];ground=true}
  const N=24;let o=[0,0,0];const L=[0,0,0],F=[0,0,0];let prev=0;const mu=d[0]*s[0]+d[1]*s[1]+d[2]*s[2];const pr=pR(mu),pm=pM(mu);
  for(let i=0;i<N;i++){const t=tMax*((i+1)/N);const ds=t-prev;const tm=prev+ds/2;prev=t;const q=[p[0]+d[0]*tm,p[1]+d[1]*tm,p[2]+d[2]*tm];const D=dens(Math.hypot(...q)-RG);
    o=o.map((v,k)=>v+D[k]*ds/2);
    const lit=!shadowed(q,s);const os=lit?od(q,s,8):null;
    for(let k=0;k<3;k++){const Tv=ext(o,k);const ss=BR[k]*D[0]+BMS*D[1];F[k]+=Tv*ss*ds;if(lit){const T=ext([o[0]+os[0],o[1]+os[1],o[2]+os[2]],k);L[k]+=T*(BR[k]*D[0]*pr+BMS*D[1]*pm)*ds}}
    o=o.map((v,k)=>v+D[k]*ds/2)}
  if(ground){const q=[p[0]+d[0]*tMax,p[1]+d[1]*tMax,p[2]+d[2]*tMax];const n=q.map(v=>v/Math.hypot(...q));const mus=n[0]*s[0]+n[1]*s[1]+n[2]*s[2];if(mus>0){const os=od(q,s,8);for(let k=0;k<3;k++)L[k]+=ext(o,k)*ext(os,k)*mus*ALB/Math.PI}}
  return[L,F]}
const NH=32,NS=32,NDIR=64;const dirs=[];for(let i=0;i<NDIR;i++){const y=1-2*(i+.5)/NDIR;const r=Math.sqrt(1-y*y);const ph=i*Math.PI*(3-Math.sqrt(5));dirs.push([r*Math.cos(ph),y,r*Math.sin(ph)])}
const out=[];
for(let j=0;j<NS;j++){const mus=-0.5+1.5*j/(NS-1);const s=[Math.sqrt(1-mus*mus),mus,0];
 for(let i=0;i<NH;i++){const h=100*(i/(NH-1))**2+0.01;const p=[0,RG+h,0];const L2=[0,0,0],Fm=[0,0,0];
  for(const d of dirs){const[L,F]=rayInt(p,d,s);for(let k=0;k<3;k++){L2[k]+=L[k]/NDIR;Fm[k]+=F[k]/NDIR}}
  for(let k=0;k<3;k++)out.push(+(L2[k]/(1-Fm[k])).toExponential(3))}}
process.stdout.write(JSON.stringify({NH,NS,data:out}));
