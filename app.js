const KEY='miniPlanning.v1';
const DEFAULTS=[['Faire le lit','matin'],['Mettre la machine à laver en marche','matin'],['Ranger la table','journee'],['Nettoyer la salle de bain','journee'],['Débarrasser la vaisselle','soir'],['Mettre le lave-vaisselle en marche','soir']];
const SLOTS=[
['matin','Matin',`<svg viewBox='0 0 24 24' fill='none' stroke-linecap='round' stroke-width='1.9'><path d='M7 17a5 5 0 0 1 10 0' stroke='#FF9F0A'/><path d='M12 7v2.5M5.2 10.2l1.7 1.7M18.8 10.2l-1.7 1.7M3 17h18' stroke='#FF9F0A'/></svg>`],
['journee','Journée',`<svg viewBox='0 0 24 24'><circle cx='12' cy='12' r='4.4' fill='#FFC53D'/><path d='M12 2.8v2.2M12 19v2.2M2.8 12H5M19 12h2.2M5.5 5.5l1.5 1.5M17 17l1.5 1.5M5.5 18.5L7 17M17 7l1.5-1.5' stroke='#FFC53D' stroke-width='1.8' stroke-linecap='round'/></svg>`],
['soir','Soir',`<svg viewBox='0 0 24 24'><path d='M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z' fill='#5E6AD2'/></svg>`]
];
const $=id=>document.getElementById(id);
document.addEventListener('touchstart',()=>{},{passive:true});
const today=()=>new Date().toLocaleDateString('fr-CA');
const slotNow=()=>{const h=new Date().getHours();return h<11?'matin':h<18?'journee':'soir';};
const dow=()=>new Date().getDay();
const DN=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],ORD=[1,2,3,4,5,6,0];
const REP=[['every','Chaque jour'],['today','Aujourd’hui'],['days','Jours…']];
const DAYS=[[1,'L'],[2,'M'],[3,'M'],[4,'J'],[5,'V'],[6,'S'],[0,'D']];
const BRAVO={matin:'Le matin est bouclé !',journee:'La journée est bouclée !',soir:'La soirée est bouclée !'};
const isToday=t=>(t.date?t.date===today():true)&&(!t.days||!t.days.length||t.days.includes(dow()));
const isNow=t=>t.at==null||nowMin()>=t.at;
const meta=t=>[t.date?'Aujourd’hui seulement':(t.days&&t.days.length&&t.days.length<7?ORD.filter(d=>t.days.includes(d)).map(d=>DN[d]).join(' · '):''),t.at!=null?'à '+fmt(t.at):''].filter(Boolean).join(' · ');
let state=null;try{state=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!state||!Array.isArray(state.tasks)){state={day:today(),tasks:DEFAULTS.map(([t,s],i)=>({id:i+1,text:t,slot:s,done:false})),next:DEFAULTS.length+1};}
state.tasks.forEach(t=>{if(!t.slot){const d=DEFAULTS.find(x=>x[0]===t.text);t.slot=d?d[1]:'journee';}});
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
save();
let editing=false,justLong=false,justDrag=false,mode='idle',rec=null,pending=null,tt=null,st=null,addSlot=slotNow(),addRep='every',addDays=[],drag=null,sheetT=null,sRep='every',sDays=[],addAt=null,sAt=null;
const list=$('list'),bar=$('bar'),empty=$('empty'),dock=$('dock');
$('date').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const TRASH=`<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M4 7h16M10 7V4.8c0-.4.4-.8.8-.8h2.4c.4 0 .8.4.8.8V7M6.5 7l.9 12.2c.1.9.8 1.6 1.7 1.6h5.8c.9 0 1.6-.7 1.7-1.6L17.5 7M10 11v6M14 11v6'/></svg>`;

