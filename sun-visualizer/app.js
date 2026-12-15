/* Sun Visualizer — three.js (MIT), données d3-celestial (BSD-3) */
var s1=0,j0=1,r1=2;var Oi=1,a1=2,As=3,Dn=0,Ce=1,rn=2,Bi=0,Rs=1,Sr=2,Q0=3,tl=4,br=5;var zi=100,o1=101,l1=102,c1=103,h1=104,u1=200,Er=201,d1=202,f1=203,el=204,Cs=205,p1=206,m1=207,g1=208,_1=209,x1=210,v1=211,y1=212,M1=213,S1=214,Sa=0,ba=1,Ea=2,ps=3,Ta=4,wa=5,Aa=6,Ra=7,io=0,b1=1,E1=2,an=0,nl=1,il=2,sl=3,rl=4,al=5,ol=6,ll=7;var cl=300,ki=301,Ps=302,so=303,ro=304,Ca=1e3,nn=1001,Pa=1002,xe=1003,T1=1004;var Tr=1005;var Re=1006,ao=1007;var $n=1008;var Ye=1009,hl=1010,ul=1011,Is=1012,oo=1013,wn=1014,Ze=1015,$e=1016,lo=1017,co=1018,Hi=1020,dl=35902,fl=35899,pl=1021,ml=1022,Je=1023,qn=1026,Jn=1027,ho=1028,uo=1029,xi=1030,fo=1031;var po=1033,wr=33776,Ar=33777,Rr=33778,Cr=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,yo=37492,Mo=37496,So=37488,bo=37489,Pr=37490,Eo=37491,To=37808,wo=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Ho=36495,Go=36283,Vo=36284,Ir=36285,Wo=36286;var Ks=2300,Ia=2301,ya=2302,W0=2303,X0=2400,q0=2401,Y0=2402;var w1=3200;var Xo=0,A1=1,Kn="",Ve="srgb",Pi="srgb-linear",js="linear",Qt="srgb";var Ma=7680;var R1=519,C1=512,P1=513,I1=514,gl=515,L1=516,D1=517,_l=518,xl=519,vl=35044;var yl="300 es",fn=2e3,ms=2001;function bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Eu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function N1(){let i=Qs("canvas");return i.style.display="block",i}var Ec={},gs=null;function tr(...i){let t="THREE."+i.shift();gs?gs("log",t,...i):console.log(t,...i)}function U1(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=U1(i);let t="THREE."+i.shift();if(gs)gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=U1(i);let t="THREE."+i.shift();if(gs)gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Js(...i){let t=i.join(" ");t in Ec||(Ec[t]=!0,It(...i))}function F1(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var O1={[Sa]:Sa,[Ea]:Aa,[Ta]:Ta,[ps]:wa,[ba]:ba,[Aa]:Ea,[Ra]:Ra,[wa]:ps},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var y0=Math.PI/180,La=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Tu(i,t){return(i%t+t)%t}function M0(i,t,e){return(1-e)*i+e*t}function B1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function z1(i,t){if(t.constructor===Float32Array)return i;let e=qo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function k1(i,t){if(t.constructor===Float32Array)return i;let e=qo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Tl=class Tl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tl.prototype.isVector2=!0;var Ut=Tl,gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==u||c!==p||h!==_){let d=l*u+c*p+h*_+f*M;d<0&&(u=-u,p=-p,_=-_,M=-M,d=-d);let m=1-o;if(d<.9995){let x=Math.acos(d),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+_*o,f=f*m+M*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+_*o,f=f*m+M*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*p-c*u,t[e+1]=l*_+h*u+c*f-o*p,t[e+2]=c*_+h*p+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wl=class wl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return S0.copy(this).projectOnVector(t),this.sub(S0)}reflect(t){return this.sub(S0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wl.prototype.isVector3=!0;var N=wl,S0=new N,Tc=new gn,Al=class Al{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],_=n[8],M=s[0],d=s[3],m=s[6],x=s[1],E=s[4],S=s[7],w=s[2],T=s[5],g=s[8];return r[0]=a*M+o*x+l*w,r[3]=a*d+o*E+l*T,r[6]=a*m+o*S+l*g,r[1]=c*M+h*x+f*w,r[4]=c*d+h*E+f*T,r[7]=c*m+h*S+f*g,r[2]=u*M+p*x+_*w,r[5]=u*d+p*E+_*T,r[8]=u*m+p*S+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=e*f+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(b0.makeScale(t,e)),this}rotate(t){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(b0.makeRotation(-t)),this}translate(t,e){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(b0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Al.prototype.isMatrix3=!0;var Ft=Al,b0=new Ft,wc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wu(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:js,toXYZ:wc,fromXYZ:Ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:wc,fromXYZ:Ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var qt=wu();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=Qs("canvas")),$i.width=t.width,$i.height=t.height;let s=$i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Au=0,_s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(E0(s[a].image)):r.push(E0(s[a]))}else r=E0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function E0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Ru=0,T0=new N,Xe=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nn,s=nn,r=Re,a=$n,o=Je,l=Ye,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Gi(),this.name="",this.source=new _s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(T0).x}get height(){return this.source.getSize(T0).y}get depth(){return this.source.getSize(T0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ca:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ca:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=cl;Xe.DEFAULT_ANISOTROPY=1;var Rl=class Rl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],M=l[2],d=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(p+1)/2,w=(m+1)/2,T=(h+u)/4,g=(f+M)/4,b=(_+d)/4;return E>S&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=g/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((d-_)*(d-_)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(d-_)/x,this.y=(f-M)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rl.prototype.isVector4=!0;var he=Rl,Na=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},er=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var no=class no{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,_,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,_,M,d)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,_,M,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=_,m[11]=M,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new no().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,_=c*h,M=c*f;e[0]=u+M*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,_=c*h,M=c*f;e[0]=u-M*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-u*f,e[8]=_*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*l,p=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Pu)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),oi.crossVectors(n,tn),oi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),oi.crossVectors(n,tn)),oi.normalize(),qr.crossVectors(tn,oi),s[0]=oi.x,s[4]=qr.x,s[8]=tn.x,s[1]=oi.y,s[5]=qr.y,s[9]=tn.y,s[2]=oi.z,s[6]=qr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],_=n[2],M=n[6],d=n[10],m=n[14],x=n[3],E=n[7],S=n[11],w=n[15],T=s[0],g=s[4],b=s[8],L=s[12],A=s[1],C=s[5],U=s[9],k=s[13],P=s[2],G=s[6],X=s[10],H=s[14],tt=s[3],W=s[7],K=s[11],Q=s[15];return r[0]=a*T+o*A+l*P+c*tt,r[4]=a*g+o*C+l*G+c*W,r[8]=a*b+o*U+l*X+c*K,r[12]=a*L+o*k+l*H+c*Q,r[1]=h*T+f*A+u*P+p*tt,r[5]=h*g+f*C+u*G+p*W,r[9]=h*b+f*U+u*X+p*K,r[13]=h*L+f*k+u*H+p*Q,r[2]=_*T+M*A+d*P+m*tt,r[6]=_*g+M*C+d*G+m*W,r[10]=_*b+M*U+d*X+m*K,r[14]=_*L+M*k+d*H+m*Q,r[3]=x*T+E*A+S*P+w*tt,r[7]=x*g+E*C+S*G+w*W,r[11]=x*b+E*U+S*X+w*K,r[15]=x*L+E*k+S*H+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],M=t[7],d=t[11],m=t[15],x=l*p-c*u,E=o*p-c*f,S=o*u-l*f,w=a*p-c*h,T=a*u-l*h,g=a*f-o*h;return e*(M*x-d*E+m*S)-n*(_*x-d*w+m*T)+s*(_*E-M*w+m*g)-r*(_*S-M*T+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],M=t[13],d=t[14],m=t[15],x=e*o-n*a,E=e*l-s*a,S=e*c-r*a,w=n*l-s*o,T=n*c-r*o,g=s*c-r*l,b=h*M-f*_,L=h*d-u*_,A=h*m-p*_,C=f*d-u*M,U=f*m-p*M,k=u*m-p*d,P=x*k-E*U+S*C+w*A-T*L+g*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return t[0]=(o*k-l*U+c*C)*G,t[1]=(s*U-n*k-r*C)*G,t[2]=(M*g-d*T+m*w)*G,t[3]=(u*T-f*g-p*w)*G,t[4]=(l*A-a*k-c*L)*G,t[5]=(e*k-s*A+r*L)*G,t[6]=(d*S-_*g-m*E)*G,t[7]=(h*g-u*S+p*E)*G,t[8]=(a*U-o*A+c*b)*G,t[9]=(n*A-e*U-r*b)*G,t[10]=(_*T-M*S+m*x)*G,t[11]=(f*S-h*T-p*x)*G,t[12]=(o*L-a*C-l*b)*G,t[13]=(e*C-n*L+s*b)*G,t[14]=(M*E-_*w-d*x)*G,t[15]=(h*w-f*E+u*x)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,_=r*f,M=a*h,d=a*f,m=o*f,x=l*c,E=l*h,S=l*f,w=n.x,T=n.y,g=n.z;return s[0]=(1-(M+m))*w,s[1]=(p+S)*w,s[2]=(_-E)*w,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(u+m))*T,s[6]=(d+x)*T,s[7]=0,s[8]=(_+E)*g,s[9]=(d-x)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),l=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let c=1/a,h=1/o,f=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===fn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ms)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===fn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===ms)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};no.prototype.isMatrix4=!0;var Kt=no,Ji=new N,vn=new Kt,Cu=new N(0,0,0),Pu=new N(1,1,1),oi=new N,qr=new N,tn=new N,Rc=new Kt,Cc=new gn,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Iu=0,Pc=new N,Ki=new gn,zn=new Kt,Yr=new N,ks=new N,Lu=new N,Du=new gn,Ic=new N(1,0,0),Lc=new N(0,1,0),Dc=new N(0,0,1),Nc={type:"added"},Nu={type:"removed"},ji={type:"childadded",child:null},w0={type:"childremoved",child:null},Me=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new bn,n=new gn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ft}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Dc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ks,Yr,this.up):zn.lookAt(Yr,ks,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(zn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),ji.child=t,this.dispatchEvent(ji),ji.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nu),w0.child=t,this.dispatchEvent(w0),w0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new N(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,n),m=this._getHandJoint(c,M);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},H1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function A0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Tu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=A0(a,r,t+1/3),this.g=A0(a,r,t),this.b=A0(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=H1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return qt.workingToColorSpace(Oe.copy(this),t),Math.round(Zt(Oe.r*255,0,255))*65536+Math.round(Zt(Oe.g*255,0,255))*256+Math.round(Zt(Oe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ve){qt.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Zr);let n=M0(li.h,Zr.h,e),s=M0(li.s,Zr.s,e),r=M0(li.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new At;At.NAMES=H1;var ir=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ii=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new N,kn=new N,R0=new N,Hn=new N,Qi=new N,ts=new N,Uc=new N,C0=new N,P0=new N,I0=new N,L0=new he,D0=new he,N0=new he,Wn=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),kn.subVectors(n,e),R0.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(kn),l=yn.dot(R0),c=kn.dot(kn),h=kn.dot(R0),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return L0.setScalar(0),D0.setScalar(0),N0.setScalar(0),L0.fromBufferAttribute(t,e),D0.fromBufferAttribute(t,n),N0.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(L0,r.x),a.addScaledVector(D0,r.y),a.addScaledVector(N0,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),kn.subVectors(t,e),yn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),yn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ts.subVectors(r,n),C0.subVectors(t,n);let l=Qi.dot(C0),c=ts.dot(C0);if(l<=0&&c<=0)return e.copy(n);P0.subVectors(t,s);let h=Qi.dot(P0),f=ts.dot(P0);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Qi,a);I0.subVectors(t,r);let p=Qi.dot(I0),_=ts.dot(I0);if(_>=0&&p<=_)return e.copy(r);let M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(ts,o);let d=h*_-p*f;if(d<=0&&f-h>=0&&p-_>=0)return Uc.subVectors(r,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(Uc,o);let m=1/(d+M+u);return a=M*m,o=u*m,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Jr.subVectors(this.max,Hs),es.subVectors(t.a,Hs),ns.subVectors(t.b,Hs),is.subVectors(t.c,Hs),ci.subVectors(ns,es),hi.subVectors(is,ns),wi.subVectors(es,is);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-wi.z,wi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return!U0(e,es,ns,is,Jr)||(e=[1,0,0,0,1,0,0,0,1],!U0(e,es,ns,is,Jr))?!1:(Kr.crossVectors(ci,hi),e=[Kr.x,Kr.y,Kr.z],U0(e,es,ns,is,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new N,new N,new N,new N,new N,new N,new N,new N],Mn=new N,$r=new In,es=new N,ns=new N,is=new N,ci=new N,hi=new N,wi=new N,Hs=new N,Jr=new N,Kr=new N,Ai=new N;function U0(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _e=new N,jr=new Ut,Fu=0,mn=class extends Pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?qo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):z1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):k1(t,this.array)}};var sr=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ou=new In,Gs=new N,F0=new N,Ln=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(F0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(F0)),this.expandByPoint(Gs.copy(t.center).sub(F0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bu=0,dn=new Kt,O0=new Me,ss=new N,en=new In,Vs=new In,Ae=new N,oe=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return O0.lookAt(t),O0.updateMatrix(),this.applyMatrix4(O0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(en.min,Vs.min),en.expandByPoint(Ae),Ae.addVectors(en.max,Vs.max),en.expandByPoint(Ae)):(en.expandByPoint(Vs.min),en.expandByPoint(Vs.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(t,c),Ae.add(ss)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;let h=new N,f=new N,u=new N,p=new Ut,_=new Ut,M=new Ut,d=new N,m=new N;function x(L,A,C){c[L]=c[A]=c[C]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,L),_.fromBufferAttribute(r,A),M.fromBufferAttribute(r,C),f.sub(h),u.sub(h),_.sub(p),M.sub(p);let U=1/(_.x*M.y-M.x*_.y);isFinite(U)&&(d.copy(f).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(U),m.copy(u).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(U),o[L].add(d),o[A].add(d),o[C].add(d),l[L].add(m),l[A].add(m),l[C].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,A=E.length;L<A;++L){let C=E[L],U=C.start,k=C.count;for(let P=U,G=U+k;P<G;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new N,w=new N,T=new N,g=new N;function b(L){T.fromBufferAttribute(s,L),g.copy(T);let A=o[L];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),w.crossVectors(g,A);let U=w.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,A=n.count;L<A;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),M=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let M=0,d=l.length;M<d;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let m=0;m<h;m++)u[_++]=c[p++]}return new mn(u,h,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ge=new N,ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):z1(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):k1(t,this.data.array)}},B0=new N,zu=new N,ku=new Ft,Sn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=B0.subVectors(n,e).cross(zu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(B0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ku.getNormalMatrix(t),s=this.coplanarPoint(B0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hu=0,En=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Rs,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=Cs,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vs=class extends En{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rs,Ws=new N,as=new N,os=new N,ls=new Ut,Xs=new Ut,G1=new Kt,Qr=new N,qs=new N,ta=new N,Oc=new Ut,z0=new Ut,Bc=new Ut,or=class extends Me{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new ar(n,3,0,!1)),rs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),G1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ea(Qr.set(-.5,-.5,0),os,a,as,s,r),ea(qs.set(.5,-.5,0),os,a,as,s,r),ea(ta.set(.5,.5,0),os,a,as,s,r),Oc.set(0,0),z0.set(1,0),Bc.set(1,1);let o=t.ray.intersectTriangle(Qr,qs,ta,!1,Ws);if(o===null&&(ea(qs.set(-.5,.5,0),os,a,as,s,r),z0.set(0,1),o=t.ray.intersectTriangle(Qr,ta,qs,!1,Ws),o===null))return;let l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:Wn.getInterpolation(Ws,Qr,qs,ta,Oc,z0,Bc,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ea(i,t,e,n,s,r){ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xs.x=r*ls.x-s*ls.y,Xs.y=s*ls.x+r*ls.y):Xs.copy(ls),i.copy(t),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(G1)}var Vn=new N,k0=new N,na=new N,ia=new N,ys=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){k0.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(k0);let r=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),h=Math.abs(1-a*a),f,u,p,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let M=1/h;f*=M,u*=M,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(k0).addScaledVector(na,u),p}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,M=e.y-a.y,d=e.z-a.z,m=n.x-a.x,x=n.y-a.y,E=n.z-a.z,S=Math.abs(l),w=Math.abs(c),T=Math.abs(h),g,b,L,A,C,U,k,P,G,X,H,tt;if(S>=w&&S>=T?(L=l,U=f,G=_,tt=m,l>=0?(g=c,b=h,A=u,C=p,k=M,P=d,X=x,H=E):(g=h,b=c,A=p,C=u,k=d,P=M,X=E,H=x)):w>=T?(L=c,U=u,G=M,tt=x,c>=0?(g=h,b=l,A=p,C=f,k=d,P=_,X=E,H=m):(g=l,b=h,A=f,C=p,k=_,P=d,X=m,H=E)):(L=h,U=p,G=d,tt=E,h>=0?(g=l,b=c,A=f,C=u,k=_,P=M,X=m,H=x):(g=c,b=l,A=u,C=f,k=M,P=_,X=x,H=m)),L===0)return null;let W=g/L,K=b/L,Q=1/L,Mt=A-W*U,Nt=C-K*U,Y=k-W*G,pt=P-K*G,vt=X-W*tt,Tt=H-K*tt,mt=vt*pt-Tt*Y,zt=Mt*Tt-Nt*vt,me=Y*Nt-pt*Mt;if(s){if(mt<0||zt<0||me<0)return null}else if((mt<0||zt<0||me<0)&&(mt>0||zt>0||me>0))return null;let Lt=mt+zt+me;if(Lt===0)return null;let te=Q*(mt*U+zt*G+me*tt);return(Lt>0?te<0:te>0)?null:this.at(te/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ms=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zc=new Kt,Ri=new ys,sa=new Ln,kc=new N,ra=new N,aa=new N,oa=new N,H0=new N,la=new N,Hc=new N,ca=new N,ue=class extends Me{constructor(t=new oe,e=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(H0.fromBufferAttribute(f,t),a?la.addScaledVector(H0,h):la.addScaledVector(H0.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(sa.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(sa,kc)===null||Ri.origin.distanceToSquared(kc)>(t.far-t.near)**2))&&(zc.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(zc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let d=u[_],m=a[d.materialIndex],x=Math.max(d.start,p.start),E=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let S=x,w=E;S<w;S+=3){let T=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);s=ha(this,m,t,n,c,h,f,T,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let d=_,m=M;d<m;d+=3){let x=o.getX(d),E=o.getX(d+1),S=o.getX(d+2);s=ha(this,a,t,n,c,h,f,x,E,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let d=u[_],m=a[d.materialIndex],x=Math.max(d.start,p.start),E=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let S=x,w=E;S<w;S+=3){let T=S,g=S+1,b=S+2;s=ha(this,m,t,n,c,h,f,T,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let d=_,m=M;d<m;d+=3){let x=d,E=d+1,S=d+2;s=ha(this,a,t,n,c,h,f,x,E,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Gu(i,t,e,n,s,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Dn,o),l===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ra),i.getVertexPosition(l,aa),i.getVertexPosition(c,oa);let h=Gu(i,t,e,n,ra,aa,oa,Hc);if(h){let f=new N;Wn.getBarycoord(Hc,ra,aa,oa,f),s&&(h.uv=Wn.getInterpolatedAttribute(s,o,l,c,f,new Ut)),r&&(h.uv1=Wn.getInterpolatedAttribute(r,o,l,c,f,new Ut)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Wn.getNormal(ra,aa,oa,u.normal),h.face=u,h.barycoord=f}return h}var Li=class extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=xe,h=xe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new Kt,Gc=new Kt,ua=[],Vc=new In,Vu=new Kt,Ys=new ue,Zs=new Ln,cr=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Vc.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(Vc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Zs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Gc.multiplyMatrices(n,cs),Ys.matrixWorld=Gc,Ys.raycast(t,ua);for(let a=0,o=ua.length;a<o;a++){let l=ua[a];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,ho,Ze));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ci=new Ln,Wu=new Ut(.5,.5),da=new N,di=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],M=r[9],d=r[10],m=r[11],x=r[12],E=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,m-_,w-x).normalize(),s[1].setComponents(c+a,p+h,m+_,w+x).normalize(),s[2].setComponents(c+o,p+f,m+M,w+E).normalize(),s[3].setComponents(c-o,p-f,m-M,w-E).normalize(),n)s[4].setComponents(l,u,d,S).normalize(),s[5].setComponents(c-l,p-u,m-d,w-S).normalize();else if(s[4].setComponents(c-l,p-u,m-d,w-S).normalize(),e===fn)s[5].setComponents(c+l,p+u,m+d,w+S).normalize();else if(e===ms)s[5].setComponents(l,u,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=Wu.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wc=new Kt,Oa=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(Wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yn=class extends En{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new N,za=new N,Xc=new Kt,$s=new ys,fa=new Ln,G0=new N,qc=new N,Di=class extends Me{constructor(t=new oe,e=new Yn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ba.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new $t(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;Xc.copy(s).invert(),$s.copy(t.ray).applyMatrix4(Xc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=p,d=_-1;M<d;M+=c){let m=h.getX(M),x=h.getX(M+1),E=pa(this,t,$s,l,m,x,M);E&&e.push(E)}if(this.isLineLoop){let M=h.getX(_-1),d=h.getX(p),m=pa(this,t,$s,l,M,d,_-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=p,d=_-1;M<d;M+=c){let m=pa(this,t,$s,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=pa(this,t,$s,l,_-1,p,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pa(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ba.fromBufferAttribute(o,s),za.fromBufferAttribute(o,r),e.distanceSqToSegment(Ba,za,G0,qc)>n)return;G0.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(G0);if(!(c<t.near||c>t.far))return{distance:c,point:qc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Yc=new N,Zc=new N,Ni=class extends Di{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yc.fromBufferAttribute(e,s),Zc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yc.distanceTo(Zc);t.setAttribute("lineDistance",new $t(n,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ss=class extends En{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$c=new Kt,Z0=new ys,ma=new Ln,ga=new N,bs=class extends Me{constructor(t=new oe,e=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;$c.copy(s).invert(),Z0.copy(t.ray).applyMatrix4($c);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=u,M=p;_<M;_++){let d=c.getX(_);ga.fromBufferAttribute(f,d),Jc(ga,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=u,M=p;_<M;_++)ga.fromBufferAttribute(f,_),Jc(ga,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jc(i,t,e,n,s,r,a){let o=Z0.distanceSqToPoint(i);if(o<e){let l=new N;Z0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var hr=class extends Xe{constructor(t=[],e=ki,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ur=class extends Xe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Xe{constructor(t,e,n=wn,s,r,a,o=xe,l=xe,c,h=qn,f=1){if(h!==qn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends Zn{constructor(t,e=wn,n=ki,s,r,a=xe,o=xe,l,c=qn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Es=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function _(M,d,m,x,E,S,w,T,g,b,L){let A=S/g,C=w/b,U=S/2,k=w/2,P=T/2,G=g+1,X=b+1,H=0,tt=0,W=new N;for(let K=0;K<X;K++){let Q=K*C-k;for(let Mt=0;Mt<G;Mt++){let Nt=Mt*A-U;W[M]=Nt*x,W[d]=Q*E,W[m]=P,c.push(W.x,W.y,W.z),W[M]=0,W[d]=0,W[m]=T>0?1:-1,h.push(W.x,W.y,W.z),f.push(Mt/g),f.push(1-K/b),H+=1}}for(let K=0;K<b;K++)for(let Q=0;Q<g;Q++){let Mt=u+Q+G*K,Nt=u+Q+G*(K+1),Y=u+(Q+1)+G*(K+1),pt=u+(Q+1)+G*K;l.push(Mt,Nt,pt),l.push(Nt,Y,pt),tt+=6}o.addGroup(p,tt,L),p+=tt,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fi=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],_=0,M=[],d=n/2,m=0;x(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(p,2));function x(){let S=new N,w=new N,T=0,g=(e-t)/n;for(let b=0;b<=r;b++){let L=[],A=b/r,C=A*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,P=k*l+o,G=Math.sin(P),X=Math.cos(P);w.x=C*G,w.y=-A*n+d,w.z=C*X,f.push(w.x,w.y,w.z),S.set(G,g,X).normalize(),u.push(S.x,S.y,S.z),p.push(k,1-A),L.push(_++)}M.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let A=M[L][b],C=M[L+1][b],U=M[L+1][b+1],k=M[L][b+1];(t>0||L!==0)&&(h.push(A,C,k),T+=3),(e>0||L!==r-1)&&(h.push(C,U,k),T+=3)}c.addGroup(m,T,0),m+=T}function E(S){let w=_,T=new Ut,g=new N,b=0,L=S===!0?t:e,A=S===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,d*A,0),u.push(0,A,0),p.push(.5,.5),_++;let C=_;for(let U=0;U<=s;U++){let P=U/s*l+o,G=Math.cos(P),X=Math.sin(P);g.x=L*X,g.y=d*A,g.z=L*G,f.push(g.x,g.y,g.z),u.push(0,A,0),T.x=G*.5+.5,T.y=X*.5*A+.5,p.push(T.x,T.y),_++}for(let U=0;U<s;U++){let k=w+U,P=C+U;S===!0?h.push(P,P+1,k):h.push(P+1,P,k),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class i extends fi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new N,S=new N,w=new N;for(let T=0;T<e.length;T+=3)p(e[T+0],E),p(e[T+1],S),p(e[T+2],w),l(E,S,w,x)}function l(x,E,S,w){let T=w+1,g=[];for(let b=0;b<=T;b++){g[b]=[];let L=x.clone().lerp(S,b/T),A=E.clone().lerp(S,b/T),C=T-b;for(let U=0;U<=C;U++)U===0&&b===T?g[b][U]=L:g[b][U]=L.clone().lerp(A,U/C)}for(let b=0;b<T;b++)for(let L=0;L<2*(T-b)-1;L++){let A=Math.floor(L/2);L%2===0?(u(g[b][A+1]),u(g[b+1][A]),u(g[b][A])):(u(g[b][A+1]),u(g[b+1][A+1]),u(g[b+1][A]))}}function c(x){let E=new N;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(x),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let x=new N;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let S=d(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;a.push(S,1-w)}_(),f()}function f(){for(let x=0;x<a.length;x+=6){let E=a[x+0],S=a[x+2],w=a[x+4],T=Math.max(E,S,w),g=Math.min(E,S,w);T>.9&&g<.1&&(E<.2&&(a[x+0]+=1),S<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,E){let S=x*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function _(){let x=new N,E=new N,S=new N,w=new N,T=new Ut,g=new Ut,b=new Ut;for(let L=0,A=0;L<r.length;L+=9,A+=6){x.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),T.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),w.copy(x).add(E).add(S).divideScalar(3);let C=d(w);M(T,A+0,x,C),M(g,A+2,E,C),M(b,A+4,S,C)}}function M(x,E,S,w){w<0&&x.x===1&&(a[E]=x.x-1),S.x===0&&S.z===0&&(a[E]=w/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var mr=class i extends ka{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pi=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],_=[],M=[],d=[];for(let m=0;m<h;m++){let x=m*u-a;for(let E=0;E<c;E++){let S=E*f-r;_.push(S,-x,0),M.push(0,0,1),d.push(E/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let E=x+c*m,S=x+c*(m+1),w=x+1+c*(m+1),T=x+1+c*m;p.push(E,S,T),p.push(S,w,T)}this.setIndex(p),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,p=[],_=[],M=[],d=[];for(let m=0;m<=n;m++){let x=[],E=m/n,S=a+E*o,w=t*Math.cos(S),T=Math.sqrt(t*t-w*w),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let L=b/e,A=s+L*r;f.x=-T*Math.cos(A),f.y=w,f.z=T*Math.sin(A),_.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),d.push(L+g,1-E),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let E=h[m][x+1],S=h[m][x],w=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&p.push(E,S,T),(m!==n-1||l<Math.PI)&&p.push(S,w,T)}this.setIndex(p),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kc(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ml(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var V1={clone:Vi,merge:ke},qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tn=class extends En{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var gr=class extends Yn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:X0,endingEnd:X0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case q0:r=t,o=2*e-n;break;case Y0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case q0:a=t,l=2*n-e;break;case Y0:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,d=M*_,m=-u*d+2*u*M-u*_,x=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*_+1,E=(-1-p)*d+(1.5+p)*M+.5*_,S=p*d-p*M;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+x*a[c+w]+E*a[l+w]+S*a[f+w];return r}},Xa=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},qa=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends mi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),M=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*M+a[l+d]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let M=a[c+_],d=a[l+_],m=p*u+_*2,x=f[m],E=f[m+1],S=t*u+_*2,w=h[S],T=h[S+1],g=$u(n,e,x,w,s);r[_]=W1(g,M,E,T,d)}return r}};function W1(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $u(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=W1(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Zu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break;case W0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return W0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(jc(this.settings.inTangents,t),jc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(Qc(this.settings.inTangents,t),Qc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Eu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[u+_]||M!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ia;var gi=class extends sn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ks;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="color";var $a=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="number";var Ja=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends sn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ks;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},X1=new ja,Qa=class{constructor(t){this.manager=t!==void 0?t:X1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xr=class extends Ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},V0=new Kt,t1=new N,e1=new N,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;t1.setFromMatrixPosition(t.matrixWorld),e.position.copy(t1),e1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(e1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){V0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(V0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ms||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(V0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xa=new N,va=new gn,Cn=new N,vr=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,va,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xa,va,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ui=new N,n1=new Ut,i1=new Ut,We=class extends vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(y0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(y0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,n1,i1),e.subVectors(i1,n1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(y0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fi=class extends vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$0=class extends to{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new $0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Mr=class extends Ts{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var us=-90,ds=1,ws=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(us,ds,t,e);s.layers=this.layers,this.add(s);let r=new We(us,ds,t,e);r.layers=this.layers,this.add(r);let a=new We(us,ds,t,e);a.layers=this.layers,this.add(a);let o=new We(us,ds,t,e);o.layers=this.layers,this.add(o);let l=new We(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new We(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},eo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sl="\\[\\]\\.:\\/",Ju=new RegExp("["+Sl+"]","g"),bl="[^"+Sl+"]",Ku="[^"+Sl.replace("\\.","")+"]",ju=/((?:WC+[\/:])*)/.source.replace("WC",bl),Qu=/(WCOD+)?/.source.replace("WCOD",Ku),td=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl),ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl),nd=new RegExp("^"+ju+Qu+td+ed+"$"),id=["material","materials","bones","map"],J0=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ju,"")}static parseTrackName(t){let e=nd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);id.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=J0;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cp=new Float32Array(1);var Cl=class Cl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cl.prototype.isMatrix2=!0;var K0=Cl;function El(i,t,e,n){let s=sd(n);switch(e){case pl:return i*t;case ho:return i*t/s.components*s.byteLength;case uo:return i*t/s.components*s.byteLength;case xi:return i*t*2/s.components*s.byteLength;case fo:return i*t*2/s.components*s.byteLength;case ml:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case po:return i*t*4/s.components*s.byteLength;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(t,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(t,8)/2;case vo:case yo:case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Pr:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case ko:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ir:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sd(i){switch(i){case Ye:case hl:return{byteLength:1,components:1};case Is:case ul:case $e:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case wn:case oo:case Ze:return{byteLength:4,components:1};case dl:case fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ad(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,f[u]=M)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let M=f[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Md=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Id=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,jd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,s2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,r2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,a2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,c2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,g2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,b2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,T2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,F2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,V2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,X2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,q2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,J2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ef=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,of=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ef=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Af=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,If=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ff=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Of=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:_d,beginnormal_vertex:xd,bsdfs:vd,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Td,color_fragment:wd,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:Cd,common:Pd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Ld,displacementmap_vertex:Dd,emissivemap_fragment:Nd,emissivemap_pars_fragment:Ud,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:Bd,envmap_common_pars_fragment:zd,envmap_pars_fragment:kd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:jd,envmap_vertex:Gd,fog_vertex:Vd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Zd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:Qd,lights_toon_pars_fragment:t2,lights_phong_fragment:e2,lights_phong_pars_fragment:n2,lights_physical_fragment:i2,lights_physical_pars_fragment:s2,lights_fragment_begin:r2,lights_fragment_maps:a2,lights_fragment_end:o2,lightprobes_pars_fragment:l2,logdepthbuf_fragment:c2,logdepthbuf_pars_fragment:h2,logdepthbuf_pars_vertex:u2,logdepthbuf_vertex:d2,map_fragment:f2,map_pars_fragment:p2,map_particle_fragment:m2,map_particle_pars_fragment:g2,metalnessmap_fragment:_2,metalnessmap_pars_fragment:x2,morphinstance_vertex:v2,morphcolor_vertex:y2,morphnormal_vertex:M2,morphtarget_pars_vertex:S2,morphtarget_vertex:b2,normal_fragment_begin:E2,normal_fragment_maps:T2,normal_pars_fragment:w2,normal_pars_vertex:A2,normal_vertex:R2,normalmap_pars_fragment:C2,clearcoat_normal_fragment_begin:P2,clearcoat_normal_fragment_maps:I2,clearcoat_pars_fragment:L2,iridescence_pars_fragment:D2,opaque_fragment:N2,packing:U2,premultiplied_alpha_fragment:F2,project_vertex:O2,dithering_fragment:B2,dithering_pars_fragment:z2,roughnessmap_fragment:k2,roughnessmap_pars_fragment:H2,shadowmap_pars_fragment:G2,shadowmap_pars_vertex:V2,shadowmap_vertex:W2,shadowmask_pars_fragment:X2,skinbase_vertex:q2,skinning_pars_vertex:Y2,skinning_vertex:Z2,skinnormal_vertex:$2,specularmap_fragment:J2,specularmap_pars_fragment:K2,tonemapping_fragment:j2,tonemapping_pars_fragment:Q2,transmission_fragment:tf,transmission_pars_fragment:ef,uv_pars_fragment:nf,uv_pars_vertex:sf,uv_vertex:rf,worldpos_vertex:af,background_vert:of,background_frag:lf,backgroundCube_vert:cf,backgroundCube_frag:hf,cube_vert:uf,cube_frag:df,depth_vert:ff,depth_frag:pf,distance_vert:mf,distance_frag:gf,equirect_vert:_f,equirect_frag:xf,linedashed_vert:vf,linedashed_frag:yf,meshbasic_vert:Mf,meshbasic_frag:Sf,meshlambert_vert:bf,meshlambert_frag:Ef,meshmatcap_vert:Tf,meshmatcap_frag:wf,meshnormal_vert:Af,meshnormal_frag:Rf,meshphong_vert:Cf,meshphong_frag:Pf,meshphysical_vert:If,meshphysical_frag:Lf,meshtoon_vert:Df,meshtoon_frag:Nf,points_vert:Uf,points_frag:Ff,shadow_vert:Of,shadow_frag:Bf,sprite_vert:zf,sprite_frag:kf},_t={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Un={basic:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ke([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ke([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new At(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ke([_t.points,_t.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ke([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ke([_t.common,_t.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ke([_t.sprite,_t.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ke([_t.common,_t.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ke([_t.lights,_t.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Un.physical={uniforms:ke([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Yo={r:0,b:0,g:0},Hf=new Kt,ph=new Ft;ph.set(-1,0,0,0,1,0,0,0,1);function Gf(i,t,e,n,s,r){let a=new At(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function p(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let S=x.backgroundBlurriness>0;E=t.get(E,S)}return E}function _(x){let E=!1,S=p(x);S===null?d(a,o):S&&S.isColor&&(d(S,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,E){let S=p(E);S&&S.isCubeTexture?(c===void 0&&(c=new ue(new Es(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Vi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ph),c.material.toneMapped=qt.getTransfer(S.colorSpace)!==Qt,(h!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ue(new pi(2,2),new ze({name:"BackgroundMaterial",uniforms:Vi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=qt.getTransfer(S.colorSpace)!==Qt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,E){x.getRGB(Yo,Ml(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,d(a,o)},render:_,addToRenderList:M,dispose:m}}function Vf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,U,k,P,G){let X=!1,H=f(C,P,k,U);r!==H&&(r=H,c(r.object)),X=p(C,P,k,G),X&&_(C,P,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(C,U,k,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,U,k,P){let G=P.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let H=C.isInstancedMesh===!0?C.id:0,tt=X[H];tt===void 0&&(tt={},X[H]=tt);let W=tt[k.id];W===void 0&&(W={},tt[k.id]=W);let K=W[G];return K===void 0&&(K=u(l()),W[G]=K),K}function u(C){let U=[],k=[],P=[];for(let G=0;G<e;G++)U[G]=0,k[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,U,k,P){let G=r.attributes,X=U.attributes,H=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let Q=G[W],Mt=X[W];if(Mt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Q===void 0||Q.attribute!==Mt||Mt&&Q.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function _(C,U,k,P){let G={},X=U.attributes,H=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let Q=X[W];Q===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let Mt={};Mt.attribute=Q,Q&&Q.data&&(Mt.data=Q.data),G[W]=Mt,H++}r.attributes=G,r.attributesNum=H,r.index=P}function M(){let C=r.newAttributes;for(let U=0,k=C.length;U<k;U++)C[U]=0}function d(C){m(C,0)}function m(C,U){let k=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;k[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),G[C]!==U&&(i.vertexAttribDivisor(C,U),G[C]=U)}function x(){let C=r.newAttributes,U=r.enabledAttributes;for(let k=0,P=U.length;k<P;k++)U[k]!==C[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function E(C,U,k,P,G,X,H){H===!0?i.vertexAttribIPointer(C,U,k,G,X):i.vertexAttribPointer(C,U,k,P,G,X)}function S(C,U,k,P){M();let G=P.attributes,X=k.getAttributes(),H=U.defaultAttributeValues;for(let tt in X){let W=X[tt];if(W.location>=0){let K=G[tt];if(K===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let Q=K.normalized,Mt=K.itemSize,Nt=t.get(K);if(Nt===void 0)continue;let Y=Nt.buffer,pt=Nt.type,vt=Nt.bytesPerElement,Tt=pt===i.INT||pt===i.UNSIGNED_INT||K.gpuType===oo;if(K.isInterleavedBufferAttribute){let mt=K.data,zt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,me=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)m(W.location+Lt,mt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)d(W.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Lt=0;Lt<W.locationSize;Lt++)E(W.location+Lt,Mt/W.locationSize,pt,Q,zt*vt,(me+Mt/W.locationSize*Lt)*vt,Tt)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt,K.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<W.locationSize;mt++)d(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let mt=0;mt<W.locationSize;mt++)E(W.location+mt,Mt/W.locationSize,pt,Q,Mt*vt,Mt/W.locationSize*mt*vt,Tt)}}else if(H!==void 0){let Q=H[tt];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(W.location,Q);break;case 3:i.vertexAttrib3fv(W.location,Q);break;case 4:i.vertexAttrib4fv(W.location,Q);break;default:i.vertexAttrib1fv(W.location,Q)}}}}x()}function w(){L();for(let C in n){let U=n[C];for(let k in U){let P=U[k];for(let G in P){let X=P[G];for(let H in X)h(X[H].object),delete X[H];delete P[G]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let U=n[C.id];for(let k in U){let P=U[k];for(let G in P){let X=P[G];for(let H in X)h(X[H].object),delete X[H];delete P[G]}}delete n[C.id]}function g(C){for(let U in n){let k=n[U];for(let P in k){let G=k[P];if(G[C.id]===void 0)continue;let X=G[C.id];for(let H in X)h(X[H].object),delete X[H];delete G[C.id]}}}function b(C){for(let U in n){let k=n[U],P=C.isInstancedMesh===!0?C.id:0,G=k[P];if(G!==void 0){for(let X in G){let H=G[X];for(let tt in H)h(H[tt].object),delete H[tt];delete G[X]}delete k[P],Object.keys(k).length===0&&delete n[U]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:x}}function Wf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Je&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ye&&g!==Ze&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:w,samples:T}}function qf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Sn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,M=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let x=r?0:n,E=x*4,S=m.clippingState||null;l.value=S,S=h(_,u,E,p);for(let w=0;w!==E;++w)S[w]=e[w];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,_){let M=f!==null?f.length:0,d=null;if(M!==0){if(d=l.value,_!==!0||d===null){let m=p+M*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let E=0,S=p;E!==M;++E,S+=4)a.copy(f[E]).applyMatrix4(x,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}var Nr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Es(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Bi});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=Re),new ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},q1=256,Yf=3,Zf=20,mh=256,gh=16,$f=3,Jf=new N,Kf=new At,$o=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new ue(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jf}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Kf));let d=new ws(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(q1,B1(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===Ps?this._setSize(t.image.length===0?q1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Y1(t,!1,!1),n=Math.log2(t)-Yf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Y1(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ki||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=$1()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Z1()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jf(),this._integrationMaterial=Qf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$f)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Y1(i,t,e){return new Nr(i,{minFilter:$n,generateMipmaps:t,type:$e,colorSpace:Pi,depthBuffer:e})}function Ur(i,t,e){return new ze({name:i,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Ce,blending:Bi,depthTest:!1,depthWrite:!1})}function jf(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qf(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t3(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Z1(){return Ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $1(){return Ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===so||p===ro)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Nr(_.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===so||p===ro,M=p===ki||p===Ps;if(_||M){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new $o(i)),d=_?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let x=u.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new $o(i)),d=_?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===so?u.mapping=ki:p===ro&&(u.mapping=Ps),u}function l(u){let p=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function n3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Js("WebGLRenderer: "+n+" extension not supported."),s}}}function i3(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let d in M)t.update(M[d],i.ARRAY_BUFFER)}function f(_){let M=_.index,d=_.attributes.position,m=0;if(d===void 0)return;let x=M!==null?M.array.length:d.array.length/3-1,E=d.count>=65535?rr:sr,S=new E(Math.ceil(x/3)*6,1),w=S.array;if(M!==null){let g=M.array;m=M.version;for(let b=0,L=0;b<x;b+=3){let A=g[b+0],C=g[b+1],U=g[b+2];w[L++]=A,w[L++]=C,w[L++]=C,w[L++]=U,w[L++]=U,w[L++]=A}}else{m=d.version;for(let g=0,b=0;g<x;g+=3){let L=g+0,A=g+1,C=g+2;w[b++]=L,w[b++]=A,w[b++]=A,w[b++]=C,w[b++]=C,w[b++]=L}}S.version=m;let T=r.get(_);T&&t.remove(T),r.set(_,S)}function u(_){let M=r.get(_);if(M){let d=_.index;d!==null&&M.version<d.version&&f(_)}else f(_);return r.get(_)}function p(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function s3(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let M=0;for(let d=0;d<p;d++)M+=u[d];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function r3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a3(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;p===!0&&(E=1),_===!0&&(E=2),M===!0&&(E=3);let S=o.attributes.position.count*E,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*w*4*f),g=new er(T,S,w,f);g.type=Ze,g.needsUpdate=!0;let b=E*4;for(let A=0;A<f;A++){let C=d[A],U=m[A],k=x[A],P=S*w*4*A;for(let G=0;G<C.count;G++){let X=G*b;p===!0&&(s.fromBufferAttribute(C,G),T[P+X+0]=s.x,T[P+X+1]=s.y,T[P+X+2]=s.z,T[P+X+3]=0),_===!0&&(s.fromBufferAttribute(U,G),T[P+X+4]=s.x,T[P+X+5]=s.y,T[P+X+6]=s.z,T[P+X+7]=0),M===!0&&(s.fromBufferAttribute(k,G),T[P+X+8]=s.x,T[P+X+9]=s.y,T[P+X+10]=s.z,T[P+X+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Ut(S,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function o3(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var l3={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[ll]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function c3(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new oe;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,f),p=new Fi(-1,1,1,-1,0,1),_=null,M=null,d=!1,m,x=null,E=[],S=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let g=0;g<E.length;g++){let b=E[g];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;let T=a.width,g=a.height;E.length>0&&o===null&&(o=new Be(T,g,{type:$e,depthBuffer:!1,stencilBuffer:!1}),l=new Be(T,g,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zn(T,g),r===!0&&(c.format=Jn,c.type=Hi)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<E.length;L++){let A=E[L];A.setSize&&A.setSize(T,g),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,T){if(d||w.toneMapping===an&&E.length===0)return!1;if(x=T,T!==null){let g=T.width,b=T.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=an,!0},this.hasRenderPass=function(){return S},this.end=function(w,T){w.toneMapping=m,d=!0;let g=a,b=o;for(let L=0;L<E.length;L++){let A=E[L];A.enabled!==!1&&(A.render(w,b,g,T),A.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,f.defines={},qt.getTransfer(_)===Qt&&(f.defines.SRGB_TRANSFER="");let L=l3[M];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(x),w.render(u,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var _h=new Xe,xh=new Zn(1,1),vh=new dr(1),yh=new er,Mh=new Ua,Sh=new hr,J1=[],K1=[],j1=new Float32Array(16),Q1=new Float32Array(9),th=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=J1[s];if(r===void 0&&(r=new Float32Array(s),J1[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=K1[t];e===void 0&&(e=new Int32Array(t),K1[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function d3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function f3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function p3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;th.set(n),i.uniformMatrix2fv(this.addr,!1,th),be(e,n)}}function m3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;Q1.set(n),i.uniformMatrix3fv(this.addr,!1,Q1),be(e,n)}}function g3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;j1.set(n),i.uniformMatrix4fv(this.addr,!1,j1),be(e,n)}}function _3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function v3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function y3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function M3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function b3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function E3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function jo(i){return i.version===0&&(i.compareFunction=xl,i.needsUpdate=!0),i}function T3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jo(xh):r=_h,e.setTexture2D(t||r,s)}function w3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mh,s)}function A3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jo(vh):r=Sh,e.setTextureCube(t||r,s)}function R3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yh,s)}function C3(i){switch(i){case 5126:return h3;case 35664:return u3;case 35665:return d3;case 35666:return f3;case 35674:return p3;case 35675:return m3;case 35676:return g3;case 5124:case 35670:return _3;case 35667:case 35671:return x3;case 35668:case 35672:return v3;case 35669:case 35673:return y3;case 5125:return M3;case 36294:return S3;case 36295:return b3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return T3;case 35679:case 36299:case 36307:return w3;case 35680:case 36300:case 36308:case 36293:return A3;case 36289:case 36303:case 36311:case 36292:return R3}}function P3(i,t){i.uniform1fv(this.addr,t)}function I3(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function L3(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function D3(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function N3(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U3(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F3(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O3(i,t){i.uniform1iv(this.addr,t)}function B3(i,t){i.uniform2iv(this.addr,t)}function z3(i,t){i.uniform3iv(this.addr,t)}function k3(i,t){i.uniform4iv(this.addr,t)}function H3(i,t){i.uniform1uiv(this.addr,t)}function G3(i,t){i.uniform2uiv(this.addr,t)}function V3(i,t){i.uniform3uiv(this.addr,t)}function W3(i,t){i.uniform4uiv(this.addr,t)}function X3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jo(xh):a=_h;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function q3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mh,r[a])}function Y3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jo(vh):a=Sh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Z3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yh,r[a])}function $3(i){switch(i){case 5126:return P3;case 35664:return I3;case 35665:return L3;case 35666:return D3;case 35674:return N3;case 35675:return U3;case 35676:return F3;case 5124:case 35670:return O3;case 35667:case 35671:return B3;case 35668:case 35672:return z3;case 35669:case 35673:return k3;case 5125:return H3;case 36294:return G3;case 36295:return V3;case 36296:return W3;case 35678:case 36198:case 36298:case 36306:case 35682:return X3;case 35679:case 36299:case 36307:return q3;case 35680:case 36300:case 36308:case 36293:return Y3;case 36289:case 36303:case 36311:case 36292:return Z3}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C3(e.type)}},Dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$3(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function eh(i,t){i.seq.push(t),i.map[t.id]=t}function J3(i,t,e){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),a=Pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){eh(e,c===void 0?new Ll(o,i,t):new Dl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Nl(o),eh(e,f)),e=f}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);J3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K3=37297,j3=0;function Q3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ih=new Ft;function t5(i){qt._getMatrix(ih,qt.workingColorSpace,i);let t=`mat3( ${ih.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case js:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q3(i.getShaderSource(t),o)}else return r}function e5(i,t){let e=t5(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n5={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[rl]:"ACESFilmic",[ol]:"AgX",[ll]:"Neutral",[al]:"Custom"};function i5(i,t){let e=n5[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new N;function s5(){qt.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function a5(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o5(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Dr(i){return i!==""}function rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(l5,c5)}function c5(i,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ul(e)}var h5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(h5,u5)}function u5(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var d5={[Oi]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function f5(i){return d5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p5={[Ps]:"ENVMAP_MODE_REFRACTION"};function m5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g5={[io]:"ENVMAP_BLENDING_MULTIPLY",[b1]:"ENVMAP_BLENDING_MIX",[E1]:"ENVMAP_BLENDING_ADD"};function _5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g5[i.combine]||"ENVMAP_BLENDING_NONE"}function x5(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f5(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m5(e),f=_5(e),u=r5(e),p=a5(r),_=s.createProgram(),M,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),d.length>0&&(d+=`
`)):(M=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),d=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==an?"#define TONE_MAPPING":"",e.toneMapping!==an?Gt.tonemapping_pars_fragment:"",e.toneMapping!==an?i5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,e5("linearToOutputTexel",e.outputColorSpace),s5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Ul(a),a=rh(a,e),a=ah(a,e),o=Ul(o),o=rh(o,e),o=ah(o,e),a=oh(a),o=oh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+M+a,E=m+d+o,S=nh(s,s.VERTEX_SHADER,x),w=nh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,S),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(w)||"",P=C.trim(),G=U.trim(),X=k.trim(),H=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,w);else{let W=sh(s,S,"vertex"),K=sh(s,w,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+W+`
`+K)}else P!==""?It("WebGLProgram: Program Info Log:",P):(G===""||X==="")&&(tt=!1);tt&&(A.diagnostics={runnable:H,programLog:P,vertexShader:{log:G,prefix:M},fragmentShader:{log:X,prefix:d}})}s.deleteShader(S),s.deleteShader(w),g=new Ls(s,_),b=o5(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,K3)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var v5=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ol(t),e.set(t,n)),n}},Ol=class{constructor(t){this.id=v5++,this.code=t,this.usedTimes=0}};function y5(i){return i===xi||i===Pr||i===Ir}function M5(i,t,e,n,s,r){let a=new nr,o=new Fl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,L,A,C,U){let k=A.fog,P=C.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||G,X),tt=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&It("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=K!==void 0?K.length:0,Mt=0;P.morphAttributes.position!==void 0&&(Mt=1),P.morphAttributes.normal!==void 0&&(Mt=2),P.morphAttributes.color!==void 0&&(Mt=3);let Nt,Y,pt,vt;if(tt){let gt=Un[tt];Nt=gt.vertexShader,Y=gt.fragmentShader}else{Nt=g.vertexShader,Y=g.fragmentShader;let gt=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,gt,ee),pt=gt.id,vt=ee.id}let Tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),zt=C.isInstancedMesh===!0,me=C.isBatchedMesh===!0,Lt=!!g.map,te=!!g.matcap,ne=!!H,Vt=ne&&H.isPMREMTexture===!0,Ie=!!g.aoMap,ve=!!g.lightMap,qe=!!g.bumpMap&&g.wireframe===!1,de=!!g.normalMap,Rn=!!g.displacementMap,Ee=!!g.emissiveMap,ln=!!g.metalnessMap,cn=!!g.roughnessMap,hn=g.anisotropy>0,F=g.clearcoat>0,un=g.diffuseRoughness>0,le=g.dispersion>0,ce=g.retroreflectivity>0,ft=g.iridescence>0,ye=g.sheen>0,Pt=g.transmission>0,Ot=hn&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,v=F&&!!g.clearcoatNormalMap,B=F&&!!g.clearcoatRoughnessMap,nt=un&&!!g.diffuseRoughnessMap,j=ft&&!!g.iridescenceMap,at=ft&&!!g.iridescenceThicknessMap,ut=ye&&!!g.sheenColorMap,Z=ye&&!!g.sheenRoughnessMap,$=!!g.specularMap,lt=!!g.specularColorMap,I=!!g.specularIntensityMap,J=Pt&&!!g.transmissionMap,q=Pt&&!!g.thicknessMap,ct=!!g.gradientMap,st=!!g.alphaMap,ot=g.alphaTest>0,wt=!!g.alphaHash,Ht=!!g.extensions,it=an;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Rt=Vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,kt={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:Nt,fragmentShader:Y,defines:g.defines,customVertexShaderID:pt,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:me,batchingColor:me&&C._colorsTexture!==null,instancing:zt,instancingColor:zt&&C.instanceColor!==null,instancingMorph:zt&&C.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:te,envMap:ne,envMapMode:ne&&H.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Rt.length-1:null,envMapSize:Vt?Rt[0].width:null,aoMap:Ie,lightMap:ve,bumpMap:qe,normalMap:de,displacementMap:Rn,emissiveMap:Ee,normalMapObjectSpace:de&&g.normalMapType===A1,normalMapTangentSpace:de&&g.normalMapType===Xo,packedNormalMap:de&&g.normalMapType===Xo&&y5(g.normalMap.format),metalnessMap:ln,roughnessMap:cn,anisotropy:hn,anisotropyMap:Ot,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:un,diffuseRoughnessMap:nt,dispersion:le,retroreflection:ce,iridescence:ft,iridescenceMap:j,iridescenceThicknessMap:at,sheen:ye,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:$,specularColorMap:lt,specularIntensityMap:I,transmission:Pt,transmissionMap:J,thicknessMap:q,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Rs&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:wt,combine:g.combine,mapUv:Lt&&p(g.map.channel),aoMapUv:Ie&&p(g.aoMap.channel),lightMapUv:ve&&p(g.lightMap.channel),bumpMapUv:qe&&p(g.bumpMap.channel),normalMapUv:de&&p(g.normalMap.channel),displacementMapUv:Rn&&p(g.displacementMap.channel),emissiveMapUv:Ee&&p(g.emissiveMap.channel),metalnessMapUv:ln&&p(g.metalnessMap.channel),roughnessMapUv:cn&&p(g.roughnessMap.channel),anisotropyMapUv:Ot&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(g.sheenRoughnessMap.channel),specularMapUv:$&&p(g.specularMap.channel),specularColorMapUv:lt&&p(g.specularColorMap.channel),specularIntensityMapUv:I&&p(g.specularIntensityMap.channel),transmissionMapUv:J&&p(g.transmissionMap.channel),thicknessMapUv:q&&p(g.thicknessMap.channel),alphaMapUv:st&&p(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(de||hn),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Lt||st),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&de===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&qt.getTransfer(g.map.colorSpace)===Qt,decodeVideoTextureEmissive:Ee&&g.emissiveMap.isVideoTexture===!0&&qt.getTransfer(g.emissiveMap.colorSpace)===Qt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===rn,flipSided:g.side===Ce,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&g.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function M(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)b.push(L),b.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(d(b,g),m(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function d(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let b=u[g.type],L;if(b){let A=Un[b];L=V1.clone(A.uniforms)}else L=g.uniforms;return L}function E(g,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new x5(i,b,g,s),c.push(L),h.set(b,L)),L}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:T}}function S5(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b5(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,d,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=_,x.materialVariant=a(u),x.groupOrder=M,x.renderOrder=u.renderOrder,x.z=d,x.group=m),t++,x}function l(u,p,_,M,d,m,x){x.reversedDepth===!0&&(d=-d);let E=o(u,p,_,M,d,m);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(u,p,_,M,d,m){let x=o(u,p,_,M,d,m);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||b5),n.length>1&&n.sort(p||ch),s.length>1&&s.sort(p||ch)}function f(){for(let u=t,p=i.length;u<p;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function E5(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hh,i.set(n,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T5(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new At};break;case"SpotLight":e={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function w5(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A5=0;function R5(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C5(i){let t=new T5,e=w5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Kt,a=new Kt;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,_=0,M=0,d=0,m=0,x=0,E=0,S=0,w=0,T=0,g=0,b=0,L=0,A=0;c.sort(R5);for(let U=0,k=c.length;U<k;U++){let P=c[U],G=P.color,X=P.intensity,H=P.distance,tt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xi?tt=P.shadow.map.texture:tt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*X,f+=G.g*X,u+=G.b*X;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],X);A++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,Q=e.get(P);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=tt;let Mt=K.getViewportCount();for(let Nt=0;Nt<Mt;Nt++)n.sunShadowMatrix[M+Nt]=K.getMatrix(Nt),n.sunShadowCascade[M+Nt]=K._cascadeData[Nt];M+=Mt,_++}n.sun[p]=W,p++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,Q=e.get(P);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=tt,n.directionalShadowMatrix[d]=P.shadow.matrix,w++}n.directional[d]=W,d++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(G).multiplyScalar(X),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let K=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,K.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=K.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=tt,g++}x++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(G).multiplyScalar(X),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=W,E++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let K=P.shadow,Q=e.get(P);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(X),W.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[S]=W,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=d,n.spot.length=x,n.rectArea.length=E,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=b,C.numLightProbes=A,n.version=A5++)}function l(c,h){let f=0,u=0,p=0,_=0,M=0,d=0,m=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function uh(i){let t=new C5(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function P5(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new uh(i),t.set(s,[o])):r>=a.length?(o=new uh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var I5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D5=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],N5=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],dh=new Kt,Lr=new N,Il=new N;function U5(i,t,e){let n=new di,s=new Ut,r=new Ut,a=new he,o=new Ga,l=new Va,c={},h=e.maxTextureSize,f={[Dn]:Ce,[Ce]:Dn,[rn]:rn},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:I5,fragmentShader:L5}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new oe;_.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ue(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let m=this.type;this.render=function(T,g,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===a1&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=m!==this.type;k&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=T.length;P<G;P++){let X=T[P],H=X.shadow;if(H===void 0){It("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===As){if(X.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Be(s.x,s.y,{format:xi,type:$e,minFilter:Re,magFilter:Re,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new Zn(s.x,s.y,Ze),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=qn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xe,H.map.depthTexture.magFilter=xe}else X.isPointLight?(H.map=new Nr(s.x),H.map.depthTexture=new dr(s.x,wn)):(H.map=new Be(s.x,s.y),H.map.depthTexture=new Zn(s.x,s.y,wn)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=qn,this.type===Oi?(H.map.depthTexture.compareFunction=W?_l:gl,H.map.depthTexture.minFilter=Re,H.map.depthTexture.magFilter=Re):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xe,H.map.depthTexture.magFilter=xe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,b);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Mt=0;Mt<K;Mt++){let Nt=H.getCamera(Mt);if(X.isPointLight){let Y=H.camera,pt=H.matrix,vt=X.distance||Y.far;vt!==Y.far&&(Y.far=vt,Y.updateProjectionMatrix()),Lr.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Lr),Il.copy(Y.position),Il.add(D5[Mt]),Y.up.copy(N5[Mt]),Y.lookAt(Il),Y.updateMatrixWorld(),pt.makeTranslation(-Lr.x,-Lr.y,-Lr.z),dh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(dh,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(Mt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=H.getFrustum(Mt),S(g,b,Nt,X,Q,this.type)}H.isPointLightShadow!==!0&&this.type===As&&x(H,b),H.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(L,A,C)};function x(T,g){let b=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Be(s.x,s.y,{format:xi,type:$e}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,b,p,M,null)}function E(T,g,b,L){let A=null,C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)A=C;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=A.uuid,k=g.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let G=P[k];G===void 0&&(G=A.clone(),P[k]=G,g.addEventListener("dispose",w)),A=G}if(A.visible=g.visible,A.wireframe=g.wireframe,L===As?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:f[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=b}return A}function S(T,g,b,L,A,C){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===As)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=t.update(T),G=T.material;if(Array.isArray(G)){let X=P.groups;for(let H=0,tt=X.length;H<tt;H++){let W=X[H],K=G[W.materialIndex];if(K&&K.visible){let Q=E(T,K,L,C);T.onBeforeShadow(i,T,g,b,P,Q,W),i.renderBufferDirect(b,null,P,Q,T,W),T.onAfterShadow(i,T,g,b,P,Q,W)}}}else if(G.visible){let X=E(T,G,L,C);T.onBeforeShadow(i,T,g,b,P,X,null),i.renderBufferDirect(b,null,P,X,T,null),T.onAfterShadow(i,T,g,b,P,X,null)}}let k=T.children;for(let P=0,G=k.length;P<G;P++)S(k[P],g,b,L,A,C)}function w(T){T.target.removeEventListener("dispose",w);for(let b in c){let L=c[b],A=T.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function F5(i,t){function e(){let I=!1,J=new he,q=null,ct=new he(0,0,0,0);return{setMask:function(st){q!==st&&!I&&(i.colorMask(st,st,st,st),q=st)},setLocked:function(st){I=st},setClear:function(st,ot,wt,Ht,it){it===!0&&(st*=Ht,ot*=Ht,wt*=Ht),J.set(st,ot,wt,Ht),ct.equals(J)===!1&&(i.clearColor(st,ot,wt,Ht),ct.copy(J))},reset:function(){I=!1,q=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,q=null,ct=null,st=null;return{setReversed:function(ot){if(J!==ot){let wt=t.get("EXT_clip_control");ot?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),J=ot;let Ht=st;st=null,this.setClear(Ht)}},getReversed:function(){return J},setTest:function(ot){ot?mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(ot){q!==ot&&!I&&(i.depthMask(ot),q=ot)},setFunc:function(ot){if(J&&(ot=O1[ot]),ct!==ot){switch(ot){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ot}},setLocked:function(ot){I=ot},setClear:function(ot){st!==ot&&(st=ot,J&&(ot=1-ot),i.clearDepth(ot))},reset:function(){I=!1,q=null,ct=null,st=null,J=!1}}}function s(){let I=!1,J=null,q=null,ct=null,st=null,ot=null,wt=null,Ht=null,it=null;return{setTest:function(Rt){I||(Rt?mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Rt){J!==Rt&&!I&&(i.stencilMask(Rt),J=Rt)},setFunc:function(Rt,kt,gt){(q!==Rt||ct!==kt||st!==gt)&&(i.stencilFunc(Rt,kt,gt),q=Rt,ct=kt,st=gt)},setOp:function(Rt,kt,gt){(ot!==Rt||wt!==kt||Ht!==gt)&&(i.stencilOp(Rt,kt,gt),ot=Rt,wt=kt,Ht=gt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){it!==Rt&&(i.clearStencil(Rt),it=Rt)},reset:function(){I=!1,J=null,q=null,ct=null,st=null,ot=null,wt=null,Ht=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],M=null,d=!1,m=null,x=null,E=null,S=null,w=null,T=null,g=null,b=new At(0,0,0),L=0,A=!1,C=null,U=null,k=null,P=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=tt>=2);let K=null,Q={},Mt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Y=new he().fromArray(Mt),pt=new he().fromArray(Nt);function vt(I,J,q,ct){let st=new Uint8Array(4),ot=i.createTexture();i.bindTexture(I,ot),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<q;wt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(J+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ot}let Tt={};Tt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(ps),qe(!1),de(j0),mt(i.CULL_FACE),Ie(Bi);function mt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function me(I,J){return u[I]!==J?(i.bindFramebuffer(I,J),u[I]=J,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Lt(I,J){let q=_,ct=!1;if(I){q=p.get(J),q===void 0&&(q=[],p.set(J,q));let st=I.textures;if(q.length!==st.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,wt=st.length;ot<wt;ot++)q[ot]=i.COLOR_ATTACHMENT0+ot;q.length=st.length,ct=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ct=!0);ct&&i.drawBuffers(q)}function te(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let ne={[zi]:i.FUNC_ADD,[o1]:i.FUNC_SUBTRACT,[l1]:i.FUNC_REVERSE_SUBTRACT};ne[c1]=i.MIN,ne[h1]=i.MAX;let Vt={[u1]:i.ZERO,[Er]:i.ONE,[d1]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[x1]:i.SRC_ALPHA_SATURATE,[g1]:i.DST_COLOR,[p1]:i.DST_ALPHA,[f1]:i.ONE_MINUS_SRC_COLOR,[Cs]:i.ONE_MINUS_SRC_ALPHA,[_1]:i.ONE_MINUS_DST_COLOR,[m1]:i.ONE_MINUS_DST_ALPHA,[v1]:i.CONSTANT_COLOR,[y1]:i.ONE_MINUS_CONSTANT_COLOR,[M1]:i.CONSTANT_ALPHA,[S1]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(I,J,q,ct,st,ot,wt,Ht,it,Rt){if(I===Bi){d===!0&&(zt(i.BLEND),d=!1);return}if(d===!1&&(mt(i.BLEND),d=!0),I!==br){if(I!==m||Rt!==A){if((x!==zi||w!==zi)&&(i.blendEquation(i.FUNC_ADD),x=zi,w=zi),Rt)switch(I){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Q0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",I);break}else switch(I){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Q0:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",I);break}E=null,S=null,T=null,g=null,b.set(0,0,0),L=0,m=I,A=Rt}return}st=st||J,ot=ot||q,wt=wt||ct,(J!==x||st!==w)&&(i.blendEquationSeparate(ne[J],ne[st]),x=J,w=st),(q!==E||ct!==S||ot!==T||wt!==g)&&(i.blendFuncSeparate(Vt[q],Vt[ct],Vt[ot],Vt[wt]),E=q,S=ct,T=ot,g=wt),(Ht.equals(b)===!1||it!==L)&&(i.blendColor(Ht.r,Ht.g,Ht.b,it),b.copy(Ht),L=it),m=I,A=!1}function ve(I,J){I.side===rn?zt(i.CULL_FACE):mt(i.CULL_FACE);let q=I.side===Ce;J&&(q=!q),qe(q),I.blending===Rs&&I.transparent===!1?Ie(Bi):Ie(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function de(I){I!==s1?(mt(i.CULL_FACE),I!==U&&(I===j0?i.cullFace(i.BACK):I===r1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),U=I}function Rn(I){I!==k&&(H&&i.lineWidth(I),k=I)}function Ee(I,J,q){I?(mt(i.POLYGON_OFFSET_FILL),(P!==J||G!==q)&&(P=J,G=q,a.getReversed()&&(J=-J,q=-q),i.polygonOffset(J,q))):zt(i.POLYGON_OFFSET_FILL)}function ln(I){I?mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function cn(I){I===void 0&&(I=i.TEXTURE0+X-1),K!==I&&(i.activeTexture(I),K=I)}function hn(I,J,q){q===void 0&&(K===null?q=i.TEXTURE0+X-1:q=K);let ct=Q[q];ct===void 0&&(ct={type:void 0,texture:void 0},Q[q]=ct),(ct.type!==I||ct.texture!==J)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(I,J||Tt[I]),ct.type=I,ct.texture=J)}function F(){let I=Q[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function un(){try{i.compressedTexImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function ce(){try{i.texSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function ft(){try{i.texSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Ot(){try{i.texStorage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function B(){try{i.texImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function nt(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function j(I,J){f[I]!==J&&(i.pixelStorei(I,J),f[I]=J)}function at(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ut(I){pt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pt.copy(I))}function Z(I,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ct=q.get(I);ct===void 0&&(ct=i.getUniformBlockIndex(J,I.name),i.uniformBlockBinding(J,ct,ct),q.set(I,ct))}function $(I,J,q){let st=c.get(J).get(I);l[st]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,q),l[st]=q)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,Q={},u={},l={},p=new WeakMap,_=[],M=null,d=!1,m=null,x=null,E=null,S=null,w=null,T=null,g=null,b=new At(0,0,0),L=0,A=!1,C=null,U=null,k=null,P=null,G=null,Y.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:zt,bindFramebuffer:me,drawBuffers:Lt,useProgram:te,setBlending:Ie,setMaterial:ve,setFlipSided:qe,setCullFace:de,setLineWidth:Rn,setPolygonOffset:Ee,setScissorTest:ln,activeTexture:cn,bindTexture:hn,unbindTexture:F,compressedTexImage2D:un,compressedTexImage3D:le,texImage2D:v,texImage3D:B,pixelStorei:j,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Ot,texStorage3D:R,texSubImage2D:ce,texSubImage3D:ft,compressedTexSubImage2D:ye,compressedTexSubImage3D:Pt,scissor:at,viewport:ut,reset:lt}}function O5(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f=new Set,u,p=new WeakMap,_=new Set,M=new FinalizationRegistry(R=>_.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return d?new OffscreenCanvas(R,v):Qs("canvas")}function x(R,v,B){let nt=1,j=Ot(R);if((j.width>B||j.height>B)&&(nt=B/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(nt*j.width),ut=Math.floor(nt*j.height);u===void 0&&(u=m(at,ut));let Z=v?m(at,ut):u;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(R,0,0,at,ut),It("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ut+")."),Z}else return"data"in R&&It("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,v,B,nt,j,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),B===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),B===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),B===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let $=at?js:qt.getTransfer(j);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=$===Qt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),B===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(R,v){let B;return R?v===null||v===wn||v===Hi?B=i.DEPTH24_STENCIL8:v===Ze?B=i.DEPTH32F_STENCIL8:v===Is&&(B=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wn||v===Hi?B=i.DEPTH_COMPONENT24:v===Ze?B=i.DEPTH_COMPONENT32F:v===Is&&(B=i.DEPTH_COMPONENT16),B}function b(R,v){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==xe&&R.minFilter!==Re?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function L(R){let v=new WeakRef(R);n.get(R).__ref=v,_.add(v),M.register(R,v,v)}function A(R){let v=n.get(R).__ref;v!==void 0&&(_.delete(v),M.unregister(v))}function C(R){k(R.target)}function U(R){P(R.target)}function k(R){R.removeEventListener("dispose",C),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function P(R){R.removeEventListener("dispose",U),A(R),tt(R)}function G(){for(let R of _){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):k(v))}_.clear(),f.clear()}function X(R){let v=n.get(R);if(v.__webglInit===void 0)return;let B=R.source,nt=p.get(B);if(nt){let j=nt[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(R),Object.keys(nt).length===0&&p.delete(B)}n.remove(R)}function H(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let B=R.source,nt=p.get(B);delete nt[v.__cacheKey],a.memory.textures--}function tt(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&k(B),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let at=0;at<v.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[j][at]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=R.textures;for(let j=0,at=nt.length;j<at;j++){let ut=n.get(nt[j]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(R)}let W=0;function K(){W=0}function Q(){return W}function Mt(R){W=R}function Nt(){let R=W;return R>=s.maxTextures&&It("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function Y(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function pt(R,v){let B=n.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let nt=R.image;if(nt===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(B,R,v);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function vt(R,v){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ve(B,R,v);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Tt(R,v){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ve(B,R,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function mt(R,v){let B=n.get(R);if(R.version>0&&B.__version!==R.version){qe(B,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let zt={[Ca]:i.REPEAT,[nn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},me={[xe]:i.NEAREST,[T1]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Lt={[C1]:i.NEVER,[xl]:i.ALWAYS,[P1]:i.LESS,[gl]:i.LEQUAL,[I1]:i.EQUAL,[_l]:i.GEQUAL,[L1]:i.GREATER,[D1]:i.NOTEQUAL};function te(R,v){if(v.type===Ze&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Re||v.magFilter===ao||v.magFilter===Tr||v.magFilter===$n||v.minFilter===Re||v.minFilter===ao||v.minFilter===Tr||v.minFilter===$n)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,zt[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,zt[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,zt[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,me[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,me[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Lt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xe||v.minFilter!==Tr&&v.minFilter!==$n||v.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ne(R,v){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",C),L(v));let nt=v.source,j=p.get(nt);j===void 0&&(j={},p.set(nt,j));let at=Y(v);if(at!==R.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[at].usedTimes++;let ut=j[R.__cacheKey];ut!==void 0&&(j[R.__cacheKey].usedTimes--,ut.usedTimes===0&&H(v)),R.__cacheKey=at,R.__webglTexture=j[at].texture}return B}function Vt(R,v,B){return Math.floor(Math.floor(R/B)/v)}function Ie(R,v,B,nt){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,nt,v.data);else{at.sort((I,J)=>I.start-J.start);let ut=0;for(let I=1;I<at.length;I++){let J=at[ut],q=at[I],ct=J.start+J.count,st=Vt(q.start,v.width,4),ot=Vt(J.start,v.width,4);q.start<=ct+1&&st===ot&&Vt(q.start+q.count-1,v.width,4)===st?J.count=Math.max(J.count,q.start+q.count-J.start):(++ut,at[ut]=q)}at.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,J=at.length;I<J;I++){let q=at[I],ct=Math.floor(q.start/4),st=Math.ceil(q.count/4),ot=ct%v.width,wt=Math.floor(ct/v.width),Ht=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,ot,wt,Ht,it,B,nt,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function ve(R,v,B){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);let j=ne(R,v),at=v.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+B);let ut=n.get(at);if(at.version!==ut.__version||j===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let it=qt.getPrimaries(qt.workingColorSpace),Rt=v.colorSpace===Kn?null:qt.getPrimaries(v.colorSpace),kt=v.colorSpace===Kn||it===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=x(v.image,!1,s.maxTextureSize);$=Pt(v,$);let lt=r.convert(v.format,v.colorSpace),I=r.convert(v.type),J=T(v.internalFormat,lt,I,v.normalized,v.colorSpace,v.isVideoTexture);te(nt,v);let q,ct=v.mipmaps,st=v.isVideoTexture!==!0,ot=ut.__version===void 0||j===!0,wt=at.dataReady,Ht=b(v,$);if(v.isDepthTexture)J=g(v.format===Jn,v.type),ot&&(st?e.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,lt,I,null));else if(v.isDataTexture)if(ct.length>0){st&&ot&&e.texStorage2D(i.TEXTURE_2D,Ht,J,ct[0].width,ct[0].height);for(let it=0,Rt=ct.length;it<Rt;it++)q=ct[it],st?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,I,q.data):e.texImage2D(i.TEXTURE_2D,it,J,q.width,q.height,0,lt,I,q.data);v.generateMipmaps=!1}else st?(ot&&e.texStorage2D(i.TEXTURE_2D,Ht,J,$.width,$.height),wt&&Ie(v,$,lt,I)):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,lt,I,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,J,ct[0].width,ct[0].height,$.depth);for(let it=0,Rt=ct.length;it<Rt;it++)if(q=ct[it],v.format!==Je)if(lt!==null)if(st){if(wt)if(v.layerUpdates.size>0){let kt=El(q.width,q.height,v.format,v.type);for(let gt of v.layerUpdates){let ee=q.data.subarray(gt*kt/q.data.BYTES_PER_ELEMENT,(gt+1)*kt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,q.width,q.height,1,lt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,lt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,J,q.width,q.height,$.depth,0,q.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,lt,I,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,J,q.width,q.height,$.depth,0,lt,I,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(i.TEXTURE_2D,Ht,J,ct[0].width,ct[0].height);for(let it=0,Rt=ct.length;it<Rt;it++)q=ct[it],v.format!==Je?lt!==null?st?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,J,q.width,q.height,0,q.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,I,q.data):e.texImage2D(i.TEXTURE_2D,it,J,q.width,q.height,0,lt,I,q.data)}else if(v.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,J,$.width,$.height,$.depth),wt)if(v.layerUpdates.size>0){let it=El($.width,$.height,v.format,v.type);for(let Rt of v.layerUpdates){let kt=$.data.subarray(Rt*it/$.data.BYTES_PER_ELEMENT,(Rt+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,$.width,$.height,1,lt,I,kt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,lt,I,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,lt,I,$.data);else if(v.isData3DTexture)st?(ot&&e.texStorage3D(i.TEXTURE_3D,Ht,J,$.width,$.height,$.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,lt,I,$.data)):e.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,lt,I,$.data);else if(v.isFramebufferTexture){if(ot)if(st)e.texStorage2D(i.TEXTURE_2D,Ht,J,$.width,$.height);else{let it=$.width,Rt=$.height;for(let kt=0;kt<Ht;kt++)e.texImage2D(i.TEXTURE_2D,kt,J,it,Rt,0,lt,I,null),it>>=1,Rt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),$.parentNode!==it){it.appendChild($),f.add(v),it.onpaint=Rt=>{let kt=Rt.changedElements;for(let gt of f)kt.includes(gt.image)&&(gt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let kt=i.RGBA,gt=i.RGBA,ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,kt,gt,ee,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(st&&ot){let it=Ot(ct[0]);e.texStorage2D(i.TEXTURE_2D,Ht,J,it.width,it.height)}for(let it=0,Rt=ct.length;it<Rt;it++)q=ct[it],st?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,I,q):e.texImage2D(i.TEXTURE_2D,it,J,lt,I,q);v.generateMipmaps=!1}else if(st){if(ot){let it=Ot($);e.texStorage2D(i.TEXTURE_2D,Ht,J,it.width,it.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,I,$)}else e.texImage2D(i.TEXTURE_2D,0,J,lt,I,$);E(v)&&v.mipmapsAutoUpdate===!0&&S(nt),ut.__version=at.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function qe(R,v,B){if(v.image.length!==6)return;let nt=ne(R,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let at=n.get(j);if(j.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let ut=qt.getPrimaries(qt.workingColorSpace),Z=v.colorSpace===Kn?null:qt.getPrimaries(v.colorSpace),$=v.colorSpace===Kn||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,J=[];for(let gt=0;gt<6;gt++)!lt&&!I?J[gt]=x(v.image[gt],!0,s.maxCubemapSize):J[gt]=I?v.image[gt].image:v.image[gt],J[gt]=Pt(v,J[gt]);let q=J[0],ct=r.convert(v.format,v.colorSpace),st=r.convert(v.type),ot=T(v.internalFormat,ct,st,v.normalized,v.colorSpace),wt=v.isVideoTexture!==!0,Ht=at.__version===void 0||nt===!0,it=j.dataReady,Rt=b(v,q);te(i.TEXTURE_CUBE_MAP,v);let kt;if(v.isDepthTexture){if(ot=g(v.format===Jn,v.type),Ht)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,q.width,q.height,0,ct,st,null)}else if(lt){wt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ot,q.width,q.height);for(let gt=0;gt<6;gt++){kt=J[gt].mipmaps;for(let ee=0;ee<kt.length;ee++){let Te=kt[ee];v.format!==Je?ct!==null?wt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,0,0,Te.width,Te.height,ct,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,ot,Te.width,Te.height,0,Te.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,0,0,Te.width,Te.height,ct,st,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee,ot,Te.width,Te.height,0,ct,st,Te.data)}}}else{if(kt=v.mipmaps,wt&&Ht){kt.length>0&&Rt++;let gt=Ot(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ot,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J[gt].width,J[gt].height,ct,st,J[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,J[gt].width,J[gt].height,0,ct,st,J[gt].data);for(let ee=0;ee<kt.length;ee++){let ri=kt[ee].image[gt].image;wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,0,0,ri.width,ri.height,ct,st,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,ot,ri.width,ri.height,0,ct,st,ri.data)}}else{wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ct,st,J[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,ct,st,J[gt]);for(let ee=0;ee<kt.length;ee++){let Te=kt[ee];wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,0,0,ct,st,Te.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ee+1,ot,ct,st,Te.image[gt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),at.__version=j.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function de(R,v,B,nt,j,at){let ut=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),$=T(B.internalFormat,ut,Z,B.normalized,B.colorSpace),lt=n.get(v),I=n.get(B);if(I.__renderTarget=v,!lt.__hasExternalTextures){let J=Math.max(1,v.width>>at),q=Math.max(1,v.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,$,J,q,v.depth,0,ut,Z,null):e.texImage2D(j,at,$,J,q,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,I.__webglTexture,0,ce(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,I.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(R,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let nt=v.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,at=g(v.stencilBuffer,j),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(v),at,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,R)}else{let nt=v.textures;for(let j=0;j<nt.length;j++){let at=nt[j],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),$=T(at.internalFormat,ut,Z,at.normalized,at.colorSpace);ft(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(v),$,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(R,v,B){let nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let at=nt?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),nt?mt(v.depthTexture,0):pt(v.depthTexture,0);let ut=j.__webglTexture,Z=ce(v),$=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,lt=v.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===qn)ft(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ut,0);else if(v.depthTexture.format===Jn)ft(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(R){let v=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=nt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)Ee(v.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ee(v.__webglFramebuffer[0],R,0):Ee(v.__webglFramebuffer,R,0);else if(B){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),Rn(v.__webglDepthbuffer[nt],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Rn(v.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(R,v,B){let nt=n.get(R);v!==void 0&&de(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ln(R)}function hn(R){let v=R.texture,B=n.get(R),nt=n.get(v);R.addEventListener("dispose",U),L(R);let j=R.textures,at=R.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,a.memory.textures++),at){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[Z][$]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,$=j.length;Z<$;Z++){let lt=n.get(j[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let $=j[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let lt=r.convert($.format,$.colorSpace),I=r.convert($.type),J=T($.internalFormat,lt,I,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),q=ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,J,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),te(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)de(B.__webglFramebuffer[Z][$],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else de(B.__webglFramebuffer[Z],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,$=j.length;Z<$;Z++){let lt=j[Z],I=n.get(lt),J=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,I.__webglTexture),te(J,lt),de(B.__webglFramebuffer,R,lt,i.COLOR_ATTACHMENT0+Z,J,0),E(lt)&&S(J)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),te(Z,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)de(B.__webglFramebuffer[$],R,v,i.COLOR_ATTACHMENT0,Z,$);else de(B.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,Z,0);E(v)?S(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ln(R)}function F(R){let v=R.textures;for(let B=0,nt=v.length;B<nt;B++){let j=v[B];if(E(j)&&j.mipmapsAutoUpdate===!0){let at=w(R),ut=n.get(j).__webglTexture;e.bindTexture(at,ut),S(at),e.unbindTexture()}}}let un=[];function le(R){if(R.samples>0){if(ft(R)===!1){let v=R.textures,B=R.width,nt=R.height,j=i.COLOR_BUFFER_BIT,at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(R),Z=v.length>1;if(Z)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,j,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&un.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ce(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ye(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Pt(R,v){let B=R.colorSpace,nt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Pi&&B!==Kn&&(qt.getTransfer(B)===Qt?(nt!==Je||j!==Ye)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",B)),v}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=K,this.getTextureUnits=Q,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ft,this.dispose=G}function B5(i,t){function e(n,s=Kn){let r,a=qt.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===ul)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===Ze)return i.FLOAT;if(n===$e)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===Je)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===ho)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===wr||n===Ar||n===Rr||n===Cr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===yo||n===Mo||n===So||n===bo||n===Pr||n===Eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===yo)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===So)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pr)return r.COMPRESSED_RG11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Vo||n===Ir||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:z5,fragmentShader:k5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,M=typeof XRWebGLBinding<"u",d=new Bl,m={},x=e.getContextAttributes(),E=null,S=null,w=[],T=[],g=new Ut,b=null,L=null,A=new We;A.viewport=new he;let C=new We;C.viewport=new he;let U=[A,C],k=new eo,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pt=w[Y];return pt===void 0&&(pt=new xs,w[Y]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Y){let pt=w[Y];return pt===void 0&&(pt=new xs,w[Y]=pt),pt.getGripSpace()},this.getHand=function(Y){let pt=w[Y];return pt===void 0&&(pt=new xs,w[Y]=pt),pt.getHandSpace()};function X(Y){let pt=T.indexOf(Y.inputSource);if(pt===-1)return;let vt=w[pt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let Y=0;Y<w.length;Y++){let pt=T[Y];pt!==null&&(T[Y]=null,w[Y].disconnect(pt))}P=null,G=null,d.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(E),p=null,u=null,f=null,s=null,S=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?Jn:qn,Tt=x.stencil?Hi:wn);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Be(u.textureWidth,u.textureHeight,{format:Je,type:Ye,depthTexture:new Zn(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Be(p.framebufferWidth,p.framebufferHeight,{format:Je,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function tt(Y){for(let pt=0;pt<Y.removed.length;pt++){let vt=Y.removed[pt],Tt=T.indexOf(vt);Tt>=0&&(T[Tt]=null,w[Tt].disconnect(vt))}for(let pt=0;pt<Y.added.length;pt++){let vt=Y.added[pt],Tt=T.indexOf(vt);if(Tt===-1){for(let zt=0;zt<w.length;zt++)if(zt>=T.length){T.push(vt),Tt=zt;break}else if(T[zt]===null){T[zt]=vt,Tt=zt;break}if(Tt===-1)break}let mt=w[Tt];mt&&mt.connect(vt)}}function W(Y,pt){pt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let pt=Y.near,vt=Y.far;d.texture!==null&&(d.depthNear>0&&(pt=d.depthNear),d.depthFar>0&&(vt=d.depthFar)),k.near=C.near=A.near=pt,k.far=C.far=A.far=vt,(P!==k.near||G!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,G=k.far),k.layers.mask=Y.layers.mask|6,A.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let Tt=Y.parent,mt=k.cameras;W(k,Tt);for(let zt=0;zt<mt.length;zt++)W(mt[zt],Tt);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,k,Tt)};function K(Y,pt,vt){vt===null?Y.matrix.copy(pt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pt.projectionMatrix),Y.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=La*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(Y){return m[Y]};let Q=null;function Mt(Y,pt){if(h=pt.getViewerPose(c||a),_=pt,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Tt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Tt=!0);for(let Lt=0;Lt<vt.length;Lt++){let te=vt[Lt],ne=null;if(p!==null)ne=p.getViewport(te);else{let Ie=f.getViewSubImage(u,te);ne=Ie.viewport,Lt===0&&(t.setRenderTargetTextures(S,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(S))}let Vt=U[Lt];Vt===void 0&&(Vt=new We,Vt.layers.enable(Lt),Vt.viewport=new he,U[Lt]=Vt),Vt.matrix.fromArray(te.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(te.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ne.x,ne.y,ne.width,ne.height),Lt===0&&(k.matrix.copy(Vt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Tt===!0&&k.cameras.push(Vt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Lt=f.getDepthInformation(vt[0]);Lt&&Lt.isValid&&Lt.texture&&d.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<vt.length;Lt++){let te=vt[Lt].camera;if(te){let ne=m[te];ne||(ne=new fr,m[te]=ne);let Vt=f.getCameraImage(te);ne.sourceTexture=Vt}}}}for(let vt=0;vt<w.length;vt++){let Tt=T[vt],mt=w[vt];Tt!==null&&mt!==void 0&&mt.update(Tt,pt,c||a)}Q&&Q(Y,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Nt=new fh;Nt.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},H5=new Kt,bh=new Ft;bh.set(-1,0,0,0,1,0,0,0,1);function G5(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Ml(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,S)):m.isMeshMatcapMaterial?(r(d,m),_(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),M(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,x,E):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ce&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ce&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=t.get(m),E=x.envMap,S=x.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(H5.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(bh),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,x,E){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=E*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ce&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,m){m.matcap&&(d.matcap.value=m.matcap)}function M(d,m){let x=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V5(i,t,e,n){let s={},r={};function a(x,E){let S=E.program;n.uniformBlockBinding(x,S,s[x.id])}function o(x,E){let S=s[x.id];S===void 0&&(_(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",d));let w=E.program;n.updateUBOMapping(x,w);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let E=i.createBuffer(),S=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],S=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,g=S.length;T<g;T++){let b=S[T];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)h(b[L],T,L,w);else h(b,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,S,w){if(u(x,E,S,w)===!0){let T=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let L=0;L<g.length;L++){let A=g[L],C=M(A,!0);f(A,x.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function f(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function u(x,E,S,w){let T=x.value,g=E+"_"+S;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);let b=w[g],L=!1;for(let A=0;A<T.length;A++)p(T[A],b,A)===!0&&(L=!0);return L}return p(T,w,g)}function p(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let w=E[S];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){let E=x.uniforms,S=0,w=16;for(let g=0,b=E.length;g<b;g++){let L=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,C=L.length;A<C;A++){let U=L[A],k=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(E[g])||Array.isArray(U.value),G=S;for(let H=0,tt=k.length;H<tt;H++){let W=k[H],K=M(W,P),Q=S%w,Mt=Q%K.boundary,Nt=Q+Mt;S+=Mt,Nt!==0&&w-Nt<K.storage&&(S+=w-Nt),H===0&&(G=S),S+=K.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((S-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let T=S%w;return T>0&&(S+=w-T),x.__size=S,x.__cache={},this}function M(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):It("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(x){let E=x.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var W5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function X5(){return Nn===null&&(Nn=new Li(W5,16,16,xi,$e),Nn.name="DFG_LUT",Nn.minFilter=Re,Nn.magFilter=Re,Nn.wrapS=nn,Nn.wrapT=nn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var Jo=class{constructor(t={}){let{canvas:e=N1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ye}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=p,d=new Set([po,fo,uo]),m=new Set([Ye,wn,Is,Hi,lo,co]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,T=null,g=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=an,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,U=null,k=null,P=null,G=null;this._outputColorSpace=Ve;let X=0,H=0,tt=null,W=-1,K=null,Q=new he,Mt=new he,Nt=null,Y=new At(0),pt=0,vt=e.width,Tt=e.height,mt=1,zt=null,me=null,Lt=new he(0,0,vt,Tt),te=new he(0,0,vt,Tt),ne=!1,Vt=new di,Ie=new Oa,ve=!1,qe=!1,de=new Kt,Rn=new N,Ee=new he,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return tt===null?mt:1}let F=n;function un(y,D){return e.getContext(y,D)}let le,ce,ft,ye,Pt,Ot,R,v,B,nt,j,at,ut,Z,$,lt,I,J,q,ct,st,ot,wt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let D="webgl2";if(F=un(D,y),F===null)throw un(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(y){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+y.message),y}function Ht(){le=new n3(F),le.init(),st=new B5(F,le),ce=new Xf(F,le,t,st),ft=new F5(F,le),ce.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),k=F.createFramebuffer(),P=F.createFramebuffer(),G=F.createFramebuffer(),ye=new r3(F),Pt=new S5,Ot=new O5(F,le,ft,Pt,ce,st,ye),R=new e3(A),v=new ad(F),ot=new Vf(F,v),B=new i3(F,v,ye,ot),nt=new o3(F,B,v,ot,ye),J=new a3(F,ce,Ot),$=new qf(Pt),j=new M5(A,R,le,ce,ot,$),at=new G5(A,Pt),ut=new E5,Z=new P5(le),I=new Gf(A,R,ft,nt,_,l),lt=new U5(A,nt,ce),wt=new V5(F,ye,ce,ft),q=new Wf(F,le,ye),ct=new s3(F,le,ye),ye.programs=j.programs,A.capabilities=ce,A.extensions=le,A.properties=Pt,A.renderLists=ut,A.shadowMap=lt,A.state=ft,A.info=ye}M!==Ye&&(L=new c3(M,e.width,e.height,o,s,r));let it=new zl(A,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=le.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=le.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(y){y!==void 0&&(mt=y,this.setSize(vt,Tt,!1))},this.getSize=function(y){return y.set(vt,Tt)},this.setSize=function(y,D,V=!0){if(it.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=y,Tt=D,e.width=Math.floor(y*mt),e.height=Math.floor(D*mt),V===!0&&(e.style.width=y+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(vt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(y,D,V){vt=y,Tt=D,mt=V,e.width=Math.floor(y*V),e.height=Math.floor(D*V),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(M===Ye){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Q)},this.getViewport=function(y){return y.copy(Lt)},this.setViewport=function(y,D,V,O){y.isVector4?Lt.set(y.x,y.y,y.z,y.w):Lt.set(y,D,V,O),ft.viewport(Q.copy(Lt).multiplyScalar(hn()).round())},this.getScissor=function(y){return y.copy(te)},this.setScissor=function(y,D,V,O){y.isVector4?te.set(y.x,y.y,y.z,y.w):te.set(y,D,V,O),ft.scissor(Mt.copy(te).multiplyScalar(hn()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){ft.setScissorTest(ne=y)},this.setOpaqueSort=function(y){zt=y},this.setTransparentSort=function(y){me=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,V=!0){let O=0;if(y){let z=!1;if(tt!==null){let dt=tt.texture.format;z=d.has(dt)}if(z){let dt=tt.texture.type,yt=m.has(dt),ht=I.getClearColor(),xt=I.getClearAlpha(),Et=ht.r,Bt=ht.g,Wt=ht.b;yt?(x[0]=Et,x[1]=Bt,x[2]=Wt,x[3]=xt,F.clearBufferuiv(F.COLOR,0,x)):(E[0]=Et,E[1]=Bt,E[2]=Wt,E[3]=xt,F.clearBufferiv(F.COLOR,0,E))}else O|=F.COLOR_BUFFER_BIT}D&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I.dispose(),ut.dispose(),Z.dispose(),Ot.dispose(),Pt.dispose(),R.dispose(),nt.dispose(),B.dispose(),ot.dispose(),wt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",pc),it.removeEventListener("sessionend",mc),bi.stop()};function Rt(y){y.preventDefault(),tr("WebGLRenderer: Context Lost."),C=!0}function kt(){tr("WebGLRenderer: Context Restored."),C=!1;let y=ye.autoReset,D=lt.enabled,V=lt.autoUpdate,O=lt.needsUpdate,z=lt.type;Ht(),ye.autoReset=y,lt.enabled=D,lt.autoUpdate=V,lt.needsUpdate=O,lt.type=z}function gt(y){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let D=y.target;D.removeEventListener("dispose",ee),Te(D)}function Te(y){ri(y),Pt.remove(y)}function ri(y){let D=Pt.get(y).programs;D!==void 0&&(D.forEach(function(V){j.releaseProgram(V)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,V,O,z,dt){D===null&&(D=ln);let yt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=yu(y,D,V,O,z);ft.setMaterial(O,yt);let xt=V.index,Et=1;if(O.wireframe===!0){if(xt=B.getWireframeAttribute(V),xt===void 0)return;Et=2}let Bt=V.drawRange,Wt=V.attributes.position,St=Bt.start*Et,Xt=(Bt.start+Bt.count)*Et;dt!==null&&(St=Math.max(St,dt.start*Et),Xt=Math.min(Xt,(dt.start+dt.count)*Et)),xt!==null?(St=Math.max(St,0),Xt=Math.min(Xt,xt.count)):Wt!=null&&(St=Math.max(St,0),Xt=Math.min(Xt,Wt.count));let ge=Xt-St;if(ge<0||ge===1/0)return;ot.setup(z,O,ht,V,xt);let se,ie=q;if(xt!==null&&(se=v.get(xt),ie=ct,ie.setIndex(se)),z.isMesh)O.wireframe===!0?(ft.setLineWidth(O.wireframeLinewidth*hn()),ie.setMode(F.LINES)):ie.setMode(F.TRIANGLES);else if(z.isLine){let Ne=O.linewidth;Ne===void 0&&(Ne=1),ft.setLineWidth(Ne*hn()),z.isLineSegments?ie.setMode(F.LINES):z.isLineLoop?ie.setMode(F.LINE_LOOP):ie.setMode(F.LINE_STRIP)}else z.isPoints?ie.setMode(F.POINTS):z.isSprite&&ie.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ne=z._multiDrawStarts,bt=z._multiDrawCounts,He=z._multiDrawCount,jt=xt?v.get(xt).bytesPerElement:1,Ei=Pt.get(O).currentProgram.getUniforms();for(let Ue=0;Ue<He;Ue++)Ei.setValue(F,"_gl_DrawID",Ue),ie.render(Ne[Ue]/jt,bt[Ue])}else if(z.isInstancedMesh)ie.renderInstances(St,ge,z.count);else if(V.isInstancedBufferGeometry){let Ne=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,Ne);ie.renderInstances(St,ge,bt)}else ie.render(St,ge)};function fc(y,D,V,O){U!==null&&y.isNodeMaterial&&U.setObject(O,y),ve===!0&&$.setState(y,V,!1),y.transparent===!0&&y.side===rn&&y.forceSinglePass===!1?(y.side=Ce,y.needsUpdate=!0,zs(y,D,O),y.side=Dn,y.needsUpdate=!0,zs(y,D,O),y.side=rn):zs(y,D,O)}this.compile=function(y,D,V=null){V===null&&(V=y),U!==null&&U.renderStart(y,D,V),T=Z.get(V),T.init(D),b.push(T),V.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),y!==V&&y.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),qe=this.localClippingEnabled,ve=$.init(this.clippingPlanes,qe),ve===!0&&$.setGlobalState(this.clippingPlanes,D),U!==null&&lt.render(T.state.shadowsArray,V,D);let O=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let yt=0;yt<dt.length;yt++){let ht=dt[yt];fc(ht,V,D,z),O.add(ht)}else fc(dt,V,D,z),O.add(dt)}),T=b.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(y,D,V=null){let O=this.compile(y,D,V);return new Promise(z=>{function dt(){if(O.forEach(function(yt){let xt=Pt.get(yt).currentProgram;(xt===void 0||xt.isReady())&&O.delete(yt)}),O.size===0){z(y);return}setTimeout(dt,10)}le.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let x0=null;function xu(y){x0&&x0(y)}function pc(){bi.stop()}function mc(){bi.start()}let bi=new fh;bi.setAnimationLoop(xu),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(y){x0=y,it.setAnimationLoop(y),y===null?bi.stop():bi.start()},it.addEventListener("sessionstart",pc),it.addEventListener("sessionend",mc),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;U!==null&&U.renderStart(y,D);let V=it.enabled===!0&&it.isPresenting===!0,O=L!==null&&(tt===null||V)&&L.begin(A,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,D,tt),T=Z.get(y,b.length),T.init(D),T.state.textureUnits=Ot.getTextureUnits(),b.push(T),de.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ie.setFromArrayCamera(D):Vt.setFromProjectionMatrix(de,fn,D.reversedDepth),qe=this.localClippingEnabled,ve=$.init(this.clippingPlanes,qe),w=ut.get(y,g.length),w.init(),g.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let yt=A.xr.getDepthSensingMesh();yt!==null&&v0(yt,D,-1/0,A.sortObjects)}v0(y,D,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(zt,me),cn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,cn&&I.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),ve===!0&&$.beginShadows();let z=T.state.shadowsArray;if(lt.render(z,y,D),ve===!0&&$.endShadows(),(O&&L.hasRenderPass())===!1){let yt=w.opaque,ht=w.transmissive;if(T.setupLights(),D.isArrayCamera){let xt=D.cameras;if(ht.length>0)for(let Et=0,Bt=xt.length;Et<Bt;Et++){let Wt=xt[Et];_c(yt,ht,y,Wt)}cn&&I.render(y);for(let Et=0,Bt=xt.length;Et<Bt;Et++){let Wt=xt[Et];gc(w,y,Wt,Wt.viewport)}}else ht.length>0&&_c(yt,ht,y,D),cn&&I.render(y),gc(w,y,D)}tt!==null&&H===0&&(Ot.updateMultisampleRenderTarget(tt),Ot.updateRenderTargetMipmap(tt)),O&&L.end(A),y.isScene===!0&&y.onAfterRender(A,y,D),ot.resetDefaultState(),W=-1,K=null,b.pop(),b.length>0?(T=b[b.length-1],Ot.setTextureUnits(T.state.textureUnits),ve===!0&&$.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,U!==null&&U.renderEnd()};function v0(y,D,V,O){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let yt=D.isArrayCamera?Ie:Vt;if(!y.frustumCulled||y.intersectsFrustum(yt)){O&&Ee.setFromMatrixPosition(y.matrixWorld).applyMatrix4(de);let ht=nt.update(y),xt=y.material;xt.visible&&w.push(y,ht,xt,V,Ee.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let yt=D.isArrayCamera?Ie:Vt;if(!y.frustumCulled||y.intersectsFrustum(yt)){let ht=nt.update(y),xt=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ee.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ee.copy(ht.boundingSphere.center)),Ee.applyMatrix4(y.matrixWorld).applyMatrix4(de)),Array.isArray(xt)){let Et=ht.groups;for(let Bt=0,Wt=Et.length;Bt<Wt;Bt++){let St=Et[Bt],Xt=xt[St.materialIndex];Xt&&Xt.visible&&w.push(y,ht,Xt,V,Ee.z,St,D)}}else xt.visible&&w.push(y,ht,xt,V,Ee.z,null,D)}}}let dt=y.children;for(let yt=0,ht=dt.length;yt<ht;yt++)v0(dt[yt],D,V,O)}function gc(y,D,V,O){let{opaque:z,transmissive:dt,transparent:yt}=y;T.setupLightsView(V),ve===!0&&$.setGlobalState(A.clippingPlanes,V),O&&ft.viewport(Q.copy(O)),z.length>0&&Wr(z,D,V),dt.length>0&&Wr(dt,D,V),yt.length>0&&Wr(yt,D,V),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function _c(y,D,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let St=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new Be(1,1,{generateMipmaps:!0,type:St?$e:Ye,minFilter:$n,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let dt=T.state.transmissionRenderTarget[O.id],yt=O.viewport||Q;dt.setSize(yt.z*A.transmissionResolutionScale,yt.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),xt=A.getActiveCubeFace(),Et=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(Y),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),cn&&I.render(V);let Bt=A.toneMapping;A.toneMapping=an;let Wt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),ve===!0&&$.setGlobalState(A.clippingPlanes,O),Wr(y,V,O),Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt),le.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Xt=0,ge=D.length;Xt<ge;Xt++){let se=D[Xt],{object:ie,geometry:Ne,material:bt,group:He}=se;if(bt.side===rn&&ie.layers.test(O.layers)){let jt=bt.side;bt.side=Ce,bt.needsUpdate=!0,xc(ie,V,O,Ne,bt,He),bt.side=jt,bt.needsUpdate=!0,St=!0}}St===!0&&(Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt))}A.setRenderTarget(ht,xt,Et),A.setClearColor(Y,pt),Wt!==void 0&&(O.viewport=Wt),A.toneMapping=Bt}function Wr(y,D,V){let O=D.isScene===!0?D.overrideMaterial:null;for(let z=0,dt=y.length;z<dt;z++){let yt=y[z],{object:ht,geometry:xt,group:Et}=yt,Bt=yt.material;Bt.allowOverride===!0&&O!==null&&(Bt=O),ht.layers.test(V.layers)&&xc(ht,D,V,xt,Bt,Et)}}function xc(y,D,V,O,z,dt){U!==null&&z.isNodeMaterial&&U.setObject(y,z),y.onBeforeRender(A,D,V,O,z,dt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(A,D,V,O,y,dt),z.transparent===!0&&z.side===rn&&z.forceSinglePass===!1?(z.side=Ce,z.needsUpdate=!0,A.renderBufferDirect(V,D,O,z,y,dt),z.side=Dn,z.needsUpdate=!0,A.renderBufferDirect(V,D,O,z,y,dt),z.side=rn):A.renderBufferDirect(V,D,O,z,y,dt),y.onAfterRender(A,D,V,O,z,dt)}function vc(y){let D=0;for(let V of y)V.texture!==null&&D++;return D}function zs(y,D,V){D.isScene!==!0&&(D=ln);let O=Pt.get(y),z=T.state.lights,dt=T.state.shadowsArray,yt=z.state.version,ht=j.getParameters(y,z.state,dt,D,V,T.state.lightProbeGridArray),xt=j.getProgramCacheKey(ht),Et=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;let Bt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=R.get(y.envMap||O.environment,Bt),O.envMapRotation=O.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Et===void 0&&(y.addEventListener("dispose",ee),Et=new Map,O.programs=Et,O.programVariants=new Map);let Wt=Et.get(xt);if(Wt!==void 0){if(O.currentProgram===Wt&&O.lightsStateVersion===yt)return Mc(y,ht),Wt}else ht.uniforms=j.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,V,ht),y.onBeforeCompile(ht,A),Wt=j.acquireProgram(ht,xt),Et.set(xt,Wt),O.uniforms=ht.uniforms;let St=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=$.uniform),Mc(y,ht),O.needsLights=Su(y),O.lightsStateVersion=yt,O.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.sunLights.value=z.state.sun,St.sunLightShadows.value=z.state.sunShadow,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.sunShadowMatrix.value=z.state.sunShadowMatrix,St.sunShadowCascade.value=z.state.sunShadowCascade,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=vc(T.state.lightProbeGridArray),O.currentProgram=Wt,O.uniformsList=null,Wt}function vu(y,D,V,O,z){let dt=Pt.get(y),yt=dt.currentProgram.id+","+O+","+z,ht=dt.programVariants.get(yt);return ht===void 0?(ht=zs(y,D,V),dt.programVariants.set(yt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=O,dt.toneMapping=z),ht}function yc(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Ls.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Mc(y,D){let V=Pt.get(y);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function yu(y,D,V,O,z){D.isScene!==!0&&(D=ln),Ot.resetTextureUnits();let dt=D.fog,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,ht=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:qt.workingColorSpace,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Et=R.get(O.envMap||yt,xt),Bt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!V.morphAttributes.position,Xt=!!V.morphAttributes.normal,ge=!!V.morphAttributes.color,se=an;O.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(se=A.toneMapping);let ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ne=ie!==void 0?ie.length:0,bt=Pt.get(O),He=T.state.lights;if(ve===!0&&(qe===!0||y!==K)){let fe=y===K&&O.id===W;$.setState(O,y,fe)}let jt=!1,Ei=!1;O.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==He.state.version||z.isBatchedMesh&&bt.batching===!1||!z.isBatchedMesh&&bt.batching===!0||z.isBatchedMesh&&bt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&bt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&bt.instancing===!1||!z.isInstancedMesh&&bt.instancing===!0||z.isSkinnedMesh&&bt.skinning===!1||!z.isSkinnedMesh&&bt.skinning===!0||z.isInstancedMesh&&bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&bt.instancingMorph===!1&&z.morphTexture!==null||bt.envMap!==Et||O.fog===!0&&bt.fog!==dt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==$.numPlanes||bt.numIntersection!==$.numIntersection)||bt.vertexAlphas!==Bt||bt.vertexTangents!==Wt||bt.morphTargets!==St||bt.morphNormals!==Xt||bt.morphColors!==ge||bt.morphTargetsCount!==Ne||bt.numLightProbeGrids!==vc(T.state.lightProbeGridArray)?jt=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==se)&&(Ei=!0):(jt=!0,bt.__version=O.version);let Ue=bt.currentProgram;(jt===!0||Ei===!0)&&(Ue=Ei===!0?vu(O,D,z,ht,se):zs(O,D,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Ue,bt));let Xr=!1,ai=!1,Ti=!1,Jt=Ue.getUniforms(),Le=bt.uniforms;if(ft.useProgram(Ue.program)&&(Xr=!0,ai=!0,Ti=!0),O.id!==W&&(W=O.id,ai=!0),Xr||K!==y){ft.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Jt.setValue(F,"projectionMatrix",y.projectionMatrix),Jt.setValue(F,"viewMatrix",y.matrixWorldInverse);let we=Jt.map.cameraPosition;we!==void 0&&we.setValue(F,Rn.setFromMatrixPosition(y.matrixWorld)),ce.logarithmicDepthBuffer&&Jt.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Jt.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,ai=!0,Ti=!0)}if(bt.needsLights&&(He.state.sunShadowMap.length>0&&Jt.setValue(F,"sunShadowMap",He.state.sunShadowMap,Ot),He.state.directionalShadowMap.length>0&&Jt.setValue(F,"directionalShadowMap",He.state.directionalShadowMap,Ot),He.state.spotShadowMap.length>0&&Jt.setValue(F,"spotShadowMap",He.state.spotShadowMap,Ot),He.state.pointShadowMap.length>0&&Jt.setValue(F,"pointShadowMap",He.state.pointShadowMap,Ot)),z.isSkinnedMesh){Jt.setOptional(F,z,"bindMatrix"),Jt.setOptional(F,z,"bindMatrixInverse");let fe=z.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),Jt.setValue(F,"boneTexture",fe.boneTexture,Ot))}z.isBatchedMesh&&(Jt.setOptional(F,z,"batchingTexture"),Jt.setValue(F,"batchingTexture",z._matricesTexture,Ot),Jt.setOptional(F,z,"batchingIdTexture"),Jt.setValue(F,"batchingIdTexture",z._indirectTexture,Ot),Jt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Jt.setValue(F,"batchingColorTexture",z._colorsTexture,Ot));let xn=V.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&J.update(z,V,Ue),(ai||bt.receiveShadow!==z.receiveShadow)&&(bt.receiveShadow=z.receiveShadow,Jt.setValue(F,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(Le.envMapIntensity.value=D.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=X5()),ai){if(Jt.setValue(F,"toneMappingExposure",A.toneMappingExposure),bt.needsLights&&Mu(Le,Ti),dt&&O.fog===!0&&at.refreshFogUniforms(Le,dt),at.refreshMaterialUniforms(Le,O,mt,Tt,T.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let fe=S,we=0;for(let Bn of T.state.lightProbeGridArray)Bn.texture!==null&&(fe.textures[we]=Bn.texture,fe.min[we]=Bn.boundingBox.min,fe.max[we]=Bn.boundingBox.max,fe.resolution[we]=Bn.resolution,we++);for(let Bn in fe)fe[Bn].length=we;Le.probesSH.value=fe.textures,Le.probesMin.value=fe.min,Le.probesMax.value=fe.max,Le.probesResolution.value=fe.resolution}Ls.upload(F,yc(bt),Le,Ot)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ls.upload(F,yc(bt),Le,Ot),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Jt.setValue(F,"center",z.center),Jt.setValue(F,"modelViewMatrix",z.modelViewMatrix),Jt.setValue(F,"normalMatrix",z.normalMatrix),Jt.setValue(F,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let fe=O.uniformsGroups;for(let we=0,Bn=fe.length;we<Bn;we++){let bc=fe[we];wt.update(bc,Ue),wt.bind(bc,Ue)}}return Ue}function Mu(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Su(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,D,V){let O=Pt.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pt.get(y.texture).__webglTexture=D,Pt.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let V=Pt.get(y);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,V=0){tt=y,X=D,H=V;let O=null,z=!1,dt=!1;if(y){let ht=Pt.get(y);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),Q.copy(y.viewport),Mt.copy(y.scissor),Nt=y.scissorTest,ft.viewport(Q),ft.scissor(Mt),ft.setScissorTest(Nt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(ht.__hasExternalTextures)Ot.rebindTextures(y,Pt.get(y.texture).__webglTexture,Pt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Bt=y.depthTexture;if(ht.__boundDepthTexture!==Bt){if(Bt!==null&&Pt.has(Bt)&&(y.width!==Bt.image.width||y.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let xt=y.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Et=Pt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?O=Et[D][V]:O=Et[D],z=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?O=Pt.get(y).__webglMultisampledFramebuffer:Array.isArray(Et)?O=Et[V]:O=Et,Q.copy(y.viewport),Mt.copy(y.scissor),Nt=y.scissorTest}else Q.copy(Lt).multiplyScalar(mt).floor(),Mt.copy(te).multiplyScalar(mt).floor(),Nt=ne;if(V!==0&&(O=k),ft.bindFramebuffer(F.FRAMEBUFFER,O)&&ft.drawBuffers(y,O),ft.viewport(Q),ft.scissor(Mt),ft.setScissorTest(Nt),z){let ht=Pt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,V)}else if(dt){let ht=D;for(let xt=0;xt<y.textures.length;xt++){let Et=Pt.get(y.textures[xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xt,Et.__webglTexture,V,ht)}}else if(y!==null&&V!==0){let ht=Pt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,V)}W=-1};function Sc(y){let D=Pt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=ce.textureFormatReadable(y.format),D.__typeReadable=ce.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,V,O,z,dt,yt,ht=0){if(!(y&&y.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt],Array.isArray(xt)&&(xt=xt[0])),xt){ft.bindFramebuffer(F.FRAMEBUFFER,xt);try{let Et=y.textures[ht],Bt=Et.format,Wt=Et.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let St=Sc(Et);if(St.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-O&&V>=0&&V<=y.height-z&&F.readPixels(D,V,O,z,st.convert(Bt),st.convert(Wt),dt)}finally{let Et=tt!==null?Pt.get(tt).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(y,D,V,O,z,dt,yt,ht=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt],Array.isArray(xt)&&(xt=xt[0])),xt)if(D>=0&&D<=y.width-O&&V>=0&&V<=y.height-z){ft.bindFramebuffer(F.FRAMEBUFFER,xt);let Et=y.textures[ht],Bt=Et.format,Wt=Et.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let St=Sc(Et);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(D,V,O,z,st.convert(Bt),st.convert(Wt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ge=tt!==null?Pt.get(tt).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,ge);let se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await F1(F,se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Xt),F.deleteSync(se),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,V=0){let O=Math.pow(2,-V),z=Math.floor(y.image.width*O),dt=Math.floor(y.image.height*O),yt=D!==null?D.x:0,ht=D!==null?D.y:0;Ot.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,yt,ht,z,dt),ft.unbindTexture()},this.copyTextureToTexture=function(y,D,V=null,O=null,z=0,dt=0){let yt,ht,xt,Et,Bt,Wt,St,Xt,ge,se=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(V!==null)yt=V.max.x-V.min.x,ht=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Et=V.min.x,Bt=V.min.y,Wt=V.isBox3?V.min.z:0;else{let Jt=Math.pow(2,-z);yt=Math.floor(se.width*Jt),ht=Math.floor(se.height*Jt),y.isDataArrayTexture?xt=se.depth:y.isData3DTexture?xt=Math.floor(se.depth*Jt):xt=1,Et=0,Bt=0,Wt=0}O!==null?(St=O.x,Xt=O.y,ge=O.z):(St=0,Xt=0,ge=0);let ie=st.convert(D.format),Ne=st.convert(D.type),bt;D.isData3DTexture?(Ot.setTexture3D(D,0),bt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),bt=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),bt=F.TEXTURE_2D),ft.activeTexture(F.TEXTURE0),ft.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let He=ft.getParameter(F.UNPACK_ROW_LENGTH),jt=ft.getParameter(F.UNPACK_IMAGE_HEIGHT),Ei=ft.getParameter(F.UNPACK_SKIP_PIXELS),Ue=ft.getParameter(F.UNPACK_SKIP_ROWS),Xr=ft.getParameter(F.UNPACK_SKIP_IMAGES);ft.pixelStorei(F.UNPACK_ROW_LENGTH,se.width),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se.height),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),ft.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,Wt);let ai=y.isDataArrayTexture||y.isData3DTexture,Ti=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Jt=Pt.get(y),Le=Pt.get(D),xn=Pt.get(Jt.__renderTarget),fe=Pt.get(Le.__renderTarget);ft.bindFramebuffer(F.READ_FRAMEBUFFER,xn.__webglFramebuffer),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let we=0;we<xt;we++)ai&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(y).__webglTexture,z,Wt+we),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(D).__webglTexture,dt,ge+we)),F.blitFramebuffer(Et,Bt,Et+yt,Bt+ht,St,Xt,St+yt,Xt+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Pt.has(y)){let Jt=Pt.get(y),Le=Pt.get(D);ft.bindFramebuffer(F.READ_FRAMEBUFFER,P),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let xn=0;xn<xt;xn++)ai?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,z,Wt+xn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,z),Ti?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.__webglTexture,dt,ge+xn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Le.__webglTexture,dt),z!==0?F.blitFramebuffer(Et,Bt,Et+yt,Bt+ht,St,Xt,St+yt,Xt+ht,F.COLOR_BUFFER_BIT,F.NEAREST):Ti?F.copyTexSubImage3D(bt,dt,St,Xt,ge+xn,Et,Bt,yt,ht):F.copyTexSubImage2D(bt,dt,St,Xt,Et,Bt,yt,ht);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ti?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(bt,dt,St,Xt,ge,yt,ht,xt,ie,Ne,se.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,dt,St,Xt,ge,yt,ht,xt,ie,se.data):F.texSubImage3D(bt,dt,St,Xt,ge,yt,ht,xt,ie,Ne,se):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,St,Xt,yt,ht,ie,Ne,se.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,St,Xt,se.width,se.height,ie,se.data):F.texSubImage2D(F.TEXTURE_2D,dt,St,Xt,yt,ht,ie,Ne,se);ft.pixelStorei(F.UNPACK_ROW_LENGTH,He),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,Ei),ft.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,Xr),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(bt),ft.unbindTexture()},this.initRenderTarget=function(y){Pt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),ft.unbindTexture()},this.resetState=function(){X=0,H=0,tt=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var jn=new Float32Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,688e-14,3684e-17,2206e-22,914e-14,552e-16,4338e-22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7245e-13,3186e-14,3326e-17,2411e-12,2974e-13,4514e-15,3801e-12,9674e-13,1146e-13,4226e-12,1768e-12,1016e-12,3757e-12,2173e-12,4102e-12,3184e-12,2451e-12,9259e-12,2701e-12,2621e-12,1347e-11,2642e-12,3031e-12,1432e-11,3043e-12,3388e-12,1237e-11,2658e-12,2429e-12,8999e-12,1712e-12,1464e-12,4879e-12,7524e-13,6992e-13,1219e-12,5331e-13,251e-12,4456e-14,6989e-14,441e-14,4329e-18,0,0,0,0,0,0,0,0,0,1091e-12,1324e-13,2128e-15,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1199e-11,5323e-13,6295e-16,4006e-11,5223e-12,8669e-14,6431e-11,1811e-11,221e-11,7545e-11,3612e-11,1961e-11,7146e-11,4863e-11,8009e-11,64e-9,5535e-11,1869e-10,5883e-11,6057e-11,2948e-10,6296e-11,7641e-11,359e-9,742e-10,1011e-10,3657e-10,7707e-11,1133e-10,3259e-10,6636e-11,1014e-10,2626e-10,4717e-11,7227e-11,1945e-10,3233e-11,5029e-11,1352e-10,2051e-11,3252e-11,8836e-11,1282e-11,196e-10,5409e-11,6787e-12,9744e-12,2855e-11,3035e-12,3553e-12,1129e-11,2961e-11,4204e-12,1653e-12,2118e-13,6521e-14,2231e-14,2123e-13,6588e-14,2269e-14,2131e-13,6758e-14,2359e-14,2133e-13,6963e-14,2429e-14,2095e-13,7152e-14,2404e-14,2022e-13,7253e-14,2217e-14,1905e-13,713e-13,1827e-14,1633e-13,6618e-14,1283e-14,1551e-13,5597e-14,7194e-15,1327e-13,3943e-14,2956e-15,1031e-13,2297e-14,794e-15,6988e-14,1022e-14,1159e-16,3523e-14,2769e-15,6554e-18,0,0,0,1272e-10,5078e-12,5957e-15,4177e-10,5007e-11,8347e-13,6668e-10,1754e-10,2165e-11,7887e-10,3579e-10,1957e-10,7481e-10,4915e-10,8137e-10,6711e-10,5699e-10,1934e-9,6294e-10,6297e-10,3099e-9,6818e-10,7949e-10,3823e-9,7885e-10,1051e-9,3933e-9,8091e-10,1193e-9,353e-8,7023e-10,1098e-9,2859e-9,5034e-10,8054e-10,2142e-9,3463e-10,5683e-10,1526e-9,2297e-10,3855e-10,1041e-9,148e-9,2526e-10,6812e-10,9218e-11,1596e-10,4263e-10,5427e-11,9482e-11,2533e-10,3788e-10,9087e-11,1407e-10,2642e-11,1781e-11,1467e-11,2673e-11,1816e-11,1527e-11,276e-10,192e-10,1709e-11,2896e-11,2084e-11,2007e-11,2999e-11,2261e-11,2428e-11,3082e-11,2455e-11,2987e-11,3135e-11,2653e-11,3686e-11,314e-10,2823e-11,4504e-11,3092e-11,2947e-11,5396e-11,2996e-11,3009e-11,6279e-11,2818e-11,2973e-11,7059e-11,2603e-11,2862e-11,7622e-11,2368e-11,2693e-11,788e-10,2128e-11,2484e-11,7788e-11,9107e-10,5652e-11,7365e-11,3054e-9,3522e-10,7157e-11,4924e-9,1176e-9,1877e-10,5732e-9,2343e-9,1245e-9,5231e-9,3123e-9,5108e-9,4605e-9,3607e-9,1229e-8,4202e-9,3999e-9,1995e-8,4446e-9,5072e-9,2485e-8,5005e-9,6766e-9,2568e-8,5164e-9,7732e-9,2302e-8,4405e-9,7098e-9,1851e-8,3074e-9,5155e-9,1365e-8,2059e-9,3546e-9,9494e-9,1314e-9,2347e-9,6281e-9,8078e-10,1479e-9,3951e-9,4798e-10,8962e-10,2365e-9,2712e-10,5167e-10,1346e-9,3899e-9,6166e-10,7299e-10,6656e-10,4574e-10,4453e-10,6741e-10,4663e-10,4609e-10,6976e-10,4921e-10,5071e-10,7361e-10,5333e-10,5817e-10,7674e-10,5789e-10,6853e-10,7951e-10,6308e-10,8227e-10,817e-9,6868e-10,9953e-10,828e-9,7406e-10,1202e-9,8257e-10,7868e-10,1435e-9,8158e-10,8208e-10,1682e-9,7847e-10,8289e-10,1923e-9,7446e-10,8216e-10,2129e-9,6973e-10,7985e-10,2275e-9,6444e-10,7636e-10,234e-8,5708e-9,9073e-10,2316e-9,1763e-8,2556e-9,2235e-9,284e-7,7214e-9,2613e-9,3331e-8,1377e-8,7095e-9,3071e-8,1794e-8,2412e-8,2626e-8,1974e-8,5619e-8,223e-7,203e-7,9039e-8,2146e-8,2395e-8,1117e-7,2188e-8,2968e-8,1137e-7,2059e-8,3236e-8,9946e-8,1656e-8,287e-7,7704e-8,1112e-8,2021e-8,5396e-8,6985e-9,1323e-8,3504e-8,4147e-9,8117e-9,2125e-8,2347e-9,4694e-9,1208e-8,1258e-9,2552e-9,6443e-9,6434e-10,1307e-9,3241e-9,2426e-8,2927e-9,156e-8,1093e-8,7655e-9,9869e-9,1106e-8,7776e-9,1013e-8,1141e-8,8124e-9,1087e-8,1205e-8,8688e-9,1202e-8,1257e-8,9301e-9,1354e-8,1306e-8,1001e-8,1549e-8,1349e-8,108e-7,1787e-8,1371e-8,1159e-8,2067e-8,1388e-8,1229e-8,2382e-8,1391e-8,1286e-8,272e-7,1356e-8,1316e-8,3065e-8,1292e-8,1324e-8,3385e-8,1243e-8,1314e-8,3647e-8,1173e-8,1287e-8,3822e-8,4538e-8,1357e-8,3887e-8,1022e-7,2205e-8,3855e-8,1403e-7,4584e-8,3949e-8,1582e-7,7918e-8,5699e-8,1446e-7,1002e-7,125e-6,1175e-7,1043e-7,2484e-7,9168e-8,9899e-8,3666e-7,7506e-8,9814e-8,4163e-7,6619e-8,1027e-7,3847e-7,5604e-8,979e-7,301e-6,4321e-8,7956e-8,2073e-7,2988e-8,529e-7,1304e-7,2195e-8,3362e-8,7922e-8,2012e-8,2283e-8,5047e-8,2555e-8,1976e-8,3857e-8,4148e-8,2458e-8,4042e-8,8548e-8,4253e-8,5821e-8,2776e-7,1119e-7,1071e-7,1643e-7,1129e-7,1566e-7,1658e-7,1143e-7,16e-5,17e-5,1185e-7,1694e-7,1789e-7,1254e-7,1832e-7,1863e-7,1328e-7,2006e-7,1949e-7,1414e-7,222e-6,2043e-7,151e-6,2471e-7,2136e-7,1613e-7,2757e-7,2189e-7,1718e-7,3073e-7,2292e-7,1818e-7,3412e-7,2325e-7,1895e-7,3771e-7,238e-6,1964e-7,4137e-7,2537e-7,2028e-7,4491e-7,3645e-7,2174e-7,4817e-7,.001213,2948e-7,5114e-7,8396e-7,3755e-7,5487e-7,7165e-7,4791e-7,6359e-7,6125e-7,539e-6,8505e-7,4906e-7,5189e-7,.001179,3968e-7,4644e-7,.001433,3405e-7,4179e-7,.001454,3185e-7,4033e-7,.00128,302e-6,3846e-7,.001033,2853e-7,3452e-7,8093e-7,2727e-7,298e-6,6544e-7,277e-6,2695e-7,5718e-7,2977e-7,269e-6,5489e-7,3349e-7,2903e-7,5715e-7,3902e-7,3324e-7,6353e-7,4464e-7,3932e-7,7466e-7,5511e-7,4796e-7,9041e-7,753e-6,6129e-7,.001077,.001307,9671e-7,.001064,.001319,98e-5,.001086,.001371,.00102,.001149,.00146,.001084,.001241,.001602,.001163,.001357,.00176,.001264,.001501,.001923,.00139,.001671,.002092,.001534,.001872,.002222,.001683,.002109,.002334,.001829,.002385,.002417,.001945,.002712,.002494,.002022,.003071,.00262,.002083,.003424,.002925,.002157,.003716,.003721,.002241,.0039,.0024,.002107,.004001,.002015,.002052,.004065,.00179,.001989,.004138,.00158,.001843,.00417,.001428,.001689,.004047,.001329,.001562,.003738,.001269,.001476,.003342,.001228,.001405,.002973,.0012,.00134,.002694,.001192,.001293,.00252,.001227,.001281,.002438,.001285,.00131,.002438,.001283,.001357,.00252,.001271,.001382,.002683,.001297,.001418,.002786,.001393,.001503,.002803,.001575,.001615,.002827,.003868,.003631,.003493,.003962,.003709,.003578,.004219,.003929,.003821,.004703,.004288,.00418,.005012,.004617,.004642,.00526,.00495,.005214,.005426,.005253,.005885,.005526,.005515,.006632,.005585,.005713,.00741,.005608,.00581,.008127,.005586,.005837,.008755,.005546,.005786,.009195,.005524,.005686,.009408,.005597,.005551,.009403,.006123,.005387,.009217,.004504,.004952,.008973,.003935,.004635,.008711,.003564,.004331,.008451,.003272,.004029,.008147,.003066,.003765,.007719,.002931,.003561,.007171,.002837,.003413,.006629,.002764,.003287,.006179,.002703,.003184,.005857,.002665,.003109,.005654,.002728,.003084,.005535,.002724,.003099,.005492,.002643,.003086,.00552,.002572,.003029,.005537,.002563,.002998,.005425,.002629,.003028,.005281,.002772,.003077,.005199,.006697,.007082,.007414,.006818,.007227,.007622,.007142,.007622,.008194,.00775,.008232,.008983,.008068,.008702,.00991,.0083,.009139,.01095,.008433,.009493,.01203,.008493,.009751,.01307,.00852,.009896,.01397,.008555,.00989,.01461,.008428,.009765,.015,.008246,.009527,.0151,.008076,.009235,.01492,.008,.008892,.01455,.008337,.008487,.01402,.006687,.0078,.01347,.006028,.007272,.01291,.005586,.006818,.01237,.005249,.006405,.01185,.005029,.006062,.01126,.004925,.005819,.01061,.004801,.005656,.01004,.004648,.005497,.009607,.004521,.005337,.009316,.004462,.005219,.00906,.00454,.005182,.008785,.004499,.005164,.008587,.00436,.005075,.008494,.004247,.004938,.008391,.004213,.004858,.008174,.004263,.004853,.00796,.004375,.004869,.007822,.009572,.0106,.01173,.009686,.01077,.01205,.009991,.01125,.01292,.0106,.01199,.01404,.01088,.01251,.01528,.01106,.01296,.01657,.01114,.01329,.01779,.01114,.01347,.01884,.01111,.01351,.0196,.01113,.01339,.01997,.01092,.01312,.02005,.01065,.01274,.01979,.01037,.01229,.01929,.01015,.01177,.01862,.01029,.01118,.01782,.008798,.01037,.01704,.008096,.009696,.01628,.007598,.009134,.01559,.007221,.008641,.01495,.007002,.008263,.01428,.006931,.008013,.01359,.00676,.007838,.01302,.006557,.007642,.0126,.006392,.007432,.01227,.006311,.007275,.0119,.006386,.007215,.01152,.00631,.007163,.01127,.006141,.007037,.01113,.006012,.006872,.01098,.005973,.006777,.01073,.006022,.006764,.01049,.00613,.006769,.01033,.01246,.014,.0159,.01255,.01418,.01629,.0128,.01467,.01735,.01336,.01544,.01867,.01355,.01593,.02006,.01366,.01633,.02145,.01367,.01659,.02267,.01362,.01669,.02362,.01355,.01664,.02419,.01354,.01642,.02429,.01327,.01605,.02409,.01291,.01555,.02355,.01254,.01497,.02279,.01222,.01431,.02189,.01222,.01361,.0209,.0109,.01272,.01996,.01017,.01194,.01907,.009622,.0113,.01828,.009211,.01075,.01756,.008982,.01034,.01684,.008927,.01009,.01612,.008723,.009896,.01553,.008475,.009661,.01509,.008285,.009416,.01472,.008183,.009229,.0143,.00825,.009154,.01387,.008149,.009081,.01358,.007962,.008936,.01343,.007817,.00875,.01326,.007771,.008647,.01298,.007816,.008631,.01273,.007916,.008635,.01258,.0152,.01717,.01982,.01527,.01734,.02027,.01546,.01781,.02143,.01593,.01855,.02284,.01604,.01897,.02429,.01608,.01931,.02568,.01604,.0195,.02685,.01593,.01953,.02766,.01582,.0194,.02805,.01577,.0191,.02791,.01545,.01863,.02747,.01503,.01803,.0267,.01458,.01735,.02573,.01419,.0166,.02466,.01408,.01581,.02352,.0129,.01485,.02246,.01214,.014,.02148,.01155,.01329,.02061,.01111,.01269,.01984,.01087,.01226,.01908,.01082,.012,.01833,.01059,.01179,.01772,.01032,.01153,.01726,.01011,.01126,.01685,.00999,.01105,.01639,.01005,.01096,.01593,.009932,.01088,.01564,.009729,.01072,.01547,.00957,.01052,.01528,.009517,.0104,.01499,.009557,.01039,.01473,.009648,.01039,.01457,.01788,.02021,.02354,.01792,.02037,.02401,.01805,.02079,.02522,.01843,.02148,.02666,.01847,.02183,.02811,.01844,.0221,.02946,.01834,.02221,.03054,.01819,.02217,.03121,.01803,.02196,.03141,.01794,.02158,.03106,.01757,.02103,.03041,.0171,.02035,.02946,.0166,.01958,.02832,.01614,.01875,.02711,.01593,.01788,.02585,.01485,.01687,.02469,.01407,.01595,.02363,.01345,.01519,.0227,.01298,.01455,.02188,.01272,.01409,.0211,.01266,.01382,.02032,.01241,.01359,.0197,.01212,.01332,.01922,.01189,.01302,.01879,.01177,.0128,.0183,.01181,.0127,.01782,.01168,.01261,.01751,.01147,.01243,.01733,.01129,.01221,.01713,.01123,.01209,.01682,.01127,.01207,.01655,.01135,.01207,.01639,.02049,.02314,.02708,.02052,.02328,.02755,.02059,.02366,.02879,.02089,.02428,.03022,.02086,.02457,.03163,.02078,.02476,.03291,.02063,.0248,.03388,.02042,.02468,.0344,.02022,.0244,.03443,.02009,.02394,.03389,.01967,.02331,.03306,.01915,.02255,.03194,.0186,.02171,.03066,.01808,.0208,.02933,.01779,.01987,.02797,.01678,.01882,.02674,.01597,.01783,.02561,.01532,.01702,.02463,.01482,.01634,.02378,.01455,.01587,.02296,.01448,.01558,.02217,.01421,.01534,.02153,.01391,.01505,.02104,.01366,.01473,.02059,.01353,.0145,.02008,.01356,.01439,.01958,.01342,.01429,.01926,.01319,.0141,.01907,.01301,.01386,.01885,.01294,.01373,.01853,.01296,.01371,.01825,.01303,.0137,.01808,.02304,.02596,.03046,.02305,.02609,.03094,.02308,.02643,.03217,.02331,.02699,.03357,.02323,.02721,.03493,.02309,.02733,.03613,.02289,.02731,.03697,.02264,.02711,.03735,.0224,.02675,.03721,.02222,.02622,.0365,.02176,.02552,.0355,.02119,.02468,.03424,.0206,.02377,.03283,.02002,.02279,.03139,.01966,.0218,.02995,.0187,.0207,.02865,.01786,.01967,.02747,.01717,.0188,.02645,.01665,.01809,.02556,.01636,.0176,.02472,.01627,.0173,.02391,.016,.01705,.02326,.01568,.01675,.02276,.01543,.01641,.02229,.01528,.01617,.02177,.0153,.01605,.02126,.01515,.01594,.02092,.0149,.01574,.02073,.01471,.01549,.02049,.01463,.01535,.02015,.01465,.01531,.01986,.0147,.0153,.01968,.02553,.02871,.03371,.02553,.02882,.03419,.02552,.02913,.03541,.0257,.02963,.03676,.02557,.02979,.03805,.02539,.02984,.03916,.02515,.02974,.03988,.02485,.02947,.04011,.02456,.02903,.03981,.02433,.02843,.03893,.02383,.02766,.03779,.02323,.02675,.03639,.02259,.02578,.03487,.02197,.02474,.03334,.02153,.02368,.03182,.0206,.02255,.03046,.01973,.02146,.02923,.01901,.02055,.02817,.01846,.01981,.02726,.01816,.0193,.0264,.01806,.01899,.02557,.01777,.01873,.02492,.01744,.01841,.02441,.01718,.01807,.02393,.01702,.01781,.02339,.01703,.01769,.02286,.01687,.01756,.02252,.01661,.01735,.02232,.0164,.01709,.02207,.01632,.01694,.02172,.01632,.01689,.02141,.01636,.01687,.02122,.02799,.0314,.03687,.02798,.0315,.03734,.02795,.03177,.03854,.02807,.03221,.03983,.0279,.03231,.04104,.02768,.0323,.04204,.02739,.03213,.04264,.02705,.03177,.04272,.02671,.03127,.04227,.02644,.03059,.04123,.02589,.02975,.03995,.02525,.02878,.03843,.02457,.02774,.03681,.02391,.02665,.03519,.02341,.02554,.0336,.02248,.02436,.03219,.02158,.02322,.03092,.02083,.02227,.02983,.02027,.02151,.02889,.01995,.02098,.02801,.01983,.02066,.02718,.01954,.02039,.02652,.0192,.02006,.026,.01892,.01971,.02551,.01876,.01944,.02496,.01875,.0193,.02442,.01858,.01917,.02408,.01831,.01895,.02386,.01809,.01867,.0236,.018,.01851,.02323,.01799,.01846,.02292,.01801,.01842,.02271,.03045,.03406,.03997,.03042,.03415,.04043,.03036,.03438,.04159,.03043,.03476,.04281,.03022,.0348,.04393,.02996,.03471,.04482,.02963,.03447,.04528,.02924,.03404,.04522,.02886,.03346,.04461,.02853,.03271,.04343,.02795,.0318,.04202,.02727,.03077,.04038,.02655,.02968,.03866,.02584,.02853,.03697,.02529,.02736,.03532,.02436,.02614,.03385,.02343,.02496,.03255,.02265,.02397,.03143,.02207,.02318,.03047,.02173,.02263,.02958,.0216,.02231,.02873,.0213,.02203,.02807,.02095,.02169,.02755,.02066,.02133,.02705,.02049,.02105,.02649,.02047,.0209,.02595,.02029,.02077,.02559,.02001,.02053,.02537,.01978,.02024,.0251,.01967,.02007,.02471,.01966,.02001,.02439,.01966,.01997,.02417,.03289,.0367,.04302,.03286,.03677,.04346,.03277,.03696,.04458,.03278,.03728,.04571,.03254,.03725,.04674,.03223,.0371,.0475,.03185,.03677,.04783,.03142,.03627,.04761,.03099,.03561,.04686,.03061,.03479,.04554,.02999,.03382,.044,.02927,.03273,.04226,.02852,.03158,.04045,.02777,.03038,.03869,.02716,.02916,.03698,.02622,.0279,.03547,.02527,.02667,.03413,.02446,.02566,.03298,.02386,.02484,.032,.0235,.02427,.0311,.02336,.02394,.03025,.02305,.02366,.02958,.02269,.02331,.02906,.0224,.02293,.02855,.02222,.02265,.02799,.02218,.02249,.02744,.02199,.02235,.02708,.0217,.0221,.02685,.02146,.0218,.02656,.02135,.02162,.02617,.02132,.02154,.02583,.0213,.02149,.0256,.03533,.03932,.04602,.03529,.03937,.04645,.03517,.03952,.04751,.03512,.03976,.04855,.03484,.03967,.04947,.03449,.03945,.05011,.03407,.03905,.05029,.0336,.03846,.04993,.03311,.03773,.04902,.03268,.03684,.04757,.03203,.03581,.04591,.03127,.03466,.04407,.03049,.03346,.04218,.0297,.0322,.04035,.02903,.03093,.03859,.02808,.02964,.03704,.02709,.02837,.03566,.02627,.02732,.0345,.02564,.02648,.0335,.02527,.0259,.03259,.02511,.02555,.03174,.02479,.02527,.03107,.02443,.02491,.03054,.02413,.02453,.03003,.02394,.02424,.02946,.02389,.02407,.0289,.02369,.02392,.02854,.02339,.02366,.0283,.02313,.02335,.028,.02301,.02316,.02759,.02297,.02307,.02724,.02294,.02301,.027,.03775,.04191,.04898,.0377,.04195,.04938,.03756,.04205,.05038,.03745,.04222,.05132,.03713,.04207,.05213,.03674,.04177,.05264,.03628,.04129,.05268,.03576,.04063,.05217,.03523,.03982,.05112,.03474,.03886,.04953,.03405,.03777,.04776,.03326,.03657,.04582,.03244,.03531,.04385,.03161,.03401,.04196,.03089,.03269,.04015,.02993,.03135,.03857,.02891,.03005,.03716,.02806,.02897,.03598,.02742,.0281,.03496,.02703,.02751,.03405,.02685,.02716,.03319,.02653,.02687,.03252,.02616,.0265,.03199,.02586,.02612,.03148,.02566,.02582,.03091,.02559,.02564,.03034,.02539,.02549,.02997,.02507,.02522,.02973,.02481,.02489,.02942,.02468,.02469,.029,.02462,.02459,.02863,.02457,.02452,.02839,.04017,.04447,.0519,.0401,.0445,.05228,.03993,.04456,.05321,.03977,.04466,.05405,.03941,.04444,.05474,.03898,.04407,.05511,.03848,.04351,.055,.03791,.04277,.05434,.03733,.04188,.05315,.03679,.04085,.05144,.03606,.03971,.04956,.03524,.03845,.04753,.03439,.03714,.04548,.03353,.03579,.04353,.03274,.03443,.04168,.03177,.03306,.04006,.03073,.03172,.03863,.02985,.0306,.03742,.02919,.02972,.0364,.02879,.02911,.03548,.02859,.02875,.03462,.02826,.02846,.03395,.02789,.02809,.03342,.02758,.02769,.03291,.02738,.02739,.03233,.0273,.02721,.03177,.02708,.02704,.03139,.02675,.02677,.03114,.02648,.02643,.03083,.02634,.02622,.03039,.02627,.0261,.03001,.0262,.02602,.02976,.04257,.04703,.05479,.0425,.04704,.05514,.0423,.04705,.056,.04208,.04708,.05672,.04169,.04679,.05729,.04122,.04634,.05752,.04066,.04571,.05726,.04005,.04489,.05646,.03942,.04392,.05513,.03882,.04282,.05329,.03807,.04162,.0513,.03721,.04031,.04918,.03633,.03895,.04707,.03543,.03756,.04506,.03459,.03615,.04317,.0336,.03474,.04152,.03253,.03337,.04006,.03163,.03223,.03884,.03095,.03132,.03781,.03053,.0307,.03688,.03032,.03033,.03603,.02999,.03004,.03536,.02961,.02966,.03483,.0293,.02927,.03432,.02909,.02895,.03374,.02899,.02876,.03317,.02877,.0286,.0328,.02843,.02831,.03254,.02814,.02795,.03222,.028,.02773,.03177,.02792,.02761,.03137,.02783,.02752,.03111,.04497,.04957,.05765,.04489,.04956,.05797,.04467,.04953,.05875,.04438,.04947,.05936,.04396,.04912,.0598,.04344,.04859,.05988,.04284,.04788,.05947,.04218,.04698,.05852,.04151,.04594,.05705,.04085,.04477,.05509,.04006,.04351,.053,.03917,.04215,.0508,.03826,.04075,.04862,.03732,.0393,.04656,.03644,.03785,.04463,.03542,.03641,.04295,.03433,.035,.04147,.03341,.03384,.04024,.03271,.03292,.03919,.03228,.03228,.03827,.03205,.03191,.03741,.03172,.03161,.03675,.03133,.03123,.03622,.03102,.03083,.03571,.0308,.03051,.03513,.03069,.03032,.03456,.03046,.03014,.03419,.03011,.02984,.03393,.02981,.02948,.03359,.02965,.02925,.03313,.02956,.02911,.03272,.02946,.02901,.03245,.04737,.05209,.06048,.04728,.05207,.06078,.04703,.05199,.06148,.04668,.05186,.06196,.04621,.05143,.06226,.04566,.05082,.0622,.04501,.05003,.06163,.04431,.04905,.06053,.04358,.04793,.05892,.04287,.04669,.05684,.04204,.04538,.05466,.04112,.04397,.05237,.04018,.04252,.05013,.03921,.04103,.04802,.03828,.03954,.04605,.03723,.03807,.04435,.03612,.03663,.04285,.03518,.03544,.0416,.03447,.0345,.04055,.03402,.03385,.03963,.03377,.03347,.03878,.03344,.03317,.03812,.03305,.03279,.0376,.03273,.03239,.03709,.03251,.03206,.03651,.03238,.03186,.03594,.03214,.03168,.03556,.03178,.03137,.0353,.03147,.031,.03496,.03131,.03075,.03448,.0312,.03061,.03406,.03108,.0305,.03377,.04978,.05462,.06331,.04967,.05458,.06357,.04939,.05444,.06418,.04898,.05422,.06453,.04847,.05372,.06469,.04786,.05304,.06447,.04717,.05216,.06375,.04642,.0511,.06249,.04564,.0499,.06075,.04487,.04859,.05856,.04401,.04723,.05627,.04307,.04577,.05391,.04209,.04427,.05161,.04109,.04275,.04946,.04011,.04122,.04745,.03904,.03971,.04572,.03791,.03824,.04421,.03695,.03703,.04295,.03622,.03607,.0419,.03575,.03542,.04097,.03549,.03503,.04013,.03515,.03472,.03947,.03476,.03434,.03896,.03444,.03394,.03845,.03422,.03361,.03788,.03407,.0334,.03731,.03383,.03321,.03693,.03345,.0329,.03666,.03313,.03251,.03631,.03296,.03226,.03582,.03284,.0321,.03539,.0327,.03198,.03509,.05223,.05718,.06616,.05211,.05712,.06638,.05178,.05692,.06689,.05129,.0566,.06709,.05073,.05601,.06709,.05007,.05523,.06671,.04933,.05427,.06582,.04853,.05312,.06441,.0477,.05185,.06253,.04686,.05047,.06023,.04597,.04905,.05785,.045,.04755,.05541,.04399,.04601,.05305,.04296,.04445,.05086,.04193,.04288,.04882,.04085,.04135,.04707,.03969,.03985,.04555,.03871,.03861,.04428,.03796,.03764,.04322,.03748,.03697,.04229,.0372,.03658,.04146,.03686,.03627,.04081,.03647,.03589,.0403,.03615,.03548,.03979,.03592,.03515,.03923,.03576,.03494,.03866,.03551,.03475,.03829,.03512,.03442,.03802,.03479,.03402,.03766,.03461,.03376,.03716,.03448,.03359,.03671,.03433,.03346,.0364,.05459,.05966,.0689,.05446,.05957,.06909,.0541,.05932,.06951,.05355,.05892,.06957,.05295,.05826,.06943,.05226,.0574,.06889,.05147,.05635,.06784,.05062,.05513,.06628,.04974,.05378,.06428,.04884,.05233,.06186,.04791,.05086,.05939,.04691,.04931,.05688,.04588,.04773,.05447,.04483,.04613,.05223,.04376,.04453,.05017,.04266,.04298,.0484,.04147,.04145,.04687,.04047,.04019,.04559,.03971,.0392,.04453,.0392,.03851,.04361,.03889,.03811,.04277,.03855,.0378,.04213,.03817,.03742,.04162,.03785,.03702,.04112,.03762,.03669,.04056,.03745,.03647,.04001,.03719,.03628,.03964,.0368,.03594,.03938,.03645,.03553,.03901,.03626,.03526,.0385,.03613,.03508,.03804,.03597,.03495,.03772]);var Y5={RG:6360,RT:6460,HR:8,HM:1.2,BR:[.0066,.013558,.03],BMS:.003996,BME:.0044,BO:[.0016,.001881,12e-5],G:.8,OBS:.05},{RG:Fn,RT:Qo,HR:Vl,HM:Wl,BR:t0,BMS:Gl,BME:wh,BO:Ah,G:kl,OBS:Xl}=Y5;function Z5(i,t,e,n){let s=i*e,r=i*i-n*n,a=s*s-r;return a<0?-1:-s+Math.sqrt(a)}function Rh(i,t,e,n,s,r){let a=i*n+t*s+e*r,o=i*i+t*t+e*e-Fn*Fn,l=a*a-o;return l<0?!1:-a-Math.sqrt(l)>0}function Ch(i,t,e,n,s,r,a){let o=i*n+t*s+e*r,l=i*i+t*t+e*e-Qo*Qo,h=(-o+Math.sqrt(Math.max(0,o*o-l)))/a,f=0,u=0,p=0;for(let _=0;_<a;_++){let M=(_+.5)*h,d=i+n*M,m=t+s*M,x=e+r*M,E=Math.sqrt(d*d+m*m+x*x)-Fn;f+=Math.exp(-E/Vl)*h,u+=Math.exp(-E/Wl)*h,p+=Math.max(0,1-Math.abs(E-25)/15)*h}return[f,u,p]}function $5(i,t,e){let n=Math.min(Math.max(Math.sqrt(Math.max(i,0)/100),0),1)*31,s=Math.min(Math.max((t+.5)/1.5,0),1)*31,r=Math.floor(n),a=Math.floor(s),o=Math.min(r+1,31),l=Math.min(a+1,31),c=n-r,h=s-a;for(let f=0;f<3;f++){let u=jn[(a*32+r)*3+f],p=jn[(a*32+o)*3+f],_=jn[(l*32+r)*3+f],M=jn[(l*32+o)*3+f];e[f]=(u*(1-c)+p*c)*(1-h)+(_*(1-c)+M*c)*h}return e}var Eh=[0,0,0],Fr=(i,t,e,n)=>Math.exp(-(t0[n]*i+wh*t+Ah[n]*e));function Ph(i){return 3/(16*Math.PI)*(1+i*i)}function Ih(i){let t=kl*kl;return 3/(8*Math.PI)*(1-t)*(1+i*i)/((2+t)*Math.pow(1+t-2*kl*i,1.5))}function Lh(i){let t=i*Math.PI/180,e=Math.cos(t),n=Math.sin(t),s=Fn+Xl;if(Rh(0,s,0,e,n,0)){if(i>-1.2){let l=Lh(0),c=Math.max(0,1+i/1.2);return l.map(h=>h*c)}return[0,0,0]}let[r,a,o]=Ch(0,s,0,e,n,0,48);return[Fr(r,a,o,0),Fr(r,a,o,1),Fr(r,a,o,2)]}function ti(i,t,e,n=32,s=10){let r=i*Math.PI/180,a=t*Math.PI/180,o=Math.cos(r)*Math.cos(a),l=Math.sin(r),c=Math.cos(r)*Math.sin(a),h=e*Math.PI/180,f=Math.cos(h),u=Math.sin(h),p=0,_=Fn+Xl,M=Z5(_,o,l,Qo);{let C=_*l,U=_*_-Fn*Fn,k=C*C-U;if(k>0){let P=-C-Math.sqrt(k);P>0&&(M=Math.min(M,P))}}let d=[0,0,0],m=[0,0,0],x=[0,0,0],E=0,S=0,w=0,T=0;for(let C=0;C<n;C++){let U=(C+1)/n,k=M*U*U,P=k-T,G=T+P*.5;T=k;let X=o*G,H=_+l*G,tt=c*G,W=Math.sqrt(X*X+H*H+tt*tt)-Fn,K=Math.exp(-W/Vl),Q=Math.exp(-W/Wl),Mt=Math.max(0,1-Math.abs(W-25)/15);E+=K*P*.5,S+=Q*P*.5,w+=Mt*P*.5;let Nt=W+Fn;$5(W,(X*f+H*u+tt*p)/Nt,Eh);for(let Y=0;Y<3;Y++)x[Y]+=Fr(E,S,w,Y)*(t0[Y]*K+Gl*Q)*Eh[Y]*P;if(!Rh(X,H,tt,f,u,p)){let[Y,pt,vt]=Ch(X,H,tt,f,u,p,s);for(let Tt=0;Tt<3;Tt++){let mt=Fr(E+Y,S+pt,w+vt,Tt);d[Tt]+=mt*K*P,m[Tt]+=mt*Q*P}}E+=K*P*.5,S+=Q*P*.5,w+=Mt*P*.5}let g=o*f+l*u+c*p,b=Ph(g),L=Ih(g),A=[0,0,0];for(let C=0;C<3;C++)A[C]=t0[C]*d[C]*b+Gl*m[C]*L+x[C]+Ns[C];return A}var Ns=[12e-9,16e-9,3e-8],Hl=i=>.2126*i[0]+.7152*i[1]+.0722*i[2],e0=3e5,Th=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Dh(i){let t=ti(90,0,i,20,8),e=ti(8,0,i,20,8),n=ti(8,180,i,20,8),s=(Hl(t)+.5*Hl(e)+.5*Hl(n))/2,r=Th(-16,-8,i)*(1-Th(3,12,i)),a=.9*Math.pow(s,-.82)*(1-.6*r);return{exposure:Math.min(a,9e6),La:s*e0}}function Nh(i){let t=Lh(i),e=Math.max(0,Math.sin(i*Math.PI/180)),n=[[90,0],[45,0],[45,90],[45,180],[45,270],[12,0],[12,90],[12,180],[12,270]],s=[.25,.1,.1,.1,.1,.0875,.0875,.0875,.0875],r=[0,0,0];n.forEach(([l,c],h)=>{let f=ti(l,c,i,16,6);for(let u=0;u<3;u++)r[u]+=f[u]*s[h]});let a=ti(3,0,i,20,8),o=ti(3,180,i,20,8);return{sun:t,sinE:e,sky:r,horizonSun:a,horizonAnti:o}}var Uh=`
const float RG = ${Fn.toFixed(1)};
const float RT = ${Qo.toFixed(1)};
const float HR = ${Vl.toFixed(2)};
const float HM = ${Wl.toFixed(2)};
const vec3 BR = vec3(${t0.map(i=>i.toExponential(4)).join(",")});
const float BMS = ${Gl.toExponential(4)};
const float BME = ${wh.toExponential(4)};
const vec3 BO = vec3(${Ah.map(i=>i.toExponential(4)).join(",")});
const float OBS = ${Xl.toFixed(3)};
const float PI = 3.14159265359;
uniform sampler2D msTex;
vec3 msFetch(float x, float y) {
  return texture2D(msTex, vec2((x + 0.5) / ${32}.0, (y + 0.5) / ${32}.0)).rgb;
}
// interpolation bilin\xE9aire manuelle (textures flottantes non filtrables sur iPhone)
vec3 msSample(float h, float mus) {
  float x = clamp(sqrt(max(h, 0.0) / 100.0), 0.0, 1.0) * ${31}.0;
  float y = clamp((mus + 0.5) / 1.5, 0.0, 1.0) * ${31}.0;
  float x0 = floor(x), y0 = floor(y);
  float x1 = min(x0 + 1.0, ${31}.0), y1 = min(y0 + 1.0, ${31}.0);
  float fx = x - x0, fy = y - y0;
  return mix(mix(msFetch(x0, y0), msFetch(x1, y0), fx), mix(msFetch(x0, y1), msFetch(x1, y1), fx), fy);
}
bool hitsGround(vec3 p, vec3 d) {
  float b = dot(p, d);
  float c = dot(p, p) - RG * RG;
  float disc = b * b - c;
  if (disc < 0.0) return false;
  return -b - sqrt(disc) > 0.0;
}
vec3 opticalToSun(vec3 p, vec3 s) {
  float b = dot(p, s);
  float c = dot(p, p) - RT * RT;
  float tMax = -b + sqrt(max(0.0, b * b - c));
  const int N = 12;
  float ds = tMax / float(N);
  vec3 od = vec3(0.0);
  for (int i = 0; i < N; i++) {
    vec3 q = p + s * ((float(i) + 0.5) * ds);
    float h = length(q) - RG;
    od += vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25.0) / 15.0)) * ds;
  }
  return od;
}
vec3 extinction(vec3 od) {
  return exp(-(BR * od.x + BME * od.y + BO * od.z));
}
// Diffusion simple sans fonction de phase : rayleigh -> outR, mie -> outM
void inscatter(vec3 d, vec3 s, out vec3 outR, out vec3 outM, out vec3 outMS) {
  vec3 p0 = vec3(0.0, RG + OBS, 0.0);
  float b = dot(p0, d);
  float c = dot(p0, p0) - RT * RT;
  float tMax = -b + sqrt(max(0.0, b * b - c));
  float cg = dot(p0, p0) - RG * RG;
  float discg = b * b - cg;
  if (discg > 0.0) {
    float tg = -b - sqrt(discg);
    if (tg > 0.0) tMax = min(tMax, tg);
  }
  const int N = 40;
  vec3 odView = vec3(0.0);
  outR = vec3(0.0); outM = vec3(0.0); outMS = vec3(0.0);
  float prevT = 0.0;
  for (int i = 0; i < N; i++) {
    float f = float(i + 1) / float(N);
    float t = tMax * f * f;
    float ds = t - prevT;
    vec3 q = p0 + d * (prevT + ds * 0.5);
    prevT = t;
    float h = length(q) - RG;
    vec3 dens = vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25.0) / 15.0));
    odView += dens * ds * 0.5;
    outMS += extinction(odView) * (BR * dens.x + BMS * dens.y) * msSample(h, dot(q, s) / (h + RG)) * ds;
    if (!hitsGround(q, s)) {
      vec3 T = extinction(odView + opticalToSun(q, s));
      outR += T * dens.x * ds;
      outM += T * dens.y * ds;
    }
    odView += dens * ds * 0.5;
  }
  outR *= BR;
  outM *= BMS;
}
`;var ql=[.269,-48.81,5.71,.91,.334,-50.337,5.53,1.61,.399,-77.066,4.78,1.25,.404,61.223,5.58,.41,.456,-3.027,5.13,-.13,.49,-6.014,4.37,1.63,.542,27.082,5.8,.69,.583,-29.72,5.04,-.15,.624,8.486,5.7,.32,.65,66.099,5.87,1.07,.935,-17.336,4.55,-.05,1.057,62.288,5.9,.27,1.083,-16.529,5.78,1.08,1.125,-10.509,4.99,1.62,1.172,-71.437,5.59,-.1,1.175,67.166,5.68,1.05,1.276,61.314,5.8,-.07,1.334,-5.708,4.61,1.03,1.425,13.396,5.55,.9,1.566,58.437,5.98,.69,1.58,-49.075,5.7,.52,1.611,64.196,5.57,-.02,1.945,-22.509,5.93,.14,2.014,-33.529,5.67,1.12,2.073,-8.824,5.99,1.03,2.097,29.09,2.07,-.04,2.26,18.212,5.57,1.04,2.295,59.15,2.28,.38,2.338,-27.988,5.42,.41,2.353,-45.747,3.88,1.01,2.509,11.146,5.54,-.06,2.509,-82.224,5.29,1.05,2.579,-5.249,5.84,.97,2.58,46.072,5.01,.41,2.679,-12.58,5.84,1,2.816,-15.468,4.89,.49,2.893,-27.8,5.41,1.35,2.933,-35.133,5.24,.46,3.042,-17.938,5.29,1.48,3.309,15.184,2.83,-.19,3.332,-84.994,5.78,1.71,3.378,41.035,5.71,.33,3.426,-26.022,5.94,1.55,3.615,-7.78,5.13,1.6,3.651,20.207,4.79,1.57,3.66,-18.933,4.44,1.64,3.727,-9.57,5.77,-.08,4.037,-31.446,5.66,1.35,4.238,61.533,5.74,.9,4.273,38.682,4.61,.06,4.288,47.947,5.86,-.08,4.582,36.785,4.51,.05,4.659,31.517,5.88,-.01,4.857,-8.824,3.56,1.21,5.018,-64.875,4.23,.58,5.102,30.936,5.89,-.1,5.149,8.19,5.38,1.34,5.163,-69.625,5.5,-.05,5.19,32.911,5.79,1.59,5.28,37.969,5.16,.44,5.37,-77.427,5.96,1.4,5.38,-28.982,5.18,1.01,5.443,-20.058,5.61,1.58,6.065,52.02,5.58,-.11,6.198,61.831,5.38,.01,6.277,53.047,5.72,-.06,6.351,1.94,5.77,.85,6.438,-77.254,2.82,.62,6.551,-43.68,3.93,.17,6.571,-42.306,2.4,1.08,6.811,-25.547,5.99,1.02,6.982,-33.007,4.86,1.63,7.012,17.893,5.01,1.58,7.057,44.395,5.18,.04,7.111,-39.915,5.42,1.56,7.51,-3.957,5.72,1.54,7.531,29.752,5.2,.27,7.583,59.978,5.94,-0,7.594,-23.788,5.17,.13,7.609,-48.215,5.67,.37,7.854,-48.803,4.76,.02,7.857,33.582,5.88,1.13,7.886,-62.958,4.36,-.06,7.889,-62.966,4.53,.15,7.921,52.84,5.59,1.16,7.943,54.522,4.74,-.1,8.099,6.955,5.69,-.01,8.148,20.294,5.38,1.07,8.183,-63.032,5.07,.04,8.25,62.932,4.17,.13,8.293,54.895,5.93,1.04,8.421,-29.558,5.55,1.26,8.616,-52.373,5.57,.47,8.812,-3.593,5.2,.57,8.887,-.506,5.94,.44,8.922,-48.001,5.51,.46,9.035,54.169,5.08,-.1,9.114,60.326,5.78,.29,9.194,44.489,5.14,1.59,9.197,15.232,5.89,-.15,9.22,33.719,4.34,-.12,9.243,53.897,3.69,-.2,9.336,-24.767,5.57,.71,9.338,35.4,5.45,.89,9.639,29.312,4.34,.87,9.791,49.355,5.45,1.64,9.832,30.861,3.27,1.27,9.841,21.25,5.88,.85,9.966,-44.796,6,1.14,9.982,21.439,5.36,1.16,10.107,-59.455,5.89,.56,10.127,56.537,2.24,1.17,10.177,-4.352,5.9,1.09,10.28,39.459,5.3,.89,10.332,-46.085,4.59,.95,10.443,-56.501,5.72,.13,10.514,66.148,5.83,1.04,10.516,50.513,4.8,-.1,10.618,-65.468,5.38,.52,10.675,-60.263,5.99,1.32,10.838,-57.463,4.36,.02,10.867,47.025,4.95,.17,10.897,-17.987,2.04,1.02,11.047,-10.61,4.77,1,11.05,-38.422,5.9,1.14,11.109,47.864,5.66,-.11,11.181,48.284,4.48,-.07,11.185,-22.006,5.22,.35,11.238,-42.677,5.94,.3,11.322,55.221,5.41,.02,11.413,74.988,5.64,.08,11.44,-47.552,5.8,.64,11.549,-22.522,5.49,.98,11.637,15.476,5.36,1.56,11.756,11.974,5.51,.99,11.835,24.267,4.08,1.1,11.848,6.741,5.98,.94,11.93,-18.061,5.7,1.3,11.942,74.848,5.42,-.07,12.004,-21.723,5.57,-.06,12.038,72.674,5.86,1.01,12.072,7.3,5.92,1.1,12.096,5.281,5.74,.89,12.148,-74.923,5.09,1.34,12.171,7.585,4.44,1.5,12.208,50.968,4.9,-.09,12.245,16.941,5.07,.5,12.276,57.815,3.46,.59,12.308,-24.137,5.9,.94,12.357,-13.561,5.59,1.32,12.454,41.079,4.53,-.14,12.472,27.71,5.55,.4,12.532,-10.644,5.17,.51,12.672,-50.987,5.24,.36,12.682,64.248,5.35,.53,13.169,-24.006,5.47,1.27,13.252,-1.144,4.78,1.55,13.268,61.124,4.8,.54,13.408,-62.871,5.73,1.57,13.647,19.188,5.8,-.02,13.721,83.707,5.59,.1,13.742,23.628,5.46,1.01,13.751,58.973,4.83,1.22,13.751,-69.527,5.45,1.09,13.927,-7.347,5.88,1.52,14.006,-11.267,5.35,1.5,14.166,59.181,4.62,.96,14.177,60.717,2.15,-.05,14.188,38.499,3.86,.13,14.196,60.363,5.56,-.05,14.302,23.418,4.4,.94,14.459,28.992,5.44,1.08,14.559,33.951,5.99,1,14.629,66.352,5.97,-.01,14.652,-29.357,4.3,-.15,14.683,-11.38,5.62,.95,15.015,44.713,5.69,-.01,15.326,-38.916,5.59,1.19,15.61,-31.552,5.5,.08,15.705,31.804,5.5,-.04,15.705,-46.397,5.39,.9,15.726,41.345,5.95,.16,15.736,7.89,4.27,.95,15.761,-4.837,5.4,1.11,15.904,61.075,5.92,.51,16.01,52.502,5.99,1.45,16.081,61.58,5.83,.57,16.272,14.946,5.64,.42,16.421,21.473,5.33,0,16.424,21.465,5.55,-.05,16.521,-9.839,5.58,.01,16.521,-46.718,3.32,.89,16.828,-61.775,5.36,.88,16.942,-9.786,5.71,.45,16.949,-41.487,5.21,.16,16.988,20.739,5.56,.12,17.003,43.942,5.04,.11,17.068,54.92,5.17,.7,17.093,5.65,5.51,.33,17.096,-55.246,3.94,-.12,17.139,58.263,5.77,-.02,17.148,-10.182,3.46,1.16,17.187,86.257,4.24,1.21,17.375,47.242,4.26,.01,17.433,35.621,2.07,1.58,17.455,19.658,5.57,.7,17.578,42.081,5.67,.6,17.581,25.458,5.81,1.47,17.64,2.446,5.97,1.49,17.664,68.779,5.32,-.01,17.776,55.15,4.34,.17,17.778,31.425,5.15,.26,17.793,37.724,5.8,-.1,17.857,64.203,5.56,-.05,17.863,21.035,4.66,1.02,17.915,30.09,4.51,1.09,17.922,65.019,5.57,-.07,17.931,-2.251,5.93,1.4,18.07,79.674,5.6,.01,18.189,-37.856,5.95,.28,18.433,7.575,5.21,.32,18.437,24.584,4.67,1.05,18.532,16.134,5.97,-.08,18.6,-7.923,5.14,.45,18.705,-.974,5.7,.43,18.796,-45.532,4.97,.57,18.942,-68.876,4.25,.48,19.05,71.744,5.87,2.04,19.151,-2.5,5.42,.89,19.45,3.615,5.13,.07,19.867,27.264,4.74,.03,19.951,-.509,5.87,.64,20.02,58.232,4.95,.68,20.281,28.738,5.23,1.4,20.585,45.529,4.87,1.08,20.854,20.469,5.97,1.68,20.879,-30.946,5.84,1.61,20.919,37.715,5.6,.28,21.006,-8.183,3.6,1.06,21.085,-6.915,5.92,.41,21.17,-41.492,5.42,1.03,21.272,-64.37,5.92,1.56,21.405,-14.599,4.9,1.23,21.454,60.235,2.66,.16,21.483,68.13,4.72,1.05,21.564,19.172,5.35,.4,21.578,43.458,5.98,.52,21.674,19.24,5.5,1.11,21.715,-13.056,5.51,.32,21.914,45.407,4.83,.42,22.091,-43.318,3.41,1.54,22.401,-21.629,5.11,.03,22.525,47.007,5.27,1,22.546,6.144,4.84,1.37,22.595,-26.208,5.92,1.33,22.807,70.265,5.82,.49,22.813,-49.073,3.93,.97,22.871,15.346,3.62,.97,22.93,-30.283,5.79,1.07,23.234,-36.865,5.49,1.02,23.357,58.327,5.69,1.44,23.428,-7.025,5.75,.64,23.483,59.232,4.68,.99,23.569,37.237,5.9,-.07,23.657,-15.676,5.62,.07,23.704,18.46,5.9,1.54,23.978,17.434,5.95,.26,23.996,-15.4,5.41,1.23,24.035,-29.907,5.69,.34,24.199,41.406,4.1,.54,24.275,12.142,5.54,.35,24.367,-84.77,5.66,.94,24.428,-57.237,.45,-.16,24.482,-82.975,5.88,.62,24.498,48.628,3.59,1.27,24.532,57.978,5.55,1.39,24.614,-36.528,5.94,1.04,24.629,73.04,5.28,.97,24.716,-21.275,5.58,.35,24.837,44.386,5.01,.88,24.92,16.406,5.98,1.12,24.948,-56.196,5.76,.88,25.145,40.577,4.96,-.07,25.165,43.298,5.63,.21,25.358,5.488,4.45,1.35,25.413,30.047,5.97,1.01,25.437,-11.325,5.75,.44,25.446,42.613,4.96,.62,25.45,-60.789,5.7,1.26,25.512,-36.832,5.7,-.01,25.515,35.246,5.63,-.06,25.536,-32.327,5.25,1.04,25.585,68.043,5.57,-.05,25.622,-53.741,5.52,.55,25.624,20.268,5.24,.84,25.681,-3.69,4.98,1.38,25.733,70.623,5.18,-.02,25.832,60.551,5.78,-.01,25.915,50.689,4.01,-.1,26.017,-15.938,3.49,.73,26.349,9.158,4.26,.94,26.412,-25.053,5.29,.4,26.497,-5.733,5.37,1.52,26.525,-50.816,5.49,1.61,26.526,-53.522,5.04,.03,26.937,63.852,5.63,.8,27.046,16.956,5.86,-.04,27.108,3.685,5.91,.97,27.162,37.953,5.94,.97,27.173,32.69,5.78,.57,27.396,-10.686,4.66,.33,27.536,22.275,5.83,.74,27.717,11.043,5.92,.3,27.727,-50.206,5.94,.15,27.738,51.933,5.96,.42,27.865,-10.335,3.74,1.14,27.997,55.147,5.53,-.17,28.039,50.793,5.7,-.07,28.217,-16.929,5.78,.26,28.27,29.579,3.42,.49,28.322,40.73,5.42,1.31,28.383,19.294,3.88,-.05,28.389,3.188,4.61,.93,28.411,-46.303,4.39,1.6,28.592,-42.497,5.12,-.06,28.599,63.67,3.35,-.15,28.66,20.808,2.64,.17,28.734,-67.647,4.68,.93,28.963,23.577,5.76,1.19,28.977,37.278,5.89,1.6,28.989,-51.609,3.69,.84,29,68.685,4.97,-.08,29.039,37.252,5.69,1.06,29.168,-22.527,4.92,1.43,29.292,-47.385,4.82,.86,29.338,17.817,5.09,.92,29.432,27.804,5.84,1.58,29.482,23.596,4.79,.29,29.64,49.204,5.7,1,29.692,-61.57,2.86,.29,29.899,21.059,5.89,1.03,29.909,64.622,5.29,0,29.912,-42.031,5.57,1.05,29.942,-20.825,5.43,1.64,30.001,-21.078,3.99,1.55,30.038,3.097,5.89,.61,30.112,-8.524,5.43,1.39,30.311,-30.002,5.34,.88,30.427,-44.714,5.15,1.47,30.489,70.907,4.49,.16,30.512,2.764,3.82,.02,30.576,54.487,4.99,-.07,30.646,13.477,5.97,1.58,30.719,64.901,6,.03,30.741,33.284,5.5,.03,30.744,-15.306,5.87,.97,30.751,64.39,5.59,.33,30.799,.129,5.42,.15,30.859,72.421,3.95,-0,30.914,25.936,5.64,.54,30.919,-4.104,5.61,1.59,30.951,-.34,5.96,.85,30.975,42.33,2.1,1.37,31.123,-29.297,4.68,-.16,31.281,77.281,5.27,.34,31.381,76.115,5.22,.95,31.641,22.648,5.03,.12,31.793,23.462,2.01,1.15,32.122,37.859,4.78,.12,32.169,58.424,5.66,.59,32.289,-43.517,5.84,1.2,32.356,25.94,4.98,.34,32.386,34.987,3,.14,32.657,19.5,5.68,1.64,32.838,8.57,5.64,.57,32.843,-10.052,6,.42,32.899,-1.825,5.94,.97,33.093,30.303,4.94,.77,33.156,24.168,5.96,1.37,33.198,-2.394,5.65,.55,33.2,21.211,5.23,.46,33.227,-30.724,5.27,-.01,33.25,8.847,4.36,.88,33.254,-21,5.86,1.01,33.264,15.28,5.72,1.55,33.306,44.232,4.84,1.48,33.401,51.066,5.31,.93,33.561,-67.841,5.57,1.56,33.633,-41.167,5.91,.96,33.869,-67.746,5.67,1.31,33.928,25.043,5.57,.52,33.942,25.783,5.79,.44,33.984,33.359,5.25,-0,34.127,-51.512,3.56,-.12,34.246,-6.422,5.51,.96,34.264,34.224,4.84,.61,34.329,33.847,4.03,.02,34.499,57.9,5.75,1.18,34.506,1.758,5.6,.59,34.519,57.516,5.99,1.04,34.531,19.901,5.58,.01,34.737,28.643,5.29,.04,34.82,47.38,5.31,.01,34.976,-55.945,5.81,1.57,35.242,50.151,5.57,-.09,35.437,-68.659,4.08,.03,35.486,.396,5.29,1.65,35.506,-10.777,5.43,.36,35.521,-17.662,5.89,1.23,35.552,-.885,5.42,.34,35.589,55.846,5.16,.37,35.636,-23.816,5.19,.61,35.71,41.396,5.81,.29,35.718,-73.646,5.99,1.09,35.728,-51.092,5.9,.21,36.104,50.007,5.19,.98,36.204,10.611,5.48,-.1,36.225,-60.312,5.36,.4,36.406,50.279,4.73,1.53,36.487,-12.29,4.88,-.03,36.502,-15.341,5.88,.12,36.647,-20.043,5.89,1.25,36.746,-47.704,4.24,-.14,36.866,31.801,5.55,1.11,37.007,-33.811,5.13,.09,37.04,8.46,4.3,-.05,37.042,29.669,5.29,.31,37.202,29.932,5.89,.59,37.266,67.403,4.46,.15,37.635,25.235,5.88,.41,37.688,.256,6,.17,37.875,2.267,5.27,1.27,37.919,-79.109,5.27,.98,37.955,89.264,1.97,.64,38.022,-15.245,4.74,.45,38.026,36.147,5.15,1.47,38.039,-1.035,5.36,1,38.219,34.542,5.84,1.08,38.226,15.035,6,.57,38.279,-34.65,5.91,1.06,38.461,-28.232,4.96,-.05,38.678,-7.859,5.74,1.39,38.911,37.312,5.72,1.39,38.945,34.688,5.38,1.65,38.969,5.593,4.87,.88,39,-7.832,5.53,1.61,39.02,6.887,5.79,.92,39.039,-30.045,5.74,1.02,39.146,7.73,5.81,1.04,39.158,12.448,5.64,.52,39.238,38.734,5.91,.5,39.244,-34.578,5.78,.65,39.352,-52.543,5.3,.29,39.4,65.745,5.8,1.56,39.424,-3.396,5.65,1.02,39.508,72.818,5.17,.9,39.578,-30.194,5.84,.48,39.704,21.961,5.45,.17,39.871,.329,4.08,-.21,39.891,-11.872,4.83,.45,39.897,-68.267,4.12,-.06,39.95,-42.892,4.74,.06,40.052,-9.453,5.79,.52,40.165,-54.55,5.21,.41,40.167,-39.855,4.11,1.01,40.171,27.061,5.3,.08,40.308,-.696,5.72,.51,40.392,-14.549,5.98,.43,40.528,-38.384,5.99,.92,40.562,40.194,4.91,.58,40.591,20.012,5.74,-.02,40.639,-50.8,5.4,.56,40.748,53.526,5.85,1.12,40.762,55.106,5.76,-.11,40.825,3.236,3.47,.09,40.863,27.707,4.65,-.12,41.022,44.297,5.43,.9,41.031,-13.859,4.24,-.12,41.05,49.228,4.1,.51,41.137,15.312,5.78,-.02,41.207,67.825,5.95,.14,41.236,10.114,4.27,.31,41.24,12.446,5.17,.23,41.276,-18.573,4.47,.48,41.364,-63.705,5.73,.93,41.386,-67.617,4.83,.06,41.949,81.448,5.8,1.3,41.977,29.247,4.52,1.11,42.134,18.284,5.83,1.22,42.191,25.188,5.89,-.03,42.256,-62.806,5.25,.1,42.273,-32.406,4.45,.98,42.323,17.464,5.26,-.07,42.476,-27.942,5.39,.01,42.496,27.261,3.61,-.1,42.562,-35.844,5.92,.9,42.619,-75.067,4.76,1.34,42.646,38.319,4.22,.34,42.668,-35.676,5.48,1.26,42.674,55.895,3.77,1.69,42.76,-21.004,4.76,.91,42.873,15.082,5.52,-.1,42.879,35.06,4.56,1.55,42.924,46.842,5.86,.9,42.995,68.888,5.94,.7,43.393,-38.437,5.93,.44,43.397,-22.376,5.93,1.04,43.428,38.337,5.34,.42,43.564,52.763,3.93,.76,43.952,18.332,5.76,1.45,43.987,61.521,5.59,.45,44.057,8.382,5.97,.48,44.107,-8.898,3.89,1.09,44.109,18.023,5.58,.47,44.156,-3.712,5.16,.08,44.322,31.934,5.1,-.01,44.349,-23.862,5.44,.24,44.522,20.669,5.8,.41,44.524,-23.606,5.82,1.33,44.565,-40.305,2.88,.13,44.675,-2.783,5.22,.01,44.69,39.663,4.68,.07,44.699,-64.071,4.98,.13,44.765,35.183,4.94,1.24,44.803,21.34,4.63,.05,44.901,-25.274,5.69,.43,44.916,41.033,5.89,1.45,44.922,-2.465,5.56,-.07,44.929,8.907,4.71,-.11,44.958,47.221,5.47,.87,45.184,10.87,5.93,1.59,45.218,52.352,5.24,-.05,45.292,-7.663,5.75,1.04,45.407,-28.092,5.88,.79,45.476,26.462,5.91,.14,45.484,-9.961,5.84,1.09,45.564,-71.903,5.51,-.12,45.57,4.09,2.54,1.63,45.594,4.353,5.62,-.11,45.598,-23.625,4.08,.16,45.676,-7.686,5.32,.94,45.733,-46.975,5.81,1.3,45.903,-59.738,5.12,.35,46.069,-7.601,5.26,.19,46.199,53.506,2.91,.72,46.294,38.84,3.32,1.53,46.361,25.255,5.45,-.03,46.385,56.706,4.77,1.02,46.533,79.418,5.49,1.57,46.599,13.187,5.64,1.09,46.64,-6.089,5.23,1.57,46.829,64.058,5.89,-.02,46.884,-78.989,5.67,.3,47.042,40.956,2.09,-0,47.267,49.613,4.05,.59,47.374,44.858,3.79,.98,47.403,29.077,5.74,.12,47.662,11.873,5.97,-.06,47.822,39.612,4.61,1.11,47.907,19.727,4.35,1.03,47.928,81.471,5.92,.15,47.984,74.394,4.85,.04,48.019,-28.988,3.8,.54,48.059,27.257,5.78,-.11,48.107,-44.42,5.92,.44,48.11,6.661,5.55,1.01,48.138,-57.322,5.71,2.42,48.194,-1.196,5.07,.57,48.349,48.177,5.93,.97,48.725,21.044,4.87,-.01,48.835,30.557,5.61,.01,48.95,57.141,5.79,.64,48.958,-8.82,4.8,.23,48.99,-77.388,5.51,.44,49.051,50.938,5.04,1.11,49.147,32.184,5.98,.99,49.361,-47.752,5.84,1.23,49.442,-62.575,5.53,.64,49.441,39.283,5.97,.06,49.447,44.025,5.49,-.06,49.511,-28.797,5.93,.34,49.553,-62.506,5.24,.6,49.592,-22.511,4.86,.9,49.593,-.93,5.62,1.05,49.657,50.222,5.16,-.07,49.672,-18.56,5.72,.38,49.683,34.223,4.85,1.49,49.782,50.095,5.05,-.07,49.84,3.37,4.84,.68,49.879,-21.758,3.7,1.61,49.895,-24.123,5.63,1.66,49.982,-43.07,4.26,.71,49.983,27.071,5.91,.86,49.997,65.652,4.74,-.11,50.082,77.735,5.44,.21,50.085,29.049,4.47,1.55,50.278,3.676,5.7,.96,50.307,21.147,5.27,-.07,50.35,-23.635,5.5,.89,50.361,43.33,4.96,.05,50.469,49.071,5.94,.47,50.55,27.608,5.55,1.1,50.688,20.742,5.1,1.23,50.805,49.213,5.32,-.08,51.077,24.724,5.5,1.19,51.081,49.861,1.79,.48,51.124,33.536,5.78,-0,51.169,64.586,5.13,2.04,51.203,9.029,3.61,.89,51.401,-69.336,5.96,.41,51.594,-27.317,5.93,.93,51.792,9.733,3.73,-.08,51.889,-35.681,5.71,1.28,52.004,-11.287,5.74,1.1,52.013,49.063,4.99,-.09,52.086,33.808,5.72,.05,52.218,49.848,5.58,-.05,52.267,59.94,4.21,.42,52.342,49.509,4.67,-.1,52.344,-62.938,4.71,.41,52.4,-12.675,5.57,.17,52.478,58.879,4.55,.49,52.48,-42.634,5.76,.2,52.495,-78.352,5.68,.93,52.501,55.452,5.09,.02,52.602,11.336,5.14,-.04,52.644,47.995,4.36,1.37,52.654,-47.375,5.98,.12,52.654,48.104,5.82,-.03,52.654,-5.075,4.74,-.09,52.689,6.189,5.93,.95,52.715,-66.49,5.81,-.06,52.718,12.937,4.14,1.11,53.036,48.023,5.47,-.1,53.084,84.911,5.62,.89,53.109,46.057,5.3,.4,53.145,-50.379,5.67,1.1,53.15,9.373,5.76,-.07,53.167,35.462,5.91,-.08,53.233,-9.458,3.72,.88,53.396,39.9,5.79,.14,53.413,54.975,5.98,.11,53.447,-21.633,4.26,-.11,53.611,24.464,5.95,.12,53.99,-11.194,5.56,.92,54.073,-17.467,5.24,-.12,54.122,48.193,4.32,-.06,54.197,.588,5.82,.89,54.218,.402,4.29,.57,54.274,-40.275,4.57,1.02,54.622,-7.392,5.86,.98,54.755,-5.626,5.97,.92,54.963,3.057,5.55,.93,55.16,-5.211,5.53,-.14,55.283,37.58,5.55,-.06,55.539,63.217,5.06,1.65,55.562,-31.938,4.99,-.16,55.579,19.7,5.68,-.02,55.594,33.965,4.97,-.05,55.678,59.969,5.74,1.74,55.709,-37.313,4.59,1.19,55.731,47.788,3.01,-.12,55.812,-9.763,3.52,.92,55.891,-10.486,5.59,.22,56.05,-64.807,3.84,1.13,56.08,32.288,3.84,.02,56.127,-1.163,5.24,-.09,56.131,36.46,5.6,.06,56.201,24.29,5.45,-.03,56.219,24.113,3.72,-.1,56.235,-.297,5.56,1.41,56.291,24.839,5.66,-.06,56.298,42.578,3.77,.42,56.302,24.467,4.3,-.11,56.316,-47.359,5.72,.96,56.419,6.05,5.34,-.1,56.457,24.368,3.87,-.06,56.477,24.555,5.76,-.04,56.497,45.682,5.66,-.08,56.504,67.202,5.79,.35,56.51,63.345,4.78,.75,56.536,-12.102,4.43,1.6,56.539,6.803,5.91,.99,56.582,23.948,4.14,-.05,56.614,-29.338,5.91,.11,56.712,-23.25,4.22,.43,56.81,-74.239,3.26,1.59,56.871,24.105,2.85,-.09,56.915,-23.875,5.24,.07,56.983,-30.168,5.52,.97,57.068,11.143,5.08,-.12,57.087,23.421,5.44,-.07,57.15,-37.62,4.3,-.04,57.149,-20.903,5.81,1.6,57.162,.228,5.91,1.22,57.284,43.963,5.95,.28,57.291,24.053,3.62,-.07,57.297,24.137,5.05,-.08,57.307,70.871,5.4,.1,57.364,-36.2,4.17,.93,57.38,65.526,4.39,1.87,57.386,33.091,5.14,.06,57.403,63.297,5.82,.19,57.518,44.968,5.65,.78,57.579,25.579,5.24,.23,57.59,71.332,4.59,.06,57.974,34.359,5.78,-.04,58.001,6.535,5.66,.05,58.174,-5.361,5.48,-.09,58.292,17.327,5.97,.35,58.389,-46.894,5.93,1.22,58.411,48.651,5.76,1.04,58.412,-34.732,5.11,-.13,58.428,-24.612,4.64,-.14,58.43,57.975,5.8,.18,58.533,31.884,2.84,.27,58.573,-2.955,4.46,.67,58.596,-40.357,5.7,.6,58.817,-12.099,5.99,.32,58.992,47.871,5.39,-.07,59.12,35.081,5.49,-.06,59.152,50.695,5.28,.42,59.217,22.478,5.62,.34,59.285,61.109,4.99,1.44,59.356,63.072,4.95,-.07,59.464,40.01,2.9,-.2,59.507,-13.508,2.97,1.59,59.687,-61.4,4.56,1.59,59.718,-5.47,5.85,1,59.741,35.791,3.98,.02,59.876,-12.574,5.61,1.48,59.981,-24.016,4.62,-.12,60.169,-30.491,5.93,.04,60.17,12.49,3.41,-.1,60.203,18.194,5.89,.32,60.224,-62.159,4.48,1.5,60.326,-61.079,4.97,1.39,60.383,-1.55,5.28,-.13,60.442,9.998,5.67,.01,60.653,-.269,5.38,.52,60.789,5.989,3.91,.03,60.936,5.436,5.32,-.08,60.986,8.197,5.45,.37,61.041,2.827,5.36,.51,61.09,24.106,5.46,.81,61.095,-12.792,5.62,1.06,61.113,59.156,5,.49,61.174,22.082,4.36,1.06,61.334,22.009,5.9,.62,61.406,-27.652,5.59,.32,61.513,68.68,5.88,1.54,61.646,50.351,4.25,-.01,61.652,27.6,5.18,-.12,61.752,29.001,5.21,.36,61.998,17.34,5.89,1.5,62.153,38.04,5.52,.52,62.165,47.712,3.96,-.03,62.257,13.398,5.94,.05,62.291,19.609,5.51,1.08,62.324,-16.386,5.45,-.15,62.507,86.626,5.84,.39,62.511,80.699,5.1,.59,62.594,-6.924,5.44,.94,62.699,-8.82,5.7,1.06,62.708,26.481,5.39,.35,62.711,-41.994,4.93,.33,62.746,33.587,5.75,1.41,62.834,5.523,5.71,.36,62.901,-20.356,5.8,.17,62.966,-6.838,4.04,.33,63.388,7.716,5.29,.37,63.485,9.264,4.84,.8,63.501,-42.294,3.85,1.08,63.599,-10.256,4.87,1.16,63.606,-62.474,3.33,.92,63.651,10.011,5.22,-.09,63.702,-62.192,5.45,1.11,63.722,40.484,4.67,1.01,63.724,48.409,4.12,.94,63.818,-7.653,4.43,.82,63.884,8.892,4.27,-.05,64.007,-51.487,4.26,.31,64.121,-59.302,4.44,1.08,64.18,53.612,5.2,.05,64.223,61.85,5.69,-.12,64.284,57.86,5.72,1.11,64.315,20.579,4.93,.26,64.33,-6.472,5.95,1.08,64.418,-63.255,5.88,-.06,64.474,-33.798,3.55,-.11,64.497,-80.214,5.67,.84,64.561,50.295,4.6,.04,64.567,-20.715,6,1.6,64.597,21.579,5.64,.28,64.805,50.049,5.46,.23,64.82,-44.268,5.33,1.07,64.859,21.142,5.5,-.07,64.903,21.773,5.34,-.11,64.948,15.628,3.65,.98,64.99,14.035,5.58,.28,65.048,50.921,5.55,-.03,65.06,41.808,5.95,.96,65.088,27.351,4.97,1.15,65.103,34.567,4.93,.95,65.151,15.095,5.26,.23,65.163,-20.64,5.38,-.03,65.168,65.14,5.26,.82,65.172,6.131,5.76,.91,65.178,-7.593,5.85,-.12,65.242,-81.58,5.78,.36,65.363,-.098,5.86,1.32,65.388,46.499,4.8,-.02,65.448,60.736,5.4,1.5,65.466,56.506,5.91,.11,65.472,-63.386,5.24,.95,65.515,14.077,5.72,.32,65.595,20.821,5.91,1.66,65.646,25.629,5.38,-.04,65.734,17.543,3.77,.98,65.774,-24.892,5.81,1.51,65.854,16.777,5.64,.31,65.885,20.982,6,.03,65.92,-3.745,5.17,.07,65.966,9.461,5.1,.07,66.009,-34.017,3.97,1.47,66.024,17.444,4.8,.15,66.121,34.131,5.73,-.05,66.156,33.96,5.77,.4,66.238,19.042,5.97,.38,66.272,-61.238,5.94,1.53,66.342,22.294,4.21,.14,66.354,22.2,5.27,.25,66.372,17.928,4.3,.05,66.526,31.439,5.29,.99,66.577,22.814,4.28,.26,66.586,15.618,4.48,.26,66.652,14.714,4.69,.98,66.762,80.824,5.42,1.18,66.823,22.996,5.53,-.1,66.87,11.212,5.87,.05,66.942,-62.521,5.74,1,67.003,21.62,5.72,.27,67.055,83.808,5.51,-.11,67.097,14.741,5.9,.33,67.11,16.36,4.96,1.14,67.134,1.381,5.53,-.1,67.144,15.962,3.84,.95,67.154,19.18,3.53,1.01,67.163,-19.459,5.95,1.22,67.166,15.871,3.4,.18,67.209,13.048,5.02,.21,67.279,-13.048,5.61,-.2,67.501,83.34,5.47,.85,67.536,15.638,5.58,.32,67.64,16.194,4.78,.17,67.656,13.724,5.4,.26,67.662,15.692,5.47,.26,67.668,-35.654,5.95,1,67.709,-44.954,5.07,-.19,67.969,-.044,4.91,1.32,68.008,53.911,5.78,.12,68.156,-3.209,5.76,-.12,68.378,72.529,5.94,.31,68.377,-29.767,4.49,.97,68.391,-62.824,5.79,1.03,68.462,14.844,4.65,.26,68.478,-6.739,5.71,-.13,68.499,-55.045,3.3,-.08,68.534,5.569,5.67,.06,68.549,-8.231,5.2,1.71,68.549,-8.97,5.24,1.47,68.658,28.961,5.88,-.05,68.888,-30.562,3.81,.96,68.914,10.161,4.25,.18,68.98,16.509,.87,1.54,69.08,-3.353,3.93,-.21,69.101,64.262,5.91,-.01,69.173,41.265,4.25,1.17,69.19,-62.077,5.59,1.5,69.307,.998,5.32,-.11,69.4,-2.474,5.22,.28,69.539,16.033,5.78,.31,69.539,12.511,4.27,.12,69.545,-14.304,3.86,1.08,69.566,20.685,5.85,-.02,69.723,-12.123,4.99,.07,69.776,7.871,5.38,.26,69.788,15.8,5.08,.14,69.819,15.918,4.67,.15,69.832,-14.359,5.46,1.05,69.978,53.08,5.07,1.08,69.992,53.473,5.36,.33,70.014,12.198,5.45,-.12,70.028,-24.482,5.56,.93,70.111,-19.672,4.32,1.6,70.141,-41.864,4.44,.34,70.332,28.615,5.73,.02,70.35,48.301,5.66,0,70.459,38.28,5.97,.59,70.514,-37.144,5.04,.39,70.561,22.957,4.27,-.11,70.693,-50.481,5.3,.98,70.726,43.365,5.3,.03,70.766,-70.931,5.53,-.11,70.789,-30.766,5.66,1.39,70.84,49.974,5.86,.01,70.895,-8.794,5.98,.65,71.022,-8.504,5.78,-.08,71.033,-18.667,5.53,.03,71.088,-59.733,5.28,.21,71.108,11.146,5.39,.25,71.267,-21.283,5.72,1.48,71.376,-3.255,4.01,-.15,71.507,11.706,5.35,.2,71.57,18.735,5.99,1.22,71.685,40.313,5.99,.93,71.901,-16.934,5.49,.63,72.001,56.757,5.29,.25,72.136,-16.329,5.76,.54,72.152,-5.674,5.77,.63,72.21,75.941,5.96,.28,72.303,31.437,5.57,1.13,72.329,32.588,5.84,.25,72.46,6.961,3.19,.48,72.478,37.488,4.89,1.45,72.548,-16.217,5.03,.99,72.653,8.9,4.35,.01,72.731,-53.462,5.58,.34,72.789,48.741,5.64,1.01,72.802,5.605,3.68,-.16,72.844,18.84,5.08,.21,72.868,-34.906,5.82,.1,73.022,63.505,5.47,1.56,73.133,14.251,4.71,1.77,73.158,36.703,4.79,1.41,73.196,27.898,5.97,.37,73.199,42.587,5.68,.12,73.224,-5.453,4.36,.26,73.345,2.508,5.33,1.63,73.513,66.343,4.26,-.01,73.563,2.441,3.71,-.18,73.695,11.426,5.18,.12,73.699,7.779,5.33,1.21,73.711,.467,5.98,-.12,73.724,10.151,4.64,.09,73.763,55.259,5.52,.01,73.778,-16.741,5.71,.95,73.797,-74.937,5.47,1.52,73.828,-16.418,5.71,.87,73.959,15.04,5.79,-.09,74.029,52.87,5.75,.1,74.093,13.514,4.06,1.16,74.101,-5.171,5.5,-.12,74.248,33.166,2.69,1.49,74.322,53.752,4.43,-.02,74.343,17.154,5.51,1.3,74.453,23.949,5.79,1.11,74.539,25.05,5.79,.02,74.637,1.714,4.47,1.37,74.712,-82.471,5.84,.93,74.756,-16.376,5.65,.45,74.814,37.89,4.93,.04,74.96,-10.263,5.39,.8,74.982,-12.537,4.78,.27,75.076,39.395,5.95,.41,75.086,81.194,5.09,1.3,75.357,-20.052,4.91,-.05,75.36,-7.174,4.8,-.16,75.46,.722,5.91,1.27,75.492,43.823,3.03,.54,75.541,-26.275,5.01,1.06,75.595,-31.771,5.92,1.17,75.62,41.076,3.69,1.15,75.679,-71.314,5.3,1,75.687,-22.795,5.74,1.19,75.689,-4.21,5.86,1.21,75.703,-49.151,5.37,.42,75.774,21.59,4.62,.15,75.855,60.442,4.03,.92,75.972,-24.388,5.61,.09,76.102,-35.483,4.55,1.18,76.142,15.404,4.65,-.06,76.242,-49.578,5.05,1.48,76.317,-26.152,5.71,1.17,76.365,-22.371,3.19,1.46,76.378,-57.473,4.71,.53,76.535,58.972,5.22,-.08,76.624,61.17,6,1.38,76.629,41.234,3.18,-.15,76.669,51.598,4.98,.34,76.69,-4.655,5.12,-.06,76.854,-12.491,5.97,.61,76.862,18.645,4.91,.66,76.892,-63.4,5.19,1.65,76.952,20.418,5.28,.12,76.962,-5.086,2.78,.16,76.97,8.498,5.33,.34,76.981,21.705,5.84,.17,77.028,24.265,5.5,.03,77.084,-8.665,5.8,-.06,77.182,-4.456,5.11,.46,77.287,-8.754,4.25,-.19,77.332,9.83,5.43,.25,77.425,15.597,4.81,.31,77.438,28.03,5.93,.31,77.679,46.962,5.67,.45,77.83,-2.491,5.89,.46,77.845,-11.849,5.6,1.35,77.923,16.046,5.18,1.52,77.939,1.037,5.88,.66,78.075,-11.869,4.45,-.1,78.094,73.947,5.44,-.11,78.201,-6.057,5.9,.96,78.233,-16.206,3.29,-.11,78.308,-12.941,4.36,-.09,78.323,2.861,4.46,1.17,78.357,38.484,4.82,.19,78.439,-67.185,4.81,1.27,78.62,-35.977,5.75,1.01,78.635,-8.202,.18,-.03,78.683,5.156,5.5,1.37,78.852,32.688,5.01,.22,78.852,-26.944,5.06,-.07,79.017,11.341,5.52,-.01,79.076,34.312,5.99,.2,79.172,45.998,.08,.8,79.371,-34.895,4.81,.99,79.402,-6.844,3.59,-.12,79.418,-13.52,5.48,.93,79.544,33.372,4.54,1.25,79.555,73.268,5.81,-.02,79.565,42.792,5.55,1.49,79.71,-18.13,5.96,.57,79.75,33.748,5.38,-.17,79.785,40.099,4.69,.63,79.797,2.596,5.34,.41,79.819,22.096,4.96,.94,79.842,-50.606,5.44,.52,79.849,-27.369,5.98,-.02,79.894,-13.177,4.29,-.23,79.996,-12.316,5.29,-.1,80.004,33.958,5.05,.29,80.061,41.086,5.46,.12,80.094,62.654,5.64,1.73,80.112,-21.24,4.7,-.05,80.303,29.57,5.66,.06,80.383,-.416,5.68,-.12,80.431,8.429,5.78,-.11,80.441,-.383,4.72,-.17,80.443,-24.773,5.06,.66,80.452,41.805,5.22,-.13,80.64,79.231,5.08,.51,80.708,3.545,4.99,-.1,80.71,41.029,5.54,.13,80.827,-8.416,5.99,-.04,80.85,-39.678,5.73,1.63,80.866,57.544,5.24,-.01,80.876,-13.927,5.25,-.22,80.926,-.16,5.69,-.21,80.987,-7.808,4.13,.94,81.106,17.384,5,.54,81.119,-16.976,5.64,-0,81.119,-2.397,3.35,-.24,81.121,-.891,5.07,.96,81.16,31.143,5.94,.03,81.163,37.385,5.02,1.45,81.187,1.846,4.89,-.2,81.257,-10.329,5.6,1.54,81.283,6.35,1.64,-.22,81.499,-19.695,5.78,.44,81.573,28.608,1.65,-.13,81.58,-58.913,5.14,.99,81.703,34.392,5.92,.14,81.709,3.096,4.59,-.2,81.772,-40.944,5.86,.24,81.784,30.209,5.69,.17,81.792,17.962,5.4,-.09,81.909,21.937,4.88,-.14,81.912,34.476,5.08,1.4,81.94,15.874,5.52,.01,82.007,17.239,5.77,1.63,82.061,-20.759,2.81,.81,82.064,-37.231,5.56,.03,82.319,25.15,5.47,-.04,82.349,-3.446,5.8,1.15,82.433,-1.092,4.71,1.59,82.478,1.789,5.77,-.19,82.54,-47.078,5.46,.61,82.543,63.067,5.43,1.7,82.609,15.36,5.93,.1,82.696,5.948,4.2,-.14,82.703,41.462,5.99,1.11,82.782,-20.864,5.53,.01,82.803,-35.471,3.86,1.13,82.811,3.292,5.46,-.18,82.9,-45.925,5.86,1.35,82.971,-76.341,5.18,1.13,82.983,-7.301,4.62,-.26,83.002,-.299,2.25,-.17,83.053,18.594,4.32,2.06,83.059,17.058,5.5,-0,83.172,-1.592,5.34,-.19,83.182,32.192,4.71,.28,83.183,-17.822,2.58,.21,83.214,-38.513,5.45,1.22,83.248,-64.228,5.34,1.04,83.281,-35.139,5.75,1.08,83.381,-1.156,5.36,-.17,83.382,18.54,5.67,-.02,83.406,-62.49,3.76,.64,83.476,14.306,5.6,-.12,83.517,-1.47,5.92,1.53,83.57,3.767,5.32,.05,83.687,-73.741,5.79,1.72,83.705,9.49,4.39,-.16,83.754,-6.009,5.67,-.23,83.761,-6.002,4.78,-.25,83.784,9.934,3.39,-.16,83.805,10.24,5.6,.15,83.814,-33.08,5.76,1.12,83.816,-5.387,4.98,.6,83.819,-5.39,5.13,.02,83.845,-5.416,4.98,-.1,83.847,-4.838,4.58,-.18,83.858,-5.91,2.75,-.21,83.863,24.04,5.37,-.09,83.915,-4.856,5.24,.27,84.053,-1.202,1.69,-.18,84.147,54.429,5.74,1.67,84.149,-6.065,5.71,-.21,84.227,9.291,4.09,.95,84.266,17.04,5.53,.24,84.268,11.035,5.97,1.59,84.291,-80.469,5.65,.6,84.287,26.924,5.83,-.07,84.411,21.142,2.97,-.15,84.436,-28.69,5.28,.49,84.505,7.541,5.87,-.06,84.658,-6.574,5.96,-.22,84.659,30.492,5.4,.45,84.681,-40.707,5.81,-.08,84.686,-2.6,3.77,-.19,84.721,-7.213,4.77,.14,84.796,4.122,4.5,-.1,84.826,29.215,5.98,.14,84.88,-3.565,5.99,.29,84.912,-34.074,2.65,-.12,84.934,25.897,5.18,-.15,84.958,-32.629,5.44,.91,85.19,-1.943,1.74,-.2,85.211,-1.129,4.95,-.2,85.273,.338,5.93,.31,85.324,16.534,4.84,-.12,85.558,-22.374,5.88,.08,85.563,-34.668,5.29,-.03,85.61,65.698,5.62,1.25,85.619,1.475,4.9,1.14,85.725,-6.796,5.97,.45,85.84,-18.558,5.73,-.01,86.116,-22.448,3.59,.48,86.193,-65.736,4.34,.22,86.475,49.826,5.46,.03,86.5,-32.306,5.18,-.27,86.614,-46.597,5.31,1.04,86.627,56.116,5.93,.16,86.645,1.168,5.95,.77,86.69,15.822,6,-.06,86.717,9.522,5.78,.89,86.739,-14.822,3.55,.1,86.805,14.488,5.72,.08,86.821,-51.066,3.85,.17,86.859,17.729,5.47,.3,86.929,13.9,5.28,-.16,86.939,-9.67,2.07,-.17,87.001,6.454,5.26,.23,87.146,-4.095,5.97,.64,87.254,24.567,4.88,1.02,87.293,39.181,4.51,.95,87.387,12.651,4.89,-.07,87.402,-14.484,5.49,.87,87.457,-56.167,4.5,1.07,87.473,-22.972,5.87,.06,87.473,-66.901,5.1,-.13,87.511,9.871,5.79,.88,87.554,4.423,5.96,1.36,87.57,-79.361,5.46,-.08,87.62,14.306,5.54,1.01,87.625,2.025,5.97,.95,87.722,-52.109,5.16,.96,87.74,-35.768,3.12,1.15,87.742,27.968,5.6,.98,87.76,37.306,4.72,1.62,87.83,-20.879,3.76,.98,87.842,-7.518,5.36,-.2,87.873,39.148,3.97,1.13,88.032,-9.042,5.95,.1,88.084,-57.156,5.93,.66,88.093,14.172,5.6,-.05,88.097,19.868,5.96,.55,88.11,1.855,4.76,1.38,88.138,-37.631,5.62,1.05,88.279,-33.801,4.88,-.15,88.332,27.612,4.56,-.01,88.525,-63.09,4.65,1.02,88.596,20.276,4.39,.59,88.682,-11.774,5.62,1.52,88.683,.969,5.99,1.33,88.709,-52.636,5.29,.29,88.712,55.707,4.96,.05,88.719,-39.958,5.55,1.51,88.736,19.75,5.92,-.14,88.741,59.888,5.2,.01,88.746,31.701,5.9,.14,88.793,7.407,.45,1.5,88.875,-37.121,4.97,1.1,88.876,-4.617,5.87,1.17,89.059,-22.84,5.95,1.11,89.087,-31.382,5.52,.38,89.101,-14.168,3.71,.34,89.117,9.509,5.97,-.04,89.206,11.521,5.89,1.11,89.384,-35.283,4.36,-.17,89.499,25.954,4.81,-.09,89.602,1.837,5.89,.22,89.656,-44.035,5.81,1.06,89.707,.553,5.21,.01,89.722,12.808,5.7,.87,89.768,-9.558,5.04,.19,89.787,-42.815,3.96,1.15,89.841,49.925,5.9,1.19,89.882,54.285,3.72,1.01,89.882,44.947,1.9,.08,89.93,37.213,2.65,-.08,89.984,45.937,4.3,1.7,90.014,-3.074,4.53,1.2,90.205,-51.216,5.65,.21,90.244,47.902,5.71,-.01,90.318,-33.912,5.54,1.58,90.429,48.959,5.98,1.44,90.46,-10.598,4.92,-.13,90.596,9.647,4.12,.17,90.815,-26.285,5.03,1.33,90.864,19.691,5.14,-.1,90.98,20.139,4.64,.24,91.03,23.263,4.16,.83,91.056,-6.709,5.19,-.07,91.084,-32.172,5.65,-.19,91.167,-45.079,5.93,.49,91.242,5.42,5.67,1.05,91.243,4.159,5.63,1.04,91.246,-16.484,4.92,.2,91.264,42.982,5.9,.36,91.363,-10.243,5.88,.37,91.363,-35.514,5.8,.03,91.523,-29.759,5.79,.04,91.539,-66.04,5.72,-.02,91.539,-14.935,4.67,.05,91.634,-23.111,5.46,.06,91.646,38.483,5.35,.25,91.661,-4.194,5.37,-.12,91.74,-21.812,5.74,1.58,91.764,-62.155,5.04,1.26,91.765,-34.312,5.82,-.14,91.882,-37.253,5,-.1,91.893,14.768,4.42,-.16,91.924,-19.166,5.28,1.66,91.97,-42.154,5.5,.01,92.184,-68.843,5.06,-.07,92.241,-22.427,5.49,-.01,92.241,2.5,5.7,.07,92.385,22.19,5.93,1.63,92.394,-14.585,5.56,1.15,92.433,23.113,5.75,.19,92.45,-22.774,5.71,.45,92.496,58.936,5.35,1.1,92.543,-40.354,5.54,1.67,92.56,-74.753,5.08,.71,92.575,-54.969,4.72,-.23,92.644,-27.154,5.72,1.07,92.812,-65.589,5.01,1.6,92.885,24.42,5.83,1.11,92.903,48.711,5.78,.1,92.966,-6.55,5.06,-.2,92.985,14.209,4.45,-.18,93.006,19.791,5.76,-.07,93.014,16.13,4.95,-.15,93.084,32.693,5.78,1.65,93.213,65.718,5.36,1.34,93.476,-3.741,5.83,.91,93.619,17.906,5.86,.25,93.653,-4.569,5.83,-.15,93.712,19.156,5.2,.43,93.714,-6.275,3.99,1.32,93.719,22.507,3.31,1.6,93.785,13.851,5.91,-.23,93.785,-20.272,5.88,1.32,93.824,-18.477,5.99,1.06,93.844,29.498,4.32,1.02,93.855,16.143,5.34,-.1,93.874,-4.915,5.99,.1,93.893,-.512,5.62,.51,93.919,59.999,5.37,1.34,93.937,-13.718,5,-.08,93.937,12.551,5.44,.01,94.032,-16.618,5.97,-.17,94.111,12.272,5.04,.43,94.138,-35.141,4.37,.98,94.148,-39.264,6,.16,94.255,-37.737,5.54,1.13,94.278,9.942,5.39,.11,94.29,-37.254,5.88,.14,94.317,5.1,5.7,.61,94.424,-16.816,5.15,1.29,94.478,61.515,5.01,1.84,94.557,-19.967,5.51,-.16,94.711,-9.39,5.36,1.24,94.712,69.32,4.76,.03,94.746,-20.926,5.79,-.15,94.906,59.011,4.44,.03,94.921,-34.397,5.76,-.08,94.928,-7.823,5.27,-.18,94.998,-2.945,4.91,1.61,95.018,14.651,5.67,1.58,95.078,-30.063,3.02,-.16,95.151,-34.144,5.55,-.18,95.353,-11.773,5.48,0,95.442,53.452,5.34,.45,95.528,-33.436,3.85,.86,95.652,12.57,6,.32,95.659,-69.984,5.56,1.51,95.675,-17.956,1.98,-.24,95.733,-56.37,5.6,.24,95.74,22.514,2.87,1.62,95.942,4.593,4.39,.21,95.983,-25.578,5.61,1.56,95.988,-52.696,-.62,.16,96.004,-36.708,5.62,1.03,96.043,-11.53,5.21,1.23,96.058,-60.281,5.78,-0,96.225,49.288,4.92,1.91,96.319,-.946,5.88,.56,96.369,-69.69,5.37,.97,96.432,-48.177,5.76,-.06,96.608,56.285,5.53,.24,96.665,-1.507,5.87,.07,96.704,58.417,5.21,1.54,96.767,-58.002,5.82,1.28,96.807,.299,5.19,1.19,96.815,-.276,5.55,1.38,96.835,2.908,5.55,1.03,96.99,-4.762,5.06,-.17,97.043,-32.58,4.47,-.17,97.142,30.493,5.75,.78,97.156,-17.466,5.76,1.12,97.163,-32.371,5.74,-.16,97.204,-7.033,3.76,-.11,97.241,20.212,4.13,-.12,97.369,-56.853,5.2,1.09,97.454,-50.239,5.28,.37,97.512,46.686,5.88,1.45,97.547,-10.082,5.92,1.37,97.693,-27.77,5.92,-.16,97.696,58.163,5.86,.93,97.805,-35.259,5.82,.81,97.826,-51.826,5.58,.53,97.846,-12.392,5.16,1.26,97.951,11.544,5.22,.18,97.959,-8.158,5.43,1.37,97.964,-23.418,4.34,-.24,97.993,-58.754,5.69,-.06,98.08,4.856,5.88,1,98.089,-37.697,5.25,.98,98.096,-5.869,5.6,.26,98.113,32.455,5.82,.19,98.162,-32.03,5.73,-.18,98.226,7.333,4.47,.02,98.401,14.155,5.57,1.1,98.408,-1.22,5.09,-.13,98.456,-36.232,5.42,1.42,98.647,-32.716,5.62,-.09,98.744,-52.976,4.35,-.02,98.764,-22.965,4.54,-.04,98.8,28.022,5.26,-.01,98.816,.89,5.78,0,98.823,9.988,5.93,1.51,98.851,-36.78,5.59,-.13,99.095,-18.66,5.71,.85,99.137,38.446,5.4,2.77,99.147,-5.211,5.52,-.08,99.171,-19.256,3.95,1.04,99.194,-13.321,5.95,1.56,99.308,-36.991,5.72,-.11,99.41,56.858,5.87,.01,99.422,61.481,5.94,.9,99.428,16.399,1.93,0,99.44,-43.196,3.17,-.1,99.448,-32.34,5.25,1.18,99.473,-18.238,4.42,1.14,99.596,28.984,5.76,-0,99.657,-48.22,5.05,1,99.665,39.391,5.7,1.37,99.705,39.903,5.34,-.07,99.82,-14.146,4.82,1.46,99.833,42.489,4.8,1.24,99.928,-30.471,5.7,1.13,99.949,12.983,5.99,.06,100.012,-80.814,5.61,.21,100.12,77.996,5.75,1.49,100.134,71.749,5.88,1.22,100.244,9.896,4.66,-.23,100.273,.495,5.79,-.09,100.485,-9.168,5.21,1.52,100.601,17.645,5.2,.06,100.771,44.524,5.04,1.48,100.911,3.933,5.88,-.05,100.983,25.131,3.06,1.38,100.997,13.228,4.49,1.17,101.119,-31.07,5.23,-.13,101.189,28.971,5.42,1.45,101.287,-16.716,-1.44,.01,101.322,12.896,3.35,.44,101.346,-31.794,5.92,.49,101.38,-30.949,5.62,-.14,101.474,-52.41,5.81,1.55,101.498,-14.796,5.3,.07,101.559,59.442,4.86,.08,101.559,79.565,5.44,.53,101.635,8.587,5.92,-.17,101.663,-10.107,5.66,-.05,101.685,43.577,5.24,.57,101.706,57.169,5.34,.96,101.713,-14.426,5.28,-.02,101.719,-51.266,5.39,1.33,101.828,-55.54,5.6,1.55,101.833,8.037,4.77,1.4,101.839,-37.93,5.27,-.08,101.905,-8.998,5.08,1.79,101.915,48.789,5.22,1.13,101.965,2.412,4.48,1.1,102.048,-61.941,3.24,.23,102.051,55.704,5.54,.6,102.079,-1.319,5.75,.29,102.241,-15.145,5.39,-.1,102.318,-2.272,5.75,-.1,102.422,32.607,5.72,1.3,102.458,16.203,5.87,-.14,102.46,-32.508,3.5,-.12,102.464,-53.622,4.41,.9,102.478,-46.615,5.14,.46,102.484,-50.615,2.94,1.21,102.591,-17.085,5.77,1.44,102.597,-31.706,5.74,.09,102.606,13.413,5.68,1.33,102.691,41.781,4.99,1.26,102.708,-.541,5.78,.4,102.718,-34.367,4.99,1.38,102.738,67.572,5.14,-.15,102.862,-70.963,5.41,-.11,102.888,21.761,5.28,-.02,102.927,-36.23,5.94,.18,103,23.602,5.68,1.47,103.197,33.961,3.6,.1,103.206,8.38,5.75,.27,103.271,59.449,5.34,.68,103.328,-19.033,5.65,.28,103.387,-20.224,4.82,-.21,103.426,68.888,5.11,-.11,103.533,-24.184,3.89,1.74,103.547,-12.039,4.08,1.42,103.603,-1.127,5.44,.17,103.661,13.178,4.73,.32,103.761,-20.405,5.8,.05,103.828,25.376,5.74,.57,103.906,-20.137,4.66,.37,103.945,-22.941,5.29,-.16,104.028,-14.043,5,1.18,104.034,-17.054,4.36,-.06,104.067,-48.721,4.94,1.67,104.108,9.957,5.9,-.09,104.134,46.274,5.85,-.08,104.144,-79.42,5.45,.04,104.234,46.705,5.88,1.09,104.252,33.681,5.91,.88,104.319,58.423,4.35,.85,104.391,-24.631,5.45,.39,104.405,45.094,4.9,.03,104.605,-34.112,5.07,-.15,104.65,-25.414,5.59,-.16,104.656,-28.972,1.5,-.21,104.738,3.602,5.96,1.06,104.961,-67.916,5.18,1.4,105.017,76.977,4.55,1.36,105.066,16.079,5.73,1.64,105.099,-8.407,5.95,-.07,105.215,-51.403,5.14,1.65,105.275,-25.216,5.64,-.17,105.339,70.808,5.69,1.34,105.43,-27.935,3.49,1.73,105.485,-5.722,5.22,1.69,105.573,15.336,5.78,1.14,105.603,24.215,5.2,.95,105.606,17.756,5.96,1.52,105.639,16.674,5.86,1.66,105.728,-4.239,4.99,-.2,105.756,-23.833,3.02,-.08,105.813,-59.178,5.5,-.12,105.825,9.138,5.96,.13,105.877,29.337,5.93,.59,105.909,10.952,5.14,1.39,105.94,-15.633,4.11,-.11,105.973,-49.584,4.92,.14,105.989,-43.608,5.56,.62,106.012,-42.337,5.2,.2,106.022,-5.324,5.63,1.29,106.027,20.57,4.01,.9,106.076,-56.75,5.14,-.03,106.326,22.637,6,-.03,106.413,9.186,5.78,1.51,106.548,34.474,5.55,.91,106.67,-11.294,5.41,.03,106.779,-40.893,5.8,-.16,106.805,-51.968,5.96,1,106.843,34.009,5.94,1.51,106.844,-23.841,5.75,-.12,106.956,7.471,5.74,1.18,107.092,15.931,5.47,1.02,107.098,-26.393,1.83,.67,107.177,-70.497,5.68,.44,107.187,-70.499,3.78,1.01,107.213,-39.656,4.83,-.18,107.389,-16.235,6,.04,107.429,-25.231,5.69,-.16,107.557,-4.237,4.91,1.02,107.581,-27.491,5.46,1,107.698,-48.932,5.12,1.25,107.785,30.245,4.41,1.26,107.846,26.857,5.75,.13,107.848,-.302,5.44,.31,107.914,39.321,4.91,1.45,107.923,-20.883,5.84,-.04,107.966,-.493,4.15,-.01,108.051,-25.943,5.91,-.17,108.066,-40.499,5.3,.07,108.108,-36.544,5.94,-.14,108.11,24.129,5.85,.4,108.14,-46.759,4.49,.32,108.28,-11.251,5.77,1.51,108.306,-45.183,4.87,-0,108.343,16.159,5.07,1.65,108.347,51.429,5.46,1.64,108.35,-22.674,5.99,1.48,108.385,-44.64,4.42,1.33,108.545,-3.902,5.8,1.58,108.563,-26.352,4.42,-.17,108.565,-9.947,5.9,1.53,108.584,3.111,5.36,1.19,108.636,12.116,5.71,1.01,108.659,-48.272,4.75,-.09,108.675,24.885,5.84,1.55,108.692,-46.85,5.72,-.11,108.703,-26.773,4.01,-.15,108.713,-27.038,5.58,1.22,108.738,-41.426,5.95,-.15,108.838,-30.686,5.36,-.15,108.838,-52.499,5.96,1.1,108.914,7.978,5.78,1.54,108.93,-10.584,5.95,1.17,108.959,47.24,5.54,.58,108.979,59.638,5.2,1.08,108.988,27.897,5.75,1.6,109.061,-15.586,5.46,.08,109.064,-46.775,5.64,1.44,109.133,-38.319,5.81,-.13,109.146,-27.881,4.66,1.59,109.153,-23.316,4.83,1.6,109.206,-36.593,5.03,-.16,109.208,-67.957,3.97,.76,109.286,-37.097,2.71,1.62,109.391,52.131,5.93,1.26,109.509,40.883,5.87,.18,109.518,-43.987,5.86,-.12,109.523,16.54,3.58,.11,109.577,-36.734,4.65,-.1,109.633,49.465,5,.09,109.64,-39.21,5.24,.03,109.659,-36.743,5.11,-.17,109.668,-24.559,4.88,-.16,109.677,-24.954,4.37,-.13,109.714,-26.586,5.29,.96,109.843,2.741,5.9,1.07,109.867,-16.395,5.7,.35,109.948,7.143,5.91,.54,110.031,21.982,3.5,.37,110.089,-52.312,5.5,.48,110.162,-52.086,5.38,-.07,110.229,-26.964,6,-.17,110.243,-14.361,5.59,.97,110.268,-25.892,5.87,1.6,110.323,45.228,5.74,.34,110.487,20.444,5.09,1.53,110.511,36.761,5.12,1.08,110.514,.177,5.99,-.07,110.556,-19.017,4.94,-.04,110.606,-5.983,5.83,.35,110.717,55.281,5.8,-.08,110.753,-31.924,5.4,-.16,110.869,25.05,5.04,.9,110.871,-27.834,5.37,1.54,110.883,-32.202,5.41,-.17,111.024,-29.303,2.45,-.08,111.035,40.672,5.23,1.25,111.139,27.638,5.77,.37,111.167,-16.201,5.18,-.04,111.183,-31.809,5.35,1.07,111.238,51.887,5.8,1.61,111.242,11.669,5.37,.1,111.285,-13.752,5.79,.43,111.355,-25.218,5.79,-.1,111.409,-79.094,5.54,1.28,111.412,9.276,4.99,.99,111.432,27.798,3.78,1.02,111.463,-5.775,5.98,.9,111.591,-51.019,5.09,1.04,111.677,-34.141,5.9,-.15,111.678,49.212,4.61,-0,111.735,20.258,5.94,.34,111.748,-23.086,5.65,-.13,111.783,-17.865,5.6,.31,111.788,8.289,2.89,-.1,111.929,-22.859,5.98,-.09,111.935,21.445,5.2,.46,111.965,-11.557,5.79,.58,111.996,-29.156,5.55,-.05,112.009,6.942,5.22,.22,112.041,8.925,4.33,1.43,112.213,-31.848,5.95,-.16,112.215,48.184,5.7,-.09,112.27,-31.456,5.78,-.18,112.274,-38.812,5.41,-.15,112.278,31.785,4.16,.32,112.308,-43.301,3.25,1.51,112.328,-1.905,5.6,1.49,112.335,28.118,5.07,.12,112.342,-10.327,5.75,1.62,112.357,-7.551,5.86,.49,112.449,12.007,4.55,1.28,112.453,27.916,5.01,1.12,112.464,-23.024,4.85,.24,112.483,49.672,5.35,.47,112.499,-52.651,5.87,1.01,112.629,-54.399,5.95,1.58,112.677,-30.962,4.65,.9,112.72,68.466,5.63,1.1,112.769,82.412,4.92,1.63,112.952,17.086,5.45,1.13,113.024,-8.881,5.9,.54,113.025,1.915,5.24,.23,113.291,-24.711,5.84,.16,113.299,3.29,5.59,.32,113.332,-19.413,5.64,1.12,113.402,15.827,5.27,.06,113.45,-14.524,4.82,1.36,113.463,-36.338,5.42,-.08,113.513,-22.296,4.44,.52,113.566,3.372,5.83,-.02,113.578,-23.474,5.06,.47,113.645,-27.012,5.78,1.04,113.649,31.888,1.58,.03,113.787,30.961,5.34,1.01,113.845,-28.369,4.65,-.11,113.915,-52.534,4.93,1.37,113.981,26.896,4.06,1.54,114.016,-14.493,5.66,-.07,114.132,46.18,5.66,1.56,114.145,5.862,5.89,.6,114.171,-19.702,5.69,-.17,114.183,-48.83,5.69,-.04,114.196,55.755,5.93,1.12,114.32,-4.111,5.14,.44,114.342,-34.968,4.53,-.08,114.474,48.774,5.93,.22,114.575,-25.365,4.69,-.1,114.576,-48.601,5.68,.68,114.637,35.049,5.58,.92,114.683,-36.497,5.78,-.15,114.708,-26.804,3.8,-.16,114.791,34.584,4.89,.41,114.826,5.225,.4,.43,114.864,-38.308,4.84,-.19,114.869,17.674,5.04,1.62,114.933,-38.139,5.73,-.12,114.95,-38.261,5.76,-.07,114.992,-37.579,5.99,-.04,115.056,-19.661,5.92,1.16,115.061,38.344,5.77,1.65,115.097,-15.264,4.98,1.54,115.127,87.02,5.05,1.6,115.244,23.018,5.93,1.56,115.302,48.132,5.58,1.01,115.312,-9.551,3.94,1.02,115.316,-38.533,5.41,-.13,115.397,3.625,5.95,-.03,115.455,-72.606,3.93,1.03,115.466,13.48,5.79,1.67,115.513,14.209,5.55,1.64,115.701,-26.351,5.64,.99,115.738,-45.173,5.04,.77,115.752,58.71,4.93,.1,115.8,-36.05,5.6,-.13,115.828,28.884,4.23,1.12,115.885,-28.411,4.63,1.63,115.925,-40.934,5.12,1.1,115.952,-28.955,3.94,.16,116.017,50.434,5.31,-0,116.029,25.784,5.3,1.53,116.04,-36.062,5.8,.32,116.112,24.398,3.57,.93,116.142,-24.674,5.62,-.19,116.142,-37.943,5.89,-.12,116.314,-37.969,3.62,1.71,116.329,28.026,1.16,.99,116.396,-34.172,5.36,.59,116.487,-14.564,5.03,.34,116.509,-6.772,5.49,1.38,116.531,18.51,4.89,1.43,116.544,-37.934,5.87,-.11,116.567,10.768,5.25,.02,116.664,37.517,5.15,1.59,116.667,65.456,5.93,1.18,116.802,-22.52,5.9,-.18,116.854,-38.511,5.07,-.11,116.876,33.416,5.14,1.64,116.881,-46.608,5.22,-.15,116.986,-12.193,5.48,.48,117.022,-25.937,4.4,-.07,117.084,-47.078,4.69,1.04,117.257,-24.912,5.32,.75,117.278,-56.41,5.57,1.12,117.304,-46.858,5.82,-.14,117.304,-60.284,5.78,.43,117.31,-46.373,4.1,-.16,117.311,-35.243,5.94,-.05,117.324,-24.86,3.34,1.22,117.397,-33.289,5.61,1.62,117.421,-66.196,5.78,-.04,117.422,-17.228,5.17,1.28,117.544,-9.183,5.6,1.45,117.599,-50.51,5.89,1.09,117.925,1.767,5.12,-.12,117.929,-21.174,5.62,.96,117.943,-13.898,5.16,.6,118.054,-40.576,3.71,1.01,118.065,-34.705,5.01,.47,118.079,-14.846,5.69,.37,118.124,-54.367,5.7,-.15,118.161,-38.863,4.49,-.19,118.199,-5.428,5.76,.41,118.265,-36.364,5.44,1.16,118.265,-49.613,4.63,-.23,118.326,-48.103,4.22,-.13,118.374,26.766,4.97,.1,118.546,-35.877,5.48,-.17,118.678,47.565,5.47,1.46,118.722,-57.303,5.62,1.3,118.881,8.863,5.86,.37,118.916,19.884,5.38,-.04,119.078,-60.526,5.74,1.55,119.195,-52.982,3.46,-.18,119.215,-22.88,4.2,.72,119.241,-43.5,5.36,-.17,119.248,15.79,5.8,1.28,119.327,-44.11,5.08,-.17,119.417,-30.335,4.76,.15,119.445,-60.303,5.59,.57,119.466,-45.578,5.14,1.26,119.56,-49.245,4.47,-.18,119.586,2.225,5.3,.93,119.711,-60.825,5.77,-.08,119.757,-45.216,5.98,-.14,119.774,-23.31,5.09,1.11,119.868,-39.297,5.22,.4,119.906,-60.587,5.19,1.76,119.934,-3.68,4.93,1.21,119.967,-18.399,4.61,.09,120.049,73.918,5.37,1.42,120.083,-63.568,4.81,-.17,120.197,17.309,5.6,1.32,120.208,-54.151,5.87,-.13,120.233,25.393,5.87,1.02,120.306,-1.393,4.69,1.48,120.308,4.88,5.65,.01,120.337,59.047,5.78,.42,120.376,16.455,5.99,-.02,120.406,-37.284,5.9,.15,120.566,2.335,4.39,1.25,120.687,-41.31,5.52,-.15,120.767,-32.464,5.83,1.23,120.879,27.794,4.94,1.13,120.896,-40.003,2.21,-.27,121.067,-32.675,5.25,1.88,121.177,-50.59,5.96,1.21,121.196,79.48,5.39,-.04,121.266,-53.108,5.52,1.35,121.269,13.118,5.14,.02,121.577,22.636,5.96,1.65,121.668,-45.266,5.04,1.49,121.825,-20.554,5.33,.1,121.886,-24.304,2.83,.46,121.941,21.582,5.3,.64,121.983,-68.617,4.35,-.11,122.114,51.507,4.78,.05,122.148,-2.984,4.36,.97,122.253,-61.302,4.74,.44,122.257,-19.245,4.4,-.16,122.29,-48.684,5.66,-.1,122.369,-16.249,5.66,-.15,122.383,-47.337,1.75,-.14,122.39,-56.085,5.66,.2,122.4,-44.123,5.2,-.17,122.43,-47.937,5.23,-.2,122.516,58.248,5.91,1.36,122.613,25.507,5.73,.82,122.666,-13.799,5.53,.49,122.795,-48.462,5.83,-.15,122.818,-12.927,4.72,.94,122.84,-39.618,4.44,1.59,122.858,-42.987,4.73,.16,122.888,-7.772,5.36,.89,123,-46.644,5.77,.63,123.053,17.648,4.67,.53,123.128,-46.264,6,-.11,123.203,68.474,5.34,1.04,123.287,29.657,5.62,-.07,123.333,-15.788,4.99,1.07,123.373,-35.9,4.78,-.11,123.393,-50.196,5.52,1.65,123.401,-46.992,5.14,-.14,123.459,56.452,5.88,1.02,123.493,-36.322,5.09,-.18,123.512,-40.348,4.42,1.17,123.555,-35.49,5.77,1.02,123.6,-45.834,5.86,-.18,123.816,-62.916,5.16,.09,124.129,9.185,3.53,1.48,124.46,59.571,5.63,.18,124.573,-35.452,5.59,1.25,124.578,-65.613,5.06,1.13,124.6,-12.632,5.95,.75,124.632,-76.92,4.05,.41,124.639,-36.659,4.44,.22,124.822,62.507,5.73,.89,124.885,75.757,5.55,.9,124.954,-71.515,5.33,-.06,125.002,-71.505,5.63,-.1,125.016,27.218,5.13,.49,125.087,20.748,5.8,1.14,125.109,57.743,5.89,.42,125.134,24.022,5.92,-.04,125.161,-77.484,4.34,1.16,125.168,72.407,6,1.54,125.3,-57.973,5.96,-.09,125.338,-36.484,5.18,-.19,125.338,-20.079,5.58,.77,125.346,-33.054,4.83,1.42,125.478,-17.586,5.71,1.05,125.519,-73.4,5.28,.01,125.629,-59.51,1.86,1.2,125.632,-48.49,4.79,-.15,125.708,-26.348,5.88,.38,125.709,43.188,4.25,1.55,125.725,-7.543,5.92,1.64,125.73,-52.124,5.89,.02,125.841,18.332,5.94,.17,125.952,53.22,5.52,.12,126.083,-80.914,5.67,1.02,126.146,-3.751,5.61,.48,126.23,-23.154,5.67,.07,126.238,-42.77,5.97,-.16,126.266,-24.046,5.32,1.48,126.38,-51.727,5.18,-.16,126.398,2.102,5.74,1.53,126.415,-3.906,3.91,-.01,126.434,-66.137,3.77,1.13,126.465,-64.601,5.95,.97,126.466,-42.153,5.45,-.14,126.478,7.564,5.13,.93,126.482,-14.93,5.96,.17,126.613,-3.987,5.6,.22,126.615,27.894,5.58,1.42,126.675,-12.535,5.52,1.17,126.683,12.655,5.56,1.61,126.82,-70.094,5.51,-.02,126.902,-53.089,5.08,.26,126.998,-35.114,5.75,-.15,127.156,14.211,5.94,.2,127.27,-47.929,5.33,-.14,127.281,-44.16,5.82,-.16,127.365,-44.725,5.03,-.17,127.44,-46.332,5.98,-.13,127.442,67.297,5.89,.97,127.566,60.718,3.35,.86,127.619,-32.159,5.61,1.51,127.877,24.081,5.71,.33,127.879,-19.578,5.42,-.06,127.899,18.094,5.33,1.57,128.021,-53.212,5.68,.58,128.177,20.441,5.33,1.25,128.229,38.016,5.88,1.11,128.41,-38.849,5.92,-.11,128.431,4.757,5.89,1.07,128.507,-2.152,5.8,.01,128.65,65.145,5.47,.21,128.682,-49.944,5.01,1.3,128.683,36.42,5.76,.05,128.815,-58.225,5.27,-.13,128.832,-58.009,4.84,.98,128.868,-7.982,5.72,-0,128.87,-26.843,5.95,.39,128.962,6.62,5.91,.53,128.967,-50.97,5.79,-.13,129.274,9.656,5.92,.08,129.328,-62.853,5.45,1.01,129.411,-42.989,4.11,.11,129.414,5.704,4.14,0,129.467,-26.255,5.24,-.03,129.579,32.802,5.96,1.11,129.592,53.401,5.66,.96,129.689,3.341,4.45,1.22,129.772,-70.387,5.19,.01,129.783,-22.662,5.05,.72,129.799,65.021,5.63,.62,129.823,52.712,5.91,1.17,129.849,-53.44,5.45,-.13,129.927,-29.561,4.86,.9,129.99,-53.055,5.18,-.15,130.006,-12.475,4.98,1.42,130.026,-35.308,3.97,.94,130.053,64.328,4.59,1.18,130.073,-53.015,5.56,-.12,130.073,-52.922,3.6,-.17,130.08,-40.264,5.2,-.03,130.147,-45.191,5.67,1.66,130.154,-59.761,4.31,-.12,130.156,-46.649,3.77,.67,130.255,45.834,5.35,.99,130.272,-48.923,5.9,-.19,130.305,-47.317,4.74,.14,130.331,-78.963,5.46,-.1,130.431,-15.943,4.87,1.06,130.487,-45.411,5.2,.17,130.567,-48.099,5.48,-.17,130.579,-53.1,5.49,-.13,130.606,-53.114,4.83,-.17,130.801,12.681,5.62,.43,130.806,3.399,4.3,-.19,130.821,21.468,4.66,.01,130.898,-33.186,3.68,-.18,130.918,-49.823,5.15,-.2,130.918,-7.234,4.63,.84,131.1,-42.649,4.05,.87,131.171,18.154,3.94,1.08,131.176,-54.709,1.93,.04,131.188,10.082,5.63,-.07,131.216,-37.147,5.74,-.14,131.48,-79.504,5.79,1.59,131.507,-46.041,3.87,.01,131.51,-2.049,5.7,1.1,131.594,-13.548,4.32,.9,131.627,-45.913,5.43,.24,131.674,28.76,4.03,1.01,131.677,-56.77,4.5,-.17,131.694,6.419,3.38,.69,131.733,12.11,5.89,.12,131.812,-1.897,5.28,.06,131.828,-46.155,5.71,.55,132.108,5.838,4.35,-.04,132.34,-3.443,5.3,-.08,132.413,-40.32,5.47,.07,132.448,-45.308,4.94,.04,132.465,-32.781,5.19,.88,132.509,-29.463,5.86,.95,132.588,-42.09,6,-.11,132.633,-27.71,4.02,1.27,132.639,-46.529,5.09,-.2,132.645,-66.793,5.34,.42,132.893,-7.177,5.55,.15,132.902,-57.634,5.59,-.1,132.987,43.727,5.15,.97,133.042,42.003,5.98,1.25,133.049,45.313,5.96,1.23,133.144,32.474,5.67,.22,133.149,28.331,5.96,.87,133.161,-48.359,5.92,-.15,133.2,-38.724,5.79,1.51,133.344,61.962,5.72,.3,133.453,-60.354,5.78,-.09,133.461,-47.521,5.31,.28,133.561,30.579,5.4,1.05,133.762,-60.645,3.84,-.1,133.799,-54.966,5.7,.48,133.802,-18.241,5.75,1.33,133.848,5.946,3.11,.98,133.881,-27.682,4.87,.14,133.915,27.927,5.23,1,133.982,11.626,5.44,1.46,134.08,-52.724,4.68,-.12,134.127,40.202,5.9,.38,134.142,-16.709,5.95,1.54,134.156,64.604,5.57,.88,134.171,-85.663,5.43,.31,134.208,45.632,5.72,1.12,134.236,32.91,5.44,.18,134.243,-59.229,4.93,-.18,134.312,15.323,5.22,.15,134.397,15.581,5.68,.21,134.482,-48.573,5.88,1.06,134.622,11.858,4.26,.14,134.683,-16.133,5.8,.52,134.718,-47.235,5.17,.27,134.802,48.042,3.12,.22,134.851,-59.084,5.17,.42,134.886,32.419,5.23,.91,135.023,-41.254,4.45,.65,135.16,41.783,3.96,.46,135.191,-60.964,5.8,1.21,135.286,-68.684,5.89,1.63,135.337,-41.864,5.56,-.14,135.351,32.252,5.89,.09,135.436,-52.189,5.23,-.12,135.492,-.483,5.64,1.16,135.612,-66.396,4,.14,135.636,67.63,4.74,1.54,135.684,24.453,5.45,-.04,135.687,7.298,5.85,1.1,135.906,47.157,3.57,.01,136.002,54.284,5.74,.03,136.039,-47.098,3.75,1.17,136.287,-72.603,4.47,.61,136.35,48.53,5.48,.47,136.41,-70.538,4.66,-.15,136.493,5.092,4.99,1.19,136.632,38.452,4.56,1.04,136.937,10.668,5.23,-.09,136.999,-43.433,2.23,1.67,137,29.654,5.42,.89,137.012,-25.858,4.62,1.59,137.098,66.873,5.15,1.51,137.176,-8.589,5.6,-.06,137.197,26.629,5.95,.65,137.213,33.882,5.95,.58,137.218,51.605,4.46,.29,137.268,-18.328,5.73,0,137.298,-12.358,5.76,.94,137.34,22.045,5.16,.97,137.398,-8.788,5.47,1,137.485,-30.365,5.59,.18,137.598,67.134,4.8,.49,137.729,63.514,4.67,.38,137.742,-58.967,3.43,-.19,137.768,-44.868,4.99,.22,137.82,-62.317,3.96,-.18,137.889,-46.584,5.78,-.22,137.995,-19.748,5.72,.98,138.127,-43.613,5.56,-.11,138.232,-59.414,5.54,.85,138.3,-69.717,1.67,.07,138.394,-47.338,5.92,-.05,138.451,43.218,5.3,-.13,138.534,-44.146,5.85,-.11,138.575,-55.57,5.26,.98,138.586,61.423,5.18,.6,138.591,2.314,3.89,-.06,138.602,-43.227,5.24,-.14,138.738,-37.602,5.85,.83,138.808,14.941,5.36,1.32,138.809,34.633,5.98,.84,138.903,-38.57,4.92,1.08,138.938,-37.413,4.63,.47,138.957,56.741,5.28,1.57,138.969,72.946,5.93,.18,139.047,54.022,4.8,.2,139.05,-57.541,4.34,1.6,139.096,-44.266,5.12,1.64,139.172,-8.745,5.49,-.08,139.174,-6.353,5.24,1.17,139.238,-39.401,5.31,1.17,139.273,-59.275,2.21,.19,139.282,-14.574,5.83,1.05,139.322,-68.69,5.38,.41,139.355,-74.894,5.28,.02,139.365,-74.735,5.86,-.02,139.38,46.817,5.96,.06,139.524,-51.051,5.26,-.06,139.608,35.364,5.94,.18,139.677,-51.561,5.83,.47,139.711,36.803,3.82,.07,139.888,-15.835,5.79,1.28,139.943,-11.975,4.77,.93,140.121,-9.556,4.8,.91,140.237,-62.405,4.79,.93,140.264,34.393,3.14,1.55,140.373,-25.965,4.71,1.63,140.43,56.699,5.79,1.51,140.458,-55.515,5.61,.19,140.462,-42.195,5.56,1.64,140.528,-55.011,2.47,-.14,140.6,-46.047,5.74,.9,140.801,-28.834,4.71,.89,141.023,-61.649,5.99,1.06,141.038,-80.787,5.34,.45,141.164,26.182,4.47,1.22,141.35,-5.117,5.6,1.52,141.363,-61.95,5.77,.14,141.575,-53.379,5.09,-.1,141.776,-71.602,5.46,1.08,141.827,-22.344,4.72,1.15,141.897,-8.659,1.99,1.44,141.945,-6.071,5.38,.64,142.114,9.057,5.4,.6,142.122,8.188,5.72,1.04,142.127,-66.702,5.9,.01,142.167,45.602,5.4,.99,142.196,-62.273,5.91,1.1,142.287,-2.769,4.59,.41,142.303,-20.749,5.66,1.59,142.311,-35.951,4.51,1.41,142.477,-26.59,5.49,1.34,142.521,-51.517,5.45,-.08,142.594,-15.577,5.86,1.19,142.598,-58.362,5.88,1.68,142.675,-40.467,3.6,.37,142.68,33.656,5.87,1.03,142.692,-31.889,5.75,.07,142.805,-57.034,3.16,1.54,142.882,63.062,3.65,.36,142.884,-31.872,5.91,.26,142.885,35.103,5.39,1.54,142.888,-35.715,5.86,1.29,142.901,-73.081,5.46,1.56,142.93,22.968,4.32,1.54,142.986,11.3,4.99,1.05,142.99,9.716,5.07,1.36,142.995,-1.185,4.54,.11,143.08,-40.649,5.35,.9,143.085,-19.4,5.74,.14,143.214,51.677,3.17,.47,143.232,-13.517,5.95,1.5,143.302,-21.116,5.02,1.02,143.358,-22.864,5.92,.02,143.436,-49.005,5.12,-.11,143.472,-80.941,5.07,-.14,143.537,-51.255,5.01,-.18,143.556,36.398,4.54,.91,143.611,-59.23,4.08,-.01,143.62,69.83,4.54,.78,143.636,-5.915,5.56,1.16,143.706,52.051,4.47,.03,143.723,72.206,5.77,.53,143.766,39.621,4.81,.99,143.915,35.81,5.4,.77,144.179,31.162,5.57,1.59,144.206,-49.355,4.34,.17,144.251,-25.297,5.68,1.12,144.261,16.438,5.73,1.22,144.272,81.326,4.28,1.49,144.291,-32.179,5.62,1.02,144.303,-53.669,5.44,.14,144.303,6.836,5,1.05,144.368,-36.096,5.96,1.12,144.506,-43.191,5.51,.98,144.591,40.24,5.28,.22,144.614,4.649,4.68,1.31,144.838,-61.328,4.51,-.07,144.866,67.272,5.96,1.53,144.964,-1.143,3.9,1.31,145.077,-14.332,5.07,-.15,145.177,-57.984,5.3,.2,145.259,-57.26,5.8,1.08,145.288,9.892,3.52,.52,145.321,-23.591,4.76,-.12,145.396,31.278,5.9,1.58,145.45,-55.214,5.99,-.12,145.501,39.758,5.61,.95,145.56,-23.916,4.93,.53,145.562,69.237,5.72,1.13,145.738,72.253,5.15,1.03,145.889,29.974,5.64,.11,145.926,-53.891,5.56,-.04,145.933,14.022,5.36,1.61,146.05,-27.77,4.78,.52,146.312,-62.508,3.69,1.01,146.463,23.774,2.97,.81,146.542,6.709,5.8,1.64,146.586,-76.776,5.43,.9,146.597,11.81,5.67,1.49,146.598,1.786,5.65,.34,146.626,-44.755,5.58,-.18,146.632,57.128,5.09,1.59,146.775,-65.072,2.92,.27,147.147,46.021,5.08,.62,147.367,-37.187,5.95,1.25,147.488,-45.733,5.09,-.1,147.675,-46.934,5.72,1.08,147.732,-62.745,5.56,1.32,147.747,59.039,3.78,.29,147.8,-59.426,5.79,1.35,147.832,-46.194,5.62,1.17,147.87,-14.847,4.11,.92,147.919,-46.548,4.58,1.17,147.971,24.395,5.29,.23,148.026,54.064,4.55,.04,148.127,-8.105,5.07,.04,148.191,26.007,3.88,1.22,148.429,5.959,5.9,1.66,148.459,-51.147,5.95,-.15,148.551,-25.932,4.87,1.2,148.574,-45.283,5.72,-.11,148.714,-50.244,5.71,.01,148.718,-19.009,4.94,1.56,148.929,49.82,5.27,.09,149.108,8.933,5.85,1.13,149.148,-33.419,5.83,1.2,149.216,-54.568,3.52,-.07,149.307,57.418,5.97,.9,149.421,41.056,5.11,.48,149.556,12.445,5.26,-.04,149.595,72.879,5.86,1.16,149.718,-35.891,5.23,.3,149.901,29.645,5.75,1.06,149.965,56.812,5.5,1.49,150.053,8.044,4.68,1.59,150.183,-82.215,5.53,.04,150.253,31.924,5.37,.68,150.5,-60.421,5.93,.26,150.704,21.949,5.68,-.18,151.087,-24.285,5.7,.3,151.151,53.892,5.71,.51,151.281,-13.065,4.6,-.09,151.547,-47.37,5.06,.88,151.79,-17.142,5.59,1.49,151.833,16.763,3.48,-.03,151.857,35.245,4.49,.19,151.976,9.998,4.39,1.45,151.984,-.372,4.48,-.03,152.093,11.967,1.36,-.09,152.178,-65.815,5.26,.97,152.234,-51.811,4.85,-.12,152.376,-68.683,5.8,.01,152.524,-12.816,5.3,.37,152.531,-8.408,5.91,.03,152.647,-12.354,3.61,1.01,152.657,-41.715,5.98,1.24,152.733,-8.418,5.64,1.3,152.803,37.402,5.86,1.28,152.944,-58.06,5.7,-.12,153.202,4.615,5.77,1.18,153.345,-51.233,5.27,.26,153.367,-51.756,5.78,.14,153.378,-66.373,5.15,.22,153.434,-70.038,3.29,-.07,153.441,-40.346,5.91,1.2,153.684,-42.122,3.85,.05,153.881,-43.112,5.59,1.52,154.06,29.311,5.49,.02,154.135,23.503,5.95,.66,154.17,13.728,5.42,1.65,154.173,23.417,3.43,.31,154.174,25.371,5.84,1.21,154.271,-61.332,3.39,1.54,154.274,42.914,3.45,.03,154.311,23.106,5.81,.5,154.407,-8.069,5.25,.34,154.508,65.108,5.74,.16,154.532,-28.992,5.52,.28,154.618,-41.669,5.97,-.06,154.658,-56.11,5.8,.48,154.771,-64.676,5.66,.04,154.862,48.397,6,1.02,154.903,-55.029,4.59,1.6,154.934,19.471,4.78,.45,154.993,19.841,2.01,1.13,155.07,-47.699,5.66,1.67,155.228,-56.043,4.5,-.1,155.264,68.748,5.88,.24,155.544,41.23,5.73,.53,155.582,-41.65,4.82,1.09,155.582,41.499,3.06,1.6,155.742,-66.901,4.97,-.13,155.776,33.908,5.89,.15,155.86,-4.074,5.93,-.05,155.872,-38.01,5.34,.25,156.033,65.566,4.94,-.05,156.036,33.718,5.52,1.19,156.099,-74.032,3.99,.37,156.248,-58.576,5.93,.32,156.313,8.785,5.61,1.63,156.435,-7.06,5.6,1.53,156.478,33.796,4.72,.26,156.523,-16.836,3.83,1.46,156.704,-54.877,5.58,1.56,156.788,-31.068,4.28,1.43,156.852,-57.639,4.65,.47,156.855,-65.705,6,.09,156.867,41.601,6,.17,156.97,-58.739,3.81,.32,156.971,36.707,4.2,.91,157.219,-64.172,5.27,1.86,157.37,-2.739,5.19,-.05,157.371,-29.664,5.58,1.42,157.397,-30.607,5.57,-.04,157.423,84.252,5.52,.24,157.527,38.925,5.79,.09,157.573,-.637,5.08,-.14,157.584,-71.993,4.72,.04,157.657,55.98,4.82,.54,157.749,-13.588,5.59,-.03,157.759,-73.222,4.94,1.68,157.769,82.559,5.25,.4,157.841,-53.715,4.89,.5,157.964,32.38,5.9,.11,157.989,-45.067,5.76,-.19,158.006,-61.685,3.3,-.09,158.049,14.137,5.43,1.7,158.14,-44.618,5.91,.92,158.199,-58.667,5.98,.29,158.203,9.307,3.84,-.15,158.237,-47.003,5.02,1.04,158.308,40.426,4.72,.22,158.379,34.989,5.57,.03,158.504,-23.745,5.08,1.6,158.7,6.954,5.07,.92,158.759,8.65,5.67,.06,158.773,75.713,4.86,.96,158.79,57.083,5.16,.35,158.804,-39.563,5.5,3.02,158.867,-78.608,4.11,1.58,158.897,-57.558,4.45,1.6,159.085,-59.564,5.08,1.17,159.135,-12.23,5.71,.53,159.307,-27.413,4.87,1.63,159.326,-48.226,3.84,.3,159.363,-58.733,5.47,.5,159.389,-13.384,4.89,2.8,159.511,-57.256,5.89,-.13,159.646,-16.877,4.91,.92,159.68,31.976,4.68,.82,159.688,-59.183,4.69,1.56,159.748,-58.817,5.96,1.69,159.774,53.668,5.55,1.27,159.782,37.91,5.84,.59,159.827,-55.603,4.29,1.02,160.048,-65.1,5.51,-.16,160.451,68.444,5.74,1.31,160.465,-79.783,5.97,-.07,160.486,65.716,5.12,1.21,160.559,-64.466,4.76,-.14,160.669,-59.216,5.36,.21,160.68,-32.716,5.63,.01,160.739,-64.394,2.74,-.22,160.758,26.326,5.51,.16,160.767,69.076,5.01,1.41,160.837,4.748,5.77,1.17,160.854,23.188,5.08,.04,160.885,-60.567,4.58,1.7,160.887,46.204,5.18,.32,160.931,57.199,5.79,-.04,160.963,-64.249,5.74,.01,161.029,-63.961,4.8,-.13,161.267,67.411,5.95,2.38,161.318,-80.47,5.46,.96,161.446,-80.54,4.45,-.19,161.466,30.682,5.36,-.05,161.569,-64.515,5.33,-.1,161.602,18.892,5.5,1.13,161.605,14.195,5.49,.91,161.623,-64.263,5.23,-.08,161.692,-49.42,2.69,.9,161.713,-64.383,4.87,-.15,161.717,-17.297,5.44,.11,161.739,-56.757,5.14,-.08,162.023,-59.919,5.98,.27,162.059,-31.688,5.87,.03,162.169,-1.959,5.92,1.61,162.314,10.545,5.32,.04,162.352,-59.324,5.85,.01,162.406,-16.194,3.11,1.23,162.431,-9.853,5.85,1.07,162.488,-34.058,5.61,.04,162.575,-8.898,5.8,.16,162.773,-3.093,5.95,1.48,162.796,56.582,5.66,1.13,162.849,59.32,5.57,1.16,163.129,-57.24,5.26,.13,163.328,34.215,3.79,1.04,163.373,-20.139,5.23,.48,163.374,-58.853,3.78,.94,163.378,69.854,5.91,1.01,163.393,54.585,5.12,1.35,163.425,-70.72,5.99,-.02,163.432,-2.129,5.45,.97,163.495,43.19,4.66,-.04,163.574,-13.758,5.65,.83,163.623,-61.827,5.95,1.74,163.742,34.035,5.73,1.03,163.822,-60.517,5.93,1.06,163.903,24.75,4.3,.02,163.927,.737,5.91,.42,163.935,33.507,5.02,1.1,164.006,6.185,5.91,1.26,164.179,-37.138,4.6,1.01,164.283,-50.765,5.9,.17,164.807,-33.738,5.7,.37,164.867,40.43,5.03,.62,164.879,-16.354,5.88,1.6,164.887,36.093,5.99,1.59,164.944,-18.299,4.08,1.08,164.997,-43.807,5.81,-.06,165.039,-42.226,4.37,.12,165.049,-14.083,5.86,1.5,165.061,45.526,5.47,1.47,165.14,3.618,4.84,1.14,165.187,6.101,4.98,.17,165.21,39.212,5.06,.26,165.457,-2.485,4.73,1.59,165.46,56.382,2.34,.03,165.582,20.18,4.42,.05,165.812,-11.303,5.51,.94,165.903,-.001,5.95,1.22,165.932,61.751,1.81,1.06,166.13,-47.679,5.67,.26,166.226,-35.805,5.43,.02,166.254,7.336,4.62,.33,166.333,-27.294,4.92,.37,166.49,-27.288,5.69,-.07,166.635,-62.424,4.62,.99,166.708,-70.878,5.58,-.07,166.726,1.956,5.52,.95,166.82,-42.639,5.15,.03,167.142,-61.947,5.11,.2,167.148,-58.975,3.93,1.23,167.183,-28.081,5.43,.07,167.204,24.659,5.7,.08,167.329,36.309,5.71,1.4,167.41,43.208,5.89,1.56,167.416,44.498,3,1.14,167.472,-32.367,5.79,.03,167.915,-22.826,4.46,.03,168.138,-49.101,5.37,.17,168.15,-60.318,4.59,.54,168.188,-64.17,5.22,-.08,168.311,-44.372,5.77,1.66,168.378,-59.619,5.74,-.11,168.414,-53.232,5.75,1.31,168.44,-.07,5.4,-.02,168.508,8.061,5.79,1.13,168.527,20.524,2.56,.13,168.56,15.43,3.33,-0,168.801,23.096,4.56,1.66,168.966,13.308,5.31,1.19,169.165,-3.652,4.45,.21,169.174,49.476,5.88,1.1,169.322,2.011,5.18,1.51,169.547,31.531,3.79,.61,169.62,33.094,3.49,1.4,169.729,1.65,5.9,1.04,169.783,38.186,4.76,.11,169.819,-64.582,5.99,.47,169.835,-14.778,3.56,1.11,170.252,-54.491,3.9,-.16,170.284,6.029,4.05,-.06,170.707,43.483,4.99,1,170.784,-56.779,5.82,-0,170.803,-36.165,5,1.46,170.839,-64.955,5.09,-.06,170.841,-18.78,5.08,.44,170.981,10.53,4,.42,171.01,1.408,5.39,.94,171.046,-72.257,5.55,.02,171.153,-10.859,4.81,1.56,171.22,-17.684,4.06,.22,171.245,11.43,5.8,1.38,171.373,-36.063,5.21,.98,171.388,-37.748,5.87,1.5,171.402,16.456,5.58,.39,171.43,-63.972,5.18,.49,171.488,55.85,5.73,.99,171.648,-61.115,5.22,-.08,171.697,-53.16,5.8,.52,171.79,-12.357,5.93,.49,171.984,2.856,4.95,1,172.146,-42.674,5.14,-.03,172.267,39.337,5.3,.02,172.269,61.778,5.83,.38,172.411,-24.464,5.77,.07,172.424,15.413,5.74,1.37,172.579,-3.003,4.77,1.53,172.621,18.41,5.54,1.06,172.63,43.173,5.94,.52,172.851,69.331,3.82,1.61,172.942,-59.442,5.07,1.03,172.953,-59.516,5.12,.43,173.068,-29.261,4.93,.54,173.083,-66.962,5.89,1.14,173.086,61.083,5.46,.52,173.198,-7.827,5.94,1.38,173.2,-40.436,5.64,1.58,173.226,-31.087,5.13,1.58,173.25,-31.858,3.54,.95,173.405,-40.587,5.39,.12,173.591,3.06,5.76,.48,173.623,-32.831,5.96,.81,173.677,16.797,5.95,-.16,173.69,-54.264,4.62,-.08,173.737,-49.136,5.5,1.04,173.77,54.785,5.63,1.03,173.805,-47.373,5.64,1.68,173.945,-63.02,3.11,-.04,173.982,-47.642,5.26,.26,174.012,69.323,5.19,.97,174.075,27.781,5.8,.25,174.093,-61.052,5.84,-.1,174.146,-33.57,5.71,1.02,174.171,-9.802,4.7,-.07,174.237,-.824,4.3,.98,174.252,-61.283,5.14,1.1,174.315,-75.897,5.64,.36,174.392,-47.747,5.46,1.23,174.452,-67.62,5.94,1.01,174.53,-61.827,5.15,-.04,174.586,43.625,5.56,.35,174.615,8.134,5.24,1.5,174.667,-13.202,5.48,.52,174.873,-65.398,5.01,.8,175.053,-34.745,4.7,-.07,175.177,-53.969,5.95,1.67,175.196,21.353,5.26,.98,175.224,-62.09,4.93,1.11,175.263,34.202,5.31,.72,175.333,-43.096,5.54,.04,175.393,31.746,5.73,.44,175.433,-32.499,5.2,1.48,175.618,66.745,5.32,1.27,175.863,-37.19,5.98,1.45,175.88,-62.489,5,.78,176.191,-18.351,4.71,.96,176.321,8.258,4.84,.17,176.402,-66.729,3.63,.16,176.433,-45.69,5.28,-.12,176.465,6.529,4.04,1.5,176.513,47.779,3.69,1.18,176.628,-61.178,4.11,.9,176.63,-40.5,4.89,.66,176.732,55.628,5.27,1.28,176.83,-57.697,5.42,1.66,176.979,8.246,5.31,.04,176.996,20.219,4.5,.55,177.061,-66.815,4.75,1.52,177.161,14.284,5.9,.3,177.188,-26.75,5.1,1.59,177.265,14.572,2.14,.09,177.421,-63.788,4.3,-.15,177.424,34.932,5.73,.47,177.486,-70.226,4.98,1.36,177.614,-62.649,5.68,.23,177.674,1.765,3.59,.52,177.759,-5.333,5.62,1.06,177.786,-45.173,4.47,1.28,177.923,-30.835,5.85,.55,177.963,-65.206,4.89,-.12,178.043,-56.988,5.56,.07,178.227,-33.908,4.29,-.1,178.458,53.695,2.41,.04,178.677,-25.714,5.26,.88,178.75,-63.279,5.89,.21,178.763,8.444,5.58,.94,178.917,-28.477,5.93,1.5,178.919,15.647,5.53,.12,178.993,56.599,5.83,1.1,179.004,-17.151,5.17,-.02,179.417,-62.449,5.59,-.15,179.563,-56.317,5.44,-.06,179.699,-64.34,5.59,.17,179.823,33.167,5.95,1.15,179.907,-78.222,4.88,-.05,179.987,3.655,5.36,-0,180.185,-10.446,5.54,.76,180.213,-19.659,5.28,-.19,180.218,6.614,4.65,.12,180.415,36.042,5.59,1.02,180.528,43.046,5.22,.28,180.657,-69.192,5.89,-.08,180.756,-63.313,4.32,.28,180.915,-42.434,5.15,.42,181.069,21.459,5.89,.25,181.08,-63.166,4.72,-.08,181.162,-68.329,5.34,-.01,181.194,-76.519,5.04,1.49,181.238,-60.968,5.95,1.69,181.302,8.733,4.12,.97,181.313,76.906,5.78,1.03,181.596,-65.71,5.95,.61,181.72,-64.614,4.14,.35,181.958,-75.367,5.17,1.28,182.022,-50.661,4.46,-.16,182.061,-48.693,5.34,-.01,182.09,-50.722,2.58,-.13,182.103,-24.729,4.02,.33,182.224,-44.326,5.75,.24,182.227,-41.232,5.51,-.1,182.422,1.898,5.95,1.12,182.514,5.807,5.72,.35,182.531,-22.62,3.02,1.33,182.75,81.71,6,1.62,182.766,-23.602,5.45,.06,182.913,-52.368,3.97,-.16,182.963,25.87,5.66,1.4,183.039,20.542,5.6,.96,183.05,77.616,5.14,.36,183.092,-62.951,5.91,.25,183.354,-38.929,5.77,-.14,183.358,10.262,5.85,.26,183.511,-45.724,5.31,1.4,183.748,-20.844,5.82,1.05,183.785,70.2,5.72,1.18,183.786,-58.749,2.79,-.19,183.857,57.033,3.32,.08,183.952,-17.542,2.58,-.11,184.001,14.899,5.09,.07,184.031,40.66,5.69,1.59,184.086,23.945,4.93,.96,184.126,33.062,4.99,1.14,184.373,53.191,5.8,1.33,184.377,28.937,5.71,.16,184.393,-67.961,4.06,1.6,184.587,-79.312,4.24,-.12,184.609,-64.003,4.06,-.17,184.668,-.787,5.9,.17,184.708,75.161,5.47,.05,184.749,-55.143,5.01,1.6,184.953,48.984,5.28,1.62,184.976,-.667,3.89,.03,185.045,-22.176,5.94,.82,185.082,26.619,5.52,1.09,185.087,3.313,4.97,1.17,185.14,-22.216,5.2,-.09,185.179,17.793,4.72,1.01,185.212,57.864,5.54,1.45,185.232,-13.566,5.14,1.05,185.34,-60.401,3.59,1.39,185.489,-56.374,5.91,1.53,185.531,-67.522,5.15,.2,185.55,-68.307,5.73,1.04,185.626,25.846,4.78,.52,185.706,-57.676,5.38,-.1,185.84,-24.841,5.66,1.15,185.898,-35.413,5.32,-.07,185.936,-38.911,5.79,-.06,186.006,51.562,4.76,.88,186.077,26.099,5.17,.08,186.263,56.778,5.82,1.62,186.299,-11.611,5.95,.04,186.341,-35.186,5.71,-.07,186.462,39.019,5.01,.95,186.6,27.268,4.92,.28,186.632,-51.451,4.82,-.14,186.65,-63.099,.77,-.24,186.715,-32.83,5.56,.01,186.734,28.268,4.35,1.13,186.747,26.826,4.98,.09,186.87,-58.992,5.38,1.54,186.896,55.713,5.68,1.58,187.01,-50.231,3.91,-.19,187.094,-39.041,5.45,-.07,187.228,25.913,5.29,-.06,187.363,24.109,5.47,.45,187.43,20.896,5.68,.09,187.466,-16.515,2.94,-.01,187.476,-56.525,5.78,1.57,187.489,58.406,5.37,.2,187.491,-41.736,6,1.51,187.528,69.201,5.01,1.62,187.573,-23.696,5.63,1.67,187.752,24.567,5.47,.06,187.792,-57.113,1.59,1.6,187.918,-59.424,5.49,.62,187.984,-63.506,5.96,.26,188.018,-16.196,4.3,.39,188.042,-73.001,5.88,1.08,188.117,-72.133,3.84,-.16,188.15,-13.859,5.74,.38,188.371,69.788,3.85,-.12,188.393,-12.83,5.58,.86,188.412,33.248,5.42,1.01,188.436,41.358,4.24,.59,188.445,-9.452,5.48,-.04,188.597,-23.397,2.65,.89,188.677,-44.673,5.76,.68,188.683,70.022,4.95,1.31,188.713,22.629,4.8,.01,188.782,18.377,5.03,1.15,188.784,21.881,5.86,1.24,188.94,-41.022,5.12,.22,189.004,-39.87,5.78,0,189.197,-5.832,5.88,.07,189.243,17.09,5.7,1.44,189.296,-69.136,2.69,-.18,189.426,-27.139,5.41,.33,189.426,-48.541,3.85,.05,189.593,1.855,5.68,1.59,189.686,-18.25,6,.31,189.764,-30.422,5.86,1.21,189.78,21.063,5.49,.98,189.811,-7.996,4.66,1.24,189.969,-39.987,4.63,-.08,190.316,-13.014,5.17,.43,190.346,-46.146,5.84,1.48,190.379,-48.96,2.2,-.02,190.415,-1.449,2.74,.37,190.471,10.236,4.88,.08,190.486,-59.686,4.91,-.04,190.488,6.807,5.57,0,190.648,-48.813,4.66,1.07,190.709,-63.059,5.27,.2,190.788,-56.176,5.99,-.07,190.909,-1.577,5.91,.85,191.002,-28.324,5.46,1.35,191.248,39.279,5.95,.56,191.283,45.44,5.42,2.99,191.404,7.673,5.22,.32,191.409,-60.981,4.69,1.05,191.57,-68.108,3.04,-.18,191.594,9.54,5.65,.99,191.595,-56.489,4.62,-.15,191.661,16.578,5.12,1.35,191.693,-33.316,5.87,1.33,191.829,62.781,5.88,.21,191.893,66.79,5.43,1.57,191.93,-59.689,1.25,-.24,192.109,-27.597,5.65,.95,192.164,60.32,5.83,.47,192.226,14.123,5.71,.02,192.278,83.418,5.92,.01,192.307,83.413,5.38,.03,192.323,27.552,5.76,.05,192.437,-71.986,5.55,1.15,192.545,37.517,5.87,.17,192.672,-33.999,4.9,-.03,192.741,-52.787,5.7,.13,192.825,-60.33,5.71,.34,192.925,27.541,4.93,.68,192.987,-39.68,5.99,-.1,193.267,-54.953,5.91,1.31,193.279,-48.943,4.33,1.34,193.324,21.245,4.89,.9,193.341,-60.328,5.75,.29,193.359,-40.179,4.25,.22,193.454,-60.376,5.89,.2,193.507,55.96,1.76,-.02,193.578,-11.649,6,.07,193.588,-9.539,4.77,1.59,193.648,-57.178,4.03,-.18,193.654,-57.169,5.08,-.09,193.663,-59.147,4.62,-.15,193.736,47.197,5.75,1.45,193.745,-85.123,5.45,.99,193.744,-44.152,5.89,.63,193.831,-42.916,5.46,1.67,193.869,65.439,5.23,.3,193.901,3.397,3.39,1.57,193.988,-56.836,5.34,.01,194.002,38.315,5.61,.34,194.007,38.318,2.89,-.12,194.073,54.099,5.84,.2,194.132,-72.185,5.93,1.11,194.268,-51.199,5.17,-.07,194.697,75.472,6,1.03,194.731,17.409,4.76,1.57,194.915,-3.812,5.79,.2,194.98,66.597,5.37,1.28,195.069,30.785,4.88,1.17,195.15,-3.369,5.99,1.12,195.182,56.366,4.93,.37,195.29,17.123,5.97,.97,195.544,10.959,2.85,.93,195.568,-71.549,3.61,1.19,195.772,-71.476,5.93,0,195.889,-49.527,4.83,.03,195.942,-20.584,5.58,.55,196.435,35.799,5.2,-.06,196.468,45.269,5.64,1.14,196.57,-48.463,4.71,-.15,196.589,21.153,6,.39,196.594,22.616,5.53,1.46,196.646,-41.588,5.59,1.05,196.726,-35.862,5.63,.05,196.728,-49.906,4.27,-.18,196.795,27.625,4.8,1.48,196.851,-59.861,5.98,.43,196.91,-53.46,5.7,-.06,196.974,-10.74,5.15,1.14,197.03,-65.306,5.44,-.03,197.135,-8.984,5.57,1.18,197.264,-23.118,4.94,1.05,197.302,10.023,5.79,1.02,197.439,-10.329,5.95,1.49,197.449,16.849,5.91,1.45,197.488,-5.539,4.38,-.01,197.497,17.529,4.32,.46,197.513,38.499,5.91,.29,197.787,-42.233,5.78,.52,197.847,-43.369,5.24,1.05,197.964,-69.942,5.92,.41,197.968,27.878,4.23,.57,198.015,-16.199,5.04,.46,198.013,-37.803,4.85,.69,198.073,-59.921,4.58,-.07,198.137,11.556,5.76,1.5,198.203,-66.227,5.91,.05,198.347,-50.7,5.9,-.01,198.429,40.153,4.94,1.06,198.545,-19.931,5.31,.86,198.55,-58.684,5.91,1.08,198.563,-59.103,4.9,.49,198.572,-78.448,5.84,1.04,198.63,11.332,5.64,1.51,198.68,-48.957,5.84,1.06,198.812,-67.895,4.79,-.08,198.883,40.855,5.77,.2,198.995,-19.943,5.21,1.01,199.194,9.424,5.19,.58,199.221,-31.506,5.1,.96,199.304,-66.783,4.86,1.48,199.308,-43.98,5.82,.19,199.315,13.676,5.33,1.3,199.386,40.573,4.72,.31,199.401,5.47,4.78,1.64,199.56,49.682,5.14,-.05,199.601,-18.311,4.74,.71,199.615,34.098,5.81,1.37,199.73,-23.172,2.99,.92,200.079,40.151,5.6,1.2,200.149,-36.712,2.75,.07,200.158,-52.748,5.47,-.12,200.201,-55.801,6,.24,200.24,-46.88,5.76,1.11,200.423,2.087,5.69,.04,200.54,5.155,5.89,.11,200.568,-52.183,5.81,.07,200.658,-60.988,4.52,-.14,200.755,-17.735,5.36,.99,200.829,-4.924,5.88,1.43,200.981,54.925,2.23,.06,201.002,-64.536,4.52,.82,201.138,-5.164,5.76,.41,201.278,23.854,5.75,.09,201.28,-74.888,5.04,1.11,201.298,-11.161,.98,-.23,201.306,54.988,3.99,.17,201.308,-64.485,5.32,.41,201.46,-70.627,5.65,-.02,201.532,-39.755,5.11,1.18,201.534,72.391,5.82,1.65,201.548,-1.192,5.97,.18,201.569,46.028,5.88,.98,201.68,-12.708,5.27,1.48,201.734,-41.498,5.69,1.48,201.737,78.644,5.74,.77,201.863,-15.974,4.76,1.1,202.107,13.779,4.97,.71,202.113,59.946,5.4,-.01,202.304,10.818,5.65,1.05,202.355,-51.165,5.04,.06,202.761,-39.407,3.9,1.19,202.991,-6.256,4.68,1.61,203.15,-28.693,5.69,.04,203.215,-15.363,5.52,1.23,203.242,-10.165,5.21,.96,203.53,55.348,5.6,-.01,203.533,3.659,4.92,.03,203.614,49.016,4.68,.13,203.668,-13.214,5.92,.02,203.673,-.596,3.38,.11,203.699,37.182,4.91,.4,203.88,-5.396,5.7,.95,204.202,-26.495,5.73,.22,204.246,24.613,5.72,1.59,204.275,-44.143,5.96,.94,204.296,71.242,5.5,1.22,204.302,-61.692,5.63,.49,204.348,-46.428,5.91,-.11,204.365,36.295,4.82,.24,204.675,-29.561,5.81,.43,204.704,-57.623,6,1.14,204.877,52.921,5.46,.11,204.894,10.746,5.57,.35,204.952,-40.052,5.61,1.3,204.972,-53.466,2.29,-.17,204.999,-49.95,5.74,1.5,205.045,-64.577,5.79,.4,205.169,19.956,5.73,.02,205.185,54.682,4.63,1.63,205.231,-85.786,5.56,.18,205.26,22.496,5.63,1.01,205.375,64.822,5.85,.07,205.403,-8.703,5.03,1.62,205.436,-54.559,4.99,-.06,205.505,-58.787,5.38,-.03,205.596,82.752,5.92,.99,205.663,78.064,5.91,1,205.681,34.989,5.98,.86,205.729,-41.401,5.96,1.02,205.734,-56.768,6,-.1,205.766,3.538,5.35,1.09,205.917,-42.068,5.96,-.07,206.124,-16.179,5.55,.81,206.404,-26.116,5.81,.02,206.422,-33.044,4.23,.39,206.485,-12.427,5.5,.9,206.556,41.089,5.88,.21,206.579,38.504,5.92,.95,206.649,54.433,5.68,-.04,206.664,-51.433,4.64,.95,206.68,25.702,5.97,.52,206.735,-36.252,5.15,-.01,206.749,38.543,5.51,1.04,206.816,17.457,4.5,.51,206.856,-17.86,5.41,1.62,206.865,-50.249,5.92,.28,206.885,49.313,1.85,-.1,206.911,-50.321,5.46,1.35,207.161,31.19,5.61,1.03,207.361,-34.451,4.19,1.52,207.369,15.798,4.05,1.52,207.376,-41.688,3.41,-.23,207.404,-42.474,3.47,-.17,207.429,21.264,4.92,1.43,207.44,61.489,5.97,.97,207.468,-18.134,4.96,1.06,207.603,5.497,6,.9,207.788,34.664,5.89,1.64,207.858,64.723,4.58,1.57,207.947,-46.899,5.77,-.15,207.948,-69.401,5.73,1.7,207.948,34.444,4.76,1.61,207.957,-32.994,4.32,-.15,208.02,-52.812,5.26,-.08,208.293,28.648,5.91,.2,208.302,-31.928,4.75,-.11,208.304,17.933,5.71,.84,208.387,-35.664,5.53,.44,208.43,-53.373,5.87,.01,208.463,53.729,5.7,-.03,208.488,-47.128,5.83,-.05,208.671,18.398,2.68,.58,208.676,-1.503,5.16,1.09,208.705,-67.652,5.74,1.49,208.801,-52.161,5.66,-.07,208.885,-47.288,2.55,-.18,208.912,-82.666,5.95,1.41,209.082,-46.593,5.82,1.14,209.116,1.051,5.9,.22,209.137,-54.705,6,.78,209.142,27.492,5.02,1.44,209.412,-63.687,4.71,1.07,209.568,-42.101,3.83,-.22,209.63,-24.972,5.2,-.09,209.662,21.696,5.76,-0,209.67,-44.804,3.87,-.21,209.823,-50.37,5.92,.96,210,-25.01,5.77,.48,210.219,-66.269,5.96,.35,210.335,8.895,5.98,.09,210.412,1.544,4.23,.12,210.431,-45.603,4.34,.6,210.595,-27.43,5.47,1.33,210.86,-56.213,5.93,1.21,210.956,-60.373,.61,-.23,211.097,64.376,3.67,-.05,211.333,-76.797,5.69,1.24,211.512,-41.18,4.36,-.2,211.593,-26.682,3.25,1.09,211.671,-36.37,2.06,1.01,211.678,-9.313,5.46,.35,211.982,43.855,5.13,1.49,212.072,49.458,5.26,1.64,212.212,77.547,4.8,1.37,212.396,-51.505,5.96,-.05,212.478,-53.439,4.74,.94,212.6,25.092,4.82,.54,212.71,-16.302,4.93,1.68,213.017,69.433,5.18,1.59,213.066,2.409,4.99,-.12,213.192,-27.261,5.07,1.13,213.224,-10.274,4.18,1.32,213.318,-53.666,5.53,1.44,213.371,51.79,4.53,.23,213.42,-.846,5.89,.49,213.522,12.959,5.53,.54,213.678,-41.837,5.61,.93,213.712,10.101,5.29,1.01,213.738,-57.086,5.03,-.07,213.85,-18.201,5.53,0,213.915,19.182,-.05,1.24,214.004,-6,4.07,.51,214.041,51.367,4.75,.24,214.096,46.088,4.18,.09,214.161,-66.588,5.72,-.1,214.369,15.263,5.84,1.68,214.499,35.51,4.8,1.06,214.558,-81.008,4.89,.24,214.659,-18.716,5.86,.01,214.754,-25.815,5.87,.52,214.778,-13.371,4.52,.13,214.818,13.004,5.41,.39,214.85,-37.003,5.93,.08,214.851,-46.058,3.55,-.18,214.885,-2.265,5.14,1.02,214.939,16.307,4.84,1.23,214.965,-61.273,5.22,.28,215.04,-43.059,5.55,.91,215.081,-56.386,4.3,.08,215.139,-37.885,4.05,-.03,215.177,-45.187,4.78,.31,215.582,-34.787,5.57,-.09,215.596,-80.109,5.06,-.11,215.655,-58.459,4.76,.8,215.759,-39.512,4.41,-.18,215.774,-27.754,4.78,1.3,215.845,8.447,4.86,.01,215.952,-53.176,5.99,1.1,216.004,8.244,5.94,.07,216.047,5.82,5.1,.12,216.203,-24.806,5.34,.96,216.276,-68.195,5.56,.43,216.299,51.851,4.04,.5,216.534,-45.221,4.56,-.15,216.545,-45.379,4.33,.43,216.614,19.227,5.4,.23,216.73,-83.668,4.31,1.3,216.78,-65.822,5.87,1.5,216.801,-46.134,5.83,.31,216.881,75.696,4.25,1.43,217.043,-29.492,4.97,-.07,217.051,-2.228,4.81,.69,217.158,49.845,5.58,.86,217.174,-6.901,5.42,1.49,217.46,.829,5.96,.16,217.536,-45.321,5.51,-.09,217.587,-49.519,5.38,.06,217.795,-38.87,5.99,1.06,217.819,-67.717,5.84,1.01,217.958,30.371,3.57,1.3,218.019,38.308,3.04,.19,218.084,26.677,6,.23,218.129,55.398,5.74,1.53,218.136,22.26,5.91,.39,218.154,-50.457,4.44,-.18,218.375,-52.679,5.86,1.08,218.385,-54.999,5.86,.48,218.665,49.368,5.74,1.56,218.67,29.745,4.47,.36,218.877,-42.158,2.33,-.16,218.881,-41.517,5.88,-.09,219.079,-46.245,5.55,1.49,219.184,-40.212,5.74,-.11,219.334,-46.133,5.39,.93,219.472,-49.426,4.05,-.15,219.553,43.642,5.74,1.48,219.558,18.298,5.9,1.1,219.563,54.023,5.83,.01,219.709,44.404,5.39,.03,219.896,-60.837,1.35,.9,219.902,-60.834,-.01,.71,220.177,13.534,5.93,.24,220.181,16.418,4.49,-0,220.256,-36.135,5.67,-.08,220.287,13.728,3.78,.04,220.411,8.162,4.86,.99,220.431,11.661,5.55,.94,220.482,-47.388,2.3,-.15,220.49,-37.794,4.01,-.16,220.627,-64.975,3.18,.26,220.765,-5.658,3.87,.39,220.806,-24.998,5.7,.01,220.856,26.528,4.8,1.67,220.914,-35.174,4.06,1.36,220.935,40.459,5.72,1.4,221.247,-35.192,4.92,.01,221.247,27.074,2.35,.97,221.31,16.964,4.6,.97,221.322,-62.876,5.36,.31,221.376,.717,5.68,-.02,221.5,-25.443,5.15,.32,221.525,15.132,5.78,1.33,221.528,-23.153,5.8,.98,221.562,1.893,3.73,-.01,221.621,-47.441,5.74,.07,221.755,-52.383,5.22,.98,221.771,-38.291,5.9,1.34,221.844,-25.624,5.61,-.04,221.937,-26.087,5.23,.94,221.965,-79.045,3.83,1.43,221.99,-26.646,5.76,-.01,222.159,-36.635,5.89,1.37,222.186,-66.594,5.91,-.11,222.328,46.116,5.76,.48,222.328,-24.252,5.68,1.27,222.329,-14.149,5.32,.07,222.422,48.721,5.68,.5,222.493,28.616,5.8,.05,222.566,23.912,5.86,.58,222.572,-27.96,4.42,1.37,222.585,82.512,5.63,.67,222.624,37.272,5.47,1.03,222.672,-15.997,5.15,.4,222.676,74.156,2.07,1.47,222.72,-16.042,2.75,.15,222.755,-2.299,4.93,.99,222.847,19.101,4.54,.72,222.86,59.294,5.48,1.37,222.91,-43.575,4.32,-.15,223.147,-63.81,5.91,.66,223.213,-37.803,5.02,-.15,223.307,-73.19,5.59,.82,223.349,19.153,6,.84,223.584,-24.642,5.27,1.34,223.595,-11.898,5.78,.98,223.658,-33.301,5.85,1.43,223.894,-60.114,5.18,1.16,223.936,-33.856,5.32,.05,224.055,14.446,5.9,-.03,224.072,-52.809,5.38,.14,224.096,49.628,5.63,.53,224.134,-47.879,5.62,-.04,224.183,-62.781,5.08,-.02,224.192,-11.41,5.48,1.49,224.296,-4.346,4.47,.32,224.299,16.388,5.72,.95,224.367,-21.416,5.72,1.02,224.388,-.168,5.51,1.13,224.396,65.933,4.63,1.59,224.471,-76.663,5.37,1.44,224.633,-43.134,2.68,-.18,224.664,-27.657,5.65,.26,224.723,-11.144,5.88,1.27,224.79,-42.104,3.13,-.21,224.846,4.568,5.91,1.61,224.904,39.265,5.64,.34,225.047,-77.161,5.92,1.05,225.243,-8.519,4.91,0,225.305,-38.058,5.88,1.25,225.333,-2.755,5.52,1.69,225.363,60.205,5.91,.11,225.454,-.14,5.71,1.51,225.462,-83.228,5.65,.96,225.487,40.391,3.49,.96,225.527,-28.061,5.83,.16,225.527,25.008,4.8,1.51,225.725,2.091,4.39,1.03,225.747,-32.643,5.45,-.13,225.775,35.206,5.52,1.02,225.947,47.654,4.83,.65,226.018,-25.282,3.25,1.67,226.111,26.948,4.52,1.24,226.196,-83.038,5.65,1.27,226.201,-64.031,5.16,.94,226.28,-47.051,3.91,-.14,226.33,-41.067,5.13,1.01,226.358,48.151,5.59,-.01,226.57,54.556,5.24,.96,226.638,-30.919,5.97,-.08,226.657,-16.257,5.19,1.59,226.825,24.869,4.93,.43,226.858,-49.089,5.77,.92,227.05,-40.584,5.75,-.11,227.099,26.301,5.67,1.24,227.148,25.109,5.82,1.23,227.163,-42.868,5.85,-.12,227.211,-45.28,4.07,-.16,227.375,-67.084,5.76,.68,227.53,-38.792,5.98,.87,227.578,-26.333,5.75,1.04,227.787,-84.788,5.88,-.03,227.817,-55.346,5.45,1.12,227.984,-48.738,3.88,-.03,227.99,-48.744,5.7,.14,228.018,18.976,5.9,1.41,228.055,-19.792,4.54,-.07,228.071,-52.099,3.41,.92,228.207,-44.5,4.83,-.18,228.472,-26.194,5.84,1.14,228.525,31.788,5.98,1.55,228.58,-70.079,5.75,3.27,228.621,29.164,5.28,.06,228.655,-31.519,4.91,.37,228.66,67.347,5.15,.55,228.797,4.939,5.32,1.09,228.876,33.315,3.46,.96,228.954,.372,5.62,.18,228.974,-48.074,5.96,.21,229.017,-41.491,5.15,.56,229.096,-22.399,5.52,1.36,229.153,-60.904,5.74,-.06,229.237,-60.957,5.04,-.08,229.252,-9.383,2.61,-.07,229.274,71.824,5.02,1.37,229.379,-58.801,4.07,.09,229.412,-63.611,4.85,1.26,229.458,-30.149,4.35,1.1,229.602,20.573,5.68,.97,229.609,-.461,5.88,1.51,229.633,-47.875,4.27,-.09,229.705,-60.496,5.43,-.09,229.727,-68.68,2.87,.01,229.735,-40.788,5.59,-.1,229.828,1.765,5.04,.54,230.022,51.959,5.65,.12,230.036,29.616,5.51,1.01,230.182,71.834,3,.06,230.258,.715,5.35,1.19,230.282,-5.825,5.54,1.05,230.343,-40.648,3.22,-.23,230.452,-36.261,3.57,1.53,230.452,32.934,5.38,-.05,230.451,-48.318,5.65,.64,230.535,-47.928,4.99,.52,230.655,62.047,5.99,-.03,230.656,39.581,5.56,1.63,230.66,63.341,5.72,1.31,230.67,-44.69,3.37,-.19,230.789,-36.858,4.54,-.15,230.794,-60.657,5.65,.49,230.801,30.288,4.99,.58,230.844,-59.321,4.48,.17,230.968,-12.37,5.72,1.04,231.049,-10.322,4.92,.45,231.123,37.377,4.31,.31,231.188,-39.71,5.36,-.09,231.232,58.966,3.29,1.17,231.334,-38.734,4.6,0,231.447,15.428,5.16,1.65,231.561,-68.309,5.89,1,231.572,34.336,5.46,1.41,231.826,-36.768,5.46,-.15,231.888,-64.531,5.71,1.65,231.957,29.106,3.66,.32,231.964,60.67,5.9,1.44,232.064,-16.716,5.64,1.54,232.159,1.842,5.15,.24,232.351,-46.733,5.26,1.73,232.668,-16.61,5.82,1.06,232.732,40.833,5.04,1.59,232.732,64.209,5.74,.98,232.854,77.349,5,1.54,232.878,-73.39,5.4,-.15,232.946,40.899,4.98,.09,233.153,-19.671,5.5,.2,233.23,-16.853,5.53,-.15,233.232,31.359,4.14,-.13,233.241,-1.186,5.5,1.09,233.507,-40.066,5.82,1.7,233.545,-10.065,4.61,1,233.611,-9.183,5.16,-.09,233.656,-28.047,5.13,1.31,233.672,26.715,2.22,.03,233.701,10.539,3.8,.27,233.785,-41.167,2.8,-.22,233.812,39.01,5.14,1.65,233.817,53.922,5.97,1.18,233.882,-14.79,3.91,1.01,233.972,-44.958,4.55,-.17,233.988,54.631,5.77,.05,234.05,-44.397,5.44,1.5,234.122,16.119,5.93,.35,234.123,10.01,5.26,.93,234.18,-66.317,4.11,1.16,234.256,-28.135,3.6,1.36,234.383,54.509,5.85,1.1,234.413,69.283,5.65,1.37,234.45,-23.142,5.79,1.07,234.457,40.353,5.25,.89,234.513,-42.567,4.34,1.41,234.568,46.798,5.76,.35,234.568,-21.016,5.82,1.08,234.642,50.423,5.84,.85,234.664,-29.778,3.66,-.18,234.706,-52.373,5.43,.01,234.727,-19.302,5.36,.88,234.844,36.636,4.64,-.1,234.942,-34.412,4.66,.96,234.986,-59.908,5.95,.51,235.07,-23.818,4.97,1.3,235.089,-73.447,5.64,-.04,235.246,16.025,6,.91,235.297,-44.661,4.64,.41,235.388,19.67,4.51,.06,235.448,12.848,5.34,.03,235.478,-76.082,5.95,-.03,235.478,18.464,5.8,.21,235.487,-19.679,4.75,1.57,235.66,-37.425,5.23,.99,235.671,-34.71,4.75,-.15,235.686,26.296,3.81,.02,235.712,52.361,5.48,-.04,235.82,-84.465,5.57,.12,235.997,32.516,5.57,1.08,236.008,2.515,5.86,.68,236.015,77.794,4.29,.04,236.018,-15.673,5.41,.24,236.067,6.426,2.63,1.17,236.094,-41.819,5.93,-.01,236.348,5.447,5.57,.04,236.524,-1.804,5.39,-.04,236.547,15.422,3.65,.07,236.611,7.353,4.42,.6,236.645,55.475,5.94,1.4,236.667,62.6,5.19,.06,236.684,-34.682,5.61,-.12,236.822,14.115,5.71,.09,236.908,55.377,5.85,.25,236.971,-65.442,5.54,.23,237.055,13.789,5.98,1.27,237.143,28.157,5.89,.61,237.185,18.142,4.09,1.62,237.237,-3.818,5.53,.12,237.399,26.068,4.59,.79,237.405,-3.43,3.54,-.04,237.49,-48.912,5.86,.07,237.529,-53.21,5.78,-.08,237.573,2.196,5.21,1.02,237.704,4.478,3.71,.15,237.74,-33.627,3.97,-.04,237.745,-25.751,4.63,-.07,237.778,-55.056,5.74,.02,237.808,35.657,4.79,1,237.815,-3.091,5.09,.14,237.816,20.978,4.74,1.53,237.881,-47.061,6,1.15,238.069,55.827,5.81,.97,238.169,42.452,4.6,.56,238.334,-20.167,5.04,-.01,238.403,-25.327,4.59,-.07,238.456,-16.729,4.13,1,238.475,-24.533,5.38,-.01,238.483,-23.978,5.41,-.03,238.644,20.311,5.45,1.59,238.658,43.139,5.35,1.65,238.665,-25.244,5.87,-.07,238.751,-19.383,5.95,-.01,238.786,-63.431,2.83,.32,238.873,-68.603,5.11,1.11,238.875,-26.266,5.63,.14,238.877,42.566,5.73,-.1,238.885,-60.178,5.78,.35,238.948,37.947,5.43,.35,239.025,-60.483,5.76,.09,239.113,15.662,3.85,.48,239.221,-29.214,3.87,-.2,239.223,-33.966,5.14,.13,239.226,-33.964,5.59,.07,239.311,14.415,5.54,1.14,239.339,-36.185,5.78,1.09,239.397,26.878,4.14,1.23,239.419,-20.983,5.84,.01,239.448,54.75,4.96,.27,239.547,-14.279,4.95,-.08,239.645,-24.831,5.43,-.09,239.713,-26.114,2.89,-.18,239.74,36.644,5.61,1.53,239.742,-65.038,5.74,-.07,239.876,-41.744,4.99,.99,240.031,-38.397,3.42,-.21,240.082,-16.533,5.47,.52,240.083,-22.622,2.29,-.12,240.198,-8.411,5.53,.04,240.213,4.427,5.82,1,240.261,33.303,5.39,.61,240.31,17.818,5.1,.99,240.361,29.851,4.98,-.05,240.472,58.565,4.01,.53,240.523,52.916,5.93,1.5,240.574,22.805,4.82,.07,240.7,46.037,4.72,-.09,240.804,-49.23,4.65,.9,240.831,36.632,5.79,.59,240.836,-25.865,4.96,1.23,240.851,-38.602,4.9,-.15,240.881,76.794,5.73,.05,240.884,-57.775,4.63,.25,240.893,-32.001,6,.47,241.09,-11.374,4.16,.46,241.153,-37.863,5.91,.41,241.359,-19.805,2.56,-.07,241.361,-19.802,4.9,-.02,241.483,-72.401,5.7,1.17,241.527,-23.606,5.9,-.07,241.582,67.81,5.44,-.02,241.623,-45.173,4.73,.23,241.648,-36.802,4.22,-.18,241.702,-20.669,3.93,-.05,241.818,-36.756,5.72,.3,241.851,-20.869,4.31,.83,241.902,-12.745,5.75,.02,241.906,9.892,5.63,.2,242.019,17.047,5,.93,242.032,-26.327,5.35,1.64,242.117,8.534,5.69,1.57,242.182,-23.685,5.86,.02,242.192,44.935,4.23,-.04,242.243,36.491,4.73,1.01,242.245,3.454,5.93,1.47,242.297,6.379,5.93,.99,242.327,-57.934,5.57,-.02,242.46,-3.467,5.39,1.45,242.469,-33.546,5.5,-.07,242.706,75.878,5.48,-.09,242.759,-29.416,5.09,1.13,242.824,-41.12,5.86,.27,242.909,23.495,5.74,1.52,242.948,42.375,5.89,1.46,242.95,36.425,5.62,1.35,242.999,-19.461,4,.08,243,-10.064,4.93,.09,243.031,-8.548,5.43,.12,243.067,-28.417,5.67,.01,243.076,-27.926,4.58,-.17,243.314,5.021,5.46,1.47,243.345,-55.541,5.78,.36,243.37,-54.63,4.95,1.02,243.462,-11.838,5.24,1.39,243.586,-3.694,2.73,1.58,243.593,-33.011,5.91,1.02,243.67,33.859,5.23,.6,243.814,-47.372,5.13,-.11,243.859,-63.686,3.86,1.1,243.869,18.808,5.72,1.13,243.905,-8.369,5.49,.65,243.957,-57.912,5.61,.14,244.18,-53.811,5.45,1.7,244.187,29.15,5.8,.06,244.254,-50.068,4.97,.79,244.273,-67.941,5.95,.16,244.314,59.755,5.37,1.55,244.376,75.755,4.95,.39,244.575,-28.614,4.8,.01,244.58,-4.692,3.23,.97,244.752,-14.873,5.97,1.48,244.797,49.038,5.93,1.37,244.823,-42.674,5.44,.1,244.886,-30.907,5.53,.47,244.935,46.313,3.91,-.15,244.96,-50.156,4.01,1.08,244.98,39.709,5.48,.41,245.087,-78.696,4.68,1.68,245.105,-55.14,5.76,.97,245.112,-78.668,5.27,1.41,245.159,-24.169,4.55,.76,245.297,-25.593,2.9,.3,245.453,69.109,5.26,1.11,245.48,19.153,3.74,.3,245.518,1.029,4.82,.34,245.524,30.892,4.86,.97,245.589,33.799,5.2,1.63,245.617,-49.572,5.32,-.05,245.621,-43.912,5.89,1.12,245.622,33.703,5.4,1.52,245.947,61.697,5.67,.96,245.998,61.514,2.73,.91,246.005,-39.193,5.37,.62,246.026,-20.037,4.48,1,246.045,6.948,5.83,.02,246.106,55.205,5.75,0,246.132,-37.566,5.42,-.1,246.166,-29.705,5.4,.62,246.351,37.394,5.53,.17,246.354,14.033,4.57,0,246.396,-23.447,4.57,.23,246.43,78.964,5.55,.25,246.756,-18.456,4.22,.22,246.796,-47.555,4.46,-.07,246.931,-7.598,5.24,1.72,246.951,-8.372,4.62,.18,246.989,-64.058,5.28,.38,246.996,68.768,4.94,-.05,247.06,-37.18,5.79,1.1,247.063,-58.6,5.67,.01,247.117,-70.084,4.9,.56,247.142,.665,5.41,1.46,247.161,41.882,4.83,1.29,247.352,-26.432,1.06,1.86,247.426,-46.243,5.35,.49,247.445,-14.551,5.66,.82,247.552,-25.115,4.79,-.12,247.555,21.49,2.78,.95,247.64,20.479,5.24,1.27,247.706,-61.633,5.19,1.24,247.728,1.984,3.82,.02,247.785,-16.613,4.29,.92,247.806,22.195,5.76,1.6,247.846,-34.704,4.24,-.17,247.924,-41.817,5.31,.3,247.947,45.598,5.61,.12,248.034,-21.466,4.45,.13,248.107,60.823,5.92,.04,248.149,5.521,5.63,-.04,248.151,11.488,4.84,1.5,248.363,-78.897,3.86,.92,248.521,-44.045,4.86,.04,248.526,42.437,4.2,-.01,248.581,-70.988,5.5,1.24,248.937,-65.495,5.5,.95,248.971,-28.216,2.82,-.21,249.047,46.613,5.83,1.04,249.048,52.9,5.53,-.06,249.057,52.924,5.07,-.03,249.089,-2.325,5.77,.83,249.094,-35.255,4.18,1.53,249.094,-42.859,5.46,.34,249.29,-10.567,2.54,.04,249.502,56.016,5.28,1.05,249.609,-43.398,5.83,-.05,249.687,48.928,4.86,1.56,249.772,-37.217,5.93,-.04,250.161,4.22,5.77,-0,250.23,64.589,4.84,1.21,250.322,31.603,2.81,.65,250.335,-48.763,5.57,.17,250.346,-68.296,5.89,-.08,250.393,-17.742,4.91,1.09,250.403,26.917,5.92,.4,250.418,-49.652,5.62,-.04,250.427,1.181,5.74,.34,250.439,-33.146,5.84,.65,250.474,-19.924,5.55,.44,250.724,38.922,3.48,.92,250.769,-77.517,4.23,1.06,250.776,77.514,5.99,.43,251.166,-53.152,5.96,1.23,251.178,-40.84,5.64,-.09,251.251,-28.51,5.99,.1,251.324,56.782,4.84,.38,251.344,15.745,5.6,1.64,251.458,8.583,5.15,1.53,251.493,82.037,4.21,.9,251.588,-58.504,5.74,-.1,251.667,-67.11,5.1,-.08,251.7,-39.377,5.48,.97,251.832,-58.341,5.55,-.1,251.832,42.239,5.86,1.5,251.943,5.247,5.22,-0,252.166,-69.028,1.91,1.45,252.309,45.983,4.82,.09,252.394,13.261,5.91,.01,252.447,-59.041,3.77,1.56,252.459,-10.783,4.64,.48,252.541,-34.293,2.29,1.14,252.581,7.248,5.48,.11,252.662,29.806,5.73,1.63,252.854,1.216,5.51,.06,252.891,-41.23,5.23,.05,252.939,24.656,5.03,1.25,252.968,-38.047,3,-.2,253.084,-38.017,3.56,-.21,253.242,31.702,5.34,.32,253.323,47.417,5.99,1.32,253.355,-20.416,5.86,.69,253.427,-43.051,5.95,1.64,253.499,-42.362,4.7,.44,253.501,-57.91,5.91,1.59,253.502,10.165,4.39,-.09,253.508,-41.806,5.46,.18,253.612,-42.479,5.84,.63,253.646,-42.361,3.62,1.39,253.649,-6.154,5.23,1.1,253.73,20.959,5.39,.97,253.744,-41.151,5.78,.13,253.842,18.433,5.35,1.41,253.853,-63.27,5.99,.06,254.007,65.135,4.88,.48,254.12,-52.284,5.94,-.07,254.2,-23.15,5.57,-.02,254.297,-33.26,5.48,1.61,254.417,9.375,3.19,1.16,254.575,-50.641,5.53,.02,254.655,-55.99,3.12,1.55,254.892,-69.268,5.79,-.1,254.896,-53.16,4.06,1.45,254.99,-25.092,5.88,1.61,255.026,-54.597,5.64,.19,255.04,-24.989,5.74,.41,255.072,30.926,3.92,-.02,255.112,-48.648,5.98,.88,255.154,-35.934,5.95,1.16,255.242,22.632,5.69,1.33,255.265,-4.223,4.82,1.48,255.401,33.568,5.27,.03,255.469,-32.144,5.03,-.1,255.578,25.506,5.76,1.02,255.783,14.092,4.97,1.6,255.786,-53.237,5.27,.5,255.914,13.605,5.91,.01,255.962,-38.153,5.91,.41,256.103,-57.712,5.73,-.1,256.206,-34.123,4.83,.26,256.32,.703,6,.58,256.334,54.47,4.91,.47,256.344,12.741,4.89,.12,256.384,-.892,5.63,.1,256.575,22.084,5.56,1.3,256.584,-37.228,5.98,.08,257.009,35.935,5.41,.31,257.062,-17.609,5.98,1.01,257.197,65.715,3.17,-.12,257.198,-30.404,5.93,.28,257.389,40.777,5.07,1.27,257.45,-10.523,5.43,.47,257.594,-15.725,2.43,.06,257.676,-44.558,5.06,.87,257.911,-48.873,5.94,1.79,258.038,-43.239,3.32,.44,258.067,-39.507,5.66,.04,258.116,10.585,5.32,1.59,258.136,62.874,5.54,.22,258.244,-32.438,5.95,.07,258.325,-67.197,5.87,1.07,258.662,14.39,2.78,1.16,258.758,24.839,3.12,.08,258.762,36.809,3.16,1.44,258.83,-33.548,5.6,-.06,258.834,-14.584,5.98,1.1,258.837,-26.603,4.33,.85,258.9,-38.594,5.95,.58,258.923,23.743,5.99,1.33,259.132,1.21,5.89,.02,259.153,-.445,4.72,1.12,259.265,-32.663,5.53,.51,259.332,33.1,4.8,-.17,259.418,37.291,4.64,.04,259.503,-24.287,5.14,1.05,259.521,17.318,6,.01,259.597,38.811,5.97,1.01,259.654,10.864,5.03,1.54,259.699,-44.13,5.76,-.05,259.702,28.823,5.68,.98,259.738,-34.99,5.91,1.08,259.766,-46.636,5.47,.76,259.802,-59.695,5.93,1.39,259.905,80.136,5.74,1.5,260.041,25.538,5.36,.06,260.079,18.057,5.01,1.65,260.088,46.241,5.51,1.59,260.165,32.468,5.38,.62,260.207,-12.847,4.32,.04,260.226,24.499,5.13,0,260.252,-21.113,4.39,.39,260.432,39.975,5.55,.67,260.439,53.42,5.69,1.46,260.498,-67.771,4.76,1.19,260.502,-25,3.27,-.19,260.524,-70.123,5.39,-.04,260.728,-37.221,5.91,1.07,260.73,-58.01,5.86,1.07,260.78,-56.526,5.76,.99,260.817,-47.468,5.21,-.1,260.84,-28.143,5.3,1.55,260.921,37.146,4.15,-.01,260.99,8.853,5.77,1.25,261.005,-62.864,5.69,-.15,261.027,22.96,5.7,.23,261.055,-44.163,5.1,-.05,261.078,-60.674,5.76,-.07,261.131,16.301,5.75,.07,261.175,-21.442,5.82,.94,261.325,-55.53,2.84,1.48,261.349,-56.378,3.31,-.15,261.422,60.048,5.65,.02,261.5,-50.633,5.19,1.05,261.593,-24.175,4.16,.28,261.629,4.14,4.34,1.48,261.658,-5.087,4.53,.39,261.684,48.26,5.83,.12,261.692,34.696,5.94,-.02,261.705,20.081,5.52,-.12,261.717,-45.843,5.28,-.06,261.802,-50.63,5.9,.06,261.839,-29.867,4.28,.4,261.906,-29.725,5.98,.01,261.99,-52.297,5.72,1.17,262.162,-55.17,5.93,1.11,262.207,.331,5.41,.24,262.234,-36.778,5.98,1.11,262.599,-1.063,5.31,.71,262.608,52.301,2.79,.95,262.685,26.111,4.41,1.43,262.691,-37.296,2.7,-.18,262.698,86.968,5.78,.24,262.731,31.158,5.63,.96,262.775,-60.684,3.6,-.1,262.839,2.724,5.57,.84,262.847,-56.921,5.99,-.04,262.854,-23.963,4.78,.02,262.864,-80.859,5.83,1.62,262.957,28.407,5.66,-0,262.96,-49.876,2.84,-.14,262.991,68.135,5.07,1.08,263.044,55.184,4.89,.25,263.054,86.587,4.35,.02,263.067,55.173,4.86,.28,263.28,41.243,5.72,1.09,263.281,-41.173,5.84,.04,263.345,19.257,5.65,.51,263.374,-5.745,5.61,.19,263.402,-37.104,1.62,-.23,263.414,16.318,5.68,1,263.653,9.587,5.8,.04,263.677,-32.582,5.69,.04,263.693,-11.242,5.54,.01,263.734,12.56,2.08,.15,263.748,61.875,5.23,.6,263.915,-46.506,4.56,-.02,264.137,-38.635,4.26,1.07,264.157,48.586,5.35,1.14,264.238,68.758,4.77,.43,264.287,72.456,5.87,1.02,264.33,-42.998,1.86,.41,264.364,-50.06,5.89,1.11,264.38,24.31,5.76,.11,264.397,-15.399,3.54,.26,264.401,-15.571,5.94,.36,264.461,-8.119,4.58,.13,264.523,-54.5,5.25,.2,264.54,-10.926,5.74,1.23,264.866,46.006,3.82,-.18,265.099,-49.416,4.76,.41,265.318,-46.922,5.78,-0,265.341,51.818,6,1.07,265.354,-12.875,4.24,.09,265.385,6.313,5.97,1.27,265.485,72.149,4.57,.43,265.492,72.157,5.81,.53,265.494,15.952,5.54,.39,265.618,24.564,5.56,1.44,265.622,-39.03,2.39,-.17,265.713,-36.946,5.53,1.55,265.84,24.328,5.73,.68,265.858,-21.683,4.86,.47,265.868,4.567,2.76,1.17,265.997,53.802,5.75,.02,266.036,-51.834,5.12,.69,266.175,-42.729,5.87,.16,266.233,-57.545,5.97,.91,266.433,-64.724,3.61,1.16,266.615,27.721,3.42,.75,266.784,17.697,5.61,.04,266.89,-27.831,4.53,.6,266.896,-40.127,2.99,.51,266.903,-14.726,5.93,.01,266.973,2.707,3.75,.04,267.103,20.565,5.69,.94,267.205,25.623,5.09,1.14,267.268,50.781,5.02,.04,267.294,-31.703,4.79,-.03,267.363,76.963,5.02,.52,267.464,-37.043,3.19,1.19,267.546,-40.09,4.78,.26,267.595,29.322,5.51,1.07,267.618,-53.612,5.68,-.1,267.886,-40.773,5.94,1.57,267.898,-60.164,5.78,1.01,268.057,-34.799,5.88,-.11,268.082,-34.417,5.84,1.13,268.148,1.305,5.91,1.57,268.309,6.101,5.77,.42,268.325,40.008,5.17,1.17,268.348,-34.895,5.58,1.1,268.382,56.873,3.73,1.18,268.478,-34.753,6,-.06,268.796,72.005,5.43,.34,268.855,26.05,5.47,.34,268.962,22.464,5.62,1.25,269.063,37.251,3.86,1.35,269.077,.67,5.82,.06,269.079,-15.812,5.93,.02,269.151,51.489,2.24,1.52,269.174,-28.065,5.76,.21,269.198,-44.342,4.85,1.18,269.199,-4.082,5.44,1.16,269.268,.067,5.95,.11,269.441,29.248,3.7,.94,269.449,-41.716,4.88,1.62,269.626,30.189,4.41,.38,269.663,-28.759,5.99,-.08,269.732,-36.858,5.74,.92,269.757,-9.774,3.32,.99,269.772,-30.253,5,1.65,269.903,-4.821,5.86,1.56,269.948,-23.816,4.74,-.03,269.984,45.501,5.69,1.56,270.014,16.751,4.67,1.25,270.038,80.004,5.74,.52,270.066,4.369,4.79,-.1,270.121,-3.69,4.62,.39,270.161,2.932,3.93,.03,270.377,21.596,4.26,.41,270.438,1.305,4.42,.05,270.477,-22.78,5.72,-.03,270.596,20.834,5.25,-.1,270.713,-24.282,5.37,.49,270.77,-8.18,4.77,.41,270.969,-24.361,5.89,.03,271.21,-35.901,5.98,1.16,271.255,-29.58,4.66,.77,271.364,2.5,4.03,.86,271.452,-30.424,2.98,.98,271.457,32.231,5.72,1.18,271.508,22.219,4.96,1.66,271.531,-8.324,5.84,.18,271.563,-4.751,5.74,.97,271.599,-36.02,5.94,.61,271.658,-50.092,3.65,-.1,271.708,-43.425,4.92,.26,271.756,30.562,5.05,.53,271.827,8.734,4.64,.95,271.837,9.564,3.71,.16,271.87,43.462,5,.91,271.886,28.762,3.84,-.02,271.951,-17.154,5.52,1.13,271.956,26.097,5.79,.13,271.957,26.101,5.83,.16,272.009,36.401,5.49,1.16,272.021,-28.457,4.55,.94,272.145,-63.669,4.33,.23,272.19,20.815,4.37,-.16,272.22,20.045,5.1,.18,272.391,3.993,5.71,.36,272.475,3.12,5.67,.49,272.496,36.466,5.57,.92,272.524,-30.729,5.53,.98,272.609,-62.002,5.47,.59,272.632,54.287,5.97,.94,272.668,3.324,5.5,1.2,272.773,-41.359,5.86,.29,272.807,-45.954,4.52,1.01,272.816,-75.891,5.86,1.25,272.931,-23.701,4.96,1.05,272.938,33.447,5.98,.04,272.976,31.405,4.96,1.64,273.142,-73.672,5.86,.46,273.303,-41.336,5.47,-.15,273.441,-21.059,3.84,.2,273.474,64.397,4.99,.44,273.566,-21.713,5.49,1.53,273.804,-20.728,5.29,.01,273.804,-20.388,5.96,-.02,273.821,68.756,5.96,1.05,273.912,42.159,5.56,-.11,273.919,-63.055,5.58,.94,273.973,-44.206,5.45,.96,274.221,-3.007,5.99,.89,274.281,-56.023,5.36,-.05,274.298,-17.374,5.81,1.57,274.407,-36.762,3.1,1.58,274.513,-27.043,4.66,1.63,274.79,7.26,5.41,1.08,274.794,24.446,5.3,1.51,274.966,36.065,4.33,1.16,275.037,-15.832,5.39,1.47,275.075,21.961,4.92,1.59,275.189,71.338,4.22,-.09,275.217,3.377,4.85,.91,275.237,29.859,5.61,.23,275.249,-29.828,2.72,1.38,275.254,28.87,5.12,.21,275.264,72.733,3.55,.49,275.327,-2.899,3.23,.94,275.346,-18.86,5.76,.67,275.386,49.122,5.02,1.62,275.536,23.285,5.41,1.63,275.577,-38.657,5.09,1.5,275.647,12.03,5.99,.06,275.704,17.827,5.25,1.25,275.721,-36.67,5.33,-.12,275.801,-12.015,5.71,.01,275.807,-61.494,4.35,1.46,275.87,-36.238,5.52,1.01,275.902,-75.044,5.47,.04,275.915,-8.934,4.66,.93,275.924,21.77,3.85,1.17,275.978,58.801,4.98,.08,276.043,-34.385,1.79,-.03,276.057,39.507,5.11,.05,276.076,-44.11,5.24,-.16,276.256,-30.757,5.58,1.14,276.338,-20.542,4.81,1.31,276.412,8.032,5.64,.88,276.495,29.829,5.81,.07,276.496,65.564,4.82,1.18,276.725,-48.117,5.44,.85,276.743,-45.968,3.49,-.18,276.802,.196,5.2,.49,276.956,-29.817,5.9,.52,276.993,-25.422,2.82,1.02,276.995,6.194,5.71,-.03,277.113,-38.996,5.63,.14,277.208,-49.071,4.1,.99,277.299,-14.566,4.67,.08,277.333,-80.233,5.95,1.17,277.399,23.866,5.87,-.1,277.421,-1.985,5.38,.96,277.437,77.547,5.65,1.19,277.483,-47.221,5.69,1.26,277.486,-57.523,5.74,.99,277.549,-18.729,5.63,1.06,277.769,16.929,5.76,.05,277.77,-32.989,5.37,.18,277.843,-62.278,4.63,-.12,277.857,-10.796,5.77,.38,277.86,-18.403,5.12,.02,277.939,-45.915,4.92,-.1,277.984,-43.507,5.71,1.32,277.988,-1.003,5.93,.17,278.008,-45.757,5.07,-.13,278.089,-39.704,5.16,.08,278.144,57.046,4.77,.61,278.18,-14.866,5.47,2,278.192,23.617,5.88,1.49,278.208,30.554,5.47,-.08,278.231,-73.966,5.88,.99,278.346,-38.726,5.67,-.06,278.376,-42.312,4.62,.99,278.413,-14.854,5.74,.04,278.473,-24.032,5.49,1.79,278.486,52.353,5.38,1.09,278.491,-33.017,5.28,-.12,278.76,-10.977,5.12,.93,278.802,-8.244,3.85,1.32,278.803,18.203,5.79,.01,278.877,23.605,5.62,1.01,279.116,9.123,5.38,.39,279.156,33.469,5.41,-.1,279.163,6.672,5.43,.39,279.235,38.784,.03,-0,279.39,62.527,5.74,-.04,279.4,-.309,5.76,.07,279.477,-21.398,5.93,.19,279.628,-23.505,5.78,-.02,279.722,-21.052,5.85,.67,279.81,-47.91,5.84,.23,279.897,-43.186,5.42,1.65,279.97,52.196,6,-.07,280.002,-7.791,5.82,1.54,280.568,-9.053,4.7,.36,280.658,55.539,5.03,-.07,280.759,-71.428,4.01,1.13,280.88,-8.275,4.88,1.11,280.906,-64.551,5.76,.97,280.946,-38.323,5.11,.07,280.965,31.927,5.68,.36,281.081,-35.642,4.86,-.17,281.085,39.67,4.67,.17,281.095,39.613,4.59,.18,281.193,37.605,4.34,.19,281.201,37.595,5.73,.28,281.207,-25.011,5.82,.03,281.208,2.06,5.02,-.06,281.238,-39.686,5.4,.85,281.362,-64.871,4.78,.2,281.368,5.5,5.82,.04,281.414,-26.991,3.17,-.11,281.416,20.546,4.19,.48,281.445,74.086,5.25,.95,281.519,26.662,4.83,1.2,281.586,-22.392,5.37,1.59,281.593,75.434,5.37,.05,281.619,-.962,5.89,.13,281.68,52.988,5.91,-.1,281.68,-10.125,5.69,.58,281.755,18.181,4.34,.15,281.794,-4.748,4.22,1.09,281.871,-5.705,5.38,1.28,281.936,-40.406,5.2,.78,282.158,-65.078,5.71,.27,282.21,-43.68,5.46,.13,282.222,19.329,5.89,.02,282.364,-45.81,5.8,.89,282.396,-43.434,5.6,-.08,282.417,-20.325,5.22,1.4,282.421,-5.913,5.99,1.57,282.441,32.813,5.93,-.15,282.471,32.551,5.22,.1,282.52,33.363,3.52,0,282.744,-9.774,5.82,.59,282.8,59.388,4.63,1.19,282.896,52.975,5.51,.84,283.054,-62.188,4.22,-.15,283.068,21.425,5.43,-.07,283.113,-46.595,5.51,1.64,283.165,-52.107,5.18,.96,283.306,50.708,4.92,.9,283.432,36.972,5.58,-.14,283.5,-21.36,5.68,1.21,283.542,-22.745,4.86,1.41,283.555,27.91,5.64,1.36,283.599,71.297,4.82,1.15,283.626,36.899,4.22,1.57,283.68,-15.603,5.08,.14,283.687,22.645,4.57,.78,283.696,48.859,5.84,.45,283.696,-87.606,5.29,1.3,283.717,41.603,5.46,1.03,283.719,33.969,5.99,.92,283.78,-22.671,5,1.35,283.816,-26.297,2.05,-.13,283.834,43.946,4.08,1.4,283.864,6.615,5.58,1.04,283.879,-16.377,5.56,.45,284.003,-23.174,5.91,-.02,284.025,18.105,5.69,1.09,284.055,4.204,4.62,.16,284.061,4.202,4.98,.2,284.071,-42.711,5.35,1,284.107,65.258,5.62,.94,284.169,-37.343,5.36,-.15,284.188,57.815,5.67,1.16,284.238,-67.234,4.4,.53,284.257,32.901,5.2,.59,284.265,-5.846,4.83,1.06,284.319,2.535,5.56,0,284.335,-20.656,5.02,.14,284.433,-21.107,3.52,1.15,284.508,38.266,5.89,-.09,284.561,17.361,5.33,.73,284.616,-52.939,4.85,-.05,284.652,-60.2,5.14,1.35,284.681,-37.107,4.83,.4,284.695,13.907,5.91,.25,284.736,32.69,3.25,-.05,284.774,13.622,5.27,.57,284.849,-12.841,5.51,-.04,284.906,15.068,4.02,1.08,284.94,26.23,5.26,1.23,285.003,32.145,4.94,1.47,285.015,-66.654,5.98,.98,285.057,50.533,5.39,-.18,285.181,55.658,5.51,.86,285.322,26.291,5.69,-.09,285.36,46.935,5,.19,285.42,-5.739,4.02,1.08,285.615,-24.847,5.63,1.23,285.653,-29.88,2.6,.06,285.727,-3.699,5.4,-.01,285.766,-19.246,5.96,1.16,285.779,-42.095,4.74,-.03,285.824,-38.253,5.73,.33,285.874,-68.755,5.89,.55,285.884,1.819,5.82,.18,285.99,-51.019,5.93,1.24,286.104,-31.047,5.49,.03,286.171,-21.741,3.76,1.01,286.23,53.397,5.4,-.01,286.24,-4.031,5.4,1.12,286.241,31.744,5.63,1.55,286.353,13.864,2.99,.01,286.422,-15.66,5.93,-.01,286.562,-4.883,3.43,-.1,286.583,-52.341,5.17,.53,286.605,-37.063,4.23,.52,286.657,28.629,5.53,.3,286.66,24.251,5.78,.1,286.717,-16.229,6,-.03,286.732,-48.299,5.95,-.02,286.735,-27.67,3.32,1.17,286.744,11.071,5.07,-.06,286.826,36.1,5.25,-.11,286.857,32.502,5.2,.37,287.07,-19.29,5.56,-.09,287.087,-40.497,4.57,1.07,287.108,52.426,5.88,1.09,287.25,6.073,5.23,.35,287.291,76.561,5.11,.31,287.368,-37.904,4.11,.04,287.441,-21.024,2.88,.38,287.47,-68.424,5.31,.9,287.49,-41.892,5.86,-.08,287.507,-39.341,4.1,1.16,287.919,56.859,5.13,1.01,287.942,31.284,5.93,-.06,288.021,49.856,5.85,.67,288.139,67.662,3.07,.99,288.17,-7.939,5.35,.09,288.307,-25.907,5.79,1.39,288.315,-12.283,5.51,1.44,288.428,2.294,5.14,-.07,288.44,39.146,4.43,-.15,288.48,57.705,5,1.16,288.665,-45.194,5.91,.9,288.822,21.232,5.65,.12,288.834,15.084,5.58,1.07,288.854,30.526,5.88,1.67,288.885,-25.257,4.86,.57,288.888,73.356,4.45,1.26,289.054,21.39,4.76,-.06,289.091,-45.466,5.38,1.35,289.092,38.134,4.35,1.26,289.112,14.545,5.65,-.02,289.129,4.835,5.59,.1,289.276,53.368,3.8,.95,289.301,-66.661,5.52,.17,289.409,-18.953,4.88,1.01,289.432,23.026,5.46,.02,289.454,11.595,5.28,.2,289.635,1.085,5.1,1.14,289.914,12.375,5.53,.27,289.917,-35.422,5.59,-.12,290.067,57.645,5.91,1.63,290.137,-5.416,4.98,.94,290.149,-.892,5.46,-.04,290.159,-22.402,5.59,.28,290.167,65.715,4.6,.03,290.418,-17.847,3.92,.23,290.432,-15.955,4.52,.08,290.462,-18.308,5.84,1.06,290.59,-.252,5.81,1.09,290.66,-44.459,3.96,-.09,290.712,26.262,5.22,-.12,290.713,-54.424,5.03,.02,290.805,-44.8,4.27,.35,290.972,-40.616,3.96,-.1,290.985,43.388,5.85,.92,291.032,29.621,4.99,-.12,291.243,11.944,5.17,.76,291.267,-29.309,5.91,1.28,291.319,-24.509,5.02,.23,291.34,-13.897,5.72,1.37,291.369,19.798,5.14,1,291.375,3.115,3.36,.32,291.374,-23.962,5.45,1.44,291.538,36.318,5.17,-.12,291.546,-15.053,5.71,.01,291.555,20.098,5.6,-.01,291.58,-21.777,5.57,1.23,291.601,13.024,5.76,.46,291.62,19.892,5.84,1.56,291.63,.339,4.64,.58,291.735,-29.743,5.66,-.01,291.858,52.32,5.73,-0,291.951,-54.325,5.7,1.41,292.087,2.93,5.84,-0,292.176,24.665,4.44,1.5,292.238,24.769,5.82,1.02,292.254,1.95,5.79,.09,292.342,14.596,5.57,1.05,292.349,-43.445,5.7,.21,292.427,51.73,3.76,.15,292.467,-26.986,5.46,1.12,292.666,-2.789,5.03,1.77,292.68,27.96,3.05,1.09,292.689,27.965,5.12,-.1,292.796,-68.434,5.98,1.64,292.831,50.307,5.55,1.27,292.84,26.617,5.89,.92,292.943,34.453,4.74,-.15,293.09,69.661,4.67,.79,293.224,-53.186,5.76,.3,293.34,-45.272,5.59,-.02,293.423,49.262,6,1.54,293.522,7.379,4.45,1.18,293.535,-40.035,5.89,.1,293.582,51.237,5.71,.47,293.645,19.773,5,-.09,293.672,42.413,5.34,.06,293.712,29.463,5.39,.58,293.78,-10.56,5.12,1.12,293.804,-48.099,4.88,1.1,294.007,-24.719,5.64,.18,294.111,50.221,4.49,.4,294.158,44.695,5.17,.93,294.177,-24.884,4.59,-.07,294.18,-1.287,4.36,-.08,294.219,11.273,5.98,.88,294.223,-7.027,4.93,-.05,294.264,-18.231,5.66,1.24,294.322,16.463,5.67,1.01,294.393,-14.302,5.46,.5,294.447,-4.648,5.45,.43,294.672,54.974,5.89,.48,294.798,5.398,5.18,-0,294.844,30.153,4.68,.97,294.86,42.818,5.41,-.06,295.024,18.014,4.39,.78,295.03,-23.429,5.97,1.04,295.18,-.621,5.64,.12,295.181,-16.293,5.3,1.11,295.209,45.525,5.06,.43,295.262,17.476,4.39,1.04,295.273,13.816,5.98,-.08,295.454,50.525,5.99,.64,295.63,-16.124,5.06,.32,295.642,11.827,5.28,.57,295.686,32.427,5.93,.12,295.89,-15.47,5.49,.46,295.929,25.772,5.5,.94,295.938,41.773,5.86,1.6,296.069,37.354,4.89,.95,296.077,69.337,5.9,.07,296.244,45.131,2.86,-0,296.416,7.613,5.89,.18,296.505,-31.909,5.51,.02,296.565,10.613,2.72,1.51,296.591,-19.761,4.87,1.06,296.607,33.728,5,.48,296.847,18.534,3.68,1.31,296.866,38.408,5.83,-.09,296.952,25.384,6,.99,297.005,-56.363,5.33,.2,297.043,70.268,3.84,.89,297.175,11.816,5.75,.55,297.244,19.142,5.01,.1,297.259,-10.871,6,1.23,297.355,-72.503,5.39,.23,297.559,-47.557,5.91,1.68,297.642,38.722,5.18,1.67,297.656,40.6,5.68,-.06,297.657,52.988,5.03,1.29,297.687,-59.194,5.41,.08,297.696,8.868,.76,.22,297.695,-10.764,5.38,.4,297.757,10.416,5.12,.56,297.767,22.61,4.9,-.15,297.961,-39.874,5.32,-.04,297.996,47.027,5.6,-.08,298.007,24.992,5.54,.68,298.03,47.932,5.91,-.17,298.05,-19.045,5.88,.98,298.118,1.006,3.87,.63,298.157,-54.971,5.76,.92,298.322,57.523,5.14,-.12,298.328,-3.115,5.63,.23,298.365,24.08,4.57,-.05,298.534,-8.574,5.76,1.66,298.562,8.461,4.71,1.02,298.63,24.319,5.56,-.02,298.657,-8.227,5.7,-.08,298.687,.274,5.6,.1,298.701,36.996,5.79,.77,298.815,-41.868,4.12,1.06,298.828,6.407,3.71,.85,298.907,52.439,4.91,.12,298.96,-26.299,4.7,.75,298.966,38.487,4.95,-.09,298.981,58.846,4.98,1.58,299.005,16.635,5.71,.9,299.059,11.424,5.28,.01,299.077,35.083,3.89,1.02,299.237,-27.17,4.54,1.46,299.276,-58.901,5.24,.01,299.308,40.368,5.46,-.09,299.439,16.789,5.54,-.05,299.488,-15.492,5.01,.06,299.658,30.984,5.51,-.06,299.672,-69.164,5.74,.22,299.689,19.492,3.51,1.57,299.738,-26.196,4.84,.88,299.794,23.101,5.68,.34,299.835,45.773,5.92,.18,299.934,-35.276,4.37,-.15,299.947,-9.958,5.87,.6,299.964,-34.698,5.3,.17,299.98,37.043,5.15,-.13,300.014,17.517,5.33,1.58,300.066,-37.702,5.95,.99,300.084,-33.703,5.65,.5,300.096,-66.949,5.75,1.03,300.148,-72.91,3.97,-.03,300.201,-45.113,5.8,.29,300.246,8.558,5.9,1.53,300.275,27.754,4.66,.18,300.34,50.105,5.06,1.12,300.369,64.821,5.22,1.6,300.436,-59.376,4.95,1.36,300.436,24.8,5.88,-.13,300.469,-66.944,5.32,1.22,300.494,-13.637,5.69,.08,300.506,24.938,5.23,.37,300.664,-27.71,4.43,1.64,300.704,67.874,4.51,1.31,300.818,18.501,5.99,1.42,300.875,16.031,5.73,-.1,300.889,-37.941,4.77,1.42,300.906,29.897,5.73,.75,301.026,17.07,5.8,.6,301.035,7.278,5.51,1.06,301.082,-32.056,4.99,1.21,301.096,-.709,5.67,1.3,301.151,32.219,5.62,.76,301.29,19.991,5.09,1.06,301.387,61.995,5.4,1.19,301.558,53.166,5.81,.45,301.591,35.972,5.38,.85,301.722,23.614,5.08,-.16,301.846,-52.881,4.93,1.59,302.008,-.678,5.97,1.02,302.182,-66.182,3.55,.75,302.222,77.711,4.38,-.05,302.357,36.84,4.93,-.14,302.64,26.904,5.51,.09,302.8,-36.101,5.32,.87,302.826,-.822,3.24,-.07,302.895,62.078,5.7,.53,302.95,26.809,5.51,1.4,303.003,26.479,5.91,-.11,303.108,-12.617,5.84,.48,303.308,-1.009,5.44,1.43,303.325,46.816,4.8,.1,303.349,56.568,4.28,.11,303.365,60.641,5.81,1.48,303.408,46.741,3.8,1.27,303.56,28.695,5.19,.19,303.569,15.198,4.94,.07,303.579,-52.446,5.65,1.5,303.634,36.806,4.93,.15,303.816,25.592,4.79,-.18,303.822,-27.033,5.73,.88,303.849,33.729,5.7,.93,303.868,47.714,3.96,1.45,303.876,23.509,5.18,1.02,303.942,27.814,4.5,1.26,304.003,45.58,5.87,.45,304.196,24.671,5.3,.95,304.23,40.365,5.27,1.65,304.38,66.854,5.91,.6,304.412,-12.508,4.3,.93,304.447,38.033,4.77,.38,304.506,-21.81,5.86,1,304.514,-12.545,3.58,.88,304.529,40.732,5.83,.07,304.603,55.397,5.76,.12,304.619,37,5.58,.06,304.663,34.983,5.14,.66,304.848,-19.119,5.28,1.39,304.903,62.258,5.71,-.04,305.001,13.548,5.96,.3,305.025,68.88,5.59,1.47,305.089,17.793,5.82,1.5,305.166,-12.759,4.77,-.05,305.253,-14.781,3.05,.79,305.298,63.98,5.69,1.56,305.514,24.446,5.5,-.09,305.522,45.795,5.58,1.08,305.557,40.257,2.23,.67,305.615,-42.05,5.6,0,305.689,41.026,5.95,1.63,305.795,5.343,5.3,.98,305.935,37.476,5.87,-.17,305.965,32.19,4.43,1.33,305.972,-42.423,5.64,.2,306.362,-28.663,5.86,1.1,306.412,-56.735,1.94,-.12,306.419,21.41,5.68,.92,306.759,49.383,5.73,.34,306.83,-18.212,5.08,-.05,306.893,38.44,5.63,.07,307.061,81.423,5.38,1.01,307.215,-17.814,4.77,.39,307.335,36.455,5.9,.41,307.349,30.369,4.01,.4,307.365,81.091,5.96,.94,307.363,56.068,5.89,-.05,307.395,62.994,4.21,.2,307.413,-2.885,4.91,1.16,307.475,-18.583,5.94,.06,307.515,48.952,4.94,-.09,307.828,49.22,5.44,1.57,307.877,74.955,5.18,.1,308.099,-9.853,5.66,.69,308.303,11.303,4.03,-.12,308.324,-80.965,5.76,1.12,308.476,35.251,4.61,1.59,308.478,46.694,5.78,-.14,308.48,-44.516,5.12,1,308.488,13.027,5.39,.09,308.827,14.674,4.64,.12,308.895,-60.582,4.75,.29,309.182,-2.55,4.91,1.61,309.269,26.462,5.59,-.05,309.387,14.595,3.64,.42,309.392,-47.291,3.11,1,309.397,-61.53,4.86,.45,309.455,11.378,5.42,.05,309.577,-81.289,5.89,1.69,309.584,-1.105,4.31,.95,309.631,21.201,4.81,-.03,309.633,24.116,5.06,-.13,309.646,23.68,5.91,.95,309.683,13.315,5.69,1.51,309.748,30.334,5.68,1.09,309.771,15.838,5.99,-.14,309.782,10.086,5.07,.7,309.818,-14.955,5.24,-.13,309.854,.486,5.15,1.06,309.909,15.912,3.77,-.06,310.011,-60.549,5.11,.54,310.012,-18.139,5.15,1.65,310.013,43.459,5.97,1.19,310.083,-33.432,5.47,1.12,310.135,-16.124,5.79,1,310.261,32.307,5.53,.87,310.349,-31.598,5.75,1.55,310.358,45.28,1.25,.09,310.485,41.717,5.68,-.11,310.488,-66.761,5.14,-.06,310.512,-76.181,5.99,.45,310.553,50.34,5.41,-.11,310.647,82.531,5.75,0,310.796,66.657,5.59,.22,310.865,15.075,4.43,.3,311.01,-51.921,4.51,.28,311.092,56.488,5.91,1.64,311.219,25.271,4.92,1.18,311.24,-66.203,3.42,.16,311.322,61.839,3.41,.91,311.338,57.58,4.52,.54,311.416,30.72,4.22,1.05,311.524,-25.271,4.13,.43,311.542,-21.514,5.91,.07,311.553,33.97,2.48,1.02,311.584,-39.199,5.48,-.08,311.662,16.124,5.15,.49,311.665,16.124,4.27,1.04,311.795,34.374,4.93,1.29,311.852,36.491,4.53,-.08,311.889,80.552,5.36,1.14,311.919,-9.496,3.78,0,311.934,-5.028,4.43,1.64,311.951,6.008,5.57,-.01,311.955,47.832,5.6,1.47,312.121,-43.989,5.11,.36,312.235,46.114,4.81,.57,312.323,-25.781,5.86,-.07,312.326,-68.776,5.41,1.12,312.371,-46.227,4.9,1.49,312.492,-33.78,4.89,1,312.52,44.059,5.06,.2,312.674,-12.545,5.87,1.07,312.753,-37.913,5.52,1.38,312.857,-5.627,5.99,.46,312.868,28.25,5.66,.62,312.875,-51.608,5.06,1.12,312.91,-62.429,5.67,.2,312.955,-26.919,4.12,1.63,313.032,27.097,4.56,.83,313.036,-5.507,5.55,-.08,313.163,-8.983,4.73,.33,313.312,44.387,4.8,-.13,313.327,45.182,5.48,1.09,313.417,-39.81,5.34,1.32,313.475,33.438,5.47,1.52,313.64,28.058,5.03,1.48,313.685,75.926,5.99,.95,313.699,-17.923,5.78,1.12,313.702,-58.454,3.67,1.25,313.903,13.722,5.19,1.12,313.911,12.569,5.54,.13,313.957,47.418,5.68,.41,314.106,50.729,5.83,.34,314.108,49.196,5.92,1.05,314.145,44.925,5.96,.02,314.197,-26.296,5.7,.51,314.225,-9.697,5.49,1.47,314.293,41.167,3.94,.03,314.419,-16.032,5.89,.18,314.568,22.326,5.3,1.42,314.581,44.472,5.55,.97,314.608,10.839,5.51,.93,314.625,50.462,5.59,-.14,314.674,-14.483,5.95,.24,314.769,4.293,5.3,.46,314.771,4.295,5.24,.46,314.856,59.439,5.54,1.41,314.957,47.521,4.74,-.08,315.017,7.516,5.98,.28,315.089,-51.265,5.76,.48,315.115,19.33,5.69,1.59,315.296,46.156,5.38,-.21,315.323,-32.258,4.67,.89,315.538,56.67,5.83,-.06,315.613,-38.531,5.93,1.11,315.741,-38.631,5.32,.42,315.948,53.286,5.93,1,316.02,-5.823,5.53,.68,316.101,-19.855,4.82,.17,316.144,5.503,5.63,1.65,316.179,-77.024,5.13,.49,316.233,43.928,3.72,1.61,316.309,-54.727,5.17,1.2,316.361,5.958,5.94,.54,316.372,78.126,5.91,-.07,316.487,-17.233,4.08,-.01,316.505,-30.125,5.69,1.05,316.597,71.432,5.88,.39,316.603,-32.342,5.2,1.1,316.606,-41.386,5.55,1.35,316.626,31.185,5.77,.55,316.65,47.648,4.56,1.57,316.725,38.749,5.2,1.07,316.782,-25.006,4.49,1.6,317.136,-63.928,5.75,1.18,317.14,-21.194,5.3,0,317.162,30.206,5.6,-.05,317.195,-88.957,5.45,.28,317.344,-73.173,5.67,.59,317.399,-11.372,4.5,.93,317.565,53.563,5.75,-.11,317.585,10.132,4.7,.26,317.951,59.987,5.64,.11,318.057,-40.269,5.83,.45,318.234,30.227,3.21,.99,318.263,-39.425,5.25,.46,318.322,-27.619,5.41,1.43,318.329,-36.423,5.97,.97,318.336,-70.126,5.06,1.58,318.62,10.007,4.47,.53,318.698,38.045,3.74,.39,318.908,-20.652,5.17,1.16,318.927,77.012,5.92,1.53,318.937,-15.171,5.31,1.64,318.941,-53.263,5.73,.19,318.956,5.248,3.92,.55,319.309,55.798,6,1.45,319.354,39.395,4.22,.1,319.48,34.897,4.41,-.1,319.485,-32.172,4.71,.07,319.489,-17.985,5.4,-.12,319.546,-4.519,5.83,-.13,319.613,43.946,5.04,-.06,319.645,62.586,2.45,.26,319.717,11.203,5.97,1.61,319.815,58.623,5.51,1.11,319.843,64.872,5.19,-.04,319.842,38.237,5.89,.51,319.87,49.51,5.75,-.12,319.967,-53.449,4.39,.19,320.19,-40.809,4.8,.03,320.268,23.856,5.58,1.06,320.268,-4.56,5.87,.91,320.27,7.354,5.81,1.66,320.502,49.389,5.68,1.1,320.522,19.805,4.08,1.11,320.562,-16.834,4.28,.89,320.723,6.811,5.16,.06,320.734,-9.319,5.99,1.52,320.752,-22.669,5.63,1.64,320.995,24.274,5.7,.31,321.04,-20.852,5.38,1.18,321.048,-12.878,5.48,.3,321.103,-41.007,5.76,-.04,321.142,26.175,5.67,.32,321.207,80.525,5.97,.95,321.304,-9.749,5.71,.21,321.321,-3.557,5.48,1.45,321.332,46.714,5.59,.34,321.446,36.667,5.93,.03,321.595,-37.829,5.64,1.19,321.611,-65.366,4.21,.49,321.667,-22.411,3.77,1,321.715,48.835,5.29,.11,321.757,-42.548,5.5,.39,321.812,-21.196,5.78,1.44,321.839,37.117,5.3,-.14,321.917,27.609,5.39,.05,321.942,66.809,5.42,-.1,322.034,32.225,5.75,.33,322.165,70.561,3.23,-.2,322.181,-21.807,4.5,.89,322.187,-69.505,5.47,1.55,322.249,22.179,5.84,1.37,322.362,46.541,5.22,.96,322.487,23.639,4.52,1.62,322.747,60.459,5.53,.1,322.89,-5.571,2.9,.83,323.024,-41.179,5.29,1.11,323.061,-33.945,5.97,.05,323.236,49.978,5.77,-.04,323.348,-44.849,5.57,1.04,323.495,45.592,3.98,.89,323.694,38.534,4.87,1.08,323.713,-20.084,5.7,.42,323.823,-3.983,5.79,1.11,324.01,45.375,5.96,1.34,324.046,-26.172,5.73,.23,324.237,40.413,5.04,.2,324.27,-19.466,4.51,-.18,324.438,-7.854,4.68,.17,324.439,19.319,5.46,.32,324.48,62.082,4.76,.25,324.633,5.772,5.66,.27,324.74,57.489,5.74,.2,324.755,20.265,5.77,.31,324.889,2.244,5.1,1.03,325.023,-16.662,3.69,.32,325.046,43.274,5.09,1.6,325.369,-77.39,3.73,1.01,325.387,-14.048,5.16,.67,325.48,71.311,4.55,1.11,325.503,-23.263,5.24,.99,325.505,35.51,5.98,2.5,325.524,51.19,4.69,-.12,325.542,1.285,5.66,1.45,325.564,5.68,5.3,1.65,325.596,41.077,5.73,.06,325.665,-18.866,4.72,.87,325.767,72.32,5.18,1.06,325.768,-14.4,5.88,.26,325.777,41.155,5.51,1.61,325.857,38.284,5.69,-.01,325.877,58.78,4.23,2.24,326.004,-14.749,5.96,.22,326.036,28.743,4.49,.51,326.046,9.875,2.38,1.52,326.128,17.35,4.34,1.16,326.13,14.772,5.96,.59,326.161,25.645,4.14,.42,326.222,62.461,5.94,.31,326.237,-33.026,4.35,-.05,326.251,-9.082,5.1,1.11,326.362,61.121,4.25,.47,326.518,22.949,5.29,1.38,326.568,-9.276,6,1.63,326.634,-11.366,5.57,-0,326.698,49.31,4.23,-.12,326.76,-16.127,2.85,.18,326.808,2.686,5.63,.01,326.855,60.693,5.53,1.57,326.934,-30.898,5.02,.04,327.066,-47.304,5.57,.6,327.461,30.174,5.07,.01,327.5,-64.713,5.62,1.02,327.536,17.286,5.34,.39,327.697,-69.629,5.52,1.38,327.727,-82.719,5.27,.76,327.893,19.827,5.78,-.1,328.004,55.797,5.7,-.08,328.125,28.794,5.52,.43,328.266,25.925,5.09,-.15,328.324,-13.552,5.08,.38,328.406,19.668,5.69,.01,328.482,-37.365,3,-.08,328.543,-4.276,5.71,1.19,328.721,56.611,5.74,.66,328.798,-61.887,5.92,.39,328.879,65.321,5.84,-.04,329.095,-37.254,5.45,.08,329.163,63.626,5.11,1.55,329.235,12.076,5.54,.05,329.48,-54.993,4.4,.3,329.723,62.698,5.96,1.64,329.812,73.18,5.04,.44,329.825,-38.395,5.5,1,330.033,6.717,6,-.11,330.209,-28.454,5.43,-.1,330.271,.605,5.6,1.28,330.272,13.12,5.61,.34,330.288,8.257,5.65,1.44,330.461,52.882,5.79,-.11,330.519,58,5.55,.02,330.736,44.65,5.57,-.03,330.766,-76.118,5.94,.4,330.819,-6.522,5.55,.96,330.84,-56.786,4.69,1.06,330.829,-2.155,4.74,-.1,330.829,11.387,5.83,-.05,330.948,64.628,4.26,.38,330.971,63.12,5.26,1.56,331.153,-26.822,5.97,-.17,331.198,-.906,5.29,.23,331.252,62.786,5.27,1.41,331.287,62.28,5.07,.24,331.297,26.674,5.75,1.25,331.394,28.964,5.69,-.05,331.42,5.059,4.86,1.44,331.446,-.32,2.95,.97,331.463,-59.636,5.62,1.47,331.508,45.014,5.09,1.57,331.529,-39.543,4.47,1.35,331.609,-13.87,4.29,-.07,331.753,25.345,3.77,.43,331.869,19.476,5.74,.33,331.96,21.703,5.79,-.08,332.058,-46.961,1.73,-.07,332.096,-32.989,4.5,.05,332.108,-34.044,4.99,1.5,332.246,-18.52,5.8,-.15,332.307,33.172,5.58,.98,332.452,72.341,4.79,.92,332.482,-34.015,5.37,.24,332.497,33.178,4.28,.47,332.537,-32.548,4.94,.49,332.55,6.198,3.52,.09,332.641,-4.267,5.98,.98,332.656,11.624,5.78,1.62,332.656,-11.565,5.43,-.12,332.662,70.133,5.52,.39,332.714,58.201,3.39,1.56,332.791,50.823,5.38,.15,332.877,59.414,5.05,.19,332.953,56.839,5.24,.53,332.964,16.041,5.93,.95,333.008,60.759,5.37,1.18,333.034,24.951,5.97,1.5,333.094,63.291,5.76,1.65,333.199,34.605,5.34,1.13,333.294,86.108,5.27,-.03,333.411,28.608,5.87,1.17,333.435,-25.181,5.58,.5,333.455,45.441,5.53,.02,333.47,39.715,4.5,1.39,333.575,-21.075,5.33,.81,333.578,-27.767,5.45,-.12,333.685,42.954,5.72,.01,333.759,57.044,4.18,.28,333.904,-41.347,4.79,.79,333.992,37.749,4.14,1.45,334.111,57.22,5.88,.95,334.111,-41.627,5.11,.93,334.2,-12.831,5.34,1.13,334.209,-7.783,4.17,.98,334.219,-9.04,5.8,1.16,334.277,-5.387,5.75,.88,334.461,-77.512,5.49,.31,334.553,62.804,5.75,1.26,334.565,-53.627,5.36,.61,334.625,-60.26,2.87,1.39,334.753,-13.305,5.96,1.07,335.007,-80.44,5.09,1.28,335.05,-7.821,5.35,-.05,335.115,5.79,5.37,-.04,335.256,46.537,4.55,-.1,335.331,28.331,4.78,-.01,335.38,12.205,4.82,-.13,335.398,-21.598,5.12,1.06,335.414,-1.387,3.86,-.06,335.783,-45.928,5.62,.37,335.878,-24.763,5.53,.98,335.884,-7.194,5.92,1,335.89,52.229,4.42,1.01,336.029,-4.837,5.79,-.03,336.113,-13.529,5.76,.97,336.129,49.476,4.55,.09,336.154,-72.255,5.28,.66,336.235,-57.797,5.31,.67,336.294,-70.432,5.78,.4,336.319,1.377,4.8,-.17,336.503,70.771,5.47,1.22,336.643,-16.742,5.55,.62,336.656,4.394,5.76,.52,336.677,78.786,5.83,.17,336.772,65.132,5.52,.3,336.833,-64.966,4.51,-.03,336.943,31.84,6,1.44,336.965,4.696,4.78,1.04,337.157,-67.489,5.56,.21,337.163,-39.132,5.47,.96,337.208,-.02,3.65,.41,337.283,9.129,5.6,1.58,337.293,58.415,4.07,.78,337.293,26.763,5.79,1.25,337.317,-43.496,3.97,1.02,337.383,47.707,4.34,1.68,337.439,-43.749,4.12,1.57,337.442,-27.107,5.95,.36,337.471,78.824,5.45,.09,337.491,4.432,5.51,.39,337.508,32.573,5.64,-.03,337.622,43.123,4.52,-.09,337.662,-10.678,4.82,-.05,337.823,50.282,3.76,.03,337.876,-32.346,4.29,.01,337.906,-85.967,5.76,1.02,338.068,76.226,5.7,.02,338.11,39.78,5.88,.17,338.25,-61.982,4.91,1.61,338.419,56.625,5.72,.97,338.512,-1.574,5.88,.98,338.673,-20.708,5.21,.45,338.839,-.117,4.04,-.08,338.902,-23.991,5.97,.98,338.942,73.643,5.08,.4,338.968,39.634,5.73,-.16,339.148,-31.664,5.82,1.07,339.245,-40.591,5.85,.06,339.304,75.372,5.8,1.59,339.343,51.545,4.64,.25,339.439,-4.228,5.04,1.14,339.658,56.796,5.11,1.54,339.663,63.584,5.19,.08,339.714,-33.081,5.66,.04,339.719,19.522,5.84,.92,339.815,39.05,4.89,-.21,340.077,53.846,5.94,.95,340.093,-30.659,5.88,1.3,340.129,44.276,4.5,1.32,340.164,-27.044,4.18,-.1,340.204,-57.422,5.98,1.45,340.219,14.549,5.72,.72,340.365,10.831,3.41,-.09,340.369,40.225,5.25,-.14,340.4,41.549,5.93,1,340.439,29.308,4.8,-.01,340.489,14.516,5.92,1.11,340.654,-47.211,5.99,.58,340.667,-46.885,2.07,1.61,340.751,30.221,2.93,.85,340.875,-41.414,4.84,1.03,340.897,-18.83,4.68,1.36,341.022,39.465,5.93,1.49,341.023,41.819,5.11,.96,341.408,-53.5,4.84,1.18,341.42,-46.547,5.52,1.3,341.515,-81.382,4.13,.21,341.543,44.546,5.84,.36,341.633,23.566,3.97,1.07,341.673,12.173,4.2,.5,341.871,83.154,4.77,1.26,341.888,-19.613,5.24,.94,341.928,-14.056,5.68,-.02,342.046,37.417,5.82,1.02,342.139,-51.317,3.49,.08,342.398,-13.593,4.05,1.57,342.42,66.2,3.5,1.05,342.443,55.903,5.43,1.17,342.501,24.602,3.51,.93,342.591,41.953,5.91,.06,342.595,-80.124,5.32,-.13,342.759,-39.157,5.43,1.44,342.763,85.374,5.89,1.34,342.837,-29.536,5.99,.91,342.844,61.697,5.61,.78,343.009,43.312,4.95,1.56,343.1,9.836,5.16,.49,343.131,-32.876,4.46,-.04,343.154,-7.58,3.73,1.63,343.259,16.841,5.86,1.13,343.37,-11.617,5.8,-.08,343.417,44.749,5.79,.28,343.529,40.377,5.82,1.14,343.604,84.346,4.7,1.42,343.663,-15.821,3.27,.07,343.69,-16.272,5.53,1.11,343.761,37.077,5.91,.4,343.796,-4.988,5.72,.88,343.807,8.816,4.91,-0,343.935,36.351,5.73,-.05,343.987,-32.54,4.2,.95,344.099,41.604,5.6,-.15,344.108,49.733,4.99,1.78,344.199,-47.969,5.72,.23,344.269,48.684,5.34,-.1,344.367,20.769,5.45,.67,344.413,-29.622,1.17,.14,344.799,11.729,5.76,.29,344.864,.963,5.43,.98,344.899,-29.462,5.51,.27,345.021,56.945,5.1,1.01,345.024,-25.164,5.66,1.25,345.179,3.012,5.85,1.34,345.22,-52.754,4.11,.96,345.282,-50.95,5.68,1.41,345.331,-28.854,5.55,1.35,345.382,-4.712,5.94,.99,345.48,42.326,3.62,-.1,345.652,42.758,5.09,.09,345.684,-20.871,5.97,.95,345.874,-34.749,5.12,.3,345.887,67.209,5.25,1.25,345.944,28.083,2.44,1.66,345.969,3.82,4.48,-.12,345.998,-41.479,5.79,1.07,346.046,50.052,4.64,1.06,346.165,-53.965,5.37,1.45,346.19,15.205,2.49,-0,346.218,-68.82,5.53,.4,346.291,-7.694,5.44,.31,346.653,59.42,4.84,-.06,346.67,-23.743,4.48,.89,346.72,-43.52,4.28,.42,346.723,-38.892,5.62,.01,346.751,9.409,4.54,1.56,346.778,25.468,4.76,1.28,346.812,-50.687,5.81,.49,346.87,21.134,5.97,.26,346.914,46.387,5.3,1.41,346.939,49.296,5.68,.45,346.974,75.388,4.41,.8,347.088,-28.824,5.6,.88,347.171,2.128,5.42,.91,347.362,-21.172,3.68,1.2,347.381,8.677,5.05,1.48,347.434,59.333,5.68,.32,347.436,-28.089,5.88,1.31,347.479,-22.458,4.71,.67,347.489,-42.861,5.83,.47,347.506,9.822,5.39,-.07,347.541,-40.592,5.9,1.56,347.59,-45.247,3.88,1,347.613,43.544,5.91,.45,347.678,17.594,5.68,1.33,347.934,8.72,5.15,.14,348.137,49.406,4.53,.3,348.321,57.168,5.57,1,348.36,11.065,5.85,1,348.581,-6.049,4.22,1.54,348.655,74.231,5.89,-.01,348.744,-41.105,5.77,1.16,348.893,-3.496,5.56,.06,348.907,70.888,5.55,.26,348.973,-9.088,4.24,1.11,349.166,-44.489,5.92,1.05,349.176,53.214,5.58,.56,349.212,-7.726,4.93,1.61,349.24,-62.001,5.64,.52,349.291,3.282,3.7,.92,349.357,-58.236,3.99,.41,349.436,49.015,4.82,1.67,349.476,-9.182,4.41,-.14,349.541,-40.824,5.54,.45,349.597,41.774,5.98,.21,349.656,68.111,4.75,.84,349.706,-32.532,4.41,1.11,349.74,-9.611,4.99,-.02,349.776,-13.455,5.19,.9,349.778,-13.459,5.2,.79,349.85,-5.124,5.56,.39,349.85,-18.075,5.96,1.53,349.874,48.625,5.44,1.01,349.968,42.078,5.81,1.51,350.086,5.381,5.05,1.2,350.159,23.74,4.58,.18,350.207,30.415,5.58,1.5,350.222,38.182,5.77,.47,350.315,-26.987,5.65,.82,350.479,31.812,5.35,-.1,350.636,60.133,5.56,1.68,350.663,-15.039,5.19,.2,350.743,-20.101,3.96,1.08,350.769,12.314,5.09,1.31,351.055,-51.891,5.75,1.61,351.209,62.283,4.96,1.68,351.212,32.385,5.56,-.07,351.331,-56.849,5.6,1.06,351.345,23.404,4.42,.62,351.512,-20.642,4.38,1.46,351.652,-52.722,5.53,.41,351.733,1.256,4.95,.04,351.754,87.308,5.56,.25,351.781,42.912,5.75,-.01,351.812,-58.476,5.63,.98,351.819,70.36,5.6,.16,351.918,25.167,5.99,-.07,351.992,6.379,4.27,1.06,352.016,-87.482,5.5,1.28,352.254,-63.111,5.66,-.14,352.289,12.761,4.54,.94,352.508,58.549,4.89,-.12,352.823,39.236,5.22,1.03,353.243,-37.818,4.38,-.1,353.319,-20.915,4.7,.02,353.332,-77.385,5.82,.68,353.367,22.499,5.33,1.48,353.488,31.325,4.97,1.38,353.538,-1.248,5.91,.3,353.656,40.236,5.55,.1,353.659,33.497,5.63,1.04,353.706,-15.246,5.95,1.35,353.746,71.642,5.86,1.68,353.769,-42.615,4.69,.08,354.097,2.102,5.68,.45,354.384,44.429,5.81,-.06,354.391,46.458,3.81,.98,354.415,-13.06,5.66,1.02,354.462,-45.492,4.74,.08,354.487,18.401,5.49,.01,354.534,43.268,4.29,-.08,354.599,-76.87,5.99,.91,354.785,50.472,5.35,-.06,354.792,75.293,5.95,.12,354.837,77.632,3.21,1.03,354.838,74.003,5.98,.89,354.946,-14.222,4.97,.26,354.979,9.677,5.99,.21,354.988,5.626,4.13,.51,355.102,44.334,4.15,-.07,355.159,-32.073,5.3,.96,355.287,-11.681,5.89,.98,355.394,-18.027,5.36,1.58,355.441,-17.817,4.82,.82,355.486,7.25,5.89,.1,355.512,1.78,4.49,.2,355.616,-15.448,5.27,1.34,355.681,-14.545,4.49,-.03,355.843,10.332,5.09,1.69,355.998,29.361,4.93,.94,356.05,-64.404,5.73,1.39,356.05,-18.277,5.24,-.08,356.17,-78.791,5.74,1.11,356.504,-18.678,5.28,.3,356.509,46.42,4.97,1.09,356.598,3.487,4.95,2.51,356.653,66.782,5.95,-.05,356.758,57.451,5.55,1.63,356.764,58.652,4.88,1.12,356.816,-11.911,5.74,1.07,356.817,-50.227,5.18,-.16,356.978,67.807,5.05,.01,356.986,-2.762,5.49,.94,357.209,62.215,5.43,.67,357.231,-28.13,4.59,0,357.365,1.076,5.77,.17,357.414,28.842,5.95,.19,357.421,36.425,5.86,.81,357.561,-9.974,5.93,1.13,357.639,-14.402,5.7,1.49,357.839,9.313,5.77,1.66,357.839,-18.909,5.17,-.12,357.991,2.93,5.59,1.53,358.027,-82.019,5.1,.93,358.122,19.12,5.06,1.59,358.125,-14.251,5.85,1.25,358.155,10.947,5.3,.19,358.211,-8.997,5.76,1.17,358.231,-3.155,5.93,1.07,358.596,57.499,4.51,1.19,358.694,.109,5.78,1.47,359.285,55.706,5.57,.48,359.333,-62.957,5.95,.1,359.387,-82.17,5.72,1.05,359.396,-64.298,5,.06,359.44,25.141,4.63,1.58,359.668,-3.556,4.88,.93,359.732,-52.746,5.13,1.12,359.752,55.755,4.88,-.07,359.828,6.863,4.03,.42,359.866,-29.485,5.59,1.6,359.872,33.724,5.81,.54,359.979,-65.577,4.49,-.07],Yl=[30.975,42.33,17.433,35.621,17.433,35.621,9.832,30.861,9.832,30.861,2.097,29.09,14.302,23.418,11.835,24.267,11.835,24.267,9.639,29.312,9.639,29.312,9.832,30.861,9.832,30.861,9.22,33.719,9.22,33.719,354.534,43.268,354.534,43.268,345.48,42.326,354.534,43.268,355.102,44.334,355.102,44.334,354.391,46.458,17.433,35.621,14.188,38.499,14.188,38.499,12.454,41.079,12.454,41.079,17.375,47.242,17.375,47.242,24.498,48.628,355.102,44.334,356.509,46.42,142.311,-35.951,156.788,-31.068,156.788,-31.068,164.179,-37.138,221.965,-79.045,245.087,-78.696,245.087,-78.696,250.769,-77.517,250.769,-77.517,248.363,-78.897,311.919,-9.496,313.163,-8.983,313.163,-8.983,322.89,-5.571,322.89,-5.571,331.446,-.32,331.446,-.32,335.414,-1.387,335.414,-1.387,337.208,-.02,337.208,-.02,338.839,-.117,338.839,-.117,343.154,-7.58,343.154,-7.58,349.476,-9.182,349.476,-9.182,347.362,-21.172,322.89,-5.571,331.609,-13.87,331.446,-.32,334.209,-7.783,337.208,-.02,336.319,1.377,350.743,-20.101,349.476,-9.182,349.476,-9.182,355.441,-17.817,296.565,10.613,297.696,8.868,297.696,8.868,298.828,6.407,298.828,6.407,302.826,-.822,302.826,-.822,298.118,1.006,298.118,1.006,291.375,3.115,291.375,3.115,286.353,13.864,286.353,13.864,297.696,8.868,297.696,8.868,291.375,3.115,291.375,3.115,286.562,-4.883,261.349,-56.378,262.775,-60.684,262.775,-60.684,252.447,-59.041,252.447,-59.041,254.655,-55.99,254.655,-55.99,254.896,-53.16,254.896,-53.16,262.96,-49.876,262.96,-49.876,261.325,-55.53,42.496,27.261,31.793,23.462,31.793,23.462,28.66,20.808,28.66,20.808,28.383,19.294,89.882,44.947,79.172,45.998,79.172,45.998,76.629,41.234,76.629,41.234,74.248,33.166,74.248,33.166,81.573,28.608,81.573,28.608,89.93,37.213,89.93,37.213,89.882,44.947,89.882,44.947,89.882,54.285,89.882,54.285,79.172,45.998,79.172,45.998,75.492,43.823,75.492,43.823,75.62,41.076,206.816,17.457,208.671,18.398,208.671,18.398,213.915,19.182,213.915,19.182,217.958,30.371,217.958,30.371,218.019,38.308,218.019,38.308,225.487,40.391,225.487,40.391,228.876,33.315,228.876,33.315,221.247,27.074,221.247,27.074,213.915,19.182,213.915,19.182,220.287,13.728,218.019,38.308,214.096,46.088,214.096,46.088,213.366,51.788,213.366,51.788,216.299,51.851,216.299,51.851,214.096,46.088,67.709,-44.954,70.141,-41.864,70.141,-41.864,70.514,-37.144,70.514,-37.144,76.102,-35.483,74.322,53.752,75.855,60.442,75.855,60.442,73.513,66.343,73.513,66.343,57.59,71.332,57.59,71.332,57.38,65.526,57.38,65.526,52.267,59.94,73.513,66.343,94.712,69.32,94.712,69.32,105.017,76.977,134.622,11.858,131.171,18.154,131.171,18.154,130.821,21.468,130.821,21.468,131.667,28.765,131.171,18.154,124.129,9.185,194.002,38.315,188.436,41.358,95.675,-17.956,101.287,-16.716,101.287,-16.716,105.756,-23.833,105.756,-23.833,107.098,-26.393,107.098,-26.393,105.43,-27.935,105.43,-27.935,104.656,-28.972,104.656,-28.972,95.078,-30.063,111.024,-29.303,107.098,-26.393,101.287,-16.716,104.034,-17.054,104.034,-17.054,105.94,-15.633,105.94,-15.633,103.547,-12.039,103.547,-12.039,104.034,-17.054,114.826,5.225,111.788,8.289,304.412,-12.508,305.253,-14.781,305.253,-14.781,307.215,-17.814,307.215,-17.814,311.524,-25.271,311.524,-25.271,312.955,-26.919,312.955,-26.919,321.667,-22.411,321.667,-22.411,326.76,-16.127,326.76,-16.127,325.023,-16.662,325.023,-16.662,320.562,-16.834,320.562,-16.834,316.487,-17.233,316.487,-17.233,304.412,-12.508,99.44,-43.196,95.988,-52.696,95.988,-52.696,138.3,-69.717,138.3,-69.717,153.434,-70.038,153.434,-70.038,160.739,-64.394,160.739,-64.394,158.006,-61.685,158.006,-61.685,154.271,-61.332,154.271,-61.332,139.273,-59.275,139.273,-59.275,125.629,-59.51,125.629,-59.51,119.195,-52.982,119.195,-52.982,122.383,-47.337,122.383,-47.337,131.176,-54.709,131.176,-54.709,139.273,-59.275,160.739,-64.394,166.635,-62.424,166.635,-62.424,167.142,-61.947,167.142,-61.947,168.15,-60.318,168.15,-60.318,167.148,-58.975,167.148,-58.975,163.374,-58.853,163.374,-58.853,158.006,-61.685,28.599,63.67,21.454,60.235,21.454,60.235,14.177,60.717,14.177,60.717,10.127,56.537,10.127,56.537,2.295,59.15,170.252,-54.491,182.09,-50.722,182.09,-50.722,187.01,-50.231,187.01,-50.231,190.379,-48.96,190.379,-48.96,204.972,-53.466,204.972,-53.466,208.885,-47.288,208.885,-47.288,207.404,-42.474,207.404,-42.474,207.376,-41.688,207.376,-41.688,211.671,-36.37,211.671,-36.37,218.877,-42.158,218.877,-42.158,224.79,-42.104,207.376,-41.688,200.149,-36.712,219.896,-60.837,204.972,-53.466,204.972,-53.466,210.956,-60.373,187.01,-50.231,182.913,-52.368,182.913,-52.368,172.942,-59.442,307.395,62.994,311.322,61.839,311.322,61.839,319.645,62.586,319.645,62.586,325.877,58.78,325.877,58.78,333.759,57.044,333.759,57.044,332.714,58.201,332.714,58.201,337.293,58.415,337.293,58.415,342.42,66.2,342.42,66.2,354.837,77.632,354.837,77.632,322.165,70.561,322.165,70.561,319.645,62.586,322.165,70.561,342.42,66.2,40.825,3.236,38.969,5.593,38.969,5.593,37.04,8.46,37.04,8.46,41.236,10.114,41.236,10.114,44.929,8.907,44.929,8.907,45.57,4.09,45.57,4.09,40.825,3.236,40.825,3.236,39.871,.329,39.871,.329,34.837,-2.978,34.837,-2.978,27.865,-10.335,27.865,-10.335,26.017,-15.938,26.017,-15.938,10.897,-17.987,10.897,-17.987,4.857,-8.824,4.857,-8.824,17.148,-10.182,17.148,-10.182,21.006,-8.183,21.006,-8.183,27.865,-10.335,124.632,-76.92,158.867,-78.608,158.867,-78.608,161.318,-80.47,161.318,-80.47,184.587,-79.312,184.587,-79.312,179.907,-78.222,179.907,-78.222,158.867,-78.608,229.379,-58.801,220.627,-64.975,220.627,-64.975,230.844,-59.321,95.528,-33.436,87.74,-35.768,87.74,-35.768,84.912,-34.074,84.912,-34.074,82.803,-35.471,87.74,-35.768,89.787,-42.815,197.497,17.529,197.968,27.878,197.968,27.878,186.734,28.268,284.681,-37.107,286.605,-37.063,286.605,-37.063,287.368,-37.904,287.368,-37.904,287.507,-39.341,287.507,-39.341,287.087,-40.497,287.087,-40.497,285.779,-42.095,285.779,-42.095,282.396,-43.434,282.396,-43.434,278.376,-42.312,233.232,31.359,231.957,29.106,231.957,29.106,233.672,26.715,233.672,26.715,235.686,26.296,235.686,26.296,237.399,26.068,237.399,26.068,239.397,26.878,239.397,26.878,240.361,29.851,182.103,-24.729,182.531,-22.62,182.531,-22.62,183.952,-17.542,183.952,-17.542,187.466,-16.515,187.466,-16.515,188.597,-23.397,188.597,-23.397,182.531,-22.62,174.171,-9.802,171.153,-10.859,171.153,-10.859,169.835,-14.778,169.835,-14.778,164.944,-18.299,164.944,-18.299,167.915,-22.826,167.915,-22.826,170.841,-18.78,170.841,-18.78,171.22,-17.684,171.22,-17.684,176.191,-18.351,176.191,-18.351,179.004,-17.151,169.835,-14.778,171.22,-17.684,191.93,-59.689,183.786,-58.749,186.65,-63.099,187.792,-57.113,318.234,30.227,311.553,33.97,311.553,33.97,305.557,40.257,305.557,40.257,296.244,45.131,296.244,45.131,292.427,51.73,292.427,51.73,289.276,53.368,310.358,45.28,305.557,40.257,305.557,40.257,299.077,35.083,299.077,35.083,292.68,27.96,308.303,11.303,309.387,14.595,309.387,14.595,309.909,15.912,309.909,15.912,311.662,16.124,311.662,16.124,310.865,15.075,310.865,15.075,309.387,14.595,64.007,-51.487,68.499,-55.045,68.499,-55.045,83.406,-62.49,83.406,-62.49,86.193,-65.736,86.193,-65.736,88.525,-63.09,88.525,-63.09,83.406,-62.49,83.406,-62.49,76.378,-57.473,76.378,-57.473,68.499,-55.045,268.382,56.873,269.151,51.489,269.151,51.489,262.608,52.301,262.608,52.301,263.067,55.173,263.067,55.173,268.382,56.873,268.382,56.873,288.139,67.662,288.139,67.662,275.189,71.338,275.189,71.338,257.197,65.715,257.197,65.715,245.998,61.514,245.998,61.514,240.472,58.565,240.472,58.565,231.232,58.966,231.232,58.966,211.097,64.376,211.097,64.376,188.371,69.788,188.371,69.788,172.851,69.331,275.189,71.338,275.264,72.733,288.139,67.662,297.043,70.268,318.956,5.248,318.62,10.007,318.62,10.007,317.585,10.132,76.962,-5.086,71.376,-3.255,71.376,-3.255,69.08,-3.353,69.08,-3.353,62.966,-6.838,62.966,-6.838,59.507,-13.508,59.507,-13.508,56.536,-12.102,56.536,-12.102,55.812,-9.763,55.812,-9.763,53.233,-9.458,53.233,-9.458,44.107,-8.898,44.107,-8.898,41.031,-13.859,41.031,-13.859,41.276,-18.573,41.276,-18.573,45.598,-23.625,45.598,-23.625,49.879,-21.758,49.879,-21.758,53.447,-21.633,53.447,-21.633,56.712,-23.25,56.712,-23.25,68.888,-30.562,68.888,-30.562,66.009,-34.017,66.009,-34.017,64.474,-33.798,64.474,-33.798,57.364,-36.2,57.364,-36.2,54.274,-40.275,54.274,-40.275,49.982,-43.07,49.982,-43.07,44.565,-40.305,44.565,-40.305,40.167,-39.855,40.167,-39.855,36.746,-47.704,36.746,-47.704,34.127,-51.512,34.127,-51.512,28.989,-51.609,28.989,-51.609,24.428,-57.237,48.019,-28.988,42.273,-32.406,42.273,-32.406,31.123,-29.297,93.719,22.507,95.74,22.514,95.74,22.514,100.983,25.131,100.983,25.131,107.785,30.245,107.785,30.245,113.649,31.888,113.649,31.888,116.329,28.026,116.329,28.026,113.981,26.896,113.981,26.896,110.031,21.982,110.031,21.982,106.027,20.57,106.027,20.57,99.428,16.399,99.428,16.399,101.322,12.896,110.031,21.982,109.523,16.54,345.22,-52.754,342.139,-51.317,342.139,-51.317,340.667,-46.885,340.667,-46.885,337.439,-43.749,337.439,-43.749,332.058,-46.961,332.058,-46.961,340.667,-46.885,337.317,-43.496,333.904,-41.347,333.904,-41.347,331.529,-39.543,331.529,-39.543,328.482,-37.365,245.48,19.153,247.555,21.49,247.555,21.49,250.322,31.603,250.322,31.603,250.724,38.922,250.724,38.922,248.526,42.437,248.526,42.437,244.935,46.313,244.935,46.313,242.192,44.935,242.192,44.935,238.169,42.452,250.322,31.603,255.072,30.926,250.724,38.922,258.762,36.809,269.063,37.251,260.921,37.146,260.921,37.146,258.762,36.809,258.762,36.809,255.072,30.926,255.072,30.926,258.758,24.839,258.758,24.839,266.615,27.721,266.615,27.721,269.441,29.248,269.441,29.248,271.886,28.762,258.662,14.39,247.555,21.49,63.501,-42.294,40.639,-50.8,40.639,-50.8,39.352,-52.543,39.352,-52.543,40.165,-54.55,40.165,-54.55,45.903,-59.738,45.903,-59.738,44.699,-64.071,131.694,6.419,132.108,5.838,132.108,5.838,130.806,3.399,130.806,3.399,129.689,3.341,129.689,3.341,129.414,5.704,129.414,5.704,131.694,6.419,131.694,6.419,133.848,5.946,133.848,5.946,138.591,2.314,138.591,2.314,144.964,-1.143,144.964,-1.143,141.897,-8.659,141.897,-8.659,147.87,-14.847,147.87,-14.847,152.647,-12.354,152.647,-12.354,156.523,-16.836,156.523,-16.836,162.406,-16.194,162.406,-16.194,173.25,-31.858,173.25,-31.858,178.227,-33.908,178.227,-33.908,199.73,-23.172,199.73,-23.172,211.593,-26.682,211.593,-26.682,222.572,-27.96,6.438,-77.254,56.81,-74.239,56.81,-74.239,39.897,-68.267,39.897,-68.267,35.437,-68.659,35.437,-68.659,28.734,-67.647,28.734,-67.647,29.692,-61.57,309.392,-47.291,311.01,-51.921,311.01,-51.921,313.702,-58.454,313.702,-58.454,329.48,-54.993,329.48,-54.993,319.967,-53.449,319.967,-53.449,309.392,-47.291,335.89,52.229,337.823,50.282,337.823,50.282,337.383,47.707,337.383,47.707,335.256,46.537,335.256,46.537,337.622,43.123,337.622,43.123,340.129,44.276,340.129,44.276,337.383,47.707,337.383,47.707,336.129,49.476,336.129,49.476,335.89,52.229,337.622,43.123,333.47,39.715,333.47,39.715,333.992,37.749,152.093,11.967,151.833,16.763,151.833,16.763,154.993,19.841,154.993,19.841,168.527,20.524,168.527,20.524,177.265,14.572,177.265,14.572,168.56,15.43,168.56,15.43,152.093,11.967,154.993,19.841,154.173,23.417,154.173,23.417,148.191,26.007,148.191,26.007,146.463,23.774,151.857,35.245,156.478,33.796,156.478,33.796,163.328,34.215,163.328,34.215,156.971,36.707,156.971,36.707,151.857,35.245,151.857,35.245,143.556,36.398,91.539,-14.935,89.101,-14.168,89.101,-14.168,86.739,-14.822,86.739,-14.822,83.183,-17.822,83.183,-17.822,78.233,-16.206,78.233,-16.206,76.365,-22.371,76.365,-22.371,82.061,-20.759,82.061,-20.759,86.116,-22.448,86.116,-22.448,87.83,-20.879,78.308,-12.941,78.233,-16.206,78.233,-16.206,79.894,-13.177,226.018,-25.282,222.72,-16.042,222.72,-16.042,229.252,-9.383,229.252,-9.383,233.882,-14.79,233.882,-14.79,234.256,-28.135,234.256,-28.135,234.664,-29.778,222.72,-16.042,233.882,-14.79,237.74,-33.627,234.942,-34.412,234.942,-34.412,230.452,-36.261,230.452,-36.261,230.343,-40.648,230.343,-40.648,224.633,-43.134,224.633,-43.134,220.482,-47.388,220.482,-47.388,228.071,-52.099,228.071,-52.099,229.633,-47.875,229.633,-47.875,230.67,-44.69,230.67,-44.69,233.785,-41.167,233.785,-41.167,240.031,-38.397,240.031,-38.397,241.648,-36.802,230.343,-40.648,233.785,-41.167,94.906,59.011,104.319,58.423,104.319,58.423,111.678,49.212,111.678,49.212,125.709,43.188,125.709,43.188,135.16,41.783,135.16,41.783,139.711,36.803,139.711,36.803,140.264,34.393,281.193,37.605,281.095,39.613,281.095,39.613,279.235,38.784,279.235,38.784,281.193,37.605,281.193,37.605,283.626,36.899,283.626,36.899,284.736,32.69,284.736,32.69,282.52,33.363,282.52,33.363,281.193,37.605,92.56,-74.753,82.971,-76.341,82.971,-76.341,73.797,-74.937,73.797,-74.937,75.679,-71.314,312.492,-33.78,312.121,-43.989,312.121,-43.989,320.19,-40.809,320.19,-40.809,319.485,-32.172,319.485,-32.172,315.323,-32.258,315.323,-32.258,312.492,-33.78,115.312,-9.551,122.148,-2.984,122.148,-2.984,107.966,-.493,107.966,-.493,97.204,-7.033,97.204,-7.033,93.714,-6.275,107.966,-.493,101.965,2.412,101.965,2.412,95.942,4.593,95.942,4.593,98.226,7.333,98.226,7.333,100.244,9.896,176.402,-66.729,184.393,-67.961,184.393,-67.961,189.296,-69.136,189.296,-69.136,191.57,-68.108,191.57,-68.108,195.568,-71.549,195.568,-71.549,188.117,-72.133,188.117,-72.133,189.296,-69.136,241.623,-45.173,246.796,-47.555,246.796,-47.555,244.96,-50.156,244.96,-50.156,240.804,-49.23,240.804,-49.23,241.623,-45.173,216.73,-83.668,341.515,-81.382,341.515,-81.382,325.369,-77.39,325.369,-77.39,216.73,-83.668,269.757,-9.774,266.973,2.707,266.973,2.707,265.868,4.567,265.868,4.567,263.734,12.56,263.734,12.56,254.417,9.375,254.417,9.375,247.728,1.984,247.728,1.984,243.586,-3.694,243.586,-3.694,244.58,-4.692,244.58,-4.692,249.29,-10.567,249.29,-10.567,257.594,-15.725,254.417,9.375,249.29,-10.567,249.29,-10.567,247.785,-16.613,247.785,-16.613,246.756,-18.456,246.756,-18.456,246.026,-20.037,246.026,-20.037,246.396,-23.447,265.868,4.567,257.594,-15.725,257.594,-15.725,260.502,-25,260.502,-25,261.839,-29.867,91.893,14.768,88.596,20.276,88.596,20.276,90.98,20.139,90.98,20.139,92.985,14.209,92.985,14.209,90.596,9.647,90.596,9.647,88.793,7.407,88.793,7.407,81.283,6.35,81.283,6.35,73.724,10.151,74.637,1.714,73.563,2.441,73.563,2.441,72.802,5.605,72.802,5.605,72.46,6.961,72.46,6.961,72.653,8.9,72.653,8.9,73.724,10.151,73.724,10.151,74.093,13.514,74.093,13.514,76.142,15.404,76.142,15.404,77.425,15.597,78.635,-8.202,81.119,-2.397,81.119,-2.397,83.002,-.299,83.002,-.299,81.283,6.35,81.283,6.35,83.784,9.934,83.784,9.934,88.793,7.407,88.793,7.407,85.19,-1.943,85.19,-1.943,86.939,-9.67,85.19,-1.943,84.053,-1.202,84.053,-1.202,83.002,-.299,306.412,-56.735,311.24,-66.203,311.24,-66.203,302.182,-66.182,302.182,-66.182,283.054,-62.188,283.054,-62.188,275.807,-61.494,275.807,-61.494,272.145,-63.669,272.145,-63.669,266.433,-64.724,266.433,-64.724,280.759,-71.428,280.759,-71.428,300.148,-72.91,300.148,-72.91,311.24,-66.203,311.24,-66.203,321.611,-65.366,332.497,33.178,340.751,30.221,340.751,30.221,345.944,28.083,345.944,28.083,2.097,29.09,2.097,29.09,3.309,15.184,3.309,15.184,346.19,15.205,346.19,15.205,341.673,12.173,341.673,12.173,340.365,10.831,340.365,10.831,332.55,6.198,332.55,6.198,326.046,9.875,346.19,15.205,345.944,28.083,345.944,28.083,342.501,24.602,342.501,24.602,341.633,23.566,341.633,23.566,331.753,25.345,331.753,25.345,326.161,25.645,56.08,32.288,58.533,31.884,58.533,31.884,59.741,35.791,59.741,35.791,59.464,40.01,59.464,40.01,56.298,42.578,56.298,42.578,55.731,47.788,55.731,47.788,54.122,48.193,54.122,48.193,51.081,49.861,51.081,49.861,46.199,53.506,46.199,53.506,42.674,55.895,42.674,55.895,43.564,52.763,43.564,52.763,47.267,49.613,47.267,49.613,47.374,44.858,47.374,44.858,47.042,40.956,47.042,40.956,47.822,39.612,47.822,39.612,46.294,38.84,46.294,38.84,44.69,39.663,44.69,39.663,44.916,41.033,44.916,41.033,47.042,40.956,61.646,50.351,63.724,48.409,63.724,48.409,62.165,47.712,62.165,47.712,55.731,47.788,47.267,49.613,41.05,49.228,41.05,49.228,25.915,50.689,6.571,-42.306,16.521,-46.718,16.521,-46.718,22.091,-43.318,22.091,-43.318,22.813,-49.073,22.813,-49.073,17.096,-55.246,17.096,-55.246,16.521,-46.718,16.521,-46.718,2.353,-45.747,2.353,-45.747,6.571,-42.306,102.048,-61.941,87.457,-56.167,87.457,-56.167,86.821,-51.066,18.437,24.584,17.915,30.09,17.915,30.09,19.867,27.264,19.867,27.264,18.437,24.584,18.437,24.584,17.863,21.035,17.863,21.035,22.871,15.346,22.871,15.346,26.349,9.158,26.349,9.158,30.512,2.764,30.512,2.764,28.389,3.188,28.389,3.188,25.358,5.488,25.358,5.488,22.546,6.144,22.546,6.144,18.433,7.575,18.433,7.575,15.736,7.89,15.736,7.89,12.171,7.585,12.171,7.585,359.828,6.863,359.828,6.863,354.988,5.626,354.988,5.626,351.992,6.379,351.992,6.379,350.086,5.381,350.086,5.381,349.291,3.282,349.291,3.282,351.733,1.256,351.733,1.256,355.512,1.78,355.512,1.78,356.598,3.487,356.598,3.487,354.988,5.626,349.291,3.282,345.969,3.82,340.164,-27.044,344.413,-29.622,344.413,-29.622,343.987,-32.54,343.987,-32.54,343.131,-32.876,343.131,-32.876,337.876,-32.346,337.876,-32.346,332.096,-32.989,332.096,-32.989,326.237,-33.026,326.237,-33.026,326.934,-30.898,326.934,-30.898,332.096,-32.989,332.096,-32.989,340.164,-27.044,99.44,-43.196,109.286,-37.097,109.286,-37.097,113.845,-28.369,113.845,-28.369,114.708,-26.804,114.708,-26.804,117.324,-24.86,117.324,-24.86,119.215,-22.88,119.215,-22.88,121.886,-24.304,121.886,-24.304,120.896,-40.003,120.896,-40.003,122.383,-47.337,117.324,-24.86,117.022,-25.937,117.022,-25.937,115.952,-28.955,115.952,-28.955,113.845,-28.369,120.896,-40.003,130.026,-35.308,130.026,-35.308,130.898,-33.186,130.898,-33.186,132.633,-27.71,63.606,-62.474,64.121,-59.302,64.121,-59.302,59.687,-61.4,59.687,-61.4,56.05,-64.807,56.05,-64.807,63.606,-62.474,295.024,18.014,296.847,18.534,296.847,18.534,299.689,19.492,295.262,17.476,296.847,18.534,274.407,-36.762,276.043,-34.385,276.043,-34.385,275.249,-29.828,275.249,-29.828,276.993,-25.422,276.993,-25.422,273.441,-21.059,290.66,-44.459,290.972,-40.616,290.972,-40.616,285.653,-29.88,285.653,-29.88,281.414,-26.991,281.414,-26.991,276.993,-25.422,298.815,-41.868,299.934,-35.276,299.934,-35.276,298.96,-26.299,298.96,-26.299,294.177,-24.884,294.177,-24.884,291.319,-24.509,291.319,-24.509,288.885,-25.257,288.885,-25.257,283.816,-26.297,283.816,-26.297,281.414,-26.991,281.414,-26.991,275.249,-29.828,275.249,-29.828,271.452,-30.424,271.452,-30.424,276.043,-34.385,276.043,-34.385,285.653,-29.88,285.653,-29.88,286.735,-27.67,286.735,-27.67,283.816,-26.297,283.816,-26.297,286.171,-21.741,286.171,-21.741,287.441,-21.024,287.441,-21.024,289.409,-18.953,289.409,-18.953,290.418,-17.847,290.418,-17.847,290.432,-15.955,286.171,-21.741,284.433,-21.107,284.433,-21.107,283.542,-22.745,283.542,-22.745,283.816,-26.297,239.713,-26.114,240.083,-22.622,240.083,-22.622,241.359,-19.805,240.083,-22.622,245.297,-25.593,245.297,-25.593,247.352,-26.432,247.352,-26.432,248.971,-28.216,248.971,-28.216,252.541,-34.293,252.541,-34.293,252.968,-38.047,252.968,-38.047,253.646,-42.361,253.646,-42.361,258.038,-43.239,258.038,-43.239,264.33,-42.998,264.33,-42.998,266.896,-40.127,266.896,-40.127,265.622,-39.03,265.622,-39.03,263.402,-37.104,14.652,-29.357,357.231,-28.13,357.231,-28.13,349.706,-32.532,349.706,-32.532,353.243,-37.818,278.802,-8.244,281.794,-4.748,281.794,-4.748,280.568,-9.053,280.568,-9.053,277.299,-14.566,277.299,-14.566,278.802,-8.244,236.547,15.422,235.388,19.67,235.388,19.67,237.185,18.142,237.185,18.142,239.113,15.662,239.113,15.662,236.547,15.422,236.547,15.422,233.701,10.539,233.701,10.539,236.067,6.426,236.067,6.426,237.704,4.478,237.704,4.478,243.586,-3.694,257.594,-15.725,264.397,-15.399,264.397,-15.399,269.757,-9.774,269.757,-9.774,270.77,-8.18,270.77,-8.18,275.327,-2.899,275.327,-2.899,284.055,4.204,151.984,-.372,148.127,-8.105,148.127,-8.105,157.37,-2.739,157.37,-2.739,157.573,-.637,84.411,21.142,68.98,16.509,68.98,16.509,67.166,15.871,67.166,15.871,64.948,15.628,64.948,15.628,65.734,17.543,65.734,17.543,67.154,19.18,67.154,19.18,81.573,28.608,64.948,15.628,60.17,12.49,60.17,12.49,51.792,9.733,51.792,9.733,60.789,5.989,51.792,9.733,51.203,9.029,51.203,9.029,54.218,.402,272.807,-45.954,276.743,-45.968,276.743,-45.968,277.208,-49.071,28.27,29.579,32.386,34.987,32.386,34.987,34.329,33.847,34.329,33.847,28.27,29.579,252.166,-69.028,238.786,-63.431,238.786,-63.431,229.727,-68.68,229.727,-68.68,252.166,-69.028,334.625,-60.26,349.357,-58.236,349.357,-58.236,7.886,-62.958,7.886,-62.958,5.018,-64.875,5.018,-64.875,359.979,-65.577,359.979,-65.577,336.833,-64.966,336.833,-64.966,334.625,-60.26,183.857,57.033,165.932,61.751,165.932,61.751,165.46,56.382,165.46,56.382,178.458,53.695,178.458,53.695,183.857,57.033,183.857,57.033,193.507,55.96,193.507,55.96,200.981,54.925,200.981,54.925,206.885,49.313,178.458,53.695,176.513,47.779,176.513,47.779,169.62,33.094,169.62,33.094,169.547,31.531,176.513,47.779,167.416,44.498,167.416,44.498,155.582,41.499,167.416,44.498,154.274,42.914,165.932,61.751,142.882,63.062,142.882,63.062,127.566,60.718,127.566,60.718,147.747,59.039,147.747,59.039,165.46,56.382,165.46,56.382,148.026,54.064,148.026,54.064,143.214,51.677,143.214,51.677,134.802,48.042,135.906,47.157,143.214,51.677,236.015,77.794,244.376,75.755,244.376,75.755,230.182,71.834,230.182,71.834,222.676,74.156,222.676,74.156,236.015,77.794,236.015,77.794,251.493,82.037,251.493,82.037,263.054,86.587,263.054,86.587,37.955,89.264,131.176,-54.709,140.528,-55.011,140.528,-55.011,149.216,-54.568,149.216,-54.568,161.692,-49.42,161.692,-49.42,153.684,-42.122,153.684,-42.122,142.675,-40.467,142.675,-40.467,136.999,-43.433,136.999,-43.433,122.383,-47.337,176.465,6.529,177.674,1.765,177.674,1.765,184.976,-.667,184.976,-.667,190.415,-1.449,190.415,-1.449,197.488,-5.539,197.488,-5.539,201.298,-11.161,201.298,-11.161,214.004,-6,214.004,-6,220.765,-5.658,195.544,10.959,193.901,3.397,193.901,3.397,190.415,-1.449,197.488,-5.539,203.673,-.596,203.673,-.596,210.412,1.544,210.412,1.544,221.562,1.893,135.612,-66.396,126.434,-66.137,126.434,-66.137,121.983,-68.617,121.983,-68.617,109.208,-67.957,109.208,-67.957,107.187,-70.499,107.187,-70.499,121.983,-68.617,121.983,-68.617,135.612,-66.396,289.054,21.39,292.176,24.665,292.176,24.665,298.365,24.08,298.365,24.08,300.275,27.754,300.275,27.754,303.942,27.814],Fh=[["And","Androm\xE8de",.75,43,1],["Ant","Machine\u2005Pneumatique",156,-36,3],["Aps","Oiseau\u2005de\u2005Paradis",240,-74,3],["Aqr","Verseau",337.5,-5,2],["Aql","Aigle",291,8,1],["Ara","Autel",258,-56,3],["Ari","B\xE9lier",42,22,1],["Aur","Cocher",82.5,37,1],["Boo","Bouvier",223.5,35,1],["Cae","Burin",73.5,-42,3],["Cam","Girafe",84,72,2],["Cnc","Cancer",128.25,27,2],["CVn","Chiens\u2005de\u2005Chasse",192,43,2],["CMa","Grand\u2005Chien",97.5,-26,1],["CMi","Petit\u2005Chien",109.5,5,2],["Cap","Capricorne",315,-22,2],["Car","Car\xE8ne",144,-66,1],["Cas","Cassiop\xE9e",354,55.5,1],["Cen","Centaure",199.5,-40,1],["Cep","C\xE9ph\xE9e",337.5,71,2],["Cet","Baleine",28.5,-5,1],["Cha","Cam\xE9l\xE9on",189,-81,3],["Cir","Compas",217.5,-67,3],["Col","Colombe",85.5,-39,3],["Com","Chevelure\u2005de\u2005B\xE9r\xE9nice",193.5,24,3],["CrA","Couronne\u2005Australe",282,-40,3],["CrB","Couronne\u2005Bor\xE9ale",238.5,32,2],["Crv","Corbeau",186,-19.5,3],["Crt","Coupe",174.75,-15,3],["Cru","Croix\u2005du\u2005Sud",193.5,-62,2],["Cyg","Cygne",307.5,50,1],["Del","Dauphin",309,6,3],["Dor","Dorade",76.5,-64,3],["Dra","Dragon",268.5,64,2],["Equ","Petit\u2005Cheval",320.25,11.5,3],["Eri","Eridan",52.5,-18,1],["For","Fourneau",40.5,-28,3],["Gem","G\xE9meaux",107.25,23.5,1],["Gru","Grue",342,-41.5,3],["Her","Hercule",253.5,35,2],["Hor","Horloge",51,-52,3],["Hya","Hydre\u2005Femelle",150,-22,2],["Hyi","Hydre\u2005M\xE2le",34.5,-72,3],["Ind","Indien",318,-55.5,3],["Lac","L\xE9zard",342,47,3],["Leo","Lion",159,15,1],["LMi","Petit\u2005Lion",157.5,30,3],["Lep","Li\xE8vre",88.5,-25,3],["Lib","Balance",231,-26,2],["Lup","Loup",228.75,-35,3],["Lyn","Lynx",121.5,49,3],["Lyr","Lyre",279,30,2],["Men","Table",82.5,-80,3],["Mic","Microscope",316.5,-37,3],["Mon","Licorne",114.75,-6,2],["Mus","Mouche",195,-73,3],["Nor","R\xE8gle",243,-52,3],["Oct","Octant",300,-80,3],["Oph","Ophiuchus",258,3,2],["Ori","Orion",84,13,1],["Pav","Paon",297,-62,2],["Peg","P\xE9gase",334.5,16,1],["Per","Pers\xE9e",66,45,1],["Phe","Ph\xE9nix",16.5,-43,2],["Pic","Peintre",82.5,-50,3],["Psc","Poissons",19.5,15,2],["PsA","Poisson\u2005Austral",333,-29,2],["Pup","Poupe",111,-46,2],["Pyx","Boussole",132,-24,3],["Ret","R\xE9ticule",55.5,-61,3],["Sge","Fl\xE8che",291,18,3],["Sgr","Sagittaire",292.5,-34,1],["Sco","Scorpion",249,-38,1],["Scl","Sculpteur",1.5,-33,3],["Sct","\xC9cu\u2005de\u2005Sobieski",282,-12.5,3],["Ser","Serpent",232.5,5,3],["Ser","Serpent",280.5,3,3],["Sex","Sextant",157.5,-7,3],["Tau","Taureau",54,15,1],["Tel","T\xE9lescope",277.5,-54,3],["Tri","Triangle",27,34,3],["TrA","Triangle\u2005Austral",240,-67.5,2],["Tuc","Toucan",348,-64,3],["UMa","Grande\u2005Ourse",165,48,1],["UMi","Petite\u2005Ourse",226.5,68,2],["Vel","Voiles",143.25,-46,2],["Vir","Vierge",199.5,-4,1],["Vol","Poisson\u2005Volant",111,-73,3],["Vul","Petit\u2005Renard",295.5,21,3]];var pe=200,vi=Math.PI/180;function Ke(i,t,e=new N){let n=i*vi,s=t*vi;return e.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n))}function $l(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Oh(i){let t=Math.floor(i),e=i-t,n=e*e*(3-2*e);return $l(t)*(1-n)+$l(t+1)*n}function n0(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=(p,_)=>$l(p*57+_*113),c=l(e,n),h=l(e+1,n),f=l(e,n+1),u=l(e+1,n+1);return(c*(1-a)+h*a)*(1-o)+(f*(1-a)+u*a)*o}function J5(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Zl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Bh(i,t,e){let n=i.map(o=>o*t),s=.2126*n[0]+.7152*n[1]+.0722*n[2],r=s/t*e0,a=K5(r,e);if(a>0){let o=.4124*n[0]+.3576*n[1]+.1805*n[2],l=.0193*n[0]+.1192*n[1]+.9505*n[2],c=Math.max(0,s*(1.33*(1+(s+l)/Math.max(o,1e-12))-1.68)/2.58);n=n.map((h,f)=>h*(1-a)+c*zh[f]*a)}return j5(n,1)}var zh=[.74,.92,1.38];function K5(i,t){let e=Math.sqrt(Math.max(i,1e-7)*Math.max(t,1e-7)),n=(Math.log10(e)-.7)/(-2.3-.7);return Math.min(.85,Math.max(0,n))}function j5(i,t){let e=i[0]*t/.6,n=i[1]*t/.6,s=i[2]*t/.6,r=.59719*e+.35458*n+.04823*s,a=.076*e+.90834*n+.01566*s,o=.0284*e+.13383*n+.83777*s,l=h=>(h*(h+.0245786)-90537e-9)/(h*(.983729*h+.432951)+.238081);return r=l(r),a=l(a),o=l(o),[1.60475*r-.53108*a-.07367*o,-.10208*r+1.10813*a-.00605*o,-.00327*r-.07276*a+1.07602*o].map(h=>(h=Math.min(1,Math.max(0,h)),h<=.0031308?h*12.92:1.055*Math.pow(h,1/2.4)-.055))}var Q5=`
varying vec2 vUv;
uniform sampler2D tex;
uniform float La;
uniform float invExposure;
uniform vec3 bgTop;
uniform vec3 bgBottom;
const float CD = ${e0.toFixed(1)};
const vec3 ROD = vec3(${zh.join(",")});
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 aces(vec3 color) {
  const mat3 IN = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 OUT = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  color = IN * (color / 0.6);
  color = RRTAndODTFit(color);
  return clamp(OUT * color, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec4 t = texture2D(tex, vUv);
  vec3 c = max(t.rgb, 0.0);
  float Y = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float L = sqrt(max(Y * invExposure * CD, 1e-7) * max(La, 1e-7));
  float s = clamp((log(L) / log(10.0) - 0.7) / (-2.3 - 0.7), 0.0, 0.85);
  if (s > 0.0) {
    float X = dot(c, vec3(0.4124, 0.3576, 0.1805));
    float Z = dot(c, vec3(0.0193, 0.1192, 0.9505));
    float V = max(0.0, Y * (1.33 * (1.0 + (Y + Z) / max(X, 1e-12)) - 1.68)) / 2.58;
    c = mix(c, V * ROD, s);
  }
  vec3 m = toSRGB(aces(c));
  vec3 bg = mix(bgBottom, bgTop, vUv.y);
  m = m + bg * (1.0 - clamp(t.a, 0.0, 1.0));
  m += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(m, 1.0);
}
`,tp=128,ep=72,np=`
${Uh}
varying vec2 vUv;
uniform float sunElev;
uniform float lutScale;
uniform int mode;
void main() {
  float phi = vUv.x * PI;
  float v = vUv.y;
  float e = -0.12 + (PI * 0.5 + 0.12) * v * v;
  vec3 d = vec3(cos(e) * cos(phi), sin(e), cos(e) * sin(phi));
  vec3 s = vec3(cos(sunElev), sin(sunElev), 0.0);
  vec3 r, m, ms;
  inscatter(d, s, r, m, ms);
  vec3 o = mode == 0 ? r : (mode == 1 ? m : ms);
  gl_FragColor = vec4(o * lutScale, 1.0);
}
`,ip=`
varying vec3 vDir;
varying vec3 vView;
void main() {
  vDir = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,sp=`
#define PI 3.14159265359
varying vec3 vDir;
varying vec3 vView;
uniform float domeMode;
uniform sampler2D lutR;
uniform sampler2D lutM;
uniform sampler2D lutMS;
uniform float lutScale;
uniform vec3 sunDir;
uniform float sunAz;
uniform vec3 sunDisk;
uniform float sunRad;
uniform vec3 nightGlow;
uniform float opacity;
uniform float g;
float phaseR(float mu) { return 3.0 / (16.0 * PI) * (1.0 + mu * mu); }
float phaseM(float mu) {
  float g2 = g * g;
  return 3.0 / (8.0 * PI) * (1.0 - g2) * (1.0 + mu * mu) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * mu, 1.5));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec3 d = normalize(vDir);
  if (domeMode > 0.5 && d.y < -0.004) discard;
  float e = asin(clamp(d.y, -1.0, 1.0));
  float az = atan(d.x, -d.z);
  float phi = abs(mod(az - sunAz + PI, 2.0 * PI) - PI);
  float ec = max(e, -0.12);
  vec2 uv = vec2(phi / PI, sqrt((ec + 0.12) / (PI * 0.5 + 0.12)));
  float mu = dot(d, sunDir);
  vec3 L = (texture2D(lutR, uv).rgb * phaseR(mu) + texture2D(lutM, uv).rgb * phaseM(mu) + texture2D(lutMS, uv).rgb) / lutScale;
  L += nightGlow;
  // sous l'horizon : brume sombre
  L *= mix(1.0, 0.35, smoothstep(0.0, -0.1, e));
  // disque solaire et halo
  float ang = acos(clamp(mu, -1.0, 1.0));
  float r = ang / sunRad;
  float limb = 1.0 - 0.45 * (1.0 - sqrt(max(0.0, 1.0 - r * r)));
  float disk = (1.0 - smoothstep(0.9, 1.0, r)) * limb;
  float halo = exp(-ang * 60.0) * 0.05 + exp(-ang * 14.0) * 0.012;
  L += sunDisk * (disk + halo) * step(-0.02, e);
  float a = opacity;
  if (domeMode > 0.5) {
    float f = 1.0 - abs(dot(d, normalize(vView)));
    a = opacity * (0.25 + 0.75 * f * f);
  }
  gl_FragColor = vec4(L * a, a);
}
`,rp=`
attribute vec4 star;
uniform float lst;
uniform float lat;
uniform float limMag;
uniform float pxScale;
uniform float time;
uniform float radius;
varying vec3 vCol;
varying float vA;
vec3 bvColor(float bv) {
  bv = clamp(bv, -0.4, 2.0);
  vec3 blue = vec3(0.62, 0.72, 1.0);
  vec3 white = vec3(1.0, 0.97, 0.92);
  vec3 orange = vec3(1.0, 0.72, 0.45);
  return bv < 0.4 ? mix(blue, white, smoothstep(-0.4, 0.4, bv)) : mix(white, orange, smoothstep(0.4, 1.6, bv));
}
void main() {
  float H = radians(lst - star.x);
  float dec = radians(star.y);
  float p = radians(lat);
  float east = -cos(dec) * sin(H);
  float north = cos(p) * sin(dec) - sin(p) * cos(dec) * cos(H);
  float up = sin(p) * sin(dec) + cos(p) * cos(dec) * cos(H);
  vec3 pos = vec3(east, up, -north) * radius;
  float m = star.z;
  float vis = clamp((limMag - m) / 1.4, 0.0, 1.0);
  float flux = pow(10.0, -0.4 * (m - 1.0));
  float h = fract(sin(star.x * 12.9898 + star.y * 78.233) * 43758.5453);
  float tw = 1.0 + 0.28 * sin(time * (2.0 + 5.0 * h) + h * 40.0) * (1.0 - 0.7 * clamp(up, 0.0, 1.0));
  vA = vis * clamp(0.28 + 0.72 * sqrt(flux), 0.0, 1.0) * tw * smoothstep(-0.005, 0.1, up);
  vCol = bvColor(star.w);
  gl_PointSize = clamp(2.2 + 2.8 * pow(flux, 0.35), 2.0, 9.0) * pxScale;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);
}
`,ap=`
varying vec3 vCol;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = (exp(-d * d * 5.0) + 0.25 * exp(-d * d * 1.2)) * vA;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vCol * a * 1.7, a);
}
`,op=`
attribute vec2 radec;
uniform float lst;
uniform float lat;
uniform float radius;
varying float vUp;
void main() {
  float H = radians(lst - radec.x);
  float dec = radians(radec.y);
  float p = radians(lat);
  float east = -cos(dec) * sin(H);
  float north = cos(p) * sin(dec) - sin(p) * cos(dec) * cos(H);
  float up = sin(p) * sin(dec) + cos(p) * cos(dec) * cos(H);
  vUp = up;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(vec3(east, up, -north) * radius, 1.0);
}
`,lp=`
uniform float alpha;
uniform vec3 color;
varying float vUp;
void main() {
  float a = alpha * smoothstep(-0.01, 0.08, vUp);
  gl_FragColor = vec4(color * a, a);
}
`,i0=class{constructor(t){this.canvas=t;let e=new Jo({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=an,e.outputColorSpace=Pi,e.shadowMap.enabled=!0,e.shadowMap.type=Oi,e.setClearColor(0,0),this.renderer=e,this.scene=new Ii,this.camera=new We(70,1,.1,4e3),this.view="field",this.time=0,this.lat=48.85,this.lst=0,this.sun={alt:30,az:180},this.exposure=10,this.lutScale=10,this.lastLutElev=null,this.look={yaw:180,pitch:8,fov:70},this.orbit={az:200,el:24,zoom:1},this._buildLut(),this._buildSky(),this._buildStars(),this._buildTerrain(),this._buildVegetation(),this._buildDomeExtras(),this._buildLights(),this._buildPost(),this.labels=[]}_buildLut(){let t={type:$e,format:Je,minFilter:Re,magFilter:Re,depthBuffer:!1,wrapS:nn,wrapT:nn};this.lutTargets=[0,1,2].map(()=>new Be(tp,ep,t));let e=new Float32Array(1024*4);for(let r=0;r<1024;r++)e[r*4]=jn[r*3],e[r*4+1]=jn[r*3+1],e[r*4+2]=jn[r*3+2],e[r*4+3]=1;let n=new Li(e,32,32,Je,Ze);n.minFilter=n.magFilter=xe,n.needsUpdate=!0,this.msTex=n,this.lutMat=new ze({uniforms:{sunElev:{value:0},mode:{value:0},msTex:{value:n},lutScale:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:np,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.lutScene=new Ii;let s=new ue(new pi(2,2),this.lutMat);s.frustumCulled=!1,this.lutScene.add(s),this.lutCam=new Fi(-1,1,1,-1,0,1)}_renderLut(){let t=this.renderer,e=t.getRenderTarget(),n=t.toneMapping;t.toneMapping=an,this.lutMat.uniforms.sunElev.value=this.sun.alt*vi,this.lutMat.uniforms.lutScale.value=this.lutScale;for(let s=0;s<3;s++)this.lutMat.uniforms.mode.value=s,t.setRenderTarget(this.lutTargets[s]),t.render(this.lutScene,this.lutCam);t.setRenderTarget(e),t.toneMapping=n}_buildSky(){let t=new Ui(pe,96,64);this.skyMat=new ze({uniforms:{lutR:{value:this.lutTargets[0].texture},lutM:{value:this.lutTargets[1].texture},lutMS:{value:this.lutTargets[2].texture},lutScale:{value:1},sunDir:{value:new N(0,1,0)},sunAz:{value:0},sunDisk:{value:new N},sunRad:{value:.75*vi},nightGlow:{value:new N(...Ns)},opacity:{value:1},domeMode:{value:0},g:{value:.8}},vertexShader:ip,fragmentShader:sp,side:Ce,depthWrite:!1,transparent:!1}),this.sky=new ue(t,this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky)}_buildStars(){let t=ql.length/4,e=new oe;e.setAttribute("star",new $t(ql,4)),e.setAttribute("position",new $t(new Float32Array(t*3),3)),this.starUniforms={lst:{value:0},lat:{value:0},limMag:{value:-5},pxScale:{value:1},time:{value:0},radius:{value:pe*.985}},this.stars=new bs(e,new ze({uniforms:this.starUniforms,vertexShader:rp,fragmentShader:ap,transparent:!0,depthWrite:!1,blending:br,blendSrc:Er,blendDst:Cs,toneMapped:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-5,this.scene.add(this.stars);let n=new oe;n.setAttribute("radec",new $t(Yl,2)),n.setAttribute("position",new $t(new Float32Array(Yl.length/2*3),3)),this.lineUniforms={lst:this.starUniforms.lst,lat:this.starUniforms.lat,radius:{value:pe*.98},alpha:{value:0},color:{value:new At(.55,.7,1)}},this.constLines=new Ni(n,new ze({uniforms:this.lineUniforms,vertexShader:op,fragmentShader:lp,transparent:!0,depthWrite:!1,blending:br,blendSrc:Er,blendDst:Cs,toneMapped:!1})),this.constLines.frustumCulled=!1,this.constLines.renderOrder=-6,this.scene.add(this.constLines)}heightAt(t,e){let n=Math.hypot(t,e),s=Math.atan2(e,t),r=Zl(95,165,n),a=.5+2.4*(Oh(s*3.2+1.3)*.65+Oh(s*9.1+7.7)*.35),o=r*a*(.75+.25*n0(t*.05,e*.05)),l=Zl(6,40,n)*(1-.6*r)*(n0(t*.035+3,e*.035-2)-.5)*1;return o+l}_buildTerrain(){let n=[];for(let E=0;E<=56;E++)n.push(pe*Math.pow(E/56,1.6));let s=[],r=[],a=[],o=new At("#5f7f36"),l=new At("#46692b"),c=new At("#878a42"),h=new At("#3b5e2d"),f=new At;for(let E=0;E<=56;E++)for(let S=0;S<180;S++){let w=S/180*Math.PI*2+E%2*(Math.PI/180),T=n[E],g=Math.cos(w)*T,b=Math.sin(w)*T,L=this.heightAt(g,b);s.push(g,L,b);let A=n0(g*.06,b*.06),C=n0(g*.21+9,b*.21-4);if(f.copy(o).lerp(l,A).lerp(c,Math.max(0,C-.55)*1.4),f.lerp(h,Zl(100,170,T)*.6),r.push(f.r,f.g,f.b),E===0)break}let u=E=>E===0?0:1+(E-1)*180;for(let E=0;E<180;E++)a.push(0,u(1)+(E+1)%180,u(1)+E);for(let E=1;E<56;E++){let S=u(E),w=u(E+1);for(let T=0;T<180;T++){let g=(T+1)%180;a.push(S+T,S+g,w+T),a.push(S+g,w+g,w+T)}}let p=u(56),_=s.length/3,M=new At("#6b4a32");for(let E=0;E<180;E++){let S=s[(p+E)*3],w=s[(p+E)*3+2];s.push(S,-pe*.09,w),r.push(M.r*.75,M.g*.75,M.b*.75)}let d=s.length/3;for(let E=0;E<180;E++)s.push(s[(p+E)*3],s[(p+E)*3+1],s[(p+E)*3+2]),r.push(M.r,M.g,M.b);for(let E=0;E<180;E++){let S=(E+1)%180;a.push(d+E,d+S,_+E),a.push(d+S,_+S,_+E)}let m=new oe;m.setAttribute("position",new $t(s,3)),m.setAttribute("color",new $t(r,3)),m.setIndex(a),m.computeVertexNormals();let x=new ue(m,new Tn({vertexColors:!0,flatShading:!0,side:rn}));x.receiveShadow=!0,this.ground=x,this.scene.add(x),this.eyeHeight=this.heightAt(0,0)+1.7}_buildVegetation(){let t=J5(20261215);this.trees=new pn;let e=new fi(.16,.24,2.2,6);e.translate(0,1.1,0);let n=new mr(1.5,0),s=new pr(.9,4.6,7),r=new Tn({color:"#6e5136",flatShading:!0}),a=["#2f5427","#3b602c","#466528","#2a4c24"].map(x=>new Tn({color:x,flatShading:!0})),o=(x,E,S,w)=>{let T=E*vi,g=Math.sin(T)*x,b=-Math.cos(T)*x,L=new pn,A=new ue(e,r);L.add(A);let C;w==="poplar"?(C=new ue(s,a[Math.floor(t()*4)]),C.position.y=3.6):(C=new ue(n,a[Math.floor(t()*4)]),C.position.y=2.9,C.scale.set(1,.85+t()*.3,1),C.rotation.y=t()*6),L.add(C),L.traverse(U=>{U.isMesh&&(U.castShadow=!0,U.receiveShadow=!0)}),L.position.set(g,this.heightAt(g,b)-.1,b),L.scale.setScalar(S),L.userData.base=S,this.trees.add(L)};o(24,352,1.7,"round"),o(58,196,1.2,"round"),o(63,203,1,"round"),o(55,189,.85,"round");for(let x=0;x<6;x++)o(96+x*1.5,14+x*5,1.2+t()*.2,"poplar");for(let x=0;x<7;x++)o(125+t()*40,150+t()*60,1.3+t()*.6,t()>.5?"round":"poplar");for(let x=0;x<6;x++)o(130+t()*40,325+t()*45,1.4+t()*.6,"round");this.scene.add(this.trees);let l=new oe;l.setAttribute("position",new $t([-.025,0,0,.025,0,0,0,1,.01],3)),l.setAttribute("normal",new $t([0,.4,1,0,.4,1,0,.6,1],3));let c=2600,h=new cr(l,new Tn({side:rn}),c),f=new Kt,u=new gn,p=new N,_=new N,M=new bn,d=[new At("#4f7a2c"),new At("#62853a"),new At("#3f6527"),new At("#857f3e")],m=new At;for(let x=0;x<c;x++){let E=2.6+Math.pow(t(),1.6)*26,S=t()*Math.PI*2;_.set(Math.cos(S)*E,0,Math.sin(S)*E),_.y=this.heightAt(_.x,_.z),M.set((t()-.5)*.5,t()*Math.PI,(t()-.5)*.5),u.setFromEuler(M);let w=.2+t()*.45;p.set(1+t(),w,1),f.compose(_,u,p),h.setMatrixAt(x,f),m.copy(d[Math.floor(t()*4)]).multiplyScalar(.85+t()*.3),h.setColorAt(x,m)}h.frustumCulled=!1,this.grass=h,this.scene.add(h)}_buildDomeExtras(){this.domeGroup=new pn,this.domeGroup.visible=!1,this.scene.add(this.domeGroup);let t=new Yn({color:16777215,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1}),e=[],n=new N,s=new N;for(let M of[30,60])for(let d=0;d<360;d+=3)e.push(Ke(M,d,n).clone().multiplyScalar(pe),Ke(M,d+3,s).clone().multiplyScalar(pe));for(let M=0;M<360;M+=45)for(let d=0;d<90;d+=3)e.push(Ke(d,M,n).clone().multiplyScalar(pe),Ke(d+3,M,s).clone().multiplyScalar(pe));this.domeGrid=new Ni(new oe().setFromPoints(e),t),this.domeGrid.renderOrder=5,this.domeGroup.add(this.domeGrid);let r=[];for(let M=0;M<=360;M+=2)r.push(Ke(0,M,n).clone().multiplyScalar(pe*1.002).setY(this.heightAt(0,0)+.5));let a=new Di(new oe().setFromPoints(r),new Yn({color:16777215,transparent:!0,opacity:.35,toneMapped:!1}));this.domeGroup.add(a);let o=new Ui(pe*.04,32,16);this.sunMat=new Ms({color:16777215,toneMapped:!1}),this.sunBall=new ue(o,this.sunMat),this.sunBall.renderOrder=8,this.domeGroup.add(this.sunBall);let l=cp();this.sunGlow=new or(new vs({map:l,color:16764006,transparent:!0,depthWrite:!1,blending:Sr,toneMapped:!1})),this.sunGlow.scale.setScalar(pe*.26),this.sunGlow.renderOrder=9,this.domeGroup.add(this.sunGlow),this.sunRay=new Di(new oe().setFromPoints([new N,new N(0,1,0)]),new gr({color:16769162,dashSize:6,gapSize:4,transparent:!0,opacity:.85,toneMapped:!1})),this.sunRay.renderOrder=7,this.domeGroup.add(this.sunRay);let c=new pn,h=new Tn({color:"#e8664a",flatShading:!0}),f=new Tn({color:"#f2c9a0",flatShading:!0}),u=new ue(new fi(.22,.3,1.1,8),h);u.position.y=.85;let p=new ue(new fi(.2,.18,.5,8),new Tn({color:"#3b4a6b"}));p.position.y=.25;let _=new ue(new Ui(.2,12,8),f);_.position.y=1.58,c.add(u,p,_),c.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),c.scale.setScalar(7),c.position.y=this.heightAt(0,0),this.person=c,this.domeGroup.add(c),this.pathGeo=new oe,this.path=new Ni(this.pathGeo,new Yn({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),this.path.renderOrder=6,this.path.frustumCulled=!1,this.scene.add(this.path),this.hourDots=new bs(new oe,new Ss({color:16771504,size:7,sizeAttenuation:!1,transparent:!0,depthWrite:!1,toneMapped:!1})),this.hourDots.renderOrder=6,this.hourDots.frustumCulled=!1,this.scene.add(this.hourDots)}_buildLights(){this.sunLight=new yr(16777215,1),this.sunLight.castShadow=!0;let t=this.sunLight.shadow.camera;t.left=-110,t.right=110,t.top=110,t.bottom=-110,t.near=1,t.far=700,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-8e-4,this.sunLight.shadow.normalBias=.4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemi=new xr(8956671,3359778,1),this.scene.add(this.hemi),this.domeAmbient=new Mr(9414399,0),this.scene.add(this.domeAmbient),this.fog=new ir(11189196,.0032),this.scene.fog=this.fog}_buildPost(){this.rt=new Be(4,4,{type:$e,samples:4}),this.postMat=new ze({uniforms:{tex:{value:this.rt.texture},La:{value:1e3},invExposure:{value:.1},bgTop:{value:new N(.16,.19,.36)},bgBottom:{value:new N(.03,.04,.08)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Q5,depthTest:!1,depthWrite:!1}),this.postScene=new Ii;let t=new ue(new pi(2,2),this.postMat);t.frustumCulled=!1,this.postScene.add(t)}setSky({sunAlt:t,sunAz:e,lst:n,lat:s,exposure:r,La:a,light:o,limMag:l,starsOn:c,linesOn:h}){this.sun.alt=t,this.sun.az=e,this.exposure=r,this.lutScale=r*.2,(this.lastLutElev===null||Math.abs(this.lastLutElev-t)>.004||this.lastLutScale!==this.lutScale)&&(this._renderLut(),this.lastLutElev=t,this.lastLutScale=this.lutScale);let f=Ke(t,e),u=this.skyMat.uniforms;u.sunDir.value.copy(f),u.sunAz.value=e*vi,u.lutScale.value=.2,u.nightGlow.value.set(Ns[0]*r,Ns[1]*r,Ns[2]*r),this.postMat.uniforms.La.value=a,this.postMat.uniforms.invExposure.value=1/r;let p=o.sun,_=Math.max(p[0],p[1],p[2],1e-9),M=t>-1.2?1:0,d=(2.5+14*Math.sqrt(Math.max(0,p[1])))*M;u.sunDisk.value.set(p[0]/_*d,p[1]/_*d,p[2]/_*d),this.sunLight.color.setRGB(p[0]*r,p[1]*r,p[2]*r),this.sunLight.intensity=t>-1?1:0,this.sunLight.position.copy(f).multiplyScalar(300),this.sunLight.castShadow=t>.2;let m=o.sky,x=r*Math.PI;this.hemi.color.setRGB(m[0]*x,m[1]*x,m[2]*x);let E=[0,1,2].map(g=>.22*r*(p[g]*o.sinE+m[g]*Math.PI));this.hemi.groundColor.setRGB(E[0],E[1],E[2]);let S=[0,1,2].map(g=>(o.horizonSun[g]+o.horizonAnti[g]*2)/3);this.fog.color.setRGB(S[0]*r,S[1]*r,S[2]*r),this.lst=n,this.lat=s,this.starUniforms.lst.value=n,this.starUniforms.lat.value=s,this.starUniforms.limMag.value=c?l:-5,this.lineUniforms.alpha.value=h?Math.max(0,Math.min(1,(l-1.5)/3))*.35:0;let w=new At().setRGB(2.2*(p[0]/_),2.2*(p[1]/_)*.97,2.2*(p[2]/_)*.85);this.sunMat.color.copy(w),this.sunGlow.material.color.copy(w),this.sunBall.position.copy(f).multiplyScalar(pe),this.sunGlow.position.copy(this.sunBall.position),this.sunBall.visible=this.sunGlow.visible=t>-2;let T=this.sunRay.geometry.attributes.position;T.setXYZ(0,0,this.heightAt(0,0)+8,0),T.setXYZ(1,this.sunBall.position.x,this.sunBall.position.y,this.sunBall.position.z),T.needsUpdate=!0,this.sunRay.computeLineDistances(),this.sunRay.visible=t>0}setPath(t,e,n){let s=[],r=[],a=new N,o=new N;for(let f=1;f<t.length;f++){let u=t[f-1],p=t[f];u<0&&p<0||(Ke(Math.max(u,0),e[f-1],a).multiplyScalar(pe*.995),Ke(Math.max(p,0),e[f],o).multiplyScalar(pe*.995),s.push(a.x,a.y,a.z,o.x,o.y,o.z),r.push(1.6,1.25,.5,1.6,1.25,.5))}this.pathGeo.setAttribute("position",new $t(s,3)),this.pathGeo.setAttribute("color",new $t(r,3)),this.pathGeo.computeBoundingSphere();let l=[];this.hourPoints=[];let c=Math.round(60/n);for(let f=0;f<t.length;f+=c)t[f]>.3&&(Ke(t[f],e[f],a).multiplyScalar(pe*.995),l.push(a.x,a.y,a.z),this.hourPoints.push({pos:a.clone(),hour:Math.round(f*n/60)}));let h=new oe;h.setAttribute("position",new $t(l,3)),this.hourDots.geometry.dispose(),this.hourDots.geometry=h}setView(t){this.view=t;let e=t==="dome";this.domeGroup.visible=e,this.domeAmbient.intensity=e?.35:0,this.grass.visible=!e,this.scene.fog=e?null:this.fog,this.skyMat.side=e?Dn:Ce,this.skyMat.transparent=e,this.skyMat.premultipliedAlpha=!0,this.skyMat.uniforms.opacity.value=e?.62:1,this.skyMat.uniforms.domeMode.value=e?1:0,this.skyMat.needsUpdate=!0,this.trees.children.forEach(n=>n.scale.setScalar(n.userData.base*(e?2.2:1))),this.starUniforms.pxScale.value=this.renderer.getPixelRatio()*(e?.8:1)}resize(t,e){this.renderer.setSize(t,e,!1);let n=this.renderer.getPixelRatio();this.rt.setSize(Math.max(1,Math.round(t*n)),Math.max(1,Math.round(e*n))),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.starUniforms.pxScale.value=this.renderer.getPixelRatio()*(this.view==="dome"?.8:1),this.hourDots.material.size=7*this.renderer.getPixelRatio()/2+3}updateCamera(){let t=this.camera,e=this.canvas.clientWidth,n=this.canvas.clientHeight,s=this.topInset||0,r=this.bottomInset||0,a=s,o=Math.max(s+50,n-r),l=(a+o)/2;t.clearViewOffset();let c=0;if(this.view==="field"){t.fov=this.look.fov,t.position.set(0,this.eyeHeight,0);let u=Ke(this.look.pitch,this.look.yaw);t.up.set(0,1,0),t.lookAt(t.position.clone().add(u)),t.updateProjectionMatrix(),c=l-n/2}else{t.fov=40,t.up.set(0,1,0);let u=new N(0,pe*.3,0),p=Ke(this.orbit.el,this.orbit.az),_=this._domeDist||3*pe,M=12,d=null;for(let m=0;m<4;m++){t.position.copy(p).multiplyScalar(_).add(u),t.lookAt(u),t.updateProjectionMatrix(),t.updateMatrixWorld(),d=this._domeBox(e,n);let x=Math.max((d.maxX-d.minX)/(e-52),(d.maxY-d.minY)/(o-a-2*M));_*=1+(x-1)*.95}this._domeDist=_,t.position.copy(p).multiplyScalar(_*this.orbit.zoom).add(u),t.lookAt(u),t.updateProjectionMatrix(),c=l-(d.minY+d.maxY)/2}let h=Math.abs(c);if(h>.5&&n>0){let u=n+2*h,p=t.fov;t.fov=2*Math.atan(Math.tan(p*vi/2)*(u/n))/vi,t.setViewOffset(e,u,0,h-c,e,n)}t.updateProjectionMatrix();let f=this.view==="field"?t.position:new N;this.sky.position.set(f.x,this.view==="field"?f.y:0,f.z),this.stars.position.copy(this.sky.position),this.constLines.position.copy(this.sky.position),this.path.position.copy(this.sky.position),this.hourDots.position.copy(this.sky.position)}_domeBox(t,e){if(!this._domePts){this._domePts=[];for(let l=0;l<360;l+=20){for(let c of[0,20,45,70])this._domePts.push(Ke(c,l).multiplyScalar(pe));this._domePts.push(Ke(0,l).multiplyScalar(pe).setY(-pe*.09))}this._domePts.push(new N(0,pe,0))}let n=new N,s=1e9,r=-1e9,a=1e9,o=-1e9;for(let l of this._domePts){n.copy(l).project(this.camera);let c=(n.x*.5+.5)*t,h=(-n.y*.5+.5)*e;s=Math.min(s,c),r=Math.max(r,c),a=Math.min(a,h),o=Math.max(o,h)}return{minX:s,maxX:r,minY:a,maxY:o}}project(t,e){let n=t.clone().project(this.camera);return e.x=n.x*.5+.5,e.y=-n.y*.5+.5,e.visible=n.z>-1&&n.z<1,e}skyPointScreen(t,e,n=.97){let s=Ke(t,e).multiplyScalar(pe*n).add(this.sky.position),r=s.clone().project(this.camera),a=s.clone().sub(this.camera.position),o=new N;this.camera.getWorldDirection(o);let l=a.dot(o)>0;return{x:r.x*.5+.5,y:-r.y*.5+.5,visible:l&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2}}render(t){this.starUniforms.time.value=t,this.updateCamera();let e=this.renderer;e.setRenderTarget(this.rt),e.render(this.scene,this.camera),e.setRenderTarget(null),e.render(this.postScene,this.lutCam)}};function cp(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,240,200,0.55)"),e.addColorStop(.45,"rgba(255,200,120,0.15)"),e.addColorStop(1,"rgba(255,180,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new ur(i);return n.colorSpace=Ve,n}var yi=Math.PI/180,s0=180/Math.PI,Or=i=>(i%360+360)%360;function Hh(i){return i/864e5+24405875e-1}function hp(i){let e=(Hh(i)-2451545)/36525,n=Or(280.46646+e*(36000.76983+e*3032e-7)),r=(357.52911+e*(35999.05029-1537e-7*e))*yi,a=Math.sin(r)*(1.914602-e*(.004817+14e-6*e))+Math.sin(2*r)*(.019993-101e-6*e)+Math.sin(3*r)*289e-6,o=n+a,l=(125.04-1934.136*e)*yi,c=(o-.00569-.00478*Math.sin(l))*yi,f=(23+(26+(21.448-e*(46.815+e*(59e-5-e*.001813)))/60)/60+.00256*Math.cos(l))*yi,u=Math.asin(Math.sin(f)*Math.sin(c)),p=Math.atan2(Math.cos(f)*Math.sin(c),Math.cos(c));return{ra:Or(p*s0),dec:u*s0}}function up(i,t){let e=Hh(i),n=(e-2451545)/36525,s=280.46061837+360.98564736629*(e-2451545)+387933e-9*n*n-n*n*n/3871e4;return Or(s+t)}function Jl(i,t,e,n){let s=(e-i)*yi,r=t*yi,a=n*yi,o=-Math.cos(r)*Math.sin(s),l=Math.cos(a)*Math.sin(r)-Math.sin(a)*Math.cos(r)*Math.cos(s),c=Math.sin(a)*Math.sin(r)+Math.cos(a)*Math.cos(r)*Math.cos(s);return{alt:Math.asin(Math.max(-1,Math.min(1,c)))*s0,az:Or(Math.atan2(o,l)*s0)}}function dp(i){if(i<-1.5)return 0;let t=Math.max(i,-1),e=1.02/Math.tan((t+10.3/(t+5.11))*yi)/60;return Math.max(0,e)}function Kl(i,t,e){let n=hp(i),s=up(i,e),r=Jl(n.ra,n.dec,s,t);return{alt:r.alt+dp(r.alt),geoAlt:r.alt,az:r.az,lst:s}}var kh=new Map;function fp(i){let t=kh.get(i);return t||(t=new Intl.DateTimeFormat("en-US",{timeZone:i,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),kh.set(i,t)),t}function r0(i,t){try{let e={};for(let s of fp(i).formatToParts(new Date(t)))e[s.type]=s.value;let n=Date.UTC(+e.year,+e.month-1,+e.day,+e.hour%24,+e.minute,+e.second);return Math.round((n-Math.floor(t/1e3)*1e3)/6e4)}catch{return 0}}function jl(i,t,e,n,s,r){let a=Date.UTC(i,t-1,e,0,0)+n*6e4;if(!s)return a-(r||0)*6e4;let o=a-r0(s,a)*6e4;return o=a-r0(s,o)*6e4,o}function Us(i,t){let e=[];for(let n=1;n<i.length;n++){let s=i[n-1]-t,r=i[n]-t;if(s<0&&r>=0||s>=0&&r<0){let a=s/(s-r);e.push({min:(n-1+a)*Wi,rising:r>=0})}}return e}var Wi=2;function Ql(i,t,e,n){let s=Math.floor(1440/Wi)+1,r=new Float32Array(s),a=new Float32Array(s),o=new Float32Array(s),l=-90,c=0;for(let w=0;w<s;w++){let T=w*Wi,g=jl(i,t,e,T,n.tz,n.offset),b=Kl(g,n.lat,n.lon);r[w]=b.alt,a[w]=b.geoAlt,o[w]=b.az,b.alt>l&&(l=b.alt,c=T)}let h=(w,T)=>{let g=w.find(b=>b.rising===T);return g?g.min:null},f=Us(a,-.833),u=Us(a,-6),p=Us(a,-12),_=Us(a,-18),M=Us(a,6),d=Us(a,-4),m=w=>{if(w==null)return null;let T=Math.min(s-2,Math.floor(w/Wi)),g=w/Wi-T,b=o[T],L=o[T+1];return L-b>180?b+=360:b-L>180&&(L+=360),((b+(L-b)*g)%360+360)%360},x=0;for(let w=1;w<s;w++)a[w]>-.833&&(x+=Wi);let E=h(f,!0),S=h(f,!1);return E!=null&&S!=null&&(x=S>E?S-E:1440-(E-S)),{sunriseAz:m(E),sunsetAz:m(S),alts:r,azs:o,geo:a,step:Wi,sunrise:h(f,!0),sunset:h(f,!1),civilDawn:h(u,!0),civilDusk:h(u,!1),nauticalDawn:h(p,!0),nauticalDusk:h(p,!1),astroDawn:h(_,!0),astroDusk:h(_,!1),goldenEndMorning:h(M,!0),goldenStartEvening:h(M,!1),blueStartMorning:h(d,!0),blueEndEvening:h(d,!1),noon:c,maxAlt:l,dayLength:Math.min(1440,x),polarDay:f.length===0&&a[0]>-.833,polarNight:f.length===0&&a[0]<=-.833}}function Gh(i){return i>=6?"Jour":i>=-.833?"Heure dor\xE9e":i>=-4?"Cr\xE9puscule civil":i>=-6?"Heure bleue":i>=-12?"Cr\xE9puscule nautique":i>=-18?"Cr\xE9puscule astronomique":"Nuit"}function a0(i){return["Nord","Nord-Nord-Est","Nord-Est","Est-Nord-Est","Est","Est-Sud-Est","Sud-Est","Sud-Sud-Est","Sud","Sud-Sud-Ouest","Sud-Ouest","Ouest-Sud-Ouest","Ouest","Ouest-Nord-Ouest","Nord-Ouest","Nord-Nord-Ouest"][Math.round(Or(i)/22.5)%16]}function je(i){return i==null?"\u2014":(i=Math.round(i),i=(i%1440+1440)%1440,String(Math.floor(i/60)).padStart(2,"0")+"h"+String(i%60).padStart(2,"0"))}function o0(i){return i=Math.round(i),Math.floor(i/60)+"h"+String(i%60).padStart(2,"0")}function Vh(i,t,e,n,s,r,a){let o=0,l=0,c=0,h=0,f="normal",u=null,p=null,_=()=>parseFloat(getComputedStyle(i).bottom)||0,M=A=>{h=A,i.style.height=A.toFixed(1)+"px";let C=Math.min(1,Math.max(0,(A-o)/Math.max(1,l-o)));e.style.opacity=C.toFixed(3),s.style.opacity=(1-C).toFixed(3),e.style.pointerEvents=C>.5?"":"none",s.style.pointerEvents=C>.5?"none":"auto",s.setAttribute("aria-hidden",C>.5),a&&a(Math.min(A,l),f)},d=A=>A==="open"?c:A==="mini"?o:l,m=A=>{f=A,i.classList.toggle("open",A==="open"),i.classList.toggle("mini",A==="mini"),t.setAttribute("aria-expanded",A==="open"),t.setAttribute("aria-label",A==="open"?"Replier le panneau":"D\xE9plier le panneau"),A!=="open"&&(n.scrollTop=0);try{localStorage.setItem("sunvisualizer:drawer",A==="mini"?"mini":"normal")}catch{}};try{localStorage.getItem("sunvisualizer:drawer")==="mini"&&m("mini")}catch{}function x(){let A=i.offsetHeight-i.clientHeight;l=t.offsetHeight+e.offsetHeight+A;let C=parseFloat(getComputedStyle(e).paddingBottom)||0;o=t.offsetHeight+s.offsetHeight+C+A;let U=innerHeight-_()-(r()+10);return c=Math.max(l,Math.min(innerHeight*.86,U)),!p&&!u&&M(d(f)),l}function E(A,C){cancelAnimationFrame(u);let U=h,k=C||0,P=performance.now(),G=380,X=2*Math.sqrt(G)*.72,H=tt=>{let W=Math.min(.032,(tt-P)/1e3);for(P=tt;W>0;){let K=Math.min(W,.008),Q=-G*(U-A)-X*k;k+=Q*K,U+=k*K,W-=K}if(Math.abs(U-A)<.4&&Math.abs(k)<6){M(A),u=null;return}M(U),u=requestAnimationFrame(H)};u=requestAnimationFrame(H)}function S(A,C){m(A),E(d(A),C||0)}function w(A){S(A?"open":"normal")}function T(A){cancelAnimationFrame(u),u=null,p={y0:A,h0:h,lastY:A,lastT:performance.now(),v:0,moved:!1},i.classList.add("dragging")}function g(A){if(!p)return;let C=performance.now(),U=Math.max(1,C-p.lastT);p.v=p.v*.6+(p.lastY-A)/U*1e3*.4,p.lastY=A,p.lastT=C,Math.abs(A-p.y0)>4&&(p.moved=!0);let k=p.h0+(p.y0-A);k>c&&(k=c+(k-c)*.22),k<o&&(k=o-(o-k)*.22),M(k)}function b(A){if(!p)return;let C=p;if(p=null,i.classList.remove("dragging"),!C.moved){A?S(f==="mini"?"normal":f==="normal"?"open":"normal"):E(d(f),0);return}let U=h+Math.max(-1,Math.min(1,C.v/1500))*160,k=[["mini",o],["normal",l],["open",c]],P=k[0];for(let H of k)Math.abs(H[1]-U)<Math.abs(P[1]-U)&&(P=H);let X=["mini","normal","open"].indexOf(f);if(Math.abs(C.v)>450&&P[0]===f){let H=Math.max(0,Math.min(2,X+(C.v>0?1:-1)));P=k[H]}S(P[0],C.v)}t.addEventListener("pointerdown",A=>{t.setPointerCapture(A.pointerId),T(A.clientY)}),t.addEventListener("pointermove",A=>g(A.clientY)),t.addEventListener("pointerup",()=>b(!0)),t.addEventListener("pointercancel",()=>b(!1)),t.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),w(!open))}),t.tabIndex=0;for(let A of[e,s])A.addEventListener("touchstart",C=>{C.target.closest("button, input, .seg, .trackwrap")||T(C.touches[0].clientY)},{passive:!0}),A.addEventListener("touchmove",C=>{p&&(C.preventDefault(),g(C.touches[0].clientY))},{passive:!1}),A.addEventListener("touchend",()=>b(!1)),A.addEventListener("touchcancel",()=>b(!1));let L=null;return n.addEventListener("touchstart",A=>{L=n.scrollTop<=0?A.touches[0].clientY:null},{passive:!0}),n.addEventListener("touchmove",A=>{let C=A.touches[0].clientY;!p&&L!==null&&(C-L>6&&n.scrollTop<=0?T(L):L-C>6&&(L=null)),p&&(A.preventDefault(),g(C))},{passive:!1}),n.addEventListener("touchend",()=>{L=null,b(!1)}),n.addEventListener("touchcancel",()=>{L=null,b(!1)}),{measure:x,gap:_,toggle:w,go:S,mode:()=>f,normalHeight:()=>l}}var pp=[[-90,-18,"#0a0f2a"],[-18,-12,"#151d4a"],[-12,-6,"#25356e"],[-6,-4,"#3d5fb8"],[-4,-.833,"#b8668e"],[-.833,6,"#ee9a4c"],[6,90,"#5b97dd"]],Br=340,zr=150,l0={lo:-30,hi:70},Xi=i=>zr-(i-l0.lo)/(l0.hi-l0.lo)*zr;function Wh(i,t){let e=Math.min(90,Math.max(30,Math.ceil((i.maxAlt+8)/10)*10)),n=Math.max(-90,Math.min(-24,Math.floor((Math.min(...i.alts)-4)/10)*10));l0={lo:n,hi:e};let s="";for(let[d,m,x]of pp){let E=Xi(Math.min(e,m)),S=Xi(Math.max(n,d));S>E&&(s+=`<rect x="0" y="${E.toFixed(1)}" width="${Br}" height="${(S-E).toFixed(1)}" fill="${x}" opacity=".75"/>`)}for(let d=6;d<24;d+=6)s+=`<line x1="${d/24*Br}" y1="0" x2="${d/24*Br}" y2="${zr}" stroke="#fff" stroke-opacity=".12" vector-effect="non-scaling-stroke"/>`;s+=`<line x1="0" y1="${Xi(0)}" x2="${Br}" y2="${Xi(0)}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;let r=[];for(let d=0;d<i.alts.length;d+=2)r.push(`${(d*i.step/1440*Br).toFixed(1)},${Xi(i.alts[d]).toFixed(1)}`);s+=`<polyline points="${r.join(" ")}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`,document.getElementById("chart").innerHTML=s;let a=document.getElementById("chartY"),o=(d,m)=>`<span style="top:${(Xi(d)/zr*100).toFixed(1)}%">${m}</span>`;a.innerHTML=o(0,"horizon")+(i.maxAlt>8?o(i.maxAlt,Math.round(i.maxAlt)+"\xB0"):"")+(n<=-18?o(-18,"\u221218\xB0"):"")+'<i id="chartDot"></i>';let l=(d,m,x,E,S)=>`<div class="r${S?" key":""}"><i style="background:${d}"></i><span>${m}${x?`<small>${x}</small>`:""}</span><b>${E}</b></div>`,c=d=>d==null?"n\u2019a pas lieu":je(d),h=(d,m)=>d==null||m==null?"n\u2019a pas lieu":`${je(d)} \u2192 ${je(m)}`,f=d=>d==null?"":`vers ${a0(d).toLowerCase()} \xB7 ${Math.round(d)}\xB0`,u="",p="",_="";i.polarDay?u=l("#ee9a4c","Soleil de minuit","Le Soleil ne se couche pas ce jour-l\xE0","24h/24",!0):i.polarNight&&(u=l("#25356e","Nuit polaire","Le Soleil ne se l\xE8ve pas ce jour-l\xE0","\u2014",!0)),i.polarDay||(u+=l("#151d4a","Aube astronomique","Les premi\xE8res lueurs, invisibles \xE0 l\u2019\u0153il",c(i.astroDawn))+l("#25356e","Aube nautique","L\u2019horizon redevient visible",c(i.nauticalDawn))+l("#b8668e","Aube civile","Assez clair pour se passer d\u2019\xE9clairage",c(i.civilDawn))+l("#3d5fb8","Heure bleue","Le ciel prend une teinte bleu profond",h(i.civilDawn,i.blueStartMorning))),!i.polarDay&&!i.polarNight&&(u+=l("#ffc24a","Lever du Soleil",f(i.sunriseAz),c(i.sunrise),!0)+l("#ee9a4c","Heure dor\xE9e","Lumi\xE8re chaude et ombres longues",h(i.sunrise,i.goldenEndMorning))),p+=l("#ffe08a","Midi solaire",`Soleil au plus haut : ${String((Math.round(i.maxAlt*10)/10).toFixed(1)).replace(".",",")}\xB0`,je(i.noon),!0);let M="";if(t&&!i.polarDay&&!i.polarNight&&!t.polarDay&&!t.polarNight){let d=Math.round((i.dayLength-t.dayLength)*60),m=Math.abs(d),x=m>=60?`${Math.floor(m/60)} min ${String(m%60).padStart(2,"0")} s`:`${m} s`;M=d===0?"Identique \xE0 la veille":`${d>0?"+":"\u2212"}${x} par rapport \xE0 la veille`}p+=l("#5b97dd","Dur\xE9e du jour",M,o0(i.dayLength)),!i.polarDay&&!i.polarNight&&(_+=l("#ee9a4c","Heure dor\xE9e","Lumi\xE8re chaude et ombres longues",h(i.goldenStartEvening,i.sunset))+l("#ff8a3d","Coucher du Soleil",f(i.sunsetAz),c(i.sunset),!0)),i.polarDay?_=l("#ee9a4c","Pas de coucher","Le Soleil reste au-dessus de l\u2019horizon","\u2014"):_+=l("#3d5fb8","Heure bleue","Le ciel prend une teinte bleu profond",h(i.blueEndEvening,i.civilDusk))+l("#25356e","Fin du cr\xE9puscule nautique","L\u2019horizon dispara\xEEt dans la nuit",c(i.nauticalDusk))+l("#0a0f2a","Nuit noire","Fin du cr\xE9puscule astronomique",c(i.astroDusk)),document.getElementById("tlMorning").innerHTML=u,document.getElementById("tlDay").innerHTML=p,document.getElementById("tlEvening").innerHTML=_}function Xh(i,t,e){let n=document.getElementById("chartDot");n&&(n.style.left=(t/1440*100).toFixed(2)+"%",n.style.top=(Xi(e)/zr*100).toFixed(2)+"%")}var Yt=(i,t,e,n,s)=>({name:i,detail:t,lat:e,lon:n,tz:s}),qh=[Yt("Paris","\xCEle-de-France, France",48.8566,2.3522,"Europe/Paris"),Yt("Lyon","Auvergne-Rh\xF4ne-Alpes, France",45.764,4.8357,"Europe/Paris"),Yt("Marseille","Provence-Alpes-C\xF4te d'Azur, France",43.2965,5.3698,"Europe/Paris"),Yt("Toulouse","Occitanie, France",43.6047,1.4442,"Europe/Paris"),Yt("Bordeaux","Nouvelle-Aquitaine, France",44.8378,-.5792,"Europe/Paris"),Yt("Lille","Hauts-de-France, France",50.6292,3.0573,"Europe/Paris"),Yt("Nice","Provence-Alpes-C\xF4te d'Azur, France",43.7102,7.262,"Europe/Paris"),Yt("Nantes","Pays de la Loire, France",47.2184,-1.5536,"Europe/Paris"),Yt("Strasbourg","Grand Est, France",48.5734,7.7521,"Europe/Paris"),Yt("Brest","Bretagne, France",48.3904,-4.4861,"Europe/Paris"),Yt("Montpellier","Occitanie, France",43.6108,3.8767,"Europe/Paris"),Yt("Ajaccio","Corse, France",41.9192,8.7386,"Europe/Paris"),Yt("Bruxelles","Belgique",50.8503,4.3517,"Europe/Brussels"),Yt("Gen\xE8ve","Suisse",46.2044,6.1432,"Europe/Zurich"),Yt("Montr\xE9al","Qu\xE9bec, Canada",45.5019,-73.5674,"America/Toronto"),Yt("Londres","Royaume-Uni",51.5074,-.1278,"Europe/London"),Yt("Madrid","Espagne",40.4168,-3.7038,"Europe/Madrid"),Yt("Rome","Italie",41.9028,12.4964,"Europe/Rome"),Yt("Reykjavik","Islande",64.1466,-21.9426,"Atlantic/Reykjavik"),Yt("Troms\xF8","Norv\xE8ge",69.6492,18.9553,"Europe/Oslo"),Yt("New York","\xC9tats-Unis",40.7128,-74.006,"America/New_York"),Yt("Los Angeles","\xC9tats-Unis",34.0522,-118.2437,"America/Los_Angeles"),Yt("Dakar","S\xE9n\xE9gal",14.7167,-17.4677,"Africa/Dakar"),Yt("Le Caire","\xC9gypte",30.0444,31.2357,"Africa/Cairo"),Yt("Le Cap","Afrique du Sud",-33.9249,18.4241,"Africa/Johannesburg"),Yt("Duba\xEF","\xC9mirats arabes unis",25.2048,55.2708,"Asia/Dubai"),Yt("Tokyo","Japon",35.6762,139.6503,"Asia/Tokyo"),Yt("Singapour","Singapour",1.3521,103.8198,"Asia/Singapore"),Yt("Sydney","Australie",-33.8688,151.2093,"Australia/Sydney"),Yt("Rio de Janeiro","Br\xE9sil",-22.9068,-43.1729,"America/Sao_Paulo"),Yt("Quito","\xC9quateur",-.1807,-78.4678,"America/Guayaquil"),Yt("Ushua\xEFa","Argentine",-54.8019,-68.303,"America/Argentina/Ushuaia"),Yt("Saint-Denis","La R\xE9union, France",-20.8823,55.4504,"Indian/Reunion"),Yt("Fort-de-France","Martinique, France",14.6161,-61.0588,"America/Martinique"),Yt("Papeete","Polyn\xE9sie fran\xE7aise",-17.5516,-149.5585,"Pacific/Tahiti"),Yt("Noum\xE9a","Nouvelle-Cal\xE9donie, France",-22.2758,166.458,"Pacific/Noumea")];var rt=i=>document.querySelector(i),Yh=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],mp=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],ac=[{label:"\xD71",mps:6},{label:"\xD75",mps:30},{label:"\xD720",mps:120}],nu="sunvisualizer:v1",Yi=new Date().getFullYear(),et={place:{name:"Paris",detail:"\xCEle-de-France, France",lat:48.8566,lon:2.3522,tz:"Europe/Paris"},month:1,day:1,minutes:720,view:"field",stars:!0,lines:!0,path:!0,playing:!1,speed:0};function iu(){let i=Date.now(),t=et.place.tz?r0(et.place.tz,i):Math.round(et.place.lon/15)*60,e=new Date(i+t*6e4);return{month:e.getUTCMonth()+1,day:e.getUTCDate(),minutes:e.getUTCHours()*60+e.getUTCMinutes()}}function gp(){try{let t=JSON.parse(localStorage.getItem(nu)||"null");t&&t.place&&typeof t.place.lat=="number"&&Object.assign(et,{place:t.place,view:t.view||"field",stars:t.stars!==!1,lines:t.lines!==!1,path:t.path!==!1,speed:t.speed||0})}catch{}let i=iu();et.month=i.month,et.day=i.day,et.minutes=i.minutes}function Si(){try{localStorage.setItem(nu,JSON.stringify({place:et.place,view:et.view,stars:et.stars,lines:et.lines,path:et.path,speed:et.speed}))}catch{}}var su=i=>new Date(Date.UTC(Yi,i,0)).getUTCDate(),_n=rt("#scene"),Ct;try{Ct=new i0(_n)}catch(i){throw rt("#fatal").hidden=!1,i}var Pe=null,ii=!0,De=null,c0=new Map;function ru(i){let t=Math.round(i*20)/20,e=c0.get(t);if(!e){let n=Dh(t);e={exposure:n.exposure,La:n.La,light:Nh(t)},c0.size>4e3&&c0.clear(),c0.set(t,e)}return e}function _p(i){return Math.max(-5,Math.min(6.2,-1.5+(-i-3)*.6))}var au=null;function m0(){Pe=Ql(Yi,et.month,et.day,et.place);let i=new Date(Date.UTC(Yi,et.month-1,et.day-1));au=Ql(i.getUTCFullYear(),i.getUTCMonth()+1,i.getUTCDate(),et.place),Ct.setPath(Pe.alts,Pe.azs,Pe.step),yp(),vp()}function si(){let i=jl(Yi,et.month,et.day,et.minutes,et.place.tz,Math.round(et.place.lon/15)*60),t=Kl(i,et.place.lat,et.place.lon),{exposure:e,La:n,light:s}=ru(t.alt),r=_p(t.geoAlt);Ct.setSky({sunAlt:t.alt,sunAz:t.az,lst:t.lst,lat:et.place.lat,exposure:e,La:n,light:s,limMag:r,starsOn:et.stars,linesOn:et.lines&&et.stars}),Ct.path.visible=et.path,Ct.hourDots.visible=et.path,De={...t,lim:r},xp(),ii=!0}function ou(i){return(Math.round(i*10)/10).toFixed(1).replace(".",",")+"\xB0"}function xp(){let i=Math.min(1439,Math.round(et.minutes));rt("#time").textContent=je(i),rt("#timeMini").textContent=je(i),rt("#slider").value=i,rt("#sliderMini").value=i;let t=Gh(De.geoAlt);if(rt("#phase").textContent=t,rt("#phaseDot").dataset.phase=t,rt("#alt").textContent=ou(De.alt),rt("#dir").textContent=a0(De.az)+" \xB7 "+Math.round(De.az)+"\xB0",uu(et.minutes),re&&du(re.t),Pe){let e=d0[Math.min(d0.length-1,Math.round(i/30))];e&&(rt("#thumb").style.background=e,rt("#thumbMini").style.background=e),Xh(Pe,i,De.alt)}}function vp(){let i=Pe;rt("#rise").textContent=i.polarDay?"Soleil de minuit":i.polarNight?"Nuit polaire":je(i.sunrise),rt("#set").textContent=i.polarDay||i.polarNight?"\u2014":je(i.sunset),rt("#len").textContent=o0(i.dayLength),rt("#noon").textContent=je(i.noon)+" \xB7 "+ou(i.maxAlt),rt("#dateLabel").textContent=et.day+" "+mp[et.month-1],rt("#placeName").value=et.place.name,rt("#placeDetail").textContent=et.place.detail||"";let t=rt("#marks");t.innerHTML="";let e=(n,s,r)=>{if(n==null)return;let a=document.createElement("div");a.className="mark "+s,a.style.left=n/1439*100+"%",a.title=r,t.appendChild(a)};e(i.sunrise,"rise","Lever"),e(i.sunset,"set","Coucher"),e(i.noon,"noon","Midi solaire"),Wh(i,au)}var d0=[];function yp(){let i=[];d0=[];for(let t=0;t<=48;t++){let e=Math.min(1439,t*30),n=Math.min(Pe.alts.length-1,Math.round(e/Pe.step)),s=Pe.alts[n],{exposure:r,La:a}=ru(s),o=ti(35,90,s,16,6),l=ti(4,30,s,16,6),c=Bh([0,1,2].map(f=>.5*o[f]+.5*l[f]),r,a),h=`rgb(${Math.round(c[0]*255)},${Math.round(c[1]*255)},${Math.round(c[2]*255)})`;d0.push(h),i.push(`${h} ${(e/1439*100).toFixed(2)}%`)}rt("#track").style.background=`linear-gradient(90deg, ${i.join(",")})`,rt("#trackMini").style.background=`linear-gradient(90deg, ${i.join(",")})`}var Zh=rt("#labels"),h0=[];function Mp(){let i=_n.clientWidth,t=_n.clientHeight,e=0,n=(a,o,l,c)=>{let h=h0[e];h||(h=document.createElement("div"),Zh.appendChild(h),h0.push(h)),h.className="lbl "+c,h.textContent=l,h.style.transform=`translate(${(a*i).toFixed(1)}px, ${(o*t).toFixed(1)}px) translate(-50%, -50%)`,h.style.display="",e++},s=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],r=Ct.view==="field";for(let[a,o]of s){let l=r?Ct.skyPointScreen(-.4,o,.9):Ct.skyPointScreen(-2.5,o,1.06);l.visible&&n(l.x,l.y,a,a.length===1?"card main":"card")}if(et.path&&Ct.hourPoints)for(let a of Ct.hourPoints){let o=Ct.project(a.pos.clone().add(Ct.sky.position),{}),l=Ct.camera.getWorldDirection(a.pos.clone());a.pos.clone().add(Ct.sky.position).sub(Ct.camera.position).dot(l)>0&&o.visible&&o.x>-.1&&o.x<1.1&&o.y>-.1&&o.y<1.1&&n(o.x,o.y-.022,a.hour+"h","hour")}if(et.stars&&et.lines&&De&&De.lim>2.2)for(let a of Fh){if(a[4]>2)continue;let o=Jl(a[2],a[3],De.lst,et.place.lat);if(o.alt<4)continue;let l=Ct.skyPointScreen(o.alt,o.az,.97);l.visible&&l.x>0&&l.x<1&&l.y>0&&l.y<1&&n(l.x,l.y,a[1],"const")}for(let a=e;a<h0.length;a++)h0[a].style.display="none";Zh.style.setProperty("--constA",De?Math.max(0,Math.min(1,(De.lim-2.2)/2)):0)}var ni=new Map,Fs=null;_n.addEventListener("pointerdown",i=>{if(_n.setPointerCapture(i.pointerId),ni.set(i.pointerId,{x:i.clientX,y:i.clientY}),ni.size===2){let[t,e]=[...ni.values()];Fs={d:Math.hypot(t.x-e.x,t.y-e.y),fov:Ct.look.fov,zoom:Ct.orbit.zoom}}cu()});_n.addEventListener("pointermove",i=>{let t=ni.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,ni.size===2&&Fs){let[s,r]=[...ni.values()],a=Math.hypot(s.x-r.x,s.y-r.y),o=Fs.d/Math.max(a,1);Ct.view==="field"?Ct.look.fov=Math.max(25,Math.min(100,Fs.fov*o)):Ct.orbit.zoom=Math.max(.45,Math.min(1.6,Fs.zoom*o))}else if(ni.size===1)if(Ct.view==="field"){let s=Ct.look.fov/_n.clientHeight;Ct.look.yaw=(Ct.look.yaw-e*s+360)%360,Ct.look.pitch=Math.max(-15,Math.min(89,Ct.look.pitch+n*s))}else Ct.orbit.az=(Ct.orbit.az+e*.35+360)%360,Ct.orbit.el=Math.max(3,Math.min(88,Ct.orbit.el+n*.3));ii=!0});var lu=i=>{ni.delete(i.pointerId),ni.size<2&&(Fs=null)};_n.addEventListener("pointerup",lu);_n.addEventListener("pointercancel",lu);_n.addEventListener("wheel",i=>{i.preventDefault();let t=Math.exp(i.deltaY*.001);Ct.view==="field"?Ct.look.fov=Math.max(25,Math.min(100,Ct.look.fov*t)):Ct.orbit.zoom=Math.max(.45,Math.min(1.6,Ct.orbit.zoom*t)),ii=!0},{passive:!1});function oc(){De&&(Ct.view==="field"?(Ct.look.yaw=De.az,Ct.look.pitch=Math.max(5,Math.min(30,De.alt*.45))):Ct.orbit.az=(De.az+180+25)%360,ii=!0)}function cu(){let i=rt("#hint");i&&!i.hidden&&(i.classList.add("gone"),setTimeout(()=>i.hidden=!0,400))}function Os(i){et.view=i,Ct.setView(i),document.body.dataset.view=i,rt("#viewField").setAttribute("aria-pressed",i==="field"),rt("#viewDome").setAttribute("aria-pressed",i==="dome"),f0(i==="dome"?1:0,1),Si(),ii=!0}var Mi=!1;rt("#viewField").onclick=()=>{if(Mi){Mi=!1;return}Os("field")};rt("#viewDome").onclick=()=>{if(Mi){Mi=!1;return}Os("dome")};var qi=rt("#seg"),tc=rt("#segPill"),kr=rt("#viewField"),Gr=rt("#viewDome"),hu=0,$h=[20,26,46,1],Jh=[255,255,255,.72],Kh=(i,t,e)=>`rgba(${i.map((n,s)=>s<3?Math.round(n+(t[s]-n)*e):(n+(t[s]-n)*e).toFixed(3)).join(",")})`;function f0(i,t){hu=i;let e=kr.offsetLeft,n=Gr.offsetLeft,s=kr.offsetWidth+(Gr.offsetWidth-kr.offsetWidth)*Math.min(1,Math.max(0,i));tc.style.width=s+"px",tc.style.setProperty("--x",e-3+(n-e)*i+"px"),tc.style.setProperty("--s",t);let r=Math.min(1,Math.max(0,i));kr.style.color=Kh($h,Jh,r),Gr.style.color=Kh(Jh,$h,r)}{let i=null;qi.addEventListener("pointerdown",e=>{qi.setPointerCapture(e.pointerId),i={x:e.clientX,t:et.view==="dome"?1:0,moved:!1,lastX:e.clientX,lastT:performance.now(),v:0}}),qi.addEventListener("pointermove",e=>{if(!i)return;let n=e.clientX-i.x;if(!i.moved&&Math.abs(n)<5)return;i.moved||(i.moved=!0,qi.classList.add("drag"));let s=performance.now();i.v=(e.clientX-i.lastX)/Math.max(1,s-i.lastT),i.lastX=e.clientX,i.lastT=s;let r=Math.max(1,Gr.offsetLeft-kr.offsetLeft),a=i.t+n/r;a<0?a=a*.25:a>1&&(a=1+(a-1)*.25),f0(a,1.08)});let t=e=>{if(i){if(!i.moved&&e&&e.type==="pointerup"){let n=Gr.getBoundingClientRect(),s=e.clientX>=n.left?"dome":"field";Mi=!0,setTimeout(()=>Mi=!1,350),s!==et.view&&Os(s)}else if(i.moved){qi.classList.remove("drag");let n=hu>.5?1:0;i.v>.3?n=1:i.v<-.3&&(n=0),Mi=!0,setTimeout(()=>Mi=!1,350);let s=n?"dome":"field";s!==et.view?Os(s):f0(n,1)}i=null}};qi.addEventListener("pointerup",t),qi.addEventListener("pointercancel",t)}rt("#btnSun").onclick=oc;function g0(){rt("#btnStars").setAttribute("aria-pressed",et.stars),rt("#btnLines").setAttribute("aria-pressed",et.lines),rt("#btnPath").setAttribute("aria-pressed",et.path),rt("#btnLines").disabled=!et.stars}rt("#btnStars").onclick=()=>{et.stars=!et.stars,g0(),Si(),si()};rt("#btnLines").onclick=()=>{et.lines=!et.lines,g0(),Si(),si()};rt("#btnPath").onclick=()=>{et.path=!et.path,g0(),Si(),si()};document.addEventListener("touchstart",()=>{},{passive:!0});var Zi=!1;var Vr=rt("#scrubTip"),Sp=rt("#scrubTime"),jh=rt("#scrubFine"),lc=[{wrap:rt("#trackwrap"),tw:rt("#thumbWrap"),pos:rt("#tpos"),input:rt("#slider"),w:0,left:0},{wrap:rt("#trackwrapMini"),tw:rt("#thumbWrapMini"),pos:rt("#tposMini"),input:rt("#sliderMini"),w:0,left:0}];function cc(){for(let i of lc){let t=i.tw.getBoundingClientRect();i.w=t.width,i.left=t.left}}function uu(i){for(let t of lc)t.w||cc(),t.pos.style.transform="translate3d("+(i/1439*t.w).toFixed(2)+"px,0,0)"}var Qe=null;function bp(i,t=260){let e=et.minutes,n=performance.now();Qe={from:e,target:i,t0:n,ms:t}}function Ep(i){if(!Qe)return;let t=Math.min(1,(i-Qe.t0)/Qe.ms),e=1-Math.pow(1-t,3);et.minutes=Qe.from+(Qe.target-Qe.from)*e,Zi=!0,t>=1&&(et.minutes=Math.round(Qe.target),Qe=null,re||Si())}var re=null,ec=i=>Math.max(0,Math.min(1439,i));function du(i){let t=Math.min(1439,Math.round(et.minutes));Sp.textContent=je(t);let e=i.wrap.getBoundingClientRect(),n=i.left+t/1439*i.w,s=Vr.offsetWidth||70,r=Math.max(6,Math.min(innerWidth-s-6,n-s/2));Vr.style.transform="translate3d("+r.toFixed(1)+"px,"+(Math.min(e.top,re?re.fy-34:e.top)-Vr.offsetHeight-14).toFixed(1)+"px,0)"}for(let i of lc){i.wrap.addEventListener("pointerdown",e=>{if(e.button>0||re)return;e.preventDefault(),cc();try{i.wrap.setPointerCapture(e.pointerId)}catch{}et.playing&&p0(!1);let n=i.left+et.minutes/1439*i.w,s=Math.abs(e.clientX-n)<=24;re={t:i,id:e.pointerId,x:e.clientX,fy:e.clientY,y0:e.clientY,lt:e.timeStamp,v:0,fine:1,moved:!1},i.tw.classList.add("holding"),s?Qe=null:bp(ec((e.clientX-i.left)/i.w*1439)),jh.textContent="",du(i),Vr.classList.add("on")}),i.wrap.addEventListener("pointermove",e=>{if(!re||re.id!==e.pointerId)return;let n=e.clientX-re.x,s=Math.max(1,e.timeStamp-re.lt);if(re.x=e.clientX,re.lt=e.timeStamp,e.clientY!==re.fy&&(re.fy=e.clientY,Zi=!0),!n&&!re.moved)return;re.moved=!0,Qe&&(et.minutes=Qe.target,Qe=null),re.v=re.v*.6+Math.abs(n)/s*.4;let r=re.y0-e.clientY,a=r>120?.25:r>55?.5:1;a!==re.fine&&(re.fine=a,jh.textContent=a===1?"":a===.5?"R\xE9glage fin \xD7\xBD":"R\xE9glage tr\xE8s fin \xD7\xBC");let o=1439/i.w,l=Math.max(0,Math.min(1,(re.v-.08)/.5)),c=(Math.min(1,o)+(o-Math.min(1,o))*l)*a,h=et.minutes+n*c;if(a===1&&l>0){let f=ec((e.clientX-i.left)/i.w*1439);h+=(f-h)*.25*l}e.clientX<=i.left&&(h=Math.min(h,0)),e.clientX>=i.left+i.w&&(h=Math.max(h,1439)),et.minutes=ec(h),Zi=!0});let t=e=>{!re||re.id!==e.pointerId||(i.tw.classList.remove("holding"),Vr.classList.remove("on"),re=null,!Qe&&(et.minutes=Math.round(et.minutes),Zi=!0,Si()))};i.wrap.addEventListener("pointerup",t),i.wrap.addEventListener("pointercancel",t),i.wrap.addEventListener("lostpointercapture",t),i.input.addEventListener("input",()=>{et.minutes=+i.input.value,et.playing&&p0(!1),si()})}function p0(i){et.playing=typeof i=="boolean"?i:!et.playing;for(let t of[rt("#btnPlay"),rt("#btnPlayMini")])t.classList.toggle("playing",et.playing),t.setAttribute("aria-label",et.playing?"Pause":"Lecture");rc=performance.now()}rt("#btnPlay").onclick=()=>p0();rt("#btnPlayMini").onclick=()=>p0();function fu(){rt("#btnSpeed").textContent=ac[et.speed].label}rt("#btnSpeed").onclick=()=>{et.speed=(et.speed+1)%ac.length,fu(),Si()};var On=rt("#dateSheet");function Tp(){clearTimeout(ic),hc(),On.hidden=!1,requestAnimationFrame(()=>On.classList.add("open"))}var ic=0;function _0(){let i=rt(".sheet");i.style.transform="",i.style.transition="",On.classList.remove("open"),On.style.background="",clearTimeout(ic),ic=setTimeout(()=>On.hidden=!0,260)}{let i=rt(".sheet"),t=null,e=r=>{if(!(r.button>0||r.target.closest("button:not(.grab)"))){t={id:r.pointerId,y0:r.clientY,y:r.clientY,t:r.timeStamp,v:0,moved:!1,el:r.currentTarget};try{r.currentTarget.setPointerCapture(r.pointerId)}catch{}}},n=r=>{if(!t||t.id!==r.pointerId)return;let a=Math.max(1,r.timeStamp-t.t);t.v=t.v*.5+(r.clientY-t.y)/a*.5,t.y=r.clientY,t.t=r.timeStamp;let o=r.clientY-t.y0;if(Math.abs(o)>4&&(t.moved=!0),!t.moved)return;o=o<0?o*.2:o,i.classList.add("dragging"),i.style.transform="translate3d(0,"+o+"px,0)";let l=Math.max(0,1-Math.max(0,o)/i.offsetHeight);On.style.background="rgba(5,8,16,"+(.45*l).toFixed(3)+")"},s=r=>{if(!t||t.id!==r.pointerId)return;let a=r.clientY-t.y0,o=!t.moved,l=t.el.classList.contains("grab"),c=t.v;t=null,i.classList.remove("dragging"),o&&l||a>Math.min(120,i.offsetHeight*.3)||a>10&&c>.5?_0():(i.style.transform="",On.style.background="")};for(let r of[rt("#sheetGrab"),rt(".sheet header")])r.addEventListener("pointerdown",e),r.addEventListener("pointermove",n),r.addEventListener("pointerup",s),r.addEventListener("pointercancel",s)}{let i=rt(".datebox"),t=0;i.addEventListener("pointerdown",()=>{clearTimeout(t),i.classList.add("press")});let e=()=>{clearTimeout(t),t=setTimeout(()=>i.classList.remove("press"),80)};for(let n of["pointerup","pointercancel","pointerleave"])i.addEventListener(n,e)}rt("#btnDate").onclick=Tp;rt("#sheetClose").onclick=_0;On.addEventListener("click",i=>{i.target===On&&_0()});function Bs(i,t,e){et.month=i,et.day=Math.min(t,su(i)),m0(),si(),e||hc()}function hc(){let i=rt("#months");i.innerHTML="",Yh.forEach((n,s)=>{let r=document.createElement("button");r.className="chip"+(s+1===et.month?" on":""),r.textContent=n.charAt(0).toUpperCase()+n.slice(1),r.onclick=()=>Bs(s+1,et.day),i.appendChild(r)});let t=rt("#days");t.innerHTML="";let e=su(et.month);for(let n=1;n<=e;n++){let s=document.createElement("button");s.className="day"+(n===et.day?" on":""),s.textContent=n,s.onclick=()=>Bs(et.month,n),t.appendChild(s)}rt("#sheetTitle").textContent=et.day+" "+Yh[et.month-1]}document.querySelectorAll("[data-date]").forEach(i=>{i.onclick=()=>{let[t,e]=i.dataset.date.split("-").map(Number);Bs(t,e)}});rt("#btnNow").onclick=()=>{let i=iu();et.minutes=i.minutes,Bs(i.month,i.day),_0()};rt("#prevDay").onclick=()=>pu(-1);rt("#nextDay").onclick=()=>pu(1);function pu(i){let t=new Date(Date.UTC(Yi,et.month-1,et.day+i));t.getUTCFullYear()!==Yi&&t.setUTCFullYear(Yi),Bs(t.getUTCMonth()+1,t.getUTCDate(),!0),On.hidden||hc()}var An=rt("#placeName"),ei=rt("#results"),Qh=null,u0=null,tu=i=>i.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();An.addEventListener("focus",()=>{An.value="",dc=performance.now()+420,document.body.classList.add("searching")});{let i=rt(".search"),t=()=>setTimeout(()=>i.classList.remove("pressed"),90);i.addEventListener("pointerdown",()=>i.classList.add("pressed")),i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("pointerleave",t)}An.addEventListener("blur",()=>{setTimeout(()=>{dc=performance.now()+420,document.body.classList.remove("searching"),ei.hidden=!0,An.value.trim()||(An.value=et.place.name)},180)});An.addEventListener("keydown",i=>{if(i.key==="Enter"){let t=ei.querySelector("button");t&&t.click()}else i.key==="Escape"&&An.blur()});An.addEventListener("input",()=>{let i=An.value.trim();if(clearTimeout(Qh),i.length<2){ei.hidden=!0;return}let t=qh.filter(e=>tu(e.name).startsWith(tu(i))).slice(0,4);sc(t,!0),Qh=setTimeout(()=>wp(i,t),300)});async function wp(i,t){u0&&u0.abort(),u0=new AbortController;try{let e="https://geocoding-api.open-meteo.com/v1/search?count=8&language=fr&format=json&name="+encodeURIComponent(i),r=((await(await fetch(e,{signal:u0.signal})).json()).results||[]).map(l=>({name:l.name,detail:[l.admin1,l.country].filter(Boolean).join(", "),lat:l.latitude,lon:l.longitude,tz:l.timezone})),a=new Set,o=[...t,...r].filter(l=>{let c=l.name+"|"+Math.round(l.lat*10)+"|"+Math.round(l.lon*10);return a.has(c)?!1:(a.add(c),!0)});sc(o,!1)}catch(e){e.name!=="AbortError"&&sc(t,!1,"Recherche en ligne impossible (connexion ?)")}}function sc(i,t,e){if(ei.innerHTML="",!i.length&&!t){let n=document.createElement("div");n.className="empty",n.textContent=e||"Aucun lieu trouv\xE9",ei.appendChild(n)}for(let n of i){let s=document.createElement("button");s.innerHTML="<b></b><span></span><small></small>",s.querySelector("b").textContent=n.name,s.querySelector("span").textContent=n.detail||"",s.querySelector("small").textContent=`${Math.abs(n.lat).toFixed(2)}\xB0${n.lat>=0?"N":"S"} ${Math.abs(n.lon).toFixed(2)}\xB0${n.lon>=0?"E":"O"}`,s.onmousedown=r=>r.preventDefault(),s.onclick=()=>mu(n),ei.appendChild(s)}if(e&&i.length){let n=document.createElement("div");n.className="empty",n.textContent=e,ei.appendChild(n)}ei.hidden=!1}function mu(i){et.place={name:i.name,detail:i.detail||"",lat:i.lat,lon:i.lon,tz:i.tz||null},Si(),An.value=i.name,ei.hidden=!0,An.blur(),m0(),si(),Ct.view==="dome"&&gu(),Pe.polarDay?nc(`${i.name} : soleil de minuit, il ne se couche pas ce jour-l\xE0`):Pe.polarNight?nc(`${i.name} : nuit polaire, le Soleil ne se l\xE8ve pas ce jour-l\xE0`):nc(`${i.name} : lever ${je(Pe.sunrise)}, coucher ${je(Pe.sunset)}`)}function gu(){let i=Pe?Pe.azs[Math.round(Pe.noon/Pe.step)]:180;Ct.orbit.az=(i+30)%360,Ct.orbit.el=24,Ct.orbit.zoom=1}var eu;function nc(i){let t=rt("#toast");t.textContent=i,t.classList.add("show"),clearTimeout(eu),eu=setTimeout(()=>t.classList.remove("show"),2600)}function uc(){let i=_n.clientWidth,t=_n.clientHeight;Rp(),Hr.measure(),cc(),document.documentElement.style.setProperty("--dw",rt(".datebox").offsetWidth+"px"),uu(et.minutes);let e=rt(".phasebar").getBoundingClientRect(),n=i<t,s=parseFloat(rt(".panel").style.height)||Hr.normalHeight();n?Ct.bottomInset=Math.min(s,Hr.normalHeight())+Hr.gap()+6:Ct.bottomInset=0,Ct.topInset=n?e.bottom+6:0,Ct.resize(i,t),ii=!0}window.addEventListener("resize",uc);var Ap={"375x812":44,"414x896":41.5,"390x844":47.33,"428x926":53.33,"393x852":55,"430x932":55,"402x874":62,"440x956":62,"360x780":44};function Rp(){let i=Math.min(screen.width,screen.height),t=Math.max(screen.width,screen.height),e=Ap[i+"x"+t],s=innerHeight>innerWidth&&Math.abs(innerHeight-t)<=2,r=rt(".panel");e&&s?(document.body.classList.add("edge"),r.style.setProperty("--rb",(e-4).toFixed(2)+"px")):(document.body.classList.remove("edge"),r.style.removeProperty("--rb"))}var Hr=Vh(rt(".panel"),rt("#grab"),rt("#panelMain"),rt("#more"),rt("#miniRow"),()=>rt(".top").getBoundingClientRect().bottom,i=>{innerWidth<innerHeight&&(Ct.bottomInset=i+Hr.gap()+6,ii=!0)}),rc=performance.now(),dc=0;function _u(i){let t=Math.min(.1,(i-rc)/1e3);rc=i,Ep(i),et.playing&&(et.minutes=(et.minutes+t*ac[et.speed].mps)%1440,Zi=!0),Zi&&(Zi=!1,si());let e=et.stars&&De&&De.lim>-1;(ii||e)&&i>=dc&&(Ct.render(i/1e3),Mp(),ii=!1),requestAnimationFrame(_u)}gp();g0();fu();m0();Os(et.view);uc();setTimeout(uc,300);setTimeout(()=>f0(et.view==="dome"?1:0,1),50);si();oc();gu();document.body.classList.add("ready");setTimeout(cu,6e3);requestAnimationFrame(_u);window.__sv={state:et,sky:Ct,update:si,setView:Os,setDate:Bs,recomputeDay:m0,lookAtSun:oc,choosePlace:mu};"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
