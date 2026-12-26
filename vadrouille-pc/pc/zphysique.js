// Étape 3 : la physique (Jolt). Passe après zile.js, pour que ses nombres ne soient pas décalés avec la carte
const fs=require('fs'),path=require('path'),lire=f=>fs.readFileSync(path.join(__dirname,'physique',f),'utf8');
module.exports=({r})=>{
r('<script src="vendor/moteur.js"></script>','<script src="vendor/moteur.js"></script><script src="vendor/jolt.js"></script>');
r("/* ---------- Véhicules ---------- */",lire('jolt.txt')+"\n/* ---------- Véhicules ---------- */");
// la voiture : les trois ressorts d'avant deviennent une vraie caisse sur quatre roues
r("P.wr+=(-(P.r2-al*.0062*so)*95-P.wr*8.500)*dt;","if(JO.ok)JO.caisse(dt,al,ax,so);else{P.wr+=(-(P.r2-al*.0062*so)*95-P.wr*8.500)*dt;");
r("if(P.hv<=-.34&&P.wh<0)P.wh*=-.3;","if(P.hv<=-.34&&P.wh<0)P.wh*=-.3}");
r("objs(dt);if(F.on&&P.v>15","JO.ok||objs(dt);if(F.on&&P.v>15");
r("else drive(dt);if(started&&!busy)scan()","else drive(dt);JO.pas(dt);if(started&&!busy)scan()");
r("const vis=(f,on)=>{","const vis=(f,on)=>{JO.vis(f,on);");
r("PZ[0]=nx;PZ[1]=nz;PZ[2]=hit};","if(JO.gene(nx,nz,y)){nx=JO.gx;nz=JO.gz;hit=1}PZ[0]=nx;PZ[1]=nz;PZ[2]=hit};");
r("const boot=async hot=>{","const boot=async hot=>{JO.init().catch(e=>console.warn('physique',e));");
// formes de calcul des objets libres
// la liste des objets du décor sert encore à placer les tonneaux ; elle est rendue juste après
r("buildBP();if(!self.TEST)AUD=null;","buildBP();AUV=AUD.filter(e=>!e.rm&&e.k!=='sol');if(!self.TEST)AUD=null;");
r("const buildObjs=()=>{","{const V=(J,a,b,c)=>new J.Vec3(a,b,c),B=(a,b,c)=>J=>new J.BoxShape(V(J,a,b,c),.05),C=(h,r)=>J=>new J.CylinderShape(h,r,.05),F={ball:J=>new J.SphereShape(.95),crate:B(.655,.655,.655),baril:C(.725,.57),foin:J=>new J.RotatedTranslatedShapeSettings(V(J,0,0,0),new J.Quat(0,0,Math.SQRT1_2,Math.SQRT1_2),new J.CylinderShapeSettings(.75,.95,.05)).Create().Get()};for(const k in F)OK[k].s=F[k];OK.ball.la=.12;OK.ball.fl=2.4;OK.ball.an=.45;OK.baril.fl=1.9;OK.foin.an=.6;OK.rocher.fl=.5;OK.rocher.an=.6}\n"+lire('objets.txt')+"const buildObjs=()=>{");
r("if(h<.4||near(HD,x,z)<17||inG(x,z,10)||VIL.some(v=>hypot(v.x-x,v.z-z)<66)||hitAt(x,z,t.r))return;OB.push({k,t,x,z,y:h+t.r*(k==='cone'?1:t.round?1:.9)+y,","const nv=k==='tonneau'||k==='cageot';if(k!=='bouee'&&!nv&&(h<.4||near(HD,x,z)<17||inG(x,z,10)||VIL.some(v=>hypot(v.x-x,v.z-z)<66)||hitAt(x,z,t.r)||obbHit(x,z,t.r*2,t.r*2,0)))return;OB.push({k,t,x,z,y0:k==='bouee'?0:h,y:k==='bouee'?.05:h+y,");
r(" for(const k in OK){const L=OB.filter("," poseV(add);AUV=null;for(const o of OB)poseO(o);{const pi=o=>o.k==='crate'||o.k==='cageot',R9=OB.filter(o=>pi(o)&&o.pt>.15);let j=0;for(const o of OB)if(!(pi(o)&&R9.some(q=>hypot(q.x-o.x,q.z-o.z)<4)))OB[j++]=o;OB.length=j}\n for(const k in OK){const L=OB.filter(");
// départ : si un obstacle est juste devant, la voiture se tourne vers le passage libre le plus proche
r("poser=d=>{P.x=d[1];P.z=d[2];","capL=d=>{const lib=a=>{let h=H(d[1],d[2]);for(let t=1;t<=22;t++){const x=d[1]+sin(a)*t,z=d[2]+cos(a)*t,n=gnd(x,z);if(n<.6||abs(n-h)>.45||hitAt(x,z,1.3)||t>2&&obbHit(x,z,2.4,2.4,a))return t;h=n}return 23};let b=d[3],m=lib(b);for(let k=1;k<=24&&m<14;k++){const a=d[3]+(k%2?1:-1)*ceil9(k/2)*.26,l=lib(a);if(l>m){m=l;b=a}}return b},ceil9=Math.ceil,poser=d=>{d[3]=capL(d);P.x=d[1];P.z=d[2];");
r("if(self.TEST)self.TEST({","if(self.TEST)self.TEST({poser,JO,OB,NB,OK,smash,BRK,HSm:HS,repair,");
};