// Liste par moments de la journée
function render(){
list.innerHTML='';
SLOTS.forEach(([key,name,icon])=>{
const all=state.tasks.filter(t=>t.slot===key);
const shown=editing?all:all.filter(t=>isToday(t)&&isNow(t)&&!t.done);
if(!editing&&!shown.length)return;
const sec=document.createElement('div');sec.className='section';
const left=all.filter(t=>isToday(t)&&isNow(t)&&!t.done).length;
const h=document.createElement('div');h.className='sec-title';
h.innerHTML=icon+'<span>'+name+'</span>'+(left?'<span class="count">'+left+'</span>':'');
sec.append(h);
const z=document.createElement('div');z.className='zone';z.dataset.slot=key;
shown.forEach(t=>z.append(makeRow(t)));
if(editing&&!shown.length){const hi=document.createElement('div');hi.className='hint';hi.textContent='Glisse une tâche ici';z.append(hi);}
sec.append(z);list.append(sec);
});
const td=state.tasks.filter(isToday),total=td.length,done=td.filter(t=>t.done).length;
bar.style.width=total?(done/total*100)+'%':'0%';
empty.style.display=(!editing&&total&&done===total)?'block':'none';
}
function makeRow(t){
const row=document.createElement('div');row.className='item'+(t.done?' done':'')+(isToday(t)&&isNow(t)?'':' off');row.dataset.id=t.id;
const c=document.createElement('button');c.className='check'+(t.done?' on':'');c.setAttribute('aria-label','Terminer');
c.onclick=()=>{if(editing||justLong||t.done)return;complete(t.id,row,c);};
const l=document.createElement('div');l.className='label';l.textContent=t.text;
const m=meta(t);if(m){const s=document.createElement('span');s.className='meta';s.textContent=m;l.append(s);}
const d=document.createElement('button');d.className='trash';d.setAttribute('aria-label','Supprimer');d.innerHTML=TRASH;
d.onclick=e=>{e.stopPropagation();askDelete(t);};
row.append(c,l,d);longPress(row);dragHandlers(row);
return row;
}
function complete(id,row,c){
c.classList.add('on');
if(navigator.vibrate)navigator.vibrate(10);
const r=row.getBoundingClientRect();
setTimeout(()=>row.classList.add('out'),180);
setTimeout(()=>{const t=state.tasks.find(x=>x.id===id);if(!t)return;t.done=true;save();render();snack(t);celebrate(t,r.left+r.width/2,r.top+r.height/2);},650);
const td=state.tasks.filter(isToday);
bar.style.width=((td.filter(t=>t.done).length+1)/td.length*100)+'%';
}
// Annuler une coche
function snack(t){
$('snackText').textContent='« '+t.text+' » terminée';
$('undo').onclick=()=>{t.done=false;save();render();$('snack').classList.remove('show');};
$('snack').classList.add('show');clearTimeout(st);st=setTimeout(()=>$('snack').classList.remove('show'),4500);
}
// Petite célébration
function celebrate(t,x,y){
const left=state.tasks.filter(z=>isToday(z)&&!z.done);
if(!left.length){confetti(innerWidth/2,innerHeight*.35,90);toast('Bravo, tout est fait pour aujourd’hui !');}
else if(!left.some(z=>z.slot===t.slot)){confetti(x,y,40);toast(BRAVO[t.slot]);}
}
function confetti(x,y,n){
const C=['#0A8FFF','#52C7FF','#FFC53D','#34C759','#FF7A59','#B58CFF'];
for(let i=0;i<n;i++){const e=document.createElement('i');e.className='cf';e.style.background=C[i%6];e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);
const a=Math.random()*Math.PI*2,s=60+Math.random()*150,dx=Math.cos(a)*s,dy=Math.sin(a)*s-110,rot=Math.random()*720-360;
const an=e.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${dx*.7}px,${dy}px) rotate(${rot/2}deg)`,opacity:1,offset:.35},{transform:`translate(${dx}px,${dy+320}px) rotate(${rot}deg)`,opacity:0}],{duration:1300+Math.random()*700,easing:'cubic-bezier(.2,.6,.4,1)'});
an.onfinish=()=>e.remove();}
}
function addTask(v,slot){
v=v.trim();if(!v)return;
v=v.charAt(0).toUpperCase()+v.slice(1);
const t={id:state.next++,text:v,slot:slot||'journee',done:false};
if(addRep==='today')t.date=today();
if(addRep==='days'&&addDays.length)t.days=[...addDays];
if(addAt!=null)t.at=addAt;
state.tasks.push(t);save();render();
toast(isToday(t)&&isNow(t)?'Tâche ajoutée':'Tâche ajoutée · '+meta(t));
}
// Choisir les jours d'une tâche
function seg(el,items,on,tap){el.innerHTML='';items.forEach(([v,l])=>{const b=document.createElement('button');b.type='button';b.textContent=l;if(on(v))b.className='on';b.addEventListener('pointerdown',e=>e.preventDefault());b.onclick=()=>tap(v);el.append(b);});}
const tog=(a,v)=>a.includes(v)?a.filter(x=>x!==v):[...a,v];
// Choisir l'heure d'arrivée d'une tâche
const CLK=`<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'><circle cx='12' cy='12' r='8.5'/><path d='M12 7.5V12l3 2'/></svg>`;
const p2=n=>String(n).padStart(2,'0');
function tpick(el,get,set){const v=get();el.classList.toggle('tpick',v!=null);
const keep=b=>b.addEventListener('pointerdown',e=>e.preventDefault());
if(v==null){el.innerHTML=`<button type='button' class='tadd'>${CLK}<span>Choisir une heure</span></button>`;keep(el.firstChild);el.firstChild.onclick=()=>set((Math.floor(nowMin()/60)+1)%24*60);return;}
el.innerHTML=`${CLK}<span>Arrive à</span><div class='tdig'><div class='col' data-s='h'><i>▲</i><b>${p2(Math.floor(v/60))}</b><i>▼</i></div><span>:</span><div class='col' data-s='m'><i>▲</i><b>${p2(v%60)}</b><i>▼</i></div></div><button type='button' class='tx' aria-label='Sans heure'>✕</button>`;
el.querySelectorAll('.col').forEach(c=>{const hr=c.dataset.s==='h';let y0=null,acc=0,cur=v;
const step=k=>{let h=Math.floor(cur/60),m=cur%60;if(hr)h=(h+k+240)%24;else m=(m+k*5+600)%60;cur=h*60+m;c.querySelector('b').textContent=p2(hr?h:m);};
c.addEventListener('pointerdown',e=>{e.preventDefault();y0=e.clientY;acc=0;try{c.setPointerCapture(e.pointerId);}catch(err){}});
c.addEventListener('pointermove',e=>{if(y0==null)return;const d=Math.trunc((y0-e.clientY)/16);if(d!==acc){step(d-acc);acc=d;if(navigator.vibrate)navigator.vibrate(3);}});
c.addEventListener('pointerup',e=>{if(y0==null)return;y0=null;if(!acc){const r=c.getBoundingClientRect();step(e.clientY<r.top+r.height/2?1:-1);}set(cur);});
c.addEventListener('pointercancel',()=>{if(y0==null)return;y0=null;set(cur);});});
const x=el.querySelector('.tx');keep(x);x.onclick=()=>set(null);}
function openSheet(t){sheetT=t;sRep=t.date?'today':(t.days&&t.days.length?'days':'every');sDays=t.days?[...t.days]:[dow()];sAt=t.at??null;$('sName').textContent='« '+t.text+' »';paintSheet();$('sheet').classList.add('show');}
function paintSheet(){seg($('sRep'),REP,v=>v===sRep,v=>{sRep=v;paintSheet();});$('sDays').classList.toggle('show',sRep==='days');seg($('sDays'),DAYS,v=>sDays.includes(v),v=>{sDays=tog(sDays,v);paintSheet();});tpick($('sAt'),()=>sAt,v=>{sAt=v;paintSheet();});}
$('sNo').onclick=()=>$('sheet').classList.remove('show');
$('sheet').onclick=e=>{if(e.target.id==='sheet')$('sheet').classList.remove('show');};
$('sOk').onclick=()=>{const t=sheetT;t.date=sRep==='today'?today():null;t.days=sRep==='days'&&sDays.length?[...sDays]:null;t.at=sAt;save();render();$('sheet').classList.remove('show');};

