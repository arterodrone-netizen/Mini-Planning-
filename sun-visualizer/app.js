/* Sun Visualizer — three.js (MIT), données d3-celestial (BSD-3) */
var Xf=Object.defineProperty;var $f=(n,t,e)=>t in n?Xf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var L2=(n,t,e)=>$f(n,typeof t!="symbol"?t+"":t,e);var mu=0,Pc=1,gu=2;var Xs=1,Mu=2,jr=3,hi=0,nn=1,On=2,ui=0,Qr=1,lo=2,Dc=3,Lc=4,Yi=5;var $s=100,vu=101,xu=102,Su=103,_u=104,yu=200,Zi=201,Tu=202,bu=203,Bc=204,xs=205,Eu=206,wu=207,Au=208,Ru=209,Nu=210,Cu=211,Pu=212,co=213,ho=214,b0=0,E0=1,w0=2,Fr=3,A0=4,R0=5,N0=6,C0=7,nl=0,Du=1,Lu=2,zn=0,Ic=1,Fc=2,Uc=3,Oc=4,zc=5,kc=6,Hc=7;var Gc=300,Ys=301,ta=302,il=303,sl=304,zs=1e3,Bn=1001,P0=1002,Fe=1003,Bu=1004;var uo=1005;var Ce=1006,rl=1007;var Ji=1008;var $e=1009,Vc=1010,Wc=1011,ea=1012,al=1013,di=1014,Cn=1015,sn=1016,ol=1017,ll=1018,Zs=1020,qc=35902,Xc=35899,$c=1021,Yc=1022,ke=1023,Xi=1026,Ki=1027,cl=1028,hl=1029,Ss=1030,ul=1031;var dl=1033,fo=33776,po=33777,mo=33778,go=33779,fl=35840,pl=35841,ml=35842,gl=35843,Ml=36196,vl=37492,xl=37496,Sl=37488,_l=37489,Mo=37490,yl=37491,Tl=37808,bl=37809,El=37810,wl=37811,Al=37812,Rl=37813,Nl=37814,Cl=37815,Pl=37816,Dl=37817,Ll=37818,Bl=37819,Il=37820,Fl=37821,Ul=36492,Ol=36494,zl=36495,kl=36283,Hl=36284,vo=36285,Gl=36286;var Ua=2300,D0=2301,_0=2302,Tc=2303,bc=2400,Ec=2401,wc=2402;var Iu=3200;var Vl=0,Fu=1,fi="",_n="srgb",ks="srgb-linear",Oa="linear",Ee="srgb";var y0=7680;var Uu=519,Ou=512,zu=513,ku=514,Zc=515,Hu=516,Gu=517,Jc=518,Kc=519,jc=35044;var Qc="300 es",Xn=2e3,Ur=2001;function Yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vu(){let n=Or("canvas");return n.style.display="block",n}var B2={},zr=null;function za(...n){let t="THREE."+n.shift();zr?zr("log",t,...n):console.log(t,...n)}function Wu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=Wu(n);let t="THREE."+n.shift();if(zr)zr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=Wu(n);let t="THREE."+n.shift();if(zr)zr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fa(...n){let t=n.join(" ");t in B2||(B2[t]=!0,ee(...n))}function qu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xu={[b0]:b0,[w0]:N0,[A0]:A0,[Fr]:R0,[E0]:E0,[N0]:w0,[C0]:C0,[R0]:Fr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Q1=Math.PI/180,L0=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Jf(n,t){return(n%t+t)%t}function tc(n,t,e){return(1-e)*n+e*t}function $u(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yu(n,t){if(t.constructor===Float32Array)return n;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zu(n,t){if(t.constructor===Float32Array)return n;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var sh=class sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;var Zt=sh,$n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*M;g<0&&(u=-u,d=-d,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+M*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+M*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rh=class rh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(I2.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(I2.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;var U=rh,ec=new U,I2=new $n,ah=class ah{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],M=s[0],g=s[3],p=s[6],v=s[1],S=s[4],_=s[7],y=s[2],T=s[5],x=s[8];return r[0]=a*M+o*v+l*y,r[3]=a*g+o*S+l*T,r[6]=a*p+o*_+l*x,r[1]=c*M+h*v+f*y,r[4]=c*g+h*S+f*T,r[7]=c*p+h*_+f*x,r[2]=u*M+d*v+m*y,r[5]=u*g+d*S+m*T,r[8]=u*p+d*_+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(s*c-h*i)*M,t[2]=(o*i-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=d*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return Fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return Fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var ae=ah,nc=new ae,F2=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U2=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let n={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ks]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:F2,fromXYZ:U2,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:F2,fromXYZ:U2,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var pe=Kf();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,B0=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Or("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jf=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?B0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Qf=0,sc=new U,Tn=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bn,s=Bn,r=Ce,a=Ji,o=ke,l=$e,c=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Js(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case P0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case P0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Gc;Tn.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(d+1)/2,y=(p+1)/2,T=(h+u)/4,x=(f+M)/4,b=(m+g)/4;return S>_&&S>y?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=x/i):_>y?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=b/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=x/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var Ne=oh,I0=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends I0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ka=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ga=class extends Pe{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Ha(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},el=class el{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,m,M,g)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,m,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,M=c*f;e[0]=u+M*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,M=c*f;e[0]=u-M*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,M=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t5,t,e5)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ls.crossVectors(i,Dn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ls.crossVectors(i,Dn)),ls.normalize(),$o.crossVectors(Dn,ls),s[0]=ls.x,s[4]=$o.x,s[8]=Dn.x,s[1]=ls.y,s[5]=$o.y,s[9]=Dn.y,s[2]=ls.z,s[6]=$o.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],M=i[6],g=i[10],p=i[14],v=i[3],S=i[7],_=i[11],y=i[15],T=s[0],x=s[4],b=s[8],N=s[12],w=s[1],P=s[5],L=s[9],H=s[13],D=s[2],W=s[6],k=s[10],G=s[14],j=s[3],$=s[7],tt=s[11],rt=s[15];return r[0]=a*T+o*w+l*D+c*j,r[4]=a*x+o*P+l*W+c*$,r[8]=a*b+o*L+l*k+c*tt,r[12]=a*N+o*H+l*G+c*rt,r[1]=h*T+f*w+u*D+d*j,r[5]=h*x+f*P+u*W+d*$,r[9]=h*b+f*L+u*k+d*tt,r[13]=h*N+f*H+u*G+d*rt,r[2]=m*T+M*w+g*D+p*j,r[6]=m*x+M*P+g*W+p*$,r[10]=m*b+M*L+g*k+p*tt,r[14]=m*N+M*H+g*G+p*rt,r[3]=v*T+S*w+_*D+y*j,r[7]=v*x+S*P+_*W+y*$,r[11]=v*b+S*L+_*k+y*tt,r[15]=v*N+S*H+_*G+y*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],M=t[7],g=t[11],p=t[15],v=l*d-c*u,S=o*d-c*f,_=o*u-l*f,y=a*d-c*h,T=a*u-l*h,x=a*f-o*h;return e*(M*v-g*S+p*_)-i*(m*v-g*y+p*T)+s*(m*S-M*y+p*x)-r*(m*_-M*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],M=t[13],g=t[14],p=t[15],v=e*o-i*a,S=e*l-s*a,_=e*c-r*a,y=i*l-s*o,T=i*c-r*o,x=s*c-r*l,b=h*M-f*m,N=h*g-u*m,w=h*p-d*m,P=f*g-u*M,L=f*p-d*M,H=u*p-d*g,D=v*H-S*L+_*P+y*w-T*N+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return t[0]=(o*H-l*L+c*P)*W,t[1]=(s*L-i*H-r*P)*W,t[2]=(M*x-g*T+p*y)*W,t[3]=(u*T-f*x-d*y)*W,t[4]=(l*w-a*H-c*N)*W,t[5]=(e*H-s*w+r*N)*W,t[6]=(g*_-m*x-p*S)*W,t[7]=(h*x-u*_+d*S)*W,t[8]=(a*L-o*w+c*b)*W,t[9]=(i*w-e*L-r*b)*W,t[10]=(m*T-M*_+p*v)*W,t[11]=(f*_-h*T-d*v)*W,t[12]=(o*N-a*P-l*b)*W,t[13]=(e*P-i*N+s*b)*W,t[14]=(M*S-m*y-g*v)*W,t[15]=(h*y-f*S+u*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,M=a*h,g=a*f,p=o*f,v=l*c,S=l*h,_=l*f,y=i.x,T=i.y,x=i.z;return s[0]=(1-(M+p))*y,s[1]=(d+_)*y,s[2]=(m-S)*y,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(u+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+S)*x,s[9]=(g-v)*x,s[10]=(1-(u+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,h=1/o,f=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,e.setFromRotationMatrix(ei),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ur)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Xn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ur)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};el.prototype.isMatrix4=!0;var ve=el,Mr=new U,ei=new ve,t5=new U(0,0,0),e5=new U(1,1,1),ls=new U,$o=new U,Dn=new U,O2=new ve,z2=new $n,ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return O2.makeRotationFromQuaternion(t),this.setFromRotationMatrix(O2,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return z2.setFromEuler(this),this.setFromQuaternion(z2,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n5=0,k2=new U,vr=new $n,zi=new ve,Yo=new U,wa=new U,i5=new U,s5=new $n,H2=new U(1,0,0),G2=new U(0,1,0),V2=new U(0,0,1),W2={type:"added"},r5={type:"removed"},xr={type:"childadded",child:null},rc={type:"childremoved",child:null},en=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n5++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new ri,i=new $n,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ae}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(H2,t)}rotateY(t){return this.rotateOnAxis(G2,t)}rotateZ(t){return this.rotateOnAxis(V2,t)}translateOnAxis(t,e){return k2.copy(t).applyQuaternion(this.quaternion),this.position.add(k2.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(H2,t)}translateY(t){return this.translateOnAxis(G2,t)}translateZ(t){return this.translateOnAxis(V2,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yo.copy(t):Yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(wa,Yo,this.up):zi.lookAt(Yo,wa,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(zi),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(W2),xr.child=t,this.dispatchEvent(xr),xr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r5),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(W2),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,i5),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,s5,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},a5={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a5)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function ac(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Jf(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ac(a,r,t+1/3),this.g=ac(a,r,t),this.b=ac(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let i=Ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return pe.workingToColorSpace(Sn.copy(this),t),Math.round(Me(Sn.r*255,0,255))*65536+Math.round(Me(Sn.g*255,0,255))*256+Math.round(Me(Sn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=_n){pe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(Zo);let i=tc(cs.h,Zo.h,e),s=tc(cs.s,Zo.s,e),r=tc(cs.l,Zo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ot;Ot.NAMES=Ju;var Wa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ai=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new U,ki=new U,oc=new U,Hi=new U,Sr=new U,_r=new U,q2=new U,lc=new U,cc=new U,hc=new U,uc=new Ne,dc=new Ne,fc=new Ne,Wi=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ni.subVectors(s,e),ki.subVectors(i,e),oc.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(ki),l=ni.dot(oc),c=ki.dot(ki),h=ki.dot(oc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,i),fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(dc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(t,e,i,s){return ni.subVectors(i,e),ki.subVectors(t,e),ni.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ni.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),_r.subVectors(r,i),lc.subVectors(t,i);let l=Sr.dot(lc),c=_r.dot(lc);if(l<=0&&c<=0)return e.copy(i);cc.subVectors(t,s);let h=Sr.dot(cc),f=_r.dot(cc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Sr,a);hc.subVectors(t,r);let d=Sr.dot(hc),m=_r.dot(hc);if(m>=0&&d<=m)return e.copy(r);let M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(_r,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return q2.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(q2,o);let p=1/(g+M+u);return a=M*p,o=u*p,e.copy(i).addScaledVector(Sr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),Ko.subVectors(this.max,Aa),yr.subVectors(t.a,Aa),Tr.subVectors(t.b,Aa),br.subVectors(t.c,Aa),hs.subVectors(Tr,yr),us.subVectors(br,Tr),Is.subVectors(yr,br);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Is.z,Is.y,hs.z,0,-hs.x,us.z,0,-us.x,Is.z,0,-Is.x,-hs.y,hs.x,0,-us.y,us.x,0,-Is.y,Is.x,0];return!pc(e,yr,Tr,br,Ko)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,yr,Tr,br,Ko))?!1:(jo.crossVectors(hs,us),e=[jo.x,jo.y,jo.z],pc(e,yr,Tr,br,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Jo=new wi,yr=new U,Tr=new U,br=new U,hs=new U,us=new U,Is=new U,Aa=new U,Ko=new U,jo=new U,Fs=new U;function pc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new U,Qo=new Zt,o5=0,yn=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o5++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.array)}};var qa=class extends yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xa=class extends yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends yn{constructor(t,e,i){super(new Float32Array(t),e,i)}},l5=new wi,Ra=new U,mc=new U,Ai=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):l5.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ra,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(mc)),this.expandByPoint(Ra.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},c5=0,qn=new ve,gc=new en,Er=new U,Ln=new wi,Na=new wi,un=new U,Te=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c5++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?Xa:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Ln.min,Na.min),Ln.expandByPoint(un),un.addVectors(Ln.max,Na.max),Ln.expandByPoint(un)):(Ln.expandByPoint(Na.min),Ln.expandByPoint(Na.max))}Ln.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(t,c),un.add(Er)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new U,l[N]=new U;let h=new U,f=new U,u=new U,d=new Zt,m=new Zt,M=new Zt,g=new U,p=new U;function v(N,w,P){c[N]=c[w]=c[P]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,P),d.fromBufferAttribute(r,N),m.fromBufferAttribute(r,w),M.fromBufferAttribute(r,P),f.sub(h),u.sub(h),m.sub(d),M.sub(d);let L=1/(m.x*M.y-M.x*m.y);isFinite(L)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(L),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(L),o[N].add(g),o[w].add(g),o[P].add(g),l[N].add(p),l[w].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,w=S.length;N<w;++N){let P=S[N],L=P.start,H=P.count;for(let D=L,W=L+H;D<W;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new U,y=new U,T=new U,x=new U;function b(N){T.fromBufferAttribute(s,N),x.copy(T);let w=o[N];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(x,w);let L=y.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,L)}for(let N=0,w=i.count;N<w;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new yn(u,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},F0=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=X2(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=X2(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function X2(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var An=new U,$a=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Wl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.data.array)}},Mc=new U,h5=new U,u5=new ae,si=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Mc.subVectors(i,e).cross(h5.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u5.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},d5=0,oi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d5++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Qr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=xs,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=y0,this.stencilZFail=y0,this.stencilZPass=y0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hs=class extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wr,Ca=new U,Ar=new U,Rr=new U,Nr=new Zt,Pa=new Zt,Ku=new ve,t0=new U,Da=new U,e0=new U,$2=new Zt,vc=new Zt,Y2=new Zt,Gr=class extends en{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new F0(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new $a(i,3,0,!1)),wr.setAttribute("uv",new $a(i,2,3,!1))}this.geometry=wr,this.material=t,this.center=new Zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),Ku.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Rr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;n0(t0.set(-.5,-.5,0),Rr,a,Ar,s,r),n0(Da.set(.5,-.5,0),Rr,a,Ar,s,r),n0(e0.set(.5,.5,0),Rr,a,Ar,s,r),$2.set(0,0),vc.set(1,0),Y2.set(1,1);let o=t.ray.intersectTriangle(t0,Da,e0,!1,Ca);if(o===null&&(n0(Da.set(-.5,.5,0),Rr,a,Ar,s,r),vc.set(0,1),o=t.ray.intersectTriangle(t0,e0,Da,!1,Ca),o===null))return;let l=t.ray.origin.distanceTo(Ca);l<t.near||l>t.far||e.push({distance:l,point:Ca.clone(),uv:Wi.getInterpolation(Ca,t0,Da,e0,$2,vc,Y2,new Zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function n0(n,t,e,i,s,r){Nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pa.x=r*Nr.x-s*Nr.y,Pa.y=s*Nr.x+r*Nr.y):Pa.copy(Nr),n.copy(t),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(Ku)}var Vi=new U,xc=new U,i0=new U,s0=new U,Vr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xc.copy(t).add(e).multiplyScalar(.5),i0.copy(e).sub(t).normalize(),s0.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(i0),o=s0.dot(this.direction),l=-s0.dot(i0),c=s0.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let M=1/h;f*=M,u*=M,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xc).addScaledVector(i0,u),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=i.x-a.x,v=i.y-a.y,S=i.z-a.z,_=Math.abs(l),y=Math.abs(c),T=Math.abs(h),x,b,N,w,P,L,H,D,W,k,G,j;if(_>=y&&_>=T?(N=l,L=f,W=m,j=p,l>=0?(x=c,b=h,w=u,P=d,H=M,D=g,k=v,G=S):(x=h,b=c,w=d,P=u,H=g,D=M,k=S,G=v)):y>=T?(N=c,L=u,W=M,j=v,c>=0?(x=h,b=l,w=d,P=f,H=g,D=m,k=S,G=p):(x=l,b=h,w=f,P=d,H=m,D=g,k=p,G=S)):(N=h,L=d,W=g,j=S,h>=0?(x=l,b=c,w=f,P=u,H=m,D=M,k=p,G=v):(x=c,b=l,w=u,P=f,H=M,D=m,k=v,G=p)),N===0)return null;let $=x/N,tt=b/N,rt=1/N,q=w-$*L,Y=P-tt*L,z=H-$*W,V=D-tt*W,Z=k-$*j,ct=G-tt*j,Q=Z*V-ct*z,vt=q*ct-Y*Z,Nt=z*Y-V*q;if(s){if(Q<0||vt<0||Nt<0)return null}else if((Q<0||vt<0||Nt<0)&&(Q>0||vt>0||Nt>0))return null;let At=Q+vt+Nt;if(At===0)return null;let yt=rt*(Q*L+vt*W+Nt*j);return(At>0?yt<0:yt>0)?null:this.at(yt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Z2=new ve,Us=new Vr,r0=new Ai,J2=new U,a0=new U,o0=new U,l0=new U,Sc=new U,c0=new U,K2=new U,h0=new U,we=class extends en{constructor(t=new Te,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){c0.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Sc.fromBufferAttribute(f,t),a?c0.addScaledVector(Sc,h):c0.addScaledVector(Sc.sub(e),h))}e.add(c0)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),r0.copy(i.boundingSphere),r0.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(r0.containsPoint(Us.origin)===!1&&(Us.intersectSphere(r0,J2)===null||Us.origin.distanceToSquared(J2)>(t.far-t.near)**2))&&(Z2.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Z2),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,y=S;_<y;_+=3){let T=o.getX(_),x=o.getX(_+1),b=o.getX(_+2);s=u0(this,p,t,i,c,h,f,T,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){let v=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);s=u0(this,a,t,i,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,y=S;_<y;_+=3){let T=_,x=_+1,b=_+2;s=u0(this,p,t,i,c,h,f,T,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){let v=g,S=g+1,_=g+2;s=u0(this,a,t,i,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function f5(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;h0.copy(o),h0.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(h0);return c<e.near||c>e.far?null:{distance:c,point:h0.clone(),object:n}}function u0(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,a0),n.getVertexPosition(l,o0),n.getVertexPosition(c,l0);let h=f5(n,t,e,i,a0,o0,l0,K2);if(h){let f=new U;Wi.getBarycoord(K2,a0,o0,l0,f),s&&(h.uv=Wi.getInterpolatedAttribute(s,o,l,c,f,new Zt)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,o,l,c,f,new Zt)),a&&(h.normal=Wi.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Wi.getNormal(a0,o0,l0,u.normal),h.face=u,h.barycoord=f}return h}var fs=class extends Tn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Fe,h=Fe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends yn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new ve,j2=new ve,d0=[],Q2=new wi,p5=new ve,La=new we,Ba=new Ai,Za=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p5)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Q2.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Q2)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Ba.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),j2.multiplyMatrices(i,Cr),La.matrixWorld=j2,La.raycast(t,d0);for(let a=0,o=d0.length;a<o;a++){let l=d0[a];l.instanceId=r,l.object=this,e.push(l)}d0.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,cl,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new Ai,m5=new Zt(.5,.5),f0=new U,ps=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],M=r[9],g=r[10],p=r[11],v=r[12],S=r[13],_=r[14],y=r[15];if(s[0].setComponents(c-a,d-h,p-m,y-v).normalize(),s[1].setComponents(c+a,d+h,p+m,y+v).normalize(),s[2].setComponents(c+o,d+f,p+M,y+S).normalize(),s[3].setComponents(c-o,d-f,p-M,y-S).normalize(),i)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,d-u,p-g,y-_).normalize();else if(s[4].setComponents(c-l,d-u,p-g,y-_).normalize(),e===Xn)s[5].setComponents(c+l,d+u,p+g,y+_).normalize();else if(e===Ur)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=m5.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(f0.x=s.normal.x>0?t.max.x:t.min.x,f0.y=s.normal.y>0?t.max.y:t.min.y,f0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(f0)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new ve,U0=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var In=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},O0=new U,z0=new U,eu=new ve,Ia=new Vr,p0=new Ai,_c=new U,nu=new U,Gs=class extends en{constructor(t=new Te,e=new In){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)O0.fromBufferAttribute(e,s-1),z0.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=O0.distanceTo(z0);t.setAttribute("lineDistance",new he(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),p0.copy(i.boundingSphere),p0.applyMatrix4(s),p0.radius+=r,t.ray.intersectsSphere(p0)===!1)return;eu.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let M=d,g=m-1;M<g;M+=c){let p=h.getX(M),v=h.getX(M+1),S=m0(this,t,Ia,l,p,v,M);S&&e.push(S)}if(this.isLineLoop){let M=h.getX(m-1),g=h.getX(d),p=m0(this,t,Ia,l,M,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let M=d,g=m-1;M<g;M+=c){let p=m0(this,t,Ia,l,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){let M=m0(this,t,Ia,l,m-1,d,m-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function m0(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(O0.fromBufferAttribute(o,s),z0.fromBufferAttribute(o,r),e.distanceSqToSegment(O0,z0,_c,nu)>i)return;_c.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:nu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var iu=new U,su=new U,li=class extends Gs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)iu.fromBufferAttribute(e,s),su.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+iu.distanceTo(su);t.setAttribute("lineDistance",new he(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ru=new ve,Ac=new Vr,g0=new Ai,M0=new U,ms=class extends en{constructor(t=new Te,e=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),g0.copy(i.boundingSphere),g0.applyMatrix4(s),g0.radius+=r,t.ray.intersectsSphere(g0)===!1)return;ru.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,M=d;m<M;m++){let g=c.getX(m);M0.fromBufferAttribute(f,g),au(M0,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,M=d;m<M;m++)M0.fromBufferAttribute(f,m),au(M0,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(n,t,e,i,s,r,a){let o=Ac.distanceSqToPoint(n);if(o<e){let l=new U;Ac.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ja=class extends Tn{constructor(t=[],e=Ys,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends Tn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Tn{constructor(t,e,i=di,s,r,a,o=Fe,l=Fe,c,h=Xi,f=1){if(h!==Xi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends $i{constructor(t,e=di,i=Ys,s,r,a=Fe,o=Fe,l,c=Xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ja=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$r=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function m(M,g,p,v,S,_,y,T,x,b,N){let w=_/x,P=y/b,L=_/2,H=y/2,D=T/2,W=x+1,k=b+1,G=0,j=0,$=new U;for(let tt=0;tt<k;tt++){let rt=tt*P-H;for(let q=0;q<W;q++){let Y=q*w-L;$[M]=Y*v,$[g]=rt*S,$[p]=D,c.push($.x,$.y,$.z),$[M]=0,$[g]=0,$[p]=T>0?1:-1,h.push($.x,$.y,$.z),f.push(q/x),f.push(1-tt/b),G+=1}}for(let tt=0;tt<b;tt++)for(let rt=0;rt<x;rt++){let q=u+rt+W*tt,Y=u+rt+W*(tt+1),z=u+(rt+1)+W*(tt+1),V=u+(rt+1)+W*tt;l.push(q,Y,V),l.push(Y,z,V),j+=6}o.addGroup(d,j,N),d+=j,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ci=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,M=[],g=i/2,p=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(d,2));function v(){let _=new U,y=new U,T=0,x=(e-t)/i;for(let b=0;b<=r;b++){let N=[],w=b/r,P=w*(e-t)+t;for(let L=0;L<=s;L++){let H=L/s,D=H*l+o,W=Math.sin(D),k=Math.cos(D);y.x=P*W,y.y=-w*i+g,y.z=P*k,f.push(y.x,y.y,y.z),_.set(W,x,k).normalize(),u.push(_.x,_.y,_.z),d.push(H,1-w),N.push(m++)}M.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let w=M[N][b],P=M[N+1][b],L=M[N+1][b+1],H=M[N][b+1];(t>0||N!==0)&&(h.push(w,P,H),T+=3),(e>0||N!==r-1)&&(h.push(P,L,H),T+=3)}c.addGroup(p,T,0),p+=T}function S(_){let y=m,T=new Zt,x=new U,b=0,N=_===!0?t:e,w=_===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;let P=m;for(let L=0;L<=s;L++){let D=L/s*l+o,W=Math.cos(D),k=Math.sin(D);x.x=N*k,x.y=g*w,x.z=N*W,f.push(x.x,x.y,x.z),u.push(0,w,0),T.x=W*.5+.5,T.y=k*.5*w+.5,d.push(T.x,T.y),m++}for(let L=0;L<s;L++){let H=y+L,D=P+L;_===!0?h.push(D,D+1,H):h.push(D+1,D,H),b+=3}c.addGroup(p,b,_===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class n extends ci{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new U,_=new U,y=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],_),d(e[T+2],y),l(S,_,y,v)}function l(v,S,_,y){let T=y+1,x=[];for(let b=0;b<=T;b++){x[b]=[];let N=v.clone().lerp(_,b/T),w=S.clone().lerp(_,b/T),P=T-b;for(let L=0;L<=P;L++)L===0&&b===T?x[b][L]=N:x[b][L]=N.clone().lerp(w,L/P)}for(let b=0;b<T;b++)for(let N=0;N<2*(T-b)-1;N++){let w=Math.floor(N/2);N%2===0?(u(x[b][w+1]),u(x[b+1][w]),u(x[b][w])):(u(x[b][w+1]),u(x[b+1][w+1]),u(x[b+1][w]))}}function c(v){let S=new U;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=g(v)/2/Math.PI+.5,y=p(v)/Math.PI+.5;a.push(_,1-y)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],_=a[v+2],y=a[v+4],T=Math.max(S,_,y),x=Math.min(S,_,y);T>.9&&x<.1&&(S<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),y<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let _=v*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function m(){let v=new U,S=new U,_=new U,y=new U,T=new Zt,x=new Zt,b=new Zt;for(let N=0,w=0;N<r.length;N+=9,w+=6){v.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),T.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),y.copy(v).add(S).add(_).divideScalar(3);let P=g(y);M(T,w+0,v,P),M(x,w+2,S,P),M(b,w+4,_,P)}}function M(v,S,_,y){y<0&&v.x===1&&(a[S]=v.x-1),_.x===0&&_.z===0&&(a[S]=y/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},to=class n extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yr=class n extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Fn=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],M=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let S=0;S<c;S++){let _=S*f-r;m.push(_,-v,0),M.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let S=v+c*p,_=v+c*(p+1),y=v+1+c*(p+1),T=v+1+c*p;d.push(S,_,T),d.push(_,y,T)}this.setIndex(d),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ws=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,d=[],m=[],M=[],g=[];for(let p=0;p<=i;p++){let v=[],S=p/i,_=a+S*o,y=t*Math.cos(_),T=Math.sqrt(t*t-y*y),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let N=b/e,w=s+N*r;f.x=-T*Math.cos(w),f.y=y,f.z=T*Math.sin(w),m.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),g.push(N+x,1-S),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=h[p][v+1],_=h[p][v],y=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&d.push(S,_,T),(p!==i-1||l<Math.PI)&&d.push(_,y,T)}this.setIndex(d),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(M,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ou(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Ks(n[e]);for(let s in i)t[s]=i[s]}return t}function ou(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g5(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function th(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var ju={clone:Ks,merge:bn},M5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M5,this.fragmentShader=v5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=g5(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},k0=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yn=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},H0=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},G0=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var eo=class extends In{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Pr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function v0(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},V0=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,o=2*e-i;break;case wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,l=2*i-e;break;case wc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),M=m*m,g=M*m,p=-u*g+2*u*M-u*m,v=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*m+1,S=(-1-d)*g+(1.5+d)*M+.5*m,_=d*g-d*M;for(let y=0;y!==o;++y)r[y]=p*a[h+y]+v*a[c+y]+S*a[l+y]+_*a[f+y];return r}},W0=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},q0=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},X0=class extends gs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],p=d*u+m*2,v=f[p],S=f[p+1],_=t*u+m*2,y=h[_],T=h[_+1],x=S5(i,e,v,y,s);r[m]=Qu(x,M,S,T,g)}return r}};function Qu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function x5(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function S5(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Qu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=x5(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),v0(t.settings)&&(i.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new q0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new W0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new V0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new X0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case D0:e=this.InterpolantFactoryMethodLinear;break;case _0:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return D0;case this.InterpolantFactoryMethodSmooth:return _0;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;v0(this.settings)&&(lu(this.settings.inTangents,t),lu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;v0(this.settings)&&(cu(this.settings.inTangents,t),cu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_0,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let M=e[f+m];if(M!==e[u+m]||M!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,v0(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function cu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=D0;var Ms=class extends Un{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ua;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $0=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};$0.prototype.ValueTypeName="color";var Y0=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};Y0.prototype.ValueTypeName="number";var Z0=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Z0(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Un{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ua;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var J0=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};J0.prototype.ValueTypeName="vector";var T0={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(hu(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!hu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function hu(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var K0=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new K0,Zr=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,j0=class extends Zr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=T0.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Dr.get(a);f===void 0&&(f=[],Dr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Or("img");function l(){h(),e&&e(this);let f=Dr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),T0.remove(`image:${t}`);let u=Dr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),T0.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var io=class extends Zr{constructor(t){super(t)}load(t,e,i,s){let r=new Tn,a=new j0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Jr=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends Jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new ve,uu=new U,du=new U,Q0=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=$e,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},x0=new U,S0=new $n,bi=new U,ro=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(x0,S0,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(x0,S0,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(x0,S0,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(x0,S0,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new U,fu=new Zt,pu=new Zt,Rn=class extends ro{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=L0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Q1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return L0*2*Math.atan(Math.tan(Q1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,fu,pu),e.subVectors(pu,fu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Q1*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qs=class extends ro{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rc=class extends Q0{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},oo=class extends Jr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Lr=-90,Br=1,Kr=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Lr,Br,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Lr,Br,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Lr,Br,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Lr,Br,t,e);o.layers=this.layers,this.add(o);let l=new Rn(Lr,Br,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Lr,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},tl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eh="\\[\\]\\.:\\/",_5=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",y5="[^"+eh.replace("\\.","")+"]",T5=/((?:WC+[\/:])*)/.source.replace("WC",nh),b5=/(WCOD+)?/.source.replace("WCOD",y5),E5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),w5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),A5=new RegExp("^"+T5+b5+E5+w5+"$"),R5=["material","materials","bones","map"],Nc=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_5,"")}static parseTrackName(t){let e=A5.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R5.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Nc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p9=new Float32Array(1);var lh=class lh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};lh.prototype.isMatrix2=!0;var Cc=lh;function ih(n,t,e,i){let s=N5(i);switch(e){case $c:return n*t;case cl:return n*t/s.components*s.byteLength;case hl:return n*t/s.components*s.byteLength;case Ss:return n*t*2/s.components*s.byteLength;case ul:return n*t*2/s.components*s.byteLength;case Yc:return n*t*3/s.components*s.byteLength;case ke:return n*t*4/s.components*s.byteLength;case dl:return n*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(n,8)*Math.max(t,8)/2;case Ml:case vl:case Sl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:case Mo:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Ol:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vo:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N5(n){switch(n){case $e:case Vc:return{byteLength:1,components:1};case ea:case Wc:case sn:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case di:case al:case Cn:return{byteLength:4,components:1};case qc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function P5(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],M=f[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++u,f[u]=M)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let M=f[d];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var D5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L5=`#ifdef USE_ALPHAHASH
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
#endif`,B5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O5=`#ifdef USE_AOMAP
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
#endif`,z5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k5=`#ifdef USE_BATCHING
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
#endif`,H5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q5=`#ifdef USE_IRIDESCENCE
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
#endif`,X5=`#ifdef USE_BUMPMAP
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
#endif`,$5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Np=`uniform sampler2D dfgLUT;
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
}`,Cp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t4=`#ifdef USE_NORMALMAP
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
#endif`,e4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g4=`float getShadowMask() {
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
}`,M4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v4=`#ifdef USE_SKINNING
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
#endif`,x4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S4=`#ifdef USE_SKINNING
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
#endif`,_4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E4=`#ifdef USE_TRANSMISSION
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
#endif`,w4=`#ifdef USE_TRANSMISSION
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
#endif`,A4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D4=`uniform sampler2D t2D;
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
}`,L4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B4=`uniform float backgroundBlurriness;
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
}`,I4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U4=`#include <common>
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
}`,O4=`#if DEPTH_PACKING == 3200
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
}`,z4=`#define DISTANCE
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
}`,k4=`#define DISTANCE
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
}`,H4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V4=`uniform float scale;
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
}`,W4=`uniform vec3 diffuse;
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
}`,q4=`#include <common>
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
}`,X4=`uniform vec3 diffuse;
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
}`,$4=`#define LAMBERT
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
}`,Y4=`#define LAMBERT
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
}`,Z4=`#define MATCAP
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
}`,J4=`#define MATCAP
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
}`,K4=`#define NORMAL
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
}`,j4=`#define NORMAL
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
}`,Q4=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:D5,alphahash_pars_fragment:L5,alphamap_fragment:B5,alphamap_pars_fragment:I5,alphatest_fragment:F5,alphatest_pars_fragment:U5,aomap_fragment:O5,aomap_pars_fragment:z5,batching_pars_vertex:k5,batching_vertex:H5,begin_vertex:G5,beginnormal_vertex:V5,bsdfs:W5,iridescence_fragment:q5,bumpmap_pars_fragment:X5,clipping_planes_fragment:$5,clipping_planes_pars_fragment:Y5,clipping_planes_pars_vertex:Z5,clipping_planes_vertex:J5,color_fragment:K5,color_pars_fragment:j5,color_pars_vertex:Q5,color_vertex:tp,common:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Tp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:Mp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:xp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:_p,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Ep,lights_phong_fragment:wp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Np,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:Dp,lightprobes_pars_fragment:Lp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Up,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:qp,morphnormal_vertex:Xp,morphtarget_pars_vertex:$p,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:Jp,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Qp,normalmap_pars_fragment:t4,clearcoat_normal_fragment_begin:e4,clearcoat_normal_fragment_maps:n4,clearcoat_pars_fragment:i4,iridescence_pars_fragment:s4,opaque_fragment:r4,packing:a4,premultiplied_alpha_fragment:o4,project_vertex:l4,dithering_fragment:c4,dithering_pars_fragment:h4,roughnessmap_fragment:u4,roughnessmap_pars_fragment:d4,shadowmap_pars_fragment:f4,shadowmap_pars_vertex:p4,shadowmap_vertex:m4,shadowmask_pars_fragment:g4,skinbase_vertex:M4,skinning_pars_vertex:v4,skinning_vertex:x4,skinnormal_vertex:S4,specularmap_fragment:_4,specularmap_pars_fragment:y4,tonemapping_fragment:T4,tonemapping_pars_fragment:b4,transmission_fragment:E4,transmission_pars_fragment:w4,uv_pars_fragment:A4,uv_pars_vertex:R4,uv_vertex:N4,worldpos_vertex:C4,background_vert:P4,background_frag:D4,backgroundCube_vert:L4,backgroundCube_frag:B4,cube_vert:I4,cube_frag:F4,depth_vert:U4,depth_frag:O4,distance_vert:z4,distance_frag:k4,equirect_vert:H4,equirect_frag:G4,linedashed_vert:V4,linedashed_frag:W4,meshbasic_vert:q4,meshbasic_frag:X4,meshlambert_vert:$4,meshlambert_frag:Y4,meshmatcap_vert:Z4,meshmatcap_frag:J4,meshnormal_vert:K4,meshnormal_frag:j4,meshphong_vert:Q4,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},Pt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ni={basic:{uniforms:bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:bn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:bn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:bn([Pt.points,Pt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:bn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:bn([Pt.common,Pt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:bn([Pt.sprite,Pt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:bn([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:bn([Pt.lights,Pt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ni.physical={uniforms:bn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ql={r:0,b:0,g:0},um=new ve,Td=new ae;Td.set(-1,0,0,0,1,0,0,0,1);function dm(n,t,e,i,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=t.get(S,_)}return S}function m(v){let S=!1,_=d(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),S=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,S){let _=d(S);_&&_.isCubeTexture?(c===void 0&&(c=new we(new $r(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ks(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=pe.getTransfer(_.colorSpace)!==Ee,(h!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new we(new Fn(2,2),new ze({name:"BackgroundMaterial",uniforms:Ks(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(ql,th(n)),e.buffers.color.setClear(ql.r,ql.g,ql.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:M,dispose:p}}function fm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,L,H,D,W){let k=!1,G=f(P,D,H,L);r!==G&&(r=G,c(r.object)),k=d(P,D,H,W),k&&m(P,D,H,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(P,L,H,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,L,H,D){let W=D.wireframe===!0,k=i[L.id];k===void 0&&(k={},i[L.id]=k);let G=P.isInstancedMesh===!0?P.id:0,j=k[G];j===void 0&&(j={},k[G]=j);let $=j[H.id];$===void 0&&($={},j[H.id]=$);let tt=$[W];return tt===void 0&&(tt=u(l()),$[W]=tt),tt}function u(P){let L=[],H=[],D=[];for(let W=0;W<e;W++)L[W]=0,H[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:D,object:P,attributes:{},index:null}}function d(P,L,H,D){let W=r.attributes,k=L.attributes,G=0,j=H.getAttributes();for(let $ in j)if(j[$].location>=0){let rt=W[$],q=k[$];if(q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),rt===void 0||rt.attribute!==q||q&&rt.data!==q.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(P,L,H,D){let W={},k=L.attributes,G=0,j=H.getAttributes();for(let $ in j)if(j[$].location>=0){let rt=k[$];rt===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let q={};q.attribute=rt,rt&&rt.data&&(q.data=rt.data),W[$]=q,G++}r.attributes=W,r.attributesNum=G,r.index=D}function M(){let P=r.newAttributes;for(let L=0,H=P.length;L<H;L++)P[L]=0}function g(P){p(P,0)}function p(P,L){let H=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;H[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),W[P]!==L&&(n.vertexAttribDivisor(P,L),W[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let H=0,D=L.length;H<D;H++)L[H]!==P[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function S(P,L,H,D,W,k,G){G===!0?n.vertexAttribIPointer(P,L,H,W,k):n.vertexAttribPointer(P,L,H,D,W,k)}function _(P,L,H,D){M();let W=D.attributes,k=H.getAttributes(),G=L.defaultAttributeValues;for(let j in k){let $=k[j];if($.location>=0){let tt=W[j];if(tt===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let rt=tt.normalized,q=tt.itemSize,Y=t.get(tt);if(Y===void 0)continue;let z=Y.buffer,V=Y.type,Z=Y.bytesPerElement,ct=V===n.INT||V===n.UNSIGNED_INT||tt.gpuType===al;if(tt.isInterleavedBufferAttribute){let Q=tt.data,vt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Nt=tt.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let At=0;At<$.locationSize;At++)p($.location+At,Q.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let At=0;At<$.locationSize;At++)g($.location+At);n.bindBuffer(n.ARRAY_BUFFER,z);for(let At=0;At<$.locationSize;At++)S($.location+At,q/$.locationSize,V,rt,vt*Z,(Nt+q/$.locationSize*At)*Z,ct)}else{if(tt.isInstancedBufferAttribute){for(let Q=0;Q<$.locationSize;Q++)p($.location+Q,tt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Q=0;Q<$.locationSize;Q++)g($.location+Q);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Q=0;Q<$.locationSize;Q++)S($.location+Q,q/$.locationSize,V,rt,q*Z,q/$.locationSize*Q*Z,ct)}}else if(G!==void 0){let rt=G[j];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv($.location,rt);break;case 3:n.vertexAttrib3fv($.location,rt);break;case 4:n.vertexAttrib4fv($.location,rt);break;default:n.vertexAttrib1fv($.location,rt)}}}}v()}function y(){N();for(let P in i){let L=i[P];for(let H in L){let D=L[H];for(let W in D){let k=D[W];for(let G in k)h(k[G].object),delete k[G];delete D[W]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let H in L){let D=L[H];for(let W in D){let k=D[W];for(let G in k)h(k[G].object),delete k[G];delete D[W]}}delete i[P.id]}function x(P){for(let L in i){let H=i[L];for(let D in H){let W=H[D];if(W[P.id]===void 0)continue;let k=W[P.id];for(let G in k)h(k[G].object),delete k[G];delete W[P.id]}}}function b(P){for(let L in i){let H=i[L],D=P.isInstancedMesh===!0?P.id:0,W=H[D];if(W!==void 0){for(let k in W){let G=W[k];for(let j in G)h(G[j].object),delete G[j];delete W[k]}delete H[D],Object.keys(H).length===0&&delete i[L]}}}function N(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function pm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ke&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==$e&&x!==Cn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:y,samples:T}}function gm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new si,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,S=v*4,_=p.clippingState||null;l.value=_,_=h(m,u,S,d);for(let y=0;y!==S;++y)_[y]=e[y];p.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let p=d+M*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=d;S!==M;++S,_+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var _o=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ui});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Ce),new Kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ed=256,Mm=3,vm=20,bd=256,Ed=16,xm=3,Sm=new U,_m=new Ot,$l=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new we(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(_m));let g=new Kr(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,$u(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===ta?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),i=Math.log2(t)-Mm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ys||t.mapping===ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=Tm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ed);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-xm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function nd(n,t,e){return new _o(n,{minFilter:Ji,generateMipmaps:t,type:sn,colorSpace:ks,depthBuffer:e})}function yo(n,t,e){return new ze({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:nn,blending:ui,depthTest:!1,depthWrite:!1})}function ym(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function Tm(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function bm(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vm}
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
	`)}function id(){return yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(){return yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Em(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===il||d===sl)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new _o(m.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===il||d===sl,M=d===Ys||d===ta;if(m||M){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new $l(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new $l(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===il?u.mapping=Ys:d===sl&&(u.mapping=ta),u}function l(u){let d=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function wm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fa("WebGLRenderer: "+i+" extension not supported."),s}}}function Am(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function f(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=M!==null?M.array.length:g.array.length/3-1,S=g.count>=65535?Xa:qa,_=new S(Math.ceil(v/3)*6,1),y=_.array;if(M!==null){let x=M.array;p=M.version;for(let b=0,N=0;b<v;b+=3){let w=x[b+0],P=x[b+1],L=x[b+2];y[N++]=w,y[N++]=P,y[N++]=P,y[N++]=L,y[N++]=L,y[N++]=w}}else{p=g.version;for(let x=0,b=0;x<v;x+=3){let N=x+0,w=x+1,P=x+2;y[b++]=N,y[b++]=w,y[b++]=w,y[b++]=P,y[b++]=P,y[b++]=N}}_.version=p;let T=r.get(m);T&&t.remove(T),r.set(m,_)}function u(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Rm(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Cm(n,t,e){let i=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),M===!0&&(S=3);let _=o.attributes.position.count*S,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*y*4*f),x=new ka(T,_,y,f);x.type=Cn,x.needsUpdate=!0;let b=S*4;for(let w=0;w<f;w++){let P=g[w],L=p[w],H=v[w],D=_*y*4*w;for(let W=0;W<P.count;W++){let k=W*b;d===!0&&(s.fromBufferAttribute(P,W),T[D+k+0]=s.x,T[D+k+1]=s.y,T[D+k+2]=s.z,T[D+k+3]=0),m===!0&&(s.fromBufferAttribute(L,W),T[D+k+4]=s.x,T[D+k+5]=s.y,T[D+k+6]=s.z,T[D+k+7]=0),M===!0&&(s.fromBufferAttribute(H,W),T[D+k+8]=s.x,T[D+k+9]=s.y,T[D+k+10]=s.z,T[D+k+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Zt(_,y)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Pm(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Dm={[Ic]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Oc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function Lm(n,t,e,i,s,r){let a=new Pe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Te;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let f=new k0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,f),d=new qs(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,v=null,S=[],_=!1;this.setSize=function(y,T){a.setSize(y,T),o!==null&&o.setSize(y,T),l!==null&&l.setSize(y,T);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(y,T)}},this.setEffects=function(y){S=y,_=S.length>0&&S[0].isRenderPass===!0;let T=a.width,x=a.height;S.length>0&&o===null&&(o=new Pe(T,x,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(T,x,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new $i(T,x),r===!0&&(c.format=Ki,c.type=Zs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<S.length;N++){let w=S[N];w.setSize&&w.setSize(T,x),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(y,T){if(g||y.toneMapping===zn&&S.length===0)return!1;if(v=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return _===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=zn,!0},this.hasRenderPass=function(){return _},this.end=function(y,T){y.toneMapping=p,g=!0;let x=a,b=o;for(let N=0;N<S.length;N++){let w=S[N];w.enabled!==!1&&(w.render(y,b,x,T),w.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(m!==y.outputColorSpace||M!==y.toneMapping){m=y.outputColorSpace,M=y.toneMapping,f.defines={},pe.getTransfer(m)===Ee&&(f.defines.SRGB_TRANSFER="");let N=Dm[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(v),y.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var wd=new Tn,Ad=new $i(1,1),Rd=new Ka(1),Nd=new ka,Cd=new Ha,Pd=new Ja,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function ia(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zl(n,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function Fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function Um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function Om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),an(e,i)}}function zm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),an(e,i)}}function km(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),an(e,i)}}function Hm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function Vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function Wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function qm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function $m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function Ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function Jl(n){return n.version===0&&(n.compareFunction=Kc,n.needsUpdate=!0),n}function Zm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jl(Ad):r=wd,e.setTexture2D(t||r,s)}function Jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cd,s)}function Km(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jl(Rd):r=Pd,e.setTextureCube(t||r,s)}function jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nd,s)}function Qm(n){switch(n){case 5126:return Bm;case 35664:return Im;case 35665:return Fm;case 35666:return Um;case 35674:return Om;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Xm;case 36295:return $m;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return jm}}function t6(n,t){n.uniform1fv(this.addr,t)}function e6(n,t){let e=ia(t,this.size,2);n.uniform2fv(this.addr,e)}function n6(n,t){let e=ia(t,this.size,3);n.uniform3fv(this.addr,e)}function i6(n,t){let e=ia(t,this.size,4);n.uniform4fv(this.addr,e)}function s6(n,t){let e=ia(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function r6(n,t){let e=ia(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a6(n,t){let e=ia(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function o6(n,t){n.uniform1iv(this.addr,t)}function l6(n,t){n.uniform2iv(this.addr,t)}function c6(n,t){n.uniform3iv(this.addr,t)}function h6(n,t){n.uniform4iv(this.addr,t)}function u6(n,t){n.uniform1uiv(this.addr,t)}function d6(n,t){n.uniform2uiv(this.addr,t)}function f6(n,t){n.uniform3uiv(this.addr,t)}function p6(n,t){n.uniform4uiv(this.addr,t)}function m6(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Jl(Ad):a=wd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function g6(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cd,r[a])}function M6(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Jl(Rd):a=Pd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function v6(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function x6(n){switch(n){case 5126:return t6;case 35664:return e6;case 35665:return n6;case 35666:return i6;case 35674:return s6;case 35675:return r6;case 35676:return a6;case 5124:case 35670:return o6;case 35667:case 35671:return l6;case 35668:case 35672:return c6;case 35669:case 35673:return h6;case 5125:return u6;case 36294:return d6;case 36295:return f6;case 36296:return p6;case 35678:case 36198:case 36298:case 36306:case 35682:return m6;case 35679:case 36299:case 36307:return g6;case 35680:case 36300:case 36308:case 36293:return M6;case 36289:case 36303:case 36311:case 36292:return v6}}var uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}},dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x6(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ch=/(\w+)(\])?(\[|\.)?/g;function hd(n,t){n.seq.push(t),n.map[t.id]=t}function S6(n,t,e){let i=n.name,s=i.length;for(ch.lastIndex=0;;){let r=ch.exec(i),a=ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hd(e,c===void 0?new uh(o,n,t):new dh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new fh(o),hd(e,f)),e=f}}}var na=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);S6(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ud(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _6=37297,y6=0;function T6(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var dd=new ae;function b6(n){pe._getMatrix(dd,pe.workingColorSpace,n);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T6(n.getShaderSource(t),o)}else return r}function E6(n,t){let e=b6(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w6={[Ic]:"Linear",[Fc]:"Reinhard",[Uc]:"Cineon",[Oc]:"ACESFilmic",[kc]:"AgX",[Hc]:"Neutral",[zc]:"Custom"};function A6(n,t){let e=w6[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new U;function R6(){pe.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N6(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function C6(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P6(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function So(n){return n!==""}function pd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D6=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(n){return n.replace(D6,L6)}function L6(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ph(e)}var B6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(B6,I6)}function I6(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var F6={[Xs]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function U6(n){return F6[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O6={[ta]:"ENVMAP_MODE_REFRACTION"};function z6(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":O6[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k6={[nl]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function H6(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":k6[n.combine]||"ENVMAP_BLENDING_NONE"}function G6(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U6(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=z6(e),f=H6(e),u=N6(e),d=C6(r),m=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(So).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(So).join(`
`),g.length>0&&(g+=`
`)):(M=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),g=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?de.tonemapping_pars_fragment:"",e.toneMapping!==zn?A6("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,E6("linearToOutputTexel",e.outputColorSpace),R6(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=ph(a),a=pd(a,e),a=md(a,e),o=ph(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+M+a,S=p+g+o,_=ud(s,s.VERTEX_SHADER,v),y=ud(s,s.FRAGMENT_SHADER,S);s.attachShader(m,_),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(w){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(y)||"",D=P.trim(),W=L.trim(),k=H.trim(),G=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,y);else{let $=fd(s,_,"vertex"),tt=fd(s,y,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+$+`
`+tt)}else D!==""?ee("WebGLProgram: Program Info Log:",D):(W===""||k==="")&&(j=!1);j&&(w.diagnostics={runnable:G,programLog:D,vertexShader:{log:W,prefix:M},fragmentShader:{log:k,prefix:g}})}s.deleteShader(_),s.deleteShader(y),x=new na(s,m),b=P6(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,_6)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=y,this}var V6=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gh(t),e.set(t,i)),i}},gh=class{constructor(t){this.id=V6++,this.code=t,this.usedTimes=0}};function W6(n){return n===Ss||n===Mo||n===vo}function q6(n,t,e,i,s,r){let a=new Va,o=new mh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,N,w,P,L){let H=w.fog,D=P.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||W,k),j=u[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=tt!==void 0?tt.length:0,q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let Y,z,V,Z;if(j){let bt=Ni[j];Y=bt.vertexShader,z=bt.fragmentShader}else{Y=x.vertexShader,z=x.fragmentShader;let bt=o.getVertexShaderStage(x),fe=o.getFragmentShaderStage(x);o.update(x,bt,fe),V=bt.id,Z=fe.id}let ct=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),vt=P.isInstancedMesh===!0,Nt=P.isBatchedMesh===!0,At=!!x.map,yt=!!x.matcap,Bt=!!G,Tt=Bt&&G.isPMREMTexture===!0,Wt=!!x.aoMap,$t=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,Vt=!!x.normalMap,Lt=!!x.displacementMap,zt=!!x.emissiveMap,qt=!!x.metalnessMap,jt=!!x.roughnessMap,Jt=x.anisotropy>0,B=x.clearcoat>0,ne=x.diffuseRoughness>0,te=x.dispersion>0,Yt=x.retroreflectivity>0,ft=x.iridescence>0,le=x.sheen>0,It=x.transmission>0,Ht=Jt&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,X=B&&!!x.clearcoatRoughnessMap,ut=ne&&!!x.diffuseRoughnessMap,lt=ft&&!!x.iridescenceMap,dt=ft&&!!x.iridescenceThicknessMap,gt=le&&!!x.sheenColorMap,it=le&&!!x.sheenRoughnessMap,st=!!x.specularMap,pt=!!x.specularColorMap,I=!!x.specularIntensityMap,at=It&&!!x.transmissionMap,nt=It&&!!x.thicknessMap,_t=!!x.gradientMap,xt=!!x.alphaMap,Mt=x.alphaTest>0,Dt=!!x.alphaHash,Qt=!!x.extensions,mt=zn;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(mt=n.toneMapping);let ot=Tt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Kt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:z,defines:x.defines,customVertexShaderID:V,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Nt,batchingColor:Nt&&P._colorsTexture!==null,instancing:vt,instancingColor:vt&&P.instanceColor!==null,instancingMorph:vt&&P.morphTexture!==null,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:yt,envMap:Bt,envMapMode:Bt&&G.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?ot.length-1:null,envMapSize:Tt?ot[0].width:null,aoMap:Wt,lightMap:$t,bumpMap:Xt,normalMap:Vt,displacementMap:Lt,emissiveMap:zt,normalMapObjectSpace:Vt&&x.normalMapType===Fu,normalMapTangentSpace:Vt&&x.normalMapType===Vl,packedNormalMap:Vt&&x.normalMapType===Vl&&W6(x.normalMap.format),metalnessMap:qt,roughnessMap:jt,anisotropy:Jt,anisotropyMap:Ht,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:ne,diffuseRoughnessMap:ut,dispersion:te,retroreflection:Yt,iridescence:ft,iridescenceMap:lt,iridescenceThicknessMap:dt,sheen:le,sheenColorMap:gt,sheenRoughnessMap:it,specularMap:st,specularColorMap:pt,specularIntensityMap:I,transmission:It,transmissionMap:at,thicknessMap:nt,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Qr&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:Mt,alphaHash:Dt,combine:x.combine,mapUv:At&&d(x.map.channel),aoMapUv:Wt&&d(x.aoMap.channel),lightMapUv:$t&&d(x.lightMap.channel),bumpMapUv:Xt&&d(x.bumpMap.channel),normalMapUv:Vt&&d(x.normalMap.channel),displacementMapUv:Lt&&d(x.displacementMap.channel),emissiveMapUv:zt&&d(x.emissiveMap.channel),metalnessMapUv:qt&&d(x.metalnessMap.channel),roughnessMapUv:jt&&d(x.roughnessMap.channel),anisotropyMapUv:Ht&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:st&&d(x.specularMap.channel),specularColorMapUv:pt&&d(x.specularColorMap.channel),specularIntensityMapUv:I&&d(x.specularIntensityMap.channel),transmissionMapUv:at&&d(x.transmissionMap.channel),thicknessMapUv:nt&&d(x.thicknessMap.channel),alphaMapUv:xt&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Vt||Jt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(At||xt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===On,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function M(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],N;if(b){let w=Ni[b];N=ju.clone(w.uniforms)}else N=x.uniforms;return N}function S(x,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new G6(n,b,x,s),c.push(N),h.set(b,N)),N}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:T}}function X6(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $6(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,M,g,p){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function l(u,d,m,M,g,p,v){v.reversedDepth===!0&&(g=-g);let S=o(u,d,m,M,g,p);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(u,d,m,M,g,p){let v=o(u,d,m,M,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||$6),i.length>1&&i.sort(d||vd),s.length>1&&s.sort(d||vd)}function f(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Y6(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new xd,n.set(i,[a])):s>=r.length?(a=new xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Z6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function J6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var K6=0;function j6(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Q6(n){let t=new Z6,e=J6(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new ve,a=new ve;function o(c){let h=0,f=0,u=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,m=0,M=0,g=0,p=0,v=0,S=0,_=0,y=0,T=0,x=0,b=0,N=0,w=0;c.sort(j6);for(let L=0,H=c.length;L<H;L++){let D=c[L],W=D.color,k=D.intensity,G=D.distance,j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ss?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=W.r*k,f+=W.g*k,u+=W.b*k;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],k);w++}else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[m]=rt,i.sunShadowMap[m]=j;let q=tt.getViewportCount();for(let Y=0;Y<q;Y++)i.sunShadowMatrix[M+Y]=tt.getMatrix(Y),i.sunShadowCascade[M+Y]=tt._cascadeData[Y];M+=q,m++}i.sun[d]=$,d++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.directionalShadow[g]=rt,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=D.shadow.matrix,y++}i.directional[g]=$,g++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(W).multiplyScalar(k),$.distance=G,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[v]=$;let tt=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,tt.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[v]=tt.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.spotShadow[v]=rt,i.spotShadowMap[v]=j,x++}v++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(W).multiplyScalar(k),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=$,S++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,i.pointShadow[p]=rt,i.pointShadowMap[p]=j,i.pointShadowMatrix[p]=D.shadow.matrix,T++}i.point[p]=$,p++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(k),$.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[_]=$,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==y||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=w,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=y,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=w,i.version=K6++)}function l(c,h){let f=0,u=0,d=0,m=0,M=0,g=0,p=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let _=c[v];if(_.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let y=i.rectArea[M];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Sd(n){let t=new Q6(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t8(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Sd(n),t.set(s,[o])):r>=a.length?(o=new Sd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var e8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n8=`uniform sampler2D shadow_pass;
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
}`,i8=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],s8=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],_d=new ve,xo=new U,hh=new U;function r8(n,t,e){let i=new ps,s=new Zt,r=new Zt,a=new Ne,o=new H0,l=new G0,c={},h=e.maxTextureSize,f={[hi]:nn,[nn]:hi,[On]:On},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:e8,fragmentShader:n8}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Te;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new we(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let p=this.type;this.render=function(T,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Mu&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let N=n.getRenderTarget(),w=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ui),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let H=p!==this.type;H&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=T.length;D<W;D++){let k=T[D],G=k.shadow;if(G===void 0){ee("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===jr){if(k.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pe(s.x,s.y,{format:Ss,type:sn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new $i(s.x,s.y,Cn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Xi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe}else k.isPointLight?(G.map=new _o(s.x),G.map.depthTexture=new Ka(s.x,di)):(G.map=new Pe(s.x,s.y),G.map.depthTexture=new $i(s.x,s.y,di)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Xi,this.type===Xs?(G.map.depthTexture.compareFunction=$?Jc:Zc,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,b);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let q=0;q<tt;q++){let Y=G.getCamera(q);if(k.isPointLight){let z=G.camera,V=G.matrix,Z=k.distance||z.far;Z!==z.far&&(z.far=Z,z.updateProjectionMatrix()),xo.setFromMatrixPosition(k.matrixWorld),z.position.copy(xo),hh.copy(z.position),hh.add(i8[q]),z.up.copy(s8[q]),z.lookAt(hh),z.updateMatrixWorld(),V.makeTranslation(-xo.x,-xo.y,-xo.z),_d.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(_d,z.coordinateSystem,z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,q),n.clear();else{q===0&&(n.setRenderTarget(G.map),n.clear());let z=G.getViewport(q);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(a)}i=G.getFrustum(q),_(x,b,Y,k,rt,this.type)}G.isPointLightShadow!==!0&&this.type===jr&&v(G,b),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(N,w,P)};function v(T,x){let b=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Pe(s.x,s.y,{format:Ss,type:sn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,d,M,null)}function S(T,x,b,N){let w=null,P=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)w=P;else if(w=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=w.uuid,H=x.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let W=D[H];W===void 0&&(W=w.clone(),D[H]=W,x.addEventListener("dispose",y)),w=W}if(w.visible=x.visible,w.wireframe=x.wireframe,N===jr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=b}return w}function _(T,x,b,N,w,P){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===jr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let D=t.update(T),W=T.material;if(Array.isArray(W)){let k=D.groups;for(let G=0,j=k.length;G<j;G++){let $=k[G],tt=W[$.materialIndex];if(tt&&tt.visible){let rt=S(T,tt,N,P);T.onBeforeShadow(n,T,x,b,D,rt,$),n.renderBufferDirect(b,null,D,rt,T,$),T.onAfterShadow(n,T,x,b,D,rt,$)}}}else if(W.visible){let k=S(T,W,N,P);T.onBeforeShadow(n,T,x,b,D,k,null),n.renderBufferDirect(b,null,D,k,T,null),T.onAfterShadow(n,T,x,b,D,k,null)}}let H=T.children;for(let D=0,W=H.length;D<W;D++)_(H[D],x,b,N,w,P)}function y(T){T.target.removeEventListener("dispose",y);for(let b in c){let N=c[b],w=T.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function a8(n,t){function e(){let I=!1,at=new Ne,nt=null,_t=new Ne(0,0,0,0);return{setMask:function(xt){nt!==xt&&!I&&(n.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){I=xt},setClear:function(xt,Mt,Dt,Qt,mt){mt===!0&&(xt*=Qt,Mt*=Qt,Dt*=Qt),at.set(xt,Mt,Dt,Qt),_t.equals(at)===!1&&(n.clearColor(xt,Mt,Dt,Qt),_t.copy(at))},reset:function(){I=!1,nt=null,_t.set(-1,0,0,0)}}}function i(){let I=!1,at=!1,nt=null,_t=null,xt=null;return{setReversed:function(Mt){if(at!==Mt){let Dt=t.get("EXT_clip_control");Mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),at=Mt;let Qt=xt;xt=null,this.setClear(Qt)}},getReversed:function(){return at},setTest:function(Mt){Mt?Q(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!I&&(n.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(at&&(Mt=Xu[Mt]),_t!==Mt){switch(Mt){case b0:n.depthFunc(n.NEVER);break;case E0:n.depthFunc(n.ALWAYS);break;case w0:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case A0:n.depthFunc(n.EQUAL);break;case R0:n.depthFunc(n.GEQUAL);break;case N0:n.depthFunc(n.GREATER);break;case C0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,at&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){I=!1,nt=null,_t=null,xt=null,at=!1}}}function s(){let I=!1,at=null,nt=null,_t=null,xt=null,Mt=null,Dt=null,Qt=null,mt=null;return{setTest:function(ot){I||(ot?Q(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(ot){at!==ot&&!I&&(n.stencilMask(ot),at=ot)},setFunc:function(ot,Kt,bt){(nt!==ot||_t!==Kt||xt!==bt)&&(n.stencilFunc(ot,Kt,bt),nt=ot,_t=Kt,xt=bt)},setOp:function(ot,Kt,bt){(Mt!==ot||Dt!==Kt||Qt!==bt)&&(n.stencilOp(ot,Kt,bt),Mt=ot,Dt=Kt,Qt=bt)},setLocked:function(ot){I=ot},setClear:function(ot){mt!==ot&&(n.clearStencil(ot),mt=ot)},reset:function(){I=!1,at=null,nt=null,_t=null,xt=null,Mt=null,Dt=null,Qt=null,mt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],M=null,g=!1,p=null,v=null,S=null,_=null,y=null,T=null,x=null,b=new Ot(0,0,0),N=0,w=!1,P=null,L=null,H=null,D=null,W=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),G=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=j>=2);let tt=null,rt={},q=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),z=new Ne().fromArray(q),V=new Ne().fromArray(Y);function Z(I,at,nt,_t){let xt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(I,Mt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<nt;Dt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(at+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return Mt}let ct={};ct[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Fr),Xt(!1),Vt(Pc),Q(n.CULL_FACE),Wt(ui);function Q(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function vt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Nt(I,at){return u[I]!==at?(n.bindFramebuffer(I,at),u[I]=at,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function At(I,at){let nt=m,_t=!1;if(I){nt=d.get(at),nt===void 0&&(nt=[],d.set(at,nt));let xt=I.textures;if(nt.length!==xt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Dt=xt.length;Mt<Dt;Mt++)nt[Mt]=n.COLOR_ATTACHMENT0+Mt;nt.length=xt.length,_t=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(nt)}function yt(I){return M!==I?(n.useProgram(I),M=I,!0):!1}let Bt={[$s]:n.FUNC_ADD,[vu]:n.FUNC_SUBTRACT,[xu]:n.FUNC_REVERSE_SUBTRACT};Bt[Su]=n.MIN,Bt[_u]=n.MAX;let Tt={[yu]:n.ZERO,[Zi]:n.ONE,[Tu]:n.SRC_COLOR,[Bc]:n.SRC_ALPHA,[Nu]:n.SRC_ALPHA_SATURATE,[Au]:n.DST_COLOR,[Eu]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[xs]:n.ONE_MINUS_SRC_ALPHA,[Ru]:n.ONE_MINUS_DST_COLOR,[wu]:n.ONE_MINUS_DST_ALPHA,[Cu]:n.CONSTANT_COLOR,[Pu]:n.ONE_MINUS_CONSTANT_COLOR,[co]:n.CONSTANT_ALPHA,[ho]:n.ONE_MINUS_CONSTANT_ALPHA};function Wt(I,at,nt,_t,xt,Mt,Dt,Qt,mt,ot){if(I===ui){g===!0&&(vt(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),I!==Yi){if(I!==p||ot!==w){if((v!==$s||y!==$s)&&(n.blendEquation(n.FUNC_ADD),v=$s,y=$s),ot)switch(I){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",I);break}else switch(I){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",I);break}S=null,_=null,T=null,x=null,b.set(0,0,0),N=0,p=I,w=ot}return}xt=xt||at,Mt=Mt||nt,Dt=Dt||_t,(at!==v||xt!==y)&&(n.blendEquationSeparate(Bt[at],Bt[xt]),v=at,y=xt),(nt!==S||_t!==_||Mt!==T||Dt!==x)&&(n.blendFuncSeparate(Tt[nt],Tt[_t],Tt[Mt],Tt[Dt]),S=nt,_=_t,T=Mt,x=Dt),(Qt.equals(b)===!1||mt!==N)&&(n.blendColor(Qt.r,Qt.g,Qt.b,mt),b.copy(Qt),N=mt),p=I,w=!1}function $t(I,at){I.side===On?vt(n.CULL_FACE):Q(n.CULL_FACE);let nt=I.side===nn;at&&(nt=!nt),Xt(nt),I.blending===Qr&&I.transparent===!1?Wt(ui):Wt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let _t=I.stencilWrite;o.setTest(_t),_t&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function Vt(I){I!==mu?(Q(n.CULL_FACE),I!==L&&(I===Pc?n.cullFace(n.BACK):I===gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),L=I}function Lt(I){I!==H&&(G&&n.lineWidth(I),H=I)}function zt(I,at,nt){I?(Q(n.POLYGON_OFFSET_FILL),(D!==at||W!==nt)&&(D=at,W=nt,a.getReversed()&&(at=-at,nt=-nt),n.polygonOffset(at,nt))):vt(n.POLYGON_OFFSET_FILL)}function qt(I){I?Q(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function jt(I){I===void 0&&(I=n.TEXTURE0+k-1),tt!==I&&(n.activeTexture(I),tt=I)}function Jt(I,at,nt){nt===void 0&&(tt===null?nt=n.TEXTURE0+k-1:nt=tt);let _t=rt[nt];_t===void 0&&(_t={type:void 0,texture:void 0},rt[nt]=_t),(_t.type!==I||_t.texture!==at)&&(tt!==nt&&(n.activeTexture(nt),tt=nt),n.bindTexture(I,at||ct[I]),_t.type=I,_t.texture=at)}function B(){let I=rt[tt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ne(){try{n.compressedTexImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function Yt(){try{n.texSubImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function ft(){try{n.texSubImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function Ht(){try{n.texStorage2D(...arguments)}catch(I){re("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){re("WebGLState:",I)}}function E(){try{n.texImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function X(){try{n.texImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function ut(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function lt(I,at){f[I]!==at&&(n.pixelStorei(I,at),f[I]=at)}function dt(I){z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),z.copy(I))}function gt(I){V.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),V.copy(I))}function it(I,at){let nt=c.get(at);nt===void 0&&(nt=new WeakMap,c.set(at,nt));let _t=nt.get(I);_t===void 0&&(_t=n.getUniformBlockIndex(at,I.name),n.uniformBlockBinding(at,_t,_t),nt.set(I,_t))}function st(I,at,nt){let xt=c.get(at).get(I);l[xt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,rt={},u={},l={},d=new WeakMap,m=[],M=null,g=!1,p=null,v=null,S=null,_=null,y=null,T=null,x=null,b=new Ot(0,0,0),N=0,w=!1,P=null,L=null,H=null,D=null,W=null,z.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:vt,bindFramebuffer:Nt,drawBuffers:At,useProgram:yt,setBlending:Wt,setMaterial:$t,setFlipSided:Xt,setCullFace:Vt,setLineWidth:Lt,setPolygonOffset:zt,setScissorTest:qt,activeTexture:jt,bindTexture:Jt,unbindTexture:B,compressedTexImage2D:ne,compressedTexImage3D:te,texImage2D:E,texImage3D:X,pixelStorei:lt,getParameter:ut,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:Ht,texStorage3D:C,texSubImage2D:Yt,texSubImage3D:ft,compressedTexSubImage2D:le,compressedTexSubImage3D:It,scissor:dt,viewport:gt,reset:pt}}function o8(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return g?new OffscreenCanvas(C,E):Or("canvas")}function v(C,E,X){let ut=1,lt=Ht(C);if((lt.width>X||lt.height>X)&&(ut=X/Math.max(lt.width,lt.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(ut*lt.width),gt=Math.floor(ut*lt.height);u===void 0&&(u=p(dt,gt));let it=E?p(dt,gt):u;return it.width=dt,it.height=gt,it.getContext("2d").drawImage(C,0,0,dt,gt),ee("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+dt+"x"+gt+")."),it}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function S(C){return C.generateMipmaps}function _(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,E,X,ut,lt,dt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;ut&&(gt=t.get("EXT_texture_norm16"),gt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=E;if(E===n.RED&&(X===n.FLOAT&&(it=n.R32F),X===n.HALF_FLOAT&&(it=n.R16F),X===n.UNSIGNED_BYTE&&(it=n.R8),X===n.UNSIGNED_SHORT&&gt&&(it=gt.R16_EXT),X===n.SHORT&&gt&&(it=gt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.R8UI),X===n.UNSIGNED_SHORT&&(it=n.R16UI),X===n.UNSIGNED_INT&&(it=n.R32UI),X===n.BYTE&&(it=n.R8I),X===n.SHORT&&(it=n.R16I),X===n.INT&&(it=n.R32I)),E===n.RG&&(X===n.FLOAT&&(it=n.RG32F),X===n.HALF_FLOAT&&(it=n.RG16F),X===n.UNSIGNED_BYTE&&(it=n.RG8),X===n.UNSIGNED_SHORT&&gt&&(it=gt.RG16_EXT),X===n.SHORT&&gt&&(it=gt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RG8UI),X===n.UNSIGNED_SHORT&&(it=n.RG16UI),X===n.UNSIGNED_INT&&(it=n.RG32UI),X===n.BYTE&&(it=n.RG8I),X===n.SHORT&&(it=n.RG16I),X===n.INT&&(it=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGB8UI),X===n.UNSIGNED_SHORT&&(it=n.RGB16UI),X===n.UNSIGNED_INT&&(it=n.RGB32UI),X===n.BYTE&&(it=n.RGB8I),X===n.SHORT&&(it=n.RGB16I),X===n.INT&&(it=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),X===n.UNSIGNED_INT&&(it=n.RGBA32UI),X===n.BYTE&&(it=n.RGBA8I),X===n.SHORT&&(it=n.RGBA16I),X===n.INT&&(it=n.RGBA32I)),E===n.RGB&&(X===n.UNSIGNED_SHORT&&gt&&(it=gt.RGB16_EXT),X===n.SHORT&&gt&&(it=gt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),E===n.RGBA){let st=dt?Oa:pe.getTransfer(lt);X===n.FLOAT&&(it=n.RGBA32F),X===n.HALF_FLOAT&&(it=n.RGBA16F),X===n.UNSIGNED_BYTE&&(it=st===Ee?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&gt&&(it=gt.RGBA16_EXT),X===n.SHORT&&gt&&(it=gt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(C,E){let X;return C?E===null||E===di||E===Zs?X=n.DEPTH24_STENCIL8:E===Cn?X=n.DEPTH32F_STENCIL8:E===ea&&(X=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===di||E===Zs?X=n.DEPTH_COMPONENT24:E===Cn?X=n.DEPTH_COMPONENT32F:E===ea&&(X=n.DEPTH_COMPONENT16),X}function b(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fe&&C.minFilter!==Ce?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function N(C){let E=new WeakRef(C);i.get(C).__ref=E,m.add(E),M.register(C,E,E)}function w(C){let E=i.get(C).__ref;E!==void 0&&(m.delete(E),M.unregister(E))}function P(C){H(C.target)}function L(C){D(C.target)}function H(C){C.removeEventListener("dispose",P),w(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",L),w(C),j(C)}function W(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):H(E))}m.clear(),f.clear()}function k(C){let E=i.get(C);if(E.__webglInit===void 0)return;let X=C.source,ut=d.get(X);if(ut){let lt=ut[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&G(C),Object.keys(ut).length===0&&d.delete(X)}i.remove(C)}function G(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let X=C.source,ut=d.get(X);delete ut[E.__cacheKey],a.memory.textures--}function j(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&H(X),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let dt=0;dt<E.__webglFramebuffer[lt].length;dt++)n.deleteFramebuffer(E.__webglFramebuffer[lt][dt]);else n.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[lt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ut=C.textures;for(let lt=0,dt=ut.length;lt<dt;lt++){let gt=i.get(ut[lt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(ut[lt])}i.remove(C)}let $=0;function tt(){$=0}function rt(){return $}function q(C){$=C}function Y(){let C=$;return C>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function V(C,E){let X=i.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ut=C.image;if(ut===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(X,C,E);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function Z(C,E){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){$t(X,C,E);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function ct(C,E){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){$t(X,C,E);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function Q(C,E){let X=i.get(C);if(C.version>0&&X.__version!==C.version){Xt(X,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}let vt={[zs]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[P0]:n.MIRRORED_REPEAT},Nt={[Fe]:n.NEAREST,[Bu]:n.NEAREST_MIPMAP_NEAREST,[uo]:n.NEAREST_MIPMAP_LINEAR,[Ce]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},At={[Ou]:n.NEVER,[Kc]:n.ALWAYS,[zu]:n.LESS,[Zc]:n.LEQUAL,[ku]:n.EQUAL,[Jc]:n.GEQUAL,[Hu]:n.GREATER,[Gu]:n.NOTEQUAL};function yt(C,E){if(E.type===Cn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ce||E.magFilter===rl||E.magFilter===uo||E.magFilter===Ji||E.minFilter===Ce||E.minFilter===rl||E.minFilter===uo||E.minFilter===Ji)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,vt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,vt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,vt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Nt[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Nt[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,At[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fe||E.minFilter!==uo&&E.minFilter!==Ji||E.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Bt(C,E){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),N(E));let ut=E.source,lt=d.get(ut);lt===void 0&&(lt={},d.set(ut,lt));let dt=z(E);if(dt!==C.__cacheKey){lt[dt]===void 0&&(lt[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),lt[dt].usedTimes++;let gt=lt[C.__cacheKey];gt!==void 0&&(lt[C.__cacheKey].usedTimes--,gt.usedTimes===0&&G(E)),C.__cacheKey=dt,C.__webglTexture=lt[dt].texture}return X}function Tt(C,E,X){return Math.floor(Math.floor(C/X)/E)}function Wt(C,E,X,ut){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,X,ut,E.data);else{dt.sort((I,at)=>I.start-at.start);let gt=0;for(let I=1;I<dt.length;I++){let at=dt[gt],nt=dt[I],_t=at.start+at.count,xt=Tt(nt.start,E.width,4),Mt=Tt(at.start,E.width,4);nt.start<=_t+1&&xt===Mt&&Tt(nt.start+nt.count-1,E.width,4)===xt?at.count=Math.max(at.count,nt.start+nt.count-at.start):(++gt,dt[gt]=nt)}dt.length=gt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let I=0,at=dt.length;I<at;I++){let nt=dt[I],_t=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),Mt=_t%E.width,Dt=Math.floor(_t/E.width),Qt=xt,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Dt,Qt,mt,X,ut,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function $t(C,E,X){let ut=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=n.TEXTURE_3D);let lt=Bt(C,E),dt=E.source;e.bindTexture(ut,C.__webglTexture,n.TEXTURE0+X);let gt=i.get(dt);if(dt.version!==gt.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let mt=pe.getPrimaries(pe.workingColorSpace),ot=E.colorSpace===fi?null:pe.getPrimaries(E.colorSpace),Kt=E.colorSpace===fi||mt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let st=v(E.image,!1,s.maxTextureSize);st=It(E,st);let pt=r.convert(E.format,E.colorSpace),I=r.convert(E.type),at=T(E.internalFormat,pt,I,E.normalized,E.colorSpace,E.isVideoTexture);yt(ut,E);let nt,_t=E.mipmaps,xt=E.isVideoTexture!==!0,Mt=gt.__version===void 0||lt===!0,Dt=dt.dataReady,Qt=b(E,st);if(E.isDepthTexture)at=x(E.format===Ki,E.type),Mt&&(xt?e.texStorage2D(n.TEXTURE_2D,1,at,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,at,st.width,st.height,0,pt,I,null));else if(E.isDataTexture)if(_t.length>0){xt&&Mt&&e.texStorage2D(n.TEXTURE_2D,Qt,at,_t[0].width,_t[0].height);for(let mt=0,ot=_t.length;mt<ot;mt++)nt=_t[mt],xt?Dt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,nt.width,nt.height,pt,I,nt.data):e.texImage2D(n.TEXTURE_2D,mt,at,nt.width,nt.height,0,pt,I,nt.data);E.generateMipmaps=!1}else xt?(Mt&&e.texStorage2D(n.TEXTURE_2D,Qt,at,st.width,st.height),Dt&&Wt(E,st,pt,I)):e.texImage2D(n.TEXTURE_2D,0,at,st.width,st.height,0,pt,I,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,at,_t[0].width,_t[0].height,st.depth);for(let mt=0,ot=_t.length;mt<ot;mt++)if(nt=_t[mt],E.format!==ke)if(pt!==null)if(xt){if(Dt)if(E.layerUpdates.size>0){let Kt=ih(nt.width,nt.height,E.format,E.type);for(let bt of E.layerUpdates){let fe=nt.data.subarray(bt*Kt/nt.data.BYTES_PER_ELEMENT,(bt+1)*Kt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,bt,nt.width,nt.height,1,pt,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,st.depth,pt,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,at,nt.width,nt.height,st.depth,0,nt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,st.depth,pt,I,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,at,nt.width,nt.height,st.depth,0,pt,I,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{xt&&Mt&&e.texStorage2D(n.TEXTURE_2D,Qt,at,_t[0].width,_t[0].height);for(let mt=0,ot=_t.length;mt<ot;mt++)nt=_t[mt],E.format!==ke?pt!==null?xt?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,nt.width,nt.height,pt,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,at,nt.width,nt.height,0,nt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Dt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,nt.width,nt.height,pt,I,nt.data):e.texImage2D(n.TEXTURE_2D,mt,at,nt.width,nt.height,0,pt,I,nt.data)}else if(E.isDataArrayTexture)if(xt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,at,st.width,st.height,st.depth),Dt)if(E.layerUpdates.size>0){let mt=ih(st.width,st.height,E.format,E.type);for(let ot of E.layerUpdates){let Kt=st.data.subarray(ot*mt/st.data.BYTES_PER_ELEMENT,(ot+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,st.width,st.height,1,pt,I,Kt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,I,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,at,st.width,st.height,st.depth,0,pt,I,st.data);else if(E.isData3DTexture)xt?(Mt&&e.texStorage3D(n.TEXTURE_3D,Qt,at,st.width,st.height,st.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,I,st.data)):e.texImage3D(n.TEXTURE_3D,0,at,st.width,st.height,st.depth,0,pt,I,st.data);else if(E.isFramebufferTexture){if(Mt)if(xt)e.texStorage2D(n.TEXTURE_2D,Qt,at,st.width,st.height);else{let mt=st.width,ot=st.height;for(let Kt=0;Kt<Qt;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,at,mt,ot,0,pt,I,null),mt>>=1,ot>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),st.parentNode!==mt){mt.appendChild(st),f.add(E),mt.onpaint=ot=>{let Kt=ot.changedElements;for(let bt of f)Kt.includes(bt.image)&&(bt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let Kt=n.RGBA,bt=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Kt,bt,fe,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(xt&&Mt){let mt=Ht(_t[0]);e.texStorage2D(n.TEXTURE_2D,Qt,at,mt.width,mt.height)}for(let mt=0,ot=_t.length;mt<ot;mt++)nt=_t[mt],xt?Dt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,pt,I,nt):e.texImage2D(n.TEXTURE_2D,mt,at,pt,I,nt);E.generateMipmaps=!1}else if(xt){if(Mt){let mt=Ht(st);e.texStorage2D(n.TEXTURE_2D,Qt,at,mt.width,mt.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,I,st)}else e.texImage2D(n.TEXTURE_2D,0,at,pt,I,st);S(E)&&E.mipmapsAutoUpdate===!0&&_(ut),gt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Xt(C,E,X){if(E.image.length!==6)return;let ut=Bt(C,E),lt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let dt=i.get(lt);if(lt.version!==dt.__version||ut===!0){e.activeTexture(n.TEXTURE0+X);let gt=pe.getPrimaries(pe.workingColorSpace),it=E.colorSpace===fi?null:pe.getPrimaries(E.colorSpace),st=E.colorSpace===fi||gt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,I=E.image[0]&&E.image[0].isDataTexture,at=[];for(let bt=0;bt<6;bt++)!pt&&!I?at[bt]=v(E.image[bt],!0,s.maxCubemapSize):at[bt]=I?E.image[bt].image:E.image[bt],at[bt]=It(E,at[bt]);let nt=at[0],_t=r.convert(E.format,E.colorSpace),xt=r.convert(E.type),Mt=T(E.internalFormat,_t,xt,E.normalized,E.colorSpace),Dt=E.isVideoTexture!==!0,Qt=dt.__version===void 0||ut===!0,mt=lt.dataReady,ot=b(E,nt);yt(n.TEXTURE_CUBE_MAP,E);let Kt;if(E.isDepthTexture){if(Mt=x(E.format===Ki,E.type),Qt)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,nt.width,nt.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,nt.width,nt.height,0,_t,xt,null)}else if(pt){Dt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Mt,nt.width,nt.height);for(let bt=0;bt<6;bt++){Kt=at[bt].mipmaps;for(let fe=0;fe<Kt.length;fe++){let ie=Kt[fe];E.format!==ke?_t!==null?Dt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,ie.width,ie.height,_t,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,Mt,ie.width,ie.height,0,ie.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,ie.width,ie.height,_t,xt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,Mt,ie.width,ie.height,0,_t,xt,ie.data)}}}else{if(Kt=E.mipmaps,Dt&&Qt){Kt.length>0&&ot++;let bt=Ht(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Mt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(I){Dt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,at[bt].width,at[bt].height,_t,xt,at[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,at[bt].width,at[bt].height,0,_t,xt,at[bt].data);for(let fe=0;fe<Kt.length;fe++){let wn=Kt[fe].image[bt].image;Dt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,wn.width,wn.height,_t,xt,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,Mt,wn.width,wn.height,0,_t,xt,wn.data)}}else{Dt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,_t,xt,at[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,_t,xt,at[bt]);for(let fe=0;fe<Kt.length;fe++){let ie=Kt[fe];Dt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,_t,xt,ie.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,Mt,_t,xt,ie.image[bt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Vt(C,E,X,ut,lt,dt){let gt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),st=T(X.internalFormat,gt,it,X.normalized,X.colorSpace),pt=i.get(E),I=i.get(X);if(I.__renderTarget=E,!pt.__hasExternalTextures){let at=Math.max(1,E.width>>dt),nt=Math.max(1,E.height>>dt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,dt,st,at,nt,E.depth,0,gt,it,null):e.texImage2D(lt,dt,st,at,nt,0,gt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ft(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,lt,I.__webglTexture,0,Yt(E)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,lt,I.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(C,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ut=E.depthTexture,lt=ut&&ut.isDepthTexture?ut.type:null,dt=x(E.stencilBuffer,lt),gt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(E),dt,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(E),dt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,dt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,C)}else{let ut=E.textures;for(let lt=0;lt<ut.length;lt++){let dt=ut[lt],gt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),st=T(dt.internalFormat,gt,it,dt.normalized,dt.colorSpace);ft(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(E),st,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(E),st,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,st,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(C,E,X){let ut=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(E.depthTexture);lt.__renderTarget=E;let dt=ut?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||dt.width!==E.width||dt.height!==E.height)&&(dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0),ut?Q(E.depthTexture,0):V(E.depthTexture,0);let gt=lt.__webglTexture,it=Yt(E),st=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pt=E.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xi)ft(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,st,gt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,pt,st,gt,0);else if(E.depthTexture.format===Ki)ft(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,st,gt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,pt,st,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(C){let E=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",lt)};ut.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=ut}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)zt(E.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?zt(E.__webglFramebuffer[0],C,0):zt(E.__webglFramebuffer,C,0);else if(X){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=n.createRenderbuffer(),Lt(E.__webglDepthbuffer[ut],C,!1);else{let lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Lt(E.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(C,E,X){let ut=i.get(C);E!==void 0&&Vt(ut.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&qt(C)}function Jt(C){let E=C.texture,X=i.get(C),ut=i.get(E);C.addEventListener("dispose",L),N(C);let lt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,gt=lt.length>1;if(gt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=E.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(E.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let st=0;st<E.mipmaps.length;st++)X.__webglFramebuffer[it][st]=n.createFramebuffer()}else X.__webglFramebuffer[it]=n.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<E.mipmaps.length;it++)X.__webglFramebuffer[it]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(gt)for(let it=0,st=lt.length;it<st;it++){let pt=i.get(lt[it]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let st=lt[it];X.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let pt=r.convert(st.format,st.colorSpace),I=r.convert(st.type),at=T(st.internalFormat,pt,I,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),nt=Yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,at,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,X.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),yt(n.TEXTURE_CUBE_MAP,E);for(let it=0;it<6;it++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Vt(X.__webglFramebuffer[it][st],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Vt(X.__webglFramebuffer[it],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);S(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let it=0,st=lt.length;it<st;it++){let pt=lt[it],I=i.get(pt),at=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,I.__webglTexture),yt(at,pt),Vt(X.__webglFramebuffer,C,pt,n.COLOR_ATTACHMENT0+it,at,0),S(pt)&&_(at)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),yt(it,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Vt(X.__webglFramebuffer[st],C,E,n.COLOR_ATTACHMENT0,it,st);else Vt(X.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,it,0);S(E)?_(it):E.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&qt(C)}function B(C){let E=C.textures;for(let X=0,ut=E.length;X<ut;X++){let lt=E[X];if(S(lt)&&lt.mipmapsAutoUpdate===!0){let dt=y(C),gt=i.get(lt).__webglTexture;e.bindTexture(dt,gt),_(dt),e.unbindTexture()}}}let ne=[];function te(C){if(C.samples>0){if(ft(C)===!1){let E=C.textures,X=C.width,ut=C.height,lt=n.COLOR_BUFFER_BIT,dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(C),it=E.length>1;if(it)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let I=i.get(E[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,X,ut,0,0,X,ut,lt,n.NEAREST),l===!0&&(ne.length=0,ne.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ne.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let I=i.get(E[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Yt(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function It(C,E){let X=C.colorSpace,ut=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==ks&&X!==fi&&(pe.getTransfer(X)===Ee?(ut!==ke||lt!==$e)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",X)),E}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=q,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=ct,this.setTextureCube=Q,this.rebindTextures=jt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=ft,this.dispose=W}function l8(n,t){function e(i,s=fi){let r,a=pe.getTransfer(s);if(i===$e)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vc)return n.BYTE;if(i===Wc)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===sn)return n.HALF_FLOAT;if(i===$c)return n.ALPHA;if(i===Yc)return n.RGB;if(i===ke)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===cl)return n.RED;if(i===hl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===ul)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===fo||i===po||i===mo||i===go)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===vl||i===xl||i===Sl||i===_l||i===Mo||i===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===vl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sl)return r.COMPRESSED_R11_EAC;if(i===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===bl||i===El||i===wl||i===Al||i===Rl||i===Nl||i===Cl||i===Pl||i===Dl||i===Ll||i===Bl||i===Il||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Ol||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ul)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===Hl||i===vo||i===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var c8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h8=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ze({vertexShader:c8,fragmentShader:h8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,M=typeof XRWebGLBinding<"u",g=new Mh,p={},v=e.getContextAttributes(),S=null,_=null,y=[],T=[],x=new Zt,b=null,N=null,w=new Rn;w.viewport=new Ne;let P=new Rn;P.viewport=new Ne;let L=[w,P],H=new tl,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let V=y[z];return V===void 0&&(V=new Hr,y[z]=V),V.getTargetRaySpace()},this.getControllerGrip=function(z){let V=y[z];return V===void 0&&(V=new Hr,y[z]=V),V.getGripSpace()},this.getHand=function(z){let V=y[z];return V===void 0&&(V=new Hr,y[z]=V),V.getHandSpace()};function k(z){let V=T.indexOf(z.inputSource);if(V===-1)return;let Z=y[V];Z!==void 0&&(Z.update(z.inputSource,z.frame,c||a),Z.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let z=0;z<y.length;z++){let V=T[z];V!==null&&(T[z]=null,y[z].disconnect(V))}D=null,W=null,g.reset();for(let z in p)delete p[z];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,_=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),N!==null){let z=N.camera;z.fov=N.fov,z.zoom=N.zoom,z.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ct=null,Q=null;v.depth&&(Q=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?Ki:Xi,ct=v.stencil?Zs:di);let vt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Pe(u.textureWidth,u.textureHeight,{format:ke,type:$e,depthTexture:new $i(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Pe(d.framebufferWidth,d.framebufferHeight,{format:ke,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(z){for(let V=0;V<z.removed.length;V++){let Z=z.removed[V],ct=T.indexOf(Z);ct>=0&&(T[ct]=null,y[ct].disconnect(Z))}for(let V=0;V<z.added.length;V++){let Z=z.added[V],ct=T.indexOf(Z);if(ct===-1){for(let vt=0;vt<y.length;vt++)if(vt>=T.length){T.push(Z),ct=vt;break}else if(T[vt]===null){T[vt]=Z,ct=vt;break}if(ct===-1)break}let Q=y[ct];Q&&Q.connect(Z)}}function $(z,V){V===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(V.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let V=z.near,Z=z.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),H.near=P.near=w.near=V,H.far=P.far=w.far=Z,(D!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,W=H.far),H.layers.mask=z.layers.mask|6,w.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let ct=z.parent,Q=H.cameras;$(H,ct);for(let vt=0;vt<Q.length;vt++)$(Q[vt],ct);H.projectionMatrix.copy(w.projectionMatrix),H.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&z.isPerspectiveCamera&&(N={camera:z,fov:z.fov,zoom:z.zoom}),tt(z,H,ct)};function tt(z,V,Z){Z===null?z.matrix.copy(V.matrixWorld):(z.matrix.copy(Z.matrixWorld),z.matrix.invert(),z.matrix.multiply(V.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(V.projectionMatrix),z.projectionMatrixInverse.copy(V.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=L0*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(z){return p[z]};let rt=null;function q(z,V){if(h=V.getViewerPose(c||a),m=V,h!==null){let Z=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ct=!1;Z.length!==H.cameras.length&&(H.cameras.length=0,ct=!0);for(let At=0;At<Z.length;At++){let yt=Z[At],Bt=null;if(d!==null)Bt=d.getViewport(yt);else{let Wt=f.getViewSubImage(u,yt);Bt=Wt.viewport,At===0&&(t.setRenderTargetTextures(_,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(_))}let Tt=L[At];Tt===void 0&&(Tt=new Rn,Tt.layers.enable(At),Tt.viewport=new Ne,L[At]=Tt),Tt.matrix.fromArray(yt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(yt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),At===0&&(H.matrix.copy(Tt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ct===!0&&H.cameras.push(Tt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let At=f.getDepthInformation(Z[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(Q&&Q.includes("camera-access")&&M){t.state.unbindTexture(),f=i.getBinding();for(let At=0;At<Z.length;At++){let yt=Z[At].camera;if(yt){let Bt=p[yt];Bt||(Bt=new ja,p[yt]=Bt);let Tt=f.getCameraImage(yt);Bt.sourceTexture=Tt}}}}for(let Z=0;Z<y.length;Z++){let ct=T[Z],Q=y[Z];ct!==null&&Q!==void 0&&Q.update(ct,V,c||a)}rt&&rt(z,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}let Y=new yd;Y.setAnimationLoop(q),this.setAnimationLoop=function(z){rt=z},this.dispose=function(){}}},u8=new ve,Dd=new ae;Dd.set(-1,0,0,0,1,0,0,0,1);function d8(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,th(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,S,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,_=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(u8.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Dd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f8(n,t,e,i){let s={},r={};function a(v,S){let _=S.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,S){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let y=S.program;i.updateUBOMapping(v,y);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=n.createBuffer(),_=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],_=v.uniforms,y=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=_.length;T<x;T++){let b=_[T];if(Array.isArray(b))for(let N=0,w=b.length;N<w;N++)h(b[N],T,N,y);else h(b,T,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,_,y){if(u(v,S,_,y)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let w=x[N],P=M(w,!0);f(w,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function f(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function u(v,S,_,y){let T=v.value,x=S+"_"+_;if(Array.isArray(T)){y[x]===void 0&&(y[x]=[]);let b=y[x],N=!1;for(let w=0;w<T.length;w++)d(T[w],b,w)===!0&&(N=!0);return N}return d(T,y,x)}function d(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let y=S[_];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function m(v){let S=v.uniforms,_=0,y=16;for(let x=0,b=S.length;x<b;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let w=0,P=N.length;w<P;w++){let L=N[w],H=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(S[x])||Array.isArray(L.value),W=_;for(let G=0,j=H.length;G<j;G++){let $=H[G],tt=M($,D),rt=_%y,q=rt%tt.boundary,Y=rt+q;_+=q,Y!==0&&y-Y<tt.storage&&(_+=y-Y),G===0&&(W=_),_+=tt.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((_-W)/Float32Array.BYTES_PER_ELEMENT),L.__offset=W}}let T=_%y;return T>0&&(_+=y-T),v.__size=_,v.__cache={},this}function M(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var p8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function m8(){return Ri===null&&(Ri=new fs(p8,16,16,Ss,sn),Ri.name="DFG_LUT",Ri.minFilter=Ce,Ri.magFilter=Ce,Ri.wrapS=Bn,Ri.wrapT=Bn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Yl=class{constructor(t={}){let{canvas:e=Vu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=$e}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let M=d,g=new Set([dl,ul,hl]),p=new Set([$e,di,ea,Zs,ol,ll]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},y=null,T=null,x=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,L=null,H=null,D=null,W=null;this._outputColorSpace=_n;let k=0,G=0,j=null,$=-1,tt=null,rt=new Ne,q=new Ne,Y=null,z=new Ot(0),V=0,Z=e.width,ct=e.height,Q=1,vt=null,Nt=null,At=new Ne(0,0,Z,ct),yt=new Ne(0,0,Z,ct),Bt=!1,Tt=new ps,Wt=new U0,$t=!1,Xt=!1,Vt=new ve,Lt=new U,zt=new Ne,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Jt(){return j===null?Q:1}let B=i;function ne(A,O){return e.getContext(A,O)}let te,Yt,ft,le,It,Ht,C,E,X,ut,lt,dt,gt,it,st,pt,I,at,nt,_t,xt,Mt,Dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),B===null){let O="webgl2";if(B=ne(O,A),B===null)throw ne(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(A){throw e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),re("WebGLRenderer: "+A.message),A}function Qt(){te=new wm(B),te.init(),xt=new l8(B,te),Yt=new mm(B,te,t,xt),ft=new a8(B,te),Yt.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),H=B.createFramebuffer(),D=B.createFramebuffer(),W=B.createFramebuffer(),le=new Nm(B),It=new X6,Ht=new o8(B,te,ft,It,Yt,xt,le),C=new Em(w),E=new P5(B),Mt=new fm(B,E),X=new Am(B,E,le,Mt),ut=new Pm(B,X,E,Mt,le),at=new Cm(B,Yt,Ht),st=new gm(It),lt=new q6(w,C,te,Yt,Mt,st),dt=new d8(w,It),gt=new Y6,it=new t8(te),I=new dm(w,C,ft,ut,m,l),pt=new r8(w,ut,Yt),Dt=new f8(B,le,Yt,ft),nt=new pm(B,te,le),_t=new Rm(B,te,le),le.programs=lt.programs,w.capabilities=Yt,w.extensions=te,w.properties=It,w.renderLists=gt,w.shadowMap=pt,w.state=ft,w.info=le}M!==$e&&(N=new Lm(M,e.width,e.height,o,s,r));let mt=new vh(w,B);this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(Z,ct,!1))},this.getSize=function(A){return A.set(Z,ct)},this.setSize=function(A,O,et=!0){if(mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,ct=O,e.width=Math.floor(A*Q),e.height=Math.floor(O*Q),et===!0&&(e.style.width=A+"px",e.style.height=O+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Z*Q,ct*Q).floor()},this.setDrawingBufferSize=function(A,O,et){Z=A,ct=O,Q=et,e.width=Math.floor(A*et),e.height=Math.floor(O*et),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(M===$e){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(At)},this.setViewport=function(A,O,et,J){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,O,et,J),ft.viewport(rt.copy(At).multiplyScalar(Jt()).round())},this.getScissor=function(A){return A.copy(yt)},this.setScissor=function(A,O,et,J){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,O,et,J),ft.scissor(q.copy(yt).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){ft.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){vt=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,et=!0){let J=0;if(A){let K=!1;if(j!==null){let wt=j.texture.format;K=g.has(wt)}if(K){let wt=j.texture.type,Ft=p.has(wt),Et=I.getClearColor(),Ct=I.getClearAlpha(),kt=Et.r,se=Et.g,ce=Et.b;Ft?(v[0]=kt,v[1]=se,v[2]=ce,v[3]=Ct,B.clearBufferuiv(B.COLOR,0,v)):(S[0]=kt,S[1]=se,S[2]=ce,S[3]=Ct,B.clearBufferiv(B.COLOR,0,S))}else J|=B.COLOR_BUFFER_BIT}O&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),I.dispose(),gt.dispose(),it.dispose(),Ht.dispose(),It.dispose(),C.dispose(),ut.dispose(),X.dispose(),Mt.dispose(),Dt.dispose(),lt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Nn),mt.removeEventListener("sessionend",Ge),Ze.stop()};function ot(A){A.preventDefault(),za("WebGLRenderer: Context Lost."),P=!0}function Kt(){za("WebGLRenderer: Context Restored."),P=!1;let A=le.autoReset,O=pt.enabled,et=pt.autoUpdate,J=pt.needsUpdate,K=pt.type;Qt(),le.autoReset=A,pt.enabled=O,pt.autoUpdate=et,pt.needsUpdate=J,pt.type=K}function bt(A){re("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let O=A.target;O.removeEventListener("dispose",fe),ie(O)}function ie(A){wn(A),It.remove(A)}function wn(A){let O=It.get(A).programs;O!==void 0&&(O.forEach(function(et){lt.releaseProgram(et)}),A.isShaderMaterial&&lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,et,J,K,wt){O===null&&(O=qt);let Ft=K.isMesh&&K.matrixWorld.determinantAffine()<0,Et=Ds(A,O,et,J,K);ft.setMaterial(J,Ft);let Ct=et.index,kt=1;if(J.wireframe===!0){if(Ct=X.getWireframeAttribute(et),Ct===void 0)return;kt=2}let se=et.drawRange,ce=et.attributes.position,Ut=se.start*kt,ue=(se.start+se.count)*kt;wt!==null&&(Ut=Math.max(Ut,wt.start*kt),ue=Math.min(ue,(wt.start+wt.count)*kt)),Ct!==null?(Ut=Math.max(Ut,0),ue=Math.min(ue,Ct.count)):ce!=null&&(Ut=Math.max(Ut,0),ue=Math.min(ue,ce.count));let Ve=ue-Ut;if(Ve<0||Ve===1/0)return;Mt.setup(K,J,Et,et,Ct);let Re,Ae=nt;if(Ct!==null&&(Re=E.get(Ct),Ae=_t,Ae.setIndex(Re)),K.isMesh)J.wireframe===!0?(ft.setLineWidth(J.wireframeLinewidth*Jt()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(K.isLine){let ln=J.linewidth;ln===void 0&&(ln=1),ft.setLineWidth(ln*Jt()),K.isLineSegments?Ae.setMode(B.LINES):K.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else K.isPoints?Ae.setMode(B.POINTS):K.isSprite&&Ae.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Ae.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ln=K._multiDrawStarts,Gt=K._multiDrawCounts,pn=K._multiDrawCount,Se=Ct?E.get(Ct).bytesPerElement:1,Ui=It.get(J).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)Ui.setValue(B,"_gl_DrawID",cn),Ae.render(ln[cn]/Se,Gt[cn])}else if(K.isInstancedMesh)Ae.renderInstances(Ut,Ve,K.count);else if(et.isInstancedBufferGeometry){let ln=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Gt=Math.min(et.instanceCount,ln);Ae.renderInstances(Ut,Ve,Gt)}else Ae.render(Ut,Ve)};function as(A,O,et,J){L!==null&&A.isNodeMaterial&&L.setObject(J,A),$t===!0&&st.setState(A,et,!1),A.transparent===!0&&A.side===On&&A.forceSinglePass===!1?(A.side=nn,A.needsUpdate=!0,Fi(A,O,J),A.side=hi,A.needsUpdate=!0,Fi(A,O,J),A.side=On):Fi(A,O,J)}this.compile=function(A,O,et=null){et===null&&(et=A),L!==null&&L.renderStart(A,O,et),T=it.get(et),T.init(O),b.push(T),et.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),A!==et&&A.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),Xt=this.localClippingEnabled,$t=st.init(this.clippingPlanes,Xt),$t===!0&&st.setGlobalState(this.clippingPlanes,O),L!==null&&pt.render(T.state.shadowsArray,et,O);let J=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let wt=K.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Et=wt[Ft];as(Et,et,O,K),J.add(Et)}else as(wt,et,O,K),J.add(wt)}),T=b.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(A,O,et=null){let J=this.compile(A,O,et);return new Promise(K=>{function wt(){if(J.forEach(function(Ft){let Ct=It.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&J.delete(Ft)}),J.size===0){K(A);return}setTimeout(wt,10)}te.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Bi=null;function Qn(A){Bi&&Bi(A)}function Nn(){Ze.stop()}function Ge(){Ze.start()}let Ze=new yd;Ze.setAnimationLoop(Qn),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(A){Bi=A,mt.setAnimationLoop(A),A===null?Ze.stop():Ze.start()},mt.addEventListener("sessionstart",Nn),mt.addEventListener("sessionend",Ge),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,O);let et=mt.enabled===!0&&mt.isPresenting===!0,J=N!==null&&(j===null||et)&&N.begin(w,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(O),O=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,O,j),T=it.get(A,b.length),T.init(O),T.state.textureUnits=Ht.getTextureUnits(),b.push(T),Vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Wt.setFromArrayCamera(O):Tt.setFromProjectionMatrix(Vt,Xn,O.reversedDepth),Xt=this.localClippingEnabled,$t=st.init(this.clippingPlanes,Xt),y=gt.get(A,x.length),y.init(),x.push(y),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ft=w.xr.getDepthSensingMesh();Ft!==null&&yi(Ft,O,-1/0,w.sortObjects)}yi(A,O,0,w.sortObjects),y.finish(),L!==null&&L.updateLights(T.state.lightsArray),w.sortObjects===!0&&y.sort(vt,Nt),jt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,jt&&I.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),$t===!0&&st.beginShadows();let K=T.state.shadowsArray;if(pt.render(K,A,O),$t===!0&&st.endShadows(),(J&&N.hasRenderPass())===!1){let Ft=y.opaque,Et=y.transmissive;if(T.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(Et.length>0)for(let kt=0,se=Ct.length;kt<se;kt++){let ce=Ct[kt];Qe(Ft,Et,A,ce)}jt&&I.render(A);for(let kt=0,se=Ct.length;kt<se;kt++){let ce=Ct[kt];Ii(y,A,ce,ce.viewport)}}else Et.length>0&&Qe(Ft,Et,A,O),jt&&I.render(A),Ii(y,A,O)}j!==null&&G===0&&(Ht.updateMultisampleRenderTarget(j),Ht.updateRenderTargetMipmap(j)),J&&N.end(w),A.isScene===!0&&A.onAfterRender(w,A,O),Mt.resetDefaultState(),$=-1,tt=null,b.pop(),b.length>0?(T=b[b.length-1],Ht.setTextureUnits(T.state.textureUnits),$t===!0&&st.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,L!==null&&L.renderEnd()};function yi(A,O,et,J){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)et=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ft=O.isArrayCamera?Wt:Tt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){J&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Vt);let Et=ut.update(A),Ct=A.material;Ct.visible&&y.push(A,Et,Ct,et,zt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ft=O.isArrayCamera?Wt:Tt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){let Et=ut.update(A),Ct=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),zt.copy(Et.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(Vt)),Array.isArray(Ct)){let kt=Et.groups;for(let se=0,ce=kt.length;se<ce;se++){let Ut=kt[se],ue=Ct[Ut.materialIndex];ue&&ue.visible&&y.push(A,Et,ue,et,zt.z,Ut,O)}}else Ct.visible&&y.push(A,Et,Ct,et,zt.z,null,O)}}}let wt=A.children;for(let Ft=0,Et=wt.length;Ft<Et;Ft++)yi(wt[Ft],O,et,J)}function Ii(A,O,et,J){let{opaque:K,transmissive:wt,transparent:Ft}=A;T.setupLightsView(et),$t===!0&&st.setGlobalState(w.clippingPlanes,et),J&&ft.viewport(rt.copy(J)),K.length>0&&Xe(K,O,et),wt.length>0&&Xe(wt,O,et),Ft.length>0&&Xe(Ft,O,et),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Qe(A,O,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let Ut=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new Pe(1,1,{generateMipmaps:!0,type:Ut?sn:$e,minFilter:Ji,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let wt=T.state.transmissionRenderTarget[J.id],Ft=J.viewport||rt;wt.setSize(Ft.z*w.transmissionResolutionScale,Ft.w*w.transmissionResolutionScale);let Et=w.getRenderTarget(),Ct=w.getActiveCubeFace(),kt=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(z),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear(),jt&&I.render(et);let se=w.toneMapping;w.toneMapping=zn;let ce=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),$t===!0&&st.setGlobalState(w.clippingPlanes,J),Xe(A,et,J),Ht.updateMultisampleRenderTarget(wt),Ht.updateRenderTargetMipmap(wt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ue=0,Ve=O.length;ue<Ve;ue++){let Re=O[ue],{object:Ae,geometry:ln,material:Gt,group:pn}=Re;if(Gt.side===On&&Ae.layers.test(J.layers)){let Se=Gt.side;Gt.side=nn,Gt.needsUpdate=!0,Le(Ae,et,J,ln,Gt,pn),Gt.side=Se,Gt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Ht.updateMultisampleRenderTarget(wt),Ht.updateRenderTargetMipmap(wt))}w.setRenderTarget(Et,Ct,kt),w.setClearColor(z,V),ce!==void 0&&(J.viewport=ce),w.toneMapping=se}function Xe(A,O,et){let J=O.isScene===!0?O.overrideMaterial:null;for(let K=0,wt=A.length;K<wt;K++){let Ft=A[K],{object:Et,geometry:Ct,group:kt}=Ft,se=Ft.material;se.allowOverride===!0&&J!==null&&(se=J),Et.layers.test(et.layers)&&Le(Et,O,et,Ct,se,kt)}}function Le(A,O,et,J,K,wt){L!==null&&K.isNodeMaterial&&L.setObject(A,K),A.onBeforeRender(w,O,et,J,K,wt),A.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(w,O,et,J,A,wt),K.transparent===!0&&K.side===On&&K.forceSinglePass===!1?(K.side=nn,K.needsUpdate=!0,w.renderBufferDirect(et,O,J,K,A,wt),K.side=hi,K.needsUpdate=!0,w.renderBufferDirect(et,O,J,K,A,wt),K.side=On):w.renderBufferDirect(et,O,J,K,A,wt),A.onAfterRender(w,O,et,J,K,wt)}function Ti(A){let O=0;for(let et of A)et.texture!==null&&O++;return O}function Fi(A,O,et){O.isScene!==!0&&(O=qt);let J=It.get(A),K=T.state.lights,wt=T.state.shadowsArray,Ft=K.state.version,Et=lt.getParameters(A,K.state,wt,O,et,T.state.lightProbeGridArray),Ct=lt.getProgramCacheKey(Et),kt=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,J.fog=O.fog;let se=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=C.get(A.envMap||J.environment,se),J.envMapRotation=J.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",fe),kt=new Map,J.programs=kt,J.programVariants=new Map);let ce=kt.get(Ct);if(ce!==void 0){if(J.currentProgram===ce&&J.lightsStateVersion===Ft)return pr(A,Et),ce}else Et.uniforms=lt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,et,Et),A.onBeforeCompile(Et,w),ce=lt.acquireProgram(Et,Ct),kt.set(Ct,ce),J.uniforms=Et.uniforms;let Ut=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=st.uniform),pr(A,Et),J.needsLights=Ea(A),J.lightsStateVersion=Ft,J.needsLights&&(Ut.ambientLightColor.value=K.state.ambient,Ut.lightProbe.value=K.state.probe,Ut.sunLights.value=K.state.sun,Ut.sunLightShadows.value=K.state.sunShadow,Ut.directionalLights.value=K.state.directional,Ut.directionalLightShadows.value=K.state.directionalShadow,Ut.spotLights.value=K.state.spot,Ut.spotLightShadows.value=K.state.spotShadow,Ut.rectAreaLights.value=K.state.rectArea,Ut.ltc_1.value=K.state.rectAreaLTC1,Ut.ltc_2.value=K.state.rectAreaLTC2,Ut.pointLights.value=K.state.point,Ut.pointLightShadows.value=K.state.pointShadow,Ut.hemisphereLights.value=K.state.hemi,Ut.sunShadowMatrix.value=K.state.sunShadowMatrix,Ut.sunShadowCascade.value=K.state.sunShadowCascade,Ut.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ut.spotLightMatrix.value=K.state.spotLightMatrix,Ut.spotLightMap.value=K.state.spotLightMap,Ut.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Ti(T.state.lightProbeGridArray),J.currentProgram=ce,J.uniformsList=null,ce}function ba(A,O,et,J,K){let wt=It.get(A),Ft=wt.currentProgram.id+","+J+","+K,Et=wt.programVariants.get(Ft);return Et===void 0?(Et=Fi(A,O,et),wt.programVariants.set(Ft,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=J,wt.toneMapping=K),Et}function fr(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=na.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function pr(A,O){let et=It.get(A);et.outputColorSpace=O.outputColorSpace,et.batching=O.batching,et.batchingColor=O.batchingColor,et.instancing=O.instancing,et.instancingColor=O.instancingColor,et.instancingMorph=O.instancingMorph,et.skinning=O.skinning,et.morphTargets=O.morphTargets,et.morphNormals=O.morphNormals,et.morphColors=O.morphColors,et.morphTargetsCount=O.morphTargetsCount,et.numClippingPlanes=O.numClippingPlanes,et.numIntersection=O.numClipIntersection,et.vertexAlphas=O.vertexAlphas,et.vertexTangents=O.vertexTangents,et.toneMapping=O.toneMapping}function Ds(A,O,et,J,K){O.isScene!==!0&&(O=qt),Ht.resetTextureUnits();let wt=O.fog,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?O.environment:null,Et=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pe.workingColorSpace,Ct=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,kt=C.get(J.envMap||Ft,Ct),se=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ce=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,Ve=!!et.morphAttributes.color,Re=zn;J.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Re=w.toneMapping);let Ae=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ln=Ae!==void 0?Ae.length:0,Gt=It.get(J),pn=T.state.lights;if($t===!0&&(Xt===!0||A!==tt)){let Oe=A===tt&&J.id===$;st.setState(J,A,Oe)}let Se=!1,Ui=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==pn.state.version||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==kt||J.fog===!0&&Gt.fog!==wt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==se||Gt.vertexTangents!==ce||Gt.morphTargets!==Ut||Gt.morphNormals!==ue||Gt.morphColors!==Ve||Gt.morphTargetsCount!==ln||Gt.numLightProbeGrids!==Ti(T.state.lightProbeGridArray)?Se=!0:(Gt.outputColorSpace!==Et||Gt.toneMapping!==Re)&&(Ui=!0):(Se=!0,Gt.__version=J.version);let cn=Gt.currentProgram;(Se===!0||Ui===!0)&&(cn=Ui===!0?ba(J,O,K,Et,Re):Fi(J,O,K),L&&J.isNodeMaterial&&L.onUpdateProgram(J,cn,Gt));let Xo=!1,os=!1,Bs=!1,_e=cn.getUniforms(),mn=Gt.uniforms;if(ft.useProgram(cn.program)&&(Xo=!0,os=!0,Bs=!0),J.id!==$&&($=J.id,os=!0),Xo||tt!==A){ft.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(B,"projectionMatrix",A.projectionMatrix),_e.setValue(B,"viewMatrix",A.matrixWorldInverse);let hn=_e.map.cameraPosition;hn!==void 0&&hn.setValue(B,Lt.setFromMatrixPosition(A.matrixWorld)),Yt.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,os=!0,Bs=!0)}if(Gt.needsLights&&(pn.state.sunShadowMap.length>0&&_e.setValue(B,"sunShadowMap",pn.state.sunShadowMap,Ht),pn.state.directionalShadowMap.length>0&&_e.setValue(B,"directionalShadowMap",pn.state.directionalShadowMap,Ht),pn.state.spotShadowMap.length>0&&_e.setValue(B,"spotShadowMap",pn.state.spotShadowMap,Ht),pn.state.pointShadowMap.length>0&&_e.setValue(B,"pointShadowMap",pn.state.pointShadowMap,Ht)),K.isSkinnedMesh){_e.setOptional(B,K,"bindMatrix"),_e.setOptional(B,K,"bindMatrixInverse");let Oe=K.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(B,"boneTexture",Oe.boneTexture,Ht))}K.isBatchedMesh&&(_e.setOptional(B,K,"batchingTexture"),_e.setValue(B,"batchingTexture",K._matricesTexture,Ht),_e.setOptional(B,K,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",K._indirectTexture,Ht),_e.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",K._colorsTexture,Ht));let ti=et.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&at.update(K,et,cn),(os||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,_e.setValue(B,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=m8()),os){if(_e.setValue(B,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&Ls(mn,Bs),wt&&J.fog===!0&&dt.refreshFogUniforms(mn,wt),dt.refreshMaterialUniforms(mn,J,Q,ct,T.state.transmissionRenderTarget[A.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Oe=_,hn=0;for(let Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(Oe.textures[hn]=Oi.texture,Oe.min[hn]=Oi.boundingBox.min,Oe.max[hn]=Oi.boundingBox.max,Oe.resolution[hn]=Oi.resolution,hn++);for(let Oi in Oe)Oe[Oi].length=hn;mn.probesSH.value=Oe.textures,mn.probesMin.value=Oe.min,mn.probesMax.value=Oe.max,mn.probesResolution.value=Oe.resolution}na.upload(B,fr(Gt),mn,Ht)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(na.upload(B,fr(Gt),mn,Ht),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(B,"center",K.center),_e.setValue(B,"modelViewMatrix",K.modelViewMatrix),_e.setValue(B,"normalMatrix",K.normalMatrix),_e.setValue(B,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Oe=J.uniformsGroups;for(let hn=0,Oi=Oe.length;hn<Oi;hn++){let D2=Oe[hn];Dt.update(D2,cn),Dt.bind(D2,cn)}}return cn}function Ls(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ea(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,O,et){let J=It.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),It.get(A.texture).__webglTexture=O,It.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let et=It.get(A);et.__webglFramebuffer=O,et.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,et=0){j=A,k=O,G=et;let J=null,K=!1,wt=!1;if(A){let Et=It.get(A);if(Et.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,Et.__webglFramebuffer),rt.copy(A.viewport),q.copy(A.scissor),Y=A.scissorTest,ft.viewport(rt),ft.scissor(q),ft.setScissorTest(Y),$=-1;return}else if(Et.__webglFramebuffer===void 0)Ht.setupRenderTarget(A);else if(Et.__hasExternalTextures)Ht.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let se=A.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&It.has(se)&&(A.width!==se.image.width||A.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(wt=!0);let kt=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?J=kt[O][et]:J=kt[O],K=!0):A.samples>0&&Ht.useMultisampledRTT(A)===!1?J=It.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?J=kt[et]:J=kt,rt.copy(A.viewport),q.copy(A.scissor),Y=A.scissorTest}else rt.copy(At).multiplyScalar(Q).floor(),q.copy(yt).multiplyScalar(Q).floor(),Y=Bt;if(et!==0&&(J=H),ft.bindFramebuffer(B.FRAMEBUFFER,J)&&ft.drawBuffers(A,J),ft.viewport(rt),ft.scissor(q),ft.setScissorTest(Y),K){let Et=It.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,et)}else if(wt){let Et=O;for(let Ct=0;Ct<A.textures.length;Ct++){let kt=It.get(A.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,et,Et)}}else if(A!==null&&et!==0){let Et=It.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,et)}$=-1};function mr(A){let O=It.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Yt.textureFormatReadable(A.format),O.__typeReadable=Yt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,et,J,K,wt,Ft,Et=0){if(!(A&&A.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){ft.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let kt=A.textures[Et],se=kt.format,ce=kt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Et);let Ut=mr(kt);if(Ut.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-J&&et>=0&&et<=A.height-K&&B.readPixels(O,et,J,K,xt.convert(se),xt.convert(ce),wt)}finally{let kt=j!==null?It.get(j).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,O,et,J,K,wt,Ft,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(O>=0&&O<=A.width-J&&et>=0&&et<=A.height-K){ft.bindFramebuffer(B.FRAMEBUFFER,Ct);let kt=A.textures[Et],se=kt.format,ce=kt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Et);let Ut=mr(kt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ue),B.bufferData(B.PIXEL_PACK_BUFFER,wt.byteLength,B.STREAM_READ),B.readPixels(O,et,J,K,xt.convert(se),xt.convert(ce),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ve=j!==null?It.get(j).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,Ve);let Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qu(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ue),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,wt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ue),B.deleteSync(Re),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,et=0){let J=Math.pow(2,-et),K=Math.floor(A.image.width*J),wt=Math.floor(A.image.height*J),Ft=O!==null?O.x:0,Et=O!==null?O.y:0;Ht.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,Ft,Et,K,wt),ft.unbindTexture()},this.copyTextureToTexture=function(A,O,et=null,J=null,K=0,wt=0){let Ft,Et,Ct,kt,se,ce,Ut,ue,Ve,Re=A.isCompressedTexture?A.mipmaps[wt]:A.image;if(et!==null)Ft=et.max.x-et.min.x,Et=et.max.y-et.min.y,Ct=et.isBox3?et.max.z-et.min.z:1,kt=et.min.x,se=et.min.y,ce=et.isBox3?et.min.z:0;else{let _e=Math.pow(2,-K);Ft=Math.floor(Re.width*_e),Et=Math.floor(Re.height*_e),A.isDataArrayTexture?Ct=Re.depth:A.isData3DTexture?Ct=Math.floor(Re.depth*_e):Ct=1,kt=0,se=0,ce=0}J!==null?(Ut=J.x,ue=J.y,Ve=J.z):(Ut=0,ue=0,Ve=0);let Ae=xt.convert(O.format),ln=xt.convert(O.type),Gt;O.isData3DTexture?(Ht.setTexture3D(O,0),Gt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ht.setTexture2DArray(O,0),Gt=B.TEXTURE_2D_ARRAY):(Ht.setTexture2D(O,0),Gt=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let pn=ft.getParameter(B.UNPACK_ROW_LENGTH),Se=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),Ui=ft.getParameter(B.UNPACK_SKIP_PIXELS),cn=ft.getParameter(B.UNPACK_SKIP_ROWS),Xo=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,se),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,ce);let os=A.isDataArrayTexture||A.isData3DTexture,Bs=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let _e=It.get(A),mn=It.get(O),ti=It.get(_e.__renderTarget),Oe=It.get(mn.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,ti.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let hn=0;hn<Ct;hn++)os&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(A).__webglTexture,K,ce+hn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(O).__webglTexture,wt,Ve+hn)),B.blitFramebuffer(kt,se,kt+Ft,se+Et,Ut,ue,Ut+Ft,ue+Et,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||It.has(A)){let _e=It.get(A),mn=It.get(O);ft.bindFramebuffer(B.READ_FRAMEBUFFER,D),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let ti=0;ti<Ct;ti++)os?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,K,ce+ti):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,K),Bs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mn.__webglTexture,wt,Ve+ti):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mn.__webglTexture,wt),K!==0?B.blitFramebuffer(kt,se,kt+Ft,se+Et,Ut,ue,Ut+Ft,ue+Et,B.COLOR_BUFFER_BIT,B.NEAREST):Bs?B.copyTexSubImage3D(Gt,wt,Ut,ue,Ve+ti,kt,se,Ft,Et):B.copyTexSubImage2D(Gt,wt,Ut,ue,kt,se,Ft,Et);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Gt,wt,Ut,ue,Ve,Ft,Et,Ct,Ae,ln,Re.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Gt,wt,Ut,ue,Ve,Ft,Et,Ct,Ae,Re.data):B.texSubImage3D(Gt,wt,Ut,ue,Ve,Ft,Et,Ct,Ae,ln,Re):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,wt,Ut,ue,Ft,Et,Ae,ln,Re.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,wt,Ut,ue,Re.width,Re.height,Ae,Re.data):B.texSubImage2D(B.TEXTURE_2D,wt,Ut,ue,Ft,Et,Ae,ln,Re);ft.pixelStorei(B.UNPACK_ROW_LENGTH,pn),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Ui),ft.pixelStorei(B.UNPACK_SKIP_ROWS,cn),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,Xo),wt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Gt),ft.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&Ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ht.setTextureCube(A,0):A.isData3DTexture?Ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ht.setTexture2DArray(A,0):Ht.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){k=0,G=0,j=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var ji=new Float32Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,688e-14,3684e-17,2206e-22,914e-14,552e-16,4338e-22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7245e-13,3186e-14,3326e-17,2411e-12,2974e-13,4514e-15,3801e-12,9674e-13,1146e-13,4226e-12,1768e-12,1016e-12,3757e-12,2173e-12,4102e-12,3184e-12,2451e-12,9259e-12,2701e-12,2621e-12,1347e-11,2642e-12,3031e-12,1432e-11,3043e-12,3388e-12,1237e-11,2658e-12,2429e-12,8999e-12,1712e-12,1464e-12,4879e-12,7524e-13,6992e-13,1219e-12,5331e-13,251e-12,4456e-14,6989e-14,441e-14,4329e-18,0,0,0,0,0,0,0,0,0,1091e-12,1324e-13,2128e-15,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1199e-11,5323e-13,6295e-16,4006e-11,5223e-12,8669e-14,6431e-11,1811e-11,221e-11,7545e-11,3612e-11,1961e-11,7146e-11,4863e-11,8009e-11,64e-9,5535e-11,1869e-10,5883e-11,6057e-11,2948e-10,6296e-11,7641e-11,359e-9,742e-10,1011e-10,3657e-10,7707e-11,1133e-10,3259e-10,6636e-11,1014e-10,2626e-10,4717e-11,7227e-11,1945e-10,3233e-11,5029e-11,1352e-10,2051e-11,3252e-11,8836e-11,1282e-11,196e-10,5409e-11,6787e-12,9744e-12,2855e-11,3035e-12,3553e-12,1129e-11,2961e-11,4204e-12,1653e-12,2118e-13,6521e-14,2231e-14,2123e-13,6588e-14,2269e-14,2131e-13,6758e-14,2359e-14,2133e-13,6963e-14,2429e-14,2095e-13,7152e-14,2404e-14,2022e-13,7253e-14,2217e-14,1905e-13,713e-13,1827e-14,1633e-13,6618e-14,1283e-14,1551e-13,5597e-14,7194e-15,1327e-13,3943e-14,2956e-15,1031e-13,2297e-14,794e-15,6988e-14,1022e-14,1159e-16,3523e-14,2769e-15,6554e-18,0,0,0,1272e-10,5078e-12,5957e-15,4177e-10,5007e-11,8347e-13,6668e-10,1754e-10,2165e-11,7887e-10,3579e-10,1957e-10,7481e-10,4915e-10,8137e-10,6711e-10,5699e-10,1934e-9,6294e-10,6297e-10,3099e-9,6818e-10,7949e-10,3823e-9,7885e-10,1051e-9,3933e-9,8091e-10,1193e-9,353e-8,7023e-10,1098e-9,2859e-9,5034e-10,8054e-10,2142e-9,3463e-10,5683e-10,1526e-9,2297e-10,3855e-10,1041e-9,148e-9,2526e-10,6812e-10,9218e-11,1596e-10,4263e-10,5427e-11,9482e-11,2533e-10,3788e-10,9087e-11,1407e-10,2642e-11,1781e-11,1467e-11,2673e-11,1816e-11,1527e-11,276e-10,192e-10,1709e-11,2896e-11,2084e-11,2007e-11,2999e-11,2261e-11,2428e-11,3082e-11,2455e-11,2987e-11,3135e-11,2653e-11,3686e-11,314e-10,2823e-11,4504e-11,3092e-11,2947e-11,5396e-11,2996e-11,3009e-11,6279e-11,2818e-11,2973e-11,7059e-11,2603e-11,2862e-11,7622e-11,2368e-11,2693e-11,788e-10,2128e-11,2484e-11,7788e-11,9107e-10,5652e-11,7365e-11,3054e-9,3522e-10,7157e-11,4924e-9,1176e-9,1877e-10,5732e-9,2343e-9,1245e-9,5231e-9,3123e-9,5108e-9,4605e-9,3607e-9,1229e-8,4202e-9,3999e-9,1995e-8,4446e-9,5072e-9,2485e-8,5005e-9,6766e-9,2568e-8,5164e-9,7732e-9,2302e-8,4405e-9,7098e-9,1851e-8,3074e-9,5155e-9,1365e-8,2059e-9,3546e-9,9494e-9,1314e-9,2347e-9,6281e-9,8078e-10,1479e-9,3951e-9,4798e-10,8962e-10,2365e-9,2712e-10,5167e-10,1346e-9,3899e-9,6166e-10,7299e-10,6656e-10,4574e-10,4453e-10,6741e-10,4663e-10,4609e-10,6976e-10,4921e-10,5071e-10,7361e-10,5333e-10,5817e-10,7674e-10,5789e-10,6853e-10,7951e-10,6308e-10,8227e-10,817e-9,6868e-10,9953e-10,828e-9,7406e-10,1202e-9,8257e-10,7868e-10,1435e-9,8158e-10,8208e-10,1682e-9,7847e-10,8289e-10,1923e-9,7446e-10,8216e-10,2129e-9,6973e-10,7985e-10,2275e-9,6444e-10,7636e-10,234e-8,5708e-9,9073e-10,2316e-9,1763e-8,2556e-9,2235e-9,284e-7,7214e-9,2613e-9,3331e-8,1377e-8,7095e-9,3071e-8,1794e-8,2412e-8,2626e-8,1974e-8,5619e-8,223e-7,203e-7,9039e-8,2146e-8,2395e-8,1117e-7,2188e-8,2968e-8,1137e-7,2059e-8,3236e-8,9946e-8,1656e-8,287e-7,7704e-8,1112e-8,2021e-8,5396e-8,6985e-9,1323e-8,3504e-8,4147e-9,8117e-9,2125e-8,2347e-9,4694e-9,1208e-8,1258e-9,2552e-9,6443e-9,6434e-10,1307e-9,3241e-9,2426e-8,2927e-9,156e-8,1093e-8,7655e-9,9869e-9,1106e-8,7776e-9,1013e-8,1141e-8,8124e-9,1087e-8,1205e-8,8688e-9,1202e-8,1257e-8,9301e-9,1354e-8,1306e-8,1001e-8,1549e-8,1349e-8,108e-7,1787e-8,1371e-8,1159e-8,2067e-8,1388e-8,1229e-8,2382e-8,1391e-8,1286e-8,272e-7,1356e-8,1316e-8,3065e-8,1292e-8,1324e-8,3385e-8,1243e-8,1314e-8,3647e-8,1173e-8,1287e-8,3822e-8,4538e-8,1357e-8,3887e-8,1022e-7,2205e-8,3855e-8,1403e-7,4584e-8,3949e-8,1582e-7,7918e-8,5699e-8,1446e-7,1002e-7,125e-6,1175e-7,1043e-7,2484e-7,9168e-8,9899e-8,3666e-7,7506e-8,9814e-8,4163e-7,6619e-8,1027e-7,3847e-7,5604e-8,979e-7,301e-6,4321e-8,7956e-8,2073e-7,2988e-8,529e-7,1304e-7,2195e-8,3362e-8,7922e-8,2012e-8,2283e-8,5047e-8,2555e-8,1976e-8,3857e-8,4148e-8,2458e-8,4042e-8,8548e-8,4253e-8,5821e-8,2776e-7,1119e-7,1071e-7,1643e-7,1129e-7,1566e-7,1658e-7,1143e-7,16e-5,17e-5,1185e-7,1694e-7,1789e-7,1254e-7,1832e-7,1863e-7,1328e-7,2006e-7,1949e-7,1414e-7,222e-6,2043e-7,151e-6,2471e-7,2136e-7,1613e-7,2757e-7,2189e-7,1718e-7,3073e-7,2292e-7,1818e-7,3412e-7,2325e-7,1895e-7,3771e-7,238e-6,1964e-7,4137e-7,2537e-7,2028e-7,4491e-7,3645e-7,2174e-7,4817e-7,.001213,2948e-7,5114e-7,8396e-7,3755e-7,5487e-7,7165e-7,4791e-7,6359e-7,6125e-7,539e-6,8505e-7,4906e-7,5189e-7,.001179,3968e-7,4644e-7,.001433,3405e-7,4179e-7,.001454,3185e-7,4033e-7,.00128,302e-6,3846e-7,.001033,2853e-7,3452e-7,8093e-7,2727e-7,298e-6,6544e-7,277e-6,2695e-7,5718e-7,2977e-7,269e-6,5489e-7,3349e-7,2903e-7,5715e-7,3902e-7,3324e-7,6353e-7,4464e-7,3932e-7,7466e-7,5511e-7,4796e-7,9041e-7,753e-6,6129e-7,.001077,.001307,9671e-7,.001064,.001319,98e-5,.001086,.001371,.00102,.001149,.00146,.001084,.001241,.001602,.001163,.001357,.00176,.001264,.001501,.001923,.00139,.001671,.002092,.001534,.001872,.002222,.001683,.002109,.002334,.001829,.002385,.002417,.001945,.002712,.002494,.002022,.003071,.00262,.002083,.003424,.002925,.002157,.003716,.003721,.002241,.0039,.0024,.002107,.004001,.002015,.002052,.004065,.00179,.001989,.004138,.00158,.001843,.00417,.001428,.001689,.004047,.001329,.001562,.003738,.001269,.001476,.003342,.001228,.001405,.002973,.0012,.00134,.002694,.001192,.001293,.00252,.001227,.001281,.002438,.001285,.00131,.002438,.001283,.001357,.00252,.001271,.001382,.002683,.001297,.001418,.002786,.001393,.001503,.002803,.001575,.001615,.002827,.003868,.003631,.003493,.003962,.003709,.003578,.004219,.003929,.003821,.004703,.004288,.00418,.005012,.004617,.004642,.00526,.00495,.005214,.005426,.005253,.005885,.005526,.005515,.006632,.005585,.005713,.00741,.005608,.00581,.008127,.005586,.005837,.008755,.005546,.005786,.009195,.005524,.005686,.009408,.005597,.005551,.009403,.006123,.005387,.009217,.004504,.004952,.008973,.003935,.004635,.008711,.003564,.004331,.008451,.003272,.004029,.008147,.003066,.003765,.007719,.002931,.003561,.007171,.002837,.003413,.006629,.002764,.003287,.006179,.002703,.003184,.005857,.002665,.003109,.005654,.002728,.003084,.005535,.002724,.003099,.005492,.002643,.003086,.00552,.002572,.003029,.005537,.002563,.002998,.005425,.002629,.003028,.005281,.002772,.003077,.005199,.006697,.007082,.007414,.006818,.007227,.007622,.007142,.007622,.008194,.00775,.008232,.008983,.008068,.008702,.00991,.0083,.009139,.01095,.008433,.009493,.01203,.008493,.009751,.01307,.00852,.009896,.01397,.008555,.00989,.01461,.008428,.009765,.015,.008246,.009527,.0151,.008076,.009235,.01492,.008,.008892,.01455,.008337,.008487,.01402,.006687,.0078,.01347,.006028,.007272,.01291,.005586,.006818,.01237,.005249,.006405,.01185,.005029,.006062,.01126,.004925,.005819,.01061,.004801,.005656,.01004,.004648,.005497,.009607,.004521,.005337,.009316,.004462,.005219,.00906,.00454,.005182,.008785,.004499,.005164,.008587,.00436,.005075,.008494,.004247,.004938,.008391,.004213,.004858,.008174,.004263,.004853,.00796,.004375,.004869,.007822,.009572,.0106,.01173,.009686,.01077,.01205,.009991,.01125,.01292,.0106,.01199,.01404,.01088,.01251,.01528,.01106,.01296,.01657,.01114,.01329,.01779,.01114,.01347,.01884,.01111,.01351,.0196,.01113,.01339,.01997,.01092,.01312,.02005,.01065,.01274,.01979,.01037,.01229,.01929,.01015,.01177,.01862,.01029,.01118,.01782,.008798,.01037,.01704,.008096,.009696,.01628,.007598,.009134,.01559,.007221,.008641,.01495,.007002,.008263,.01428,.006931,.008013,.01359,.00676,.007838,.01302,.006557,.007642,.0126,.006392,.007432,.01227,.006311,.007275,.0119,.006386,.007215,.01152,.00631,.007163,.01127,.006141,.007037,.01113,.006012,.006872,.01098,.005973,.006777,.01073,.006022,.006764,.01049,.00613,.006769,.01033,.01246,.014,.0159,.01255,.01418,.01629,.0128,.01467,.01735,.01336,.01544,.01867,.01355,.01593,.02006,.01366,.01633,.02145,.01367,.01659,.02267,.01362,.01669,.02362,.01355,.01664,.02419,.01354,.01642,.02429,.01327,.01605,.02409,.01291,.01555,.02355,.01254,.01497,.02279,.01222,.01431,.02189,.01222,.01361,.0209,.0109,.01272,.01996,.01017,.01194,.01907,.009622,.0113,.01828,.009211,.01075,.01756,.008982,.01034,.01684,.008927,.01009,.01612,.008723,.009896,.01553,.008475,.009661,.01509,.008285,.009416,.01472,.008183,.009229,.0143,.00825,.009154,.01387,.008149,.009081,.01358,.007962,.008936,.01343,.007817,.00875,.01326,.007771,.008647,.01298,.007816,.008631,.01273,.007916,.008635,.01258,.0152,.01717,.01982,.01527,.01734,.02027,.01546,.01781,.02143,.01593,.01855,.02284,.01604,.01897,.02429,.01608,.01931,.02568,.01604,.0195,.02685,.01593,.01953,.02766,.01582,.0194,.02805,.01577,.0191,.02791,.01545,.01863,.02747,.01503,.01803,.0267,.01458,.01735,.02573,.01419,.0166,.02466,.01408,.01581,.02352,.0129,.01485,.02246,.01214,.014,.02148,.01155,.01329,.02061,.01111,.01269,.01984,.01087,.01226,.01908,.01082,.012,.01833,.01059,.01179,.01772,.01032,.01153,.01726,.01011,.01126,.01685,.00999,.01105,.01639,.01005,.01096,.01593,.009932,.01088,.01564,.009729,.01072,.01547,.00957,.01052,.01528,.009517,.0104,.01499,.009557,.01039,.01473,.009648,.01039,.01457,.01788,.02021,.02354,.01792,.02037,.02401,.01805,.02079,.02522,.01843,.02148,.02666,.01847,.02183,.02811,.01844,.0221,.02946,.01834,.02221,.03054,.01819,.02217,.03121,.01803,.02196,.03141,.01794,.02158,.03106,.01757,.02103,.03041,.0171,.02035,.02946,.0166,.01958,.02832,.01614,.01875,.02711,.01593,.01788,.02585,.01485,.01687,.02469,.01407,.01595,.02363,.01345,.01519,.0227,.01298,.01455,.02188,.01272,.01409,.0211,.01266,.01382,.02032,.01241,.01359,.0197,.01212,.01332,.01922,.01189,.01302,.01879,.01177,.0128,.0183,.01181,.0127,.01782,.01168,.01261,.01751,.01147,.01243,.01733,.01129,.01221,.01713,.01123,.01209,.01682,.01127,.01207,.01655,.01135,.01207,.01639,.02049,.02314,.02708,.02052,.02328,.02755,.02059,.02366,.02879,.02089,.02428,.03022,.02086,.02457,.03163,.02078,.02476,.03291,.02063,.0248,.03388,.02042,.02468,.0344,.02022,.0244,.03443,.02009,.02394,.03389,.01967,.02331,.03306,.01915,.02255,.03194,.0186,.02171,.03066,.01808,.0208,.02933,.01779,.01987,.02797,.01678,.01882,.02674,.01597,.01783,.02561,.01532,.01702,.02463,.01482,.01634,.02378,.01455,.01587,.02296,.01448,.01558,.02217,.01421,.01534,.02153,.01391,.01505,.02104,.01366,.01473,.02059,.01353,.0145,.02008,.01356,.01439,.01958,.01342,.01429,.01926,.01319,.0141,.01907,.01301,.01386,.01885,.01294,.01373,.01853,.01296,.01371,.01825,.01303,.0137,.01808,.02304,.02596,.03046,.02305,.02609,.03094,.02308,.02643,.03217,.02331,.02699,.03357,.02323,.02721,.03493,.02309,.02733,.03613,.02289,.02731,.03697,.02264,.02711,.03735,.0224,.02675,.03721,.02222,.02622,.0365,.02176,.02552,.0355,.02119,.02468,.03424,.0206,.02377,.03283,.02002,.02279,.03139,.01966,.0218,.02995,.0187,.0207,.02865,.01786,.01967,.02747,.01717,.0188,.02645,.01665,.01809,.02556,.01636,.0176,.02472,.01627,.0173,.02391,.016,.01705,.02326,.01568,.01675,.02276,.01543,.01641,.02229,.01528,.01617,.02177,.0153,.01605,.02126,.01515,.01594,.02092,.0149,.01574,.02073,.01471,.01549,.02049,.01463,.01535,.02015,.01465,.01531,.01986,.0147,.0153,.01968,.02553,.02871,.03371,.02553,.02882,.03419,.02552,.02913,.03541,.0257,.02963,.03676,.02557,.02979,.03805,.02539,.02984,.03916,.02515,.02974,.03988,.02485,.02947,.04011,.02456,.02903,.03981,.02433,.02843,.03893,.02383,.02766,.03779,.02323,.02675,.03639,.02259,.02578,.03487,.02197,.02474,.03334,.02153,.02368,.03182,.0206,.02255,.03046,.01973,.02146,.02923,.01901,.02055,.02817,.01846,.01981,.02726,.01816,.0193,.0264,.01806,.01899,.02557,.01777,.01873,.02492,.01744,.01841,.02441,.01718,.01807,.02393,.01702,.01781,.02339,.01703,.01769,.02286,.01687,.01756,.02252,.01661,.01735,.02232,.0164,.01709,.02207,.01632,.01694,.02172,.01632,.01689,.02141,.01636,.01687,.02122,.02799,.0314,.03687,.02798,.0315,.03734,.02795,.03177,.03854,.02807,.03221,.03983,.0279,.03231,.04104,.02768,.0323,.04204,.02739,.03213,.04264,.02705,.03177,.04272,.02671,.03127,.04227,.02644,.03059,.04123,.02589,.02975,.03995,.02525,.02878,.03843,.02457,.02774,.03681,.02391,.02665,.03519,.02341,.02554,.0336,.02248,.02436,.03219,.02158,.02322,.03092,.02083,.02227,.02983,.02027,.02151,.02889,.01995,.02098,.02801,.01983,.02066,.02718,.01954,.02039,.02652,.0192,.02006,.026,.01892,.01971,.02551,.01876,.01944,.02496,.01875,.0193,.02442,.01858,.01917,.02408,.01831,.01895,.02386,.01809,.01867,.0236,.018,.01851,.02323,.01799,.01846,.02292,.01801,.01842,.02271,.03045,.03406,.03997,.03042,.03415,.04043,.03036,.03438,.04159,.03043,.03476,.04281,.03022,.0348,.04393,.02996,.03471,.04482,.02963,.03447,.04528,.02924,.03404,.04522,.02886,.03346,.04461,.02853,.03271,.04343,.02795,.0318,.04202,.02727,.03077,.04038,.02655,.02968,.03866,.02584,.02853,.03697,.02529,.02736,.03532,.02436,.02614,.03385,.02343,.02496,.03255,.02265,.02397,.03143,.02207,.02318,.03047,.02173,.02263,.02958,.0216,.02231,.02873,.0213,.02203,.02807,.02095,.02169,.02755,.02066,.02133,.02705,.02049,.02105,.02649,.02047,.0209,.02595,.02029,.02077,.02559,.02001,.02053,.02537,.01978,.02024,.0251,.01967,.02007,.02471,.01966,.02001,.02439,.01966,.01997,.02417,.03289,.0367,.04302,.03286,.03677,.04346,.03277,.03696,.04458,.03278,.03728,.04571,.03254,.03725,.04674,.03223,.0371,.0475,.03185,.03677,.04783,.03142,.03627,.04761,.03099,.03561,.04686,.03061,.03479,.04554,.02999,.03382,.044,.02927,.03273,.04226,.02852,.03158,.04045,.02777,.03038,.03869,.02716,.02916,.03698,.02622,.0279,.03547,.02527,.02667,.03413,.02446,.02566,.03298,.02386,.02484,.032,.0235,.02427,.0311,.02336,.02394,.03025,.02305,.02366,.02958,.02269,.02331,.02906,.0224,.02293,.02855,.02222,.02265,.02799,.02218,.02249,.02744,.02199,.02235,.02708,.0217,.0221,.02685,.02146,.0218,.02656,.02135,.02162,.02617,.02132,.02154,.02583,.0213,.02149,.0256,.03533,.03932,.04602,.03529,.03937,.04645,.03517,.03952,.04751,.03512,.03976,.04855,.03484,.03967,.04947,.03449,.03945,.05011,.03407,.03905,.05029,.0336,.03846,.04993,.03311,.03773,.04902,.03268,.03684,.04757,.03203,.03581,.04591,.03127,.03466,.04407,.03049,.03346,.04218,.0297,.0322,.04035,.02903,.03093,.03859,.02808,.02964,.03704,.02709,.02837,.03566,.02627,.02732,.0345,.02564,.02648,.0335,.02527,.0259,.03259,.02511,.02555,.03174,.02479,.02527,.03107,.02443,.02491,.03054,.02413,.02453,.03003,.02394,.02424,.02946,.02389,.02407,.0289,.02369,.02392,.02854,.02339,.02366,.0283,.02313,.02335,.028,.02301,.02316,.02759,.02297,.02307,.02724,.02294,.02301,.027,.03775,.04191,.04898,.0377,.04195,.04938,.03756,.04205,.05038,.03745,.04222,.05132,.03713,.04207,.05213,.03674,.04177,.05264,.03628,.04129,.05268,.03576,.04063,.05217,.03523,.03982,.05112,.03474,.03886,.04953,.03405,.03777,.04776,.03326,.03657,.04582,.03244,.03531,.04385,.03161,.03401,.04196,.03089,.03269,.04015,.02993,.03135,.03857,.02891,.03005,.03716,.02806,.02897,.03598,.02742,.0281,.03496,.02703,.02751,.03405,.02685,.02716,.03319,.02653,.02687,.03252,.02616,.0265,.03199,.02586,.02612,.03148,.02566,.02582,.03091,.02559,.02564,.03034,.02539,.02549,.02997,.02507,.02522,.02973,.02481,.02489,.02942,.02468,.02469,.029,.02462,.02459,.02863,.02457,.02452,.02839,.04017,.04447,.0519,.0401,.0445,.05228,.03993,.04456,.05321,.03977,.04466,.05405,.03941,.04444,.05474,.03898,.04407,.05511,.03848,.04351,.055,.03791,.04277,.05434,.03733,.04188,.05315,.03679,.04085,.05144,.03606,.03971,.04956,.03524,.03845,.04753,.03439,.03714,.04548,.03353,.03579,.04353,.03274,.03443,.04168,.03177,.03306,.04006,.03073,.03172,.03863,.02985,.0306,.03742,.02919,.02972,.0364,.02879,.02911,.03548,.02859,.02875,.03462,.02826,.02846,.03395,.02789,.02809,.03342,.02758,.02769,.03291,.02738,.02739,.03233,.0273,.02721,.03177,.02708,.02704,.03139,.02675,.02677,.03114,.02648,.02643,.03083,.02634,.02622,.03039,.02627,.0261,.03001,.0262,.02602,.02976,.04257,.04703,.05479,.0425,.04704,.05514,.0423,.04705,.056,.04208,.04708,.05672,.04169,.04679,.05729,.04122,.04634,.05752,.04066,.04571,.05726,.04005,.04489,.05646,.03942,.04392,.05513,.03882,.04282,.05329,.03807,.04162,.0513,.03721,.04031,.04918,.03633,.03895,.04707,.03543,.03756,.04506,.03459,.03615,.04317,.0336,.03474,.04152,.03253,.03337,.04006,.03163,.03223,.03884,.03095,.03132,.03781,.03053,.0307,.03688,.03032,.03033,.03603,.02999,.03004,.03536,.02961,.02966,.03483,.0293,.02927,.03432,.02909,.02895,.03374,.02899,.02876,.03317,.02877,.0286,.0328,.02843,.02831,.03254,.02814,.02795,.03222,.028,.02773,.03177,.02792,.02761,.03137,.02783,.02752,.03111,.04497,.04957,.05765,.04489,.04956,.05797,.04467,.04953,.05875,.04438,.04947,.05936,.04396,.04912,.0598,.04344,.04859,.05988,.04284,.04788,.05947,.04218,.04698,.05852,.04151,.04594,.05705,.04085,.04477,.05509,.04006,.04351,.053,.03917,.04215,.0508,.03826,.04075,.04862,.03732,.0393,.04656,.03644,.03785,.04463,.03542,.03641,.04295,.03433,.035,.04147,.03341,.03384,.04024,.03271,.03292,.03919,.03228,.03228,.03827,.03205,.03191,.03741,.03172,.03161,.03675,.03133,.03123,.03622,.03102,.03083,.03571,.0308,.03051,.03513,.03069,.03032,.03456,.03046,.03014,.03419,.03011,.02984,.03393,.02981,.02948,.03359,.02965,.02925,.03313,.02956,.02911,.03272,.02946,.02901,.03245,.04737,.05209,.06048,.04728,.05207,.06078,.04703,.05199,.06148,.04668,.05186,.06196,.04621,.05143,.06226,.04566,.05082,.0622,.04501,.05003,.06163,.04431,.04905,.06053,.04358,.04793,.05892,.04287,.04669,.05684,.04204,.04538,.05466,.04112,.04397,.05237,.04018,.04252,.05013,.03921,.04103,.04802,.03828,.03954,.04605,.03723,.03807,.04435,.03612,.03663,.04285,.03518,.03544,.0416,.03447,.0345,.04055,.03402,.03385,.03963,.03377,.03347,.03878,.03344,.03317,.03812,.03305,.03279,.0376,.03273,.03239,.03709,.03251,.03206,.03651,.03238,.03186,.03594,.03214,.03168,.03556,.03178,.03137,.0353,.03147,.031,.03496,.03131,.03075,.03448,.0312,.03061,.03406,.03108,.0305,.03377,.04978,.05462,.06331,.04967,.05458,.06357,.04939,.05444,.06418,.04898,.05422,.06453,.04847,.05372,.06469,.04786,.05304,.06447,.04717,.05216,.06375,.04642,.0511,.06249,.04564,.0499,.06075,.04487,.04859,.05856,.04401,.04723,.05627,.04307,.04577,.05391,.04209,.04427,.05161,.04109,.04275,.04946,.04011,.04122,.04745,.03904,.03971,.04572,.03791,.03824,.04421,.03695,.03703,.04295,.03622,.03607,.0419,.03575,.03542,.04097,.03549,.03503,.04013,.03515,.03472,.03947,.03476,.03434,.03896,.03444,.03394,.03845,.03422,.03361,.03788,.03407,.0334,.03731,.03383,.03321,.03693,.03345,.0329,.03666,.03313,.03251,.03631,.03296,.03226,.03582,.03284,.0321,.03539,.0327,.03198,.03509,.05223,.05718,.06616,.05211,.05712,.06638,.05178,.05692,.06689,.05129,.0566,.06709,.05073,.05601,.06709,.05007,.05523,.06671,.04933,.05427,.06582,.04853,.05312,.06441,.0477,.05185,.06253,.04686,.05047,.06023,.04597,.04905,.05785,.045,.04755,.05541,.04399,.04601,.05305,.04296,.04445,.05086,.04193,.04288,.04882,.04085,.04135,.04707,.03969,.03985,.04555,.03871,.03861,.04428,.03796,.03764,.04322,.03748,.03697,.04229,.0372,.03658,.04146,.03686,.03627,.04081,.03647,.03589,.0403,.03615,.03548,.03979,.03592,.03515,.03923,.03576,.03494,.03866,.03551,.03475,.03829,.03512,.03442,.03802,.03479,.03402,.03766,.03461,.03376,.03716,.03448,.03359,.03671,.03433,.03346,.0364,.05459,.05966,.0689,.05446,.05957,.06909,.0541,.05932,.06951,.05355,.05892,.06957,.05295,.05826,.06943,.05226,.0574,.06889,.05147,.05635,.06784,.05062,.05513,.06628,.04974,.05378,.06428,.04884,.05233,.06186,.04791,.05086,.05939,.04691,.04931,.05688,.04588,.04773,.05447,.04483,.04613,.05223,.04376,.04453,.05017,.04266,.04298,.0484,.04147,.04145,.04687,.04047,.04019,.04559,.03971,.0392,.04453,.0392,.03851,.04361,.03889,.03811,.04277,.03855,.0378,.04213,.03817,.03742,.04162,.03785,.03702,.04112,.03762,.03669,.04056,.03745,.03647,.04001,.03719,.03628,.03964,.0368,.03594,.03938,.03645,.03553,.03901,.03626,.03526,.0385,.03613,.03508,.03804,.03597,.03495,.03772]);var M8={RG:6360,RT:6460,HR:8,HM:1.2,BR:[.0066,.013558,.03],BMS:.003996,BME:.0044,BO:[.0016,.001881,12e-5],G:.8,OBS:.05},{RG:Ci,RT:Kl,HR:yh,HM:Th,BR:jl,BMS:_h,BME:Id,BO:Fd,G:xh,OBS:bh}=M8;function v8(n,t,e,i){let s=n*e,r=n*n-i*i,a=s*s-r;return a<0?-1:-s+Math.sqrt(a)}function Ud(n,t,e,i,s,r){let a=n*i+t*s+e*r,o=n*n+t*t+e*e-Ci*Ci,l=a*a-o;return l<0?!1:-a-Math.sqrt(l)>0}function Od(n,t,e,i,s,r,a){let o=n*i+t*s+e*r,l=n*n+t*t+e*e-Kl*Kl,h=(-o+Math.sqrt(Math.max(0,o*o-l)))/a,f=0,u=0,d=0;for(let m=0;m<a;m++){let M=(m+.5)*h,g=n+i*M,p=t+s*M,v=e+r*M,S=Math.sqrt(g*g+p*p+v*v)-Ci;f+=Math.exp(-S/yh)*h,u+=Math.exp(-S/Th)*h,d+=Math.max(0,1-Math.abs(S-25)/15)*h}return[f,u,d]}function x8(n,t,e){let i=Math.min(Math.max(Math.sqrt(Math.max(n,0)/100),0),1)*31,s=Math.min(Math.max((t+.5)/1.5,0),1)*31,r=Math.floor(i),a=Math.floor(s),o=Math.min(r+1,31),l=Math.min(a+1,31),c=i-r,h=s-a;for(let f=0;f<3;f++){let u=ji[(a*32+r)*3+f],d=ji[(a*32+o)*3+f],m=ji[(l*32+r)*3+f],M=ji[(l*32+o)*3+f];e[f]=(u*(1-c)+d*c)*(1-h)+(m*(1-c)+M*c)*h}return e}var Ld=[0,0,0],To=(n,t,e,i)=>Math.exp(-(jl[i]*n+Id*t+Fd[i]*e));function zd(n){return 3/(16*Math.PI)*(1+n*n)}function kd(n){let t=xh*xh;return 3/(8*Math.PI)*(1-t)*(1+n*n)/((2+t)*Math.pow(1+t-2*xh*n,1.5))}function bo(n){let t=n*Math.PI/180,e=Math.cos(t),i=Math.sin(t),s=Ci+bh;if(Ud(0,s,0,e,i,0)){if(n>-1.2){let l=bo(0),c=Math.max(0,1+n/1.2);return l.map(h=>h*c)}return[0,0,0]}let[r,a,o]=Od(0,s,0,e,i,0,48);return[To(r,a,o,0),To(r,a,o,1),To(r,a,o,2)]}function ts(n,t,e,i=32,s=10){let r=n*Math.PI/180,a=t*Math.PI/180,o=Math.cos(r)*Math.cos(a),l=Math.sin(r),c=Math.cos(r)*Math.sin(a),h=e*Math.PI/180,f=Math.cos(h),u=Math.sin(h),d=0,m=Ci+bh,M=v8(m,o,l,Kl);{let P=m*l,L=m*m-Ci*Ci,H=P*P-L;if(H>0){let D=-P-Math.sqrt(H);D>0&&(M=Math.min(M,D))}}let g=[0,0,0],p=[0,0,0],v=[0,0,0],S=0,_=0,y=0,T=0;for(let P=0;P<i;P++){let L=(P+1)/i,H=M*L*L,D=H-T,W=T+D*.5;T=H;let k=o*W,G=m+l*W,j=c*W,$=Math.sqrt(k*k+G*G+j*j)-Ci,tt=Math.exp(-$/yh),rt=Math.exp(-$/Th),q=Math.max(0,1-Math.abs($-25)/15);S+=tt*D*.5,_+=rt*D*.5,y+=q*D*.5;let Y=$+Ci;x8($,(k*f+G*u+j*d)/Y,Ld);for(let z=0;z<3;z++)v[z]+=To(S,_,y,z)*(jl[z]*tt+_h*rt)*Ld[z]*D;if(!Ud(k,G,j,f,u,d)){let[z,V,Z]=Od(k,G,j,f,u,d,s);for(let ct=0;ct<3;ct++){let Q=To(S+z,_+V,y+Z,ct);g[ct]+=Q*tt*D,p[ct]+=Q*rt*D}}S+=tt*D*.5,_+=rt*D*.5,y+=q*D*.5}let x=o*f+l*u+c*d,b=zd(x),N=kd(x),w=[0,0,0];for(let P=0;P<3;P++)w[P]=jl[P]*g[P]*b+_h*p[P]*N+v[P]+pi[P];return w}var pi=[106e-11,142e-11,265e-11],Sh=n=>.2126*n[0]+.7152*n[1]+.0722*n[2],Ql=3e5,Bd=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Hd=.2126*pi[0]+.7152*pi[1]+.0722*pi[2];function Eh(n){if(n<-20)return 0;let t=ts(90,0,n,20,8),e=ts(8,0,n,20,8),i=ts(8,180,n,20,8);return Math.max(0,(Sh(t)+.5*Sh(e)+.5*Sh(i))/2-Hd)}function wh(n,t=0,e=null){let i=(e??Eh(n))+Hd+t,s=Bd(-16,-8,n)*(1-Bd(3,12,n)),r=.9*Math.pow(i,-.82)*(1-.6*s);return{exposure:Math.min(r,9e6),La:i*Ql}}function Gd(n){let t=bo(n),e=Math.max(0,Math.sin(n*Math.PI/180)),i=[[90,0],[45,0],[45,90],[45,180],[45,270],[12,0],[12,90],[12,180],[12,270]],s=[.25,.1,.1,.1,.1,.0875,.0875,.0875,.0875],r=[0,0,0];i.forEach(([l,c],h)=>{let f=ts(l,c,n,16,6);for(let u=0;u<3;u++)r[u]+=f[u]*s[h]});let a=ts(3,0,n,20,8),o=ts(3,180,n,20,8);return{sun:t,sinE:e,sky:r,horizonSun:a,horizonAnti:o}}var t1=`
const float RG = ${Ci.toFixed(1)};
const float RT = ${Kl.toFixed(1)};
const float HR = ${yh.toFixed(2)};
const float HM = ${Th.toFixed(2)};
const vec3 BR = vec3(${jl.map(n=>n.toExponential(4)).join(",")});
const float BMS = ${_h.toExponential(4)};
const float BME = ${Id.toExponential(4)};
const vec3 BO = vec3(${Fd.map(n=>n.toExponential(4)).join(",")});
const float OBS = ${bh.toFixed(3)};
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
`;var Ah=[.269,-48.81,5.71,.91,.334,-50.337,5.53,1.61,.399,-77.066,4.78,1.25,.404,61.223,5.58,.41,.456,-3.027,5.13,-.13,.49,-6.014,4.37,1.63,.542,27.082,5.8,.69,.583,-29.72,5.04,-.15,.624,8.486,5.7,.32,.65,66.099,5.87,1.07,.935,-17.336,4.55,-.05,1.057,62.288,5.9,.27,1.083,-16.529,5.78,1.08,1.125,-10.509,4.99,1.62,1.172,-71.437,5.59,-.1,1.175,67.166,5.68,1.05,1.276,61.314,5.8,-.07,1.334,-5.708,4.61,1.03,1.425,13.396,5.55,.9,1.566,58.437,5.98,.69,1.58,-49.075,5.7,.52,1.611,64.196,5.57,-.02,1.945,-22.509,5.93,.14,2.014,-33.529,5.67,1.12,2.073,-8.824,5.99,1.03,2.097,29.09,2.07,-.04,2.26,18.212,5.57,1.04,2.295,59.15,2.28,.38,2.338,-27.988,5.42,.41,2.353,-45.747,3.88,1.01,2.509,11.146,5.54,-.06,2.509,-82.224,5.29,1.05,2.579,-5.249,5.84,.97,2.58,46.072,5.01,.41,2.679,-12.58,5.84,1,2.816,-15.468,4.89,.49,2.893,-27.8,5.41,1.35,2.933,-35.133,5.24,.46,3.042,-17.938,5.29,1.48,3.309,15.184,2.83,-.19,3.332,-84.994,5.78,1.71,3.378,41.035,5.71,.33,3.426,-26.022,5.94,1.55,3.615,-7.78,5.13,1.6,3.651,20.207,4.79,1.57,3.66,-18.933,4.44,1.64,3.727,-9.57,5.77,-.08,4.037,-31.446,5.66,1.35,4.238,61.533,5.74,.9,4.273,38.682,4.61,.06,4.288,47.947,5.86,-.08,4.582,36.785,4.51,.05,4.659,31.517,5.88,-.01,4.857,-8.824,3.56,1.21,5.018,-64.875,4.23,.58,5.102,30.936,5.89,-.1,5.149,8.19,5.38,1.34,5.163,-69.625,5.5,-.05,5.19,32.911,5.79,1.59,5.28,37.969,5.16,.44,5.37,-77.427,5.96,1.4,5.38,-28.982,5.18,1.01,5.443,-20.058,5.61,1.58,6.065,52.02,5.58,-.11,6.198,61.831,5.38,.01,6.277,53.047,5.72,-.06,6.351,1.94,5.77,.85,6.438,-77.254,2.82,.62,6.551,-43.68,3.93,.17,6.571,-42.306,2.4,1.08,6.811,-25.547,5.99,1.02,6.982,-33.007,4.86,1.63,7.012,17.893,5.01,1.58,7.057,44.395,5.18,.04,7.111,-39.915,5.42,1.56,7.51,-3.957,5.72,1.54,7.531,29.752,5.2,.27,7.583,59.978,5.94,-0,7.594,-23.788,5.17,.13,7.609,-48.215,5.67,.37,7.854,-48.803,4.76,.02,7.857,33.582,5.88,1.13,7.886,-62.958,4.36,-.06,7.889,-62.966,4.53,.15,7.921,52.84,5.59,1.16,7.943,54.522,4.74,-.1,8.099,6.955,5.69,-.01,8.148,20.294,5.38,1.07,8.183,-63.032,5.07,.04,8.25,62.932,4.17,.13,8.293,54.895,5.93,1.04,8.421,-29.558,5.55,1.26,8.616,-52.373,5.57,.47,8.812,-3.593,5.2,.57,8.887,-.506,5.94,.44,8.922,-48.001,5.51,.46,9.035,54.169,5.08,-.1,9.114,60.326,5.78,.29,9.194,44.489,5.14,1.59,9.197,15.232,5.89,-.15,9.22,33.719,4.34,-.12,9.243,53.897,3.69,-.2,9.336,-24.767,5.57,.71,9.338,35.4,5.45,.89,9.639,29.312,4.34,.87,9.791,49.355,5.45,1.64,9.832,30.861,3.27,1.27,9.841,21.25,5.88,.85,9.966,-44.796,6,1.14,9.982,21.439,5.36,1.16,10.107,-59.455,5.89,.56,10.127,56.537,2.24,1.17,10.177,-4.352,5.9,1.09,10.28,39.459,5.3,.89,10.332,-46.085,4.59,.95,10.443,-56.501,5.72,.13,10.514,66.148,5.83,1.04,10.516,50.513,4.8,-.1,10.618,-65.468,5.38,.52,10.675,-60.263,5.99,1.32,10.838,-57.463,4.36,.02,10.867,47.025,4.95,.17,10.897,-17.987,2.04,1.02,11.047,-10.61,4.77,1,11.05,-38.422,5.9,1.14,11.109,47.864,5.66,-.11,11.181,48.284,4.48,-.07,11.185,-22.006,5.22,.35,11.238,-42.677,5.94,.3,11.322,55.221,5.41,.02,11.413,74.988,5.64,.08,11.44,-47.552,5.8,.64,11.549,-22.522,5.49,.98,11.637,15.476,5.36,1.56,11.756,11.974,5.51,.99,11.835,24.267,4.08,1.1,11.848,6.741,5.98,.94,11.93,-18.061,5.7,1.3,11.942,74.848,5.42,-.07,12.004,-21.723,5.57,-.06,12.038,72.674,5.86,1.01,12.072,7.3,5.92,1.1,12.096,5.281,5.74,.89,12.148,-74.923,5.09,1.34,12.171,7.585,4.44,1.5,12.208,50.968,4.9,-.09,12.245,16.941,5.07,.5,12.276,57.815,3.46,.59,12.308,-24.137,5.9,.94,12.357,-13.561,5.59,1.32,12.454,41.079,4.53,-.14,12.472,27.71,5.55,.4,12.532,-10.644,5.17,.51,12.672,-50.987,5.24,.36,12.682,64.248,5.35,.53,13.169,-24.006,5.47,1.27,13.252,-1.144,4.78,1.55,13.268,61.124,4.8,.54,13.408,-62.871,5.73,1.57,13.647,19.188,5.8,-.02,13.721,83.707,5.59,.1,13.742,23.628,5.46,1.01,13.751,58.973,4.83,1.22,13.751,-69.527,5.45,1.09,13.927,-7.347,5.88,1.52,14.006,-11.267,5.35,1.5,14.166,59.181,4.62,.96,14.177,60.717,2.15,-.05,14.188,38.499,3.86,.13,14.196,60.363,5.56,-.05,14.302,23.418,4.4,.94,14.459,28.992,5.44,1.08,14.559,33.951,5.99,1,14.629,66.352,5.97,-.01,14.652,-29.357,4.3,-.15,14.683,-11.38,5.62,.95,15.015,44.713,5.69,-.01,15.326,-38.916,5.59,1.19,15.61,-31.552,5.5,.08,15.705,31.804,5.5,-.04,15.705,-46.397,5.39,.9,15.726,41.345,5.95,.16,15.736,7.89,4.27,.95,15.761,-4.837,5.4,1.11,15.904,61.075,5.92,.51,16.01,52.502,5.99,1.45,16.081,61.58,5.83,.57,16.272,14.946,5.64,.42,16.421,21.473,5.33,0,16.424,21.465,5.55,-.05,16.521,-9.839,5.58,.01,16.521,-46.718,3.32,.89,16.828,-61.775,5.36,.88,16.942,-9.786,5.71,.45,16.949,-41.487,5.21,.16,16.988,20.739,5.56,.12,17.003,43.942,5.04,.11,17.068,54.92,5.17,.7,17.093,5.65,5.51,.33,17.096,-55.246,3.94,-.12,17.139,58.263,5.77,-.02,17.148,-10.182,3.46,1.16,17.187,86.257,4.24,1.21,17.375,47.242,4.26,.01,17.433,35.621,2.07,1.58,17.455,19.658,5.57,.7,17.578,42.081,5.67,.6,17.581,25.458,5.81,1.47,17.64,2.446,5.97,1.49,17.664,68.779,5.32,-.01,17.776,55.15,4.34,.17,17.778,31.425,5.15,.26,17.793,37.724,5.8,-.1,17.857,64.203,5.56,-.05,17.863,21.035,4.66,1.02,17.915,30.09,4.51,1.09,17.922,65.019,5.57,-.07,17.931,-2.251,5.93,1.4,18.07,79.674,5.6,.01,18.189,-37.856,5.95,.28,18.433,7.575,5.21,.32,18.437,24.584,4.67,1.05,18.532,16.134,5.97,-.08,18.6,-7.923,5.14,.45,18.705,-.974,5.7,.43,18.796,-45.532,4.97,.57,18.942,-68.876,4.25,.48,19.05,71.744,5.87,2.04,19.151,-2.5,5.42,.89,19.45,3.615,5.13,.07,19.867,27.264,4.74,.03,19.951,-.509,5.87,.64,20.02,58.232,4.95,.68,20.281,28.738,5.23,1.4,20.585,45.529,4.87,1.08,20.854,20.469,5.97,1.68,20.879,-30.946,5.84,1.61,20.919,37.715,5.6,.28,21.006,-8.183,3.6,1.06,21.085,-6.915,5.92,.41,21.17,-41.492,5.42,1.03,21.272,-64.37,5.92,1.56,21.405,-14.599,4.9,1.23,21.454,60.235,2.66,.16,21.483,68.13,4.72,1.05,21.564,19.172,5.35,.4,21.578,43.458,5.98,.52,21.674,19.24,5.5,1.11,21.715,-13.056,5.51,.32,21.914,45.407,4.83,.42,22.091,-43.318,3.41,1.54,22.401,-21.629,5.11,.03,22.525,47.007,5.27,1,22.546,6.144,4.84,1.37,22.595,-26.208,5.92,1.33,22.807,70.265,5.82,.49,22.813,-49.073,3.93,.97,22.871,15.346,3.62,.97,22.93,-30.283,5.79,1.07,23.234,-36.865,5.49,1.02,23.357,58.327,5.69,1.44,23.428,-7.025,5.75,.64,23.483,59.232,4.68,.99,23.569,37.237,5.9,-.07,23.657,-15.676,5.62,.07,23.704,18.46,5.9,1.54,23.978,17.434,5.95,.26,23.996,-15.4,5.41,1.23,24.035,-29.907,5.69,.34,24.199,41.406,4.1,.54,24.275,12.142,5.54,.35,24.367,-84.77,5.66,.94,24.428,-57.237,.45,-.16,24.482,-82.975,5.88,.62,24.498,48.628,3.59,1.27,24.532,57.978,5.55,1.39,24.614,-36.528,5.94,1.04,24.629,73.04,5.28,.97,24.716,-21.275,5.58,.35,24.837,44.386,5.01,.88,24.92,16.406,5.98,1.12,24.948,-56.196,5.76,.88,25.145,40.577,4.96,-.07,25.165,43.298,5.63,.21,25.358,5.488,4.45,1.35,25.413,30.047,5.97,1.01,25.437,-11.325,5.75,.44,25.446,42.613,4.96,.62,25.45,-60.789,5.7,1.26,25.512,-36.832,5.7,-.01,25.515,35.246,5.63,-.06,25.536,-32.327,5.25,1.04,25.585,68.043,5.57,-.05,25.622,-53.741,5.52,.55,25.624,20.268,5.24,.84,25.681,-3.69,4.98,1.38,25.733,70.623,5.18,-.02,25.832,60.551,5.78,-.01,25.915,50.689,4.01,-.1,26.017,-15.938,3.49,.73,26.349,9.158,4.26,.94,26.412,-25.053,5.29,.4,26.497,-5.733,5.37,1.52,26.525,-50.816,5.49,1.61,26.526,-53.522,5.04,.03,26.937,63.852,5.63,.8,27.046,16.956,5.86,-.04,27.108,3.685,5.91,.97,27.162,37.953,5.94,.97,27.173,32.69,5.78,.57,27.396,-10.686,4.66,.33,27.536,22.275,5.83,.74,27.717,11.043,5.92,.3,27.727,-50.206,5.94,.15,27.738,51.933,5.96,.42,27.865,-10.335,3.74,1.14,27.997,55.147,5.53,-.17,28.039,50.793,5.7,-.07,28.217,-16.929,5.78,.26,28.27,29.579,3.42,.49,28.322,40.73,5.42,1.31,28.383,19.294,3.88,-.05,28.389,3.188,4.61,.93,28.411,-46.303,4.39,1.6,28.592,-42.497,5.12,-.06,28.599,63.67,3.35,-.15,28.66,20.808,2.64,.17,28.734,-67.647,4.68,.93,28.963,23.577,5.76,1.19,28.977,37.278,5.89,1.6,28.989,-51.609,3.69,.84,29,68.685,4.97,-.08,29.039,37.252,5.69,1.06,29.168,-22.527,4.92,1.43,29.292,-47.385,4.82,.86,29.338,17.817,5.09,.92,29.432,27.804,5.84,1.58,29.482,23.596,4.79,.29,29.64,49.204,5.7,1,29.692,-61.57,2.86,.29,29.899,21.059,5.89,1.03,29.909,64.622,5.29,0,29.912,-42.031,5.57,1.05,29.942,-20.825,5.43,1.64,30.001,-21.078,3.99,1.55,30.038,3.097,5.89,.61,30.112,-8.524,5.43,1.39,30.311,-30.002,5.34,.88,30.427,-44.714,5.15,1.47,30.489,70.907,4.49,.16,30.512,2.764,3.82,.02,30.576,54.487,4.99,-.07,30.646,13.477,5.97,1.58,30.719,64.901,6,.03,30.741,33.284,5.5,.03,30.744,-15.306,5.87,.97,30.751,64.39,5.59,.33,30.799,.129,5.42,.15,30.859,72.421,3.95,-0,30.914,25.936,5.64,.54,30.919,-4.104,5.61,1.59,30.951,-.34,5.96,.85,30.975,42.33,2.1,1.37,31.123,-29.297,4.68,-.16,31.281,77.281,5.27,.34,31.381,76.115,5.22,.95,31.641,22.648,5.03,.12,31.793,23.462,2.01,1.15,32.122,37.859,4.78,.12,32.169,58.424,5.66,.59,32.289,-43.517,5.84,1.2,32.356,25.94,4.98,.34,32.386,34.987,3,.14,32.657,19.5,5.68,1.64,32.838,8.57,5.64,.57,32.843,-10.052,6,.42,32.899,-1.825,5.94,.97,33.093,30.303,4.94,.77,33.156,24.168,5.96,1.37,33.198,-2.394,5.65,.55,33.2,21.211,5.23,.46,33.227,-30.724,5.27,-.01,33.25,8.847,4.36,.88,33.254,-21,5.86,1.01,33.264,15.28,5.72,1.55,33.306,44.232,4.84,1.48,33.401,51.066,5.31,.93,33.561,-67.841,5.57,1.56,33.633,-41.167,5.91,.96,33.869,-67.746,5.67,1.31,33.928,25.043,5.57,.52,33.942,25.783,5.79,.44,33.984,33.359,5.25,-0,34.127,-51.512,3.56,-.12,34.246,-6.422,5.51,.96,34.264,34.224,4.84,.61,34.329,33.847,4.03,.02,34.499,57.9,5.75,1.18,34.506,1.758,5.6,.59,34.519,57.516,5.99,1.04,34.531,19.901,5.58,.01,34.737,28.643,5.29,.04,34.82,47.38,5.31,.01,34.976,-55.945,5.81,1.57,35.242,50.151,5.57,-.09,35.437,-68.659,4.08,.03,35.486,.396,5.29,1.65,35.506,-10.777,5.43,.36,35.521,-17.662,5.89,1.23,35.552,-.885,5.42,.34,35.589,55.846,5.16,.37,35.636,-23.816,5.19,.61,35.71,41.396,5.81,.29,35.718,-73.646,5.99,1.09,35.728,-51.092,5.9,.21,36.104,50.007,5.19,.98,36.204,10.611,5.48,-.1,36.225,-60.312,5.36,.4,36.406,50.279,4.73,1.53,36.487,-12.29,4.88,-.03,36.502,-15.341,5.88,.12,36.647,-20.043,5.89,1.25,36.746,-47.704,4.24,-.14,36.866,31.801,5.55,1.11,37.007,-33.811,5.13,.09,37.04,8.46,4.3,-.05,37.042,29.669,5.29,.31,37.202,29.932,5.89,.59,37.266,67.403,4.46,.15,37.635,25.235,5.88,.41,37.688,.256,6,.17,37.875,2.267,5.27,1.27,37.919,-79.109,5.27,.98,37.955,89.264,1.97,.64,38.022,-15.245,4.74,.45,38.026,36.147,5.15,1.47,38.039,-1.035,5.36,1,38.219,34.542,5.84,1.08,38.226,15.035,6,.57,38.279,-34.65,5.91,1.06,38.461,-28.232,4.96,-.05,38.678,-7.859,5.74,1.39,38.911,37.312,5.72,1.39,38.945,34.688,5.38,1.65,38.969,5.593,4.87,.88,39,-7.832,5.53,1.61,39.02,6.887,5.79,.92,39.039,-30.045,5.74,1.02,39.146,7.73,5.81,1.04,39.158,12.448,5.64,.52,39.238,38.734,5.91,.5,39.244,-34.578,5.78,.65,39.352,-52.543,5.3,.29,39.4,65.745,5.8,1.56,39.424,-3.396,5.65,1.02,39.508,72.818,5.17,.9,39.578,-30.194,5.84,.48,39.704,21.961,5.45,.17,39.871,.329,4.08,-.21,39.891,-11.872,4.83,.45,39.897,-68.267,4.12,-.06,39.95,-42.892,4.74,.06,40.052,-9.453,5.79,.52,40.165,-54.55,5.21,.41,40.167,-39.855,4.11,1.01,40.171,27.061,5.3,.08,40.308,-.696,5.72,.51,40.392,-14.549,5.98,.43,40.528,-38.384,5.99,.92,40.562,40.194,4.91,.58,40.591,20.012,5.74,-.02,40.639,-50.8,5.4,.56,40.748,53.526,5.85,1.12,40.762,55.106,5.76,-.11,40.825,3.236,3.47,.09,40.863,27.707,4.65,-.12,41.022,44.297,5.43,.9,41.031,-13.859,4.24,-.12,41.05,49.228,4.1,.51,41.137,15.312,5.78,-.02,41.207,67.825,5.95,.14,41.236,10.114,4.27,.31,41.24,12.446,5.17,.23,41.276,-18.573,4.47,.48,41.364,-63.705,5.73,.93,41.386,-67.617,4.83,.06,41.949,81.448,5.8,1.3,41.977,29.247,4.52,1.11,42.134,18.284,5.83,1.22,42.191,25.188,5.89,-.03,42.256,-62.806,5.25,.1,42.273,-32.406,4.45,.98,42.323,17.464,5.26,-.07,42.476,-27.942,5.39,.01,42.496,27.261,3.61,-.1,42.562,-35.844,5.92,.9,42.619,-75.067,4.76,1.34,42.646,38.319,4.22,.34,42.668,-35.676,5.48,1.26,42.674,55.895,3.77,1.69,42.76,-21.004,4.76,.91,42.873,15.082,5.52,-.1,42.879,35.06,4.56,1.55,42.924,46.842,5.86,.9,42.995,68.888,5.94,.7,43.393,-38.437,5.93,.44,43.397,-22.376,5.93,1.04,43.428,38.337,5.34,.42,43.564,52.763,3.93,.76,43.952,18.332,5.76,1.45,43.987,61.521,5.59,.45,44.057,8.382,5.97,.48,44.107,-8.898,3.89,1.09,44.109,18.023,5.58,.47,44.156,-3.712,5.16,.08,44.322,31.934,5.1,-.01,44.349,-23.862,5.44,.24,44.522,20.669,5.8,.41,44.524,-23.606,5.82,1.33,44.565,-40.305,2.88,.13,44.675,-2.783,5.22,.01,44.69,39.663,4.68,.07,44.699,-64.071,4.98,.13,44.765,35.183,4.94,1.24,44.803,21.34,4.63,.05,44.901,-25.274,5.69,.43,44.916,41.033,5.89,1.45,44.922,-2.465,5.56,-.07,44.929,8.907,4.71,-.11,44.958,47.221,5.47,.87,45.184,10.87,5.93,1.59,45.218,52.352,5.24,-.05,45.292,-7.663,5.75,1.04,45.407,-28.092,5.88,.79,45.476,26.462,5.91,.14,45.484,-9.961,5.84,1.09,45.564,-71.903,5.51,-.12,45.57,4.09,2.54,1.63,45.594,4.353,5.62,-.11,45.598,-23.625,4.08,.16,45.676,-7.686,5.32,.94,45.733,-46.975,5.81,1.3,45.903,-59.738,5.12,.35,46.069,-7.601,5.26,.19,46.199,53.506,2.91,.72,46.294,38.84,3.32,1.53,46.361,25.255,5.45,-.03,46.385,56.706,4.77,1.02,46.533,79.418,5.49,1.57,46.599,13.187,5.64,1.09,46.64,-6.089,5.23,1.57,46.829,64.058,5.89,-.02,46.884,-78.989,5.67,.3,47.042,40.956,2.09,-0,47.267,49.613,4.05,.59,47.374,44.858,3.79,.98,47.403,29.077,5.74,.12,47.662,11.873,5.97,-.06,47.822,39.612,4.61,1.11,47.907,19.727,4.35,1.03,47.928,81.471,5.92,.15,47.984,74.394,4.85,.04,48.019,-28.988,3.8,.54,48.059,27.257,5.78,-.11,48.107,-44.42,5.92,.44,48.11,6.661,5.55,1.01,48.138,-57.322,5.71,2.42,48.194,-1.196,5.07,.57,48.349,48.177,5.93,.97,48.725,21.044,4.87,-.01,48.835,30.557,5.61,.01,48.95,57.141,5.79,.64,48.958,-8.82,4.8,.23,48.99,-77.388,5.51,.44,49.051,50.938,5.04,1.11,49.147,32.184,5.98,.99,49.361,-47.752,5.84,1.23,49.442,-62.575,5.53,.64,49.441,39.283,5.97,.06,49.447,44.025,5.49,-.06,49.511,-28.797,5.93,.34,49.553,-62.506,5.24,.6,49.592,-22.511,4.86,.9,49.593,-.93,5.62,1.05,49.657,50.222,5.16,-.07,49.672,-18.56,5.72,.38,49.683,34.223,4.85,1.49,49.782,50.095,5.05,-.07,49.84,3.37,4.84,.68,49.879,-21.758,3.7,1.61,49.895,-24.123,5.63,1.66,49.982,-43.07,4.26,.71,49.983,27.071,5.91,.86,49.997,65.652,4.74,-.11,50.082,77.735,5.44,.21,50.085,29.049,4.47,1.55,50.278,3.676,5.7,.96,50.307,21.147,5.27,-.07,50.35,-23.635,5.5,.89,50.361,43.33,4.96,.05,50.469,49.071,5.94,.47,50.55,27.608,5.55,1.1,50.688,20.742,5.1,1.23,50.805,49.213,5.32,-.08,51.077,24.724,5.5,1.19,51.081,49.861,1.79,.48,51.124,33.536,5.78,-0,51.169,64.586,5.13,2.04,51.203,9.029,3.61,.89,51.401,-69.336,5.96,.41,51.594,-27.317,5.93,.93,51.792,9.733,3.73,-.08,51.889,-35.681,5.71,1.28,52.004,-11.287,5.74,1.1,52.013,49.063,4.99,-.09,52.086,33.808,5.72,.05,52.218,49.848,5.58,-.05,52.267,59.94,4.21,.42,52.342,49.509,4.67,-.1,52.344,-62.938,4.71,.41,52.4,-12.675,5.57,.17,52.478,58.879,4.55,.49,52.48,-42.634,5.76,.2,52.495,-78.352,5.68,.93,52.501,55.452,5.09,.02,52.602,11.336,5.14,-.04,52.644,47.995,4.36,1.37,52.654,-47.375,5.98,.12,52.654,48.104,5.82,-.03,52.654,-5.075,4.74,-.09,52.689,6.189,5.93,.95,52.715,-66.49,5.81,-.06,52.718,12.937,4.14,1.11,53.036,48.023,5.47,-.1,53.084,84.911,5.62,.89,53.109,46.057,5.3,.4,53.145,-50.379,5.67,1.1,53.15,9.373,5.76,-.07,53.167,35.462,5.91,-.08,53.233,-9.458,3.72,.88,53.396,39.9,5.79,.14,53.413,54.975,5.98,.11,53.447,-21.633,4.26,-.11,53.611,24.464,5.95,.12,53.99,-11.194,5.56,.92,54.073,-17.467,5.24,-.12,54.122,48.193,4.32,-.06,54.197,.588,5.82,.89,54.218,.402,4.29,.57,54.274,-40.275,4.57,1.02,54.622,-7.392,5.86,.98,54.755,-5.626,5.97,.92,54.963,3.057,5.55,.93,55.16,-5.211,5.53,-.14,55.283,37.58,5.55,-.06,55.539,63.217,5.06,1.65,55.562,-31.938,4.99,-.16,55.579,19.7,5.68,-.02,55.594,33.965,4.97,-.05,55.678,59.969,5.74,1.74,55.709,-37.313,4.59,1.19,55.731,47.788,3.01,-.12,55.812,-9.763,3.52,.92,55.891,-10.486,5.59,.22,56.05,-64.807,3.84,1.13,56.08,32.288,3.84,.02,56.127,-1.163,5.24,-.09,56.131,36.46,5.6,.06,56.201,24.29,5.45,-.03,56.219,24.113,3.72,-.1,56.235,-.297,5.56,1.41,56.291,24.839,5.66,-.06,56.298,42.578,3.77,.42,56.302,24.467,4.3,-.11,56.316,-47.359,5.72,.96,56.419,6.05,5.34,-.1,56.457,24.368,3.87,-.06,56.477,24.555,5.76,-.04,56.497,45.682,5.66,-.08,56.504,67.202,5.79,.35,56.51,63.345,4.78,.75,56.536,-12.102,4.43,1.6,56.539,6.803,5.91,.99,56.582,23.948,4.14,-.05,56.614,-29.338,5.91,.11,56.712,-23.25,4.22,.43,56.81,-74.239,3.26,1.59,56.871,24.105,2.85,-.09,56.915,-23.875,5.24,.07,56.983,-30.168,5.52,.97,57.068,11.143,5.08,-.12,57.087,23.421,5.44,-.07,57.15,-37.62,4.3,-.04,57.149,-20.903,5.81,1.6,57.162,.228,5.91,1.22,57.284,43.963,5.95,.28,57.291,24.053,3.62,-.07,57.297,24.137,5.05,-.08,57.307,70.871,5.4,.1,57.364,-36.2,4.17,.93,57.38,65.526,4.39,1.87,57.386,33.091,5.14,.06,57.403,63.297,5.82,.19,57.518,44.968,5.65,.78,57.579,25.579,5.24,.23,57.59,71.332,4.59,.06,57.974,34.359,5.78,-.04,58.001,6.535,5.66,.05,58.174,-5.361,5.48,-.09,58.292,17.327,5.97,.35,58.389,-46.894,5.93,1.22,58.411,48.651,5.76,1.04,58.412,-34.732,5.11,-.13,58.428,-24.612,4.64,-.14,58.43,57.975,5.8,.18,58.533,31.884,2.84,.27,58.573,-2.955,4.46,.67,58.596,-40.357,5.7,.6,58.817,-12.099,5.99,.32,58.992,47.871,5.39,-.07,59.12,35.081,5.49,-.06,59.152,50.695,5.28,.42,59.217,22.478,5.62,.34,59.285,61.109,4.99,1.44,59.356,63.072,4.95,-.07,59.464,40.01,2.9,-.2,59.507,-13.508,2.97,1.59,59.687,-61.4,4.56,1.59,59.718,-5.47,5.85,1,59.741,35.791,3.98,.02,59.876,-12.574,5.61,1.48,59.981,-24.016,4.62,-.12,60.169,-30.491,5.93,.04,60.17,12.49,3.41,-.1,60.203,18.194,5.89,.32,60.224,-62.159,4.48,1.5,60.326,-61.079,4.97,1.39,60.383,-1.55,5.28,-.13,60.442,9.998,5.67,.01,60.653,-.269,5.38,.52,60.789,5.989,3.91,.03,60.936,5.436,5.32,-.08,60.986,8.197,5.45,.37,61.041,2.827,5.36,.51,61.09,24.106,5.46,.81,61.095,-12.792,5.62,1.06,61.113,59.156,5,.49,61.174,22.082,4.36,1.06,61.334,22.009,5.9,.62,61.406,-27.652,5.59,.32,61.513,68.68,5.88,1.54,61.646,50.351,4.25,-.01,61.652,27.6,5.18,-.12,61.752,29.001,5.21,.36,61.998,17.34,5.89,1.5,62.153,38.04,5.52,.52,62.165,47.712,3.96,-.03,62.257,13.398,5.94,.05,62.291,19.609,5.51,1.08,62.324,-16.386,5.45,-.15,62.507,86.626,5.84,.39,62.511,80.699,5.1,.59,62.594,-6.924,5.44,.94,62.699,-8.82,5.7,1.06,62.708,26.481,5.39,.35,62.711,-41.994,4.93,.33,62.746,33.587,5.75,1.41,62.834,5.523,5.71,.36,62.901,-20.356,5.8,.17,62.966,-6.838,4.04,.33,63.388,7.716,5.29,.37,63.485,9.264,4.84,.8,63.501,-42.294,3.85,1.08,63.599,-10.256,4.87,1.16,63.606,-62.474,3.33,.92,63.651,10.011,5.22,-.09,63.702,-62.192,5.45,1.11,63.722,40.484,4.67,1.01,63.724,48.409,4.12,.94,63.818,-7.653,4.43,.82,63.884,8.892,4.27,-.05,64.007,-51.487,4.26,.31,64.121,-59.302,4.44,1.08,64.18,53.612,5.2,.05,64.223,61.85,5.69,-.12,64.284,57.86,5.72,1.11,64.315,20.579,4.93,.26,64.33,-6.472,5.95,1.08,64.418,-63.255,5.88,-.06,64.474,-33.798,3.55,-.11,64.497,-80.214,5.67,.84,64.561,50.295,4.6,.04,64.567,-20.715,6,1.6,64.597,21.579,5.64,.28,64.805,50.049,5.46,.23,64.82,-44.268,5.33,1.07,64.859,21.142,5.5,-.07,64.903,21.773,5.34,-.11,64.948,15.628,3.65,.98,64.99,14.035,5.58,.28,65.048,50.921,5.55,-.03,65.06,41.808,5.95,.96,65.088,27.351,4.97,1.15,65.103,34.567,4.93,.95,65.151,15.095,5.26,.23,65.163,-20.64,5.38,-.03,65.168,65.14,5.26,.82,65.172,6.131,5.76,.91,65.178,-7.593,5.85,-.12,65.242,-81.58,5.78,.36,65.363,-.098,5.86,1.32,65.388,46.499,4.8,-.02,65.448,60.736,5.4,1.5,65.466,56.506,5.91,.11,65.472,-63.386,5.24,.95,65.515,14.077,5.72,.32,65.595,20.821,5.91,1.66,65.646,25.629,5.38,-.04,65.734,17.543,3.77,.98,65.774,-24.892,5.81,1.51,65.854,16.777,5.64,.31,65.885,20.982,6,.03,65.92,-3.745,5.17,.07,65.966,9.461,5.1,.07,66.009,-34.017,3.97,1.47,66.024,17.444,4.8,.15,66.121,34.131,5.73,-.05,66.156,33.96,5.77,.4,66.238,19.042,5.97,.38,66.272,-61.238,5.94,1.53,66.342,22.294,4.21,.14,66.354,22.2,5.27,.25,66.372,17.928,4.3,.05,66.526,31.439,5.29,.99,66.577,22.814,4.28,.26,66.586,15.618,4.48,.26,66.652,14.714,4.69,.98,66.762,80.824,5.42,1.18,66.823,22.996,5.53,-.1,66.87,11.212,5.87,.05,66.942,-62.521,5.74,1,67.003,21.62,5.72,.27,67.055,83.808,5.51,-.11,67.097,14.741,5.9,.33,67.11,16.36,4.96,1.14,67.134,1.381,5.53,-.1,67.144,15.962,3.84,.95,67.154,19.18,3.53,1.01,67.163,-19.459,5.95,1.22,67.166,15.871,3.4,.18,67.209,13.048,5.02,.21,67.279,-13.048,5.61,-.2,67.501,83.34,5.47,.85,67.536,15.638,5.58,.32,67.64,16.194,4.78,.17,67.656,13.724,5.4,.26,67.662,15.692,5.47,.26,67.668,-35.654,5.95,1,67.709,-44.954,5.07,-.19,67.969,-.044,4.91,1.32,68.008,53.911,5.78,.12,68.156,-3.209,5.76,-.12,68.378,72.529,5.94,.31,68.377,-29.767,4.49,.97,68.391,-62.824,5.79,1.03,68.462,14.844,4.65,.26,68.478,-6.739,5.71,-.13,68.499,-55.045,3.3,-.08,68.534,5.569,5.67,.06,68.549,-8.231,5.2,1.71,68.549,-8.97,5.24,1.47,68.658,28.961,5.88,-.05,68.888,-30.562,3.81,.96,68.914,10.161,4.25,.18,68.98,16.509,.87,1.54,69.08,-3.353,3.93,-.21,69.101,64.262,5.91,-.01,69.173,41.265,4.25,1.17,69.19,-62.077,5.59,1.5,69.307,.998,5.32,-.11,69.4,-2.474,5.22,.28,69.539,16.033,5.78,.31,69.539,12.511,4.27,.12,69.545,-14.304,3.86,1.08,69.566,20.685,5.85,-.02,69.723,-12.123,4.99,.07,69.776,7.871,5.38,.26,69.788,15.8,5.08,.14,69.819,15.918,4.67,.15,69.832,-14.359,5.46,1.05,69.978,53.08,5.07,1.08,69.992,53.473,5.36,.33,70.014,12.198,5.45,-.12,70.028,-24.482,5.56,.93,70.111,-19.672,4.32,1.6,70.141,-41.864,4.44,.34,70.332,28.615,5.73,.02,70.35,48.301,5.66,0,70.459,38.28,5.97,.59,70.514,-37.144,5.04,.39,70.561,22.957,4.27,-.11,70.693,-50.481,5.3,.98,70.726,43.365,5.3,.03,70.766,-70.931,5.53,-.11,70.789,-30.766,5.66,1.39,70.84,49.974,5.86,.01,70.895,-8.794,5.98,.65,71.022,-8.504,5.78,-.08,71.033,-18.667,5.53,.03,71.088,-59.733,5.28,.21,71.108,11.146,5.39,.25,71.267,-21.283,5.72,1.48,71.376,-3.255,4.01,-.15,71.507,11.706,5.35,.2,71.57,18.735,5.99,1.22,71.685,40.313,5.99,.93,71.901,-16.934,5.49,.63,72.001,56.757,5.29,.25,72.136,-16.329,5.76,.54,72.152,-5.674,5.77,.63,72.21,75.941,5.96,.28,72.303,31.437,5.57,1.13,72.329,32.588,5.84,.25,72.46,6.961,3.19,.48,72.478,37.488,4.89,1.45,72.548,-16.217,5.03,.99,72.653,8.9,4.35,.01,72.731,-53.462,5.58,.34,72.789,48.741,5.64,1.01,72.802,5.605,3.68,-.16,72.844,18.84,5.08,.21,72.868,-34.906,5.82,.1,73.022,63.505,5.47,1.56,73.133,14.251,4.71,1.77,73.158,36.703,4.79,1.41,73.196,27.898,5.97,.37,73.199,42.587,5.68,.12,73.224,-5.453,4.36,.26,73.345,2.508,5.33,1.63,73.513,66.343,4.26,-.01,73.563,2.441,3.71,-.18,73.695,11.426,5.18,.12,73.699,7.779,5.33,1.21,73.711,.467,5.98,-.12,73.724,10.151,4.64,.09,73.763,55.259,5.52,.01,73.778,-16.741,5.71,.95,73.797,-74.937,5.47,1.52,73.828,-16.418,5.71,.87,73.959,15.04,5.79,-.09,74.029,52.87,5.75,.1,74.093,13.514,4.06,1.16,74.101,-5.171,5.5,-.12,74.248,33.166,2.69,1.49,74.322,53.752,4.43,-.02,74.343,17.154,5.51,1.3,74.453,23.949,5.79,1.11,74.539,25.05,5.79,.02,74.637,1.714,4.47,1.37,74.712,-82.471,5.84,.93,74.756,-16.376,5.65,.45,74.814,37.89,4.93,.04,74.96,-10.263,5.39,.8,74.982,-12.537,4.78,.27,75.076,39.395,5.95,.41,75.086,81.194,5.09,1.3,75.357,-20.052,4.91,-.05,75.36,-7.174,4.8,-.16,75.46,.722,5.91,1.27,75.492,43.823,3.03,.54,75.541,-26.275,5.01,1.06,75.595,-31.771,5.92,1.17,75.62,41.076,3.69,1.15,75.679,-71.314,5.3,1,75.687,-22.795,5.74,1.19,75.689,-4.21,5.86,1.21,75.703,-49.151,5.37,.42,75.774,21.59,4.62,.15,75.855,60.442,4.03,.92,75.972,-24.388,5.61,.09,76.102,-35.483,4.55,1.18,76.142,15.404,4.65,-.06,76.242,-49.578,5.05,1.48,76.317,-26.152,5.71,1.17,76.365,-22.371,3.19,1.46,76.378,-57.473,4.71,.53,76.535,58.972,5.22,-.08,76.624,61.17,6,1.38,76.629,41.234,3.18,-.15,76.669,51.598,4.98,.34,76.69,-4.655,5.12,-.06,76.854,-12.491,5.97,.61,76.862,18.645,4.91,.66,76.892,-63.4,5.19,1.65,76.952,20.418,5.28,.12,76.962,-5.086,2.78,.16,76.97,8.498,5.33,.34,76.981,21.705,5.84,.17,77.028,24.265,5.5,.03,77.084,-8.665,5.8,-.06,77.182,-4.456,5.11,.46,77.287,-8.754,4.25,-.19,77.332,9.83,5.43,.25,77.425,15.597,4.81,.31,77.438,28.03,5.93,.31,77.679,46.962,5.67,.45,77.83,-2.491,5.89,.46,77.845,-11.849,5.6,1.35,77.923,16.046,5.18,1.52,77.939,1.037,5.88,.66,78.075,-11.869,4.45,-.1,78.094,73.947,5.44,-.11,78.201,-6.057,5.9,.96,78.233,-16.206,3.29,-.11,78.308,-12.941,4.36,-.09,78.323,2.861,4.46,1.17,78.357,38.484,4.82,.19,78.439,-67.185,4.81,1.27,78.62,-35.977,5.75,1.01,78.635,-8.202,.18,-.03,78.683,5.156,5.5,1.37,78.852,32.688,5.01,.22,78.852,-26.944,5.06,-.07,79.017,11.341,5.52,-.01,79.076,34.312,5.99,.2,79.172,45.998,.08,.8,79.371,-34.895,4.81,.99,79.402,-6.844,3.59,-.12,79.418,-13.52,5.48,.93,79.544,33.372,4.54,1.25,79.555,73.268,5.81,-.02,79.565,42.792,5.55,1.49,79.71,-18.13,5.96,.57,79.75,33.748,5.38,-.17,79.785,40.099,4.69,.63,79.797,2.596,5.34,.41,79.819,22.096,4.96,.94,79.842,-50.606,5.44,.52,79.849,-27.369,5.98,-.02,79.894,-13.177,4.29,-.23,79.996,-12.316,5.29,-.1,80.004,33.958,5.05,.29,80.061,41.086,5.46,.12,80.094,62.654,5.64,1.73,80.112,-21.24,4.7,-.05,80.303,29.57,5.66,.06,80.383,-.416,5.68,-.12,80.431,8.429,5.78,-.11,80.441,-.383,4.72,-.17,80.443,-24.773,5.06,.66,80.452,41.805,5.22,-.13,80.64,79.231,5.08,.51,80.708,3.545,4.99,-.1,80.71,41.029,5.54,.13,80.827,-8.416,5.99,-.04,80.85,-39.678,5.73,1.63,80.866,57.544,5.24,-.01,80.876,-13.927,5.25,-.22,80.926,-.16,5.69,-.21,80.987,-7.808,4.13,.94,81.106,17.384,5,.54,81.119,-16.976,5.64,-0,81.119,-2.397,3.35,-.24,81.121,-.891,5.07,.96,81.16,31.143,5.94,.03,81.163,37.385,5.02,1.45,81.187,1.846,4.89,-.2,81.257,-10.329,5.6,1.54,81.283,6.35,1.64,-.22,81.499,-19.695,5.78,.44,81.573,28.608,1.65,-.13,81.58,-58.913,5.14,.99,81.703,34.392,5.92,.14,81.709,3.096,4.59,-.2,81.772,-40.944,5.86,.24,81.784,30.209,5.69,.17,81.792,17.962,5.4,-.09,81.909,21.937,4.88,-.14,81.912,34.476,5.08,1.4,81.94,15.874,5.52,.01,82.007,17.239,5.77,1.63,82.061,-20.759,2.81,.81,82.064,-37.231,5.56,.03,82.319,25.15,5.47,-.04,82.349,-3.446,5.8,1.15,82.433,-1.092,4.71,1.59,82.478,1.789,5.77,-.19,82.54,-47.078,5.46,.61,82.543,63.067,5.43,1.7,82.609,15.36,5.93,.1,82.696,5.948,4.2,-.14,82.703,41.462,5.99,1.11,82.782,-20.864,5.53,.01,82.803,-35.471,3.86,1.13,82.811,3.292,5.46,-.18,82.9,-45.925,5.86,1.35,82.971,-76.341,5.18,1.13,82.983,-7.301,4.62,-.26,83.002,-.299,2.25,-.17,83.053,18.594,4.32,2.06,83.059,17.058,5.5,-0,83.172,-1.592,5.34,-.19,83.182,32.192,4.71,.28,83.183,-17.822,2.58,.21,83.214,-38.513,5.45,1.22,83.248,-64.228,5.34,1.04,83.281,-35.139,5.75,1.08,83.381,-1.156,5.36,-.17,83.382,18.54,5.67,-.02,83.406,-62.49,3.76,.64,83.476,14.306,5.6,-.12,83.517,-1.47,5.92,1.53,83.57,3.767,5.32,.05,83.687,-73.741,5.79,1.72,83.705,9.49,4.39,-.16,83.754,-6.009,5.67,-.23,83.761,-6.002,4.78,-.25,83.784,9.934,3.39,-.16,83.805,10.24,5.6,.15,83.814,-33.08,5.76,1.12,83.816,-5.387,4.98,.6,83.819,-5.39,5.13,.02,83.845,-5.416,4.98,-.1,83.847,-4.838,4.58,-.18,83.858,-5.91,2.75,-.21,83.863,24.04,5.37,-.09,83.915,-4.856,5.24,.27,84.053,-1.202,1.69,-.18,84.147,54.429,5.74,1.67,84.149,-6.065,5.71,-.21,84.227,9.291,4.09,.95,84.266,17.04,5.53,.24,84.268,11.035,5.97,1.59,84.291,-80.469,5.65,.6,84.287,26.924,5.83,-.07,84.411,21.142,2.97,-.15,84.436,-28.69,5.28,.49,84.505,7.541,5.87,-.06,84.658,-6.574,5.96,-.22,84.659,30.492,5.4,.45,84.681,-40.707,5.81,-.08,84.686,-2.6,3.77,-.19,84.721,-7.213,4.77,.14,84.796,4.122,4.5,-.1,84.826,29.215,5.98,.14,84.88,-3.565,5.99,.29,84.912,-34.074,2.65,-.12,84.934,25.897,5.18,-.15,84.958,-32.629,5.44,.91,85.19,-1.943,1.74,-.2,85.211,-1.129,4.95,-.2,85.273,.338,5.93,.31,85.324,16.534,4.84,-.12,85.558,-22.374,5.88,.08,85.563,-34.668,5.29,-.03,85.61,65.698,5.62,1.25,85.619,1.475,4.9,1.14,85.725,-6.796,5.97,.45,85.84,-18.558,5.73,-.01,86.116,-22.448,3.59,.48,86.193,-65.736,4.34,.22,86.475,49.826,5.46,.03,86.5,-32.306,5.18,-.27,86.614,-46.597,5.31,1.04,86.627,56.116,5.93,.16,86.645,1.168,5.95,.77,86.69,15.822,6,-.06,86.717,9.522,5.78,.89,86.739,-14.822,3.55,.1,86.805,14.488,5.72,.08,86.821,-51.066,3.85,.17,86.859,17.729,5.47,.3,86.929,13.9,5.28,-.16,86.939,-9.67,2.07,-.17,87.001,6.454,5.26,.23,87.146,-4.095,5.97,.64,87.254,24.567,4.88,1.02,87.293,39.181,4.51,.95,87.387,12.651,4.89,-.07,87.402,-14.484,5.49,.87,87.457,-56.167,4.5,1.07,87.473,-22.972,5.87,.06,87.473,-66.901,5.1,-.13,87.511,9.871,5.79,.88,87.554,4.423,5.96,1.36,87.57,-79.361,5.46,-.08,87.62,14.306,5.54,1.01,87.625,2.025,5.97,.95,87.722,-52.109,5.16,.96,87.74,-35.768,3.12,1.15,87.742,27.968,5.6,.98,87.76,37.306,4.72,1.62,87.83,-20.879,3.76,.98,87.842,-7.518,5.36,-.2,87.873,39.148,3.97,1.13,88.032,-9.042,5.95,.1,88.084,-57.156,5.93,.66,88.093,14.172,5.6,-.05,88.097,19.868,5.96,.55,88.11,1.855,4.76,1.38,88.138,-37.631,5.62,1.05,88.279,-33.801,4.88,-.15,88.332,27.612,4.56,-.01,88.525,-63.09,4.65,1.02,88.596,20.276,4.39,.59,88.682,-11.774,5.62,1.52,88.683,.969,5.99,1.33,88.709,-52.636,5.29,.29,88.712,55.707,4.96,.05,88.719,-39.958,5.55,1.51,88.736,19.75,5.92,-.14,88.741,59.888,5.2,.01,88.746,31.701,5.9,.14,88.793,7.407,.45,1.5,88.875,-37.121,4.97,1.1,88.876,-4.617,5.87,1.17,89.059,-22.84,5.95,1.11,89.087,-31.382,5.52,.38,89.101,-14.168,3.71,.34,89.117,9.509,5.97,-.04,89.206,11.521,5.89,1.11,89.384,-35.283,4.36,-.17,89.499,25.954,4.81,-.09,89.602,1.837,5.89,.22,89.656,-44.035,5.81,1.06,89.707,.553,5.21,.01,89.722,12.808,5.7,.87,89.768,-9.558,5.04,.19,89.787,-42.815,3.96,1.15,89.841,49.925,5.9,1.19,89.882,54.285,3.72,1.01,89.882,44.947,1.9,.08,89.93,37.213,2.65,-.08,89.984,45.937,4.3,1.7,90.014,-3.074,4.53,1.2,90.205,-51.216,5.65,.21,90.244,47.902,5.71,-.01,90.318,-33.912,5.54,1.58,90.429,48.959,5.98,1.44,90.46,-10.598,4.92,-.13,90.596,9.647,4.12,.17,90.815,-26.285,5.03,1.33,90.864,19.691,5.14,-.1,90.98,20.139,4.64,.24,91.03,23.263,4.16,.83,91.056,-6.709,5.19,-.07,91.084,-32.172,5.65,-.19,91.167,-45.079,5.93,.49,91.242,5.42,5.67,1.05,91.243,4.159,5.63,1.04,91.246,-16.484,4.92,.2,91.264,42.982,5.9,.36,91.363,-10.243,5.88,.37,91.363,-35.514,5.8,.03,91.523,-29.759,5.79,.04,91.539,-66.04,5.72,-.02,91.539,-14.935,4.67,.05,91.634,-23.111,5.46,.06,91.646,38.483,5.35,.25,91.661,-4.194,5.37,-.12,91.74,-21.812,5.74,1.58,91.764,-62.155,5.04,1.26,91.765,-34.312,5.82,-.14,91.882,-37.253,5,-.1,91.893,14.768,4.42,-.16,91.924,-19.166,5.28,1.66,91.97,-42.154,5.5,.01,92.184,-68.843,5.06,-.07,92.241,-22.427,5.49,-.01,92.241,2.5,5.7,.07,92.385,22.19,5.93,1.63,92.394,-14.585,5.56,1.15,92.433,23.113,5.75,.19,92.45,-22.774,5.71,.45,92.496,58.936,5.35,1.1,92.543,-40.354,5.54,1.67,92.56,-74.753,5.08,.71,92.575,-54.969,4.72,-.23,92.644,-27.154,5.72,1.07,92.812,-65.589,5.01,1.6,92.885,24.42,5.83,1.11,92.903,48.711,5.78,.1,92.966,-6.55,5.06,-.2,92.985,14.209,4.45,-.18,93.006,19.791,5.76,-.07,93.014,16.13,4.95,-.15,93.084,32.693,5.78,1.65,93.213,65.718,5.36,1.34,93.476,-3.741,5.83,.91,93.619,17.906,5.86,.25,93.653,-4.569,5.83,-.15,93.712,19.156,5.2,.43,93.714,-6.275,3.99,1.32,93.719,22.507,3.31,1.6,93.785,13.851,5.91,-.23,93.785,-20.272,5.88,1.32,93.824,-18.477,5.99,1.06,93.844,29.498,4.32,1.02,93.855,16.143,5.34,-.1,93.874,-4.915,5.99,.1,93.893,-.512,5.62,.51,93.919,59.999,5.37,1.34,93.937,-13.718,5,-.08,93.937,12.551,5.44,.01,94.032,-16.618,5.97,-.17,94.111,12.272,5.04,.43,94.138,-35.141,4.37,.98,94.148,-39.264,6,.16,94.255,-37.737,5.54,1.13,94.278,9.942,5.39,.11,94.29,-37.254,5.88,.14,94.317,5.1,5.7,.61,94.424,-16.816,5.15,1.29,94.478,61.515,5.01,1.84,94.557,-19.967,5.51,-.16,94.711,-9.39,5.36,1.24,94.712,69.32,4.76,.03,94.746,-20.926,5.79,-.15,94.906,59.011,4.44,.03,94.921,-34.397,5.76,-.08,94.928,-7.823,5.27,-.18,94.998,-2.945,4.91,1.61,95.018,14.651,5.67,1.58,95.078,-30.063,3.02,-.16,95.151,-34.144,5.55,-.18,95.353,-11.773,5.48,0,95.442,53.452,5.34,.45,95.528,-33.436,3.85,.86,95.652,12.57,6,.32,95.659,-69.984,5.56,1.51,95.675,-17.956,1.98,-.24,95.733,-56.37,5.6,.24,95.74,22.514,2.87,1.62,95.942,4.593,4.39,.21,95.983,-25.578,5.61,1.56,95.988,-52.696,-.62,.16,96.004,-36.708,5.62,1.03,96.043,-11.53,5.21,1.23,96.058,-60.281,5.78,-0,96.225,49.288,4.92,1.91,96.319,-.946,5.88,.56,96.369,-69.69,5.37,.97,96.432,-48.177,5.76,-.06,96.608,56.285,5.53,.24,96.665,-1.507,5.87,.07,96.704,58.417,5.21,1.54,96.767,-58.002,5.82,1.28,96.807,.299,5.19,1.19,96.815,-.276,5.55,1.38,96.835,2.908,5.55,1.03,96.99,-4.762,5.06,-.17,97.043,-32.58,4.47,-.17,97.142,30.493,5.75,.78,97.156,-17.466,5.76,1.12,97.163,-32.371,5.74,-.16,97.204,-7.033,3.76,-.11,97.241,20.212,4.13,-.12,97.369,-56.853,5.2,1.09,97.454,-50.239,5.28,.37,97.512,46.686,5.88,1.45,97.547,-10.082,5.92,1.37,97.693,-27.77,5.92,-.16,97.696,58.163,5.86,.93,97.805,-35.259,5.82,.81,97.826,-51.826,5.58,.53,97.846,-12.392,5.16,1.26,97.951,11.544,5.22,.18,97.959,-8.158,5.43,1.37,97.964,-23.418,4.34,-.24,97.993,-58.754,5.69,-.06,98.08,4.856,5.88,1,98.089,-37.697,5.25,.98,98.096,-5.869,5.6,.26,98.113,32.455,5.82,.19,98.162,-32.03,5.73,-.18,98.226,7.333,4.47,.02,98.401,14.155,5.57,1.1,98.408,-1.22,5.09,-.13,98.456,-36.232,5.42,1.42,98.647,-32.716,5.62,-.09,98.744,-52.976,4.35,-.02,98.764,-22.965,4.54,-.04,98.8,28.022,5.26,-.01,98.816,.89,5.78,0,98.823,9.988,5.93,1.51,98.851,-36.78,5.59,-.13,99.095,-18.66,5.71,.85,99.137,38.446,5.4,2.77,99.147,-5.211,5.52,-.08,99.171,-19.256,3.95,1.04,99.194,-13.321,5.95,1.56,99.308,-36.991,5.72,-.11,99.41,56.858,5.87,.01,99.422,61.481,5.94,.9,99.428,16.399,1.93,0,99.44,-43.196,3.17,-.1,99.448,-32.34,5.25,1.18,99.473,-18.238,4.42,1.14,99.596,28.984,5.76,-0,99.657,-48.22,5.05,1,99.665,39.391,5.7,1.37,99.705,39.903,5.34,-.07,99.82,-14.146,4.82,1.46,99.833,42.489,4.8,1.24,99.928,-30.471,5.7,1.13,99.949,12.983,5.99,.06,100.012,-80.814,5.61,.21,100.12,77.996,5.75,1.49,100.134,71.749,5.88,1.22,100.244,9.896,4.66,-.23,100.273,.495,5.79,-.09,100.485,-9.168,5.21,1.52,100.601,17.645,5.2,.06,100.771,44.524,5.04,1.48,100.911,3.933,5.88,-.05,100.983,25.131,3.06,1.38,100.997,13.228,4.49,1.17,101.119,-31.07,5.23,-.13,101.189,28.971,5.42,1.45,101.287,-16.716,-1.44,.01,101.322,12.896,3.35,.44,101.346,-31.794,5.92,.49,101.38,-30.949,5.62,-.14,101.474,-52.41,5.81,1.55,101.498,-14.796,5.3,.07,101.559,59.442,4.86,.08,101.559,79.565,5.44,.53,101.635,8.587,5.92,-.17,101.663,-10.107,5.66,-.05,101.685,43.577,5.24,.57,101.706,57.169,5.34,.96,101.713,-14.426,5.28,-.02,101.719,-51.266,5.39,1.33,101.828,-55.54,5.6,1.55,101.833,8.037,4.77,1.4,101.839,-37.93,5.27,-.08,101.905,-8.998,5.08,1.79,101.915,48.789,5.22,1.13,101.965,2.412,4.48,1.1,102.048,-61.941,3.24,.23,102.051,55.704,5.54,.6,102.079,-1.319,5.75,.29,102.241,-15.145,5.39,-.1,102.318,-2.272,5.75,-.1,102.422,32.607,5.72,1.3,102.458,16.203,5.87,-.14,102.46,-32.508,3.5,-.12,102.464,-53.622,4.41,.9,102.478,-46.615,5.14,.46,102.484,-50.615,2.94,1.21,102.591,-17.085,5.77,1.44,102.597,-31.706,5.74,.09,102.606,13.413,5.68,1.33,102.691,41.781,4.99,1.26,102.708,-.541,5.78,.4,102.718,-34.367,4.99,1.38,102.738,67.572,5.14,-.15,102.862,-70.963,5.41,-.11,102.888,21.761,5.28,-.02,102.927,-36.23,5.94,.18,103,23.602,5.68,1.47,103.197,33.961,3.6,.1,103.206,8.38,5.75,.27,103.271,59.449,5.34,.68,103.328,-19.033,5.65,.28,103.387,-20.224,4.82,-.21,103.426,68.888,5.11,-.11,103.533,-24.184,3.89,1.74,103.547,-12.039,4.08,1.42,103.603,-1.127,5.44,.17,103.661,13.178,4.73,.32,103.761,-20.405,5.8,.05,103.828,25.376,5.74,.57,103.906,-20.137,4.66,.37,103.945,-22.941,5.29,-.16,104.028,-14.043,5,1.18,104.034,-17.054,4.36,-.06,104.067,-48.721,4.94,1.67,104.108,9.957,5.9,-.09,104.134,46.274,5.85,-.08,104.144,-79.42,5.45,.04,104.234,46.705,5.88,1.09,104.252,33.681,5.91,.88,104.319,58.423,4.35,.85,104.391,-24.631,5.45,.39,104.405,45.094,4.9,.03,104.605,-34.112,5.07,-.15,104.65,-25.414,5.59,-.16,104.656,-28.972,1.5,-.21,104.738,3.602,5.96,1.06,104.961,-67.916,5.18,1.4,105.017,76.977,4.55,1.36,105.066,16.079,5.73,1.64,105.099,-8.407,5.95,-.07,105.215,-51.403,5.14,1.65,105.275,-25.216,5.64,-.17,105.339,70.808,5.69,1.34,105.43,-27.935,3.49,1.73,105.485,-5.722,5.22,1.69,105.573,15.336,5.78,1.14,105.603,24.215,5.2,.95,105.606,17.756,5.96,1.52,105.639,16.674,5.86,1.66,105.728,-4.239,4.99,-.2,105.756,-23.833,3.02,-.08,105.813,-59.178,5.5,-.12,105.825,9.138,5.96,.13,105.877,29.337,5.93,.59,105.909,10.952,5.14,1.39,105.94,-15.633,4.11,-.11,105.973,-49.584,4.92,.14,105.989,-43.608,5.56,.62,106.012,-42.337,5.2,.2,106.022,-5.324,5.63,1.29,106.027,20.57,4.01,.9,106.076,-56.75,5.14,-.03,106.326,22.637,6,-.03,106.413,9.186,5.78,1.51,106.548,34.474,5.55,.91,106.67,-11.294,5.41,.03,106.779,-40.893,5.8,-.16,106.805,-51.968,5.96,1,106.843,34.009,5.94,1.51,106.844,-23.841,5.75,-.12,106.956,7.471,5.74,1.18,107.092,15.931,5.47,1.02,107.098,-26.393,1.83,.67,107.177,-70.497,5.68,.44,107.187,-70.499,3.78,1.01,107.213,-39.656,4.83,-.18,107.389,-16.235,6,.04,107.429,-25.231,5.69,-.16,107.557,-4.237,4.91,1.02,107.581,-27.491,5.46,1,107.698,-48.932,5.12,1.25,107.785,30.245,4.41,1.26,107.846,26.857,5.75,.13,107.848,-.302,5.44,.31,107.914,39.321,4.91,1.45,107.923,-20.883,5.84,-.04,107.966,-.493,4.15,-.01,108.051,-25.943,5.91,-.17,108.066,-40.499,5.3,.07,108.108,-36.544,5.94,-.14,108.11,24.129,5.85,.4,108.14,-46.759,4.49,.32,108.28,-11.251,5.77,1.51,108.306,-45.183,4.87,-0,108.343,16.159,5.07,1.65,108.347,51.429,5.46,1.64,108.35,-22.674,5.99,1.48,108.385,-44.64,4.42,1.33,108.545,-3.902,5.8,1.58,108.563,-26.352,4.42,-.17,108.565,-9.947,5.9,1.53,108.584,3.111,5.36,1.19,108.636,12.116,5.71,1.01,108.659,-48.272,4.75,-.09,108.675,24.885,5.84,1.55,108.692,-46.85,5.72,-.11,108.703,-26.773,4.01,-.15,108.713,-27.038,5.58,1.22,108.738,-41.426,5.95,-.15,108.838,-30.686,5.36,-.15,108.838,-52.499,5.96,1.1,108.914,7.978,5.78,1.54,108.93,-10.584,5.95,1.17,108.959,47.24,5.54,.58,108.979,59.638,5.2,1.08,108.988,27.897,5.75,1.6,109.061,-15.586,5.46,.08,109.064,-46.775,5.64,1.44,109.133,-38.319,5.81,-.13,109.146,-27.881,4.66,1.59,109.153,-23.316,4.83,1.6,109.206,-36.593,5.03,-.16,109.208,-67.957,3.97,.76,109.286,-37.097,2.71,1.62,109.391,52.131,5.93,1.26,109.509,40.883,5.87,.18,109.518,-43.987,5.86,-.12,109.523,16.54,3.58,.11,109.577,-36.734,4.65,-.1,109.633,49.465,5,.09,109.64,-39.21,5.24,.03,109.659,-36.743,5.11,-.17,109.668,-24.559,4.88,-.16,109.677,-24.954,4.37,-.13,109.714,-26.586,5.29,.96,109.843,2.741,5.9,1.07,109.867,-16.395,5.7,.35,109.948,7.143,5.91,.54,110.031,21.982,3.5,.37,110.089,-52.312,5.5,.48,110.162,-52.086,5.38,-.07,110.229,-26.964,6,-.17,110.243,-14.361,5.59,.97,110.268,-25.892,5.87,1.6,110.323,45.228,5.74,.34,110.487,20.444,5.09,1.53,110.511,36.761,5.12,1.08,110.514,.177,5.99,-.07,110.556,-19.017,4.94,-.04,110.606,-5.983,5.83,.35,110.717,55.281,5.8,-.08,110.753,-31.924,5.4,-.16,110.869,25.05,5.04,.9,110.871,-27.834,5.37,1.54,110.883,-32.202,5.41,-.17,111.024,-29.303,2.45,-.08,111.035,40.672,5.23,1.25,111.139,27.638,5.77,.37,111.167,-16.201,5.18,-.04,111.183,-31.809,5.35,1.07,111.238,51.887,5.8,1.61,111.242,11.669,5.37,.1,111.285,-13.752,5.79,.43,111.355,-25.218,5.79,-.1,111.409,-79.094,5.54,1.28,111.412,9.276,4.99,.99,111.432,27.798,3.78,1.02,111.463,-5.775,5.98,.9,111.591,-51.019,5.09,1.04,111.677,-34.141,5.9,-.15,111.678,49.212,4.61,-0,111.735,20.258,5.94,.34,111.748,-23.086,5.65,-.13,111.783,-17.865,5.6,.31,111.788,8.289,2.89,-.1,111.929,-22.859,5.98,-.09,111.935,21.445,5.2,.46,111.965,-11.557,5.79,.58,111.996,-29.156,5.55,-.05,112.009,6.942,5.22,.22,112.041,8.925,4.33,1.43,112.213,-31.848,5.95,-.16,112.215,48.184,5.7,-.09,112.27,-31.456,5.78,-.18,112.274,-38.812,5.41,-.15,112.278,31.785,4.16,.32,112.308,-43.301,3.25,1.51,112.328,-1.905,5.6,1.49,112.335,28.118,5.07,.12,112.342,-10.327,5.75,1.62,112.357,-7.551,5.86,.49,112.449,12.007,4.55,1.28,112.453,27.916,5.01,1.12,112.464,-23.024,4.85,.24,112.483,49.672,5.35,.47,112.499,-52.651,5.87,1.01,112.629,-54.399,5.95,1.58,112.677,-30.962,4.65,.9,112.72,68.466,5.63,1.1,112.769,82.412,4.92,1.63,112.952,17.086,5.45,1.13,113.024,-8.881,5.9,.54,113.025,1.915,5.24,.23,113.291,-24.711,5.84,.16,113.299,3.29,5.59,.32,113.332,-19.413,5.64,1.12,113.402,15.827,5.27,.06,113.45,-14.524,4.82,1.36,113.463,-36.338,5.42,-.08,113.513,-22.296,4.44,.52,113.566,3.372,5.83,-.02,113.578,-23.474,5.06,.47,113.645,-27.012,5.78,1.04,113.649,31.888,1.58,.03,113.787,30.961,5.34,1.01,113.845,-28.369,4.65,-.11,113.915,-52.534,4.93,1.37,113.981,26.896,4.06,1.54,114.016,-14.493,5.66,-.07,114.132,46.18,5.66,1.56,114.145,5.862,5.89,.6,114.171,-19.702,5.69,-.17,114.183,-48.83,5.69,-.04,114.196,55.755,5.93,1.12,114.32,-4.111,5.14,.44,114.342,-34.968,4.53,-.08,114.474,48.774,5.93,.22,114.575,-25.365,4.69,-.1,114.576,-48.601,5.68,.68,114.637,35.049,5.58,.92,114.683,-36.497,5.78,-.15,114.708,-26.804,3.8,-.16,114.791,34.584,4.89,.41,114.826,5.225,.4,.43,114.864,-38.308,4.84,-.19,114.869,17.674,5.04,1.62,114.933,-38.139,5.73,-.12,114.95,-38.261,5.76,-.07,114.992,-37.579,5.99,-.04,115.056,-19.661,5.92,1.16,115.061,38.344,5.77,1.65,115.097,-15.264,4.98,1.54,115.127,87.02,5.05,1.6,115.244,23.018,5.93,1.56,115.302,48.132,5.58,1.01,115.312,-9.551,3.94,1.02,115.316,-38.533,5.41,-.13,115.397,3.625,5.95,-.03,115.455,-72.606,3.93,1.03,115.466,13.48,5.79,1.67,115.513,14.209,5.55,1.64,115.701,-26.351,5.64,.99,115.738,-45.173,5.04,.77,115.752,58.71,4.93,.1,115.8,-36.05,5.6,-.13,115.828,28.884,4.23,1.12,115.885,-28.411,4.63,1.63,115.925,-40.934,5.12,1.1,115.952,-28.955,3.94,.16,116.017,50.434,5.31,-0,116.029,25.784,5.3,1.53,116.04,-36.062,5.8,.32,116.112,24.398,3.57,.93,116.142,-24.674,5.62,-.19,116.142,-37.943,5.89,-.12,116.314,-37.969,3.62,1.71,116.329,28.026,1.16,.99,116.396,-34.172,5.36,.59,116.487,-14.564,5.03,.34,116.509,-6.772,5.49,1.38,116.531,18.51,4.89,1.43,116.544,-37.934,5.87,-.11,116.567,10.768,5.25,.02,116.664,37.517,5.15,1.59,116.667,65.456,5.93,1.18,116.802,-22.52,5.9,-.18,116.854,-38.511,5.07,-.11,116.876,33.416,5.14,1.64,116.881,-46.608,5.22,-.15,116.986,-12.193,5.48,.48,117.022,-25.937,4.4,-.07,117.084,-47.078,4.69,1.04,117.257,-24.912,5.32,.75,117.278,-56.41,5.57,1.12,117.304,-46.858,5.82,-.14,117.304,-60.284,5.78,.43,117.31,-46.373,4.1,-.16,117.311,-35.243,5.94,-.05,117.324,-24.86,3.34,1.22,117.397,-33.289,5.61,1.62,117.421,-66.196,5.78,-.04,117.422,-17.228,5.17,1.28,117.544,-9.183,5.6,1.45,117.599,-50.51,5.89,1.09,117.925,1.767,5.12,-.12,117.929,-21.174,5.62,.96,117.943,-13.898,5.16,.6,118.054,-40.576,3.71,1.01,118.065,-34.705,5.01,.47,118.079,-14.846,5.69,.37,118.124,-54.367,5.7,-.15,118.161,-38.863,4.49,-.19,118.199,-5.428,5.76,.41,118.265,-36.364,5.44,1.16,118.265,-49.613,4.63,-.23,118.326,-48.103,4.22,-.13,118.374,26.766,4.97,.1,118.546,-35.877,5.48,-.17,118.678,47.565,5.47,1.46,118.722,-57.303,5.62,1.3,118.881,8.863,5.86,.37,118.916,19.884,5.38,-.04,119.078,-60.526,5.74,1.55,119.195,-52.982,3.46,-.18,119.215,-22.88,4.2,.72,119.241,-43.5,5.36,-.17,119.248,15.79,5.8,1.28,119.327,-44.11,5.08,-.17,119.417,-30.335,4.76,.15,119.445,-60.303,5.59,.57,119.466,-45.578,5.14,1.26,119.56,-49.245,4.47,-.18,119.586,2.225,5.3,.93,119.711,-60.825,5.77,-.08,119.757,-45.216,5.98,-.14,119.774,-23.31,5.09,1.11,119.868,-39.297,5.22,.4,119.906,-60.587,5.19,1.76,119.934,-3.68,4.93,1.21,119.967,-18.399,4.61,.09,120.049,73.918,5.37,1.42,120.083,-63.568,4.81,-.17,120.197,17.309,5.6,1.32,120.208,-54.151,5.87,-.13,120.233,25.393,5.87,1.02,120.306,-1.393,4.69,1.48,120.308,4.88,5.65,.01,120.337,59.047,5.78,.42,120.376,16.455,5.99,-.02,120.406,-37.284,5.9,.15,120.566,2.335,4.39,1.25,120.687,-41.31,5.52,-.15,120.767,-32.464,5.83,1.23,120.879,27.794,4.94,1.13,120.896,-40.003,2.21,-.27,121.067,-32.675,5.25,1.88,121.177,-50.59,5.96,1.21,121.196,79.48,5.39,-.04,121.266,-53.108,5.52,1.35,121.269,13.118,5.14,.02,121.577,22.636,5.96,1.65,121.668,-45.266,5.04,1.49,121.825,-20.554,5.33,.1,121.886,-24.304,2.83,.46,121.941,21.582,5.3,.64,121.983,-68.617,4.35,-.11,122.114,51.507,4.78,.05,122.148,-2.984,4.36,.97,122.253,-61.302,4.74,.44,122.257,-19.245,4.4,-.16,122.29,-48.684,5.66,-.1,122.369,-16.249,5.66,-.15,122.383,-47.337,1.75,-.14,122.39,-56.085,5.66,.2,122.4,-44.123,5.2,-.17,122.43,-47.937,5.23,-.2,122.516,58.248,5.91,1.36,122.613,25.507,5.73,.82,122.666,-13.799,5.53,.49,122.795,-48.462,5.83,-.15,122.818,-12.927,4.72,.94,122.84,-39.618,4.44,1.59,122.858,-42.987,4.73,.16,122.888,-7.772,5.36,.89,123,-46.644,5.77,.63,123.053,17.648,4.67,.53,123.128,-46.264,6,-.11,123.203,68.474,5.34,1.04,123.287,29.657,5.62,-.07,123.333,-15.788,4.99,1.07,123.373,-35.9,4.78,-.11,123.393,-50.196,5.52,1.65,123.401,-46.992,5.14,-.14,123.459,56.452,5.88,1.02,123.493,-36.322,5.09,-.18,123.512,-40.348,4.42,1.17,123.555,-35.49,5.77,1.02,123.6,-45.834,5.86,-.18,123.816,-62.916,5.16,.09,124.129,9.185,3.53,1.48,124.46,59.571,5.63,.18,124.573,-35.452,5.59,1.25,124.578,-65.613,5.06,1.13,124.6,-12.632,5.95,.75,124.632,-76.92,4.05,.41,124.639,-36.659,4.44,.22,124.822,62.507,5.73,.89,124.885,75.757,5.55,.9,124.954,-71.515,5.33,-.06,125.002,-71.505,5.63,-.1,125.016,27.218,5.13,.49,125.087,20.748,5.8,1.14,125.109,57.743,5.89,.42,125.134,24.022,5.92,-.04,125.161,-77.484,4.34,1.16,125.168,72.407,6,1.54,125.3,-57.973,5.96,-.09,125.338,-36.484,5.18,-.19,125.338,-20.079,5.58,.77,125.346,-33.054,4.83,1.42,125.478,-17.586,5.71,1.05,125.519,-73.4,5.28,.01,125.629,-59.51,1.86,1.2,125.632,-48.49,4.79,-.15,125.708,-26.348,5.88,.38,125.709,43.188,4.25,1.55,125.725,-7.543,5.92,1.64,125.73,-52.124,5.89,.02,125.841,18.332,5.94,.17,125.952,53.22,5.52,.12,126.083,-80.914,5.67,1.02,126.146,-3.751,5.61,.48,126.23,-23.154,5.67,.07,126.238,-42.77,5.97,-.16,126.266,-24.046,5.32,1.48,126.38,-51.727,5.18,-.16,126.398,2.102,5.74,1.53,126.415,-3.906,3.91,-.01,126.434,-66.137,3.77,1.13,126.465,-64.601,5.95,.97,126.466,-42.153,5.45,-.14,126.478,7.564,5.13,.93,126.482,-14.93,5.96,.17,126.613,-3.987,5.6,.22,126.615,27.894,5.58,1.42,126.675,-12.535,5.52,1.17,126.683,12.655,5.56,1.61,126.82,-70.094,5.51,-.02,126.902,-53.089,5.08,.26,126.998,-35.114,5.75,-.15,127.156,14.211,5.94,.2,127.27,-47.929,5.33,-.14,127.281,-44.16,5.82,-.16,127.365,-44.725,5.03,-.17,127.44,-46.332,5.98,-.13,127.442,67.297,5.89,.97,127.566,60.718,3.35,.86,127.619,-32.159,5.61,1.51,127.877,24.081,5.71,.33,127.879,-19.578,5.42,-.06,127.899,18.094,5.33,1.57,128.021,-53.212,5.68,.58,128.177,20.441,5.33,1.25,128.229,38.016,5.88,1.11,128.41,-38.849,5.92,-.11,128.431,4.757,5.89,1.07,128.507,-2.152,5.8,.01,128.65,65.145,5.47,.21,128.682,-49.944,5.01,1.3,128.683,36.42,5.76,.05,128.815,-58.225,5.27,-.13,128.832,-58.009,4.84,.98,128.868,-7.982,5.72,-0,128.87,-26.843,5.95,.39,128.962,6.62,5.91,.53,128.967,-50.97,5.79,-.13,129.274,9.656,5.92,.08,129.328,-62.853,5.45,1.01,129.411,-42.989,4.11,.11,129.414,5.704,4.14,0,129.467,-26.255,5.24,-.03,129.579,32.802,5.96,1.11,129.592,53.401,5.66,.96,129.689,3.341,4.45,1.22,129.772,-70.387,5.19,.01,129.783,-22.662,5.05,.72,129.799,65.021,5.63,.62,129.823,52.712,5.91,1.17,129.849,-53.44,5.45,-.13,129.927,-29.561,4.86,.9,129.99,-53.055,5.18,-.15,130.006,-12.475,4.98,1.42,130.026,-35.308,3.97,.94,130.053,64.328,4.59,1.18,130.073,-53.015,5.56,-.12,130.073,-52.922,3.6,-.17,130.08,-40.264,5.2,-.03,130.147,-45.191,5.67,1.66,130.154,-59.761,4.31,-.12,130.156,-46.649,3.77,.67,130.255,45.834,5.35,.99,130.272,-48.923,5.9,-.19,130.305,-47.317,4.74,.14,130.331,-78.963,5.46,-.1,130.431,-15.943,4.87,1.06,130.487,-45.411,5.2,.17,130.567,-48.099,5.48,-.17,130.579,-53.1,5.49,-.13,130.606,-53.114,4.83,-.17,130.801,12.681,5.62,.43,130.806,3.399,4.3,-.19,130.821,21.468,4.66,.01,130.898,-33.186,3.68,-.18,130.918,-49.823,5.15,-.2,130.918,-7.234,4.63,.84,131.1,-42.649,4.05,.87,131.171,18.154,3.94,1.08,131.176,-54.709,1.93,.04,131.188,10.082,5.63,-.07,131.216,-37.147,5.74,-.14,131.48,-79.504,5.79,1.59,131.507,-46.041,3.87,.01,131.51,-2.049,5.7,1.1,131.594,-13.548,4.32,.9,131.627,-45.913,5.43,.24,131.674,28.76,4.03,1.01,131.677,-56.77,4.5,-.17,131.694,6.419,3.38,.69,131.733,12.11,5.89,.12,131.812,-1.897,5.28,.06,131.828,-46.155,5.71,.55,132.108,5.838,4.35,-.04,132.34,-3.443,5.3,-.08,132.413,-40.32,5.47,.07,132.448,-45.308,4.94,.04,132.465,-32.781,5.19,.88,132.509,-29.463,5.86,.95,132.588,-42.09,6,-.11,132.633,-27.71,4.02,1.27,132.639,-46.529,5.09,-.2,132.645,-66.793,5.34,.42,132.893,-7.177,5.55,.15,132.902,-57.634,5.59,-.1,132.987,43.727,5.15,.97,133.042,42.003,5.98,1.25,133.049,45.313,5.96,1.23,133.144,32.474,5.67,.22,133.149,28.331,5.96,.87,133.161,-48.359,5.92,-.15,133.2,-38.724,5.79,1.51,133.344,61.962,5.72,.3,133.453,-60.354,5.78,-.09,133.461,-47.521,5.31,.28,133.561,30.579,5.4,1.05,133.762,-60.645,3.84,-.1,133.799,-54.966,5.7,.48,133.802,-18.241,5.75,1.33,133.848,5.946,3.11,.98,133.881,-27.682,4.87,.14,133.915,27.927,5.23,1,133.982,11.626,5.44,1.46,134.08,-52.724,4.68,-.12,134.127,40.202,5.9,.38,134.142,-16.709,5.95,1.54,134.156,64.604,5.57,.88,134.171,-85.663,5.43,.31,134.208,45.632,5.72,1.12,134.236,32.91,5.44,.18,134.243,-59.229,4.93,-.18,134.312,15.323,5.22,.15,134.397,15.581,5.68,.21,134.482,-48.573,5.88,1.06,134.622,11.858,4.26,.14,134.683,-16.133,5.8,.52,134.718,-47.235,5.17,.27,134.802,48.042,3.12,.22,134.851,-59.084,5.17,.42,134.886,32.419,5.23,.91,135.023,-41.254,4.45,.65,135.16,41.783,3.96,.46,135.191,-60.964,5.8,1.21,135.286,-68.684,5.89,1.63,135.337,-41.864,5.56,-.14,135.351,32.252,5.89,.09,135.436,-52.189,5.23,-.12,135.492,-.483,5.64,1.16,135.612,-66.396,4,.14,135.636,67.63,4.74,1.54,135.684,24.453,5.45,-.04,135.687,7.298,5.85,1.1,135.906,47.157,3.57,.01,136.002,54.284,5.74,.03,136.039,-47.098,3.75,1.17,136.287,-72.603,4.47,.61,136.35,48.53,5.48,.47,136.41,-70.538,4.66,-.15,136.493,5.092,4.99,1.19,136.632,38.452,4.56,1.04,136.937,10.668,5.23,-.09,136.999,-43.433,2.23,1.67,137,29.654,5.42,.89,137.012,-25.858,4.62,1.59,137.098,66.873,5.15,1.51,137.176,-8.589,5.6,-.06,137.197,26.629,5.95,.65,137.213,33.882,5.95,.58,137.218,51.605,4.46,.29,137.268,-18.328,5.73,0,137.298,-12.358,5.76,.94,137.34,22.045,5.16,.97,137.398,-8.788,5.47,1,137.485,-30.365,5.59,.18,137.598,67.134,4.8,.49,137.729,63.514,4.67,.38,137.742,-58.967,3.43,-.19,137.768,-44.868,4.99,.22,137.82,-62.317,3.96,-.18,137.889,-46.584,5.78,-.22,137.995,-19.748,5.72,.98,138.127,-43.613,5.56,-.11,138.232,-59.414,5.54,.85,138.3,-69.717,1.67,.07,138.394,-47.338,5.92,-.05,138.451,43.218,5.3,-.13,138.534,-44.146,5.85,-.11,138.575,-55.57,5.26,.98,138.586,61.423,5.18,.6,138.591,2.314,3.89,-.06,138.602,-43.227,5.24,-.14,138.738,-37.602,5.85,.83,138.808,14.941,5.36,1.32,138.809,34.633,5.98,.84,138.903,-38.57,4.92,1.08,138.938,-37.413,4.63,.47,138.957,56.741,5.28,1.57,138.969,72.946,5.93,.18,139.047,54.022,4.8,.2,139.05,-57.541,4.34,1.6,139.096,-44.266,5.12,1.64,139.172,-8.745,5.49,-.08,139.174,-6.353,5.24,1.17,139.238,-39.401,5.31,1.17,139.273,-59.275,2.21,.19,139.282,-14.574,5.83,1.05,139.322,-68.69,5.38,.41,139.355,-74.894,5.28,.02,139.365,-74.735,5.86,-.02,139.38,46.817,5.96,.06,139.524,-51.051,5.26,-.06,139.608,35.364,5.94,.18,139.677,-51.561,5.83,.47,139.711,36.803,3.82,.07,139.888,-15.835,5.79,1.28,139.943,-11.975,4.77,.93,140.121,-9.556,4.8,.91,140.237,-62.405,4.79,.93,140.264,34.393,3.14,1.55,140.373,-25.965,4.71,1.63,140.43,56.699,5.79,1.51,140.458,-55.515,5.61,.19,140.462,-42.195,5.56,1.64,140.528,-55.011,2.47,-.14,140.6,-46.047,5.74,.9,140.801,-28.834,4.71,.89,141.023,-61.649,5.99,1.06,141.038,-80.787,5.34,.45,141.164,26.182,4.47,1.22,141.35,-5.117,5.6,1.52,141.363,-61.95,5.77,.14,141.575,-53.379,5.09,-.1,141.776,-71.602,5.46,1.08,141.827,-22.344,4.72,1.15,141.897,-8.659,1.99,1.44,141.945,-6.071,5.38,.64,142.114,9.057,5.4,.6,142.122,8.188,5.72,1.04,142.127,-66.702,5.9,.01,142.167,45.602,5.4,.99,142.196,-62.273,5.91,1.1,142.287,-2.769,4.59,.41,142.303,-20.749,5.66,1.59,142.311,-35.951,4.51,1.41,142.477,-26.59,5.49,1.34,142.521,-51.517,5.45,-.08,142.594,-15.577,5.86,1.19,142.598,-58.362,5.88,1.68,142.675,-40.467,3.6,.37,142.68,33.656,5.87,1.03,142.692,-31.889,5.75,.07,142.805,-57.034,3.16,1.54,142.882,63.062,3.65,.36,142.884,-31.872,5.91,.26,142.885,35.103,5.39,1.54,142.888,-35.715,5.86,1.29,142.901,-73.081,5.46,1.56,142.93,22.968,4.32,1.54,142.986,11.3,4.99,1.05,142.99,9.716,5.07,1.36,142.995,-1.185,4.54,.11,143.08,-40.649,5.35,.9,143.085,-19.4,5.74,.14,143.214,51.677,3.17,.47,143.232,-13.517,5.95,1.5,143.302,-21.116,5.02,1.02,143.358,-22.864,5.92,.02,143.436,-49.005,5.12,-.11,143.472,-80.941,5.07,-.14,143.537,-51.255,5.01,-.18,143.556,36.398,4.54,.91,143.611,-59.23,4.08,-.01,143.62,69.83,4.54,.78,143.636,-5.915,5.56,1.16,143.706,52.051,4.47,.03,143.723,72.206,5.77,.53,143.766,39.621,4.81,.99,143.915,35.81,5.4,.77,144.179,31.162,5.57,1.59,144.206,-49.355,4.34,.17,144.251,-25.297,5.68,1.12,144.261,16.438,5.73,1.22,144.272,81.326,4.28,1.49,144.291,-32.179,5.62,1.02,144.303,-53.669,5.44,.14,144.303,6.836,5,1.05,144.368,-36.096,5.96,1.12,144.506,-43.191,5.51,.98,144.591,40.24,5.28,.22,144.614,4.649,4.68,1.31,144.838,-61.328,4.51,-.07,144.866,67.272,5.96,1.53,144.964,-1.143,3.9,1.31,145.077,-14.332,5.07,-.15,145.177,-57.984,5.3,.2,145.259,-57.26,5.8,1.08,145.288,9.892,3.52,.52,145.321,-23.591,4.76,-.12,145.396,31.278,5.9,1.58,145.45,-55.214,5.99,-.12,145.501,39.758,5.61,.95,145.56,-23.916,4.93,.53,145.562,69.237,5.72,1.13,145.738,72.253,5.15,1.03,145.889,29.974,5.64,.11,145.926,-53.891,5.56,-.04,145.933,14.022,5.36,1.61,146.05,-27.77,4.78,.52,146.312,-62.508,3.69,1.01,146.463,23.774,2.97,.81,146.542,6.709,5.8,1.64,146.586,-76.776,5.43,.9,146.597,11.81,5.67,1.49,146.598,1.786,5.65,.34,146.626,-44.755,5.58,-.18,146.632,57.128,5.09,1.59,146.775,-65.072,2.92,.27,147.147,46.021,5.08,.62,147.367,-37.187,5.95,1.25,147.488,-45.733,5.09,-.1,147.675,-46.934,5.72,1.08,147.732,-62.745,5.56,1.32,147.747,59.039,3.78,.29,147.8,-59.426,5.79,1.35,147.832,-46.194,5.62,1.17,147.87,-14.847,4.11,.92,147.919,-46.548,4.58,1.17,147.971,24.395,5.29,.23,148.026,54.064,4.55,.04,148.127,-8.105,5.07,.04,148.191,26.007,3.88,1.22,148.429,5.959,5.9,1.66,148.459,-51.147,5.95,-.15,148.551,-25.932,4.87,1.2,148.574,-45.283,5.72,-.11,148.714,-50.244,5.71,.01,148.718,-19.009,4.94,1.56,148.929,49.82,5.27,.09,149.108,8.933,5.85,1.13,149.148,-33.419,5.83,1.2,149.216,-54.568,3.52,-.07,149.307,57.418,5.97,.9,149.421,41.056,5.11,.48,149.556,12.445,5.26,-.04,149.595,72.879,5.86,1.16,149.718,-35.891,5.23,.3,149.901,29.645,5.75,1.06,149.965,56.812,5.5,1.49,150.053,8.044,4.68,1.59,150.183,-82.215,5.53,.04,150.253,31.924,5.37,.68,150.5,-60.421,5.93,.26,150.704,21.949,5.68,-.18,151.087,-24.285,5.7,.3,151.151,53.892,5.71,.51,151.281,-13.065,4.6,-.09,151.547,-47.37,5.06,.88,151.79,-17.142,5.59,1.49,151.833,16.763,3.48,-.03,151.857,35.245,4.49,.19,151.976,9.998,4.39,1.45,151.984,-.372,4.48,-.03,152.093,11.967,1.36,-.09,152.178,-65.815,5.26,.97,152.234,-51.811,4.85,-.12,152.376,-68.683,5.8,.01,152.524,-12.816,5.3,.37,152.531,-8.408,5.91,.03,152.647,-12.354,3.61,1.01,152.657,-41.715,5.98,1.24,152.733,-8.418,5.64,1.3,152.803,37.402,5.86,1.28,152.944,-58.06,5.7,-.12,153.202,4.615,5.77,1.18,153.345,-51.233,5.27,.26,153.367,-51.756,5.78,.14,153.378,-66.373,5.15,.22,153.434,-70.038,3.29,-.07,153.441,-40.346,5.91,1.2,153.684,-42.122,3.85,.05,153.881,-43.112,5.59,1.52,154.06,29.311,5.49,.02,154.135,23.503,5.95,.66,154.17,13.728,5.42,1.65,154.173,23.417,3.43,.31,154.174,25.371,5.84,1.21,154.271,-61.332,3.39,1.54,154.274,42.914,3.45,.03,154.311,23.106,5.81,.5,154.407,-8.069,5.25,.34,154.508,65.108,5.74,.16,154.532,-28.992,5.52,.28,154.618,-41.669,5.97,-.06,154.658,-56.11,5.8,.48,154.771,-64.676,5.66,.04,154.862,48.397,6,1.02,154.903,-55.029,4.59,1.6,154.934,19.471,4.78,.45,154.993,19.841,2.01,1.13,155.07,-47.699,5.66,1.67,155.228,-56.043,4.5,-.1,155.264,68.748,5.88,.24,155.544,41.23,5.73,.53,155.582,-41.65,4.82,1.09,155.582,41.499,3.06,1.6,155.742,-66.901,4.97,-.13,155.776,33.908,5.89,.15,155.86,-4.074,5.93,-.05,155.872,-38.01,5.34,.25,156.033,65.566,4.94,-.05,156.036,33.718,5.52,1.19,156.099,-74.032,3.99,.37,156.248,-58.576,5.93,.32,156.313,8.785,5.61,1.63,156.435,-7.06,5.6,1.53,156.478,33.796,4.72,.26,156.523,-16.836,3.83,1.46,156.704,-54.877,5.58,1.56,156.788,-31.068,4.28,1.43,156.852,-57.639,4.65,.47,156.855,-65.705,6,.09,156.867,41.601,6,.17,156.97,-58.739,3.81,.32,156.971,36.707,4.2,.91,157.219,-64.172,5.27,1.86,157.37,-2.739,5.19,-.05,157.371,-29.664,5.58,1.42,157.397,-30.607,5.57,-.04,157.423,84.252,5.52,.24,157.527,38.925,5.79,.09,157.573,-.637,5.08,-.14,157.584,-71.993,4.72,.04,157.657,55.98,4.82,.54,157.749,-13.588,5.59,-.03,157.759,-73.222,4.94,1.68,157.769,82.559,5.25,.4,157.841,-53.715,4.89,.5,157.964,32.38,5.9,.11,157.989,-45.067,5.76,-.19,158.006,-61.685,3.3,-.09,158.049,14.137,5.43,1.7,158.14,-44.618,5.91,.92,158.199,-58.667,5.98,.29,158.203,9.307,3.84,-.15,158.237,-47.003,5.02,1.04,158.308,40.426,4.72,.22,158.379,34.989,5.57,.03,158.504,-23.745,5.08,1.6,158.7,6.954,5.07,.92,158.759,8.65,5.67,.06,158.773,75.713,4.86,.96,158.79,57.083,5.16,.35,158.804,-39.563,5.5,3.02,158.867,-78.608,4.11,1.58,158.897,-57.558,4.45,1.6,159.085,-59.564,5.08,1.17,159.135,-12.23,5.71,.53,159.307,-27.413,4.87,1.63,159.326,-48.226,3.84,.3,159.363,-58.733,5.47,.5,159.389,-13.384,4.89,2.8,159.511,-57.256,5.89,-.13,159.646,-16.877,4.91,.92,159.68,31.976,4.68,.82,159.688,-59.183,4.69,1.56,159.748,-58.817,5.96,1.69,159.774,53.668,5.55,1.27,159.782,37.91,5.84,.59,159.827,-55.603,4.29,1.02,160.048,-65.1,5.51,-.16,160.451,68.444,5.74,1.31,160.465,-79.783,5.97,-.07,160.486,65.716,5.12,1.21,160.559,-64.466,4.76,-.14,160.669,-59.216,5.36,.21,160.68,-32.716,5.63,.01,160.739,-64.394,2.74,-.22,160.758,26.326,5.51,.16,160.767,69.076,5.01,1.41,160.837,4.748,5.77,1.17,160.854,23.188,5.08,.04,160.885,-60.567,4.58,1.7,160.887,46.204,5.18,.32,160.931,57.199,5.79,-.04,160.963,-64.249,5.74,.01,161.029,-63.961,4.8,-.13,161.267,67.411,5.95,2.38,161.318,-80.47,5.46,.96,161.446,-80.54,4.45,-.19,161.466,30.682,5.36,-.05,161.569,-64.515,5.33,-.1,161.602,18.892,5.5,1.13,161.605,14.195,5.49,.91,161.623,-64.263,5.23,-.08,161.692,-49.42,2.69,.9,161.713,-64.383,4.87,-.15,161.717,-17.297,5.44,.11,161.739,-56.757,5.14,-.08,162.023,-59.919,5.98,.27,162.059,-31.688,5.87,.03,162.169,-1.959,5.92,1.61,162.314,10.545,5.32,.04,162.352,-59.324,5.85,.01,162.406,-16.194,3.11,1.23,162.431,-9.853,5.85,1.07,162.488,-34.058,5.61,.04,162.575,-8.898,5.8,.16,162.773,-3.093,5.95,1.48,162.796,56.582,5.66,1.13,162.849,59.32,5.57,1.16,163.129,-57.24,5.26,.13,163.328,34.215,3.79,1.04,163.373,-20.139,5.23,.48,163.374,-58.853,3.78,.94,163.378,69.854,5.91,1.01,163.393,54.585,5.12,1.35,163.425,-70.72,5.99,-.02,163.432,-2.129,5.45,.97,163.495,43.19,4.66,-.04,163.574,-13.758,5.65,.83,163.623,-61.827,5.95,1.74,163.742,34.035,5.73,1.03,163.822,-60.517,5.93,1.06,163.903,24.75,4.3,.02,163.927,.737,5.91,.42,163.935,33.507,5.02,1.1,164.006,6.185,5.91,1.26,164.179,-37.138,4.6,1.01,164.283,-50.765,5.9,.17,164.807,-33.738,5.7,.37,164.867,40.43,5.03,.62,164.879,-16.354,5.88,1.6,164.887,36.093,5.99,1.59,164.944,-18.299,4.08,1.08,164.997,-43.807,5.81,-.06,165.039,-42.226,4.37,.12,165.049,-14.083,5.86,1.5,165.061,45.526,5.47,1.47,165.14,3.618,4.84,1.14,165.187,6.101,4.98,.17,165.21,39.212,5.06,.26,165.457,-2.485,4.73,1.59,165.46,56.382,2.34,.03,165.582,20.18,4.42,.05,165.812,-11.303,5.51,.94,165.903,-.001,5.95,1.22,165.932,61.751,1.81,1.06,166.13,-47.679,5.67,.26,166.226,-35.805,5.43,.02,166.254,7.336,4.62,.33,166.333,-27.294,4.92,.37,166.49,-27.288,5.69,-.07,166.635,-62.424,4.62,.99,166.708,-70.878,5.58,-.07,166.726,1.956,5.52,.95,166.82,-42.639,5.15,.03,167.142,-61.947,5.11,.2,167.148,-58.975,3.93,1.23,167.183,-28.081,5.43,.07,167.204,24.659,5.7,.08,167.329,36.309,5.71,1.4,167.41,43.208,5.89,1.56,167.416,44.498,3,1.14,167.472,-32.367,5.79,.03,167.915,-22.826,4.46,.03,168.138,-49.101,5.37,.17,168.15,-60.318,4.59,.54,168.188,-64.17,5.22,-.08,168.311,-44.372,5.77,1.66,168.378,-59.619,5.74,-.11,168.414,-53.232,5.75,1.31,168.44,-.07,5.4,-.02,168.508,8.061,5.79,1.13,168.527,20.524,2.56,.13,168.56,15.43,3.33,-0,168.801,23.096,4.56,1.66,168.966,13.308,5.31,1.19,169.165,-3.652,4.45,.21,169.174,49.476,5.88,1.1,169.322,2.011,5.18,1.51,169.547,31.531,3.79,.61,169.62,33.094,3.49,1.4,169.729,1.65,5.9,1.04,169.783,38.186,4.76,.11,169.819,-64.582,5.99,.47,169.835,-14.778,3.56,1.11,170.252,-54.491,3.9,-.16,170.284,6.029,4.05,-.06,170.707,43.483,4.99,1,170.784,-56.779,5.82,-0,170.803,-36.165,5,1.46,170.839,-64.955,5.09,-.06,170.841,-18.78,5.08,.44,170.981,10.53,4,.42,171.01,1.408,5.39,.94,171.046,-72.257,5.55,.02,171.153,-10.859,4.81,1.56,171.22,-17.684,4.06,.22,171.245,11.43,5.8,1.38,171.373,-36.063,5.21,.98,171.388,-37.748,5.87,1.5,171.402,16.456,5.58,.39,171.43,-63.972,5.18,.49,171.488,55.85,5.73,.99,171.648,-61.115,5.22,-.08,171.697,-53.16,5.8,.52,171.79,-12.357,5.93,.49,171.984,2.856,4.95,1,172.146,-42.674,5.14,-.03,172.267,39.337,5.3,.02,172.269,61.778,5.83,.38,172.411,-24.464,5.77,.07,172.424,15.413,5.74,1.37,172.579,-3.003,4.77,1.53,172.621,18.41,5.54,1.06,172.63,43.173,5.94,.52,172.851,69.331,3.82,1.61,172.942,-59.442,5.07,1.03,172.953,-59.516,5.12,.43,173.068,-29.261,4.93,.54,173.083,-66.962,5.89,1.14,173.086,61.083,5.46,.52,173.198,-7.827,5.94,1.38,173.2,-40.436,5.64,1.58,173.226,-31.087,5.13,1.58,173.25,-31.858,3.54,.95,173.405,-40.587,5.39,.12,173.591,3.06,5.76,.48,173.623,-32.831,5.96,.81,173.677,16.797,5.95,-.16,173.69,-54.264,4.62,-.08,173.737,-49.136,5.5,1.04,173.77,54.785,5.63,1.03,173.805,-47.373,5.64,1.68,173.945,-63.02,3.11,-.04,173.982,-47.642,5.26,.26,174.012,69.323,5.19,.97,174.075,27.781,5.8,.25,174.093,-61.052,5.84,-.1,174.146,-33.57,5.71,1.02,174.171,-9.802,4.7,-.07,174.237,-.824,4.3,.98,174.252,-61.283,5.14,1.1,174.315,-75.897,5.64,.36,174.392,-47.747,5.46,1.23,174.452,-67.62,5.94,1.01,174.53,-61.827,5.15,-.04,174.586,43.625,5.56,.35,174.615,8.134,5.24,1.5,174.667,-13.202,5.48,.52,174.873,-65.398,5.01,.8,175.053,-34.745,4.7,-.07,175.177,-53.969,5.95,1.67,175.196,21.353,5.26,.98,175.224,-62.09,4.93,1.11,175.263,34.202,5.31,.72,175.333,-43.096,5.54,.04,175.393,31.746,5.73,.44,175.433,-32.499,5.2,1.48,175.618,66.745,5.32,1.27,175.863,-37.19,5.98,1.45,175.88,-62.489,5,.78,176.191,-18.351,4.71,.96,176.321,8.258,4.84,.17,176.402,-66.729,3.63,.16,176.433,-45.69,5.28,-.12,176.465,6.529,4.04,1.5,176.513,47.779,3.69,1.18,176.628,-61.178,4.11,.9,176.63,-40.5,4.89,.66,176.732,55.628,5.27,1.28,176.83,-57.697,5.42,1.66,176.979,8.246,5.31,.04,176.996,20.219,4.5,.55,177.061,-66.815,4.75,1.52,177.161,14.284,5.9,.3,177.188,-26.75,5.1,1.59,177.265,14.572,2.14,.09,177.421,-63.788,4.3,-.15,177.424,34.932,5.73,.47,177.486,-70.226,4.98,1.36,177.614,-62.649,5.68,.23,177.674,1.765,3.59,.52,177.759,-5.333,5.62,1.06,177.786,-45.173,4.47,1.28,177.923,-30.835,5.85,.55,177.963,-65.206,4.89,-.12,178.043,-56.988,5.56,.07,178.227,-33.908,4.29,-.1,178.458,53.695,2.41,.04,178.677,-25.714,5.26,.88,178.75,-63.279,5.89,.21,178.763,8.444,5.58,.94,178.917,-28.477,5.93,1.5,178.919,15.647,5.53,.12,178.993,56.599,5.83,1.1,179.004,-17.151,5.17,-.02,179.417,-62.449,5.59,-.15,179.563,-56.317,5.44,-.06,179.699,-64.34,5.59,.17,179.823,33.167,5.95,1.15,179.907,-78.222,4.88,-.05,179.987,3.655,5.36,-0,180.185,-10.446,5.54,.76,180.213,-19.659,5.28,-.19,180.218,6.614,4.65,.12,180.415,36.042,5.59,1.02,180.528,43.046,5.22,.28,180.657,-69.192,5.89,-.08,180.756,-63.313,4.32,.28,180.915,-42.434,5.15,.42,181.069,21.459,5.89,.25,181.08,-63.166,4.72,-.08,181.162,-68.329,5.34,-.01,181.194,-76.519,5.04,1.49,181.238,-60.968,5.95,1.69,181.302,8.733,4.12,.97,181.313,76.906,5.78,1.03,181.596,-65.71,5.95,.61,181.72,-64.614,4.14,.35,181.958,-75.367,5.17,1.28,182.022,-50.661,4.46,-.16,182.061,-48.693,5.34,-.01,182.09,-50.722,2.58,-.13,182.103,-24.729,4.02,.33,182.224,-44.326,5.75,.24,182.227,-41.232,5.51,-.1,182.422,1.898,5.95,1.12,182.514,5.807,5.72,.35,182.531,-22.62,3.02,1.33,182.75,81.71,6,1.62,182.766,-23.602,5.45,.06,182.913,-52.368,3.97,-.16,182.963,25.87,5.66,1.4,183.039,20.542,5.6,.96,183.05,77.616,5.14,.36,183.092,-62.951,5.91,.25,183.354,-38.929,5.77,-.14,183.358,10.262,5.85,.26,183.511,-45.724,5.31,1.4,183.748,-20.844,5.82,1.05,183.785,70.2,5.72,1.18,183.786,-58.749,2.79,-.19,183.857,57.033,3.32,.08,183.952,-17.542,2.58,-.11,184.001,14.899,5.09,.07,184.031,40.66,5.69,1.59,184.086,23.945,4.93,.96,184.126,33.062,4.99,1.14,184.373,53.191,5.8,1.33,184.377,28.937,5.71,.16,184.393,-67.961,4.06,1.6,184.587,-79.312,4.24,-.12,184.609,-64.003,4.06,-.17,184.668,-.787,5.9,.17,184.708,75.161,5.47,.05,184.749,-55.143,5.01,1.6,184.953,48.984,5.28,1.62,184.976,-.667,3.89,.03,185.045,-22.176,5.94,.82,185.082,26.619,5.52,1.09,185.087,3.313,4.97,1.17,185.14,-22.216,5.2,-.09,185.179,17.793,4.72,1.01,185.212,57.864,5.54,1.45,185.232,-13.566,5.14,1.05,185.34,-60.401,3.59,1.39,185.489,-56.374,5.91,1.53,185.531,-67.522,5.15,.2,185.55,-68.307,5.73,1.04,185.626,25.846,4.78,.52,185.706,-57.676,5.38,-.1,185.84,-24.841,5.66,1.15,185.898,-35.413,5.32,-.07,185.936,-38.911,5.79,-.06,186.006,51.562,4.76,.88,186.077,26.099,5.17,.08,186.263,56.778,5.82,1.62,186.299,-11.611,5.95,.04,186.341,-35.186,5.71,-.07,186.462,39.019,5.01,.95,186.6,27.268,4.92,.28,186.632,-51.451,4.82,-.14,186.65,-63.099,.77,-.24,186.715,-32.83,5.56,.01,186.734,28.268,4.35,1.13,186.747,26.826,4.98,.09,186.87,-58.992,5.38,1.54,186.896,55.713,5.68,1.58,187.01,-50.231,3.91,-.19,187.094,-39.041,5.45,-.07,187.228,25.913,5.29,-.06,187.363,24.109,5.47,.45,187.43,20.896,5.68,.09,187.466,-16.515,2.94,-.01,187.476,-56.525,5.78,1.57,187.489,58.406,5.37,.2,187.491,-41.736,6,1.51,187.528,69.201,5.01,1.62,187.573,-23.696,5.63,1.67,187.752,24.567,5.47,.06,187.792,-57.113,1.59,1.6,187.918,-59.424,5.49,.62,187.984,-63.506,5.96,.26,188.018,-16.196,4.3,.39,188.042,-73.001,5.88,1.08,188.117,-72.133,3.84,-.16,188.15,-13.859,5.74,.38,188.371,69.788,3.85,-.12,188.393,-12.83,5.58,.86,188.412,33.248,5.42,1.01,188.436,41.358,4.24,.59,188.445,-9.452,5.48,-.04,188.597,-23.397,2.65,.89,188.677,-44.673,5.76,.68,188.683,70.022,4.95,1.31,188.713,22.629,4.8,.01,188.782,18.377,5.03,1.15,188.784,21.881,5.86,1.24,188.94,-41.022,5.12,.22,189.004,-39.87,5.78,0,189.197,-5.832,5.88,.07,189.243,17.09,5.7,1.44,189.296,-69.136,2.69,-.18,189.426,-27.139,5.41,.33,189.426,-48.541,3.85,.05,189.593,1.855,5.68,1.59,189.686,-18.25,6,.31,189.764,-30.422,5.86,1.21,189.78,21.063,5.49,.98,189.811,-7.996,4.66,1.24,189.969,-39.987,4.63,-.08,190.316,-13.014,5.17,.43,190.346,-46.146,5.84,1.48,190.379,-48.96,2.2,-.02,190.415,-1.449,2.74,.37,190.471,10.236,4.88,.08,190.486,-59.686,4.91,-.04,190.488,6.807,5.57,0,190.648,-48.813,4.66,1.07,190.709,-63.059,5.27,.2,190.788,-56.176,5.99,-.07,190.909,-1.577,5.91,.85,191.002,-28.324,5.46,1.35,191.248,39.279,5.95,.56,191.283,45.44,5.42,2.99,191.404,7.673,5.22,.32,191.409,-60.981,4.69,1.05,191.57,-68.108,3.04,-.18,191.594,9.54,5.65,.99,191.595,-56.489,4.62,-.15,191.661,16.578,5.12,1.35,191.693,-33.316,5.87,1.33,191.829,62.781,5.88,.21,191.893,66.79,5.43,1.57,191.93,-59.689,1.25,-.24,192.109,-27.597,5.65,.95,192.164,60.32,5.83,.47,192.226,14.123,5.71,.02,192.278,83.418,5.92,.01,192.307,83.413,5.38,.03,192.323,27.552,5.76,.05,192.437,-71.986,5.55,1.15,192.545,37.517,5.87,.17,192.672,-33.999,4.9,-.03,192.741,-52.787,5.7,.13,192.825,-60.33,5.71,.34,192.925,27.541,4.93,.68,192.987,-39.68,5.99,-.1,193.267,-54.953,5.91,1.31,193.279,-48.943,4.33,1.34,193.324,21.245,4.89,.9,193.341,-60.328,5.75,.29,193.359,-40.179,4.25,.22,193.454,-60.376,5.89,.2,193.507,55.96,1.76,-.02,193.578,-11.649,6,.07,193.588,-9.539,4.77,1.59,193.648,-57.178,4.03,-.18,193.654,-57.169,5.08,-.09,193.663,-59.147,4.62,-.15,193.736,47.197,5.75,1.45,193.745,-85.123,5.45,.99,193.744,-44.152,5.89,.63,193.831,-42.916,5.46,1.67,193.869,65.439,5.23,.3,193.901,3.397,3.39,1.57,193.988,-56.836,5.34,.01,194.002,38.315,5.61,.34,194.007,38.318,2.89,-.12,194.073,54.099,5.84,.2,194.132,-72.185,5.93,1.11,194.268,-51.199,5.17,-.07,194.697,75.472,6,1.03,194.731,17.409,4.76,1.57,194.915,-3.812,5.79,.2,194.98,66.597,5.37,1.28,195.069,30.785,4.88,1.17,195.15,-3.369,5.99,1.12,195.182,56.366,4.93,.37,195.29,17.123,5.97,.97,195.544,10.959,2.85,.93,195.568,-71.549,3.61,1.19,195.772,-71.476,5.93,0,195.889,-49.527,4.83,.03,195.942,-20.584,5.58,.55,196.435,35.799,5.2,-.06,196.468,45.269,5.64,1.14,196.57,-48.463,4.71,-.15,196.589,21.153,6,.39,196.594,22.616,5.53,1.46,196.646,-41.588,5.59,1.05,196.726,-35.862,5.63,.05,196.728,-49.906,4.27,-.18,196.795,27.625,4.8,1.48,196.851,-59.861,5.98,.43,196.91,-53.46,5.7,-.06,196.974,-10.74,5.15,1.14,197.03,-65.306,5.44,-.03,197.135,-8.984,5.57,1.18,197.264,-23.118,4.94,1.05,197.302,10.023,5.79,1.02,197.439,-10.329,5.95,1.49,197.449,16.849,5.91,1.45,197.488,-5.539,4.38,-.01,197.497,17.529,4.32,.46,197.513,38.499,5.91,.29,197.787,-42.233,5.78,.52,197.847,-43.369,5.24,1.05,197.964,-69.942,5.92,.41,197.968,27.878,4.23,.57,198.015,-16.199,5.04,.46,198.013,-37.803,4.85,.69,198.073,-59.921,4.58,-.07,198.137,11.556,5.76,1.5,198.203,-66.227,5.91,.05,198.347,-50.7,5.9,-.01,198.429,40.153,4.94,1.06,198.545,-19.931,5.31,.86,198.55,-58.684,5.91,1.08,198.563,-59.103,4.9,.49,198.572,-78.448,5.84,1.04,198.63,11.332,5.64,1.51,198.68,-48.957,5.84,1.06,198.812,-67.895,4.79,-.08,198.883,40.855,5.77,.2,198.995,-19.943,5.21,1.01,199.194,9.424,5.19,.58,199.221,-31.506,5.1,.96,199.304,-66.783,4.86,1.48,199.308,-43.98,5.82,.19,199.315,13.676,5.33,1.3,199.386,40.573,4.72,.31,199.401,5.47,4.78,1.64,199.56,49.682,5.14,-.05,199.601,-18.311,4.74,.71,199.615,34.098,5.81,1.37,199.73,-23.172,2.99,.92,200.079,40.151,5.6,1.2,200.149,-36.712,2.75,.07,200.158,-52.748,5.47,-.12,200.201,-55.801,6,.24,200.24,-46.88,5.76,1.11,200.423,2.087,5.69,.04,200.54,5.155,5.89,.11,200.568,-52.183,5.81,.07,200.658,-60.988,4.52,-.14,200.755,-17.735,5.36,.99,200.829,-4.924,5.88,1.43,200.981,54.925,2.23,.06,201.002,-64.536,4.52,.82,201.138,-5.164,5.76,.41,201.278,23.854,5.75,.09,201.28,-74.888,5.04,1.11,201.298,-11.161,.98,-.23,201.306,54.988,3.99,.17,201.308,-64.485,5.32,.41,201.46,-70.627,5.65,-.02,201.532,-39.755,5.11,1.18,201.534,72.391,5.82,1.65,201.548,-1.192,5.97,.18,201.569,46.028,5.88,.98,201.68,-12.708,5.27,1.48,201.734,-41.498,5.69,1.48,201.737,78.644,5.74,.77,201.863,-15.974,4.76,1.1,202.107,13.779,4.97,.71,202.113,59.946,5.4,-.01,202.304,10.818,5.65,1.05,202.355,-51.165,5.04,.06,202.761,-39.407,3.9,1.19,202.991,-6.256,4.68,1.61,203.15,-28.693,5.69,.04,203.215,-15.363,5.52,1.23,203.242,-10.165,5.21,.96,203.53,55.348,5.6,-.01,203.533,3.659,4.92,.03,203.614,49.016,4.68,.13,203.668,-13.214,5.92,.02,203.673,-.596,3.38,.11,203.699,37.182,4.91,.4,203.88,-5.396,5.7,.95,204.202,-26.495,5.73,.22,204.246,24.613,5.72,1.59,204.275,-44.143,5.96,.94,204.296,71.242,5.5,1.22,204.302,-61.692,5.63,.49,204.348,-46.428,5.91,-.11,204.365,36.295,4.82,.24,204.675,-29.561,5.81,.43,204.704,-57.623,6,1.14,204.877,52.921,5.46,.11,204.894,10.746,5.57,.35,204.952,-40.052,5.61,1.3,204.972,-53.466,2.29,-.17,204.999,-49.95,5.74,1.5,205.045,-64.577,5.79,.4,205.169,19.956,5.73,.02,205.185,54.682,4.63,1.63,205.231,-85.786,5.56,.18,205.26,22.496,5.63,1.01,205.375,64.822,5.85,.07,205.403,-8.703,5.03,1.62,205.436,-54.559,4.99,-.06,205.505,-58.787,5.38,-.03,205.596,82.752,5.92,.99,205.663,78.064,5.91,1,205.681,34.989,5.98,.86,205.729,-41.401,5.96,1.02,205.734,-56.768,6,-.1,205.766,3.538,5.35,1.09,205.917,-42.068,5.96,-.07,206.124,-16.179,5.55,.81,206.404,-26.116,5.81,.02,206.422,-33.044,4.23,.39,206.485,-12.427,5.5,.9,206.556,41.089,5.88,.21,206.579,38.504,5.92,.95,206.649,54.433,5.68,-.04,206.664,-51.433,4.64,.95,206.68,25.702,5.97,.52,206.735,-36.252,5.15,-.01,206.749,38.543,5.51,1.04,206.816,17.457,4.5,.51,206.856,-17.86,5.41,1.62,206.865,-50.249,5.92,.28,206.885,49.313,1.85,-.1,206.911,-50.321,5.46,1.35,207.161,31.19,5.61,1.03,207.361,-34.451,4.19,1.52,207.369,15.798,4.05,1.52,207.376,-41.688,3.41,-.23,207.404,-42.474,3.47,-.17,207.429,21.264,4.92,1.43,207.44,61.489,5.97,.97,207.468,-18.134,4.96,1.06,207.603,5.497,6,.9,207.788,34.664,5.89,1.64,207.858,64.723,4.58,1.57,207.947,-46.899,5.77,-.15,207.948,-69.401,5.73,1.7,207.948,34.444,4.76,1.61,207.957,-32.994,4.32,-.15,208.02,-52.812,5.26,-.08,208.293,28.648,5.91,.2,208.302,-31.928,4.75,-.11,208.304,17.933,5.71,.84,208.387,-35.664,5.53,.44,208.43,-53.373,5.87,.01,208.463,53.729,5.7,-.03,208.488,-47.128,5.83,-.05,208.671,18.398,2.68,.58,208.676,-1.503,5.16,1.09,208.705,-67.652,5.74,1.49,208.801,-52.161,5.66,-.07,208.885,-47.288,2.55,-.18,208.912,-82.666,5.95,1.41,209.082,-46.593,5.82,1.14,209.116,1.051,5.9,.22,209.137,-54.705,6,.78,209.142,27.492,5.02,1.44,209.412,-63.687,4.71,1.07,209.568,-42.101,3.83,-.22,209.63,-24.972,5.2,-.09,209.662,21.696,5.76,-0,209.67,-44.804,3.87,-.21,209.823,-50.37,5.92,.96,210,-25.01,5.77,.48,210.219,-66.269,5.96,.35,210.335,8.895,5.98,.09,210.412,1.544,4.23,.12,210.431,-45.603,4.34,.6,210.595,-27.43,5.47,1.33,210.86,-56.213,5.93,1.21,210.956,-60.373,.61,-.23,211.097,64.376,3.67,-.05,211.333,-76.797,5.69,1.24,211.512,-41.18,4.36,-.2,211.593,-26.682,3.25,1.09,211.671,-36.37,2.06,1.01,211.678,-9.313,5.46,.35,211.982,43.855,5.13,1.49,212.072,49.458,5.26,1.64,212.212,77.547,4.8,1.37,212.396,-51.505,5.96,-.05,212.478,-53.439,4.74,.94,212.6,25.092,4.82,.54,212.71,-16.302,4.93,1.68,213.017,69.433,5.18,1.59,213.066,2.409,4.99,-.12,213.192,-27.261,5.07,1.13,213.224,-10.274,4.18,1.32,213.318,-53.666,5.53,1.44,213.371,51.79,4.53,.23,213.42,-.846,5.89,.49,213.522,12.959,5.53,.54,213.678,-41.837,5.61,.93,213.712,10.101,5.29,1.01,213.738,-57.086,5.03,-.07,213.85,-18.201,5.53,0,213.915,19.182,-.05,1.24,214.004,-6,4.07,.51,214.041,51.367,4.75,.24,214.096,46.088,4.18,.09,214.161,-66.588,5.72,-.1,214.369,15.263,5.84,1.68,214.499,35.51,4.8,1.06,214.558,-81.008,4.89,.24,214.659,-18.716,5.86,.01,214.754,-25.815,5.87,.52,214.778,-13.371,4.52,.13,214.818,13.004,5.41,.39,214.85,-37.003,5.93,.08,214.851,-46.058,3.55,-.18,214.885,-2.265,5.14,1.02,214.939,16.307,4.84,1.23,214.965,-61.273,5.22,.28,215.04,-43.059,5.55,.91,215.081,-56.386,4.3,.08,215.139,-37.885,4.05,-.03,215.177,-45.187,4.78,.31,215.582,-34.787,5.57,-.09,215.596,-80.109,5.06,-.11,215.655,-58.459,4.76,.8,215.759,-39.512,4.41,-.18,215.774,-27.754,4.78,1.3,215.845,8.447,4.86,.01,215.952,-53.176,5.99,1.1,216.004,8.244,5.94,.07,216.047,5.82,5.1,.12,216.203,-24.806,5.34,.96,216.276,-68.195,5.56,.43,216.299,51.851,4.04,.5,216.534,-45.221,4.56,-.15,216.545,-45.379,4.33,.43,216.614,19.227,5.4,.23,216.73,-83.668,4.31,1.3,216.78,-65.822,5.87,1.5,216.801,-46.134,5.83,.31,216.881,75.696,4.25,1.43,217.043,-29.492,4.97,-.07,217.051,-2.228,4.81,.69,217.158,49.845,5.58,.86,217.174,-6.901,5.42,1.49,217.46,.829,5.96,.16,217.536,-45.321,5.51,-.09,217.587,-49.519,5.38,.06,217.795,-38.87,5.99,1.06,217.819,-67.717,5.84,1.01,217.958,30.371,3.57,1.3,218.019,38.308,3.04,.19,218.084,26.677,6,.23,218.129,55.398,5.74,1.53,218.136,22.26,5.91,.39,218.154,-50.457,4.44,-.18,218.375,-52.679,5.86,1.08,218.385,-54.999,5.86,.48,218.665,49.368,5.74,1.56,218.67,29.745,4.47,.36,218.877,-42.158,2.33,-.16,218.881,-41.517,5.88,-.09,219.079,-46.245,5.55,1.49,219.184,-40.212,5.74,-.11,219.334,-46.133,5.39,.93,219.472,-49.426,4.05,-.15,219.553,43.642,5.74,1.48,219.558,18.298,5.9,1.1,219.563,54.023,5.83,.01,219.709,44.404,5.39,.03,219.896,-60.837,1.35,.9,219.902,-60.834,-.01,.71,220.177,13.534,5.93,.24,220.181,16.418,4.49,-0,220.256,-36.135,5.67,-.08,220.287,13.728,3.78,.04,220.411,8.162,4.86,.99,220.431,11.661,5.55,.94,220.482,-47.388,2.3,-.15,220.49,-37.794,4.01,-.16,220.627,-64.975,3.18,.26,220.765,-5.658,3.87,.39,220.806,-24.998,5.7,.01,220.856,26.528,4.8,1.67,220.914,-35.174,4.06,1.36,220.935,40.459,5.72,1.4,221.247,-35.192,4.92,.01,221.247,27.074,2.35,.97,221.31,16.964,4.6,.97,221.322,-62.876,5.36,.31,221.376,.717,5.68,-.02,221.5,-25.443,5.15,.32,221.525,15.132,5.78,1.33,221.528,-23.153,5.8,.98,221.562,1.893,3.73,-.01,221.621,-47.441,5.74,.07,221.755,-52.383,5.22,.98,221.771,-38.291,5.9,1.34,221.844,-25.624,5.61,-.04,221.937,-26.087,5.23,.94,221.965,-79.045,3.83,1.43,221.99,-26.646,5.76,-.01,222.159,-36.635,5.89,1.37,222.186,-66.594,5.91,-.11,222.328,46.116,5.76,.48,222.328,-24.252,5.68,1.27,222.329,-14.149,5.32,.07,222.422,48.721,5.68,.5,222.493,28.616,5.8,.05,222.566,23.912,5.86,.58,222.572,-27.96,4.42,1.37,222.585,82.512,5.63,.67,222.624,37.272,5.47,1.03,222.672,-15.997,5.15,.4,222.676,74.156,2.07,1.47,222.72,-16.042,2.75,.15,222.755,-2.299,4.93,.99,222.847,19.101,4.54,.72,222.86,59.294,5.48,1.37,222.91,-43.575,4.32,-.15,223.147,-63.81,5.91,.66,223.213,-37.803,5.02,-.15,223.307,-73.19,5.59,.82,223.349,19.153,6,.84,223.584,-24.642,5.27,1.34,223.595,-11.898,5.78,.98,223.658,-33.301,5.85,1.43,223.894,-60.114,5.18,1.16,223.936,-33.856,5.32,.05,224.055,14.446,5.9,-.03,224.072,-52.809,5.38,.14,224.096,49.628,5.63,.53,224.134,-47.879,5.62,-.04,224.183,-62.781,5.08,-.02,224.192,-11.41,5.48,1.49,224.296,-4.346,4.47,.32,224.299,16.388,5.72,.95,224.367,-21.416,5.72,1.02,224.388,-.168,5.51,1.13,224.396,65.933,4.63,1.59,224.471,-76.663,5.37,1.44,224.633,-43.134,2.68,-.18,224.664,-27.657,5.65,.26,224.723,-11.144,5.88,1.27,224.79,-42.104,3.13,-.21,224.846,4.568,5.91,1.61,224.904,39.265,5.64,.34,225.047,-77.161,5.92,1.05,225.243,-8.519,4.91,0,225.305,-38.058,5.88,1.25,225.333,-2.755,5.52,1.69,225.363,60.205,5.91,.11,225.454,-.14,5.71,1.51,225.462,-83.228,5.65,.96,225.487,40.391,3.49,.96,225.527,-28.061,5.83,.16,225.527,25.008,4.8,1.51,225.725,2.091,4.39,1.03,225.747,-32.643,5.45,-.13,225.775,35.206,5.52,1.02,225.947,47.654,4.83,.65,226.018,-25.282,3.25,1.67,226.111,26.948,4.52,1.24,226.196,-83.038,5.65,1.27,226.201,-64.031,5.16,.94,226.28,-47.051,3.91,-.14,226.33,-41.067,5.13,1.01,226.358,48.151,5.59,-.01,226.57,54.556,5.24,.96,226.638,-30.919,5.97,-.08,226.657,-16.257,5.19,1.59,226.825,24.869,4.93,.43,226.858,-49.089,5.77,.92,227.05,-40.584,5.75,-.11,227.099,26.301,5.67,1.24,227.148,25.109,5.82,1.23,227.163,-42.868,5.85,-.12,227.211,-45.28,4.07,-.16,227.375,-67.084,5.76,.68,227.53,-38.792,5.98,.87,227.578,-26.333,5.75,1.04,227.787,-84.788,5.88,-.03,227.817,-55.346,5.45,1.12,227.984,-48.738,3.88,-.03,227.99,-48.744,5.7,.14,228.018,18.976,5.9,1.41,228.055,-19.792,4.54,-.07,228.071,-52.099,3.41,.92,228.207,-44.5,4.83,-.18,228.472,-26.194,5.84,1.14,228.525,31.788,5.98,1.55,228.58,-70.079,5.75,3.27,228.621,29.164,5.28,.06,228.655,-31.519,4.91,.37,228.66,67.347,5.15,.55,228.797,4.939,5.32,1.09,228.876,33.315,3.46,.96,228.954,.372,5.62,.18,228.974,-48.074,5.96,.21,229.017,-41.491,5.15,.56,229.096,-22.399,5.52,1.36,229.153,-60.904,5.74,-.06,229.237,-60.957,5.04,-.08,229.252,-9.383,2.61,-.07,229.274,71.824,5.02,1.37,229.379,-58.801,4.07,.09,229.412,-63.611,4.85,1.26,229.458,-30.149,4.35,1.1,229.602,20.573,5.68,.97,229.609,-.461,5.88,1.51,229.633,-47.875,4.27,-.09,229.705,-60.496,5.43,-.09,229.727,-68.68,2.87,.01,229.735,-40.788,5.59,-.1,229.828,1.765,5.04,.54,230.022,51.959,5.65,.12,230.036,29.616,5.51,1.01,230.182,71.834,3,.06,230.258,.715,5.35,1.19,230.282,-5.825,5.54,1.05,230.343,-40.648,3.22,-.23,230.452,-36.261,3.57,1.53,230.452,32.934,5.38,-.05,230.451,-48.318,5.65,.64,230.535,-47.928,4.99,.52,230.655,62.047,5.99,-.03,230.656,39.581,5.56,1.63,230.66,63.341,5.72,1.31,230.67,-44.69,3.37,-.19,230.789,-36.858,4.54,-.15,230.794,-60.657,5.65,.49,230.801,30.288,4.99,.58,230.844,-59.321,4.48,.17,230.968,-12.37,5.72,1.04,231.049,-10.322,4.92,.45,231.123,37.377,4.31,.31,231.188,-39.71,5.36,-.09,231.232,58.966,3.29,1.17,231.334,-38.734,4.6,0,231.447,15.428,5.16,1.65,231.561,-68.309,5.89,1,231.572,34.336,5.46,1.41,231.826,-36.768,5.46,-.15,231.888,-64.531,5.71,1.65,231.957,29.106,3.66,.32,231.964,60.67,5.9,1.44,232.064,-16.716,5.64,1.54,232.159,1.842,5.15,.24,232.351,-46.733,5.26,1.73,232.668,-16.61,5.82,1.06,232.732,40.833,5.04,1.59,232.732,64.209,5.74,.98,232.854,77.349,5,1.54,232.878,-73.39,5.4,-.15,232.946,40.899,4.98,.09,233.153,-19.671,5.5,.2,233.23,-16.853,5.53,-.15,233.232,31.359,4.14,-.13,233.241,-1.186,5.5,1.09,233.507,-40.066,5.82,1.7,233.545,-10.065,4.61,1,233.611,-9.183,5.16,-.09,233.656,-28.047,5.13,1.31,233.672,26.715,2.22,.03,233.701,10.539,3.8,.27,233.785,-41.167,2.8,-.22,233.812,39.01,5.14,1.65,233.817,53.922,5.97,1.18,233.882,-14.79,3.91,1.01,233.972,-44.958,4.55,-.17,233.988,54.631,5.77,.05,234.05,-44.397,5.44,1.5,234.122,16.119,5.93,.35,234.123,10.01,5.26,.93,234.18,-66.317,4.11,1.16,234.256,-28.135,3.6,1.36,234.383,54.509,5.85,1.1,234.413,69.283,5.65,1.37,234.45,-23.142,5.79,1.07,234.457,40.353,5.25,.89,234.513,-42.567,4.34,1.41,234.568,46.798,5.76,.35,234.568,-21.016,5.82,1.08,234.642,50.423,5.84,.85,234.664,-29.778,3.66,-.18,234.706,-52.373,5.43,.01,234.727,-19.302,5.36,.88,234.844,36.636,4.64,-.1,234.942,-34.412,4.66,.96,234.986,-59.908,5.95,.51,235.07,-23.818,4.97,1.3,235.089,-73.447,5.64,-.04,235.246,16.025,6,.91,235.297,-44.661,4.64,.41,235.388,19.67,4.51,.06,235.448,12.848,5.34,.03,235.478,-76.082,5.95,-.03,235.478,18.464,5.8,.21,235.487,-19.679,4.75,1.57,235.66,-37.425,5.23,.99,235.671,-34.71,4.75,-.15,235.686,26.296,3.81,.02,235.712,52.361,5.48,-.04,235.82,-84.465,5.57,.12,235.997,32.516,5.57,1.08,236.008,2.515,5.86,.68,236.015,77.794,4.29,.04,236.018,-15.673,5.41,.24,236.067,6.426,2.63,1.17,236.094,-41.819,5.93,-.01,236.348,5.447,5.57,.04,236.524,-1.804,5.39,-.04,236.547,15.422,3.65,.07,236.611,7.353,4.42,.6,236.645,55.475,5.94,1.4,236.667,62.6,5.19,.06,236.684,-34.682,5.61,-.12,236.822,14.115,5.71,.09,236.908,55.377,5.85,.25,236.971,-65.442,5.54,.23,237.055,13.789,5.98,1.27,237.143,28.157,5.89,.61,237.185,18.142,4.09,1.62,237.237,-3.818,5.53,.12,237.399,26.068,4.59,.79,237.405,-3.43,3.54,-.04,237.49,-48.912,5.86,.07,237.529,-53.21,5.78,-.08,237.573,2.196,5.21,1.02,237.704,4.478,3.71,.15,237.74,-33.627,3.97,-.04,237.745,-25.751,4.63,-.07,237.778,-55.056,5.74,.02,237.808,35.657,4.79,1,237.815,-3.091,5.09,.14,237.816,20.978,4.74,1.53,237.881,-47.061,6,1.15,238.069,55.827,5.81,.97,238.169,42.452,4.6,.56,238.334,-20.167,5.04,-.01,238.403,-25.327,4.59,-.07,238.456,-16.729,4.13,1,238.475,-24.533,5.38,-.01,238.483,-23.978,5.41,-.03,238.644,20.311,5.45,1.59,238.658,43.139,5.35,1.65,238.665,-25.244,5.87,-.07,238.751,-19.383,5.95,-.01,238.786,-63.431,2.83,.32,238.873,-68.603,5.11,1.11,238.875,-26.266,5.63,.14,238.877,42.566,5.73,-.1,238.885,-60.178,5.78,.35,238.948,37.947,5.43,.35,239.025,-60.483,5.76,.09,239.113,15.662,3.85,.48,239.221,-29.214,3.87,-.2,239.223,-33.966,5.14,.13,239.226,-33.964,5.59,.07,239.311,14.415,5.54,1.14,239.339,-36.185,5.78,1.09,239.397,26.878,4.14,1.23,239.419,-20.983,5.84,.01,239.448,54.75,4.96,.27,239.547,-14.279,4.95,-.08,239.645,-24.831,5.43,-.09,239.713,-26.114,2.89,-.18,239.74,36.644,5.61,1.53,239.742,-65.038,5.74,-.07,239.876,-41.744,4.99,.99,240.031,-38.397,3.42,-.21,240.082,-16.533,5.47,.52,240.083,-22.622,2.29,-.12,240.198,-8.411,5.53,.04,240.213,4.427,5.82,1,240.261,33.303,5.39,.61,240.31,17.818,5.1,.99,240.361,29.851,4.98,-.05,240.472,58.565,4.01,.53,240.523,52.916,5.93,1.5,240.574,22.805,4.82,.07,240.7,46.037,4.72,-.09,240.804,-49.23,4.65,.9,240.831,36.632,5.79,.59,240.836,-25.865,4.96,1.23,240.851,-38.602,4.9,-.15,240.881,76.794,5.73,.05,240.884,-57.775,4.63,.25,240.893,-32.001,6,.47,241.09,-11.374,4.16,.46,241.153,-37.863,5.91,.41,241.359,-19.805,2.56,-.07,241.361,-19.802,4.9,-.02,241.483,-72.401,5.7,1.17,241.527,-23.606,5.9,-.07,241.582,67.81,5.44,-.02,241.623,-45.173,4.73,.23,241.648,-36.802,4.22,-.18,241.702,-20.669,3.93,-.05,241.818,-36.756,5.72,.3,241.851,-20.869,4.31,.83,241.902,-12.745,5.75,.02,241.906,9.892,5.63,.2,242.019,17.047,5,.93,242.032,-26.327,5.35,1.64,242.117,8.534,5.69,1.57,242.182,-23.685,5.86,.02,242.192,44.935,4.23,-.04,242.243,36.491,4.73,1.01,242.245,3.454,5.93,1.47,242.297,6.379,5.93,.99,242.327,-57.934,5.57,-.02,242.46,-3.467,5.39,1.45,242.469,-33.546,5.5,-.07,242.706,75.878,5.48,-.09,242.759,-29.416,5.09,1.13,242.824,-41.12,5.86,.27,242.909,23.495,5.74,1.52,242.948,42.375,5.89,1.46,242.95,36.425,5.62,1.35,242.999,-19.461,4,.08,243,-10.064,4.93,.09,243.031,-8.548,5.43,.12,243.067,-28.417,5.67,.01,243.076,-27.926,4.58,-.17,243.314,5.021,5.46,1.47,243.345,-55.541,5.78,.36,243.37,-54.63,4.95,1.02,243.462,-11.838,5.24,1.39,243.586,-3.694,2.73,1.58,243.593,-33.011,5.91,1.02,243.67,33.859,5.23,.6,243.814,-47.372,5.13,-.11,243.859,-63.686,3.86,1.1,243.869,18.808,5.72,1.13,243.905,-8.369,5.49,.65,243.957,-57.912,5.61,.14,244.18,-53.811,5.45,1.7,244.187,29.15,5.8,.06,244.254,-50.068,4.97,.79,244.273,-67.941,5.95,.16,244.314,59.755,5.37,1.55,244.376,75.755,4.95,.39,244.575,-28.614,4.8,.01,244.58,-4.692,3.23,.97,244.752,-14.873,5.97,1.48,244.797,49.038,5.93,1.37,244.823,-42.674,5.44,.1,244.886,-30.907,5.53,.47,244.935,46.313,3.91,-.15,244.96,-50.156,4.01,1.08,244.98,39.709,5.48,.41,245.087,-78.696,4.68,1.68,245.105,-55.14,5.76,.97,245.112,-78.668,5.27,1.41,245.159,-24.169,4.55,.76,245.297,-25.593,2.9,.3,245.453,69.109,5.26,1.11,245.48,19.153,3.74,.3,245.518,1.029,4.82,.34,245.524,30.892,4.86,.97,245.589,33.799,5.2,1.63,245.617,-49.572,5.32,-.05,245.621,-43.912,5.89,1.12,245.622,33.703,5.4,1.52,245.947,61.697,5.67,.96,245.998,61.514,2.73,.91,246.005,-39.193,5.37,.62,246.026,-20.037,4.48,1,246.045,6.948,5.83,.02,246.106,55.205,5.75,0,246.132,-37.566,5.42,-.1,246.166,-29.705,5.4,.62,246.351,37.394,5.53,.17,246.354,14.033,4.57,0,246.396,-23.447,4.57,.23,246.43,78.964,5.55,.25,246.756,-18.456,4.22,.22,246.796,-47.555,4.46,-.07,246.931,-7.598,5.24,1.72,246.951,-8.372,4.62,.18,246.989,-64.058,5.28,.38,246.996,68.768,4.94,-.05,247.06,-37.18,5.79,1.1,247.063,-58.6,5.67,.01,247.117,-70.084,4.9,.56,247.142,.665,5.41,1.46,247.161,41.882,4.83,1.29,247.352,-26.432,1.06,1.86,247.426,-46.243,5.35,.49,247.445,-14.551,5.66,.82,247.552,-25.115,4.79,-.12,247.555,21.49,2.78,.95,247.64,20.479,5.24,1.27,247.706,-61.633,5.19,1.24,247.728,1.984,3.82,.02,247.785,-16.613,4.29,.92,247.806,22.195,5.76,1.6,247.846,-34.704,4.24,-.17,247.924,-41.817,5.31,.3,247.947,45.598,5.61,.12,248.034,-21.466,4.45,.13,248.107,60.823,5.92,.04,248.149,5.521,5.63,-.04,248.151,11.488,4.84,1.5,248.363,-78.897,3.86,.92,248.521,-44.045,4.86,.04,248.526,42.437,4.2,-.01,248.581,-70.988,5.5,1.24,248.937,-65.495,5.5,.95,248.971,-28.216,2.82,-.21,249.047,46.613,5.83,1.04,249.048,52.9,5.53,-.06,249.057,52.924,5.07,-.03,249.089,-2.325,5.77,.83,249.094,-35.255,4.18,1.53,249.094,-42.859,5.46,.34,249.29,-10.567,2.54,.04,249.502,56.016,5.28,1.05,249.609,-43.398,5.83,-.05,249.687,48.928,4.86,1.56,249.772,-37.217,5.93,-.04,250.161,4.22,5.77,-0,250.23,64.589,4.84,1.21,250.322,31.603,2.81,.65,250.335,-48.763,5.57,.17,250.346,-68.296,5.89,-.08,250.393,-17.742,4.91,1.09,250.403,26.917,5.92,.4,250.418,-49.652,5.62,-.04,250.427,1.181,5.74,.34,250.439,-33.146,5.84,.65,250.474,-19.924,5.55,.44,250.724,38.922,3.48,.92,250.769,-77.517,4.23,1.06,250.776,77.514,5.99,.43,251.166,-53.152,5.96,1.23,251.178,-40.84,5.64,-.09,251.251,-28.51,5.99,.1,251.324,56.782,4.84,.38,251.344,15.745,5.6,1.64,251.458,8.583,5.15,1.53,251.493,82.037,4.21,.9,251.588,-58.504,5.74,-.1,251.667,-67.11,5.1,-.08,251.7,-39.377,5.48,.97,251.832,-58.341,5.55,-.1,251.832,42.239,5.86,1.5,251.943,5.247,5.22,-0,252.166,-69.028,1.91,1.45,252.309,45.983,4.82,.09,252.394,13.261,5.91,.01,252.447,-59.041,3.77,1.56,252.459,-10.783,4.64,.48,252.541,-34.293,2.29,1.14,252.581,7.248,5.48,.11,252.662,29.806,5.73,1.63,252.854,1.216,5.51,.06,252.891,-41.23,5.23,.05,252.939,24.656,5.03,1.25,252.968,-38.047,3,-.2,253.084,-38.017,3.56,-.21,253.242,31.702,5.34,.32,253.323,47.417,5.99,1.32,253.355,-20.416,5.86,.69,253.427,-43.051,5.95,1.64,253.499,-42.362,4.7,.44,253.501,-57.91,5.91,1.59,253.502,10.165,4.39,-.09,253.508,-41.806,5.46,.18,253.612,-42.479,5.84,.63,253.646,-42.361,3.62,1.39,253.649,-6.154,5.23,1.1,253.73,20.959,5.39,.97,253.744,-41.151,5.78,.13,253.842,18.433,5.35,1.41,253.853,-63.27,5.99,.06,254.007,65.135,4.88,.48,254.12,-52.284,5.94,-.07,254.2,-23.15,5.57,-.02,254.297,-33.26,5.48,1.61,254.417,9.375,3.19,1.16,254.575,-50.641,5.53,.02,254.655,-55.99,3.12,1.55,254.892,-69.268,5.79,-.1,254.896,-53.16,4.06,1.45,254.99,-25.092,5.88,1.61,255.026,-54.597,5.64,.19,255.04,-24.989,5.74,.41,255.072,30.926,3.92,-.02,255.112,-48.648,5.98,.88,255.154,-35.934,5.95,1.16,255.242,22.632,5.69,1.33,255.265,-4.223,4.82,1.48,255.401,33.568,5.27,.03,255.469,-32.144,5.03,-.1,255.578,25.506,5.76,1.02,255.783,14.092,4.97,1.6,255.786,-53.237,5.27,.5,255.914,13.605,5.91,.01,255.962,-38.153,5.91,.41,256.103,-57.712,5.73,-.1,256.206,-34.123,4.83,.26,256.32,.703,6,.58,256.334,54.47,4.91,.47,256.344,12.741,4.89,.12,256.384,-.892,5.63,.1,256.575,22.084,5.56,1.3,256.584,-37.228,5.98,.08,257.009,35.935,5.41,.31,257.062,-17.609,5.98,1.01,257.197,65.715,3.17,-.12,257.198,-30.404,5.93,.28,257.389,40.777,5.07,1.27,257.45,-10.523,5.43,.47,257.594,-15.725,2.43,.06,257.676,-44.558,5.06,.87,257.911,-48.873,5.94,1.79,258.038,-43.239,3.32,.44,258.067,-39.507,5.66,.04,258.116,10.585,5.32,1.59,258.136,62.874,5.54,.22,258.244,-32.438,5.95,.07,258.325,-67.197,5.87,1.07,258.662,14.39,2.78,1.16,258.758,24.839,3.12,.08,258.762,36.809,3.16,1.44,258.83,-33.548,5.6,-.06,258.834,-14.584,5.98,1.1,258.837,-26.603,4.33,.85,258.9,-38.594,5.95,.58,258.923,23.743,5.99,1.33,259.132,1.21,5.89,.02,259.153,-.445,4.72,1.12,259.265,-32.663,5.53,.51,259.332,33.1,4.8,-.17,259.418,37.291,4.64,.04,259.503,-24.287,5.14,1.05,259.521,17.318,6,.01,259.597,38.811,5.97,1.01,259.654,10.864,5.03,1.54,259.699,-44.13,5.76,-.05,259.702,28.823,5.68,.98,259.738,-34.99,5.91,1.08,259.766,-46.636,5.47,.76,259.802,-59.695,5.93,1.39,259.905,80.136,5.74,1.5,260.041,25.538,5.36,.06,260.079,18.057,5.01,1.65,260.088,46.241,5.51,1.59,260.165,32.468,5.38,.62,260.207,-12.847,4.32,.04,260.226,24.499,5.13,0,260.252,-21.113,4.39,.39,260.432,39.975,5.55,.67,260.439,53.42,5.69,1.46,260.498,-67.771,4.76,1.19,260.502,-25,3.27,-.19,260.524,-70.123,5.39,-.04,260.728,-37.221,5.91,1.07,260.73,-58.01,5.86,1.07,260.78,-56.526,5.76,.99,260.817,-47.468,5.21,-.1,260.84,-28.143,5.3,1.55,260.921,37.146,4.15,-.01,260.99,8.853,5.77,1.25,261.005,-62.864,5.69,-.15,261.027,22.96,5.7,.23,261.055,-44.163,5.1,-.05,261.078,-60.674,5.76,-.07,261.131,16.301,5.75,.07,261.175,-21.442,5.82,.94,261.325,-55.53,2.84,1.48,261.349,-56.378,3.31,-.15,261.422,60.048,5.65,.02,261.5,-50.633,5.19,1.05,261.593,-24.175,4.16,.28,261.629,4.14,4.34,1.48,261.658,-5.087,4.53,.39,261.684,48.26,5.83,.12,261.692,34.696,5.94,-.02,261.705,20.081,5.52,-.12,261.717,-45.843,5.28,-.06,261.802,-50.63,5.9,.06,261.839,-29.867,4.28,.4,261.906,-29.725,5.98,.01,261.99,-52.297,5.72,1.17,262.162,-55.17,5.93,1.11,262.207,.331,5.41,.24,262.234,-36.778,5.98,1.11,262.599,-1.063,5.31,.71,262.608,52.301,2.79,.95,262.685,26.111,4.41,1.43,262.691,-37.296,2.7,-.18,262.698,86.968,5.78,.24,262.731,31.158,5.63,.96,262.775,-60.684,3.6,-.1,262.839,2.724,5.57,.84,262.847,-56.921,5.99,-.04,262.854,-23.963,4.78,.02,262.864,-80.859,5.83,1.62,262.957,28.407,5.66,-0,262.96,-49.876,2.84,-.14,262.991,68.135,5.07,1.08,263.044,55.184,4.89,.25,263.054,86.587,4.35,.02,263.067,55.173,4.86,.28,263.28,41.243,5.72,1.09,263.281,-41.173,5.84,.04,263.345,19.257,5.65,.51,263.374,-5.745,5.61,.19,263.402,-37.104,1.62,-.23,263.414,16.318,5.68,1,263.653,9.587,5.8,.04,263.677,-32.582,5.69,.04,263.693,-11.242,5.54,.01,263.734,12.56,2.08,.15,263.748,61.875,5.23,.6,263.915,-46.506,4.56,-.02,264.137,-38.635,4.26,1.07,264.157,48.586,5.35,1.14,264.238,68.758,4.77,.43,264.287,72.456,5.87,1.02,264.33,-42.998,1.86,.41,264.364,-50.06,5.89,1.11,264.38,24.31,5.76,.11,264.397,-15.399,3.54,.26,264.401,-15.571,5.94,.36,264.461,-8.119,4.58,.13,264.523,-54.5,5.25,.2,264.54,-10.926,5.74,1.23,264.866,46.006,3.82,-.18,265.099,-49.416,4.76,.41,265.318,-46.922,5.78,-0,265.341,51.818,6,1.07,265.354,-12.875,4.24,.09,265.385,6.313,5.97,1.27,265.485,72.149,4.57,.43,265.492,72.157,5.81,.53,265.494,15.952,5.54,.39,265.618,24.564,5.56,1.44,265.622,-39.03,2.39,-.17,265.713,-36.946,5.53,1.55,265.84,24.328,5.73,.68,265.858,-21.683,4.86,.47,265.868,4.567,2.76,1.17,265.997,53.802,5.75,.02,266.036,-51.834,5.12,.69,266.175,-42.729,5.87,.16,266.233,-57.545,5.97,.91,266.433,-64.724,3.61,1.16,266.615,27.721,3.42,.75,266.784,17.697,5.61,.04,266.89,-27.831,4.53,.6,266.896,-40.127,2.99,.51,266.903,-14.726,5.93,.01,266.973,2.707,3.75,.04,267.103,20.565,5.69,.94,267.205,25.623,5.09,1.14,267.268,50.781,5.02,.04,267.294,-31.703,4.79,-.03,267.363,76.963,5.02,.52,267.464,-37.043,3.19,1.19,267.546,-40.09,4.78,.26,267.595,29.322,5.51,1.07,267.618,-53.612,5.68,-.1,267.886,-40.773,5.94,1.57,267.898,-60.164,5.78,1.01,268.057,-34.799,5.88,-.11,268.082,-34.417,5.84,1.13,268.148,1.305,5.91,1.57,268.309,6.101,5.77,.42,268.325,40.008,5.17,1.17,268.348,-34.895,5.58,1.1,268.382,56.873,3.73,1.18,268.478,-34.753,6,-.06,268.796,72.005,5.43,.34,268.855,26.05,5.47,.34,268.962,22.464,5.62,1.25,269.063,37.251,3.86,1.35,269.077,.67,5.82,.06,269.079,-15.812,5.93,.02,269.151,51.489,2.24,1.52,269.174,-28.065,5.76,.21,269.198,-44.342,4.85,1.18,269.199,-4.082,5.44,1.16,269.268,.067,5.95,.11,269.441,29.248,3.7,.94,269.449,-41.716,4.88,1.62,269.626,30.189,4.41,.38,269.663,-28.759,5.99,-.08,269.732,-36.858,5.74,.92,269.757,-9.774,3.32,.99,269.772,-30.253,5,1.65,269.903,-4.821,5.86,1.56,269.948,-23.816,4.74,-.03,269.984,45.501,5.69,1.56,270.014,16.751,4.67,1.25,270.038,80.004,5.74,.52,270.066,4.369,4.79,-.1,270.121,-3.69,4.62,.39,270.161,2.932,3.93,.03,270.377,21.596,4.26,.41,270.438,1.305,4.42,.05,270.477,-22.78,5.72,-.03,270.596,20.834,5.25,-.1,270.713,-24.282,5.37,.49,270.77,-8.18,4.77,.41,270.969,-24.361,5.89,.03,271.21,-35.901,5.98,1.16,271.255,-29.58,4.66,.77,271.364,2.5,4.03,.86,271.452,-30.424,2.98,.98,271.457,32.231,5.72,1.18,271.508,22.219,4.96,1.66,271.531,-8.324,5.84,.18,271.563,-4.751,5.74,.97,271.599,-36.02,5.94,.61,271.658,-50.092,3.65,-.1,271.708,-43.425,4.92,.26,271.756,30.562,5.05,.53,271.827,8.734,4.64,.95,271.837,9.564,3.71,.16,271.87,43.462,5,.91,271.886,28.762,3.84,-.02,271.951,-17.154,5.52,1.13,271.956,26.097,5.79,.13,271.957,26.101,5.83,.16,272.009,36.401,5.49,1.16,272.021,-28.457,4.55,.94,272.145,-63.669,4.33,.23,272.19,20.815,4.37,-.16,272.22,20.045,5.1,.18,272.391,3.993,5.71,.36,272.475,3.12,5.67,.49,272.496,36.466,5.57,.92,272.524,-30.729,5.53,.98,272.609,-62.002,5.47,.59,272.632,54.287,5.97,.94,272.668,3.324,5.5,1.2,272.773,-41.359,5.86,.29,272.807,-45.954,4.52,1.01,272.816,-75.891,5.86,1.25,272.931,-23.701,4.96,1.05,272.938,33.447,5.98,.04,272.976,31.405,4.96,1.64,273.142,-73.672,5.86,.46,273.303,-41.336,5.47,-.15,273.441,-21.059,3.84,.2,273.474,64.397,4.99,.44,273.566,-21.713,5.49,1.53,273.804,-20.728,5.29,.01,273.804,-20.388,5.96,-.02,273.821,68.756,5.96,1.05,273.912,42.159,5.56,-.11,273.919,-63.055,5.58,.94,273.973,-44.206,5.45,.96,274.221,-3.007,5.99,.89,274.281,-56.023,5.36,-.05,274.298,-17.374,5.81,1.57,274.407,-36.762,3.1,1.58,274.513,-27.043,4.66,1.63,274.79,7.26,5.41,1.08,274.794,24.446,5.3,1.51,274.966,36.065,4.33,1.16,275.037,-15.832,5.39,1.47,275.075,21.961,4.92,1.59,275.189,71.338,4.22,-.09,275.217,3.377,4.85,.91,275.237,29.859,5.61,.23,275.249,-29.828,2.72,1.38,275.254,28.87,5.12,.21,275.264,72.733,3.55,.49,275.327,-2.899,3.23,.94,275.346,-18.86,5.76,.67,275.386,49.122,5.02,1.62,275.536,23.285,5.41,1.63,275.577,-38.657,5.09,1.5,275.647,12.03,5.99,.06,275.704,17.827,5.25,1.25,275.721,-36.67,5.33,-.12,275.801,-12.015,5.71,.01,275.807,-61.494,4.35,1.46,275.87,-36.238,5.52,1.01,275.902,-75.044,5.47,.04,275.915,-8.934,4.66,.93,275.924,21.77,3.85,1.17,275.978,58.801,4.98,.08,276.043,-34.385,1.79,-.03,276.057,39.507,5.11,.05,276.076,-44.11,5.24,-.16,276.256,-30.757,5.58,1.14,276.338,-20.542,4.81,1.31,276.412,8.032,5.64,.88,276.495,29.829,5.81,.07,276.496,65.564,4.82,1.18,276.725,-48.117,5.44,.85,276.743,-45.968,3.49,-.18,276.802,.196,5.2,.49,276.956,-29.817,5.9,.52,276.993,-25.422,2.82,1.02,276.995,6.194,5.71,-.03,277.113,-38.996,5.63,.14,277.208,-49.071,4.1,.99,277.299,-14.566,4.67,.08,277.333,-80.233,5.95,1.17,277.399,23.866,5.87,-.1,277.421,-1.985,5.38,.96,277.437,77.547,5.65,1.19,277.483,-47.221,5.69,1.26,277.486,-57.523,5.74,.99,277.549,-18.729,5.63,1.06,277.769,16.929,5.76,.05,277.77,-32.989,5.37,.18,277.843,-62.278,4.63,-.12,277.857,-10.796,5.77,.38,277.86,-18.403,5.12,.02,277.939,-45.915,4.92,-.1,277.984,-43.507,5.71,1.32,277.988,-1.003,5.93,.17,278.008,-45.757,5.07,-.13,278.089,-39.704,5.16,.08,278.144,57.046,4.77,.61,278.18,-14.866,5.47,2,278.192,23.617,5.88,1.49,278.208,30.554,5.47,-.08,278.231,-73.966,5.88,.99,278.346,-38.726,5.67,-.06,278.376,-42.312,4.62,.99,278.413,-14.854,5.74,.04,278.473,-24.032,5.49,1.79,278.486,52.353,5.38,1.09,278.491,-33.017,5.28,-.12,278.76,-10.977,5.12,.93,278.802,-8.244,3.85,1.32,278.803,18.203,5.79,.01,278.877,23.605,5.62,1.01,279.116,9.123,5.38,.39,279.156,33.469,5.41,-.1,279.163,6.672,5.43,.39,279.235,38.784,.03,-0,279.39,62.527,5.74,-.04,279.4,-.309,5.76,.07,279.477,-21.398,5.93,.19,279.628,-23.505,5.78,-.02,279.722,-21.052,5.85,.67,279.81,-47.91,5.84,.23,279.897,-43.186,5.42,1.65,279.97,52.196,6,-.07,280.002,-7.791,5.82,1.54,280.568,-9.053,4.7,.36,280.658,55.539,5.03,-.07,280.759,-71.428,4.01,1.13,280.88,-8.275,4.88,1.11,280.906,-64.551,5.76,.97,280.946,-38.323,5.11,.07,280.965,31.927,5.68,.36,281.081,-35.642,4.86,-.17,281.085,39.67,4.67,.17,281.095,39.613,4.59,.18,281.193,37.605,4.34,.19,281.201,37.595,5.73,.28,281.207,-25.011,5.82,.03,281.208,2.06,5.02,-.06,281.238,-39.686,5.4,.85,281.362,-64.871,4.78,.2,281.368,5.5,5.82,.04,281.414,-26.991,3.17,-.11,281.416,20.546,4.19,.48,281.445,74.086,5.25,.95,281.519,26.662,4.83,1.2,281.586,-22.392,5.37,1.59,281.593,75.434,5.37,.05,281.619,-.962,5.89,.13,281.68,52.988,5.91,-.1,281.68,-10.125,5.69,.58,281.755,18.181,4.34,.15,281.794,-4.748,4.22,1.09,281.871,-5.705,5.38,1.28,281.936,-40.406,5.2,.78,282.158,-65.078,5.71,.27,282.21,-43.68,5.46,.13,282.222,19.329,5.89,.02,282.364,-45.81,5.8,.89,282.396,-43.434,5.6,-.08,282.417,-20.325,5.22,1.4,282.421,-5.913,5.99,1.57,282.441,32.813,5.93,-.15,282.471,32.551,5.22,.1,282.52,33.363,3.52,0,282.744,-9.774,5.82,.59,282.8,59.388,4.63,1.19,282.896,52.975,5.51,.84,283.054,-62.188,4.22,-.15,283.068,21.425,5.43,-.07,283.113,-46.595,5.51,1.64,283.165,-52.107,5.18,.96,283.306,50.708,4.92,.9,283.432,36.972,5.58,-.14,283.5,-21.36,5.68,1.21,283.542,-22.745,4.86,1.41,283.555,27.91,5.64,1.36,283.599,71.297,4.82,1.15,283.626,36.899,4.22,1.57,283.68,-15.603,5.08,.14,283.687,22.645,4.57,.78,283.696,48.859,5.84,.45,283.696,-87.606,5.29,1.3,283.717,41.603,5.46,1.03,283.719,33.969,5.99,.92,283.78,-22.671,5,1.35,283.816,-26.297,2.05,-.13,283.834,43.946,4.08,1.4,283.864,6.615,5.58,1.04,283.879,-16.377,5.56,.45,284.003,-23.174,5.91,-.02,284.025,18.105,5.69,1.09,284.055,4.204,4.62,.16,284.061,4.202,4.98,.2,284.071,-42.711,5.35,1,284.107,65.258,5.62,.94,284.169,-37.343,5.36,-.15,284.188,57.815,5.67,1.16,284.238,-67.234,4.4,.53,284.257,32.901,5.2,.59,284.265,-5.846,4.83,1.06,284.319,2.535,5.56,0,284.335,-20.656,5.02,.14,284.433,-21.107,3.52,1.15,284.508,38.266,5.89,-.09,284.561,17.361,5.33,.73,284.616,-52.939,4.85,-.05,284.652,-60.2,5.14,1.35,284.681,-37.107,4.83,.4,284.695,13.907,5.91,.25,284.736,32.69,3.25,-.05,284.774,13.622,5.27,.57,284.849,-12.841,5.51,-.04,284.906,15.068,4.02,1.08,284.94,26.23,5.26,1.23,285.003,32.145,4.94,1.47,285.015,-66.654,5.98,.98,285.057,50.533,5.39,-.18,285.181,55.658,5.51,.86,285.322,26.291,5.69,-.09,285.36,46.935,5,.19,285.42,-5.739,4.02,1.08,285.615,-24.847,5.63,1.23,285.653,-29.88,2.6,.06,285.727,-3.699,5.4,-.01,285.766,-19.246,5.96,1.16,285.779,-42.095,4.74,-.03,285.824,-38.253,5.73,.33,285.874,-68.755,5.89,.55,285.884,1.819,5.82,.18,285.99,-51.019,5.93,1.24,286.104,-31.047,5.49,.03,286.171,-21.741,3.76,1.01,286.23,53.397,5.4,-.01,286.24,-4.031,5.4,1.12,286.241,31.744,5.63,1.55,286.353,13.864,2.99,.01,286.422,-15.66,5.93,-.01,286.562,-4.883,3.43,-.1,286.583,-52.341,5.17,.53,286.605,-37.063,4.23,.52,286.657,28.629,5.53,.3,286.66,24.251,5.78,.1,286.717,-16.229,6,-.03,286.732,-48.299,5.95,-.02,286.735,-27.67,3.32,1.17,286.744,11.071,5.07,-.06,286.826,36.1,5.25,-.11,286.857,32.502,5.2,.37,287.07,-19.29,5.56,-.09,287.087,-40.497,4.57,1.07,287.108,52.426,5.88,1.09,287.25,6.073,5.23,.35,287.291,76.561,5.11,.31,287.368,-37.904,4.11,.04,287.441,-21.024,2.88,.38,287.47,-68.424,5.31,.9,287.49,-41.892,5.86,-.08,287.507,-39.341,4.1,1.16,287.919,56.859,5.13,1.01,287.942,31.284,5.93,-.06,288.021,49.856,5.85,.67,288.139,67.662,3.07,.99,288.17,-7.939,5.35,.09,288.307,-25.907,5.79,1.39,288.315,-12.283,5.51,1.44,288.428,2.294,5.14,-.07,288.44,39.146,4.43,-.15,288.48,57.705,5,1.16,288.665,-45.194,5.91,.9,288.822,21.232,5.65,.12,288.834,15.084,5.58,1.07,288.854,30.526,5.88,1.67,288.885,-25.257,4.86,.57,288.888,73.356,4.45,1.26,289.054,21.39,4.76,-.06,289.091,-45.466,5.38,1.35,289.092,38.134,4.35,1.26,289.112,14.545,5.65,-.02,289.129,4.835,5.59,.1,289.276,53.368,3.8,.95,289.301,-66.661,5.52,.17,289.409,-18.953,4.88,1.01,289.432,23.026,5.46,.02,289.454,11.595,5.28,.2,289.635,1.085,5.1,1.14,289.914,12.375,5.53,.27,289.917,-35.422,5.59,-.12,290.067,57.645,5.91,1.63,290.137,-5.416,4.98,.94,290.149,-.892,5.46,-.04,290.159,-22.402,5.59,.28,290.167,65.715,4.6,.03,290.418,-17.847,3.92,.23,290.432,-15.955,4.52,.08,290.462,-18.308,5.84,1.06,290.59,-.252,5.81,1.09,290.66,-44.459,3.96,-.09,290.712,26.262,5.22,-.12,290.713,-54.424,5.03,.02,290.805,-44.8,4.27,.35,290.972,-40.616,3.96,-.1,290.985,43.388,5.85,.92,291.032,29.621,4.99,-.12,291.243,11.944,5.17,.76,291.267,-29.309,5.91,1.28,291.319,-24.509,5.02,.23,291.34,-13.897,5.72,1.37,291.369,19.798,5.14,1,291.375,3.115,3.36,.32,291.374,-23.962,5.45,1.44,291.538,36.318,5.17,-.12,291.546,-15.053,5.71,.01,291.555,20.098,5.6,-.01,291.58,-21.777,5.57,1.23,291.601,13.024,5.76,.46,291.62,19.892,5.84,1.56,291.63,.339,4.64,.58,291.735,-29.743,5.66,-.01,291.858,52.32,5.73,-0,291.951,-54.325,5.7,1.41,292.087,2.93,5.84,-0,292.176,24.665,4.44,1.5,292.238,24.769,5.82,1.02,292.254,1.95,5.79,.09,292.342,14.596,5.57,1.05,292.349,-43.445,5.7,.21,292.427,51.73,3.76,.15,292.467,-26.986,5.46,1.12,292.666,-2.789,5.03,1.77,292.68,27.96,3.05,1.09,292.689,27.965,5.12,-.1,292.796,-68.434,5.98,1.64,292.831,50.307,5.55,1.27,292.84,26.617,5.89,.92,292.943,34.453,4.74,-.15,293.09,69.661,4.67,.79,293.224,-53.186,5.76,.3,293.34,-45.272,5.59,-.02,293.423,49.262,6,1.54,293.522,7.379,4.45,1.18,293.535,-40.035,5.89,.1,293.582,51.237,5.71,.47,293.645,19.773,5,-.09,293.672,42.413,5.34,.06,293.712,29.463,5.39,.58,293.78,-10.56,5.12,1.12,293.804,-48.099,4.88,1.1,294.007,-24.719,5.64,.18,294.111,50.221,4.49,.4,294.158,44.695,5.17,.93,294.177,-24.884,4.59,-.07,294.18,-1.287,4.36,-.08,294.219,11.273,5.98,.88,294.223,-7.027,4.93,-.05,294.264,-18.231,5.66,1.24,294.322,16.463,5.67,1.01,294.393,-14.302,5.46,.5,294.447,-4.648,5.45,.43,294.672,54.974,5.89,.48,294.798,5.398,5.18,-0,294.844,30.153,4.68,.97,294.86,42.818,5.41,-.06,295.024,18.014,4.39,.78,295.03,-23.429,5.97,1.04,295.18,-.621,5.64,.12,295.181,-16.293,5.3,1.11,295.209,45.525,5.06,.43,295.262,17.476,4.39,1.04,295.273,13.816,5.98,-.08,295.454,50.525,5.99,.64,295.63,-16.124,5.06,.32,295.642,11.827,5.28,.57,295.686,32.427,5.93,.12,295.89,-15.47,5.49,.46,295.929,25.772,5.5,.94,295.938,41.773,5.86,1.6,296.069,37.354,4.89,.95,296.077,69.337,5.9,.07,296.244,45.131,2.86,-0,296.416,7.613,5.89,.18,296.505,-31.909,5.51,.02,296.565,10.613,2.72,1.51,296.591,-19.761,4.87,1.06,296.607,33.728,5,.48,296.847,18.534,3.68,1.31,296.866,38.408,5.83,-.09,296.952,25.384,6,.99,297.005,-56.363,5.33,.2,297.043,70.268,3.84,.89,297.175,11.816,5.75,.55,297.244,19.142,5.01,.1,297.259,-10.871,6,1.23,297.355,-72.503,5.39,.23,297.559,-47.557,5.91,1.68,297.642,38.722,5.18,1.67,297.656,40.6,5.68,-.06,297.657,52.988,5.03,1.29,297.687,-59.194,5.41,.08,297.696,8.868,.76,.22,297.695,-10.764,5.38,.4,297.757,10.416,5.12,.56,297.767,22.61,4.9,-.15,297.961,-39.874,5.32,-.04,297.996,47.027,5.6,-.08,298.007,24.992,5.54,.68,298.03,47.932,5.91,-.17,298.05,-19.045,5.88,.98,298.118,1.006,3.87,.63,298.157,-54.971,5.76,.92,298.322,57.523,5.14,-.12,298.328,-3.115,5.63,.23,298.365,24.08,4.57,-.05,298.534,-8.574,5.76,1.66,298.562,8.461,4.71,1.02,298.63,24.319,5.56,-.02,298.657,-8.227,5.7,-.08,298.687,.274,5.6,.1,298.701,36.996,5.79,.77,298.815,-41.868,4.12,1.06,298.828,6.407,3.71,.85,298.907,52.439,4.91,.12,298.96,-26.299,4.7,.75,298.966,38.487,4.95,-.09,298.981,58.846,4.98,1.58,299.005,16.635,5.71,.9,299.059,11.424,5.28,.01,299.077,35.083,3.89,1.02,299.237,-27.17,4.54,1.46,299.276,-58.901,5.24,.01,299.308,40.368,5.46,-.09,299.439,16.789,5.54,-.05,299.488,-15.492,5.01,.06,299.658,30.984,5.51,-.06,299.672,-69.164,5.74,.22,299.689,19.492,3.51,1.57,299.738,-26.196,4.84,.88,299.794,23.101,5.68,.34,299.835,45.773,5.92,.18,299.934,-35.276,4.37,-.15,299.947,-9.958,5.87,.6,299.964,-34.698,5.3,.17,299.98,37.043,5.15,-.13,300.014,17.517,5.33,1.58,300.066,-37.702,5.95,.99,300.084,-33.703,5.65,.5,300.096,-66.949,5.75,1.03,300.148,-72.91,3.97,-.03,300.201,-45.113,5.8,.29,300.246,8.558,5.9,1.53,300.275,27.754,4.66,.18,300.34,50.105,5.06,1.12,300.369,64.821,5.22,1.6,300.436,-59.376,4.95,1.36,300.436,24.8,5.88,-.13,300.469,-66.944,5.32,1.22,300.494,-13.637,5.69,.08,300.506,24.938,5.23,.37,300.664,-27.71,4.43,1.64,300.704,67.874,4.51,1.31,300.818,18.501,5.99,1.42,300.875,16.031,5.73,-.1,300.889,-37.941,4.77,1.42,300.906,29.897,5.73,.75,301.026,17.07,5.8,.6,301.035,7.278,5.51,1.06,301.082,-32.056,4.99,1.21,301.096,-.709,5.67,1.3,301.151,32.219,5.62,.76,301.29,19.991,5.09,1.06,301.387,61.995,5.4,1.19,301.558,53.166,5.81,.45,301.591,35.972,5.38,.85,301.722,23.614,5.08,-.16,301.846,-52.881,4.93,1.59,302.008,-.678,5.97,1.02,302.182,-66.182,3.55,.75,302.222,77.711,4.38,-.05,302.357,36.84,4.93,-.14,302.64,26.904,5.51,.09,302.8,-36.101,5.32,.87,302.826,-.822,3.24,-.07,302.895,62.078,5.7,.53,302.95,26.809,5.51,1.4,303.003,26.479,5.91,-.11,303.108,-12.617,5.84,.48,303.308,-1.009,5.44,1.43,303.325,46.816,4.8,.1,303.349,56.568,4.28,.11,303.365,60.641,5.81,1.48,303.408,46.741,3.8,1.27,303.56,28.695,5.19,.19,303.569,15.198,4.94,.07,303.579,-52.446,5.65,1.5,303.634,36.806,4.93,.15,303.816,25.592,4.79,-.18,303.822,-27.033,5.73,.88,303.849,33.729,5.7,.93,303.868,47.714,3.96,1.45,303.876,23.509,5.18,1.02,303.942,27.814,4.5,1.26,304.003,45.58,5.87,.45,304.196,24.671,5.3,.95,304.23,40.365,5.27,1.65,304.38,66.854,5.91,.6,304.412,-12.508,4.3,.93,304.447,38.033,4.77,.38,304.506,-21.81,5.86,1,304.514,-12.545,3.58,.88,304.529,40.732,5.83,.07,304.603,55.397,5.76,.12,304.619,37,5.58,.06,304.663,34.983,5.14,.66,304.848,-19.119,5.28,1.39,304.903,62.258,5.71,-.04,305.001,13.548,5.96,.3,305.025,68.88,5.59,1.47,305.089,17.793,5.82,1.5,305.166,-12.759,4.77,-.05,305.253,-14.781,3.05,.79,305.298,63.98,5.69,1.56,305.514,24.446,5.5,-.09,305.522,45.795,5.58,1.08,305.557,40.257,2.23,.67,305.615,-42.05,5.6,0,305.689,41.026,5.95,1.63,305.795,5.343,5.3,.98,305.935,37.476,5.87,-.17,305.965,32.19,4.43,1.33,305.972,-42.423,5.64,.2,306.362,-28.663,5.86,1.1,306.412,-56.735,1.94,-.12,306.419,21.41,5.68,.92,306.759,49.383,5.73,.34,306.83,-18.212,5.08,-.05,306.893,38.44,5.63,.07,307.061,81.423,5.38,1.01,307.215,-17.814,4.77,.39,307.335,36.455,5.9,.41,307.349,30.369,4.01,.4,307.365,81.091,5.96,.94,307.363,56.068,5.89,-.05,307.395,62.994,4.21,.2,307.413,-2.885,4.91,1.16,307.475,-18.583,5.94,.06,307.515,48.952,4.94,-.09,307.828,49.22,5.44,1.57,307.877,74.955,5.18,.1,308.099,-9.853,5.66,.69,308.303,11.303,4.03,-.12,308.324,-80.965,5.76,1.12,308.476,35.251,4.61,1.59,308.478,46.694,5.78,-.14,308.48,-44.516,5.12,1,308.488,13.027,5.39,.09,308.827,14.674,4.64,.12,308.895,-60.582,4.75,.29,309.182,-2.55,4.91,1.61,309.269,26.462,5.59,-.05,309.387,14.595,3.64,.42,309.392,-47.291,3.11,1,309.397,-61.53,4.86,.45,309.455,11.378,5.42,.05,309.577,-81.289,5.89,1.69,309.584,-1.105,4.31,.95,309.631,21.201,4.81,-.03,309.633,24.116,5.06,-.13,309.646,23.68,5.91,.95,309.683,13.315,5.69,1.51,309.748,30.334,5.68,1.09,309.771,15.838,5.99,-.14,309.782,10.086,5.07,.7,309.818,-14.955,5.24,-.13,309.854,.486,5.15,1.06,309.909,15.912,3.77,-.06,310.011,-60.549,5.11,.54,310.012,-18.139,5.15,1.65,310.013,43.459,5.97,1.19,310.083,-33.432,5.47,1.12,310.135,-16.124,5.79,1,310.261,32.307,5.53,.87,310.349,-31.598,5.75,1.55,310.358,45.28,1.25,.09,310.485,41.717,5.68,-.11,310.488,-66.761,5.14,-.06,310.512,-76.181,5.99,.45,310.553,50.34,5.41,-.11,310.647,82.531,5.75,0,310.796,66.657,5.59,.22,310.865,15.075,4.43,.3,311.01,-51.921,4.51,.28,311.092,56.488,5.91,1.64,311.219,25.271,4.92,1.18,311.24,-66.203,3.42,.16,311.322,61.839,3.41,.91,311.338,57.58,4.52,.54,311.416,30.72,4.22,1.05,311.524,-25.271,4.13,.43,311.542,-21.514,5.91,.07,311.553,33.97,2.48,1.02,311.584,-39.199,5.48,-.08,311.662,16.124,5.15,.49,311.665,16.124,4.27,1.04,311.795,34.374,4.93,1.29,311.852,36.491,4.53,-.08,311.889,80.552,5.36,1.14,311.919,-9.496,3.78,0,311.934,-5.028,4.43,1.64,311.951,6.008,5.57,-.01,311.955,47.832,5.6,1.47,312.121,-43.989,5.11,.36,312.235,46.114,4.81,.57,312.323,-25.781,5.86,-.07,312.326,-68.776,5.41,1.12,312.371,-46.227,4.9,1.49,312.492,-33.78,4.89,1,312.52,44.059,5.06,.2,312.674,-12.545,5.87,1.07,312.753,-37.913,5.52,1.38,312.857,-5.627,5.99,.46,312.868,28.25,5.66,.62,312.875,-51.608,5.06,1.12,312.91,-62.429,5.67,.2,312.955,-26.919,4.12,1.63,313.032,27.097,4.56,.83,313.036,-5.507,5.55,-.08,313.163,-8.983,4.73,.33,313.312,44.387,4.8,-.13,313.327,45.182,5.48,1.09,313.417,-39.81,5.34,1.32,313.475,33.438,5.47,1.52,313.64,28.058,5.03,1.48,313.685,75.926,5.99,.95,313.699,-17.923,5.78,1.12,313.702,-58.454,3.67,1.25,313.903,13.722,5.19,1.12,313.911,12.569,5.54,.13,313.957,47.418,5.68,.41,314.106,50.729,5.83,.34,314.108,49.196,5.92,1.05,314.145,44.925,5.96,.02,314.197,-26.296,5.7,.51,314.225,-9.697,5.49,1.47,314.293,41.167,3.94,.03,314.419,-16.032,5.89,.18,314.568,22.326,5.3,1.42,314.581,44.472,5.55,.97,314.608,10.839,5.51,.93,314.625,50.462,5.59,-.14,314.674,-14.483,5.95,.24,314.769,4.293,5.3,.46,314.771,4.295,5.24,.46,314.856,59.439,5.54,1.41,314.957,47.521,4.74,-.08,315.017,7.516,5.98,.28,315.089,-51.265,5.76,.48,315.115,19.33,5.69,1.59,315.296,46.156,5.38,-.21,315.323,-32.258,4.67,.89,315.538,56.67,5.83,-.06,315.613,-38.531,5.93,1.11,315.741,-38.631,5.32,.42,315.948,53.286,5.93,1,316.02,-5.823,5.53,.68,316.101,-19.855,4.82,.17,316.144,5.503,5.63,1.65,316.179,-77.024,5.13,.49,316.233,43.928,3.72,1.61,316.309,-54.727,5.17,1.2,316.361,5.958,5.94,.54,316.372,78.126,5.91,-.07,316.487,-17.233,4.08,-.01,316.505,-30.125,5.69,1.05,316.597,71.432,5.88,.39,316.603,-32.342,5.2,1.1,316.606,-41.386,5.55,1.35,316.626,31.185,5.77,.55,316.65,47.648,4.56,1.57,316.725,38.749,5.2,1.07,316.782,-25.006,4.49,1.6,317.136,-63.928,5.75,1.18,317.14,-21.194,5.3,0,317.162,30.206,5.6,-.05,317.195,-88.957,5.45,.28,317.344,-73.173,5.67,.59,317.399,-11.372,4.5,.93,317.565,53.563,5.75,-.11,317.585,10.132,4.7,.26,317.951,59.987,5.64,.11,318.057,-40.269,5.83,.45,318.234,30.227,3.21,.99,318.263,-39.425,5.25,.46,318.322,-27.619,5.41,1.43,318.329,-36.423,5.97,.97,318.336,-70.126,5.06,1.58,318.62,10.007,4.47,.53,318.698,38.045,3.74,.39,318.908,-20.652,5.17,1.16,318.927,77.012,5.92,1.53,318.937,-15.171,5.31,1.64,318.941,-53.263,5.73,.19,318.956,5.248,3.92,.55,319.309,55.798,6,1.45,319.354,39.395,4.22,.1,319.48,34.897,4.41,-.1,319.485,-32.172,4.71,.07,319.489,-17.985,5.4,-.12,319.546,-4.519,5.83,-.13,319.613,43.946,5.04,-.06,319.645,62.586,2.45,.26,319.717,11.203,5.97,1.61,319.815,58.623,5.51,1.11,319.843,64.872,5.19,-.04,319.842,38.237,5.89,.51,319.87,49.51,5.75,-.12,319.967,-53.449,4.39,.19,320.19,-40.809,4.8,.03,320.268,23.856,5.58,1.06,320.268,-4.56,5.87,.91,320.27,7.354,5.81,1.66,320.502,49.389,5.68,1.1,320.522,19.805,4.08,1.11,320.562,-16.834,4.28,.89,320.723,6.811,5.16,.06,320.734,-9.319,5.99,1.52,320.752,-22.669,5.63,1.64,320.995,24.274,5.7,.31,321.04,-20.852,5.38,1.18,321.048,-12.878,5.48,.3,321.103,-41.007,5.76,-.04,321.142,26.175,5.67,.32,321.207,80.525,5.97,.95,321.304,-9.749,5.71,.21,321.321,-3.557,5.48,1.45,321.332,46.714,5.59,.34,321.446,36.667,5.93,.03,321.595,-37.829,5.64,1.19,321.611,-65.366,4.21,.49,321.667,-22.411,3.77,1,321.715,48.835,5.29,.11,321.757,-42.548,5.5,.39,321.812,-21.196,5.78,1.44,321.839,37.117,5.3,-.14,321.917,27.609,5.39,.05,321.942,66.809,5.42,-.1,322.034,32.225,5.75,.33,322.165,70.561,3.23,-.2,322.181,-21.807,4.5,.89,322.187,-69.505,5.47,1.55,322.249,22.179,5.84,1.37,322.362,46.541,5.22,.96,322.487,23.639,4.52,1.62,322.747,60.459,5.53,.1,322.89,-5.571,2.9,.83,323.024,-41.179,5.29,1.11,323.061,-33.945,5.97,.05,323.236,49.978,5.77,-.04,323.348,-44.849,5.57,1.04,323.495,45.592,3.98,.89,323.694,38.534,4.87,1.08,323.713,-20.084,5.7,.42,323.823,-3.983,5.79,1.11,324.01,45.375,5.96,1.34,324.046,-26.172,5.73,.23,324.237,40.413,5.04,.2,324.27,-19.466,4.51,-.18,324.438,-7.854,4.68,.17,324.439,19.319,5.46,.32,324.48,62.082,4.76,.25,324.633,5.772,5.66,.27,324.74,57.489,5.74,.2,324.755,20.265,5.77,.31,324.889,2.244,5.1,1.03,325.023,-16.662,3.69,.32,325.046,43.274,5.09,1.6,325.369,-77.39,3.73,1.01,325.387,-14.048,5.16,.67,325.48,71.311,4.55,1.11,325.503,-23.263,5.24,.99,325.505,35.51,5.98,2.5,325.524,51.19,4.69,-.12,325.542,1.285,5.66,1.45,325.564,5.68,5.3,1.65,325.596,41.077,5.73,.06,325.665,-18.866,4.72,.87,325.767,72.32,5.18,1.06,325.768,-14.4,5.88,.26,325.777,41.155,5.51,1.61,325.857,38.284,5.69,-.01,325.877,58.78,4.23,2.24,326.004,-14.749,5.96,.22,326.036,28.743,4.49,.51,326.046,9.875,2.38,1.52,326.128,17.35,4.34,1.16,326.13,14.772,5.96,.59,326.161,25.645,4.14,.42,326.222,62.461,5.94,.31,326.237,-33.026,4.35,-.05,326.251,-9.082,5.1,1.11,326.362,61.121,4.25,.47,326.518,22.949,5.29,1.38,326.568,-9.276,6,1.63,326.634,-11.366,5.57,-0,326.698,49.31,4.23,-.12,326.76,-16.127,2.85,.18,326.808,2.686,5.63,.01,326.855,60.693,5.53,1.57,326.934,-30.898,5.02,.04,327.066,-47.304,5.57,.6,327.461,30.174,5.07,.01,327.5,-64.713,5.62,1.02,327.536,17.286,5.34,.39,327.697,-69.629,5.52,1.38,327.727,-82.719,5.27,.76,327.893,19.827,5.78,-.1,328.004,55.797,5.7,-.08,328.125,28.794,5.52,.43,328.266,25.925,5.09,-.15,328.324,-13.552,5.08,.38,328.406,19.668,5.69,.01,328.482,-37.365,3,-.08,328.543,-4.276,5.71,1.19,328.721,56.611,5.74,.66,328.798,-61.887,5.92,.39,328.879,65.321,5.84,-.04,329.095,-37.254,5.45,.08,329.163,63.626,5.11,1.55,329.235,12.076,5.54,.05,329.48,-54.993,4.4,.3,329.723,62.698,5.96,1.64,329.812,73.18,5.04,.44,329.825,-38.395,5.5,1,330.033,6.717,6,-.11,330.209,-28.454,5.43,-.1,330.271,.605,5.6,1.28,330.272,13.12,5.61,.34,330.288,8.257,5.65,1.44,330.461,52.882,5.79,-.11,330.519,58,5.55,.02,330.736,44.65,5.57,-.03,330.766,-76.118,5.94,.4,330.819,-6.522,5.55,.96,330.84,-56.786,4.69,1.06,330.829,-2.155,4.74,-.1,330.829,11.387,5.83,-.05,330.948,64.628,4.26,.38,330.971,63.12,5.26,1.56,331.153,-26.822,5.97,-.17,331.198,-.906,5.29,.23,331.252,62.786,5.27,1.41,331.287,62.28,5.07,.24,331.297,26.674,5.75,1.25,331.394,28.964,5.69,-.05,331.42,5.059,4.86,1.44,331.446,-.32,2.95,.97,331.463,-59.636,5.62,1.47,331.508,45.014,5.09,1.57,331.529,-39.543,4.47,1.35,331.609,-13.87,4.29,-.07,331.753,25.345,3.77,.43,331.869,19.476,5.74,.33,331.96,21.703,5.79,-.08,332.058,-46.961,1.73,-.07,332.096,-32.989,4.5,.05,332.108,-34.044,4.99,1.5,332.246,-18.52,5.8,-.15,332.307,33.172,5.58,.98,332.452,72.341,4.79,.92,332.482,-34.015,5.37,.24,332.497,33.178,4.28,.47,332.537,-32.548,4.94,.49,332.55,6.198,3.52,.09,332.641,-4.267,5.98,.98,332.656,11.624,5.78,1.62,332.656,-11.565,5.43,-.12,332.662,70.133,5.52,.39,332.714,58.201,3.39,1.56,332.791,50.823,5.38,.15,332.877,59.414,5.05,.19,332.953,56.839,5.24,.53,332.964,16.041,5.93,.95,333.008,60.759,5.37,1.18,333.034,24.951,5.97,1.5,333.094,63.291,5.76,1.65,333.199,34.605,5.34,1.13,333.294,86.108,5.27,-.03,333.411,28.608,5.87,1.17,333.435,-25.181,5.58,.5,333.455,45.441,5.53,.02,333.47,39.715,4.5,1.39,333.575,-21.075,5.33,.81,333.578,-27.767,5.45,-.12,333.685,42.954,5.72,.01,333.759,57.044,4.18,.28,333.904,-41.347,4.79,.79,333.992,37.749,4.14,1.45,334.111,57.22,5.88,.95,334.111,-41.627,5.11,.93,334.2,-12.831,5.34,1.13,334.209,-7.783,4.17,.98,334.219,-9.04,5.8,1.16,334.277,-5.387,5.75,.88,334.461,-77.512,5.49,.31,334.553,62.804,5.75,1.26,334.565,-53.627,5.36,.61,334.625,-60.26,2.87,1.39,334.753,-13.305,5.96,1.07,335.007,-80.44,5.09,1.28,335.05,-7.821,5.35,-.05,335.115,5.79,5.37,-.04,335.256,46.537,4.55,-.1,335.331,28.331,4.78,-.01,335.38,12.205,4.82,-.13,335.398,-21.598,5.12,1.06,335.414,-1.387,3.86,-.06,335.783,-45.928,5.62,.37,335.878,-24.763,5.53,.98,335.884,-7.194,5.92,1,335.89,52.229,4.42,1.01,336.029,-4.837,5.79,-.03,336.113,-13.529,5.76,.97,336.129,49.476,4.55,.09,336.154,-72.255,5.28,.66,336.235,-57.797,5.31,.67,336.294,-70.432,5.78,.4,336.319,1.377,4.8,-.17,336.503,70.771,5.47,1.22,336.643,-16.742,5.55,.62,336.656,4.394,5.76,.52,336.677,78.786,5.83,.17,336.772,65.132,5.52,.3,336.833,-64.966,4.51,-.03,336.943,31.84,6,1.44,336.965,4.696,4.78,1.04,337.157,-67.489,5.56,.21,337.163,-39.132,5.47,.96,337.208,-.02,3.65,.41,337.283,9.129,5.6,1.58,337.293,58.415,4.07,.78,337.293,26.763,5.79,1.25,337.317,-43.496,3.97,1.02,337.383,47.707,4.34,1.68,337.439,-43.749,4.12,1.57,337.442,-27.107,5.95,.36,337.471,78.824,5.45,.09,337.491,4.432,5.51,.39,337.508,32.573,5.64,-.03,337.622,43.123,4.52,-.09,337.662,-10.678,4.82,-.05,337.823,50.282,3.76,.03,337.876,-32.346,4.29,.01,337.906,-85.967,5.76,1.02,338.068,76.226,5.7,.02,338.11,39.78,5.88,.17,338.25,-61.982,4.91,1.61,338.419,56.625,5.72,.97,338.512,-1.574,5.88,.98,338.673,-20.708,5.21,.45,338.839,-.117,4.04,-.08,338.902,-23.991,5.97,.98,338.942,73.643,5.08,.4,338.968,39.634,5.73,-.16,339.148,-31.664,5.82,1.07,339.245,-40.591,5.85,.06,339.304,75.372,5.8,1.59,339.343,51.545,4.64,.25,339.439,-4.228,5.04,1.14,339.658,56.796,5.11,1.54,339.663,63.584,5.19,.08,339.714,-33.081,5.66,.04,339.719,19.522,5.84,.92,339.815,39.05,4.89,-.21,340.077,53.846,5.94,.95,340.093,-30.659,5.88,1.3,340.129,44.276,4.5,1.32,340.164,-27.044,4.18,-.1,340.204,-57.422,5.98,1.45,340.219,14.549,5.72,.72,340.365,10.831,3.41,-.09,340.369,40.225,5.25,-.14,340.4,41.549,5.93,1,340.439,29.308,4.8,-.01,340.489,14.516,5.92,1.11,340.654,-47.211,5.99,.58,340.667,-46.885,2.07,1.61,340.751,30.221,2.93,.85,340.875,-41.414,4.84,1.03,340.897,-18.83,4.68,1.36,341.022,39.465,5.93,1.49,341.023,41.819,5.11,.96,341.408,-53.5,4.84,1.18,341.42,-46.547,5.52,1.3,341.515,-81.382,4.13,.21,341.543,44.546,5.84,.36,341.633,23.566,3.97,1.07,341.673,12.173,4.2,.5,341.871,83.154,4.77,1.26,341.888,-19.613,5.24,.94,341.928,-14.056,5.68,-.02,342.046,37.417,5.82,1.02,342.139,-51.317,3.49,.08,342.398,-13.593,4.05,1.57,342.42,66.2,3.5,1.05,342.443,55.903,5.43,1.17,342.501,24.602,3.51,.93,342.591,41.953,5.91,.06,342.595,-80.124,5.32,-.13,342.759,-39.157,5.43,1.44,342.763,85.374,5.89,1.34,342.837,-29.536,5.99,.91,342.844,61.697,5.61,.78,343.009,43.312,4.95,1.56,343.1,9.836,5.16,.49,343.131,-32.876,4.46,-.04,343.154,-7.58,3.73,1.63,343.259,16.841,5.86,1.13,343.37,-11.617,5.8,-.08,343.417,44.749,5.79,.28,343.529,40.377,5.82,1.14,343.604,84.346,4.7,1.42,343.663,-15.821,3.27,.07,343.69,-16.272,5.53,1.11,343.761,37.077,5.91,.4,343.796,-4.988,5.72,.88,343.807,8.816,4.91,-0,343.935,36.351,5.73,-.05,343.987,-32.54,4.2,.95,344.099,41.604,5.6,-.15,344.108,49.733,4.99,1.78,344.199,-47.969,5.72,.23,344.269,48.684,5.34,-.1,344.367,20.769,5.45,.67,344.413,-29.622,1.17,.14,344.799,11.729,5.76,.29,344.864,.963,5.43,.98,344.899,-29.462,5.51,.27,345.021,56.945,5.1,1.01,345.024,-25.164,5.66,1.25,345.179,3.012,5.85,1.34,345.22,-52.754,4.11,.96,345.282,-50.95,5.68,1.41,345.331,-28.854,5.55,1.35,345.382,-4.712,5.94,.99,345.48,42.326,3.62,-.1,345.652,42.758,5.09,.09,345.684,-20.871,5.97,.95,345.874,-34.749,5.12,.3,345.887,67.209,5.25,1.25,345.944,28.083,2.44,1.66,345.969,3.82,4.48,-.12,345.998,-41.479,5.79,1.07,346.046,50.052,4.64,1.06,346.165,-53.965,5.37,1.45,346.19,15.205,2.49,-0,346.218,-68.82,5.53,.4,346.291,-7.694,5.44,.31,346.653,59.42,4.84,-.06,346.67,-23.743,4.48,.89,346.72,-43.52,4.28,.42,346.723,-38.892,5.62,.01,346.751,9.409,4.54,1.56,346.778,25.468,4.76,1.28,346.812,-50.687,5.81,.49,346.87,21.134,5.97,.26,346.914,46.387,5.3,1.41,346.939,49.296,5.68,.45,346.974,75.388,4.41,.8,347.088,-28.824,5.6,.88,347.171,2.128,5.42,.91,347.362,-21.172,3.68,1.2,347.381,8.677,5.05,1.48,347.434,59.333,5.68,.32,347.436,-28.089,5.88,1.31,347.479,-22.458,4.71,.67,347.489,-42.861,5.83,.47,347.506,9.822,5.39,-.07,347.541,-40.592,5.9,1.56,347.59,-45.247,3.88,1,347.613,43.544,5.91,.45,347.678,17.594,5.68,1.33,347.934,8.72,5.15,.14,348.137,49.406,4.53,.3,348.321,57.168,5.57,1,348.36,11.065,5.85,1,348.581,-6.049,4.22,1.54,348.655,74.231,5.89,-.01,348.744,-41.105,5.77,1.16,348.893,-3.496,5.56,.06,348.907,70.888,5.55,.26,348.973,-9.088,4.24,1.11,349.166,-44.489,5.92,1.05,349.176,53.214,5.58,.56,349.212,-7.726,4.93,1.61,349.24,-62.001,5.64,.52,349.291,3.282,3.7,.92,349.357,-58.236,3.99,.41,349.436,49.015,4.82,1.67,349.476,-9.182,4.41,-.14,349.541,-40.824,5.54,.45,349.597,41.774,5.98,.21,349.656,68.111,4.75,.84,349.706,-32.532,4.41,1.11,349.74,-9.611,4.99,-.02,349.776,-13.455,5.19,.9,349.778,-13.459,5.2,.79,349.85,-5.124,5.56,.39,349.85,-18.075,5.96,1.53,349.874,48.625,5.44,1.01,349.968,42.078,5.81,1.51,350.086,5.381,5.05,1.2,350.159,23.74,4.58,.18,350.207,30.415,5.58,1.5,350.222,38.182,5.77,.47,350.315,-26.987,5.65,.82,350.479,31.812,5.35,-.1,350.636,60.133,5.56,1.68,350.663,-15.039,5.19,.2,350.743,-20.101,3.96,1.08,350.769,12.314,5.09,1.31,351.055,-51.891,5.75,1.61,351.209,62.283,4.96,1.68,351.212,32.385,5.56,-.07,351.331,-56.849,5.6,1.06,351.345,23.404,4.42,.62,351.512,-20.642,4.38,1.46,351.652,-52.722,5.53,.41,351.733,1.256,4.95,.04,351.754,87.308,5.56,.25,351.781,42.912,5.75,-.01,351.812,-58.476,5.63,.98,351.819,70.36,5.6,.16,351.918,25.167,5.99,-.07,351.992,6.379,4.27,1.06,352.016,-87.482,5.5,1.28,352.254,-63.111,5.66,-.14,352.289,12.761,4.54,.94,352.508,58.549,4.89,-.12,352.823,39.236,5.22,1.03,353.243,-37.818,4.38,-.1,353.319,-20.915,4.7,.02,353.332,-77.385,5.82,.68,353.367,22.499,5.33,1.48,353.488,31.325,4.97,1.38,353.538,-1.248,5.91,.3,353.656,40.236,5.55,.1,353.659,33.497,5.63,1.04,353.706,-15.246,5.95,1.35,353.746,71.642,5.86,1.68,353.769,-42.615,4.69,.08,354.097,2.102,5.68,.45,354.384,44.429,5.81,-.06,354.391,46.458,3.81,.98,354.415,-13.06,5.66,1.02,354.462,-45.492,4.74,.08,354.487,18.401,5.49,.01,354.534,43.268,4.29,-.08,354.599,-76.87,5.99,.91,354.785,50.472,5.35,-.06,354.792,75.293,5.95,.12,354.837,77.632,3.21,1.03,354.838,74.003,5.98,.89,354.946,-14.222,4.97,.26,354.979,9.677,5.99,.21,354.988,5.626,4.13,.51,355.102,44.334,4.15,-.07,355.159,-32.073,5.3,.96,355.287,-11.681,5.89,.98,355.394,-18.027,5.36,1.58,355.441,-17.817,4.82,.82,355.486,7.25,5.89,.1,355.512,1.78,4.49,.2,355.616,-15.448,5.27,1.34,355.681,-14.545,4.49,-.03,355.843,10.332,5.09,1.69,355.998,29.361,4.93,.94,356.05,-64.404,5.73,1.39,356.05,-18.277,5.24,-.08,356.17,-78.791,5.74,1.11,356.504,-18.678,5.28,.3,356.509,46.42,4.97,1.09,356.598,3.487,4.95,2.51,356.653,66.782,5.95,-.05,356.758,57.451,5.55,1.63,356.764,58.652,4.88,1.12,356.816,-11.911,5.74,1.07,356.817,-50.227,5.18,-.16,356.978,67.807,5.05,.01,356.986,-2.762,5.49,.94,357.209,62.215,5.43,.67,357.231,-28.13,4.59,0,357.365,1.076,5.77,.17,357.414,28.842,5.95,.19,357.421,36.425,5.86,.81,357.561,-9.974,5.93,1.13,357.639,-14.402,5.7,1.49,357.839,9.313,5.77,1.66,357.839,-18.909,5.17,-.12,357.991,2.93,5.59,1.53,358.027,-82.019,5.1,.93,358.122,19.12,5.06,1.59,358.125,-14.251,5.85,1.25,358.155,10.947,5.3,.19,358.211,-8.997,5.76,1.17,358.231,-3.155,5.93,1.07,358.596,57.499,4.51,1.19,358.694,.109,5.78,1.47,359.285,55.706,5.57,.48,359.333,-62.957,5.95,.1,359.387,-82.17,5.72,1.05,359.396,-64.298,5,.06,359.44,25.141,4.63,1.58,359.668,-3.556,4.88,.93,359.732,-52.746,5.13,1.12,359.752,55.755,4.88,-.07,359.828,6.863,4.03,.42,359.866,-29.485,5.59,1.6,359.872,33.724,5.81,.54,359.979,-65.577,4.49,-.07],Rh=[30.975,42.33,17.433,35.621,17.433,35.621,9.832,30.861,9.832,30.861,2.097,29.09,14.302,23.418,11.835,24.267,11.835,24.267,9.639,29.312,9.639,29.312,9.832,30.861,9.832,30.861,9.22,33.719,9.22,33.719,354.534,43.268,354.534,43.268,345.48,42.326,354.534,43.268,355.102,44.334,355.102,44.334,354.391,46.458,17.433,35.621,14.188,38.499,14.188,38.499,12.454,41.079,12.454,41.079,17.375,47.242,17.375,47.242,24.498,48.628,355.102,44.334,356.509,46.42,142.311,-35.951,156.788,-31.068,156.788,-31.068,164.179,-37.138,221.965,-79.045,245.087,-78.696,245.087,-78.696,250.769,-77.517,250.769,-77.517,248.363,-78.897,311.919,-9.496,313.163,-8.983,313.163,-8.983,322.89,-5.571,322.89,-5.571,331.446,-.32,331.446,-.32,335.414,-1.387,335.414,-1.387,337.208,-.02,337.208,-.02,338.839,-.117,338.839,-.117,343.154,-7.58,343.154,-7.58,349.476,-9.182,349.476,-9.182,347.362,-21.172,322.89,-5.571,331.609,-13.87,331.446,-.32,334.209,-7.783,337.208,-.02,336.319,1.377,350.743,-20.101,349.476,-9.182,349.476,-9.182,355.441,-17.817,296.565,10.613,297.696,8.868,297.696,8.868,298.828,6.407,298.828,6.407,302.826,-.822,302.826,-.822,298.118,1.006,298.118,1.006,291.375,3.115,291.375,3.115,286.353,13.864,286.353,13.864,297.696,8.868,297.696,8.868,291.375,3.115,291.375,3.115,286.562,-4.883,261.349,-56.378,262.775,-60.684,262.775,-60.684,252.447,-59.041,252.447,-59.041,254.655,-55.99,254.655,-55.99,254.896,-53.16,254.896,-53.16,262.96,-49.876,262.96,-49.876,261.325,-55.53,42.496,27.261,31.793,23.462,31.793,23.462,28.66,20.808,28.66,20.808,28.383,19.294,89.882,44.947,79.172,45.998,79.172,45.998,76.629,41.234,76.629,41.234,74.248,33.166,74.248,33.166,81.573,28.608,81.573,28.608,89.93,37.213,89.93,37.213,89.882,44.947,89.882,44.947,89.882,54.285,89.882,54.285,79.172,45.998,79.172,45.998,75.492,43.823,75.492,43.823,75.62,41.076,206.816,17.457,208.671,18.398,208.671,18.398,213.915,19.182,213.915,19.182,217.958,30.371,217.958,30.371,218.019,38.308,218.019,38.308,225.487,40.391,225.487,40.391,228.876,33.315,228.876,33.315,221.247,27.074,221.247,27.074,213.915,19.182,213.915,19.182,220.287,13.728,218.019,38.308,214.096,46.088,214.096,46.088,213.366,51.788,213.366,51.788,216.299,51.851,216.299,51.851,214.096,46.088,67.709,-44.954,70.141,-41.864,70.141,-41.864,70.514,-37.144,70.514,-37.144,76.102,-35.483,74.322,53.752,75.855,60.442,75.855,60.442,73.513,66.343,73.513,66.343,57.59,71.332,57.59,71.332,57.38,65.526,57.38,65.526,52.267,59.94,73.513,66.343,94.712,69.32,94.712,69.32,105.017,76.977,134.622,11.858,131.171,18.154,131.171,18.154,130.821,21.468,130.821,21.468,131.667,28.765,131.171,18.154,124.129,9.185,194.002,38.315,188.436,41.358,95.675,-17.956,101.287,-16.716,101.287,-16.716,105.756,-23.833,105.756,-23.833,107.098,-26.393,107.098,-26.393,105.43,-27.935,105.43,-27.935,104.656,-28.972,104.656,-28.972,95.078,-30.063,111.024,-29.303,107.098,-26.393,101.287,-16.716,104.034,-17.054,104.034,-17.054,105.94,-15.633,105.94,-15.633,103.547,-12.039,103.547,-12.039,104.034,-17.054,114.826,5.225,111.788,8.289,304.412,-12.508,305.253,-14.781,305.253,-14.781,307.215,-17.814,307.215,-17.814,311.524,-25.271,311.524,-25.271,312.955,-26.919,312.955,-26.919,321.667,-22.411,321.667,-22.411,326.76,-16.127,326.76,-16.127,325.023,-16.662,325.023,-16.662,320.562,-16.834,320.562,-16.834,316.487,-17.233,316.487,-17.233,304.412,-12.508,99.44,-43.196,95.988,-52.696,95.988,-52.696,138.3,-69.717,138.3,-69.717,153.434,-70.038,153.434,-70.038,160.739,-64.394,160.739,-64.394,158.006,-61.685,158.006,-61.685,154.271,-61.332,154.271,-61.332,139.273,-59.275,139.273,-59.275,125.629,-59.51,125.629,-59.51,119.195,-52.982,119.195,-52.982,122.383,-47.337,122.383,-47.337,131.176,-54.709,131.176,-54.709,139.273,-59.275,160.739,-64.394,166.635,-62.424,166.635,-62.424,167.142,-61.947,167.142,-61.947,168.15,-60.318,168.15,-60.318,167.148,-58.975,167.148,-58.975,163.374,-58.853,163.374,-58.853,158.006,-61.685,28.599,63.67,21.454,60.235,21.454,60.235,14.177,60.717,14.177,60.717,10.127,56.537,10.127,56.537,2.295,59.15,170.252,-54.491,182.09,-50.722,182.09,-50.722,187.01,-50.231,187.01,-50.231,190.379,-48.96,190.379,-48.96,204.972,-53.466,204.972,-53.466,208.885,-47.288,208.885,-47.288,207.404,-42.474,207.404,-42.474,207.376,-41.688,207.376,-41.688,211.671,-36.37,211.671,-36.37,218.877,-42.158,218.877,-42.158,224.79,-42.104,207.376,-41.688,200.149,-36.712,219.896,-60.837,204.972,-53.466,204.972,-53.466,210.956,-60.373,187.01,-50.231,182.913,-52.368,182.913,-52.368,172.942,-59.442,307.395,62.994,311.322,61.839,311.322,61.839,319.645,62.586,319.645,62.586,325.877,58.78,325.877,58.78,333.759,57.044,333.759,57.044,332.714,58.201,332.714,58.201,337.293,58.415,337.293,58.415,342.42,66.2,342.42,66.2,354.837,77.632,354.837,77.632,322.165,70.561,322.165,70.561,319.645,62.586,322.165,70.561,342.42,66.2,40.825,3.236,38.969,5.593,38.969,5.593,37.04,8.46,37.04,8.46,41.236,10.114,41.236,10.114,44.929,8.907,44.929,8.907,45.57,4.09,45.57,4.09,40.825,3.236,40.825,3.236,39.871,.329,39.871,.329,34.837,-2.978,34.837,-2.978,27.865,-10.335,27.865,-10.335,26.017,-15.938,26.017,-15.938,10.897,-17.987,10.897,-17.987,4.857,-8.824,4.857,-8.824,17.148,-10.182,17.148,-10.182,21.006,-8.183,21.006,-8.183,27.865,-10.335,124.632,-76.92,158.867,-78.608,158.867,-78.608,161.318,-80.47,161.318,-80.47,184.587,-79.312,184.587,-79.312,179.907,-78.222,179.907,-78.222,158.867,-78.608,229.379,-58.801,220.627,-64.975,220.627,-64.975,230.844,-59.321,95.528,-33.436,87.74,-35.768,87.74,-35.768,84.912,-34.074,84.912,-34.074,82.803,-35.471,87.74,-35.768,89.787,-42.815,197.497,17.529,197.968,27.878,197.968,27.878,186.734,28.268,284.681,-37.107,286.605,-37.063,286.605,-37.063,287.368,-37.904,287.368,-37.904,287.507,-39.341,287.507,-39.341,287.087,-40.497,287.087,-40.497,285.779,-42.095,285.779,-42.095,282.396,-43.434,282.396,-43.434,278.376,-42.312,233.232,31.359,231.957,29.106,231.957,29.106,233.672,26.715,233.672,26.715,235.686,26.296,235.686,26.296,237.399,26.068,237.399,26.068,239.397,26.878,239.397,26.878,240.361,29.851,182.103,-24.729,182.531,-22.62,182.531,-22.62,183.952,-17.542,183.952,-17.542,187.466,-16.515,187.466,-16.515,188.597,-23.397,188.597,-23.397,182.531,-22.62,174.171,-9.802,171.153,-10.859,171.153,-10.859,169.835,-14.778,169.835,-14.778,164.944,-18.299,164.944,-18.299,167.915,-22.826,167.915,-22.826,170.841,-18.78,170.841,-18.78,171.22,-17.684,171.22,-17.684,176.191,-18.351,176.191,-18.351,179.004,-17.151,169.835,-14.778,171.22,-17.684,191.93,-59.689,183.786,-58.749,186.65,-63.099,187.792,-57.113,318.234,30.227,311.553,33.97,311.553,33.97,305.557,40.257,305.557,40.257,296.244,45.131,296.244,45.131,292.427,51.73,292.427,51.73,289.276,53.368,310.358,45.28,305.557,40.257,305.557,40.257,299.077,35.083,299.077,35.083,292.68,27.96,308.303,11.303,309.387,14.595,309.387,14.595,309.909,15.912,309.909,15.912,311.662,16.124,311.662,16.124,310.865,15.075,310.865,15.075,309.387,14.595,64.007,-51.487,68.499,-55.045,68.499,-55.045,83.406,-62.49,83.406,-62.49,86.193,-65.736,86.193,-65.736,88.525,-63.09,88.525,-63.09,83.406,-62.49,83.406,-62.49,76.378,-57.473,76.378,-57.473,68.499,-55.045,268.382,56.873,269.151,51.489,269.151,51.489,262.608,52.301,262.608,52.301,263.067,55.173,263.067,55.173,268.382,56.873,268.382,56.873,288.139,67.662,288.139,67.662,275.189,71.338,275.189,71.338,257.197,65.715,257.197,65.715,245.998,61.514,245.998,61.514,240.472,58.565,240.472,58.565,231.232,58.966,231.232,58.966,211.097,64.376,211.097,64.376,188.371,69.788,188.371,69.788,172.851,69.331,275.189,71.338,275.264,72.733,288.139,67.662,297.043,70.268,318.956,5.248,318.62,10.007,318.62,10.007,317.585,10.132,76.962,-5.086,71.376,-3.255,71.376,-3.255,69.08,-3.353,69.08,-3.353,62.966,-6.838,62.966,-6.838,59.507,-13.508,59.507,-13.508,56.536,-12.102,56.536,-12.102,55.812,-9.763,55.812,-9.763,53.233,-9.458,53.233,-9.458,44.107,-8.898,44.107,-8.898,41.031,-13.859,41.031,-13.859,41.276,-18.573,41.276,-18.573,45.598,-23.625,45.598,-23.625,49.879,-21.758,49.879,-21.758,53.447,-21.633,53.447,-21.633,56.712,-23.25,56.712,-23.25,68.888,-30.562,68.888,-30.562,66.009,-34.017,66.009,-34.017,64.474,-33.798,64.474,-33.798,57.364,-36.2,57.364,-36.2,54.274,-40.275,54.274,-40.275,49.982,-43.07,49.982,-43.07,44.565,-40.305,44.565,-40.305,40.167,-39.855,40.167,-39.855,36.746,-47.704,36.746,-47.704,34.127,-51.512,34.127,-51.512,28.989,-51.609,28.989,-51.609,24.428,-57.237,48.019,-28.988,42.273,-32.406,42.273,-32.406,31.123,-29.297,93.719,22.507,95.74,22.514,95.74,22.514,100.983,25.131,100.983,25.131,107.785,30.245,107.785,30.245,113.649,31.888,113.649,31.888,116.329,28.026,116.329,28.026,113.981,26.896,113.981,26.896,110.031,21.982,110.031,21.982,106.027,20.57,106.027,20.57,99.428,16.399,99.428,16.399,101.322,12.896,110.031,21.982,109.523,16.54,345.22,-52.754,342.139,-51.317,342.139,-51.317,340.667,-46.885,340.667,-46.885,337.439,-43.749,337.439,-43.749,332.058,-46.961,332.058,-46.961,340.667,-46.885,337.317,-43.496,333.904,-41.347,333.904,-41.347,331.529,-39.543,331.529,-39.543,328.482,-37.365,245.48,19.153,247.555,21.49,247.555,21.49,250.322,31.603,250.322,31.603,250.724,38.922,250.724,38.922,248.526,42.437,248.526,42.437,244.935,46.313,244.935,46.313,242.192,44.935,242.192,44.935,238.169,42.452,250.322,31.603,255.072,30.926,250.724,38.922,258.762,36.809,269.063,37.251,260.921,37.146,260.921,37.146,258.762,36.809,258.762,36.809,255.072,30.926,255.072,30.926,258.758,24.839,258.758,24.839,266.615,27.721,266.615,27.721,269.441,29.248,269.441,29.248,271.886,28.762,258.662,14.39,247.555,21.49,63.501,-42.294,40.639,-50.8,40.639,-50.8,39.352,-52.543,39.352,-52.543,40.165,-54.55,40.165,-54.55,45.903,-59.738,45.903,-59.738,44.699,-64.071,131.694,6.419,132.108,5.838,132.108,5.838,130.806,3.399,130.806,3.399,129.689,3.341,129.689,3.341,129.414,5.704,129.414,5.704,131.694,6.419,131.694,6.419,133.848,5.946,133.848,5.946,138.591,2.314,138.591,2.314,144.964,-1.143,144.964,-1.143,141.897,-8.659,141.897,-8.659,147.87,-14.847,147.87,-14.847,152.647,-12.354,152.647,-12.354,156.523,-16.836,156.523,-16.836,162.406,-16.194,162.406,-16.194,173.25,-31.858,173.25,-31.858,178.227,-33.908,178.227,-33.908,199.73,-23.172,199.73,-23.172,211.593,-26.682,211.593,-26.682,222.572,-27.96,6.438,-77.254,56.81,-74.239,56.81,-74.239,39.897,-68.267,39.897,-68.267,35.437,-68.659,35.437,-68.659,28.734,-67.647,28.734,-67.647,29.692,-61.57,309.392,-47.291,311.01,-51.921,311.01,-51.921,313.702,-58.454,313.702,-58.454,329.48,-54.993,329.48,-54.993,319.967,-53.449,319.967,-53.449,309.392,-47.291,335.89,52.229,337.823,50.282,337.823,50.282,337.383,47.707,337.383,47.707,335.256,46.537,335.256,46.537,337.622,43.123,337.622,43.123,340.129,44.276,340.129,44.276,337.383,47.707,337.383,47.707,336.129,49.476,336.129,49.476,335.89,52.229,337.622,43.123,333.47,39.715,333.47,39.715,333.992,37.749,152.093,11.967,151.833,16.763,151.833,16.763,154.993,19.841,154.993,19.841,168.527,20.524,168.527,20.524,177.265,14.572,177.265,14.572,168.56,15.43,168.56,15.43,152.093,11.967,154.993,19.841,154.173,23.417,154.173,23.417,148.191,26.007,148.191,26.007,146.463,23.774,151.857,35.245,156.478,33.796,156.478,33.796,163.328,34.215,163.328,34.215,156.971,36.707,156.971,36.707,151.857,35.245,151.857,35.245,143.556,36.398,91.539,-14.935,89.101,-14.168,89.101,-14.168,86.739,-14.822,86.739,-14.822,83.183,-17.822,83.183,-17.822,78.233,-16.206,78.233,-16.206,76.365,-22.371,76.365,-22.371,82.061,-20.759,82.061,-20.759,86.116,-22.448,86.116,-22.448,87.83,-20.879,78.308,-12.941,78.233,-16.206,78.233,-16.206,79.894,-13.177,226.018,-25.282,222.72,-16.042,222.72,-16.042,229.252,-9.383,229.252,-9.383,233.882,-14.79,233.882,-14.79,234.256,-28.135,234.256,-28.135,234.664,-29.778,222.72,-16.042,233.882,-14.79,237.74,-33.627,234.942,-34.412,234.942,-34.412,230.452,-36.261,230.452,-36.261,230.343,-40.648,230.343,-40.648,224.633,-43.134,224.633,-43.134,220.482,-47.388,220.482,-47.388,228.071,-52.099,228.071,-52.099,229.633,-47.875,229.633,-47.875,230.67,-44.69,230.67,-44.69,233.785,-41.167,233.785,-41.167,240.031,-38.397,240.031,-38.397,241.648,-36.802,230.343,-40.648,233.785,-41.167,94.906,59.011,104.319,58.423,104.319,58.423,111.678,49.212,111.678,49.212,125.709,43.188,125.709,43.188,135.16,41.783,135.16,41.783,139.711,36.803,139.711,36.803,140.264,34.393,281.193,37.605,281.095,39.613,281.095,39.613,279.235,38.784,279.235,38.784,281.193,37.605,281.193,37.605,283.626,36.899,283.626,36.899,284.736,32.69,284.736,32.69,282.52,33.363,282.52,33.363,281.193,37.605,92.56,-74.753,82.971,-76.341,82.971,-76.341,73.797,-74.937,73.797,-74.937,75.679,-71.314,312.492,-33.78,312.121,-43.989,312.121,-43.989,320.19,-40.809,320.19,-40.809,319.485,-32.172,319.485,-32.172,315.323,-32.258,315.323,-32.258,312.492,-33.78,115.312,-9.551,122.148,-2.984,122.148,-2.984,107.966,-.493,107.966,-.493,97.204,-7.033,97.204,-7.033,93.714,-6.275,107.966,-.493,101.965,2.412,101.965,2.412,95.942,4.593,95.942,4.593,98.226,7.333,98.226,7.333,100.244,9.896,176.402,-66.729,184.393,-67.961,184.393,-67.961,189.296,-69.136,189.296,-69.136,191.57,-68.108,191.57,-68.108,195.568,-71.549,195.568,-71.549,188.117,-72.133,188.117,-72.133,189.296,-69.136,241.623,-45.173,246.796,-47.555,246.796,-47.555,244.96,-50.156,244.96,-50.156,240.804,-49.23,240.804,-49.23,241.623,-45.173,216.73,-83.668,341.515,-81.382,341.515,-81.382,325.369,-77.39,325.369,-77.39,216.73,-83.668,269.757,-9.774,266.973,2.707,266.973,2.707,265.868,4.567,265.868,4.567,263.734,12.56,263.734,12.56,254.417,9.375,254.417,9.375,247.728,1.984,247.728,1.984,243.586,-3.694,243.586,-3.694,244.58,-4.692,244.58,-4.692,249.29,-10.567,249.29,-10.567,257.594,-15.725,254.417,9.375,249.29,-10.567,249.29,-10.567,247.785,-16.613,247.785,-16.613,246.756,-18.456,246.756,-18.456,246.026,-20.037,246.026,-20.037,246.396,-23.447,265.868,4.567,257.594,-15.725,257.594,-15.725,260.502,-25,260.502,-25,261.839,-29.867,91.893,14.768,88.596,20.276,88.596,20.276,90.98,20.139,90.98,20.139,92.985,14.209,92.985,14.209,90.596,9.647,90.596,9.647,88.793,7.407,88.793,7.407,81.283,6.35,81.283,6.35,73.724,10.151,74.637,1.714,73.563,2.441,73.563,2.441,72.802,5.605,72.802,5.605,72.46,6.961,72.46,6.961,72.653,8.9,72.653,8.9,73.724,10.151,73.724,10.151,74.093,13.514,74.093,13.514,76.142,15.404,76.142,15.404,77.425,15.597,78.635,-8.202,81.119,-2.397,81.119,-2.397,83.002,-.299,83.002,-.299,81.283,6.35,81.283,6.35,83.784,9.934,83.784,9.934,88.793,7.407,88.793,7.407,85.19,-1.943,85.19,-1.943,86.939,-9.67,85.19,-1.943,84.053,-1.202,84.053,-1.202,83.002,-.299,306.412,-56.735,311.24,-66.203,311.24,-66.203,302.182,-66.182,302.182,-66.182,283.054,-62.188,283.054,-62.188,275.807,-61.494,275.807,-61.494,272.145,-63.669,272.145,-63.669,266.433,-64.724,266.433,-64.724,280.759,-71.428,280.759,-71.428,300.148,-72.91,300.148,-72.91,311.24,-66.203,311.24,-66.203,321.611,-65.366,332.497,33.178,340.751,30.221,340.751,30.221,345.944,28.083,345.944,28.083,2.097,29.09,2.097,29.09,3.309,15.184,3.309,15.184,346.19,15.205,346.19,15.205,341.673,12.173,341.673,12.173,340.365,10.831,340.365,10.831,332.55,6.198,332.55,6.198,326.046,9.875,346.19,15.205,345.944,28.083,345.944,28.083,342.501,24.602,342.501,24.602,341.633,23.566,341.633,23.566,331.753,25.345,331.753,25.345,326.161,25.645,56.08,32.288,58.533,31.884,58.533,31.884,59.741,35.791,59.741,35.791,59.464,40.01,59.464,40.01,56.298,42.578,56.298,42.578,55.731,47.788,55.731,47.788,54.122,48.193,54.122,48.193,51.081,49.861,51.081,49.861,46.199,53.506,46.199,53.506,42.674,55.895,42.674,55.895,43.564,52.763,43.564,52.763,47.267,49.613,47.267,49.613,47.374,44.858,47.374,44.858,47.042,40.956,47.042,40.956,47.822,39.612,47.822,39.612,46.294,38.84,46.294,38.84,44.69,39.663,44.69,39.663,44.916,41.033,44.916,41.033,47.042,40.956,61.646,50.351,63.724,48.409,63.724,48.409,62.165,47.712,62.165,47.712,55.731,47.788,47.267,49.613,41.05,49.228,41.05,49.228,25.915,50.689,6.571,-42.306,16.521,-46.718,16.521,-46.718,22.091,-43.318,22.091,-43.318,22.813,-49.073,22.813,-49.073,17.096,-55.246,17.096,-55.246,16.521,-46.718,16.521,-46.718,2.353,-45.747,2.353,-45.747,6.571,-42.306,102.048,-61.941,87.457,-56.167,87.457,-56.167,86.821,-51.066,18.437,24.584,17.915,30.09,17.915,30.09,19.867,27.264,19.867,27.264,18.437,24.584,18.437,24.584,17.863,21.035,17.863,21.035,22.871,15.346,22.871,15.346,26.349,9.158,26.349,9.158,30.512,2.764,30.512,2.764,28.389,3.188,28.389,3.188,25.358,5.488,25.358,5.488,22.546,6.144,22.546,6.144,18.433,7.575,18.433,7.575,15.736,7.89,15.736,7.89,12.171,7.585,12.171,7.585,359.828,6.863,359.828,6.863,354.988,5.626,354.988,5.626,351.992,6.379,351.992,6.379,350.086,5.381,350.086,5.381,349.291,3.282,349.291,3.282,351.733,1.256,351.733,1.256,355.512,1.78,355.512,1.78,356.598,3.487,356.598,3.487,354.988,5.626,349.291,3.282,345.969,3.82,340.164,-27.044,344.413,-29.622,344.413,-29.622,343.987,-32.54,343.987,-32.54,343.131,-32.876,343.131,-32.876,337.876,-32.346,337.876,-32.346,332.096,-32.989,332.096,-32.989,326.237,-33.026,326.237,-33.026,326.934,-30.898,326.934,-30.898,332.096,-32.989,332.096,-32.989,340.164,-27.044,99.44,-43.196,109.286,-37.097,109.286,-37.097,113.845,-28.369,113.845,-28.369,114.708,-26.804,114.708,-26.804,117.324,-24.86,117.324,-24.86,119.215,-22.88,119.215,-22.88,121.886,-24.304,121.886,-24.304,120.896,-40.003,120.896,-40.003,122.383,-47.337,117.324,-24.86,117.022,-25.937,117.022,-25.937,115.952,-28.955,115.952,-28.955,113.845,-28.369,120.896,-40.003,130.026,-35.308,130.026,-35.308,130.898,-33.186,130.898,-33.186,132.633,-27.71,63.606,-62.474,64.121,-59.302,64.121,-59.302,59.687,-61.4,59.687,-61.4,56.05,-64.807,56.05,-64.807,63.606,-62.474,295.024,18.014,296.847,18.534,296.847,18.534,299.689,19.492,295.262,17.476,296.847,18.534,274.407,-36.762,276.043,-34.385,276.043,-34.385,275.249,-29.828,275.249,-29.828,276.993,-25.422,276.993,-25.422,273.441,-21.059,290.66,-44.459,290.972,-40.616,290.972,-40.616,285.653,-29.88,285.653,-29.88,281.414,-26.991,281.414,-26.991,276.993,-25.422,298.815,-41.868,299.934,-35.276,299.934,-35.276,298.96,-26.299,298.96,-26.299,294.177,-24.884,294.177,-24.884,291.319,-24.509,291.319,-24.509,288.885,-25.257,288.885,-25.257,283.816,-26.297,283.816,-26.297,281.414,-26.991,281.414,-26.991,275.249,-29.828,275.249,-29.828,271.452,-30.424,271.452,-30.424,276.043,-34.385,276.043,-34.385,285.653,-29.88,285.653,-29.88,286.735,-27.67,286.735,-27.67,283.816,-26.297,283.816,-26.297,286.171,-21.741,286.171,-21.741,287.441,-21.024,287.441,-21.024,289.409,-18.953,289.409,-18.953,290.418,-17.847,290.418,-17.847,290.432,-15.955,286.171,-21.741,284.433,-21.107,284.433,-21.107,283.542,-22.745,283.542,-22.745,283.816,-26.297,239.713,-26.114,240.083,-22.622,240.083,-22.622,241.359,-19.805,240.083,-22.622,245.297,-25.593,245.297,-25.593,247.352,-26.432,247.352,-26.432,248.971,-28.216,248.971,-28.216,252.541,-34.293,252.541,-34.293,252.968,-38.047,252.968,-38.047,253.646,-42.361,253.646,-42.361,258.038,-43.239,258.038,-43.239,264.33,-42.998,264.33,-42.998,266.896,-40.127,266.896,-40.127,265.622,-39.03,265.622,-39.03,263.402,-37.104,14.652,-29.357,357.231,-28.13,357.231,-28.13,349.706,-32.532,349.706,-32.532,353.243,-37.818,278.802,-8.244,281.794,-4.748,281.794,-4.748,280.568,-9.053,280.568,-9.053,277.299,-14.566,277.299,-14.566,278.802,-8.244,236.547,15.422,235.388,19.67,235.388,19.67,237.185,18.142,237.185,18.142,239.113,15.662,239.113,15.662,236.547,15.422,236.547,15.422,233.701,10.539,233.701,10.539,236.067,6.426,236.067,6.426,237.704,4.478,237.704,4.478,243.586,-3.694,257.594,-15.725,264.397,-15.399,264.397,-15.399,269.757,-9.774,269.757,-9.774,270.77,-8.18,270.77,-8.18,275.327,-2.899,275.327,-2.899,284.055,4.204,151.984,-.372,148.127,-8.105,148.127,-8.105,157.37,-2.739,157.37,-2.739,157.573,-.637,84.411,21.142,68.98,16.509,68.98,16.509,67.166,15.871,67.166,15.871,64.948,15.628,64.948,15.628,65.734,17.543,65.734,17.543,67.154,19.18,67.154,19.18,81.573,28.608,64.948,15.628,60.17,12.49,60.17,12.49,51.792,9.733,51.792,9.733,60.789,5.989,51.792,9.733,51.203,9.029,51.203,9.029,54.218,.402,272.807,-45.954,276.743,-45.968,276.743,-45.968,277.208,-49.071,28.27,29.579,32.386,34.987,32.386,34.987,34.329,33.847,34.329,33.847,28.27,29.579,252.166,-69.028,238.786,-63.431,238.786,-63.431,229.727,-68.68,229.727,-68.68,252.166,-69.028,334.625,-60.26,349.357,-58.236,349.357,-58.236,7.886,-62.958,7.886,-62.958,5.018,-64.875,5.018,-64.875,359.979,-65.577,359.979,-65.577,336.833,-64.966,336.833,-64.966,334.625,-60.26,183.857,57.033,165.932,61.751,165.932,61.751,165.46,56.382,165.46,56.382,178.458,53.695,178.458,53.695,183.857,57.033,183.857,57.033,193.507,55.96,193.507,55.96,200.981,54.925,200.981,54.925,206.885,49.313,178.458,53.695,176.513,47.779,176.513,47.779,169.62,33.094,169.62,33.094,169.547,31.531,176.513,47.779,167.416,44.498,167.416,44.498,155.582,41.499,167.416,44.498,154.274,42.914,165.932,61.751,142.882,63.062,142.882,63.062,127.566,60.718,127.566,60.718,147.747,59.039,147.747,59.039,165.46,56.382,165.46,56.382,148.026,54.064,148.026,54.064,143.214,51.677,143.214,51.677,134.802,48.042,135.906,47.157,143.214,51.677,236.015,77.794,244.376,75.755,244.376,75.755,230.182,71.834,230.182,71.834,222.676,74.156,222.676,74.156,236.015,77.794,236.015,77.794,251.493,82.037,251.493,82.037,263.054,86.587,263.054,86.587,37.955,89.264,131.176,-54.709,140.528,-55.011,140.528,-55.011,149.216,-54.568,149.216,-54.568,161.692,-49.42,161.692,-49.42,153.684,-42.122,153.684,-42.122,142.675,-40.467,142.675,-40.467,136.999,-43.433,136.999,-43.433,122.383,-47.337,176.465,6.529,177.674,1.765,177.674,1.765,184.976,-.667,184.976,-.667,190.415,-1.449,190.415,-1.449,197.488,-5.539,197.488,-5.539,201.298,-11.161,201.298,-11.161,214.004,-6,214.004,-6,220.765,-5.658,195.544,10.959,193.901,3.397,193.901,3.397,190.415,-1.449,197.488,-5.539,203.673,-.596,203.673,-.596,210.412,1.544,210.412,1.544,221.562,1.893,135.612,-66.396,126.434,-66.137,126.434,-66.137,121.983,-68.617,121.983,-68.617,109.208,-67.957,109.208,-67.957,107.187,-70.499,107.187,-70.499,121.983,-68.617,121.983,-68.617,135.612,-66.396,289.054,21.39,292.176,24.665,292.176,24.665,298.365,24.08,298.365,24.08,300.275,27.754,300.275,27.754,303.942,27.814],Vd=[["And","Androm\xE8de",.75,43,1],["Ant","Machine\u2005Pneumatique",156,-36,3],["Aps","Oiseau\u2005de\u2005Paradis",240,-74,3],["Aqr","Verseau",337.5,-5,2],["Aql","Aigle",291,8,1],["Ara","Autel",258,-56,3],["Ari","B\xE9lier",42,22,1],["Aur","Cocher",82.5,37,1],["Boo","Bouvier",223.5,35,1],["Cae","Burin",73.5,-42,3],["Cam","Girafe",84,72,2],["Cnc","Cancer",128.25,27,2],["CVn","Chiens\u2005de\u2005Chasse",192,43,2],["CMa","Grand\u2005Chien",97.5,-26,1],["CMi","Petit\u2005Chien",109.5,5,2],["Cap","Capricorne",315,-22,2],["Car","Car\xE8ne",144,-66,1],["Cas","Cassiop\xE9e",354,55.5,1],["Cen","Centaure",199.5,-40,1],["Cep","C\xE9ph\xE9e",337.5,71,2],["Cet","Baleine",28.5,-5,1],["Cha","Cam\xE9l\xE9on",189,-81,3],["Cir","Compas",217.5,-67,3],["Col","Colombe",85.5,-39,3],["Com","Chevelure\u2005de\u2005B\xE9r\xE9nice",193.5,24,3],["CrA","Couronne\u2005Australe",282,-40,3],["CrB","Couronne\u2005Bor\xE9ale",238.5,32,2],["Crv","Corbeau",186,-19.5,3],["Crt","Coupe",174.75,-15,3],["Cru","Croix\u2005du\u2005Sud",193.5,-62,2],["Cyg","Cygne",307.5,50,1],["Del","Dauphin",309,6,3],["Dor","Dorade",76.5,-64,3],["Dra","Dragon",268.5,64,2],["Equ","Petit\u2005Cheval",320.25,11.5,3],["Eri","Eridan",52.5,-18,1],["For","Fourneau",40.5,-28,3],["Gem","G\xE9meaux",107.25,23.5,1],["Gru","Grue",342,-41.5,3],["Her","Hercule",253.5,35,2],["Hor","Horloge",51,-52,3],["Hya","Hydre\u2005Femelle",150,-22,2],["Hyi","Hydre\u2005M\xE2le",34.5,-72,3],["Ind","Indien",318,-55.5,3],["Lac","L\xE9zard",342,47,3],["Leo","Lion",159,15,1],["LMi","Petit\u2005Lion",157.5,30,3],["Lep","Li\xE8vre",88.5,-25,3],["Lib","Balance",231,-26,2],["Lup","Loup",228.75,-35,3],["Lyn","Lynx",121.5,49,3],["Lyr","Lyre",279,30,2],["Men","Table",82.5,-80,3],["Mic","Microscope",316.5,-37,3],["Mon","Licorne",114.75,-6,2],["Mus","Mouche",195,-73,3],["Nor","R\xE8gle",243,-52,3],["Oct","Octant",300,-80,3],["Oph","Ophiuchus",258,3,2],["Ori","Orion",84,13,1],["Pav","Paon",297,-62,2],["Peg","P\xE9gase",334.5,16,1],["Per","Pers\xE9e",66,45,1],["Phe","Ph\xE9nix",16.5,-43,2],["Pic","Peintre",82.5,-50,3],["Psc","Poissons",19.5,15,2],["PsA","Poisson\u2005Austral",333,-29,2],["Pup","Poupe",111,-46,2],["Pyx","Boussole",132,-24,3],["Ret","R\xE9ticule",55.5,-61,3],["Sge","Fl\xE8che",291,18,3],["Sgr","Sagittaire",292.5,-34,1],["Sco","Scorpion",249,-38,1],["Scl","Sculpteur",1.5,-33,3],["Sct","\xC9cu\u2005de\u2005Sobieski",282,-12.5,3],["Ser","Serpent",232.5,5,3],["Ser","Serpent",280.5,3,3],["Sex","Sextant",157.5,-7,3],["Tau","Taureau",54,15,1],["Tel","T\xE9lescope",277.5,-54,3],["Tri","Triangle",27,34,3],["TrA","Triangle\u2005Austral",240,-67.5,2],["Tuc","Toucan",348,-64,3],["UMa","Grande\u2005Ourse",165,48,1],["UMi","Petite\u2005Ourse",226.5,68,2],["Vel","Voiles",143.25,-46,2],["Vir","Vierge",199.5,-4,1],["Vol","Poisson\u2005Volant",111,-73,3],["Vul","Petit\u2005Renard",295.5,21,3]];var Nh=[{id:"st",name:"Stratus",sub:"Couche grise et basse, ciel couvert",alt:"0,4 \xE0 1 km",base:.45,top:1.5,sc:7,cov:.95,shape:[.12,1,.22,2],vs:1.6,wind:.2,evolve:.002},{id:"sc",name:"Stratocumulus",sub:"Bancs gris et blancs en rouleaux",alt:"1 \xE0 2 km",base:1,top:1.95,sc:3.4,cov:.62,shape:[.22,.8,.35,.85],vs:1.9,wind:.25,evolve:.004},{id:"cu",name:"Cumulus",sub:"Petits moutons blancs de beau temps",alt:"1 \xE0 3 km",base:1.3,top:3.1,sc:4.2,cov:.27,shape:[.07,.5,.45,1],vs:1,wind:.25,evolve:.006},{id:"cg",name:"Cumulus bourgeonnants",sub:"Grandes tours blanches d\u2019\xE9t\xE9",alt:"1 \xE0 6 km",base:1.3,top:6.2,sc:8,cov:.26,shape:[.04,.42,.4,1],vs:.85,wind:.22,evolve:.005},{id:"ac",name:"Altocumulus",sub:"Ciel pommel\xE9, petits flocons",alt:"3,5 \xE0 4,5 km",base:3.6,top:4.35,sc:2.8,cov:.55,shape:[.25,.85,.35,.7],vs:1.4,wind:.45,evolve:.005}],S8=[{id:"ci",name:"Cirrus",sub:"Filaments de glace tr\xE8s hauts",alt:"8 \xE0 10 km"},{id:"cs",name:"Voile d\u2019altitude",sub:"Voile laiteux, halo autour du Soleil",alt:"7 \xE0 9 km"}],e1=[...Nh,...S8],Wd=128,qd=`
uniform float zSlice;
uniform float useCdf;
uniform float cdfR[33];
uniform float cdfG[33];
uniform float cdfB[33];
uniform float cdfA[33];
varying vec2 vUv;
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float worley(vec3 p, float f) {
  p *= f;
  vec3 i = floor(p), fr = fract(p);
  float d = 1e9;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 c = mod(i + o, f);
    vec3 pt = o + hash33(c + 0.5) - fr;
    d = min(d, dot(pt, pt));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}
float gnoise(vec3 p, float f) {
  p *= f;
  vec3 i = floor(p), fr = fract(p);
  vec3 u = fr * fr * fr * (fr * (fr * 6.0 - 15.0) + 10.0);
  float r[8];
  for (int k = 0; k < 8; k++) {
    vec3 o = vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1));
    vec3 g = normalize(hash33(mod(i + o, f) + 0.5) * 2.0 - 1.0);
    r[k] = dot(g, fr - o);
  }
  return mix(mix(mix(r[0], r[1], u.x), mix(r[2], r[3], u.x), u.y), mix(mix(r[4], r[5], u.x), mix(r[6], r[7], u.x), u.y), u.z);
}
float lut(float x, float c[33]) {
  float t = clamp(x, 0.0, 1.0) * 32.0;
  int i = int(min(floor(t), 31.0));
  return mix(c[i], c[i + 1], t - float(i));
}
void main() {
  vec3 p = vec3(vUv, zSlice);
  float pf = gnoise(p, 4.0) * 0.57 + gnoise(p, 8.0) * 0.29 + gnoise(p, 16.0) * 0.14;
  pf = clamp(pf * 0.9 + 0.5, 0.0, 1.0);
  float wf = worley(p, 4.0) * 0.625 + worley(p, 8.0) * 0.25 + worley(p, 16.0) * 0.125;
  // perlin-worley : formes rondes et gonfl\xE9es des cumulus
  float R = clamp((pf - (wf - 1.0)) / (2.0 - wf), 0.0, 1.0);
  R = R * 0.55 + wf * 0.45;
  // d\xE9tail : bourgeonnements fins
  float G = worley(p, 8.0) * 0.625 + worley(p, 16.0) * 0.25 + worley(p, 32.0) * 0.125;
  // grande \xE9chelle : o\xF9 se forment les nuages
  float B = clamp((gnoise(p, 2.0) * 0.7 + gnoise(p, 4.0) * 0.3) * 1.1 + 0.5, 0.0, 1.0);
  float A = worley(p, 2.0) * 0.7 + worley(p, 4.0) * 0.3;
  if (useCdf > 0.5) { R = lut(R, cdfR); G = lut(G, cdfG); B = lut(B, cdfB); A = lut(A, cdfA); }
  gl_FragColor = vec4(R, G, B, A);
}
`,Xd=`
precision highp float;
precision highp sampler3D;
${t1}
varying vec2 vUv;
uniform highp sampler3D noiseTex;
uniform mat4 projInv;
uniform mat4 camWorld;
uniform float probe;
uniform vec4 lGeo[5];
uniform vec4 lShape[5];
uniform vec4 lWind[5];
uniform vec3 keyDir;
uniform vec3 keyCol;
uniform vec3 skyAmb;
uniform vec3 gndAmb;
uniform vec4 flat1; // cirrus : quantit\xE9, d\xE9calage x, d\xE9calage z, \u2014
uniform vec4 flat2; // voile : quantit\xE9, d\xE9calage x, d\xE9calage z, \u2014
uniform float uQ;       // qualit\xE9 : 0 \xE9conomie, 1 normale, 2 haute
uniform float passJit;  // affinage progressif : d\xE9calage du pas pour cette passe
uniform vec2 uvJit;     // affinage progressif : d\xE9calage sous le pixel
uniform float phaseN;   // affinage progressif : motif n\xD7n (0 = tous les pixels)
uniform float phase;    // affinage progressif : case du motif calcul\xE9e \xE0 cette passe
uniform vec2 phaseOff;  // affinage : position de la case dans le motif
uniform vec2 accSize;   // affinage : taille de l'image affin\xE9e
uniform float shMode;   // 1 : carte des ombres des nuages sur le sol
uniform float shSpan;   // demi-largeur de la carte des ombres (km)

const vec3 P0 = vec3(0.0, RG + OBS, 0.0);
const float SIG = 42.0; // extinction des gouttelettes (1/km par unit\xE9 de densit\xE9)

float remap(float v, float a, float b, float c, float d) { return c + (v - a) * (d - c) / (b - a); }
float hg(float mu, float g) { float g2 = g * g; return (1.0 - g2) / (4.0 * PI * pow(1.0 + g2 - 2.0 * g * mu, 1.5)); }

// distance de sortie d'une sph\xE8re de rayon r centr\xE9e sur la Terre
float shell(vec3 d, float r) {
  float b = dot(P0, d);
  float c = dot(P0, P0) - r * r;
  return -b + sqrt(max(0.0, b * b - c));
}
// premi\xE8re intersection (t > 0) d'un rayon partant de p avec la sph\xE8re de rayon r ; -1 si aucune
float sphereHit(vec3 p, vec3 d, float r) {
  float b = dot(p, d);
  float c = dot(p, p) - r * r;
  float h = b * b - c;
  if (h < 0.0) return -1.0;
  h = sqrt(h);
  float t = -b - h;
  if (t > 0.0) return t;
  t = -b + h;
  return t > 0.0 ? t : -1.0;
}
// lumi\xE8re (Soleil ou Lune) arrivant \xE0 un point de l'atmosph\xE8re, ombre de la Terre adoucie
vec3 keyAt(vec3 p) {
  float b = dot(p, keyDir);
  float rmin = b < 0.0 ? sqrt(max(0.0, dot(p, p) - b * b)) : length(p);
  // la r\xE9fraction courbe les rayons rasants : l'ombre de la Terre commence un peu plus bas
  float sh = smoothstep(RG - 3.0, RG - 0.8, rmin);
  if (sh <= 0.0) return vec3(0.0);
  return extinction(opticalToSun(p, keyDir)) * sh * keyCol;
}
// transmittance de l'air entre l'observateur et un point (brume, rougissement au loin)
vec3 airTo(vec3 d, float len) {
  vec3 od = vec3(0.0);
  float ds = len / 8.0;
  for (int i = 0; i < 8; i++) {
    vec3 q = P0 + d * ((float(i) + 0.5) * ds);
    float h = length(q) - RG;
    od += vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25.0) / 15.0)) * ds;
  }
  return extinction(od);
}

float dens(int i, vec3 q, bool hq, float lod) {
  vec4 G = lGeo[i];
  float alt = length(q) - RG;
  float h = (alt - G.x) / (G.y - G.x);
  if (h <= 0.0 || h >= 1.0) return 0.0;
  vec4 S = lShape[i];
  vec4 W = lWind[i];
  vec2 xz = q.xz + W.xy;
  vec4 wm = texture(noiseTex, vec3(xz / (G.z * 8.0), 0.37));
  float cov = clamp(G.w * (0.3 + 1.4 * wm.b), 0.0, 1.0);
  // les cellules les plus fournies montent plus haut
  float topH = mix(S.y, 1.0, clamp(wm.a * 1.2 - 0.1, 0.0, 1.0));
  float prof = smoothstep(0.0, S.x, h) * (1.0 - smoothstep(topH * 0.55, topH, h));
  if (prof <= 0.0) return 0.0;
  vec3 nc = vec3(xz.x / G.z, alt / G.z * W.w + W.z, xz.y / G.z);
  if (hq && uQ > 0.5) {
    // tourbillons : les coordonn\xE9es sont tordues par un bruit plus fin (bords en volutes)
    vec4 tw = texture(noiseTex, nc * 1.7 + vec3(0.31, 0.17, 0.53));
    nc += (tw.rgb - 0.5) * (0.07 + 0.05 * h) * lod;
  }
  float base = texture(noiseTex, nc).r;
  float d = remap(base * prof, 1.0 - cov, 1.0, 0.0, 1.0);
  if (d <= 0.0) return 0.0;
  if (hq) {
    float det = texture(noiseTex, nc * 4.0).g;
    if (uQ > 1.5) det = det * 0.72 + texture(noiseTex, nc * 11.0 + vec3(0.5, 0.2, 0.7)).g * 0.28 * lod + 0.14 * (1.0 - lod);
    // base effiloch\xE9e, sommet en choux-fleurs
    float er = mix(1.0 - det, det, clamp(h * 3.0, 0.0, 1.0)) * S.z * lod;
    d = remap(d, er, 1.0, 0.0, 1.0);
  }
  return clamp(d, 0.0, 1.0) * S.w;
}

// ombre port\xE9e par les autres couches sur un point (qualit\xE9 haute) : bandes d'ombre au coucher
float layerShadow(int self, vec3 q) {
  float tau = 0.0;
  for (int j = 0; j < 5; j++) {
    if (j == self || lGeo[j].w <= 0.0) continue;
    vec4 G = lGeo[j];
    float hm = (G.x + G.y) * 0.5;
    float t = sphereHit(q, keyDir, RG + hm);
    if (t < 0.0 || t > 400.0) continue;
    vec3 pt = q + keyDir * t;
    float sn = abs(dot(normalize(pt), keyDir));
    float path = min((G.y - G.x) / max(sn, 0.06), 30.0);
    float dd = dens(j, pt, false, 1.0) + dens(j, pt + keyDir * path * 0.25, false, 1.0);
    tau += dd * 0.5 * SIG * path * 0.35;
  }
  return exp(-tau);
}

// une couche : renvoie la lumi\xE8re diffus\xE9e (rgb) et la transmittance (a) ; tHit : distance moyenne
vec4 marchLayer(int i, vec3 d, float jit, out float tHit) {
  tHit = 0.0;
  vec4 G = lGeo[i];
  float t0 = shell(d, RG + G.x), t1 = shell(d, RG + G.y);
  float farEnd = uQ > 1.5 ? 250.0 : 170.0;
  if (t0 > farEnd) return vec4(0.0, 0.0, 0.0, 1.0);
  t1 = min(t1, t0 + 28.0);
  float len = t1 - t0;
  // pendant le mouvement, calcul l\xE9ger ; le surcro\xEEt de pr\xE9cision est r\xE9serv\xE9 \xE0 l'affinage \xE0 l'arr\xEAt
  float qm = phaseN > 0.5 ? uQ : 0.0;
  float stepK = qm > 1.5 ? 0.055 : qm > 0.5 ? 0.075 : 0.09;
  float nMax = qm > 1.5 ? 96.0 : qm > 0.5 ? 64.0 : 44.0;
  int N = int(clamp(ceil(len / stepK), 10.0, nMax));
  // au loin, les petits d\xE9tails disparaissent (\xE9vite le grain)
  float lod = clamp(1.0 - (t0 - 4.0) / (G.z * 9.0), 0.15, 1.0);
  float dt = len / float(N);
  vec3 kE = keyAt(P0 + d * (t0 + len * 0.5) + vec3(0.0, (G.y - G.x) * 0.3, 0.0));
  bool lit = dot(kE, vec3(1.0)) > 1e-9;
  // au loin, d\xE9calage r\xE9gulier plut\xF4t qu'al\xE9atoire (pas de grain \xE0 l'horizon)
  float jf = mix(jit, 0.5, smoothstep(15.0, 60.0, t0) * (phaseN > 0.5 ? 0.3 : 1.0));
  float mu = dot(d, keyDir);
  float ph = mix(hg(mu, 0.82), hg(mu, -0.25), 0.22);
  float ph2 = hg(mu, 0.45);
  float reach = clamp((G.y - G.x) * 1.4, 0.6, 3.2);
  vec3 acc = vec3(0.0);
  float T = 1.0, wsum = 0.0;
  int LK = qm > 1.5 ? 8 : qm > 0.5 ? 6 : 5;
  for (int s = 0; s < 96; s++) {
    if (s >= N) break;
    float t = t0 + (float(s) + jf) * dt;
    vec3 q = P0 + d * t;
    float den = dens(i, q, true, lod);
    if (den > 0.003) {
      float alt = length(q) - RG;
      float hf = clamp((alt - G.x) / (G.y - G.x), 0.0, 1.0);
      vec3 S = vec3(0.0);
      if (lit) {
        float od = 0.0, lt = 0.0;
        // m\xEAme port\xE9e totale quel que soit le nombre d'\xE9chantillons, plus serr\xE9s pr\xE8s du point
        float sig2 = 40.0 * 3.0 / float((LK - 1) * LK * (LK + 1));
        for (int k = 0; k < 8; k++) {
          if (k >= LK) break;
          float st = reach * (0.04 * 5.0 / float(LK) + 0.06 * float(k * k + k) * sig2);
          od += dens(i, q + keyDir * (lt + st * 0.5), false, 1.0) * st;
          lt += st;
        }
        float tau = SIG * od;
        // diffusion simple (vers l'avant : liser\xE9 d'argent) + diffusion multiple (blanc lumineux)
        float single = ph * exp(-tau) + 0.5 * ph2 * exp(-tau * 0.35);
        float multi = 0.12 * exp(-tau * 0.09) + 0.025 * exp(-tau * 0.025);
        float powder = mix(1.0, 1.0 - exp(-den * SIG * 0.12), 0.6 * clamp(0.5 - mu * 0.5, 0.0, 1.0));
        S = kE * (single + multi * powder);
        if (qm > 1.5) S *= layerShadow(i, q);
      }
      // ciel bleu au-dessus, sol en dessous ; un peu moins au c\u0153ur du nuage
      // lumi\xE8re du ciel venue d'en haut (att\xE9nu\xE9e par l'\xE9paisseur au-dessus), lumi\xE8re du sol en dessous
      float up = exp(-SIG * den * (G.y - alt) * 0.06);
      S += skyAmb * (0.45 + 0.55 * hf) * (0.25 + 0.75 * up) + gndAmb * (1.0 - hf) * 0.6;
      float a = exp(-SIG * den * dt);
      float w = T * (1.0 - a);
      acc += S * w;
      tHit += t * w; wsum += w;
      T *= a;
      if (T < 0.012) { T = 0.0; break; }
    }
  }
  tHit = wsum > 0.0 ? tHit / wsum : t0;
  // tr\xE8s loin, les nuages se fondent dans la brume de l'horizon
  float far = uQ > 1.5 ? 1.0 - smoothstep(110.0, 245.0, t0) : 1.0 - smoothstep(70.0, 165.0, t0);
  return vec4(acc * far, 1.0 - (1.0 - T) * far);
}

// cirrus et voile : couches fines, cristaux de glace
vec4 flatLayer(vec3 d, float alt, vec4 P, bool veil, out float tc) {
  tc = shell(d, RG + alt);
  vec3 p = P0 + d * tc;
  vec2 xz = p.xz + P.yz;
  float tau;
  if (veil) {
    float n = texture(noiseTex, vec3(xz / 60.0, 0.71)).b;
    float n2 = texture(noiseTex, vec3(xz / 9.0, 0.29)).r;
    tau = P.x * (0.18 + 0.32 * n + 0.1 * n2);
  } else {
    // filaments \xE9tir\xE9s dans le sens du vent
    vec2 u = vec2(xz.x / 30.0, xz.y / 7.0);
    float n = texture(noiseTex, vec3(u.x, 0.11, u.y)).b;
    float s1 = texture(noiseTex, vec3(u.x * 3.0, 0.53, u.y * 0.7)).r;
    float s2 = texture(noiseTex, vec3(u.x * 9.0, 0.83, u.y * 1.6)).g;
    float m = smoothstep(0.42, 0.9, n * 0.75 + s1 * 0.45 - 0.2) * (0.55 + 0.45 * s2);
    tau = P.x * m * 0.75;
  }
  if (tau <= 0.001) return vec4(0.0, 0.0, 0.0, 1.0);
  vec3 kE = keyAt(p);
  if (uQ > 1.5) kE *= layerShadow(-1, p);
  float mu = dot(d, keyDir);
  vec3 ph = vec3(mix(hg(mu, 0.8), hg(mu, 0.1), 0.35));
  if (veil) {
    // halo de 22\xB0 (r\xE9fraction dans les prismes de glace), bord int\xE9rieur rouge\xE2tre
    float ang = acos(clamp(mu, -1.0, 1.0));
    vec3 c = vec3(0.3788, 0.3840, 0.3892);
    vec3 hl = exp(-pow((vec3(ang) - c) / 0.011, vec3(2.0)));
    ph += hl * 0.32 + 0.05 * smoothstep(0.37, 0.45, ang) * exp(-(ang - 0.4) * 3.0);
    ph *= mix(0.75, 1.0, smoothstep(0.30, 0.37, ang));
  }
  float a = 1.0 - exp(-tau);
  vec3 L = (kE * ph * 1.3 + skyAmb * 0.55) * a;
  return vec4(L, 1.0 - a);
}

vec3 rayDir(vec2 uv) {
  if (probe > 0.5) {
    int k = int(floor(gl_FragCoord.x));
    if (k == 0) return keyDir;
    if (k == 1) return vec3(0.0, 1.0, 0.0);
    float az = float(k) * 0.9 + 0.3;
    float e = k < 5 ? 0.95 : 0.38;
    return vec3(cos(e) * cos(az), sin(e), cos(e) * sin(az));
  }
  vec4 v = projInv * vec4((uv + uvJit) * 2.0 - 1.0, 1.0, 1.0);
  return normalize(mat3(camWorld) * (v.xyz / v.w));
}

// carte des ombres des nuages sur le sol (autour de l'observateur) : transmittance vers le Soleil
float groundShadow() {
  vec2 g = (vUv * 2.0 - 1.0) * shSpan;
  vec3 p = P0 + vec3(g.x, 0.0, g.y);
  if (keyDir.y < 0.0) return 1.0;
  float tau = 0.0;
  for (int j = 0; j < 5; j++) {
    if (lGeo[j].w <= 0.0) continue;
    vec4 G = lGeo[j];
    float ta = sphereHit(p, keyDir, RG + G.x), tb = sphereHit(p, keyDir, RG + G.y);
    if (ta < 0.0 || tb < 0.0) continue;
    tb = min(tb, ta + 25.0);
    float ds = (tb - ta) / 8.0;
    for (int k = 0; k < 8; k++) tau += dens(j, p + keyDir * (ta + (float(k) + 0.5) * ds), false, 1.0) * ds;
  }
  return exp(-SIG * tau);
}

void main() {
  if (shMode > 0.5) { gl_FragColor = vec4(groundShadow(), 0.0, 0.0, 1.0); return; }
  // affinage : cette petite image calcule une case du motif n\xD7n de l'image affin\xE9e
  vec2 uvP = phaseN > 0.5 ? (floor(gl_FragCoord.xy) * phaseN + phaseOff + 0.5) / accSize : vUv;
  vec3 d = rayDir(uvP);
  if (d.y < -0.02) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  d.y = max(d.y, 0.0005);
  d = normalize(d);
  // d\xE9calage du pas tir\xE9 d'apr\xE8s le point de l'image finale (pas celui de la petite image d'affinage)
  vec2 pix = phaseN > 0.5 ? floor(gl_FragCoord.xy) * phaseN + phaseOff : gl_FragCoord.xy;
  float jit = fract(52.9829189 * fract(dot(pix, vec2(0.06711056, 0.00583715))) + passJit);
  vec3 C = vec3(0.0);
  float Tv = 1.0, Traw = 1.0;
  for (int i = 0; i < 5; i++) {
    if (lGeo[i].w <= 0.0) continue;
    if (Traw < 0.012) break;
    float th;
    vec4 r = marchLayer(i, d, jit, th);
    if (r.a >= 0.999) continue;
    vec3 air = airTo(d, th);
    float al = dot(air, vec3(0.2126, 0.7152, 0.0722));
    C += Tv * air * r.rgb;
    Tv *= 1.0 - al * (1.0 - r.a);
    Traw *= r.a;
  }
  if (flat2.x > 0.0 && Traw > 0.012) {
    float th;
    vec4 r = flatLayer(d, 8.0, flat2, true, th);
    vec3 air = airTo(d, th);
    C += Tv * air * r.rgb;
    Tv *= 1.0 - dot(air, vec3(0.2126, 0.7152, 0.0722)) * (1.0 - r.a);
    Traw *= r.a;
  }
  if (flat1.x > 0.0 && Traw > 0.012) {
    float th;
    vec4 r = flatLayer(d, 9.5, flat1, false, th);
    vec3 air = airTo(d, th);
    C += Tv * air * r.rgb;
    Tv *= 1.0 - dot(air, vec3(0.2126, 0.7152, 0.0722)) * (1.0 - r.a);
    Traw *= r.a;
  }
  if (probe > 0.5) {
    // sonde : lumi\xE8re directe (pixel 0) et ciel moyen (pixels 1 \xE0 8), encod\xE9s sur 8 bits
    if (int(floor(gl_FragCoord.x)) == 0) { gl_FragColor = vec4(0.0, 0.0, 0.0, Traw); return; }
    gl_FragColor = vec4(C / (C + 1.0), Tv);
    return;
  }
  gl_FragColor = vec4(C, Tv);
}
`;var xe=200,gn=Math.PI/180;function ye(n,t,e=new U){let i=n*gn,s=t*gn;return e.set(Math.sin(s)*Math.cos(i),Math.sin(i),-Math.cos(s)*Math.cos(i))}function Ch(n){let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)}function $d(n){let t=Math.floor(n),e=n-t,i=e*e*(3-2*e);return Ch(t)*(1-i)+Ch(t+1)*i}function n1(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=(d,m)=>Ch(d*57+m*113),c=l(e,i),h=l(e+1,i),f=l(e,i+1),u=l(e+1,i+1);return(c*(1-a)+h*a)*(1-o)+(f*(1-a)+u*a)*o}function Yd(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var i1=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Qd(n,t,e){let i=n.map(o=>o*t),s=.2126*i[0]+.7152*i[1]+.0722*i[2],r=s/t*Ql,a=_8(r,e);if(a>0){let o=.4124*i[0]+.3576*i[1]+.1805*i[2],l=.0193*i[0]+.1192*i[1]+.9505*i[2],c=Math.max(0,s*(1.33*(1+(s+l)/Math.max(o,1e-12))-1.68)/2.58);i=i.map((h,f)=>h*(1-a)+c*t3[f]*a)}return y8(i,1)}var t3=[.74,.92,1.38];function _8(n,t){let e=Math.sqrt(Math.max(n,1e-7)*Math.max(t,1e-7)),i=(Math.log10(e)-.7)/(-2.3-.7);return Math.min(.85,Math.max(0,i))}function y8(n,t){let e=n[0]*t/.6,i=n[1]*t/.6,s=n[2]*t/.6,r=.59719*e+.35458*i+.04823*s,a=.076*e+.90834*i+.01566*s,o=.0284*e+.13383*i+.83777*s,l=h=>(h*(h+.0245786)-90537e-9)/(h*(.983729*h+.432951)+.238081);return r=l(r),a=l(a),o=l(o),[1.60475*r-.53108*a-.07367*o,-.10208*r+1.10813*a-.00605*o,-.00327*r-.07276*a+1.07602*o].map(h=>(h=Math.min(1,Math.max(0,h)),h<=.0031308?h*12.92:1.055*Math.pow(h,1/2.4)-.055))}var T8=`
varying vec2 vUv;
uniform sampler2D tex;
uniform float La;
uniform float invExposure;
uniform vec3 bgTop;
uniform vec3 bgBottom;
uniform float noShift;
const float CD = ${Ql.toFixed(1)};
const vec3 ROD = vec3(${t3.join(",")});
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
  s *= 1.0 - clamp((t.a - 1.5) / 2.0, 0.0, 1.0);
  s *= 1.0 - noShift;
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
`,Zd=128,Jd=72,b8=`
${t1}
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
`,E8=`
varying vec3 vDir;
varying vec3 vView;
void main() {
  vDir = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,w8=`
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
uniform sampler2D lutRm;
uniform sampler2D lutMm;
uniform sampler2D lutMSm;
uniform vec3 moonDir;
uniform float moonAz;
uniform vec3 moonSky;
uniform vec3 gBounce;
uniform sampler2D shaftTex;
uniform float shaftK;
uniform sampler2D cloudTex;
uniform vec2 cloudInv;
uniform vec2 cloudTexel;
uniform float cloudOn;
uniform float cloudHz;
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
  // clair de Lune : m\xEAme diffusion atmosph\xE9rique, lumi\xE8re renvoy\xE9e par la Lune
  if (moonSky.g > 0.0) {
    float phm = abs(mod(az - moonAz + PI, 2.0 * PI) - PI);
    vec2 uvm = vec2(phm / PI, uv.y);
    float mum = dot(d, moonDir);
    L += moonSky * (texture2D(lutRm, uvm).rgb * phaseR(mum) + texture2D(lutMm, uvm).rgb * phaseM(mum) + texture2D(lutMSm, uvm).rgb) / lutScale;
  }
  L += nightGlow;
  // lumi\xE8re renvoy\xE9e par un sol clair, diffus\xE9e par l'air (surtout pr\xE8s de l'horizon)
  L += gBounce * 0.3 * (vec3(1.0) - exp(-vec3(0.2, 0.12, 0.08) / max(d.y + 0.03, 0.05)));
  // sous l'horizon : brume sombre
  L *= mix(1.0, 0.35, smoothstep(0.0, -0.1, e));
  // disque solaire et halo
  float ang = acos(clamp(mu, -1.0, 1.0));
  float r = ang / sunRad;
  float limb = 1.0 - 0.45 * (1.0 - sqrt(max(0.0, 1.0 - r * r)));
  float disk = (1.0 - smoothstep(0.9, 1.0, r)) * limb;
  float halo = exp(-ang * 60.0) * 0.05 + exp(-ang * 14.0) * 0.012;
  L += sunDisk * (disk + halo) * step(-0.02, e);
  // nuages (calcul\xE9s \xE0 part, en plus basse r\xE9solution) : lumi\xE8re diffus\xE9e + ce qui passe au travers
  if (cloudOn > 0.5) {
    // l\xE9ger flou : efface le grain du calcul en basse r\xE9solution
    vec2 cuv = gl_FragCoord.xy * cloudInv;
    // pr\xE8s de l'horizon, les nuages lointains deviennent plus petits qu'un point : flou plus large (\xE9vite le scintillement)
    vec2 tx = cloudTexel * (1.0 + cloudHz * (1.0 - smoothstep(0.0, 0.14, d.y)));
    vec4 cl = texture2D(cloudTex, cuv) * 0.4
      + (texture2D(cloudTex, cuv + vec2(0.8, 0.5) * tx) + texture2D(cloudTex, cuv + vec2(-0.5, 0.8) * tx)
      + texture2D(cloudTex, cuv + vec2(-0.8, -0.5) * tx) + texture2D(cloudTex, cuv + vec2(0.5, -0.8) * tx)) * 0.15;
    // rayons cr\xE9pusculaires : l'air \xE0 l'ombre des nuages diffuse moins de lumi\xE8re
    if (shaftK > 0.0) {
      float v = texture2D(shaftTex, cuv).r;
      L *= mix(1.0, v, shaftK * (0.45 + 0.55 * smoothstep(-0.2, 0.97, mu)));
    }
    L = L * cl.a + cl.rgb;
  }
  float a = opacity;
  if (domeMode > 0.5) {
    float f = 1.0 - abs(dot(d, normalize(vView)));
    a = opacity * (0.25 + 0.75 * f * f);
  }
  gl_FragColor = vec4(L * a, a);
}
`,Kd=`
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
`,jd=`
varying vec3 vCol;
varying float vA;
uniform sampler2D cloudTex;
uniform vec2 cloudInv;
uniform float cloudOn;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  if (d > 1.0) discard; // points ronds, m\xEAme tr\xE8s brillants
  float a = (exp(-d * d * 5.0) + 0.25 * exp(-d * d * 1.2) * (1.0 - d * d)) * vA;
  if (cloudOn > 0.5) a *= texture2D(cloudTex, gl_FragCoord.xy * cloudInv).a;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vCol * a * 1.7, a);
}
`,A8=`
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
`,R8=`
uniform float alpha;
uniform vec3 color;
varying float vUp;
void main() {
  float a = alpha * smoothstep(-0.01, 0.08, vUp);
  gl_FragColor = vec4(color * a, a);
}
`,N8=`
uniform vec3 center;
uniform vec3 axR;
uniform vec3 axU;
uniform float size;
varying vec2 vUv;
void main() {
  vUv = position.xy;
  vec3 wp = center + (axR * position.x + axU * position.y) * size;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,C8=`
#define PI 3.14159265359
uniform sampler2D map;
uniform vec3 lightV;
uniform float rotN;
uniform vec3 radScale;
uniform float surge;
uniform float esScale;
uniform float vmax;
uniform float glare;
uniform float fade;
uniform sampler2D cloudTex;
uniform vec2 cloudInv;
uniform float cloudOn;
varying vec2 vUv;
const float VT = 1.15;
void main() {
  vec2 q = vUv * 4.0; // le quad d\xE9borde du disque pour le halo
  float r = length(q);
  float aa = max(fwidth(r) * 1.3, 1e-4);
  float edge = 1.0 - smoothstep(1.0 - aa, 1.0, r);
  // halo : diffusion de la lumi\xE8re dans l'\u0153il et dans l'air autour d'une Lune brillante
  float hr = max(r - 1.0, 0.0);
  vec3 halo = glare * (0.10 * exp(-hr * 6.0) + 0.025 * exp(-hr * 1.3)) * vec3(0.98, 0.97, 1.0) * (1.0 - edge);
  if (edge <= 0.0) {
    if (glare <= 0.0 || r > 4.0) discard;
    gl_FragColor = vec4(halo * smoothstep(4.0, 3.0, r), 0.0);
    return;
  }
  float r2 = min(dot(q, q), 0.9999);
  vec3 n = vec3(q, sqrt(1.0 - r2));
  // rep\xE8re de la Lune : nord lunaire en haut, face visible au centre
  float c = cos(rotN), s = sin(rotN);
  vec2 b = vec2(c * n.x + s * n.y, -s * n.x + c * n.y);
  float lat = asin(clamp(b.y, -1.0, 1.0));
  float lon = atan(b.x, n.z);
  float alb = texture2D(map, vec2(0.5 + lon / (2.0 * PI), 0.5 + lat / PI)).r / 0.59;
  // loi de Lommel-Seeliger (pas d'assombrissement au bord, pleine Lune \xAB plate \xBB)
  float mu0 = dot(n, lightV), mu = n.z;
  float ls = mu0 > 0.0 ? 2.0 * mu0 / (mu0 + mu) : 0.0;
  // radScale est normalis\xE9 par vmax : les calculs restent proches de 1 (pr\xE9cision des GPU mobiles)
  vec3 L = radScale * alb * (ls * surge + esScale);
  if (vmax > VT) {
    // adaptation locale de l'\u0153il au disque lunaire (le relief reste lisible)
    float y = max(dot(L, vec3(0.2126, 0.7152, 0.0722)), 1e-7);
    float p = 1.0 - 0.5 * clamp(log(vmax / VT) / log(10.0) / 2.0, 0.0, 1.0);
    L *= VT * pow(y, p) / y;
  } else L *= vmax;
  // alpha > 1 : signale \xE0 la passe finale une source vue en vision diurne
  if (cloudOn > 0.5) { float ct = texture2D(cloudTex, gl_FragCoord.xy * cloudInv).a; L *= ct; halo *= ct; }
  // fade < 1 : Lune estomp\xE9e (sous l'horizon), le fond reste visible au travers
  gl_FragColor = fade < 1.0 ? vec4(L * edge * pow(fade, 2.2), edge * fade) : vec4(L * edge + halo, 4.0 * edge);
}
`,r1=class r1{constructor(t){this.canvas=t;let e=new Yl({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=zn,e.outputColorSpace=ks,e.shadowMap.enabled=!0,e.shadowMap.type=Xs,e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),this.renderer=e,this.scene=new ai,this.camera=new Rn(70,1,.1,4e3),this.view="field",this.time=0,this.lat=48.85,this.lst=0,this.sun={alt:30,az:180},this.exposure=10,this.lutScale=10,this.lastLutElev=null,this.look={yaw:180,pitch:8,fov:70},this.moon=null,this.moonZoom=1,this.lastLutMoon=null,this.orbit={az:200,el:24,zoom:1};let i=new fs(new Uint8Array([0,0,0,255]),1,1);i.needsUpdate=!0,this.cloudBlank=i,this.cloudU={cloudTex:{value:i},cloudInv:{value:new Zt(1,1)},cloudTexel:{value:new Zt(1,1)},cloudOn:{value:0},cloudHz:{value:0}},this.cshU={cshTex:{value:null},cshOn:{value:0},cshSpan:{value:.25}},this._buildLut(),this._buildClouds(),this._buildSky(),this._buildStars(),this._buildTerrain(),this._buildVegetation(),this._buildDomeExtras(),this._buildMoon(),this._buildLights(),this._buildPost(),this.cshU.cshTex.value=this.cshRT.texture,this._patchCloudShadow(this.terrain.material),this._patchCloudShadow(this.grass.material),this._patchAllShadows(this.trees),this.labels=[]}_buildLut(){let t={type:sn,format:ke,minFilter:Ce,magFilter:Ce,depthBuffer:!1,wrapS:Bn,wrapT:Bn};this.lutTargets=[0,1,2].map(()=>new Pe(Zd,Jd,t)),this.lutTargetsMoon=[0,1,2].map(()=>new Pe(Zd,Jd,t));let e=new Float32Array(1024*4);for(let r=0;r<1024;r++)e[r*4]=ji[r*3],e[r*4+1]=ji[r*3+1],e[r*4+2]=ji[r*3+2],e[r*4+3]=1;let i=new fs(e,32,32,ke,Cn);i.minFilter=i.magFilter=Fe,i.needsUpdate=!0,this.msTex=i,this.lutMat=new ze({uniforms:{sunElev:{value:0},mode:{value:0},msTex:{value:i},lutScale:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:b8,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.lutScene=new ai;let s=new we(new Fn(2,2),this.lutMat);s.frustumCulled=!1,this.lutScene.add(s),this.lutCam=new qs(-1,1,1,-1,0,1)}_renderLut(t=this.lutTargets,e=this.sun.alt,i=this.lutScale){let s=this.renderer,r=s.getRenderTarget(),a=s.toneMapping;s.toneMapping=zn,this.lutMat.uniforms.sunElev.value=e*gn,this.lutMat.uniforms.lutScale.value=i;for(let o=0;o<3;o++)this.lutMat.uniforms.mode.value=o,s.setRenderTarget(t[o]),s.render(this.lutScene,this.lutCam);s.setRenderTarget(r),s.toneMapping=a}_buildSky(){let t=new Ws(xe,96,64);this.skyMat=new ze({uniforms:{lutR:{value:this.lutTargets[0].texture},lutM:{value:this.lutTargets[1].texture},lutMS:{value:this.lutTargets[2].texture},lutScale:{value:1},sunDir:{value:new U(0,1,0)},sunAz:{value:0},sunDisk:{value:new U},sunRad:{value:.75*gn},nightGlow:{value:new U(...pi)},opacity:{value:1},domeMode:{value:0},g:{value:.8},lutRm:{value:this.lutTargetsMoon[0].texture},lutMm:{value:this.lutTargetsMoon[1].texture},lutMSm:{value:this.lutTargetsMoon[2].texture},moonDir:{value:new U(0,1,0)},moonAz:{value:0},moonSky:{value:new U},gBounce:{value:new U},shaftTex:{value:null},shaftK:{value:0},...this.cloudU},vertexShader:E8,fragmentShader:w8,side:nn,depthWrite:!1,transparent:!1}),this.sky=new we(t,this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky)}_buildStars(){let t=Ah.length/4,e=new Te;e.setAttribute("star",new he(Ah,4)),e.setAttribute("position",new he(new Float32Array(t*3),3)),this.starUniforms={lst:{value:0},lat:{value:0},limMag:{value:-5},pxScale:{value:1},time:{value:0},radius:{value:xe*.985},...this.cloudU},this.stars=new ms(e,new ze({uniforms:this.starUniforms,vertexShader:Kd,fragmentShader:jd,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:Zi,blendDst:xs,toneMapped:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-5,this.scene.add(this.stars),this.planetLim={value:-5};let i=new Te;i.setAttribute("star",new he(new Float32Array(20),4)),this.planetBuf=i.attributes.star.array,i.setAttribute("position",new he(new Float32Array(15),3)),this.planets=new ms(i,new ze({uniforms:{...this.starUniforms,limMag:this.planetLim},vertexShader:Kd,fragmentShader:jd,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:Zi,blendDst:xs,toneMapped:!1})),this.planets.frustumCulled=!1,this.planets.renderOrder=-4,this.scene.add(this.planets);let s=new Te;s.setAttribute("radec",new he(Rh,2)),s.setAttribute("position",new he(new Float32Array(Rh.length/2*3),3)),this.lineUniforms={lst:this.starUniforms.lst,lat:this.starUniforms.lat,radius:{value:xe*.98},alpha:{value:0},color:{value:new Ot(.55,.7,1)}},this.constLines=new li(s,new ze({uniforms:this.lineUniforms,vertexShader:A8,fragmentShader:R8,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:Zi,blendDst:xs,toneMapped:!1})),this.constLines.frustumCulled=!1,this.constLines.renderOrder=-6,this.scene.add(this.constLines)}setPlanets(t){let e=this.planetBuf;t.forEach((i,s)=>{e[s*4]=i.ra,e[s*4+1]=i.dec,e[s*4+2]=i.mag,e[s*4+3]=i.bv}),this.planets.geometry.attributes.star.needsUpdate=!0}heightAt(t,e){let i=Math.hypot(t,e),s=Math.atan2(e,t),r=i1(95,165,i),a=.5+2.4*($d(s*3.2+1.3)*.65+$d(s*9.1+7.7)*.35),o=r*a*(.75+.25*n1(t*.05,e*.05)),l=i1(6,40,i)*(1-.6*r)*(n1(t*.035+3,e*.035-2)-.5)*1;return o+l}_buildTerrain(){let i=[];for(let _=0;_<=56;_++)i.push(xe*Math.pow(_/56,1.6));let s=[],r=[],a=[],o=[];this._terrainParam=o;let l=new Ot("#5f7f36"),c=new Ot("#46692b"),h=new Ot("#878a42"),f=new Ot("#3b5e2d"),u=new Ot;for(let _=0;_<=56;_++)for(let y=0;y<180;y++){let T=y/180*Math.PI*2+_%2*(Math.PI/180),x=i[_],b=Math.cos(T)*x,N=Math.sin(T)*x,w=this.heightAt(b,N);s.push(b,w,N);let P=n1(b*.06,N*.06),L=n1(b*.21+9,N*.21-4);if(u.copy(l).lerp(c,P).lerp(h,Math.max(0,L-.55)*1.4),u.lerp(f,i1(100,170,x)*.6),r.push(u.r,u.g,u.b),o.push(P,L,x),_===0)break}let d=_=>_===0?0:1+(_-1)*180;for(let _=0;_<180;_++)a.push(0,d(1)+(_+1)%180,d(1)+_);for(let _=1;_<56;_++){let y=d(_),T=d(_+1);for(let x=0;x<180;x++){let b=(x+1)%180;a.push(y+x,y+b,T+x),a.push(y+b,T+b,T+x)}}let m=d(56),M=s.length/3;this._terrainSkirt=M;let g=new Ot("#6b4a32");for(let _=0;_<180;_++){let y=s[(m+_)*3],T=s[(m+_)*3+2];s.push(y,-xe*.09,T),r.push(g.r*.75,g.g*.75,g.b*.75)}let p=s.length/3;for(let _=0;_<180;_++)s.push(s[(m+_)*3],s[(m+_)*3+1],s[(m+_)*3+2]),r.push(g.r,g.g,g.b);for(let _=0;_<180;_++){let y=(_+1)%180;a.push(p+_,p+y,M+_),a.push(p+y,M+y,M+_)}let v=new Te;v.setAttribute("position",new he(s,3)),v.setAttribute("color",new he(r,3)),v.setIndex(a),v.computeVertexNormals();let S=new we(v,new Yn({vertexColors:!0,flatShading:!0,side:On}));S.receiveShadow=!0,this.ground=S,this.scene.add(S),this.terrain=S,this.eyeHeight=this.heightAt(0,0)+1.7}_buildVegetation(){let t=Yd(20261215);this.trees=new tn;let e=new ci(.16,.24,2.2,6);e.translate(0,1.1,0);let i=new Yr(1.5,0),s=new Vs(.9,4.6,7),r=new Yn({color:"#6e5136",flatShading:!0}),a=["#2f5427","#3b602c","#466528","#2a4c24"].map(v=>new Yn({color:v,flatShading:!0})),o=(v,S,_,y)=>{let T=S*gn,x=Math.sin(T)*v,b=-Math.cos(T)*v,N=new tn,w=new we(e,r);N.add(w);let P;y==="poplar"?(P=new we(s,a[Math.floor(t()*4)]),P.position.y=3.6):(P=new we(i,a[Math.floor(t()*4)]),P.position.y=2.9,P.scale.set(1,.85+t()*.3,1),P.rotation.y=t()*6),N.add(P),N.traverse(L=>{L.isMesh&&(L.castShadow=!0,L.receiveShadow=!0)}),N.position.set(x,this.heightAt(x,b)-.1,b),N.scale.setScalar(_),N.userData.base=_,this.trees.add(N)};o(24,352,1.7,"round"),o(58,196,1.2,"round"),o(63,203,1,"round"),o(55,189,.85,"round");for(let v=0;v<6;v++)o(96+v*1.5,14+v*5,1.2+t()*.2,"poplar");for(let v=0;v<7;v++)o(125+t()*40,150+t()*60,1.3+t()*.6,t()>.5?"round":"poplar");for(let v=0;v<6;v++)o(130+t()*40,325+t()*45,1.4+t()*.6,"round");this.scene.add(this.trees),this.vegSets={M:[...this.trees.children]},this.biome="M",this.groundAlb=.2;let l=new Te;l.setAttribute("position",new he([-.025,0,0,.025,0,0,0,1,.01],3)),l.setAttribute("normal",new he([0,.4,1,0,.4,1,0,.6,1],3));let c=2600;this._grassParam=[];let h=new Za(l,new Yn({side:On}),c),f=new ve,u=new $n,d=new U,m=new U,M=new ri,g=[new Ot("#4f7a2c"),new Ot("#62853a"),new Ot("#3f6527"),new Ot("#857f3e")],p=new Ot;for(let v=0;v<c;v++){let S=2.6+Math.pow(t(),1.6)*26,_=t()*Math.PI*2;m.set(Math.cos(_)*S,0,Math.sin(_)*S),m.y=this.heightAt(m.x,m.z),M.set((t()-.5)*.5,t()*Math.PI,(t()-.5)*.5),u.setFromEuler(M);let y=.2+t()*.45;d.set(1+t(),y,1),f.compose(m,u,d),h.setMatrixAt(v,f);let T=Math.floor(t()*4),x=.85+t()*.3;p.copy(g[T]).multiplyScalar(x),h.setColorAt(v,p),this._grassParam.push({p:m.clone(),q:u.clone(),sx:d.x,h:y,ci:T,br:x})}this._grassN=c,h.frustumCulled=!1,this.grass=h,this.scene.add(h)}_vegSet(t){if(this.vegSets[t])return this.vegSets[t];let e=Yd(777+t.charCodeAt(0)),i=f=>new Yn({color:f,flatShading:!0}),s=[],r=(f,u,d,m,M=.1)=>{let g=d*gn,p=Math.sin(g)*u,v=-Math.cos(g)*u;f.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),f.position.set(p,this.heightAt(p,v)-M,v),f.rotation.y=e()*6.28,f.scale.setScalar(m),f.userData.base=m,s.push(f)},a=this._vegGeo||(this._vegGeo={trunk:new ci(.16,.24,2.2,6).translate(0,1.1,0),thin:new ci(.1,.16,2.6,6).translate(0,1.3,0),ico:new Yr(1.5,0),cone:new Vs(1,1,7),rock:new to(1,0),frond:new Vs(.35,2.6,4).rotateX(Math.PI/2).translate(0,0,1.3).scale(1,.25,1),seg:new ci(.13,.17,1.1,6).translate(0,.55,0)}),o=(f,u)=>new we(f,u),l=(f,u=1)=>{let d=o(a.rock,f);d.scale.set(u*(.8+e()*.6),.45+e()*.4,u*(.7+e()*.6)),d.rotation.set(e(),e()*6,e()*.4);let m=new tn;return m.add(d),m},c=(f,u)=>{let d=new tn,m=o(a.trunk,u);m.scale.set(.8,.6,.8),d.add(m);let M=f[Math.floor(e()*f.length)];return[[1.3,2.2,1.5],[1,1.9,2.6],[.65,1.6,3.6]].forEach(([g,p,v])=>{let S=o(a.cone,M);S.scale.set(g,p,g),S.position.y=v,d.add(S)}),d},h=(f,u=1)=>{let d=new tn,m=o(a.ico,f[Math.floor(e()*f.length)]);return m.scale.set(.55*u,.35*u,.55*u),m.position.y=.3*u,m.rotation.y=e()*6,d.add(m),d};if(t==="D"){let f=[i("#9a6d48"),i("#b5845a"),i("#7f5a3c")];r(l(f[0],2.2),26,350,1.2),r(l(f[1],1.4),30,358,.9);for(let u=0;u<5;u++)r(l(f[u%3],1+e()),55+e()*20,185+e()*30,1+e());for(let u=0;u<4;u++)r(h([i("#7c7a4a"),i("#8a7d52")],.9),18+e()*40,e()*360,1);for(let u=0;u<8;u++)r(l(f[u%3],2+e()*2),120+e()*50,e()*360,1.5+e())}else if(t==="S"){let f=[i("#5d6a2c"),i("#6d7434"),i("#4f5c28")],u=i("#5e4630"),d=()=>{let m=new tn;m.add(o(a.thin,u));let M=o(a.ico,f[Math.floor(e()*3)]);return M.scale.set(1.9,.38,1.7),M.position.y=2.8,m.add(M),m};r(d(),26,352,1.6),r(d(),60,196,1.2),r(d(),66,205,1);for(let m=0;m<7;m++)r(h([i("#7a7a3c"),i("#8a8044"),i("#6a6c34")],1.2),25+e()*60,e()*360,1+e()*.6);for(let m=0;m<6;m++)r(d(),120+e()*50,140+e()*80,1.3+e()*.5);for(let m=0;m<4;m++)r(d(),130+e()*40,320+e()*50,1.3+e()*.5)}else if(t==="T"){let f=[i("#3f7d2a"),i("#4d8c2f"),i("#35702a")],u=i("#7a6247"),d=[i("#2c6324"),i("#367028"),i("#2a5a22")],m=()=>{let g=new tn,p=(e()-.5)*.35,v=0,S=0;for(let y=0;y<4;y++){let T=o(a.seg,u);T.position.set(S,v,0),T.rotation.z=p*(y+1)*.5,g.add(T),v+=1.05,S-=Math.sin(p*(y+1)*.5)*1.05}let _=f[Math.floor(e()*3)];for(let y=0;y<8;y++){let T=o(a.frond,_);T.position.set(S,v,0),T.rotation.set(.35+e()*.25,y/8*6.28+e()*.3,0,"YXZ"),g.add(T)}return g},M=()=>{let g=new tn;g.add(o(a.trunk,u));let p=o(a.ico,d[Math.floor(e()*3)]);return p.position.y=3,p.scale.set(1.3,1,1.3),g.add(p),g};r(m(),22,352,1.5),r(m(),26,6,1.2),r(M(),58,196,1.3),r(m(),62,204,1.1),r(M(),55,189,1);for(let g=0;g<8;g++)r(e()>.5?m():M(),100+e()*60,10+e()*60,1.3+e()*.4);for(let g=0;g<10;g++)r(M(),120+e()*50,140+e()*90,1.6+e()*.6);for(let g=0;g<8;g++)r(e()>.4?M():m(),125+e()*45,300+e()*60,1.5+e()*.5)}else if(t==="B"){let f=[i("#1f3a24"),i("#24402a"),i("#2b4a2c"),i("#1b3320")],u=i("#4e3a29");r(c(f,u),24,352,1.6);for(let d=0;d<5;d++)r(c(f,u),52+e()*14,185+e()*25,1+e()*.4);for(let d=0;d<4;d++)r(h([i("#4a5a30"),i("#55603a")],.9),15+e()*30,e()*360,1);for(let d=0;d<70;d++)r(c(f,u),95+e()*75,e()*360,1.4+e()*.9)}else if(t==="N"){let f=[i("#6e6c66"),i("#85827a"),i("#5c5a55")],u=[i("#2b3f2a"),i("#33472e")],d=i("#4e3a29");r(l(f[0],1.8),24,352,1.1);for(let m=0;m<9;m++)r(l(f[m%3],1+e()),20+e()*60,e()*360,.8+e());for(let m=0;m<6;m++)r(h([i("#6b6a42"),i("#7a6a44"),i("#5d6a3e")],.7),10+e()*40,e()*360,1);for(let m=0;m<6;m++)r(c(u,d),110+e()*60,150+e()*70,.7+e()*.4)}else if(t==="P"){let f=[i("#e9f2fb"),i("#d4e6f6"),i("#bfd8ef")],u=d=>{let m=new tn,M=o(a.rock,f[Math.floor(e()*3)]);return M.scale.set(d*(.8+e()*.7),d*(.5+e()*.6),d*(.7+e()*.6)),M.rotation.set(e()*.5,e()*6,e()*.5),m.add(M),m};r(u(1.6),24,350,1.2,.3),r(u(1),28,2,1,.3);for(let d=0;d<6;d++)r(u(1.2),45+e()*30,170+e()*60,1+e(),.3);for(let d=0;d<14;d++)r(u(2+e()*2),100+e()*70,e()*360,1.5+e(),.5)}return this.vegSets[t]=s,s}setBiome(t){if(!t||t===this.biome)return;this.biome=t;let e={M:["#5f7f36","#46692b","#878a42","#3b5e2d","#6b4a32",.2],D:["#d6ad74","#c79a60","#e3c38f","#bb8a5c","#a8764a",.35],S:["#a9995a","#96884c","#c2ac6a","#7d7547","#8a6a45",.25],T:["#4c8a2d","#3b7726","#689a36","#2f6829","#7a4a2e",.17],B:["#4a5a34","#3a4a2b","#66664a","#24392a","#5a4532",.15],N:["#86826a","#6e6b56","#e6ecf2","#8e9496","#5e5445",.3],P:["#dfe7f0","#cbd8e6","#b4c9de","#e6edf5","#9fb6cc",.75]}[t],i=new Ot(e[0]),s=new Ot(e[1]),r=new Ot(e[2]),a=new Ot(e[3]),o=new Ot(e[4]);this.groundAlb=e[5];let l=this.terrain.geometry.attributes.color,c=this._terrainParam,h=new Ot,f=c.length/3;for(let S=0;S<f;S++){let _=c[S*3],y=c[S*3+1],T=c[S*3+2];h.copy(i).lerp(s,_).lerp(r,Math.max(0,y-.55)*(t==="N"?2.2:1.4)),h.lerp(a,i1(100,170,T)*.6),l.setXYZ(S,h.r,h.g,h.b)}for(let S=this._terrainSkirt;S<l.count;S++){let _=S<this._terrainSkirt+(l.count-this._terrainSkirt)/2?.75:1;l.setXYZ(S,o.r*_,o.g*_,o.b*_)}l.needsUpdate=!0;let u={M:[1,1,["#4f7a2c","#62853a","#3f6527","#857f3e"]],D:[.05,.6,["#a8945e","#b39d66","#968455","#8c7d50"]],S:[1,1,["#b7a157","#c7b268","#9a8a48","#a8925a"]],T:[1,1.2,["#3f8a2a","#52a034","#2f7524","#6aa83a"]],B:[.6,.7,["#566a38","#47592e","#6e7448","#3c4d2a"]],N:[.35,.45,["#8a8458","#7a7650","#9c9468","#6c6a4a"]],P:[0,1,["#fff","#fff","#fff","#fff"]]}[t],d=u[2].map(S=>new Ot(S)),m=new ve,M=new U,g=new Ot;this._grassParam.forEach((S,_)=>{M.set(S.sx,S.h*u[1],1),m.compose(S.p,S.q,M),this.grass.setMatrixAt(_,m),this.grass.setColorAt(_,g.copy(d[S.ci]).multiplyScalar(S.br))}),this.grass.count=Math.round(this._grassN*u[0]),this.grass.instanceMatrix.needsUpdate=!0,this.grass.instanceColor.needsUpdate=!0;let p=this._vegSet(t);for(;this.trees.children.length;)this.trees.remove(this.trees.children[0]);let v=this.view==="dome";p.forEach(S=>{S.scale.setScalar(S.userData.base*(v?2.2:1)),this.trees.add(S)}),this._patchAllShadows(this.trees),this.shadowDirty=!0,this.resky=!0,this._lastArgs&&this.setSky(this._lastArgs)}_buildDomeExtras(){this.domeGroup=new tn,this.domeGroup.visible=!1,this.scene.add(this.domeGroup);let t=new In({color:16777215,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1}),e=[],i=new U,s=new U;for(let p of[30,60])for(let v=0;v<360;v+=3)e.push(ye(p,v,i).clone().multiplyScalar(xe),ye(p,v+3,s).clone().multiplyScalar(xe));for(let p=0;p<360;p+=45)for(let v=0;v<90;v+=3)e.push(ye(v,p,i).clone().multiplyScalar(xe),ye(v+3,p,s).clone().multiplyScalar(xe));this.domeGrid=new li(new Te().setFromPoints(e),t),this.domeGrid.renderOrder=5,this.domeGroup.add(this.domeGrid);let r=[];for(let p=0;p<=360;p+=2)r.push(ye(0,p,i).clone().multiplyScalar(xe*1.002).setY(this.heightAt(0,0)+.5));let a=new Gs(new Te().setFromPoints(r),new In({color:16777215,transparent:!0,opacity:.35,toneMapped:!1}));this.domeGroup.add(a);let o=new Ws(xe*.04,32,16);this.sunMat=new Wr({color:16777215,toneMapped:!1}),this.sunBall=new we(o,this.sunMat),this.sunBall.renderOrder=8,this.domeGroup.add(this.sunBall);let l=P8();this.sunGlow=new Gr(new Hs({map:l,color:16764006,transparent:!0,depthWrite:!1,blending:lo,toneMapped:!1})),this.sunGlow.scale.setScalar(xe*.26),this.sunGlow.renderOrder=9,this.domeGroup.add(this.sunGlow),this.sunRay=new Gs(new Te().setFromPoints([new U,new U(0,1,0)]),new eo({color:16769162,dashSize:6,gapSize:4,transparent:!0,opacity:.85,toneMapped:!1})),this.sunRay.renderOrder=7,this.domeGroup.add(this.sunRay);let c=new tn,h=new Yn({color:"#e8664a",flatShading:!0}),f=new Yn({color:"#f2c9a0",flatShading:!0}),u=new we(new ci(.22,.3,1.1,8),h);u.position.y=.85;let d=new we(new ci(.2,.18,.5,8),new Yn({color:"#3b4a6b"}));d.position.y=.25;let m=new we(new Ws(.2,12,8),f);m.position.y=1.58,c.add(u,d,m),c.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),c.scale.setScalar(7),c.position.y=this.heightAt(0,0),this.person=c,this.domeGroup.add(c),this.pathGeo=new Te,this.path=new li(this.pathGeo,new In({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),this.path.renderOrder=6,this.path.frustumCulled=!1,this.scene.add(this.path),this.hourDots=new ms(new Te,new qr({color:16771504,size:7,sizeAttenuation:!1,transparent:!0,depthWrite:!1,toneMapped:!1})),this.hourDots.renderOrder=6,this.hourDots.frustumCulled=!1,this.scene.add(this.hourDots),this.nightPathGeo=new Te,this.nightPath=new li(this.nightPathGeo,new In({color:new Ot(1.25,.98,.5),transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.nightPath.renderOrder=7,this.nightPath.frustumCulled=!1,this.scene.add(this.nightPath);let M=256,g=new Te;g.setAttribute("position",new yn(new Float32Array(M*3),3)),g.setAttribute("aSize",new yn(new Float32Array(M),1)),g.setAttribute("aCol",new yn(new Float32Array(M*4),4)),g.setDrawRange(0,0),this.satPx={value:1},this.sats=new ms(g,new ze({uniforms:{px:this.satPx},vertexShader:`attribute float aSize; attribute vec4 aCol; uniform float px; varying vec4 vCol;
        void main() { vCol = aCol; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * px; }`,fragmentShader:`varying vec4 vCol;
        void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard;
          float core = smoothstep(1.0, 0.35, d); float ring = vCol.a < 0.0 ? smoothstep(1.0, 0.75, d) * smoothstep(0.35, 0.6, d) : core;
          gl_FragColor = vec4(vCol.rgb * ring, ring * abs(vCol.a)); }`,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Yi,blendSrc:Zi,blendDst:xs})),this.sats.renderOrder=8,this.sats.frustumCulled=!1,this.scene.add(this.sats),this.satPathGeo=new Te,this.satPath=new li(this.satPathGeo,new In({color:new Ot(.85,.92,1.1),transparent:!0,opacity:.6,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.satPath.renderOrder=7,this.satPath.frustumCulled=!1,this.satPath.visible=!1,this.scene.add(this.satPath),this._buildGhost()}setSats(t){let e=this.sats.geometry,i=e.attributes.position.array,s=e.attributes.aSize.array,r=e.attributes.aCol.array,a=new U,o=0;for(let l of t||[]){if(o>=s.length)break;if(ye(l.alt,l.az,a).multiplyScalar(xe*.98),i[o*3]=a.x,i[o*3+1]=a.y,i[o*3+2]=a.z,l.show==="ghost")s[o]=9,r.set([.75,.82,.95,-.7],o*4);else{s[o]=Math.max(2.2,Math.min(8.5,5.6-.85*l.mag));let c=Math.max(.35,Math.min(1,1.15-.13*l.mag));r.set([1*c,.97*c,.92*c,c],o*4)}o++}e.setDrawRange(0,o),e.attributes.position.needsUpdate=e.attributes.aSize.needsUpdate=e.attributes.aCol.needsUpdate=!0}setSatPath(t){if(!t||t.length<2){this.satPath.visible=!1,this._satPathOn=!1;return}let e=[],i=new U,s=new U;for(let r=1;r<t.length;r++){if(r%2===0)continue;let a=t[r-1],o=t[r];a.alt<0&&o.alt<0||(ye(Math.max(0,a.alt),a.az,i).multiplyScalar(xe*.985),ye(Math.max(0,o.alt),o.az,s).multiplyScalar(xe*.985),e.push(i.x,i.y,i.z,s.x,s.y,s.z))}this.satPathGeo.setAttribute("position",new he(e,3)),this._satPathOn=e.length>0,this.satPath.visible=this._satPathOn&&this.view!=="moon"}_buildGhost(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,214,120,0.55)"),i.addColorStop(.55,"rgba(255,190,90,0.28)"),i.addColorStop(.62,"rgba(255,190,90,0.0)"),i.addColorStop(.75,"rgba(255,190,90,0.10)"),i.addColorStop(1,"rgba(255,190,90,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),e.setLineDash([9,7]),e.lineWidth=4,e.strokeStyle="rgba(255,226,160,0.95)",e.beginPath(),e.arc(64,64,38,0,Math.PI*2),e.stroke();let s=new Xr(t);s.colorSpace=_n,this.ghost=new Gr(new Hs({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ghost.renderOrder=20,this.ghost.visible=!1,this.scene.add(this.ghost),this.ghostLineGeo=new Te,this.ghostLine=new li(this.ghostLineGeo,new In({color:new Ot(1.3,1.05,.6),transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ghostLine.renderOrder=19,this.ghostLine.frustumCulled=!1,this.ghostLine.visible=!1,this.scene.add(this.ghostLine),this.ghostOn=!0,this.nightPathOn=!0,this._ghostKey=""}_updateGhost(){let t=this.ghostOn&&this.view!=="moon"&&this.sun.alt<-.833;if(this.ghost.visible=this.ghostLine.visible=t,!t)return;let e=this.view!=="dome",i=e?xe*.97:xe,s=e?this.sky.position:new U,r=this.sun.alt,a=this.sun.az;this.ghost.position.copy(ye(r,a).multiplyScalar(i)).add(s),this.ghost.scale.setScalar(e?i*.075:xe*.2);let o=r.toFixed(2)+":"+a.toFixed(2)+":"+this.view;if(o!==this._ghostKey){this._ghostKey=o;let l=[],c=new U,h=new U,f=r+(e?2.4:6);for(let u=0;u>f;u-=2.4){let d=Math.max(f,u-1.2);ye(u,a,c).multiplyScalar(i),ye(d,a,h).multiplyScalar(i),l.push(c.x,c.y,c.z,h.x,h.y,h.z)}this.ghostLineGeo.setAttribute("position",new he(l,3)),this.ghostLineGeo.computeBoundingSphere()}this.ghostLine.position.copy(s)}ghostScreen(){if(!this.ghost.visible)return null;let t=this.ghost.position,e=t.clone().project(this.camera),i=new U;this.camera.getWorldDirection(i);let s=t.clone().sub(this.camera.position).dot(i)>0;return{x:e.x*.5+.5,y:-e.y*.5+.5,front:s}}_buildMoon(){let t=new io().load("assets/moon.jpg",()=>{this.onTexture&&this.onTexture()});t.colorSpace=fi,t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),t.wrapS=zs,this.moonUniforms={map:{value:t},center:{value:new U},axR:{value:new U(1,0,0)},axU:{value:new U(0,1,0)},size:{value:1},lightV:{value:new U(0,0,1)},rotN:{value:0},radScale:{value:new U},surge:{value:1},esScale:{value:0},vmax:{value:1},glare:{value:0},fade:{value:1},...this.cloudU},this.moonMesh=new we(new Fn(2,2),new ze({uniforms:this.moonUniforms,vertexShader:N8,fragmentShader:C8,transparent:!0,depthWrite:!0,blending:Yi,blendSrc:Zi,blendDst:Zi,toneMapped:!1})),this.moonMesh.frustumCulled=!1,this.moonMesh.renderOrder=-8,this.moonMesh.visible=!1,this.scene.add(this.moonMesh),this.moonPathGeo=new Te,this.moonPath=new li(this.moonPathGeo,new In({color:new Ot(1.15,1.22,1.45),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),this.moonPath.renderOrder=6,this.moonPath.frustumCulled=!1,this.scene.add(this.moonPath)}setMoonPath(t,e){let i=[],s=new U,r=new U;for(let a=1;a<t.length;a++){let o=t[a-1],l=(t[a-1]+t[a])/2;if(o<0&&l<0)continue;let c=e[a-1],h=e[a];h-c>180?h-=360:c-h>180&&(h+=360),ye(Math.max(o,0),c,s).multiplyScalar(xe*.993),ye(Math.max(l,0),(c+h)/2,r).multiplyScalar(xe*.993),i.push(s.x,s.y,s.z,r.x,r.y,r.z)}this.moonPathGeo.setAttribute("position",new he(i,3)),this.moonPathGeo.computeBoundingSphere()}setMoon(t){this.moon=t}_updateMoonMesh(){let t=this.moon,e=this.moonUniforms;if(!t){this.moonMesh.visible=!1;return}let i=this.view,s=ye(t.alt,t.az),r=xe*.97,a=i==="dome"?s.clone().multiplyScalar(r):s.clone().multiplyScalar(r).add(this.sky.position),o=i==="dome"?Math.atan(.06):.75*gn*(t.semi/.259);e.size.value=r*Math.tan(o)*4,e.center.value.copy(a);let l=a.clone().sub(this.camera.position).normalize(),c=new U(0,1,0);Math.abs(l.y)>.995&&(c=new U(0,0,-1));let h=new U().crossVectors(l,c).normalize(),f=new U().crossVectors(h,l);e.axR.value.copy(h),e.axU.value.copy(f);let u=ye(this.sun.alt,this.sun.az),d=t.dist/1495978707e-1,m=u.clone().sub(s.clone().multiplyScalar(d)).normalize();e.lightV.value.set(m.dot(h),m.dot(f),-m.dot(l));let M=ye(t.poleAlt,t.poleAz),g=Math.atan2(-M.dot(h),M.dot(f));if(i==="moon"){let v=Math.cos(g),S=Math.sin(g),_=e.lightV.value.x,y=e.lightV.value.y;e.lightV.value.x=v*_+S*y,e.lightV.value.y=-S*_+v*y,e.rotN.value=0}else e.rotN.value=g;let p=!0;i==="dome"?p=t.geoAlt>-1:i==="field"&&(p=t.alt>-1.5),this.moonMesh.visible=p}_buildLights(){this.sunLight=new ao(16777215,1),this.sunLight.castShadow=!0;let t=this.sunLight.shadow.camera;t.left=-110,t.right=110,t.top=110,t.bottom=-110,t.near=1,t.far=700,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-8e-4,this.sunLight.shadow.normalBias=.4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemi=new so(8956671,3359778,1),this.scene.add(this.hemi),this.domeAmbient=new oo(9414399,0),this.scene.add(this.domeAmbient),this.fog=new Wa(11189196,.0032),this.scene.fog=this.fog}_buildPost(){this.rt=new Pe(4,4,{type:sn,samples:4}),this.postMat=new ze({uniforms:{tex:{value:this.rt.texture},La:{value:1e3},invExposure:{value:.1},bgTop:{value:new U(.16,.19,.36)},bgBottom:{value:new U(.03,.04,.08)},noShift:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:T8,depthTest:!1,depthWrite:!1}),this.postScene=new ai;let t=new we(new Fn(2,2),this.postMat);t.frustumCulled=!1,this.postScene.add(t)}_buildClouds(){this.cloudsActive=!1,this.cloudScale=.5,this.cloudExpo=1,this.cloudVer=0,this.cloudSig=null,this.probe={T:1,avgT:1,avgC:[0,0,0],t:0},this.cloudRT=new Pe(4,4,{type:sn,format:ke,minFilter:Ce,magFilter:Ce,depthBuffer:!1}),this.probeRT=new Pe(9,1,{type:$e,format:ke,minFilter:Fe,magFilter:Fe,depthBuffer:!1}),this.probeBuf=new Uint8Array(36);let t=()=>[0,1,2,3,4].map(()=>new Ne);this.cloudMat=new ze({uniforms:{noiseTex:{value:null},msTex:{value:this.msTex},projInv:{value:new ve},camWorld:{value:new ve},probe:{value:0},lGeo:{value:t()},lShape:{value:t()},lWind:{value:t()},keyDir:{value:new U(0,1,0)},keyCol:{value:new U},skyAmb:{value:new U},gndAmb:{value:new U},flat1:{value:new Ne},flat2:{value:new Ne},uQ:{value:1},passJit:{value:0},uvJit:{value:new Zt},phaseN:{value:0},phase:{value:0},phaseOff:{value:new Zt},accSize:{value:new Zt(1,1)},shMode:{value:0},shSpan:{value:.25}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Xd,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.cloudScene=new ai;let e=new we(new Fn(2,2),this.cloudMat);e.frustumCulled=!1,this.cloudScene.add(e),this.cloudQ="normal",this.refining=!1,this.acc={P:0,on:!1},this.accRT=new Pe(4,4,{type:sn,format:ke,minFilter:Ce,magFilter:Ce,depthBuffer:!1}),this.phaseRT=new Pe(4,4,{type:sn,format:ke,minFilter:Fe,magFilter:Fe,depthBuffer:!1}),this.scatterMat=new ze({uniforms:{tex:{value:null},n:{value:3},off:{value:new Zt},psize:{value:new Zt(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tex; uniform float n; uniform vec2 off; uniform vec2 psize;
        void main() {
          vec2 f = floor(gl_FragCoord.xy);
          vec2 m = mod(f, n);
          if (abs(m.x - off.x) + abs(m.y - off.y) > 0.5) discard;
          gl_FragColor = texture2D(tex, (floor(f / n) + 0.5) / psize);
        }`,depthTest:!1,depthWrite:!1,blending:Yi,blendSrc:co,blendDst:ho,blendSrcAlpha:co,blendDstAlpha:ho}),this.scatterScene=new ai;let i=new we(new Fn(2,2),this.scatterMat);i.frustumCulled=!1,this.scatterScene.add(i),this.shaftRT=new Pe(4,4,{type:$e,format:ke,minFilter:Ce,magFilter:Ce,depthBuffer:!1}),this.shaftMat=new ze({uniforms:{cTex:{value:null},sunUV:{value:new Zt}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D cTex; uniform vec2 sunUV;
        void main() {
          vec2 dv = sunUV - vUv;
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          float acc = 0.0;
          for (int i = 0; i < 40; i++) {
            vec2 u = vUv + dv * ((float(i) + j) / 40.0);
            acc += (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) ? 1.0 : texture2D(cTex, u).a;
          }
          gl_FragColor = vec4(acc / 40.0, 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.shaftScene=new ai;let s=new we(new Fn(2,2),this.shaftMat);s.frustumCulled=!1,this.shaftScene.add(s),this.cshRT=new Pe(64,64,{type:$e,format:ke,minFilter:Ce,magFilter:Ce,depthBuffer:!1}),this.cshVer=-1,this.cshT=0}warmStep(){if(this._warmDone||performance.now()-(this.lastInput||0)<400)return!1;let t=this.renderer;if(!this._warmQ){let i=c=>new Pe(4,4,Object.assign({depthBuffer:!1},c)),s={type:sn,format:ke},r=this._warmRT={main:new Pe(4,4,{type:sn,samples:4}),half:i(s),byte:i({type:$e,format:ke})},a=(c,h)=>()=>{let f={fog:this.scene.fog,side:this.skyMat.side,tr:this.skyMat.transparent,cast:this.sunLight.castShadow,vis:[]};this.scene.traverse(u=>{u.visible||(f.vis.push(u),u.visible=!0)}),this.scene.fog=c?null:this.fog,this.skyMat.side=c?hi:nn,this.skyMat.transparent=c,this.sunLight.castShadow=h,h&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(r.main),t.compile(this.scene,this.camera),t.render(this.scene,this.camera),f.vis.forEach(u=>u.visible=!1),this.scene.fog=f.fog,this.skyMat.side=f.side,this.skyMat.transparent=f.tr,this.sunLight.castShadow=f.cast,this.skyMat.needsUpdate=!0,this.shadowDirty=!0},o=(c,h,f,u)=>()=>{f&&f(),t.setRenderTarget(h);let d=t.autoClear;t.autoClear=!u,t.render(c,this.lutCam),t.autoClear=d,u&&u()},l=this.cloudMat;this._warmQ=[a(!1,!0),a(!1,!1),a(!0,!0),a(!0,!1),o(this.cloudScene,r.half,()=>l.blending=ui),o(this.cloudScene,r.byte,()=>{l.uniforms.shMode.value=1},null),()=>{l.uniforms.shMode.value=0},o(this.scatterScene,r.half,()=>{this.scatterMat.uniforms.tex.value=r.byte.texture},()=>{}),o(this.shaftScene,r.byte,()=>{this.shaftMat.uniforms.cTex.value=r.half.texture}),()=>this._makeNoise()],this._warmQ=this._warmQ.map(c=>()=>{let h=t.getRenderTarget();c(),t.setRenderTarget(h)})}let e=this._warmQ.shift();return e&&e(),this._warmQ.length||(this._warmDone=!0,Object.values(this._warmRT).forEach(i=>i.dispose()),this._warmRT=null,this.cloudSig=null),!0}refineReady(){let t=performance.now();return this.refining&&t-(this.lastInput||0)>600&&t-(this._cloudLast||0)>350}setCloudQuality(t){this.cloudQ=t,this.cloudMat.uniforms.uQ.value=t==="high"?2:t==="normal"?1:0,this.cloudSig=null,this.cshVer=-1,this.resky=!0}_patchCloudShadow(t){if(!t||t.userData.csh)return;t.userData.csh=!0;let e=this.cshU;t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCshW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
  vec4 cshW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  cshW = instanceMatrix * cshW;
  #endif
  vCshW = (modelMatrix * cshW).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCshW;
uniform sampler2D cshTex;
uniform float cshOn;
uniform float cshSpan;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  if (cshOn > 0.5) {
    float tc = texture2D(cshTex, vec2(0.5)).r;
    float tx = texture2D(cshTex, vCshW.xz / (cshSpan * 2000.0) + 0.5).r;
    reflectedLight.directDiffuse *= min((tx + 0.03) / (tc + 0.03), 1.0 / max(tc, 0.05));
  }`)},t.needsUpdate=!0}_patchAllShadows(t){t.traverse(e=>{e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>this._patchCloudShadow(i))})}_makeNoise(){if(this.noiseRT)return;let t=this.renderer,e=Wd,i=()=>new Array(33).fill(0),s=new ze({uniforms:{zSlice:{value:0},useCdf:{value:0},cdfR:{value:i()},cdfG:{value:i()},cdfB:{value:i()},cdfA:{value:i()}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:qd,depthTest:!1,depthWrite:!1}),r=new ai,a=new we(new Fn(2,2),s);a.frustumCulled=!1,r.add(a);let o=t.getRenderTarget(),l=64,c=new Pe(l,l,{type:$e,depthBuffer:!1}),h=[0,1,2,3].map(()=>new Float64Array(256)),f=new Uint8Array(l*l*4);for(let M of[.07,.31,.58,.86]){s.uniforms.zSlice.value=M,t.setRenderTarget(c),t.render(r,this.lutCam),t.readRenderTargetPixels(c,0,0,l,l,f);for(let g=0;g<l*l;g++)for(let p=0;p<4;p++)h[p][f[g*4+p]]++}c.dispose();let u=h.map(M=>{let g=M.reduce((_,y)=>_+y,0),p=new Float64Array(256),v=0;for(let _=0;_<256;_++)v+=M[_],p[_]=v/g;let S=[];for(let _=0;_<=32;_++)S.push(p[Math.min(255,Math.round(_/32*255))]);return S[0]=0,S});["cdfR","cdfG","cdfB","cdfA"].forEach((M,g)=>{s.uniforms[M].value=u[g]}),s.uniforms.useCdf.value=1;let d=new Ga(e,e,e,{type:$e,format:ke,depthBuffer:!1}),m=d.texture;m.minFilter=m.magFilter=Ce,m.wrapS=m.wrapT=m.wrapR=zs,m.generateMipmaps=!1;for(let M=0;M<e;M++)s.uniforms.zSlice.value=(M+.5)/e,t.setRenderTarget(d,M),t.render(r,this.lutCam);t.setRenderTarget(o),s.dispose(),this.noiseRT=d,this.cloudMat.uniforms.noiseTex.value=m}setClouds(t,e,i,s){let r=!!t&&Object.keys(t).some(d=>t[d]);r&&this._makeNoise();let a=JSON.stringify(t)+e+(s?JSON.stringify(s,(d,m)=>typeof m=="number"?Math.round(m*50)/50:m):""),o=r!==this.cloudsActive||a!==this._cloudKey;if(this.cloudsActive=r,this._cloudKey=a,!r)return;let l=this.cloudMat.uniforms,c=d=>.35+1.3*(s&&s[d]!=null?s[d]:e);Nh.forEach((d,m)=>{let M=!!t[d.id],g=c(d.id),p=d.sc*8,v=d.wind*i%p;l.lGeo.value[m].set(d.base,d.top,d.sc,M?Math.min(1,d.cov*g):0),l.lShape.value[m].set(d.shape[0],d.shape[1],d.shape[2],d.shape[3]),l.lWind.value[m].set(v*.94,v*.34,d.evolve*i%1,d.vs)});let h=240,f=480,u=d=>s&&s[d]!=null?s[d]:e;l.flat1.value.set(t.ci?.45+1.1*u("ci"):0,.7*i%h,.12*i%h,0),l.flat2.value.set(t.cs?.35+1.2*u("cs"):0,.5*i%f,.1*i%f,0),o&&(this.probe.t=0)}_cloudProbe(){let t=this.renderer,e=t.getRenderTarget(),i=this.cloudMat.uniforms;i.probe.value=1,t.setRenderTarget(this.probeRT),t.render(this.cloudScene,this.lutCam);let s=!this._probedOnce||!t.readRenderTargetPixelsAsync;if(this.probe.t=performance.now(),s)t.readRenderTargetPixels(this.probeRT,0,0,9,1,this.probeBuf),this._probedOnce=!0,this._probeDecode(this.probeBuf);else if(this._probeBusy)this.probePending=!0;else{this._probeBusy=!0;let r=new Uint8Array(36);t.readRenderTargetPixelsAsync(this.probeRT,0,0,9,1,r).then(()=>{if(this._probeBusy=!1,!this.cloudsActive)return;let a=this.probe;this._probeDecode(r);let o=this.probe;Math.max(Math.abs(o.T-a.T),Math.abs(o.avgT-a.avgT),...o.avgC.map((c,h)=>Math.abs(c-a.avgC[h])/Math.max(1e-4,a.avgC[h]+c)))>.003&&(this.resky=!0)},()=>{this._probeBusy=!1})}t.setRenderTarget(e),i.probe.value=0}_probeDecode(t){let e=o=>{let l=Math.min(o/255,.995);return l/(1-l)},i=[0,1,.75,.75,.75,.45,.45,.45,.45],s=0,r=0,a=[0,0,0];for(let o=1;o<9;o++){s+=i[o],r+=t[o*4+3]/255*i[o];for(let l=0;l<3;l++)a[l]+=e(t[o*4+l])*i[o]}this.probe={T:t[3]/255,avgT:r/s,avgC:a.map(o=>o/s),t:performance.now()}}setSky(t){this._lastArgs=t;let{sunAlt:e,sunAz:i,lst:s,lat:r,exposure:a,La:o,light:l,limMag:c,starsOn:h,linesOn:f,moon:u}=t,d=this.cloudsActive&&this.view==="field";d&&(a*=this.cloudExpo),this.moon=u||null,this.sun.alt=e,this.sun.az=i,this.exposure=a;let m=a*.2,M=this.lastLutScale?this.lastLutScale/m:0;(this.lastLutElev===null||Math.abs(this.lastLutElev-e)>.05||M<.25||M>4)&&(this.lutScale=m,this._renderLut(this.lutTargets,e,m),this.lastLutElev=e,this.lastLutScale=m);let g=this.lastLutScale,p=ye(e,i),v=this.skyMat.uniforms,S=this.moon,_=S&&S.geoAlt>-14&&S.irr>0&&e<2&&!this.moonView;if(_){let Y=g*S.irr,z=this.lastLutMoonScale?this.lastLutMoonScale/Y:0;(this.lastLutMoon===null||Math.abs(this.lastLutMoon-S.alt)>.1||z<.25||z>4)&&(this._renderLut(this.lutTargetsMoon,S.alt,Y),this.lastLutMoon=S.alt,this.lastLutMoonScale=Y);let V=S.irr*g/this.lastLutMoonScale;v.moonDir.value.copy(ye(S.alt,S.az)),v.moonAz.value=S.az*gn,v.moonSky.value.set(S.tint[0]*V,S.tint[1]*V,S.tint[2]*V)}else v.moonSky.value.set(0,0,0);v.sunDir.value.copy(p),v.sunAz.value=i*gn,v.lutScale.value=g/a,v.nightGlow.value.set(pi[0]*a,pi[1]*a,pi[2]*a),this.postMat.uniforms.La.value=o,this.postMat.uniforms.invExposure.value=1/a;let y=l.sun,T=Math.max(y[0],y[1],y[2],1e-9),x=e>-1.2?1:0,b=(2.5+14*Math.sqrt(Math.max(0,y[1])))*x;v.sunDisk.value.set(y[0]/T*b,y[1]/T*b,y[2]/T*b);let N=_&&S.light?S.light:null,w=N?[0,1,2].map(Y=>S.irr*S.tint[Y]):[0,0,0],P=N?N.sun:[0,0,0];e>-1||!N||S.alt<-1?(this.sunLight.color.setRGB(y[0]*a,y[1]*a,y[2]*a),this.sunLight.intensity=e>-1?1:0,this.sunLight.position.copy(p).multiplyScalar(300),this.sunLight.castShadow=e>.2):(this.sunLight.color.setRGB(P[0]*w[0]*a,P[1]*w[1]*a,P[2]*w[2]*a),this.sunLight.intensity=1,this.sunLight.position.copy(ye(S.alt,S.az)).multiplyScalar(300),this.sunLight.castShadow=S.alt>.5);let L=[0,1,2].map(Y=>l.sky[Y]+(N?N.sky[Y]*w[Y]:0)),H=[0,1,2].map(Y=>y[Y]*l.sinE+(N?P[Y]*N.sinE*w[Y]:0)),D=[0,1,2].map(Y=>(l.horizonSun[Y]+l.horizonAnti[Y]*2)/3+(N?(N.horizonSun[Y]+N.horizonAnti[Y]*2)/3*w[Y]:0)),W=1,k=L,G=D;if(this.cloudU.cloudOn.value=d?1:0,d){let Y=this.cloudMat.uniforms;e>-7||!S||S.alt<-2?(Y.keyDir.value.copy(p),Y.keyCol.value.setScalar(e>-7?a:0)):(Y.keyDir.value.copy(ye(S.alt,S.az)),Y.keyCol.value.set(S.irr*S.tint[0]*a,S.irr*S.tint[1]*a,S.irr*S.tint[2]*a)),Y.skyAmb.value.set(L[0]*a,L[1]*a,L[2]*a);let z=this.probe,V=[0,1,2].map(yt=>this.groundAlb*a*(H[yt]*z.T+Math.PI*(L[yt]*z.avgT+z.avgC[yt]/a))/Math.PI);Y.gndAmb.value.set(V[0],V[1],V[2]),performance.now()-this.probe.t>90?(this.probePending=!1,this._cloudProbe()):this.probePending=!0;let ct=this.probe;W=ct.T,k=L.map((yt,Bt)=>yt*ct.avgT+ct.avgC[Bt]/a),G=D.map((yt,Bt)=>yt*ct.avgT+ct.avgC[Bt]/a);let Q=yt=>.2126*yt[0]+.7152*yt[1]+.0722*yt[2],vt=Q(H)+Math.PI*Q(L),Nt=Q(H)*W+Math.PI*Q(k),At=Math.max(1,Math.min(1.3,Math.pow(vt/Math.max(Nt,1e-12),.25)));Math.abs(At/this.cloudExpo-1)>.02&&(this.cloudExpo=At,this.resky=!0)}else this.cloudExpo!==1&&!this.cloudsActive&&(this.cloudExpo=1);this.sunLight.intensity*=W;let j=a*Math.PI;this.hemi.color.setRGB(k[0]*j,k[1]*j,k[2]*j);let $=[0,1,2].map(Y=>1.1*this.groundAlb*a*(H[Y]*W+k[Y]*Math.PI));this.hemi.groundColor.setRGB($[0],$[1],$[2]);let tt=Math.max(0,this.groundAlb-.2);if(this.skyMat.uniforms.gBounce.value.set(...[0,1,2].map(Y=>tt*a*(H[Y]*W+k[Y]*Math.PI)/Math.PI)),this.fog.color.setRGB(G[0]*a,G[1]*a,G[2]*a),S){let Y=this.moonView,z=S.trans;if(Y)if(this.moonTint&&S.tintT){let Nt=S.tintT,At=Math.max(1e-12,.2126*Nt[0]+.7152*Nt[1]+.0722*Nt[2]),yt=Math.max(At,Math.max(Nt[0],Nt[1],Nt[2])/1.7);z=[Nt[0]/yt,Nt[1]/yt,Nt[2]/yt];let Bt=.55*Math.min(1,Math.max(0,(e+2)/12))*Math.min(1,Math.max(0,S.alt/8)),Tt=[.86,.98,1.22];z=z.map((Wt,$t)=>Wt*(1-Bt)+Tt[$t]*Bt)}else z=[1,1,1];let V=Y?1:.12/Math.PI*a,Z=this.moonUniforms;Z.radScale.value.set(V*z[0]*S.tint[0],V*z[1]*S.tint[1],V*z[2]*S.tint[2]),Z.surge.value=S.surge;let ct=S.phaseAngle*gn;Z.esScale.value=Y&&!this.moonTint?0:1e-4*Math.pow((1-Math.cos(ct))/2,1.5),Z.fade.value=Y&&this.moonTint&&S.alt<-.3?.3:1;let Q=.2126*Z.radScale.value.x+.7152*Z.radScale.value.y+.0722*Z.radScale.value.z;Z.vmax.value=Math.max(1e-9,Q*1.3*S.surge*(1+.5*Math.sin(ct))+Q*Z.esScale.value),Z.radScale.value.multiplyScalar(1/Z.vmax.value);let vt=Math.min(Z.vmax.value,1.15)*Math.sqrt(Math.max(0,1-Math.cos(Math.PI-ct))/2);Z.glare.value=Z.vmax.value>2?vt*Math.min(1,Math.log10(Z.vmax.value/2)/2):0,Y&&(Z.vmax.value=100,Z.glare.value=0)}this.lst=s,this.lat=r,this.starUniforms.lst.value=s,this.starUniforms.lat.value=r,this.starUniforms.limMag.value=h?c:-5,this.planetLim.value=t.planetsOn?c:-5,this.lineUniforms.alpha.value=f?Math.max(0,Math.min(1,(c-1.5)/3))*.35:0;let rt=new Ot().setRGB(2.2*(y[0]/T),2.2*(y[1]/T)*.97,2.2*(y[2]/T)*.85);this.sunMat.color.copy(rt),this.sunGlow.material.color.copy(rt),this.sunBall.position.copy(p).multiplyScalar(xe),this.sunGlow.position.copy(this.sunBall.position),this.sunBall.visible=this.sunGlow.visible=e>-2;let q=this.sunRay.geometry.attributes.position;q.setXYZ(0,0,this.heightAt(0,0)+8,0),q.setXYZ(1,this.sunBall.position.x,this.sunBall.position.y,this.sunBall.position.z),q.needsUpdate=!0,this.sunRay.computeLineDistances(),this.sunRay.visible=e>0}setPath(t,e,i){let s=[],r=[],a=new U,o=new U,l=(m,M)=>{let g=t[m-1],p=t[m],v=g/(g-p),S=e[m]-e[m-1];return S>180?S-=360:S<-180&&(S+=360),ye(0,e[m-1]+S*v,M).multiplyScalar(xe*.995)};for(let m=1;m<t.length;m++){let M=t[m-1],g=t[m];M<0&&g<0||(M<0?l(m,a):ye(M,e[m-1],a).multiplyScalar(xe*.995),g<0?l(m,o):ye(g,e[m],o).multiplyScalar(xe*.995),s.push(a.x,a.y,a.z,o.x,o.y,o.z),r.push(1.6,1.25,.5,1.6,1.25,.5))}this.pathGeo.setAttribute("position",new he(s,3)),this.pathGeo.setAttribute("color",new he(r,3)),this.pathGeo.computeBoundingSphere();let c=[],h=0;for(let m=1;m<t.length;m++){let M=t[m-1],g=t[m];if(M>=0&&g>=0){h=0;continue}M>=0&&(h=0),h++,!(h%4>1)&&(M>=0?l(m,a):ye(M,e[m-1],a).multiplyScalar(xe*.995),g>=0?l(m,o):ye(g,e[m],o).multiplyScalar(xe*.995),c.push(a.x,a.y,a.z,o.x,o.y,o.z))}this.nightPathGeo.setAttribute("position",new he(c,3)),this.nightPathGeo.computeBoundingSphere();let f=[];this.hourPoints=[];let u=Math.round(60/i);for(let m=0;m<t.length;m+=u)t[m]>.3&&(ye(t[m],e[m],a).multiplyScalar(xe*.995),f.push(a.x,a.y,a.z),this.hourPoints.push({pos:a.clone(),hour:Math.round(m*i/60)}));let d=new Te;d.setAttribute("position",new he(f,3)),this.hourDots.geometry.dispose(),this.hourDots.geometry=d}setView(t){this.view=t;let e=t==="dome";this.moonView=t==="moon";let i=this.postMat.uniforms;this._bgDef||(this._bgDef=[i.bgTop.value.clone(),i.bgBottom.value.clone()]),this.moonView?(i.bgTop.value.set(.035,.04,.055),i.bgBottom.value.set(.01,.012,.018)):(i.bgTop.value.copy(this._bgDef[0]),i.bgBottom.value.copy(this._bgDef[1])),i.noShift.value=this.moonView?1:0,this.shadowDirty=!0,this.domeGroup.visible=e,this.domeAmbient.intensity=e?.35:0,this.grass.visible=!e,this.scene.fog=e?null:this.fog,this.skyMat.side=e?hi:nn,this.skyMat.transparent=e,this.skyMat.premultipliedAlpha=!0,this.skyMat.uniforms.opacity.value=e?.62:1,this.skyMat.uniforms.domeMode.value=e?1:0,this.skyMat.needsUpdate=!0,this.trees.children.forEach(s=>s.scale.setScalar(s.userData.base*(e?2.2:1))),this.starUniforms.pxScale.value=this.renderer.getPixelRatio()*(e?.8:1)}resize(t,e){let i=t+"x"+e+"@"+this.renderer.getPixelRatio();if(i===this._sizeKey)return;this._sizeKey=i,this.renderer.setSize(t,e,!1);let s=this.renderer.getPixelRatio();this.rt.setSize(Math.max(1,Math.round(t*s)),Math.max(1,Math.round(e*s))),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.starUniforms.pxScale.value=this.renderer.getPixelRatio()*(this.view==="dome"?.8:1),this.hourDots.material.size=7*this.renderer.getPixelRatio()/2+3,this.satPx.value=this.renderer.getPixelRatio()*(this.view==="dome"?.8:1)}updateCamera(){let t=this.camera,e=this.canvas.clientWidth,i=this.canvas.clientHeight,s=this.topInset||0,r=this.bottomInset||0,a=s,o=Math.max(s+50,i-r),l=(a+o)/2;t.clearViewOffset();let c=0;if(this.view==="moon"){let m=this.moon||{alt:30,az:180,semi:.259};t.position.set(0,this.eyeHeight,0);let M=ye(m.alt,m.az);t.up.set(0,1,0),t.lookAt(t.position.clone().add(M));let g=.75*gn*(m.semi/.259),p=.74*Math.min(e,o-a)*this.moonZoom;t.fov=2*Math.atan(Math.tan(g)*i/p)/gn,t.updateProjectionMatrix(),c=l-i/2}else if(this.view==="field"){t.fov=this.look.fov,t.position.set(0,this.eyeHeight,0);let m=ye(this.look.pitch,this.look.yaw);t.up.set(0,1,0),t.lookAt(t.position.clone().add(m)),this.sensorMode&&this.look.roll&&t.rotateZ(this.look.roll*gn),t.updateProjectionMatrix(),c=this.sensorMode?0:l-i/2}else{t.fov=40,t.up.set(0,1,0);let m=new U(0,xe*.3,0),M=ye(this.orbit.el,this.orbit.az),g=this._domeDist||3*xe,p=12,v=null;for(let S=0;S<4;S++){t.position.copy(M).multiplyScalar(g).add(m),t.lookAt(m),t.updateProjectionMatrix(),t.updateMatrixWorld(),v=this._domeBox(e,i);let _=Math.max((v.maxX-v.minX)/(e-52),(v.maxY-v.minY)/(o-a-2*p));g*=1+(_-1)*.95}this._domeDist=g,t.position.copy(M).multiplyScalar(g*this.orbit.zoom).add(m),t.lookAt(m),t.updateProjectionMatrix(),c=l-(v.minY+v.maxY)/2}let h=Math.abs(c);if(h>.5&&i>0){let m=i+2*h,M=t.fov;t.fov=2*Math.atan(Math.tan(M*gn/2)*(m/i))/gn,t.setViewOffset(e,m,0,h-c,e,i)}t.updateProjectionMatrix();let f=this.view!=="dome",u=f?t.position:new U;this.sky.position.set(u.x,f?u.y:0,u.z),this.stars.position.copy(this.sky.position),this.constLines.position.copy(this.sky.position),this.path.position.copy(this.sky.position),this.hourDots.position.copy(this.sky.position),this.moonPath.position.copy(this.sky.position),t.updateMatrixWorld(),this._updateMoonMesh();let d=this.view==="moon";this.terrain&&(this.terrain.visible=!d),this.grass.visible=this.view==="field",this.trees.visible=!d,this.sky.visible=!d,this.stars.visible=!d,this.constLines.visible=!d,this.path.visible=this.pathOn!==!1&&!d,this.hourDots.visible=this.pathOn!==!1&&!d,this.moonPath.visible=this.pathOn!==!1&&!d,this.nightPath.visible=this.pathOn!==!1&&this.nightPathOn&&!d,this.nightPath.position.copy(this.sky.position),this.sats.visible=!d,this.sats.position.copy(this.sky.position),this.satPath.visible=!!this._satPathOn&&!d,this.satPath.position.copy(this.sky.position),this._updateGhost()}_domeBox(t,e){if(!this._domePts){this._domePts=[];for(let l=0;l<360;l+=20){for(let c of[0,20,45,70])this._domePts.push(ye(c,l).multiplyScalar(xe));this._domePts.push(ye(0,l).multiplyScalar(xe).setY(-xe*.09))}this._domePts.push(new U(0,xe,0))}let i=new U,s=1e9,r=-1e9,a=1e9,o=-1e9;for(let l of this._domePts){i.copy(l).project(this.camera);let c=(i.x*.5+.5)*t,h=(-i.y*.5+.5)*e;s=Math.min(s,c),r=Math.max(r,c),a=Math.min(a,h),o=Math.max(o,h)}return{minX:s,maxX:r,minY:a,maxY:o}}project(t,e){let i=t.clone().project(this.camera);return e.x=i.x*.5+.5,e.y=-i.y*.5+.5,e.visible=i.z>-1&&i.z<1,e}skyPointScreen(t,e,i=.97){let s=ye(t,e).multiplyScalar(xe*i).add(this.sky.position),r=s.clone().project(this.camera),a=s.clone().sub(this.camera.position),o=new U;this.camera.getWorldDirection(o);let l=a.dot(o)>0;return{x:r.x*.5+.5,y:-r.y*.5+.5,visible:l&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2}}_cloudStateSig(){let t=this.cloudMat.uniforms,e=[t.uQ.value];for(let i of["lGeo","lWind"])for(let s of t[i].value)e.push(s.x,s.y,s.z,s.w);for(let i of["flat1","flat2"]){let s=t[i].value;e.push(s.x,s.y,s.z)}for(let i of["keyDir","keyCol","skyAmb","gndAmb"]){let s=t[i].value;e.push(s.x,s.y,s.z)}return e.map(i=>Math.round(i*2e4)).join(",")}_renderClouds(){let t=this.cloudsActive&&this.view==="field"&&this.noiseRT;if(this.cloudU.cloudOn.value=t?1:0,this.skyMat.uniforms.shaftK.value=0,this.cshU.cshOn.value=0,!t){this.cloudU.cloudTex.value=this.cloudBlank,this.refining=!1;return}let e=this.renderer;(this.resky||this.probePending&&performance.now()-this.probe.t>90)&&this._lastArgs&&(this.resky=!1,this.setSky(this._lastArgs));let i=this.canvas.clientWidth,s=this.canvas.clientHeight,r=this.cloudQ,a=r==="high",o=Math.max(16,Math.round(i*this.cloudScale)),l=Math.max(16,Math.round(s*this.cloudScale));(this.cloudRT.width!==o||this.cloudRT.height!==l)&&(this.cloudRT.setSize(o,l),this.cloudSig=null);let c=this.camera,h=this._cloudStateSig();h!==this._cloudState&&(this._cloudState=h,this.cloudVer++);let f=c.matrixWorld.elements.join(",")+c.projectionMatrix.elements.join(",")+this.cloudVer,u=this.cloudMat.uniforms,d=e.getRenderTarget();if(f!==this.cloudSig){this.cloudSig=f,u.projInv.value.copy(c.projectionMatrixInverse),u.camWorld.value.copy(c.matrixWorld),u.phaseN.value=0,u.passJit.value=0,u.uvJit.value.set(0,0),this.cloudMat.blending=ui,e.setRenderTarget(this.cloudRT),e.render(this.cloudScene,this.lutCam),this.acc.P=0,this.acc.on=!1,this.refining=r!=="eco",this._passT=0;let M=performance.now();if(this._cloudLast&&M-this._cloudLast<200){let g=M-this._cloudLast;this._cloudDt=this._cloudDt?this._cloudDt*.85+g*.15:g;let p=r1.CLOUD_LEVELS,v=p.indexOf(this.cloudScale);v<0&&(v=2),M-(this._scaleT||0)>1500&&(this._cloudDt>40&&v>0?(v--,this._scaleT=M,this._cloudDt=25):this._cloudDt<14&&v<p.length-1&&(v++,this._scaleT=M),this.cloudScale=p[v])}this._cloudLast=M,a&&this.cshVer!==this.cloudVer&&M-this.cshT>80&&(this.cshVer=this.cloudVer,this.cshT=M,u.shMode.value=1,e.setRenderTarget(this.cshRT),e.render(this.cloudScene,this.lutCam),u.shMode.value=0)}else if(this.refining&&this.refineReady()){let M=a?4:3,g=M*M,p=this.refineSlow?2:3,v=performance.now();if(this._passT&&v-this._passT<200){let j=v-this._passT;this._passDt=this._passDt?this._passDt*.7+j*.3:j,this._passDt>55&&(this.refineSlow=!0)}this._passT=v;let S=a?1.5:1,_=Math.round(i*S),y=Math.round(s*S);(this.accRT.width!==_||this.accRT.height!==y)&&(this.accRT.setSize(_,y),this.acc.P=0);let T=this.acc.P,x=M===3?[0,4,8,2,6,1,5,7,3]:[0,10,2,8,5,15,7,13,1,11,3,9,4,14,6,12],b=Math.floor(T/g),N=x[T%g],w=N%M,P=Math.floor(N/M),L=Math.ceil(_/M),H=Math.ceil(y/M);(this.phaseRT.width!==L||this.phaseRT.height!==H)&&this.phaseRT.setSize(L,H),u.phaseN.value=M,u.phaseOff.value.set(w,P),u.accSize.value.set(_,y),u.passJit.value=b*.618034%1;let D=b?b*.7548777%1-.5:0,W=b?b*.5698403%1-.5:0;u.uvJit.value.set(D/_,W/y),this.cloudMat.blending=ui,e.setRenderTarget(this.phaseRT),e.render(this.cloudScene,this.lutCam),u.phaseN.value=0;let k=this.scatterMat;k.uniforms.tex.value=this.phaseRT.texture,k.uniforms.n.value=M,k.uniforms.off.value.set(w,P),k.uniforms.psize.value.set(L,H),k.blendAlpha=1/(b+1),e.setRenderTarget(this.accRT);let G=e.autoClear;e.autoClear=!1,e.render(this.scatterScene,this.lutCam),e.autoClear=G,this.acc.P=T+1,this.acc.P>=g&&(this.acc.on=!0),this.acc.P>=g*p&&(this.refining=!1)}e.setRenderTarget(d);let m=this.acc.on?this.accRT:this.cloudRT;if(this.cloudU.cloudTex.value=m.texture,this.cloudU.cloudInv.value.set(1/this.rt.width,1/this.rt.height),this.cloudU.cloudTexel.value.set((this.acc.on?.5:1)/m.width,(this.acc.on?.5:1)/m.height),this.cloudU.cloudHz.value=this.acc.on?a?5:3.5:0,a){let M=this._sunDirV||(this._sunDirV=new U);M.copy(this.cloudMat.uniforms.keyDir.value);let g=Math.asin(Math.max(-1,Math.min(1,M.y)))/gn,p=M.clone().multiplyScalar(1e3).add(c.position).project(c),v=M.dot(c.getWorldDirection(new U))>.05,S=this._lastArgs&&this._lastArgs.sunAlt>-3&&v?.85*(.6+.4*(1-Math.min(1,Math.max(0,(g-5)/35))))*Math.min(1,(this._lastArgs.sunAlt+3)/4):0;if(S>0){let _=Math.max(8,Math.round(o*.5)),y=Math.max(8,Math.round(l*.5));(this.shaftRT.width!==_||this.shaftRT.height!==y)&&this.shaftRT.setSize(_,y);let T=f+"|"+this.acc.on;T!==this._shaftSig&&(this._shaftSig=T,this.shaftMat.uniforms.cTex.value=this.cloudRT.texture,this.shaftMat.uniforms.sunUV.value.set(p.x*.5+.5,p.y*.5+.5),e.setRenderTarget(this.shaftRT),e.render(this.shaftScene,this.lutCam),e.setRenderTarget(d)),this.skyMat.uniforms.shaftTex.value=this.shaftRT.texture,this.skyMat.uniforms.shaftK.value=S}this.cshU.cshOn.value=this.cshVer>=0?1:0}}render(t){this.starUniforms.time.value=t,this.updateCamera(),this._renderClouds();let e=this.renderer,i=this.sunLight,s=i.position.clone().normalize(),r=performance.now(),a=i.castShadow&&i.intensity>0;(this.shadowDirty||!this._shDir||a!==this._shCast||a&&(s.dot(this._shDir)<Math.cos(.25*gn)||r-this._shT>150&&s.dot(this._shDir)<.9999999))&&(e.shadowMap.needsUpdate=!0,this._shDir=s,this._shCast=a,this._shT=r,this.shadowDirty=!1),e.setRenderTarget(this.rt),e.render(this.scene,this.camera),e.setRenderTarget(null),e.render(this.postScene,this.lutCam)}};L2(r1,"CLOUD_LEVELS",[.34,.42,.5,.56,.6]);var s1=r1;function P8(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,240,200,0.55)"),e.addColorStop(.45,"rgba(255,200,120,0.15)"),e.addColorStop(1,"rgba(255,180,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new Xr(n);return i.colorSpace=_n,i}var _s=Math.PI/180,o1=180/Math.PI,Eo=n=>(n%360+360)%360;function ra(n){return n/864e5+24405875e-1}function c1(n){let e=(ra(n)-2451545)/36525,i=Eo(280.46646+e*(36000.76983+e*3032e-7)),r=(357.52911+e*(35999.05029-1537e-7*e))*_s,a=Math.sin(r)*(1.914602-e*(.004817+14e-6*e))+Math.sin(2*r)*(.019993-101e-6*e)+Math.sin(3*r)*289e-6,o=i+a,l=(125.04-1934.136*e)*_s,c=(o-.00569-.00478*Math.sin(l))*_s,f=(23+(26+(21.448-e*(46.815+e*(59e-5-e*.001813)))/60)/60+.00256*Math.cos(l))*_s,u=Math.asin(Math.sin(f)*Math.sin(c)),d=Math.atan2(Math.cos(f)*Math.sin(c),Math.cos(c));return{ra:Eo(d*o1),dec:u*o1}}function aa(n,t){let e=ra(n),i=(e-2451545)/36525,s=280.46061837+360.98564736629*(e-2451545)+387933e-9*i*i-i*i*i/3871e4;return Eo(s+t)}function es(n,t,e,i){let s=(e-n)*_s,r=t*_s,a=i*_s,o=-Math.cos(r)*Math.sin(s),l=Math.cos(a)*Math.sin(r)-Math.sin(a)*Math.cos(r)*Math.cos(s),c=Math.sin(a)*Math.sin(r)+Math.cos(a)*Math.cos(r)*Math.cos(s);return{alt:Math.asin(Math.max(-1,Math.min(1,c)))*o1,az:Eo(Math.atan2(o,l)*o1)}}var l1=n=>1.02/Math.tan((n+10.3/(n+5.11))*_s)/60,D8=l1(-1),L8=(l1(-.99)-l1(-1.01))/.02;function wo(n){if(n>=-1)return Math.max(0,l1(n));if(n<=-6)return 0;let t=(n+6)/5,e=2*t**3-3*t**2+1,i=t**3-2*t**2+t,s=-2*t**3+3*t**2,r=t**3-t**2;return Math.max(0,s*D8+r*5*L8+0*e+0*i)}function oa(n,t,e){let i=c1(n),s=aa(n,e),r=es(i.ra,i.dec,s,t);return{alt:r.alt+wo(r.alt),geoAlt:r.alt,az:r.az,lst:s}}var e3=new Map;function B8(n){let t=e3.get(n);return t||(t=new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),e3.set(n,t)),t}var a1=new Map;function Zn(n,t){let e=n+"|"+Math.floor(t/9e5),i=a1.get(e);if(i!==void 0)return i;let s=I8(n,t);return a1.size>2e4&&a1.clear(),a1.set(e,s),s}function I8(n,t){try{let e={};for(let s of B8(n).formatToParts(new Date(t)))e[s.type]=s.value;let i=Date.UTC(+e.year,+e.month-1,+e.day,+e.hour%24,+e.minute,+e.second);return Math.round((i-Math.floor(t/1e3)*1e3)/6e4)}catch{return 0}}function Jn(n,t,e,i,s,r){let a=Date.UTC(n,t-1,e,0,0)+i*6e4;if(!s)return a-(r||0)*6e4;let o=a-Zn(s,a)*6e4;return o=a-Zn(s,o)*6e4,o}function sa(n,t){let e=[];for(let i=1;i<n.length;i++){let s=n[i-1]-t,r=n[i]-t;if(s<0&&r>=0||s>=0&&r<0){let a=s/(s-r);e.push({min:(i-1+a)*js,rising:r>=0})}}return e}var js=2;function h1(n,t,e,i){let s=Math.floor(1440/js)+1,r=new Float32Array(s),a=new Float32Array(s),o=new Float32Array(s),l=-90,c=0;for(let y=0;y<s;y++){let T=y*js,x=Jn(n,t,e,T,i.tz,i.offset),b=oa(x,i.lat,i.lon);r[y]=b.alt,a[y]=b.geoAlt,o[y]=b.az,b.alt>l&&(l=b.alt,c=T)}let h=(y,T)=>{let x=y.find(b=>b.rising===T);return x?x.min:null},f=sa(a,-.833),u=sa(a,-6),d=sa(a,-12),m=sa(a,-18),M=sa(a,6),g=sa(a,-4),p=y=>{if(y==null)return null;let T=Math.min(s-2,Math.floor(y/js)),x=y/js-T,b=o[T],N=o[T+1];return N-b>180?b+=360:b-N>180&&(N+=360),((b+(N-b)*x)%360+360)%360},v=0;for(let y=1;y<s;y++)a[y]>-.833&&(v+=js);let S=h(f,!0),_=h(f,!1);return S!=null&&_!=null&&(v=_>S?_-S:1440-(S-_)),{sunriseAz:p(S),sunsetAz:p(_),alts:r,azs:o,geo:a,step:js,sunrise:h(f,!0),sunset:h(f,!1),civilDawn:h(u,!0),civilDusk:h(u,!1),nauticalDawn:h(d,!0),nauticalDusk:h(d,!1),astroDawn:h(m,!0),astroDusk:h(m,!1),goldenEndMorning:h(M,!0),goldenStartEvening:h(M,!1),blueStartMorning:h(g,!0),blueEndEvening:h(g,!1),noon:c,maxAlt:l,dayLength:Math.min(1440,v),polarDay:f.length===0&&a[0]>-.833,polarNight:f.length===0&&a[0]<=-.833}}function n3(n){return n>=6?"Jour":n>=-.833?"Heure dor\xE9e":n>=-4?"Cr\xE9puscule civil":n>=-6?"Heure bleue":n>=-12?"Cr\xE9puscule nautique":n>=-18?"Cr\xE9puscule astronomique":"Nuit"}function Qs(n){return["Nord","Nord-Nord-Est","Nord-Est","Est-Nord-Est","Est","Est-Sud-Est","Sud-Est","Sud-Sud-Est","Sud","Sud-Sud-Ouest","Sud-Ouest","Ouest-Sud-Ouest","Ouest","Ouest-Nord-Ouest","Nord-Ouest","Nord-Nord-Ouest"][Math.round(Eo(n)/22.5)%16]}function be(n){return n==null?"\u2014":(n=Math.round(n),n=(n%1440+1440)%1440,String(Math.floor(n/60)).padStart(2,"0")+"h"+String(n%60).padStart(2,"0"))}function u1(n){return n=Math.round(n),Math.floor(n/60)+"h"+String(n%60).padStart(2,"0")}function i3(n,t,e,i,s,r,a){let o=0,l=0,c=0,h=0,f="normal",u=null,d=null,m=()=>parseFloat(getComputedStyle(n).bottom)||0,M=w=>{h=w,n.style.height=w.toFixed(1)+"px";let P=Math.min(1,Math.max(0,(w-o)/Math.max(1,l-o)));e.style.opacity=P.toFixed(3),s.style.opacity=(1-P).toFixed(3),e.style.pointerEvents=P>.5?"":"none",s.style.pointerEvents=P>.5?"none":"auto",s.setAttribute("aria-hidden",P>.5),a&&a(Math.min(w,l),f)},g=w=>w==="open"?c:w==="mini"?o:l,p=w=>{f=w,n.classList.toggle("open",w==="open"),n.classList.toggle("mini",w==="mini"),t.setAttribute("aria-expanded",w==="open"),t.setAttribute("aria-label",w==="open"?"Replier le panneau":"D\xE9plier le panneau"),w!=="open"&&(i.scrollTop=0);try{localStorage.setItem("sunvisualizer:drawer",w==="mini"?"mini":"normal")}catch{}};try{localStorage.getItem("sunvisualizer:drawer")==="mini"&&p("mini")}catch{}function v(){let w=n.offsetHeight-n.clientHeight;l=t.offsetHeight+e.offsetHeight+w;let P=parseFloat(getComputedStyle(e).paddingBottom)||0;o=t.offsetHeight+s.offsetHeight+P+w;let L=innerHeight-m()-(r()+10);return c=Math.max(l,Math.min(innerHeight*.86,L)),!d&&!u&&M(g(f)),l}function S(w,P){cancelAnimationFrame(u);let L=h,H=P||0,D=performance.now(),W=380,k=2*Math.sqrt(W)*.72,G=j=>{let $=Math.min(.032,(j-D)/1e3);for(D=j;$>0;){let tt=Math.min($,.008),rt=-W*(L-w)-k*H;H+=rt*tt,L+=H*tt,$-=tt}if(Math.abs(L-w)<.4&&Math.abs(H)<6){M(w),u=null;return}M(L),u=requestAnimationFrame(G)};u=requestAnimationFrame(G)}function _(w,P){p(w),S(g(w),P||0)}function y(w){_(w?"open":"normal")}function T(w){cancelAnimationFrame(u),u=null,d={y0:w,h0:h,lastY:w,lastT:performance.now(),v:0,moved:!1},n.classList.add("dragging")}function x(w){if(!d)return;let P=performance.now(),L=Math.max(1,P-d.lastT);d.v=d.v*.6+(d.lastY-w)/L*1e3*.4,d.lastY=w,d.lastT=P,Math.abs(w-d.y0)>4&&(d.moved=!0);let H=d.h0+(d.y0-w);H>c&&(H=c+(H-c)*.22),H<o&&(H=o-(o-H)*.22),M(H)}function b(w){if(!d)return;let P=d;if(d=null,n.classList.remove("dragging"),!P.moved){w?_(f==="mini"?"normal":f==="normal"?"open":"normal"):S(g(f),0);return}let L=h+Math.max(-1,Math.min(1,P.v/1500))*160,H=[["mini",o],["normal",l],["open",c]],D=H[0];for(let G of H)Math.abs(G[1]-L)<Math.abs(D[1]-L)&&(D=G);let k=["mini","normal","open"].indexOf(f);if(Math.abs(P.v)>450&&D[0]===f){let G=Math.max(0,Math.min(2,k+(P.v>0?1:-1)));D=H[G]}_(D[0],P.v)}t.addEventListener("pointerdown",w=>{t.setPointerCapture(w.pointerId),T(w.clientY)}),t.addEventListener("pointermove",w=>x(w.clientY)),t.addEventListener("pointerup",()=>b(!0)),t.addEventListener("pointercancel",()=>b(!1)),t.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),y(!open))}),t.tabIndex=0;for(let w of[e,s])w.addEventListener("touchstart",P=>{P.target.closest("button, input, .seg, .trackwrap")||T(P.touches[0].clientY)},{passive:!0}),w.addEventListener("touchmove",P=>{d&&(P.preventDefault(),x(P.touches[0].clientY))},{passive:!1}),w.addEventListener("touchend",()=>b(!1)),w.addEventListener("touchcancel",()=>b(!1));let N=null;return i.addEventListener("touchstart",w=>{N=i.scrollTop<=0?w.touches[0].clientY:null},{passive:!0}),i.addEventListener("touchmove",w=>{let P=w.touches[0].clientY;!d&&N!==null&&(P-N>6&&i.scrollTop<=0?T(N):N-P>6&&(N=null)),d&&(w.preventDefault(),x(P))},{passive:!1}),i.addEventListener("touchend",()=>{N=null,b(!1)}),i.addEventListener("touchcancel",()=>{N=null,b(!1)}),{measure:v,gap:m,toggle:y,go:_,mode:()=>f,normalHeight:()=>l}}var F8=[[-90,-18,"#0a0f2a"],[-18,-12,"#151d4a"],[-12,-6,"#25356e"],[-6,-4,"#3d5fb8"],[-4,-.833,"#b8668e"],[-.833,6,"#ee9a4c"],[6,90,"#5b97dd"]],Hn=340,mi=150,d1={lo:-30,hi:70},ys=n=>mi-(n-d1.lo)/(d1.hi-d1.lo)*mi;function s3(n,t,e){let i=Math.max(n.maxAlt,e?e.maxAlt:-90),s=Math.min(90,Math.max(30,Math.ceil((i+8)/10)*10)),r=Math.max(-90,Math.min(-24,Math.floor((Math.min(...n.alts)-4)/10)*10));d1={lo:r,hi:s};let a="";for(let[v,S,_]of F8){let y=ys(Math.min(s,S)),T=ys(Math.max(r,v));T>y&&(a+=`<rect x="0" y="${y.toFixed(1)}" width="${Hn}" height="${(T-y).toFixed(1)}" fill="${_}" opacity=".75"/>`)}for(let v=6;v<24;v+=6)a+=`<line x1="${v/24*Hn}" y1="0" x2="${v/24*Hn}" y2="${mi}" stroke="#fff" stroke-opacity=".12" vector-effect="non-scaling-stroke"/>`;a+=`<line x1="0" y1="${ys(0)}" x2="${Hn}" y2="${ys(0)}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;let o=[];for(let v=0;v<n.alts.length;v+=2)o.push(`${(v*n.step/1440*Hn).toFixed(1)},${ys(n.alts[v]).toFixed(1)}`);if(e){let v=[];for(let S=0;S<e.alts.length;S++)v.push(`${(S*e.step/1440*Hn).toFixed(1)},${ys(Math.max(r,e.alts[S])).toFixed(1)}`);a+=`<polyline points="${v.join(" ")}" fill="none" stroke="#cfd8ee" stroke-opacity=".85" stroke-width="1.6" stroke-dasharray="3 4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`}a+=`<polyline points="${o.join(" ")}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`,document.getElementById("chart").innerHTML=a;let l=document.getElementById("chartY"),c=(v,S)=>`<span style="top:${(ys(v)/mi*100).toFixed(1)}%">${S}</span>`;l.innerHTML=c(0,"horizon")+(n.maxAlt>8?c(n.maxAlt,Math.round(n.maxAlt)+"\xB0"):"")+(r<=-18?c(-18,"\u221218\xB0"):"")+'<i id="chartDot"></i>';let h=(v,S,_,y,T)=>`<div class="r${T?" key":""}"><i style="background:${v}"></i><span>${S}${_?`<small>${_}</small>`:""}</span><b>${y}</b></div>`,f=v=>v==null?"n\u2019a pas lieu":be(v),u=(v,S)=>v==null||S==null?"n\u2019a pas lieu":`${be(v)} \u2192 ${be(S)}`,d=v=>v==null?"":`vers ${Qs(v).toLowerCase()} \xB7 ${Math.round(v)}\xB0`,m="",M="",g="";n.polarDay?m=h("#ee9a4c","Soleil de minuit","Le Soleil ne se couche pas ce jour-l\xE0","24h/24",!0):n.polarNight&&(m=h("#25356e","Nuit polaire","Le Soleil ne se l\xE8ve pas ce jour-l\xE0","\u2014",!0)),n.polarDay||(m+=h("#151d4a","Aube astronomique","Les premi\xE8res lueurs, invisibles \xE0 l\u2019\u0153il",f(n.astroDawn))+h("#25356e","Aube nautique","L\u2019horizon redevient visible",f(n.nauticalDawn))+h("#b8668e","Aube civile","Assez clair pour se passer d\u2019\xE9clairage",f(n.civilDawn))+h("#3d5fb8","Heure bleue","Le ciel prend une teinte bleu profond",u(n.civilDawn,n.blueStartMorning))),!n.polarDay&&!n.polarNight&&(m+=h("#ffc24a","Lever du Soleil",d(n.sunriseAz),f(n.sunrise),!0)+h("#ee9a4c","Heure dor\xE9e","Lumi\xE8re chaude et ombres longues",u(n.sunrise,n.goldenEndMorning))),M+=h("#ffe08a","Midi solaire",`Soleil au plus haut : ${String((Math.round(n.maxAlt*10)/10).toFixed(1)).replace(".",",")}\xB0`,be(n.noon),!0);let p="";if(t&&!n.polarDay&&!n.polarNight&&!t.polarDay&&!t.polarNight){let v=Math.round((n.dayLength-t.dayLength)*60),S=Math.abs(v),_=S>=60?`${Math.floor(S/60)} min ${String(S%60).padStart(2,"0")} s`:`${S} s`;p=v===0?"Identique \xE0 la veille":`${v>0?"+":"\u2212"}${_} par rapport \xE0 la veille`}M+=h("#5b97dd","Dur\xE9e du jour",p,u1(n.dayLength)),!n.polarDay&&!n.polarNight&&(g+=h("#ee9a4c","Heure dor\xE9e","Lumi\xE8re chaude et ombres longues",u(n.goldenStartEvening,n.sunset))+h("#ff8a3d","Coucher du Soleil",d(n.sunsetAz),f(n.sunset),!0)),n.polarDay?g=h("#ee9a4c","Pas de coucher","Le Soleil reste au-dessus de l\u2019horizon","\u2014"):g+=h("#3d5fb8","Heure bleue","Le ciel prend une teinte bleu profond",u(n.blueEndEvening,n.civilDusk))+h("#25356e","Fin du cr\xE9puscule nautique","L\u2019horizon dispara\xEEt dans la nuit",f(n.nauticalDusk))+h("#0a0f2a","Nuit noire","Fin du cr\xE9puscule astronomique",f(n.astroDusk)),document.getElementById("tlMorning").innerHTML=m,document.getElementById("tlDay").innerHTML=M,document.getElementById("tlEvening").innerHTML=g}function r3(n,t,e){let i=document.getElementById("chartDot");i&&(i.style.left=(t/1440*100).toFixed(2)+"%",i.style.top=(ys(e)/mi*100).toFixed(2)+"%")}var Ao={lo:-30,hi:60},ns=n=>mi-(n-Ao.lo)/(Ao.hi-Ao.lo)*mi;function Ph(n){let t=Math.max(...n.alts),e=Math.min(...n.alts),i=Math.min(90,Math.max(30,Math.ceil((t+8)/10)*10)),s=Math.max(-90,Math.min(-20,Math.floor((e-4)/10)*10));Ao={lo:s,hi:i};let r='<defs><linearGradient id="mcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3352"/><stop offset="1" stop-color="#151a2c"/></linearGradient></defs>';r+=`<rect x="0" y="0" width="${Hn}" height="${ns(0).toFixed(1)}" fill="url(#mcg)"/>`,r+=`<rect x="0" y="${ns(0).toFixed(1)}" width="${Hn}" height="${(mi-ns(0)).toFixed(1)}" fill="#0b0e18"/>`;for(let l=6;l<24;l+=6)r+=`<line x1="${l/24*Hn}" y1="0" x2="${l/24*Hn}" y2="${mi}" stroke="#fff" stroke-opacity=".1" vector-effect="non-scaling-stroke"/>`;r+=`<line x1="0" y1="${ns(0)}" x2="${Hn}" y2="${ns(0)}" stroke="#fff" stroke-opacity=".6" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;let a=[];for(let l=0;l<n.alts.length;l++)a.push(`${(l*n.step/1440*Hn).toFixed(1)},${ns(Math.max(s,n.alts[l])).toFixed(1)}`);r+=`<clipPath id="mup"><rect x="0" y="0" width="${Hn}" height="${ns(0).toFixed(1)}"/></clipPath>`,r+=`<polyline points="${a.join(" ")}" fill="none" stroke="#8d97b3" stroke-width="1.6" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>`,r+=`<polyline points="${a.join(" ")}" fill="none" stroke="#eef1f8" stroke-width="2.4" stroke-linejoin="round" clip-path="url(#mup)" vector-effect="non-scaling-stroke"/>`,document.getElementById("mchart").innerHTML=r;let o=(l,c)=>`<span style="top:${(ns(l)/mi*100).toFixed(1)}%">${c}</span>`;document.getElementById("mchartY").innerHTML=o(0,"horizon")+(t>8?o(t,Math.round(t)+"\xB0"):"")+'<i id="mchartDot"></i>'}function a3(n,t){let e=document.getElementById("mchartDot");e&&(e.style.left=(n/1440*100).toFixed(2)+"%",e.style.top=(ns(Math.max(Ao.lo,t))/mi*100).toFixed(2)+"%")}var o3="P720|P720|P720|P720|P720|P720|P720|P720|P720|P720|P30.26P664|P24.30P666|.54P660.6|.52P652.16|.52P644.24|.52P640.28|.50P168.36P434.32|.50P188.34P414.34|.58P186.10P18.10P400.38|.56P154.14P48.14P396.38|.32P10.10P153.35P34.24P384.38|.31P11.6P155.15P6.17P33.16P396.34|.32P6.6P156.19P11.22P20.15P408.25|.42P156.2P9.7P14.23P18.16P409.24|.43P165.P16.35P8.20P402.2P7.21|.44P163.P17.66P397.4P7.21|.58P167.2P.71P387.7P.26|.60P166.75P385.10P.23|.66P168.74P382.30|.68P2.2P163.76P379.30|.78P2.5P62.2P90.74P379.28|.86P6.2P5.5P2.4P24.2P6.P3.10P83.75P379.27|.106P17.3P2.2P3.21P85.81P380.20|.106P6.2P4.32P44.3P43.P.80P378.20|.142P2.8P4.3P15.2P8.18P4.2P4.2P27.87P374.18|.154P18.P.2P3.P4.27P13.P15.95P365.20|.155P13.40NP30.96P367.18|.162P.45PN3P28.95P367.18|.208P5.N4P5NP16.99P3.2P5.3P4.8P136.4P192.24|.209N2P2.3N3P20.108P2.3P3.7P13N7PN7P108.4P2NP189.26|.207N2PN.3N2P6NP13NP.123P.2P2.50P82.8P176.38|.214N2P4N.N4P10N.190P7.5P61.12P168.40|.178P2.36P3N.5NP7N.192P4.9P61.15NP156.48|.225NP4N.N3.207P58.16N2P138.2P5.P4.52|.221NPN3P3N2.217P52.19N2P133.35P.30|.221N2PNP5N.221P31.43P126.37P.30|.222N5P5N.P.221P3.P15.55P86.P.P29.37P2.33|.224N2P.P11.221P15.68P.8P3.P19.6P12.17P4.5P17.48P2.34|.227N4P5N2.225P8.92P5.14P6.132|.228N.2NP4N3.P.479|.231N4P4N2.479|.232N3PN2P4N2PN2.473|.236N5P3N5.471|.235P2.5NPN6.470|.238N3.6N.472|.239N6.475|.244N.475|.242P2.4N5.467|.268N4.448|.720|.720|.720|.720|.720|.720|.720|.720|.720|.223N3.494|.218N9.493|.216N16.55N2.388N.42|.214N13.57N4.389N.42|.212N6MNM5.495|.212N4MNM4SM.496|.212N4M5S3.474N.21|.212N3M5S3.15M4N.477|.212N2M5S4.15M4N3.475|.212N2M3S5.16M6.476|.212N4S6.469M2.27|.209NM2N3S9.496|.208M2NMN2S12.271N4.216M.2|.208MN2MN3S4DS6.271N4.219|.208M4N2MN2S2DS7.270N2.221|.209M8S11.492|.209M3N4M2S11.491|.211MN2M3SMS10.466M2.23|.208NM3N2MN2S3D3S3.209N.259M5.20|.209M5N2M2S2D2S3.238N.229M8.19|.210M4NM4SD2S4.467MNM7.18|.210M9S10.464M10.17|.210M9S10.465M9.17|.6M.204M10S9.466M8.16|.6M2.202M12S8.422M2.44M2N2M4.14|.211M10S4DS3D3.419M5.43M2NM5.13|.211M11S3D8.417M7.44M6.13|.211M10S6D6.417M7.45M6.12|.212M9S9.419M8.46M6.M.9|.212M9S9.S4.414M8.47M9.7|.212M9S15.413M3.2M3.47M2.3M4.7|.212M9S15.104M.306M3.5M2.53M4.6|.212M9S13M2.411M2.6M2.50M7.6|.213M8SDS10M4.415M.M.52M9.4|.215M6SD2S8M12.401M3.2M4.54M9.3|.214M7D2SDS5MSM13.396M15.53M8.3|.212M9S2DS8M14.394M20.49M5.M2.3|.212M9S10M16.88M.303M22.48M3.8|.213M9S5M20.392M5SM16.47M4.8|.214M6S7M20.386M3.3M3S9M10.46M3.10|.214M7SMS5M18.387M7S13M8.45M3.11|.215M5S8M18.347M4.35M6S16M8.44M3.11|.215M4NMS7M24.146MS2.190M8.31M3.M4S16M8.43M2.13|.216M3N2S6M26.143M4S5M5S2.178M7SMS.4M3.23M3.2MS19M8.57|.202M.13M4NDSDS3M27.142M3S6M6SM3.175M7S5M5S.21M3S5MS18M7.57|.216M2SN2D4S2M28.140M5S3DS8M4.175M6S12.19SMS9D5S2DS9M8.56|.216M2SN2SD3S3M27.140S2M2S3D8S4M4.173M6S14.16S7DS4D8S9M9.55|.217SMN2SD3S5M26.140S9D3S5M6.172M5S21.7S8D3S3D9S9M10.54|.216S3N2D5S4M28.138S4D4SD3S7M5.171M4S13D5S7DS9D7SD11S8M9.54|.216S2N3D5S3M30.136D2S3D8S5M8.169M4S13D10SD5S3D11SD12S7M10.53|.216D2SN2D5S4M30.134D3S2D8S7M8.168M3S14D30SD12S7M10.53|.216D3N2D4S5M30.134DS3D10S6M8.168M2S12D45S9M9.53|.217D2N2D6S4M29.134DS2D11S6M9.167M2S4DS7D45S9M9.53|.4M.212D2N2D6S5M29.132D15S6M9T.165M2S5D6SDS2D43S10M8.28M.24|.217D3N2D7S4M30.129D14S9M8T2.164MS4D3S2D6SD43S10M2S2M5.52|.217D3N3D5S6M29.128D14S10M9T2.162S4D55S13MS2M5.52|.71M.145D4N3D4S2MS3M29.127D15S10M8ST2.162S3D28S3D25S16M4.53|.141M.76D3N3DS2MSM3S2M29.127D16S9M8S2T.161S3D31S2D25S15M5.52|.218D3N5SM36.127D16S9M8S2T.160S3D33S2D23S16M4.53|.218D4N6M35.126D17S7M10S3.160S2D59S16M4.53|.218D3N6M6S2M29.125D17S7MS2M7S2T.24T2.133S3D60S15M4.53|.219D2N6M2S7M29.124D17S13M4S2T3.20ST5.132SD61S15M4.53|.218D4N2SN3MSMS5M28T2.123D17S15M2S3T5.16S2T4MT.131SD60S8MS6M3.M.53|.219D4N6M3S5M8T2M17T4.121D17S22T3.16S2T6.131D61S14M4.55|.218D6N3M6S4M5T7M2TM18.119D16S15MS8T2.16S3TM3T2.131D60S14M2.57|.61T.28T.127D6N3S2M6S4MT9MT4M16T4.114D15S17MS8T2.16S3TM3T2.131D59S14M3.57|.219D5N4SM6S4T15M3T4M2T3M6T4.112D5S2D8S14D2SMS9T2.14S3M5T2.131D9S2D17SD29S14M3.58|.219D5N3S3M5S4T9MT15MTM5T3M2T2.110D6S2D2SD3S14D4S10T2.14S3T2M4T.131D6S5D12S8D26S14M4.30TM.26|.78T.3T.136D4N3DS3M5S4T27M8T4.109D6S5D3S6D2S9D2S10T.15S5M4T2.131D5S4D12S10D25S13M2.M.29T2M2.T2.23|.9T.30T.178D3N2D3S3MSMS6T27M7T6.108D6S5D3S6D3S19T2.15S3T2M4T2.13MT.119D17S12D19S3DS13M4.29T3.2T2.24|.82T.136D3N2D5SMSMS6T30M8T2.107D5S8DS7D2S16T6.16S3T2M4T2.12MT.118D.D15S16D15S18MT2.29T3.3T.25|.219D3ND5S2M2S7T32M2T2MT2MT.106D5S34MT4.18ST3M4T2.16T2.117D.2D5S25D10S19M2T2.29T2.9T.20|.11T.207D3NDSD2NS2MS7T43.104D5S29MS2MS2MT5.17T4M5T.140D2S32D3S18T4.41T.21|.20T.198D2N2DS2DS3M2S5T44.104D7S28M3S2M2T5.16T3M6T2.143S50MT2.43T.17T.2T|.20T.198D2NDS5M4S2T38MT8.103D5S32M5T7.15T3M6T2.144S44MS2M2T2.44T.21|.78T.139D3NDS3NMS2M3T39MT8.102D4S30MS2M6T8.14T3M7T.144S44TSM3T.61T5.|.60T2.155D3N2S4NSM4T50.101D3S34M6T10.11T7M2TMT.145S31TS6T2S2T4MT2.43T.17T4.2|.216D3N3S3NM4T52.101D3S26M2S5M6S5T8.9T9M2T2.144STS3T3S22T6.T9M2T.62T3.2|.56T.157D4N3M2NM4T54.101D3S27M2S3M6S6T10.8T9MT2.144S3T8S19T6.2T10.43T2.18T.T3|T.55T.155D5N4M2NM2T57.100D3MS8MSM8T2S6M4SM2S10T11.7T8M3T.145S2T9S4TS11T4.2T2.2T8M.43T3.21T2|.12T.197D4N6M2NMT59.100D2S2M2S4M11T4M3S2M4S9T4M3T8.9T8MT2.147T20S2T5.7T9.42T2.25|.209D3N7M2NMST49STST7.101DSM18T4M12S2T12MT7.11T5MT2.147T25.10T8.42T3.24|.208D3N11M2T48S6T4.102DSM17T5M10ST8M2T13.12T3M2T2.148T23.11T8.42T.26|.207D3N11MT50S8T3.101DSM16T6M12T6M3T13.13T2M2T2.149T6.2T16.9T7.44T2.24|.207D2N3MN3MN2MT52S2TS5T3.101S2MTM12T7M14T4M3T2MT11.13T3MT2.151T3.4T15.9T5.46T2.24|.207D2N2M3N2M2T54S2TST2ST4.102SMT2M10T7M16T3M3T2M2T10.14T5.159T14.9T5.72|.206D2N3M2TM3T55S4TS3T5.100DS2TM10T7M17T2M3T2M2T10.8T.6T3.160T14.9T5.72|.205D2N3MTM2TMT57S4T3ST4.102SM11T7M17T2M3T14.5T3.7T3.161T13.9T4.73|.205D2N3MTMT60STS2T3S2T3.102SM7TM3T9M16T2M2T13.5T.11T.161T14.10T3.33T.12T.26|.204D2N3MT63S6TS3T3.101S2M5T2MT13M6TMT3M4TM2T13.5T.173T7.6T.10T2.20T.T.51|.204D2N2M2T63S6TS4T3.100S2M4T19MT2MT7M2TM2T2M2T10.163T2.37T2.14T2.3T.17T2.6T2.27|.203SDN2M2T63S12T4.98T4M2T19MT3MT10M2T13.159T2.4T4.34T.10T8.19T2.36|.203SN2M3T63S13T4.97T29MT4M3T2M2T2M2T9.158T4.5T3.44T9.16T4.37|.202D2N2MT65S12T6.96S2T27MT6M2TM6T9.12T.145T3.7T4.29T6.6T6.T2.3T.13T4.37|.202D2NM2T64S14T5.96S2T35M2TMT2MT10.147T20.T.T5.25T8.4T5.5T.11T3.4T2.37|.201D2MNMT66STS12T5.95S2T35MT3MTSM2T7.141T18.2T3.2T6.T6.3T2.12T13.3T3MT2.17T2.T3.T.38|.200D3M3T68S9T3S2T3.95S2T31MT2MT4MS3MT8.135T14.23T2.8T2.11T18MT2.17T2.T3.41|.200D2M3T71S4T6S2T3.94S2T41S5T7.64T.67T16.13T.15T.4T2.12T19.16T.T2.45|.199D3M3T72S3T6S2T2.95T43S5T6.131T14.T4.T.37T.8T19.14T2.T.46|.197D4M5T71S3T6S2T2.94T44S5MT6.131T6.4T.18T.27T2.6T18MT.2T4.7T3.48|.197D4MTM2T72S3T6S2T2.94T44S6T5.129T5.12T.13T2.4T.19T.2T2.6T10M2T16.5T2.49|.197D3SMT77ST6S2T2.94T44S4MST6.124T.3T4.26T3.2T4.27T12MT5.2T.5T.T3.4T.50|.197D3M2T84.97T47SMT7.31T2.94T6.27T2.2T4.12T.12T8MT12.5T.4T3.54|.50T.146D2SM2T83.97T48MT2MT6.124T8.17T.2T.6T2.2T4.18T2.2T8M2T12.12T4.53|.198S2TMT82.11T.85T36MTMT17ST2.124T8.11T.5T4.4T9.6T3.T.3T2.3T8M4T12.15T2.54|.199S2M2T79.98T37MST11MT6S2T2.119T.2T9.T.T2.4T12.4T8.7T10.2T23.15T3.55|.198S2TNMT78.98T38MT11S3T3S4T3.118T.T12.T.4T13.4T8.11T4.4T6.2T12.16T3.57|.198ST3NMT68.T.105T38MT13S2TS6T3.116T.T12.7T14.4T6.4T.2T.8T.3T5.3T10.11T3.4T.59|.198T4NMT67.107T39MTMT4.T5M2SM2TS5T3.113T2.2T12.6T15.4T8.2T5.T3.2T2.2T6.T8.21T.60|.177S.20ST3NMT66.107T41M2T4.3T3M2TMT3S5T2.113T2.T9.9T17.3T9.8T.3T.T6MT2.T2.26T.51T2.7|.177S4.17S2T2N2T63.110T47.4T2M4T2S9.115T10.8T18.3T2.2T4.7T3.4T7.2T3.60T.26|.176S3.20T3M3T59.114T40MT7.T4M4TS2DS6T.110T.2T11.8T17.4T.3T.10T2.4T3.T2.94|.199T4M2T56.111T2.4T52MTM3T2S10.111T10.9T19.3T10.5T4.88T2.12|.199T4M3T54.118T52MT2MS14.106T2.2T12.7T21.2T10.4T3.103|.201T3M3T53.118T51M2T2MS6DS9.104T2.T13.8T20.3T2.5T3.3T4.102|.45T.156T4M2T52.114T.4T53STS5D3S9.105T8.T4.9T19.12T2.4T.90T.13|.202T3M3T52.119T42MT8S9D3S10.100T.2T13.14T14.19T3.102|.204T2M3TMT48.120T50SD4S5D4S11.97T2.T7.T6.15T13.124|.205T3MT49.118T2.T49S2D5S5D6S8.100T6.2T5.5T.12T11.109T.14|.41T.163T3MT2MT46.119T52S2D4S2TS3D5S4D5.97T7.2T6.9T.9T10.14T2.108|.205T3MT2M2T45.86T2.25T4.2T51S8MT2S3D5S2D7.50T2.43T6.4T6.9T.10T11.15T.106|.205T4NTM2T44.85T6.6T3.13T57S8TMTS4D15.93T6.4T7.21T10.122|.205T4MT2M2T41.85T20.10T56S5T5MT5SD15.92T6.4T7.23T11.66T.17T2.33|.205T4MT2M3T38.86T22S.7T57S3T7M2T5SD14.62T2.28T2.8T6.25T7.3T2.6T3.87T.20|.205T2MTMT4M2T30.92T88S2T5MT2M3T5SD4S2D8.61T4.35T6.27T4.5T4.3T4.108|.204T4MT5M2T29.91T89S2T4MT5M4T3SD3S3D8.60T5.23T.11T5.29T3.7T2.3T3.T.63T.43|.198T2.3T11M2T28.90T86S2T2S3T4M3TM7T2SD2S4D9.59T5.23T.10T4.41T3.2T6.14T2.33T.33T.4T.17|.196T4.3T11MT28.91T86S7T4M6TM2T4S3DS3D9.59T5.32T5.33T.9T9.16T.90|.192T10.T13M2T24.91T87S6T6M8T4S6D11.52T4.2T4.33T5.33T.10T8.107|.192T25MNT21.93T86S7T8M5S2T3S5D12.52T4.2T4.33T4.9T2.23T2.10T2.T4.107|.191T5.3T5.3T12MT19.94T71S5T9S10T6M5S2TM2S6D12.50T10.34T4.9T4.22T3.7T3.T.T2.23T.63T.19|.188T4MT2.13T8.T21.94T71S8T2S15T6MTM4S11D11.50T9.35T3.10T5.22T2.6T5.T3.23T.83|.188T6.14T6MT5ST8ST5.T2.92T60S3T6S29T7M2TM2S8D15.49T8.37T2.8T8.22T3.5T7.108|.188T5.16T3MT11ST3.3T7.91T53S5T2S39T5M7TSD7.D4SD8.48T4ST4.24T.12T2.7T11.21T2.T2.T4.T2.109|.187T6.18T7S3T2.9T.5T.88T53S50T3M7TSD6.6D9.48T4ST4.36T4.6T12.20T2.4T3.T4.108|.186T7.21TS2D.S2.6S.99T27S3TS5T3S3T10S37DS13T5M4TSD6.13D3.47T10.25T.10T4.4T15.20T2.2T3.T4.109|.185T8.22S3.S.T2.13T.89T25S21T2S36D2S2D4S6D2S5T4M4TSD6.17D.D2S.41T11.24T.10T4.4T15.20T2.T.T7.109|.184T9.3T.129T19S36D9SDS2D3S13D17S4T4MT2STSD10.15DS2.40T12.24T.11T3.T18.22T2.T.2T2.111|.181T12.4T.39T.2T2.84T5STST6S37D24S9D17S5T4MS5D5S2D5.55T4S2T6.24T.10T23.21T8.41T.70|.177T17.132S36D5S5D31S6D19S6T3S2MS2D5S3D6.53T3S5T4.35T21M2.21T9.40T.70|.175T10MT8.43T2.86S34D70S5T3M2S3D2.D2SMSD8.50T3S6T4.35T20M2T.21T6.114|.174T3M2T15.43T2.71D4.11S19D8S3D79S6DSD.2D16.47T3S7T3.34T21MT2.21T4.116|.173T2M5T14.43T.73D3.12D2S12D97S2D2.3D20.43T4S7T3.34T23.21T4.48T.68|.164TS4.3T5MT14.45T.76D.11D111SD3.3D21.42T3S7T6.25T4.3T22.22T5.116|.162T4M2ST7MT7.4T.47T2.76D.11D113.6D21.40T3S8T8.23T5.2T22.22T6.115|.159ST5M3T6MT9.51T.73D3.2D.12D112.5D26.36T3S11T5.23T28.24TMT3.115|.157S2T4M5T16.50T.T.72D2.16D111.6D27.35T3S6T2S3T6.23T26.25T5.115|.155ST8M3T17.20T4.8T2.7T4.T.5T.91D110.5D30.33T2S6T4ST8.22T24.27T5.115|.152S2T2STST4S2MT19.18T5.3T20.2T.93D110.5D31.32T3S4T17.19T25.4T3.21T4.115|.48T.102S2T2S4T2S3M2T5.3T11.19T.6T7MT5.T.101D109.6D31.D2.29T3S3T19.17T22MT2.5T4.21T.117|.48MT2.98T3STS2MT2M7T2.9T8.12T.16T3MT5.104D108.7D34.29T3S4T19.16T15MTM5T3.5T5.20T.117|.47SM2T.98T2SM9S2M3T2.10T7.19T6.3T8.106D108.6D35.29T3S2T23.13T19M4T4.5T4.138|.48T2.98T2M6S2M2S2M2T3.12T8.17T8.2T.112D108.4D39.27T4ST24.11T8M2T3MT4MT2M3T5.5T3.21T2.115|.45T3.101TM6S5M2T3.13T8.16T8.T2.111D110.3D40.22TS3.T4S5T20.10T3MT5M3T2M2T2M3TM10.3M2.139|.43T4.100T.TM3SM2SMS3MT4.13T8.6T.8T7.3T2.111D110.3D41.20STS4T4S3T23.8T4MT2S3M15TMTM5.2M5.137|.40T2.T2.101T.T3MSMS7T4.18T3.4T2.T2.2T.T7.9T2.109D108.4D42.18S7T4S3T18MTMT8.2T3M2T2S3M14TMT2M15.15T.118|.40T2.106T2MS9MT4.26T3.T10.6T4.111D108.4D42.18S7T4S2T6MT28M2T2S3M15T2M20.10T2.118|.140D.7T2MS9MT4.26T11.T.7T2.114D106.4D43.18S8T15M10T14M3T3SM41.7TM2.117|.139D3.4T3M2S9M2TMT.30T4.9T3.116D105.5D41.18D2SDS8T12M11T14M3T6M41.5TM2.117|.138D3.5S2M3S9MS4.39T.2T3.118D104.4D42.17D6S8T4M20T10M6T5M42.3M5.116|.136D5.3S2TM3S5DS9.38T2.4T.118D104.3D29.D9.20D7S9M25T8M6TM3T2M42.3M4.2M3.111|.135D5.3S3TM2S5D2S9.31T2.5T2.2T.122D101.3D30.5D4.20D9S10M24T7M55.3M3.6M.31T.77|.135D4.2DS3M4S3D4S3MS5M.31T3.3T.T3.122D100.4D30.6D3.5D27S9M2S2M18T4M60.2M2.116|.135D4.2DS3M4S3D6S6M2.30T4.5T2.123D100.3D31.7D2.D32S17M14T3M23SM36.22M.97|.134D4.3S3M4S3D7S6M2.29T5.5T.125D98.3D31.9D.D35S13M16TM5TM55.15M.104|.132D5.3DS4M2S4D6S7M2.29T5.2T4.126D96.3D29.6D44S12M22T3M54.15M.103|.130D6.2D3S2M4S6D4S6M3.28M6.133D95.3D29.5D45S10M82.42M.75|.129D7.D3S3M3S7D2S8M3.28M6.123S2.3SD.3D96.D28.5DS2D2SD41S8M15N7M4NM57.15M.102|.5T.123D.D4.D3S3M3S4DS3D2S7M6.26M5.125S5D.D2.2D123.4D2S6D40S7M13N6BN9M8N4M2NM42.15M2.100|.130D9S3M2S4D3S2D3S5M9.24M5.125M.2M.3D2.4D120.4D2S2MS9DSD15S2D17S5M10N15BN6M5NMN3SN3M42.116|.123S.5D5.D3S5MS4D8S3M12.6M5.11M6.133D.6D118.4S3M3S3D2S2MSD16S2D17S4M10N10S9N4M4N5MSN2M2NM40.116|.128D5.D4S5MS4D7S3M24.7M9.141D2S2D115.2S3M3S4DS5D16S2D4S2D10S4M8NMN18SN7MN5M2N3BMNM41.115|.127D4.3D4S7D5S8M40.142S5D115S2M6S4D2SD17S5D2SD9S5M6N22BN6BN6B3N2B3M41.15M2.98|.127DSD2.2D4S6D8S7M40.142S2MDSD53.D32SD27S2M5SD7SD18S4DSD9S5M5N22BN15BNB5MBM41.14M3.97|.126S3D2.D3S8D11S4M40.142S4M2SM2D46.5S5D13.D9S4D26S2M5D3SD24S5DSD7S4M6B4N7S2N13B2N5BN6B2N3BM2NM38.16M3.97|.126SM2D7S9D5SD3S3M41.142S5M4SD41.8S7D7.9D.5SM2S2D24S2M5SD2SD11SD12S8D4S6M5NMBMBN17B2NBN18B2N2M2BM38.16M3.97|.125S2MD9S9D2S9M43.141S4MSM2SD34S7.9S2M2S2D4.19M3D22S4M5SD14S3D9S5M2S3D2S5M7N4BNDN30BN11BMBM38.16M4.96|.122MS.SM2D10S8DSMS9M43.124M2.14M2S2M2SM2SD34S4.12SM3S2.22M3S2D17S5M6SD15S3D6S6M4S2MS6M7N4BND2N3DSN37B4M35.15M10.93|.122MS3MD10S5M2SDS2MS9M44.125M.14M10S2D8S2D20.46M2SD17S2M10S3D13S3D4S4MS3M4SMS6M8N4BND4N41B4S2M32.10M2.4M11.2M.7M.80|.119M2.2S3MD9S4M4S2DS12M46.139SM8S4D3S4D19.47M3SD15S3M9S2D14S3D2S3M7SM19NB2N2BD4N37B7M3S2M31.11M.5M14.87|.119M8D7S3M7S15M47.140M7S4MS8D15.50M3SD13S3M8S3D14S3D3S4M6SM5SMS4M6B2NB2N45B6M4SM3S5M22.11M3.3M.2M13.86|.118M5S2DSD6S3M2S5MS3MS11M49.139M7SMSM2S9D6S3D4S2.26M2.13M3S.3M3S2D10S5M9SD17S3D2S2M10B2MS4M8BNSN48B5M5SM5S3MSM2S2M13.13M7.3M18.80|.117M3S3MD5SD2S3M2SDS4MS3MS9M52.138M5S6MS8D4S3MS8.24M8.9M3S2.2M3S2D8S6M10S2D12SD2S10M7S2MBM4BM4BDNBDN48B2NB4SM3SM9S3M2S2M12.12M7.5M17.79|.117M3S2M2D5SD2S5DS8M4S8M51.139M2.7S5M5S8MS7.2S.2M2.16M3.5M2.12S.2M3S3D5S7M6SM3S4M3SD7S16M3S2M5N3MBN2B2SN50B4S8MS2M6S3M3S4M10.11M8.5M2.M14.78|.116M3S3M2S2D2SD3S3MS6DS2M5S9M50.138M3.10SM21.6M.15M3.3MS.3M2.M3.3M5.2M4S13M6S4M6S4D7S3MS17MSM2N4MB2SBN10D5N24D8SN2S12MSMS2M4S2MS2M2S5M10.10M7.7M.5M10.78|.115M3S3M2S2D7S8DS4M5S9M50.100M.34M.2M7S3.5SM22.3M3.12M4.M2SM2.M22S7M12S2MSM5.M2S2MSD2S3M2SMSD4S9D2S4M2BN2BSN9D13N14D12S4B4SB2S2D2S7MS4MSM4S4M14.6M7.14M9.78|.115M3SM3BSD6S4MS2D2S4M3BMSM2S9M49.133M13S2.15M4.M6.3M5.12M4.M4.M14SM23S6M4.6S4MS9D6S2D2S3DS4MSMBN9D19N7D3N2D11S2N2B4NB4SD2SDS10MS2M3S6M12.6M7.2M.11M10.77|.114M9SD5S5MS3DS3M2B3S2M2S8M51.98M2.32M13S4.18M.6M9.8M10.M13S4M21S2MSMSM3.9S8MS3D11S7M4BSN6D25N5D12N12SDSD6S9M2S2M2S9M.2M3.7M9.17M6.78|.113M10D5S3MS3MS2DS4M2B3S11M51.92M2.37M15S4.25M9.6M10.M13S5MSM18S6MSM.10D2S5D15S2M3SM6B2N4D2ND26N2D12N11S2D10S8MSMSM2S9M.3M.7M9.18M8.76|.112M10D3S10MS3DS2MSMB3SBS9M51.92M.2M.35M11SM3S2M3.M.13M2.11M6.6M9.M14S2MSM21S3M2SM2.10D3S2D16S3M10N7DND41N8D2S2D11S7M3SM2S8.6M2.6M7.22M5.76|.112M9D3S13MS2MS2MB2NB2M2S7M54.85M.43M12S5M2.2S2.M2.9M4.11M4.4M9.3M11SMSM24S3MS4M2.7D24S2M4B5M2N7D37ND4N6D17S8M2SM4S6M3.3M5.3M6.23M5.76|.112M9D3S12M4S2M3B4S8M55.85M.43M11S2M4S2.4M5.7M4.11M3.2M.2M9.2M.M9SMS2M23S2M4S5.7D24S2M4S5MN2BNB2S2D65S9M2SM3S4M6.2M14.23M6.75|.111M9SD3S5MS5MSM2S3M4B3S8M56.129M10S2M7.6M2.7M4.9M8.M7SM3.2M16SM20SM4S7D.4D25S2M5S3D2S4M2BN4D64S17M8.2M15.20M5.76|.111M8S2DS7MS2DS3M2B3M2SM2B3S8M59.126M20.14M4.5M.2M9.M18.M35S3M3S3.4D25S7M4D3S2M2N6S3D60S13M2SM21B2M4.19M5.76|.111M9S2DS4M2SMS4M4S2MS3M2BSMS7M64.121M16S3M4.11M4.5M6SM3.3M38.2M12SM2SM3S2.6D.2D22S7M3B2S3M4S4N4D61S6MS3M29BM2.20M3.77|.111M10S6M4SMS3M3S6M3S8M39.M25.121M15S5M5.10M2.5M6S2M.5M19.7M9.10M10B2MS2.7D26S6M4B2M2SM2B5N7D57S12M9SM17B3M.20M3.3M.73|.111M9S6M2S6M4BS2M3S2M2S7M30.M11.2M21.122M25.10M13.6M20.10M.2M2.12M8B3MS2.7D30S3M4B8NBS5N2BN5D57S10M6S3MSM20.16M5.M3.73|.110M9S3MS3MS8M3BM2BS5MS7M30.2M32.122M26.10M12.4M23.25M6B2M6S.7D33SM6S2MBM5BN2S2M2BS3BNBNS8D50S7M5S6M26.10M11.70|.111M7S10M3S5M2B3S14M30.2M33.121M33.5M9.4M26.21M3BN3BM6S2.7D34SM3S9M2S2MSBM4B3S3D2SN5S2D51S7M2S9M26.9M12.68|.111M7S3MS5M3BMBS3M3B3S10MS3M29.M9.M27.4M4.8M.103M7.7M20.3M8.2M28.20M3BM11S2.7D34S13M2S2MS11D2SN3S5N2D7S3D39S7M2S10M25.11M4BM2BM2.B.66|.111M6S2MSM3S2M4BSBS2M3B3S2DSBS5M2S6M26.2M7.2M29.2M6.124M29.3M29.9M2.7M15S3.6D17.4D17S3D2S12M4S4B2N2D4S4D10SD40S9M3S9M26.10M6.B4.66|.111M8SM11S4M3B3SD2BMS13M27.M7.3M40.120M16BM12.M31S2.6M5.3M16S4.6D17.4D25SD4S5M2BN3BD8S4DSD48S11M3S9M26.9M3.8B2.64|.112M8SM11S4MBMB2S4MS9M39.2M2.M40.118M16BM12.M18BMBM11S.5M25S5.8D16.3D30S4M5BND3S2D4S5DS4D12ND2SD27S13M4S5M28.8M2.10B3.62|.112M8S3M11S4MS18M84.116M16BNBM31BM13.4M5.5M15S7.7D9SD39S5M4BSDBS2D7S6D7SDS3D7S7D14S17M35B2M.8M.14B2.59|.111M8S4M11S21M86.115M19N2M2N3MNBM37.M9.3M15S8.8D6S4D17S2D5S6D9S4M3S7D6S7D4S2D4S11BS4D6S23M36B2M2.6M2.M.13B.59|.111M6BM2S3M13SM3SMS12M80.3M3.7M3.M2BM.100M21N6BN2B2M63S8D3.5SD2S5DS3D14S3D4S11D6S5M4S3MBSD3S6MS2NS2D5S9B5S32M2BM35B2.6M4.16N.56|.111M9S4M11S3M2SMS11M27.2M3.5M41.4M2.M2.7M8.98M.M25NBMBNB5M20BM39S9D4S18D10S30M6BM2B2S7B2N2SD8SB3N2B6S33M2B3M17BM13B4M2.5B2.18N.55|.110M10S3M9BMS20M29.5M29B2M12.5M2.3B4M10.96M58BM40S33D7S13M3S14M5S12B2NS3D8S2B2N3B6S10B2SB5S15M2B3M17BM14B4M.5B2.74|.110M7B2MSM11B2S6M2S11M31.3M25BM19.9M14.95M58BM42S26MS8D2S5M2S8M6S9M6S5M2SM2B3SNS3D6S4B12S3BS3B2SB11MS12M3B2M32B5M.3M2.20N.53|.108M9B3M6BM3B3MS18M59B3M4B3M5BM5.9M13.96M102S24M2S14M4S6M8S7MSM11B5N2SNS2NDS7B4S2B3S2B3SB4S4B13S11M4B4M30B5M.2MB2.74|.106M11B3MBM3B3M2B2M3S6MS3M72B4M16.6M10.101M99S20M6S14M3S4M9S10M12B2N5S3DS6B5SB7SB8S2MB14S9M6B4M31B3M.3B2M2B.20B.50|.105M12BMBMB7MB3M2S5M9SM61B2M2BMB9M2.4M4.8M9.104M2.2M95S14M12S12M16S9M12B2N6SNDSNBS10B17S3MB13MS5M6B7M30B3M.3B2MB2.20N.50|.103M9B2MBM2BMBM2B3N2BNB2M2S8M39B7M15B24MB4M7BM.3MB2M2.99M5.9M96S9M15S10M18SM2S3M11B10SNS4D2S6B20S2MB14M7BM4B9M16B7M5B3M2.2B4.22B3.47|.103M8BN2B3M6B3NB2N2BM2S10M35BMB7M15B38M2.2MB3.101M12.M124S4M18S2MS2M2SM10B12NS3BS2B11NBNB12S3B14M4B5MB11M11B2M2B6MBM4B4M.2B4.23B3.46|.103M6NB2N2B3M2B5N2BN3B2M4SMS7M35B6M17B46.91M.10M12.M144S5M15B13S2B4MS2MB22S2B16MB20M10B3MB4M12.2M3.26B3.44|.4NM2.90M.5M4N4B4M4B5N5B2M8S4M14B2M21B6M4BM8.M3B47.89M6.4M14.4M141S5M22B13S3B8N2B7M4B40M10B9M5BM10.26B4.40M.B|.10N2M2.82M3.3M5NB7M3B6N3B5M24BM24B15M2.4B47.90M9.M15.4M139S5M25B20N2B7M4BM3B37M12B8M4B3M9.25B5.29B2.7B.4|.20M.74M3.3M4B10MB4NB2NBNB6M31.M12B2MB20.3B47.91M8.2M14.5M.M131S11M28B17NB5M5B4S2MB38M8B10M3BMBM3BM5.25B3NB2.27B2.B.11|.22M5.67M3.2M5B10MB6N2B7M24B2M20B22.2B49.90M9.2M11.8M130S7M4S3M24B3M7B16M4B7SB40M2B3M2B10MBM7BM5.25B3NBNB2.40|.25MNM.65M4.M5B11MB5NB9M12B2M3BM19B2M3B24.5B47.91M9.5M8.13M125S4M9S5M20B4M8B5NB6M3BM2B66M4B2M3.3M.25B3N4B2.40|.28NM2.62M4.M5B11M2B15M16B5M13B31.5B45.93M21.17M99BM24SM34B6M4B34SB39MB4M3B6M2.M2B2.3M2.25B3N2BNB4.38|.30M5.57M9NB20MBM3B6M3B7M3B8M4B38.4B46.96M17.17M12.5M5.M137B3M4B35.B51M2B2M3.34B3N2B3NB5.7B2.B.24|.33M2NMB2.B.51M9B21M4B17M2BM2B48.7B40.100M15.18M15.11M134B3M6B36NB51.M2.35B3N3B4NB2.7B2.27|.35B8.48M8BNBMB19M4B63.11B2.3B30NB4.107M10.19M13.13M141B92.36B3N4B3NB2.36|.39B2NB2.6M.39M6B11N2B7M2B7MB59.15B3.3B27N3B3.107M9.21M6.2M10.8M140B4MB86NB3.34B5N3B8.33|.40B7.4B2.36M6B2NB3NB3N4B75.16B2.4B25N6B.106M12.20M6.2M10.2M.5M140B4M2B86NB3.34B7NB7.33|.19N.22B6.2B3MB2.32M5BN5BN8B3NB24MB43.26B24N8.107M12.20M18.M2.4M5.M126BM2B98NB4.33B7NB5.34|.44B6.B3MB.31M4B3N2BNB4NBN3B2N3B63.30B24N8.108M12.22M3.M11.2M3.4M3.2M114BM8B106NB3.32B7N2B5.33|.41B2.B4N3B.B4.28B2M4B3N2B4N5B3N3B16M2B46.28B25N8.109M3.M5.17M7.4M12.4M.4M74B2M25B134NB4.33B5NB3.35|.36B18.29B2NB5NB9N2B4NB66.28B6NB2N7B6.2B2N7.114M6.16M2B2M5.2M15.7M71B5M19B145.18B4.12B4NB3.B3.30|.36B17.3B4.20B4N3B3N2B2NB2NBNB71.32B3N15B.6N6.119M2.15M3B5M20.7M70B5M15B164.2B10.8B4NB3.B2.30|.26B3.2B24.B3NB3.B.5B.5B8NBN5B2NB5NB71.33B2N15.8N4.37N4.83M.12M2B7M9B3M8.5M4.3M3.2M13BM37BM2B199.12B10.B.27|.25NB26N2B6NBNB12N12B2NB81.33N17.2N2.5N2.37N5.82M2.12M3B7MBMB10M5.M15.3M12B4M7B13M13B193NB2NBNB6.12B13.2B4.18|.29B23N3B14NB2N12B88.30N20.N2.5N.32N12.81M3.10M3B21M3.6M20.3M4B2MBM3B200N4B3NB4NB4N15B4.7B4.2B20.15|.28B24N4B6N2BNB3N4B2N10B17NBNB24.2B42.31N14.N.9N2.30N10PN4.70M.22M3B4NB17M.7M8BM11.M4B2M5B204N3BN2BNB2N3BN7BNB2NB4NBNB3.5B6.2B16NB3.13|.27B24N5B7NB2NB5N6BNB22N4B4NB20.B42.25N3.N14.9N2.N2.29N8PNP3N3.17N2.51M.22M3B4N2B16M.7M3B11M4BMB7M5B201N2BN16BN2B3NB9NB27N2BN3B7.9|.28B23N4B7N3B6N6B24NBNBN4B67.16B4.3N3.N12.6N7.2N2.27N8P7N2.17N2.50M3.22M3B2N5B15M.6M2B234N16B2N3B15N2B11.B10N6B10.2B3.|.30B25N3B15NB28N4BNB71.13NB3N.6N2.6N.5N14.28N7P6N5.95M3B3NB18M.4M2B234N5BNB4N4BN2BNB16N5B21N2B10NB3N3B|.16N7.8B27N3B6NBN4B30N3B71NB.9NB2.6N.5N4.9N15.26N8P9N4.41M.M3.50M6B20.2M2B234N3B8N9B16N8B2N2BNB22NB2NBN3B.|.16N4.18B26N3B34N3B77.B.2NB3N2B2N7.4N3.7N17.25N9P10N4.35M7NM5.49M7B19.2B232N5B7N2B2N7B17N5B2NBN7B26.2|.11N4.14B2.2B2.2B58NBNBNBNB74N9.2BN9.7N26.25N11P10N4.34M3NM5N5M3.49MBMB20.3B27.B204N2B7N2B2N6B19N2BN2B4N2B30.3|.8N7.11B38MB9NB4N3B7NBN6BN3B2NB69N13.N9.7N26.3N.22N12P9N3.33N2M3N16.48M2B20.5B22.B.B217N4B3NB26N9BNB22N2B|N.2N3.N9.8N2B128N4B13N15.N6.11N23.2N4.22N11P10N5.30N3M2N4MN12.50MB20.5B21.B.B3.3B201N5B2N2BN3B2N3B26N10B22N4|N.N18.3N2BN4B49N3B70N8B9N25.17N15.2N8.17N12P12N11.23N7MN6BN7.50M2B45.9B179N2B17N7B9N3B29N9B15NB3NBN5|N21.5NB8.B29S4B9N3B37.B31N38.N5.17N26.15N15P14N10.21N5.2M.MN3BMN4.53M2B5NB244N7B7N4B35N2BN6B4N2B5N2BN8|N18.13B2.B36SB8NB52N6B10N49.16N16PN8.14N15P22N4.93MBN4B51.2B.2B56.B133N3B6N4B42N6B4N2B5N10|N13.19B7NB4NB2N6B27NB6NB34NB3N2B4N6B10N50.7N5.4N12P4N5.17N7SN7P25N2.93MB4N4B47.4B5.3B50.3B108N2B19N3B52N3BNB2N8BN12|N9.20NB6N19B7NB9NB3N4B5N3B29N11B6NB7N2B3N37.2N11.8N8.N18.20N15P25N4.89M2.2B4NBN2B46.4B7.B37NB14.2B107N2B19NB55N8BNBN16|N6.21N60B21N25.3N3.3NB5N6.8N23.N.N9.4N2.3N21.26N14P28N10.81M2B7N4B41.7B7.6B156N3B18NB2NB50N7B7N15|N3.24N25B12N20B20N28.N24.2N20.N4.4N10.3N2.3N18.29N14P36N6.79MB7N5B36.9BNB3.5B4.5B4.2B25.B11.B36N3BN5B2N2B59N2B70N6B10N15|.32N19B12SBN17B2.4B12N24.3N43.N9.N2.6N9.3N3.N22.24N5.N9P42N4.78B9N4B30.23B5.19B12.3B11.B35N15B59N2B66N2B2N2B9.2B2N16.|.33N19B9S4B8NB2N3B3.6B.2B2.B6N8.N3.N6.6N34.4N13.N.7N2.2N37.24N15P42N2PN6.78B7NB25.50B11.5B13.B12N2B21N7BN2B128N7BN3B.2B5.B2N13.5|.35N18B7S5BNBN.3N2.24B2N.2N3.19N34.8N10.5N43.25N14P37N16.82B23.54B4.14B11N.B7N9B22NBNB132N.20B2.17|N4.35N17.47N.20N31.3N2.6N10.5N42.27N13P40N7.N6.25N2.60B17.46B8.18NB12.NB4N14B153N.37N3|N5.40N6.61N7.4N29.9N3.3N7.6N38.31N12P43NP2N10.26N.66B2.3B.47N2B8.20NB11N25B90.3B41.7BN2B.42N3|.N.106N12.N30.8N8.N5.6N34.N2.32N11P43N5P3N7.145NB4NB3N.24B3N12.N20B87.5B3.4B2.B2N2.B22.59|.108N42.6N12.N4.7N8.N22.37N6P52N10.147N2BN6.25BN8.3N3.N20B86.19NB19NB.60|.110N32.N7.4N13.N9.3N7.N20.39N7P50N4PN7.148N9.25N8.2N4.3N.N2.2N14B84.22NB2N6.70|.110N22.11N8.6N10.N10.3N21PN5.39N6P51N3PN11.147N9.25N4.4N5.5N.N16B65.5B13.20N4B3N2.72|.111N18.14N2.N5.6N9.2N12.3N7.2N13.41N4P57N13.147N9.44N21B5N2B30.B8.B8.10B5.21N.7N3B3N.73|.110N16.6N5.26N2.5N5.8N7.5N2.48N5P56N16.75N2.70N10.45N2.3N26B27.B3N.44N.8BN2.77|.128N2.N11.N4.12N4.4N6.2N26.43N5P65N10.74N.72N11.36N2.10N21B2N2BNB29.49NB3NBN7.6N2B4N2.58|.124N25.N3.5N7.N7.2N20PN5.42N4P66N12.146N14.38N2.9N19B12N2B7N9B5.43N.NB15N2.N5B2N3.58|.114N2.N20.3N9.3N13.2N.N2.4N9.N.3N11.N.23N2.12N6P65N11.155N17.47N17B8N18B5.43BN.B15N2.N.67|.114N9.N11.4N5.7N14.2N36.17N21P69N13.157N18.48N12B11N11B7.49N3.3N2.76|.117N11.2N3.7N3.7N2.4N5.N2.2N39.12N11P81N15.67N4.96N7.51N4.N.6N2BN4B2N3B2NB7N.73N2.61|.120N9.5N6.8N3.16N6.4N4.2N21.11N16P77N16.64N9.5N6.116N.13N2.11N2.9N7B3.148|.130N11.7N2.5N7.3N9.3N3.3N25.7N10PN4P77N15.N2.62N10.5N8.114N.33N3.5N4.150|.133N8.9N12.N7.4N10.N14P3N8.4N8P85N15.60N17.N7.152N12.N4.144|.136N5.9N11.2N5.3N6P2N20P4NP2N5.4N15P77N17.57N23.9N.137N20.149|.148N7.13N45.10N13P69N17.N2.56N4PN26.101N3.26N.3N14.2N6.152|.159N4.3N7P7N21PNPN15.11N8P64N23.57N33.62N3.32N3.27N18.160|.160N2.5N6P4N8.N15P12N9.3N19P60N24.68N19.37N9.3N4.3N12.60N13.164|.168N11.2N28P8NP3N22P61N18P2N10.116N14.4N23.27P3.24N11.164|.171N6.N14P8N40P5N7P48N38.131N.N6.4N3.4N3.49N3.5N5.167|.176N16P21N22.N11P4N9P35N4P3N35.138NPN2.5N4.232|.183N2.N15P22NP3N11.2N.N22P36N22.398|.195N21PN2PN14.N.24N4P40N14.402|.215N2.N3.45N6P3N2PN2P18N13.409|.284PNP3N14.417|.720|.720|.720|.720|.720|.720|.720|.720|.720|.720|.720|.720";var c3={M:{name:"Temp\xE9r\xE9"},D:{name:"D\xE9sert"},S:{name:"Steppe"},T:{name:"Tropical"},B:{name:"Bor\xE9al"},N:{name:"Toundra"},P:{name:"Polaire"}},tr=720,f1=360,p1=null;function U8(){p1=new Uint8Array(tr*f1);let n=o3.split("|");for(let t=0;t<f1;t++){let e=n[t],i=0;for(let s=0;s<e.length;){let r=e.charCodeAt(s++),a=0;for(;s<e.length&&e.charCodeAt(s)>=48&&e.charCodeAt(s)<=57;)a=a*10+(e.charCodeAt(s++)-48);a=a||1,p1.fill(r,t*tr+i,t*tr+i+a),i+=a}}}var l3=(n,t)=>p1[n*tr+(t%tr+tr)%tr];function Dh(n,t){p1||U8();let e=Math.min(f1-1,Math.max(0,Math.floor((n+90)/.5))),i=Math.floor(((t+180)%360+360)%360/.5),s=l3(e,i);if(s!==46)return String.fromCharCode(s);for(let r=1;r<=6;r++){let a={},o=null;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(l),Math.abs(c))!==r)continue;let h=e+l;if(h<0||h>=f1)continue;let f=l3(h,i+c);f!==46&&(a[f]=(a[f]||0)+1,(!o||a[f]>a[o])&&(o=f))}if(o)return String.fromCharCode(o)}return"M"}var on="#ffc95a",O8="#ff9db8",Lh="#ff9548",m1="#a9c4ff",h3="#eef1f8",De=(n,t="0 0 24 24")=>`<svg class="ic" viewBox="${t}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,Bh=(n,t,e)=>{let i=n+e*.3,s=t-e*.954,r=t+e*.954;return`<path d="M${i.toFixed(2)} ${s.toFixed(2)}A${e} ${e} 0 1 0 ${i.toFixed(2)} ${r.toFixed(2)}A${(e*.78).toFixed(2)} ${(e*.98).toFixed(2)} 0 0 1 ${i.toFixed(2)} ${s.toFixed(2)}Z" fill="${h3}" stroke="${m1}" stroke-opacity=".6" stroke-width="1"/>`},la=(n,t,e,i)=>e?`<path d="M${n} ${t+6}V${t}"/><path d="M${n-2.6} ${t+2.4}L${n} ${t-.2}L${n+2.6} ${t+2.4}" stroke="${i}"/>`:`<path d="M${n} ${t-6}V${t}"/><path d="M${n-2.6} ${t-2.4}L${n} ${t+.2}L${n+2.6} ${t-2.4}" stroke="${i}"/>`,Ro=(n,t,e,i,s=8)=>{let r="";for(let a=0;a<s;a++){let o=a/s*Math.PI*2;r+=`M${(n+Math.cos(o)*e).toFixed(2)} ${(t+Math.sin(o)*e).toFixed(2)}L${(n+Math.cos(o)*i).toFixed(2)} ${(t+Math.sin(o)*i).toFixed(2)}`}return`<path d="${r}"/>`},er={sun:De(`<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2.2" fill="${on}" stroke="none"/>${Ro(12,12,6.8,9.6)}`),sunrise:De(`<path d="M6.8 17a5.2 5.2 0 0 1 10.4 0"/><path d="M2.5 17h19" stroke="${O8}"/><path d="M4.5 20.5h15" stroke-opacity=".45"/>${la(12,3.2,!0,on)}`),sunset:De(`<path d="M6.8 17a5.2 5.2 0 0 1 10.4 0"/><path d="M2.5 17h19" stroke="${Lh}"/><path d="M4.5 20.5h15" stroke-opacity=".45"/>${la(12,9.4,!1,Lh)}`),moon:De(Bh(12,12,8.2)),moonRise:De(`${Bh(9,13,6.6)}${la(19.5,6.5,!0,m1)}`),moonSet:De(`${Bh(9,11,6.6)}${la(19.5,17.5,!1,m1)}`),sunUp:De(`<circle cx="9" cy="13" r="3.4"/><circle cx="9" cy="13" r="1.6" fill="${on}" stroke="none"/>${Ro(9,13,5.4,7.4)}${la(20,6.5,!0,on)}`),sunDown:De(`<circle cx="9" cy="11" r="3.4"/><circle cx="9" cy="11" r="1.6" fill="${on}" stroke="none"/>${Ro(9,11,5.4,7.4)}${la(20,17.5,!1,Lh)}`),finger:De(`<path d="M10 21.5l-3.6-4.3a1.6 1.6 0 0 1 2.4-2.1l1.2 1.3V8.2a1.6 1.6 0 0 1 3.2 0v5.3l3.8.7a2 2 0 0 1 1.6 2.3l-.8 5"/><path d="M3 5.5h4.5M5 3.5l-2 2 2 2" stroke="${on}"/><path d="M16.5 5.5H21M19 3.5l2 2-2 2" stroke="${on}"/>`),close:De('<path d="M7 7l10 10M17 7L7 17" stroke-width="2.2"/>'),chevL:De('<path d="M14.5 5.5L8 12l6.5 6.5" stroke-width="2.4"/>'),chevR:De('<path d="M9.5 5.5L16 12l-6.5 6.5" stroke-width="2.4"/>'),more:De('<path d="M9.5 6l6 6-6 6" stroke-width="2.2"/>'),cloud:De(`<path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A5.6 5.6 0 0 0 7.4 9.3 4.6 4.6 0 0 0 7 18.5z"/><path d="M8 18.5h9" stroke="${on}" stroke-opacity=".9"/><circle cx="18.5" cy="5" r="1.6" fill="${on}" stroke="none"/>`),system:De(`<circle cx="12" cy="12" r="2.6" fill="${on}" stroke="none"/><circle cx="12" cy="12" r="5.6" stroke-opacity=".7" stroke-width="1.4"/><circle cx="12" cy="12" r="9.4" stroke-opacity=".7" stroke-width="1.4"/><circle cx="17.6" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="5.4" cy="5.4" r="2" fill="#7fb0ff" stroke="none"/>`),plus:De('<path d="M12 5.5v13M5.5 12h13" stroke-width="2.3"/>'),gear:De(`<path d="M10.3 3.2h3.4l.5 2.3 1.6.9 2.2-.8 1.7 2.9-1.7 1.6v1.8l1.7 1.6-1.7 2.9-2.2-.8-1.6.9-.5 2.3h-3.4l-.5-2.3-1.6-.9-2.2.8-1.7-2.9 1.7-1.6v-1.8L4.1 8.5l1.7-2.9 2.2.8 1.6-.9z"/><circle cx="12" cy="12" r="2.6" fill="${on}" stroke="none"/>`),down:De('<path d="M12 4v15M6.5 13.5L12 19l5.5-5.5" stroke-width="2.2"/>'),clear:De(`<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2.2" fill="${on}" stroke="none"/>${Ro(12,12,6.8,9.6)}`),phone:De(`<rect x="7.5" y="3" width="9" height="18" rx="2.2"/><path d="M10.8 18.2h2.4"/><path d="M3.2 9.5a9 9 0 0 1 2.2-4.6M20.8 14.5a9 9 0 0 1-2.2 4.6" stroke="${on}"/><path d="M5.6 3.6l-.2 1.6 1.6.2M18.4 20.4l.2-1.6-1.6-.2" stroke="${on}"/>`),calendar:De(`<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.8h17M8 3v4M16 3v4"/><rect x="13.2" y="13" width="3.6" height="3.6" rx=".8" fill="${on}" stroke="none"/>`),menu:De('<path d="M4.5 7h15M4.5 12h15M4.5 17h15" stroke-width="2.1"/>'),sunoff:De(`<circle cx="12" cy="12" r="4.2" stroke-opacity=".6"/>${Ro(12,12,6.8,9.6).replace("<path",'<path stroke-opacity=".5"')}<path d="M4 4l16 16" stroke="${on}" stroke-width="2"/>`),weather:De(`<circle cx="9" cy="8.5" r="3.2" fill="${on}" stroke="none"/><path d="M8.5 17.5h8a3.3 3.3 0 0 0 .4-6.57A4.6 4.6 0 0 0 8.6 10a3.8 3.8 0 0 0-.1 7.5z" fill="#1b2236" fill-opacity=".6"/><path d="M10 20.3l-.6 1.4M13.5 20.3l-.6 1.4" stroke="#7fb0ff"/>`),sat:De(`<rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1" transform="rotate(45 12 12)" fill="${on}" stroke="none"/><path d="M8.2 8.2L4.6 4.6M15.8 15.8l3.6 3.6"/><rect x="1.6" y="5.6" width="6" height="3" rx=".6" transform="rotate(-45 4.6 7.1)"/><rect x="16.4" y="15.4" width="6" height="3" rx=".6" transform="rotate(-45 19.4 16.9)"/><path d="M16 4.5a3.5 3.5 0 0 1 3.5 3.5M16 1.8A6.2 6.2 0 0 1 22.2 8" stroke-opacity=".6"/>`),pass:De(`<path d="M3 19C5 10 9 6.5 12 6.5S19 10 21 19" stroke-dasharray="2 2.6" stroke-opacity=".7"/><circle cx="16.3" cy="9" r="2.1" fill="${on}" stroke="none"/><path d="M2.5 19.5h19" stroke-opacity=".5"/>`)};function Kn(n){let t=(n%360+360)%360,e=10,i=12,s=Math.abs(Math.cos(t*Math.PI/180))*e,r=t<=180,a=r?t<90:t>270,o;r?o=`M${i} ${i-e}A${e} ${e} 0 0 1 ${i} ${i+e}A${s.toFixed(2)} ${e} 0 0 ${a?0:1} ${i} ${i-e}Z`:o=`M${i} ${i-e}A${e} ${e} 0 0 0 ${i} ${i+e}A${s.toFixed(2)} ${e} 0 0 ${a?1:0} ${i} ${i-e}Z`;let l=t>2&&t<358?`<path d="${o}" fill="${h3}"/>`:"";return`<svg class="ic moonph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2c3346" stroke="${m1}" stroke-opacity=".45" stroke-width="1"/>${l}<circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/></svg>`}function u3(n=document){n.querySelectorAll("[data-ic]").forEach(t=>{er[t.dataset.ic]&&(t.innerHTML=er[t.dataset.ic])})}var dn=Math.PI/180,No=180/Math.PI,gi=n=>(n%360+360)%360,z8=29.530588853,Fh=1495978707e-1,f3=1737.4,Ih=6378.14,k8=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0]],H8=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],p3=69.2*1e3;function g1(n){let t=(ra(n+p3)-2451545)/36525,e=gi(218.3164477+481267.88123421*t-.0015786*t*t),i=gi(297.8501921+445267.1114034*t-.0018819*t*t)*dn,s=gi(357.5291092+35999.0502909*t)*dn,r=gi(134.9633964+477198.8675055*t+.0087414*t*t)*dn,a=gi(93.272095+483202.0175233*t-.0036539*t*t)*dn,o=1-.002516*t,l=(119.75+131.849*t)*dn,c=(53.09+479264.29*t)*dn,h=(313.45+481266.484*t)*dn,f=0,u=0,d=0;for(let[M,g,p,v,S,_]of k8){let y=M*i+g*s+p*r+v*a,T=g===0?1:Math.abs(g)===1?o:o*o;f+=S*T*Math.sin(y),u+=_*T*Math.cos(y)}for(let[M,g,p,v,S]of H8){let _=g===0?1:Math.abs(g)===1?o:o*o;d+=S*_*Math.sin(M*i+g*s+p*r+v*a)}let m=e*dn;return f+=3958*Math.sin(l)+1962*Math.sin(m-a)+318*Math.sin(c),d+=-2235*Math.sin(m)+382*Math.sin(h)+175*Math.sin(l-a)+175*Math.sin(l+a)+127*Math.sin(m-r)-115*Math.sin(m+r),{lon:gi(e+f/1e6),lat:d/1e6,dist:385000.56+u/1e3,T:t}}function m3(n){let t=(ra(n+p3)-2451545)/36525,e=280.46646+t*(36000.76983+t*3032e-7),i=(357.52911+t*(35999.05029-1537e-7*t))*dn,s=Math.sin(i)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*i)*(.019993-101e-6*t)+Math.sin(3*i)*289e-6,r=(125.04-1934.136*t)*dn;return gi(e+s-.00569-.00478*Math.sin(r))}function g3(n){return(23.4392911-.0130042*n)*dn}function ca(n,t,e){let i=g1(n),s=g3(i.T),r=i.lon*dn,a=i.lat*dn,o=i.dist*Math.cos(a)*Math.cos(r),l=i.dist*(Math.cos(a)*Math.sin(r)*Math.cos(s)-Math.sin(a)*Math.sin(s)),c=i.dist*(Math.cos(a)*Math.sin(r)*Math.sin(s)+Math.sin(a)*Math.cos(s)),h=aa(n,e),f=t*dn,u=h*dn,d=Ih*Math.cos(f)*Math.cos(u),m=Ih*Math.cos(f)*Math.sin(u),M=Ih*Math.sin(f),g=o-d,p=l-m,v=c-M,S=Math.hypot(g,p,v),_=gi(Math.atan2(p,g)*No),y=Math.asin(v/S)*No,T=es(_,y,h,t),x=m3(n),b=gi(i.lon-x),N=Math.cos(a)*Math.cos((i.lon-x)*dn),w=Math.acos(Math.max(-1,Math.min(1,N))),P=Math.atan2(Fh*Math.sin(w),i.dist-Fh*Math.cos(w))*No,L=(1+Math.cos(P*dn))/2;return{alt:T.alt+wo(T.alt),geoAlt:T.alt,az:T.az,ra:_,dec:y,dist:S,lst:h,elong:b,phaseAngle:P,illum:L,age:b/360*z8,waxing:b<180,semi:Math.asin(f3/S)*No}}function M3(n,t,e){let i=(ra(n)-2451545)/36525;return es(270,90-g3(i)*No,aa(n,e),t)}function v3(n){let t=Math.min(Math.abs(n),179);return Math.pow(10,-.4*(.026*t+4e-9*t*t*t*t))}var d3=(()=>{let t=[],e=0;for(let i=0;i<=90;i++){let s=i*2*dn,r=Math.sin(s),a=Math.cos(s),o=0;for(let l=0;l<64;l++)for(let c=0;c<64;c++){let h=(l+.5)/64*2-1,f=(c+.5)/64*2-1,u=h*h+f*f;if(u>=1)continue;let d=Math.sqrt(1-u),m=h*r+d*a;m>0&&(o+=2*m/(m+d)*d)}i===0&&(e=o),t.push(o/e)}return t})();function M1(n){let t=Math.min(178,Math.abs(n))/2,e=Math.floor(t),i=t-e,s=d3[e]*(1-i)+d3[Math.min(90,e+1)]*i;return v3(n)/Math.max(s,1e-4)}function x3(n,t){let e=f3/t;return .12*e*e*v3(n)}var S3=[1.06,1,.9];function _3(n,t,e,i){let s=i/Fh,r=[t[0]-n[0]*s,t[1]-n[1]*s,t[2]-n[2]*s],a=Math.hypot(...r);r=r.map(M=>M/a);let o=[0,1,0];Math.abs(n[1])>.995&&(o=[0,0,-1]);let l=[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]],c=Math.hypot(...l);l=l.map(M=>M/c);let h=[l[1]*n[2]-l[2]*n[1],l[2]*n[0]-l[0]*n[2],l[0]*n[1]-l[1]*n[0]],f=(M,g)=>M[0]*g[0]+M[1]*g[1]+M[2]*g[2],u=[f(r,l),f(r,h),-f(r,n)],d=f(e,l),m=f(e,h);return{right:l,upv:h,light:u,rotN:Math.atan2(-d,m)}}function Uh(n,t,e,i){let a=new Float32Array(145),o=new Float32Array(145),l=p=>ca(Jn(n,t,e,p,i.tz,i.offset),i.lat,i.lon),c=-90,h=0;for(let p=0;p<145;p++){let v=l(p*10);a[p]=v.alt,o[p]=v.az,v.alt>c&&(c=v.alt,h=p*10)}let f=-.27,u=null,d=null,m=null,M=null;for(let p=1;p<145;p++){let v=a[p-1]-f,S=a[p]-f;if(v<0==S<0)continue;let _=(p-1)*10,y=p*10,T=v;for(let b=0;b<7;b++){let N=(_+y)/2,w=l(N).alt-f;w<0==T<0?(_=N,T=w):y=N}let x=(_+y)/2;S>=0&&u==null&&(u=x,m=l(x).az),S<0&&d==null&&(d=x,M=l(x).az)}let g=h>0&&h<1440;if(g){let p=Math.max(0,h-10),v=Math.min(1440,h+10);for(let S=0;S<12;S++){let _=p+(v-p)/3,y=v-(v-p)/3;l(_).alt<l(y).alt?p=_:v=y}h=(p+v)/2,c=l(h).alt}return g||(h=null),{alts:a,azs:o,step:10,rise:u,set:d,riseAz:m,setAz:M,maxAlt:c,maxMin:h,alwaysUp:u==null&&d==null&&a[0]>f,neverUp:u==null&&d==null&&a[0]<=f}}var G8=n=>gi(g1(n).lon-m3(n));function is(n,t,e=1){let i=o=>(G8(o)-t+540)%360-180,s=216e5*e,r=n,a=i(r);for(let o=0;o<140;o++){let l=r+s,c=i(l),h=e>0?r:l,f=e>0?l:r,u=e>0?a:c,d=e>0?c:a;if(u<0&&d>=0&&d-u<90){let m=h,M=f;for(let g=0;g<30;g++){let p=(m+M)/2;i(p)<0?m=p:M=p}return(m+M)/2}r=l,a=c}return null}function y3(n){let t=is(n+6e4,0,-1),e=is(n,0,1),i=is(t,90,1),s=is(t,180,1),r=is(t,270,1);return{start:t,end:e,q1:i,full:s,q3:r}}function v1(n){let t=gi(n);return t<6||t>=354?"Nouvelle Lune":t<84?"Premier croissant":t<96?"Premier quartier":t<174?"Gibbeuse croissante":t<186?"Pleine Lune":t<264?"Gibbeuse d\xE9croissante":t<276?"Dernier quartier":"Dernier croissant"}function T3(n,t){let e={ready:!1,w:0,h:0,data:null},i=new Image;return i.onload=()=>{let s=document.createElement("canvas");s.width=i.width,s.height=i.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0);let a=r.getImageData(0,0,s.width,s.height).data,o=new Float32Array(s.width*s.height);for(let l=0;l<o.length;l++)o[l]=a[l*4]/255/.59;Object.assign(e,{ready:!0,w:s.width,h:s.height,data:o}),t&&t()},i.src=n,e}function Oh(n,t,e,i){if(!i.ready)return;let s=Math.min(3,window.devicePixelRatio||1),r=n.clientWidth||n.width,a=Math.max(8,Math.round(r*s));n.width!==a&&(n.width=a,n.height=a);let o=n.getContext("2d"),l=o.createImageData(a,a),c=l.data,[h,f,u]=t.light,d=Math.cos(t.rotN),m=Math.sin(t.rotN),M=M1(e),g=.78/Math.min(1.25,M*(1+.5*Math.sin(e*Math.PI/180))),p=.035*Math.pow((1-Math.cos(e*Math.PI/180))/2,1.5),v=a/2-.5;for(let S=0;S<a;S++)for(let _=0;_<a;_++){let y=(_+.5-a/2)/v,T=-(S+.5-a/2)/v,x=y*y+T*T,b=Math.sqrt(x),N=Math.min(1,Math.max(0,(1-b)*v+.5));if(N<=0)continue;let w=Math.sqrt(Math.max(0,1-Math.min(x,.9999))),P=d*y+m*T,L=-m*y+d*T,H=Math.asin(Math.max(-1,Math.min(1,L))),W=.5+Math.atan2(P,w)/(2*Math.PI),k=.5-H/Math.PI,G=Math.min(i.w-1,Math.max(0,Math.floor(W*i.w))),j=Math.min(i.h-1,Math.max(0,Math.floor(k*i.h))),$=i.data[j*i.w+G],tt=y*h+T*f+w*u,rt=tt>0?2*tt/(tt+w):0,q=$*(rt*M*g+p);q=1-Math.exp(-q*1.6);let Y=(S*a+_)*4,z=Math.pow(q,1/2.2);c[Y]=Math.min(255,z*255*1.02),c[Y+1]=Math.min(255,z*255),c[Y+2]=Math.min(255,z*255*.94),c[Y+3]=Math.round(N*255*Math.max(.35,Math.min(1,.35+z*4)))}o.putImageData(l,0,0)}var me=(n,t,e,i,s)=>({name:n,detail:t,lat:e,lon:i,tz:s}),b3=[me("Paris","\xCEle-de-France, France",48.8566,2.3522,"Europe/Paris"),me("Lyon","Auvergne-Rh\xF4ne-Alpes, France",45.764,4.8357,"Europe/Paris"),me("Marseille","Provence-Alpes-C\xF4te d'Azur, France",43.2965,5.3698,"Europe/Paris"),me("Toulouse","Occitanie, France",43.6047,1.4442,"Europe/Paris"),me("Bordeaux","Nouvelle-Aquitaine, France",44.8378,-.5792,"Europe/Paris"),me("Lille","Hauts-de-France, France",50.6292,3.0573,"Europe/Paris"),me("Nice","Provence-Alpes-C\xF4te d'Azur, France",43.7102,7.262,"Europe/Paris"),me("Nantes","Pays de la Loire, France",47.2184,-1.5536,"Europe/Paris"),me("Strasbourg","Grand Est, France",48.5734,7.7521,"Europe/Paris"),me("Brest","Bretagne, France",48.3904,-4.4861,"Europe/Paris"),me("Montpellier","Occitanie, France",43.6108,3.8767,"Europe/Paris"),me("Ajaccio","Corse, France",41.9192,8.7386,"Europe/Paris"),me("Bruxelles","Belgique",50.8503,4.3517,"Europe/Brussels"),me("Gen\xE8ve","Suisse",46.2044,6.1432,"Europe/Zurich"),me("Montr\xE9al","Qu\xE9bec, Canada",45.5019,-73.5674,"America/Toronto"),me("Londres","Royaume-Uni",51.5074,-.1278,"Europe/London"),me("Madrid","Espagne",40.4168,-3.7038,"Europe/Madrid"),me("Rome","Italie",41.9028,12.4964,"Europe/Rome"),me("Reykjavik","Islande",64.1466,-21.9426,"Atlantic/Reykjavik"),me("Troms\xF8","Norv\xE8ge",69.6492,18.9553,"Europe/Oslo"),me("New York","\xC9tats-Unis",40.7128,-74.006,"America/New_York"),me("Los Angeles","\xC9tats-Unis",34.0522,-118.2437,"America/Los_Angeles"),me("Dakar","S\xE9n\xE9gal",14.7167,-17.4677,"Africa/Dakar"),me("Le Caire","\xC9gypte",30.0444,31.2357,"Africa/Cairo"),me("Le Cap","Afrique du Sud",-33.9249,18.4241,"Africa/Johannesburg"),me("Duba\xEF","\xC9mirats arabes unis",25.2048,55.2708,"Asia/Dubai"),me("Tokyo","Japon",35.6762,139.6503,"Asia/Tokyo"),me("Singapour","Singapour",1.3521,103.8198,"Asia/Singapore"),me("Sydney","Australie",-33.8688,151.2093,"Australia/Sydney"),me("Rio de Janeiro","Br\xE9sil",-22.9068,-43.1729,"America/Sao_Paulo"),me("Quito","\xC9quateur",-.1807,-78.4678,"America/Guayaquil"),me("Ushua\xEFa","Argentine",-54.8019,-68.303,"America/Argentina/Ushuaia"),me("Saint-Denis","La R\xE9union, France",-20.8823,55.4504,"Indian/Reunion"),me("Fort-de-France","Martinique, France",14.6161,-61.0588,"America/Martinique"),me("Papeete","Polyn\xE9sie fran\xE7aise",-17.5516,-149.5585,"Pacific/Tahiti"),me("Noum\xE9a","Nouvelle-Cal\xE9donie, France",-22.2758,166.458,"Pacific/Noumea")];var Co=Math.PI/180,zh=180/Math.PI,E3=n=>(n%360+360)%360,V8={mercury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],venus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],earth:[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],jupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],uranus:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589],neptune:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]},bs=[{id:"mercury",name:"Mercure",color:"#b8b1a6",size:3.2,eye:!0},{id:"venus",name:"V\xE9nus",color:"#f1d9a6",size:4.6,eye:!0},{id:"earth",name:"Terre",color:"#4f93f0",size:4.8},{id:"mars",name:"Mars",color:"#d96a45",size:4,eye:!0},{id:"jupiter",name:"Jupiter",color:"#dcc29b",size:8.2,eye:!0},{id:"saturn",name:"Saturne",color:"#e6d197",size:7,eye:!0},{id:"uranus",name:"Uranus",color:"#9fdfe6",size:5.6},{id:"neptune",name:"Neptune",color:"#6688ee",size:5.6}];function Ts(n,t){let e=(t/864e5+24405875e-1-2451545)/36525,i=V8[n],s=i[0]+i[6]*e,r=i[1]+i[7]*e,a=(i[2]+i[8]*e)*Co,o=i[3]+i[9]*e,l=i[4]+i[10]*e,c=i[5]+i[11]*e,h=(l-c)*Co,f=c*Co,u=E3(o-l)*Co,d=u+r*Math.sin(u);for(let T=0;T<6;T++)d-=(d-r*Math.sin(d)-u)/(1-r*Math.cos(d));let m=s*(Math.cos(d)-r),M=s*Math.sqrt(1-r*r)*Math.sin(d),g=Math.cos(h),p=Math.sin(h),v=Math.cos(f),S=Math.sin(f),_=Math.cos(a),y=Math.sin(a);return{x:(g*v-p*S*_)*m+(-p*v-g*S*_)*M,y:(g*S+p*v*_)*m+(-p*S+g*v*_)*M,z:p*y*m+g*y*M}}var x1=23.43928*Co;function w3(n,t,e){let i=e||Ts("earth",t),s=Ts(n,t),r=s.x-i.x,a=s.y-i.y,o=s.z-i.z,l=a*Math.cos(x1)-o*Math.sin(x1),c=a*Math.sin(x1)+o*Math.cos(x1),h=Math.hypot(r,l,c);return{ra:E3(Math.atan2(l,r)*zh),dec:Math.asin(c/h)*zh,dist:h}}function A3(n,t,e,i){let s=Math.round(i.lon/15)*60,r=Jn(n,t,e,720,i.tz,s),a=10,o=1440/a,l=[],c=bs.filter(d=>d.eye).map(d=>({...d,hits:[]}));for(let d=0;d<=o;d++){let m=r+d*a*6e4;if(oa(m,i.lat,i.lon).alt>-6)continue;l.push(d);let g=aa(m,i.lon),p=Ts("earth",m);for(let v of c){let S=w3(v.id,m,p),_=es(S.ra,S.dec,g,i.lat);_.alt>5&&v.hits.push({i:d,alt:_.alt,az:_.az,t:m})}}if(!l.length)return{noNight:!0,list:[]};let h=d=>i.tz?Zn(i.tz,d):s,f=d=>{let m=Math.round(((d/6e4+h(d))%1440+1440)%1440);return String(Math.floor(m/60)).padStart(2,"0")+"h"+String(m%60).padStart(2,"0")},u=[];for(let d of c){if(!d.hits.length)continue;let m=d.hits[0],M=d.hits[d.hits.length-1],g=d.hits.length/l.length,p=l[0],v=Math.max(1,l[l.length-1]-p),S=(m.i-p)/v,_=(M.i-p)/v,y;g>.8?y="toute la nuit":_<.35?y="le soir":S>.65?y="le matin":S<.1?y="en d\xE9but de nuit":_>.9?y="en fin de nuit":y="au c\u0153ur de la nuit";let T=d.hits.reduce((x,b)=>b.alt>x.alt?b:x);u.push({id:d.id,name:d.name,color:d.color,when:y,az:T.az,from:f(m.t),to:f(M.t),single:m===M,alt:T.alt})}return{noNight:!1,list:u}}var W8={mercury:n=>-.42+.038*n-273e-6*n*n+2e-6*n*n*n,venus:n=>-4.4+9e-4*n+239e-6*n*n-65e-8*n*n*n,mars:n=>-1.52+.016*n,jupiter:n=>-9.4+.005*n,saturn:()=>-8.88},q8={mercury:.93,venus:.82,mars:1.36,jupiter:.83,saturn:1.04};function R3(n){let t=Ts("earth",n);return bs.filter(e=>e.eye).map(e=>{let i=Ts(e.id,n),s=w3(e.id,n,t),r=Math.hypot(i.x,i.y,i.z),a=s.dist,o=Math.hypot(t.x,t.y,t.z),l=Math.acos(Math.max(-1,Math.min(1,(r*r+a*a-o*o)/(2*r*a))))*zh;return{id:e.id,name:e.name,ra:s.ra,dec:s.dec,mag:W8[e.id](l)+5*Math.log10(r*a),bv:q8[e.id]}})}var N3=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],S1=864e5,_1=[{label:"1 sem./s",d:7},{label:"1 mois/s",d:30.44},{label:"6 mois/s",d:182.6},{label:"2 ans/s",d:730.5}];function C3({getPlace:n,onExit:t}){let e=q=>document.querySelector(q),i=e("#sysView"),s=e("#sysCanvas"),r=s.getContext("2d"),a=e("#sysTop"),o=e("#sysPanel"),l=e("#sysTrack"),c=e("#sysThumb"),h=e("#sysTrackBg"),f=h.getContext("2d"),u=new Date().getFullYear(),d=Date.UTC(u-6,0,1),m=Date.UTC(u+6,0,1),M={on:!1,t:Date.now(),playing:!1,speed:1,dirty:!0,visKey:"",visT:0,W:0,H:0,dpr:1,bg:null,visible:new Set},g=q=>{let Y=n();return Y.tz?Zn(Y.tz,q):Math.round(Y.lon/15)*60},p=q=>{let Y=new Date(q+g(q)*6e4);return{y:Y.getUTCFullYear(),m:Y.getUTCMonth()+1,d:Y.getUTCDate()}};function v(){let q=l.clientWidth,Y=l.clientHeight;if(!q||!Y)return;let z=Math.min(3,window.devicePixelRatio||1);h.width=Math.round(q*z),h.height=Math.round(Y*z),f.setTransform(z,0,0,z,0,0);let V=f.createLinearGradient(0,0,q,0);V.addColorStop(0,"#0a1030"),V.addColorStop(.35,"#17123d"),V.addColorStop(.6,"#0d1838"),V.addColorStop(1,"#1a0f33"),f.fillStyle=V,f.fillRect(0,0,q,Y);let Z=11,ct=()=>(Z=Z*16807%2147483647)/2147483647;for(let yt=0;yt<5;yt++){let Bt=ct()*q,Tt=ct()*Y,Wt=20+ct()*40,$t=f.createRadialGradient(Bt,Tt,0,Bt,Tt,Wt),Xt=yt%2?"120,80,200":"60,110,210";$t.addColorStop(0,`rgba(${Xt},.28)`),$t.addColorStop(1,`rgba(${Xt},0)`),f.fillStyle=$t,f.fillRect(0,0,q,Y)}let Q=Math.round(q*.9);for(let yt=0;yt<Q;yt++){let Bt=ct()*q,Tt=ct()*Y,Wt=ct()<.06;f.fillStyle=`rgba(255,255,255,${(Wt?.75:.25)+ct()*.35})`,f.beginPath(),f.arc(Bt,Tt,Wt?.9+ct()*.5:.35+ct()*.35,0,7),f.fill()}for(let yt=u-6;yt<=u+6;yt++){let Bt=(Date.UTC(yt,0,1)-d)/(m-d)*q;f.fillStyle="rgba(255,255,255,.18)",f.fillRect(Bt-.5,0,1,yt%2?Y*.25:Y*.45)}let vt=(Date.now()-d)/(m-d)*q;f.fillStyle="#ffd27a",f.fillRect(vt-1,0,2,Y);let Nt=e("#sysTicks"),At="";for(let yt=u-4;yt<=u+4;yt+=2){let Bt=(Date.UTC(yt,0,1)-d)/(m-d);At+=`<span style="left:${(Bt*100).toFixed(2)}%">${yt}</span>`}Nt.innerHTML=At}function S(){let q=(M.t-d)/(m-d);c.style.left=(Math.max(0,Math.min(1,q))*100).toFixed(3)+"%"}let _=q=>{M.t=Math.max(d,Math.min(m,q)),M.dirty=!0};{let q=null,Y=V=>{let Z=l.getBoundingClientRect();return d+Math.max(0,Math.min(1,(V.clientX-Z.left)/Z.width))*(m-d)};l.addEventListener("pointerdown",V=>{q=V.pointerId;try{l.setPointerCapture(V.pointerId)}catch{}c.classList.add("drag"),_(Y(V))}),l.addEventListener("pointermove",V=>{q===V.pointerId&&_(Y(V))});let z=V=>{q===V.pointerId&&(q=null,c.classList.remove("drag"),M.visT=0,M.dirty=!0)};l.addEventListener("pointerup",z),l.addEventListener("pointercancel",z)}let y=e("#sysPlay"),T=e("#sysSpeed");function x(q){M.playing=q,y.classList.toggle("playing",q),y.setAttribute("aria-label",q?"Pause":"Lecture"),q||(M.visT=0,M.dirty=!0)}y.onclick=()=>{b.hidden||k(),!M.playing&&M.t>=m-S1&&_(d),x(!M.playing)},T.onclick=()=>{M.speed=(M.speed+1)%_1.length,T.textContent=_1[M.speed].label},T.textContent=_1[M.speed].label;let b=e("#sysCal"),N={y:u,m:1},w=u-6,P=u+5,L=["L","M","M","J","V","S","D"],H=["Janv.","F\xE9vr.","Mars","Avr.","Mai","Juin","Juil.","Ao\xFBt","Sept.","Oct.","Nov.","D\xE9c."];function D(){let q=p(M.t),Y=p(Date.now());e("#calYear").textContent=N.y,e("#calPrevY").disabled=N.y<=w,e("#calNextY").disabled=N.y>=P,e("#calMonths").innerHTML=H.map((ct,Q)=>`<button data-m="${Q+1}" class="${Q+1===N.m?"on":""}">${ct}</button>`).join("");let z=(new Date(Date.UTC(N.y,N.m-1,1)).getUTCDay()+6)%7,V=new Date(Date.UTC(N.y,N.m,0)).getUTCDate(),Z=L.map(ct=>`<span>${ct}</span>`).join("")+"<span></span>".repeat(z);for(let ct=1;ct<=V;ct++){let Q=q.y===N.y&&q.m===N.m&&q.d===ct,vt=Y.y===N.y&&Y.m===N.m&&Y.d===ct;Z+=`<button data-d="${ct}" class="${Q?"on":""}${vt?" today":""}">${ct}</button>`}e("#calDays").innerHTML=Z}function W(){x(!1);let q=p(M.t);N.y=Math.max(w,Math.min(P,q.y)),N.m=q.m,D(),innerWidth<=innerHeight?b.style.bottom=innerHeight-o.offsetTop+10+"px":b.style.bottom="",b.hidden=!1,requestAnimationFrame(()=>b.classList.add("show"))}function k(){b.classList.remove("show"),setTimeout(()=>{b.classList.contains("show")||(b.hidden=!0)},220)}let G=(q,Y,z)=>{let V=Date.UTC(q,Y-1,z,12);_(V-g(V)*6e4)};e("#sysDate").onclick=()=>b.hidden||!b.classList.contains("show")?W():k(),e("#calClose").onclick=k,e("#calPrevY").onclick=()=>{N.y>w&&(N.y--,D())},e("#calNextY").onclick=()=>{N.y<P&&(N.y++,D())},e("#calMonths").onclick=q=>{let Y=q.target.closest("button");Y&&(N.m=+Y.dataset.m,D())},e("#calDays").onclick=q=>{let Y=q.target.closest("button");Y&&(G(N.y,N.m,+Y.dataset.d),D(),setTimeout(k,120))},e("#calToday").onclick=()=>{_(Date.now()),k()},e("#sysClose").onclick=()=>t();for(let[q,Y]of[["#sysPrev",-1],["#sysNext",1]]){let z=e(q),V=0,Z=0,ct=()=>_(M.t+Y*S1),Q=()=>{clearTimeout(V),V=0,z.classList.remove("hold")},vt=()=>{ct();let Nt=performance.now()-Z;V=setTimeout(vt,Nt>2500?45:Nt>1200?90:160)};z.addEventListener("pointerdown",Nt=>{Nt.preventDefault();try{z.setPointerCapture(Nt.pointerId)}catch{}x(!1),Q(),z.classList.add("hold"),Z=performance.now(),ct(),V=setTimeout(vt,450)}),z.addEventListener("pointerup",Q),z.addEventListener("pointercancel",Q),z.addEventListener("contextmenu",Nt=>Nt.preventDefault())}function j(q){let Y=p(M.t),z=n(),V=Y.y+"-"+Y.m+"-"+Y.d+"|"+z.lat+","+z.lon,Z=performance.now();if(V===M.visKey||!q&&Z-M.visT<180)return;M.visKey=V,M.visT=Z;let ct=A3(Y.y,Y.m,Y.d,z);M.visible=new Set(ct.list.map(vt=>vt.id)),e("#sysWhere").textContent=`\xE0 l\u2019\u0153il nu, la nuit du ${Y.d} ${N3[Y.m-1]} ${Y.y} \xB7 ${z.name||"lieu choisi"}`;let Q=e("#sysList");ct.noNight?Q.innerHTML='<li class="none">Pas de nuit noire ce jour-l\xE0 \xE0 cet endroit</li>':ct.list.length?Q.innerHTML=ct.list.map(vt=>`<li><i style="background:${vt.color}"></i><b>${vt.name}</b><span>${vt.when} \xB7 ${Qs(vt.az).toLowerCase()}</span><em>${vt.single?"vers "+vt.from:vt.from+"\u2013"+vt.to}</em></li>`).join(""):Q.innerHTML='<li class="none">Aucune plan\xE8te visible cette nuit-l\xE0</li>'}function $(){let q=window.innerWidth,Y=window.innerHeight,z=Math.min(3,window.devicePixelRatio||1);if(q===M.W&&Y===M.H&&z===M.dpr)return;M.W=q,M.H=Y,M.dpr=z,s.width=Math.round(q*z),s.height=Math.round(Y*z);let V=document.createElement("canvas");V.width=s.width,V.height=s.height;let Z=V.getContext("2d");Z.setTransform(z,0,0,z,0,0),Z.fillStyle="#03050b",Z.fillRect(0,0,q,Y);let ct=7,Q=()=>(ct=ct*16807%2147483647)/2147483647,vt=Math.round(q*Y/900);for(let Tt=0;Tt<vt;Tt++)Z.fillStyle=`rgba(255,255,255,${.12+Q()*.45})`,Z.beginPath(),Z.arc(Q()*q,Q()*Y,.25+Q()*.7,0,7),Z.fill();M.bg=V,v();let Nt=e("#sysList"),At=Nt.innerHTML;Nt.innerHTML="<li><i></i><b>Saturne</b><span>x</span><em>00h00</em></li>".repeat(5);let yt=a.getBoundingClientRect(),Bt=o.getBoundingClientRect();if(Nt.innerHTML=At,Bt.right<q*.6&&yt.right<q*.6){let Tt=Math.max(yt.right,Bt.right);M.lay={cx:(Tt+q)/2,cy:Y/2,rMax:Math.max(60,Math.min((q-Tt)/2-22,Y/2-14))}}else M.lay={cx:q/2,cy:(yt.bottom+Bt.top)/2,rMax:Math.max(60,Math.min(q/2-22,(Bt.top-yt.bottom)/2-14))};M.dirty=!0}let tt=(q,Y)=>{let z=parseInt(q.slice(1),16),V=Z=>Math.round(Math.min(255,Y>=0?Z+(255-Z)*Y:Z*(1+Y)));return`rgb(${V(z>>16)},${V(z>>8&255)},${V(z&255)})`};function rt(){let{W:q,H:Y,dpr:z}=M;r.setTransform(1,0,0,1,0,0),r.drawImage(M.bg,0,0),r.setTransform(z,0,0,z,0,0);let{cx:V,cy:Z,rMax:ct}=M.lay,Q=Math.min(1.25,ct/170),vt=9*Q,Nt=vt+15*Q,At=Lt=>Nt+Lt*(ct-Nt)/(bs.length-1),yt=Lt=>Math.atan2(Lt.y,Lt.x),Bt=(Lt,zt)=>[V+At(Lt)*Math.cos(zt),Z-At(Lt)*Math.sin(zt)];r.lineWidth=1,bs.forEach((Lt,zt)=>{r.strokeStyle=Lt.id==="earth"?"rgba(110,160,255,.28)":"rgba(160,180,230,.15)",r.beginPath(),r.arc(V,Z,At(zt),0,7),r.stroke()});let Tt=bs.map(Lt=>Ts(Lt.id,M.t));bs.forEach((Lt,zt)=>{let qt=365.25*Math.pow(Math.hypot(Tt[zt].x,Tt[zt].y),1.5),jt=Math.min(150,qt*.45)*S1,Jt=28,B=null;r.lineWidth=2*Math.min(1.2,Q),r.strokeStyle=Lt.color;for(let ne=0;ne<=Jt;ne++){let te=yt(Ts(Lt.id,M.t-jt*ne/Jt));if(B!=null){let Yt=B,ft=te;if(ft>Yt&&(ft-=Math.PI*2),Yt-ft>Math.PI)break;r.globalAlpha=.55*(1-ne/Jt),r.beginPath(),r.arc(V,Z,At(zt),-Yt,-ft,!1),r.stroke()}B=te}r.globalAlpha=1});let Wt=r.createRadialGradient(V,Z,0,V,Z,vt*3.4);Wt.addColorStop(0,"rgba(255,236,170,.9)"),Wt.addColorStop(.3,"rgba(255,190,80,.45)"),Wt.addColorStop(1,"rgba(255,150,40,0)"),r.fillStyle=Wt,r.beginPath(),r.arc(V,Z,vt*3.4,0,7),r.fill();let $t=r.createRadialGradient(V-vt*.3,Z-vt*.3,0,V,Z,vt);$t.addColorStop(0,"#fffbe8"),$t.addColorStop(.6,"#ffd65e"),$t.addColorStop(1,"#ffaa33"),r.fillStyle=$t,r.beginPath(),r.arc(V,Z,vt,0,7),r.fill(),r.textAlign="center",r.textBaseline="middle",r.font=`600 ${Math.round(10.5+Q)}px -apple-system, system-ui, sans-serif`,bs.forEach((Lt,zt)=>{let qt=yt(Tt[zt]),[jt,Jt]=Bt(zt,qt),B=Lt.size*Q,ne=Math.cos(qt),te=-Math.sin(qt);Lt.id==="saturn"&&(r.strokeStyle="rgba(235,220,170,.75)",r.lineWidth=1.6*Q,r.beginPath(),r.ellipse(jt,Jt,B*2.1,B*.75,-.45,Math.PI,Math.PI*2),r.stroke());let Yt=r.createRadialGradient(jt-ne*B*.55,Jt-te*B*.55,B*.1,jt,Jt,B*1.15);if(Yt.addColorStop(0,tt(Lt.color,.35)),Yt.addColorStop(.55,Lt.color),Yt.addColorStop(1,tt(Lt.color,-.8)),r.fillStyle=Yt,r.beginPath(),r.arc(jt,Jt,B,0,7),r.fill(),Lt.id==="saturn"&&(r.beginPath(),r.ellipse(jt,Jt,B*2.1,B*.75,-.45,0,Math.PI),r.stroke()),Lt.id==="jupiter"&&(r.save(),r.beginPath(),r.arc(jt,Jt,B,0,7),r.clip(),r.fillStyle="rgba(150,100,60,.35)",r.fillRect(jt-B,Jt-B*.35,2*B,B*.22),r.fillRect(jt-B,Jt+B*.2,2*B,B*.18),r.restore()),Lt.id==="earth"){let X=g1(M.t).lon*Math.PI/180,ut=B+5*Q;r.fillStyle="#d9d9d9",r.beginPath(),r.arc(jt+ut*Math.cos(X),Jt-ut*Math.sin(X),1.5*Math.max(1,Q),0,7),r.fill()}let ft=Lt.id==="saturn"?B*1.5+8*Q:B+9*Q,le=r.measureText(Lt.name).width,It=X=>Math.max(le/2+6,Math.min(q-le/2-6,X)),Ht=jt+ne*(ft+Math.abs(ne)*le*.35),C=It(Ht),E=Jt+te*ft;Math.abs(C-Ht)>2&&(C=It(jt),E=Jt-(Lt.id==="saturn"?B*1.2:B)-9*Q),r.fillStyle=Lt.id==="earth"?"#8fb8ff":M.visible.has(Lt.id)?"#ffd27a":"rgba(255,255,255,.82)",r.shadowColor="rgba(0,0,0,.9)",r.shadowBlur=4,r.fillText(Lt.name,C,E),r.shadowBlur=0});let Xt=p(M.t);e("#sysDateT").textContent=`${Xt.d} ${N3[Xt.m-1]} ${Xt.y}`;let Vt=p(Date.now());e("#sysDateS").textContent=Xt.y===Vt.y&&Xt.m===Vt.m&&Xt.d===Vt.d?"Aujourd\u2019hui \xB7 touche pour choisir un jour":"Touche pour choisir un jour",S()}return{get on(){return M.on},get time(){return M.t},get layout(){return M.lay},localDate:p,enter(q){M.on=!0,i.hidden=!1,x(!1),_(q),M.visKey="",$(),j(!0),M.dirty=!0},exit(){M.on=!1,b.hidden=!0,b.classList.remove("show"),x(!1),i.hidden=!0},resize(){M.on&&(M.W=0,$())},frame(q){if(M.on){if(M.playing){let Y=M.t+q*_1[M.speed].d*S1;Y>=m?(_(m),x(!1)):_(Y)}M.dirty&&(M.dirty=!1,j(!M.playing),rt())}}}}var y1=Math.PI/180,T1=180/Math.PI,kh=n=>(n%360+540)%360-180;function P3(){let n={on:!1,ok:!1,absolute:!1,north:null,user:0,d:null,u:null,last:0};function t(){return(screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0)*y1}function e(i){if(i.alpha==null||i.beta==null||i.gamma==null)return;let s=i.alpha*y1,r=i.beta*y1,a=i.gamma*y1,o=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r),f=Math.cos(a),u=Math.sin(a),d=[o*f-l*h*u,l*f+o*h*u,-c*u],m=[-l*c,o*c,h],M=[o*u+l*h*f,l*u-o*h*f,c*f],g=[-M[0],-M[1],-M[2]],p=t(),v=[0,1,2].map(y=>Math.sin(p)*d[y]+Math.cos(p)*m[y]);if(typeof i.webkitCompassHeading=="number"&&i.webkitCompassHeading>=0&&!(i.webkitCompassAccuracy<0)){let y=Math.abs(g[2])<.8?g:m,T=i.webkitCompassHeading-Math.atan2(y[0],y[1])*T1;n.north=n.north==null?T:n.north+kh(T-n.north)*.04,n.ok=!0}else i.absolute||i.type==="deviceorientationabsolute"?(n.north=0,n.absolute=!0,n.ok=!0):n.north==null&&(n.north=0);let S=n.d?.35:1,_=(y,T)=>{let x=y?y.map((N,w)=>N+(T[w]-N)*S):T.slice(),b=Math.hypot(...x)||1;return x.map(N=>N/b)};n.d=_(n.d,g),n.u=_(n.u,v),n.last=performance.now()}return{get on(){return n.on},get hasCompass(){return n.ok},get fresh(){return n.d&&performance.now()-n.last<1500},async start(){try{let i=window.DeviceOrientationEvent;if(!i)return"unsupported";if(typeof i.requestPermission=="function"&&await i.requestPermission()!=="granted")return"denied"}catch{return"denied"}return n.on||(window.addEventListener("deviceorientation",e),window.addEventListener("deviceorientationabsolute",e)),n.on=!0,"ok"},stop(){window.removeEventListener("deviceorientation",e),window.removeEventListener("deviceorientationabsolute",e),n.on=!1,n.d=null,n.u=null},read(){if(!n.d)return null;let i=n.d,s=n.u,r=Math.asin(Math.max(-1,Math.min(1,i[2])))*T1,a=((Math.atan2(i[0],i[1])*T1+(n.north||0)+n.user)%360+360)%360,o=[-i[2]*i[0],-i[2]*i[1],1-i[2]*i[2]],l=Math.hypot(...o),c=0;if(l>.001){o=o.map(f=>f/l);let h=[i[1]*o[2]-i[2]*o[1],i[2]*o[0]-i[0]*o[2],i[0]*o[1]-i[1]*o[0]];c=Math.atan2(-(s[0]*h[0]+s[1]*h[1]+s[2]*h[2]),s[0]*o[0]+s[1]*o[1]+s[2]*o[2])*T1}return{alt:r,az:a,roll:c}},calibrate(i){let s=this.read();return s?(n.user=kh(n.user+kh(i-s.az)),!0):!1}}}var L3="sunvisualizer-wx",D3=["cloud_cover","cloud_cover_low","cloud_cover_mid","cloud_cover_high","precipitation","rain","showers","snowfall","weather_code","visibility","temperature_2m","wind_speed_10m","is_day"];var Hh=(n,t)=>n.toFixed(2)+","+t.toFixed(2);function X8(){try{return JSON.parse(localStorage.getItem(L3)||"null")}catch{return null}}function $8(n){try{localStorage.setItem(L3,JSON.stringify(n))}catch{}}function B3({onData:n}){let t=null,e=null,i=null,s=X8();s&&s.t&&s.v&&(t=s);async function r(o,l,c){let h=Hh(o,l);if(t&&t.key===h&&!c&&Date.now()-t.fetched<36e5)return"cache";if(e&&e.key===h)return e.p;let f="https://api.open-meteo.com/v1/forecast?latitude="+o.toFixed(3)+"&longitude="+l.toFixed(3)+"&hourly="+D3.join(",")+"&past_days=1&forecast_days=8&timezone=GMT&timeformat=unixtime",u=(async()=>{let d=typeof AbortController=="function"?new AbortController:null,m=setTimeout(()=>d&&d.abort(),12e3);try{let M=await fetch(f,d?{signal:d.signal}:void 0);if(!M.ok)throw new Error("HTTP "+M.status);let p=(await M.json()).hourly;if(!p||!Array.isArray(p.time)||!p.time.length)throw new Error("vide");let v={};for(let S of D3)v[S]=Array.isArray(p[S])?p[S]:[];return t={key:h,fetched:Date.now(),t:p.time.map(S=>S*1e3),v},$8(t),i=null,n&&n(),"ok"}catch(M){return i=M&&M.name==="AbortError"?"timeout":"offline","error"}finally{clearTimeout(m),e=null}})();return e={key:h,p:u},u}function a(o,l,c){if(!t||t.key!==Hh(l,c)||Date.now()-t.fetched>432e5&&i)return null;let h=t.t;if(o<h[0]||o>h[h.length-1])return{outside:!0};let f=0,u=0,d=h.length-1;for(;d-u>1;){let p=u+d>>1;h[p]<=o?u=p:d=p}f=u;let m=h[f+1]!=null?(o-h[f])/(h[f+1]-h[f]):0,M=p=>{let v=t.v[p][f],S=t.v[p][f+1];return v==null?S??0:S==null?v:v+(S-v)*m},g=t.v.weather_code[m<.5?f:Math.min(h.length-1,f+1)]??0;return{cover:M("cloud_cover"),low:M("cloud_cover_low"),mid:M("cloud_cover_mid"),high:M("cloud_cover_high"),precip:M("precipitation"),rain:M("rain")+M("showers"),snow:M("snowfall"),code:g,vis:t.v.visibility.length?M("visibility"):2e4,temp:M("temperature_2m"),wind:M("wind_speed_10m")}}return{load:r,at:a,get fetched(){return t?t.fetched:0},get error(){return i},hasFor:(o,l)=>!!t&&t.key===Hh(o,l)}}var Gh=n=>n>=51&&n<=67||n>=80&&n<=82||n>=95,b1=n=>n>=71&&n<=77||n===85||n===86,Y8=n=>n>=95,Z8=n=>n>=80&&n<=86||n>=95;function I3(n){let t={},e={};if(!n||n.outside)return{sel:t,amts:e};let i=n.low/100,s=n.mid/100,r=n.high/100,a=Gh(n.code)||b1(n.code);if(i>.06||a){let o;Z8(n.code)?o="cg":i>.8||a&&i>.4||n.code===45||n.code===48?o="st":i>.35?o="sc":o="cu",t[o]=!0,e[o]=Math.min(1,Math.max(a?.6:0,i)),o==="st"&&i>.7&&(t.sc=!0,e.sc=1)}return s>.08&&(t.ac=!0,e.ac=Math.min(1,s)),r>.08&&(r<.6?(t.ci=!0,e.ci=Math.min(1,r*1.2)):(t.cs=!0,e.cs=Math.min(1,r),t.ci=!0,e.ci=.35)),{sel:t,amts:e}}function F3(n){if(!n||n.outside)return{rain:0,snow:0,fog:0,storm:!1};let t=0,e=0,i=b1(n.code)||n.snow>.05&&n.rain<n.snow,s=Math.max(n.precip,n.rain+n.snow*.7);if(s>.04||Gh(n.code)||b1(n.code)){let o=Math.min(1,.18+Math.sqrt(Math.max(0,s)/6));i?e=o:t=o}let r=n.code===45||n.code===48,a=Math.max(r?.55:0,Math.min(.85,Math.max(0,(3e3-n.vis)/3e3)*.85));return{rain:t,snow:e,fog:a,storm:Y8(n.code)}}var J8=[[0,"Ciel clair"],[1,"Peu nuageux"],[2,"Partiellement nuageux"],[3,"Couvert"],[45,"Brouillard"],[48,"Brouillard givrant"],[51,"Bruine l\xE9g\xE8re"],[53,"Bruine"],[55,"Bruine forte"],[56,"Bruine vergla\xE7ante"],[57,"Bruine vergla\xE7ante"],[61,"Pluie faible"],[63,"Pluie"],[65,"Pluie forte"],[66,"Pluie vergla\xE7ante"],[67,"Pluie vergla\xE7ante"],[71,"Neige faible"],[73,"Neige"],[75,"Neige forte"],[77,"Grains de neige"],[80,"Averses"],[81,"Averses"],[82,"Fortes averses"],[85,"Averses de neige"],[86,"Averses de neige"],[95,"Orage"],[96,"Orage et gr\xEAle"],[99,"Orage et gr\xEAle"]];function U3(n,t){if(!n||n.outside)return null;let e="Ciel clair";for(let[r,a]of J8)n.code>=r&&(e=a);let i,s=n.code;return s>=95?i="\u26C8\uFE0F":b1(s)?i="\u{1F328}\uFE0F":Gh(s)?i=s>=80?"\u{1F326}\uFE0F":"\u{1F327}\uFE0F":s===45||s===48?i="\u{1F32B}\uFE0F":n.cover>85?i="\u2601\uFE0F":n.cover>45?i=t?"\u2601\uFE0F":"\u26C5":n.cover>15?i=t?"\u{1F319}":"\u{1F324}\uFE0F":i=t?"\u{1F319}":"\u2600\uFE0F",s<=3&&(e=n.cover>85?"Couvert":n.cover>45?"Nuageux":n.cover>15?"Peu nuageux":"Ciel clair"),{icon:i,desc:e,temp:Math.round(n.temp),cover:Math.round(n.cover)}}function O3(n){let t=n.getContext("2d"),e=0,i=0,s=1,r=0,a=0,o=!1,l=0,c=1,h=0,f=[],u=[],d=0,m=4,M=!1,g=!0;function p(){s=Math.min(2,window.devicePixelRatio||1),e=n.clientWidth,i=n.clientHeight,n.width=Math.round(e*s),n.height=Math.round(i*s),g=!0}let v=(x,b)=>x+Math.random()*(b-x);function S(x){return{x:v(-40,e+40),y:x?v(-i*.2,0):v(0,i),v:v(900,1400),l:v(12,24),a:v(.18,.42)}}function _(x){return{x:v(-20,e+20),y:x?v(-30,0):v(0,i),v:v(35,90),r:v(.8,2.6),ph:v(0,6.28),a:v(.45,.95)}}function y(x){r=x?x.rain:0,a=x?x.snow:0,o=!!(x&&x.storm),l=x&&x.wind?Math.max(-1,Math.min(1,x.wind/40)):0,c=x&&x.dim!=null?x.dim:1,h=x&&x.look!=null?x.look:0,M=r>0||a>0||o;let b=Math.round(420*r),N=Math.round(260*a);for(;f.length<b;)f.push(S(!1));for(f.length=b;u.length<N;)u.push(_(!1));u.length=N}function T(x){if(!M){g||(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),g=!0);return}g=!1,t.setTransform(s,0,0,s,0,0),t.clearRect(0,0,e,i);let b=Math.max(0,Math.min(1,(h-35)/50)),N=.12+l*.25;if(f.length){t.lineCap="round",t.strokeStyle="rgb(205,215,230)",t.lineWidth=1.1;for(let w of f){w.y+=w.v*x,w.x+=w.v*N*x,(w.y>i+30||w.x>e+60)&&Object.assign(w,S(!0));let P=w.l*(1-.7*b);t.globalAlpha=w.a*c,t.beginPath(),t.moveTo(w.x,w.y),t.lineTo(w.x-P*N,w.y-P),t.stroke()}}if(u.length){t.fillStyle="#fff";for(let w of u)w.ph+=x*1.6,w.y+=w.v*x,w.x+=(Math.sin(w.ph)*18+l*40)*x,w.y>i+10&&Object.assign(w,_(!0)),w.x>e+20?w.x-=e+40:w.x<-20&&(w.x+=e+40),t.globalAlpha=w.a*c,t.beginPath(),t.arc(w.x,w.y,w.r,0,6.283),t.fill()}o&&(m-=x,m<=0&&(d=1,m=v(5,14)),d>0&&(t.globalAlpha=Math.min(.55,d*.55)*(Math.random()>.3?1:.5),t.fillStyle="#e6ecff",t.fillRect(0,0,e,i),d-=x*5)),t.globalAlpha=1}return{set:y,frame:T,resize:p,get active(){return M}}}var Mi=Math.PI,We=Mi*2,Po=Mi/180,ax=180/Mi,K8=1440,j8=398600.8,Gn=6378.135,ss=60/Math.sqrt(Gn*Gn*Gn/j8),Vh=Gn*ss/60,Q8=1/ss,nr=.001082616,t7=-253881e-11,e7=-165597e-11,ir=t7/nr,Do=2/3;function n7(n,t){for(var e=[31,n%4===0?29:28,31,30,31,30,31,31,30,31,30,31],i=Math.floor(t),s=1,r=0;i>r+e[s-1]&&s<12;)r+=e[s-1],s+=1;var a=s,o=i-r,l=(t-i)*24,c=Math.floor(l);l=(l-c)*60;var h=Math.floor(l),f=(l-h)*60;return{mon:a,day:o,hr:c,minute:h,sec:f}}function z3(n,t,e,i,s,r){var a=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0;return 367*n-Math.floor(7*(n+Math.floor((t+9)/12))*.25)+Math.floor(275*t/9)+e+17210135e-1+((a/6e4+r/60+s)/60+i)/24}function qh(n,t,e,i,s,r,a){if(n instanceof Date){var o=n;return z3(o.getUTCFullYear(),o.getUTCMonth()+1,o.getUTCDate(),o.getUTCHours(),o.getUTCMinutes(),o.getUTCSeconds(),o.getUTCMilliseconds())}return z3(n,t,e,i,s,r,a)}function H3(n,t){var e=n.e3,i=n.ee2,s=n.peo,r=n.pgho,a=n.pho,o=n.pinco,l=n.plo,c=n.se2,h=n.se3,f=n.sgh2,u=n.sgh3,d=n.sgh4,m=n.sh2,M=n.sh3,g=n.si2,p=n.si3,v=n.sl2,S=n.sl3,_=n.sl4,y=n.t,T=n.xgh2,x=n.xgh3,b=n.xgh4,N=n.xh2,w=n.xh3,P=n.xi2,L=n.xi3,H=n.xl2,D=n.xl3,W=n.xl4,k=n.zmol,G=n.zmos,j=t.init,$=t.opsmode,tt=t.ep,rt=t.inclp,q=t.nodep,Y=t.argpp,z=t.mp,V,Z,ct,Q,vt,Nt,At,yt,Bt,Tt,Wt,$t,Xt,Vt,Lt,zt,qt,jt,Jt,B,ne,te=119459e-10,Yt=.01675,ft=.00015835218,le=.0549;ne=G+te*y,j==="y"&&(ne=G),B=ne+2*Yt*Math.sin(ne),qt=Math.sin(B),Tt=.5*qt*qt-.25,Wt=-.5*qt*Math.cos(B);var It=c*Tt+h*Wt,Ht=g*Tt+p*Wt,C=v*Tt+S*Wt+_*qt,E=f*Tt+u*Wt+d*qt,X=m*Tt+M*Wt;ne=k+ft*y,j==="y"&&(ne=k),B=ne+2*le*Math.sin(ne),qt=Math.sin(B),Tt=.5*qt*qt-.25,Wt=-.5*qt*Math.cos(B);var ut=i*Tt+e*Wt,lt=P*Tt+L*Wt,dt=H*Tt+D*Wt+W*qt,gt=T*Tt+x*Wt+b*qt,it=N*Tt+w*Wt;return $t=It+ut,Lt=Ht+lt,zt=C+dt,Xt=E+gt,Vt=X+it,j==="n"&&($t-=s,Lt-=o,zt-=l,Xt-=r,Vt-=a,rt+=Lt,tt+=$t,Q=Math.sin(rt),ct=Math.cos(rt),rt>=.2?(Vt/=Q,Xt-=ct*Vt,Y+=Xt,q+=Vt,z+=zt):(Nt=Math.sin(q),vt=Math.cos(q),V=Q*Nt,Z=Q*vt,At=Vt*vt+Lt*ct*Nt,yt=-Vt*Nt+Lt*ct*vt,V+=At,Z+=yt,q%=We,q<0&&$==="a"&&(q+=We),jt=z+Y+ct*q,Bt=zt+Xt-Lt*q*Q,jt+=Bt,Jt=q,q=Math.atan2(V,Z),q<0&&$==="a"&&(q+=We),Math.abs(Jt-q)>Mi&&(q<Jt?q+=We:q-=We),z+=zt,Y=jt-z-ct*q)),{ep:tt,inclp:rt,nodep:q,argpp:Y,mp:z}}function i7(n){var t=n.epoch,e=n.ep,i=n.argpp,s=n.tc,r=n.inclp,a=n.nodep,o=n.np,l,c,h,f,u,d,m,M,g,p,v,S,_,y,T,x,b,N,w,P,L,H,D,W,k,G,j,$,tt,rt,q,Y,z,V,Z,ct,Q,vt,Nt,At,yt,Bt,Tt,Wt,$t,Xt,Vt,Lt,zt,qt,jt,Jt,B,ne,te,Yt,ft,le,It,Ht,C,E,X,ut=.01675,lt=.0549,dt=29864797e-13,gt=47968065e-14,it=.39785416,st=.91744867,pt=.1945905,I=-.98088458,at=o,nt=e,_t=Math.sin(a),xt=Math.cos(a),Mt=Math.sin(i),Dt=Math.cos(i),Qt=Math.sin(r),mt=Math.cos(r),ot=nt*nt,Kt=1-ot,bt=Math.sqrt(Kt),fe=0,ie=0,wn=0,as=0,Bi=0,Qn=t+18261.5+s/1440,Nn=(4.523602-.00092422029*Qn)%We,Ge=Math.sin(Nn),Ze=Math.cos(Nn),yi=.91375164-.03568096*Ze,Ii=Math.sqrt(1-yi*yi),Qe=.089683511*Ge/Ii,Xe=Math.sqrt(1-Qe*Qe),Le=5.8351514+.001944368*Qn,Ti=.39785416*Ge/Ii,Fi=Xe*Ze+.91744867*Qe*Ge;Ti=Math.atan2(Ti,Fi),Ti+=Le-Nn;var ba=Math.cos(Ti),fr=Math.sin(Ti);P=pt,L=I,W=st,k=it,H=xt,D=_t,v=dt;for(var pr=1/at,Ds=0;Ds<2;)Ds+=1,l=P*H+L*W*D,h=-L*H+P*W*D,m=-P*D+L*W*H,M=L*k,g=L*D+P*W*H,p=P*k,c=mt*m+Qt*M,f=mt*g+Qt*p,u=-Qt*m+mt*M,d=-Qt*g+mt*p,S=l*Dt+c*Mt,_=h*Dt+f*Mt,y=-l*Mt+c*Dt,T=-h*Mt+f*Dt,x=u*Mt,b=d*Mt,N=u*Dt,w=d*Dt,C=12*S*S-3*y*y,E=24*S*_-6*y*T,X=12*_*_-3*T*T,Jt=3*(l*l+c*c)+C*ot,B=6*(l*h+c*f)+E*ot,ne=3*(h*h+f*f)+X*ot,te=-6*l*u+ot*(-24*S*N-6*y*x),Yt=-6*(l*d+h*u)+ot*(-24*(_*N+S*w)+-6*(y*b+T*x)),ft=-6*h*d+ot*(-24*_*w-6*T*b),le=6*c*u+ot*(24*S*x-6*y*N),It=6*(f*u+c*d)+ot*(24*(_*x+S*b)-6*(T*N+y*w)),Ht=6*f*d+ot*(24*_*b-6*T*w),Jt=Jt+Jt+Kt*C,B=B+B+Kt*E,ne=ne+ne+Kt*X,Vt=v*pr,Xt=-.5*Vt/bt,Lt=Vt*bt,$t=-15*nt*Lt,zt=S*y+_*T,qt=_*y+S*T,jt=_*T-S*y,Ds===1&&(G=$t,j=Xt,$=Vt,tt=Lt,rt=zt,q=qt,Y=jt,z=Jt,V=B,Z=ne,ct=te,Q=Yt,vt=ft,Nt=le,At=It,yt=Ht,Bt=C,Tt=E,Wt=X,P=ba,L=fr,W=yi,k=Ii,H=Xe*xt+Qe*_t,D=_t*Xe-xt*Qe,v=gt);var Ls=(4.7199672+(.2299715*Qn-Le))%We,Ea=(6.2565837+.017201977*Qn)%We,mr=2*G*q,A=2*G*Y,O=2*j*Q,et=2*j*(vt-ct),J=-2*$*V,K=-2*$*(Z-z),wt=-2*$*(-21-9*ot)*ut,Ft=2*tt*Tt,Et=2*tt*(Wt-Bt),Ct=-18*tt*ut,kt=-2*j*At,se=-2*j*(yt-Nt),ce=2*$t*qt,Ut=2*$t*jt,ue=2*Xt*Yt,Ve=2*Xt*(ft-te),Re=-2*Vt*B,Ae=-2*Vt*(ne-Jt),ln=-2*Vt*(-21-9*ot)*lt,Gt=2*Lt*E,pn=2*Lt*(X-C),Se=-18*Lt*lt,Ui=-2*Xt*It,cn=-2*Xt*(Ht-le);return{snodm:_t,cnodm:xt,sinim:Qt,cosim:mt,sinomm:Mt,cosomm:Dt,day:Qn,e3:Ut,ee2:ce,em:nt,emsq:ot,gam:Le,peo:fe,pgho:as,pho:Bi,pinco:ie,plo:wn,rtemsq:bt,se2:mr,se3:A,sgh2:Ft,sgh3:Et,sgh4:Ct,sh2:kt,sh3:se,si2:O,si3:et,sl2:J,sl3:K,sl4:wt,s1:$t,s2:Xt,s3:Vt,s4:Lt,s5:zt,s6:qt,s7:jt,ss1:G,ss2:j,ss3:$,ss4:tt,ss5:rt,ss6:q,ss7:Y,sz1:z,sz2:V,sz3:Z,sz11:ct,sz12:Q,sz13:vt,sz21:Nt,sz22:At,sz23:yt,sz31:Bt,sz32:Tt,sz33:Wt,xgh2:Gt,xgh3:pn,xgh4:Se,xh2:Ui,xh3:cn,xi2:ue,xi3:Ve,xl2:Re,xl3:Ae,xl4:ln,nm:at,z1:Jt,z2:B,z3:ne,z11:te,z12:Yt,z13:ft,z21:le,z22:It,z23:Ht,z31:C,z32:E,z33:X,zmol:Ls,zmos:Ea}}function s7(n){var t=n.cosim,e=n.argpo,i=n.s1,s=n.s2,r=n.s3,a=n.s4,o=n.s5,l=n.sinim,c=n.ss1,h=n.ss2,f=n.ss3,u=n.ss4,d=n.ss5,m=n.sz1,M=n.sz3,g=n.sz11,p=n.sz13,v=n.sz21,S=n.sz23,_=n.sz31,y=n.sz33,T=n.t,x=n.tc,b=n.gsto,N=n.mo,w=n.mdot,P=n.no,L=n.nodeo,H=n.nodedot,D=n.xpidot,W=n.z1,k=n.z3,G=n.z11,j=n.z13,$=n.z21,tt=n.z23,rt=n.z31,q=n.z33,Y=n.ecco,z=n.eccsq,V=n.emsq,Z=n.em,ct=n.argpm,Q=n.inclm,vt=n.mm,Nt=n.nm,At=n.nodem,yt=n.irez,Bt=n.atime,Tt=n.d2201,Wt=n.d2211,$t=n.d3210,Xt=n.d3222,Vt=n.d4410,Lt=n.d4422,zt=n.d5220,qt=n.d5232,jt=n.d5421,Jt=n.d5433,B=n.dedt,ne=n.didt,te=n.dmdt,Yt=n.dnodt,ft=n.domdt,le=n.del1,It=n.del2,Ht=n.del3,C=n.xfact,E=n.xlamo,X=n.xli,ut=n.xni,lt,dt,gt,it,st,pt,I,at,nt,_t,xt,Mt,Dt,Qt,mt,ot,Kt,bt,fe,ie,wn,as,Bi,Qn,Nn,Ge,Ze,yi,Ii,Qe,Xe,Le,Ti=17891679e-13,Fi=21460748e-13,ba=22123015e-14,fr=17891679e-13,pr=73636953e-16,Ds=21765803e-16,Ls=.0043752690880113,Ea=37393792e-14,mr=11428639e-14,A=.00015835218,O=119459e-10;yt=0,Nt<.0052359877&&Nt>.0034906585&&(yt=1),Nt>=.00826&&Nt<=.00924&&Z>=.5&&(yt=2);var et=c*O*d,J=h*O*(g+p),K=-O*f*(m+M-14-6*V),wt=u*O*(_+y-6),Ft=-O*h*(v+S);(Q<.052359877||Q>Mi-.052359877)&&(Ft=0),l!==0&&(Ft/=l);var Et=wt-t*Ft;B=et+i*A*o,ne=J+s*A*(G+j),te=K-A*r*(W+k-14-6*V);var Ct=a*A*(rt+q-6),kt=-A*s*($+tt);(Q<.052359877||Q>Mi-.052359877)&&(kt=0),ft=Et+Ct,Yt=Ft,l!==0&&(ft-=t/l*kt,Yt+=kt/l);var se=0,ce=(b+x*Ls)%We;if(Z+=B*T,Q+=ne*T,ct+=ft*T,At+=Yt*T,vt+=te*T,yt!==0){if(Qe=Math.pow(Nt/ss,Do),yt===2){Xe=t*t;var Ut=Z;Z=Y;var ue=V;V=z,Le=Z*V,Qt=-.306-(Z-.64)*.44,Z<=.65?(mt=3.616-13.247*Z+16.29*V,Kt=-19.302+117.39*Z-228.419*V+156.591*Le,bt=-18.9068+109.7927*Z-214.6334*V+146.5816*Le,fe=-41.122+242.694*Z-471.094*V+313.953*Le,ie=-146.407+841.88*Z-1629.014*V+1083.435*Le,wn=-532.114+3017.977*Z-5740.032*V+3708.276*Le):(mt=-72.099+331.819*Z-508.738*V+266.724*Le,Kt=-346.844+1582.851*Z-2415.925*V+1246.113*Le,bt=-342.585+1554.908*Z-2366.899*V+1215.972*Le,fe=-1052.797+4758.686*Z-7193.992*V+3651.957*Le,ie=-3581.69+16178.11*Z-24462.77*V+12422.52*Le,Z>.715?wn=-5149.66+29936.92*Z-54087.36*V+31324.56*Le:wn=1464.74-4664.75*Z+3763.64*V),Z<.7?(Qn=-919.2277+4988.61*Z-9064.77*V+5542.21*Le,as=-822.71072+4568.6173*Z-8491.4146*V+5337.524*Le,Bi=-853.666+4690.25*Z-8624.77*V+5341.4*Le):(Qn=-37995.78+161616.52*Z-229838.2*V+109377.94*Le,as=-51752.104+218913.95*Z-309468.16*V+146349.42*Le,Bi=-40023.88+170470.89*Z-242699.48*V+115605.82*Le),Nn=l*l,lt=.75*(1+2*t+Xe),dt=1.5*Nn,it=1.875*l*(1-2*t-3*Xe),st=-1.875*l*(1+2*t-3*Xe),I=35*Nn*lt,at=39.375*Nn*Nn,nt=9.84375*l*(Nn*(1-2*t-5*Xe)+.33333333*(-2+4*t+6*Xe)),_t=l*(4.92187512*Nn*(-2-4*t+10*Xe)+6.56250012*(1+2*t-3*Xe)),xt=29.53125*l*(2-8*t+Xe*(-12+8*t+10*Xe)),Mt=29.53125*l*(-2-8*t+Xe*(12+8*t-10*Xe)),yi=Nt*Nt,Ii=Qe*Qe,Ze=3*yi*Ii,Ge=Ze*fr,Tt=Ge*lt*Qt,Wt=Ge*dt*mt,Ze*=Qe,Ge=Ze*Ea,$t=Ge*it*Kt,Xt=Ge*st*bt,Ze*=Qe,Ge=2*Ze*pr,Vt=Ge*I*fe,Lt=Ge*at*ie,Ze*=Qe,Ge=Ze*mr,zt=Ge*nt*wn,qt=Ge*_t*Bi,Ge=2*Ze*Ds,jt=Ge*xt*as,Jt=Ge*Mt*Qn,E=(N+L+L-(ce+ce))%We,C=w+te+2*(H+Yt-Ls)-P,Z=Ut,V=ue}yt===1&&(Dt=1+V*(-2.5+.8125*V),Kt=1+2*V,ot=1+V*(-6+6.60937*V),lt=.75*(1+t)*(1+t),gt=.9375*l*l*(1+3*t)-.75*(1+t),pt=1+t,pt*=1.875*pt*pt,le=3*Nt*Nt*Qe*Qe,It=2*le*lt*Dt*Ti,Ht=3*le*pt*ot*ba*Qe,le=le*gt*Kt*Fi*Qe,E=(N+L+e-ce)%We,C=w+D+te+ft+Yt-(P+Ls)),X=E,ut=P,Bt=0,Nt=P+se}return{em:Z,argpm:ct,inclm:Q,mm:vt,nm:Nt,nodem:At,irez:yt,atime:Bt,d2201:Tt,d2211:Wt,d3210:$t,d3222:Xt,d4410:Vt,d4422:Lt,d5220:zt,d5232:qt,d5421:jt,d5433:Jt,dedt:B,didt:ne,dmdt:te,dndt:se,dnodt:Yt,domdt:ft,del1:le,del2:It,del3:Ht,xfact:C,xlamo:E,xli:X,xni:ut}}function k3(n){var t=(n-2451545)/36525,e=-62e-7*t*t*t+.093104*t*t+(876600*3600+8640184812866e-6)*t+67310.54841;return e=e*Po/240%We,e<0&&(e+=We),e}function Xh(){return(arguments.length<=0?void 0:arguments[0])instanceof Date||arguments.length>1?k3(qh.apply(void 0,arguments)):k3.apply(void 0,arguments)}function r7(n){var t=n.ecco,e=n.epoch,i=n.inclo,s=n.opsmode,r=n.no,a=t*t,o=1-a,l=Math.sqrt(o),c=Math.cos(i),h=c*c,f=Math.pow(ss/r,Do),u=.75*nr*(3*h-1)/(l*o),d=u/(f*f),m=f*(1-d*d-d*(1/3+134*d*d/81));d=u/(m*m),r/=1+d;var M=Math.pow(ss/r,Do),g=Math.sin(i),p=M*o,v=1-5*h,S=-v-h-h,_=1/M,y=p*p,T=M*(1-t),x="n",b;if(s==="a"){var N=e-7305,w=Math.floor(N+1e-8),P=N-w,L=.017202791694070362,H=1.7321343856509375,D=5075514194322695e-30,W=L+We;b=(H+L*w+W*P+N*N*D)%We,b<0&&(b+=We)}else b=Xh(e+24332815e-1);return{no:r,method:x,ainv:_,ao:M,con41:S,con42:v,cosio:c,cosio2:h,eccsq:a,omeosq:o,posq:y,rp:T,rteosq:l,sinio:g,gsto:b}}function a7(n){var t=n.irez,e=n.d2201,i=n.d2211,s=n.d3210,r=n.d3222,a=n.d4410,o=n.d4422,l=n.d5220,c=n.d5232,h=n.d5421,f=n.d5433,u=n.dedt,d=n.del1,m=n.del2,M=n.del3,g=n.didt,p=n.dmdt,v=n.dnodt,S=n.domdt,_=n.argpo,y=n.argpdot,T=n.t,x=n.tc,b=n.gsto,N=n.xfact,w=n.xlamo,P=n.no,L=n.atime,H=n.em,D=n.argpm,W=n.inclm,k=n.xli,G=n.mm,j=n.xni,$=n.nodem,tt=n.nm,rt=.13130908,q=2.8843198,Y=.37448087,z=5.7686396,V=.95240898,Z=1.8014998,ct=1.050833,Q=4.4108898,vt=.0043752690880113,Nt=720,At=-720,yt=259200,Bt,Tt,Wt,$t,Xt,Vt,Lt,zt,qt=0,jt=0,Jt=(b+x*vt)%We;if(H+=u*T,W+=g*T,D+=S*T,$+=v*T,G+=p*T,t!==0){(L===0||T*L<=0||Math.abs(T)<Math.abs(L))&&(L=0,j=P,k=w),T>0?Bt=Nt:Bt=At;for(var B=381;B===381;)t!==2?(Lt=d*Math.sin(k-rt)+m*Math.sin(2*(k-q))+M*Math.sin(3*(k-Y)),Xt=j+N,Vt=d*Math.cos(k-rt)+2*m*Math.cos(2*(k-q))+3*M*Math.cos(3*(k-Y)),Vt*=Xt):(zt=_+y*L,Wt=zt+zt,Tt=k+k,Lt=e*Math.sin(Wt+k-z)+i*Math.sin(k-z)+s*Math.sin(zt+k-V)+r*Math.sin(-zt+k-V)+a*Math.sin(Wt+Tt-Z)+o*Math.sin(Tt-Z)+l*Math.sin(zt+k-ct)+c*Math.sin(-zt+k-ct)+h*Math.sin(zt+Tt-Q)+f*Math.sin(-zt+Tt-Q),Xt=j+N,Vt=e*Math.cos(Wt+k-z)+i*Math.cos(k-z)+s*Math.cos(zt+k-V)+r*Math.cos(-zt+k-V)+l*Math.cos(zt+k-ct)+c*Math.cos(-zt+k-ct)+2*(a*Math.cos(Wt+Tt-Z)+o*Math.cos(Tt-Z)+h*Math.cos(zt+Tt-Q)+f*Math.cos(-zt+Tt-Q)),Vt*=Xt),Math.abs(T-L)>=Nt?B=381:(jt=T-L,B=0),B===381&&(k+=Xt*Bt+Lt*yt,j+=Lt*Bt+Vt*yt,L+=Bt);tt=j+Lt*jt+Vt*jt*jt*.5,$t=k+Xt*jt+Lt*jt*jt*.5,t!==1?(G=$t-2*$+2*Jt,qt=tt-P):(G=$t-$-D+Jt,qt=tt-P),tt=P+qt}return{atime:L,em:H,argpm:D,inclm:W,xli:k,mm:G,xni:j,nodem:$,dndt:qt,nm:tt}}function G3(n,t){var e,i,s,r,a,o,l,c,h,f,u,d,m,M,g,p,v,S,_,y,T,x,b,N,w,P,L,H=15e-13;n.t=t,n.error=0;var D=n.mo+n.mdot*n.t,W=n.argpo+n.argpdot*n.t,k=n.nodeo+n.nodedot*n.t;h=W,T=D;var G=n.t*n.t;if(b=k+n.nodecf*G,v=1-n.cc1*n.t,S=n.bstar*n.cc4*n.t,_=n.t2cof*G,n.isimp!==1){l=n.omgcof*n.t;var j=1+n.eta*Math.cos(D);o=n.xmcof*(j*j*j-n.delmo),p=l+o,T=D+p,h=W-p,d=G*n.t,m=d*n.t,v=v-n.d2*G-n.d3*d-n.d4*m,S+=n.bstar*n.cc5*(Math.sin(T)-n.sinmao),_=_+n.t3cof*d+m*(n.t4cof+n.t*n.t5cof)}x=n.no;var $=n.ecco;if(y=n.inclo,n.method==="d"){M=n.t;var tt={irez:n.irez,d2201:n.d2201,d2211:n.d2211,d3210:n.d3210,d3222:n.d3222,d4410:n.d4410,d4422:n.d4422,d5220:n.d5220,d5232:n.d5232,d5421:n.d5421,d5433:n.d5433,dedt:n.dedt,del1:n.del1,del2:n.del2,del3:n.del3,didt:n.didt,dmdt:n.dmdt,dnodt:n.dnodt,domdt:n.domdt,argpo:n.argpo,argpdot:n.argpdot,t:n.t,tc:M,gsto:n.gsto,xfact:n.xfact,xlamo:n.xlamo,no:n.no,atime:n.atime,em:$,argpm:h,inclm:y,xli:n.xli,mm:T,xni:n.xni,nodem:b,nm:x},rt=a7(tt);$=rt.em,h=rt.argpm,y=rt.inclm,T=rt.mm,b=rt.nodem,x=rt.nm}if(x<=0)return n.error=2,[!1,!1];var q=Math.pow(ss/x,Do)*v*v;if(x=ss/Math.pow(q,1.5),$-=S,$>=1||$<-.001)return n.error=1,[!1,!1];$<1e-6&&($=1e-6),T+=n.no*_,w=T+h+b,b%=We,h%=We,w%=We,T=(w-h-b)%We;var Y=Math.sin(y),z=Math.cos(y),V=$;if(N=y,f=h,L=b,P=T,r=Y,s=z,n.method==="d"){var Z={inclo:n.inclo,init:"n",ep:V,inclp:N,nodep:L,argpp:f,mp:P,opsmode:n.operationmode},ct=H3(n,Z);if(V=ct.ep,L=ct.nodep,f=ct.argpp,P=ct.mp,N=ct.inclp,N<0&&(N=-N,L+=Mi,f-=Mi),V<0||V>1)return n.error=3,[!1,!1]}n.method==="d"&&(r=Math.sin(N),s=Math.cos(N),n.aycof=-.5*ir*r,Math.abs(s+1)>15e-13?n.xlcof=-.25*ir*r*(3+5*s)/(1+s):n.xlcof=-.25*ir*r*(3+5*s)/H);var Q=V*Math.cos(f);p=1/(q*(1-V*V));var vt=V*Math.sin(f)+p*n.aycof,Nt=P+f+L+p*n.xlcof*Q,At=(Nt-L)%We;c=At,g=9999.9;for(var yt=1;Math.abs(g)>=1e-12&&yt<=10;)i=Math.sin(c),e=Math.cos(c),g=1-e*Q-i*vt,g=(At-vt*e+Q*i-c)/g,Math.abs(g)>=.95&&(g>0?g=.95:g=-.95),c+=g,yt+=1;var Bt=Q*e+vt*i,Tt=Q*i-vt*e,Wt=Q*Q+vt*vt,$t=q*(1-Wt);if($t<0)return n.error=4,[!1,!1];var Xt=q*(1-Bt),Vt=Math.sqrt(q)*Tt/Xt,Lt=Math.sqrt($t)/Xt,zt=Math.sqrt(1-Wt);p=Tt/(1+zt);var qt=q/Xt*(i-vt-Q*p),jt=q/Xt*(e-Q+vt*p);u=Math.atan2(qt,jt);var Jt=(jt+jt)*qt,B=1-2*qt*qt;p=1/$t;var ne=.5*nr*p,te=ne*p;n.method==="d"&&(a=s*s,n.con41=3*a-1,n.x1mth2=1-a,n.x7thm1=7*a-1);var Yt=Xt*(1-1.5*te*zt*n.con41)+.5*ne*n.x1mth2*B;if(Yt<1)return n.error=6,{position:!1,velocity:!1};u-=.25*te*n.x7thm1*Jt;var ft=L+1.5*te*s*Jt,le=N+1.5*te*s*r*B,It=Vt-x*ne*n.x1mth2*Jt/ss,Ht=Lt+x*ne*(n.x1mth2*B+1.5*n.con41)/ss,C=Math.sin(u),E=Math.cos(u),X=Math.sin(ft),ut=Math.cos(ft),lt=Math.sin(le),dt=Math.cos(le),gt=-X*dt,it=ut*dt,st=gt*C+ut*E,pt=it*C+X*E,I=lt*C,at=gt*E-ut*C,nt=it*E-X*C,_t=lt*E,xt={x:Yt*st*Gn,y:Yt*pt*Gn,z:Yt*I*Gn},Mt={x:(It*st+Ht*at)*Vh,y:(It*pt+Ht*nt)*Vh,z:(It*I+Ht*_t)*Vh};return{position:xt,velocity:Mt}}function o7(n,t){var e=t.opsmode,i=t.satn,s=t.epoch,r=t.xbstar,a=t.xecco,o=t.xargpo,l=t.xinclo,c=t.xmo,h=t.xno,f=t.xnodeo,u,d,m,M,g,p,v,S,_,y,T,x,b,N,w,P,L,H,D,W,k,G,j,$,tt,rt,q,Y,z,V,Z,ct,Q,vt,Nt,At,yt,Bt,Tt,Wt,$t,Xt,Vt,Lt,zt,qt,jt,Jt,B,ne,te,Yt,ft,le,It,Ht,C=15e-13;n.isimp=0,n.method="n",n.aycof=0,n.con41=0,n.cc1=0,n.cc4=0,n.cc5=0,n.d2=0,n.d3=0,n.d4=0,n.delmo=0,n.eta=0,n.argpdot=0,n.omgcof=0,n.sinmao=0,n.t=0,n.t2cof=0,n.t3cof=0,n.t4cof=0,n.t5cof=0,n.x1mth2=0,n.x7thm1=0,n.mdot=0,n.nodedot=0,n.xlcof=0,n.xmcof=0,n.nodecf=0,n.irez=0,n.d2201=0,n.d2211=0,n.d3210=0,n.d3222=0,n.d4410=0,n.d4422=0,n.d5220=0,n.d5232=0,n.d5421=0,n.d5433=0,n.dedt=0,n.del1=0,n.del2=0,n.del3=0,n.didt=0,n.dmdt=0,n.dnodt=0,n.domdt=0,n.e3=0,n.ee2=0,n.peo=0,n.pgho=0,n.pho=0,n.pinco=0,n.plo=0,n.se2=0,n.se3=0,n.sgh2=0,n.sgh3=0,n.sgh4=0,n.sh2=0,n.sh3=0,n.si2=0,n.si3=0,n.sl2=0,n.sl3=0,n.sl4=0,n.gsto=0,n.xfact=0,n.xgh2=0,n.xgh3=0,n.xgh4=0,n.xh2=0,n.xh3=0,n.xi2=0,n.xi3=0,n.xl2=0,n.xl3=0,n.xl4=0,n.xlamo=0,n.zmol=0,n.zmos=0,n.atime=0,n.xli=0,n.xni=0,n.bstar=r,n.ecco=a,n.argpo=o,n.inclo=l,n.mo=c,n.no=h,n.nodeo=f,n.operationmode=e;var E=78/Gn+1,X=42/Gn,ut=X*X*X*X;n.init="y",n.t=0;var lt={satn:i,ecco:n.ecco,epoch:s,inclo:n.inclo,no:n.no,method:n.method,opsmode:n.operationmode},dt=r7(lt),gt=dt.ao,it=dt.con42,st=dt.cosio,pt=dt.cosio2,I=dt.eccsq,at=dt.omeosq,nt=dt.posq,_t=dt.rp,xt=dt.rteosq,Mt=dt.sinio;if(n.no=dt.no,n.con41=dt.con41,n.gsto=dt.gsto,n.a=Math.pow(n.no*Q8,-2/3),n.alta=n.a*(1+n.ecco)-1,n.altp=n.a*(1-n.ecco)-1,n.error=0,at>=0||n.no>=0){if(n.isimp=0,_t<220/Gn+1&&(n.isimp=1),q=E,k=ut,H=(_t-1)*Gn,H<156){q=H-78,H<98&&(q=20);var Dt=(120-q)/Gn;k=Dt*Dt*Dt*Dt,q=q/Gn+1}D=1/nt,qt=1/(gt-q),n.eta=gt*n.ecco*qt,x=n.eta*n.eta,T=n.ecco*n.eta,W=Math.abs(1-x),p=k*Math.pow(qt,4),v=p/Math.pow(W,3.5),M=v*n.no*(gt*(1+1.5*x+T*(4+x))+.375*nr*qt/W*n.con41*(8+3*x*(8+x))),n.cc1=n.bstar*M,g=0,n.ecco>1e-4&&(g=-2*p*qt*ir*n.no*Mt/n.ecco),n.x1mth2=1-pt,n.cc4=2*n.no*v*gt*at*(n.eta*(2+.5*x)+n.ecco*(.5+2*x)-nr*qt/(gt*W)*(-3*n.con41*(1-2*T+x*(1.5-.5*T))+.75*n.x1mth2*(2*x-T*(1+x))*Math.cos(2*n.argpo))),n.cc5=2*v*gt*at*(1+2.75*(x+T)+T*x),S=pt*pt,Vt=1.5*nr*D*n.no,Lt=.5*Vt*nr*D,zt=-.46875*e7*D*D*n.no,n.mdot=n.no+.5*Vt*xt*n.con41+.0625*Lt*xt*(13-78*pt+137*S),n.argpdot=-.5*Vt*it+.0625*Lt*(7-114*pt+395*S)+zt*(3-36*pt+49*S),Jt=-Vt*st,n.nodedot=Jt+(.5*Lt*(4-19*pt)+2*zt*(3-7*pt))*st,jt=n.argpdot+n.nodedot,n.omgcof=n.bstar*g*Math.cos(n.argpo),n.xmcof=0,n.ecco>1e-4&&(n.xmcof=-Do*p*n.bstar/T),n.nodecf=3.5*at*Jt*n.cc1,n.t2cof=1.5*n.cc1,Math.abs(st+1)>15e-13?n.xlcof=-.25*ir*Mt*(3+5*st)/(1+st):n.xlcof=-.25*ir*Mt*(3+5*st)/C,n.aycof=-.5*ir*Mt;var Qt=1+n.eta*Math.cos(n.mo);if(n.delmo=Qt*Qt*Qt,n.sinmao=Math.sin(n.mo),n.x7thm1=7*pt-1,2*Mi/n.no>=225){n.method="d",n.isimp=1,$t=0,w=n.inclo;var mt={epoch:s,ep:n.ecco,argpp:n.argpo,tc:$t,inclp:n.inclo,nodep:n.nodeo,np:n.no,e3:n.e3,ee2:n.ee2,peo:n.peo,pgho:n.pgho,pho:n.pho,pinco:n.pinco,plo:n.plo,se2:n.se2,se3:n.se3,sgh2:n.sgh2,sgh3:n.sgh3,sgh4:n.sgh4,sh2:n.sh2,sh3:n.sh3,si2:n.si2,si3:n.si3,sl2:n.sl2,sl3:n.sl3,sl4:n.sl4,xgh2:n.xgh2,xgh3:n.xgh3,xgh4:n.xgh4,xh2:n.xh2,xh3:n.xh3,xi2:n.xi2,xi3:n.xi3,xl2:n.xl2,xl3:n.xl3,xl4:n.xl4,zmol:n.zmol,zmos:n.zmos},ot=i7(mt);n.e3=ot.e3,n.ee2=ot.ee2,n.peo=ot.peo,n.pgho=ot.pgho,n.pho=ot.pho,n.pinco=ot.pinco,n.plo=ot.plo,n.se2=ot.se2,n.se3=ot.se3,n.sgh2=ot.sgh2,n.sgh3=ot.sgh3,n.sgh4=ot.sgh4,n.sh2=ot.sh2,n.sh3=ot.sh3,n.si2=ot.si2,n.si3=ot.si3,n.sl2=ot.sl2,n.sl3=ot.sl3,n.sl4=ot.sl4,d=ot.sinim,u=ot.cosim,_=ot.em,y=ot.emsq,G=ot.s1,j=ot.s2,$=ot.s3,tt=ot.s4,rt=ot.s5,Y=ot.ss1,z=ot.ss2,V=ot.ss3,Z=ot.ss4,ct=ot.ss5,Q=ot.sz1,vt=ot.sz3,Nt=ot.sz11,At=ot.sz13,yt=ot.sz21,Bt=ot.sz23,Tt=ot.sz31,Wt=ot.sz33,n.xgh2=ot.xgh2,n.xgh3=ot.xgh3,n.xgh4=ot.xgh4,n.xh2=ot.xh2,n.xh3=ot.xh3,n.xi2=ot.xi2,n.xi3=ot.xi3,n.xl2=ot.xl2,n.xl3=ot.xl3,n.xl4=ot.xl4,n.zmol=ot.zmol,n.zmos=ot.zmos,L=ot.nm,B=ot.z1,ne=ot.z3,te=ot.z11,Yt=ot.z13,ft=ot.z21,le=ot.z23,It=ot.z31,Ht=ot.z33;var Kt={inclo:w,init:n.init,ep:n.ecco,inclp:n.inclo,nodep:n.nodeo,argpp:n.argpo,mp:n.mo,opsmode:n.operationmode},bt=H3(n,Kt);n.ecco=bt.ep,n.inclo=bt.inclp,n.nodeo=bt.nodep,n.argpo=bt.argpp,n.mo=bt.mp,b=0,N=0,P=0;var fe={cosim:u,emsq:y,argpo:n.argpo,s1:G,s2:j,s3:$,s4:tt,s5:rt,sinim:d,ss1:Y,ss2:z,ss3:V,ss4:Z,ss5:ct,sz1:Q,sz3:vt,sz11:Nt,sz13:At,sz21:yt,sz23:Bt,sz31:Tt,sz33:Wt,t:n.t,tc:$t,gsto:n.gsto,mo:n.mo,mdot:n.mdot,no:n.no,nodeo:n.nodeo,nodedot:n.nodedot,xpidot:jt,z1:B,z3:ne,z11:te,z13:Yt,z21:ft,z23:le,z31:It,z33:Ht,ecco:n.ecco,eccsq:I,em:_,argpm:b,inclm:w,mm:P,nm:L,nodem:N,irez:n.irez,atime:n.atime,d2201:n.d2201,d2211:n.d2211,d3210:n.d3210,d3222:n.d3222,d4410:n.d4410,d4422:n.d4422,d5220:n.d5220,d5232:n.d5232,d5421:n.d5421,d5433:n.d5433,dedt:n.dedt,didt:n.didt,dmdt:n.dmdt,dnodt:n.dnodt,domdt:n.domdt,del1:n.del1,del2:n.del2,del3:n.del3,xfact:n.xfact,xlamo:n.xlamo,xli:n.xli,xni:n.xni},ie=s7(fe);n.irez=ie.irez,n.atime=ie.atime,n.d2201=ie.d2201,n.d2211=ie.d2211,n.d3210=ie.d3210,n.d3222=ie.d3222,n.d4410=ie.d4410,n.d4422=ie.d4422,n.d5220=ie.d5220,n.d5232=ie.d5232,n.d5421=ie.d5421,n.d5433=ie.d5433,n.dedt=ie.dedt,n.didt=ie.didt,n.dmdt=ie.dmdt,n.dnodt=ie.dnodt,n.domdt=ie.domdt,n.del1=ie.del1,n.del2=ie.del2,n.del3=ie.del3,n.xfact=ie.xfact,n.xlamo=ie.xlamo,n.xli=ie.xli,n.xni=ie.xni}n.isimp!==1&&(m=n.cc1*n.cc1,n.d2=4*gt*qt*m,Xt=n.d2*qt*n.cc1/3,n.d3=(17*gt+q)*Xt,n.d4=.5*Xt*gt*qt*(221*gt+31*q)*n.cc1,n.t3cof=n.d2+2*m,n.t4cof=.25*(3*n.d3+n.cc1*(12*n.d2+10*m)),n.t5cof=.2*(3*n.d4+12*n.cc1*n.d3+6*n.d2*n.d2+15*m*(2*n.d2+m)))}G3(n,0),n.init="n"}function V3(n,t){var e="i",i=1440/(2*Mi),s=0,r={};r.error=0,r.satnum=n.substring(2,7),r.epochyr=parseInt(n.substring(18,20),10),r.epochdays=parseFloat(n.substring(20,32)),r.ndot=parseFloat(n.substring(33,43)),r.nddot=parseFloat(".".concat(parseInt(n.substring(44,50),10),"E").concat(n.substring(50,52))),r.bstar=parseFloat("".concat(n.substring(53,54),".").concat(parseInt(n.substring(54,59),10),"E").concat(n.substring(59,61))),r.inclo=parseFloat(t.substring(8,16)),r.nodeo=parseFloat(t.substring(17,25)),r.ecco=parseFloat(".".concat(t.substring(26,33))),r.argpo=parseFloat(t.substring(34,42)),r.mo=parseFloat(t.substring(43,51)),r.no=parseFloat(t.substring(52,63)),r.no/=i,r.inclo*=Po,r.nodeo*=Po,r.argpo*=Po,r.mo*=Po,r.epochyr<57?s=r.epochyr+2e3:s=r.epochyr+1900;var a=n7(s,r.epochdays),o=a.mon,l=a.day,c=a.hr,h=a.minute,f=a.sec;return r.jdsatepoch=qh(s,o,l,c,h,f),o7(r,{opsmode:e,satn:r.satnum,epoch:r.jdsatepoch-24332815e-1,xbstar:r.bstar,xecco:r.ecco,xargpo:r.argpo,xinclo:r.inclo,xmo:r.mo,xno:r.no,xnodeo:r.nodeo}),r}function l7(n){return c7(n)||h7(n)||u7(n)||d7()}function c7(n){if(Array.isArray(n))return Wh(n)}function h7(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function u7(n,t){if(n){if(typeof n=="string")return Wh(n,t);var e=Object.prototype.toString.call(n).slice(8,-1);if(e==="Object"&&n.constructor&&(e=n.constructor.name),e==="Map"||e==="Set")return Array.from(n);if(e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return Wh(n,t)}}function Wh(n,t){(t==null||t>n.length)&&(t=n.length);for(var e=0,i=new Array(t);e<t;e++)i[e]=n[e];return i}function d7(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function W3(){for(var n=arguments.length,t=new Array(n),e=0;e<n;e++)t[e]=arguments[e];var i=t[0],s=Array.prototype.slice.call(t,1),r=qh.apply(void 0,l7(s)),a=(r-i.jdsatepoch)*K8;return G3(i,a)}function $h(n){var t=n.longitude,e=n.latitude,i=n.height,s=6378.137,r=6356.7523142,a=(s-r)/s,o=2*a-a*a,l=s/Math.sqrt(1-o*(Math.sin(e)*Math.sin(e))),c=(l+i)*Math.cos(e)*Math.cos(t),h=(l+i)*Math.cos(e)*Math.sin(t),f=(l*(1-o)+i)*Math.sin(e);return{x:c,y:h,z:f}}function q3(n,t){var e=n.x*Math.cos(t)+n.y*Math.sin(t),i=n.x*-Math.sin(t)+n.y*Math.cos(t),s=n.z;return{x:e,y:i,z:s}}function f7(n,t){var e=n.longitude,i=n.latitude,s=$h(n),r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,l=Math.sin(i)*Math.cos(e)*r+Math.sin(i)*Math.sin(e)*a-Math.cos(i)*o,c=-Math.sin(e)*r+Math.cos(e)*a,h=Math.cos(i)*Math.cos(e)*r+Math.cos(i)*Math.sin(e)*a+Math.sin(i)*o;return{topS:l,topE:c,topZ:h}}function p7(n){var t=n.topS,e=n.topE,i=n.topZ,s=Math.sqrt(t*t+e*e+i*i),r=Math.asin(i/s),a=Math.atan2(-e,t)+Mi;return{azimuth:a,elevation:r,rangeSat:s}}function X3(n,t){var e=f7(n,t);return p7(e)}var Lo=Math.PI/180,$3=180/Math.PI,Y3="sunvisualizer-sats",m7="https://celestrak.org/NORAD/elements/gp.php?GROUP=visual&FORMAT=tle",g7=12*3600*1e3,M7=6371,Z3=7*864e5,v7={25544:{name:"ISS",mag:-1.8},48274:{name:"Tiangong",mag:-1.1},20580:{name:"Hubble",mag:2.2}},Pi=25544,x7=3.4;function S7(n){let t=parseInt(n.slice(18,20),10),e=parseFloat(n.slice(20,32)),i=t<57?2e3+t:1900+t;return Date.UTC(i,0,1)+(e-1)*864e5}function _7(n){let t=String(n||"").replace(/\s+/g," ").trim(),e="";return/\bR\/B\b/.test(t)?(e="\xC9tage de fus\xE9e ",t=t.replace(/\s*\bR\/B\b\s*/," ").trim()):/\bDEB\b/.test(t)&&(e="D\xE9bris ",t=t.replace(/\s*\bDEB\b\s*/," ").trim()),t=t.replace(/\b([A-Z][A-Z]{3,})\b/g,i=>i.charAt(0)+i.slice(1).toLowerCase()),(e+t).trim()}function J3(n){let t=[],e=String(n).split(/\r?\n/).map(i=>i.trimEnd()).filter(Boolean);for(let i=0;i+2<e.length+1;){let s=null,r,a;if(e[i]&&e[i][0]!=="1"&&(s=e[i].trim(),i++),r=e[i],a=e[i+1],!r||!a||r[0]!=="1"||a[0]!=="2"){i++;continue}i+=2;try{let o=V3(r,a);if(o.error)continue;let l=parseInt(r.slice(2,7),10),c=v7[l];t.push({id:l,name:c?c.name:_7(s||"Satellite "+l),named:!!c,mag0:c?c.mag:x7,rec:o,epoch:S7(r)})}catch{}}return t}var y7=n=>{let t=c1(n),e=t.ra*Lo,i=t.dec*Lo;return[Math.cos(i)*Math.cos(e),Math.cos(i)*Math.sin(e),Math.sin(i)]};function K3({onData:n}){let t=[],e=0,i=null,s=null;try{let u=JSON.parse(localStorage.getItem(Y3)||"null");u&&u.text&&(t=J3(u.text),e=u.fetched||0)}catch{}async function r(u){return!u&&t.length&&Date.now()-e<g7?"cache":s||(s=(async()=>{let d=typeof AbortController=="function"?new AbortController:null,m=setTimeout(()=>d&&d.abort(),15e3);try{let M=await fetch(m7,d?{signal:d.signal}:void 0);if(!M.ok)throw new Error("HTTP "+M.status);let g=await M.text(),p=J3(g);if(p.length<3)throw new Error("vide");t=p,e=Date.now(),i=null;try{localStorage.setItem(Y3,JSON.stringify({fetched:e,text:g}))}catch{}return n&&n(),"ok"}catch{return i="offline","error"}finally{clearTimeout(m),s=null}})(),s)}function a(u,d){let m=new Date(u),M=Xh(m),g={longitude:d.lon*Lo,latitude:d.lat*Lo,height:.05},p=$h(g),v=Math.cos(M),S=Math.sin(M);return{date:m,g:M,gd:g,obs:[p.x*v-p.y*S,p.x*S+p.y*v,p.z],sun:y7(u)}}function o(u,d,m=0){if(Math.abs(d.date.getTime()-u.epoch)>Z3)return null;let M=W3(u.rec,d.date),g=M&&M.position;if(!g||!Number.isFinite(g.x))return null;let p=X3(d.gd,q3(g,d.g)),v=p.elevation*$3;if(v<-m)return null;let S=[g.x,g.y,g.z],_=d.sun,y=S[0]*_[0]+S[1]*_[1]+S[2]*_[2],T=!0;if(y<0){let k=S[0]-y*_[0],G=S[1]-y*_[1],j=S[2]-y*_[2];T=Math.hypot(k,G,j)>M7}let x=p.rangeSat,b=[d.obs[0]-S[0],d.obs[1]-S[1],d.obs[2]-S[2]],N=Math.hypot(b[0],b[1],b[2])||1,w=Math.max(-1,Math.min(1,(b[0]*_[0]+b[1]*_[1]+b[2]*_[2])/N)),P=Math.acos(w),L=Math.max(.001,(Math.sin(P)+(Math.PI-P)*Math.cos(P))/Math.PI),H=v+wo(v),D=1/Math.max(.08,Math.sin(Math.max(1,H)*Lo)),W=u.mag0+5*Math.log10(x/1e3)-2.5*Math.log10(L*Math.PI)+.2*(D-1);return{id:u.id,name:u.name,named:u.named,alt:H,az:(p.azimuth*$3%360+360)%360,range:x,lit:T,mag:W}}function l(u,d){let m=a(u,d),M=[];for(let g of t){let p=o(g,m);p&&M.push(p)}return M}let c=u=>t.find(d=>d.id===u);function h(u,d,m){let M=c(u);if(!M)return null;let g=y=>o(M,a(y,m),90),p=g(d);if(!p||p.alt<0)return null;let v=d,S=d;for(let y=0;y<120;y++){let T=g(v-1e4);if(!T||T.alt<0)break;v-=1e4}for(let y=0;y<120;y++){let T=g(S+1e4);if(!T||T.alt<0)break;S+=1e4}let _=[];for(let y=v-1e4;y<=S+1e4;y+=1e4){let T=g(y);T&&(T.t=y,_.push(T))}return{t0:v,t1:S,pts:_}}function f(u,d,m,M,g=4){let p=c(u);if(!p)return[];let v=N=>o(p,a(N,m),90),S=[],_=d+g*864e5,y=d,T=!1,x=0;for(;y<_;){let N=v(y),w=!!N&&N.alt>0;w&&!T&&(x=y),!w&&T&&S.push([x-6e4,y]),T=w,y+=6e4}let b=[];for(let[N,w]of S){let P=null,L=-90,H=0,D=99,W=null,k=null;for(let G=N;G<=w;G+=1e4){let j=v(G);if(!j||j.alt<0)continue;let $=M(G)<-6;j.lit&&$&&j.alt>10&&(W||(W={t:G,az:j.az,alt:j.alt}),k={t:G,az:j.az,alt:j.alt},j.alt>L&&(L=j.alt,H=G,P=j),D=Math.min(D,j.mag))}W&&k&&k.t-W.t>=6e4&&b.push({start:W.t,end:k.t,from:W.az,to:k.az,maxAlt:L,maxT:H,maxAz:P.az,mag:D})}return b}return{load:r,observe:l,passPath:h,passes:f,at(u,d,m){let M=c(u);return M?o(M,a(d,m),90):null},get count(){return t.length},get fetched(){return e},get error(){return i},knownAt(u){let d=c(Pi)||t[0];return!!d&&Math.abs(u-d.epoch)<=Z3}}}var F=n=>document.querySelector(n),j3=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],Ps=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],Fo=[{label:"\xD71",mps:6},{label:"\xD75",mps:30},{label:"\xD720",mps:120}],gf="sunvisualizer:v1",Ye=new Date().getFullYear(),R={place:{name:"Paris",detail:"\xCEle-de-France, France",lat:48.8566,lon:2.3522,tz:"Europe/Paris"},month:1,day:1,minutes:720,view:"field",stars:!0,lines:!0,path:!0,planets:!0,sats:!1,wx:!1,sunOff:!1,playing:!1,speed:0,clouds:{},cloudAmt:.5,ghost:!0,nightPath:!0,biomeOn:!1,cloudQ:"normal"};function G1(){let n=Date.now(),t=R.place.tz?Zn(R.place.tz,n):Math.round(R.place.lon/15)*60,e=new Date(n+t*6e4);return{month:e.getUTCMonth()+1,day:e.getUTCDate(),minutes:e.getUTCHours()*60+e.getUTCMinutes()}}function T7(){try{let t=JSON.parse(localStorage.getItem(gf)||"null");if(t&&t.place&&Number.isFinite(t.place.lat)&&Number.isFinite(t.place.lon)){let e=typeof t.place.tz=="string"?t.place.tz:null;if(e)try{new Intl.DateTimeFormat("fr-FR",{timeZone:e})}catch{e=null}let i={name:String(t.place.name||"Lieu"),detail:String(t.place.detail||""),lat:Math.max(-90,Math.min(90,t.place.lat)),lon:((t.place.lon+180)%360+360)%360-180,tz:e},s={};if(t.clouds&&typeof t.clouds=="object"&&!Array.isArray(t.clouds))for(let r of e1)t.clouds[r.id]===!0&&(s[r.id]=!0);Object.assign(R,{place:i,view:["field","dome","moon"].includes(t.view)?t.view:"field",stars:t.stars!==!1,lines:t.lines!==!1,path:t.path!==!1,speed:Number.isInteger(t.speed)&&t.speed>=0&&t.speed<Fo.length?t.speed:0,clouds:s,cloudAmt:Number.isFinite(t.cloudAmt)?Math.max(0,Math.min(1,t.cloudAmt)):.5,ghost:t.ghost!==!1,nightPath:t.nightPath!==!1,biomeOn:t.biomeOn===!0,planets:t.planets!==!1,sats:t.sats===!0,wx:t.wx===!0,cloudQ:["eco","normal","high"].includes(t.cloudQ)?t.cloudQ:"normal"})}}catch{}let n=G1();R.month=n.month,R.day=n.day,R.minutes=n.minutes}function qe(){try{localStorage.setItem(gf,JSON.stringify({place:R.place,view:R.view,stars:R.stars,lines:R.lines,path:R.path,speed:R.speed,clouds:R.clouds,cloudAmt:R.cloudAmt,ghost:R.ghost,nightPath:R.nightPath,biomeOn:R.biomeOn,cloudQ:R.cloudQ,planets:R.planets,sats:!!R.sats,wx:!!R.wx}))}catch{}}var u2=n=>new Date(Date.UTC(Ye,n,0)).getUTCDate(),lr=B3({onData:()=>{fn=!0,typeof cr=="function"&&cr()}}),V1=O3(F("#wxFx")),N1=!1;async function Go(n){if(!R.wx)return;N1=!0,cr();let t=await lr.load(R.place.lat,R.place.lon,n);N1=!1,cr(),fn=!0,t==="error"&&!lr.hasFor(R.place.lat,R.place.lon)&&R.wx&&En("M\xE9t\xE9o indisponible : pas de connexion")}function cr(){let n=F("#wxSub");if(!n)return;let t="";if(!R.wx)t="Le temps qu\u2019il fait ici";else if(N1&&!lr.hasFor(R.place.lat,R.place.lon))t="Chargement\u2026";else if(!lr.hasFor(R.place.lat,R.place.lon))t="Hors connexion";else if(Rt&&Rt.wx&&Rt.wx.outside)t="Pas de pr\xE9vision pour cette date";else{let e=Math.round((Date.now()-lr.fetched)/6e4);t="Open-Meteo \xB7 "+(e<2?"\xE0 l\u2019instant":e<60?"il y a "+e+" min":"il y a "+Math.round(e/60)+" h")}n.textContent=t}var Q3="";function b7(n,t){let e=F("#wxPill"),i="";if(t)if(!n)i=lr.hasFor(R.place.lat,R.place.lon)?"":N1?"\u23F3||M\xE9t\xE9o\u2026":"";else if(n.outside)i="\u{1F4C5}||Pas de pr\xE9vision ce jour-l\xE0";else{let s=U3(n,Rt&&Rt.alt<-6);i=s.icon+"|"+s.temp+"\xB0|"+s.desc}if(i!==Q3&&(Q3=i,e.hidden=!i,document.body.classList.toggle("wxshow",!!i),i)){let[s,r,a]=i.split("|");F("#wxIc").textContent=s,F("#wxT").textContent=r,F("#wxD").textContent=a}}var je=F("#scene"),ht;try{ht=new s1(je)}catch(n){throw F("#fatal").hidden=!1,n}var He=null,Ue=!0,Rt=null,va=-24,Mf=90,Uo=.25,d2=Math.round((Mf-va)/Uo)+1,tf=new Array(d2);function e2(n){let t=tf[n];if(!t){let e=va+n*Uo,i=Gd(e),s=r=>r.map((a,o)=>Math.max(0,a-pi[o]));t={sunL:Eh(e),light:i,ng:{sun:i.sun,sinE:i.sinE,sky:s(i.sky),horizonSun:s(i.horizonSun),horizonAnti:s(i.horizonAnti)}},tf[n]=t}return t}var E1=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],vf=(n,t,e)=>({sun:E1(n.sun,t.sun,e),sinE:n.sinE+(t.sinE-n.sinE)*e,sky:E1(n.sky,t.sky,e),horizonSun:E1(n.horizonSun,t.horizonSun,e),horizonAnti:E1(n.horizonAnti,t.horizonAnti,e)});function xf(n){let t=(Math.max(va,Math.min(Mf,n))-va)/Uo,e=Math.min(d2-2,Math.floor(t)),i=t-e;return[e2(e),e2(e+1),i]}function Sf(n){let[t,e,i]=xf(n),s=t.sunL+(e.sunL-t.sunL)*i,r=wh(n,0,s);return{sunL:s,exposure:r.exposure,La:r.La,light:vf(t.light,e.light,i)}}function E7(n){let[t,e,i]=xf(n);return{skyL:t.sunL+(e.sunL-t.sunL)*i,light:vf(t.ng,e.ng,i)}}{let n=0,t=[];for(let i=0;i<d2;i++)t.push(i);t.sort((i,s)=>Math.abs(va+i*Uo+2)-Math.abs(va+s*Uo+2));let e=()=>{if(!(n>=t.length)){if(!oe&&!R.playing)for(let i=0;i<6&&n<t.length;i++)e2(t[n++]);setTimeout(e,40)}};setTimeout(e,1500)}function w7(n){let t=12.58-2.5*Math.log10(Math.max(n*.2,1e-7)),e=7.93-5*Math.log10(Math.pow(10,4.316-t/5)+1);return Math.max(-5,Math.min(6.3,e))}var _f=null,Ie=null;function Rs(){He=h1(Ye,R.month,R.day,R.place),Ie=Uh(Ye,R.month,R.day,R.place),ht.setMoonPath(Ie.alts,Ie.azs);let n=Jn(Ye,R.month,R.day,720,R.place.tz,Math.round(R.place.lon/15)*60);Ie.nextFull=is(n-432e5,180,1),Ie.nextNew=is(n-432e5,0,1);let t=new Date(Date.UTC(Ye,R.month-1,R.day-1));_f=h1(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),R.place),ht.setPath(He.alts,He.azs,He.step),P7(),C7()}function vn(){let n=Jn(Ye,R.month,R.day,R.minutes,R.place.tz,Math.round(R.place.lon/15)*60),t=oa(n,R.place.lat,R.place.lon),e=!!R.sunOff&&R.view==="field",i=e?Math.min(t.alt,-24):t.alt,s=Sf(i),r=ca(n,R.place.lat,R.place.lon),a=M3(n,R.place.lat,R.place.lon),o=x3(r.phaseAngle,r.dist),l=0,c=null;if(r.geoAlt>-14){let y=E7(r.alt);l=o*y.skyL,c=y.light}let h=l>0?wh(i,l,s.sunL):s,{exposure:f,La:u}=h,d=w7(u),m={alt:r.alt,geoAlt:r.geoAlt,az:r.az,dist:r.dist,semi:r.semi,phaseAngle:r.phaseAngle,irr:o,tint:S3,surge:M1(r.phaseAngle),light:c,trans:c?c.sun:bo(Math.max(r.alt,3)),tintT:R.view==="moon"&&R.moonTint?bo(Math.max(r.alt,.5)):null,poleAlt:a.alt,poleAz:a.az};ht.moonTint=!!R.moonTint;let M=Math.round((Date.UTC(Ye,R.month-1,R.day)-Date.UTC(Ye,0,1))/864e5),g=!!R.wx&&R.view==="field",p=g?lr.at(n,R.place.lat,R.place.lon):null;if(g){let y=I3(p);ht.setClouds(y.sel,.5,M*1440+R.minutes,y.amts)}else ht.setClouds(R.clouds,R.cloudAmt,M*1440+R.minutes);let v=R3(n);ht.setPlanets(v);for(let y of v)Object.assign(y,es(y.ra,y.dec,t.lst,R.place.lat));ht.setSky({sunAlt:i,sunAz:t.az,lst:t.lst,lat:R.place.lat,exposure:f,La:u,light:s.light,limMag:d,starsOn:R.stars,linesOn:R.lines&&R.stars,planetsOn:R.planets!==!1,moon:m}),ht.pathOn=R.path,ht.ghostOn=R.ghost&&!e,ht.nightPathOn=R.nightPath,Rt={...t,lim:d,moon:r,pole:a,planets:v,sunOff:e,wx:p,satLabels:Rt?Rt.satLabels:null},hr=0;let S=g?F3(p):null;S&&(S.wind=p&&!p.outside?p.wind:0,S.dim=i>0?1:i>-8?.75:.45,S.look=ht.look.pitch),V1.set(S);let _=F("#wxFog");if(S&&S.fog>.02){let y=ht.fog.color,T=x=>Math.round(255*Math.min(1,Math.pow(Math.max(0,x),1/2.2)));_.style.background=`linear-gradient(to bottom, rgba(${T(y.r)},${T(y.g)},${T(y.b)},${(S.fog*.55).toFixed(3)}) 0%, rgba(${T(y.r)},${T(y.g)},${T(y.b)},${(S.fog*.95).toFixed(3)}) 55%, rgba(${T(y.r)},${T(y.g)},${T(y.b)},${(S.fog*.8).toFixed(3)}) 100%)`,_.hidden=!1}else _.hidden=!0;b7(p,g),N7(),A7(),Ue=!0}var ef=null,nf=0;function A7(){let n=R.month*40+R.day,t=R.minutes,e=ef;if(ef={key:n,m:t},!e||R.view==="moon"||!He||He.noon==null)return;let i=e.m;if(e.key!==n){if(!R.playing&&!oe)return;i=t<720?e.m-1440:e.m+1440}if(Math.abs(t-i)>240&&!R.playing||t===i)return;let s=He.noon,r=s>=720?s-720:s+720,a=Math.min(t,i),o=Math.max(t,i),l=h=>[h-1440,h,h+1440].some(f=>f>a&&f<=o),c=l(s)?"noon":l(r)?"mid":null;if(c){for(let h of["#thumb","#thumbMini"]){let f=F(h);f.classList.remove("pass-noon","pass-mid"),f.offsetWidth,f.classList.add("pass-"+c)}clearTimeout(nf),nf=setTimeout(()=>{F("#thumb").classList.remove("pass-noon","pass-mid"),F("#thumbMini").classList.remove("pass-noon","pass-mid")},900),oe&&!R.playing&&R7()}}var sr=null;function R7(){try{if(navigator.vibrate){navigator.vibrate(12);return}if(!sr){sr=document.createElement("label"),sr.setAttribute("aria-hidden","true"),sr.style.cssText="position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden";let n=document.createElement("input");n.type="checkbox",n.setAttribute("switch",""),n.tabIndex=-1,sr.appendChild(n),document.body.appendChild(sr)}sr.click()}catch{}}function C1(n){return(Math.round(n*10)/10).toFixed(1).replace(".",",")+"\xB0"}function N7(){let n=Math.min(1439,Math.round(R.minutes)),t=R.view==="moon",e=Rt.moon,i=R.day+" "+Ps[R.month-1];F("#time").textContent=t?i:be(n),F("#timeMini").textContent=t?i:be(n),F("#clockSub").textContent=t?"\xE0 "+be(n):"heure locale";let s=ur(),r=Math.round(s.get()/s.len*1439);F("#slider").value=r,F("#sliderMini").value=r;let a=n3(Rt.geoAlt);if(t)F("#phase").innerHTML=Kn(e.elong)+v1(e.elong),F("#phaseDot").dataset.phase="moon",F("#phaseV").innerHTML=e.alt>-.3?`${Math.round(e.illum*100)} % \xB7 hauteur <b>${C1(e.alt)}</b>`:`${Math.round(e.illum*100)} % \xB7 sous l\u2019horizon`,F("#moonBit").hidden=!0;else{F("#phase").textContent=a,F("#phaseDot").dataset.phase=a,F("#phaseV").innerHTML=`hauteur <b>${C1(Rt.alt)}</b>`;let o=e.alt>0&&Rt.geoAlt<-.833;F("#moonBit").hidden=!o,o&&(F("#moonBitT").innerHTML=Kn(e.elong)+Math.round(e.illum*100)+" %")}if(F("#dir").textContent=Qs(Rt.az)+" \xB7 "+Math.round(Rt.az)+"\xB0",If(),oe&&Ff(oe.t),Z1(),w2(),He){let o=P1[Math.min(P1.length-1,Math.round(n/30))];t&&(o="#c9d2e3"),o&&(F("#thumb").style.background=o,F("#thumbMini").style.background=o),r3(He,n,Rt.alt),t&&a3(n,e.alt)}}function C7(){let n=He;F("#rise").textContent=n.polarDay?"Soleil de minuit":n.polarNight?"Nuit polaire":be(n.sunrise),F("#set").textContent=n.polarDay||n.polarNight?"\u2014":be(n.sunset),F("#len").textContent=u1(n.dayLength),F("#noon").textContent=be(n.noon)+" \xB7 "+C1(n.maxAlt),F("#dateLabel").textContent=R.day+" "+Ps[R.month-1],F("#placeName").value=R.place.name,F("#placeDetail").textContent=R.place.detail||"",s3(n,_f,Ie),zf(),Ta()}var P1=[];function P7(){let n=[];P1=[];for(let t=0;t<=48;t++){let e=Math.min(1439,t*30),i=Math.min(He.alts.length-1,Math.round(e/He.step)),s=He.alts[i],{exposure:r,La:a}=Sf(s),o=ts(35,90,s,16,6),l=ts(4,30,s,16,6),c=Qd([0,1,2].map(f=>.5*o[f]+.5*l[f]),r,a);if(s>0){let f=Math.min(1,s/45),u=[1,.8+.1*f,.42+.14*f],d=Math.min(1,s/5)*(.5+.12*f);c=c.map((m,M)=>m*(1-d)+u[M]*d)}let h=`rgb(${Math.round(c[0]*255)},${Math.round(c[1]*255)},${Math.round(c[2]*255)})`;P1.push(h),n.push(`${h} ${(e/1439*100).toFixed(2)}%`)}n2=`linear-gradient(90deg, ${n.join(",")})`,Ta()}var n2="";function Ta(){let n=F("#marks"),t=F("#ticks");n.innerHTML="";let e=(i,s,r)=>{if(i==null||i<0||i>1)return;let a=document.createElement("div");a.className="mark "+s,a.style.left=(i*100).toFixed(2)+"%",a.title=r,n.appendChild(a)};if(R.view==="moon"){ge||Li();let i=[];for(let l=0;l<=40;l++){let c=ge.start+(ge.end-ge.start)*l/40,h=ca(c,0,0).illum,f=Math.round(26+200*Math.pow(h,.8));i.push(`rgb(${f},${Math.round(f*1.02+6)},${Math.round(f*1.06+22)}) ${(l*2.5).toFixed(1)}%`)}let s=`linear-gradient(90deg, ${i.join(",")})`;F("#track").style.background=s,F("#trackMini").style.background=s;let r=l=>(l-ge.start)/(ge.end-ge.start),a=l=>{let c=R.place.tz?Zn(R.place.tz,l):Math.round(R.place.lon/15)*60,h=new Date(l+c*6e4);return h.getUTCDate()+" "+Ps[h.getUTCMonth()]},o=[[ge.start,Kn(0),"Nouvelle Lune"],[ge.q1,Kn(90),"Premier quartier"],[ge.full,Kn(180),"Pleine Lune"],[ge.q3,Kn(270),"Dernier quartier"],[ge.end,Kn(0),"Nouvelle Lune"]];for(let[l,,c]of o)e(r(l),"phase",c);t.innerHTML=o.map(([l,c])=>`<span class="pt" style="left:${(r(l)*100).toFixed(2)}%"><i>${c}</i>${a(l)}</span>`).join(""),t.classList.add("moon")}else{F("#track").style.background=n2,F("#trackMini").style.background=n2;let i=He;i&&(e(i.sunrise!=null?i.sunrise/1439:null,"rise","Lever du Soleil"),e(i.sunset!=null?i.sunset/1439:null,"set","Coucher du Soleil"),e(i.noon/1439,"noon","Midi solaire")),Ie&&(e(Ie.rise!=null?Ie.rise/1439:null,"moon","Lever de la Lune"),e(Ie.set!=null?Ie.set/1439:null,"moon","Coucher de la Lune")),t.classList.remove("moon"),t.innerHTML="<span>0h</span><span>3h</span><span>6h</span><span>9h</span><span>12h</span><span>15h</span><span>18h</span><span>21h</span><span>24h</span>"}}var sf=F("#labels"),w1=[];function D7(){let n=je.clientWidth,t=je.clientHeight,e=0,i=(o,l,c,h,f)=>{let u=w1[e];u||(u=document.createElement("div"),sf.appendChild(u),w1.push(u)),u.className="lbl "+h,f?u.innerHTML=c:u.textContent=c,u.style.transform=`translate(${(o*n).toFixed(1)}px, ${(l*t).toFixed(1)}px) translate(-50%, -50%)`,u.style.display="",e++},s=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],r=ht.view==="field";for(let[o,l]of s){let c=r?ht.skyPointScreen(-.4,l,.9):ht.skyPointScreen(-2.5,l,1.06);c.visible&&i(c.x,c.y,o,o.length===1?"card main":"card")}if(R.path&&ht.hourPoints)for(let o of ht.hourPoints){let l=ht.project(o.pos.clone().add(ht.sky.position),{}),c=ht.camera.getWorldDirection(o.pos.clone());o.pos.clone().add(ht.sky.position).sub(ht.camera.position).dot(c)>0&&l.visible&&l.x>-.1&&l.x<1.1&&l.y>-.1&&l.y<1.1&&i(l.x,l.y-.022,o.hour+"h","hour")}if(R.stars&&R.lines&&Rt&&Rt.lim>2.2)for(let o of Vd){if(o[4]>2)continue;let l=es(o[2],o[3],Rt.lst,R.place.lat);if(l.alt<4)continue;let c=ht.skyPointScreen(l.alt,l.az,.97);c.visible&&c.x>0&&c.x<1&&c.y>0&&c.y<1&&i(c.x,c.y,o[1],"const")}if(R.planets!==!1&&Rt&&Rt.planets&&R.view!=="moon")for(let o of Rt.planets){if(o.alt<.5||o.mag>Rt.lim-.3)continue;let l=ht.skyPointScreen(o.alt,o.az,.985);l.visible&&l.x>.02&&l.x<.98&&l.y>.03&&l.y<1&&i(l.x,l.y-14/Math.max(1,je.clientHeight),o.name,"planet")}if(Rt&&Rt.satLabels&&R.view!=="moon"){let o=0;for(let l of Rt.satLabels){if(l.minor&&o>=6)continue;let c=ht.skyPointScreen(l.alt,l.az,.98);c.visible&&c.x>.02&&c.x<.98&&c.y>.03&&c.y<1&&(l.minor&&o++,i(c.x,c.y-(l.minor?11:14)/Math.max(1,je.clientHeight),l.off?l.name+" \xB7 "+l.why:l.name,l.off?"sat off":l.minor?"sat minor":"sat"))}}if(St&&St.shadow&&St.shadow.alt>.5){let o=ht.skyPointScreen(St.shadow.alt,St.shadow.az,.98);o.visible&&o.x>.02&&o.x<.98&&o.y>.03&&o.y<1&&i(o.x,o.y,"<i></i><span>"+(St.shadow.enter?"entre dans l\u2019ombre":"sort de l\u2019ombre")+"</span>","pmshadow",!0)}if(Rt&&Rt.sunOff&&Rt.alt>-1){let o=ht.skyPointScreen(Rt.alt,Rt.az,.985);o.visible&&o.x>-.05&&o.x<1.05&&o.y>-.05&&o.y<1.05&&i(o.x,o.y,"<i></i><span>Soleil</span>","sunoff",!0)}let a=ht.ghostScreen&&ht.ghostScreen();if(a&&a.front&&Rt){let o=Math.round(-Rt.alt),l=Tf(),c=Math.min(.97,(t-(ht.bottomInset||0))/t-.03);a.y>c?a.x>.02&&a.x<.98&&i(Math.min(.78,Math.max(.22,a.x)),c-.02,`Soleil \xB7 ${o}\xB0 sous l\u2019horizon<small>${l}</small>${er.down}`,"ghost",!0):a.x>-.05&&a.x<1.05&&a.y>0&&i(Math.min(.78,Math.max(.22,a.x)),a.y+.045,`Soleil \xB7 ${o}\xB0 sous l\u2019horizon<small>${l}</small>`,"ghost",!0)}for(let o=e;o<w1.length;o++)w1[o].style.display="none";sf.style.setProperty("--constA",Rt?Math.max(0,Math.min(1,(Rt.lim-2.2)/2)):0)}var vi=new Map,ar=null,ha=null;je.addEventListener("pointerdown",n=>{if(je.setPointerCapture(n.pointerId),vi.set(n.pointerId,{x:n.clientX,y:n.clientY}),ha=vi.size===1?{x:n.clientX,y:n.clientY,t:performance.now()}:null,vi.size===2){let[t,e]=[...vi.values()];ar={d:Math.hypot(t.x-e.x,t.y-e.y),fov:ht.look.fov,zoom:ht.orbit.zoom,mz:ht.moonZoom}}p2()});je.addEventListener("pointermove",n=>{let t=vi.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,vi.size===2&&ar){let[s,r]=[...vi.values()],a=Math.hypot(s.x-r.x,s.y-r.y),o=ar.d/Math.max(a,1);ht.view==="field"?ht.look.fov=Math.max(25,Math.min(St?120:100,ar.fov*o)):ht.view==="moon"?ht.moonZoom=Math.max(.6,Math.min(4,ar.mz/o)):ht.orbit.zoom=Math.max(.45,Math.min(1.6,ar.zoom*o))}else if(vi.size===1&&ht.view!=="moon")if(ht.view==="field"){if(ht.sensorMode)return;let s=ht.look.fov/je.clientHeight;ht.look.yaw=(ht.look.yaw-e*s+360)%360,ht.look.pitch=Math.max(-15,Math.min(89,ht.look.pitch+i*s))}else ht.orbit.az=(ht.orbit.az+e*.35+360)%360,ht.orbit.el=Math.max(3,Math.min(88,ht.orbit.el+i*.3));Ue=!0});var yf=n=>{if(vi.delete(n.pointerId),vi.size<2&&(ar=null),n.type==="pointerup"&&ha&&vi.size===0&&R.view!=="moon"&&Math.hypot(n.clientX-ha.x,n.clientY-ha.y)<8&&performance.now()-ha.t<450&&ht.moonMesh.visible){let t=ht.project(ht.moonUniforms.center.value,{}),e=je.getBoundingClientRect();t.visible&&Math.hypot(t.x*e.width-(n.clientX-e.left),t.y*e.height-(n.clientY-e.top))<36&&Vn("moon")}ha=null};je.addEventListener("pointerup",yf);je.addEventListener("pointercancel",yf);je.addEventListener("wheel",n=>{n.preventDefault();let t=Math.exp(n.deltaY*.001);ht.view==="field"?ht.look.fov=Math.max(25,Math.min(St?120:100,ht.look.fov*t)):ht.view==="moon"?ht.moonZoom=Math.max(.6,Math.min(4,ht.moonZoom/t)):ht.orbit.zoom=Math.max(.45,Math.min(1.6,ht.orbit.zoom*t)),Ue=!0},{passive:!1});var Yh={};function Tf(){let n=He;if(!n||n.polarNight)return"pas de lever ce jour-l\xE0";if(n.sunrise!=null&&R.minutes<n.sunrise)return"lever \xE0 "+be(n.sunrise);let t=Ye+"/"+R.month+"/"+R.day+"/"+R.place.lat+","+R.place.lon;if(Yh.key!==t){let i=new Date(Ye,R.month-1,R.day+1);Yh={key:t,d:h1(i.getFullYear(),i.getMonth()+1,i.getDate(),R.place)}}let e=Yh.d;return e&&e.sunrise!=null?"lever demain \xE0 "+be(e.sunrise):n.sunset!=null?"couch\xE9 \xE0 "+be(n.sunset):""}function f2(){if(!Rt)return;ht.view==="moon"&&Vn("field");let n=Rt.alt<-.833;if(ht.view==="field"?(ht.look.yaw=Rt.az,ht.look.pitch=n&&R.ghost?Math.max(-15,Rt.alt*.5):Math.max(5,Math.min(30,Rt.alt*.45))):ht.orbit.az=(Rt.az+180+25)%360,n&&!R.ghost){let t=Tf();En(er.sun+"Le Soleil est sous l\u2019horizon"+(t?" \xB7 "+t:""))}Ue=!0}function bf(){if(!Rt)return;let n=Rt.moon;if(ht.view==="moon"&&Vn("field"),ht.view==="field"?(ht.look.yaw=n.az,ht.look.pitch=Math.max(5,Math.min(60,n.alt*.7)),ht.look.fov>60&&(ht.look.fov=60)):ht.orbit.az=(n.az+180+25)%360,n.alt<0){let t=Ie&&Ie.rise!=null?" \xB7 lever \xE0 "+be(Ie.rise):"";En(er.moon+"La Lune est sous l\u2019horizon"+t)}Ue=!0}F("#btnMoon").onclick=()=>{_i(!1),bf()};F("#mSun").onclick=()=>{_i(!1),f2()};function p2(){let n=F("#hint");n&&!n.hidden&&(n.classList.add("gone"),setTimeout(()=>n.hidden=!0,400))}var Es=["field","dome","moon"];function Vn(n){let t=R.view;R.view=n,ht.setView(n),document.body.dataset.view=n,Es.forEach((e,i)=>ws[i].setAttribute("aria-pressed",n===e)),D1(Es.indexOf(n),1),n==="moon"&&t!=="moon"&&(R.moonTint=!1,Wn()),n==="moon"&&(Li(),p2(),kf()),(t==="moon"||n==="moon")&&(Ns(),Ta()),t!==n&&requestAnimationFrame(dr),Wo(),Vo(),qe(),fn=!0,Ue=!0}var da=!1,rr=F("#seg"),Zh=F("#segPill"),ws=[F("#viewField"),F("#viewDome"),F("#viewMoon")];ws.forEach((n,t)=>{n.onclick=()=>{if(da){da=!1;return}Vn(Es[t])}});var R1=0,L7=[20,26,46,1],B7=[255,255,255,.72],I7=(n,t,e)=>`rgba(${n.map((i,s)=>s<3?Math.round(i+(t[s]-i)*e):(i+(t[s]-i)*e).toFixed(3)).join(",")})`;function D1(n,t){R1=n;let e=Math.min(2,Math.max(0,n)),i=Math.min(1,Math.floor(e)),s=e-i,r=ws[i],a=ws[i+1],o=r.offsetLeft+(a.offsetLeft-r.offsetLeft)*s+(n-e)*40,l=r.offsetWidth+(a.offsetWidth-r.offsetWidth)*s;Zh.style.width=l+"px",Zh.style.setProperty("--x",o-3+"px"),Zh.style.setProperty("--s",t),ws.forEach((c,h)=>{c.style.color=I7(B7,L7,Math.max(0,1-Math.abs(e-h)))})}{let n=null,t=()=>Math.max(1,(ws[2].offsetLeft-ws[0].offsetLeft)/2);rr.addEventListener("pointerdown",i=>{rr.setPointerCapture(i.pointerId),n={x:i.clientX,t:Es.indexOf(R.view),moved:!1,lastX:i.clientX,lastT:performance.now(),v:0}}),rr.addEventListener("pointermove",i=>{if(!n)return;let s=i.clientX-n.x;if(!n.moved&&Math.abs(s)<5)return;n.moved||(n.moved=!0,rr.classList.add("drag"));let r=performance.now();n.v=(i.clientX-n.lastX)/Math.max(1,r-n.lastT),n.lastX=i.clientX,n.lastT=r;let a=n.t+s/t();a<0?a=a*.25:a>2&&(a=2+(a-2)*.25),D1(a,1.08)});let e=i=>{if(n){if(!n.moved&&i&&i.type==="pointerup"){let s=0;ws.forEach((r,a)=>{i.clientX>=r.getBoundingClientRect().left&&(s=a)}),da=!0,setTimeout(()=>da=!1,350),Es[s]!==R.view&&Vn(Es[s])}else if(n.moved){rr.classList.remove("drag");let s=Math.round(Math.min(2,Math.max(0,R1)));n.v>.3?s=Math.min(2,Math.max(s,Math.floor(R1)+1)):n.v<-.3&&(s=Math.max(0,Math.min(s,Math.ceil(R1)-1))),da=!0,setTimeout(()=>da=!1,350);let r=Es[s];r!==R.view?Vn(r):D1(s,1)}n=null}};rr.addEventListener("pointerup",e),rr.addEventListener("pointercancel",e)}F("#btnSun").onclick=f2;function Wn(){F("#btnStars").setAttribute("aria-pressed",R.stars),F("#btnLines").setAttribute("aria-pressed",R.lines),F("#btnPath").setAttribute("aria-pressed",R.path),F("#btnPlanets").setAttribute("aria-pressed",R.planets!==!1),F("#btnTint").setAttribute("aria-pressed",!!R.moonTint),F("#btnLines").disabled=!R.stars,F("#btnSats").setAttribute("aria-pressed",!!R.sats),F("#btnOrient").setAttribute("aria-pressed",!!R.orient),F("#btnSunOff").setAttribute("aria-pressed",!!R.sunOff),F("#orientSun").setAttribute("aria-pressed",!!R.sunOff),F("#btnWx").setAttribute("aria-pressed",!!R.wx),document.body.classList.toggle("wx",!!R.wx),Vo()}F("#btnStars").onclick=()=>{R.stars=!R.stars,Wn(),qe(),vn()};F("#btnLines").onclick=()=>{R.lines=!R.lines,Wn(),qe(),vn()};F("#btnPath").onclick=()=>{R.path=!R.path,Wn(),qe(),vn()};F("#btnPlanets").onclick=()=>{R.planets=!R.planets,Wn(),qe(),vn()};function Ef(n){R.sunOff=n,Wn(),vn(),n&&Rt&&Rt.alt<-12&&En("Il fait d\xE9j\xE0 nuit : le ciel est le m\xEAme")}F("#btnSunOff").onclick=()=>Ef(!R.sunOff);F("#btnWx").onclick=()=>{R.wx=!R.wx,qe(),Wn(),cr(),R.wx?Go():V1.set(null),vn()};F("#orientSun").onclick=()=>Ef(!R.sunOff);var L1=F(".tools"),ma=F("#btnMore");ma.innerHTML='<span class="hb"><i></i><i></i><i></i></span><span class="dot"></span>';function _i(n){if(n){F7(),F("#menuCard").scrollTop=0,L1.style.setProperty("--mt",ma.offsetTop+"px");let t=0;for(let e of F("#menuCard").children)(e.offsetParent!==null||e.getClientRects().length)&&e.style.setProperty("--i",t++)}L1.classList.toggle("open",n),ma.setAttribute("aria-expanded",n),ma.setAttribute("aria-label",n?"Fermer le menu":"Menu")}function F7(){Wn(),N2(),typeof cr=="function"&&cr(),H1=null,requestAnimationFrame(Z1)}ma.onclick=()=>_i(!L1.classList.contains("open"));document.addEventListener("pointerdown",n=>{L1.classList.contains("open")&&(n.target.closest(".tools, .sheetwrap")||_i(!1))},!0);function Vo(){let n=R.view,t=n==="field"&&(j1()||R.sunOff||R.wx)||n!=="moon"&&R.sats||n!=="moon"&&(!R.path||!R.stars||R.stars&&!R.lines||R.planets===!1)||!R.ghost||!R.nightPath;ma.classList.toggle("has",t)}function W1(n){clearTimeout(n._ct),n._want=!0,n.classList.remove("closing"),n.hidden=!1,requestAnimationFrame(()=>{n._want&&n.classList.add("open")})}function q1(n,t){t.style.transform="",t.style.transition="",t.classList.remove("dragging"),n.style.background="",n.classList.remove("open"),n._want&&(n._want=!1,n.classList.add("closing"),clearTimeout(n._ct),n._ct=setTimeout(()=>{n.hidden=!0,n.classList.remove("closing")},260))}var jn=C3({getPlace:()=>R.place,onExit:n=>wf(n)});function U7(){jn.on||(Si(!1),_i(!1),p2(),jn.enter(Jn(Ye,R.month,R.day,R.minutes,R.place.tz,Math.round(R.place.lon/15)*60)),document.body.classList.add("sys"),F("#btnSystem").setAttribute("aria-pressed","true"),Wo())}function wf(n){if(!jn.on)return;let t=jn.localDate(jn.time);jn.exit(),document.body.classList.remove("sys"),F("#btnSystem").setAttribute("aria-pressed","false"),_i(!1),t.y===Ye&&(t.m!==R.month||t.d!==R.day)&&Cs(t.m,t.d,!0),n&&n!==R.view&&Vn(n),Wo(),dr(),fn=!0,Ue=!0}F("#btnSystem").onclick=()=>jn.on?wf():U7();var Oo=P3();function Wo(){let n=!!R.orient&&R.view==="field"&&!jn.on;F("#orientBar").hidden=!n,F("#aim").hidden=!n,ht.sensorMode!==n&&(ht.sensorMode=n,n||(ht.look.roll=0,ht.look.pitch=Math.max(-15,Math.min(89,ht.look.pitch))),Ue=!0)}function m2(){R.orient=!1,Oo.stop(),F("#btnOrient").setAttribute("aria-pressed","false"),Wo()}var Jh=!1;F("#btnOrient").onclick=async()=>{if(R.orient){m2();return}if(Jh)return;Jh=!0;let n=await Oo.start();if(Jh=!1,n!=="ok"){En(n==="denied"?"Acc\xE8s aux capteurs refus\xE9 : autorise \xAB Mouvement et orientation \xBB pour Safari":"Ce t\xE9l\xE9phone ne donne pas son orientation");return}R.orient=!0,Si(!1),A2(),R.view!=="field"&&Vn("field"),F("#btnOrient").setAttribute("aria-pressed","true"),Wo(),_i(!1),En("Pointe ton t\xE9l\xE9phone vers le ciel"),setTimeout(()=>{R.orient&&!Oo.fresh&&En("Aucun capteur ne r\xE9pond sur cet appareil")},2500)};F("#orientOff").onclick=m2;F("#orientCal").onclick=()=>{if(!Rt)return;let n=null;if(Rt.alt>-2)n={az:Rt.az,name:"le Soleil"};else if(Rt.moon&&Rt.moon.alt>0)n={az:Rt.moon.az,name:"la Lune"};else if(Rt.planets){let t=Rt.planets.filter(e=>e.alt>5).sort((e,i)=>e.mag-i.mag)[0];t&&(n={az:t.az,name:t.name})}if(!n){En("Rien \xE0 viser pour caler : ni Soleil, ni Lune, ni plan\xE8te au-dessus de l\u2019horizon");return}if(!Oo.calibrate(n.az)){En("Les capteurs ne r\xE9pondent pas encore");return}Ue=!0,En("Cal\xE9 sur "+n.name+" \u2713")};var Mn=K3({onData:()=>{g2="",xa()}}),g2="",hr=0,B1=!1,Pn=null,I1=!1,ga=0;function Af(){if(St)return St.t;let n=qo();return!R.playing&&!oe&&!Ke&&Math.abs(n-Date.now())<9e4?Date.now():n}async function M2(n){I1=!0,xa();let t=await Mn.load(n);I1=!1,xa(),t==="error"&&!Mn.count&&R.sats&&En("Satellites indisponibles : pas de connexion")}function xa(){let n=F("#satSub");if(!n)return;let t;R.sats?Mn.count?Mn.knownAt(Af())?Rt&&!(Rt.alt<-6||Rt.sunOff)?t="Visibles quand le ciel est sombre":t=ga?ga+" visible"+(ga>1?"s":"")+" en ce moment":"Aucun visible en ce moment":t="Positions inconnues \xE0 cette date":t=I1?"Chargement\u2026":"Hors connexion":t="ISS, Tiangong, Hubble\u2026",n.textContent=t}function F1(){B1&&(ht.setSats([]),ht.setSatPath(null),Rt&&(Rt.satLabels=null),B1=!1,Pn=null,ga=0,Ue=!0)}function O7(n){if(!R.sats||R.view==="moon"||!Rt||!Mn.count){F1();return}if(n<hr)return;hr=n+66;let t=Af();if(!Mn.knownAt(t)){F1();return}let e=R.place,i=Rt.alt<-6||Rt.sunOff,s=Mn.observe(t,e),r=[],a=[],o=null,l=0;for(let h of s)h.lit&&i&&h.alt>.5&&h.mag<=Rt.lim+(h.named?1:.3)?(r.push(h),l++,a.push(h.named?h:{...h,minor:!0})):h.id===Pi&&h.alt>0&&(r.push({alt:h.alt,az:h.az,mag:0,show:"ghost"}),a.push({...h,off:!0,why:h.lit?i?"encore trop p\xE2le":"invisible de jour":"dans l\u2019ombre"})),h.id===Pi&&(o=h);ht.setSats(r),St?Pn!==St.path&&(Pn=St.path,ht.setSatPath(St.path.pts)):o&&o.alt>0?(!Pn||t<Pn.t0-2e4||t>Pn.t1+2e4)&&(Pn=Mn.passPath(Pi,t,e),ht.setSatPath(Pn&&Pn.pts)):Pn&&(Pn=null,ht.setSatPath(null)),a.sort((h,f)=>(h.minor?1:0)-(f.minor?1:0)||h.mag-f.mag),Rt.satLabels=a;let c=r.length?"on":"";(r.length||B1)&&(Ue=!0),B1=!!c||!!Pn,l!==ga&&(ga=l,xa())}F("#btnSats").onclick=()=>{R.sats=!R.sats,qe(),Wn(),xa(),R.sats?M2():F1()};var Sa=F("#passSheet"),Rf=F("#passSheet .sheet"),rf=["dim.","lun.","mar.","mer.","jeu.","ven.","sam."];function As(n){let t=R.place.tz?Zn(R.place.tz,n):Math.round(R.place.lon/15)*60,e=new Date(n+t*6e4);return{y:e.getUTCFullYear(),m:e.getUTCMonth()+1,d:e.getUTCDate(),wd:e.getUTCDay(),min:e.getUTCHours()*60+e.getUTCMinutes(),sec:e.getUTCSeconds()}}function Nf(n,t){let e=Date.UTC(n.y,n.m-1,n.d),i=Date.UTC(t.y,t.m-1,t.d),s=Math.round((e-i)/864e5),r=n.min>=1020?"Ce soir":n.min<300?"Cette nuit":"Aujourd\u2019hui";return s===0?r:s===1?n.min<300?"Cette nuit":n.min>=1020?"Demain soir":"Demain matin":rf[n.wd].charAt(0).toUpperCase()+rf[n.wd].slice(1)+" "+n.d+" "+Ps[n.m-1]}var v2=n=>n<-3?"\xE9clatante":n<-2?"tr\xE8s brillante":n<-.5?"brillante":"discr\xE8te",z7=["nord","nord-est","est","sud-est","sud","sud-ouest","ouest","nord-ouest"],x2=n=>z7[Math.round((n%360+360)%360/45)%8].replace("-","\u2011"),Cf=n=>n[0]==="e"||n[0]==="o",k7=n=>{let t=x2(n);return Cf(t)?"de l\u2019"+t:"du "+t},H7=n=>{let t=x2(n);return Cf(t)?"vers l\u2019"+t:"vers le "+t},ua=[];function af(){let n=F("#passList");if(F("#passIntro").textContent="Depuis "+R.place.name+", ces 4 prochains jours",!Mn.count){n.innerHTML=`<div class="passempty">${I1?"Chargement des orbites\u2026":"Orbites indisponibles : v\xE9rifie la connexion"}</div>`;return}let t=Date.now()-5*6e4;if(!Mn.knownAt(t)){n.innerHTML='<div class="passempty">Orbites trop anciennes : connecte-toi pour les mettre \xE0 jour</div>';return}if(ua=Mn.passes(Pi,t,R.place,s=>oa(s,R.place.lat,R.place.lon).alt,4),!ua.length){n.innerHTML='<div class="passempty">Aucun passage visible ces 4 prochains jours.<br>L\u2019ISS ne se voit que le soir ou le matin, quand elle est \xE9clair\xE9e et que le ciel est sombre.</div>';return}let e=As(Date.now()),i=ua.reduce((s,r)=>r.mag<s.mag?r:s,ua[0]);n.innerHTML=ua.map((s,r)=>{let a=As(s.start),o=As(s.end),l=Math.max(1,Math.round((s.end-s.start)/6e4));return`<div class="pass${s===i?" best":""}"><div class="pt"><b>${Nf(a,e)} \xB7 <em>${be(a.min)}</em></b><small>${l} min \xB7 monte \xE0 ${Math.round(s.maxAlt)}\xB0 \xB7 ${k7(s.from)} ${H7(s.to)}<br>${v2(s.mag)} (${s.mag.toFixed(1).replace(".",",").replace("-","\u2212")})${s===i?" \xB7 le plus beau":""}</small></div><button class="go" data-i="${r}">Voir</button></div>`}).join("")}function G7(){_i(!1),af(),W1(Sa),(!Mn.count||Date.now()-Mn.fetched>12*36e5)&&M2().then(()=>{Sa.hidden||af()})}function X1(){q1(Sa,Rf)}F("#btnPasses").onclick=G7;F("#passSheet .close").onclick=X1;Sa.addEventListener("click",n=>{n.target===Sa&&X1()});K1(Sa,Rf,[F("#passSheet .grab"),F("#passSheet header")],X1);F("#passList").addEventListener("click",n=>{let t=n.target.closest(".go");if(!t)return;let e=ua[+t.dataset.i];e&&(X1(),W7(e))});var St=null,U1=[1,5,20],Pf=F("#passMode"),zo=Math.PI/180,Kh=n=>String(n).padStart(2,"0"),O1=(n,t)=>{let e=n*zo,i=t*zo;return[Math.cos(e)*Math.sin(i),Math.cos(e)*Math.cos(i),Math.sin(e)]},z1=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ma=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],i2=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]};function V7(){let n=St.pass,t=St.path.pts.filter(u=>u.alt>3);if(!t.length)return{yaw:n.maxAz,pitch:20,fov:100};let e=t.map(u=>u.t>=n.start&&u.t<=n.end?2:1),i=0;t.forEach((u,d)=>{Math.abs(u.t-n.start)<Math.abs(t[i].t-n.start)&&(i=d)}),e[i]+=40;let s=t.map(u=>O1(u.alt,u.az)),r=[0,0,0];s.forEach((u,d)=>{r=[r[0]+u[0]*e[d],r[1]+u[1]*e[d],r[2]+u[2]*e[d]]}),r=i2(r);let a=(Math.atan2(r[0],r[1])/zo+360)%360,o=je.clientWidth,l=je.clientHeight,c=o/Math.max(1,l),h=Math.max(.35,(l-(ht.topInset||0)-(ht.bottomInset||0))/l),f=null;for(let u=60;u<=120;u+=10){let d=Math.tan(u*zo/2),m=d*c;for(let M=-60;M<=60;M+=10){let g=(a+M+360)%360;for(let p=6;p<=72;p+=6){let v=O1(p,g),S=i2(z1(v,[0,0,1])),_=z1(S,v),y=0;s.forEach((x,b)=>{let N=Ma(x,v),w=b===i?.7:.88;N>.1&&Math.abs(Ma(x,S)/N)<m*w&&Math.abs(Ma(x,_)/N)<d*h*w&&(y+=e[b])});let T=y*1e3-u*2-Math.abs(M)*.1;(!f||T>f.key)&&(f={key:T,yaw:g,pitch:p,fov:u})}}}return f}function S2(){let n=As(St.t),t=n.min+(n.sec+St.t%1e3/1e3)/60;n.m!==R.month||n.d!==R.day?(R.minutes=t,Cs(n.m,n.d,!0)):(R.minutes=t,fn=!0),hr=0}function s2(n){let t=As(n);return Kh(Math.floor(t.min/60))+":"+Kh(t.min%60)+":"+Kh(t.sec)}function _a(){if(!St)return;let{t0:n,t1:t}=St.path,e=Math.max(0,Math.min(1,(St.t-n)/(t-n)));F("#pmThumb").style.left=e*100+"%",F("#pmFill").style.width=e*100+"%",F("#pmTime").textContent=s2(St.t);let i=Mn.at(Pi,St.t,R.place);if(i){St.cur=i,F("#pmAlt").textContent=i.alt>0?Math.round(i.alt)+"\xB0":"sous l\u2019horizon",F("#pmDir").textContent=x2(i.az);let s=Rt&&(Rt.alt<-6||Rt.sunOff),r=i.lit&&s&&i.alt>.5&&Rt&&i.mag<=Rt.lim+1,a=i.mag.toFixed(1).replace(".",",").replace("-","\u2212");F("#pmMagL").textContent=i.alt>0&&i.lit?"\xE9clat "+a:"\xE9clat",F("#pmMag").textContent=i.alt<=0?"\u2014":i.lit?s?r?v2(i.mag):"trop p\xE2le":"ciel clair":"dans l\u2019ombre"}F("#pmPlay").textContent=St.playing?"\u23F8":"\u25B6",F("#pmPlay").setAttribute("aria-label",St.playing?"Pause":"Lecture")}function W7(n){if(St&&Df(),As(n.start).y!==Ye){En("Ce passage tombe l\u2019an prochain");return}let e=Mn.passPath(Pi,n.maxT,R.place);if(!e){En("Passage introuvable");return}ht.sensorMode&&m2(),_i(!1),St={pass:n,path:e,t:e.t0,playing:!1,speed:1,follow:!1,cur:null,last:0,prev:{month:R.month,day:R.day,minutes:R.minutes,view:R.view,look:{...ht.look},playing:R.playing,sats:R.sats}},St.shadow=null;let i=e.pts;for(let c=1;c<i.length;c++)if(i[c-1].lit!==i[c].lit&&i[c].alt>0){let h=i[c-1].t,f=i[c].t,u=i[c-1].lit;for(;f-h>1e3;){let m=(h+f)/2,M=Mn.at(Pi,m,R.place);M&&M.lit===u?h=m:f=m}let d=Mn.at(Pi,f,R.place);d&&(St.shadow={t:f,alt:d.alt,az:d.az,enter:u});break}R.playing&&Si(!1),R.sats||(R.sats=!0,qe(),Wn()),R.view!=="field"&&Vn("field"),document.body.classList.add("passmode"),Pf.hidden=!1;let s=As(n.start);F("#pmWhen").textContent=Nf(s,As(Date.now())).toLowerCase()+" \xB7 "+be(s.min)+" \xB7 "+v2(n.mag),F("#pmT0").textContent="lever "+s2(e.t0).slice(0,5),F("#pmT1").textContent="coucher "+s2(e.t1).slice(0,5);let r=e.t1-e.t0,a=F("#pmLit");a.style.left=(n.start-e.t0)/r*100+"%",a.style.width=(n.end-n.start)/r*100+"%";let o=F("#pmShadow");o.hidden=!St.shadow,St.shadow&&(o.style.left=(St.shadow.t-e.t0)/r*100+"%",o.setAttribute("data-k",St.shadow.enter?"in":"out")),F("#pmSpeed").textContent="\xD7"+U1[St.speed],F("#pmFollow").setAttribute("aria-pressed","false"),dr();let l=V7();ht.look.yaw=l.yaw,ht.look.pitch=l.pitch,ht.look.fov=l.fov,ht.look.roll=0,St.wide=l,g2="",hr=0,Pn=null,S2(),_a(),Ue=!0}function Df(){if(!St)return;let n=St.prev;St=null,document.body.classList.remove("passmode"),Pf.hidden=!0,R.sats=n.sats,qe(),Wn(),xa(),R.sats||F1(),R.minutes=n.minutes,Cs(n.month,n.day,!0),R.view!==n.view&&Vn(n.view),Object.assign(ht.look,n.look),g2="",hr=0,Pn=null,dr(),n.playing&&Si(!0),fn=!0,Ue=!0}function $1(n){St.t=Math.max(St.path.t0,Math.min(St.path.t1,n)),S2(),_a()}function Lf(n){St&&(St.playing=n,n&&St.t>=St.path.t1-500&&$1(St.path.t0),_a())}function q7(n){if(St){if(St.playing){let t=St.t+n*1e3*U1[St.speed];t>=St.path.t1?($1(St.path.t1),St.playing=!1,_a()):(St.t=t,S2(),performance.now()-St.last>90&&(St.last=performance.now(),_a()))}if(!St.follow&&St.playing&&St.cur&&St.cur.alt>0&&performance.now()-ht.lastInput>2500){let t=ht.look,e=je.clientHeight,i=je.clientWidth,s=O1(t.pitch,t.yaw),r=i2(z1(s,[0,0,1])),a=z1(r,s),o=O1(St.cur.alt,St.cur.az),l=Ma(o,s),c=Math.tan(t.fov*zo/2),h=Math.max(.35,(e-(ht.topInset||0)-(ht.bottomInset||0))/e),f=l>0?Ma(o,r)/l/(c*i/e):9,u=l>0?Ma(o,a)/l/(c*h):9,d=Math.max(Math.abs(f),Math.abs(u));if(d>.82?St.chase=!0:d<.55&&(St.chase=!1),St.chase){let m=1-Math.exp(-n*2.2),M=(St.cur.az-t.yaw+540)%360-180;t.yaw=(t.yaw+M*m+360)%360,t.pitch+=(Math.max(6,Math.min(72,St.cur.alt))-t.pitch)*m,Ue=!0}}if(St.follow&&St.cur&&St.cur.alt>-2){let t=ht.look,e=1-Math.exp(-n*6),i=(St.cur.az-t.yaw+540)%360-180,s=Math.max(4,Math.min(80,St.cur.alt));(Math.abs(i)>.01||Math.abs(s-t.pitch)>.01)&&(t.yaw=(t.yaw+i*e+360)%360,t.pitch+=(s-t.pitch)*e,t.fov>60&&(t.fov+=(60-t.fov)*e),Ue=!0)}}}F("#pmClose").onclick=Df;F("#pmPlay").onclick=()=>Lf(!St.playing);F("#pmRestart").onclick=()=>{St&&$1(St.path.t0)};F("#pmSpeed").onclick=()=>{St&&(St.speed=(St.speed+1)%U1.length,F("#pmSpeed").textContent="\xD7"+U1[St.speed])};F("#pmFollow").onclick=()=>{St&&(St.follow=!St.follow,F("#pmFollow").setAttribute("aria-pressed",String(St.follow)),!St.follow&&St.wide&&X7(St.wide),hr=0,_a())};function X7(n){let t=ht.look,e={yaw:t.yaw,pitch:t.pitch,fov:t.fov},i=performance.now(),s=(n.yaw-e.yaw+540)%360-180,r=a=>{if(!St||St.follow)return;let o=Math.min(1,(a-i)/450),l=1-Math.pow(1-o,3);t.yaw=(e.yaw+s*l+360)%360,t.pitch=e.pitch+(n.pitch-e.pitch)*l,t.fov=e.fov+(n.fov-e.fov)*l,Ue=!0,o<1&&requestAnimationFrame(r)};requestAnimationFrame(r)}{let n=F("#pmTrack"),t=!1,e=!1,i=r=>{let a=n.getBoundingClientRect(),o=Math.max(0,Math.min(1,(r.clientX-a.left)/a.width));$1(St.path.t0+o*(St.path.t1-St.path.t0))};n.addEventListener("pointerdown",r=>{St&&(t=!0,e=St.playing,St.playing=!1,n.setPointerCapture(r.pointerId),i(r))}),n.addEventListener("pointermove",r=>{t&&St&&i(r)});let s=()=>{t&&(t=!1,St&&e&&Lf(!0))};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}je.addEventListener("pointerdown",()=>{St&&St.follow&&(St.follow=!1,F("#pmFollow").setAttribute("aria-pressed","false"))});var ko=F("#setSheet"),Bf=F("#setSheet .sheet");function $7(){F("#setGhost").checked=R.ghost,F("#setNightPath").checked=R.nightPath,F("#setBiome").checked=R.biomeOn,Y1(),W1(ko)}function _2(){q1(ko,Bf)}F("#btnSettings").onclick=()=>{_i(!1),$7()};F("#setSheet .close").onclick=_2;ko.addEventListener("click",n=>{n.target===ko&&_2()});F("#setGhost").onchange=n=>{R.ghost=n.target.checked,qe(),Vo(),vn()};F("#setNightPath").onchange=n=>{R.nightPath=n.target.checked,qe(),Vo(),vn()};F("#setBiome").onchange=n=>{R.biomeOn=n.target.checked,qe(),y2(),Y1()};F("#cloudQ").onclick=n=>{let t=n.target.closest("button")?.dataset.q;!t||t===R.cloudQ||(R.cloudQ=t,qe(),ht.setCloudQuality(t),Y1(),vn())};var Y7={eco:"Nuages plus simples, pour \xE9conomiser la batterie",normal:"\xC9quilibre entre beaut\xE9 et batterie",high:"Rendu le plus spectaculaire : le t\xE9l\xE9phone peut chauffer en lecture prolong\xE9e"};function Y1(){F("#cloudQ").querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.q===R.cloudQ))),F("#cqSub").textContent=Y7[R.cloudQ];let n=Dh(R.place.lat,R.place.lon);F("#biomeSub").textContent=R.biomeOn?"Ici : "+c3[n].name.toLowerCase()+" ("+R.place.name+")":"D\xE9sert, glace, savane, for\xEAt du Nord\u2026 d\u2019apr\xE8s le climat du lieu choisi"}function y2(){ht.setBiome(R.biomeOn?Dh(R.place.lat,R.place.lon):"M"),Ue=!0}F("#btnTint").onclick=()=>{R.moonTint=!R.moonTint,Wn(),qe(),vn()};document.addEventListener("touchstart",()=>{},{passive:!0});var fn=!1;function Z7(){fn=!0}var Bo=F("#scrubTip"),J7=F("#scrubTime"),of=F("#scrubFine"),T2=[{wrap:F("#trackwrap"),tw:F("#thumbWrap"),pos:F("#tpos"),input:F("#slider"),w:0,left:0},{wrap:F("#trackwrapMini"),tw:F("#thumbWrapMini"),pos:F("#tposMini"),input:F("#sliderMini"),w:0,left:0}],K7={len:1439,lo:0,hi:1439,slow:1,get:()=>R.minutes,set:n=>{R.minutes=n},fmt:n=>be(Math.min(1439,Math.round(n)))},Di={len:42524,lo:0,hi:42524,slow:12,get:()=>Q7(),set:n=>t9(n),fmt:()=>R.day+" "+Ps[R.month-1]+" \xB7 "+be(Math.round(R.minutes))},ur=()=>R.view==="moon"?Di:K7;function b2(){for(let n of T2){let t=n.tw.getBoundingClientRect();n.w=t.width,n.left=t.left}}function If(){let n=ur(),t=Math.max(0,Math.min(1,n.get()/n.len));for(let e of T2)e.w||b2(),e.pos.style.transform="translate3d("+(t*e.w).toFixed(2)+"px,0,0)"}var Ke=null;function r2(n,t=260){Ke={from:ur().get(),target:n,t0:performance.now(),ms:t,D:ur()}}function j7(n){if(!Ke)return;let t=Math.max(0,Math.min(1,(n-Ke.t0)/Ke.ms)),e=1-Math.pow(1-t,3);Ke.D.set(Io(Ke.D,Ke.from+(Ke.target-Ke.from)*e)),fn=!0,t>=1&&(Ke.D.set(Math.round(Ke.target)),Ke=null,oe||(qe(),Ns()))}var oe=null,Io=(n,t)=>Math.max(n.lo,Math.min(n.hi,t));function Ff(n){let t=ur();J7.textContent=t.fmt(t.get());let e=n.wrap.getBoundingClientRect(),i=n.left+Math.max(0,Math.min(1,t.get()/t.len))*n.w,s=Bo.offsetWidth||70,r=Math.max(6,Math.min(innerWidth-s-6,i-s/2));Bo.style.transform="translate3d("+r.toFixed(1)+"px,"+(Math.min(e.top,oe?oe.fy-34:e.top)-Bo.offsetHeight-14).toFixed(1)+"px,0)"}for(let n of T2){n.wrap.addEventListener("pointerdown",e=>{if(e.button>0||oe)return;e.preventDefault(),b2();try{n.wrap.setPointerCapture(e.pointerId)}catch{}R.playing&&Si(!1);let i=ur(),s=n.left+i.get()/i.len*n.w,r=Math.abs(e.clientX-s)<=24;oe={t:n,D:i,id:e.pointerId,x:e.clientX,fy:e.clientY,y0:e.clientY,fine:1,moved:!1,off:r?s-e.clientX:0},n.tw.classList.add("holding"),r?Ke=null:r2(Io(i,(e.clientX-n.left)/n.w*i.len)),of.textContent="",Ff(n),Bo.classList.add("on")}),n.wrap.addEventListener("pointermove",e=>{if(!oe||oe.id!==e.pointerId)return;let i=oe.D,s=e.clientX-oe.x;if(oe.x=e.clientX,e.clientY!==oe.fy&&(oe.fy=e.clientY,fn=!0),!s&&!oe.moved)return;oe.moved=!0,Ke&&(i.set(Ke.target),Ke=null,oe.off=n.left+i.get()/i.len*n.w-oe.x);let r=oe.y0-e.clientY,a=r>190?.125:r>120?.25:r>55?.5:1;a!==oe.fine&&(oe.fine=a,of.textContent=a===1?"":a===.5?"R\xE9glage fin \xD7\xBD":a===.25?"R\xE9glage tr\xE8s fin \xD7\xBC":"R\xE9glage extra-fin \xD7\u215B");let o;a<1?(o=i.get()+s/n.w*i.len*a,oe.off=n.left+o/i.len*n.w-e.clientX):(oe.off-=oe.off*Math.min(1,Math.abs(s)/70),oe.off<0?oe.off=Math.max(oe.off,-Math.max(0,n.left+n.w-e.clientX)):oe.off>0&&(oe.off=Math.min(oe.off,Math.max(0,e.clientX-n.left))),Math.abs(oe.off)<.3&&(oe.off=0),o=(e.clientX+oe.off-n.left)/n.w*i.len),i.set(Io(i,o)),fn=!0});let t=e=>{if(!oe||oe.id!==e.pointerId)return;let i=oe.D;n.tw.classList.remove("holding"),Bo.classList.remove("on"),oe=null,!Ke&&(i.set(Math.round(i.get())),fn=!0,qe(),Ns())};n.wrap.addEventListener("pointerup",t),n.wrap.addEventListener("pointercancel",t),n.wrap.addEventListener("lostpointercapture",t),n.input.addEventListener("input",()=>{let e=ur();e.set(Io(e,+n.input.value/1439*e.len)),R.playing&&Si(!1),Ns(),vn()})}var ge=null;function qo(){return Jn(Ye,R.month,R.day,R.minutes,R.place.tz,Math.round(R.place.lon/15)*60)}function Li(){let n=qo();if(ge&&ge.place===R.place&&n>=ge.start&&n<ge.end)return!1;let t=y3(n);t.place=R.place,t.len=(t.end-t.start)/6e4;let e=Math.round(R.place.lon/15)*60,i=Jn(Ye,1,1,0,R.place.tz,e),s=Jn(Ye,12,31,1439,R.place.tz,e);return Di.len=t.len,Di.lo=Math.max(0,(i-t.start)/6e4),Di.hi=Math.min(t.len,(s-t.start)/6e4),ge=t,R.view==="moon"&&Ta(),!0}function Q7(){return ge||Li(),(qo()-ge.start)/6e4}var k1=!1,a2=0;function t9(n){ge||Li();let t=ge.start+n*6e4,e=R.place.tz?Zn(R.place.tz,t):Math.round(R.place.lon/15)*60,i=new Date(t+e*6e4),s=i.getUTCMonth()+1,r=i.getUTCDate();if(R.minutes=(t+e*6e4-Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()))/6e4,s!==R.month||r!==R.day){if(R.month=s,R.day=r,F("#dateLabel").textContent=R.day+" "+Ps[R.month-1],k1=!0,R.view==="moon"){let a=Ie;Ie=Uh(Ye,R.month,R.day,R.place),a&&(Ie.nextFull=a.nextFull,Ie.nextNew=a.nextNew),zf(!0)}clearTimeout(a2),a2=setTimeout(()=>{!oe&&!R.playing&&Ns()},220)}}function E2(){return Math.abs(qo()-Date.now())<9e4}function w2(){let n=!E2();F("#nowBadge").hidden=!n,F(".clock").classList.toggle("away",n)}function Uf(){R.playing&&Si(!1);let n=G1();if(R.view==="moon"){let t=Date.now();ge&&t>=ge.start&&t<ge.end&&n.month===R.month?r2(Io(Di,(t-ge.start)/6e4),420):(R.month=n.month,R.day=n.day,R.minutes=n.minutes,ge=null,Li(),Rs(),Ta(),fn=!0)}else(n.month!==R.month||n.day!==R.day)&&(R.month=n.month,R.day=n.day,Rs()),r2(n.minutes,420);qe()}F("#time").onclick=Uf;F("#nowBadge").onclick=Uf;function A2(){if(new Date().getFullYear()!==Ye){location.reload();return}let n=G1(),t=n.month!==R.month||n.day!==R.day;R.month=n.month,R.day=n.day,R.minutes=n.minutes,t&&Rs(),R.view==="moon"&&(Li(),Ta()),fn=!0}setInterval(()=>{!R.playing&&!oe&&!Ke&&E2()&&A2(),w2()},15e3);var lf=!1;document.addEventListener("visibilitychange",()=>{if(document.hidden){lf=E2(),R.playing&&Si(!1);return}lf&&!oe&&A2(),w2(),R.wx&&Go()});function Ns(){clearTimeout(a2),k1&&(k1=!1,Rs(),fn=!0)}function Si(n){R.playing=typeof n=="boolean"?n:!R.playing,R.playing||setTimeout(Ns,0);for(let t of[F("#btnPlay"),F("#btnPlayMini")])t.classList.toggle("playing",R.playing),t.setAttribute("aria-label",R.playing?"Pause":"Lecture");c2=performance.now()}F("#btnPlay").onclick=()=>Si();F("#btnPlayMini").onclick=()=>Si();function Of(){F("#btnSpeed").textContent=Fo[R.speed].label}F("#btnSpeed").onclick=()=>{R.speed=(R.speed+1)%Fo.length,Of(),qe()};var jh=(n,t)=>{let e=n*Math.PI/180,i=t*Math.PI/180;return[Math.sin(i)*Math.cos(e),Math.sin(e),-Math.cos(i)*Math.cos(e)]};function e9(){let n=Rt.moon;return _3(jh(n.alt,n.az),jh(Rt.alt,Rt.az),jh(Rt.pole.alt,Rt.pole.az),n.dist)}var H1=null,fa=null,cf=0;function n9(){let n=F("#moonBig").getBoundingClientRect(),t=F("#more").getBoundingClientRect();return n.height>0&&n.bottom>t.top&&n.top<t.bottom}function Z1(){if(!Rt||!Rt.moon||!t2.ready)return;let n=Rt.moon,t=e9(),e=Math.round(n.elong*2)+":"+Math.round(t.rotN*30);if(e!==H1&&R.view!=="moon"&&document.querySelector(".tools.open")&&(H1=e,Oh(F("#moonIcon"),t,n.phaseAngle,t2)),R.view==="moon"){F("#mPhase").textContent=v1(n.elong),F("#mIllum").textContent=Math.round(n.illum*100)+" %";let i=n.age;F("#mAge").textContent=(Math.round(i*10)/10).toFixed(1).replace(".",",")+" j",F("#mDist").textContent=Math.round(n.dist).toLocaleString("fr-FR")+" km"+(n.dist<362e3&&Math.abs(n.elong-180)<25?" \xB7 Super Lune":""),Hf();let s=F("#moonNote");R.moonTint&&n.alt<-.3?(s.hidden=!1,s.textContent="sous l\u2019horizon"+(Ie&&Ie.rise!=null?" \xB7 lever \xE0 "+be(Ie.rise):"")):s.hidden=!0}else F("#moonNote").hidden=!0;if(pa.mode()==="open"||!fa){let i=Math.round(n.elong*2)+":"+Math.round(t.rotN*20),s=oe||R.playing||Ke,r=performance.now();i!==fa&&(!s||r-cf>250)&&(!fa||n9())&&(cf=r,fa=i,Oh(F("#moonBig"),t,n.phaseAngle,t2),F("#mhName").textContent=v1(n.elong),F("#mhSub").textContent=`\xC9clair\xE9e \xE0 ${Math.round(n.illum*100)} % \xB7 ${(Math.round(n.age*10)/10).toFixed(1).replace(".",",")} jours`)}}var Qh=0;F("#more").addEventListener("scroll",()=>{Qh||(Qh=requestAnimationFrame(()=>{Qh=0,Z1()}))},{passive:!0});var t2=T3("assets/moon-small.jpg",()=>{H1=fa=null,Z1(),Ue=!0});function or(n,t=!0){if(n==null)return"\u2014";let e=R.place.tz?Zn(R.place.tz,n):Math.round(R.place.lon/15)*60,i=new Date(n+e*6e4),s=i.getUTCDate()+" "+Ps[i.getUTCMonth()];return t?s+" \xB7 "+be(i.getUTCHours()*60+i.getUTCMinutes()):s}function zf(n){let t=Ie;if(!t)return;let e=(a,o,l,c,h,f)=>`<div class="r${h?" key":""}${f?" "+f:""}"><i style="background:${a}"></i><span>${o}${l?`<small>${l}</small>`:""}</span><b>${c}</b></div>`,i=a=>a==null?"":`vers ${Qs(a).toLowerCase()} \xB7 ${Math.round(a)}\xB0`,s="";t.alwaysUp?s+=e("#dfe6f5","Lune visible toute la journ\xE9e","Elle ne se couche pas ce jour-l\xE0","24h/24",!0):t.neverUp&&(s+=e("#5b6584","Pas de Lune ce jour-l\xE0","Elle reste sous l\u2019horizon","\u2014",!0));let r=[];if(t.rise!=null&&r.push([t.rise,e("#dfe6f5","Lever de la Lune",i(t.riseAz),be(t.rise),!0)]),t.set!=null&&r.push([t.set,e("#8a93ad","Coucher de la Lune",i(t.setAz),be(t.set),!0)]),t.maxAlt>0&&t.maxMin!=null&&r.push([t.maxMin,e("#b9c4dc","Lune au plus haut",`${C1(t.maxAlt).replace("\xB0","")}\xB0 au-dessus de l\u2019horizon`,be(t.maxMin))]),r.sort((a,o)=>a[0]-o[0]),s+=r.map(a=>a[1]).join(""),s+=e("#f3f0e0","Prochaine pleine Lune","",or(t.nextFull),!1,"sunonly"),s+=e("#3a4260","Prochaine nouvelle Lune","",or(t.nextNew),!1,"sunonly"),F("#tlMoon").innerHTML=s,n){Ph(t),F("#mRise").textContent=t.rise!=null?be(t.rise):"\u2014",F("#mSet").textContent=t.set!=null?be(t.set):"\u2014";return}kf(),fa=null,F("#mRise").textContent=t.rise!=null?be(t.rise):"\u2014",F("#mSet").textContent=t.set!=null?be(t.set):"\u2014"}F("#moonHero").onclick=()=>{R.view!=="moon"&&Vn("moon")};var i9=31.08,hf=n=>(Math.round(n*10)/10).toFixed(1).replace(".",",");function s9(n){let t=Math.round(n/6e4);return`${Math.floor(t/1440)} j ${Math.floor(t%1440/60)} h ${String(t%60).padStart(2,"0")} min`}function kf(){if(!Ie)return;Ph(Ie),ge||Li();let n=(r,a,o,l,c)=>`<div class="r${c?" key":""}"><i class="ph">${r}</i><span>${a}${o?`<small>${o}</small>`:""}</span><b>${l}</b></div>`,t=(r,a,o,l)=>`<div class="r"><i style="background:${r}"></i><span>${a}${o?`<small>${o}</small>`:""}</span><b>${l}</b></div>`,e=qo(),i={0:"Nouvelle Lune",90:"Premier quartier",180:"Pleine Lune",270:"Dernier quartier"},s=[0,90,180,270].map(r=>[is(e,r,1),r]).sort((r,a)=>r[0]-a[0]);F("#tlPhases").innerHTML=s.map(([r,a],o)=>{let l=ca(r,R.place.lat,R.place.lon).dist,c=`dans ${Math.max(0,Math.round((r-e)/864e5))} jours`;return a===180&&l<362e3?c+=" \xB7 Super Lune":a===180&&l>405e3&&(c+=" \xB7 Micro Lune"),n(Kn(a),i[a],c,or(r),o===0)}).join(""),F("#tlLun").innerHTML=n(Kn(0),"D\xE9but","Nouvelle Lune",or(ge.start))+n(Kn(180),"Pleine Lune","",or(ge.full))+n(Kn(0),"Fin","Nouvelle Lune suivante",or(ge.end))+t("#b9c4dc","Dur\xE9e de cette lunaison","Moyenne : 29 j 12 h 44 min",s9(ge.end-ge.start))+t("#eef1f8","\xC2ge de la Lune","Depuis la nouvelle Lune",'<span id="lunAge">\u2014</span>'),o2=null,Hf()}var o2=null;function Hf(){if(!Rt||!Rt.moon||R.view!=="moon")return;let n=Rt.moon,t=Math.round(n.dist/50)+":"+Math.round(n.age*20);if(t===o2)return;o2=t;let e=2*n.semi*60,i=Math.round((e/i9-1)*100),s=ge?ca(ge.full,R.place.lat,R.place.lon).dist:null,r=s==null?"":s<362e3?" \xB7 Super Lune":s>405e3?" \xB7 Micro Lune":"",a=(l,c,h,f)=>`<div class="r"><i style="background:${l}"></i><span>${c}${h?`<small>${h}</small>`:""}</span><b>${f}</b></div>`;F("#tlDist").innerHTML=a("#dfe6f5","Distance de la Terre","Moyenne : 384 400 km",Math.round(n.dist).toLocaleString("fr-FR")+" km")+a("#b9c4dc","Taille apparente",i===0?"Comme en moyenne":`${Math.abs(i)} % plus ${i>0?"grande":"petite"} que la moyenne`,hf(e)+"\u2032")+(s==null?"":a("#f3f0e0","Pleine Lune de ce cycle",or(ge.full,!1)+r,Math.round(s).toLocaleString("fr-FR")+" km"));let o=F("#lunAge");o&&(o.textContent=hf(n.age)+" j")}var ya=F("#dateSheet");function r9(){C2(),W1(ya)}function J1(){q1(ya,F("#dateSheet .sheet"))}function K1(n,t,e,i){let s=null,r=l=>{if(!(l.button>0||l.target.closest("button:not(.grab)"))){s={id:l.pointerId,y0:l.clientY,y:l.clientY,t:l.timeStamp,v:0,moved:!1,el:l.currentTarget};try{l.currentTarget.setPointerCapture(l.pointerId)}catch{}}},a=l=>{if(!s||s.id!==l.pointerId)return;let c=Math.max(1,l.timeStamp-s.t);s.v=s.v*.5+(l.clientY-s.y)/c*.5,s.y=l.clientY,s.t=l.timeStamp;let h=l.clientY-s.y0;if(Math.abs(h)>4&&(s.moved=!0),!s.moved)return;h=h<0?h*.2:h,t.classList.add("dragging"),t.style.transform="translate3d(0,"+h+"px,0)";let f=Math.max(0,1-Math.max(0,h)/t.offsetHeight);n.style.background="rgba(5,8,16,"+(.45*f).toFixed(3)+")"},o=l=>{if(!s||s.id!==l.pointerId)return;let c=l.clientY-s.y0,h=!s.moved,f=s.el.classList.contains("grab"),u=s.v;s=null,t.classList.remove("dragging"),h&&f||c>Math.min(120,t.offsetHeight*.3)||c>10&&u>.5?i():(t.style.transform="",n.style.background="")};for(let l of e)l.addEventListener("pointerdown",r),l.addEventListener("pointermove",a),l.addEventListener("pointerup",o),l.addEventListener("pointercancel",o)}K1(ya,F("#dateSheet .sheet"),[F("#sheetGrab"),F("#dateSheet .sheet header")],()=>J1());var Ho=F("#cloudSheet"),Gf=F("#cloudSheet .sheet");function a9(){o9(),W1(Ho)}function R2(){q1(Ho,Gf)}K1(Ho,Gf,[F("#cloudSheet .grab"),F("#cloudSheet header")],R2);K1(ko,Bf,[F("#setSheet .grab"),F("#setSheet header")],_2);F("#cloudSheet .close").onclick=R2;Ho.addEventListener("click",n=>{n.target===Ho&&R2()});F("#btnClouds").onclick=()=>{_i(!1),a9()};function j1(){return Object.keys(R.clouds||{}).some(n=>R.clouds[n])}function N2(){let n=j1();F("#btnClouds").classList.toggle("on",n),F("#cloudSub").textContent=n?e1.filter(t=>R.clouds[t.id]).map(t=>t.name).join(", "):"Ciel d\xE9gag\xE9",Vo()}function o9(){let n=F("#cloudGrid"),e=`<button class="ccard clear${!j1()?" on":""}" data-c="none">${er.clear}<span class="t"><b>Ciel d\xE9gag\xE9</b><small>Aucun nuage</small></span><span class="chk"></span></button>`;for(let i of e1)e+=`<button class="ccard${R.clouds[i.id]?" on":""}" data-c="${i.id}" aria-pressed="${!!R.clouds[i.id]}">${l9[i.id]}<span class="t"><b>${i.name}</b><small>${i.sub}</small><em>${i.alt} d\u2019altitude</em></span><span class="chk"></span></button>`;n.innerHTML=e,F("#cloudAmt").value=R.cloudAmt}F("#cloudGrid").addEventListener("click",n=>{let t=n.target.closest(".ccard");if(!t)return;let e=t.dataset.c;e==="none"?R.clouds={}:R.clouds={...R.clouds,[e]:!R.clouds[e]};let i=!j1();F("#cloudGrid").querySelectorAll(".ccard").forEach(s=>{let r=s.dataset.c==="none"?i:!!R.clouds[s.dataset.c];s.classList.toggle("on",r),s.dataset.c!=="none"&&s.setAttribute("aria-pressed",r)}),N2(),qe(),vn()});F("#cloudAmt").addEventListener("input",n=>{R.cloudAmt=+n.target.value,Z7()});F("#cloudAmt").addEventListener("change",qe);var l9=(()=>{let n=(s,r,a)=>`<defs><linearGradient id="sk${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><rect width="160" height="90" fill="url(#sk${s})"/>`,t=(s,r,a,o="#fff",l="#c9d3e6")=>`<g transform="translate(${s} ${r}) scale(${a})"><path d="M-22 6a10 10 0 0 1 4-15 12 12 0 0 1 21-6 11 11 0 0 1 17 6 9 9 0 0 1 2 15z" fill="${o}"/><path d="M-22 6h44a9 9 0 0 1-3 4h-38a10 10 0 0 1-3-4z" fill="${l}"/></g>`,e='<path d="M0 82q40-6 80-2t80-1V90H0z" fill="#4d7a3c"/>',i=s=>`<svg class="scene" viewBox="0 0 160 90" aria-hidden="true">${s}</svg>`;return{st:i(n("st","#9aa3b2","#c3c8d0")+'<rect y="8" width="160" height="34" fill="#8c95a5" opacity=".75"/><rect y="30" width="160" height="22" fill="#a3abb8" opacity=".8"/>'+e),sc:i(n("sc","#6f9ee0","#bcd3ef")+[[22,30,.9],[62,26,1.1],[104,31,1],[142,27,.9],[40,48,1.2],[88,50,1.3],[134,49,1.1]].map(([s,r,a])=>t(s,r,a,"#eef1f6","#a8b2c4")).join("")+e),cu:i(n("cu","#4f8de0","#a9caf2")+t(40,32,1)+t(112,22,.75)+t(128,56,.8)+t(70,60,.6)+e),cg:i(n("cg","#4f8de0","#a9caf2")+'<path d="M50 74c-8 0-12-7-7-13-6-6-2-15 6-15-2-10 8-17 16-12 2-11 17-14 23-5 9-4 18 4 15 13 9 2 11 12 4 17 6 5 2 15-7 15z" fill="#fff"/><path d="M48 74h60c4 0 7-3 7-6H42c0 3 2 6 6 6z" fill="#b9c3d6"/>'+t(136,40,.7)+e),ac:i(n("ac","#5a95e2","#b3d0f3")+Array.from({length:18},(s,r)=>{let a=12+r%6*27+(r/6|0)*7,o=18+(r/6|0)*15;return`<ellipse cx="${a}" cy="${o}" rx="${9-(r/6|0)*1.5}" ry="${4.5-(r/6|0)*.6}" fill="#fff" opacity=".92"/>`}).join("")+e),ci:i(n("ci","#3f83de","#a7c8f1")+'<g stroke="#fff" stroke-linecap="round" fill="none" opacity=".9"><path d="M18 30c20-10 40-14 64-12" stroke-width="2.4"/><path d="M60 22c14 2 22 8 30 16" stroke-width="1.2"/><path d="M96 16c18-4 34-2 50 6" stroke-width="2"/><path d="M118 20c6 6 8 12 6 20" stroke-width="1.1"/><path d="M30 50c16-6 30-6 44 0" stroke-width="1.4"/></g>'+e),cs:i(n("cs","#7da6dc","#c6d6ea")+'<rect width="160" height="70" fill="#fff" opacity=".35"/><circle cx="80" cy="32" r="6" fill="#fff8df"/><circle cx="80" cy="32" r="22" fill="none" stroke="#fff" stroke-width="2.4" opacity=".75"/><circle cx="80" cy="32" r="20.6" fill="none" stroke="#ffb27a" stroke-width="1" opacity=".55"/>'+e)}})();{let n=F(".datebox"),t=0;n.addEventListener("pointerdown",()=>{clearTimeout(t),n.classList.add("press")});let e=()=>{clearTimeout(t),t=setTimeout(()=>n.classList.remove("press"),80)};for(let i of["pointerup","pointercancel","pointerleave"])n.addEventListener(i,e)}F("#btnDate").onclick=r9;F("#sheetClose").onclick=J1;ya.addEventListener("click",n=>{n.target===ya&&J1()});function Cs(n,t,e){R.month=n,R.day=Math.min(t,u2(n)),Rs(),R.view==="moon"&&Li(),vn(),e||C2()}function C2(){let n=F("#months");n.innerHTML="",j3.forEach((i,s)=>{let r=document.createElement("button");r.className="chip"+(s+1===R.month?" on":""),r.textContent=i.charAt(0).toUpperCase()+i.slice(1),r.onclick=()=>Cs(s+1,R.day),n.appendChild(r)});let t=F("#days");t.innerHTML="";let e=u2(R.month);for(let i=1;i<=e;i++){let s=document.createElement("button");s.className="day"+(i===R.day?" on":""),s.textContent=i,s.onclick=()=>Cs(R.month,i),t.appendChild(s)}F("#sheetTitle").textContent=R.day+" "+j3[R.month-1]}document.querySelectorAll("[data-date]").forEach(n=>{n.onclick=()=>{let[t,e]=n.dataset.date.split("-").map(Number);Cs(t,e)}});F("#btnNow").onclick=()=>{let n=G1();R.minutes=n.minutes,Cs(n.month,n.day),J1()};F("#prevDay").onclick=()=>Vf(-1);F("#nextDay").onclick=()=>Vf(1);var uf=0;function Vf(n){let t=new Date(Date.UTC(Ye,R.month-1,R.day+n));t.getUTCFullYear()!==Ye&&t.setUTCFullYear(Ye),R.month=t.getUTCMonth()+1,R.day=Math.min(t.getUTCDate(),u2(R.month)),F("#dateLabel").textContent=R.day+" "+Ps[R.month-1],R.view==="moon"&&Li(),k1=!0,fn=!0,clearTimeout(uf),uf=setTimeout(()=>{Ns(),qe(),ya.hidden||C2()},160)}var xi=F("#placeName"),rs=F("#results"),df=null,A1=null,ff=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();xi.addEventListener("focus",()=>{xi.value="",P2=performance.now()+420,document.body.classList.add("searching")});{let n=F(".search"),t=()=>setTimeout(()=>n.classList.remove("pressed"),90);n.addEventListener("pointerdown",()=>n.classList.add("pressed")),n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("pointerleave",t)}xi.addEventListener("blur",()=>{setTimeout(()=>{P2=performance.now()+420,document.body.classList.remove("searching"),rs.hidden=!0,xi.value.trim()||(xi.value=R.place.name)},180)});xi.addEventListener("keydown",n=>{if(n.key==="Enter"){let t=rs.querySelector("button");t&&t.click()}else n.key==="Escape"&&xi.blur()});xi.addEventListener("input",()=>{let n=xi.value.trim();if(clearTimeout(df),n.length<2){rs.hidden=!0;return}let t=b3.filter(e=>ff(e.name).startsWith(ff(n))).slice(0,4);l2(t,!0),df=setTimeout(()=>c9(n,t),300)});async function c9(n,t){A1&&A1.abort(),A1=new AbortController;try{let e="https://geocoding-api.open-meteo.com/v1/search?count=8&language=fr&format=json&name="+encodeURIComponent(n),r=((await(await fetch(e,{signal:A1.signal})).json()).results||[]).map(l=>({name:l.name,detail:[l.admin1,l.country].filter(Boolean).join(", "),lat:l.latitude,lon:l.longitude,tz:l.timezone})),a=new Set,o=[...t,...r].filter(l=>{let c=l.name+"|"+Math.round(l.lat*10)+"|"+Math.round(l.lon*10);return a.has(c)?!1:(a.add(c),!0)});l2(o,!1)}catch(e){e.name!=="AbortError"&&l2(t,!1,"Recherche en ligne impossible (connexion ?)")}}function l2(n,t,e){if(rs.innerHTML="",!n.length&&!t){let i=document.createElement("div");i.className="empty",i.textContent=e||"Aucun lieu trouv\xE9",rs.appendChild(i)}for(let i of n){let s=document.createElement("button");s.innerHTML="<b></b><span></span><small></small>",s.querySelector("b").textContent=i.name,s.querySelector("span").textContent=i.detail||"",s.querySelector("small").textContent=`${Math.abs(i.lat).toFixed(2)}\xB0${i.lat>=0?"N":"S"} ${Math.abs(i.lon).toFixed(2)}\xB0${i.lon>=0?"E":"O"}`,s.onmousedown=r=>r.preventDefault(),s.onclick=()=>Wf(i),rs.appendChild(s)}if(e&&n.length){let i=document.createElement("div");i.className="empty",i.textContent=e,rs.appendChild(i)}rs.hidden=!1}function Wf(n){R.place={name:n.name,detail:n.detail||"",lat:n.lat,lon:n.lon,tz:n.tz||null},qe(),xi.value=n.name,rs.hidden=!0,xi.blur(),Rs(),R.view==="moon"&&Li(),y2(),Y1(),vn(),R.wx&&Go(),ht.view==="dome"&&qf(),He.polarDay?En(`${n.name} : soleil de minuit, il ne se couche pas ce jour-l\xE0`):He.polarNight?En(`${n.name} : nuit polaire, le Soleil ne se l\xE8ve pas ce jour-l\xE0`):En(`${n.name} : lever ${be(He.sunrise)}, coucher ${be(He.sunset)}`)}function qf(){let n=He?He.azs[Math.round(He.noon/He.step)]:180;ht.orbit.az=(n+30)%360,ht.orbit.el=24,ht.orbit.zoom=1}var pf;function En(n){let t=F("#toast");t.innerHTML=n,t.classList.add("show"),clearTimeout(pf),pf=setTimeout(()=>t.classList.remove("show"),2600)}function dr(){let n=je.clientWidth,t=je.clientHeight;V1.resize(),u9(),pa.measure(),b2(),document.documentElement.style.setProperty("--dw",F(".datebox").offsetWidth+"px"),If();let e=F(".phasebar").getBoundingClientRect(),i=n<t,s=parseFloat(F(".panel").style.height)||pa.normalHeight();if(i?ht.bottomInset=Math.min(s,pa.normalHeight())+pa.gap()+6:ht.bottomInset=0,ht.topInset=i?e.bottom+6:0,St){let r=F(".pm-bar").getBoundingClientRect(),a=F(".pm-top").getBoundingClientRect();ht.bottomInset=i?t-r.top+6:0,ht.topInset=i?a.bottom+6:0}ht.resize(n,t),jn.resize(),Ue=!0}window.addEventListener("resize",dr);var h9={"375x812":44,"414x896":41.5,"390x844":47.33,"428x926":53.33,"393x852":55,"430x932":55,"402x874":62,"440x956":62,"360x780":44};function u9(){let n=Math.min(screen.width,screen.height),t=Math.max(screen.width,screen.height),e=h9[n+"x"+t],s=innerHeight>innerWidth&&Math.abs(innerHeight-t)<=2,r=F(".panel");e&&s?(document.body.classList.add("edge"),r.style.setProperty("--rb",(e-4).toFixed(2)+"px")):(document.body.classList.remove("edge"),r.style.removeProperty("--rb"))}var pa=i3(F(".panel"),F("#grab"),F("#panelMain"),F("#more"),F("#miniRow"),()=>F(".top").getBoundingClientRect().bottom,n=>{innerWidth<innerHeight&&(ht.bottomInset=n+pa.gap()+6,Ue=!0)}),c2=performance.now(),P2=0,mf=0;for(let n of["pointerdown","pointermove","keydown","wheel"])document.addEventListener(n,t=>{(n!=="pointermove"||t.buttons||t.pointerType==="touch")&&(ht.lastInput=performance.now())},{capture:!0,passive:!0});function h2(n){let t=Math.max(0,Math.min(.1,(n-c2)/1e3));if(c2=n,jn.on){jn.frame(t),requestAnimationFrame(h2);return}if(j7(n),q7(t),ht.sensorMode){let i=Oo.read();if(i){let s=ht.look,r=Math.max(-85,Math.min(88,i.alt));(Math.abs((i.az-s.yaw+540)%360-180)>.05||Math.abs(r-s.pitch)>.05||Math.abs(i.roll-(s.roll||0))>.05)&&(s.yaw=i.az,s.pitch=r,s.roll=i.roll,Ue=!0)}}if(R.playing){if(R.view==="moon"){let i=Di.get()+t*Fo[R.speed].mps*120;i>=Di.hi?(Di.set(Di.hi),Si(!1),Ns()):Di.set(i)}else R.minutes=(R.minutes+t*Fo[R.speed].mps)%1440;fn=!0}fn&&(fn=!1,vn());let e=R.stars&&Rt&&Rt.lim>-1&&R.view!=="moon"&&n-mf>32;(Ue||e||ht.resky||ht.probePending||ht.refineReady())&&n>=P2&&(mf=n,ht.render(n/1e3),D7(),Ue=!1),V1.frame(t),O7(n),n>d9&&ht.warmStep()&&(Ue=!0),requestAnimationFrame(h2)}var d9=performance.now()+1200;u3();T7();N2();Wn();Of();ht.setCloudQuality(R.cloudQ);y2();Rs();Vn(R.view);dr();setTimeout(dr,300);setTimeout(()=>D1(Math.max(0,Es.indexOf(R.view)),1),50);vn();ht.look.yaw=R.place.lat>=0?180:0;ht.look.pitch=12;R.wx&&Go();R.sats&&M2();setInterval(()=>{R.wx&&!document.hidden&&Go()},20*6e4);qf();document.body.classList.add("ready");requestAnimationFrame(h2);window.__sv={solar:jn,state:R,sky:ht,update:vn,setView:Vn,setDate:Cs,recomputeDay:Rs,lookAtSun:f2,lookAtMoon:bf,choosePlace:Wf,get cur(){return Rt},get moonDay(){return Ie},get lun(){return ge}};"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
