// Earth Mode : la Terre en direct, jour, nuit, végétation et lumières des villes
let earthOn=false;try{earthOn=localStorage.getItem('pocketplan.earth')==='on';}catch(e){}
const E={land:null,borders:null,W:0,H:0,R:0,rot:[-7,-35],vel:[0,0],drag:false,dirty:true,loading:false,ready:false,last:null,target:null,run:false,ctx:$('eCv').getContext('2d'),sx:$('eStars').getContext('2d')};
const CITIES=[[2.35,48.86,3],[-0.13,51.51,3],[-3.7,40.42,2],[2.17,41.39,2],[-9.14,38.72,2],[12.5,41.9,2],[9.19,45.46,2],[13.4,52.52,2],[11.58,48.14,2],[9.99,53.55,2],[8.68,50.11,2],[4.9,52.37,2],[4.35,50.85,2],[16.37,48.21,2],[14.42,50.08,2],[21.01,52.23,2],[19.04,47.5,2],[26.1,44.43,2],[23.73,37.98,2],[28.98,41.01,3],[30.52,50.45,2],[37.62,55.75,3],[30.32,59.93,2],[18.07,59.33,1],[10.75,59.91,1],[12.57,55.68,1],[24.94,60.17,1],[-6.26,53.35,1],[-2.24,53.48,2],[4.84,45.76,2],[5.37,43.3,2],[7.26,43.7,2],[1.44,43.6,1],[-0.58,44.84,1],[3.06,50.63,1],[-1.55,47.22,1],[8.54,47.38,1],[6.14,46.2,1],[14.27,40.85,1],[-5.98,37.39,1],[-0.38,39.47,1],[-8.61,41.15,1],[20.46,44.79,1],[23.32,42.7,1],[27.56,53.9,1],[6.96,50.94,2],[7.2,51.5,2],
[31.24,30.04,3],[29.92,31.2,2],[3.38,6.52,3],[15.27,-4.44,2],[28.05,-26.2,2],[18.42,-33.92,1],[36.82,-1.29,2],[38.75,9.03,2],[-7.59,33.57,2],[3.06,36.75,2],[10.18,36.8,1],[-17.47,14.72,1],[-4.01,5.35,2],[-0.19,5.6,1],[32.53,15.5,1],[13.23,-8.84,1],[39.28,-6.79,1],
[51.39,35.69,3],[44.36,33.31,2],[46.72,24.71,2],[55.27,25.2,2],[39.19,21.49,1],[34.78,32.08,1],[67.01,24.86,3],[74.36,31.52,2],[77.21,28.61,3],[72.88,19.08,3],[88.36,22.57,3],[77.59,12.97,2],[80.27,13.08,2],[78.49,17.39,2],[72.57,23.02,2],[90.41,23.81,3],[85.32,27.72,1],[79.86,6.93,1],[100.5,13.76,3],[96.2,16.87,1],[105.85,21.03,2],[106.63,10.82,2],[101.69,3.14,2],[103.82,1.35,2],[106.85,-6.21,3],[112.75,-7.25,1],[120.98,14.6,3],[116.4,39.9,3],[117.2,39.13,2],[121.47,31.23,3],[113.26,23.13,3],[114.06,22.54,3],[114.17,22.32,2],[104.07,30.57,2],[106.55,29.56,2],[114.3,30.59,2],[108.94,34.34,2],[123.43,41.8,2],[126.53,45.8,1],[121.56,25.03,2],[126.98,37.57,3],[129.08,35.18,1],[139.69,35.69,3],[135.5,34.69,3],[136.91,35.18,2],[130.4,33.59,1],[141.35,43.06,1],[69.24,41.3,1],[76.89,43.24,1],[82.92,55.03,1],[60.6,56.84,1],[69.17,34.53,1],
[151.21,-33.87,2],[144.96,-37.81,2],[153.03,-27.47,1],[115.86,-31.95,1],[174.76,-36.85,1],
[-74,40.71,3],[-71.06,42.36,2],[-75.17,39.95,2],[-77.04,38.91,2],[-87.63,41.88,3],[-83.05,42.33,2],[-79.38,43.65,2],[-73.57,45.5,2],[-84.39,33.75,2],[-80.19,25.76,2],[-95.37,29.76,2],[-96.8,32.78,2],[-104.99,39.74,1],[-112.07,33.45,2],[-118.24,34.05,3],[-122.42,37.77,2],[-122.33,47.61,2],[-123.12,49.28,1],[-93.27,44.98,1],[-90.2,38.63,1],[-99.13,19.43,3],[-103.35,20.67,1],[-100.32,25.69,1],[-82.37,23.11,1],
[-46.63,-23.55,3],[-43.17,-22.91,2],[-58.38,-34.6,3],[-77.04,-12.05,2],[-74.07,4.71,2],[-70.67,-33.45,2],[-66.9,10.48,1],[-43.94,-19.92,1],[-47.88,-15.79,1],[-78.47,-0.18,1],[-34.88,-8.05,1]];
try{const w=JSON.parse(localStorage.getItem('pocketplan.pos'));if(w)E.rot=[-w[0],-w[1]+8];}catch(e){}
let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;
const LIGHTS=[];
CITIES.forEach(([x,y,w])=>{LIGHTS.push([x,y,w*1.6]);for(let i=0;i<w*7;i++){let u=0,v=0;for(let k=0;k<4;k++){u+=rn();v+=rn();}LIGHTS.push([x+(u-2)/1.15*w*.9,y+(v-2)/1.15*w*.6,.35+rn()*.6]);}});
// Végétation : glace aux pôles, forêts, verts tempérés, désert vers les tropiques, forêts tropicales à l'équateur
const VEG=[[0,'#3F8F4E'],[12,'#5FA05A'],[17,'#C9B97E'],[22,'#E3C98F'],[30,'#E0C893'],[35,'#B9C88A'],[42,'#7FB069'],[55,'#5E8C61'],[63,'#8FA89A'],[68,'#E6ECEF'],[90,'#F7F9FB']];
function vegCol(l){l=Math.abs(l);for(let i=0;i<VEG.length-1;i++){const[a,ca]=VEG[i],[b,cb]=VEG[i+1];if(l<=b)return rgb(mix(hex(ca),hex(cb),(l-a)/(b-a)));}return VEG[VEG.length-1][1];}
const BANDS=[];
for(let a=-90;a<90;a+=2){const b=Math.min(89.9,a+2),a2=Math.max(-89.9,a),col=vegCol(a+1);
for(const[l0,l1]of[[-180,0],[0,180]]){const ring=[];for(let x=l0;x<=l1;x+=10)ring.push([x,b]);for(let x=l1;x>=l0;x-=10)ring.push([x,a2]);ring.push([l0,b]);BANDS.push([col,{type:'Polygon',coordinates:[ring]}]);}}
function subsolar(date){
const r=Math.PI/180,d=(date-Date.UTC(2000,0,1,12))/864e5,g=(357.529+.98560028*d)*r,q=280.459+.98564736*d;
const L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=(23.439-3.6e-7*d)*r;
const dec=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/r,gmst=280.46061837+360.98564736629*d;
return[((ra-gmst)%360+540)%360-180,dec/r];}
function eDate(){if(preview==null)return new Date();const d=new Date();d.setHours(0,0,0,0);d.setMinutes(Math.round(preview));return d;}
const loadScript=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.append(s);});
function eSize(){
if(!earthOn)return;const dpr=Math.min(2,window.devicePixelRatio||1);E.W=innerWidth;E.H=innerHeight;
for(const c of[$('eCv'),$('eStars')]){c.width=E.W*dpr;c.height=E.H*dpr;c.getContext('2d').setTransform(dpr,0,0,dpr,0,0);}
E.R=Math.min(E.W,E.H*.78)*.44;if(E.proj)E.proj.translate([E.W/2,E.H*.57]).scale(E.R);
const sx=E.sx;sx.clearRect(0,0,E.W,E.H);sd=99;
for(let i=0;i<180;i++){sx.fillStyle=`rgba(255,255,255,${.2+rn()*.7})`;const s=rn()<.9?1:1.8;sx.fillRect(rn()*E.W,rn()*E.H,s,s);}
E.dirty=true;}
function eDraw(){
const ctx=E.ctx,path=E.path,proj=E.proj,W=E.W,H=E.H,R=E.R;ctx.clearRect(0,0,W,H);proj.rotate(E.rot);
const cx=W/2,cy=H*.57,sun=subsolar(eDate()),anti=[sun[0]+180,-sun[1]],center=[-E.rot[0],-E.rot[1]];
let g=ctx.createRadialGradient(cx,cy,R*.95,cx,cy,R*1.18);g.addColorStop(0,'rgba(90,160,255,.35)');g.addColorStop(1,'rgba(90,160,255,0)');
ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R*1.18,0,7);ctx.fill();
g=ctx.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);g.addColorStop(0,'#4FA3E6');g.addColorStop(1,'#1A5DA6');
ctx.beginPath();path({type:'Sphere'});ctx.fillStyle=g;ctx.fill();
if(E.land){ctx.save();ctx.beginPath();path(E.land);ctx.clip();
for(const[c,poly]of BANDS){ctx.beginPath();path(poly);ctx.fillStyle=c;ctx.fill();}
ctx.restore();ctx.beginPath();path(E.borders);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=.5;ctx.stroke();}
ctx.fillStyle='rgba(6,12,38,.25)';
for(const r of[90,86,82,78,74]){ctx.beginPath();path(d3.geoCircle().center(anti).radius(r)());ctx.fill();}
ctx.globalCompositeOperation='lighter';
for(const[x,y,w]of LIGHTS){const p=[x,y];if(d3.geoDistance(p,center)>1.5)continue;
const night=Math.max(0,Math.min(1,(90-d3.geoDistance(p,anti)*57.2958)/12));if(!night)continue;
const q=proj(p),s=Math.max(.6,R/260)*w,gg=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],s*3);
gg.addColorStop(0,`rgba(255,214,130,${.85*night})`);gg.addColorStop(.35,`rgba(255,170,70,${.35*night})`);gg.addColorStop(1,'rgba(255,150,50,0)');
ctx.fillStyle=gg;ctx.fillRect(q[0]-s*3,q[1]-s*3,s*6,s*6);}
ctx.globalCompositeOperation='source-over';
if(d3.geoDistance(sun,center)<1.5){const q=proj(sun);g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],R*.9);g.addColorStop(0,'rgba(255,250,225,.2)');g.addColorStop(1,'rgba(255,250,225,0)');ctx.save();ctx.beginPath();path({type:'Sphere'});ctx.clip();ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();}
ctx.beginPath();path({type:'Sphere'});ctx.strokeStyle='rgba(180,215,255,.35)';ctx.lineWidth=1;ctx.stroke();}
function eFrame(){
if(!earthOn||!E.ready){E.run=false;return;}
if(!E.drag&&(Math.abs(E.vel[0])>.01||Math.abs(E.vel[1])>.01)){E.rot=[E.rot[0]+E.vel[0],Math.max(-75,Math.min(75,E.rot[1]+E.vel[1]))];E.vel=[E.vel[0]*.94,E.vel[1]*.94];E.dirty=true;}
if(E.target){const d0=((E.target[0]-E.rot[0]+540)%360)-180,d1=E.target[1]-E.rot[1];E.rot=[E.rot[0]+d0*.12,E.rot[1]+d1*.12];E.dirty=true;if(Math.abs(d0)<.05&&Math.abs(d1)<.05)E.target=null;}
if(E.dirty&&E.W){E.dirty=false;eDraw();}
requestAnimationFrame(eFrame);}
function eStart(){if(!E.run&&E.ready&&earthOn){E.run=true;requestAnimationFrame(eFrame);}}
async function ensureEarth(){
if(E.ready){eSize();eStart();return;}if(E.loading)return;E.loading=true;$('eHint').textContent='Chargement de la Terre…';
try{if(!window.d3)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js');if(!window.topojson)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js');}
catch(e){$('eHint').textContent='Connexion internet nécessaire pour afficher la Terre';E.loading=false;return;}
E.proj=d3.geoOrthographic().clipAngle(90).precision(.6);E.path=d3.geoPath(E.proj,E.ctx);E.ready=true;eSize();eStart();
for(const u of['https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json','https://unpkg.com/world-atlas@2.0.2/countries-50m.json','https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json']){
try{const r=await fetch(u);if(!r.ok)continue;const w=await r.json(),o=w.objects.countries;E.land=topojson.feature(w,o);E.borders=topojson.mesh(w,o,(a,b)=>a!==b);break;}catch(e){}}
$('eHint').textContent=E.land?'Glisse pour faire tourner la Terre':'Carte du monde indisponible pour le moment';E.dirty=true;E.loading=false;}
function setEarth(on){earthOn=on;try{localStorage.setItem('pocketplan.earth',on?'on':'off');}catch(e){}
document.body.classList.toggle('earth',on);if(on){if(editing)setEditing(false);ensureEarth();}}
(function(){const cv=$('eCv');
cv.addEventListener('pointerdown',e=>{E.drag=true;E.last=[e.clientX,e.clientY];E.vel=[0,0];E.target=null;try{cv.setPointerCapture(e.pointerId);}catch(err){}});
cv.addEventListener('pointermove',e=>{if(!E.drag||!E.R)return;const k=70/E.R,dx=e.clientX-E.last[0],dy=e.clientY-E.last[1];
E.rot=[E.rot[0]+dx*k,Math.max(-75,Math.min(75,E.rot[1]-dy*k))];E.vel=[dx*k,-dy*k];E.last=[e.clientX,e.clientY];E.dirty=true;});
const up=()=>{E.drag=false;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
$('eHome').onclick=()=>{let c=[7.26,43.7];try{const w=JSON.parse(localStorage.getItem('pocketplan.pos'));if(w)c=w;}catch(e){}E.target=[-c[0],-c[1]+8];E.vel=[0,0];};
window.addEventListener('resize',eSize);})();
$('earthSw').onclick=()=>{setEarth(!earthOn);paintSet();};
const skyTick0=skyTick;skyTick=function(){skyTick0();E.dirty=true;};
if(earthOn){document.body.classList.add('earth');ensureEarth();}

// Mode courses : tuiles, recherche avec icônes, et anneau vert au magasin
const SKEY='pocketplan.shop';
const CATS=[['fruits','Fruits et légumes'],['frais','Frais'],['epicerie','Épicerie'],['boissons','Boissons'],['maison','Maison']];
const SI={
apple:`<path d="M12 7c-2-2-7-2-7.5 4C4 16 8 20.5 10 20.5c1 0 1.3-.5 2-.5s1 .5 2 .5c2 0 6-4.5 5.5-9.5C19 5 14 5 12 7z" fill="#FF5A5F"/><path d="M12 7c0-2 .5-3 1.5-4.5" stroke="#7A4A26" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M13.5 4c2-1.6 4-1 4.7-.5-1.3 1.8-3.3 1.8-4.7.5z" fill="#34C759"/>`,
banana:`<path d="M4.5 14.5c4 4.5 12.5 4 15-7.5l-1.6-.6c-1.5 6.5-7.5 9.5-13.4 8.1z" fill="#FFD43B"/><path d="M17.9 6.4l1-2.4" stroke="#7A5A2A" stroke-width="1.6" stroke-linecap="round"/>`,
citrus:`<circle cx="12" cy="13" r="7" fill="#FFA62B"/><circle cx="10" cy="11" r="1.2" fill="#FFC56B"/><path d="M12 6c1-2 3-3 5-2-1 2-3 2.5-5 2z" fill="#34C759"/>`,
grape:`<path d="M12 6V3" stroke="#7A4A26" stroke-width="1.5" stroke-linecap="round"/><circle cx="9.5" cy="8.5" r="2.4" fill="#8E5BD6"/><circle cx="14.5" cy="8.5" r="2.4" fill="#8E5BD6"/><circle cx="7.5" cy="12.5" r="2.4" fill="#8E5BD6"/><circle cx="12" cy="12.5" r="2.4" fill="#7C47C9"/><circle cx="16.5" cy="12.5" r="2.4" fill="#8E5BD6"/><circle cx="10" cy="16.5" r="2.4" fill="#7C47C9"/><circle cx="14" cy="16.5" r="2.4" fill="#8E5BD6"/>`,
berry:`<path d="M12 21c-4-2-7-7-6-11 2-2 10-2 12 0 1 4-2 9-6 11z" fill="#FF4D5E"/><path d="M8 8l4 2 4-2-2-2-2 1-2-1z" fill="#34C759"/><circle cx="10" cy="13" r=".7" fill="#FFE08A"/><circle cx="14" cy="13" r=".7" fill="#FFE08A"/><circle cx="12" cy="16" r=".7" fill="#FFE08A"/>`,
tomato:`<circle cx="12" cy="13.5" r="7" fill="#FF4D3D"/><path d="M8.5 8l3.5 1.5L15.5 8l-2 2.5 3 .5-4.5 1-4.5-1 3-.5z" fill="#34C759"/>`,
carrot:`<path d="M6 19L15 8l2 2L8 21c-1 .5-2.5-1-2-2z" fill="#FF8A1F"/><path d="M15 8l3-4M16 9l4-1M15 8l1-4" stroke="#34C759" stroke-width="1.6" stroke-linecap="round"/>`,
leaf:`<path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z" fill="#34C759"/><path d="M6 18L15 9" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
potato:`<ellipse cx="12" cy="13" rx="8" ry="6" fill="#D6A464" transform="rotate(-15 12 13)"/><circle cx="9" cy="12" r=".9" fill="#A87A3D"/><circle cx="14" cy="14" r=".9" fill="#A87A3D"/><circle cx="15" cy="10.5" r=".8" fill="#A87A3D"/>`,
onion:`<path d="M12 4c1 3 7 5 7 10a7 7 0 0 1-14 0c0-5 6-7 7-10z" fill="#C78BD8"/><path d="M12 9v10" stroke="#fff" stroke-width="1.2" opacity=".6"/>`,
avocado:`<path d="M12 3c4 0 6 8 6 12a6 6 0 0 1-12 0c0-4 2-12 6-12z" fill="#5B8C2A"/><path d="M12 6c3 0 4.5 6 4.5 9a4.5 4.5 0 0 1-9 0c0-3 1.5-9 4.5-9z" fill="#CDE39A"/><circle cx="12" cy="15.5" r="2.6" fill="#8B5A2B"/>`,
mushroom:`<path d="M4 12a8 7 0 0 1 16 0z" fill="#C9875B"/><rect x="9.5" y="12" width="5" height="7" rx="2" fill="#F3E3D0"/>`,
milk:`<path d="M8 3h8v3l2 3v12H6V9l2-3z" fill="#fff" stroke="#5AA9FF" stroke-width="1.6" stroke-linejoin="round"/><path d="M6 13h12v4H6z" fill="#5AA9FF"/>`,
yog:`<path d="M6 8h12l-1.5 12h-9z" fill="#fff" stroke="#7FB8FF" stroke-width="1.5" stroke-linejoin="round"/><rect x="5" y="5.5" width="14" height="3" rx="1.2" fill="#7FB8FF"/><path d="M8 13h8" stroke="#BFDBFF" stroke-width="2.4" stroke-linecap="round"/>`,
skyr:`<path d="M6 8h12l-1.5 12h-9z" fill="#fff" stroke="#34A8EB" stroke-width="1.5" stroke-linejoin="round"/><rect x="5" y="5.5" width="14" height="3" rx="1.2" fill="#34A8EB"/><text x="12" y="16.5" font-size="5.5" font-weight="800" text-anchor="middle" fill="#34A8EB" font-family="sans-serif">PRO</text>`,
cheese:`<path d="M3 15l11-8 7 4v6H3z" fill="#FFC53D"/><circle cx="9" cy="15.5" r="1.3" fill="#E8A317"/><circle cx="15" cy="13" r="1.1" fill="#E8A317"/>`,
butter:`<path d="M4 11l5-4h11v8l-5 3H4z" fill="#FFE08A"/><path d="M4 11h11v7M15 11l5-4" stroke="#E8B93D" stroke-width="1.3" fill="none"/>`,
egg:`<path d="M12 3c3.5 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2.5-10 6-10z" fill="#FFF3DC" stroke="#F0C98A" stroke-width="1.4"/>`,
ham:`<path d="M5 14c0-5 5-9 10-8 4 1 5 6 2 9-3 4-12 5-12-1z" fill="#FF9FB0"/><path d="M8 13c2-3 5-4 8-3" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
meat:`<path d="M5 12c0-4 4-7 9-6 4 1 6 5 4 8-2 4-8 5-11 3-1.5-1-2-3-2-5z" fill="#E5484D"/><circle cx="14" cy="11" r="2" fill="#FFD9D9"/>`,
chicken:`<path d="M13 4c4 0 7 3 7 7 0 3-2 5-5 5l-4 4-2-2 4-4c-2-1-3-3-3-5 0-3 1-5 3-5z" fill="#E7A35C"/><circle cx="7" cy="19.5" r="1.6" fill="#F3E3D0"/><circle cx="5" cy="17.5" r="1.4" fill="#F3E3D0"/>`,
fish:`<path d="M3 12c3-4 8-5 12-3l4-3v12l-4-3c-4 2-9 1-12-3z" fill="#5AA9E6"/><circle cx="7.5" cy="11.5" r="1" fill="#fff"/>`,
bread:`<path d="M4 11c0-4 4-6 8-6s8 2 8 6c0 1-1 1.5-1.5 1.5V19h-13v-6.5C5 12.5 4 12 4 11z" fill="#E7A35C"/><path d="M9 9l1.5 2M13 8.5l1.5 2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
pasta:`<rect x="6" y="4" width="12" height="16" rx="3" fill="#FFD27A"/><path d="M9 8v8M12 8v8M15 8v8" stroke="#E0A23A" stroke-width="1.5" stroke-linecap="round"/>`,
rice:`<path d="M7 6h10l1 14H6z" fill="#F4F1E8" stroke="#C9BFA5" stroke-width="1.3"/><path d="M7 6l1-2h8l1 2" fill="#C9BFA5"/><circle cx="10" cy="13" r=".8" fill="#C9BFA5"/><circle cx="13" cy="15" r=".8" fill="#C9BFA5"/><circle cx="14" cy="11" r=".8" fill="#C9BFA5"/>`,
cereal:`<path d="M6 5h12v15H6z" fill="#FFB547"/><path d="M6 5l2-2h10l-2 2" fill="#E89B2C"/><circle cx="10" cy="12" r="1.6" fill="#fff"/><circle cx="14" cy="11" r="1.6" fill="#fff"/><circle cx="12" cy="15" r="1.6" fill="#fff"/>`,
jar:`<rect x="6" y="7" width="12" height="13" rx="3" fill="#E8453C"/><rect x="7" y="3.5" width="10" height="4" rx="1.3" fill="#B53229"/><rect x="8" y="11" width="8" height="5" rx="1.5" fill="#fff"/><circle cx="12" cy="13.5" r="1.6" fill="#E8453C"/>`,
sauce:`<path d="M9 3h6v3l2 3v11H7V9l2-3z" fill="#C0392B"/><rect x="8.5" y="11" width="7" height="5" rx="1.2" fill="#fff"/>`,
can:`<rect x="6" y="5" width="12" height="15" rx="2.5" fill="#B8C4D0"/><rect x="6" y="9" width="12" height="7" fill="#F06A4A"/>`,
oil:`<path d="M10 3h4v3l2 3v11H8V9l2-3z" fill="#D9B53A"/><rect x="9" y="12" width="6" height="4" rx="1" fill="#fff" opacity=".7"/>`,
bag:`<path d="M6 7h12l1 13H5z" fill="#EDE6D8"/><path d="M6 7l2-3h8l2 3" fill="#D8CCB4"/><rect x="8" y="11" width="8" height="5" rx="1.2" fill="#fff"/>`,
coffee:`<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" fill="#A9744F"/><path d="M16 11h1.5a2 2 0 0 1 0 4H16" stroke="#A9744F" stroke-width="1.6" fill="none"/><path d="M9 4c-1 1 1 2 0 3M12 4c-1 1 1 2 0 3" stroke="#C9A58A" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
choco:`<rect x="5" y="4" width="14" height="16" rx="2" fill="#7B4A2E"/><path d="M5 9h14M5 14h14M12 4v16" stroke="#5E3620" stroke-width="1.3"/>`,
cookie:`<circle cx="12" cy="12" r="8" fill="#D9A15B"/><circle cx="9" cy="10" r="1.2" fill="#6B3E1F"/><circle cx="14" cy="9" r="1" fill="#6B3E1F"/><circle cx="13" cy="14.5" r="1.2" fill="#6B3E1F"/><circle cx="9" cy="15" r=".9" fill="#6B3E1F"/>`,
honey:`<rect x="6" y="8" width="12" height="12" rx="3" fill="#F5B623"/><rect x="7" y="4.5" width="10" height="4" rx="1.3" fill="#C98A10"/><rect x="8.5" y="12" width="7" height="4" rx="1" fill="#FFE29A"/>`,
salt:`<path d="M8 8h8l-1 12H9z" fill="#fff" stroke="#9AA6B8" stroke-width="1.3"/><path d="M8 8a4 3 0 0 1 8 0" fill="#9AA6B8"/>`,
water:`<path d="M10 3h4v2l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-3z" fill="#BFE3FF" stroke="#5AA9FF" stroke-width="1.3"/><path d="M8 12h8" stroke="#5AA9FF" stroke-width="1.3"/>`,
juice:`<path d="M7 8l2-4h6l2 4v12H7z" fill="#FFB347"/><rect x="9" y="11" width="6" height="5" rx="1" fill="#fff"/><circle cx="12" cy="13.5" r="1.6" fill="#FF8A1F"/>`,
soda:`<rect x="7" y="4" width="10" height="16" rx="3" fill="#E8453C"/><path d="M7 9h10M7 15h10" stroke="#fff" stroke-width="1.2" opacity=".7"/>`,
wine:`<path d="M10 3h4v4c2 1 2.5 3 2.5 5v8h-9v-8c0-2 .5-4 2.5-5z" fill="#7A1F3D"/><rect x="8.5" y="12" width="7" height="4" rx="1" fill="#F3E3D0"/>`,
beer:`<path d="M6 7h10v13H6z" fill="#F5B623"/><path d="M16 10h2a2 2 0 0 1 0 6h-2" stroke="#F5B623" stroke-width="1.8" fill="none"/><path d="M5.5 7a3 2.5 0 0 1 11 0z" fill="#fff"/>`,
clean:`<path d="M9 3h5v3h-5z" fill="#9B8CFF"/><path d="M8 8h8l1 13H7z" fill="#B7ACFF"/><circle cx="17" cy="5" r="1.2" fill="#9B8CFF"/><circle cx="19.5" cy="7" r="1" fill="#9B8CFF"/>`,
soap:`<rect x="5" y="9" width="14" height="10" rx="4" fill="#FF9EC4"/><circle cx="9" cy="6" r="1.6" fill="#8FC9FF"/><circle cx="13" cy="5" r="1.2" fill="#8FC9FF"/>`,
paper:`<rect x="5" y="6" width="11" height="13" rx="2" fill="#fff" stroke="#B8C4D0" stroke-width="1.3"/><ellipse cx="16" cy="12.5" rx="3" ry="6.5" fill="#E6ECF2" stroke="#B8C4D0" stroke-width="1.3"/><circle cx="16" cy="12.5" r="1.5" fill="#B8C4D0"/>`,
sponge:`<rect x="4" y="9" width="16" height="9" rx="2" fill="#FFD43B"/><rect x="4" y="15" width="16" height="3" rx="1" fill="#34C759"/>`,
trash:`<path d="M6 8h12l-1 12H7z" fill="#5B6475"/><path d="M9 8c0-2 1.5-4 3-4s3 2 3 4" stroke="#5B6475" stroke-width="1.6" fill="none"/>`,
brush:`<rect x="10.5" y="9" width="3" height="12" rx="1.5" fill="#5AA9FF"/><rect x="9" y="3" width="6" height="6" rx="1.5" fill="#fff" stroke="#9AA6B8" stroke-width="1.2"/>`,
frozen:`<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" stroke="#5AC8FA" stroke-width="2" stroke-linecap="round"/>`,
pizza:`<path d="M12 21L4 6c5-2 11-2 16 0z" fill="#F5C26B"/><path d="M4 6c5-2 11-2 16 0" stroke="#D99A3D" stroke-width="2" fill="none"/><circle cx="11" cy="10" r="1.5" fill="#E5484D"/><circle cx="14" cy="13" r="1.3" fill="#E5484D"/>`,
pet:`<path d="M8 6.5a2 2 0 1 0-2.5 2.5L15 18.5a2 2 0 1 0 2.5-2.5 2 2 0 1 0-2.5-2.5L9.5 4a2 2 0 1 0-1.5 2.5z" fill="#D9C7A8"/>`};
const SB={apple:'#FFECEC',banana:'#FFF8D6',citrus:'#FFF1DE',grape:'#F2EAFB',berry:'#FFEBEE',tomato:'#FFEDEB',carrot:'#FFF0E0',leaf:'#E6F8EA',potato:'#F8EEDF',onion:'#F6ECFA',avocado:'#EEF6E2',mushroom:'#F8EEE6',milk:'#E8F3FF',yog:'#EEF6FF',skyr:'#E6F5FD',cheese:'#FFF5D9',butter:'#FFF8DD',egg:'#FFF8EC',ham:'#FFEFF2',meat:'#FDEBEC',chicken:'#FDF1E4',fish:'#E8F4FC',bread:'#FDEEDD',pasta:'#FFF5D9',rice:'#F6F3EC',cereal:'#FFF2DF',jar:'#FFECEA',sauce:'#FDECEA',can:'#EEF2F6',oil:'#FBF4DD',bag:'#F4F0E8',coffee:'#F5EBE3',choco:'#F3E9E3',cookie:'#FAF0E2',honey:'#FFF5DC',salt:'#EEF1F5',water:'#E8F5FF',juice:'#FFF2E0',soda:'#FDECEA',wine:'#F7E8EE',beer:'#FFF5DC',clean:'#F0EDFF',soap:'#FFEEF5',paper:'#EEF2F6',sponge:'#FFF8D6',trash:'#ECEEF2',brush:'#E8F3FF',frozen:'#E6F7FD',pizza:'#FFF3E0',pet:'#F6F0E6'};
const CATALOG=('Pommes,apple,fruits;Poires,apple,fruits;Bananes,banana,fruits;Oranges,citrus,fruits;Citrons,citrus,fruits;Clémentines,citrus,fruits;Pamplemousse,citrus,fruits;Raisin,grape,fruits;Fraises,berry,fruits;Framboises,berry,fruits;Myrtilles,berry,fruits;Cerises,berry,fruits;Kiwis,apple,fruits;Ananas,citrus,fruits;Mangue,citrus,fruits;Pêches,apple,fruits;Abricots,citrus,fruits;Melon,citrus,fruits;Pastèque,berry,fruits;Avocats,avocado,fruits;Tomates,tomato,fruits;Tomates cerises,tomato,fruits;Carottes,carrot,fruits;Salade,leaf,fruits;Épinards,leaf,fruits;Courgettes,leaf,fruits;Concombre,leaf,fruits;Brocoli,leaf,fruits;Chou-fleur,leaf,fruits;Haricots verts,leaf,fruits;Poireaux,leaf,fruits;Poivrons,tomato,fruits;Aubergines,grape,fruits;Pommes de terre,potato,fruits;Patates douces,potato,fruits;Oignons,onion,fruits;Échalotes,onion,fruits;Ail,onion,fruits;Champignons,mushroom,fruits;Persil,leaf,fruits;Basilic,leaf,fruits;Herbes aromatiques,leaf,fruits;Radis,tomato,fruits;Betteraves,onion,fruits;'+
'Lait,milk,frais;Lait d\'avoine,milk,frais;Lait d\'amande,milk,frais;Skyr,skyr,frais;Yaourts,yog,frais;Yaourts grecs,yog,frais;Fromage blanc,yog,frais;Crème fraîche,yog,frais;Petits suisses,yog,frais;Desserts,yog,frais;Beurre,butter,frais;Margarine,butter,frais;Œufs,egg,frais;Comté,cheese,frais;Emmental,cheese,frais;Gruyère râpé,cheese,frais;Mozzarella,cheese,frais;Parmesan,cheese,frais;Camembert,cheese,frais;Chèvre,cheese,frais;Feta,cheese,frais;Raclette,cheese,frais;Fromage,cheese,frais;Jambon,ham,frais;Jambon cru,ham,frais;Bacon,ham,frais;Lardons,ham,frais;Saucisson,ham,frais;Chorizo,ham,frais;Blanc de poulet,chicken,frais;Poulet,chicken,frais;Escalopes de dinde,chicken,frais;Steak haché,meat,frais;Bœuf,meat,frais;Porc,meat,frais;Saucisses,meat,frais;Merguez,meat,frais;Agneau,meat,frais;Saumon,fish,frais;Saumon fumé,fish,frais;Cabillaud,fish,frais;Crevettes,fish,frais;Surimi,fish,frais;Tofu,cheese,frais;Houmous,yog,frais;Pâte feuilletée,bread,frais;Pâte à pizza,pizza,frais;Pizza,pizza,frais;Quiche,pizza,frais;Glaces,frozen,frais;Légumes surgelés,frozen,frais;Frites surgelées,frozen,frais;Poisson pané,fish,frais;'+
'Pain,bread,epicerie;Pain de mie,bread,epicerie;Baguette,bread,epicerie;Croissants,bread,epicerie;Brioche,bread,epicerie;Biscottes,cookie,epicerie;Pâtes,pasta,epicerie;Spaghetti,pasta,epicerie;Riz,rice,epicerie;Semoule,rice,epicerie;Quinoa,rice,epicerie;Lentilles,rice,epicerie;Pois chiches,can,epicerie;Haricots rouges,can,epicerie;Céréales,cereal,epicerie;Muesli,cereal,epicerie;Flocons d\'avoine,cereal,epicerie;Farine,bag,epicerie;Sucre,bag,epicerie;Levure,bag,epicerie;Sel,salt,epicerie;Poivre,salt,epicerie;Épices,salt,epicerie;Bouillon,salt,epicerie;Huile d\'olive,oil,epicerie;Huile,oil,epicerie;Vinaigre,oil,epicerie;Moutarde,jar,epicerie;Mayonnaise,jar,epicerie;Ketchup,sauce,epicerie;Sauce tomate,jar,epicerie;Sauce soja,sauce,epicerie;Pesto,jar,epicerie;Coulis de tomate,jar,epicerie;Confiture,honey,epicerie;Miel,honey,epicerie;Pâte à tartiner,choco,epicerie;Chocolat,choco,epicerie;Chocolat noir,choco,epicerie;Chocolat en poudre,choco,epicerie;Biscuits,cookie,epicerie;Gâteaux,cookie,epicerie;Cookies,cookie,epicerie;Chips,bag,epicerie;Bonbons,berry,epicerie;Café,coffee,epicerie;Café en grains,coffee,epicerie;Capsules de café,coffee,epicerie;Thé,coffee,epicerie;Tisane,coffee,epicerie;Conserves,can,epicerie;Thon en boîte,can,epicerie;Maïs,can,epicerie;Petits pois,can,epicerie;Soupe,can,epicerie;Lait de coco,can,epicerie;Compote,yog,epicerie;Amandes,bag,epicerie;Noix,bag,epicerie;'+
'Eau,water,boissons;Eau gazeuse,water,boissons;Jus d\'orange,juice,boissons;Jus de pomme,juice,boissons;Jus de fruits,juice,boissons;Sirop,juice,boissons;Soda,soda,boissons;Coca,soda,boissons;Limonade,soda,boissons;Thé glacé,soda,boissons;Boisson énergétique,soda,boissons;Vin rouge,wine,boissons;Vin blanc,wine,boissons;Rosé,wine,boissons;Champagne,wine,boissons;Bière,beer,boissons;'+
'Papier toilette,paper,maison;Essuie-tout,paper,maison;Mouchoirs,paper,maison;Film alimentaire,paper,maison;Papier aluminium,paper,maison;Couches,paper,maison;Lessive,clean,maison;Adoucissant,clean,maison;Liquide vaisselle,clean,maison;Tablettes lave-vaisselle,clean,maison;Produit ménager,clean,maison;Javel,clean,maison;Éponges,sponge,maison;Sacs poubelle,trash,maison;Savon,soap,maison;Gel douche,soap,maison;Shampoing,soap,maison;Après-shampoing,soap,maison;Déodorant,soap,maison;Dentifrice,brush,maison;Brosse à dents,brush,maison;Rasoirs,brush,maison;Croquettes,pet,maison;Litière,pet,maison;Piles,bag,maison;Ampoules,bag,maison').split(';').map(s=>s.split(','));
const KW=[[/skyr|proteine/,'skyr','frais'],[/yaourt|creme|dessert|faisselle/,'yog','frais'],[/fromage|emmental|gruyere|brie|roquefort/,'cheese','frais'],[/poisson|saumon|thon|cabillaud|sardine|truite/,'fish','frais'],[/poulet|dinde|canard/,'chicken','frais'],[/boeuf|steak|viande|porc|veau|agneau|saucisse/,'meat','frais'],[/jambon|bacon|lardon/,'ham','frais'],[/surgele|glace/,'frozen','frais'],[/sauce|confiture|bocal|tartiner/,'jar','epicerie'],[/gateau|biscuit|cookie|madeleine/,'cookie','epicerie'],[/chocolat|cacao/,'choco','epicerie'],[/the|tisane|cafe/,'coffee','epicerie'],[/jus|nectar/,'juice','boissons'],[/biere/,'beer','boissons'],[/^vin|champagne/,'wine','boissons'],[/soda|cola|limonade/,'soda','boissons'],[/eau/,'water','boissons'],[/savon|gel|shampo|deo/,'soap','maison'],[/dentifrice|brosse/,'brush','maison'],[/nettoy|javel|lessive|liquide|vaisselle/,'clean','maison'],[/fruit|baie/,'berry','fruits'],[/legume|chou|courgette|aubergine|haricot|epinard|poireau|brocoli|concombre|celeri|navet|fenouil/,'leaf','fruits']];
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/œ/g,'oe').trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let shop=null;try{shop=JSON.parse(localStorage.getItem(SKEY));}catch(e){}
if(!shop||!Array.isArray(shop.items)){shop={items:[],next:1};
['Pommes','Bananes','Tomates','Salade','Lait','Skyr','Comté','Beurre','Œufs','Pain','Pâtes','Café','Eau','Papier toilette','Lessive'].forEach(n=>{const c=CATALOG.find(x=>x[0]===n);shop.items.push({id:shop.next++,n,i:c[1],c:c[2],q:0,g:false});});}
const ssave=()=>{try{localStorage.setItem(SKEY,JSON.stringify(shop));}catch(e){}};
let chip='all',sview='prep',sres=[];
const sic=k=>`<div class="sic" style="background:${SB[k]||'#EEF2F7'}"><svg viewBox="0 0 24 24">${SI[k]||SI.bag}</svg></div>`;
const catName=c=>(CATS.find(x=>x[0]===c)||['', 'Épicerie'])[1];
function ringSvg(p,size,stroke,dark){const r=size/2-stroke/2-1,c=2*Math.PI*r,m=size/2;
return`<svg class="rg" viewBox="0 0 ${size} ${size}"><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="${dark?'rgba(255,255,255,.18)':'#E4ECF5'}" stroke-width="${stroke}"/><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="#34C759" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${m} ${m})" style="transition:stroke-dasharray .5s"/><g transform="translate(${m-size*.18} ${m-size*.18}) scale(${size*.36/24})" fill="none" stroke="#34C759" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.2l2.2 10.5h10.2L20 7H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/></g></svg>`;}
function guess(name){const n=norm(name);let best=null;
for(const c of CATALOG){const m=norm(c[0]);if(m===n)return c;if(n.includes(m)&&(!best||m.length>norm(best[0]).length))best=c;}
if(best)return[name,best[1],best[2]];for(const[re,i,c]of KW)if(re.test(n))return[name,i,c];
return[name,'bag',chip!=='all'?chip:'epicerie'];}
function renderShop(){
document.body.classList.toggle('store',sview==='store');
$('prep').hidden=sview!=='prep';$('store').hidden=sview!=='store';
if(sview==='store')return renderStore();
$('shTitle').textContent='Courses';$('shSub').textContent='Touche une tuile pour l’ajouter';
$('chips').innerHTML=[['all','Tout'],...CATS].map(([k,n])=>`<button type="button" class="chip${chip===k?' on':''}" data-c="${k}">${n}</button>`).join('');
const q=$('q').value.trim();
if(q){$('tiles').innerHTML='';renderResults(q);}else{$('results').innerHTML='';renderTiles();}
renderBar();}
function renderTiles(){
const list=shop.items.filter(it=>chip==='all'||it.c===chip);
$('tiles').innerHTML=list.map(it=>`<button type="button" class="tile${it.q?' sel':''}" data-id="${it.id}">${it.q?`<span class="badge">${it.q}</span>`:''}${sic(it.i)}<span class="tn">${esc(it.n)}</span></button>`).join('')+`<button type="button" class="tile addt" id="addTile" aria-label="Ajouter un article">+</button>`;}
function renderResults(q){
const n=norm(q),seen=new Set();sres=[];
shop.items.forEach(it=>{if(norm(it.n).includes(n)){seen.add(norm(it.n));sres.push({n:it.n,i:it.i,c:it.c,it});}});
const cat=CATALOG.filter(c=>!seen.has(norm(c[0]))&&norm(c[0]).includes(n)).sort((a,b)=>norm(a[0]).indexOf(n)-norm(b[0]).indexOf(n));
cat.slice(0,Math.max(0,14-sres.length)).forEach(c=>sres.push({n:c[0],i:c[1],c:c[2]}));
const exact=sres.some(r=>norm(r.n)===n),g=guess(q);
let h=sres.length?'<div class="lbl">Résultats</div>':'';
h+=sres.map((r,k)=>`<div class="res" data-k="${k}">${sic(r.i)}<div class="nm">${esc(r.n)}<small>${catName(r.c)}${r.it?' · dans tes tuiles':''}</small></div><span class="p">${r.it?(r.it.q?r.it.q:'✓'):'+'}</span></div>`).join('');
if(!exact)h+=`<div class="res new" data-k="new">${sic(g[1])}<div class="nm">Créer « ${esc(q)} »<small>${catName(g[2])} · nouvelle tuile</small></div><span class="p">+</span></div>`;
$('results').innerHTML=h;}
function addFrom(r){
let it=r.it||shop.items.find(x=>norm(x.n)===norm(r.n));
if(it)it.q++;else{it={id:shop.next++,n:r.n,i:r.i,c:r.c,q:1,g:false};shop.items.push(it);}
ssave();toast('« '+it.n+' » ajouté');$('q').value='';$('q').blur();renderShop();}
function renderBar(){
const ch=shop.items.filter(i=>i.q>0),n=ch.length,got=ch.filter(i=>i.g).length;
$('miniRing').innerHTML=ringSvg(n?got/n:0,42,4,true);
$('sCount').textContent=n?n+(n>1?' articles choisis':' article choisi'):'Aucun article choisi';
$('goStore').disabled=!n;}
function renderStore(){
const ch=shop.items.filter(i=>i.q>0),tot=ch.length,got=ch.filter(i=>i.g).length;
$('shTitle').textContent='Au magasin';$('shSub').textContent='Coche au fur et à mesure';
$('ringCard').innerHTML=ringSvg(tot?got/tot:0,84,8)+`<div><b>${got} sur ${tot}</b><small>${tot-got?'Encore '+(tot-got)+(tot-got>1?' articles à prendre':' article à prendre'):'Tout est dans le caddie !'}</small></div>`;
$('storeList').innerHTML=CATS.map(([k,name])=>{const l=ch.filter(i=>i.c===k).sort((a,b)=>a.g-b.g);if(!l.length)return'';
return`<div class="sec2">${sic(l[0].i)}${name}</div>`+l.map(it=>`<div class="big${it.g?' got':''}" data-id="${it.id}">${sic(it.i)}<div class="nm">${esc(it.n)}<small>${it.q>1?'x'+it.q:'1'}</small></div><div class="bigck"></div></div>`).join('');}).join('');}
function openShop(){sview='prep';chip='all';$('q').value='';document.body.classList.add('shop');if(editing)setEditing(false);renderShop();$('shop').scrollTop=0;}
function closeShop(){document.body.classList.remove('shop','store');render();}
$('cartOn').onclick=e=>{e.stopPropagation();openShop();};
$('cartOff').onclick=closeShop;
$('goStore').onclick=()=>{sview='store';renderShop();$('shop').scrollTop=0;};
$('backPrep').onclick=()=>{sview='prep';renderShop();};
$('chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;chip=b.dataset.c;$('q').value='';renderShop();};
$('q').addEventListener('input',renderShop);
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const q=$('q').value.trim();if(!q)return;const n=norm(q),r=sres.find(x=>norm(x.n)===n);if(r)addFrom(r);else{const g=guess(q);addFrom({n:q.charAt(0).toUpperCase()+q.slice(1),i:g[1],c:g[2]});}}});
$('results').onclick=e=>{const row=e.target.closest('.res');if(!row)return;const q=$('q').value.trim();
if(row.dataset.k==='new'){const g=guess(q);addFrom({n:q.charAt(0).toUpperCase()+q.slice(1),i:g[1],c:g[2]});}else addFrom(sres[+row.dataset.k]);};
(function(){const t=$('tiles');let timer=null,longDone=false,sx=0,sy=0;
t.addEventListener('pointerdown',e=>{const b=e.target.closest('.tile[data-id]');if(!b)return;longDone=false;sx=e.clientX;sy=e.clientY;clearTimeout(timer);
timer=setTimeout(()=>{longDone=true;const it=shop.items.find(x=>x.id===+b.dataset.id);if(!it)return;if(navigator.vibrate)navigator.vibrate(15);
if(it.q){it.q=0;it.g=false;ssave();renderShop();}else ask('Retirer cette tuile ?','« '+it.n+' »',()=>{shop.items=shop.items.filter(x=>x!==it);ssave();renderShop();});},500);});
t.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)clearTimeout(timer);});
['pointerup','pointercancel','pointerleave'].forEach(ev=>t.addEventListener(ev,()=>clearTimeout(timer)));
t.addEventListener('contextmenu',e=>e.preventDefault());
t.addEventListener('click',e=>{if(e.target.closest('#addTile')){$('q').focus();return;}const b=e.target.closest('.tile[data-id]');if(!b||longDone)return;
const it=shop.items.find(x=>x.id===+b.dataset.id);if(!it)return;it.q++;if(navigator.vibrate)navigator.vibrate(8);ssave();renderTiles();renderBar();});})();
$('storeList').onclick=e=>{const row=e.target.closest('.big');if(!row)return;const it=shop.items.find(x=>x.id===+row.dataset.id);if(!it)return;
it.g=!it.g;if(it.g&&navigator.vibrate)navigator.vibrate(10);ssave();renderStore();
const ch=shop.items.filter(i=>i.q>0);if(ch.length&&ch.every(i=>i.g)){confetti(innerWidth/2,innerHeight*.3,110);setTimeout(()=>confetti(innerWidth*.25,innerHeight*.45,50),250);setTimeout(()=>confetti(innerWidth*.75,innerHeight*.45,50),450);
toast('Courses terminées, bravo !');setTimeout(()=>{if(!shop.items.filter(i=>i.q>0).every(i=>i.g))return;shop.items.forEach(i=>{i.q=0;i.g=false;});ssave();sview='prep';renderShop();},2600);}};

// Remise à zéro chaque matin
function newDayCheck(){if(state.day!==today()){state.day=today();state.tasks=state.tasks.filter(t=>!t.date||t.date>=today());state.tasks.forEach(t=>t.done=false);save();render();}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){newDayCheck();skyTick();loadWeather();}});
setInterval(()=>{newDayCheck();skyTick();},60000);
newDayCheck();render();skyTick();loadWeather();