// Appui long : mode modification qui tremble
function longPress(el){
let timer=null,x=0,y=0;
el.addEventListener('pointerdown',e=>{
if(editing)return;x=e.clientX;y=e.clientY;clearTimeout(timer);
timer=setTimeout(()=>{justLong=true;setTimeout(()=>justLong=false,600);if(navigator.vibrate)navigator.vibrate(15);setEditing(true);},500);
});
el.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x)>10||Math.abs(e.clientY-y)>10)clearTimeout(timer);});
['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,()=>clearTimeout(timer)));
el.addEventListener('contextmenu',e=>e.preventDefault());
}
function setEditing(on){editing=on;document.body.classList.toggle('editing',on);if(on)setMode('idle');render();}
$('ok').onclick=e=>{e.stopPropagation();setEditing(false);};
document.addEventListener('click',e=>{if(editing&&e.target.isConnected&&!justLong&&!justDrag&&!e.target.closest('.item,.modal,.ok,.reset,.gear,.cartb,.section'))setEditing(false);});
function ask(title,sub,fn){pending=fn;$('mTitle').textContent=title;$('mName').textContent=sub;$('modal').classList.add('show');}
function askDelete(t){ask('Supprimer cette tâche pour toujours ?','« '+t.text+' »',()=>{state.tasks=state.tasks.filter(x=>x.id!==t.id);save();render();});}
$('reset').onclick=e=>{e.stopPropagation();ask('Remettre la journée à zéro ?','Toutes les tâches seront décochées.',()=>{state.tasks.forEach(t=>t.done=false);save();render();toast('Journée remise à zéro');});};
function closeModal(){$('modal').classList.remove('show');pending=null;}
$('no').onclick=closeModal;
$('yes').onclick=()=>{const fn=pending;closeModal();if(fn)fn();};
$('modal').onclick=e=>{if(e.target.id==='modal')closeModal();};

