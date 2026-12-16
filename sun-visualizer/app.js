/* Sun Visualizer — three.js (MIT), données d3-celestial (BSD-3) */
var m3=Object.defineProperty;var g3=(i,t,e)=>t in i?m3(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Eh=(i,t,e)=>g3(i,typeof t!="symbol"?t+"":t,e);var au=0,Ac=1,lu=2;var Ss=1,cu=2,xr=3,qn=0,Oe=1,Tn=2,$n=0,Sr=1,yo=2,Rc=3,Nc=4,qi=5;var vs=100,hu=101,uu=102,du=103,fu=104,pu=200,$i=201,mu=202,gu=203,Cc=204,_s=205,Mu=206,xu=207,Su=208,vu=209,_u=210,yu=211,Tu=212,To=213,bo=214,Ba=0,La=1,Ia=2,nr=3,Ua=4,Fa=5,Oa=6,za=7,u0=0,bu=1,Eu=2,bn=0,Pc=1,Dc=2,Bc=3,Lc=4,Ic=5,Uc=6,Fc=7;var Oc=300,ys=301,vr=302,d0=303,f0=304,us=1e3,vn=1001,ka=1002,be=1003,wu=1004;var Eo=1005;var Me=1006,p0=1007;var bi=1008;var Pe=1009,zc=1010,kc=1011,_r=1012,m0=1013,Yn=1014,mn=1015,ze=1016,g0=1017,M0=1018,Ts=1020,Hc=35902,Gc=35899,Vc=1021,Wc=1022,Ae=1023,yi=1026,Ei=1027,x0=1028,S0=1029,Yi=1030,v0=1031;var _0=1033,wo=33776,Ao=33777,Ro=33778,No=33779,y0=35840,T0=35841,b0=35842,E0=35843,w0=36196,A0=37492,R0=37496,N0=37488,C0=37489,Co=37490,P0=37491,D0=37808,B0=37809,L0=37810,I0=37811,U0=37812,F0=37813,O0=37814,z0=37815,k0=37816,H0=37817,G0=37818,V0=37819,W0=37820,X0=37821,q0=36492,$0=36494,Y0=36495,Z0=36283,J0=36284,Po=36285,K0=36286;var Jr=2300,Ha=2301,Ca=2302,Sc=2303,vc=2400,_c=2401,yc=2402;var Au=3200;var j0=0,Ru=1,Zn="",sn="srgb",ds="srgb-linear",Kr="linear",ae="srgb";var Pa=7680;var Nu=519,Cu=512,Pu=513,Du=514,Xc=515,Bu=516,Lu=517,qc=518,$c=519,Yc=35044;var Zc="300 es",Rn=2e3,ir=2001;function M3(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function x3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=sr("canvas");return i.style.display="block",i}var wh={},rr=null;function jr(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Uu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Uu(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Uu(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zr(...i){let t=i.join(" ");t in wh||(wh[t]=!0,Ft(...i))}function Fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ou={[Ba]:Ba,[Ia]:Oa,[Ua]:Ua,[nr]:Fa,[La]:La,[Oa]:Ia,[za]:za,[Fa]:nr},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,Ga=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function S3(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Q0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ku(i,t){if(t.constructor===Float32Array)return i;let e=Q0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hu(i,t){if(t.constructor===Float32Array)return i;let e=Q0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var t1=class t1{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};t1.prototype.isVector2=!0;var Lt=t1,Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],M=r[o+3];if(d!==M||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*M;g<0&&(u=-u,f=-f,p=-p,M=-M,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,a=Math.sin(a*x)/_,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+M*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+M*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},e1=class e1{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};e1.prototype.isVector3=!0;var U=e1,Kl=new U,Ah=new Cn,n1=class n1{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],M=s[0],g=s[3],m=s[6],x=s[1],_=s[4],v=s[7],y=s[2],E=s[5],S=s[8];return r[0]=o*M+a*x+l*y,r[3]=o*g+a*_+l*E,r[6]=o*m+a*v+l*S,r[1]=c*M+h*x+d*y,r[4]=c*g+h*_+d*E,r[7]=c*m+h*v+d*S,r[2]=u*M+f*x+p*y,r[5]=u*g+f*_+p*E,r[8]=u*m+f*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};n1.prototype.isMatrix3=!0;var Ht=n1,jl=new Ht,Rh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v3(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:Rh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Rh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var jt=v3();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=sr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_3=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_3++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var y3=0,tc=new U,rn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=Me,o=bi,a=Ae,l=Pe,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y3++}),this.uuid=bs(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Oc;rn.DEFAULT_ANISOTROPY=1;var i1=class i1{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,y=(m+1)/2,E=(h+u)/4,S=(d+M)/4,T=(p+g)/4;return _>v&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=S/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=S/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-M)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};i1.prototype.isVector4=!0;var fe=i1,Wa=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xe=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},eo=class extends xe{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new to(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},h0=class h0{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,M,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h0().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,M=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-M*c,e[9]=-a*l,e[2]=M-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,M=c*d;e[0]=u+M*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=M+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,M=c*d;e[0]=u-M*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,M=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=M-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-M*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T3,t,b3)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ui.crossVectors(n,xn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ui.crossVectors(n,xn)),Ui.normalize(),na.crossVectors(xn,Ui),s[0]=Ui.x,s[4]=na.x,s[8]=xn.x,s[1]=Ui.y,s[5]=na.y,s[9]=xn.y,s[2]=Ui.z,s[6]=na.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],M=n[6],g=n[10],m=n[14],x=n[3],_=n[7],v=n[11],y=n[15],E=s[0],S=s[4],T=s[8],B=s[12],A=s[1],D=s[5],P=s[9],I=s[13],C=s[2],O=s[6],k=s[10],H=s[14],J=s[3],G=s[7],Z=s[11],tt=s[15];return r[0]=o*E+a*A+l*C+c*J,r[4]=o*S+a*D+l*O+c*G,r[8]=o*T+a*P+l*k+c*Z,r[12]=o*B+a*I+l*H+c*tt,r[1]=h*E+d*A+u*C+f*J,r[5]=h*S+d*D+u*O+f*G,r[9]=h*T+d*P+u*k+f*Z,r[13]=h*B+d*I+u*H+f*tt,r[2]=p*E+M*A+g*C+m*J,r[6]=p*S+M*D+g*O+m*G,r[10]=p*T+M*P+g*k+m*Z,r[14]=p*B+M*I+g*H+m*tt,r[3]=x*E+_*A+v*C+y*J,r[7]=x*S+_*D+v*O+y*G,r[11]=x*T+_*P+v*k+y*Z,r[15]=x*B+_*I+v*H+y*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],M=t[7],g=t[11],m=t[15],x=l*f-c*u,_=a*f-c*d,v=a*u-l*d,y=o*f-c*h,E=o*u-l*h,S=o*d-a*h;return e*(M*x-g*_+m*v)-n*(p*x-g*y+m*E)+s*(p*_-M*y+m*S)-r*(p*v-M*E+g*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],M=t[13],g=t[14],m=t[15],x=e*a-n*o,_=e*l-s*o,v=e*c-r*o,y=n*l-s*a,E=n*c-r*a,S=s*c-r*l,T=h*M-d*p,B=h*g-u*p,A=h*m-f*p,D=d*g-u*M,P=d*m-f*M,I=u*m-f*g,C=x*I-_*P+v*D+y*A-E*B+S*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(a*I-l*P+c*D)*O,t[1]=(s*P-n*I-r*D)*O,t[2]=(M*S-g*E+m*y)*O,t[3]=(u*E-d*S-f*y)*O,t[4]=(l*A-o*I-c*B)*O,t[5]=(e*I-s*A+r*B)*O,t[6]=(g*v-p*S-m*_)*O,t[7]=(h*S-u*v+f*_)*O,t[8]=(o*P-a*A+c*T)*O,t[9]=(n*A-e*P-r*T)*O,t[10]=(p*E-M*v+m*x)*O,t[11]=(d*v-h*E-f*x)*O,t[12]=(a*B-o*D-l*T)*O,t[13]=(e*D-n*B+s*T)*O,t[14]=(M*_-p*y-g*x)*O,t[15]=(h*y-d*_+u*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,M=o*h,g=o*d,m=a*d,x=l*c,_=l*h,v=l*d,y=n.x,E=n.y,S=n.z;return s[0]=(1-(M+m))*y,s[1]=(f+v)*y,s[2]=(p-_)*y,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+m))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(p+_)*S,s[9]=(g-x)*S,s[10]=(1-(u+M))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,h=1/a,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Rn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,M;if(l)p=r/(o-r),M=o*r/(o-r);else if(a===Rn)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===ir)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,M;if(l)p=1/(o-r),M=o/(o-r);else if(a===Rn)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===ir)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};h0.prototype.isMatrix4=!0;var ne=h0,Fs=new U,On=new ne,T3=new U(0,0,0),b3=new U(1,1,1),Ui=new U,na=new U,xn=new U,Ch=new ne,Ph=new Cn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E3=0,Dh=new U,Os=new Cn,mi=new ne,ia=new U,zr=new U,w3=new U,A3=new Cn,Bh=new U(1,0,0),Lh=new U(0,1,0),Ih=new U(0,0,1),Uh={type:"added"},R3={type:"removed"},zs={type:"childadded",child:null},ec={type:"childremoved",child:null},Fe=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E3++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Gn,n=new Cn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ht}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(zr,ia,this.up):mi.lookAt(ia,zr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(mi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),zs.child=t,this.dispatchEvent(zs),zs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R3),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,w3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,A3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new U(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ue=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},N3={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N3)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=S3(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nc(o,r,t+1/3),this.g=nc(o,r,t),this.b=nc(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return jt.workingToColorSpace(nn.copy(this),t),Math.round(ee(nn.r*255,0,255))*65536+Math.round(ee(nn.g*255,0,255))*256+Math.round(ee(nn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=sn){jt.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(sa);let n=Jl(Fi.h,sa.h,e),s=Jl(Fi.s,sa.s,e),r=Jl(Fi.l,sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new wt;wt.NAMES=Gu;var io=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vn=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new U,gi=new U,ic=new U,Mi=new U,ks=new U,Hs=new U,Fh=new U,sc=new U,rc=new U,oc=new U,ac=new fe,lc=new fe,cc=new fe,vi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),gi.subVectors(n,e),ic.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(gi),l=zn.dot(ic),c=gi.dot(gi),h=gi.dot(ic),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),gi.subVectors(t,e),zn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),zn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Hs.subVectors(r,n),sc.subVectors(t,n);let l=ks.dot(sc),c=Hs.dot(sc);if(l<=0&&c<=0)return e.copy(n);rc.subVectors(t,s);let h=ks.dot(rc),d=Hs.dot(rc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);oc.subVectors(t,r);let f=ks.dot(oc),p=Hs.dot(oc);if(p>=0&&f<=p)return e.copy(r);let M=f*c-l*p;if(M<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Hs,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Fh.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Fh,a);let m=1/(g+M+u);return o=M*m,a=u*m,e.copy(n).addScaledVector(ks,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),oa.subVectors(this.max,kr),Gs.subVectors(t.a,kr),Vs.subVectors(t.b,kr),Ws.subVectors(t.c,kr),Oi.subVectors(Vs,Gs),zi.subVectors(Ws,Vs),as.subVectors(Gs,Ws);let e=[0,-Oi.z,Oi.y,0,-zi.z,zi.y,0,-as.z,as.y,Oi.z,0,-Oi.x,zi.z,0,-zi.x,as.z,0,-as.x,-Oi.y,Oi.x,0,-zi.y,zi.x,0,-as.y,as.x,0];return!hc(e,Gs,Vs,Ws,oa)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,Gs,Vs,Ws,oa))?!1:(aa.crossVectors(Oi,zi),e=[aa.x,aa.y,aa.z],hc(e,Gs,Vs,Ws,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,ra=new oi,Gs=new U,Vs=new U,Ws=new U,Oi=new U,zi=new U,as=new U,kr=new U,oa=new U,aa=new U,ls=new U;function hc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Be=new U,la=new Lt,C3=0,Nn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C3++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Q0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hu(t,this.array)}};var so=class extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},P3=new oi,Hr=new U,uc=new U,ai=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):P3.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(uc)),this.expandByPoint(Hr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},D3=0,An=new ne,dc=new Fe,Xs=new U,Sn=new oi,Gr=new oi,Xe=new U,he=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D3++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M3(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Sn.min,Gr.min),Sn.expandByPoint(Xe),Xe.addVectors(Sn.max,Gr.max),Sn.expandByPoint(Xe)):(Sn.expandByPoint(Gr.min),Sn.expandByPoint(Gr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Xe.add(Xs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new U,l[B]=new U;let h=new U,d=new U,u=new U,f=new Lt,p=new Lt,M=new Lt,g=new U,m=new U;function x(B,A,D){c[B]=c[A]=c[D]=1,h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,A),M.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),M.sub(f);let P=1/(p.x*M.y-M.x*p.y);isFinite(P)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-M.x).multiplyScalar(P),a[B].add(g),a[A].add(g),a[D].add(g),l[B].add(m),l[A].add(m),l[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let B=0,A=_.length;B<A;++B){let D=_[B],P=D.start,I=D.count;for(let C=P,O=P+I;C<O;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new U,y=new U,E=new U,S=new U;function T(B){E.fromBufferAttribute(s,B),S.copy(E);let A=a[B];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),y.crossVectors(S,A);let P=y.dot(l[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,P)}for(let B=0,A=n.count;B<A;++B)c[B]&&T(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Nn(u,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new U,oo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Q0(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hu(t,this.data.array)}},fc=new U,B3=new U,L3=new Ht,Hn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(B3.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L3.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I3=0,Wn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I3++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Sr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=_s,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fs=class extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Vr=new U,$s=new U,Ys=new U,Zs=new Lt,Wr=new Lt,Vu=new ne,ca=new U,Xr=new U,ha=new U,zh=new Lt,pc=new Lt,kh=new Lt,lr=class extends Fe{constructor(t=new fs){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xa(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new oo(n,3,0,!1)),qs.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Vu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ua(ca.set(-.5,-.5,0),Ys,o,$s,s,r),ua(Xr.set(.5,-.5,0),Ys,o,$s,s,r),ua(ha.set(.5,.5,0),Ys,o,$s,s,r),zh.set(0,0),pc.set(1,0),kh.set(1,1);let a=t.ray.intersectTriangle(ca,Xr,ha,!1,Vr);if(a===null&&(ua(Xr.set(-.5,.5,0),Ys,o,$s,s,r),pc.set(0,1),a=t.ray.intersectTriangle(ca,ha,Xr,!1,Vr),a===null))return;let l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:vi.getInterpolation(Vr,ca,Xr,ha,zh,pc,kh,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ua(i,t,e,n,s,r){Zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*Zs.x-s*Zs.y,Wr.y=s*Zs.x+r*Zs.y):Wr.copy(Zs),i.copy(t),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(Vu)}var Si=new U,mc=new U,da=new U,fa=new U,cr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mc.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let M=1/h;d*=M,u*=M,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mc).addScaledVector(da,u),f}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,M=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,_=n.z-o.z,v=Math.abs(l),y=Math.abs(c),E=Math.abs(h),S,T,B,A,D,P,I,C,O,k,H,J;if(v>=y&&v>=E?(B=l,P=d,O=p,J=m,l>=0?(S=c,T=h,A=u,D=f,I=M,C=g,k=x,H=_):(S=h,T=c,A=f,D=u,I=g,C=M,k=_,H=x)):y>=E?(B=c,P=u,O=M,J=x,c>=0?(S=h,T=l,A=f,D=d,I=g,C=p,k=_,H=m):(S=l,T=h,A=d,D=f,I=p,C=g,k=m,H=_)):(B=h,P=f,O=g,J=_,h>=0?(S=l,T=c,A=d,D=u,I=p,C=M,k=m,H=x):(S=c,T=l,A=u,D=d,I=M,C=p,k=x,H=m)),B===0)return null;let G=S/B,Z=T/B,tt=1/B,rt=A-G*P,it=D-Z*P,W=I-G*O,st=C-Z*O,lt=k-G*J,vt=H-Z*J,ht=lt*st-vt*W,_t=rt*vt-it*lt,Vt=W*it-st*rt;if(s){if(ht<0||_t<0||Vt<0)return null}else if((ht<0||_t<0||Vt<0)&&(ht>0||_t>0||Vt>0))return null;let Ct=ht+_t+Vt;if(Ct===0)return null;let Dt=tt*(ht*P+_t*O+Vt*J);return(Ct>0?Dt<0:Dt>0)?null:this.at(Dt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hr=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=u0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hh=new ne,cs=new cr,pa=new ai,Gh=new U,ma=new U,ga=new U,Ma=new U,gc=new U,xa=new U,Vh=new U,Sa=new U,le=class extends Fe{constructor(t=new he,e=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(gc.fromBufferAttribute(d,t),o?xa.addScaledVector(gc,h):xa.addScaledVector(gc.sub(e),h))}e.add(xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(pa.containsPoint(cs.origin)===!1&&(cs.intersectSphere(pa,Gh)===null||cs.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=u.length;p<M;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,y=_;v<y;v+=3){let E=a.getX(v),S=a.getX(v+1),T=a.getX(v+2);s=va(this,m,t,n,c,h,d,E,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let g=p,m=M;g<m;g+=3){let x=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=va(this,o,t,n,c,h,d,x,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,M=u.length;p<M;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,y=_;v<y;v+=3){let E=v,S=v+1,T=v+2;s=va(this,m,t,n,c,h,d,E,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=p,m=M;g<m;g+=3){let x=g,_=g+1,v=g+2;s=va(this,o,t,n,c,h,d,x,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function U3(i,t,e,n,s,r,o,a){let l;if(t.side===Oe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qn,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function va(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ma),i.getVertexPosition(l,ga),i.getVertexPosition(c,Ma);let h=U3(i,t,e,n,ma,ga,Ma,Vh);if(h){let d=new U;vi.getBarycoord(Vh,ma,ga,Ma,d),s&&(h.uv=vi.getInterpolatedAttribute(s,a,l,c,d,new Lt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,l,c,d,new Lt)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};vi.getNormal(ma,ga,Ma,u.normal),h.face=u,h.barycoord=d}return h}var Hi=class extends rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=be,h=be,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends Nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new ne,Wh=new ne,_a=[],Xh=new oi,F3=new ne,qr=new le,$r=new ai,lo=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F3)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Xh.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),$r.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Wh.multiplyMatrices(n,Js),qr.matrixWorld=Wh,qr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(s*this.count),s,this.count,x0,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new ai,O3=new Lt(.5,.5),ya=new U,Gi=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],M=r[9],g=r[10],m=r[11],x=r[12],_=r[13],v=r[14],y=r[15];if(s[0].setComponents(c-o,f-h,m-p,y-x).normalize(),s[1].setComponents(c+o,f+h,m+p,y+x).normalize(),s[2].setComponents(c+a,f+d,m+M,y+_).normalize(),s[3].setComponents(c-a,f-d,m-M,y-_).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,f-u,m-g,y-v).normalize();else if(s[4].setComponents(c-l,f-u,m-g,y-v).normalize(),e===Rn)s[5].setComponents(c+l,f+u,m+g,y+v).normalize();else if(e===ir)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=O3.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new ne,qa=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Pn=class extends Wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new U,Ya=new U,$h=new ne,Yr=new cr,Ta=new ai,Mc=new U,Yh=new U,ps=class extends Fe{constructor(t=new he,e=new Pn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),Ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Ya);t.setAttribute("lineDistance",new Yt(n,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;$h.copy(s).invert(),Yr.copy(t.ray).applyMatrix4($h);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let M=f,g=p-1;M<g;M+=c){let m=h.getX(M),x=h.getX(M+1),_=ba(this,t,Yr,l,m,x,M);_&&e.push(_)}if(this.isLineLoop){let M=h.getX(p-1),g=h.getX(f),m=ba(this,t,Yr,l,M,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let M=f,g=p-1;M<g;M+=c){let m=ba(this,t,Yr,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=ba(this,t,Yr,l,p-1,f,p-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ba(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Ya,Mc,Yh)>n)return;Mc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mc);if(!(c<t.near||c>t.far))return{distance:c,point:Yh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Zh=new U,Jh=new U,li=class extends ps{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zh.fromBufferAttribute(e,s),Jh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);t.setAttribute("lineDistance",new Yt(n,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends Wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new ne,Tc=new cr,Ea=new ai,wa=new U,ms=class extends Fe{constructor(t=new he,e=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Kh.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,M=f;p<M;p++){let g=c.getX(p);wa.fromBufferAttribute(d,g),jh(wa,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,M=f;p<M;p++)wa.fromBufferAttribute(d,p),jh(wa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jh(i,t,e,n,s,r,o){let a=Tc.distanceSqToPoint(i);if(a<e){let l=new U;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends rn{constructor(t=[],e=ys,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dr=class extends rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends rn{constructor(t,e,n=Yn,s,r,o,a=be,l=be,c,h=yi,d=1){if(h!==yi&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends Ti{constructor(t,e=Yn,n=ys,s,r,o=be,a=be,l,c=yi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},uo=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fr=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function p(M,g,m,x,_,v,y,E,S,T,B){let A=v/S,D=y/T,P=v/2,I=y/2,C=E/2,O=S+1,k=T+1,H=0,J=0,G=new U;for(let Z=0;Z<k;Z++){let tt=Z*D-I;for(let rt=0;rt<O;rt++){let it=rt*A-P;G[M]=it*x,G[g]=tt*_,G[m]=C,c.push(G.x,G.y,G.z),G[M]=0,G[g]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),d.push(rt/S),d.push(1-Z/T),H+=1}}for(let Z=0;Z<T;Z++)for(let tt=0;tt<S;tt++){let rt=u+tt+O*Z,it=u+tt+O*(Z+1),W=u+(tt+1)+O*(Z+1),st=u+(tt+1)+O*Z;l.push(rt,it,st),l.push(it,W,st),J+=6}a.addGroup(f,J,B),f+=J,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xn=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,M=[],g=n/2,m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(f,2));function x(){let v=new U,y=new U,E=0,S=(e-t)/n;for(let T=0;T<=r;T++){let B=[],A=T/r,D=A*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,C=I*l+a,O=Math.sin(C),k=Math.cos(C);y.x=D*O,y.y=-A*n+g,y.z=D*k,d.push(y.x,y.y,y.z),v.set(O,S,k).normalize(),u.push(v.x,v.y,v.z),f.push(I,1-A),B.push(p++)}M.push(B)}for(let T=0;T<s;T++)for(let B=0;B<r;B++){let A=M[B][T],D=M[B+1][T],P=M[B+1][T+1],I=M[B][T+1];(t>0||B!==0)&&(h.push(A,D,I),E+=3),(e>0||B!==r-1)&&(h.push(D,P,I),E+=3)}c.addGroup(m,E,0),m+=E}function _(v){let y=p,E=new Lt,S=new U,T=0,B=v===!0?t:e,A=v===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),p++;let D=p;for(let P=0;P<=s;P++){let C=P/s*l+a,O=Math.cos(C),k=Math.sin(C);S.x=B*k,S.y=g*A,S.z=B*O,d.push(S.x,S.y,S.z),u.push(0,A,0),E.x=O*.5+.5,E.y=k*.5*A+.5,f.push(E.x,E.y),p++}for(let P=0;P<s;P++){let I=y+P,C=D+P;v===!0?h.push(C,C+1,I):h.push(C+1,C,I),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class i extends Xn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new U,v=new U,y=new U;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],v),f(e[E+2],y),l(_,v,y,x)}function l(x,_,v,y){let E=y+1,S=[];for(let T=0;T<=E;T++){S[T]=[];let B=x.clone().lerp(v,T/E),A=_.clone().lerp(v,T/E),D=E-T;for(let P=0;P<=D;P++)P===0&&T===E?S[T][P]=B:S[T][P]=B.clone().lerp(A,P/D)}for(let T=0;T<E;T++)for(let B=0;B<2*(E-T)-1;B++){let A=Math.floor(B/2);B%2===0?(u(S[T][A+1]),u(S[T+1][A]),u(S[T][A])):(u(S[T][A+1]),u(S[T+1][A+1]),u(S[T+1][A]))}}function c(x){let _=new U;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let x=new U;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=g(x)/2/Math.PI+.5,y=m(x)/Math.PI+.5;o.push(v,1-y)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){let _=o[x+0],v=o[x+2],y=o[x+4],E=Math.max(_,v,y),S=Math.min(_,v,y);E>.9&&S<.1&&(_<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),y<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,_){let v=x*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let x=new U,_=new U,v=new U,y=new U,E=new Lt,S=new Lt,T=new Lt;for(let B=0,A=0;B<r.length;B+=9,A+=6){x.set(r[B+0],r[B+1],r[B+2]),_.set(r[B+3],r[B+4],r[B+5]),v.set(r[B+6],r[B+7],r[B+8]),E.set(o[A+0],o[A+1]),S.set(o[A+2],o[A+3]),T.set(o[A+4],o[A+5]),y.copy(x).add(_).add(v).divideScalar(3);let D=g(y);M(E,A+0,x,D),M(S,A+2,_,D),M(T,A+4,v,D)}}function M(x,_,v,y){y<0&&x.x===1&&(o[_]=x.x-1),v.x===0&&v.z===0&&(o[_]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},po=class i extends fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pr=class i extends fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _n=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],M=[],g=[];for(let m=0;m<h;m++){let x=m*u-o;for(let _=0;_<c;_++){let v=_*d-r;p.push(v,-x,0),M.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let _=x+c*m,v=x+c*(m+1),y=x+1+c*(m+1),E=x+1+c*m;f.push(_,v,E),f.push(v,y,E)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ms=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,u=new U,f=[],p=[],M=[],g=[];for(let m=0;m<=n;m++){let x=[],_=m/n,v=o+_*a,y=t*Math.cos(v),E=Math.sqrt(t*t-y*y),S=0;m===0&&o===0?S=.5/e:m===n&&l===Math.PI&&(S=-.5/e);for(let T=0;T<=e;T++){let B=T/e,A=s+B*r;d.x=-E*Math.cos(A),d.y=y,d.z=E*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),g.push(B+S,1-_),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let _=h[m][x+1],v=h[m][x],y=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&f.push(_,v,E),(m!==n-1||l<Math.PI)&&f.push(v,y,E)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qh(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function z3(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Wu={clone:Es,merge:on},k3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k3,this.fragmentShader=H3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=z3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dn=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=j0,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=u0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var mo=class extends Pn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,l=2*n-e;break;case yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),M=p*p,g=M*p,m=-u*g+2*u*M-u*p,x=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*M+.5*p,v=f*g-f*M;for(let y=0;y!==a;++y)r[y]=m*o[h+y]+x*o[c+y]+_*o[l+y]+v*o[d+y];return r}},Qa=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},t0=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},e0=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),M=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[l+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let M=o[c+p],g=o[l+p],m=f*u+p*2,x=d[m],_=d[m+1],v=t*u+p*2,y=h[v],E=h[v+1],S=V3(n,e,x,y,s);r[p]=Xu(S,M,_,E,g)}return r}};function Xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function G3(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function V3(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Xu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=G3(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Aa(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new t0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new e0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Aa(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Aa(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&x3(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let M=e[d+p];if(M!==e[u+p]||M!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ha;var Wi=class extends yn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Jr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var n0=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};n0.prototype.ValueTypeName="color";var i0=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};i0.prototype.ValueTypeName="number";var s0=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},go=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new s0(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends yn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Jr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var r0=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};r0.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var o0=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new o0,mr=class{constructor(t){this.manager=t!==void 0?t:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,a0=class extends mr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Da.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=js.get(o);d===void 0&&(d=[],js.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=sr("img");function l(){h(),e&&e(this);let d=js.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}js.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Da.remove(`image:${t}`);let u=js.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}js.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Da.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Mo=class extends mr{constructor(t){super(t)}load(t,e,n,s){let r=new rn,o=new a0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},gr=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xo=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xc=new ne,iu=new U,su=new U,l0=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Pe,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(iu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new U,Na=new Cn,si=new U,So=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Na,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Na,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ra,Na,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Na,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new U,ru=new Lt,ou=new Lt,dn=class extends So{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ru,ou),e.subVectors(ou,ru)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xs=class extends So{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bc=class extends l0{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_o=class extends gr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Qs=-90,tr=1,Mr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new dn(Qs,tr,t,e);r.layers=this.layers,this.add(r);let o=new dn(Qs,tr,t,e);o.layers=this.layers,this.add(o);let a=new dn(Qs,tr,t,e);a.layers=this.layers,this.add(a);let l=new dn(Qs,tr,t,e);l.layers=this.layers,this.add(l);let c=new dn(Qs,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},c0=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",W3=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",X3="[^"+Kc.replace("\\.","")+"]",q3=/((?:WC+[\/:])*)/.source.replace("WC",jc),$3=/(WCOD+)?/.source.replace("WCOD",X3),Y3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Z3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),J3=new RegExp("^"+q3+$3+Y3+Z3+"$"),K3=["material","materials","bones","map"],Ec=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W3,"")}static parseTrackName(t){let e=J3.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);K3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Ec;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $6=new Float32Array(1);var s1=class s1{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};s1.prototype.isMatrix2=!0;var wc=s1;function Qc(i,t,e,n){let s=j3(n);switch(e){case Vc:return i*t;case x0:return i*t/s.components*s.byteLength;case S0:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case v0:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case Ae:return i*t*4/s.components*s.byteLength;case _0:return i*t*4/s.components*s.byteLength;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case T0:case E0:return Math.max(i,16)*Math.max(t,8)/4;case y0:case b0:return Math.max(i,8)*Math.max(t,8)/2;case w0:case A0:case N0:case C0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case R0:case Co:case P0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case D0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case B0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case L0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case I0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case U0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case F0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case O0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case z0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case k0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case H0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case G0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case V0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case W0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case X0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case q0:case $0:case Y0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Z0:case J0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Po:case K0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j3(i){switch(i){case Pe:case zc:return{byteLength:1,components:1};case _r:case kc:case ze:return{byteLength:2,components:1};case g0:case M0:return{byteLength:2,components:4};case Yn:case m0:case mn:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function p2(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tf(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],M=d[f];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let M=d[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$f=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,t5=`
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
#endif`,e5=`#if defined( RE_IndirectDiffuse )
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
#endif`,n5=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i5=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u5=`#if defined( USE_POINTS_UV )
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
#endif`,d5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m5=`#if defined( USE_MORPHCOLORS )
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
#endif`,g5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M5=`#ifdef USE_MORPHTARGETS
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
#endif`,x5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b5=`#ifdef USE_NORMALMAP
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
#endif`,E5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k5=`float getShadowMask() {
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
}`,H5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G5=`#ifdef USE_SKINNING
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
#endif`,V5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W5=`#ifdef USE_SKINNING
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
#endif`,X5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z5=`#ifdef USE_TRANSMISSION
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
#endif`,J5=`#ifdef USE_TRANSMISSION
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
#endif`,K5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform float backgroundBlurriness;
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
}`,cp=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,xp=`#define LAMBERT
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
}`,Sp=`#define MATCAP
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
}`,vp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,bp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,wp=`#define STANDARD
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
}`,Ap=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Np=`uniform float size;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ef,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:of,alphatest_pars_fragment:af,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:vf,color_fragment:_f,color_pars_fragment:yf,color_pars_vertex:Tf,color_vertex:bf,common:Ef,defaultnormal_vertex:wf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:Df,envmap_fragment:Bf,envmap_common_pars_fragment:Lf,envmap_pars_fragment:If,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:$f,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Kf,lights_physical_fragment:jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:t5,lights_fragment_maps:e5,lights_fragment_end:n5,lightprobes_pars_fragment:i5,logdepthbuf_fragment:s5,logdepthbuf_pars_fragment:r5,logdepthbuf_pars_vertex:o5,logdepthbuf_vertex:a5,map_fragment:l5,map_pars_fragment:c5,map_particle_fragment:h5,map_particle_pars_fragment:u5,metalnessmap_fragment:d5,metalnessmap_pars_fragment:f5,morphinstance_vertex:p5,morphcolor_vertex:m5,morphnormal_vertex:g5,morphtarget_pars_vertex:M5,morphtarget_vertex:x5,normal_fragment_begin:S5,normal_fragment_maps:v5,normal_pars_fragment:_5,normal_pars_vertex:y5,normal_vertex:T5,normalmap_pars_fragment:b5,clearcoat_normal_fragment_begin:E5,clearcoat_normal_fragment_maps:w5,clearcoat_pars_fragment:A5,iridescence_pars_fragment:R5,opaque_fragment:N5,packing:C5,premultiplied_alpha_fragment:P5,project_vertex:D5,dithering_fragment:B5,dithering_pars_fragment:L5,roughnessmap_fragment:I5,roughnessmap_pars_fragment:U5,shadowmap_pars_fragment:F5,shadowmap_pars_vertex:O5,shadowmap_vertex:z5,shadowmask_pars_fragment:k5,skinbase_vertex:H5,skinning_pars_vertex:G5,skinning_vertex:V5,skinnormal_vertex:W5,specularmap_fragment:X5,specularmap_pars_fragment:q5,tonemapping_fragment:$5,tonemapping_pars_fragment:Y5,transmission_fragment:Z5,transmission_pars_fragment:J5,uv_pars_fragment:K5,uv_pars_vertex:j5,uv_vertex:Q5,worldpos_vertex:tp,background_vert:ep,background_frag:np,backgroundCube_vert:ip,backgroundCube_frag:sp,cube_vert:rp,cube_frag:op,depth_vert:ap,depth_frag:lp,distance_vert:cp,distance_frag:hp,equirect_vert:up,equirect_frag:dp,linedashed_vert:fp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:gp,meshlambert_vert:Mp,meshlambert_frag:xp,meshmatcap_vert:Sp,meshmatcap_frag:vp,meshnormal_vert:_p,meshnormal_frag:yp,meshphong_vert:Tp,meshphong_frag:bp,meshphysical_vert:Ep,meshphysical_frag:wp,meshtoon_vert:Ap,meshtoon_frag:Rp,points_vert:Np,points_frag:Cp,shadow_vert:Pp,shadow_frag:Dp,sprite_vert:Bp,sprite_frag:Lp},Tt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},hi={basic:{uniforms:on([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:on([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:on([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:on([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:on([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:on([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:on([Tt.points,Tt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:on([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:on([Tt.common,Tt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:on([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:on([Tt.sprite,Tt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:on([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:on([Tt.lights,Tt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};hi.physical={uniforms:on([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var tl={r:0,b:0,g:0},Ip=new ne,m2=new Ht;m2.set(-1,0,0,0,1,0,0,0,1);function Up(i,t,e,n,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let v=x.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(x){let _=!1,v=f(x);v===null?g(o,a):v&&v.isColor&&(g(v,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,_){let v=f(_);v&&v.isCubeTexture?(c===void 0&&(c=new le(new fr(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Es(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m2),c.material.toneMapped=jt.getTransfer(v.colorSpace)!==ae,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new _n(2,2),new Ne({name:"BackgroundMaterial",uniforms:Es(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=jt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(tl,Jc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:M,dispose:m}}function Fp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,P,I,C,O){let k=!1,H=d(D,C,I,P);r!==H&&(r=H,c(r.object)),k=f(D,C,I,O),k&&p(D,C,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(D,P,I,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,P,I,C){let O=C.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let H=D.isInstancedMesh===!0?D.id:0,J=k[H];J===void 0&&(J={},k[H]=J);let G=J[I.id];G===void 0&&(G={},J[I.id]=G);let Z=G[O];return Z===void 0&&(Z=u(l()),G[O]=Z),Z}function u(D){let P=[],I=[],C=[];for(let O=0;O<e;O++)P[O]=0,I[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,P,I,C){let O=r.attributes,k=P.attributes,H=0,J=I.getAttributes();for(let G in J)if(J[G].location>=0){let tt=O[G],rt=k[G];if(rt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),tt===void 0||tt.attribute!==rt||rt&&tt.data!==rt.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function p(D,P,I,C){let O={},k=P.attributes,H=0,J=I.getAttributes();for(let G in J)if(J[G].location>=0){let tt=k[G];tt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let rt={};rt.attribute=tt,tt&&tt.data&&(rt.data=tt.data),O[G]=rt,H++}r.attributes=O,r.attributesNum=H,r.index=C}function M(){let D=r.newAttributes;for(let P=0,I=D.length;P<I;P++)D[P]=0}function g(D){m(D,0)}function m(D,P){let I=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;I[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),O[D]!==P&&(i.vertexAttribDivisor(D,P),O[D]=P)}function x(){let D=r.newAttributes,P=r.enabledAttributes;for(let I=0,C=P.length;I<C;I++)P[I]!==D[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function _(D,P,I,C,O,k,H){H===!0?i.vertexAttribIPointer(D,P,I,O,k):i.vertexAttribPointer(D,P,I,C,O,k)}function v(D,P,I,C){M();let O=C.attributes,k=I.getAttributes(),H=P.defaultAttributeValues;for(let J in k){let G=k[J];if(G.location>=0){let Z=O[J];if(Z===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let tt=Z.normalized,rt=Z.itemSize,it=t.get(Z);if(it===void 0)continue;let W=it.buffer,st=it.type,lt=it.bytesPerElement,vt=st===i.INT||st===i.UNSIGNED_INT||Z.gpuType===m0;if(Z.isInterleavedBufferAttribute){let ht=Z.data,_t=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Vt=Z.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ct=0;Ct<G.locationSize;Ct++)m(G.location+Ct,ht.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)g(G.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ct=0;Ct<G.locationSize;Ct++)_(G.location+Ct,rt/G.locationSize,st,tt,_t*lt,(Vt+rt/G.locationSize*Ct)*lt,vt)}else{if(Z.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht,Z.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ht=0;ht<G.locationSize;ht++)_(G.location+ht,rt/G.locationSize,st,tt,rt*lt,rt/G.locationSize*ht*lt,vt)}}else if(H!==void 0){let tt=H[J];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(G.location,tt);break;case 3:i.vertexAttrib3fv(G.location,tt);break;case 4:i.vertexAttrib4fv(G.location,tt);break;default:i.vertexAttrib1fv(G.location,tt)}}}}x()}function y(){B();for(let D in n){let P=n[D];for(let I in P){let C=P[I];for(let O in C){let k=C[O];for(let H in k)h(k[H].object),delete k[H];delete C[O]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let P=n[D.id];for(let I in P){let C=P[I];for(let O in C){let k=C[O];for(let H in k)h(k[H].object),delete k[H];delete C[O]}}delete n[D.id]}function S(D){for(let P in n){let I=n[P];for(let C in I){let O=I[C];if(O[D.id]===void 0)continue;let k=O[D.id];for(let H in k)h(k[H].object),delete k[H];delete O[D.id]}}}function T(D){for(let P in n){let I=n[P],C=D.isInstancedMesh===!0?D.id:0,O=I[C];if(O!==void 0){for(let k in O){let H=O[k];for(let J in H)h(H[J].object),delete H[J];delete O[k]}delete I[C],Object.keys(I).length===0&&delete n[P]}}}function B(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:S,initAttributes:M,enableAttribute:g,disableUnusedAttributes:x}}function Op(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Ae&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Pe&&S!==mn&&!T&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:E}}function kp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,_=x*4,v=m.clippingState||null;l.value=v,v=h(p,u,_,f);for(let y=0;y!==_;++y)v[y]=e[y];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,p!==!0||g===null){let m=f+M*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==M;++_,v+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Lo=class extends xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:$n});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=Me),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$u=256,Hp=3,Gp=20,g2=256,M2=16,Vp=3,Wp=new U,Xp=new wt,nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new le(new fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Wp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Xp));let g=new Mr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($u,zu(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===vr?this._setSize(t.image.length===0?$u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yu(t,!1,!1),n=Math.log2(t)-Hp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qp(),this._integrationMaterial=$p());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/M2);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Vp)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(g2*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Yu(i,t,e){return new Lo(i,{minFilter:bi,generateMipmaps:t,type:ze,colorSpace:ds,depthBuffer:e})}function Io(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Oe,blending:$n,depthTest:!1,depthWrite:!1})}function qp(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g2}u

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
	`)}function $p(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M2}},`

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
	`)}function Yp(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gp}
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
	`)}function Zu(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===d0||f===f0)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let M=new Lo(p.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===d0||f===f0,M=f===ys||f===vr;if(p||M){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new nl(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new nl(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===d0?u.mapping=ys:f===f0&&(u.mapping=vr),u}function l(u){let f=0,p=6;for(let M=0;M<p;M++)u[M]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Jp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zr("WebGLRenderer: "+n+" extension not supported."),s}}}function Kp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(p){let M=p.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function d(p){let M=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=M!==null?M.array.length:g.array.length/3-1,_=g.count>=65535?ro:so,v=new _(Math.ceil(x/3)*6,1),y=v.array;if(M!==null){let S=M.array;m=M.version;for(let T=0,B=0;T<x;T+=3){let A=S[T+0],D=S[T+1],P=S[T+2];y[B++]=A,y[B++]=D,y[B++]=D,y[B++]=P,y[B++]=P,y[B++]=A}}else{m=g.version;for(let S=0,T=0;S<x;S+=3){let B=S+0,A=S+1,D=S+2;y[T++]=B,y[T++]=A,y[T++]=A,y[T++]=D,y[T++]=D,y[T++]=B}}v.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function u(p){let M=r.get(p);if(M){let g=p.index;g!==null&&M.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function jp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t4(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let B=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),M===!0&&(_=3);let v=a.attributes.position.count*_,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*y*4*d),S=new Qr(E,v,y,d);S.type=mn,S.needsUpdate=!0;let T=_*4;for(let A=0;A<d;A++){let D=g[A],P=m[A],I=x[A],C=v*y*4*A;for(let O=0;O<D.count;O++){let k=O*T;f===!0&&(s.fromBufferAttribute(D,O),E[C+k+0]=s.x,E[C+k+1]=s.y,E[C+k+2]=s.z,E[C+k+3]=0),p===!0&&(s.fromBufferAttribute(P,O),E[C+k+4]=s.x,E[C+k+5]=s.y,E[C+k+6]=s.z,E[C+k+7]=0),M===!0&&(s.fromBufferAttribute(I,O),E[C+k+8]=s.x,E[C+k+9]=s.y,E[C+k+10]=s.z,E[C+k+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new Lt(v,y)},n.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e4(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var n4={[Pc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function i4(i,t,e,n,s,r){let o=new xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new he;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let d=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,d),f=new xs(-1,1,1,-1,0,1),p=null,M=null,g=!1,m,x=null,_=[],v=!1;this.setSize=function(y,E){o.setSize(y,E),a!==null&&a.setSize(y,E),l!==null&&l.setSize(y,E);for(let S=0;S<_.length;S++){let T=_[S];T.setSize&&T.setSize(y,E)}},this.setEffects=function(y){_=y,v=_.length>0&&_[0].isRenderPass===!0;let E=o.width,S=o.height;_.length>0&&a===null&&(a=new xe(E,S,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new xe(E,S,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&_.some(B=>B.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ti(E,S),r===!0&&(c.format=Ei,c.type=Ts)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let B=0;B<_.length;B++){let A=_[B];A.setSize&&A.setSize(E,S),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,E){if(g||y.toneMapping===bn&&_.length===0)return!1;if(x=E,E!==null){let S=E.width,T=E.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return v===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=bn,!0},this.hasRenderPass=function(){return v},this.end=function(y,E){y.toneMapping=m,g=!0;let S=o,T=a;for(let B=0;B<_.length;B++){let A=_[B];A.enabled!==!1&&(A.render(y,T,S,E),A.needsSwap!==!1&&(S=T,T=T===a?l:a))}if(p!==y.outputColorSpace||M!==y.toneMapping){p=y.outputColorSpace,M=y.toneMapping,d.defines={},jt.getTransfer(p)===ae&&(d.defines.SRGB_TRANSFER="");let B=n4[M];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(x),y.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var x2=new rn,S2=new Ti(1,1),v2=new ho(1),_2=new Qr,y2=new to,T2=new co,Ku=[],ju=[],Qu=new Float32Array(16),t2=new Float32Array(9),e2=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function o4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function a4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function l4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;e2.set(n),i.uniformMatrix2fv(this.addr,!1,e2),He(e,n)}}function c4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;t2.set(n),i.uniformMatrix3fv(this.addr,!1,t2),He(e,n)}}function h4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),He(e,n)}}function u4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function f4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function p4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function m4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function M4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function x4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function S4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(S2):r=x2,e.setTexture2D(t||r,s)}function v4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||y2,s)}function _4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(v2):r=T2,e.setTextureCube(t||r,s)}function y4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_2,s)}function T4(i){switch(i){case 5126:return s4;case 35664:return r4;case 35665:return o4;case 35666:return a4;case 35674:return l4;case 35675:return c4;case 35676:return h4;case 5124:case 35670:return u4;case 35667:case 35671:return d4;case 35668:case 35672:return f4;case 35669:case 35673:return p4;case 5125:return m4;case 36294:return g4;case 36295:return M4;case 36296:return x4;case 35678:case 36198:case 36298:case 36306:case 35682:return S4;case 35679:case 36299:case 36307:return v4;case 35680:case 36300:case 36308:case 36293:return _4;case 36289:case 36303:case 36311:case 36292:return y4}}function b4(i,t){i.uniform1fv(this.addr,t)}function E4(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function w4(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function A4(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function R4(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N4(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C4(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P4(i,t){i.uniform1iv(this.addr,t)}function D4(i,t){i.uniform2iv(this.addr,t)}function B4(i,t){i.uniform3iv(this.addr,t)}function L4(i,t){i.uniform4iv(this.addr,t)}function I4(i,t){i.uniform1uiv(this.addr,t)}function U4(i,t){i.uniform2uiv(this.addr,t)}function F4(i,t){i.uniform3uiv(this.addr,t)}function O4(i,t){i.uniform4uiv(this.addr,t)}function z4(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rl(S2):o=x2;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function k4(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||y2,r[o])}function H4(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rl(v2):o=T2;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function G4(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_2,r[o])}function V4(i){switch(i){case 5126:return b4;case 35664:return E4;case 35665:return w4;case 35666:return A4;case 35674:return R4;case 35675:return N4;case 35676:return C4;case 5124:case 35670:return P4;case 35667:case 35671:return D4;case 35668:case 35672:return B4;case 35669:case 35673:return L4;case 5125:return I4;case 36294:return U4;case 36295:return F4;case 36296:return O4;case 35678:case 36198:case 36298:case 36306:case 35682:return z4;case 35679:case 36299:case 36307:return k4;case 35680:case 36300:case 36308:case 36293:return H4;case 36289:case 36303:case 36311:case 36292:return G4}}var a1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T4(e.type)}},l1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V4(e.type)}},c1=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},r1=/(\w+)(\])?(\[|\.)?/g;function n2(i,t){i.seq.push(t),i.map[t.id]=t}function W4(i,t,e){let n=i.name,s=n.length;for(r1.lastIndex=0;;){let r=r1.exec(n),o=r1.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){n2(e,c===void 0?new a1(a,i,t):new l1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new c1(a),n2(e,d)),e=d}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);W4(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function i2(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X4=37297,q4=0;function $4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var s2=new Ht;function Y4(i){jt._getMatrix(s2,jt.workingColorSpace,i);let t=`mat3( ${s2.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function r2(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$4(i.getShaderSource(t),a)}else return r}function Z4(i,t){let e=Y4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J4={[Pc]:"Linear",[Dc]:"Reinhard",[Bc]:"Cineon",[Lc]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Ic]:"Custom"};function K4(i,t){let e=J4[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new U;function j4(){jt.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function tm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function em(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bo(i){return i!==""}function o2(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a2(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function h1(i){return i.replace(nm,im)}function im(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return h1(e)}var sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l2(i){return i.replace(sm,rm)}function rm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c2(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var om={[Ss]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function am(i){return om[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lm={[vr]:"ENVMAP_MODE_REFRACTION"};function cm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hm={[u0]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function um(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hm[i.combine]||"ENVMAP_BLENDING_NONE"}function dm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=am(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cm(e),d=um(e),u=Q4(e),f=tm(r),p=s.createProgram(),M,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),g.length>0&&(g+=`
`)):(M=[c2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),g=[c2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bn?K4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Z4("linearToOutputTexel",e.outputColorSpace),j4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=h1(o),o=o2(o,e),o=a2(o,e),a=h1(a),a=o2(a,e),a=a2(a,e),o=l2(o),a=l2(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+M+o,_=m+g+a,v=i2(s,s.VERTEX_SHADER,x),y=i2(s,s.FRAGMENT_SHADER,_);s.attachShader(p,v),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(y)||"",C=D.trim(),O=P.trim(),k=I.trim(),H=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,y);else{let G=r2(s,v,"vertex"),Z=r2(s,y,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+G+`
`+Z)}else C!==""?Ft("WebGLProgram: Program Info Log:",C):(O===""||k==="")&&(J=!1);J&&(A.diagnostics={runnable:H,programLog:C,vertexShader:{log:O,prefix:M},fragmentShader:{log:k,prefix:g}})}s.deleteShader(v),s.deleteShader(y),S=new yr(s,p),T=em(s,p)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,X4)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q4++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=y,this}var fm=0,u1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new d1(t),e.set(t,n)),n}},d1=class{constructor(t){this.id=fm++,this.code=t,this.usedTimes=0}};function pm(i){return i===Yi||i===Co||i===Po}function mm(i,t,e,n,s,r){let o=new no,a=new u1,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,T,B,A,D,P){let I=A.fog,C=D.geometry,O=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?A.environment:null,k=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,H=t.get(S.envMap||O,k),J=u[S.type],G=n.precision;S.precision!==null&&(G=n.getMaxPrecision(S.precision),G!==S.precision&&Ft("WebGLProgram.getParameters:",S.precision,"not supported, using",G,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,tt=Z!==void 0?Z.length:0,rt=0;C.morphAttributes.position!==void 0&&(rt=1),C.morphAttributes.normal!==void 0&&(rt=2),C.morphAttributes.color!==void 0&&(rt=3);let it,W,st,lt;if(J){let yt=hi[J];it=yt.vertexShader,W=yt.fragmentShader}else{it=S.vertexShader,W=S.fragmentShader;let yt=a.getVertexShaderStage(S),ce=a.getFragmentShaderStage(S);a.update(S,yt,ce),st=yt.id,lt=ce.id}let vt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),_t=D.isInstancedMesh===!0,Vt=D.isBatchedMesh===!0,Ct=!!S.map,Dt=!!S.matcap,Ot=!!H,Et=Ot&&H.isPMREMTexture===!0,de=!!S.aoMap,me=!!S.lightMap,Ee=!!S.bumpMap&&S.wireframe===!1,se=!!S.normalMap,pn=!!S.displacementMap,Ce=!!S.emissiveMap,an=!!S.metalnessMap,je=!!S.roughnessMap,ln=S.anisotropy>0,z=S.clearcoat>0,cn=S.diffuseRoughness>0,ye=S.dispersion>0,Te=S.retroreflectivity>0,St=S.iridescence>0,Ie=S.sheen>0,Ut=S.transmission>0,Gt=ln&&!!S.anisotropyMap,R=z&&!!S.clearcoatMap,b=z&&!!S.clearcoatNormalMap,q=z&&!!S.clearcoatRoughnessMap,ot=cn&&!!S.diffuseRoughnessMap,nt=St&&!!S.iridescenceMap,dt=St&&!!S.iridescenceThicknessMap,Mt=Ie&&!!S.sheenColorMap,j=Ie&&!!S.sheenRoughnessMap,Q=!!S.specularMap,pt=!!S.specularColorMap,L=!!S.specularIntensityMap,et=Ut&&!!S.transmissionMap,K=Ut&&!!S.thicknessMap,mt=!!S.gradientMap,ut=!!S.alphaMap,ft=S.alphaTest>0,Bt=!!S.alphaHash,$t=!!S.extensions,ct=bn;S.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let It=Et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qt={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:it,fragmentShader:W,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:G,batching:Vt,batchingColor:Vt&&D._colorsTexture!==null,instancing:_t,instancingColor:_t&&D.instanceColor!==null,instancingMorph:_t&&D.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ct,matcap:Dt,envMap:Ot,envMapMode:Ot&&H.mapping,envMapPMREM:Et,envMapMaxLod:Et?It.length-1:null,envMapSize:Et?It[0].width:null,aoMap:de,lightMap:me,bumpMap:Ee,normalMap:se,displacementMap:pn,emissiveMap:Ce,normalMapObjectSpace:se&&S.normalMapType===Ru,normalMapTangentSpace:se&&S.normalMapType===j0,packedNormalMap:se&&S.normalMapType===j0&&pm(S.normalMap.format),metalnessMap:an,roughnessMap:je,anisotropy:ln,anisotropyMap:Gt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:cn,diffuseRoughnessMap:ot,dispersion:ye,retroreflection:Te,iridescence:St,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:Ie,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:L,transmission:Ut,transmissionMap:et,thicknessMap:K,gradientMap:mt,opaque:S.transparent===!1&&S.blending===Sr&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:ft,alphaHash:Bt,combine:S.combine,mapUv:Ct&&f(S.map.channel),aoMapUv:de&&f(S.aoMap.channel),lightMapUv:me&&f(S.lightMap.channel),bumpMapUv:Ee&&f(S.bumpMap.channel),normalMapUv:se&&f(S.normalMap.channel),displacementMapUv:pn&&f(S.displacementMap.channel),emissiveMapUv:Ce&&f(S.emissiveMap.channel),metalnessMapUv:an&&f(S.metalnessMap.channel),roughnessMapUv:je&&f(S.roughnessMap.channel),anisotropyMapUv:Gt&&f(S.anisotropyMap.channel),clearcoatMapUv:R&&f(S.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(S.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(S.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(S.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(S.sheenRoughnessMap.channel),specularMapUv:Q&&f(S.specularMap.channel),specularColorMapUv:pt&&f(S.specularColorMap.channel),specularIntensityMapUv:L&&f(S.specularIntensityMap.channel),transmissionMapUv:et&&f(S.transmissionMap.channel),thicknessMapUv:K&&f(S.thicknessMap.channel),alphaMapUv:ut&&f(S.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(se||ln),vertexNormals:!!C.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ct||ut),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||C.attributes.normal===void 0&&se===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:rt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:P.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ct&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:Ce&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tn,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function M(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)T.push(B),T.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(g(T,S),m(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function g(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapPMREM),S.push(T.envMapMaxLod),S.push(T.envMapSize),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.diffuseRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.numSunLights),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numSunLightShadows),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.numLightProbeGrids),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function m(S,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function x(S){let T=u[S.type],B;if(T){let A=hi[T];B=Wu.clone(A.uniforms)}else B=S.uniforms;return B}function _(S,T){let B=h.get(T);return B!==void 0?++B.usedTimes:(B=new dm(i,T,S,s),c.push(B),h.set(T,B)),B}function v(S){if(--S.usedTimes===0){let T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function y(S){a.remove(S)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:x,acquireProgram:_,releaseProgram:v,releaseShaderCache:y,programs:c,dispose:E}}function gm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function h2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function u2(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,M,g,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=M,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,f,p,M,g,m,x){x.reversedDepth===!0&&(g=-g);let _=a(u,f,p,M,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(u,f,p,M,g,m){let x=a(u,f,p,M,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||Mm),n.length>1&&n.sort(f||h2),s.length>1&&s.sort(f||h2)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function xm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new u2,i.set(n,[o])):s>=r.length?(o=new u2,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new wt};break;case"SpotLight":e={position:new U,direction:new U,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _m=0;function ym(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tm(i){let t=new Sm,e=vm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ne,o=new ne;function a(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,p=0,M=0,g=0,m=0,x=0,_=0,v=0,y=0,E=0,S=0,T=0,B=0,A=0;c.sort(ym);for(let P=0,I=c.length;P<I;P++){let C=c[P],O=C.color,k=C.intensity,H=C.distance,J=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Yi?J=C.shadow.map.texture:J=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*k,d+=O.g*k,u+=O.b*k;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],k);A++}else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,tt=e.get(C);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=J;let rt=Z.getViewportCount();for(let it=0;it<rt;it++)n.sunShadowMatrix[M+it]=Z.getMatrix(it),n.sunShadowCascade[M+it]=Z._cascadeData[it];M+=rt,p++}n.sun[f]=G,f++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,tt=e.get(C);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=C.shadow.matrix,y++}n.directional[g]=G,g++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[x]=G;let Z=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,Z.updateMatrices(C),C.castShadow&&B++),n.spotLightMatrix[x]=Z.matrix,C.castShadow){let tt=e.get(C);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=J,S++}x++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[_]=G,_++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let Z=C.shadow,tt=e.get(C);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,tt.shadowCameraNear=Z.camera.near,tt.shadowCameraFar=Z.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=C.shadow.matrix,E++}n.point[m]=G,m++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[v]=G,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==_||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==y||D.numPointShadows!==E||D.numSpotShadows!==S||D.numSpotMaps!==T||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+T-B,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=A,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=x,D.rectAreaLength=_,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=y,D.numPointShadows=E,D.numSpotShadows=S,D.numSpotMaps=T,D.numLightProbes=A,n.version=_m++)}function l(c,h){let d=0,u=0,f=0,p=0,M=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let v=c[x];if(v.isSunLight){let y=n.sun[d];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[M];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function d2(i){let t=new Tm(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function bm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new d2(i),t.set(s,[a])):r>=o.length?(a=new d2(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Em=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wm=`uniform sampler2D shadow_pass;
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
}`,Am=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Rm=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],f2=new ne,Do=new U,o1=new U;function Nm(i,t,e){let n=new Gi,s=new Lt,r=new Lt,o=new fe,a=new Ja,l=new Ka,c={},h=e.maxTextureSize,d={[qn]:Oe,[Oe]:qn,[Tn]:Tn},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Em,fragmentShader:wm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new le(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(E,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===cu&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let B=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending($n),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&S.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=E.length;C<O;C++){let k=E[C],H=k.shadow;if(H===void 0){Ft("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xr){if(k.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new xe(s.x,s.y,{format:Yi,type:ze,minFilter:Me,magFilter:Me,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Ti(s.x,s.y,mn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=yi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=be,H.map.depthTexture.magFilter=be}else k.isPointLight?(H.map=new Lo(s.x),H.map.depthTexture=new ho(s.x,Yn)):(H.map=new xe(s.x,s.y),H.map.depthTexture=new Ti(s.x,s.y,Yn)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=yi,this.type===Ss?(H.map.depthTexture.compareFunction=G?qc:Xc,H.map.depthTexture.minFilter=Me,H.map.depthTexture.magFilter=Me):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=be,H.map.depthTexture.magFilter=be);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,T);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let rt=0;rt<Z;rt++){let it=H.getCamera(rt);if(k.isPointLight){let W=H.camera,st=H.matrix,lt=k.distance||W.far;lt!==W.far&&(W.far=lt,W.updateProjectionMatrix()),Do.setFromMatrixPosition(k.matrixWorld),W.position.copy(Do),o1.copy(W.position),o1.add(Am[rt]),W.up.copy(Rm[rt]),W.lookAt(o1),W.updateMatrixWorld(),st.makeTranslation(-Do.x,-Do.y,-Do.z),f2.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(f2,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(H.map),i.clear());let W=H.getViewport(rt);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(o)}n=H.getFrustum(rt),v(S,T,it,k,tt,this.type)}H.isPointLightShadow!==!0&&this.type===xr&&x(H,T),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(B,A,D)};function x(E,S){let T=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new xe(s.x,s.y,{format:Yi,type:ze}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,T,u,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,T,f,M,null)}function _(E,S,T,B){let A=null,D=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=T.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=A.uuid,I=S.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let O=C[I];O===void 0&&(O=A.clone(),C[I]=O,S.addEventListener("dispose",y)),A=O}if(A.visible=S.visible,A.wireframe=S.wireframe,B===xr?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:d[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=T}return A}function v(E,S,T,B,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===xr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let C=t.update(E),O=E.material;if(Array.isArray(O)){let k=C.groups;for(let H=0,J=k.length;H<J;H++){let G=k[H],Z=O[G.materialIndex];if(Z&&Z.visible){let tt=_(E,Z,B,D);E.onBeforeShadow(i,E,S,T,C,tt,G),i.renderBufferDirect(T,null,C,tt,E,G),E.onAfterShadow(i,E,S,T,C,tt,G)}}}else if(O.visible){let k=_(E,O,B,D);E.onBeforeShadow(i,E,S,T,C,k,null),i.renderBufferDirect(T,null,C,k,E,null),E.onAfterShadow(i,E,S,T,C,k,null)}}let I=E.children;for(let C=0,O=I.length;C<O;C++)v(I[C],S,T,B,A,D)}function y(E){E.target.removeEventListener("dispose",y);for(let T in c){let B=c[T],A=E.target.uuid;A in B&&(B[A].dispose(),delete B[A])}}}function Cm(i,t){function e(){let L=!1,et=new fe,K=null,mt=new fe(0,0,0,0);return{setMask:function(ut){K!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ft,Bt,$t,ct){ct===!0&&(ut*=$t,ft*=$t,Bt*=$t),et.set(ut,ft,Bt,$t),mt.equals(et)===!1&&(i.clearColor(ut,ft,Bt,$t),mt.copy(et))},reset:function(){L=!1,K=null,mt.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,K=null,mt=null,ut=null;return{setReversed:function(ft){if(et!==ft){let Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),et=ft;let $t=ut;ut=null,this.setClear($t)}},getReversed:function(){return et},setTest:function(ft){ft?ht(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(ft){K!==ft&&!L&&(i.depthMask(ft),K=ft)},setFunc:function(ft){if(et&&(ft=Ou[ft]),mt!==ft){switch(ft){case Ba:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=ft}},setLocked:function(ft){L=ft},setClear:function(ft){ut!==ft&&(ut=ft,et&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,K=null,mt=null,ut=null,et=!1}}}function s(){let L=!1,et=null,K=null,mt=null,ut=null,ft=null,Bt=null,$t=null,ct=null;return{setTest:function(It){L||(It?ht(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(It){et!==It&&!L&&(i.stencilMask(It),et=It)},setFunc:function(It,qt,yt){(K!==It||mt!==qt||ut!==yt)&&(i.stencilFunc(It,qt,yt),K=It,mt=qt,ut=yt)},setOp:function(It,qt,yt){(ft!==It||Bt!==qt||$t!==yt)&&(i.stencilOp(It,qt,yt),ft=It,Bt=qt,$t=yt)},setLocked:function(It){L=It},setClear:function(It){ct!==It&&(i.clearStencil(It),ct=It)},reset:function(){L=!1,et=null,K=null,mt=null,ut=null,ft=null,Bt=null,$t=null,ct=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],M=null,g=!1,m=null,x=null,_=null,v=null,y=null,E=null,S=null,T=new wt(0,0,0),B=0,A=!1,D=null,P=null,I=null,C=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=J>=2);let Z=null,tt={},rt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),W=new fe().fromArray(rt),st=new fe().fromArray(it);function lt(L,et,K,mt){let ut=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<K;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(et+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ft}let vt={};vt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(nr),Ee(!1),se(Ac),ht(i.CULL_FACE),de($n);function ht(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function _t(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Vt(L,et){return u[L]!==et?(i.bindFramebuffer(L,et),u[L]=et,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=et),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Ct(L,et){let K=p,mt=!1;if(L){K=f.get(et),K===void 0&&(K=[],f.set(et,K));let ut=L.textures;if(K.length!==ut.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Bt=ut.length;ft<Bt;ft++)K[ft]=i.COLOR_ATTACHMENT0+ft;K.length=ut.length,mt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,mt=!0);mt&&i.drawBuffers(K)}function Dt(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let Ot={[vs]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};Ot[du]=i.MIN,Ot[fu]=i.MAX;let Et={[pu]:i.ZERO,[$i]:i.ONE,[mu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[_s]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[xu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[To]:i.CONSTANT_ALPHA,[bo]:i.ONE_MINUS_CONSTANT_ALPHA};function de(L,et,K,mt,ut,ft,Bt,$t,ct,It){if(L===$n){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(ht(i.BLEND),g=!0),L!==qi){if(L!==m||It!==A){if((x!==vs||y!==vs)&&(i.blendEquation(i.FUNC_ADD),x=vs,y=vs),It)switch(L){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",L);break}_=null,v=null,E=null,S=null,T.set(0,0,0),B=0,m=L,A=It}return}ut=ut||et,ft=ft||K,Bt=Bt||mt,(et!==x||ut!==y)&&(i.blendEquationSeparate(Ot[et],Ot[ut]),x=et,y=ut),(K!==_||mt!==v||ft!==E||Bt!==S)&&(i.blendFuncSeparate(Et[K],Et[mt],Et[ft],Et[Bt]),_=K,v=mt,E=ft,S=Bt),($t.equals(T)===!1||ct!==B)&&(i.blendColor($t.r,$t.g,$t.b,ct),T.copy($t),B=ct),m=L,A=!1}function me(L,et){L.side===Tn?_t(i.CULL_FACE):ht(i.CULL_FACE);let K=L.side===Oe;et&&(K=!K),Ee(K),L.blending===Sr&&L.transparent===!1?de($n):de(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let mt=L.stencilWrite;a.setTest(mt),mt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function se(L){L!==au?(ht(i.CULL_FACE),L!==P&&(L===Ac?i.cullFace(i.BACK):L===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),P=L}function pn(L){L!==I&&(H&&i.lineWidth(L),I=L)}function Ce(L,et,K){L?(ht(i.POLYGON_OFFSET_FILL),(C!==et||O!==K)&&(C=et,O=K,o.getReversed()&&(et=-et,K=-K),i.polygonOffset(et,K))):_t(i.POLYGON_OFFSET_FILL)}function an(L){L?ht(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function je(L){L===void 0&&(L=i.TEXTURE0+k-1),Z!==L&&(i.activeTexture(L),Z=L)}function ln(L,et,K){K===void 0&&(Z===null?K=i.TEXTURE0+k-1:K=Z);let mt=tt[K];mt===void 0&&(mt={type:void 0,texture:void 0},tt[K]=mt),(mt.type!==L||mt.texture!==et)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(L,et||vt[L]),mt.type=L,mt.texture=et)}function z(){let L=tt[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Te(){try{i.texSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function St(){try{i.texSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Gt(){try{i.texStorage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function q(){try{i.texImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function ot(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function nt(L,et){d[L]!==et&&(i.pixelStorei(L,et),d[L]=et)}function dt(L){W.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),W.copy(L))}function Mt(L){st.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),st.copy(L))}function j(L,et){let K=c.get(et);K===void 0&&(K=new WeakMap,c.set(et,K));let mt=K.get(L);mt===void 0&&(mt=i.getUniformBlockIndex(et,L.name),i.uniformBlockBinding(et,mt,mt),K.set(L,mt))}function Q(L,et,K){let ut=c.get(et).get(L);l[ut]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,K),l[ut]=K)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,tt={},u={},l={},f=new WeakMap,p=[],M=null,g=!1,m=null,x=null,_=null,v=null,y=null,E=null,S=null,T=new wt(0,0,0),B=0,A=!1,D=null,P=null,I=null,C=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:_t,bindFramebuffer:Vt,drawBuffers:Ct,useProgram:Dt,setBlending:de,setMaterial:me,setFlipSided:Ee,setCullFace:se,setLineWidth:pn,setPolygonOffset:Ce,setScissorTest:an,activeTexture:je,bindTexture:ln,unbindTexture:z,compressedTexImage2D:cn,compressedTexImage3D:ye,texImage2D:b,texImage3D:q,pixelStorei:nt,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Gt,texStorage3D:R,texSubImage2D:Te,texSubImage3D:St,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ut,scissor:dt,viewport:Mt,reset:pt}}function Pm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,M=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return g?new OffscreenCanvas(R,b):sr("canvas")}function x(R,b,q){let ot=1,nt=Gt(R);if((nt.width>q||nt.height>q)&&(ot=q/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(ot*nt.width),Mt=Math.floor(ot*nt.height);u===void 0&&(u=m(dt,Mt));let j=b?m(dt,Mt):u;return j.width=dt,j.height=Mt,j.getContext("2d").drawImage(R,0,0,dt,Mt),Ft("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+dt+"x"+Mt+")."),j}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function _(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,b,q,ot,nt,dt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&Mt&&(j=Mt.R16_EXT),q===i.SHORT&&Mt&&(j=Mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),b===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RG16_EXT),q===i.SHORT&&Mt&&(j=Mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGB16_EXT),q===i.SHORT&&Mt&&(j=Mt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=dt?Kr:jt.getTransfer(nt);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=Q===ae?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGBA16_EXT),q===i.SHORT&&Mt&&(j=Mt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function S(R,b){let q;return R?b===null||b===Yn||b===Ts?q=i.DEPTH24_STENCIL8:b===mn?q=i.DEPTH32F_STENCIL8:b===_r&&(q=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===Ts?q=i.DEPTH_COMPONENT24:b===mn?q=i.DEPTH_COMPONENT32F:b===_r&&(q=i.DEPTH_COMPONENT16),q}function T(R,b){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==be&&R.minFilter!==Me?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function B(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),M.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),M.unregister(b))}function D(R){I(R.target)}function P(R){C(R.target)}function I(R){R.removeEventListener("dispose",D),A(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function C(R){R.removeEventListener("dispose",P),A(R),J(R)}function O(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):I(b))}p.clear(),d.clear()}function k(R){let b=n.get(R);if(b.__webglInit===void 0)return;let q=R.source,ot=f.get(q);if(ot){let nt=ot[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(R),Object.keys(ot).length===0&&f.delete(q)}n.remove(R)}function H(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let q=R.source,ot=f.get(q);delete ot[b.__cacheKey],o.memory.textures--}function J(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&I(q),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let dt=0;dt<b.__webglFramebuffer[nt].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[nt][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[nt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=R.textures;for(let nt=0,dt=ot.length;nt<dt;nt++){let Mt=n.get(ot[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(ot[nt])}n.remove(R)}let G=0;function Z(){G=0}function tt(){return G}function rt(R){G=R}function it(){let R=G;return R>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function W(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function st(R,b){let q=n.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ot=R.image;if(ot===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{me(q,R,b);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function lt(R,b){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){me(q,R,b);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function vt(R,b){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){me(q,R,b);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function ht(R,b){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Ee(q,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let _t={[us]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},Vt={[be]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[Eo]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[p0]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ct={[Cu]:i.NEVER,[$c]:i.ALWAYS,[Pu]:i.LESS,[Xc]:i.LEQUAL,[Du]:i.EQUAL,[qc]:i.GEQUAL,[Bu]:i.GREATER,[Lu]:i.NOTEQUAL};function Dt(R,b){if(b.type===mn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Me||b.magFilter===p0||b.magFilter===Eo||b.magFilter===bi||b.minFilter===Me||b.minFilter===p0||b.minFilter===Eo||b.minFilter===bi)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,_t[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,_t[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,_t[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Vt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Vt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===be||b.minFilter!==Eo&&b.minFilter!==bi||b.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ot(R,b){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),B(b));let ot=b.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let dt=W(b);if(dt!==R.__cacheKey){nt[dt]===void 0&&(nt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),nt[dt].usedTimes++;let Mt=nt[R.__cacheKey];Mt!==void 0&&(nt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(b)),R.__cacheKey=dt,R.__webglTexture=nt[dt].texture}return q}function Et(R,b,q){return Math.floor(Math.floor(R/q)/b)}function de(R,b,q,ot){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,ot,b.data);else{dt.sort((L,et)=>L.start-et.start);let Mt=0;for(let L=1;L<dt.length;L++){let et=dt[Mt],K=dt[L],mt=et.start+et.count,ut=Et(K.start,b.width,4),ft=Et(et.start,b.width,4);K.start<=mt+1&&ut===ft&&Et(K.start+K.count-1,b.width,4)===ut?et.count=Math.max(et.count,K.start+K.count-et.start):(++Mt,dt[Mt]=K)}dt.length=Mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,et=dt.length;L<et;L++){let K=dt[L],mt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),ft=mt%b.width,Bt=Math.floor(mt/b.width),$t=ut,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Bt,$t,ct,q,ot,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function me(R,b,q){let ot=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=Ot(R,b),dt=b.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+q);let Mt=n.get(dt);if(dt.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=jt.getPrimaries(jt.workingColorSpace),It=b.colorSpace===Zn?null:jt.getPrimaries(b.colorSpace),qt=b.colorSpace===Zn||ct===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=x(b.image,!1,s.maxTextureSize);Q=Ut(b,Q);let pt=r.convert(b.format,b.colorSpace),L=r.convert(b.type),et=E(b.internalFormat,pt,L,b.normalized,b.colorSpace,b.isVideoTexture);Dt(ot,b);let K,mt=b.mipmaps,ut=b.isVideoTexture!==!0,ft=Mt.__version===void 0||nt===!0,Bt=dt.dataReady,$t=T(b,Q);if(b.isDepthTexture)et=S(b.format===Ei,b.type),ft&&(ut?e.texStorage2D(i.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,L,null));else if(b.isDataTexture)if(mt.length>0){ut&&ft&&e.texStorage2D(i.TEXTURE_2D,$t,et,mt[0].width,mt[0].height);for(let ct=0,It=mt.length;ct<It;ct++)K=mt[ct],ut?Bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,pt,L,K.data):e.texImage2D(i.TEXTURE_2D,ct,et,K.width,K.height,0,pt,L,K.data);b.generateMipmaps=!1}else ut?(ft&&e.texStorage2D(i.TEXTURE_2D,$t,et,Q.width,Q.height),Bt&&de(b,Q,pt,L)):e.texImage2D(i.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,L,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ut&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,et,mt[0].width,mt[0].height,Q.depth);for(let ct=0,It=mt.length;ct<It;ct++)if(K=mt[ct],b.format!==Ae)if(pt!==null)if(ut){if(Bt)if(b.layerUpdates.size>0){let qt=Qc(K.width,K.height,b.format,b.type);for(let yt of b.layerUpdates){let ce=K.data.subarray(yt*qt/K.data.BYTES_PER_ELEMENT,(yt+1)*qt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,yt,K.width,K.height,1,pt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,pt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,et,K.width,K.height,Q.depth,0,K.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,Q.depth,pt,L,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,et,K.width,K.height,Q.depth,0,pt,L,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ut&&ft&&e.texStorage2D(i.TEXTURE_2D,$t,et,mt[0].width,mt[0].height);for(let ct=0,It=mt.length;ct<It;ct++)K=mt[ct],b.format!==Ae?pt!==null?ut?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,pt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,et,K.width,K.height,0,K.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,pt,L,K.data):e.texImage2D(i.TEXTURE_2D,ct,et,K.width,K.height,0,pt,L,K.data)}else if(b.isDataArrayTexture)if(ut){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,et,Q.width,Q.height,Q.depth),Bt)if(b.layerUpdates.size>0){let ct=Qc(Q.width,Q.height,b.format,b.type);for(let It of b.layerUpdates){let qt=Q.data.subarray(It*ct/Q.data.BYTES_PER_ELEMENT,(It+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,pt,L,qt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,L,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,pt,L,Q.data);else if(b.isData3DTexture)ut?(ft&&e.texStorage3D(i.TEXTURE_3D,$t,et,Q.width,Q.height,Q.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,L,Q.data)):e.texImage3D(i.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,pt,L,Q.data);else if(b.isFramebufferTexture){if(ft)if(ut)e.texStorage2D(i.TEXTURE_2D,$t,et,Q.width,Q.height);else{let ct=Q.width,It=Q.height;for(let qt=0;qt<$t;qt++)e.texImage2D(i.TEXTURE_2D,qt,et,ct,It,0,pt,L,null),ct>>=1,It>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),d.add(b),ct.onpaint=It=>{let qt=It.changedElements;for(let yt of d)qt.includes(yt.image)&&(yt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let qt=i.RGBA,yt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,yt,ce,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ut&&ft){let ct=Gt(mt[0]);e.texStorage2D(i.TEXTURE_2D,$t,et,ct.width,ct.height)}for(let ct=0,It=mt.length;ct<It;ct++)K=mt[ct],ut?Bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,pt,L,K):e.texImage2D(i.TEXTURE_2D,ct,et,pt,L,K);b.generateMipmaps=!1}else if(ut){if(ft){let ct=Gt(Q);e.texStorage2D(i.TEXTURE_2D,$t,et,ct.width,ct.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,L,Q)}else e.texImage2D(i.TEXTURE_2D,0,et,pt,L,Q);_(b)&&b.mipmapsAutoUpdate===!0&&v(ot),Mt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ee(R,b,q){if(b.image.length!==6)return;let ot=Ot(R,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let dt=n.get(nt);if(nt.version!==dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);let Mt=jt.getPrimaries(jt.workingColorSpace),j=b.colorSpace===Zn?null:jt.getPrimaries(b.colorSpace),Q=b.colorSpace===Zn||Mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,et=[];for(let yt=0;yt<6;yt++)!pt&&!L?et[yt]=x(b.image[yt],!0,s.maxCubemapSize):et[yt]=L?b.image[yt].image:b.image[yt],et[yt]=Ut(b,et[yt]);let K=et[0],mt=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),ft=E(b.internalFormat,mt,ut,b.normalized,b.colorSpace),Bt=b.isVideoTexture!==!0,$t=dt.__version===void 0||ot===!0,ct=nt.dataReady,It=T(b,K);Dt(i.TEXTURE_CUBE_MAP,b);let qt;if(b.isDepthTexture){if(ft=S(b.format===Ei,b.type),$t)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,K.width,K.height,0,mt,ut,null)}else if(pt){Bt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ft,K.width,K.height);for(let yt=0;yt<6;yt++){qt=et[yt].mipmaps;for(let ce=0;ce<qt.length;ce++){let Ve=qt[ce];b.format!==Ae?mt!==null?Bt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,Ve.width,Ve.height,mt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ft,Ve.width,Ve.height,0,Ve.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,Ve.width,Ve.height,mt,ut,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ft,Ve.width,Ve.height,0,mt,ut,Ve.data)}}}else{if(qt=b.mipmaps,Bt&&$t){qt.length>0&&It++;let yt=Gt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ft,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(L){Bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,et[yt].width,et[yt].height,mt,ut,et[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,et[yt].width,et[yt].height,0,mt,ut,et[yt].data);for(let ce=0;ce<qt.length;ce++){let Li=qt[ce].image[yt].image;Bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,Li.width,Li.height,mt,ut,Li.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ft,Li.width,Li.height,0,mt,ut,Li.data)}}else{Bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,mt,ut,et[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,mt,ut,et[yt]);for(let ce=0;ce<qt.length;ce++){let Ve=qt[ce];Bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,mt,ut,Ve.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ft,mt,ut,Ve.image[yt])}}}_(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function se(R,b,q,ot,nt,dt){let Mt=r.convert(q.format,q.colorSpace),j=r.convert(q.type),Q=E(q.internalFormat,Mt,j,q.normalized,q.colorSpace),pt=n.get(b),L=n.get(q);if(L.__renderTarget=b,!pt.__hasExternalTextures){let et=Math.max(1,b.width>>dt),K=Math.max(1,b.height>>dt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,dt,Q,et,K,b.depth,0,Mt,j,null):e.texImage2D(nt,dt,Q,et,K,0,Mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,L.__webglTexture,0,Te(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,L.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(R,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ot=b.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,dt=S(b.stencilBuffer,nt),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(b),dt,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{let ot=b.textures;for(let nt=0;nt<ot.length;nt++){let dt=ot[nt],Mt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=E(dt.internalFormat,Mt,j,dt.normalized,dt.colorSpace);St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(b),Q,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(R,b,q){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(b.depthTexture);nt.__renderTarget=b;let dt=ot?b.depthTexture.image[0]:b.depthTexture.image;(!nt.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),ot?ht(b.depthTexture,0):st(b.depthTexture,0);let Mt=nt.__webglTexture,j=Te(b),Q=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,pt=b.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,Mt,0);else if(b.depthTexture.format===Ei)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(R){let b=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=ot}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let ot=0;ot<6;ot++)Ce(b.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Ce(b.__webglFramebuffer[0],R,0):Ce(b.__webglFramebuffer,R,0);else if(q){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=i.createRenderbuffer(),pn(b.__webglDepthbuffer[ot],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pn(b.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,b,q){let ot=n.get(R);b!==void 0&&se(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&an(R)}function ln(R){let b=R.texture,q=n.get(R),ot=n.get(b);R.addEventListener("dispose",P),B(R);let nt=R.textures,dt=R.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=b.version,o.memory.textures++),dt){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)q.__webglFramebuffer[j][Q]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let j=0,Q=nt.length;j<Q;j++){let pt=n.get(nt[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&St(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),et=E(Q.internalFormat,pt,L,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Te(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)se(q.__webglFramebuffer[j][Q],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else se(q.__webglFramebuffer[j],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let j=0,Q=nt.length;j<Q;j++){let pt=nt[j],L=n.get(pt),et=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,L.__webglTexture),Dt(et,pt),se(q.__webglFramebuffer,R,pt,i.COLOR_ATTACHMENT0+j,et,0),_(pt)&&v(et)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),Dt(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)se(q.__webglFramebuffer[Q],R,b,i.COLOR_ATTACHMENT0,j,Q);else se(q.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,j,0);_(b)?v(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&an(R)}function z(R){let b=R.textures;for(let q=0,ot=b.length;q<ot;q++){let nt=b[q];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let dt=y(R),Mt=n.get(nt).__webglTexture;e.bindTexture(dt,Mt),v(dt),e.unbindTexture()}}}let cn=[];function ye(R){if(R.samples>0){if(St(R)===!1){let b=R.textures,q=R.width,ot=R.height,nt=i.COLOR_BUFFER_BIT,dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),j=b.length>1;if(j)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let L=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,q,ot,0,0,q,ot,nt,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let L=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Te(R){return Math.min(s.maxSamples,R.samples)}function St(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ut(R,b){let q=R.colorSpace,ot=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==ds&&q!==Zn&&(jt.getTransfer(q)===ae?(ot!==Ae||nt!==Pe)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",q)),b}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=Z,this.getTextureUnits=tt,this.setTextureUnits=rt,this.setTexture2D=st,this.setTexture2DArray=lt,this.setTexture3D=vt,this.setTextureCube=ht,this.rebindTextures=je,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=se,this.useMultisampledRTT=St,this.dispose=O}function Dm(i,t){function e(n,s=Zn){let r,o=jt.getTransfer(s);if(n===Pe)return i.UNSIGNED_BYTE;if(n===g0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===M0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===kc)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===m0)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Ae)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===x0)return i.RED;if(n===S0)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===v0)return i.RG_INTEGER;if(n===_0)return i.RGBA_INTEGER;if(n===wo||n===Ao||n===Ro||n===No)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===y0||n===T0||n===b0||n===E0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===y0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===T0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===b0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===E0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===w0||n===A0||n===R0||n===N0||n===C0||n===Co||n===P0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===w0||n===A0)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===R0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===N0)return r.COMPRESSED_R11_EAC;if(n===C0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===P0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===D0||n===B0||n===L0||n===I0||n===U0||n===F0||n===O0||n===z0||n===k0||n===H0||n===G0||n===V0||n===W0||n===X0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===D0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===B0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===L0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===I0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===U0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===F0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===O0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===z0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===k0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===H0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===G0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===V0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===W0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===X0)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===q0||n===$0||n===Y0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===q0)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Y0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Z0||n===J0||n===Po||n===K0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Z0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===J0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===K0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`,f1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Bm,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p1=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,M=typeof XRWebGLBinding<"u",g=new f1,m={},x=e.getContextAttributes(),_=null,v=null,y=[],E=[],S=new Lt,T=null,B=null,A=new dn;A.viewport=new fe;let D=new dn;D.viewport=new fe;let P=[A,D],I=new c0,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=y[W];return st===void 0&&(st=new ar,y[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=y[W];return st===void 0&&(st=new ar,y[W]=st),st.getGripSpace()},this.getHand=function(W){let st=y[W];return st===void 0&&(st=new ar,y[W]=st),st.getHandSpace()};function k(W){let st=E.indexOf(W.inputSource);if(st===-1)return;let lt=y[st];lt!==void 0&&(lt.update(W.inputSource,W.frame,c||o),lt.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let W=0;W<y.length;W++){let st=E[W];st!==null&&(E[W]=null,y[W].disconnect(st))}C=null,O=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,v=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),B!==null){let W=B.camera;W.fov=B.fov,W.zoom=B.zoom,W.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,vt=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=x.stencil?Ei:yi,vt=x.stencil?Ts:Yn);let _t={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(_t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new xe(u.textureWidth,u.textureHeight,{format:Ae,type:Pe,depthTexture:new Ti(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new xe(f.framebufferWidth,f.framebufferHeight,{format:Ae,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(W){for(let st=0;st<W.removed.length;st++){let lt=W.removed[st],vt=E.indexOf(lt);vt>=0&&(E[vt]=null,y[vt].disconnect(lt))}for(let st=0;st<W.added.length;st++){let lt=W.added[st],vt=E.indexOf(lt);if(vt===-1){for(let _t=0;_t<y.length;_t++)if(_t>=E.length){E.push(lt),vt=_t;break}else if(E[_t]===null){E[_t]=lt,vt=_t;break}if(vt===-1)break}let ht=y[vt];ht&&ht.connect(lt)}}function G(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let st=W.near,lt=W.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),I.near=D.near=A.near=st,I.far=D.far=A.far=lt,(C!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,O=I.far),I.layers.mask=W.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let vt=W.parent,ht=I.cameras;G(I,vt);for(let _t=0;_t<ht.length;_t++)G(ht[_t],vt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),B===null&&W.isPerspectiveCamera&&(B={camera:W,fov:W.fov,zoom:W.zoom}),Z(W,I,vt)};function Z(W,st,lt){lt===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ga*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let tt=null;function rt(W,st){if(h=st.getViewerPose(c||o),p=st,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let vt=!1;lt.length!==I.cameras.length&&(I.cameras.length=0,vt=!0);for(let Ct=0;Ct<lt.length;Ct++){let Dt=lt[Ct],Ot=null;if(f!==null)Ot=f.getViewport(Dt);else{let de=d.getViewSubImage(u,Dt);Ot=de.viewport,Ct===0&&(t.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(v))}let Et=P[Ct];Et===void 0&&(Et=new dn,Et.layers.enable(Ct),Et.viewport=new fe,P[Ct]=Et),Et.matrix.fromArray(Dt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Dt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ct===0&&(I.matrix.copy(Et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),vt===!0&&I.cameras.push(Et)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Ct=d.getDepthInformation(lt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,s.renderState)}if(ht&&ht.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<lt.length;Ct++){let Dt=lt[Ct].camera;if(Dt){let Ot=m[Dt];Ot||(Ot=new uo,m[Dt]=Ot);let Et=d.getCameraImage(Dt);Ot.sourceTexture=Et}}}}for(let lt=0;lt<y.length;lt++){let vt=E[lt],ht=y[lt];vt!==null&&ht!==void 0&&ht.update(vt,st,c||o)}tt&&tt(W,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let it=new p2;it.setAnimationLoop(rt),this.setAnimationLoop=function(W){tt=W},this.dispose=function(){}}},Im=new ne,b2=new Ht;b2.set(-1,0,0,0,1,0,0,0,1);function Um(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Jc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Oe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Oe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,v=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(b2),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Oe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fm(i,t,e,n){let s={},r={};function o(x,_){let v=_.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,_){let v=s[x.id];v===void 0&&(p(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",g));let y=_.program;n.updateUBOMapping(x,y);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let _=i.createBuffer(),v=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],v=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,S=v.length;E<S;E++){let T=v[E];if(Array.isArray(T))for(let B=0,A=T.length;B<A;B++)h(T[B],E,B,y);else h(T,E,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,v,y){if(u(x,_,v,y)===!0){let E=x.__offset,S=x.value;if(Array.isArray(S)){let T=0;for(let B=0;B<S.length;B++){let A=S[B],D=M(A,!0);d(A,x.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(S,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function d(x,_,v){typeof x=="number"||typeof x=="boolean"?_[v]=x:x.isMatrix3?(_[v]=x.elements[0],_[v+1]=x.elements[1],_[v+2]=x.elements[2],_[v+3]=0,_[v+4]=x.elements[3],_[v+5]=x.elements[4],_[v+6]=x.elements[5],_[v+7]=0,_[v+8]=x.elements[6],_[v+9]=x.elements[7],_[v+10]=x.elements[8],_[v+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-v),v):x.toArray(_,v)}function u(x,_,v,y){let E=x.value,S=_+"_"+v;if(Array.isArray(E)){y[S]===void 0&&(y[S]=[]);let T=y[S],B=!1;for(let A=0;A<E.length;A++)f(E[A],T,A)===!0&&(B=!0);return B}return f(E,y,S)}function f(x,_,v){if(_[v]===void 0)return typeof x=="number"||typeof x=="boolean"?_[v]=x:ArrayBuffer.isView(x)?_[v]=x.slice():_[v]=x.clone(),!0;{let y=_[v];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return _[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function p(x){let _=x.uniforms,v=0,y=16;for(let S=0,T=_.length;S<T;S++){let B=Array.isArray(_[S])?_[S]:[_[S]];for(let A=0,D=B.length;A<D;A++){let P=B[A],I=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(_[S])||Array.isArray(P.value),O=v;for(let H=0,J=I.length;H<J;H++){let G=I[H],Z=M(G,C),tt=v%y,rt=tt%Z.boundary,it=tt+rt;v+=rt,it!==0&&y-it<Z.storage&&(v+=y-it),H===0&&(O=v),v+=Z.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((v-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let E=v%y;return E>0&&(v+=y-E),x.__size=v,x.__cache={},this}function M(x,_){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let _=x.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Om=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function zm(){return ci===null&&(ci=new Hi(Om,16,16,Yi,ze),ci.name="DFG_LUT",ci.minFilter=Me,ci.magFilter=Me,ci.wrapS=vn,ci.wrapT=vn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var il=class{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pe}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let M=f,g=new Set([_0,v0,S0]),m=new Set([Pe,Yn,_r,Ts,g0,M0]),x=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},y=null,E=null,S=[],T=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,P=null,I=null,C=null,O=null;this._outputColorSpace=sn;let k=0,H=0,J=null,G=-1,Z=null,tt=new fe,rt=new fe,it=null,W=new wt(0),st=0,lt=e.width,vt=e.height,ht=1,_t=null,Vt=null,Ct=new fe(0,0,lt,vt),Dt=new fe(0,0,lt,vt),Ot=!1,Et=new Gi,de=new qa,me=!1,Ee=!1,se=new ne,pn=new U,Ce=new fe,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ln(){return J===null?ht:1}let z=n;function cn(w,F){return e.getContext(w,F)}let ye,Te,St,Ie,Ut,Gt,R,b,q,ot,nt,dt,Mt,j,Q,pt,L,et,K,mt,ut,ft,Bt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let F="webgl2";if(z=cn(F,w),z===null)throw cn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(w){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),kt("WebGLRenderer: "+w.message),w}function $t(){ye=new Jp(z),ye.init(),ut=new Dm(z,ye),Te=new zp(z,ye,t,ut),St=new Cm(z,ye),Te.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),I=z.createFramebuffer(),C=z.createFramebuffer(),O=z.createFramebuffer(),Ie=new Qp(z),Ut=new gm,Gt=new Pm(z,ye,St,Ut,Te,ut,Ie),R=new Zp(A),b=new tf(z),ft=new Fp(z,b),q=new Kp(z,b,Ie,ft),ot=new e4(z,q,b,ft,Ie),et=new t4(z,Te,Gt),Q=new kp(Ut),nt=new mm(A,R,ye,Te,ft,Q),dt=new Um(A,Ut),Mt=new xm,j=new bm(ye),L=new Up(A,R,St,ot,p,l),pt=new Nm(A,ot,Te),Bt=new Fm(z,Ie,Te,St),K=new Op(z,ye,Ie),mt=new jp(z,ye,Ie),Ie.programs=nt.programs,A.capabilities=Te,A.extensions=ye,A.properties=Ut,A.renderLists=Mt,A.shadowMap=pt,A.state=St,A.info=Ie}M!==Pe&&(B=new i4(M,e.width,e.height,a,s,r));let ct=new p1(A,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(w){w!==void 0&&(ht=w,this.setSize(lt,vt,!1))},this.getSize=function(w){return w.set(lt,vt)},this.setSize=function(w,F,Y=!0){if(ct.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=w,vt=F,e.width=Math.floor(w*ht),e.height=Math.floor(F*ht),Y===!0&&(e.style.width=w+"px",e.style.height=F+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(lt*ht,vt*ht).floor()},this.setDrawingBufferSize=function(w,F,Y){lt=w,vt=F,ht=Y,e.width=Math.floor(w*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(M===Pe){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(Ct)},this.setViewport=function(w,F,Y,X){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,F,Y,X),St.viewport(tt.copy(Ct).multiplyScalar(ln()).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,F,Y,X){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,F,Y,X),St.scissor(rt.copy(Dt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(w){St.setScissorTest(Ot=w)},this.setOpaqueSort=function(w){_t=w},this.setTransparentSort=function(w){Vt=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Y=!0){let X=0;if(w){let $=!1;if(J!==null){let xt=J.texture.format;$=g.has(xt)}if($){let xt=J.texture.type,At=m.has(xt),gt=L.getClearColor(),bt=L.getClearAlpha(),Pt=gt.r,Wt=gt.g,Jt=gt.b;At?(x[0]=Pt,x[1]=Wt,x[2]=Jt,x[3]=bt,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=Pt,_[1]=Wt,_[2]=Jt,_[3]=bt,z.clearBufferiv(z.COLOR,0,_))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),L.dispose(),Mt.dispose(),j.dispose(),Gt.dispose(),Ut.dispose(),R.dispose(),ot.dispose(),q.dispose(),ft.dispose(),Bt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",mh),ct.removeEventListener("sessionend",gh),ss.stop()};function It(w){w.preventDefault(),jr("WebGLRenderer: Context Lost."),D=!0}function qt(){jr("WebGLRenderer: Context Restored."),D=!1;let w=Ie.autoReset,F=pt.enabled,Y=pt.autoUpdate,X=pt.needsUpdate,$=pt.type;$t(),Ie.autoReset=w,pt.enabled=F,pt.autoUpdate=Y,pt.needsUpdate=X,pt.type=$}function yt(w){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ce(w){let F=w.target;F.removeEventListener("dispose",ce),Ve(F)}function Ve(w){Li(w),Ut.remove(w)}function Li(w){let F=Ut.get(w).programs;F!==void 0&&(F.forEach(function(Y){nt.releaseProgram(Y)}),w.isShaderMaterial&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Y,X,$,xt){F===null&&(F=an);let At=$.isMesh&&$.matrixWorld.determinantAffine()<0,gt=d3(w,F,Y,X,$);St.setMaterial(X,At);let bt=Y.index,Pt=1;if(X.wireframe===!0){if(bt=q.getWireframeAttribute(Y),bt===void 0)return;Pt=2}let Wt=Y.drawRange,Jt=Y.attributes.position,Rt=Wt.start*Pt,Kt=(Wt.start+Wt.count)*Pt;xt!==null&&(Rt=Math.max(Rt,xt.start*Pt),Kt=Math.min(Kt,(xt.start+xt.count)*Pt)),bt!==null?(Rt=Math.max(Rt,0),Kt=Math.min(Kt,bt.count)):Jt!=null&&(Rt=Math.max(Rt,0),Kt=Math.min(Kt,Jt.count));let De=Kt-Rt;if(De<0||De===1/0)return;ft.setup($,X,gt,Y,bt);let Se,ge=K;if(bt!==null&&(Se=b.get(bt),ge=mt,ge.setIndex(Se)),$.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*ln()),ge.setMode(z.LINES)):ge.setMode(z.TRIANGLES);else if($.isLine){let Qe=X.linewidth;Qe===void 0&&(Qe=1),St.setLineWidth(Qe*ln()),$.isLineSegments?ge.setMode(z.LINES):$.isLineLoop?ge.setMode(z.LINE_LOOP):ge.setMode(z.LINE_STRIP)}else $.isPoints?ge.setMode(z.POINTS):$.isSprite&&ge.setMode(z.TRIANGLES);if($.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Qe=$._multiDrawStarts,Nt=$._multiDrawCounts,hn=$._multiDrawCount,re=bt?b.get(bt).bytesPerElement:1,rs=Ut.get(X).currentProgram.getUniforms();for(let tn=0;tn<hn;tn++)rs.setValue(z,"_gl_DrawID",tn),ge.render(Qe[tn]/re,Nt[tn])}else if($.isInstancedMesh)ge.renderInstances(Rt,De,$.count);else if(Y.isInstancedBufferGeometry){let Qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Nt=Math.min(Y.instanceCount,Qe);ge.renderInstances(Rt,De,Nt)}else ge.render(Rt,De)};function ph(w,F,Y,X){P!==null&&w.isNodeMaterial&&P.setObject(X,w),me===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=Oe,w.needsUpdate=!0,Or(w,F,X),w.side=qn,w.needsUpdate=!0,Or(w,F,X),w.side=Tn):Or(w,F,X)}this.compile=function(w,F,Y=null){Y===null&&(Y=w),P!==null&&P.renderStart(w,F,Y),E=j.get(Y),E.init(F),T.push(E),Y.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),w!==Y&&w.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Ee=this.localClippingEnabled,me=Q.init(this.clippingPlanes,Ee),me===!0&&Q.setGlobalState(this.clippingPlanes,F),P!==null&&pt.render(E.state.shadowsArray,Y,F);let X=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){let gt=xt[At];ph(gt,Y,F,$),X.add(gt)}else ph(xt,Y,F,$),X.add(xt)}),E=T.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(w,F,Y=null){let X=this.compile(w,F,Y);return new Promise($=>{function xt(){if(X.forEach(function(At){let bt=Ut.get(At).currentProgram;(bt===void 0||bt.isReady())&&X.delete(At)}),X.size===0){$(w);return}setTimeout(xt,10)}ye.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let $l=null;function h3(w){$l&&$l(w)}function mh(){ss.stop()}function gh(){ss.start()}let ss=new p2;ss.setAnimationLoop(h3),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(w){$l=w,ct.setAnimationLoop(w),w===null?ss.stop():ss.start()},ct.addEventListener("sessionstart",mh),ct.addEventListener("sessionend",gh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(w,F);let Y=ct.enabled===!0&&ct.isPresenting===!0,X=B!==null&&(J===null||Y)&&B.begin(A,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,J),E=j.get(w,T.length),E.init(F),E.state.textureUnits=Gt.getTextureUnits(),T.push(E),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?de.setFromArrayCamera(F):Et.setFromProjectionMatrix(se,Rn,F.reversedDepth),Ee=this.localClippingEnabled,me=Q.init(this.clippingPlanes,Ee),y=Mt.get(w,S.length),y.init(),S.push(y),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&Yl(At,F,-1/0,A.sortObjects)}Yl(w,F,0,A.sortObjects),y.finish(),P!==null&&P.updateLights(E.state.lightsArray),A.sortObjects===!0&&y.sort(_t,Vt),je=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,je&&L.addToRenderList(y,w),this.info.autoReset===!0&&this.info.reset(),me===!0&&Q.beginShadows();let $=E.state.shadowsArray;if(pt.render($,w,F),me===!0&&Q.endShadows(),(X&&B.hasRenderPass())===!1){let At=y.opaque,gt=y.transmissive;if(E.setupLights(),F.isArrayCamera){let bt=F.cameras;if(gt.length>0)for(let Pt=0,Wt=bt.length;Pt<Wt;Pt++){let Jt=bt[Pt];xh(At,gt,w,Jt)}je&&L.render(w);for(let Pt=0,Wt=bt.length;Pt<Wt;Pt++){let Jt=bt[Pt];Mh(y,w,Jt,Jt.viewport)}}else gt.length>0&&xh(At,gt,w,F),je&&L.render(w),Mh(y,w,F)}J!==null&&H===0&&(Gt.updateMultisampleRenderTarget(J),Gt.updateRenderTargetMipmap(J)),X&&B.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),ft.resetDefaultState(),G=-1,Z=null,T.pop(),T.length>0?(E=T[T.length-1],Gt.setTextureUnits(E.state.textureUnits),me===!0&&Q.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?y=S[S.length-1]:y=null,P!==null&&P.renderEnd()};function Yl(w,F,Y,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let At=F.isArrayCamera?de:Et;if(!w.frustumCulled||w.intersectsFrustum(At)){X&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);let gt=ot.update(w),bt=w.material;bt.visible&&y.push(w,gt,bt,Y,Ce.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let At=F.isArrayCamera?de:Et;if(!w.frustumCulled||w.intersectsFrustum(At)){let gt=ot.update(w),bt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ce.copy(gt.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(bt)){let Pt=gt.groups;for(let Wt=0,Jt=Pt.length;Wt<Jt;Wt++){let Rt=Pt[Wt],Kt=bt[Rt.materialIndex];Kt&&Kt.visible&&y.push(w,gt,Kt,Y,Ce.z,Rt,F)}}else bt.visible&&y.push(w,gt,bt,Y,Ce.z,null,F)}}}let xt=w.children;for(let At=0,gt=xt.length;At<gt;At++)Yl(xt[At],F,Y,X)}function Mh(w,F,Y,X){let{opaque:$,transmissive:xt,transparent:At}=w;E.setupLightsView(Y),me===!0&&Q.setGlobalState(A.clippingPlanes,Y),X&&St.viewport(tt.copy(X)),$.length>0&&ta($,F,Y),xt.length>0&&ta(xt,F,Y),At.length>0&&ta(At,F,Y),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function xh(w,F,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Rt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new xe(1,1,{generateMipmaps:!0,type:Rt?ze:Pe,minFilter:bi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let xt=E.state.transmissionRenderTarget[X.id],At=X.viewport||tt;xt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),bt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(W),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),je&&L.render(Y);let Wt=A.toneMapping;A.toneMapping=bn;let Jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),me===!0&&Q.setGlobalState(A.clippingPlanes,X),ta(w,Y,X),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Kt=0,De=F.length;Kt<De;Kt++){let Se=F[Kt],{object:ge,geometry:Qe,material:Nt,group:hn}=Se;if(Nt.side===Tn&&ge.layers.test(X.layers)){let re=Nt.side;Nt.side=Oe,Nt.needsUpdate=!0,Sh(ge,Y,X,Qe,Nt,hn),Nt.side=re,Nt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt))}A.setRenderTarget(gt,bt,Pt),A.setClearColor(W,st),Jt!==void 0&&(X.viewport=Jt),A.toneMapping=Wt}function ta(w,F,Y){let X=F.isScene===!0?F.overrideMaterial:null;for(let $=0,xt=w.length;$<xt;$++){let At=w[$],{object:gt,geometry:bt,group:Pt}=At,Wt=At.material;Wt.allowOverride===!0&&X!==null&&(Wt=X),gt.layers.test(Y.layers)&&Sh(gt,F,Y,bt,Wt,Pt)}}function Sh(w,F,Y,X,$,xt){P!==null&&$.isNodeMaterial&&P.setObject(w,$),w.onBeforeRender(A,F,Y,X,$,xt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(A,F,Y,X,w,xt),$.transparent===!0&&$.side===Tn&&$.forceSinglePass===!1?($.side=Oe,$.needsUpdate=!0,A.renderBufferDirect(Y,F,X,$,w,xt),$.side=qn,$.needsUpdate=!0,A.renderBufferDirect(Y,F,X,$,w,xt),$.side=Tn):A.renderBufferDirect(Y,F,X,$,w,xt),w.onAfterRender(A,F,Y,X,$,xt)}function vh(w){let F=0;for(let Y of w)Y.texture!==null&&F++;return F}function Or(w,F,Y){F.isScene!==!0&&(F=an);let X=Ut.get(w),$=E.state.lights,xt=E.state.shadowsArray,At=$.state.version,gt=nt.getParameters(w,$.state,xt,F,Y,E.state.lightProbeGridArray),bt=nt.getProgramCacheKey(gt),Pt=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=R.get(w.envMap||X.environment,Wt),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",ce),Pt=new Map,X.programs=Pt,X.programVariants=new Map);let Jt=Pt.get(bt);if(Jt!==void 0){if(X.currentProgram===Jt&&X.lightsStateVersion===At)return yh(w,gt),Jt}else gt.uniforms=nt.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,Y,gt),w.onBeforeCompile(gt,A),Jt=nt.acquireProgram(gt,bt),Pt.set(bt,Jt),X.uniforms=gt.uniforms;let Rt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),yh(w,gt),X.needsLights=p3(w),X.lightsStateVersion=At,X.needsLights&&(Rt.ambientLightColor.value=$.state.ambient,Rt.lightProbe.value=$.state.probe,Rt.sunLights.value=$.state.sun,Rt.sunLightShadows.value=$.state.sunShadow,Rt.directionalLights.value=$.state.directional,Rt.directionalLightShadows.value=$.state.directionalShadow,Rt.spotLights.value=$.state.spot,Rt.spotLightShadows.value=$.state.spotShadow,Rt.rectAreaLights.value=$.state.rectArea,Rt.ltc_1.value=$.state.rectAreaLTC1,Rt.ltc_2.value=$.state.rectAreaLTC2,Rt.pointLights.value=$.state.point,Rt.pointLightShadows.value=$.state.pointShadow,Rt.hemisphereLights.value=$.state.hemi,Rt.sunShadowMatrix.value=$.state.sunShadowMatrix,Rt.sunShadowCascade.value=$.state.sunShadowCascade,Rt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Rt.spotLightMatrix.value=$.state.spotLightMatrix,Rt.spotLightMap.value=$.state.spotLightMap,Rt.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=vh(E.state.lightProbeGridArray),X.currentProgram=Jt,X.uniformsList=null,Jt}function u3(w,F,Y,X,$){let xt=Ut.get(w),At=xt.currentProgram.id+","+X+","+$,gt=xt.programVariants.get(At);return gt===void 0?(gt=Or(w,F,Y),xt.programVariants.set(At,gt)):(xt.currentProgram=gt,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=$),gt}function _h(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=yr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function yh(w,F){let Y=Ut.get(w);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function d3(w,F,Y,X,$){F.isScene!==!0&&(F=an),Gt.resetTextureUnits();let xt=F.fog,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,gt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:jt.workingColorSpace,bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pt=R.get(X.envMap||At,bt),Wt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Jt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,De=!!Y.morphAttributes.color,Se=bn;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Se=A.toneMapping);let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qe=ge!==void 0?ge.length:0,Nt=Ut.get(X),hn=E.state.lights;if(me===!0&&(Ee===!0||w!==Z)){let we=w===Z&&X.id===G;Q.setState(X,w,we)}let re=!1,rs=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==hn.state.version||$.isBatchedMesh&&Nt.batching===!1||!$.isBatchedMesh&&Nt.batching===!0||$.isBatchedMesh&&Nt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Nt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Nt.instancing===!1||!$.isInstancedMesh&&Nt.instancing===!0||$.isSkinnedMesh&&Nt.skinning===!1||!$.isSkinnedMesh&&Nt.skinning===!0||$.isInstancedMesh&&Nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Nt.instancingMorph===!1&&$.morphTexture!==null||Nt.envMap!==Pt||X.fog===!0&&Nt.fog!==xt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==Jt||Nt.morphTargets!==Rt||Nt.morphNormals!==Kt||Nt.morphColors!==De||Nt.morphTargetsCount!==Qe||Nt.numLightProbeGrids!==vh(E.state.lightProbeGridArray)?re=!0:(Nt.outputColorSpace!==gt||Nt.toneMapping!==Se)&&(rs=!0):(re=!0,Nt.__version=X.version);let tn=Nt.currentProgram;(re===!0||rs===!0)&&(tn=rs===!0?u3(X,F,$,gt,Se):Or(X,F,$),P&&X.isNodeMaterial&&P.onUpdateProgram(X,tn,Nt));let ea=!1,Ii=!1,os=!1,ie=tn.getUniforms(),Ze=Nt.uniforms;if(St.useProgram(tn.program)&&(ea=!0,Ii=!0,os=!0),X.id!==G&&(G=X.id,Ii=!0),ea||Z!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ie.setValue(z,"projectionMatrix",w.projectionMatrix),ie.setValue(z,"viewMatrix",w.matrixWorldInverse);let We=ie.map.cameraPosition;We!==void 0&&We.setValue(z,pn.setFromMatrixPosition(w.matrixWorld)),Te.logarithmicDepthBuffer&&ie.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ie.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Ii=!0,os=!0)}if(Nt.needsLights&&(hn.state.sunShadowMap.length>0&&ie.setValue(z,"sunShadowMap",hn.state.sunShadowMap,Gt),hn.state.directionalShadowMap.length>0&&ie.setValue(z,"directionalShadowMap",hn.state.directionalShadowMap,Gt),hn.state.spotShadowMap.length>0&&ie.setValue(z,"spotShadowMap",hn.state.spotShadowMap,Gt),hn.state.pointShadowMap.length>0&&ie.setValue(z,"pointShadowMap",hn.state.pointShadowMap,Gt)),$.isSkinnedMesh){ie.setOptional(z,$,"bindMatrix"),ie.setOptional(z,$,"bindMatrixInverse");let we=$.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ie.setValue(z,"boneTexture",we.boneTexture,Gt))}$.isBatchedMesh&&(ie.setOptional(z,$,"batchingTexture"),ie.setValue(z,"batchingTexture",$._matricesTexture,Gt),ie.setOptional(z,$,"batchingIdTexture"),ie.setValue(z,"batchingIdTexture",$._indirectTexture,Gt),ie.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&ie.setValue(z,"batchingColorTexture",$._colorsTexture,Gt));let Fn=Y.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&et.update($,Y,tn),(Ii||Nt.receiveShadow!==$.receiveShadow)&&(Nt.receiveShadow=$.receiveShadow,ie.setValue(z,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=zm()),Ii){if(ie.setValue(z,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&f3(Ze,os),xt&&X.fog===!0&&dt.refreshFogUniforms(Ze,xt),dt.refreshMaterialUniforms(Ze,X,ht,vt,E.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let we=v,We=0;for(let pi of E.state.lightProbeGridArray)pi.texture!==null&&(we.textures[We]=pi.texture,we.min[We]=pi.boundingBox.min,we.max[We]=pi.boundingBox.max,we.resolution[We]=pi.resolution,We++);for(let pi in we)we[pi].length=We;Ze.probesSH.value=we.textures,Ze.probesMin.value=we.min,Ze.probesMax.value=we.max,Ze.probesResolution.value=we.resolution}yr.upload(z,_h(Nt),Ze,Gt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(yr.upload(z,_h(Nt),Ze,Gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ie.setValue(z,"center",$.center),ie.setValue(z,"modelViewMatrix",$.modelViewMatrix),ie.setValue(z,"normalMatrix",$.normalMatrix),ie.setValue(z,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let we=X.uniformsGroups;for(let We=0,pi=we.length;We<pi;We++){let bh=we[We];Bt.update(bh,tn),Bt.bind(bh,tn)}}return tn}function f3(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function p3(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,F,Y){let X=Ut.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=F,Ut.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Y=Ut.get(w);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Y=0){J=w,k=F,H=Y;let X=null,$=!1,xt=!1;if(w){let gt=Ut.get(w);if(gt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(z.FRAMEBUFFER,gt.__webglFramebuffer),tt.copy(w.viewport),rt.copy(w.scissor),it=w.scissorTest,St.viewport(tt),St.scissor(rt),St.setScissorTest(it),G=-1;return}else if(gt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(gt.__hasExternalTextures)Gt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Wt=w.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&Ut.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let bt=w.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(xt=!0);let Pt=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?X=Pt[F][Y]:X=Pt[F],$=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?X=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(Pt)?X=Pt[Y]:X=Pt,tt.copy(w.viewport),rt.copy(w.scissor),it=w.scissorTest}else tt.copy(Ct).multiplyScalar(ht).floor(),rt.copy(Dt).multiplyScalar(ht).floor(),it=Ot;if(Y!==0&&(X=I),St.bindFramebuffer(z.FRAMEBUFFER,X)&&St.drawBuffers(w,X),St.viewport(tt),St.scissor(rt),St.setScissorTest(it),$){let gt=Ut.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,Y)}else if(xt){let gt=F;for(let bt=0;bt<w.textures.length;bt++){let Pt=Ut.get(w.textures[bt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+bt,Pt.__webglTexture,Y,gt)}}else if(w!==null&&Y!==0){let gt=Ut.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,Y)}G=-1};function Th(w){let F=Ut.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Te.textureFormatReadable(w.format),F.__typeReadable=Te.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Y,X,$,xt,At,gt=0){if(!(w&&w.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At],Array.isArray(bt)&&(bt=bt[0])),bt){St.bindFramebuffer(z.FRAMEBUFFER,bt);try{let Pt=w.textures[gt],Wt=Pt.format,Jt=Pt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);let Rt=Th(Pt);if(Rt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&Y>=0&&Y<=w.height-$&&z.readPixels(F,Y,X,$,ut.convert(Wt),ut.convert(Jt),xt)}finally{let Pt=J!==null?Ut.get(J).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,F,Y,X,$,xt,At,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At],Array.isArray(bt)&&(bt=bt[0])),bt)if(F>=0&&F<=w.width-X&&Y>=0&&Y<=w.height-$){St.bindFramebuffer(z.FRAMEBUFFER,bt);let Pt=w.textures[gt],Wt=Pt.format,Jt=Pt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);let Rt=Th(Pt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(F,Y,X,$,ut.convert(Wt),ut.convert(Jt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let De=J!==null?Ut.get(J).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,De);let Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Fu(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Kt),z.deleteSync(Se),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Y=0){let X=Math.pow(2,-Y),$=Math.floor(w.image.width*X),xt=Math.floor(w.image.height*X),At=F!==null?F.x:0,gt=F!==null?F.y:0;Gt.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,At,gt,$,xt),St.unbindTexture()},this.copyTextureToTexture=function(w,F,Y=null,X=null,$=0,xt=0){let At,gt,bt,Pt,Wt,Jt,Rt,Kt,De,Se=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(Y!==null)At=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Pt=Y.min.x,Wt=Y.min.y,Jt=Y.isBox3?Y.min.z:0;else{let ie=Math.pow(2,-$);At=Math.floor(Se.width*ie),gt=Math.floor(Se.height*ie),w.isDataArrayTexture?bt=Se.depth:w.isData3DTexture?bt=Math.floor(Se.depth*ie):bt=1,Pt=0,Wt=0,Jt=0}X!==null?(Rt=X.x,Kt=X.y,De=X.z):(Rt=0,Kt=0,De=0);let ge=ut.convert(F.format),Qe=ut.convert(F.type),Nt;F.isData3DTexture?(Gt.setTexture3D(F,0),Nt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Nt=z.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Nt=z.TEXTURE_2D),St.activeTexture(z.TEXTURE0),St.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),St.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),St.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let hn=St.getParameter(z.UNPACK_ROW_LENGTH),re=St.getParameter(z.UNPACK_IMAGE_HEIGHT),rs=St.getParameter(z.UNPACK_SKIP_PIXELS),tn=St.getParameter(z.UNPACK_SKIP_ROWS),ea=St.getParameter(z.UNPACK_SKIP_IMAGES);St.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),St.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),St.pixelStorei(z.UNPACK_SKIP_PIXELS,Pt),St.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),St.pixelStorei(z.UNPACK_SKIP_IMAGES,Jt);let Ii=w.isDataArrayTexture||w.isData3DTexture,os=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let ie=Ut.get(w),Ze=Ut.get(F),Fn=Ut.get(ie.__renderTarget),we=Ut.get(Ze.__renderTarget);St.bindFramebuffer(z.READ_FRAMEBUFFER,Fn.__webglFramebuffer),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let We=0;We<bt;We++)Ii&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,$,Jt+We),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,xt,De+We)),z.blitFramebuffer(Pt,Wt,Pt+At,Wt+gt,Rt,Kt,Rt+At,Kt+gt,z.DEPTH_BUFFER_BIT,z.NEAREST);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Ut.has(w)){let ie=Ut.get(w),Ze=Ut.get(F);St.bindFramebuffer(z.READ_FRAMEBUFFER,C),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Fn=0;Fn<bt;Fn++)Ii?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ie.__webglTexture,$,Jt+Fn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ie.__webglTexture,$),os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.__webglTexture,xt,De+Fn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ze.__webglTexture,xt),$!==0?z.blitFramebuffer(Pt,Wt,Pt+At,Wt+gt,Rt,Kt,Rt+At,Kt+gt,z.COLOR_BUFFER_BIT,z.NEAREST):os?z.copyTexSubImage3D(Nt,xt,Rt,Kt,De+Fn,Pt,Wt,At,gt):z.copyTexSubImage2D(Nt,xt,Rt,Kt,Pt,Wt,At,gt);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else os?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Nt,xt,Rt,Kt,De,At,gt,bt,ge,Qe,Se.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,xt,Rt,Kt,De,At,gt,bt,ge,Se.data):z.texSubImage3D(Nt,xt,Rt,Kt,De,At,gt,bt,ge,Qe,Se):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Rt,Kt,At,gt,ge,Qe,Se.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Rt,Kt,Se.width,Se.height,ge,Se.data):z.texSubImage2D(z.TEXTURE_2D,xt,Rt,Kt,At,gt,ge,Qe,Se);St.pixelStorei(z.UNPACK_ROW_LENGTH,hn),St.pixelStorei(z.UNPACK_IMAGE_HEIGHT,re),St.pixelStorei(z.UNPACK_SKIP_PIXELS,rs),St.pixelStorei(z.UNPACK_SKIP_ROWS,tn),St.pixelStorei(z.UNPACK_SKIP_IMAGES,ea),xt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),St.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){k=0,H=0,J=null,St.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var wi=new Float32Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,688e-14,3684e-17,2206e-22,914e-14,552e-16,4338e-22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7245e-13,3186e-14,3326e-17,2411e-12,2974e-13,4514e-15,3801e-12,9674e-13,1146e-13,4226e-12,1768e-12,1016e-12,3757e-12,2173e-12,4102e-12,3184e-12,2451e-12,9259e-12,2701e-12,2621e-12,1347e-11,2642e-12,3031e-12,1432e-11,3043e-12,3388e-12,1237e-11,2658e-12,2429e-12,8999e-12,1712e-12,1464e-12,4879e-12,7524e-13,6992e-13,1219e-12,5331e-13,251e-12,4456e-14,6989e-14,441e-14,4329e-18,0,0,0,0,0,0,0,0,0,1091e-12,1324e-13,2128e-15,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1199e-11,5323e-13,6295e-16,4006e-11,5223e-12,8669e-14,6431e-11,1811e-11,221e-11,7545e-11,3612e-11,1961e-11,7146e-11,4863e-11,8009e-11,64e-9,5535e-11,1869e-10,5883e-11,6057e-11,2948e-10,6296e-11,7641e-11,359e-9,742e-10,1011e-10,3657e-10,7707e-11,1133e-10,3259e-10,6636e-11,1014e-10,2626e-10,4717e-11,7227e-11,1945e-10,3233e-11,5029e-11,1352e-10,2051e-11,3252e-11,8836e-11,1282e-11,196e-10,5409e-11,6787e-12,9744e-12,2855e-11,3035e-12,3553e-12,1129e-11,2961e-11,4204e-12,1653e-12,2118e-13,6521e-14,2231e-14,2123e-13,6588e-14,2269e-14,2131e-13,6758e-14,2359e-14,2133e-13,6963e-14,2429e-14,2095e-13,7152e-14,2404e-14,2022e-13,7253e-14,2217e-14,1905e-13,713e-13,1827e-14,1633e-13,6618e-14,1283e-14,1551e-13,5597e-14,7194e-15,1327e-13,3943e-14,2956e-15,1031e-13,2297e-14,794e-15,6988e-14,1022e-14,1159e-16,3523e-14,2769e-15,6554e-18,0,0,0,1272e-10,5078e-12,5957e-15,4177e-10,5007e-11,8347e-13,6668e-10,1754e-10,2165e-11,7887e-10,3579e-10,1957e-10,7481e-10,4915e-10,8137e-10,6711e-10,5699e-10,1934e-9,6294e-10,6297e-10,3099e-9,6818e-10,7949e-10,3823e-9,7885e-10,1051e-9,3933e-9,8091e-10,1193e-9,353e-8,7023e-10,1098e-9,2859e-9,5034e-10,8054e-10,2142e-9,3463e-10,5683e-10,1526e-9,2297e-10,3855e-10,1041e-9,148e-9,2526e-10,6812e-10,9218e-11,1596e-10,4263e-10,5427e-11,9482e-11,2533e-10,3788e-10,9087e-11,1407e-10,2642e-11,1781e-11,1467e-11,2673e-11,1816e-11,1527e-11,276e-10,192e-10,1709e-11,2896e-11,2084e-11,2007e-11,2999e-11,2261e-11,2428e-11,3082e-11,2455e-11,2987e-11,3135e-11,2653e-11,3686e-11,314e-10,2823e-11,4504e-11,3092e-11,2947e-11,5396e-11,2996e-11,3009e-11,6279e-11,2818e-11,2973e-11,7059e-11,2603e-11,2862e-11,7622e-11,2368e-11,2693e-11,788e-10,2128e-11,2484e-11,7788e-11,9107e-10,5652e-11,7365e-11,3054e-9,3522e-10,7157e-11,4924e-9,1176e-9,1877e-10,5732e-9,2343e-9,1245e-9,5231e-9,3123e-9,5108e-9,4605e-9,3607e-9,1229e-8,4202e-9,3999e-9,1995e-8,4446e-9,5072e-9,2485e-8,5005e-9,6766e-9,2568e-8,5164e-9,7732e-9,2302e-8,4405e-9,7098e-9,1851e-8,3074e-9,5155e-9,1365e-8,2059e-9,3546e-9,9494e-9,1314e-9,2347e-9,6281e-9,8078e-10,1479e-9,3951e-9,4798e-10,8962e-10,2365e-9,2712e-10,5167e-10,1346e-9,3899e-9,6166e-10,7299e-10,6656e-10,4574e-10,4453e-10,6741e-10,4663e-10,4609e-10,6976e-10,4921e-10,5071e-10,7361e-10,5333e-10,5817e-10,7674e-10,5789e-10,6853e-10,7951e-10,6308e-10,8227e-10,817e-9,6868e-10,9953e-10,828e-9,7406e-10,1202e-9,8257e-10,7868e-10,1435e-9,8158e-10,8208e-10,1682e-9,7847e-10,8289e-10,1923e-9,7446e-10,8216e-10,2129e-9,6973e-10,7985e-10,2275e-9,6444e-10,7636e-10,234e-8,5708e-9,9073e-10,2316e-9,1763e-8,2556e-9,2235e-9,284e-7,7214e-9,2613e-9,3331e-8,1377e-8,7095e-9,3071e-8,1794e-8,2412e-8,2626e-8,1974e-8,5619e-8,223e-7,203e-7,9039e-8,2146e-8,2395e-8,1117e-7,2188e-8,2968e-8,1137e-7,2059e-8,3236e-8,9946e-8,1656e-8,287e-7,7704e-8,1112e-8,2021e-8,5396e-8,6985e-9,1323e-8,3504e-8,4147e-9,8117e-9,2125e-8,2347e-9,4694e-9,1208e-8,1258e-9,2552e-9,6443e-9,6434e-10,1307e-9,3241e-9,2426e-8,2927e-9,156e-8,1093e-8,7655e-9,9869e-9,1106e-8,7776e-9,1013e-8,1141e-8,8124e-9,1087e-8,1205e-8,8688e-9,1202e-8,1257e-8,9301e-9,1354e-8,1306e-8,1001e-8,1549e-8,1349e-8,108e-7,1787e-8,1371e-8,1159e-8,2067e-8,1388e-8,1229e-8,2382e-8,1391e-8,1286e-8,272e-7,1356e-8,1316e-8,3065e-8,1292e-8,1324e-8,3385e-8,1243e-8,1314e-8,3647e-8,1173e-8,1287e-8,3822e-8,4538e-8,1357e-8,3887e-8,1022e-7,2205e-8,3855e-8,1403e-7,4584e-8,3949e-8,1582e-7,7918e-8,5699e-8,1446e-7,1002e-7,125e-6,1175e-7,1043e-7,2484e-7,9168e-8,9899e-8,3666e-7,7506e-8,9814e-8,4163e-7,6619e-8,1027e-7,3847e-7,5604e-8,979e-7,301e-6,4321e-8,7956e-8,2073e-7,2988e-8,529e-7,1304e-7,2195e-8,3362e-8,7922e-8,2012e-8,2283e-8,5047e-8,2555e-8,1976e-8,3857e-8,4148e-8,2458e-8,4042e-8,8548e-8,4253e-8,5821e-8,2776e-7,1119e-7,1071e-7,1643e-7,1129e-7,1566e-7,1658e-7,1143e-7,16e-5,17e-5,1185e-7,1694e-7,1789e-7,1254e-7,1832e-7,1863e-7,1328e-7,2006e-7,1949e-7,1414e-7,222e-6,2043e-7,151e-6,2471e-7,2136e-7,1613e-7,2757e-7,2189e-7,1718e-7,3073e-7,2292e-7,1818e-7,3412e-7,2325e-7,1895e-7,3771e-7,238e-6,1964e-7,4137e-7,2537e-7,2028e-7,4491e-7,3645e-7,2174e-7,4817e-7,.001213,2948e-7,5114e-7,8396e-7,3755e-7,5487e-7,7165e-7,4791e-7,6359e-7,6125e-7,539e-6,8505e-7,4906e-7,5189e-7,.001179,3968e-7,4644e-7,.001433,3405e-7,4179e-7,.001454,3185e-7,4033e-7,.00128,302e-6,3846e-7,.001033,2853e-7,3452e-7,8093e-7,2727e-7,298e-6,6544e-7,277e-6,2695e-7,5718e-7,2977e-7,269e-6,5489e-7,3349e-7,2903e-7,5715e-7,3902e-7,3324e-7,6353e-7,4464e-7,3932e-7,7466e-7,5511e-7,4796e-7,9041e-7,753e-6,6129e-7,.001077,.001307,9671e-7,.001064,.001319,98e-5,.001086,.001371,.00102,.001149,.00146,.001084,.001241,.001602,.001163,.001357,.00176,.001264,.001501,.001923,.00139,.001671,.002092,.001534,.001872,.002222,.001683,.002109,.002334,.001829,.002385,.002417,.001945,.002712,.002494,.002022,.003071,.00262,.002083,.003424,.002925,.002157,.003716,.003721,.002241,.0039,.0024,.002107,.004001,.002015,.002052,.004065,.00179,.001989,.004138,.00158,.001843,.00417,.001428,.001689,.004047,.001329,.001562,.003738,.001269,.001476,.003342,.001228,.001405,.002973,.0012,.00134,.002694,.001192,.001293,.00252,.001227,.001281,.002438,.001285,.00131,.002438,.001283,.001357,.00252,.001271,.001382,.002683,.001297,.001418,.002786,.001393,.001503,.002803,.001575,.001615,.002827,.003868,.003631,.003493,.003962,.003709,.003578,.004219,.003929,.003821,.004703,.004288,.00418,.005012,.004617,.004642,.00526,.00495,.005214,.005426,.005253,.005885,.005526,.005515,.006632,.005585,.005713,.00741,.005608,.00581,.008127,.005586,.005837,.008755,.005546,.005786,.009195,.005524,.005686,.009408,.005597,.005551,.009403,.006123,.005387,.009217,.004504,.004952,.008973,.003935,.004635,.008711,.003564,.004331,.008451,.003272,.004029,.008147,.003066,.003765,.007719,.002931,.003561,.007171,.002837,.003413,.006629,.002764,.003287,.006179,.002703,.003184,.005857,.002665,.003109,.005654,.002728,.003084,.005535,.002724,.003099,.005492,.002643,.003086,.00552,.002572,.003029,.005537,.002563,.002998,.005425,.002629,.003028,.005281,.002772,.003077,.005199,.006697,.007082,.007414,.006818,.007227,.007622,.007142,.007622,.008194,.00775,.008232,.008983,.008068,.008702,.00991,.0083,.009139,.01095,.008433,.009493,.01203,.008493,.009751,.01307,.00852,.009896,.01397,.008555,.00989,.01461,.008428,.009765,.015,.008246,.009527,.0151,.008076,.009235,.01492,.008,.008892,.01455,.008337,.008487,.01402,.006687,.0078,.01347,.006028,.007272,.01291,.005586,.006818,.01237,.005249,.006405,.01185,.005029,.006062,.01126,.004925,.005819,.01061,.004801,.005656,.01004,.004648,.005497,.009607,.004521,.005337,.009316,.004462,.005219,.00906,.00454,.005182,.008785,.004499,.005164,.008587,.00436,.005075,.008494,.004247,.004938,.008391,.004213,.004858,.008174,.004263,.004853,.00796,.004375,.004869,.007822,.009572,.0106,.01173,.009686,.01077,.01205,.009991,.01125,.01292,.0106,.01199,.01404,.01088,.01251,.01528,.01106,.01296,.01657,.01114,.01329,.01779,.01114,.01347,.01884,.01111,.01351,.0196,.01113,.01339,.01997,.01092,.01312,.02005,.01065,.01274,.01979,.01037,.01229,.01929,.01015,.01177,.01862,.01029,.01118,.01782,.008798,.01037,.01704,.008096,.009696,.01628,.007598,.009134,.01559,.007221,.008641,.01495,.007002,.008263,.01428,.006931,.008013,.01359,.00676,.007838,.01302,.006557,.007642,.0126,.006392,.007432,.01227,.006311,.007275,.0119,.006386,.007215,.01152,.00631,.007163,.01127,.006141,.007037,.01113,.006012,.006872,.01098,.005973,.006777,.01073,.006022,.006764,.01049,.00613,.006769,.01033,.01246,.014,.0159,.01255,.01418,.01629,.0128,.01467,.01735,.01336,.01544,.01867,.01355,.01593,.02006,.01366,.01633,.02145,.01367,.01659,.02267,.01362,.01669,.02362,.01355,.01664,.02419,.01354,.01642,.02429,.01327,.01605,.02409,.01291,.01555,.02355,.01254,.01497,.02279,.01222,.01431,.02189,.01222,.01361,.0209,.0109,.01272,.01996,.01017,.01194,.01907,.009622,.0113,.01828,.009211,.01075,.01756,.008982,.01034,.01684,.008927,.01009,.01612,.008723,.009896,.01553,.008475,.009661,.01509,.008285,.009416,.01472,.008183,.009229,.0143,.00825,.009154,.01387,.008149,.009081,.01358,.007962,.008936,.01343,.007817,.00875,.01326,.007771,.008647,.01298,.007816,.008631,.01273,.007916,.008635,.01258,.0152,.01717,.01982,.01527,.01734,.02027,.01546,.01781,.02143,.01593,.01855,.02284,.01604,.01897,.02429,.01608,.01931,.02568,.01604,.0195,.02685,.01593,.01953,.02766,.01582,.0194,.02805,.01577,.0191,.02791,.01545,.01863,.02747,.01503,.01803,.0267,.01458,.01735,.02573,.01419,.0166,.02466,.01408,.01581,.02352,.0129,.01485,.02246,.01214,.014,.02148,.01155,.01329,.02061,.01111,.01269,.01984,.01087,.01226,.01908,.01082,.012,.01833,.01059,.01179,.01772,.01032,.01153,.01726,.01011,.01126,.01685,.00999,.01105,.01639,.01005,.01096,.01593,.009932,.01088,.01564,.009729,.01072,.01547,.00957,.01052,.01528,.009517,.0104,.01499,.009557,.01039,.01473,.009648,.01039,.01457,.01788,.02021,.02354,.01792,.02037,.02401,.01805,.02079,.02522,.01843,.02148,.02666,.01847,.02183,.02811,.01844,.0221,.02946,.01834,.02221,.03054,.01819,.02217,.03121,.01803,.02196,.03141,.01794,.02158,.03106,.01757,.02103,.03041,.0171,.02035,.02946,.0166,.01958,.02832,.01614,.01875,.02711,.01593,.01788,.02585,.01485,.01687,.02469,.01407,.01595,.02363,.01345,.01519,.0227,.01298,.01455,.02188,.01272,.01409,.0211,.01266,.01382,.02032,.01241,.01359,.0197,.01212,.01332,.01922,.01189,.01302,.01879,.01177,.0128,.0183,.01181,.0127,.01782,.01168,.01261,.01751,.01147,.01243,.01733,.01129,.01221,.01713,.01123,.01209,.01682,.01127,.01207,.01655,.01135,.01207,.01639,.02049,.02314,.02708,.02052,.02328,.02755,.02059,.02366,.02879,.02089,.02428,.03022,.02086,.02457,.03163,.02078,.02476,.03291,.02063,.0248,.03388,.02042,.02468,.0344,.02022,.0244,.03443,.02009,.02394,.03389,.01967,.02331,.03306,.01915,.02255,.03194,.0186,.02171,.03066,.01808,.0208,.02933,.01779,.01987,.02797,.01678,.01882,.02674,.01597,.01783,.02561,.01532,.01702,.02463,.01482,.01634,.02378,.01455,.01587,.02296,.01448,.01558,.02217,.01421,.01534,.02153,.01391,.01505,.02104,.01366,.01473,.02059,.01353,.0145,.02008,.01356,.01439,.01958,.01342,.01429,.01926,.01319,.0141,.01907,.01301,.01386,.01885,.01294,.01373,.01853,.01296,.01371,.01825,.01303,.0137,.01808,.02304,.02596,.03046,.02305,.02609,.03094,.02308,.02643,.03217,.02331,.02699,.03357,.02323,.02721,.03493,.02309,.02733,.03613,.02289,.02731,.03697,.02264,.02711,.03735,.0224,.02675,.03721,.02222,.02622,.0365,.02176,.02552,.0355,.02119,.02468,.03424,.0206,.02377,.03283,.02002,.02279,.03139,.01966,.0218,.02995,.0187,.0207,.02865,.01786,.01967,.02747,.01717,.0188,.02645,.01665,.01809,.02556,.01636,.0176,.02472,.01627,.0173,.02391,.016,.01705,.02326,.01568,.01675,.02276,.01543,.01641,.02229,.01528,.01617,.02177,.0153,.01605,.02126,.01515,.01594,.02092,.0149,.01574,.02073,.01471,.01549,.02049,.01463,.01535,.02015,.01465,.01531,.01986,.0147,.0153,.01968,.02553,.02871,.03371,.02553,.02882,.03419,.02552,.02913,.03541,.0257,.02963,.03676,.02557,.02979,.03805,.02539,.02984,.03916,.02515,.02974,.03988,.02485,.02947,.04011,.02456,.02903,.03981,.02433,.02843,.03893,.02383,.02766,.03779,.02323,.02675,.03639,.02259,.02578,.03487,.02197,.02474,.03334,.02153,.02368,.03182,.0206,.02255,.03046,.01973,.02146,.02923,.01901,.02055,.02817,.01846,.01981,.02726,.01816,.0193,.0264,.01806,.01899,.02557,.01777,.01873,.02492,.01744,.01841,.02441,.01718,.01807,.02393,.01702,.01781,.02339,.01703,.01769,.02286,.01687,.01756,.02252,.01661,.01735,.02232,.0164,.01709,.02207,.01632,.01694,.02172,.01632,.01689,.02141,.01636,.01687,.02122,.02799,.0314,.03687,.02798,.0315,.03734,.02795,.03177,.03854,.02807,.03221,.03983,.0279,.03231,.04104,.02768,.0323,.04204,.02739,.03213,.04264,.02705,.03177,.04272,.02671,.03127,.04227,.02644,.03059,.04123,.02589,.02975,.03995,.02525,.02878,.03843,.02457,.02774,.03681,.02391,.02665,.03519,.02341,.02554,.0336,.02248,.02436,.03219,.02158,.02322,.03092,.02083,.02227,.02983,.02027,.02151,.02889,.01995,.02098,.02801,.01983,.02066,.02718,.01954,.02039,.02652,.0192,.02006,.026,.01892,.01971,.02551,.01876,.01944,.02496,.01875,.0193,.02442,.01858,.01917,.02408,.01831,.01895,.02386,.01809,.01867,.0236,.018,.01851,.02323,.01799,.01846,.02292,.01801,.01842,.02271,.03045,.03406,.03997,.03042,.03415,.04043,.03036,.03438,.04159,.03043,.03476,.04281,.03022,.0348,.04393,.02996,.03471,.04482,.02963,.03447,.04528,.02924,.03404,.04522,.02886,.03346,.04461,.02853,.03271,.04343,.02795,.0318,.04202,.02727,.03077,.04038,.02655,.02968,.03866,.02584,.02853,.03697,.02529,.02736,.03532,.02436,.02614,.03385,.02343,.02496,.03255,.02265,.02397,.03143,.02207,.02318,.03047,.02173,.02263,.02958,.0216,.02231,.02873,.0213,.02203,.02807,.02095,.02169,.02755,.02066,.02133,.02705,.02049,.02105,.02649,.02047,.0209,.02595,.02029,.02077,.02559,.02001,.02053,.02537,.01978,.02024,.0251,.01967,.02007,.02471,.01966,.02001,.02439,.01966,.01997,.02417,.03289,.0367,.04302,.03286,.03677,.04346,.03277,.03696,.04458,.03278,.03728,.04571,.03254,.03725,.04674,.03223,.0371,.0475,.03185,.03677,.04783,.03142,.03627,.04761,.03099,.03561,.04686,.03061,.03479,.04554,.02999,.03382,.044,.02927,.03273,.04226,.02852,.03158,.04045,.02777,.03038,.03869,.02716,.02916,.03698,.02622,.0279,.03547,.02527,.02667,.03413,.02446,.02566,.03298,.02386,.02484,.032,.0235,.02427,.0311,.02336,.02394,.03025,.02305,.02366,.02958,.02269,.02331,.02906,.0224,.02293,.02855,.02222,.02265,.02799,.02218,.02249,.02744,.02199,.02235,.02708,.0217,.0221,.02685,.02146,.0218,.02656,.02135,.02162,.02617,.02132,.02154,.02583,.0213,.02149,.0256,.03533,.03932,.04602,.03529,.03937,.04645,.03517,.03952,.04751,.03512,.03976,.04855,.03484,.03967,.04947,.03449,.03945,.05011,.03407,.03905,.05029,.0336,.03846,.04993,.03311,.03773,.04902,.03268,.03684,.04757,.03203,.03581,.04591,.03127,.03466,.04407,.03049,.03346,.04218,.0297,.0322,.04035,.02903,.03093,.03859,.02808,.02964,.03704,.02709,.02837,.03566,.02627,.02732,.0345,.02564,.02648,.0335,.02527,.0259,.03259,.02511,.02555,.03174,.02479,.02527,.03107,.02443,.02491,.03054,.02413,.02453,.03003,.02394,.02424,.02946,.02389,.02407,.0289,.02369,.02392,.02854,.02339,.02366,.0283,.02313,.02335,.028,.02301,.02316,.02759,.02297,.02307,.02724,.02294,.02301,.027,.03775,.04191,.04898,.0377,.04195,.04938,.03756,.04205,.05038,.03745,.04222,.05132,.03713,.04207,.05213,.03674,.04177,.05264,.03628,.04129,.05268,.03576,.04063,.05217,.03523,.03982,.05112,.03474,.03886,.04953,.03405,.03777,.04776,.03326,.03657,.04582,.03244,.03531,.04385,.03161,.03401,.04196,.03089,.03269,.04015,.02993,.03135,.03857,.02891,.03005,.03716,.02806,.02897,.03598,.02742,.0281,.03496,.02703,.02751,.03405,.02685,.02716,.03319,.02653,.02687,.03252,.02616,.0265,.03199,.02586,.02612,.03148,.02566,.02582,.03091,.02559,.02564,.03034,.02539,.02549,.02997,.02507,.02522,.02973,.02481,.02489,.02942,.02468,.02469,.029,.02462,.02459,.02863,.02457,.02452,.02839,.04017,.04447,.0519,.0401,.0445,.05228,.03993,.04456,.05321,.03977,.04466,.05405,.03941,.04444,.05474,.03898,.04407,.05511,.03848,.04351,.055,.03791,.04277,.05434,.03733,.04188,.05315,.03679,.04085,.05144,.03606,.03971,.04956,.03524,.03845,.04753,.03439,.03714,.04548,.03353,.03579,.04353,.03274,.03443,.04168,.03177,.03306,.04006,.03073,.03172,.03863,.02985,.0306,.03742,.02919,.02972,.0364,.02879,.02911,.03548,.02859,.02875,.03462,.02826,.02846,.03395,.02789,.02809,.03342,.02758,.02769,.03291,.02738,.02739,.03233,.0273,.02721,.03177,.02708,.02704,.03139,.02675,.02677,.03114,.02648,.02643,.03083,.02634,.02622,.03039,.02627,.0261,.03001,.0262,.02602,.02976,.04257,.04703,.05479,.0425,.04704,.05514,.0423,.04705,.056,.04208,.04708,.05672,.04169,.04679,.05729,.04122,.04634,.05752,.04066,.04571,.05726,.04005,.04489,.05646,.03942,.04392,.05513,.03882,.04282,.05329,.03807,.04162,.0513,.03721,.04031,.04918,.03633,.03895,.04707,.03543,.03756,.04506,.03459,.03615,.04317,.0336,.03474,.04152,.03253,.03337,.04006,.03163,.03223,.03884,.03095,.03132,.03781,.03053,.0307,.03688,.03032,.03033,.03603,.02999,.03004,.03536,.02961,.02966,.03483,.0293,.02927,.03432,.02909,.02895,.03374,.02899,.02876,.03317,.02877,.0286,.0328,.02843,.02831,.03254,.02814,.02795,.03222,.028,.02773,.03177,.02792,.02761,.03137,.02783,.02752,.03111,.04497,.04957,.05765,.04489,.04956,.05797,.04467,.04953,.05875,.04438,.04947,.05936,.04396,.04912,.0598,.04344,.04859,.05988,.04284,.04788,.05947,.04218,.04698,.05852,.04151,.04594,.05705,.04085,.04477,.05509,.04006,.04351,.053,.03917,.04215,.0508,.03826,.04075,.04862,.03732,.0393,.04656,.03644,.03785,.04463,.03542,.03641,.04295,.03433,.035,.04147,.03341,.03384,.04024,.03271,.03292,.03919,.03228,.03228,.03827,.03205,.03191,.03741,.03172,.03161,.03675,.03133,.03123,.03622,.03102,.03083,.03571,.0308,.03051,.03513,.03069,.03032,.03456,.03046,.03014,.03419,.03011,.02984,.03393,.02981,.02948,.03359,.02965,.02925,.03313,.02956,.02911,.03272,.02946,.02901,.03245,.04737,.05209,.06048,.04728,.05207,.06078,.04703,.05199,.06148,.04668,.05186,.06196,.04621,.05143,.06226,.04566,.05082,.0622,.04501,.05003,.06163,.04431,.04905,.06053,.04358,.04793,.05892,.04287,.04669,.05684,.04204,.04538,.05466,.04112,.04397,.05237,.04018,.04252,.05013,.03921,.04103,.04802,.03828,.03954,.04605,.03723,.03807,.04435,.03612,.03663,.04285,.03518,.03544,.0416,.03447,.0345,.04055,.03402,.03385,.03963,.03377,.03347,.03878,.03344,.03317,.03812,.03305,.03279,.0376,.03273,.03239,.03709,.03251,.03206,.03651,.03238,.03186,.03594,.03214,.03168,.03556,.03178,.03137,.0353,.03147,.031,.03496,.03131,.03075,.03448,.0312,.03061,.03406,.03108,.0305,.03377,.04978,.05462,.06331,.04967,.05458,.06357,.04939,.05444,.06418,.04898,.05422,.06453,.04847,.05372,.06469,.04786,.05304,.06447,.04717,.05216,.06375,.04642,.0511,.06249,.04564,.0499,.06075,.04487,.04859,.05856,.04401,.04723,.05627,.04307,.04577,.05391,.04209,.04427,.05161,.04109,.04275,.04946,.04011,.04122,.04745,.03904,.03971,.04572,.03791,.03824,.04421,.03695,.03703,.04295,.03622,.03607,.0419,.03575,.03542,.04097,.03549,.03503,.04013,.03515,.03472,.03947,.03476,.03434,.03896,.03444,.03394,.03845,.03422,.03361,.03788,.03407,.0334,.03731,.03383,.03321,.03693,.03345,.0329,.03666,.03313,.03251,.03631,.03296,.03226,.03582,.03284,.0321,.03539,.0327,.03198,.03509,.05223,.05718,.06616,.05211,.05712,.06638,.05178,.05692,.06689,.05129,.0566,.06709,.05073,.05601,.06709,.05007,.05523,.06671,.04933,.05427,.06582,.04853,.05312,.06441,.0477,.05185,.06253,.04686,.05047,.06023,.04597,.04905,.05785,.045,.04755,.05541,.04399,.04601,.05305,.04296,.04445,.05086,.04193,.04288,.04882,.04085,.04135,.04707,.03969,.03985,.04555,.03871,.03861,.04428,.03796,.03764,.04322,.03748,.03697,.04229,.0372,.03658,.04146,.03686,.03627,.04081,.03647,.03589,.0403,.03615,.03548,.03979,.03592,.03515,.03923,.03576,.03494,.03866,.03551,.03475,.03829,.03512,.03442,.03802,.03479,.03402,.03766,.03461,.03376,.03716,.03448,.03359,.03671,.03433,.03346,.0364,.05459,.05966,.0689,.05446,.05957,.06909,.0541,.05932,.06951,.05355,.05892,.06957,.05295,.05826,.06943,.05226,.0574,.06889,.05147,.05635,.06784,.05062,.05513,.06628,.04974,.05378,.06428,.04884,.05233,.06186,.04791,.05086,.05939,.04691,.04931,.05688,.04588,.04773,.05447,.04483,.04613,.05223,.04376,.04453,.05017,.04266,.04298,.0484,.04147,.04145,.04687,.04047,.04019,.04559,.03971,.0392,.04453,.0392,.03851,.04361,.03889,.03811,.04277,.03855,.0378,.04213,.03817,.03742,.04162,.03785,.03702,.04112,.03762,.03669,.04056,.03745,.03647,.04001,.03719,.03628,.03964,.0368,.03594,.03938,.03645,.03553,.03901,.03626,.03526,.0385,.03613,.03508,.03804,.03597,.03495,.03772]);var Hm={RG:6360,RT:6460,HR:8,HM:1.2,BR:[.0066,.013558,.03],BMS:.003996,BME:.0044,BO:[.0016,.001881,12e-5],G:.8,OBS:.05},{RG:ui,RT:ol,HR:x1,HM:S1,BR:al,BMS:M1,BME:A2,BO:R2,G:m1,OBS:v1}=Hm;function Gm(i,t,e,n){let s=i*e,r=i*i-n*n,o=s*s-r;return o<0?-1:-s+Math.sqrt(o)}function N2(i,t,e,n,s,r){let o=i*n+t*s+e*r,a=i*i+t*t+e*e-ui*ui,l=o*o-a;return l<0?!1:-o-Math.sqrt(l)>0}function C2(i,t,e,n,s,r,o){let a=i*n+t*s+e*r,l=i*i+t*t+e*e-ol*ol,h=(-a+Math.sqrt(Math.max(0,a*a-l)))/o,d=0,u=0,f=0;for(let p=0;p<o;p++){let M=(p+.5)*h,g=i+n*M,m=t+s*M,x=e+r*M,_=Math.sqrt(g*g+m*m+x*x)-ui;d+=Math.exp(-_/x1)*h,u+=Math.exp(-_/S1)*h,f+=Math.max(0,1-Math.abs(_-25)/15)*h}return[d,u,f]}function Vm(i,t,e){let n=Math.min(Math.max(Math.sqrt(Math.max(i,0)/100),0),1)*31,s=Math.min(Math.max((t+.5)/1.5,0),1)*31,r=Math.floor(n),o=Math.floor(s),a=Math.min(r+1,31),l=Math.min(o+1,31),c=n-r,h=s-o;for(let d=0;d<3;d++){let u=wi[(o*32+r)*3+d],f=wi[(o*32+a)*3+d],p=wi[(l*32+r)*3+d],M=wi[(l*32+a)*3+d];e[d]=(u*(1-c)+f*c)*(1-h)+(p*(1-c)+M*c)*h}return e}var E2=[0,0,0],Uo=(i,t,e,n)=>Math.exp(-(al[n]*i+A2*t+R2[n]*e));function P2(i){return 3/(16*Math.PI)*(1+i*i)}function D2(i){let t=m1*m1;return 3/(8*Math.PI)*(1-t)*(1+i*i)/((2+t)*Math.pow(1+t-2*m1*i,1.5))}function Fo(i){let t=i*Math.PI/180,e=Math.cos(t),n=Math.sin(t),s=ui+v1;if(N2(0,s,0,e,n,0)){if(i>-1.2){let l=Fo(0),c=Math.max(0,1+i/1.2);return l.map(h=>h*c)}return[0,0,0]}let[r,o,a]=C2(0,s,0,e,n,0,48);return[Uo(r,o,a,0),Uo(r,o,a,1),Uo(r,o,a,2)]}function Ri(i,t,e,n=32,s=10){let r=i*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r)*Math.cos(o),l=Math.sin(r),c=Math.cos(r)*Math.sin(o),h=e*Math.PI/180,d=Math.cos(h),u=Math.sin(h),f=0,p=ui+v1,M=Gm(p,a,l,ol);{let D=p*l,P=p*p-ui*ui,I=D*D-P;if(I>0){let C=-D-Math.sqrt(I);C>0&&(M=Math.min(M,C))}}let g=[0,0,0],m=[0,0,0],x=[0,0,0],_=0,v=0,y=0,E=0;for(let D=0;D<n;D++){let P=(D+1)/n,I=M*P*P,C=I-E,O=E+C*.5;E=I;let k=a*O,H=p+l*O,J=c*O,G=Math.sqrt(k*k+H*H+J*J)-ui,Z=Math.exp(-G/x1),tt=Math.exp(-G/S1),rt=Math.max(0,1-Math.abs(G-25)/15);_+=Z*C*.5,v+=tt*C*.5,y+=rt*C*.5;let it=G+ui;Vm(G,(k*d+H*u+J*f)/it,E2);for(let W=0;W<3;W++)x[W]+=Uo(_,v,y,W)*(al[W]*Z+M1*tt)*E2[W]*C;if(!N2(k,H,J,d,u,f)){let[W,st,lt]=C2(k,H,J,d,u,f,s);for(let vt=0;vt<3;vt++){let ht=Uo(_+W,v+st,y+lt,vt);g[vt]+=ht*Z*C,m[vt]+=ht*tt*C}}_+=Z*C*.5,v+=tt*C*.5,y+=rt*C*.5}let S=a*d+l*u+c*f,T=P2(S),B=D2(S),A=[0,0,0];for(let D=0;D<3;D++)A[D]=al[D]*g[D]*T+M1*m[D]*B+x[D]+Jn[D];return A}var Jn=[106e-11,142e-11,265e-11],g1=i=>.2126*i[0]+.7152*i[1]+.0722*i[2],ll=3e5,w2=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},B2=.2126*Jn[0]+.7152*Jn[1]+.0722*Jn[2];function _1(i){if(i<-20)return 0;let t=Ri(90,0,i,20,8),e=Ri(8,0,i,20,8),n=Ri(8,180,i,20,8);return Math.max(0,(g1(t)+.5*g1(e)+.5*g1(n))/2-B2)}function y1(i,t=0,e=null){let n=(e??_1(i))+B2+t,s=w2(-16,-8,i)*(1-w2(3,12,i)),r=.9*Math.pow(n,-.82)*(1-.6*s);return{exposure:Math.min(r,9e6),La:n*ll}}function L2(i){let t=Fo(i),e=Math.max(0,Math.sin(i*Math.PI/180)),n=[[90,0],[45,0],[45,90],[45,180],[45,270],[12,0],[12,90],[12,180],[12,270]],s=[.25,.1,.1,.1,.1,.0875,.0875,.0875,.0875],r=[0,0,0];n.forEach(([l,c],h)=>{let d=Ri(l,c,i,16,6);for(let u=0;u<3;u++)r[u]+=d[u]*s[h]});let o=Ri(3,0,i,20,8),a=Ri(3,180,i,20,8);return{sun:t,sinE:e,sky:r,horizonSun:o,horizonAnti:a}}var cl=`
const float RG = ${ui.toFixed(1)};
const float RT = ${ol.toFixed(1)};
const float HR = ${x1.toFixed(2)};
const float HM = ${S1.toFixed(2)};
const vec3 BR = vec3(${al.map(i=>i.toExponential(4)).join(",")});
const float BMS = ${M1.toExponential(4)};
const float BME = ${A2.toExponential(4)};
const vec3 BO = vec3(${R2.map(i=>i.toExponential(4)).join(",")});
const float OBS = ${v1.toFixed(3)};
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
`;var T1=[.269,-48.81,5.71,.91,.334,-50.337,5.53,1.61,.399,-77.066,4.78,1.25,.404,61.223,5.58,.41,.456,-3.027,5.13,-.13,.49,-6.014,4.37,1.63,.542,27.082,5.8,.69,.583,-29.72,5.04,-.15,.624,8.486,5.7,.32,.65,66.099,5.87,1.07,.935,-17.336,4.55,-.05,1.057,62.288,5.9,.27,1.083,-16.529,5.78,1.08,1.125,-10.509,4.99,1.62,1.172,-71.437,5.59,-.1,1.175,67.166,5.68,1.05,1.276,61.314,5.8,-.07,1.334,-5.708,4.61,1.03,1.425,13.396,5.55,.9,1.566,58.437,5.98,.69,1.58,-49.075,5.7,.52,1.611,64.196,5.57,-.02,1.945,-22.509,5.93,.14,2.014,-33.529,5.67,1.12,2.073,-8.824,5.99,1.03,2.097,29.09,2.07,-.04,2.26,18.212,5.57,1.04,2.295,59.15,2.28,.38,2.338,-27.988,5.42,.41,2.353,-45.747,3.88,1.01,2.509,11.146,5.54,-.06,2.509,-82.224,5.29,1.05,2.579,-5.249,5.84,.97,2.58,46.072,5.01,.41,2.679,-12.58,5.84,1,2.816,-15.468,4.89,.49,2.893,-27.8,5.41,1.35,2.933,-35.133,5.24,.46,3.042,-17.938,5.29,1.48,3.309,15.184,2.83,-.19,3.332,-84.994,5.78,1.71,3.378,41.035,5.71,.33,3.426,-26.022,5.94,1.55,3.615,-7.78,5.13,1.6,3.651,20.207,4.79,1.57,3.66,-18.933,4.44,1.64,3.727,-9.57,5.77,-.08,4.037,-31.446,5.66,1.35,4.238,61.533,5.74,.9,4.273,38.682,4.61,.06,4.288,47.947,5.86,-.08,4.582,36.785,4.51,.05,4.659,31.517,5.88,-.01,4.857,-8.824,3.56,1.21,5.018,-64.875,4.23,.58,5.102,30.936,5.89,-.1,5.149,8.19,5.38,1.34,5.163,-69.625,5.5,-.05,5.19,32.911,5.79,1.59,5.28,37.969,5.16,.44,5.37,-77.427,5.96,1.4,5.38,-28.982,5.18,1.01,5.443,-20.058,5.61,1.58,6.065,52.02,5.58,-.11,6.198,61.831,5.38,.01,6.277,53.047,5.72,-.06,6.351,1.94,5.77,.85,6.438,-77.254,2.82,.62,6.551,-43.68,3.93,.17,6.571,-42.306,2.4,1.08,6.811,-25.547,5.99,1.02,6.982,-33.007,4.86,1.63,7.012,17.893,5.01,1.58,7.057,44.395,5.18,.04,7.111,-39.915,5.42,1.56,7.51,-3.957,5.72,1.54,7.531,29.752,5.2,.27,7.583,59.978,5.94,-0,7.594,-23.788,5.17,.13,7.609,-48.215,5.67,.37,7.854,-48.803,4.76,.02,7.857,33.582,5.88,1.13,7.886,-62.958,4.36,-.06,7.889,-62.966,4.53,.15,7.921,52.84,5.59,1.16,7.943,54.522,4.74,-.1,8.099,6.955,5.69,-.01,8.148,20.294,5.38,1.07,8.183,-63.032,5.07,.04,8.25,62.932,4.17,.13,8.293,54.895,5.93,1.04,8.421,-29.558,5.55,1.26,8.616,-52.373,5.57,.47,8.812,-3.593,5.2,.57,8.887,-.506,5.94,.44,8.922,-48.001,5.51,.46,9.035,54.169,5.08,-.1,9.114,60.326,5.78,.29,9.194,44.489,5.14,1.59,9.197,15.232,5.89,-.15,9.22,33.719,4.34,-.12,9.243,53.897,3.69,-.2,9.336,-24.767,5.57,.71,9.338,35.4,5.45,.89,9.639,29.312,4.34,.87,9.791,49.355,5.45,1.64,9.832,30.861,3.27,1.27,9.841,21.25,5.88,.85,9.966,-44.796,6,1.14,9.982,21.439,5.36,1.16,10.107,-59.455,5.89,.56,10.127,56.537,2.24,1.17,10.177,-4.352,5.9,1.09,10.28,39.459,5.3,.89,10.332,-46.085,4.59,.95,10.443,-56.501,5.72,.13,10.514,66.148,5.83,1.04,10.516,50.513,4.8,-.1,10.618,-65.468,5.38,.52,10.675,-60.263,5.99,1.32,10.838,-57.463,4.36,.02,10.867,47.025,4.95,.17,10.897,-17.987,2.04,1.02,11.047,-10.61,4.77,1,11.05,-38.422,5.9,1.14,11.109,47.864,5.66,-.11,11.181,48.284,4.48,-.07,11.185,-22.006,5.22,.35,11.238,-42.677,5.94,.3,11.322,55.221,5.41,.02,11.413,74.988,5.64,.08,11.44,-47.552,5.8,.64,11.549,-22.522,5.49,.98,11.637,15.476,5.36,1.56,11.756,11.974,5.51,.99,11.835,24.267,4.08,1.1,11.848,6.741,5.98,.94,11.93,-18.061,5.7,1.3,11.942,74.848,5.42,-.07,12.004,-21.723,5.57,-.06,12.038,72.674,5.86,1.01,12.072,7.3,5.92,1.1,12.096,5.281,5.74,.89,12.148,-74.923,5.09,1.34,12.171,7.585,4.44,1.5,12.208,50.968,4.9,-.09,12.245,16.941,5.07,.5,12.276,57.815,3.46,.59,12.308,-24.137,5.9,.94,12.357,-13.561,5.59,1.32,12.454,41.079,4.53,-.14,12.472,27.71,5.55,.4,12.532,-10.644,5.17,.51,12.672,-50.987,5.24,.36,12.682,64.248,5.35,.53,13.169,-24.006,5.47,1.27,13.252,-1.144,4.78,1.55,13.268,61.124,4.8,.54,13.408,-62.871,5.73,1.57,13.647,19.188,5.8,-.02,13.721,83.707,5.59,.1,13.742,23.628,5.46,1.01,13.751,58.973,4.83,1.22,13.751,-69.527,5.45,1.09,13.927,-7.347,5.88,1.52,14.006,-11.267,5.35,1.5,14.166,59.181,4.62,.96,14.177,60.717,2.15,-.05,14.188,38.499,3.86,.13,14.196,60.363,5.56,-.05,14.302,23.418,4.4,.94,14.459,28.992,5.44,1.08,14.559,33.951,5.99,1,14.629,66.352,5.97,-.01,14.652,-29.357,4.3,-.15,14.683,-11.38,5.62,.95,15.015,44.713,5.69,-.01,15.326,-38.916,5.59,1.19,15.61,-31.552,5.5,.08,15.705,31.804,5.5,-.04,15.705,-46.397,5.39,.9,15.726,41.345,5.95,.16,15.736,7.89,4.27,.95,15.761,-4.837,5.4,1.11,15.904,61.075,5.92,.51,16.01,52.502,5.99,1.45,16.081,61.58,5.83,.57,16.272,14.946,5.64,.42,16.421,21.473,5.33,0,16.424,21.465,5.55,-.05,16.521,-9.839,5.58,.01,16.521,-46.718,3.32,.89,16.828,-61.775,5.36,.88,16.942,-9.786,5.71,.45,16.949,-41.487,5.21,.16,16.988,20.739,5.56,.12,17.003,43.942,5.04,.11,17.068,54.92,5.17,.7,17.093,5.65,5.51,.33,17.096,-55.246,3.94,-.12,17.139,58.263,5.77,-.02,17.148,-10.182,3.46,1.16,17.187,86.257,4.24,1.21,17.375,47.242,4.26,.01,17.433,35.621,2.07,1.58,17.455,19.658,5.57,.7,17.578,42.081,5.67,.6,17.581,25.458,5.81,1.47,17.64,2.446,5.97,1.49,17.664,68.779,5.32,-.01,17.776,55.15,4.34,.17,17.778,31.425,5.15,.26,17.793,37.724,5.8,-.1,17.857,64.203,5.56,-.05,17.863,21.035,4.66,1.02,17.915,30.09,4.51,1.09,17.922,65.019,5.57,-.07,17.931,-2.251,5.93,1.4,18.07,79.674,5.6,.01,18.189,-37.856,5.95,.28,18.433,7.575,5.21,.32,18.437,24.584,4.67,1.05,18.532,16.134,5.97,-.08,18.6,-7.923,5.14,.45,18.705,-.974,5.7,.43,18.796,-45.532,4.97,.57,18.942,-68.876,4.25,.48,19.05,71.744,5.87,2.04,19.151,-2.5,5.42,.89,19.45,3.615,5.13,.07,19.867,27.264,4.74,.03,19.951,-.509,5.87,.64,20.02,58.232,4.95,.68,20.281,28.738,5.23,1.4,20.585,45.529,4.87,1.08,20.854,20.469,5.97,1.68,20.879,-30.946,5.84,1.61,20.919,37.715,5.6,.28,21.006,-8.183,3.6,1.06,21.085,-6.915,5.92,.41,21.17,-41.492,5.42,1.03,21.272,-64.37,5.92,1.56,21.405,-14.599,4.9,1.23,21.454,60.235,2.66,.16,21.483,68.13,4.72,1.05,21.564,19.172,5.35,.4,21.578,43.458,5.98,.52,21.674,19.24,5.5,1.11,21.715,-13.056,5.51,.32,21.914,45.407,4.83,.42,22.091,-43.318,3.41,1.54,22.401,-21.629,5.11,.03,22.525,47.007,5.27,1,22.546,6.144,4.84,1.37,22.595,-26.208,5.92,1.33,22.807,70.265,5.82,.49,22.813,-49.073,3.93,.97,22.871,15.346,3.62,.97,22.93,-30.283,5.79,1.07,23.234,-36.865,5.49,1.02,23.357,58.327,5.69,1.44,23.428,-7.025,5.75,.64,23.483,59.232,4.68,.99,23.569,37.237,5.9,-.07,23.657,-15.676,5.62,.07,23.704,18.46,5.9,1.54,23.978,17.434,5.95,.26,23.996,-15.4,5.41,1.23,24.035,-29.907,5.69,.34,24.199,41.406,4.1,.54,24.275,12.142,5.54,.35,24.367,-84.77,5.66,.94,24.428,-57.237,.45,-.16,24.482,-82.975,5.88,.62,24.498,48.628,3.59,1.27,24.532,57.978,5.55,1.39,24.614,-36.528,5.94,1.04,24.629,73.04,5.28,.97,24.716,-21.275,5.58,.35,24.837,44.386,5.01,.88,24.92,16.406,5.98,1.12,24.948,-56.196,5.76,.88,25.145,40.577,4.96,-.07,25.165,43.298,5.63,.21,25.358,5.488,4.45,1.35,25.413,30.047,5.97,1.01,25.437,-11.325,5.75,.44,25.446,42.613,4.96,.62,25.45,-60.789,5.7,1.26,25.512,-36.832,5.7,-.01,25.515,35.246,5.63,-.06,25.536,-32.327,5.25,1.04,25.585,68.043,5.57,-.05,25.622,-53.741,5.52,.55,25.624,20.268,5.24,.84,25.681,-3.69,4.98,1.38,25.733,70.623,5.18,-.02,25.832,60.551,5.78,-.01,25.915,50.689,4.01,-.1,26.017,-15.938,3.49,.73,26.349,9.158,4.26,.94,26.412,-25.053,5.29,.4,26.497,-5.733,5.37,1.52,26.525,-50.816,5.49,1.61,26.526,-53.522,5.04,.03,26.937,63.852,5.63,.8,27.046,16.956,5.86,-.04,27.108,3.685,5.91,.97,27.162,37.953,5.94,.97,27.173,32.69,5.78,.57,27.396,-10.686,4.66,.33,27.536,22.275,5.83,.74,27.717,11.043,5.92,.3,27.727,-50.206,5.94,.15,27.738,51.933,5.96,.42,27.865,-10.335,3.74,1.14,27.997,55.147,5.53,-.17,28.039,50.793,5.7,-.07,28.217,-16.929,5.78,.26,28.27,29.579,3.42,.49,28.322,40.73,5.42,1.31,28.383,19.294,3.88,-.05,28.389,3.188,4.61,.93,28.411,-46.303,4.39,1.6,28.592,-42.497,5.12,-.06,28.599,63.67,3.35,-.15,28.66,20.808,2.64,.17,28.734,-67.647,4.68,.93,28.963,23.577,5.76,1.19,28.977,37.278,5.89,1.6,28.989,-51.609,3.69,.84,29,68.685,4.97,-.08,29.039,37.252,5.69,1.06,29.168,-22.527,4.92,1.43,29.292,-47.385,4.82,.86,29.338,17.817,5.09,.92,29.432,27.804,5.84,1.58,29.482,23.596,4.79,.29,29.64,49.204,5.7,1,29.692,-61.57,2.86,.29,29.899,21.059,5.89,1.03,29.909,64.622,5.29,0,29.912,-42.031,5.57,1.05,29.942,-20.825,5.43,1.64,30.001,-21.078,3.99,1.55,30.038,3.097,5.89,.61,30.112,-8.524,5.43,1.39,30.311,-30.002,5.34,.88,30.427,-44.714,5.15,1.47,30.489,70.907,4.49,.16,30.512,2.764,3.82,.02,30.576,54.487,4.99,-.07,30.646,13.477,5.97,1.58,30.719,64.901,6,.03,30.741,33.284,5.5,.03,30.744,-15.306,5.87,.97,30.751,64.39,5.59,.33,30.799,.129,5.42,.15,30.859,72.421,3.95,-0,30.914,25.936,5.64,.54,30.919,-4.104,5.61,1.59,30.951,-.34,5.96,.85,30.975,42.33,2.1,1.37,31.123,-29.297,4.68,-.16,31.281,77.281,5.27,.34,31.381,76.115,5.22,.95,31.641,22.648,5.03,.12,31.793,23.462,2.01,1.15,32.122,37.859,4.78,.12,32.169,58.424,5.66,.59,32.289,-43.517,5.84,1.2,32.356,25.94,4.98,.34,32.386,34.987,3,.14,32.657,19.5,5.68,1.64,32.838,8.57,5.64,.57,32.843,-10.052,6,.42,32.899,-1.825,5.94,.97,33.093,30.303,4.94,.77,33.156,24.168,5.96,1.37,33.198,-2.394,5.65,.55,33.2,21.211,5.23,.46,33.227,-30.724,5.27,-.01,33.25,8.847,4.36,.88,33.254,-21,5.86,1.01,33.264,15.28,5.72,1.55,33.306,44.232,4.84,1.48,33.401,51.066,5.31,.93,33.561,-67.841,5.57,1.56,33.633,-41.167,5.91,.96,33.869,-67.746,5.67,1.31,33.928,25.043,5.57,.52,33.942,25.783,5.79,.44,33.984,33.359,5.25,-0,34.127,-51.512,3.56,-.12,34.246,-6.422,5.51,.96,34.264,34.224,4.84,.61,34.329,33.847,4.03,.02,34.499,57.9,5.75,1.18,34.506,1.758,5.6,.59,34.519,57.516,5.99,1.04,34.531,19.901,5.58,.01,34.737,28.643,5.29,.04,34.82,47.38,5.31,.01,34.976,-55.945,5.81,1.57,35.242,50.151,5.57,-.09,35.437,-68.659,4.08,.03,35.486,.396,5.29,1.65,35.506,-10.777,5.43,.36,35.521,-17.662,5.89,1.23,35.552,-.885,5.42,.34,35.589,55.846,5.16,.37,35.636,-23.816,5.19,.61,35.71,41.396,5.81,.29,35.718,-73.646,5.99,1.09,35.728,-51.092,5.9,.21,36.104,50.007,5.19,.98,36.204,10.611,5.48,-.1,36.225,-60.312,5.36,.4,36.406,50.279,4.73,1.53,36.487,-12.29,4.88,-.03,36.502,-15.341,5.88,.12,36.647,-20.043,5.89,1.25,36.746,-47.704,4.24,-.14,36.866,31.801,5.55,1.11,37.007,-33.811,5.13,.09,37.04,8.46,4.3,-.05,37.042,29.669,5.29,.31,37.202,29.932,5.89,.59,37.266,67.403,4.46,.15,37.635,25.235,5.88,.41,37.688,.256,6,.17,37.875,2.267,5.27,1.27,37.919,-79.109,5.27,.98,37.955,89.264,1.97,.64,38.022,-15.245,4.74,.45,38.026,36.147,5.15,1.47,38.039,-1.035,5.36,1,38.219,34.542,5.84,1.08,38.226,15.035,6,.57,38.279,-34.65,5.91,1.06,38.461,-28.232,4.96,-.05,38.678,-7.859,5.74,1.39,38.911,37.312,5.72,1.39,38.945,34.688,5.38,1.65,38.969,5.593,4.87,.88,39,-7.832,5.53,1.61,39.02,6.887,5.79,.92,39.039,-30.045,5.74,1.02,39.146,7.73,5.81,1.04,39.158,12.448,5.64,.52,39.238,38.734,5.91,.5,39.244,-34.578,5.78,.65,39.352,-52.543,5.3,.29,39.4,65.745,5.8,1.56,39.424,-3.396,5.65,1.02,39.508,72.818,5.17,.9,39.578,-30.194,5.84,.48,39.704,21.961,5.45,.17,39.871,.329,4.08,-.21,39.891,-11.872,4.83,.45,39.897,-68.267,4.12,-.06,39.95,-42.892,4.74,.06,40.052,-9.453,5.79,.52,40.165,-54.55,5.21,.41,40.167,-39.855,4.11,1.01,40.171,27.061,5.3,.08,40.308,-.696,5.72,.51,40.392,-14.549,5.98,.43,40.528,-38.384,5.99,.92,40.562,40.194,4.91,.58,40.591,20.012,5.74,-.02,40.639,-50.8,5.4,.56,40.748,53.526,5.85,1.12,40.762,55.106,5.76,-.11,40.825,3.236,3.47,.09,40.863,27.707,4.65,-.12,41.022,44.297,5.43,.9,41.031,-13.859,4.24,-.12,41.05,49.228,4.1,.51,41.137,15.312,5.78,-.02,41.207,67.825,5.95,.14,41.236,10.114,4.27,.31,41.24,12.446,5.17,.23,41.276,-18.573,4.47,.48,41.364,-63.705,5.73,.93,41.386,-67.617,4.83,.06,41.949,81.448,5.8,1.3,41.977,29.247,4.52,1.11,42.134,18.284,5.83,1.22,42.191,25.188,5.89,-.03,42.256,-62.806,5.25,.1,42.273,-32.406,4.45,.98,42.323,17.464,5.26,-.07,42.476,-27.942,5.39,.01,42.496,27.261,3.61,-.1,42.562,-35.844,5.92,.9,42.619,-75.067,4.76,1.34,42.646,38.319,4.22,.34,42.668,-35.676,5.48,1.26,42.674,55.895,3.77,1.69,42.76,-21.004,4.76,.91,42.873,15.082,5.52,-.1,42.879,35.06,4.56,1.55,42.924,46.842,5.86,.9,42.995,68.888,5.94,.7,43.393,-38.437,5.93,.44,43.397,-22.376,5.93,1.04,43.428,38.337,5.34,.42,43.564,52.763,3.93,.76,43.952,18.332,5.76,1.45,43.987,61.521,5.59,.45,44.057,8.382,5.97,.48,44.107,-8.898,3.89,1.09,44.109,18.023,5.58,.47,44.156,-3.712,5.16,.08,44.322,31.934,5.1,-.01,44.349,-23.862,5.44,.24,44.522,20.669,5.8,.41,44.524,-23.606,5.82,1.33,44.565,-40.305,2.88,.13,44.675,-2.783,5.22,.01,44.69,39.663,4.68,.07,44.699,-64.071,4.98,.13,44.765,35.183,4.94,1.24,44.803,21.34,4.63,.05,44.901,-25.274,5.69,.43,44.916,41.033,5.89,1.45,44.922,-2.465,5.56,-.07,44.929,8.907,4.71,-.11,44.958,47.221,5.47,.87,45.184,10.87,5.93,1.59,45.218,52.352,5.24,-.05,45.292,-7.663,5.75,1.04,45.407,-28.092,5.88,.79,45.476,26.462,5.91,.14,45.484,-9.961,5.84,1.09,45.564,-71.903,5.51,-.12,45.57,4.09,2.54,1.63,45.594,4.353,5.62,-.11,45.598,-23.625,4.08,.16,45.676,-7.686,5.32,.94,45.733,-46.975,5.81,1.3,45.903,-59.738,5.12,.35,46.069,-7.601,5.26,.19,46.199,53.506,2.91,.72,46.294,38.84,3.32,1.53,46.361,25.255,5.45,-.03,46.385,56.706,4.77,1.02,46.533,79.418,5.49,1.57,46.599,13.187,5.64,1.09,46.64,-6.089,5.23,1.57,46.829,64.058,5.89,-.02,46.884,-78.989,5.67,.3,47.042,40.956,2.09,-0,47.267,49.613,4.05,.59,47.374,44.858,3.79,.98,47.403,29.077,5.74,.12,47.662,11.873,5.97,-.06,47.822,39.612,4.61,1.11,47.907,19.727,4.35,1.03,47.928,81.471,5.92,.15,47.984,74.394,4.85,.04,48.019,-28.988,3.8,.54,48.059,27.257,5.78,-.11,48.107,-44.42,5.92,.44,48.11,6.661,5.55,1.01,48.138,-57.322,5.71,2.42,48.194,-1.196,5.07,.57,48.349,48.177,5.93,.97,48.725,21.044,4.87,-.01,48.835,30.557,5.61,.01,48.95,57.141,5.79,.64,48.958,-8.82,4.8,.23,48.99,-77.388,5.51,.44,49.051,50.938,5.04,1.11,49.147,32.184,5.98,.99,49.361,-47.752,5.84,1.23,49.442,-62.575,5.53,.64,49.441,39.283,5.97,.06,49.447,44.025,5.49,-.06,49.511,-28.797,5.93,.34,49.553,-62.506,5.24,.6,49.592,-22.511,4.86,.9,49.593,-.93,5.62,1.05,49.657,50.222,5.16,-.07,49.672,-18.56,5.72,.38,49.683,34.223,4.85,1.49,49.782,50.095,5.05,-.07,49.84,3.37,4.84,.68,49.879,-21.758,3.7,1.61,49.895,-24.123,5.63,1.66,49.982,-43.07,4.26,.71,49.983,27.071,5.91,.86,49.997,65.652,4.74,-.11,50.082,77.735,5.44,.21,50.085,29.049,4.47,1.55,50.278,3.676,5.7,.96,50.307,21.147,5.27,-.07,50.35,-23.635,5.5,.89,50.361,43.33,4.96,.05,50.469,49.071,5.94,.47,50.55,27.608,5.55,1.1,50.688,20.742,5.1,1.23,50.805,49.213,5.32,-.08,51.077,24.724,5.5,1.19,51.081,49.861,1.79,.48,51.124,33.536,5.78,-0,51.169,64.586,5.13,2.04,51.203,9.029,3.61,.89,51.401,-69.336,5.96,.41,51.594,-27.317,5.93,.93,51.792,9.733,3.73,-.08,51.889,-35.681,5.71,1.28,52.004,-11.287,5.74,1.1,52.013,49.063,4.99,-.09,52.086,33.808,5.72,.05,52.218,49.848,5.58,-.05,52.267,59.94,4.21,.42,52.342,49.509,4.67,-.1,52.344,-62.938,4.71,.41,52.4,-12.675,5.57,.17,52.478,58.879,4.55,.49,52.48,-42.634,5.76,.2,52.495,-78.352,5.68,.93,52.501,55.452,5.09,.02,52.602,11.336,5.14,-.04,52.644,47.995,4.36,1.37,52.654,-47.375,5.98,.12,52.654,48.104,5.82,-.03,52.654,-5.075,4.74,-.09,52.689,6.189,5.93,.95,52.715,-66.49,5.81,-.06,52.718,12.937,4.14,1.11,53.036,48.023,5.47,-.1,53.084,84.911,5.62,.89,53.109,46.057,5.3,.4,53.145,-50.379,5.67,1.1,53.15,9.373,5.76,-.07,53.167,35.462,5.91,-.08,53.233,-9.458,3.72,.88,53.396,39.9,5.79,.14,53.413,54.975,5.98,.11,53.447,-21.633,4.26,-.11,53.611,24.464,5.95,.12,53.99,-11.194,5.56,.92,54.073,-17.467,5.24,-.12,54.122,48.193,4.32,-.06,54.197,.588,5.82,.89,54.218,.402,4.29,.57,54.274,-40.275,4.57,1.02,54.622,-7.392,5.86,.98,54.755,-5.626,5.97,.92,54.963,3.057,5.55,.93,55.16,-5.211,5.53,-.14,55.283,37.58,5.55,-.06,55.539,63.217,5.06,1.65,55.562,-31.938,4.99,-.16,55.579,19.7,5.68,-.02,55.594,33.965,4.97,-.05,55.678,59.969,5.74,1.74,55.709,-37.313,4.59,1.19,55.731,47.788,3.01,-.12,55.812,-9.763,3.52,.92,55.891,-10.486,5.59,.22,56.05,-64.807,3.84,1.13,56.08,32.288,3.84,.02,56.127,-1.163,5.24,-.09,56.131,36.46,5.6,.06,56.201,24.29,5.45,-.03,56.219,24.113,3.72,-.1,56.235,-.297,5.56,1.41,56.291,24.839,5.66,-.06,56.298,42.578,3.77,.42,56.302,24.467,4.3,-.11,56.316,-47.359,5.72,.96,56.419,6.05,5.34,-.1,56.457,24.368,3.87,-.06,56.477,24.555,5.76,-.04,56.497,45.682,5.66,-.08,56.504,67.202,5.79,.35,56.51,63.345,4.78,.75,56.536,-12.102,4.43,1.6,56.539,6.803,5.91,.99,56.582,23.948,4.14,-.05,56.614,-29.338,5.91,.11,56.712,-23.25,4.22,.43,56.81,-74.239,3.26,1.59,56.871,24.105,2.85,-.09,56.915,-23.875,5.24,.07,56.983,-30.168,5.52,.97,57.068,11.143,5.08,-.12,57.087,23.421,5.44,-.07,57.15,-37.62,4.3,-.04,57.149,-20.903,5.81,1.6,57.162,.228,5.91,1.22,57.284,43.963,5.95,.28,57.291,24.053,3.62,-.07,57.297,24.137,5.05,-.08,57.307,70.871,5.4,.1,57.364,-36.2,4.17,.93,57.38,65.526,4.39,1.87,57.386,33.091,5.14,.06,57.403,63.297,5.82,.19,57.518,44.968,5.65,.78,57.579,25.579,5.24,.23,57.59,71.332,4.59,.06,57.974,34.359,5.78,-.04,58.001,6.535,5.66,.05,58.174,-5.361,5.48,-.09,58.292,17.327,5.97,.35,58.389,-46.894,5.93,1.22,58.411,48.651,5.76,1.04,58.412,-34.732,5.11,-.13,58.428,-24.612,4.64,-.14,58.43,57.975,5.8,.18,58.533,31.884,2.84,.27,58.573,-2.955,4.46,.67,58.596,-40.357,5.7,.6,58.817,-12.099,5.99,.32,58.992,47.871,5.39,-.07,59.12,35.081,5.49,-.06,59.152,50.695,5.28,.42,59.217,22.478,5.62,.34,59.285,61.109,4.99,1.44,59.356,63.072,4.95,-.07,59.464,40.01,2.9,-.2,59.507,-13.508,2.97,1.59,59.687,-61.4,4.56,1.59,59.718,-5.47,5.85,1,59.741,35.791,3.98,.02,59.876,-12.574,5.61,1.48,59.981,-24.016,4.62,-.12,60.169,-30.491,5.93,.04,60.17,12.49,3.41,-.1,60.203,18.194,5.89,.32,60.224,-62.159,4.48,1.5,60.326,-61.079,4.97,1.39,60.383,-1.55,5.28,-.13,60.442,9.998,5.67,.01,60.653,-.269,5.38,.52,60.789,5.989,3.91,.03,60.936,5.436,5.32,-.08,60.986,8.197,5.45,.37,61.041,2.827,5.36,.51,61.09,24.106,5.46,.81,61.095,-12.792,5.62,1.06,61.113,59.156,5,.49,61.174,22.082,4.36,1.06,61.334,22.009,5.9,.62,61.406,-27.652,5.59,.32,61.513,68.68,5.88,1.54,61.646,50.351,4.25,-.01,61.652,27.6,5.18,-.12,61.752,29.001,5.21,.36,61.998,17.34,5.89,1.5,62.153,38.04,5.52,.52,62.165,47.712,3.96,-.03,62.257,13.398,5.94,.05,62.291,19.609,5.51,1.08,62.324,-16.386,5.45,-.15,62.507,86.626,5.84,.39,62.511,80.699,5.1,.59,62.594,-6.924,5.44,.94,62.699,-8.82,5.7,1.06,62.708,26.481,5.39,.35,62.711,-41.994,4.93,.33,62.746,33.587,5.75,1.41,62.834,5.523,5.71,.36,62.901,-20.356,5.8,.17,62.966,-6.838,4.04,.33,63.388,7.716,5.29,.37,63.485,9.264,4.84,.8,63.501,-42.294,3.85,1.08,63.599,-10.256,4.87,1.16,63.606,-62.474,3.33,.92,63.651,10.011,5.22,-.09,63.702,-62.192,5.45,1.11,63.722,40.484,4.67,1.01,63.724,48.409,4.12,.94,63.818,-7.653,4.43,.82,63.884,8.892,4.27,-.05,64.007,-51.487,4.26,.31,64.121,-59.302,4.44,1.08,64.18,53.612,5.2,.05,64.223,61.85,5.69,-.12,64.284,57.86,5.72,1.11,64.315,20.579,4.93,.26,64.33,-6.472,5.95,1.08,64.418,-63.255,5.88,-.06,64.474,-33.798,3.55,-.11,64.497,-80.214,5.67,.84,64.561,50.295,4.6,.04,64.567,-20.715,6,1.6,64.597,21.579,5.64,.28,64.805,50.049,5.46,.23,64.82,-44.268,5.33,1.07,64.859,21.142,5.5,-.07,64.903,21.773,5.34,-.11,64.948,15.628,3.65,.98,64.99,14.035,5.58,.28,65.048,50.921,5.55,-.03,65.06,41.808,5.95,.96,65.088,27.351,4.97,1.15,65.103,34.567,4.93,.95,65.151,15.095,5.26,.23,65.163,-20.64,5.38,-.03,65.168,65.14,5.26,.82,65.172,6.131,5.76,.91,65.178,-7.593,5.85,-.12,65.242,-81.58,5.78,.36,65.363,-.098,5.86,1.32,65.388,46.499,4.8,-.02,65.448,60.736,5.4,1.5,65.466,56.506,5.91,.11,65.472,-63.386,5.24,.95,65.515,14.077,5.72,.32,65.595,20.821,5.91,1.66,65.646,25.629,5.38,-.04,65.734,17.543,3.77,.98,65.774,-24.892,5.81,1.51,65.854,16.777,5.64,.31,65.885,20.982,6,.03,65.92,-3.745,5.17,.07,65.966,9.461,5.1,.07,66.009,-34.017,3.97,1.47,66.024,17.444,4.8,.15,66.121,34.131,5.73,-.05,66.156,33.96,5.77,.4,66.238,19.042,5.97,.38,66.272,-61.238,5.94,1.53,66.342,22.294,4.21,.14,66.354,22.2,5.27,.25,66.372,17.928,4.3,.05,66.526,31.439,5.29,.99,66.577,22.814,4.28,.26,66.586,15.618,4.48,.26,66.652,14.714,4.69,.98,66.762,80.824,5.42,1.18,66.823,22.996,5.53,-.1,66.87,11.212,5.87,.05,66.942,-62.521,5.74,1,67.003,21.62,5.72,.27,67.055,83.808,5.51,-.11,67.097,14.741,5.9,.33,67.11,16.36,4.96,1.14,67.134,1.381,5.53,-.1,67.144,15.962,3.84,.95,67.154,19.18,3.53,1.01,67.163,-19.459,5.95,1.22,67.166,15.871,3.4,.18,67.209,13.048,5.02,.21,67.279,-13.048,5.61,-.2,67.501,83.34,5.47,.85,67.536,15.638,5.58,.32,67.64,16.194,4.78,.17,67.656,13.724,5.4,.26,67.662,15.692,5.47,.26,67.668,-35.654,5.95,1,67.709,-44.954,5.07,-.19,67.969,-.044,4.91,1.32,68.008,53.911,5.78,.12,68.156,-3.209,5.76,-.12,68.378,72.529,5.94,.31,68.377,-29.767,4.49,.97,68.391,-62.824,5.79,1.03,68.462,14.844,4.65,.26,68.478,-6.739,5.71,-.13,68.499,-55.045,3.3,-.08,68.534,5.569,5.67,.06,68.549,-8.231,5.2,1.71,68.549,-8.97,5.24,1.47,68.658,28.961,5.88,-.05,68.888,-30.562,3.81,.96,68.914,10.161,4.25,.18,68.98,16.509,.87,1.54,69.08,-3.353,3.93,-.21,69.101,64.262,5.91,-.01,69.173,41.265,4.25,1.17,69.19,-62.077,5.59,1.5,69.307,.998,5.32,-.11,69.4,-2.474,5.22,.28,69.539,16.033,5.78,.31,69.539,12.511,4.27,.12,69.545,-14.304,3.86,1.08,69.566,20.685,5.85,-.02,69.723,-12.123,4.99,.07,69.776,7.871,5.38,.26,69.788,15.8,5.08,.14,69.819,15.918,4.67,.15,69.832,-14.359,5.46,1.05,69.978,53.08,5.07,1.08,69.992,53.473,5.36,.33,70.014,12.198,5.45,-.12,70.028,-24.482,5.56,.93,70.111,-19.672,4.32,1.6,70.141,-41.864,4.44,.34,70.332,28.615,5.73,.02,70.35,48.301,5.66,0,70.459,38.28,5.97,.59,70.514,-37.144,5.04,.39,70.561,22.957,4.27,-.11,70.693,-50.481,5.3,.98,70.726,43.365,5.3,.03,70.766,-70.931,5.53,-.11,70.789,-30.766,5.66,1.39,70.84,49.974,5.86,.01,70.895,-8.794,5.98,.65,71.022,-8.504,5.78,-.08,71.033,-18.667,5.53,.03,71.088,-59.733,5.28,.21,71.108,11.146,5.39,.25,71.267,-21.283,5.72,1.48,71.376,-3.255,4.01,-.15,71.507,11.706,5.35,.2,71.57,18.735,5.99,1.22,71.685,40.313,5.99,.93,71.901,-16.934,5.49,.63,72.001,56.757,5.29,.25,72.136,-16.329,5.76,.54,72.152,-5.674,5.77,.63,72.21,75.941,5.96,.28,72.303,31.437,5.57,1.13,72.329,32.588,5.84,.25,72.46,6.961,3.19,.48,72.478,37.488,4.89,1.45,72.548,-16.217,5.03,.99,72.653,8.9,4.35,.01,72.731,-53.462,5.58,.34,72.789,48.741,5.64,1.01,72.802,5.605,3.68,-.16,72.844,18.84,5.08,.21,72.868,-34.906,5.82,.1,73.022,63.505,5.47,1.56,73.133,14.251,4.71,1.77,73.158,36.703,4.79,1.41,73.196,27.898,5.97,.37,73.199,42.587,5.68,.12,73.224,-5.453,4.36,.26,73.345,2.508,5.33,1.63,73.513,66.343,4.26,-.01,73.563,2.441,3.71,-.18,73.695,11.426,5.18,.12,73.699,7.779,5.33,1.21,73.711,.467,5.98,-.12,73.724,10.151,4.64,.09,73.763,55.259,5.52,.01,73.778,-16.741,5.71,.95,73.797,-74.937,5.47,1.52,73.828,-16.418,5.71,.87,73.959,15.04,5.79,-.09,74.029,52.87,5.75,.1,74.093,13.514,4.06,1.16,74.101,-5.171,5.5,-.12,74.248,33.166,2.69,1.49,74.322,53.752,4.43,-.02,74.343,17.154,5.51,1.3,74.453,23.949,5.79,1.11,74.539,25.05,5.79,.02,74.637,1.714,4.47,1.37,74.712,-82.471,5.84,.93,74.756,-16.376,5.65,.45,74.814,37.89,4.93,.04,74.96,-10.263,5.39,.8,74.982,-12.537,4.78,.27,75.076,39.395,5.95,.41,75.086,81.194,5.09,1.3,75.357,-20.052,4.91,-.05,75.36,-7.174,4.8,-.16,75.46,.722,5.91,1.27,75.492,43.823,3.03,.54,75.541,-26.275,5.01,1.06,75.595,-31.771,5.92,1.17,75.62,41.076,3.69,1.15,75.679,-71.314,5.3,1,75.687,-22.795,5.74,1.19,75.689,-4.21,5.86,1.21,75.703,-49.151,5.37,.42,75.774,21.59,4.62,.15,75.855,60.442,4.03,.92,75.972,-24.388,5.61,.09,76.102,-35.483,4.55,1.18,76.142,15.404,4.65,-.06,76.242,-49.578,5.05,1.48,76.317,-26.152,5.71,1.17,76.365,-22.371,3.19,1.46,76.378,-57.473,4.71,.53,76.535,58.972,5.22,-.08,76.624,61.17,6,1.38,76.629,41.234,3.18,-.15,76.669,51.598,4.98,.34,76.69,-4.655,5.12,-.06,76.854,-12.491,5.97,.61,76.862,18.645,4.91,.66,76.892,-63.4,5.19,1.65,76.952,20.418,5.28,.12,76.962,-5.086,2.78,.16,76.97,8.498,5.33,.34,76.981,21.705,5.84,.17,77.028,24.265,5.5,.03,77.084,-8.665,5.8,-.06,77.182,-4.456,5.11,.46,77.287,-8.754,4.25,-.19,77.332,9.83,5.43,.25,77.425,15.597,4.81,.31,77.438,28.03,5.93,.31,77.679,46.962,5.67,.45,77.83,-2.491,5.89,.46,77.845,-11.849,5.6,1.35,77.923,16.046,5.18,1.52,77.939,1.037,5.88,.66,78.075,-11.869,4.45,-.1,78.094,73.947,5.44,-.11,78.201,-6.057,5.9,.96,78.233,-16.206,3.29,-.11,78.308,-12.941,4.36,-.09,78.323,2.861,4.46,1.17,78.357,38.484,4.82,.19,78.439,-67.185,4.81,1.27,78.62,-35.977,5.75,1.01,78.635,-8.202,.18,-.03,78.683,5.156,5.5,1.37,78.852,32.688,5.01,.22,78.852,-26.944,5.06,-.07,79.017,11.341,5.52,-.01,79.076,34.312,5.99,.2,79.172,45.998,.08,.8,79.371,-34.895,4.81,.99,79.402,-6.844,3.59,-.12,79.418,-13.52,5.48,.93,79.544,33.372,4.54,1.25,79.555,73.268,5.81,-.02,79.565,42.792,5.55,1.49,79.71,-18.13,5.96,.57,79.75,33.748,5.38,-.17,79.785,40.099,4.69,.63,79.797,2.596,5.34,.41,79.819,22.096,4.96,.94,79.842,-50.606,5.44,.52,79.849,-27.369,5.98,-.02,79.894,-13.177,4.29,-.23,79.996,-12.316,5.29,-.1,80.004,33.958,5.05,.29,80.061,41.086,5.46,.12,80.094,62.654,5.64,1.73,80.112,-21.24,4.7,-.05,80.303,29.57,5.66,.06,80.383,-.416,5.68,-.12,80.431,8.429,5.78,-.11,80.441,-.383,4.72,-.17,80.443,-24.773,5.06,.66,80.452,41.805,5.22,-.13,80.64,79.231,5.08,.51,80.708,3.545,4.99,-.1,80.71,41.029,5.54,.13,80.827,-8.416,5.99,-.04,80.85,-39.678,5.73,1.63,80.866,57.544,5.24,-.01,80.876,-13.927,5.25,-.22,80.926,-.16,5.69,-.21,80.987,-7.808,4.13,.94,81.106,17.384,5,.54,81.119,-16.976,5.64,-0,81.119,-2.397,3.35,-.24,81.121,-.891,5.07,.96,81.16,31.143,5.94,.03,81.163,37.385,5.02,1.45,81.187,1.846,4.89,-.2,81.257,-10.329,5.6,1.54,81.283,6.35,1.64,-.22,81.499,-19.695,5.78,.44,81.573,28.608,1.65,-.13,81.58,-58.913,5.14,.99,81.703,34.392,5.92,.14,81.709,3.096,4.59,-.2,81.772,-40.944,5.86,.24,81.784,30.209,5.69,.17,81.792,17.962,5.4,-.09,81.909,21.937,4.88,-.14,81.912,34.476,5.08,1.4,81.94,15.874,5.52,.01,82.007,17.239,5.77,1.63,82.061,-20.759,2.81,.81,82.064,-37.231,5.56,.03,82.319,25.15,5.47,-.04,82.349,-3.446,5.8,1.15,82.433,-1.092,4.71,1.59,82.478,1.789,5.77,-.19,82.54,-47.078,5.46,.61,82.543,63.067,5.43,1.7,82.609,15.36,5.93,.1,82.696,5.948,4.2,-.14,82.703,41.462,5.99,1.11,82.782,-20.864,5.53,.01,82.803,-35.471,3.86,1.13,82.811,3.292,5.46,-.18,82.9,-45.925,5.86,1.35,82.971,-76.341,5.18,1.13,82.983,-7.301,4.62,-.26,83.002,-.299,2.25,-.17,83.053,18.594,4.32,2.06,83.059,17.058,5.5,-0,83.172,-1.592,5.34,-.19,83.182,32.192,4.71,.28,83.183,-17.822,2.58,.21,83.214,-38.513,5.45,1.22,83.248,-64.228,5.34,1.04,83.281,-35.139,5.75,1.08,83.381,-1.156,5.36,-.17,83.382,18.54,5.67,-.02,83.406,-62.49,3.76,.64,83.476,14.306,5.6,-.12,83.517,-1.47,5.92,1.53,83.57,3.767,5.32,.05,83.687,-73.741,5.79,1.72,83.705,9.49,4.39,-.16,83.754,-6.009,5.67,-.23,83.761,-6.002,4.78,-.25,83.784,9.934,3.39,-.16,83.805,10.24,5.6,.15,83.814,-33.08,5.76,1.12,83.816,-5.387,4.98,.6,83.819,-5.39,5.13,.02,83.845,-5.416,4.98,-.1,83.847,-4.838,4.58,-.18,83.858,-5.91,2.75,-.21,83.863,24.04,5.37,-.09,83.915,-4.856,5.24,.27,84.053,-1.202,1.69,-.18,84.147,54.429,5.74,1.67,84.149,-6.065,5.71,-.21,84.227,9.291,4.09,.95,84.266,17.04,5.53,.24,84.268,11.035,5.97,1.59,84.291,-80.469,5.65,.6,84.287,26.924,5.83,-.07,84.411,21.142,2.97,-.15,84.436,-28.69,5.28,.49,84.505,7.541,5.87,-.06,84.658,-6.574,5.96,-.22,84.659,30.492,5.4,.45,84.681,-40.707,5.81,-.08,84.686,-2.6,3.77,-.19,84.721,-7.213,4.77,.14,84.796,4.122,4.5,-.1,84.826,29.215,5.98,.14,84.88,-3.565,5.99,.29,84.912,-34.074,2.65,-.12,84.934,25.897,5.18,-.15,84.958,-32.629,5.44,.91,85.19,-1.943,1.74,-.2,85.211,-1.129,4.95,-.2,85.273,.338,5.93,.31,85.324,16.534,4.84,-.12,85.558,-22.374,5.88,.08,85.563,-34.668,5.29,-.03,85.61,65.698,5.62,1.25,85.619,1.475,4.9,1.14,85.725,-6.796,5.97,.45,85.84,-18.558,5.73,-.01,86.116,-22.448,3.59,.48,86.193,-65.736,4.34,.22,86.475,49.826,5.46,.03,86.5,-32.306,5.18,-.27,86.614,-46.597,5.31,1.04,86.627,56.116,5.93,.16,86.645,1.168,5.95,.77,86.69,15.822,6,-.06,86.717,9.522,5.78,.89,86.739,-14.822,3.55,.1,86.805,14.488,5.72,.08,86.821,-51.066,3.85,.17,86.859,17.729,5.47,.3,86.929,13.9,5.28,-.16,86.939,-9.67,2.07,-.17,87.001,6.454,5.26,.23,87.146,-4.095,5.97,.64,87.254,24.567,4.88,1.02,87.293,39.181,4.51,.95,87.387,12.651,4.89,-.07,87.402,-14.484,5.49,.87,87.457,-56.167,4.5,1.07,87.473,-22.972,5.87,.06,87.473,-66.901,5.1,-.13,87.511,9.871,5.79,.88,87.554,4.423,5.96,1.36,87.57,-79.361,5.46,-.08,87.62,14.306,5.54,1.01,87.625,2.025,5.97,.95,87.722,-52.109,5.16,.96,87.74,-35.768,3.12,1.15,87.742,27.968,5.6,.98,87.76,37.306,4.72,1.62,87.83,-20.879,3.76,.98,87.842,-7.518,5.36,-.2,87.873,39.148,3.97,1.13,88.032,-9.042,5.95,.1,88.084,-57.156,5.93,.66,88.093,14.172,5.6,-.05,88.097,19.868,5.96,.55,88.11,1.855,4.76,1.38,88.138,-37.631,5.62,1.05,88.279,-33.801,4.88,-.15,88.332,27.612,4.56,-.01,88.525,-63.09,4.65,1.02,88.596,20.276,4.39,.59,88.682,-11.774,5.62,1.52,88.683,.969,5.99,1.33,88.709,-52.636,5.29,.29,88.712,55.707,4.96,.05,88.719,-39.958,5.55,1.51,88.736,19.75,5.92,-.14,88.741,59.888,5.2,.01,88.746,31.701,5.9,.14,88.793,7.407,.45,1.5,88.875,-37.121,4.97,1.1,88.876,-4.617,5.87,1.17,89.059,-22.84,5.95,1.11,89.087,-31.382,5.52,.38,89.101,-14.168,3.71,.34,89.117,9.509,5.97,-.04,89.206,11.521,5.89,1.11,89.384,-35.283,4.36,-.17,89.499,25.954,4.81,-.09,89.602,1.837,5.89,.22,89.656,-44.035,5.81,1.06,89.707,.553,5.21,.01,89.722,12.808,5.7,.87,89.768,-9.558,5.04,.19,89.787,-42.815,3.96,1.15,89.841,49.925,5.9,1.19,89.882,54.285,3.72,1.01,89.882,44.947,1.9,.08,89.93,37.213,2.65,-.08,89.984,45.937,4.3,1.7,90.014,-3.074,4.53,1.2,90.205,-51.216,5.65,.21,90.244,47.902,5.71,-.01,90.318,-33.912,5.54,1.58,90.429,48.959,5.98,1.44,90.46,-10.598,4.92,-.13,90.596,9.647,4.12,.17,90.815,-26.285,5.03,1.33,90.864,19.691,5.14,-.1,90.98,20.139,4.64,.24,91.03,23.263,4.16,.83,91.056,-6.709,5.19,-.07,91.084,-32.172,5.65,-.19,91.167,-45.079,5.93,.49,91.242,5.42,5.67,1.05,91.243,4.159,5.63,1.04,91.246,-16.484,4.92,.2,91.264,42.982,5.9,.36,91.363,-10.243,5.88,.37,91.363,-35.514,5.8,.03,91.523,-29.759,5.79,.04,91.539,-66.04,5.72,-.02,91.539,-14.935,4.67,.05,91.634,-23.111,5.46,.06,91.646,38.483,5.35,.25,91.661,-4.194,5.37,-.12,91.74,-21.812,5.74,1.58,91.764,-62.155,5.04,1.26,91.765,-34.312,5.82,-.14,91.882,-37.253,5,-.1,91.893,14.768,4.42,-.16,91.924,-19.166,5.28,1.66,91.97,-42.154,5.5,.01,92.184,-68.843,5.06,-.07,92.241,-22.427,5.49,-.01,92.241,2.5,5.7,.07,92.385,22.19,5.93,1.63,92.394,-14.585,5.56,1.15,92.433,23.113,5.75,.19,92.45,-22.774,5.71,.45,92.496,58.936,5.35,1.1,92.543,-40.354,5.54,1.67,92.56,-74.753,5.08,.71,92.575,-54.969,4.72,-.23,92.644,-27.154,5.72,1.07,92.812,-65.589,5.01,1.6,92.885,24.42,5.83,1.11,92.903,48.711,5.78,.1,92.966,-6.55,5.06,-.2,92.985,14.209,4.45,-.18,93.006,19.791,5.76,-.07,93.014,16.13,4.95,-.15,93.084,32.693,5.78,1.65,93.213,65.718,5.36,1.34,93.476,-3.741,5.83,.91,93.619,17.906,5.86,.25,93.653,-4.569,5.83,-.15,93.712,19.156,5.2,.43,93.714,-6.275,3.99,1.32,93.719,22.507,3.31,1.6,93.785,13.851,5.91,-.23,93.785,-20.272,5.88,1.32,93.824,-18.477,5.99,1.06,93.844,29.498,4.32,1.02,93.855,16.143,5.34,-.1,93.874,-4.915,5.99,.1,93.893,-.512,5.62,.51,93.919,59.999,5.37,1.34,93.937,-13.718,5,-.08,93.937,12.551,5.44,.01,94.032,-16.618,5.97,-.17,94.111,12.272,5.04,.43,94.138,-35.141,4.37,.98,94.148,-39.264,6,.16,94.255,-37.737,5.54,1.13,94.278,9.942,5.39,.11,94.29,-37.254,5.88,.14,94.317,5.1,5.7,.61,94.424,-16.816,5.15,1.29,94.478,61.515,5.01,1.84,94.557,-19.967,5.51,-.16,94.711,-9.39,5.36,1.24,94.712,69.32,4.76,.03,94.746,-20.926,5.79,-.15,94.906,59.011,4.44,.03,94.921,-34.397,5.76,-.08,94.928,-7.823,5.27,-.18,94.998,-2.945,4.91,1.61,95.018,14.651,5.67,1.58,95.078,-30.063,3.02,-.16,95.151,-34.144,5.55,-.18,95.353,-11.773,5.48,0,95.442,53.452,5.34,.45,95.528,-33.436,3.85,.86,95.652,12.57,6,.32,95.659,-69.984,5.56,1.51,95.675,-17.956,1.98,-.24,95.733,-56.37,5.6,.24,95.74,22.514,2.87,1.62,95.942,4.593,4.39,.21,95.983,-25.578,5.61,1.56,95.988,-52.696,-.62,.16,96.004,-36.708,5.62,1.03,96.043,-11.53,5.21,1.23,96.058,-60.281,5.78,-0,96.225,49.288,4.92,1.91,96.319,-.946,5.88,.56,96.369,-69.69,5.37,.97,96.432,-48.177,5.76,-.06,96.608,56.285,5.53,.24,96.665,-1.507,5.87,.07,96.704,58.417,5.21,1.54,96.767,-58.002,5.82,1.28,96.807,.299,5.19,1.19,96.815,-.276,5.55,1.38,96.835,2.908,5.55,1.03,96.99,-4.762,5.06,-.17,97.043,-32.58,4.47,-.17,97.142,30.493,5.75,.78,97.156,-17.466,5.76,1.12,97.163,-32.371,5.74,-.16,97.204,-7.033,3.76,-.11,97.241,20.212,4.13,-.12,97.369,-56.853,5.2,1.09,97.454,-50.239,5.28,.37,97.512,46.686,5.88,1.45,97.547,-10.082,5.92,1.37,97.693,-27.77,5.92,-.16,97.696,58.163,5.86,.93,97.805,-35.259,5.82,.81,97.826,-51.826,5.58,.53,97.846,-12.392,5.16,1.26,97.951,11.544,5.22,.18,97.959,-8.158,5.43,1.37,97.964,-23.418,4.34,-.24,97.993,-58.754,5.69,-.06,98.08,4.856,5.88,1,98.089,-37.697,5.25,.98,98.096,-5.869,5.6,.26,98.113,32.455,5.82,.19,98.162,-32.03,5.73,-.18,98.226,7.333,4.47,.02,98.401,14.155,5.57,1.1,98.408,-1.22,5.09,-.13,98.456,-36.232,5.42,1.42,98.647,-32.716,5.62,-.09,98.744,-52.976,4.35,-.02,98.764,-22.965,4.54,-.04,98.8,28.022,5.26,-.01,98.816,.89,5.78,0,98.823,9.988,5.93,1.51,98.851,-36.78,5.59,-.13,99.095,-18.66,5.71,.85,99.137,38.446,5.4,2.77,99.147,-5.211,5.52,-.08,99.171,-19.256,3.95,1.04,99.194,-13.321,5.95,1.56,99.308,-36.991,5.72,-.11,99.41,56.858,5.87,.01,99.422,61.481,5.94,.9,99.428,16.399,1.93,0,99.44,-43.196,3.17,-.1,99.448,-32.34,5.25,1.18,99.473,-18.238,4.42,1.14,99.596,28.984,5.76,-0,99.657,-48.22,5.05,1,99.665,39.391,5.7,1.37,99.705,39.903,5.34,-.07,99.82,-14.146,4.82,1.46,99.833,42.489,4.8,1.24,99.928,-30.471,5.7,1.13,99.949,12.983,5.99,.06,100.012,-80.814,5.61,.21,100.12,77.996,5.75,1.49,100.134,71.749,5.88,1.22,100.244,9.896,4.66,-.23,100.273,.495,5.79,-.09,100.485,-9.168,5.21,1.52,100.601,17.645,5.2,.06,100.771,44.524,5.04,1.48,100.911,3.933,5.88,-.05,100.983,25.131,3.06,1.38,100.997,13.228,4.49,1.17,101.119,-31.07,5.23,-.13,101.189,28.971,5.42,1.45,101.287,-16.716,-1.44,.01,101.322,12.896,3.35,.44,101.346,-31.794,5.92,.49,101.38,-30.949,5.62,-.14,101.474,-52.41,5.81,1.55,101.498,-14.796,5.3,.07,101.559,59.442,4.86,.08,101.559,79.565,5.44,.53,101.635,8.587,5.92,-.17,101.663,-10.107,5.66,-.05,101.685,43.577,5.24,.57,101.706,57.169,5.34,.96,101.713,-14.426,5.28,-.02,101.719,-51.266,5.39,1.33,101.828,-55.54,5.6,1.55,101.833,8.037,4.77,1.4,101.839,-37.93,5.27,-.08,101.905,-8.998,5.08,1.79,101.915,48.789,5.22,1.13,101.965,2.412,4.48,1.1,102.048,-61.941,3.24,.23,102.051,55.704,5.54,.6,102.079,-1.319,5.75,.29,102.241,-15.145,5.39,-.1,102.318,-2.272,5.75,-.1,102.422,32.607,5.72,1.3,102.458,16.203,5.87,-.14,102.46,-32.508,3.5,-.12,102.464,-53.622,4.41,.9,102.478,-46.615,5.14,.46,102.484,-50.615,2.94,1.21,102.591,-17.085,5.77,1.44,102.597,-31.706,5.74,.09,102.606,13.413,5.68,1.33,102.691,41.781,4.99,1.26,102.708,-.541,5.78,.4,102.718,-34.367,4.99,1.38,102.738,67.572,5.14,-.15,102.862,-70.963,5.41,-.11,102.888,21.761,5.28,-.02,102.927,-36.23,5.94,.18,103,23.602,5.68,1.47,103.197,33.961,3.6,.1,103.206,8.38,5.75,.27,103.271,59.449,5.34,.68,103.328,-19.033,5.65,.28,103.387,-20.224,4.82,-.21,103.426,68.888,5.11,-.11,103.533,-24.184,3.89,1.74,103.547,-12.039,4.08,1.42,103.603,-1.127,5.44,.17,103.661,13.178,4.73,.32,103.761,-20.405,5.8,.05,103.828,25.376,5.74,.57,103.906,-20.137,4.66,.37,103.945,-22.941,5.29,-.16,104.028,-14.043,5,1.18,104.034,-17.054,4.36,-.06,104.067,-48.721,4.94,1.67,104.108,9.957,5.9,-.09,104.134,46.274,5.85,-.08,104.144,-79.42,5.45,.04,104.234,46.705,5.88,1.09,104.252,33.681,5.91,.88,104.319,58.423,4.35,.85,104.391,-24.631,5.45,.39,104.405,45.094,4.9,.03,104.605,-34.112,5.07,-.15,104.65,-25.414,5.59,-.16,104.656,-28.972,1.5,-.21,104.738,3.602,5.96,1.06,104.961,-67.916,5.18,1.4,105.017,76.977,4.55,1.36,105.066,16.079,5.73,1.64,105.099,-8.407,5.95,-.07,105.215,-51.403,5.14,1.65,105.275,-25.216,5.64,-.17,105.339,70.808,5.69,1.34,105.43,-27.935,3.49,1.73,105.485,-5.722,5.22,1.69,105.573,15.336,5.78,1.14,105.603,24.215,5.2,.95,105.606,17.756,5.96,1.52,105.639,16.674,5.86,1.66,105.728,-4.239,4.99,-.2,105.756,-23.833,3.02,-.08,105.813,-59.178,5.5,-.12,105.825,9.138,5.96,.13,105.877,29.337,5.93,.59,105.909,10.952,5.14,1.39,105.94,-15.633,4.11,-.11,105.973,-49.584,4.92,.14,105.989,-43.608,5.56,.62,106.012,-42.337,5.2,.2,106.022,-5.324,5.63,1.29,106.027,20.57,4.01,.9,106.076,-56.75,5.14,-.03,106.326,22.637,6,-.03,106.413,9.186,5.78,1.51,106.548,34.474,5.55,.91,106.67,-11.294,5.41,.03,106.779,-40.893,5.8,-.16,106.805,-51.968,5.96,1,106.843,34.009,5.94,1.51,106.844,-23.841,5.75,-.12,106.956,7.471,5.74,1.18,107.092,15.931,5.47,1.02,107.098,-26.393,1.83,.67,107.177,-70.497,5.68,.44,107.187,-70.499,3.78,1.01,107.213,-39.656,4.83,-.18,107.389,-16.235,6,.04,107.429,-25.231,5.69,-.16,107.557,-4.237,4.91,1.02,107.581,-27.491,5.46,1,107.698,-48.932,5.12,1.25,107.785,30.245,4.41,1.26,107.846,26.857,5.75,.13,107.848,-.302,5.44,.31,107.914,39.321,4.91,1.45,107.923,-20.883,5.84,-.04,107.966,-.493,4.15,-.01,108.051,-25.943,5.91,-.17,108.066,-40.499,5.3,.07,108.108,-36.544,5.94,-.14,108.11,24.129,5.85,.4,108.14,-46.759,4.49,.32,108.28,-11.251,5.77,1.51,108.306,-45.183,4.87,-0,108.343,16.159,5.07,1.65,108.347,51.429,5.46,1.64,108.35,-22.674,5.99,1.48,108.385,-44.64,4.42,1.33,108.545,-3.902,5.8,1.58,108.563,-26.352,4.42,-.17,108.565,-9.947,5.9,1.53,108.584,3.111,5.36,1.19,108.636,12.116,5.71,1.01,108.659,-48.272,4.75,-.09,108.675,24.885,5.84,1.55,108.692,-46.85,5.72,-.11,108.703,-26.773,4.01,-.15,108.713,-27.038,5.58,1.22,108.738,-41.426,5.95,-.15,108.838,-30.686,5.36,-.15,108.838,-52.499,5.96,1.1,108.914,7.978,5.78,1.54,108.93,-10.584,5.95,1.17,108.959,47.24,5.54,.58,108.979,59.638,5.2,1.08,108.988,27.897,5.75,1.6,109.061,-15.586,5.46,.08,109.064,-46.775,5.64,1.44,109.133,-38.319,5.81,-.13,109.146,-27.881,4.66,1.59,109.153,-23.316,4.83,1.6,109.206,-36.593,5.03,-.16,109.208,-67.957,3.97,.76,109.286,-37.097,2.71,1.62,109.391,52.131,5.93,1.26,109.509,40.883,5.87,.18,109.518,-43.987,5.86,-.12,109.523,16.54,3.58,.11,109.577,-36.734,4.65,-.1,109.633,49.465,5,.09,109.64,-39.21,5.24,.03,109.659,-36.743,5.11,-.17,109.668,-24.559,4.88,-.16,109.677,-24.954,4.37,-.13,109.714,-26.586,5.29,.96,109.843,2.741,5.9,1.07,109.867,-16.395,5.7,.35,109.948,7.143,5.91,.54,110.031,21.982,3.5,.37,110.089,-52.312,5.5,.48,110.162,-52.086,5.38,-.07,110.229,-26.964,6,-.17,110.243,-14.361,5.59,.97,110.268,-25.892,5.87,1.6,110.323,45.228,5.74,.34,110.487,20.444,5.09,1.53,110.511,36.761,5.12,1.08,110.514,.177,5.99,-.07,110.556,-19.017,4.94,-.04,110.606,-5.983,5.83,.35,110.717,55.281,5.8,-.08,110.753,-31.924,5.4,-.16,110.869,25.05,5.04,.9,110.871,-27.834,5.37,1.54,110.883,-32.202,5.41,-.17,111.024,-29.303,2.45,-.08,111.035,40.672,5.23,1.25,111.139,27.638,5.77,.37,111.167,-16.201,5.18,-.04,111.183,-31.809,5.35,1.07,111.238,51.887,5.8,1.61,111.242,11.669,5.37,.1,111.285,-13.752,5.79,.43,111.355,-25.218,5.79,-.1,111.409,-79.094,5.54,1.28,111.412,9.276,4.99,.99,111.432,27.798,3.78,1.02,111.463,-5.775,5.98,.9,111.591,-51.019,5.09,1.04,111.677,-34.141,5.9,-.15,111.678,49.212,4.61,-0,111.735,20.258,5.94,.34,111.748,-23.086,5.65,-.13,111.783,-17.865,5.6,.31,111.788,8.289,2.89,-.1,111.929,-22.859,5.98,-.09,111.935,21.445,5.2,.46,111.965,-11.557,5.79,.58,111.996,-29.156,5.55,-.05,112.009,6.942,5.22,.22,112.041,8.925,4.33,1.43,112.213,-31.848,5.95,-.16,112.215,48.184,5.7,-.09,112.27,-31.456,5.78,-.18,112.274,-38.812,5.41,-.15,112.278,31.785,4.16,.32,112.308,-43.301,3.25,1.51,112.328,-1.905,5.6,1.49,112.335,28.118,5.07,.12,112.342,-10.327,5.75,1.62,112.357,-7.551,5.86,.49,112.449,12.007,4.55,1.28,112.453,27.916,5.01,1.12,112.464,-23.024,4.85,.24,112.483,49.672,5.35,.47,112.499,-52.651,5.87,1.01,112.629,-54.399,5.95,1.58,112.677,-30.962,4.65,.9,112.72,68.466,5.63,1.1,112.769,82.412,4.92,1.63,112.952,17.086,5.45,1.13,113.024,-8.881,5.9,.54,113.025,1.915,5.24,.23,113.291,-24.711,5.84,.16,113.299,3.29,5.59,.32,113.332,-19.413,5.64,1.12,113.402,15.827,5.27,.06,113.45,-14.524,4.82,1.36,113.463,-36.338,5.42,-.08,113.513,-22.296,4.44,.52,113.566,3.372,5.83,-.02,113.578,-23.474,5.06,.47,113.645,-27.012,5.78,1.04,113.649,31.888,1.58,.03,113.787,30.961,5.34,1.01,113.845,-28.369,4.65,-.11,113.915,-52.534,4.93,1.37,113.981,26.896,4.06,1.54,114.016,-14.493,5.66,-.07,114.132,46.18,5.66,1.56,114.145,5.862,5.89,.6,114.171,-19.702,5.69,-.17,114.183,-48.83,5.69,-.04,114.196,55.755,5.93,1.12,114.32,-4.111,5.14,.44,114.342,-34.968,4.53,-.08,114.474,48.774,5.93,.22,114.575,-25.365,4.69,-.1,114.576,-48.601,5.68,.68,114.637,35.049,5.58,.92,114.683,-36.497,5.78,-.15,114.708,-26.804,3.8,-.16,114.791,34.584,4.89,.41,114.826,5.225,.4,.43,114.864,-38.308,4.84,-.19,114.869,17.674,5.04,1.62,114.933,-38.139,5.73,-.12,114.95,-38.261,5.76,-.07,114.992,-37.579,5.99,-.04,115.056,-19.661,5.92,1.16,115.061,38.344,5.77,1.65,115.097,-15.264,4.98,1.54,115.127,87.02,5.05,1.6,115.244,23.018,5.93,1.56,115.302,48.132,5.58,1.01,115.312,-9.551,3.94,1.02,115.316,-38.533,5.41,-.13,115.397,3.625,5.95,-.03,115.455,-72.606,3.93,1.03,115.466,13.48,5.79,1.67,115.513,14.209,5.55,1.64,115.701,-26.351,5.64,.99,115.738,-45.173,5.04,.77,115.752,58.71,4.93,.1,115.8,-36.05,5.6,-.13,115.828,28.884,4.23,1.12,115.885,-28.411,4.63,1.63,115.925,-40.934,5.12,1.1,115.952,-28.955,3.94,.16,116.017,50.434,5.31,-0,116.029,25.784,5.3,1.53,116.04,-36.062,5.8,.32,116.112,24.398,3.57,.93,116.142,-24.674,5.62,-.19,116.142,-37.943,5.89,-.12,116.314,-37.969,3.62,1.71,116.329,28.026,1.16,.99,116.396,-34.172,5.36,.59,116.487,-14.564,5.03,.34,116.509,-6.772,5.49,1.38,116.531,18.51,4.89,1.43,116.544,-37.934,5.87,-.11,116.567,10.768,5.25,.02,116.664,37.517,5.15,1.59,116.667,65.456,5.93,1.18,116.802,-22.52,5.9,-.18,116.854,-38.511,5.07,-.11,116.876,33.416,5.14,1.64,116.881,-46.608,5.22,-.15,116.986,-12.193,5.48,.48,117.022,-25.937,4.4,-.07,117.084,-47.078,4.69,1.04,117.257,-24.912,5.32,.75,117.278,-56.41,5.57,1.12,117.304,-46.858,5.82,-.14,117.304,-60.284,5.78,.43,117.31,-46.373,4.1,-.16,117.311,-35.243,5.94,-.05,117.324,-24.86,3.34,1.22,117.397,-33.289,5.61,1.62,117.421,-66.196,5.78,-.04,117.422,-17.228,5.17,1.28,117.544,-9.183,5.6,1.45,117.599,-50.51,5.89,1.09,117.925,1.767,5.12,-.12,117.929,-21.174,5.62,.96,117.943,-13.898,5.16,.6,118.054,-40.576,3.71,1.01,118.065,-34.705,5.01,.47,118.079,-14.846,5.69,.37,118.124,-54.367,5.7,-.15,118.161,-38.863,4.49,-.19,118.199,-5.428,5.76,.41,118.265,-36.364,5.44,1.16,118.265,-49.613,4.63,-.23,118.326,-48.103,4.22,-.13,118.374,26.766,4.97,.1,118.546,-35.877,5.48,-.17,118.678,47.565,5.47,1.46,118.722,-57.303,5.62,1.3,118.881,8.863,5.86,.37,118.916,19.884,5.38,-.04,119.078,-60.526,5.74,1.55,119.195,-52.982,3.46,-.18,119.215,-22.88,4.2,.72,119.241,-43.5,5.36,-.17,119.248,15.79,5.8,1.28,119.327,-44.11,5.08,-.17,119.417,-30.335,4.76,.15,119.445,-60.303,5.59,.57,119.466,-45.578,5.14,1.26,119.56,-49.245,4.47,-.18,119.586,2.225,5.3,.93,119.711,-60.825,5.77,-.08,119.757,-45.216,5.98,-.14,119.774,-23.31,5.09,1.11,119.868,-39.297,5.22,.4,119.906,-60.587,5.19,1.76,119.934,-3.68,4.93,1.21,119.967,-18.399,4.61,.09,120.049,73.918,5.37,1.42,120.083,-63.568,4.81,-.17,120.197,17.309,5.6,1.32,120.208,-54.151,5.87,-.13,120.233,25.393,5.87,1.02,120.306,-1.393,4.69,1.48,120.308,4.88,5.65,.01,120.337,59.047,5.78,.42,120.376,16.455,5.99,-.02,120.406,-37.284,5.9,.15,120.566,2.335,4.39,1.25,120.687,-41.31,5.52,-.15,120.767,-32.464,5.83,1.23,120.879,27.794,4.94,1.13,120.896,-40.003,2.21,-.27,121.067,-32.675,5.25,1.88,121.177,-50.59,5.96,1.21,121.196,79.48,5.39,-.04,121.266,-53.108,5.52,1.35,121.269,13.118,5.14,.02,121.577,22.636,5.96,1.65,121.668,-45.266,5.04,1.49,121.825,-20.554,5.33,.1,121.886,-24.304,2.83,.46,121.941,21.582,5.3,.64,121.983,-68.617,4.35,-.11,122.114,51.507,4.78,.05,122.148,-2.984,4.36,.97,122.253,-61.302,4.74,.44,122.257,-19.245,4.4,-.16,122.29,-48.684,5.66,-.1,122.369,-16.249,5.66,-.15,122.383,-47.337,1.75,-.14,122.39,-56.085,5.66,.2,122.4,-44.123,5.2,-.17,122.43,-47.937,5.23,-.2,122.516,58.248,5.91,1.36,122.613,25.507,5.73,.82,122.666,-13.799,5.53,.49,122.795,-48.462,5.83,-.15,122.818,-12.927,4.72,.94,122.84,-39.618,4.44,1.59,122.858,-42.987,4.73,.16,122.888,-7.772,5.36,.89,123,-46.644,5.77,.63,123.053,17.648,4.67,.53,123.128,-46.264,6,-.11,123.203,68.474,5.34,1.04,123.287,29.657,5.62,-.07,123.333,-15.788,4.99,1.07,123.373,-35.9,4.78,-.11,123.393,-50.196,5.52,1.65,123.401,-46.992,5.14,-.14,123.459,56.452,5.88,1.02,123.493,-36.322,5.09,-.18,123.512,-40.348,4.42,1.17,123.555,-35.49,5.77,1.02,123.6,-45.834,5.86,-.18,123.816,-62.916,5.16,.09,124.129,9.185,3.53,1.48,124.46,59.571,5.63,.18,124.573,-35.452,5.59,1.25,124.578,-65.613,5.06,1.13,124.6,-12.632,5.95,.75,124.632,-76.92,4.05,.41,124.639,-36.659,4.44,.22,124.822,62.507,5.73,.89,124.885,75.757,5.55,.9,124.954,-71.515,5.33,-.06,125.002,-71.505,5.63,-.1,125.016,27.218,5.13,.49,125.087,20.748,5.8,1.14,125.109,57.743,5.89,.42,125.134,24.022,5.92,-.04,125.161,-77.484,4.34,1.16,125.168,72.407,6,1.54,125.3,-57.973,5.96,-.09,125.338,-36.484,5.18,-.19,125.338,-20.079,5.58,.77,125.346,-33.054,4.83,1.42,125.478,-17.586,5.71,1.05,125.519,-73.4,5.28,.01,125.629,-59.51,1.86,1.2,125.632,-48.49,4.79,-.15,125.708,-26.348,5.88,.38,125.709,43.188,4.25,1.55,125.725,-7.543,5.92,1.64,125.73,-52.124,5.89,.02,125.841,18.332,5.94,.17,125.952,53.22,5.52,.12,126.083,-80.914,5.67,1.02,126.146,-3.751,5.61,.48,126.23,-23.154,5.67,.07,126.238,-42.77,5.97,-.16,126.266,-24.046,5.32,1.48,126.38,-51.727,5.18,-.16,126.398,2.102,5.74,1.53,126.415,-3.906,3.91,-.01,126.434,-66.137,3.77,1.13,126.465,-64.601,5.95,.97,126.466,-42.153,5.45,-.14,126.478,7.564,5.13,.93,126.482,-14.93,5.96,.17,126.613,-3.987,5.6,.22,126.615,27.894,5.58,1.42,126.675,-12.535,5.52,1.17,126.683,12.655,5.56,1.61,126.82,-70.094,5.51,-.02,126.902,-53.089,5.08,.26,126.998,-35.114,5.75,-.15,127.156,14.211,5.94,.2,127.27,-47.929,5.33,-.14,127.281,-44.16,5.82,-.16,127.365,-44.725,5.03,-.17,127.44,-46.332,5.98,-.13,127.442,67.297,5.89,.97,127.566,60.718,3.35,.86,127.619,-32.159,5.61,1.51,127.877,24.081,5.71,.33,127.879,-19.578,5.42,-.06,127.899,18.094,5.33,1.57,128.021,-53.212,5.68,.58,128.177,20.441,5.33,1.25,128.229,38.016,5.88,1.11,128.41,-38.849,5.92,-.11,128.431,4.757,5.89,1.07,128.507,-2.152,5.8,.01,128.65,65.145,5.47,.21,128.682,-49.944,5.01,1.3,128.683,36.42,5.76,.05,128.815,-58.225,5.27,-.13,128.832,-58.009,4.84,.98,128.868,-7.982,5.72,-0,128.87,-26.843,5.95,.39,128.962,6.62,5.91,.53,128.967,-50.97,5.79,-.13,129.274,9.656,5.92,.08,129.328,-62.853,5.45,1.01,129.411,-42.989,4.11,.11,129.414,5.704,4.14,0,129.467,-26.255,5.24,-.03,129.579,32.802,5.96,1.11,129.592,53.401,5.66,.96,129.689,3.341,4.45,1.22,129.772,-70.387,5.19,.01,129.783,-22.662,5.05,.72,129.799,65.021,5.63,.62,129.823,52.712,5.91,1.17,129.849,-53.44,5.45,-.13,129.927,-29.561,4.86,.9,129.99,-53.055,5.18,-.15,130.006,-12.475,4.98,1.42,130.026,-35.308,3.97,.94,130.053,64.328,4.59,1.18,130.073,-53.015,5.56,-.12,130.073,-52.922,3.6,-.17,130.08,-40.264,5.2,-.03,130.147,-45.191,5.67,1.66,130.154,-59.761,4.31,-.12,130.156,-46.649,3.77,.67,130.255,45.834,5.35,.99,130.272,-48.923,5.9,-.19,130.305,-47.317,4.74,.14,130.331,-78.963,5.46,-.1,130.431,-15.943,4.87,1.06,130.487,-45.411,5.2,.17,130.567,-48.099,5.48,-.17,130.579,-53.1,5.49,-.13,130.606,-53.114,4.83,-.17,130.801,12.681,5.62,.43,130.806,3.399,4.3,-.19,130.821,21.468,4.66,.01,130.898,-33.186,3.68,-.18,130.918,-49.823,5.15,-.2,130.918,-7.234,4.63,.84,131.1,-42.649,4.05,.87,131.171,18.154,3.94,1.08,131.176,-54.709,1.93,.04,131.188,10.082,5.63,-.07,131.216,-37.147,5.74,-.14,131.48,-79.504,5.79,1.59,131.507,-46.041,3.87,.01,131.51,-2.049,5.7,1.1,131.594,-13.548,4.32,.9,131.627,-45.913,5.43,.24,131.674,28.76,4.03,1.01,131.677,-56.77,4.5,-.17,131.694,6.419,3.38,.69,131.733,12.11,5.89,.12,131.812,-1.897,5.28,.06,131.828,-46.155,5.71,.55,132.108,5.838,4.35,-.04,132.34,-3.443,5.3,-.08,132.413,-40.32,5.47,.07,132.448,-45.308,4.94,.04,132.465,-32.781,5.19,.88,132.509,-29.463,5.86,.95,132.588,-42.09,6,-.11,132.633,-27.71,4.02,1.27,132.639,-46.529,5.09,-.2,132.645,-66.793,5.34,.42,132.893,-7.177,5.55,.15,132.902,-57.634,5.59,-.1,132.987,43.727,5.15,.97,133.042,42.003,5.98,1.25,133.049,45.313,5.96,1.23,133.144,32.474,5.67,.22,133.149,28.331,5.96,.87,133.161,-48.359,5.92,-.15,133.2,-38.724,5.79,1.51,133.344,61.962,5.72,.3,133.453,-60.354,5.78,-.09,133.461,-47.521,5.31,.28,133.561,30.579,5.4,1.05,133.762,-60.645,3.84,-.1,133.799,-54.966,5.7,.48,133.802,-18.241,5.75,1.33,133.848,5.946,3.11,.98,133.881,-27.682,4.87,.14,133.915,27.927,5.23,1,133.982,11.626,5.44,1.46,134.08,-52.724,4.68,-.12,134.127,40.202,5.9,.38,134.142,-16.709,5.95,1.54,134.156,64.604,5.57,.88,134.171,-85.663,5.43,.31,134.208,45.632,5.72,1.12,134.236,32.91,5.44,.18,134.243,-59.229,4.93,-.18,134.312,15.323,5.22,.15,134.397,15.581,5.68,.21,134.482,-48.573,5.88,1.06,134.622,11.858,4.26,.14,134.683,-16.133,5.8,.52,134.718,-47.235,5.17,.27,134.802,48.042,3.12,.22,134.851,-59.084,5.17,.42,134.886,32.419,5.23,.91,135.023,-41.254,4.45,.65,135.16,41.783,3.96,.46,135.191,-60.964,5.8,1.21,135.286,-68.684,5.89,1.63,135.337,-41.864,5.56,-.14,135.351,32.252,5.89,.09,135.436,-52.189,5.23,-.12,135.492,-.483,5.64,1.16,135.612,-66.396,4,.14,135.636,67.63,4.74,1.54,135.684,24.453,5.45,-.04,135.687,7.298,5.85,1.1,135.906,47.157,3.57,.01,136.002,54.284,5.74,.03,136.039,-47.098,3.75,1.17,136.287,-72.603,4.47,.61,136.35,48.53,5.48,.47,136.41,-70.538,4.66,-.15,136.493,5.092,4.99,1.19,136.632,38.452,4.56,1.04,136.937,10.668,5.23,-.09,136.999,-43.433,2.23,1.67,137,29.654,5.42,.89,137.012,-25.858,4.62,1.59,137.098,66.873,5.15,1.51,137.176,-8.589,5.6,-.06,137.197,26.629,5.95,.65,137.213,33.882,5.95,.58,137.218,51.605,4.46,.29,137.268,-18.328,5.73,0,137.298,-12.358,5.76,.94,137.34,22.045,5.16,.97,137.398,-8.788,5.47,1,137.485,-30.365,5.59,.18,137.598,67.134,4.8,.49,137.729,63.514,4.67,.38,137.742,-58.967,3.43,-.19,137.768,-44.868,4.99,.22,137.82,-62.317,3.96,-.18,137.889,-46.584,5.78,-.22,137.995,-19.748,5.72,.98,138.127,-43.613,5.56,-.11,138.232,-59.414,5.54,.85,138.3,-69.717,1.67,.07,138.394,-47.338,5.92,-.05,138.451,43.218,5.3,-.13,138.534,-44.146,5.85,-.11,138.575,-55.57,5.26,.98,138.586,61.423,5.18,.6,138.591,2.314,3.89,-.06,138.602,-43.227,5.24,-.14,138.738,-37.602,5.85,.83,138.808,14.941,5.36,1.32,138.809,34.633,5.98,.84,138.903,-38.57,4.92,1.08,138.938,-37.413,4.63,.47,138.957,56.741,5.28,1.57,138.969,72.946,5.93,.18,139.047,54.022,4.8,.2,139.05,-57.541,4.34,1.6,139.096,-44.266,5.12,1.64,139.172,-8.745,5.49,-.08,139.174,-6.353,5.24,1.17,139.238,-39.401,5.31,1.17,139.273,-59.275,2.21,.19,139.282,-14.574,5.83,1.05,139.322,-68.69,5.38,.41,139.355,-74.894,5.28,.02,139.365,-74.735,5.86,-.02,139.38,46.817,5.96,.06,139.524,-51.051,5.26,-.06,139.608,35.364,5.94,.18,139.677,-51.561,5.83,.47,139.711,36.803,3.82,.07,139.888,-15.835,5.79,1.28,139.943,-11.975,4.77,.93,140.121,-9.556,4.8,.91,140.237,-62.405,4.79,.93,140.264,34.393,3.14,1.55,140.373,-25.965,4.71,1.63,140.43,56.699,5.79,1.51,140.458,-55.515,5.61,.19,140.462,-42.195,5.56,1.64,140.528,-55.011,2.47,-.14,140.6,-46.047,5.74,.9,140.801,-28.834,4.71,.89,141.023,-61.649,5.99,1.06,141.038,-80.787,5.34,.45,141.164,26.182,4.47,1.22,141.35,-5.117,5.6,1.52,141.363,-61.95,5.77,.14,141.575,-53.379,5.09,-.1,141.776,-71.602,5.46,1.08,141.827,-22.344,4.72,1.15,141.897,-8.659,1.99,1.44,141.945,-6.071,5.38,.64,142.114,9.057,5.4,.6,142.122,8.188,5.72,1.04,142.127,-66.702,5.9,.01,142.167,45.602,5.4,.99,142.196,-62.273,5.91,1.1,142.287,-2.769,4.59,.41,142.303,-20.749,5.66,1.59,142.311,-35.951,4.51,1.41,142.477,-26.59,5.49,1.34,142.521,-51.517,5.45,-.08,142.594,-15.577,5.86,1.19,142.598,-58.362,5.88,1.68,142.675,-40.467,3.6,.37,142.68,33.656,5.87,1.03,142.692,-31.889,5.75,.07,142.805,-57.034,3.16,1.54,142.882,63.062,3.65,.36,142.884,-31.872,5.91,.26,142.885,35.103,5.39,1.54,142.888,-35.715,5.86,1.29,142.901,-73.081,5.46,1.56,142.93,22.968,4.32,1.54,142.986,11.3,4.99,1.05,142.99,9.716,5.07,1.36,142.995,-1.185,4.54,.11,143.08,-40.649,5.35,.9,143.085,-19.4,5.74,.14,143.214,51.677,3.17,.47,143.232,-13.517,5.95,1.5,143.302,-21.116,5.02,1.02,143.358,-22.864,5.92,.02,143.436,-49.005,5.12,-.11,143.472,-80.941,5.07,-.14,143.537,-51.255,5.01,-.18,143.556,36.398,4.54,.91,143.611,-59.23,4.08,-.01,143.62,69.83,4.54,.78,143.636,-5.915,5.56,1.16,143.706,52.051,4.47,.03,143.723,72.206,5.77,.53,143.766,39.621,4.81,.99,143.915,35.81,5.4,.77,144.179,31.162,5.57,1.59,144.206,-49.355,4.34,.17,144.251,-25.297,5.68,1.12,144.261,16.438,5.73,1.22,144.272,81.326,4.28,1.49,144.291,-32.179,5.62,1.02,144.303,-53.669,5.44,.14,144.303,6.836,5,1.05,144.368,-36.096,5.96,1.12,144.506,-43.191,5.51,.98,144.591,40.24,5.28,.22,144.614,4.649,4.68,1.31,144.838,-61.328,4.51,-.07,144.866,67.272,5.96,1.53,144.964,-1.143,3.9,1.31,145.077,-14.332,5.07,-.15,145.177,-57.984,5.3,.2,145.259,-57.26,5.8,1.08,145.288,9.892,3.52,.52,145.321,-23.591,4.76,-.12,145.396,31.278,5.9,1.58,145.45,-55.214,5.99,-.12,145.501,39.758,5.61,.95,145.56,-23.916,4.93,.53,145.562,69.237,5.72,1.13,145.738,72.253,5.15,1.03,145.889,29.974,5.64,.11,145.926,-53.891,5.56,-.04,145.933,14.022,5.36,1.61,146.05,-27.77,4.78,.52,146.312,-62.508,3.69,1.01,146.463,23.774,2.97,.81,146.542,6.709,5.8,1.64,146.586,-76.776,5.43,.9,146.597,11.81,5.67,1.49,146.598,1.786,5.65,.34,146.626,-44.755,5.58,-.18,146.632,57.128,5.09,1.59,146.775,-65.072,2.92,.27,147.147,46.021,5.08,.62,147.367,-37.187,5.95,1.25,147.488,-45.733,5.09,-.1,147.675,-46.934,5.72,1.08,147.732,-62.745,5.56,1.32,147.747,59.039,3.78,.29,147.8,-59.426,5.79,1.35,147.832,-46.194,5.62,1.17,147.87,-14.847,4.11,.92,147.919,-46.548,4.58,1.17,147.971,24.395,5.29,.23,148.026,54.064,4.55,.04,148.127,-8.105,5.07,.04,148.191,26.007,3.88,1.22,148.429,5.959,5.9,1.66,148.459,-51.147,5.95,-.15,148.551,-25.932,4.87,1.2,148.574,-45.283,5.72,-.11,148.714,-50.244,5.71,.01,148.718,-19.009,4.94,1.56,148.929,49.82,5.27,.09,149.108,8.933,5.85,1.13,149.148,-33.419,5.83,1.2,149.216,-54.568,3.52,-.07,149.307,57.418,5.97,.9,149.421,41.056,5.11,.48,149.556,12.445,5.26,-.04,149.595,72.879,5.86,1.16,149.718,-35.891,5.23,.3,149.901,29.645,5.75,1.06,149.965,56.812,5.5,1.49,150.053,8.044,4.68,1.59,150.183,-82.215,5.53,.04,150.253,31.924,5.37,.68,150.5,-60.421,5.93,.26,150.704,21.949,5.68,-.18,151.087,-24.285,5.7,.3,151.151,53.892,5.71,.51,151.281,-13.065,4.6,-.09,151.547,-47.37,5.06,.88,151.79,-17.142,5.59,1.49,151.833,16.763,3.48,-.03,151.857,35.245,4.49,.19,151.976,9.998,4.39,1.45,151.984,-.372,4.48,-.03,152.093,11.967,1.36,-.09,152.178,-65.815,5.26,.97,152.234,-51.811,4.85,-.12,152.376,-68.683,5.8,.01,152.524,-12.816,5.3,.37,152.531,-8.408,5.91,.03,152.647,-12.354,3.61,1.01,152.657,-41.715,5.98,1.24,152.733,-8.418,5.64,1.3,152.803,37.402,5.86,1.28,152.944,-58.06,5.7,-.12,153.202,4.615,5.77,1.18,153.345,-51.233,5.27,.26,153.367,-51.756,5.78,.14,153.378,-66.373,5.15,.22,153.434,-70.038,3.29,-.07,153.441,-40.346,5.91,1.2,153.684,-42.122,3.85,.05,153.881,-43.112,5.59,1.52,154.06,29.311,5.49,.02,154.135,23.503,5.95,.66,154.17,13.728,5.42,1.65,154.173,23.417,3.43,.31,154.174,25.371,5.84,1.21,154.271,-61.332,3.39,1.54,154.274,42.914,3.45,.03,154.311,23.106,5.81,.5,154.407,-8.069,5.25,.34,154.508,65.108,5.74,.16,154.532,-28.992,5.52,.28,154.618,-41.669,5.97,-.06,154.658,-56.11,5.8,.48,154.771,-64.676,5.66,.04,154.862,48.397,6,1.02,154.903,-55.029,4.59,1.6,154.934,19.471,4.78,.45,154.993,19.841,2.01,1.13,155.07,-47.699,5.66,1.67,155.228,-56.043,4.5,-.1,155.264,68.748,5.88,.24,155.544,41.23,5.73,.53,155.582,-41.65,4.82,1.09,155.582,41.499,3.06,1.6,155.742,-66.901,4.97,-.13,155.776,33.908,5.89,.15,155.86,-4.074,5.93,-.05,155.872,-38.01,5.34,.25,156.033,65.566,4.94,-.05,156.036,33.718,5.52,1.19,156.099,-74.032,3.99,.37,156.248,-58.576,5.93,.32,156.313,8.785,5.61,1.63,156.435,-7.06,5.6,1.53,156.478,33.796,4.72,.26,156.523,-16.836,3.83,1.46,156.704,-54.877,5.58,1.56,156.788,-31.068,4.28,1.43,156.852,-57.639,4.65,.47,156.855,-65.705,6,.09,156.867,41.601,6,.17,156.97,-58.739,3.81,.32,156.971,36.707,4.2,.91,157.219,-64.172,5.27,1.86,157.37,-2.739,5.19,-.05,157.371,-29.664,5.58,1.42,157.397,-30.607,5.57,-.04,157.423,84.252,5.52,.24,157.527,38.925,5.79,.09,157.573,-.637,5.08,-.14,157.584,-71.993,4.72,.04,157.657,55.98,4.82,.54,157.749,-13.588,5.59,-.03,157.759,-73.222,4.94,1.68,157.769,82.559,5.25,.4,157.841,-53.715,4.89,.5,157.964,32.38,5.9,.11,157.989,-45.067,5.76,-.19,158.006,-61.685,3.3,-.09,158.049,14.137,5.43,1.7,158.14,-44.618,5.91,.92,158.199,-58.667,5.98,.29,158.203,9.307,3.84,-.15,158.237,-47.003,5.02,1.04,158.308,40.426,4.72,.22,158.379,34.989,5.57,.03,158.504,-23.745,5.08,1.6,158.7,6.954,5.07,.92,158.759,8.65,5.67,.06,158.773,75.713,4.86,.96,158.79,57.083,5.16,.35,158.804,-39.563,5.5,3.02,158.867,-78.608,4.11,1.58,158.897,-57.558,4.45,1.6,159.085,-59.564,5.08,1.17,159.135,-12.23,5.71,.53,159.307,-27.413,4.87,1.63,159.326,-48.226,3.84,.3,159.363,-58.733,5.47,.5,159.389,-13.384,4.89,2.8,159.511,-57.256,5.89,-.13,159.646,-16.877,4.91,.92,159.68,31.976,4.68,.82,159.688,-59.183,4.69,1.56,159.748,-58.817,5.96,1.69,159.774,53.668,5.55,1.27,159.782,37.91,5.84,.59,159.827,-55.603,4.29,1.02,160.048,-65.1,5.51,-.16,160.451,68.444,5.74,1.31,160.465,-79.783,5.97,-.07,160.486,65.716,5.12,1.21,160.559,-64.466,4.76,-.14,160.669,-59.216,5.36,.21,160.68,-32.716,5.63,.01,160.739,-64.394,2.74,-.22,160.758,26.326,5.51,.16,160.767,69.076,5.01,1.41,160.837,4.748,5.77,1.17,160.854,23.188,5.08,.04,160.885,-60.567,4.58,1.7,160.887,46.204,5.18,.32,160.931,57.199,5.79,-.04,160.963,-64.249,5.74,.01,161.029,-63.961,4.8,-.13,161.267,67.411,5.95,2.38,161.318,-80.47,5.46,.96,161.446,-80.54,4.45,-.19,161.466,30.682,5.36,-.05,161.569,-64.515,5.33,-.1,161.602,18.892,5.5,1.13,161.605,14.195,5.49,.91,161.623,-64.263,5.23,-.08,161.692,-49.42,2.69,.9,161.713,-64.383,4.87,-.15,161.717,-17.297,5.44,.11,161.739,-56.757,5.14,-.08,162.023,-59.919,5.98,.27,162.059,-31.688,5.87,.03,162.169,-1.959,5.92,1.61,162.314,10.545,5.32,.04,162.352,-59.324,5.85,.01,162.406,-16.194,3.11,1.23,162.431,-9.853,5.85,1.07,162.488,-34.058,5.61,.04,162.575,-8.898,5.8,.16,162.773,-3.093,5.95,1.48,162.796,56.582,5.66,1.13,162.849,59.32,5.57,1.16,163.129,-57.24,5.26,.13,163.328,34.215,3.79,1.04,163.373,-20.139,5.23,.48,163.374,-58.853,3.78,.94,163.378,69.854,5.91,1.01,163.393,54.585,5.12,1.35,163.425,-70.72,5.99,-.02,163.432,-2.129,5.45,.97,163.495,43.19,4.66,-.04,163.574,-13.758,5.65,.83,163.623,-61.827,5.95,1.74,163.742,34.035,5.73,1.03,163.822,-60.517,5.93,1.06,163.903,24.75,4.3,.02,163.927,.737,5.91,.42,163.935,33.507,5.02,1.1,164.006,6.185,5.91,1.26,164.179,-37.138,4.6,1.01,164.283,-50.765,5.9,.17,164.807,-33.738,5.7,.37,164.867,40.43,5.03,.62,164.879,-16.354,5.88,1.6,164.887,36.093,5.99,1.59,164.944,-18.299,4.08,1.08,164.997,-43.807,5.81,-.06,165.039,-42.226,4.37,.12,165.049,-14.083,5.86,1.5,165.061,45.526,5.47,1.47,165.14,3.618,4.84,1.14,165.187,6.101,4.98,.17,165.21,39.212,5.06,.26,165.457,-2.485,4.73,1.59,165.46,56.382,2.34,.03,165.582,20.18,4.42,.05,165.812,-11.303,5.51,.94,165.903,-.001,5.95,1.22,165.932,61.751,1.81,1.06,166.13,-47.679,5.67,.26,166.226,-35.805,5.43,.02,166.254,7.336,4.62,.33,166.333,-27.294,4.92,.37,166.49,-27.288,5.69,-.07,166.635,-62.424,4.62,.99,166.708,-70.878,5.58,-.07,166.726,1.956,5.52,.95,166.82,-42.639,5.15,.03,167.142,-61.947,5.11,.2,167.148,-58.975,3.93,1.23,167.183,-28.081,5.43,.07,167.204,24.659,5.7,.08,167.329,36.309,5.71,1.4,167.41,43.208,5.89,1.56,167.416,44.498,3,1.14,167.472,-32.367,5.79,.03,167.915,-22.826,4.46,.03,168.138,-49.101,5.37,.17,168.15,-60.318,4.59,.54,168.188,-64.17,5.22,-.08,168.311,-44.372,5.77,1.66,168.378,-59.619,5.74,-.11,168.414,-53.232,5.75,1.31,168.44,-.07,5.4,-.02,168.508,8.061,5.79,1.13,168.527,20.524,2.56,.13,168.56,15.43,3.33,-0,168.801,23.096,4.56,1.66,168.966,13.308,5.31,1.19,169.165,-3.652,4.45,.21,169.174,49.476,5.88,1.1,169.322,2.011,5.18,1.51,169.547,31.531,3.79,.61,169.62,33.094,3.49,1.4,169.729,1.65,5.9,1.04,169.783,38.186,4.76,.11,169.819,-64.582,5.99,.47,169.835,-14.778,3.56,1.11,170.252,-54.491,3.9,-.16,170.284,6.029,4.05,-.06,170.707,43.483,4.99,1,170.784,-56.779,5.82,-0,170.803,-36.165,5,1.46,170.839,-64.955,5.09,-.06,170.841,-18.78,5.08,.44,170.981,10.53,4,.42,171.01,1.408,5.39,.94,171.046,-72.257,5.55,.02,171.153,-10.859,4.81,1.56,171.22,-17.684,4.06,.22,171.245,11.43,5.8,1.38,171.373,-36.063,5.21,.98,171.388,-37.748,5.87,1.5,171.402,16.456,5.58,.39,171.43,-63.972,5.18,.49,171.488,55.85,5.73,.99,171.648,-61.115,5.22,-.08,171.697,-53.16,5.8,.52,171.79,-12.357,5.93,.49,171.984,2.856,4.95,1,172.146,-42.674,5.14,-.03,172.267,39.337,5.3,.02,172.269,61.778,5.83,.38,172.411,-24.464,5.77,.07,172.424,15.413,5.74,1.37,172.579,-3.003,4.77,1.53,172.621,18.41,5.54,1.06,172.63,43.173,5.94,.52,172.851,69.331,3.82,1.61,172.942,-59.442,5.07,1.03,172.953,-59.516,5.12,.43,173.068,-29.261,4.93,.54,173.083,-66.962,5.89,1.14,173.086,61.083,5.46,.52,173.198,-7.827,5.94,1.38,173.2,-40.436,5.64,1.58,173.226,-31.087,5.13,1.58,173.25,-31.858,3.54,.95,173.405,-40.587,5.39,.12,173.591,3.06,5.76,.48,173.623,-32.831,5.96,.81,173.677,16.797,5.95,-.16,173.69,-54.264,4.62,-.08,173.737,-49.136,5.5,1.04,173.77,54.785,5.63,1.03,173.805,-47.373,5.64,1.68,173.945,-63.02,3.11,-.04,173.982,-47.642,5.26,.26,174.012,69.323,5.19,.97,174.075,27.781,5.8,.25,174.093,-61.052,5.84,-.1,174.146,-33.57,5.71,1.02,174.171,-9.802,4.7,-.07,174.237,-.824,4.3,.98,174.252,-61.283,5.14,1.1,174.315,-75.897,5.64,.36,174.392,-47.747,5.46,1.23,174.452,-67.62,5.94,1.01,174.53,-61.827,5.15,-.04,174.586,43.625,5.56,.35,174.615,8.134,5.24,1.5,174.667,-13.202,5.48,.52,174.873,-65.398,5.01,.8,175.053,-34.745,4.7,-.07,175.177,-53.969,5.95,1.67,175.196,21.353,5.26,.98,175.224,-62.09,4.93,1.11,175.263,34.202,5.31,.72,175.333,-43.096,5.54,.04,175.393,31.746,5.73,.44,175.433,-32.499,5.2,1.48,175.618,66.745,5.32,1.27,175.863,-37.19,5.98,1.45,175.88,-62.489,5,.78,176.191,-18.351,4.71,.96,176.321,8.258,4.84,.17,176.402,-66.729,3.63,.16,176.433,-45.69,5.28,-.12,176.465,6.529,4.04,1.5,176.513,47.779,3.69,1.18,176.628,-61.178,4.11,.9,176.63,-40.5,4.89,.66,176.732,55.628,5.27,1.28,176.83,-57.697,5.42,1.66,176.979,8.246,5.31,.04,176.996,20.219,4.5,.55,177.061,-66.815,4.75,1.52,177.161,14.284,5.9,.3,177.188,-26.75,5.1,1.59,177.265,14.572,2.14,.09,177.421,-63.788,4.3,-.15,177.424,34.932,5.73,.47,177.486,-70.226,4.98,1.36,177.614,-62.649,5.68,.23,177.674,1.765,3.59,.52,177.759,-5.333,5.62,1.06,177.786,-45.173,4.47,1.28,177.923,-30.835,5.85,.55,177.963,-65.206,4.89,-.12,178.043,-56.988,5.56,.07,178.227,-33.908,4.29,-.1,178.458,53.695,2.41,.04,178.677,-25.714,5.26,.88,178.75,-63.279,5.89,.21,178.763,8.444,5.58,.94,178.917,-28.477,5.93,1.5,178.919,15.647,5.53,.12,178.993,56.599,5.83,1.1,179.004,-17.151,5.17,-.02,179.417,-62.449,5.59,-.15,179.563,-56.317,5.44,-.06,179.699,-64.34,5.59,.17,179.823,33.167,5.95,1.15,179.907,-78.222,4.88,-.05,179.987,3.655,5.36,-0,180.185,-10.446,5.54,.76,180.213,-19.659,5.28,-.19,180.218,6.614,4.65,.12,180.415,36.042,5.59,1.02,180.528,43.046,5.22,.28,180.657,-69.192,5.89,-.08,180.756,-63.313,4.32,.28,180.915,-42.434,5.15,.42,181.069,21.459,5.89,.25,181.08,-63.166,4.72,-.08,181.162,-68.329,5.34,-.01,181.194,-76.519,5.04,1.49,181.238,-60.968,5.95,1.69,181.302,8.733,4.12,.97,181.313,76.906,5.78,1.03,181.596,-65.71,5.95,.61,181.72,-64.614,4.14,.35,181.958,-75.367,5.17,1.28,182.022,-50.661,4.46,-.16,182.061,-48.693,5.34,-.01,182.09,-50.722,2.58,-.13,182.103,-24.729,4.02,.33,182.224,-44.326,5.75,.24,182.227,-41.232,5.51,-.1,182.422,1.898,5.95,1.12,182.514,5.807,5.72,.35,182.531,-22.62,3.02,1.33,182.75,81.71,6,1.62,182.766,-23.602,5.45,.06,182.913,-52.368,3.97,-.16,182.963,25.87,5.66,1.4,183.039,20.542,5.6,.96,183.05,77.616,5.14,.36,183.092,-62.951,5.91,.25,183.354,-38.929,5.77,-.14,183.358,10.262,5.85,.26,183.511,-45.724,5.31,1.4,183.748,-20.844,5.82,1.05,183.785,70.2,5.72,1.18,183.786,-58.749,2.79,-.19,183.857,57.033,3.32,.08,183.952,-17.542,2.58,-.11,184.001,14.899,5.09,.07,184.031,40.66,5.69,1.59,184.086,23.945,4.93,.96,184.126,33.062,4.99,1.14,184.373,53.191,5.8,1.33,184.377,28.937,5.71,.16,184.393,-67.961,4.06,1.6,184.587,-79.312,4.24,-.12,184.609,-64.003,4.06,-.17,184.668,-.787,5.9,.17,184.708,75.161,5.47,.05,184.749,-55.143,5.01,1.6,184.953,48.984,5.28,1.62,184.976,-.667,3.89,.03,185.045,-22.176,5.94,.82,185.082,26.619,5.52,1.09,185.087,3.313,4.97,1.17,185.14,-22.216,5.2,-.09,185.179,17.793,4.72,1.01,185.212,57.864,5.54,1.45,185.232,-13.566,5.14,1.05,185.34,-60.401,3.59,1.39,185.489,-56.374,5.91,1.53,185.531,-67.522,5.15,.2,185.55,-68.307,5.73,1.04,185.626,25.846,4.78,.52,185.706,-57.676,5.38,-.1,185.84,-24.841,5.66,1.15,185.898,-35.413,5.32,-.07,185.936,-38.911,5.79,-.06,186.006,51.562,4.76,.88,186.077,26.099,5.17,.08,186.263,56.778,5.82,1.62,186.299,-11.611,5.95,.04,186.341,-35.186,5.71,-.07,186.462,39.019,5.01,.95,186.6,27.268,4.92,.28,186.632,-51.451,4.82,-.14,186.65,-63.099,.77,-.24,186.715,-32.83,5.56,.01,186.734,28.268,4.35,1.13,186.747,26.826,4.98,.09,186.87,-58.992,5.38,1.54,186.896,55.713,5.68,1.58,187.01,-50.231,3.91,-.19,187.094,-39.041,5.45,-.07,187.228,25.913,5.29,-.06,187.363,24.109,5.47,.45,187.43,20.896,5.68,.09,187.466,-16.515,2.94,-.01,187.476,-56.525,5.78,1.57,187.489,58.406,5.37,.2,187.491,-41.736,6,1.51,187.528,69.201,5.01,1.62,187.573,-23.696,5.63,1.67,187.752,24.567,5.47,.06,187.792,-57.113,1.59,1.6,187.918,-59.424,5.49,.62,187.984,-63.506,5.96,.26,188.018,-16.196,4.3,.39,188.042,-73.001,5.88,1.08,188.117,-72.133,3.84,-.16,188.15,-13.859,5.74,.38,188.371,69.788,3.85,-.12,188.393,-12.83,5.58,.86,188.412,33.248,5.42,1.01,188.436,41.358,4.24,.59,188.445,-9.452,5.48,-.04,188.597,-23.397,2.65,.89,188.677,-44.673,5.76,.68,188.683,70.022,4.95,1.31,188.713,22.629,4.8,.01,188.782,18.377,5.03,1.15,188.784,21.881,5.86,1.24,188.94,-41.022,5.12,.22,189.004,-39.87,5.78,0,189.197,-5.832,5.88,.07,189.243,17.09,5.7,1.44,189.296,-69.136,2.69,-.18,189.426,-27.139,5.41,.33,189.426,-48.541,3.85,.05,189.593,1.855,5.68,1.59,189.686,-18.25,6,.31,189.764,-30.422,5.86,1.21,189.78,21.063,5.49,.98,189.811,-7.996,4.66,1.24,189.969,-39.987,4.63,-.08,190.316,-13.014,5.17,.43,190.346,-46.146,5.84,1.48,190.379,-48.96,2.2,-.02,190.415,-1.449,2.74,.37,190.471,10.236,4.88,.08,190.486,-59.686,4.91,-.04,190.488,6.807,5.57,0,190.648,-48.813,4.66,1.07,190.709,-63.059,5.27,.2,190.788,-56.176,5.99,-.07,190.909,-1.577,5.91,.85,191.002,-28.324,5.46,1.35,191.248,39.279,5.95,.56,191.283,45.44,5.42,2.99,191.404,7.673,5.22,.32,191.409,-60.981,4.69,1.05,191.57,-68.108,3.04,-.18,191.594,9.54,5.65,.99,191.595,-56.489,4.62,-.15,191.661,16.578,5.12,1.35,191.693,-33.316,5.87,1.33,191.829,62.781,5.88,.21,191.893,66.79,5.43,1.57,191.93,-59.689,1.25,-.24,192.109,-27.597,5.65,.95,192.164,60.32,5.83,.47,192.226,14.123,5.71,.02,192.278,83.418,5.92,.01,192.307,83.413,5.38,.03,192.323,27.552,5.76,.05,192.437,-71.986,5.55,1.15,192.545,37.517,5.87,.17,192.672,-33.999,4.9,-.03,192.741,-52.787,5.7,.13,192.825,-60.33,5.71,.34,192.925,27.541,4.93,.68,192.987,-39.68,5.99,-.1,193.267,-54.953,5.91,1.31,193.279,-48.943,4.33,1.34,193.324,21.245,4.89,.9,193.341,-60.328,5.75,.29,193.359,-40.179,4.25,.22,193.454,-60.376,5.89,.2,193.507,55.96,1.76,-.02,193.578,-11.649,6,.07,193.588,-9.539,4.77,1.59,193.648,-57.178,4.03,-.18,193.654,-57.169,5.08,-.09,193.663,-59.147,4.62,-.15,193.736,47.197,5.75,1.45,193.745,-85.123,5.45,.99,193.744,-44.152,5.89,.63,193.831,-42.916,5.46,1.67,193.869,65.439,5.23,.3,193.901,3.397,3.39,1.57,193.988,-56.836,5.34,.01,194.002,38.315,5.61,.34,194.007,38.318,2.89,-.12,194.073,54.099,5.84,.2,194.132,-72.185,5.93,1.11,194.268,-51.199,5.17,-.07,194.697,75.472,6,1.03,194.731,17.409,4.76,1.57,194.915,-3.812,5.79,.2,194.98,66.597,5.37,1.28,195.069,30.785,4.88,1.17,195.15,-3.369,5.99,1.12,195.182,56.366,4.93,.37,195.29,17.123,5.97,.97,195.544,10.959,2.85,.93,195.568,-71.549,3.61,1.19,195.772,-71.476,5.93,0,195.889,-49.527,4.83,.03,195.942,-20.584,5.58,.55,196.435,35.799,5.2,-.06,196.468,45.269,5.64,1.14,196.57,-48.463,4.71,-.15,196.589,21.153,6,.39,196.594,22.616,5.53,1.46,196.646,-41.588,5.59,1.05,196.726,-35.862,5.63,.05,196.728,-49.906,4.27,-.18,196.795,27.625,4.8,1.48,196.851,-59.861,5.98,.43,196.91,-53.46,5.7,-.06,196.974,-10.74,5.15,1.14,197.03,-65.306,5.44,-.03,197.135,-8.984,5.57,1.18,197.264,-23.118,4.94,1.05,197.302,10.023,5.79,1.02,197.439,-10.329,5.95,1.49,197.449,16.849,5.91,1.45,197.488,-5.539,4.38,-.01,197.497,17.529,4.32,.46,197.513,38.499,5.91,.29,197.787,-42.233,5.78,.52,197.847,-43.369,5.24,1.05,197.964,-69.942,5.92,.41,197.968,27.878,4.23,.57,198.015,-16.199,5.04,.46,198.013,-37.803,4.85,.69,198.073,-59.921,4.58,-.07,198.137,11.556,5.76,1.5,198.203,-66.227,5.91,.05,198.347,-50.7,5.9,-.01,198.429,40.153,4.94,1.06,198.545,-19.931,5.31,.86,198.55,-58.684,5.91,1.08,198.563,-59.103,4.9,.49,198.572,-78.448,5.84,1.04,198.63,11.332,5.64,1.51,198.68,-48.957,5.84,1.06,198.812,-67.895,4.79,-.08,198.883,40.855,5.77,.2,198.995,-19.943,5.21,1.01,199.194,9.424,5.19,.58,199.221,-31.506,5.1,.96,199.304,-66.783,4.86,1.48,199.308,-43.98,5.82,.19,199.315,13.676,5.33,1.3,199.386,40.573,4.72,.31,199.401,5.47,4.78,1.64,199.56,49.682,5.14,-.05,199.601,-18.311,4.74,.71,199.615,34.098,5.81,1.37,199.73,-23.172,2.99,.92,200.079,40.151,5.6,1.2,200.149,-36.712,2.75,.07,200.158,-52.748,5.47,-.12,200.201,-55.801,6,.24,200.24,-46.88,5.76,1.11,200.423,2.087,5.69,.04,200.54,5.155,5.89,.11,200.568,-52.183,5.81,.07,200.658,-60.988,4.52,-.14,200.755,-17.735,5.36,.99,200.829,-4.924,5.88,1.43,200.981,54.925,2.23,.06,201.002,-64.536,4.52,.82,201.138,-5.164,5.76,.41,201.278,23.854,5.75,.09,201.28,-74.888,5.04,1.11,201.298,-11.161,.98,-.23,201.306,54.988,3.99,.17,201.308,-64.485,5.32,.41,201.46,-70.627,5.65,-.02,201.532,-39.755,5.11,1.18,201.534,72.391,5.82,1.65,201.548,-1.192,5.97,.18,201.569,46.028,5.88,.98,201.68,-12.708,5.27,1.48,201.734,-41.498,5.69,1.48,201.737,78.644,5.74,.77,201.863,-15.974,4.76,1.1,202.107,13.779,4.97,.71,202.113,59.946,5.4,-.01,202.304,10.818,5.65,1.05,202.355,-51.165,5.04,.06,202.761,-39.407,3.9,1.19,202.991,-6.256,4.68,1.61,203.15,-28.693,5.69,.04,203.215,-15.363,5.52,1.23,203.242,-10.165,5.21,.96,203.53,55.348,5.6,-.01,203.533,3.659,4.92,.03,203.614,49.016,4.68,.13,203.668,-13.214,5.92,.02,203.673,-.596,3.38,.11,203.699,37.182,4.91,.4,203.88,-5.396,5.7,.95,204.202,-26.495,5.73,.22,204.246,24.613,5.72,1.59,204.275,-44.143,5.96,.94,204.296,71.242,5.5,1.22,204.302,-61.692,5.63,.49,204.348,-46.428,5.91,-.11,204.365,36.295,4.82,.24,204.675,-29.561,5.81,.43,204.704,-57.623,6,1.14,204.877,52.921,5.46,.11,204.894,10.746,5.57,.35,204.952,-40.052,5.61,1.3,204.972,-53.466,2.29,-.17,204.999,-49.95,5.74,1.5,205.045,-64.577,5.79,.4,205.169,19.956,5.73,.02,205.185,54.682,4.63,1.63,205.231,-85.786,5.56,.18,205.26,22.496,5.63,1.01,205.375,64.822,5.85,.07,205.403,-8.703,5.03,1.62,205.436,-54.559,4.99,-.06,205.505,-58.787,5.38,-.03,205.596,82.752,5.92,.99,205.663,78.064,5.91,1,205.681,34.989,5.98,.86,205.729,-41.401,5.96,1.02,205.734,-56.768,6,-.1,205.766,3.538,5.35,1.09,205.917,-42.068,5.96,-.07,206.124,-16.179,5.55,.81,206.404,-26.116,5.81,.02,206.422,-33.044,4.23,.39,206.485,-12.427,5.5,.9,206.556,41.089,5.88,.21,206.579,38.504,5.92,.95,206.649,54.433,5.68,-.04,206.664,-51.433,4.64,.95,206.68,25.702,5.97,.52,206.735,-36.252,5.15,-.01,206.749,38.543,5.51,1.04,206.816,17.457,4.5,.51,206.856,-17.86,5.41,1.62,206.865,-50.249,5.92,.28,206.885,49.313,1.85,-.1,206.911,-50.321,5.46,1.35,207.161,31.19,5.61,1.03,207.361,-34.451,4.19,1.52,207.369,15.798,4.05,1.52,207.376,-41.688,3.41,-.23,207.404,-42.474,3.47,-.17,207.429,21.264,4.92,1.43,207.44,61.489,5.97,.97,207.468,-18.134,4.96,1.06,207.603,5.497,6,.9,207.788,34.664,5.89,1.64,207.858,64.723,4.58,1.57,207.947,-46.899,5.77,-.15,207.948,-69.401,5.73,1.7,207.948,34.444,4.76,1.61,207.957,-32.994,4.32,-.15,208.02,-52.812,5.26,-.08,208.293,28.648,5.91,.2,208.302,-31.928,4.75,-.11,208.304,17.933,5.71,.84,208.387,-35.664,5.53,.44,208.43,-53.373,5.87,.01,208.463,53.729,5.7,-.03,208.488,-47.128,5.83,-.05,208.671,18.398,2.68,.58,208.676,-1.503,5.16,1.09,208.705,-67.652,5.74,1.49,208.801,-52.161,5.66,-.07,208.885,-47.288,2.55,-.18,208.912,-82.666,5.95,1.41,209.082,-46.593,5.82,1.14,209.116,1.051,5.9,.22,209.137,-54.705,6,.78,209.142,27.492,5.02,1.44,209.412,-63.687,4.71,1.07,209.568,-42.101,3.83,-.22,209.63,-24.972,5.2,-.09,209.662,21.696,5.76,-0,209.67,-44.804,3.87,-.21,209.823,-50.37,5.92,.96,210,-25.01,5.77,.48,210.219,-66.269,5.96,.35,210.335,8.895,5.98,.09,210.412,1.544,4.23,.12,210.431,-45.603,4.34,.6,210.595,-27.43,5.47,1.33,210.86,-56.213,5.93,1.21,210.956,-60.373,.61,-.23,211.097,64.376,3.67,-.05,211.333,-76.797,5.69,1.24,211.512,-41.18,4.36,-.2,211.593,-26.682,3.25,1.09,211.671,-36.37,2.06,1.01,211.678,-9.313,5.46,.35,211.982,43.855,5.13,1.49,212.072,49.458,5.26,1.64,212.212,77.547,4.8,1.37,212.396,-51.505,5.96,-.05,212.478,-53.439,4.74,.94,212.6,25.092,4.82,.54,212.71,-16.302,4.93,1.68,213.017,69.433,5.18,1.59,213.066,2.409,4.99,-.12,213.192,-27.261,5.07,1.13,213.224,-10.274,4.18,1.32,213.318,-53.666,5.53,1.44,213.371,51.79,4.53,.23,213.42,-.846,5.89,.49,213.522,12.959,5.53,.54,213.678,-41.837,5.61,.93,213.712,10.101,5.29,1.01,213.738,-57.086,5.03,-.07,213.85,-18.201,5.53,0,213.915,19.182,-.05,1.24,214.004,-6,4.07,.51,214.041,51.367,4.75,.24,214.096,46.088,4.18,.09,214.161,-66.588,5.72,-.1,214.369,15.263,5.84,1.68,214.499,35.51,4.8,1.06,214.558,-81.008,4.89,.24,214.659,-18.716,5.86,.01,214.754,-25.815,5.87,.52,214.778,-13.371,4.52,.13,214.818,13.004,5.41,.39,214.85,-37.003,5.93,.08,214.851,-46.058,3.55,-.18,214.885,-2.265,5.14,1.02,214.939,16.307,4.84,1.23,214.965,-61.273,5.22,.28,215.04,-43.059,5.55,.91,215.081,-56.386,4.3,.08,215.139,-37.885,4.05,-.03,215.177,-45.187,4.78,.31,215.582,-34.787,5.57,-.09,215.596,-80.109,5.06,-.11,215.655,-58.459,4.76,.8,215.759,-39.512,4.41,-.18,215.774,-27.754,4.78,1.3,215.845,8.447,4.86,.01,215.952,-53.176,5.99,1.1,216.004,8.244,5.94,.07,216.047,5.82,5.1,.12,216.203,-24.806,5.34,.96,216.276,-68.195,5.56,.43,216.299,51.851,4.04,.5,216.534,-45.221,4.56,-.15,216.545,-45.379,4.33,.43,216.614,19.227,5.4,.23,216.73,-83.668,4.31,1.3,216.78,-65.822,5.87,1.5,216.801,-46.134,5.83,.31,216.881,75.696,4.25,1.43,217.043,-29.492,4.97,-.07,217.051,-2.228,4.81,.69,217.158,49.845,5.58,.86,217.174,-6.901,5.42,1.49,217.46,.829,5.96,.16,217.536,-45.321,5.51,-.09,217.587,-49.519,5.38,.06,217.795,-38.87,5.99,1.06,217.819,-67.717,5.84,1.01,217.958,30.371,3.57,1.3,218.019,38.308,3.04,.19,218.084,26.677,6,.23,218.129,55.398,5.74,1.53,218.136,22.26,5.91,.39,218.154,-50.457,4.44,-.18,218.375,-52.679,5.86,1.08,218.385,-54.999,5.86,.48,218.665,49.368,5.74,1.56,218.67,29.745,4.47,.36,218.877,-42.158,2.33,-.16,218.881,-41.517,5.88,-.09,219.079,-46.245,5.55,1.49,219.184,-40.212,5.74,-.11,219.334,-46.133,5.39,.93,219.472,-49.426,4.05,-.15,219.553,43.642,5.74,1.48,219.558,18.298,5.9,1.1,219.563,54.023,5.83,.01,219.709,44.404,5.39,.03,219.896,-60.837,1.35,.9,219.902,-60.834,-.01,.71,220.177,13.534,5.93,.24,220.181,16.418,4.49,-0,220.256,-36.135,5.67,-.08,220.287,13.728,3.78,.04,220.411,8.162,4.86,.99,220.431,11.661,5.55,.94,220.482,-47.388,2.3,-.15,220.49,-37.794,4.01,-.16,220.627,-64.975,3.18,.26,220.765,-5.658,3.87,.39,220.806,-24.998,5.7,.01,220.856,26.528,4.8,1.67,220.914,-35.174,4.06,1.36,220.935,40.459,5.72,1.4,221.247,-35.192,4.92,.01,221.247,27.074,2.35,.97,221.31,16.964,4.6,.97,221.322,-62.876,5.36,.31,221.376,.717,5.68,-.02,221.5,-25.443,5.15,.32,221.525,15.132,5.78,1.33,221.528,-23.153,5.8,.98,221.562,1.893,3.73,-.01,221.621,-47.441,5.74,.07,221.755,-52.383,5.22,.98,221.771,-38.291,5.9,1.34,221.844,-25.624,5.61,-.04,221.937,-26.087,5.23,.94,221.965,-79.045,3.83,1.43,221.99,-26.646,5.76,-.01,222.159,-36.635,5.89,1.37,222.186,-66.594,5.91,-.11,222.328,46.116,5.76,.48,222.328,-24.252,5.68,1.27,222.329,-14.149,5.32,.07,222.422,48.721,5.68,.5,222.493,28.616,5.8,.05,222.566,23.912,5.86,.58,222.572,-27.96,4.42,1.37,222.585,82.512,5.63,.67,222.624,37.272,5.47,1.03,222.672,-15.997,5.15,.4,222.676,74.156,2.07,1.47,222.72,-16.042,2.75,.15,222.755,-2.299,4.93,.99,222.847,19.101,4.54,.72,222.86,59.294,5.48,1.37,222.91,-43.575,4.32,-.15,223.147,-63.81,5.91,.66,223.213,-37.803,5.02,-.15,223.307,-73.19,5.59,.82,223.349,19.153,6,.84,223.584,-24.642,5.27,1.34,223.595,-11.898,5.78,.98,223.658,-33.301,5.85,1.43,223.894,-60.114,5.18,1.16,223.936,-33.856,5.32,.05,224.055,14.446,5.9,-.03,224.072,-52.809,5.38,.14,224.096,49.628,5.63,.53,224.134,-47.879,5.62,-.04,224.183,-62.781,5.08,-.02,224.192,-11.41,5.48,1.49,224.296,-4.346,4.47,.32,224.299,16.388,5.72,.95,224.367,-21.416,5.72,1.02,224.388,-.168,5.51,1.13,224.396,65.933,4.63,1.59,224.471,-76.663,5.37,1.44,224.633,-43.134,2.68,-.18,224.664,-27.657,5.65,.26,224.723,-11.144,5.88,1.27,224.79,-42.104,3.13,-.21,224.846,4.568,5.91,1.61,224.904,39.265,5.64,.34,225.047,-77.161,5.92,1.05,225.243,-8.519,4.91,0,225.305,-38.058,5.88,1.25,225.333,-2.755,5.52,1.69,225.363,60.205,5.91,.11,225.454,-.14,5.71,1.51,225.462,-83.228,5.65,.96,225.487,40.391,3.49,.96,225.527,-28.061,5.83,.16,225.527,25.008,4.8,1.51,225.725,2.091,4.39,1.03,225.747,-32.643,5.45,-.13,225.775,35.206,5.52,1.02,225.947,47.654,4.83,.65,226.018,-25.282,3.25,1.67,226.111,26.948,4.52,1.24,226.196,-83.038,5.65,1.27,226.201,-64.031,5.16,.94,226.28,-47.051,3.91,-.14,226.33,-41.067,5.13,1.01,226.358,48.151,5.59,-.01,226.57,54.556,5.24,.96,226.638,-30.919,5.97,-.08,226.657,-16.257,5.19,1.59,226.825,24.869,4.93,.43,226.858,-49.089,5.77,.92,227.05,-40.584,5.75,-.11,227.099,26.301,5.67,1.24,227.148,25.109,5.82,1.23,227.163,-42.868,5.85,-.12,227.211,-45.28,4.07,-.16,227.375,-67.084,5.76,.68,227.53,-38.792,5.98,.87,227.578,-26.333,5.75,1.04,227.787,-84.788,5.88,-.03,227.817,-55.346,5.45,1.12,227.984,-48.738,3.88,-.03,227.99,-48.744,5.7,.14,228.018,18.976,5.9,1.41,228.055,-19.792,4.54,-.07,228.071,-52.099,3.41,.92,228.207,-44.5,4.83,-.18,228.472,-26.194,5.84,1.14,228.525,31.788,5.98,1.55,228.58,-70.079,5.75,3.27,228.621,29.164,5.28,.06,228.655,-31.519,4.91,.37,228.66,67.347,5.15,.55,228.797,4.939,5.32,1.09,228.876,33.315,3.46,.96,228.954,.372,5.62,.18,228.974,-48.074,5.96,.21,229.017,-41.491,5.15,.56,229.096,-22.399,5.52,1.36,229.153,-60.904,5.74,-.06,229.237,-60.957,5.04,-.08,229.252,-9.383,2.61,-.07,229.274,71.824,5.02,1.37,229.379,-58.801,4.07,.09,229.412,-63.611,4.85,1.26,229.458,-30.149,4.35,1.1,229.602,20.573,5.68,.97,229.609,-.461,5.88,1.51,229.633,-47.875,4.27,-.09,229.705,-60.496,5.43,-.09,229.727,-68.68,2.87,.01,229.735,-40.788,5.59,-.1,229.828,1.765,5.04,.54,230.022,51.959,5.65,.12,230.036,29.616,5.51,1.01,230.182,71.834,3,.06,230.258,.715,5.35,1.19,230.282,-5.825,5.54,1.05,230.343,-40.648,3.22,-.23,230.452,-36.261,3.57,1.53,230.452,32.934,5.38,-.05,230.451,-48.318,5.65,.64,230.535,-47.928,4.99,.52,230.655,62.047,5.99,-.03,230.656,39.581,5.56,1.63,230.66,63.341,5.72,1.31,230.67,-44.69,3.37,-.19,230.789,-36.858,4.54,-.15,230.794,-60.657,5.65,.49,230.801,30.288,4.99,.58,230.844,-59.321,4.48,.17,230.968,-12.37,5.72,1.04,231.049,-10.322,4.92,.45,231.123,37.377,4.31,.31,231.188,-39.71,5.36,-.09,231.232,58.966,3.29,1.17,231.334,-38.734,4.6,0,231.447,15.428,5.16,1.65,231.561,-68.309,5.89,1,231.572,34.336,5.46,1.41,231.826,-36.768,5.46,-.15,231.888,-64.531,5.71,1.65,231.957,29.106,3.66,.32,231.964,60.67,5.9,1.44,232.064,-16.716,5.64,1.54,232.159,1.842,5.15,.24,232.351,-46.733,5.26,1.73,232.668,-16.61,5.82,1.06,232.732,40.833,5.04,1.59,232.732,64.209,5.74,.98,232.854,77.349,5,1.54,232.878,-73.39,5.4,-.15,232.946,40.899,4.98,.09,233.153,-19.671,5.5,.2,233.23,-16.853,5.53,-.15,233.232,31.359,4.14,-.13,233.241,-1.186,5.5,1.09,233.507,-40.066,5.82,1.7,233.545,-10.065,4.61,1,233.611,-9.183,5.16,-.09,233.656,-28.047,5.13,1.31,233.672,26.715,2.22,.03,233.701,10.539,3.8,.27,233.785,-41.167,2.8,-.22,233.812,39.01,5.14,1.65,233.817,53.922,5.97,1.18,233.882,-14.79,3.91,1.01,233.972,-44.958,4.55,-.17,233.988,54.631,5.77,.05,234.05,-44.397,5.44,1.5,234.122,16.119,5.93,.35,234.123,10.01,5.26,.93,234.18,-66.317,4.11,1.16,234.256,-28.135,3.6,1.36,234.383,54.509,5.85,1.1,234.413,69.283,5.65,1.37,234.45,-23.142,5.79,1.07,234.457,40.353,5.25,.89,234.513,-42.567,4.34,1.41,234.568,46.798,5.76,.35,234.568,-21.016,5.82,1.08,234.642,50.423,5.84,.85,234.664,-29.778,3.66,-.18,234.706,-52.373,5.43,.01,234.727,-19.302,5.36,.88,234.844,36.636,4.64,-.1,234.942,-34.412,4.66,.96,234.986,-59.908,5.95,.51,235.07,-23.818,4.97,1.3,235.089,-73.447,5.64,-.04,235.246,16.025,6,.91,235.297,-44.661,4.64,.41,235.388,19.67,4.51,.06,235.448,12.848,5.34,.03,235.478,-76.082,5.95,-.03,235.478,18.464,5.8,.21,235.487,-19.679,4.75,1.57,235.66,-37.425,5.23,.99,235.671,-34.71,4.75,-.15,235.686,26.296,3.81,.02,235.712,52.361,5.48,-.04,235.82,-84.465,5.57,.12,235.997,32.516,5.57,1.08,236.008,2.515,5.86,.68,236.015,77.794,4.29,.04,236.018,-15.673,5.41,.24,236.067,6.426,2.63,1.17,236.094,-41.819,5.93,-.01,236.348,5.447,5.57,.04,236.524,-1.804,5.39,-.04,236.547,15.422,3.65,.07,236.611,7.353,4.42,.6,236.645,55.475,5.94,1.4,236.667,62.6,5.19,.06,236.684,-34.682,5.61,-.12,236.822,14.115,5.71,.09,236.908,55.377,5.85,.25,236.971,-65.442,5.54,.23,237.055,13.789,5.98,1.27,237.143,28.157,5.89,.61,237.185,18.142,4.09,1.62,237.237,-3.818,5.53,.12,237.399,26.068,4.59,.79,237.405,-3.43,3.54,-.04,237.49,-48.912,5.86,.07,237.529,-53.21,5.78,-.08,237.573,2.196,5.21,1.02,237.704,4.478,3.71,.15,237.74,-33.627,3.97,-.04,237.745,-25.751,4.63,-.07,237.778,-55.056,5.74,.02,237.808,35.657,4.79,1,237.815,-3.091,5.09,.14,237.816,20.978,4.74,1.53,237.881,-47.061,6,1.15,238.069,55.827,5.81,.97,238.169,42.452,4.6,.56,238.334,-20.167,5.04,-.01,238.403,-25.327,4.59,-.07,238.456,-16.729,4.13,1,238.475,-24.533,5.38,-.01,238.483,-23.978,5.41,-.03,238.644,20.311,5.45,1.59,238.658,43.139,5.35,1.65,238.665,-25.244,5.87,-.07,238.751,-19.383,5.95,-.01,238.786,-63.431,2.83,.32,238.873,-68.603,5.11,1.11,238.875,-26.266,5.63,.14,238.877,42.566,5.73,-.1,238.885,-60.178,5.78,.35,238.948,37.947,5.43,.35,239.025,-60.483,5.76,.09,239.113,15.662,3.85,.48,239.221,-29.214,3.87,-.2,239.223,-33.966,5.14,.13,239.226,-33.964,5.59,.07,239.311,14.415,5.54,1.14,239.339,-36.185,5.78,1.09,239.397,26.878,4.14,1.23,239.419,-20.983,5.84,.01,239.448,54.75,4.96,.27,239.547,-14.279,4.95,-.08,239.645,-24.831,5.43,-.09,239.713,-26.114,2.89,-.18,239.74,36.644,5.61,1.53,239.742,-65.038,5.74,-.07,239.876,-41.744,4.99,.99,240.031,-38.397,3.42,-.21,240.082,-16.533,5.47,.52,240.083,-22.622,2.29,-.12,240.198,-8.411,5.53,.04,240.213,4.427,5.82,1,240.261,33.303,5.39,.61,240.31,17.818,5.1,.99,240.361,29.851,4.98,-.05,240.472,58.565,4.01,.53,240.523,52.916,5.93,1.5,240.574,22.805,4.82,.07,240.7,46.037,4.72,-.09,240.804,-49.23,4.65,.9,240.831,36.632,5.79,.59,240.836,-25.865,4.96,1.23,240.851,-38.602,4.9,-.15,240.881,76.794,5.73,.05,240.884,-57.775,4.63,.25,240.893,-32.001,6,.47,241.09,-11.374,4.16,.46,241.153,-37.863,5.91,.41,241.359,-19.805,2.56,-.07,241.361,-19.802,4.9,-.02,241.483,-72.401,5.7,1.17,241.527,-23.606,5.9,-.07,241.582,67.81,5.44,-.02,241.623,-45.173,4.73,.23,241.648,-36.802,4.22,-.18,241.702,-20.669,3.93,-.05,241.818,-36.756,5.72,.3,241.851,-20.869,4.31,.83,241.902,-12.745,5.75,.02,241.906,9.892,5.63,.2,242.019,17.047,5,.93,242.032,-26.327,5.35,1.64,242.117,8.534,5.69,1.57,242.182,-23.685,5.86,.02,242.192,44.935,4.23,-.04,242.243,36.491,4.73,1.01,242.245,3.454,5.93,1.47,242.297,6.379,5.93,.99,242.327,-57.934,5.57,-.02,242.46,-3.467,5.39,1.45,242.469,-33.546,5.5,-.07,242.706,75.878,5.48,-.09,242.759,-29.416,5.09,1.13,242.824,-41.12,5.86,.27,242.909,23.495,5.74,1.52,242.948,42.375,5.89,1.46,242.95,36.425,5.62,1.35,242.999,-19.461,4,.08,243,-10.064,4.93,.09,243.031,-8.548,5.43,.12,243.067,-28.417,5.67,.01,243.076,-27.926,4.58,-.17,243.314,5.021,5.46,1.47,243.345,-55.541,5.78,.36,243.37,-54.63,4.95,1.02,243.462,-11.838,5.24,1.39,243.586,-3.694,2.73,1.58,243.593,-33.011,5.91,1.02,243.67,33.859,5.23,.6,243.814,-47.372,5.13,-.11,243.859,-63.686,3.86,1.1,243.869,18.808,5.72,1.13,243.905,-8.369,5.49,.65,243.957,-57.912,5.61,.14,244.18,-53.811,5.45,1.7,244.187,29.15,5.8,.06,244.254,-50.068,4.97,.79,244.273,-67.941,5.95,.16,244.314,59.755,5.37,1.55,244.376,75.755,4.95,.39,244.575,-28.614,4.8,.01,244.58,-4.692,3.23,.97,244.752,-14.873,5.97,1.48,244.797,49.038,5.93,1.37,244.823,-42.674,5.44,.1,244.886,-30.907,5.53,.47,244.935,46.313,3.91,-.15,244.96,-50.156,4.01,1.08,244.98,39.709,5.48,.41,245.087,-78.696,4.68,1.68,245.105,-55.14,5.76,.97,245.112,-78.668,5.27,1.41,245.159,-24.169,4.55,.76,245.297,-25.593,2.9,.3,245.453,69.109,5.26,1.11,245.48,19.153,3.74,.3,245.518,1.029,4.82,.34,245.524,30.892,4.86,.97,245.589,33.799,5.2,1.63,245.617,-49.572,5.32,-.05,245.621,-43.912,5.89,1.12,245.622,33.703,5.4,1.52,245.947,61.697,5.67,.96,245.998,61.514,2.73,.91,246.005,-39.193,5.37,.62,246.026,-20.037,4.48,1,246.045,6.948,5.83,.02,246.106,55.205,5.75,0,246.132,-37.566,5.42,-.1,246.166,-29.705,5.4,.62,246.351,37.394,5.53,.17,246.354,14.033,4.57,0,246.396,-23.447,4.57,.23,246.43,78.964,5.55,.25,246.756,-18.456,4.22,.22,246.796,-47.555,4.46,-.07,246.931,-7.598,5.24,1.72,246.951,-8.372,4.62,.18,246.989,-64.058,5.28,.38,246.996,68.768,4.94,-.05,247.06,-37.18,5.79,1.1,247.063,-58.6,5.67,.01,247.117,-70.084,4.9,.56,247.142,.665,5.41,1.46,247.161,41.882,4.83,1.29,247.352,-26.432,1.06,1.86,247.426,-46.243,5.35,.49,247.445,-14.551,5.66,.82,247.552,-25.115,4.79,-.12,247.555,21.49,2.78,.95,247.64,20.479,5.24,1.27,247.706,-61.633,5.19,1.24,247.728,1.984,3.82,.02,247.785,-16.613,4.29,.92,247.806,22.195,5.76,1.6,247.846,-34.704,4.24,-.17,247.924,-41.817,5.31,.3,247.947,45.598,5.61,.12,248.034,-21.466,4.45,.13,248.107,60.823,5.92,.04,248.149,5.521,5.63,-.04,248.151,11.488,4.84,1.5,248.363,-78.897,3.86,.92,248.521,-44.045,4.86,.04,248.526,42.437,4.2,-.01,248.581,-70.988,5.5,1.24,248.937,-65.495,5.5,.95,248.971,-28.216,2.82,-.21,249.047,46.613,5.83,1.04,249.048,52.9,5.53,-.06,249.057,52.924,5.07,-.03,249.089,-2.325,5.77,.83,249.094,-35.255,4.18,1.53,249.094,-42.859,5.46,.34,249.29,-10.567,2.54,.04,249.502,56.016,5.28,1.05,249.609,-43.398,5.83,-.05,249.687,48.928,4.86,1.56,249.772,-37.217,5.93,-.04,250.161,4.22,5.77,-0,250.23,64.589,4.84,1.21,250.322,31.603,2.81,.65,250.335,-48.763,5.57,.17,250.346,-68.296,5.89,-.08,250.393,-17.742,4.91,1.09,250.403,26.917,5.92,.4,250.418,-49.652,5.62,-.04,250.427,1.181,5.74,.34,250.439,-33.146,5.84,.65,250.474,-19.924,5.55,.44,250.724,38.922,3.48,.92,250.769,-77.517,4.23,1.06,250.776,77.514,5.99,.43,251.166,-53.152,5.96,1.23,251.178,-40.84,5.64,-.09,251.251,-28.51,5.99,.1,251.324,56.782,4.84,.38,251.344,15.745,5.6,1.64,251.458,8.583,5.15,1.53,251.493,82.037,4.21,.9,251.588,-58.504,5.74,-.1,251.667,-67.11,5.1,-.08,251.7,-39.377,5.48,.97,251.832,-58.341,5.55,-.1,251.832,42.239,5.86,1.5,251.943,5.247,5.22,-0,252.166,-69.028,1.91,1.45,252.309,45.983,4.82,.09,252.394,13.261,5.91,.01,252.447,-59.041,3.77,1.56,252.459,-10.783,4.64,.48,252.541,-34.293,2.29,1.14,252.581,7.248,5.48,.11,252.662,29.806,5.73,1.63,252.854,1.216,5.51,.06,252.891,-41.23,5.23,.05,252.939,24.656,5.03,1.25,252.968,-38.047,3,-.2,253.084,-38.017,3.56,-.21,253.242,31.702,5.34,.32,253.323,47.417,5.99,1.32,253.355,-20.416,5.86,.69,253.427,-43.051,5.95,1.64,253.499,-42.362,4.7,.44,253.501,-57.91,5.91,1.59,253.502,10.165,4.39,-.09,253.508,-41.806,5.46,.18,253.612,-42.479,5.84,.63,253.646,-42.361,3.62,1.39,253.649,-6.154,5.23,1.1,253.73,20.959,5.39,.97,253.744,-41.151,5.78,.13,253.842,18.433,5.35,1.41,253.853,-63.27,5.99,.06,254.007,65.135,4.88,.48,254.12,-52.284,5.94,-.07,254.2,-23.15,5.57,-.02,254.297,-33.26,5.48,1.61,254.417,9.375,3.19,1.16,254.575,-50.641,5.53,.02,254.655,-55.99,3.12,1.55,254.892,-69.268,5.79,-.1,254.896,-53.16,4.06,1.45,254.99,-25.092,5.88,1.61,255.026,-54.597,5.64,.19,255.04,-24.989,5.74,.41,255.072,30.926,3.92,-.02,255.112,-48.648,5.98,.88,255.154,-35.934,5.95,1.16,255.242,22.632,5.69,1.33,255.265,-4.223,4.82,1.48,255.401,33.568,5.27,.03,255.469,-32.144,5.03,-.1,255.578,25.506,5.76,1.02,255.783,14.092,4.97,1.6,255.786,-53.237,5.27,.5,255.914,13.605,5.91,.01,255.962,-38.153,5.91,.41,256.103,-57.712,5.73,-.1,256.206,-34.123,4.83,.26,256.32,.703,6,.58,256.334,54.47,4.91,.47,256.344,12.741,4.89,.12,256.384,-.892,5.63,.1,256.575,22.084,5.56,1.3,256.584,-37.228,5.98,.08,257.009,35.935,5.41,.31,257.062,-17.609,5.98,1.01,257.197,65.715,3.17,-.12,257.198,-30.404,5.93,.28,257.389,40.777,5.07,1.27,257.45,-10.523,5.43,.47,257.594,-15.725,2.43,.06,257.676,-44.558,5.06,.87,257.911,-48.873,5.94,1.79,258.038,-43.239,3.32,.44,258.067,-39.507,5.66,.04,258.116,10.585,5.32,1.59,258.136,62.874,5.54,.22,258.244,-32.438,5.95,.07,258.325,-67.197,5.87,1.07,258.662,14.39,2.78,1.16,258.758,24.839,3.12,.08,258.762,36.809,3.16,1.44,258.83,-33.548,5.6,-.06,258.834,-14.584,5.98,1.1,258.837,-26.603,4.33,.85,258.9,-38.594,5.95,.58,258.923,23.743,5.99,1.33,259.132,1.21,5.89,.02,259.153,-.445,4.72,1.12,259.265,-32.663,5.53,.51,259.332,33.1,4.8,-.17,259.418,37.291,4.64,.04,259.503,-24.287,5.14,1.05,259.521,17.318,6,.01,259.597,38.811,5.97,1.01,259.654,10.864,5.03,1.54,259.699,-44.13,5.76,-.05,259.702,28.823,5.68,.98,259.738,-34.99,5.91,1.08,259.766,-46.636,5.47,.76,259.802,-59.695,5.93,1.39,259.905,80.136,5.74,1.5,260.041,25.538,5.36,.06,260.079,18.057,5.01,1.65,260.088,46.241,5.51,1.59,260.165,32.468,5.38,.62,260.207,-12.847,4.32,.04,260.226,24.499,5.13,0,260.252,-21.113,4.39,.39,260.432,39.975,5.55,.67,260.439,53.42,5.69,1.46,260.498,-67.771,4.76,1.19,260.502,-25,3.27,-.19,260.524,-70.123,5.39,-.04,260.728,-37.221,5.91,1.07,260.73,-58.01,5.86,1.07,260.78,-56.526,5.76,.99,260.817,-47.468,5.21,-.1,260.84,-28.143,5.3,1.55,260.921,37.146,4.15,-.01,260.99,8.853,5.77,1.25,261.005,-62.864,5.69,-.15,261.027,22.96,5.7,.23,261.055,-44.163,5.1,-.05,261.078,-60.674,5.76,-.07,261.131,16.301,5.75,.07,261.175,-21.442,5.82,.94,261.325,-55.53,2.84,1.48,261.349,-56.378,3.31,-.15,261.422,60.048,5.65,.02,261.5,-50.633,5.19,1.05,261.593,-24.175,4.16,.28,261.629,4.14,4.34,1.48,261.658,-5.087,4.53,.39,261.684,48.26,5.83,.12,261.692,34.696,5.94,-.02,261.705,20.081,5.52,-.12,261.717,-45.843,5.28,-.06,261.802,-50.63,5.9,.06,261.839,-29.867,4.28,.4,261.906,-29.725,5.98,.01,261.99,-52.297,5.72,1.17,262.162,-55.17,5.93,1.11,262.207,.331,5.41,.24,262.234,-36.778,5.98,1.11,262.599,-1.063,5.31,.71,262.608,52.301,2.79,.95,262.685,26.111,4.41,1.43,262.691,-37.296,2.7,-.18,262.698,86.968,5.78,.24,262.731,31.158,5.63,.96,262.775,-60.684,3.6,-.1,262.839,2.724,5.57,.84,262.847,-56.921,5.99,-.04,262.854,-23.963,4.78,.02,262.864,-80.859,5.83,1.62,262.957,28.407,5.66,-0,262.96,-49.876,2.84,-.14,262.991,68.135,5.07,1.08,263.044,55.184,4.89,.25,263.054,86.587,4.35,.02,263.067,55.173,4.86,.28,263.28,41.243,5.72,1.09,263.281,-41.173,5.84,.04,263.345,19.257,5.65,.51,263.374,-5.745,5.61,.19,263.402,-37.104,1.62,-.23,263.414,16.318,5.68,1,263.653,9.587,5.8,.04,263.677,-32.582,5.69,.04,263.693,-11.242,5.54,.01,263.734,12.56,2.08,.15,263.748,61.875,5.23,.6,263.915,-46.506,4.56,-.02,264.137,-38.635,4.26,1.07,264.157,48.586,5.35,1.14,264.238,68.758,4.77,.43,264.287,72.456,5.87,1.02,264.33,-42.998,1.86,.41,264.364,-50.06,5.89,1.11,264.38,24.31,5.76,.11,264.397,-15.399,3.54,.26,264.401,-15.571,5.94,.36,264.461,-8.119,4.58,.13,264.523,-54.5,5.25,.2,264.54,-10.926,5.74,1.23,264.866,46.006,3.82,-.18,265.099,-49.416,4.76,.41,265.318,-46.922,5.78,-0,265.341,51.818,6,1.07,265.354,-12.875,4.24,.09,265.385,6.313,5.97,1.27,265.485,72.149,4.57,.43,265.492,72.157,5.81,.53,265.494,15.952,5.54,.39,265.618,24.564,5.56,1.44,265.622,-39.03,2.39,-.17,265.713,-36.946,5.53,1.55,265.84,24.328,5.73,.68,265.858,-21.683,4.86,.47,265.868,4.567,2.76,1.17,265.997,53.802,5.75,.02,266.036,-51.834,5.12,.69,266.175,-42.729,5.87,.16,266.233,-57.545,5.97,.91,266.433,-64.724,3.61,1.16,266.615,27.721,3.42,.75,266.784,17.697,5.61,.04,266.89,-27.831,4.53,.6,266.896,-40.127,2.99,.51,266.903,-14.726,5.93,.01,266.973,2.707,3.75,.04,267.103,20.565,5.69,.94,267.205,25.623,5.09,1.14,267.268,50.781,5.02,.04,267.294,-31.703,4.79,-.03,267.363,76.963,5.02,.52,267.464,-37.043,3.19,1.19,267.546,-40.09,4.78,.26,267.595,29.322,5.51,1.07,267.618,-53.612,5.68,-.1,267.886,-40.773,5.94,1.57,267.898,-60.164,5.78,1.01,268.057,-34.799,5.88,-.11,268.082,-34.417,5.84,1.13,268.148,1.305,5.91,1.57,268.309,6.101,5.77,.42,268.325,40.008,5.17,1.17,268.348,-34.895,5.58,1.1,268.382,56.873,3.73,1.18,268.478,-34.753,6,-.06,268.796,72.005,5.43,.34,268.855,26.05,5.47,.34,268.962,22.464,5.62,1.25,269.063,37.251,3.86,1.35,269.077,.67,5.82,.06,269.079,-15.812,5.93,.02,269.151,51.489,2.24,1.52,269.174,-28.065,5.76,.21,269.198,-44.342,4.85,1.18,269.199,-4.082,5.44,1.16,269.268,.067,5.95,.11,269.441,29.248,3.7,.94,269.449,-41.716,4.88,1.62,269.626,30.189,4.41,.38,269.663,-28.759,5.99,-.08,269.732,-36.858,5.74,.92,269.757,-9.774,3.32,.99,269.772,-30.253,5,1.65,269.903,-4.821,5.86,1.56,269.948,-23.816,4.74,-.03,269.984,45.501,5.69,1.56,270.014,16.751,4.67,1.25,270.038,80.004,5.74,.52,270.066,4.369,4.79,-.1,270.121,-3.69,4.62,.39,270.161,2.932,3.93,.03,270.377,21.596,4.26,.41,270.438,1.305,4.42,.05,270.477,-22.78,5.72,-.03,270.596,20.834,5.25,-.1,270.713,-24.282,5.37,.49,270.77,-8.18,4.77,.41,270.969,-24.361,5.89,.03,271.21,-35.901,5.98,1.16,271.255,-29.58,4.66,.77,271.364,2.5,4.03,.86,271.452,-30.424,2.98,.98,271.457,32.231,5.72,1.18,271.508,22.219,4.96,1.66,271.531,-8.324,5.84,.18,271.563,-4.751,5.74,.97,271.599,-36.02,5.94,.61,271.658,-50.092,3.65,-.1,271.708,-43.425,4.92,.26,271.756,30.562,5.05,.53,271.827,8.734,4.64,.95,271.837,9.564,3.71,.16,271.87,43.462,5,.91,271.886,28.762,3.84,-.02,271.951,-17.154,5.52,1.13,271.956,26.097,5.79,.13,271.957,26.101,5.83,.16,272.009,36.401,5.49,1.16,272.021,-28.457,4.55,.94,272.145,-63.669,4.33,.23,272.19,20.815,4.37,-.16,272.22,20.045,5.1,.18,272.391,3.993,5.71,.36,272.475,3.12,5.67,.49,272.496,36.466,5.57,.92,272.524,-30.729,5.53,.98,272.609,-62.002,5.47,.59,272.632,54.287,5.97,.94,272.668,3.324,5.5,1.2,272.773,-41.359,5.86,.29,272.807,-45.954,4.52,1.01,272.816,-75.891,5.86,1.25,272.931,-23.701,4.96,1.05,272.938,33.447,5.98,.04,272.976,31.405,4.96,1.64,273.142,-73.672,5.86,.46,273.303,-41.336,5.47,-.15,273.441,-21.059,3.84,.2,273.474,64.397,4.99,.44,273.566,-21.713,5.49,1.53,273.804,-20.728,5.29,.01,273.804,-20.388,5.96,-.02,273.821,68.756,5.96,1.05,273.912,42.159,5.56,-.11,273.919,-63.055,5.58,.94,273.973,-44.206,5.45,.96,274.221,-3.007,5.99,.89,274.281,-56.023,5.36,-.05,274.298,-17.374,5.81,1.57,274.407,-36.762,3.1,1.58,274.513,-27.043,4.66,1.63,274.79,7.26,5.41,1.08,274.794,24.446,5.3,1.51,274.966,36.065,4.33,1.16,275.037,-15.832,5.39,1.47,275.075,21.961,4.92,1.59,275.189,71.338,4.22,-.09,275.217,3.377,4.85,.91,275.237,29.859,5.61,.23,275.249,-29.828,2.72,1.38,275.254,28.87,5.12,.21,275.264,72.733,3.55,.49,275.327,-2.899,3.23,.94,275.346,-18.86,5.76,.67,275.386,49.122,5.02,1.62,275.536,23.285,5.41,1.63,275.577,-38.657,5.09,1.5,275.647,12.03,5.99,.06,275.704,17.827,5.25,1.25,275.721,-36.67,5.33,-.12,275.801,-12.015,5.71,.01,275.807,-61.494,4.35,1.46,275.87,-36.238,5.52,1.01,275.902,-75.044,5.47,.04,275.915,-8.934,4.66,.93,275.924,21.77,3.85,1.17,275.978,58.801,4.98,.08,276.043,-34.385,1.79,-.03,276.057,39.507,5.11,.05,276.076,-44.11,5.24,-.16,276.256,-30.757,5.58,1.14,276.338,-20.542,4.81,1.31,276.412,8.032,5.64,.88,276.495,29.829,5.81,.07,276.496,65.564,4.82,1.18,276.725,-48.117,5.44,.85,276.743,-45.968,3.49,-.18,276.802,.196,5.2,.49,276.956,-29.817,5.9,.52,276.993,-25.422,2.82,1.02,276.995,6.194,5.71,-.03,277.113,-38.996,5.63,.14,277.208,-49.071,4.1,.99,277.299,-14.566,4.67,.08,277.333,-80.233,5.95,1.17,277.399,23.866,5.87,-.1,277.421,-1.985,5.38,.96,277.437,77.547,5.65,1.19,277.483,-47.221,5.69,1.26,277.486,-57.523,5.74,.99,277.549,-18.729,5.63,1.06,277.769,16.929,5.76,.05,277.77,-32.989,5.37,.18,277.843,-62.278,4.63,-.12,277.857,-10.796,5.77,.38,277.86,-18.403,5.12,.02,277.939,-45.915,4.92,-.1,277.984,-43.507,5.71,1.32,277.988,-1.003,5.93,.17,278.008,-45.757,5.07,-.13,278.089,-39.704,5.16,.08,278.144,57.046,4.77,.61,278.18,-14.866,5.47,2,278.192,23.617,5.88,1.49,278.208,30.554,5.47,-.08,278.231,-73.966,5.88,.99,278.346,-38.726,5.67,-.06,278.376,-42.312,4.62,.99,278.413,-14.854,5.74,.04,278.473,-24.032,5.49,1.79,278.486,52.353,5.38,1.09,278.491,-33.017,5.28,-.12,278.76,-10.977,5.12,.93,278.802,-8.244,3.85,1.32,278.803,18.203,5.79,.01,278.877,23.605,5.62,1.01,279.116,9.123,5.38,.39,279.156,33.469,5.41,-.1,279.163,6.672,5.43,.39,279.235,38.784,.03,-0,279.39,62.527,5.74,-.04,279.4,-.309,5.76,.07,279.477,-21.398,5.93,.19,279.628,-23.505,5.78,-.02,279.722,-21.052,5.85,.67,279.81,-47.91,5.84,.23,279.897,-43.186,5.42,1.65,279.97,52.196,6,-.07,280.002,-7.791,5.82,1.54,280.568,-9.053,4.7,.36,280.658,55.539,5.03,-.07,280.759,-71.428,4.01,1.13,280.88,-8.275,4.88,1.11,280.906,-64.551,5.76,.97,280.946,-38.323,5.11,.07,280.965,31.927,5.68,.36,281.081,-35.642,4.86,-.17,281.085,39.67,4.67,.17,281.095,39.613,4.59,.18,281.193,37.605,4.34,.19,281.201,37.595,5.73,.28,281.207,-25.011,5.82,.03,281.208,2.06,5.02,-.06,281.238,-39.686,5.4,.85,281.362,-64.871,4.78,.2,281.368,5.5,5.82,.04,281.414,-26.991,3.17,-.11,281.416,20.546,4.19,.48,281.445,74.086,5.25,.95,281.519,26.662,4.83,1.2,281.586,-22.392,5.37,1.59,281.593,75.434,5.37,.05,281.619,-.962,5.89,.13,281.68,52.988,5.91,-.1,281.68,-10.125,5.69,.58,281.755,18.181,4.34,.15,281.794,-4.748,4.22,1.09,281.871,-5.705,5.38,1.28,281.936,-40.406,5.2,.78,282.158,-65.078,5.71,.27,282.21,-43.68,5.46,.13,282.222,19.329,5.89,.02,282.364,-45.81,5.8,.89,282.396,-43.434,5.6,-.08,282.417,-20.325,5.22,1.4,282.421,-5.913,5.99,1.57,282.441,32.813,5.93,-.15,282.471,32.551,5.22,.1,282.52,33.363,3.52,0,282.744,-9.774,5.82,.59,282.8,59.388,4.63,1.19,282.896,52.975,5.51,.84,283.054,-62.188,4.22,-.15,283.068,21.425,5.43,-.07,283.113,-46.595,5.51,1.64,283.165,-52.107,5.18,.96,283.306,50.708,4.92,.9,283.432,36.972,5.58,-.14,283.5,-21.36,5.68,1.21,283.542,-22.745,4.86,1.41,283.555,27.91,5.64,1.36,283.599,71.297,4.82,1.15,283.626,36.899,4.22,1.57,283.68,-15.603,5.08,.14,283.687,22.645,4.57,.78,283.696,48.859,5.84,.45,283.696,-87.606,5.29,1.3,283.717,41.603,5.46,1.03,283.719,33.969,5.99,.92,283.78,-22.671,5,1.35,283.816,-26.297,2.05,-.13,283.834,43.946,4.08,1.4,283.864,6.615,5.58,1.04,283.879,-16.377,5.56,.45,284.003,-23.174,5.91,-.02,284.025,18.105,5.69,1.09,284.055,4.204,4.62,.16,284.061,4.202,4.98,.2,284.071,-42.711,5.35,1,284.107,65.258,5.62,.94,284.169,-37.343,5.36,-.15,284.188,57.815,5.67,1.16,284.238,-67.234,4.4,.53,284.257,32.901,5.2,.59,284.265,-5.846,4.83,1.06,284.319,2.535,5.56,0,284.335,-20.656,5.02,.14,284.433,-21.107,3.52,1.15,284.508,38.266,5.89,-.09,284.561,17.361,5.33,.73,284.616,-52.939,4.85,-.05,284.652,-60.2,5.14,1.35,284.681,-37.107,4.83,.4,284.695,13.907,5.91,.25,284.736,32.69,3.25,-.05,284.774,13.622,5.27,.57,284.849,-12.841,5.51,-.04,284.906,15.068,4.02,1.08,284.94,26.23,5.26,1.23,285.003,32.145,4.94,1.47,285.015,-66.654,5.98,.98,285.057,50.533,5.39,-.18,285.181,55.658,5.51,.86,285.322,26.291,5.69,-.09,285.36,46.935,5,.19,285.42,-5.739,4.02,1.08,285.615,-24.847,5.63,1.23,285.653,-29.88,2.6,.06,285.727,-3.699,5.4,-.01,285.766,-19.246,5.96,1.16,285.779,-42.095,4.74,-.03,285.824,-38.253,5.73,.33,285.874,-68.755,5.89,.55,285.884,1.819,5.82,.18,285.99,-51.019,5.93,1.24,286.104,-31.047,5.49,.03,286.171,-21.741,3.76,1.01,286.23,53.397,5.4,-.01,286.24,-4.031,5.4,1.12,286.241,31.744,5.63,1.55,286.353,13.864,2.99,.01,286.422,-15.66,5.93,-.01,286.562,-4.883,3.43,-.1,286.583,-52.341,5.17,.53,286.605,-37.063,4.23,.52,286.657,28.629,5.53,.3,286.66,24.251,5.78,.1,286.717,-16.229,6,-.03,286.732,-48.299,5.95,-.02,286.735,-27.67,3.32,1.17,286.744,11.071,5.07,-.06,286.826,36.1,5.25,-.11,286.857,32.502,5.2,.37,287.07,-19.29,5.56,-.09,287.087,-40.497,4.57,1.07,287.108,52.426,5.88,1.09,287.25,6.073,5.23,.35,287.291,76.561,5.11,.31,287.368,-37.904,4.11,.04,287.441,-21.024,2.88,.38,287.47,-68.424,5.31,.9,287.49,-41.892,5.86,-.08,287.507,-39.341,4.1,1.16,287.919,56.859,5.13,1.01,287.942,31.284,5.93,-.06,288.021,49.856,5.85,.67,288.139,67.662,3.07,.99,288.17,-7.939,5.35,.09,288.307,-25.907,5.79,1.39,288.315,-12.283,5.51,1.44,288.428,2.294,5.14,-.07,288.44,39.146,4.43,-.15,288.48,57.705,5,1.16,288.665,-45.194,5.91,.9,288.822,21.232,5.65,.12,288.834,15.084,5.58,1.07,288.854,30.526,5.88,1.67,288.885,-25.257,4.86,.57,288.888,73.356,4.45,1.26,289.054,21.39,4.76,-.06,289.091,-45.466,5.38,1.35,289.092,38.134,4.35,1.26,289.112,14.545,5.65,-.02,289.129,4.835,5.59,.1,289.276,53.368,3.8,.95,289.301,-66.661,5.52,.17,289.409,-18.953,4.88,1.01,289.432,23.026,5.46,.02,289.454,11.595,5.28,.2,289.635,1.085,5.1,1.14,289.914,12.375,5.53,.27,289.917,-35.422,5.59,-.12,290.067,57.645,5.91,1.63,290.137,-5.416,4.98,.94,290.149,-.892,5.46,-.04,290.159,-22.402,5.59,.28,290.167,65.715,4.6,.03,290.418,-17.847,3.92,.23,290.432,-15.955,4.52,.08,290.462,-18.308,5.84,1.06,290.59,-.252,5.81,1.09,290.66,-44.459,3.96,-.09,290.712,26.262,5.22,-.12,290.713,-54.424,5.03,.02,290.805,-44.8,4.27,.35,290.972,-40.616,3.96,-.1,290.985,43.388,5.85,.92,291.032,29.621,4.99,-.12,291.243,11.944,5.17,.76,291.267,-29.309,5.91,1.28,291.319,-24.509,5.02,.23,291.34,-13.897,5.72,1.37,291.369,19.798,5.14,1,291.375,3.115,3.36,.32,291.374,-23.962,5.45,1.44,291.538,36.318,5.17,-.12,291.546,-15.053,5.71,.01,291.555,20.098,5.6,-.01,291.58,-21.777,5.57,1.23,291.601,13.024,5.76,.46,291.62,19.892,5.84,1.56,291.63,.339,4.64,.58,291.735,-29.743,5.66,-.01,291.858,52.32,5.73,-0,291.951,-54.325,5.7,1.41,292.087,2.93,5.84,-0,292.176,24.665,4.44,1.5,292.238,24.769,5.82,1.02,292.254,1.95,5.79,.09,292.342,14.596,5.57,1.05,292.349,-43.445,5.7,.21,292.427,51.73,3.76,.15,292.467,-26.986,5.46,1.12,292.666,-2.789,5.03,1.77,292.68,27.96,3.05,1.09,292.689,27.965,5.12,-.1,292.796,-68.434,5.98,1.64,292.831,50.307,5.55,1.27,292.84,26.617,5.89,.92,292.943,34.453,4.74,-.15,293.09,69.661,4.67,.79,293.224,-53.186,5.76,.3,293.34,-45.272,5.59,-.02,293.423,49.262,6,1.54,293.522,7.379,4.45,1.18,293.535,-40.035,5.89,.1,293.582,51.237,5.71,.47,293.645,19.773,5,-.09,293.672,42.413,5.34,.06,293.712,29.463,5.39,.58,293.78,-10.56,5.12,1.12,293.804,-48.099,4.88,1.1,294.007,-24.719,5.64,.18,294.111,50.221,4.49,.4,294.158,44.695,5.17,.93,294.177,-24.884,4.59,-.07,294.18,-1.287,4.36,-.08,294.219,11.273,5.98,.88,294.223,-7.027,4.93,-.05,294.264,-18.231,5.66,1.24,294.322,16.463,5.67,1.01,294.393,-14.302,5.46,.5,294.447,-4.648,5.45,.43,294.672,54.974,5.89,.48,294.798,5.398,5.18,-0,294.844,30.153,4.68,.97,294.86,42.818,5.41,-.06,295.024,18.014,4.39,.78,295.03,-23.429,5.97,1.04,295.18,-.621,5.64,.12,295.181,-16.293,5.3,1.11,295.209,45.525,5.06,.43,295.262,17.476,4.39,1.04,295.273,13.816,5.98,-.08,295.454,50.525,5.99,.64,295.63,-16.124,5.06,.32,295.642,11.827,5.28,.57,295.686,32.427,5.93,.12,295.89,-15.47,5.49,.46,295.929,25.772,5.5,.94,295.938,41.773,5.86,1.6,296.069,37.354,4.89,.95,296.077,69.337,5.9,.07,296.244,45.131,2.86,-0,296.416,7.613,5.89,.18,296.505,-31.909,5.51,.02,296.565,10.613,2.72,1.51,296.591,-19.761,4.87,1.06,296.607,33.728,5,.48,296.847,18.534,3.68,1.31,296.866,38.408,5.83,-.09,296.952,25.384,6,.99,297.005,-56.363,5.33,.2,297.043,70.268,3.84,.89,297.175,11.816,5.75,.55,297.244,19.142,5.01,.1,297.259,-10.871,6,1.23,297.355,-72.503,5.39,.23,297.559,-47.557,5.91,1.68,297.642,38.722,5.18,1.67,297.656,40.6,5.68,-.06,297.657,52.988,5.03,1.29,297.687,-59.194,5.41,.08,297.696,8.868,.76,.22,297.695,-10.764,5.38,.4,297.757,10.416,5.12,.56,297.767,22.61,4.9,-.15,297.961,-39.874,5.32,-.04,297.996,47.027,5.6,-.08,298.007,24.992,5.54,.68,298.03,47.932,5.91,-.17,298.05,-19.045,5.88,.98,298.118,1.006,3.87,.63,298.157,-54.971,5.76,.92,298.322,57.523,5.14,-.12,298.328,-3.115,5.63,.23,298.365,24.08,4.57,-.05,298.534,-8.574,5.76,1.66,298.562,8.461,4.71,1.02,298.63,24.319,5.56,-.02,298.657,-8.227,5.7,-.08,298.687,.274,5.6,.1,298.701,36.996,5.79,.77,298.815,-41.868,4.12,1.06,298.828,6.407,3.71,.85,298.907,52.439,4.91,.12,298.96,-26.299,4.7,.75,298.966,38.487,4.95,-.09,298.981,58.846,4.98,1.58,299.005,16.635,5.71,.9,299.059,11.424,5.28,.01,299.077,35.083,3.89,1.02,299.237,-27.17,4.54,1.46,299.276,-58.901,5.24,.01,299.308,40.368,5.46,-.09,299.439,16.789,5.54,-.05,299.488,-15.492,5.01,.06,299.658,30.984,5.51,-.06,299.672,-69.164,5.74,.22,299.689,19.492,3.51,1.57,299.738,-26.196,4.84,.88,299.794,23.101,5.68,.34,299.835,45.773,5.92,.18,299.934,-35.276,4.37,-.15,299.947,-9.958,5.87,.6,299.964,-34.698,5.3,.17,299.98,37.043,5.15,-.13,300.014,17.517,5.33,1.58,300.066,-37.702,5.95,.99,300.084,-33.703,5.65,.5,300.096,-66.949,5.75,1.03,300.148,-72.91,3.97,-.03,300.201,-45.113,5.8,.29,300.246,8.558,5.9,1.53,300.275,27.754,4.66,.18,300.34,50.105,5.06,1.12,300.369,64.821,5.22,1.6,300.436,-59.376,4.95,1.36,300.436,24.8,5.88,-.13,300.469,-66.944,5.32,1.22,300.494,-13.637,5.69,.08,300.506,24.938,5.23,.37,300.664,-27.71,4.43,1.64,300.704,67.874,4.51,1.31,300.818,18.501,5.99,1.42,300.875,16.031,5.73,-.1,300.889,-37.941,4.77,1.42,300.906,29.897,5.73,.75,301.026,17.07,5.8,.6,301.035,7.278,5.51,1.06,301.082,-32.056,4.99,1.21,301.096,-.709,5.67,1.3,301.151,32.219,5.62,.76,301.29,19.991,5.09,1.06,301.387,61.995,5.4,1.19,301.558,53.166,5.81,.45,301.591,35.972,5.38,.85,301.722,23.614,5.08,-.16,301.846,-52.881,4.93,1.59,302.008,-.678,5.97,1.02,302.182,-66.182,3.55,.75,302.222,77.711,4.38,-.05,302.357,36.84,4.93,-.14,302.64,26.904,5.51,.09,302.8,-36.101,5.32,.87,302.826,-.822,3.24,-.07,302.895,62.078,5.7,.53,302.95,26.809,5.51,1.4,303.003,26.479,5.91,-.11,303.108,-12.617,5.84,.48,303.308,-1.009,5.44,1.43,303.325,46.816,4.8,.1,303.349,56.568,4.28,.11,303.365,60.641,5.81,1.48,303.408,46.741,3.8,1.27,303.56,28.695,5.19,.19,303.569,15.198,4.94,.07,303.579,-52.446,5.65,1.5,303.634,36.806,4.93,.15,303.816,25.592,4.79,-.18,303.822,-27.033,5.73,.88,303.849,33.729,5.7,.93,303.868,47.714,3.96,1.45,303.876,23.509,5.18,1.02,303.942,27.814,4.5,1.26,304.003,45.58,5.87,.45,304.196,24.671,5.3,.95,304.23,40.365,5.27,1.65,304.38,66.854,5.91,.6,304.412,-12.508,4.3,.93,304.447,38.033,4.77,.38,304.506,-21.81,5.86,1,304.514,-12.545,3.58,.88,304.529,40.732,5.83,.07,304.603,55.397,5.76,.12,304.619,37,5.58,.06,304.663,34.983,5.14,.66,304.848,-19.119,5.28,1.39,304.903,62.258,5.71,-.04,305.001,13.548,5.96,.3,305.025,68.88,5.59,1.47,305.089,17.793,5.82,1.5,305.166,-12.759,4.77,-.05,305.253,-14.781,3.05,.79,305.298,63.98,5.69,1.56,305.514,24.446,5.5,-.09,305.522,45.795,5.58,1.08,305.557,40.257,2.23,.67,305.615,-42.05,5.6,0,305.689,41.026,5.95,1.63,305.795,5.343,5.3,.98,305.935,37.476,5.87,-.17,305.965,32.19,4.43,1.33,305.972,-42.423,5.64,.2,306.362,-28.663,5.86,1.1,306.412,-56.735,1.94,-.12,306.419,21.41,5.68,.92,306.759,49.383,5.73,.34,306.83,-18.212,5.08,-.05,306.893,38.44,5.63,.07,307.061,81.423,5.38,1.01,307.215,-17.814,4.77,.39,307.335,36.455,5.9,.41,307.349,30.369,4.01,.4,307.365,81.091,5.96,.94,307.363,56.068,5.89,-.05,307.395,62.994,4.21,.2,307.413,-2.885,4.91,1.16,307.475,-18.583,5.94,.06,307.515,48.952,4.94,-.09,307.828,49.22,5.44,1.57,307.877,74.955,5.18,.1,308.099,-9.853,5.66,.69,308.303,11.303,4.03,-.12,308.324,-80.965,5.76,1.12,308.476,35.251,4.61,1.59,308.478,46.694,5.78,-.14,308.48,-44.516,5.12,1,308.488,13.027,5.39,.09,308.827,14.674,4.64,.12,308.895,-60.582,4.75,.29,309.182,-2.55,4.91,1.61,309.269,26.462,5.59,-.05,309.387,14.595,3.64,.42,309.392,-47.291,3.11,1,309.397,-61.53,4.86,.45,309.455,11.378,5.42,.05,309.577,-81.289,5.89,1.69,309.584,-1.105,4.31,.95,309.631,21.201,4.81,-.03,309.633,24.116,5.06,-.13,309.646,23.68,5.91,.95,309.683,13.315,5.69,1.51,309.748,30.334,5.68,1.09,309.771,15.838,5.99,-.14,309.782,10.086,5.07,.7,309.818,-14.955,5.24,-.13,309.854,.486,5.15,1.06,309.909,15.912,3.77,-.06,310.011,-60.549,5.11,.54,310.012,-18.139,5.15,1.65,310.013,43.459,5.97,1.19,310.083,-33.432,5.47,1.12,310.135,-16.124,5.79,1,310.261,32.307,5.53,.87,310.349,-31.598,5.75,1.55,310.358,45.28,1.25,.09,310.485,41.717,5.68,-.11,310.488,-66.761,5.14,-.06,310.512,-76.181,5.99,.45,310.553,50.34,5.41,-.11,310.647,82.531,5.75,0,310.796,66.657,5.59,.22,310.865,15.075,4.43,.3,311.01,-51.921,4.51,.28,311.092,56.488,5.91,1.64,311.219,25.271,4.92,1.18,311.24,-66.203,3.42,.16,311.322,61.839,3.41,.91,311.338,57.58,4.52,.54,311.416,30.72,4.22,1.05,311.524,-25.271,4.13,.43,311.542,-21.514,5.91,.07,311.553,33.97,2.48,1.02,311.584,-39.199,5.48,-.08,311.662,16.124,5.15,.49,311.665,16.124,4.27,1.04,311.795,34.374,4.93,1.29,311.852,36.491,4.53,-.08,311.889,80.552,5.36,1.14,311.919,-9.496,3.78,0,311.934,-5.028,4.43,1.64,311.951,6.008,5.57,-.01,311.955,47.832,5.6,1.47,312.121,-43.989,5.11,.36,312.235,46.114,4.81,.57,312.323,-25.781,5.86,-.07,312.326,-68.776,5.41,1.12,312.371,-46.227,4.9,1.49,312.492,-33.78,4.89,1,312.52,44.059,5.06,.2,312.674,-12.545,5.87,1.07,312.753,-37.913,5.52,1.38,312.857,-5.627,5.99,.46,312.868,28.25,5.66,.62,312.875,-51.608,5.06,1.12,312.91,-62.429,5.67,.2,312.955,-26.919,4.12,1.63,313.032,27.097,4.56,.83,313.036,-5.507,5.55,-.08,313.163,-8.983,4.73,.33,313.312,44.387,4.8,-.13,313.327,45.182,5.48,1.09,313.417,-39.81,5.34,1.32,313.475,33.438,5.47,1.52,313.64,28.058,5.03,1.48,313.685,75.926,5.99,.95,313.699,-17.923,5.78,1.12,313.702,-58.454,3.67,1.25,313.903,13.722,5.19,1.12,313.911,12.569,5.54,.13,313.957,47.418,5.68,.41,314.106,50.729,5.83,.34,314.108,49.196,5.92,1.05,314.145,44.925,5.96,.02,314.197,-26.296,5.7,.51,314.225,-9.697,5.49,1.47,314.293,41.167,3.94,.03,314.419,-16.032,5.89,.18,314.568,22.326,5.3,1.42,314.581,44.472,5.55,.97,314.608,10.839,5.51,.93,314.625,50.462,5.59,-.14,314.674,-14.483,5.95,.24,314.769,4.293,5.3,.46,314.771,4.295,5.24,.46,314.856,59.439,5.54,1.41,314.957,47.521,4.74,-.08,315.017,7.516,5.98,.28,315.089,-51.265,5.76,.48,315.115,19.33,5.69,1.59,315.296,46.156,5.38,-.21,315.323,-32.258,4.67,.89,315.538,56.67,5.83,-.06,315.613,-38.531,5.93,1.11,315.741,-38.631,5.32,.42,315.948,53.286,5.93,1,316.02,-5.823,5.53,.68,316.101,-19.855,4.82,.17,316.144,5.503,5.63,1.65,316.179,-77.024,5.13,.49,316.233,43.928,3.72,1.61,316.309,-54.727,5.17,1.2,316.361,5.958,5.94,.54,316.372,78.126,5.91,-.07,316.487,-17.233,4.08,-.01,316.505,-30.125,5.69,1.05,316.597,71.432,5.88,.39,316.603,-32.342,5.2,1.1,316.606,-41.386,5.55,1.35,316.626,31.185,5.77,.55,316.65,47.648,4.56,1.57,316.725,38.749,5.2,1.07,316.782,-25.006,4.49,1.6,317.136,-63.928,5.75,1.18,317.14,-21.194,5.3,0,317.162,30.206,5.6,-.05,317.195,-88.957,5.45,.28,317.344,-73.173,5.67,.59,317.399,-11.372,4.5,.93,317.565,53.563,5.75,-.11,317.585,10.132,4.7,.26,317.951,59.987,5.64,.11,318.057,-40.269,5.83,.45,318.234,30.227,3.21,.99,318.263,-39.425,5.25,.46,318.322,-27.619,5.41,1.43,318.329,-36.423,5.97,.97,318.336,-70.126,5.06,1.58,318.62,10.007,4.47,.53,318.698,38.045,3.74,.39,318.908,-20.652,5.17,1.16,318.927,77.012,5.92,1.53,318.937,-15.171,5.31,1.64,318.941,-53.263,5.73,.19,318.956,5.248,3.92,.55,319.309,55.798,6,1.45,319.354,39.395,4.22,.1,319.48,34.897,4.41,-.1,319.485,-32.172,4.71,.07,319.489,-17.985,5.4,-.12,319.546,-4.519,5.83,-.13,319.613,43.946,5.04,-.06,319.645,62.586,2.45,.26,319.717,11.203,5.97,1.61,319.815,58.623,5.51,1.11,319.843,64.872,5.19,-.04,319.842,38.237,5.89,.51,319.87,49.51,5.75,-.12,319.967,-53.449,4.39,.19,320.19,-40.809,4.8,.03,320.268,23.856,5.58,1.06,320.268,-4.56,5.87,.91,320.27,7.354,5.81,1.66,320.502,49.389,5.68,1.1,320.522,19.805,4.08,1.11,320.562,-16.834,4.28,.89,320.723,6.811,5.16,.06,320.734,-9.319,5.99,1.52,320.752,-22.669,5.63,1.64,320.995,24.274,5.7,.31,321.04,-20.852,5.38,1.18,321.048,-12.878,5.48,.3,321.103,-41.007,5.76,-.04,321.142,26.175,5.67,.32,321.207,80.525,5.97,.95,321.304,-9.749,5.71,.21,321.321,-3.557,5.48,1.45,321.332,46.714,5.59,.34,321.446,36.667,5.93,.03,321.595,-37.829,5.64,1.19,321.611,-65.366,4.21,.49,321.667,-22.411,3.77,1,321.715,48.835,5.29,.11,321.757,-42.548,5.5,.39,321.812,-21.196,5.78,1.44,321.839,37.117,5.3,-.14,321.917,27.609,5.39,.05,321.942,66.809,5.42,-.1,322.034,32.225,5.75,.33,322.165,70.561,3.23,-.2,322.181,-21.807,4.5,.89,322.187,-69.505,5.47,1.55,322.249,22.179,5.84,1.37,322.362,46.541,5.22,.96,322.487,23.639,4.52,1.62,322.747,60.459,5.53,.1,322.89,-5.571,2.9,.83,323.024,-41.179,5.29,1.11,323.061,-33.945,5.97,.05,323.236,49.978,5.77,-.04,323.348,-44.849,5.57,1.04,323.495,45.592,3.98,.89,323.694,38.534,4.87,1.08,323.713,-20.084,5.7,.42,323.823,-3.983,5.79,1.11,324.01,45.375,5.96,1.34,324.046,-26.172,5.73,.23,324.237,40.413,5.04,.2,324.27,-19.466,4.51,-.18,324.438,-7.854,4.68,.17,324.439,19.319,5.46,.32,324.48,62.082,4.76,.25,324.633,5.772,5.66,.27,324.74,57.489,5.74,.2,324.755,20.265,5.77,.31,324.889,2.244,5.1,1.03,325.023,-16.662,3.69,.32,325.046,43.274,5.09,1.6,325.369,-77.39,3.73,1.01,325.387,-14.048,5.16,.67,325.48,71.311,4.55,1.11,325.503,-23.263,5.24,.99,325.505,35.51,5.98,2.5,325.524,51.19,4.69,-.12,325.542,1.285,5.66,1.45,325.564,5.68,5.3,1.65,325.596,41.077,5.73,.06,325.665,-18.866,4.72,.87,325.767,72.32,5.18,1.06,325.768,-14.4,5.88,.26,325.777,41.155,5.51,1.61,325.857,38.284,5.69,-.01,325.877,58.78,4.23,2.24,326.004,-14.749,5.96,.22,326.036,28.743,4.49,.51,326.046,9.875,2.38,1.52,326.128,17.35,4.34,1.16,326.13,14.772,5.96,.59,326.161,25.645,4.14,.42,326.222,62.461,5.94,.31,326.237,-33.026,4.35,-.05,326.251,-9.082,5.1,1.11,326.362,61.121,4.25,.47,326.518,22.949,5.29,1.38,326.568,-9.276,6,1.63,326.634,-11.366,5.57,-0,326.698,49.31,4.23,-.12,326.76,-16.127,2.85,.18,326.808,2.686,5.63,.01,326.855,60.693,5.53,1.57,326.934,-30.898,5.02,.04,327.066,-47.304,5.57,.6,327.461,30.174,5.07,.01,327.5,-64.713,5.62,1.02,327.536,17.286,5.34,.39,327.697,-69.629,5.52,1.38,327.727,-82.719,5.27,.76,327.893,19.827,5.78,-.1,328.004,55.797,5.7,-.08,328.125,28.794,5.52,.43,328.266,25.925,5.09,-.15,328.324,-13.552,5.08,.38,328.406,19.668,5.69,.01,328.482,-37.365,3,-.08,328.543,-4.276,5.71,1.19,328.721,56.611,5.74,.66,328.798,-61.887,5.92,.39,328.879,65.321,5.84,-.04,329.095,-37.254,5.45,.08,329.163,63.626,5.11,1.55,329.235,12.076,5.54,.05,329.48,-54.993,4.4,.3,329.723,62.698,5.96,1.64,329.812,73.18,5.04,.44,329.825,-38.395,5.5,1,330.033,6.717,6,-.11,330.209,-28.454,5.43,-.1,330.271,.605,5.6,1.28,330.272,13.12,5.61,.34,330.288,8.257,5.65,1.44,330.461,52.882,5.79,-.11,330.519,58,5.55,.02,330.736,44.65,5.57,-.03,330.766,-76.118,5.94,.4,330.819,-6.522,5.55,.96,330.84,-56.786,4.69,1.06,330.829,-2.155,4.74,-.1,330.829,11.387,5.83,-.05,330.948,64.628,4.26,.38,330.971,63.12,5.26,1.56,331.153,-26.822,5.97,-.17,331.198,-.906,5.29,.23,331.252,62.786,5.27,1.41,331.287,62.28,5.07,.24,331.297,26.674,5.75,1.25,331.394,28.964,5.69,-.05,331.42,5.059,4.86,1.44,331.446,-.32,2.95,.97,331.463,-59.636,5.62,1.47,331.508,45.014,5.09,1.57,331.529,-39.543,4.47,1.35,331.609,-13.87,4.29,-.07,331.753,25.345,3.77,.43,331.869,19.476,5.74,.33,331.96,21.703,5.79,-.08,332.058,-46.961,1.73,-.07,332.096,-32.989,4.5,.05,332.108,-34.044,4.99,1.5,332.246,-18.52,5.8,-.15,332.307,33.172,5.58,.98,332.452,72.341,4.79,.92,332.482,-34.015,5.37,.24,332.497,33.178,4.28,.47,332.537,-32.548,4.94,.49,332.55,6.198,3.52,.09,332.641,-4.267,5.98,.98,332.656,11.624,5.78,1.62,332.656,-11.565,5.43,-.12,332.662,70.133,5.52,.39,332.714,58.201,3.39,1.56,332.791,50.823,5.38,.15,332.877,59.414,5.05,.19,332.953,56.839,5.24,.53,332.964,16.041,5.93,.95,333.008,60.759,5.37,1.18,333.034,24.951,5.97,1.5,333.094,63.291,5.76,1.65,333.199,34.605,5.34,1.13,333.294,86.108,5.27,-.03,333.411,28.608,5.87,1.17,333.435,-25.181,5.58,.5,333.455,45.441,5.53,.02,333.47,39.715,4.5,1.39,333.575,-21.075,5.33,.81,333.578,-27.767,5.45,-.12,333.685,42.954,5.72,.01,333.759,57.044,4.18,.28,333.904,-41.347,4.79,.79,333.992,37.749,4.14,1.45,334.111,57.22,5.88,.95,334.111,-41.627,5.11,.93,334.2,-12.831,5.34,1.13,334.209,-7.783,4.17,.98,334.219,-9.04,5.8,1.16,334.277,-5.387,5.75,.88,334.461,-77.512,5.49,.31,334.553,62.804,5.75,1.26,334.565,-53.627,5.36,.61,334.625,-60.26,2.87,1.39,334.753,-13.305,5.96,1.07,335.007,-80.44,5.09,1.28,335.05,-7.821,5.35,-.05,335.115,5.79,5.37,-.04,335.256,46.537,4.55,-.1,335.331,28.331,4.78,-.01,335.38,12.205,4.82,-.13,335.398,-21.598,5.12,1.06,335.414,-1.387,3.86,-.06,335.783,-45.928,5.62,.37,335.878,-24.763,5.53,.98,335.884,-7.194,5.92,1,335.89,52.229,4.42,1.01,336.029,-4.837,5.79,-.03,336.113,-13.529,5.76,.97,336.129,49.476,4.55,.09,336.154,-72.255,5.28,.66,336.235,-57.797,5.31,.67,336.294,-70.432,5.78,.4,336.319,1.377,4.8,-.17,336.503,70.771,5.47,1.22,336.643,-16.742,5.55,.62,336.656,4.394,5.76,.52,336.677,78.786,5.83,.17,336.772,65.132,5.52,.3,336.833,-64.966,4.51,-.03,336.943,31.84,6,1.44,336.965,4.696,4.78,1.04,337.157,-67.489,5.56,.21,337.163,-39.132,5.47,.96,337.208,-.02,3.65,.41,337.283,9.129,5.6,1.58,337.293,58.415,4.07,.78,337.293,26.763,5.79,1.25,337.317,-43.496,3.97,1.02,337.383,47.707,4.34,1.68,337.439,-43.749,4.12,1.57,337.442,-27.107,5.95,.36,337.471,78.824,5.45,.09,337.491,4.432,5.51,.39,337.508,32.573,5.64,-.03,337.622,43.123,4.52,-.09,337.662,-10.678,4.82,-.05,337.823,50.282,3.76,.03,337.876,-32.346,4.29,.01,337.906,-85.967,5.76,1.02,338.068,76.226,5.7,.02,338.11,39.78,5.88,.17,338.25,-61.982,4.91,1.61,338.419,56.625,5.72,.97,338.512,-1.574,5.88,.98,338.673,-20.708,5.21,.45,338.839,-.117,4.04,-.08,338.902,-23.991,5.97,.98,338.942,73.643,5.08,.4,338.968,39.634,5.73,-.16,339.148,-31.664,5.82,1.07,339.245,-40.591,5.85,.06,339.304,75.372,5.8,1.59,339.343,51.545,4.64,.25,339.439,-4.228,5.04,1.14,339.658,56.796,5.11,1.54,339.663,63.584,5.19,.08,339.714,-33.081,5.66,.04,339.719,19.522,5.84,.92,339.815,39.05,4.89,-.21,340.077,53.846,5.94,.95,340.093,-30.659,5.88,1.3,340.129,44.276,4.5,1.32,340.164,-27.044,4.18,-.1,340.204,-57.422,5.98,1.45,340.219,14.549,5.72,.72,340.365,10.831,3.41,-.09,340.369,40.225,5.25,-.14,340.4,41.549,5.93,1,340.439,29.308,4.8,-.01,340.489,14.516,5.92,1.11,340.654,-47.211,5.99,.58,340.667,-46.885,2.07,1.61,340.751,30.221,2.93,.85,340.875,-41.414,4.84,1.03,340.897,-18.83,4.68,1.36,341.022,39.465,5.93,1.49,341.023,41.819,5.11,.96,341.408,-53.5,4.84,1.18,341.42,-46.547,5.52,1.3,341.515,-81.382,4.13,.21,341.543,44.546,5.84,.36,341.633,23.566,3.97,1.07,341.673,12.173,4.2,.5,341.871,83.154,4.77,1.26,341.888,-19.613,5.24,.94,341.928,-14.056,5.68,-.02,342.046,37.417,5.82,1.02,342.139,-51.317,3.49,.08,342.398,-13.593,4.05,1.57,342.42,66.2,3.5,1.05,342.443,55.903,5.43,1.17,342.501,24.602,3.51,.93,342.591,41.953,5.91,.06,342.595,-80.124,5.32,-.13,342.759,-39.157,5.43,1.44,342.763,85.374,5.89,1.34,342.837,-29.536,5.99,.91,342.844,61.697,5.61,.78,343.009,43.312,4.95,1.56,343.1,9.836,5.16,.49,343.131,-32.876,4.46,-.04,343.154,-7.58,3.73,1.63,343.259,16.841,5.86,1.13,343.37,-11.617,5.8,-.08,343.417,44.749,5.79,.28,343.529,40.377,5.82,1.14,343.604,84.346,4.7,1.42,343.663,-15.821,3.27,.07,343.69,-16.272,5.53,1.11,343.761,37.077,5.91,.4,343.796,-4.988,5.72,.88,343.807,8.816,4.91,-0,343.935,36.351,5.73,-.05,343.987,-32.54,4.2,.95,344.099,41.604,5.6,-.15,344.108,49.733,4.99,1.78,344.199,-47.969,5.72,.23,344.269,48.684,5.34,-.1,344.367,20.769,5.45,.67,344.413,-29.622,1.17,.14,344.799,11.729,5.76,.29,344.864,.963,5.43,.98,344.899,-29.462,5.51,.27,345.021,56.945,5.1,1.01,345.024,-25.164,5.66,1.25,345.179,3.012,5.85,1.34,345.22,-52.754,4.11,.96,345.282,-50.95,5.68,1.41,345.331,-28.854,5.55,1.35,345.382,-4.712,5.94,.99,345.48,42.326,3.62,-.1,345.652,42.758,5.09,.09,345.684,-20.871,5.97,.95,345.874,-34.749,5.12,.3,345.887,67.209,5.25,1.25,345.944,28.083,2.44,1.66,345.969,3.82,4.48,-.12,345.998,-41.479,5.79,1.07,346.046,50.052,4.64,1.06,346.165,-53.965,5.37,1.45,346.19,15.205,2.49,-0,346.218,-68.82,5.53,.4,346.291,-7.694,5.44,.31,346.653,59.42,4.84,-.06,346.67,-23.743,4.48,.89,346.72,-43.52,4.28,.42,346.723,-38.892,5.62,.01,346.751,9.409,4.54,1.56,346.778,25.468,4.76,1.28,346.812,-50.687,5.81,.49,346.87,21.134,5.97,.26,346.914,46.387,5.3,1.41,346.939,49.296,5.68,.45,346.974,75.388,4.41,.8,347.088,-28.824,5.6,.88,347.171,2.128,5.42,.91,347.362,-21.172,3.68,1.2,347.381,8.677,5.05,1.48,347.434,59.333,5.68,.32,347.436,-28.089,5.88,1.31,347.479,-22.458,4.71,.67,347.489,-42.861,5.83,.47,347.506,9.822,5.39,-.07,347.541,-40.592,5.9,1.56,347.59,-45.247,3.88,1,347.613,43.544,5.91,.45,347.678,17.594,5.68,1.33,347.934,8.72,5.15,.14,348.137,49.406,4.53,.3,348.321,57.168,5.57,1,348.36,11.065,5.85,1,348.581,-6.049,4.22,1.54,348.655,74.231,5.89,-.01,348.744,-41.105,5.77,1.16,348.893,-3.496,5.56,.06,348.907,70.888,5.55,.26,348.973,-9.088,4.24,1.11,349.166,-44.489,5.92,1.05,349.176,53.214,5.58,.56,349.212,-7.726,4.93,1.61,349.24,-62.001,5.64,.52,349.291,3.282,3.7,.92,349.357,-58.236,3.99,.41,349.436,49.015,4.82,1.67,349.476,-9.182,4.41,-.14,349.541,-40.824,5.54,.45,349.597,41.774,5.98,.21,349.656,68.111,4.75,.84,349.706,-32.532,4.41,1.11,349.74,-9.611,4.99,-.02,349.776,-13.455,5.19,.9,349.778,-13.459,5.2,.79,349.85,-5.124,5.56,.39,349.85,-18.075,5.96,1.53,349.874,48.625,5.44,1.01,349.968,42.078,5.81,1.51,350.086,5.381,5.05,1.2,350.159,23.74,4.58,.18,350.207,30.415,5.58,1.5,350.222,38.182,5.77,.47,350.315,-26.987,5.65,.82,350.479,31.812,5.35,-.1,350.636,60.133,5.56,1.68,350.663,-15.039,5.19,.2,350.743,-20.101,3.96,1.08,350.769,12.314,5.09,1.31,351.055,-51.891,5.75,1.61,351.209,62.283,4.96,1.68,351.212,32.385,5.56,-.07,351.331,-56.849,5.6,1.06,351.345,23.404,4.42,.62,351.512,-20.642,4.38,1.46,351.652,-52.722,5.53,.41,351.733,1.256,4.95,.04,351.754,87.308,5.56,.25,351.781,42.912,5.75,-.01,351.812,-58.476,5.63,.98,351.819,70.36,5.6,.16,351.918,25.167,5.99,-.07,351.992,6.379,4.27,1.06,352.016,-87.482,5.5,1.28,352.254,-63.111,5.66,-.14,352.289,12.761,4.54,.94,352.508,58.549,4.89,-.12,352.823,39.236,5.22,1.03,353.243,-37.818,4.38,-.1,353.319,-20.915,4.7,.02,353.332,-77.385,5.82,.68,353.367,22.499,5.33,1.48,353.488,31.325,4.97,1.38,353.538,-1.248,5.91,.3,353.656,40.236,5.55,.1,353.659,33.497,5.63,1.04,353.706,-15.246,5.95,1.35,353.746,71.642,5.86,1.68,353.769,-42.615,4.69,.08,354.097,2.102,5.68,.45,354.384,44.429,5.81,-.06,354.391,46.458,3.81,.98,354.415,-13.06,5.66,1.02,354.462,-45.492,4.74,.08,354.487,18.401,5.49,.01,354.534,43.268,4.29,-.08,354.599,-76.87,5.99,.91,354.785,50.472,5.35,-.06,354.792,75.293,5.95,.12,354.837,77.632,3.21,1.03,354.838,74.003,5.98,.89,354.946,-14.222,4.97,.26,354.979,9.677,5.99,.21,354.988,5.626,4.13,.51,355.102,44.334,4.15,-.07,355.159,-32.073,5.3,.96,355.287,-11.681,5.89,.98,355.394,-18.027,5.36,1.58,355.441,-17.817,4.82,.82,355.486,7.25,5.89,.1,355.512,1.78,4.49,.2,355.616,-15.448,5.27,1.34,355.681,-14.545,4.49,-.03,355.843,10.332,5.09,1.69,355.998,29.361,4.93,.94,356.05,-64.404,5.73,1.39,356.05,-18.277,5.24,-.08,356.17,-78.791,5.74,1.11,356.504,-18.678,5.28,.3,356.509,46.42,4.97,1.09,356.598,3.487,4.95,2.51,356.653,66.782,5.95,-.05,356.758,57.451,5.55,1.63,356.764,58.652,4.88,1.12,356.816,-11.911,5.74,1.07,356.817,-50.227,5.18,-.16,356.978,67.807,5.05,.01,356.986,-2.762,5.49,.94,357.209,62.215,5.43,.67,357.231,-28.13,4.59,0,357.365,1.076,5.77,.17,357.414,28.842,5.95,.19,357.421,36.425,5.86,.81,357.561,-9.974,5.93,1.13,357.639,-14.402,5.7,1.49,357.839,9.313,5.77,1.66,357.839,-18.909,5.17,-.12,357.991,2.93,5.59,1.53,358.027,-82.019,5.1,.93,358.122,19.12,5.06,1.59,358.125,-14.251,5.85,1.25,358.155,10.947,5.3,.19,358.211,-8.997,5.76,1.17,358.231,-3.155,5.93,1.07,358.596,57.499,4.51,1.19,358.694,.109,5.78,1.47,359.285,55.706,5.57,.48,359.333,-62.957,5.95,.1,359.387,-82.17,5.72,1.05,359.396,-64.298,5,.06,359.44,25.141,4.63,1.58,359.668,-3.556,4.88,.93,359.732,-52.746,5.13,1.12,359.752,55.755,4.88,-.07,359.828,6.863,4.03,.42,359.866,-29.485,5.59,1.6,359.872,33.724,5.81,.54,359.979,-65.577,4.49,-.07],b1=[30.975,42.33,17.433,35.621,17.433,35.621,9.832,30.861,9.832,30.861,2.097,29.09,14.302,23.418,11.835,24.267,11.835,24.267,9.639,29.312,9.639,29.312,9.832,30.861,9.832,30.861,9.22,33.719,9.22,33.719,354.534,43.268,354.534,43.268,345.48,42.326,354.534,43.268,355.102,44.334,355.102,44.334,354.391,46.458,17.433,35.621,14.188,38.499,14.188,38.499,12.454,41.079,12.454,41.079,17.375,47.242,17.375,47.242,24.498,48.628,355.102,44.334,356.509,46.42,142.311,-35.951,156.788,-31.068,156.788,-31.068,164.179,-37.138,221.965,-79.045,245.087,-78.696,245.087,-78.696,250.769,-77.517,250.769,-77.517,248.363,-78.897,311.919,-9.496,313.163,-8.983,313.163,-8.983,322.89,-5.571,322.89,-5.571,331.446,-.32,331.446,-.32,335.414,-1.387,335.414,-1.387,337.208,-.02,337.208,-.02,338.839,-.117,338.839,-.117,343.154,-7.58,343.154,-7.58,349.476,-9.182,349.476,-9.182,347.362,-21.172,322.89,-5.571,331.609,-13.87,331.446,-.32,334.209,-7.783,337.208,-.02,336.319,1.377,350.743,-20.101,349.476,-9.182,349.476,-9.182,355.441,-17.817,296.565,10.613,297.696,8.868,297.696,8.868,298.828,6.407,298.828,6.407,302.826,-.822,302.826,-.822,298.118,1.006,298.118,1.006,291.375,3.115,291.375,3.115,286.353,13.864,286.353,13.864,297.696,8.868,297.696,8.868,291.375,3.115,291.375,3.115,286.562,-4.883,261.349,-56.378,262.775,-60.684,262.775,-60.684,252.447,-59.041,252.447,-59.041,254.655,-55.99,254.655,-55.99,254.896,-53.16,254.896,-53.16,262.96,-49.876,262.96,-49.876,261.325,-55.53,42.496,27.261,31.793,23.462,31.793,23.462,28.66,20.808,28.66,20.808,28.383,19.294,89.882,44.947,79.172,45.998,79.172,45.998,76.629,41.234,76.629,41.234,74.248,33.166,74.248,33.166,81.573,28.608,81.573,28.608,89.93,37.213,89.93,37.213,89.882,44.947,89.882,44.947,89.882,54.285,89.882,54.285,79.172,45.998,79.172,45.998,75.492,43.823,75.492,43.823,75.62,41.076,206.816,17.457,208.671,18.398,208.671,18.398,213.915,19.182,213.915,19.182,217.958,30.371,217.958,30.371,218.019,38.308,218.019,38.308,225.487,40.391,225.487,40.391,228.876,33.315,228.876,33.315,221.247,27.074,221.247,27.074,213.915,19.182,213.915,19.182,220.287,13.728,218.019,38.308,214.096,46.088,214.096,46.088,213.366,51.788,213.366,51.788,216.299,51.851,216.299,51.851,214.096,46.088,67.709,-44.954,70.141,-41.864,70.141,-41.864,70.514,-37.144,70.514,-37.144,76.102,-35.483,74.322,53.752,75.855,60.442,75.855,60.442,73.513,66.343,73.513,66.343,57.59,71.332,57.59,71.332,57.38,65.526,57.38,65.526,52.267,59.94,73.513,66.343,94.712,69.32,94.712,69.32,105.017,76.977,134.622,11.858,131.171,18.154,131.171,18.154,130.821,21.468,130.821,21.468,131.667,28.765,131.171,18.154,124.129,9.185,194.002,38.315,188.436,41.358,95.675,-17.956,101.287,-16.716,101.287,-16.716,105.756,-23.833,105.756,-23.833,107.098,-26.393,107.098,-26.393,105.43,-27.935,105.43,-27.935,104.656,-28.972,104.656,-28.972,95.078,-30.063,111.024,-29.303,107.098,-26.393,101.287,-16.716,104.034,-17.054,104.034,-17.054,105.94,-15.633,105.94,-15.633,103.547,-12.039,103.547,-12.039,104.034,-17.054,114.826,5.225,111.788,8.289,304.412,-12.508,305.253,-14.781,305.253,-14.781,307.215,-17.814,307.215,-17.814,311.524,-25.271,311.524,-25.271,312.955,-26.919,312.955,-26.919,321.667,-22.411,321.667,-22.411,326.76,-16.127,326.76,-16.127,325.023,-16.662,325.023,-16.662,320.562,-16.834,320.562,-16.834,316.487,-17.233,316.487,-17.233,304.412,-12.508,99.44,-43.196,95.988,-52.696,95.988,-52.696,138.3,-69.717,138.3,-69.717,153.434,-70.038,153.434,-70.038,160.739,-64.394,160.739,-64.394,158.006,-61.685,158.006,-61.685,154.271,-61.332,154.271,-61.332,139.273,-59.275,139.273,-59.275,125.629,-59.51,125.629,-59.51,119.195,-52.982,119.195,-52.982,122.383,-47.337,122.383,-47.337,131.176,-54.709,131.176,-54.709,139.273,-59.275,160.739,-64.394,166.635,-62.424,166.635,-62.424,167.142,-61.947,167.142,-61.947,168.15,-60.318,168.15,-60.318,167.148,-58.975,167.148,-58.975,163.374,-58.853,163.374,-58.853,158.006,-61.685,28.599,63.67,21.454,60.235,21.454,60.235,14.177,60.717,14.177,60.717,10.127,56.537,10.127,56.537,2.295,59.15,170.252,-54.491,182.09,-50.722,182.09,-50.722,187.01,-50.231,187.01,-50.231,190.379,-48.96,190.379,-48.96,204.972,-53.466,204.972,-53.466,208.885,-47.288,208.885,-47.288,207.404,-42.474,207.404,-42.474,207.376,-41.688,207.376,-41.688,211.671,-36.37,211.671,-36.37,218.877,-42.158,218.877,-42.158,224.79,-42.104,207.376,-41.688,200.149,-36.712,219.896,-60.837,204.972,-53.466,204.972,-53.466,210.956,-60.373,187.01,-50.231,182.913,-52.368,182.913,-52.368,172.942,-59.442,307.395,62.994,311.322,61.839,311.322,61.839,319.645,62.586,319.645,62.586,325.877,58.78,325.877,58.78,333.759,57.044,333.759,57.044,332.714,58.201,332.714,58.201,337.293,58.415,337.293,58.415,342.42,66.2,342.42,66.2,354.837,77.632,354.837,77.632,322.165,70.561,322.165,70.561,319.645,62.586,322.165,70.561,342.42,66.2,40.825,3.236,38.969,5.593,38.969,5.593,37.04,8.46,37.04,8.46,41.236,10.114,41.236,10.114,44.929,8.907,44.929,8.907,45.57,4.09,45.57,4.09,40.825,3.236,40.825,3.236,39.871,.329,39.871,.329,34.837,-2.978,34.837,-2.978,27.865,-10.335,27.865,-10.335,26.017,-15.938,26.017,-15.938,10.897,-17.987,10.897,-17.987,4.857,-8.824,4.857,-8.824,17.148,-10.182,17.148,-10.182,21.006,-8.183,21.006,-8.183,27.865,-10.335,124.632,-76.92,158.867,-78.608,158.867,-78.608,161.318,-80.47,161.318,-80.47,184.587,-79.312,184.587,-79.312,179.907,-78.222,179.907,-78.222,158.867,-78.608,229.379,-58.801,220.627,-64.975,220.627,-64.975,230.844,-59.321,95.528,-33.436,87.74,-35.768,87.74,-35.768,84.912,-34.074,84.912,-34.074,82.803,-35.471,87.74,-35.768,89.787,-42.815,197.497,17.529,197.968,27.878,197.968,27.878,186.734,28.268,284.681,-37.107,286.605,-37.063,286.605,-37.063,287.368,-37.904,287.368,-37.904,287.507,-39.341,287.507,-39.341,287.087,-40.497,287.087,-40.497,285.779,-42.095,285.779,-42.095,282.396,-43.434,282.396,-43.434,278.376,-42.312,233.232,31.359,231.957,29.106,231.957,29.106,233.672,26.715,233.672,26.715,235.686,26.296,235.686,26.296,237.399,26.068,237.399,26.068,239.397,26.878,239.397,26.878,240.361,29.851,182.103,-24.729,182.531,-22.62,182.531,-22.62,183.952,-17.542,183.952,-17.542,187.466,-16.515,187.466,-16.515,188.597,-23.397,188.597,-23.397,182.531,-22.62,174.171,-9.802,171.153,-10.859,171.153,-10.859,169.835,-14.778,169.835,-14.778,164.944,-18.299,164.944,-18.299,167.915,-22.826,167.915,-22.826,170.841,-18.78,170.841,-18.78,171.22,-17.684,171.22,-17.684,176.191,-18.351,176.191,-18.351,179.004,-17.151,169.835,-14.778,171.22,-17.684,191.93,-59.689,183.786,-58.749,186.65,-63.099,187.792,-57.113,318.234,30.227,311.553,33.97,311.553,33.97,305.557,40.257,305.557,40.257,296.244,45.131,296.244,45.131,292.427,51.73,292.427,51.73,289.276,53.368,310.358,45.28,305.557,40.257,305.557,40.257,299.077,35.083,299.077,35.083,292.68,27.96,308.303,11.303,309.387,14.595,309.387,14.595,309.909,15.912,309.909,15.912,311.662,16.124,311.662,16.124,310.865,15.075,310.865,15.075,309.387,14.595,64.007,-51.487,68.499,-55.045,68.499,-55.045,83.406,-62.49,83.406,-62.49,86.193,-65.736,86.193,-65.736,88.525,-63.09,88.525,-63.09,83.406,-62.49,83.406,-62.49,76.378,-57.473,76.378,-57.473,68.499,-55.045,268.382,56.873,269.151,51.489,269.151,51.489,262.608,52.301,262.608,52.301,263.067,55.173,263.067,55.173,268.382,56.873,268.382,56.873,288.139,67.662,288.139,67.662,275.189,71.338,275.189,71.338,257.197,65.715,257.197,65.715,245.998,61.514,245.998,61.514,240.472,58.565,240.472,58.565,231.232,58.966,231.232,58.966,211.097,64.376,211.097,64.376,188.371,69.788,188.371,69.788,172.851,69.331,275.189,71.338,275.264,72.733,288.139,67.662,297.043,70.268,318.956,5.248,318.62,10.007,318.62,10.007,317.585,10.132,76.962,-5.086,71.376,-3.255,71.376,-3.255,69.08,-3.353,69.08,-3.353,62.966,-6.838,62.966,-6.838,59.507,-13.508,59.507,-13.508,56.536,-12.102,56.536,-12.102,55.812,-9.763,55.812,-9.763,53.233,-9.458,53.233,-9.458,44.107,-8.898,44.107,-8.898,41.031,-13.859,41.031,-13.859,41.276,-18.573,41.276,-18.573,45.598,-23.625,45.598,-23.625,49.879,-21.758,49.879,-21.758,53.447,-21.633,53.447,-21.633,56.712,-23.25,56.712,-23.25,68.888,-30.562,68.888,-30.562,66.009,-34.017,66.009,-34.017,64.474,-33.798,64.474,-33.798,57.364,-36.2,57.364,-36.2,54.274,-40.275,54.274,-40.275,49.982,-43.07,49.982,-43.07,44.565,-40.305,44.565,-40.305,40.167,-39.855,40.167,-39.855,36.746,-47.704,36.746,-47.704,34.127,-51.512,34.127,-51.512,28.989,-51.609,28.989,-51.609,24.428,-57.237,48.019,-28.988,42.273,-32.406,42.273,-32.406,31.123,-29.297,93.719,22.507,95.74,22.514,95.74,22.514,100.983,25.131,100.983,25.131,107.785,30.245,107.785,30.245,113.649,31.888,113.649,31.888,116.329,28.026,116.329,28.026,113.981,26.896,113.981,26.896,110.031,21.982,110.031,21.982,106.027,20.57,106.027,20.57,99.428,16.399,99.428,16.399,101.322,12.896,110.031,21.982,109.523,16.54,345.22,-52.754,342.139,-51.317,342.139,-51.317,340.667,-46.885,340.667,-46.885,337.439,-43.749,337.439,-43.749,332.058,-46.961,332.058,-46.961,340.667,-46.885,337.317,-43.496,333.904,-41.347,333.904,-41.347,331.529,-39.543,331.529,-39.543,328.482,-37.365,245.48,19.153,247.555,21.49,247.555,21.49,250.322,31.603,250.322,31.603,250.724,38.922,250.724,38.922,248.526,42.437,248.526,42.437,244.935,46.313,244.935,46.313,242.192,44.935,242.192,44.935,238.169,42.452,250.322,31.603,255.072,30.926,250.724,38.922,258.762,36.809,269.063,37.251,260.921,37.146,260.921,37.146,258.762,36.809,258.762,36.809,255.072,30.926,255.072,30.926,258.758,24.839,258.758,24.839,266.615,27.721,266.615,27.721,269.441,29.248,269.441,29.248,271.886,28.762,258.662,14.39,247.555,21.49,63.501,-42.294,40.639,-50.8,40.639,-50.8,39.352,-52.543,39.352,-52.543,40.165,-54.55,40.165,-54.55,45.903,-59.738,45.903,-59.738,44.699,-64.071,131.694,6.419,132.108,5.838,132.108,5.838,130.806,3.399,130.806,3.399,129.689,3.341,129.689,3.341,129.414,5.704,129.414,5.704,131.694,6.419,131.694,6.419,133.848,5.946,133.848,5.946,138.591,2.314,138.591,2.314,144.964,-1.143,144.964,-1.143,141.897,-8.659,141.897,-8.659,147.87,-14.847,147.87,-14.847,152.647,-12.354,152.647,-12.354,156.523,-16.836,156.523,-16.836,162.406,-16.194,162.406,-16.194,173.25,-31.858,173.25,-31.858,178.227,-33.908,178.227,-33.908,199.73,-23.172,199.73,-23.172,211.593,-26.682,211.593,-26.682,222.572,-27.96,6.438,-77.254,56.81,-74.239,56.81,-74.239,39.897,-68.267,39.897,-68.267,35.437,-68.659,35.437,-68.659,28.734,-67.647,28.734,-67.647,29.692,-61.57,309.392,-47.291,311.01,-51.921,311.01,-51.921,313.702,-58.454,313.702,-58.454,329.48,-54.993,329.48,-54.993,319.967,-53.449,319.967,-53.449,309.392,-47.291,335.89,52.229,337.823,50.282,337.823,50.282,337.383,47.707,337.383,47.707,335.256,46.537,335.256,46.537,337.622,43.123,337.622,43.123,340.129,44.276,340.129,44.276,337.383,47.707,337.383,47.707,336.129,49.476,336.129,49.476,335.89,52.229,337.622,43.123,333.47,39.715,333.47,39.715,333.992,37.749,152.093,11.967,151.833,16.763,151.833,16.763,154.993,19.841,154.993,19.841,168.527,20.524,168.527,20.524,177.265,14.572,177.265,14.572,168.56,15.43,168.56,15.43,152.093,11.967,154.993,19.841,154.173,23.417,154.173,23.417,148.191,26.007,148.191,26.007,146.463,23.774,151.857,35.245,156.478,33.796,156.478,33.796,163.328,34.215,163.328,34.215,156.971,36.707,156.971,36.707,151.857,35.245,151.857,35.245,143.556,36.398,91.539,-14.935,89.101,-14.168,89.101,-14.168,86.739,-14.822,86.739,-14.822,83.183,-17.822,83.183,-17.822,78.233,-16.206,78.233,-16.206,76.365,-22.371,76.365,-22.371,82.061,-20.759,82.061,-20.759,86.116,-22.448,86.116,-22.448,87.83,-20.879,78.308,-12.941,78.233,-16.206,78.233,-16.206,79.894,-13.177,226.018,-25.282,222.72,-16.042,222.72,-16.042,229.252,-9.383,229.252,-9.383,233.882,-14.79,233.882,-14.79,234.256,-28.135,234.256,-28.135,234.664,-29.778,222.72,-16.042,233.882,-14.79,237.74,-33.627,234.942,-34.412,234.942,-34.412,230.452,-36.261,230.452,-36.261,230.343,-40.648,230.343,-40.648,224.633,-43.134,224.633,-43.134,220.482,-47.388,220.482,-47.388,228.071,-52.099,228.071,-52.099,229.633,-47.875,229.633,-47.875,230.67,-44.69,230.67,-44.69,233.785,-41.167,233.785,-41.167,240.031,-38.397,240.031,-38.397,241.648,-36.802,230.343,-40.648,233.785,-41.167,94.906,59.011,104.319,58.423,104.319,58.423,111.678,49.212,111.678,49.212,125.709,43.188,125.709,43.188,135.16,41.783,135.16,41.783,139.711,36.803,139.711,36.803,140.264,34.393,281.193,37.605,281.095,39.613,281.095,39.613,279.235,38.784,279.235,38.784,281.193,37.605,281.193,37.605,283.626,36.899,283.626,36.899,284.736,32.69,284.736,32.69,282.52,33.363,282.52,33.363,281.193,37.605,92.56,-74.753,82.971,-76.341,82.971,-76.341,73.797,-74.937,73.797,-74.937,75.679,-71.314,312.492,-33.78,312.121,-43.989,312.121,-43.989,320.19,-40.809,320.19,-40.809,319.485,-32.172,319.485,-32.172,315.323,-32.258,315.323,-32.258,312.492,-33.78,115.312,-9.551,122.148,-2.984,122.148,-2.984,107.966,-.493,107.966,-.493,97.204,-7.033,97.204,-7.033,93.714,-6.275,107.966,-.493,101.965,2.412,101.965,2.412,95.942,4.593,95.942,4.593,98.226,7.333,98.226,7.333,100.244,9.896,176.402,-66.729,184.393,-67.961,184.393,-67.961,189.296,-69.136,189.296,-69.136,191.57,-68.108,191.57,-68.108,195.568,-71.549,195.568,-71.549,188.117,-72.133,188.117,-72.133,189.296,-69.136,241.623,-45.173,246.796,-47.555,246.796,-47.555,244.96,-50.156,244.96,-50.156,240.804,-49.23,240.804,-49.23,241.623,-45.173,216.73,-83.668,341.515,-81.382,341.515,-81.382,325.369,-77.39,325.369,-77.39,216.73,-83.668,269.757,-9.774,266.973,2.707,266.973,2.707,265.868,4.567,265.868,4.567,263.734,12.56,263.734,12.56,254.417,9.375,254.417,9.375,247.728,1.984,247.728,1.984,243.586,-3.694,243.586,-3.694,244.58,-4.692,244.58,-4.692,249.29,-10.567,249.29,-10.567,257.594,-15.725,254.417,9.375,249.29,-10.567,249.29,-10.567,247.785,-16.613,247.785,-16.613,246.756,-18.456,246.756,-18.456,246.026,-20.037,246.026,-20.037,246.396,-23.447,265.868,4.567,257.594,-15.725,257.594,-15.725,260.502,-25,260.502,-25,261.839,-29.867,91.893,14.768,88.596,20.276,88.596,20.276,90.98,20.139,90.98,20.139,92.985,14.209,92.985,14.209,90.596,9.647,90.596,9.647,88.793,7.407,88.793,7.407,81.283,6.35,81.283,6.35,73.724,10.151,74.637,1.714,73.563,2.441,73.563,2.441,72.802,5.605,72.802,5.605,72.46,6.961,72.46,6.961,72.653,8.9,72.653,8.9,73.724,10.151,73.724,10.151,74.093,13.514,74.093,13.514,76.142,15.404,76.142,15.404,77.425,15.597,78.635,-8.202,81.119,-2.397,81.119,-2.397,83.002,-.299,83.002,-.299,81.283,6.35,81.283,6.35,83.784,9.934,83.784,9.934,88.793,7.407,88.793,7.407,85.19,-1.943,85.19,-1.943,86.939,-9.67,85.19,-1.943,84.053,-1.202,84.053,-1.202,83.002,-.299,306.412,-56.735,311.24,-66.203,311.24,-66.203,302.182,-66.182,302.182,-66.182,283.054,-62.188,283.054,-62.188,275.807,-61.494,275.807,-61.494,272.145,-63.669,272.145,-63.669,266.433,-64.724,266.433,-64.724,280.759,-71.428,280.759,-71.428,300.148,-72.91,300.148,-72.91,311.24,-66.203,311.24,-66.203,321.611,-65.366,332.497,33.178,340.751,30.221,340.751,30.221,345.944,28.083,345.944,28.083,2.097,29.09,2.097,29.09,3.309,15.184,3.309,15.184,346.19,15.205,346.19,15.205,341.673,12.173,341.673,12.173,340.365,10.831,340.365,10.831,332.55,6.198,332.55,6.198,326.046,9.875,346.19,15.205,345.944,28.083,345.944,28.083,342.501,24.602,342.501,24.602,341.633,23.566,341.633,23.566,331.753,25.345,331.753,25.345,326.161,25.645,56.08,32.288,58.533,31.884,58.533,31.884,59.741,35.791,59.741,35.791,59.464,40.01,59.464,40.01,56.298,42.578,56.298,42.578,55.731,47.788,55.731,47.788,54.122,48.193,54.122,48.193,51.081,49.861,51.081,49.861,46.199,53.506,46.199,53.506,42.674,55.895,42.674,55.895,43.564,52.763,43.564,52.763,47.267,49.613,47.267,49.613,47.374,44.858,47.374,44.858,47.042,40.956,47.042,40.956,47.822,39.612,47.822,39.612,46.294,38.84,46.294,38.84,44.69,39.663,44.69,39.663,44.916,41.033,44.916,41.033,47.042,40.956,61.646,50.351,63.724,48.409,63.724,48.409,62.165,47.712,62.165,47.712,55.731,47.788,47.267,49.613,41.05,49.228,41.05,49.228,25.915,50.689,6.571,-42.306,16.521,-46.718,16.521,-46.718,22.091,-43.318,22.091,-43.318,22.813,-49.073,22.813,-49.073,17.096,-55.246,17.096,-55.246,16.521,-46.718,16.521,-46.718,2.353,-45.747,2.353,-45.747,6.571,-42.306,102.048,-61.941,87.457,-56.167,87.457,-56.167,86.821,-51.066,18.437,24.584,17.915,30.09,17.915,30.09,19.867,27.264,19.867,27.264,18.437,24.584,18.437,24.584,17.863,21.035,17.863,21.035,22.871,15.346,22.871,15.346,26.349,9.158,26.349,9.158,30.512,2.764,30.512,2.764,28.389,3.188,28.389,3.188,25.358,5.488,25.358,5.488,22.546,6.144,22.546,6.144,18.433,7.575,18.433,7.575,15.736,7.89,15.736,7.89,12.171,7.585,12.171,7.585,359.828,6.863,359.828,6.863,354.988,5.626,354.988,5.626,351.992,6.379,351.992,6.379,350.086,5.381,350.086,5.381,349.291,3.282,349.291,3.282,351.733,1.256,351.733,1.256,355.512,1.78,355.512,1.78,356.598,3.487,356.598,3.487,354.988,5.626,349.291,3.282,345.969,3.82,340.164,-27.044,344.413,-29.622,344.413,-29.622,343.987,-32.54,343.987,-32.54,343.131,-32.876,343.131,-32.876,337.876,-32.346,337.876,-32.346,332.096,-32.989,332.096,-32.989,326.237,-33.026,326.237,-33.026,326.934,-30.898,326.934,-30.898,332.096,-32.989,332.096,-32.989,340.164,-27.044,99.44,-43.196,109.286,-37.097,109.286,-37.097,113.845,-28.369,113.845,-28.369,114.708,-26.804,114.708,-26.804,117.324,-24.86,117.324,-24.86,119.215,-22.88,119.215,-22.88,121.886,-24.304,121.886,-24.304,120.896,-40.003,120.896,-40.003,122.383,-47.337,117.324,-24.86,117.022,-25.937,117.022,-25.937,115.952,-28.955,115.952,-28.955,113.845,-28.369,120.896,-40.003,130.026,-35.308,130.026,-35.308,130.898,-33.186,130.898,-33.186,132.633,-27.71,63.606,-62.474,64.121,-59.302,64.121,-59.302,59.687,-61.4,59.687,-61.4,56.05,-64.807,56.05,-64.807,63.606,-62.474,295.024,18.014,296.847,18.534,296.847,18.534,299.689,19.492,295.262,17.476,296.847,18.534,274.407,-36.762,276.043,-34.385,276.043,-34.385,275.249,-29.828,275.249,-29.828,276.993,-25.422,276.993,-25.422,273.441,-21.059,290.66,-44.459,290.972,-40.616,290.972,-40.616,285.653,-29.88,285.653,-29.88,281.414,-26.991,281.414,-26.991,276.993,-25.422,298.815,-41.868,299.934,-35.276,299.934,-35.276,298.96,-26.299,298.96,-26.299,294.177,-24.884,294.177,-24.884,291.319,-24.509,291.319,-24.509,288.885,-25.257,288.885,-25.257,283.816,-26.297,283.816,-26.297,281.414,-26.991,281.414,-26.991,275.249,-29.828,275.249,-29.828,271.452,-30.424,271.452,-30.424,276.043,-34.385,276.043,-34.385,285.653,-29.88,285.653,-29.88,286.735,-27.67,286.735,-27.67,283.816,-26.297,283.816,-26.297,286.171,-21.741,286.171,-21.741,287.441,-21.024,287.441,-21.024,289.409,-18.953,289.409,-18.953,290.418,-17.847,290.418,-17.847,290.432,-15.955,286.171,-21.741,284.433,-21.107,284.433,-21.107,283.542,-22.745,283.542,-22.745,283.816,-26.297,239.713,-26.114,240.083,-22.622,240.083,-22.622,241.359,-19.805,240.083,-22.622,245.297,-25.593,245.297,-25.593,247.352,-26.432,247.352,-26.432,248.971,-28.216,248.971,-28.216,252.541,-34.293,252.541,-34.293,252.968,-38.047,252.968,-38.047,253.646,-42.361,253.646,-42.361,258.038,-43.239,258.038,-43.239,264.33,-42.998,264.33,-42.998,266.896,-40.127,266.896,-40.127,265.622,-39.03,265.622,-39.03,263.402,-37.104,14.652,-29.357,357.231,-28.13,357.231,-28.13,349.706,-32.532,349.706,-32.532,353.243,-37.818,278.802,-8.244,281.794,-4.748,281.794,-4.748,280.568,-9.053,280.568,-9.053,277.299,-14.566,277.299,-14.566,278.802,-8.244,236.547,15.422,235.388,19.67,235.388,19.67,237.185,18.142,237.185,18.142,239.113,15.662,239.113,15.662,236.547,15.422,236.547,15.422,233.701,10.539,233.701,10.539,236.067,6.426,236.067,6.426,237.704,4.478,237.704,4.478,243.586,-3.694,257.594,-15.725,264.397,-15.399,264.397,-15.399,269.757,-9.774,269.757,-9.774,270.77,-8.18,270.77,-8.18,275.327,-2.899,275.327,-2.899,284.055,4.204,151.984,-.372,148.127,-8.105,148.127,-8.105,157.37,-2.739,157.37,-2.739,157.573,-.637,84.411,21.142,68.98,16.509,68.98,16.509,67.166,15.871,67.166,15.871,64.948,15.628,64.948,15.628,65.734,17.543,65.734,17.543,67.154,19.18,67.154,19.18,81.573,28.608,64.948,15.628,60.17,12.49,60.17,12.49,51.792,9.733,51.792,9.733,60.789,5.989,51.792,9.733,51.203,9.029,51.203,9.029,54.218,.402,272.807,-45.954,276.743,-45.968,276.743,-45.968,277.208,-49.071,28.27,29.579,32.386,34.987,32.386,34.987,34.329,33.847,34.329,33.847,28.27,29.579,252.166,-69.028,238.786,-63.431,238.786,-63.431,229.727,-68.68,229.727,-68.68,252.166,-69.028,334.625,-60.26,349.357,-58.236,349.357,-58.236,7.886,-62.958,7.886,-62.958,5.018,-64.875,5.018,-64.875,359.979,-65.577,359.979,-65.577,336.833,-64.966,336.833,-64.966,334.625,-60.26,183.857,57.033,165.932,61.751,165.932,61.751,165.46,56.382,165.46,56.382,178.458,53.695,178.458,53.695,183.857,57.033,183.857,57.033,193.507,55.96,193.507,55.96,200.981,54.925,200.981,54.925,206.885,49.313,178.458,53.695,176.513,47.779,176.513,47.779,169.62,33.094,169.62,33.094,169.547,31.531,176.513,47.779,167.416,44.498,167.416,44.498,155.582,41.499,167.416,44.498,154.274,42.914,165.932,61.751,142.882,63.062,142.882,63.062,127.566,60.718,127.566,60.718,147.747,59.039,147.747,59.039,165.46,56.382,165.46,56.382,148.026,54.064,148.026,54.064,143.214,51.677,143.214,51.677,134.802,48.042,135.906,47.157,143.214,51.677,236.015,77.794,244.376,75.755,244.376,75.755,230.182,71.834,230.182,71.834,222.676,74.156,222.676,74.156,236.015,77.794,236.015,77.794,251.493,82.037,251.493,82.037,263.054,86.587,263.054,86.587,37.955,89.264,131.176,-54.709,140.528,-55.011,140.528,-55.011,149.216,-54.568,149.216,-54.568,161.692,-49.42,161.692,-49.42,153.684,-42.122,153.684,-42.122,142.675,-40.467,142.675,-40.467,136.999,-43.433,136.999,-43.433,122.383,-47.337,176.465,6.529,177.674,1.765,177.674,1.765,184.976,-.667,184.976,-.667,190.415,-1.449,190.415,-1.449,197.488,-5.539,197.488,-5.539,201.298,-11.161,201.298,-11.161,214.004,-6,214.004,-6,220.765,-5.658,195.544,10.959,193.901,3.397,193.901,3.397,190.415,-1.449,197.488,-5.539,203.673,-.596,203.673,-.596,210.412,1.544,210.412,1.544,221.562,1.893,135.612,-66.396,126.434,-66.137,126.434,-66.137,121.983,-68.617,121.983,-68.617,109.208,-67.957,109.208,-67.957,107.187,-70.499,107.187,-70.499,121.983,-68.617,121.983,-68.617,135.612,-66.396,289.054,21.39,292.176,24.665,292.176,24.665,298.365,24.08,298.365,24.08,300.275,27.754,300.275,27.754,303.942,27.814],I2=[["And","Androm\xE8de",.75,43,1],["Ant","Machine\u2005Pneumatique",156,-36,3],["Aps","Oiseau\u2005de\u2005Paradis",240,-74,3],["Aqr","Verseau",337.5,-5,2],["Aql","Aigle",291,8,1],["Ara","Autel",258,-56,3],["Ari","B\xE9lier",42,22,1],["Aur","Cocher",82.5,37,1],["Boo","Bouvier",223.5,35,1],["Cae","Burin",73.5,-42,3],["Cam","Girafe",84,72,2],["Cnc","Cancer",128.25,27,2],["CVn","Chiens\u2005de\u2005Chasse",192,43,2],["CMa","Grand\u2005Chien",97.5,-26,1],["CMi","Petit\u2005Chien",109.5,5,2],["Cap","Capricorne",315,-22,2],["Car","Car\xE8ne",144,-66,1],["Cas","Cassiop\xE9e",354,55.5,1],["Cen","Centaure",199.5,-40,1],["Cep","C\xE9ph\xE9e",337.5,71,2],["Cet","Baleine",28.5,-5,1],["Cha","Cam\xE9l\xE9on",189,-81,3],["Cir","Compas",217.5,-67,3],["Col","Colombe",85.5,-39,3],["Com","Chevelure\u2005de\u2005B\xE9r\xE9nice",193.5,24,3],["CrA","Couronne\u2005Australe",282,-40,3],["CrB","Couronne\u2005Bor\xE9ale",238.5,32,2],["Crv","Corbeau",186,-19.5,3],["Crt","Coupe",174.75,-15,3],["Cru","Croix\u2005du\u2005Sud",193.5,-62,2],["Cyg","Cygne",307.5,50,1],["Del","Dauphin",309,6,3],["Dor","Dorade",76.5,-64,3],["Dra","Dragon",268.5,64,2],["Equ","Petit\u2005Cheval",320.25,11.5,3],["Eri","Eridan",52.5,-18,1],["For","Fourneau",40.5,-28,3],["Gem","G\xE9meaux",107.25,23.5,1],["Gru","Grue",342,-41.5,3],["Her","Hercule",253.5,35,2],["Hor","Horloge",51,-52,3],["Hya","Hydre\u2005Femelle",150,-22,2],["Hyi","Hydre\u2005M\xE2le",34.5,-72,3],["Ind","Indien",318,-55.5,3],["Lac","L\xE9zard",342,47,3],["Leo","Lion",159,15,1],["LMi","Petit\u2005Lion",157.5,30,3],["Lep","Li\xE8vre",88.5,-25,3],["Lib","Balance",231,-26,2],["Lup","Loup",228.75,-35,3],["Lyn","Lynx",121.5,49,3],["Lyr","Lyre",279,30,2],["Men","Table",82.5,-80,3],["Mic","Microscope",316.5,-37,3],["Mon","Licorne",114.75,-6,2],["Mus","Mouche",195,-73,3],["Nor","R\xE8gle",243,-52,3],["Oct","Octant",300,-80,3],["Oph","Ophiuchus",258,3,2],["Ori","Orion",84,13,1],["Pav","Paon",297,-62,2],["Peg","P\xE9gase",334.5,16,1],["Per","Pers\xE9e",66,45,1],["Phe","Ph\xE9nix",16.5,-43,2],["Pic","Peintre",82.5,-50,3],["Psc","Poissons",19.5,15,2],["PsA","Poisson\u2005Austral",333,-29,2],["Pup","Poupe",111,-46,2],["Pyx","Boussole",132,-24,3],["Ret","R\xE9ticule",55.5,-61,3],["Sge","Fl\xE8che",291,18,3],["Sgr","Sagittaire",292.5,-34,1],["Sco","Scorpion",249,-38,1],["Scl","Sculpteur",1.5,-33,3],["Sct","\xC9cu\u2005de\u2005Sobieski",282,-12.5,3],["Ser","Serpent",232.5,5,3],["Ser","Serpent",280.5,3,3],["Sex","Sextant",157.5,-7,3],["Tau","Taureau",54,15,1],["Tel","T\xE9lescope",277.5,-54,3],["Tri","Triangle",27,34,3],["TrA","Triangle\u2005Austral",240,-67.5,2],["Tuc","Toucan",348,-64,3],["UMa","Grande\u2005Ourse",165,48,1],["UMi","Petite\u2005Ourse",226.5,68,2],["Vel","Voiles",143.25,-46,2],["Vir","Vierge",199.5,-4,1],["Vol","Poisson\u2005Volant",111,-73,3],["Vul","Petit\u2005Renard",295.5,21,3]];var E1=[{id:"st",name:"Stratus",sub:"Couche grise et basse, ciel couvert",alt:"0,4 \xE0 1 km",base:.45,top:1.5,sc:7,cov:.95,shape:[.12,1,.22,2],vs:1.6,wind:.2,evolve:.002},{id:"sc",name:"Stratocumulus",sub:"Bancs gris et blancs en rouleaux",alt:"1 \xE0 2 km",base:1,top:1.95,sc:3.4,cov:.62,shape:[.22,.8,.35,.85],vs:1.9,wind:.25,evolve:.004},{id:"cu",name:"Cumulus",sub:"Petits moutons blancs de beau temps",alt:"1 \xE0 3 km",base:1.3,top:3.1,sc:4.2,cov:.27,shape:[.07,.5,.45,1],vs:1,wind:.25,evolve:.006},{id:"cg",name:"Cumulus bourgeonnants",sub:"Grandes tours blanches d\u2019\xE9t\xE9",alt:"1 \xE0 6 km",base:1.3,top:6.2,sc:8,cov:.26,shape:[.04,.42,.4,1],vs:.85,wind:.22,evolve:.005},{id:"ac",name:"Altocumulus",sub:"Ciel pommel\xE9, petits flocons",alt:"3,5 \xE0 4,5 km",base:3.6,top:4.35,sc:2.8,cov:.55,shape:[.25,.85,.35,.7],vs:1.4,wind:.45,evolve:.005}],Wm=[{id:"ci",name:"Cirrus",sub:"Filaments de glace tr\xE8s hauts",alt:"8 \xE0 10 km"},{id:"cs",name:"Voile d\u2019altitude",sub:"Voile laiteux, halo autour du Soleil",alt:"7 \xE0 9 km"}],w1=[...E1,...Wm],U2=128,F2=`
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
`,O2=`
precision highp float;
precision highp sampler3D;
${cl}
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
`;var oe=200,Je=Math.PI/180;function pe(i,t,e=new U){let n=i*Je,s=t*Je;return e.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n))}function A1(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function z2(i){let t=Math.floor(i),e=i-t,n=e*e*(3-2*e);return A1(t)*(1-n)+A1(t+1)*n}function hl(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=(f,p)=>A1(f*57+p*113),c=l(e,n),h=l(e+1,n),d=l(e,n+1),u=l(e+1,n+1);return(c*(1-o)+h*o)*(1-a)+(d*(1-o)+u*o)*a}function k2(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var ul=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function X2(i,t,e){let n=i.map(a=>a*t),s=.2126*n[0]+.7152*n[1]+.0722*n[2],r=s/t*ll,o=Xm(r,e);if(o>0){let a=.4124*n[0]+.3576*n[1]+.1805*n[2],l=.0193*n[0]+.1192*n[1]+.9505*n[2],c=Math.max(0,s*(1.33*(1+(s+l)/Math.max(a,1e-12))-1.68)/2.58);n=n.map((h,d)=>h*(1-o)+c*q2[d]*o)}return qm(n,1)}var q2=[.74,.92,1.38];function Xm(i,t){let e=Math.sqrt(Math.max(i,1e-7)*Math.max(t,1e-7)),n=(Math.log10(e)-.7)/(-2.3-.7);return Math.min(.85,Math.max(0,n))}function qm(i,t){let e=i[0]*t/.6,n=i[1]*t/.6,s=i[2]*t/.6,r=.59719*e+.35458*n+.04823*s,o=.076*e+.90834*n+.01566*s,a=.0284*e+.13383*n+.83777*s,l=h=>(h*(h+.0245786)-90537e-9)/(h*(.983729*h+.432951)+.238081);return r=l(r),o=l(o),a=l(a),[1.60475*r-.53108*o-.07367*a,-.10208*r+1.10813*o-.00605*a,-.00327*r-.07276*o+1.07602*a].map(h=>(h=Math.min(1,Math.max(0,h)),h<=.0031308?h*12.92:1.055*Math.pow(h,1/2.4)-.055))}var $m=`
varying vec2 vUv;
uniform sampler2D tex;
uniform float La;
uniform float invExposure;
uniform vec3 bgTop;
uniform vec3 bgBottom;
uniform float noShift;
const float CD = ${ll.toFixed(1)};
const vec3 ROD = vec3(${q2.join(",")});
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
`,H2=128,G2=72,Ym=`
${cl}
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
`,Zm=`
varying vec3 vDir;
varying vec3 vView;
void main() {
  vDir = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Jm=`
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
`,V2=`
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
`,W2=`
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
`,Km=`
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
`,jm=`
uniform float alpha;
uniform vec3 color;
varying float vUp;
void main() {
  float a = alpha * smoothstep(-0.01, 0.08, vUp);
  gl_FragColor = vec4(color * a, a);
}
`,Qm=`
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
`,t6=`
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
`,fl=class fl{constructor(t){this.canvas=t;let e=new il({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=bn,e.outputColorSpace=ds,e.shadowMap.enabled=!0,e.shadowMap.type=Ss,e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),this.renderer=e,this.scene=new Vn,this.camera=new dn(70,1,.1,4e3),this.view="field",this.time=0,this.lat=48.85,this.lst=0,this.sun={alt:30,az:180},this.exposure=10,this.lutScale=10,this.lastLutElev=null,this.look={yaw:180,pitch:8,fov:70},this.moon=null,this.moonZoom=1,this.lastLutMoon=null,this.orbit={az:200,el:24,zoom:1};let n=new Hi(new Uint8Array([0,0,0,255]),1,1);n.needsUpdate=!0,this.cloudBlank=n,this.cloudU={cloudTex:{value:n},cloudInv:{value:new Lt(1,1)},cloudTexel:{value:new Lt(1,1)},cloudOn:{value:0},cloudHz:{value:0}},this.cshU={cshTex:{value:null},cshOn:{value:0},cshSpan:{value:.25}},this._buildLut(),this._buildClouds(),this._buildSky(),this._buildStars(),this._buildTerrain(),this._buildVegetation(),this._buildDomeExtras(),this._buildMoon(),this._buildLights(),this._buildPost(),this.cshU.cshTex.value=this.cshRT.texture,this._patchCloudShadow(this.terrain.material),this._patchCloudShadow(this.grass.material),this._patchAllShadows(this.trees),this.labels=[]}_buildLut(){let t={type:ze,format:Ae,minFilter:Me,magFilter:Me,depthBuffer:!1,wrapS:vn,wrapT:vn};this.lutTargets=[0,1,2].map(()=>new xe(H2,G2,t)),this.lutTargetsMoon=[0,1,2].map(()=>new xe(H2,G2,t));let e=new Float32Array(1024*4);for(let r=0;r<1024;r++)e[r*4]=wi[r*3],e[r*4+1]=wi[r*3+1],e[r*4+2]=wi[r*3+2],e[r*4+3]=1;let n=new Hi(e,32,32,Ae,mn);n.minFilter=n.magFilter=be,n.needsUpdate=!0,this.msTex=n,this.lutMat=new Ne({uniforms:{sunElev:{value:0},mode:{value:0},msTex:{value:n},lutScale:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Ym,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.lutScene=new Vn;let s=new le(new _n(2,2),this.lutMat);s.frustumCulled=!1,this.lutScene.add(s),this.lutCam=new xs(-1,1,1,-1,0,1)}_renderLut(t=this.lutTargets,e=this.sun.alt,n=this.lutScale){let s=this.renderer,r=s.getRenderTarget(),o=s.toneMapping;s.toneMapping=bn,this.lutMat.uniforms.sunElev.value=e*Je,this.lutMat.uniforms.lutScale.value=n;for(let a=0;a<3;a++)this.lutMat.uniforms.mode.value=a,s.setRenderTarget(t[a]),s.render(this.lutScene,this.lutCam);s.setRenderTarget(r),s.toneMapping=o}_buildSky(){let t=new Ms(oe,96,64);this.skyMat=new Ne({uniforms:{lutR:{value:this.lutTargets[0].texture},lutM:{value:this.lutTargets[1].texture},lutMS:{value:this.lutTargets[2].texture},lutScale:{value:1},sunDir:{value:new U(0,1,0)},sunAz:{value:0},sunDisk:{value:new U},sunRad:{value:.75*Je},nightGlow:{value:new U(...Jn)},opacity:{value:1},domeMode:{value:0},g:{value:.8},lutRm:{value:this.lutTargetsMoon[0].texture},lutMm:{value:this.lutTargetsMoon[1].texture},lutMSm:{value:this.lutTargetsMoon[2].texture},moonDir:{value:new U(0,1,0)},moonAz:{value:0},moonSky:{value:new U},gBounce:{value:new U},shaftTex:{value:null},shaftK:{value:0},...this.cloudU},vertexShader:Zm,fragmentShader:Jm,side:Oe,depthWrite:!1,transparent:!1}),this.sky=new le(t,this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky)}_buildStars(){let t=T1.length/4,e=new he;e.setAttribute("star",new Yt(T1,4)),e.setAttribute("position",new Yt(new Float32Array(t*3),3)),this.starUniforms={lst:{value:0},lat:{value:0},limMag:{value:-5},pxScale:{value:1},time:{value:0},radius:{value:oe*.985},...this.cloudU},this.stars=new ms(e,new Ne({uniforms:this.starUniforms,vertexShader:V2,fragmentShader:W2,transparent:!0,depthWrite:!1,blending:qi,blendSrc:$i,blendDst:_s,toneMapped:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-5,this.scene.add(this.stars),this.planetLim={value:-5};let n=new he;n.setAttribute("star",new Yt(new Float32Array(20),4)),this.planetBuf=n.attributes.star.array,n.setAttribute("position",new Yt(new Float32Array(15),3)),this.planets=new ms(n,new Ne({uniforms:{...this.starUniforms,limMag:this.planetLim},vertexShader:V2,fragmentShader:W2,transparent:!0,depthWrite:!1,blending:qi,blendSrc:$i,blendDst:_s,toneMapped:!1})),this.planets.frustumCulled=!1,this.planets.renderOrder=-4,this.scene.add(this.planets);let s=new he;s.setAttribute("radec",new Yt(b1,2)),s.setAttribute("position",new Yt(new Float32Array(b1.length/2*3),3)),this.lineUniforms={lst:this.starUniforms.lst,lat:this.starUniforms.lat,radius:{value:oe*.98},alpha:{value:0},color:{value:new wt(.55,.7,1)}},this.constLines=new li(s,new Ne({uniforms:this.lineUniforms,vertexShader:Km,fragmentShader:jm,transparent:!0,depthWrite:!1,blending:qi,blendSrc:$i,blendDst:_s,toneMapped:!1})),this.constLines.frustumCulled=!1,this.constLines.renderOrder=-6,this.scene.add(this.constLines)}setPlanets(t){let e=this.planetBuf;t.forEach((n,s)=>{e[s*4]=n.ra,e[s*4+1]=n.dec,e[s*4+2]=n.mag,e[s*4+3]=n.bv}),this.planets.geometry.attributes.star.needsUpdate=!0}heightAt(t,e){let n=Math.hypot(t,e),s=Math.atan2(e,t),r=ul(95,165,n),o=.5+2.4*(z2(s*3.2+1.3)*.65+z2(s*9.1+7.7)*.35),a=r*o*(.75+.25*hl(t*.05,e*.05)),l=ul(6,40,n)*(1-.6*r)*(hl(t*.035+3,e*.035-2)-.5)*1;return a+l}_buildTerrain(){let n=[];for(let v=0;v<=56;v++)n.push(oe*Math.pow(v/56,1.6));let s=[],r=[],o=[],a=[];this._terrainParam=a;let l=new wt("#5f7f36"),c=new wt("#46692b"),h=new wt("#878a42"),d=new wt("#3b5e2d"),u=new wt;for(let v=0;v<=56;v++)for(let y=0;y<180;y++){let E=y/180*Math.PI*2+v%2*(Math.PI/180),S=n[v],T=Math.cos(E)*S,B=Math.sin(E)*S,A=this.heightAt(T,B);s.push(T,A,B);let D=hl(T*.06,B*.06),P=hl(T*.21+9,B*.21-4);if(u.copy(l).lerp(c,D).lerp(h,Math.max(0,P-.55)*1.4),u.lerp(d,ul(100,170,S)*.6),r.push(u.r,u.g,u.b),a.push(D,P,S),v===0)break}let f=v=>v===0?0:1+(v-1)*180;for(let v=0;v<180;v++)o.push(0,f(1)+(v+1)%180,f(1)+v);for(let v=1;v<56;v++){let y=f(v),E=f(v+1);for(let S=0;S<180;S++){let T=(S+1)%180;o.push(y+S,y+T,E+S),o.push(y+T,E+T,E+S)}}let p=f(56),M=s.length/3;this._terrainSkirt=M;let g=new wt("#6b4a32");for(let v=0;v<180;v++){let y=s[(p+v)*3],E=s[(p+v)*3+2];s.push(y,-oe*.09,E),r.push(g.r*.75,g.g*.75,g.b*.75)}let m=s.length/3;for(let v=0;v<180;v++)s.push(s[(p+v)*3],s[(p+v)*3+1],s[(p+v)*3+2]),r.push(g.r,g.g,g.b);for(let v=0;v<180;v++){let y=(v+1)%180;o.push(m+v,m+y,M+v),o.push(m+y,M+y,M+v)}let x=new he;x.setAttribute("position",new Yt(s,3)),x.setAttribute("color",new Yt(r,3)),x.setIndex(o),x.computeVertexNormals();let _=new le(x,new Dn({vertexColors:!0,flatShading:!0,side:Tn}));_.receiveShadow=!0,this.ground=_,this.scene.add(_),this.terrain=_,this.eyeHeight=this.heightAt(0,0)+1.7}_buildVegetation(){let t=k2(20261215);this.trees=new Ue;let e=new Xn(.16,.24,2.2,6);e.translate(0,1.1,0);let n=new pr(1.5,0),s=new gs(.9,4.6,7),r=new Dn({color:"#6e5136",flatShading:!0}),o=["#2f5427","#3b602c","#466528","#2a4c24"].map(x=>new Dn({color:x,flatShading:!0})),a=(x,_,v,y)=>{let E=_*Je,S=Math.sin(E)*x,T=-Math.cos(E)*x,B=new Ue,A=new le(e,r);B.add(A);let D;y==="poplar"?(D=new le(s,o[Math.floor(t()*4)]),D.position.y=3.6):(D=new le(n,o[Math.floor(t()*4)]),D.position.y=2.9,D.scale.set(1,.85+t()*.3,1),D.rotation.y=t()*6),B.add(D),B.traverse(P=>{P.isMesh&&(P.castShadow=!0,P.receiveShadow=!0)}),B.position.set(S,this.heightAt(S,T)-.1,T),B.scale.setScalar(v),B.userData.base=v,this.trees.add(B)};a(24,352,1.7,"round"),a(58,196,1.2,"round"),a(63,203,1,"round"),a(55,189,.85,"round");for(let x=0;x<6;x++)a(96+x*1.5,14+x*5,1.2+t()*.2,"poplar");for(let x=0;x<7;x++)a(125+t()*40,150+t()*60,1.3+t()*.6,t()>.5?"round":"poplar");for(let x=0;x<6;x++)a(130+t()*40,325+t()*45,1.4+t()*.6,"round");this.scene.add(this.trees),this.vegSets={M:[...this.trees.children]},this.biome="M",this.groundAlb=.2;let l=new he;l.setAttribute("position",new Yt([-.025,0,0,.025,0,0,0,1,.01],3)),l.setAttribute("normal",new Yt([0,.4,1,0,.4,1,0,.6,1],3));let c=2600;this._grassParam=[];let h=new lo(l,new Dn({side:Tn}),c),d=new ne,u=new Cn,f=new U,p=new U,M=new Gn,g=[new wt("#4f7a2c"),new wt("#62853a"),new wt("#3f6527"),new wt("#857f3e")],m=new wt;for(let x=0;x<c;x++){let _=2.6+Math.pow(t(),1.6)*26,v=t()*Math.PI*2;p.set(Math.cos(v)*_,0,Math.sin(v)*_),p.y=this.heightAt(p.x,p.z),M.set((t()-.5)*.5,t()*Math.PI,(t()-.5)*.5),u.setFromEuler(M);let y=.2+t()*.45;f.set(1+t(),y,1),d.compose(p,u,f),h.setMatrixAt(x,d);let E=Math.floor(t()*4),S=.85+t()*.3;m.copy(g[E]).multiplyScalar(S),h.setColorAt(x,m),this._grassParam.push({p:p.clone(),q:u.clone(),sx:f.x,h:y,ci:E,br:S})}this._grassN=c,h.frustumCulled=!1,this.grass=h,this.scene.add(h)}_vegSet(t){if(this.vegSets[t])return this.vegSets[t];let e=k2(777+t.charCodeAt(0)),n=d=>new Dn({color:d,flatShading:!0}),s=[],r=(d,u,f,p,M=.1)=>{let g=f*Je,m=Math.sin(g)*u,x=-Math.cos(g)*u;d.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),d.position.set(m,this.heightAt(m,x)-M,x),d.rotation.y=e()*6.28,d.scale.setScalar(p),d.userData.base=p,s.push(d)},o=this._vegGeo||(this._vegGeo={trunk:new Xn(.16,.24,2.2,6).translate(0,1.1,0),thin:new Xn(.1,.16,2.6,6).translate(0,1.3,0),ico:new pr(1.5,0),cone:new gs(1,1,7),rock:new po(1,0),frond:new gs(.35,2.6,4).rotateX(Math.PI/2).translate(0,0,1.3).scale(1,.25,1),seg:new Xn(.13,.17,1.1,6).translate(0,.55,0)}),a=(d,u)=>new le(d,u),l=(d,u=1)=>{let f=a(o.rock,d);f.scale.set(u*(.8+e()*.6),.45+e()*.4,u*(.7+e()*.6)),f.rotation.set(e(),e()*6,e()*.4);let p=new Ue;return p.add(f),p},c=(d,u)=>{let f=new Ue,p=a(o.trunk,u);p.scale.set(.8,.6,.8),f.add(p);let M=d[Math.floor(e()*d.length)];return[[1.3,2.2,1.5],[1,1.9,2.6],[.65,1.6,3.6]].forEach(([g,m,x])=>{let _=a(o.cone,M);_.scale.set(g,m,g),_.position.y=x,f.add(_)}),f},h=(d,u=1)=>{let f=new Ue,p=a(o.ico,d[Math.floor(e()*d.length)]);return p.scale.set(.55*u,.35*u,.55*u),p.position.y=.3*u,p.rotation.y=e()*6,f.add(p),f};if(t==="D"){let d=[n("#9a6d48"),n("#b5845a"),n("#7f5a3c")];r(l(d[0],2.2),26,350,1.2),r(l(d[1],1.4),30,358,.9);for(let u=0;u<5;u++)r(l(d[u%3],1+e()),55+e()*20,185+e()*30,1+e());for(let u=0;u<4;u++)r(h([n("#7c7a4a"),n("#8a7d52")],.9),18+e()*40,e()*360,1);for(let u=0;u<8;u++)r(l(d[u%3],2+e()*2),120+e()*50,e()*360,1.5+e())}else if(t==="S"){let d=[n("#5d6a2c"),n("#6d7434"),n("#4f5c28")],u=n("#5e4630"),f=()=>{let p=new Ue;p.add(a(o.thin,u));let M=a(o.ico,d[Math.floor(e()*3)]);return M.scale.set(1.9,.38,1.7),M.position.y=2.8,p.add(M),p};r(f(),26,352,1.6),r(f(),60,196,1.2),r(f(),66,205,1);for(let p=0;p<7;p++)r(h([n("#7a7a3c"),n("#8a8044"),n("#6a6c34")],1.2),25+e()*60,e()*360,1+e()*.6);for(let p=0;p<6;p++)r(f(),120+e()*50,140+e()*80,1.3+e()*.5);for(let p=0;p<4;p++)r(f(),130+e()*40,320+e()*50,1.3+e()*.5)}else if(t==="T"){let d=[n("#3f7d2a"),n("#4d8c2f"),n("#35702a")],u=n("#7a6247"),f=[n("#2c6324"),n("#367028"),n("#2a5a22")],p=()=>{let g=new Ue,m=(e()-.5)*.35,x=0,_=0;for(let y=0;y<4;y++){let E=a(o.seg,u);E.position.set(_,x,0),E.rotation.z=m*(y+1)*.5,g.add(E),x+=1.05,_-=Math.sin(m*(y+1)*.5)*1.05}let v=d[Math.floor(e()*3)];for(let y=0;y<8;y++){let E=a(o.frond,v);E.position.set(_,x,0),E.rotation.set(.35+e()*.25,y/8*6.28+e()*.3,0,"YXZ"),g.add(E)}return g},M=()=>{let g=new Ue;g.add(a(o.trunk,u));let m=a(o.ico,f[Math.floor(e()*3)]);return m.position.y=3,m.scale.set(1.3,1,1.3),g.add(m),g};r(p(),22,352,1.5),r(p(),26,6,1.2),r(M(),58,196,1.3),r(p(),62,204,1.1),r(M(),55,189,1);for(let g=0;g<8;g++)r(e()>.5?p():M(),100+e()*60,10+e()*60,1.3+e()*.4);for(let g=0;g<10;g++)r(M(),120+e()*50,140+e()*90,1.6+e()*.6);for(let g=0;g<8;g++)r(e()>.4?M():p(),125+e()*45,300+e()*60,1.5+e()*.5)}else if(t==="B"){let d=[n("#1f3a24"),n("#24402a"),n("#2b4a2c"),n("#1b3320")],u=n("#4e3a29");r(c(d,u),24,352,1.6);for(let f=0;f<5;f++)r(c(d,u),52+e()*14,185+e()*25,1+e()*.4);for(let f=0;f<4;f++)r(h([n("#4a5a30"),n("#55603a")],.9),15+e()*30,e()*360,1);for(let f=0;f<70;f++)r(c(d,u),95+e()*75,e()*360,1.4+e()*.9)}else if(t==="N"){let d=[n("#6e6c66"),n("#85827a"),n("#5c5a55")],u=[n("#2b3f2a"),n("#33472e")],f=n("#4e3a29");r(l(d[0],1.8),24,352,1.1);for(let p=0;p<9;p++)r(l(d[p%3],1+e()),20+e()*60,e()*360,.8+e());for(let p=0;p<6;p++)r(h([n("#6b6a42"),n("#7a6a44"),n("#5d6a3e")],.7),10+e()*40,e()*360,1);for(let p=0;p<6;p++)r(c(u,f),110+e()*60,150+e()*70,.7+e()*.4)}else if(t==="P"){let d=[n("#e9f2fb"),n("#d4e6f6"),n("#bfd8ef")],u=f=>{let p=new Ue,M=a(o.rock,d[Math.floor(e()*3)]);return M.scale.set(f*(.8+e()*.7),f*(.5+e()*.6),f*(.7+e()*.6)),M.rotation.set(e()*.5,e()*6,e()*.5),p.add(M),p};r(u(1.6),24,350,1.2,.3),r(u(1),28,2,1,.3);for(let f=0;f<6;f++)r(u(1.2),45+e()*30,170+e()*60,1+e(),.3);for(let f=0;f<14;f++)r(u(2+e()*2),100+e()*70,e()*360,1.5+e(),.5)}return this.vegSets[t]=s,s}setBiome(t){if(!t||t===this.biome)return;this.biome=t;let e={M:["#5f7f36","#46692b","#878a42","#3b5e2d","#6b4a32",.2],D:["#d6ad74","#c79a60","#e3c38f","#bb8a5c","#a8764a",.35],S:["#a9995a","#96884c","#c2ac6a","#7d7547","#8a6a45",.25],T:["#4c8a2d","#3b7726","#689a36","#2f6829","#7a4a2e",.17],B:["#4a5a34","#3a4a2b","#66664a","#24392a","#5a4532",.15],N:["#86826a","#6e6b56","#e6ecf2","#8e9496","#5e5445",.3],P:["#dfe7f0","#cbd8e6","#b4c9de","#e6edf5","#9fb6cc",.75]}[t],n=new wt(e[0]),s=new wt(e[1]),r=new wt(e[2]),o=new wt(e[3]),a=new wt(e[4]);this.groundAlb=e[5];let l=this.terrain.geometry.attributes.color,c=this._terrainParam,h=new wt,d=c.length/3;for(let _=0;_<d;_++){let v=c[_*3],y=c[_*3+1],E=c[_*3+2];h.copy(n).lerp(s,v).lerp(r,Math.max(0,y-.55)*(t==="N"?2.2:1.4)),h.lerp(o,ul(100,170,E)*.6),l.setXYZ(_,h.r,h.g,h.b)}for(let _=this._terrainSkirt;_<l.count;_++){let v=_<this._terrainSkirt+(l.count-this._terrainSkirt)/2?.75:1;l.setXYZ(_,a.r*v,a.g*v,a.b*v)}l.needsUpdate=!0;let u={M:[1,1,["#4f7a2c","#62853a","#3f6527","#857f3e"]],D:[.05,.6,["#a8945e","#b39d66","#968455","#8c7d50"]],S:[1,1,["#b7a157","#c7b268","#9a8a48","#a8925a"]],T:[1,1.2,["#3f8a2a","#52a034","#2f7524","#6aa83a"]],B:[.6,.7,["#566a38","#47592e","#6e7448","#3c4d2a"]],N:[.35,.45,["#8a8458","#7a7650","#9c9468","#6c6a4a"]],P:[0,1,["#fff","#fff","#fff","#fff"]]}[t],f=u[2].map(_=>new wt(_)),p=new ne,M=new U,g=new wt;this._grassParam.forEach((_,v)=>{M.set(_.sx,_.h*u[1],1),p.compose(_.p,_.q,M),this.grass.setMatrixAt(v,p),this.grass.setColorAt(v,g.copy(f[_.ci]).multiplyScalar(_.br))}),this.grass.count=Math.round(this._grassN*u[0]),this.grass.instanceMatrix.needsUpdate=!0,this.grass.instanceColor.needsUpdate=!0;let m=this._vegSet(t);for(;this.trees.children.length;)this.trees.remove(this.trees.children[0]);let x=this.view==="dome";m.forEach(_=>{_.scale.setScalar(_.userData.base*(x?2.2:1)),this.trees.add(_)}),this._patchAllShadows(this.trees),this.shadowDirty=!0,this.resky=!0,this._lastArgs&&this.setSky(this._lastArgs)}_buildDomeExtras(){this.domeGroup=new Ue,this.domeGroup.visible=!1,this.scene.add(this.domeGroup);let t=new Pn({color:16777215,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1}),e=[],n=new U,s=new U;for(let M of[30,60])for(let g=0;g<360;g+=3)e.push(pe(M,g,n).clone().multiplyScalar(oe),pe(M,g+3,s).clone().multiplyScalar(oe));for(let M=0;M<360;M+=45)for(let g=0;g<90;g+=3)e.push(pe(g,M,n).clone().multiplyScalar(oe),pe(g+3,M,s).clone().multiplyScalar(oe));this.domeGrid=new li(new he().setFromPoints(e),t),this.domeGrid.renderOrder=5,this.domeGroup.add(this.domeGrid);let r=[];for(let M=0;M<=360;M+=2)r.push(pe(0,M,n).clone().multiplyScalar(oe*1.002).setY(this.heightAt(0,0)+.5));let o=new ps(new he().setFromPoints(r),new Pn({color:16777215,transparent:!0,opacity:.35,toneMapped:!1}));this.domeGroup.add(o);let a=new Ms(oe*.04,32,16);this.sunMat=new hr({color:16777215,toneMapped:!1}),this.sunBall=new le(a,this.sunMat),this.sunBall.renderOrder=8,this.domeGroup.add(this.sunBall);let l=e6();this.sunGlow=new lr(new fs({map:l,color:16764006,transparent:!0,depthWrite:!1,blending:yo,toneMapped:!1})),this.sunGlow.scale.setScalar(oe*.26),this.sunGlow.renderOrder=9,this.domeGroup.add(this.sunGlow),this.sunRay=new ps(new he().setFromPoints([new U,new U(0,1,0)]),new mo({color:16769162,dashSize:6,gapSize:4,transparent:!0,opacity:.85,toneMapped:!1})),this.sunRay.renderOrder=7,this.domeGroup.add(this.sunRay);let c=new Ue,h=new Dn({color:"#e8664a",flatShading:!0}),d=new Dn({color:"#f2c9a0",flatShading:!0}),u=new le(new Xn(.22,.3,1.1,8),h);u.position.y=.85;let f=new le(new Xn(.2,.18,.5,8),new Dn({color:"#3b4a6b"}));f.position.y=.25;let p=new le(new Ms(.2,12,8),d);p.position.y=1.58,c.add(u,f,p),c.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),c.scale.setScalar(7),c.position.y=this.heightAt(0,0),this.person=c,this.domeGroup.add(c),this.pathGeo=new he,this.path=new li(this.pathGeo,new Pn({vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),this.path.renderOrder=6,this.path.frustumCulled=!1,this.scene.add(this.path),this.hourDots=new ms(new he,new ur({color:16771504,size:7,sizeAttenuation:!1,transparent:!0,depthWrite:!1,toneMapped:!1})),this.hourDots.renderOrder=6,this.hourDots.frustumCulled=!1,this.scene.add(this.hourDots),this.nightPathGeo=new he,this.nightPath=new li(this.nightPathGeo,new Pn({color:new wt(1.25,.98,.5),transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.nightPath.renderOrder=7,this.nightPath.frustumCulled=!1,this.scene.add(this.nightPath),this._buildGhost()}_buildGhost(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,214,120,0.55)"),n.addColorStop(.55,"rgba(255,190,90,0.28)"),n.addColorStop(.62,"rgba(255,190,90,0.0)"),n.addColorStop(.75,"rgba(255,190,90,0.10)"),n.addColorStop(1,"rgba(255,190,90,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),e.setLineDash([9,7]),e.lineWidth=4,e.strokeStyle="rgba(255,226,160,0.95)",e.beginPath(),e.arc(64,64,38,0,Math.PI*2),e.stroke();let s=new dr(t);s.colorSpace=sn,this.ghost=new lr(new fs({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ghost.renderOrder=20,this.ghost.visible=!1,this.scene.add(this.ghost),this.ghostLineGeo=new he,this.ghostLine=new li(this.ghostLineGeo,new Pn({color:new wt(1.3,1.05,.6),transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ghostLine.renderOrder=19,this.ghostLine.frustumCulled=!1,this.ghostLine.visible=!1,this.scene.add(this.ghostLine),this.ghostOn=!0,this.nightPathOn=!0,this._ghostKey=""}_updateGhost(){let t=this.ghostOn&&this.view!=="moon"&&this.sun.alt<-.833;if(this.ghost.visible=this.ghostLine.visible=t,!t)return;let e=this.view!=="dome",n=e?oe*.97:oe,s=e?this.sky.position:new U,r=this.sun.alt,o=this.sun.az;this.ghost.position.copy(pe(r,o).multiplyScalar(n)).add(s),this.ghost.scale.setScalar(e?n*.075:oe*.2);let a=r.toFixed(2)+":"+o.toFixed(2)+":"+this.view;if(a!==this._ghostKey){this._ghostKey=a;let l=[],c=new U,h=new U,d=r+(e?2.4:6);for(let u=0;u>d;u-=2.4){let f=Math.max(d,u-1.2);pe(u,o,c).multiplyScalar(n),pe(f,o,h).multiplyScalar(n),l.push(c.x,c.y,c.z,h.x,h.y,h.z)}this.ghostLineGeo.setAttribute("position",new Yt(l,3)),this.ghostLineGeo.computeBoundingSphere()}this.ghostLine.position.copy(s)}ghostScreen(){if(!this.ghost.visible)return null;let t=this.ghost.position,e=t.clone().project(this.camera),n=new U;this.camera.getWorldDirection(n);let s=t.clone().sub(this.camera.position).dot(n)>0;return{x:e.x*.5+.5,y:-e.y*.5+.5,front:s}}_buildMoon(){let t=new Mo().load("assets/moon.jpg",()=>{this.onTexture&&this.onTexture()});t.colorSpace=Zn,t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),t.wrapS=us,this.moonUniforms={map:{value:t},center:{value:new U},axR:{value:new U(1,0,0)},axU:{value:new U(0,1,0)},size:{value:1},lightV:{value:new U(0,0,1)},rotN:{value:0},radScale:{value:new U},surge:{value:1},esScale:{value:0},vmax:{value:1},glare:{value:0},fade:{value:1},...this.cloudU},this.moonMesh=new le(new _n(2,2),new Ne({uniforms:this.moonUniforms,vertexShader:Qm,fragmentShader:t6,transparent:!0,depthWrite:!0,blending:qi,blendSrc:$i,blendDst:$i,toneMapped:!1})),this.moonMesh.frustumCulled=!1,this.moonMesh.renderOrder=-8,this.moonMesh.visible=!1,this.scene.add(this.moonMesh),this.moonPathGeo=new he,this.moonPath=new li(this.moonPathGeo,new Pn({color:new wt(1.15,1.22,1.45),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),this.moonPath.renderOrder=6,this.moonPath.frustumCulled=!1,this.scene.add(this.moonPath)}setMoonPath(t,e){let n=[],s=new U,r=new U;for(let o=1;o<t.length;o++){let a=t[o-1],l=(t[o-1]+t[o])/2;if(a<0&&l<0)continue;let c=e[o-1],h=e[o];h-c>180?h-=360:c-h>180&&(h+=360),pe(Math.max(a,0),c,s).multiplyScalar(oe*.993),pe(Math.max(l,0),(c+h)/2,r).multiplyScalar(oe*.993),n.push(s.x,s.y,s.z,r.x,r.y,r.z)}this.moonPathGeo.setAttribute("position",new Yt(n,3)),this.moonPathGeo.computeBoundingSphere()}setMoon(t){this.moon=t}_updateMoonMesh(){let t=this.moon,e=this.moonUniforms;if(!t){this.moonMesh.visible=!1;return}let n=this.view,s=pe(t.alt,t.az),r=oe*.97,o=n==="dome"?s.clone().multiplyScalar(r):s.clone().multiplyScalar(r).add(this.sky.position),a=n==="dome"?Math.atan(.06):.75*Je*(t.semi/.259);e.size.value=r*Math.tan(a)*4,e.center.value.copy(o);let l=o.clone().sub(this.camera.position).normalize(),c=new U(0,1,0);Math.abs(l.y)>.995&&(c=new U(0,0,-1));let h=new U().crossVectors(l,c).normalize(),d=new U().crossVectors(h,l);e.axR.value.copy(h),e.axU.value.copy(d);let u=pe(this.sun.alt,this.sun.az),f=t.dist/1495978707e-1,p=u.clone().sub(s.clone().multiplyScalar(f)).normalize();e.lightV.value.set(p.dot(h),p.dot(d),-p.dot(l));let M=pe(t.poleAlt,t.poleAz),g=Math.atan2(-M.dot(h),M.dot(d));if(n==="moon"){let x=Math.cos(g),_=Math.sin(g),v=e.lightV.value.x,y=e.lightV.value.y;e.lightV.value.x=x*v+_*y,e.lightV.value.y=-_*v+x*y,e.rotN.value=0}else e.rotN.value=g;let m=!0;n==="dome"?m=t.geoAlt>-1:n==="field"&&(m=t.alt>-1.5),this.moonMesh.visible=m}_buildLights(){this.sunLight=new vo(16777215,1),this.sunLight.castShadow=!0;let t=this.sunLight.shadow.camera;t.left=-110,t.right=110,t.top=110,t.bottom=-110,t.near=1,t.far=700,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-8e-4,this.sunLight.shadow.normalBias=.4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemi=new xo(8956671,3359778,1),this.scene.add(this.hemi),this.domeAmbient=new _o(9414399,0),this.scene.add(this.domeAmbient),this.fog=new io(11189196,.0032),this.scene.fog=this.fog}_buildPost(){this.rt=new xe(4,4,{type:ze,samples:4}),this.postMat=new Ne({uniforms:{tex:{value:this.rt.texture},La:{value:1e3},invExposure:{value:.1},bgTop:{value:new U(.16,.19,.36)},bgBottom:{value:new U(.03,.04,.08)},noShift:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:$m,depthTest:!1,depthWrite:!1}),this.postScene=new Vn;let t=new le(new _n(2,2),this.postMat);t.frustumCulled=!1,this.postScene.add(t)}_buildClouds(){this.cloudsActive=!1,this.cloudScale=.5,this.cloudExpo=1,this.cloudVer=0,this.cloudSig=null,this.probe={T:1,avgT:1,avgC:[0,0,0],t:0},this.cloudRT=new xe(4,4,{type:ze,format:Ae,minFilter:Me,magFilter:Me,depthBuffer:!1}),this.probeRT=new xe(9,1,{type:Pe,format:Ae,minFilter:be,magFilter:be,depthBuffer:!1}),this.probeBuf=new Uint8Array(36);let t=()=>[0,1,2,3,4].map(()=>new fe);this.cloudMat=new Ne({uniforms:{noiseTex:{value:null},msTex:{value:this.msTex},projInv:{value:new ne},camWorld:{value:new ne},probe:{value:0},lGeo:{value:t()},lShape:{value:t()},lWind:{value:t()},keyDir:{value:new U(0,1,0)},keyCol:{value:new U},skyAmb:{value:new U},gndAmb:{value:new U},flat1:{value:new fe},flat2:{value:new fe},uQ:{value:1},passJit:{value:0},uvJit:{value:new Lt},phaseN:{value:0},phase:{value:0},phaseOff:{value:new Lt},accSize:{value:new Lt(1,1)},shMode:{value:0},shSpan:{value:.25}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:O2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.cloudScene=new Vn;let e=new le(new _n(2,2),this.cloudMat);e.frustumCulled=!1,this.cloudScene.add(e),this.cloudQ="normal",this.refining=!1,this.acc={P:0,on:!1},this.accRT=new xe(4,4,{type:ze,format:Ae,minFilter:Me,magFilter:Me,depthBuffer:!1}),this.phaseRT=new xe(4,4,{type:ze,format:Ae,minFilter:be,magFilter:be,depthBuffer:!1}),this.scatterMat=new Ne({uniforms:{tex:{value:null},n:{value:3},off:{value:new Lt},psize:{value:new Lt(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tex; uniform float n; uniform vec2 off; uniform vec2 psize;
        void main() {
          vec2 f = floor(gl_FragCoord.xy);
          vec2 m = mod(f, n);
          if (abs(m.x - off.x) + abs(m.y - off.y) > 0.5) discard;
          gl_FragColor = texture2D(tex, (floor(f / n) + 0.5) / psize);
        }`,depthTest:!1,depthWrite:!1,blending:qi,blendSrc:To,blendDst:bo,blendSrcAlpha:To,blendDstAlpha:bo}),this.scatterScene=new Vn;let n=new le(new _n(2,2),this.scatterMat);n.frustumCulled=!1,this.scatterScene.add(n),this.shaftRT=new xe(4,4,{type:Pe,format:Ae,minFilter:Me,magFilter:Me,depthBuffer:!1}),this.shaftMat=new Ne({uniforms:{cTex:{value:null},sunUV:{value:new Lt}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv; uniform sampler2D cTex; uniform vec2 sunUV;
        void main() {
          vec2 dv = sunUV - vUv;
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          float acc = 0.0;
          for (int i = 0; i < 40; i++) {
            vec2 u = vUv + dv * ((float(i) + j) / 40.0);
            acc += (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) ? 1.0 : texture2D(cTex, u).a;
          }
          gl_FragColor = vec4(acc / 40.0, 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.shaftScene=new Vn;let s=new le(new _n(2,2),this.shaftMat);s.frustumCulled=!1,this.shaftScene.add(s),this.cshRT=new xe(64,64,{type:Pe,format:Ae,minFilter:Me,magFilter:Me,depthBuffer:!1}),this.cshVer=-1,this.cshT=0}warmStep(){if(this._warmDone||performance.now()-(this.lastInput||0)<400)return!1;let t=this.renderer;if(!this._warmQ){let n=c=>new xe(4,4,Object.assign({depthBuffer:!1},c)),s={type:ze,format:Ae},r=this._warmRT={main:new xe(4,4,{type:ze,samples:4}),half:n(s),byte:n({type:Pe,format:Ae})},o=(c,h)=>()=>{let d={fog:this.scene.fog,side:this.skyMat.side,tr:this.skyMat.transparent,cast:this.sunLight.castShadow,vis:[]};this.scene.traverse(u=>{u.visible||(d.vis.push(u),u.visible=!0)}),this.scene.fog=c?null:this.fog,this.skyMat.side=c?qn:Oe,this.skyMat.transparent=c,this.sunLight.castShadow=h,h&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(r.main),t.compile(this.scene,this.camera),t.render(this.scene,this.camera),d.vis.forEach(u=>u.visible=!1),this.scene.fog=d.fog,this.skyMat.side=d.side,this.skyMat.transparent=d.tr,this.sunLight.castShadow=d.cast,this.skyMat.needsUpdate=!0,this.shadowDirty=!0},a=(c,h,d,u)=>()=>{d&&d(),t.setRenderTarget(h);let f=t.autoClear;t.autoClear=!u,t.render(c,this.lutCam),t.autoClear=f,u&&u()},l=this.cloudMat;this._warmQ=[o(!1,!0),o(!1,!1),o(!0,!0),o(!0,!1),a(this.cloudScene,r.half,()=>l.blending=$n),a(this.cloudScene,r.byte,()=>{l.uniforms.shMode.value=1},null),()=>{l.uniforms.shMode.value=0},a(this.scatterScene,r.half,()=>{this.scatterMat.uniforms.tex.value=r.byte.texture},()=>{}),a(this.shaftScene,r.byte,()=>{this.shaftMat.uniforms.cTex.value=r.half.texture}),()=>this._makeNoise()],this._warmQ=this._warmQ.map(c=>()=>{let h=t.getRenderTarget();c(),t.setRenderTarget(h)})}let e=this._warmQ.shift();return e&&e(),this._warmQ.length||(this._warmDone=!0,Object.values(this._warmRT).forEach(n=>n.dispose()),this._warmRT=null,this.cloudSig=null),!0}refineReady(){let t=performance.now();return this.refining&&t-(this.lastInput||0)>600&&t-(this._cloudLast||0)>350}setCloudQuality(t){this.cloudQ=t,this.cloudMat.uniforms.uQ.value=t==="high"?2:t==="normal"?1:0,this.cloudSig=null,this.cshVer=-1,this.resky=!0}_patchCloudShadow(t){if(!t||t.userData.csh)return;t.userData.csh=!0;let e=this.cshU;t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCshW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
  vec4 cshW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  cshW = instanceMatrix * cshW;
  #endif
  vCshW = (modelMatrix * cshW).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCshW;
uniform sampler2D cshTex;
uniform float cshOn;
uniform float cshSpan;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  if (cshOn > 0.5) {
    float tc = texture2D(cshTex, vec2(0.5)).r;
    float tx = texture2D(cshTex, vCshW.xz / (cshSpan * 2000.0) + 0.5).r;
    reflectedLight.directDiffuse *= min((tx + 0.03) / (tc + 0.03), 1.0 / max(tc, 0.05));
  }`)},t.needsUpdate=!0}_patchAllShadows(t){t.traverse(e=>{e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>this._patchCloudShadow(n))})}_makeNoise(){if(this.noiseRT)return;let t=this.renderer,e=U2,n=()=>new Array(33).fill(0),s=new Ne({uniforms:{zSlice:{value:0},useCdf:{value:0},cdfR:{value:n()},cdfG:{value:n()},cdfB:{value:n()},cdfA:{value:n()}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:F2,depthTest:!1,depthWrite:!1}),r=new Vn,o=new le(new _n(2,2),s);o.frustumCulled=!1,r.add(o);let a=t.getRenderTarget(),l=64,c=new xe(l,l,{type:Pe,depthBuffer:!1}),h=[0,1,2,3].map(()=>new Float64Array(256)),d=new Uint8Array(l*l*4);for(let M of[.07,.31,.58,.86]){s.uniforms.zSlice.value=M,t.setRenderTarget(c),t.render(r,this.lutCam),t.readRenderTargetPixels(c,0,0,l,l,d);for(let g=0;g<l*l;g++)for(let m=0;m<4;m++)h[m][d[g*4+m]]++}c.dispose();let u=h.map(M=>{let g=M.reduce((v,y)=>v+y,0),m=new Float64Array(256),x=0;for(let v=0;v<256;v++)x+=M[v],m[v]=x/g;let _=[];for(let v=0;v<=32;v++)_.push(m[Math.min(255,Math.round(v/32*255))]);return _[0]=0,_});["cdfR","cdfG","cdfB","cdfA"].forEach((M,g)=>{s.uniforms[M].value=u[g]}),s.uniforms.useCdf.value=1;let f=new eo(e,e,e,{type:Pe,format:Ae,depthBuffer:!1}),p=f.texture;p.minFilter=p.magFilter=Me,p.wrapS=p.wrapT=p.wrapR=us,p.generateMipmaps=!1;for(let M=0;M<e;M++)s.uniforms.zSlice.value=(M+.5)/e,t.setRenderTarget(f,M),t.render(r,this.lutCam);t.setRenderTarget(a),s.dispose(),this.noiseRT=f,this.cloudMat.uniforms.noiseTex.value=p}setClouds(t,e,n){let s=!!t&&Object.keys(t).some(h=>t[h]);s&&this._makeNoise();let r=s!==this.cloudsActive||JSON.stringify(t)+e!==this._cloudKey;if(this.cloudsActive=s,this._cloudKey=JSON.stringify(t)+e,!s)return;let o=this.cloudMat.uniforms,a=.35+1.3*e;E1.forEach((h,d)=>{let u=!!t[h.id],f=h.sc*8,p=h.wind*n%f;o.lGeo.value[d].set(h.base,h.top,h.sc,u?Math.min(1,h.cov*a):0),o.lShape.value[d].set(h.shape[0],h.shape[1],h.shape[2],h.shape[3]),o.lWind.value[d].set(p*.94,p*.34,h.evolve*n%1,h.vs)});let l=240,c=480;o.flat1.value.set(t.ci?.45+1.1*e:0,.7*n%l,.12*n%l,0),o.flat2.value.set(t.cs?.35+1.2*e:0,.5*n%c,.1*n%c,0),r&&(this.probe.t=0)}_cloudProbe(){let t=this.renderer,e=t.getRenderTarget(),n=this.cloudMat.uniforms;n.probe.value=1,t.setRenderTarget(this.probeRT),t.render(this.cloudScene,this.lutCam);let s=!this._probedOnce||!t.readRenderTargetPixelsAsync;if(this.probe.t=performance.now(),s)t.readRenderTargetPixels(this.probeRT,0,0,9,1,this.probeBuf),this._probedOnce=!0,this._probeDecode(this.probeBuf);else if(this._probeBusy)this.probePending=!0;else{this._probeBusy=!0;let r=new Uint8Array(36);t.readRenderTargetPixelsAsync(this.probeRT,0,0,9,1,r).then(()=>{if(this._probeBusy=!1,!this.cloudsActive)return;let o=this.probe;this._probeDecode(r);let a=this.probe;Math.max(Math.abs(a.T-o.T),Math.abs(a.avgT-o.avgT),...a.avgC.map((c,h)=>Math.abs(c-o.avgC[h])/Math.max(1e-4,o.avgC[h]+c)))>.003&&(this.resky=!0)},()=>{this._probeBusy=!1})}t.setRenderTarget(e),n.probe.value=0}_probeDecode(t){let e=a=>{let l=Math.min(a/255,.995);return l/(1-l)},n=[0,1,.75,.75,.75,.45,.45,.45,.45],s=0,r=0,o=[0,0,0];for(let a=1;a<9;a++){s+=n[a],r+=t[a*4+3]/255*n[a];for(let l=0;l<3;l++)o[l]+=e(t[a*4+l])*n[a]}this.probe={T:t[3]/255,avgT:r/s,avgC:o.map(a=>a/s),t:performance.now()}}setSky(t){this._lastArgs=t;let{sunAlt:e,sunAz:n,lst:s,lat:r,exposure:o,La:a,light:l,limMag:c,starsOn:h,linesOn:d,moon:u}=t,f=this.cloudsActive&&this.view==="field";f&&(o*=this.cloudExpo),this.moon=u||null,this.sun.alt=e,this.sun.az=n,this.exposure=o;let p=o*.2,M=this.lastLutScale?this.lastLutScale/p:0;(this.lastLutElev===null||Math.abs(this.lastLutElev-e)>.05||M<.25||M>4)&&(this.lutScale=p,this._renderLut(this.lutTargets,e,p),this.lastLutElev=e,this.lastLutScale=p);let g=this.lastLutScale,m=pe(e,n),x=this.skyMat.uniforms,_=this.moon,v=_&&_.geoAlt>-14&&_.irr>0&&e<2&&!this.moonView;if(v){let it=g*_.irr,W=this.lastLutMoonScale?this.lastLutMoonScale/it:0;(this.lastLutMoon===null||Math.abs(this.lastLutMoon-_.alt)>.1||W<.25||W>4)&&(this._renderLut(this.lutTargetsMoon,_.alt,it),this.lastLutMoon=_.alt,this.lastLutMoonScale=it);let st=_.irr*g/this.lastLutMoonScale;x.moonDir.value.copy(pe(_.alt,_.az)),x.moonAz.value=_.az*Je,x.moonSky.value.set(_.tint[0]*st,_.tint[1]*st,_.tint[2]*st)}else x.moonSky.value.set(0,0,0);x.sunDir.value.copy(m),x.sunAz.value=n*Je,x.lutScale.value=g/o,x.nightGlow.value.set(Jn[0]*o,Jn[1]*o,Jn[2]*o),this.postMat.uniforms.La.value=a,this.postMat.uniforms.invExposure.value=1/o;let y=l.sun,E=Math.max(y[0],y[1],y[2],1e-9),S=e>-1.2?1:0,T=(2.5+14*Math.sqrt(Math.max(0,y[1])))*S;x.sunDisk.value.set(y[0]/E*T,y[1]/E*T,y[2]/E*T);let B=v&&_.light?_.light:null,A=B?[0,1,2].map(it=>_.irr*_.tint[it]):[0,0,0],D=B?B.sun:[0,0,0];e>-1||!B||_.alt<-1?(this.sunLight.color.setRGB(y[0]*o,y[1]*o,y[2]*o),this.sunLight.intensity=e>-1?1:0,this.sunLight.position.copy(m).multiplyScalar(300),this.sunLight.castShadow=e>.2):(this.sunLight.color.setRGB(D[0]*A[0]*o,D[1]*A[1]*o,D[2]*A[2]*o),this.sunLight.intensity=1,this.sunLight.position.copy(pe(_.alt,_.az)).multiplyScalar(300),this.sunLight.castShadow=_.alt>.5);let P=[0,1,2].map(it=>l.sky[it]+(B?B.sky[it]*A[it]:0)),I=[0,1,2].map(it=>y[it]*l.sinE+(B?D[it]*B.sinE*A[it]:0)),C=[0,1,2].map(it=>(l.horizonSun[it]+l.horizonAnti[it]*2)/3+(B?(B.horizonSun[it]+B.horizonAnti[it]*2)/3*A[it]:0)),O=1,k=P,H=C;if(this.cloudU.cloudOn.value=f?1:0,f){let it=this.cloudMat.uniforms;e>-7||!_||_.alt<-2?(it.keyDir.value.copy(m),it.keyCol.value.setScalar(e>-7?o:0)):(it.keyDir.value.copy(pe(_.alt,_.az)),it.keyCol.value.set(_.irr*_.tint[0]*o,_.irr*_.tint[1]*o,_.irr*_.tint[2]*o)),it.skyAmb.value.set(P[0]*o,P[1]*o,P[2]*o);let W=this.probe,st=[0,1,2].map(Dt=>this.groundAlb*o*(I[Dt]*W.T+Math.PI*(P[Dt]*W.avgT+W.avgC[Dt]/o))/Math.PI);it.gndAmb.value.set(st[0],st[1],st[2]),performance.now()-this.probe.t>90?(this.probePending=!1,this._cloudProbe()):this.probePending=!0;let vt=this.probe;O=vt.T,k=P.map((Dt,Ot)=>Dt*vt.avgT+vt.avgC[Ot]/o),H=C.map((Dt,Ot)=>Dt*vt.avgT+vt.avgC[Ot]/o);let ht=Dt=>.2126*Dt[0]+.7152*Dt[1]+.0722*Dt[2],_t=ht(I)+Math.PI*ht(P),Vt=ht(I)*O+Math.PI*ht(k),Ct=Math.max(1,Math.min(1.3,Math.pow(_t/Math.max(Vt,1e-12),.25)));Math.abs(Ct/this.cloudExpo-1)>.02&&(this.cloudExpo=Ct,this.resky=!0)}else this.cloudExpo!==1&&!this.cloudsActive&&(this.cloudExpo=1);this.sunLight.intensity*=O;let J=o*Math.PI;this.hemi.color.setRGB(k[0]*J,k[1]*J,k[2]*J);let G=[0,1,2].map(it=>1.1*this.groundAlb*o*(I[it]*O+k[it]*Math.PI));this.hemi.groundColor.setRGB(G[0],G[1],G[2]);let Z=Math.max(0,this.groundAlb-.2);if(this.skyMat.uniforms.gBounce.value.set(...[0,1,2].map(it=>Z*o*(I[it]*O+k[it]*Math.PI)/Math.PI)),this.fog.color.setRGB(H[0]*o,H[1]*o,H[2]*o),_){let it=this.moonView,W=_.trans;if(it)if(this.moonTint&&_.tintT){let Vt=_.tintT,Ct=Math.max(1e-12,.2126*Vt[0]+.7152*Vt[1]+.0722*Vt[2]),Dt=Math.max(Ct,Math.max(Vt[0],Vt[1],Vt[2])/1.7);W=[Vt[0]/Dt,Vt[1]/Dt,Vt[2]/Dt];let Ot=.55*Math.min(1,Math.max(0,(e+2)/12))*Math.min(1,Math.max(0,_.alt/8)),Et=[.86,.98,1.22];W=W.map((de,me)=>de*(1-Ot)+Et[me]*Ot)}else W=[1,1,1];let st=it?1:.12/Math.PI*o,lt=this.moonUniforms;lt.radScale.value.set(st*W[0]*_.tint[0],st*W[1]*_.tint[1],st*W[2]*_.tint[2]),lt.surge.value=_.surge;let vt=_.phaseAngle*Je;lt.esScale.value=1e-4*Math.pow((1-Math.cos(vt))/2,1.5),lt.fade.value=it&&this.moonTint&&_.alt<-.3?.3:1;let ht=.2126*lt.radScale.value.x+.7152*lt.radScale.value.y+.0722*lt.radScale.value.z;lt.vmax.value=Math.max(1e-9,ht*1.3*_.surge*(1+.5*Math.sin(vt))+ht*lt.esScale.value),lt.radScale.value.multiplyScalar(1/lt.vmax.value);let _t=Math.min(lt.vmax.value,1.15)*Math.sqrt(Math.max(0,1-Math.cos(Math.PI-vt))/2);lt.glare.value=lt.vmax.value>2?_t*Math.min(1,Math.log10(lt.vmax.value/2)/2):0,it&&(lt.vmax.value=100,lt.glare.value=0)}this.lst=s,this.lat=r,this.starUniforms.lst.value=s,this.starUniforms.lat.value=r,this.starUniforms.limMag.value=h?c:-5,this.planetLim.value=t.planetsOn?c:-5,this.lineUniforms.alpha.value=d?Math.max(0,Math.min(1,(c-1.5)/3))*.35:0;let tt=new wt().setRGB(2.2*(y[0]/E),2.2*(y[1]/E)*.97,2.2*(y[2]/E)*.85);this.sunMat.color.copy(tt),this.sunGlow.material.color.copy(tt),this.sunBall.position.copy(m).multiplyScalar(oe),this.sunGlow.position.copy(this.sunBall.position),this.sunBall.visible=this.sunGlow.visible=e>-2;let rt=this.sunRay.geometry.attributes.position;rt.setXYZ(0,0,this.heightAt(0,0)+8,0),rt.setXYZ(1,this.sunBall.position.x,this.sunBall.position.y,this.sunBall.position.z),rt.needsUpdate=!0,this.sunRay.computeLineDistances(),this.sunRay.visible=e>0}setPath(t,e,n){let s=[],r=[],o=new U,a=new U;for(let f=1;f<t.length;f++){let p=t[f-1],M=t[f];p<0&&M<0||(pe(Math.max(p,0),e[f-1],o).multiplyScalar(oe*.995),pe(Math.max(M,0),e[f],a).multiplyScalar(oe*.995),s.push(o.x,o.y,o.z,a.x,a.y,a.z),r.push(1.6,1.25,.5,1.6,1.25,.5))}this.pathGeo.setAttribute("position",new Yt(s,3)),this.pathGeo.setAttribute("color",new Yt(r,3)),this.pathGeo.computeBoundingSphere();let l=[],c=0;for(let f=1;f<t.length;f++){let p=t[f-1],M=t[f];if(p>=0||M>=0){c=0;continue}c++,!(c%4>1)&&(pe(p,e[f-1],o).multiplyScalar(oe*.995),pe(M,e[f],a).multiplyScalar(oe*.995),l.push(o.x,o.y,o.z,a.x,a.y,a.z))}this.nightPathGeo.setAttribute("position",new Yt(l,3)),this.nightPathGeo.computeBoundingSphere();let h=[];this.hourPoints=[];let d=Math.round(60/n);for(let f=0;f<t.length;f+=d)t[f]>.3&&(pe(t[f],e[f],o).multiplyScalar(oe*.995),h.push(o.x,o.y,o.z),this.hourPoints.push({pos:o.clone(),hour:Math.round(f*n/60)}));let u=new he;u.setAttribute("position",new Yt(h,3)),this.hourDots.geometry.dispose(),this.hourDots.geometry=u}setView(t){this.view=t;let e=t==="dome";this.moonView=t==="moon";let n=this.postMat.uniforms;this._bgDef||(this._bgDef=[n.bgTop.value.clone(),n.bgBottom.value.clone()]),this.moonView?(n.bgTop.value.set(.035,.04,.055),n.bgBottom.value.set(.01,.012,.018)):(n.bgTop.value.copy(this._bgDef[0]),n.bgBottom.value.copy(this._bgDef[1])),n.noShift.value=this.moonView?1:0,this.shadowDirty=!0,this.domeGroup.visible=e,this.domeAmbient.intensity=e?.35:0,this.grass.visible=!e,this.scene.fog=e?null:this.fog,this.skyMat.side=e?qn:Oe,this.skyMat.transparent=e,this.skyMat.premultipliedAlpha=!0,this.skyMat.uniforms.opacity.value=e?.62:1,this.skyMat.uniforms.domeMode.value=e?1:0,this.skyMat.needsUpdate=!0,this.trees.children.forEach(s=>s.scale.setScalar(s.userData.base*(e?2.2:1))),this.starUniforms.pxScale.value=this.renderer.getPixelRatio()*(e?.8:1)}resize(t,e){let n=t+"x"+e+"@"+this.renderer.getPixelRatio();if(n===this._sizeKey)return;this._sizeKey=n,this.renderer.setSize(t,e,!1);let s=this.renderer.getPixelRatio();this.rt.setSize(Math.max(1,Math.round(t*s)),Math.max(1,Math.round(e*s))),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.starUniforms.pxScale.value=this.renderer.getPixelRatio()*(this.view==="dome"?.8:1),this.hourDots.material.size=7*this.renderer.getPixelRatio()/2+3}updateCamera(){let t=this.camera,e=this.canvas.clientWidth,n=this.canvas.clientHeight,s=this.topInset||0,r=this.bottomInset||0,o=s,a=Math.max(s+50,n-r),l=(o+a)/2;t.clearViewOffset();let c=0;if(this.view==="moon"){let p=this.moon||{alt:30,az:180,semi:.259};t.position.set(0,this.eyeHeight,0);let M=pe(p.alt,p.az);t.up.set(0,1,0),t.lookAt(t.position.clone().add(M));let g=.75*Je*(p.semi/.259),m=.74*Math.min(e,a-o)*this.moonZoom;t.fov=2*Math.atan(Math.tan(g)*n/m)/Je,t.updateProjectionMatrix(),c=l-n/2}else if(this.view==="field"){t.fov=this.look.fov,t.position.set(0,this.eyeHeight,0);let p=pe(this.look.pitch,this.look.yaw);t.up.set(0,1,0),t.lookAt(t.position.clone().add(p)),this.sensorMode&&this.look.roll&&t.rotateZ(this.look.roll*Je),t.updateProjectionMatrix(),c=this.sensorMode?0:l-n/2}else{t.fov=40,t.up.set(0,1,0);let p=new U(0,oe*.3,0),M=pe(this.orbit.el,this.orbit.az),g=this._domeDist||3*oe,m=12,x=null;for(let _=0;_<4;_++){t.position.copy(M).multiplyScalar(g).add(p),t.lookAt(p),t.updateProjectionMatrix(),t.updateMatrixWorld(),x=this._domeBox(e,n);let v=Math.max((x.maxX-x.minX)/(e-52),(x.maxY-x.minY)/(a-o-2*m));g*=1+(v-1)*.95}this._domeDist=g,t.position.copy(M).multiplyScalar(g*this.orbit.zoom).add(p),t.lookAt(p),t.updateProjectionMatrix(),c=l-(x.minY+x.maxY)/2}let h=Math.abs(c);if(h>.5&&n>0){let p=n+2*h,M=t.fov;t.fov=2*Math.atan(Math.tan(M*Je/2)*(p/n))/Je,t.setViewOffset(e,p,0,h-c,e,n)}t.updateProjectionMatrix();let d=this.view!=="dome",u=d?t.position:new U;this.sky.position.set(u.x,d?u.y:0,u.z),this.stars.position.copy(this.sky.position),this.constLines.position.copy(this.sky.position),this.path.position.copy(this.sky.position),this.hourDots.position.copy(this.sky.position),this.moonPath.position.copy(this.sky.position),t.updateMatrixWorld(),this._updateMoonMesh();let f=this.view==="moon";this.terrain&&(this.terrain.visible=!f),this.grass.visible=this.view==="field",this.trees.visible=!f,this.sky.visible=!f,this.stars.visible=!f,this.constLines.visible=!f,this.path.visible=this.pathOn!==!1&&!f,this.hourDots.visible=this.pathOn!==!1&&!f,this.moonPath.visible=this.pathOn!==!1&&!f,this.nightPath.visible=this.pathOn!==!1&&this.nightPathOn&&!f,this.nightPath.position.copy(this.sky.position),this._updateGhost()}_domeBox(t,e){if(!this._domePts){this._domePts=[];for(let l=0;l<360;l+=20){for(let c of[0,20,45,70])this._domePts.push(pe(c,l).multiplyScalar(oe));this._domePts.push(pe(0,l).multiplyScalar(oe).setY(-oe*.09))}this._domePts.push(new U(0,oe,0))}let n=new U,s=1e9,r=-1e9,o=1e9,a=-1e9;for(let l of this._domePts){n.copy(l).project(this.camera);let c=(n.x*.5+.5)*t,h=(-n.y*.5+.5)*e;s=Math.min(s,c),r=Math.max(r,c),o=Math.min(o,h),a=Math.max(a,h)}return{minX:s,maxX:r,minY:o,maxY:a}}project(t,e){let n=t.clone().project(this.camera);return e.x=n.x*.5+.5,e.y=-n.y*.5+.5,e.visible=n.z>-1&&n.z<1,e}skyPointScreen(t,e,n=.97){let s=pe(t,e).multiplyScalar(oe*n).add(this.sky.position),r=s.clone().project(this.camera),o=s.clone().sub(this.camera.position),a=new U;this.camera.getWorldDirection(a);let l=o.dot(a)>0;return{x:r.x*.5+.5,y:-r.y*.5+.5,visible:l&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2}}_cloudStateSig(){let t=this.cloudMat.uniforms,e=[t.uQ.value];for(let n of["lGeo","lWind"])for(let s of t[n].value)e.push(s.x,s.y,s.z,s.w);for(let n of["flat1","flat2"]){let s=t[n].value;e.push(s.x,s.y,s.z)}for(let n of["keyDir","keyCol","skyAmb","gndAmb"]){let s=t[n].value;e.push(s.x,s.y,s.z)}return e.map(n=>Math.round(n*2e4)).join(",")}_renderClouds(){let t=this.cloudsActive&&this.view==="field"&&this.noiseRT;if(this.cloudU.cloudOn.value=t?1:0,this.skyMat.uniforms.shaftK.value=0,this.cshU.cshOn.value=0,!t){this.cloudU.cloudTex.value=this.cloudBlank,this.refining=!1;return}let e=this.renderer;(this.resky||this.probePending&&performance.now()-this.probe.t>90)&&this._lastArgs&&(this.resky=!1,this.setSky(this._lastArgs));let n=this.canvas.clientWidth,s=this.canvas.clientHeight,r=this.cloudQ,o=r==="high",a=Math.max(16,Math.round(n*this.cloudScale)),l=Math.max(16,Math.round(s*this.cloudScale));(this.cloudRT.width!==a||this.cloudRT.height!==l)&&(this.cloudRT.setSize(a,l),this.cloudSig=null);let c=this.camera,h=this._cloudStateSig();h!==this._cloudState&&(this._cloudState=h,this.cloudVer++);let d=c.matrixWorld.elements.join(",")+c.projectionMatrix.elements.join(",")+this.cloudVer,u=this.cloudMat.uniforms,f=e.getRenderTarget();if(d!==this.cloudSig){this.cloudSig=d,u.projInv.value.copy(c.projectionMatrixInverse),u.camWorld.value.copy(c.matrixWorld),u.phaseN.value=0,u.passJit.value=0,u.uvJit.value.set(0,0),this.cloudMat.blending=$n,e.setRenderTarget(this.cloudRT),e.render(this.cloudScene,this.lutCam),this.acc.P=0,this.acc.on=!1,this.refining=r!=="eco",this._passT=0;let M=performance.now();if(this._cloudLast&&M-this._cloudLast<200){let g=M-this._cloudLast;this._cloudDt=this._cloudDt?this._cloudDt*.85+g*.15:g;let m=fl.CLOUD_LEVELS,x=m.indexOf(this.cloudScale);x<0&&(x=2),M-(this._scaleT||0)>1500&&(this._cloudDt>40&&x>0?(x--,this._scaleT=M,this._cloudDt=25):this._cloudDt<14&&x<m.length-1&&(x++,this._scaleT=M),this.cloudScale=m[x])}this._cloudLast=M,o&&this.cshVer!==this.cloudVer&&M-this.cshT>80&&(this.cshVer=this.cloudVer,this.cshT=M,u.shMode.value=1,e.setRenderTarget(this.cshRT),e.render(this.cloudScene,this.lutCam),u.shMode.value=0)}else if(this.refining&&this.refineReady()){let M=o?4:3,g=M*M,m=this.refineSlow?2:3,x=performance.now();if(this._passT&&x-this._passT<200){let J=x-this._passT;this._passDt=this._passDt?this._passDt*.7+J*.3:J,this._passDt>55&&(this.refineSlow=!0)}this._passT=x;let _=o?1.5:1,v=Math.round(n*_),y=Math.round(s*_);(this.accRT.width!==v||this.accRT.height!==y)&&(this.accRT.setSize(v,y),this.acc.P=0);let E=this.acc.P,S=M===3?[0,4,8,2,6,1,5,7,3]:[0,10,2,8,5,15,7,13,1,11,3,9,4,14,6,12],T=Math.floor(E/g),B=S[E%g],A=B%M,D=Math.floor(B/M),P=Math.ceil(v/M),I=Math.ceil(y/M);(this.phaseRT.width!==P||this.phaseRT.height!==I)&&this.phaseRT.setSize(P,I),u.phaseN.value=M,u.phaseOff.value.set(A,D),u.accSize.value.set(v,y),u.passJit.value=T*.618034%1;let C=T?T*.7548777%1-.5:0,O=T?T*.5698403%1-.5:0;u.uvJit.value.set(C/v,O/y),this.cloudMat.blending=$n,e.setRenderTarget(this.phaseRT),e.render(this.cloudScene,this.lutCam),u.phaseN.value=0;let k=this.scatterMat;k.uniforms.tex.value=this.phaseRT.texture,k.uniforms.n.value=M,k.uniforms.off.value.set(A,D),k.uniforms.psize.value.set(P,I),k.blendAlpha=1/(T+1),e.setRenderTarget(this.accRT);let H=e.autoClear;e.autoClear=!1,e.render(this.scatterScene,this.lutCam),e.autoClear=H,this.acc.P=E+1,this.acc.P>=g&&(this.acc.on=!0),this.acc.P>=g*m&&(this.refining=!1)}e.setRenderTarget(f);let p=this.acc.on?this.accRT:this.cloudRT;if(this.cloudU.cloudTex.value=p.texture,this.cloudU.cloudInv.value.set(1/this.rt.width,1/this.rt.height),this.cloudU.cloudTexel.value.set((this.acc.on?.5:1)/p.width,(this.acc.on?.5:1)/p.height),this.cloudU.cloudHz.value=this.acc.on?o?5:3.5:0,o){let M=this._sunDirV||(this._sunDirV=new U);M.copy(this.cloudMat.uniforms.keyDir.value);let g=Math.asin(Math.max(-1,Math.min(1,M.y)))/Je,m=M.clone().multiplyScalar(1e3).add(c.position).project(c),x=M.dot(c.getWorldDirection(new U))>.05,_=this._lastArgs&&this._lastArgs.sunAlt>-3&&x?.85*(.6+.4*(1-Math.min(1,Math.max(0,(g-5)/35))))*Math.min(1,(this._lastArgs.sunAlt+3)/4):0;if(_>0){let v=Math.max(8,Math.round(a*.5)),y=Math.max(8,Math.round(l*.5));(this.shaftRT.width!==v||this.shaftRT.height!==y)&&this.shaftRT.setSize(v,y);let E=d+"|"+this.acc.on;E!==this._shaftSig&&(this._shaftSig=E,this.shaftMat.uniforms.cTex.value=this.cloudRT.texture,this.shaftMat.uniforms.sunUV.value.set(m.x*.5+.5,m.y*.5+.5),e.setRenderTarget(this.shaftRT),e.render(this.shaftScene,this.lutCam),e.setRenderTarget(f)),this.skyMat.uniforms.shaftTex.value=this.shaftRT.texture,this.skyMat.uniforms.shaftK.value=_}this.cshU.cshOn.value=this.cshVer>=0?1:0}}render(t){this.starUniforms.time.value=t,this.updateCamera(),this._renderClouds();let e=this.renderer,n=this.sunLight,s=n.position.clone().normalize(),r=performance.now(),o=n.castShadow&&n.intensity>0;(this.shadowDirty||!this._shDir||o!==this._shCast||o&&(s.dot(this._shDir)<Math.cos(.25*Je)||r-this._shT>150&&s.dot(this._shDir)<.9999999))&&(e.shadowMap.needsUpdate=!0,this._shDir=s,this._shCast=o,this._shT=r,this.shadowDirty=!1),e.setRenderTarget(this.rt),e.render(this.scene,this.camera),e.setRenderTarget(null),e.render(this.postScene,this.lutCam)}};Eh(fl,"CLOUD_LEVELS",[.34,.42,.5,.56,.6]);var dl=fl;function e6(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,240,200,0.55)"),e.addColorStop(.45,"rgba(255,200,120,0.15)"),e.addColorStop(1,"rgba(255,180,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new dr(i);return n.colorSpace=sn,n}var Zi=Math.PI/180,ml=180/Math.PI,Oo=i=>(i%360+360)%360;function Er(i){return i/864e5+24405875e-1}function Y2(i){let e=(Er(i)-2451545)/36525,n=Oo(280.46646+e*(36000.76983+e*3032e-7)),r=(357.52911+e*(35999.05029-1537e-7*e))*Zi,o=Math.sin(r)*(1.914602-e*(.004817+14e-6*e))+Math.sin(2*r)*(.019993-101e-6*e)+Math.sin(3*r)*289e-6,a=n+o,l=(125.04-1934.136*e)*Zi,c=(a-.00569-.00478*Math.sin(l))*Zi,d=(23+(26+(21.448-e*(46.815+e*(59e-5-e*.001813)))/60)/60+.00256*Math.cos(l))*Zi,u=Math.asin(Math.sin(d)*Math.sin(c)),f=Math.atan2(Math.cos(d)*Math.sin(c),Math.cos(c));return{ra:Oo(f*ml),dec:u*ml}}function wr(i,t){let e=Er(i),n=(e-2451545)/36525,s=280.46061837+360.98564736629*(e-2451545)+387933e-9*n*n-n*n*n/3871e4;return Oo(s+t)}function Ni(i,t,e,n){let s=(e-i)*Zi,r=t*Zi,o=n*Zi,a=-Math.cos(r)*Math.sin(s),l=Math.cos(o)*Math.sin(r)-Math.sin(o)*Math.cos(r)*Math.cos(s),c=Math.sin(o)*Math.sin(r)+Math.cos(o)*Math.cos(r)*Math.cos(s);return{alt:Math.asin(Math.max(-1,Math.min(1,c)))*ml,az:Oo(Math.atan2(a,l)*ml)}}function R1(i){if(i<-1.5)return 0;let t=Math.max(i,-1),e=1.02/Math.tan((t+10.3/(t+5.11))*Zi)/60;return Math.max(0,e)}function zo(i,t,e){let n=Y2(i),s=wr(i,e),r=Ni(n.ra,n.dec,s,t);return{alt:r.alt+R1(r.alt),geoAlt:r.alt,az:r.az,lst:s}}var $2=new Map;function n6(i){let t=$2.get(i);return t||(t=new Intl.DateTimeFormat("en-US",{timeZone:i,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),$2.set(i,t)),t}var pl=new Map;function Kn(i,t){let e=i+"|"+Math.floor(t/9e5),n=pl.get(e);if(n!==void 0)return n;let s=i6(i,t);return pl.size>2e4&&pl.clear(),pl.set(e,s),s}function i6(i,t){try{let e={};for(let s of n6(i).formatToParts(new Date(t)))e[s.type]=s.value;let n=Date.UTC(+e.year,+e.month-1,+e.day,+e.hour%24,+e.minute,+e.second);return Math.round((n-Math.floor(t/1e3)*1e3)/6e4)}catch{return 0}}function Bn(i,t,e,n,s,r){let o=Date.UTC(i,t-1,e,0,0)+n*6e4;if(!s)return o-(r||0)*6e4;let a=o-Kn(s,o)*6e4;return a=o-Kn(s,a)*6e4,a}function br(i,t){let e=[];for(let n=1;n<i.length;n++){let s=i[n-1]-t,r=i[n]-t;if(s<0&&r>=0||s>=0&&r<0){let o=s/(s-r);e.push({min:(n-1+o)*ws,rising:r>=0})}}return e}var ws=2;function gl(i,t,e,n){let s=Math.floor(1440/ws)+1,r=new Float32Array(s),o=new Float32Array(s),a=new Float32Array(s),l=-90,c=0;for(let y=0;y<s;y++){let E=y*ws,S=Bn(i,t,e,E,n.tz,n.offset),T=zo(S,n.lat,n.lon);r[y]=T.alt,o[y]=T.geoAlt,a[y]=T.az,T.alt>l&&(l=T.alt,c=E)}let h=(y,E)=>{let S=y.find(T=>T.rising===E);return S?S.min:null},d=br(o,-.833),u=br(o,-6),f=br(o,-12),p=br(o,-18),M=br(o,6),g=br(o,-4),m=y=>{if(y==null)return null;let E=Math.min(s-2,Math.floor(y/ws)),S=y/ws-E,T=a[E],B=a[E+1];return B-T>180?T+=360:T-B>180&&(B+=360),((T+(B-T)*S)%360+360)%360},x=0;for(let y=1;y<s;y++)o[y]>-.833&&(x+=ws);let _=h(d,!0),v=h(d,!1);return _!=null&&v!=null&&(x=v>_?v-_:1440-(_-v)),{sunriseAz:m(_),sunsetAz:m(v),alts:r,azs:a,geo:o,step:ws,sunrise:h(d,!0),sunset:h(d,!1),civilDawn:h(u,!0),civilDusk:h(u,!1),nauticalDawn:h(f,!0),nauticalDusk:h(f,!1),astroDawn:h(p,!0),astroDusk:h(p,!1),goldenEndMorning:h(M,!0),goldenStartEvening:h(M,!1),blueStartMorning:h(g,!0),blueEndEvening:h(g,!1),noon:c,maxAlt:l,dayLength:Math.min(1440,x),polarDay:d.length===0&&o[0]>-.833,polarNight:d.length===0&&o[0]<=-.833}}function Z2(i){return i>=6?"Jour":i>=-.833?"Heure dor\xE9e":i>=-4?"Cr\xE9puscule civil":i>=-6?"Heure bleue":i>=-12?"Cr\xE9puscule nautique":i>=-18?"Cr\xE9puscule astronomique":"Nuit"}function As(i){return["Nord","Nord-Nord-Est","Nord-Est","Est-Nord-Est","Est","Est-Sud-Est","Sud-Est","Sud-Sud-Est","Sud","Sud-Sud-Ouest","Sud-Ouest","Ouest-Sud-Ouest","Ouest","Ouest-Nord-Ouest","Nord-Ouest","Nord-Nord-Ouest"][Math.round(Oo(i)/22.5)%16]}function ue(i){return i==null?"\u2014":(i=Math.round(i),i=(i%1440+1440)%1440,String(Math.floor(i/60)).padStart(2,"0")+"h"+String(i%60).padStart(2,"0"))}function Ml(i){return i=Math.round(i),Math.floor(i/60)+"h"+String(i%60).padStart(2,"0")}function J2(i,t,e,n,s,r,o){let a=0,l=0,c=0,h=0,d="normal",u=null,f=null,p=()=>parseFloat(getComputedStyle(i).bottom)||0,M=A=>{h=A,i.style.height=A.toFixed(1)+"px";let D=Math.min(1,Math.max(0,(A-a)/Math.max(1,l-a)));e.style.opacity=D.toFixed(3),s.style.opacity=(1-D).toFixed(3),e.style.pointerEvents=D>.5?"":"none",s.style.pointerEvents=D>.5?"none":"auto",s.setAttribute("aria-hidden",D>.5),o&&o(Math.min(A,l),d)},g=A=>A==="open"?c:A==="mini"?a:l,m=A=>{d=A,i.classList.toggle("open",A==="open"),i.classList.toggle("mini",A==="mini"),t.setAttribute("aria-expanded",A==="open"),t.setAttribute("aria-label",A==="open"?"Replier le panneau":"D\xE9plier le panneau"),A!=="open"&&(n.scrollTop=0);try{localStorage.setItem("sunvisualizer:drawer",A==="mini"?"mini":"normal")}catch{}};try{localStorage.getItem("sunvisualizer:drawer")==="mini"&&m("mini")}catch{}function x(){let A=i.offsetHeight-i.clientHeight;l=t.offsetHeight+e.offsetHeight+A;let D=parseFloat(getComputedStyle(e).paddingBottom)||0;a=t.offsetHeight+s.offsetHeight+D+A;let P=innerHeight-p()-(r()+10);return c=Math.max(l,Math.min(innerHeight*.86,P)),!f&&!u&&M(g(d)),l}function _(A,D){cancelAnimationFrame(u);let P=h,I=D||0,C=performance.now(),O=380,k=2*Math.sqrt(O)*.72,H=J=>{let G=Math.min(.032,(J-C)/1e3);for(C=J;G>0;){let Z=Math.min(G,.008),tt=-O*(P-A)-k*I;I+=tt*Z,P+=I*Z,G-=Z}if(Math.abs(P-A)<.4&&Math.abs(I)<6){M(A),u=null;return}M(P),u=requestAnimationFrame(H)};u=requestAnimationFrame(H)}function v(A,D){m(A),_(g(A),D||0)}function y(A){v(A?"open":"normal")}function E(A){cancelAnimationFrame(u),u=null,f={y0:A,h0:h,lastY:A,lastT:performance.now(),v:0,moved:!1},i.classList.add("dragging")}function S(A){if(!f)return;let D=performance.now(),P=Math.max(1,D-f.lastT);f.v=f.v*.6+(f.lastY-A)/P*1e3*.4,f.lastY=A,f.lastT=D,Math.abs(A-f.y0)>4&&(f.moved=!0);let I=f.h0+(f.y0-A);I>c&&(I=c+(I-c)*.22),I<a&&(I=a-(a-I)*.22),M(I)}function T(A){if(!f)return;let D=f;if(f=null,i.classList.remove("dragging"),!D.moved){A?v(d==="mini"?"normal":d==="normal"?"open":"normal"):_(g(d),0);return}let P=h+Math.max(-1,Math.min(1,D.v/1500))*160,I=[["mini",a],["normal",l],["open",c]],C=I[0];for(let H of I)Math.abs(H[1]-P)<Math.abs(C[1]-P)&&(C=H);let k=["mini","normal","open"].indexOf(d);if(Math.abs(D.v)>450&&C[0]===d){let H=Math.max(0,Math.min(2,k+(D.v>0?1:-1)));C=I[H]}v(C[0],D.v)}t.addEventListener("pointerdown",A=>{t.setPointerCapture(A.pointerId),E(A.clientY)}),t.addEventListener("pointermove",A=>S(A.clientY)),t.addEventListener("pointerup",()=>T(!0)),t.addEventListener("pointercancel",()=>T(!1)),t.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),y(!open))}),t.tabIndex=0;for(let A of[e,s])A.addEventListener("touchstart",D=>{D.target.closest("button, input, .seg, .trackwrap")||E(D.touches[0].clientY)},{passive:!0}),A.addEventListener("touchmove",D=>{f&&(D.preventDefault(),S(D.touches[0].clientY))},{passive:!1}),A.addEventListener("touchend",()=>T(!1)),A.addEventListener("touchcancel",()=>T(!1));let B=null;return n.addEventListener("touchstart",A=>{B=n.scrollTop<=0?A.touches[0].clientY:null},{passive:!0}),n.addEventListener("touchmove",A=>{let D=A.touches[0].clientY;!f&&B!==null&&(D-B>6&&n.scrollTop<=0?E(B):B-D>6&&(B=null)),f&&(A.preventDefault(),S(D))},{passive:!1}),n.addEventListener("touchend",()=>{B=null,T(!1)}),n.addEventListener("touchcancel",()=>{B=null,T(!1)}),{measure:x,gap:p,toggle:y,go:v,mode:()=>d,normalHeight:()=>l}}var s6=[[-90,-18,"#0a0f2a"],[-18,-12,"#151d4a"],[-12,-6,"#25356e"],[-6,-4,"#3d5fb8"],[-4,-.833,"#b8668e"],[-.833,6,"#ee9a4c"],[6,90,"#5b97dd"]],wn=340,jn=150,xl={lo:-30,hi:70},Ji=i=>jn-(i-xl.lo)/(xl.hi-xl.lo)*jn;function K2(i,t,e){let n=Math.max(i.maxAlt,e?e.maxAlt:-90),s=Math.min(90,Math.max(30,Math.ceil((n+8)/10)*10)),r=Math.max(-90,Math.min(-24,Math.floor((Math.min(...i.alts)-4)/10)*10));xl={lo:r,hi:s};let o="";for(let[x,_,v]of s6){let y=Ji(Math.min(s,_)),E=Ji(Math.max(r,x));E>y&&(o+=`<rect x="0" y="${y.toFixed(1)}" width="${wn}" height="${(E-y).toFixed(1)}" fill="${v}" opacity=".75"/>`)}for(let x=6;x<24;x+=6)o+=`<line x1="${x/24*wn}" y1="0" x2="${x/24*wn}" y2="${jn}" stroke="#fff" stroke-opacity=".12" vector-effect="non-scaling-stroke"/>`;o+=`<line x1="0" y1="${Ji(0)}" x2="${wn}" y2="${Ji(0)}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;let a=[];for(let x=0;x<i.alts.length;x+=2)a.push(`${(x*i.step/1440*wn).toFixed(1)},${Ji(i.alts[x]).toFixed(1)}`);if(e){let x=[];for(let _=0;_<e.alts.length;_++)x.push(`${(_*e.step/1440*wn).toFixed(1)},${Ji(Math.max(r,e.alts[_])).toFixed(1)}`);o+=`<polyline points="${x.join(" ")}" fill="none" stroke="#cfd8ee" stroke-opacity=".85" stroke-width="1.6" stroke-dasharray="3 4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`}o+=`<polyline points="${a.join(" ")}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`,document.getElementById("chart").innerHTML=o;let l=document.getElementById("chartY"),c=(x,_)=>`<span style="top:${(Ji(x)/jn*100).toFixed(1)}%">${_}</span>`;l.innerHTML=c(0,"horizon")+(i.maxAlt>8?c(i.maxAlt,Math.round(i.maxAlt)+"\xB0"):"")+(r<=-18?c(-18,"\u221218\xB0"):"")+'<i id="chartDot"></i>';let h=(x,_,v,y,E)=>`<div class="r${E?" key":""}"><i style="background:${x}"></i><span>${_}${v?`<small>${v}</small>`:""}</span><b>${y}</b></div>`,d=x=>x==null?"n\u2019a pas lieu":ue(x),u=(x,_)=>x==null||_==null?"n\u2019a pas lieu":`${ue(x)} \u2192 ${ue(_)}`,f=x=>x==null?"":`vers ${As(x).toLowerCase()} \xB7 ${Math.round(x)}\xB0`,p="",M="",g="";i.polarDay?p=h("#ee9a4c","Soleil de minuit","Le Soleil ne se couche pas ce jour-l\xE0","24h/24",!0):i.polarNight&&(p=h("#25356e","Nuit polaire","Le Soleil ne se l\xE8ve pas ce jour-l\xE0","\u2014",!0)),i.polarDay||(p+=h("#151d4a","Aube astronomique","Les premi\xE8res lueurs, invisibles \xE0 l\u2019\u0153il",d(i.astroDawn))+h("#25356e","Aube nautique","L\u2019horizon redevient visible",d(i.nauticalDawn))+h("#b8668e","Aube civile","Assez clair pour se passer d\u2019\xE9clairage",d(i.civilDawn))+h("#3d5fb8","Heure bleue","Le ciel prend une teinte bleu profond",u(i.civilDawn,i.blueStartMorning))),!i.polarDay&&!i.polarNight&&(p+=h("#ffc24a","Lever du Soleil",f(i.sunriseAz),d(i.sunrise),!0)+h("#ee9a4c","Heure dor\xE9e","Lumi\xE8re chaude et ombres longues",u(i.sunrise,i.goldenEndMorning))),M+=h("#ffe08a","Midi solaire",`Soleil au plus haut : ${String((Math.round(i.maxAlt*10)/10).toFixed(1)).replace(".",",")}\xB0`,ue(i.noon),!0);let m="";if(t&&!i.polarDay&&!i.polarNight&&!t.polarDay&&!t.polarNight){let x=Math.round((i.dayLength-t.dayLength)*60),_=Math.abs(x),v=_>=60?`${Math.floor(_/60)} min ${String(_%60).padStart(2,"0")} s`:`${_} s`;m=x===0?"Identique \xE0 la veille":`${x>0?"+":"\u2212"}${v} par rapport \xE0 la veille`}M+=h("#5b97dd","Dur\xE9e du jour",m,Ml(i.dayLength)),!i.polarDay&&!i.polarNight&&(g+=h("#ee9a4c","Heure dor\xE9e","Lumi\xE8re chaude et ombres longues",u(i.goldenStartEvening,i.sunset))+h("#ff8a3d","Coucher du Soleil",f(i.sunsetAz),d(i.sunset),!0)),i.polarDay?g=h("#ee9a4c","Pas de coucher","Le Soleil reste au-dessus de l\u2019horizon","\u2014"):g+=h("#3d5fb8","Heure bleue","Le ciel prend une teinte bleu profond",u(i.blueEndEvening,i.civilDusk))+h("#25356e","Fin du cr\xE9puscule nautique","L\u2019horizon dispara\xEEt dans la nuit",d(i.nauticalDusk))+h("#0a0f2a","Nuit noire","Fin du cr\xE9puscule astronomique",d(i.astroDusk)),document.getElementById("tlMorning").innerHTML=p,document.getElementById("tlDay").innerHTML=M,document.getElementById("tlEvening").innerHTML=g}function j2(i,t,e){let n=document.getElementById("chartDot");n&&(n.style.left=(t/1440*100).toFixed(2)+"%",n.style.top=(Ji(e)/jn*100).toFixed(2)+"%")}var ko={lo:-30,hi:60},Ci=i=>jn-(i-ko.lo)/(ko.hi-ko.lo)*jn;function N1(i){let t=Math.max(...i.alts),e=Math.min(...i.alts),n=Math.min(90,Math.max(30,Math.ceil((t+8)/10)*10)),s=Math.max(-90,Math.min(-20,Math.floor((e-4)/10)*10));ko={lo:s,hi:n};let r='<defs><linearGradient id="mcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3352"/><stop offset="1" stop-color="#151a2c"/></linearGradient></defs>';r+=`<rect x="0" y="0" width="${wn}" height="${Ci(0).toFixed(1)}" fill="url(#mcg)"/>`,r+=`<rect x="0" y="${Ci(0).toFixed(1)}" width="${wn}" height="${(jn-Ci(0)).toFixed(1)}" fill="#0b0e18"/>`;for(let l=6;l<24;l+=6)r+=`<line x1="${l/24*wn}" y1="0" x2="${l/24*wn}" y2="${jn}" stroke="#fff" stroke-opacity=".1" vector-effect="non-scaling-stroke"/>`;r+=`<line x1="0" y1="${Ci(0)}" x2="${wn}" y2="${Ci(0)}" stroke="#fff" stroke-opacity=".6" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`;let o=[];for(let l=0;l<i.alts.length;l++)o.push(`${(l*i.step/1440*wn).toFixed(1)},${Ci(Math.max(s,i.alts[l])).toFixed(1)}`);r+=`<clipPath id="mup"><rect x="0" y="0" width="${wn}" height="${Ci(0).toFixed(1)}"/></clipPath>`,r+=`<polyline points="${o.join(" ")}" fill="none" stroke="#8d97b3" stroke-width="1.6" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>`,r+=`<polyline points="${o.join(" ")}" fill="none" stroke="#eef1f8" stroke-width="2.4" stroke-linejoin="round" clip-path="url(#mup)" vector-effect="non-scaling-stroke"/>`,document.getElementById("mchart").innerHTML=r;let a=(l,c)=>`<span style="top:${(Ci(l)/jn*100).toFixed(1)}%">${c}</span>`;document.getElementById("mchartY").innerHTML=a(0,"horizon")+(t>8?a(t,Math.round(t)+"\xB0"):"")+'<i id="mchartDot"></i>'}function Q2(i,t){let e=document.getElementById("mchartDot");e&&(e.style.left=(i/1440*100).toFixed(2)+"%",e.style.top=(Ci(Math.max(ko.lo,t))/jn*100).toFixed(2)+"%")}var td="P720|P720|P720|P720|P720|P720|P720|P720|P720|P720|P30.26P664|P24.30P666|.54P660.6|.52P652.16|.52P644.24|.52P640.28|.50P168.36P434.32|.50P188.34P414.34|.58P186.10P18.10P400.38|.56P154.14P48.14P396.38|.32P10.10P153.35P34.24P384.38|.31P11.6P155.15P6.17P33.16P396.34|.32P6.6P156.19P11.22P20.15P408.25|.42P156.2P9.7P14.23P18.16P409.24|.43P165.P16.35P8.20P402.2P7.21|.44P163.P17.66P397.4P7.21|.58P167.2P.71P387.7P.26|.60P166.75P385.10P.23|.66P168.74P382.30|.68P2.2P163.76P379.30|.78P2.5P62.2P90.74P379.28|.86P6.2P5.5P2.4P24.2P6.P3.10P83.75P379.27|.106P17.3P2.2P3.21P85.81P380.20|.106P6.2P4.32P44.3P43.P.80P378.20|.142P2.8P4.3P15.2P8.18P4.2P4.2P27.87P374.18|.154P18.P.2P3.P4.27P13.P15.95P365.20|.155P13.40NP30.96P367.18|.162P.45PN3P28.95P367.18|.208P5.N4P5NP16.99P3.2P5.3P4.8P136.4P192.24|.209N2P2.3N3P20.108P2.3P3.7P13N7PN7P108.4P2NP189.26|.207N2PN.3N2P6NP13NP.123P.2P2.50P82.8P176.38|.214N2P4N.N4P10N.190P7.5P61.12P168.40|.178P2.36P3N.5NP7N.192P4.9P61.15NP156.48|.225NP4N.N3.207P58.16N2P138.2P5.P4.52|.221NPN3P3N2.217P52.19N2P133.35P.30|.221N2PNP5N.221P31.43P126.37P.30|.222N5P5N.P.221P3.P15.55P86.P.P29.37P2.33|.224N2P.P11.221P15.68P.8P3.P19.6P12.17P4.5P17.48P2.34|.227N4P5N2.225P8.92P5.14P6.132|.228N.2NP4N3.P.479|.231N4P4N2.479|.232N3PN2P4N2PN2.473|.236N5P3N5.471|.235P2.5NPN6.470|.238N3.6N.472|.239N6.475|.244N.475|.242P2.4N5.467|.268N4.448|.720|.720|.720|.720|.720|.720|.720|.720|.720|.223N3.494|.218N9.493|.216N16.55N2.388N.42|.214N13.57N4.389N.42|.212N6MNM5.495|.212N4MNM4SM.496|.212N4M5S3.474N.21|.212N3M5S3.15M4N.477|.212N2M5S4.15M4N3.475|.212N2M3S5.16M6.476|.212N4S6.469M2.27|.209NM2N3S9.496|.208M2NMN2S12.271N4.216M.2|.208MN2MN3S4DS6.271N4.219|.208M4N2MN2S2DS7.270N2.221|.209M8S11.492|.209M3N4M2S11.491|.211MN2M3SMS10.466M2.23|.208NM3N2MN2S3D3S3.209N.259M5.20|.209M5N2M2S2D2S3.238N.229M8.19|.210M4NM4SD2S4.467MNM7.18|.210M9S10.464M10.17|.210M9S10.465M9.17|.6M.204M10S9.466M8.16|.6M2.202M12S8.422M2.44M2N2M4.14|.211M10S4DS3D3.419M5.43M2NM5.13|.211M11S3D8.417M7.44M6.13|.211M10S6D6.417M7.45M6.12|.212M9S9.419M8.46M6.M.9|.212M9S9.S4.414M8.47M9.7|.212M9S15.413M3.2M3.47M2.3M4.7|.212M9S15.104M.306M3.5M2.53M4.6|.212M9S13M2.411M2.6M2.50M7.6|.213M8SDS10M4.415M.M.52M9.4|.215M6SD2S8M12.401M3.2M4.54M9.3|.214M7D2SDS5MSM13.396M15.53M8.3|.212M9S2DS8M14.394M20.49M5.M2.3|.212M9S10M16.88M.303M22.48M3.8|.213M9S5M20.392M5SM16.47M4.8|.214M6S7M20.386M3.3M3S9M10.46M3.10|.214M7SMS5M18.387M7S13M8.45M3.11|.215M5S8M18.347M4.35M6S16M8.44M3.11|.215M4NMS7M24.146MS2.190M8.31M3.M4S16M8.43M2.13|.216M3N2S6M26.143M4S5M5S2.178M7SMS.4M3.23M3.2MS19M8.57|.202M.13M4NDSDS3M27.142M3S6M6SM3.175M7S5M5S.21M3S5MS18M7.57|.216M2SN2D4S2M28.140M5S3DS8M4.175M6S12.19SMS9D5S2DS9M8.56|.216M2SN2SD3S3M27.140S2M2S3D8S4M4.173M6S14.16S7DS4D8S9M9.55|.217SMN2SD3S5M26.140S9D3S5M6.172M5S21.7S8D3S3D9S9M10.54|.216S3N2D5S4M28.138S4D4SD3S7M5.171M4S13D5S7DS9D7SD11S8M9.54|.216S2N3D5S3M30.136D2S3D8S5M8.169M4S13D10SD5S3D11SD12S7M10.53|.216D2SN2D5S4M30.134D3S2D8S7M8.168M3S14D30SD12S7M10.53|.216D3N2D4S5M30.134DS3D10S6M8.168M2S12D45S9M9.53|.217D2N2D6S4M29.134DS2D11S6M9.167M2S4DS7D45S9M9.53|.4M.212D2N2D6S5M29.132D15S6M9T.165M2S5D6SDS2D43S10M8.28M.24|.217D3N2D7S4M30.129D14S9M8T2.164MS4D3S2D6SD43S10M2S2M5.52|.217D3N3D5S6M29.128D14S10M9T2.162S4D55S13MS2M5.52|.71M.145D4N3D4S2MS3M29.127D15S10M8ST2.162S3D28S3D25S16M4.53|.141M.76D3N3DS2MSM3S2M29.127D16S9M8S2T.161S3D31S2D25S15M5.52|.218D3N5SM36.127D16S9M8S2T.160S3D33S2D23S16M4.53|.218D4N6M35.126D17S7M10S3.160S2D59S16M4.53|.218D3N6M6S2M29.125D17S7MS2M7S2T.24T2.133S3D60S15M4.53|.219D2N6M2S7M29.124D17S13M4S2T3.20ST5.132SD61S15M4.53|.218D4N2SN3MSMS5M28T2.123D17S15M2S3T5.16S2T4MT.131SD60S8MS6M3.M.53|.219D4N6M3S5M8T2M17T4.121D17S22T3.16S2T6.131D61S14M4.55|.218D6N3M6S4M5T7M2TM18.119D16S15MS8T2.16S3TM3T2.131D60S14M2.57|.61T.28T.127D6N3S2M6S4MT9MT4M16T4.114D15S17MS8T2.16S3TM3T2.131D59S14M3.57|.219D5N4SM6S4T15M3T4M2T3M6T4.112D5S2D8S14D2SMS9T2.14S3M5T2.131D9S2D17SD29S14M3.58|.219D5N3S3M5S4T9MT15MTM5T3M2T2.110D6S2D2SD3S14D4S10T2.14S3T2M4T.131D6S5D12S8D26S14M4.30TM.26|.78T.3T.136D4N3DS3M5S4T27M8T4.109D6S5D3S6D2S9D2S10T.15S5M4T2.131D5S4D12S10D25S13M2.M.29T2M2.T2.23|.9T.30T.178D3N2D3S3MSMS6T27M7T6.108D6S5D3S6D3S19T2.15S3T2M4T2.13MT.119D17S12D19S3DS13M4.29T3.2T2.24|.82T.136D3N2D5SMSMS6T30M8T2.107D5S8DS7D2S16T6.16S3T2M4T2.12MT.118D.D15S16D15S18MT2.29T3.3T.25|.219D3ND5S2M2S7T32M2T2MT2MT.106D5S34MT4.18ST3M4T2.16T2.117D.2D5S25D10S19M2T2.29T2.9T.20|.11T.207D3NDSD2NS2MS7T43.104D5S29MS2MS2MT5.17T4M5T.140D2S32D3S18T4.41T.21|.20T.198D2N2DS2DS3M2S5T44.104D7S28M3S2M2T5.16T3M6T2.143S50MT2.43T.17T.2T|.20T.198D2NDS5M4S2T38MT8.103D5S32M5T7.15T3M6T2.144S44MS2M2T2.44T.21|.78T.139D3NDS3NMS2M3T39MT8.102D4S30MS2M6T8.14T3M7T.144S44TSM3T.61T5.|.60T2.155D3N2S4NSM4T50.101D3S34M6T10.11T7M2TMT.145S31TS6T2S2T4MT2.43T.17T4.2|.216D3N3S3NM4T52.101D3S26M2S5M6S5T8.9T9M2T2.144STS3T3S22T6.T9M2T.62T3.2|.56T.157D4N3M2NM4T54.101D3S27M2S3M6S6T10.8T9MT2.144S3T8S19T6.2T10.43T2.18T.T3|T.55T.155D5N4M2NM2T57.100D3MS8MSM8T2S6M4SM2S10T11.7T8M3T.145S2T9S4TS11T4.2T2.2T8M.43T3.21T2|.12T.197D4N6M2NMT59.100D2S2M2S4M11T4M3S2M4S9T4M3T8.9T8MT2.147T20S2T5.7T9.42T2.25|.209D3N7M2NMST49STST7.101DSM18T4M12S2T12MT7.11T5MT2.147T25.10T8.42T3.24|.208D3N11M2T48S6T4.102DSM17T5M10ST8M2T13.12T3M2T2.148T23.11T8.42T.26|.207D3N11MT50S8T3.101DSM16T6M12T6M3T13.13T2M2T2.149T6.2T16.9T7.44T2.24|.207D2N3MN3MN2MT52S2TS5T3.101S2MTM12T7M14T4M3T2MT11.13T3MT2.151T3.4T15.9T5.46T2.24|.207D2N2M3N2M2T54S2TST2ST4.102SMT2M10T7M16T3M3T2M2T10.14T5.159T14.9T5.72|.206D2N3M2TM3T55S4TS3T5.100DS2TM10T7M17T2M3T2M2T10.8T.6T3.160T14.9T5.72|.205D2N3MTM2TMT57S4T3ST4.102SM11T7M17T2M3T14.5T3.7T3.161T13.9T4.73|.205D2N3MTMT60STS2T3S2T3.102SM7TM3T9M16T2M2T13.5T.11T.161T14.10T3.33T.12T.26|.204D2N3MT63S6TS3T3.101S2M5T2MT13M6TMT3M4TM2T13.5T.173T7.6T.10T2.20T.T.51|.204D2N2M2T63S6TS4T3.100S2M4T19MT2MT7M2TM2T2M2T10.163T2.37T2.14T2.3T.17T2.6T2.27|.203SDN2M2T63S12T4.98T4M2T19MT3MT10M2T13.159T2.4T4.34T.10T8.19T2.36|.203SN2M3T63S13T4.97T29MT4M3T2M2T2M2T9.158T4.5T3.44T9.16T4.37|.202D2N2MT65S12T6.96S2T27MT6M2TM6T9.12T.145T3.7T4.29T6.6T6.T2.3T.13T4.37|.202D2NM2T64S14T5.96S2T35M2TMT2MT10.147T20.T.T5.25T8.4T5.5T.11T3.4T2.37|.201D2MNMT66STS12T5.95S2T35MT3MTSM2T7.141T18.2T3.2T6.T6.3T2.12T13.3T3MT2.17T2.T3.T.38|.200D3M3T68S9T3S2T3.95S2T31MT2MT4MS3MT8.135T14.23T2.8T2.11T18MT2.17T2.T3.41|.200D2M3T71S4T6S2T3.94S2T41S5T7.64T.67T16.13T.15T.4T2.12T19.16T.T2.45|.199D3M3T72S3T6S2T2.95T43S5T6.131T14.T4.T.37T.8T19.14T2.T.46|.197D4M5T71S3T6S2T2.94T44S5MT6.131T6.4T.18T.27T2.6T18MT.2T4.7T3.48|.197D4MTM2T72S3T6S2T2.94T44S6T5.129T5.12T.13T2.4T.19T.2T2.6T10M2T16.5T2.49|.197D3SMT77ST6S2T2.94T44S4MST6.124T.3T4.26T3.2T4.27T12MT5.2T.5T.T3.4T.50|.197D3M2T84.97T47SMT7.31T2.94T6.27T2.2T4.12T.12T8MT12.5T.4T3.54|.50T.146D2SM2T83.97T48MT2MT6.124T8.17T.2T.6T2.2T4.18T2.2T8M2T12.12T4.53|.198S2TMT82.11T.85T36MTMT17ST2.124T8.11T.5T4.4T9.6T3.T.3T2.3T8M4T12.15T2.54|.199S2M2T79.98T37MST11MT6S2T2.119T.2T9.T.T2.4T12.4T8.7T10.2T23.15T3.55|.198S2TNMT78.98T38MT11S3T3S4T3.118T.T12.T.4T13.4T8.11T4.4T6.2T12.16T3.57|.198ST3NMT68.T.105T38MT13S2TS6T3.116T.T12.7T14.4T6.4T.2T.8T.3T5.3T10.11T3.4T.59|.198T4NMT67.107T39MTMT4.T5M2SM2TS5T3.113T2.2T12.6T15.4T8.2T5.T3.2T2.2T6.T8.21T.60|.177S.20ST3NMT66.107T41M2T4.3T3M2TMT3S5T2.113T2.T9.9T17.3T9.8T.3T.T6MT2.T2.26T.51T2.7|.177S4.17S2T2N2T63.110T47.4T2M4T2S9.115T10.8T18.3T2.2T4.7T3.4T7.2T3.60T.26|.176S3.20T3M3T59.114T40MT7.T4M4TS2DS6T.110T.2T11.8T17.4T.3T.10T2.4T3.T2.94|.199T4M2T56.111T2.4T52MTM3T2S10.111T10.9T19.3T10.5T4.88T2.12|.199T4M3T54.118T52MT2MS14.106T2.2T12.7T21.2T10.4T3.103|.201T3M3T53.118T51M2T2MS6DS9.104T2.T13.8T20.3T2.5T3.3T4.102|.45T.156T4M2T52.114T.4T53STS5D3S9.105T8.T4.9T19.12T2.4T.90T.13|.202T3M3T52.119T42MT8S9D3S10.100T.2T13.14T14.19T3.102|.204T2M3TMT48.120T50SD4S5D4S11.97T2.T7.T6.15T13.124|.205T3MT49.118T2.T49S2D5S5D6S8.100T6.2T5.5T.12T11.109T.14|.41T.163T3MT2MT46.119T52S2D4S2TS3D5S4D5.97T7.2T6.9T.9T10.14T2.108|.205T3MT2M2T45.86T2.25T4.2T51S8MT2S3D5S2D7.50T2.43T6.4T6.9T.10T11.15T.106|.205T4NTM2T44.85T6.6T3.13T57S8TMTS4D15.93T6.4T7.21T10.122|.205T4MT2M2T41.85T20.10T56S5T5MT5SD15.92T6.4T7.23T11.66T.17T2.33|.205T4MT2M3T38.86T22S.7T57S3T7M2T5SD14.62T2.28T2.8T6.25T7.3T2.6T3.87T.20|.205T2MTMT4M2T30.92T88S2T5MT2M3T5SD4S2D8.61T4.35T6.27T4.5T4.3T4.108|.204T4MT5M2T29.91T89S2T4MT5M4T3SD3S3D8.60T5.23T.11T5.29T3.7T2.3T3.T.63T.43|.198T2.3T11M2T28.90T86S2T2S3T4M3TM7T2SD2S4D9.59T5.23T.10T4.41T3.2T6.14T2.33T.33T.4T.17|.196T4.3T11MT28.91T86S7T4M6TM2T4S3DS3D9.59T5.32T5.33T.9T9.16T.90|.192T10.T13M2T24.91T87S6T6M8T4S6D11.52T4.2T4.33T5.33T.10T8.107|.192T25MNT21.93T86S7T8M5S2T3S5D12.52T4.2T4.33T4.9T2.23T2.10T2.T4.107|.191T5.3T5.3T12MT19.94T71S5T9S10T6M5S2TM2S6D12.50T10.34T4.9T4.22T3.7T3.T.T2.23T.63T.19|.188T4MT2.13T8.T21.94T71S8T2S15T6MTM4S11D11.50T9.35T3.10T5.22T2.6T5.T3.23T.83|.188T6.14T6MT5ST8ST5.T2.92T60S3T6S29T7M2TM2S8D15.49T8.37T2.8T8.22T3.5T7.108|.188T5.16T3MT11ST3.3T7.91T53S5T2S39T5M7TSD7.D4SD8.48T4ST4.24T.12T2.7T11.21T2.T2.T4.T2.109|.187T6.18T7S3T2.9T.5T.88T53S50T3M7TSD6.6D9.48T4ST4.36T4.6T12.20T2.4T3.T4.108|.186T7.21TS2D.S2.6S.99T27S3TS5T3S3T10S37DS13T5M4TSD6.13D3.47T10.25T.10T4.4T15.20T2.2T3.T4.109|.185T8.22S3.S.T2.13T.89T25S21T2S36D2S2D4S6D2S5T4M4TSD6.17D.D2S.41T11.24T.10T4.4T15.20T2.T.T7.109|.184T9.3T.129T19S36D9SDS2D3S13D17S4T4MT2STSD10.15DS2.40T12.24T.11T3.T18.22T2.T.2T2.111|.181T12.4T.39T.2T2.84T5STST6S37D24S9D17S5T4MS5D5S2D5.55T4S2T6.24T.10T23.21T8.41T.70|.177T17.132S36D5S5D31S6D19S6T3S2MS2D5S3D6.53T3S5T4.35T21M2.21T9.40T.70|.175T10MT8.43T2.86S34D70S5T3M2S3D2.D2SMSD8.50T3S6T4.35T20M2T.21T6.114|.174T3M2T15.43T2.71D4.11S19D8S3D79S6DSD.2D16.47T3S7T3.34T21MT2.21T4.116|.173T2M5T14.43T.73D3.12D2S12D97S2D2.3D20.43T4S7T3.34T23.21T4.48T.68|.164TS4.3T5MT14.45T.76D.11D111SD3.3D21.42T3S7T6.25T4.3T22.22T5.116|.162T4M2ST7MT7.4T.47T2.76D.11D113.6D21.40T3S8T8.23T5.2T22.22T6.115|.159ST5M3T6MT9.51T.73D3.2D.12D112.5D26.36T3S11T5.23T28.24TMT3.115|.157S2T4M5T16.50T.T.72D2.16D111.6D27.35T3S6T2S3T6.23T26.25T5.115|.155ST8M3T17.20T4.8T2.7T4.T.5T.91D110.5D30.33T2S6T4ST8.22T24.27T5.115|.152S2T2STST4S2MT19.18T5.3T20.2T.93D110.5D31.32T3S4T17.19T25.4T3.21T4.115|.48T.102S2T2S4T2S3M2T5.3T11.19T.6T7MT5.T.101D109.6D31.D2.29T3S3T19.17T22MT2.5T4.21T.117|.48MT2.98T3STS2MT2M7T2.9T8.12T.16T3MT5.104D108.7D34.29T3S4T19.16T15MTM5T3.5T5.20T.117|.47SM2T.98T2SM9S2M3T2.10T7.19T6.3T8.106D108.6D35.29T3S2T23.13T19M4T4.5T4.138|.48T2.98T2M6S2M2S2M2T3.12T8.17T8.2T.112D108.4D39.27T4ST24.11T8M2T3MT4MT2M3T5.5T3.21T2.115|.45T3.101TM6S5M2T3.13T8.16T8.T2.111D110.3D40.22TS3.T4S5T20.10T3MT5M3T2M2T2M3TM10.3M2.139|.43T4.100T.TM3SM2SMS3MT4.13T8.6T.8T7.3T2.111D110.3D41.20STS4T4S3T23.8T4MT2S3M15TMTM5.2M5.137|.40T2.T2.101T.T3MSMS7T4.18T3.4T2.T2.2T.T7.9T2.109D108.4D42.18S7T4S3T18MTMT8.2T3M2T2S3M14TMT2M15.15T.118|.40T2.106T2MS9MT4.26T3.T10.6T4.111D108.4D42.18S7T4S2T6MT28M2T2S3M15T2M20.10T2.118|.140D.7T2MS9MT4.26T11.T.7T2.114D106.4D43.18S8T15M10T14M3T3SM41.7TM2.117|.139D3.4T3M2S9M2TMT.30T4.9T3.116D105.5D41.18D2SDS8T12M11T14M3T6M41.5TM2.117|.138D3.5S2M3S9MS4.39T.2T3.118D104.4D42.17D6S8T4M20T10M6T5M42.3M5.116|.136D5.3S2TM3S5DS9.38T2.4T.118D104.3D29.D9.20D7S9M25T8M6TM3T2M42.3M4.2M3.111|.135D5.3S3TM2S5D2S9.31T2.5T2.2T.122D101.3D30.5D4.20D9S10M24T7M55.3M3.6M.31T.77|.135D4.2DS3M4S3D4S3MS5M.31T3.3T.T3.122D100.4D30.6D3.5D27S9M2S2M18T4M60.2M2.116|.135D4.2DS3M4S3D6S6M2.30T4.5T2.123D100.3D31.7D2.D32S17M14T3M23SM36.22M.97|.134D4.3S3M4S3D7S6M2.29T5.5T.125D98.3D31.9D.D35S13M16TM5TM55.15M.104|.132D5.3DS4M2S4D6S7M2.29T5.2T4.126D96.3D29.6D44S12M22T3M54.15M.103|.130D6.2D3S2M4S6D4S6M3.28M6.133D95.3D29.5D45S10M82.42M.75|.129D7.D3S3M3S7D2S8M3.28M6.123S2.3SD.3D96.D28.5DS2D2SD41S8M15N7M4NM57.15M.102|.5T.123D.D4.D3S3M3S4DS3D2S7M6.26M5.125S5D.D2.2D123.4D2S6D40S7M13N6BN9M8N4M2NM42.15M2.100|.130D9S3M2S4D3S2D3S5M9.24M5.125M.2M.3D2.4D120.4D2S2MS9DSD15S2D17S5M10N15BN6M5NMN3SN3M42.116|.123S.5D5.D3S5MS4D8S3M12.6M5.11M6.133D.6D118.4S3M3S3D2S2MSD16S2D17S4M10N10S9N4M4N5MSN2M2NM40.116|.128D5.D4S5MS4D7S3M24.7M9.141D2S2D115.2S3M3S4DS5D16S2D4S2D10S4M8NMN18SN7MN5M2N3BMNM41.115|.127D4.3D4S7D5S8M40.142S5D115S2M6S4D2SD17S5D2SD9S5M6N22BN6BN6B3N2B3M41.15M2.98|.127DSD2.2D4S6D8S7M40.142S2MDSD53.D32SD27S2M5SD7SD18S4DSD9S5M5N22BN15BNB5MBM41.14M3.97|.126S3D2.D3S8D11S4M40.142S4M2SM2D46.5S5D13.D9S4D26S2M5D3SD24S5DSD7S4M6B4N7S2N13B2N5BN6B2N3BM2NM38.16M3.97|.126SM2D7S9D5SD3S3M41.142S5M4SD41.8S7D7.9D.5SM2S2D24S2M5SD2SD11SD12S8D4S6M5NMBMBN17B2NBN18B2N2M2BM38.16M3.97|.125S2MD9S9D2S9M43.141S4MSM2SD34S7.9S2M2S2D4.19M3D22S4M5SD14S3D9S5M2S3D2S5M7N4BNDN30BN11BMBM38.16M4.96|.122MS.SM2D10S8DSMS9M43.124M2.14M2S2M2SM2SD34S4.12SM3S2.22M3S2D17S5M6SD15S3D6S6M4S2MS6M7N4BND2N3DSN37B4M35.15M10.93|.122MS3MD10S5M2SDS2MS9M44.125M.14M10S2D8S2D20.46M2SD17S2M10S3D13S3D4S4MS3M4SMS6M8N4BND4N41B4S2M32.10M2.4M11.2M.7M.80|.119M2.2S3MD9S4M4S2DS12M46.139SM8S4D3S4D19.47M3SD15S3M9S2D14S3D2S3M7SM19NB2N2BD4N37B7M3S2M31.11M.5M14.87|.119M8D7S3M7S15M47.140M7S4MS8D15.50M3SD13S3M8S3D14S3D3S4M6SM5SMS4M6B2NB2N45B6M4SM3S5M22.11M3.3M.2M13.86|.118M5S2DSD6S3M2S5MS3MS11M49.139M7SMSM2S9D6S3D4S2.26M2.13M3S.3M3S2D10S5M9SD17S3D2S2M10B2MS4M8BNSN48B5M5SM5S3MSM2S2M13.13M7.3M18.80|.117M3S3MD5SD2S3M2SDS4MS3MS9M52.138M5S6MS8D4S3MS8.24M8.9M3S2.2M3S2D8S6M10S2D12SD2S10M7S2MBM4BM4BDNBDN48B2NB4SM3SM9S3M2S2M12.12M7.5M17.79|.117M3S2M2D5SD2S5DS8M4S8M51.139M2.7S5M5S8MS7.2S.2M2.16M3.5M2.12S.2M3S3D5S7M6SM3S4M3SD7S16M3S2M5N3MBN2B2SN50B4S8MS2M6S3M3S4M10.11M8.5M2.M14.78|.116M3S3M2S2D2SD3S3MS6DS2M5S9M50.138M3.10SM21.6M.15M3.3MS.3M2.M3.3M5.2M4S13M6S4M6S4D7S3MS17MSM2N4MB2SBN10D5N24D8SN2S12MSMS2M4S2MS2M2S5M10.10M7.7M.5M10.78|.115M3S3M2S2D7S8DS4M5S9M50.100M.34M.2M7S3.5SM22.3M3.12M4.M2SM2.M22S7M12S2MSM5.M2S2MSD2S3M2SMSD4S9D2S4M2BN2BSN9D13N14D12S4B4SB2S2D2S7MS4MSM4S4M14.6M7.14M9.78|.115M3SM3BSD6S4MS2D2S4M3BMSM2S9M49.133M13S2.15M4.M6.3M5.12M4.M4.M14SM23S6M4.6S4MS9D6S2D2S3DS4MSMBN9D19N7D3N2D11S2N2B4NB4SD2SDS10MS2M3S6M12.6M7.2M.11M10.77|.114M9SD5S5MS3DS3M2B3S2M2S8M51.98M2.32M13S4.18M.6M9.8M10.M13S4M21S2MSMSM3.9S8MS3D11S7M4BSN6D25N5D12N12SDSD6S9M2S2M2S9M.2M3.7M9.17M6.78|.113M10D5S3MS3MS2DS4M2B3S11M51.92M2.37M15S4.25M9.6M10.M13S5MSM18S6MSM.10D2S5D15S2M3SM6B2N4D2ND26N2D12N11S2D10S8MSMSM2S9M.3M.7M9.18M8.76|.112M10D3S10MS3DS2MSMB3SBS9M51.92M.2M.35M11SM3S2M3.M.13M2.11M6.6M9.M14S2MSM21S3M2SM2.10D3S2D16S3M10N7DND41N8D2S2D11S7M3SM2S8.6M2.6M7.22M5.76|.112M9D3S13MS2MS2MB2NB2M2S7M54.85M.43M12S5M2.2S2.M2.9M4.11M4.4M9.3M11SMSM24S3MS4M2.7D24S2M4B5M2N7D37ND4N6D17S8M2SM4S6M3.3M5.3M6.23M5.76|.112M9D3S12M4S2M3B4S8M55.85M.43M11S2M4S2.4M5.7M4.11M3.2M.2M9.2M.M9SMS2M23S2M4S5.7D24S2M4S5MN2BNB2S2D65S9M2SM3S4M6.2M14.23M6.75|.111M9SD3S5MS5MSM2S3M4B3S8M56.129M10S2M7.6M2.7M4.9M8.M7SM3.2M16SM20SM4S7D.4D25S2M5S3D2S4M2BN4D64S17M8.2M15.20M5.76|.111M8S2DS7MS2DS3M2B3M2SM2B3S8M59.126M20.14M4.5M.2M9.M18.M35S3M3S3.4D25S7M4D3S2M2N6S3D60S13M2SM21B2M4.19M5.76|.111M9S2DS4M2SMS4M4S2MS3M2BSMS7M64.121M16S3M4.11M4.5M6SM3.3M38.2M12SM2SM3S2.6D.2D22S7M3B2S3M4S4N4D61S6MS3M29BM2.20M3.77|.111M10S6M4SMS3M3S6M3S8M39.M25.121M15S5M5.10M2.5M6S2M.5M19.7M9.10M10B2MS2.7D26S6M4B2M2SM2B5N7D57S12M9SM17B3M.20M3.3M.73|.111M9S6M2S6M4BS2M3S2M2S7M30.M11.2M21.122M25.10M13.6M20.10M.2M2.12M8B3MS2.7D30S3M4B8NBS5N2BN5D57S10M6S3MSM20.16M5.M3.73|.110M9S3MS3MS8M3BM2BS5MS7M30.2M32.122M26.10M12.4M23.25M6B2M6S.7D33SM6S2MBM5BN2S2M2BS3BNBNS8D50S7M5S6M26.10M11.70|.111M7S10M3S5M2B3S14M30.2M33.121M33.5M9.4M26.21M3BN3BM6S2.7D34SM3S9M2S2MSBM4B3S3D2SN5S2D51S7M2S9M26.9M12.68|.111M7S3MS5M3BMBS3M3B3S10MS3M29.M9.M27.4M4.8M.103M7.7M20.3M8.2M28.20M3BM11S2.7D34S13M2S2MS11D2SN3S5N2D7S3D39S7M2S10M25.11M4BM2BM2.B.66|.111M6S2MSM3S2M4BSBS2M3B3S2DSBS5M2S6M26.2M7.2M29.2M6.124M29.3M29.9M2.7M15S3.6D17.4D17S3D2S12M4S4B2N2D4S4D10SD40S9M3S9M26.10M6.B4.66|.111M8SM11S4M3B3SD2BMS13M27.M7.3M40.120M16BM12.M31S2.6M5.3M16S4.6D17.4D25SD4S5M2BN3BD8S4DSD48S11M3S9M26.9M3.8B2.64|.112M8SM11S4MBMB2S4MS9M39.2M2.M40.118M16BM12.M18BMBM11S.5M25S5.8D16.3D30S4M5BND3S2D4S5DS4D12ND2SD27S13M4S5M28.8M2.10B3.62|.112M8S3M11S4MS18M84.116M16BNBM31BM13.4M5.5M15S7.7D9SD39S5M4BSDBS2D7S6D7SDS3D7S7D14S17M35B2M.8M.14B2.59|.111M8S4M11S21M86.115M19N2M2N3MNBM37.M9.3M15S8.8D6S4D17S2D5S6D9S4M3S7D6S7D4S2D4S11BS4D6S23M36B2M2.6M2.M.13B.59|.111M6BM2S3M13SM3SMS12M80.3M3.7M3.M2BM.100M21N6BN2B2M63S8D3.5SD2S5DS3D14S3D4S11D6S5M4S3MBSD3S6MS2NS2D5S9B5S32M2BM35B2.6M4.16N.56|.111M9S4M11S3M2SMS11M27.2M3.5M41.4M2.M2.7M8.98M.M25NBMBNB5M20BM39S9D4S18D10S30M6BM2B2S7B2N2SD8SB3N2B6S33M2B3M17BM13B4M2.5B2.18N.55|.110M10S3M9BMS20M29.5M29B2M12.5M2.3B4M10.96M58BM40S33D7S13M3S14M5S12B2NS3D8S2B2N3B6S10B2SB5S15M2B3M17BM14B4M.5B2.74|.110M7B2MSM11B2S6M2S11M31.3M25BM19.9M14.95M58BM42S26MS8D2S5M2S8M6S9M6S5M2SM2B3SNS3D6S4B12S3BS3B2SB11MS12M3B2M32B5M.3M2.20N.53|.108M9B3M6BM3B3MS18M59B3M4B3M5BM5.9M13.96M102S24M2S14M4S6M8S7MSM11B5N2SNS2NDS7B4S2B3S2B3SB4S4B13S11M4B4M30B5M.2MB2.74|.106M11B3MBM3B3M2B2M3S6MS3M72B4M16.6M10.101M99S20M6S14M3S4M9S10M12B2N5S3DS6B5SB7SB8S2MB14S9M6B4M31B3M.3B2M2B.20B.50|.105M12BMBMB7MB3M2S5M9SM61B2M2BMB9M2.4M4.8M9.104M2.2M95S14M12S12M16S9M12B2N6SNDSNBS10B17S3MB13MS5M6B7M30B3M.3B2MB2.20N.50|.103M9B2MBM2BMBM2B3N2BNB2M2S8M39B7M15B24MB4M7BM.3MB2M2.99M5.9M96S9M15S10M18SM2S3M11B10SNS4D2S6B20S2MB14M7BM4B9M16B7M5B3M2.2B4.22B3.47|.103M8BN2B3M6B3NB2N2BM2S10M35BMB7M15B38M2.2MB3.101M12.M124S4M18S2MS2M2SM10B12NS3BS2B11NBNB12S3B14M4B5MB11M11B2M2B6MBM4B4M.2B4.23B3.46|.103M6NB2N2B3M2B5N2BN3B2M4SMS7M35B6M17B46.91M.10M12.M144S5M15B13S2B4MS2MB22S2B16MB20M10B3MB4M12.2M3.26B3.44|.4NM2.90M.5M4N4B4M4B5N5B2M8S4M14B2M21B6M4BM8.M3B47.89M6.4M14.4M141S5M22B13S3B8N2B7M4B40M10B9M5BM10.26B4.40M.B|.10N2M2.82M3.3M5NB7M3B6N3B5M24BM24B15M2.4B47.90M9.M15.4M139S5M25B20N2B7M4BM3B37M12B8M4B3M9.25B5.29B2.7B.4|.20M.74M3.3M4B10MB4NB2NBNB6M31.M12B2MB20.3B47.91M8.2M14.5M.M131S11M28B17NB5M5B4S2MB38M8B10M3BMBM3BM5.25B3NB2.27B2.B.11|.22M5.67M3.2M5B10MB6N2B7M24B2M20B22.2B49.90M9.2M11.8M130S7M4S3M24B3M7B16M4B7SB40M2B3M2B10MBM7BM5.25B3NBNB2.40|.25MNM.65M4.M5B11MB5NB9M12B2M3BM19B2M3B24.5B47.91M9.5M8.13M125S4M9S5M20B4M8B5NB6M3BM2B66M4B2M3.3M.25B3N4B2.40|.28NM2.62M4.M5B11M2B15M16B5M13B31.5B45.93M21.17M99BM24SM34B6M4B34SB39MB4M3B6M2.M2B2.3M2.25B3N2BNB4.38|.30M5.57M9NB20MBM3B6M3B7M3B8M4B38.4B46.96M17.17M12.5M5.M137B3M4B35.B51M2B2M3.34B3N2B3NB5.7B2.B.24|.33M2NMB2.B.51M9B21M4B17M2BM2B48.7B40.100M15.18M15.11M134B3M6B36NB51.M2.35B3N3B4NB2.7B2.27|.35B8.48M8BNBMB19M4B63.11B2.3B30NB4.107M10.19M13.13M141B92.36B3N4B3NB2.36|.39B2NB2.6M.39M6B11N2B7M2B7MB59.15B3.3B27N3B3.107M9.21M6.2M10.8M140B4MB86NB3.34B5N3B8.33|.40B7.4B2.36M6B2NB3NB3N4B75.16B2.4B25N6B.106M12.20M6.2M10.2M.5M140B4M2B86NB3.34B7NB7.33|.19N.22B6.2B3MB2.32M5BN5BN8B3NB24MB43.26B24N8.107M12.20M18.M2.4M5.M126BM2B98NB4.33B7NB5.34|.44B6.B3MB.31M4B3N2BNB4NBN3B2N3B63.30B24N8.108M12.22M3.M11.2M3.4M3.2M114BM8B106NB3.32B7N2B5.33|.41B2.B4N3B.B4.28B2M4B3N2B4N5B3N3B16M2B46.28B25N8.109M3.M5.17M7.4M12.4M.4M74B2M25B134NB4.33B5NB3.35|.36B18.29B2NB5NB9N2B4NB66.28B6NB2N7B6.2B2N7.114M6.16M2B2M5.2M15.7M71B5M19B145.18B4.12B4NB3.B3.30|.36B17.3B4.20B4N3B3N2B2NB2NBNB71.32B3N15B.6N6.119M2.15M3B5M20.7M70B5M15B164.2B10.8B4NB3.B2.30|.26B3.2B24.B3NB3.B.5B.5B8NBN5B2NB5NB71.33B2N15.8N4.37N4.83M.12M2B7M9B3M8.5M4.3M3.2M13BM37BM2B199.12B10.B.27|.25NB26N2B6NBNB12N12B2NB81.33N17.2N2.5N2.37N5.82M2.12M3B7MBMB10M5.M15.3M12B4M7B13M13B193NB2NBNB6.12B13.2B4.18|.29B23N3B14NB2N12B88.30N20.N2.5N.32N12.81M3.10M3B21M3.6M20.3M4B2MBM3B200N4B3NB4NB4N15B4.7B4.2B20.15|.28B24N4B6N2BNB3N4B2N10B17NBNB24.2B42.31N14.N.9N2.30N10PN4.70M.22M3B4NB17M.7M8BM11.M4B2M5B204N3BN2BNB2N3BN7BNB2NB4NBNB3.5B6.2B16NB3.13|.27B24N5B7NB2NB5N6BNB22N4B4NB20.B42.25N3.N14.9N2.N2.29N8PNP3N3.17N2.51M.22M3B4N2B16M.7M3B11M4BMB7M5B201N2BN16BN2B3NB9NB27N2BN3B7.9|.28B23N4B7N3B6N6B24NBNBN4B67.16B4.3N3.N12.6N7.2N2.27N8P7N2.17N2.50M3.22M3B2N5B15M.6M2B234N16B2N3B15N2B11.B10N6B10.2B3.|.30B25N3B15NB28N4BNB71.13NB3N.6N2.6N.5N14.28N7P6N5.95M3B3NB18M.4M2B234N5BNB4N4BN2BNB16N5B21N2B10NB3N3B|.16N7.8B27N3B6NBN4B30N3B71NB.9NB2.6N.5N4.9N15.26N8P9N4.41M.M3.50M6B20.2M2B234N3B8N9B16N8B2N2BNB22NB2NBN3B.|.16N4.18B26N3B34N3B77.B.2NB3N2B2N7.4N3.7N17.25N9P10N4.35M7NM5.49M7B19.2B232N5B7N2B2N7B17N5B2NBN7B26.2|.11N4.14B2.2B2.2B58NBNBNBNB74N9.2BN9.7N26.25N11P10N4.34M3NM5N5M3.49MBMB20.3B27.B204N2B7N2B2N6B19N2BN2B4N2B30.3|.8N7.11B38MB9NB4N3B7NBN6BN3B2NB69N13.N9.7N26.3N.22N12P9N3.33N2M3N16.48M2B20.5B22.B.B217N4B3NB26N9BNB22N2B|N.2N3.N9.8N2B128N4B13N15.N6.11N23.2N4.22N11P10N5.30N3M2N4MN12.50MB20.5B21.B.B3.3B201N5B2N2BN3B2N3B26N10B22N4|N.N18.3N2BN4B49N3B70N8B9N25.17N15.2N8.17N12P12N11.23N7MN6BN7.50M2B45.9B179N2B17N7B9N3B29N9B15NB3NBN5|N21.5NB8.B29S4B9N3B37.B31N38.N5.17N26.15N15P14N10.21N5.2M.MN3BMN4.53M2B5NB244N7B7N4B35N2BN6B4N2B5N2BN8|N18.13B2.B36SB8NB52N6B10N49.16N16PN8.14N15P22N4.93MBN4B51.2B.2B56.B133N3B6N4B42N6B4N2B5N10|N13.19B7NB4NB2N6B27NB6NB34NB3N2B4N6B10N50.7N5.4N12P4N5.17N7SN7P25N2.93MB4N4B47.4B5.3B50.3B108N2B19N3B52N3BNB2N8BN12|N9.20NB6N19B7NB9NB3N4B5N3B29N11B6NB7N2B3N37.2N11.8N8.N18.20N15P25N4.89M2.2B4NBN2B46.4B7.B37NB14.2B107N2B19NB55N8BNBN16|N6.21N60B21N25.3N3.3NB5N6.8N23.N.N9.4N2.3N21.26N14P28N10.81M2B7N4B41.7B7.6B156N3B18NB2NB50N7B7N15|N3.24N25B12N20B20N28.N24.2N20.N4.4N10.3N2.3N18.29N14P36N6.79MB7N5B36.9BNB3.5B4.5B4.2B25.B11.B36N3BN5B2N2B59N2B70N6B10N15|.32N19B12SBN17B2.4B12N24.3N43.N9.N2.6N9.3N3.N22.24N5.N9P42N4.78B9N4B30.23B5.19B12.3B11.B35N15B59N2B66N2B2N2B9.2B2N16.|.33N19B9S4B8NB2N3B3.6B.2B2.B6N8.N3.N6.6N34.4N13.N.7N2.2N37.24N15P42N2PN6.78B7NB25.50B11.5B13.B12N2B21N7BN2B128N7BN3B.2B5.B2N13.5|.35N18B7S5BNBN.3N2.24B2N.2N3.19N34.8N10.5N43.25N14P37N16.82B23.54B4.14B11N.B7N9B22NBNB132N.20B2.17|N4.35N17.47N.20N31.3N2.6N10.5N42.27N13P40N7.N6.25N2.60B17.46B8.18NB12.NB4N14B153N.37N3|N5.40N6.61N7.4N29.9N3.3N7.6N38.31N12P43NP2N10.26N.66B2.3B.47N2B8.20NB11N25B90.3B41.7BN2B.42N3|.N.106N12.N30.8N8.N5.6N34.N2.32N11P43N5P3N7.145NB4NB3N.24B3N12.N20B87.5B3.4B2.B2N2.B22.59|.108N42.6N12.N4.7N8.N22.37N6P52N10.147N2BN6.25BN8.3N3.N20B86.19NB19NB.60|.110N32.N7.4N13.N9.3N7.N20.39N7P50N4PN7.148N9.25N8.2N4.3N.N2.2N14B84.22NB2N6.70|.110N22.11N8.6N10.N10.3N21PN5.39N6P51N3PN11.147N9.25N4.4N5.5N.N16B65.5B13.20N4B3N2.72|.111N18.14N2.N5.6N9.2N12.3N7.2N13.41N4P57N13.147N9.44N21B5N2B30.B8.B8.10B5.21N.7N3B3N.73|.110N16.6N5.26N2.5N5.8N7.5N2.48N5P56N16.75N2.70N10.45N2.3N26B27.B3N.44N.8BN2.77|.128N2.N11.N4.12N4.4N6.2N26.43N5P65N10.74N.72N11.36N2.10N21B2N2BNB29.49NB3NBN7.6N2B4N2.58|.124N25.N3.5N7.N7.2N20PN5.42N4P66N12.146N14.38N2.9N19B12N2B7N9B5.43N.NB15N2.N5B2N3.58|.114N2.N20.3N9.3N13.2N.N2.4N9.N.3N11.N.23N2.12N6P65N11.155N17.47N17B8N18B5.43BN.B15N2.N.67|.114N9.N11.4N5.7N14.2N36.17N21P69N13.157N18.48N12B11N11B7.49N3.3N2.76|.117N11.2N3.7N3.7N2.4N5.N2.2N39.12N11P81N15.67N4.96N7.51N4.N.6N2BN4B2N3B2NB7N.73N2.61|.120N9.5N6.8N3.16N6.4N4.2N21.11N16P77N16.64N9.5N6.116N.13N2.11N2.9N7B3.148|.130N11.7N2.5N7.3N9.3N3.3N25.7N10PN4P77N15.N2.62N10.5N8.114N.33N3.5N4.150|.133N8.9N12.N7.4N10.N14P3N8.4N8P85N15.60N17.N7.152N12.N4.144|.136N5.9N11.2N5.3N6P2N20P4NP2N5.4N15P77N17.57N23.9N.137N20.149|.148N7.13N45.10N13P69N17.N2.56N4PN26.101N3.26N.3N14.2N6.152|.159N4.3N7P7N21PNPN15.11N8P64N23.57N33.62N3.32N3.27N18.160|.160N2.5N6P4N8.N15P12N9.3N19P60N24.68N19.37N9.3N4.3N12.60N13.164|.168N11.2N28P8NP3N22P61N18P2N10.116N14.4N23.27P3.24N11.164|.171N6.N14P8N40P5N7P48N38.131N.N6.4N3.4N3.49N3.5N5.167|.176N16P21N22.N11P4N9P35N4P3N35.138NPN2.5N4.232|.183N2.N15P22NP3N11.2N.N22P36N22.398|.195N21PN2PN14.N.24N4P40N14.402|.215N2.N3.45N6P3N2PN2P18N13.409|.284PNP3N14.417|.720|.720|.720|.720|.720|.720|.720|.720|.720|.720|.720|.720";var nd={M:{name:"Temp\xE9r\xE9"},D:{name:"D\xE9sert"},S:{name:"Steppe"},T:{name:"Tropical"},B:{name:"Bor\xE9al"},N:{name:"Toundra"},P:{name:"Polaire"}},Rs=720,Sl=360,vl=null;function r6(){vl=new Uint8Array(Rs*Sl);let i=td.split("|");for(let t=0;t<Sl;t++){let e=i[t],n=0;for(let s=0;s<e.length;){let r=e.charCodeAt(s++),o=0;for(;s<e.length&&e.charCodeAt(s)>=48&&e.charCodeAt(s)<=57;)o=o*10+(e.charCodeAt(s++)-48);o=o||1,vl.fill(r,t*Rs+n,t*Rs+n+o),n+=o}}}var ed=(i,t)=>vl[i*Rs+(t%Rs+Rs)%Rs];function C1(i,t){vl||r6();let e=Math.min(Sl-1,Math.max(0,Math.floor((i+90)/.5))),n=Math.floor(((t+180)%360+360)%360/.5),s=ed(e,n);if(s!==46)return String.fromCharCode(s);for(let r=1;r<=6;r++){let o={},a=null;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(l),Math.abs(c))!==r)continue;let h=e+l;if(h<0||h>=Sl)continue;let d=ed(h,n+c);d!==46&&(o[d]=(o[d]||0)+1,(!a||o[d]>o[a])&&(a=d))}if(a)return String.fromCharCode(a)}return"M"}var Ln="#ffc95a",o6="#ff9db8",P1="#ff9548",yl="#a9c4ff",id="#eef1f8",Ge=(i,t="0 0 24 24")=>`<svg class="ic" viewBox="${t}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,D1=(i,t,e)=>{let n=i+e*.3,s=t-e*.954,r=t+e*.954;return`<path d="M${n.toFixed(2)} ${s.toFixed(2)}A${e} ${e} 0 1 0 ${n.toFixed(2)} ${r.toFixed(2)}A${(e*.78).toFixed(2)} ${(e*.98).toFixed(2)} 0 0 1 ${n.toFixed(2)} ${s.toFixed(2)}Z" fill="${id}" stroke="${yl}" stroke-opacity=".6" stroke-width="1"/>`},Ar=(i,t,e,n)=>e?`<path d="M${i} ${t+6}V${t}"/><path d="M${i-2.6} ${t+2.4}L${i} ${t-.2}L${i+2.6} ${t+2.4}" stroke="${n}"/>`:`<path d="M${i} ${t-6}V${t}"/><path d="M${i-2.6} ${t-2.4}L${i} ${t+.2}L${i+2.6} ${t-2.4}" stroke="${n}"/>`,_l=(i,t,e,n,s=8)=>{let r="";for(let o=0;o<s;o++){let a=o/s*Math.PI*2;r+=`M${(i+Math.cos(a)*e).toFixed(2)} ${(t+Math.sin(a)*e).toFixed(2)}L${(i+Math.cos(a)*n).toFixed(2)} ${(t+Math.sin(a)*n).toFixed(2)}`}return`<path d="${r}"/>`},Ki={sun:Ge(`<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2.2" fill="${Ln}" stroke="none"/>${_l(12,12,6.8,9.6)}`),sunrise:Ge(`<path d="M6.8 17a5.2 5.2 0 0 1 10.4 0"/><path d="M2.5 17h19" stroke="${o6}"/><path d="M4.5 20.5h15" stroke-opacity=".45"/>${Ar(12,3.2,!0,Ln)}`),sunset:Ge(`<path d="M6.8 17a5.2 5.2 0 0 1 10.4 0"/><path d="M2.5 17h19" stroke="${P1}"/><path d="M4.5 20.5h15" stroke-opacity=".45"/>${Ar(12,9.4,!1,P1)}`),moon:Ge(D1(12,12,8.2)),moonRise:Ge(`${D1(9,13,6.6)}${Ar(19.5,6.5,!0,yl)}`),moonSet:Ge(`${D1(9,11,6.6)}${Ar(19.5,17.5,!1,yl)}`),sunUp:Ge(`<circle cx="9" cy="13" r="3.4"/><circle cx="9" cy="13" r="1.6" fill="${Ln}" stroke="none"/>${_l(9,13,5.4,7.4)}${Ar(20,6.5,!0,Ln)}`),sunDown:Ge(`<circle cx="9" cy="11" r="3.4"/><circle cx="9" cy="11" r="1.6" fill="${Ln}" stroke="none"/>${_l(9,11,5.4,7.4)}${Ar(20,17.5,!1,P1)}`),finger:Ge(`<path d="M10 21.5l-3.6-4.3a1.6 1.6 0 0 1 2.4-2.1l1.2 1.3V8.2a1.6 1.6 0 0 1 3.2 0v5.3l3.8.7a2 2 0 0 1 1.6 2.3l-.8 5"/><path d="M3 5.5h4.5M5 3.5l-2 2 2 2" stroke="${Ln}"/><path d="M16.5 5.5H21M19 3.5l2 2-2 2" stroke="${Ln}"/>`),close:Ge('<path d="M7 7l10 10M17 7L7 17" stroke-width="2.2"/>'),chevL:Ge('<path d="M14.5 5.5L8 12l6.5 6.5" stroke-width="2.4"/>'),chevR:Ge('<path d="M9.5 5.5L16 12l-6.5 6.5" stroke-width="2.4"/>'),more:Ge('<path d="M9.5 6l6 6-6 6" stroke-width="2.2"/>'),cloud:Ge(`<path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A5.6 5.6 0 0 0 7.4 9.3 4.6 4.6 0 0 0 7 18.5z"/><path d="M8 18.5h9" stroke="${Ln}" stroke-opacity=".9"/><circle cx="18.5" cy="5" r="1.6" fill="${Ln}" stroke="none"/>`),system:Ge(`<circle cx="12" cy="12" r="2.6" fill="${Ln}" stroke="none"/><circle cx="12" cy="12" r="5.6" stroke-opacity=".7" stroke-width="1.4"/><circle cx="12" cy="12" r="9.4" stroke-opacity=".7" stroke-width="1.4"/><circle cx="17.6" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="5.4" cy="5.4" r="2" fill="#7fb0ff" stroke="none"/>`),plus:Ge('<path d="M12 5.5v13M5.5 12h13" stroke-width="2.3"/>'),gear:Ge(`<path d="M10.3 3.2h3.4l.5 2.3 1.6.9 2.2-.8 1.7 2.9-1.7 1.6v1.8l1.7 1.6-1.7 2.9-2.2-.8-1.6.9-.5 2.3h-3.4l-.5-2.3-1.6-.9-2.2.8-1.7-2.9 1.7-1.6v-1.8L4.1 8.5l1.7-2.9 2.2.8 1.6-.9z"/><circle cx="12" cy="12" r="2.6" fill="${Ln}" stroke="none"/>`),down:Ge('<path d="M12 4v15M6.5 13.5L12 19l5.5-5.5" stroke-width="2.2"/>'),clear:Ge(`<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="2.2" fill="${Ln}" stroke="none"/>${_l(12,12,6.8,9.6)}`)};function In(i){let t=(i%360+360)%360,e=10,n=12,s=Math.abs(Math.cos(t*Math.PI/180))*e,r=t<=180,o=r?t<90:t>270,a;r?a=`M${n} ${n-e}A${e} ${e} 0 0 1 ${n} ${n+e}A${s.toFixed(2)} ${e} 0 0 ${o?0:1} ${n} ${n-e}Z`:a=`M${n} ${n-e}A${e} ${e} 0 0 0 ${n} ${n+e}A${s.toFixed(2)} ${e} 0 0 ${o?1:0} ${n} ${n-e}Z`;let l=t>2&&t<358?`<path d="${a}" fill="${id}"/>`:"";return`<svg class="ic moonph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2c3346" stroke="${yl}" stroke-opacity=".45" stroke-width="1"/>${l}<circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/></svg>`}function sd(i=document){i.querySelectorAll("[data-ic]").forEach(t=>{Ki[t.dataset.ic]&&(t.innerHTML=Ki[t.dataset.ic])})}var qe=Math.PI/180,Ho=180/Math.PI,Qn=i=>(i%360+360)%360,a6=29.530588853,L1=1495978707e-1,od=1737.4,B1=6378.14,l6=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0]],c6=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],ad=69.2*1e3;function Tl(i){let t=(Er(i+ad)-2451545)/36525,e=Qn(218.3164477+481267.88123421*t-.0015786*t*t),n=Qn(297.8501921+445267.1114034*t-.0018819*t*t)*qe,s=Qn(357.5291092+35999.0502909*t)*qe,r=Qn(134.9633964+477198.8675055*t+.0087414*t*t)*qe,o=Qn(93.272095+483202.0175233*t-.0036539*t*t)*qe,a=1-.002516*t,l=(119.75+131.849*t)*qe,c=(53.09+479264.29*t)*qe,h=(313.45+481266.484*t)*qe,d=0,u=0,f=0;for(let[M,g,m,x,_,v]of l6){let y=M*n+g*s+m*r+x*o,E=g===0?1:Math.abs(g)===1?a:a*a;d+=_*E*Math.sin(y),u+=v*E*Math.cos(y)}for(let[M,g,m,x,_]of c6){let v=g===0?1:Math.abs(g)===1?a:a*a;f+=_*v*Math.sin(M*n+g*s+m*r+x*o)}let p=e*qe;return d+=3958*Math.sin(l)+1962*Math.sin(p-o)+318*Math.sin(c),f+=-2235*Math.sin(p)+382*Math.sin(h)+175*Math.sin(l-o)+175*Math.sin(l+o)+127*Math.sin(p-r)-115*Math.sin(p+r),{lon:Qn(e+d/1e6),lat:f/1e6,dist:385000.56+u/1e3,T:t}}function ld(i){let t=(Er(i+ad)-2451545)/36525,e=280.46646+t*(36000.76983+t*3032e-7),n=(357.52911+t*(35999.05029-1537e-7*t))*qe,s=Math.sin(n)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*n)*(.019993-101e-6*t)+Math.sin(3*n)*289e-6,r=(125.04-1934.136*t)*qe;return Qn(e+s-.00569-.00478*Math.sin(r))}function cd(i){return(23.4392911-.0130042*i)*qe}function Rr(i,t,e){let n=Tl(i),s=cd(n.T),r=n.lon*qe,o=n.lat*qe,a=n.dist*Math.cos(o)*Math.cos(r),l=n.dist*(Math.cos(o)*Math.sin(r)*Math.cos(s)-Math.sin(o)*Math.sin(s)),c=n.dist*(Math.cos(o)*Math.sin(r)*Math.sin(s)+Math.sin(o)*Math.cos(s)),h=wr(i,e),d=t*qe,u=h*qe,f=B1*Math.cos(d)*Math.cos(u),p=B1*Math.cos(d)*Math.sin(u),M=B1*Math.sin(d),g=a-f,m=l-p,x=c-M,_=Math.hypot(g,m,x),v=Qn(Math.atan2(m,g)*Ho),y=Math.asin(x/_)*Ho,E=Ni(v,y,h,t),S=ld(i),T=Qn(n.lon-S),B=Math.cos(o)*Math.cos((n.lon-S)*qe),A=Math.acos(Math.max(-1,Math.min(1,B))),D=Math.atan2(L1*Math.sin(A),n.dist-L1*Math.cos(A))*Ho,P=(1+Math.cos(D*qe))/2;return{alt:E.alt+R1(E.alt),geoAlt:E.alt,az:E.az,ra:v,dec:y,dist:_,lst:h,elong:T,phaseAngle:D,illum:P,age:T/360*a6,waxing:T<180,semi:Math.asin(od/_)*Ho}}function hd(i,t,e){let n=(Er(i)-2451545)/36525;return Ni(270,90-cd(n)*Ho,wr(i,e),t)}function ud(i){let t=Math.min(Math.abs(i),179);return Math.pow(10,-.4*(.026*t+4e-9*t*t*t*t))}var rd=(()=>{let t=[],e=0;for(let n=0;n<=90;n++){let s=n*2*qe,r=Math.sin(s),o=Math.cos(s),a=0;for(let l=0;l<64;l++)for(let c=0;c<64;c++){let h=(l+.5)/64*2-1,d=(c+.5)/64*2-1,u=h*h+d*d;if(u>=1)continue;let f=Math.sqrt(1-u),p=h*r+f*o;p>0&&(a+=2*p/(p+f)*f)}n===0&&(e=a),t.push(a/e)}return t})();function bl(i){let t=Math.min(178,Math.abs(i))/2,e=Math.floor(t),n=t-e,s=rd[e]*(1-n)+rd[Math.min(90,e+1)]*n;return ud(i)/Math.max(s,1e-4)}function dd(i,t){let e=od/t;return .12*e*e*ud(i)}var fd=[1.06,1,.9];function pd(i,t,e,n){let s=n/L1,r=[t[0]-i[0]*s,t[1]-i[1]*s,t[2]-i[2]*s],o=Math.hypot(...r);r=r.map(M=>M/o);let a=[0,1,0];Math.abs(i[1])>.995&&(a=[0,0,-1]);let l=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],c=Math.hypot(...l);l=l.map(M=>M/c);let h=[l[1]*i[2]-l[2]*i[1],l[2]*i[0]-l[0]*i[2],l[0]*i[1]-l[1]*i[0]],d=(M,g)=>M[0]*g[0]+M[1]*g[1]+M[2]*g[2],u=[d(r,l),d(r,h),-d(r,i)],f=d(e,l),p=d(e,h);return{right:l,upv:h,light:u,rotN:Math.atan2(-f,p)}}function I1(i,t,e,n){let o=new Float32Array(145),a=new Float32Array(145),l=m=>Rr(Bn(i,t,e,m,n.tz,n.offset),n.lat,n.lon),c=-90,h=0;for(let m=0;m<145;m++){let x=l(m*10);o[m]=x.alt,a[m]=x.az,x.alt>c&&(c=x.alt,h=m*10)}let d=-.27,u=null,f=null,p=null,M=null;for(let m=1;m<145;m++){let x=o[m-1]-d,_=o[m]-d;if(x<0==_<0)continue;let v=(m-1)*10,y=m*10,E=x;for(let T=0;T<7;T++){let B=(v+y)/2,A=l(B).alt-d;A<0==E<0?(v=B,E=A):y=B}let S=(v+y)/2;_>=0&&u==null&&(u=S,p=l(S).az),_<0&&f==null&&(f=S,M=l(S).az)}let g=h>0&&h<1440;if(g){let m=Math.max(0,h-10),x=Math.min(1440,h+10);for(let _=0;_<12;_++){let v=m+(x-m)/3,y=x-(x-m)/3;l(v).alt<l(y).alt?m=v:x=y}h=(m+x)/2,c=l(h).alt}return g||(h=null),{alts:o,azs:a,step:10,rise:u,set:f,riseAz:p,setAz:M,maxAlt:c,maxMin:h,alwaysUp:u==null&&f==null&&o[0]>d,neverUp:u==null&&f==null&&o[0]<=d}}var h6=i=>Qn(Tl(i).lon-ld(i));function Pi(i,t,e=1){let n=a=>(h6(a)-t+540)%360-180,s=216e5*e,r=i,o=n(r);for(let a=0;a<140;a++){let l=r+s,c=n(l),h=e>0?r:l,d=e>0?l:r,u=e>0?o:c,f=e>0?c:o;if(u<0&&f>=0&&f-u<90){let p=h,M=d;for(let g=0;g<30;g++){let m=(p+M)/2;n(m)<0?p=m:M=m}return(p+M)/2}r=l,o=c}return null}function md(i){let t=Pi(i+6e4,0,-1),e=Pi(i,0,1),n=Pi(t,90,1),s=Pi(t,180,1),r=Pi(t,270,1);return{start:t,end:e,q1:n,full:s,q3:r}}function El(i){let t=Qn(i);return t<6||t>=354?"Nouvelle Lune":t<84?"Premier croissant":t<96?"Premier quartier":t<174?"Gibbeuse croissante":t<186?"Pleine Lune":t<264?"Gibbeuse d\xE9croissante":t<276?"Dernier quartier":"Dernier croissant"}function gd(i,t){let e={ready:!1,w:0,h:0,data:null},n=new Image;return n.onload=()=>{let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0);let o=r.getImageData(0,0,s.width,s.height).data,a=new Float32Array(s.width*s.height);for(let l=0;l<a.length;l++)a[l]=o[l*4]/255/.59;Object.assign(e,{ready:!0,w:s.width,h:s.height,data:a}),t&&t()},n.src=i,e}function U1(i,t,e,n){if(!n.ready)return;let s=Math.min(3,window.devicePixelRatio||1),r=i.clientWidth||i.width,o=Math.max(8,Math.round(r*s));i.width!==o&&(i.width=o,i.height=o);let a=i.getContext("2d"),l=a.createImageData(o,o),c=l.data,[h,d,u]=t.light,f=Math.cos(t.rotN),p=Math.sin(t.rotN),M=bl(e),g=.78/Math.min(1.25,M*(1+.5*Math.sin(e*Math.PI/180))),m=.035*Math.pow((1-Math.cos(e*Math.PI/180))/2,1.5),x=o/2-.5;for(let _=0;_<o;_++)for(let v=0;v<o;v++){let y=(v+.5-o/2)/x,E=-(_+.5-o/2)/x,S=y*y+E*E,T=Math.sqrt(S),B=Math.min(1,Math.max(0,(1-T)*x+.5));if(B<=0)continue;let A=Math.sqrt(Math.max(0,1-Math.min(S,.9999))),D=f*y+p*E,P=-p*y+f*E,I=Math.asin(Math.max(-1,Math.min(1,P))),O=.5+Math.atan2(D,A)/(2*Math.PI),k=.5-I/Math.PI,H=Math.min(n.w-1,Math.max(0,Math.floor(O*n.w))),J=Math.min(n.h-1,Math.max(0,Math.floor(k*n.h))),G=n.data[J*n.w+H],Z=y*h+E*d+A*u,tt=Z>0?2*Z/(Z+A):0,rt=G*(tt*M*g+m);rt=1-Math.exp(-rt*1.6);let it=(_*o+v)*4,W=Math.pow(rt,1/2.2);c[it]=Math.min(255,W*255*1.02),c[it+1]=Math.min(255,W*255),c[it+2]=Math.min(255,W*255*.94),c[it+3]=Math.round(B*255*Math.max(.35,Math.min(1,.35+W*4)))}a.putImageData(l,0,0)}var Qt=(i,t,e,n,s)=>({name:i,detail:t,lat:e,lon:n,tz:s}),Md=[Qt("Paris","\xCEle-de-France, France",48.8566,2.3522,"Europe/Paris"),Qt("Lyon","Auvergne-Rh\xF4ne-Alpes, France",45.764,4.8357,"Europe/Paris"),Qt("Marseille","Provence-Alpes-C\xF4te d'Azur, France",43.2965,5.3698,"Europe/Paris"),Qt("Toulouse","Occitanie, France",43.6047,1.4442,"Europe/Paris"),Qt("Bordeaux","Nouvelle-Aquitaine, France",44.8378,-.5792,"Europe/Paris"),Qt("Lille","Hauts-de-France, France",50.6292,3.0573,"Europe/Paris"),Qt("Nice","Provence-Alpes-C\xF4te d'Azur, France",43.7102,7.262,"Europe/Paris"),Qt("Nantes","Pays de la Loire, France",47.2184,-1.5536,"Europe/Paris"),Qt("Strasbourg","Grand Est, France",48.5734,7.7521,"Europe/Paris"),Qt("Brest","Bretagne, France",48.3904,-4.4861,"Europe/Paris"),Qt("Montpellier","Occitanie, France",43.6108,3.8767,"Europe/Paris"),Qt("Ajaccio","Corse, France",41.9192,8.7386,"Europe/Paris"),Qt("Bruxelles","Belgique",50.8503,4.3517,"Europe/Brussels"),Qt("Gen\xE8ve","Suisse",46.2044,6.1432,"Europe/Zurich"),Qt("Montr\xE9al","Qu\xE9bec, Canada",45.5019,-73.5674,"America/Toronto"),Qt("Londres","Royaume-Uni",51.5074,-.1278,"Europe/London"),Qt("Madrid","Espagne",40.4168,-3.7038,"Europe/Madrid"),Qt("Rome","Italie",41.9028,12.4964,"Europe/Rome"),Qt("Reykjavik","Islande",64.1466,-21.9426,"Atlantic/Reykjavik"),Qt("Troms\xF8","Norv\xE8ge",69.6492,18.9553,"Europe/Oslo"),Qt("New York","\xC9tats-Unis",40.7128,-74.006,"America/New_York"),Qt("Los Angeles","\xC9tats-Unis",34.0522,-118.2437,"America/Los_Angeles"),Qt("Dakar","S\xE9n\xE9gal",14.7167,-17.4677,"Africa/Dakar"),Qt("Le Caire","\xC9gypte",30.0444,31.2357,"Africa/Cairo"),Qt("Le Cap","Afrique du Sud",-33.9249,18.4241,"Africa/Johannesburg"),Qt("Duba\xEF","\xC9mirats arabes unis",25.2048,55.2708,"Asia/Dubai"),Qt("Tokyo","Japon",35.6762,139.6503,"Asia/Tokyo"),Qt("Singapour","Singapour",1.3521,103.8198,"Asia/Singapore"),Qt("Sydney","Australie",-33.8688,151.2093,"Australia/Sydney"),Qt("Rio de Janeiro","Br\xE9sil",-22.9068,-43.1729,"America/Sao_Paulo"),Qt("Quito","\xC9quateur",-.1807,-78.4678,"America/Guayaquil"),Qt("Ushua\xEFa","Argentine",-54.8019,-68.303,"America/Argentina/Ushuaia"),Qt("Saint-Denis","La R\xE9union, France",-20.8823,55.4504,"Indian/Reunion"),Qt("Fort-de-France","Martinique, France",14.6161,-61.0588,"America/Martinique"),Qt("Papeete","Polyn\xE9sie fran\xE7aise",-17.5516,-149.5585,"Pacific/Tahiti"),Qt("Noum\xE9a","Nouvelle-Cal\xE9donie, France",-22.2758,166.458,"Pacific/Noumea")];var Go=Math.PI/180,F1=180/Math.PI,xd=i=>(i%360+360)%360,u6={mercury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],venus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],earth:[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],jupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],uranus:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589],neptune:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]},Qi=[{id:"mercury",name:"Mercure",color:"#b8b1a6",size:3.2,eye:!0},{id:"venus",name:"V\xE9nus",color:"#f1d9a6",size:4.6,eye:!0},{id:"earth",name:"Terre",color:"#4f93f0",size:4.8},{id:"mars",name:"Mars",color:"#d96a45",size:4,eye:!0},{id:"jupiter",name:"Jupiter",color:"#dcc29b",size:8.2,eye:!0},{id:"saturn",name:"Saturne",color:"#e6d197",size:7,eye:!0},{id:"uranus",name:"Uranus",color:"#9fdfe6",size:5.6},{id:"neptune",name:"Neptune",color:"#6688ee",size:5.6}];function ji(i,t){let e=(t/864e5+24405875e-1-2451545)/36525,n=u6[i],s=n[0]+n[6]*e,r=n[1]+n[7]*e,o=(n[2]+n[8]*e)*Go,a=n[3]+n[9]*e,l=n[4]+n[10]*e,c=n[5]+n[11]*e,h=(l-c)*Go,d=c*Go,u=xd(a-l)*Go,f=u+r*Math.sin(u);for(let E=0;E<6;E++)f-=(f-r*Math.sin(f)-u)/(1-r*Math.cos(f));let p=s*(Math.cos(f)-r),M=s*Math.sqrt(1-r*r)*Math.sin(f),g=Math.cos(h),m=Math.sin(h),x=Math.cos(d),_=Math.sin(d),v=Math.cos(o),y=Math.sin(o);return{x:(g*x-m*_*v)*p+(-m*x-g*_*v)*M,y:(g*_+m*x*v)*p+(-m*_+g*x*v)*M,z:m*y*p+g*y*M}}var wl=23.43928*Go;function Sd(i,t,e){let n=e||ji("earth",t),s=ji(i,t),r=s.x-n.x,o=s.y-n.y,a=s.z-n.z,l=o*Math.cos(wl)-a*Math.sin(wl),c=o*Math.sin(wl)+a*Math.cos(wl),h=Math.hypot(r,l,c);return{ra:xd(Math.atan2(l,r)*F1),dec:Math.asin(c/h)*F1,dist:h}}function vd(i,t,e,n){let s=Math.round(n.lon/15)*60,r=Bn(i,t,e,720,n.tz,s),o=10,a=1440/o,l=[],c=Qi.filter(f=>f.eye).map(f=>({...f,hits:[]}));for(let f=0;f<=a;f++){let p=r+f*o*6e4;if(zo(p,n.lat,n.lon).alt>-6)continue;l.push(f);let g=wr(p,n.lon),m=ji("earth",p);for(let x of c){let _=Sd(x.id,p,m),v=Ni(_.ra,_.dec,g,n.lat);v.alt>5&&x.hits.push({i:f,alt:v.alt,az:v.az,t:p})}}if(!l.length)return{noNight:!0,list:[]};let h=f=>n.tz?Kn(n.tz,f):s,d=f=>{let p=Math.round(((f/6e4+h(f))%1440+1440)%1440);return String(Math.floor(p/60)).padStart(2,"0")+"h"+String(p%60).padStart(2,"0")},u=[];for(let f of c){if(!f.hits.length)continue;let p=f.hits[0],M=f.hits[f.hits.length-1],g=f.hits.length/l.length,m=l[0],x=Math.max(1,l[l.length-1]-m),_=(p.i-m)/x,v=(M.i-m)/x,y;g>.8?y="toute la nuit":v<.35?y="le soir":_>.65?y="le matin":_<.1?y="en d\xE9but de nuit":v>.9?y="en fin de nuit":y="au c\u0153ur de la nuit";let E=f.hits.reduce((S,T)=>T.alt>S.alt?T:S);u.push({id:f.id,name:f.name,color:f.color,when:y,az:E.az,from:d(p.t),to:d(M.t),single:p===M,alt:E.alt})}return{noNight:!1,list:u}}var d6={mercury:i=>-.42+.038*i-273e-6*i*i+2e-6*i*i*i,venus:i=>-4.4+9e-4*i+239e-6*i*i-65e-8*i*i*i,mars:i=>-1.52+.016*i,jupiter:i=>-9.4+.005*i,saturn:()=>-8.88},f6={mercury:.93,venus:.82,mars:1.36,jupiter:.83,saturn:1.04};function _d(i){let t=ji("earth",i);return Qi.filter(e=>e.eye).map(e=>{let n=ji(e.id,i),s=Sd(e.id,i,t),r=Math.hypot(n.x,n.y,n.z),o=s.dist,a=Math.hypot(t.x,t.y,t.z),l=Math.acos(Math.max(-1,Math.min(1,(r*r+o*o-a*a)/(2*r*o))))*F1;return{id:e.id,name:e.name,ra:s.ra,dec:s.dec,mag:d6[e.id](l)+5*Math.log10(r*o),bv:f6[e.id]}})}var yd=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],Al=864e5,Rl=[{label:"1 sem./s",d:7},{label:"1 mois/s",d:30.44},{label:"6 mois/s",d:182.6},{label:"2 ans/s",d:730.5}];function Td({getPlace:i,onExit:t}){let e=P=>document.querySelector(P),n=e("#sysView"),s=e("#sysCanvas"),r=s.getContext("2d"),o=e("#sysTop"),a=e("#sysPanel"),l=e("#sysTrack"),c=e("#sysThumb"),h=e("#sysTrackBg"),d=h.getContext("2d"),u=new Date().getFullYear(),f=Date.UTC(u-6,0,1),p=Date.UTC(u+6,0,1),M={on:!1,t:Date.now(),playing:!1,speed:1,dirty:!0,visKey:"",visT:0,W:0,H:0,dpr:1,bg:null,visible:new Set},g=P=>{let I=i();return I.tz?Kn(I.tz,P):Math.round(I.lon/15)*60},m=P=>{let I=new Date(P+g(P)*6e4);return{y:I.getUTCFullYear(),m:I.getUTCMonth()+1,d:I.getUTCDate()}};function x(){let P=l.clientWidth,I=l.clientHeight;if(!P||!I)return;let C=Math.min(3,window.devicePixelRatio||1);h.width=Math.round(P*C),h.height=Math.round(I*C),d.setTransform(C,0,0,C,0,0);let O=d.createLinearGradient(0,0,P,0);O.addColorStop(0,"#0a1030"),O.addColorStop(.35,"#17123d"),O.addColorStop(.6,"#0d1838"),O.addColorStop(1,"#1a0f33"),d.fillStyle=O,d.fillRect(0,0,P,I);let k=11,H=()=>(k=k*16807%2147483647)/2147483647;for(let rt=0;rt<5;rt++){let it=H()*P,W=H()*I,st=20+H()*40,lt=d.createRadialGradient(it,W,0,it,W,st),vt=rt%2?"120,80,200":"60,110,210";lt.addColorStop(0,`rgba(${vt},.28)`),lt.addColorStop(1,`rgba(${vt},0)`),d.fillStyle=lt,d.fillRect(0,0,P,I)}let J=Math.round(P*.9);for(let rt=0;rt<J;rt++){let it=H()*P,W=H()*I,st=H()<.06;d.fillStyle=`rgba(255,255,255,${(st?.75:.25)+H()*.35})`,d.beginPath(),d.arc(it,W,st?.9+H()*.5:.35+H()*.35,0,7),d.fill()}for(let rt=u-6;rt<=u+6;rt++){let it=(Date.UTC(rt,0,1)-f)/(p-f)*P;d.fillStyle="rgba(255,255,255,.18)",d.fillRect(it-.5,0,1,rt%2?I*.25:I*.45)}let G=(Date.now()-f)/(p-f)*P;d.fillStyle="#ffd27a",d.fillRect(G-1,0,2,I);let Z=e("#sysTicks"),tt="";for(let rt=u-4;rt<=u+4;rt+=2){let it=(Date.UTC(rt,0,1)-f)/(p-f);tt+=`<span style="left:${(it*100).toFixed(2)}%">${rt}</span>`}Z.innerHTML=tt}function _(){let P=(M.t-f)/(p-f);c.style.left=(Math.max(0,Math.min(1,P))*100).toFixed(3)+"%"}let v=P=>{M.t=Math.max(f,Math.min(p,P)),M.dirty=!0};{let P=null,I=O=>{let k=l.getBoundingClientRect();return f+Math.max(0,Math.min(1,(O.clientX-k.left)/k.width))*(p-f)};l.addEventListener("pointerdown",O=>{P=O.pointerId;try{l.setPointerCapture(O.pointerId)}catch{}c.classList.add("drag"),v(I(O))}),l.addEventListener("pointermove",O=>{P===O.pointerId&&v(I(O))});let C=O=>{P===O.pointerId&&(P=null,c.classList.remove("drag"),M.visT=0,M.dirty=!0)};l.addEventListener("pointerup",C),l.addEventListener("pointercancel",C)}let y=e("#sysPlay"),E=e("#sysSpeed");function S(P){M.playing=P,y.classList.toggle("playing",P),y.setAttribute("aria-label",P?"Pause":"Lecture"),P||(M.visT=0,M.dirty=!0)}y.onclick=()=>{!M.playing&&M.t>=p-Al&&v(f),S(!M.playing)},E.onclick=()=>{M.speed=(M.speed+1)%Rl.length,E.textContent=Rl[M.speed].label},E.textContent=Rl[M.speed].label,e("#sysDate").onclick=()=>{S(!1),v(Date.now())},e("#sysClose").onclick=()=>t();for(let[P,I]of[["#sysPrev",-1],["#sysNext",1]]){let C=e(P),O=0,k=0,H=()=>v(M.t+I*Al),J=()=>{clearTimeout(O),O=0,C.classList.remove("hold")},G=()=>{H();let Z=performance.now()-k;O=setTimeout(G,Z>2500?45:Z>1200?90:160)};C.addEventListener("pointerdown",Z=>{Z.preventDefault();try{C.setPointerCapture(Z.pointerId)}catch{}S(!1),J(),C.classList.add("hold"),k=performance.now(),H(),O=setTimeout(G,450)}),C.addEventListener("pointerup",J),C.addEventListener("pointercancel",J),C.addEventListener("contextmenu",Z=>Z.preventDefault())}function T(P){let I=m(M.t),C=i(),O=I.y+"-"+I.m+"-"+I.d+"|"+C.lat+","+C.lon,k=performance.now();if(O===M.visKey||!P&&k-M.visT<180)return;M.visKey=O,M.visT=k;let H=vd(I.y,I.m,I.d,C);M.visible=new Set(H.list.map(G=>G.id)),e("#sysWhere").textContent=`\xE0 l\u2019\u0153il nu, la nuit du ${I.d} ${yd[I.m-1]} ${I.y} \xB7 ${C.name||"lieu choisi"}`;let J=e("#sysList");H.noNight?J.innerHTML='<li class="none">Pas de nuit noire ce jour-l\xE0 \xE0 cet endroit</li>':H.list.length?J.innerHTML=H.list.map(G=>`<li><i style="background:${G.color}"></i><b>${G.name}</b><span>${G.when} \xB7 ${As(G.az).toLowerCase()}</span><em>${G.single?"vers "+G.from:G.from+"\u2013"+G.to}</em></li>`).join(""):J.innerHTML='<li class="none">Aucune plan\xE8te visible cette nuit-l\xE0</li>'}function B(){let P=window.innerWidth,I=window.innerHeight,C=Math.min(3,window.devicePixelRatio||1);if(P===M.W&&I===M.H&&C===M.dpr)return;M.W=P,M.H=I,M.dpr=C,s.width=Math.round(P*C),s.height=Math.round(I*C);let O=document.createElement("canvas");O.width=s.width,O.height=s.height;let k=O.getContext("2d");k.setTransform(C,0,0,C,0,0),k.fillStyle="#03050b",k.fillRect(0,0,P,I);let H=7,J=()=>(H=H*16807%2147483647)/2147483647,G=Math.round(P*I/900);for(let W=0;W<G;W++)k.fillStyle=`rgba(255,255,255,${.12+J()*.45})`,k.beginPath(),k.arc(J()*P,J()*I,.25+J()*.7,0,7),k.fill();M.bg=O,x();let Z=e("#sysList"),tt=Z.innerHTML;Z.innerHTML="<li><i></i><b>Saturne</b><span>x</span><em>00h00</em></li>".repeat(5);let rt=o.getBoundingClientRect(),it=a.getBoundingClientRect();if(Z.innerHTML=tt,it.right<P*.6&&rt.right<P*.6){let W=Math.max(rt.right,it.right);M.lay={cx:(W+P)/2,cy:I/2,rMax:Math.max(60,Math.min((P-W)/2-22,I/2-14))}}else M.lay={cx:P/2,cy:(rt.bottom+it.top)/2,rMax:Math.max(60,Math.min(P/2-22,(it.top-rt.bottom)/2-14))};M.dirty=!0}let A=(P,I)=>{let C=parseInt(P.slice(1),16),O=k=>Math.round(Math.min(255,I>=0?k+(255-k)*I:k*(1+I)));return`rgb(${O(C>>16)},${O(C>>8&255)},${O(C&255)})`};function D(){let{W:P,H:I,dpr:C}=M;r.setTransform(1,0,0,1,0,0),r.drawImage(M.bg,0,0),r.setTransform(C,0,0,C,0,0);let{cx:O,cy:k,rMax:H}=M.lay,J=Math.min(1.25,H/170),G=9*J,Z=G+15*J,tt=_t=>Z+_t*(H-Z)/(Qi.length-1),rt=_t=>Math.atan2(_t.y,_t.x),it=(_t,Vt)=>[O+tt(_t)*Math.cos(Vt),k-tt(_t)*Math.sin(Vt)];r.lineWidth=1,Qi.forEach((_t,Vt)=>{r.strokeStyle=_t.id==="earth"?"rgba(110,160,255,.28)":"rgba(160,180,230,.15)",r.beginPath(),r.arc(O,k,tt(Vt),0,7),r.stroke()});let W=Qi.map(_t=>ji(_t.id,M.t));Qi.forEach((_t,Vt)=>{let Ct=365.25*Math.pow(Math.hypot(W[Vt].x,W[Vt].y),1.5),Dt=Math.min(150,Ct*.45)*Al,Ot=28,Et=null;r.lineWidth=2*Math.min(1.2,J),r.strokeStyle=_t.color;for(let de=0;de<=Ot;de++){let me=rt(ji(_t.id,M.t-Dt*de/Ot));if(Et!=null){let Ee=Et,se=me;if(se>Ee&&(se-=Math.PI*2),Ee-se>Math.PI)break;r.globalAlpha=.55*(1-de/Ot),r.beginPath(),r.arc(O,k,tt(Vt),-Ee,-se,!1),r.stroke()}Et=me}r.globalAlpha=1});let st=r.createRadialGradient(O,k,0,O,k,G*3.4);st.addColorStop(0,"rgba(255,236,170,.9)"),st.addColorStop(.3,"rgba(255,190,80,.45)"),st.addColorStop(1,"rgba(255,150,40,0)"),r.fillStyle=st,r.beginPath(),r.arc(O,k,G*3.4,0,7),r.fill();let lt=r.createRadialGradient(O-G*.3,k-G*.3,0,O,k,G);lt.addColorStop(0,"#fffbe8"),lt.addColorStop(.6,"#ffd65e"),lt.addColorStop(1,"#ffaa33"),r.fillStyle=lt,r.beginPath(),r.arc(O,k,G,0,7),r.fill(),r.textAlign="center",r.textBaseline="middle",r.font=`600 ${Math.round(10.5+J)}px -apple-system, system-ui, sans-serif`,Qi.forEach((_t,Vt)=>{let Ct=rt(W[Vt]),[Dt,Ot]=it(Vt,Ct),Et=_t.size*J,de=Math.cos(Ct),me=-Math.sin(Ct);_t.id==="saturn"&&(r.strokeStyle="rgba(235,220,170,.75)",r.lineWidth=1.6*J,r.beginPath(),r.ellipse(Dt,Ot,Et*2.1,Et*.75,-.45,Math.PI,Math.PI*2),r.stroke());let Ee=r.createRadialGradient(Dt-de*Et*.55,Ot-me*Et*.55,Et*.1,Dt,Ot,Et*1.15);if(Ee.addColorStop(0,A(_t.color,.35)),Ee.addColorStop(.55,_t.color),Ee.addColorStop(1,A(_t.color,-.8)),r.fillStyle=Ee,r.beginPath(),r.arc(Dt,Ot,Et,0,7),r.fill(),_t.id==="saturn"&&(r.beginPath(),r.ellipse(Dt,Ot,Et*2.1,Et*.75,-.45,0,Math.PI),r.stroke()),_t.id==="jupiter"&&(r.save(),r.beginPath(),r.arc(Dt,Ot,Et,0,7),r.clip(),r.fillStyle="rgba(150,100,60,.35)",r.fillRect(Dt-Et,Ot-Et*.35,2*Et,Et*.22),r.fillRect(Dt-Et,Ot+Et*.2,2*Et,Et*.18),r.restore()),_t.id==="earth"){let z=Tl(M.t).lon*Math.PI/180,cn=Et+5*J;r.fillStyle="#d9d9d9",r.beginPath(),r.arc(Dt+cn*Math.cos(z),Ot-cn*Math.sin(z),1.5*Math.max(1,J),0,7),r.fill()}let se=_t.id==="saturn"?Et*1.5+8*J:Et+9*J,pn=r.measureText(_t.name).width,Ce=z=>Math.max(pn/2+6,Math.min(P-pn/2-6,z)),an=Dt+de*(se+Math.abs(de)*pn*.35),je=Ce(an),ln=Ot+me*se;Math.abs(je-an)>2&&(je=Ce(Dt),ln=Ot-(_t.id==="saturn"?Et*1.2:Et)-9*J),r.fillStyle=_t.id==="earth"?"#8fb8ff":M.visible.has(_t.id)?"#ffd27a":"rgba(255,255,255,.82)",r.shadowColor="rgba(0,0,0,.9)",r.shadowBlur=4,r.fillText(_t.name,je,ln),r.shadowBlur=0});let vt=m(M.t);e("#sysDateT").textContent=`${vt.d} ${yd[vt.m-1]} ${vt.y}`;let ht=m(Date.now());e("#sysDateS").textContent=vt.y===ht.y&&vt.m===ht.m&&vt.d===ht.d?"Aujourd\u2019hui":"Touche pour revenir \xE0 aujourd\u2019hui",_()}return{get on(){return M.on},get time(){return M.t},get layout(){return M.lay},localDate:m,enter(P){M.on=!0,n.hidden=!1,S(!1),v(P),M.visKey="",B(),T(!0),M.dirty=!0},exit(){M.on=!1,S(!1),n.hidden=!0},resize(){M.on&&(M.W=0,B())},frame(P){if(M.on){if(M.playing){let I=M.t+P*Rl[M.speed].d*Al;I>=p?(v(p),S(!1)):v(I)}M.dirty&&(M.dirty=!1,T(!M.playing),D())}}}}var Nl=Math.PI/180,Cl=180/Math.PI,O1=i=>(i%360+540)%360-180;function bd(){let i={on:!1,ok:!1,absolute:!1,north:null,user:0,d:null,u:null,last:0};function t(){return(screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0)*Nl}function e(n){if(n.alpha==null||n.beta==null||n.gamma==null)return;let s=n.alpha*Nl,r=n.beta*Nl,o=n.gamma*Nl,a=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r),d=Math.cos(o),u=Math.sin(o),f=[a*d-l*h*u,l*d+a*h*u,-c*u],p=[-l*c,a*c,h],M=[a*u+l*h*d,l*u-a*h*d,c*d],g=[-M[0],-M[1],-M[2]],m=t(),x=[0,1,2].map(y=>Math.sin(m)*f[y]+Math.cos(m)*p[y]);if(typeof n.webkitCompassHeading=="number"&&n.webkitCompassHeading>=0&&!(n.webkitCompassAccuracy<0)){let y=Math.abs(g[2])<.8?g:p,E=n.webkitCompassHeading-Math.atan2(y[0],y[1])*Cl;i.north=i.north==null?E:i.north+O1(E-i.north)*.04,i.ok=!0}else n.absolute||n.type==="deviceorientationabsolute"?(i.north=0,i.absolute=!0,i.ok=!0):i.north==null&&(i.north=0);let _=i.d?.35:1,v=(y,E)=>{let S=y?y.map((B,A)=>B+(E[A]-B)*_):E.slice(),T=Math.hypot(...S)||1;return S.map(B=>B/T)};i.d=v(i.d,g),i.u=v(i.u,x),i.last=performance.now()}return{get on(){return i.on},get hasCompass(){return i.ok},get fresh(){return i.d&&performance.now()-i.last<1500},async start(){try{let n=window.DeviceOrientationEvent;if(!n)return"unsupported";if(typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted")return"denied"}catch{return"denied"}return i.on||(window.addEventListener("deviceorientation",e),window.addEventListener("deviceorientationabsolute",e)),i.on=!0,"ok"},stop(){window.removeEventListener("deviceorientation",e),window.removeEventListener("deviceorientationabsolute",e),i.on=!1,i.d=null,i.u=null},read(){if(!i.d)return null;let n=i.d,s=i.u,r=Math.asin(Math.max(-1,Math.min(1,n[2])))*Cl,o=((Math.atan2(n[0],n[1])*Cl+(i.north||0)+i.user)%360+360)%360,a=[-n[2]*n[0],-n[2]*n[1],1-n[2]*n[2]],l=Math.hypot(...a),c=0;if(l>.001){a=a.map(d=>d/l);let h=[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]];c=Math.atan2(-(s[0]*h[0]+s[1]*h[1]+s[2]*h[2]),s[0]*a[0]+s[1]*a[1]+s[2]*a[2])*Cl}return{alt:r,az:o,roll:c}},calibrate(n){let s=this.read();return s?(i.user=O1(i.user+O1(n-s.az)),!0):!1}}}var V=i=>document.querySelector(i),Ed=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],Is=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],qo=[{label:"\xD71",mps:6},{label:"\xD75",mps:30},{label:"\xD720",mps:120}],Od="sunvisualizer:v1",Le=new Date().getFullYear(),N={place:{name:"Paris",detail:"\xCEle-de-France, France",lat:48.8566,lon:2.3522,tz:"Europe/Paris"},month:1,day:1,minutes:720,view:"field",stars:!0,lines:!0,path:!0,planets:!0,playing:!1,speed:0,clouds:{},cloudAmt:.5,ghost:!0,nightPath:!0,biomeOn:!1,cloudQ:"normal"};function zl(){let i=Date.now(),t=N.place.tz?Kn(N.place.tz,i):Math.round(N.place.lon/15)*60,e=new Date(i+t*6e4);return{month:e.getUTCMonth()+1,day:e.getUTCDate(),minutes:e.getUTCHours()*60+e.getUTCMinutes()}}function p6(){try{let t=JSON.parse(localStorage.getItem(Od)||"null");if(t&&t.place&&Number.isFinite(t.place.lat)&&Number.isFinite(t.place.lon)){let e=typeof t.place.tz=="string"?t.place.tz:null;if(e)try{new Intl.DateTimeFormat("fr-FR",{timeZone:e})}catch{e=null}let n={name:String(t.place.name||"Lieu"),detail:String(t.place.detail||""),lat:Math.max(-90,Math.min(90,t.place.lat)),lon:((t.place.lon+180)%360+360)%360-180,tz:e},s={};if(t.clouds&&typeof t.clouds=="object"&&!Array.isArray(t.clouds))for(let r of w1)t.clouds[r.id]===!0&&(s[r.id]=!0);Object.assign(N,{place:n,view:["field","dome","moon"].includes(t.view)?t.view:"field",stars:t.stars!==!1,lines:t.lines!==!1,path:t.path!==!1,speed:Number.isInteger(t.speed)&&t.speed>=0&&t.speed<qo.length?t.speed:0,moonTint:t.moonTint===!0,clouds:s,cloudAmt:Number.isFinite(t.cloudAmt)?Math.max(0,Math.min(1,t.cloudAmt)):.5,ghost:t.ghost!==!1,nightPath:t.nightPath!==!1,biomeOn:t.biomeOn===!0,planets:t.planets!==!1,cloudQ:["eco","normal","high"].includes(t.cloudQ)?t.cloudQ:"normal"})}}catch{}let i=zl();N.month=i.month,N.day=i.day,N.minutes=i.minutes}function Ye(){try{localStorage.setItem(Od,JSON.stringify({place:N.place,view:N.view,stars:N.stars,lines:N.lines,path:N.path,speed:N.speed,moonTint:!!N.moonTint,clouds:N.clouds,cloudAmt:N.cloudAmt,ghost:N.ghost,nightPath:N.nightPath,biomeOn:N.biomeOn,cloudQ:N.cloudQ,planets:N.planets}))}catch{}}var Q1=i=>new Date(Date.UTC(Le,i,0)).getUTCDate(),gn=V("#scene"),at;try{at=new dl(gn)}catch(i){throw V("#fatal").hidden=!1,i}var Re=null,Ke=!0,zt=null,Dr=-24,zd=90,$o=.25,th=Math.round((zd-Dr)/$o)+1,wd=new Array(th);function W1(i){let t=wd[i];if(!t){let e=Dr+i*$o,n=L2(e),s=r=>r.map((o,a)=>Math.max(0,o-Jn[a]));t={sunL:_1(e),light:n,ng:{sun:n.sun,sinE:n.sinE,sky:s(n.sky),horizonSun:s(n.horizonSun),horizonAnti:s(n.horizonAnti)}},wd[i]=t}return t}var Pl=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],kd=(i,t,e)=>({sun:Pl(i.sun,t.sun,e),sinE:i.sinE+(t.sinE-i.sinE)*e,sky:Pl(i.sky,t.sky,e),horizonSun:Pl(i.horizonSun,t.horizonSun,e),horizonAnti:Pl(i.horizonAnti,t.horizonAnti,e)});function Hd(i){let t=(Math.max(Dr,Math.min(zd,i))-Dr)/$o,e=Math.min(th-2,Math.floor(t)),n=t-e;return[W1(e),W1(e+1),n]}function Gd(i){let[t,e,n]=Hd(i),s=t.sunL+(e.sunL-t.sunL)*n,r=y1(i,0,s);return{sunL:s,exposure:r.exposure,La:r.La,light:kd(t.light,e.light,n)}}function m6(i){let[t,e,n]=Hd(i);return{skyL:t.sunL+(e.sunL-t.sunL)*n,light:kd(t.ng,e.ng,n)}}{let i=0,t=[];for(let n=0;n<th;n++)t.push(n);t.sort((n,s)=>Math.abs(Dr+n*$o+2)-Math.abs(Dr+s*$o+2));let e=()=>{if(!(i>=t.length)){if(!Xt&&!N.playing)for(let n=0;n<6&&i<t.length;n++)W1(t[i++]);setTimeout(e,40)}};setTimeout(e,1500)}function g6(i){let t=12.58-2.5*Math.log10(Math.max(i*.2,1e-7)),e=7.93-5*Math.log10(Math.pow(10,4.316-t/5)+1);return Math.max(-5,Math.min(6.3,e))}var Vd=null,_e=null;function ns(){Re=gl(Le,N.month,N.day,N.place),_e=I1(Le,N.month,N.day,N.place),at.setMoonPath(_e.alts,_e.azs);let i=Bn(Le,N.month,N.day,720,N.place.tz,Math.round(N.place.lon/15)*60);_e.nextFull=Pi(i-432e5,180,1),_e.nextNew=Pi(i-432e5,0,1);let t=new Date(Date.UTC(Le,N.month-1,N.day-1));Vd=gl(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),N.place),at.setPath(Re.alts,Re.azs,Re.step),_6(),v6()}function fn(){let i=Bn(Le,N.month,N.day,N.minutes,N.place.tz,Math.round(N.place.lon/15)*60),t=zo(i,N.place.lat,N.place.lon),e=Gd(t.alt),n=Rr(i,N.place.lat,N.place.lon),s=hd(i,N.place.lat,N.place.lon),r=dd(n.phaseAngle,n.dist),o=0,a=null;if(n.geoAlt>-14){let M=m6(n.alt);o=r*M.skyL,a=M.light}let l=o>0?y1(t.alt,o,e.sunL):e,{exposure:c,La:h}=l,d=g6(h),u={alt:n.alt,geoAlt:n.geoAlt,az:n.az,dist:n.dist,semi:n.semi,phaseAngle:n.phaseAngle,irr:r,tint:fd,surge:bl(n.phaseAngle),light:a,trans:a?a.sun:Fo(Math.max(n.alt,3)),tintT:N.view==="moon"&&N.moonTint?Fo(Math.max(n.alt,.5)):null,poleAlt:s.alt,poleAz:s.az};at.moonTint=!!N.moonTint;let f=Math.round((Date.UTC(Le,N.month-1,N.day)-Date.UTC(Le,0,1))/864e5);at.setClouds(N.clouds,N.cloudAmt,f*1440+N.minutes);let p=_d(i);at.setPlanets(p);for(let M of p)Object.assign(M,Ni(M.ra,M.dec,t.lst,N.place.lat));at.setSky({sunAlt:t.alt,sunAz:t.az,lst:t.lst,lat:N.place.lat,exposure:c,La:h,light:e.light,limMag:d,starsOn:N.stars,linesOn:N.lines&&N.stars,planetsOn:N.planets!==!1,moon:u}),at.pathOn=N.path,at.ghostOn=N.ghost,at.nightPathOn=N.nightPath,zt={...t,lim:d,moon:n,pole:s,planets:p},S6(),M6(),Ke=!0}var Ad=null,Rd=0;function M6(){let i=N.month*40+N.day,t=N.minutes,e=Ad;if(Ad={key:i,m:t},!e||N.view==="moon"||!Re||Re.noon==null)return;let n=e.m;if(e.key!==i){if(!N.playing&&!Xt)return;n=t<720?e.m-1440:e.m+1440}if(Math.abs(t-n)>240&&!N.playing||t===n)return;let s=Re.noon,r=s>=720?s-720:s+720,o=Math.min(t,n),a=Math.max(t,n),l=h=>[h-1440,h,h+1440].some(d=>d>o&&d<=a),c=l(s)?"noon":l(r)?"mid":null;if(c){for(let h of["#thumb","#thumbMini"]){let d=V(h);d.classList.remove("pass-noon","pass-mid"),d.offsetWidth,d.classList.add("pass-"+c)}clearTimeout(Rd),Rd=setTimeout(()=>{V("#thumb").classList.remove("pass-noon","pass-mid"),V("#thumbMini").classList.remove("pass-noon","pass-mid")},900),Xt&&!N.playing&&x6()}}var Ns=null;function x6(){try{if(navigator.vibrate){navigator.vibrate(12);return}if(!Ns){Ns=document.createElement("label"),Ns.setAttribute("aria-hidden","true"),Ns.style.cssText="position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden";let i=document.createElement("input");i.type="checkbox",i.setAttribute("switch",""),i.tabIndex=-1,Ns.appendChild(i),document.body.appendChild(Ns)}Ns.click()}catch{}}function Il(i){return(Math.round(i*10)/10).toFixed(1).replace(".",",")+"\xB0"}function S6(){let i=Math.min(1439,Math.round(N.minutes)),t=N.view==="moon",e=zt.moon,n=N.day+" "+Is[N.month-1];V("#time").textContent=t?n:ue(i),V("#timeMini").textContent=t?n:ue(i),V("#clockSub").textContent=t?"\xE0 "+ue(i):"heure locale";let s=Ls(),r=Math.round(s.get()/s.len*1439);V("#slider").value=r,V("#sliderMini").value=r;let o=Z2(zt.geoAlt);if(t)V("#phase").innerHTML=In(e.elong)+El(e.elong),V("#phaseDot").dataset.phase="moon",V("#phaseV").innerHTML=e.alt>-.3?`${Math.round(e.illum*100)} % \xB7 hauteur <b>${Il(e.alt)}</b>`:`${Math.round(e.illum*100)} % \xB7 sous l\u2019horizon`,V("#moonBit").hidden=!0;else{V("#phase").textContent=o,V("#phaseDot").dataset.phase=o,V("#phaseV").innerHTML=`hauteur <b>${Il(zt.alt)}</b>`;let a=e.alt>0&&zt.geoAlt<-.833;V("#moonBit").hidden=!a,a&&(V("#moonBitT").innerHTML=In(e.elong)+Math.round(e.illum*100)+" %")}if(V("#dir").textContent=As(zt.az)+" \xB7 "+Math.round(zt.az)+"\xB0",Kd(),Xt&&jd(Xt.t),e3(),lh(),Re){let a=Ul[Math.min(Ul.length-1,Math.round(i/30))];t&&(a="#c9d2e3"),a&&(V("#thumb").style.background=a,V("#thumbMini").style.background=a),j2(Re,i,zt.alt),t&&Q2(i,e.alt)}}function v6(){let i=Re;V("#rise").textContent=i.polarDay?"Soleil de minuit":i.polarNight?"Nuit polaire":ue(i.sunrise),V("#set").textContent=i.polarDay||i.polarNight?"\u2014":ue(i.sunset),V("#len").textContent=Ml(i.dayLength),V("#noon").textContent=ue(i.noon)+" \xB7 "+Il(i.maxAlt),V("#dateLabel").textContent=N.day+" "+Is[N.month-1],V("#placeName").value=N.place.name,V("#placeDetail").textContent=N.place.detail||"",K2(i,Vd,_e),n3(),Ur()}var Ul=[];function _6(){let i=[];Ul=[];for(let t=0;t<=48;t++){let e=Math.min(1439,t*30),n=Math.min(Re.alts.length-1,Math.round(e/Re.step)),s=Re.alts[n],{exposure:r,La:o}=Gd(s),a=Ri(35,90,s,16,6),l=Ri(4,30,s,16,6),c=X2([0,1,2].map(d=>.5*a[d]+.5*l[d]),r,o);if(s>0){let d=Math.min(1,s/45),u=[1,.8+.1*d,.42+.14*d],f=Math.min(1,s/5)*(.5+.12*d);c=c.map((p,M)=>p*(1-f)+u[M]*f)}let h=`rgb(${Math.round(c[0]*255)},${Math.round(c[1]*255)},${Math.round(c[2]*255)})`;Ul.push(h),i.push(`${h} ${(e/1439*100).toFixed(2)}%`)}X1=`linear-gradient(90deg, ${i.join(",")})`,Ur()}var X1="";function Ur(){let i=V("#marks"),t=V("#ticks");i.innerHTML="";let e=(n,s,r)=>{if(n==null||n<0||n>1)return;let o=document.createElement("div");o.className="mark "+s,o.style.left=(n*100).toFixed(2)+"%",o.title=r,i.appendChild(o)};if(N.view==="moon"){te||fi();let n=[];for(let l=0;l<=40;l++){let c=te.start+(te.end-te.start)*l/40,h=Rr(c,0,0).illum,d=Math.round(26+200*Math.pow(h,.8));n.push(`rgb(${d},${Math.round(d*1.02+6)},${Math.round(d*1.06+22)}) ${(l*2.5).toFixed(1)}%`)}let s=`linear-gradient(90deg, ${n.join(",")})`;V("#track").style.background=s,V("#trackMini").style.background=s;let r=l=>(l-te.start)/(te.end-te.start),o=l=>{let c=N.place.tz?Kn(N.place.tz,l):Math.round(N.place.lon/15)*60,h=new Date(l+c*6e4);return h.getUTCDate()+" "+Is[h.getUTCMonth()]},a=[[te.start,In(0),"Nouvelle Lune"],[te.q1,In(90),"Premier quartier"],[te.full,In(180),"Pleine Lune"],[te.q3,In(270),"Dernier quartier"],[te.end,In(0),"Nouvelle Lune"]];for(let[l,,c]of a)e(r(l),"phase",c);t.innerHTML=a.map(([l,c])=>`<span class="pt" style="left:${(r(l)*100).toFixed(2)}%"><i>${c}</i>${o(l)}</span>`).join(""),t.classList.add("moon")}else{V("#track").style.background=X1,V("#trackMini").style.background=X1;let n=Re;n&&(e(n.sunrise!=null?n.sunrise/1439:null,"rise","Lever du Soleil"),e(n.sunset!=null?n.sunset/1439:null,"set","Coucher du Soleil"),e(n.noon/1439,"noon","Midi solaire")),_e&&(e(_e.rise!=null?_e.rise/1439:null,"moon","Lever de la Lune"),e(_e.set!=null?_e.set/1439:null,"moon","Coucher de la Lune")),t.classList.remove("moon"),t.innerHTML="<span>0h</span><span>3h</span><span>6h</span><span>9h</span><span>12h</span><span>15h</span><span>18h</span><span>21h</span><span>24h</span>"}}var Nd=V("#labels"),Dl=[];function y6(){let i=gn.clientWidth,t=gn.clientHeight,e=0,n=(a,l,c,h,d)=>{let u=Dl[e];u||(u=document.createElement("div"),Nd.appendChild(u),Dl.push(u)),u.className="lbl "+h,d?u.innerHTML=c:u.textContent=c,u.style.transform=`translate(${(a*i).toFixed(1)}px, ${(l*t).toFixed(1)}px) translate(-50%, -50%)`,u.style.display="",e++},s=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],r=at.view==="field";for(let[a,l]of s){let c=r?at.skyPointScreen(-.4,l,.9):at.skyPointScreen(-2.5,l,1.06);c.visible&&n(c.x,c.y,a,a.length===1?"card main":"card")}if(N.path&&at.hourPoints)for(let a of at.hourPoints){let l=at.project(a.pos.clone().add(at.sky.position),{}),c=at.camera.getWorldDirection(a.pos.clone());a.pos.clone().add(at.sky.position).sub(at.camera.position).dot(c)>0&&l.visible&&l.x>-.1&&l.x<1.1&&l.y>-.1&&l.y<1.1&&n(l.x,l.y-.022,a.hour+"h","hour")}if(N.stars&&N.lines&&zt&&zt.lim>2.2)for(let a of I2){if(a[4]>2)continue;let l=Ni(a[2],a[3],zt.lst,N.place.lat);if(l.alt<4)continue;let c=at.skyPointScreen(l.alt,l.az,.97);c.visible&&c.x>0&&c.x<1&&c.y>0&&c.y<1&&n(c.x,c.y,a[1],"const")}if(N.planets!==!1&&zt&&zt.planets&&N.view!=="moon")for(let a of zt.planets){if(a.alt<.5||a.mag>zt.lim-.3)continue;let l=at.skyPointScreen(a.alt,a.az,.985);l.visible&&l.x>.02&&l.x<.98&&l.y>.03&&l.y<1&&n(l.x,l.y-14/Math.max(1,gn.clientHeight),a.name,"planet")}let o=at.ghostScreen&&at.ghostScreen();if(o&&o.front&&zt){let a=Math.round(-zt.alt),l=Xd(),c=Math.min(.97,(t-(at.bottomInset||0))/t-.03);o.y>c?o.x>.02&&o.x<.98&&n(Math.min(.78,Math.max(.22,o.x)),c-.02,`Soleil \xB7 ${a}\xB0 sous l\u2019horizon<small>${l}</small>${Ki.down}`,"ghost",!0):o.x>-.05&&o.x<1.05&&o.y>0&&n(Math.min(.78,Math.max(.22,o.x)),o.y+.045,`Soleil \xB7 ${a}\xB0 sous l\u2019horizon<small>${l}</small>`,"ghost",!0)}for(let a=e;a<Dl.length;a++)Dl[a].style.display="none";Nd.style.setProperty("--constA",zt?Math.max(0,Math.min(1,(zt.lim-2.2)/2)):0)}var ti=new Map,Ps=null,Nr=null;gn.addEventListener("pointerdown",i=>{if(gn.setPointerCapture(i.pointerId),ti.set(i.pointerId,{x:i.clientX,y:i.clientY}),Nr=ti.size===1?{x:i.clientX,y:i.clientY,t:performance.now()}:null,ti.size===2){let[t,e]=[...ti.values()];Ps={d:Math.hypot(t.x-e.x,t.y-e.y),fov:at.look.fov,zoom:at.orbit.zoom,mz:at.moonZoom}}kl()});gn.addEventListener("pointermove",i=>{let t=ti.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,ti.size===2&&Ps){let[s,r]=[...ti.values()],o=Math.hypot(s.x-r.x,s.y-r.y),a=Ps.d/Math.max(o,1);at.view==="field"?at.look.fov=Math.max(25,Math.min(100,Ps.fov*a)):at.view==="moon"?at.moonZoom=Math.max(.6,Math.min(4,Ps.mz/a)):at.orbit.zoom=Math.max(.45,Math.min(1.6,Ps.zoom*a))}else if(ti.size===1&&at.view!=="moon")if(at.view==="field"){if(at.sensorMode)return;let s=at.look.fov/gn.clientHeight;at.look.yaw=(at.look.yaw-e*s+360)%360,at.look.pitch=Math.max(-15,Math.min(89,at.look.pitch+n*s))}else at.orbit.az=(at.orbit.az+e*.35+360)%360,at.orbit.el=Math.max(3,Math.min(88,at.orbit.el+n*.3));Ke=!0});var Wd=i=>{if(ti.delete(i.pointerId),ti.size<2&&(Ps=null),i.type==="pointerup"&&Nr&&ti.size===0&&N.view!=="moon"&&Math.hypot(i.clientX-Nr.x,i.clientY-Nr.y)<8&&performance.now()-Nr.t<450&&at.moonMesh.visible){let t=at.project(at.moonUniforms.center.value,{}),e=gn.getBoundingClientRect();t.visible&&Math.hypot(t.x*e.width-(i.clientX-e.left),t.y*e.height-(i.clientY-e.top))<36&&ii("moon")}Nr=null};gn.addEventListener("pointerup",Wd);gn.addEventListener("pointercancel",Wd);gn.addEventListener("wheel",i=>{i.preventDefault();let t=Math.exp(i.deltaY*.001);at.view==="field"?at.look.fov=Math.max(25,Math.min(100,at.look.fov*t)):at.view==="moon"?at.moonZoom=Math.max(.6,Math.min(4,at.moonZoom/t)):at.orbit.zoom=Math.max(.45,Math.min(1.6,at.orbit.zoom*t)),Ke=!0},{passive:!1});var z1={};function Xd(){let i=Re;if(!i||i.polarNight)return"pas de lever ce jour-l\xE0";if(i.sunrise!=null&&N.minutes<i.sunrise)return"lever \xE0 "+ue(i.sunrise);let t=Le+"/"+N.month+"/"+N.day+"/"+N.place.lat+","+N.place.lon;if(z1.key!==t){let n=new Date(Le,N.month-1,N.day+1);z1={key:t,d:gl(n.getFullYear(),n.getMonth()+1,n.getDate(),N.place)}}let e=z1.d;return e&&e.sunrise!=null?"lever demain \xE0 "+ue(e.sunrise):i.sunset!=null?"couch\xE9 \xE0 "+ue(i.sunset):""}function eh(){if(!zt)return;at.view==="moon"&&ii("field");let i=zt.alt<-.833;if(at.view==="field"?(at.look.yaw=zt.az,at.look.pitch=i&&N.ghost?Math.max(-15,zt.alt*.5):Math.max(5,Math.min(30,zt.alt*.45))):at.orbit.az=(zt.az+180+25)%360,i&&!N.ghost){let t=Xd();ni(Ki.sun+"Le Soleil est sous l\u2019horizon"+(t?" \xB7 "+t:""))}Ke=!0}function qd(){if(!zt)return;let i=zt.moon;if(at.view==="moon"&&ii("field"),at.view==="field"?(at.look.yaw=i.az,at.look.pitch=Math.max(5,Math.min(60,i.alt*.7)),at.look.fov>60&&(at.look.fov=60)):at.orbit.az=(i.az+180+25)%360,i.alt<0){let t=_e&&_e.rise!=null?" \xB7 lever \xE0 "+ue(_e.rise):"";ni(Ki.moon+"La Lune est sous l\u2019horizon"+t)}Ke=!0}V("#btnMoon").onclick=qd;function kl(){let i=V("#hint");i&&!i.hidden&&(i.classList.add("gone"),setTimeout(()=>i.hidden=!0,400))}var ts=["field","dome","moon"];function ii(i){let t=N.view;N.view=i,at.setView(i),document.body.dataset.view=i,ts.forEach((e,n)=>es[n].setAttribute("aria-pressed",i===e)),Fl(ts.indexOf(i),1),i==="moon"&&(fi(),kl(),i3()),(t==="moon"||i==="moon")&&(is(),Ur()),t!==i&&requestAnimationFrame(Qo),jo(),Ko(),Ye(),Mn=!0,Ke=!0}var Cr=!1,Cs=V("#seg"),k1=V("#segPill"),es=[V("#viewField"),V("#viewDome"),V("#viewMoon")];es.forEach((i,t)=>{i.onclick=()=>{if(Cr){Cr=!1;return}ii(ts[t])}});var Ll=0,T6=[20,26,46,1],b6=[255,255,255,.72],E6=(i,t,e)=>`rgba(${i.map((n,s)=>s<3?Math.round(n+(t[s]-n)*e):(n+(t[s]-n)*e).toFixed(3)).join(",")})`;function Fl(i,t){Ll=i;let e=Math.min(2,Math.max(0,i)),n=Math.min(1,Math.floor(e)),s=e-n,r=es[n],o=es[n+1],a=r.offsetLeft+(o.offsetLeft-r.offsetLeft)*s+(i-e)*40,l=r.offsetWidth+(o.offsetWidth-r.offsetWidth)*s;k1.style.width=l+"px",k1.style.setProperty("--x",a-3+"px"),k1.style.setProperty("--s",t),es.forEach((c,h)=>{c.style.color=E6(b6,T6,Math.max(0,1-Math.abs(e-h)))})}{let i=null,t=()=>Math.max(1,(es[2].offsetLeft-es[0].offsetLeft)/2);Cs.addEventListener("pointerdown",n=>{Cs.setPointerCapture(n.pointerId),i={x:n.clientX,t:ts.indexOf(N.view),moved:!1,lastX:n.clientX,lastT:performance.now(),v:0}}),Cs.addEventListener("pointermove",n=>{if(!i)return;let s=n.clientX-i.x;if(!i.moved&&Math.abs(s)<5)return;i.moved||(i.moved=!0,Cs.classList.add("drag"));let r=performance.now();i.v=(n.clientX-i.lastX)/Math.max(1,r-i.lastT),i.lastX=n.clientX,i.lastT=r;let o=i.t+s/t();o<0?o=o*.25:o>2&&(o=2+(o-2)*.25),Fl(o,1.08)});let e=n=>{if(i){if(!i.moved&&n&&n.type==="pointerup"){let s=0;es.forEach((r,o)=>{n.clientX>=r.getBoundingClientRect().left&&(s=o)}),Cr=!0,setTimeout(()=>Cr=!1,350),ts[s]!==N.view&&ii(ts[s])}else if(i.moved){Cs.classList.remove("drag");let s=Math.round(Math.min(2,Math.max(0,Ll)));i.v>.3?s=Math.min(2,Math.max(s,Math.floor(Ll)+1)):i.v<-.3&&(s=Math.max(0,Math.min(s,Math.ceil(Ll)-1))),Cr=!0,setTimeout(()=>Cr=!1,350);let r=ts[s];r!==N.view?ii(r):Fl(s,1)}i=null}};Cs.addEventListener("pointerup",e),Cs.addEventListener("pointercancel",e)}V("#btnSun").onclick=eh;function Fr(){V("#btnStars").setAttribute("aria-pressed",N.stars),V("#btnLines").setAttribute("aria-pressed",N.lines),V("#btnPath").setAttribute("aria-pressed",N.path),V("#btnPlanets").setAttribute("aria-pressed",N.planets!==!1),V("#btnTint").setAttribute("aria-pressed",!!N.moonTint),V("#btnLines").disabled=!N.stars,Ko()}V("#btnStars").onclick=()=>{N.stars=!N.stars,Fr(),Ye(),fn()};V("#btnLines").onclick=()=>{N.lines=!N.lines,Fr(),Ye(),fn()};V("#btnPath").onclick=()=>{N.path=!N.path,Fr(),Ye(),fn()};V("#btnPlanets").onclick=()=>{N.planets=!N.planets,Fr(),Ye(),fn()};var Bs=V(".tools"),Br=V("#btnMore");Br.innerHTML=Ki.plus+'<span class="dot"></span>';function Hl(i){i&&$d(),Bs.classList.toggle("open",i),Br.setAttribute("aria-expanded",i),Br.setAttribute("aria-label",i?"Fermer le menu":"Plus d\u2019options")}function $d(){let i=V("#toolMore");if(Bs.classList.remove("two"),getComputedStyle(i).flexDirection!=="column")return;let t=[...i.children].filter(r=>getComputedStyle(r).display!=="none").length,e=Br.getBoundingClientRect().bottom+8,n=V(".panel").getBoundingClientRect().top,s=Math.max(1,Math.floor((n-8-e+8)/52));t>s&&(Bs.classList.add("two"),Bs.style.setProperty("--mcols",Math.min(4,Math.ceil(t/s))))}Br.onclick=()=>Hl(!Bs.classList.contains("open"));document.addEventListener("pointerdown",i=>{Bs.classList.contains("open")&&(i.target.closest(".tools, .sheetwrap")||Hl(!1))},!0);function Ko(){let i=N.view,t=i==="field"&&ql()||i!=="moon"&&(!N.path||!N.stars||N.stars&&!N.lines||N.planets===!1)||!N.ghost||!N.nightPath;Br.classList.toggle("has",t)}function nh(i){clearTimeout(i._ct),i._want=!0,i.classList.remove("closing"),i.hidden=!1,requestAnimationFrame(()=>{i._want&&i.classList.add("open")})}function ih(i,t){t.style.transform="",t.style.transition="",t.classList.remove("dragging"),i.style.background="",i.classList.remove("open"),i._want&&(i._want=!1,i.classList.add("closing"),clearTimeout(i._ct),i._ct=setTimeout(()=>{i.hidden=!0,i.classList.remove("closing")},260))}var Un=Td({getPlace:()=>N.place,onExit:i=>Yd(i)});function w6(){Un.on||(Bi(!1),Hl(!1),kl(),Un.enter(Bn(Le,N.month,N.day,N.minutes,N.place.tz,Math.round(N.place.lon/15)*60)),document.body.classList.add("sys"),V("#btnSystem").setAttribute("aria-pressed","true"),jo())}function Yd(i){if(!Un.on)return;let t=Un.localDate(Un.time);Un.exit(),document.body.classList.remove("sys"),V("#btnSystem").setAttribute("aria-pressed","false"),Hl(!1),t.y===Le&&(t.m!==N.month||t.d!==N.day)&&Ir(t.m,t.d,!0),i&&i!==N.view&&ii(i),jo(),Qo(),Mn=!0,Ke=!0}V("#btnSystem").onclick=()=>Un.on?Yd():w6();var Yo=bd();function jo(){let i=!!N.orient&&N.view==="field"&&!Un.on;V("#orientBar").hidden=!i,V("#aim").hidden=!i,at.sensorMode!==i&&(at.sensorMode=i,i||(at.look.roll=0,at.look.pitch=Math.max(-15,Math.min(89,at.look.pitch))),Ke=!0)}function Zd(){N.orient=!1,Yo.stop(),V("#setOrient").checked=!1,jo()}var H1=!1;V("#setOrient").onchange=async i=>{if(!i.target.checked){Zd();return}if(H1)return;H1=!0;let t=await Yo.start();if(H1=!1,t!=="ok"){i.target.checked=!1,ni(t==="denied"?"Acc\xE8s aux capteurs refus\xE9 : autorise \xAB Mouvement et orientation \xBB pour Safari":"Ce t\xE9l\xE9phone ne donne pas son orientation");return}N.orient=!0,Bi(!1),ch(),N.view!=="field"&&ii("field"),jo(),Gl(),ni("Pointe ton t\xE9l\xE9phone vers le ciel"),setTimeout(()=>{N.orient&&!Yo.fresh&&ni("Aucun capteur ne r\xE9pond sur cet appareil")},2500)};V("#orientOff").onclick=Zd;V("#orientCal").onclick=()=>{if(!zt)return;let i=null;if(zt.alt>-2)i={az:zt.az,name:"le Soleil"};else if(zt.moon&&zt.moon.alt>0)i={az:zt.moon.az,name:"la Lune"};else if(zt.planets){let t=zt.planets.filter(e=>e.alt>5).sort((e,n)=>e.mag-n.mag)[0];t&&(i={az:t.az,name:t.name})}if(!i){ni("Rien \xE0 viser pour caler : ni Soleil, ni Lune, ni plan\xE8te au-dessus de l\u2019horizon");return}if(!Yo.calibrate(i.az)){ni("Les capteurs ne r\xE9pondent pas encore");return}Ke=!0,ni("Cal\xE9 sur "+i.name+" \u2713")};var Zo=V("#setSheet"),Jd=V("#setSheet .sheet");function A6(){V("#setGhost").checked=N.ghost,V("#setNightPath").checked=N.nightPath,V("#setBiome").checked=N.biomeOn,V("#setOrient").checked=!!N.orient,Vl(),nh(Zo)}function Gl(){ih(Zo,Jd)}V("#btnSettings").onclick=A6;V("#setSheet .close").onclick=Gl;Zo.addEventListener("click",i=>{i.target===Zo&&Gl()});V("#setGhost").onchange=i=>{N.ghost=i.target.checked,Ye(),Ko(),fn()};V("#setNightPath").onchange=i=>{N.nightPath=i.target.checked,Ye(),Ko(),fn()};V("#setBiome").onchange=i=>{N.biomeOn=i.target.checked,Ye(),sh(),Vl()};V("#cloudQ").onclick=i=>{let t=i.target.closest("button")?.dataset.q;!t||t===N.cloudQ||(N.cloudQ=t,Ye(),at.setCloudQuality(t),Vl(),fn())};var R6={eco:"Nuages plus simples, pour \xE9conomiser la batterie",normal:"\xC9quilibre entre beaut\xE9 et batterie",high:"Rendu le plus spectaculaire : le t\xE9l\xE9phone peut chauffer en lecture prolong\xE9e"};function Vl(){V("#cloudQ").querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.q===N.cloudQ))),V("#cqSub").textContent=R6[N.cloudQ];let i=C1(N.place.lat,N.place.lon);V("#biomeSub").textContent=N.biomeOn?"Ici : "+nd[i].name.toLowerCase()+" ("+N.place.name+")":"D\xE9sert, glace, savane, for\xEAt du Nord\u2026 d\u2019apr\xE8s le climat du lieu choisi"}function sh(){at.setBiome(N.biomeOn?C1(N.place.lat,N.place.lon):"M"),Ke=!0}V("#btnTint").onclick=()=>{N.moonTint=!N.moonTint,Fr(),Ye(),fn()};document.addEventListener("touchstart",()=>{},{passive:!0});var Mn=!1;function N6(){Mn=!0}var Vo=V("#scrubTip"),C6=V("#scrubTime"),Cd=V("#scrubFine"),rh=[{wrap:V("#trackwrap"),tw:V("#thumbWrap"),pos:V("#tpos"),input:V("#slider"),w:0,left:0},{wrap:V("#trackwrapMini"),tw:V("#thumbWrapMini"),pos:V("#tposMini"),input:V("#sliderMini"),w:0,left:0}],P6={len:1439,lo:0,hi:1439,slow:1,get:()=>N.minutes,set:i=>{N.minutes=i},fmt:i=>ue(Math.min(1439,Math.round(i)))},di={len:42524,lo:0,hi:42524,slow:12,get:()=>B6(),set:i=>L6(i),fmt:()=>N.day+" "+Is[N.month-1]+" \xB7 "+ue(Math.round(N.minutes))},Ls=()=>N.view==="moon"?di:P6;function oh(){for(let i of rh){let t=i.tw.getBoundingClientRect();i.w=t.width,i.left=t.left}}function Kd(){let i=Ls(),t=Math.max(0,Math.min(1,i.get()/i.len));for(let e of rh)e.w||oh(),e.pos.style.transform="translate3d("+(t*e.w).toFixed(2)+"px,0,0)"}var $e=null;function q1(i,t=260){$e={from:Ls().get(),target:i,t0:performance.now(),ms:t,D:Ls()}}function D6(i){if(!$e)return;let t=Math.max(0,Math.min(1,(i-$e.t0)/$e.ms)),e=1-Math.pow(1-t,3);$e.D.set(Wo($e.D,$e.from+($e.target-$e.from)*e)),Mn=!0,t>=1&&($e.D.set(Math.round($e.target)),$e=null,Xt||(Ye(),is()))}var Xt=null,Wo=(i,t)=>Math.max(i.lo,Math.min(i.hi,t));function jd(i){let t=Ls();C6.textContent=t.fmt(t.get());let e=i.wrap.getBoundingClientRect(),n=i.left+Math.max(0,Math.min(1,t.get()/t.len))*i.w,s=Vo.offsetWidth||70,r=Math.max(6,Math.min(innerWidth-s-6,n-s/2));Vo.style.transform="translate3d("+r.toFixed(1)+"px,"+(Math.min(e.top,Xt?Xt.fy-34:e.top)-Vo.offsetHeight-14).toFixed(1)+"px,0)"}for(let i of rh){i.wrap.addEventListener("pointerdown",e=>{if(e.button>0||Xt)return;e.preventDefault(),oh();try{i.wrap.setPointerCapture(e.pointerId)}catch{}N.playing&&Bi(!1);let n=Ls(),s=i.left+n.get()/n.len*i.w,r=Math.abs(e.clientX-s)<=24;Xt={t:i,D:n,id:e.pointerId,x:e.clientX,fy:e.clientY,y0:e.clientY,fine:1,moved:!1,off:r?s-e.clientX:0},i.tw.classList.add("holding"),r?$e=null:q1(Wo(n,(e.clientX-i.left)/i.w*n.len)),Cd.textContent="",jd(i),Vo.classList.add("on")}),i.wrap.addEventListener("pointermove",e=>{if(!Xt||Xt.id!==e.pointerId)return;let n=Xt.D,s=e.clientX-Xt.x;if(Xt.x=e.clientX,e.clientY!==Xt.fy&&(Xt.fy=e.clientY,Mn=!0),!s&&!Xt.moved)return;Xt.moved=!0,$e&&(n.set($e.target),$e=null,Xt.off=i.left+n.get()/n.len*i.w-Xt.x);let r=Xt.y0-e.clientY,o=r>190?.125:r>120?.25:r>55?.5:1;o!==Xt.fine&&(Xt.fine=o,Cd.textContent=o===1?"":o===.5?"R\xE9glage fin \xD7\xBD":o===.25?"R\xE9glage tr\xE8s fin \xD7\xBC":"R\xE9glage extra-fin \xD7\u215B");let a;o<1?(a=n.get()+s/i.w*n.len*o,Xt.off=i.left+a/n.len*i.w-e.clientX):(Xt.off-=Xt.off*Math.min(1,Math.abs(s)/70),Xt.off<0?Xt.off=Math.max(Xt.off,-Math.max(0,i.left+i.w-e.clientX)):Xt.off>0&&(Xt.off=Math.min(Xt.off,Math.max(0,e.clientX-i.left))),Math.abs(Xt.off)<.3&&(Xt.off=0),a=(e.clientX+Xt.off-i.left)/i.w*n.len),n.set(Wo(n,a)),Mn=!0});let t=e=>{if(!Xt||Xt.id!==e.pointerId)return;let n=Xt.D;i.tw.classList.remove("holding"),Vo.classList.remove("on"),Xt=null,!$e&&(n.set(Math.round(n.get())),Mn=!0,Ye(),is())};i.wrap.addEventListener("pointerup",t),i.wrap.addEventListener("pointercancel",t),i.wrap.addEventListener("lostpointercapture",t),i.input.addEventListener("input",()=>{let e=Ls();e.set(Wo(e,+i.input.value/1439*e.len)),N.playing&&Bi(!1),is(),fn()})}var te=null;function Wl(){return Bn(Le,N.month,N.day,N.minutes,N.place.tz,Math.round(N.place.lon/15)*60)}function fi(){let i=Wl();if(te&&te.place===N.place&&i>=te.start&&i<te.end)return!1;let t=md(i);t.place=N.place,t.len=(t.end-t.start)/6e4;let e=Math.round(N.place.lon/15)*60,n=Bn(Le,1,1,0,N.place.tz,e),s=Bn(Le,12,31,1439,N.place.tz,e);return di.len=t.len,di.lo=Math.max(0,(n-t.start)/6e4),di.hi=Math.min(t.len,(s-t.start)/6e4),te=t,N.view==="moon"&&Ur(),!0}function B6(){return te||fi(),(Wl()-te.start)/6e4}var Ol=!1,$1=0;function L6(i){te||fi();let t=te.start+i*6e4,e=N.place.tz?Kn(N.place.tz,t):Math.round(N.place.lon/15)*60,n=new Date(t+e*6e4),s=n.getUTCMonth()+1,r=n.getUTCDate();if(N.minutes=(t+e*6e4-Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()))/6e4,s!==N.month||r!==N.day){if(N.month=s,N.day=r,V("#dateLabel").textContent=N.day+" "+Is[N.month-1],Ol=!0,N.view==="moon"){let o=_e;_e=I1(Le,N.month,N.day,N.place),o&&(_e.nextFull=o.nextFull,_e.nextNew=o.nextNew),n3(!0)}clearTimeout($1),$1=setTimeout(()=>{!Xt&&!N.playing&&is()},220)}}function ah(){return Math.abs(Wl()-Date.now())<9e4}function lh(){let i=!ah();V("#nowBadge").hidden=!i,V(".clock").classList.toggle("away",i)}function Qd(){N.playing&&Bi(!1);let i=zl();if(N.view==="moon"){let t=Date.now();te&&t>=te.start&&t<te.end&&i.month===N.month?q1(Wo(di,(t-te.start)/6e4),420):(N.month=i.month,N.day=i.day,N.minutes=i.minutes,te=null,fi(),ns(),Ur(),Mn=!0)}else(i.month!==N.month||i.day!==N.day)&&(N.month=i.month,N.day=i.day,ns()),q1(i.minutes,420);Ye()}V("#time").onclick=Qd;V("#nowBadge").onclick=Qd;function ch(){if(new Date().getFullYear()!==Le){location.reload();return}let i=zl(),t=i.month!==N.month||i.day!==N.day;N.month=i.month,N.day=i.day,N.minutes=i.minutes,t&&ns(),N.view==="moon"&&(fi(),Ur()),Mn=!0}setInterval(()=>{!N.playing&&!Xt&&!$e&&ah()&&ch(),lh()},15e3);var Pd=!1;document.addEventListener("visibilitychange",()=>{if(document.hidden){Pd=ah(),N.playing&&Bi(!1);return}Pd&&!Xt&&ch(),lh()});function is(){clearTimeout($1),Ol&&(Ol=!1,ns(),Mn=!0)}function Bi(i){N.playing=typeof i=="boolean"?i:!N.playing,N.playing||setTimeout(is,0);for(let t of[V("#btnPlay"),V("#btnPlayMini")])t.classList.toggle("playing",N.playing),t.setAttribute("aria-label",N.playing?"Pause":"Lecture");K1=performance.now()}V("#btnPlay").onclick=()=>Bi();V("#btnPlayMini").onclick=()=>Bi();function t3(){V("#btnSpeed").textContent=qo[N.speed].label}V("#btnSpeed").onclick=()=>{N.speed=(N.speed+1)%qo.length,t3(),Ye()};var G1=(i,t)=>{let e=i*Math.PI/180,n=t*Math.PI/180;return[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]};function I6(){let i=zt.moon;return pd(G1(i.alt,i.az),G1(zt.alt,zt.az),G1(zt.pole.alt,zt.pole.az),i.dist)}var Y1=null,Xo=null;function e3(){if(!zt||!zt.moon||!V1.ready)return;let i=zt.moon,t=I6(),e=Math.round(i.elong*2)+":"+Math.round(t.rotN*30);if(e!==Y1&&N.view!=="moon"&&(Y1=e,U1(V("#moonIcon"),t,i.phaseAngle,V1)),N.view==="moon"){V("#mPhase").textContent=El(i.elong),V("#mIllum").textContent=Math.round(i.illum*100)+" %";let n=i.age;V("#mAge").textContent=(Math.round(n*10)/10).toFixed(1).replace(".",",")+" j",V("#mDist").textContent=Math.round(i.dist).toLocaleString("fr-FR")+" km"+(i.dist<362e3&&Math.abs(i.elong-180)<25?" \xB7 Super Lune":""),s3();let s=V("#moonNote");N.moonTint&&i.alt<-.3?(s.hidden=!1,s.textContent="sous l\u2019horizon"+(_e&&_e.rise!=null?" \xB7 lever \xE0 "+ue(_e.rise):"")):s.hidden=!0}else V("#moonNote").hidden=!0;if(Pr.mode()==="open"||!Xo){let n=Math.round(i.elong*2)+":"+Math.round(t.rotN*20);n!==Xo&&(Xo=n,U1(V("#moonBig"),t,i.phaseAngle,V1),V("#mhName").textContent=El(i.elong),V("#mhSub").textContent=`\xC9clair\xE9e \xE0 ${Math.round(i.illum*100)} % \xB7 ${(Math.round(i.age*10)/10).toFixed(1).replace(".",",")} jours`)}}var V1=gd("assets/moon-small.jpg",()=>{Y1=Xo=null,e3(),Ke=!0});function Ds(i,t=!0){if(i==null)return"\u2014";let e=N.place.tz?Kn(N.place.tz,i):Math.round(N.place.lon/15)*60,n=new Date(i+e*6e4),s=n.getUTCDate()+" "+Is[n.getUTCMonth()];return t?s+" \xB7 "+ue(n.getUTCHours()*60+n.getUTCMinutes()):s}function n3(i){let t=_e;if(!t)return;let e=(o,a,l,c,h,d)=>`<div class="r${h?" key":""}${d?" "+d:""}"><i style="background:${o}"></i><span>${a}${l?`<small>${l}</small>`:""}</span><b>${c}</b></div>`,n=o=>o==null?"":`vers ${As(o).toLowerCase()} \xB7 ${Math.round(o)}\xB0`,s="";t.alwaysUp?s+=e("#dfe6f5","Lune visible toute la journ\xE9e","Elle ne se couche pas ce jour-l\xE0","24h/24",!0):t.neverUp&&(s+=e("#5b6584","Pas de Lune ce jour-l\xE0","Elle reste sous l\u2019horizon","\u2014",!0));let r=[];if(t.rise!=null&&r.push([t.rise,e("#dfe6f5","Lever de la Lune",n(t.riseAz),ue(t.rise),!0)]),t.set!=null&&r.push([t.set,e("#8a93ad","Coucher de la Lune",n(t.setAz),ue(t.set),!0)]),t.maxAlt>0&&t.maxMin!=null&&r.push([t.maxMin,e("#b9c4dc","Lune au plus haut",`${Il(t.maxAlt).replace("\xB0","")}\xB0 au-dessus de l\u2019horizon`,ue(t.maxMin))]),r.sort((o,a)=>o[0]-a[0]),s+=r.map(o=>o[1]).join(""),s+=e("#f3f0e0","Prochaine pleine Lune","",Ds(t.nextFull),!1,"sunonly"),s+=e("#3a4260","Prochaine nouvelle Lune","",Ds(t.nextNew),!1,"sunonly"),V("#tlMoon").innerHTML=s,i){N1(t),V("#mRise").textContent=t.rise!=null?ue(t.rise):"\u2014",V("#mSet").textContent=t.set!=null?ue(t.set):"\u2014";return}i3(),Xo=null,V("#mRise").textContent=t.rise!=null?ue(t.rise):"\u2014",V("#mSet").textContent=t.set!=null?ue(t.set):"\u2014"}V("#moonHero").onclick=()=>{N.view!=="moon"&&ii("moon")};var U6=31.08,Dd=i=>(Math.round(i*10)/10).toFixed(1).replace(".",",");function F6(i){let t=Math.round(i/6e4);return`${Math.floor(t/1440)} j ${Math.floor(t%1440/60)} h ${String(t%60).padStart(2,"0")} min`}function i3(){if(!_e)return;N1(_e),te||fi();let i=(r,o,a,l,c)=>`<div class="r${c?" key":""}"><i class="ph">${r}</i><span>${o}${a?`<small>${a}</small>`:""}</span><b>${l}</b></div>`,t=(r,o,a,l)=>`<div class="r"><i style="background:${r}"></i><span>${o}${a?`<small>${a}</small>`:""}</span><b>${l}</b></div>`,e=Wl(),n={0:"Nouvelle Lune",90:"Premier quartier",180:"Pleine Lune",270:"Dernier quartier"},s=[0,90,180,270].map(r=>[Pi(e,r,1),r]).sort((r,o)=>r[0]-o[0]);V("#tlPhases").innerHTML=s.map(([r,o],a)=>{let l=Rr(r,N.place.lat,N.place.lon).dist,c=`dans ${Math.max(0,Math.round((r-e)/864e5))} jours`;return o===180&&l<362e3?c+=" \xB7 Super Lune":o===180&&l>405e3&&(c+=" \xB7 Micro Lune"),i(In(o),n[o],c,Ds(r),a===0)}).join(""),V("#tlLun").innerHTML=i(In(0),"D\xE9but","Nouvelle Lune",Ds(te.start))+i(In(180),"Pleine Lune","",Ds(te.full))+i(In(0),"Fin","Nouvelle Lune suivante",Ds(te.end))+t("#b9c4dc","Dur\xE9e de cette lunaison","Moyenne : 29 j 12 h 44 min",F6(te.end-te.start))+t("#eef1f8","\xC2ge de la Lune","Depuis la nouvelle Lune",'<span id="lunAge">\u2014</span>'),Z1=null,s3()}var Z1=null;function s3(){if(!zt||!zt.moon||N.view!=="moon")return;let i=zt.moon,t=Math.round(i.dist/50)+":"+Math.round(i.age*20);if(t===Z1)return;Z1=t;let e=2*i.semi*60,n=Math.round((e/U6-1)*100),s=te?Rr(te.full,N.place.lat,N.place.lon).dist:null,r=s==null?"":s<362e3?" \xB7 Super Lune":s>405e3?" \xB7 Micro Lune":"",o=(l,c,h,d)=>`<div class="r"><i style="background:${l}"></i><span>${c}${h?`<small>${h}</small>`:""}</span><b>${d}</b></div>`;V("#tlDist").innerHTML=o("#dfe6f5","Distance de la Terre","Moyenne : 384 400 km",Math.round(i.dist).toLocaleString("fr-FR")+" km")+o("#b9c4dc","Taille apparente",n===0?"Comme en moyenne":`${Math.abs(n)} % plus ${n>0?"grande":"petite"} que la moyenne`,Dd(e)+"\u2032")+(s==null?"":o("#f3f0e0","Pleine Lune de ce cycle",Ds(te.full,!1)+r,Math.round(s).toLocaleString("fr-FR")+" km"));let a=V("#lunAge");a&&(a.textContent=Dd(i.age)+" j")}var Lr=V("#dateSheet");function O6(){dh(),nh(Lr)}function Xl(){ih(Lr,V("#dateSheet .sheet"))}function hh(i,t,e,n){let s=null,r=l=>{if(!(l.button>0||l.target.closest("button:not(.grab)"))){s={id:l.pointerId,y0:l.clientY,y:l.clientY,t:l.timeStamp,v:0,moved:!1,el:l.currentTarget};try{l.currentTarget.setPointerCapture(l.pointerId)}catch{}}},o=l=>{if(!s||s.id!==l.pointerId)return;let c=Math.max(1,l.timeStamp-s.t);s.v=s.v*.5+(l.clientY-s.y)/c*.5,s.y=l.clientY,s.t=l.timeStamp;let h=l.clientY-s.y0;if(Math.abs(h)>4&&(s.moved=!0),!s.moved)return;h=h<0?h*.2:h,t.classList.add("dragging"),t.style.transform="translate3d(0,"+h+"px,0)";let d=Math.max(0,1-Math.max(0,h)/t.offsetHeight);i.style.background="rgba(5,8,16,"+(.45*d).toFixed(3)+")"},a=l=>{if(!s||s.id!==l.pointerId)return;let c=l.clientY-s.y0,h=!s.moved,d=s.el.classList.contains("grab"),u=s.v;s=null,t.classList.remove("dragging"),h&&d||c>Math.min(120,t.offsetHeight*.3)||c>10&&u>.5?n():(t.style.transform="",i.style.background="")};for(let l of e)l.addEventListener("pointerdown",r),l.addEventListener("pointermove",o),l.addEventListener("pointerup",a),l.addEventListener("pointercancel",a)}hh(Lr,V("#dateSheet .sheet"),[V("#sheetGrab"),V("#dateSheet .sheet header")],()=>Xl());var Jo=V("#cloudSheet"),r3=V("#cloudSheet .sheet");function z6(){k6(),nh(Jo)}function uh(){ih(Jo,r3)}hh(Jo,r3,[V("#cloudSheet .grab"),V("#cloudSheet header")],uh);hh(Zo,Jd,[V("#setSheet .grab"),V("#setSheet header")],Gl);V("#cloudSheet .close").onclick=uh;Jo.addEventListener("click",i=>{i.target===Jo&&uh()});V("#btnClouds").onclick=z6;function ql(){return Object.keys(N.clouds||{}).some(i=>N.clouds[i])}function o3(){V("#btnClouds").setAttribute("aria-pressed",ql()),Ko()}function k6(){let i=V("#cloudGrid"),e=`<button class="ccard clear${!ql()?" on":""}" data-c="none">${Ki.clear}<span class="t"><b>Ciel d\xE9gag\xE9</b><small>Aucun nuage</small></span><span class="chk"></span></button>`;for(let n of w1)e+=`<button class="ccard${N.clouds[n.id]?" on":""}" data-c="${n.id}" aria-pressed="${!!N.clouds[n.id]}">${H6[n.id]}<span class="t"><b>${n.name}</b><small>${n.sub}</small><em>${n.alt} d\u2019altitude</em></span><span class="chk"></span></button>`;i.innerHTML=e,V("#cloudAmt").value=N.cloudAmt}V("#cloudGrid").addEventListener("click",i=>{let t=i.target.closest(".ccard");if(!t)return;let e=t.dataset.c;e==="none"?N.clouds={}:N.clouds={...N.clouds,[e]:!N.clouds[e]};let n=!ql();V("#cloudGrid").querySelectorAll(".ccard").forEach(s=>{let r=s.dataset.c==="none"?n:!!N.clouds[s.dataset.c];s.classList.toggle("on",r),s.dataset.c!=="none"&&s.setAttribute("aria-pressed",r)}),o3(),Ye(),fn()});V("#cloudAmt").addEventListener("input",i=>{N.cloudAmt=+i.target.value,N6()});V("#cloudAmt").addEventListener("change",Ye);var H6=(()=>{let i=(s,r,o)=>`<defs><linearGradient id="sk${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r}"/><stop offset="1" stop-color="${o}"/></linearGradient></defs><rect width="160" height="90" fill="url(#sk${s})"/>`,t=(s,r,o,a="#fff",l="#c9d3e6")=>`<g transform="translate(${s} ${r}) scale(${o})"><path d="M-22 6a10 10 0 0 1 4-15 12 12 0 0 1 21-6 11 11 0 0 1 17 6 9 9 0 0 1 2 15z" fill="${a}"/><path d="M-22 6h44a9 9 0 0 1-3 4h-38a10 10 0 0 1-3-4z" fill="${l}"/></g>`,e='<path d="M0 82q40-6 80-2t80-1V90H0z" fill="#4d7a3c"/>',n=s=>`<svg class="scene" viewBox="0 0 160 90" aria-hidden="true">${s}</svg>`;return{st:n(i("st","#9aa3b2","#c3c8d0")+'<rect y="8" width="160" height="34" fill="#8c95a5" opacity=".75"/><rect y="30" width="160" height="22" fill="#a3abb8" opacity=".8"/>'+e),sc:n(i("sc","#6f9ee0","#bcd3ef")+[[22,30,.9],[62,26,1.1],[104,31,1],[142,27,.9],[40,48,1.2],[88,50,1.3],[134,49,1.1]].map(([s,r,o])=>t(s,r,o,"#eef1f6","#a8b2c4")).join("")+e),cu:n(i("cu","#4f8de0","#a9caf2")+t(40,32,1)+t(112,22,.75)+t(128,56,.8)+t(70,60,.6)+e),cg:n(i("cg","#4f8de0","#a9caf2")+'<path d="M50 74c-8 0-12-7-7-13-6-6-2-15 6-15-2-10 8-17 16-12 2-11 17-14 23-5 9-4 18 4 15 13 9 2 11 12 4 17 6 5 2 15-7 15z" fill="#fff"/><path d="M48 74h60c4 0 7-3 7-6H42c0 3 2 6 6 6z" fill="#b9c3d6"/>'+t(136,40,.7)+e),ac:n(i("ac","#5a95e2","#b3d0f3")+Array.from({length:18},(s,r)=>{let o=12+r%6*27+(r/6|0)*7,a=18+(r/6|0)*15;return`<ellipse cx="${o}" cy="${a}" rx="${9-(r/6|0)*1.5}" ry="${4.5-(r/6|0)*.6}" fill="#fff" opacity=".92"/>`}).join("")+e),ci:n(i("ci","#3f83de","#a7c8f1")+'<g stroke="#fff" stroke-linecap="round" fill="none" opacity=".9"><path d="M18 30c20-10 40-14 64-12" stroke-width="2.4"/><path d="M60 22c14 2 22 8 30 16" stroke-width="1.2"/><path d="M96 16c18-4 34-2 50 6" stroke-width="2"/><path d="M118 20c6 6 8 12 6 20" stroke-width="1.1"/><path d="M30 50c16-6 30-6 44 0" stroke-width="1.4"/></g>'+e),cs:n(i("cs","#7da6dc","#c6d6ea")+'<rect width="160" height="70" fill="#fff" opacity=".35"/><circle cx="80" cy="32" r="6" fill="#fff8df"/><circle cx="80" cy="32" r="22" fill="none" stroke="#fff" stroke-width="2.4" opacity=".75"/><circle cx="80" cy="32" r="20.6" fill="none" stroke="#ffb27a" stroke-width="1" opacity=".55"/>'+e)}})();{let i=V(".datebox"),t=0;i.addEventListener("pointerdown",()=>{clearTimeout(t),i.classList.add("press")});let e=()=>{clearTimeout(t),t=setTimeout(()=>i.classList.remove("press"),80)};for(let n of["pointerup","pointercancel","pointerleave"])i.addEventListener(n,e)}V("#btnDate").onclick=O6;V("#sheetClose").onclick=Xl;Lr.addEventListener("click",i=>{i.target===Lr&&Xl()});function Ir(i,t,e){N.month=i,N.day=Math.min(t,Q1(i)),ns(),N.view==="moon"&&fi(),fn(),e||dh()}function dh(){let i=V("#months");i.innerHTML="",Ed.forEach((n,s)=>{let r=document.createElement("button");r.className="chip"+(s+1===N.month?" on":""),r.textContent=n.charAt(0).toUpperCase()+n.slice(1),r.onclick=()=>Ir(s+1,N.day),i.appendChild(r)});let t=V("#days");t.innerHTML="";let e=Q1(N.month);for(let n=1;n<=e;n++){let s=document.createElement("button");s.className="day"+(n===N.day?" on":""),s.textContent=n,s.onclick=()=>Ir(N.month,n),t.appendChild(s)}V("#sheetTitle").textContent=N.day+" "+Ed[N.month-1]}document.querySelectorAll("[data-date]").forEach(i=>{i.onclick=()=>{let[t,e]=i.dataset.date.split("-").map(Number);Ir(t,e)}});V("#btnNow").onclick=()=>{let i=zl();N.minutes=i.minutes,Ir(i.month,i.day),Xl()};V("#prevDay").onclick=()=>a3(-1);V("#nextDay").onclick=()=>a3(1);var Bd=0;function a3(i){let t=new Date(Date.UTC(Le,N.month-1,N.day+i));t.getUTCFullYear()!==Le&&t.setUTCFullYear(Le),N.month=t.getUTCMonth()+1,N.day=Math.min(t.getUTCDate(),Q1(N.month)),V("#dateLabel").textContent=N.day+" "+Is[N.month-1],N.view==="moon"&&fi(),Ol=!0,Mn=!0,clearTimeout(Bd),Bd=setTimeout(()=>{is(),Ye(),Lr.hidden||dh()},160)}var ei=V("#placeName"),Di=V("#results"),Ld=null,Bl=null,Id=i=>i.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();ei.addEventListener("focus",()=>{ei.value="",fh=performance.now()+420,document.body.classList.add("searching")});{let i=V(".search"),t=()=>setTimeout(()=>i.classList.remove("pressed"),90);i.addEventListener("pointerdown",()=>i.classList.add("pressed")),i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("pointerleave",t)}ei.addEventListener("blur",()=>{setTimeout(()=>{fh=performance.now()+420,document.body.classList.remove("searching"),Di.hidden=!0,ei.value.trim()||(ei.value=N.place.name)},180)});ei.addEventListener("keydown",i=>{if(i.key==="Enter"){let t=Di.querySelector("button");t&&t.click()}else i.key==="Escape"&&ei.blur()});ei.addEventListener("input",()=>{let i=ei.value.trim();if(clearTimeout(Ld),i.length<2){Di.hidden=!0;return}let t=Md.filter(e=>Id(e.name).startsWith(Id(i))).slice(0,4);J1(t,!0),Ld=setTimeout(()=>G6(i,t),300)});async function G6(i,t){Bl&&Bl.abort(),Bl=new AbortController;try{let e="https://geocoding-api.open-meteo.com/v1/search?count=8&language=fr&format=json&name="+encodeURIComponent(i),r=((await(await fetch(e,{signal:Bl.signal})).json()).results||[]).map(l=>({name:l.name,detail:[l.admin1,l.country].filter(Boolean).join(", "),lat:l.latitude,lon:l.longitude,tz:l.timezone})),o=new Set,a=[...t,...r].filter(l=>{let c=l.name+"|"+Math.round(l.lat*10)+"|"+Math.round(l.lon*10);return o.has(c)?!1:(o.add(c),!0)});J1(a,!1)}catch(e){e.name!=="AbortError"&&J1(t,!1,"Recherche en ligne impossible (connexion ?)")}}function J1(i,t,e){if(Di.innerHTML="",!i.length&&!t){let n=document.createElement("div");n.className="empty",n.textContent=e||"Aucun lieu trouv\xE9",Di.appendChild(n)}for(let n of i){let s=document.createElement("button");s.innerHTML="<b></b><span></span><small></small>",s.querySelector("b").textContent=n.name,s.querySelector("span").textContent=n.detail||"",s.querySelector("small").textContent=`${Math.abs(n.lat).toFixed(2)}\xB0${n.lat>=0?"N":"S"} ${Math.abs(n.lon).toFixed(2)}\xB0${n.lon>=0?"E":"O"}`,s.onmousedown=r=>r.preventDefault(),s.onclick=()=>l3(n),Di.appendChild(s)}if(e&&i.length){let n=document.createElement("div");n.className="empty",n.textContent=e,Di.appendChild(n)}Di.hidden=!1}function l3(i){N.place={name:i.name,detail:i.detail||"",lat:i.lat,lon:i.lon,tz:i.tz||null},Ye(),ei.value=i.name,Di.hidden=!0,ei.blur(),ns(),N.view==="moon"&&fi(),sh(),Vl(),fn(),at.view==="dome"&&c3(),Re.polarDay?ni(`${i.name} : soleil de minuit, il ne se couche pas ce jour-l\xE0`):Re.polarNight?ni(`${i.name} : nuit polaire, le Soleil ne se l\xE8ve pas ce jour-l\xE0`):ni(`${i.name} : lever ${ue(Re.sunrise)}, coucher ${ue(Re.sunset)}`)}function c3(){let i=Re?Re.azs[Math.round(Re.noon/Re.step)]:180;at.orbit.az=(i+30)%360,at.orbit.el=24,at.orbit.zoom=1}var Ud;function ni(i){let t=V("#toast");t.innerHTML=i,t.classList.add("show"),clearTimeout(Ud),Ud=setTimeout(()=>t.classList.remove("show"),2600)}function Qo(){Bs.classList.contains("open")&&$d();let i=gn.clientWidth,t=gn.clientHeight;W6(),Pr.measure(),oh(),document.documentElement.style.setProperty("--dw",V(".datebox").offsetWidth+"px"),Kd();let e=V(".phasebar").getBoundingClientRect(),n=i<t,s=parseFloat(V(".panel").style.height)||Pr.normalHeight();n?at.bottomInset=Math.min(s,Pr.normalHeight())+Pr.gap()+6:at.bottomInset=0,at.topInset=n?e.bottom+6:0,at.resize(i,t),Un.resize(),Ke=!0}window.addEventListener("resize",Qo);var V6={"375x812":44,"414x896":41.5,"390x844":47.33,"428x926":53.33,"393x852":55,"430x932":55,"402x874":62,"440x956":62,"360x780":44};function W6(){let i=Math.min(screen.width,screen.height),t=Math.max(screen.width,screen.height),e=V6[i+"x"+t],s=innerHeight>innerWidth&&Math.abs(innerHeight-t)<=2,r=V(".panel");e&&s?(document.body.classList.add("edge"),r.style.setProperty("--rb",(e-4).toFixed(2)+"px")):(document.body.classList.remove("edge"),r.style.removeProperty("--rb"))}var Pr=J2(V(".panel"),V("#grab"),V("#panelMain"),V("#more"),V("#miniRow"),()=>V(".top").getBoundingClientRect().bottom,i=>{innerWidth<innerHeight&&(at.bottomInset=i+Pr.gap()+6,Ke=!0)}),K1=performance.now(),fh=0,Fd=0;for(let i of["pointerdown","pointermove","keydown","wheel"])document.addEventListener(i,t=>{(i!=="pointermove"||t.buttons||t.pointerType==="touch")&&(at.lastInput=performance.now())},{capture:!0,passive:!0});function j1(i){let t=Math.max(0,Math.min(.1,(i-K1)/1e3));if(K1=i,Un.on){Un.frame(t),requestAnimationFrame(j1);return}if(D6(i),at.sensorMode){let n=Yo.read();if(n){let s=at.look,r=Math.max(-85,Math.min(88,n.alt));(Math.abs((n.az-s.yaw+540)%360-180)>.05||Math.abs(r-s.pitch)>.05||Math.abs(n.roll-(s.roll||0))>.05)&&(s.yaw=n.az,s.pitch=r,s.roll=n.roll,Ke=!0)}}if(N.playing){if(N.view==="moon"){let n=di.get()+t*qo[N.speed].mps*120;n>=di.hi?(di.set(di.hi),Bi(!1),is()):di.set(n)}else N.minutes=(N.minutes+t*qo[N.speed].mps)%1440;Mn=!0}Mn&&(Mn=!1,fn());let e=N.stars&&zt&&zt.lim>-1&&N.view!=="moon"&&i-Fd>32;(Ke||e||at.resky||at.probePending||at.refineReady())&&i>=fh&&(Fd=i,at.render(i/1e3),y6(),Ke=!1),i>X6&&at.warmStep()&&(Ke=!0),requestAnimationFrame(j1)}var X6=performance.now()+1200;sd();p6();o3();Fr();t3();at.setCloudQuality(N.cloudQ);sh();ns();ii(N.view);Qo();setTimeout(Qo,300);setTimeout(()=>Fl(Math.max(0,ts.indexOf(N.view)),1),50);fn();eh();c3();document.body.classList.add("ready");setTimeout(kl,6e3);requestAnimationFrame(j1);window.__sv={solar:Un,state:N,sky:at,update:fn,setView:ii,setDate:Ir,recomputeDay:ns,lookAtSun:eh,lookAtMoon:qd,choosePlace:l3,get cur(){return zt},get moonDay(){return _e},get lun(){return te}};"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
