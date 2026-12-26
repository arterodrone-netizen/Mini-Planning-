// Déplace d'un coup toutes les positions écrites en dur dans le jeu d'origine vers l'île agrandie.
// L'île est coupée en deux par une ligne nord-sud (x = VX) ; tout ce qui est à l'est avance de GV mètres.
const GV=7200,VX=1080,X=a=>a>VX&&a<=8450?a+GV:a;
const f=(s,v)=>{const n=v-parseFloat(s);if(!n)return s;return v.toFixed((s.split('.')[1]||'').length)};
const NUM='-?\\d+(?:\\.\\d+)?';
const NON=/(note|fillRect|mesh|ss|rgba|vec[234]|clamp|Fog|set|ellipse|arc|lerp|fillText|makeBox|bx|cy|rb|re\(\w\.x,\w\.z|seek\(p\.x,p\.z|crossfade|atan2|tone|mkN|row)\([^()\[\]]*$/;
const PREF=/([\[(][A-Za-z_$]\w*,|[\[(][A-Za-z_$]\w*,\w+,|\w+\(\w+\[[^\]]*\],|rF\('\w+',|\[(?:'[^']*'|"[^"]*")(?:,(?:'[^']*'|"[^"]*"))*,)$/;
module.exports=(txt,log,sauf=()=>false)=>txt.split('\n').map((l,n)=>{
 if(sauf(l,n))return l;let out='',i=0,m;const re=new RegExp('(?<![\\w.#\\)\\]\\-+*/])('+NUM+')(,\\s*)('+NUM+')(?![\\w.%*/])','g');
 while(m=re.exec(l)){const a=+m[1],b=+m[3],av=l.slice(Math.max(0,m.index-90),m.index);if(a<=VX||a>8450||b<-2000||b>7500){out+=l.slice(i,m.index+m[1].length);i=m.index+m[1].length;re.lastIndex=i;continue}
  const ok=(/[\[(]$/.test(av)||PREF.test(av))&&!NON.test(av);
  log&&log(ok?'oui':'NON',n,l.slice(Math.max(0,m.index-40),m.index)+'«'+m[0]+'»'+l.slice(m.index+m[0].length,m.index+m[0].length+10));
  if(!ok){out+=l.slice(i,m.index+m[1].length);i=m.index+m[1].length;re.lastIndex=i;continue}
  out+=l.slice(i,m.index)+f(m[1],X(a))+m[2]+m[3];i=m.index+m[0].length}
 l=out+l.slice(i);
 // formes « x:3530 », « x>5030 », « x-4122 »
 return l.replace(/((?<![\w])(?:\w+\.)?[xX](?::|[<>]=?|-))(\d{4}(?:\.\d+)?)(?![\w.])/g,(t,p,v,k)=>{if(+v<=VX||+v>8450)return t;log&&log('seuil',n,l.slice(Math.max(0,k-25),k)+'«'+t+'»'+l.slice(k+t.length,k+t.length+30));return p+f(v,X(+v))})}).join('\n');
Object.assign(module.exports,{X,GV,VX});