// Glisser une tâche d'une section à l'autre
function dragHandlers(row){
row.addEventListener('pointerdown',e=>{
if(!editing||e.target.closest('.trash'))return;
drag={row,x0:e.clientX,y0:e.clientY,started:false};
try{row.setPointerCapture(e.pointerId);}catch(err){}
});
row.addEventListener('pointermove',e=>{
if(!drag||drag.row!==row)return;
if(!drag.started){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<6)return;beginDrag();}
e.preventDefault();moveDrag(e.clientX,e.clientY);
});
row.addEventListener('pointerup',endDrag);
row.addEventListener('pointercancel',endDrag);
}
// Mouvement fluide : la carte suit le doigt avec une très légère souplesse
function paintCard(d){
d.cx+=(d.tx-d.cx)*0.42;d.cy+=(d.ty-d.cy)*0.42;
const v=d.tx-d.cx;d.rot+=(Math.max(-2.5,Math.min(2.5,v*0.12))-d.rot)*0.25;
d.row.style.transform=`translate3d(${d.cx}px,${d.cy}px,0) rotate(${d.rot}deg) scale(1.03)`;
}
function loop(){
if(!drag||!drag.started)return;
paintCard(drag);
if(drag.y<90)window.scrollBy(0,-6);else if(drag.y>innerHeight-150)window.scrollBy(0,6);
drag.raf=requestAnimationFrame(loop);
}
function flip(move){
const els=[...list.querySelectorAll('.item:not(.dragging),.placeholder')];
const before=new Map(els.map(e=>[e,e.getBoundingClientRect().top]));
move();
els.forEach(e=>{const dy=before.get(e)-e.getBoundingClientRect().top;if(!dy)return;
e.style.transition='none';e.style.transform=`translateY(${dy}px)`;
requestAnimationFrame(()=>{e.style.transition='transform .28s cubic-bezier(.2,.8,.2,1)';e.style.transform='';});});
}
function beginDrag(){
const r=drag.row.getBoundingClientRect();
drag.started=true;drag.offX=drag.x0-r.left;drag.offY=drag.y0-r.top;
drag.cx=drag.tx=r.left;drag.cy=drag.ty=r.top;drag.rot=0;drag.y=drag.y0;
const ph=document.createElement('div');ph.className='placeholder';ph.style.height=r.height+'px';
drag.row.parentNode.insertBefore(ph,drag.row);drag.ph=ph;
document.body.classList.add('drag-on');
drag.row.style.width=r.width+'px';
drag.row.classList.add('dragging');
paintCard(drag);
if(navigator.vibrate)navigator.vibrate(8);
drag.raf=requestAnimationFrame(loop);
}
function moveDrag(x,y){
drag.tx=x-drag.offX;drag.ty=y-drag.offY;drag.y=y;
let best=null,bd=1e9;
document.querySelectorAll('.section').forEach(s=>{const r=s.getBoundingClientRect();const d=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0;if(d<bd){bd=d;best=s;}});
if(!best)return;
const zone=best.querySelector('.zone'),ph=drag.ph;
const items=[...zone.querySelectorAll('.item:not(.dragging)')];
const next=items.find(it=>{const r=it.getBoundingClientRect();return y<r.top+r.height/2;});
const prev=el=>{let p=el.previousElementSibling;while(p&&p.classList.contains('dragging'))p=p.previousElementSibling;return p;};
if(next){if(prev(next)!==ph)flip(()=>zone.insertBefore(ph,next));}
else{const last=[...zone.children].filter(c=>!c.classList.contains('dragging')).pop();if(last!==ph)flip(()=>zone.append(ph));}
}
function endDrag(e){
if(!drag)return;
const d=drag;drag=null;
if(!d.started){if(e.type==='pointerup'&&editing){const t=state.tasks.find(x=>x.id===+d.row.dataset.id);if(t)openSheet(t);}return;}
cancelAnimationFrame(d.raf);
justDrag=true;setTimeout(()=>justDrag=false,450);
const pr=d.ph.getBoundingClientRect();
d.row.style.transition='transform .22s cubic-bezier(.2,.8,.2,1),box-shadow .22s';
d.row.style.transform=`translate3d(${pr.left}px,${pr.top}px,0)`;d.row.style.boxShadow='0 2px 8px rgba(20,60,110,.07)';
setTimeout(()=>{document.body.classList.remove('drag-on');drop(d);},220);
}
function drop(d){
const zone=d.ph.parentNode,slot=zone.dataset.slot,id=+d.row.dataset.id;
let n=d.ph.nextElementSibling;
while(n&&(!n.classList.contains('item')||n===d.row))n=n.nextElementSibling;
const t=state.tasks.find(x=>x.id===id);
if(t){
state.tasks=state.tasks.filter(x=>x!==t);t.slot=slot;
let idx=n?state.tasks.findIndex(x=>x.id===+n.dataset.id):-1;
if(idx<0){let last=-1;state.tasks.forEach((x,i)=>{if(x.slot===slot)last=i;});idx=last+1;
if(last<0){const order=SLOTS.map(s=>s[0]),me=order.indexOf(slot);idx=state.tasks.findIndex(x=>order.indexOf(x.slot)>me);if(idx<0)idx=state.tasks.length;}}
state.tasks.splice(idx,0,t);save();
}
render();
}

