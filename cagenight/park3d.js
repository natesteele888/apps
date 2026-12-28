var Park3D=(()=>{var tc=Object.defineProperty;var hd=Object.getOwnPropertyDescriptor;var ud=Object.getOwnPropertyNames;var fd=Object.prototype.hasOwnProperty;var dd=(i,e)=>{for(var t in e)tc(i,t,{get:e[t],enumerable:!0})},pd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ud(e))!fd.call(i,s)&&s!==t&&tc(i,s,{get:()=>e[s],enumerable:!(n=hd(e,s))||n.enumerable});return i};var md=i=>pd(tc({},"__esModule",{value:!0}),i);var R_={};dd(R_,{stadium:()=>E_});var Au=0,Gc=1,Eu=2;var Co=1,Ru=2,Cr=3,Ms=0,bn=1,Dt=2,Bs=0,Ss=1,Ii=2,Vc=3,Hc=4,Cu=5;var zs=100,Iu=101,Pu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Wc=204,Xc=205,Bu=206,zu=207,ku=208,Gu=209,Vu=210,Hu=211,Wu=212,Xu=213,qu=214,Ta=0,wa=1,Aa=2,dr=3,Ea=4,Ra=5,Ca=6,Ia=7,qc=0,Yu=1,Zu=2,Hi=0,Yc=1,Zc=2,Jc=3,Io=4,$c=5,Kc=6,Qc=7;var jc=300,as=301,bs=302,Po=303,Lo=304,Cn=1e3,Oi=1001,Pa=1002,Dn=1003,sl=1004;var eh=1005;var ii=1006,Ju=1007;var ks=1008;var ci=1009,th=1010,nh=1011,Ir=1012,rl=1013,Pi=1014,oi=1015,Li=1016,ol=1017,al=1018,Gs=1020,ih=35902,sh=35899,rh=1021,oh=1022,Di=1023,ki=1026,Wi=1027,ll=1028,cl=1029,Ts=1030,hl=1031;var ul=1033,Do=33776,No=33777,Uo=33778,Fo=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,Oo=37490,Ml=37491,Sl=37808,bl=37809,Tl=37810,wl=37811,Al=37812,El=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,Bo=36285,Gl=36286;var $r=2300,La=2301,Sa=2302,Ic=2303,Pc=2400,Lc=2401,Dc=2402;var $u=3200;var Vl=0,Ku=1,Ni="",Xn="srgb",Kr="srgb-linear",Qr="linear",mn="srgb";var ba=7680;var Qu=519,ju=512,ef=513,tf=514,ah=515,nf=516,sf=517,lh=518,ch=519,hh=35044;var uh="300 es",vi=2e3,pr=2001;function gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_d.Float16Array=Float16Array);function xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=jr("canvas");return i.style.display="block",i}var Gh={},mr=null;function eo(...i){let e="THREE."+i.shift();mr?mr("log",e,...i):console.log(e,...i)}function of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=of(i);let e="THREE."+i.shift();if(mr)mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ht(...i){i=of(i);let e="THREE."+i.shift();if(mr)mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bi(...i){let e=i.join(" ");e in Gh||(Gh[e]=!0,Xt(...i))}function af(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lf={[Ta]:Ta,[Aa]:Ca,[Ea]:Ea,[dr]:Ra,[wa]:wa,[Ca]:Aa,[Ia]:Ia,[Ra]:dr},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,Da=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function sn(i,e,t){return Math.max(e,Math.min(t,i))}function yd(i,e){return(i%e+e)%e}function ic(i,e,t){return(1-t)*i+t*e}function Hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(u!==M||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*M;p<0&&(f=-f,d=-d,g=-g,M=-M,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),w=Math.sin(S);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w,l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+M*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+M*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new ee,Vh=new qn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],M=s[0],p=s[3],m=s[6],S=s[1],w=s[4],T=s[7],U=s[2],E=s[5],_=s[8];return r[0]=o*M+a*S+l*U,r[3]=o*p+a*w+l*E,r[6]=o*m+a*T+l*_,r[1]=c*M+h*S+u*U,r[4]=c*p+h*w+u*E,r[7]=c*m+h*T+u*_,r[2]=f*M+d*S+g*U,r[5]=f*p+d*w+g*E,r[8]=f*m+d*T+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rc.makeScale(e,t)),this}rotate(e){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Zt,Hh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:n,transfer:mn,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var an=vd();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=jr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Sd=0,ac=new ee,si=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=ii,o=ks,a=Di,l=ci,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ws(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=jc;si.DEFAULT_ANISOTROPY=1;var Mn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,T=(d+1)/2,U=(m+1)/2,E=(h+f)/4,_=(u+M)/4,C=(g+p)/4;return w>T&&w>U?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=_/n):T>U?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=C/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=_/r,s=C/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-M)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mn(0,0,e,t),this.scissorTest=!1,this.viewport=new Mn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends si{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends si{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,M,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,M,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,M=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,M=c*u;t[0]=f+M*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,M=c*u;t[0]=f-M*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,M=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+M,t[1]=l*u,t[5]=M*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=M-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-M*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+M,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=M*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,Td)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),ls.crossVectors(n,fi),ls.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),ls.crossVectors(n,fi)),ls.normalize(),Ho.crossVectors(fi,ls),s[0]=ls.x,s[4]=Ho.x,s[8]=fi.x,s[1]=ls.y,s[5]=Ho.y,s[9]=fi.y,s[2]=ls.z,s[6]=Ho.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],M=n[6],p=n[10],m=n[14],S=n[3],w=n[7],T=n[11],U=n[15],E=s[0],_=s[4],C=s[8],Z=s[12],D=s[1],re=s[5],de=s[9],le=s[13],be=s[2],ze=s[6],ke=s[10],Oe=s[14],Ve=s[3],A=s[7],B=s[11],Y=s[15];return r[0]=o*E+a*D+l*be+c*Ve,r[4]=o*_+a*re+l*ze+c*A,r[8]=o*C+a*de+l*ke+c*B,r[12]=o*Z+a*le+l*Oe+c*Y,r[1]=h*E+u*D+f*be+d*Ve,r[5]=h*_+u*re+f*ze+d*A,r[9]=h*C+u*de+f*ke+d*B,r[13]=h*Z+u*le+f*Oe+d*Y,r[2]=g*E+M*D+p*be+m*Ve,r[6]=g*_+M*re+p*ze+m*A,r[10]=g*C+M*de+p*ke+m*B,r[14]=g*Z+M*le+p*Oe+m*Y,r[3]=S*E+w*D+T*be+U*Ve,r[7]=S*_+w*re+T*ze+U*A,r[11]=S*C+w*de+T*ke+U*B,r[15]=S*Z+w*le+T*Oe+U*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],M=e[7],p=e[11],m=e[15],S=l*d-c*f,w=a*d-c*u,T=a*f-l*u,U=o*d-c*h,E=o*f-l*h,_=o*u-a*h;return t*(M*S-p*w+m*T)-n*(g*S-p*U+m*E)+s*(g*w-M*U+m*_)-r*(g*T-M*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],M=e[13],p=e[14],m=e[15],S=t*a-n*o,w=t*l-s*o,T=t*c-r*o,U=n*l-s*a,E=n*c-r*a,_=s*c-r*l,C=h*M-u*g,Z=h*p-f*g,D=h*m-d*g,re=u*p-f*M,de=u*m-d*M,le=f*m-d*p,be=S*le-w*de+T*re+U*D-E*Z+_*C;if(be===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ze=1/be;return e[0]=(a*le-l*de+c*re)*ze,e[1]=(s*de-n*le-r*re)*ze,e[2]=(M*_-p*E+m*U)*ze,e[3]=(f*E-u*_-d*U)*ze,e[4]=(l*D-o*le-c*Z)*ze,e[5]=(t*le-s*D+r*Z)*ze,e[6]=(p*T-g*_-m*w)*ze,e[7]=(h*_-f*T+d*w)*ze,e[8]=(o*de-a*D+c*C)*ze,e[9]=(n*D-t*de-r*C)*ze,e[10]=(g*E-M*T+m*S)*ze,e[11]=(u*T-h*E-d*S)*ze,e[12]=(a*Z-o*re-l*C)*ze,e[13]=(t*re-n*Z+s*C)*ze,e[14]=(M*w-g*U-p*S)*ze,e[15]=(h*U-u*w+f*S)*ze,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,M=o*h,p=o*u,m=a*u,S=l*c,w=l*h,T=l*u,U=n.x,E=n.y,_=n.z;return s[0]=(1-(M+m))*U,s[1]=(d+T)*U,s[2]=(g-w)*U,s[3]=0,s[4]=(d-T)*E,s[5]=(1-(f+m))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(g+w)*_,s[9]=(p-S)*_,s[10]=(1-(f+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let c=1/o,h=1/a,u=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,M;if(l)g=r/(o-r),M=o*r/(o-r);else if(a===vi)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===pr)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,M;if(l)g=1/(o-r),M=o/(o-r);else if(a===vi)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===pr)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new ee,Ti=new Yt,bd=new ee(0,0,0),Td=new ee(1,1,1),ls=new ee,Ho=new ee,fi=new ee,Xh=new Yt,qh=new qn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,Yh=new ee,$s=new qn,$i=new Yt,Wo=new ee,Br=new ee,Ad=new ee,Ed=new qn,Zh=new ee(1,0,0),Jh=new ee(0,1,0),$h=new ee(0,0,1),Kh={type:"added"},Rd={type:"removed"},Ks={type:"childadded",child:null},lc={type:"childremoved",child:null},cc=!0,hc=!0,kn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ee,t=new Ri,n=new qn,s=new ee(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Zt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=cc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Br,Wo,this.up):$i.lookAt(Wo,Br,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),$s.setFromRotationMatrix($i),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}};kn.DEFAULT_UP=new ee(0,1,0);var On=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var zt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=an.workingColorSpace){if(e=yd(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=uc(o,r,e+1/3),this.g=uc(o,r,e),this.b=uc(o,r,e-1/3)}return an.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return an.workingToColorSpace(Zn.copy(this),e),Math.round(sn(Zn.r*255,0,255))*65536+Math.round(sn(Zn.g*255,0,255))*256+Math.round(sn(Zn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.workingToColorSpace(Zn.copy(this),t);let n=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=an.workingColorSpace){return an.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=Xn){an.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,n=Zn.g,s=Zn.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Rs),wi.s===0&&(wi.h=Rs.h),Rs.s===0&&(Rs.h=wi.h);let n=ic(wi.h,Rs.h,t),s=ic(wi.s,Rs.s,t),r=ic(wi.l,Rs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new zt;zt.NAMES=uf;var xr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},io=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new ee,Ki=new ee,fc=new ee,Qi=new ee,Qs=new ee,js=new ee,Qh=new ee,dc=new ee,pc=new ee,mc=new ee,gc=new Mn,_c=new Mn,xc=new Mn,yr=class i{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),Ki.subVectors(n,t),fc.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(Ki),l=Ai.dot(fc),c=Ki.dot(Ki),h=Ki.dot(fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return gc.setScalar(0),_c.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),xc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),Ki.subVectors(e,t),Ai.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ai.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),js.subVectors(r,n),dc.subVectors(e,n);let l=Qs.dot(dc),c=js.dot(dc);if(l<=0&&c<=0)return t.copy(n);pc.subVectors(e,s);let h=Qs.dot(pc),u=js.dot(pc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Qs,o);mc.subVectors(e,r);let d=Qs.dot(mc),g=js.dot(mc);if(g>=0&&d<=g)return t.copy(r);let M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(js,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Qh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Qh,a);let m=1/(p+M+f);return o=M*m,a=f*m,t.copy(n).addScaledVector(Qs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),qo.subVectors(this.max,zr),er.subVectors(e.a,zr),tr.subVectors(e.b,zr),nr.subVectors(e.c,zr),!yc(Id,er,tr,nr,qo)))return!1;cs.subVectors(tr,er),hs.subVectors(nr,tr),Cs.subVectors(er,nr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Cs.z,Cs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Cs.z,0,-Cs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Cs.y,Cs.x,0];return yc(t,er,tr,nr,qo)?(Yo.crossVectors(cs,hs),t=[Yo.x,Yo.y,Yo.z],yc(t,er,tr,nr,qo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Ei=new ee,Xo=new Mi,er=new ee,tr=new ee,nr=new ee,cs=new ee,hs=new ee,Cs=new ee,zr=new ee,qo=new ee,Yo=new ee,Is=new ee,Id=[1,0,0,0,1,0,0,0,1];function yc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bn=new ee,Zo=new pt,Pd=0,zn=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?Wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.array)}};var vr=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ld=new Mi,kr=new ee,vc=new ee,ns=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(vc)),this.expandByPoint(kr.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dd=0,yi=new Yt,Mc=new kn,ir=new ee,di=new Mi,Gr=new Mi,Ui=new ee,Jo=new ee,$o=new ee,gn=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?Mr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,di.min),$o.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jo.addVectors(di.min,Gr.min),$o.addVectors(di.max,Gr.max),di.expandByPoint(Jo),di.expandByPoint($o)):(di.expandByPoint(Gr.min),di.expandByPoint(Gr.max))}di.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ui));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ui.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),Ui.add(ir)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Z=0;Z<n.count;Z++)a[Z]=new ee,l[Z]=new ee;let h=new ee,u=new ee,f=new ee,d=new pt,g=new pt,M=new pt,p=new ee,m=new ee;function S(Z,D,re){c[Z]=c[D]=c[re]=1,h.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,re),d.fromBufferAttribute(r,Z),g.fromBufferAttribute(r,D),M.fromBufferAttribute(r,re),u.sub(h),f.sub(h),g.sub(d),M.sub(d);let de=1/(g.x*M.y-M.x*g.y);isFinite(de)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(de),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(de),a[Z].add(p),a[D].add(p),a[re].add(p),l[Z].add(m),l[D].add(m),l[re].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let Z=0,D=w.length;Z<D;++Z){let re=w[Z],de=re.start,le=re.count;for(let be=de,ze=Math.min(e.count,de+le);be<ze;be+=3)S(e.getX(be+0),e.getX(be+1),e.getX(be+2))}let T=new ee,U=new ee,E=new ee,_=new ee;function C(Z){E.fromBufferAttribute(s,Z),_.copy(E);let D=a[Z];T.copy(D),T.sub(E.multiplyScalar(E.dot(D))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),U.crossVectors(_,D);let de=U.dot(l[Z])<0?-1:1;o.setXYZW(Z,T.x,T.y,T.z,de)}for(let Z=0,D=n.count;Z<D;++Z)c[Z]&&C(Z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new ee,r=new ee,o=new ee,a=new ee,l=new ee,c=new ee,h=new ee,u=new ee;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new zn(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hh,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new ee,Sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.data.array)}},Sc=new ee,Nd=new ee,Ud=new Zt,pi=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sc.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(Sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fd=0,Vi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Ss,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fs=class extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,Vr=new ee,rr=new ee,or=new ee,ar=new pt,Hr=new pt,ff=new Yt,Ko=new ee,Wr=new ee,Qo=new ee,eu=new pt,bc=new pt,tu=new pt,Ds=class extends kn{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new so(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Sr(n,3,0,!1)),sr.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;jo(Ko.set(-.5,-.5,0),or,o,rr,s,r),jo(Wr.set(.5,-.5,0),or,o,rr,s,r),jo(Qo.set(.5,.5,0),or,o,rr,s,r),eu.set(0,0),bc.set(1,0),tu.set(1,1);let a=e.ray.intersectTriangle(Ko,Wr,Qo,!1,Vr);if(a===null&&(jo(Wr.set(-.5,.5,0),or,o,rr,s,r),bc.set(0,1),a=e.ray.intersectTriangle(Ko,Qo,Wr,!1,Vr),a===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:yr.getInterpolation(Vr,Ko,Wr,Qo,eu,bc,tu,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function jo(i,e,t,n,s,r){ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*ar.x-s*ar.y,Hr.y=s*ar.x+r*ar.y):Hr.copy(ar),i.copy(e),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(ff)}var es=new ee,Tc=new ee,ea=new ee,ta=new ee,ro=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=ta.dot(this.direction),l=-ta.dot(ea),c=ta.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let M=1/h;u*=M,f*=M,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(ea,f),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,M=t.y-o.y,p=t.z-o.z,m=n.x-o.x,S=n.y-o.y,w=n.z-o.z,T=Math.abs(l),U=Math.abs(c),E=Math.abs(h),_,C,Z,D,re,de,le,be,ze,ke,Oe,Ve;if(T>=U&&T>=E?(Z=l,de=u,ze=g,Ve=m,l>=0?(_=c,C=h,D=f,re=d,le=M,be=p,ke=S,Oe=w):(_=h,C=c,D=d,re=f,le=p,be=M,ke=w,Oe=S)):U>=E?(Z=c,de=f,ze=M,Ve=S,c>=0?(_=h,C=l,D=d,re=u,le=p,be=g,ke=w,Oe=m):(_=l,C=h,D=u,re=d,le=g,be=p,ke=m,Oe=w)):(Z=h,de=d,ze=p,Ve=w,h>=0?(_=l,C=c,D=u,re=f,le=g,be=M,ke=m,Oe=S):(_=c,C=l,D=f,re=u,le=M,be=g,ke=S,Oe=m)),Z===0)return null;let A=_/Z,B=C/Z,Y=1/Z,k=D-A*de,xe=re-B*de,N=le-A*ze,R=be-B*ze,b=ke-A*Ve,L=Oe-B*Ve,F=b*R-L*N,W=k*L-xe*b,ne=N*xe-R*k;if(s){if(F<0||W<0||ne<0)return null}else if((F<0||W<0||ne<0)&&(F>0||W>0||ne>0))return null;let ge=F+W+ne;if(ge===0)return null;let se=Y*(F*de+W*ze+ne*Ve);return(ge>0?se<0:se>0)?null:this.at(se/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nu=new Yt,Ps=new ro,na=new ns,iu=new ee,ia=new ee,sa=new ee,ra=new ee,su=new ee,ru=new ee,ou=new ee,oa=new pt,aa=new pt,la=new pt,wc=new Mn,ca=new Mn,au=new ee,ha=new ee,Ft=class extends kn{constructor(e=new gn,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ca.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(wc.fromBufferAttribute(o[c],t),a?ca.addScaledVector(wc,u):ca.addScaledVector(wc.sub(n),u))}n.add(ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(na.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(na,iu)===null||Ps.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let p=f[g],m=o[p.materialIndex],S=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let T=S,U=w;T<U;T+=3){let E=a.getX(T),_=a.getX(T+1),C=a.getX(T+2);s=ua(this,m,e,n,c,h,u,E,_,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let p=g,m=M;p<m;p+=3){let S=a.getX(p),w=a.getX(p+1),T=a.getX(p+2);s=ua(this,o,e,n,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let p=f[g],m=o[p.materialIndex],S=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let T=S,U=w;T<U;T+=3){let E=T,_=T+1,C=T+2;s=ua(this,m,e,n,c,h,u,E,_,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=g,m=M;p<m;p+=3){let S=p,w=p+1,T=p+2;s=ua(this,o,e,n,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Od(i,e,t,n,s,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ms,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ia),i.getVertexAttribute("position",l,sa),i.getVertexAttribute("position",c,ra);let h=Od(i,e,t,n,ia,sa,ra,au);if(h){let u=new ee;yr.getBarycoord(au,ia,sa,ra,u),s&&(i.getVertexAttribute("uv",a,oa),i.getVertexAttribute("uv",l,aa),i.getVertexAttribute("uv",c,la),h.uv=new pt().addScaledVector(oa,u.x).addScaledVector(aa,u.y).addScaledVector(la,u.z)),r&&(i.getVertexAttribute("uv1",a,oa),i.getVertexAttribute("uv1",l,aa),i.getVertexAttribute("uv1",c,la),h.uv1=new pt().addScaledVector(oa,u.x).addScaledVector(aa,u.y).addScaledVector(la,u.z)),o&&(i.getVertexAttribute("normal",a,su),i.getVertexAttribute("normal",l,ru),i.getVertexAttribute("normal",c,ou),h.normal=new ee().addScaledVector(su,u.x).addScaledVector(ru,u.y).addScaledVector(ou,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ee,materialIndex:0};yr.getNormal(ia,sa,ra,f.normal),h.face=f,h.barycoord=u}return h}var oo=class extends si{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dn,h=Dn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Yt,lu=new Yt,fa=[],cu=new Mi,Bd=new Yt,Xr=new Ft,qr=new ns,ri=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),cu.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),qr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),lu.multiplyMatrices(n,lr),Xr.matrixWorld=lu,Xr.raycast(e,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,ll,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ns,zd=new pt(.5,.5),da=new ee,ds=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],M=r[9],p=r[10],m=r[11],S=r[12],w=r[13],T=r[14],U=r[15];if(s[0].setComponents(c-o,d-h,m-g,U-S).normalize(),s[1].setComponents(c+o,d+h,m+g,U+S).normalize(),s[2].setComponents(c+a,d+u,m+M,U+w).normalize(),s[3].setComponents(c-a,d-u,m-M,U-w).normalize(),n)s[4].setComponents(l,f,p,T).normalize(),s[5].setComponents(c-l,d-f,m-p,U-T).normalize();else if(s[4].setComponents(c-l,d-f,m-p,U-T).normalize(),t===vi)s[5].setComponents(c+l,d+f,m+p,U+T).normalize();else if(t===pr)s[5].setComponents(l,f,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=zd.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new Yt,Oa=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var is=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new Yt,Nc=new ro,pa=new ns,ma=new ee,ps=class extends kn{constructor(e=new gn,t=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;uu.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(uu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,M=d;g<M;g++){let p=c.getX(g);ma.fromBufferAttribute(u,p),fu(ma,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,M=d;g<M;g++)ma.fromBufferAttribute(u,g),fu(ma,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fu(i,e,t,n,s,r,o){let a=Nc.distanceSqToPoint(i);if(a<t){let l=new ee;Nc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends si{constructor(e=[],t=as,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends si{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends si{constructor(e,t,n=Pi,s,r,o,a=Dn,l=Dn,c,h=ki,u=1){if(h!==ki&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends ss{constructor(e,t=Pi,n=as,s,r,o=Dn,a=Dn,l,c=ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class i extends gn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(M,p,m,S,w,T,U,E,_,C,Z){let D=T/_,re=U/C,de=T/2,le=U/2,be=E/2,ze=_+1,ke=C+1,Oe=0,Ve=0,A=new ee;for(let B=0;B<ke;B++){let Y=B*re-le;for(let k=0;k<ze;k++){let xe=k*D-de;A[M]=xe*S,A[p]=Y*w,A[m]=be,c.push(A.x,A.y,A.z),A[M]=0,A[p]=0,A[m]=E>0?1:-1,h.push(A.x,A.y,A.z),u.push(k/_),u.push(1-B/C),Oe+=1}}for(let B=0;B<C;B++)for(let Y=0;Y<_;Y++){let k=f+Y+ze*B,xe=f+Y+ze*(B+1),N=f+(Y+1)+ze*(B+1),R=f+(Y+1)+ze*B;l.push(k,xe,R),l.push(xe,N,R),Ve+=6}a.addGroup(d,Ve,Z),d+=Ve,f+=Oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ms=class i extends gn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,M=s+1,p=new ee,m=new ee;for(let S=0;S<=g;S++){let w=0,T=0,U=0,E=0;if(S<=n){let Z=S/n,D=Z*Math.PI/2;T=-h-e*Math.cos(D),U=e*Math.sin(D),E=-e*Math.cos(D),w=Z*u}else if(S<=n+r){let Z=(S-n)/r;T=-h+Z*t,U=e,E=0,w=u+Z*f}else{let Z=(S-n-r)/n,D=Z*Math.PI/2;T=h+e*Math.sin(D),U=e*Math.cos(D),E=e*Math.sin(D),w=u+f+Z*u}let _=Math.max(0,Math.min(1,w/d)),C=0;S===0?C=-.5/s:S===g&&(C=.5/s);for(let Z=0;Z<=s;Z++){let D=Z/s,re=D*Math.PI*2,de=Math.sin(re),le=Math.cos(re);m.x=-U*le,m.y=T,m.z=U*de,a.push(m.x,m.y,m.z),p.set(-U*le,E,U*de),p.normalize(),l.push(p.x,p.y,p.z),c.push(D+C,_)}if(S>0){let Z=(S-1)*M;for(let D=0;D<s;D++){let re=Z+D,de=Z+D+1,le=S*M+D,be=S*M+D+1;o.push(re,de,le),o.push(de,be,le)}}}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},rs=class i extends gn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new ee,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class i extends gn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,M=[],p=n/2,m=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function S(){let T=new ee,U=new ee,E=0,_=(t-e)/n;for(let C=0;C<=r;C++){let Z=[],D=C/r,re=D*(t-e)+e;for(let de=0;de<=s;de++){let le=de/s,be=le*l+a,ze=Math.sin(be),ke=Math.cos(be);U.x=re*ze,U.y=-D*n+p,U.z=re*ke,u.push(U.x,U.y,U.z),T.set(ze,_,ke).normalize(),f.push(T.x,T.y,T.z),d.push(le,1-D),Z.push(g++)}M.push(Z)}for(let C=0;C<s;C++)for(let Z=0;Z<r;Z++){let D=M[Z][C],re=M[Z+1][C],de=M[Z+1][C+1],le=M[Z][C+1];(e>0||Z!==0)&&(h.push(D,re,le),E+=3),(t>0||Z!==r-1)&&(h.push(re,de,le),E+=3)}c.addGroup(m,E,0),m+=E}function w(T){let U=g,E=new pt,_=new ee,C=0,Z=T===!0?e:t,D=T===!0?1:-1;for(let de=1;de<=s;de++)u.push(0,p*D,0),f.push(0,D,0),d.push(.5,.5),g++;let re=g;for(let de=0;de<=s;de++){let be=de/s*l+a,ze=Math.cos(be),ke=Math.sin(be);_.x=Z*ke,_.y=p*D,_.z=Z*ze,u.push(_.x,_.y,_.z),f.push(0,D,0),E.x=ze*.5+.5,E.y=ke*.5*D+.5,d.push(E.x,E.y),g++}for(let de=0;de<s;de++){let le=U+de,be=re+de;T===!0?h.push(be,be+1,le):h.push(be+1,be,le),C+=3}c.addGroup(m,C,T===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ns=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class i extends gn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let w=new ee,T=new ee,U=new ee;for(let E=0;E<t.length;E+=3)d(t[E+0],w),d(t[E+1],T),d(t[E+2],U),l(w,T,U,S)}function l(S,w,T,U){let E=U+1,_=[];for(let C=0;C<=E;C++){_[C]=[];let Z=S.clone().lerp(T,C/E),D=w.clone().lerp(T,C/E),re=E-C;for(let de=0;de<=re;de++)de===0&&C===E?_[C][de]=Z:_[C][de]=Z.clone().lerp(D,de/re)}for(let C=0;C<E;C++)for(let Z=0;Z<2*(E-C)-1;Z++){let D=Math.floor(Z/2);Z%2===0?(f(_[C][D+1]),f(_[C+1][D]),f(_[C][D])):(f(_[C][D+1]),f(_[C+1][D+1]),f(_[C+1][D]))}}function c(S){let w=new ee;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(S),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function h(){let S=new ee;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];let T=p(S)/2/Math.PI+.5,U=m(S)/Math.PI+.5;o.push(T,1-U)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let w=o[S+0],T=o[S+2],U=o[S+4],E=Math.max(w,T,U),_=Math.min(w,T,U);E>.9&&_<.1&&(w<.2&&(o[S+0]+=1),T<.2&&(o[S+2]+=1),U<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,w){let T=S*3;w.x=e[T+0],w.y=e[T+1],w.z=e[T+2]}function g(){let S=new ee,w=new ee,T=new ee,U=new ee,E=new pt,_=new pt,C=new pt;for(let Z=0,D=0;Z<r.length;Z+=9,D+=6){S.set(r[Z+0],r[Z+1],r[Z+2]),w.set(r[Z+3],r[Z+4],r[Z+5]),T.set(r[Z+6],r[Z+7],r[Z+8]),E.set(o[D+0],o[D+1]),_.set(o[D+2],o[D+3]),C.set(o[D+4],o[D+5]),U.copy(S).add(w).add(T).divideScalar(3);let re=p(U);M(E,D+0,S,re),M(_,D+2,w,re),M(C,D+4,T,re)}}function M(S,w,T,U){U<0&&S.x===1&&(o[w]=S.x-1),T.x===0&&T.z===0&&(o[w]=U/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ci=class i extends ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pt:new ee);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new ee,s=[],r=[],o=[],a=new ee,l=new Yt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new ee)}r[0]=new ee,o[0]=new ee;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(sn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pt){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var du=new ee,pu=new ee,Ac=new fh,Ec=new fh,Rc=new fh,os=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ee){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),c=pu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Ac.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,M,p),Ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,M,p),Rc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Rc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ac.calc(l),Ec.calc(l),Rc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function kd(i,e){let t=1-i;return t*t*e}function Gd(i,e){return 2*(1-i)*i*e}function Vd(i,e){return i*i*e}function Zr(i,e,t,n){return kd(i,e)+Gd(i,t)+Vd(i,n)}function Hd(i,e){let t=1-i;return t*t*t*e}function Wd(i,e){let t=1-i;return 3*t*t*i*e}function Xd(i,e){return 3*(1-i)*i*i*e}function qd(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return Hd(i,e)+Wd(i,t)+Xd(i,n)+qd(i,s)}var uo=class extends gi{constructor(e=new pt,t=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pt){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends gi{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y),Jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends gi{constructor(e=new pt,t=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends gi{constructor(e=new ee,t=new ee){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends gi{constructor(e=new pt,t=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pt){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends gi{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y),Zr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pt){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,l.x,c.x,h.x,u.x),mu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pt().fromArray(s))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:os,CubicBezierCurve:uo,CubicBezierCurve3:za,EllipseCurve:wr,LineCurve:fo,LineCurve3:ka,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),Va=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_o=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new pt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new pt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new po(this.currentPoint.clone(),new pt(e,t),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new uo(this.currentPoint.clone(),new pt(e,t),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new wr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gs=class extends _o{constructor(e){super(e),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _o().fromJSON(s))}return this}};function Yd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=df(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Qd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xo(r,o,t,a,l,c,0),o}function df(i,e,t,n,s){let r;if(s===cp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=gu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gu(o/n|0,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(vo(r),r=r.next),r}function Us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||Ln(t.prev,t,t.next)===0)){if(vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ip(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jd(i,n,s,r):Zd(i)){e.push(l.i,i.i,c.i),vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$d(Us(i),e),xo(i,e,t,n,s,r,2)):o===2&&Kd(i,e,t,n,s,r):xo(Us(i),e,t,n,s,r,1);break}}}function Zd(i){let e=i.prev,t=i,n=i.next;if(Ln(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Yr(s,a,r,l,o,c,g.x,g.y)&&Ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),M=Math.max(a,l,c),p=Math.max(h,u,f),m=Uc(d,g,e,t,n),S=Uc(M,p,e,t,n),w=i.prevZ,T=i.nextZ;for(;w&&w.z>=m&&T&&T.z<=S;){if(w.x>=d&&w.x<=M&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Yr(a,h,l,u,c,f,w.x,w.y)&&Ln(w.prev,w,w.next)>=0||(w=w.prevZ,T.x>=d&&T.x<=M&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Yr(a,h,l,u,c,f,T.x,T.y)&&Ln(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=M&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Yr(a,h,l,u,c,f,w.x,w.y)&&Ln(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;T&&T.z<=S;){if(T.x>=d&&T.x<=M&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Yr(a,h,l,u,c,f,T.x,T.y)&&Ln(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function $d(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ar(n,s)&&mf(n,t,t.next,s)&&yo(n,s)&&yo(s,n)&&(e.push(n.i,t.i,s.i),vo(t),vo(t.next),t=i=s),t=t.next}while(t!==i);return Us(t)}function Kd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&op(o,a)){let l=gf(o,a);o=Us(o,o.next),l=Us(l,l.next),xo(o,e,t,n,s,r,0),xo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=df(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rp(c))}s.sort(jd);for(let r=0;r<s.length;r++)t=ep(s[r],t);return t}function jd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ep(i,e){let t=tp(i,e);if(!t)return e;let n=gf(t,i);return Us(n,n.next),Us(t,t.next)}function tp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);yo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&np(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function np(i,e){return Ln(i.prev,i,e.prev)<0&&Ln(e.next,i,i.next)<0}function ip(i,e,t,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sp(s)}function sp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&pf(i,e,t,n,s,r,o,a)}function op(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ap(i,e)&&(yo(i,e)&&yo(e,i)&&lp(i,e)&&(Ln(i.prev,i,e.prev)||Ln(i,e.prev,e))||Ar(i,e)&&Ln(i.prev,i,i.next)>0&&Ln(e.prev,e,e.next)>0)}function Ln(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function mf(i,e,t,n){let s=_a(Ln(i,e,t)),r=_a(Ln(i,e,n)),o=_a(Ln(t,n,i)),a=_a(Ln(t,n,e));return!!(s!==r&&o!==a||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||o===0&&ga(t,i,n)||a===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function ap(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yo(i,e){return Ln(i.prev,i,i.next)<0?Ln(i,e,i.next)>=0&&Ln(i,i.prev,e)>=0:Ln(i,e,i.prev)<0||Ln(i,i.next,e)<0}function lp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gf(i,e){let t=Fc(i.i,i.x,i.y),n=Fc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gu(i,e,t,n){let s=Fc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oc=class{static triangulate(e,t,n=2){return Yd(e,t,n)}},zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_u(e),xu(n,e);let o=e.length;t.forEach(_u);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xu(n,t[l]);let a=Oc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _u(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Mo=class i extends gn{constructor(e=new gs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:hp,w,T=!1,U,E,_,C;if(m){w=m.getSpacedPoints(h),T=!0,f=!1;let oe=m.isCatmullRomCurve3?m.closed:!1;U=m.computeFrenetFrames(h,oe),E=new ee,_=new ee,C=new ee}f||(p=0,d=0,g=0,M=0);let Z=a.extractPoints(c),D=Z.shape,re=Z.holes;!zi.isClockWise(D)&&(D=D.reverse());for(let oe=0,fe=re.length;oe<fe;oe++){let Q=re[oe];zi.isClockWise(Q)&&(re[oe]=Q.reverse())}function le(oe){let Q=10000000000000001e-36,Re=oe[0];for(let Me=1;Me<=oe.length;Me++){let Ye=Me%oe.length,Ge=oe[Ye],ft=Ge.x-Re.x,te=Ge.y-Re.y,ce=ft*ft+te*te,P=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Re.x),Math.abs(Re.y)),Ie=Q*P*P;if(ce<=Ie){oe.splice(Ye,1),Me--;continue}Re=Ge}}le(D),re.forEach(le);let be=re.length,ze=D;for(let oe=0;oe<be;oe++){let fe=re[oe];D=D.concat(fe)}function ke(oe,fe,Q){return fe||Ht("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(fe,Q)}let Oe=D.length;function Ve(oe,fe,Q){let Re,Me,Ye,Ge=oe.x-fe.x,ft=oe.y-fe.y,te=Q.x-oe.x,ce=Q.y-oe.y,P=Ge*Ge+ft*ft,Ie=Ge*ce-ft*te;if(Math.abs(Ie)>Number.EPSILON){let ye=Math.sqrt(P),Le=Math.sqrt(te*te+ce*ce),ae=fe.x-ft/ye,_e=fe.y+Ge/ye,We=Q.x-ce/Le,$e=Q.y+te/Le,I=((We-ae)*ce-($e-_e)*te)/(Ge*ce-ft*te);Re=ae+Ge*I-oe.x,Me=_e+ft*I-oe.y;let v=Re*Re+Me*Me;if(v<=2)return new pt(Re,Me);Ye=Math.sqrt(v/2)}else{let ye=!1;Ge>Number.EPSILON?te>Number.EPSILON&&(ye=!0):Ge<-Number.EPSILON?te<-Number.EPSILON&&(ye=!0):Math.sign(ft)===Math.sign(ce)&&(ye=!0),ye?(Re=-ft,Me=Ge,Ye=Math.sqrt(P)):(Re=Ge,Me=ft,Ye=Math.sqrt(P/2))}return new pt(Re/Ye,Me/Ye)}let A=[];for(let oe=0,fe=ze.length,Q=fe-1,Re=oe+1;oe<fe;oe++,Q++,Re++)Q===fe&&(Q=0),Re===fe&&(Re=0),A[oe]=Ve(ze[oe],ze[Q],ze[Re]);let B=[],Y,k=A.concat();for(let oe=0,fe=be;oe<fe;oe++){let Q=re[oe];Y=[];for(let Re=0,Me=Q.length,Ye=Me-1,Ge=Re+1;Re<Me;Re++,Ye++,Ge++)Ye===Me&&(Ye=0),Ge===Me&&(Ge=0),Y[Re]=Ve(Q[Re],Q[Ye],Q[Ge]);B.push(Y),k=k.concat(Y)}let xe;if(p===0)xe=zi.triangulateShape(ze,re);else{let oe=[],fe=[];for(let Q=0;Q<p;Q++){let Re=Q/p,Me=d*Math.cos(Re*Math.PI/2),Ye=g*Math.sin(Re*Math.PI/2)+M;for(let Ge=0,ft=ze.length;Ge<ft;Ge++){let te=ke(ze[Ge],A[Ge],Ye);W(te.x,te.y,-Me),Re===0&&oe.push(te)}for(let Ge=0,ft=be;Ge<ft;Ge++){let te=re[Ge];Y=B[Ge];let ce=[];for(let P=0,Ie=te.length;P<Ie;P++){let ye=ke(te[P],Y[P],Ye);W(ye.x,ye.y,-Me),Re===0&&ce.push(ye)}Re===0&&fe.push(ce)}}xe=zi.triangulateShape(oe,fe)}let N=xe.length,R=g+M;for(let oe=0;oe<Oe;oe++){let fe=f?ke(D[oe],k[oe],R):D[oe];T?(_.copy(U.normals[0]).multiplyScalar(fe.x),E.copy(U.binormals[0]).multiplyScalar(fe.y),C.copy(w[0]).add(_).add(E),W(C.x,C.y,C.z)):W(fe.x,fe.y,0)}for(let oe=1;oe<=h;oe++)for(let fe=0;fe<Oe;fe++){let Q=f?ke(D[fe],k[fe],R):D[fe];T?(_.copy(U.normals[oe]).multiplyScalar(Q.x),E.copy(U.binormals[oe]).multiplyScalar(Q.y),C.copy(w[oe]).add(_).add(E),W(C.x,C.y,C.z)):W(Q.x,Q.y,u/h*oe)}for(let oe=p-1;oe>=0;oe--){let fe=oe/p,Q=d*Math.cos(fe*Math.PI/2),Re=g*Math.sin(fe*Math.PI/2)+M;for(let Me=0,Ye=ze.length;Me<Ye;Me++){let Ge=ke(ze[Me],A[Me],Re);W(Ge.x,Ge.y,u+Q)}for(let Me=0,Ye=re.length;Me<Ye;Me++){let Ge=re[Me];Y=B[Me];for(let ft=0,te=Ge.length;ft<te;ft++){let ce=ke(Ge[ft],Y[ft],Re);T?W(ce.x,ce.y+w[h-1].y,w[h-1].x+Q):W(ce.x,ce.y,u+Q)}}}b(),L();function b(){let oe=s.length/3;if(f){let fe=0,Q=Oe*fe;for(let Re=0;Re<N;Re++){let Me=xe[Re];ne(Me[2]+Q,Me[1]+Q,Me[0]+Q)}fe=h+p*2,Q=Oe*fe;for(let Re=0;Re<N;Re++){let Me=xe[Re];ne(Me[0]+Q,Me[1]+Q,Me[2]+Q)}}else{for(let fe=0;fe<N;fe++){let Q=xe[fe];ne(Q[2],Q[1],Q[0])}for(let fe=0;fe<N;fe++){let Q=xe[fe];ne(Q[0]+Oe*h,Q[1]+Oe*h,Q[2]+Oe*h)}}n.addGroup(oe,s.length/3-oe,0)}function L(){let oe=s.length/3,fe=0;F(ze,fe),fe+=ze.length;for(let Q=0,Re=re.length;Q<Re;Q++){let Me=re[Q];F(Me,fe),fe+=Me.length}n.addGroup(oe,s.length/3-oe,1)}function F(oe,fe){let Q=oe.length;for(;--Q>=0;){let Re=Q,Me=Q-1;Me<0&&(Me=oe.length-1);for(let Ye=0,Ge=h+p*2;Ye<Ge;Ye++){let ft=Oe*Ye,te=Oe*(Ye+1),ce=fe+Re+ft,P=fe+Me+ft,Ie=fe+Me+te,ye=fe+Re+te;ge(ce,P,Ie,ye)}}}function W(oe,fe,Q){l.push(oe),l.push(fe),l.push(Q)}function ne(oe,fe,Q){se(oe),se(fe),se(Q);let Re=s.length/3,Me=S.generateTopUV(n,s,Re-3,Re-2,Re-1);Te(Me[0]),Te(Me[1]),Te(Me[2])}function ge(oe,fe,Q,Re){se(oe),se(fe),se(Re),se(fe),se(Q),se(Re);let Me=s.length/3,Ye=S.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Te(Ye[0]),Te(Ye[1]),Te(Ye[3]),Te(Ye[1]),Te(Ye[2]),Te(Ye[3])}function se(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function Te(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return up(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ga[s.type]().fromJSON(s)),new i(n,e.options)}},hp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],M=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(f,1-g),new pt(M,1-m)]:[new pt(a,1-l),new pt(h,1-u),new pt(d,1-g),new pt(p,1-m)]}};function up(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class i extends ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},So=class i extends gn{constructor(e=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=sn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new ee,f=new pt,d=new ee,g=new ee,M=new ee,p=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-p,d.z=m*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(g)}for(let S=0;S<=t;S++){let w=n+S*h*s,T=Math.sin(w),U=Math.cos(w);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*T,u.y=e[E].y,u.z=e[E].x*U,o.push(u.x,u.y,u.z),f.x=S/t,f.y=E/(e.length-1),a.push(f.x,f.y);let _=l[3*E+0]*T,C=l[3*E+1],Z=l[3*E+0]*U;c.push(_,C,Z)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){let T=w+S*e.length,U=T,E=T+e.length,_=T+e.length+1,C=T+1;r.push(U,E,C),r.push(_,C,E)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Sn=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],M=[],p=[];for(let m=0;m<h;m++){let S=m*f-o;for(let w=0;w<c;w++){let T=w*u-r;g.push(T,-S,0),M.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let w=S+c*m,T=S+c*(m+1),U=S+1+c*(m+1),E=S+1+c*m;d.push(w,T,E),d.push(T,U,E)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(M,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bo=class i extends gn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new ee,g=new pt;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let M=0;M<s;M++){let p=M*(n+1);for(let m=0;m<n;m++){let S=m+p,w=S,T=S+n+1,U=S+n+2,E=S+1;a.push(w,T,E),a.push(T,U,E)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},To=class i extends gn{constructor(e=new gs([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;zi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let S=g[p];zi.isClockWise(S)===!0&&(g[p]=S.reverse())}let M=zi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let S=g[p];d=d.concat(S)}for(let p=0,m=d.length;p<m;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=M.length;p<m;p++){let S=M[p],w=S[0]+u,T=S[1]+u,U=S[2]+u;n.push(w,T,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return fp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function fp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var yn=class i extends gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new ee,f=new ee,d=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){let S=[],w=m/n,T=o+w*a,U=e*Math.cos(T),E=Math.sqrt(e*e-U*U),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let Z=C/t,D=s+Z*r;u.x=-E*Math.cos(D),u.y=U,u.z=E*Math.sin(D),g.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),p.push(Z+_,1-w),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let w=h[m][S+1],T=h[m][S],U=h[m+1][S],E=h[m+1][S+1];(m!==0||o>0)&&d.push(w,T,E),(m!==n-1||l<Math.PI)&&d.push(T,U,E)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(M,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fs=class i extends gn{constructor(e=new mo(new ee(-1,-1,0),new ee(-1,1,0),new ee(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new ee,l=new ee,c=new pt,h=new ee,u=[],f=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function M(){for(let w=0;w<t;w++)p(w);p(r===!1?t:0),S(),m()}function p(w){h=e.getPointAt(w/t,h);let T=o.normals[w],U=o.binormals[w];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,C=Math.sin(_),Z=-Math.cos(_);l.x=Z*T.x+C*U.x,l.y=Z*T.y+C*U.y,l.z=Z*T.z+C*U.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=t;w++)for(let T=1;T<=s;T++){let U=(s+1)*(w-1)+(T-1),E=(s+1)*w+(T-1),_=(s+1)*w+T,C=(s+1)*(w-1)+T;g.push(U,E,C),g.push(E,_,C)}}function S(){for(let w=0;w<=t;w++)for(let T=0;T<=s;T++)c.x=w/t,c.y=T/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:an.workingColorSpace}var _f={clone:Vs,merge:Jn},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wa=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,a=2*t-n;break;case Dc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:o=e,l=2*n-t;break;case Dc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),M=g*g,p=M*g,m=-f*p+2*f*M-f*g,S=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*g+1,w=(-1-d)*p+(1.5+d)*M+.5*g,T=d*p-d*M;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+S*o[c+U]+w*o[l+U]+T*o[u+U];return r}},Ya=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Za=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends xs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),M=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let M=o[c+g],p=o[l+g],m=d*f+g*2,S=u[m],w=u[m+1],T=e*f+g*2,U=h[T],E=h[T+1],_=_p(n,t,S,U,s);r[g]=xf(_,M,w,E,p)}return r}};function xf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _p(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=xf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case Ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Mu(this.settings.inTangents,e),Mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[f+g]||M!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=La;var ys=class extends _i{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=$r;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var Ka=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends _i{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=$r;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="vector";var el=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new el,tl=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Er=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cc=new Yt,Su=new ee,bu=new ee,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ya=new ee,va=new qn,Fi=new ee,Eo=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,va,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,va,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ya,va,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,va,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new ee,Tu=new pt,wu=new pt,ni=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,wu),t.subVectors(wu,Tu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ro=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends nl{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hr=-90,ur=1,Rr=class extends kn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new ni(hr,ur,e,t);r.layers=this.layers,this.add(r);let o=new ni(hr,ur,e,t);o.layers=this.layers,this.add(o);let a=new ni(hr,ur,e,t);a.layers=this.layers,this.add(a);let l=new ni(hr,ur,e,t);l.layers=this.layers,this.add(l);let c=new ni(hr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},il=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",xp=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",yp="[^"+ph.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",mh),Mp=/(WCOD+)?/.source.replace("WCOD",yp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Tp=new RegExp("^"+vp+Mp+Sp+bp+"$"),wp=["material","materials","bones","map"],Ma=["__proto__","constructor","prototype"],zc=class{constructor(e,t,n){let s=n||wn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ma.includes(n)||Ma.includes(t.objectIndex)||Ma.includes(s)||Ma.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=zc;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var kc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gh(i,e,t,n){let s=Ap(n);switch(t){case rh:return i*e;case ll:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case oh:return i*e*3/s.components*s.byteLength;case Di:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case _l:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case Oo:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ap(i){switch(i){case ci:case th:return{byteLength:1,components:1};case Ir:case nh:case Li:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case Pi:case rl:case oi:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lp(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let M=f[d],p=f[g];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,M=f.length;g<M;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Im=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:Dp,alphahash_pars_fragment:Np,alphamap_fragment:Up,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:kp,batching_pars_vertex:Gp,batching_vertex:Vp,begin_vertex:Hp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:Qp,color_pars_fragment:jp,color_pars_vertex:em,color_vertex:tm,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Tm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:_m,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:vm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Em,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Im,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:km,map_particle_fragment:Gm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:_0,skinbase_vertex:x0,skinning_pars_vertex:y0,skinning_vertex:v0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:b0,tonemapping_fragment:T0,tonemapping_pars_fragment:w0,transmission_fragment:A0,transmission_pars_fragment:E0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:I0,worldpos_vertex:P0,background_vert:L0,background_frag:D0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:z0,distance_vert:k0,distance_frag:G0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:$0,meshmatcap_frag:K0,meshnormal_vert:Q0,meshnormal_frag:j0,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},Go=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Bs});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===ks&&(t.minFilter=ii),new Rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Ft(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===as||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,e,t){return new Go(i,{minFilter:ks,generateMipmaps:e,type:Li,colorSpace:Kr,depthBuffer:t})}function Lr(i,e,t){return new Si({name:i,uniforms:e,vertexShader:tn.cube_vert,fragmentShader:t,side:bn,blending:Bs,depthTest:!1,depthWrite:!1})}function vf(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mf(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fg=256,Sf=256,dg=512,yh=class{constructor(e){this._cubeMapGenerator=new Yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Hl(6/r),16),fg),a=Math.min(2*o,Sf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zl(o,!1,!1),n.texture.minFilter=ii);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===as||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hl(s),Sf),dg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pg(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},qi={basic:{uniforms:Jn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:Jn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:Jn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:Jn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:Jn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:Jn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:Jn([Rt.points,Rt.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:Jn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:Jn([Rt.common,Rt.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:Jn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:Jn([Rt.sprite,Rt.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distance:{uniforms:Jn([Rt.common,Rt.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distance_vert,fragmentShader:tn.distance_frag},shadow:{uniforms:Jn([Rt.lights,Rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};qi.physical={uniforms:Jn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};var Xl={r:0,b:0,g:0},mg=new Yt,Vf=new Zt;Vf.set(-1,0,0,0,1,0,0,0,1);function gg(i,e,t,n,s,r){let o=new zt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function M(U){let E=U.isScene===!0?U.background:null;if(E&&E.isTexture){let _=E.mapping;(_===as||_===bs||_===Po||_===Lo)&&U.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(U):E=e.get(E)}return E}function p(U){let E=U.background,_=d.get(U);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(U,_));let C=U.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==C){let Z=E.image;if(!(Z&&(E.isCubeTexture===!0?Z.length===6&&Z.includes(void 0)===!1:Z.height>0)))return null;g===null&&(g=new yh(i)),_.renderTarget=g.fromTexture(E,C,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=C}return _.renderTarget.texture}function m(U){let E=!1,_=M(U);_===null?w(o,a):_&&_.isColor&&(w(_,1),E=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(U,E){let _=M(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ft(new cn(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Vs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,Z,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=an.getTransfer(_.colorSpace)!==mn,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),U.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ft(new Sn(2,2),new Si({name:"BackgroundMaterial",uniforms:Vs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=an.getTransfer(_.colorSpace)!==mn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function w(U,E){U.getRGB(Xl,dh(i)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,E,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(U,E=1){o.set(U),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(U){a=U,w(o,a)},render:m,addToRenderList:S,dispose:T}}function _g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(re,de,le,be,ze){let ke=!1,Oe=u(re,be,le,de);r!==Oe&&(r=Oe,c(r.object)),ke=d(re,be,le,ze),ke&&g(re,be,le,ze),ze!==null&&e.update(ze,i.ELEMENT_ARRAY_BUFFER),(ke||o)&&(o=!1,T(re,de,le,be),ze!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ze).buffer))}function l(){return i.createVertexArray()}function c(re){return i.bindVertexArray(re)}function h(re){return i.deleteVertexArray(re)}function u(re,de,le,be){let ze=be.wireframe===!0,ke=n[de.id];ke===void 0&&(ke={},n[de.id]=ke);let Oe=re.isInstancedMesh===!0?re.id:0,Ve=ke[Oe];Ve===void 0&&(Ve={},ke[Oe]=Ve);let A=Ve[le.id];A===void 0&&(A={},Ve[le.id]=A);let B=A[ze];return B===void 0&&(B=f(l()),A[ze]=B),B}function f(re){let de=[],le=[],be=[];for(let ze=0;ze<t;ze++)de[ze]=0,le[ze]=0,be[ze]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:de,enabledAttributes:le,attributeDivisors:be,object:re,attributes:{},index:null}}function d(re,de,le,be){let ze=r.attributes,ke=de.attributes,Oe=0,Ve=le.getAttributes();for(let A in Ve)if(Ve[A].location>=0){let Y=ze[A],k=ke[A];if(k===void 0&&(A==="instanceMatrix"&&re.instanceMatrix&&(k=re.instanceMatrix),A==="instanceColor"&&re.instanceColor&&(k=re.instanceColor)),Y===void 0||Y.attribute!==k||k&&Y.data!==k.data)return!0;Oe++}return r.attributesNum!==Oe||r.index!==be}function g(re,de,le,be){let ze={},ke=de.attributes,Oe=0,Ve=le.getAttributes();for(let A in Ve)if(Ve[A].location>=0){let Y=ke[A];Y===void 0&&(A==="instanceMatrix"&&re.instanceMatrix&&(Y=re.instanceMatrix),A==="instanceColor"&&re.instanceColor&&(Y=re.instanceColor));let k={};k.attribute=Y,Y&&Y.data&&(k.data=Y.data),ze[A]=k,Oe++}r.attributes=ze,r.attributesNum=Oe,r.index=be}function M(){let re=r.newAttributes;for(let de=0,le=re.length;de<le;de++)re[de]=0}function p(re){m(re,0)}function m(re,de){let le=r.newAttributes,be=r.enabledAttributes,ze=r.attributeDivisors;le[re]=1,be[re]===0&&(i.enableVertexAttribArray(re),be[re]=1),ze[re]!==de&&(i.vertexAttribDivisor(re,de),ze[re]=de)}function S(){let re=r.newAttributes,de=r.enabledAttributes;for(let le=0,be=de.length;le<be;le++)de[le]!==re[le]&&(i.disableVertexAttribArray(le),de[le]=0)}function w(re,de,le,be,ze,ke,Oe){Oe===!0?i.vertexAttribIPointer(re,de,le,ze,ke):i.vertexAttribPointer(re,de,le,be,ze,ke)}function T(re,de,le,be){M();let ze=be.attributes,ke=le.getAttributes(),Oe=de.defaultAttributeValues;for(let Ve in ke){let A=ke[Ve];if(A.location>=0){let B=ze[Ve];if(B===void 0&&(Ve==="instanceMatrix"&&re.instanceMatrix&&(B=re.instanceMatrix),Ve==="instanceColor"&&re.instanceColor&&(B=re.instanceColor)),B!==void 0){let Y=B.normalized,k=B.itemSize,xe=e.get(B);if(xe===void 0)continue;let N=xe.buffer,R=xe.type,b=xe.bytesPerElement,L=R===i.INT||R===i.UNSIGNED_INT||B.gpuType===rl;if(B.isInterleavedBufferAttribute){let F=B.data,W=F.isInterleavedBuffer===!0?F.stride:F.itemSize,ne=B.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let ge=0;ge<A.locationSize;ge++)m(A.location+ge,F.meshPerAttribute);re.isInstancedMesh!==!0&&be._maxInstanceCount===void 0&&(be._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ge=0;ge<A.locationSize;ge++)p(A.location+ge);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ge=0;ge<A.locationSize;ge++)w(A.location+ge,k/A.locationSize,R,Y,W*b,(ne+k/A.locationSize*ge)*b,L)}else{if(B.isInstancedBufferAttribute){for(let F=0;F<A.locationSize;F++)m(A.location+F,B.meshPerAttribute);re.isInstancedMesh!==!0&&be._maxInstanceCount===void 0&&(be._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let F=0;F<A.locationSize;F++)p(A.location+F);i.bindBuffer(i.ARRAY_BUFFER,N);for(let F=0;F<A.locationSize;F++)w(A.location+F,k/A.locationSize,R,Y,k*b,k/A.locationSize*F*b,L)}}else if(Oe!==void 0){let Y=Oe[Ve];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(A.location,Y);break;case 3:i.vertexAttrib3fv(A.location,Y);break;case 4:i.vertexAttrib4fv(A.location,Y);break;default:i.vertexAttrib1fv(A.location,Y)}}}}S()}function U(){Z();for(let re in n){let de=n[re];for(let le in de){let be=de[le];for(let ze in be){let ke=be[ze];for(let Oe in ke)h(ke[Oe].object),delete ke[Oe];delete be[ze]}}delete n[re]}}function E(re){if(n[re.id]===void 0)return;let de=n[re.id];for(let le in de){let be=de[le];for(let ze in be){let ke=be[ze];for(let Oe in ke)h(ke[Oe].object),delete ke[Oe];delete be[ze]}}delete n[re.id]}function _(re){for(let de in n){let le=n[de];for(let be in le){let ze=le[be];if(ze[re.id]===void 0)continue;let ke=ze[re.id];for(let Oe in ke)h(ke[Oe].object),delete ke[Oe];delete ze[re.id]}}}function C(re){for(let de in n){let le=n[de],be=re.isInstancedMesh===!0?re.id:0,ze=le[be];if(ze!==void 0){for(let ke in ze){let Oe=ze[ke];for(let Ve in Oe)h(Oe[Ve].object),delete Oe[Ve];delete ze[ke]}delete le[be],Object.keys(le).length===0&&delete n[de]}}}function Z(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Z,resetDefaultState:D,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfObject:C,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function xg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Di&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let C=_===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ci&&_!==oi&&!C&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:T,maxSamples:U,samples:E}}function vg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new pi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,w=S*4,T=m.clippingState||null;l.value=T,T=h(g,f,w,d);for(let U=0;U!==w;++U)T[U]=t[U];m.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let m=d+M*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,T=d;w!==M;++w,T+=4)o.copy(u[w]).applyMatrix4(S,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var bf=256,Mg=3,Sg=20,Hf=256,Wf=16,bg=3,Tg=new ee,wg=new zt,Jl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(wg));let p=new Rr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,Hl(e))}_fromTexture(e,t){e.mapping===as||e.mapping===bs?this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zl(e,!1,!1),n=Math.log2(e)-Mg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Eg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ag(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function Eg(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function Rg(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function Cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Po||d===Lo)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let M=new Go(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Po||d===Lo,M=d===as||d===bs;if(g||M){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Jl(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let S=f.image;return g&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Jl(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Po?f.mapping=as:d===Lo&&(f.mapping=bs),f}function l(f){let d=0,g=6;for(let M=0;M<g;M++)f[M]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bi("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function u(g){let M=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let S=M!==null?M.count:p.count-1,w=p.count>=65535?Mr:vr,T=new w(Math.ceil(S/3)*6,1),U=T.array;if(M!==null){let _=M.array;m=M.version;for(let C=0,Z=0;C<S;C+=3){let D=_[C+0],re=_[C+1],de=_[C+2];U[Z++]=D,U[Z++]=re,U[Z++]=re,U[Z++]=de,U[Z++]=de,U[Z++]=D}}else{m=p.version;for(let _=0,C=0;_<S;_+=3){let Z=_+0,D=_+1,re=_+2;U[C++]=Z,U[C++]=D,U[C++]=D,U[C++]=re,U[C++]=re,U[C++]=Z}}T.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,T)}function f(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Lg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let p=0;p<d;p++)M+=f[p];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,e,t){let n=new WeakMap,s=new Mn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let Z=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",Z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),M===!0&&(w=3);let T=a.attributes.position.count*w,U=1;T>e.maxTextureSize&&(U=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let E=new Float32Array(T*U*4*u),_=new to(E,T,U,u);_.type=oi,_.needsUpdate=!0;let C=w*4;for(let D=0;D<u;D++){let re=p[D],de=m[D],le=S[D],be=T*U*4*D;for(let ze=0;ze<re.count;ze++){let ke=ze*C;d===!0&&(s.fromBufferAttribute(re,ze),E[be+ke+0]=s.x,E[be+ke+1]=s.y,E[be+ke+2]=s.z,E[be+ke+3]=0),g===!0&&(s.fromBufferAttribute(de,ze),E[be+ke+4]=s.x,E[be+ke+5]=s.y,E[be+ke+6]=s.z,E[be+ke+7]=0),M===!0&&(s.fromBufferAttribute(le,ze),E[be+ke+8]=s.x,E[be+ke+9]=s.y,E[be+ke+10]=s.z,E[be+ke+11]=le.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new pt(T,U)},n.set(a,f),a.addEventListener("dispose",Z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ug(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Fg={[Yc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Kc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function Og(i,e,t,n,s,r){let o=new mi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ft(h,u),d=new Ro(-1,1,1,-1,0,1),g=null,M=null,p=!1,m,S=null,w=[],T=!1,U=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let C=0;C<w.length;C++){let Z=w[C];Z.setSize&&Z.setSize(E,_)}},this.setEffects=function(E){w=E,T=w.length>0&&w[0].isRenderPass===!0;let _=o.width,C=o.height;w.length>0&&a===null&&(a=new mi(_,C,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new mi(_,C,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let Z=s===!0&&w.some(D=>D.needsDepthTexture===!0);Z!==(o.depthTexture!==null)&&(Z===!0&&c===null&&(c=new ss(_,C),r===!0&&(c.format=Wi,c.type=Gs)),o.dispose(),o.depthTexture=Z?c:null,o.resolveDepthBuffer=Z,o.storeMultisampledDepthBuffer=Z);for(let D=0;D<w.length;D++){let re=w[D];re.setSize&&re.setSize(_,C),Z&&re.needsDepthTexture===!0&&re.setDepthTexture&&re.setDepthTexture(c)}},this.begin=function(E,_){if(p||E.toneMapping===Hi&&w.length===0)return!1;if(S=_,_!==null){let C=_.width,Z=_.height;(o.width!==C||o.height!==Z)&&this.setSize(C,Z)}return T===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Hi,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=m,p=!0;let _=performance.now(),C=(_-U)/1e3;U=_;let Z=o,D=a;for(let re=0;re<w.length;re++){let de=w[re];de.enabled!==!1&&(de.render(E,D,Z,C),de.needsSwap!==!1&&(Z=D,D=D===a?l:a))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,u.defines={},an.getTransfer(g)===mn&&(u.defines.SRGB_TRANSFER="");let re=Fg[M];re&&(u.defines[re]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=Z.texture,E.setRenderTarget(S),E.render(f,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xf=new si,qf=new ss(1,1),Yf=new lo(1),Zf=new to,Jf=new Fa,$f=new ao,Tf=[],wf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Rf=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=wf[e];t===void 0&&(t=new Int32Array(e),wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2fv(this.addr,e),Vn(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;i.uniform3fv(this.addr,e),Vn(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4fv(this.addr,e),Vn(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Vn(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),Vn(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),Vn(t,n)}}function Xg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2iv(this.addr,e),Vn(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;i.uniform3iv(this.addr,e),Vn(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4iv(this.addr,e),Vn(t,e)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2uiv(this.addr,e),Vn(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;i.uniform3uiv(this.addr,e),Vn(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4uiv(this.addr,e),Vn(t,e)}}function Ql(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(qf):r=Xf,t.setTexture2D(e||r,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jf,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(Yf):r=$f,t.setTextureCube(e||r,s)}function n1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zf,s)}function i1(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Gg;case 35674:return Vg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(i,e){i.uniform1fv(this.addr,e)}function r1(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function o1(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function a1(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function l1(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c1(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h1(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u1(i,e){i.uniform1iv(this.addr,e)}function f1(i,e){i.uniform2iv(this.addr,e)}function d1(i,e){i.uniform3iv(this.addr,e)}function p1(i,e){i.uniform4iv(this.addr,e)}function m1(i,e){i.uniform1uiv(this.addr,e)}function g1(i,e){i.uniform2uiv(this.addr,e)}function _1(i,e){i.uniform3uiv(this.addr,e)}function x1(i,e){i.uniform4uiv(this.addr,e)}function y1(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ql(qf):o=Xf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function v1(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jf,r[o])}function M1(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ql(Yf):o=$f;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function S1(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zf,r[o])}function b1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return _1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i1(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b1(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Cf(i,e){i.seq.push(e),i.map[e.id]=e}function T1(i,e,t){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),o=_h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cf(t,c===void 0?new vh(a,i,e):new Mh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Sh(a),Cf(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);T1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function If(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w1=37297,A1=0;function E1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pf=new Zt;function R1(i){an._getMatrix(Pf,an.workingColorSpace,i);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(an.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case mn:return[e,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+E1(i.getShaderSource(e),a)}else return r}function C1(i,e){let t=R1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I1={[Yc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[Io]:"ACESFilmic",[Kc]:"AgX",[Qc]:"Neutral",[$c]:"Custom"};function P1(i,e){let t=I1[e];return t===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new ee;function L1(){an.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function N1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function Df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(F1,O1)}function O1(i,e){let t=tn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(B1,z1)}function z1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var k1={[Co]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function G1(i){return k1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V1={[bs]:"ENVMAP_MODE_REFRACTION"};function H1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W1={[qc]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function X1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=G1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H1(t),u=X1(t),f=D1(t),d=N1(r),g=s.createProgram(),M,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(M=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?tn.tonemapping_pars_fragment:"",t.toneMapping!==Hi?P1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,C1("linearToOutputTexel",t.outputColorSpace),L1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=bh(o),o=Df(o,t),o=Nf(o,t),a=bh(a),a=Df(a,t),a=Nf(a,t),o=Uf(o),a=Uf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+M+o,w=m+p+a,T=If(s,s.VERTEX_SHADER,S),U=If(s,s.FRAGMENT_SHADER,w);s.attachShader(g,T),s.attachShader(g,U),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(D){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(g)||"",de=s.getShaderInfoLog(T)||"",le=s.getShaderInfoLog(U)||"",be=re.trim(),ze=de.trim(),ke=le.trim(),Oe=!0,Ve=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,U);else{let A=Lf(s,T,"vertex"),B=Lf(s,U,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+be+`
`+A+`
`+B)}else be!==""?Xt("WebGLProgram: Program Info Log:",be):(ze===""||ke==="")&&(Ve=!1);Ve&&(D.diagnostics={runnable:Oe,programLog:be,vertexShader:{log:ze,prefix:M},fragmentShader:{log:ke,prefix:p}})}s.deleteShader(T),s.deleteShader(U),_=new Pr(s,g),C=U1(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(g,w1)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=U,this}var Y1=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}};function Z1(i){return i===Ts||i===Oo||i===Bo}function J1(i,e,t,n,s,r){let o=new no,a=new Th,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,C,Z,D,re,de){let le=D.fog,be=re.geometry,ze=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,ke=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Oe=e.get(_.envMap||ze,ke),Ve=f[_.type],A=n.precision;_.precision!==null&&(A=n.getMaxPrecision(_.precision),A!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",A,"instead."));let B=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Y=B!==void 0?B.length:0,k=0;be.morphAttributes.position!==void 0&&(k=1),be.morphAttributes.normal!==void 0&&(k=2),be.morphAttributes.color!==void 0&&(k=3);let xe,N,R,b;if(Ve){let Mt=qi[Ve];xe=Mt.vertexShader,N=Mt.fragmentShader}else{xe=_.vertexShader,N=_.fragmentShader;let Mt=a.getVertexShaderStage(_),qt=a.getFragmentShaderStage(_);a.update(_,Mt,qt),R=Mt.id,b=qt.id}let L=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),W=re.isInstancedMesh===!0,ne=re.isBatchedMesh===!0,ge=!!_.map,se=!!_.matcap,Te=!!Oe,oe=Te&&Oe.isPMREMTexture===!0,fe=!!_.aoMap,Q=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Ye=!!_.displacementMap,Ge=!!_.emissiveMap,ft=!!_.metalnessMap,te=!!_.roughnessMap,ce=_.anisotropy>0,P=_.clearcoat>0,Ie=_.diffuseRoughness>0,ye=_.dispersion>0,Le=_.retroreflectivity>0,ae=_.iridescence>0,_e=_.sheen>0,We=_.transmission>0,$e=ce&&!!_.anisotropyMap,I=P&&!!_.clearcoatMap,v=P&&!!_.clearcoatNormalMap,V=P&&!!_.clearcoatRoughnessMap,Ae=Ie&&!!_.diffuseRoughnessMap,Pe=ae&&!!_.iridescenceMap,it=ae&&!!_.iridescenceThicknessMap,Qe=_e&&!!_.sheenColorMap,pe=_e&&!!_.sheenRoughnessMap,Se=!!_.specularMap,et=!!_.specularColorMap,lt=!!_.specularIntensityMap,G=We&&!!_.transmissionMap,De=We&&!!_.thicknessMap,he=!!_.gradientMap,Be=!!_.alphaMap,qe=_.alphaTest>0,rt=!!_.alphaHash,vt=!!_.extensions,tt=Hi;_.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(tt=i.toneMapping);let Ot=oe?Oe.isCompressedCubeTexture?Oe.image[0].mipmaps:Oe.mipmaps:null,It={shaderID:Ve,shaderType:_.type,shaderName:_.name,vertexShader:xe,fragmentShader:N,defines:_.defines,customVertexShaderID:R,customFragmentShaderID:b,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:A,batching:ne,batchingColor:ne&&re._colorsTexture!==null,instancing:W,instancingColor:W&&re.instanceColor!==null,instancingMorph:W&&re.morphTexture!==null,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ge,matcap:se,envMap:Te,envMapMode:Te&&Oe.mapping,envMapPMREM:oe,envMapMaxLod:oe?Ot.length-1:null,envMapSize:oe?Ot[0].width:null,aoMap:fe,lightMap:Q,bumpMap:Re,normalMap:Me,displacementMap:Ye,emissiveMap:Ge,normalMapObjectSpace:Me&&_.normalMapType===Ku,normalMapTangentSpace:Me&&_.normalMapType===Vl,packedNormalMap:Me&&_.normalMapType===Vl&&Z1(_.normalMap.format),metalnessMap:ft,roughnessMap:te,anisotropy:ce,anisotropyMap:$e,clearcoat:P,clearcoatMap:I,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Ie,diffuseRoughnessMap:Ae,dispersion:ye,retroreflection:Le,iridescence:ae,iridescenceMap:Pe,iridescenceThicknessMap:it,sheen:_e,sheenColorMap:Qe,sheenRoughnessMap:pe,specularMap:Se,specularColorMap:et,specularIntensityMap:lt,transmission:We,transmissionMap:G,thicknessMap:De,gradientMap:he,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:Be,alphaTest:qe,alphaHash:rt,combine:_.combine,mapUv:ge&&d(_.map.channel),aoMapUv:fe&&d(_.aoMap.channel),lightMapUv:Q&&d(_.lightMap.channel),bumpMapUv:Re&&d(_.bumpMap.channel),normalMapUv:Me&&d(_.normalMap.channel),displacementMapUv:Ye&&d(_.displacementMap.channel),emissiveMapUv:Ge&&d(_.emissiveMap.channel),metalnessMapUv:ft&&d(_.metalnessMap.channel),roughnessMapUv:te&&d(_.roughnessMap.channel),anisotropyMapUv:$e&&d(_.anisotropyMap.channel),clearcoatMapUv:I&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Pe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:pe&&d(_.sheenRoughnessMap.channel),specularMapUv:Se&&d(_.specularMap.channel),specularColorMapUv:et&&d(_.specularColorMap.channel),specularIntensityMapUv:lt&&d(_.specularIntensityMap.channel),transmissionMapUv:G&&d(_.transmissionMap.channel),thicknessMapUv:De&&d(_.thicknessMap.channel),alphaMapUv:Be&&d(_.alphaMap.channel),vertexTangents:!!be.attributes.tangent&&(Me||ce),vertexNormals:!!be.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!be.attributes.uv&&(ge||Be),fog:!!le,useFog:_.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||be.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:re.isSkinnedMesh===!0,hasPositionAttribute:be.attributes.position!==void 0,morphTargets:be.morphAttributes.position!==void 0,morphNormals:be.morphAttributes.normal!==void 0,morphColors:be.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:k,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:de.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:ge&&_.map.isVideoTexture===!0&&an.getTransfer(_.map.colorSpace)===mn,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&an.getTransfer(_.emissiveMap.colorSpace)===mn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dt,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function M(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let Z in _.defines)C.push(Z),C.push(_.defines[Z]);return _.isRawShaderMaterial===!1&&(p(C,_),m(C,_)),C.push(_.customProgramCacheKey),C.join()}function p(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapPMREM),_.push(C.envMapMaxLod),_.push(C.envMapSize),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.diffuseRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.numSunLights),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numSunLightShadows),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbeGrids),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function m(_,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let C=f[_.type],Z;if(C){let D=qi[C];Z=_f.clone(D.uniforms)}else Z=_.uniforms;return Z}function w(_,C){let Z=h.get(C);return Z!==void 0?++Z.usedTimes:(Z=new q1(i,C,_,s),c.push(Z),h.set(C,Z)),Z}function T(_){if(--_.usedTimes===0){let C=c.indexOf(_);c[C]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function U(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:S,acquireProgram:w,releaseProgram:T,releaseShaderCache:U,programs:c,dispose:E}}function $1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,M,p,m){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:m},i[e]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=g,S.materialVariant=o(f),S.groupOrder=M,S.renderOrder=f.renderOrder,S.z=p,S.group=m),e++,S}function l(f,d,g,M,p,m,S){S.reversedDepth===!0&&(p=-p);let w=a(f,d,g,M,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(f,d,g,M,p,m){let S=a(f,d,g,M,p,m);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(f,d){t.length>1&&t.sort(f||K1),n.length>1&&n.sort(d||Of),s.length>1&&s.sort(d||Of)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Q1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function j1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new zt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":t={color:new zt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var t_=0;function n_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i_(i){let e=new j1,t=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ee,r=new Yt,o=new Yt;function a(c){let h=0,u=0,f=0,d=0,g=0,M=0,p=0,m=0,S=0,w=0,T=0,U=0,E=0,_=0,C=0,Z=0;c.sort(n_);for(let re=0,de=c.length;re<de;re++){let le=c[re],be=le.color,ze=le.intensity,ke=le.distance,Oe=null;if(le.shadow&&le.shadow.map&&(le.shadow.map.texture.format===Ts?Oe=le.shadow.map.texture:Oe=le.shadow.map.depthTexture||le.shadow.map.texture),le.isAmbientLight)h+=be.r*ze,u+=be.g*ze,f+=be.b*ze;else if(le.isSunLight){let Ve=e.get(le);if(Ve.color.copy(le.color).multiplyScalar(le.intensity),le.castShadow){let A=le.shadow,B=t.get(le);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=Oe;let Y=A.getViewportCount();for(let k=0;k<Y;k++)n.sunShadowMatrix[M+k]=A.getMatrix(k),n.sunShadowCascade[M+k]=A._cascadeData[k];M+=Y,g++}n.sun[d]=Ve,d++}else if(le.isDirectionalLight){let Ve=e.get(le);if(Ve.color.copy(le.color).multiplyScalar(le.intensity),le.castShadow){let A=le.shadow,B=t.get(le);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=Oe,n.directionalShadowMatrix[p]=le.shadow.matrix,U++}n.directional[p]=Ve,p++}else if(le.isSpotLight){let Ve=e.get(le);Ve.position.setFromMatrixPosition(le.matrixWorld),Ve.color.copy(be).multiplyScalar(ze),Ve.distance=ke,Ve.coneCos=Math.cos(le.angle),Ve.penumbraCos=Math.cos(le.angle*(1-le.penumbra)),Ve.decay=le.decay,n.spot[S]=Ve;let A=le.shadow;if(le.map&&(n.spotLightMap[C]=le.map,C++,A.updateMatrices(le),le.castShadow&&Z++),n.spotLightMatrix[S]=A.matrix,le.castShadow){let B=t.get(le);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,n.spotShadow[S]=B,n.spotShadowMap[S]=Oe,_++}S++}else if(le.isRectAreaLight){let Ve=e.get(le);Ve.color.copy(be).multiplyScalar(ze),Ve.halfWidth.set(le.width*.5,0,0),Ve.halfHeight.set(0,le.height*.5,0),n.rectArea[w]=Ve,w++}else if(le.isPointLight){let Ve=e.get(le);if(Ve.color.copy(le.color).multiplyScalar(le.intensity),Ve.distance=le.distance,Ve.decay=le.decay,le.castShadow){let A=le.shadow,B=t.get(le);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,B.shadowCameraNear=A.camera.near,B.shadowCameraFar=A.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=Oe,n.pointShadowMatrix[m]=le.shadow.matrix,E++}n.point[m]=Ve,m++}else if(le.isHemisphereLight){let Ve=e.get(le);Ve.skyColor.copy(le.color).multiplyScalar(ze),Ve.groundColor.copy(le.groundColor).multiplyScalar(ze),n.hemi[T]=Ve,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==S||D.rectAreaLength!==w||D.hemiLength!==T||D.numSunShadows!==g||D.numDirectionalShadows!==U||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=w,n.point.length=m,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+C-Z,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Z,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=S,D.rectAreaLength=w,D.hemiLength=T,D.numSunShadows=g,D.numDirectionalShadows=U,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=C,n.version=t_++)}function l(c,h){let u=0,f=0,d=0,g=0,M=0,p=0,m=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let T=c[S];if(T.isSunLight){let U=n.sun[u];U.direction.setFromMatrixPosition(T.matrixWorld),U.direction.transformDirection(m),u++}else if(T.isDirectionalLight){let U=n.directional[f];U.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(m),f++}else if(T.isSpotLight){let U=n.spot[g];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(m),U.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(m),g++}else if(T.isRectAreaLight){let U=n.rectArea[M];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),M++}else if(T.isPointLight){let U=n.point[d];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let U=n.hemi[p];U.direction.setFromMatrixPosition(T.matrixWorld),U.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function zf(i){let e=new i_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zf(i),e.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a_=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],l_=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],kf=new Yt,zo=new ee,xh=new ee;function c_(i,e,t){let n=new ds,s=new pt,r=new pt,o=new Mn,a=new Wa,l=new Xa,c={},h=t.maxTextureSize,u={[Ms]:bn,[bn]:Ms,[Dt]:Dt},f=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new gn;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ft(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let m=this.type;this.render=function(E,_,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Ru&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Co);let Z=i.getRenderTarget(),D=i.getActiveCubeFace(),re=i.getActiveMipmapLevel(),de=i.state;de.setBlending(Bs),de.buffers.depth.getReversed()===!0?de.buffers.color.setClear(0,0,0,0):de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);let le=m!==this.type;le&&_.traverse(function(be){be.material&&(Array.isArray(be.material)?be.material.forEach(ze=>ze.needsUpdate=!0):be.material.needsUpdate=!0)});for(let be=0,ze=E.length;be<ze;be++){let ke=E[be],Oe=ke.shadow;if(Oe===void 0){Xt("WebGLShadowMap:",ke,"has no shadow.");continue}if(Oe.autoUpdate===!1&&Oe.needsUpdate===!1)continue;s.copy(Oe.mapSize);let Ve=Oe.getFrameExtents();s.multiply(Ve),r.copy(Oe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ve.x),s.x=r.x*Ve.x,Oe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ve.y),s.y=r.y*Ve.y,Oe.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(Oe.camera._reversedDepth=A,Oe.map===null||le===!0){if(Oe.map!==null&&(Oe.map.depthTexture!==null&&(Oe.map.depthTexture.dispose(),Oe.map.depthTexture=null),Oe.map.dispose()),this.type===Cr){if(ke.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Oe.map=new mi(s.x,s.y,{format:Ts,type:Li,minFilter:ii,magFilter:ii,generateMipmaps:!1}),Oe.map.texture.name=ke.name+".shadowMap",Oe.map.depthTexture=new ss(s.x,s.y,oi),Oe.map.depthTexture.name=ke.name+".shadowMapDepth",Oe.map.depthTexture.format=ki,Oe.map.depthTexture.compareFunction=null,Oe.map.depthTexture.minFilter=Dn,Oe.map.depthTexture.magFilter=Dn}else ke.isPointLight?(Oe.map=new Go(s.x),Oe.map.depthTexture=new lo(s.x,Pi)):(Oe.map=new mi(s.x,s.y),Oe.map.depthTexture=new ss(s.x,s.y,Pi)),Oe.map.depthTexture.name=ke.name+".shadowMap",Oe.map.depthTexture.format=ki,this.type===Co?(Oe.map.depthTexture.compareFunction=A?lh:ah,Oe.map.depthTexture.minFilter=ii,Oe.map.depthTexture.magFilter=ii):(Oe.map.depthTexture.compareFunction=null,Oe.map.depthTexture.minFilter=Dn,Oe.map.depthTexture.magFilter=Dn);Oe.camera.updateProjectionMatrix()}Oe.map.isWebGLCubeRenderTarget!==!0&&(Oe.map.width!==s.x||Oe.map.height!==s.y)&&Oe.map.setSize(s.x,s.y);let B=Oe.map.isWebGLCubeRenderTarget?6:Oe.getViewportCount();ke.isPointLight!==!0&&Oe.updateMatrices(ke,C);let Y=(Oe.camera.layers.mask&4294967294)!==0?Oe.camera.layers:C.layers;for(let k=0;k<B;k++){let xe=Oe.getCamera(k);if(ke.isPointLight){let N=Oe.camera,R=Oe.matrix,b=ke.distance||N.far;b!==N.far&&(N.far=b,N.updateProjectionMatrix()),zo.setFromMatrixPosition(ke.matrixWorld),N.position.copy(zo),xh.copy(N.position),xh.add(a_[k]),N.up.copy(l_[k]),N.lookAt(xh),N.updateMatrixWorld(),R.makeTranslation(-zo.x,-zo.y,-zo.z),kf.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Oe._frustum.setFromProjectionMatrix(kf,N.coordinateSystem,N.reversedDepth)}if(Oe.map.isWebGLCubeRenderTarget)i.setRenderTarget(Oe.map,k),i.clear();else{k===0&&(i.setRenderTarget(Oe.map),i.clear());let N=Oe.getViewport(k);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),de.viewport(o)}n=Oe.getFrustum(k),T(_,C,xe,ke,Y,this.type)}Oe.isPointLightShadow!==!0&&this.type===Cr&&S(Oe,C),Oe.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(Z,D,re)};function S(E,_){let C=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new mi(s.x,s.y,{format:Ts,type:Li}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,C,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,C,d,M,null)}function w(E,_,C,Z){let D=null,re=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(re!==void 0)D=re;else if(D=C.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let de=D.uuid,le=_.uuid,be=c[de];be===void 0&&(be={},c[de]=be);let ze=be[le];ze===void 0&&(ze=D.clone(),be[le]=ze,_.addEventListener("dispose",U)),D=ze}if(D.visible=_.visible,D.wireframe=_.wireframe,Z===Cr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:u[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let de=i.properties.get(D);de.light=C}return D}function T(E,_,C,Z,D,re){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&re===Cr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let be=e.update(E),ze=E.material;if(Array.isArray(ze)){let ke=be.groups;for(let Oe=0,Ve=ke.length;Oe<Ve;Oe++){let A=ke[Oe],B=ze[A.materialIndex];if(B&&B.visible){let Y=w(E,B,Z,re);E.onBeforeShadow(i,E,_,C,be,Y,A),i.renderBufferDirect(C,null,be,Y,E,A),E.onAfterShadow(i,E,_,C,be,Y,A)}}}else if(ze.visible){let ke=w(E,ze,Z,re);E.onBeforeShadow(i,E,_,C,be,ke,null),i.renderBufferDirect(C,null,be,ke,E,null),E.onAfterShadow(i,E,_,C,be,ke,null)}}let le=E.children;for(let be=0,ze=le.length;be<ze;be++)T(le[be],_,C,Z,D,re)}function U(E){E.target.removeEventListener("dispose",U);for(let C in c){let Z=c[C],D=E.target.uuid;D in Z&&(Z[D].dispose(),delete Z[D])}}}function h_(i,e){function t(){let G=!1,De=new Mn,he=null,Be=new Mn(0,0,0,0);return{setMask:function(qe){he!==qe&&!G&&(i.colorMask(qe,qe,qe,qe),he=qe)},setLocked:function(qe){G=qe},setClear:function(qe,rt,vt,tt,Ot){Ot===!0&&(qe*=tt,rt*=tt,vt*=tt),De.set(qe,rt,vt,tt),Be.equals(De)===!1&&(i.clearColor(qe,rt,vt,tt),Be.copy(De))},reset:function(){G=!1,he=null,Be.set(-1,0,0,0)}}}function n(){let G=!1,De=!1,he=null,Be=null,qe=null;return{setReversed:function(rt){if(De!==rt){let vt=e.get("EXT_clip_control");rt?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),De=rt;let tt=qe;qe=null,this.setClear(tt)}},getReversed:function(){return De},setTest:function(rt){rt?F(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(rt){he!==rt&&!G&&(i.depthMask(rt),he=rt)},setFunc:function(rt){if(De&&(rt=lf[rt]),Be!==rt){switch(rt){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=rt}},setLocked:function(rt){G=rt},setClear:function(rt){qe!==rt&&(qe=rt,De&&(rt=1-rt),i.clearDepth(rt))},reset:function(){G=!1,he=null,Be=null,qe=null,De=!1}}}function s(){let G=!1,De=null,he=null,Be=null,qe=null,rt=null,vt=null,tt=null,Ot=null;return{setTest:function(It){G||(It?F(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(It){De!==It&&!G&&(i.stencilMask(It),De=It)},setFunc:function(It,Mt,qt){(he!==It||Be!==Mt||qe!==qt)&&(i.stencilFunc(It,Mt,qt),he=It,Be=Mt,qe=qt)},setOp:function(It,Mt,qt){(rt!==It||vt!==Mt||tt!==qt)&&(i.stencilOp(It,Mt,qt),rt=It,vt=Mt,tt=qt)},setLocked:function(It){G=It},setClear:function(It){Ot!==It&&(i.clearStencil(It),Ot=It)},reset:function(){G=!1,De=null,he=null,Be=null,qe=null,rt=null,vt=null,tt=null,Ot=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],M=null,p=!1,m=null,S=null,w=null,T=null,U=null,E=null,_=null,C=new zt(0,0,0),Z=0,D=!1,re=null,de=null,le=null,be=null,ze=null,ke=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Oe=!1,Ve=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(Ve=parseFloat(/^WebGL (\d)/.exec(A)[1]),Oe=Ve>=1):A.indexOf("OpenGL ES")!==-1&&(Ve=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),Oe=Ve>=2);let B=null,Y={},k=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),N=new Mn().fromArray(k),R=new Mn().fromArray(xe);function b(G,De,he,Be){let qe=new Uint8Array(4),rt=i.createTexture();i.bindTexture(G,rt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<he;vt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(De+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return rt}let L={};L[i.TEXTURE_2D]=b(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=b(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=b(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=b(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(dr),Me(!1),Ye(Gc),F(i.CULL_FACE),Q(Bs);function F(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function W(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ne(G,De){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===De&&f[i.READ_FRAMEBUFFER]===De?!1:(i.bindFramebuffer(i.FRAMEBUFFER,De),f[i.DRAW_FRAMEBUFFER]=De,f[i.READ_FRAMEBUFFER]=De,!0):f[G]===De?!1:(i.bindFramebuffer(G,De),f[G]=De,!0)}function ge(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function se(G,De){let he=g,Be=!1;if(G){he=d.get(De),he===void 0&&(he=[],d.set(De,he));let qe=G.textures;if(he.length!==qe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,vt=qe.length;rt<vt;rt++)he[rt]=i.COLOR_ATTACHMENT0+rt;he.length=qe.length,Be=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Be=!0);Be&&i.drawBuffers(he)}function Te(G){return M!==G?(i.useProgram(G),M=G,!0):!1}let oe={[zs]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};oe[Lu]=i.MIN,oe[Du]=i.MAX;let fe={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(G,De,he,Be,qe,rt,vt,tt,Ot,It){if(G===Bs){p===!0&&(W(i.BLEND),p=!1);return}if(p===!1&&(F(i.BLEND),p=!0),G!==Cu){if(G!==m||It!==D){if((S!==zs||U!==zs)&&(i.blendEquation(i.FUNC_ADD),S=zs,U=zs),It)switch(G){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",G);break}else switch(G){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",G);break}w=null,T=null,E=null,_=null,C.set(0,0,0),Z=0,m=G,D=It}return}qe=qe||De,rt=rt||he,vt=vt||Be,(De!==S||qe!==U)&&(i.blendEquationSeparate(oe[De],oe[qe]),S=De,U=qe),(he!==w||Be!==T||rt!==E||vt!==_)&&(i.blendFuncSeparate(fe[he],fe[Be],fe[rt],fe[vt]),w=he,T=Be,E=rt,_=vt),(tt.equals(C)===!1||Ot!==Z)&&(i.blendColor(tt.r,tt.g,tt.b,Ot),C.copy(tt),Z=Ot),m=G,D=!1}function Re(G,De){G.side===Dt?W(i.CULL_FACE):F(i.CULL_FACE);let he=G.side===bn;De&&(he=!he),Me(he),G.blending===Ss&&G.transparent===!1?Q(Bs):Q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Be=G.stencilWrite;a.setTest(Be),Be&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ft(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(G){re!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),re=G)}function Ye(G){G!==Au?(F(i.CULL_FACE),G!==de&&(G===Gc?i.cullFace(i.BACK):G===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),de=G}function Ge(G){G!==le&&(Oe&&i.lineWidth(G),le=G)}function ft(G,De,he){G?(F(i.POLYGON_OFFSET_FILL),(be!==De||ze!==he)&&(be=De,ze=he,o.getReversed()&&(De=-De,he=-he),i.polygonOffset(De,he))):W(i.POLYGON_OFFSET_FILL)}function te(G){G?F(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function ce(G){G===void 0&&(G=i.TEXTURE0+ke-1),B!==G&&(i.activeTexture(G),B=G)}function P(G,De,he){he===void 0&&(B===null?he=i.TEXTURE0+ke-1:he=B);let Be=Y[he];Be===void 0&&(Be={type:void 0,texture:void 0},Y[he]=Be),(Be.type!==G||Be.texture!==De)&&(B!==he&&(i.activeTexture(he),B=he),i.bindTexture(G,De||L[G]),Be.type=G,Be.texture=De)}function Ie(){let G=Y[B];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function ae(){try{i.texSubImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function _e(){try{i.texSubImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function I(){try{i.texStorage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function v(){try{i.texStorage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function V(){try{i.texImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Ae(){try{i.texImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Pe(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function it(G,De){u[G]!==De&&(i.pixelStorei(G,De),u[G]=De)}function Qe(G){N.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),N.copy(G))}function pe(G){R.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),R.copy(G))}function Se(G,De){let he=c.get(De);he===void 0&&(he=new WeakMap,c.set(De,he));let Be=he.get(G);Be===void 0&&(Be=i.getUniformBlockIndex(De,G.name),i.uniformBlockBinding(De,Be,Be),he.set(G,Be))}function et(G,De,he){let qe=c.get(De).get(G);l[qe]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,qe,he),l[qe]=he)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,Y={},f={},l={},d=new WeakMap,g=[],M=null,p=!1,m=null,S=null,w=null,T=null,U=null,E=null,_=null,C=new zt(0,0,0),Z=0,D=!1,re=null,de=null,le=null,be=null,ze=null,N.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:W,bindFramebuffer:ne,getBoundFramebuffer:ge,drawBuffers:se,useProgram:Te,setBlending:Q,setMaterial:Re,setFlipSided:Me,setCullFace:Ye,setLineWidth:Ge,setPolygonOffset:ft,setScissorTest:te,activeTexture:ce,bindTexture:P,unbindTexture:Ie,compressedTexImage2D:ye,compressedTexImage3D:Le,texImage2D:V,texImage3D:Ae,pixelStorei:it,getParameter:Pe,updateUBOMapping:Se,uniformBlockBinding:et,texStorage2D:I,texStorage3D:v,texSubImage2D:ae,texSubImage3D:_e,compressedTexSubImage2D:We,compressedTexSubImage3D:$e,scissor:Qe,viewport:pe,reset:lt}}function u_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,M=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,v){return p?new OffscreenCanvas(I,v):jr("canvas")}function S(I,v,V){let Ae=1,Pe=$e(I);if((Pe.width>V||Pe.height>V)&&(Ae=V/Math.max(Pe.width,Pe.height)),Ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let it=Math.floor(Ae*Pe.width),Qe=Math.floor(Ae*Pe.height);f===void 0&&(f=m(it,Qe));let pe=v?m(it,Qe):f;return pe.width=it,pe.height=Qe,pe.getContext("2d").drawImage(I,0,0,it,Qe),Xt("WebGLRenderer: Texture has been resized from ("+Pe.width+"x"+Pe.height+") to ("+it+"x"+Qe+")."),pe}else return"data"in I&&Xt("WebGLRenderer: Image in DataTexture is too big ("+Pe.width+"x"+Pe.height+")."),I;return I}function w(I){return I.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){i.generateMipmap(I)}function U(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,v,V,Ae,Pe,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Qe;Ae&&(Qe=e.get("EXT_texture_norm16"),Qe||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=v;if(v===i.RED&&(V===i.FLOAT&&(pe=i.R32F),V===i.HALF_FLOAT&&(pe=i.R16F),V===i.UNSIGNED_BYTE&&(pe=i.R8),V===i.UNSIGNED_SHORT&&Qe&&(pe=Qe.R16_EXT),V===i.SHORT&&Qe&&(pe=Qe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(pe=i.R8UI),V===i.UNSIGNED_SHORT&&(pe=i.R16UI),V===i.UNSIGNED_INT&&(pe=i.R32UI),V===i.BYTE&&(pe=i.R8I),V===i.SHORT&&(pe=i.R16I),V===i.INT&&(pe=i.R32I)),v===i.RG&&(V===i.FLOAT&&(pe=i.RG32F),V===i.HALF_FLOAT&&(pe=i.RG16F),V===i.UNSIGNED_BYTE&&(pe=i.RG8),V===i.UNSIGNED_SHORT&&Qe&&(pe=Qe.RG16_EXT),V===i.SHORT&&Qe&&(pe=Qe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(pe=i.RG8UI),V===i.UNSIGNED_SHORT&&(pe=i.RG16UI),V===i.UNSIGNED_INT&&(pe=i.RG32UI),V===i.BYTE&&(pe=i.RG8I),V===i.SHORT&&(pe=i.RG16I),V===i.INT&&(pe=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),V===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),V===i.UNSIGNED_INT&&(pe=i.RGB32UI),V===i.BYTE&&(pe=i.RGB8I),V===i.SHORT&&(pe=i.RGB16I),V===i.INT&&(pe=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),V===i.UNSIGNED_INT&&(pe=i.RGBA32UI),V===i.BYTE&&(pe=i.RGBA8I),V===i.SHORT&&(pe=i.RGBA16I),V===i.INT&&(pe=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&Qe&&(pe=Qe.RGB16_EXT),V===i.SHORT&&Qe&&(pe=Qe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),v===i.RGBA){let Se=it?Qr:an.getTransfer(Pe);V===i.FLOAT&&(pe=i.RGBA32F),V===i.HALF_FLOAT&&(pe=i.RGBA16F),V===i.UNSIGNED_BYTE&&(pe=Se===mn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Qe&&(pe=Qe.RGBA16_EXT),V===i.SHORT&&Qe&&(pe=Qe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(I,v){let V;return I?v===null||v===Pi||v===Gs?V=i.DEPTH24_STENCIL8:v===oi?V=i.DEPTH32F_STENCIL8:v===Ir&&(V=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Pi||v===Gs?V=i.DEPTH_COMPONENT24:v===oi?V=i.DEPTH_COMPONENT32F:v===Ir&&(V=i.DEPTH_COMPONENT16),V}function C(I,v){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dn&&I.minFilter!==ii?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function Z(I){let v=new WeakRef(I);n.get(I).__ref=v,g.add(v),M.register(I,v,v)}function D(I){let v=n.get(I).__ref;v!==void 0&&(g.delete(v),M.unregister(v))}function re(I){le(I.target)}function de(I){be(I.target)}function le(I){I.removeEventListener("dispose",re),D(I),ke(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function be(I){I.removeEventListener("dispose",de),D(I),Ve(I)}function ze(){for(let I of g){let v=I.deref();v!==void 0&&(v.isRenderTarget===!0?be(v):le(v))}g.clear(),u.clear()}function ke(I){let v=n.get(I);if(v.__webglInit===void 0)return;let V=I.source,Ae=d.get(V);if(Ae){let Pe=Ae[v.__cacheKey];Pe.usedTimes--,Pe.usedTimes===0&&Oe(I),Object.keys(Ae).length===0&&d.delete(V)}n.remove(I)}function Oe(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let V=I.source,Ae=d.get(V);delete Ae[v.__cacheKey],o.memory.textures--}function Ve(I){let v=n.get(I);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&le(V),I.isWebGLCubeRenderTarget)for(let Pe=0;Pe<6;Pe++){if(Array.isArray(v.__webglFramebuffer[Pe]))for(let it=0;it<v.__webglFramebuffer[Pe].length;it++)i.deleteFramebuffer(v.__webglFramebuffer[Pe][it]);else i.deleteFramebuffer(v.__webglFramebuffer[Pe]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Pe])}else{if(Array.isArray(v.__webglFramebuffer))for(let Pe=0;Pe<v.__webglFramebuffer.length;Pe++)i.deleteFramebuffer(v.__webglFramebuffer[Pe]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Pe=0;Pe<v.__webglColorRenderbuffer.length;Pe++)v.__webglColorRenderbuffer[Pe]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Pe]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Ae=I.textures;for(let Pe=0,it=Ae.length;Pe<it;Pe++){let Qe=n.get(Ae[Pe]);Qe.__webglTexture&&(i.deleteTexture(Qe.__webglTexture),o.memory.textures--),n.remove(Ae[Pe])}n.remove(I)}let A=0;function B(){A=0}function Y(){return A}function k(I){A=I}function xe(){let I=A;return I>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function N(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.mipmapsAutoUpdate),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function R(I,v){let V=n.get(I);if(I.isVideoTexture&&_e(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Ae=I.image;if(Ae===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,I,v);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function b(I,v){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Q(V,I,v);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function L(I,v){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Q(V,I,v);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function F(I,v){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Re(V,I,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let W={[Cn]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},ne={[Dn]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[eh]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[ks]:i.LINEAR_MIPMAP_LINEAR},ge={[ju]:i.NEVER,[ch]:i.ALWAYS,[ef]:i.LESS,[ah]:i.LEQUAL,[tf]:i.EQUAL,[lh]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function se(I,v){let V=v.magFilter,Ae=v.minFilter;if(v.type===oi&&v.format!==ki&&v.format!==Wi&&e.has("OES_texture_float_linear")===!1&&((V!==Dn||Ae!==Dn&&Ae!==sl)&&Bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Dn,Ae=Ae!==Dn&&Ae!==ii&&v.mipmaps.length>0?sl:Dn),i.texParameteri(I,i.TEXTURE_WRAP_S,W[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,W[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,W[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ne[V]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ne[Ae]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dn||v.minFilter!==eh&&v.minFilter!==ks||v.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Te(I,v){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",re),Z(v));let Ae=v.source,Pe=d.get(Ae);Pe===void 0&&(Pe={},d.set(Ae,Pe));let it=N(v);if(it!==I.__cacheKey){Pe[it]===void 0&&(Pe[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Pe[it].usedTimes++;let Qe=Pe[I.__cacheKey];Qe!==void 0&&(Pe[I.__cacheKey].usedTimes--,Qe.usedTimes===0&&Oe(v)),I.__cacheKey=it,I.__webglTexture=Pe[it].texture}return V}function oe(I,v,V){return Math.floor(Math.floor(I/V)/v)}function fe(I,v,V,Ae){let it=I.updateRanges;if(it.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,Ae,v.data);else{it.sort((lt,G)=>lt.start-G.start);let Qe=0;for(let lt=1;lt<it.length;lt++){let G=it[Qe],De=it[lt],he=G.start+G.count,Be=oe(De.start,v.width,4),qe=oe(G.start,v.width,4);De.start<=he+1&&Be===qe&&oe(De.start+De.count-1,v.width,4)===Be?G.count=Math.max(G.count,De.start+De.count-G.start):(++Qe,it[Qe]=De)}it.length=Qe+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),et=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let lt=0,G=it.length;lt<G;lt++){let De=it[lt],he=Math.floor(De.start/4),Be=Math.ceil(De.count/4),qe=he%v.width,rt=Math.floor(he/v.width),vt=Be,tt=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,rt),t.texSubImage2D(i.TEXTURE_2D,0,qe,rt,vt,tt,V,Ae,v.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,et)}}function Q(I,v,V){let Ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Ae=i.TEXTURE_3D);let Pe=Te(I,v),it=v.source;t.bindTexture(Ae,I.__webglTexture,i.TEXTURE0+V);let Qe=n.get(it);if(it.version!==Qe.__version||Pe===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let tt=an.getPrimaries(an.workingColorSpace),Ot=v.colorSpace===Ni?null:an.getPrimaries(v.colorSpace),It=v.colorSpace===Ni||tt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Se=S(v.image,!1,s.maxTextureSize);Se=We(v,Se);let et=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),G=E(v.internalFormat,et,lt,v.normalized,v.colorSpace,v.isVideoTexture);se(Ae,v);let De,he=v.mipmaps,Be=v.isVideoTexture!==!0,qe=Qe.__version===void 0||Pe===!0,rt=it.dataReady,vt=C(v,Se);if(v.isDepthTexture)G=_(v.format===Wi,v.type),qe&&(Be?t.texStorage2D(i.TEXTURE_2D,1,G,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,G,Se.width,Se.height,0,et,lt,null));else if(v.isDataTexture)if(he.length>0){Be&&qe&&t.texStorage2D(i.TEXTURE_2D,vt,G,he[0].width,he[0].height);for(let tt=0,Ot=he.length;tt<Ot;tt++)De=he[tt],Be?rt&&t.texSubImage2D(i.TEXTURE_2D,tt,0,0,De.width,De.height,et,lt,De.data):t.texImage2D(i.TEXTURE_2D,tt,G,De.width,De.height,0,et,lt,De.data);v.generateMipmaps=!1}else Be?(qe&&t.texStorage2D(i.TEXTURE_2D,vt,G,Se.width,Se.height),rt&&fe(v,Se,et,lt)):t.texImage2D(i.TEXTURE_2D,0,G,Se.width,Se.height,0,et,lt,Se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Be&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,G,he[0].width,he[0].height,Se.depth);for(let tt=0,Ot=he.length;tt<Ot;tt++)if(De=he[tt],v.format!==Di)if(et!==null)if(Be){if(rt)if(v.layerUpdates.size>0){let It=gh(De.width,De.height,v.format,v.type);for(let Mt of v.layerUpdates){let qt=De.data.subarray(Mt*It/De.data.BYTES_PER_ELEMENT,(Mt+1)*It/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Mt,De.width,De.height,1,et,qt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,De.width,De.height,Se.depth,et,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,G,De.width,De.height,Se.depth,0,De.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?rt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,De.width,De.height,Se.depth,et,lt,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,tt,G,De.width,De.height,Se.depth,0,et,lt,De.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Be&&qe&&t.texStorage2D(i.TEXTURE_2D,vt,G,he[0].width,he[0].height);for(let tt=0,Ot=he.length;tt<Ot;tt++)De=he[tt],v.format!==Di?et!==null?Be?rt&&t.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,De.width,De.height,et,De.data):t.compressedTexImage2D(i.TEXTURE_2D,tt,G,De.width,De.height,0,De.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?rt&&t.texSubImage2D(i.TEXTURE_2D,tt,0,0,De.width,De.height,et,lt,De.data):t.texImage2D(i.TEXTURE_2D,tt,G,De.width,De.height,0,et,lt,De.data)}else if(v.isDataArrayTexture)if(Be){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,G,Se.width,Se.height,Se.depth),rt)if(v.layerUpdates.size>0){let tt=gh(Se.width,Se.height,v.format,v.type);for(let Ot of v.layerUpdates){let It=Se.data.subarray(Ot*tt/Se.data.BYTES_PER_ELEMENT,(Ot+1)*tt/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,Se.width,Se.height,1,et,lt,It)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,et,lt,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,Se.width,Se.height,Se.depth,0,et,lt,Se.data);else if(v.isData3DTexture)Be?(qe&&t.texStorage3D(i.TEXTURE_3D,vt,G,Se.width,Se.height,Se.depth),rt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,et,lt,Se.data)):t.texImage3D(i.TEXTURE_3D,0,G,Se.width,Se.height,Se.depth,0,et,lt,Se.data);else if(v.isFramebufferTexture){if(qe)if(Be)t.texStorage2D(i.TEXTURE_2D,vt,G,Se.width,Se.height);else{let tt=Se.width,Ot=Se.height;for(let It=0;It<vt;It++)t.texImage2D(i.TEXTURE_2D,It,G,tt,Ot,0,et,lt,null),tt>>=1,Ot>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let tt=i.canvas;if(tt.getAttribute("content")!=="drawable"&&tt.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==tt){tt.appendChild(Se),u.add(v),tt.onpaint=qt=>{let xn=qt.changedElements;for(let jn of u)xn.includes(jn.image)&&(jn.needsUpdate=!0)},tt.requestPaint();return}let Ot;try{Ot=tt.getElementImageDefaultSize(Se)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;tt.requestPaint();return}let It=Math.ceil(Ot.width),Mt=Math.ceil(Ot.height);if(It===0||Mt===0)return;(qe||I.__width!==It||I.__height!==Mt)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=It,I.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Se,{width:It,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(Be&&qe){let tt=$e(he[0]);t.texStorage2D(i.TEXTURE_2D,vt,G,tt.width,tt.height)}for(let tt=0,Ot=he.length;tt<Ot;tt++)De=he[tt],Be?rt&&t.texSubImage2D(i.TEXTURE_2D,tt,0,0,et,lt,De):t.texImage2D(i.TEXTURE_2D,tt,G,et,lt,De);v.generateMipmaps=!1}else if(Be){if(qe){let tt=$e(Se);t.texStorage2D(i.TEXTURE_2D,vt,G,tt.width,tt.height)}rt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,et,lt,Se)}else t.texImage2D(i.TEXTURE_2D,0,G,et,lt,Se);w(v)&&v.mipmapsAutoUpdate===!0&&T(Ae),Qe.__version=it.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Re(I,v,V){if(v.image.length!==6)return;let Ae=Te(I,v),Pe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let it=n.get(Pe);if(Pe.version!==it.__version||Ae===!0){t.activeTexture(i.TEXTURE0+V);let Qe=an.getPrimaries(an.workingColorSpace),pe=v.colorSpace===Ni?null:an.getPrimaries(v.colorSpace),Se=v.colorSpace===Ni||Qe===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let et=v.isCompressedTexture||v.image[0].isCompressedTexture,lt=v.image[0]&&v.image[0].isDataTexture,G=[];for(let Mt=0;Mt<6;Mt++)!et&&!lt?G[Mt]=S(v.image[Mt],!0,s.maxCubemapSize):G[Mt]=lt?v.image[Mt].image:v.image[Mt],G[Mt]=We(v,G[Mt]);let De=G[0],he=r.convert(v.format,v.colorSpace),Be=r.convert(v.type),qe=E(v.internalFormat,he,Be,v.normalized,v.colorSpace),rt=v.isVideoTexture!==!0,vt=it.__version===void 0||Ae===!0,tt=Pe.dataReady,Ot=C(v,De);se(i.TEXTURE_CUBE_MAP,v);let It;if(v.isDepthTexture){if(qe=_(v.format===Wi,v.type),vt)if(rt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,qe,De.width,De.height);else for(let Mt=0;Mt<6;Mt++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,qe,De.width,De.height,0,he,Be,null)}else if(et){rt&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,qe,De.width,De.height);for(let Mt=0;Mt<6;Mt++){It=G[Mt].mipmaps;for(let qt=0;qt<It.length;qt++){let xn=It[qt];v.format!==Di?he!==null?rt?tt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,0,0,xn.width,xn.height,he,xn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,qe,xn.width,xn.height,0,xn.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?tt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,0,0,xn.width,xn.height,he,Be,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,qe,xn.width,xn.height,0,he,Be,xn.data)}}}else{if(It=v.mipmaps,rt&&vt){It.length>0&&Ot++;let Mt=$e(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,qe,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(lt){rt?tt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,G[Mt].width,G[Mt].height,he,Be,G[Mt].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,qe,G[Mt].width,G[Mt].height,0,he,Be,G[Mt].data);for(let qt=0;qt<It.length;qt++){let jn=It[qt].image[Mt].image;rt?tt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,0,0,jn.width,jn.height,he,Be,jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,qe,jn.width,jn.height,0,he,Be,jn.data)}}else{rt?tt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,he,Be,G[Mt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,qe,he,Be,G[Mt]);for(let qt=0;qt<It.length;qt++){let xn=It[qt];rt?tt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,0,0,he,Be,xn.image[Mt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,qe,he,Be,xn.image[Mt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),it.__version=Pe.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Me(I,v,V,Ae,Pe,it){let Qe=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Se=E(V.internalFormat,Qe,pe,V.normalized,V.colorSpace),et=n.get(v),lt=n.get(V);if(lt.__renderTarget=v,!et.__hasExternalTextures){let G=Math.max(1,v.width>>it),De=Math.max(1,v.height>>it);Pe===i.TEXTURE_3D||Pe===i.TEXTURE_2D_ARRAY?t.texImage3D(Pe,it,Se,G,De,v.depth,0,Qe,pe,null):t.texImage2D(Pe,it,Se,G,De,0,Qe,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,Pe,lt.__webglTexture,0,Le(v)):(Pe===i.TEXTURE_2D||Pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,Pe,lt.__webglTexture,it),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(I,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let Ae=v.depthTexture,Pe=Ae&&Ae.isDepthTexture?Ae.type:null,it=_(v.stencilBuffer,Pe),Qe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(v),it,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(v),it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qe,i.RENDERBUFFER,I)}else{let Ae=v.textures;for(let Pe=0;Pe<Ae.length;Pe++){let it=Ae[Pe],Qe=r.convert(it.format,it.colorSpace),pe=r.convert(it.type),Se=E(it.internalFormat,Qe,pe,it.normalized,it.colorSpace);ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(v),Se,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(v),Se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(I,v,V){let Ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pe=n.get(v.depthTexture);Pe.__renderTarget=v;let it=Ae?v.depthTexture.image[0]:v.depthTexture.image;(!Pe.__webglTexture||it.width!==v.width||it.height!==v.height)&&(it.width=v.width,it.height=v.height,v.depthTexture.needsUpdate=!0),Ae?F(v.depthTexture,0):R(v.depthTexture,0);let Qe=Pe.__webglTexture,pe=Le(v),Se=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,et=v.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ki)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Se,Qe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,et,Se,Qe,0);else if(v.depthTexture.format===Wi)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Se,Qe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,et,Se,Qe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(I){let v=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let Ae=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Ae){let Pe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Ae.removeEventListener("dispose",Pe)};Ae.addEventListener("dispose",Pe),v.__depthDisposeCallback=Pe}v.__boundDepthTexture=Ae}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let Ae=0;Ae<6;Ae++)Ge(v.__webglFramebuffer[Ae],I,Ae);else I.texture.mipmaps.length>0?Ge(v.__webglFramebuffer[0],I,0):Ge(v.__webglFramebuffer,I,0);else if(V){v.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Ae]),v.__webglDepthbuffer[Ae]===void 0)v.__webglDepthbuffer[Ae]=i.createRenderbuffer(),Ye(v.__webglDepthbuffer[Ae],I,!1);else{let Pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,it)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ye(v.__webglDepthbuffer,I,!1);else{let Pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,it)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,v,V){let Ae=n.get(I);v!==void 0&&Me(Ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ft(I)}function ce(I){let v=I.texture,V=n.get(I),Ae=n.get(v);I.addEventListener("dispose",de),Z(I);let Pe=I.textures,it=I.isWebGLCubeRenderTarget===!0,Qe=Pe.length>1;if(Qe||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=v.version,o.memory.textures++),it){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(v.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Se=0;Se<v.mipmaps.length;Se++)V.__webglFramebuffer[pe][Se]=i.createFramebuffer()}else V.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<v.mipmaps.length;pe++)V.__webglFramebuffer[pe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Qe)for(let pe=0,Se=Pe.length;pe<Se;pe++){let et=n.get(Pe[pe]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ae(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<Pe.length;pe++){let Se=Pe[pe];V.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);let et=r.convert(Se.format,Se.colorSpace),lt=r.convert(Se.type),G=E(Se.internalFormat,et,lt,Se.normalized,Se.colorSpace,I.isXRRenderTarget===!0),De=Le(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,G,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),se(i.TEXTURE_CUBE_MAP,v);for(let pe=0;pe<6;pe++)if(v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)Me(V.__webglFramebuffer[pe][Se],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Se);else Me(V.__webglFramebuffer[pe],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);w(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Qe){for(let pe=0,Se=Pe.length;pe<Se;pe++){let et=Pe[pe],lt=n.get(et),G=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(G=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,lt.__webglTexture),se(G,et),Me(V.__webglFramebuffer,I,et,i.COLOR_ATTACHMENT0+pe,G,0),w(et)&&T(G)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ae.__webglTexture),se(pe,v),v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)Me(V.__webglFramebuffer[Se],I,v,i.COLOR_ATTACHMENT0,pe,Se);else Me(V.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,pe,0);w(v)?T(pe):v.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ft(I)}function P(I){let v=I.textures;for(let V=0,Ae=v.length;V<Ae;V++){let Pe=v[V];if(w(Pe)&&Pe.mipmapsAutoUpdate===!0){let it=U(I),Qe=n.get(Pe).__webglTexture;t.bindTexture(it,Qe),T(it),t.unbindTexture()}}}let Ie=[];function ye(I){if(I.samples>0){if(ae(I)===!1){let v=I.textures,V=I.width,Ae=I.height,Pe=i.COLOR_BUFFER_BIT,it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qe=n.get(I),pe=v.length>1;if(pe)for(let et=0;et<v.length;et++)t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let et=0;et<v.length;et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Pe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Pe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[et]);let lt=n.get(v[et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,V,Ae,0,0,V,Ae,Pe,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+et),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ie.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let et=0;et<v.length;et++){t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[et]);let lt=n.get(v[et]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Le(I){return Math.min(s.maxSamples,I.samples)}function ae(I){let v=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _e(I){let v=o.render.frame;h.get(I)!==v&&(h.set(I,v),I.update())}function We(I,v){let V=I.colorSpace,Ae=I.format,Pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Kr&&V!==Ni&&(an.getTransfer(V)===mn?(Ae!==Di||Pe!==ci)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),v}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=B,this.getTextureUnits=Y,this.setTextureUnits=k,this.setTexture2D=R,this.setTexture2DArray=b,this.setTexture3D=L,this.setTextureCube=F,this.rebindTextures=te,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ae,this.dispose=ze}function f_(i,e){function t(n,s=Ni){let r,o=an.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===nh)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===oh)return i.RGB;if(n===Di)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Do||n===No||n===Uo||n===Fo)if(o===mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===Oo||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oo)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Bo||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Si({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,M=typeof XRWebGLBinding<"u",p=new Ah,m={},S=t.getContextAttributes(),w=null,T=null,U=[],E=[],_=new pt,C=null,Z=null,D=new ni;D.viewport=new Mn;let re=new ni;re.viewport=new Mn;let de=[D,re],le=new il,be=null,ze=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let R=U[N];return R===void 0&&(R=new _r,U[N]=R),R.getTargetRaySpace()},this.getControllerGrip=function(N){let R=U[N];return R===void 0&&(R=new _r,U[N]=R),R.getGripSpace()},this.getHand=function(N){let R=U[N];return R===void 0&&(R=new _r,U[N]=R),R.getHandSpace()};function ke(N){let R=E.indexOf(N.inputSource);if(R===-1)return;let b=U[R];b!==void 0&&(b.update(N.inputSource,N.frame,c||o),b.dispatchEvent({type:N.type,data:N.inputSource}))}function Oe(){s.removeEventListener("select",ke),s.removeEventListener("selectstart",ke),s.removeEventListener("selectend",ke),s.removeEventListener("squeeze",ke),s.removeEventListener("squeezestart",ke),s.removeEventListener("squeezeend",ke),s.removeEventListener("end",Oe),s.removeEventListener("inputsourceschange",Ve);for(let N=0;N<U.length;N++){let R=E[N];R!==null&&(E[N]=null,U[N].disconnect(R))}be=null,ze=null,p.reset();for(let N in m)delete m[N];if(e.setRenderTarget(w),d=null,f=null,u=null,s=null,T=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(_.width,_.height,!1),Z!==null){let N=Z.camera;N.fov=Z.fov,N.zoom=Z.zoom,N.updateProjectionMatrix(),Z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",ke),s.addEventListener("selectstart",ke),s.addEventListener("selectend",ke),s.addEventListener("squeeze",ke),s.addEventListener("squeezestart",ke),s.addEventListener("squeezeend",ke),s.addEventListener("end",Oe),s.addEventListener("inputsourceschange",Ve),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let b=null,L=null,F=null;S.depth&&(F=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,b=S.stencil?Wi:ki,L=S.stencil?Gs:Pi);let W={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(W),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new mi(f.textureWidth,f.textureHeight,{format:Di,type:ci,depthTexture:new ss(f.textureWidth,f.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,b),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let b={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,b),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new mi(d.framebufferWidth,d.framebufferHeight,{format:Di,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Ve(N){for(let R=0;R<N.removed.length;R++){let b=N.removed[R],L=E.indexOf(b);L>=0&&(E[L]=null,U[L].disconnect(b))}for(let R=0;R<N.added.length;R++){let b=N.added[R],L=E.indexOf(b);if(L===-1){for(let W=0;W<U.length;W++)if(W>=E.length){E.push(b),L=W;break}else if(E[W]===null){E[W]=b,L=W;break}if(L===-1)break}let F=U[L];F&&F.connect(b)}}function A(N,R){R===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(R.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let R=N.near,b=N.far;p.texture!==null&&(p.depthNear>0&&(R=p.depthNear),p.depthFar>0&&(b=p.depthFar)),le.near=re.near=D.near=R,le.far=re.far=D.far=b,(be!==le.near||ze!==le.far)&&(s.updateRenderState({depthNear:le.near,depthFar:le.far}),be=le.near,ze=le.far),le.layers.mask=N.layers.mask|6,D.layers.mask=le.layers.mask&-5,re.layers.mask=le.layers.mask&-3;let L=N.parent,F=le.cameras;A(le,L);for(let W=0;W<F.length;W++)A(F[W],L);le.projectionMatrix.copy(D.projectionMatrix),le.projectionMatrixInverse.copy(D.projectionMatrixInverse),Z===null&&N.isPerspectiveCamera&&(Z={camera:N,fov:N.fov,zoom:N.zoom}),B(N,le,L)};function B(N,R,b){b===null?N.matrix.copy(R.matrixWorld):(N.matrix.copy(b.matrixWorld),N.matrix.invert(),N.matrix.multiply(R.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Da*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return le},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(le)},this.getCameraTexture=function(N){return m[N]};let Y=null;function k(N,R){if(h=R.getViewerPose(c||o),g=R,h!==null){let b=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let L=!1;b.length!==le.cameras.length&&(le.cameras.length=0,L=!0);for(let ge=0;ge<b.length;ge++){let se=b[ge],Te=null;if(d!==null)Te=d.getViewport(se);else{let fe=u.getViewSubImage(f,se);Te=fe.viewport,ge===0&&(e.setRenderTargetTextures(T,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(T))}let oe=de[ge];oe===void 0&&(oe=new ni,oe.layers.enable(ge),oe.viewport=new Mn,de[ge]=oe),oe.matrix.fromArray(se.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(se.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Te.x,Te.y,Te.width,Te.height),ge===0&&(le.matrix.copy(oe.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale)),L===!0&&le.cameras.push(oe)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let ge=u.getDepthInformation(b[0]);ge&&ge.isValid&&ge.texture&&p.init(ge,s.renderState)}if(F&&F.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let ge=0;ge<b.length;ge++){let se=b[ge].camera;if(se){let Te=m[se];Te||(Te=new co,m[se]=Te);let oe=u.getCameraImage(se);Te.sourceTexture=oe}}}}for(let b=0;b<U.length;b++){let L=E[b],F=U[b];L!==null&&F!==void 0&&F.update(L,R,c||o)}Y&&Y(N,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),g=null}let xe=new Gf;xe.setAnimationLoop(k),this.setAnimationLoop=function(N){Y=N},this.dispose=function(){}}},m_=new Yt,Kf=new Zt;Kf.set(-1,0,0,0,1,0,0,0,1);function g_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,dh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,w,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,T=S.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,e,t,n){let s={},r={};function o(S,w){let T=w.program;n.uniformBlockBinding(S,T,s[S.id])}function a(S,w){let T=s[S.id];T===void 0&&(g(S),T=l(S),s[S.id]=T,S.addEventListener("dispose",p));let U=w.program;n.updateUBOMapping(S,U);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let w=i.createBuffer(),T=S.__size,U=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,U),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],T=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,_=T.length;E<_;E++){let C=T[E];if(Array.isArray(C))for(let Z=0,D=C.length;Z<D;Z++)h(C[Z],E,Z,U);else h(C,E,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,w,T,U){if(f(S,w,T,U)===!0){let E=S.__offset,_=S.value;if(Array.isArray(_)){let C=0;for(let Z=0;Z<_.length;Z++){let D=_[Z],re=M(D,!0);u(D,S.__data,C),C+=re.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function u(S,w,T){typeof S=="number"||typeof S=="boolean"?w[T]=S:S.isMatrix3?(w[T]=S.elements[0],w[T+1]=S.elements[1],w[T+2]=S.elements[2],w[T+3]=0,w[T+4]=S.elements[3],w[T+5]=S.elements[4],w[T+6]=S.elements[5],w[T+7]=0,w[T+8]=S.elements[6],w[T+9]=S.elements[7],w[T+10]=S.elements[8],w[T+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-T),T):S.toArray(w,T)}function f(S,w,T,U){let E=S.value,_=w+"_"+T;if(Array.isArray(E)){U[_]===void 0&&(U[_]=[]);let C=U[_],Z=!1;for(let D=0;D<E.length;D++)d(E[D],C,D)===!0&&(Z=!0);return Z}return d(E,U,_)}function d(S,w,T){if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:ArrayBuffer.isView(S)?w[T]=S.slice():w[T]=S.clone(),!0;{let U=w[T];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return w[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(U.equals(S)===!1)return U.copy(S),!0}}return!1}function g(S){let w=S.uniforms,T=0,U=16;for(let _=0,C=w.length;_<C;_++){let Z=Array.isArray(w[_])?w[_]:[w[_]];for(let D=0,re=Z.length;D<re;D++){let de=Z[D],le=Array.isArray(de.value)?de.value:[de.value],be=Array.isArray(w[_])||Array.isArray(de.value),ze=T;for(let Oe=0,Ve=le.length;Oe<Ve;Oe++){let A=le[Oe],B=M(A,be),Y=T%U,k=Y%B.boundary,xe=Y+k;T+=k,xe!==0&&U-xe<B.storage&&(T+=U-xe),Oe===0&&(ze=T),T+=B.storage}let ke=de.type==="int"?Int32Array:de.type==="uint"?Uint32Array:Float32Array;de.__data=new ke((T-ze)/Float32Array.BYTES_PER_ELEMENT),de.__offset=ze}}let E=T%U;return E>0&&(T+=U-E),S.__size=T,S.__cache={},this}function M(S,w){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(S){let w=S.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function y_(){return Xi===null&&(Xi=new oo(x_,16,16,Ts,Li),Xi.name="DFG_LUT",Xi.minFilter=ii,Xi.magFilter=ii,Xi.wrapS=Oi,Xi.wrapT=Oi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var $l=class{constructor(e={}){let{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ci}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=d,p=new Set([ul,hl,cl]),m=new Set([ci,Pi,Ir,Gs,ol,al]),S=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,E=null,_=[],C=[],Z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,re=!1,de=null,le=null,be=null,ze=null;this._outputColorSpace=Xn;let ke=0,Oe=0,Ve=null,A=-1,B=null,Y=new Mn,k=new Mn,xe=null,N=new zt(0),R=0,b=t.width,L=t.height,F=1,W=null,ne=null,ge=new Mn(0,0,b,L),se=new Mn(0,0,b,L),Te=!1,oe=new ds,fe=new Oa,Q=!1,Re=!1,Me=new Yt,Ye=new ee,Ge=new Mn,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ce(){return Ve===null?F:1}let P=n;function Ie(y,J){return t.getContext(y,J)}let ye,Le,ae,_e,We,$e,I,v,V,Ae,Pe,it,Qe,pe,Se,et,lt,G,De,he,Be,qe,rt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ot,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",Mt,!1),P===null){let J="webgl2";if(P=Ie(J,y),P===null)throw Ie(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(y){throw t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+y.message),y}function vt(){ye=new Ig(P),ye.init(),Be=new f_(P,ye),Le=new yg(P,ye,e,Be),ae=new h_(P,ye),Le.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),le=P.createFramebuffer(),be=P.createFramebuffer(),ze=P.createFramebuffer(),_e=new Dg(P),We=new $1,$e=new u_(P,ye,ae,We,Le,Be,_e),I=new Cg(D),v=new Lp(P),qe=new _g(P,v),V=new Pg(P,v,_e,qe),Ae=new Ug(P,V,v,qe,_e),G=new Ng(P,Le,$e),Se=new vg(We),Pe=new J1(D,I,ye,Le,qe,Se),it=new g_(D,We),Qe=new Q1,pe=new s_(ye),lt=new gg(D,I,ae,Ae,g,l),et=new c_(D,Ae,Le),rt=new __(P,_e,Le,ae),De=new xg(P,ye,_e),he=new Lg(P,ye,_e),_e.programs=Pe.programs,D.capabilities=Le,D.extensions=ye,D.properties=We,D.renderLists=Qe,D.shadowMap=et,D.state=ae,D.info=_e}M!==ci&&(Z=new Og(M,t.width,t.height,a,s,r));let tt=new Eh(D,P);this.xr=tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y===void 0||y===F||(F=y,this.setSize(b,L,!1))},this.getSize=function(y){return y.set(b,L)},this.setSize=function(y,J,Ue=!0){if(tt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}b=y,L=J,t.width=Math.floor(y*F),t.height=Math.floor(J*F),Ue===!0&&(t.style.width=y+"px",t.style.height=J+"px"),Z!==null&&Z.setSize(t.width,t.height),this.setViewport(0,0,y,J)},this.getDrawingBufferSize=function(y){return y.set(b*F,L*F).floor()},this.setDrawingBufferSize=function(y,J,Ue){b=y,L=J,F=Ue,t.width=Math.floor(y*Ue),t.height=Math.floor(J*Ue),Z!==null&&Z.setSize(t.width,t.height),this.setViewport(0,0,y,J)},this.setEffects=function(y){if(M===ci){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let J=0;J<y.length;J++)if(y[J].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Y)},this.getViewport=function(y){return y.copy(ge)},this.setViewport=function(y,J,Ue,ve){y.isVector4?ge.set(y.x,y.y,y.z,y.w):ge.set(y,J,Ue,ve),ae.viewport(Y.copy(ge).multiplyScalar(ce()).round())},this.getScissor=function(y){return y.copy(se)},this.setScissor=function(y,J,Ue,ve){y.isVector4?se.set(y.x,y.y,y.z,y.w):se.set(y,J,Ue,ve),ae.scissor(k.copy(se).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(y){ae.setScissorTest(Te=y)},this.setOpaqueSort=function(y){W=y},this.setTransparentSort=function(y){ne=y},this.getClearColor=function(y){return y.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(y=!0,J=!0,Ue=!0){let ve=0;if(y){let Ce=!1;if(Ve!==null){let mt=Ve.texture.format;Ce=p.has(mt)}if(Ce){let mt=Ve.texture.type,Et=m.has(mt),xt=lt.getClearColor(),Tt=lt.getClearAlpha(),Ut=xt.r,Vt=xt.g,en=xt.b;Et?(S[0]=Ut,S[1]=Vt,S[2]=en,S[3]=Tt,P.clearBufferuiv(P.COLOR,0,S)):(w[0]=Ut,w[1]=Vt,w[2]=en,w[3]=Tt,P.clearBufferiv(P.COLOR,0,w))}else ve|=P.COLOR_BUFFER_BIT}J&&(ve|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ue&&(ve|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ve!==0&&P.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),de=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),Z!==null&&Z.dispose(),lt.dispose(),Qe.dispose(),pe.dispose(),$e.dispose(),We.dispose(),I.dispose(),Ae.dispose(),V.dispose(),qe.dispose(),rt.dispose(),Pe.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",j),tt.removeEventListener("sessionend",q),Fe.stop()};function Ot(y){y.preventDefault(),eo("WebGLRenderer: Context Lost."),re=!0}function It(){eo("WebGLRenderer: Context Restored."),re=!1;let y=_e.autoReset,J=et.enabled,Ue=et.autoUpdate,ve=et.needsUpdate,Ce=et.type;vt(),_e.autoReset=y,et.enabled=J,et.autoUpdate=Ue,et.needsUpdate=ve,et.type=Ce}function Mt(y){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qt(y){let J=y.target;J.removeEventListener("dispose",qt),xn(J)}function xn(y){jn(y),We.remove(y)}function jn(y){let J=We.get(y).programs;J!==void 0&&(J.forEach(function(Ue){Pe.releaseProgram(Ue)}),(y.isShaderMaterial||y.isNodeMaterial)&&Pe.releaseShaderCache(y))}this.renderBufferDirect=function(y,J,Ue,ve,Ce,mt){J===null&&(J=ft);let Et=Ce.isMesh&&Ce.matrixWorld.determinantAffine()<0,xt=dt(y,J,Ue,ve,Ce);ae.setMaterial(ve,Et);let Tt=Ue.index,Ut=1;if(ve.wireframe===!0){if(Tt=V.getWireframeAttribute(Ue),Tt===void 0)return;Ut=2}let Vt=Ue.drawRange,en=Ue.attributes.position,Pt=Vt.start*Ut,jt=(Vt.start+Vt.count)*Ut;mt!==null&&(Pt=Math.max(Pt,mt.start*Ut),jt=Math.min(jt,(mt.start+mt.count)*Ut)),Tt!==null?(Pt=Math.max(Pt,0),jt=Math.min(jt,Tt.count)):en!=null&&(Pt=Math.max(Pt,0),jt=Math.min(jt,en.count));let En=jt-Pt;if(En<0||En===1/0)return;qe.setup(Ce,ve,xt,Ue,Tt);let dn,hn=De;if(Tt!==null&&(dn=v.get(Tt),hn=he,hn.setIndex(dn)),Ce.isMesh)ve.wireframe===!0?(ae.setLineWidth(ve.wireframeLinewidth*ce()),hn.setMode(P.LINES)):hn.setMode(P.TRIANGLES);else if(Ce.isLine){let ln=ve.linewidth;ln===void 0&&(ln=1),ae.setLineWidth(ln*ce()),Ce.isLineSegments?hn.setMode(P.LINES):Ce.isLineLoop?hn.setMode(P.LINE_LOOP):hn.setMode(P.LINE_STRIP)}else Ce.isPoints?hn.setMode(P.POINTS):Ce.isSprite&&hn.setMode(P.TRIANGLES);if(Ce.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))hn.renderMultiDraw(Ce._multiDrawStarts,Ce._multiDrawCounts,Ce._multiDrawCount);else{let ln=Ce._multiDrawStarts,At=Ce._multiDrawCounts,Un=Ce._multiDrawCount,rn=Tt?v.get(Tt).bytesPerElement:1,li=We.get(ve).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)li.setValue(P,"_gl_DrawID",Rn),hn.render(ln[Rn]/rn,At[Rn])}else if(Ce.isInstancedMesh)hn.renderInstances(Pt,En,Ce.count);else if(Ue.isInstancedBufferGeometry){let ln=Ue._maxInstanceCount!==void 0?Ue._maxInstanceCount:1/0,At=Math.min(Ue.instanceCount,ln);hn.renderInstances(Pt,En,At)}else hn.render(Pt,En)};function z(y,J,Ue,ve){de!==null&&y.isNodeMaterial&&de.setObject(ve,y),Q===!0&&Se.setState(y,Ue,!1),y.transparent===!0&&y.side===Dt&&y.forceSinglePass===!1?(y.side=bn,y.needsUpdate=!0,ct(y,J,ve),y.side=Ms,y.needsUpdate=!0,ct(y,J,ve),y.side=Dt):ct(y,J,ve)}this.compile=function(y,J,Ue=null){Ue===null&&(Ue=y),de!==null&&de.renderStart(y,J,Ue),E=pe.get(Ue),E.init(J),C.push(E),Ue.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(J.layers)&&(E.pushLight(Ce),Ce.castShadow&&E.pushShadow(Ce))}),y!==Ue&&y.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(J.layers)&&(E.pushLight(Ce),Ce.castShadow&&E.pushShadow(Ce))}),E.setupLights(),de!==null&&de.updateLights(E.state.lightsArray),Re=this.localClippingEnabled,Q=Se.init(this.clippingPlanes,Re),Q===!0&&Se.setGlobalState(this.clippingPlanes,J),de!==null&&et.render(E.state.shadowsArray,Ue,J);let ve=new Set;return y.traverse(function(Ce){if(!(Ce.isMesh||Ce.isPoints||Ce.isLine||Ce.isSprite))return;let mt=Ce.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let xt=mt[Et];z(xt,Ue,J,Ce),ve.add(xt)}else z(mt,Ue,J,Ce),ve.add(mt)}),E=C.pop(),de!==null&&de.renderEnd(),ve},this.compileAsync=function(y,J,Ue=null){let ve=this.compile(y,J,Ue);return new Promise(Ce=>{function mt(){if(ve.forEach(function(Et){let Tt=We.get(Et).currentProgram;(Tt===void 0||Tt.isReady())&&ve.delete(Et)}),ve.size===0){Ce(y);return}setTimeout(mt,10)}ye.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let X=null;function K(y){X&&X(y)}function j(){Fe.stop()}function q(){Fe.start()}let Fe=new Gf;Fe.setAnimationLoop(K),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(y){X=y,tt.setAnimationLoop(y),y===null?Fe.stop():Fe.start()},tt.addEventListener("sessionstart",j),tt.addEventListener("sessionend",q),this.render=function(y,J){if(J!==void 0&&J.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(re===!0)return;de!==null&&de.renderStart(y,J);let Ue=tt.enabled===!0&&tt.isPresenting===!0,ve=Z!==null&&(Ve===null||Ue)&&Z.begin(D,Ve);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(J),J=tt.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,J,Ve),E=pe.get(y,C.length),E.init(J),E.state.textureUnits=$e.getTextureUnits(),C.push(E),Me.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?fe.setFromArrayCamera(J):oe.setFromProjectionMatrix(Me,vi,J.reversedDepth),Re=this.localClippingEnabled,Q=Se.init(this.clippingPlanes,Re),U=Qe.get(y,_.length),U.init(),_.push(U),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let Et=D.xr.getDepthSensingMesh();Et!==null&&je(Et,J,-1/0,D.sortObjects)}je(y,J,0,D.sortObjects),U.finish(),de!==null&&de.updateLights(E.state.lightsArray),D.sortObjects===!0&&U.sort(W,ne),te=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,te&&lt.addToRenderList(U,y),this.info.autoReset===!0&&this.info.reset(),Q===!0&&Se.beginShadows();let Ce=E.state.shadowsArray;if(et.render(Ce,y,J),Q===!0&&Se.endShadows(),(ve&&Z.hasRenderPass())===!1){let Et=U.opaque,xt=U.transmissive;if(E.setupLights(),J.isArrayCamera){let Tt=J.cameras;if(xt.length>0)for(let Ut=0,Vt=Tt.length;Ut<Vt;Ut++){let en=Tt[Ut];gt(Et,xt,y,en)}te&&lt.render(y);for(let Ut=0,Vt=Tt.length;Ut<Vt;Ut++){let en=Tt[Ut];me(U,y,en,en.viewport)}}else xt.length>0&&gt(Et,xt,y,J),te&&lt.render(y),me(U,y,J)}Ve!==null&&Oe===0&&($e.updateMultisampleRenderTarget(Ve),$e.updateRenderTargetMipmap(Ve)),ve&&Z.end(D),y.isScene===!0&&y.onAfterRender(D,y,J),qe.resetDefaultState(),A=-1,B=null,C.pop(),C.length>0?(E=C[C.length-1],$e.setTextureUnits(E.state.textureUnits),Q===!0&&Se.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?U=_[_.length-1]:U=null,de!==null&&de.renderEnd()};function je(y,J,Ue,ve){if(y.visible===!1)return;if(y.layers.test(J.layers)){if(y.isGroup)Ue=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(J);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Et=J.isArrayCamera?fe:oe;if(!y.frustumCulled||y.intersectsFrustum(Et)){ve&&Ge.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Me);let xt=Ae.update(y),Tt=y.material;Tt.visible&&U.push(y,xt,Tt,Ue,Ge.z,null,J)}}else if(y.isMesh||y.isLine||y.isPoints){let Et=J.isArrayCamera?fe:oe;if(!y.frustumCulled||y.intersectsFrustum(Et)){let xt=Ae.update(y),Tt=y.material;if(ve&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ge.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ge.copy(xt.boundingSphere.center)),Ge.applyMatrix4(y.matrixWorld).applyMatrix4(Me)),Array.isArray(Tt)){let Ut=xt.groups;for(let Vt=0,en=Ut.length;Vt<en;Vt++){let Pt=Ut[Vt],jt=Tt[Pt.materialIndex];jt&&jt.visible&&U.push(y,xt,jt,Ue,Ge.z,Pt,J)}}else Tt.visible&&U.push(y,xt,Tt,Ue,Ge.z,null,J)}}}let mt=y.children;for(let Et=0,xt=mt.length;Et<xt;Et++)je(mt[Et],J,Ue,ve)}function me(y,J,Ue,ve){let{opaque:Ce,transmissive:mt,transparent:Et}=y;E.setupLightsView(Ue),Q===!0&&Se.setGlobalState(D.clippingPlanes,Ue),ve&&ae.viewport(Y.copy(ve)),Ce.length>0&&Ne(Ce,J,Ue),mt.length>0&&Ne(mt,J,Ue),Et.length>0&&Ne(Et,J,Ue),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function gt(y,J,Ue,ve){if((Ue.isScene===!0?Ue.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ve.id]===void 0){let Pt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ve.id]=new mi(1,1,{generateMipmaps:!0,type:Pt?Li:ci,minFilter:ks,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let mt=E.state.transmissionRenderTarget[ve.id],Et=ve.viewport||Y;mt.setSize(Et.z*D.transmissionResolutionScale,Et.w*D.transmissionResolutionScale);let xt=D.getRenderTarget(),Tt=D.getActiveCubeFace(),Ut=D.getActiveMipmapLevel();D.setRenderTarget(mt),D.getClearColor(N),R=D.getClearAlpha(),R<1&&D.setClearColor(16777215,.5),D.clear(),te&&lt.render(Ue);let Vt=D.toneMapping;D.toneMapping=Hi;let en=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),E.setupLightsView(ve),Q===!0&&Se.setGlobalState(D.clippingPlanes,ve),Ne(y,Ue,ve),$e.updateMultisampleRenderTarget(mt),$e.updateRenderTargetMipmap(mt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let jt=0,En=J.length;jt<En;jt++){let dn=J[jt],{object:hn,geometry:ln,material:At,group:Un}=dn;if(At.side===Dt&&hn.layers.test(ve.layers)){let rn=At.side;At.side=bn,At.needsUpdate=!0,Ze(hn,Ue,ve,ln,At,Un),At.side=rn,At.needsUpdate=!0,Pt=!0}}Pt===!0&&($e.updateMultisampleRenderTarget(mt),$e.updateRenderTargetMipmap(mt))}D.setRenderTarget(xt,Tt,Ut),D.setClearColor(N,R),en!==void 0&&(ve.viewport=en),D.toneMapping=Vt}function Ne(y,J,Ue){let ve=J.isScene===!0?J.overrideMaterial:null;for(let Ce=0,mt=y.length;Ce<mt;Ce++){let Et=y[Ce],{object:xt,geometry:Tt,group:Ut}=Et,Vt=Et.material;Vt.allowOverride===!0&&ve!==null&&(Vt=ve),xt.layers.test(Ue.layers)&&Ze(xt,J,Ue,Tt,Vt,Ut)}}function Ze(y,J,Ue,ve,Ce,mt){de!==null&&Ce.isNodeMaterial&&de.setObject(y,Ce),y.onBeforeRender(D,J,Ue,ve,Ce,mt),y.modelViewMatrix.multiplyMatrices(Ue.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Ce.onBeforeRender(D,J,Ue,ve,y,mt),Ce.transparent===!0&&Ce.side===Dt&&Ce.forceSinglePass===!1?(Ce.side=bn,Ce.needsUpdate=!0,D.renderBufferDirect(Ue,J,ve,Ce,y,mt),Ce.side=Ms,Ce.needsUpdate=!0,D.renderBufferDirect(Ue,J,ve,Ce,y,mt),Ce.side=Dt):D.renderBufferDirect(Ue,J,ve,Ce,y,mt),y.onAfterRender(D,J,Ue,ve,Ce,mt)}function _t(y){let J=0;for(let Ue of y)Ue.texture!==null&&J++;return J}function ct(y,J,Ue){J.isScene!==!0&&(J=ft);let ve=We.get(y),Ce=E.state.lights,mt=E.state.shadowsArray,Et=Ce.state.version,xt=Pe.getParameters(y,Ce.state,mt,J,Ue,E.state.lightProbeGridArray),Tt=Pe.getProgramCacheKey(xt),Ut=ve.programs;ve.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?J.environment:null,ve.fog=J.fog;let Vt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;ve.envMap=I.get(y.envMap||ve.environment,Vt),ve.envMapRotation=ve.environment!==null&&y.envMap===null?J.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",qt),Ut=new Map,ve.programs=Ut,ve.programVariants=new Map);let en=Ut.get(Tt);if(en!==void 0){if(ve.currentProgram===en&&ve.lightsStateVersion===Et)return yt(y,xt),en}else xt.uniforms=Pe.getUniforms(y),de!==null&&y.isNodeMaterial&&de.build(y,Ue,xt),y.onBeforeCompile(xt,D),en=Pe.acquireProgram(xt,Tt),Ut.set(Tt,en),ve.uniforms=xt.uniforms;let Pt=ve.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=Se.uniform),yt(y,xt),ve.needsLights=$t(y),ve.lightsStateVersion=Et,ve.needsLights&&(Pt.ambientLightColor.value=Ce.state.ambient,Pt.sunLights.value=Ce.state.sun,Pt.sunLightShadows.value=Ce.state.sunShadow,Pt.directionalLights.value=Ce.state.directional,Pt.directionalLightShadows.value=Ce.state.directionalShadow,Pt.spotLights.value=Ce.state.spot,Pt.spotLightShadows.value=Ce.state.spotShadow,Pt.rectAreaLights.value=Ce.state.rectArea,Pt.ltc_1.value=Ce.state.rectAreaLTC1,Pt.ltc_2.value=Ce.state.rectAreaLTC2,Pt.pointLights.value=Ce.state.point,Pt.pointLightShadows.value=Ce.state.pointShadow,Pt.hemisphereLights.value=Ce.state.hemi,Pt.sunShadowMatrix.value=Ce.state.sunShadowMatrix,Pt.sunShadowCascade.value=Ce.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Ce.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Ce.state.spotLightMatrix,Pt.spotLightMap.value=Ce.state.spotLightMap,Pt.pointShadowMatrix.value=Ce.state.pointShadowMatrix),ve.numLightProbeGrids=_t(E.state.lightProbeGridArray),ve.currentProgram=en,ve.uniformsList=null,en}function st(y,J,Ue,ve,Ce){let mt=We.get(y),Et=mt.currentProgram.id+","+ve+","+Ce,xt=mt.programVariants.get(Et);return xt===void 0?(xt=ct(y,J,Ue),mt.programVariants.set(Et,xt)):(mt.currentProgram=xt,mt.uniformsList=null,mt.outputColorSpace=ve,mt.toneMapping=Ce),xt}function nt(y){if(y.uniformsList===null){let J=y.currentProgram.getUniforms();y.uniformsList=Pr.seqWithValue(J.seq,y.uniforms)}return y.uniformsList}function yt(y,J){let Ue=We.get(y);Ue.outputColorSpace=J.outputColorSpace,Ue.batching=J.batching,Ue.batchingColor=J.batchingColor,Ue.instancing=J.instancing,Ue.instancingColor=J.instancingColor,Ue.instancingMorph=J.instancingMorph,Ue.skinning=J.skinning,Ue.morphTargets=J.morphTargets,Ue.morphNormals=J.morphNormals,Ue.morphColors=J.morphColors,Ue.morphTargetsCount=J.morphTargetsCount,Ue.numClippingPlanes=J.numClippingPlanes,Ue.numIntersection=J.numClipIntersection,Ue.vertexAlphas=J.vertexAlphas,Ue.vertexTangents=J.vertexTangents,Ue.toneMapping=J.toneMapping}function dt(y,J,Ue,ve,Ce){J.isScene!==!0&&(J=ft),$e.resetTextureUnits();let mt=J.fog,Et=ve.isMeshStandardMaterial||ve.isMeshLambertMaterial||ve.isMeshPhongMaterial?J.environment:null,xt=Ve===null?D.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:an.workingColorSpace,Tt=ve.isMeshStandardMaterial||ve.isMeshLambertMaterial&&!ve.envMap||ve.isMeshPhongMaterial&&!ve.envMap,Ut=I.get(ve.envMap||Et,Tt),Vt=ve.vertexColors===!0&&!!Ue.attributes.color&&Ue.attributes.color.itemSize===4,en=!!Ue.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Pt=!!Ue.morphAttributes.position,jt=!!Ue.morphAttributes.normal,En=!!Ue.morphAttributes.color,dn=Hi;ve.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(dn=D.toneMapping);let hn=Ue.morphAttributes.position||Ue.morphAttributes.normal||Ue.morphAttributes.color,ln=hn!==void 0?hn.length:0,At=We.get(ve),Un=E.state.lights;if(Q===!0&&(Re===!0||y!==B)){let un=y===B&&ve.id===A;Se.setState(ve,y,un)}let rn=!1,li=!1;ve.version===At.__version?At.needsLights&&At.lightsStateVersion!==Un.state.version||Ce.isBatchedMesh&&At.batching===!1||!Ce.isBatchedMesh&&At.batching===!0||Ce.isBatchedMesh&&At.batchingColor===!0&&Ce._colorsTexture===null||Ce.isBatchedMesh&&At.batchingColor===!1&&Ce._colorsTexture!==null||Ce.isInstancedMesh&&At.instancing===!1||!Ce.isInstancedMesh&&At.instancing===!0||Ce.isSkinnedMesh&&At.skinning===!1||!Ce.isSkinnedMesh&&At.skinning===!0||Ce.isInstancedMesh&&At.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&At.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&At.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&At.instancingMorph===!1&&Ce.morphTexture!==null||At.envMap!==Ut||ve.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Se.numPlanes||At.numIntersection!==Se.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==en||At.morphTargets!==Pt||At.morphNormals!==jt||At.morphColors!==En||At.morphTargetsCount!==ln||At.numLightProbeGrids!==_t(E.state.lightProbeGridArray)?rn=!0:(At.outputColorSpace!==xt||At.toneMapping!==dn)&&(li=!0):(rn=!0,At.__version=ve.version);let Rn=At.currentProgram;(rn===!0||li===!0)&&(Rn=li===!0?st(ve,J,Ce,xt,dn):ct(ve,J,Ce),de&&ve.isNodeMaterial&&de.onUpdateProgram(ve,Rn,At));let Es=!1,hi=!1,xi=!1,nn=Rn.getUniforms(),Fn=At.uniforms;if(ae.useProgram(Rn.program)&&(Es=!0,hi=!0,xi=!0),ve.id!==A&&(A=ve.id,hi=!0),Es||B!==y){ae.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),nn.setValue(P,"projectionMatrix",y.projectionMatrix),nn.setValue(P,"viewMatrix",y.matrixWorldInverse);let Tn=nn.map.cameraPosition;Tn!==void 0&&Tn.setValue(P,Ye.setFromMatrixPosition(y.matrixWorld)),Le.logarithmicDepthBuffer&&nn.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&nn.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),B!==y&&(B=y,hi=!0,xi=!0)}if(At.needsLights&&(Un.state.sunShadowMap.length>0&&nn.setValue(P,"sunShadowMap",Un.state.sunShadowMap,$e),Un.state.directionalShadowMap.length>0&&nn.setValue(P,"directionalShadowMap",Un.state.directionalShadowMap,$e),Un.state.spotShadowMap.length>0&&nn.setValue(P,"spotShadowMap",Un.state.spotShadowMap,$e),Un.state.pointShadowMap.length>0&&nn.setValue(P,"pointShadowMap",Un.state.pointShadowMap,$e)),Ce.isSkinnedMesh){nn.setOptional(P,Ce,"bindMatrix"),nn.setOptional(P,Ce,"bindMatrixInverse");let un=Ce.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),nn.setValue(P,"boneTexture",un.boneTexture,$e))}Ce.isBatchedMesh&&(nn.setOptional(P,Ce,"batchingTexture"),nn.setValue(P,"batchingTexture",Ce._matricesTexture,$e),nn.setOptional(P,Ce,"batchingIdTexture"),nn.setValue(P,"batchingIdTexture",Ce._indirectTexture,$e),nn.setOptional(P,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&nn.setValue(P,"batchingColorTexture",Ce._colorsTexture,$e));let ei=Ue.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&G.update(Ce,Ue,Rn),(hi||At.receiveShadow!==Ce.receiveShadow)&&(At.receiveShadow=Ce.receiveShadow,nn.setValue(P,"receiveShadow",Ce.receiveShadow)),(ve.isMeshStandardMaterial||ve.isMeshLambertMaterial||ve.isMeshPhongMaterial)&&ve.envMap===null&&J.environment!==null&&(Fn.envMapIntensity.value=J.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=y_()),hi){if(nn.setValue(P,"toneMappingExposure",D.toneMappingExposure),At.needsLights&&bt(Fn,xi),mt&&ve.fog===!0&&it.refreshFogUniforms(Fn,mt),it.refreshMaterialUniforms(Fn,ve,F,L,E.state.transmissionRenderTarget[y.id]),At.needsLights&&At.numLightProbeGrids>0){let un=T,Tn=0;for(let ui of E.state.lightProbeGridArray)ui.texture!==null&&(un.textures[Tn]=ui.texture,un.min[Tn]=ui.boundingBox.min,un.max[Tn]=ui.boundingBox.max,un.resolution[Tn]=ui.resolution,un.intensity[Tn]=ui.intensity,Tn++);for(let ui in un)un[ui].length=Tn;Fn.probesSH.value=un.textures,Fn.probesMin.value=un.min,Fn.probesMax.value=un.max,Fn.probesResolution.value=un.resolution,Fn.probesIntensity.value=un.intensity}Pr.upload(P,nt(At),Fn,$e)}if(ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(Pr.upload(P,nt(At),Fn,$e),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&nn.setValue(P,"center",Ce.center),nn.setValue(P,"modelViewMatrix",Ce.modelViewMatrix),nn.setValue(P,"normalMatrix",Ce.normalMatrix),nn.setValue(P,"modelMatrix",Ce.matrixWorld),ve.uniformsGroups!==void 0){let un=ve.uniformsGroups;for(let Tn=0,ui=un.length;Tn<ui;Tn++){let Ur=un[Tn];rt.update(Ur,Rn),rt.bind(Ur,Rn)}}return Rn}function bt(y,J){y.ambientLightColor.needsUpdate=J,y.sunLights.needsUpdate=J,y.sunLightShadows.needsUpdate=J,y.directionalLights.needsUpdate=J,y.directionalLightShadows.needsUpdate=J,y.pointLights.needsUpdate=J,y.pointLightShadows.needsUpdate=J,y.spotLights.needsUpdate=J,y.spotLightShadows.needsUpdate=J,y.rectAreaLights.needsUpdate=J,y.hemisphereLights.needsUpdate=J}function $t(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ke},this.getActiveMipmapLevel=function(){return Oe},this.getRenderTarget=function(){return Ve},this.setRenderTargetTextures=function(y,J,Ue){let ve=We.get(y);ve.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),We.get(y.texture).__webglTexture=J,We.get(y.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:Ue,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,J){let Ue=We.get(y);Ue.__webglFramebuffer=J,Ue.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(y,J=0,Ue=0){Ve=y,ke=J,Oe=Ue;let ve=null,Ce=!1,mt=!1;if(y){let xt=We.get(y);if(xt.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(P.FRAMEBUFFER,xt.__webglFramebuffer),Y.copy(y.viewport),k.copy(y.scissor),xe=y.scissorTest,ae.viewport(Y),ae.scissor(k),ae.setScissorTest(xe),A=-1;return}else if(xt.__webglFramebuffer===void 0)$e.setupRenderTarget(y);else if(xt.__hasExternalTextures)$e.rebindTextures(y,We.get(y.texture).__webglTexture,We.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Vt=y.depthTexture;if(xt.__boundDepthTexture!==Vt){if(Vt!==null&&We.has(Vt)&&(y.width!==Vt.image.width||y.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(y)}}let Tt=y.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(mt=!0);let Ut=We.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ut[J])?ve=Ut[J][Ue]:ve=Ut[J],Ce=!0):y.samples>0&&$e.useMultisampledRTT(y)===!1?ve=We.get(y).__webglMultisampledFramebuffer:Array.isArray(Ut)?ve=Ut[Ue]:ve=Ut,Y.copy(y.viewport),k.copy(y.scissor),xe=y.scissorTest}else Y.copy(ge).multiplyScalar(F).round(),k.copy(se).multiplyScalar(F).round(),xe=Te;if(Ue!==0&&(ve=le),ae.bindFramebuffer(P.FRAMEBUFFER,ve)&&ae.drawBuffers(y,ve),ae.viewport(Y),ae.scissor(k),ae.setScissorTest(xe),Ce){let xt=We.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt.__webglTexture,Ue)}else if(mt){let xt=J;for(let Tt=0;Tt<y.textures.length;Tt++){let Ut=We.get(y.textures[Tt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Tt,Ut.__webglTexture,Ue,xt)}}else if(y!==null&&Ue!==0){let xt=We.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xt.__webglTexture,Ue)}A=-1};function at(y){let J=We.get(y);return(J.__readFormat!==y.format||J.__readType!==y.type)&&(J.__readFormat=y.format,J.__readType=y.type,J.__formatReadable=Le.textureFormatReadable(y.format),J.__typeReadable=Le.textureTypeReadable(y.type)),J}this.readRenderTargetPixels=function(y,J,Ue,ve,Ce,mt,Et,xt=0){if(!(y&&y.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ut=ae.getBoundFramebuffer(P.READ_FRAMEBUFFER);ae.bindFramebuffer(P.READ_FRAMEBUFFER,Tt);try{let Vt=y.textures[xt],en=Vt.format,Pt=Vt.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt);let jt=at(Vt);if(jt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=y.width-ve&&Ue>=0&&Ue<=y.height-Ce&&P.readPixels(J,Ue,ve,Ce,Be.convert(en),Be.convert(Pt),mt)}finally{ae.bindFramebuffer(P.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(y,J,Ue,ve,Ce,mt,Et,xt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(J>=0&&J<=y.width-ve&&Ue>=0&&Ue<=y.height-Ce){let Ut=ae.getBoundFramebuffer(P.READ_FRAMEBUFFER);ae.bindFramebuffer(P.READ_FRAMEBUFFER,Tt);let Vt=y.textures[xt],en=Vt.format,Pt=Vt.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt);let jt=at(Vt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let En=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,En),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(J,Ue,ve,Ce,Be.convert(en),Be.convert(Pt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(P.READ_FRAMEBUFFER,Ut);let dn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await af(P,dn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,En),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(En),P.deleteSync(dn),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,J=null,Ue=0){let ve=Math.pow(2,-Ue),Ce=Math.floor(y.image.width*ve),mt=Math.floor(y.image.height*ve),Et=J!==null?J.x:0,xt=J!==null?J.y:0;$e.setTexture2D(y,0),ae.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Ue,0,0,Et,xt,Ce,mt),ae.unbindTexture()},this.copyTextureToTexture=function(y,J,Ue=null,ve=null,Ce=0,mt=0){let Et,xt,Tt,Ut,Vt,en,Pt,jt,En,dn=y.isCompressedTexture?y.mipmaps[mt]:y.image;if(Ue!==null)Et=Ue.max.x-Ue.min.x,xt=Ue.max.y-Ue.min.y,Tt=Ue.isBox3?Ue.max.z-Ue.min.z:1,Ut=Ue.min.x,Vt=Ue.min.y,en=Ue.isBox3?Ue.min.z:0;else{let nn=Math.pow(2,-Ce);Et=Math.floor(y.width*nn),xt=Math.floor(y.height*nn),y.isDataArrayTexture?Tt=dn.depth:y.isData3DTexture?Tt=Math.floor(dn.depth*nn):Tt=1,Ut=0,Vt=0,en=0}ve!==null?(Pt=ve.x,jt=ve.y,En=ve.z):(Pt=0,jt=0,En=0);let hn=Be.convert(J.format),ln=Be.convert(J.type),At;J.isData3DTexture?($e.setTexture3D(J,0),At=P.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($e.setTexture2DArray(J,0),At=P.TEXTURE_2D_ARRAY):($e.setTexture2D(J,0),At=P.TEXTURE_2D),ae.activeTexture(P.TEXTURE0),ae.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,J.flipY),ae.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ae.pixelStorei(P.UNPACK_ALIGNMENT,J.unpackAlignment);let Un=ae.getParameter(P.UNPACK_ROW_LENGTH),rn=ae.getParameter(P.UNPACK_IMAGE_HEIGHT),li=ae.getParameter(P.UNPACK_SKIP_PIXELS),Rn=ae.getParameter(P.UNPACK_SKIP_ROWS),Es=ae.getParameter(P.UNPACK_SKIP_IMAGES);ae.pixelStorei(P.UNPACK_ROW_LENGTH,dn.width),ae.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dn.height),ae.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),ae.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),ae.pixelStorei(P.UNPACK_SKIP_IMAGES,en);let hi=y.isDataArrayTexture||y.isData3DTexture,xi=J.isDataArrayTexture||J.isData3DTexture;if(y.isDepthTexture){let nn=We.get(y),Fn=We.get(J),ei=We.get(nn.__renderTarget),un=We.get(Fn.__renderTarget);ae.bindFramebuffer(P.READ_FRAMEBUFFER,ei.__webglFramebuffer),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Tn=0;Tn<Tt;Tn++)hi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.get(y).__webglTexture,Ce,en+Tn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.get(J).__webglTexture,mt,En+Tn)),P.blitFramebuffer(Ut,Vt,Ut+Et,Vt+xt,Pt,jt,Pt+Et,jt+xt,P.DEPTH_BUFFER_BIT,P.NEAREST);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Ce!==0||y.isRenderTargetTexture||We.has(y)){let nn=We.get(y),Fn=We.get(J);ae.bindFramebuffer(P.READ_FRAMEBUFFER,be),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,ze);for(let ei=0;ei<Tt;ei++)hi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,Ce,en+ei):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,Ce),xi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fn.__webglTexture,mt,En+ei):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Fn.__webglTexture,mt),Ce!==0?P.blitFramebuffer(Ut,Vt,Ut+Et,Vt+xt,Pt,jt,Pt+Et,jt+xt,P.COLOR_BUFFER_BIT,P.NEAREST):xi?P.copyTexSubImage3D(At,mt,Pt,jt,En+ei,Ut,Vt,Et,xt):P.copyTexSubImage2D(At,mt,Pt,jt,Ut,Vt,Et,xt);ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else xi?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(At,mt,Pt,jt,En,Et,xt,Tt,hn,ln,dn.data):J.isCompressedArrayTexture?P.compressedTexSubImage3D(At,mt,Pt,jt,En,dn.width,dn.height,Tt,hn,dn.data):P.texSubImage3D(At,mt,Pt,jt,En,Et,xt,Tt,hn,ln,dn):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,mt,Pt,jt,Et,xt,hn,ln,dn.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,mt,Pt,jt,dn.width,dn.height,hn,dn.data):P.texSubImage2D(P.TEXTURE_2D,mt,Pt,jt,Et,xt,hn,ln,dn);ae.pixelStorei(P.UNPACK_ROW_LENGTH,Un),ae.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rn),ae.pixelStorei(P.UNPACK_SKIP_PIXELS,li),ae.pixelStorei(P.UNPACK_SKIP_ROWS,Rn),ae.pixelStorei(P.UNPACK_SKIP_IMAGES,Es),mt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&P.generateMipmap(At),ae.unbindTexture()},this.initRenderTarget=function(y){We.get(y).__webglFramebuffer===void 0&&$e.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?$e.setTextureCube(y,0):y.isData3DTexture?$e.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?$e.setTexture2DArray(y,0):$e.setTexture2D(y,0),ae.unbindTexture()},this.resetState=function(){ke=0,Oe=0,Ve=null,ae.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}};function jl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new gn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Qf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let M=0;M<o[h].length;++M)d.push(o[h][M][f]);let g=Qf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Qf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?oi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new zn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let M=h.getComponent(f,g);a.setComponent(f+u,g,M)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var v_=new Float64Array(1),Rv=new Int32Array(v_.buffer);var bi=Math.PI/180,$n=Math.SQRT1_2,Kn=200,In=(i,e,t=0)=>new ee(i,t,-e),Nn=(i,e,t)=>i+(e-i)*t,As=(i,e,t)=>Math.max(e,Math.min(t,i)),Ch=(i,e,t)=>{let n=As((i-e)/(t-e),0,1);return n*n*(3-2*n)},Vo=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n};function Nr(i,e,t=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][t%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+e()*.1);s.lineCap="round";let h=(f,d,g,M,p)=>{s.strokeStyle="#4c463e",s.lineWidth=p,s.beginPath(),s.moveTo(f,d),s.quadraticCurveTo(Nn(f,g,.25),Nn(d,M,.6),g,M),s.stroke()};h(a,o,a+(e()-.5)*14,o*.4,15);for(let f=0;f<7;f++)h(a,o*(.72-f*.04),a+(f%2?1:-1)*r*(.14+e()*.22),o*(.5-e()*.22),6);let u=[];for(let f=0;f<34;f++){let d=e(),g=Nn(l+34,c,d),M=r*.5*Math.sin(Math.PI*As(.24+d*.66,0,1))**.7-34,p=a+(e()*2-1)*Math.max(8,M),m=26+e()*28;u.push([p,g,m])}u.sort((f,d)=>d[1]-f[1]);for(let[f,d,g]of u)for(let M=0;M<230;M++){let p=e()*6.283,m=Math.sqrt(e())*g,S=Math.cos(p)*m,w=Math.sin(p)*m*.8,T=(-S*.5-w)/g*.5+.4+(1-d/o)*.2+(e()-.5)*.34;s.fillStyle=n[As(Math.floor(T*5),0,4)],s.fillRect(f+S,d+w,1.6+e()*3,1.4+e()*2.6)}s.globalCompositeOperation="destination-out";for(let f=0;f<40;f++)s.beginPath(),s.ellipse(e()*r,Nn(l,c,e()),1.5+e()*4,1.5+e()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function Hs(i,e,t=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(t?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let u=Nn(a,r*.93,e()),f=e()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,u),n.lineTo(o+f*(10+e()*34),u-3+e()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+e()*.03)){let u=1-h/a,f=s*.47*Math.min(1,.26+1.25*(1-u))*(u<.16?.72:1);for(let d of[-1,1]){if(e()<.17)continue;let g=f*(.32+e()**.8*.68),M=g*(.04+e()*.34),p=e()*16-8,m=S=>[o+d*S*g,h+p*S+S*8-S*S*M];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-u*.6),n.beginPath(),n.moveTo(o,h);for(let S=.25;S<=1;S+=.25)n.lineTo(...m(S));n.stroke();for(let S=.16;S<=1;S+=6.5/g){let[w,T]=m(S);c.push([w,T,6+7*Math.sin(Math.PI*Math.min(1,S*.9+.08))])}}c.push([o,h-3,8])}for(let[h,u,f]of c)for(let d=0;d<30;d++){let g=(e()*2-1)*f*1.35,M=(e()*1.1-.8)*f*.8,p=.42-M/f*.5+(e()-.5)*.4-g/f*.08,m=-Math.PI/2+(e()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][As(Math.floor(p*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+g,u+M),n.lineTo(h+g+Math.cos(m)*6.5,u+M+Math.sin(m)*6.5),n.stroke()}})}function Ws(i,e,t,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-e()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Nn(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=e()*6.2832,h=Math.sqrt(e()),u=h*r*.48*a(c),f=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,d=.56-h*.28+f+Math.cos(c+2.3)*h*.16+(e()-.5)*.3;s.fillStyle=t[As(Math.floor(d*5),0,4)],s.fillRect(r/2+Math.cos(c)*u,r/2+Math.sin(c)*u,2+e()*3,2+e()*3)}})}function Ih(i,e,t=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*bi)*o,Math.cos(a*bi)*o];for(let o of[e*.35,e*.65,e*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*t,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,u=Math.atan2(a.x-c,-a.z-h),f=n.map(([g,M])=>[Math.atan2(g-c,M-h),Math.hypot(g-c,M-h)]),d=(g,M)=>Math.abs(((g-M)/bi+540)%360-180);return l.map(([g,M,p])=>{let m=g.x-c,S=-g.z-h,w=Math.hypot(m,S),T=Math.atan2(m,S);if(w<120&&d(T,u)<85||w<M*.9)return!0;let U=Math.atan(M*.5/w)/bi+1.5;return f.some(([E,_])=>w<_&&d(T,E)<U&&o.y*(1-w/_)<g.y+p*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((u,f)=>u||h[f]))}}function jf({S:i,pol:e,add:t,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:u,link:f,pipe:d,box:g,offOf:M,alongOf:p,later:m,woods:S,cross:w,flagpole:T}){let U=(te,ce={})=>n(te,{side:Dt,...ce}),E=(te,ce)=>[(te-ce)*$n,(te+ce)*$n],_=(te,ce)=>E((945-ce)*.2404,(1012-te)*.2404),C=(te,ce)=>E((1166-ce)*.961,(572-te)*.961),Z=(te,ce)=>-10.5*Ch(M(-1,te,ce),41,70)*(1-Ch(p(-1,te,ce),215,290))*(1-Ch(-p(-1,te,ce),16,54)),D=(te,ce,P=0)=>In(te,ce,P+Z(te,ce)),re=(te,ce)=>[(-112-ce-te)*$n,(-88-ce+te)*$n],de=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(te=>re(...te)),le=[[400,-306],[450,-309],[510,-319],[580,-338]].map(te=>re(...te)),be=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(te=>_(...te)),ze=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(te=>_(...te)),ke=(te,ce,P,Ie,ye)=>{let Le=[];for(let[ae,_e,We]of[[P-ye,ce+ye,-90],[P-ye,Ie-ye,0],[te+ye,Ie-ye,90],[te+ye,ce+ye,180]])for(let $e=0;$e<=8;$e++){let I=(We+$e*11.25)*bi;Le.push(C(ae+Math.cos(I)*ye,_e+Math.sin(I)*ye))}return Le},Oe=ke(630,852,1030,1256,74),Ve=ke(648,874,1012,1238,58),A=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(te=>C(...te)),B=(te,ce)=>C(992-ce/.961,1039-te/.961),Y=[C(772,1259.5),...ke(626.5,848.5,1033.5,1259.5,77).slice(18),C(802,848.5)],k=[18.2,-56.8],xe=(()=>{let te=(ce,P)=>{let Ie=[];for(let ye=1;ye<ce.length;ye++){let[Le,ae]=[ce[ye-1],ce[ye]],_e=Math.ceil(Math.hypot(ae[0]-Le[0],ae[1]-Le[1])*4);Ie.push(Le);for(let We=0;We<=_e;We++){let $e=[Nn(Le[0],ae[0],We/_e),Nn(Le[1],ae[1],We/_e)];if(Math.hypot($e[0]-k[0],$e[1]-k[1])<P)return Ie.push($e),Ie}}return Ie};return[te(Y,5),te([...Y].reverse(),5)]})(),N=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([te,ce,P,Ie,ye])=>{let[Le,ae]=[-(te+ce)*$n,(te-ce)*$n];return{x:Le,y:ae,r:P,q:Ie,t:ye}}),R=(te,ce=-45,P=45,Ie=30)=>Array.from({length:Ie+1},(ye,Le)=>e(te,Nn(ce,P,Le/Ie)));{let Ie=r(2048,2048,(_e,We)=>{let $e=We/1100,I=(pe,Se)=>[(pe- -550)*$e,We-(Se- -430)*$e],v=pe=>{_e.beginPath(),pe.forEach((Se,et)=>_e[et?"lineTo":"moveTo"](...I(...Se))),_e.closePath()},V=(pe,Se,et=0)=>{if(v(pe),_e.fillStyle=Se,_e.fill(),et){_e.strokeStyle=Se,_e.lineJoin="round";for(let[lt,G]of[[1,.5],[2,.25]])_e.globalAlpha=G,_e.lineWidth=et*lt*$e,_e.stroke();_e.globalAlpha=1}},Ae=(pe,Se,et,lt,G,De,he,Be,qe)=>{for(let rt=0;rt<pe;rt++){let vt=Nn(lt,De,o()),tt=Nn(G,he,o());if(qe&&!qe(vt,tt))continue;let[Ot,It]=I(vt,tt);_e.globalAlpha=et*(.4+o()*.6),_e.fillStyle=Se[Math.floor(o()*Se.length)],_e.fillRect(Ot,It,(.5+o()*Be)*$e,(.5+o()*Be*.7)*$e)}_e.globalAlpha=1},Pe=(pe,Se,et)=>{_e.strokeStyle=Se,_e.lineWidth=et*$e,_e.lineCap=_e.lineJoin="round",_e.beginPath(),pe.forEach((lt,G)=>_e[G?"lineTo":"moveTo"](...I(...lt))),_e.stroke()};_e.fillStyle="#465026",_e.fillRect(0,0,We,We),Ae(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let pe of N){let[Se,et]=I(pe.x,pe.y);_e.save(),_e.translate(Se,et),_e.rotate(pe.t);for(let[lt,G]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])_e.beginPath(),_e.ellipse(0,0,pe.r*lt*$e,pe.q*lt*$e,0,0,7),_e.fillStyle=G,_e.fill();_e.restore()}let it=(pe,Se)=>Se.map(([et,lt])=>[pe*(et+pe*pe*lt)*$n,(et-lt)*$n]);V([...it(-1,[[24,40],[70,40],[Kn,26]]),...R(Kn+13),...it(1,[[Kn,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),Ae(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(pe,Se)=>Math.hypot(pe,Se)<230&&Se>8),V([...it(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...it(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),Ae(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(pe,Se)=>M(1,pe,Se)>24&&M(1,pe,Se)<44&&pe>0||M(-1,pe,Se)>21&&M(-1,pe,Se)<42&&pe<0||Se<-20&&Math.abs(pe)<26),Pe([[6,-50],k,[23,-61]],"#8b8272",11),Pe([[8,-51],k,[23,-61]],"#968c7a",6),V(Oe,"#4d4a48"),V(Ve,"#587530"),Ae(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(pe,Se)=>Vo(Ve,pe,Se));for(let pe of[[-207,207],[181,181]])Pe([B(Math.sign(pe[0])*60,60),B(...pe)],"#f1eee2",.9);Pe(A,"#b3a78f",25),Pe(A,"#77756f",15),Pe([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(pe=>_(...pe)),"#8f8a5c",11);let Qe="#a89b82";Pe(le,"#8f8571",33),Pe(le,"#a0978a",25),V(de,"#978d7b",4);{let pe=de.map(G=>G[0]),Se=de.map(G=>G[1]),et=[Math.min(...pe),Math.min(...Se),Math.max(...pe),Math.max(...Se)],lt=(G,De)=>Vo(de,G,De);_e.save(),v(de),_e.clip();for(let G=0;G<90;G++){let[De,he]=I(Nn(et[0],et[2],o()),Nn(et[1],et[3],o())),Be=(7+o()*20)*$e,qe=_e.createRadialGradient(De,he,0,De,he,Be),rt=G%3?"124,108,84":"186,177,162";qe.addColorStop(0,`rgba(${rt},.34)`),qe.addColorStop(1,`rgba(${rt},0)`),_e.fillStyle=qe,_e.fillRect(De-Be,he-Be,Be*2,Be*2)}for(let G of[-9,-3.6,2.2,7.6])Pe([[430,-304+G*.6],[300,-300+G],[215,-292+G],[212+G,-262],[208+G,-220],[214+G,-186]].map(De=>re(...De)),"rgba(196,188,174,.17)",3.4);_e.restore(),Ae(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...et,1.3,lt),Ae(700,["#5f6b34","#77803f"],.5,...et,3,(G,De)=>lt(G,De)&&!lt(G+7,De)|!lt(G-7,De)|!lt(G,De+7)|!lt(G,De-7))}V(be,Qe,3),V(ze,"#b09f7f",2.5);for(let pe of[be,ze]){let Se=pe.map(lt=>lt[0]),et=pe.map(lt=>lt[1]);Ae(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Se),Math.min(...et),Math.max(...Se),Math.max(...et),1.6,(lt,G)=>Vo(pe,lt,G))}});Ie.anisotropy=8;let ye=150,Le=new Sn(1100,1100,ye,ye);Le.rotateX(-Math.PI/2);let ae=Le.attributes.position;for(let _e=0;_e<ae.count;_e++){let We=ae.getX(_e)+-550+550,$e=-ae.getZ(_e)+-430+1100/2,I=D(We,$e,-.25);ae.setXYZ(_e,I.x,I.y,I.z)}Le.computeVertexNormals(),t(Le,new Qt({map:Ie,roughness:1}),!1)}{let te=N.map(P=>[D(P.x,P.y,.02),P.r*.97,1,P.q*.97,P.t]),ce=new rs(1,28);ce.rotateX(-Math.PI/2),c(ce,n("#56696b",{roughness:.12,metalness:.55}),te)}{let ce=4.452173913043478,P=r(1024,1024,(V,Ae)=>{let Pe=(De,he)=>[(De+115)*ce,Ae-(he+34)*ce],it=(De,he,Be,qe)=>{V.beginPath(),V.arc(...Pe(De,he),Be*ce,0,7),V.fillStyle=qe,V.fill()},Qe=(De,he,Be)=>{V.strokeStyle=he,V.lineWidth=Be*ce,V.lineCap=V.lineJoin="round",V.beginPath(),De.forEach((qe,rt)=>V[rt?"lineTo":"moveTo"](...Pe(...qe))),V.stroke()},pe="#a08c6e",Se="#5b7932",lt=11,G=()=>(lt=lt*16807%2147483647)/2147483647;V.clearRect(0,0,Ae,Ae),V.save(),V.beginPath();for(let[De,he]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())V[De?"lineTo":"moveTo"](...Pe(...he));V.closePath(),V.clip(),it(0,60.5,91,pe),V.restore(),it(0,0,13,pe),V.save(),V.beginPath();for(let[De,he]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())V[De?"lineTo":"moveTo"](...Pe(...he));V.closePath(),V.fillStyle=Se,V.fill(),V.clip();for(let De of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])it(...De,13,pe);V.restore(),it(0,60.5,9,pe),V.globalCompositeOperation="source-atop";for(let De=0;De<15e3;De++)V.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][De%4],V.globalAlpha=.1+G()*.16,V.fillRect(G()*Ae,G()*Ae,1+G()*4,1+G()*3);V.globalAlpha=1,V.globalCompositeOperation="source-over";for(let De of[-1,1])Qe([[De*4.5,4.5],[De*90,90]],"#f4f1e6",.6),V.strokeStyle="#f4f1e6",V.lineWidth=.4*ce,V.strokeRect(...Pe(De>0?1.4:-5.4,3),4*ce,6*ce)});P.anisotropy=8;let Ie=(V,Ae,Pe)=>In(...B(V,Ae),Pe),ye=t(s([[Ie(-115,-34,-.12),Ie(115,-34,-.12),Ie(115,196,-.12),Ie(-115,196,-.12)]],()=>[0,0,1,1]),new Qt({map:P,roughness:1,transparent:!0,side:Dt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);ye.renderOrder=-1;let Le=n("#f6f4ee"),ae=(V,Ae)=>-Math.atan2(Ae.z-V.z,Ae.x-V.x),_e=ae(Ie(0,0,0),Ie(9,9,0));for(let V of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Ie(...V,.1),1.4,.3,1.4,_e,Le);h(Ie(0,.7,-.02),1.4,.1,1.4,_e-Math.PI/4,Le),h(Ie(0,60.5,.35),2,.12,.5,_e-Math.PI/4,Le);let We=n("#c9c6bd"),$e=n("#8f7a5c"),I=[],v=(V,Ae,Pe,it)=>Ie(V*(Ae+Pe)*$n,(Ae-Pe)*$n,it);for(let V of[-1,1]){let Ae=ae(v(V,0,0,0),v(V,9,0,0));h(v(V,54,29,0),33,.5,8,Ae,We),h(v(V,54,31,1.75),27,.2,1.3,Ae,$e),h(v(V,54,31.8,2.75),27,.8,.16,Ae,$e);for(let Pe of[-12,-4,4,12])I.push([v(V,54+Pe,31.2,1.1),.2,1.6,1,Ae])}c(g,d,I),u([[-19,3],[-9,-14],[9,-14],[19,3]].map(V=>Ie(...V,0)),14,d,.2);for(let V of xe)u(V.map(Ae=>In(...Ae)),6,d,.32)}u(R(Kn+.3).map(te=>In(...te)),4,d,.17);let b=(te,ce)=>te>0?28-(ce-1)*.015:25.4-(ce-1)*.1;for(let[te,ce,P]of[[1,21,45],[-1,24,48]]){let Ie=ye=>l(te,ye,b(te,ye));u([In(...e(Kn+.3,45*te)),Ie(Kn),Ie(P)],4,d,.17),u([Ie(ce),Ie(6)],5,d,.17)}c(new Gt(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(te=>[In(...e(Kn+.6,45*te),9),.2,18,.2]));{let te=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],ce=te.map(()=>[]),P=96;te.forEach((Ie,ye)=>{P+=9.6;let Le=b(-1,P)-.35,ae=l(-1,P,Le,2.1);h(ae,8,3.1,.18,Math.PI*.75,n(Ie,{roughness:.6}),!1);for(let _e=0;_e<2;_e++)ce[ye].push([l(-1,P,Le-.13,2.6-_e*.95),_e?4.2:6,.34,.06,Math.PI*.75])}),c(g,n("#39424d"),ce.filter((Ie,ye)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(te[ye])).flat()),c(g,n("#efece0"),ce.filter((Ie,ye)=>["#2f55a5","#b33a30","#2c6a45"].includes(te[ye])).flat())}{let ce=[[-26.4*$n,-24.4*$n],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*$n,-27*$n]],P=14,Ie=(Le,ae,_e,We=0)=>In(Nn(ce[Le][0],ce[Le+1][0],ae),Nn(ce[Le][1],ce[Le+1][1],ae)+We,_e),ye=[];u(ce.map(Le=>In(...Le)),P,d,.2),u(ce.map(Le=>In(Le[0],Le[1])),7,d,.14);for(let Le=0;Le<4;Le++){ye.push([Ie(Le,0,P),Ie(Le,1,P),Ie(Le,1,P+3.2,3.6),Ie(Le,0,P+3.2,3.6)]);let ae=Ie(Le,0,.75,.15),_e=Ie(Le,1,.75,.15),We=ae.clone().lerp(_e,.5);h(We,ae.distanceTo(_e),1.5,.2,-Math.atan2(_e.z-ae.z,_e.x-ae.x),n("#7d8a78"))}t(s(ye,()=>[0,0,4,1.6]),f,!1,!1)}let L=(()=>{let te=r(256,64,(ce,P,Ie)=>{ce.fillStyle="#c3c7c4",ce.fillRect(0,0,P,Ie);for(let ye=0;ye<P;ye+=8)ce.fillStyle="rgba(255,255,255,.35)",ce.fillRect(ye,0,2,Ie),ce.fillStyle="rgba(40,48,50,.28)",ce.fillRect(ye+4,0,2,Ie);for(let ye=0;ye<26;ye++)ce.fillStyle=`rgba(120,84,52,${o()*.16})`,ce.fillRect(o()*P,o()*Ie,6+o()*22,2+o()*5)});return te.wrapS=Cn,new Qt({map:te,side:Dt,roughness:.55,metalness:.35})})();for(let[te,ce,P,Ie]of[[1,21,45,27.4],[-1,24,48,21.6]]){let ye=Ie+8.6,Le=Math.PI/2-te*Math.PI/4,ae=(Ae,Pe,it)=>l(te,Ae,Pe,it),_e=(Ae,Pe,it,Qe,pe,Se)=>[ae(Ae,it,pe),ae(Pe,Qe,pe),ae(Pe,Qe,Se),ae(Ae,it,Se)],We=P-ce,$e=(ce+P)/2;t(s([_e(ce,P,ye,ye,0,6.9)],()=>[0,0,We/3,2.3]),f,!1,!1),t(s([_e(ce,ce,Ie,ye,0,7.4),_e(P,P,Ie,ye,0,7.4)],()=>[0,0,2.9,2.4]),f,!1,!1),t(s([_e(ce,P-5,Ie,Ie,0,6),_e(ce,P,Ie,Ie,6,7.7)],Ae=>Ae?[0,0,We/3,.55]:[0,0,We/3-1.2,2]),f,!1,!1);let I=[],v=4;for(let Ae=0;Ae<=v;Ae++)for(let[Pe,it]of[[Ie,7.8],[ye,7]])I.push([ae(Ae===3&&Pe===Ie?P-5:Nn(ce,P,Ae/v),Pe,it/2),.16,it,.16]);c(new Gt(1,1,1,7),d,I),c(g,d,[[ae($e,Ie,6),We,.16,.16,Le],[ae($e,Ie,7.7),We,.18,.18,Le],[ae($e,ye,6.95),We,.18,.18,Le],[ae($e,ye,3.4),We,.13,.13,Le],[ae(ce,(Ie+ye)/2,3.4),.13,.13,8.6,Le],[ae(P,(Ie+ye)/2,3.4),.13,.13,8.6,Le]]),t(s([[ae(ce-.9,Ie-1.4,8.15),ae(P+.9,Ie-1.4,8.15),ae(P+.9,ye+.9,6.95),ae(ce-.9,ye+.9,6.95)]],()=>[0,0,3,1]),L,!0),c(g,n("#9aa09e"),[[ae($e,Ie-1.4,8.05),We+1.8,.3,.12,Le]]),h(ae($e,ye-1.5,1.65),We-2,.22,1.15,Le,n("#8c7458")),c(g,d,[-.4,-.13,.13,.4].map(Ae=>[ae($e+Ae*(We-2),ye-1.5,.8),.2,1.6,.9,Le])),h(ae($e,(Ie+ye)/2,.06),We,.12,8.6,Le,n("#aaa79d"),!1);let V=t(new Gt(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);V.position.copy(ae(ce+2,ye-1.4,2.65)),t(new Gt(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(V.position).setY(3.6);for(let Ae=0;Ae<6;Ae++){let Pe=t(new Gt(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][Ae%3],{metalness:.5,roughness:.35}),!1);Pe.position.copy(ae(ce+1+Ae*.5,Ie+.35,1.3)),Pe.rotation.z=.12*te}}{let ye=he=>(he&&m.push(he),he),Le=(he,Be,qe,rt,vt,tt,Ot)=>ye(h(In(he,Be,qe),rt,vt,tt,0,Ot)),ae=(he,Be,qe)=>In(-1+he,-36+Be,qe),_e=U("#f1f1ec",{roughness:.6}),We=n("#4f6fae",{roughness:.8}),$e=n("#8a7660"),I=(()=>{let he=r(256,256,(Be,qe,rt)=>{Be.fillStyle="#2c3a72",Be.fillRect(0,0,qe,rt);for(let vt=0;vt<rt;vt+=16)Be.fillStyle="rgba(0,0,12,.4)",Be.fillRect(0,vt,qe,2.6),Be.fillStyle="rgba(255,255,255,.06)",Be.fillRect(0,vt+3,qe,3)});return new Qt({map:he,roughness:.75,side:Dt})})();Le(-1,-36,.5,20,1,11,n("#8b8a86")),Le(-1,-36,4.4,19,7.4,6.4,We),Le(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let v=(he,Be,qe,rt,vt,tt)=>{let Ot=(It,Mt,qt)=>{let xn=t(It,n(Mt),!0);xn.position.copy(ae(he,Be,qt)),ye(xn)};Ot(new Gt(.62,.78,1.9,12),rt,qe),Ot(new yn(.52,14,10),vt,qe+1.45),Ot(new yn(.56,14,8,0,6.3,0,1.45),tt,qe+1.55)};for(let he of[1,-1]){let Be=(qe,rt,vt)=>ae(he*qe,he*rt,vt);for(let qe of[-1,1])Le(-1+qe*7.2,-36+he*5.2-he*1,4.4,4.6,7.4,2,We);Le(-1,-36+he*5.2-he*1,1.95,10,2.5,2,We),Le(-1,-36+he*5.2-he*1,7.5,10,1.2,2,We),Le(-1,-36+he*5.2-he*1.85,5,9.8,3.8,.1,new Kt({color:"#c99a5a"}));{let qe=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],rt=qe.map(()=>[]);for(let vt of[4.4,5.9]){Le(-1,-36+he*5.2-he*1.6,vt-.1,9.6,.12,.5,n("#7a5a38"));for(let tt=-4.5;tt<=4.5;tt+=.62)rt[Math.floor(o()*6)].push([Be(tt,5.2-1.55,vt+.42),.46,.7+o()*.25,.3])}rt.forEach((vt,tt)=>ye(c(g,new Kt({color:new zt(qe[tt]).multiplyScalar(.75)}),vt)))}Le(-1,-36+he*5.2+he*.5,3.25,11,.25,2,n("#d9d4c4")),ye(t(s([[Be(-5,5.2+.1,6.95),Be(5,5.2+.1,6.95),Be(5,5.2+3.6,7.7),Be(-5,5.2+3.6,7.7)]]),U("#5b7cbc"),!0)),Le(-1,-36+he*5.2+he*.15,5,.001,.001,.001,_e);for(let qe of[-1,1])Le(-1+qe*5.1,-36+he*5.2+he*.05,5,.3,4,.2,_e);Le(-1,-36+he*5.2+he*.05,7,10.4,.3,.2,_e),v(he*2.2,he*(5.2-.9),4.2,he>0?"#3c6e47":"#e9e6dc","#c08a66",he>0?"#3c6e47":"#b3262c")}{let he=(qe,rt,vt)=>ae(-qe,-rt,vt),Be=r(256,256,(qe,rt,vt)=>{qe.fillStyle="#f3f0e4",qe.fillRect(0,0,rt,vt),qe.fillStyle="#2c3a72",qe.fillRect(20,16,rt-40,30),qe.fillStyle="#55585c";for(let tt=0;tt<7;tt++)qe.fillRect(24,66+tt*26,90+o()*46,9),qe.fillRect(200,66+tt*26,34,9)});ye(t(s([[he(-8.9,5.2+.1,2.8),he(-5.9,5.2+.1,2.8),he(-5.9,5.2+.1,6.4),he(-8.9,5.2+.1,6.4)]]),new Qt({map:Be}),!1))}let V=8.3,Ae=19,Pe=17.4,it=[[ae(-9.6,5.2,V),ae(9.6,5.2,V),ae(9.6,5.2,Ae),ae(-9.6,5.2,Ae)],[ae(9.6,-5.2,V),ae(-9.6,-5.2,V),ae(-9.6,-5.2,Pe),ae(9.6,-5.2,Pe)],...[-1,1].map(he=>[ae(he*9.6,-5.2,V),ae(he*9.6,5.2,V),ae(he*9.6,5.2,Ae),ae(he*9.6,-5.2,Pe)])];ye(t(s(it,he=>he<2?[0,0,1.4,1]:[0,0,.8,1]),I,!0));let Qe=(he,Be,qe)=>ae(he,Be,qe+(Be+5.2)/(2*5.2)*(Ae-Pe)+Pe),pe=9.6+.9,Se=5.2+1.4,et=-5.2-3.4;ye(t(s([[Qe(-pe,Se,.95),Qe(pe,Se,.95),Qe(pe,et,.95),Qe(-pe,et,.95)]]),U("#4a4d50"),!0)),ye(t(s([[Qe(-pe,Se,-.35),Qe(pe,Se,-.35),Qe(pe,Se,.95),Qe(-pe,Se,.95)],[Qe(-pe,et,-.1),Qe(pe,et,-.1),Qe(pe,et,.95),Qe(-pe,et,.95)],...[-1,1].map(he=>[Qe(he*pe,et,-.1),Qe(he*pe,Se,-.35),Qe(he*pe,Se,.95),Qe(he*pe,et,.95)]),[Qe(-pe,Se,-.1),Qe(pe,Se,-.1),Qe(pe,et,-.1),Qe(-pe,et,-.1)]]),_e,!0));{let he=r(1024,200,(Be,qe,rt)=>{Be.fillStyle="#f6f4ec",Be.fillRect(0,0,qe,rt),Be.strokeStyle="#b3262c",Be.lineWidth=10,Be.strokeRect(14,14,qe-28,rt-28),Be.textAlign="center",Be.textBaseline="middle",Be.fillStyle="#1f2f78",Be.font="bold 104px Arial,sans-serif",Be.fillText("1995 DISTRICT 3 CHAMPS",qe/2,rt/2+5,qe-92)});he.anisotropy=16,Le(-1,-36+5.2+.3,10.75,14.6,2.95,.2,_e),ye(t(s([[ae(-7.2,5.2+.42,9.35),ae(7.2,5.2+.42,9.35),ae(7.2,5.2+.42,12.15),ae(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Kt({map:he,side:Dt,color:"#e4e4e0"}),!1))}for(let he of[-1,1])Le(-1+he*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),ye(t(s([[ae(he*3.75-3.3,5.2+.2,17.5),ae(he*3.75+3.3,5.2+.2,17.5),ae(he*3.75+3.3,5.2+3,18.3),ae(he*3.75-3.3,5.2+3,18.3)]]),U("#24305f"),!0)),Le(-1+he*7.15,-36+5.2+.2,15.4,.25,4.5,.3,_e),Le(-1+he*9.45,-36+5.2+.1,13.6,.3,10.4,.3,_e),Le(-1+he*3.75,-36+5.2+.22,13.2,6.8,.25,.5,_e);Le(-1,-36+5.2+.22,15.4,.55,4.8,.35,_e);for(let[he,Be,qe]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])v(he,5.2+.3,14.3,Be,qe,"#24335f"),Le(-1+he+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Le(-1+he+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let lt=-9.6-2.7,G=[],De=(he,Be,qe,rt,vt,tt)=>G.push([ae(he,Be,qe),rt,vt,tt,0]);De(lt,2.2,8.4,5.2,.35,6.2);for(let he of[lt-2.4,lt+2.4])for(let Be of[5,-.7])De(he,Be,4.2,.4,8.4,.4);for(let[he,Be,qe,rt]of[[lt,5.1,5.2,.25],[lt-2.5,2.2,.25,6]]){De(he,Be,11.7,qe,.3,rt),De(he,Be,9.2,qe,.2,rt);for(let vt=0;vt<=8;vt++)De(he+(qe>1?(vt/8-.5)*qe:0),Be+(rt>1?(vt/8-.5)*rt:0),10.2,.16,3,.16)}for(let he=0;he<11;he++){let Be=-1-he*.98,qe=8.4-(he+1)*.7636;De(lt,Be,qe+.1,4.2,.2,1.1),De(lt-2.2,Be,qe+1.75,.16,3.4,.16),De(lt+2.2,Be,qe+1.75,.16,3.4,.16)}ye(c(g,$e,G))}let F=(te,ce,P,Ie,ye="#a08c70")=>{let Le=[],ae=[];for(let _e=0;_e<6;_e++){Le.push([te(0,_e*2.3,1.2+_e*1.2),P,.25,1.3,ce],[te(0,_e*2.3-1.15,.55+_e*1.2),P,.2,.9,ce]);for(let We of[-P/2+.4,0,P/2-.4]){let $e=1.2+_e*1.2;ae.push([te(We,_e*2.3,$e/2),.22,$e,.22,ce])}for(let We=1.2-P/2;We<P/2;We+=2.1)o()<Ie&&a.push(te(We,_e*2.3,1.3+_e*1.2))}c(g,n(ye,ye[1]==="b"?{metalness:.4,roughness:.4}:{}),Le),c(g,n("#6f7678",{metalness:.3}),ae)};for(let[te,ce,P]of[[-19,26,.62]])F((Ie,ye,Le)=>{let[ae,_e]=e(Kn+9+ye,te);return In(ae+Ie*Math.cos(te*bi),_e-Ie*Math.sin(te*bi),Le)},-te*bi,ce,P,"#b9bec2");for(let te=84;te<150;te+=6+o()*9)a.push(l(1,te,b(1,te)+3+o()*3));for(let te=80;te<175;te+=7+o()*10)a.push(l(-1,te,b(-1,te)+3+o()*2));for(let te of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(In(...e(Kn+4+o()*3,te)));for(let[te,ce]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(In(te,ce));{let[te,ce]=e(Kn+15,4),P=[];for(let Ie=0;Ie<16;Ie++){let ye=Ie/16*6.283;P.push([In(te+Math.cos(ye)*9,ce+Math.sin(ye)*7,.5),2.6,1.8,2,o()*3])}c(new Ci(.6,0),n("#8b8984",{flatShading:!0}),P),c(new _s(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ie,ye,Le])=>[In(te+Ie,ce+ye,Le*.6),Le,Le,Le]))}T(...e(Kn+7,1),32);{let te=n("#20272e",{roughness:.25,metalness:.4}),ce=n("#17181a"),P=[],Ie=[],ye=(ae,_e,We,$e,I)=>[...re(ae,_e),We,$e,I],Le=(ae,_e,We,$e)=>[...e(Kn+20,ae),_e,We,Math.PI-ae*bi+$e];for(let[ae,_e,We,$e,I]of[Le(-4.4,"#8f2f2c",0,.06),Le(-7.3,"#d9dad6",1,-.05),Le(-11.4,"#2f4f7d",0,.1),Le(-27.2,"#9aa3a3",1,-.08),Le(-30.2,"#5f4a34",2,.07),ye(243,-196,"#7c2430",0,.86),ye(243,-208,"#c8bfa6",1,.74),ye(242,-232,"#2d5a47",2,.8),ye(243,-243,"#3b4a66",0,.7),ye(243,-268,"#b8bcc0",0,.83),ye(118,-310,"#6d2f3a",1,-.7),ye(131,-309,"#41618c",0,-.86),ye(168,-310,"#d6d2c4",2,-.76),ye(204,-311,"#7a6a50",0,-.82),ye(216,-310,"#2c2f35",1,-.72)]){let v=(Se,et,lt,G,De,he,Be)=>h(In(ae+Se*Math.cos(I)-et*Math.sin(-I)*-1,_e+Se*Math.sin(-I)*-1*-1+et*Math.cos(I),lt),G,De,he,I,Be),V=n(We,{roughness:.35,metalness:.25}),[Ae,Pe,it,Qe,pe]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][$e];v(0,0,1+pe/2,5.6,pe,Ae,V),v(0,Qe,1+pe+Pe/2,5,Pe,it,te),v(0,Qe,1+pe+Pe,4.9,.22,it-($e?.7:2.2),V);for(let Se of[-1,1])for(let et of[-Ae*.31,Ae*.31]){let lt=In(ae+Se*2.6*Math.cos(I)+et*Math.sin(-I),_e+Se*2.6*Math.sin(I)+et*Math.cos(I),1.05);P.push([lt,.5,2.1,2.1,I])}}c(g,ce,P)}let W=r(256,512,(te,ce,P)=>{te.clearRect(0,0,ce,P);let Ie=(ye,Le,ae,_e,We,$e)=>{let I=ye+Math.sin(ae)*_e,v=Le-Math.cos(ae)*_e;te.strokeStyle=$e>2?"#a7a096":"#8d867c",te.lineWidth=Math.max(1.6,We),te.lineCap="round",te.beginPath(),te.moveTo(ye,Le),te.lineTo(I,v),te.stroke(),$e&&(Ie(I,v,ae*.5+(o()-.5)*.4,_e*.74,We*.66,$e-1),o()<.85&&Ie(Nn(ye,I,.7),Nn(Le,v,.7),ae+(o()<.5?-1:1)*(.8+o()*.5),_e*.42,We*.4,$e>2?1:0))};Ie(ce/2,P,0,P*.3,13,4)}),ne=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],ge=["#12221a","#1a3023","#24402c","#315538","#42684a"],se=new Sn(1,1).rotateX(-Math.PI/2),Te=(te,ce)=>new Kt({map:te,alphaTest:.4,side:Dt,color:ce}),oe=[Ws(r,o,ne),Ws(r,o,ge,.5)],fe=[Nr(r,o,0),Nr(r,o,1),Nr(r,o,2),Hs(r,o,1),Hs(r,o,0),W,Hs(r,o,1)].map((te,ce)=>({l:[],up:ce<3?.6:.5,top:ce===5?null:Te(oe[ce<3?0:1],"#d6dccd"),m:Te(te,ce===5?"#cfccc4":ce>2?"#d3dcd2":"#dadfcf")})),Q=(te,ce,P,Ie)=>[[0,0],[Ie,0],[-Ie,0],[0,Ie],[0,-Ie]].some(([ye,Le])=>Vo(te,ce+ye,P+Le)),Re=(te,ce,P=1)=>N.some(Ie=>Math.hypot(te-Ie.x,ce-Ie.y)<Ie.r*P),Me=(te,ce,P)=>A.slice(0,-1).some((Ie,ye)=>{let Le=A[ye+1],ae=As(((te-Ie[0])*(Le[0]-Ie[0])+(ce-Ie[1])*(Le[1]-Ie[1]))/((Le[0]-Ie[0])**2+(Le[1]-Ie[1])**2),0,1);return Math.hypot(te-Nn(Ie[0],Le[0],ae),ce-Nn(Ie[1],Le[1],ae))<P}),Ye=(te,ce)=>{let P=Math.hypot(te,ce),Ie=Math.atan2(te,ce)/bi,ye=p(1,te,ce),Le=M(1,te,ce),ae=p(-1,te,ce),_e=M(-1,te,ce);return P<47||Math.abs(Ie)<=45&&P<Kn+(Ie>6?27:Ie<-30?13:15)||Le>-3&&ye>-40&&ye<Kn+12&&Le<(ye<60?35:ye<84?46:58)||_e>-3&&ae>-34&&ae<Kn+8&&_e<(ae>40&&ae<86?40:27)||Q(de,te,ce,8)||le.some((We,$e)=>$e&&Math.hypot(te-Nn(We[0],le[$e-1][0],.5),ce-Nn(We[1],le[$e-1][1],.5))<36)||Q(be,te,ce,4)||Q(Oe,te,ce,3)||Me(te,ce,17)?!0:Math.abs(te)<22&&ce<-26&&ce>-52},Ge=(te,ce,P,Ie)=>{let ye=P*[.76,.72,.7,.48,.45,.5,.54][Ie];fe[Ie].l.push([D(te,ce,-.6),ye,P,ye,o()*6])};for(let te=-480;te<470;te+=12)for(let ce=-400;ce<500;ce+=12){let P=te+o()*10,Ie=ce+o()*10;if(Math.hypot(P,Ie-60)>440||Ye(P,Ie))continue;let ye=M(-1,P,Ie),Le=p(-1,P,Ie),ae=ye>86&&ye<235&&Le>-40&&Le<215,_e=[[26,0],[-26,0],[0,26],[0,-26]].some(([I,v])=>Ye(P+I,Ie+v));if(Re(P,Ie,1.12)||o()>(_e?.98:ae?.5:.6))continue;if(ae&&o()<.3){Ge(P,Ie,26+o()*22,5);continue}let We=Math.sin(P*.021+1.3)+Math.cos(Ie*.026-.4),$e=o()<As(.58+We*.24,.22,.9);Ge(P,Ie,($e?84:58)*(.76+o()*.42)*(ae?.74:1),$e?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let te=77,ce=()=>(te=te*16807%2147483647)/2147483647;for(let P=-8;P>-190;P-=13)for(let Ie=-14;Ie<175;Ie+=13){let ye=P-ce()*9,Le=Ie+ce()*9,ae=(-ye-Le)*$n,_e=(Le-ye)*$n,[We,$e]=B(ye,Le);if(ae<(_e<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Pe,it])=>!Vo(Ve,We+Pe,$e+it))||ce()>.8)continue;let I=ce()<.7,v=(I?66:50)*(.74+ce()*.44),V=I?[3,4,6][Math.floor(ce()*3)]:Math.floor(ce()*3),Ae=v*[.76,.72,.7,.48,.45,.5,.54][V];fe[V].l.push([In(We,$e,-.6),Ae,v,Ae,ce()*6])}}let ft=Ih([[In(0,-106,47),In(0,66)],[In(0,-62,31),In(0,105)]],Kn);for(let te of fe){te.l.sort((P,Ie)=>P[0].lengthSq()-Ie[0].lengthSq());let ce=ft(te.l);for(let[P,Ie,ye]of[[w,te.m,te.l],...te.top?[[se,te.top,te.l.map(([Le,ae,_e,We,$e])=>[Le.clone().setY(Le.y+_e*te.up),ae*.96,1,We*.96,$e])]]:[]]){let Le=c(P,Ie,ye);Le&&(Le.renderOrder=1,Le.frustumCulled=!1,S.push({m:Le,hide:P===se?ae=>ae&&ae.E.y>95?ce(ae):ye.map(()=>!0):ce,at:ye.map(ae=>ae[0]),was:ye.map((ae,_e)=>{let We=new Yt;return Le.getMatrixAt(_e,We),We})}))}}{let te=r(4096,256,(P,Ie,ye)=>{P.clearRect(0,0,Ie,ye);for(let[Le,ae,_e]of[[120,.94,.42],[190,.74,.16]]){for(let We=0;We<Le;We++){let $e=o()<.55?o()<.5?3:6:Math.floor(o()*3),I=$e>2?.23:.37,v=ye*ae*($e>2?.82:.62)*(.82+o()*.38),V=o()*Ie;P.drawImage(fe[$e].m.map.image,V-v*I,ye-v,v*I*2,v)}P.globalCompositeOperation="source-atop",P.fillStyle=`rgba(150,164,160,${_e})`,P.fillRect(0,0,Ie,ye),P.globalCompositeOperation="source-over"}});te.wrapS=Cn,te.repeat.x=2;let ce=new Ft(new Gt(470,470,82,72,1,!0),new Kt({map:te,side:bn,transparent:!0,alphaTest:.3}));ce.position.copy(In(0,60,36)),i.add(ce)}{let te=["#22331b","#314624","#425b2f","#55703b","#6a8649"],ce=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],P=(_e,We,$e)=>r(256,128,(I,v,V)=>{I.clearRect(0,0,v,V);for(let Ae=0;Ae<We;Ae++){let Pe=o()*2-1,it=v/2+Pe*v*.48,Qe=V*(.06+.8*Math.abs(Pe)**2.6+.1*Math.sin(Pe*9+1)*(1-Pe*Pe)+o()*$e),pe=Nn(Qe,V,o()),Se=.86-(pe-Qe)/(V-Qe)*.8+(o()-.5)*.45;I.fillStyle=_e[As(Math.floor(Se*5),0,4)],I.fillRect(it,pe,1.6+o()*3.4,1.4+o()*2.6)}}),Ie=r(256,256,(_e,We,$e)=>{_e.clearRect(0,0,We,$e);for(let I=0;I<90;I++){let v=We*(.12+o()*.76),V=$e*(.55+o()*.4),Ae=(o()-.5)*26;_e.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],_e.lineWidth=1.4+o()*1.6,_e.beginPath(),_e.moveTo(v,$e),_e.quadraticCurveTo(v+Ae*.2,$e-V*.6,v+Ae,$e-V),_e.stroke(),I%9===0&&(_e.strokeStyle="#5d4029",_e.lineWidth=6,_e.lineCap="round",_e.beginPath(),_e.moveTo(v+Ae,$e-V+4),_e.lineTo(v+Ae*.94,$e-V+28),_e.stroke())}}),ye=[],Le=[],ae=[];for(let _e=-330;_e<330;_e+=6)for(let We=-230;We<330;We+=6){let $e=_e+o()*6,I=We+o()*6;if(Ye($e,I)||Re($e,I,.95)||Math.hypot($e,I)<58)continue;let v=[[13,0],[-13,0],[0,13],[0,-13]].some(([Ae,Pe])=>Ye($e+Ae,I+Pe)),V=o();if(!(V>(v?.62:.3)))if(V>(v?.4:.1)){let Ae=1.5+o()*1.1,Pe=5+o()*5;Le.push([D($e,I,-.15),Pe,Ae,Pe,o()*6])}else{let Ae=2.6+o()*2.8,Pe=Ae*(1.7+o()*.8);ye.push([D($e,I,-.2),Pe,Ae,Pe,o()*6])}}for(let _e of N)for(let We=0;We<13;We++){let $e=o()*6.283,I=.9+o()*.3,v=Math.cos($e)*_e.r*I,V=Math.sin($e)*_e.q*I*1.15,Ae=3.4+o()*2;ae.push([D(_e.x+v*Math.cos(-_e.t)-V*Math.sin(-_e.t),_e.y+v*Math.sin(-_e.t)+V*Math.cos(-_e.t),-.2),Ae,Ae,Ae,o()*6])}for(let _e of[ye,Le])for(let We=_e.length;We--;)Math.hypot(_e[We][0].x-k[0],-_e[We][0].z-k[1])<7+_e[We][1]/2&&_e.splice(We,1);for(let[_e,We,$e,I]of[[ye,te,2600,.1],[Le,ce,1900,.3]]){c(w,Te(P(We,$e,I),"#d2d6c6"),_e);let v=Te(Ws(r,o,We,.34),"#d2d6c6");c(se,v,_e.flatMap(([V,Ae,Pe,it,Qe])=>[[V.clone().setY(V.y+Pe*.34),Ae*1.04,1,it*1.04,Qe],[V.clone().setY(V.y+Pe*.84),Ae*.66,1,it*.66,Qe+1]]))}c(w,Te(Ie,"#cfccba"),ae)}}function ed({poly:i,disc:e,F3:t,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(f,d)=>{s.save(),i(f),s.clip(),d(),s.restore()},u=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),t(1,200,25),t(1,1,28),...u,t(-1,1,25.4),t(-1,200,5.5)],c),e(0,46,50,l);for(let f of[-1,1]){let d=f>0?27.6:21,g=f>0?47:50;i([t(f,0,-1),t(f,60,-1),t(f,68.5,2.2),t(f,66.6,4.2),t(f,g,d),t(f,0,f>0?28:25.2)],l)}h([t(1,40,0),t(1,40,28),t(1,1,28),...u,t(-1,1,25.4),t(-1,40,25),t(-1,40,0),[0,40]],()=>{e(0,0,13,l),e(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let f of[-1,1])i([t(f,17,6.2),t(f,17,12.2),t(f,50,12.2),t(f,50,6.2)],"#4d6e2b");for(let f of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(d,g)=>[Math.cos(g*5*bi)*50,46+Math.sin(g*5*bi)*50]),()=>h([t(1,-4,3.3),t(1,130,3.3),[0,180],t(-1,130,3.3),t(-1,-4,3.3)],()=>e(...f,11,l)));e(0,0,13,l),e(0,46,6.2,l)}var Lv=Math.PI/180,td=Math.SQRT1_2,St=2,_n=(i,e,t=0)=>new ee(i,t,-e),M_=(i,e,t)=>Math.max(e,Math.min(t,i)),Ph=(i,e,t)=>i+(e-i)*t,Lh=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n},ec=.168*St,Yi=(i,e)=>{let t=(i-820)*ec,n=(e-500)*ec;return[t*-.2119+n*-.9773,t*-.9773+n*.2119]},nd=(i,e)=>[820+(i*-.2119+e*-.9773)/ec,500+(i*-.9773+e*.2119)/ec],Qn=(i,e,t)=>[i*(e+t)*td,(e-t)*td],Hn={[-1]:22,1:20},Nh=[[17,-29],[-17,-30]],Dh=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>Yi(...i));function id({poly:i,arcAt:e,disc:t,g:n,P:s,k:r,fence:o,pol:a}){let l=[Qn(1,o(45),Hn[1]),Qn(1,4,Hn[1]),...Nh,Qn(-1,4,Hn[-1]),Qn(-1,o(-45),Hn[-1])];i([...e(-1.5),...l],"#a19c90"),n.save(),i([...e(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let u=0;u<60;u++){let[f,d]=a(h()*200,h()*100-50),g=(12+h()*34)*r,[M,p]=s(f,d),m=n.createRadialGradient(M,p,0,M,p,g),S=u%2?"120,112,98":"190,186,176";m.addColorStop(0,`rgba(${S},.2)`),m.addColorStop(1,`rgba(${S},0)`),n.fillStyle=m,n.fillRect(M-g,p-g,g*2,g*2)}t(0,0,13,"#aaa396"),t(0,62,6,"#aca598");for(let u of[a(100,45),[0,141.4],a(100,-45)])t(...u,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let u of[-1,1])n.beginPath(),n.moveTo(...s(u*7.4,7.4)),n.lineTo(...s(...a(o(45*u),45*u))),n.stroke(),n.strokeRect(...s(u>0?2.1:-7.1,7),5*r,10.4*r)}function sd({S:i,pol:e,add:t,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:u,run:f,link:d,pipe:g,yellow:M,box:p,later:m,woods:S,cross:w}){let T=(A,B={})=>n(A,{side:Dt,...B}),U=Array.from({length:31},(A,B)=>{let Y=B*3-45;return e(a(Y)+.4,Y)}),E=[...U,Qn(1,a(45),Hn[1]),Qn(1,4,Hn[1]),...Nh,Qn(-1,4,Hn[-1]),Qn(-1,a(-45),Hn[-1])];{let k=r(2048,2048,(R,b)=>{let L=b/1100,F=(fe,Q)=>[(fe- -550)*L,b-(Q- -560)*L],W=(fe,Q,Re=0)=>{if(R.beginPath(),fe.forEach((Me,Ye)=>R[Ye?"lineTo":"moveTo"](...F(...Me))),R.closePath(),R.fillStyle=Q,R.fill(),Re){R.strokeStyle=Q,R.lineJoin="round";for(let[Me,Ye]of[[1,.5],[2,.25]])R.globalAlpha=Ye,R.lineWidth=Re*Me*L,R.stroke();R.globalAlpha=1}},ne=(fe,Q,Re,Me,Ye)=>{let Ge=Me.map(ye=>ye[0]),ft=Me.map(ye=>ye[1]),te=Math.min(...Ge),ce=Math.max(...Ge),P=Math.min(...ft),Ie=Math.max(...ft);for(let ye=0;ye<fe;ye++){let Le=Ph(te,ce,o()),ae=Ph(P,Ie,o());if(!Lh(Me,Le,ae))continue;let[_e,We]=F(Le,ae);R.globalAlpha=Re*(.4+o()*.6),R.fillStyle=Q[Math.floor(o()*Q.length)],R.fillRect(_e,We,(.6+o()*Ye)*L,(.6+o()*Ye*.7)*L)}R.globalAlpha=1},ge=[[-550,-560],[550,-560],[550,540],[-550,540]],se=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(fe=>Yi(...fe)),Te=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(fe=>Yi(...fe)),oe=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(fe=>Yi(...fe));W(ge,"#544a30"),ne(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,ge,4),W(se,"#56692f",6),ne(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,se,3),W(Te,"#527030",5),ne(8e3,["#648540","#456127"],.35,Te,3),W([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(fe=>Yi(...fe)),"#b0a384",6),W([...E.map(([fe,Q])=>[fe*1.07,Q*1.07+3])],"#9a906f",5),W(oe,"#7d7a72",4),W(Dh,"#958d7e",4),ne(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,Dh,1.8)});k.anisotropy=8;let xe=new Sn(1100,1100);xe.rotateX(-Math.PI/2),t(xe,new Qt({map:k,roughness:1}),!1).position.copy(_n(-550+1100/2,-560+1100/2,-.25))}f(U.map(A=>_n(...A)),4*St,g,.3),f([_n(...U.at(-1)),_n(...Qn(1,a(45),Hn[1])),_n(...Qn(1,34,Hn[1]))],4*St,M,.6),f([_n(...U[0]),_n(...Qn(-1,a(-45),Hn[-1])),_n(...Qn(-1,34,Hn[-1]))],4*St,M,.6),f([Qn(1,34,Hn[1]),Qn(1,4,Hn[1]),...Nh,Qn(-1,4,Hn[-1]),Qn(-1,34,Hn[-1])].map(A=>_n(...A)),8*St,g,.3);let _=n("#8f7a5c");for(let A of[-1,1]){let B=Math.PI/2-A*Math.PI/4,Y=Hn[A]-4;u(c(A,58,Y,1.5*St),14*St,.16*St,1.1*St,B,_),u(c(A,58,Y+1.6,2.5*St),14*St,.9*St,.14*St,B,_),h(p,g,[-.42,0,.42].map(k=>[c(A,58+k*14*St,Y,.75*St),.16*St,1.5*St,.9*St,B]))}{let Y=(k,xe,N)=>{t(k,n(xe),!0).position.copy(_n(11,-10,N))};Y(new Gt(1.5,1.7,.4,5),"#1b1d21",.2),Y(new Gt(.22,.3,3.8,10),"#2b2e34",2.2),Y(new yn(.32,12,10),"#fbfbf6",4.4)}{let A=[],B=-Math.PI*.75,Y=(k,xe,N)=>c(-1,k,Hn[-1]+10+xe,N);for(let k=0;k<3;k++){A.push([Y(88,k*4.6,(1.2+k)*St),14*St,.16*St,1*St,B]);for(let xe=-12;xe<13;xe+=5)o()<.7&&l.push(Y(88+xe,k*4.6,(1.3+k)*St))}h(p,n("#b9bec2",{metalness:.4,roughness:.4}),A);for(let[k,xe,N]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[R,b]=Yi(k,xe);u(_n(R,b,3.7*St),3.8*St,7.4*St,3.8*St,.7,n(N)),u(_n(R,b,7.7*St),4*St,.7*St,4*St,.7,n("#e9ecea"))}}{let[A,B]=Yi(1238,800),Y=.21,k=22*St,xe=19*St,N=n("#1f5a3a",{roughness:.8}),R=n("#eef0ea",{roughness:.6}),b=W=>(m.push(W),W);b(u(_n(A,B,.15),34*St,.3,44*St,Y,n("#a9a49a"),!1)),b(u(_n(A,B,4.5*St),k,9*St,xe,Y,N)),b(u(_n(A,B,9*St),k*1.1,.7*St,xe*1.14,Y,R));{let W=(se,Te,oe)=>_n(A+se*Math.cos(Y)+Te*Math.sin(Y),B-se*Math.sin(Y)*-1+Te*Math.cos(Y),oe),ne=k*.56,ge=xe*.58;b(t(s([[W(-ne,ge,9.3*St),W(ne,ge,9.3*St),W(ne,0,13*St),W(-ne,0,13*St)],[W(-ne,0,13*St),W(ne,0,13*St),W(ne,-ge,9.3*St),W(-ne,-ge,9.3*St)]]),T("#6f7376"),!0))}let[L,F]=Yi(1178,800);b(u(_n(L,F,5.4*St),10.4*St,4.4*St,.4,Y,R)),b(u(_n(L,F,5.4*St),9.4*St,3.6*St,.8,Y,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[W,ne]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[ge,se]=Yi(W,ne);b(u(_n(ge,se,2.4*St),6*St,.2*St,2.6*St,o()*3,n("#2f5fb8"))),b(u(_n(ge,se,1.2*St),5.4*St,.2*St,5*St,o()*3,n("#2a55a6")))}}{let A=n("#20272e",{roughness:.25,metalness:.4}),B=[];for(let[Y,k,xe,N,R]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[b,L]=Yi(Y,k),F=n(N,{roughness:.35,metalness:.25}),W=(ne,ge)=>_n(b-ne*Math.sin(xe),L+ne*Math.cos(xe),ge);u(W(0,1.9*St),6*St,1.8*St,15*St,xe,F),u(W(-.8*St,(R?3.9:3.5)*St),5.3*St,(R?2.2:1.5)*St,(R?10:7.5)*St,xe,A),u(W(-.8*St,(R?5.05:4.3)*St),5.2*St,.2*St,(R?9.4:5.8)*St,xe,F);for(let ne of[-1,1])for(let ge of[-4.7,4.7]){let se=W(ge*St,1.1*St);se.x+=ne*2.8*St*Math.cos(xe),se.z-=ne*2.8*St*Math.sin(xe),B.push([se,.5*St,2.2*St,2.2*St,xe])}}h(p,n("#17181a"),B)}for(let A=40;A<170;A+=14+o()*18)l.push(c(1,A,Hn[1]+6+o()*6));for(let[A,B]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(_n(A,B));let C=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],Z=["#12221a","#1a3023","#24402c","#315538","#42684a"],D=new Sn(1,1).rotateX(-Math.PI/2),re=(A,B)=>new Kt({map:A,alphaTest:.4,side:Dt,color:B}),de=[Ws(r,o,C),Ws(r,o,Z,.5)],le=[.76,.72,.48,.45,.54],be=[Nr(r,o,0),Nr(r,o,2),Hs(r,o,1),Hs(r,o,0),Hs(r,o,1)].map((A,B)=>({l:[],up:B<2?.6:.5,top:re(de[B<2?0:1],"#d6dccd"),m:re(A,B>1?"#d3dcd2":"#dadfcf")})),ze=E.map(([A,B])=>{let Y=Math.hypot(A,B)||1;return[A+A/Y*9,B+B/Y*9]}),ke=(A,B,Y,k)=>[[0,0],[k,0],[-k,0],[0,k],[0,-k]].some(([xe,N])=>Lh(A,B+xe,Y+N)),Oe=(A,B)=>{if(Lh(ze,A,B)||ke(Dh,A,B,10))return!0;let[Y,k]=nd(A,B);return Y>1130&&k>330&&k<1500||Y>1300&&k>-200||Y>560&&Y<1e3&&k>420&&k<1010&&A<0||k<240&&Y>180+(k+470)*.3&&Y<420+(k+470)*.42?!0:Y>420&&Y<660&&k>940&&k<1300};for(let A=-520;A<520;A+=17)for(let B=-540;B<520;B+=17){let Y=A+o()*14,k=B+o()*14;if(Math.hypot(Y,k-30)>500||Oe(Y,k))continue;let[xe,N]=nd(Y,k),R=[[24,0],[-24,0],[0,24],[0,-24]].some(([ge,se])=>Oe(Y+ge,k+se)),b=N<260&&xe>640;if(o()>(b?.28:R?.85:.6))continue;let L=o()<.6,F=(L?128:94)*(.76+o()*.46),W=L?2+Math.floor(o()*3):Math.floor(o()*2),ne=F*le[W];be[W].l.push([_n(Y,k,-1),ne,F,ne,o()*6])}let Ve=Ih([[_n(0,-106,47),_n(0,66)],[_n(0,-62,31),_n(0,105)]],200);for(let A of be){A.l.sort((Y,k)=>Y[0].lengthSq()-k[0].lengthSq());let B=Ve(A.l);for(let[Y,k,xe]of[[w,A.m,A.l],[D,A.top,A.l.map(([N,R,b,L,F])=>[N.clone().setY(N.y+b*A.up),R*.96,1,L*.96,F])]]){let N=h(Y,k,xe);N&&(N.renderOrder=1,N.frustumCulled=!1,S.push({m:N,hide:Y===D?R=>R&&R.E.y>95?B(R):xe.map(()=>!0):B,at:xe.map(R=>R[0]),was:xe.map((R,b)=>{let L=new Yt;return N.getMatrixAt(b,L),L})}))}}{let A=r(4096,256,(Y,k,xe)=>{Y.clearRect(0,0,k,xe);for(let[N,R,b]of[[110,.96,.4],[170,.78,.14]]){for(let L=0;L<N;L++){let F=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),W=F>1?.24:.37,ne=xe*R*(F>1?.82:.64)*(.82+o()*.38),ge=o()*k;Y.drawImage(be[F].m.map.image,ge-ne*W,xe-ne,ne*W*2,ne)}Y.globalCompositeOperation="source-atop",Y.fillStyle=`rgba(150,164,160,${b})`,Y.fillRect(0,0,k,xe),Y.globalCompositeOperation="source-over"}});A.wrapS=Cn,A.repeat.x=1;let B=new Ft(new Gt(530,530,150,72,1,!0),new Kt({map:A,side:bn,transparent:!0,alphaTest:.3}));B.position.copy(_n(0,0,70)),i.add(B)}{let A=["#22331b","#314624","#425b2f","#55703b","#6a8649"],B=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],Y=(N,R,b)=>r(256,128,(L,F,W)=>{L.clearRect(0,0,F,W);for(let ne=0;ne<R;ne++){let ge=o()*2-1,se=F/2+ge*F*.48,Te=W*(.06+.8*Math.abs(ge)**2.6+.1*Math.sin(ge*9+1)*(1-ge*ge)+o()*b),oe=Ph(Te,W,o()),fe=.86-(oe-Te)/(W-Te)*.8+(o()-.5)*.45;L.fillStyle=N[M_(Math.floor(fe*5),0,4)],L.fillRect(se,oe,1.6+o()*3.4,1.4+o()*2.6)}}),k=[],xe=[];for(let N=-340;N<340;N+=9)for(let R=-340;R<340;R+=9){let b=N+o()*9,L=R+o()*9;if(Oe(b,L))continue;let F=[[16,0],[-16,0],[0,16],[0,-16]].some(([ne,ge])=>Oe(b+ne,L+ge)),W=o();if(!(W>(F?.6:.26)))if(W>(F?.4:.1)){let ne=(1.5+o())*St,ge=(4+o()*4)*St;xe.push([_n(b,L,-.3),ge,ne,ge,o()*6])}else{let ne=(2.4+o()*2.4)*St,ge=ne*(1.6+o()*.8);k.push([_n(b,L,-.4),ge,ne,ge,o()*6])}}for(let[N,R,b,L]of[[k,A,2600,.1],[xe,B,1900,.3]]){h(w,re(Y(R,b,L),"#d2d6c6"),N);let F=re(Ws(r,o,R,.34),"#d2d6c6");h(D,F,N.flatMap(([W,ne,ge,se,Te])=>[[W.clone().setY(W.y+ge*.34),ne*1.04,1,se*1.04,Te],[W.clone().setY(W.y+ge*.84),ne*.66,1,se*.66,Te+1]]))}}}var Jt=Math.PI/180,Nt=(i,e,t=0)=>new ee(i,t,-e),on=(i,e)=>[Math.sin(e*Jt)*i,Math.cos(e*Jt)*i],rd=i=>()=>(i=i*16807%2147483647)/2147483647,vn=(i,e,t)=>i+(e-i)*t,Xs=i=>i*i*(3-2*i),An=(i,e,t)=>Math.max(e,Math.min(t,i));function ai(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Tr(n);return s.colorSpace=Xn,s.anisotropy=8,s}function S_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:g,clock:M,mix:p}){let m=A=>{let B=0;for(;B<l.length-2&&A>l[B+1].d;)B++;return B},S=A=>!c.seats[m(A)],w=A=>h(A)+(S(A)?12:u(A,c.berm)?50:56),T=new Yt,U=new qn,E=new ee(0,1,0),_=(A,B,Y)=>{let k=new ri(A,B,Y.length);return Y.forEach(([xe,N,R,b,L=0],F)=>k.setMatrixAt(F,T.compose(xe,U.setFromAxisAngle(E,L),new ee(N,R,b)))),k.castShadow=!1,i.add(k),k},C=(A,B,Y,k)=>{let xe=Math.max(1,Math.round((B-A)*Jt*240/Y));for(let N=0;N<=xe;N++)k(p(A,B,N/xe),N)},Z=(A,B,Y)=>n(new Fs(new os(A),Math.max(12,A.length*3),B,6),Y,!1,!1),D=(A,B=.22)=>s(A,{emissive:A,emissiveIntensity:B}),re=(A,B,Y,k,xe,N=30)=>{let R=Math.max(3,Math.round(Y/9)),b=Math.max(2,Math.round(k/11)),L=(fe,Q,Re,Me)=>{for(let Ye=0;Ye<R;Ye++)for(let Ge=0;Ge<b;Ge++){let ft=(Ye+.3)*Q/R,te=(Ge+.28)*Re/b,ce=Q/R*.4,P=Re/b*.5;Me(ft,te,ce,P,(Ye*7+Ge*13+Math.round(Y))%5<3)}},F=o(512,256,(fe,Q,Re)=>{f(fe,Q,Re,xe,7),L(fe,Q,Re,(Me,Ye,Ge,ft,te)=>{fe.fillStyle="#d8cdb8",fe.fillRect(Me-3,Ye-3,Ge+6,ft+6),fe.fillStyle=te?"#ffd99a":"#1c2430",fe.fillRect(Me,Ye,Ge,ft)}),fe.fillStyle="rgba(0,0,0,.35)",fe.fillRect(0,0,Q,6)}),W=o(512,256,(fe,Q,Re)=>{fe.fillStyle="#150c08",fe.fillRect(0,0,Q,Re),L(fe,Q,Re,(Me,Ye,Ge,ft,te)=>{te&&(fe.fillStyle="#ffcf86",fe.fillRect(Me,Ye,Ge,ft))})}),ne=new Qt({map:F,roughness:.9,emissive:"#fff",emissiveMap:W,emissiveIntensity:.75}),ge=s("#2b2320"),se=new Ft(new cn(Y,k,N),[ne,ne,ge,ge,ne,ne]),[Te,oe]=t(B+N/2,A);return se.position.copy(e(Te,oe,k/2-.5)),se.rotation.y=-A*Jt,i.add(se),se},de=(A,B,Y,k,xe=-.2)=>{let N=[];for(let b=A;b<B;b+=3){let L=Math.min(B,b+3),F=(W,ne)=>e(...t(W===null?h(Math.max(-45,Math.min(45,ne)))+12:W,ne),xe);N.push([F(Y,b),F(Y,L),F(k,L),F(k,b)])}let R=o(256,256,(b,L)=>{b.fillStyle="#16344f",b.fillRect(0,0,L,L);for(let F=0;F<420;F++)b.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][F%3],b.fillRect(a()*L,a()*L,8+a()*34,1.5)});R.wrapS=R.wrapT=Cn,n(r(N,b=>[b,0,b+1,6]),new Qt({map:R,emissive:"#fff",emissiveMap:R,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Dt}),!1,!1)},le=(A,B,Y,k,xe,N,R)=>{let b=new gn,L=[],F=[],W=360,ne=new zt(Y),ge=new zt("#c9d3ea"),se=null;for(let oe=0;oe<=W;oe++){let fe=p(k,xe,oe/W),Q=oe/W*15,Re=B*(.45+.3*Math.sin(Q*1.7+1)*Math.sin(Q*.9)+N*(.24*Math.abs(Math.sin(Q*4.3))+.13*Math.abs(Math.sin(Q*9.1+2))+.1*a())),Me=[fe,Math.max(4,Re)];if(se){let Ye=e(...t(A,se[0]),-5),Ge=e(...t(A,fe),-5),ft=e(...t(A,se[0]),se[1]),te=e(...t(A,fe),Me[1]),ce=B*.52,P=R?[Math.max(-4,Math.min(se[1],ce+a()*B*.1)),Math.max(-4,Math.min(Me[1],ce+a()*B*.1))]:[se[1],Me[1]],Ie=e(...t(A,se[0]),P[0]),ye=e(...t(A,fe),P[1]);for(let[Le,ae]of[[[Ye,Ge,ye,Ye,ye,Ie],ne],[[Ie,ye,te,Ie,te,ft],ge]])for(let _e of Le)L.push(_e.x,_e.y,_e.z),F.push(ae.r,ae.g,ae.b)}se=Me}b.setAttribute("position",new Wt(L,3)),b.setAttribute("color",new Wt(F,3));let Te=new Ft(b,new Kt({vertexColors:!0,side:Dt,fog:!1}));Te.renderOrder=-1,i.add(Te)},be=(A,B,Y)=>{let k=[],xe=[];if(C(A,B,Y==="palm"?11:Y==="pine"?7:11,(R,b)=>{let L=w(R)+3+a()*9,F=R+(a()-.5)*1.2,[W,ne]=t(L,F),ge=(S(R),0),se=!S(R),Te=Y==="palm"?(se?52:30)+a()*9:Y==="pine"?(se?46:26)+a()*10:(se?42:20)+a()*5;if(Y==="pine"){k.push([e(W,ne,Te*.1),.8,Te*.2,.8]);for(let[oe,fe,Q]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])xe.push([e(W,ne,Te*oe),Te*fe,Te*Q,Te*fe,a()*6])}else if(Y==="palm"){k.push([e(W,ne,Te/2),.7,Te,.7]);for(let oe=0;oe<9;oe++)xe.push([e(W,ne,Te),1,1,1,oe*.7+a()*.3])}else{k.push([e(W,ne,Te*.3),.9,Te*.6,.9]);for(let oe=0;oe<9;oe++)xe.push([e(W+(a()-.5)*13,ne+(a()-.5)*9,Te*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new Gt(.8,1,1,6),s(Y==="palm"?"#7a6248":"#4b3626"),k),Y==="pine")_(new Ns(1,1,8),D("#1f4a2a",.28),xe);else if(Y==="palm"){let R=[];for(let b=0;b<5;b++){let L=b/5,F=(b+1)/5,W=(ne,ge)=>new ee(ne*9.5,1.6*Math.sin(ne*2.6)-ne*ne*5,ge*1.25*Math.sin(Math.PI*Math.min(.97,ne+.08)));R.push([W(L,-1),W(F,-1),W(F,1),W(L,1)])}_(r(R),s("#3d7a35",{side:Dt,emissive:"#3d7a35",emissiveIntensity:.3}),xe)}else _(new _s(1,1),D("#e9a3bd",.3),xe)},ze=(A,B)=>{let Y=D(B,.35),k=420,xe=(ne,ge)=>{let[se,Te]=t(k,A),oe=A*Jt;return e(se+ne*Math.cos(oe),Te-ne*Math.sin(oe),ge)},N=150;for(let ne of[-60,60])n(new cn(7,92,7),Y,!1,!1).position.copy(xe(ne,46));let R=ne=>{let ge=Math.abs(ne);return ge<=60?30+60*(ge/60)**2:90-62*((ge-60)/90)},b=[];for(let ne=-N;ne<=N;ne+=10)b.push(xe(ne,R(ne)));Z(b,1.5,Y);let L=n(new cn(N*2,4,9),Y,!1,!1);L.position.copy(xe(0,26)),L.rotation.y=-A*Jt;let F=[],W=[];for(let ne=-N+8;ne<N;ne+=8){let ge=R(ne)-26;ge>2&&F.push([xe(ne,26+ge/2),.5,ge,.5]),W.push([xe(ne,R(ne)+1),1,1,1])}_(new cn(1,1,1),Y,F),_(new yn(1,6,5),new Kt({color:"#ffe2a8",fog:!1}),W)},ke=[],Oe={hills:A=>le(1250,A*1.5,"#33304a",-178,178,.25),mountains:(A,B="#3a3f63",Y=1)=>{le(1500,A*1.7,B,-178,178,1,Y),le(1300,A*.62,"#2b2d49",-178,178,.5)},brick:(A,B,Y,k,xe)=>re(A,Math.max(B,h(Math.max(-45,Math.min(45,A)))+(S(A)?14:58)),Y,k,xe),flats:(A,B)=>{let Y=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],k=0;C(A,B,40,xe=>{let N=48+a()*10,R=h(xe)+62;re(xe,R,36,N,Y[k++%5],26);let b=[];for(let L=0;L<4;L++){let F=(W,ne,ge)=>{let[se,Te]=t(R+6+ne*4,xe),oe=xe*Jt;return e(se+W*Math.cos(oe),Te-W*Math.sin(oe),N-.5+ge)};b.push([F(-14,L,L*2.2),F(14,L,L*2.2),F(14,L+1,L*2.2),F(-14,L+1,L*2.2)],[F(-14,L+1,L*2.2),F(14,L+1,L*2.2),F(14,L+1,L*2.2+2.2),F(-14,L+1,L*2.2+2.2)])}n(r(b),s(c.colors.seat,{side:Dt}),!1,!1)})},palms:(A,B)=>be(A,B,"palm"),pines:(A,B)=>be(A,B,"pine"),blossoms:(A,B)=>be(A,B,"blossom"),rocks:A=>{let B=[];for(let k=0;k<46;k++){let xe=a(),N=A+(a()-.5)*13,R=w(N)-(S(N)?6:0)+a()*16,b=(S(N)?3:34)+(1-Math.abs(N-A)/6.5)*17*xe,L=4+a()*5;B.push([e(...t(R,N),b),L,L*.8,L,a()*6])}_(new Ci(1,0),s("#7d6a58",{flatShading:!0}),B),n(new Ns(23,S(A)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(w(A)+15,A),S(A)?9:24)),Oe.jet(A,3,S(A)?24:58,0,w(A)-(S(A)?4:2))},jet:(A,B,Y,k,xe)=>{for(let N=0;N<B;N++){let R=A+(B>1?(N/(B-1)-.5)*(k||3.4):0);ke.push([e(...t(xe??w(R)+4,R),0),Y])}},fountain:(A,B)=>{let Y=[];for(let N=A;N<B;N+=2){let R=Math.min(B,N+2),b=3;Y.push([e(...t(h(N)+3,N),b),e(...t(h(R)+3,R),b),e(...t(h(R)+34,R),b+2),e(...t(h(N)+34,N),b+2)])}n(r(Y),new Qt({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Dt,roughness:.2}),!1,!1);let k=(B-A)*Jt*200,xe=Math.max(3,Math.round(k/9));for(let N=0;N<xe;N++){let R=p(A+1,B-1,N/(xe-1));ke.push([e(...t(h(R)+14,R),3),17+9*Math.sin(N*1.4)**2])}},water:(A,B)=>de(A,B,null,900),pool:A=>{let B=h(A),Y=Ve(A)+.3,k=(R,b,L=Y)=>e(...t(B+b,A+R),L),xe=[[k(-4.4,1.5),k(4.4,1.5),k(4.4,30),k(-4.4,30)]];n(r(xe),s("#c9b79a",{side:Dt}),!1),n(r([[k(-3,5,Y+.3),k(3,5,Y+.3),k(3,17,Y+.3),k(-3,17,Y+.3)]]),new Kt({color:"#39c3ee",side:Dt}),!1,!1),n(r([[k(-4.4,30,0),k(4.4,30,0),k(4.4,30,16),k(-4.4,30,16)]]),s("#8d6a4c",{side:Dt}),!1);let N=[];for(let R=0;R<7;R++)N.push([k(-4+R*1.3,22,Y+4),2.6,1.3,2.6]);_(new Ns(1,1,10),D("#e8ddc4",.3),N)},stacks:A=>{for(let xe of[-3,3]){let N=w(A)+16,[R,b]=t(N,A+xe);n(new Gt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(R,b,31));for(let F of[50,62])n(new Gt(4,3.1,4,16),D("#c8423a",.3),!1).position.copy(e(R,b,F))}let[B,Y]=t(w(A)+16,A),k=n(new cn(44,13,12),D("#d9d3c4",.25),!0);k.position.copy(e(B,Y,7.5)),k.rotation.y=-A*Jt},truss:()=>{let A=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),B=(N,R,b)=>{let L=[];for(let F=0;F<=24;F++){let W=F/24*2-1;L.push(e(W*250,N-60*W*W,46+R*(1-W*W)))}return Z(L,b,A),L},Y=[];for(let N=0;N<4;N++)Y.push([B(272+N*22,34+N*9,1.3),B(272+N*22,26+N*9,.8)]);let k=[];for(let[N,R]of Y)for(let b=1;b<24;b++){let L=N[b],F=R[b+(b%2?0:-1)],W=L.distanceTo(F),ne=new Ft(new Gt(.5,.5,W,5),A);ne.position.copy(L).add(F).multiplyScalar(.5),ne.quaternion.setFromUnitVectors(E,L.clone().sub(F).normalize()),i.add(ne)}let xe=[];for(let N=0;N<3;N++)for(let R=0;R<24;R++)xe.push([Y[N][0][R],Y[N][0][R+1],Y[N+1][0][R+1],Y[N+1][0][R]]);n(r(xe),s("#3a4658",{side:Dt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let N of[-1,1])n(new cn(16,58,60),s("#4b5566"),!1,!1).position.copy(e(N*252,240,28))},fan:()=>{let A=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),B=330,Y=170,k=[];for(let N=0;N<=30;N++){let R=Math.PI*N/30;k.push(e(Math.cos(R)*Y*1.25,B,34+Math.sin(R)*Y*.72))}Z(k,3,A);let xe=[];for(let N=0;N<30;N++)xe.push([e(0,B+1,34),k[N],k[N+1],e(0,B+1,34)]);n(r(xe),new Kt({color:"#2b3f5c",side:Dt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let N=0;N<=30;N+=2.5){let R=k[Math.round(N)];Z([e(0,B-1,34),e(0,B-1,34).lerp(R,.5),R],1.1,A)}for(let N of[.4,.7])Z(k.map(R=>e(0,B-1,34).lerp(R,N)),.8,A)},dome:()=>{let A=new Ft(new yn(330,36,14,0,6.284,0,1.5),new Kt({color:"#8e97a6",side:bn,fog:!1}));A.scale.y=.58,A.position.copy(e(0,100,0)),i.add(A);let B=new Ft(new yn(327,36,14,0,6.284,0,1.5),new Kt({color:"#5c6675",wireframe:!0,fog:!1}));B.scale.y=.58,B.position.copy(A.position),i.add(B);let Y=new Ft(new Gt(322,322,72,48,1,!0),new Kt({color:"#39424f",side:bn,fog:!1}));Y.position.copy(e(0,100,20)),i.add(Y);for(let[k,xe]of[[205,118],[150,138]]){let N=[];for(let R=0;R<=48;R++)N.push(e(Math.cos(R/24*Math.PI)*k,100+Math.sin(R/24*Math.PI)*k,xe));Z(N,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let A=o(256,128,(k,xe,N)=>{k.clearRect(0,0,xe,N),k.fillStyle="#f4f6fa",k.fillRect(0,0,xe,26),k.beginPath(),k.moveTo(0,26),k.lineTo(0,120),k.quadraticCurveTo(xe*.06,60,xe*.25,52),k.quadraticCurveTo(xe*.45,46,xe*.5,70),k.quadraticCurveTo(xe*.55,46,xe*.75,52),k.quadraticCurveTo(xe*.94,60,xe,120),k.lineTo(xe,26),k.fill(),k.globalCompositeOperation="destination-out";for(let R=0;R<8;R++)k.fillRect(10+R*31,31,17,13);k.globalCompositeOperation="source-over"});A.wrapS=Cn;let B=[],Y=[];for(let k=-45;k<45;k+=3){let xe=(R,b)=>e(...t(h(R)+49,R),b),N=(c.hiTop||34)+21;B.push([xe(k,N-12),xe(k+3,N-12),xe(k+3,N),xe(k,N)]),Y.push([xe(k,N/2),.6,N,.6])}n(r(B,k=>[k*.5,0,k*.5+.5,1]),new Qt({map:A,transparent:!0,alphaTest:.4,side:Dt,emissive:"#fff",emissiveMap:A,emissiveIntensity:.38}),!1,!1),_(new cn(1,1,1),s("#d9dfe8"),Y)},zigzag:(A,B)=>{let Y=[],k=Math.round((B-A)/2.6),xe=[];for(let N=0;N<k;N++){let R=p(A,B,N/k),b=p(A,B,(N+1)/k),L=W=>40+(W%2?6:0),F=(W,ne,ge)=>e(...t(h(W)+ne,W),L(ge)+(ne-22)*.1);Y.push([F(R,22,N),F(b,22,N+1),F(b,52,N+1),F(R,52,N)]),N%2===0&&xe.push([e(...t(h(R)+47,R),21),.7,42,.7])}n(r(Y),s("#e6e9ee",{side:Dt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new Gt(1,1,1,6),s("#c9d0da"),xe)},span:ze,arch:A=>{let[B,Y]=t(640,A),k=[];for(let xe=0;xe<=40;xe++){let N=xe/40*2-1,R=150*(1-(Math.cosh(N*2.1)-1)/(Math.cosh(2.1)-1));k.push(e(B+N*78,Y,R))}n(new Fs(new os(k),90,4.2,3),new Qt({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:A=>{let[B,Y]=t(620,A),k=D("#b9c0ca",.35),xe=(N,R,b,L,F=k)=>{n(new Gt(N,R,b,18),F,!1,!1).position.copy(e(B,Y,L))};xe(2.6,7,116,58),xe(11,7,7,117),xe(11,11,4,122,new Kt({color:"#ff6a5a",fog:!1})),xe(6,10,5,127),xe(1.8,2.6,24,141),xe(.4,1.2,28,166)},pins:A=>{let B=c.board[1],Y=(c.board[2]||47)+12,k=A*Jt,xe=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let N=0;N<7;N++){let R=(N-3)*8.4,[b,L]=t(B,A),F=e(b+R*Math.cos(k),L-R*Math.sin(k),Y+8);n(new Gt(.3,.3,8,6),d,!1,!1).position.copy(F).setY(Y+4);let ne=new gs;for(let se=0;se<16;se++){let Te=se/16*6.283,oe=se%2?1.5:3.7;ne[se?"lineTo":"moveTo"](Math.cos(Te)*oe,Math.sin(Te)*oe)}let ge=n(new To(ne),new Kt({color:xe[N],side:Dt,fog:!1}),!1,!1);ge.position.copy(F),ge.rotation.y=-k}}};Object.assign(Oe,{flag:A=>{let[B,Y]=t(h(A)+74,A);n(new Gt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(B,Y,34));let xe=o(190,100,(L,F,W)=>{for(let ne=0;ne<13;ne++)L.fillStyle=ne%2?"#f2f2f0":"#b0273a",L.fillRect(0,ne*W/13,F,W/13+1);L.fillStyle="#1f2f63",L.fillRect(0,0,F*.4,W*7/13),L.fillStyle="#fff";for(let ne=0;ne<9;ne++)for(let ge=ne%2;ge<11;ge+=2)L.fillRect(4+ge*6.4,3.5+ne*5.4,2.6,2.6)}),N=new Sn(19,10,14,1),R=N.attributes.position;for(let L=0;L<R.count;L++)R.setZ(L,Math.sin((R.getX(L)+9.5)*.6)*.7);N.computeVertexNormals(),n(N,new Qt({map:xe,side:Dt,emissive:"#fff",emissiveMap:xe,emissiveIntensity:.28}),!1,!1).position.copy(e(B+9.8,Y,62))},pens:(A,B)=>{let Y=(c.seats[m((A+B)/2)]?.[0]||11)-.6,k=(F,W,ne)=>e(...t(h(F)+1.2+(Y-1.2)*W,F),ne),xe=(F,W,ne)=>{let ge=[];for(let se=A;se<B-.01;se+=1.5){let Te=Math.min(B,se+1.5);ge.push([k(se,F,ne),k(Te,F,ne),k(Te,W,ne),k(se,W,ne)])}return ge};n(r(xe(0,1,.1)),s("#7d5236",{side:Dt}),!1),n(r(xe(.3,.72,.18)),s("#356b26",{side:Dt}),!1);let N=(A+B)/2,R=n(r([[k(N,0,0),k(N,1,0),k(N,1,5),k(N,0,2.6)]]),s("#1f5a40",{side:Dt}),!1),b=[];for(let F of[-1,1])for(let W=0;W<6;W++)b.push([k(N+F*(3+W*.8),.86,.9),1.1,1.8,1]);_(new Gt(.42,.5,1,8),s("#e4e8ee"),b);let L=b.map(([F])=>[F.clone().setY(2.1),1,1,1]);_(new yn(.36,8,6),s("#c98f68"),L);for(let F of[-1,1]){let W=n(new yn(3,16,6,0,7,0,1.2),s("#96633f"),!1);W.scale.set(1,.12,.8),W.position.copy(k(N+F*5.4,.5,0))}},ladder:()=>{let A=l[0],B=l[1],Y=.085,[k,xe]=t(A.r,A.d),[N,R]=t(B.r,B.d),b=Math.hypot(N-k,R-xe),L=(N-k)/b,F=(R-xe)/b,W=F,ne=-L,ge=W*-k+ne*-xe>0?1:-1,se=(Re,Me)=>e(k+L*(b*Y+Re)+W*ge*.35,xe+F*(b*Y+Re)+ne*ge*.35,Me),Te=A.h1,oe=[];for(let Re of[-.7,.7])oe.push([se(Re,Te*.66),.16,Te*.68,.16]);_(new cn(1,1,1),s("#dfe8e2"),oe);let fe=Math.atan2(F,L),Q=[];for(let Re=Te*.34;Re<Te;Re+=.95)Q.push([se(0,Re),1.4,.11,.11,fe]);_(new cn(1,1,1),s("#dfe8e2"),Q)},backwall:(A,B)=>{let Y=[],k=[],xe=[],N=b=>{let L=c.seats[m(b)];return[h(b)+L[1]+.4,L[3]]};for(let b=A;b<B-.01;b+=1.5){let L=Math.min(B,b+1.5),[F,W]=N(b),[ne,ge]=N(L-.01),se=(Te,oe,fe)=>e(...t(oe,Te),fe);Y.push([se(b,F,0),se(L,ne,0),se(L,ne,ge+6),se(b,F,W+6)]),k.push([se(b,F-.5,W+6.05),se(L,ne-.5,ge+6.05),se(L,ne+.7,ge+6.05),se(b,F+.7,W+6.05)]),xe.push([se(b,F-.15,W+3),.35,6,.35,b*Jt])}n(r(Y),s("#35705a",{side:Dt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(k),s("#5d9a80",{side:Dt}),!1),_(new cn(1,1,1),s("#2b5a48"),xe);let R=(b,L,F,W,ne,ge=512)=>{let[se,Te]=N(b),oe=o(ge,Math.round(ge*F/L),ne),fe=new On,Q=new Ft(new cn(L+.8,F+.8,1),s("#1b3a2e")),Re=new Ft(new Sn(L,F),new Kt({map:oe,fog:!1}));Re.position.z=.56,fe.add(Q,Re),fe.position.copy(e(...t(se+3,b),Te+6+W+F/2)),fe.lookAt(e(0,0,30)),i.add(fe);for(let Me of[-L*.36,L*.36]){let[Ye,Ge]=t(se+3.6,b),ft=b*Jt;n(new Gt(.4,.5,Te+6+W,8),d,!1,!1).position.copy(e(Ye+Me*Math.cos(ft),Ge-Me*Math.sin(ft),(Te+6+W)/2))}};R(-4.6,22,11,3.5,(b,L,F)=>{b.fillStyle="#071224",b.fillRect(0,0,L,F),b.textBaseline="middle",b.fillStyle="#f5a623",b.font=`400 ${F*.2}px 'Bebas Neue',Impact,sans-serif`,b.textAlign="center",b.fillText("LINE SCORE",L/2,F*.15),b.fillStyle="#fff",["GUEST","HOME"].forEach((W,ne)=>{let ge=F*(.46+ne*.3);b.font=`400 ${F*.22}px 'Bebas Neue',Impact,sans-serif`,b.textAlign="left",b.fillText(W,L*.06,ge),b.textAlign="center",["3 7 0","4 8 1"][ne].split(" ").forEach((se,Te)=>{b.fillStyle=Te?"#fff":"#f5a623",b.fillText(se,L*(.62+Te*.14),ge),b.fillStyle="#fff"})})}),R(20.5,17,7,1.2,(b,L,F)=>{b.fillStyle="#0d1f3c",b.fillRect(0,0,L,F),b.strokeStyle="#f5a623",b.lineWidth=9,b.strokeRect(9,9,L-18,F-18),b.textAlign="center",b.textBaseline="middle",b.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,b.fillStyle="#fff",b.fillText("CAGE NIGHT",L/2,F*.54)}),R(29.5,17,7,1.2,(b,L,F)=>{b.fillStyle="#f2efe2",b.fillRect(0,0,L,F),b.fillStyle="#b0273a",b.textAlign="center",b.textBaseline="middle",b.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,b.fillText("HIT IT HERE",L/2,F*.54)})},redseat:A=>{let B=c.seats[m(A)];if(!B)return;let Y=.62,k=n(new cn(1.7,1.9,1.5),new Kt({color:"#e0202c"}),!1,!1);k.position.copy(e(...t(h(A)+p(B[0],B[1],Y),A),p(B[2],B[3],Y)+1.1)),k.rotation.y=-A*Jt}});let Ve=A=>{let B=m(A);return Math.max(l[B].h1,l[B+1].h0)};for(let[A,...B]of c.props)Oe[A]?.(...B);if(ke.length){let A=new Kt({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:Ii});A.onBeforeCompile=k=>{k.uniforms.clock=M,k.vertexShader=`uniform float clock;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let B=new Gt(.35,1,1,8,6,!0);B.translate(0,.5,0),_(B,A,ke.map(([k,xe])=>[k,1.1,xe,1.1]));let Y=ke.map(([k,xe])=>{let N=new Ds(new fs({map:g,color:"#9fd4ff",transparent:!0,opacity:.32,blending:Ii,depthWrite:!1}));return N.scale.set(11,xe*.9,1),N.position.copy(k),N.position.y+=xe*.55,N});i.add(...Y)}}function b_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(se=>se[0]==="dome"))return h;let u=rd((a.seed||11)+77),f=a.city??.7,d=(a.props||[]).filter(se=>se[0]==="water"),g=(a.props||[]).filter(se=>se[0]==="brick"||se[0]==="flats"),M=(a.props||[]).filter(se=>se[0]==="span"),p=(a.props||[]).filter(se=>se[0]==="arch"||se[0]==="needle"),m=.32,S=Math.cos(m),w=Math.sin(m),T=132,U=88,E=24,_={clippingPlanes:[c]},C=[[o[0],-45],[o.at(-1),45]].map(([se,Te])=>t(se.r*1.12,Te)),Z=(se,Te,[oe,fe])=>{let Q=An((se*oe+Te*fe)/(oe*oe+fe*fe),0,1);return Math.hypot(se-oe*Q,Te-fe*Q)},D=(se,Te,oe=0)=>{let fe=Math.hypot(se,Te),Q=Math.atan2(se,Te)/Jt,Re=Math.abs(Q),Me=a.boston&&Q>-37&&Q<-9;return fe>1130||!Me&&C.some(Ye=>Z(se,Te,Ye)<150+oe)||Re<=50&&fe<l(An(Q,-45,45))+(Me?34:80)+oe||Me&&[[-128,158],[-62,232]].some(([Ye,Ge])=>Math.hypot(se-Ye,Te-Ge)<19)||d.some(([,Ye,Ge])=>Q>Ye-1&&Q<Ge+1&&fe<915)||g.some(([Ye,Ge,ft])=>Ye==="flats"?Q>Ge-4&&Q<ft+4&&fe<l(An(Q,-45,45))+116:Re<=60&&Math.abs(Q-Ge)<22&&fe<370)||p.some(Ye=>{let[Ge,ft]=t(Ye[0]==="arch"?640:620,Ye[1]);return Math.hypot(se-Ge,Te-ft)<(Ye[0]==="arch"?96:34)})?!1:!M.some(Ye=>Math.abs(Q-Ye[1])<24&&Math.abs(fe-420)<34)},re=new Yt,de=new qn,le=new ee(0,1,0),be=new zt,ze=(se,Te)=>[se*S-Te*w,se*w+Te*S],ke=(se,Te,oe,fe)=>{if(!oe.length)return;let Q=new ri(se,Te,oe.length);oe.forEach(([Re,Me,Ye,Ge,ft,te,ce,P],Ie)=>{Q.setMatrixAt(Ie,re.compose(e(Re,Me,Ye),de.setFromAxisAngle(le,ce),new ee(Ge,ft,te))),fe&&Q.setColorAt(Ie,be.set(P))}),i.add(Q),oe.close&&h.push(Q)},Oe=[],Ve=[],A=[],B=[],Y=[],k=9,xe=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],N=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let se=-k;se<=k;se++)for(let Te=-13;Te<=13;Te++){let oe=u()<.05+.1*(1-f),fe=4,Q=2,Re=(T-E)/fe,Me=(U-E)/Q;for(let Ye=0;Ye<fe;Ye++)for(let Ge=0;Ge<Q;Ge++){let[ft,te]=ze(se*T+(Ye+.5)*Re-(T-E)/2,Te*U+(Ge+.5)*Me-(U-E)/2),ce=Math.hypot(ft,te);if(!D(ft,te)){u();continue}if(oe||u()<.1*(1.4-f)){for(let _e=0;_e<3;_e++){let We=5+u()*4;B.push([ft+(u()-.5)*Re,te+(u()-.5)*Me,We*.95+2,We,We*1.05,We,u()*6,["#24482b","#2c5530","#1d3d28"][_e]])}continue}let P=An((ce-420)/560,0,1),Ie=u()<.1+P*(.25+.6*f),ye=Ie?30+u()**1.8*(26+74*P*(.35+f)):15+u()*13,Le=Re-1.5-u()*3,ae=Me-3-u()*5;(Ie?Ve:Oe).push([ft,te,ye/2-.5,Le,ye,ae,m,(Ie?N:xe)[Math.floor(u()*(Ie?5:7))]]),!Ie&&u()<.62&&A.push([ft,te,ye-.5,Le+1.4,5+u()*4,ae+1.4,m,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[Ye,Ge]of[[-T/2,-U/2],[0,-U/2],[-T/2,0],[T/4,-U/2],[-T/4,-U/2]]){let[ft,te]=ze(se*T+Ye,Te*U+Ge);if(D(ft,te,6)&&(Y.push(e(ft,te,11)),u()<.75)){let ce=4.2+u()*3,[P,Ie]=ze(se*T+Ye+9,Te*U+Ge+9);B.push([P,Ie,ce+2.5,ce,ce*1.1,ce,0,"#28502e"])}}}let R=(se,Te,oe)=>r(256,256,(fe,Q)=>{fe.fillStyle="#000",fe.fillRect(0,0,Q,Q);for(let Re=0;Re<Te;Re++)for(let Me=0;Me<se;Me++)u()<oe&&(fe.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],fe.globalAlpha=.35+u()*.65,fe.fillRect((Me+.28)*Q/se,(Re+.26)*Q/Te,Q/se*.44,Q/Te*.5));fe.globalAlpha=1}),b=(se,Te,oe,fe)=>new Qt({roughness:.9,emissive:"#fff",emissiveMap:R(se,Te,oe),emissiveIntensity:fe,..._}),L=new Qt({color:"#8b8794",roughness:1,..._}),F=new cn(1,1,1),W=se=>[se,se,L,L,se,se],ne=([se,Te])=>{let oe=Math.atan2(se,Te)/Jt;return!!a.boston&&oe>-40&&oe<-6&&Math.hypot(se,Te)<l(oe)+96},ge=(se,Te,oe)=>{ke(se,Te,oe.filter(Q=>!ne(Q)),!0);let fe=oe.filter(ne);fe.close=!0,ke(se,Te,fe,!0)};ge(F,W(b(4,3,.5,.8)),Oe),ge(F,W(b(7,11,.34,.6)),Ve);{let se=new gn,Te=[-.5,0,.5],oe=[.5,0,.5],fe=[.5,0,-.5],Q=[-.5,0,-.5],Re=[-.5,1,0],Me=[.5,1,0];se.setAttribute("position",new Wt([Te,oe,Me,Te,Me,Re,fe,Q,Re,fe,Re,Me,oe,fe,Me,Q,Te,Re].flat(),3)),se.computeVertexNormals(),ge(se,new Qt({roughness:.95,..._}),A)}ge(new _s(1,1),new Qt({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),B),Y.length&&i.add(new ps(new gn().setFromPoints(Y),new is({color:"#ffc67a",size:7,map:T_(r),transparent:!0,depthWrite:!1,blending:Ii,..._})));{let se=r(528,352,(Q,Re,Me)=>{let Ye=Re/T;Q.fillStyle="#262a36",Q.fillRect(0,0,Re,Me),Q.fillStyle="#39403c",Q.fillRect(E/2*Ye,E/2*Ye,Re-E*Ye,Me-E*Ye),Q.strokeStyle="#5a5d68",Q.lineWidth=6,Q.strokeRect(E/2*Ye,E/2*Ye,Re-E*Ye,Me-E*Ye),Q.fillStyle="rgba(240,205,130,.5)";for(let Ge=0;Ge<12;Ge++)Q.fillRect(Ge*Re/12,-1,Re/26,3),Q.fillRect(-1,Ge*Me/12,3,Me/26);for(let[Ge,ft]of[[0,0],[Re/2,0],[Re/4,0],[Re*.75,0],[0,Me/2]])for(let[te,ce]of[[0,0],[Re,0],[0,Me],[Re,Me]]){let P=Q.createRadialGradient(Ge+te,ft+ce,0,Ge+te,ft+ce,70);P.addColorStop(0,"rgba(255,196,120,.55)"),P.addColorStop(1,"rgba(255,196,120,0)"),Q.fillStyle=P,Q.fillRect(0,0,Re,Me)}});se.wrapS=se.wrapT=Cn;let Te=new Sn(2640,2640),oe=Te.attributes.uv;for(let Q=0;Q<oe.count;Q++)oe.setXY(Q,oe.getX(Q)*2640/T+.5,oe.getY(Q)*2640/U+.5);Te.rotateX(-Math.PI/2);let fe=n(Te,new Qt({map:se,emissive:"#fff",emissiveMap:se,emissiveIntensity:.35,roughness:1}),!1,!1);fe.rotation.y=m,fe.position.y=-.4}{let se=r(4096,256,(oe,fe,Q)=>{oe.clearRect(0,0,fe,Q);for(let[Re,Me,Ye]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Ge=0;Ge<fe;){let ft=Ye*(.4+u()),te=Q*Me*(.22+u()**2.2*.7*(.35+.65*f)+.08);oe.fillStyle=Re,oe.fillRect(Ge,Q-te,ft+1,te),oe.fillStyle="#ffd9a0";for(let ce=0;ce<ft*te/260;ce++)oe.globalAlpha=.25+u()*.6,oe.fillRect(Ge+2+u()*(ft-4),Q-te+4+u()*(te-6),2,2);oe.globalAlpha=1,Ge+=ft}}),Te=new Ft(new Gt(1190,1190,150,96,1,!0),new Kt({map:se,side:bn,transparent:!0,alphaTest:.5,fog:!1}));se.wrapS=Cn,se.repeat.x=2,Te.position.y=70,i.add(Te)}return h}var T_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function w_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let u=new Yt,f=new qn,d=new ee(0,1,0),g=[],M=[],p=200,m=new cn(1,1,1),S=(z,X,K,j=0)=>{let[q,Fe]=t(X,45*z);return e(q+z*K*Math.SQRT1_2,Fe-K*Math.SQRT1_2,j)},w=(z,X,K)=>{if(!K.length)return;let j=new ri(z,X,K.length);return K.forEach(([q,Fe,je,me,gt=0],Ne)=>j.setMatrixAt(Ne,u.compose(q,f.setFromAxisAngle(d,gt),new ee(Fe,je,me)))),i.add(j),j},T=(z,X,K,j,q,Fe,je=!0)=>{let me=n(m,Fe,je);return me.scale.set(X,K,j),me.position.copy(z),me.rotation.y=q,me},U=(z,X,K)=>Xs(An((z-X)/(K-X),0,1)),E=(z,X,K)=>(z*X-K)*Math.SQRT1_2,_=(z,X,K)=>(z*X+K)*Math.SQRT1_2,C=o(256,256,(z,X)=>{z.clearRect(0,0,X,X),z.strokeStyle="rgba(196,203,206,.85)",z.lineWidth=5;for(let K=-8;K<=8;K++)z.beginPath(),z.moveTo(K*32,0),z.lineTo(K*32+X,X),z.stroke(),z.beginPath(),z.moveTo(K*32+X,0),z.lineTo(K*32,X),z.stroke()});C.wrapS=C.wrapT=Cn;let Z=new Qt({map:C,transparent:!0,side:Dt,depthWrite:!1,roughness:.6,metalness:.2}),D=s("#aeb6ba",{metalness:.5,roughness:.45}),re=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),de=(z,X,K,j=.3)=>{let q=[],Fe=[],je=[],me=[];z.slice(0,-1).forEach((Ne,Ze)=>{let _t=z[Ze+1],ct=Ne.distanceTo(_t),st=Math.max(1,Math.round(ct/9)),nt=-Math.atan2(_t.z-Ne.z,_t.x-Ne.x);q.push([Ne,_t,_t.clone().setY(_t.y+X),Ne.clone().setY(Ne.y+X)]),Fe.push(ct);for(let dt=0;dt<=st;dt++)je.push([Ne.clone().lerp(_t,dt/st).add(new ee(0,X/2,0)),.17,X,.17]);let yt=Ne.clone().lerp(_t,.5);yt.y+=X,me.push(new Yt().compose(yt,new qn().setFromEuler(new Ri(0,nt,Math.atan2(_t.y-Ne.y,Math.hypot(_t.x-Ne.x,_t.z-Ne.z)),"YXZ")),new ee(ct+.1,j,j)))});let gt=new ri(m,K,me.length);me.forEach((Ne,Ze)=>gt.setMatrixAt(Ze,Ne)),i.add(gt),n(r(q,Ne=>[0,0,Fe[Ne]/3,X/3]),Z,!1,!1),w(new Gt(1,1,1,6),D,je)},le=new Yt().makeScale(0,0,0),be=z=>{g.forEach(K=>{K.visible=!!z});let X=z&&z.A.clone().sub(z.E).setY(0).normalize();for(let K of M){let j=K.hide?.(z);K.at.forEach((q,Fe)=>K.m.setMatrixAt(Fe,(j?j[Fe]:X&&q.clone().sub(z.E).dot(X)<215)?le:K.was[Fe])),K.m.instanceMatrix.needsUpdate=!0}};be.all=z=>{g.forEach(K=>{K.visible=!0});let X=z.map(K=>K.A.clone().sub(K.E).setY(0).normalize());for(let K of M){let j=z.map(q=>K.hide?.(q));K.at.forEach((q,Fe)=>K.m.setMatrixAt(Fe,z.some((je,me)=>j[me]?j[me][Fe]:q.clone().sub(je.E).dot(X[me])<150)?le:K.was[Fe])),K.m.instanceMatrix.needsUpdate=!0}};let ze=z=>o(256,512,(X,K,j)=>{if(X.clearRect(0,0,K,j),z==="pine"){X.fillStyle="#4b3a2c",X.fillRect(K/2-4,j*.1,8,j*.9);for(let me=j*.04,gt=0;me<j*.86;me+=j*.033,gt++){let Ne=(8+me/j*118)*(.72+a()*.42);for(let Ze of[-1,1])for(let _t=0;_t<26;_t++){let ct=a(),st=K/2+Ze*ct*Ne,nt=me+ct*12+(a()-.5)*17;X.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],X.globalAlpha=.9,X.beginPath(),X.ellipse(st,nt,5+a()*9,2+a()*3,Ze*.35,0,7),X.fill()}}X.globalAlpha=1;return}let q=z==="birch",Fe=q?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],je=(me,gt,Ne,Ze,_t,ct)=>{let st=me+Math.sin(Ne)*Ze,nt=gt-Math.cos(Ne)*Ze;if(X.strokeStyle=Fe[ct>3?0:1],X.lineWidth=Math.max(1.1,_t),X.lineCap="round",X.beginPath(),X.moveTo(me,gt),X.quadraticCurveTo((me+st)/2+(a()-.5)*Ze*.16,(gt+nt)/2,st,nt),X.stroke(),!ct){if(z==="oak")for(let dt=0;dt<2;dt++)a()<.5&&(X.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],X.fillRect(st+a()*6-3,nt+a()*6-3,4,3));return}let yt=ct>4?2:2+(a()<.55?1:0);for(let dt=0;dt<yt;dt++)je(st,nt,Ne*.82+(dt-(yt-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Ze*(.68+a()*.16),_t*.64,ct-1);ct>2&&je(vn(me,st,.6),vn(gt,nt,.6),Ne+(a()<.5?-1:1)*(.6+a()*.35),Ze*.6,_t*.45,ct-2)};je(K/2,j,(a()-.5)*.1,j*(q?.3:.27),q?9:15,6)}),ke=(()=>{let z=new Sn(1,1),X=z.clone().rotateY(Math.PI/2),K=jl([z,X]);return K.translate(0,.5,0),K})(),Oe=(z,X,K,j=0)=>{n(new Gt(.16,.3,K,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(z,X,j+K/2)),n(new yn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(z,X,j+K+.2));let je=o(190,100,(Ne,Ze,_t)=>{for(let ct=0;ct<13;ct++)Ne.fillStyle=ct%2?"#f2f2f0":"#b0273a",Ne.fillRect(0,ct*_t/13,Ze,_t/13+1);Ne.fillStyle="#1f2f63",Ne.fillRect(0,0,Ze*.4,_t*7/13),Ne.fillStyle="#fff";for(let ct=0;ct<9;ct++)for(let st=ct%2;st<11;st+=2)Ne.fillRect(4+st*6.4,3.5+ct*5.4,2.6,2.6)}),me=new Sn(9.5,5.4,12,1),gt=me.attributes.position;for(let Ne=0;Ne<gt.count;Ne++)gt.setZ(Ne,Math.sin((gt.getX(Ne)+4.7)*1.1)*.4);me.computeVertexNormals(),n(me,new Qt({map:je,side:Dt,emissive:"#fff",emissiveMap:je,emissiveIntensity:.2}),!1,!1).position.copy(e(z+4.95,X,j+K-3.4))};if(l.own===2)return A_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:S,many:w,put:T,run:de,link:Z,pipe:D,yellow:re,box:m,offOf:E,alongOf:_,later:g,woods:M,paintTree:ze,cross:ke,flagpole:Oe}),be;if(l.own===4)return jf({S:i,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:S,many:w,put:T,run:de,link:Z,pipe:D,box:m,offOf:E,alongOf:_,later:g,woods:M,cross:ke,flagpole:Oe}),be;if(l.own===5)return sd({S:i,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:S,many:w,put:T,run:de,link:Z,pipe:D,yellow:re,box:m,later:g,woods:M,cross:ke}),be;let Ve=l.own===3,A=Math.SQRT1_2,B=(z,X={})=>s(z,{side:Dt,...X}),Y=11,k=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],xe=z=>{let X=0;for(;X<k.length-2&&z>k[X+1][0];)X++;let[K,j,q]=k[X],[Fe,je,me]=k[X+1],gt=U(z,K,Fe);return[vn(j,je,gt),vn(q,me,gt)]},N=(z,X)=>Math.max(Y*U(-X,...xe(z)),8*U(-(z+X)*A,31,58)*(1-U((X-z)*A,45,120)))*(1-.72*U(-z,74,126)*U(-X,-40,20)),R=(z,X)=>11*U(Math.max(-z-17,Math.hypot(z,X)-p-7),0,50)*U(X,118,165)*(1-U(z,50,130)),b=(z,X,K=0)=>{let j=N(z,X)-R(z,X)+K-(Ve?Y:0),q=-100-X,Fe=z+12;return Ve?e((q-Fe)*A,(q+Fe)*A,j):e((z-X)*A,(z+X)*A,j)},L=(z,X)=>Ve?[(X-z)*A-12,-100-(z+X)*A]:[(z+X)*A,(X-z)*A],F=(z,X)=>({P:z,turn:X,by:(K,j,q,Fe=0)=>{let[je,me]=t(j,45*K);return z(je+K*q*A,me-q*A,Fe)}}),W=F((z,X,K=0)=>b((z+X)*A,(X-z)*A,K),Ve?Math.PI/2:0),ne=F((z,X,K=0)=>b((X-z)*A-12,-100-(z+X)*A,K),Ve?0:-Math.PI/2),ge=Ve?Math.PI*.75:Math.PI/4,se=(z,X,K)=>{let j=!1;for(let q=0,Fe=z.length-1;q<z.length;Fe=q++){let[je,me]=z[q],[gt,Ne]=z[Fe];me>K!=Ne>K&&X<(gt-je)*(K-me)/(Ne-me)+je&&(j=!j)}return j},Te=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],oe=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],fe=(z,X)=>{let K=new os(z.map(([Fe,je])=>new ee(Fe,0,je))).getPoints(28),j=[],q=[];return K.forEach((Fe,je)=>{let me=K[Math.max(0,je-1)],gt=K[Math.min(K.length-1,je+1)],Ne=Math.hypot(gt.x-me.x,gt.z-me.z),Ze=-(gt.z-me.z)/Ne*X/2,_t=(gt.x-me.x)/Ne*X/2;j.push([Fe.x+Ze,Fe.z+_t]),q.unshift([Fe.x-Ze,Fe.z-_t])}),[...j,...q]},Q=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],Re=Q.map((z,X)=>fe(z,X>1?26:21)),Me=Q.map((z,X)=>fe(z,X>1?33:28)),Ye=[271,-36],Ge=(z,X)=>[Ye[0]+z*Math.cos(X*Jt),Ye[1]+z*Math.sin(X*Jt)],ft=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(z,X)=>Ge(86,48-X*8))],te=[[196,-27],[230,-27],[230,28],[196,28]],ce=[[256,-174],[256,-136],[314,-146],[316,-180]],P=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Ie=(z,X)=>{let[K,j]=t(z,X);return[(K+j)*A,(j-K)*A]},ye=(z,X)=>{let[K,j]=t(z,X);return[(j-K)*A-12,-100-(K+j)*A]},Le=(z,X,K=-45,j=45)=>Array.from({length:31},(q,Fe)=>z(X,vn(K,j,Fe/30))),ae=(z,X,K)=>z>0?[X,-K]:[-K,X],_e=(z,X,K)=>z>0?[K-12,-100-X].map((j,q)=>q?j:-K-12):[X-12,-100+K];{let X=o(2048,2048,(me,gt)=>{let Ne=gt/1040,Ze=(dt,bt)=>{me.beginPath(),dt.forEach(($t,at)=>me[at?"lineTo":"moveTo"](...$t)),me.closePath(),me.fillStyle=bt,me.fill()},_t=(dt,bt,$t,at,y,J,Ue,ve=1.6,Ce)=>{for(let mt=0;mt<dt;mt++){let Et=vn(at,J,a()),xt=vn(y,Ue,a());Ce&&!Ce(Et,xt)||(me.globalAlpha=$t*(.4+a()*.6),me.fillStyle=bt[Math.floor(a()*bt.length)],me.fillRect(Et,xt,.5+a()*ve,.5+a()*ve*.7))}me.globalAlpha=1};me.setTransform(Ne,0,0,Ne,460*Ne,520*Ne),me.fillStyle="#6a5037",me.fillRect(-460,-520,1040,1040),_t(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Ze(P,"#526f30"),_t(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(dt,bt)=>se(P,dt,bt));{let[dt,bt]=[-398,-161],$t="#97846f",at=(J,Ue)=>[dt+(J+Ue)*A,bt+(J-Ue)*A],y=(J,Ue,ve,Ce)=>{me.beginPath(),me.arc(J,Ue,ve,0,6.2832),me.fillStyle=Ce,me.fill()};me.save(),Ze([at(-6,-6),at(240,-6),at(240,240),at(-6,240)],"rgba(0,0,0,0)"),me.clip(),y(dt+60,bt,95,$t),me.restore(),Ze([at(7,7),at(84,7),at(84,84),at(7,84)],"#526f30"),y(dt,bt,14,$t),y(dt+60,bt,9,$t),me.strokeStyle="#efece2",me.lineWidth=.6;for(let J of[at(300,0),at(0,300)])me.beginPath(),me.moveTo(dt,bt),me.lineTo(...J),me.stroke()}Ze([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Ze([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let dt of[-16,-21.5])Ze([[92,dt],[92,dt-1.6],[199,dt-5.6],[199,dt-3.6]],"rgba(118,104,76,.55)");Ze([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[dt,bt]of[[118,6.5],[165,6]])me.beginPath(),me.arc(dt,-36,bt,0,6.2832),me.fillStyle="#96765f",me.fill();_t(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),_t(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Ze([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),_t(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Ze([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let dt of Me)Ze(dt,"#857d6c");for(let[dt,bt]of[...Re.map($t=>[$t,"#737477"]),[Te,"#978d7b"],[oe,"#7e7d7b"],[te,"#85837e"],[ft,"#8f8e8a"],[ce,"#a08a68"]]){Ze(dt,bt);let $t=dt.map(y=>y[0]),at=dt.map(y=>y[1]);_t(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...$t),Math.min(...at),Math.max(...$t),Math.max(...at),1,(y,J)=>se(dt,y,J))}{let dt=(bt,$t,at)=>{me.beginPath(),me.arc(...bt,$t,0,6.2832),me.fillStyle=at,me.fill()};me.save(),Ze([Ge(-4,0),Ge(86,-45),Ge(110,0),Ge(86,45)],"rgba(0,0,0,0)"),me.clip(),dt(Ge(30,0),40,"#9b8f7d"),me.restore(),dt(Ge(0,0),7,"#9b8f7d"),dt(Ge(32,0),3,"#b3a893"),me.strokeStyle="#f2efe6",me.lineWidth=.7;for(let bt of[-45,45])me.beginPath(),me.moveTo(...Ge(1,bt)),me.lineTo(...Ge(85,bt)),me.stroke()}{let dt=5,bt=()=>(dt=dt*16807%2147483647)/2147483647;for(let $t=0;$t<14e3;$t++){let at=69+bt()*351,y=-325+bt()*164;se(Te,at,y)&&(me.globalAlpha=.2+bt()*.3,me.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][$t%4],me.fillRect(at,y,.5+bt()*1.2,.5+bt()*.9))}me.globalAlpha=1}{let dt=me.createLinearGradient(-97,0,-46,0);dt.addColorStop(0,"rgba(106,80,55,1)"),dt.addColorStop(.25,"rgba(106,80,55,1)"),dt.addColorStop(1,"rgba(106,80,55,0)"),me.fillStyle=dt,me.fillRect(-97,-81,52,56),_t(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let ct=dt=>{me.save(),me.beginPath(),[dt(0,0),...Le(dt,200)].forEach((bt,$t)=>me[$t?"lineTo":"moveTo"](...bt)),me.clip();for(let bt=-45;bt<60;bt++)me.fillStyle=bt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",me.fillRect(-440,bt*9.5,880,9.5),me.fillRect(bt*9.5,-440,9.5,880);me.restore()},st="#4b6b2c",nt="#96765f",yt="#6d6e69";Ze([...Le(Ie,201),ae(1,200,7),ae(1,80,14),ae(1,40,24),ae(1,0,24),[-24,-14],[-24,0],ae(-1,40,24),ae(-1,80,14),ae(-1,200,7)],st),ct(Ie),Ze([[-20,-20],[58,-19],...Le((dt,bt)=>{let[$t,at]=t(dt,bt);return[($t+at+50)*A,(at+50-$t)*A]},59,-78,78).reverse(),[-19,58]],nt),Ze([[6,6],[64,4],[66,66],[4,64]],st);{let[dt,bt]=Ie(50,0);me.beginPath(),me.arc(dt,bt,5.6,0,6.2832),me.fillStyle=nt,me.fill()}Ze([...Le(ye,201),_e(1,200,25),_e(1,0,28),_e(-1,0,25),_e(-1,200,5.5)],st),ct(ye);{let[dt,bt]=ye(43,0);me.beginPath(),me.arc(dt,bt,58,0,6.2832),me.fillStyle=yt,me.fill(),Ze([_e(1,48,27.4),_e(1,-3,28.4),_e(-1,-3,25.8),_e(-1,51,20.4),[dt,bt]],yt)}me.strokeStyle="#efece2",me.lineWidth=.5;for(let[dt,bt]of[[Ie,45],[Ie,-45],[ye,45],[ye,-45]])me.beginPath(),me.moveTo(...dt(2,bt)),me.lineTo(...dt(200,bt)),me.stroke()});X.anisotropy=8;let K=188,j=1130,q=new Sn(j,j,K,K);q.rotateX(-Math.PI/2);let Fe=q.attributes.position,je=q.attributes.uv;for(let me=0;me<Fe.count;me++){let gt=Fe.getX(me)+45,Ne=-Fe.getZ(me)-12,Ze=b(gt,Ne,-.25);Fe.setXYZ(me,Ze.x,Ze.y,Ze.z),je.setXY(me,An((gt+460)/1040,.004,.996),An(1-(Ne+520)/1040,.004,.996))}q.computeVertexNormals(),n(q,new Qt({map:X,roughness:1}),!1)}let We=B("#1b5a3f",{roughness:.85}),$e=B("#17181b",{roughness:1}),I=z=>{let X=[];for(let K=-45;K<=45;K+=3)X.push(z.P(...t(p+.3,K)));return X},v=(z,X,K)=>{let j=[],q=(Fe,je)=>z.P(...t(p-.1,Fe),je);for(let Fe=0;Fe<6;Fe++){let je=vn(X,K,Fe/6),me=vn(X,K,(Fe+1)/6);j.push([q(je,.15),q(me,.15),q(me,3.7),q(je,3.7)])}n(r(j),We,!0)};de(I(W),4,re,.4),de(I(ne),4,re,.4),v(W,-9,4),v(ne,-10,-.8),v(ne,.4,9),de([W.by(1,68,19),W.by(1,130,12),W.by(1,p,7),W.P(...t(p+.3,45))],4,re,.3),de([W.by(-1,75,19),W.by(-1,140,12),W.by(-1,p,7),W.P(...t(p+.3,-45))],4,D,.22);for(let z of[-1,1])de([W.by(z,6,25),W.by(z,42,20)],5,D,.2);let V=(z,X)=>z>0?28-(X-1)*.015:25.4-(X-1)*.1;for(let[z,X,K,j]of[[1,21,45,60],[-1,24,48,76]]){let q=Fe=>ne.by(z,Fe,V(z,Fe));de([ne.P(...t(p+.3,45*z)),q(p),q(j)],4,re,.3),de([q(j),q(K)],5,D,.2),de([q(X),q(6)],5,D,.2)}for(let z of[W,ne])w(new Gt(1,1,1,8),s("#f2c81e"),[-1,1].map(X=>[z.P(...t(p+.6,45*X),6),.3,12,.3]));let Ae=()=>{let z=ne,X=14,K=(me,gt,Ne)=>[(me*gt+me*Ne)*A,(gt-Ne)*A],j=[K(-1,1,V(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],K(1,1,V(1,1))],q=(me,gt,Ne,Ze=0)=>{let[_t,ct]=j[me],[st,nt]=j[me+1];return z.P(vn(_t,st,gt),vn(ct,nt,gt)+Ze,Ne)},Fe=[],je=[];de(j.map(me=>z.P(...me)),X,D,.2);for(let me=0;me<4;me++){Fe.push([q(me,0,X),q(me,1,X),q(me,1,X+3.2,3.6),q(me,0,X+3.2,3.6)]);let gt=me?0:.3,Ne=me<3?1:.97;je.push([q(me,gt,.1,.3),q(me,Ne,.1,.3),q(me,Ne,4.7,.3),q(me,gt,4.7,.3)])}n(r(Fe,()=>[0,0,4,1.6]),Z,!1,!1),n(r(je),$e,!0)};((z,X,K,j,q)=>{de([z.by(-1,4,26),z.P(-X,K),z.P(X,K),z.by(1,4,26)],j,D,.2),n(r([[z.P(-X,K,j),z.P(X,K,j),z.P(X,K+4,j+3.5),z.P(-X,K+4,j+3.5)]],()=>[0,0,9,2]),Z,!1,!1),n(r([[z.P(-q,K+.3,.1),z.P(q,K+.3,.1),z.P(q,K+.3,4.6),z.P(-q,K+.3,4.6)]]),$e,!0)})(W,14,-25,13,11),Ae();{let z=W,X=(q,Fe,je,me,gt,Ne,Ze)=>{let _t=z.P(q,Fe,0);return _t.y=z.P(q,-45,0).y+je,T(_t,me,gt,Ne,z.turn,Ze)};X(2,-45,4.6,10,9.6,8,s("#23914c")),X(2,-45,9.7,11.4,.6,9.6,s("#17633a")),X(2,-40.9,6.4,5,3,.25,s("#1a743c")),X(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let K=[],j=[z.by(-1,46,28),z.by(-1,8,32),z.P(-15,-30),z.P(15,-30),z.by(1,8,32),z.by(1,40,28)];j.slice(0,-1).forEach((q,Fe)=>{let je=j[Fe+1],me=q.distanceTo(je),gt=Math.atan2(-(je.z-q.z),je.x-q.x);for(let Ne=0;Ne<me;Ne+=1.75)for(let Ze=0;Ze<3;Ze++)K.push([q.clone().lerp(je,(Ne+Ze%2*.8)/me).setY(Ve?-Y+.5+Ze*.95:.5+Ze*.95),1.9+a()*.8,1.1,1.5,gt+a()*.25])}),w(new Ci(.62,0),s("#74757a",{flatShading:!0}),K)}let it=(()=>{let z=o(256,256,(X,K,j)=>{X.fillStyle="#27315c",X.fillRect(0,0,K,j);for(let q=0;q<j;q+=16)X.fillStyle="rgba(0,0,12,.4)",X.fillRect(0,q,K,2.6),X.fillStyle="rgba(255,255,255,.05)",X.fillRect(0,q+3,K,3)});return new Qt({map:z,roughness:.75,side:Dt})})(),Qe=B("#f1f1ec",{roughness:.6}),pe=s("#8b8a86");{let z=ne,X=-2,K=-36,j=9.6,q=5.2,Fe=Ze=>(Ze&&g.push(Ze),Ze),je=(Ze,_t,ct,st,nt,yt,dt)=>Fe(T(z.P(Ze,_t,ct),st,nt,yt,z.turn,dt)),me=s("#4f6fae",{roughness:.8}),gt=s("#8a7660"),Ne=(Ze,_t,ct)=>z.P(X+Ze,K+_t,ct);je(X,K,.5,20,1,11,pe),je(X,K,4.4,19,7.4,10.2,me);for(let Ze of[-1,1])je(X+Ze*6.4,K+q+.1,4.6,5.4,6.4,.3,s("#456099"));je(X,K+q+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),je(X,K,8.2,19.5,.4,10.7,s("#1c2446"));{let st=[[Ne(-j,q,8.3),Ne(j,q,8.3),Ne(j,q,19),Ne(-j,q,19)],[Ne(j,-q,8.3),Ne(-j,-q,8.3),Ne(-j,-q,17.4),Ne(j,-q,17.4)],...[-1,1].map(yt=>[Ne(yt*j,-q,8.3),Ne(yt*j,q,8.3),Ne(yt*j,q,19),Ne(yt*j,-q,17.4)])];Fe(n(r(st,yt=>yt<2?[0,0,1.4,1]:[0,0,.8,1]),it,!0));let nt=(yt,dt,bt)=>Ne(yt,dt,bt+(dt+q)/(2*q)*(19-17.4)+17.4);Fe(n(r([[nt(-j-.9,q+1.4,.95),nt(j+.9,q+1.4,.95),nt(j+.9,-q-3.4,.95),nt(-j-.9,-q-3.4,.95)]]),B("#4a4d50"),!0)),Fe(n(r([[nt(-j-.9,q+1.4,-.35),nt(j+.9,q+1.4,-.35),nt(j+.9,q+1.4,.95),nt(-j-.9,q+1.4,.95)],[nt(-j-.9,-q-3.4,-.1),nt(j+.9,-q-3.4,-.1),nt(j+.9,-q-3.4,.95),nt(-j-.9,-q-3.4,.95)],...[-1,1].map(yt=>[nt(yt*(j+.9),-q-3.4,-.1),nt(yt*(j+.9),q+1.4,-.35),nt(yt*(j+.9),q+1.4,.95),nt(yt*(j+.9),-q-3.4,.95)]),[nt(-j-.9,q+1.4,-.1),nt(j+.9,q+1.4,-.1),nt(j+.9,-q-3.4,-.1),nt(-j-.9,-q-3.4,-.1)]]),Qe,!0))}for(let Ze of[-1,1])je(X+Ze*3.75,K+q+.15,15.6,6.6,4.4,.25,s("#1f2850")),je(X+Ze*7.15,K+q+.2,15.6,.25,4.5,.3,Qe),je(X+Ze*9.45,K+q+.1,13.6,.3,10.4,.3,Qe),je(X+Ze*3.75,K+q+.22,13.3,6.8,.2,.3,Qe);je(X,K+q+.22,15.6,.55,4.8,.35,s("#e9e4c9")),je(X,K+q+.2,11.2,9.4,2.4,.25,Qe);{let $t=function(at){Fe(w(m,gt,at))},Ze=-j-2.7,_t=[],ct=(at,y,J,Ue,ve,Ce)=>_t.push([Ne(at,y,J),Ue,ve,Ce,z.turn]);ct(Ze,2.2,8.4,5.2,.35,6.2);for(let at of[Ze-2.4,Ze+2.4])for(let y of[5,-.7])ct(at,y,4.2,.4,8.4,.4);for(let[at,y,J,Ue]of[[Ze,5.1,5.2,.25],[Ze-2.5,2.2,.25,6]]){ct(at,y,11.7,J,.3,Ue),ct(at,y,9.2,J,.2,Ue);let ve=8;for(let Ce=0;Ce<=ve;Ce++)ct(at+(J>1?(Ce/ve-.5)*J:0),y+(Ue>1?(Ce/ve-.5)*Ue:0),10.2,.16,3,.16)}let st=11,nt=-1,yt=.98,dt=8.4/st;for(let at=0;at<st;at++){let y=nt-at*yt,J=8.4-(at+1)*dt;ct(Ze,y,J+.1,4.2,.2,1.1),ct(Ze-2.2,y,J+1.75,.16,3.4,.16),ct(Ze+2.2,y,J+1.75,.16,3.4,.16)}$t(_t);let bt=[];for(let at of[Ze-2.2,Ze+2.2])for(let[y,J]of[[3.45,.3],[.1,.7]])bt.push([Ne(at,nt+.5,8.4+y-.4),Ne(at,nt-st*yt+.4,y),Ne(at,nt-st*yt+.4,y+J),Ne(at,nt+.5,8.4+y+J-.4)]);Fe(n(r(bt),B("#8a7660"),!0)),je(X-j-.1,K+1.6,11.9,.25,6.6,3,Qe)}}let Se=o(512,128,(z,X,K)=>{z.fillStyle="#d3ad77",z.fillRect(0,0,X,K);for(let j=0;j<170;j++){z.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,z.lineWidth=1+a()*2;let q=a()*K;z.beginPath(),z.moveTo(0,q),z.bezierCurveTo(X*.3,q+a()*14-7,X*.6,q+a()*14-7,X,q),z.stroke()}z.fillStyle="rgba(70,40,15,.45)";for(let j=0;j<8;j++)z.fillRect(j*64,0,1.8,K)}),et=new Qt({map:Se,roughness:.85,side:Dt}),lt=B("#4b372b"),G=B("#4a4d50"),De=s("#c59d64"),he=(z,X,K,j,q,Fe,je,me,gt)=>{let Ne=q+Fe,Ze=Math.PI/2-X*Math.PI/4+z.turn,_t=(at,y,J)=>z.by(X,at,y,J),ct=(at,y,J,Ue,ve,Ce,mt=Ce)=>[_t(at,J,ve),_t(y,Ue,ve),_t(y,Ue,mt),_t(at,J,Ce)],st=it,nt=je?1:0,yt=(K+j)/2,dt=j-K;n(r([ct(K,j,Ne,Ne,nt,7.9),ct(K,K,q,Ne,nt,9,7.9),ct(j,j,q,Ne,nt,9,7.9)],at=>at?[0,0,.5,1]:[0,0,3,1]),st,!0),n(r([ct(K+.2,j-.2,Ne-.15,Ne-.15,nt,7.8),ct(K+.15,K+.15,q+.5,Ne,nt,8.8,7.8),ct(j-.15,j-.15,q+.5,Ne,nt,8.8,7.8)],at=>at?[0,0,.5,1]:[0,0,1,1]),je?lt:et,!1),je&&T(_t(yt,(q+Ne)/2,.5),dt,1,Fe,Ze,pe),n(r([[_t(K-1,q-1.8,9.9),_t(j+1,q-1.8,9.9),_t(j+1,Ne+1,8.1),_t(K-1,Ne+1,8.1)]]),G,!0),n(r([ct(K-1,j+1,q-1.85,q-1.85,8.8,9.95),ct(K-1.05,K-1.05,q-1.8,Ne+1,9.1,9.95,8.15).map((at,y)=>y===1?_t(K-1.05,Ne+1,7.3):at),ct(j+1.05,j+1.05,q-1.8,Ne+1,9.1,9.95,8.15).map((at,y)=>y===1?_t(j+1.05,Ne+1,7.3):at),ct(K-1,j+1,Ne+1.05,Ne+1.05,7.4,8.15)]),Qe,!1);let bt=[],$t=s("#24272b");for(let at=0;at<5;at++)bt.push([_t(vn(K+.3,j-.3,at/4),q,4.5),at%4?.35:.8,9,at%4?.35:.8,Ze]);if(w(m,Qe,bt.filter((at,y)=>!(y%4)||!je)),je&&w(m,$t,bt.filter((at,y)=>y%4)),je||w(m,Qe,[K,j].map(at=>[_t(at,Ne,4),.8,8,.8,Ze])),T(_t(yt,Ne-1.6,nt+1.6),dt-2,.3,1.5,Ze,je?s("#4a608c"):De),T(_t(yt,Ne-.5,nt+2.9),dt-2,1.2,.3,Ze,je?s("#4a608c"):De),gt&&(n(r([ct(j-5,j,q-.1,q-.1,0,9)],()=>[0,0,.5,1]),it,!0),n(r([ct(j-4.9,j-.1,q+.1,q+.1,0,8.9)],()=>[0,0,.3,1]),et,!1),w(m,Qe,[[_t(j-5,q-.1,4.5),.5,9,.5,Ze]])),n(r([ct(K,j-(gt?9:5),q,q,0,je?6:gt?8.6:3.8)],()=>[0,0,dt/3,1.6]),Z,!1,!1),je){let at=[],y=[];for(let mt of[-.3,0,.3])for(let Et of[Ne+.1,Ne-.3])at.push([_t(yt+mt*dt,Et,6.2),2.9,1.7,.25,Ze]),y.push([_t(yt+mt*dt,Et+(Et>Ne?.1:-.1),6.2),2.3,1.1,.3,Ze]);w(m,Qe,at),w(m,s("#2b3440"),y),n(new Gt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(_t(X<0?j-2.4:K+2.4,q+3,2.5));let Ue=o(512,64,(mt,Et,xt)=>{mt.fillStyle="#f4f5f2",mt.fillRect(0,0,Et,xt),mt.fillStyle="#27407c",mt.font="bold 50px Arial",mt.textAlign="center",mt.textBaseline="middle",[...me].forEach((Tt,Ut)=>mt.fillText(Tt,Et/2+(Ut-(me.length-1)/2)*50,xt/2+3))}),ve=q-2,Ce=(mt,Et)=>_t(yt-X*mt,ve,Et);n(r([[Ce(-4.4,8.75),Ce(4.4,8.75),Ce(4.4,9.95),Ce(-4.4,9.95)]],()=>[0,0,1,1]),new Qt({map:Ue,side:Dt}),!1,!1)}};he(W,1,42,68,18,10,!1,"",!0),he(W,-1,46,74,18,10,!1),he(ne,1,21,45,27.4,10,!0,"VISITORS"),he(ne,-1,24,48,21.6,10,!0,"HOME");let Be=(z,X)=>w(m,X,z.flatMap(([K,j])=>{let q=(Fe,je,me)=>K.clone().add(new ee(Fe*Math.cos(j)+me*Math.sin(j),je,-Fe*Math.sin(j)+me*Math.cos(j)));return[[q(0,2.5,0),6.4,.25,2.6,j],[q(0,1.5,2.4),6.4,.2,.9,j],[q(0,1.5,-2.4),6.4,.2,.9,j],[q(-2,1.2,0),.3,2.4,3.6,j],[q(2,1.2,0),.3,2.4,3.6,j]]}));Be([[ne.by(-1,15,29.5),ge],[ne.by(1,12,34),ge+Math.PI/2],[b(133,-25.5),ge],[b(144,-26),ge]],s("#2b56a8")),Be([[ne.by(-1,58,25),ge],[b(155,-26.5),ge],[b(214,-20),ge],[b(214,23),ge]],s("#6b5a49"));{let K=Math.cos(ge+Math.PI/2),j=Math.sin(ge+Math.PI/2),q=b(140,-76),Fe=(at,y,J)=>new ee(q.x+at*K+J*j,q.y+y,q.z-at*j+J*K),je=[],me=["#77736c","#8a857b","#625f5a","#7f7566"].map(at=>s(at,{flatShading:!0})),gt=[[],[],[],[]],Ne=ge+Math.PI/2;T(Fe(0,1.35,0),6,2.9,3.5,Ne,s("#4a4742"));for(let at=0;at<5;at++){let y=.28+at*.6,J=at%2*.55;for(let Ue of[-1,1]){for(let ve=-3.2+J;ve<3.3;ve+=1.08)gt[Math.floor(a()*4)].push([Fe(ve+a()*.2,y,Ue*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Ne+a()*.2-.1]);for(let ve=-1.5+J;ve<1.6;ve+=1.05)gt[Math.floor(a()*4)].push([Fe(Ue*(3.12+a()*.22),y,ve),.7,.56+a()*.1,.95+a()*.25,Ne+a()*.2-.1])}}gt.forEach((at,y)=>w(new Ci(.62,0),me[y],at.map(([J,Ue,ve,Ce,mt])=>[J,Ue,ve,Ce,mt])));let Ze=13,_t=Array.from({length:Ze},(at,y)=>{let J=y/Ze*6.2832,Ue=.9+a()*.2;return[Math.cos(J)*5.3*Ue,Math.sin(J)*3.2*Ue]}),ct=[],st=(at,y,J)=>_t.map(([Ue,ve],Ce)=>Fe(Ue*at,y+Math.sin(Ce*2.3+J)*.08,ve*at)),nt=st(.9,2.85,0),yt=st(1,3.3,1),dt=st(.97,3.85,2),bt=st(.6,4.02,3),$t=Fe(0,4.05,0);for(let at=0;at<Ze;at++){let y=(at+1)%Ze;ct.push([nt[y],nt[at],yt[at],yt[y]],[yt[y],yt[at],dt[at],dt[y]],[dt[y],dt[at],bt[at],bt[y]],[bt[y],bt[at],$t,$t],[nt[at],nt[y],Fe(0,2.85,0),Fe(0,2.85,0)])}n(r(ct),B("#8b8a84",{flatShading:!0}),!0)}T(b(272,58,2.8),9,4.6,6,ge-.3,s("#b3282a")),T(b(272,58,5.3),9.4,.4,6.4,ge-.3,s("#2a2c30"));{let z=[];for(let q=-48;q<106;q+=6)z.push([b(q,-60.5,.3),5.8,1.5,1.6,ge]);w(m,s("#86857f"),z);let[X,K]=[177,-51];T(b(X,K,4),20,8.4,8,ge,s("#d9d8cd"));let j=[];for(let q=-9;q<=9;q++)for(let Fe of[-4.05,4.05])j.push([b(X+q,K+Fe,4),.25,7.8,.2,ge]);w(m,s("#bfbeb2"),j)}de([[198,-44],[150,-44],[104,-43],[103,-25]].map(([z,X])=>b(z,X)),8,D,.2);{let z=n(new yn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);z.scale.set(1,.13,1),z.position.copy(b(118,-36,-.15)),w(m,s("#f2efe6"),[[b(118,-36,.5),.45,.16,1.9,ge],[b(165,-36,.06),1.4,.2,1.4,ge+Math.PI/4]])}{let z=new On,X=s("#1f5a3a",{roughness:.8}),K=s("#eef0ea",{roughness:.6}),j=o(256,128,(Ze,_t,ct)=>{Ze.fillStyle="#6f7376",Ze.fillRect(0,0,_t,ct);for(let st=0;st<12;st++)for(let nt=-1;nt<18;nt++)Ze.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Ze.fillRect(nt*16+st%2*8,st*ct/12,15,ct/12-1)}),q=new Qt({map:j,roughness:.95,side:Dt});z.position.copy(b(213,4)),z.rotation.y=(Ve?Math.PI/2:0)-Math.PI/4,i.add(z);let Fe=(Ze,_t,ct,st,nt,yt,dt)=>{let bt=new Ft(m,dt);return bt.scale.set(Ze,_t,ct),bt.position.set(st,nt,yt),bt.castShadow=bt.receiveShadow=!0,z.add(bt),bt};Fe(22,9,11,0,4.5,-1,X);for(let Ze of[-10.8,10.8])Fe(.9,9,.9,Ze,4.5,7.2,K),Fe(.7,9,.7,Ze,4.5,4.5,K);Fe(10.5,4.6,.3,.6,5.6,4.6,K),Fe(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Ze=1;Ze<6;Ze++)Fe(9.7,.08,.35,.6,3.7+Ze*.63,4.75,s("#b9bab3"));Fe(11.4,.35,1.6,.6,3.3,5.2,K),Fe(2.2,2.6,.3,-7.8,5.6,4.6,K),Fe(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Ze=0;Ze<4;Ze++)Fe(2.2,.6,.2,8.6,7.2-Ze*.85,4.6,K);let je=(Ze,_t,ct)=>new ee(Ze,_t,ct),me=new Ft(r([[je(-12.2,9.1,8.6),je(12.2,9.1,8.6),je(12.2,13,-1),je(-12.2,13,-1)],[je(-12.2,13,-1),je(12.2,13,-1),je(12.2,9.1,-8),je(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),q);me.castShadow=!0,z.add(me),Fe(24.6,.8,.4,0,8.9,8.6,K);for(let Ze of[-11.05,11.05]){let _t=new Ft(r([[je(Ze,9,7.6),je(Ze,9,-7),je(Ze,12.8,-1),je(Ze,12.8,-.9)]]),B("#1f5a3a"));z.add(_t)}for(let Ze of[13,21.4]){let _t=new Ft(new Gt(1,1,3,10),s("#191b1e"));_t.position.set(Ze,1.5,2.6),z.add(_t)}let gt=[],Ne=(Ze,_t,ct,st,nt)=>{for(let yt=0;yt<nt;yt++)gt.push([b(vn(Ze,ct,yt/(nt-1)),vn(_t,st,yt/(nt-1)),.7),3.4,1.7,1.8,ge+a()*.3])};Ne(203,-28,228,-28,5),Ne(230,-22,230,24,7),Ne(203,29,228,29,5),w(m,s("#5d5e60"),gt)}Oe(...(z=>[z.x,-z.z])(W.P(...t(p+4,-3.7))),34,W.P(...t(p+4,-3.7)).y),n(new Gt(.14,.22,30,7),D,!1).position.copy(ne.P(...t(p+7,1),15));{let z=[],X=[];for(let[st,nt]of[[-17,24],[-26,14]]){let yt=dt=>-dt*Jt+ne.turn;for(let dt=0;dt<5;dt++){let bt=$t=>{let[at,y]=t(p+9+dt*2.3,st);return ne.P(at+$t*Math.cos(st*Jt),y-$t*Math.sin(st*Jt),1.2+dt*1.2)};z.push([bt(0),nt,.28,1.4,yt(st)]);for(let $t of[-nt/2+.2,0,nt/2-.2]){let at=bt($t),y=1.2+dt*1.2;at.y-=y/2,X.push([at,.2,y,.2,yt(st)])}}}w(m,s("#b9bec2",{metalness:.4,roughness:.4}),z),w(m,s("#6f767b"),X);let[K,j]=t(p+15,4),q=[];for(let st=0;st<16;st++){let nt=st/16*6.283;q.push([ne.P(K+Math.cos(nt)*9,j+Math.sin(nt)*7,.5),2.6,1.8,2,a()*3])}w(new Ci(.6,0),s("#8b8984",{flatShading:!0}),q),w(new yn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([st,nt,yt])=>[ne.P(K+st,j+nt,yt*.6),yt,yt,yt]));let Fe=(st,nt,yt)=>ne.by(1,st,nt,yt),je=[],me=[],gt=Math.PI/4+ne.turn;for(let[st,nt,yt,dt]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])je.push([Fe(st,yt,0),Fe(nt,dt,0),Fe(nt,dt,11),Fe(st,yt,11)]);je.push([Fe(100,45,11),Fe(168,45,11),Fe(168,59,11),Fe(100,59,11)]),n(r(je,st=>st===2||st===3?[0,0,5,4]:[0,0,22,st===4?5:4]),Z,!1,!1);for(let st of[100,117,134,151,168]){for(let nt of[45,59])me.push([Fe(st,nt,5.5),.3,11,.3,gt]);me.push([Fe(st,52,11),.3,.3,14,gt])}for(let st of[45,59])me.push([Fe(134,st,11),68,.3,.3,gt]);w(m,D,me);let Ne=s("#e0a92a"),Ze=s("#2f62b5"),_t=s("#b8402f"),ct=(st,nt,yt,dt,bt,$t,at,y=0)=>T(b(st,nt,yt),dt,bt,$t,ge+y,at);for(let st of[268,288]){ct(st,-154,5,.6,10,.6,Ze);for(let nt of[-1,1]){let yt=ct(st,-154+nt*2,5,.45,10.6,.45,Ze);yt.rotation.order="YXZ",yt.rotation.x=nt*.38}}ct(278,-154,10,21,.5,.5,Ze);for(let st of[274,282])ct(st,-154,2,2,.3,1,s("#22252a")),ct(st,-154,6,.1,8,.1,D);ct(302,-157,5,8,.5,8,Ne);for(let[st,nt]of[[298,-161],[306,-161],[298,-153],[306,-153]])ct(st,nt,5.5,.6,11,.6,Ze);ct(302,-157,11.2,9.4,.6,9.4,_t);{let st=ct(293,-157,2.7,12,.3,3,Ne);st.rotation.order="YXZ",st.rotation.z=.46;for(let nt of[-1.5,1.5]){let yt=ct(293,-157+nt,3,12,.9,.2,_t);yt.rotation.order="YXZ",yt.rotation.z=.46}ct(308,-157,2.8,.3,5.6,2.6,Ze)}for(let[st,nt]of[[259,-214],[259,-206],[279,-6]])T(b(st,nt,4),4,8,4,ge,s("#2f7a4b")),T(b(st,nt,8.2),4.4,.5,4.4,ge,s("#e9ecea"));de([Ge(26,72),...Array.from({length:13},(st,nt)=>Ge(85,48-nt*8)),Ge(26,-72)].map(([st,nt])=>b(st,nt)),3.4,re,.35),de([Ge(18,84),Ge(-9,40),Ge(-9,-40),Ge(18,-84)].map(([st,nt])=>b(st,nt)),8,D,.2),w(m,s("#fff"),[Ge(50,-45),Ge(70.7,0),Ge(50,45)].map(([st,nt])=>[b(st,nt,.15),1.3,.25,1.3,ge]))}{let[z,X]=[-398,-161],K=s("#3d4348"),j=s("#b9ad97"),q=Ve?0:-Math.PI/2;for(let Fe of[-1,1])T(b(z+14,X+Fe*62,3.6),30,7.2,9,q+Fe*Math.PI/4*-1+Math.PI/4*1,j),T(b(z+14,X+Fe*62,7.6),33,.8,12,q+Fe*Math.PI/4*-1+Math.PI/4,K);de([b(z+6,X-40),b(z-22,X-14),b(z-22,X+14),b(z+6,X+40)],16,D,.3),w(m,s("#fff"),[[z+127,X],[z+64,X-64],[z+64,X+64]].map(([Fe,je])=>[b(Fe,je,.2),1.4,.3,1.4,ge]))}{let z=Ve?W:ne,X=o(512,Ve?300:256,(ct,st,nt)=>{ct.fillStyle="#f4f5f2",ct.fillRect(0,0,st,nt);let yt=Ve?74:8;ct.fillStyle="#2446a4",ct.fillRect(8,yt,st-16,nt-yt-8),ct.textAlign="center",ct.font="bold 40px Arial",ct.fillStyle="#f4f5f2",ct.fillText("HOME",92,yt+46),ct.fillText("GUEST",st-96,yt+46),ct.font="bold 30px Arial",ct.fillText("INN",256,yt+140);for(let[dt,bt]of[["BALL",96],["STRIKE",256],["OUT",st-96]])ct.fillText(dt,bt,nt-44);ct.fillStyle="#15181c",ct.fillRect(48,yt+58,88,66),ct.fillRect(st-140,yt+58,88,66),ct.fillRect(232,yt+24,48,78)}),[K,j,q,Fe,je]=Ve?[123,20,15,8.8,12]:[168,22,14,7,17],me=z.by(-1,K,j,je),gt=new On,Ne=s(Ve?"#6a5a48":"#3b3a3c");gt.position.copy(me),gt.lookAt(z.P(0,30,je-3));let Ze=new Ft(m,s("#83898d")),_t=new Ft(new Sn(q,Fe),new Kt({map:X,color:"#c9c9c9"}));Ze.scale.set(q+.4,Fe+.4,.8),Ze.castShadow=!0,_t.position.z=.45,gt.add(Ze,_t);for(let ct of[-q*.25,q*.25]){let st=new Ft(m,Ne);st.scale.set(1.1,je,.9),st.position.set(ct,-je/2-1,-.7),gt.add(st)}i.add(gt)}let qe=["oak","oak","bare","bare","bare","birch","pine","pine"].map(z=>({k:z,l:[],m:new Kt({map:ze(z),alphaTest:.32,side:Dt,color:z==="pine"?"#b9c5b2":"#cfcdca"})})),rt=(z,X,K,j)=>[[0,0],[j,0],[-j,0],[0,j],[0,-j]].some(([q,Fe])=>se(z,X+q,K+Fe)),vt=(z,X,K,j)=>{let q=Math.hypot(z,X),Fe=Math.atan2(z,X)/Jt,je=E(1,z,X),me=E(-1,z,X),gt=_(1,z,X),Ne=_(-1,z,X);return Math.abs(Fe)<=47&&q<p+9||gt>-34&&gt<p+12&&je>-2&&je<K(gt)||Ne>-34&&Ne<p+12&&me>-2&&me<j(Ne)||q<52},tt=(z,X)=>{if([Te,te].some(q=>rt(q,z,X,5))||rt(oe,z,X,12)||Me.some(q=>rt(q,z,X,6))||[ft,ce,P].some(q=>rt(q,z,X,4))||z>150&&z<200&&X<-24&&X>-96||z>-64&&z<200&&X<-20&&X>-104||vt((z-X)*A,(z+X)*A,()=>30,q=>q<78?36:q<130?27:12))return!0;let K=-100-X,j=z+12;return!!vt((K-j)*A,(K+j)*A,q=>q>88&&q<176?66:40,()=>30)},Ot=b(45,-12),It=(z,X,K,j,q)=>{let Fe=q??(j?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),je=Fe>5?.48:.7;qe[Fe].l.push([b(z,X,-.5),K*je,K,K*je,a()*6])};for(let z=-500;z<560;z+=10)for(let X=-520;X<460;X+=10){let K=z+a()*9,j=X+a()*9,q=b(K,j),Fe=R(K,j);if(Fe>.1&&Fe<7.5||Math.hypot(q.x-Ot.x,q.z-Ot.z)>432||tt(K,j))continue;let je=[[34,0],[-34,0],[0,34],[0,-34]].some(([gt,Ne])=>tt(K+gt,j+Ne));if(a()>(je?.97:.46))continue;let me=a()<(j<-230&&K<40&&K>-110?.75:j<-100?.3:.24);It(K,j,(me?50:43)*(.72+a()*.5),me)}for(let[z,X,K,j]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])It(z,X,K,j>5,j);let Mt=[[0,0]];for(let z of[70,130,196])for(let X=-45;X<=45;X+=7.5)Mt.push(t(z,X));for(let z of[-1,1])Mt.push([z*62,26],[z*40,6]);let qt=(z,X,K)=>{let j=z.x,q=-z.z,Fe=Math.atan2(X.x-j,-X.z-q),je=Mt.map(([gt,Ne])=>[Math.atan2(gt-j,Ne-q),Math.hypot(gt-j,Ne-q)]),me=(gt,Ne)=>Math.abs(((gt-Ne)/Jt+540)%360-180);return K.map(([gt,Ne,Ze])=>{let _t=gt.x-j,ct=-gt.z-q,st=Math.hypot(_t,ct),nt=Math.atan2(_t,ct);if(st<120&&me(nt,Fe)<85||st<Ne*.9)return!0;let yt=Math.atan(Ne*.5/st)/Jt+1.5;return je.some(([dt,bt])=>st<bt&&me(nt,dt)<yt&&z.y*(1-st/bt)<gt.y+Ze*.97)})},xn=[[e(0,Ve?-106:-124,Ve?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let z of qe)z.l.sort((X,K)=>X[0].lengthSq()-K[0].lengthSq());for(let z of qe){let X=w(ke,z.m,z.l);X&&(X.renderOrder=1,X.frustumCulled=!1,M.push({m:X,hide:(K=>j=>j?qt(j.E,j.A,z.l):K??=xn.map(([q,Fe])=>qt(q,Fe,z.l)).reduce((q,Fe)=>q.map((je,me)=>je||Fe[me])))(null),at:z.l.map(K=>K[0]),was:z.l.map((K,j)=>{let q=new Yt;return X.getMatrixAt(j,q),q})}))}{let z=o(4096,256,(K,j,q)=>{K.clearRect(0,0,j,q);for(let[Fe,je,me]of[[100,.92,.5],[160,.74,.22]]){for(let gt=0;gt<Fe;gt++){let Ne=q*je*(.72+a()*.28),Ze=a()*j;K.drawImage(qe[a()<.3?6:Math.floor(a()*5)].m.map.image,Ze-Ne*.36,q-Ne,Ne*.72,Ne)}K.globalCompositeOperation="source-atop",K.fillStyle=`rgba(170,162,158,${me})`,K.fillRect(0,0,j,q),K.globalCompositeOperation="source-over"}});z.wrapS=Cn;let X=new Ft(new Gt(465,465,86,72,1,!0),new Kt({map:z,side:bn,transparent:!0,alphaTest:.3}));z.repeat.x=2,X.position.set(Ot.x,Ve?31:40,Ot.z),i.add(X)}{let z=o(256,128,(K,j,q)=>{K.clearRect(0,0,j,q);for(let Fe=0;Fe<230;Fe++){let je=j*(.5+(a()-.5)*.5),me=(je-j/2)/j*2.4+(a()-.5)*.8,gt=q*(.35+a()*.6);K.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],K.lineWidth=1+a()*1.8,K.beginPath(),K.moveTo(je,q),K.quadraticCurveTo(je+me*gt*.3,q-gt*.6,je+me*gt*.8,q-gt),K.stroke(),a()<.5&&(K.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],K.fillRect(je+me*gt*.7,q-gt*.9,5,4))}}),X=[];for(let K=-330;K<420;K+=8)for(let j=-400;j<340;j+=8){let q=K+a()*7,Fe=j+a()*7,je=Math.hypot(q-(Ve?0:60),Fe-(Ve?-190:60));if(je>330||tt(q,Fe)||a()>(je<210?.85:.3))continue;let me=4+a()*5;X.push([b(q,Fe,-.3),me*1.9,me,me*1.9,a()*6])}w(ke,new Kt({map:z,alphaTest:.4,side:Dt,color:"#c9bda9"}),X)}{let z=o(512,128,(j,q,Fe)=>{j.clearRect(0,0,q,Fe);for(let je=0;je<900;je++){let me=a()*q,gt=Fe*(.25+a()*.6);j.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],j.lineWidth=1+a()*1.6,j.beginPath(),j.moveTo(me,Fe),j.quadraticCurveTo(me+a()*14-7,Fe-gt*.6,me+a()*34-17,Fe-gt),j.stroke()}}),X=[],K=(j,q)=>j.slice(0,-1).forEach((Fe,je)=>{let me=j[je+1];X.push([Fe,me,me.clone().setY(me.y+q),Fe.clone().setY(Fe.y+q)])});z.wrapS=Cn;for(let j of[5,12,20]){let q=[];for(let Fe=-45;Fe<=9;Fe+=3)q.push(W.P(...t(p+j+a()*2,Fe)));K(q,5+j*.2)}for(let j of[13,21,30]){let q=[];for(let Fe=80;Fe<=206;Fe+=9)q.push(W.by(-1,Fe,(Fe<130?8:0)+j+a()*3));K(q,5+j*.14)}for(let j of[5,12]){let q=[];for(let Fe=26;Fe<=45;Fe+=3)q.push(ne.P(...t(p+j,Fe)));K(q,5+j*.2)}n(r(X,j=>[j*.31,0,j*.31+.31,1]),new Kt({map:z,alphaTest:.35,side:Dt,color:"#ded3c0"}),!1,!1)}let jn=Ve?ne:W;for(let z of Ve?[-1,1]:[1])for(let X=78;X<(Ve?170:104);X+=7+a()*12)h.push(jn.by(z,X,(Ve&&z>0?34:24)+a()*4));for(let z=0;z<7;z++)h.push(b(201-a()*1.5,-12+z*4+a()*2));for(let z=0;z<9;z++)h.push(b(66+z*4.4+a()*3,Ve?-66-a()*6:-46-a()*10));return be.thin=z=>{for(let X of M)X.m.count=Math.ceil(X.at.length*(.25+.75*z))},be}function A_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:u,put:f,run:d,link:g,pipe:M,yellow:p,box:m,offOf:S,alongOf:w,later:T,woods:U,paintTree:E,cross:_,flagpole:C}){let Z=[21.8,230.5],D=74/99.6,re=-66.6/99.6,de=(R,b,L=0)=>e(Z[0]+D*R-re*b,Z[1]+re*R+D*b,L),le=(R,b)=>(R-Z[0])*-re+(b-Z[1])*D,be=Math.atan2(-re,D)*-1,ze=(R,b)=>{let L=Math.atan2(R,b)/Jt,F=Math.hypot(R,b);return L>-46&&L<-9&&F>207+Math.max(0,L+20)*1.6&&F<330&&le(R,b)<-13},ke=(R,b={})=>s(R,{side:Dt,...b});{let L=new Sn(1300,1300,170,170);L.rotateX(-Math.PI/2),L.translate(0,0,-60);let F=L.attributes.position,W=[],ne=new zt,ge=new zt("#5f7236"),se=new zt("#7d7a45"),Te=new zt("#97928b"),oe=new zt("#6b5239");for(let Q=0;Q<F.count;Q++){let Re=F.getX(Q),Me=-F.getZ(Q),Ye=Math.hypot(Re,Me),Ge=Math.atan2(Re,Me)/Jt,ft=Ye<212&&Math.abs(Ge)<70||Math.max(Math.abs(Re),Math.abs(Me))<60;F.setY(Q,ft?-.8:-.25),ne.copy(ge).lerp(se,a()*.9),(S(1,Re,Me)>38&&w(1,Re,Me)<175&&(Me>-60||Re>40)||Ye>345&&Ge<0&&Ge>-75)&&ne.lerp(oe,.55+a()*.4),ze(Re,Me)&&ne.copy(Te).multiplyScalar(.9+a()*.16),W.push(ne.r,ne.g,ne.b)}L.setAttribute("color",new Wt(W,3)),L.computeVertexNormals();let fe=o(512,512,(Q,Re)=>{Q.fillStyle="#fff",Q.fillRect(0,0,Re,Re);for(let Me=0;Me<9e3;Me++)Q.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Q.globalAlpha=.2+a()*.4,Q.fillRect(a()*Re,a()*Re,1+a()*3,1+a()*3)});fe.wrapS=fe.wrapT=Cn,fe.repeat.set(30,30),n(L,new Qt({vertexColors:!0,map:fe,roughness:1}),!1).receiveShadow=!1}n(r([[de(-420,-11,.06),de(520,-11,.06),de(520,11,.06),de(-420,11,.06)]]),ke("#6e6e73"),!1);{let R=[];for(let b=-300;b<420;b+=26)R.push([de(b,-.25,.12),de(b+12,-.25,.12),de(b+12,.25,.12),de(b,.25,.12)]);n(r(R),ke("#cfc27a"),!1)}{let R=[],b=[];for(let L of[-250,-150,-58,34,200])R.push([de(L,14,16),.9,32,.9,0]),b.push([de(L,14,29),7,.5,.5,be+Math.PI/2]);u(new Gt(.42,.55,1,7),s("#6d5a48"),R),u(m,s("#5d4c3d"),b)}{let R=[];for(let F=-45;F<=45;F+=3)R.push(e(...t(l(F)+.3,F)));d(R,4,p,.34);let b=[],L=(F,W)=>e(...t(l(F)-.1,F),W);for(let[F,W]of[[-12,-4],[-2.4,14.6]])for(let ne=0,ge=6;ne<ge;ne++){let se=vn(F,W,ne/ge),Te=vn(F,W,(ne+1)/ge);b.push([L(se,.25),L(Te,.25),L(Te,3.75),L(se,3.75)])}n(r(b),ke("#1d5f45",{roughness:.85}),!0),u(new Gt(1,1,1,7),M,[-4,-3.2,-2.4].map(F=>[L(F,2.3),.24,4.6,.24]))}d([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,M,.22),d([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,M,.22);{let R=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],b=s("#8a7862");d(R,14,M,.22),d(R,7,M,.16),T.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),g,!1,!1));for(let L=0;L<3;L++){let F=R[L].clone().lerp(R[L+1],.5),W=R[L+1].clone().sub(R[L]);F.y=.5,f(F,W.length(),1,.5,-Math.atan2(W.z,W.x),b)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),ke("#174f3a",{roughness:1}),!0)}T.push(f(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[R,b,L,F]of[[-1,17,39,24],[1,14,34,20]]){let W=(Q,Re,Me)=>h(R,Q,Re,Me),ne=F+9,ge=s("#1f3a2c"),se=(Q,Re,Me,Ye,Ge,ft)=>[W(Q,Me,Ge),W(Re,Ye,Ge),W(Re,Ye,ft),W(Q,Me,ft)],Te=Math.PI/2-R*Math.PI/4;R<0?n(r([se(b,L,ne,ne,.6,6.6),se(b,b,F,ne,.6,6.8),se(L,L,F+3,ne,.6,6.8)]),ke("#1f7152",{roughness:.9}),!0):n(r([se(b,b,F,ne,0,7),se(L,L,F,ne,0,7)],()=>[0,0,3,2.3]),g,!1,!1),n(r([[W(b-1.4,F-2,8.8),W(L+1.4,F-2,8.8),W(L+1.4,ne+1,7.3),W(b-1.4,ne+1,7.3)]]),ke("#33423b"),!0),n(r([se(b-1.4,L+1.4,F-2,F-2,7.7,8.7),se(b-1.4,L+1.4,ne+1,ne+1,6.4,7.25)]),ke("#1a2f24"),!1),n(r([se(b-1.4,L+1.4,F-2.05,F-2.05,8.68,8.92)]),ke("#c9d2cf"),!1),f(W((b+L)/2,ne-1.6,1.7),L-b-2,.25,1.4,Te,s("#b9bdb8")),f(W((b+L)/2,ne-.3,3),L-b,.5,.3,Te,ge),f(W((b+L)/2,F,.5),L-b,1,.4,Te,ge);let oe=[],fe=4;for(let Q=0;Q<=fe;Q++)for(let Re of[F,ne])oe.push([W(vn(b+.3,L-.3,Q/fe),Re,Re===F?3.8:3.4),.5,Re===F?7.6:6.8,.5,Te]);u(m,ge,oe);for(let Q=0;Q<=fe;Q++)for(let Re of[-1,1]){let Me=vn(b+.3,L-.3,Q/fe),Ye=W(Me,F,5.6),Ge=W(An(Me+Re*2.3,b,L),F,7.7),ft=Ye.distanceTo(Ge);if(ft<2.4)continue;let te=n(new Gt(.2,.2,ft,5),ge,!1);te.position.copy(Ye).lerp(Ge,.5),te.quaternion.setFromUnitVectors(new ee(0,1,0),Ge.clone().sub(Ye).normalize())}if(n(r([se(b,L-3.5,F,F,1,6.6)],()=>[0,0,6,1.9]),g,!1,!1),n(new Gt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(W(L-2,F+3,1.5)),R<0){let Q=o(256,64,(Ye,Ge,ft)=>{Ye.fillStyle="#e9ebe6",Ye.fillRect(0,0,Ge,ft),Ye.fillStyle="#2a62b8",Ye.font="bold 50px Arial",Ye.textAlign="center",Ye.textBaseline="middle",[..."HOME"].forEach((te,ce)=>Ye.fillText(te,Ge*(.16+ce*.227),ft/2+3))}),Re=F-2.15,Me=(b+L)/2;n(r([[W(Me+3,Re,7.5),W(Me-3,Re,7.5),W(Me-3,Re,8.65),W(Me+3,Re,8.65)]],()=>[1,0,0,1]),new Kt({map:Q,side:Dt}),!1,!1)}}let Oe=(R,b,L,F,W)=>{let ne=[],ge=[];for(let se=0;se<5;se++)ne.push([R(0,se*2.3,1.2+se*1.25-(F==="#f0f2f0"?.3:0)),L,F==="#f0f2f0"?.9:.28,1.5,b]),ge.push([R(0,se*2.3-1.1,.5+se*1.2),L,.2,.9,b]);u(m,s(F,{roughness:.5}),ne);for(let se of[-L/2+.2,L/2-.2])for(let Te=0;Te<5;Te++)ge.push([R(se,Te*2.3,(4+Te*1.25)/2),.18,4+Te*1.25,.18,b]);ge.push([R(0,10.4,9.2),L,.2,.2,b],[R(0,10.4,7.6),L,.2,.2,b]),u(m,s(F==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ge);for(let se=0;se<5;se++)for(let Te=1.5-L/2;Te<L/2;Te+=2.4)a()<W&&c.push(R(Te,se*2.3,1.2+se*1.25))};for(let[R,b,L]of[[-1,66,33],[1,52,30]])Oe((F,W,ne)=>h(R,b+F,L+W,ne),Math.PI/2-R*Math.PI/4,17,"#2b63c9",.45);{let R=16.3*Jt;Oe((b,L,F)=>{let[W,ne]=t(l(-16.3)+5+L,-16.3);return e(W+b*Math.cos(R),ne+b*Math.sin(R),F)},R,22,"#f0f2f0",.3)}C(...t(214,-8.3),27);{let[R,b]=t(200,-2.2),L=2.2*Jt,F=s("#e6e9e4");f(e(R,b,4.4),17,8.8,11,L,s("#23402f")),f(e(R,b,9),19,.5,13,L,F),f(e(R+4,b-5.6,5.4),4.6,3,.3,L,s("#141a17")),f(e(R-4.6,b-5.6,3.6),3,6.8,.3,L,F)}{let R=[];for(let L=-40;L<-20;L+=1.9+a()*2.4){let F=1.5+a()*1.7;R.push([e(...t(l(L)+11+a()*5,L),F*.35),F*1.3,F*.85,F,a()*3])}u(new Ci(1,0),s("#96938c",{flatShading:!0}),R);let b=s("#6b5a49");for(let L of[-35.5,-27]){let F=e(...t(l(L)+23,L)),W=-L*Jt,ne=Math.cos(W),ge=Math.sin(W),se=(Te,oe)=>F.clone().add(new ee(Te*ge,oe,Te*ne));f(se(0,2.5),6,.25,2.5,W,b),f(se(2.3,1.5),6,.2,.9,W,b),f(se(-2.3,1.5),6,.2,.9,W,b),f(se(0,1.2),4.4,2.3,.3,W,b)}}{let[R,b]=t(187,-48.5);f(e(R,b,4),4.2,8,4.2,.6,s("#e9ecea")),f(e(R,b,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Ve=(R,b,L,F,W,ne,ge,se=.32)=>{let Te=new On;Te.position.copy(R),Te.rotation.y=W;let oe=new Ft(m,ne);oe.scale.set(b,F,L),oe.position.y=F/2,oe.castShadow=!0,Te.add(oe);let fe=(ft,te,ce)=>new ee(ft,te,ce),Q=b/2+1,Re=L/2+1,Me=F+b*se,Ye=new Ft(r([[fe(-Q,F,Re),fe(-Q,F,-Re),fe(0,Me,-Re),fe(0,Me,Re)],[fe(Q,F,-Re),fe(Q,F,Re),fe(0,Me,Re),fe(0,Me,-Re)]]),ge);Ye.castShadow=!0;let Ge=new Ft(r([[fe(-b/2,F,L/2),fe(b/2,F,L/2),fe(0,Me-.4,L/2),fe(0,Me-.4,L/2)],[fe(-b/2,F,-L/2),fe(b/2,F,-L/2),fe(0,Me-.4,-L/2),fe(0,Me-.4,-L/2)]]),ne);return Te.add(Ye,Ge),i.add(Te),Te},A=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],B=new Kt({color:"#39434d"}),Y=s("#f7f7f3"),k=[[],[]];A.forEach(([R,b,L,F,W,ne,ge],se)=>{let Te=Ve(de(R,b),W,ne,ge,be+(se%2?0:Math.PI/2),ke(L),ke(F),.3);for(let oe of[-1,1])for(let fe of[-1,0,1])for(let Q of["z","x"]){let Re=fe*(Q==="z"?W:ne)*.31;for(let[Me,Ye,Ge]of[[k[0],1,.16],[k[1],.74,.26]]){let ft=new kn;ft.scale.set(Q==="z"?3.4*Ye:Ge,4.6*(Ye+.06),Q==="z"?Ge:3.4*Ye),ft.position.set(Q==="z"?Re:oe*(W/2+.05),ge*.55,Q==="z"?oe*(ne/2+.05):Re),Te.add(ft),Me.push(ft)}}}),[Y,B].forEach((R,b)=>{i.updateMatrixWorld(!0);let L=k[b],F=new ri(m,R,L.length);L.forEach((W,ne)=>F.setMatrixAt(ne,W.matrixWorld)),i.add(F)});{let R=Ve(de(122,32),22,44,9,be+Math.PI/2,ke("#d9d8cf"),ke("#8a938f"),.2),b=(L,F,W,ne,ge,se,Te)=>{let oe=new Ft(m,Te);oe.scale.set(L,F,W),oe.position.set(ne,ge,se),R.add(oe)};for(let L of[-1,1])b(.3,7,11,L*11.1,3.6,-14,Y),b(.3,7.4,24,L*11.1,3.8,7,s("#2a2d30"))}{let R=(b,L,F,W,ne)=>{let ge=new On;ge.position.copy(e(b,L)),ge.rotation.y=ne;let se=o(1024,256,(Ge,ft,te)=>{Ge.fillStyle="#cbbd9f",Ge.fillRect(0,0,ft,te),Ge.fillStyle="rgba(90,75,50,.12)";for(let ce=0;ce<te;ce+=7)Ge.fillRect(0,ce,ft,1.5);for(let ce=0;ce<14;ce++)for(let P=0;P<3;P++){let Ie=(ce+.32)*ft/14,ye=(P+.24)*te/3;Ge.fillStyle="#f3f0e6",Ge.fillRect(Ie-3,ye-3,32,46),Ge.fillStyle=(ce*5+P*3)%7<2?"#ffdf9e":"#3a4650",Ge.fillRect(Ie,ye,26,40)}}),Te=new Qt({map:se,roughness:.9}),oe=ke("#3f444c"),fe=new Ft(m,Te);fe.scale.set(F,30,W),fe.position.y=15,ge.add(fe);let Q=(Ge,ft,te)=>new ee(Ge,ft,te),Re=F/2+2,Me=W/2+2,Ye=F/2-W*.42;ge.add(new Ft(r([[Q(-Re,30,Me),Q(Re,30,Me),Q(Ye,46,0),Q(-Ye,46,0)],[Q(Re,30,-Me),Q(-Re,30,-Me),Q(-Ye,46,0),Q(Ye,46,0)],[Q(Re,30,Me),Q(Re,30,-Me),Q(Ye,46,0),Q(Ye,46,0)],[Q(-Re,30,-Me),Q(-Re,30,Me),Q(-Ye,46,0),Q(-Ye,46,0)]]),oe)),i.add(ge)};R(-12,-185,118,56,.16),R(-205,-330,118,56,-.3)}let xe=["oak","bare","bare","bare","pine","pine"].map(R=>({k:R,l:[],m:new Kt({map:E(R),alphaTest:.32,side:Dt,color:R==="pine"?"#aebba9":"#c4c2c0"})})),N=(R,b,L,F,W)=>{let ne=Math.atan2(R,b)/Jt,ge=Math.hypot(R,b);if(!W){if(ze(R,b)||Math.abs(le(R,b))<20||Math.abs(ne)<=46&&ge<l(An(ne,-45,45))+34||b>-150&&ge<190&&Math.abs(R)<(b+126)*.6+26||R<0&&S(-1,R,b)<90&&w(-1,R,b)>-20&&w(-1,R,b)<235)return;for(let[Q,Re]of[...A,[122,32]]){let Me=de(Q,Re);if(Math.hypot(Me.x-R,-Me.z-b)<34)return}if(ge<62||Math.abs(R+12)<92&&b<-128&&b>-260||Math.hypot(R+205,b+330)<90||R<-40&&b<-20&&b>-300&&a()<.85)return;let oe=S(1,R,b),fe=w(1,R,b);if(fe>10&&fe<160&&oe>-5&&oe<45)return}let se=F?4+(a()<.5?0:1):Math.floor(a()*4),Te=F?.5:.72;xe[se].l.push([e(R,b,-.5),L*Te,L,L*Te,a()*6])};for(let[R,b,L,F]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])N(...t(R,b),L,F,!0);for(let R=140;R>-60;R-=13)for(let b of[47,66,90,118]){let L=h(1,R+a()*9,b+a()*9);N(L.x,-L.z,46+a()*24,a()<.55)}for(let R=-62;R<-13;R+=1.5)for(let b of[348,372,398])N(...t(b+a()*14,R+a()),44+a()*18,a()<.55);for(let R=0;R<480;R++){let b=a()*360-180,L=80+a()**.7*330;b<-52&&b>-118&&L<300||b>-52&&b<3&&L<335||b>=3&&b<62&&a()<.35||N(...t(L,b),36+a()*20,a()<(b>60?.4:.12))}for(let R of xe){let b=u(_,R.m,R.l);b&&(b.renderOrder=1,b.frustumCulled=!1,U.push({m:b,at:R.l.map(L=>L[0]),was:R.l.map((L,F)=>{let W=new Yt;return b.getMatrixAt(F,W),W})}))}{let R=o(4096,256,(L,F,W)=>{L.clearRect(0,0,F,W);for(let[ne,ge,se]of[[110,.9,.5],[170,.72,.22]]){for(let Te=0;Te<ne;Te++){let oe=W*ge*(.72+a()*.28),fe=a()*F;L.drawImage(xe[a()<.28?4:Math.floor(a()*4)].m.map.image,fe-oe*.36,W-oe,oe*.72,oe)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(166,162,164,${se})`,L.fillRect(0,0,F,W),L.globalCompositeOperation="source-over"}});R.wrapS=Cn;let b=new Ft(new Gt(455,455,72,72,1,!0),new Kt({map:R,side:bn,transparent:!0,alphaTest:.3}));R.repeat.x=2,b.position.y=33,i.add(b)}for(let R=84;R<170;R+=6+a()*11)c.push(h(-1,R,(R>98?38:31)+a()*4));for(let R=66;R<108;R+=7+a()*9)c.push(h(1,R,28+a()*4));for(let[R,b]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(b,R)))}function E_(i,e){let t=new $l({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Xn,t.toneMapping=Io,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new io,s=new ni(40,1.78,.5,2600),r=rd(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=e.own===4,u=e.own===5,f=u?62:l||h?46:c?40:a?50:e.base*.67;n.fog=a?new xr("#c9b9a8",260,1300):new xr("#6a5577",300,1500);let d=e.wall,g=x=>{let H=An(x,-45,45),O=0;for(;O<d.length-2&&H>d[O+1].d;)O++;let ie=d[O],$=d[O+1],[ue,Ee]=on(ie.r,ie.d),[we,Ke]=on($.r,$.d),[ut,kt]=on(1,H);return(ue*(Ke-Ee)-Ee*(we-ue))/(ut*(Ke-Ee)-kt*(we-ue))},M=(x,H,O,ie=!0)=>{let $=new Ft(x,H);return $.castShadow=!!O,$.receiveShadow=ie,n.add($),$},p=(x,H={})=>new Qt({color:x,roughness:.85,...H}),m=(x,H)=>{let O=[],ie=[];x.forEach((ue,Ee)=>{let we=H?H(Ee):[0,0,1,1],Ke=[[we[0],we[1]],[we[2],we[1]],[we[2],we[3]],[we[0],we[3]]];for(let ut of[0,1,2,0,2,3])O.push(ue[ut].x,ue[ut].y,ue[ut].z),ie.push(...Ke[ut])});let $=new gn;return $.setAttribute("position",new Wt(O,3)),$.setAttribute("uv",new Wt(ie,2)),$.computeVertexNormals(),$},S={value:1};if(n.add(new Ft(new yn(1900,32,20),new Si({uniforms:{dusk:S},side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let O=0;O<420;O++){let ie=r()*6.283,$=.32+r()*1.1;x.push(Math.cos(ie)*Math.cos($)*1700,Math.sin($)*1700,Math.sin(ie)*Math.cos($)*1700)}let H=new gn;H.setAttribute("position",new Wt(x,3)),n.add(new ps(H,new is({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),H=Math.round(x*1.6),O=ai(256,512,(ue,Ee,we)=>{ue.fillStyle="#000",ue.fillRect(0,0,Ee,we);for(let Ke=6;Ke<we;Ke+=9)for(let ut=4;ut<Ee;ut+=11)r()<.27&&(ue.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ue.globalAlpha=.15+r()**2*.85,ue.fillRect(ut,Ke,5,4))}),ie=new ri(new cn(1,1,1),new Qt({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:O,emissiveIntensity:.7}),Math.max(1,H)),$=new Yt;for(let ue=0;ue<H;ue++){let Ee=ue<x?-85+r()*170:95+r()*170,we=620+r()*420,Ke=22+r()**2.4*(e.city==null?105:40+100*e.city),[ut,kt]=on(we,Ee);$.compose(Nt(ut,kt,Ke/2-4),new qn().setFromAxisAngle(new ee(0,1,0),r()*.5),new ee(28+r()*42,Ke,28+r()*42)),ie.setMatrixAt(ue,$)}H&&n.add(ie)}n.add(a?new Er("#bcd2ff","#6b5a3c",1.05):new Er("#8fa8ee","#2b3a22",.62));let w=new Os(a?"#ffe2b4":"#fff4dc",a?3:2.7);w.position.copy(a?Nt(-190,-40,190):Nt(70,-70,260)),w.target.position.copy(Nt(0,105)),w.castShadow=!0,w.shadow.mapSize.set(2048,2048),w.shadow.bias=-4e-4,w.shadow.normalBias=.35,Object.assign(w.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(w,w.target);let T=new Os("#dfeaff",.9);T.position.copy(Nt(-150,40,120)),n.add(T);let U=new Os("#cfe0ff",.8);U.position.copy(Nt(30,330,120)),n.add(U);let E=(x,H)=>{let[O,ie]=on((x<0?d[0]:d.at(-1)).r*H,45*x),$=1-Math.min(1,H*H);return{x:O,y:ie,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:$,o:9+17*$,b:x>0?135:225}},_=[];{let x=(H,O)=>({...E(H,1.02),nx:Math.sin(O*Jt),ny:Math.cos(O*Jt),b:O,corner:!0});for(let H of[54,70,86,102,118])_.push(x(1,H));for(let H=1.02;H>.03;H-=.11)_.push(E(1,H));for(let H=135;H<=225;H+=7.5)_.push({x:0,y:0,nx:Math.sin(H*Jt),ny:Math.cos(H*Jt),u:1,o:26,b:H});for(let H=.03;H<1.03;H+=.11)_.push(E(-1,H));for(let H of[242,258,274,290,306])_.push(x(-1,H))}let C=-150,Z=-50,D=300,re=e.base,de=ai(2048,2048,(x,H)=>{let O=H/D,ie=(He,ht)=>[(He-C)*O,H-(ht-Z)*O],$=(He,ht)=>{x.beginPath(),He.forEach((Je,Lt)=>x[Lt?"lineTo":"moveTo"](...ie(...Je))),x.closePath(),ht&&(x.fillStyle=ht,x.fill())},ue=(He,ht,Je,Lt)=>{x.beginPath(),x.arc(...ie(He,ht),Je*O,0,6.2832),x.fillStyle=Lt,x.fill()},Ee=u?"#a19c90":h?"#a3988a":l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",we=He=>{let ht=[];for(let Je=-45;Je<=45;Je+=.5)ht.push(on(g(Je)-He,Je));return ht};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,H,H),a&&!l&&x.clearRect(0,0,H,H);let Ke=He=>_.filter(ht=>!ht.corner).map(ht=>{let Je=Math.max(0,ht.o-He);return[ht.x+ht.nx*Je,ht.y+ht.ny*Je]});if(!(h||u))if(l){$([...Array.from({length:23},(ht,Je)=>on(212+Math.max(0,Je*2-34)*1.2,Je*1.6-46)),on(330,-10),on(360,-46)],"#97928b");let He=(ht,Je,Lt)=>[(ht*Je+ht*Lt)*Math.SQRT1_2,(Je-Lt)*Math.SQRT1_2];$([[0,0],...we(0)],"#5d7a33"),$([[0,0],He(-1,0,4),He(-1,42,17),He(-1,44,24),[-22,-16],[-14,-19],[12,-19],He(1,16,20),He(1,36,20),He(1,32,14),He(1,8,9)],Ee),x.strokeStyle=Ee,x.lineJoin="round",x.lineWidth=4*O,x.stroke()}else if(a){let He=(Xe,wt,Bt)=>[(Xe*wt+Xe*Bt)*Math.SQRT1_2,(wt-Bt)*Math.SQRT1_2],ht=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Je=c?11:14,Lt=-25;$([...we(-1),...ht[1].map(Xe=>He(1,...Xe)),[Je,Lt],[-Je,Lt],...ht[-1].reverse().map(Xe=>He(-1,...Xe))],"#4b6b2c"),$(c?[He(1,48,27.2),He(1,1,27.9),[Je,Lt],[-Je,Lt],He(-1,1,25.2),He(-1,51,20.2),[0,60]]:[He(1,68,17.8),He(1,4,25.8),[Je,Lt],[-Je,Lt],He(-1,4,25.8),He(-1,75,17.8),[0,60]],Ee),c&&ue(0,43,58,Ee)}else $([...we(-1),...Ke(-3)],Ee),$([[0,0],...Ke(7).filter((He,ht,Je)=>ht&&ht<Je.length-1)],"#356b26"),$([[0,0],...we(8)],"#356b26");if(h&&ed({poly:$,disc:ue,F3:(He,ht,Je)=>[(He*ht+He*Je)*Math.SQRT1_2,(ht-Je)*Math.SQRT1_2],arcAt:we,g:x,pol:on,dirt:Ee}),u)id({poly:$,disc:ue,arcAt:we,g:x,P:ie,k:O,fence:g,pol:on});else{x.save(),$([[0,0],...we(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...ie(0,0)),x.rotate(-Math.PI/4);for(let He=-40;He<40;He++)for(let ht of[0,1]){x.fillStyle=He&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Je=9.5*O;ht?x.fillRect(He*Je,-400*O,Je,800*O):x.fillRect(-400*O,He*Je,800*O,Je)}x.restore()}x.save();{let He=1.7*Math.SQRT1_2,[ht,Je]=on(re*2.4,45);$([[0,-1.7/Math.SQRT1_2],[-ht-He,Je-He],[0,re*3.6],[ht+He,Je-He]])}x.clip(),h||u||(l?ue(0,46,50,Ee):c?ue(0,43,58,Ee):a?ue(0,50,59,Ee):ue(0,re*.67,re*1.055,Ee)),x.restore();let ut=4.4;if(!(h||u)){c||$([[0,ut*1.5],on(re-ut*.6,41.6),[0,re*1.414-ut*1.1],on(re-ut*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),ue(0,0,l||c?12:a?10:8.2,Ee),x.strokeStyle=Ee,x.lineWidth=3.4*O;for(let He of[-1,1])x.beginPath(),x.moveTo(...ie(0,0)),x.lineTo(...ie(...on(re,45*He))),x.stroke(),ue(He*14,-10,1.8,Ee);l&&$([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*O,x.beginPath(),x.arc(...ie(0,f),8*O,0,6.2832),x.stroke()):ue(0,f,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f")}if(!u)if(e.own){let He=[4.3,.33,3.3,6.4,.71],ht=Math.max(2.6,.34*O);x.strokeStyle="#f4f1e8",x.lineWidth=ht;for(let Je of[-1,1])x.beginPath(),x.moveTo(...ie(Je*He[0],He[0])),x.lineTo(...ie(...on(g(45*Je),45*Je))),x.stroke(),x.strokeRect(...ie(Je>0?.71+He[1]:-.71-He[1]-He[2],He[4]+He[3]/2),He[2]*O,He[3]*O)}else{x.lineWidth=Math.max(2.4,.28*O),x.strokeStyle="#f4f1e8";for(let He of[-1,1])x.beginPath(),x.moveTo(...ie(He*1.6,1.6)),x.lineTo(...ie(...on(g(45*He),45*He))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...ie(He>0?.7:-2.7,1.6),2*O,3.1*O),x.lineWidth=Math.max(2.4,.28*O)}let kt=x.getImageData(0,0,H,H),Ct=kt.data,ot=5;for(let He=0;He<Ct.length;He+=4){ot=ot*16807%2147483647;let ht=ot%100/100-.5,Je=Ct[He]>Ct[He+1]?17:26;Ct[He]+=ht*Je,Ct[He+1]+=ht*Je,Ct[He+2]+=ht*Je*.7}x.putImageData(kt,0,0);for(let He=0;He<260;He++){let[ht,Je]=[C+r()*D,Z+r()*D],Lt=(4+r()*16)*O,[Xe,wt]=ie(ht,Je),Bt=x.createRadialGradient(Xe,wt,0,Xe,wt,Lt);Bt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Bt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Bt,x.fillRect(Xe-Lt,wt-Lt,2*Lt,2*Lt)}}),le=ai(256,256,(x,H)=>{let O=x.createImageData(H,H);for(let ie=0;ie<O.data.length;ie+=4){let $=90+r()*165;O.data[ie]=O.data[ie+1]=O.data[ie+2]=$,O.data[ie+3]=255}x.putImageData(O,0,0)});le.wrapS=le.wrapT=Cn,le.repeat.set(70,70),le.colorSpace=Ni;{let x=new Sn(D,D);x.rotateX(-Math.PI/2);let H=M(x,new Qt({map:de,bumpMap:le,bumpScale:1.1,roughness:.96}));H.position.copy(Nt(C+D/2,Z+D/2)),a&&(H.material.transparent=!0,H.material.alphaTest=.5);let O=new rs(1500,40);O.rotateX(-Math.PI/2),M(O,p(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let x=M(new yn(4.4,28,10,0,7,0,1.2),p(h?"#b0a596":l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:le,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(Nt(0,f,c||u?-1:-.1)),M(new cn(1,.12,.3),p("#fff"),!1).position.copy(Nt(0,f,c||u?.07:.42));for(let[O,ie]of[on(re,45),[0,re*1.414],on(re,-45)]){let $=M(new cn(.9,.22,.9),p("#fff",{roughness:.5}),!0);$.position.copy(Nt(O,ie,.12)),$.rotation.y=Math.PI/4}M(new Gt(.62,.62,.06,5),p("#fff"),!1).position.copy(Nt(0,.2,.06))}let be=ai(2048,512,(x,H,O)=>{x.fillStyle=o.wall,x.fillRect(0,0,H,O);for(let we=0;we<26;we++)for(let Ke=0;Ke<4;Ke++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(we*H/26,Ke*O/4,H/26,O/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(we*H/26,Ke*O/4,H/26,O/4);for(let we=0;we<500;we++){let Ke=r()*H,ut=O*.35+r()*O*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Ke,ut,1.5+r()*3,0,6.2832),x.fill()}let ie=H*.26,$=H*.48,ue=O*.56,Ee=O*.38;x.fillStyle="#123524",x.fillRect(ie,ue,$,Ee),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(ie,ue,$,Ee),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let we=0;we<3;we++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][we],ie+24,ue+Ee*(we+.5)/3+2),x.textAlign="center";for(let Ke=0;Ke<12;Ke++){let ut=ie+254+Ke*58+(Ke>8?22:0),kt=ue+Ee*(we+.5)/3;x.fillStyle="#0b2417",x.fillRect(ut-25,kt-25,50,50),x.fillStyle=we?"#f4f6f0":"#f7c948",x.fillText(we?Ke<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Ke+we*6-6]):Ke>8?String([[3,7,0],[4,8,1]][we-1][Ke-9]):"":Ke<9?String(Ke+1):"RHE"[Ke-9],ut,kt+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([we,Ke,ut,kt],Ct)=>{let ot=ue+Ee*(Ct+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(we,ie-122,ot+2);for(let He=0;He<Ke;He++)x.fillStyle=He<kt?ut:"#0b2417",x.beginPath(),x.arc(ie-98+He*32,ot,11,0,6.2832),x.fill()})}),ze=ai(512,128,(x,H,O)=>{x.fillStyle=o.wall,x.fillRect(0,0,H,O);for(let ie=0;ie<8;ie++){let $=x.createLinearGradient(ie*64,0,ie*64+64,0);$.addColorStop(0,"rgba(0,0,0,.4)"),$.addColorStop(.12,"rgba(255,255,255,.09)"),$.addColorStop(.88,"rgba(0,0,0,.02)"),$.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=$,x.fillRect(ie*64,0,64,O)}x.fillStyle=o.line,x.fillRect(0,0,H,9)});ze.wrapS=Cn;let ke=e.boston?ai(2048,256,(x,H,O)=>{x.fillStyle=o.wall,x.fillRect(0,0,H,O);for(let $=0;$<9;$++)x.fillStyle=`rgba(${$&1?"0,0,0":"255,255,255"},.03)`,x.fillRect($*H/9,0,H/9,O),x.fillStyle="rgba(0,0,0,.28)",x.fillRect($*H/9,0,2,O);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,H,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,H,4),x.fillRect(0,O-14,H,14);let ie=($,ue,Ee,we,Ke)=>{x.fillStyle="#16382b",x.fillRect($-6,ue-6,Ee+12,we+12),x.fillStyle=Ke,x.fillRect($,ue,Ee,we)};ie(H*.47,O*.3,190,O*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let $=1;$<6;$++)x.beginPath(),x.moveTo(H*.47,O*(.3+$*.7/6)),x.lineTo(H*.47+190,O*(.3+$*.7/6)),x.stroke();ie(H*.78,O*.24,150,O*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(H*.78+74,O*.24,3,O*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(d[1].r*(e.size||1))),H*.045,O*.62),x.fillText(String(Math.round(d[2].r*(e.size||1))),H*.945,O*.62);for(let $=0;$<260;$++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*H,O*(.35+r()*.6),1.5+r()*2.5,0,6.2832),x.fill()}):null,Oe=(x,H,O,ie,$=8)=>{x.fillStyle=ie,x.fillRect(0,0,H,O);for(let ue=0,Ee=0;ue<O;ue+=$,Ee++)for(let we=Ee%2?-$*1.3:0;we<H;we+=$*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(we+1,ue+1,$*2.6-2,$-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(we,ue,$*2.6,1),x.fillRect(we,ue,1,$)},Ve=e.tex?ai(512,256,(x,H,O)=>{if(Oe(x,H,O,"#8a4b38",14),e.tex==="ivy")for(let ie=0;ie<5200;ie++){let $=r()*H,ue=r()**1.25*O;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse($,ue,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;Ve&&(Ve.wrapS=Cn);let A=x=>Ve&&(e.tex==="ivy"||d[x].d>=17);if(a||d.slice(0,-1).forEach((x,H)=>{let O=d[H+1],[ie,$]=on(x.r,x.d),[ue,Ee]=on(O.r,O.d),[we,Ke]=on(x.r+1.1,x.d),[ut,kt]=on(O.r+1.1,O.d),Ct=Math.hypot(ue-ie,Ee-$),ot=H===e.tall,He=e.boston&&(H===1||H===2)?H:0;if(M(m([[Nt(ie,$,0),Nt(ue,Ee,0),Nt(ue,Ee,O.h0),Nt(ie,$,x.h1)]],()=>He===2?[.12,0,.42,1]:[0,0,ot||He?1:Ct/24,1]),new Qt({map:ot?be:He?ke:A(H)?Ve:ze,roughness:A(H)?.95:.72}),!0),M(m([[Nt(ie,$,x.h1),Nt(ue,Ee,O.h0),Nt(ut,kt,O.h0),Nt(we,Ke,x.h1)]]),p(ot?"#a33428":He?"#5d9a80":o.line,{roughness:.6}),!1),He){let ht=(Je,Lt)=>{let[Xe,wt]=on(Je.r+1.1,Je.d);return Nt(Xe,wt,Lt)};M(m([[ht(x,x.h1),ht(O,O.h0),ht(O,O.h0+1),ht(x,x.h1+1)]]),p("#3f8067",{side:Dt}),!1)}}),!h&&!u)for(let[x,H]of[[d[0],-1],[d.at(-1),1]]){let[O,ie]=on(x.r,x.d),$=a?16:Math.max(24,x.h1+12);M(new Gt(.28,.28,$,10),p("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Nt(O,ie,$/2)),M(new Sn(1.4,$-9),new Qt({color:"#ffcf33",transparent:!0,opacity:.45,side:Dt}),!1).position.copy(Nt(O-H*.9,ie,$/2+4))}let B=[],Y=[],k=[],xe=B,N=[],R=[],b=0;function L(x,H,O=.86,ie=xe){for(let $=0;$<x.length-1;$++){let ue=x[$],Ee=x[$+1],we=(Ct,ot,He)=>Nt(vn(Ct[0],Ct[2],ot),vn(Ct[1],Ct[3],ot),He),Ke=(Ct,ot)=>vn(Ct[4],Ct[5],ot/H);k.push([we(ue,0,ue[6]||0),we(Ee,0,Ee[6]||0),we(Ee,0,Ee[4]),we(ue,0,ue[4])]);for(let Ct=0;Ct<H;Ct++){let ot=Ct/H,He=(Ct+1)/H,ht=Ke(ue,Ct),Je=Ke(Ee,Ct),Lt=Ke(ue,Ct+1),Xe=Ke(Ee,Ct+1);ie.push([we(ue,ot,ht),we(Ee,ot,Je),we(Ee,He,Je),we(ue,He,ht)],[we(ue,He,ht),we(Ee,He,Je),we(Ee,He,Xe+b),we(ue,He,Lt+b)]);let wt=we(ue,ot+.45/H,ht),Bt=we(Ee,ot+.45/H,Je),fn=Math.floor(wt.distanceTo(Bt)/.98);for(let Wn=0;Wn<fn;Wn++){let Pn=(Wn+.5)/fn;r()<O&&(Wn+$*7)%21>1&&Y.push(wt.clone().lerp(Bt,Pn))}}for(let[Ct,ot]of[[ue,!$],[Ee,$===x.length-2]])if(ot){let He=Ct[4]>25?Ct[4]-3:0;k.push([we(Ct,0,He),we(Ct,1,He),we(Ct,1,Ct[5]+1.5),we(Ct,0,Ct[4]+1.5)])}let ut=Nt(Ee[2],Ee[3],Ee[5]),kt=Nt(ue[2],ue[3],ue[5]);ue[7]!==0&&k.push([Nt(ue[2],ue[3],0),kt,ut,Nt(Ee[2],Ee[3],0)])}}let F=[],W=(x,H)=>(H||[]).some(([O,ie])=>x>O&&x<ie);if(d.slice(0,-1).forEach((x,H)=>{let O=d[H+1],ie=e.seats[H];if(!ie)return;if(W((x.d+O.d)/2,e.berm)){let Ee=Math.max(x.h1,O.h0)-.6,we=(ut,kt,Ct)=>{let[ot,He]=on(ut.r+kt,ut.d);return Nt(ot,He,Ct)};F.push([we(x,1,Ee),we(O,1,Ee),we(O,42,Ee+13),we(x,42,Ee+13)],[we(x,42,Ee+13),we(O,42,Ee+13),we(O,70,-1),we(x,70,-1)]);let Ke=Math.round(we(x,20,0).distanceTo(we(O,20,0))*1.1);for(let ut=0;ut<Ke;ut++){let kt=r(),Ct=4+r()*34,ot=we(x,Ct,0).lerp(we(O,Ct,0),kt);ot.y=Ee-.5+Ct/42*13,Y.push(ot)}return}let $=Math.max(1,Math.round((O.d-x.d)/9)),ue=[];for(let Ee=0;Ee<=$;Ee++){let we=Ee/$,[Ke,ut]=on(x.r,x.d),[kt,Ct]=on(O.r,O.d),ot=vn(Ke,kt,we),He=vn(ut,Ct,we),ht=Math.hypot(ot,He);ue.push([ot*(1+ie[0]/ht),He*(1+ie[0]/ht),ot*(1+ie[1]/ht),He*(1+ie[1]/ht),ie[2],ie[3]])}L(ue,Math.max(3,Math.round((ie[1]-ie[0])/3)))}),b=.65,!a){let x=!!e.boston,H=(Xe,wt)=>_.map(Bt=>[Bt.x+Bt.nx*Xe(Bt),Bt.y+Bt.ny*Xe(Bt),Bt.x+Bt.nx*(Xe(Bt)+wt),Bt.y+Bt.ny*(Xe(Bt)+wt)]),O=_.filter(Xe=>!Xe.corner),ie=(Xe,wt,Bt)=>Nt(Xe.x+Xe.nx*wt,Xe.y+Xe.ny*wt,Bt),$=(Xe,wt,Bt,fn,Wn)=>Xe.slice(0,-1).map((Pn,Ys)=>{let Ji=Xe[Ys+1];return[ie(Pn,Pn.o+wt(Pn),Bt),ie(Ji,Ji.o+wt(Ji),Bt),ie(Ji,Ji.o+fn(Ji),Wn),ie(Pn,Pn.o+fn(Pn),Wn)]}),ue=Xe=>36+10*Xe.u,Ee=Xe=>()=>Xe,we=(Xe,wt)=>H(Bt=>Bt.o+44*Xe,44*(wt-Xe)).map(Bt=>[...Bt,vn(2.4,23,Xe),vn(2.4,23,wt),Xe?vn(2.4,23,Xe)-.4:0]);x?(L(we(0,11/15),11,.88,N),L(we(11/15,1),4,.86,R)):L(we(0,1),15,.86),L(O.map(Xe=>{let wt=Xe.o+ue(Xe);return[Xe.x+Xe.nx*wt,Xe.y+Xe.ny*wt,Xe.x+Xe.nx*(wt+30),Xe.y+Xe.ny*(wt+30),31,48,26]}),9,.74,x?N:xe);let Ke=p(x?"#1c4a36":o.roof,{side:Dt,roughness:.7}),ut=ai(1024,64,(Xe,wt,Bt)=>{Xe.fillStyle=x?"#16392b":"#1b2636",Xe.fillRect(0,0,wt,Bt);for(let fn=0;fn<16;fn++){let Wn=Xe.createLinearGradient(0,0,0,Bt),Pn=r()<.8;if(Wn.addColorStop(0,Pn?"#e9b566":"#33475a"),Wn.addColorStop(1,Pn?"#6d4a26":"#1b2836"),Xe.fillStyle=Wn,Xe.globalAlpha=.6+r()*.4,Xe.fillRect(fn*64+4,8,56,Bt-16),Pn){Xe.fillStyle="#1a1410",Xe.globalAlpha=.7;for(let Ys=0;Ys<3;Ys++)if(r()<.6){let Ji=fn*64+12+r()*40;Xe.beginPath(),Xe.arc(Ji,34,4,0,6.2832),Xe.fill(),Xe.fillRect(Ji-6,38,12,22)}}}Xe.globalAlpha=1});ut.wrapS=Cn;let kt=new Qt({map:ut,side:Dt,roughness:.3,emissive:"#fff",emissiveMap:ut,emissiveIntensity:.45}),Ct=Xe=>ue(Xe)-.25;M(m($(O,Ct,25.6,Ct,32.4)),Ke,!1),M(m($(O,Xe=>ue(Xe)-.4,26.7,Xe=>ue(Xe)-.4,30),Xe=>[Xe/4,0,(Xe+1)/4,1]),kt,!1),M(m($(_,Ee(44.1),22,Ee(44.1),26)),Ke,!1);let ot=Xe=>ue(Xe)+9,He=Xe=>ue(Xe)+33;M(m($(O,ot,62,He,59)),Ke,!1),M(m($(O,ot,62,ot,64.4)),Ke,!1),M(m($(O,ot,64.4,He,60.5)),Ke,!1),M(m($(O,Xe=>ue(Xe)+30.4,47,Xe=>ue(Xe)+30.4,54)),Ke,!1);let ht=[];O.forEach((Xe,wt)=>{if(!(wt%2))for(let[Bt,fn,Wn]of[[ue(Xe)+24,44,60.4],[40,0,27]])ht.push([ie(Xe,Xe.o+Bt,(fn+Wn)/2),.9,Wn-fn,.9])});{let Xe=new ri(new cn(1,1,1),Ke,ht.length),wt=new Yt;ht.forEach(([Bt,fn,Wn,Pn],Ys)=>Xe.setMatrixAt(Ys,wt.compose(Bt,new qn,new ee(fn,Wn,Pn)))),n.add(Xe)}let Je=O.filter(Xe=>Xe.b>146&&Xe.b<214),Lt=Xe=>ue(Xe)+13;M(m($(Je,Lt,41.5,Lt,45)),Ke,!1),M(m($(Je,Lt,45,Xe=>Lt(Xe)-1.6,54),Xe=>[Xe/8,0,(Xe+1)/8,1]),kt,!1),M(m($(Je,Xe=>Lt(Xe)-1.7,54,Xe=>Lt(Xe)-1.7,62.2)),Ke,!1);for(let Xe of[Je[0],Je.at(-1)])M(m([[ie(Xe,Xe.o+Lt(Xe),41),ie(Xe,Xe.o+Lt(Xe)+18,41),ie(Xe,Xe.o+Lt(Xe)+18,62),ie(Xe,Xe.o+Lt(Xe)-1.6,62)]]),Ke,!1);for(let Xe of[-1,1]){let wt=(Xe<0?d[0]:d.at(-1)).r,Bt=[.2,.27,.34,.41].map(fn=>E(Xe,fn));M(m($(Bt,Ee(-3),0,Ee(-3),3.1)),p("#0a0f14",{side:Dt}),!1),M(m([...$(Bt,Ee(-3.4),3.1,Ee(2),3.9),...$(Bt,Ee(-3.4),2.5,Ee(-3.4),3.15)]),p(x?"#1f5a40":o.wall,{side:Dt,roughness:.6}),!0);for(let fn of[Bt[0],Bt[3]])M(m([[ie(fn,fn.o-3.2,0),ie(fn,fn.o+1,0),ie(fn,fn.o+1,3.6),ie(fn,fn.o-3.2,3.1)]]),Ke,!1)}}F.length&&M(m(F),p("#33601f",{side:Dt,bumpMap:le,bumpScale:.6}),!1);for(let[x,H]of[[N,"#8e2430"],[R,"#23406b"]])x.length&&M(m(x),p(H,{side:Dt,roughness:.8}),!0);B.length&&M(m(B),p(o.seat,{side:Dt,roughness:.8}),!0),k.length&&M(m(k),p(e.boston?"#1f5a42":"#2b3a47",{side:Dt}),!0);let ne=new pi(new ee(0,1,0),1e5),ge=a?w_({S:n,V:Nt,pol:on,add:M,std:p,sheet:m,paper:ai,rnd:r,spec:e,fence:g,people:Y}):null,se={value:0},Te={value:0},oe=x=>(x.onBeforeCompile=H=>{H.uniforms.hype=se,H.uniforms.clock=Te,H.vertexShader=`uniform float hype;uniform float clock;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=Y.length-1;x>0;x--){let H=Math.floor(r()*(x+1));[Y[x],Y[H]]=[Y[H],Y[x]]}let fe=Y.length,Q=new So([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new pt(...x)),7),Re=new yn(.24,7,5),Me=new Yt,Ye=new zt,Ge=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],ft=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],te=oe(p("#fff")),ce=oe(p("#fff",{roughness:.7})),P=x=>{let H=new ri(Q,te,x.length),O=new ri(Re,ce,x.length);return x.forEach((ie,$)=>{let ue=.88+r()*.26,Ee=(a?1.5:1)*(e.grow||1),we=(a?2.5:1)*(e.grow||1),Ke=ie.x+(r()-.5)*.3;Me.makeScale(ue*Ee,ue*we,ue*Ee).setPosition(Ke,ie.y+(a?1.5:.85)*ue,ie.z),H.setMatrixAt($,Me),H.setColorAt($,Ye.set(Ge[Math.floor(r()*Ge.length)]).multiplyScalar(.75+r()*.4)),Me.makeScale(ue*Ee,ue*Ee,ue*Ee).setPosition(Ke,ie.y+(a?3.15:1.62)*ue,ie.z),O.setMatrixAt($,Me),O.setColorAt($,Ye.set(ft[Math.floor(r()*5)]))}),H.receiveShadow=O.receiveShadow=!0,H.frustumCulled=O.frustumCulled=!1,n.add(H,O),{n:x.length,m:[H,O]}},Ie=[P(Y.filter(x=>x.z<=60)),P(Y.filter(x=>x.z>60))],ye=ai(128,128,(x,H)=>{let O=x.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,250,230,1)"),O.addColorStop(.18,"rgba(255,244,214,.5)"),O.addColorStop(.5,"rgba(255,236,200,.12)"),O.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=O,x.fillRect(0,0,H,H)}),Le=[],ae=[],_e=p("#3b4756",{metalness:.5,roughness:.5});for(let[x,H,O]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let Ee=Math.atan2(x,H)/Jt;Math.abs(Ee)<45&&([x,H]=on(g(Ee)+56,Ee))}for(let Ee of[-2.4,2.4]){let we=M(new Gt(.6,1,O,8),_e,!1);we.position.copy(Nt(x+Ee,H,O/2)),Le.push([we,x,H])}let ie=new On;Le.push([ie,x,H]),ie.position.copy(Nt(x,H,O)),ie.lookAt(Nt(0,70,0));let $=new Ft(new cn(17,9.6,1),_e);ie.add($);for(let Ee=0;Ee<4;Ee++)for(let we=0;we<7;we++){let Ke=new kn;Ke.position.set(-7.2+we*2.4,-3.4+Ee*2.27,.7),ie.add(Ke),ae.push(Ke)}n.add(ie),ie.updateMatrixWorld(!0);let ue=new Ds(new fs({map:ye,blending:Ii,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ue.scale.set(64,50,1),ue.position.copy(Nt(x*.985,H*.985,O)),n.add(ue),Le.push([ue,x,H])}{let x=new ri(new yn(.82,10,8),new Kt({color:new zt(6,5.6,4.8),fog:!1}),Math.max(1,ae.length));x.visible=ae.length>0,ae.forEach((H,O)=>x.setMatrixAt(O,H.matrixWorld)),n.add(x),Le.bulbs=x}let We=n.children.length;e.props&&S_({S:n,V:Nt,pol:on,add:M,std:p,sheet:m,paper:ai,rnd:r,W:d,spec:e,fence:g,within:W,bricks:Oe,steel:_e,glow:ye,clock:Te,mix:vn}),n.children.slice(We).forEach(x=>x.traverse(H=>{if(!H.material||H===w)return;let O=H.isInstancedMesh?(H.computeBoundingBox(),H.boundingBox):H.geometry?.boundingBox||(H.geometry?.computeBoundingBox?.(),H.geometry?.boundingBox);O&&O.max.y+H.position.y>24&&[].concat(H.material).forEach(ie=>{ie.clippingPlanes=[ne]})})),t.localClippingEnabled=!0;let $e=a?[]:b_({S:n,V:Nt,pol:on,add:M,std:p,paper:ai,W:d,spec:e,fence:g,veil:ne}),I=document.createElement("canvas");I.width=768,I.height=l?548:320;let v=new Tr(I);v.colorSpace=Xn;function V(x,H){let O=I.getContext("2d");if(l)return it(O);if(c||h)return Pe(O);if(a)return Ae(O,H);O.fillStyle="#050b18",O.fillRect(0,0,768,320),O.textAlign="center",O.fillStyle="#f5a623",O.font="400 92px 'Bebas Neue',Impact,sans-serif",O.fillText(x,384,112,700),O.fillStyle="#fff",O.font="400 170px 'Bebas Neue',Impact,sans-serif",O.fillText(H,384,280,700),O.fillStyle="rgba(0,0,0,.28)";for(let ie=0;ie<320;ie+=4)O.fillRect(0,ie,768,1.4);v.needsUpdate=!0}function Ae(x,H){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(H,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[O,ie,$]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(O,ie,$);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),v.needsUpdate=!0}function Pe(x){let ie=(ue,Ee,we,Ke)=>{x.fillStyle="#12151a",x.fillRect(ue,Ee,we,Ke)},$=(ue,Ee,we,Ke)=>{x.fillStyle="#f4f6f8",x.font=`bold ${Ke}px Arial,sans-serif`,x.fillText(ue,Ee,we)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",$("HOME",150,66,58),$("GUEST",618,66,58),ie(92,82,116,100),ie(560,82,116,100),ie(352,26,64,104),$("INN",384,178,46),$("BALL",150,244,40),$("STRIKE",384,244,40),$("OUT",618,244,40),ie(96,260,108,32),ie(346,260,76,32),ie(580,260,76,32),v.needsUpdate=!0}function it(x){let O=($,ue,Ee,we)=>{x.fillStyle="#23282c",x.fillRect($,ue,Ee,we),x.fillStyle="#1a0d10",x.fillRect($+6,ue+6,Ee-12,we-12)},ie=($,ue,Ee,we)=>{x.fillStyle="#f3f5f6",x.font=`bold ${we}px Georgia,'Times New Roman',serif`,x.fillText($,ue,Ee)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",ie("HOME",134,62,58),ie("INN",384,62,58),ie("GUEST",634,62,58),O(24,74,220,168),O(328,74,112,168),O(524,74,220,168),ie("BALL",141,318,46),ie("STRIKE",393,318,46),ie("OUT",634,318,46),O(42,326,198,44),O(326,326,134,44),O(566,326,136,44),O(26,428,66,60),ie("HIT",154,476,46),ie("ERROR",582,476,46),O(676,428,66,60),v.needsUpdate=!0}let Qe,pe=[0,1];if(l){let x=new On,H=(we,Ke)=>[(we+Ke)*Math.SQRT1_2,(we-Ke)*Math.SQRT1_2],[O,ie]=H(128,25),$=-133*Jt,ue=Qe=new Ft(new Sn(12.4,8.85),new Kt({map:v,fog:!1})),Ee=new Ft(new cn(12.7,9.1,.7),p("#26479a"));x.position.copy(Nt(O,ie,11.4)),x.rotation.y=$,ue.position.z=.4,Ee.castShadow=!0,x.add(Ee,ue);for(let we of[-3.4,3.4]){let Ke=new Ft(new cn(1.1,11.4,.8),p("#b9ab93"));Ke.position.set(we,-5.7,-.5),Ke.castShadow=!0,x.add(Ke)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=c||h,H=new On,[O,ie]=x?[-134.4,103.2]:[-101,73],$=x?.28:.3,ue=x?17:12;H.position.copy(Nt(O,ie,ue)),H.lookAt(x?Nt(0,30,13):Nt(8,6,9));let Ee=new Ft(new cn(52*$,22.3*$,.8),p("#83898d")),we=Qe=new Ft(new Sn(51,21.3),new Kt({map:v,fog:!1}));we.scale.setScalar($),we.position.z=.45,Ee.castShadow=!0,H.add(Ee,we),n.add(H),H.updateMatrixWorld(!0),u&&n.remove(H);for(let Ke of[-3.8,3.8]){let ut=new Ft(new cn(1.1,ue+1,.9),p(x?"#3b3a3c":"#6a5a48"));ut.position.set(Ke,-ue/2-(x?4:1),-.8),ut.castShadow=!0,H.add(ut)}}else{let[x,H]=on(e.board?.[1]||262,e.board?.[0]??4),O=new On,ie=e.board?.[2]||47;O.position.copy(Nt(x,H,ie)),O.lookAt(Nt(0,0,32));let $=new Ft(new cn(54,24,2),p("#1a2433",{metalness:.3})),ue=Qe=new Ft(new Sn(51,21.3),new Kt({map:v,toneMapped:!1,fog:!1}));ue.position.z=1.1,O.add($,ue),n.add(O),O.updateMatrixWorld(!0);for(let Ee of[-18,18])M(new Gt(.8,.8,ie-11,8),_e,!1).position.copy(Nt(x+Ee,H+1,(ie-11)/2-.5))}V("CAGE NIGHT","PLAY BALL");let Se=[];function et(x){let H=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(H!==Se.key){Se.forEach(O=>{n.remove(O.g),O.g.traverse(ie=>{ie.geometry?.dispose();for(let $ of[].concat(ie.material||[]))$.map?.dispose(),$.dispose()})}),Se=[],Se.key=H;for(let O of x){let ie=O.id==="ramp",$=256,ue=Math.round($*O.w/(ie?16:O.tall)),Ee=ai(Math.min(1024,ue),$,(ot,He,ht)=>{ot.fillStyle=ie?"#b45309":"#1740a8",ot.fillRect(0,0,He,ht);let Je=ot.createLinearGradient(0,0,0,ht);if(Je.addColorStop(0,"rgba(255,255,255,.16)"),Je.addColorStop(1,"rgba(0,0,0,.25)"),ot.fillStyle=Je,ot.fillRect(0,0,He,ht),ot.strokeStyle="#fff",ot.lineWidth=14,ot.strokeRect(7,7,He-14,ht-14),ie){ot.fillStyle="rgba(255,255,255,.9)";for(let Xe of[.62,.74,.86])ot.beginPath(),ot.moveTo(He*.3,ht*(Xe+.06)),ot.lineTo(He*.5,ht*(Xe-.03)),ot.lineTo(He*.7,ht*(Xe+.06)),ot.lineTo(He*.7,ht*(Xe+.02)),ot.lineTo(He*.5,ht*(Xe-.07)),ot.lineTo(He*.3,ht*(Xe+.02)),ot.fill()}let Lt=Math.min(ht*(ie?.5:.84),He*.52);ot.fillStyle="#fff",ot.font=`400 ${Lt}px 'Bebas Neue',Impact,sans-serif`,ot.textAlign="center",ot.textBaseline="middle",ot.fillText(O.pts,He/2,ht*(ie?.3:.5)+Lt*.06,He-40)}),we=new On;we.position.copy(Nt(O.x,O.y,0)),we.rotation.y=-O.deg*Jt;let Ke=new Qt({map:Ee,roughness:.6,emissive:"#fff",emissiveMap:Ee,emissiveIntensity:.32}),ut=p("#1a2433"),kt=new On;we.add(kt);let Ct=(ot,He,ht,Je,Lt,Xe=kt)=>{let wt=new Ft(ot,He);return wt.position.set(ht,Je,Lt),wt.castShadow=wt.receiveShadow=!0,Xe.add(wt),wt};if(ie){let ot=Math.atan2(O.tall,16),He=Ct(new cn(O.w,.4,16/Math.cos(ot)),[ut,ut,Ke,ut,ut,ut],0,O.tall/2,0);He.rotation.x=ot;let ht=new gs([new pt(-8,0),new pt(8,0),new pt(8,O.tall)]),Je=new Ft(new Mo(ht,{depth:O.w-.4,bevelEnabled:!1}),ut);Je.rotation.y=Math.PI/2,Je.position.set(-O.w/2+.2,-.15,0),Je.castShadow=!0,kt.add(Je)}else{kt.position.y=O.up,Ct(new cn(O.w,O.tall,.5),[ut,ut,ut,ut,Ke,ut],0,O.tall/2,0);for(let ot of[-.36,.36])O.up&&Ct(new Gt(.28,.28,O.up,8),_e,ot*O.w,O.up/2,-.1,we)}n.add(we),Se.push({id:O.id,g:we,tip:kt,lit:Ke,ramp:ie,at:-1})}t.shadowMap.needsUpdate=!0}}let lt=null,G="";function De(x,H){let O=[x,H,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(O===G||(G=O,lt&&(n.remove(lt),lt.traverse(Je=>{Je.geometry?.dispose();for(let Lt of[].concat(Je.material||[]))Lt.map?.dispose(),Lt.dispose()}),lt=null),t.shadowMap.needsUpdate=!0,!x))return;let ie=lt=new On,$=4,ue=[],Ee=[],we=[],Ke=Je=>x<g(Je)-2,ut=(Je,Lt,Xe=0)=>Nt(...on(x+Xe,Je),Lt),kt=1.5;for(let Je=-45;Je<45-.01;Je+=kt)!Ke(Je)||!Ke(Je+kt)||(ue.push([ut(Je,.1),ut(Je+kt,.1),ut(Je+kt,$),ut(Je,$)]),Ee.push([ut(Je,$-.1,-.3),ut(Je+kt,$-.1,-.3),ut(Je+kt,$+.32,0),ut(Je,$+.32,0)]));for(let Je=-45;Je<=45;Je+=10/x/Jt)Ke(Je)&&we.push(ut(Je,$/2,.12));let Ct=ai(256,128,(Je,Lt,Xe)=>{Je.clearRect(0,0,Lt,Xe),Je.fillStyle="rgba(255,106,19,.45)",Je.fillRect(0,0,Lt,Xe),Je.strokeStyle="rgba(255,122,40,.95)",Je.lineWidth=5;for(let wt=0;wt<=Lt;wt+=32)Je.beginPath(),Je.moveTo(wt,0),Je.lineTo(wt,Xe),Je.stroke();for(let wt=0;wt<=Xe;wt+=32)Je.beginPath(),Je.moveTo(0,wt),Je.lineTo(Lt,wt),Je.stroke()});Ct.wrapS=Cn;let ot=(Je,Lt,Xe)=>{let wt=new Ft(Je,Lt);return wt.castShadow=!!Xe,ie.add(wt),wt};if(!ue.length){n.add(ie);return}ot(m(ue,Je=>[Je*.33,0,Je*.33+.33,1]),new Qt({map:Ct,transparent:!0,depthWrite:!1,side:Dt,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ot(m(Ee),new Qt({color:"#ffd21f",side:Dt,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let He=new ri(new Gt(.11,.11,$+.5,6),p("#f4f4f4"),we.length),ht=new Yt;we.forEach((Je,Lt)=>He.setMatrixAt(Lt,ht.makeTranslation(Je.x,Je.y,Je.z))),ie.add(He);for(let Je of[-27,0,27])if(Ke(Je-3)&&Ke(Je+3)){let Lt=ai(256,96,(wt,Bt,fn)=>{wt.fillStyle="#12306f",wt.fillRect(0,0,Bt,fn),wt.strokeStyle="#ffd21f",wt.lineWidth=8,wt.strokeRect(4,4,Bt-8,fn-8),wt.fillStyle="#fff",wt.font="400 88px 'Bebas Neue',Impact,sans-serif",wt.textAlign="center",wt.textBaseline="middle",wt.fillText(H,Bt/2,fn/2+6)}),Xe=ot(new Sn(9.6,3.6),new Qt({map:Lt,side:Dt,roughness:.7,emissive:"#fff",emissiveMap:Lt,emissiveIntensity:.35}));Xe.position.copy(ut(Je,2.1,-.35)),Xe.rotation.y=-Je*Jt}n.add(ie)}let he=[],Be=(x,H,O,ie,$)=>{let ue=x.index?x.toNonIndexed():x;ue.translate(O,ie,$),ue.deleteAttribute("uv");let Ee=new zt(H),we=ue.attributes.position.count,Ke=new Float32Array(we*3);for(let ut=0;ut<we;ut++)Ke.set([Ee.r,Ee.g,Ee.b],ut*3);return ue.setAttribute("color",new zn(Ke,3)),ue},qe=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],rt=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],vt={},tt=()=>vt.m||=new Qt({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),Ot=()=>vt.d||=new Kt({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),It=new rs(1,16).rotateX(-Math.PI/2);function Mt({shirt:x,hat:H,skin:O,hair:ie,long:$,glove:ue,helmet:Ee,pants:we="#dfe4ec"}){let Ke=(Xe,wt)=>Be(new ms(.17,1.3,3,6).rotateZ(Xe>0?.55:-.55).rotateX(-.5),wt?O:x,Xe,3.35,.3),ut=[Be(new Gt(.62,.52,1.9,10),x,0,3.35,0),Be(new yn(.42,10,8),O,0,4.72,0),Be(new Gt(.54,.54,.16,10),H,0,2.42,0),Ke(.82),Ke(-.82),Be(new yn(.2,7,5),O,1.2,2.72,.66)];Ee?ut.push(Be(new yn(.52,12,8,0,7,0,1.75),H,0,4.78,0),Be(new Gt(.44,.44,.08,10),H,0,4.86,.34)):ut.push(Be(new yn(.45,10,6,0,7,0,1.5),H,0,4.8,0),Be(new Gt(.42,.42,.07,10),H,0,4.86,.3)),ie&&ut.push(Be(new yn(.4,8,6),ie,0,4.6,-.12)),$&&ut.push(Be(new ms(.17,.7,3,6),ie,0,4.05,-.45)),ue?ut.push(Be(new yn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ut.push(Be(new yn(.2,7,5),O,-1.2,2.72,.66));let kt=jl([Be(new ms(.24,1.6,3,7),we,0,-1.05,0),Be(new ms(.2,.5,3,6),H,0,-1.6,.02),Be(new cn(.4,.26,.8),"#14181f",0,-2.2,.14)]),Ct=jl(ut),ot=new On,He=new On,ht=new Ft(Ct,tt()),Je=[-.3,.3].map(Xe=>{let wt=new Ft(kt,tt());return wt.position.set(Xe,2.35,0),wt}),Lt=new Ft(It,Ot());return Lt.position.y=.1,Lt.scale.setScalar(1.1),He.add(ht,...Je),ot.add(He,Lt),n.add(ot),{g:ot,up:He,l:Je,own:[Ct,kt]}}let qt=x=>{n.remove(x.g),x.own.forEach(H=>H.dispose())},xn=1.45*(e.grow||1);function jn(x,H){let O=x.map(ue=>[ue.tall,ue.look].join()).join("/")+H;if(he.key===O&&he.length===x.length){he.forEach((ue,Ee)=>{ue.home=x[Ee]});return}he.forEach(qt),he=[],he.key=O;let[ie,$]=H||["#e9edf4","#17305e"];for(let ue of x){let Ee=ue.look>=0,we=Mt({shirt:ie,hat:$,skin:Ee?qe[ue.look%9]:"#c98f68",hair:Ee?rt[ue.look%9]:null,long:Ee&&[3,6,8].includes(ue.look),glove:!0,pants:H?"#eceff4":"#dfe4ec"}),Ke=xn*(ue.tall||58)/58,ut=ue.wide||1;we.g.scale.set(Ke*ut,Ke,Ke*ut),ue.name==="the catcher"&&we.g.scale.set(1.2*ut,.8*Ke/xn,1.2*ut),we.home=ue,he.push(we)}}let z=(x,H,O,ie,$,ue,Ee,we)=>{x.g.position.copy(Nt(H,O,0));let Ke=Math.atan2(Math.sin($-x.g.rotation.y),Math.cos($-x.g.rotation.y));x.g.rotation.y+=Ke*.25;let ut=Math.sin(ue*15+Ee);x.l[0].rotation.x=ie?ut*.85:-.22,x.l[1].rotation.x=ie?-ut*.85:.1,x.up.position.y=ie?Math.abs(ut)*.16:0,x.up.rotation.x=ie?we:.1};function X(x,H){he.forEach((O,ie)=>{let $=Ne?.men?.[ie];$?.b&&x>$.b.t0&&($={x0:$.x1,y0:$.y1,...$.b});let ue=$?An((x-$.t0)/Math.max(.01,$.t1-$.t0),0,1):0,Ee=$?vn($.x0,$.x1,ue):O.home.x,we=$?vn($.y0,$.y1,ue):O.home.y,Ke=!!$&&ue>0&&ue<1&&Math.hypot($.x1-$.x0,$.y1-$.y0)>2,ut=q.visible?q.position:null;z(O,Ee,we,Ke,Ke?Math.atan2($.x1-$.x0,-($.y1-$.y0)):ut?Math.atan2(ut.x-Ee,ut.z+we):Math.atan2(-Ee,we),H,ie,.2)})}let K=[];function j(x,H=Ce){x.forEach((O,ie)=>{let $=O.kit.join();if(K[ie]?.kit!==$){K[ie]&&qt(K[ie]);let ue=Mt({shirt:O.kit[0],hat:O.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ue.kit=$,ue.g.scale.setScalar(xn),ue.g.position.copy(Nt(O.x,O.y)),ue.g.rotation.y=Math.atan2(O.dx||0,-(O.dy||1)),K[ie]=ue}K[ie].g.visible=!0,z(K[ie],O.x,O.y,O.go,O.go?Math.atan2(O.dx,-O.dy):Math.atan2(-O.x,O.y),H,ie*2,.28)});for(let O=x.length;O<K.length;O++)K[O]&&(K[O].g.visible=!1)}let q=new Ft(new yn(1,20,14),new Qt({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),Fe=new Ds(new fs({map:ye,blending:Ii,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),je=new Ft(new rs(1,20).rotateX(-Math.PI/2),new Kt({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),me=new Ft(new bo(1.6,2.2,36).rotateX(-Math.PI/2),new Kt({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Dt}));n.add(q,Fe,je,me),q.visible=Fe.visible=je.visible=me.visible=!1;let gt=!1,Ne=null,Ze=[],_t=null,ct=null,st=null,nt=!1,yt=3200,dt=new Float32Array(yt*3),bt=new Float32Array(yt*3),$t=new Float32Array(yt*3),at=new Float32Array(yt).fill(-9),y=new gn;y.setAttribute("position",new zn(dt,3)),y.setAttribute("color",new zn(bt,3));let J=new ps(y,new is({size:9.5,map:ye,vertexColors:!0,transparent:!0,blending:Ii,depthWrite:!1,toneMapped:!1,fog:!1}));J.frustumCulled=!1,J.visible=!1,n.add(J);let Ue=0,ve=0,Ce=0,mt=0;function Et(x){let O=Math.atan2(At.x,-At.z)/Jt,[ie,$]=on(250+Math.random()*40,O+(Math.random()-.5)*30),ue=62+Math.random()*44,Ee=Ye.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),we=Nt(ie,$,ue);for(let Ke=0;Ke<190;Ke++){let ut=mt++%yt,kt=Math.random()*6.283,Ct=Math.random()*2-1,ot=(26+(Ke%3===0?9:0))*(.8+Math.random()*.3),He=Math.sqrt(1-Ct*Ct);dt.set([we.x,we.y,we.z],ut*3),$t.set([Math.cos(kt)*He*ot,Ct*ot,Math.sin(kt)*He*ot],ut*3),bt.set([Ee.r*1.5+.08,Ee.g*1.5+.08,Ee.b*1.5+.08],ut*3),at[ut]=x}}let xt=90,Tt=new Float32Array(xt*3).fill(-999),Ut=new Float32Array(xt*3),Vt=new Float32Array(xt*3),en=new gn;en.setAttribute("position",new zn(Tt,3)),en.setAttribute("color",new zn(Vt,3));let Pt=new ps(en,new is({size:3.4,vertexColors:!0,fog:!1}));Pt.frustumCulled=!1,Pt.visible=!1,n.add(Pt);let jt=!1;function En(x){jt=Pt.visible=!0;for(let H=0;H<xt;H++){Tt.set([x.x+(Math.random()-.5)*16,x.y+(Math.random()-.5)*14,x.z+(Math.random()-.5)*16],H*3),Ut.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],H*3);let O=Ye.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][H%4]);Vt.set([O.r,O.g,O.b],H*3)}en.attributes.color.needsUpdate=!0}let dn=Nt(0,-62,31),hn=Nt(0,105,15),ln=dn.clone(),At=hn.clone(),Un=new ee,rn=new ee,li=0,Rn=0,Es=0,hi=40,xi=1,nn=null,Fn=0,ei=1,un=0,Tn=0,ui=new ee;function Ur(x){let H=1-Math.exp(-x*2.6);xi+=((Ne&&Fr?nt?1.04:pn?1.2:1.24:!Ne&&a&&!nt?he.length?1.2:1.3:!Ne&&he.length&&!nt?1.16:1)-xi)*H,nn+=(Fn-nn)*H,s.fov=Math.min(104,hi*xi),s.setViewOffset(li,Rn,0,nn*Rn,li,Rn),s.updateProjectionMatrix(),J.material.size=3.9/Math.tan(s.fov*Jt/2)}let Fr=!1,pn=null;function Uh(x){Ze.forEach(H=>{n.remove(H),H.geometry.dispose()}),Ze=[];for(let[H,O,ie]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let $=H*x,ue=new Ft(new Fs(ct,160,$,7),new Kt({color:ie,transparent:O<1,opacity:O,depthWrite:O===1,blending:O<1?Ii:Ss,toneMapped:!1,fog:!1}));ue.geometry.setDrawRange(0,0),Ze.push(ue),n.add(ue)}}let Fh=4.4,od=2.6,Oh=x=>!!x&&x.call==="over"&&x.pts.length>20,Bh=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function ad(){let x=Ne.pts.filter((ot,He)=>He%8===0||He===Ne.pts.length-1).map(ot=>Nt(...ot)),H=x.at(-1),O=H.x<=0?1:-1,[ie,$]=on((O<0?d[0]:d.at(-1)).r,45*O),ue=Nt(ie,$),Ee=Nt(H.x/2,-H.z/2),we=ue.clone().sub(Ee).setY(0).normalize().multiplyScalar(.45).addScaledVector(ue.clone().normalize(),.55).normalize(),Ke=new ee,ut=hi*(nt?1.04:1.2)*Jt/2,kt=Math.atan(Math.tan(ut)*li/Rn),Ct=null;for(let ot=26;ot<=170;ot+=8){Ke.copy(ue).addScaledVector(we,ot),Ke.y=33+ot*.235+Bh;let He=[...x,...nt?[]:[Nt(0,-40)]].map(Pn=>Math.atan2((Pn.x-Ke.x)*we.z-(Pn.z-Ke.z)*we.x,-(Pn.x-Ke.x)*we.x-(Pn.z-Ke.z)*we.z)),ht=x.map(Pn=>Math.atan2(Pn.y-Ke.y,Math.hypot(Pn.x-Ke.x,Pn.z-Ke.z))),Je=Math.min(...He),Lt=Math.max(...He),Xe=Math.min(...ht),wt=Math.max(...ht),Bt=(Je+Lt)/2,fn=(Xe+wt)/2,Wn=new ee(-we.x*Math.cos(Bt)+we.z*Math.sin(Bt),0,-we.z*Math.cos(Bt)-we.x*Math.sin(Bt));if(Ct={E:Ke.clone(),A:Ke.clone().addScaledVector(Wn,150).setY(Ke.y+Math.tan(fn)*150),mid:Ee},(Lt-Je)/2<kt*.88&&(wt-Xe)/2<ut*.74)break}return Ct}let Or=a?0:null;function ld(){if(Or===pn)return;if(Or==="all")for(let O of zh.splice(0))O.visible=!0;Or=pn,ge&&ge(pn);for(let O of $e)O.visible=!(pn&&pn.E.x<0);if(pn){let O=pn.A.clone().sub(pn.E).setY(0).normalize();ne.setFromNormalAndCoplanarPoint(O,pn.E.clone().addScaledVector(O,125))}else ne.set(new ee(0,1,0),1e5);let x=Le.map(([O,ie,$])=>{let ue=!!pn&&Math.hypot(ie-pn.E.x,-$-pn.E.z)<105;return O.visible=!ue,ue}),H=new Yt().makeScale(0,0,0);ae.forEach((O,ie)=>Le.bulbs.setMatrixAt(ie,x[Le.findIndex($=>$[0]===O.parent)]?H:O.matrixWorld)),Le.bulbs.instanceMatrix.needsUpdate=!0}let qs={from:-19,to:-66,r:232,h:a?74:66},zh=[],kh=x=>{let H=(qs.from+(qs.to-qs.from)*x)*Jt;return{E:Nt(Math.cos(H)*qs.r,80-Math.sin(H)*qs.r,qs.h+Bh*.7+x*6),A:Nt(0,88-x*14,10)}};function cd(){if(Or==="all")return;Or="all";let x=[0,.2,.4,.6,.8,1].map(kh);ge?.all(x);for(let ie of $e)ie.visible=!1;if(!a){let ie=new Mi,$=new ee,ue=new ee;for(let Ee of n.children){if(!Ee.visible||Ee.isInstancedMesh||Ee.isLight||Ee.isSprite||(ie.setFromObject(Ee),ie.isEmpty()))continue;ie.getCenter($),ie.getSize(ue);let we=Math.atan2($.x,-$.z)/Jt;Math.max(ue.x,ue.z)<80&&ie.max.y>24&&Math.hypot($.x,$.z)>165&&Math.hypot($.x,$.z)<330&&we>-32&&we<75&&(Ee.visible=!1,zh.push(Ee))}}let H=Le.map(([ie,$,ue])=>{let Ee=x.some(we=>Math.hypot($-we.E.x,-ue-we.E.z)<125);return ie.visible=!Ee,Ee}),O=new Yt().makeScale(0,0,0);ae.forEach((ie,$)=>Le.bulbs.setMatrixAt($,H[Le.findIndex(ue=>ue[0]===ie.parent)]?O:ie.matrixWorld)),Le.bulbs.instanceMatrix.needsUpdate=!0}let Zi={targets:et,fence:De,men:jn,runners:j,crowd(x){for(let H of Ie)for(let O of H.m)O.count=Math.round(H.n*x);ge?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:fe,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=q.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,H,O=1,ie){(x!==li||H!==Rn||O!==Es)&&(t.setPixelRatio(O),t.setSize(x,H,!1),t.shadowMap.needsUpdate=!0),li=x,Rn=H,Es=O,s.aspect=x/H;let $=ie||{y:0,h:H};pe=[$.left??0,$.right??1],s.fov=hi=An(2*Math.atan(Math.tan(23.5*Jt)*(H/x)*(x/H<1?1.35:1.16))/Jt,24,100),nt=x/H<1,ei=$.h/H,Fn=(H/2-($.y+$.h/2))*.92/H,nn===null&&(nn=Fn),Ur(0)},play(x,H){if(Ne=x,Ze.forEach(Ee=>{n.remove(Ee),Ee.geometry.dispose()}),Ze=[],se.value=0,Ue=0,ve=0,un=Tn=0,pn=null,S.value=1,me.visible=!1,J.visible=!1,at.fill(-9),dt.fill(-999),ln.copy(dn),At.copy(hn),q.visible=Fe.visible=je.visible=!!x,gt=!1,jt=Pt.visible=!1,Se.forEach(Ee=>{Ee.at=-1,Ee.tip.rotation.x=0,Ee.lit.emissiveIntensity=.32,Ee.lit.emissive.set("#fff")}),V("CAGE NIGHT",H||"PLAY BALL"),!x||x.pts.length<3){Ne=null;return}let O=Math.max(1,Math.floor(x.pts.length/220)),ie=x.pts.filter((Ee,we)=>we%O===0||we===x.pts.length-1).map(Ee=>Nt(Ee[0],Ee[1],Math.max(.35,Ee[2]))),$=Ee=>{let we=new os(Ee);return we.getPointAt=(Ke,ut)=>we.getPoint(Ke,ut),we.getTangentAt=(Ke,ut)=>we.getTangent(Ke,ut),we};_t=$(ie);let ue=[ie[0]];st=[0];for(let Ee=1;Ee<ie.length;Ee++)ie[Ee].distanceTo(ue.at(-1))>.02&&ue.push(ie[Ee]),st.push(ue.length-1);ct=ue.length===ie.length||ue.length<4?_t:$(ue),ct===_t&&(st=null),Uh(1)},again:x=>Oh(x)&&!Zi.calm?x.secs+Fh:1/0,length:x=>x.secs+(Oh(x)&&!Zi.calm?Fh+x.secs+od:0),frame(x,H,O=H){let ie=An(O-Ce,0,.1);if(Ce=O,Te.value=O%1e3,Ne&&H>=Zi.again(Ne)&&(H-=Zi.again(Ne),x=Math.min(1,H/Ne.secs),pn||(pn=ad(),jt=Pt.visible=!1,Uh(2.6),J.visible=!1,at.fill(-9),Ue=99,S.value=.8,un=Tn=0,nt||(xi=1.2))),Ne){let $=An(x,.004,1),ue=_t.getPoint($),Ee=ue.distanceTo(s.position);Ze.forEach(ot=>ot.geometry.setDrawRange(0,Math.ceil((st?st[Math.round($*(st.length-1))]/st.at(-1):$)*160)*42)),q.position.copy(ue),q.scale.setScalar(An(Ee*.0062,.5,pn?2.3:1.6)),Fe.position.copy(ue),Fe.scale.setScalar(An(Ee*.06,4,15));let we=Ne.cut<1/0&&$*Ne.pts.length>Ne.cut;je.visible=!we&&ue.y>.5,je.position.set(ue.x,.12,ue.z),je.scale.setScalar(1+ue.y*.012);for(let ot of pn?[]:Ne.marks||[])if($*Ne.pts.length>ot.i){let He=Se.find(Je=>Je.id===ot.id);if(!He)continue;He.at<0&&(He.at=H,se.value=Math.max(se.value,.7));let ht=H-He.at;He.lit.emissive.set("#ffc24a"),He.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(ht*14))*Math.exp(-ht*1.2),He.ramp||(He.tip.rotation.x=-.85*(1-Math.exp(-ht*5)*Math.cos(ht*9)))}let Ke=Xs(Math.min(1,$*1.25)),ut=Ne.call==="over"?1:.8;if(Un.copy(dn).lerp(Nt(ue.x*.3,-ue.z*.24-40,20+ue.y*.07),Ke*ut),rn.copy(hn).lerp(ue,(nt?.3:.42)*Ke),rn.x=ue.x*(nt?.28:.72)*Ke,Ne.call==="over"&&x>=1){let ot=Xs(An((H-Ne.secs)/1.6,0,1));Un.lerp(Nt(ue.x*.16,-57,24),ot),rn.lerp(Nt(ue.x*(nt?.55:.62),130,nt?24:36),ot)}if(x>=1){let ot=Ne.call==="over"?0:Xs(An((H-Ne.secs)/3,0,1));Un.lerp(Nt(ue.x*.12,-52,26),ot*.7),rn.lerp(hn,ot*.55),me.visible=Ne.call!=="over"||ue.y<1,me.position.set(ue.x,Math.max(.2,ue.y-.3),ue.z),me.scale.setScalar(1+.25*Math.sin(H*5))}if(Ne.ump&&!pn){let ot=Xs(An((H-Ne.ump.at+1.5)/1.1,0,1))*(1-Xs(An((H-Ne.ump.at-1.9)/1.2,0,1))),[He,ht]=on(re,45);Un.lerp(Nt(He*(nt?.7:.52),ht*.2-26,15),ot),rn.lerp(Nt(He,ht,4),ot)}pn?(ln.copy(pn.E).lerp(pn.mid,.05*Xs(An(H/(Ne.secs+2),0,1))),ln.y=pn.E.y,At.copy(pn.A)):(ln.lerp(Un,1-Math.exp(-ie*3.2)),At.lerp(rn,1-Math.exp(-ie*4)));let kt=Ne.call==="over",Ct=x>=1;if(Fr=!!pn||!Ct&&!Zi.calm&&H>0,kt&&Ct&&!Zi.calm&&!pn&&(S.value=Math.max(.28,S.value-ie*.9)),se.value=kt&&we&&!Zi.calm?Math.min(1,se.value+ie*1.6):Math.max(0,se.value-ie*.2),Ne.leaf>=0&&!jt&&$*Ne.pts.length>Ne.leaf&&En(ue),Pt.visible){for(let ot=0;ot<xt;ot++){for(let He of[0,2])Ut[ot*3+He]*=Math.exp(-ie*1.8),Tt[ot*3+He]+=(Ut[ot*3+He]+Math.sin(O*5+ot)*3)*ie;Ut[ot*3+1]=Math.max(-13,Ut[ot*3+1]-30*ie),Tt[ot*3+1]=Math.max(.2,Tt[ot*3+1]+Ut[ot*3+1]*ie)}en.attributes.position.needsUpdate=!0}kt&&we&&!gt&&(gt=!0,V("WAY BACK","GONE!")),kt&&Ct&&!Zi.calm&&!pn&&(J.visible=!0,(H>ve||!Ue)&&(Ue<18&&Et(H),Ue++,ve=H+(Ue<5?.1:.22)+Math.random()*.18))}else he.length?(Fr=!1,ln.set(Math.sin(O*.12)*7,(l||c||h||u?47:a?54:37)+Math.sin(O*.09)*2,l||c||h||u?106:a?124:76),At.copy(Nt(0,a?66:70,5))):(Fr=!1,ln.set(Math.sin(O*.12)*16,31+Math.sin(O*.09)*3,62),At.copy(hn));if(J.visible){for(let $=0;$<yt;$++){let ue=H-at[$];if(ue>2.2||ue<-.05){dt[$*3+1]=-999;continue}let Ee=Math.exp(-ie*1.5);for(let Ke=0;Ke<3;Ke++)$t[$*3+Ke]*=Ee,dt[$*3+Ke]+=$t[$*3+Ke]*ie;$t[$*3+1]-=9*ie;let we=Math.exp(-ie*(ue>1.2?2.6:.35));bt[$*3]*=we,bt[$*3+1]*=we,bt[$*3+2]*=we}y.attributes.position.needsUpdate=y.attributes.color.needsUpdate=!0}he.length&&X(Ne?Math.min(H,Ne.secs):0,O),Ur(ie);for(let $ of Ie[1].m)$.visible=!!pn;ld();{let $=ht=>Math.hypot(ht.x-ln.x,ht.z-ln.z),ue=ht=>Math.atan2(ht.y-ln.y,$(ht)),Ee=ht=>Math.atan2(ht.x-ln.x,ln.z-ht.z),we=s.fov*Jt/2,Ke=Math.atan(Math.tan(we)*li/Rn),ut=0,kt=0;if(Ne){let ht=q.position,Je=ue(ht)-ue(At),Lt=Ee(ht)-Ee(At),Xe=we*ei*(pn?.86:.7),wt=Ke*(pn?.9:nt?.6:.72);ut=An(0,Je-Xe,Je+Xe),kt=Lt>wt?Lt-wt:Lt<-wt?Lt+wt:0}let Ct=(ht,Je)=>ht+(Je-ht)*(1-Math.exp(-ie*(Math.abs(Je)>Math.abs(ht)?14:Fr?.5:2)));if(un=Ct(un,ut),Ne){let ht=ue(q.position)-ue(At),Je=we*ei*.74;un=An(un,ht-Je,ht+Je)}Tn=Ct(Tn,kt);let ot=ue(At)+un,He=Ee(At)+Tn;ui.set(ln.x+Math.sin(He)*Math.cos(ot)*100,ln.y+Math.sin(ot)*100,ln.z-Math.cos(He)*Math.cos(ot)*100)}s.position.copy(ln),s.lookAt(ui),s.updateMatrixWorld();{let $=we=>(Un.set(we,0,0).applyMatrix4(Qe.matrixWorld).project(s).x+1)/2,ue=$(-26)>pe[0]&&$(26)<pe[1]||a,Ee=Qe.material.color;Ee.setScalar(An(Ee.r+(ue?1:-1)*Math.max(ie,.016)*5,0,1))}t.render(n,s)},tour(x,H=0){Te.value=H%1e3,q.visible=Fe.visible=je.visible=me.visible=J.visible=!1,S.value=1,cd();for(let ue of Ie[1].m)ue.visible=!0;let O=An(x,0,1),ie=kh(O*O*(3-2*O)*.5+O*.5);nt&&ie.E.sub(ie.A).multiplyScalar(1.08).add(ie.A);let $=ie.A.clone().sub(ie.E).setY(0).normalize();ln.copy(ie.E),At.copy(ie.A),ne.setFromNormalAndCoplanarPoint($,ln.clone().addScaledVector($,a?60:110)),s.fov=Math.min(84,hi*(nt?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(ln),s.lookAt(At),s.updateMatrixWorld(),Qe.material.color.setScalar(1),t.render(n,s)},stop(){Ze.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let H of[].concat(x.material||[])){for(let O in H)H[O]?.isTexture&&H[O].dispose();H.dispose()}}),t.dispose()}};return Zi}return md(R_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
