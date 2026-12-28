var Park3D=(()=>{var Hl=Object.defineProperty;var kf=Object.getOwnPropertyDescriptor;var Gf=Object.getOwnPropertyNames;var Vf=Object.prototype.hasOwnProperty;var Hf=(i,e)=>{for(var t in e)Hl(i,t,{get:e[t],enumerable:!0})},Wf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gf(e))!Vf.call(i,s)&&s!==t&&Hl(i,s,{get:()=>e[s],enumerable:!(n=kf(e,s))||n.enumerable});return i};var Xf=i=>Wf(Hl({},"__esModule",{value:!0}),i);var s_={};Hf(s_,{stadium:()=>i_});var au=0,Cc=1,lu=2;var xo=1,cu=2,Sr=3,ms=0,Sn=1,Lt=2,Ds=0,gs=1,wi=2,Ic=3,Pc=4,hu=5;var Ns=100,uu=101,fu=102,du=103,pu=104,mu=200,gu=201,_u=202,xu=203,Lc=204,Dc=205,yu=206,vu=207,Mu=208,Su=209,bu=210,Tu=211,wu=212,Au=213,Eu=214,da=0,pa=1,ma=2,or=3,ga=4,_a=5,xa=6,ya=7,Nc=0,Ru=1,Cu=2,Bi=0,Uc=1,Fc=2,Oc=3,yo=4,Bc=5,zc=6,kc=7;var Gc=300,es=301,_s=302,vo=303,Mo=304,Pn=1e3,Li=1001,va=1002,An=1003,Ya=1004;var Vc=1005;var Qn=1006,Iu=1007;var Us=1008;var si=1009,Hc=1010,Wc=1011,br=1012,Za=1013,Ai=1014,ti=1015,Ei=1016,Ja=1017,$a=1018,Fs=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,Ri=1023,Ui=1026,zi=1027,Ka=1028,Qa=1029,xs=1030,ja=1031;var el=1033,So=33776,bo=33777,To=33778,wo=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,Ao=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,yl=37816,vl=37817,Ml=37818,Sl=37819,bl=37820,Tl=37821,wl=36492,Al=36494,El=36495,Rl=36283,Cl=36284,Eo=36285,Il=36286;var zr=2300,Ma=2301,ua=2302,xc=2303,yc=2400,vc=2401,Mc=2402;var Pu=3200;var Pl=0,Lu=1,Ci="",Vn="srgb",kr="srgb-linear",Gr="linear",fn="srgb";var fa=7680;var Du=519,Nu=512,Uu=513,Fu=514,Jc=515,Ou=516,Bu=517,$c=518,Kc=519,Qc=35044;var jc="300 es",mi=2e3,ar=2001;function qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yf.Float16Array=Float16Array);function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Vr("canvas");return i.style.display="block",i}var Sh={},lr=null;function Hr(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=ku(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function kt(...i){i=ku(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in Sh||(Sh[e]=!0,Ht(...i))}function Gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vu={[da]:da,[ma]:xa,[ga]:ga,[or]:_a,[pa]:pa,[xa]:ma,[ya]:ya,[_a]:or},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,Sa=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function Xl(i,e,t){return(1-t)*i+t*e}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],d=r[o+2],S=r[o+3];if(f!==S||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*S;m<0&&(u=-u,p=-p,d=-d,S=-S,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A,l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+S*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+S*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-a*p,e[t+2]=c*d+h*p+a*u-l*f,e[t+3]=h*d-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new K,bh=new Hn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],S=s[0],m=s[3],g=s[6],M=s[1],A=s[4],b=s[7],D=s[2],E=s[5],_=s[8];return r[0]=o*S+a*M+l*D,r[3]=o*m+a*A+l*E,r[6]=o*g+a*b+l*_,r[1]=c*S+h*M+f*D,r[4]=c*m+h*A+f*E,r[7]=c*g+h*b+f*_,r[2]=u*S+p*M+d*D,r[5]=u*m+p*A+d*E,r[8]=u*g+p*b+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=t*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return e[0]=f*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=p*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Zt,Th=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var on=$f();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=Vr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kf=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Qf=0,Jl=new K,jn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Qn,o=Us,a=Ri,l=si,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ys(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gc;jn.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],S=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(p+1)/2,D=(g+1)/2,E=(h+u)/4,_=(f+S)/4,R=(d+m)/4;return A>b&&A>D?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=_/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=R/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=_/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-d)*(m-d)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-d)/M,this.y=(f-S)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,u,p,d,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,S,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,S,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=S,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,d=a*h,S=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-S*c,t[9]=-a*l,t[2]=S-u*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,S=c*f;t[0]=u+S*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=S+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,S=c*f;t[0]=u-S*a,t[4]=-o*f,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=S-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*f,d=a*h,S=a*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+S,t[1]=l*f,t[5]=S*c+u,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,d=a*l,S=a*c;t[0]=l*h,t[4]=S-u*f,t[8]=d*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-S*f}else if(e.order==="XZY"){let u=o*l,p=o*c,d=a*l,S=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+S,t[5]=o*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=a*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,ed)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ns.crossVectors(n,ai),ns.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ns.crossVectors(n,ai)),ns.normalize(),Lo.crossVectors(ai,ns),s[0]=ns.x,s[4]=Lo.x,s[8]=ai.x,s[1]=ns.y,s[5]=Lo.y,s[9]=ai.y,s[2]=ns.z,s[6]=Lo.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],S=n[6],m=n[10],g=n[14],M=n[3],A=n[7],b=n[11],D=n[15],E=s[0],_=s[4],R=s[8],H=s[12],P=s[1],re=s[5],ie=s[9],oe=s[13],ve=s[2],Fe=s[6],Be=s[10],Pe=s[14],ke=s[3],N=s[7],X=s[11],me=s[15];return r[0]=o*E+a*P+l*ve+c*ke,r[4]=o*_+a*re+l*Fe+c*N,r[8]=o*R+a*ie+l*Be+c*X,r[12]=o*H+a*oe+l*Pe+c*me,r[1]=h*E+f*P+u*ve+p*ke,r[5]=h*_+f*re+u*Fe+p*N,r[9]=h*R+f*ie+u*Be+p*X,r[13]=h*H+f*oe+u*Pe+p*me,r[2]=d*E+S*P+m*ve+g*ke,r[6]=d*_+S*re+m*Fe+g*N,r[10]=d*R+S*ie+m*Be+g*X,r[14]=d*H+S*oe+m*Pe+g*me,r[3]=M*E+A*P+b*ve+D*ke,r[7]=M*_+A*re+b*Fe+D*N,r[11]=M*R+A*ie+b*Be+D*X,r[15]=M*H+A*oe+b*Pe+D*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],S=e[7],m=e[11],g=e[15],M=l*p-c*u,A=a*p-c*f,b=a*u-l*f,D=o*p-c*h,E=o*u-l*h,_=o*f-a*h;return t*(S*M-m*A+g*b)-n*(d*M-m*D+g*E)+s*(d*A-S*D+g*_)-r*(d*b-S*E+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],S=e[13],m=e[14],g=e[15],M=t*a-n*o,A=t*l-s*o,b=t*c-r*o,D=n*l-s*a,E=n*c-r*a,_=s*c-r*l,R=h*S-f*d,H=h*m-u*d,P=h*g-p*d,re=f*m-u*S,ie=f*g-p*S,oe=u*g-p*m,ve=M*oe-A*ie+b*re+D*P-E*H+_*R;if(ve===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Fe=1/ve;return e[0]=(a*oe-l*ie+c*re)*Fe,e[1]=(s*ie-n*oe-r*re)*Fe,e[2]=(S*_-m*E+g*D)*Fe,e[3]=(u*E-f*_-p*D)*Fe,e[4]=(l*P-o*oe-c*H)*Fe,e[5]=(t*oe-s*P+r*H)*Fe,e[6]=(m*b-d*_-g*A)*Fe,e[7]=(h*_-u*b+p*A)*Fe,e[8]=(o*ie-a*P+c*R)*Fe,e[9]=(n*P-t*ie-r*R)*Fe,e[10]=(d*E-S*b+g*M)*Fe,e[11]=(f*b-h*E-p*M)*Fe,e[12]=(a*H-o*re-l*R)*Fe,e[13]=(t*re-n*H+s*R)*Fe,e[14]=(S*A-d*D-m*M)*Fe,e[15]=(h*D-f*A+u*M)*Fe,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,S=o*h,m=o*f,g=a*f,M=l*c,A=l*h,b=l*f,D=n.x,E=n.y,_=n.z;return s[0]=(1-(S+g))*D,s[1]=(p+b)*D,s[2]=(d-A)*D,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(u+g))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(d+A)*_,s[9]=(m-M)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,S;if(l)d=r/(o-r),S=o*r/(o-r);else if(a===mi)d=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===ar)d=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),d,S;if(l)d=1/(o-r),S=o/(o-r);else if(a===mi)d=-2/(o-r),S=-(o+r)/(o-r);else if(a===ar)d=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new K,yi=new Yt,jf=new K(0,0,0),ed=new K(1,1,1),ns=new K,Lo=new K,ai=new K,Ah=new Yt,Eh=new Hn,bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,Rh=new K,Hs=new Hn,Wi=new Yt,Do=new K,Er=new K,nd=new K,id=new Hn,Ch=new K(1,0,0),Ih=new K(0,1,0),Ph=new K(0,0,1),Lh={type:"added"},sd={type:"removed"},Ws={type:"childadded",child:null},$l={type:"childremoved",child:null},Kl=!0,Ql=!0,On=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new bi,n=new Hn,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Zt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Er,Do,this.up):Wi.lookAt(Do,Er,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=e}};On.DEFAULT_UP=new K(0,1,0);var In=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},rd={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),g=this._getHandJoint(c,S);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,on.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=on.workingColorSpace){return this.r=e,this.g=t,this.b=n,on.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=on.workingColorSpace){if(e=Jf(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return on.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return on.workingToColorSpace(qn.copy(this),e),Math.round(nn(qn.r*255,0,255))*65536+Math.round(nn(qn.g*255,0,255))*256+Math.round(nn(qn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=on.workingColorSpace){on.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=on.workingColorSpace){return on.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Vn){on.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ss),vi.s===0&&(vi.h=Ss.h),Ss.s===0&&(Ss.h=vi.h);let n=Xl(vi.h,Ss.h,t),s=Xl(vi.s,Ss.s,t),r=Xl(vi.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Bt;Bt.NAMES=Xu;var ur=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new K,Xi=new K,ec=new K,qi=new K,Xs=new K,qs=new K,Dh=new K,tc=new K,nc=new K,ic=new K,sc=new gn,rc=new gn,oc=new gn,fr=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Xi.subVectors(n,t),ec.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Xi),l=Mi.dot(ec),c=Xi.dot(Xi),h=Xi.dot(ec),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),tc.subVectors(e,n);let l=Xs.dot(tc),c=qs.dot(tc);if(l<=0&&c<=0)return t.copy(n);nc.subVectors(e,s);let h=Xs.dot(nc),f=qs.dot(nc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Xs,o);ic.subVectors(e,r);let p=Xs.dot(ic),d=qs.dot(ic);if(d>=0&&p<=d)return t.copy(r);let S=p*c-l*d;if(S<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(qs,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return Dh.subVectors(r,s),a=(f-h)/(f-h+(p-d)),t.copy(s).addScaledVector(Dh,a);let g=1/(m+S+u);return o=S*g,a=u*g,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rr),Uo.subVectors(this.max,Rr),Ys.subVectors(e.a,Rr),Zs.subVectors(e.b,Rr),Js.subVectors(e.c,Rr),!ac(od,Ys,Zs,Js,Uo)))return!1;is.subVectors(Zs,Ys),ss.subVectors(Js,Zs),bs.subVectors(Ys,Js);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-bs.z,bs.y,is.z,0,-is.x,ss.z,0,-ss.x,bs.z,0,-bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-bs.y,bs.x,0];return ac(t,Ys,Zs,Js,Uo)?(Fo.crossVectors(is,ss),t=[Fo.x,Fo.y,Fo.z],ac(t,Ys,Zs,Js,Uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new K,new K,new K,new K,new K,new K,new K,new K],Si=new K,No=new gi,Ys=new K,Zs=new K,Js=new K,is=new K,ss=new K,bs=new K,Rr=new K,Uo=new K,Fo=new K,Ts=new K,od=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nn=new K,Oo=new dt,ad=0,Gn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var dr=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ld=new gi,Cr=new K,lc=new K,$i=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(lc)),this.expandByPoint(Cr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cd=0,pi=new Yt,cc=new On,$s=new K,li=new gi,Ir=new gi,Ii=new K,Bo=new K,zo=new K,dn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?pr:dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,li.min),zo.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Bo.addVectors(li.min,Ir.min),zo.addVectors(li.max,Ir.max),li.expandByPoint(Bo),li.expandByPoint(zo)):(li.expandByPoint(Ir.min),li.expandByPoint(Ir.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ii.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),Ii.add($s)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new K,l[H]=new K;let h=new K,f=new K,u=new K,p=new dt,d=new dt,S=new dt,m=new K,g=new K;function M(H,P,re){c[H]=c[P]=c[re]=1,h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,re),p.fromBufferAttribute(r,H),d.fromBufferAttribute(r,P),S.fromBufferAttribute(r,re),f.sub(h),u.sub(h),d.sub(p),S.sub(p);let ie=1/(d.x*S.y-S.x*d.y);isFinite(ie)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(u,-d.y).multiplyScalar(ie),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-S.x).multiplyScalar(ie),a[H].add(m),a[P].add(m),a[re].add(m),l[H].add(g),l[P].add(g),l[re].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let H=0,P=A.length;H<P;++H){let re=A[H],ie=re.start,oe=re.count;for(let ve=ie,Fe=Math.min(e.count,ie+oe);ve<Fe;ve+=3)M(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let b=new K,D=new K,E=new K,_=new K;function R(H){E.fromBufferAttribute(s,H),_.copy(E);let P=a[H];b.copy(P),b.sub(E.multiplyScalar(E.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),D.crossVectors(_,P);let ie=D.dot(l[H])<0?-1:1;o.setXYZW(H,b.x,b.y,b.z,ie)}for(let H=0,P=n.count;H<P;++H)c[H]&&R(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,h=new K,f=new K;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new Gn(u,h,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new K,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.data.array)}},hc=new K,hd=new K,ud=new Zt,ci=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hc.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fd=0,Oi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=gs,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=class extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Pr=new K,Qs=new K,js=new K,er=new dt,Lr=new dt,qu=new Yt,ko=new K,Dr=new K,Go=new K,Uh=new dt,uc=new dt,Fh=new dt,Es=class extends On{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new dn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new mr(n,3,0,!1)),Ks.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Vo(ko.set(-.5,-.5,0),js,o,Qs,s,r),Vo(Dr.set(.5,-.5,0),js,o,Qs,s,r),Vo(Go.set(.5,.5,0),js,o,Qs,s,r),Uh.set(0,0),uc.set(1,0),Fh.set(1,1);let a=e.ray.intersectTriangle(ko,Dr,Go,!1,Pr);if(a===null&&(Vo(Dr.set(-.5,.5,0),js,o,Qs,s,r),uc.set(0,1),a=e.ray.intersectTriangle(ko,Go,Dr,!1,Pr),a===null))return;let l=e.ray.origin.distanceTo(Pr);l<e.near||l>e.far||t.push({distance:l,point:Pr.clone(),uv:fr.getInterpolation(Pr,ko,Dr,Go,Uh,uc,Fh,new dt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vo(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*er.x-s*er.y,Lr.y=s*er.x+r*er.y):Lr.copy(er),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(qu)}var Zi=new K,fc=new K,Ho=new K,Wo=new K,Zr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ho),a=Wo.dot(this.direction),l=-Wo.dot(Ho),c=Wo.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let S=1/h;f*=S,u*=S,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fc).addScaledVector(Ho,u),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,d=t.x-o.x,S=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,A=n.z-o.z,b=Math.abs(l),D=Math.abs(c),E=Math.abs(h),_,R,H,P,re,ie,oe,ve,Fe,Be,Pe,ke;if(b>=D&&b>=E?(H=l,ie=f,Fe=d,ke=g,l>=0?(_=c,R=h,P=u,re=p,oe=S,ve=m,Be=M,Pe=A):(_=h,R=c,P=p,re=u,oe=m,ve=S,Be=A,Pe=M)):D>=E?(H=c,ie=u,Fe=S,ke=M,c>=0?(_=h,R=l,P=p,re=f,oe=m,ve=d,Be=A,Pe=g):(_=l,R=h,P=f,re=p,oe=d,ve=m,Be=g,Pe=A)):(H=h,ie=p,Fe=m,ke=A,h>=0?(_=l,R=c,P=f,re=u,oe=d,ve=S,Be=g,Pe=M):(_=c,R=l,P=u,re=f,oe=S,ve=d,Be=M,Pe=g)),H===0)return null;let N=_/H,X=R/H,me=1/H,se=P-N*ie,Oe=re-X*ie,z=oe-N*Fe,L=ve-X*Fe,w=Be-N*ke,O=Pe-X*ke,k=w*L-O*z,ee=se*O-Oe*w,de=z*Oe-L*se;if(s){if(k<0||ee<0||de<0)return null}else if((k<0||ee<0||de<0)&&(k>0||ee>0||de>0))return null;let Ce=k+ee+de;if(Ce===0)return null;let le=me*(k*ie+ee*Fe+de*ke);return(Ce>0?le<0:le>0)?null:this.at(le/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new Yt,ws=new Zr,Xo=new $i,Bh=new K,qo=new K,Yo=new K,Zo=new K,zh=new K,kh=new K,Gh=new K,Jo=new dt,$o=new dt,Ko=new dt,dc=new gn,Qo=new gn,Vh=new K,jo=new K,Ut=class extends On{constructor(e=new dn,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Qo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(dc.fromBufferAttribute(o[c],t),a?Qo.addScaledVector(dc,f):Qo.addScaledVector(dc.sub(n),f))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Xo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Xo,Bh)===null||ws.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,S=u.length;d<S;d++){let m=u[d],g=o[m.materialIndex],M=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,D=A;b<D;b+=3){let E=a.getX(b),_=a.getX(b+1),R=a.getX(b+2);s=ea(this,g,e,n,c,h,f,E,_,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=d,g=S;m<g;m+=3){let M=a.getX(m),A=a.getX(m+1),b=a.getX(m+2);s=ea(this,o,e,n,c,h,f,M,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,S=u.length;d<S;d++){let m=u[d],g=o[m.materialIndex],M=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,D=A;b<D;b+=3){let E=b,_=b+1,R=b+2;s=ea(this,g,e,n,c,h,f,E,_,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=d,g=S;m<g;m+=3){let M=m,A=m+1,b=m+2;s=ea(this,o,e,n,c,h,f,M,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dd(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ms,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:i}}function ea(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,qo),i.getVertexAttribute("position",l,Yo),i.getVertexAttribute("position",c,Zo);let h=dd(i,e,t,n,qo,Yo,Zo,Vh);if(h){let f=new K;fr.getBarycoord(Vh,qo,Yo,Zo,f),s&&(i.getVertexAttribute("uv",a,Jo),i.getVertexAttribute("uv",l,$o),i.getVertexAttribute("uv",c,Ko),h.uv=new dt().addScaledVector(Jo,f.x).addScaledVector($o,f.y).addScaledVector(Ko,f.z)),r&&(i.getVertexAttribute("uv1",a,Jo),i.getVertexAttribute("uv1",l,$o),i.getVertexAttribute("uv1",c,Ko),h.uv1=new dt().addScaledVector(Jo,f.x).addScaledVector($o,f.y).addScaledVector(Ko,f.z)),o&&(i.getVertexAttribute("normal",a,zh),i.getVertexAttribute("normal",l,kh),i.getVertexAttribute("normal",c,Gh),h.normal=new K().addScaledVector(zh,f.x).addScaledVector(kh,f.y).addScaledVector(Gh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new K,materialIndex:0};fr.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=f}return h}var Jr=class extends jn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Yt,Hh=new Yt,ta=[],Wh=new gi,pd=new Yt,Nr=new Ut,Ur=new $i,ei=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Wh.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Ur.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Hh.multiplyMatrices(n,tr),Nr.matrixWorld=Hh,Nr.raycast(e,ta);for(let o=0,a=ta.length;o<a;o++){let l=ta[o];l.instanceId=r,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,Ka,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new $i,md=new dt(.5,.5),na=new K,as=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],S=r[9],m=r[10],g=r[11],M=r[12],A=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-o,p-h,g-d,D-M).normalize(),s[1].setComponents(c+o,p+h,g+d,D+M).normalize(),s[2].setComponents(c+a,p+f,g+S,D+A).normalize(),s[3].setComponents(c-a,p-f,g-S,D-A).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,g-m,D-b).normalize();else if(s[4].setComponents(c-l,p-u,g-m,D-b).normalize(),t===mi)s[5].setComponents(c+l,p+u,g+m,D+b).normalize();else if(t===ar)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=md.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(na.x=s.normal.x>0?e.max.x:e.min.x,na.y=s.normal.y>0?e.max.y:e.min.y,na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Yt,Aa=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new Yt,Sc=new Zr,ia=new $i,sa=new K,Rs=class extends On{constructor(e=new dn,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;qh.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(qh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=u,S=p;d<S;d++){let m=c.getX(d);sa.fromBufferAttribute(f,m),Yh(sa,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let d=u,S=p;d<S;d++)sa.fromBufferAttribute(f,d),Yh(sa,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yh(i,e,t,n,s,r,o){let a=Sc.distanceSqToPoint(i);if(a<t){let l=new K;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends jn{constructor(e=[],t=es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends jn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends jn{constructor(e,t,n=Ai,s,r,o,a=An,l=An,c,h=Ui,f=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends Ki{constructor(e,t=Ai,n=es,s,r,o=An,a=An,l,c=Ui){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function d(S,m,g,M,A,b,D,E,_,R,H){let P=b/_,re=D/R,ie=b/2,oe=D/2,ve=E/2,Fe=_+1,Be=R+1,Pe=0,ke=0,N=new K;for(let X=0;X<Be;X++){let me=X*re-oe;for(let se=0;se<Fe;se++){let Oe=se*P-ie;N[S]=Oe*M,N[m]=me*A,N[g]=ve,c.push(N.x,N.y,N.z),N[S]=0,N[m]=0,N[g]=E>0?1:-1,h.push(N.x,N.y,N.z),f.push(se/_),f.push(1-X/R),Pe+=1}}for(let X=0;X<R;X++)for(let me=0;me<_;me++){let se=u+me+Fe*X,Oe=u+me+Fe*(X+1),z=u+(me+1)+Fe*(X+1),L=u+(me+1)+Fe*X;l.push(se,Oe,L),l.push(Oe,z,L),ke+=6}a.addGroup(p,ke,H),p+=ke,u+=Pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cs=class i extends dn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,d=n*2+r,S=s+1,m=new K,g=new K;for(let M=0;M<=d;M++){let A=0,b=0,D=0,E=0;if(M<=n){let H=M/n,P=H*Math.PI/2;b=-h-e*Math.cos(P),D=e*Math.sin(P),E=-e*Math.cos(P),A=H*f}else if(M<=n+r){let H=(M-n)/r;b=-h+H*t,D=e,E=0,A=f+H*u}else{let H=(M-n-r)/n,P=H*Math.PI/2;b=h+e*Math.sin(P),D=e*Math.cos(P),E=e*Math.sin(P),A=f+u+H*f}let _=Math.max(0,Math.min(1,A/p)),R=0;M===0?R=-.5/s:M===d&&(R=.5/s);for(let H=0;H<=s;H++){let P=H/s,re=P*Math.PI*2,ie=Math.sin(re),oe=Math.cos(re);g.x=-D*oe,g.y=b,g.z=D*ie,a.push(g.x,g.y,g.z),m.set(-D*oe,E,D*ie),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+R,_)}if(M>0){let H=(M-1)*S;for(let P=0;P<s;P++){let re=H+P,ie=H+P+1,oe=M*S+P,ve=M*S+P+1;o.push(re,ie,oe),o.push(ie,ve,oe)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qi=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new K,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wt=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,S=[],m=n/2,g=0;M(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function M(){let b=new K,D=new K,E=0,_=(t-e)/n;for(let R=0;R<=r;R++){let H=[],P=R/r,re=P*(t-e)+e;for(let ie=0;ie<=s;ie++){let oe=ie/s,ve=oe*l+a,Fe=Math.sin(ve),Be=Math.cos(ve);D.x=re*Fe,D.y=-P*n+m,D.z=re*Be,f.push(D.x,D.y,D.z),b.set(Fe,_,Be).normalize(),u.push(b.x,b.y,b.z),p.push(oe,1-P),H.push(d++)}S.push(H)}for(let R=0;R<s;R++)for(let H=0;H<r;H++){let P=S[H][R],re=S[H+1][R],ie=S[H+1][R+1],oe=S[H][R+1];(e>0||H!==0)&&(h.push(P,re,oe),E+=3),(t>0||H!==r-1)&&(h.push(re,ie,oe),E+=3)}c.addGroup(g,E,0),g+=E}function A(b){let D=d,E=new dt,_=new K,R=0,H=b===!0?e:t,P=b===!0?1:-1;for(let ie=1;ie<=s;ie++)f.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),d++;let re=d;for(let ie=0;ie<=s;ie++){let ve=ie/s*l+a,Fe=Math.cos(ve),Be=Math.sin(ve);_.x=H*Be,_.y=m*P,_.z=H*Fe,f.push(_.x,_.y,_.z),u.push(0,P,0),E.x=Fe*.5+.5,E.y=Be*.5*P+.5,p.push(E.x,E.y),d++}for(let ie=0;ie<s;ie++){let oe=D+ie,ve=re+ie;b===!0?h.push(ve,ve+1,oe):h.push(ve+1,ve,oe),R+=3}c.addGroup(g,R,b===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends Wt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let A=new K,b=new K,D=new K;for(let E=0;E<t.length;E+=3)p(t[E+0],A),p(t[E+1],b),p(t[E+2],D),l(A,b,D,M)}function l(M,A,b,D){let E=D+1,_=[];for(let R=0;R<=E;R++){_[R]=[];let H=M.clone().lerp(b,R/E),P=A.clone().lerp(b,R/E),re=E-R;for(let ie=0;ie<=re;ie++)ie===0&&R===E?_[R][ie]=H:_[R][ie]=H.clone().lerp(P,ie/re)}for(let R=0;R<E;R++)for(let H=0;H<2*(E-R)-1;H++){let P=Math.floor(H/2);H%2===0?(u(_[R][P+1]),u(_[R+1][P]),u(_[R][P])):(u(_[R][P+1]),u(_[R+1][P+1]),u(_[R+1][P]))}}function c(M){let A=new K;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(M),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let M=new K;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let b=m(M)/2/Math.PI+.5,D=g(M)/Math.PI+.5;o.push(b,1-D)}d(),f()}function f(){for(let M=0;M<o.length;M+=6){let A=o[M+0],b=o[M+2],D=o[M+4],E=Math.max(A,b,D),_=Math.min(A,b,D);E>.9&&_<.1&&(A<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),D<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,A){let b=M*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function d(){let M=new K,A=new K,b=new K,D=new K,E=new dt,_=new dt,R=new dt;for(let H=0,P=0;H<r.length;H+=9,P+=6){M.set(r[H+0],r[H+1],r[H+2]),A.set(r[H+3],r[H+4],r[H+5]),b.set(r[H+6],r[H+7],r[H+8]),E.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),R.set(o[P+4],o[P+5]),D.copy(M).add(A).add(b).divideScalar(3);let re=m(D);S(E,P+0,M,re),S(_,P+2,A,re),S(R,P+4,b,re)}}function S(M,A,b,D){D<0&&M.x===1&&(o[A]=M.x-1),b.x===0&&b.z===0&&(o[A]=D/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ti=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new dt:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,s=[],r=[],o=[],a=new K,l=new Yt;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new K)}r[0]=new K,o[0]=new K;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(nn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new dt){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ea=class extends xr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zh=new K,Jh=new K,pc=new eh,mc=new eh,gc=new eh,ji=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new K){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),d<1e-4&&(d=S),m<1e-4&&(m=S),pc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,S,m),mc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,S,m),gc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,S,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),mc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),gc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new K().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function gd(i,e){let t=1-i;return t*t*e}function _d(i,e){return 2*(1-i)*i*e}function xd(i,e){return i*i*e}function Or(i,e,t,n){return gd(i,e)+_d(i,t)+xd(i,n)}function yd(i,e){let t=1-i;return t*t*t*e}function vd(i,e){let t=1-i;return 3*t*t*i*e}function Md(i,e){return 3*(1-i)*i*i*e}function Sd(i,e){return i*i*i*e}function Br(i,e,t,n,s){return yd(i,e)+vd(i,t)+Md(i,n)+Sd(i,s)}var eo=class extends ui{constructor(e=new dt,t=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new dt){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,s.x,r.x,o.x,a.x),Br(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends ui{constructor(e=new K,t=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new K){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,s.x,r.x,o.x,a.x),Br(e,s.y,r.y,o.y,a.y),Br(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends ui{constructor(e=new dt,t=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new dt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new dt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends ui{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ui{constructor(e=new dt,t=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new dt){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends ui{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y),Or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new dt){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set($h(a,l.x,c.x,h.x,f.x),$h(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new dt().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:ji,CubicBezierCurve:eo,CubicBezierCurve3:Ra,EllipseCurve:xr,LineCurve:to,LineCurve3:Ca,QuadraticBezierCurve:no,QuadraticBezierCurve3:io,SplineCurve:so}),Pa=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new dt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new to(this.currentPoint.clone(),new dt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new no(this.currentPoint.clone(),new dt(e,t),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new eo(this.currentPoint.clone(),new dt(e,t),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new xr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends ro{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ro().fromJSON(s))}return this}};function bd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let p=i[u],d=i[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return oo(r,o,t,a,l,c,0),o}function Yu(i,e,t,n,s){let r;if(s===zd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(lo(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||wn(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Dd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wd(i,n,s,r):Td(i)){e.push(l.i,i.i,c.i),lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ad(Is(i),e),oo(i,e,t,n,s,r,2)):o===2&&Ed(i,e,t,n,s,r):oo(Is(i),e,t,n,s,r,1);break}}}function Td(i){let e=i.prev,t=i,n=i.next;if(wn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Fr(s,a,r,l,o,c,d.x,d.y)&&wn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function wd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),S=Math.max(a,l,c),m=Math.max(h,f,u),g=bc(p,d,e,t,n),M=bc(S,m,e,t,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=g&&b&&b.z<=M;){if(A.x>=p&&A.x<=S&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Fr(a,h,l,f,c,u,A.x,A.y)&&wn(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=p&&b.x<=S&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&wn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=S&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Fr(a,h,l,f,c,u,A.x,A.y)&&wn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=p&&b.x<=S&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&wn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ad(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Ju(n,t,t.next,s)&&ao(n,s)&&ao(s,n)&&(e.push(n.i,t.i,s.i),lo(t),lo(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function Ed(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fd(o,a)){let l=$u(o,a);o=Is(o,o.next),l=Is(l,l.next),oo(o,e,t,n,s,r,0),oo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Yu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ud(c))}s.sort(Cd);for(let r=0;r<s.length;r++)t=Id(s[r],t);return t}function Cd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Id(i,e){let t=Pd(i,e);if(!t)return e;let n=$u(t,i);return Is(n,n.next),Is(t,t.next)}function Pd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ao(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Ld(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Ld(i,e){return wn(i.prev,i,e.prev)<0&&wn(e.next,i,i.next)<0}function Dd(i,e,t,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nd(s)}function Nd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ud(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zu(i,e,t,n,s,r,o,a)}function Fd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Od(i,e)&&(ao(i,e)&&ao(e,i)&&Bd(i,e)&&(wn(i.prev,i,e.prev)||wn(i,e.prev,e))||yr(i,e)&&wn(i.prev,i,i.next)>0&&wn(e.prev,e,e.next)>0)}function wn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){let s=oa(wn(i,e,t)),r=oa(wn(i,e,n)),o=oa(wn(t,n,i)),a=oa(wn(t,n,e));return!!(s!==r&&o!==a||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||o===0&&ra(t,i,n)||a===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function Od(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ao(i,e){return wn(i.prev,i,i.next)<0?wn(i,e,i.next)>=0&&wn(i,i.prev,e)>=0:wn(i,e,i.prev)<0||wn(i,i.next,e)<0}function Bd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){let t=Tc(i.i,i.x,i.y),n=Tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(i,e,t,n){let s=Tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wc=class{static triangulate(e,t,n=2){return bd(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qh(e),jh(n,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jh(n,t[l]);let a=wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var co=class i extends dn{constructor(e=new hs([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:kd,A,b=!1,D,E,_,R;if(g){A=g.getSpacedPoints(h),b=!0,u=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(h,ne),E=new K,_=new K,R=new K}u||(m=0,p=0,d=0,S=0);let H=a.extractPoints(c),P=H.shape,re=H.holes;!Ni.isClockWise(P)&&(P=P.reverse());for(let ne=0,ue=re.length;ne<ue;ne++){let Q=re[ne];Ni.isClockWise(Q)&&(re[ne]=Q.reverse())}function oe(ne){let Q=10000000000000001e-36,Me=ne[0];for(let be=1;be<=ne.length;be++){let $e=be%ne.length,U=ne[$e],J=U.x-Me.x,_e=U.y-Me.y,fe=J*J+_e*_e,C=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(Me.x),Math.abs(Me.y)),Ne=Q*C*C;if(fe<=Ne){ne.splice($e,1),be--;continue}Me=U}}oe(P),re.forEach(oe);let ve=re.length,Fe=P;for(let ne=0;ne<ve;ne++){let ue=re[ne];P=P.concat(ue)}function Be(ne,ue,Q){return ue||kt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ue,Q)}let Pe=P.length;function ke(ne,ue,Q){let Me,be,$e,U=ne.x-ue.x,J=ne.y-ue.y,_e=Q.x-ne.x,fe=Q.y-ne.y,C=U*U+J*J,Ne=U*fe-J*_e;if(Math.abs(Ne)>Number.EPSILON){let Te=Math.sqrt(C),ge=Math.sqrt(_e*_e+fe*fe),we=ue.x-J/Te,nt=ue.y+U/Te,tt=Q.x-fe/ge,ft=Q.y+_e/ge,T=((tt-we)*fe-(ft-nt)*_e)/(U*fe-J*_e);Me=we+U*T-ne.x,be=nt+J*T-ne.y;let x=Me*Me+be*be;if(x<=2)return new dt(Me,be);$e=Math.sqrt(x/2)}else{let Te=!1;U>Number.EPSILON?_e>Number.EPSILON&&(Te=!0):U<-Number.EPSILON?_e<-Number.EPSILON&&(Te=!0):Math.sign(J)===Math.sign(fe)&&(Te=!0),Te?(Me=-J,be=U,$e=Math.sqrt(C)):(Me=U,be=J,$e=Math.sqrt(C/2))}return new dt(Me/$e,be/$e)}let N=[];for(let ne=0,ue=Fe.length,Q=ue-1,Me=ne+1;ne<ue;ne++,Q++,Me++)Q===ue&&(Q=0),Me===ue&&(Me=0),N[ne]=ke(Fe[ne],Fe[Q],Fe[Me]);let X=[],me,se=N.concat();for(let ne=0,ue=ve;ne<ue;ne++){let Q=re[ne];me=[];for(let Me=0,be=Q.length,$e=be-1,U=Me+1;Me<be;Me++,$e++,U++)$e===be&&($e=0),U===be&&(U=0),me[Me]=ke(Q[Me],Q[$e],Q[U]);X.push(me),se=se.concat(me)}let Oe;if(m===0)Oe=Ni.triangulateShape(Fe,re);else{let ne=[],ue=[];for(let Q=0;Q<m;Q++){let Me=Q/m,be=p*Math.cos(Me*Math.PI/2),$e=d*Math.sin(Me*Math.PI/2)+S;for(let U=0,J=Fe.length;U<J;U++){let _e=Be(Fe[U],N[U],$e);ee(_e.x,_e.y,-be),Me===0&&ne.push(_e)}for(let U=0,J=ve;U<J;U++){let _e=re[U];me=X[U];let fe=[];for(let C=0,Ne=_e.length;C<Ne;C++){let Te=Be(_e[C],me[C],$e);ee(Te.x,Te.y,-be),Me===0&&fe.push(Te)}Me===0&&ue.push(fe)}}Oe=Ni.triangulateShape(ne,ue)}let z=Oe.length,L=d+S;for(let ne=0;ne<Pe;ne++){let ue=u?Be(P[ne],se[ne],L):P[ne];b?(_.copy(D.normals[0]).multiplyScalar(ue.x),E.copy(D.binormals[0]).multiplyScalar(ue.y),R.copy(A[0]).add(_).add(E),ee(R.x,R.y,R.z)):ee(ue.x,ue.y,0)}for(let ne=1;ne<=h;ne++)for(let ue=0;ue<Pe;ue++){let Q=u?Be(P[ue],se[ue],L):P[ue];b?(_.copy(D.normals[ne]).multiplyScalar(Q.x),E.copy(D.binormals[ne]).multiplyScalar(Q.y),R.copy(A[ne]).add(_).add(E),ee(R.x,R.y,R.z)):ee(Q.x,Q.y,f/h*ne)}for(let ne=m-1;ne>=0;ne--){let ue=ne/m,Q=p*Math.cos(ue*Math.PI/2),Me=d*Math.sin(ue*Math.PI/2)+S;for(let be=0,$e=Fe.length;be<$e;be++){let U=Be(Fe[be],N[be],Me);ee(U.x,U.y,f+Q)}for(let be=0,$e=re.length;be<$e;be++){let U=re[be];me=X[be];for(let J=0,_e=U.length;J<_e;J++){let fe=Be(U[J],me[J],Me);b?ee(fe.x,fe.y+A[h-1].y,A[h-1].x+Q):ee(fe.x,fe.y,f+Q)}}}w(),O();function w(){let ne=s.length/3;if(u){let ue=0,Q=Pe*ue;for(let Me=0;Me<z;Me++){let be=Oe[Me];de(be[2]+Q,be[1]+Q,be[0]+Q)}ue=h+m*2,Q=Pe*ue;for(let Me=0;Me<z;Me++){let be=Oe[Me];de(be[0]+Q,be[1]+Q,be[2]+Q)}}else{for(let ue=0;ue<z;ue++){let Q=Oe[ue];de(Q[2],Q[1],Q[0])}for(let ue=0;ue<z;ue++){let Q=Oe[ue];de(Q[0]+Pe*h,Q[1]+Pe*h,Q[2]+Pe*h)}}n.addGroup(ne,s.length/3-ne,0)}function O(){let ne=s.length/3,ue=0;k(Fe,ue),ue+=Fe.length;for(let Q=0,Me=re.length;Q<Me;Q++){let be=re[Q];k(be,ue),ue+=be.length}n.addGroup(ne,s.length/3-ne,1)}function k(ne,ue){let Q=ne.length;for(;--Q>=0;){let Me=Q,be=Q-1;be<0&&(be=ne.length-1);for(let $e=0,U=h+m*2;$e<U;$e++){let J=Pe*$e,_e=Pe*($e+1),fe=ue+Me+J,C=ue+be+J,Ne=ue+be+_e,Te=ue+Me+_e;Ce(fe,C,Ne,Te)}}}function ee(ne,ue,Q){l.push(ne),l.push(ue),l.push(Q)}function de(ne,ue,Q){le(ne),le(ue),le(Q);let Me=s.length/3,be=M.generateTopUV(n,s,Me-3,Me-2,Me-1);De(be[0]),De(be[1]),De(be[2])}function Ce(ne,ue,Q,Me){le(ne),le(ue),le(Me),le(ue),le(Q),le(Me);let be=s.length/3,$e=M.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);De($e[0]),De($e[1]),De($e[3]),De($e[1]),De($e[2]),De($e[3])}function le(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function De(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new i(n,e.options)}},kd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],d=e[s*3+2],S=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(u,1-d),new dt(S,1-g)]:[new dt(a,1-l),new dt(h,1-f),new dt(p,1-d),new dt(m,1-g)]}};function Gd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var us=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ho=class i extends dn{constructor(e=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new K,u=new dt,p=new K,d=new K,S=new K,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,p.x=g*1,p.y=-m,p.z=g*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(d)}for(let M=0;M<=t;M++){let A=n+M*h*s,b=Math.sin(A),D=Math.cos(A);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*b,f.y=e[E].y,f.z=e[E].x*D,o.push(f.x,f.y,f.z),u.x=M/t,u.y=E/(e.length-1),a.push(u.x,u.y);let _=l[3*E+0]*b,R=l[3*E+1],H=l[3*E+0]*D;c.push(_,R,H)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){let b=A+M*e.length,D=b,E=b+e.length,_=b+e.length+1,R=b+1;r.push(D,E,R),r.push(_,R,E)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var En=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],d=[],S=[],m=[];for(let g=0;g<h;g++){let M=g*u-o;for(let A=0;A<c;A++){let b=A*f-r;d.push(b,-M,0),S.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let A=M+c*g,b=M+c*(g+1),D=M+1+c*(g+1),E=M+1+c*g;p.push(A,b,E),p.push(b,D,E)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},uo=class i extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,p=new K,d=new dt;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}f+=u}for(let S=0;S<s;S++){let m=S*(n+1);for(let g=0;g<n;g++){let M=g+m,A=M,b=M+n+1,D=M+n+2,E=M+1;a.push(A,b,E),a.push(b,D,E)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fo=class i extends dn{constructor(e=new hs([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),p=u.shape,d=u.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let M=d[m];Ni.isClockWise(M)===!0&&(d[m]=M.reverse())}let S=Ni.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let M=d[m];p=p.concat(M)}for(let m=0,g=p.length;m<g;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,g=S.length;m<g;m++){let M=S[m],A=M[0]+f,b=M[1]+f,D=M[2]+f;n.push(A,b,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Vd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var _n=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new K,u=new K,p=[],d=[],S=[],m=[];for(let g=0;g<=n;g++){let M=[],A=g/n,b=o+A*a,D=e*Math.cos(b),E=Math.sqrt(e*e-D*D),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let H=R/t,P=s+H*r;f.x=-E*Math.cos(P),f.y=D,f.z=E*Math.sin(P),d.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),m.push(H+_,1-A),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let A=h[g][M+1],b=h[g][M],D=h[g+1][M],E=h[g+1][M+1];(g!==0||o>0)&&p.push(A,b,E),(g!==n-1||l<Math.PI)&&p.push(b,D,E)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends dn{constructor(e=new io(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new K,l=new K,c=new dt,h=new K,f=[],u=[],p=[],d=[];S(),this.setIndex(d),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function S(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),M(),g()}function m(A){h=e.getPointAt(A/t,h);let b=o.normals[A],D=o.binormals[A];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,R=Math.sin(_),H=-Math.cos(_);l.x=H*b.x+R*D.x,l.y=H*b.y+R*D.y,l.z=H*b.z+R*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let D=(s+1)*(A-1)+(b-1),E=(s+1)*A+(b-1),_=(s+1)*A+b,R=(s+1)*(A-1)+b;d.push(D,E,R),d.push(E,_,R)}}function M(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(eu(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:on.workingColorSpace}var Ku={clone:Os,merge:Yn},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=e,a=2*t-n;break;case Mc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,l=2*n-t;break;case Mc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),S=d*d,m=S*d,g=-u*m+2*u*S-u*d,M=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*d+1,A=(-1-p)*m+(1.5+p)*S+.5*d,b=p*m-p*S;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+M*o[c+D]+A*o[l+D]+b*o[f+D];return r}},Fa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Oa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ba=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-t)/(s-t),S=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*d;return r}let u=a*2,p=e-1;for(let d=0;d!==a;++d){let S=o[c+d],m=o[l+d],g=p*u+d*2,M=f[g],A=f[g+1],b=e*u+d*2,D=h[b],E=h[b+1],_=Yd(n,t,M,D,s);r[d]=Qu(_,S,A,E,m)}return r}};function Qu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Qu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),aa(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break;case xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;aa(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;aa(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){kt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let S=t[f+d];if(S!==t[u+d]||S!==t[p+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ma;var ds=class extends fi{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="color";var ka=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="number";var Ga=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends fi{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=zr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";var Ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new Ha,Wa=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vr=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_c=new Yt,iu=new K,su=new K,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=new K,ca=new Hn,Pi=new K,go=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(la,ca,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new K,ru=new dt,ou=new dt,Kn=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _o=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends Xa{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Mr=class extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Kn(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new Kn(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new Kn(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new Kn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Kn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},qa=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Zd=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Jd="[^"+nh.replace("\\.","")+"]",$d=/((?:WC+[\/:])*)/.source.replace("WC",ih),Kd=/(WCOD+)?/.source.replace("WCOD",Jd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),ep=new RegExp("^"+$d+Kd+Qd+jd+"$"),tp=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Ec=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(t.objectIndex)||ha.includes(s)||ha.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=Ec;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var Rc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function sh(i,e,t,n){let s=np(n);switch(t){case Yc:return i*e;case Ka:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Zc:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case So:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case Ao:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case Al:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case si:case Hc:return{byteLength:1,components:1};case br:case Wc:case Ei:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Ai:case Za:case ti:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let S=u[p],m=u[d];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,S=u.length;d<S;d++){let m=u[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ANISOTROPY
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,om=`uniform sampler2D dfgLUT;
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
}`,am=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform float backgroundBlurriness;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,A0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,C0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,L0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,U0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:fp,alphatest_fragment:dp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Ep,color_fragment:Rp,color_pars_fragment:Cp,color_pars_vertex:Ip,color_vertex:Pp,common:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Np,displacementmap_vertex:Up,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Vp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:em,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:$p,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Qp,lights_pars_begin:jp,lights_toon_fragment:tm,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:om,lights_fragment_begin:am,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:_m,map_particle_pars_fragment:xm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:bm,morphtarget_pars_vertex:Tm,morphtarget_vertex:wm,normal_fragment_begin:Am,normal_fragment_maps:Em,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Im,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Um,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:zm,dithering_fragment:km,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:$m,skinnormal_vertex:Km,specularmap_fragment:Qm,specularmap_pars_fragment:jm,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:o0,worldpos_vertex:a0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:_0,equirect_vert:x0,equirect_frag:y0,linedashed_vert:v0,linedashed_frag:M0,meshbasic_vert:S0,meshbasic_frag:b0,meshlambert_vert:T0,meshlambert_frag:w0,meshmatcap_vert:A0,meshmatcap_frag:E0,meshnormal_vert:R0,meshnormal_frag:C0,meshphong_vert:I0,meshphong_frag:P0,meshphysical_vert:L0,meshphysical_frag:D0,meshtoon_vert:N0,meshtoon_frag:U0,points_vert:F0,points_frag:O0,shadow_vert:B0,shadow_frag:z0,sprite_vert:k0,sprite_frag:G0},Io=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ds});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=Qn),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Ut(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===es||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ef(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ol(i,e,t){return new Io(i,{minFilter:Us,generateMipmaps:e,type:Ei,colorSpace:kr,depthBuffer:t})}function wr(i,e,t){return new _i({name:i,uniforms:e,vertexShader:en.cube_vert,fragmentShader:t,side:Sn,blending:Ds,depthTest:!1,depthWrite:!1})}function ef(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var V0=256,nf=256,H0=512,ah=class{constructor(e){this._cubeMapGenerator=new Fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ll(6/r),16),V0),a=Math.min(2*o,nf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ol(o,!1,!1),n.texture.minFilter=Qn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ll(s),nf),H0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W0(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gi={basic:{uniforms:Yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:Yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:Yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:Yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:Yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:Yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:Yn([wt.points,wt.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:Yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:Yn([wt.common,wt.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:Yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:Yn([wt.sprite,wt.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:Yn([wt.common,wt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:Yn([wt.lights,wt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Gi.physical={uniforms:Yn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var Nl={r:0,b:0,g:0},X0=new Yt,bf=new Zt;bf.set(-1,0,0,0,1,0,0,0,1);function q0(i,e,t,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function S(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let _=E.mapping;(_===es||_===_s||_===vo||_===Mo)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(D):E=e.get(E)}return E}function m(D){let E=D.background,_=p.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(D,_));let R=D.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==R){let H=E.image;if(!(H&&(E.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;d===null&&(d=new ah(i)),_.renderTarget=d.fromTexture(E,R,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=R}return _.renderTarget.texture}function g(D){let E=!1,_=S(D);_===null?A(o,a):_&&_.isColor&&(A(_,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(D,E){let _=S(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ut(new ln(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Os(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,H,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bf),c.material.toneMapped=on.getTransfer(_.colorSpace)!==fn,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new En(2,2),new _i({name:"BackgroundMaterial",uniforms:Os(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=on.getTransfer(_.colorSpace)!==fn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function A(D,E){D.getRGB(Nl,th(i)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,A(o,a)},render:g,addToRenderList:M,dispose:b}}function Y0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(re,ie,oe,ve,Fe){let Be=!1,Pe=f(re,ve,oe,ie);r!==Pe&&(r=Pe,c(r.object)),Be=p(re,ve,oe,Fe),Be&&d(re,ve,oe,Fe),Fe!==null&&e.update(Fe,i.ELEMENT_ARRAY_BUFFER),(Be||o)&&(o=!1,b(re,ie,oe,ve),Fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Fe).buffer))}function l(){return i.createVertexArray()}function c(re){return i.bindVertexArray(re)}function h(re){return i.deleteVertexArray(re)}function f(re,ie,oe,ve){let Fe=ve.wireframe===!0,Be=n[ie.id];Be===void 0&&(Be={},n[ie.id]=Be);let Pe=re.isInstancedMesh===!0?re.id:0,ke=Be[Pe];ke===void 0&&(ke={},Be[Pe]=ke);let N=ke[oe.id];N===void 0&&(N={},ke[oe.id]=N);let X=N[Fe];return X===void 0&&(X=u(l()),N[Fe]=X),X}function u(re){let ie=[],oe=[],ve=[];for(let Fe=0;Fe<t;Fe++)ie[Fe]=0,oe[Fe]=0,ve[Fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:oe,attributeDivisors:ve,object:re,attributes:{},index:null}}function p(re,ie,oe,ve){let Fe=r.attributes,Be=ie.attributes,Pe=0,ke=oe.getAttributes();for(let N in ke)if(ke[N].location>=0){let me=Fe[N],se=Be[N];if(se===void 0&&(N==="instanceMatrix"&&re.instanceMatrix&&(se=re.instanceMatrix),N==="instanceColor"&&re.instanceColor&&(se=re.instanceColor)),me===void 0||me.attribute!==se||se&&me.data!==se.data)return!0;Pe++}return r.attributesNum!==Pe||r.index!==ve}function d(re,ie,oe,ve){let Fe={},Be=ie.attributes,Pe=0,ke=oe.getAttributes();for(let N in ke)if(ke[N].location>=0){let me=Be[N];me===void 0&&(N==="instanceMatrix"&&re.instanceMatrix&&(me=re.instanceMatrix),N==="instanceColor"&&re.instanceColor&&(me=re.instanceColor));let se={};se.attribute=me,me&&me.data&&(se.data=me.data),Fe[N]=se,Pe++}r.attributes=Fe,r.attributesNum=Pe,r.index=ve}function S(){let re=r.newAttributes;for(let ie=0,oe=re.length;ie<oe;ie++)re[ie]=0}function m(re){g(re,0)}function g(re,ie){let oe=r.newAttributes,ve=r.enabledAttributes,Fe=r.attributeDivisors;oe[re]=1,ve[re]===0&&(i.enableVertexAttribArray(re),ve[re]=1),Fe[re]!==ie&&(i.vertexAttribDivisor(re,ie),Fe[re]=ie)}function M(){let re=r.newAttributes,ie=r.enabledAttributes;for(let oe=0,ve=ie.length;oe<ve;oe++)ie[oe]!==re[oe]&&(i.disableVertexAttribArray(oe),ie[oe]=0)}function A(re,ie,oe,ve,Fe,Be,Pe){Pe===!0?i.vertexAttribIPointer(re,ie,oe,Fe,Be):i.vertexAttribPointer(re,ie,oe,ve,Fe,Be)}function b(re,ie,oe,ve){S();let Fe=ve.attributes,Be=oe.getAttributes(),Pe=ie.defaultAttributeValues;for(let ke in Be){let N=Be[ke];if(N.location>=0){let X=Fe[ke];if(X===void 0&&(ke==="instanceMatrix"&&re.instanceMatrix&&(X=re.instanceMatrix),ke==="instanceColor"&&re.instanceColor&&(X=re.instanceColor)),X!==void 0){let me=X.normalized,se=X.itemSize,Oe=e.get(X);if(Oe===void 0)continue;let z=Oe.buffer,L=Oe.type,w=Oe.bytesPerElement,O=L===i.INT||L===i.UNSIGNED_INT||X.gpuType===Za;if(X.isInterleavedBufferAttribute){let k=X.data,ee=k.isInterleavedBuffer===!0?k.stride:k.itemSize,de=X.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let Ce=0;Ce<N.locationSize;Ce++)g(N.location+Ce,k.meshPerAttribute);re.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Ce=0;Ce<N.locationSize;Ce++)m(N.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Ce=0;Ce<N.locationSize;Ce++)A(N.location+Ce,se/N.locationSize,L,me,ee*w,(de+se/N.locationSize*Ce)*w,O)}else{if(X.isInstancedBufferAttribute){for(let k=0;k<N.locationSize;k++)g(N.location+k,X.meshPerAttribute);re.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let k=0;k<N.locationSize;k++)m(N.location+k);i.bindBuffer(i.ARRAY_BUFFER,z);for(let k=0;k<N.locationSize;k++)A(N.location+k,se/N.locationSize,L,me,se*w,se/N.locationSize*k*w,O)}}else if(Pe!==void 0){let me=Pe[ke];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(N.location,me);break;case 3:i.vertexAttrib3fv(N.location,me);break;case 4:i.vertexAttrib4fv(N.location,me);break;default:i.vertexAttrib1fv(N.location,me)}}}}M()}function D(){H();for(let re in n){let ie=n[re];for(let oe in ie){let ve=ie[oe];for(let Fe in ve){let Be=ve[Fe];for(let Pe in Be)h(Be[Pe].object),delete Be[Pe];delete ve[Fe]}}delete n[re]}}function E(re){if(n[re.id]===void 0)return;let ie=n[re.id];for(let oe in ie){let ve=ie[oe];for(let Fe in ve){let Be=ve[Fe];for(let Pe in Be)h(Be[Pe].object),delete Be[Pe];delete ve[Fe]}}delete n[re.id]}function _(re){for(let ie in n){let oe=n[ie];for(let ve in oe){let Fe=oe[ve];if(Fe[re.id]===void 0)continue;let Be=Fe[re.id];for(let Pe in Be)h(Be[Pe].object),delete Be[Pe];delete Fe[re.id]}}}function R(re){for(let ie in n){let oe=n[ie],ve=re.isInstancedMesh===!0?re.id:0,Fe=oe[ve];if(Fe!==void 0){for(let Be in Fe){let Pe=Fe[Be];for(let ke in Pe)h(Pe[ke].object),delete Pe[ke];delete Fe[Be]}delete oe[ve],Object.keys(oe).length===0&&delete n[ie]}}}function H(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:R,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:M}}function Z0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function J0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let R=_===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==ti&&!R&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:D,samples:E}}function $0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,A=M*4,b=g.clippingState||null;l.value=b,b=h(d,u,A,p);for(let D=0;D!==A;++D)b[D]=t[D];g.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,d){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,d!==!0||m===null){let g=p+S*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=p;A!==S;++A,b+=4)o.copy(f[A]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var sf=256,K0=3,Q0=20,Tf=256,wf=16,j0=3,eg=new K,tg=new Bt,Bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=eg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(tg));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,Ll(e))}_fromTexture(e,t){e.mapping===es||e.mapping===_s?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ol(e,!1,!1),n=Math.log2(e)-K0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ng(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function ig(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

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
	`)}function sg(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===vo||p===Mo)if(e.has(u)){let d=e.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let S=new Io(d.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===vo||p===Mo,S=p===es||p===_s;if(d||S){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Bl(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return d&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new Bl(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===vo?u.mapping=es:p===Mo&&(u.mapping=_s),u}function l(u){let p=0,d=6;for(let S=0;S<d;S++)u[S]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let S=r.get(d);S&&(e.remove(S),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(d){let S=d.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function f(d){let S=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let M=S!==null?S.count:m.count-1,A=m.count>=65535?pr:dr,b=new A(Math.ceil(M/3)*6,1),D=b.array;if(S!==null){let _=S.array;g=S.version;for(let R=0,H=0;R<M;R+=3){let P=_[R+0],re=_[R+1],ie=_[R+2];D[H++]=P,D[H++]=re,D[H++]=re,D[H++]=ie,D[H++]=ie,D[H++]=P}}else{g=m.version;for(let _=0,R=0;_<M;_+=3){let H=_+0,P=_+1,re=_+2;D[R++]=H,D[R++]=P,D[R++]=P,D[R++]=re,D[R++]=re,D[R++]=H}}b.version=g;let E=r.get(d);E&&e.remove(E),r.set(d,b)}function u(d){let S=r.get(d);if(S){let m=d.index;m!==null&&S.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let S=s[d].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function lg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let S=0;for(let m=0;m<p;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){let n=new WeakMap,s=new gn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let H=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;p===!0&&(A=1),d===!0&&(A=2),S===!0&&(A=3);let b=a.attributes.position.count*A,D=1;b>e.maxTextureSize&&(D=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*D*4*f),_=new Wr(E,b,D,f);_.type=ti,_.needsUpdate=!0;let R=A*4;for(let P=0;P<f;P++){let re=m[P],ie=g[P],oe=M[P],ve=b*D*4*P;for(let Fe=0;Fe<re.count;Fe++){let Be=Fe*R;p===!0&&(s.fromBufferAttribute(re,Fe),E[ve+Be+0]=s.x,E[ve+Be+1]=s.y,E[ve+Be+2]=s.z,E[ve+Be+3]=0),d===!0&&(s.fromBufferAttribute(ie,Fe),E[ve+Be+4]=s.x,E[ve+Be+5]=s.y,E[ve+Be+6]=s.z,E[ve+Be+7]=0),S===!0&&(s.fromBufferAttribute(oe,Fe),E[ve+Be+8]=s.x,E[ve+Be+9]=s.y,E[ve+Be+10]=s.z,E[ve+Be+11]=oe.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new dt(b,D)},n.set(a,u),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ug(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[yo]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function dg(i,e,t,n,s,r){let o=new hi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(h,f),p=new _o(-1,1,1,-1,0,1),d=null,S=null,m=!1,g,M=null,A=[],b=!1,D=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let R=0;R<A.length;R++){let H=A[R];H.setSize&&H.setSize(E,_)}},this.setEffects=function(E){A=E,b=A.length>0&&A[0].isRenderPass===!0;let _=o.width,R=o.height;A.length>0&&a===null&&(a=new hi(_,R,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new hi(_,R,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&A.some(P=>P.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&c===null&&(c=new Ki(_,R),r===!0&&(c.format=zi,c.type=Fs)),o.dispose(),o.depthTexture=H?c:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let P=0;P<A.length;P++){let re=A[P];re.setSize&&re.setSize(_,R),H&&re.needsDepthTexture===!0&&re.setDepthTexture&&re.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===Bi&&A.length===0)return!1;if(M=_,_!==null){let R=_.width,H=_.height;(o.width!==R||o.height!==H)&&this.setSize(R,H)}return b===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,m=!0;let _=performance.now(),R=(_-D)/1e3;D=_;let H=o,P=a;for(let re=0;re<A.length;re++){let ie=A[re];ie.enabled!==!1&&(ie.render(E,P,H,R),ie.needsSwap!==!1&&(H=P,P=P===a?l:a))}if(d!==E.outputColorSpace||S!==E.toneMapping){d=E.outputColorSpace,S=E.toneMapping,f.defines={},on.getTransfer(d)===fn&&(f.defines.SRGB_TRANSFER="");let re=fg[S];re&&(f.defines[re]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=H.texture,E.setRenderTarget(M),E.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Af=new jn,Ef=new Ki(1,1),Rf=new Kr(1),Cf=new Wr,If=new wa,Pf=new $r,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2fv(this.addr,e),zn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bn(t,e))return;i.uniform3fv(this.addr,e),zn(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4fv(this.addr,e),zn(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),zn(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),zn(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),zn(t,n)}}function Mg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2iv(this.addr,e),zn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;i.uniform3iv(this.addr,e),zn(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4iv(this.addr,e),zn(t,e)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2uiv(this.addr,e),zn(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;i.uniform3uiv(this.addr,e),zn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4uiv(this.addr,e),zn(t,e)}}function Gl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(Ef):r=Af,t.setTexture2D(e||r,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(Rf):r=Pf,t.setTextureCube(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return wg;case 36294:return Ag;case 36295:return Eg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gl(Ef):o=Af;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||If,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gl(Rf):o=Pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Qg(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cf,r[o])}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function e1(i,e,t){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hf(t,c===void 0?new lh(a,i,e):new ch(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new hh(a),hf(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);e1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t1=37297,n1=0;function i1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ff=new Zt;function s1(i){on._getMatrix(ff,on.workingColorSpace,i);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(on.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function df(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i1(i.getShaderSource(e),a)}else return r}function r1(i,e){let t=s1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[yo]:"ACESFilmic",[zc]:"AgX",[kc]:"Neutral",[Bc]:"Custom"};function a1(i,e){let t=o1[e];return t===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new K;function l1(){on.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function h1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(f1,d1)}function d1(i,e){let t=en[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uh(t)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(i){return i.replace(p1,m1)}function m1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g1={[xo]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function _1(i){return g1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[_s]:"ENVMAP_MODE_REFRACTION"};function y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function M1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function S1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=_1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y1(t),f=M1(t),u=c1(t),p=h1(r),d=s.createProgram(),S,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(S=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?en.tonemapping_pars_fragment:"",t.toneMapping!==Bi?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,r1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=uh(o),o=pf(o,t),o=mf(o,t),a=uh(a),a=pf(a,t),a=mf(a,t),o=gf(o),a=gf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+S+o,A=g+m+a,b=uf(s,s.VERTEX_SHADER,M),D=uf(s,s.FRAGMENT_SHADER,A);s.attachShader(d,b),s.attachShader(d,D),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(P){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(d)||"",ie=s.getShaderInfoLog(b)||"",oe=s.getShaderInfoLog(D)||"",ve=re.trim(),Fe=ie.trim(),Be=oe.trim(),Pe=!0,ke=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,D);else{let N=df(s,b,"vertex"),X=df(s,D,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ve+`
`+N+`
`+X)}else ve!==""?Ht("WebGLProgram: Program Info Log:",ve):(Fe===""||Be==="")&&(ke=!1);ke&&(P.diagnostics={runnable:Pe,programLog:ve,vertexShader:{log:Fe,prefix:S},fragmentShader:{log:Be,prefix:m}})}s.deleteShader(b),s.deleteShader(D),_=new Tr(s,d),R=u1(s,d)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(d,t1)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n1++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=D,this}var b1=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function T1(i){return i===xs||i===Ao||i===Eo}function w1(i,e,t,n,s,r){let o=new Xr,a=new fh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,R,H,P,re,ie){let oe=P.fog,ve=re.geometry,Fe=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Be=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Pe=e.get(_.envMap||Fe,Be),ke=u[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let X=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,me=X!==void 0?X.length:0,se=0;ve.morphAttributes.position!==void 0&&(se=1),ve.morphAttributes.normal!==void 0&&(se=2),ve.morphAttributes.color!==void 0&&(se=3);let Oe,z,L,w;if(ke){let Mt=Gi[ke];Oe=Mt.vertexShader,z=Mt.fragmentShader}else{Oe=_.vertexShader,z=_.fragmentShader;let Mt=a.getVertexShaderStage(_),Xt=a.getFragmentShaderStage(_);a.update(_,Mt,Xt),L=Mt.id,w=Xt.id}let O=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),ee=re.isInstancedMesh===!0,de=re.isBatchedMesh===!0,Ce=!!_.map,le=!!_.matcap,De=!!Pe,ne=De&&Pe.isPMREMTexture===!0,ue=!!_.aoMap,Q=!!_.lightMap,Me=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,$e=!!_.displacementMap,U=!!_.emissiveMap,J=!!_.metalnessMap,_e=!!_.roughnessMap,fe=_.anisotropy>0,C=_.clearcoat>0,Ne=_.diffuseRoughness>0,Te=_.dispersion>0,ge=_.retroreflectivity>0,we=_.iridescence>0,nt=_.sheen>0,tt=_.transmission>0,ft=fe&&!!_.anisotropyMap,T=C&&!!_.clearcoatMap,x=C&&!!_.clearcoatNormalMap,te=C&&!!_.clearcoatRoughnessMap,Ze=Ne&&!!_.diffuseRoughnessMap,ze=we&&!!_.iridescenceMap,Le=we&&!!_.iridescenceThicknessMap,Ge=nt&&!!_.sheenColorMap,Re=nt&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,Je=!!_.specularColorMap,rt=!!_.specularIntensityMap,I=tt&&!!_.transmissionMap,ce=tt&&!!_.thicknessMap,Se=!!_.gradientMap,je=!!_.alphaMap,ot=_.alphaTest>0,pt=!!_.alphaHash,Nt=!!_.extensions,ct=Bi;_.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Gt=ne?Pe.isCompressedCubeTexture?Pe.image[0].mipmaps:Pe.mipmaps:null,Ct={shaderID:ke,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:z,defines:_.defines,customVertexShaderID:L,customFragmentShaderID:w,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:de,batchingColor:de&&re._colorsTexture!==null,instancing:ee,instancingColor:ee&&re.instanceColor!==null,instancingMorph:ee&&re.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:le,envMap:De,envMapMode:De&&Pe.mapping,envMapPMREM:ne,envMapMaxLod:ne?Gt.length-1:null,envMapSize:ne?Gt[0].width:null,aoMap:ue,lightMap:Q,bumpMap:Me,normalMap:be,displacementMap:$e,emissiveMap:U,normalMapObjectSpace:be&&_.normalMapType===Lu,normalMapTangentSpace:be&&_.normalMapType===Pl,packedNormalMap:be&&_.normalMapType===Pl&&T1(_.normalMap.format),metalnessMap:J,roughnessMap:_e,anisotropy:fe,anisotropyMap:ft,clearcoat:C,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:te,diffuseRoughness:Ne,diffuseRoughnessMap:Ze,dispersion:Te,retroreflection:ge,iridescence:we,iridescenceMap:ze,iridescenceThicknessMap:Le,sheen:nt,sheenColorMap:Ge,sheenRoughnessMap:Re,specularMap:Ue,specularColorMap:Je,specularIntensityMap:rt,transmission:tt,transmissionMap:I,thicknessMap:ce,gradientMap:Se,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:je,alphaTest:ot,alphaHash:pt,combine:_.combine,mapUv:Ce&&p(_.map.channel),aoMapUv:ue&&p(_.aoMap.channel),lightMapUv:Q&&p(_.lightMap.channel),bumpMapUv:Me&&p(_.bumpMap.channel),normalMapUv:be&&p(_.normalMap.channel),displacementMapUv:$e&&p(_.displacementMap.channel),emissiveMapUv:U&&p(_.emissiveMap.channel),metalnessMapUv:J&&p(_.metalnessMap.channel),roughnessMapUv:_e&&p(_.roughnessMap.channel),anisotropyMapUv:ft&&p(_.anisotropyMap.channel),clearcoatMapUv:T&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ze&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ze&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&p(_.sheenRoughnessMap.channel),specularMapUv:Ue&&p(_.specularMap.channel),specularColorMapUv:Je&&p(_.specularColorMap.channel),specularIntensityMapUv:rt&&p(_.specularIntensityMap.channel),transmissionMapUv:I&&p(_.transmissionMap.channel),thicknessMapUv:ce&&p(_.thicknessMap.channel),alphaMapUv:je&&p(_.alphaMap.channel),vertexTangents:!!ve.attributes.tangent&&(be||fe),vertexNormals:!!ve.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ve.attributes.uv&&(Ce||je),fog:!!oe,useFog:_.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||ve.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:k,skinning:re.isSkinnedMesh===!0,hasPositionAttribute:ve.attributes.position!==void 0,morphTargets:ve.morphAttributes.position!==void 0,morphNormals:ve.morphAttributes.normal!==void 0,morphColors:ve.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:se,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:ie.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&on.getTransfer(_.map.colorSpace)===fn,decodeVideoTextureEmissive:U&&_.emissiveMap.isVideoTexture===!0&&on.getTransfer(_.emissiveMap.colorSpace)===fn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&_.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function S(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)R.push(H),R.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(m(R,_),g(R,_)),R.push(_.customProgramCacheKey),R.join()}function m(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapPMREM),_.push(R.envMapMaxLod),_.push(R.envMapSize),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.diffuseRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbeGrids),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function g(_,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let R=u[_.type],H;if(R){let P=Gi[R];H=Ku.clone(P.uniforms)}else H=_.uniforms;return H}function A(_,R){let H=h.get(R);return H!==void 0?++H.usedTimes:(H=new S1(i,R,_,s),c.push(H),h.set(R,H)),H}function b(_){if(--_.usedTimes===0){let R=c.indexOf(_);c[R]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function D(_){a.remove(_)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:D,programs:c,dispose:E}}function A1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,S,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=d,M.materialVariant=o(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,p,d,S,m,g,M){M.reversedDepth===!0&&(m=-m);let A=a(u,p,d,S,m,g);d.transmission>0?n.push(A):d.transparent===!0?s.push(A):t.push(A)}function c(u,p,d,S,m,g){let M=a(u,p,d,S,m,g);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||E1),n.length>1&&n.sort(p||xf),s.length>1&&s.sort(p||xf)}function f(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function R1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Bt};break;case"SpotLight":t={position:new K,direction:new K,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D1(i){let e=new C1,t=I1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Yt,o=new Yt;function a(c){let h=0,f=0,u=0,p=0,d=0,S=0,m=0,g=0,M=0,A=0,b=0,D=0,E=0,_=0,R=0,H=0;c.sort(L1);for(let re=0,ie=c.length;re<ie;re++){let oe=c[re],ve=oe.color,Fe=oe.intensity,Be=oe.distance,Pe=null;if(oe.shadow&&oe.shadow.map&&(oe.shadow.map.texture.format===xs?Pe=oe.shadow.map.texture:Pe=oe.shadow.map.depthTexture||oe.shadow.map.texture),oe.isAmbientLight)h+=ve.r*Fe,f+=ve.g*Fe,u+=ve.b*Fe;else if(oe.isSunLight){let ke=e.get(oe);if(ke.color.copy(oe.color).multiplyScalar(oe.intensity),oe.castShadow){let N=oe.shadow,X=t.get(oe);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[d]=X,n.sunShadowMap[d]=Pe;let me=N.getViewportCount();for(let se=0;se<me;se++)n.sunShadowMatrix[S+se]=N.getMatrix(se),n.sunShadowCascade[S+se]=N._cascadeData[se];S+=me,d++}n.sun[p]=ke,p++}else if(oe.isDirectionalLight){let ke=e.get(oe);if(ke.color.copy(oe.color).multiplyScalar(oe.intensity),oe.castShadow){let N=oe.shadow,X=t.get(oe);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=Pe,n.directionalShadowMatrix[m]=oe.shadow.matrix,D++}n.directional[m]=ke,m++}else if(oe.isSpotLight){let ke=e.get(oe);ke.position.setFromMatrixPosition(oe.matrixWorld),ke.color.copy(ve).multiplyScalar(Fe),ke.distance=Be,ke.coneCos=Math.cos(oe.angle),ke.penumbraCos=Math.cos(oe.angle*(1-oe.penumbra)),ke.decay=oe.decay,n.spot[M]=ke;let N=oe.shadow;if(oe.map&&(n.spotLightMap[R]=oe.map,R++,N.updateMatrices(oe),oe.castShadow&&H++),n.spotLightMatrix[M]=N.matrix,oe.castShadow){let X=t.get(oe);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=Pe,_++}M++}else if(oe.isRectAreaLight){let ke=e.get(oe);ke.color.copy(ve).multiplyScalar(Fe),ke.halfWidth.set(oe.width*.5,0,0),ke.halfHeight.set(0,oe.height*.5,0),n.rectArea[A]=ke,A++}else if(oe.isPointLight){let ke=e.get(oe);if(ke.color.copy(oe.color).multiplyScalar(oe.intensity),ke.distance=oe.distance,ke.decay=oe.decay,oe.castShadow){let N=oe.shadow,X=t.get(oe);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,X.shadowCameraNear=N.camera.near,X.shadowCameraFar=N.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Pe,n.pointShadowMatrix[g]=oe.shadow.matrix,E++}n.point[g]=ke,g++}else if(oe.isHemisphereLight){let ke=e.get(oe);ke.skyColor.copy(oe.color).multiplyScalar(Fe),ke.groundColor.copy(oe.groundColor).multiplyScalar(Fe),n.hemi[b]=ke,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==A||P.hemiLength!==b||P.numSunShadows!==d||P.numDirectionalShadows!==D||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+R-H,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=H,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=A,P.hemiLength=b,P.numSunShadows=d,P.numDirectionalShadows=D,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=R,n.version=P1++)}function l(c,h){let f=0,u=0,p=0,d=0,S=0,m=0,g=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let b=c[M];if(b.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),u++}else if(b.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let D=n.rectArea[S];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),S++}else if(b.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function vf(i){let e=new D1(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vf(i),e.set(s,[a])):r>=o.length?(a=new vf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,O1=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],B1=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Mf=new Yt,Ro=new K,oh=new K;function z1(i,e,t){let n=new as,s=new dt,r=new dt,o=new gn,a=new Da,l=new Na,c={},h=t.maxTextureSize,f={[ms]:Sn,[Sn]:ms,[Lt]:Lt},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:U1,fragmentShader:F1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new dn;d.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ut(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let g=this.type;this.render=function(E,_,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===cu&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let H=i.getRenderTarget(),P=i.getActiveCubeFace(),re=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(Ds),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let oe=g!==this.type;oe&&_.traverse(function(ve){ve.material&&(Array.isArray(ve.material)?ve.material.forEach(Fe=>Fe.needsUpdate=!0):ve.material.needsUpdate=!0)});for(let ve=0,Fe=E.length;ve<Fe;ve++){let Be=E[ve],Pe=Be.shadow;if(Pe===void 0){Ht("WebGLShadowMap:",Be,"has no shadow.");continue}if(Pe.autoUpdate===!1&&Pe.needsUpdate===!1)continue;s.copy(Pe.mapSize);let ke=Pe.getFrameExtents();s.multiply(ke),r.copy(Pe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ke.x),s.x=r.x*ke.x,Pe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ke.y),s.y=r.y*ke.y,Pe.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(Pe.camera._reversedDepth=N,Pe.map===null||oe===!0){if(Pe.map!==null&&(Pe.map.depthTexture!==null&&(Pe.map.depthTexture.dispose(),Pe.map.depthTexture=null),Pe.map.dispose()),this.type===Sr){if(Be.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Pe.map=new hi(s.x,s.y,{format:xs,type:Ei,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),Pe.map.texture.name=Be.name+".shadowMap",Pe.map.depthTexture=new Ki(s.x,s.y,ti),Pe.map.depthTexture.name=Be.name+".shadowMapDepth",Pe.map.depthTexture.format=Ui,Pe.map.depthTexture.compareFunction=null,Pe.map.depthTexture.minFilter=An,Pe.map.depthTexture.magFilter=An}else Be.isPointLight?(Pe.map=new Io(s.x),Pe.map.depthTexture=new Kr(s.x,Ai)):(Pe.map=new hi(s.x,s.y),Pe.map.depthTexture=new Ki(s.x,s.y,Ai)),Pe.map.depthTexture.name=Be.name+".shadowMap",Pe.map.depthTexture.format=Ui,this.type===xo?(Pe.map.depthTexture.compareFunction=N?$c:Jc,Pe.map.depthTexture.minFilter=Qn,Pe.map.depthTexture.magFilter=Qn):(Pe.map.depthTexture.compareFunction=null,Pe.map.depthTexture.minFilter=An,Pe.map.depthTexture.magFilter=An);Pe.camera.updateProjectionMatrix()}Pe.map.isWebGLCubeRenderTarget!==!0&&(Pe.map.width!==s.x||Pe.map.height!==s.y)&&Pe.map.setSize(s.x,s.y);let X=Pe.map.isWebGLCubeRenderTarget?6:Pe.getViewportCount();Be.isPointLight!==!0&&Pe.updateMatrices(Be,R);let me=(Pe.camera.layers.mask&4294967294)!==0?Pe.camera.layers:R.layers;for(let se=0;se<X;se++){let Oe=Pe.getCamera(se);if(Be.isPointLight){let z=Pe.camera,L=Pe.matrix,w=Be.distance||z.far;w!==z.far&&(z.far=w,z.updateProjectionMatrix()),Ro.setFromMatrixPosition(Be.matrixWorld),z.position.copy(Ro),oh.copy(z.position),oh.add(O1[se]),z.up.copy(B1[se]),z.lookAt(oh),z.updateMatrixWorld(),L.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Mf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Pe._frustum.setFromProjectionMatrix(Mf,z.coordinateSystem,z.reversedDepth)}if(Pe.map.isWebGLCubeRenderTarget)i.setRenderTarget(Pe.map,se),i.clear();else{se===0&&(i.setRenderTarget(Pe.map),i.clear());let z=Pe.getViewport(se);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),ie.viewport(o)}n=Pe.getFrustum(se),b(_,R,Oe,Be,me,this.type)}Pe.isPointLightShadow!==!0&&this.type===Sr&&M(Pe,R),Pe.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,P,re)};function M(E,_){let R=e.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new hi(s.x,s.y,{format:xs,type:Ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,R,u,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,R,p,S,null)}function A(E,_,R,H){let P=null,re=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(re!==void 0)P=re;else if(P=R.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let ie=P.uuid,oe=_.uuid,ve=c[ie];ve===void 0&&(ve={},c[ie]=ve);let Fe=ve[oe];Fe===void 0&&(Fe=P.clone(),ve[oe]=Fe,_.addEventListener("dispose",D)),P=Fe}if(P.visible=_.visible,P.wireframe=_.wireframe,H===Sr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let ie=i.properties.get(P);ie.light=R}return P}function b(E,_,R,H,P,re){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&re===Sr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let ve=e.update(E),Fe=E.material;if(Array.isArray(Fe)){let Be=ve.groups;for(let Pe=0,ke=Be.length;Pe<ke;Pe++){let N=Be[Pe],X=Fe[N.materialIndex];if(X&&X.visible){let me=A(E,X,H,re);E.onBeforeShadow(i,E,_,R,ve,me,N),i.renderBufferDirect(R,null,ve,me,E,N),E.onAfterShadow(i,E,_,R,ve,me,N)}}}else if(Fe.visible){let Be=A(E,Fe,H,re);E.onBeforeShadow(i,E,_,R,ve,Be,null),i.renderBufferDirect(R,null,ve,Be,E,null),E.onAfterShadow(i,E,_,R,ve,Be,null)}}let oe=E.children;for(let ve=0,Fe=oe.length;ve<Fe;ve++)b(oe[ve],_,R,H,P,re)}function D(E){E.target.removeEventListener("dispose",D);for(let R in c){let H=c[R],P=E.target.uuid;P in H&&(H[P].dispose(),delete H[P])}}}function k1(i,e){function t(){let I=!1,ce=new gn,Se=null,je=new gn(0,0,0,0);return{setMask:function(ot){Se!==ot&&!I&&(i.colorMask(ot,ot,ot,ot),Se=ot)},setLocked:function(ot){I=ot},setClear:function(ot,pt,Nt,ct,Gt){Gt===!0&&(ot*=ct,pt*=ct,Nt*=ct),ce.set(ot,pt,Nt,ct),je.equals(ce)===!1&&(i.clearColor(ot,pt,Nt,ct),je.copy(ce))},reset:function(){I=!1,Se=null,je.set(-1,0,0,0)}}}function n(){let I=!1,ce=!1,Se=null,je=null,ot=null;return{setReversed:function(pt){if(ce!==pt){let Nt=e.get("EXT_clip_control");pt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),ce=pt;let ct=ot;ot=null,this.setClear(ct)}},getReversed:function(){return ce},setTest:function(pt){pt?k(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(pt){Se!==pt&&!I&&(i.depthMask(pt),Se=pt)},setFunc:function(pt){if(ce&&(pt=Vu[pt]),je!==pt){switch(pt){case da:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}je=pt}},setLocked:function(pt){I=pt},setClear:function(pt){ot!==pt&&(ot=pt,ce&&(pt=1-pt),i.clearDepth(pt))},reset:function(){I=!1,Se=null,je=null,ot=null,ce=!1}}}function s(){let I=!1,ce=null,Se=null,je=null,ot=null,pt=null,Nt=null,ct=null,Gt=null;return{setTest:function(Ct){I||(Ct?k(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Ct){ce!==Ct&&!I&&(i.stencilMask(Ct),ce=Ct)},setFunc:function(Ct,Mt,Xt){(Se!==Ct||je!==Mt||ot!==Xt)&&(i.stencilFunc(Ct,Mt,Xt),Se=Ct,je=Mt,ot=Xt)},setOp:function(Ct,Mt,Xt){(pt!==Ct||Nt!==Mt||ct!==Xt)&&(i.stencilOp(Ct,Mt,Xt),pt=Ct,Nt=Mt,ct=Xt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){Gt!==Ct&&(i.clearStencil(Ct),Gt=Ct)},reset:function(){I=!1,ce=null,Se=null,je=null,ot=null,pt=null,Nt=null,ct=null,Gt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],S=null,m=!1,g=null,M=null,A=null,b=null,D=null,E=null,_=null,R=new Bt(0,0,0),H=0,P=!1,re=null,ie=null,oe=null,ve=null,Fe=null,Be=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Pe=!1,ke=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(ke=parseFloat(/^WebGL (\d)/.exec(N)[1]),Pe=ke>=1):N.indexOf("OpenGL ES")!==-1&&(ke=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),Pe=ke>=2);let X=null,me={},se=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),z=new gn().fromArray(se),L=new gn().fromArray(Oe);function w(I,ce,Se,je){let ot=new Uint8Array(4),pt=i.createTexture();i.bindTexture(I,pt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Se;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,je,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(ce+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return pt}let O={};O[i.TEXTURE_2D]=w(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=w(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=w(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=w(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(or),be(!1),$e(Cc),k(i.CULL_FACE),Q(Ds);function k(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ee(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function de(I,ce){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ce&&u[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),u[i.DRAW_FRAMEBUFFER]=ce,u[i.READ_FRAMEBUFFER]=ce,!0):u[I]===ce?!1:(i.bindFramebuffer(I,ce),u[I]=ce,!0)}function Ce(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function le(I,ce){let Se=d,je=!1;if(I){Se=p.get(ce),Se===void 0&&(Se=[],p.set(ce,Se));let ot=I.textures;if(Se.length!==ot.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Nt=ot.length;pt<Nt;pt++)Se[pt]=i.COLOR_ATTACHMENT0+pt;Se.length=ot.length,je=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,je=!0);je&&i.drawBuffers(Se)}function De(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let ne={[Ns]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};ne[du]=i.MIN,ne[pu]=i.MAX;let ue={[mu]:i.ZERO,[gu]:i.ONE,[_u]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(I,ce,Se,je,ot,pt,Nt,ct,Gt,Ct){if(I===Ds){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(k(i.BLEND),m=!0),I!==hu){if(I!==g||Ct!==P){if((M!==Ns||D!==Ns)&&(i.blendEquation(i.FUNC_ADD),M=Ns,D=Ns),Ct)switch(I){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}A=null,b=null,E=null,_=null,R.set(0,0,0),H=0,g=I,P=Ct}return}ot=ot||ce,pt=pt||Se,Nt=Nt||je,(ce!==M||ot!==D)&&(i.blendEquationSeparate(ne[ce],ne[ot]),M=ce,D=ot),(Se!==A||je!==b||pt!==E||Nt!==_)&&(i.blendFuncSeparate(ue[Se],ue[je],ue[pt],ue[Nt]),A=Se,b=je,E=pt,_=Nt),(ct.equals(R)===!1||Gt!==H)&&(i.blendColor(ct.r,ct.g,ct.b,Gt),R.copy(ct),H=Gt),g=I,P=!1}function Me(I,ce){I.side===Lt?ee(i.CULL_FACE):k(i.CULL_FACE);let Se=I.side===Sn;ce&&(Se=!Se),be(Se),I.blending===gs&&I.transparent===!1?Q(Ds):Q(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let je=I.stencilWrite;a.setTest(je),je&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),J(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(I){re!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),re=I)}function $e(I){I!==au?(k(i.CULL_FACE),I!==ie&&(I===Cc?i.cullFace(i.BACK):I===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),ie=I}function U(I){I!==oe&&(Pe&&i.lineWidth(I),oe=I)}function J(I,ce,Se){I?(k(i.POLYGON_OFFSET_FILL),(ve!==ce||Fe!==Se)&&(ve=ce,Fe=Se,o.getReversed()&&(ce=-ce,Se=-Se),i.polygonOffset(ce,Se))):ee(i.POLYGON_OFFSET_FILL)}function _e(I){I?k(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function fe(I){I===void 0&&(I=i.TEXTURE0+Be-1),X!==I&&(i.activeTexture(I),X=I)}function C(I,ce,Se){Se===void 0&&(X===null?Se=i.TEXTURE0+Be-1:Se=X);let je=me[Se];je===void 0&&(je={type:void 0,texture:void 0},me[Se]=je),(je.type!==I||je.texture!==ce)&&(X!==Se&&(i.activeTexture(Se),X=Se),i.bindTexture(I,ce||O[I]),je.type=I,je.texture=ce)}function Ne(){let I=me[X];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function we(){try{i.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function nt(){try{i.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function te(){try{i.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ze(){try{i.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function ze(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function Le(I,ce){f[I]!==ce&&(i.pixelStorei(I,ce),f[I]=ce)}function Ge(I){z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),z.copy(I))}function Re(I){L.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),L.copy(I))}function Ue(I,ce){let Se=c.get(ce);Se===void 0&&(Se=new WeakMap,c.set(ce,Se));let je=Se.get(I);je===void 0&&(je=i.getUniformBlockIndex(ce,I.name),i.uniformBlockBinding(ce,je,je),Se.set(I,je))}function Je(I,ce,Se){let ot=c.get(ce).get(I);l[ot]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,Se),l[ot]=Se)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,me={},u={},l={},p=new WeakMap,d=[],S=null,m=!1,g=null,M=null,A=null,b=null,D=null,E=null,_=null,R=new Bt(0,0,0),H=0,P=!1,re=null,ie=null,oe=null,ve=null,Fe=null,z.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:ee,bindFramebuffer:de,getBoundFramebuffer:Ce,drawBuffers:le,useProgram:De,setBlending:Q,setMaterial:Me,setFlipSided:be,setCullFace:$e,setLineWidth:U,setPolygonOffset:J,setScissorTest:_e,activeTexture:fe,bindTexture:C,unbindTexture:Ne,compressedTexImage2D:Te,compressedTexImage3D:ge,texImage2D:te,texImage3D:Ze,pixelStorei:Le,getParameter:ze,updateUBOMapping:Ue,uniformBlockBinding:Je,texStorage2D:T,texStorage3D:x,texSubImage2D:we,texSubImage3D:nt,compressedTexSubImage2D:tt,compressedTexSubImage3D:ft,scissor:Ge,viewport:Re,reset:rt}}function G1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,S=new FinalizationRegistry(T=>d.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return m?new OffscreenCanvas(T,x):Vr("canvas")}function M(T,x,te){let Ze=1,ze=ft(T);if((ze.width>te||ze.height>te)&&(Ze=te/Math.max(ze.width,ze.height)),Ze<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Le=Math.floor(Ze*ze.width),Ge=Math.floor(Ze*ze.height);u===void 0&&(u=g(Le,Ge));let Re=x?g(Le,Ge):u;return Re.width=Le,Re.height=Ge,Re.getContext("2d").drawImage(T,0,0,Le,Ge),Ht("WebGLRenderer: Texture has been resized from ("+ze.width+"x"+ze.height+") to ("+Le+"x"+Ge+")."),Re}else return"data"in T&&Ht("WebGLRenderer: Image in DataTexture is too big ("+ze.width+"x"+ze.height+")."),T;return T}function A(T){return T.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function D(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,te,Ze,ze,Le=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Ge;Ze&&(Ge=e.get("EXT_texture_norm16"),Ge||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Re=x;if(x===i.RED&&(te===i.FLOAT&&(Re=i.R32F),te===i.HALF_FLOAT&&(Re=i.R16F),te===i.UNSIGNED_BYTE&&(Re=i.R8),te===i.UNSIGNED_SHORT&&Ge&&(Re=Ge.R16_EXT),te===i.SHORT&&Ge&&(Re=Ge.R16_SNORM_EXT)),x===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(Re=i.R8UI),te===i.UNSIGNED_SHORT&&(Re=i.R16UI),te===i.UNSIGNED_INT&&(Re=i.R32UI),te===i.BYTE&&(Re=i.R8I),te===i.SHORT&&(Re=i.R16I),te===i.INT&&(Re=i.R32I)),x===i.RG&&(te===i.FLOAT&&(Re=i.RG32F),te===i.HALF_FLOAT&&(Re=i.RG16F),te===i.UNSIGNED_BYTE&&(Re=i.RG8),te===i.UNSIGNED_SHORT&&Ge&&(Re=Ge.RG16_EXT),te===i.SHORT&&Ge&&(Re=Ge.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(Re=i.RG8UI),te===i.UNSIGNED_SHORT&&(Re=i.RG16UI),te===i.UNSIGNED_INT&&(Re=i.RG32UI),te===i.BYTE&&(Re=i.RG8I),te===i.SHORT&&(Re=i.RG16I),te===i.INT&&(Re=i.RG32I)),x===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(Re=i.RGB8UI),te===i.UNSIGNED_SHORT&&(Re=i.RGB16UI),te===i.UNSIGNED_INT&&(Re=i.RGB32UI),te===i.BYTE&&(Re=i.RGB8I),te===i.SHORT&&(Re=i.RGB16I),te===i.INT&&(Re=i.RGB32I)),x===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(Re=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(Re=i.RGBA16UI),te===i.UNSIGNED_INT&&(Re=i.RGBA32UI),te===i.BYTE&&(Re=i.RGBA8I),te===i.SHORT&&(Re=i.RGBA16I),te===i.INT&&(Re=i.RGBA32I)),x===i.RGB&&(te===i.UNSIGNED_SHORT&&Ge&&(Re=Ge.RGB16_EXT),te===i.SHORT&&Ge&&(Re=Ge.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(Re=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(Re=i.R11F_G11F_B10F)),x===i.RGBA){let Ue=Le?Gr:on.getTransfer(ze);te===i.FLOAT&&(Re=i.RGBA32F),te===i.HALF_FLOAT&&(Re=i.RGBA16F),te===i.UNSIGNED_BYTE&&(Re=Ue===fn?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Ge&&(Re=Ge.RGBA16_EXT),te===i.SHORT&&Ge&&(Re=Ge.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(Re=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(Re=i.RGB5_A1)}return(Re===i.R16F||Re===i.R32F||Re===i.RG16F||Re===i.RG32F||Re===i.RGBA16F||Re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Re}function _(T,x){let te;return T?x===null||x===Ai||x===Fs?te=i.DEPTH24_STENCIL8:x===ti?te=i.DEPTH32F_STENCIL8:x===br&&(te=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ai||x===Fs?te=i.DEPTH_COMPONENT24:x===ti?te=i.DEPTH_COMPONENT32F:x===br&&(te=i.DEPTH_COMPONENT16),te}function R(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==Qn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function H(T){let x=new WeakRef(T);n.get(T).__ref=x,d.add(x),S.register(T,x,x)}function P(T){let x=n.get(T).__ref;x!==void 0&&(d.delete(x),S.unregister(x))}function re(T){oe(T.target)}function ie(T){ve(T.target)}function oe(T){T.removeEventListener("dispose",re),P(T),Be(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function ve(T){T.removeEventListener("dispose",ie),P(T),ke(T)}function Fe(){for(let T of d){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?ve(x):oe(x))}d.clear(),f.clear()}function Be(T){let x=n.get(T);if(x.__webglInit===void 0)return;let te=T.source,Ze=p.get(te);if(Ze){let ze=Ze[x.__cacheKey];ze.usedTimes--,ze.usedTimes===0&&Pe(T),Object.keys(Ze).length===0&&p.delete(te)}n.remove(T)}function Pe(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let te=T.source,Ze=p.get(te);delete Ze[x.__cacheKey],o.memory.textures--}function ke(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let te=T.depthTexture;if(te&&te.renderTarget===T&&oe(te),T.isWebGLCubeRenderTarget)for(let ze=0;ze<6;ze++){if(Array.isArray(x.__webglFramebuffer[ze]))for(let Le=0;Le<x.__webglFramebuffer[ze].length;Le++)i.deleteFramebuffer(x.__webglFramebuffer[ze][Le]);else i.deleteFramebuffer(x.__webglFramebuffer[ze]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ze])}else{if(Array.isArray(x.__webglFramebuffer))for(let ze=0;ze<x.__webglFramebuffer.length;ze++)i.deleteFramebuffer(x.__webglFramebuffer[ze]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ze=0;ze<x.__webglColorRenderbuffer.length;ze++)x.__webglColorRenderbuffer[ze]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ze]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Ze=T.textures;for(let ze=0,Le=Ze.length;ze<Le;ze++){let Ge=n.get(Ze[ze]);Ge.__webglTexture&&(i.deleteTexture(Ge.__webglTexture),o.memory.textures--),n.remove(Ze[ze])}n.remove(T)}let N=0;function X(){N=0}function me(){return N}function se(T){N=T}function Oe(){let T=N;return T>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,T}function z(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function L(T,x){let te=n.get(T);if(T.isVideoTexture&&nt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&te.__version!==T.version){let Ze=T.image;if(Ze===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Ze.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(te,T,x);return}}else T.isExternalTexture&&(te.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+x)}function w(T,x){let te=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&te.__version!==T.version){Q(te,T,x);return}else T.isExternalTexture&&(te.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+x)}function O(T,x){let te=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&te.__version!==T.version){Q(te,T,x);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+x)}function k(T,x){let te=n.get(T);if(T.version>0&&te.__version!==T.version){Me(te,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+x)}let ee={[Pn]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},de={[An]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[Iu]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},Ce={[Nu]:i.NEVER,[Kc]:i.ALWAYS,[Uu]:i.LESS,[Jc]:i.LEQUAL,[Fu]:i.EQUAL,[$c]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function le(T,x){let te=x.magFilter,Ze=x.minFilter;if(x.type===ti&&x.format!==Ui&&x.format!==zi&&e.has("OES_texture_float_linear")===!1&&((te!==An||Ze!==An&&Ze!==Ya)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=An,Ze=Ze!==An&&Ze!==Qn&&x.mipmaps.length>0?Ya:An),i.texParameteri(T,i.TEXTURE_WRAP_S,ee[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ee[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ee[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[te]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[Ze]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===An||x.minFilter!==Vc&&x.minFilter!==Us||x.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let ze=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,ze.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function De(T,x){let te=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",re),H(x));let Ze=x.source,ze=p.get(Ze);ze===void 0&&(ze={},p.set(Ze,ze));let Le=z(x);if(Le!==T.__cacheKey){ze[Le]===void 0&&(ze[Le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ze[Le].usedTimes++;let Ge=ze[T.__cacheKey];Ge!==void 0&&(ze[T.__cacheKey].usedTimes--,Ge.usedTimes===0&&Pe(x)),T.__cacheKey=Le,T.__webglTexture=ze[Le].texture}return te}function ne(T,x,te){return Math.floor(Math.floor(T/te)/x)}function ue(T,x,te,Ze){let Le=T.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,te,Ze,x.data);else{Le.sort((rt,I)=>rt.start-I.start);let Ge=0;for(let rt=1;rt<Le.length;rt++){let I=Le[Ge],ce=Le[rt],Se=I.start+I.count,je=ne(ce.start,x.width,4),ot=ne(I.start,x.width,4);ce.start<=Se+1&&je===ot&&ne(ce.start+ce.count-1,x.width,4)===je?I.count=Math.max(I.count,ce.start+ce.count-I.start):(++Ge,Le[Ge]=ce)}Le.length=Ge+1;let Re=t.getParameter(i.UNPACK_ROW_LENGTH),Ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Je=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let rt=0,I=Le.length;rt<I;rt++){let ce=Le[rt],Se=Math.floor(ce.start/4),je=Math.ceil(ce.count/4),ot=Se%x.width,pt=Math.floor(Se/x.width),Nt=je,ct=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),t.pixelStorei(i.UNPACK_SKIP_ROWS,pt),t.texSubImage2D(i.TEXTURE_2D,0,ot,pt,Nt,ct,te,Ze,x.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je)}}function Q(T,x,te){let Ze=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Ze=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Ze=i.TEXTURE_3D);let ze=De(T,x),Le=x.source;t.bindTexture(Ze,T.__webglTexture,i.TEXTURE0+te);let Ge=n.get(Le);if(Le.version!==Ge.__version||ze===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ct=on.getPrimaries(on.workingColorSpace),Gt=x.colorSpace===Ci?null:on.getPrimaries(x.colorSpace),Ct=x.colorSpace===Ci||ct===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Ue=M(x.image,!1,s.maxTextureSize);Ue=tt(x,Ue);let Je=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),I=E(x.internalFormat,Je,rt,x.normalized,x.colorSpace,x.isVideoTexture);le(Ze,x);let ce,Se=x.mipmaps,je=x.isVideoTexture!==!0,ot=Ge.__version===void 0||ze===!0,pt=Le.dataReady,Nt=R(x,Ue);if(x.isDepthTexture)I=_(x.format===zi,x.type),ot&&(je?t.texStorage2D(i.TEXTURE_2D,1,I,Ue.width,Ue.height):t.texImage2D(i.TEXTURE_2D,0,I,Ue.width,Ue.height,0,Je,rt,null));else if(x.isDataTexture)if(Se.length>0){je&&ot&&t.texStorage2D(i.TEXTURE_2D,Nt,I,Se[0].width,Se[0].height);for(let ct=0,Gt=Se.length;ct<Gt;ct++)ce=Se[ct],je?pt&&t.texSubImage2D(i.TEXTURE_2D,ct,0,0,ce.width,ce.height,Je,rt,ce.data):t.texImage2D(i.TEXTURE_2D,ct,I,ce.width,ce.height,0,Je,rt,ce.data);x.generateMipmaps=!1}else je?(ot&&t.texStorage2D(i.TEXTURE_2D,Nt,I,Ue.width,Ue.height),pt&&ue(x,Ue,Je,rt)):t.texImage2D(i.TEXTURE_2D,0,I,Ue.width,Ue.height,0,Je,rt,Ue.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){je&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,I,Se[0].width,Se[0].height,Ue.depth);for(let ct=0,Gt=Se.length;ct<Gt;ct++)if(ce=Se[ct],x.format!==Ri)if(Je!==null)if(je){if(pt)if(x.layerUpdates.size>0){let Ct=sh(ce.width,ce.height,x.format,x.type);for(let Mt of x.layerUpdates){let Xt=ce.data.subarray(Mt*Ct/ce.data.BYTES_PER_ELEMENT,(Mt+1)*Ct/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Mt,ce.width,ce.height,1,Je,Xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,ce.width,ce.height,Ue.depth,Je,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,I,ce.width,ce.height,Ue.depth,0,ce.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,ce.width,ce.height,Ue.depth,Je,rt,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ct,I,ce.width,ce.height,Ue.depth,0,Je,rt,ce.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{je&&ot&&t.texStorage2D(i.TEXTURE_2D,Nt,I,Se[0].width,Se[0].height);for(let ct=0,Gt=Se.length;ct<Gt;ct++)ce=Se[ct],x.format!==Ri?Je!==null?je?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,ce.width,ce.height,Je,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ct,I,ce.width,ce.height,0,ce.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?pt&&t.texSubImage2D(i.TEXTURE_2D,ct,0,0,ce.width,ce.height,Je,rt,ce.data):t.texImage2D(i.TEXTURE_2D,ct,I,ce.width,ce.height,0,Je,rt,ce.data)}else if(x.isDataArrayTexture)if(je){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,I,Ue.width,Ue.height,Ue.depth),pt)if(x.layerUpdates.size>0){let ct=sh(Ue.width,Ue.height,x.format,x.type);for(let Gt of x.layerUpdates){let Ct=Ue.data.subarray(Gt*ct/Ue.data.BYTES_PER_ELEMENT,(Gt+1)*ct/Ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,Ue.width,Ue.height,1,Je,rt,Ct)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ue.width,Ue.height,Ue.depth,Je,rt,Ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Ue.width,Ue.height,Ue.depth,0,Je,rt,Ue.data);else if(x.isData3DTexture)je?(ot&&t.texStorage3D(i.TEXTURE_3D,Nt,I,Ue.width,Ue.height,Ue.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ue.width,Ue.height,Ue.depth,Je,rt,Ue.data)):t.texImage3D(i.TEXTURE_3D,0,I,Ue.width,Ue.height,Ue.depth,0,Je,rt,Ue.data);else if(x.isFramebufferTexture){if(ot)if(je)t.texStorage2D(i.TEXTURE_2D,Nt,I,Ue.width,Ue.height);else{let ct=Ue.width,Gt=Ue.height;for(let Ct=0;Ct<Nt;Ct++)t.texImage2D(i.TEXTURE_2D,Ct,I,ct,Gt,0,Je,rt,null),ct>>=1,Gt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),Ue.hasAttribute("drawable")||Ue.setAttribute("drawable",""),Ue.parentNode!==ct){ct.appendChild(Ue),f.add(x),ct.onpaint=Xt=>{let Mn=Xt.changedElements;for(let Wn of f)Mn.includes(Wn.image)&&(Wn.needsUpdate=!0)},ct.requestPaint();return}let Gt;try{Gt=ct.getElementImageDefaultSize(Ue)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;ct.requestPaint();return}let Ct=Math.ceil(Gt.width),Mt=Math.ceil(Gt.height);if(Ct===0||Mt===0)return;(ot||T.__width!==Ct||T.__height!==Mt)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ct,T.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ue,{width:Ct,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(je&&ot){let ct=ft(Se[0]);t.texStorage2D(i.TEXTURE_2D,Nt,I,ct.width,ct.height)}for(let ct=0,Gt=Se.length;ct<Gt;ct++)ce=Se[ct],je?pt&&t.texSubImage2D(i.TEXTURE_2D,ct,0,0,Je,rt,ce):t.texImage2D(i.TEXTURE_2D,ct,I,Je,rt,ce);x.generateMipmaps=!1}else if(je){if(ot){let ct=ft(Ue);t.texStorage2D(i.TEXTURE_2D,Nt,I,ct.width,ct.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Je,rt,Ue)}else t.texImage2D(i.TEXTURE_2D,0,I,Je,rt,Ue);A(x)&&x.mipmapsAutoUpdate===!0&&b(Ze),Ge.__version=Le.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Me(T,x,te){if(x.image.length!==6)return;let Ze=De(T,x),ze=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+te);let Le=n.get(ze);if(ze.version!==Le.__version||Ze===!0){t.activeTexture(i.TEXTURE0+te);let Ge=on.getPrimaries(on.workingColorSpace),Re=x.colorSpace===Ci?null:on.getPrimaries(x.colorSpace),Ue=x.colorSpace===Ci||Ge===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Je=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Mt=0;Mt<6;Mt++)!Je&&!rt?I[Mt]=M(x.image[Mt],!0,s.maxCubemapSize):I[Mt]=rt?x.image[Mt].image:x.image[Mt],I[Mt]=tt(x,I[Mt]);let ce=I[0],Se=r.convert(x.format,x.colorSpace),je=r.convert(x.type),ot=E(x.internalFormat,Se,je,x.normalized,x.colorSpace),pt=x.isVideoTexture!==!0,Nt=Le.__version===void 0||Ze===!0,ct=ze.dataReady,Gt=R(x,ce);le(i.TEXTURE_CUBE_MAP,x);let Ct;if(x.isDepthTexture){if(ot=_(x.format===zi,x.type),Nt)if(pt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,ce.width,ce.height);else for(let Mt=0;Mt<6;Mt++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ot,ce.width,ce.height,0,Se,je,null)}else if(Je){pt&&Nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ot,ce.width,ce.height);for(let Mt=0;Mt<6;Mt++){Ct=I[Mt].mipmaps;for(let Xt=0;Xt<Ct.length;Xt++){let Mn=Ct[Xt];x.format!==Ri?Se!==null?pt?ct&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,Mn.width,Mn.height,Se,Mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,ot,Mn.width,Mn.height,0,Mn.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?ct&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,Mn.width,Mn.height,Se,je,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,ot,Mn.width,Mn.height,0,Se,je,Mn.data)}}}else{if(Ct=x.mipmaps,pt&&Nt){Ct.length>0&&Gt++;let Mt=ft(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ot,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(rt){pt?ct&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,I[Mt].width,I[Mt].height,Se,je,I[Mt].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ot,I[Mt].width,I[Mt].height,0,Se,je,I[Mt].data);for(let Xt=0;Xt<Ct.length;Xt++){let Wn=Ct[Xt].image[Mt].image;pt?ct&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,Wn.width,Wn.height,Se,je,Wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,ot,Wn.width,Wn.height,0,Se,je,Wn.data)}}else{pt?ct&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Se,je,I[Mt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ot,Se,je,I[Mt]);for(let Xt=0;Xt<Ct.length;Xt++){let Mn=Ct[Xt];pt?ct&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,Se,je,Mn.image[Mt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,ot,Se,je,Mn.image[Mt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Le.__version=ze.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function be(T,x,te,Ze,ze,Le){let Ge=r.convert(te.format,te.colorSpace),Re=r.convert(te.type),Ue=E(te.internalFormat,Ge,Re,te.normalized,te.colorSpace),Je=n.get(x),rt=n.get(te);if(rt.__renderTarget=x,!Je.__hasExternalTextures){let I=Math.max(1,x.width>>Le),ce=Math.max(1,x.height>>Le);ze===i.TEXTURE_3D||ze===i.TEXTURE_2D_ARRAY?t.texImage3D(ze,Le,Ue,I,ce,x.depth,0,Ge,Re,null):t.texImage2D(ze,Le,Ue,I,ce,0,Ge,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),we(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ze,ze,rt.__webglTexture,0,ge(x)):(ze===i.TEXTURE_2D||ze>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ze<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ze,ze,rt.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(T,x,te){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let Ze=x.depthTexture,ze=Ze&&Ze.isDepthTexture?Ze.type:null,Le=_(x.stencilBuffer,ze),Ge=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(x),Le,x.width,x.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(x),Le,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Le,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,T)}else{let Ze=x.textures;for(let ze=0;ze<Ze.length;ze++){let Le=Ze[ze],Ge=r.convert(Le.format,Le.colorSpace),Re=r.convert(Le.type),Ue=E(Le.internalFormat,Ge,Re,Le.normalized,Le.colorSpace);we(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(x),Ue,x.width,x.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(x),Ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(T,x,te){let Ze=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ze=n.get(x.depthTexture);ze.__renderTarget=x;let Le=Ze?x.depthTexture.image[0]:x.depthTexture.image;(!ze.__webglTexture||Le.width!==x.width||Le.height!==x.height)&&(Le.width=x.width,Le.height=x.height,x.depthTexture.needsUpdate=!0),Ze?k(x.depthTexture,0):L(x.depthTexture,0);let Ge=ze.__webglTexture,Re=ge(x),Ue=Ze?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Je=x.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ui)we(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Je,Ue,Ge,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,Je,Ue,Ge,0);else if(x.depthTexture.format===zi)we(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Je,Ue,Ge,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,Je,Ue,Ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(T){let x=n.get(T),te=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let Ze=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Ze){let ze=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Ze.removeEventListener("dispose",ze)};Ze.addEventListener("dispose",ze),x.__depthDisposeCallback=ze}x.__boundDepthTexture=Ze}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(te)for(let Ze=0;Ze<6;Ze++)U(x.__webglFramebuffer[Ze],T,Ze);else T.texture.mipmaps.length>0?U(x.__webglFramebuffer[0],T,0):U(x.__webglFramebuffer,T,0);else if(te){x.__webglDepthbuffer=[];for(let Ze=0;Ze<6;Ze++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Ze]),x.__webglDepthbuffer[Ze]===void 0)x.__webglDepthbuffer[Ze]=i.createRenderbuffer(),$e(x.__webglDepthbuffer[Ze],T,!1);else{let ze=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=x.__webglDepthbuffer[Ze];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,Le)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),$e(x.__webglDepthbuffer,T,!1);else{let ze=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(T,x,te){let Ze=n.get(T);x!==void 0&&be(Ze.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&J(T)}function fe(T){let x=T.texture,te=n.get(T),Ze=n.get(x);T.addEventListener("dispose",ie),H(T);let ze=T.textures,Le=T.isWebGLCubeRenderTarget===!0,Ge=ze.length>1;if(Ge||(Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture()),Ze.__version=x.version,o.memory.textures++),Le){te.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(x.mipmaps.length>0){te.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<x.mipmaps.length;Ue++)te.__webglFramebuffer[Re][Ue]=i.createFramebuffer()}else te.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(x.mipmaps.length>0){te.__webglFramebuffer=[];for(let Re=0;Re<x.mipmaps.length;Re++)te.__webglFramebuffer[Re]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Re=0,Ue=ze.length;Re<Ue;Re++){let Je=n.get(ze[Re]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&we(T)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Re=0;Re<ze.length;Re++){let Ue=ze[Re];te.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Re]);let Je=r.convert(Ue.format,Ue.colorSpace),rt=r.convert(Ue.type),I=E(Ue.internalFormat,Je,rt,Ue.normalized,Ue.colorSpace,T.isXRRenderTarget===!0),ce=ge(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,te.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(te.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,Ze.__webglTexture),le(i.TEXTURE_CUBE_MAP,x);for(let Re=0;Re<6;Re++)if(x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)be(te.__webglFramebuffer[Re][Ue],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else be(te.__webglFramebuffer[Re],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Ge){for(let Re=0,Ue=ze.length;Re<Ue;Re++){let Je=ze[Re],rt=n.get(Je),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,rt.__webglTexture),le(I,Je),be(te.__webglFramebuffer,T,Je,i.COLOR_ATTACHMENT0+Re,I,0),A(Je)&&b(I)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Re=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,Ze.__webglTexture),le(Re,x),x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)be(te.__webglFramebuffer[Ue],T,x,i.COLOR_ATTACHMENT0,Re,Ue);else be(te.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Re,0);A(x)?b(Re):x.mipmaps.length>0&&i.texParameteri(Re,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&J(T)}function C(T){let x=T.textures;for(let te=0,Ze=x.length;te<Ze;te++){let ze=x[te];if(A(ze)&&ze.mipmapsAutoUpdate===!0){let Le=D(T),Ge=n.get(ze).__webglTexture;t.bindTexture(Le,Ge),b(Le),t.unbindTexture()}}}let Ne=[];function Te(T){if(T.samples>0){if(we(T)===!1){let x=T.textures,te=T.width,Ze=T.height,ze=i.COLOR_BUFFER_BIT,Le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(T),Re=x.length>1;if(Re)for(let Je=0;Je<x.length;Je++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Je=0;Je<x.length;Je++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ze|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ze|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Je]);let rt=n.get(x[Je]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,te,Ze,0,0,te,Ze,ze,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+Je),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ne.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Je=0;Je<x.length;Je++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Je]);let rt=n.get(x[Je]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ge(T){return Math.min(s.maxSamples,T.samples)}function we(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function nt(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function tt(T,x){let te=T.colorSpace,Ze=T.format,ze=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||te!==kr&&te!==Ci&&(on.getTransfer(te)===fn?(Ze!==Ri||ze!==si)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",te)),x}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=X,this.getTextureUnits=me,this.setTextureUnits=se,this.setTexture2D=L,this.setTexture2DArray=w,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=_e,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=be,this.useMultisampledRTT=we,this.dispose=Fe}function V1(i,e){function t(n,s=Ci){let r,o=on.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Ri)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===So||n===bo||n===To||n===wo)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===Ao||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Al||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Eo||n===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:H1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,S=typeof XRWebGLBinding<"u",m=new ph,g={},M=t.getContextAttributes(),A=null,b=null,D=[],E=[],_=new dt,R=null,H=null,P=new Kn;P.viewport=new gn;let re=new Kn;re.viewport=new gn;let ie=[P,re],oe=new qa,ve=null,Fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let L=D[z];return L===void 0&&(L=new hr,D[z]=L),L.getTargetRaySpace()},this.getControllerGrip=function(z){let L=D[z];return L===void 0&&(L=new hr,D[z]=L),L.getGripSpace()},this.getHand=function(z){let L=D[z];return L===void 0&&(L=new hr,D[z]=L),L.getHandSpace()};function Be(z){let L=E.indexOf(z.inputSource);if(L===-1)return;let w=D[L];w!==void 0&&(w.update(z.inputSource,z.frame,c||o),w.dispatchEvent({type:z.type,data:z.inputSource}))}function Pe(){s.removeEventListener("select",Be),s.removeEventListener("selectstart",Be),s.removeEventListener("selectend",Be),s.removeEventListener("squeeze",Be),s.removeEventListener("squeezestart",Be),s.removeEventListener("squeezeend",Be),s.removeEventListener("end",Pe),s.removeEventListener("inputsourceschange",ke);for(let z=0;z<D.length;z++){let L=E[z];L!==null&&(E[z]=null,D[z].disconnect(L))}ve=null,Fe=null,m.reset();for(let z in g)delete g[z];if(e.setRenderTarget(A),p=null,u=null,f=null,s=null,b=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(_.width,_.height,!1),H!==null){let z=H.camera;z.fov=H.fov,z.zoom=H.zoom,z.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Be),s.addEventListener("selectstart",Be),s.addEventListener("selectend",Be),s.addEventListener("squeeze",Be),s.addEventListener("squeezestart",Be),s.addEventListener("squeezeend",Be),s.addEventListener("end",Pe),s.addEventListener("inputsourceschange",ke),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let w=null,O=null,k=null;M.depth&&(k=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,w=M.stencil?zi:Ui,O=M.stencil?Fs:Ai);let ee={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new hi(u.textureWidth,u.textureHeight,{format:Ri,type:si,depthTexture:new Ki(u.textureWidth,u.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let w={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,w),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new hi(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ke(z){for(let L=0;L<z.removed.length;L++){let w=z.removed[L],O=E.indexOf(w);O>=0&&(E[O]=null,D[O].disconnect(w))}for(let L=0;L<z.added.length;L++){let w=z.added[L],O=E.indexOf(w);if(O===-1){for(let ee=0;ee<D.length;ee++)if(ee>=E.length){E.push(w),O=ee;break}else if(E[ee]===null){E[ee]=w,O=ee;break}if(O===-1)break}let k=D[O];k&&k.connect(w)}}function N(z,L){L===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(L.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let L=z.near,w=z.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(w=m.depthFar)),oe.near=re.near=P.near=L,oe.far=re.far=P.far=w,(ve!==oe.near||Fe!==oe.far)&&(s.updateRenderState({depthNear:oe.near,depthFar:oe.far}),ve=oe.near,Fe=oe.far),oe.layers.mask=z.layers.mask|6,P.layers.mask=oe.layers.mask&-5,re.layers.mask=oe.layers.mask&-3;let O=z.parent,k=oe.cameras;N(oe,O);for(let ee=0;ee<k.length;ee++)N(k[ee],O);oe.projectionMatrix.copy(P.projectionMatrix),oe.projectionMatrixInverse.copy(P.projectionMatrixInverse),H===null&&z.isPerspectiveCamera&&(H={camera:z,fov:z.fov,zoom:z.zoom}),X(z,oe,O)};function X(z,L,w){w===null?z.matrix.copy(L.matrixWorld):(z.matrix.copy(w.matrixWorld),z.matrix.invert(),z.matrix.multiply(L.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Sa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return oe},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(oe)},this.getCameraTexture=function(z){return g[z]};let me=null;function se(z,L){if(h=L.getViewerPose(c||o),d=L,h!==null){let w=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let O=!1;w.length!==oe.cameras.length&&(oe.cameras.length=0,O=!0);for(let Ce=0;Ce<w.length;Ce++){let le=w[Ce],De=null;if(p!==null)De=p.getViewport(le);else{let ue=f.getViewSubImage(u,le);De=ue.viewport,Ce===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let ne=ie[Ce];ne===void 0&&(ne=new Kn,ne.layers.enable(Ce),ne.viewport=new gn,ie[Ce]=ne),ne.matrix.fromArray(le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(De.x,De.y,De.width,De.height),Ce===0&&(oe.matrix.copy(ne.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale)),O===!0&&oe.cameras.push(ne)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let Ce=f.getDepthInformation(w[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(k&&k.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<w.length;Ce++){let le=w[Ce].camera;if(le){let De=g[le];De||(De=new Qr,g[le]=De);let ne=f.getCameraImage(le);De.sourceTexture=ne}}}}for(let w=0;w<D.length;w++){let O=E[w],k=D[w];O!==null&&k!==void 0&&k.update(O,L,c||o)}me&&me(z,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),d=null}let Oe=new Sf;Oe.setAnimationLoop(se),this.setAnimationLoop=function(z){me=z},this.dispose=function(){}}},X1=new Yt,Lf=new Zt;Lf.set(-1,0,0,0,1,0,0,0,1);function q1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,th(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),S(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),A=M.envMap,b=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function S(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y1(i,e,t,n){let s={},r={};function o(M,A){let b=A.program;n.uniformBlockBinding(M,b,s[M.id])}function a(M,A){let b=s[M.id];b===void 0&&(d(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",m));let D=A.program;n.updateUBOMapping(M,D);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let A=i.createBuffer(),b=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,D),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],b=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,_=b.length;E<_;E++){let R=b[E];if(Array.isArray(R))for(let H=0,P=R.length;H<P;H++)h(R[H],E,H,D);else h(R,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,b,D){if(u(M,A,b,D)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let R=0;for(let H=0;H<_.length;H++){let P=_[H],re=S(P,!0);f(P,M.__data,R),R+=re.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function f(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function u(M,A,b,D){let E=M.value,_=A+"_"+b;if(Array.isArray(E)){D[_]===void 0&&(D[_]=[]);let R=D[_],H=!1;for(let P=0;P<E.length;P++)p(E[P],R,P)===!0&&(H=!0);return H}return p(E,D,_)}function p(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{let D=A[b];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(D.equals(M)===!1)return D.copy(M),!0}}return!1}function d(M){let A=M.uniforms,b=0,D=16;for(let _=0,R=A.length;_<R;_++){let H=Array.isArray(A[_])?A[_]:[A[_]];for(let P=0,re=H.length;P<re;P++){let ie=H[P],oe=Array.isArray(ie.value)?ie.value:[ie.value],ve=Array.isArray(A[_])||Array.isArray(ie.value),Fe=b;for(let Pe=0,ke=oe.length;Pe<ke;Pe++){let N=oe[Pe],X=S(N,ve),me=b%D,se=me%X.boundary,Oe=me+se;b+=se,Oe!==0&&D-Oe<X.storage&&(b+=D-Oe),Pe===0&&(Fe=b),b+=X.storage}let Be=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new Be((b-Fe)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=Fe}}let E=b%D;return E>0&&(b+=D-E),M.__size=b,M.__cache={},this}function S(M,A){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function J1(){return ki===null&&(ki=new Jr(Z1,16,16,xs,Ei),ki.name="DFG_LUT",ki.minFilter=Qn,ki.magFilter=Qn,ki.wrapS=Li,ki.wrapT=Li,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var zl=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=si}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let S=p,m=new Set([el,ja,Qa]),g=new Set([si,Ai,br,Fs,Ja,$a]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,_=[],R=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,re=!1,ie=null,oe=null,ve=null,Fe=null;this._outputColorSpace=Vn;let Be=0,Pe=0,ke=null,N=-1,X=null,me=new gn,se=new gn,Oe=null,z=new Bt(0),L=0,w=t.width,O=t.height,k=1,ee=null,de=null,Ce=new gn(0,0,w,O),le=new gn(0,0,w,O),De=!1,ne=new as,ue=new Aa,Q=!1,Me=!1,be=new Yt,$e=new K,U=new gn,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function fe(){return ke===null?k:1}let C=n;function Ne(v,q){return t.getContext(v,q)}let Te,ge,we,nt,tt,ft,T,x,te,Ze,ze,Le,Ge,Re,Ue,Je,rt,I,ce,Se,je,ot,pt;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Gt,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",Mt,!1),C===null){let q="webgl2";if(C=Ne(q,v),C===null)throw Ne(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(v){throw t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),kt("WebGLRenderer: "+v.message),v}function Nt(){Te=new og(C),Te.init(),je=new V1(C,Te),ge=new J0(C,Te,e,je),we=new k1(C,Te),ge.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),oe=C.createFramebuffer(),ve=C.createFramebuffer(),Fe=C.createFramebuffer(),nt=new cg(C),tt=new A1,ft=new G1(C,Te,we,tt,ge,je,nt),T=new rg(P),x=new lp(C),ot=new Y0(C,x),te=new ag(C,x,nt,ot),Ze=new ug(C,te,x,ot,nt),I=new hg(C,ge,ft),Ue=new $0(tt),ze=new w1(P,T,Te,ge,ot,Ue),Le=new q1(P,tt),Ge=new R1,Re=new N1(Te),rt=new q0(P,T,we,Ze,d,l),Je=new z1(P,Ze,ge),pt=new Y1(C,nt,ge,we),ce=new Z0(C,Te,nt),Se=new lg(C,Te,nt),nt.programs=ze.programs,P.capabilities=ge,P.extensions=Te,P.properties=tt,P.renderLists=Ge,P.shadowMap=Je,P.state=we,P.info=nt}S!==si&&(H=new dg(S,t.width,t.height,a,s,r));let ct=new mh(P,C);this.xr=ct,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Te.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Te.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(v){v===void 0||v===k||(k=v,this.setSize(w,O,!1))},this.getSize=function(v){return v.set(w,O)},this.setSize=function(v,q,Ie=!0){if(ct.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}w=v,O=q,t.width=Math.floor(v*k),t.height=Math.floor(q*k),Ie===!0&&(t.style.width=v+"px",t.style.height=q+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,v,q)},this.getDrawingBufferSize=function(v){return v.set(w*k,O*k).floor()},this.setDrawingBufferSize=function(v,q,Ie){w=v,O=q,k=Ie,t.width=Math.floor(v*Ie),t.height=Math.floor(q*Ie),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,v,q)},this.setEffects=function(v){if(S===si){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let q=0;q<v.length;q++)if(v[q].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(me)},this.getViewport=function(v){return v.copy(Ce)},this.setViewport=function(v,q,Ie,pe){v.isVector4?Ce.set(v.x,v.y,v.z,v.w):Ce.set(v,q,Ie,pe),we.viewport(me.copy(Ce).multiplyScalar(fe()).round())},this.getScissor=function(v){return v.copy(le)},this.setScissor=function(v,q,Ie,pe){v.isVector4?le.set(v.x,v.y,v.z,v.w):le.set(v,q,Ie,pe),we.scissor(se.copy(le).multiplyScalar(fe()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(v){we.setScissorTest(De=v)},this.setOpaqueSort=function(v){ee=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(v=!0,q=!0,Ie=!0){let pe=0;if(v){let Ae=!1;if(ke!==null){let gt=ke.texture.format;Ae=m.has(gt)}if(Ae){let gt=ke.texture.type,bt=g.has(gt),yt=rt.getClearColor(),xt=rt.getClearAlpha(),At=yt.r,Ft=yt.g,$t=yt.b;bt?(M[0]=At,M[1]=Ft,M[2]=$t,M[3]=xt,C.clearBufferuiv(C.COLOR,0,M)):(A[0]=At,A[1]=Ft,A[2]=$t,A[3]=xt,C.clearBufferiv(C.COLOR,0,A))}else pe|=C.COLOR_BUFFER_BIT}q&&(pe|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ie&&(pe|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pe!==0&&C.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),ie=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),H!==null&&H.dispose(),rt.dispose(),Ge.dispose(),Re.dispose(),ft.dispose(),tt.dispose(),T.dispose(),Ze.dispose(),te.dispose(),ot.dispose(),pt.dispose(),ze.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Y),ct.removeEventListener("sessionend",W),Ee.stop()};function Gt(v){v.preventDefault(),Hr("WebGLRenderer: Context Lost."),re=!0}function Ct(){Hr("WebGLRenderer: Context Restored."),re=!1;let v=nt.autoReset,q=Je.enabled,Ie=Je.autoUpdate,pe=Je.needsUpdate,Ae=Je.type;Nt(),nt.autoReset=v,Je.enabled=q,Je.autoUpdate=Ie,Je.needsUpdate=pe,Je.type=Ae}function Mt(v){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Xt(v){let q=v.target;q.removeEventListener("dispose",Xt),Mn(q)}function Mn(v){Wn(v),tt.remove(v)}function Wn(v){let q=tt.get(v).programs;q!==void 0&&(q.forEach(function(Ie){ze.releaseProgram(Ie)}),(v.isShaderMaterial||v.isNodeMaterial)&&ze.releaseShaderCache(v))}this.renderBufferDirect=function(v,q,Ie,pe,Ae,gt){q===null&&(q=J);let bt=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,yt=at(v,q,Ie,pe,Ae);we.setMaterial(pe,bt);let xt=Ie.index,At=1;if(pe.wireframe===!0){if(xt=te.getWireframeAttribute(Ie),xt===void 0)return;At=2}let Ft=Ie.drawRange,$t=Ie.attributes.position,It=Ft.start*At,qt=(Ft.start+Ft.count)*At;gt!==null&&(It=Math.max(It,gt.start*At),qt=Math.min(qt,(gt.start+gt.count)*At)),xt!==null?(It=Math.max(It,0),qt=Math.min(qt,xt.count)):$t!=null&&(It=Math.max(It,0),qt=Math.min(qt,$t.count));let xn=qt-It;if(xn<0||xn===1/0)return;ot.setup(Ae,pe,yt,Ie,xt);let un,cn=ce;if(xt!==null&&(un=x.get(xt),cn=Se,cn.setIndex(un)),Ae.isMesh)pe.wireframe===!0?(we.setLineWidth(pe.wireframeLinewidth*fe()),cn.setMode(C.LINES)):cn.setMode(C.TRIANGLES);else if(Ae.isLine){let Rn=pe.linewidth;Rn===void 0&&(Rn=1),we.setLineWidth(Rn*fe()),Ae.isLineSegments?cn.setMode(C.LINES):Ae.isLineLoop?cn.setMode(C.LINE_LOOP):cn.setMode(C.LINE_STRIP)}else Ae.isPoints?cn.setMode(C.POINTS):Ae.isSprite&&cn.setMode(C.TRIANGLES);if(Ae.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))cn.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let Rn=Ae._multiDrawStarts,Pt=Ae._multiDrawCounts,Un=Ae._multiDrawCount,tn=xt?x.get(xt).bytesPerElement:1,ri=tt.get(pe).currentProgram.getUniforms();for(let Fn=0;Fn<Un;Fn++)ri.setValue(C,"_gl_DrawID",Fn),cn.render(Rn[Fn]/tn,Pt[Fn])}else if(Ae.isInstancedMesh)cn.renderInstances(It,xn,Ae.count);else if(Ie.isInstancedBufferGeometry){let Rn=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,Pt=Math.min(Ie.instanceCount,Rn);cn.renderInstances(It,xn,Pt)}else cn.render(It,xn)};function B(v,q,Ie,pe){ie!==null&&v.isNodeMaterial&&ie.setObject(pe,v),Q===!0&&Ue.setState(v,Ie,!1),v.transparent===!0&&v.side===Lt&&v.forceSinglePass===!1?(v.side=Sn,v.needsUpdate=!0,st(v,q,pe),v.side=ms,v.needsUpdate=!0,st(v,q,pe),v.side=Lt):st(v,q,pe)}this.compile=function(v,q,Ie=null){Ie===null&&(Ie=v),ie!==null&&ie.renderStart(v,q,Ie),E=Re.get(Ie),E.init(q),R.push(E),Ie.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(q.layers)&&(E.pushLight(Ae),Ae.castShadow&&E.pushShadow(Ae))}),v!==Ie&&v.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(q.layers)&&(E.pushLight(Ae),Ae.castShadow&&E.pushShadow(Ae))}),E.setupLights(),ie!==null&&ie.updateLights(E.state.lightsArray),Me=this.localClippingEnabled,Q=Ue.init(this.clippingPlanes,Me),Q===!0&&Ue.setGlobalState(this.clippingPlanes,q),ie!==null&&Je.render(E.state.shadowsArray,Ie,q);let pe=new Set;return v.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let gt=Ae.material;if(gt)if(Array.isArray(gt))for(let bt=0;bt<gt.length;bt++){let yt=gt[bt];B(yt,Ie,q,Ae),pe.add(yt)}else B(gt,Ie,q,Ae),pe.add(gt)}),E=R.pop(),ie!==null&&ie.renderEnd(),pe},this.compileAsync=function(v,q,Ie=null){let pe=this.compile(v,q,Ie);return new Promise(Ae=>{function gt(){if(pe.forEach(function(bt){let xt=tt.get(bt).currentProgram;(xt===void 0||xt.isReady())&&pe.delete(bt)}),pe.size===0){Ae(v);return}setTimeout(gt,10)}Te.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let G=null;function $(v){G&&G(v)}function Y(){Ee.stop()}function W(){Ee.start()}let Ee=new Sf;Ee.setAnimationLoop($),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(v){G=v,ct.setAnimationLoop(v),v===null?Ee.stop():Ee.start()},ct.addEventListener("sessionstart",Y),ct.addEventListener("sessionend",W),this.render=function(v,q){if(q!==void 0&&q.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(re===!0)return;ie!==null&&ie.renderStart(v,q);let Ie=ct.enabled===!0&&ct.isPresenting===!0,pe=H!==null&&(ke===null||Ie)&&H.begin(P,ke);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(q),q=ct.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,q,ke),E=Re.get(v,R.length),E.init(q),E.state.textureUnits=ft.getTextureUnits(),R.push(E),be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ue.setFromArrayCamera(q):ne.setFromProjectionMatrix(be,mi,q.reversedDepth),Me=this.localClippingEnabled,Q=Ue.init(this.clippingPlanes,Me),D=Ge.get(v,_.length),D.init(),_.push(D),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let bt=P.xr.getDepthSensingMesh();bt!==null&&Ke(bt,q,-1/0,P.sortObjects)}Ke(v,q,0,P.sortObjects),D.finish(),ie!==null&&ie.updateLights(E.state.lightsArray),P.sortObjects===!0&&D.sort(ee,de),_e=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,_e&&rt.addToRenderList(D,v),this.info.autoReset===!0&&this.info.reset(),Q===!0&&Ue.beginShadows();let Ae=E.state.shadowsArray;if(Je.render(Ae,v,q),Q===!0&&Ue.endShadows(),(pe&&H.hasRenderPass())===!1){let bt=D.opaque,yt=D.transmissive;if(E.setupLights(),q.isArrayCamera){let xt=q.cameras;if(yt.length>0)for(let At=0,Ft=xt.length;At<Ft;At++){let $t=xt[At];Qe(bt,yt,v,$t)}_e&&rt.render(v);for(let At=0,Ft=xt.length;At<Ft;At++){let $t=xt[At];he(D,v,$t,$t.viewport)}}else yt.length>0&&Qe(bt,yt,v,q),_e&&rt.render(v),he(D,v,q)}ke!==null&&Pe===0&&(ft.updateMultisampleRenderTarget(ke),ft.updateRenderTargetMipmap(ke)),pe&&H.end(P),v.isScene===!0&&v.onAfterRender(P,v,q),ot.resetDefaultState(),N=-1,X=null,R.pop(),R.length>0?(E=R[R.length-1],ft.setTextureUnits(E.state.textureUnits),Q===!0&&Ue.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,ie!==null&&ie.renderEnd()};function Ke(v,q,Ie,pe){if(v.visible===!1)return;if(v.layers.test(q.layers)){if(v.isGroup)Ie=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(q);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let bt=q.isArrayCamera?ue:ne;if(!v.frustumCulled||v.intersectsFrustum(bt)){pe&&U.setFromMatrixPosition(v.matrixWorld).applyMatrix4(be);let yt=Ze.update(v),xt=v.material;xt.visible&&D.push(v,yt,xt,Ie,U.z,null,q)}}else if(v.isMesh||v.isLine||v.isPoints){let bt=q.isArrayCamera?ue:ne;if(!v.frustumCulled||v.intersectsFrustum(bt)){let yt=Ze.update(v),xt=v.material;if(pe&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),U.copy(v.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),U.copy(yt.boundingSphere.center)),U.applyMatrix4(v.matrixWorld).applyMatrix4(be)),Array.isArray(xt)){let At=yt.groups;for(let Ft=0,$t=At.length;Ft<$t;Ft++){let It=At[Ft],qt=xt[It.materialIndex];qt&&qt.visible&&D.push(v,yt,qt,Ie,U.z,It,q)}}else xt.visible&&D.push(v,yt,xt,Ie,U.z,null,q)}}}let gt=v.children;for(let bt=0,yt=gt.length;bt<yt;bt++)Ke(gt[bt],q,Ie,pe)}function he(v,q,Ie,pe){let{opaque:Ae,transmissive:gt,transparent:bt}=v;E.setupLightsView(Ie),Q===!0&&Ue.setGlobalState(P.clippingPlanes,Ie),pe&&we.viewport(me.copy(pe)),Ae.length>0&&Ve(Ae,q,Ie),gt.length>0&&Ve(gt,q,Ie),bt.length>0&&Ve(bt,q,Ie),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Qe(v,q,Ie,pe){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[pe.id]===void 0){let It=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[pe.id]=new hi(1,1,{generateMipmaps:!0,type:It?Ei:si,minFilter:Us,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let gt=E.state.transmissionRenderTarget[pe.id],bt=pe.viewport||me;gt.setSize(bt.z*P.transmissionResolutionScale,bt.w*P.transmissionResolutionScale);let yt=P.getRenderTarget(),xt=P.getActiveCubeFace(),At=P.getActiveMipmapLevel();P.setRenderTarget(gt),P.getClearColor(z),L=P.getClearAlpha(),L<1&&P.setClearColor(16777215,.5),P.clear(),_e&&rt.render(Ie);let Ft=P.toneMapping;P.toneMapping=Bi;let $t=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),E.setupLightsView(pe),Q===!0&&Ue.setGlobalState(P.clippingPlanes,pe),Ve(v,Ie,pe),ft.updateMultisampleRenderTarget(gt),ft.updateRenderTargetMipmap(gt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let qt=0,xn=q.length;qt<xn;qt++){let un=q[qt],{object:cn,geometry:Rn,material:Pt,group:Un}=un;if(Pt.side===Lt&&cn.layers.test(pe.layers)){let tn=Pt.side;Pt.side=Sn,Pt.needsUpdate=!0,qe(cn,Ie,pe,Rn,Pt,Un),Pt.side=tn,Pt.needsUpdate=!0,It=!0}}It===!0&&(ft.updateMultisampleRenderTarget(gt),ft.updateRenderTargetMipmap(gt))}P.setRenderTarget(yt,xt,At),P.setClearColor(z,L),$t!==void 0&&(pe.viewport=$t),P.toneMapping=Ft}function Ve(v,q,Ie){let pe=q.isScene===!0?q.overrideMaterial:null;for(let Ae=0,gt=v.length;Ae<gt;Ae++){let bt=v[Ae],{object:yt,geometry:xt,group:At}=bt,Ft=bt.material;Ft.allowOverride===!0&&pe!==null&&(Ft=pe),yt.layers.test(Ie.layers)&&qe(yt,q,Ie,xt,Ft,At)}}function qe(v,q,Ie,pe,Ae,gt){ie!==null&&Ae.isNodeMaterial&&ie.setObject(v,Ae),v.onBeforeRender(P,q,Ie,pe,Ae,gt),v.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),Ae.onBeforeRender(P,q,Ie,pe,v,gt),Ae.transparent===!0&&Ae.side===Lt&&Ae.forceSinglePass===!1?(Ae.side=Sn,Ae.needsUpdate=!0,P.renderBufferDirect(Ie,q,pe,Ae,v,gt),Ae.side=ms,Ae.needsUpdate=!0,P.renderBufferDirect(Ie,q,pe,Ae,v,gt),Ae.side=Lt):P.renderBufferDirect(Ie,q,pe,Ae,v,gt),v.onAfterRender(P,q,Ie,pe,Ae,gt)}function _t(v){let q=0;for(let Ie of v)Ie.texture!==null&&q++;return q}function st(v,q,Ie){q.isScene!==!0&&(q=J);let pe=tt.get(v),Ae=E.state.lights,gt=E.state.shadowsArray,bt=Ae.state.version,yt=ze.getParameters(v,Ae.state,gt,q,Ie,E.state.lightProbeGridArray),xt=ze.getProgramCacheKey(yt),At=pe.programs;pe.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?q.environment:null,pe.fog=q.fog;let Ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;pe.envMap=T.get(v.envMap||pe.environment,Ft),pe.envMapRotation=pe.environment!==null&&v.envMap===null?q.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",Xt),At=new Map,pe.programs=At,pe.programVariants=new Map);let $t=At.get(xt);if($t!==void 0){if(pe.currentProgram===$t&&pe.lightsStateVersion===bt)return vt(v,yt),$t}else yt.uniforms=ze.getUniforms(v),ie!==null&&v.isNodeMaterial&&ie.build(v,Ie,yt),v.onBeforeCompile(yt,P),$t=ze.acquireProgram(yt,xt),At.set(xt,$t),pe.uniforms=yt.uniforms;let It=pe.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=Ue.uniform),vt(v,yt),pe.needsLights=jt(v),pe.lightsStateVersion=bt,pe.needsLights&&(It.ambientLightColor.value=Ae.state.ambient,It.sunLights.value=Ae.state.sun,It.sunLightShadows.value=Ae.state.sunShadow,It.directionalLights.value=Ae.state.directional,It.directionalLightShadows.value=Ae.state.directionalShadow,It.spotLights.value=Ae.state.spot,It.spotLightShadows.value=Ae.state.spotShadow,It.rectAreaLights.value=Ae.state.rectArea,It.ltc_1.value=Ae.state.rectAreaLTC1,It.ltc_2.value=Ae.state.rectAreaLTC2,It.pointLights.value=Ae.state.point,It.pointLightShadows.value=Ae.state.pointShadow,It.hemisphereLights.value=Ae.state.hemi,It.sunShadowMatrix.value=Ae.state.sunShadowMatrix,It.sunShadowCascade.value=Ae.state.sunShadowCascade,It.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,It.spotLightMatrix.value=Ae.state.spotLightMatrix,It.spotLightMap.value=Ae.state.spotLightMap,It.pointShadowMatrix.value=Ae.state.pointShadowMatrix),pe.numLightProbeGrids=_t(E.state.lightProbeGridArray),pe.currentProgram=$t,pe.uniformsList=null,$t}function et(v,q,Ie,pe,Ae){let gt=tt.get(v),bt=gt.currentProgram.id+","+pe+","+Ae,yt=gt.programVariants.get(bt);return yt===void 0?(yt=st(v,q,Ie),gt.programVariants.set(bt,yt)):(gt.currentProgram=yt,gt.uniformsList=null,gt.outputColorSpace=pe,gt.toneMapping=Ae),yt}function it(v){if(v.uniformsList===null){let q=v.currentProgram.getUniforms();v.uniformsList=Tr.seqWithValue(q.seq,v.uniforms)}return v.uniformsList}function vt(v,q){let Ie=tt.get(v);Ie.outputColorSpace=q.outputColorSpace,Ie.batching=q.batching,Ie.batchingColor=q.batchingColor,Ie.instancing=q.instancing,Ie.instancingColor=q.instancingColor,Ie.instancingMorph=q.instancingMorph,Ie.skinning=q.skinning,Ie.morphTargets=q.morphTargets,Ie.morphNormals=q.morphNormals,Ie.morphColors=q.morphColors,Ie.morphTargetsCount=q.morphTargetsCount,Ie.numClippingPlanes=q.numClippingPlanes,Ie.numIntersection=q.numClipIntersection,Ie.vertexAlphas=q.vertexAlphas,Ie.vertexTangents=q.vertexTangents,Ie.toneMapping=q.toneMapping}function at(v,q,Ie,pe,Ae){q.isScene!==!0&&(q=J),ft.resetTextureUnits();let gt=q.fog,bt=pe.isMeshStandardMaterial||pe.isMeshLambertMaterial||pe.isMeshPhongMaterial?q.environment:null,yt=ke===null?P.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:on.workingColorSpace,xt=pe.isMeshStandardMaterial||pe.isMeshLambertMaterial&&!pe.envMap||pe.isMeshPhongMaterial&&!pe.envMap,At=T.get(pe.envMap||bt,xt),Ft=pe.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,$t=!!Ie.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),It=!!Ie.morphAttributes.position,qt=!!Ie.morphAttributes.normal,xn=!!Ie.morphAttributes.color,un=Bi;pe.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(un=P.toneMapping);let cn=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,Rn=cn!==void 0?cn.length:0,Pt=tt.get(pe),Un=E.state.lights;if(Q===!0&&(Me===!0||v!==X)){let mn=v===X&&pe.id===N;Ue.setState(pe,v,mn)}let tn=!1,ri=!1;pe.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Un.state.version||Ae.isBatchedMesh&&Pt.batching===!1||!Ae.isBatchedMesh&&Pt.batching===!0||Ae.isBatchedMesh&&Pt.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&Pt.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&Pt.instancing===!1||!Ae.isInstancedMesh&&Pt.instancing===!0||Ae.isSkinnedMesh&&Pt.skinning===!1||!Ae.isSkinnedMesh&&Pt.skinning===!0||Ae.isInstancedMesh&&Pt.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&Pt.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&Pt.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&Pt.instancingMorph===!1&&Ae.morphTexture!==null||Pt.envMap!==At||pe.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Ue.numPlanes||Pt.numIntersection!==Ue.numIntersection)||Pt.vertexAlphas!==Ft||Pt.vertexTangents!==$t||Pt.morphTargets!==It||Pt.morphNormals!==qt||Pt.morphColors!==xn||Pt.morphTargetsCount!==Rn||Pt.numLightProbeGrids!==_t(E.state.lightProbeGridArray)?tn=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==un)&&(ri=!0):(tn=!0,Pt.__version=pe.version);let Fn=Pt.currentProgram;(tn===!0||ri===!0)&&(Fn=ri===!0?et(pe,q,Ae,yt,un):st(pe,q,Ae),ie&&pe.isNodeMaterial&&ie.onUpdateProgram(pe,Fn,Pt));let Ms=!1,ii=!1,sn=!1,rn=Fn.getUniforms(),Ln=Pt.uniforms;if(we.useProgram(Fn.program)&&(Ms=!0,ii=!0,sn=!0),pe.id!==N&&(N=pe.id,ii=!0),Ms||X!==v){we.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),rn.setValue(C,"projectionMatrix",v.projectionMatrix),rn.setValue(C,"viewMatrix",v.matrixWorldInverse);let Cn=rn.map.cameraPosition;Cn!==void 0&&Cn.setValue(C,$e.setFromMatrixPosition(v.matrixWorld)),ge.logarithmicDepthBuffer&&rn.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&rn.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),X!==v&&(X=v,ii=!0,sn=!0)}if(Pt.needsLights&&(Un.state.sunShadowMap.length>0&&rn.setValue(C,"sunShadowMap",Un.state.sunShadowMap,ft),Un.state.directionalShadowMap.length>0&&rn.setValue(C,"directionalShadowMap",Un.state.directionalShadowMap,ft),Un.state.spotShadowMap.length>0&&rn.setValue(C,"spotShadowMap",Un.state.spotShadowMap,ft),Un.state.pointShadowMap.length>0&&rn.setValue(C,"pointShadowMap",Un.state.pointShadowMap,ft)),Ae.isSkinnedMesh){rn.setOptional(C,Ae,"bindMatrix"),rn.setOptional(C,Ae,"bindMatrixInverse");let mn=Ae.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),rn.setValue(C,"boneTexture",mn.boneTexture,ft))}Ae.isBatchedMesh&&(rn.setOptional(C,Ae,"batchingTexture"),rn.setValue(C,"batchingTexture",Ae._matricesTexture,ft),rn.setOptional(C,Ae,"batchingIdTexture"),rn.setValue(C,"batchingIdTexture",Ae._indirectTexture,ft),rn.setOptional(C,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&rn.setValue(C,"batchingColorTexture",Ae._colorsTexture,ft));let oi=Ie.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&I.update(Ae,Ie,Fn),(ii||Pt.receiveShadow!==Ae.receiveShadow)&&(Pt.receiveShadow=Ae.receiveShadow,rn.setValue(C,"receiveShadow",Ae.receiveShadow)),(pe.isMeshStandardMaterial||pe.isMeshLambertMaterial||pe.isMeshPhongMaterial)&&pe.envMap===null&&q.environment!==null&&(Ln.envMapIntensity.value=q.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=J1()),ii){if(rn.setValue(C,"toneMappingExposure",P.toneMappingExposure),Pt.needsLights&&Tt(Ln,sn),gt&&pe.fog===!0&&Le.refreshFogUniforms(Ln,gt),Le.refreshMaterialUniforms(Ln,pe,k,O,E.state.transmissionRenderTarget[v.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let mn=b,Cn=0;for(let di of E.state.lightProbeGridArray)di.texture!==null&&(mn.textures[Cn]=di.texture,mn.min[Cn]=di.boundingBox.min,mn.max[Cn]=di.boundingBox.max,mn.resolution[Cn]=di.resolution,mn.intensity[Cn]=di.intensity,Cn++);for(let di in mn)mn[di].length=Cn;Ln.probesSH.value=mn.textures,Ln.probesMin.value=mn.min,Ln.probesMax.value=mn.max,Ln.probesResolution.value=mn.resolution,Ln.probesIntensity.value=mn.intensity}Tr.upload(C,it(Pt),Ln,ft)}if(pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Tr.upload(C,it(Pt),Ln,ft),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&rn.setValue(C,"center",Ae.center),rn.setValue(C,"modelViewMatrix",Ae.modelViewMatrix),rn.setValue(C,"normalMatrix",Ae.normalMatrix),rn.setValue(C,"modelMatrix",Ae.matrixWorld),pe.uniformsGroups!==void 0){let mn=pe.uniformsGroups;for(let Cn=0,di=mn.length;Cn<di;Cn++){let ts=mn[Cn];pt.update(ts,Fn),pt.bind(ts,Fn)}}return Fn}function Tt(v,q){v.ambientLightColor.needsUpdate=q,v.sunLights.needsUpdate=q,v.sunLightShadows.needsUpdate=q,v.directionalLights.needsUpdate=q,v.directionalLightShadows.needsUpdate=q,v.pointLights.needsUpdate=q,v.pointLightShadows.needsUpdate=q,v.spotLights.needsUpdate=q,v.spotLightShadows.needsUpdate=q,v.rectAreaLights.needsUpdate=q,v.hemisphereLights.needsUpdate=q}function jt(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Be},this.getActiveMipmapLevel=function(){return Pe},this.getRenderTarget=function(){return ke},this.setRenderTargetTextures=function(v,q,Ie){let pe=tt.get(v);pe.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),tt.get(v.texture).__webglTexture=q,tt.get(v.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:Ie,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,q){let Ie=tt.get(v);Ie.__webglFramebuffer=q,Ie.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(v,q=0,Ie=0){ke=v,Be=q,Pe=Ie;let pe=null,Ae=!1,gt=!1;if(v){let yt=tt.get(v);if(yt.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(C.FRAMEBUFFER,yt.__webglFramebuffer),me.copy(v.viewport),se.copy(v.scissor),Oe=v.scissorTest,we.viewport(me),we.scissor(se),we.setScissorTest(Oe),N=-1;return}else if(yt.__webglFramebuffer===void 0)ft.setupRenderTarget(v);else if(yt.__hasExternalTextures)ft.rebindTextures(v,tt.get(v.texture).__webglTexture,tt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ft=v.depthTexture;if(yt.__boundDepthTexture!==Ft){if(Ft!==null&&tt.has(Ft)&&(v.width!==Ft.image.width||v.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(gt=!0);let At=tt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(At[q])?pe=At[q][Ie]:pe=At[q],Ae=!0):v.samples>0&&ft.useMultisampledRTT(v)===!1?pe=tt.get(v).__webglMultisampledFramebuffer:Array.isArray(At)?pe=At[Ie]:pe=At,me.copy(v.viewport),se.copy(v.scissor),Oe=v.scissorTest}else me.copy(Ce).multiplyScalar(k).round(),se.copy(le).multiplyScalar(k).round(),Oe=De;if(Ie!==0&&(pe=oe),we.bindFramebuffer(C.FRAMEBUFFER,pe)&&we.drawBuffers(v,pe),we.viewport(me),we.scissor(se),we.setScissorTest(Oe),Ae){let yt=tt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt.__webglTexture,Ie)}else if(gt){let yt=q;for(let xt=0;xt<v.textures.length;xt++){let At=tt.get(v.textures[xt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+xt,At.__webglTexture,Ie,yt)}}else if(v!==null&&Ie!==0){let yt=tt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yt.__webglTexture,Ie)}N=-1};function ht(v){let q=tt.get(v);return(q.__readFormat!==v.format||q.__readType!==v.type)&&(q.__readFormat=v.format,q.__readType=v.type,q.__formatReadable=ge.textureFormatReadable(v.format),q.__typeReadable=ge.textureTypeReadable(v.type)),q}this.readRenderTargetPixels=function(v,q,Ie,pe,Ae,gt,bt,yt=0){if(!(v&&v.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=tt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){let At=we.getBoundFramebuffer(C.READ_FRAMEBUFFER);we.bindFramebuffer(C.READ_FRAMEBUFFER,xt);try{let Ft=v.textures[yt],$t=Ft.format,It=Ft.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt);let qt=ht(Ft);if(qt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=v.width-pe&&Ie>=0&&Ie<=v.height-Ae&&C.readPixels(q,Ie,pe,Ae,je.convert($t),je.convert(It),gt)}finally{we.bindFramebuffer(C.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,q,Ie,pe,Ae,gt,bt,yt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=tt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(q>=0&&q<=v.width-pe&&Ie>=0&&Ie<=v.height-Ae){let At=we.getBoundFramebuffer(C.READ_FRAMEBUFFER);we.bindFramebuffer(C.READ_FRAMEBUFFER,xt);let Ft=v.textures[yt],$t=Ft.format,It=Ft.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt);let qt=ht(Ft);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,xn),C.bufferData(C.PIXEL_PACK_BUFFER,gt.byteLength,C.STREAM_READ),C.readPixels(q,Ie,pe,Ae,je.convert($t),je.convert(It),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(C.READ_FRAMEBUFFER,At);let un=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Gu(C,un,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,xn),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,gt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(xn),C.deleteSync(un),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,q=null,Ie=0){let pe=Math.pow(2,-Ie),Ae=Math.floor(v.image.width*pe),gt=Math.floor(v.image.height*pe),bt=q!==null?q.x:0,yt=q!==null?q.y:0;ft.setTexture2D(v,0),we.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Ie,0,0,bt,yt,Ae,gt),we.unbindTexture()},this.copyTextureToTexture=function(v,q,Ie=null,pe=null,Ae=0,gt=0){let bt,yt,xt,At,Ft,$t,It,qt,xn,un=v.isCompressedTexture?v.mipmaps[gt]:v.image;if(Ie!==null)bt=Ie.max.x-Ie.min.x,yt=Ie.max.y-Ie.min.y,xt=Ie.isBox3?Ie.max.z-Ie.min.z:1,At=Ie.min.x,Ft=Ie.min.y,$t=Ie.isBox3?Ie.min.z:0;else{let rn=Math.pow(2,-Ae);bt=Math.floor(v.width*rn),yt=Math.floor(v.height*rn),v.isDataArrayTexture?xt=un.depth:v.isData3DTexture?xt=Math.floor(un.depth*rn):xt=1,At=0,Ft=0,$t=0}pe!==null?(It=pe.x,qt=pe.y,xn=pe.z):(It=0,qt=0,xn=0);let cn=je.convert(q.format),Rn=je.convert(q.type),Pt;q.isData3DTexture?(ft.setTexture3D(q,0),Pt=C.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ft.setTexture2DArray(q,0),Pt=C.TEXTURE_2D_ARRAY):(ft.setTexture2D(q,0),Pt=C.TEXTURE_2D),we.activeTexture(C.TEXTURE0),we.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),we.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),we.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);let Un=we.getParameter(C.UNPACK_ROW_LENGTH),tn=we.getParameter(C.UNPACK_IMAGE_HEIGHT),ri=we.getParameter(C.UNPACK_SKIP_PIXELS),Fn=we.getParameter(C.UNPACK_SKIP_ROWS),Ms=we.getParameter(C.UNPACK_SKIP_IMAGES);we.pixelStorei(C.UNPACK_ROW_LENGTH,un.width),we.pixelStorei(C.UNPACK_IMAGE_HEIGHT,un.height),we.pixelStorei(C.UNPACK_SKIP_PIXELS,At),we.pixelStorei(C.UNPACK_SKIP_ROWS,Ft),we.pixelStorei(C.UNPACK_SKIP_IMAGES,$t);let ii=v.isDataArrayTexture||v.isData3DTexture,sn=q.isDataArrayTexture||q.isData3DTexture;if(v.isDepthTexture){let rn=tt.get(v),Ln=tt.get(q),oi=tt.get(rn.__renderTarget),mn=tt.get(Ln.__renderTarget);we.bindFramebuffer(C.READ_FRAMEBUFFER,oi.__webglFramebuffer),we.bindFramebuffer(C.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let Cn=0;Cn<xt;Cn++)ii&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tt.get(v).__webglTexture,Ae,$t+Cn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tt.get(q).__webglTexture,gt,xn+Cn)),C.blitFramebuffer(At,Ft,At+bt,Ft+yt,It,qt,It+bt,qt+yt,C.DEPTH_BUFFER_BIT,C.NEAREST);we.bindFramebuffer(C.READ_FRAMEBUFFER,null),we.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||v.isRenderTargetTexture||tt.has(v)){let rn=tt.get(v),Ln=tt.get(q);we.bindFramebuffer(C.READ_FRAMEBUFFER,ve),we.bindFramebuffer(C.DRAW_FRAMEBUFFER,Fe);for(let oi=0;oi<xt;oi++)ii?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rn.__webglTexture,Ae,$t+oi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,rn.__webglTexture,Ae),sn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ln.__webglTexture,gt,xn+oi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ln.__webglTexture,gt),Ae!==0?C.blitFramebuffer(At,Ft,At+bt,Ft+yt,It,qt,It+bt,qt+yt,C.COLOR_BUFFER_BIT,C.NEAREST):sn?C.copyTexSubImage3D(Pt,gt,It,qt,xn+oi,At,Ft,bt,yt):C.copyTexSubImage2D(Pt,gt,It,qt,At,Ft,bt,yt);we.bindFramebuffer(C.READ_FRAMEBUFFER,null),we.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else sn?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Pt,gt,It,qt,xn,bt,yt,xt,cn,Rn,un.data):q.isCompressedArrayTexture?C.compressedTexSubImage3D(Pt,gt,It,qt,xn,un.width,un.height,xt,cn,un.data):C.texSubImage3D(Pt,gt,It,qt,xn,bt,yt,xt,cn,Rn,un):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,gt,It,qt,bt,yt,cn,Rn,un.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,gt,It,qt,un.width,un.height,cn,un.data):C.texSubImage2D(C.TEXTURE_2D,gt,It,qt,bt,yt,cn,Rn,un);we.pixelStorei(C.UNPACK_ROW_LENGTH,Un),we.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn),we.pixelStorei(C.UNPACK_SKIP_PIXELS,ri),we.pixelStorei(C.UNPACK_SKIP_ROWS,Fn),we.pixelStorei(C.UNPACK_SKIP_IMAGES,Ms),gt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&C.generateMipmap(Pt),we.unbindTexture()},this.initRenderTarget=function(v){tt.get(v).__webglFramebuffer===void 0&&ft.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ft.setTextureCube(v,0):v.isData3DTexture?ft.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ft.setTexture2DArray(v,0):ft.setTexture2D(v,0),we.unbindTexture()},this.resetState=function(){Be=0,Pe=0,ke=null,we.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=on._getDrawingBufferColorSpace(e),t.unpackColorSpace=on._getUnpackColorSpace()}};function Vl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Nf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let S=0;S<o[h].length;++S)p.push(o[h][S][u]);let d=Nf(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Nf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ti:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let S=h.getComponent(u,d);a.setComponent(u+f,d,S)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var $1=new Float64Array(1),sv=new Int32Array($1.buffer);var xi=Math.PI/180,Zn=Math.SQRT1_2,Jn=200,bn=(i,e,t=0)=>new K(i,t,-e),Dn=(i,e,t)=>i+(e-i)*t,vs=(i,e,t)=>Math.max(e,Math.min(t,i)),gh=(i,e,t)=>{let n=vs((i-e)/(t-e),0,1);return n*n*(3-2*n)},Po=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n};function _h(i,e,t=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][t%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+e()*.1);s.lineCap="round";let h=(u,p,d,S,m)=>{s.strokeStyle="#4c463e",s.lineWidth=m,s.beginPath(),s.moveTo(u,p),s.quadraticCurveTo(Dn(u,d,.25),Dn(p,S,.6),d,S),s.stroke()};h(a,o,a+(e()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+e()*.22),o*(.5-e()*.22),6);let f=[];for(let u=0;u<34;u++){let p=e(),d=Dn(l+34,c,p),S=r*.5*Math.sin(Math.PI*vs(.24+p*.66,0,1))**.7-34,m=a+(e()*2-1)*Math.max(8,S),g=26+e()*28;f.push([m,d,g])}f.sort((u,p)=>p[1]-u[1]);for(let[u,p,d]of f)for(let S=0;S<230;S++){let m=e()*6.283,g=Math.sqrt(e())*d,M=Math.cos(m)*g,A=Math.sin(m)*g*.8,b=(-M*.5-A)/d*.5+.4+(1-p/o)*.2+(e()-.5)*.34;s.fillStyle=n[vs(Math.floor(b*5),0,4)],s.fillRect(u+M,p+A,1.6+e()*3,1.4+e()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(e()*r,Dn(l,c,e()),1.5+e()*4,1.5+e()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function xh(i,e,t=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(t?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Dn(a,r*.93,e()),u=e()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+e()*34),f-3+e()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+e()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let p of[-1,1]){if(e()<.17)continue;let d=u*(.32+e()**.8*.68),S=d*(.04+e()*.34),m=e()*16-8,g=M=>[o+p*M*d,h+m*M+M*8-M*M*S];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let M=.25;M<=1;M+=.25)n.lineTo(...g(M));n.stroke();for(let M=.16;M<=1;M+=6.5/d){let[A,b]=g(M);c.push([A,b,6+7*Math.sin(Math.PI*Math.min(1,M*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let p=0;p<30;p++){let d=(e()*2-1)*u*1.35,S=(e()*1.1-.8)*u*.8,m=.42-S/u*.5+(e()-.5)*.4-d/u*.08,g=-Math.PI/2+(e()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][vs(Math.floor(m*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+d,f+S),n.lineTo(h+d+Math.cos(g)*6.5,f+S+Math.sin(g)*6.5),n.stroke()}})}function yh(i,e,t,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-e()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Dn(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=e()*6.2832,h=Math.sqrt(e()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,p=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(e()-.5)*.3;s.fillStyle=t[vs(Math.floor(p*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+e()*3,2+e()*3)}})}function K1(i,e,t=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*xi)*o,Math.cos(a*xi)*o];for(let o of[e*.35,e*.65,e*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*t,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([d,S])=>[Math.atan2(d-c,S-h),Math.hypot(d-c,S-h)]),p=(d,S)=>Math.abs(((d-S)/xi+540)%360-180);return l.map(([d,S,m])=>{let g=d.x-c,M=-d.z-h,A=Math.hypot(g,M),b=Math.atan2(g,M);if(A<120&&p(b,f)<85||A<S*.9)return!0;let D=Math.atan(S*.5/A)/xi+1.5;return u.some(([E,_])=>A<_&&p(b,E)<D&&o.y*(1-A/_)<d.y+m*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function Uf({S:i,pol:e,add:t,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:p,box:d,offOf:S,alongOf:m,later:g,woods:M,cross:A,flagpole:b}){let D=(U,J={})=>n(U,{side:Lt,...J}),E=(U,J)=>[(U-J)*Zn,(U+J)*Zn],_=(U,J)=>E((945-J)*.2404,(1012-U)*.2404),R=(U,J)=>E((1166-J)*.961,(572-U)*.961),H=(U,J)=>-10.5*gh(S(-1,U,J),41,70)*(1-gh(m(-1,U,J),215,290))*(1-gh(-m(-1,U,J),16,54)),P=(U,J,_e=0)=>bn(U,J,_e+H(U,J)),re=(U,J)=>[(-112-J-U)*Zn,(-88-J+U)*Zn],ie=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(U=>re(...U)),oe=[[400,-306],[450,-309],[510,-319],[580,-338]].map(U=>re(...U)),ve=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(U=>_(...U)),Fe=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(U=>_(...U)),Be=(U,J,_e,fe,C)=>{let Ne=[];for(let[Te,ge,we]of[[_e-C,J+C,-90],[_e-C,fe-C,0],[U+C,fe-C,90],[U+C,J+C,180]])for(let nt=0;nt<=8;nt++){let tt=(we+nt*11.25)*xi;Ne.push(R(Te+Math.cos(tt)*C,ge+Math.sin(tt)*C))}return Ne},Pe=Be(630,852,1030,1256,74),ke=Be(648,874,1012,1238,58),N=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(U=>R(...U)),X=(U,J)=>R(992-J/.961,1039-U/.961),me=[R(772,1259.5),...Be(626.5,848.5,1033.5,1259.5,77).slice(18),R(802,848.5)],se=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([U,J,_e,fe,C])=>{let[Ne,Te]=[-(U+J)*Zn,(U-J)*Zn];return{x:Ne,y:Te,r:_e,q:fe,t:C}}),Oe=(U,J=-45,_e=45,fe=30)=>Array.from({length:fe+1},(C,Ne)=>e(U,Dn(J,_e,Ne/fe)));{let fe=r(2048,2048,(ge,we)=>{let nt=we/1100,tt=(Le,Ge)=>[(Le- -550)*nt,we-(Ge- -430)*nt],ft=Le=>{ge.beginPath(),Le.forEach((Ge,Re)=>ge[Re?"lineTo":"moveTo"](...tt(...Ge))),ge.closePath()},T=(Le,Ge,Re=0)=>{if(ft(Le),ge.fillStyle=Ge,ge.fill(),Re){ge.strokeStyle=Ge,ge.lineJoin="round";for(let[Ue,Je]of[[1,.5],[2,.25]])ge.globalAlpha=Je,ge.lineWidth=Re*Ue*nt,ge.stroke();ge.globalAlpha=1}},x=(Le,Ge,Re,Ue,Je,rt,I,ce,Se)=>{for(let je=0;je<Le;je++){let ot=Dn(Ue,rt,o()),pt=Dn(Je,I,o());if(Se&&!Se(ot,pt))continue;let[Nt,ct]=tt(ot,pt);ge.globalAlpha=Re*(.4+o()*.6),ge.fillStyle=Ge[Math.floor(o()*Ge.length)],ge.fillRect(Nt,ct,(.5+o()*ce)*nt,(.5+o()*ce*.7)*nt)}ge.globalAlpha=1},te=(Le,Ge,Re)=>{ge.strokeStyle=Ge,ge.lineWidth=Re*nt,ge.lineCap=ge.lineJoin="round",ge.beginPath(),Le.forEach((Ue,Je)=>ge[Je?"lineTo":"moveTo"](...tt(...Ue))),ge.stroke()};ge.fillStyle="#465026",ge.fillRect(0,0,we,we),x(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let Le of se){let[Ge,Re]=tt(Le.x,Le.y);ge.save(),ge.translate(Ge,Re),ge.rotate(Le.t);for(let[Ue,Je]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])ge.beginPath(),ge.ellipse(0,0,Le.r*Ue*nt,Le.q*Ue*nt,0,0,7),ge.fillStyle=Je,ge.fill();ge.restore()}let Ze=(Le,Ge)=>Ge.map(([Re,Ue])=>[Le*(Re+Le*Le*Ue)*Zn,(Re-Ue)*Zn]);T([...Ze(-1,[[24,40],[70,40],[Jn,26]]),...Oe(Jn+13),...Ze(1,[[Jn,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),x(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(Le,Ge)=>Math.hypot(Le,Ge)<230&&Ge>8),T([...Ze(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...Ze(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),x(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(Le,Ge)=>S(1,Le,Ge)>24&&S(1,Le,Ge)<44&&Le>0||S(-1,Le,Ge)>21&&S(-1,Le,Ge)<42&&Le<0||Ge<-20&&Math.abs(Le)<26),T(Pe,"#4d4a48"),T(ke,"#587530"),x(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(Le,Ge)=>Po(ke,Le,Ge));for(let Le of[[-207,207],[181,181]])te([X(Math.sign(Le[0])*60,60),X(...Le)],"#f1eee2",.9);te(N,"#b3a78f",25),te(N,"#77756f",15),te([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(Le=>_(...Le)),"#8f8a5c",11);let ze="#a89b82";te(oe,"#8f8571",33),te(oe,"#a0978a",25),T(ie,"#978d7b",4);{let Le=ie.map(Je=>Je[0]),Ge=ie.map(Je=>Je[1]),Re=[Math.min(...Le),Math.min(...Ge),Math.max(...Le),Math.max(...Ge)],Ue=(Je,rt)=>Po(ie,Je,rt);ge.save(),ft(ie),ge.clip();for(let Je=0;Je<90;Je++){let[rt,I]=tt(Dn(Re[0],Re[2],o()),Dn(Re[1],Re[3],o())),ce=(7+o()*20)*nt,Se=ge.createRadialGradient(rt,I,0,rt,I,ce),je=Je%3?"124,108,84":"186,177,162";Se.addColorStop(0,`rgba(${je},.34)`),Se.addColorStop(1,`rgba(${je},0)`),ge.fillStyle=Se,ge.fillRect(rt-ce,I-ce,ce*2,ce*2)}for(let Je of[-9,-3.6,2.2,7.6])te([[430,-304+Je*.6],[300,-300+Je],[215,-292+Je],[212+Je,-262],[208+Je,-220],[214+Je,-186]].map(rt=>re(...rt)),"rgba(196,188,174,.17)",3.4);ge.restore(),x(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...Re,1.3,Ue),x(700,["#5f6b34","#77803f"],.5,...Re,3,(Je,rt)=>Ue(Je,rt)&&!Ue(Je+7,rt)|!Ue(Je-7,rt)|!Ue(Je,rt+7)|!Ue(Je,rt-7))}T(ve,ze,3),T(Fe,"#b09f7f",2.5);for(let Le of[ve,Fe]){let Ge=Le.map(Ue=>Ue[0]),Re=Le.map(Ue=>Ue[1]);x(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Ge),Math.min(...Re),Math.max(...Ge),Math.max(...Re),1.6,(Ue,Je)=>Po(Le,Ue,Je))}});fe.anisotropy=8;let C=150,Ne=new En(1100,1100,C,C);Ne.rotateX(-Math.PI/2);let Te=Ne.attributes.position;for(let ge=0;ge<Te.count;ge++){let we=Te.getX(ge)+-550+550,nt=-Te.getZ(ge)+-430+1100/2,tt=P(we,nt,-.25);Te.setXYZ(ge,tt.x,tt.y,tt.z)}Ne.computeVertexNormals(),t(Ne,new Kt({map:fe,roughness:1}),!1)}{let U=se.map(_e=>[P(_e.x,_e.y,.02),_e.r*.97,1,_e.q*.97,_e.t]),J=new Qi(1,28);J.rotateX(-Math.PI/2),c(J,n("#56696b",{roughness:.12,metalness:.55}),U)}{let J=4.452173913043478,_e=r(1024,1024,(T,x)=>{let te=(rt,I)=>[(rt+115)*J,x-(I+34)*J],Ze=(rt,I,ce,Se)=>{T.beginPath(),T.arc(...te(rt,I),ce*J,0,7),T.fillStyle=Se,T.fill()},ze=(rt,I,ce)=>{T.strokeStyle=I,T.lineWidth=ce*J,T.lineCap=T.lineJoin="round",T.beginPath(),rt.forEach((Se,je)=>T[je?"lineTo":"moveTo"](...te(...Se))),T.stroke()},Le="#a08c6e",Ge="#5b7932",Ue=11,Je=()=>(Ue=Ue*16807%2147483647)/2147483647;T.clearRect(0,0,x,x),T.save(),T.beginPath();for(let[rt,I]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())T[rt?"lineTo":"moveTo"](...te(...I));T.closePath(),T.clip(),Ze(0,60.5,91,Le),T.restore(),Ze(0,0,13,Le),T.save(),T.beginPath();for(let[rt,I]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())T[rt?"lineTo":"moveTo"](...te(...I));T.closePath(),T.fillStyle=Ge,T.fill(),T.clip();for(let rt of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])Ze(...rt,13,Le);T.restore(),Ze(0,60.5,9,Le),T.globalCompositeOperation="source-atop";for(let rt=0;rt<15e3;rt++)T.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][rt%4],T.globalAlpha=.1+Je()*.16,T.fillRect(Je()*x,Je()*x,1+Je()*4,1+Je()*3);T.globalAlpha=1,T.globalCompositeOperation="source-over";for(let rt of[-1,1])ze([[rt*4.5,4.5],[rt*90,90]],"#f4f1e6",.6),T.strokeStyle="#f4f1e6",T.lineWidth=.4*J,T.strokeRect(...te(rt>0?1.4:-5.4,3),4*J,6*J)});_e.anisotropy=8;let fe=(T,x,te)=>bn(...X(T,x),te),C=t(s([[fe(-115,-34,-.12),fe(115,-34,-.12),fe(115,196,-.12),fe(-115,196,-.12)]],()=>[0,0,1,1]),new Kt({map:_e,roughness:1,transparent:!0,side:Lt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);C.renderOrder=-1;let Ne=n("#f6f4ee"),Te=(T,x)=>-Math.atan2(x.z-T.z,x.x-T.x),ge=Te(fe(0,0,0),fe(9,9,0));for(let T of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(fe(...T,.1),1.4,.3,1.4,ge,Ne);h(fe(0,.7,-.02),1.4,.1,1.4,ge-Math.PI/4,Ne),h(fe(0,60.5,.35),2,.12,.5,ge-Math.PI/4,Ne);let we=n("#c9c6bd"),nt=n("#8f7a5c"),tt=[],ft=(T,x,te,Ze)=>fe(T*(x+te)*Zn,(x-te)*Zn,Ze);for(let T of[-1,1]){let x=Te(ft(T,0,0,0),ft(T,9,0,0));h(ft(T,54,29,0),33,.5,8,x,we),h(ft(T,54,31,1.75),27,.2,1.3,x,nt),h(ft(T,54,31.8,2.75),27,.8,.16,x,nt);for(let te of[-12,-4,4,12])tt.push([ft(T,54+te,31.2,1.1),.2,1.6,1,x])}c(d,p,tt),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(T=>fe(...T,0)),14,p,.2),f(me.map(T=>bn(...T)),6,p,.32)}f(Oe(Jn+.3).map(U=>bn(...U)),4,p,.17);let z=(U,J)=>U>0?28-(J-1)*.015:25.4-(J-1)*.1;for(let[U,J,_e]of[[1,21,45],[-1,24,48]]){let fe=C=>l(U,C,z(U,C));f([bn(...e(Jn+.3,45*U)),fe(Jn),fe(_e)],4,p,.17),f([fe(J),fe(6)],5,p,.17)}c(new Wt(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(U=>[bn(...e(Jn+.6,45*U),9),.2,18,.2]));{let U=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],J=U.map(()=>[]),_e=96;U.forEach((fe,C)=>{_e+=9.6;let Ne=z(-1,_e)-.35,Te=l(-1,_e,Ne,2.1);h(Te,8,3.1,.18,Math.PI*.75,n(fe,{roughness:.6}),!1);for(let ge=0;ge<2;ge++)J[C].push([l(-1,_e,Ne-.13,2.6-ge*.95),ge?4.2:6,.34,.06,Math.PI*.75])}),c(d,n("#39424d"),J.filter((fe,C)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(U[C])).flat()),c(d,n("#efece0"),J.filter((fe,C)=>["#2f55a5","#b33a30","#2c6a45"].includes(U[C])).flat())}{let J=[[-26.4*Zn,-24.4*Zn],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*Zn,-27*Zn]],_e=14,fe=(Ne,Te,ge,we=0)=>bn(Dn(J[Ne][0],J[Ne+1][0],Te),Dn(J[Ne][1],J[Ne+1][1],Te)+we,ge),C=[];f(J.map(Ne=>bn(...Ne)),_e,p,.2),f(J.map(Ne=>bn(Ne[0],Ne[1])),7,p,.14);for(let Ne=0;Ne<4;Ne++){C.push([fe(Ne,0,_e),fe(Ne,1,_e),fe(Ne,1,_e+3.2,3.6),fe(Ne,0,_e+3.2,3.6)]);let Te=fe(Ne,0,.75,.15),ge=fe(Ne,1,.75,.15),we=Te.clone().lerp(ge,.5);h(we,Te.distanceTo(ge),1.5,.2,-Math.atan2(ge.z-Te.z,ge.x-Te.x),n("#7d8a78"))}t(s(C,()=>[0,0,4,1.6]),u,!1,!1)}let L=(()=>{let U=r(256,64,(J,_e,fe)=>{J.fillStyle="#c3c7c4",J.fillRect(0,0,_e,fe);for(let C=0;C<_e;C+=8)J.fillStyle="rgba(255,255,255,.35)",J.fillRect(C,0,2,fe),J.fillStyle="rgba(40,48,50,.28)",J.fillRect(C+4,0,2,fe);for(let C=0;C<26;C++)J.fillStyle=`rgba(120,84,52,${o()*.16})`,J.fillRect(o()*_e,o()*fe,6+o()*22,2+o()*5)});return U.wrapS=Pn,new Kt({map:U,side:Lt,roughness:.55,metalness:.35})})();for(let[U,J,_e,fe]of[[1,21,45,27.4],[-1,24,48,21.6]]){let C=fe+8.6,Ne=Math.PI/2-U*Math.PI/4,Te=(x,te,Ze)=>l(U,x,te,Ze),ge=(x,te,Ze,ze,Le,Ge)=>[Te(x,Ze,Le),Te(te,ze,Le),Te(te,ze,Ge),Te(x,Ze,Ge)],we=_e-J,nt=(J+_e)/2;t(s([ge(J,_e,C,C,0,6.9)],()=>[0,0,we/3,2.3]),u,!1,!1),t(s([ge(J,J,fe,C,0,7.4),ge(_e,_e,fe,C,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),t(s([ge(J,_e-5,fe,fe,0,6),ge(J,_e,fe,fe,6,7.7)],x=>x?[0,0,we/3,.55]:[0,0,we/3-1.2,2]),u,!1,!1);let tt=[],ft=4;for(let x=0;x<=ft;x++)for(let[te,Ze]of[[fe,7.8],[C,7]])tt.push([Te(x===3&&te===fe?_e-5:Dn(J,_e,x/ft),te,Ze/2),.16,Ze,.16]);c(new Wt(1,1,1,7),p,tt),c(d,p,[[Te(nt,fe,6),we,.16,.16,Ne],[Te(nt,fe,7.7),we,.18,.18,Ne],[Te(nt,C,6.95),we,.18,.18,Ne],[Te(nt,C,3.4),we,.13,.13,Ne],[Te(J,(fe+C)/2,3.4),.13,.13,8.6,Ne],[Te(_e,(fe+C)/2,3.4),.13,.13,8.6,Ne]]),t(s([[Te(J-.9,fe-1.4,8.15),Te(_e+.9,fe-1.4,8.15),Te(_e+.9,C+.9,6.95),Te(J-.9,C+.9,6.95)]],()=>[0,0,3,1]),L,!0),c(d,n("#9aa09e"),[[Te(nt,fe-1.4,8.05),we+1.8,.3,.12,Ne]]),h(Te(nt,C-1.5,1.65),we-2,.22,1.15,Ne,n("#8c7458")),c(d,p,[-.4,-.13,.13,.4].map(x=>[Te(nt+x*(we-2),C-1.5,.8),.2,1.6,.9,Ne])),h(Te(nt,(fe+C)/2,.06),we,.12,8.6,Ne,n("#aaa79d"),!1);let T=t(new Wt(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);T.position.copy(Te(J+2,C-1.4,2.65)),t(new Wt(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(T.position).setY(3.6);for(let x=0;x<6;x++){let te=t(new Wt(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][x%3],{metalness:.5,roughness:.35}),!1);te.position.copy(Te(J+1+x*.5,fe+.35,1.3)),te.rotation.z=.12*U}}{let C=I=>(I&&g.push(I),I),Ne=(I,ce,Se,je,ot,pt,Nt)=>C(h(bn(I,ce,Se),je,ot,pt,0,Nt)),Te=(I,ce,Se)=>bn(-1+I,-36+ce,Se),ge=D("#f1f1ec",{roughness:.6}),we=n("#4f6fae",{roughness:.8}),nt=n("#8a7660"),tt=(()=>{let I=r(256,256,(ce,Se,je)=>{ce.fillStyle="#2c3a72",ce.fillRect(0,0,Se,je);for(let ot=0;ot<je;ot+=16)ce.fillStyle="rgba(0,0,12,.4)",ce.fillRect(0,ot,Se,2.6),ce.fillStyle="rgba(255,255,255,.06)",ce.fillRect(0,ot+3,Se,3)});return new Kt({map:I,roughness:.75,side:Lt})})();Ne(-1,-36,.5,20,1,11,n("#8b8a86")),Ne(-1,-36,4.4,19,7.4,6.4,we),Ne(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let ft=(I,ce,Se,je,ot,pt)=>{let Nt=(ct,Gt,Ct)=>{let Mt=t(ct,n(Gt),!0);Mt.position.copy(Te(I,ce,Ct)),C(Mt)};Nt(new Wt(.62,.78,1.9,12),je,Se),Nt(new _n(.52,14,10),ot,Se+1.45),Nt(new _n(.56,14,8,0,6.3,0,1.45),pt,Se+1.55)};for(let I of[1,-1]){let ce=(Se,je,ot)=>Te(I*Se,I*je,ot);for(let Se of[-1,1])Ne(-1+Se*7.2,-36+I*5.2-I*1,4.4,4.6,7.4,2,we);Ne(-1,-36+I*5.2-I*1,1.95,10,2.5,2,we),Ne(-1,-36+I*5.2-I*1,7.5,10,1.2,2,we),Ne(-1,-36+I*5.2-I*1.85,5,9.8,3.8,.1,new Qt({color:"#c99a5a"}));{let Se=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],je=Se.map(()=>[]);for(let ot of[4.4,5.9]){Ne(-1,-36+I*5.2-I*1.6,ot-.1,9.6,.12,.5,n("#7a5a38"));for(let pt=-4.5;pt<=4.5;pt+=.62)je[Math.floor(o()*6)].push([ce(pt,5.2-1.55,ot+.42),.46,.7+o()*.25,.3])}je.forEach((ot,pt)=>C(c(d,new Qt({color:new Bt(Se[pt]).multiplyScalar(.75)}),ot)))}Ne(-1,-36+I*5.2+I*.5,3.25,11,.25,2,n("#d9d4c4")),C(t(s([[ce(-5,5.2+.1,6.95),ce(5,5.2+.1,6.95),ce(5,5.2+3.6,7.7),ce(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),Ne(-1,-36+I*5.2+I*.15,5,.001,.001,.001,ge);for(let Se of[-1,1])Ne(-1+Se*5.1,-36+I*5.2+I*.05,5,.3,4,.2,ge);Ne(-1,-36+I*5.2+I*.05,7,10.4,.3,.2,ge),ft(I*2.2,I*(5.2-.9),4.2,I>0?"#3c6e47":"#e9e6dc","#c08a66",I>0?"#3c6e47":"#b3262c")}{let I=(Se,je,ot)=>Te(-Se,-je,ot),ce=r(256,256,(Se,je,ot)=>{Se.fillStyle="#f3f0e4",Se.fillRect(0,0,je,ot),Se.fillStyle="#2c3a72",Se.fillRect(20,16,je-40,30),Se.fillStyle="#55585c";for(let pt=0;pt<7;pt++)Se.fillRect(24,66+pt*26,90+o()*46,9),Se.fillRect(200,66+pt*26,34,9)});C(t(s([[I(-8.9,5.2+.1,2.8),I(-5.9,5.2+.1,2.8),I(-5.9,5.2+.1,6.4),I(-8.9,5.2+.1,6.4)]]),new Kt({map:ce}),!1))}let T=8.3,x=19,te=17.4,Ze=[[Te(-9.6,5.2,T),Te(9.6,5.2,T),Te(9.6,5.2,x),Te(-9.6,5.2,x)],[Te(9.6,-5.2,T),Te(-9.6,-5.2,T),Te(-9.6,-5.2,te),Te(9.6,-5.2,te)],...[-1,1].map(I=>[Te(I*9.6,-5.2,T),Te(I*9.6,5.2,T),Te(I*9.6,5.2,x),Te(I*9.6,-5.2,te)])];C(t(s(Ze,I=>I<2?[0,0,1.4,1]:[0,0,.8,1]),tt,!0));let ze=(I,ce,Se)=>Te(I,ce,Se+(ce+5.2)/(2*5.2)*(x-te)+te),Le=9.6+.9,Ge=5.2+1.4,Re=-5.2-3.4;C(t(s([[ze(-Le,Ge,.95),ze(Le,Ge,.95),ze(Le,Re,.95),ze(-Le,Re,.95)]]),D("#4a4d50"),!0)),C(t(s([[ze(-Le,Ge,-.35),ze(Le,Ge,-.35),ze(Le,Ge,.95),ze(-Le,Ge,.95)],[ze(-Le,Re,-.1),ze(Le,Re,-.1),ze(Le,Re,.95),ze(-Le,Re,.95)],...[-1,1].map(I=>[ze(I*Le,Re,-.1),ze(I*Le,Ge,-.35),ze(I*Le,Ge,.95),ze(I*Le,Re,.95)]),[ze(-Le,Ge,-.1),ze(Le,Ge,-.1),ze(Le,Re,-.1),ze(-Le,Re,-.1)]]),ge,!0));{let I=r(1024,200,(ce,Se,je)=>{ce.fillStyle="#f6f4ec",ce.fillRect(0,0,Se,je),ce.strokeStyle="#b3262c",ce.lineWidth=10,ce.strokeRect(14,14,Se-28,je-28),ce.textAlign="center",ce.textBaseline="middle",ce.fillStyle="#1f2f78",ce.font="bold 104px Arial,sans-serif",ce.fillText("1995 DISTRICT 3 CHAMPS",Se/2,je/2+5,Se-92)});I.anisotropy=16,Ne(-1,-36+5.2+.3,10.75,14.6,2.95,.2,ge),C(t(s([[Te(-7.2,5.2+.42,9.35),Te(7.2,5.2+.42,9.35),Te(7.2,5.2+.42,12.15),Te(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Qt({map:I,side:Lt,color:"#e4e4e0"}),!1))}for(let I of[-1,1])Ne(-1+I*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),C(t(s([[Te(I*3.75-3.3,5.2+.2,17.5),Te(I*3.75+3.3,5.2+.2,17.5),Te(I*3.75+3.3,5.2+3,18.3),Te(I*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),Ne(-1+I*7.15,-36+5.2+.2,15.4,.25,4.5,.3,ge),Ne(-1+I*9.45,-36+5.2+.1,13.6,.3,10.4,.3,ge),Ne(-1+I*3.75,-36+5.2+.22,13.2,6.8,.25,.5,ge);Ne(-1,-36+5.2+.22,15.4,.55,4.8,.35,ge);for(let[I,ce,Se]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])ft(I,5.2+.3,14.3,ce,Se,"#24335f"),Ne(-1+I+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Ne(-1+I+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let Ue=-9.6-2.7,Je=[],rt=(I,ce,Se,je,ot,pt)=>Je.push([Te(I,ce,Se),je,ot,pt,0]);rt(Ue,2.2,8.4,5.2,.35,6.2);for(let I of[Ue-2.4,Ue+2.4])for(let ce of[5,-.7])rt(I,ce,4.2,.4,8.4,.4);for(let[I,ce,Se,je]of[[Ue,5.1,5.2,.25],[Ue-2.5,2.2,.25,6]]){rt(I,ce,11.7,Se,.3,je),rt(I,ce,9.2,Se,.2,je);for(let ot=0;ot<=8;ot++)rt(I+(Se>1?(ot/8-.5)*Se:0),ce+(je>1?(ot/8-.5)*je:0),10.2,.16,3,.16)}for(let I=0;I<11;I++){let ce=-1-I*.98,Se=8.4-(I+1)*.7636;rt(Ue,ce,Se+.1,4.2,.2,1.1),rt(Ue-2.2,ce,Se+1.75,.16,3.4,.16),rt(Ue+2.2,ce,Se+1.75,.16,3.4,.16)}C(c(d,nt,Je))}let w=(U,J,_e,fe,C="#a08c70")=>{let Ne=[],Te=[];for(let ge=0;ge<6;ge++){Ne.push([U(0,ge*2.3,1.2+ge*1.2),_e,.25,1.3,J],[U(0,ge*2.3-1.15,.55+ge*1.2),_e,.2,.9,J]);for(let we of[-_e/2+.4,0,_e/2-.4]){let nt=1.2+ge*1.2;Te.push([U(we,ge*2.3,nt/2),.22,nt,.22,J])}for(let we=1.2-_e/2;we<_e/2;we+=2.1)o()<fe&&a.push(U(we,ge*2.3,1.3+ge*1.2))}c(d,n(C,C[1]==="b"?{metalness:.4,roughness:.4}:{}),Ne),c(d,n("#6f7678",{metalness:.3}),Te)};for(let[U,J,_e]of[[-19,26,.62]])w((fe,C,Ne)=>{let[Te,ge]=e(Jn+9+C,U);return bn(Te+fe*Math.cos(U*xi),ge-fe*Math.sin(U*xi),Ne)},-U*xi,J,_e,"#b9bec2");for(let U=84;U<150;U+=6+o()*9)a.push(l(1,U,z(1,U)+3+o()*3));for(let U=80;U<175;U+=7+o()*10)a.push(l(-1,U,z(-1,U)+3+o()*2));for(let U of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(bn(...e(Jn+4+o()*3,U)));for(let[U,J]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(bn(U,J));{let[U,J]=e(Jn+15,4),_e=[];for(let fe=0;fe<16;fe++){let C=fe/16*6.283;_e.push([bn(U+Math.cos(C)*9,J+Math.sin(C)*7,.5),2.6,1.8,2,o()*3])}c(new Ti(.6,0),n("#8b8984",{flatShading:!0}),_e),c(new us(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([fe,C,Ne])=>[bn(U+fe,J+C,Ne*.6),Ne,Ne,Ne]))}b(...e(Jn+7,1),32);{let U=n("#20272e",{roughness:.25,metalness:.4}),J=n("#17181a"),_e=[],fe=[],C=(Te,ge,we,nt,tt)=>[...re(Te,ge),we,nt,tt],Ne=(Te,ge,we,nt)=>[...e(Jn+20,Te),ge,we,Math.PI-Te*xi+nt];for(let[Te,ge,we,nt,tt]of[Ne(-4.4,"#8f2f2c",0,.06),Ne(-7.3,"#d9dad6",1,-.05),Ne(-11.4,"#2f4f7d",0,.1),Ne(-27.2,"#9aa3a3",1,-.08),Ne(-30.2,"#5f4a34",2,.07),C(243,-196,"#7c2430",0,.86),C(243,-208,"#c8bfa6",1,.74),C(242,-232,"#2d5a47",2,.8),C(243,-243,"#3b4a66",0,.7),C(243,-268,"#b8bcc0",0,.83),C(118,-310,"#6d2f3a",1,-.7),C(131,-309,"#41618c",0,-.86),C(168,-310,"#d6d2c4",2,-.76),C(204,-311,"#7a6a50",0,-.82),C(216,-310,"#2c2f35",1,-.72)]){let ft=(Ge,Re,Ue,Je,rt,I,ce)=>h(bn(Te+Ge*Math.cos(tt)-Re*Math.sin(-tt)*-1,ge+Ge*Math.sin(-tt)*-1*-1+Re*Math.cos(tt),Ue),Je,rt,I,tt,ce),T=n(we,{roughness:.35,metalness:.25}),[x,te,Ze,ze,Le]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][nt];ft(0,0,1+Le/2,5.6,Le,x,T),ft(0,ze,1+Le+te/2,5,te,Ze,U),ft(0,ze,1+Le+te,4.9,.22,Ze-(nt?.7:2.2),T);for(let Ge of[-1,1])for(let Re of[-x*.31,x*.31]){let Ue=bn(Te+Ge*2.6*Math.cos(tt)+Re*Math.sin(-tt),ge+Ge*2.6*Math.sin(tt)+Re*Math.cos(tt),1.05);_e.push([Ue,.5,2.1,2.1,tt])}}c(d,J,_e)}let O=r(256,512,(U,J,_e)=>{U.clearRect(0,0,J,_e);let fe=(C,Ne,Te,ge,we,nt)=>{let tt=C+Math.sin(Te)*ge,ft=Ne-Math.cos(Te)*ge;U.strokeStyle=nt>2?"#a7a096":"#8d867c",U.lineWidth=Math.max(1.6,we),U.lineCap="round",U.beginPath(),U.moveTo(C,Ne),U.lineTo(tt,ft),U.stroke(),nt&&(fe(tt,ft,Te*.5+(o()-.5)*.4,ge*.74,we*.66,nt-1),o()<.85&&fe(Dn(C,tt,.7),Dn(Ne,ft,.7),Te+(o()<.5?-1:1)*(.8+o()*.5),ge*.42,we*.4,nt>2?1:0))};fe(J/2,_e,0,_e*.3,13,4)}),k=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],ee=["#12221a","#1a3023","#24402c","#315538","#42684a"],de=new En(1,1).rotateX(-Math.PI/2),Ce=(U,J)=>new Qt({map:U,alphaTest:.4,side:Lt,color:J}),le=[yh(r,o,k),yh(r,o,ee,.5)],De=[_h(r,o,0),_h(r,o,1),_h(r,o,2),xh(r,o,1),xh(r,o,0),O,xh(r,o,1)].map((U,J)=>({l:[],up:J<3?.6:.5,top:J===5?null:Ce(le[J<3?0:1],"#d6dccd"),m:Ce(U,J===5?"#cfccc4":J>2?"#d3dcd2":"#dadfcf")})),ne=(U,J,_e,fe)=>[[0,0],[fe,0],[-fe,0],[0,fe],[0,-fe]].some(([C,Ne])=>Po(U,J+C,_e+Ne)),ue=(U,J,_e=1)=>se.some(fe=>Math.hypot(U-fe.x,J-fe.y)<fe.r*_e),Q=(U,J,_e)=>N.slice(0,-1).some((fe,C)=>{let Ne=N[C+1],Te=vs(((U-fe[0])*(Ne[0]-fe[0])+(J-fe[1])*(Ne[1]-fe[1]))/((Ne[0]-fe[0])**2+(Ne[1]-fe[1])**2),0,1);return Math.hypot(U-Dn(fe[0],Ne[0],Te),J-Dn(fe[1],Ne[1],Te))<_e}),Me=(U,J)=>{let _e=Math.hypot(U,J),fe=Math.atan2(U,J)/xi,C=m(1,U,J),Ne=S(1,U,J),Te=m(-1,U,J),ge=S(-1,U,J);return _e<47||Math.abs(fe)<=45&&_e<Jn+(fe>6?27:fe<-30?13:15)||Ne>-3&&C>-40&&C<Jn+12&&Ne<(C<60?35:C<84?46:58)||ge>-3&&Te>-34&&Te<Jn+8&&ge<(Te>40&&Te<86?40:27)||ne(ie,U,J,8)||oe.some((we,nt)=>nt&&Math.hypot(U-Dn(we[0],oe[nt-1][0],.5),J-Dn(we[1],oe[nt-1][1],.5))<36)||ne(ve,U,J,4)||ne(Pe,U,J,3)||Q(U,J,17)?!0:Math.abs(U)<22&&J<-26&&J>-52},be=(U,J,_e,fe)=>{let C=_e*[.76,.72,.7,.48,.45,.5,.54][fe];De[fe].l.push([P(U,J,-.6),C,_e,C,o()*6])};for(let U=-480;U<470;U+=12)for(let J=-400;J<500;J+=12){let _e=U+o()*10,fe=J+o()*10;if(Math.hypot(_e,fe-60)>440||Me(_e,fe))continue;let C=S(-1,_e,fe),Ne=m(-1,_e,fe),Te=C>86&&C<235&&Ne>-40&&Ne<215,ge=[[26,0],[-26,0],[0,26],[0,-26]].some(([tt,ft])=>Me(_e+tt,fe+ft));if(ue(_e,fe,1.12)||o()>(ge?.98:Te?.5:.6))continue;if(Te&&o()<.3){be(_e,fe,26+o()*22,5);continue}let we=Math.sin(_e*.021+1.3)+Math.cos(fe*.026-.4),nt=o()<vs(.58+we*.24,.22,.9);be(_e,fe,(nt?84:58)*(.76+o()*.42)*(Te?.74:1),nt?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let U=77,J=()=>(U=U*16807%2147483647)/2147483647;for(let _e=-8;_e>-190;_e-=13)for(let fe=-14;fe<175;fe+=13){let C=_e-J()*9,Ne=fe+J()*9,Te=(-C-Ne)*Zn,ge=(Ne-C)*Zn,[we,nt]=X(C,Ne);if(Te<(ge<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([te,Ze])=>!Po(ke,we+te,nt+Ze))||J()>.8)continue;let tt=J()<.7,ft=(tt?66:50)*(.74+J()*.44),T=tt?[3,4,6][Math.floor(J()*3)]:Math.floor(J()*3),x=ft*[.76,.72,.7,.48,.45,.5,.54][T];De[T].l.push([bn(we,nt,-.6),x,ft,x,J()*6])}}let $e=K1([[bn(0,-106,47),bn(0,66)],[bn(0,-62,31),bn(0,105)]],Jn);for(let U of De){U.l.sort((_e,fe)=>_e[0].lengthSq()-fe[0].lengthSq());let J=$e(U.l);for(let[_e,fe,C]of[[A,U.m,U.l],...U.top?[[de,U.top,U.l.map(([Ne,Te,ge,we,nt])=>[Ne.clone().setY(Ne.y+ge*U.up),Te*.96,1,we*.96,nt])]]:[]]){let Ne=c(_e,fe,C);Ne&&(Ne.renderOrder=1,Ne.frustumCulled=!1,M.push({m:Ne,hide:_e===de?Te=>Te&&Te.E.y>95?J(Te):C.map(()=>!0):J,at:C.map(Te=>Te[0]),was:C.map((Te,ge)=>{let we=new Yt;return Ne.getMatrixAt(ge,we),we})}))}}{let U=r(4096,256,(_e,fe,C)=>{_e.clearRect(0,0,fe,C);for(let[Ne,Te,ge]of[[120,.94,.42],[190,.74,.16]]){for(let we=0;we<Ne;we++){let nt=o()<.55?o()<.5?3:6:Math.floor(o()*3),tt=nt>2?.23:.37,ft=C*Te*(nt>2?.82:.62)*(.82+o()*.38),T=o()*fe;_e.drawImage(De[nt].m.map.image,T-ft*tt,C-ft,ft*tt*2,ft)}_e.globalCompositeOperation="source-atop",_e.fillStyle=`rgba(150,164,160,${ge})`,_e.fillRect(0,0,fe,C),_e.globalCompositeOperation="source-over"}});U.wrapS=Pn,U.repeat.x=2;let J=new Ut(new Wt(470,470,82,72,1,!0),new Qt({map:U,side:Sn,transparent:!0,alphaTest:.3}));J.position.copy(bn(0,60,36)),i.add(J)}{let U=["#22331b","#314624","#425b2f","#55703b","#6a8649"],J=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],_e=(ge,we,nt)=>r(256,128,(tt,ft,T)=>{tt.clearRect(0,0,ft,T);for(let x=0;x<we;x++){let te=o()*2-1,Ze=ft/2+te*ft*.48,ze=T*(.06+.8*Math.abs(te)**2.6+.1*Math.sin(te*9+1)*(1-te*te)+o()*nt),Le=Dn(ze,T,o()),Ge=.86-(Le-ze)/(T-ze)*.8+(o()-.5)*.45;tt.fillStyle=ge[vs(Math.floor(Ge*5),0,4)],tt.fillRect(Ze,Le,1.6+o()*3.4,1.4+o()*2.6)}}),fe=r(256,256,(ge,we,nt)=>{ge.clearRect(0,0,we,nt);for(let tt=0;tt<90;tt++){let ft=we*(.12+o()*.76),T=nt*(.55+o()*.4),x=(o()-.5)*26;ge.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],ge.lineWidth=1.4+o()*1.6,ge.beginPath(),ge.moveTo(ft,nt),ge.quadraticCurveTo(ft+x*.2,nt-T*.6,ft+x,nt-T),ge.stroke(),tt%9===0&&(ge.strokeStyle="#5d4029",ge.lineWidth=6,ge.lineCap="round",ge.beginPath(),ge.moveTo(ft+x,nt-T+4),ge.lineTo(ft+x*.94,nt-T+28),ge.stroke())}}),C=[],Ne=[],Te=[];for(let ge=-330;ge<330;ge+=6)for(let we=-230;we<330;we+=6){let nt=ge+o()*6,tt=we+o()*6;if(Me(nt,tt)||ue(nt,tt,.95)||Math.hypot(nt,tt)<58)continue;let ft=[[13,0],[-13,0],[0,13],[0,-13]].some(([x,te])=>Me(nt+x,tt+te)),T=o();if(!(T>(ft?.62:.3)))if(T>(ft?.4:.1)){let x=1.5+o()*1.1,te=5+o()*5;Ne.push([P(nt,tt,-.15),te,x,te,o()*6])}else{let x=2.6+o()*2.8,te=x*(1.7+o()*.8);C.push([P(nt,tt,-.2),te,x,te,o()*6])}}for(let ge of se)for(let we=0;we<13;we++){let nt=o()*6.283,tt=.9+o()*.3,ft=Math.cos(nt)*ge.r*tt,T=Math.sin(nt)*ge.q*tt*1.15,x=3.4+o()*2;Te.push([P(ge.x+ft*Math.cos(-ge.t)-T*Math.sin(-ge.t),ge.y+ft*Math.sin(-ge.t)+T*Math.cos(-ge.t),-.2),x,x,x,o()*6])}for(let[ge,we,nt,tt]of[[C,U,2600,.1],[Ne,J,1900,.3]]){c(A,Ce(_e(we,nt,tt),"#d2d6c6"),ge);let ft=Ce(yh(r,o,we,.34),"#d2d6c6");c(de,ft,ge.flatMap(([T,x,te,Ze,ze])=>[[T.clone().setY(T.y+te*.34),x*1.04,1,Ze*1.04,ze],[T.clone().setY(T.y+te*.84),x*.66,1,Ze*.66,ze+1]]))}c(A,Ce(fe,"#cfccba"),Te)}}function Ff({poly:i,disc:e,F3:t,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,p)=>{s.save(),i(u),s.clip(),p(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),t(1,200,25),t(1,1,28),...f,t(-1,1,25.4),t(-1,200,5.5)],c),e(0,46,50,l);for(let u of[-1,1]){let p=u>0?27.6:21,d=u>0?47:50;i([t(u,0,-1),t(u,60,-1),t(u,68.5,2.2),t(u,66.6,4.2),t(u,d,p),t(u,0,u>0?28:25.2)],l)}h([t(1,40,0),t(1,40,28),t(1,1,28),...f,t(-1,1,25.4),t(-1,40,25),t(-1,40,0),[0,40]],()=>{e(0,0,13,l),e(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([t(u,17,6.2),t(u,17,12.2),t(u,50,12.2),t(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(p,d)=>[Math.cos(d*5*xi)*50,46+Math.sin(d*5*xi)*50]),()=>h([t(1,-4,3.3),t(1,130,3.3),[0,180],t(-1,130,3.3),t(-1,-4,3.3)],()=>e(...u,11,l)));e(0,0,13,l),e(0,46,6.2,l)}var Jt=Math.PI/180,Dt=(i,e,t=0)=>new K(i,t,-e),an=(i,e)=>[Math.sin(e*Jt)*i,Math.cos(e*Jt)*i],Of=i=>()=>(i=i*16807%2147483647)/2147483647,pn=(i,e,t)=>i+(e-i)*t,Bs=i=>i*i*(3-2*i),vn=(i,e,t)=>Math.max(e,Math.min(t,i));function ni(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _r(n);return s.colorSpace=Vn,s.anisotropy=8,s}function Q1({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:p,glow:d,clock:S,mix:m}){let g=N=>{let X=0;for(;X<l.length-2&&N>l[X+1].d;)X++;return X},M=N=>!c.seats[g(N)],A=N=>h(N)+(M(N)?12:f(N,c.berm)?50:56),b=new Yt,D=new Hn,E=new K(0,1,0),_=(N,X,me)=>{let se=new ei(N,X,me.length);return me.forEach(([Oe,z,L,w,O=0],k)=>se.setMatrixAt(k,b.compose(Oe,D.setFromAxisAngle(E,O),new K(z,L,w)))),se.castShadow=!1,i.add(se),se},R=(N,X,me,se)=>{let Oe=Math.max(1,Math.round((X-N)*Jt*240/me));for(let z=0;z<=Oe;z++)se(m(N,X,z/Oe),z)},H=(N,X,me)=>n(new Ps(new ji(N),Math.max(12,N.length*3),X,6),me,!1,!1),P=(N,X=.22)=>s(N,{emissive:N,emissiveIntensity:X}),re=(N,X,me,se,Oe,z=30)=>{let L=Math.max(3,Math.round(me/9)),w=Math.max(2,Math.round(se/11)),O=(ue,Q,Me,be)=>{for(let $e=0;$e<L;$e++)for(let U=0;U<w;U++){let J=($e+.3)*Q/L,_e=(U+.28)*Me/w,fe=Q/L*.4,C=Me/w*.5;be(J,_e,fe,C,($e*7+U*13+Math.round(me))%5<3)}},k=o(512,256,(ue,Q,Me)=>{u(ue,Q,Me,Oe,7),O(ue,Q,Me,(be,$e,U,J,_e)=>{ue.fillStyle="#d8cdb8",ue.fillRect(be-3,$e-3,U+6,J+6),ue.fillStyle=_e?"#ffd99a":"#1c2430",ue.fillRect(be,$e,U,J)}),ue.fillStyle="rgba(0,0,0,.35)",ue.fillRect(0,0,Q,6)}),ee=o(512,256,(ue,Q,Me)=>{ue.fillStyle="#150c08",ue.fillRect(0,0,Q,Me),O(ue,Q,Me,(be,$e,U,J,_e)=>{_e&&(ue.fillStyle="#ffcf86",ue.fillRect(be,$e,U,J))})}),de=new Kt({map:k,roughness:.9,emissive:"#fff",emissiveMap:ee,emissiveIntensity:.75}),Ce=s("#2b2320"),le=new Ut(new ln(me,se,z),[de,de,Ce,Ce,de,de]),[De,ne]=t(X+z/2,N);return le.position.copy(e(De,ne,se/2-.5)),le.rotation.y=-N*Jt,i.add(le),le},ie=(N,X,me,se,Oe=-.2)=>{let z=[];for(let w=N;w<X;w+=3){let O=Math.min(X,w+3),k=(ee,de)=>e(...t(ee===null?h(Math.max(-45,Math.min(45,de)))+12:ee,de),Oe);z.push([k(me,w),k(me,O),k(se,O),k(se,w)])}let L=o(256,256,(w,O)=>{w.fillStyle="#16344f",w.fillRect(0,0,O,O);for(let k=0;k<420;k++)w.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][k%3],w.fillRect(a()*O,a()*O,8+a()*34,1.5)});L.wrapS=L.wrapT=Pn,n(r(z,w=>[w,0,w+1,6]),new Kt({map:L,emissive:"#fff",emissiveMap:L,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Lt}),!1,!1)},oe=(N,X,me,se,Oe,z,L)=>{let w=new dn,O=[],k=[],ee=360,de=new Bt(me),Ce=new Bt("#c9d3ea"),le=null;for(let ne=0;ne<=ee;ne++){let ue=m(se,Oe,ne/ee),Q=ne/ee*15,Me=X*(.45+.3*Math.sin(Q*1.7+1)*Math.sin(Q*.9)+z*(.24*Math.abs(Math.sin(Q*4.3))+.13*Math.abs(Math.sin(Q*9.1+2))+.1*a())),be=[ue,Math.max(4,Me)];if(le){let $e=e(...t(N,le[0]),-5),U=e(...t(N,ue),-5),J=e(...t(N,le[0]),le[1]),_e=e(...t(N,ue),be[1]),fe=X*.52,C=L?[Math.max(-4,Math.min(le[1],fe+a()*X*.1)),Math.max(-4,Math.min(be[1],fe+a()*X*.1))]:[le[1],be[1]],Ne=e(...t(N,le[0]),C[0]),Te=e(...t(N,ue),C[1]);for(let[ge,we]of[[[$e,U,Te,$e,Te,Ne],de],[[Ne,Te,_e,Ne,_e,J],Ce]])for(let nt of ge)O.push(nt.x,nt.y,nt.z),k.push(we.r,we.g,we.b)}le=be}w.setAttribute("position",new Vt(O,3)),w.setAttribute("color",new Vt(k,3));let De=new Ut(w,new Qt({vertexColors:!0,side:Lt,fog:!1}));De.renderOrder=-1,i.add(De)},ve=(N,X,me)=>{let se=[],Oe=[];if(R(N,X,me==="palm"?11:me==="pine"?7:11,(L,w)=>{let O=A(L)+3+a()*9,k=L+(a()-.5)*1.2,[ee,de]=t(O,k),Ce=(M(L),0),le=!M(L),De=me==="palm"?(le?52:30)+a()*9:me==="pine"?(le?46:26)+a()*10:(le?42:20)+a()*5;if(me==="pine"){se.push([e(ee,de,De*.1),.8,De*.2,.8]);for(let[ne,ue,Q]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])Oe.push([e(ee,de,De*ne),De*ue,De*Q,De*ue,a()*6])}else if(me==="palm"){se.push([e(ee,de,De/2),.7,De,.7]);for(let ne=0;ne<9;ne++)Oe.push([e(ee,de,De),1,1,1,ne*.7+a()*.3])}else{se.push([e(ee,de,De*.3),.9,De*.6,.9]);for(let ne=0;ne<9;ne++)Oe.push([e(ee+(a()-.5)*13,de+(a()-.5)*9,De*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new Wt(.8,1,1,6),s(me==="palm"?"#7a6248":"#4b3626"),se),me==="pine")_(new Cs(1,1,8),P("#1f4a2a",.28),Oe);else if(me==="palm"){let L=[];for(let w=0;w<5;w++){let O=w/5,k=(w+1)/5,ee=(de,Ce)=>new K(de*9.5,1.6*Math.sin(de*2.6)-de*de*5,Ce*1.25*Math.sin(Math.PI*Math.min(.97,de+.08)));L.push([ee(O,-1),ee(k,-1),ee(k,1),ee(O,1)])}_(r(L),s("#3d7a35",{side:Lt,emissive:"#3d7a35",emissiveIntensity:.3}),Oe)}else _(new us(1,1),P("#e9a3bd",.3),Oe)},Fe=(N,X)=>{let me=P(X,.35),se=420,Oe=(de,Ce)=>{let[le,De]=t(se,N),ne=N*Jt;return e(le+de*Math.cos(ne),De-de*Math.sin(ne),Ce)},z=150;for(let de of[-60,60])n(new ln(7,92,7),me,!1,!1).position.copy(Oe(de,46));let L=de=>{let Ce=Math.abs(de);return Ce<=60?30+60*(Ce/60)**2:90-62*((Ce-60)/90)},w=[];for(let de=-z;de<=z;de+=10)w.push(Oe(de,L(de)));H(w,1.5,me);let O=n(new ln(z*2,4,9),me,!1,!1);O.position.copy(Oe(0,26)),O.rotation.y=-N*Jt;let k=[],ee=[];for(let de=-z+8;de<z;de+=8){let Ce=L(de)-26;Ce>2&&k.push([Oe(de,26+Ce/2),.5,Ce,.5]),ee.push([Oe(de,L(de)+1),1,1,1])}_(new ln(1,1,1),me,k),_(new _n(1,6,5),new Qt({color:"#ffe2a8",fog:!1}),ee)},Be=[],Pe={hills:N=>oe(1250,N*1.5,"#33304a",-178,178,.25),mountains:(N,X="#3a3f63",me=1)=>{oe(1500,N*1.7,X,-178,178,1,me),oe(1300,N*.62,"#2b2d49",-178,178,.5)},brick:(N,X,me,se,Oe)=>re(N,Math.max(X,h(Math.max(-45,Math.min(45,N)))+(M(N)?14:58)),me,se,Oe),flats:(N,X)=>{let me=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],se=0;R(N,X,40,Oe=>{let z=48+a()*10,L=h(Oe)+62;re(Oe,L,36,z,me[se++%5],26);let w=[];for(let O=0;O<4;O++){let k=(ee,de,Ce)=>{let[le,De]=t(L+6+de*4,Oe),ne=Oe*Jt;return e(le+ee*Math.cos(ne),De-ee*Math.sin(ne),z-.5+Ce)};w.push([k(-14,O,O*2.2),k(14,O,O*2.2),k(14,O+1,O*2.2),k(-14,O+1,O*2.2)],[k(-14,O+1,O*2.2),k(14,O+1,O*2.2),k(14,O+1,O*2.2+2.2),k(-14,O+1,O*2.2+2.2)])}n(r(w),s(c.colors.seat,{side:Lt}),!1,!1)})},palms:(N,X)=>ve(N,X,"palm"),pines:(N,X)=>ve(N,X,"pine"),blossoms:(N,X)=>ve(N,X,"blossom"),rocks:N=>{let X=[];for(let se=0;se<46;se++){let Oe=a(),z=N+(a()-.5)*13,L=A(z)-(M(z)?6:0)+a()*16,w=(M(z)?3:34)+(1-Math.abs(z-N)/6.5)*17*Oe,O=4+a()*5;X.push([e(...t(L,z),w),O,O*.8,O,a()*6])}_(new Ti(1,0),s("#7d6a58",{flatShading:!0}),X),n(new Cs(23,M(N)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(A(N)+15,N),M(N)?9:24)),Pe.jet(N,3,M(N)?24:58,0,A(N)-(M(N)?4:2))},jet:(N,X,me,se,Oe)=>{for(let z=0;z<X;z++){let L=N+(X>1?(z/(X-1)-.5)*(se||3.4):0);Be.push([e(...t(Oe??A(L)+4,L),0),me])}},fountain:(N,X)=>{let me=[];for(let z=N;z<X;z+=2){let L=Math.min(X,z+2),w=3;me.push([e(...t(h(z)+3,z),w),e(...t(h(L)+3,L),w),e(...t(h(L)+34,L),w+2),e(...t(h(z)+34,z),w+2)])}n(r(me),new Kt({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Lt,roughness:.2}),!1,!1);let se=(X-N)*Jt*200,Oe=Math.max(3,Math.round(se/9));for(let z=0;z<Oe;z++){let L=m(N+1,X-1,z/(Oe-1));Be.push([e(...t(h(L)+14,L),3),17+9*Math.sin(z*1.4)**2])}},water:(N,X)=>ie(N,X,null,900),pool:N=>{let X=h(N),me=ke(N)+.3,se=(L,w,O=me)=>e(...t(X+w,N+L),O),Oe=[[se(-4.4,1.5),se(4.4,1.5),se(4.4,30),se(-4.4,30)]];n(r(Oe),s("#c9b79a",{side:Lt}),!1),n(r([[se(-3,5,me+.3),se(3,5,me+.3),se(3,17,me+.3),se(-3,17,me+.3)]]),new Qt({color:"#39c3ee",side:Lt}),!1,!1),n(r([[se(-4.4,30,0),se(4.4,30,0),se(4.4,30,16),se(-4.4,30,16)]]),s("#8d6a4c",{side:Lt}),!1);let z=[];for(let L=0;L<7;L++)z.push([se(-4+L*1.3,22,me+4),2.6,1.3,2.6]);_(new Cs(1,1,10),P("#e8ddc4",.3),z)},stacks:N=>{for(let Oe of[-3,3]){let z=A(N)+16,[L,w]=t(z,N+Oe);n(new Wt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(L,w,31));for(let k of[50,62])n(new Wt(4,3.1,4,16),P("#c8423a",.3),!1).position.copy(e(L,w,k))}let[X,me]=t(A(N)+16,N),se=n(new ln(44,13,12),P("#d9d3c4",.25),!0);se.position.copy(e(X,me,7.5)),se.rotation.y=-N*Jt},truss:()=>{let N=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),X=(z,L,w)=>{let O=[];for(let k=0;k<=24;k++){let ee=k/24*2-1;O.push(e(ee*250,z-60*ee*ee,46+L*(1-ee*ee)))}return H(O,w,N),O},me=[];for(let z=0;z<4;z++)me.push([X(272+z*22,34+z*9,1.3),X(272+z*22,26+z*9,.8)]);let se=[];for(let[z,L]of me)for(let w=1;w<24;w++){let O=z[w],k=L[w+(w%2?0:-1)],ee=O.distanceTo(k),de=new Ut(new Wt(.5,.5,ee,5),N);de.position.copy(O).add(k).multiplyScalar(.5),de.quaternion.setFromUnitVectors(E,O.clone().sub(k).normalize()),i.add(de)}let Oe=[];for(let z=0;z<3;z++)for(let L=0;L<24;L++)Oe.push([me[z][0][L],me[z][0][L+1],me[z+1][0][L+1],me[z+1][0][L]]);n(r(Oe),s("#3a4658",{side:Lt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let z of[-1,1])n(new ln(16,58,60),s("#4b5566"),!1,!1).position.copy(e(z*252,240,28))},fan:()=>{let N=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),X=330,me=170,se=[];for(let z=0;z<=30;z++){let L=Math.PI*z/30;se.push(e(Math.cos(L)*me*1.25,X,34+Math.sin(L)*me*.72))}H(se,3,N);let Oe=[];for(let z=0;z<30;z++)Oe.push([e(0,X+1,34),se[z],se[z+1],e(0,X+1,34)]);n(r(Oe),new Qt({color:"#2b3f5c",side:Lt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let z=0;z<=30;z+=2.5){let L=se[Math.round(z)];H([e(0,X-1,34),e(0,X-1,34).lerp(L,.5),L],1.1,N)}for(let z of[.4,.7])H(se.map(L=>e(0,X-1,34).lerp(L,z)),.8,N)},dome:()=>{let N=new Ut(new _n(330,36,14,0,6.284,0,1.5),new Qt({color:"#8e97a6",side:Sn,fog:!1}));N.scale.y=.58,N.position.copy(e(0,100,0)),i.add(N);let X=new Ut(new _n(327,36,14,0,6.284,0,1.5),new Qt({color:"#5c6675",wireframe:!0,fog:!1}));X.scale.y=.58,X.position.copy(N.position),i.add(X);let me=new Ut(new Wt(322,322,72,48,1,!0),new Qt({color:"#39424f",side:Sn,fog:!1}));me.position.copy(e(0,100,20)),i.add(me);for(let[se,Oe]of[[205,118],[150,138]]){let z=[];for(let L=0;L<=48;L++)z.push(e(Math.cos(L/24*Math.PI)*se,100+Math.sin(L/24*Math.PI)*se,Oe));H(z,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let N=o(256,128,(se,Oe,z)=>{se.clearRect(0,0,Oe,z),se.fillStyle="#f4f6fa",se.fillRect(0,0,Oe,26),se.beginPath(),se.moveTo(0,26),se.lineTo(0,120),se.quadraticCurveTo(Oe*.06,60,Oe*.25,52),se.quadraticCurveTo(Oe*.45,46,Oe*.5,70),se.quadraticCurveTo(Oe*.55,46,Oe*.75,52),se.quadraticCurveTo(Oe*.94,60,Oe,120),se.lineTo(Oe,26),se.fill(),se.globalCompositeOperation="destination-out";for(let L=0;L<8;L++)se.fillRect(10+L*31,31,17,13);se.globalCompositeOperation="source-over"});N.wrapS=Pn;let X=[],me=[];for(let se=-45;se<45;se+=3){let Oe=(L,w)=>e(...t(h(L)+49,L),w),z=(c.hiTop||34)+21;X.push([Oe(se,z-12),Oe(se+3,z-12),Oe(se+3,z),Oe(se,z)]),me.push([Oe(se,z/2),.6,z,.6])}n(r(X,se=>[se*.5,0,se*.5+.5,1]),new Kt({map:N,transparent:!0,alphaTest:.4,side:Lt,emissive:"#fff",emissiveMap:N,emissiveIntensity:.38}),!1,!1),_(new ln(1,1,1),s("#d9dfe8"),me)},zigzag:(N,X)=>{let me=[],se=Math.round((X-N)/2.6),Oe=[];for(let z=0;z<se;z++){let L=m(N,X,z/se),w=m(N,X,(z+1)/se),O=ee=>40+(ee%2?6:0),k=(ee,de,Ce)=>e(...t(h(ee)+de,ee),O(Ce)+(de-22)*.1);me.push([k(L,22,z),k(w,22,z+1),k(w,52,z+1),k(L,52,z)]),z%2===0&&Oe.push([e(...t(h(L)+47,L),21),.7,42,.7])}n(r(me),s("#e6e9ee",{side:Lt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new Wt(1,1,1,6),s("#c9d0da"),Oe)},span:Fe,arch:N=>{let[X,me]=t(640,N),se=[];for(let Oe=0;Oe<=40;Oe++){let z=Oe/40*2-1,L=150*(1-(Math.cosh(z*2.1)-1)/(Math.cosh(2.1)-1));se.push(e(X+z*78,me,L))}n(new Ps(new ji(se),90,4.2,3),new Kt({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:N=>{let[X,me]=t(620,N),se=P("#b9c0ca",.35),Oe=(z,L,w,O,k=se)=>{n(new Wt(z,L,w,18),k,!1,!1).position.copy(e(X,me,O))};Oe(2.6,7,116,58),Oe(11,7,7,117),Oe(11,11,4,122,new Qt({color:"#ff6a5a",fog:!1})),Oe(6,10,5,127),Oe(1.8,2.6,24,141),Oe(.4,1.2,28,166)},pins:N=>{let X=c.board[1],me=(c.board[2]||47)+12,se=N*Jt,Oe=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let z=0;z<7;z++){let L=(z-3)*8.4,[w,O]=t(X,N),k=e(w+L*Math.cos(se),O-L*Math.sin(se),me+8);n(new Wt(.3,.3,8,6),p,!1,!1).position.copy(k).setY(me+4);let de=new hs;for(let le=0;le<16;le++){let De=le/16*6.283,ne=le%2?1.5:3.7;de[le?"lineTo":"moveTo"](Math.cos(De)*ne,Math.sin(De)*ne)}let Ce=n(new fo(de),new Qt({color:Oe[z],side:Lt,fog:!1}),!1,!1);Ce.position.copy(k),Ce.rotation.y=-se}}};Object.assign(Pe,{flag:N=>{let[X,me]=t(h(N)+74,N);n(new Wt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(X,me,34));let Oe=o(190,100,(O,k,ee)=>{for(let de=0;de<13;de++)O.fillStyle=de%2?"#f2f2f0":"#b0273a",O.fillRect(0,de*ee/13,k,ee/13+1);O.fillStyle="#1f2f63",O.fillRect(0,0,k*.4,ee*7/13),O.fillStyle="#fff";for(let de=0;de<9;de++)for(let Ce=de%2;Ce<11;Ce+=2)O.fillRect(4+Ce*6.4,3.5+de*5.4,2.6,2.6)}),z=new En(19,10,14,1),L=z.attributes.position;for(let O=0;O<L.count;O++)L.setZ(O,Math.sin((L.getX(O)+9.5)*.6)*.7);z.computeVertexNormals(),n(z,new Kt({map:Oe,side:Lt,emissive:"#fff",emissiveMap:Oe,emissiveIntensity:.28}),!1,!1).position.copy(e(X+9.8,me,62))},pens:(N,X)=>{let me=(c.seats[g((N+X)/2)]?.[0]||11)-.6,se=(k,ee,de)=>e(...t(h(k)+1.2+(me-1.2)*ee,k),de),Oe=(k,ee,de)=>{let Ce=[];for(let le=N;le<X-.01;le+=1.5){let De=Math.min(X,le+1.5);Ce.push([se(le,k,de),se(De,k,de),se(De,ee,de),se(le,ee,de)])}return Ce};n(r(Oe(0,1,.1)),s("#7d5236",{side:Lt}),!1),n(r(Oe(.3,.72,.18)),s("#356b26",{side:Lt}),!1);let z=(N+X)/2,L=n(r([[se(z,0,0),se(z,1,0),se(z,1,5),se(z,0,2.6)]]),s("#1f5a40",{side:Lt}),!1),w=[];for(let k of[-1,1])for(let ee=0;ee<6;ee++)w.push([se(z+k*(3+ee*.8),.86,.9),1.1,1.8,1]);_(new Wt(.42,.5,1,8),s("#e4e8ee"),w);let O=w.map(([k])=>[k.clone().setY(2.1),1,1,1]);_(new _n(.36,8,6),s("#c98f68"),O);for(let k of[-1,1]){let ee=n(new _n(3,16,6,0,7,0,1.2),s("#96633f"),!1);ee.scale.set(1,.12,.8),ee.position.copy(se(z+k*5.4,.5,0))}},ladder:()=>{let N=l[0],X=l[1],me=.085,[se,Oe]=t(N.r,N.d),[z,L]=t(X.r,X.d),w=Math.hypot(z-se,L-Oe),O=(z-se)/w,k=(L-Oe)/w,ee=k,de=-O,Ce=ee*-se+de*-Oe>0?1:-1,le=(Me,be)=>e(se+O*(w*me+Me)+ee*Ce*.35,Oe+k*(w*me+Me)+de*Ce*.35,be),De=N.h1,ne=[];for(let Me of[-.7,.7])ne.push([le(Me,De*.66),.16,De*.68,.16]);_(new ln(1,1,1),s("#dfe8e2"),ne);let ue=Math.atan2(k,O),Q=[];for(let Me=De*.34;Me<De;Me+=.95)Q.push([le(0,Me),1.4,.11,.11,ue]);_(new ln(1,1,1),s("#dfe8e2"),Q)},backwall:(N,X)=>{let me=[],se=[],Oe=[],z=w=>{let O=c.seats[g(w)];return[h(w)+O[1]+.4,O[3]]};for(let w=N;w<X-.01;w+=1.5){let O=Math.min(X,w+1.5),[k,ee]=z(w),[de,Ce]=z(O-.01),le=(De,ne,ue)=>e(...t(ne,De),ue);me.push([le(w,k,0),le(O,de,0),le(O,de,Ce+6),le(w,k,ee+6)]),se.push([le(w,k-.5,ee+6.05),le(O,de-.5,Ce+6.05),le(O,de+.7,Ce+6.05),le(w,k+.7,ee+6.05)]),Oe.push([le(w,k-.15,ee+3),.35,6,.35,w*Jt])}n(r(me),s("#35705a",{side:Lt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(se),s("#5d9a80",{side:Lt}),!1),_(new ln(1,1,1),s("#2b5a48"),Oe);let L=(w,O,k,ee,de,Ce=512)=>{let[le,De]=z(w),ne=o(Ce,Math.round(Ce*k/O),de),ue=new In,Q=new Ut(new ln(O+.8,k+.8,1),s("#1b3a2e")),Me=new Ut(new En(O,k),new Qt({map:ne,fog:!1}));Me.position.z=.56,ue.add(Q,Me),ue.position.copy(e(...t(le+3,w),De+6+ee+k/2)),ue.lookAt(e(0,0,30)),i.add(ue);for(let be of[-O*.36,O*.36]){let[$e,U]=t(le+3.6,w),J=w*Jt;n(new Wt(.4,.5,De+6+ee,8),p,!1,!1).position.copy(e($e+be*Math.cos(J),U-be*Math.sin(J),(De+6+ee)/2))}};L(-4.6,22,11,3.5,(w,O,k)=>{w.fillStyle="#071224",w.fillRect(0,0,O,k),w.textBaseline="middle",w.fillStyle="#f5a623",w.font=`400 ${k*.2}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="center",w.fillText("LINE SCORE",O/2,k*.15),w.fillStyle="#fff",["GUEST","HOME"].forEach((ee,de)=>{let Ce=k*(.46+de*.3);w.font=`400 ${k*.22}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="left",w.fillText(ee,O*.06,Ce),w.textAlign="center",["3 7 0","4 8 1"][de].split(" ").forEach((le,De)=>{w.fillStyle=De?"#fff":"#f5a623",w.fillText(le,O*(.62+De*.14),Ce),w.fillStyle="#fff"})})}),L(20.5,17,7,1.2,(w,O,k)=>{w.fillStyle="#0d1f3c",w.fillRect(0,0,O,k),w.strokeStyle="#f5a623",w.lineWidth=9,w.strokeRect(9,9,O-18,k-18),w.textAlign="center",w.textBaseline="middle",w.font=`400 ${k*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillStyle="#fff",w.fillText("CAGE NIGHT",O/2,k*.54)}),L(29.5,17,7,1.2,(w,O,k)=>{w.fillStyle="#f2efe2",w.fillRect(0,0,O,k),w.fillStyle="#b0273a",w.textAlign="center",w.textBaseline="middle",w.font=`400 ${k*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillText("HIT IT HERE",O/2,k*.54)})},redseat:N=>{let X=c.seats[g(N)];if(!X)return;let me=.62,se=n(new ln(1.7,1.9,1.5),new Qt({color:"#e0202c"}),!1,!1);se.position.copy(e(...t(h(N)+m(X[0],X[1],me),N),m(X[2],X[3],me)+1.1)),se.rotation.y=-N*Jt}});let ke=N=>{let X=g(N);return Math.max(l[X].h1,l[X+1].h0)};for(let[N,...X]of c.props)Pe[N]?.(...X);if(Be.length){let N=new Qt({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:wi});N.onBeforeCompile=se=>{se.uniforms.clock=S,se.vertexShader=`uniform float clock;
`+se.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let X=new Wt(.35,1,1,8,6,!0);X.translate(0,.5,0),_(X,N,Be.map(([se,Oe])=>[se,1.1,Oe,1.1]));let me=Be.map(([se,Oe])=>{let z=new Es(new os({map:d,color:"#9fd4ff",transparent:!0,opacity:.32,blending:wi,depthWrite:!1}));return z.scale.set(11,Oe*.9,1),z.position.copy(se),z.position.y+=Oe*.55,z});i.add(...me)}}function j1({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(le=>le[0]==="dome"))return h;let f=Of((a.seed||11)+77),u=a.city??.7,p=(a.props||[]).filter(le=>le[0]==="water"),d=(a.props||[]).filter(le=>le[0]==="brick"||le[0]==="flats"),S=(a.props||[]).filter(le=>le[0]==="span"),m=(a.props||[]).filter(le=>le[0]==="arch"||le[0]==="needle"),g=.32,M=Math.cos(g),A=Math.sin(g),b=132,D=88,E=24,_={clippingPlanes:[c]},R=[[o[0],-45],[o.at(-1),45]].map(([le,De])=>t(le.r*1.12,De)),H=(le,De,[ne,ue])=>{let Q=vn((le*ne+De*ue)/(ne*ne+ue*ue),0,1);return Math.hypot(le-ne*Q,De-ue*Q)},P=(le,De,ne=0)=>{let ue=Math.hypot(le,De),Q=Math.atan2(le,De)/Jt,Me=Math.abs(Q),be=a.boston&&Q>-37&&Q<-9;return ue>1130||!be&&R.some($e=>H(le,De,$e)<150+ne)||Me<=50&&ue<l(vn(Q,-45,45))+(be?34:80)+ne||be&&[[-128,158],[-62,232]].some(([$e,U])=>Math.hypot(le-$e,De-U)<19)||p.some(([,$e,U])=>Q>$e-1&&Q<U+1&&ue<915)||d.some(([$e,U,J])=>$e==="flats"?Q>U-4&&Q<J+4&&ue<l(vn(Q,-45,45))+116:Me<=60&&Math.abs(Q-U)<22&&ue<370)||m.some($e=>{let[U,J]=t($e[0]==="arch"?640:620,$e[1]);return Math.hypot(le-U,De-J)<($e[0]==="arch"?96:34)})?!1:!S.some($e=>Math.abs(Q-$e[1])<24&&Math.abs(ue-420)<34)},re=new Yt,ie=new Hn,oe=new K(0,1,0),ve=new Bt,Fe=(le,De)=>[le*M-De*A,le*A+De*M],Be=(le,De,ne,ue)=>{if(!ne.length)return;let Q=new ei(le,De,ne.length);ne.forEach(([Me,be,$e,U,J,_e,fe,C],Ne)=>{Q.setMatrixAt(Ne,re.compose(e(Me,be,$e),ie.setFromAxisAngle(oe,fe),new K(U,J,_e))),ue&&Q.setColorAt(Ne,ve.set(C))}),i.add(Q),ne.close&&h.push(Q)},Pe=[],ke=[],N=[],X=[],me=[],se=9,Oe=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],z=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let le=-se;le<=se;le++)for(let De=-13;De<=13;De++){let ne=f()<.05+.1*(1-u),ue=4,Q=2,Me=(b-E)/ue,be=(D-E)/Q;for(let $e=0;$e<ue;$e++)for(let U=0;U<Q;U++){let[J,_e]=Fe(le*b+($e+.5)*Me-(b-E)/2,De*D+(U+.5)*be-(D-E)/2),fe=Math.hypot(J,_e);if(!P(J,_e)){f();continue}if(ne||f()<.1*(1.4-u)){for(let nt=0;nt<3;nt++){let tt=5+f()*4;X.push([J+(f()-.5)*Me,_e+(f()-.5)*be,tt*.95+2,tt,tt*1.05,tt,f()*6,["#24482b","#2c5530","#1d3d28"][nt]])}continue}let C=vn((fe-420)/560,0,1),Ne=f()<.1+C*(.25+.6*u),Te=Ne?30+f()**1.8*(26+74*C*(.35+u)):15+f()*13,ge=Me-1.5-f()*3,we=be-3-f()*5;(Ne?ke:Pe).push([J,_e,Te/2-.5,ge,Te,we,g,(Ne?z:Oe)[Math.floor(f()*(Ne?5:7))]]),!Ne&&f()<.62&&N.push([J,_e,Te-.5,ge+1.4,5+f()*4,we+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[$e,U]of[[-b/2,-D/2],[0,-D/2],[-b/2,0],[b/4,-D/2],[-b/4,-D/2]]){let[J,_e]=Fe(le*b+$e,De*D+U);if(P(J,_e,6)&&(me.push(e(J,_e,11)),f()<.75)){let fe=4.2+f()*3,[C,Ne]=Fe(le*b+$e+9,De*D+U+9);X.push([C,Ne,fe+2.5,fe,fe*1.1,fe,0,"#28502e"])}}}let L=(le,De,ne)=>r(256,256,(ue,Q)=>{ue.fillStyle="#000",ue.fillRect(0,0,Q,Q);for(let Me=0;Me<De;Me++)for(let be=0;be<le;be++)f()<ne&&(ue.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],ue.globalAlpha=.35+f()*.65,ue.fillRect((be+.28)*Q/le,(Me+.26)*Q/De,Q/le*.44,Q/De*.5));ue.globalAlpha=1}),w=(le,De,ne,ue)=>new Kt({roughness:.9,emissive:"#fff",emissiveMap:L(le,De,ne),emissiveIntensity:ue,..._}),O=new Kt({color:"#8b8794",roughness:1,..._}),k=new ln(1,1,1),ee=le=>[le,le,O,O,le,le],de=([le,De])=>{let ne=Math.atan2(le,De)/Jt;return!!a.boston&&ne>-40&&ne<-6&&Math.hypot(le,De)<l(ne)+96},Ce=(le,De,ne)=>{Be(le,De,ne.filter(Q=>!de(Q)),!0);let ue=ne.filter(de);ue.close=!0,Be(le,De,ue,!0)};Ce(k,ee(w(4,3,.5,.8)),Pe),Ce(k,ee(w(7,11,.34,.6)),ke);{let le=new dn,De=[-.5,0,.5],ne=[.5,0,.5],ue=[.5,0,-.5],Q=[-.5,0,-.5],Me=[-.5,1,0],be=[.5,1,0];le.setAttribute("position",new Vt([De,ne,be,De,be,Me,ue,Q,Me,ue,Me,be,ne,ue,be,Q,De,Me].flat(),3)),le.computeVertexNormals(),Ce(le,new Kt({roughness:.95,..._}),N)}Ce(new us(1,1),new Kt({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),X),me.length&&i.add(new Rs(new dn().setFromPoints(me),new ls({color:"#ffc67a",size:7,map:e_(r),transparent:!0,depthWrite:!1,blending:wi,..._})));{let le=r(528,352,(Q,Me,be)=>{let $e=Me/b;Q.fillStyle="#262a36",Q.fillRect(0,0,Me,be),Q.fillStyle="#39403c",Q.fillRect(E/2*$e,E/2*$e,Me-E*$e,be-E*$e),Q.strokeStyle="#5a5d68",Q.lineWidth=6,Q.strokeRect(E/2*$e,E/2*$e,Me-E*$e,be-E*$e),Q.fillStyle="rgba(240,205,130,.5)";for(let U=0;U<12;U++)Q.fillRect(U*Me/12,-1,Me/26,3),Q.fillRect(-1,U*be/12,3,be/26);for(let[U,J]of[[0,0],[Me/2,0],[Me/4,0],[Me*.75,0],[0,be/2]])for(let[_e,fe]of[[0,0],[Me,0],[0,be],[Me,be]]){let C=Q.createRadialGradient(U+_e,J+fe,0,U+_e,J+fe,70);C.addColorStop(0,"rgba(255,196,120,.55)"),C.addColorStop(1,"rgba(255,196,120,0)"),Q.fillStyle=C,Q.fillRect(0,0,Me,be)}});le.wrapS=le.wrapT=Pn;let De=new En(2640,2640),ne=De.attributes.uv;for(let Q=0;Q<ne.count;Q++)ne.setXY(Q,ne.getX(Q)*2640/b+.5,ne.getY(Q)*2640/D+.5);De.rotateX(-Math.PI/2);let ue=n(De,new Kt({map:le,emissive:"#fff",emissiveMap:le,emissiveIntensity:.35,roughness:1}),!1,!1);ue.rotation.y=g,ue.position.y=-.4}{let le=r(4096,256,(ne,ue,Q)=>{ne.clearRect(0,0,ue,Q);for(let[Me,be,$e]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let U=0;U<ue;){let J=$e*(.4+f()),_e=Q*be*(.22+f()**2.2*.7*(.35+.65*u)+.08);ne.fillStyle=Me,ne.fillRect(U,Q-_e,J+1,_e),ne.fillStyle="#ffd9a0";for(let fe=0;fe<J*_e/260;fe++)ne.globalAlpha=.25+f()*.6,ne.fillRect(U+2+f()*(J-4),Q-_e+4+f()*(_e-6),2,2);ne.globalAlpha=1,U+=J}}),De=new Ut(new Wt(1190,1190,150,96,1,!0),new Qt({map:le,side:Sn,transparent:!0,alphaTest:.5,fog:!1}));le.wrapS=Pn,le.repeat.x=2,De.position.y=70,i.add(De)}return h}var e_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function t_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let f=new Yt,u=new Hn,p=new K(0,1,0),d=[],S=[],m=200,g=new ln(1,1,1),M=(B,G,$,Y=0)=>{let[W,Ee]=t(G,45*B);return e(W+B*$*Math.SQRT1_2,Ee-$*Math.SQRT1_2,Y)},A=(B,G,$)=>{if(!$.length)return;let Y=new ei(B,G,$.length);return $.forEach(([W,Ee,Ke,he,Qe=0],Ve)=>Y.setMatrixAt(Ve,f.compose(W,u.setFromAxisAngle(p,Qe),new K(Ee,Ke,he)))),i.add(Y),Y},b=(B,G,$,Y,W,Ee,Ke=!0)=>{let he=n(g,Ee,Ke);return he.scale.set(G,$,Y),he.position.copy(B),he.rotation.y=W,he},D=(B,G,$)=>Bs(vn((B-G)/($-G),0,1)),E=(B,G,$)=>(B*G-$)*Math.SQRT1_2,_=(B,G,$)=>(B*G+$)*Math.SQRT1_2,R=o(256,256,(B,G)=>{B.clearRect(0,0,G,G),B.strokeStyle="rgba(196,203,206,.85)",B.lineWidth=5;for(let $=-8;$<=8;$++)B.beginPath(),B.moveTo($*32,0),B.lineTo($*32+G,G),B.stroke(),B.beginPath(),B.moveTo($*32+G,0),B.lineTo($*32,G),B.stroke()});R.wrapS=R.wrapT=Pn;let H=new Kt({map:R,transparent:!0,side:Lt,depthWrite:!1,roughness:.6,metalness:.2}),P=s("#aeb6ba",{metalness:.5,roughness:.45}),re=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ie=(B,G,$,Y=.3)=>{let W=[],Ee=[],Ke=[],he=[];B.slice(0,-1).forEach((Ve,qe)=>{let _t=B[qe+1],st=Ve.distanceTo(_t),et=Math.max(1,Math.round(st/9)),it=-Math.atan2(_t.z-Ve.z,_t.x-Ve.x);W.push([Ve,_t,_t.clone().setY(_t.y+G),Ve.clone().setY(Ve.y+G)]),Ee.push(st);for(let at=0;at<=et;at++)Ke.push([Ve.clone().lerp(_t,at/et).add(new K(0,G/2,0)),.17,G,.17]);let vt=Ve.clone().lerp(_t,.5);vt.y+=G,he.push(new Yt().compose(vt,new Hn().setFromEuler(new bi(0,it,Math.atan2(_t.y-Ve.y,Math.hypot(_t.x-Ve.x,_t.z-Ve.z)),"YXZ")),new K(st+.1,Y,Y)))});let Qe=new ei(g,$,he.length);he.forEach((Ve,qe)=>Qe.setMatrixAt(qe,Ve)),i.add(Qe),n(r(W,Ve=>[0,0,Ee[Ve]/3,G/3]),H,!1,!1),A(new Wt(1,1,1,6),P,Ke)},oe=new Yt().makeScale(0,0,0),ve=B=>{d.forEach($=>{$.visible=!!B});let G=B&&B.A.clone().sub(B.E).setY(0).normalize();for(let $ of S){let Y=$.hide?.(B);$.at.forEach((W,Ee)=>$.m.setMatrixAt(Ee,(Y?Y[Ee]:G&&W.clone().sub(B.E).dot(G)<215)?oe:$.was[Ee])),$.m.instanceMatrix.needsUpdate=!0}};ve.all=B=>{d.forEach($=>{$.visible=!0});let G=B.map($=>$.A.clone().sub($.E).setY(0).normalize());for(let $ of S){let Y=B.map(W=>$.hide?.(W));$.at.forEach((W,Ee)=>$.m.setMatrixAt(Ee,B.some((Ke,he)=>Y[he]?Y[he][Ee]:W.clone().sub(Ke.E).dot(G[he])<150)?oe:$.was[Ee])),$.m.instanceMatrix.needsUpdate=!0}};let Fe=B=>o(256,512,(G,$,Y)=>{if(G.clearRect(0,0,$,Y),B==="pine"){G.fillStyle="#4b3a2c",G.fillRect($/2-4,Y*.1,8,Y*.9);for(let he=Y*.04,Qe=0;he<Y*.86;he+=Y*.033,Qe++){let Ve=(8+he/Y*118)*(.72+a()*.42);for(let qe of[-1,1])for(let _t=0;_t<26;_t++){let st=a(),et=$/2+qe*st*Ve,it=he+st*12+(a()-.5)*17;G.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],G.globalAlpha=.9,G.beginPath(),G.ellipse(et,it,5+a()*9,2+a()*3,qe*.35,0,7),G.fill()}}G.globalAlpha=1;return}let W=B==="birch",Ee=W?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],Ke=(he,Qe,Ve,qe,_t,st)=>{let et=he+Math.sin(Ve)*qe,it=Qe-Math.cos(Ve)*qe;if(G.strokeStyle=Ee[st>3?0:1],G.lineWidth=Math.max(1.1,_t),G.lineCap="round",G.beginPath(),G.moveTo(he,Qe),G.quadraticCurveTo((he+et)/2+(a()-.5)*qe*.16,(Qe+it)/2,et,it),G.stroke(),!st){if(B==="oak")for(let at=0;at<2;at++)a()<.5&&(G.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],G.fillRect(et+a()*6-3,it+a()*6-3,4,3));return}let vt=st>4?2:2+(a()<.55?1:0);for(let at=0;at<vt;at++)Ke(et,it,Ve*.82+(at-(vt-1)/2)*(.52+a()*.28)+(a()-.5)*.16,qe*(.68+a()*.16),_t*.64,st-1);st>2&&Ke(pn(he,et,.6),pn(Qe,it,.6),Ve+(a()<.5?-1:1)*(.6+a()*.35),qe*.6,_t*.45,st-2)};Ke($/2,Y,(a()-.5)*.1,Y*(W?.3:.27),W?9:15,6)}),Be=(()=>{let B=new En(1,1),G=B.clone().rotateY(Math.PI/2),$=Vl([B,G]);return $.translate(0,.5,0),$})(),Pe=(B,G,$,Y=0)=>{n(new Wt(.16,.3,$,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(B,G,Y+$/2)),n(new _n(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(B,G,Y+$+.2));let Ke=o(190,100,(Ve,qe,_t)=>{for(let st=0;st<13;st++)Ve.fillStyle=st%2?"#f2f2f0":"#b0273a",Ve.fillRect(0,st*_t/13,qe,_t/13+1);Ve.fillStyle="#1f2f63",Ve.fillRect(0,0,qe*.4,_t*7/13),Ve.fillStyle="#fff";for(let st=0;st<9;st++)for(let et=st%2;et<11;et+=2)Ve.fillRect(4+et*6.4,3.5+st*5.4,2.6,2.6)}),he=new En(9.5,5.4,12,1),Qe=he.attributes.position;for(let Ve=0;Ve<Qe.count;Ve++)Qe.setZ(Ve,Math.sin((Qe.getX(Ve)+4.7)*1.1)*.4);he.computeVertexNormals(),n(he,new Kt({map:Ke,side:Lt,emissive:"#fff",emissiveMap:Ke,emissiveIntensity:.2}),!1,!1).position.copy(e(B+4.95,G,Y+$-3.4))};if(l.own===2)return n_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:M,many:A,put:b,run:ie,link:H,pipe:P,yellow:re,box:g,offOf:E,alongOf:_,later:d,woods:S,paintTree:Fe,cross:Be,flagpole:Pe}),ve;if(l.own===4)return Uf({S:i,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:M,many:A,put:b,run:ie,link:H,pipe:P,box:g,offOf:E,alongOf:_,later:d,woods:S,cross:Be,flagpole:Pe}),ve;let ke=l.own===3,N=Math.SQRT1_2,X=(B,G={})=>s(B,{side:Lt,...G}),me=11,se=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],Oe=B=>{let G=0;for(;G<se.length-2&&B>se[G+1][0];)G++;let[$,Y,W]=se[G],[Ee,Ke,he]=se[G+1],Qe=D(B,$,Ee);return[pn(Y,Ke,Qe),pn(W,he,Qe)]},z=(B,G)=>Math.max(me*D(-G,...Oe(B)),8*D(-(B+G)*N,31,58)*(1-D((G-B)*N,45,120)))*(1-.72*D(-B,74,126)*D(-G,-40,20)),L=(B,G)=>11*D(Math.max(-B-17,Math.hypot(B,G)-m-7),0,50)*D(G,118,165)*(1-D(B,50,130)),w=(B,G,$=0)=>{let Y=z(B,G)-L(B,G)+$-(ke?me:0),W=-100-G,Ee=B+12;return ke?e((W-Ee)*N,(W+Ee)*N,Y):e((B-G)*N,(B+G)*N,Y)},O=(B,G)=>ke?[(G-B)*N-12,-100-(B+G)*N]:[(B+G)*N,(G-B)*N],k=(B,G)=>({P:B,turn:G,by:($,Y,W,Ee=0)=>{let[Ke,he]=t(Y,45*$);return B(Ke+$*W*N,he-W*N,Ee)}}),ee=k((B,G,$=0)=>w((B+G)*N,(G-B)*N,$),ke?Math.PI/2:0),de=k((B,G,$=0)=>w((G-B)*N-12,-100-(B+G)*N,$),ke?0:-Math.PI/2),Ce=ke?Math.PI*.75:Math.PI/4,le=(B,G,$)=>{let Y=!1;for(let W=0,Ee=B.length-1;W<B.length;Ee=W++){let[Ke,he]=B[W],[Qe,Ve]=B[Ee];he>$!=Ve>$&&G<(Qe-Ke)*($-he)/(Ve-he)+Ke&&(Y=!Y)}return Y},De=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],ne=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],ue=(B,G)=>{let $=new ji(B.map(([Ee,Ke])=>new K(Ee,0,Ke))).getPoints(28),Y=[],W=[];return $.forEach((Ee,Ke)=>{let he=$[Math.max(0,Ke-1)],Qe=$[Math.min($.length-1,Ke+1)],Ve=Math.hypot(Qe.x-he.x,Qe.z-he.z),qe=-(Qe.z-he.z)/Ve*G/2,_t=(Qe.x-he.x)/Ve*G/2;Y.push([Ee.x+qe,Ee.z+_t]),W.unshift([Ee.x-qe,Ee.z-_t])}),[...Y,...W]},Q=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],Me=Q.map((B,G)=>ue(B,G>1?26:21)),be=Q.map((B,G)=>ue(B,G>1?33:28)),$e=[271,-36],U=(B,G)=>[$e[0]+B*Math.cos(G*Jt),$e[1]+B*Math.sin(G*Jt)],J=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(B,G)=>U(86,48-G*8))],_e=[[196,-27],[230,-27],[230,28],[196,28]],fe=[[256,-174],[256,-136],[314,-146],[316,-180]],C=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Ne=(B,G)=>{let[$,Y]=t(B,G);return[($+Y)*N,(Y-$)*N]},Te=(B,G)=>{let[$,Y]=t(B,G);return[(Y-$)*N-12,-100-($+Y)*N]},ge=(B,G,$=-45,Y=45)=>Array.from({length:31},(W,Ee)=>B(G,pn($,Y,Ee/30))),we=(B,G,$)=>B>0?[G,-$]:[-$,G],nt=(B,G,$)=>B>0?[$-12,-100-G].map((Y,W)=>W?Y:-$-12):[G-12,-100+$];{let G=o(2048,2048,(he,Qe)=>{let Ve=Qe/1040,qe=(at,Tt)=>{he.beginPath(),at.forEach((jt,ht)=>he[ht?"lineTo":"moveTo"](...jt)),he.closePath(),he.fillStyle=Tt,he.fill()},_t=(at,Tt,jt,ht,v,q,Ie,pe=1.6,Ae)=>{for(let gt=0;gt<at;gt++){let bt=pn(ht,q,a()),yt=pn(v,Ie,a());Ae&&!Ae(bt,yt)||(he.globalAlpha=jt*(.4+a()*.6),he.fillStyle=Tt[Math.floor(a()*Tt.length)],he.fillRect(bt,yt,.5+a()*pe,.5+a()*pe*.7))}he.globalAlpha=1};he.setTransform(Ve,0,0,Ve,460*Ve,520*Ve),he.fillStyle="#6a5037",he.fillRect(-460,-520,1040,1040),_t(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),qe(C,"#526f30"),_t(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(at,Tt)=>le(C,at,Tt));{let[at,Tt]=[-398,-161],jt="#97846f",ht=(q,Ie)=>[at+(q+Ie)*N,Tt+(q-Ie)*N],v=(q,Ie,pe,Ae)=>{he.beginPath(),he.arc(q,Ie,pe,0,6.2832),he.fillStyle=Ae,he.fill()};he.save(),qe([ht(-6,-6),ht(240,-6),ht(240,240),ht(-6,240)],"rgba(0,0,0,0)"),he.clip(),v(at+60,Tt,95,jt),he.restore(),qe([ht(7,7),ht(84,7),ht(84,84),ht(7,84)],"#526f30"),v(at,Tt,14,jt),v(at+60,Tt,9,jt),he.strokeStyle="#efece2",he.lineWidth=.6;for(let q of[ht(300,0),ht(0,300)])he.beginPath(),he.moveTo(at,Tt),he.lineTo(...q),he.stroke()}qe([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),qe([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let at of[-16,-21.5])qe([[92,at],[92,at-1.6],[199,at-5.6],[199,at-3.6]],"rgba(118,104,76,.55)");qe([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[at,Tt]of[[118,6.5],[165,6]])he.beginPath(),he.arc(at,-36,Tt,0,6.2832),he.fillStyle="#96765f",he.fill();_t(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),_t(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),qe([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),_t(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),qe([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let at of be)qe(at,"#857d6c");for(let[at,Tt]of[...Me.map(jt=>[jt,"#737477"]),[De,"#77787b"],[ne,"#7e7d7b"],[_e,"#85837e"],[J,"#8f8e8a"],[fe,"#a08a68"]]){qe(at,Tt);let jt=at.map(v=>v[0]),ht=at.map(v=>v[1]);_t(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...jt),Math.min(...ht),Math.max(...jt),Math.max(...ht),1,(v,q)=>le(at,v,q))}{let at=(Tt,jt,ht)=>{he.beginPath(),he.arc(...Tt,jt,0,6.2832),he.fillStyle=ht,he.fill()};he.save(),qe([U(-4,0),U(86,-45),U(110,0),U(86,45)],"rgba(0,0,0,0)"),he.clip(),at(U(30,0),40,"#9b8f7d"),he.restore(),at(U(0,0),7,"#9b8f7d"),at(U(32,0),3,"#b3a893"),he.strokeStyle="#f2efe6",he.lineWidth=.7;for(let Tt of[-45,45])he.beginPath(),he.moveTo(...U(1,Tt)),he.lineTo(...U(85,Tt)),he.stroke()}he.strokeStyle="rgba(240,240,236,.5)",he.lineWidth=.5;for(let at=-280;at<-186;at+=10)he.beginPath(),he.moveTo(253,at),he.lineTo(235,at),he.stroke();for(let at=92;at<250;at+=10)he.beginPath(),he.moveTo(at,-317),he.lineTo(at,-299),he.stroke();{let at=he.createLinearGradient(-97,0,-46,0);at.addColorStop(0,"rgba(106,80,55,1)"),at.addColorStop(.25,"rgba(106,80,55,1)"),at.addColorStop(1,"rgba(106,80,55,0)"),he.fillStyle=at,he.fillRect(-97,-81,52,56),_t(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let st=at=>{he.save(),he.beginPath(),[at(0,0),...ge(at,200)].forEach((Tt,jt)=>he[jt?"lineTo":"moveTo"](...Tt)),he.clip();for(let Tt=-45;Tt<60;Tt++)he.fillStyle=Tt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",he.fillRect(-440,Tt*9.5,880,9.5),he.fillRect(Tt*9.5,-440,9.5,880);he.restore()},et="#4b6b2c",it="#96765f",vt="#6d6e69";qe([...ge(Ne,201),we(1,200,7),we(1,80,14),we(1,40,24),we(1,0,24),[-24,-14],[-24,0],we(-1,40,24),we(-1,80,14),we(-1,200,7)],et),st(Ne),qe([[-20,-20],[58,-19],...ge((at,Tt)=>{let[jt,ht]=t(at,Tt);return[(jt+ht+50)*N,(ht+50-jt)*N]},59,-78,78).reverse(),[-19,58]],it),qe([[6,6],[64,4],[66,66],[4,64]],et);{let[at,Tt]=Ne(50,0);he.beginPath(),he.arc(at,Tt,5.6,0,6.2832),he.fillStyle=it,he.fill()}qe([...ge(Te,201),nt(1,200,25),nt(1,0,28),nt(-1,0,25),nt(-1,200,5.5)],et),st(Te);{let[at,Tt]=Te(43,0);he.beginPath(),he.arc(at,Tt,58,0,6.2832),he.fillStyle=vt,he.fill(),qe([nt(1,48,27.4),nt(1,-3,28.4),nt(-1,-3,25.8),nt(-1,51,20.4),[at,Tt]],vt)}he.strokeStyle="#efece2",he.lineWidth=.5;for(let[at,Tt]of[[Ne,45],[Ne,-45],[Te,45],[Te,-45]])he.beginPath(),he.moveTo(...at(2,Tt)),he.lineTo(...at(200,Tt)),he.stroke()});G.anisotropy=8;let $=188,Y=1130,W=new En(Y,Y,$,$);W.rotateX(-Math.PI/2);let Ee=W.attributes.position,Ke=W.attributes.uv;for(let he=0;he<Ee.count;he++){let Qe=Ee.getX(he)+45,Ve=-Ee.getZ(he)-12,qe=w(Qe,Ve,-.25);Ee.setXYZ(he,qe.x,qe.y,qe.z),Ke.setXY(he,vn((Qe+460)/1040,.004,.996),vn(1-(Ve+520)/1040,.004,.996))}W.computeVertexNormals(),n(W,new Kt({map:G,roughness:1}),!1)}let tt=X("#1b5a3f",{roughness:.85}),ft=X("#17181b",{roughness:1}),T=B=>{let G=[];for(let $=-45;$<=45;$+=3)G.push(B.P(...t(m+.3,$)));return G},x=(B,G,$)=>{let Y=[],W=(Ee,Ke)=>B.P(...t(m-.1,Ee),Ke);for(let Ee=0;Ee<6;Ee++){let Ke=pn(G,$,Ee/6),he=pn(G,$,(Ee+1)/6);Y.push([W(Ke,.15),W(he,.15),W(he,3.7),W(Ke,3.7)])}n(r(Y),tt,!0)};ie(T(ee),4,re,.4),ie(T(de),4,re,.4),x(ee,-9,4),x(de,-10,-.8),x(de,.4,9),ie([ee.by(1,68,19),ee.by(1,130,12),ee.by(1,m,7),ee.P(...t(m+.3,45))],4,re,.3),ie([ee.by(-1,75,19),ee.by(-1,140,12),ee.by(-1,m,7),ee.P(...t(m+.3,-45))],4,P,.22);for(let B of[-1,1])ie([ee.by(B,6,25),ee.by(B,42,20)],5,P,.2);let te=(B,G)=>B>0?28-(G-1)*.015:25.4-(G-1)*.1;for(let[B,G,$,Y]of[[1,21,45,60],[-1,24,48,76]]){let W=Ee=>de.by(B,Ee,te(B,Ee));ie([de.P(...t(m+.3,45*B)),W(m),W(Y)],4,re,.3),ie([W(Y),W($)],5,P,.2),ie([W(G),W(6)],5,P,.2)}for(let B of[ee,de])A(new Wt(1,1,1,8),s("#f2c81e"),[-1,1].map(G=>[B.P(...t(m+.6,45*G),6),.3,12,.3]));let Ze=()=>{let B=de,G=14,$=(he,Qe,Ve)=>[(he*Qe+he*Ve)*N,(Qe-Ve)*N],Y=[$(-1,1,te(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],$(1,1,te(1,1))],W=(he,Qe,Ve,qe=0)=>{let[_t,st]=Y[he],[et,it]=Y[he+1];return B.P(pn(_t,et,Qe),pn(st,it,Qe)+qe,Ve)},Ee=[],Ke=[];ie(Y.map(he=>B.P(...he)),G,P,.2);for(let he=0;he<4;he++){Ee.push([W(he,0,G),W(he,1,G),W(he,1,G+3.2,3.6),W(he,0,G+3.2,3.6)]);let Qe=he?0:.3,Ve=he<3?1:.97;Ke.push([W(he,Qe,.1,.3),W(he,Ve,.1,.3),W(he,Ve,4.7,.3),W(he,Qe,4.7,.3)])}n(r(Ee,()=>[0,0,4,1.6]),H,!1,!1),n(r(Ke),ft,!0)};((B,G,$,Y,W)=>{ie([B.by(-1,4,26),B.P(-G,$),B.P(G,$),B.by(1,4,26)],Y,P,.2),n(r([[B.P(-G,$,Y),B.P(G,$,Y),B.P(G,$+4,Y+3.5),B.P(-G,$+4,Y+3.5)]],()=>[0,0,9,2]),H,!1,!1),n(r([[B.P(-W,$+.3,.1),B.P(W,$+.3,.1),B.P(W,$+.3,4.6),B.P(-W,$+.3,4.6)]]),ft,!0)})(ee,14,-25,13,11),Ze();{let B=ee,G=(W,Ee,Ke,he,Qe,Ve,qe)=>{let _t=B.P(W,Ee,0);return _t.y=B.P(W,-45,0).y+Ke,b(_t,he,Qe,Ve,B.turn,qe)};G(2,-45,4.6,10,9.6,8,s("#23914c")),G(2,-45,9.7,11.4,.6,9.6,s("#17633a")),G(2,-40.9,6.4,5,3,.25,s("#1a743c")),G(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let $=[],Y=[B.by(-1,46,28),B.by(-1,8,32),B.P(-15,-30),B.P(15,-30),B.by(1,8,32),B.by(1,40,28)];Y.slice(0,-1).forEach((W,Ee)=>{let Ke=Y[Ee+1],he=W.distanceTo(Ke),Qe=Math.atan2(-(Ke.z-W.z),Ke.x-W.x);for(let Ve=0;Ve<he;Ve+=1.75)for(let qe=0;qe<3;qe++)$.push([W.clone().lerp(Ke,(Ve+qe%2*.8)/he).setY(ke?-me+.5+qe*.95:.5+qe*.95),1.9+a()*.8,1.1,1.5,Qe+a()*.25])}),A(new Ti(.62,0),s("#74757a",{flatShading:!0}),$)}let Le=(()=>{let B=o(256,256,(G,$,Y)=>{G.fillStyle="#27315c",G.fillRect(0,0,$,Y);for(let W=0;W<Y;W+=16)G.fillStyle="rgba(0,0,12,.4)",G.fillRect(0,W,$,2.6),G.fillStyle="rgba(255,255,255,.05)",G.fillRect(0,W+3,$,3)});return new Kt({map:B,roughness:.75,side:Lt})})(),Ge=X("#f1f1ec",{roughness:.6}),Re=s("#8b8a86");{let B=de,G=-2,$=-36,Y=9.6,W=5.2,Ee=qe=>(qe&&d.push(qe),qe),Ke=(qe,_t,st,et,it,vt,at)=>Ee(b(B.P(qe,_t,st),et,it,vt,B.turn,at)),he=s("#4f6fae",{roughness:.8}),Qe=s("#8a7660"),Ve=(qe,_t,st)=>B.P(G+qe,$+_t,st);Ke(G,$,.5,20,1,11,Re),Ke(G,$,4.4,19,7.4,10.2,he);for(let qe of[-1,1])Ke(G+qe*6.4,$+W+.1,4.6,5.4,6.4,.3,s("#456099"));Ke(G,$+W+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),Ke(G,$,8.2,19.5,.4,10.7,s("#1c2446"));{let et=[[Ve(-Y,W,8.3),Ve(Y,W,8.3),Ve(Y,W,19),Ve(-Y,W,19)],[Ve(Y,-W,8.3),Ve(-Y,-W,8.3),Ve(-Y,-W,17.4),Ve(Y,-W,17.4)],...[-1,1].map(vt=>[Ve(vt*Y,-W,8.3),Ve(vt*Y,W,8.3),Ve(vt*Y,W,19),Ve(vt*Y,-W,17.4)])];Ee(n(r(et,vt=>vt<2?[0,0,1.4,1]:[0,0,.8,1]),Le,!0));let it=(vt,at,Tt)=>Ve(vt,at,Tt+(at+W)/(2*W)*(19-17.4)+17.4);Ee(n(r([[it(-Y-.9,W+1.4,.95),it(Y+.9,W+1.4,.95),it(Y+.9,-W-3.4,.95),it(-Y-.9,-W-3.4,.95)]]),X("#4a4d50"),!0)),Ee(n(r([[it(-Y-.9,W+1.4,-.35),it(Y+.9,W+1.4,-.35),it(Y+.9,W+1.4,.95),it(-Y-.9,W+1.4,.95)],[it(-Y-.9,-W-3.4,-.1),it(Y+.9,-W-3.4,-.1),it(Y+.9,-W-3.4,.95),it(-Y-.9,-W-3.4,.95)],...[-1,1].map(vt=>[it(vt*(Y+.9),-W-3.4,-.1),it(vt*(Y+.9),W+1.4,-.35),it(vt*(Y+.9),W+1.4,.95),it(vt*(Y+.9),-W-3.4,.95)]),[it(-Y-.9,W+1.4,-.1),it(Y+.9,W+1.4,-.1),it(Y+.9,-W-3.4,-.1),it(-Y-.9,-W-3.4,-.1)]]),Ge,!0))}for(let qe of[-1,1])Ke(G+qe*3.75,$+W+.15,15.6,6.6,4.4,.25,s("#1f2850")),Ke(G+qe*7.15,$+W+.2,15.6,.25,4.5,.3,Ge),Ke(G+qe*9.45,$+W+.1,13.6,.3,10.4,.3,Ge),Ke(G+qe*3.75,$+W+.22,13.3,6.8,.2,.3,Ge);Ke(G,$+W+.22,15.6,.55,4.8,.35,s("#e9e4c9")),Ke(G,$+W+.2,11.2,9.4,2.4,.25,Ge);{let jt=function(ht){Ee(A(g,Qe,ht))},qe=-Y-2.7,_t=[],st=(ht,v,q,Ie,pe,Ae)=>_t.push([Ve(ht,v,q),Ie,pe,Ae,B.turn]);st(qe,2.2,8.4,5.2,.35,6.2);for(let ht of[qe-2.4,qe+2.4])for(let v of[5,-.7])st(ht,v,4.2,.4,8.4,.4);for(let[ht,v,q,Ie]of[[qe,5.1,5.2,.25],[qe-2.5,2.2,.25,6]]){st(ht,v,11.7,q,.3,Ie),st(ht,v,9.2,q,.2,Ie);let pe=8;for(let Ae=0;Ae<=pe;Ae++)st(ht+(q>1?(Ae/pe-.5)*q:0),v+(Ie>1?(Ae/pe-.5)*Ie:0),10.2,.16,3,.16)}let et=11,it=-1,vt=.98,at=8.4/et;for(let ht=0;ht<et;ht++){let v=it-ht*vt,q=8.4-(ht+1)*at;st(qe,v,q+.1,4.2,.2,1.1),st(qe-2.2,v,q+1.75,.16,3.4,.16),st(qe+2.2,v,q+1.75,.16,3.4,.16)}jt(_t);let Tt=[];for(let ht of[qe-2.2,qe+2.2])for(let[v,q]of[[3.45,.3],[.1,.7]])Tt.push([Ve(ht,it+.5,8.4+v-.4),Ve(ht,it-et*vt+.4,v),Ve(ht,it-et*vt+.4,v+q),Ve(ht,it+.5,8.4+v+q-.4)]);Ee(n(r(Tt),X("#8a7660"),!0)),Ke(G-Y-.1,$+1.6,11.9,.25,6.6,3,Ge)}}let Ue=o(512,128,(B,G,$)=>{B.fillStyle="#d3ad77",B.fillRect(0,0,G,$);for(let Y=0;Y<170;Y++){B.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,B.lineWidth=1+a()*2;let W=a()*$;B.beginPath(),B.moveTo(0,W),B.bezierCurveTo(G*.3,W+a()*14-7,G*.6,W+a()*14-7,G,W),B.stroke()}B.fillStyle="rgba(70,40,15,.45)";for(let Y=0;Y<8;Y++)B.fillRect(Y*64,0,1.8,$)}),Je=new Kt({map:Ue,roughness:.85,side:Lt}),rt=X("#4b372b"),I=X("#4a4d50"),ce=s("#c59d64"),Se=(B,G,$,Y,W,Ee,Ke,he,Qe)=>{let Ve=W+Ee,qe=Math.PI/2-G*Math.PI/4+B.turn,_t=(ht,v,q)=>B.by(G,ht,v,q),st=(ht,v,q,Ie,pe,Ae,gt=Ae)=>[_t(ht,q,pe),_t(v,Ie,pe),_t(v,Ie,gt),_t(ht,q,Ae)],et=Le,it=Ke?1:0,vt=($+Y)/2,at=Y-$;n(r([st($,Y,Ve,Ve,it,7.9),st($,$,W,Ve,it,9,7.9),st(Y,Y,W,Ve,it,9,7.9)],ht=>ht?[0,0,.5,1]:[0,0,3,1]),et,!0),n(r([st($+.2,Y-.2,Ve-.15,Ve-.15,it,7.8),st($+.15,$+.15,W+.5,Ve,it,8.8,7.8),st(Y-.15,Y-.15,W+.5,Ve,it,8.8,7.8)],ht=>ht?[0,0,.5,1]:[0,0,1,1]),Ke?rt:Je,!1),Ke&&b(_t(vt,(W+Ve)/2,.5),at,1,Ee,qe,Re),n(r([[_t($-1,W-1.8,9.9),_t(Y+1,W-1.8,9.9),_t(Y+1,Ve+1,8.1),_t($-1,Ve+1,8.1)]]),I,!0),n(r([st($-1,Y+1,W-1.85,W-1.85,8.8,9.95),st($-1.05,$-1.05,W-1.8,Ve+1,9.1,9.95,8.15).map((ht,v)=>v===1?_t($-1.05,Ve+1,7.3):ht),st(Y+1.05,Y+1.05,W-1.8,Ve+1,9.1,9.95,8.15).map((ht,v)=>v===1?_t(Y+1.05,Ve+1,7.3):ht),st($-1,Y+1,Ve+1.05,Ve+1.05,7.4,8.15)]),Ge,!1);let Tt=[],jt=s("#24272b");for(let ht=0;ht<5;ht++)Tt.push([_t(pn($+.3,Y-.3,ht/4),W,4.5),ht%4?.35:.8,9,ht%4?.35:.8,qe]);if(A(g,Ge,Tt.filter((ht,v)=>!(v%4)||!Ke)),Ke&&A(g,jt,Tt.filter((ht,v)=>v%4)),Ke||A(g,Ge,[$,Y].map(ht=>[_t(ht,Ve,4),.8,8,.8,qe])),b(_t(vt,Ve-1.6,it+1.6),at-2,.3,1.5,qe,Ke?s("#4a608c"):ce),b(_t(vt,Ve-.5,it+2.9),at-2,1.2,.3,qe,Ke?s("#4a608c"):ce),Qe&&(n(r([st(Y-5,Y,W-.1,W-.1,0,9)],()=>[0,0,.5,1]),Le,!0),n(r([st(Y-4.9,Y-.1,W+.1,W+.1,0,8.9)],()=>[0,0,.3,1]),Je,!1),A(g,Ge,[[_t(Y-5,W-.1,4.5),.5,9,.5,qe]])),n(r([st($,Y-(Qe?9:5),W,W,0,Ke?6:Qe?8.6:3.8)],()=>[0,0,at/3,1.6]),H,!1,!1),Ke){let ht=[],v=[];for(let gt of[-.3,0,.3])for(let bt of[Ve+.1,Ve-.3])ht.push([_t(vt+gt*at,bt,6.2),2.9,1.7,.25,qe]),v.push([_t(vt+gt*at,bt+(bt>Ve?.1:-.1),6.2),2.3,1.1,.3,qe]);A(g,Ge,ht),A(g,s("#2b3440"),v),n(new Wt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(_t(G<0?Y-2.4:$+2.4,W+3,2.5));let Ie=o(512,64,(gt,bt,yt)=>{gt.fillStyle="#f4f5f2",gt.fillRect(0,0,bt,yt),gt.fillStyle="#27407c",gt.font="bold 50px Arial",gt.textAlign="center",gt.textBaseline="middle",[...he].forEach((xt,At)=>gt.fillText(xt,bt/2+(At-(he.length-1)/2)*50,yt/2+3))}),pe=W-2,Ae=(gt,bt)=>_t(vt-G*gt,pe,bt);n(r([[Ae(-4.4,8.75),Ae(4.4,8.75),Ae(4.4,9.95),Ae(-4.4,9.95)]],()=>[0,0,1,1]),new Kt({map:Ie,side:Lt}),!1,!1)}};Se(ee,1,42,68,18,10,!1,"",!0),Se(ee,-1,46,74,18,10,!1),Se(de,1,21,45,27.4,10,!0,"VISITORS"),Se(de,-1,24,48,21.6,10,!0,"HOME");let je=(B,G)=>A(g,G,B.flatMap(([$,Y])=>{let W=(Ee,Ke,he)=>$.clone().add(new K(Ee*Math.cos(Y)+he*Math.sin(Y),Ke,-Ee*Math.sin(Y)+he*Math.cos(Y)));return[[W(0,2.5,0),6.4,.25,2.6,Y],[W(0,1.5,2.4),6.4,.2,.9,Y],[W(0,1.5,-2.4),6.4,.2,.9,Y],[W(-2,1.2,0),.3,2.4,3.6,Y],[W(2,1.2,0),.3,2.4,3.6,Y]]}));je([[de.by(-1,15,29.5),Ce],[de.by(1,12,34),Ce+Math.PI/2],[w(133,-25.5),Ce],[w(144,-26),Ce]],s("#2b56a8")),je([[de.by(-1,58,25),Ce],[w(155,-26.5),Ce],[w(214,-20),Ce],[w(214,23),Ce]],s("#6b5a49"));{let $=Math.cos(Ce+Math.PI/2),Y=Math.sin(Ce+Math.PI/2),W=w(140,-76),Ee=(ht,v,q)=>new K(W.x+ht*$+q*Y,W.y+v,W.z-ht*Y+q*$),Ke=[],he=["#77736c","#8a857b","#625f5a","#7f7566"].map(ht=>s(ht,{flatShading:!0})),Qe=[[],[],[],[]],Ve=Ce+Math.PI/2;b(Ee(0,1.35,0),6,2.9,3.5,Ve,s("#4a4742"));for(let ht=0;ht<5;ht++){let v=.28+ht*.6,q=ht%2*.55;for(let Ie of[-1,1]){for(let pe=-3.2+q;pe<3.3;pe+=1.08)Qe[Math.floor(a()*4)].push([Ee(pe+a()*.2,v,Ie*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Ve+a()*.2-.1]);for(let pe=-1.5+q;pe<1.6;pe+=1.05)Qe[Math.floor(a()*4)].push([Ee(Ie*(3.12+a()*.22),v,pe),.7,.56+a()*.1,.95+a()*.25,Ve+a()*.2-.1])}}Qe.forEach((ht,v)=>A(new Ti(.62,0),he[v],ht.map(([q,Ie,pe,Ae,gt])=>[q,Ie,pe,Ae,gt])));let qe=13,_t=Array.from({length:qe},(ht,v)=>{let q=v/qe*6.2832,Ie=.9+a()*.2;return[Math.cos(q)*5.3*Ie,Math.sin(q)*3.2*Ie]}),st=[],et=(ht,v,q)=>_t.map(([Ie,pe],Ae)=>Ee(Ie*ht,v+Math.sin(Ae*2.3+q)*.08,pe*ht)),it=et(.9,2.85,0),vt=et(1,3.3,1),at=et(.97,3.85,2),Tt=et(.6,4.02,3),jt=Ee(0,4.05,0);for(let ht=0;ht<qe;ht++){let v=(ht+1)%qe;st.push([it[v],it[ht],vt[ht],vt[v]],[vt[v],vt[ht],at[ht],at[v]],[at[v],at[ht],Tt[ht],Tt[v]],[Tt[v],Tt[ht],jt,jt],[it[ht],it[v],Ee(0,2.85,0),Ee(0,2.85,0)])}n(r(st),X("#8b8a84",{flatShading:!0}),!0)}b(w(272,58,2.8),9,4.6,6,Ce-.3,s("#b3282a")),b(w(272,58,5.3),9.4,.4,6.4,Ce-.3,s("#2a2c30"));{let B=[];for(let W=-48;W<106;W+=6)B.push([w(W,-60.5,.3),5.8,1.5,1.6,Ce]);A(g,s("#86857f"),B);let[G,$]=[177,-51];b(w(G,$,4),20,8.4,8,Ce,s("#d9d8cd"));let Y=[];for(let W=-9;W<=9;W++)for(let Ee of[-4.05,4.05])Y.push([w(G+W,$+Ee,4),.25,7.8,.2,Ce]);A(g,s("#bfbeb2"),Y)}ie([[198,-44],[150,-44],[104,-43],[103,-25]].map(([B,G])=>w(B,G)),8,P,.2);{let B=n(new _n(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);B.scale.set(1,.13,1),B.position.copy(w(118,-36,-.15)),A(g,s("#f2efe6"),[[w(118,-36,.5),.45,.16,1.9,Ce],[w(165,-36,.06),1.4,.2,1.4,Ce+Math.PI/4]])}{let B=new In,G=s("#1f5a3a",{roughness:.8}),$=s("#eef0ea",{roughness:.6}),Y=o(256,128,(qe,_t,st)=>{qe.fillStyle="#6f7376",qe.fillRect(0,0,_t,st);for(let et=0;et<12;et++)for(let it=-1;it<18;it++)qe.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,qe.fillRect(it*16+et%2*8,et*st/12,15,st/12-1)}),W=new Kt({map:Y,roughness:.95,side:Lt});B.position.copy(w(213,4)),B.rotation.y=(ke?Math.PI/2:0)-Math.PI/4,i.add(B);let Ee=(qe,_t,st,et,it,vt,at)=>{let Tt=new Ut(g,at);return Tt.scale.set(qe,_t,st),Tt.position.set(et,it,vt),Tt.castShadow=Tt.receiveShadow=!0,B.add(Tt),Tt};Ee(22,9,11,0,4.5,-1,G);for(let qe of[-10.8,10.8])Ee(.9,9,.9,qe,4.5,7.2,$),Ee(.7,9,.7,qe,4.5,4.5,$);Ee(10.5,4.6,.3,.6,5.6,4.6,$),Ee(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let qe=1;qe<6;qe++)Ee(9.7,.08,.35,.6,3.7+qe*.63,4.75,s("#b9bab3"));Ee(11.4,.35,1.6,.6,3.3,5.2,$),Ee(2.2,2.6,.3,-7.8,5.6,4.6,$),Ee(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let qe=0;qe<4;qe++)Ee(2.2,.6,.2,8.6,7.2-qe*.85,4.6,$);let Ke=(qe,_t,st)=>new K(qe,_t,st),he=new Ut(r([[Ke(-12.2,9.1,8.6),Ke(12.2,9.1,8.6),Ke(12.2,13,-1),Ke(-12.2,13,-1)],[Ke(-12.2,13,-1),Ke(12.2,13,-1),Ke(12.2,9.1,-8),Ke(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),W);he.castShadow=!0,B.add(he),Ee(24.6,.8,.4,0,8.9,8.6,$);for(let qe of[-11.05,11.05]){let _t=new Ut(r([[Ke(qe,9,7.6),Ke(qe,9,-7),Ke(qe,12.8,-1),Ke(qe,12.8,-.9)]]),X("#1f5a3a"));B.add(_t)}for(let qe of[13,21.4]){let _t=new Ut(new Wt(1,1,3,10),s("#191b1e"));_t.position.set(qe,1.5,2.6),B.add(_t)}let Qe=[],Ve=(qe,_t,st,et,it)=>{for(let vt=0;vt<it;vt++)Qe.push([w(pn(qe,st,vt/(it-1)),pn(_t,et,vt/(it-1)),.7),3.4,1.7,1.8,Ce+a()*.3])};Ve(203,-28,228,-28,5),Ve(230,-22,230,24,7),Ve(203,29,228,29,5),A(g,s("#5d5e60"),Qe)}Pe(...(B=>[B.x,-B.z])(ee.P(...t(m+4,-3.7))),34,ee.P(...t(m+4,-3.7)).y),n(new Wt(.14,.22,30,7),P,!1).position.copy(de.P(...t(m+7,1),15));{let B=[],G=[];for(let[et,it]of[[-17,24],[-26,14]]){let vt=at=>-at*Jt+de.turn;for(let at=0;at<5;at++){let Tt=jt=>{let[ht,v]=t(m+9+at*2.3,et);return de.P(ht+jt*Math.cos(et*Jt),v-jt*Math.sin(et*Jt),1.2+at*1.2)};B.push([Tt(0),it,.28,1.4,vt(et)]);for(let jt of[-it/2+.2,0,it/2-.2]){let ht=Tt(jt),v=1.2+at*1.2;ht.y-=v/2,G.push([ht,.2,v,.2,vt(et)])}}}A(g,s("#b9bec2",{metalness:.4,roughness:.4}),B),A(g,s("#6f767b"),G);let[$,Y]=t(m+15,4),W=[];for(let et=0;et<16;et++){let it=et/16*6.283;W.push([de.P($+Math.cos(it)*9,Y+Math.sin(it)*7,.5),2.6,1.8,2,a()*3])}A(new Ti(.6,0),s("#8b8984",{flatShading:!0}),W),A(new _n(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([et,it,vt])=>[de.P($+et,Y+it,vt*.6),vt,vt,vt]));let Ee=(et,it,vt)=>de.by(1,et,it,vt),Ke=[],he=[],Qe=Math.PI/4+de.turn;for(let[et,it,vt,at]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])Ke.push([Ee(et,vt,0),Ee(it,at,0),Ee(it,at,11),Ee(et,vt,11)]);Ke.push([Ee(100,45,11),Ee(168,45,11),Ee(168,59,11),Ee(100,59,11)]),n(r(Ke,et=>et===2||et===3?[0,0,5,4]:[0,0,22,et===4?5:4]),H,!1,!1);for(let et of[100,117,134,151,168]){for(let it of[45,59])he.push([Ee(et,it,5.5),.3,11,.3,Qe]);he.push([Ee(et,52,11),.3,.3,14,Qe])}for(let et of[45,59])he.push([Ee(134,et,11),68,.3,.3,Qe]);A(g,P,he);let Ve=s("#e0a92a"),qe=s("#2f62b5"),_t=s("#b8402f"),st=(et,it,vt,at,Tt,jt,ht,v=0)=>b(w(et,it,vt),at,Tt,jt,Ce+v,ht);for(let et of[268,288]){st(et,-154,5,.6,10,.6,qe);for(let it of[-1,1]){let vt=st(et,-154+it*2,5,.45,10.6,.45,qe);vt.rotation.order="YXZ",vt.rotation.x=it*.38}}st(278,-154,10,21,.5,.5,qe);for(let et of[274,282])st(et,-154,2,2,.3,1,s("#22252a")),st(et,-154,6,.1,8,.1,P);st(302,-157,5,8,.5,8,Ve);for(let[et,it]of[[298,-161],[306,-161],[298,-153],[306,-153]])st(et,it,5.5,.6,11,.6,qe);st(302,-157,11.2,9.4,.6,9.4,_t);{let et=st(293,-157,2.7,12,.3,3,Ve);et.rotation.order="YXZ",et.rotation.z=.46;for(let it of[-1.5,1.5]){let vt=st(293,-157+it,3,12,.9,.2,_t);vt.rotation.order="YXZ",vt.rotation.z=.46}st(308,-157,2.8,.3,5.6,2.6,qe)}for(let[et,it]of[[259,-214],[259,-206],[279,-6]])b(w(et,it,4),4,8,4,Ce,s("#2f7a4b")),b(w(et,it,8.2),4.4,.5,4.4,Ce,s("#e9ecea"));ie([U(26,72),...Array.from({length:13},(et,it)=>U(85,48-it*8)),U(26,-72)].map(([et,it])=>w(et,it)),3.4,re,.35),ie([U(18,84),U(-9,40),U(-9,-40),U(18,-84)].map(([et,it])=>w(et,it)),8,P,.2),A(g,s("#fff"),[U(50,-45),U(70.7,0),U(50,45)].map(([et,it])=>[w(et,it,.15),1.3,.25,1.3,Ce]))}{let[B,G]=[-398,-161],$=s("#3d4348"),Y=s("#b9ad97"),W=ke?0:-Math.PI/2;for(let Ee of[-1,1])b(w(B+14,G+Ee*62,3.6),30,7.2,9,W+Ee*Math.PI/4*-1+Math.PI/4*1,Y),b(w(B+14,G+Ee*62,7.6),33,.8,12,W+Ee*Math.PI/4*-1+Math.PI/4,$);ie([w(B+6,G-40),w(B-22,G-14),w(B-22,G+14),w(B+6,G+40)],16,P,.3),A(g,s("#fff"),[[B+127,G],[B+64,G-64],[B+64,G+64]].map(([Ee,Ke])=>[w(Ee,Ke,.2),1.4,.3,1.4,Ce]))}{let B=ke?ee:de,G=o(512,ke?300:256,(st,et,it)=>{st.fillStyle="#f4f5f2",st.fillRect(0,0,et,it);let vt=ke?74:8;st.fillStyle="#2446a4",st.fillRect(8,vt,et-16,it-vt-8),st.textAlign="center",st.font="bold 40px Arial",st.fillStyle="#f4f5f2",st.fillText("HOME",92,vt+46),st.fillText("GUEST",et-96,vt+46),st.font="bold 30px Arial",st.fillText("INN",256,vt+140);for(let[at,Tt]of[["BALL",96],["STRIKE",256],["OUT",et-96]])st.fillText(at,Tt,it-44);st.fillStyle="#15181c",st.fillRect(48,vt+58,88,66),st.fillRect(et-140,vt+58,88,66),st.fillRect(232,vt+24,48,78)}),[$,Y,W,Ee,Ke]=ke?[123,20,15,8.8,12]:[168,22,14,7,17],he=B.by(-1,$,Y,Ke),Qe=new In,Ve=s(ke?"#6a5a48":"#3b3a3c");Qe.position.copy(he),Qe.lookAt(B.P(0,30,Ke-3));let qe=new Ut(g,s("#83898d")),_t=new Ut(new En(W,Ee),new Qt({map:G,color:"#c9c9c9"}));qe.scale.set(W+.4,Ee+.4,.8),qe.castShadow=!0,_t.position.z=.45,Qe.add(qe,_t);for(let st of[-W*.25,W*.25]){let et=new Ut(g,Ve);et.scale.set(1.1,Ke,.9),et.position.set(st,-Ke/2-1,-.7),Qe.add(et)}i.add(Qe)}let ot=["oak","oak","bare","bare","bare","birch","pine","pine"].map(B=>({k:B,l:[],m:new Qt({map:Fe(B),alphaTest:.32,side:Lt,color:B==="pine"?"#b9c5b2":"#cfcdca"})})),pt=(B,G,$,Y)=>[[0,0],[Y,0],[-Y,0],[0,Y],[0,-Y]].some(([W,Ee])=>le(B,G+W,$+Ee)),Nt=(B,G,$,Y)=>{let W=Math.hypot(B,G),Ee=Math.atan2(B,G)/Jt,Ke=E(1,B,G),he=E(-1,B,G),Qe=_(1,B,G),Ve=_(-1,B,G);return Math.abs(Ee)<=47&&W<m+9||Qe>-34&&Qe<m+12&&Ke>-2&&Ke<$(Qe)||Ve>-34&&Ve<m+12&&he>-2&&he<Y(Ve)||W<52},ct=(B,G)=>{if([De,_e].some(W=>pt(W,B,G,5))||pt(ne,B,G,12)||be.some(W=>pt(W,B,G,6))||[J,fe,C].some(W=>pt(W,B,G,4))||B>150&&B<200&&G<-24&&G>-96||B>-64&&B<200&&G<-20&&G>-104||Nt((B-G)*N,(B+G)*N,()=>30,W=>W<78?36:W<130?27:12))return!0;let $=-100-G,Y=B+12;return!!Nt(($-Y)*N,($+Y)*N,W=>W>88&&W<176?66:40,()=>30)},Gt=w(45,-12),Ct=(B,G,$,Y,W)=>{let Ee=W??(Y?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),Ke=Ee>5?.48:.7;ot[Ee].l.push([w(B,G,-.5),$*Ke,$,$*Ke,a()*6])};for(let B=-500;B<560;B+=10)for(let G=-520;G<460;G+=10){let $=B+a()*9,Y=G+a()*9,W=w($,Y),Ee=L($,Y);if(Ee>.1&&Ee<7.5||Math.hypot(W.x-Gt.x,W.z-Gt.z)>432||ct($,Y))continue;let Ke=[[34,0],[-34,0],[0,34],[0,-34]].some(([Qe,Ve])=>ct($+Qe,Y+Ve));if(a()>(Ke?.97:.46))continue;let he=a()<(Y<-230&&$<40&&$>-110?.75:Y<-100?.3:.24);Ct($,Y,(he?50:43)*(.72+a()*.5),he)}for(let[B,G,$,Y]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Ct(B,G,$,Y>5,Y);let Mt=[[0,0]];for(let B of[70,130,196])for(let G=-45;G<=45;G+=7.5)Mt.push(t(B,G));for(let B of[-1,1])Mt.push([B*62,26],[B*40,6]);let Xt=(B,G,$)=>{let Y=B.x,W=-B.z,Ee=Math.atan2(G.x-Y,-G.z-W),Ke=Mt.map(([Qe,Ve])=>[Math.atan2(Qe-Y,Ve-W),Math.hypot(Qe-Y,Ve-W)]),he=(Qe,Ve)=>Math.abs(((Qe-Ve)/Jt+540)%360-180);return $.map(([Qe,Ve,qe])=>{let _t=Qe.x-Y,st=-Qe.z-W,et=Math.hypot(_t,st),it=Math.atan2(_t,st);if(et<120&&he(it,Ee)<85||et<Ve*.9)return!0;let vt=Math.atan(Ve*.5/et)/Jt+1.5;return Ke.some(([at,Tt])=>et<Tt&&he(it,at)<vt&&B.y*(1-et/Tt)<Qe.y+qe*.97)})},Mn=[[e(0,ke?-106:-124,ke?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let B of ot)B.l.sort((G,$)=>G[0].lengthSq()-$[0].lengthSq());for(let B of ot){let G=A(Be,B.m,B.l);G&&(G.renderOrder=1,G.frustumCulled=!1,S.push({m:G,hide:($=>Y=>Y?Xt(Y.E,Y.A,B.l):$??=Mn.map(([W,Ee])=>Xt(W,Ee,B.l)).reduce((W,Ee)=>W.map((Ke,he)=>Ke||Ee[he])))(null),at:B.l.map($=>$[0]),was:B.l.map(($,Y)=>{let W=new Yt;return G.getMatrixAt(Y,W),W})}))}{let B=o(4096,256,($,Y,W)=>{$.clearRect(0,0,Y,W);for(let[Ee,Ke,he]of[[100,.92,.5],[160,.74,.22]]){for(let Qe=0;Qe<Ee;Qe++){let Ve=W*Ke*(.72+a()*.28),qe=a()*Y;$.drawImage(ot[a()<.3?6:Math.floor(a()*5)].m.map.image,qe-Ve*.36,W-Ve,Ve*.72,Ve)}$.globalCompositeOperation="source-atop",$.fillStyle=`rgba(170,162,158,${he})`,$.fillRect(0,0,Y,W),$.globalCompositeOperation="source-over"}});B.wrapS=Pn;let G=new Ut(new Wt(465,465,86,72,1,!0),new Qt({map:B,side:Sn,transparent:!0,alphaTest:.3}));B.repeat.x=2,G.position.set(Gt.x,ke?31:40,Gt.z),i.add(G)}{let B=o(256,128,($,Y,W)=>{$.clearRect(0,0,Y,W);for(let Ee=0;Ee<230;Ee++){let Ke=Y*(.5+(a()-.5)*.5),he=(Ke-Y/2)/Y*2.4+(a()-.5)*.8,Qe=W*(.35+a()*.6);$.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],$.lineWidth=1+a()*1.8,$.beginPath(),$.moveTo(Ke,W),$.quadraticCurveTo(Ke+he*Qe*.3,W-Qe*.6,Ke+he*Qe*.8,W-Qe),$.stroke(),a()<.5&&($.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],$.fillRect(Ke+he*Qe*.7,W-Qe*.9,5,4))}}),G=[];for(let $=-330;$<420;$+=8)for(let Y=-400;Y<340;Y+=8){let W=$+a()*7,Ee=Y+a()*7,Ke=Math.hypot(W-(ke?0:60),Ee-(ke?-190:60));if(Ke>330||ct(W,Ee)||a()>(Ke<210?.85:.3))continue;let he=4+a()*5;G.push([w(W,Ee,-.3),he*1.9,he,he*1.9,a()*6])}A(Be,new Qt({map:B,alphaTest:.4,side:Lt,color:"#c9bda9"}),G)}{let B=o(512,128,(Y,W,Ee)=>{Y.clearRect(0,0,W,Ee);for(let Ke=0;Ke<900;Ke++){let he=a()*W,Qe=Ee*(.25+a()*.6);Y.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],Y.lineWidth=1+a()*1.6,Y.beginPath(),Y.moveTo(he,Ee),Y.quadraticCurveTo(he+a()*14-7,Ee-Qe*.6,he+a()*34-17,Ee-Qe),Y.stroke()}}),G=[],$=(Y,W)=>Y.slice(0,-1).forEach((Ee,Ke)=>{let he=Y[Ke+1];G.push([Ee,he,he.clone().setY(he.y+W),Ee.clone().setY(Ee.y+W)])});B.wrapS=Pn;for(let Y of[5,12,20]){let W=[];for(let Ee=-45;Ee<=9;Ee+=3)W.push(ee.P(...t(m+Y+a()*2,Ee)));$(W,5+Y*.2)}for(let Y of[13,21,30]){let W=[];for(let Ee=80;Ee<=206;Ee+=9)W.push(ee.by(-1,Ee,(Ee<130?8:0)+Y+a()*3));$(W,5+Y*.14)}for(let Y of[5,12]){let W=[];for(let Ee=26;Ee<=45;Ee+=3)W.push(de.P(...t(m+Y,Ee)));$(W,5+Y*.2)}n(r(G,Y=>[Y*.31,0,Y*.31+.31,1]),new Qt({map:B,alphaTest:.35,side:Lt,color:"#ded3c0"}),!1,!1)}let Wn=ke?de:ee;for(let B of ke?[-1,1]:[1])for(let G=78;G<(ke?170:104);G+=7+a()*12)h.push(Wn.by(B,G,(ke&&B>0?34:24)+a()*4));for(let B=0;B<7;B++)h.push(w(201-a()*1.5,-12+B*4+a()*2));for(let B=0;B<9;B++)h.push(w(66+B*4.4+a()*3,ke?-66-a()*6:-46-a()*10));return ve.thin=B=>{for(let G of S)G.m.count=Math.ceil(G.at.length*(.25+.75*B))},ve}function n_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:p,link:d,pipe:S,yellow:m,box:g,offOf:M,alongOf:A,later:b,woods:D,paintTree:E,cross:_,flagpole:R}){let H=[21.8,230.5],P=74/99.6,re=-66.6/99.6,ie=(L,w,O=0)=>e(H[0]+P*L-re*w,H[1]+re*L+P*w,O),oe=(L,w)=>(L-H[0])*-re+(w-H[1])*P,ve=Math.atan2(-re,P)*-1,Fe=(L,w)=>{let O=Math.atan2(L,w)/Jt,k=Math.hypot(L,w);return O>-46&&O<-9&&k>207+Math.max(0,O+20)*1.6&&k<330&&oe(L,w)<-13},Be=(L,w={})=>s(L,{side:Lt,...w});{let O=new En(1300,1300,170,170);O.rotateX(-Math.PI/2),O.translate(0,0,-60);let k=O.attributes.position,ee=[],de=new Bt,Ce=new Bt("#5f7236"),le=new Bt("#7d7a45"),De=new Bt("#97928b"),ne=new Bt("#6b5239");for(let Q=0;Q<k.count;Q++){let Me=k.getX(Q),be=-k.getZ(Q),$e=Math.hypot(Me,be),U=Math.atan2(Me,be)/Jt,J=$e<212&&Math.abs(U)<70||Math.max(Math.abs(Me),Math.abs(be))<60;k.setY(Q,J?-.8:-.25),de.copy(Ce).lerp(le,a()*.9),(M(1,Me,be)>38&&A(1,Me,be)<175&&(be>-60||Me>40)||$e>345&&U<0&&U>-75)&&de.lerp(ne,.55+a()*.4),Fe(Me,be)&&de.copy(De).multiplyScalar(.9+a()*.16),ee.push(de.r,de.g,de.b)}O.setAttribute("color",new Vt(ee,3)),O.computeVertexNormals();let ue=o(512,512,(Q,Me)=>{Q.fillStyle="#fff",Q.fillRect(0,0,Me,Me);for(let be=0;be<9e3;be++)Q.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Q.globalAlpha=.2+a()*.4,Q.fillRect(a()*Me,a()*Me,1+a()*3,1+a()*3)});ue.wrapS=ue.wrapT=Pn,ue.repeat.set(30,30),n(O,new Kt({vertexColors:!0,map:ue,roughness:1}),!1).receiveShadow=!1}n(r([[ie(-420,-11,.06),ie(520,-11,.06),ie(520,11,.06),ie(-420,11,.06)]]),Be("#6e6e73"),!1);{let L=[];for(let w=-300;w<420;w+=26)L.push([ie(w,-.25,.12),ie(w+12,-.25,.12),ie(w+12,.25,.12),ie(w,.25,.12)]);n(r(L),Be("#cfc27a"),!1)}{let L=[],w=[];for(let O of[-250,-150,-58,34,200])L.push([ie(O,14,16),.9,32,.9,0]),w.push([ie(O,14,29),7,.5,.5,ve+Math.PI/2]);f(new Wt(.42,.55,1,7),s("#6d5a48"),L),f(g,s("#5d4c3d"),w)}{let L=[];for(let k=-45;k<=45;k+=3)L.push(e(...t(l(k)+.3,k)));p(L,4,m,.34);let w=[],O=(k,ee)=>e(...t(l(k)-.1,k),ee);for(let[k,ee]of[[-12,-4],[-2.4,14.6]])for(let de=0,Ce=6;de<Ce;de++){let le=pn(k,ee,de/Ce),De=pn(k,ee,(de+1)/Ce);w.push([O(le,.25),O(De,.25),O(De,3.75),O(le,3.75)])}n(r(w),Be("#1d5f45",{roughness:.85}),!0),f(new Wt(1,1,1,7),S,[-4,-3.2,-2.4].map(k=>[O(k,2.3),.24,4.6,.24]))}p([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,S,.22),p([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,S,.22);{let L=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],w=s("#8a7862");p(L,14,S,.22),p(L,7,S,.16),b.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),d,!1,!1));for(let O=0;O<3;O++){let k=L[O].clone().lerp(L[O+1],.5),ee=L[O+1].clone().sub(L[O]);k.y=.5,u(k,ee.length(),1,.5,-Math.atan2(ee.z,ee.x),w)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),Be("#174f3a",{roughness:1}),!0)}b.push(u(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[L,w,O,k]of[[-1,17,39,24],[1,14,34,20]]){let ee=(Q,Me,be)=>h(L,Q,Me,be),de=k+9,Ce=s("#1f3a2c"),le=(Q,Me,be,$e,U,J)=>[ee(Q,be,U),ee(Me,$e,U),ee(Me,$e,J),ee(Q,be,J)],De=Math.PI/2-L*Math.PI/4;L<0?n(r([le(w,O,de,de,.6,6.6),le(w,w,k,de,.6,6.8),le(O,O,k+3,de,.6,6.8)]),Be("#1f7152",{roughness:.9}),!0):n(r([le(w,w,k,de,0,7),le(O,O,k,de,0,7)],()=>[0,0,3,2.3]),d,!1,!1),n(r([[ee(w-1.4,k-2,8.8),ee(O+1.4,k-2,8.8),ee(O+1.4,de+1,7.3),ee(w-1.4,de+1,7.3)]]),Be("#33423b"),!0),n(r([le(w-1.4,O+1.4,k-2,k-2,7.7,8.7),le(w-1.4,O+1.4,de+1,de+1,6.4,7.25)]),Be("#1a2f24"),!1),n(r([le(w-1.4,O+1.4,k-2.05,k-2.05,8.68,8.92)]),Be("#c9d2cf"),!1),u(ee((w+O)/2,de-1.6,1.7),O-w-2,.25,1.4,De,s("#b9bdb8")),u(ee((w+O)/2,de-.3,3),O-w,.5,.3,De,Ce),u(ee((w+O)/2,k,.5),O-w,1,.4,De,Ce);let ne=[],ue=4;for(let Q=0;Q<=ue;Q++)for(let Me of[k,de])ne.push([ee(pn(w+.3,O-.3,Q/ue),Me,Me===k?3.8:3.4),.5,Me===k?7.6:6.8,.5,De]);f(g,Ce,ne);for(let Q=0;Q<=ue;Q++)for(let Me of[-1,1]){let be=pn(w+.3,O-.3,Q/ue),$e=ee(be,k,5.6),U=ee(vn(be+Me*2.3,w,O),k,7.7),J=$e.distanceTo(U);if(J<2.4)continue;let _e=n(new Wt(.2,.2,J,5),Ce,!1);_e.position.copy($e).lerp(U,.5),_e.quaternion.setFromUnitVectors(new K(0,1,0),U.clone().sub($e).normalize())}if(n(r([le(w,O-3.5,k,k,1,6.6)],()=>[0,0,6,1.9]),d,!1,!1),n(new Wt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(ee(O-2,k+3,1.5)),L<0){let Q=o(256,64,($e,U,J)=>{$e.fillStyle="#e9ebe6",$e.fillRect(0,0,U,J),$e.fillStyle="#2a62b8",$e.font="bold 50px Arial",$e.textAlign="center",$e.textBaseline="middle",[..."HOME"].forEach((_e,fe)=>$e.fillText(_e,U*(.16+fe*.227),J/2+3))}),Me=k-2.15,be=(w+O)/2;n(r([[ee(be+3,Me,7.5),ee(be-3,Me,7.5),ee(be-3,Me,8.65),ee(be+3,Me,8.65)]],()=>[1,0,0,1]),new Qt({map:Q,side:Lt}),!1,!1)}}let Pe=(L,w,O,k,ee)=>{let de=[],Ce=[];for(let le=0;le<5;le++)de.push([L(0,le*2.3,1.2+le*1.25-(k==="#f0f2f0"?.3:0)),O,k==="#f0f2f0"?.9:.28,1.5,w]),Ce.push([L(0,le*2.3-1.1,.5+le*1.2),O,.2,.9,w]);f(g,s(k,{roughness:.5}),de);for(let le of[-O/2+.2,O/2-.2])for(let De=0;De<5;De++)Ce.push([L(le,De*2.3,(4+De*1.25)/2),.18,4+De*1.25,.18,w]);Ce.push([L(0,10.4,9.2),O,.2,.2,w],[L(0,10.4,7.6),O,.2,.2,w]),f(g,s(k==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),Ce);for(let le=0;le<5;le++)for(let De=1.5-O/2;De<O/2;De+=2.4)a()<ee&&c.push(L(De,le*2.3,1.2+le*1.25))};for(let[L,w,O]of[[-1,66,33],[1,52,30]])Pe((k,ee,de)=>h(L,w+k,O+ee,de),Math.PI/2-L*Math.PI/4,17,"#2b63c9",.45);{let L=16.3*Jt;Pe((w,O,k)=>{let[ee,de]=t(l(-16.3)+5+O,-16.3);return e(ee+w*Math.cos(L),de+w*Math.sin(L),k)},L,22,"#f0f2f0",.3)}R(...t(214,-8.3),27);{let[L,w]=t(200,-2.2),O=2.2*Jt,k=s("#e6e9e4");u(e(L,w,4.4),17,8.8,11,O,s("#23402f")),u(e(L,w,9),19,.5,13,O,k),u(e(L+4,w-5.6,5.4),4.6,3,.3,O,s("#141a17")),u(e(L-4.6,w-5.6,3.6),3,6.8,.3,O,k)}{let L=[];for(let O=-40;O<-20;O+=1.9+a()*2.4){let k=1.5+a()*1.7;L.push([e(...t(l(O)+11+a()*5,O),k*.35),k*1.3,k*.85,k,a()*3])}f(new Ti(1,0),s("#96938c",{flatShading:!0}),L);let w=s("#6b5a49");for(let O of[-35.5,-27]){let k=e(...t(l(O)+23,O)),ee=-O*Jt,de=Math.cos(ee),Ce=Math.sin(ee),le=(De,ne)=>k.clone().add(new K(De*Ce,ne,De*de));u(le(0,2.5),6,.25,2.5,ee,w),u(le(2.3,1.5),6,.2,.9,ee,w),u(le(-2.3,1.5),6,.2,.9,ee,w),u(le(0,1.2),4.4,2.3,.3,ee,w)}}{let[L,w]=t(187,-48.5);u(e(L,w,4),4.2,8,4.2,.6,s("#e9ecea")),u(e(L,w,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let ke=(L,w,O,k,ee,de,Ce,le=.32)=>{let De=new In;De.position.copy(L),De.rotation.y=ee;let ne=new Ut(g,de);ne.scale.set(w,k,O),ne.position.y=k/2,ne.castShadow=!0,De.add(ne);let ue=(J,_e,fe)=>new K(J,_e,fe),Q=w/2+1,Me=O/2+1,be=k+w*le,$e=new Ut(r([[ue(-Q,k,Me),ue(-Q,k,-Me),ue(0,be,-Me),ue(0,be,Me)],[ue(Q,k,-Me),ue(Q,k,Me),ue(0,be,Me),ue(0,be,-Me)]]),Ce);$e.castShadow=!0;let U=new Ut(r([[ue(-w/2,k,O/2),ue(w/2,k,O/2),ue(0,be-.4,O/2),ue(0,be-.4,O/2)],[ue(-w/2,k,-O/2),ue(w/2,k,-O/2),ue(0,be-.4,-O/2),ue(0,be-.4,-O/2)]]),de);return De.add($e,U),i.add(De),De},N=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],X=new Qt({color:"#39434d"}),me=s("#f7f7f3"),se=[[],[]];N.forEach(([L,w,O,k,ee,de,Ce],le)=>{let De=ke(ie(L,w),ee,de,Ce,ve+(le%2?0:Math.PI/2),Be(O),Be(k),.3);for(let ne of[-1,1])for(let ue of[-1,0,1])for(let Q of["z","x"]){let Me=ue*(Q==="z"?ee:de)*.31;for(let[be,$e,U]of[[se[0],1,.16],[se[1],.74,.26]]){let J=new On;J.scale.set(Q==="z"?3.4*$e:U,4.6*($e+.06),Q==="z"?U:3.4*$e),J.position.set(Q==="z"?Me:ne*(ee/2+.05),Ce*.55,Q==="z"?ne*(de/2+.05):Me),De.add(J),be.push(J)}}}),[me,X].forEach((L,w)=>{i.updateMatrixWorld(!0);let O=se[w],k=new ei(g,L,O.length);O.forEach((ee,de)=>k.setMatrixAt(de,ee.matrixWorld)),i.add(k)});{let L=ke(ie(122,32),22,44,9,ve+Math.PI/2,Be("#d9d8cf"),Be("#8a938f"),.2),w=(O,k,ee,de,Ce,le,De)=>{let ne=new Ut(g,De);ne.scale.set(O,k,ee),ne.position.set(de,Ce,le),L.add(ne)};for(let O of[-1,1])w(.3,7,11,O*11.1,3.6,-14,me),w(.3,7.4,24,O*11.1,3.8,7,s("#2a2d30"))}{let L=(w,O,k,ee,de)=>{let Ce=new In;Ce.position.copy(e(w,O)),Ce.rotation.y=de;let le=o(1024,256,(U,J,_e)=>{U.fillStyle="#cbbd9f",U.fillRect(0,0,J,_e),U.fillStyle="rgba(90,75,50,.12)";for(let fe=0;fe<_e;fe+=7)U.fillRect(0,fe,J,1.5);for(let fe=0;fe<14;fe++)for(let C=0;C<3;C++){let Ne=(fe+.32)*J/14,Te=(C+.24)*_e/3;U.fillStyle="#f3f0e6",U.fillRect(Ne-3,Te-3,32,46),U.fillStyle=(fe*5+C*3)%7<2?"#ffdf9e":"#3a4650",U.fillRect(Ne,Te,26,40)}}),De=new Kt({map:le,roughness:.9}),ne=Be("#3f444c"),ue=new Ut(g,De);ue.scale.set(k,30,ee),ue.position.y=15,Ce.add(ue);let Q=(U,J,_e)=>new K(U,J,_e),Me=k/2+2,be=ee/2+2,$e=k/2-ee*.42;Ce.add(new Ut(r([[Q(-Me,30,be),Q(Me,30,be),Q($e,46,0),Q(-$e,46,0)],[Q(Me,30,-be),Q(-Me,30,-be),Q(-$e,46,0),Q($e,46,0)],[Q(Me,30,be),Q(Me,30,-be),Q($e,46,0),Q($e,46,0)],[Q(-Me,30,-be),Q(-Me,30,be),Q(-$e,46,0),Q(-$e,46,0)]]),ne)),i.add(Ce)};L(-12,-185,118,56,.16),L(-205,-330,118,56,-.3)}let Oe=["oak","bare","bare","bare","pine","pine"].map(L=>({k:L,l:[],m:new Qt({map:E(L),alphaTest:.32,side:Lt,color:L==="pine"?"#aebba9":"#c4c2c0"})})),z=(L,w,O,k,ee)=>{let de=Math.atan2(L,w)/Jt,Ce=Math.hypot(L,w);if(!ee){if(Fe(L,w)||Math.abs(oe(L,w))<20||Math.abs(de)<=46&&Ce<l(vn(de,-45,45))+34||w>-150&&Ce<190&&Math.abs(L)<(w+126)*.6+26||L<0&&M(-1,L,w)<90&&A(-1,L,w)>-20&&A(-1,L,w)<235)return;for(let[Q,Me]of[...N,[122,32]]){let be=ie(Q,Me);if(Math.hypot(be.x-L,-be.z-w)<34)return}if(Ce<62||Math.abs(L+12)<92&&w<-128&&w>-260||Math.hypot(L+205,w+330)<90||L<-40&&w<-20&&w>-300&&a()<.85)return;let ne=M(1,L,w),ue=A(1,L,w);if(ue>10&&ue<160&&ne>-5&&ne<45)return}let le=k?4+(a()<.5?0:1):Math.floor(a()*4),De=k?.5:.72;Oe[le].l.push([e(L,w,-.5),O*De,O,O*De,a()*6])};for(let[L,w,O,k]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])z(...t(L,w),O,k,!0);for(let L=140;L>-60;L-=13)for(let w of[47,66,90,118]){let O=h(1,L+a()*9,w+a()*9);z(O.x,-O.z,46+a()*24,a()<.55)}for(let L=-62;L<-13;L+=1.5)for(let w of[348,372,398])z(...t(w+a()*14,L+a()),44+a()*18,a()<.55);for(let L=0;L<480;L++){let w=a()*360-180,O=80+a()**.7*330;w<-52&&w>-118&&O<300||w>-52&&w<3&&O<335||w>=3&&w<62&&a()<.35||z(...t(O,w),36+a()*20,a()<(w>60?.4:.12))}for(let L of Oe){let w=f(_,L.m,L.l);w&&(w.renderOrder=1,w.frustumCulled=!1,D.push({m:w,at:L.l.map(O=>O[0]),was:L.l.map((O,k)=>{let ee=new Yt;return w.getMatrixAt(k,ee),ee})}))}{let L=o(4096,256,(O,k,ee)=>{O.clearRect(0,0,k,ee);for(let[de,Ce,le]of[[110,.9,.5],[170,.72,.22]]){for(let De=0;De<de;De++){let ne=ee*Ce*(.72+a()*.28),ue=a()*k;O.drawImage(Oe[a()<.28?4:Math.floor(a()*4)].m.map.image,ue-ne*.36,ee-ne,ne*.72,ne)}O.globalCompositeOperation="source-atop",O.fillStyle=`rgba(166,162,164,${le})`,O.fillRect(0,0,k,ee),O.globalCompositeOperation="source-over"}});L.wrapS=Pn;let w=new Ut(new Wt(455,455,72,72,1,!0),new Qt({map:L,side:Sn,transparent:!0,alphaTest:.3}));L.repeat.x=2,w.position.y=33,i.add(w)}for(let L=84;L<170;L+=6+a()*11)c.push(h(-1,L,(L>98?38:31)+a()*4));for(let L=66;L<108;L+=7+a()*9)c.push(h(1,L,28+a()*4));for(let[L,w]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(w,L)))}function i_(i,e){let t=new zl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Vn,t.toneMapping=yo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new qr,s=new Kn(40,1.78,.5,2600),r=Of(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=e.own===4,f=l||h?46:c?40:a?50:e.base*.67;n.fog=a?new ur("#c9b9a8",260,1300):new ur("#6a5577",300,1500);let u=e.wall,p=y=>{let V=vn(y,-45,45),F=0;for(;F<u.length-2&&V>u[F+1].d;)F++;let j=u[F],Z=u[F+1],[ae,ye]=an(j.r,j.d),[xe,Ye]=an(Z.r,Z.d),[ut,zt]=an(1,V);return(ae*(Ye-ye)-ye*(xe-ae))/(ut*(Ye-ye)-zt*(xe-ae))},d=(y,V,F,j=!0)=>{let Z=new Ut(y,V);return Z.castShadow=!!F,Z.receiveShadow=j,n.add(Z),Z},S=(y,V={})=>new Kt({color:y,roughness:.85,...V}),m=(y,V)=>{let F=[],j=[];y.forEach((ae,ye)=>{let xe=V?V(ye):[0,0,1,1],Ye=[[xe[0],xe[1]],[xe[2],xe[1]],[xe[2],xe[3]],[xe[0],xe[3]]];for(let ut of[0,1,2,0,2,3])F.push(ae[ut].x,ae[ut].y,ae[ut].z),j.push(...Ye[ut])});let Z=new dn;return Z.setAttribute("position",new Vt(F,3)),Z.setAttribute("uv",new Vt(j,2)),Z.computeVertexNormals(),Z},g={value:1};if(n.add(new Ut(new _n(1900,32,20),new _i({uniforms:{dusk:g},side:Sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let y=[];for(let F=0;F<420;F++){let j=r()*6.283,Z=.32+r()*1.1;y.push(Math.cos(j)*Math.cos(Z)*1700,Math.sin(Z)*1700,Math.sin(j)*Math.cos(Z)*1700)}let V=new dn;V.setAttribute("position",new Vt(y,3)),n.add(new Rs(V,new ls({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let y=Math.round(130*(e.city??1)),V=Math.round(y*1.6),F=ni(256,512,(ae,ye,xe)=>{ae.fillStyle="#000",ae.fillRect(0,0,ye,xe);for(let Ye=6;Ye<xe;Ye+=9)for(let ut=4;ut<ye;ut+=11)r()<.27&&(ae.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ae.globalAlpha=.15+r()**2*.85,ae.fillRect(ut,Ye,5,4))}),j=new ei(new ln(1,1,1),new Kt({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:F,emissiveIntensity:.7}),Math.max(1,V)),Z=new Yt;for(let ae=0;ae<V;ae++){let ye=ae<y?-85+r()*170:95+r()*170,xe=620+r()*420,Ye=22+r()**2.4*(e.city==null?105:40+100*e.city),[ut,zt]=an(xe,ye);Z.compose(Dt(ut,zt,Ye/2-4),new Hn().setFromAxisAngle(new K(0,1,0),r()*.5),new K(28+r()*42,Ye,28+r()*42)),j.setMatrixAt(ae,Z)}V&&n.add(j)}n.add(a?new vr("#bcd2ff","#6b5a3c",1.05):new vr("#8fa8ee","#2b3a22",.62));let M=new Ls(a?"#ffe2b4":"#fff4dc",a?3:2.7);M.position.copy(a?Dt(-190,-40,190):Dt(70,-70,260)),M.target.position.copy(Dt(0,105)),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-4e-4,M.shadow.normalBias=.35,Object.assign(M.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(M,M.target);let A=new Ls("#dfeaff",.9);A.position.copy(Dt(-150,40,120)),n.add(A);let b=new Ls("#cfe0ff",.8);b.position.copy(Dt(30,330,120)),n.add(b);let D=(y,V)=>{let[F,j]=an((y<0?u[0]:u.at(-1)).r*V,45*y),Z=1-Math.min(1,V*V);return{x:F,y:j,nx:y*Math.SQRT1_2,ny:-Math.SQRT1_2,u:Z,o:9+17*Z,b:y>0?135:225}},E=[];{let y=(V,F)=>({...D(V,1.02),nx:Math.sin(F*Jt),ny:Math.cos(F*Jt),b:F,corner:!0});for(let V of[54,70,86,102,118])E.push(y(1,V));for(let V=1.02;V>.03;V-=.11)E.push(D(1,V));for(let V=135;V<=225;V+=7.5)E.push({x:0,y:0,nx:Math.sin(V*Jt),ny:Math.cos(V*Jt),u:1,o:26,b:V});for(let V=.03;V<1.03;V+=.11)E.push(D(-1,V));for(let V of[242,258,274,290,306])E.push(y(-1,V))}let _=-150,R=-50,H=300,P=e.base,re=ni(2048,2048,(y,V)=>{let F=V/H,j=(He,lt)=>[(He-_)*F,V-(lt-R)*F],Z=(He,lt)=>{y.beginPath(),He.forEach((Xe,Rt)=>y[Rt?"lineTo":"moveTo"](...j(...Xe))),y.closePath(),lt&&(y.fillStyle=lt,y.fill())},ae=(He,lt,Xe,Rt)=>{y.beginPath(),y.arc(...j(He,lt),Xe*F,0,6.2832),y.fillStyle=Rt,y.fill()},ye=h?"#a3988a":l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",xe=He=>{let lt=[];for(let Xe=-45;Xe<=45;Xe+=.5)lt.push(an(p(Xe)-He,Xe));return lt};y.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",y.fillRect(0,0,V,V),a&&!l&&y.clearRect(0,0,V,V);let Ye=He=>E.filter(lt=>!lt.corner).map(lt=>{let Xe=Math.max(0,lt.o-He);return[lt.x+lt.nx*Xe,lt.y+lt.ny*Xe]});if(!h)if(l){Z([...Array.from({length:23},(lt,Xe)=>an(212+Math.max(0,Xe*2-34)*1.2,Xe*1.6-46)),an(330,-10),an(360,-46)],"#97928b");let He=(lt,Xe,Rt)=>[(lt*Xe+lt*Rt)*Math.SQRT1_2,(Xe-Rt)*Math.SQRT1_2];Z([[0,0],...xe(0)],"#5d7a33"),Z([[0,0],He(-1,0,4),He(-1,42,17),He(-1,44,24),[-22,-16],[-14,-19],[12,-19],He(1,16,20),He(1,36,20),He(1,32,14),He(1,8,9)],ye),y.strokeStyle=ye,y.lineJoin="round",y.lineWidth=4*F,y.stroke()}else if(a){let He=(We,St,Ot)=>[(We*St+We*Ot)*Math.SQRT1_2,(St-Ot)*Math.SQRT1_2],lt=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Xe=c?11:14,Rt=-25;Z([...xe(-1),...lt[1].map(We=>He(1,...We)),[Xe,Rt],[-Xe,Rt],...lt[-1].reverse().map(We=>He(-1,...We))],"#4b6b2c"),Z(c?[He(1,48,27.2),He(1,1,27.9),[Xe,Rt],[-Xe,Rt],He(-1,1,25.2),He(-1,51,20.2),[0,60]]:[He(1,68,17.8),He(1,4,25.8),[Xe,Rt],[-Xe,Rt],He(-1,4,25.8),He(-1,75,17.8),[0,60]],ye),c&&ae(0,43,58,ye)}else Z([...xe(-1),...Ye(-3)],ye),Z([[0,0],...Ye(7).filter((He,lt,Xe)=>lt&&lt<Xe.length-1)],"#356b26"),Z([[0,0],...xe(8)],"#356b26");h&&Ff({poly:Z,disc:ae,F3:(He,lt,Xe)=>[(He*lt+He*Xe)*Math.SQRT1_2,(lt-Xe)*Math.SQRT1_2],arcAt:xe,g:y,pol:an,dirt:ye}),y.save(),Z([[0,0],...xe(a?0:8)]),y.clip(),a&&(y.globalAlpha=.28),y.translate(...j(0,0)),y.rotate(-Math.PI/4);for(let He=-40;He<40;He++)for(let lt of[0,1]){y.fillStyle=He&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Xe=9.5*F;lt?y.fillRect(He*Xe,-400*F,Xe,800*F):y.fillRect(-400*F,He*Xe,800*F,Xe)}y.restore(),y.save();{let He=1.7*Math.SQRT1_2,[lt,Xe]=an(P*2.4,45);Z([[0,-1.7/Math.SQRT1_2],[-lt-He,Xe-He],[0,P*3.6],[lt+He,Xe-He]])}y.clip(),h||(l?ae(0,46,50,ye):c?ae(0,43,58,ye):a?ae(0,50,59,ye):ae(0,P*.67,P*1.055,ye)),y.restore();let ut=4.4;if(!h){c||Z([[0,ut*1.5],an(P-ut*.6,41.6),[0,P*1.414-ut*1.1],an(P-ut*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),ae(0,0,l||c?12:a?10:8.2,ye),y.strokeStyle=ye,y.lineWidth=3.4*F;for(let He of[-1,1])y.beginPath(),y.moveTo(...j(0,0)),y.lineTo(...j(...an(P,45*He))),y.stroke(),ae(He*14,-10,1.8,ye);l&&Z([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(y.strokeStyle="rgba(240,238,230,.55)",y.lineWidth=.3*F,y.beginPath(),y.arc(...j(0,f),8*F,0,6.2832),y.stroke()):ae(0,f,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f")}if(h){let He=[4.3,.33,3.3,6.4,.71],lt=Math.max(2.6,.34*F);y.strokeStyle="#f4f1e8",y.lineWidth=lt;for(let Xe of[-1,1])y.beginPath(),y.moveTo(...j(Xe*He[0],He[0])),y.lineTo(...j(...an(p(45*Xe),45*Xe))),y.stroke(),y.strokeRect(...j(Xe>0?.71+He[1]:-.71-He[1]-He[2],He[4]+He[3]/2),He[2]*F,He[3]*F)}else{y.lineWidth=Math.max(2.4,.28*F),y.strokeStyle="#f4f1e8";for(let He of[-1,1])y.beginPath(),y.moveTo(...j(He*1.6,1.6)),y.lineTo(...j(...an(p(45*He),45*He))),y.stroke(),y.lineWidth=1.7,y.strokeRect(...j(He>0?.7:-2.7,1.6),2*F,3.1*F),y.lineWidth=Math.max(2.4,.28*F)}let zt=y.getImageData(0,0,V,V),Et=zt.data,mt=5;for(let He=0;He<Et.length;He+=4){mt=mt*16807%2147483647;let lt=mt%100/100-.5,Xe=Et[He]>Et[He+1]?17:26;Et[He]+=lt*Xe,Et[He+1]+=lt*Xe,Et[He+2]+=lt*Xe*.7}y.putImageData(zt,0,0);for(let He=0;He<260;He++){let[lt,Xe]=[_+r()*H,R+r()*H],Rt=(4+r()*16)*F,[We,St]=j(lt,Xe),Ot=y.createRadialGradient(We,St,0,We,St,Rt);Ot.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Ot.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=Ot,y.fillRect(We-Rt,St-Rt,2*Rt,2*Rt)}}),ie=ni(256,256,(y,V)=>{let F=y.createImageData(V,V);for(let j=0;j<F.data.length;j+=4){let Z=90+r()*165;F.data[j]=F.data[j+1]=F.data[j+2]=Z,F.data[j+3]=255}y.putImageData(F,0,0)});ie.wrapS=ie.wrapT=Pn,ie.repeat.set(70,70),ie.colorSpace=Ci;{let y=new En(H,H);y.rotateX(-Math.PI/2);let V=d(y,new Kt({map:re,bumpMap:ie,bumpScale:1.1,roughness:.96}));V.position.copy(Dt(_+H/2,R+H/2)),a&&(V.material.transparent=!0,V.material.alphaTest=.5);let F=new Qi(1500,40);F.rotateX(-Math.PI/2),d(F,S(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let y=d(new _n(4.4,28,10,0,7,0,1.2),S(h?"#b0a596":l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:ie,bumpScale:1}),!1);y.scale.set(1,.09,1),y.position.copy(Dt(0,f,c?-1:-.1)),d(new ln(1,.12,.3),S("#fff"),!1).position.copy(Dt(0,f,c?.07:.42));for(let[F,j]of[an(P,45),[0,P*1.414],an(P,-45)]){let Z=d(new ln(.9,.22,.9),S("#fff",{roughness:.5}),!0);Z.position.copy(Dt(F,j,.12)),Z.rotation.y=Math.PI/4}d(new Wt(.62,.62,.06,5),S("#fff"),!1).position.copy(Dt(0,.2,.06))}let oe=ni(2048,512,(y,V,F)=>{y.fillStyle=o.wall,y.fillRect(0,0,V,F);for(let xe=0;xe<26;xe++)for(let Ye=0;Ye<4;Ye++)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,y.fillRect(xe*V/26,Ye*F/4,V/26,F/4),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=2,y.strokeRect(xe*V/26,Ye*F/4,V/26,F/4);for(let xe=0;xe<500;xe++){let Ye=r()*V,ut=F*.35+r()*F*.6;y.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,y.beginPath(),y.arc(Ye,ut,1.5+r()*3,0,6.2832),y.fill()}let j=V*.26,Z=V*.48,ae=F*.56,ye=F*.38;y.fillStyle="#123524",y.fillRect(j,ae,Z,ye),y.strokeStyle="#d9e3da",y.lineWidth=3,y.strokeRect(j,ae,Z,ye),y.font="bold 40px Arial",y.textAlign="center",y.textBaseline="middle";for(let xe=0;xe<3;xe++){y.fillStyle="#e8eee6",y.textAlign="left",y.fillText(["INNING","GUEST","HOME"][xe],j+24,ae+ye*(xe+.5)/3+2),y.textAlign="center";for(let Ye=0;Ye<12;Ye++){let ut=j+254+Ye*58+(Ye>8?22:0),zt=ae+ye*(xe+.5)/3;y.fillStyle="#0b2417",y.fillRect(ut-25,zt-25,50,50),y.fillStyle=xe?"#f4f6f0":"#f7c948",y.fillText(xe?Ye<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Ye+xe*6-6]):Ye>8?String([[3,7,0],[4,8,1]][xe-1][Ye-9]):"":Ye<9?String(Ye+1):"RHE"[Ye-9],ut,zt+2)}}y.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([xe,Ye,ut,zt],Et)=>{let mt=ae+ye*(Et+.5)/3;y.fillStyle="#e8eee6",y.textAlign="right",y.fillText(xe,j-122,mt+2);for(let He=0;He<Ye;He++)y.fillStyle=He<zt?ut:"#0b2417",y.beginPath(),y.arc(j-98+He*32,mt,11,0,6.2832),y.fill()})}),ve=ni(512,128,(y,V,F)=>{y.fillStyle=o.wall,y.fillRect(0,0,V,F);for(let j=0;j<8;j++){let Z=y.createLinearGradient(j*64,0,j*64+64,0);Z.addColorStop(0,"rgba(0,0,0,.4)"),Z.addColorStop(.12,"rgba(255,255,255,.09)"),Z.addColorStop(.88,"rgba(0,0,0,.02)"),Z.addColorStop(1,"rgba(0,0,0,.4)"),y.fillStyle=Z,y.fillRect(j*64,0,64,F)}y.fillStyle=o.line,y.fillRect(0,0,V,9)});ve.wrapS=Pn;let Fe=e.boston?ni(2048,256,(y,V,F)=>{y.fillStyle=o.wall,y.fillRect(0,0,V,F);for(let Z=0;Z<9;Z++)y.fillStyle=`rgba(${Z&1?"0,0,0":"255,255,255"},.03)`,y.fillRect(Z*V/9,0,V/9,F),y.fillStyle="rgba(0,0,0,.28)",y.fillRect(Z*V/9,0,2,F);y.fillStyle="rgba(255,255,255,.10)",y.fillRect(0,0,V,10),y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,10,V,4),y.fillRect(0,F-14,V,14);let j=(Z,ae,ye,xe,Ye)=>{y.fillStyle="#16382b",y.fillRect(Z-6,ae-6,ye+12,xe+12),y.fillStyle=Ye,y.fillRect(Z,ae,ye,xe)};j(V*.47,F*.3,190,F*.7,"#24483a"),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=3;for(let Z=1;Z<6;Z++)y.beginPath(),y.moveTo(V*.47,F*(.3+Z*.7/6)),y.lineTo(V*.47+190,F*(.3+Z*.7/6)),y.stroke();j(V*.78,F*.24,150,F*.76,"#2b5a48"),y.fillStyle="rgba(0,0,0,.4)",y.fillRect(V*.78+74,F*.24,3,F*.76),y.fillStyle="#f2efe2",y.font="bold 74px Arial",y.textAlign="center",y.textBaseline="middle",y.fillText(String(Math.round(u[1].r*(e.size||1))),V*.045,F*.62),y.fillText(String(Math.round(u[2].r*(e.size||1))),V*.945,F*.62);for(let Z=0;Z<260;Z++)y.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,y.beginPath(),y.arc(r()*V,F*(.35+r()*.6),1.5+r()*2.5,0,6.2832),y.fill()}):null,Be=(y,V,F,j,Z=8)=>{y.fillStyle=j,y.fillRect(0,0,V,F);for(let ae=0,ye=0;ae<F;ae+=Z,ye++)for(let xe=ye%2?-Z*1.3:0;xe<V;xe+=Z*2.6)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,y.fillRect(xe+1,ae+1,Z*2.6-2,Z-2),y.fillStyle="rgba(30,20,15,.35)",y.fillRect(xe,ae,Z*2.6,1),y.fillRect(xe,ae,1,Z)},Pe=e.tex?ni(512,256,(y,V,F)=>{if(Be(y,V,F,"#8a4b38",14),e.tex==="ivy")for(let j=0;j<5200;j++){let Z=r()*V,ae=r()**1.25*F;y.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],y.globalAlpha=.85,y.beginPath(),y.ellipse(Z,ae,3+r()*6,2+r()*4,r()*3,0,7),y.fill()}y.globalAlpha=1}):null;Pe&&(Pe.wrapS=Pn);let ke=y=>Pe&&(e.tex==="ivy"||u[y].d>=17);if(a||u.slice(0,-1).forEach((y,V)=>{let F=u[V+1],[j,Z]=an(y.r,y.d),[ae,ye]=an(F.r,F.d),[xe,Ye]=an(y.r+1.1,y.d),[ut,zt]=an(F.r+1.1,F.d),Et=Math.hypot(ae-j,ye-Z),mt=V===e.tall,He=e.boston&&(V===1||V===2)?V:0;if(d(m([[Dt(j,Z,0),Dt(ae,ye,0),Dt(ae,ye,F.h0),Dt(j,Z,y.h1)]],()=>He===2?[.12,0,.42,1]:[0,0,mt||He?1:Et/24,1]),new Kt({map:mt?oe:He?Fe:ke(V)?Pe:ve,roughness:ke(V)?.95:.72}),!0),d(m([[Dt(j,Z,y.h1),Dt(ae,ye,F.h0),Dt(ut,zt,F.h0),Dt(xe,Ye,y.h1)]]),S(mt?"#a33428":He?"#5d9a80":o.line,{roughness:.6}),!1),He){let lt=(Xe,Rt)=>{let[We,St]=an(Xe.r+1.1,Xe.d);return Dt(We,St,Rt)};d(m([[lt(y,y.h1),lt(F,F.h0),lt(F,F.h0+1),lt(y,y.h1+1)]]),S("#3f8067",{side:Lt}),!1)}}),!h)for(let[y,V]of[[u[0],-1],[u.at(-1),1]]){let[F,j]=an(y.r,y.d),Z=a?16:Math.max(24,y.h1+12);d(new Wt(.28,.28,Z,10),S("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Dt(F,j,Z/2)),d(new En(1.4,Z-9),new Kt({color:"#ffcf33",transparent:!0,opacity:.45,side:Lt}),!1).position.copy(Dt(F-V*.9,j,Z/2+4))}let N=[],X=[],me=[],se=N,Oe=[],z=[],L=0;function w(y,V,F=.86,j=se){for(let Z=0;Z<y.length-1;Z++){let ae=y[Z],ye=y[Z+1],xe=(Et,mt,He)=>Dt(pn(Et[0],Et[2],mt),pn(Et[1],Et[3],mt),He),Ye=(Et,mt)=>pn(Et[4],Et[5],mt/V);me.push([xe(ae,0,ae[6]||0),xe(ye,0,ye[6]||0),xe(ye,0,ye[4]),xe(ae,0,ae[4])]);for(let Et=0;Et<V;Et++){let mt=Et/V,He=(Et+1)/V,lt=Ye(ae,Et),Xe=Ye(ye,Et),Rt=Ye(ae,Et+1),We=Ye(ye,Et+1);j.push([xe(ae,mt,lt),xe(ye,mt,Xe),xe(ye,He,Xe),xe(ae,He,lt)],[xe(ae,He,lt),xe(ye,He,Xe),xe(ye,He,We+L),xe(ae,He,Rt+L)]);let St=xe(ae,mt+.45/V,lt),Ot=xe(ye,mt+.45/V,Xe),hn=Math.floor(St.distanceTo(Ot)/.98);for(let kn=0;kn<hn;kn++){let Tn=(kn+.5)/hn;r()<F&&(kn+Z*7)%21>1&&X.push(St.clone().lerp(Ot,Tn))}}for(let[Et,mt]of[[ae,!Z],[ye,Z===y.length-2]])if(mt){let He=Et[4]>25?Et[4]-3:0;me.push([xe(Et,0,He),xe(Et,1,He),xe(Et,1,Et[5]+1.5),xe(Et,0,Et[4]+1.5)])}let ut=Dt(ye[2],ye[3],ye[5]),zt=Dt(ae[2],ae[3],ae[5]);ae[7]!==0&&me.push([Dt(ae[2],ae[3],0),zt,ut,Dt(ye[2],ye[3],0)])}}let O=[],k=(y,V)=>(V||[]).some(([F,j])=>y>F&&y<j);if(u.slice(0,-1).forEach((y,V)=>{let F=u[V+1],j=e.seats[V];if(!j)return;if(k((y.d+F.d)/2,e.berm)){let ye=Math.max(y.h1,F.h0)-.6,xe=(ut,zt,Et)=>{let[mt,He]=an(ut.r+zt,ut.d);return Dt(mt,He,Et)};O.push([xe(y,1,ye),xe(F,1,ye),xe(F,42,ye+13),xe(y,42,ye+13)],[xe(y,42,ye+13),xe(F,42,ye+13),xe(F,70,-1),xe(y,70,-1)]);let Ye=Math.round(xe(y,20,0).distanceTo(xe(F,20,0))*1.1);for(let ut=0;ut<Ye;ut++){let zt=r(),Et=4+r()*34,mt=xe(y,Et,0).lerp(xe(F,Et,0),zt);mt.y=ye-.5+Et/42*13,X.push(mt)}return}let Z=Math.max(1,Math.round((F.d-y.d)/9)),ae=[];for(let ye=0;ye<=Z;ye++){let xe=ye/Z,[Ye,ut]=an(y.r,y.d),[zt,Et]=an(F.r,F.d),mt=pn(Ye,zt,xe),He=pn(ut,Et,xe),lt=Math.hypot(mt,He);ae.push([mt*(1+j[0]/lt),He*(1+j[0]/lt),mt*(1+j[1]/lt),He*(1+j[1]/lt),j[2],j[3]])}w(ae,Math.max(3,Math.round((j[1]-j[0])/3)))}),L=.65,!a){let y=!!e.boston,V=(We,St)=>E.map(Ot=>[Ot.x+Ot.nx*We(Ot),Ot.y+Ot.ny*We(Ot),Ot.x+Ot.nx*(We(Ot)+St),Ot.y+Ot.ny*(We(Ot)+St)]),F=E.filter(We=>!We.corner),j=(We,St,Ot)=>Dt(We.x+We.nx*St,We.y+We.ny*St,Ot),Z=(We,St,Ot,hn,kn)=>We.slice(0,-1).map((Tn,ks)=>{let Hi=We[ks+1];return[j(Tn,Tn.o+St(Tn),Ot),j(Hi,Hi.o+St(Hi),Ot),j(Hi,Hi.o+hn(Hi),kn),j(Tn,Tn.o+hn(Tn),kn)]}),ae=We=>36+10*We.u,ye=We=>()=>We,xe=(We,St)=>V(Ot=>Ot.o+44*We,44*(St-We)).map(Ot=>[...Ot,pn(2.4,23,We),pn(2.4,23,St),We?pn(2.4,23,We)-.4:0]);y?(w(xe(0,11/15),11,.88,Oe),w(xe(11/15,1),4,.86,z)):w(xe(0,1),15,.86),w(F.map(We=>{let St=We.o+ae(We);return[We.x+We.nx*St,We.y+We.ny*St,We.x+We.nx*(St+30),We.y+We.ny*(St+30),31,48,26]}),9,.74,y?Oe:se);let Ye=S(y?"#1c4a36":o.roof,{side:Lt,roughness:.7}),ut=ni(1024,64,(We,St,Ot)=>{We.fillStyle=y?"#16392b":"#1b2636",We.fillRect(0,0,St,Ot);for(let hn=0;hn<16;hn++){let kn=We.createLinearGradient(0,0,0,Ot),Tn=r()<.8;if(kn.addColorStop(0,Tn?"#e9b566":"#33475a"),kn.addColorStop(1,Tn?"#6d4a26":"#1b2836"),We.fillStyle=kn,We.globalAlpha=.6+r()*.4,We.fillRect(hn*64+4,8,56,Ot-16),Tn){We.fillStyle="#1a1410",We.globalAlpha=.7;for(let ks=0;ks<3;ks++)if(r()<.6){let Hi=hn*64+12+r()*40;We.beginPath(),We.arc(Hi,34,4,0,6.2832),We.fill(),We.fillRect(Hi-6,38,12,22)}}}We.globalAlpha=1});ut.wrapS=Pn;let zt=new Kt({map:ut,side:Lt,roughness:.3,emissive:"#fff",emissiveMap:ut,emissiveIntensity:.45}),Et=We=>ae(We)-.25;d(m(Z(F,Et,25.6,Et,32.4)),Ye,!1),d(m(Z(F,We=>ae(We)-.4,26.7,We=>ae(We)-.4,30),We=>[We/4,0,(We+1)/4,1]),zt,!1),d(m(Z(E,ye(44.1),22,ye(44.1),26)),Ye,!1);let mt=We=>ae(We)+9,He=We=>ae(We)+33;d(m(Z(F,mt,62,He,59)),Ye,!1),d(m(Z(F,mt,62,mt,64.4)),Ye,!1),d(m(Z(F,mt,64.4,He,60.5)),Ye,!1),d(m(Z(F,We=>ae(We)+30.4,47,We=>ae(We)+30.4,54)),Ye,!1);let lt=[];F.forEach((We,St)=>{if(!(St%2))for(let[Ot,hn,kn]of[[ae(We)+24,44,60.4],[40,0,27]])lt.push([j(We,We.o+Ot,(hn+kn)/2),.9,kn-hn,.9])});{let We=new ei(new ln(1,1,1),Ye,lt.length),St=new Yt;lt.forEach(([Ot,hn,kn,Tn],ks)=>We.setMatrixAt(ks,St.compose(Ot,new Hn,new K(hn,kn,Tn)))),n.add(We)}let Xe=F.filter(We=>We.b>146&&We.b<214),Rt=We=>ae(We)+13;d(m(Z(Xe,Rt,41.5,Rt,45)),Ye,!1),d(m(Z(Xe,Rt,45,We=>Rt(We)-1.6,54),We=>[We/8,0,(We+1)/8,1]),zt,!1),d(m(Z(Xe,We=>Rt(We)-1.7,54,We=>Rt(We)-1.7,62.2)),Ye,!1);for(let We of[Xe[0],Xe.at(-1)])d(m([[j(We,We.o+Rt(We),41),j(We,We.o+Rt(We)+18,41),j(We,We.o+Rt(We)+18,62),j(We,We.o+Rt(We)-1.6,62)]]),Ye,!1);for(let We of[-1,1]){let St=(We<0?u[0]:u.at(-1)).r,Ot=[.2,.27,.34,.41].map(hn=>D(We,hn));d(m(Z(Ot,ye(-3),0,ye(-3),3.1)),S("#0a0f14",{side:Lt}),!1),d(m([...Z(Ot,ye(-3.4),3.1,ye(2),3.9),...Z(Ot,ye(-3.4),2.5,ye(-3.4),3.15)]),S(y?"#1f5a40":o.wall,{side:Lt,roughness:.6}),!0);for(let hn of[Ot[0],Ot[3]])d(m([[j(hn,hn.o-3.2,0),j(hn,hn.o+1,0),j(hn,hn.o+1,3.6),j(hn,hn.o-3.2,3.1)]]),Ye,!1)}}O.length&&d(m(O),S("#33601f",{side:Lt,bumpMap:ie,bumpScale:.6}),!1);for(let[y,V]of[[Oe,"#8e2430"],[z,"#23406b"]])y.length&&d(m(y),S(V,{side:Lt,roughness:.8}),!0);N.length&&d(m(N),S(o.seat,{side:Lt,roughness:.8}),!0),me.length&&d(m(me),S(e.boston?"#1f5a42":"#2b3a47",{side:Lt}),!0);let ee=new ci(new K(0,1,0),1e5),de=a?t_({S:n,V:Dt,pol:an,add:d,std:S,sheet:m,paper:ni,rnd:r,spec:e,fence:p,people:X}):null,Ce={value:0},le={value:0},De=y=>(y.onBeforeCompile=V=>{V.uniforms.hype=Ce,V.uniforms.clock=le,V.vertexShader=`uniform float hype;uniform float clock;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},y);for(let y=X.length-1;y>0;y--){let V=Math.floor(r()*(y+1));[X[y],X[V]]=[X[V],X[y]]}let ne=X.length,ue=new ho([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(y=>new dt(...y)),7),Q=new _n(.24,7,5),Me=new Yt,be=new Bt,$e=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],U=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],J=De(S("#fff")),_e=De(S("#fff",{roughness:.7})),fe=y=>{let V=new ei(ue,J,y.length),F=new ei(Q,_e,y.length);return y.forEach((j,Z)=>{let ae=.88+r()*.26,ye=a?1.5:1,xe=a?2.5:1,Ye=j.x+(r()-.5)*.3;Me.makeScale(ae*ye,ae*xe,ae*ye).setPosition(Ye,j.y+(a?1.5:.85)*ae,j.z),V.setMatrixAt(Z,Me),V.setColorAt(Z,be.set($e[Math.floor(r()*$e.length)]).multiplyScalar(.75+r()*.4)),Me.makeScale(ae*ye,ae*ye,ae*ye).setPosition(Ye,j.y+(a?3.15:1.62)*ae,j.z),F.setMatrixAt(Z,Me),F.setColorAt(Z,be.set(U[Math.floor(r()*5)]))}),V.receiveShadow=F.receiveShadow=!0,V.frustumCulled=F.frustumCulled=!1,n.add(V,F),{n:y.length,m:[V,F]}},C=[fe(X.filter(y=>y.z<=60)),fe(X.filter(y=>y.z>60))],Ne=ni(128,128,(y,V)=>{let F=y.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(255,250,230,1)"),F.addColorStop(.18,"rgba(255,244,214,.5)"),F.addColorStop(.5,"rgba(255,236,200,.12)"),F.addColorStop(1,"rgba(255,230,190,0)"),y.fillStyle=F,y.fillRect(0,0,V,V)}),Te=[],ge=[],we=S("#3b4756",{metalness:.5,roughness:.5});for(let[y,V,F]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let ye=Math.atan2(y,V)/Jt;Math.abs(ye)<45&&([y,V]=an(p(ye)+56,ye))}for(let ye of[-2.4,2.4]){let xe=d(new Wt(.6,1,F,8),we,!1);xe.position.copy(Dt(y+ye,V,F/2)),Te.push([xe,y,V])}let j=new In;Te.push([j,y,V]),j.position.copy(Dt(y,V,F)),j.lookAt(Dt(0,70,0));let Z=new Ut(new ln(17,9.6,1),we);j.add(Z);for(let ye=0;ye<4;ye++)for(let xe=0;xe<7;xe++){let Ye=new On;Ye.position.set(-7.2+xe*2.4,-3.4+ye*2.27,.7),j.add(Ye),ge.push(Ye)}n.add(j),j.updateMatrixWorld(!0);let ae=new Es(new os({map:Ne,blending:wi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ae.scale.set(64,50,1),ae.position.copy(Dt(y*.985,V*.985,F)),n.add(ae),Te.push([ae,y,V])}{let y=new ei(new _n(.82,10,8),new Qt({color:new Bt(6,5.6,4.8),fog:!1}),Math.max(1,ge.length));y.visible=ge.length>0,ge.forEach((V,F)=>y.setMatrixAt(F,V.matrixWorld)),n.add(y),Te.bulbs=y}let nt=n.children.length;e.props&&Q1({S:n,V:Dt,pol:an,add:d,std:S,sheet:m,paper:ni,rnd:r,W:u,spec:e,fence:p,within:k,bricks:Be,steel:we,glow:Ne,clock:le,mix:pn}),n.children.slice(nt).forEach(y=>y.traverse(V=>{if(!V.material||V===M)return;let F=V.isInstancedMesh?(V.computeBoundingBox(),V.boundingBox):V.geometry?.boundingBox||(V.geometry?.computeBoundingBox?.(),V.geometry?.boundingBox);F&&F.max.y+V.position.y>24&&[].concat(V.material).forEach(j=>{j.clippingPlanes=[ee]})})),t.localClippingEnabled=!0;let tt=a?[]:j1({S:n,V:Dt,pol:an,add:d,std:S,paper:ni,W:u,spec:e,fence:p,veil:ee}),ft=document.createElement("canvas");ft.width=768,ft.height=l?548:320;let T=new _r(ft);T.colorSpace=Vn;function x(y,V){let F=ft.getContext("2d");if(l)return ze(F);if(c||h)return Ze(F);if(a)return te(F,V);F.fillStyle="#050b18",F.fillRect(0,0,768,320),F.textAlign="center",F.fillStyle="#f5a623",F.font="400 92px 'Bebas Neue',Impact,sans-serif",F.fillText(y,384,112,700),F.fillStyle="#fff",F.font="400 170px 'Bebas Neue',Impact,sans-serif",F.fillText(V,384,280,700),F.fillStyle="rgba(0,0,0,.28)";for(let j=0;j<320;j+=4)F.fillRect(0,j,768,1.4);T.needsUpdate=!0}function te(y,V){y.fillStyle="#f4f5f2",y.fillRect(0,0,768,320),y.fillStyle="#1c3fa0",y.fillRect(12,84,744,224),y.textAlign="center",y.fillStyle="#1c3fa0",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText(e.name||"HOME FIELD",384,70,720),y.fillStyle="#0a1330",y.fillRect(150,100,468,130),y.fillStyle="#ffb52e",y.font="400 132px 'Bebas Neue',Impact,sans-serif",y.fillText(V,384,214,440),y.fillStyle="#fff",y.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[F,j,Z]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])y.fillText(F,j,Z);y.fillStyle="#0a1330",y.fillRect(48,142,68,84),y.fillRect(652,142,68,84),y.fillStyle="#ff5a3a",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText("0",82,212),y.fillText("0",686,212),T.needsUpdate=!0}function Ze(y){let j=(ae,ye,xe,Ye)=>{y.fillStyle="#12151a",y.fillRect(ae,ye,xe,Ye)},Z=(ae,ye,xe,Ye)=>{y.fillStyle="#f4f6f8",y.font=`bold ${Ye}px Arial,sans-serif`,y.fillText(ae,ye,xe)};y.fillStyle="#e9ecef",y.fillRect(0,0,768,320),y.fillStyle="#2446a4",y.fillRect(8,8,752,304),y.textAlign="center",y.textBaseline="alphabetic",Z("HOME",150,66,58),Z("GUEST",618,66,58),j(92,82,116,100),j(560,82,116,100),j(352,26,64,104),Z("INN",384,178,46),Z("BALL",150,244,40),Z("STRIKE",384,244,40),Z("OUT",618,244,40),j(96,260,108,32),j(346,260,76,32),j(580,260,76,32),T.needsUpdate=!0}function ze(y){let F=(Z,ae,ye,xe)=>{y.fillStyle="#23282c",y.fillRect(Z,ae,ye,xe),y.fillStyle="#1a0d10",y.fillRect(Z+6,ae+6,ye-12,xe-12)},j=(Z,ae,ye,xe)=>{y.fillStyle="#f3f5f6",y.font=`bold ${xe}px Georgia,'Times New Roman',serif`,y.fillText(Z,ae,ye)};y.fillStyle="#f3f5f6",y.fillRect(0,0,768,548),y.fillStyle="#2c5bb0",y.fillRect(9,9,750,530),y.fillStyle="#f3f5f6",y.fillRect(9,262,750,9),y.fillRect(9,376,750,9),y.fillRect(272,270,7,108),y.fillRect(508,270,7,108),y.textAlign="center",y.textBaseline="alphabetic",j("HOME",134,62,58),j("INN",384,62,58),j("GUEST",634,62,58),F(24,74,220,168),F(328,74,112,168),F(524,74,220,168),j("BALL",141,318,46),j("STRIKE",393,318,46),j("OUT",634,318,46),F(42,326,198,44),F(326,326,134,44),F(566,326,136,44),F(26,428,66,60),j("HIT",154,476,46),j("ERROR",582,476,46),F(676,428,66,60),T.needsUpdate=!0}let Le,Ge=[0,1];if(l){let y=new In,V=(xe,Ye)=>[(xe+Ye)*Math.SQRT1_2,(xe-Ye)*Math.SQRT1_2],[F,j]=V(128,25),Z=-133*Jt,ae=Le=new Ut(new En(12.4,8.85),new Qt({map:T,fog:!1})),ye=new Ut(new ln(12.7,9.1,.7),S("#26479a"));y.position.copy(Dt(F,j,11.4)),y.rotation.y=Z,ae.position.z=.4,ye.castShadow=!0,y.add(ye,ae);for(let xe of[-3.4,3.4]){let Ye=new Ut(new ln(1.1,11.4,.8),S("#b9ab93"));Ye.position.set(xe,-5.7,-.5),Ye.castShadow=!0,y.add(Ye)}n.add(y),y.updateMatrixWorld(!0)}else if(a){let y=c||h,V=new In,[F,j]=y?[-134.4,103.2]:[-101,73],Z=y?.28:.3,ae=y?17:12;V.position.copy(Dt(F,j,ae)),V.lookAt(y?Dt(0,30,13):Dt(8,6,9));let ye=new Ut(new ln(52*Z,22.3*Z,.8),S("#83898d")),xe=Le=new Ut(new En(51,21.3),new Qt({map:T,fog:!1}));xe.scale.setScalar(Z),xe.position.z=.45,ye.castShadow=!0,V.add(ye,xe),n.add(V),V.updateMatrixWorld(!0);for(let Ye of[-3.8,3.8]){let ut=new Ut(new ln(1.1,ae+1,.9),S(y?"#3b3a3c":"#6a5a48"));ut.position.set(Ye,-ae/2-(y?4:1),-.8),ut.castShadow=!0,V.add(ut)}}else{let[y,V]=an(e.board?.[1]||262,e.board?.[0]??4),F=new In,j=e.board?.[2]||47;F.position.copy(Dt(y,V,j)),F.lookAt(Dt(0,0,32));let Z=new Ut(new ln(54,24,2),S("#1a2433",{metalness:.3})),ae=Le=new Ut(new En(51,21.3),new Qt({map:T,toneMapped:!1,fog:!1}));ae.position.z=1.1,F.add(Z,ae),n.add(F),F.updateMatrixWorld(!0);for(let ye of[-18,18])d(new Wt(.8,.8,j-11,8),we,!1).position.copy(Dt(y+ye,V+1,(j-11)/2-.5))}x("CAGE NIGHT","PLAY BALL");let Re=[];function Ue(y){let V=JSON.stringify(y)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(V!==Re.key){Re.forEach(F=>{n.remove(F.g),F.g.traverse(j=>{j.geometry?.dispose();for(let Z of[].concat(j.material||[]))Z.map?.dispose(),Z.dispose()})}),Re=[],Re.key=V;for(let F of y){let j=F.id==="ramp",Z=256,ae=Math.round(Z*F.w/(j?16:F.tall)),ye=ni(Math.min(1024,ae),Z,(mt,He,lt)=>{mt.fillStyle=j?"#b45309":"#1740a8",mt.fillRect(0,0,He,lt);let Xe=mt.createLinearGradient(0,0,0,lt);if(Xe.addColorStop(0,"rgba(255,255,255,.16)"),Xe.addColorStop(1,"rgba(0,0,0,.25)"),mt.fillStyle=Xe,mt.fillRect(0,0,He,lt),mt.strokeStyle="#fff",mt.lineWidth=14,mt.strokeRect(7,7,He-14,lt-14),j){mt.fillStyle="rgba(255,255,255,.9)";for(let We of[.62,.74,.86])mt.beginPath(),mt.moveTo(He*.3,lt*(We+.06)),mt.lineTo(He*.5,lt*(We-.03)),mt.lineTo(He*.7,lt*(We+.06)),mt.lineTo(He*.7,lt*(We+.02)),mt.lineTo(He*.5,lt*(We-.07)),mt.lineTo(He*.3,lt*(We+.02)),mt.fill()}let Rt=Math.min(lt*(j?.5:.84),He*.52);mt.fillStyle="#fff",mt.font=`400 ${Rt}px 'Bebas Neue',Impact,sans-serif`,mt.textAlign="center",mt.textBaseline="middle",mt.fillText(F.pts,He/2,lt*(j?.3:.5)+Rt*.06,He-40)}),xe=new In;xe.position.copy(Dt(F.x,F.y,0)),xe.rotation.y=-F.deg*Jt;let Ye=new Kt({map:ye,roughness:.6,emissive:"#fff",emissiveMap:ye,emissiveIntensity:.32}),ut=S("#1a2433"),zt=new In;xe.add(zt);let Et=(mt,He,lt,Xe,Rt,We=zt)=>{let St=new Ut(mt,He);return St.position.set(lt,Xe,Rt),St.castShadow=St.receiveShadow=!0,We.add(St),St};if(j){let mt=Math.atan2(F.tall,16),He=Et(new ln(F.w,.4,16/Math.cos(mt)),[ut,ut,Ye,ut,ut,ut],0,F.tall/2,0);He.rotation.x=mt;let lt=new hs([new dt(-8,0),new dt(8,0),new dt(8,F.tall)]),Xe=new Ut(new co(lt,{depth:F.w-.4,bevelEnabled:!1}),ut);Xe.rotation.y=Math.PI/2,Xe.position.set(-F.w/2+.2,-.15,0),Xe.castShadow=!0,zt.add(Xe)}else{zt.position.y=F.up,Et(new ln(F.w,F.tall,.5),[ut,ut,ut,ut,Ye,ut],0,F.tall/2,0);for(let mt of[-.36,.36])F.up&&Et(new Wt(.28,.28,F.up,8),we,mt*F.w,F.up/2,-.1,xe)}n.add(xe),Re.push({id:F.id,g:xe,tip:zt,lit:Ye,ramp:j,at:-1})}t.shadowMap.needsUpdate=!0}}let Je=null,rt="";function I(y,V){let F=[y,V,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(F===rt||(rt=F,Je&&(n.remove(Je),Je.traverse(Xe=>{Xe.geometry?.dispose();for(let Rt of[].concat(Xe.material||[]))Rt.map?.dispose(),Rt.dispose()}),Je=null),t.shadowMap.needsUpdate=!0,!y))return;let j=Je=new In,Z=4,ae=[],ye=[],xe=[],Ye=Xe=>y<p(Xe)-2,ut=(Xe,Rt,We=0)=>Dt(...an(y+We,Xe),Rt),zt=1.5;for(let Xe=-45;Xe<45-.01;Xe+=zt)!Ye(Xe)||!Ye(Xe+zt)||(ae.push([ut(Xe,.1),ut(Xe+zt,.1),ut(Xe+zt,Z),ut(Xe,Z)]),ye.push([ut(Xe,Z-.1,-.3),ut(Xe+zt,Z-.1,-.3),ut(Xe+zt,Z+.32,0),ut(Xe,Z+.32,0)]));for(let Xe=-45;Xe<=45;Xe+=10/y/Jt)Ye(Xe)&&xe.push(ut(Xe,Z/2,.12));let Et=ni(256,128,(Xe,Rt,We)=>{Xe.clearRect(0,0,Rt,We),Xe.fillStyle="rgba(255,106,19,.45)",Xe.fillRect(0,0,Rt,We),Xe.strokeStyle="rgba(255,122,40,.95)",Xe.lineWidth=5;for(let St=0;St<=Rt;St+=32)Xe.beginPath(),Xe.moveTo(St,0),Xe.lineTo(St,We),Xe.stroke();for(let St=0;St<=We;St+=32)Xe.beginPath(),Xe.moveTo(0,St),Xe.lineTo(Rt,St),Xe.stroke()});Et.wrapS=Pn;let mt=(Xe,Rt,We)=>{let St=new Ut(Xe,Rt);return St.castShadow=!!We,j.add(St),St};if(!ae.length){n.add(j);return}mt(m(ae,Xe=>[Xe*.33,0,Xe*.33+.33,1]),new Kt({map:Et,transparent:!0,depthWrite:!1,side:Lt,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,mt(m(ye),new Kt({color:"#ffd21f",side:Lt,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let He=new ei(new Wt(.11,.11,Z+.5,6),S("#f4f4f4"),xe.length),lt=new Yt;xe.forEach((Xe,Rt)=>He.setMatrixAt(Rt,lt.makeTranslation(Xe.x,Xe.y,Xe.z))),j.add(He);for(let Xe of[-27,0,27])if(Ye(Xe-3)&&Ye(Xe+3)){let Rt=ni(256,96,(St,Ot,hn)=>{St.fillStyle="#12306f",St.fillRect(0,0,Ot,hn),St.strokeStyle="#ffd21f",St.lineWidth=8,St.strokeRect(4,4,Ot-8,hn-8),St.fillStyle="#fff",St.font="400 88px 'Bebas Neue',Impact,sans-serif",St.textAlign="center",St.textBaseline="middle",St.fillText(V,Ot/2,hn/2+6)}),We=mt(new En(9.6,3.6),new Kt({map:Rt,side:Lt,roughness:.7,emissive:"#fff",emissiveMap:Rt,emissiveIntensity:.35}));We.position.copy(ut(Xe,2.1,-.35)),We.rotation.y=-Xe*Jt}n.add(j)}let ce=[],Se=(y,V,F,j,Z)=>{let ae=y.index?y.toNonIndexed():y;ae.translate(F,j,Z),ae.deleteAttribute("uv");let ye=new Bt(V),xe=ae.attributes.position.count,Ye=new Float32Array(xe*3);for(let ut=0;ut<xe;ut++)Ye.set([ye.r,ye.g,ye.b],ut*3);return ae.setAttribute("color",new Gn(Ye,3)),ae},je=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],ot=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],pt={},Nt=()=>pt.m||=new Kt({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),ct=()=>pt.d||=new Qt({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),Gt=new Qi(1,16).rotateX(-Math.PI/2);function Ct({shirt:y,hat:V,skin:F,hair:j,long:Z,glove:ae,helmet:ye,pants:xe="#dfe4ec"}){let Ye=(We,St)=>Se(new cs(.17,1.3,3,6).rotateZ(We>0?.55:-.55).rotateX(-.5),St?F:y,We,3.35,.3),ut=[Se(new Wt(.62,.52,1.9,10),y,0,3.35,0),Se(new _n(.42,10,8),F,0,4.72,0),Se(new Wt(.54,.54,.16,10),V,0,2.42,0),Ye(.82),Ye(-.82),Se(new _n(.2,7,5),F,1.2,2.72,.66)];ye?ut.push(Se(new _n(.52,12,8,0,7,0,1.75),V,0,4.78,0),Se(new Wt(.44,.44,.08,10),V,0,4.86,.34)):ut.push(Se(new _n(.45,10,6,0,7,0,1.5),V,0,4.8,0),Se(new Wt(.42,.42,.07,10),V,0,4.86,.3)),j&&ut.push(Se(new _n(.4,8,6),j,0,4.6,-.12)),Z&&ut.push(Se(new cs(.17,.7,3,6),j,0,4.05,-.45)),ae?ut.push(Se(new _n(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ut.push(Se(new _n(.2,7,5),F,-1.2,2.72,.66));let zt=Vl([Se(new cs(.24,1.6,3,7),xe,0,-1.05,0),Se(new cs(.2,.5,3,6),V,0,-1.6,.02),Se(new ln(.4,.26,.8),"#14181f",0,-2.2,.14)]),Et=Vl(ut),mt=new In,He=new In,lt=new Ut(Et,Nt()),Xe=[-.3,.3].map(We=>{let St=new Ut(zt,Nt());return St.position.set(We,2.35,0),St}),Rt=new Ut(Gt,ct());return Rt.position.y=.1,Rt.scale.setScalar(1.1),He.add(lt,...Xe),mt.add(He,Rt),n.add(mt),{g:mt,up:He,l:Xe,own:[Et,zt]}}let Mt=y=>{n.remove(y.g),y.own.forEach(V=>V.dispose())},Xt=1.45;function Mn(y,V){let F=y.map(ae=>[ae.tall,ae.look].join()).join("/")+V;if(ce.key===F&&ce.length===y.length){ce.forEach((ae,ye)=>{ae.home=y[ye]});return}ce.forEach(Mt),ce=[],ce.key=F;let[j,Z]=V||["#e9edf4","#17305e"];for(let ae of y){let ye=ae.look>=0,xe=Ct({shirt:j,hat:Z,skin:ye?je[ae.look%9]:"#c98f68",hair:ye?ot[ae.look%9]:null,long:ye&&[3,6,8].includes(ae.look),glove:!0,pants:V?"#eceff4":"#dfe4ec"}),Ye=Xt*(ae.tall||58)/58,ut=ae.wide||1;xe.g.scale.set(Ye*ut,Ye,Ye*ut),ae.name==="the catcher"&&xe.g.scale.set(1.2*ut,.8*Ye/Xt,1.2*ut),xe.home=ae,ce.push(xe)}}let Wn=(y,V,F,j,Z,ae,ye,xe)=>{y.g.position.copy(Dt(V,F,0));let Ye=Math.atan2(Math.sin(Z-y.g.rotation.y),Math.cos(Z-y.g.rotation.y));y.g.rotation.y+=Ye*.25;let ut=Math.sin(ae*15+ye);y.l[0].rotation.x=j?ut*.85:-.22,y.l[1].rotation.x=j?-ut*.85:.1,y.up.position.y=j?Math.abs(ut)*.16:0,y.up.rotation.x=j?xe:.1};function B(y,V){ce.forEach((F,j)=>{let Z=Qe?.men?.[j];Z?.b&&y>Z.b.t0&&(Z={x0:Z.x1,y0:Z.y1,...Z.b});let ae=Z?vn((y-Z.t0)/Math.max(.01,Z.t1-Z.t0),0,1):0,ye=Z?pn(Z.x0,Z.x1,ae):F.home.x,xe=Z?pn(Z.y0,Z.y1,ae):F.home.y,Ye=!!Z&&ae>0&&ae<1&&Math.hypot(Z.x1-Z.x0,Z.y1-Z.y0)>2,ut=Y.visible?Y.position:null;Wn(F,ye,xe,Ye,Ye?Math.atan2(Z.x1-Z.x0,-(Z.y1-Z.y0)):ut?Math.atan2(ut.x-ye,ut.z+xe):Math.atan2(-ye,xe),V,j,.2)})}let G=[];function $(y,V=pe){y.forEach((F,j)=>{let Z=F.kit.join();if(G[j]?.kit!==Z){G[j]&&Mt(G[j]);let ae=Ct({shirt:F.kit[0],hat:F.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ae.kit=Z,ae.g.scale.setScalar(Xt),ae.g.position.copy(Dt(F.x,F.y)),ae.g.rotation.y=Math.atan2(F.dx||0,-(F.dy||1)),G[j]=ae}G[j].g.visible=!0,Wn(G[j],F.x,F.y,F.go,F.go?Math.atan2(F.dx,-F.dy):Math.atan2(-F.x,F.y),V,j*2,.28)});for(let F=y.length;F<G.length;F++)G[F]&&(G[F].g.visible=!1)}let Y=new Ut(new _n(1,20,14),new Kt({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),W=new Es(new os({map:Ne,blending:wi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),Ee=new Ut(new Qi(1,20).rotateX(-Math.PI/2),new Qt({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),Ke=new Ut(new uo(1.6,2.2,36).rotateX(-Math.PI/2),new Qt({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Lt}));n.add(Y,W,Ee,Ke),Y.visible=W.visible=Ee.visible=Ke.visible=!1;let he=!1,Qe=null,Ve=[],qe=null,_t=null,st=null,et=!1,it=3200,vt=new Float32Array(it*3),at=new Float32Array(it*3),Tt=new Float32Array(it*3),jt=new Float32Array(it).fill(-9),ht=new dn;ht.setAttribute("position",new Gn(vt,3)),ht.setAttribute("color",new Gn(at,3));let v=new Rs(ht,new ls({size:9.5,map:Ne,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));v.frustumCulled=!1,v.visible=!1,n.add(v);let q=0,Ie=0,pe=0,Ae=0;function gt(y){let F=Math.atan2(At.x,-At.z)/Jt,[j,Z]=an(250+Math.random()*40,F+(Math.random()-.5)*30),ae=62+Math.random()*44,ye=be.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),xe=Dt(j,Z,ae);for(let Ye=0;Ye<190;Ye++){let ut=Ae++%it,zt=Math.random()*6.283,Et=Math.random()*2-1,mt=(26+(Ye%3===0?9:0))*(.8+Math.random()*.3),He=Math.sqrt(1-Et*Et);vt.set([xe.x,xe.y,xe.z],ut*3),Tt.set([Math.cos(zt)*He*mt,Et*mt,Math.sin(zt)*He*mt],ut*3),at.set([ye.r*1.5+.08,ye.g*1.5+.08,ye.b*1.5+.08],ut*3),jt[ut]=y}}let bt=Dt(0,-62,31),yt=Dt(0,105,15),xt=bt.clone(),At=yt.clone(),Ft=new K,$t=new K,It=0,qt=0,xn=0,un=40,cn=1,Rn=null,Pt=0,Un=1,tn=0,ri=0,Fn=new K;function Ms(y){let V=1-Math.exp(-y*2.6);cn+=((Qe&&ii?et?1.04:sn?1.2:1.24:!Qe&&a&&!et?ce.length?1.2:1.3:!Qe&&ce.length&&!et?1.16:1)-cn)*V,Rn+=(Pt-Rn)*V,s.fov=Math.min(104,un*cn),s.setViewOffset(It,qt,0,Rn*qt,It,qt),s.updateProjectionMatrix(),v.material.size=3.9/Math.tan(s.fov*Jt/2)}let ii=!1,sn=null;function rn(y){Ve.forEach(V=>{n.remove(V),V.geometry.dispose()}),Ve=[];for(let[V,F,j]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let Z=V*y,ae=new Ut(new Ps(_t,160,Z,7),new Qt({color:j,transparent:F<1,opacity:F,depthWrite:F===1,blending:F<1?wi:gs,toneMapped:!1,fog:!1}));ae.geometry.setDrawRange(0,0),Ve.push(ae),n.add(ae)}}let Ln=4.4,oi=2.6,mn=y=>!!y&&y.call==="over"&&y.pts.length>20,Cn=Math.max(0,...e.seats.map(y=>y?(y[3]-29.6)*1.9:0));function di(){let y=Qe.pts.filter((mt,He)=>He%8===0||He===Qe.pts.length-1).map(mt=>Dt(...mt)),V=y.at(-1),F=V.x<=0?1:-1,[j,Z]=an((F<0?u[0]:u.at(-1)).r,45*F),ae=Dt(j,Z),ye=Dt(V.x/2,-V.z/2),xe=ae.clone().sub(ye).setY(0).normalize().multiplyScalar(.45).addScaledVector(ae.clone().normalize(),.55).normalize(),Ye=new K,ut=un*(et?1.04:1.2)*Jt/2,zt=Math.atan(Math.tan(ut)*It/qt),Et=null;for(let mt=26;mt<=170;mt+=8){Ye.copy(ae).addScaledVector(xe,mt),Ye.y=33+mt*.235+Cn;let He=[...y,...et?[]:[Dt(0,-40)]].map(Tn=>Math.atan2((Tn.x-Ye.x)*xe.z-(Tn.z-Ye.z)*xe.x,-(Tn.x-Ye.x)*xe.x-(Tn.z-Ye.z)*xe.z)),lt=y.map(Tn=>Math.atan2(Tn.y-Ye.y,Math.hypot(Tn.x-Ye.x,Tn.z-Ye.z))),Xe=Math.min(...He),Rt=Math.max(...He),We=Math.min(...lt),St=Math.max(...lt),Ot=(Xe+Rt)/2,hn=(We+St)/2,kn=new K(-xe.x*Math.cos(Ot)+xe.z*Math.sin(Ot),0,-xe.z*Math.cos(Ot)-xe.x*Math.sin(Ot));if(Et={E:Ye.clone(),A:Ye.clone().addScaledVector(kn,150).setY(Ye.y+Math.tan(hn)*150),mid:ye},(Rt-Xe)/2<zt*.88&&(St-We)/2<ut*.74)break}return Et}let ts=a?0:null;function Bf(){if(ts===sn)return;if(ts==="all")for(let F of vh.splice(0))F.visible=!0;ts=sn,de&&de(sn);for(let F of tt)F.visible=!(sn&&sn.E.x<0);if(sn){let F=sn.A.clone().sub(sn.E).setY(0).normalize();ee.setFromNormalAndCoplanarPoint(F,sn.E.clone().addScaledVector(F,125))}else ee.set(new K(0,1,0),1e5);let y=Te.map(([F,j,Z])=>{let ae=!!sn&&Math.hypot(j-sn.E.x,-Z-sn.E.z)<105;return F.visible=!ae,ae}),V=new Yt().makeScale(0,0,0);ge.forEach((F,j)=>Te.bulbs.setMatrixAt(j,y[Te.findIndex(Z=>Z[0]===F.parent)]?V:F.matrixWorld)),Te.bulbs.instanceMatrix.needsUpdate=!0}let zs={from:-19,to:-66,r:232,h:a?74:66},vh=[],Mh=y=>{let V=(zs.from+(zs.to-zs.from)*y)*Jt;return{E:Dt(Math.cos(V)*zs.r,80-Math.sin(V)*zs.r,zs.h+Cn*.7+y*6),A:Dt(0,88-y*14,10)}};function zf(){if(ts==="all")return;ts="all";let y=[0,.2,.4,.6,.8,1].map(Mh);de?.all(y);for(let j of tt)j.visible=!1;if(!a){let j=new gi,Z=new K,ae=new K;for(let ye of n.children){if(!ye.visible||ye.isInstancedMesh||ye.isLight||ye.isSprite||(j.setFromObject(ye),j.isEmpty()))continue;j.getCenter(Z),j.getSize(ae);let xe=Math.atan2(Z.x,-Z.z)/Jt;Math.max(ae.x,ae.z)<80&&j.max.y>24&&Math.hypot(Z.x,Z.z)>165&&Math.hypot(Z.x,Z.z)<330&&xe>-32&&xe<75&&(ye.visible=!1,vh.push(ye))}}let V=Te.map(([j,Z,ae])=>{let ye=y.some(xe=>Math.hypot(Z-xe.E.x,-ae-xe.E.z)<125);return j.visible=!ye,ye}),F=new Yt().makeScale(0,0,0);ge.forEach((j,Z)=>Te.bulbs.setMatrixAt(Z,V[Te.findIndex(ae=>ae[0]===j.parent)]?F:j.matrixWorld)),Te.bulbs.instanceMatrix.needsUpdate=!0}let Vi={targets:Ue,fence:I,men:Mn,runners:$,crowd(y){for(let V of C)for(let F of V.m)F.count=Math.round(V.n*y);de?.thin?.(y)},renderer:t,scene:n,camera:s,count:()=>({people:ne,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let y=Y.position.clone().project(s);return[(y.x+1)/2,(1-y.y)/2]},size(y,V,F=1,j){(y!==It||V!==qt||F!==xn)&&(t.setPixelRatio(F),t.setSize(y,V,!1),t.shadowMap.needsUpdate=!0),It=y,qt=V,xn=F,s.aspect=y/V;let Z=j||{y:0,h:V};Ge=[Z.left??0,Z.right??1],s.fov=un=vn(2*Math.atan(Math.tan(23.5*Jt)*(V/y)*(y/V<1?1.35:1.16))/Jt,24,100),et=y/V<1,Un=Z.h/V,Pt=(V/2-(Z.y+Z.h/2))*.92/V,Rn===null&&(Rn=Pt),Ms(0)},play(y,V){if(Qe=y,Ve.forEach(ye=>{n.remove(ye),ye.geometry.dispose()}),Ve=[],Ce.value=0,q=0,Ie=0,tn=ri=0,sn=null,g.value=1,Ke.visible=!1,v.visible=!1,jt.fill(-9),vt.fill(-999),xt.copy(bt),At.copy(yt),Y.visible=W.visible=Ee.visible=!!y,he=!1,Re.forEach(ye=>{ye.at=-1,ye.tip.rotation.x=0,ye.lit.emissiveIntensity=.32,ye.lit.emissive.set("#fff")}),x("CAGE NIGHT",V||"PLAY BALL"),!y||y.pts.length<3){Qe=null;return}let F=Math.max(1,Math.floor(y.pts.length/220)),j=y.pts.filter((ye,xe)=>xe%F===0||xe===y.pts.length-1).map(ye=>Dt(ye[0],ye[1],Math.max(.35,ye[2]))),Z=ye=>{let xe=new ji(ye);return xe.getPointAt=(Ye,ut)=>xe.getPoint(Ye,ut),xe.getTangentAt=(Ye,ut)=>xe.getTangent(Ye,ut),xe};qe=Z(j);let ae=[j[0]];st=[0];for(let ye=1;ye<j.length;ye++)j[ye].distanceTo(ae.at(-1))>.02&&ae.push(j[ye]),st.push(ae.length-1);_t=ae.length===j.length||ae.length<4?qe:Z(ae),_t===qe&&(st=null),rn(1)},again:y=>mn(y)&&!Vi.calm?y.secs+Ln:1/0,length:y=>y.secs+(mn(y)&&!Vi.calm?Ln+y.secs+oi:0),frame(y,V,F=V){let j=vn(F-pe,0,.1);if(pe=F,le.value=F%1e3,Qe&&V>=Vi.again(Qe)&&(V-=Vi.again(Qe),y=Math.min(1,V/Qe.secs),sn||(sn=di(),rn(2.6),v.visible=!1,jt.fill(-9),q=99,g.value=.8,tn=ri=0,et||(cn=1.2))),Qe){let Z=vn(y,.004,1),ae=qe.getPoint(Z),ye=ae.distanceTo(s.position);Ve.forEach(mt=>mt.geometry.setDrawRange(0,Math.ceil((st?st[Math.round(Z*(st.length-1))]/st.at(-1):Z)*160)*42)),Y.position.copy(ae),Y.scale.setScalar(vn(ye*.0062,.5,sn?2.3:1.6)),W.position.copy(ae),W.scale.setScalar(vn(ye*.06,4,15));let xe=Qe.cut<1/0&&Z*Qe.pts.length>Qe.cut;Ee.visible=!xe&&ae.y>.5,Ee.position.set(ae.x,.12,ae.z),Ee.scale.setScalar(1+ae.y*.012);for(let mt of sn?[]:Qe.marks||[])if(Z*Qe.pts.length>mt.i){let He=Re.find(Xe=>Xe.id===mt.id);if(!He)continue;He.at<0&&(He.at=V,Ce.value=Math.max(Ce.value,.7));let lt=V-He.at;He.lit.emissive.set("#ffc24a"),He.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(lt*14))*Math.exp(-lt*1.2),He.ramp||(He.tip.rotation.x=-.85*(1-Math.exp(-lt*5)*Math.cos(lt*9)))}let Ye=Bs(Math.min(1,Z*1.25)),ut=Qe.call==="over"?1:.8;if(Ft.copy(bt).lerp(Dt(ae.x*.3,-ae.z*.24-40,20+ae.y*.07),Ye*ut),$t.copy(yt).lerp(ae,(et?.3:.42)*Ye),$t.x=ae.x*(et?.28:.72)*Ye,Qe.call==="over"&&y>=1){let mt=Bs(vn((V-Qe.secs)/1.6,0,1));Ft.lerp(Dt(ae.x*.16,-57,24),mt),$t.lerp(Dt(ae.x*(et?.55:.62),130,et?24:36),mt)}if(y>=1){let mt=Qe.call==="over"?0:Bs(vn((V-Qe.secs)/3,0,1));Ft.lerp(Dt(ae.x*.12,-52,26),mt*.7),$t.lerp(yt,mt*.55),Ke.visible=Qe.call!=="over"||ae.y<1,Ke.position.set(ae.x,Math.max(.2,ae.y-.3),ae.z),Ke.scale.setScalar(1+.25*Math.sin(V*5))}if(Qe.ump&&!sn){let mt=Bs(vn((V-Qe.ump.at+1.5)/1.1,0,1))*(1-Bs(vn((V-Qe.ump.at-1.9)/1.2,0,1))),[He,lt]=an(P,45);Ft.lerp(Dt(He*(et?.7:.52),lt*.2-26,15),mt),$t.lerp(Dt(He,lt,4),mt)}sn?(xt.copy(sn.E).lerp(sn.mid,.05*Bs(vn(V/(Qe.secs+2),0,1))),xt.y=sn.E.y,At.copy(sn.A)):(xt.lerp(Ft,1-Math.exp(-j*3.2)),At.lerp($t,1-Math.exp(-j*4)));let zt=Qe.call==="over",Et=y>=1;ii=!!sn||!Et&&!Vi.calm&&V>0,zt&&Et&&!Vi.calm&&!sn&&(g.value=Math.max(.28,g.value-j*.9)),Ce.value=zt&&xe&&!Vi.calm?Math.min(1,Ce.value+j*1.6):Math.max(0,Ce.value-j*.2),zt&&xe&&!he&&(he=!0,x("WAY BACK","GONE!")),zt&&Et&&!Vi.calm&&!sn&&(v.visible=!0,(V>Ie||!q)&&(q<18&&gt(V),q++,Ie=V+(q<5?.1:.22)+Math.random()*.18))}else ce.length?(ii=!1,xt.set(Math.sin(F*.12)*7,(l||c||h?47:a?54:37)+Math.sin(F*.09)*2,l||c||h?106:a?124:76),At.copy(Dt(0,a?66:70,5))):(ii=!1,xt.set(Math.sin(F*.12)*16,31+Math.sin(F*.09)*3,62),At.copy(yt));if(v.visible){for(let Z=0;Z<it;Z++){let ae=V-jt[Z];if(ae>2.2||ae<-.05){vt[Z*3+1]=-999;continue}let ye=Math.exp(-j*1.5);for(let Ye=0;Ye<3;Ye++)Tt[Z*3+Ye]*=ye,vt[Z*3+Ye]+=Tt[Z*3+Ye]*j;Tt[Z*3+1]-=9*j;let xe=Math.exp(-j*(ae>1.2?2.6:.35));at[Z*3]*=xe,at[Z*3+1]*=xe,at[Z*3+2]*=xe}ht.attributes.position.needsUpdate=ht.attributes.color.needsUpdate=!0}ce.length&&B(Qe?Math.min(V,Qe.secs):0,F),Ms(j);for(let Z of C[1].m)Z.visible=!!sn;Bf();{let Z=lt=>Math.hypot(lt.x-xt.x,lt.z-xt.z),ae=lt=>Math.atan2(lt.y-xt.y,Z(lt)),ye=lt=>Math.atan2(lt.x-xt.x,xt.z-lt.z),xe=s.fov*Jt/2,Ye=Math.atan(Math.tan(xe)*It/qt),ut=0,zt=0;if(Qe){let lt=Y.position,Xe=ae(lt)-ae(At),Rt=ye(lt)-ye(At),We=xe*Un*(sn?.86:.7),St=Ye*(sn?.9:et?.6:.72);ut=vn(0,Xe-We,Xe+We),zt=Rt>St?Rt-St:Rt<-St?Rt+St:0}let Et=(lt,Xe)=>lt+(Xe-lt)*(1-Math.exp(-j*(Math.abs(Xe)>Math.abs(lt)?14:ii?.5:2)));if(tn=Et(tn,ut),Qe){let lt=ae(Y.position)-ae(At),Xe=xe*Un*.74;tn=vn(tn,lt-Xe,lt+Xe)}ri=Et(ri,zt);let mt=ae(At)+tn,He=ye(At)+ri;Fn.set(xt.x+Math.sin(He)*Math.cos(mt)*100,xt.y+Math.sin(mt)*100,xt.z-Math.cos(He)*Math.cos(mt)*100)}s.position.copy(xt),s.lookAt(Fn),s.updateMatrixWorld();{let Z=xe=>(Ft.set(xe,0,0).applyMatrix4(Le.matrixWorld).project(s).x+1)/2,ae=Z(-26)>Ge[0]&&Z(26)<Ge[1]||a,ye=Le.material.color;ye.setScalar(vn(ye.r+(ae?1:-1)*Math.max(j,.016)*5,0,1))}t.render(n,s)},tour(y,V=0){le.value=V%1e3,Y.visible=W.visible=Ee.visible=Ke.visible=v.visible=!1,g.value=1,zf();for(let ae of C[1].m)ae.visible=!0;let F=vn(y,0,1),j=Mh(F*F*(3-2*F)*.5+F*.5);et&&j.E.sub(j.A).multiplyScalar(1.08).add(j.A);let Z=j.A.clone().sub(j.E).setY(0).normalize();xt.copy(j.E),At.copy(j.A),ee.setFromNormalAndCoplanarPoint(Z,xt.clone().addScaledVector(Z,a?60:110)),s.fov=Math.min(84,un*(et?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(xt),s.lookAt(At),s.updateMatrixWorld(),Le.material.color.setScalar(1),t.render(n,s)},stop(){Ve.forEach(y=>y.geometry.dispose()),n.traverse(y=>{y.geometry?.dispose();for(let V of[].concat(y.material||[])){for(let F in V)V[F]?.isTexture&&V[F].dispose();V.dispose()}}),t.dispose()}};return Vi}return Xf(s_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