// Ajout : bouton plus, clavier ou micro
function setMode(m){mode=m;dock.dataset.mode=m;if(m!=='listening')$('pillText').textContent='Nouvelle tâche';}
const kf=()=>{if(mode==='typing')$('input').focus();};
function paintSlots(){
seg($('segSlot'),SLOTS.map(s=>[s[0],s[1]]),v=>v===addSlot,v=>{addSlot=v;paintSlots();kf();});
seg($('segRep'),REP,v=>v===addRep,v=>{addRep=v;if(v==='days'&&!addDays.length)addDays=[dow()];paintSlots();kf();});
$('segDays').classList.toggle('show',addRep==='days');
seg($('segDays'),DAYS,v=>addDays.includes(v),v=>{addDays=tog(addDays,v);paintSlots();kf();});
tpick($('segAt'),()=>addAt,v=>{addAt=v;paintSlots();kf();});
}
function toggleChoices(){if(mode!=='choices'){addSlot=slotNow();addRep='every';addDays=[];addAt=null;paintSlots();}setMode(mode==='choices'?'idle':'choices');}
function openTyping(){setMode('typing');paintSlots();const i=$('input');i.value='';i.focus();}
$('pill').onclick=()=>{if(mode==='listening')return stopMic();toggleChoices();};
$('round').onclick=()=>{
if(mode==='typing')return submitTyped();
if(mode==='listening')return stopMic();
toggleChoices();
};
$('kbd').onclick=openTyping;
$('form').onsubmit=e=>{e.preventDefault();submitTyped();};
$('input').addEventListener('blur',()=>{setTimeout(()=>{if(mode==='typing'&&document.activeElement!==$('input')&&!$('input').value.trim())setMode('idle');},250);});
function submitTyped(){
const i=$('input'),v=i.value.trim();
if(v)addTask(v,addSlot);
i.value='';i.blur();setMode('idle');
}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function startMic(){
if(!SR){openTyping();toast('Touche le micro du clavier pour dicter');return;}
let text='';
try{rec=new SR();}catch(e){openTyping();toast('Touche le micro du clavier pour dicter');return;}
rec.lang='fr-FR';rec.interimResults=true;rec.continuous=false;
rec.onresult=e=>{text=Array.from(e.results).map(r=>r[0].transcript).join('');$('pillText').textContent=text||'J’écoute…';};
rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')toast('Micro non autorisé : utilise le clavier');};
rec.onend=()=>{rec=null;setMode('idle');if(text.trim())addTask(text,addSlot);};
setMode('listening');paintSlots();$('pillText').textContent='J’écoute…';
try{rec.start();}catch(e){rec=null;setMode('idle');}
}
function stopMic(){if(rec)rec.stop();else setMode('idle');}
$('mic').onclick=startMic;
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600);}

