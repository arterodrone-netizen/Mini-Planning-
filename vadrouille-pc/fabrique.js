// Fabrique la version PC à partir du jeu en ligne (dossier ../vadrouille) : node fabrique.js
// Le jeu d'origine n'est jamais modifié ; tout ce qui est propre au PC est ici.
const fs=require('fs'),path=require('path');const B=process.env.BASE||[path.join(__dirname,'../vadrouille/'),'/home/user/mini-planning-/vadrouille/'].find(d=>fs.existsSync(d+'vendor')),O=path.join(__dirname,'app/');
let h=fs.readFileSync(B+'index.html','utf8');
const r=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw Error(n+' fois : '+a.slice(0,110));h=h.replace(a,()=>b)};
const entre=(a,z,b)=>{const i=h.indexOf(a),j=h.indexOf(z,i);if(i<0||j<0||h.indexOf(a,i+1)>=0)throw Error('entre : '+a.slice(0,90));h=h.slice(0,i)+b+h.slice(j)};
// ---- page autonome, sans Internet ----
entre('<link rel="stylesheet" href="https://fonts','<style>','');
r('<style>\n:root{',"<style>\n@font-face{font-family:Jost;font-weight:100 900;src:url(jost.woff2) format('woff2')}\n:root{");
h=h.replace(/<link rel="manifest"[^>]*>\n?|<link rel="(apple-touch-)?icon"[^>]*>\n?|<meta name="(apple|mobile|theme|claude|description)[^>]*>\n?/g,'').replace(/<script>if\('serviceWorker'in[\s\S]*?<\/script>/,'').replace('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','vendor/moteur.js');
h=h.replace('vendor/three.min.js','vendor/moteur.js');if(!h.includes('src="vendor/moteur.js"'))throw Error('moteur absent');
if(/https?:\/\/(fonts|cdn)/.test(h))throw Error('adresse externe');
// ---- état propre au PC ----
r("let lookB=0,lookY=0,look=0,",`// PC : zoom, touches progressives, souris
const DK={z:1,zt:1,x:0,y:0,g:0,t:0,md:'',ms:18},dkS=()=>.0021*[.55,1,1.7][S.ms??1],
 dkAx=dt=>{const tx=(K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0),q=tx===0||tx*DK.x<0?7.5:abs(P.v)>20?2.5:3.6;DK.x+=clamp(tx-DK.x,-q*dt,q*dt);DK.y=(K.ArrowUp||K.KeyW?1:0)-(K.ArrowDown||K.KeyS?1:0)},
 lockP=()=>{if(!started||modal||document.pointerLockElement===cv)return;try{cv.requestPointerLock()?.catch?.(()=>{})}catch{}},
 plein=()=>{if(self.PCAPP)PCAPP.plein();else if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()};
document.addEventListener('pointerlockchange',()=>{const l=document.pointerLockElement===cv;$('stage').classList.toggle('libre',!l);if(!l&&started&&!modal&&!busy){DK.t=performance.now();setP()}});
document.addEventListener('mousemove',e=>{if(!started||modal)return;if(document.pointerLockElement!==cv&&!(e.buttons&1))return;const a=clamp(e.movementX,-300,300),b=clamp(e.movementY,-300,300);const s=dkS();look-=a*s;if(PED.on)PED.vb=clamp((PED.vb||0)+b*s*.8,-.6,1.1);else lookB=clamp(lookB+b*s*.8,F.sky?-1.1:-.46,1.15);lookT=F.sky?2.5:2});
document.addEventListener('wheel',e=>{if(!started||modal)return;DK.zt=clamp(DK.zt*exp(clamp(e.deltaY,-240,240)*.0011),.62,2.4);S.zm=DK.zt},{passive:true});
// la caméra ne traverse pas les bâtiments : première façade rencontrée entre le sujet et elle
let camV=null;const camVi=()=>{camV=new Map;for(const o of self.BXS9||[]){const e=[o.x,o.z,cos(o.ry),sin(o.ry),o.w-.35,o.d-.5,H(o.x,o.z)+6.500,0],q=hypot(o.w,o.d);for(let i=floor((o.x-q)/32);i<=floor((o.x+q)/32);i++)for(let j=floor((o.z-q)/32);j<=floor((o.z+q)/32);j++){const k=i*4096+j;camV.has(k)?camV.get(k).push(e):camV.set(k,[e])}}};
const camT0=(ox,oy,oz,x,y,z)=>{const dx=x-ox,dy=y-oy,dz=z-oz,l=hypot(dx,dz);let t=1;if(l<.1)return 1;if(!camV)camVi();const vu=new Set;for(let n=Math.ceil(l/12)+1,i=0;i<=n;i++){const kk=bk(ox+dx*i/n,oz+dz*i/n);for(const L of[BX.get(kk),camV.get(kk)])if(L)for(const e of L){if(e[7]||vu.has(e))continue;vu.add(e);const a=ox-e[0],b=oz-e[1],p=[a*e[2]-b*e[3],a*e[3]+b*e[2]],d=[dx*e[2]-dz*e[3],dx*e[3]+dz*e[2]];let u=-1e9,v=1e9;for(let k=0;k<2;k++){const w=e[4+k]+.4;if(abs(d[k])<1e-6){if(abs(p[k])>=w)u=1e9;continue}const q=(-w-p[k])/d[k],r=(w-p[k])/d[k];u=max(u,min(q,r));v=min(v,max(q,r))}if(u>0&&u<v&&u<t&&oy+dy*u<e[6]+.4)t=u}}return t},
 camMur=dt=>{if(!started||VUE.on)return;const p=cam.position,b=RIDE&&RIDE.bu,ox=b?b.x:P.x,oz=b?b.z:P.z,oy=(b?b.y+1.2:P.y)+1.300,l=hypot(p.x-ox,p.y-oy,p.z-oz),m=PED.on&&!b?1.100:2.600;let t=camT0(ox,oy,oz,p.x,p.y,p.z);if(t<1)t=min(1,max(t-.25/l,m/l));const c=DK.c??1;DK.c=snap||t<c?t:lerp(c,t,1-exp(-dt*3));if(DK.c<.995){p.x=ox+(p.x-ox)*DK.c;p.y=oy+(p.y-oy)*DK.c+(m>2?max(0,3.6-l*DK.c)*.5:0);p.z=oz+(p.z-oz)*DK.c}if(PED.on&&!b&&PED.g)PED.g.visible=PED.g.visible&&l*DK.c>.95};
// rappel des touches, selon ce qu'on fait
const AIDE={v:[['Z Q S D','rouler'],['Espace','sauter'],['Maj','boost'],['F','avion'],['E','descendre']],s:[['Z','accélérer et décoller'],['Q D','tourner'],['F','replier les ailes']],a:[['Z S','monter, descendre'],['Q D','virer'],['Maj','boost'],['Ctrl','ralentir'],['F','près du sol : voiture']],p:[['Z Q S D','marcher'],['Espace','sauter'],['Entrée','entrer, agir'],['I','sac'],['G','garage'],['E','voiture']],r:[['Souris','regarder'],['Entrée','agir'],['T','arriver directement']]},
 aide=dt=>{const m=PED.on?RIDE?'r':'p':F.sky?'a':F.on?'s':'v';if(m!==DK.md){if(DK.md)DK.ms=max(DK.ms,9);DK.md=m;$('aide').innerHTML=[...AIDE[m],['M','carte'],['H',S.ai?'cacher ce rappel':'garder ce rappel'],['Échap','menu']].map(([a,b])=>'<span><kbd>'+a.replace(/ (?=[A-Z]( |$))/g,'</kbd><kbd>')+'</kbd></span><em>'+b+'</em>').join('')}if(!modal)DK.ms-=dt;const c=!(S.ai||DK.ms>0);if($('aide').classList.contains('off')!==c)$('aide').classList.toggle('off',c)};
let lookB=0,lookY=0,look=0,`);
// ---- canevas : le clic capture la souris ----
r("cv.addEventListener('pointerdown',e=>{audio();if(!started||modal)return;","cv.addEventListener('pointerdown',e=>{audio();if(!VUE.on){lockP();return}if(!started||modal)return;");
// ---- clavier ----
entre("addEventListener('keydown',e=>{if(e.code==='Space'&&started","addEventListener('keyup',e=>K[e.code]=0)",`addEventListener('keydown',e=>{const c=e.code,l=(e.key||'').toLowerCase(),clic=i=>{if(!$(i).hidden)$(i).click()};
 if(c==='F11'){e.preventDefault();if(!e.repeat)plein();return}
 if(c==='Escape'){e.preventDefault();if(e.repeat||!started)return;if(modal){if(performance.now()-DK.t>350)closeP()}else{DK.t=performance.now();setP()}return}
 if(!started){if((c==='Enter'||c==='Space')&&!$('go').hidden){e.preventDefault();partir(document.activeElement===$('rep')?1:0)}return}
 const carte=l==='m'||c==='Tab';if(modal){if(carte&&!e.repeat&&$('panel').classList.contains('carte')){e.preventDefault();closeP()}return}
 if(c==='Tab'||c==='Space'||c.startsWith('Arrow')||e.ctrlKey)e.preventDefault();K[c]=1;if(e.repeat)return;
 if(c==='Space'&&(!F.on||PED.on))jumpT=.18;else if(carte){mapP();return}else if(l==='f')flyT();else if(l==='e')$('pied').click();else if(c==='Enter'||c==='NumpadEnter'){e.preventDefault();clic('ici')}else if(l==='t')clic('dir');else if(l==='c')look=lookB=PED.vb=0;else if(l==='h'){S.ai=!S.ai;DK.ms=0;DK.md=''}else if(PED.on){if(l==='i')$('sac').click();if(l==='g')$('gav').click();if(l==='v')clic('rap')}
 lockP()});`);
// ---- voiture : le volant suit la touche, l'accélérateur est à part ----
r("let ix=J.x,iy=J.y;if(K.ArrowLeft||K.KeyA)ix-=.8;if(K.ArrowRight||K.KeyD)ix+=.8;if(K.ArrowUp||K.KeyW)iy-=1;if(K.ArrowDown||K.KeyS)iy+=1;if(F.on){ix=clamp(ix+R2.x,-1,1);if((S.inv?-R2.y:R2.y)<-.15&&iy>-.7)iy=-.9}let m=min(1,hypot(ix,iy));","dkAx(dt);DK.g=F.on?DK.g+dt:0;let ix=DK.x,iy=-DK.y,m=abs(iy);");
r("let st=sign(stw)*abs(stw)**1.750*min(1,m*1.500)**1.450;const bst=(bOn||K.ShiftLeft||F.on&&iy<-.94)&&","let st=sign(ix)*abs(ix)**1.300;const bst=(K.ShiftLeft||K.ShiftRight)&&");
r("((S.inv?-R2.y:R2.y)<-.25||K.ArrowUp||P.air>.45||H(nx,nz)<-.2))lift()","(DK.y>0&&DK.g>.9&&P.v>min(19,C.v*.85)||P.air>.45||H(nx,nz)<-.2))lift()");
// ---- avion ----
r("let gy=-J.y,rx=R2.x,ry=-R2.y;if(S.inv)ry=-ry;if(K.KeyW)gy=1;if(K.KeyS)gy=-1;if(K.ArrowLeft||K.KeyA)rx-=.85;if(K.ArrowRight||K.KeyD)rx+=.85;if(K.ArrowUp)ry+=.8;if(K.ArrowDown)ry-=.8;","DK.g=0;let gy=K.ControlLeft||K.ControlRight?-1:0,rx=0,ry=0;if(K.ArrowLeft||K.KeyA)rx-=.85;if(K.ArrowRight||K.KeyD)rx+=.85;if(K.ArrowUp||K.KeyW)ry+=.8;if(K.ArrowDown||K.KeyS)ry-=.8;if(S.inv)ry=-ry;");
r("rx=clamp(rx+J.x*.55,-1,1);","");
r("bo=gy>.7||bOn||K.ShiftLeft;","bo=!modal&&(K.ShiftLeft||K.ShiftRight);");
// ---- caméras : zoom et regard vertical ----
r("q=11.500+F.sp*.055,","q=(11.500+F.sp*.055)*DK.z,");r("y=lerp(ca.y+3.350+F.sp*.014,","y=lerp(ca.y+(3.350+F.sp*.014)*DK.z,");
r("ca.sk=0;lookB=0;","ca.sk=0;");
r("if(lookT<0&&lookI===null&&abs(P.v)>2)look=lerp(look,0,1-exp(-dt*2.500));","if(lookT<0&&lookI===null&&abs(P.v)>2){const u=1-exp(-dt*2.500);look=lerp(atan2(sin(look),cos(look)),0,u);lookB=lerp(lookB,0,u)}");
r("q=7.500+v*.050,","q=(7.500+v*.050)*DK.z,");
r("let x=ca.x-sin(a)*D1,z=ca.z-cos(a)*D1,y=ca.y+3.350+v*.014;","const h0=(3.350+v*.014)*DK.z,r0=hypot(D1,h0),e1=clamp(atan2(h0,D1)+lookB,-.04,1.420),D2=r0*cos(e1);let x=ca.x-sin(a)*D2,z=ca.z-cos(a)*D2,y=ca.y+r0*sin(e1);");
r("cam.lookAt(ca.x+sin(a)*4,ca.y+1.250,ca.z+cos(a)*4);","{const u=4*(1-min(1,abs(lookB)));cam.lookAt(ca.x+sin(a)*u,ca.y+1.250,ca.z+cos(a)*u)}");
r(":PED.zo||4.700,",":(PED.zo||4.700)*DK.z,");
r("if(PED.sp>.6&&lookI===null&&lookT<0){const d=atan2(sin(PED.a-PED.cam),cos(PED.a-PED.cam));if(abs(d)<2.500)PED.cam+=d*(1-exp(-dt*1.150))}","");
r("const x=ca.x-sin(a)*D1,z=ca.z-cos(a)*D1;let y=ca.y+1.550+D1*.2;","const h0=.3+D1*.2,r0=hypot(D1,h0),e1=clamp(atan2(h0,D1)+(PED.vb||0),-.5,1.350),D2=r0*cos(e1),x=ca.x-sin(a)*D2,z=ca.z-cos(a)*D2;let y=ca.y+1.250+r0*sin(e1);");
r("cam.lookAt(ca.x+sin(a)*1.500,ca.y+1.250,ca.z+cos(a)*1.500);","{const u=1.500*(1-min(1,abs(PED.vb||0)));cam.lookAt(ca.x+sin(a)*u,ca.y+1.250,ca.z+cos(a)*u)}");
r("Q=L1*1.55+5.2,","Q=(L1*1.55+5.2)*DK.z,");
r("camB(dt):camP(dt):camera(dt);","camB(dt):camP(dt):camera(dt);camMur(dt);");
r("BXS=[];VIL.forEach(","BXS=self.BXS9=[];VIL.forEach(");
// ---- images : fréquence de l'écran, temps exact, pleine définition ----
r("(modal||!started||S.eco?.030:.0145)","(S.eco?.030:modal||!started?.0145:.0035)");
r("if(abs(dt-1/60)<.005)dt=1/60;","if(abs(dt-1/60)<.0015)dt=1/60;DK.z=lerp(DK.z,DK.zt,1-exp(-dt*8));if(started)aide(dt);");
r("S.hq?2.4:1.650,sqrt((S.eco?1.3e6:S.hq?4.2e6:2.4e6)","S.hq?2.4:1.650,sqrt((S.eco?1.6e6:S.hq?8.8e6:4e6)");
r("flow:true,hv:1,km:0,dest:''})","flow:true,hv:1,km:0,dest:'',hq:true})");
// ---- menus : la souris est libérée puis reprise ----
r("$('panel').hidden=false},closeP=()=>{if(VUE.on)vueX();$('panel').hidden=true;modal=false};","$('panel').hidden=false;for(const k in K)K[k]=0;document.exitPointerLock?.()},closeP=()=>{if(VUE.on)vueX();$('panel').hidden=true;modal=false;document.activeElement?.blur?.();DK.md='';lockP()};");
r("load();started=true;","load();started=true;DK.z=DK.zt=S.zm||1;document.activeElement?.blur?.();lockP();");
r("<h3>Divers</h3>",`<h3>Souris et écran</h3><div class="row"><div class="tri">\${['Douce','Normale','Vive'].map((n,i)=>\`<button data-ms="\${i}" class="\${(S.ms??1)===i?'on':''}">\${n}</button>\`).join('')}</div></div><p>Vitesse de la souris.</p><div class="row"><span>Plein écran (F11)</span><button data-pe="1">Changer</button></div><h3>Divers</h3>`);
r("<span>Avion : pad vers le haut</span>","<span>Avion : touche Z</span>");
entre("<p>Pousse le pad vers le haut ou sur les côtés","</p>","<p class=\"tch\">Voiture : Z Q S D pour rouler, Espace pour sauter, Maj pour le boost, F pour déplier les ailes, E pour descendre.<br>Avion : garde Z pour décoller. Z et S pour monter et descendre, Q et D pour virer, Maj pour accélérer, Ctrl pour ralentir. Près du sol, F te repose sur tes roues.<br>À pied : Entrée pour entrer ou agir, I pour le sac, G pour le garage, V pour faire venir ton véhicule.<br>Partout : la souris regarde autour, la molette zoome, C remet la caméra derrière, M ouvre la carte, H garde le rappel des touches. Les flèches marchent aussi.");
r("if(d.inv){","if(d.ms){S.ms=+d.ms;setP()}if(d.pe){plein();return}if(d.rp){closeP();return}if(d.qt){saveL();if(self.PCAPP)PCAPP.quitter();else window.close();return}if(d.inv){");
r("<h2>Réglages</h2>",'<h2>Pause</h2><div class="row"><button data-rp="1" class="on">Reprendre</button><button data-qt="1">Quitter le jeu</button></div>');
entre("<p>Au clavier : flèches ou ZQSD","<p>Distance parcourue","");r("Sur la petite carte, touche un tee-shirt pour aller à une boutique, ou une maison bleue pour aller à un garage","Sur la carte, clique un tee-shirt pour aller à une boutique, ou une maison bleue pour aller à un garage");
r("Touche un lieu, ou appui long pour aller n'importe où","Clique un lieu, ou clic droit pour aller n'importe où");
r("{const m=$('map');m.addEventListener('pointerdown',e=>{e.preventDefault();","{const m=$('map');m.addEventListener('pointerdown',e=>{e.preventDefault();if(e.button===2){setMK(mapW(mapPt(e)));return}");
// ---- textes ----
r("Pad de droite vers le haut pour décoller. Pad de gauche vers l’avant : boost.","Garde Z : l’avion prend de la vitesse et décolle tout seul.");
r("Glisse le doigt en dehors des pads pour tourner autour de l’avion.","Bouge la souris pour tourner autour de l’avion.");
r("Pousse le pad pour rouler. À droite, le saut, le boost et le mode avion. Les points sombres de la carte sont des lieux à découvrir.","Z Q S D pour rouler, la souris pour regarder. Les points sombres de la carte (M) sont des lieux à découvrir.");
{const i=h.indexOf("else if(S.nv!=="),j=h.indexOf(");S.nv=",i)+2;h=h.slice(0,i)+h.slice(j)}
// ---- sauvegarde : aussi dans un fichier ----
r("try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}","const js=JSON.stringify(S);try{localStorage.setItem(KEY,js)}catch{}self.PCAPP?.sauver(js)");
r("try{loc=JSON.parse(localStorage.getItem(KEY))}catch{}","try{loc=JSON.parse(localStorage.getItem(KEY))}catch{}try{const f=JSON.parse(self.PCAPP?.lire()||'null');if(f&&(!loc||f.t>loc.t))loc=f}catch{}");
// ---- habillage ----
r("@media(prefers-reduced-motion:reduce){#card{animation:none}}",`/* PC */
#pad,#pad2,#jmp,#bst,#fly,#set{display:none!important}#stage:not(.libre) canvas#c{cursor:none}
kbd{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 7px;border-radius:7px;background:#fff;color:var(--ink);font:700 14px/1 Jost,sans-serif;box-shadow:0 2px 0 #2c244055;text-shadow:none}
#aide{position:absolute;left:28px;bottom:26px;display:grid;grid-template-columns:auto auto;gap:7px 12px;align-items:center;padding:14px 18px 14px 14px;border-radius:18px;background:#2c2440a6;color:#fff;font-size:16px;font-weight:600;transition:opacity .5s}#aide.off{opacity:0}#aide em{font-style:normal}#aide span{display:flex;gap:4px;justify-content:flex-end}
#stage #pied,#stage #sac,#stage #gav,#stage #rap{bottom:28px;height:50px;border-radius:25px;gap:8px;background:#2c244066}
#stage #pied{right:28px;padding:0 14px 0 12px;font-size:18px}#stage #pied svg{width:26px;height:26px}
#stage #sac,#stage #gav,#stage #rap{width:92px;grid-template-columns:28px auto;justify-content:center}#stage #sac svg,#stage #gav svg,#stage #rap svg{width:28px;height:28px}
#stage #sac{right:210px}#stage #gav{right:312px}#stage #rap{right:414px}#stage #rap:not([hidden]){display:grid}
#ici,#dir{display:flex;align-items:center;gap:10px}#ici{justify-content:center}
#kmap{position:absolute;right:calc(var(--r) + 28px);top:calc(var(--t) + 130px)}.big #kmap{top:calc(var(--t) + 196px)}.big #dest{top:calc(var(--t) + 232px)!important}
.tch{line-height:1.5}.row button{white-space:nowrap}
#ici:after,#dir:after,#pied:after{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 7px;border-radius:7px;background:#fff;color:var(--ink);font:700 14px/1 Jost,sans-serif;text-shadow:none}#ici:after{content:"Entrée"}#pied:after{content:"E"}#dir:after{content:"T";background:var(--ink);color:#fff}
@media(prefers-reduced-motion:reduce){#card{animation:none}}`);
r('<div id="dest" hidden></div>','<div id="dest" hidden></div><kbd id="kmap">M</kbd><div id="aide" class="off"></div>');
// pastilles de touches sur les boutons du jeu
for(const [i,k] of [['sac','I'],['gav','G'],['rap','V']]){const a=h.indexOf(`<button id="${i}"`),b=h.indexOf('</button>',a);if(a<0)throw Error(i);h=h.slice(0,b)+`<kbd>${k}</kbd>`+h.slice(b)}
r("if(self.TEST)self.TEST({","if(self.TEST)self.TEST({DK,camMur,camT0,BXX:BX,BXS1:()=>self.BXS9||[],K9:K,MOD:()=>modal,");
// ---- Three.js récent ----
r('p.updateRange.offset=trI*36;p.updateRange.count=36;','p.clearUpdateRanges();p.addUpdateRange(trI*36,36);');
r("c[k]=c[k].replace(/(float getShadow\\([\\s\\S]*?)return shadow;/,(m,a)=>a+'vec2 eb=abs(shadowCoord.xy-.5);return mix(shadow,1.,smoothstep(.41,.495,max(eb.x,eb.y)));')","c[k]=c[k].replace('return mix( 1.0, shadow, shadowIntensity );','vec2 eb=abs(shadowCoord.xy-.5);return mix(1.,mix(shadow,1.,smoothstep(.41,.495,max(eb.x,eb.y))),shadowIntensity);')");
r("distance(vColor,vec3(","distance(vColor.rgb,vec3(");
// ---- réglage des graphismes : 0 Léger, 1 Normal, 2 Élevé (par défaut), 3 Ultra ; NG() donne le niveau partout ----
r("const CH=40,chunks=[];","const NG=()=>S.gq??2;const CH=40,chunks=[];");
r("${['Économie','Normal','Élevé'].map((n,i)=>`<button data-gq=\"${i}\" class=\"${(S.eco?0:S.hq?2:1)===i?'on':''}\">${n}</button>`).join('')}","${['Léger','Normal','Élevé','Ultra'].map((n,i)=>`<button data-gq=\"${i}\" class=\"${NG()===i?'on':''}\">${n}</button>`).join('')}");
entre("${S.eco?\"Économie : 30","</p>","${['Léger : à choisir si le jeu ralentit.','Normal : belle image, peu de travail pour la carte graphique.','Élevé : ombres douces, lumière et longue distance. Si le jeu ralentit, il s’allège tout seul.','Ultra : tout au maximum, pour une carte graphique puissante.'][NG()]}");
r("S.eco=d.gq==='0';S.hq=d.gq==='2';grafQ();","S.gq=+d.gq;S.eco=false;S.hq=S.gq>0;grafQ();");
r("adopt(loc);\n","adopt(loc);S.eco=false;S.hq=NG()>0;\n");
// vue de test : DK.cam=[x,y,z, regard x,y,z]
r("camMur=dt=>{if(!started||VUE.on)return;","camMur=dt=>{if(DK.cam){cam.position.set(...DK.cam.slice(0,3));cam.lookAt(...DK.cam.slice(3));return}if(!started||VUE.on)return;");
r("DK,camMur,camT0,","DK,NG,inf:()=>({appels:R.info.render.calls,triangles:R.info.render.triangles,geo:R.info.memory.geometries}),VIL9:VIL,camMur,camT0,");
// ---- modules de la version PC : chacun change son sujet ----
for(const f of fs.readdirSync(path.join(__dirname,'pc')).filter(f=>f.endsWith('.js')).sort())try{require('./pc/'+f)({r,entre,page:()=>h})}catch(e){throw Error(f+' : '+e.message)}
fs.mkdirSync(O+'vendor',{recursive:true});fs.mkdirSync(O+'photos',{recursive:true});fs.writeFileSync(O+'index.html',h);
const cp=(a,b)=>fs.copyFileSync(a,O+b);require('esbuild').buildSync({entryPoints:[path.join(__dirname,'moteur.js')],bundle:true,minify:true,format:'iife',globalName:'THREE',target:'chrome130',legalComments:'eof',outfile:O+'vendor/moteur.js',logLevel:'error'});// physique : Jolt, à part du moteur 3D
{const D=path.join(__dirname,'node_modules/jolt-physics/');require('esbuild').buildSync({entryPoints:[D+'dist/jolt-physics.wasm.js'],bundle:true,minify:true,format:'iife',globalName:'JOLT',target:'chrome130',external:['node:module'],define:{'import.meta.url':'""'},legalComments:'eof',outfile:O+'vendor/jolt.js',logLevel:'error'});cp(D+'dist/jolt-physics.wasm.wasm','vendor/jolt.wasm');cp(D+'LICENSE','vendor/jolt-LICENSE')}
fs.rmSync(O+'vendor/three.min.js',{force:true});for(const f of fs.readdirSync(B+'photos'))cp(B+'photos/'+f,'photos/'+f);if(fs.existsSync(path.join(__dirname,'pc/photos')))for(const f of fs.readdirSync(path.join(__dirname,'pc/photos')))cp(path.join(__dirname,'pc/photos',f),'photos/'+f);
const J=path.join(__dirname,'node_modules/@fontsource-variable/jost/');cp(J+'files/jost-latin-wght-normal.woff2','jost.woff2');cp(J+'LICENSE','jost-LICENSE');
console.log('version PC fabriquée',h.length);