// Météo minimaliste (Open-Meteo, gratuit)
const CL='M7 18h10.5a4 4 0 0 0 .4-8A5.5 5.5 0 0 0 7.3 9.2 4.4 4.4 0 0 0 7 18z';
const W={
sun:`<svg viewBox='0 0 24 24'><circle cx='12' cy='12' r='4.6' fill='#FFC53D'/><path d='M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5' stroke='#FFC53D' stroke-width='1.8' stroke-linecap='round'/></svg>`,
moon:`<svg viewBox='0 0 24 24'><path d='M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z' fill='#A9B9D6'/></svg>`,
partly:`<svg viewBox='0 0 24 24'><circle cx='8.5' cy='8' r='3.8' fill='#FFC53D'/><path d='${CL}' fill='#C9D3DE' transform='translate(1.5 1.5)'/></svg>`,
cloud:`<svg viewBox='0 0 24 24'><path d='${CL}' fill='#B9C5D3'/></svg>`,
rain:`<svg viewBox='0 0 24 24'><path d='${CL}' fill='#B9C5D3' transform='translate(0 -3)'/><path d='M8.5 17.5l-1 2.8M12.5 17.5l-1 2.8M16.5 17.5l-1 2.8' stroke='#0A8FFF' stroke-width='1.8' stroke-linecap='round'/></svg>`,
snow:`<svg viewBox='0 0 24 24'><path d='${CL}' fill='#B9C5D3' transform='translate(0 -3)'/><circle cx='8' cy='19' r='1.2' fill='#8FC9FF'/><circle cx='12' cy='20.5' r='1.2' fill='#8FC9FF'/><circle cx='16' cy='19' r='1.2' fill='#8FC9FF'/></svg>`,
storm:`<svg viewBox='0 0 24 24'><path d='${CL}' fill='#A7B4C4' transform='translate(0 -3)'/><path d='M12.5 15.5l-2 3.5h3l-2 3.5' stroke='#FFC53D' stroke-width='1.8' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>`,
fog:`<svg viewBox='0 0 24 24'><path d='${CL}' fill='#C9D3DE' transform='translate(0 -3)'/><path d='M5 18h14M7 21h10' stroke='#B9C5D3' stroke-width='1.8' stroke-linecap='round'/></svg>`
};
function wInfo(c,day){
if(c<=1)return[day?W.sun:W.moon,day?'Ensoleillé':'Dégagé'];
if(c===2)return[day?W.partly:W.cloud,'Éclaircies'];
if(c===45||c===48)return[W.fog,'Brouillard'];
if((c>=51&&c<=67)||(c>=80&&c<=82))return[W.rain,'Pluie'];
if((c>=71&&c<=77)||c===85||c===86)return[W.snow,'Neige'];
if(c>=95)return[W.storm,'Orage'];
return[W.cloud,'Nuageux'];
}
function showWeather(d){if(d.rise){sun={rise:d.rise,set:d.set};skyTick();}const [ic,txt]=wInfo(d.code,d.day);const w=$('weather');w.innerHTML=ic+'<b>'+Math.round(d.temp)+'°</b><span>'+txt+'</span>';w.classList.add('show');}
function loadWeather(){
let c=null;try{c=JSON.parse(localStorage.getItem('miniPlanning.weather'));}catch(e){}
if(c)showWeather(c);
if(c&&Date.now()-c.t<30*60000)return;
if(!navigator.geolocation)return;
navigator.geolocation.getCurrentPosition(p=>{
const u='https://api.open-meteo.com/v1/forecast?latitude='+p.coords.latitude.toFixed(3)+'&longitude='+p.coords.longitude.toFixed(3)+'&current=temperature_2m,weather_code,is_day&daily=sunrise,sunset&forecast_days=1&timezone=auto';
fetch(u).then(r=>r.json()).then(j=>{
const hm=x=>+x.slice(11,13)*60+ +x.slice(14,16);const d={t:Date.now(),temp:j.current.temperature_2m,code:j.current.weather_code,day:j.current.is_day===1};if(j.daily&&j.daily.sunrise){d.rise=hm(j.daily.sunrise[0]);d.set=hm(j.daily.sunset[0]);}
try{localStorage.setItem('miniPlanning.weather',JSON.stringify(d));}catch(e){}
showWeather(d);
}).catch(()=>{});
},()=>{},{timeout:10000,maximumAge:1800000});
}

// Ciel dynamique : lumière, ombres, couleurs et étoiles selon le soleil
let skyOn=true;try{skyOn=localStorage.getItem('miniPlanning.sky')!=='off';}catch(e){}
const MR=[495,470,425,440,390,360,365,395,430,465,445,480],MS=[1035,1080,1110,1235,1265,1295,1295,1260,1205,1140,1045,1020];
let sun={rise:MR[new Date().getMonth()],set:MS[new Date().getMonth()]},preview=null;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const rgb=c=>`rgb(${c.join(',')})`;
const lum=c=>(0.299*c[0]+0.587*c[1]+0.114*c[2])/255;
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes();};
const fmt=m=>Math.floor(m/60)+' h '+String(Math.floor(m%60)).padStart(2,'0');
function keys(){const R=sun.rise,S=sun.set,M=(R+S)/2,N=['#0A1330','#14224A','#1E2F5E'];
return[[R-100,N,'200,215,255',0,1],[R-35,['#3B4A8A','#C98FB8','#FBD3B8'],'255,150,150',.6,.5],[R+15,['#FFB27A','#FFD7AE','#F7EEEC'],'255,160,80',.9,0],[R+90,['#FFF4E3','#F5F3F0','#F2F6FB'],'255,225,170',.8,0],[M,['#EAF5FF','#F2F6FB','#F2F6FB'],'255,236,170',.85,0],[S-90,['#FFF4E3','#F5F1EE','#F2F6FB'],'255,215,150',.8,0],[S-10,['#F46B6B','#FFB07A','#FCE2CF'],'255,110,70',.95,0],[S+30,['#24305E','#8A5A94','#F0A08A'],'240,110,120',.6,.5],[S+100,N,'200,215,255',0,1]];}
const TRK=['#1B2550','#8C6FB0','#FFB27A','#FFE9A8','#FFE27A','#FFE9A8','#F46B6B','#5B4C8F','#1B2550'];
function paintSky(m){
const b=document.body,root=document.documentElement;
if(!skyOn){b.classList.remove('sky','hd-light','sc-light');root.style.removeProperty('--bg');root.style.removeProperty('--top');document.querySelector('meta[name=theme-color]').content='#F2F6FB';return;}
b.classList.add('sky');
const K=keys();let a=K[0],z=K[0],t=0;
for(let i=0;i<K.length-1;i++){if(m>=K[i][0]&&m<=K[i+1][0]){a=K[i];z=K[i+1];t=(m-a[0])/(z[0]-a[0]);break;}}
const c=[0,1,2].map(i=>mix(hex(a[1][i]),hex(z[1][i]),t));
$('sky').style.background=`linear-gradient(180deg,${rgb(c[0])} 0%,${rgb(c[1])} 50%,${rgb(c[2])} 100%)`;
root.style.setProperty('--bg',rgb(c[2]));root.style.setProperty('--top',rgb(c[0]));document.querySelector('meta[name=theme-color]').content=rgb(c[0]);
b.classList.toggle('hd-light',lum(c[0])<.62);
b.classList.toggle('sc-light',lum(mix(c[1],c[2],.5))<.62);
$('stars').style.opacity=a[4]+(z[4]-a[4])*t;
const W=innerWidth,H=innerHeight,p=(m-sun.rise)/(sun.set-sun.rise),g=$('glow');
if(p<-.15||p>1.15){Object.assign(g.style,{width:'260px',height:'260px',left:(W-150)+'px',top:'-90px',background:'radial-gradient(circle,rgba(200,215,255,.35),rgba(200,215,255,0) 70%)'});b.style.setProperty('--sh','-3px 6px 14px rgba(0,0,10,.35)');return;}
const pc=Math.max(0,Math.min(1,p)),x=-40+p*(W+80),y=H*(.42-.42*Math.sin(Math.PI*pc)),warm=1-Math.sin(Math.PI*pc);
const gcol=mix(a[2].split(',').map(Number),z[2].split(',').map(Number),t).join(','),ga=a[3]+(z[3]-a[3])*t,Rg=640+60*(1-warm);
Object.assign(g.style,{width:Rg+'px',height:Rg+'px',left:(x-Rg/2)+'px',top:(y-Rg/2)+'px',background:`radial-gradient(circle,rgba(${gcol},${ga}) 0%,rgba(${gcol},${ga*.6}) 30%,rgba(${gcol},0) 72%)`});
const L=8+16*warm,ox=Math.max(-1.3,Math.min(1.3,(W/2-x)/(W/2)))*L,oy=5+L*.5*warm+3*(1-warm),bl=8+L*.5;
b.style.setProperty('--sh',`${ox.toFixed(1)}px ${oy.toFixed(1)}px ${bl.toFixed(0)}px rgba(70,45,20,${(.16+.08*warm).toFixed(2)}),${(ox/5).toFixed(1)}px ${(oy/5).toFixed(1)}px 3px rgba(70,45,20,.07)`);
}
function skyTick(){paintSky(preview??nowMin());}
(function(){const s=$('stars');for(let i=0;i<70;i++){const e=document.createElement('i'),z=Math.random();e.style.left=Math.random()*100+'%';e.style.top=Math.random()*95+'%';e.style.opacity=.35+z*.65;e.style.transform=`scale(${.6+z*1.2})`;e.style.animationDuration=(2+Math.random()*3)+'s';e.style.animationDelay=(-Math.random()*5)+'s';s.append(e);}})();
// Réglages et voyage dans la journée avec la pomme
function placeApple(m){$('apple').style.left=(m/14.4)+'%';$('tTime').textContent=preview==null?'Maintenant · '+fmt(m):fmt(m);}
function paintSet(){$('skySw').classList.toggle('off',!skyOn);$('travel').classList.toggle('off',!skyOn);
const K=keys();$('track').style.background='linear-gradient(90deg,'+[TRK[0]+' 0%',...K.map((k,i)=>TRK[i]+' '+(Math.max(0,Math.min(1440,k[0]))/14.4).toFixed(1)+'%'),TRK[0]+' 100%'].join(',')+')';
placeApple(preview??nowMin());}
const closeSet=()=>{$('set').classList.remove('show');preview=null;skyTick();};
$('gear').onclick=e=>{e.stopPropagation();paintSet();$('set').classList.add('show');};
$('setOk').onclick=closeSet;
$('set').onclick=e=>{if(e.target.id==='set')closeSet();};
$('skySw').onclick=()=>{skyOn=!skyOn;try{localStorage.setItem('miniPlanning.sky',skyOn?'on':'off');}catch(e){}paintSet();skyTick();};
(function(){const tr=$('track');let on=false;
const mv=e=>{const r=tr.getBoundingClientRect();preview=Math.max(0,Math.min(1439,(e.clientX-r.left)/r.width*1440));placeApple(preview);skyTick();};
tr.addEventListener('pointerdown',e=>{on=true;$('set').classList.add('drag');try{tr.setPointerCapture(e.pointerId);}catch(err){}mv(e);});
tr.addEventListener('pointermove',e=>{if(on)mv(e);});
const up=()=>{if(!on)return;on=false;$('set').classList.remove('drag');preview=null;placeApple(nowMin());skyTick();};
tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up);})();
